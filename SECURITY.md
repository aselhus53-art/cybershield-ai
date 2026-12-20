# Security Policy

CyberShield AI is a client-side defensive toolkit. This policy describes how to report vulnerabilities and how the project handles disclosure. It follows RFC 9116 and NCSC-NL Coordinated Vulnerability Disclosure (CVD) practice. It is not a certification of NIS2, the Dutch Cyberbeveiligingswet (Cbw), or the EU Cyber Resilience Act.

## Supported versions

The `main` branch and the GitHub Pages deployment at [https://aselhus53-art.github.io/cybershield-ai/](https://aselhus53-art.github.io/cybershield-ai/) are the supported surfaces.

## How to report

Please use GitHub private vulnerability reporting:

- [Open a security advisory](https://github.com/aselhus53-art/cybershield-ai/security/advisories/new)

A machine-readable contact file is published at:

- [https://aselhus53-art.github.io/cybershield-ai/.well-known/security.txt](https://aselhus53-art.github.io/cybershield-ai/.well-known/security.txt)

Do not include exploit payloads, live credentials, or personal data that is not needed to reproduce the issue.

## What to include

- A short description of the issue and the affected file or UI flow
- Steps to reproduce on the static site or with `node --test`
- Impact on confidentiality, integrity, or availability
- Whether the issue is already public

## Response targets

- Acknowledgement within 7 days
- Status update within 14 days
- Coordinated disclosure after a fix is available, or after 90 days if a fix is delayed, unless a shorter window is required to protect users

## Safe harbour

Good-faith research that stays within this policy, avoids privacy harm, and does not disrupt the GitHub Pages site is welcome. Testing that targets other people’s systems, accounts, or data is out of scope.

## Out of scope

- Social engineering of the maintainer
- Denial-of-service against GitHub or GitHub Pages
- Reports that only restate the documented heuristic limits of the analyzers

## Preferred languages

English, Dutch, and Arabic.
