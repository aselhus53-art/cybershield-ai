# CyberShield AI

**Defensive cybersecurity toolkit that runs entirely in the browser.**  
CyberShield AI is a free, public, open-source, privacy-first web application for security awareness, triage, and hardening. Every analysis stays on the local device. There is no backend, no account, no API key, and no paid service.

**Live app:** [https://aselhus53-art.github.io/cybershield-ai/](https://aselhus53-art.github.io/cybershield-ai/)  
**CI:** [![CI](https://github.com/aselhus53-art/cybershield-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/aselhus53-art/cybershield-ai/actions/workflows/ci.yml)

**Author:** [Aseel Al-Rusabi](https://github.com/aselhus53-art) · Gouda, Netherlands  
**GitHub:** [https://github.com/aselhus53-art](https://github.com/aselhus53-art)  
**Portfolio:** [https://aselhus53-art.github.io/](https://aselhus53-art.github.io/)  
**LinkedIn:** [https://www.linkedin.com/in/aseel-al-rusabi-93969a1b2](https://www.linkedin.com/in/aseel-al-rusabi-93969a1b2)

---

## Why CyberShield AI

Security teams, students, and developers often need a fast first look at a suspicious URL, a set of HTTP headers, raw email headers, a noisy log snippet, a pasted config, or a `security.txt` file. CyberShield AI provides that first look **offline in the browser**, with clear defensive next steps.

The assistant is a **local deterministic knowledge engine**. It does not call a remote model. It covers common defensive topics and **refuses offensive requests** (exploits, malware, unauthorized access, attack playbooks), then redirects to protective guidance.

## Features

| Tool | What it does |
| --- | --- |
| **Defensive AI Assistant** | Local Q&A for OWASP Top 10, phishing triage, email authentication, incident response, hardening, SOC alerts, MFA/IAM, RFC 9116, and secure coding. Offensive requests are refused. |
| **Phishing & URL Risk Inspector** | Scores pasted URLs or email text for punycode/IDN homographs, raw IPs, suspicious TLDs, credential-harvesting language, brand spoofing, obfuscated redirects, and urgency cues. |
| **HTTP Security Headers Auditor** | Grades HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and CORS. Diagnostics map to internet.nl and Forum Standaardisatie header practice. |
| **Email Header Forensics** | Parses `Received`, `Authentication-Results`, `From`, `Return-Path`, `Reply-To`, `DKIM-Signature`, and ARC results. Checks SPF/DKIM/DMARC, alignment, and spoofing mismatches. |
| **Log & IOC Triage Analyzer** | Scans logs for SQLi, XSS, path traversal, brute-force bursts, and suspicious user-agents. Tags Sigma-lite ATT&CK patterns and exports JSON or Markdown. |
| **Secret Leak & Password Hygiene** | Offline scan for exposed keys and tokens plus password strength and entropy. |
| **RFC 9116 security.txt** | Validates or generates a disclosure file, with NCSC-NL CVD guidance. |
| **Export Assessment Report** | Download the current session as Markdown or JSON. |

Every analyzer has a 1-click sample preset. **Languages:** Arabic (`ar`, full RTL), English (`en`), and Dutch (`nl`).

## Privacy and zero telemetry

- All parsing, scoring, and assistant replies run in JavaScript on the visitor’s device.
- The page ships this Content-Security-Policy: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'self'; object-src 'none';`
- `connect-src 'none'` blocks fetch, XHR, WebSocket, and similar outbound connections.
- The UI shows **Zero-Telemetry · `connect-src 'none'` · 100% Offline**.
- GDPR / AVG Article 5 data minimization and Article 25 privacy by design are implemented architecturally: no personal data leaves the browser, the app sets zero cookies, and there are zero third-party CDNs or trackers.
- Optional UI state (language, tab, non-secret drafts) may be kept in `localStorage` on that device only.
- Passwords, secret-scan input, raw email headers, and security.txt drafts are **not** written to persistent storage.

This is an architectural privacy design, not a formal GDPR certification.

## Standards alignment

The documentation, badges, and analyzer diagnostics align with European and Dutch practice. The project does **not** claim formal third-party certification.

- **GDPR / AVG:** local processing and minimization, described above and in [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Forum Standaardisatie (“pas toe of leg uit”) and internet.nl:** HTTP header auditor and SPF/DKIM/DMARC email analyzer reference those open-standards checks; they do not run a live internet.nl scan
- **NCSC-NL CVD and RFC 9116:** [SECURITY.md](./SECURITY.md), [`.well-known/security.txt`](./.well-known/security.txt), and the security.txt tool
- **NIS2 / Dutch Cyberbeveiligingswet:** disclosure-channel and hardening guidance for operators
- **EU Cyber Resilience Act:** transparent vulnerability disclosure and zero-build reproducible sources
- **WCAG 2.1 AA / European Accessibility Act:** trilingual keyboard, focus, label, and live-region design

## Architecture

Zero-build static site. GitHub Pages can serve the repository root as-is.

```
/
├── index.html
├── styles.css
├── src/analyzers.js
├── src/i18n.js
├── src/app.js
├── tests/analyzers.test.mjs
├── .well-known/security.txt
├── .github/workflows/ci.yml
├── SECURITY.md
├── ARCHITECTURE.md
├── CONTRIBUTING.md
├── ROADMAP.md
├── LICENSE
└── README.md
```

Relative paths keep the app working under `/cybershield-ai/`. See [ARCHITECTURE.md](./ARCHITECTURE.md) for the threat model and module design.

## Run locally

No install and no build step.

```bash
python3 -m http.server 8080
node --test
```

Open [http://localhost:8080/](http://localhost:8080/). Tests use Node’s built-in runner and need Node.js 18 or newer.

## GitHub Pages

Publish from **`main` / `/` (root)**. `.nojekyll` is included so Pages does not run Jekyll.

## Defensive-use notice

CyberShield AI is for **defense, education, and authorized assessment of systems you own or are permitted to review**. It does not provide exploits, malware, unauthorized access methods, or attack procedures. Findings are heuristic aids, not a substitute for professional incident response, legal advice, or a full security audit.

## License

Released under the [MIT License](./LICENSE).  
Copyright (c) 2026 Aseel Al-Rusabi.

This is a strictly non-commercial, free, open-source project.
