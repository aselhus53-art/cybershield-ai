# Roadmap

CyberShield AI is a public-interest defensive toolkit. This roadmap is directional, not a delivery contract.

## Now

- Strict CSP with `connect-src 'none'` and a visible zero-telemetry indicator
- Local analyzers for phishing, HTTP headers, email authentication, logs, secrets, and RFC 9116 `security.txt`
- Trilingual UI, unit tests, and CI
- Published disclosure policy and architecture notes

## Next

- More fixture samples for reviewers, including a passing email-authentication header set
- Optional printable assessment view that still works offline
- Broader WCAG 2.1 AA checks, including contrast review of result badges
- Additional defensive assistant topics for mail authentication and CVD intake

## Later

- Community translations beyond Arabic, English, and Dutch
- Extra open-standards helpers that remain fully local, such as a STARTTLS/DANE explainer that does not query the network
- Signed release notes for tagged versions

## Out of scope

- Remote model APIs
- Telemetry or crash reporting
- Offensive testing features
- Paid tiers or hosted analysis
