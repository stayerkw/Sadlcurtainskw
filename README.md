# سدل للستائر

موقع متخصص بستائر الويفي: Astro ثابت، ولوحة تحكم عربية (Sveltia CMS)، والاستضافة مجانية على Cloudflare Workers. GitHub يحفظ الملفات ويبني الموقع ثم يرفعه إلى Cloudflare مع كل تعديل، وكل صباح للأعمال المجدولة.

## التشغيل لأول مرة (مرحلة التجربة)

1. **مفتاح النشر:** في Cloudflare افتح My Profile ثم API Tokens ثم Create Token، واختر قالب **Edit Cloudflare Workers**، وحدد حسابك، ثم Create Token. انسخ المفتاح، ولا ترسله في أي محادثة.
2. **رقم الحساب:** من صفحة Workers & Pages انسخ Account ID.
3. **في GitHub:** Settings ثم Secrets and variables ثم Actions ثم New repository secret، وأضف سرّين: `CLOUDFLARE_API_TOKEN` بالمفتاح، و`CLOUDFLARE_ACCOUNT_ID` برقم الحساب.
4. من تبويب Actions شغّل «نشر الموقع». يظهر على `sadl-curtains.<اسم حسابك>.workers.dev`، وجوجل ممنوع من فهرسته.

## عند شراء الدومين

احجز `sadlcurtainskw.com` من Cloudflare، ثم عدّل `wrangler.jsonc` و`public/_headers` كما تشرح التعليقات داخلهما.

## لوحة التحكم

`sadlcurtainskw.com/admin/` والدخول برمز GitHub، والتعديلات تُحفظ في المستودع ثم تُنشر تلقائياً.

- **أعمالنا:** أضف صور الستائر. صفحة «أعمالنا» لا تظهر في القائمة ولا في جوجل حتى أول عمل.
- **الأقمشة:** صورة حقيقية تحل محل الرسم، والنصوص.
- **بيانات المحل:** الأسعار، ورقم المحل، وساعات العمل، والخريطة، وإنستغرام. الحقل الفارغ لا يظهر.

## الهوية

`brand/logo` الشعار بصيغة SVG وPNG، و`brand/icons` أيقونات الموقع. الألوان: الأخضر `#2c4a47`، والنحاسي `#b08d52`، والخلفية `#eef2f0`.

## للمطور

`npm ci` ثم `npm run dev`. وللفحص: `npm run build && npm run check:mobile`. بيانات النشاط في `src/data/`، والنصوص في `src/content/pages/`.
