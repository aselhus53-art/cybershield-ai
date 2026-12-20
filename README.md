# CyberShield AI

**Defensive cybersecurity toolkit that runs entirely in the browser.**  
CyberShield AI is a free, public, open-source, privacy-first web application for security awareness, triage, and hardening. Every analysis stays on the local device. There is no backend, no account, no API key, and no paid service.

**Live app:** [https://aselhus53-art.github.io/cybershield-ai/](https://aselhus53-art.github.io/cybershield-ai/)

**Author:** [Aseel Al-Rusabi](https://github.com/aselhus53-art) · Gouda, Netherlands  
**GitHub:** [https://github.com/aselhus53-art](https://github.com/aselhus53-art)  
**Portfolio:** [https://aselhus53-art.github.io/](https://aselhus53-art.github.io/)  
**LinkedIn:** [https://www.linkedin.com/in/aseel-al-rusabi-93969a1b2](https://www.linkedin.com/in/aseel-al-rusabi-93969a1b2)

---

## Why CyberShield AI

Security teams, students, and developers often need a fast first look at a suspicious URL, a set of HTTP headers, a noisy log snippet, or a pasted config. CyberShield AI provides that first look **offline in the browser**, with clear defensive next steps.

The assistant is a **local deterministic knowledge engine**. It does not call a remote model. It covers common defensive topics and **refuses offensive requests** (exploits, malware, unauthorized access, attack playbooks), then redirects to protective guidance.

## Features

| Tool | What it does |
| --- | --- |
| **Defensive AI Assistant** | Local Q&A for OWASP Top 10, phishing triage, incident response, Linux/Windows/cloud hardening, SOC alert triage, MFA/IAM, and secure coding. Quick-prompt chips included. |
| **Phishing & URL Risk Inspector** | Scores pasted URLs or email text for punycode/IDN homographs, raw IPs, suspicious TLDs, credential-harvesting language, brand spoofing, obfuscated redirects, and urgency cues. Returns a 0–100 risk score, flags, and safe verification steps. |
| **HTTP Security Headers Auditor** | Grades HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and CORS from pasted response headers or server config. Generates copyable Nginx, Apache, and Cloudflare snippets. |
| **Log & IOC Triage Analyzer** | Scans web, auth, and firewall logs for SQLi, XSS, path traversal, brute-force bursts, and suspicious user-agents. Extracts unique IPs and paths, then suggests containment steps. |
| **Secret Leak & Password Hygiene** | Offline scan for exposed keys and tokens (cloud access keys, GitHub tokens, payment keys, JWTs, private keys) plus password strength and entropy. Zero network calls. |
| **Export Assessment Report** | One-click download of the current chat and analysis summary as a Markdown (`.md`) report. |

**Languages:** Arabic (`ar`, full RTL), English (`en`), and Dutch (`nl`). Switch instantly; the current tab and in-progress work stay in place.

## Privacy

- All parsing, scoring, and assistant replies run in JavaScript on the visitor’s device.
- Pasted logs, headers, URLs, code, and passwords are **not uploaded**.
- Optional UI state (language, tab, non-secret drafts) may be kept in `localStorage` on that device only.
- Passwords and secret-scan input are **not** written to persistent storage.
- No analytics, no trackers, no third-party fonts, no CDNs.

## Architecture

Zero-build static site. GitHub Pages can serve the repository root as-is.

```
/
├── index.html      # App shell, tools, trilingual markup
├── styles.css      # Dark dashboard, mobile-first, RTL
├── app.js          # Local engines, i18n, export
├── .nojekyll       # GitHub Pages: skip Jekyll processing
├── LICENSE         # MIT
└── README.md
```

Relative paths (`./styles.css`, `./app.js`) keep the app working under `/cybershield-ai/`.

## Run locally

No install and no build step.

```bash
# from the repository root
python3 -m http.server 8080
```

Open [http://localhost:8080/](http://localhost:8080/).

Any static file server works. Opening `index.html` directly from disk also loads the UI; a local server is closer to GitHub Pages.

## GitHub Pages

This repository is meant to be published from **`main` / `/` (root)**:

1. Open **Settings → Pages**.
2. Set **Source** to **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`.
4. Save. The site is served at `https://aselhus53-art.github.io/cybershield-ai/`.

`.nojekyll` is included so Pages does not run Jekyll.

## Defensive-use notice

CyberShield AI is for **defense, education, and authorized assessment of systems you own or are permitted to review**. It does not provide exploits, malware, unauthorized access methods, or attack procedures. Findings are heuristic aids, not a substitute for professional incident response, legal advice, or a full security audit.

## License

Released under the [MIT License](./LICENSE).  
Copyright (c) 2026 Aseel Al-Rusabi.

This is a strictly non-commercial, free, open-source project.
