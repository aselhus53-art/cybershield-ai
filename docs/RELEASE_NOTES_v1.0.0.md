# CyberShield AI v1.0.0 — Offline PWA + `cybershield-check` CLI

First public release of **CyberShield AI**, a free, open-source (MIT)
defensive security toolkit that runs entirely on your own device — no
account, no uploads, no telemetry, no cookies, no trackers, no CDNs.

**Live demo:** https://aselhus53-art.github.io/cybershield-ai/
**CLI:** `npx cybershield-check --help`

## What's included

### Installable offline PWA (Arabic RTL / English / Nederlands)
- Local defensive assistant (hardening, phishing triage, incident response,
  secure coding, Wi-Fi/router safety)
- Phishing triage with deterministic 0–100 scoring and itemised signals
- Security-headers grading with Nginx/Apache/Express fix snippets
- Email authentication checks (SPF/DKIM/DMARC, From/Return-Path alignment)
- Log analysis with MITRE ATT&CK technique tags
- Exposed-secrets scanner (values masked), password strength + generator,
  SHA-256/384/512 hash generator
- Interactive hardening checklist and incident-response playbooks
- security.txt validator/generator (RFC 9116)
- JSON/Markdown export; works 100% offline after first load

### `cybershield-check` CLI (zero dependencies, Node >= 18)
```bash
npx cybershield-check headers https://example.org
npx cybershield-check phishing "URGENT verify your account: http://example.top/login"
npx cybershield-check secrets ./src
npx cybershield-check securitytxt https://example.org
npx cybershield-check password --generate --length 24
npx cybershield-check email --file headers.txt
npx cybershield-check logs --file auth.log
```
Every command supports `--json` and CI-friendly exit codes
(0 ok, 1 findings, 2 usage error).

## Privacy
All analysis is local. The only network requests are the ones you explicitly
ask for (`headers <url>`, `securitytxt <url>`). Scores explain *why*
something was flagged and how to fix it; a low score is guidance, not a
guarantee. Defensive use only.

## Assets
- `cybershield-check-1.0.0.tgz` — npm package tarball
  (also published to npm; verify with `npx cybershield-check --version`)
- `cybershield-ai-v1.0.0.zip` — full project source (PWA + CLI + docs)

## Feedback
Issues and pull requests welcome — especially translation fixes (AR/EN/NL),
new defensive heuristics with tests, and accessibility improvements.
See CONTRIBUTING.md.
