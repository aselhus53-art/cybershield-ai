<!-- LinkedIn-lanceringspost (Nederlands). Vervang alleen indien nodig de
     definitieve links na publicatie. Voeg een screenshot van de PWA toe. -->

De meeste tools om een verdachte link, e-mail of logbestand te controleren
vragen je om gevoelige gegevens naar iemands server te sturen. Ik wilde het
omgekeerde.

Vandaag publiceer ik CyberShield AI v1.0.4 — een gratis, open-source (MIT)
defensieve beveiligingstoolkit die volledig op je eigen apparaat draait:

🔹 Installeerbare webapp (PWA) die 100% offline werkt, in het Arabisch,
   Engels en Nederlands
🔹 Phishing-analyse met een verklaarbare phishing-indicatie van 0–100, controle van
   beveiligingsheaders met kant-en-klare fixes, SPF/DKIM/DMARC-checks,
   loganalyse met MITRE ATT&CK-koppelingen, een secrets-scanner en een
   security.txt-validator
🔹 Een CLI zonder dependencies, voor terminal en CI:
   `npx cybershield-check headers https://jouw-site.example`
🔹 Nul telemetrie, nul cookies, nul trackers, nul CDN's. De gegevens die je
   onderzoekt verlaten je apparaat nooit.

Ik heb het gebouwd voor particulieren, kleine teams, studenten en
maatschappelijke organisaties die praktische defensieve hulp nodig hebben in
hun eigen taal — en voor iedereen die liever geen phishingmail uploadt naar
de website van een vreemde om te ontdekken of die gevaarlijk is.

Installeren kan op drie manieren:
📱 Webapp: open de link en kies 'Toevoegen aan startscherm' — werkt daarna volledig offline
💻 CLI: npx cybershield-check --help (of: npm install -g cybershield-check)
📦 Download: zip/tgz via de GitHub Release v1.0.4

Probeer het live: https://aselhus53-art.github.io/cybershield-ai/
Broncode: https://github.com/aselhus53-art/cybershield-ai

Feedback, issues en pull requests zijn van harte welkom.

#OpenSource #CyberSecurity #Privacy #InfoSec #Nederland
