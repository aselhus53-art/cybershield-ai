# CyberShield AI — Trilingual Glossary (EN / AR / NL)

English is the technical reference; Arabic and Dutch are written for clarity to non-specialists, not literal translation. Machine-readable version: [`glossary.json`](glossary.json).

| Concept | English (reference) | العربية | Nederlands | Note |
|---|---|---|---|---|
| local-first | Local-first / local processing | معالجة محلية على الجهاز | Lokale verwerking | Analysis runs on the user's device; no data is sent out. |
| offline | Works offline | يعمل دون اتصال | Werkt offline | PWA features available without a network after first load. |
| zero-telemetry | Zero telemetry, no trackers | بلا تتبع أو إرسال بيانات خارجية | Geen telemetrie of trackers | Plain privacy statement; avoid legalistic wording. |
| phishing-score | Phishing score (0–100) | مؤشر اشتباه التصيد (0–100) | Phishing-indicatie (0–100) | An indicator/estimate from rules — never a definitive verdict. |
| explainable-score | Explainable score | درجة قابلة للتفسير | Verklaarbare score | Every point is itemised so users see why. |
| security-headers | Security headers | ترويسات الأمان | Security headers | Dutch keeps the English term (standard usage); Arabic uses ترويسات الأمان. |
| ready-fixes | Ready-to-use fixes | إصلاحات جاهزة | Kant-en-klare fixes | Copy-paste configuration snippets. |
| email-authentication | Email authentication | مصادقة البريد | E-mailverificatie | Umbrella term for SPF/DKIM/DMARC checks. |
| spf-dkim-dmarc | SPF / DKIM / DMARC checks | فحوصات SPF / DKIM / DMARC | SPF / DKIM / DMARC-controles | Abbreviations stay in Latin script in all languages. |
| log-analysis | Log analysis | تحليل السجلات | Loganalyse | Local triage of pasted log lines. |
| mitre-links | MITRE ATT&CK tags | روابط MITRE ATT&CK | MITRE ATT&CK-koppelingen | Likely technique links, not proof of that technique. |
| secrets-scanner | Secrets scanner | فاحص الأسرار الحساسة | Secrets-scanner | Clarify in subtitle: API keys, tokens, passwords (مفاتيح/رموز). |
| securitytxt-validator | security.txt validator | مدقق security.txt | security.txt-validator | File name security.txt is never translated. |
| cli | CLI | واجهة سطر الأوامر (CLI) | CLI | npx cybershield-check; keep CLI in Latin script. |
| false-positive-negative | False positive / false negative | إيجابي كاذب / سلبي كاذب | Fout-positief / fout-negatief | Explain in the limits section for non-specialists. |

## Do Not Translate

`MITRE ATT&CK`, `SPF`, `DKIM`, `DMARC`, `CLI`, `security.txt`, `npx cybershield-check`, `PWA`, `MIT`, `CSP`, `HSTS`, `XSS`, `MFA`, `OWASP`, `GDPR/AVG`, `Node.js`, `npm`, `GitHub`, `JSON`, `Markdown`

## Usage rules

- Indicator, not verdict: scores are heuristic estimates (مؤشر/تقدير, indicatie/inschatting); never phrase them as proof.
- Short label + subtitle: keep button/tab labels short; put the explanation in a subtitle or tooltip.
- Latin script stays: standard names/abbreviations/commands (see Do Not Translate) are never transliterated.
- LTR isolation: commands, paths, headers and code inside Arabic (RTL) text live in dir=ltr / unicode-bidi:isolate containers.
- Key parity: every i18n key exists in ar, en and nl (159 keys at v1.0.4); add new keys to all three in the same change.
- Same score everywhere: UI and CLI weights are identical and parity-tested (test/parity.test.js).
