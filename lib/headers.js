// Security response-header grading. Pure functions, no I/O.

export function parseHeadersText(text) {
  const headers = {};
  for (const rawLine of String(text).split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || /^HTTP\/[\d.]+ \d{3}/i.test(line)) continue;
    const idx = line.indexOf(":");
    if (idx <= 0) continue;
    const name = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    headers[name] = headers[name] ? `${headers[name]}, ${value}` : value;
  }
  return headers;
}

export function headersToObject(headers) {
  // Accepts a fetch Headers instance or a plain object.
  const out = {};
  if (headers && typeof headers.forEach === "function") {
    headers.forEach((value, name) => { out[name.toLowerCase()] = value; });
  } else if (headers && typeof headers === "object") {
    for (const [name, value] of Object.entries(headers)) out[name.toLowerCase()] = String(value);
  }
  return out;
}

const FIXES = {
  "content-security-policy":
    "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
  "strict-transport-security":
    "Strict-Transport-Security: max-age=63072000; includeSubDomains; preload",
  "x-content-type-options": "X-Content-Type-Options: nosniff",
  "x-frame-options": "X-Frame-Options: DENY  (or CSP frame-ancestors 'none')",
  "referrer-policy": "Referrer-Policy: strict-origin-when-cross-origin",
  "permissions-policy":
    "Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()",
  "cross-origin-opener-policy": "Cross-Origin-Opener-Policy: same-origin",
  "cross-origin-embedder-policy": "Cross-Origin-Embedder-Policy: require-corp",
  "cross-origin-resource-policy": "Cross-Origin-Resource-Policy: same-origin",
};

export function gradeHeaders(input) {
  const h = headersToObject(input);
  const findings = [];
  let score = 0;
  const add = (points, status, header, message) =>
    findings.push({ header, status, points, message, fix: status === "ok" ? undefined : FIXES[header] });

  // Content-Security-Policy (25)
  const csp = h["content-security-policy"];
  if (!csp) add(0, "missing", "content-security-policy", "No Content-Security-Policy header; XSS impact is not contained.");
  else {
    let pts = 25; const issues = [];
    if (/unsafe-inline/i.test(csp)) { pts -= 8; issues.push("'unsafe-inline' weakens script/style protection"); }
    if (/unsafe-eval/i.test(csp)) { pts -= 7; issues.push("'unsafe-eval' allows eval()-style code execution"); }
    if (!/default-src|script-src/i.test(csp)) { pts -= 5; issues.push("no default-src/script-src directive"); }
    if (/(^|[\s;])\*(?=[\s;]|$)/.test(csp)) { pts -= 5; issues.push("wildcard source allows any origin"); }
    pts = Math.max(pts, 5);
    score += pts;
    add(pts, issues.length ? "weak" : "ok", "content-security-policy",
      issues.length ? `CSP present but weak: ${issues.join("; ")}.` : "Content-Security-Policy present.");
  }

  // Strict-Transport-Security (20)
  const hsts = h["strict-transport-security"];
  if (!hsts) add(0, "missing", "strict-transport-security", "No HSTS; first visit can be downgraded to HTTP.");
  else {
    const m = hsts.match(/max-age\s*=\s*(\d+)/i);
    const age = m ? Number(m[1]) : 0;
    let pts = age >= 31536000 ? 20 : age >= 86400 ? 12 : 5;
    const issues = [];
    if (age < 31536000) issues.push(`max-age=${age} is below one year (31536000)`);
    if (!/includesubdomains/i.test(hsts)) { pts -= 2; issues.push("missing includeSubDomains"); }
    score += Math.max(pts, 0);
    add(Math.max(pts, 0), issues.length ? "weak" : "ok", "strict-transport-security",
      issues.length ? `HSTS present but weak: ${issues.join("; ")}.` : "HSTS present with a long max-age.");
  }

  // X-Content-Type-Options (15)
  if (/nosniff/i.test(h["x-content-type-options"] || "")) {
    score += 15; add(15, "ok", "x-content-type-options", "X-Content-Type-Options: nosniff set.");
  } else add(0, "missing", "x-content-type-options", "Missing X-Content-Type-Options: nosniff (MIME-sniffing risk).");

  // Clickjacking: X-Frame-Options or CSP frame-ancestors (15)
  const xfo = h["x-frame-options"];
  const frameAncestors = csp && /frame-ancestors/i.test(csp);
  if (frameAncestors || /deny|sameorigin/i.test(xfo || "")) {
    score += 15; add(15, "ok", "x-frame-options", frameAncestors ? "CSP frame-ancestors restricts framing." : `X-Frame-Options: ${xfo}.`);
  } else add(0, "missing", "x-frame-options", "No X-Frame-Options or CSP frame-ancestors (clickjacking risk).");

  // Referrer-Policy (10)
  const rp = h["referrer-policy"];
  if (!rp) add(0, "missing", "referrer-policy", "No Referrer-Policy; full URLs may leak to third parties.");
  else if (/unsafe-url|no-referrer-when-downgrade/i.test(rp)) {
    score += 4; add(4, "weak", "referrer-policy", `Referrer-Policy "${rp}" leaks more than necessary.`);
  } else { score += 10; add(10, "ok", "referrer-policy", `Referrer-Policy: ${rp}.`); }

  // Permissions-Policy (10)
  if (h["permissions-policy"] || h["feature-policy"]) {
    score += 10; add(10, "ok", "permissions-policy", "Permissions-Policy present.");
  } else add(0, "missing", "permissions-policy", "No Permissions-Policy; powerful browser features are unrestricted by default.");

  // Cross-origin isolation bonus (5 total)
  const bonus = [
    ["cross-origin-opener-policy", 2],
    ["cross-origin-embedder-policy", 2],
    ["cross-origin-resource-policy", 1],
  ];
  for (const [name, pts] of bonus) {
    if (h[name]) { score += pts; add(pts, "ok", name, `${name}: ${h[name]}.`); }
    else add(0, "bonus-missing", name, `Optional: ${name} not set (cross-origin isolation).`);
  }

  score = Math.min(100, score);
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
  const missing = findings.filter((f) => f.status === "missing").map((f) => f.header);
  const fixSnippets = findings
    .filter((f) => f.fix && f.status !== "bonus-missing")
    .map((f) => f.fix);
  return { score, grade, findings, missing, fixSnippets, headers: h };
}

export function fixSnippetBlocks(fixSnippets) {
  if (!fixSnippets.length) return {};
  return {
    generic: fixSnippets.join("\n"),
    nginx: fixSnippets.map((l) => {
      const i = l.indexOf(":");
      return `add_header ${l.slice(0, i)} "${l.slice(i + 1).trim().replace(/\s+\(or.*\)$/, "")}" always;`;
    }).join("\n"),
    apache: fixSnippets.map((l) => {
      const i = l.indexOf(":");
      return `Header always set ${l.slice(0, i)} "${l.slice(i + 1).trim().replace(/\s+\(or.*\)$/, "")}"`;
    }).join("\n"),
    express: fixSnippets.map((l) => {
      const i = l.indexOf(":");
      return `res.setHeader("${l.slice(0, i)}", "${l.slice(i + 1).trim().replace(/\s+\(or.*\)$/, "")}");`;
    }).join("\n"),
  };
}
