// Deterministic phishing heuristics. Same input => same score, in any UI language.

const URGENCY = [
  // English
  "urgent", "immediately", "act now", "verify your account", "account suspended",
  "account will be closed", "unusual activity", "confirm your identity",
  "password expires", "limited time", "final notice", "click here",
  "update your payment", "security alert", "locked", "suspended",
  // Arabic
  "عاجل", "فوراً", "فورا", "تحقق من حسابك", "تم تعليق حسابك", "سيتم إغلاق حسابك",
  "نشاط غير معتاد", "أكد هويتك", "انقر هنا", "تنبيه أمني", "انتهت صلاحية",
  // Dutch
  "dringend", "onmiddellijk", "verifieer uw account", "account geblokkeerd",
  "rekening geblokkeerd", "ongebruikelijke activiteit", "bevestig uw identiteit",
  "klik hier", "laatste waarschuwing", "uw pas wordt geblokkeerd",
  // merged from UI list (v1.0.4 parity)
  "verify now", "will be closed", "within 24 hours", "تحقق الآن", "تحقق الان",
  "سيتم إغلاق", "سيتم اغلاق", "إشعار أخير", "خلال 24 ساعة",
  "verifieer nu", "binnen 24 uur",
];

const BRANDS = [
  { name: "paypal", domains: ["paypal.com", "paypal.nl"] },
  { name: "microsoft", domains: ["microsoft.com", "live.com", "outlook.com", "office.com"] },
  { name: "apple", domains: ["apple.com", "icloud.com"] },
  { name: "amazon", domains: ["amazon.com", "amazon.nl", "amazon.de"] },
  { name: "google", domains: ["google.com", "google.nl", "gmail.com"] },
  { name: "netflix", domains: ["netflix.com"] },
  { name: "ing", domains: ["ing.nl"] },
  { name: "abnamro", domains: ["abnamro.nl"] },
  { name: "rabobank", domains: ["rabobank.nl"] },
  { name: "belastingdienst", domains: ["belastingdienst.nl"] },
  { name: "digid", domains: ["digid.nl"] },
  { name: "postnl", domains: ["postnl.nl"] },
  { name: "bunq", domains: ["bunq.com"] },
  { name: "facebook", domains: ["facebook.com"] },
  { name: "instagram", domains: ["instagram.com"] },
  { name: "whatsapp", domains: ["whatsapp.com"] },
];

const SUSPICIOUS_TLDS = new Set([
  "zip", "mov", "xyz", "top", "click", "link", "gq", "tk", "ml", "cf", "ga",
  "work", "support", "online", "site", "fun", "icu", "buzz", "rest", "quest",
]);

const CREDENTIAL_REQUEST = [
  "enter your password", "confirm your password", "login credentials",
  "verification code", "one-time code", "card number",
  "أدخل كلمة المرور", "ادخل كلمة المرور", "رمز التحقق", "بيانات البطاقة",
  "voer uw wachtwoord in", "verificatiecode", "kaartnummer",
];
const CREDENTIAL_WORDS = ["login", "signin", "sign-in", "verify", "secure", "account", "password", "wallet", "recover", "auth", "update"];

function extractUrls(text) {
  const matches = String(text).match(/https?:\/\/[^\s<>"')\]]+/gi) || [];
  // Also catch bare domains that look like links in pasted text.
  const bare = String(text).match(/\b(?:[a-z0-9-]+\.)+(?:com|nl|net|org|io|xyz|top|click|zip|info|online|site)\b(?:\/[^\s<>"')\]]*)?/gi) || [];
  const all = [...matches];
  for (const b of bare) if (!all.some((u) => u.includes(b))) all.push(b);
  return [...new Set(all)];
}

function parseHost(raw) {
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `http://${raw}`);
    return url;
  } catch { return null; }
}

export function analyzePhishing(text) {
  const input = String(text ?? "");
  const findings = [];
  const add = (id, points, message) => findings.push({ id, points, message });
  const lower = input.toLowerCase();

  const urls = extractUrls(input);
  if (!urls.length) add("no-url", 0, "No URL found in the text; scoring is based on wording only.");

  for (const raw of urls) {
    const url = parseHost(raw);
    if (!url) { add("unparseable-url", 10, `Could not parse URL: ${raw}`); continue; }
    const host = url.hostname.toLowerCase();

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":"))
      add("raw-ip-host", 30, `Link points to a raw IP address (${host}) instead of a domain name.`);
    if (host.includes("xn--"))
      add("punycode", 25, `Punycode domain (${host}) can visually imitate a trusted brand.`);
    if (raw.includes("@"))
      add("at-sign", 20, "URL contains '@', which can hide the real destination host.");
    if (url.protocol === "http:")
      add("plain-http", 15, "Link uses plain HTTP (no TLS encryption).");

    const labels = host.split(".").filter(Boolean);
    const tld = labels[labels.length - 1];
    const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":");
    if (!isIp && labels.length >= 5)
      add("many-subdomains", 15, `Host ${host} has ${labels.length - 2} subdomains, a common obfuscation trick.`);
    else if (!isIp && labels.length === 4)
      add("subdomains", 8, `Host ${host} has several subdomains; check the registrable domain carefully.`);
    if (SUSPICIOUS_TLDS.has(tld))
      add("suspicious-tld", 12, `Top-level domain .${tld} is frequently abused for phishing.`);
    if ((host.match(/-/g) || []).length >= 3)
      add("many-hyphens", 8, `Host ${host} contains many hyphens, typical of lookalike domains.`);
    if (raw.length > 90)
      add("long-url", 8, `URL is unusually long (${raw.length} characters).`);
    if (/%[0-9a-f]{2}/i.test(url.pathname) && (url.pathname.match(/%[0-9a-f]{2}/gi) || []).length >= 3)
      add("encoded-path", 8, "URL path is heavily percent-encoded, which can hide its real target.");

    for (const brand of BRANDS) {
      const registrable = labels.slice(-2).join(".");
      const hostSquashed = host.replace(/[-.]/g, "");
      if (hostSquashed.includes(brand.name) && !brand.domains.includes(registrable)) {
        add("brand-lookalike", 30,
          `Host ${host} mentions "${brand.name}" but is not an official ${brand.name} domain (${brand.domains.join(", ")}).`);
        break;
      }
    }
    const pathWords = CREDENTIAL_WORDS.filter((w) => (host + url.pathname).toLowerCase().includes(w));
    if (pathWords.length >= 2)
      add("credential-words", 10, `URL contains credential-related words (${pathWords.join(", ")}).`);
  }

  const urgencyHits = URGENCY.filter((w) => lower.includes(w));
  if (urgencyHits.length)
    add("urgency-language", Math.min(25, 8 + urgencyHits.length * 5),
      `Urgency/pressure language detected: ${urgencyHits.slice(0, 5).join(", ")}.`);

  if (/\b(dear customer|dear user|beste klant|geachte klant|عزيزي العميل)\b/i.test(input))
    add("generic-greeting", 6, "Generic greeting instead of your name.");
  if (/\.(exe|scr|bat|cmd|js|vbs|jar|msi|dmg|iso|img)\b/i.test(input))
    add("executable-attachment", 20, "Mentions an executable attachment type, a common malware carrier.");
  if (/\b(bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|cutt\.ly)\b/i.test(input))
    add("url-shortener", 12, "Uses a URL shortener, hiding the real destination.");

  if (CREDENTIAL_REQUEST.some((w) => lower.includes(w)))
    add("credential-request", 20, "Message asks for credentials or a verification code; legitimate services do not ask for these by message.");
  if (/\.(zip|rar|7z)\b/i.test(input) && urls.length)
    add("archive-attachment", 8, "Compressed archive linked in the message; archives can hide executables from scanning.");

  const score = Math.min(100, findings.reduce((sum, f) => sum + f.points, 0));
  const severity = score >= 75 ? "CRITICAL" : score >= 50 ? "HIGH" : score >= 25 ? "MEDIUM" : score >= 10 ? "LOW" : "MINIMAL";
  const nextSteps =
    score >= 50
      ? [
          "Do not click the link or open attachments.",
          "Contact the supposed sender via a known, official channel (type the address yourself).",
          "If you already entered credentials, change that password now and enable MFA.",
          "Report the message as phishing in your mail client.",
        ]
      : score >= 25
        ? [
            "Treat with caution: verify the sender through an official channel before acting.",
            "Hover/long-press the link to inspect the real destination domain.",
          ]
        : ["No strong phishing signals found. Still verify unexpected requests through official channels."];

  return { score, severity, urls, findings, nextSteps };
}
