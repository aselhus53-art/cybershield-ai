# Architecture

CyberShield AI is a zero-build, zero-dependency static site. GitHub Pages serves the repository root. Every analyzer runs in the visitor’s browser.

This document describes architectural alignment with European and Dutch privacy and security practice. It does **not** claim formal third-party certification.

## Goals

- Keep analysis local and inspectable
- Make privacy properties verifiable from the shipped HTML and CSP
- Keep the code reviewable without a compile step
- Support Arabic (RTL), English, and Dutch with WCAG 2.1 AA keyboard and naming patterns

## Runtime layout

```
/
├── index.html              # App shell, CSP meta tag, trilingual markup
├── styles.css              # Local stylesheet, no remote fonts
├── src/analyzers.js        # Pure analysis engines (browser + Node)
├── src/i18n.js             # Arabic, English, Dutch strings
├── src/app.js              # DOM wiring, export, language and tabs
├── tests/analyzers.test.mjs
├── .well-known/security.txt
├── .github/workflows/ci.yml
└── docs: README, SECURITY, ARCHITECTURE, CONTRIBUTING, ROADMAP
```

`src/analyzers.js` has no DOM or network calls. The browser loads it as an ES module. Node tests import the same file.

## Privacy by design and GDPR / AVG

The product is designed around GDPR / AVG Article 5 (data minimization) and Article 25 (privacy by design and by default):

- Pasted URLs, headers, logs, secrets, passwords, and email headers stay in the page
- There is no backend, account, API key, analytics, or third-party CDN
- The Content-Security-Policy sets `connect-src 'none'`, so the page cannot open fetch, XHR, WebSocket, or EventSource connections
- The app sets no cookies
- Optional UI state (language, tab, non-secret drafts) may be kept in `localStorage` on that device only
- Passwords, secret-scan input, raw email headers, and security.txt drafts are not written to persistent storage

GitHub Pages cannot set custom HTTP response headers. The CSP is therefore shipped as a `<meta http-equiv="Content-Security-Policy">` tag and is checked in CI.

## Zero-telemetry guarantee

A reviewer can verify the guarantee without trusting marketing copy:

1. Read the CSP in `index.html` and confirm `connect-src 'none'`
2. Confirm there are no inline scripts or styles
3. Confirm scripts and styles are same-origin only
4. Open the network panel and observe that analysis produces no outbound requests
5. Run `node --test`, which asserts the CSP contract

## Threat model

| Asset | Threat | Control |
| --- | --- | --- |
| Pasted secrets, logs, headers | Exfiltration | No network APIs; CSP `connect-src 'none'` |
| XSS via pasted content | Script injection | Result rendering uses text escaping; CSP `script-src 'self'` |
| Clickjacking | UI redress | Documented header baseline; GitHub Pages framing is outside app control |
| Supply chain | Compromised dependency | Zero runtime dependencies, zero build |
| Misleading “AI” claims | User over-trust | Local deterministic assistant; offensive requests refused |
| Stale disclosure contact | Lost reports | RFC 9116 `Expires` and published `SECURITY.md` |

The analyzers are heuristic aids. They do not replace a mail gateway, a SIEM, or a professional audit.

## Module design

- `analyzers.js` exports pure functions: phishing, headers, logs, secrets, passwords, email forensics, security.txt, and assistant guardrails
- Header diagnostics map pasted HSTS/CSP/XFO/XCTO/Referrer-Policy values to the publicly described internet.nl and Forum Standaardisatie header practices
- Email diagnostics map pasted SPF/DKIM/DMARC results to the same Dutch mail-authentication standards
- security.txt diagnostics follow RFC 9116 and NCSC-NL CVD contact practice
- `app.js` owns rendering, i18n, and downloads

## Open standards and EU / Dutch alignment

| Topic | How the project aligns | What it does not claim |
| --- | --- | --- |
| GDPR / AVG Art. 5 and 25 | Local processing, minimization, no cookies | A DPIA or supervisory-authority approval |
| Forum Standaardisatie / internet.nl | Header and mail-auth diagnostics reference those checks | A live internet.nl scan or “pas toe of leg uit” listing |
| NCSC-NL CVD and RFC 9116 | Published `security.txt`, `SECURITY.md`, validator/generator | NCSC-NL endorsement |
| NIS2 / Cyberbeveiligingswet | Disclosure channel and hardening guidance for operators | That this static site is itself a NIS2 essential entity |
| EU Cyber Resilience Act | Transparent disclosure, reproducible zero-build sources, no hidden update channel | CRA conformity assessment or CE marking |
| WCAG 2.1 AA / EAA | Keyboard tabs, focus, labels, live regions, RTL | A formal accessibility audit certificate |

## Reproducibility

Clone the repository and open `index.html` through any static file server. Tests need only Node.js 18+ and `node --test`. There is no lockfile because there are no packages to install.

## Deployment

GitHub Pages publishes `main` / `/`. Relative paths keep the app working under `/cybershield-ai/`. `.nojekyll` disables Jekyll so `.well-known/security.txt` is served.
