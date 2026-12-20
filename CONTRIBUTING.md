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

## Translations

The web UI ships in Arabic (RTL), English and Dutch. Translation fixes are
very welcome; keep security terminology consistent with the existing strings.

## Pull requests

- One topic per PR, with tests passing (`npm test`).
- Describe the defensive use case and any scoring changes.
- By contributing you agree your work is licensed under the MIT License.
