# CyberShield AI — Defensive Security Toolkit

[![npm version](https://img.shields.io/npm/v/cybershield-check.svg)](https://www.npmjs.com/package/cybershield-check)
[![npm downloads](https://img.shields.io/npm/dm/cybershield-check.svg)](https://www.npmjs.com/package/cybershield-check)
[![CI](https://github.com/aselhus53-art/cybershield-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/aselhus53-art/cybershield-ai/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)

**Free, open-source defensive security checks that run entirely on your own
device.** No account, no uploads, no telemetry, no cookies, no trackers, no
third-party CDNs.

- 🌐 **Live demo / installable PWA:** https://aselhus53-art.github.io/cybershield-ai/
- 📦 **CLI:** `npx cybershield-check --help`
- 🌍 **Trilingual web UI:** Arabic (RTL), English, Nederlands —
  [README بالعربية](README.ar.md) · [README in het Nederlands](README.nl.md)
- 📖 **Terminology:** [trilingual glossary](docs/GLOSSARY.md)
  ([JSON](docs/glossary.json)) — indicator, not verdict, in all three languages

![CyberShield AI](https://aselhus53-art.github.io/cybershield-ai/og.png)

## Why

Most "check this suspicious link / header / email" tools ask you to paste
sensitive data into someone else's server. CyberShield AI does the opposite:
every analysis runs locally in your browser or terminal, so the phishing
message, log file or secret you are investigating never leaves your machine.
It is built for individuals, small teams, students and community
organisations who need practical defensive guidance — in their own language.

## Web app (offline PWA)

Open the [live demo](https://aselhus53-art.github.io/cybershield-ai/), then
install it:

- **Chrome/Edge (desktop & Android):** use the *Install app* button in the
  header, or the install icon in the address bar.
- **iPhone/iPad (Safari):** Share → *Add to Home Screen*.
- After the first load it works **100% offline** (service-worker app shell).

| Tool | What it does |
|---|---|
| Defensive assistant | Local rule-based guidance: hardening, phishing triage, incident response, secure coding, Wi-Fi/router safety |
| Phishing triage | Deterministic 0–100 risk score with itemised signals and next steps |
| Security headers | Grades CSP/HSTS/etc. and generates Nginx/Apache/Express fix snippets |
| Email authentication | SPF/DKIM/DMARC results + From/Return-Path alignment |
| Log analysis | Event classification with MITRE ATT&CK technique tags |
| Secrets scanner | Finds exposed API keys/tokens/private keys (masked in output) |
| Password tools | Strength check + strong password generator |
| Hash generator | SHA-256/384/512 via WebCrypto |
| Hardening checklist | Interactive checklist with progress score |
| Incident playbooks | Step-by-step response for phishing, account compromise, ransomware suspicion |
| security.txt | RFC 9116 validator and generator |
| Export | Download your results as JSON or Markdown |

## CLI: `cybershield-check`

Zero runtime dependencies, Node.js >= 18. Every command supports `--json`
and CI-friendly exit codes (`0` ok, `1` findings, `2` usage error).

```bash
npx cybershield-check --help
# or install globally:
npm install -g cybershield-check
```

### Examples (real output)

Grade a site's security headers (or a saved headers file, offline):

```console
$ npx cybershield-check headers --file headers.txt
Security headers for headers.txt
Score: 0/100  Grade: F

  [MISSING      ] content-security-policy (+0) — No Content-Security-Policy header; XSS impact is not contained.
  [MISSING      ] strict-transport-security (+0) — No HSTS; first visit can be downgraded to HTTP.
  ...

Fix snippets (generic):
  Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  ...
```

Score a suspicious message (heuristics in English, Arabic and Dutch;
same input always gives the same score):

```console
$ npx cybershield-check phishing "URGENT verify your account: http://paypal-secure-login.example.top/login"
Phishing risk: 100/100 (CRITICAL)
  [+30] Host ... mentions "paypal" but is not an official paypal domain (paypal.com, paypal.nl).
  [+25] Urgency/pressure language detected: urgent, verify your account.
  ...
Next steps:
  - Do not click the link or open attachments.
  ...
```

Scan a codebase for exposed secrets before you push:

```console
$ npx cybershield-check secrets ./src
Found 4 potential secret(s) in 1 scanned file(s):
  [HIGH] src/config.js:2 AWS access key ID — AKIA…ZZ (20 chars)
  ...
  - Treat every found secret as compromised: rotate/revoke it first, ...
```

Validate or generate a `security.txt` (RFC 9116):

```bash
npx cybershield-check securitytxt https://example.org
npx cybershield-check securitytxt generate --contact mailto:security@example.org --languages "en, nl"
```

More commands:

```bash
npx cybershield-check password --generate --length 24
printf '%s' "$MY_PASSWORD" | npx cybershield-check password --check   # never echoed
npx cybershield-check hash --file release.zip --algo sha512
npx cybershield-check email --file message-headers.txt
npx cybershield-check logs --file /var/log/auth.log
```

Use it in CI, e.g. fail a build when secrets are committed or headers regress:

```yaml
- run: npx cybershield-check secrets .
- run: npx cybershield-check headers https://staging.example.org --json
```

## Privacy architecture

- **Local-first by design:** all analysis code ships with the page/package
  and runs on your device. The only network request the CLI makes is the one
  you explicitly ask for (`headers <url>`, `securitytxt <url>`).
- **No third parties:** no analytics, fonts, CDNs or trackers; a strict
  Content-Security-Policy allows same-origin resources only.
- **Mask-safe output:** found secrets are masked, checked passwords are never
  echoed, and results export only when you click export.
- **Honest heuristics:** scores explain *why* something was flagged and how
  to fix it. A low score is guidance, not a guarantee of safety.

Aligned with OWASP guidance, MITRE ATT&CK, NIST CSF 2.0, CIS Controls v8 and
RFC 9116. Defensive use only.

## What runs locally vs. what needs manual input

The web app **never makes network requests** — its Content-Security-Policy
sets `connect-src 'none'`, so the browser itself blocks outbound calls. The
CLI only fetches a URL when you explicitly pass one. Some checks therefore
analyze data you paste instead of querying live services:

| Check | Where it runs | Network? |
|---|---|---|
| Defensive assistant | Browser / local rules | None |
| Phishing triage | Browser or CLI, on pasted text/URL | None — URLs are analyzed as text, never visited |
| Security headers (paste / `--file`) | Browser or CLI | None |
| Security headers (`headers <url>`, CLI only) | CLI | Fetches that one URL to read its response headers |
| Email SPF/DKIM/DMARC | Browser or CLI, on pasted headers | None — parses the `Authentication-Results` your mail server already computed; **no live DNS lookups** |
| Log analysis | Browser or CLI, on pasted/file logs | None |
| Secrets scanner | Browser (pasted text) or CLI (local files) | None |
| Password check/generator, hash | Browser or CLI | None — passwords are never echoed or sent |
| security.txt validate (paste / `--file`) | Browser or CLI | None |
| security.txt (`securitytxt <url>`, CLI only) | CLI | Fetches `/.well-known/security.txt` from that host only |

Triage a log file with MITRE ATT&CK tags (real output, trimmed):

```console
$ npx cybershield-check logs --file sample.log
Log triage: 9 event(s) in 10 line(s) — severity CRITICAL
  Techniques: T1110 x6, T1078 x1, T1136 x1, T1562.001 x1
  [HIGH] line 1 T1110 Brute Force: ... Failed password for root from 203.0.113.10 ...
  [CRITICAL] line 9 T1562.001 Impair Defenses: ... auditd stopped ...
  Note: Successful login(s) in the same log as repeated failures — verify whether an attacker got in (T1078).
```

A benign message scores low, and says so honestly (real output):

```console
$ npx cybershield-check phishing "Hi team, meeting notes are on the intranet: https://intranet.example.com/notes. No action needed."
Phishing risk: 0/100 (MINIMAL)
  No signals detected.
Next steps:
  - No strong phishing signals found. Still verify unexpected requests through official channels.
```

## Requirements and limits

- **CLI:** Node.js >= 18, zero runtime dependencies. Works offline except
  the two explicit URL-fetch commands above.
- **Web app:** any modern browser; installable via *Install app* /
  *Add to Home Screen*, then fully offline after the first load.
- **Heuristics, not guarantees:** phishing/header/log scores are
  deterministic, explainable rules — the same input always gives the same
  score, and every point is itemised. False positives and false negatives
  are possible; treat results as triage guidance and verify through
  official channels before acting.
- **About the name:** despite "AI" in the project name, there is **no
  machine-learning model and no generative AI** in CyberShield AI. The
  assistant is a local, rule-based knowledge base and all checks are
  transparent heuristics — that is deliberate, so everything can run
  offline and be audited. The name reflects the defensive-assistant
  concept, not a cloud model.
- **Scope:** defensive checks only. It does not scan third-party systems,
  exploit anything, or replace a professional security audit.
- **Reporting vulnerabilities:** see [SECURITY.md](SECURITY.md).

## How scoring works

### Phishing score (0–100)

Deterministic additive heuristics — same input, same score, in any UI
language **and on both surfaces**: the web UI and the CLI use identical
weights, enforced by `test/parity.test.js`. Brand impersonation is counted
once per URL however many brand words match, and raw-IP hosts get no
subdomain penalty. Nothing subtracts points; a low score means *few signals were
found*, not that a message is proven safe. Main factors (per URL unless
noted):

| Signal | Points |
|---|---:|
| Brand lookalike host (e.g. mentions PayPal/ING/DigiD, not an official domain) | +30 |
| Raw IP address as host | +30 |
| Punycode (`xn--`) host | +25 |
| Urgency/pressure language (EN/AR/NL, scaled by hits) | +13 to +25 |
| `@` in URL hiding the real host | +20 |
| Message asks for credentials / verification code | +20 |
| Executable attachment mentioned (.exe/.scr/.jar/…) | +20 |
| Plain HTTP link | +15 |
| Many subdomains (≥5 labels) | +15 |
| Suspicious TLD (.top/.xyz/.click/…) or URL shortener | +12 |
| Credential words in URL (login/verify/secure/…), unparseable URL | +10 |
| Long URL, many hyphens, heavy percent-encoding, compressed archive linked (.zip/.rar/.7z) | +8 each |
| Generic greeting ("Dear customer", "Beste klant", …) | +6 |

Severity bands: **0–9 MINIMAL · 10–24 LOW · 25–49 MEDIUM · 50–74 HIGH ·
75–100 CRITICAL**. Interpret MEDIUM as "verify before acting" and HIGH+
as "do not click; contact the supposed sender via an official channel".
Limits: wording/URL heuristics cannot see sender reputation, attachment
contents, or where a link ultimately redirects — a clean-looking message
can still be malicious, and legitimate bulk mail can score points.

### Log severity and MITRE ATT&CK tags

Each log line is matched against ordered regex rules and gets **one**
technique tag (first match wins): T1110 Brute Force (failed logins, HIGH),
T1078 Valid Accounts (successful login, MEDIUM), T1136 Create Account
(HIGH), T1059.001 encoded/hidden PowerShell (HIGH), T1059.004
`curl|sh`-style shell (MEDIUM), T1548 sudo-to-root (MEDIUM), T1562.001
defenses/logging disabled (CRITICAL), T1041 exfiltration patterns
(CRITICAL). Overall severity is the highest event severity, escalated to
CRITICAL when ≥5 failed logins coincide with a successful login. Tags are
triage hints based on line patterns, not proof of compromise.

## CLI exit codes, JSON and CI

| Exit code | Meaning |
|---|---|
| `0` | OK / no blocking findings |
| `1` | Findings or validation failure (headers score < 60, phishing ≥ 50, secrets found **or files skipped as > 1 MB** (never silently clean; `--json` lists `skippedFiles`), invalid security.txt, weak password < 40 bits, email auth failure, HIGH/CRITICAL logs) |
| `2` | Usage error (unknown command/flags) |

Every command supports `--json` for machine-readable output (real,
trimmed):

```console
$ npx cybershield-check phishing --json "URGENT verify your account: http://paypal-secure-login.example.top/login"
{
  "command": "phishing",
  "score": 85,
  "severity": "CRITICAL",
  "findings": [
    { "id": "brand-lookalike", "points": 30, "message": "Host paypal-secure-login.example.top mentions \"paypal\" but is not an official paypal domain (paypal.com, paypal.nl)." },
    ...
  ]
}
```

Gate a GitHub Actions job on the exit code — the step fails the build
when headers regress below the threshold:

```yaml
- name: Security headers must not regress
  run: npx cybershield-check headers https://staging.example.org
- name: No committed secrets
  run: npx cybershield-check secrets .
```

Safe sample inputs for every check live in [`examples/`](examples/)
(fake values only, run fully offline).

### Limits worth knowing

- **Headers/DNS reflect one vantage point.** A live `headers <url>` fetch
  shows what this machine received at that moment; CDNs, geo-routing,
  bot protection and A/B layers can serve different headers elsewhere.
  Treat a single fetch as a sample, not ground truth for every visitor.
- **Heuristics have false positives and false negatives** (إيجابي كاذب /
  سلبي كاذب, fout-positief / fout-negatief): legitimate urgent mail can
  score points, and novel lures can score low. The indicator supports a
  decision; it does not make it.
- **CLI sensitive input:** the CLI never stores, uploads or echoes the
  text, logs, headers or passwords you pass it. Secret values are masked
  in output, and `password --check` reads stdin without echoing. (Your
  shell history is yours: prefer `--file`/stdin over inline secrets.)

## Contributing and reporting

- **Bugs, false positives/negatives, translation fixes:** open an
  [issue](https://github.com/aselhus53-art/cybershield-ai/issues) — for a
  scoring false positive, paste the (sanitized) input and the score you
  got. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and PR guidance.
- **Vulnerabilities in CyberShield AI itself:** report privately per
  [SECURITY.md](SECURITY.md), not in a public issue.

## Development

```bash
git clone https://github.com/aselhus53-art/cybershield-ai.git
cd cybershield-ai
npm test                       # node:test suite (no install step needed)
node bin/cybershield-check.js --help
python3 -m http.server 8000    # PWA at http://localhost:8000
```

Project layout: `index.html` + `manifest.webmanifest` + `sw.js` (PWA),
`bin/` + `lib/` (CLI, pure logic separated from I/O), `test/` (tests +
fixtures), `docs/` (release and launch materials).

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and
[CHANGELOG.md](CHANGELOG.md).

## Roadmap

Tentative, in rough priority order:

- npm trusted publishing (OIDC) for releases, replacing the bypass-2FA
  token before npm retires that token type (announced for early 2027)
- More assistant topics and guided checklists per platform
- Additional secret patterns and log formats
- Optional, clearly-labelled online checks (e.g. DNS-over-HTTPS for
  SPF/DMARC records) — opt-in only, never silent, so the offline
  guarantee stays the default
- Accessibility pass (keyboard flow, screen-reader labels, contrast)
- Signed releases and SBOM generation
- Community translations beyond Arabic/English/Dutch

## License

[MIT](LICENSE) © 2026 Aseel Al-Rusabi (Gouda, Netherlands).
Free for everyone — including the people who need it most.
