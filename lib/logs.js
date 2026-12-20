// Log triage with MITRE ATT&CK technique tags. Heuristic, local only.

const RULES = [
  { id: "T1110", name: "Brute Force", severity: "HIGH",
    re: /failed password|authentication failure|login failed|invalid user|failed login|brute/i },
  { id: "T1078", name: "Valid Accounts", severity: "MEDIUM",
    re: /accepted password|accepted publickey|session opened|successful login|login succeeded/i },
  { id: "T1136", name: "Create Account", severity: "HIGH",
    re: /useradd|new user|account created|user created|net user .* \/add/i },
  { id: "T1059.001", name: "PowerShell", severity: "HIGH",
    re: /powershell(?:\.exe)?\s+.*(?:-enc|-encodedcommand|invoke-expression|iex\s|downloadstring|-w\s+hidden)/i },
  { id: "T1562.001", name: "Impair Defenses: Disable or Modify Tools", severity: "CRITICAL",
    re: /auditd.*(?:stop|kill)|systemctl stop (?:auditd|rsyslog|syslog)|history -c|set-mppreference.*disable|disable.*(?:defender|antivirus|firewall)|ufw disable|iptables -F/i },
  { id: "T1041", name: "Exfiltration Over C2 Channel", severity: "CRITICAL",
    re: /exfil|curl\s+.*(?:-T|--upload-file|-d\s+@)|bytes (?:sent|out)[:= ]+\d{8,}|large (?:outbound|upload) transfer/i },
  { id: "T1548", name: "Abuse Elevation Control (sudo)", severity: "MEDIUM",
    re: /\bsudo\b.*(?:root|ALL=\(ALL\))/i },
  { id: "T1059.004", name: "Unix Shell", severity: "MEDIUM",
    re: /curl\s+[^|]+\|\s*(?:sh|bash)|wget\s+[^|]+\|\s*(?:sh|bash)|bash -i >& \/dev\/tcp/i },
];

export function analyzeLogs(text) {
  const lines = String(text ?? "").split(/\r?\n/).filter((l) => l.trim());
  const events = [];
  lines.forEach((line, i) => {
    for (const rule of RULES) {
      if (rule.re.test(line)) {
        events.push({
          line: i + 1,
          technique: rule.id,
          name: rule.name,
          severity: rule.severity,
          excerpt: line.trim().slice(0, 160),
        });
        break; // one tag per line, most specific rule first
      }
    }
  });

  const byTechnique = {};
  for (const e of events) byTechnique[e.technique] = (byTechnique[e.technique] || 0) + 1;

  // Escalate: many brute-force attempts followed by a success is critical.
  const brute = byTechnique["T1110"] || 0;
  const success = byTechnique["T1078"] || 0;
  const notes = [];
  if (brute >= 5) notes.push(`${brute} failed-login events: consistent with password guessing/brute force (T1110).`);
  if (brute >= 5 && success >= 1)
    notes.push("Successful login(s) in the same log as repeated failures — verify whether an attacker got in (T1078).");
  if (byTechnique["T1562.001"]) notes.push("Defenses/logging appear to have been tampered with (T1562.001); treat surrounding gaps as suspicious.");

  const order = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
  let severity = events.reduce((max, e) => (order[e.severity] > order[max] ? e.severity : max), "LOW");
  if (brute >= 5 && success >= 1) severity = "CRITICAL";
  if (!events.length) severity = "MINIMAL";

  return { totalLines: lines.length, eventCount: events.length, severity, byTechnique, events, notes };
}
