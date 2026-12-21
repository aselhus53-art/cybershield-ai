# Contributing to CyberShield AI

Thanks for helping make defensive security tooling free, private and accessible.

## Ground rules

- **Defensive only.** Contributions must help people protect systems. No
  exploit, phishing-kit, credential-stuffing or evasion functionality.
- **Local-first privacy.** No telemetry, analytics, trackers, cookies or
  third-party CDNs — in the PWA or the CLI. Analysis must run on the user's
  device. The only network calls allowed are ones the user explicitly asks
  for (e.g. `headers <url>` fetching that URL).
- **Zero runtime dependencies** for the CLI. Node >= 18 built-ins only.
- **Deterministic scoring.** Same input must produce the same score,
  regardless of UI language.

## Development

```bash
git clone https://github.com/aselhus53-art/cybershield-ai.git
cd cybershield-ai
npm test                 # node:test suite, no install step needed
node bin/cybershield-check.js --help
python3 -m http.server 8000   # then open http://localhost:8000 for the PWA
```

Note: the service worker only registers on HTTPS or localhost, which is
expected browser behaviour.

## Adding a check or heuristic

1. Put pure logic in `lib/` (no I/O), wire the CLI in `bin/`.
2. Add tests in `test/cli.test.js` and fixtures in `test/fixtures/`.
   Fixture secrets must be obviously fake (zeros/repeated letters).
3. Explain scoring in the finding message itself — users should understand
   *why* something was flagged, and get a concrete fix.
4. Keep output mask-safe: never print a full secret or password.

## Adding a detection rule (checklist)

1. Implement the signal in **both** surfaces with identical weight and
   conditions: `lib/` (CLI) and the `PARITY-BEGIN/END` block in `app.js`
   (web UI). Scoring parity is a product guarantee, not a nicety.
2. Add the case to `test/parity.test.js` (`PHISH_CASES` / `HEADER_CASES`)
   and a fixture if it needs one. `npm test` must stay green.
3. Document the weight in the README scoring table in the same PR.
4. Phrase findings as indicators ("possible…", "likely…"), never as
   proof, and give a concrete next step.
5. Mask-safe output: never print a full secret, password or token.

## Translations

The web UI ships in Arabic (RTL), English and Dutch. Translation fixes are
very welcome. To keep consistency:

- Follow the [trilingual glossary](docs/GLOSSARY.md)
  ([`docs/glossary.json`](docs/glossary.json)): use مؤشر اشتباه /
  Phishing-indicatie for the score, فاحص الأسرار الحساسة /
  Secrets-scanner, روابط MITRE ATT&CK / MITRE ATT&CK-koppelingen, etc.
- Respect the **Do Not Translate** list (MITRE ATT&CK, SPF/DKIM/DMARC,
  CLI, security.txt, commands) — Latin script in every language.
- Keep tab/button labels short; explanations go in subtitles.
- Every i18n key must exist in all three languages in the same change
  (159 keys each at v1.0.4); check RTL rendering of code/commands
  (LTR-isolated containers) before submitting.

## Pull requests

- One topic per PR, with tests passing (`npm test`).
- Describe the defensive use case and any scoring changes.
- By contributing you agree your work is licensed under the MIT License.
