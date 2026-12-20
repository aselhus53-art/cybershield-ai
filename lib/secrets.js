// Exposed-secret detection. Values are always masked in output.

const PATTERNS = [
  { type: "AWS access key ID", severity: "HIGH", re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
  { type: "GitHub token", severity: "HIGH", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b/g },
  { type: "GitHub fine-grained token", severity: "HIGH", re: /\bgithub_pat_[A-Za-z0-9_]{50,}\b/g },
  { type: "Stripe secret key", severity: "HIGH", re: /\b[rs]k_(?:live|test)_[A-Za-z0-9]{16,}\b/g },
  { type: "OpenAI-style API key", severity: "HIGH", re: /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/g },
  { type: "Slack token", severity: "HIGH", re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g },
  { type: "Google API key", severity: "MEDIUM", re: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { type: "JWT", severity: "MEDIUM", re: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g },
  { type: "Private key block", severity: "CRITICAL", re: /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/g },
];

const GENERIC_ASSIGNMENT =
  /\b(password|passwd|pwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\b\s*[:=]\s*["']([^"'\s]{8,})["']/gi;

const PLACEHOLDER = /^(?:x+|\*+|changeme|change-me|example|placeholder|your[-_]|<[^>]+>|\$\{|process\.env|redacted|todo|test1234|password123)/i;

export function maskSecret(value) {
  const v = String(value);
  if (v.length <= 8) return "********";
  return `${v.slice(0, 4)}…${v.slice(-2)} (${v.length} chars)`;
}

export function scanText(text, file = "<stdin>") {
  const findings = [];
  const lines = String(text).split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const { type, severity, re } of PATTERNS) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        findings.push({ type, severity, file, line: i + 1, masked: maskSecret(m[0]) });
      }
    }
    GENERIC_ASSIGNMENT.lastIndex = 0;
    let g;
    while ((g = GENERIC_ASSIGNMENT.exec(line)) !== null) {
      if (PLACEHOLDER.test(g[2])) continue;
      findings.push({
        type: `Hard-coded ${g[1].toLowerCase()} assignment`,
        severity: "MEDIUM",
        file,
        line: i + 1,
        masked: maskSecret(g[2]),
      });
    }
  });
  return findings;
}

export const SECRET_GUIDANCE = [
  "Treat every found secret as compromised: rotate/revoke it first, then remove it from the code.",
  "Purging git history (e.g. git filter-repo) does not un-leak a secret that was pushed; rotation is what matters.",
  "Store secrets in environment variables or a secret manager, and add a pre-commit scanner to prevent recurrence.",
];
