# Contributing

Thank you for helping improve CyberShield AI. This project stays useful only if it remains local, defensive, and reviewable.

## Ground rules

- Keep the site 100% static, zero-build, and zero-dependency
- Do not add analytics, CDNs, remote fonts, cookies, or network calls
- Do not weaken the Content-Security-Policy, especially `connect-src 'none'`
- Keep offensive assistance out of the assistant and the docs
- Preserve Arabic RTL, English, and Dutch strings for every new UI label
- Do not add personal phone numbers, street addresses, or private emails

## Development

```bash
python3 -m http.server 8080
node --test
```

Open `http://localhost:8080/` or serve the parent folder so the app is available under `/cybershield-ai/`.

## Pull requests

1. Describe the user-facing change and the privacy impact
2. Add or update unit tests for analyzer logic
3. Run `node --test` and confirm it passes
4. If you change `index.html`, keep the CSP meta tag and avoid inline script or style
5. Update `README.md` when tools or guarantees change

## Accessibility

New controls need a visible label, keyboard access, and a sufficient focus style. Status messages that appear after analysis should remain in an `aria-live` region.

## Security reports

Do not file public issues for undisclosed vulnerabilities. Follow [SECURITY.md](./SECURITY.md).
