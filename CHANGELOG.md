# Changelog

All notable changes to CyberShield AI / cybershield-check are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.3] - 2026-12-21

### Documentation
- Local-vs-manual-input scope table (what runs 100% locally, what the CLI
  fetches only on explicit URL, no live DNS lookups), real example outputs
  (log triage, benign phishing), requirements/limits, heuristic-score
  caveats, and AI naming transparency (local rule-based assistant, no ML
  model or generative AI). Roadmap expanded (npm trusted publishing,
  opt-in online checks, accessibility pass). Short versions in Dutch and
  Arabic READMEs. Service-worker cache bumped to `v1.0.3`. No behavior
  change.

## [1.0.2] - 2026-12-21

### Fixed
- Assistant welcome message now follows the UI language when switching
  Arabic/English/Dutch (previously stayed in Arabic until the chat was
  cleared). Service-worker cache bumped to `v1.0.2`.

## [1.0.1] - 2026-12-20

### Security
- CSP hardening to meet the static privacy contract: all inline JavaScript
  externalized to `app.js`/`pwa.js`, `script-src 'self'` with no
  `'unsafe-inline'`, `connect-src 'none'`, and no inline `style` attributes
  in `index.html`. Service-worker cache bumped to `v1.0.1` and precaches the
  new scripts.

## [1.0.0] - 2026-12-20

### Added
- Offline-first PWA: installable on phone and desktop, works fully offline
  after first load (service worker app-shell cache), trilingual UI
  (Arabic RTL, English, Dutch).
- Web toolkit: local defensive assistant, phishing triage, security-headers
  grading, email authentication (SPF/DKIM/DMARC) checks, log analysis with
  MITRE ATT&CK tags, exposed-secrets scanning, password strength/generator,
  hash generator, hardening checklist, incident-response playbooks,
  security.txt validator/generator, JSON/Markdown export.
- `cybershield-check` CLI (zero runtime dependencies, Node >= 18):
  `headers`, `phishing`, `secrets`, `securitytxt` (validate + generate),
  `password` (generate/check), `hash`, `email`, `logs` — all with `--json`
  output and CI-friendly exit codes (0 ok, 1 findings, 2 usage error).
- Deterministic phishing scoring (same input, same score in any language).
- Test suite (`node:test`) covering every command's core logic.
- GitHub Actions: CI (Node 18/20/22), GitHub Pages deploy, npm publish on
  release with provenance.
- `security.txt` (RFC 9116) for the project site itself.

### Privacy
- Zero telemetry, zero cookies, zero trackers, zero third-party CDNs.
  All analysis runs locally in the browser or on your machine.
