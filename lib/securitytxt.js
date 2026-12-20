// RFC 9116 security.txt parsing, validation and generation.

export const RECOGNIZED_FIELDS = new Set([
  "contact", "expires", "encryption", "acknowledgments", "preferred-languages",
  "canonical", "policy", "hiring", "csaf",
]);

export function parseSecurityTxt(text) {
  const fields = [];
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx <= 0) { fields.push({ name: null, value: line }); continue; }
    fields.push({ name: line.slice(0, idx).trim().toLowerCase(), value: line.slice(idx + 1).trim() });
  }
  return fields;
}

export function validateSecurityTxt(text, now = new Date()) {
  const fields = parseSecurityTxt(text);
  const errors = [];
  const warnings = [];
  const byName = (n) => fields.filter((f) => f.name === n).map((f) => f.value);
  let score = 0;

  for (const f of fields) {
    if (!f.name) warnings.push(`Unparseable line: "${f.value}"`);
    else if (!RECOGNIZED_FIELDS.has(f.name)) warnings.push(`Unrecognized field: ${f.name}`);
  }

  const contacts = byName("contact");
  if (!contacts.length) errors.push("Missing required field: Contact");
  else {
    const valid = contacts.filter((c) => /^(mailto:|https:|tel:)/i.test(c));
    if (valid.length) score += 40;
    else errors.push("Contact must be a URI (mailto:, https: or tel:)");
    if (contacts.some((c) => /example\.|replace/i.test(c)))
      warnings.push("Contact looks like a placeholder — replace it with a real, monitored address.");
  }

  const expiresValues = byName("expires");
  let expires = null;
  if (!expiresValues.length) errors.push("Missing required field: Expires");
  else {
    expires = new Date(expiresValues[0]);
    if (Number.isNaN(expires.getTime())) errors.push(`Expires is not a valid ISO 8601 date: ${expiresValues[0]}`);
    else if (expires <= now) errors.push(`security.txt expired on ${expires.toISOString()}`);
    else {
      score += 40;
      const days = Math.floor((expires - now) / 86400000);
      if (days < 30) warnings.push(`Expires in ${days} day(s) — renew soon.`);
      if (days > 366) warnings.push("Expires is more than a year ahead; RFC 9116 recommends under one year.");
    }
  }

  if (byName("canonical").length) score += 5; else warnings.push("No Canonical field (recommended).");
  if (byName("preferred-languages").length) score += 5;
  const extras = ["encryption", "policy", "acknowledgments", "hiring"].filter((n) => byName(n).length);
  score += Math.min(10, extras.length * 5);

  score = Math.min(100, score);
  const grade = errors.length ? (score >= 40 ? "D" : "F")
    : score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "D";
  return {
    valid: errors.length === 0,
    score, grade, errors, warnings,
    fields: Object.fromEntries(fields.filter((f) => f.name).map((f) => [f.name, f.value])),
    expires: expires && !Number.isNaN(expires.getTime()) ? expires.toISOString() : null,
  };
}

export function generateSecurityTxt({ contact, expires, encryption, languages, canonical, policy } = {}) {
  if (!contact) throw new Error("contact is required (e.g. mailto:security@example.org)");
  const exp = expires ? new Date(expires) : new Date(Date.now() + 364 * 86400000);
  if (Number.isNaN(exp.getTime())) throw new Error(`invalid expires date: ${expires}`);
  const lines = [
    "# Security contact for this project (RFC 9116)",
    `Contact: ${contact}`,
    `Expires: ${exp.toISOString()}`,
  ];
  if (encryption) lines.push(`Encryption: ${encryption}`);
  if (languages) lines.push(`Preferred-Languages: ${languages}`);
  if (canonical) lines.push(`Canonical: ${canonical}`);
  if (policy) lines.push(`Policy: ${policy}`);
  return lines.join("\n") + "\n";
}
