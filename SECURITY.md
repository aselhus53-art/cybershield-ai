# Security Policy

CyberShield AI is a defensive, local-first toolkit: the web app runs entirely
in your browser and the CLI runs entirely on your machine. Neither collects
telemetry.

## Reporting a vulnerability

Please report vulnerabilities privately to:
**aselhus53@gmail.com**
(or via GitHub's private vulnerability reporting on this repository).

Please include: affected version/component (PWA or CLI), steps to reproduce,
and impact. We aim to acknowledge reports within 7 days.

Please do **not** open a public issue for an unpatched vulnerability, and do
not test against systems you do not own or have permission to test.

## Supported versions

| Version | Supported |
|---------|-----------|
| 1.0.x   | ✅        |

## Scope notes

- Heuristic scores (phishing, headers, logs) are guidance, not a guarantee;
  a low score does not prove something is safe.
- If the secrets scanner finds a real credential in your code, rotate it
  first — removing it from the file does not un-leak it.
