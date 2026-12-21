# CyberShield AI — مجموعة أدوات أمنية دفاعية

<div dir="rtl">

فحوصات أمنية دفاعية مجانية ومفتوحة المصدر تعمل بالكامل على جهازك. بدون
حساب، وبدون رفع أي بيانات، وبدون تتبّع أو ملفات تعريف ارتباط أو مكتبات
خارجية.

- 🌐 **التجربة الحية / تطبيق قابل للتثبيت (PWA):** https://aselhus53-art.github.io/cybershield-ai/
- 📦 **أداة سطر الأوامر:** `npx cybershield-check --help`
- 🌍 واجهة ويب بثلاث لغات: العربية (RTL) والإنجليزية والهولندية.
  التوثيق الكامل: [README.md](README.md) (بالإنجليزية).

## لماذا؟

معظم أدوات فحص الروابط والرسائل المشبوهة تطلب منك لصق بيانات حساسة في
خادم شخص آخر. CyberShield AI يعكس المعادلة: كل التحليل يجري محلياً في
متصفحك أو الطرفية، فلا تغادر رسالة التصيّد أو ملف السجلات أو السر الذي
تفحصه جهازك أبداً. صُمم للأفراد والفرق الصغيرة والطلاب والمنظمات
المجتمعية — بلغتهم.

## تطبيق الويب (يعمل بدون إنترنت)

افتح [التجربة الحية](https://aselhus53-art.github.io/cybershield-ai/)
وثبّت التطبيق من زر «تثبيت التطبيق» (Chrome/Edge/Android) أو من
مشاركة ← «إضافة إلى الشاشة الرئيسية» (iPhone/iPad). بعد أول تحميل يعمل
**بدون إنترنت بالكامل**.

الأدوات: مساعد دفاعي محلي، تحليل تصيّد بدرجة حتمية من 0 إلى 100، فحص
ترويسات الأمان مع مقتطفات إصلاح جاهزة لـ Nginx/Apache/Express، التحقق من
مصادقة البريد (SPF/DKIM/DMARC)، تحليل سجلات بوسوم MITRE ATT&CK، كشف
الأسرار المسرّبة، أدوات كلمات المرور، مولّد بصمات Hash، قائمة تحصين
تفاعلية، خطط استجابة للحوادث، مدقّق ومولّد security.txt ‏(RFC 9116)،
وتصدير JSON/Markdown.

## أداة سطر الأوامر: `cybershield-check`

بدون أي تبعيات خارجية، وتعمل على Node.js ‏18 أو أحدث. كل أمر يدعم
`--json` وأكواد خروج مناسبة لـ CI ‏(`0` سليم، `1` توجد ملاحظات،
`2` خطأ استخدام).

</div>

```bash
npx cybershield-check headers https://example.org
npx cybershield-check phishing "عاجل: تحقق من حسابك عبر http://example.top/login"
npx cybershield-check secrets ./src
npx cybershield-check securitytxt https://example.org
npx cybershield-check password --generate --length 24
npx cybershield-check email --file headers.txt
npx cybershield-check logs --file auth.log
```

<div dir="rtl">

## الخصوصية

تصميم «المحلي أولاً»: الطلبات الشبكية الوحيدة هي التي تطلبها صراحة
(`headers <url>` و`securitytxt <url>`). الأسرار المكتشفة تظهر مقنّعة،
وكلمات المرور المفحوصة لا تظهر أبداً. الدرجات تشرح *لماذا* عُلّم على
الشيء وكيف تصلحه؛ والدرجة المنخفضة إرشاد لا ضمان. للاستخدام الدفاعي فقط.

## التطوير

</div>

```bash
git clone https://github.com/aselhus53-art/cybershield-ai.git
cd cybershield-ai
npm test
python3 -m http.server 8000   # PWA at http://localhost:8000
```

<div dir="rtl">

راجع [CONTRIBUTING.md](CONTRIBUTING.md) و[SECURITY.md](SECURITY.md)
و[CHANGELOG.md](CHANGELOG.md).

## ما يعمل محلياً مقابل الإدخال اليدوي، والمتطلبات والحدود

تطبيق الويب **لا يجري أي طلبات شبكية أبداً** (`connect-src 'none'` في
CSP). كل الفحوص — المساعد، التصيّد، الترويسات/ترويسات البريد/السجلات
الملصقة، الأسرار، كلمة المرور، التجزئة، التحقق من security.txt — تعمل
محلياً 100%. فحوص البريد (SPF/DKIM/DMARC) تحلّل
`Authentication-Results` الملصقة ولا تجري **أي استعلامات DNS حية**. وحدها
أداة CLI تجلب شيئاً إذا مرّرت رابطاً صراحة (`headers <url>`،
`securitytxt <url>`)، وحينها ذلك الرابط فقط.

المتطلبات: CLI يحتاج Node.js ‏18+ وبدون أي تبعيات؛ تطبيق الويب يعمل دون
إنترنت بالكامل بعد أول تحميل وقابل للتثبيت عبر «الإضافة إلى الشاشة
الرئيسية». الدرجات قواعد حتمية مفسّرة — ليست ضماناً؛ الإيجابيات
والسلبيات الكاذبة ممكنة، فتحقق عبر القنوات الرسمية. ورغم اسم «AI» لا
يحتوي CyberShield AI على **أي نموذج تعلم آلي أو ذكاء اصطناعي توليدي**:
المساعد قاعدة معرفة محلية قائمة على قواعد. للإبلاغ عن الثغرات راجع
[SECURITY.md](SECURITY.md). الجدول الكامل والأمثلة في
[README الإنجليزية](README.md).

## الترخيص

[MIT](LICENSE) © 2026 Aseel Al-Rusabi (Gouda, Netherlands).

</div>
