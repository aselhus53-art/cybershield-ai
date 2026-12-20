# CyberShield AI — Defensive Security Toolkit

[![npm version](https://img.shields.io/npm/v/cybershield-check.svg)](https://www.npmjs.com/package/cybershield-check)
[![CI](https://github.com/aselhus53-art/cybershield-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/aselhus53-art/cybershield-ai/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)

**Free, open-source defensive security checks that run entirely on your own
device.** No account, no uploads, no telemetry, no cookies, no trackers, no
third-party CDNs.

- 🌐 **Live demo / installable PWA:** https://aselhus53-art.github.io/cybershield-ai/
- 📦 **CLI:** `npx cybershield-check --help`
- 🌍 **Trilingual web UI:** Arabic (RTL), English, Nederlands —
  [README بالعربية](README.ar.md) · [README in het Nederlands](README.nl.md)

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

- More assistant topics and guided checklists per platform
- Additional secret patterns and log formats
- Signed releases and SBOM generation
- Community translations

## License

[MIT](LICENSE) © 2026 Aseel Al-Rusabi (Gouda, Netherlands).
Free for everyone — including the people who need it most.
