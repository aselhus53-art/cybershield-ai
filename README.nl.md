# CyberShield AI — Defensieve beveiligingstoolkit

Gratis, open-source defensieve beveiligingscontroles die volledig op je eigen
apparaat draaien. Geen account, geen uploads, geen telemetrie, geen cookies,
geen trackers, geen externe CDN's.

- 🌐 **Live demo / installeerbare PWA:** https://aselhus53-art.github.io/cybershield-ai/
- 📦 **CLI:** `npx cybershield-check --help`
- 🌍 Webinterface in het Arabisch (RTL), Engels en Nederlands.
  Volledige documentatie: [README.md](README.md) (Engels).

## Waarom?

De meeste tools om een verdachte link, header of e-mail te controleren vragen
je om gevoelige gegevens naar iemands server te sturen. CyberShield AI doet
het omgekeerde: alle analyses draaien lokaal in je browser of terminal. Het
phishingbericht, logbestand of geheim dat je onderzoekt verlaat je apparaat
dus nooit. Gebouwd voor particulieren, kleine teams, studenten en
maatschappelijke organisaties — in hun eigen taal.

## Webapp (offline PWA)

Open de [live demo](https://aselhus53-art.github.io/cybershield-ai/) en
installeer de app via de knop *App installeren* (Chrome/Edge/Android) of via
Delen → *Zet op beginscherm* (iPhone/iPad). Na de eerste keer laden werkt de
app **100% offline**.

Tools: defensieve assistent, phishing-analyse (deterministische score
0–100), beveiligingsheaders met kant-en-klare fixes voor Nginx/Apache/Express,
e-mailauthenticatie (SPF/DKIM/DMARC), loganalyse met MITRE ATT&CK-tags,
scanner voor gelekte secrets, wachtwoordtools, hash-generator,
hardening-checklist, incident-playbooks, security.txt-validator/generator
(RFC 9116) en export naar JSON/Markdown.

## CLI: `cybershield-check`

Nul runtime-dependencies, Node.js >= 18. Elk commando ondersteunt `--json`
en CI-vriendelijke exitcodes (`0` ok, `1` bevindingen, `2` gebruiksfout).

```bash
npx cybershield-check headers https://example.org
npx cybershield-check phishing "Dringend: verifieer uw account via http://voorbeeld.top/login"
npx cybershield-check secrets ./src
npx cybershield-check securitytxt https://example.org
npx cybershield-check password --generate --length 24
npx cybershield-check email --file headers.txt
npx cybershield-check logs --file auth.log
```

## Privacy

Local-first ontwerp: de enige netwerkverzoeken zijn degene die je expliciet
vraagt (`headers <url>`, `securitytxt <url>`). Gevonden secrets worden
gemaskeerd weergegeven en gecontroleerde wachtwoorden worden nooit getoond.
Scores leggen uit *waarom* iets is gemarkeerd en hoe je het oplost; een lage
score is een richtlijn, geen garantie. Alleen voor defensief gebruik.

## Ontwikkeling

```bash
git clone https://github.com/aselhus53-art/cybershield-ai.git
cd cybershield-ai
npm test
python3 -m http.server 8000   # PWA op http://localhost:8000
```

Zie [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) en
[CHANGELOG.md](CHANGELOG.md).

## Licentie

[MIT](LICENSE) © 2026 Aseel Al-Rusabi (Gouda, Nederland).
