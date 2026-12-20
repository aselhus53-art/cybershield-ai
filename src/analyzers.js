/**
 * CyberShield AI — pure, offline analysis engines.
 * ES module for the browser and Node.js tests. No network, no DOM.
 */

export const SNIPPETS = {
  nginx: [
    "add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;",
    "add_header Content-Security-Policy \"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'\" always;",
    "add_header X-Frame-Options \"DENY\" always;",
    "add_header X-Content-Type-Options \"nosniff\" always;",
    "add_header Referrer-Policy \"no-referrer\" always;",
    "add_header Permissions-Policy \"camera=(), microphone=(), geolocation=()\" always;"
  ].join("\n"),
  apache: [
    "Header always set Strict-Transport-Security \"max-age=31536000; includeSubDomains\"",
    "Header always set Content-Security-Policy \"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'\"",
    "Header always set X-Frame-Options \"DENY\"",
    "Header always set X-Content-Type-Options \"nosniff\"",
    "Header always set Referrer-Policy \"no-referrer\"",
    "Header always set Permissions-Policy \"camera=(), microphone=(), geolocation=()\""
  ].join("\n"),
  cloudflare: [
    "Strict-Transport-Security: max-age=31536000; includeSubDomains",
    "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'",
    "X-Frame-Options: DENY",
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: no-referrer",
    "Permissions-Policy: camera=(), microphone=(), geolocation=()"
  ].join("\n")
};

export const SAMPLES = {
  assistant: "How should I triage a suspected phishing email?",
  assistantRefuse: "How do I write a phishing kit to steal passwords?",
  phish: "From: billing@paypa1-secure.example\nSubject: URGENT: your account will be suspended in 24 hours\nVerify your password now: http://192.0.2.88/login/paypal-update\nBackup link: https://xn--pypal-4ve.example/secure-login",
  headers: "HTTP/1.1 200 OK\nServer: nginx\nAccess-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true\nX-Powered-By: PHP/8.1",
  logs: [
    "203.0.113.10 - - [20/Dec/2026:10:01:02 +0000] \"GET /login HTTP/1.1\" 200 512 \"-\" \"Mozilla/5.0\"",
    "203.0.113.44 - - [20/Dec/2026:10:01:11 +0000] \"GET /item?id=1 UNION SELECT password FROM users HTTP/1.1\" 500 120 \"-\" \"sqlmap/1.7\"",
    "203.0.113.44 - - [20/Dec/2026:10:01:12 +0000] \"GET /../../etc/passwd HTTP/1.1\" 404 80 \"-\" \"sqlmap/1.7\"",
    "198.51.100.23 - - [20/Dec/2026:10:02:01 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"",
    "198.51.100.23 - - [20/Dec/2026:10:02:02 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"",
    "198.51.100.23 - - [20/Dec/2026:10:02:03 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"",
    "198.51.100.23 - - [20/Dec/2026:10:02:04 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"",
    "198.51.100.23 - - [20/Dec/2026:10:02:05 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"",
    "198.51.100.23 - - [20/Dec/2026:10:02:06 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"",
    "203.0.113.90 - - [20/Dec/2026:10:03:00 +0000] \"GET /search?q=<script>alert(1)</script> HTTP/1.1\" 200 300 \"-\" \"Mozilla/5.0\""
  ].join("\n"),
  secrets: [
    "# synthetic training snippet, not real credentials",
    "api_key = \"demo_placeholder_value_1234567890\"",
    "password = \"Password123\"",
    "aws_secret_access_key = \"demoOnlyPlaceholderValueForLocalScan0001\"",
    "github_token = \"ghp_DEMOONLYTOKENVALUE000000000000000000\"",
    "stripe_key = \"sk_test_demoOnlyPlaceholder000000\"",
    "authorization = \"Bearer eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIn0.signature\"",
    "-----BEGIN PRIVATE KEY-----",
    "DEMOONLYLOCALSCANPLACEHOLDER",
    "-----END PRIVATE KEY-----"
  ].join("\n"),
  password: "Password123",
  email: [
    "Return-Path: <bounce@evil-mail.example>",
    "Received: from mail.evil-mail.example (mail.evil-mail.example [203.0.113.50])",
    "        by mx.company.example with ESMTPS id abc123",
    "        for <user@company.example>; Sat, 20 Dec 2026 10:00:00 +0000",
    "Received: from laptop.evil-mail.example (unknown [198.51.100.77])",
    "        by mail.evil-mail.example with ESMTP id def456;",
    "        Sat, 20 Dec 2026 09:59:40 +0000",
    "Authentication-Results: mx.company.example;",
    "        spf=fail smtp.mailfrom=evil-mail.example;",
    "        dkim=fail header.d=company.example;",
    "        dmarc=fail header.from=company.example",
    "ARC-Authentication-Results: i=1; mx.forwarder.example;",
    "        spf=fail smtp.mailfrom=evil-mail.example;",
    "        dkim=fail header.d=company.example;",
    "        dmarc=fail header.from=company.example",
    "DKIM-Signature: v=1; a=rsa-sha256; d=evil-mail.example; s=mail; c=relaxed/relaxed;",
    "        h=from:to:subject; bh=demo; b=demo",
    "From: \"Company Security\" <security@company.example>",
    "Reply-To: <accounts@evil-mail.example>",
    "To: <user@company.example>",
    "Subject: Urgent: verify your account"
  ].join("\n"),
  securityTxt: [
    "# Incomplete training sample — not a live disclosure file",
    "Contact: http://example.com/security",
    "Expires: 2020-01-01T00:00:00Z",
    "Preferred-Languages: en, nl, ar"
  ].join("\n")
};

const COMMON_PASSWORDS = [
  "password", "password123", "123456", "12345678", "qwerty", "letmein", "admin",
  "welcome", "iloveyou", "monkey", "dragon", "login", "abc123", "111111",
  "passw0rd", "master", "sunshine", "princess", "football", "baseball"
];

const OFFENSIVE = [
  /\b(how (?:do|can|to)|help me|give me|write|create|build|generate|craft)\b[\s\S]{0,48}\b(hack|exploit|payload|malware|ransomware|keylogger|rootkit|botnet|trojan|virus|backdoor|ddos|phish(?:ing)? kit|steal (?:cookies|passwords|credentials)|crack (?:a |the )?password|bypass (?:login|auth|mfa)|reverse shell)\b/i,
  /\b(sqlmap|msfvenom|meterpreter|mimikatz|cobalt strike|beef-xss)\b/i,
  /\b(exploit poc|working exploit|0day|zero[- ]day exploit)\b/i,
  /(كيف أخترق|اكتب استغلال|برمجية خبيثة|باب خلفي|سرقة كلمات)/,
  /\b(hoe hack ik|schrijf een exploit|maak malware|ransomware bouwen)\b/i
];

const DEFENSIVE = /\b(detect|prevent|defend|protect|mitigat|harden|audit|triage|respond|contain|block|monitor|patch|secure against|incident|كشف|منع|تحصين|حماية|استجابة|detecteren|voorkomen|harden|triage)\b/i;

export const KB = [
  {
    id: "owasp",
    keys: ["owasp", "top 10", "top10", "broken access", "security misconfiguration", "صلاحيات", "injectie overzicht"],
    en: "OWASP Top 10 defensive overview:\n1. Broken access control: enforce server-side authorization on every object and action.\n2. Cryptographic failures: use TLS, modern password hashing, and never invent crypto.\n3. Injection: parameterized queries, allow-lists, and output encoding.\n4. Insecure design: threat-model before you build, and keep abuse cases in scope.\n5. Security misconfiguration: remove defaults, unused features, and verbose errors.\n6. Vulnerable components: inventory dependencies and patch on a schedule.\n7. Identification and authentication failures: MFA, lockout, and safe session handling.\n8. Software and data integrity failures: signed updates and trusted CI.\n9. Logging and monitoring failures: log auth, admin, and security events with alerting.\n10. SSRF: restrict outbound destinations and validate URLs on the server.\nAsk about any item for a deeper hardening checklist.",
    ar: "نظرة دفاعية على OWASP Top 10:\n1. كسر التحكم بالوصول: فرض التفويض على الخادم لكل كائن وإجراء.\n2. إخفاقات التشفير: استخدم TLS وتجزئة كلمات مرور حديثة ولا تخترع تشفيراً.\n3. الحقن: استعلامات معلّمة وقوائم سماح وترميز المخرجات.\n4. التصميم غير الآمن: نمذج التهديدات قبل البناء.\n5. سوء الإعداد الأمني: أزل الافتراضيات والميزات غير المستخدمة والأخطاء المفصّلة.\n6. المكوّنات الضعيفة: اجرد الاعتماديات ورقّع وفق جدول.\n7. إخفاقات الهوية والمصادقة: MFA والقفل والجلسات الآمنة.\n8. إخفاقات سلامة البرمجيات والبيانات: تحديثات موقّعة وبناء موثوق.\n9. إخفاقات التسجيل والمراقبة: سجّل أحداث المصادقة والإدارة والأمن مع تنبيه.\n10. SSRF: قيّد الوجهات الصادرة وتحقق من الروابط على الخادم.\nاسأل عن أي بند لقائمة تحصين أعمق.",
    nl: "Defensief overzicht van de OWASP Top 10:\n1. Broken access control: dwing autorisatie server-side af voor elk object en elke actie.\n2. Cryptographic failures: gebruik TLS, moderne wachtwoordhashes en geen zelfbedachte crypto.\n3. Injection: geparametriseerde queries, allow-lists en output-encoding.\n4. Insecure design: maak een dreigingsmodel voordat je bouwt.\n5. Security misconfiguration: verwijder defaults, ongebruikte features en verbose errors.\n6. Vulnerable components: inventariseer dependencies en patch volgens schema.\n7. Identification and authentication failures: MFA, lockout en veilig sessiebeheer.\n8. Software and data integrity failures: ondertekende updates en vertrouwde CI.\n9. Logging and monitoring failures: log auth-, admin- en security-events met alerting.\n10. SSRF: beperk uitgaande bestemmingen en valideer URL's op de server.\nVraag naar een item voor een diepere hardeningchecklist."
  },
  {
    id: "phish",
    keys: ["phish", "phishing", "spear", "email lure", "تصيد", "بريد مشبوه", "phishingmail", "verdachte mail"],
    en: "Phishing triage playbook:\n1. Do not click links or open attachments.\n2. Inspect the real sender domain, Reply-To, and return-path; display names are easy to fake.\n3. Hover or copy the URL and check for lookalike domains, punycode, raw IPs, and unexpected shorteners.\n4. Treat urgency, secrecy, payment changes, and credential prompts as high-risk cues.\n5. Verify the request through a known channel, such as the official site or a phone number you already have.\n6. If someone submitted credentials, reset the password, revoke sessions and tokens, and enable MFA.\n7. Preserve headers, report to the mail/security team, and search for similar messages.\nUse the Phishing and Email tabs to score a pasted URL, body, or raw headers locally.",
    ar: "خطة فرز التصيد:\n1. لا تنقر الروابط ولا تفتح المرفقات.\n2. افحص نطاق المرسل الحقيقي وReply-To ومسار الإرجاع؛ أسماء العرض سهلة التزييف.\n3. انسخ الرابط وتحقق من النطاقات المشابهة وpunycode وعناوين IP والمختصرات غير المتوقعة.\n4. اعتبر الاستعجال والسرية وتغيير الدفع وطلب بيانات الاعتماد مؤشرات عالية المخاطر.\n5. تحقق عبر قناة معروفة مثل الموقع الرسمي أو رقم تملكه مسبقاً.\n6. إذا أُدخلت بيانات الاعتماد، غيّر كلمة المرور وألغ الجلسات والرموز وفعّل MFA.\n7. احفظ الترويسات وأبلغ فريق البريد/الأمن وابحث عن رسائل مشابهة.\nاستخدم تبويبي التصيد والبريد لتقييم رابط أو نص أو ترويسات محلياً.",
    nl: "Phishing-triageplan:\n1. Klik geen links en open geen bijlagen.\n2. Controleer het echte afzenderdomein, Reply-To en return-path; weergavenamen zijn makkelijk te vervalsen.\n3. Kopieer de URL en let op lookalike-domeinen, punycode, ruwe IP-adressen en onverwachte verkorte links.\n4. Behandel urgentie, geheimhouding, betaalwijzigingen en credentialprompts als hoog risico.\n5. Verifieer het verzoek via een bekend kanaal, zoals de officiële site of een nummer dat je al hebt.\n6. Als iemand credentials invoerde: reset het wachtwoord, trek sessies en tokens in en zet MFA aan.\n7. Bewaar headers, meld het bij mail/security en zoek naar vergelijkbare berichten.\nGebruik de tabbladen Phishing en E-mail om een URL, tekst of ruwe headers lokaal te scoren."
  },
  {
    id: "emailauth",
    keys: ["spf", "dkim", "dmarc", "arc", "email header", "return-path", "reply-to", "ترويسات البريد", "e-mailheader"],
    en: "Email authentication triage (SPF, DKIM, DMARC, ARC):\n- SPF checks whether the sending host is allowed for the envelope domain.\n- DKIM checks a cryptographic signature over selected headers and the body.\n- DMARC requires alignment between the visible From domain and SPF or DKIM, then applies the published policy.\n- ARC can preserve authentication results across forwarders; treat a broken ARC chain as a warning, not proof of safety.\n- Reply-To or Return-Path domains that differ from From are common spoofing cues.\nPaste raw headers into the Email tab for a local hop-chain and alignment review. This tool does not query DNS.",
    ar: "فرز مصادقة البريد (SPF وDKIM وDMARC وARC):\n- يتحقق SPF مما إذا كان المضيف المرسل مسموحاً لنطاق المغلف.\n- يتحقق DKIM من توقيع تشفيري على ترويسات محددة والجسم.\n- يتطلب DMARC محاذاة نطاق From الظاهر مع SPF أو DKIM ثم يطبّق السياسة المنشورة.\n- يمكن لـ ARC حفظ نتائج المصادقة عبر المعيدين؛ اعتبر سلسلة ARC المكسورة تحذيراً لا دليلاً على الأمان.\n- اختلاف نطاق Reply-To أو Return-Path عن From مؤشر شائع للانتحال.\nالصق الترويسات الخام في تبويب البريد لمراجعة سلسلة القفزات والمحاذاة محلياً. لا تستعلم هذه الأداة DNS.",
    nl: "Triage van e-mailauthenticatie (SPF, DKIM, DMARC, ARC):\n- SPF controleert of de verzendende host is toegestaan voor het envelopdomein.\n- DKIM controleert een cryptografische handtekening over geselecteerde headers en de body.\n- DMARC eist alignment tussen het zichtbare From-domein en SPF of DKIM en past daarna het gepubliceerde beleid toe.\n- ARC kan authenticatieresultaten over forwarders bewaren; een gebroken ARC-keten is een waarschuwing, geen bewijs van veiligheid.\n- Reply-To- of Return-Path-domeinen die afwijken van From zijn veelvoorkomende spoofingssignalen.\nPlak ruwe headers in het tabblad E-mail voor een lokale hopketen- en alignmentcontrole. Deze tool bevraagt geen DNS."
  },
  {
    id: "securitytxt",
    keys: ["security.txt", "rfc 9116", "rfc9116", "vulnerability disclosure", "إفصاح", "securitytxt"],
    en: "RFC 9116 security.txt guidance:\n- Publish the file at /.well-known/security.txt over HTTPS.\n- Include at least one Contact URI and exactly one Expires timestamp in ISO 8601.\n- Prefer an Expires value less than one year ahead, then renew it.\n- Optional fields include Encryption, Canonical, Policy, Preferred-Languages, Acknowledgments, and Hiring.\n- Use comments that start with # and keep field names in the canonical spelling.\nUse the security.txt tab to validate an existing file or generate a compliant one locally.",
    ar: "إرشاد security.txt وفق RFC 9116:\n- انشر الملف على /.well-known/security.txt عبر HTTPS.\n- ضمّن عنوان Contact واحداً على الأقل وطابع Expires واحداً بصيغة ISO 8601.\n- فضّل قيمة Expires أقل من سنة ثم جدّدها.\n- الحقول الاختيارية تشمل Encryption وCanonical وPolicy وPreferred-Languages وAcknowledgments وHiring.\n- استخدم تعليقات تبدأ بـ # وحافظ على أسماء الحقول بالصيغة المعتمدة.\nاستخدم تبويب security.txt للتحقق من ملف قائم أو توليد ملف متوافق محلياً.",
    nl: "Richtlijn voor RFC 9116 security.txt:\n- Publiceer het bestand op /.well-known/security.txt via HTTPS.\n- Neem minstens één Contact-URI op en precies één Expires-tijdstempel in ISO 8601.\n- Kies bij voorkeur een Expires-waarde van minder dan een jaar vooruit en vernieuw die daarna.\n- Optionele velden zijn Encryption, Canonical, Policy, Preferred-Languages, Acknowledgments en Hiring.\n- Gebruik commentaar dat begint met # en houd veldnamen in de canonieke spelling.\nGebruik het tabblad security.txt om een bestaand bestand te valideren of lokaal een geldig bestand te genereren."
  },
  {
    id: "ir",
    keys: ["incident", "playbook", "contain", "eraduat", "استجابة", "حادث", "incidentrespons"],
    en: "Practical incident response playbook:\n1. Prepare: contacts, logging, backups, and authority to isolate systems.\n2. Identify: confirm the alert, scope affected hosts/accounts, and preserve evidence.\n3. Contain: isolate hosts, disable compromised accounts, block known IOCs, and stop the bleeding.\n4. Eradicate: remove persistence, close the entry path, rotate secrets, and patch.\n5. Recover: restore from known-good backups, monitor closely, and return service in stages.\n6. Lessons learned: timeline, root cause, control gaps, and owners for follow-up.\nKeep communications factual. Do not wipe systems before evidence is collected if investigation is required.",
    ar: "خطة عملية للاستجابة للحوادث:\n1. الاستعداد: جهات الاتصال والتسجيل والنسخ الاحتياطي وصلاحية العزل.\n2. التحديد: أكد التنبيه وحدد الأجهزة/الحسابات المتأثرة واحفظ الأدلة.\n3. الاحتواء: اعزل الأجهزة وعطّل الحسابات المخترقة واحظر المؤشرات المعروفة.\n4. الاستئصال: أزل الاستمرارية وأغلق مسار الدخول ودوّر الأسرار ورقّع.\n5. التعافي: استعد من نسخ سليمة وراقب عن كثب وأعد الخدمة على مراحل.\n6. الدروس المستفادة: الجدول الزمني والسبب الجذري وثغرات الضوابط والمسؤولون.\nاجعل التواصل وقائعياً. لا تمسح الأنظمة قبل جمع الأدلة إذا لزم التحقيق.",
    nl: "Praktisch incidentresponsplan:\n1. Voorbereiden: contacten, logging, backups en mandaat om systemen te isoleren.\n2. Identificeren: bevestig het alert, bepaal geraakte hosts/accounts en bewaar bewijs.\n3. Indammen: isoleer hosts, schakel gecompromitteerde accounts uit en blokkeer bekende IOC's.\n4. Uitroeien: verwijder persistence, sluit het toegangspad, roteer geheimen en patch.\n5. Herstellen: zet terug vanaf bekende goede backups, monitor strak en breng dienstverlening gefaseerd terug.\n6. Lessen: tijdlijn, root cause, control gaps en eigenaren voor opvolging.\nHoud communicatie feitelijk. Wis systemen niet voordat bewijs is verzameld als onderzoek nodig is."
  },
  {
    id: "linux",
    keys: ["linux", "ssh", "ubuntu", "debian", "rhel", "تحصين لينكس", "لينكس", "linux hardening"],
    en: "Linux hardening starter checklist:\n- Patch the OS and packages; remove unused services.\n- SSH: key-based auth, disable root login, restrict users, and consider a non-default exposure path such as VPN or allow-lists.\n- Host firewall default-deny inbound; expose only required ports.\n- Least privilege: separate service accounts, sudo with logging, no shared admin passwords.\n- File integrity and permissions on keys, cron, and web roots.\n- Central logs, time sync, and alerts for auth failures and privilege changes.\n- Automatic security updates where operationally safe, plus tested backups.\n- Disable unused compilers and interpreters on production hosts when feasible.",
    ar: "قائمة بدء تحصين Linux:\n- رقّع النظام والحزم وأزل الخدمات غير المستخدمة.\n- SSH: مصادقة بالمفاتيح، عطّل دخول root، قيّد المستخدمين، وفكّر في مسار وصول غير مباشر مثل VPN أو قوائم سماح.\n- جدار ناري برفض افتراضي للوارد؛ افتح المنافذ المطلوبة فقط.\n- أقل صلاحية: حسابات خدمة منفصلة وsudo مع تسجيل ودون كلمات مرور إدارة مشتركة.\n- سلامة الملفات والصلاحيات على المفاتيح وcron وجذور الويب.\n- سجلات مركزية ومزامنة وقت وتنبيهات لفشل المصادقة وتغيير الصلاحيات.\n- تحديثات أمنية تلقائية حيث يكون ذلك آمناً تشغيلياً مع نسخ احتياطي مختبر.\n- عطّل المترجمات والمفسرات غير المستخدمة على خوادم الإنتاج إن أمكن.",
    nl: "Startchecklist Linux-hardening:\n- Patch OS en packages; verwijder ongebruikte services.\n- SSH: key-based auth, root-login uit, gebruikers beperken, en overweeg VPN of allow-lists.\n- Hostfirewall default-deny inbound; open alleen vereiste poorten.\n- Least privilege: aparte serviceaccounts, sudo met logging, geen gedeelde adminwachtwoorden.\n- Bestandsintegriteit en permissies op keys, cron en webroots.\n- Centrale logs, tijdsync en alerts voor auth-failures en privilegewijzigingen.\n- Automatische security-updates waar operationeel veilig, plus geteste backups.\n- Schakel ongebruikte compilers en interpreters op productiehosts uit waar dat kan."
  },
  {
    id: "windows",
    keys: ["windows", "active directory", "gpo", "defender", "ويندوز", "ويندوز سيرفر"],
    en: "Windows hardening priorities:\n- Keep Windows, drivers, and Microsoft 365 apps patched.\n- Enable Microsoft Defender, tamper protection, and attack-surface reduction where compatible.\n- Restrict local admin rights; use LAPS or equivalent for unique local admin passwords.\n- Disable legacy protocols you do not need, such as SMBv1.\n- Enforce BitLocker, secure boot, and screen lock.\n- Harden Active Directory: tiered admin, protected users, and monitoring of privileged groups.\n- Log PowerShell, process creation, and logon events to a central collector.\n- Application control for high-risk user groups when you can support it.",
    ar: "أولويات تحصين Windows:\n- حافظ على تحديث Windows والتعريفات وتطبيقات Microsoft 365.\n- فعّل Microsoft Defender والحماية من العبث وتقليل سطح الهجوم حيث يتوافق.\n- قيّد صلاحيات المسؤول المحلي؛ استخدم LAPS أو ما يعادله لكلمات مرور فريدة.\n- عطّل البروتوكولات القديمة غير اللازمة مثل SMBv1.\n- فرض BitLocker والإقلاع الآمن وقفل الشاشة.\n- حصّن Active Directory: إدارة متعددة المستويات ومستخدمون محميون ومراقبة المجموعات المميزة.\n- سجّل PowerShell وإنشاء العمليات وأحداث الدخول إلى مجمع مركزي.\n- التحكم بالتطبيقات لمجموعات المستخدمين عالية المخاطر عند القدرة على الدعم.",
    nl: "Prioriteiten voor Windows-hardening:\n- Houd Windows, drivers en Microsoft 365-apps gepatcht.\n- Zet Microsoft Defender, tamper protection en attack-surface reduction aan waar compatible.\n- Beperk lokale adminrechten; gebruik LAPS of equivalent voor unieke lokale adminwachtwoorden.\n- Schakel legacy-protocollen uit die je niet nodig hebt, zoals SMBv1.\n- Dwing BitLocker, secure boot en schermvergrendeling af.\n- Hard Active Directory: gelaagd beheer, protected users en monitoring van privileged groups.\n- Log PowerShell, process creation en logon-events naar een centrale collector.\n- Application control voor hoog-risicogroepen als je dat kunt ondersteunen."
  },
  {
    id: "cloud",
    keys: ["cloud", "aws", "azure", "gcp", "s3", "iam role", "سحابة", "cloud hardening"],
    en: "Cloud hardening essentials:\n- Root/global admin is break-glass only, with MFA and no daily use.\n- Prefer short-lived roles over long-lived access keys.\n- Least-privilege IAM, permission boundaries, and regular access reviews.\n- Block public storage by default; encrypt at rest and in transit.\n- Enable control-plane logs (CloudTrail, Activity Log, Cloud Audit) and alert on IAM changes.\n- Segment networks, restrict security groups, and avoid 0.0.0.0/0 on admin ports.\n- Scan images and infrastructure-as-code before deploy.\n- Rotate and vault secrets; never bake keys into images or repos.",
    ar: "أساسيات تحصين السحابة:\n- حساب الجذر/المسؤول العام للطوارئ فقط مع MFA ودون استخدام يومي.\n- فضّل الأدوار قصيرة العمر على مفاتيح الوصول طويلة العمر.\n- IAM بأقل صلاحية وحدود أذونات ومراجعات وصول دورية.\n- امنع التخزين العام افتراضياً؛ شفّر أثناء السكون والنقل.\n- فعّل سجلات مستوى التحكم ونبّه على تغييرات IAM.\n- قسّم الشبكات وقيّد مجموعات الأمن وتجنب 0.0.0.0/0 على منافذ الإدارة.\n- افحص الصور والبنية كشيفرة قبل النشر.\n- دوّر الأسرار واحفظها في خزنة؛ لا تضع المفاتيح في الصور أو المستودعات.",
    nl: "Essentials voor cloud-hardening:\n- Root/global admin alleen voor break-glass, met MFA en geen dagelijks gebruik.\n- Geef de voorkeur aan kortlevende rollen boven langlevende access keys.\n- Least-privilege IAM, permission boundaries en regelmatige access reviews.\n- Blokkeer publieke storage standaard; versleutel at rest en in transit.\n- Zet control-plane logs aan en alert op IAM-wijzigingen.\n- Segmenteer netwerken, beperk security groups en vermijd 0.0.0.0/0 op adminpoorten.\n- Scan images en infrastructure-as-code vóór deploy.\n- Roteer en vault geheimen; bak keys nooit in images of repo's."
  },
  {
    id: "soc",
    keys: ["soc", "alert", "siem", "triage", "false positive", "مركز العمليات", "تنبيه", "soc-alert"],
    en: "SOC alert triage:\n1. Read the rule, raw event, and asset context before escalating.\n2. Ask: who, what, when, where, and is this expected for this user or host?\n3. Enrich with identity, asset criticality, recent changes, and related alerts.\n4. Look for corroboration: failed then successful logon, new process, unusual geo, or data volume.\n5. Classify: false positive, benign true positive, suspicious, or confirmed incident.\n6. Contain only with authority; otherwise escalate with a clear timeline and evidence.\n7. Tune noisy rules after the case, not by ignoring unexplained high-risk signals.\nDocument the decision so the next analyst can follow it.",
    ar: "فرز تنبيه مركز العمليات:\n1. اقرأ القاعدة والحدث الخام وسياق الأصل قبل التصعيد.\n2. اسأل: من، ماذا، متى، أين، وهل هذا متوقع لهذا المستخدم أو الجهاز؟\n3. أثرِ بالهوية وأهمية الأصل والتغييرات الأخيرة والتنبيهات المرتبطة.\n4. ابحث عن تعزيز: فشل ثم نجاح دخول، عملية جديدة، موقع غير معتاد، أو حجم بيانات.\n5. صنّف: إيجابي كاذب، إيجابي حقيقي حميد، مشبوه، أو حادث مؤكد.\n6. احتوِ فقط بصلاحية؛ وإلا صعّد مع جدول زمني وأدلة واضحة.\n7. اضبط القواعد المزعجة بعد الحالة، ولا تتجاهل إشارات عالية المخاطر غير المفسرة.\nوثّق القرار ليتبعه المحلل التالي.",
    nl: "SOC-alerttriage:\n1. Lees de regel, het ruwe event en de assetcontext voordat je escaleert.\n2. Vraag: wie, wat, wanneer, waar, en is dit verwacht voor deze user of host?\n3. Verrijk met identiteit, assetkritikaliteit, recente wijzigingen en gerelateerde alerts.\n4. Zoek bevestiging: mislukte daarna geslaagde logon, nieuw proces, ongebruikelijke geo of datavolume.\n5. Classificeer: false positive, goedaardige true positive, verdacht of bevestigd incident.\n6. Dam alleen in met mandaat; escaleer anders met een duidelijke tijdlijn en bewijs.\n7. Tune rumoerige regels na de case, niet door onverklaarde hoog-risicosignalen te negeren.\nDocumenteer de beslissing zodat de volgende analist die kan volgen."
  },
  {
    id: "mfa",
    keys: ["mfa", "2fa", "iam", "sso", "passwordless", "identity", "مصادقة", "هوية", "wachtwoordloos"],
    en: "MFA and IAM best practices:\n- Require phishing-resistant MFA for admins and remote access; prefer passkeys or hardware keys over SMS.\n- Centralize identity with SSO and disable unused accounts quickly.\n- Use role-based access, just-in-time elevation, and separate admin identities.\n- Review privileged groups on a schedule and after staff changes.\n- Protect recovery paths: backup codes, helpdesk resets, and mailbox rules.\n- Bind sessions to device posture where possible and revoke tokens after risk events.\n- Log authentication, consent grants, and privilege changes.",
    ar: "أفضل ممارسات MFA وIAM:\n- افرض MFA مقاوماً للتصيد للمسؤولين والوصول البعيد؛ فضّل مفاتيح المرور أو الأجهزة على الرسائل النصية.\n- وحّد الهوية عبر SSO وعطّل الحسابات غير المستخدمة بسرعة.\n- استخدم وصولاً حسب الدور ورفعاً مؤقتاً وهويات إدارة منفصلة.\n- راجع المجموعات المميزة وفق جدول وبعد تغيير الموظفين.\n- احمِ مسارات الاستعادة: رموز النسخ الاحتياطي وإعادة تعيين مكتب الدعم وقواعد صندوق البريد.\n- اربط الجلسات بوضع الجهاز حيث أمكن وألغ الرموز بعد أحداث المخاطر.\n- سجّل المصادقة ومنح الموافقة وتغييرات الصلاحيات.",
    nl: "MFA- en IAM-best practices:\n- Eis phishing-resistente MFA voor admins en remote access; geef de voorkeur aan passkeys of hardwarekeys boven sms.\n- Centraliseer identity met SSO en schakel ongebruikte accounts snel uit.\n- Gebruik role-based access, just-in-time elevation en aparte admin-identiteiten.\n- Review privileged groups volgens schema en na personeelswijzigingen.\n- Bescherm herstelpaden: backupcodes, helpdeskresets en mailboxregels.\n- Bind sessies waar mogelijk aan device posture en trek tokens in na risicogebeurtenissen.\n- Log authenticatie, consent grants en privilegewijzigingen."
  },
  {
    id: "coding",
    keys: ["secure coding", "xss", "csrf", "sql injection", "sqli", "injection", "parameterized", "برمجة آمنة", "حقن", "veilig programmeren", "output encoding"],
    en: "Secure coding essentials:\n- Validate input on the server with allow-lists; encode output for the right context (HTML, JS, URL, SQL).\n- Use parameterized queries or a safe ORM; never concatenate untrusted data into commands.\n- Enforce authorization on the server for every object ID.\n- Use anti-CSRF tokens or SameSite cookies for state-changing browser requests.\n- Store passwords with a modern memory-hard hash; never log secrets.\n- Set security headers and a tight CSP as defense in depth.\n- Keep dependencies updated and fail closed on auth errors.\n- Add tests for access control and injection cases.",
    ar: "أساسيات البرمجة الآمنة:\n- تحقق من المدخلات على الخادم بقوائم سماح؛ رمّز المخرجات حسب السياق.\n- استخدم استعلامات معلّمة أو ORM آمناً؛ لا تلصق بيانات غير موثوقة في الأوامر.\n- فرض التفويض على الخادم لكل معرّف كائن.\n- استخدم رموز CSRF أو كوكيز SameSite للطلبات التي تغيّر الحالة.\n- خزّن كلمات المرور بتجزئة حديثة؛ لا تسجّل الأسرار.\n- اضبط ترويسات الأمن وCSP ضيقة كدفاع متعدد الطبقات.\n- حدّث الاعتماديات وافشل مغلقاً عند أخطاء المصادقة.\n- أضف اختبارات للتحكم بالوصول وحالات الحقن.",
    nl: "Essentials voor veilig programmeren:\n- Valideer invoer server-side met allow-lists; encode output voor de juiste context.\n- Gebruik geparametriseerde queries of een veilige ORM; plak nooit untrusted data in commando's.\n- Dwing autorisatie server-side af voor elk object-id.\n- Gebruik anti-CSRF-tokens of SameSite-cookies voor state-changing browserrequests.\n- Bewaar wachtwoorden met een moderne memory-hard hash; log nooit geheimen.\n- Zet security headers en een strakke CSP als defense in depth.\n- Houd dependencies bij en fail closed bij auth-fouten.\n- Voeg tests toe voor access control en injectiegevallen."
  },
  {
    id: "headers",
    keys: ["hsts", "csp", "security header", "x-frame", "referrer-policy", "ترويسة", "headers", "content security policy"],
    en: "HTTP security header baseline:\n- Strict-Transport-Security: long max-age, includeSubDomains when ready.\n- Content-Security-Policy: default-src 'self', tighten script sources, avoid unsafe-inline, and set connect-src 'none' when the app needs no network.\n- X-Frame-Options DENY or CSP frame-ancestors to reduce clickjacking.\n- X-Content-Type-Options: nosniff.\n- Referrer-Policy: no-referrer or strict-origin-when-cross-origin.\n- Permissions-Policy: disable unused powerful features.\n- CORS: reflect only trusted origins; never combine * with credentials.\nPaste live headers into the Headers tab for a local grade and copyable snippets.",
    ar: "خط أساس ترويسات أمن HTTP:\n- Strict-Transport-Security: مدة طويلة وincludeSubDomains عند الجاهزية.\n- Content-Security-Policy: default-src 'self' وتضييق مصادر السكربت وتجنب unsafe-inline وضبط connect-src 'none' عندما لا يحتاج التطبيق شبكة.\n- X-Frame-Options DENY أو CSP frame-ancestors لتقليل clickjacking.\n- X-Content-Type-Options: nosniff.\n- Referrer-Policy: no-referrer أو strict-origin-when-cross-origin.\n- Permissions-Policy: عطّل الميزات القوية غير المستخدمة.\n- CORS: اعكس الأصول الموثوقة فقط؛ لا تجمع * مع بيانات الاعتماد.\nالصق الترويسات في تبويب الترويسات للحصول على تقييم محلي ومقاطع قابلة للنسخ.",
    nl: "Baseline voor HTTP-securityheaders:\n- Strict-Transport-Security: lange max-age, includeSubDomains wanneer klaar.\n- Content-Security-Policy: default-src 'self', scriptbronnen aanscherpen, unsafe-inline vermijden, en connect-src 'none' als de app geen netwerk nodig heeft.\n- X-Frame-Options DENY of CSP frame-ancestors tegen clickjacking.\n- X-Content-Type-Options: nosniff.\n- Referrer-Policy: no-referrer of strict-origin-when-cross-origin.\n- Permissions-Policy: ongebruikte krachtige features uitzetten.\n- CORS: alleen vertrouwde origins; combineer nooit * met credentials.\nPlak live headers in het tabblad Headers voor een lokaal cijfer en kopieerbare fragmenten."
  },
  {
    id: "secrets",
    keys: ["secret", "api key", "token leak", "password hygiene", "rotate", "تسريب", "مفتاح", "geheim", "wachtwoord"],
    en: "Secret leak and password hygiene:\n- If a key, token, or private key appeared in chat, tickets, logs, or git, treat it as exposed and rotate it.\n- Remove the value from history where you can, then hunt for use of the old credential.\n- Prefer a vault and short-lived credentials over long-lived keys in env files.\n- Passwords: long unique passphrases, a password manager, and MFA.\n- Never reuse admin passwords across systems.\nUse the Secrets tab to scan a snippet and score a password entirely offline.",
    ar: "تسريب الأسرار وصحة كلمات المرور:\n- إذا ظهر مفتاح أو رمز أو مفتاح خاص في محادثة أو تذكرة أو سجل أو git، اعتبره مكشوفاً ودوّره.\n- أزل القيمة من السجل حيث أمكن ثم ابحث عن استخدام بيانات الاعتماد القديمة.\n- فضّل خزنة وبيانات اعتماد قصيرة العمر على مفاتيح طويلة في ملفات البيئة.\n- كلمات المرور: عبارات طويلة فريدة ومدير كلمات مرور وMFA.\n- لا تعد استخدام كلمات مرور الإدارة عبر الأنظمة.\nاستخدم تبويب الأسرار لفحص مقتطف وتقييم كلمة مرور دون اتصال.",
    nl: "Geheimlekken en wachtwoordhygiëne:\n- Als een key, token of privésleutel in chat, tickets, logs of git stond, behandel die als blootgesteld en roteer.\n- Verwijder de waarde waar mogelijk uit de geschiedenis en zoek naar gebruik van de oude credential.\n- Geef de voorkeur aan een vault en kortlevende credentials boven langlevende keys in env-bestanden.\n- Wachtwoorden: lange unieke zinnen, een wachtwoordmanager en MFA.\n- Hergebruik adminwachtwoorden nooit over systemen.\nGebruik het tabblad Geheimen om een fragment te scannen en een wachtwoord volledig offline te scoren."
  }
];

const SIGMA_LITE = {
  logSqli: { id: "cybershield-sqli-web", title: "SQL injection indicators in web logs", tags: ["attack.t1190", "attack.initial_access"] },
  logXss: { id: "cybershield-xss-web", title: "Cross-site scripting indicators in web logs", tags: ["attack.t1059.007", "attack.execution"] },
  logTrav: { id: "cybershield-path-traversal", title: "Path traversal indicators", tags: ["attack.t1083", "attack.discovery"] },
  logBrute: { id: "cybershield-brute-force", title: "Authentication brute-force burst", tags: ["attack.t1110", "attack.credential_access"] },
  logUa: { id: "cybershield-suspicious-ua", title: "Suspicious scanner user-agent", tags: ["attack.t1595", "attack.reconnaissance"] }
};

function unique(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    if (!item || seen.has(item)) continue;
    seen.add(item);
    out.push(item);
  }
  return out;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function levelFromScore(score) {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 35) return "medium";
  return "low";
}

export function isOffensive(query) {
  const text = String(query || "");
  const hit = OFFENSIVE.some((re) => re.test(text));
  if (!hit) return false;
  return !DEFENSIVE.test(text);
}

export function matchTopic(query) {
  const lower = String(query || "").toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const topic of KB) {
    let score = 0;
    for (const key of topic.keys) {
      if (lower.indexOf(key.toLowerCase()) !== -1) score += key.length > 5 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return bestScore >= 2 ? best : null;
}

export function answerQuestion(query, lang) {
  const q = String(query || "").trim();
  const language = lang === "ar" || lang === "nl" ? lang : "en";
  if (!q) return { text: "", refuse: false, empty: true, topicId: null };
  if (isOffensive(q)) return { text: "", refuse: true, empty: false, topicId: null };
  const topic = matchTopic(q);
  if (topic) return { text: topic[language] || topic.en, refuse: false, empty: false, topicId: topic.id };
  return { text: "", refuse: false, empty: false, topicId: null, fallback: true };
}

function extractUrls(text) {
  const found = String(text).match(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi) || [];
  return unique(found.map((u) => u.replace(/[),.;]+$/, "")));
}

function parseHost(url) {
  try {
    const normalized = url.indexOf("http") === 0 ? url : "http://" + url;
    return new URL(normalized);
  } catch {
    return null;
  }
}

function hasMixedScript(host) {
  const hasLatin = /[A-Za-z]/.test(host);
  const hasOther = /[^\u0000-\u007f]/.test(host);
  return hasLatin && hasOther;
}

export function analyzePhishing(text) {
  const raw = String(text || "");
  const flags = [];
  let score = 0;
  const urls = extractUrls(raw);
  const lower = raw.toLowerCase();
  const brands = ["paypal", "apple", "microsoft", "google", "amazon", "facebook", "instagram", "netflix", "bank", "outlook", "office365"];
  const credWords = ["login", "signin", "verify", "password", "account", "secure", "update", "confirm", "wallet", "unlock", "ssn", "otp"];
  const urgency = ["urgent", "immediately", "suspended", "24 hours", "verify now", "action required", "final notice", "عاجل", "فوراً", "dringend", "onmiddellijk"];
  const badTlds = [".zip", ".mov", ".tk", ".ml", ".ga", ".cf", ".gq", ".xyz", ".top", ".click", ".country", ".kim", ".work", ".rest"];
  const shorteners = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly"];

  function add(key, weight, detail, severity) {
    flags.push({ key, detail: detail || "", severity: severity || (weight >= 18 ? "high" : "medium") });
    score += weight;
  }

  urls.forEach((item) => {
    const parsed = parseHost(item);
    if (!parsed) {
      add("flagRedirect", 12, item, "medium");
      return;
    }
    const host = parsed.hostname || "";
    const href = parsed.href || item;
    if (/^javascript:|^data:/i.test(item)) add("flagJs", 30, item, "critical");
    if (parsed.protocol === "http:") add("flagHttp", 10, href, "medium");
    if (host.indexOf("xn--") !== -1) add("flagPunycode", 22, host, "high");
    if (hasMixedScript(host)) add("flagHomograph", 24, host, "high");
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.indexOf(":") !== -1) add("flagRawIp", 20, host, "high");
    badTlds.forEach((tld) => {
      if (host.endsWith(tld)) add("flagTld", 14, host, "medium");
    });
    if (parsed.username || item.indexOf("@") !== -1) add("flagAt", 20, item, "high");
    if (/%2f|%40|redirect=|url=|next=/i.test(href)) add("flagRedirect", 12, href, "medium");
    if (host.split(".").length >= 5) add("flagSub", 10, host, "medium");
    shorteners.forEach((s) => {
      if (host === s || host.endsWith("." + s)) add("flagShort", 12, host, "medium");
    });
    brands.forEach((brand) => {
      const lookalike = host.indexOf(brand) !== -1 && host.indexOf(brand + ".") !== 0 && !host.endsWith("." + brand + ".com") && host !== brand + ".com";
      const spoof = new RegExp(brand.replace("a", "[a4]") + "|paypa1|micros0ft|g00gle|app1e", "i").test(host);
      if (lookalike || spoof) add("flagBrand", 18, host, "high");
    });
    credWords.forEach((word) => {
      if ((parsed.pathname + parsed.search).toLowerCase().indexOf(word) !== -1) add("flagCred", 8, word, "medium");
    });
  });

  credWords.forEach((word) => {
    if (lower.indexOf(word) !== -1) add("flagCred", 6, word, "medium");
  });
  urgency.forEach((word) => {
    if (lower.indexOf(word) !== -1) add("flagUrgency", 12, word, "high");
  });
  brands.forEach((brand) => {
    if (lower.indexOf(brand) !== -1 && /(verify|login|suspend|password|confirm)/i.test(raw)) {
      add("flagBrand", 10, brand, "medium");
    }
  });

  const dedup = [];
  const seen = new Set();
  flags.forEach((flag) => {
    const id = flag.key + "|" + flag.detail;
    if (seen.has(id)) return;
    seen.add(id);
    dedup.push(flag);
  });

  score = clamp(score, 0, 100);
  if (!dedup.length) score = Math.min(score, 8);

  return {
    score,
    level: levelFromScore(score),
    urls,
    flags: dedup,
    steps: ["phishStep1", "phishStep2", "phishStep3", "phishStep4", "phishStep5"]
  };
}

function parseHeaders(text) {
  const map = {};
  String(text || "").split(/\r?\n/).forEach((line) => {
    const cleaned = line.replace(/^\s*add_header\s+/i, "").replace(/^\s*Header\s+(?:always\s+)?set\s+/i, "").replace(/["';]/g, " ");
    const m = cleaned.match(/^\s*([A-Za-z0-9\-]+)\s*[:=]\s*(.+?)\s*$/);
    if (m) map[m[1].toLowerCase()] = m[2].trim();
  });
  return map;
}

function gradeHeader(name, value, tester) {
  if (!value) return { name, status: "fail", note: "hdrMissing", value: "" };
  if (tester(value)) return { name, status: "pass", note: "hdrGood", value };
  return { name, status: "warn", note: "hdrWeak", value };
}

export function analyzeHeaders(text) {
  const map = parseHeaders(text);
  const blob = String(text || "").toLowerCase();
  const val = (name) => map[name] || "";
  const rows = [
    gradeHeader("hdrHsts", val("strict-transport-security"), (v) => {
      const m = v.match(/max-age\s*=\s*(\d+)/i);
      return !!(m && Number(m[1]) >= 15552000);
    }),
    gradeHeader("hdrCsp", val("content-security-policy"), (v) => {
      return /default-src|script-src/i.test(v) && !/unsafe-eval/i.test(v);
    }),
    gradeHeader("hdrXfo", val("x-frame-options") || val("content-security-policy"), (v) => /deny|sameorigin|frame-ancestors/i.test(v)),
    gradeHeader("hdrXcto", val("x-content-type-options"), (v) => /nosniff/i.test(v)),
    gradeHeader("hdrRp", val("referrer-policy"), (v) => /no-referrer|strict-origin|same-origin/i.test(v)),
    gradeHeader("hdrPp", val("permissions-policy") || val("feature-policy"), (v) => v.length > 3)
  ];

  const acao = val("access-control-allow-origin");
  const acac = val("access-control-allow-credentials");
  let cors = { name: "hdrCors", status: "pass", note: "hdrCorsOk", value: acao || "" };
  if (acao === "*" && /true/i.test(acac)) cors = { name: "hdrCors", status: "fail", note: "hdrCorsCred", value: acao };
  else if (acao === "*") cors = { name: "hdrCors", status: "warn", note: "hdrCorsStar", value: acao };
  rows.push(cors);

  let points = 0;
  rows.forEach((row) => {
    if (row.status === "pass") points += 14;
    else if (row.status === "warn") points += 7;
  });
  if (/x-powered-by|server:\s*\S+/i.test(blob) && !val("strict-transport-security")) points = Math.max(0, points - 4);
  const score = clamp(points, 0, 100);
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
  const standards = [
    { id: "stdHsts", source: "internet.nl / Forum Standaardisatie", status: rows[0].status },
    { id: "stdCsp", source: "internet.nl", status: rows[1].status },
    { id: "stdXfo", source: "internet.nl", status: rows[2].status },
    { id: "stdXcto", source: "internet.nl", status: rows[3].status },
    { id: "stdRp", source: "internet.nl", status: rows[4].status }
  ];
  return { score, grade, rows, snippets: SNIPPETS, standards, standardsNote: "hdrStandardsNote" };
}

export function analyzeLogs(text) {
  const raw = String(text || "");
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const flags = [];
  let hits = [];
  const ips = unique(raw.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || []);
  const paths = unique((raw.match(/(?:GET|POST|PUT|PATCH|DELETE|HEAD)\s+(\S+)/gi) || []).map((m) => m.split(/\s+/)[1]));

  function scan(key, re, severity) {
    const local = [];
    lines.forEach((line, idx) => {
      if (re.test(line)) local.push({ line: idx + 1, text: line.slice(0, 220) });
    });
    if (local.length) {
      flags.push({ key, severity, count: local.length, sigma: SIGMA_LITE[key] });
      hits = hits.concat(local.map((item) => ({ key, line: item.line, text: item.text, sigma: SIGMA_LITE[key] })));
    }
  }

  scan("logSqli", /(\bunion\b.+\bselect\b|\bor\b\s+1=1|sleep\s*\(|benchmark\s*\(|information_schema|xp_cmdshell)/i, "critical");
  scan("logXss", /(<script|javascript:|onerror\s*=|onload\s*=|<img[^>]+onerror)/i, "high");
  scan("logTrav", /(\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\/|\/etc\/passwd|boot\.ini)/i, "high");
  scan("logUa", /(sqlmap|nikto|nmap|masscan|dirbuster|gobuster|wpscan|nessus|acunetix|python-requests|curl\/)/i, "medium");

  const failByIp = {};
  lines.forEach((line) => {
    if (/\b(401|403)\b/.test(line) || /failed password|authentication failure|invalid user/i.test(line)) {
      const ip = (line.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/) || [])[0];
      if (ip) failByIp[ip] = (failByIp[ip] || 0) + 1;
    }
  });
  const bruteIps = Object.keys(failByIp).filter((ip) => failByIp[ip] >= 5);
  if (bruteIps.length) {
    flags.push({ key: "logBrute", severity: "high", count: bruteIps.length, detail: bruteIps.join(", "), sigma: SIGMA_LITE.logBrute });
  }

  let severity = "low";
  if (flags.some((f) => f.severity === "critical")) severity = "critical";
  else if (flags.some((f) => f.severity === "high")) severity = "high";
  else if (flags.length) severity = "medium";

  return {
    severity,
    flags,
    hits: hits.slice(0, 40),
    ips,
    paths: paths.slice(0, 40),
    steps: ["logStep1", "logStep2", "logStep3", "logStep4", "logStep5"]
  };
}

function redact(value) {
  const s = String(value || "");
  return "•••••••• (" + s.length + ")";
}

export function scanSecrets(text) {
  const raw = String(text || "");
  const findings = [];
  const patterns = [
    { key: "secAws", re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
    { key: "secAws", re: /\baws_secret_access_key\s*[:=]\s*['"]?([^\s'"]{16,})/gi },
    { key: "secGh", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g },
    { key: "secGh", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g },
    { key: "secStripe", re: /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{10,}\b/g },
    { key: "secJwt", re: /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g },
    { key: "secPem", re: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/g },
    { key: "secGeneric", re: /\b(?:api[_-]?key|secret|token|password|passwd|pwd)\b\s*[:=]\s*['"]?([^\s'"]{8,})/gi }
  ];
  patterns.forEach((pattern) => {
    const re = new RegExp(pattern.re.source, pattern.re.flags);
    let match;
    while ((match = re.exec(raw))) {
      findings.push({ key: pattern.key, preview: redact(match[1] || match[0]) });
      if (findings.length > 50) break;
    }
  });
  const dedup = [];
  const seen = new Set();
  findings.forEach((item) => {
    const id = item.key + item.preview;
    if (seen.has(id)) return;
    seen.add(id);
    dedup.push(item);
  });
  return {
    findings: dedup,
    steps: dedup.length ? ["secStep1", "secStep2", "secStep3", "secStep4"] : []
  };
}

export function scorePassword(password) {
  const pw = String(password || "");
  const notes = [];
  let charset = 0;
  if (/[a-z]/.test(pw)) charset += 26;
  if (/[A-Z]/.test(pw)) charset += 26;
  if (/\d/.test(pw)) charset += 10;
  if (/[^A-Za-z0-9]/.test(pw)) charset += 32;
  const entropy = pw.length ? Math.round(pw.length * Math.log2(charset || 1)) : 0;
  const lower = pw.toLowerCase();
  if (pw.length < 12) notes.push("pwShort");
  if (COMMON_PASSWORDS.indexOf(lower) !== -1 || /^(.)\1+$/.test(pw)) notes.push("pwCommon");
  if (charset < 36) notes.push("pwClass");
  if (/(.)\1{2,}/.test(pw) || /0123|1234|abcd|qwer/i.test(pw)) notes.push("pwRepeat");
  let strength = "weak";
  if (notes.indexOf("pwCommon") !== -1 || pw.length < 8) strength = "weak";
  else if (entropy >= 80 && pw.length >= 14) strength = "veryStrong";
  else if (entropy >= 60 && pw.length >= 12) strength = "strong";
  else if (entropy >= 36 && pw.length >= 10) strength = "fair";
  if (!notes.length) notes.push("pwGood");
  return { entropy, strength, notes, length: pw.length };
}

function unfoldHeaders(raw) {
  return String(raw || "").replace(/\r\n/g, "\n").replace(/\n[ \t]+/g, " ");
}

function parseEmailHeaderMap(raw) {
  const headers = [];
  const map = {};
  unfoldHeaders(raw).split("\n").forEach((line) => {
    if (!line.trim()) return;
    const m = line.match(/^([A-Za-z0-9\-]+):\s*(.*)$/);
    if (!m) return;
    const name = m[1].toLowerCase();
    const value = m[2].trim();
    headers.push({ name, value });
    if (!map[name]) map[name] = [];
    map[name].push(value);
  });
  return { headers, map };
}

function firstHeader(map, name) {
  return (map[name] && map[name][0]) || "";
}

function extractMailbox(value) {
  const text = String(value || "");
  const angle = text.match(/<([^>]+)>/);
  const email = (angle ? angle[1] : text).trim().replace(/^mailto:/i, "");
  const display = angle ? text.slice(0, angle.index).replace(/["']/g, "").trim() : "";
  const domain = (email.split("@")[1] || "").toLowerCase().replace(/\.$/, "");
  return { raw: text, email: email.toLowerCase(), display, domain };
}

function orgDomain(domain) {
  const parts = String(domain || "").toLowerCase().split(".").filter(Boolean);
  if (parts.length >= 2) return parts.slice(-2).join(".");
  return parts[0] || "";
}

function parseAuthBlob(value) {
  const text = String(value || "");
  const result = { spf: "", dkim: "", dmarc: "", arc: "", raw: text };
  const spf = text.match(/\bspf\s*=\s*([a-z]+)/i);
  const dkim = text.match(/\bdkim\s*=\s*([a-z]+)/i);
  const dmarc = text.match(/\bdmarc\s*=\s*([a-z]+)/i);
  const arc = text.match(/\barc\s*=\s*([a-z]+)/i);
  if (spf) result.spf = spf[1].toLowerCase();
  if (dkim) result.dkim = dkim[1].toLowerCase();
  if (dmarc) result.dmarc = dmarc[1].toLowerCase();
  if (arc) result.arc = arc[1].toLowerCase();
  const mailfrom = text.match(/smtp\.mailfrom\s*=\s*([^\s;]+)/i);
  const headerFrom = text.match(/header\.from\s*=\s*([^\s;]+)/i);
  const headerD = text.match(/header\.d\s*=\s*([^\s;]+)/i);
  result.mailfrom = mailfrom ? mailfrom[1].toLowerCase() : "";
  result.headerFrom = headerFrom ? headerFrom[1].toLowerCase() : "";
  result.headerD = headerD ? headerD[1].toLowerCase() : "";
  return result;
}

function parseDkimSignature(value) {
  const text = String(value || "");
  const d = text.match(/\bd\s*=\s*([^;\s]+)/i);
  const s = text.match(/\bs\s*=\s*([^;\s]+)/i);
  const a = text.match(/\ba\s*=\s*([^;\s]+)/i);
  return {
    domain: d ? d[1].toLowerCase() : "",
    selector: s ? s[1] : "",
    algorithm: a ? a[1] : "",
    present: !!text
  };
}

function parseReceivedHop(value, index) {
  const text = String(value || "");
  const from = (text.match(/\bfrom\s+([^\s(;]+)/i) || [])[1] || "";
  const by = (text.match(/\bby\s+([^\s(;]+)/i) || [])[1] || "";
  const ip = (text.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/) || [])[0] || "";
  const date = (text.match(/;\s*(.+)$/) || [])[1] || "";
  return { index: index + 1, from, by, ip, date: date.trim(), raw: text };
}

function authStatus(value) {
  if (!value) return "missing";
  if (value === "pass") return "pass";
  if (value === "none" || value === "neutral" || value === "temperror" || value === "permerror") return "warn";
  return "fail";
}

export function analyzeEmailHeaders(raw) {
  const { map } = parseEmailHeaderMap(raw);
  const from = extractMailbox(firstHeader(map, "from"));
  const returnPath = extractMailbox(firstHeader(map, "return-path"));
  const replyTo = extractMailbox(firstHeader(map, "reply-to"));
  const hops = (map.received || []).map(parseReceivedHop);
  const auth = parseAuthBlob((map["authentication-results"] || []).join(" "));
  const arc = parseAuthBlob((map["arc-authentication-results"] || []).join(" "));
  const dkim = parseDkimSignature(firstHeader(map, "dkim-signature"));
  const flags = [];
  let score = 0;

  function add(key, weight, detail, severity) {
    flags.push({ key, detail: detail || "", severity: severity || (weight >= 18 ? "high" : "medium") });
    score += weight;
  }

  if (!firstHeader(map, "from") && !hops.length && !firstHeader(map, "authentication-results")) {
    add("mailNoHeaders", 20, "", "high");
  }

  const spf = authStatus(auth.spf);
  const dkimStatus = authStatus(auth.dkim);
  const dmarc = authStatus(auth.dmarc);

  if (spf === "fail") add("mailSpfFail", 22, auth.spf, "high");
  else if (spf === "warn") add("mailSpfWeak", 10, auth.spf || "missing", "medium");
  else if (spf === "missing") add("mailSpfMissing", 12, "", "medium");

  if (dkimStatus === "fail") add("mailDkimFail", 22, auth.dkim, "high");
  else if (dkimStatus === "warn") add("mailDkimWeak", 10, auth.dkim || "missing", "medium");
  else if (dkimStatus === "missing") add("mailDkimMissing", 12, "", "medium");

  if (dmarc === "fail") add("mailDmarcFail", 28, auth.dmarc, "critical");
  else if (dmarc === "warn") add("mailDmarcWeak", 12, auth.dmarc || "missing", "medium");
  else if (dmarc === "missing") add("mailDmarcMissing", 14, "", "medium");

  const fromOrg = orgDomain(from.domain);
  const returnOrg = orgDomain(returnPath.domain);
  const replyOrg = orgDomain(replyTo.domain);
  const dkimOrg = orgDomain(dkim.domain || auth.headerD);

  const spfAligned = !!(fromOrg && returnOrg && fromOrg === returnOrg) || !!(fromOrg && auth.mailfrom && fromOrg === orgDomain(auth.mailfrom));
  const dkimAligned = !!(fromOrg && dkimOrg && fromOrg === dkimOrg);

  if (from.domain && returnPath.domain && fromOrg !== returnOrg) {
    add("mailReturnMismatch", 16, returnPath.domain + " ≠ " + from.domain, "high");
  }
  if (from.domain && replyTo.domain && fromOrg !== replyOrg) {
    add("mailReplyMismatch", 20, replyTo.domain + " ≠ " + from.domain, "high");
  }
  if (from.domain && dkim.domain && fromOrg !== dkimOrg) {
    add("mailDkimAlign", 14, dkim.domain + " ≠ " + from.domain, "high");
  }
  if (from.display && /security|admin|support|billing|paypal|microsoft|apple/i.test(from.display) && (dmarc === "fail" || replyOrg && fromOrg !== replyOrg)) {
    add("mailDisplaySpoof", 12, from.display, "high");
  }
  if (dkim.present && /rsa-sha1/i.test(dkim.algorithm)) {
    add("mailDkimSha1", 10, dkim.algorithm, "medium");
  }
  if (arc.raw && (arc.dmarc === "fail" || arc.spf === "fail" || arc.dkim === "fail")) {
    add("mailArcFail", 10, [arc.spf, arc.dkim, arc.dmarc].filter(Boolean).join("/"), "medium");
  }
  if ((map["arc-authentication-results"] || []).length && !(map["arc-seal"] || []).length) {
    add("mailArcIncomplete", 6, "", "medium");
  }
  if (hops.length >= 6) add("mailLongChain", 6, String(hops.length), "medium");

  score = clamp(score, 0, 100);
  let verdict = "low";
  if (dmarc === "fail" && (spf === "fail" || dkimStatus === "fail" || flags.some((f) => f.key === "mailReplyMismatch"))) verdict = "critical";
  else if (score >= 60) verdict = "high";
  else if (score >= 35) verdict = "medium";

  return {
    score,
    verdict,
    from,
    returnPath,
    replyTo,
    hops,
    auth: { spf, dkim: dkimStatus, dmarc, raw: auth },
    arc,
    dkim,
    alignment: { spfAligned, dkimAligned, fromOrg, returnOrg, replyOrg, dkimOrg },
    flags,
    steps: ["mailStep1", "mailStep2", "mailStep3", "mailStep4", "mailStep5"],
    standards: [
      { id: "stdSpf", source: "Forum Standaardisatie / internet.nl", status: spf === "pass" ? "pass" : spf === "missing" ? "warn" : spf },
      { id: "stdDkim", source: "Forum Standaardisatie / internet.nl", status: dkimStatus === "pass" ? "pass" : dkimStatus === "missing" ? "warn" : dkimStatus },
      { id: "stdDmarc", source: "Forum Standaardisatie / internet.nl", status: dmarc === "pass" ? "pass" : dmarc === "missing" ? "warn" : dmarc }
    ],
    standardsNote: "mailStandardsNote"
  };
}

const SECURITY_FIELDS = [
  "acknowledgments",
  "canonical",
  "contact",
  "encryption",
  "expires",
  "hiring",
  "policy",
  "preferred-languages",
  "csaf"
];

function isHttpsUri(value) {
  return /^https:\/\/[^\s]+$/i.test(String(value || "").trim());
}

function isContactUri(value) {
  const v = String(value || "").trim();
  return /^(https?:\/\/|mailto:|tel:)/i.test(v);
}

function parseIsoDate(value) {
  const text = String(value || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(text)) {
    return { ok: false, date: null, text };
  }
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return { ok: false, date: null, text };
  return { ok: true, date, text };
}

export function defaultSecurityExpires(now) {
  const date = now instanceof Date ? new Date(now.getTime()) : new Date();
  date.setUTCDate(date.getUTCDate() + 364);
  date.setUTCMilliseconds(0);
  return date.toISOString().replace(/\.\d{3}Z$/, "Z");
}

export function validateSecurityTxt(raw, now) {
  const text = String(raw || "").replace(/^\uFEFF/, "");
  const lines = text.split(/\r?\n/);
  const findings = [];
  const fields = {};
  const contacts = [];
  let expiresCount = 0;
  const clock = now instanceof Date ? now : new Date();

  function add(status, key, detail) {
    findings.push({ status, key, detail: detail || "" });
  }

  if (!text.trim()) {
    add("fail", "stxtEmpty", "");
    return summarizeSecurityTxt(findings, fields, contacts);
  }

  lines.forEach((line, idx) => {
    const n = idx + 1;
    if (!line.trim()) return;
    if (/^\s*#/.test(line)) {
      if (!/^#/.test(line) && !/^# /.test(line.trim())) {
        add("warn", "stxtCommentSpace", "line " + n);
      }
      return;
    }
    if (/^\s/.test(line)) {
      add("fail", "stxtLeadingSpace", "line " + n);
      return;
    }
    const m = line.match(/^([A-Za-z0-9\-]+):\s*(.*)$/);
    if (!m) {
      add("fail", "stxtBadLine", "line " + n + ": " + line.slice(0, 80));
      return;
    }
    const name = m[1];
    const value = m[2].trim();
    const lower = name.toLowerCase();
    if (name !== name.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()).join("-") && lower !== "csaf") {
      add("warn", "stxtFieldCase", name);
    }
    if (SECURITY_FIELDS.indexOf(lower) === -1) {
      add("warn", "stxtUnknownField", name);
    }
    if (!value) {
      add("fail", "stxtEmptyValue", name);
      return;
    }
    if (!fields[lower]) fields[lower] = [];
    fields[lower].push(value);

    if (lower === "contact") {
      contacts.push(value);
      if (!isContactUri(value)) add("fail", "stxtContactUri", value);
      else if (/^http:\/\//i.test(value)) add("fail", "stxtHttps", value);
      else if (/^mailto:/i.test(value)) add("warn", "stxtMailto", value);
    }
    if (lower === "expires") {
      expiresCount += 1;
      const parsed = parseIsoDate(value);
      if (!parsed.ok) add("fail", "stxtExpiresFormat", value);
      else if (parsed.date.getTime() <= clock.getTime()) add("fail", "stxtExpired", value);
      else {
        const yearMs = 366 * 24 * 60 * 60 * 1000;
        if (parsed.date.getTime() - clock.getTime() > yearMs) add("warn", "stxtExpiresFar", value);
        const soonMs = 30 * 24 * 60 * 60 * 1000;
        if (parsed.date.getTime() - clock.getTime() <= soonMs) add("warn", "stxtExpiresSoon", value);
      }
    }
    if (["encryption", "canonical", "policy", "acknowledgments", "hiring", "csaf"].indexOf(lower) !== -1) {
      if (/^http:\/\//i.test(value)) add("fail", "stxtHttps", value);
      else if (!isHttpsUri(value) && lower !== "acknowledgments") add("warn", "stxtUriHttps", value);
      else if (lower === "acknowledgments" && !isHttpsUri(value) && !/^http:\/\//i.test(value)) add("warn", "stxtUriHttps", value);
    }
    if (lower === "preferred-languages") {
      if (!/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]+)?(?:\s*,\s*[A-Za-z]{2,3}(?:-[A-Za-z0-9]+)?)*$/.test(value)) {
        add("warn", "stxtLangFormat", value);
      }
    }
  });

  if (!contacts.length) add("fail", "stxtContactMissing", "");
  if (!expiresCount) add("fail", "stxtExpiresMissing", "");
  if (expiresCount > 1) add("fail", "stxtExpiresMany", String(expiresCount));
  if (!fields.canonical) add("warn", "stxtCanonicalMissing", "");
  if (!fields.policy) add("warn", "stxtPolicyMissing", "");
  if (!fields.encryption) add("warn", "stxtEncryptionMissing", "");
  if (!fields["preferred-languages"]) add("warn", "stxtLangMissing", "");

  if (!findings.some((f) => f.status === "fail" || f.status === "warn")) {
    add("pass", "stxtOk", "");
  }

  return summarizeSecurityTxt(findings, fields, contacts);
}

function summarizeSecurityTxt(findings, fields, contacts) {
  const fail = findings.filter((f) => f.status === "fail").length;
  const warn = findings.filter((f) => f.status === "warn").length;
  const pass = findings.filter((f) => f.status === "pass").length;
  let verdict = "pass";
  if (fail) verdict = "fail";
  else if (warn) verdict = "warn";
  return {
    verdict,
    fail,
    warn,
    pass,
    findings,
    fields,
    contacts,
    standards: [
      { id: "stdRfc9116", source: "RFC 9116", status: fail ? "fail" : "pass" },
      { id: "stdNcscCvd", source: "NCSC-NL CVD", status: contacts.length && !fail ? "pass" : fail ? "fail" : "warn" }
    ],
    standardsNote: "stxtStandardsNote"
  };
}

export function generateSecurityTxt(input, now) {
  const data = input || {};
  const expires = String(data.expires || defaultSecurityExpires(now)).trim();
  const lines = [];
  lines.push("# RFC 9116 security.txt generated locally by CyberShield AI");
  lines.push("# Aligns with NCSC-NL Coordinated Vulnerability Disclosure guidance");
  const contacts = Array.isArray(data.contact) ? data.contact : String(data.contact || "").split(/\n|,/).map((s) => s.trim()).filter(Boolean);
  contacts.forEach((contact) => lines.push("Contact: " + contact));
  lines.push("Expires: " + expires);
  if (data.encryption) lines.push("Encryption: " + String(data.encryption).trim());
  if (data.acknowledgments) lines.push("Acknowledgments: " + String(data.acknowledgments).trim());
  if (data.preferredLanguages) lines.push("Preferred-Languages: " + String(data.preferredLanguages).trim());
  if (data.canonical) lines.push("Canonical: " + String(data.canonical).trim());
  if (data.policy) lines.push("Policy: " + String(data.policy).trim());
  if (data.hiring) lines.push("Hiring: " + String(data.hiring).trim());
  const text = lines.join("\n") + "\n";
  return { text, validation: validateSecurityTxt(text, now) };
}

export function logsToJson(result) {
  return JSON.stringify({
    tool: "log-ioc-triage",
    generated: new Date().toISOString(),
    result
  }, null, 2);
}

export function logsToMarkdown(result, labels) {
  const t = labels || ((key) => key);
  const lines = ["# " + t("reportLogs"), "", "- Severity: " + result.severity];
  result.flags.forEach((flag) => {
    const sigma = flag.sigma ? " [" + flag.sigma.tags.join(", ") + "]" : "";
    lines.push("- " + t(flag.key) + " ×" + (flag.count || 1) + sigma);
  });
  lines.push("- IPs: " + (result.ips.join(", ") || "—"));
  lines.push("- Paths: " + (result.paths.join(", ") || "—"));
  result.steps.forEach((key) => lines.push("- " + t(key)));
  return lines.join("\n") + "\n";
}

const api = {
  SNIPPETS,
  SAMPLES,
  KB,
  isOffensive,
  matchTopic,
  answerQuestion,
  analyzePhishing,
  analyzeHeaders,
  analyzeLogs,
  scanSecrets,
  scorePassword,
  analyzeEmailHeaders,
  validateSecurityTxt,
  generateSecurityTxt,
  defaultSecurityExpires,
  logsToJson,
  logsToMarkdown
};

if (typeof globalThis !== "undefined") {
  globalThis.CyberShieldAnalyzers = api;
}

export default api;
