<!-- LinkedIn launch post (English). Replace nothing except, if needed,
     the final links after publishing. Attach a screenshot of the PWA. -->

Most tools that check a suspicious link, email or log file ask you to paste
sensitive data into someone else's server. I wanted the opposite.

Today I'm releasing CyberShield AI v1.0.4 — a free, open-source (MIT)
defensive security toolkit that runs entirely on your own device:

🔹 Installable web app (PWA) that works 100% offline, in Arabic, English
   and Dutch
🔹 Phishing triage with an explainable 0–100 score, security-headers
   grading with ready-made fixes, SPF/DKIM/DMARC checks, log analysis with
   MITRE ATT&CK tags, a secrets scanner, and a security.txt validator
🔹 A zero-dependency CLI for terminals and CI:
   `npx cybershield-check headers https://your-site.example`
🔹 Zero telemetry, zero cookies, zero trackers, zero CDNs. The data you
   investigate never leaves your machine.

I built it for individuals, small teams, students and community
organisations who need practical defensive guidance in their own language —
and for anyone who would rather not upload a phishing email to a stranger's
website to find out if it's dangerous.

Three ways to install:
📱 Web app: open the link and choose 'Add to Home Screen' — then it works fully offline
💻 CLI: npx cybershield-check --help (or: npm install -g cybershield-check)
📦 Download: zip/tgz via the GitHub Release v1.0.4

Try it live: https://aselhus53-art.github.io/cybershield-ai/
Source code: https://github.com/aselhus53-art/cybershield-ai

Feedback, issues and pull requests are very welcome — especially on the
Dutch/Arabic translations and on which defensive checks you'd like to see
next.

#OpenSource #CyberSecurity #Privacy #InfoSec #Netherlands
