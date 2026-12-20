// Email authentication triage from pasted message headers.

function domainOf(value) {
  if (!value) return null;
  const m = String(value).match(/@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/);
  return m ? m[1].toLowerCase().replace(/[>;\s]+$/, "") : null;
}

function headerValue(text, name) {
  const re = new RegExp(`^${name}:\\s*(.+)$`, "im");
  const m = String(text).match(re);
  return m ? m[1].trim() : null;
}

export function analyzeEmailHeaders(text) {
  const input = String(text ?? "");
  const findings = [];
  const add = (check, status, message, fix) => findings.push({ check, status, message, ...(fix ? { fix } : {}) });

  const authResults = (input.match(/Authentication-Results:([\s\S]*?)(?:\n\S|\n\n|$)/i) || [])[1] || "";
  const resultFor = (mech) => {
    const m = authResults.match(new RegExp(`\\b${mech}\\s*=\\s*([a-z]+)`, "i"));
    return m ? m[1].toLowerCase() : null;
  };

  let spf = resultFor("spf");
  if (!spf) {
    const receivedSpf = headerValue(input, "Received-SPF");
    if (receivedSpf) spf = receivedSpf.split(/\s+/)[0].toLowerCase();
  }
  const dkim = resultFor("dkim");
  const dmarc = resultFor("dmarc");

  const describe = (mech, value, fix) => {
    if (!value) add(mech.toUpperCase(), "unknown", `No ${mech.toUpperCase()} result found in the headers.`, fix);
    else if (value === "pass") add(mech.toUpperCase(), "pass", `${mech.toUpperCase()} passed.`);
    else add(mech.toUpperCase(), "fail", `${mech.toUpperCase()} result: ${value}.`, fix);
  };
  describe("spf", spf, "Publish/fix the SPF TXT record for the sending domain (include only legitimate senders, end with -all).");
  describe("dkim", dkim, "Enable DKIM signing at the sender and publish the public key TXT record for the selector.");
  describe("dmarc", dmarc, "Publish a DMARC record (_dmarc TXT) starting with p=none and reporting, then move to quarantine/reject.");

  const from = headerValue(input, "From");
  const returnPath = headerValue(input, "Return-Path");
  const replyTo = headerValue(input, "Reply-To");
  const fromDomain = domainOf(from);
  const returnDomain = domainOf(returnPath);
  const replyDomain = domainOf(replyTo);

  if (fromDomain && returnDomain) {
    if (fromDomain === returnDomain || returnDomain.endsWith(`.${fromDomain}`) || fromDomain.endsWith(`.${returnDomain}`))
      add("From/Return-Path", "pass", `From domain (${fromDomain}) aligns with Return-Path (${returnDomain}).`);
    else
      add("From/Return-Path", "fail",
        `From domain (${fromDomain}) does not match Return-Path domain (${returnDomain}) — a spoofing indicator.`,
        "Verify with the sender via an official channel; for your own domain, align envelope and header From and enforce DMARC.");
  }
  if (fromDomain && replyDomain && replyDomain !== fromDomain)
    add("Reply-To", "warn", `Reply-To domain (${replyDomain}) differs from From domain (${fromDomain}); replies would go elsewhere.`);

  const dkimSig = input.match(/DKIM-Signature:[\s\S]*?\bd=([A-Za-z0-9.-]+)/i);
  if (dkimSig && fromDomain && dkimSig[1].toLowerCase() !== fromDomain)
    add("DKIM domain", "warn", `DKIM signing domain (${dkimSig[1]}) differs from From domain (${fromDomain}); DMARC alignment may fail.`);

  const fails = findings.filter((f) => f.status === "fail").length;
  const warns = findings.filter((f) => f.status === "warn" || f.status === "unknown").length;
  const verdict = fails >= 2 ? "HIGH RISK" : fails === 1 ? "SUSPICIOUS" : warns ? "REVIEW" : "LOOKS AUTHENTICATED";
  return { verdict, spf, dkim, dmarc, fromDomain, returnPathDomain: returnDomain, findings };
}
