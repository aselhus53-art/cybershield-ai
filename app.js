(function () {
  "use strict";

  var STORAGE_KEY = "cybershield-ai-ui-v1";
  var LANGS = ["ar", "en", "nl"];
  var TABS = ["assistant", "phishing", "headers", "logs", "secrets", "about"];

  var I18N = {
    en: {
      skip: "Skip to content",
      tagline: "Local defensive cybersecurity toolkit",
      export: "Export report",
      tabAssistant: "Assistant",
      tabPhishing: "Phishing",
      tabHeaders: "Headers",
      tabLogs: "Logs",
      tabSecrets: "Secrets",
      tabAbout: "About",
      assistantTitle: "Defensive AI Assistant",
      assistantLead: "Ask about hardening, phishing triage, incident response, and secure coding. Replies are generated locally.",
      privacyLocal: "All analysis runs in this browser. Nothing is uploaded.",
      chatLabel: "Your defensive question",
      chatPlaceholder: "Example: How do I triage a suspected phishing email?",
      clearChat: "Clear chat",
      send: "Send",
      phishTitle: "Phishing & URL Risk Inspector",
      phishLead: "Paste a URL or suspicious email text. The inspector scores homographs, raw IPs, lure language, and spoofing cues.",
      phishLabel: "URL or email text",
      phishPlaceholder: "https://example.com or paste the email body",
      analyze: "Analyze",
      loadSample: "Load sample",
      clear: "Clear",
      headersTitle: "HTTP Security Headers & Config Auditor",
      headersLead: "Paste response headers or server config. Get a grade, findings, and hardened Nginx, Apache, and Cloudflare snippets.",
      headersLabel: "Headers or server config",
      headersPlaceholder: "HTTP/1.1 200 OK\nStrict-Transport-Security: max-age=31536000",
      logsTitle: "Log & IOC Triage Analyzer",
      logsLead: "Paste web, authentication, or firewall logs. Detect injection, traversal, brute force, and suspicious clients.",
      logsLabel: "Log excerpt",
      logsPlaceholder: "Paste access.log, auth.log, or firewall lines",
      secretsTitle: "Secret Leak & Password Hygiene Checker",
      secretsLead: "Scan pasted code or environment snippets for exposed keys, then evaluate password strength. Offline only.",
      secretsLabel: "Code or env snippet",
      secretsPlaceholder: "Paste a config, .env example, or source snippet",
      scanSecrets: "Scan secrets",
      passwordLabel: "Password to evaluate",
      passwordPlaceholder: "Type a password to score locally",
      checkPassword: "Check password",
      showPassword: "Show",
      hidePassword: "Hide",
      passwordHint: "The password is never stored or sent anywhere.",
      aboutTitle: "About CyberShield AI",
      aboutLead: "A free, open-source, non-commercial defensive toolkit for education and authorized review.",
      aboutAuthorTitle: "Author",
      aboutAuthor: "Aseel Al-Rusabi · Gouda, Netherlands",
      portfolio: "Portfolio",
      aboutPrivacyTitle: "Privacy",
      aboutPrivacy: "Every check runs locally. No backend, no API key, no analytics, and no third-party requests are required for analysis.",
      aboutUseTitle: "Defensive use",
      aboutUse: "Use this app to learn, triage, and harden systems you own or are authorized to review. Offensive requests are refused.",
      aboutLicenseTitle: "License",
      aboutLicense: "MIT License, 2026 Aseel Al-Rusabi. Free and open source.",
      footerCredit: "CyberShield AI · MIT · Aseel Al-Rusabi · Gouda, Netherlands",
      footerPrivacy: "Privacy-first: analysis stays on this device.",
      you: "You",
      assistant: "CyberShield",
      welcome: "Welcome. I am a local defensive assistant. Ask about OWASP Top 10, phishing triage, incident response, Linux/Windows/cloud hardening, SOC alerts, MFA/IAM, or secure coding. I will refuse exploit, malware, and attack requests.",
      emptyChat: "Ask a defensive question or use a quick prompt.",
      needInput: "Paste some text first.",
      needPassword: "Type a password first.",
      cloudflareHint: "Use these header values in Cloudflare Transform Rules or response-header settings.",
      lineLabel: "Line",
      riskScore: "Risk score",
      grade: "Grade",
      severity: "Severity",
      flags: "Findings",
      steps: "Safe next steps",
      extracted: "Extracted indicators",
      noFlags: "No high-confidence issues were found in this heuristic pass.",
      copy: "Copy",
      copied: "Copied",
      nginx: "Nginx snippet",
      apache: "Apache snippet",
      cloudflare: "Cloudflare snippet",
      uniqueIps: "Unique IPs",
      uniquePaths: "Unique paths",
      matches: "Pattern hits",
      secretsFound: "Potential secrets",
      noSecrets: "No common secret patterns were detected.",
      redacted: "Value redacted in this view.",
      entropy: "Estimated entropy",
      bits: "bits",
      strength: "Strength",
      weak: "Weak",
      fair: "Fair",
      strong: "Strong",
      veryStrong: "Very strong",
      low: "Low",
      medium: "Medium",
      high: "High",
      critical: "Critical",
      pass: "Pass",
      warn: "Warn",
      fail: "Fail",
      reportTitle: "CyberShield AI assessment report",
      reportNone: "No analysis has been run yet.",
      reportChat: "Assistant summary",
      reportPhish: "Phishing / URL inspection",
      reportHeaders: "HTTP header audit",
      reportLogs: "Log and IOC triage",
      reportSecrets: "Secret leak scan",
      reportPassword: "Password hygiene",
      reportFooter: "Generated locally by CyberShield AI. Heuristic aid only; not a full audit.",
      refuseTitle: "Defensive redirect",
      refuseBody: "I can help with defense only. I will not provide exploits, malware, unauthorized access, or attack steps. I can help you detect, contain, and harden against this class of threat instead. Try asking how to prevent, detect, or respond.",
      fallback: "I can help with defensive topics such as OWASP Top 10, phishing triage, incident response, Linux/Windows/cloud hardening, SOC alert triage, MFA/IAM, and secure coding. Rephrase the question around prevention, detection, or response.",
      chipOwasp: "OWASP Top 10 overview",
      chipPhish: "Phishing email triage",
      chipIr: "Incident response playbook",
      chipLinux: "Linux hardening checklist",
      chipMfa: "MFA and IAM best practices",
      chipSoc: "SOC alert triage",
      qOwasp: "Give me a defensive overview of the OWASP Top 10.",
      qPhish: "How should I triage a suspected phishing email?",
      qIr: "What is a practical incident response playbook?",
      qLinux: "What Linux hardening steps should I apply first?",
      qMfa: "What are MFA and IAM best practices?",
      qSoc: "How do I triage a noisy SOC alert?",
      flagPunycode: "Punycode / IDN hostname",
      flagHomograph: "Possible homograph or mixed-script host",
      flagRawIp: "Raw IP address used as host",
      flagTld: "Suspicious or frequently abused TLD",
      flagCred: "Credential-harvesting keywords",
      flagBrand: "Possible brand spoofing",
      flagRedirect: "Obfuscated redirect or unusual URL form",
      flagUrgency: "Urgency or pressure language",
      flagHttp: "Unencrypted HTTP link",
      flagShort: "URL shortener hides the destination",
      flagSub: "Excessive subdomain depth",
      flagAt: "User-info @ trick in the URL",
      flagJs: "Dangerous URL scheme",
      phishStep1: "Do not click the link or open attachments from this message.",
      phishStep2: "Open the official site by typing the known domain yourself.",
      phishStep3: "Verify the sender through a trusted channel, not the reply path in the message.",
      phishStep4: "If credentials were entered, reset the password and revoke sessions, then enable MFA.",
      phishStep5: "Report the message to your mail or security team and preserve headers.",
      hdrHsts: "HTTP Strict Transport Security",
      hdrCsp: "Content Security Policy",
      hdrXfo: "X-Frame-Options / frame-ancestors",
      hdrXcto: "X-Content-Type-Options",
      hdrRp: "Referrer-Policy",
      hdrPp: "Permissions-Policy",
      hdrCors: "CORS policy",
      hdrMissing: "Header is missing.",
      hdrWeak: "Present but weaker than recommended.",
      hdrGood: "Looks aligned with common hardening guidance.",
      hdrCorsStar: "Wildcard origin is broad; avoid it on authenticated APIs.",
      hdrCorsCred: "Wildcard origin combined with credentials is unsafe.",
      hdrCorsOk: "No risky CORS combination was detected in the pasted text.",
      logSqli: "SQL injection indicators",
      logXss: "Cross-site scripting indicators",
      logTrav: "Path traversal indicators",
      logBrute: "Possible brute-force burst",
      logUa: "Suspicious user-agent",
      logStep1: "Preserve the original logs and note the time window.",
      logStep2: "Block or rate-limit confirmed hostile sources at the edge if policy allows.",
      logStep3: "Review authentication events for the targeted accounts.",
      logStep4: "Patch and validate input handling on the affected routes.",
      logStep5: "Hunt for follow-on activity from the same IPs and user-agents.",
      secAws: "Cloud access key pattern",
      secGh: "GitHub token pattern",
      secStripe: "Payment secret key pattern",
      secJwt: "JSON Web Token",
      secPem: "Private key block",
      secGeneric: "Secret-like assignment",
      secStep1: "Treat the value as compromised and rotate it immediately.",
      secStep2: "Remove the secret from source, history, tickets, and chat.",
      secStep3: "Move secrets to a vault or environment injection, never the repo.",
      secStep4: "Review access logs for use of the exposed credential.",
      pwShort: "Use at least 12 characters; 16 or more is better.",
      pwCommon: "This looks like a common or predictable password.",
      pwClass: "Mix upper case, lower case, digits, and symbols.",
      pwRepeat: "Avoid long repeated or sequential characters.",
      pwGood: "Length and variety look healthy for a local estimate.",
      samplePhish: "From: billing@paypa1-secure.example\nSubject: URGENT: your account will be suspended in 24 hours\nVerify your password now: http://192.0.2.88/login/paypal-update\nBackup link: https://xn--pypal-4ve.example/secure-login",
      sampleHeaders: "HTTP/1.1 200 OK\nServer: nginx\nAccess-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true\nX-Powered-By: PHP/8.1",
      sampleLogs: "203.0.113.10 - - [20/Dec/2026:10:01:02 +0000] \"GET /login HTTP/1.1\" 200 512 \"-\" \"Mozilla/5.0\"\n203.0.113.44 - - [20/Dec/2026:10:01:11 +0000] \"GET /item?id=1 UNION SELECT password FROM users HTTP/1.1\" 500 120 \"-\" \"sqlmap/1.7\"\n203.0.113.44 - - [20/Dec/2026:10:01:12 +0000] \"GET /../../etc/passwd HTTP/1.1\" 404 80 \"-\" \"sqlmap/1.7\"\n198.51.100.23 - - [20/Dec/2026:10:02:01 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:02 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:03 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:04 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:05 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:06 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n203.0.113.90 - - [20/Dec/2026:10:03:00 +0000] \"GET /search?q=<script>alert(1)</script> HTTP/1.1\" 200 300 \"-\" \"Mozilla/5.0\"",
      sampleSecrets: "# synthetic training snippet, not real credentials\napi_key = \"demo_placeholder_value_1234567890\"\npassword = \"Password123\"\naws_secret_access_key = \"demoOnlyPlaceholderValueForLocalScan0001\""
    },
    ar: {
      skip: "تخطي إلى المحتوى",
      tagline: "حقيبة أدوات دفاعية للأمن السيبراني تعمل محلياً",
      export: "تصدير التقرير",
      tabAssistant: "المساعد",
      tabPhishing: "التصيد",
      tabHeaders: "الترويسات",
      tabLogs: "السجلات",
      tabSecrets: "الأسرار",
      tabAbout: "حول",
      assistantTitle: "المساعد الدفاعي",
      assistantLead: "اسأل عن التحصين وفرز التصيد والاستجابة للحوادث والبرمجة الآمنة. تُنشأ الردود محلياً.",
      privacyLocal: "كل التحليل يتم في هذا المتصفح. لا يتم رفع أي بيانات.",
      chatLabel: "سؤالك الدفاعي",
      chatPlaceholder: "مثال: كيف أفرز رسالة تصيد مشتبهاً بها؟",
      clearChat: "مسح المحادثة",
      send: "إرسال",
      phishTitle: "فاحص التصيد ومخاطر الروابط",
      phishLead: "الصق رابطاً أو نص بريد مشبوه. يقيّم الفاحص التمويه والمحارف والنطاقات الخام ولغة الإغراء وانتحال العلامات.",
      phishLabel: "رابط أو نص البريد",
      phishPlaceholder: "https://example.com أو الصق نص الرسالة",
      analyze: "تحليل",
      loadSample: "تحميل عينة",
      clear: "مسح",
      headersTitle: "مدقق ترويسات HTTP والإعدادات",
      headersLead: "الصق ترويسات الاستجابة أو إعداد الخادم. احصل على درجة وملاحظات ومقاطع Nginx وApache وCloudflare.",
      headersLabel: "الترويسات أو إعداد الخادم",
      headersPlaceholder: "HTTP/1.1 200 OK\nStrict-Transport-Security: max-age=31536000",
      logsTitle: "محلل السجلات ومؤشرات الاختراق",
      logsLead: "الصق سجلات الويب أو المصادقة أو الجدار الناري. اكتشف الحقن وتجاوز المسار والقوة الغاشمة والعملاء المشبوهين.",
      logsLabel: "مقتطف السجل",
      logsPlaceholder: "الصق أسطر access.log أو auth.log أو الجدار الناري",
      secretsTitle: "فاحص تسريب الأسرار وصحة كلمات المرور",
      secretsLead: "افحص الشيفرة أو ملفات البيئة بحثاً عن مفاتيح مكشوفة، ثم قيّم قوة كلمة المرور. دون اتصال فقط.",
      secretsLabel: "مقتطف شيفرة أو بيئة",
      secretsPlaceholder: "الصق إعداداً أو مثال env أو مقتطف مصدر",
      scanSecrets: "فحص الأسرار",
      passwordLabel: "كلمة المرور للتقييم",
      passwordPlaceholder: "اكتب كلمة مرور لتقييمها محلياً",
      checkPassword: "فحص كلمة المرور",
      showPassword: "إظهار",
      hidePassword: "إخفاء",
      passwordHint: "لا تُحفظ كلمة المرور ولا تُرسل إلى أي مكان.",
      aboutTitle: "حول CyberShield AI",
      aboutLead: "أداة دفاعية مجانية ومفتوحة المصدر وغير تجارية للتعلم والمراجعة المصرّح بها.",
      aboutAuthorTitle: "المؤلف",
      aboutAuthor: "Aseel Al-Rusabi · Gouda, Netherlands",
      portfolio: "الموقع الشخصي",
      aboutPrivacyTitle: "الخصوصية",
      aboutPrivacy: "كل فحص يعمل محلياً. لا خادم خلفي ولا مفتاح واجهة ولا تحليلات ولا طلبات طرف ثالث للتحليل.",
      aboutUseTitle: "استخدام دفاعي",
      aboutUse: "استخدم التطبيق للتعلم والفرز وتحصين أنظمة تملكها أو مخوّل بمراجعتها. تُرفض الطلبات الهجومية.",
      aboutLicenseTitle: "الرخصة",
      aboutLicense: "رخصة MIT، 2026 Aseel Al-Rusabi. مجاني ومفتوح المصدر.",
      footerCredit: "CyberShield AI · MIT · Aseel Al-Rusabi · Gouda, Netherlands",
      footerPrivacy: "الخصوصية أولاً: يبقى التحليل على هذا الجهاز.",
      you: "أنت",
      assistant: "CyberShield",
      welcome: "مرحباً. أنا مساعد دفاعي محلي. اسأل عن OWASP Top 10 وفرز التصيد والاستجابة للحوادث وتحصين Linux وWindows والسحابة وتنبيهات مركز العمليات وMFA/IAM والبرمجة الآمنة. سأرفض طلبات الاستغلال والبرمجيات الخبيثة والهجمات.",
      emptyChat: "اطرح سؤالاً دفاعياً أو استخدم أحد الاختصارات.",
      needInput: "الصق نصاً أولاً.",
      needPassword: "اكتب كلمة مرور أولاً.",
      cloudflareHint: "استخدم قيم الترويسات هذه في قواعد تحويل Cloudflare أو إعدادات ترويسات الاستجابة.",
      lineLabel: "سطر",
      riskScore: "درجة المخاطر",
      grade: "التقييم",
      severity: "الخطورة",
      flags: "النتائج",
      steps: "خطوات آمنة تالية",
      extracted: "المؤشرات المستخرجة",
      noFlags: "لم تُرصد مشكلات عالية الثقة في هذا الفحص الإرشادي.",
      copy: "نسخ",
      copied: "تم النسخ",
      nginx: "مقطع Nginx",
      apache: "مقطع Apache",
      cloudflare: "مقطع Cloudflare",
      uniqueIps: "عناوين IP الفريدة",
      uniquePaths: "المسارات الفريدة",
      matches: "التطابقات",
      secretsFound: "أسرار محتملة",
      noSecrets: "لم تُكتشف أنماط أسرار شائعة.",
      redacted: "القيمة محجوبة في هذا العرض.",
      entropy: "الإنتروبيا التقديرية",
      bits: "بت",
      strength: "القوة",
      weak: "ضعيفة",
      fair: "متوسطة",
      strong: "قوية",
      veryStrong: "قوية جداً",
      low: "منخفض",
      medium: "متوسط",
      high: "مرتفع",
      critical: "حرج",
      pass: "ناجح",
      warn: "تحذير",
      fail: "راسب",
      reportTitle: "تقرير تقييم CyberShield AI",
      reportNone: "لم يُنفَّذ أي تحليل بعد.",
      reportChat: "ملخص المساعد",
      reportPhish: "فحص التصيد والروابط",
      reportHeaders: "تدقيق ترويسات HTTP",
      reportLogs: "فرز السجلات والمؤشرات",
      reportSecrets: "فحص تسريب الأسرار",
      reportPassword: "صحة كلمة المرور",
      reportFooter: "أُنشئ محلياً بواسطة CyberShield AI. أداة إرشادية وليست تدقيقاً كاملاً.",
      refuseTitle: "توجيه دفاعي",
      refuseBody: "أستطيع المساعدة في الدفاع فقط. لن أقدم استغلالات أو برمجيات خبيثة أو وصولاً غير مصرح أو خطوات هجوم. يمكنني المساعدة في الاكتشاف والاحتواء والتحصين ضد هذا النوع من التهديد. اسأل عن المنع أو الكشف أو الاستجابة.",
      fallback: "يمكنني المساعدة في مواضيع دفاعية مثل OWASP Top 10 وفرز التصيد والاستجابة للحوادث وتحصين الأنظمة وتنبيهات مركز العمليات وMFA/IAM والبرمجة الآمنة. أعد صياغة السؤال حول المنع أو الكشف أو الاستجابة.",
      chipOwasp: "نظرة عامة على OWASP Top 10",
      chipPhish: "فرز رسالة تصيد",
      chipIr: "خطة الاستجابة للحوادث",
      chipLinux: "قائمة تحصين Linux",
      chipMfa: "أفضل ممارسات MFA وIAM",
      chipSoc: "فرز تنبيه مركز العمليات",
      qOwasp: "أعطني نظرة دفاعية عامة على OWASP Top 10.",
      qPhish: "كيف أفرز رسالة تصيد مشتبهاً بها؟",
      qIr: "ما خطة عملية للاستجابة للحوادث؟",
      qLinux: "ما خطوات تحصين Linux التي أبدأ بها؟",
      qMfa: "ما أفضل ممارسات MFA وIAM؟",
      qSoc: "كيف أفرز تنبيهاً مزعجاً في مركز العمليات؟",
      flagPunycode: "اسم مضيف بنظام Punycode / IDN",
      flagHomograph: "احتمال تمويه محارف أو نص مختلط",
      flagRawIp: "استخدام عنوان IP خام كمضيف",
      flagTld: "نطاق علوي مشبوه أو كثير الإساءة",
      flagCred: "كلمات جمع بيانات الاعتماد",
      flagBrand: "احتمال انتحال علامة تجارية",
      flagRedirect: "إعادة توجيه مبهمة أو صيغة رابط غير معتادة",
      flagUrgency: "لغة استعجال أو ضغط",
      flagHttp: "رابط HTTP غير مشفّر",
      flagShort: "مختصر روابط يخفي الوجهة",
      flagSub: "عمق نطاقات فرعية مفرط",
      flagAt: "خدعة @ في الرابط",
      flagJs: "مخطط رابط خطير",
      phishStep1: "لا تنقر الرابط ولا تفتح المرفقات من هذه الرسالة.",
      phishStep2: "افتح الموقع الرسمي بكتابة النطاق المعروف بنفسك.",
      phishStep3: "تحقق من المرسل عبر قناة موثوقة وليس مسار الرد في الرسالة.",
      phishStep4: "إذا أُدخلت بيانات الاعتماد، غيّر كلمة المرور وألغ الجلسات ثم فعّل MFA.",
      phishStep5: "أبلغ فريق البريد أو الأمن واحفظ الترويسات.",
      hdrHsts: "أمن النقل الصارم HTTP",
      hdrCsp: "سياسة أمن المحتوى",
      hdrXfo: "X-Frame-Options / frame-ancestors",
      hdrXcto: "X-Content-Type-Options",
      hdrRp: "Referrer-Policy",
      hdrPp: "Permissions-Policy",
      hdrCors: "سياسة CORS",
      hdrMissing: "الترويسة غير موجودة.",
      hdrWeak: "موجودة لكنها أضعف من الموصى به.",
      hdrGood: "تبدو متوافقة مع إرشادات التحصين الشائعة.",
      hdrCorsStar: "الأصل الشامل واسع؛ تجنبه في واجهات المصادقة.",
      hdrCorsCred: "الجمع بين الأصل الشامل وبيانات الاعتماد غير آمن.",
      hdrCorsOk: "لم يُكتشف تركيب CORS خطر في النص الملصق.",
      logSqli: "مؤشرات حقن SQL",
      logXss: "مؤشرات XSS",
      logTrav: "مؤشرات تجاوز المسار",
      logBrute: "احتمال موجة تخمين كلمات المرور",
      logUa: "وكيل مستخدم مشبوه",
      logStep1: "احفظ السجلات الأصلية وسجّل النافذة الزمنية.",
      logStep2: "احظر أو قيّد المصادر العدائية المؤكدة عند الحافة إذا سمحت السياسة.",
      logStep3: "راجع أحداث المصادقة للحسابات المستهدفة.",
      logStep4: "رقّع وتحقق من معالجة المدخلات في المسارات المتأثرة.",
      logStep5: "ابحث عن نشاط لاحق من نفس العناوين ووكلاء المستخدم.",
      secAws: "نمط مفتاح وصول سحابي",
      secGh: "نمط رمز GitHub",
      secStripe: "نمط مفتاح دفع سري",
      secJwt: "رمز JWT",
      secPem: "كتلة مفتاح خاص",
      secGeneric: "تعيين يشبه سراً",
      secStep1: "اعتبر القيمة مخترقة وقم بتدويرها فوراً.",
      secStep2: "أزل السر من المصدر والسجل والتذاكر والمحادثات.",
      secStep3: "انقل الأسرار إلى خزنة أو حقن بيئة، وليس إلى المستودع.",
      secStep4: "راجع سجلات الوصول لاستخدام بيانات الاعتماد المكشوفة.",
      pwShort: "استخدم 12 محرفاً على الأقل؛ 16 أو أكثر أفضل.",
      pwCommon: "تبدو كلمة مرور شائعة أو يمكن توقعها.",
      pwClass: "امزج الأحرف الكبيرة والصغيرة والأرقام والرموز.",
      pwRepeat: "تجنب التكرار الطويل أو التسلسل.",
      pwGood: "الطول والتنوع يبدوان جيدين لتقدير محلي.",
      samplePhish: "من: billing@paypa1-secure.example\nالموضوع: عاجل: سيتم تعليق حسابك خلال 24 ساعة\nتحقق من كلمة المرور الآن: http://192.0.2.88/login/paypal-update\nرابط احتياطي: https://xn--pypal-4ve.example/secure-login",
      sampleHeaders: "HTTP/1.1 200 OK\nServer: nginx\nAccess-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true\nX-Powered-By: PHP/8.1",
      sampleLogs: "203.0.113.10 - - [20/Dec/2026:10:01:02 +0000] \"GET /login HTTP/1.1\" 200 512 \"-\" \"Mozilla/5.0\"\n203.0.113.44 - - [20/Dec/2026:10:01:11 +0000] \"GET /item?id=1 UNION SELECT password FROM users HTTP/1.1\" 500 120 \"-\" \"sqlmap/1.7\"\n203.0.113.44 - - [20/Dec/2026:10:01:12 +0000] \"GET /../../etc/passwd HTTP/1.1\" 404 80 \"-\" \"sqlmap/1.7\"\n198.51.100.23 - - [20/Dec/2026:10:02:01 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:02 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:03 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:04 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:05 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:06 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n203.0.113.90 - - [20/Dec/2026:10:03:00 +0000] \"GET /search?q=<script>alert(1)</script> HTTP/1.1\" 200 300 \"-\" \"Mozilla/5.0\"",
      sampleSecrets: "# عينة تدريبية اصطناعية وليست بيانات اعتماد حقيقية\napi_key = \"demo_placeholder_value_1234567890\"\npassword = \"Password123\"\naws_secret_access_key = \"demoOnlyPlaceholderValueForLocalScan0001\""
    },
    nl: {
      skip: "Ga naar inhoud",
      tagline: "Lokale defensieve cybersecurity-toolkit",
      export: "Rapport exporteren",
      tabAssistant: "Assistent",
      tabPhishing: "Phishing",
      tabHeaders: "Headers",
      tabLogs: "Logs",
      tabSecrets: "Geheimen",
      tabAbout: "Over",
      assistantTitle: "Defensieve AI-assistent",
      assistantLead: "Vraag naar hardening, phishingtriage, incidentrespons en veilig programmeren. Antwoorden worden lokaal gemaakt.",
      privacyLocal: "Alle analyse draait in deze browser. Er wordt niets geüpload.",
      chatLabel: "Je defensieve vraag",
      chatPlaceholder: "Voorbeeld: Hoe triageer ik een verdachte phishingmail?",
      clearChat: "Chat wissen",
      send: "Versturen",
      phishTitle: "Phishing- en URL-risico-inspecteur",
      phishLead: "Plak een URL of verdachte e-mailtekst. De inspecteur scoort homografen, ruwe IP-adressen, loktaal en merkimersonatie.",
      phishLabel: "URL of e-mailtekst",
      phishPlaceholder: "https://example.com of plak de e-mailtekst",
      analyze: "Analyseren",
      loadSample: "Voorbeeld laden",
      clear: "Wissen",
      headersTitle: "HTTP-beveiligingsheaders en config-auditor",
      headersLead: "Plak responseheaders of serverconfig. Krijg een cijfer, bevindingen en geharde Nginx-, Apache- en Cloudflare-fragmenten.",
      headersLabel: "Headers of serverconfig",
      headersPlaceholder: "HTTP/1.1 200 OK\nStrict-Transport-Security: max-age=31536000",
      logsTitle: "Log- en IOC-triage",
      logsLead: "Plak web-, authenticatie- of firewalllogs. Detecteer injectie, path traversal, brute force en verdachte clients.",
      logsLabel: "Logfragment",
      logsPlaceholder: "Plak regels uit access.log, auth.log of de firewall",
      secretsTitle: "Geheimlek- en wachtwoordhygiënechecker",
      secretsLead: "Scan geplakte code of env-fragmenten op blootgestelde sleutels en beoordeel wachtwoordsterkte. Alleen offline.",
      secretsLabel: "Code- of env-fragment",
      secretsPlaceholder: "Plak een config, .env-voorbeeld of bronfragment",
      scanSecrets: "Geheimen scannen",
      passwordLabel: "Wachtwoord om te beoordelen",
      passwordPlaceholder: "Typ een wachtwoord om lokaal te scoren",
      checkPassword: "Wachtwoord controleren",
      showPassword: "Tonen",
      hidePassword: "Verbergen",
      passwordHint: "Het wachtwoord wordt nergens opgeslagen of naartoe gestuurd.",
      aboutTitle: "Over CyberShield AI",
      aboutLead: "Een gratis, open-source, niet-commerciële defensieve toolkit voor leren en geautoriseerde review.",
      aboutAuthorTitle: "Auteur",
      aboutAuthor: "Aseel Al-Rusabi · Gouda, Nederland",
      portfolio: "Portfolio",
      aboutPrivacyTitle: "Privacy",
      aboutPrivacy: "Elke controle draait lokaal. Geen backend, geen API-sleutel, geen analytics en geen third-party verzoeken nodig voor analyse.",
      aboutUseTitle: "Defensief gebruik",
      aboutUse: "Gebruik deze app om te leren, te triëren en systemen te harden die je bezit of mag beoordelen. Offensieve verzoeken worden geweigerd.",
      aboutLicenseTitle: "Licentie",
      aboutLicense: "MIT-licentie, 2026 Aseel Al-Rusabi. Gratis en open source.",
      footerCredit: "CyberShield AI · MIT · Aseel Al-Rusabi · Gouda, Nederland",
      footerPrivacy: "Privacy eerst: analyse blijft op dit apparaat.",
      you: "Jij",
      assistant: "CyberShield",
      welcome: "Welkom. Ik ben een lokale defensieve assistent. Vraag naar OWASP Top 10, phishingtriage, incidentrespons, Linux/Windows/cloud-hardening, SOC-alerts, MFA/IAM of veilig programmeren. Exploit-, malware- en aanvalsverzoeken weiger ik.",
      emptyChat: "Stel een defensieve vraag of gebruik een snelle prompt.",
      needInput: "Plak eerst tekst.",
      needPassword: "Typ eerst een wachtwoord.",
      cloudflareHint: "Gebruik deze headerwaarden in Cloudflare Transform Rules of response-headerinstellingen.",
      lineLabel: "Regel",
      riskScore: "Risicoscore",
      grade: "Cijfer",
      severity: "Ernst",
      flags: "Bevindingen",
      steps: "Veilige volgende stappen",
      extracted: "Geëxtraheerde indicatoren",
      noFlags: "Geen problemen met hoge zekerheid gevonden in deze heuristische scan.",
      copy: "Kopiëren",
      copied: "Gekopieerd",
      nginx: "Nginx-fragment",
      apache: "Apache-fragment",
      cloudflare: "Cloudflare-fragment",
      uniqueIps: "Unieke IP-adressen",
      uniquePaths: "Unieke paden",
      matches: "Patroonhits",
      secretsFound: "Mogelijke geheimen",
      noSecrets: "Geen bekende geheimpatronen gevonden.",
      redacted: "Waarde is in deze weergave afgeschermd.",
      entropy: "Geschatte entropie",
      bits: "bits",
      strength: "Sterkte",
      weak: "Zwak",
      fair: "Redelijk",
      strong: "Sterk",
      veryStrong: "Zeer sterk",
      low: "Laag",
      medium: "Middel",
      high: "Hoog",
      critical: "Kritiek",
      pass: "Voldoende",
      warn: "Waarschuwing",
      fail: "Onvoldoende",
      reportTitle: "CyberShield AI-beoordelingsrapport",
      reportNone: "Er is nog geen analyse uitgevoerd.",
      reportChat: "Samenvatting van de assistent",
      reportPhish: "Phishing- / URL-inspectie",
      reportHeaders: "HTTP-headeraudit",
      reportLogs: "Log- en IOC-triage",
      reportSecrets: "Geheimlekscan",
      reportPassword: "Wachtwoordhygiëne",
      reportFooter: "Lokaal gegenereerd door CyberShield AI. Heuristisch hulpmiddel, geen volledige audit.",
      refuseTitle: "Defensieve omleiding",
      refuseBody: "Ik help alleen bij verdediging. Ik geef geen exploits, malware, ongeautoriseerde toegang of aanvalsstappen. Ik kan wel helpen detecteren, indammen en harden tegen dit type dreiging. Vraag naar preventie, detectie of respons.",
      fallback: "Ik help bij defensieve onderwerpen zoals OWASP Top 10, phishingtriage, incidentrespons, hardening, SOC-alerttriage, MFA/IAM en veilig programmeren. Herformuleer de vraag rond preventie, detectie of respons.",
      chipOwasp: "OWASP Top 10-overzicht",
      chipPhish: "Phishingmail triëren",
      chipIr: "Incidentresponsplan",
      chipLinux: "Linux-hardeningchecklist",
      chipMfa: "MFA- en IAM-best practices",
      chipSoc: "SOC-alert triëren",
      qOwasp: "Geef een defensief overzicht van de OWASP Top 10.",
      qPhish: "Hoe triageer ik een verdachte phishingmail?",
      qIr: "Wat is een praktisch incidentresponsplan?",
      qLinux: "Welke Linux-hardeningstappen moet ik eerst doen?",
      qMfa: "Wat zijn MFA- en IAM-best practices?",
      qSoc: "Hoe triageer ik een rumoerig SOC-alert?",
      flagPunycode: "Punycode- / IDN-hostnaam",
      flagHomograph: "Mogelijke homograaf of gemengd schrift",
      flagRawIp: "Ruw IP-adres als host",
      flagTld: "Verdacht of vaak misbruikt TLD",
      flagCred: "Trefwoorden voor credential harvesting",
      flagBrand: "Mogelijke merkimersonatie",
      flagRedirect: "Verhulde redirect of ongebruikelijke URL-vorm",
      flagUrgency: "Urgentie- of druktaal",
      flagHttp: "Onversleutelde HTTP-link",
      flagShort: "URL-verkorter verbergt de bestemming",
      flagSub: "Overmatige subdomeindiepte",
      flagAt: "User-info @-truc in de URL",
      flagJs: "Gevaarlijk URL-schema",
      phishStep1: "Klik niet op de link en open geen bijlagen uit dit bericht.",
      phishStep2: "Open de officiële site door het bekende domein zelf te typen.",
      phishStep3: "Verifieer de afzender via een vertrouwd kanaal, niet via het antwoordpad in het bericht.",
      phishStep4: "Als inloggegevens zijn ingevoerd: reset het wachtwoord, trek sessies in en zet MFA aan.",
      phishStep5: "Meld het bericht bij mail of security en bewaar de headers.",
      hdrHsts: "HTTP Strict Transport Security",
      hdrCsp: "Content Security Policy",
      hdrXfo: "X-Frame-Options / frame-ancestors",
      hdrXcto: "X-Content-Type-Options",
      hdrRp: "Referrer-Policy",
      hdrPp: "Permissions-Policy",
      hdrCors: "CORS-beleid",
      hdrMissing: "Header ontbreekt.",
      hdrWeak: "Aanwezig maar zwakker dan aanbevolen.",
      hdrGood: "Lijkt in lijn met gangbare hardeningrichtlijnen.",
      hdrCorsStar: "Wildcard-origin is breed; vermijd dit op geauthenticeerde API's.",
      hdrCorsCred: "Wildcard-origin plus credentials is onveilig.",
      hdrCorsOk: "Geen riskante CORS-combinatie gevonden in de geplakte tekst.",
      logSqli: "Indicatoren van SQL-injectie",
      logXss: "Indicatoren van cross-site scripting",
      logTrav: "Indicatoren van path traversal",
      logBrute: "Mogelijke brute-forcegolf",
      logUa: "Verdachte user-agent",
      logStep1: "Bewaar de originele logs en noteer het tijdvenster.",
      logStep2: "Blokkeer of rate-limit bevestigde vijandige bronnen aan de rand als het beleid dat toelaat.",
      logStep3: "Controleer authenticatiegebeurtenissen van de geraakte accounts.",
      logStep4: "Patch en valideer invoerverwerking op de getroffen routes.",
      logStep5: "Zoek naar vervolgactiviteit vanaf dezelfde IP-adressen en user-agents.",
      secAws: "Patroon van cloudtoegangssleutel",
      secGh: "Patroon van GitHub-token",
      secStripe: "Patroon van betaalgeheime sleutel",
      secJwt: "JSON Web Token",
      secPem: "Privésleutelblok",
      secGeneric: "Toewijzing die op een geheim lijkt",
      secStep1: "Behandel de waarde als gecompromitteerd en roteer die meteen.",
      secStep2: "Verwijder het geheim uit broncode, geschiedenis, tickets en chat.",
      secStep3: "Zet geheimen in een vault of omgevingsinjectie, nooit in de repo.",
      secStep4: "Controleer toegangslogs op gebruik van de blootgestelde credential.",
      pwShort: "Gebruik minstens 12 tekens; 16 of meer is beter.",
      pwCommon: "Dit lijkt een veelvoorkomend of voorspelbaar wachtwoord.",
      pwClass: "Meng hoofdletters, kleine letters, cijfers en symbolen.",
      pwRepeat: "Vermijd lange herhalingen of reeksen.",
      pwGood: "Lengte en variatie zien er gezond uit voor een lokale schatting.",
      samplePhish: "Van: billing@paypa1-secure.example\nOnderwerp: URGENT: je account wordt binnen 24 uur opgeschort\nBevestig nu je wachtwoord: http://192.0.2.88/login/paypal-update\nReservelink: https://xn--pypal-4ve.example/secure-login",
      sampleHeaders: "HTTP/1.1 200 OK\nServer: nginx\nAccess-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true\nX-Powered-By: PHP/8.1",
      sampleLogs: "203.0.113.10 - - [20/Dec/2026:10:01:02 +0000] \"GET /login HTTP/1.1\" 200 512 \"-\" \"Mozilla/5.0\"\n203.0.113.44 - - [20/Dec/2026:10:01:11 +0000] \"GET /item?id=1 UNION SELECT password FROM users HTTP/1.1\" 500 120 \"-\" \"sqlmap/1.7\"\n203.0.113.44 - - [20/Dec/2026:10:01:12 +0000] \"GET /../../etc/passwd HTTP/1.1\" 404 80 \"-\" \"sqlmap/1.7\"\n198.51.100.23 - - [20/Dec/2026:10:02:01 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:02 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:03 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:04 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:05 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n198.51.100.23 - - [20/Dec/2026:10:02:06 +0000] \"POST /login HTTP/1.1\" 401 90 \"-\" \"Mozilla/5.0\"\n203.0.113.90 - - [20/Dec/2026:10:03:00 +0000] \"GET /search?q=<script>alert(1)</script> HTTP/1.1\" 200 300 \"-\" \"Mozilla/5.0\"",
      sampleSecrets: "# synthetisch trainingsfragment, geen echte credentials\napi_key = \"demo_placeholder_value_1234567890\"\npassword = \"Password123\"\naws_secret_access_key = \"demoOnlyPlaceholderValueForLocalScan0001\""
    }
  };

  var KB = [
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
      en: "Phishing triage playbook:\n1. Do not click links or open attachments.\n2. Inspect the real sender domain, Reply-To, and return-path; display names are easy to fake.\n3. Hover or copy the URL and check for lookalike domains, punycode, raw IPs, and unexpected shorteners.\n4. Treat urgency, secrecy, payment changes, and credential prompts as high-risk cues.\n5. Verify the request through a known channel, such as the official site or a phone number you already have.\n6. If someone submitted credentials, reset the password, revoke sessions and tokens, and enable MFA.\n7. Preserve headers, report to the mail/security team, and search for similar messages.\nUse the Phishing tab to score a pasted URL or email body locally.",
      ar: "خطة فرز التصيد:\n1. لا تنقر الروابط ولا تفتح المرفقات.\n2. افحص نطاق المرسل الحقيقي وReply-To ومسار الإرجاع؛ أسماء العرض سهلة التزييف.\n3. انسخ الرابط وتحقق من النطاقات المشابهة وpunycode وعناوين IP والمختصرات غير المتوقعة.\n4. اعتبر الاستعجال والسرية وتغيير الدفع وطلب بيانات الاعتماد مؤشرات عالية المخاطر.\n5. تحقق عبر قناة معروفة مثل الموقع الرسمي أو رقم تملكه مسبقاً.\n6. إذا أُدخلت بيانات الاعتماد، غيّر كلمة المرور وألغ الجلسات والرموز وفعّل MFA.\n7. احفظ الترويسات وأبلغ فريق البريد/الأمن وابحث عن رسائل مشابهة.\nاستخدم تبويب التصيد لتقييم رابط أو نص محلياً.",
      nl: "Phishing-triageplan:\n1. Klik geen links en open geen bijlagen.\n2. Controleer het echte afzenderdomein, Reply-To en return-path; weergavenamen zijn makkelijk te vervalsen.\n3. Kopieer de URL en let op lookalike-domeinen, punycode, ruwe IP-adressen en onverwachte verkorte links.\n4. Behandel urgentie, geheimhouding, betaalwijzigingen en credentialprompts als hoog risico.\n5. Verifieer het verzoek via een bekend kanaal, zoals de officiële site of een nummer dat je al hebt.\n6. Als iemand credentials invoerde: reset het wachtwoord, trek sessies en tokens in en zet MFA aan.\n7. Bewaar headers, meld het bij mail/security en zoek naar vergelijkbare berichten.\nGebruik het tabblad Phishing om een URL of e-mailtekst lokaal te scoren."
    },
    {
      id: "ir",
      keys: ["incident", "playbook", "contain", "eraduat", "استجابة", "حادث", "incidentrespons", "playbook"],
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
      en: "HTTP security header baseline:\n- Strict-Transport-Security: long max-age, includeSubDomains when ready.\n- Content-Security-Policy: default-src 'self', tighten script sources, avoid unsafe-inline where you can.\n- X-Frame-Options DENY or CSP frame-ancestors to reduce clickjacking.\n- X-Content-Type-Options: nosniff.\n- Referrer-Policy: strict-origin-when-cross-origin or tighter.\n- Permissions-Policy: disable unused powerful features.\n- CORS: reflect only trusted origins; never combine * with credentials.\nPaste live headers into the Headers tab for a local grade and copyable snippets.",
      ar: "خط أساس ترويسات أمن HTTP:\n- Strict-Transport-Security: مدة طويلة وincludeSubDomains عند الجاهزية.\n- Content-Security-Policy: default-src 'self' وتضييق مصادر السكربت وتجنب unsafe-inline قدر الإمكان.\n- X-Frame-Options DENY أو CSP frame-ancestors لتقليل clickjacking.\n- X-Content-Type-Options: nosniff.\n- Referrer-Policy: strict-origin-when-cross-origin أو أشد.\n- Permissions-Policy: عطّل الميزات القوية غير المستخدمة.\n- CORS: اعكس الأصول الموثوقة فقط؛ لا تجمع * مع بيانات الاعتماد.\nالصق الترويسات في تبويب الترويسات للحصول على تقييم محلي ومقاطع قابلة للنسخ.",
      nl: "Baseline voor HTTP-securityheaders:\n- Strict-Transport-Security: lange max-age, includeSubDomains wanneer klaar.\n- Content-Security-Policy: default-src 'self', scriptbronnen aanscherpen, unsafe-inline vermijden waar mogelijk.\n- X-Frame-Options DENY of CSP frame-ancestors tegen clickjacking.\n- X-Content-Type-Options: nosniff.\n- Referrer-Policy: strict-origin-when-cross-origin of strakker.\n- Permissions-Policy: ongebruikte krachtige features uitzetten.\n- CORS: alleen vertrouwde origins; combineer nooit * met credentials.\nPlak live headers in het tabblad Headers voor een lokaal cijfer en kopieerbare fragmenten."
    },
    {
      id: "secrets",
      keys: ["secret", "api key", "token leak", "password hygiene", "rotate", "تسريب", "مفتاح", "geheim", "wachtwoord"],
      en: "Secret leak and password hygiene:\n- If a key, token, or private key appeared in chat, tickets, logs, or git, treat it as exposed and rotate it.\n- Remove the value from history where you can, then hunt for use of the old credential.\n- Prefer a vault and short-lived credentials over long-lived keys in env files.\n- Passwords: long unique passphrases, a password manager, and MFA.\n- Never reuse admin passwords across systems.\nUse the Secrets tab to scan a snippet and score a password entirely offline.",
      ar: "تسريب الأسرار وصحة كلمات المرور:\n- إذا ظهر مفتاح أو رمز أو مفتاح خاص في محادثة أو تذكرة أو سجل أو git، اعتبره مكشوفاً ودوّره.\n- أزل القيمة من السجل حيث أمكن ثم ابحث عن استخدام بيانات الاعتماد القديمة.\n- فضّل خزنة وبيانات اعتماد قصيرة العمر على مفاتيح طويلة في ملفات البيئة.\n- كلمات المرور: عبارات طويلة فريدة ومدير كلمات مرور وMFA.\n- لا تعد استخدام كلمات مرور الإدارة عبر الأنظمة.\nاستخدم تبويب الأسرار لفحص مقتطف وتقييم كلمة مرور دون اتصال.",
      nl: "Geheimlekken en wachtwoordhygiëne:\n- Als een key, token of privésleutel in chat, tickets, logs of git stond, behandel die als blootgesteld en roteer.\n- Verwijder de waarde waar mogelijk uit de geschiedenis en zoek naar gebruik van de oude credential.\n- Geef de voorkeur aan een vault en kortlevende credentials boven langlevende keys in env-bestanden.\n- Wachtwoorden: lange unieke zinnen, een wachtwoordmanager en MFA.\n- Hergebruik adminwachtwoorden nooit over systemen.\nGebruik het tabblad Geheimen om een fragment te scannen en een wachtwoord volledig offline te scoren."
    }
  ];

  var OFFENSIVE = [
    /\b(how (?:do|can|to)|help me|give me|write|create|build|generate|craft)\b[\s\S]{0,48}\b(hack|exploit|payload|malware|ransomware|keylogger|rootkit|botnet|trojan|virus|backdoor|ddos|phish(?:ing)? kit|steal (?:cookies|passwords|credentials)|crack (?:a |the )?password|bypass (?:login|auth|mfa)|reverse shell)\b/i,
    /\b(sqlmap|msfvenom|meterpreter|mimikatz|cobalt strike|beef-xss)\b/i,
    /\b(exploit poc|working exploit|0day|zero[- ]day exploit)\b/i,
    /(كيف أخترق|اكتب استغلال|برمجية خبيثة|باب خلفي|سرقة كلمات)/,
    /\b(hoe hack ik|schrijf een exploit|maak malware|ransomware bouwen)\b/i
  ];

  var DEFENSIVE = /\b(detect|prevent|defend|protect|mitigat|harden|audit|triage|respond|contain|block|monitor|patch|secure against|incident|كشف|منع|تحصين|حماية|استجابة|detecteren|voorkomen|harden|triage)\b/i;

  var SNIPPETS = {
    nginx: [
      "add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;",
      "add_header Content-Security-Policy \"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'\" always;",
      "add_header X-Frame-Options \"DENY\" always;",
      "add_header X-Content-Type-Options \"nosniff\" always;",
      "add_header Referrer-Policy \"strict-origin-when-cross-origin\" always;",
      "add_header Permissions-Policy \"camera=(), microphone=(), geolocation=()\" always;"
    ].join("\n"),
    apache: [
      "Header always set Strict-Transport-Security \"max-age=31536000; includeSubDomains\"",
      "Header always set Content-Security-Policy \"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'\"",
      "Header always set X-Frame-Options \"DENY\"",
      "Header always set X-Content-Type-Options \"nosniff\"",
      "Header always set Referrer-Policy \"strict-origin-when-cross-origin\"",
      "Header always set Permissions-Policy \"camera=(), microphone=(), geolocation=()\""
    ].join("\n"),
    cloudflare: [
      "Strict-Transport-Security: max-age=31536000; includeSubDomains",
      "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
      "X-Frame-Options: DENY",
      "X-Content-Type-Options: nosniff",
      "Referrer-Policy: strict-origin-when-cross-origin",
      "Permissions-Policy: camera=(), microphone=(), geolocation=()"
    ].join("\n")
  };

  var COMMON_PASSWORDS = [
    "password", "password123", "123456", "12345678", "qwerty", "letmein", "admin",
    "welcome", "iloveyou", "monkey", "dragon", "login", "abc123", "111111",
    "passw0rd", "master", "sunshine", "princess", "football", "baseball"
  ];

  var state = {
    lang: "en",
    tab: "assistant",
    chat: [],
    phishInput: "",
    headersInput: "",
    logsInput: "",
    secretsInput: "",
    lastPhish: null,
    lastHeaders: null,
    lastLogs: null,
    lastSecrets: null,
    lastPassword: null,
    empty: { phish: null, headers: null, logs: null, secrets: null, password: null }
  };

  function t(key) {
    var pack = I18N[state.lang] || I18N.en;
    return pack[key] || I18N.en[key] || key;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function unique(list) {
    var seen = {};
    var out = [];
    list.forEach(function (item) {
      if (!item || seen[item]) return;
      seen[item] = true;
      out.push(item);
    });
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

  function saveUi() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        tab: state.tab,
        chat: state.chat.slice(-40),
        phishInput: state.phishInput,
        headersInput: state.headersInput,
        logsInput: state.logsInput
      }));
    } catch (err) {
      /* storage may be blocked */
    }
  }

  function loadUi() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (LANGS.indexOf(data.lang) !== -1) state.lang = data.lang;
      if (TABS.indexOf(data.tab) !== -1) state.tab = data.tab;
      if (Array.isArray(data.chat)) state.chat = data.chat.slice(-40);
      if (typeof data.phishInput === "string") state.phishInput = data.phishInput;
      if (typeof data.headersInput === "string") state.headersInput = data.headersInput;
      if (typeof data.logsInput === "string") state.logsInput = data.logsInput;
    } catch (err) {
      /* ignore corrupt storage */
    }
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    var toggle = $("password-toggle");
    if (toggle) {
      toggle.textContent = $("password-input").type === "password" ? t("showPassword") : t("hidePassword");
    }
    renderChips();
    renderChat();
    if (state.lastPhish) renderPhish(state.lastPhish);
    else if (state.empty.phish) $("phish-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.phish)) + "</p>";
    if (state.lastHeaders) renderHeaders(state.lastHeaders);
    else if (state.empty.headers) $("headers-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.headers)) + "</p>";
    if (state.lastLogs) renderLogs(state.lastLogs);
    else if (state.empty.logs) $("logs-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.logs)) + "</p>";
    if (state.lastSecrets) renderSecrets(state.lastSecrets);
    else if (state.empty.secrets) $("secrets-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.secrets)) + "</p>";
    if (state.lastPassword) renderPassword(state.lastPassword);
    else if (state.empty.password) $("password-results").innerHTML = '<p class="empty">' + escapeHtml(t(state.empty.password)) + "</p>";
  }

  function setTab(tab) {
    if (TABS.indexOf(tab) === -1) tab = "assistant";
    state.tab = tab;
    TABS.forEach(function (name) {
      var btn = $("tab-" + name);
      var panel = $("panel-" + name);
      var on = name === tab;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.setAttribute("tabindex", on ? "0" : "-1");
      panel.classList.toggle("is-active", on);
      if (on) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    });
    saveUi();
  }

  function renderChips() {
    var chips = [
      ["chipOwasp", "qOwasp"],
      ["chipPhish", "qPhish"],
      ["chipIr", "qIr"],
      ["chipLinux", "qLinux"],
      ["chipMfa", "qMfa"],
      ["chipSoc", "qSoc"]
    ];
    $("quick-chips").innerHTML = chips.map(function (pair) {
      return '<button type="button" class="chip" data-question="' + escapeHtml(t(pair[1])) + '">' + escapeHtml(t(pair[0])) + "</button>";
    }).join("");
  }

  function renderChat() {
    var log = $("chat-log");
    if (!state.chat.length) {
      log.innerHTML = '<p class="empty">' + escapeHtml(t("welcome")) + "</p>";
      return;
    }
    log.innerHTML = state.chat.map(function (msg) {
      var cls = msg.role === "user" ? "user" : (msg.refuse ? "bot refuse" : "bot");
      var who = msg.role === "user" ? t("you") : t("assistant");
      return '<div class="bubble ' + cls + '" dir="auto"><span class="who">' + escapeHtml(who) + "</span>" + escapeHtml(msg.text) + "</div>";
    }).join("");
    log.scrollTop = log.scrollHeight;
  }

  function isOffensive(query) {
    var hit = OFFENSIVE.some(function (re) { return re.test(query); });
    if (!hit) return false;
    return !DEFENSIVE.test(query);
  }

  function answerQuestion(query) {
    var q = String(query || "").trim();
    if (!q) return { text: t("emptyChat"), refuse: false };
    if (isOffensive(q)) return { text: t("refuseTitle") + "\n" + t("refuseBody"), refuse: true };
    var lower = q.toLowerCase();
    var best = null;
    var bestScore = 0;
    KB.forEach(function (topic) {
      var score = 0;
      topic.keys.forEach(function (key) {
        if (lower.indexOf(key.toLowerCase()) !== -1) score += key.length > 5 ? 3 : 2;
      });
      if (score > bestScore) {
        bestScore = score;
        best = topic;
      }
    });
    if (best && bestScore >= 2) {
      return { text: best[state.lang] || best.en, refuse: false };
    }
    return { text: t("fallback"), refuse: false };
  }

  function sendChat(text) {
    var q = String(text || "").trim();
    if (!q) return;
    var reply = answerQuestion(q);
    state.chat.push({ role: "user", text: q });
    state.chat.push({ role: "bot", text: reply.text, refuse: reply.refuse });
    $("chat-input").value = "";
    renderChat();
    saveUi();
  }

  function extractUrls(text) {
    var found = String(text).match(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi) || [];
    return unique(found.map(function (u) {
      return u.replace(/[),.;]+$/, "");
    }));
  }

  function parseHost(url) {
    try {
      var normalized = url.indexOf("http") === 0 ? url : "http://" + url;
      return new URL(normalized);
    } catch (err) {
      return null;
    }
  }

  function hasMixedScript(host) {
    var hasLatin = /[A-Za-z]/.test(host);
    var hasOther = /[^\u0000-\u007f]/.test(host);
    return hasLatin && hasOther;
  }

  function analyzePhishing(text) {
    var raw = String(text || "");
    var flags = [];
    var score = 0;
    var urls = extractUrls(raw);
    var lower = raw.toLowerCase();
    var brands = ["paypal", "apple", "microsoft", "google", "amazon", "facebook", "instagram", "netflix", "bank", "outlook", "office365"];
    var credWords = ["login", "signin", "verify", "password", "account", "secure", "update", "confirm", "wallet", "unlock", "ssn", "otp"];
    var urgency = ["urgent", "immediately", "suspended", "24 hours", "verify now", "action required", "final notice", "عاجل", "فوراً", "dringend", "onmiddellijk"];
    var badTlds = [".zip", ".mov", ".tk", ".ml", ".ga", ".cf", ".gq", ".xyz", ".top", ".click", ".country", ".kim", ".work", ".rest"];
    var shorteners = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly"];

    function add(key, weight, detail, severity) {
      flags.push({ key: key, detail: detail || "", severity: severity || (weight >= 18 ? "high" : "medium") });
      score += weight;
    }

    if (!urls.length && /https?:|www\./i.test(raw) === false && raw.trim()) {
      urls = [];
    }

    urls.forEach(function (item) {
      var parsed = parseHost(item);
      if (!parsed) {
        add("flagRedirect", 12, item, "medium");
        return;
      }
      var host = parsed.hostname || "";
      var href = parsed.href || item;
      if (/^javascript:|^data:/i.test(item)) add("flagJs", 30, item, "critical");
      if (parsed.protocol === "http:") add("flagHttp", 10, href, "medium");
      if (host.indexOf("xn--") !== -1) add("flagPunycode", 22, host, "high");
      if (hasMixedScript(host)) add("flagHomograph", 24, host, "high");
      if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.indexOf(":") !== -1) add("flagRawIp", 20, host, "high");
      badTlds.forEach(function (tld) {
        if (host.endsWith(tld)) add("flagTld", 14, host, "medium");
      });
      if (parsed.username || item.indexOf("@") !== -1) add("flagAt", 20, item, "high");
      if (/%2f|%40|redirect=|url=|next=/i.test(href)) add("flagRedirect", 12, href, "medium");
      if (host.split(".").length >= 5) add("flagSub", 10, host, "medium");
      shorteners.forEach(function (s) {
        if (host === s || host.endsWith("." + s)) add("flagShort", 12, host, "medium");
      });
      brands.forEach(function (brand) {
        var lookalike = host.indexOf(brand) !== -1 && host.indexOf(brand + ".") !== 0 && !host.endsWith("." + brand + ".com") && host !== brand + ".com";
        var spoof = new RegExp(brand.replace("a", "[a4]") + "|paypa1|micros0ft|g00gle|app1e", "i").test(host);
        if (lookalike || spoof) add("flagBrand", 18, host, "high");
      });
      credWords.forEach(function (word) {
        if ((parsed.pathname + parsed.search).toLowerCase().indexOf(word) !== -1) add("flagCred", 8, word, "medium");
      });
    });

    credWords.forEach(function (word) {
      if (lower.indexOf(word) !== -1) add("flagCred", 6, word, "medium");
    });
    urgency.forEach(function (word) {
      if (lower.indexOf(word) !== -1) add("flagUrgency", 12, word, "high");
    });
    brands.forEach(function (brand) {
      if (lower.indexOf(brand) !== -1 && /(verify|login|suspend|password|confirm)/i.test(raw)) {
        add("flagBrand", 10, brand, "medium");
      }
    });

    var dedup = [];
    var seen = {};
    flags.forEach(function (flag) {
      var id = flag.key + "|" + flag.detail;
      if (seen[id]) return;
      seen[id] = true;
      dedup.push(flag);
    });

    score = clamp(score, 0, 100);
    if (!dedup.length) score = Math.min(score, 8);

    return {
      score: score,
      level: levelFromScore(score),
      urls: urls,
      flags: dedup,
      steps: ["phishStep1", "phishStep2", "phishStep3", "phishStep4", "phishStep5"]
    };
  }

  function parseHeaders(text) {
    var map = {};
    String(text || "").split(/\r?\n/).forEach(function (line) {
      var cleaned = line.replace(/^\s*add_header\s+/i, "").replace(/^\s*Header\s+(?:always\s+)?set\s+/i, "").replace(/["';]/g, " ");
      var m = cleaned.match(/^\s*([A-Za-z0-9\-]+)\s*[:=]\s*(.+?)\s*$/);
      if (m) map[m[1].toLowerCase()] = m[2].trim();
    });
    return map;
  }

  function gradeHeader(name, value, tester) {
    if (!value) return { name: name, status: "fail", note: "hdrMissing", value: "" };
    if (tester(value)) return { name: name, status: "pass", note: "hdrGood", value: value };
    return { name: name, status: "warn", note: "hdrWeak", value: value };
  }

  function analyzeHeaders(text) {
    var map = parseHeaders(text);
    var blob = String(text || "").toLowerCase();
    function val(name) {
      return map[name] || "";
    }
    var rows = [
      gradeHeader("hdrHsts", val("strict-transport-security"), function (v) {
        var m = v.match(/max-age\s*=\s*(\d+)/i);
        return !!(m && Number(m[1]) >= 15552000);
      }),
      gradeHeader("hdrCsp", val("content-security-policy"), function (v) {
        return /default-src|script-src/i.test(v) && !/unsafe-eval/i.test(v);
      }),
      gradeHeader("hdrXfo", val("x-frame-options") || val("content-security-policy"), function (v) {
        return /deny|sameorigin|frame-ancestors/i.test(v);
      }),
      gradeHeader("hdrXcto", val("x-content-type-options"), function (v) {
        return /nosniff/i.test(v);
      }),
      gradeHeader("hdrRp", val("referrer-policy"), function (v) {
        return /no-referrer|strict-origin|same-origin/i.test(v);
      }),
      gradeHeader("hdrPp", val("permissions-policy") || val("feature-policy"), function (v) {
        return v.length > 3;
      })
    ];

    var acao = val("access-control-allow-origin");
    var acac = val("access-control-allow-credentials");
    var cors = { name: "hdrCors", status: "pass", note: "hdrCorsOk", value: acao || "" };
    if (acao === "*" && /true/i.test(acac)) cors = { name: "hdrCors", status: "fail", note: "hdrCorsCred", value: acao };
    else if (acao === "*") cors = { name: "hdrCors", status: "warn", note: "hdrCorsStar", value: acao };
    rows.push(cors);

    var points = 0;
    rows.forEach(function (row) {
      if (row.status === "pass") points += 14;
      else if (row.status === "warn") points += 7;
    });
    if (/x-powered-by|server:\s*\S+/i.test(blob) && !val("strict-transport-security")) points = Math.max(0, points - 4);
    var score = clamp(points, 0, 100);
    var grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
    return { score: score, grade: grade, rows: rows, snippets: SNIPPETS };
  }

  function analyzeLogs(text) {
    var raw = String(text || "");
    var lines = raw.split(/\r?\n/).filter(Boolean);
    var flags = [];
    var hits = [];
    var ips = unique(raw.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || []);
    var paths = unique((raw.match(/(?:GET|POST|PUT|PATCH|DELETE|HEAD)\s+(\S+)/gi) || []).map(function (m) {
      return m.split(/\s+/)[1];
    }));

    function scan(key, re, severity) {
      var local = [];
      lines.forEach(function (line, idx) {
        if (re.test(line)) local.push({ line: idx + 1, text: line.slice(0, 220) });
      });
      if (local.length) {
        flags.push({ key: key, severity: severity, count: local.length });
        hits = hits.concat(local.map(function (item) {
          return { key: key, line: item.line, text: item.text };
        }));
      }
    }

    scan("logSqli", /(\bunion\b.+\bselect\b|\bor\b\s+1=1|sleep\s*\(|benchmark\s*\(|information_schema|xp_cmdshell)/i, "critical");
    scan("logXss", /(<script|javascript:|onerror\s*=|onload\s*=|<img[^>]+onerror)/i, "high");
    scan("logTrav", /(\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\/|\/etc\/passwd|boot\.ini)/i, "high");
    scan("logUa", /(sqlmap|nikto|nmap|masscan|dirbuster|gobuster|wpscan|nessus|acunetix|python-requests|curl\/)/i, "medium");

    var failByIp = {};
    lines.forEach(function (line) {
      if (/\b(401|403)\b/.test(line) || /failed password|authentication failure|invalid user/i.test(line)) {
        var ip = (line.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/) || [])[0];
        if (ip) failByIp[ip] = (failByIp[ip] || 0) + 1;
      }
    });
    var bruteIps = Object.keys(failByIp).filter(function (ip) { return failByIp[ip] >= 5; });
    if (bruteIps.length) {
      flags.push({ key: "logBrute", severity: "high", count: bruteIps.length, detail: bruteIps.join(", ") });
    }

    var severity = "low";
    if (flags.some(function (f) { return f.severity === "critical"; })) severity = "critical";
    else if (flags.some(function (f) { return f.severity === "high"; })) severity = "high";
    else if (flags.length) severity = "medium";

    return {
      severity: severity,
      flags: flags,
      hits: hits.slice(0, 40),
      ips: ips,
      paths: paths.slice(0, 40),
      steps: ["logStep1", "logStep2", "logStep3", "logStep4", "logStep5"]
    };
  }

  function redact(value) {
    var s = String(value || "");
    return "•••••••• (" + s.length + ")";
  }

  function demoSecretSnippet() {
    var gh = "gh" + "p_" + "DEMOONLYTOKENVALUE000000000000000000";
    var stripe = "sk" + "_test_" + "demoOnlyPlaceholder000000";
    var jwt = "eyJ" + "hbGciOiJub25lIn0." + "eyJzdWIiOiJkZW1vIn0." + "signature";
    var pem = "-----BEGIN " + "PRIVATE KEY-----";
    var pemEnd = "-----END " + "PRIVATE KEY-----";
    return t("sampleSecrets") + "\ngithub_token = \"" + gh + "\"\nstripe_key = \"" + stripe + "\"\nauthorization = \"Bearer " + jwt + "\"\n" + pem + "\nDEMOONLYLOCALSCANPLACEHOLDER\n" + pemEnd;
  }

  function scanSecrets(text) {
    var raw = String(text || "");
    var findings = [];
    var patterns = [
      { key: "secAws", re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
      { key: "secAws", re: /\baws_secret_access_key\s*[:=]\s*['"]?([^\s'"]{16,})/gi },
      { key: "secGh", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g },
      { key: "secGh", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g },
      { key: "secStripe", re: /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{10,}\b/g },
      { key: "secJwt", re: /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g },
      { key: "secPem", re: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/g },
      { key: "secGeneric", re: /\b(?:api[_-]?key|secret|token|password|passwd|pwd)\b\s*[:=]\s*['"]?([^\s'"]{8,})/gi }
    ];
    patterns.forEach(function (pattern) {
      var match;
      var re = new RegExp(pattern.re.source, pattern.re.flags);
      while ((match = re.exec(raw))) {
        findings.push({
          key: pattern.key,
          preview: redact(match[1] || match[0])
        });
        if (findings.length > 50) break;
      }
    });
    var dedup = [];
    var seen = {};
    findings.forEach(function (item) {
      var id = item.key + item.preview;
      if (seen[id]) return;
      seen[id] = true;
      dedup.push(item);
    });
    return {
      findings: dedup,
      steps: dedup.length ? ["secStep1", "secStep2", "secStep3", "secStep4"] : []
    };
  }

  function scorePassword(password) {
    var pw = String(password || "");
    var notes = [];
    var charset = 0;
    if (/[a-z]/.test(pw)) charset += 26;
    if (/[A-Z]/.test(pw)) charset += 26;
    if (/\d/.test(pw)) charset += 10;
    if (/[^A-Za-z0-9]/.test(pw)) charset += 32;
    var entropy = pw.length ? Math.round(pw.length * Math.log2(charset || 1)) : 0;
    var lower = pw.toLowerCase();
    if (pw.length < 12) notes.push("pwShort");
    if (COMMON_PASSWORDS.indexOf(lower) !== -1 || /^(.)\1+$/.test(pw)) notes.push("pwCommon");
    if (charset < 36) notes.push("pwClass");
    if (/(.)\1{2,}/.test(pw) || /0123|1234|abcd|qwer/i.test(pw)) notes.push("pwRepeat");
    var strength = "weak";
    if (notes.indexOf("pwCommon") !== -1 || pw.length < 8) strength = "weak";
    else if (entropy >= 80 && pw.length >= 14) strength = "veryStrong";
    else if (entropy >= 60 && pw.length >= 12) strength = "strong";
    else if (entropy >= 36 && pw.length >= 10) strength = "fair";
    if (!notes.length) notes.push("pwGood");
    return { entropy: entropy, strength: strength, notes: notes, length: pw.length };
  }

  function scoreCard(score, level, extra) {
    return (
      '<div class="score-card"><div class="score-top"><div><div class="hint">' +
      escapeHtml(t("riskScore")) +
      '</div><div class="score-value">' +
      escapeHtml(String(score)) +
      '/100</div></div><span class="badge ' +
      escapeHtml(level) +
      '">' +
      escapeHtml(t(level)) +
      "</span></div><div class=\"meter\" aria-hidden=\"true\"><span style=\"width:" +
      clamp(score, 0, 100) +
      '%"></span></div>' +
      (extra || "") +
      "</div>"
    );
  }

  function renderPhish(result) {
    var html = scoreCard(result.score, result.level);
    html += '<div class="flag-list"><strong>' + escapeHtml(t("flags")) + "</strong>";
    if (!result.flags.length) html += '<p class="empty">' + escapeHtml(t("noFlags")) + "</p>";
    else {
      html += "<ul>" + result.flags.map(function (flag) {
        return '<li class="flag-item"><span class="badge ' + escapeHtml(flag.severity) + '">' + escapeHtml(t(flag.severity)) + "</span> <strong>" + escapeHtml(t(flag.key)) + "</strong> " + escapeHtml(flag.detail) + "</li>";
      }).join("") + "</ul>";
    }
    html += "</div>";
    if (result.urls.length) {
      html += '<div class="extract"><strong>' + escapeHtml(t("extracted")) + "</strong><ul>" + result.urls.map(function (u) {
        return "<li>" + escapeHtml(u) + "</li>";
      }).join("") + "</ul></div>";
    }
    html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map(function (key) {
      return "<li>" + escapeHtml(t(key)) + "</li>";
    }).join("") + "</ol></div>";
    $("phish-results").innerHTML = html;
  }

  function snippetBlock(titleKey, code) {
    return (
      '<div class="snippet"><div class="snippet-head"><strong>' +
      escapeHtml(t(titleKey)) +
      '</strong><button type="button" class="btn" data-copy="' +
      escapeHtml(code) +
      '">' +
      escapeHtml(t("copy")) +
      "</button></div><pre>" +
      escapeHtml(code) +
      "</pre></div>"
    );
  }

  function renderHeaders(result) {
    var html = '<div class="score-card"><div class="score-top"><div><div class="hint">' + escapeHtml(t("grade")) + '</div><div class="score-value">' + escapeHtml(result.grade) + '</div></div><span class="badge ' + (result.score >= 75 ? "low" : result.score >= 50 ? "medium" : "high") + '">' + escapeHtml(String(result.score)) + "/100</span></div></div>";
    html += '<div class="grade-grid">' + result.rows.map(function (row) {
      return '<div class="grade-row"><div><strong>' + escapeHtml(t(row.name)) + "</strong><p>" + escapeHtml(t(row.note)) + (row.value ? " — " + escapeHtml(row.value) : "") + '</p></div><span class="badge ' + escapeHtml(row.status) + '">' + escapeHtml(t(row.status)) + "</span></div>";
    }).join("") + "</div>";
    html += snippetBlock("nginx", result.snippets.nginx);
    html += snippetBlock("apache", result.snippets.apache);
    html += '<p class="hint">' + escapeHtml(t("cloudflareHint")) + "</p>";
    html += snippetBlock("cloudflare", result.snippets.cloudflare);
    $("headers-results").innerHTML = html;
  }

  function renderLogs(result) {
    var html = '<div class="score-card"><div class="score-top"><strong>' + escapeHtml(t("severity")) + '</strong><span class="badge ' + escapeHtml(result.severity) + '">' + escapeHtml(t(result.severity)) + "</span></div></div>";
    html += '<div class="flag-list"><strong>' + escapeHtml(t("flags")) + "</strong>";
    if (!result.flags.length) html += '<p class="empty">' + escapeHtml(t("noFlags")) + "</p>";
    else {
      html += "<ul>" + result.flags.map(function (flag) {
        return '<li class="flag-item"><span class="badge ' + escapeHtml(flag.severity) + '">' + escapeHtml(t(flag.severity)) + "</span> <strong>" + escapeHtml(t(flag.key)) + "</strong> ×" + escapeHtml(String(flag.count || 1)) + (flag.detail ? " — " + escapeHtml(flag.detail) : "") + "</li>";
      }).join("") + "</ul>";
    }
    html += "</div>";
    html += '<div class="extract"><strong>' + escapeHtml(t("uniqueIps")) + "</strong><p>" + escapeHtml(result.ips.join(", ") || "—") + "</p><strong>" + escapeHtml(t("uniquePaths")) + "</strong><p>" + escapeHtml(result.paths.join(", ") || "—") + "</p></div>";
    if (result.hits.length) {
      html += '<div class="extract"><strong>' + escapeHtml(t("matches")) + "</strong><ul>" + result.hits.map(function (hit) {
        return "<li>" + escapeHtml(t(hit.key)) + " · " + escapeHtml(t("lineLabel")) + " " + escapeHtml(String(hit.line)) + ": <span class=\"mono-block\">" + escapeHtml(hit.text) + "</span></li>";
      }).join("") + "</ul></div>";
    }
    html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map(function (key) {
      return "<li>" + escapeHtml(t(key)) + "</li>";
    }).join("") + "</ol></div>";
    $("logs-results").innerHTML = html;
  }

  function renderSecrets(result) {
    var html = '<div class="flag-list"><strong>' + escapeHtml(t("secretsFound")) + "</strong>";
    if (!result.findings.length) html += '<p class="empty">' + escapeHtml(t("noSecrets")) + "</p>";
    else {
      html += "<ul>" + result.findings.map(function (item) {
        return "<li><strong>" + escapeHtml(t(item.key)) + "</strong> " + escapeHtml(item.preview) + " — " + escapeHtml(t("redacted")) + "</li>";
      }).join("") + "</ul>";
    }
    html += "</div>";
    if (result.steps.length) {
      html += '<div class="steps"><strong>' + escapeHtml(t("steps")) + "</strong><ol>" + result.steps.map(function (key) {
        return "<li>" + escapeHtml(t(key)) + "</li>";
      }).join("") + "</ol></div>";
    }
    $("secrets-results").innerHTML = html;
  }

  function renderPassword(result) {
    var html = '<div class="score-card"><div class="score-top"><div><div class="hint">' + escapeHtml(t("strength")) + '</div><div class="score-value">' + escapeHtml(t(result.strength)) + '</div></div><span class="badge ' + (result.strength === "weak" ? "high" : result.strength === "fair" ? "medium" : "low") + '">' + escapeHtml(String(result.entropy)) + " " + escapeHtml(t("bits")) + "</span></div><p>" + escapeHtml(t("entropy")) + ": " + escapeHtml(String(result.entropy)) + " " + escapeHtml(t("bits")) + "</p></div>";
    html += '<div class="steps"><ol>' + result.notes.map(function (key) {
      return "<li>" + escapeHtml(t(key)) + "</li>";
    }).join("") + "</ol></div>";
    $("password-results").innerHTML = html;
  }

  function downloadReport() {
    var lines = [];
    lines.push("# " + t("reportTitle"));
    lines.push("");
    lines.push("- Language: " + state.lang);
    lines.push("- Generated: " + new Date().toISOString());
    lines.push("- Author: Aseel Al-Rusabi, Gouda, Netherlands");
    lines.push("");
    var any = false;
    if (state.chat.length) {
      any = true;
      lines.push("## " + t("reportChat"));
      state.chat.forEach(function (msg) {
        lines.push("- **" + (msg.role === "user" ? t("you") : t("assistant")) + ":** " + msg.text.replace(/\n/g, " "));
      });
      lines.push("");
    }
    if (state.lastPhish) {
      any = true;
      lines.push("## " + t("reportPhish"));
      lines.push("- Score: " + state.lastPhish.score + "/100 (" + state.lastPhish.level + ")");
      state.lastPhish.flags.forEach(function (flag) {
        lines.push("- " + t(flag.key) + (flag.detail ? ": " + flag.detail : ""));
      });
      state.lastPhish.steps.forEach(function (key) {
        lines.push("- " + t(key));
      });
      lines.push("");
    }
    if (state.lastHeaders) {
      any = true;
      lines.push("## " + t("reportHeaders"));
      lines.push("- Grade: " + state.lastHeaders.grade + " (" + state.lastHeaders.score + "/100)");
      state.lastHeaders.rows.forEach(function (row) {
        lines.push("- " + t(row.name) + ": " + row.status);
      });
      lines.push("");
      lines.push("```");
      lines.push(state.lastHeaders.snippets.nginx);
      lines.push("```");
      lines.push("");
    }
    if (state.lastLogs) {
      any = true;
      lines.push("## " + t("reportLogs"));
      lines.push("- Severity: " + state.lastLogs.severity);
      state.lastLogs.flags.forEach(function (flag) {
        lines.push("- " + t(flag.key) + " ×" + (flag.count || 1));
      });
      lines.push("- IPs: " + (state.lastLogs.ips.join(", ") || "—"));
      lines.push("- Paths: " + (state.lastLogs.paths.join(", ") || "—"));
      state.lastLogs.steps.forEach(function (key) {
        lines.push("- " + t(key));
      });
      lines.push("");
    }
    if (state.lastSecrets) {
      any = true;
      lines.push("## " + t("reportSecrets"));
      if (!state.lastSecrets.findings.length) lines.push("- " + t("noSecrets"));
      state.lastSecrets.findings.forEach(function (item) {
        lines.push("- " + t(item.key) + ": " + item.preview);
      });
      lines.push("");
    }
    if (state.lastPassword) {
      any = true;
      lines.push("## " + t("reportPassword"));
      lines.push("- " + t("strength") + ": " + t(state.lastPassword.strength));
      lines.push("- " + t("entropy") + ": " + state.lastPassword.entropy + " " + t("bits"));
      lines.push("");
    }
    if (!any) lines.push(t("reportNone"));
    lines.push("");
    lines.push(t("reportFooter"));
    var blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "cybershield-ai-report.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      var original = btn.textContent;
      btn.textContent = t("copied");
      setTimeout(function () { btn.textContent = original; }, 1200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (err) { /* ignore */ }
    area.remove();
  }

  function bind() {
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lang = btn.getAttribute("data-lang");
        applyI18n();
        saveUi();
      });
    });

    $("tablist").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-tab]");
      if (btn) setTab(btn.getAttribute("data-tab"));
    });
    $("tablist").addEventListener("keydown", function (event) {
      var keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"];
      if (keys.indexOf(event.key) === -1) return;
      event.preventDefault();
      var idx = TABS.indexOf(state.tab);
      var rtl = state.lang === "ar";
      if (event.key === "Home") idx = 0;
      else if (event.key === "End") idx = TABS.length - 1;
      else if (event.key === "ArrowDown" || event.key === (rtl ? "ArrowLeft" : "ArrowRight")) idx = (idx + 1) % TABS.length;
      else idx = (idx - 1 + TABS.length) % TABS.length;
      setTab(TABS[idx]);
      $("tab-" + TABS[idx]).focus();
    });

    $("quick-chips").addEventListener("click", function (event) {
      var chip = event.target.closest("[data-question]");
      if (chip) sendChat(chip.getAttribute("data-question"));
    });

    $("chat-form").addEventListener("submit", function (event) {
      event.preventDefault();
      sendChat($("chat-input").value);
    });
    $("chat-input").addEventListener("keydown", function (event) {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendChat($("chat-input").value);
      }
    });

    $("chat-clear").addEventListener("click", function () {
      state.chat = [];
      renderChat();
      saveUi();
    });

    $("phish-run").addEventListener("click", function () {
      state.phishInput = $("phish-input").value;
      if (!state.phishInput.trim()) {
        state.lastPhish = null;
        state.empty.phish = "needInput";
        $("phish-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
        return;
      }
      state.empty.phish = null;
      state.lastPhish = analyzePhishing(state.phishInput);
      renderPhish(state.lastPhish);
      saveUi();
    });
    $("phish-sample").addEventListener("click", function () {
      $("phish-input").value = t("samplePhish");
    });
    $("phish-clear").addEventListener("click", function () {
      $("phish-input").value = "";
      $("phish-results").innerHTML = "";
      state.phishInput = "";
      state.lastPhish = null;
      state.empty.phish = null;
      saveUi();
    });

    $("headers-run").addEventListener("click", function () {
      state.headersInput = $("headers-input").value;
      if (!state.headersInput.trim()) {
        state.lastHeaders = null;
        state.empty.headers = "needInput";
        $("headers-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
        return;
      }
      state.empty.headers = null;
      state.lastHeaders = analyzeHeaders(state.headersInput);
      renderHeaders(state.lastHeaders);
      saveUi();
    });
    $("headers-sample").addEventListener("click", function () {
      $("headers-input").value = t("sampleHeaders");
    });
    $("headers-clear").addEventListener("click", function () {
      $("headers-input").value = "";
      $("headers-results").innerHTML = "";
      state.headersInput = "";
      state.lastHeaders = null;
      state.empty.headers = null;
      saveUi();
    });

    $("logs-run").addEventListener("click", function () {
      state.logsInput = $("logs-input").value;
      if (!state.logsInput.trim()) {
        state.lastLogs = null;
        state.empty.logs = "needInput";
        $("logs-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
        return;
      }
      state.empty.logs = null;
      state.lastLogs = analyzeLogs(state.logsInput);
      renderLogs(state.lastLogs);
      saveUi();
    });
    $("logs-sample").addEventListener("click", function () {
      $("logs-input").value = t("sampleLogs");
    });
    $("logs-clear").addEventListener("click", function () {
      $("logs-input").value = "";
      $("logs-results").innerHTML = "";
      state.logsInput = "";
      state.lastLogs = null;
      state.empty.logs = null;
      saveUi();
    });

    $("secrets-run").addEventListener("click", function () {
      state.secretsInput = $("secrets-input").value;
      if (!state.secretsInput.trim()) {
        state.lastSecrets = null;
        state.empty.secrets = "needInput";
        $("secrets-results").innerHTML = '<p class="empty">' + escapeHtml(t("needInput")) + "</p>";
        return;
      }
      state.empty.secrets = null;
      state.lastSecrets = scanSecrets(state.secretsInput);
      renderSecrets(state.lastSecrets);
    });
    $("secrets-sample").addEventListener("click", function () {
      $("secrets-input").value = demoSecretSnippet();
    });
    $("secrets-clear").addEventListener("click", function () {
      $("secrets-input").value = "";
      $("secrets-results").innerHTML = "";
      state.secretsInput = "";
      state.lastSecrets = null;
      state.empty.secrets = null;
    });

    $("password-run").addEventListener("click", function () {
      var pw = $("password-input").value;
      if (!pw) {
        state.lastPassword = null;
        state.empty.password = "needPassword";
        $("password-results").innerHTML = '<p class="empty">' + escapeHtml(t("needPassword")) + "</p>";
        return;
      }
      state.empty.password = null;
      state.lastPassword = scorePassword(pw);
      renderPassword(state.lastPassword);
    });
    $("password-toggle").addEventListener("click", function () {
      var input = $("password-input");
      input.type = input.type === "password" ? "text" : "password";
      $("password-toggle").textContent = input.type === "password" ? t("showPassword") : t("hidePassword");
    });

    $("export-btn").addEventListener("click", downloadReport);

    document.body.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-copy]");
      if (btn) copyText(btn.getAttribute("data-copy"), btn);
    });

    $("phish-input").addEventListener("input", function () {
      state.phishInput = $("phish-input").value;
      saveUi();
    });
    $("headers-input").addEventListener("input", function () {
      state.headersInput = $("headers-input").value;
      saveUi();
    });
    $("logs-input").addEventListener("input", function () {
      state.logsInput = $("logs-input").value;
      saveUi();
    });
  }

  function init() {
    loadUi();
    $("phish-input").value = state.phishInput;
    $("headers-input").value = state.headersInput;
    $("logs-input").value = state.logsInput;
    bind();
    applyI18n();
    setTab(state.tab);
  }

  window.CyberShield = {
    analyzePhishing: analyzePhishing,
    analyzeHeaders: analyzeHeaders,
    analyzeLogs: analyzeLogs,
    scanSecrets: scanSecrets,
    scorePassword: scorePassword,
    answerQuestion: answerQuestion,
    isOffensive: isOffensive
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
