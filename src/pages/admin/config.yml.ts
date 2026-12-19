import type { APIRoute } from 'astro';
import { business } from '../../data/business';
/**
 * إعداد لوحة التحكم (Sveltia CMS). اسم المستودع ورابط الموقع يُكتبان تلقائيًا عند النشر من GitHub،
 * فلا حاجة لتعديل أي ملف. أسماء الحقول (name) مطابقة لـ src/content.config.ts فلا تُغيَّر.
 */
const repo = process.env.GITHUB_REPOSITORY ?? 'owner/owner.github.io';
const branch = process.env.GITHUB_REF_NAME ?? 'main';

const pageFields = `
      - {label: "الاسم في القوائم", name: "title", widget: "string"}
      - {label: "العنوان الرئيسي", name: "h1", widget: "string"}
      - {label: "المقدمة", name: "lead", widget: "text", required: false}
      - {label: "📷 صورة حقيقية (تحل محل الرسم)", name: "image", widget: "image", required: false, choose_url: false}
      - {label: "وصف الصورة", name: "imageAlt", widget: "string", required: false}
      - {label: "المحتوى", name: "body", widget: "markdown", required: false}
      - {label: "أسئلة شائعة", name: "faqs", widget: "list", required: false, fields: [{label: "السؤال", name: "question", widget: "string"}, {label: "الجواب", name: "answer", widget: "text"}]}
      - {label: "سطر القائمة", name: "line", widget: "string", required: false}
      - {label: "النور", name: "light", widget: "string", required: false}
      - {label: "الأنسب لـ", name: "bestFor", widget: "string", required: false}
      - {label: "انتبه", name: "mind", widget: "string", required: false}
      - {label: "التنظيف", name: "care", widget: "string", required: false}
      - {label: "🔎 عنوان جوجل", name: "seoTitle", widget: "string", required: false}
      - {label: "🔎 وصف جوجل", name: "description", widget: "text", required: false}
      - {label: "🔎 الكلمة المستهدفة", name: "focusKeyword", widget: "string", required: false}
      - {label: "صفحات مرتبطة", name: "related", widget: "list", required: false}
      - {label: "الرسم", name: "art", widget: "hidden"}
      - {label: "الترتيب", name: "order", widget: "number", value_type: "int", default: 0}
      - {label: "إخفاء الصفحة", name: "draft", widget: "boolean", default: false, required: false}`;

const pages = (name: string, label: string, icon: string, kind: string) => `
  - name: "${name}"
    label: "${label}"
    icon: "${icon}"
    folder: "src/content/pages"
    filter: {field: kind, value: ${kind}}
    create: false
    delete: false
    identifier_field: title
    media_folder: "images"
    public_folder: "./images"
    fields:
      - {name: "kind", widget: "hidden", default: "${kind}"}${pageFields}
`;

export const GET: APIRoute = ({ site }) => new Response(`backend:
  name: github
  repo: ${repo}
  branch: ${branch}
app_title: "لوحة ${business.name}"
logo_url: /favicon.svg
site_url: ${site!.origin}
display_url: ${site!.origin}
output: {omit_empty_optional_fields: true}
editor: {preview: false}
media_folder: "public/uploads"
public_folder: "/uploads"
# الصور تُضغط في المتصفح قبل الرفع، وتُنشأ منها أحجام الجوال تلقائيًا
media_libraries:
  default: {config: {transformations: {raster_image: {format: webp, quality: 85, width: 2000, height: 2000}}}}
  stock_assets: {providers: []}
collections:
  - name: "works"
    label: "أعمالنا"
    label_singular: "عمل"
    icon: "photo_library"
    description: "أضف صور ستائر ويفي فصّلتموها. صفحة «أعمالنا» تظهر في الموقع بعد أول عمل."
    folder: "src/content/works"
    create: true
    slug: "wave-{{uuid_short}}"
    preview_path: "/aamalna/{{slug}}/"
    identifier_field: title
    media_folder: "images"
    public_folder: "./images"
    fields:
      - {label: "📷 الصور (حتى 8)", name: "images", widget: "image", multiple: true, max: 8, choose_url: false}
      - {label: "الاسم", name: "title", widget: "string", hint: "مثل: ستارة ويفي كتان بيج لصالة"}
      - {label: "القماش", name: "type", widget: "select", required: false, options: [{label: "كتان", value: "wave-kattan"}, {label: "شيفون", value: "wave-sheer"}, {label: "بلاك اوت", value: "wave-blackout"}, {label: "خطين", value: "wave-khatain"}]}
      - {label: "المكان", name: "room", widget: "string", required: false, hint: "مثل: صالة، غرفة نوم"}
      - {label: "المنطقة", name: "area", widget: "string", required: false, hint: "مثل: الجهراء"}
      - {label: "الوصف", name: "description", widget: "text", required: false}
      - {label: "🔎 وصف الصورة", name: "imageAlt", widget: "string", required: false}
      - {label: "🔎 عنوان جوجل", name: "seoTitle", widget: "string", required: false}
      - {label: "📅 تاريخ النشر (فارغ = فورًا)", name: "publishDate", widget: "datetime", date_format: "YYYY-MM-DD", time_format: false, format: "YYYY-MM-DD", picker_utc: true, required: false}
      - {label: "مسودة", name: "draft", widget: "boolean", default: false, required: false}
${pages('fabrics', 'الأقمشة', 'curtains', 'type')}${pages('services', 'التفصيل والتركيب', 'construction', 'service')}${pages('rooms', 'الغرف', 'bed', 'room')}${pages('guides', 'الأدلة', 'menu_book', 'guide')}
  - name: "settings"
    label: "بيانات المحل"
    icon: "storefront"
    files:
      - name: "shop"
        label: "بيانات المحل"
        file: "src/data/settings.json"
        fields:
          - {label: "رقم الاتصال والواتساب", name: "phone", widget: "string", pattern: ['^[0-9]{8}$', "8 أرقام"]}
          - {label: "سعر المتر الطولي: خط واحد (د.ك)", name: "priceSingle", widget: "number", value_type: "float", min: 0, step: 0.5}
          - {label: "سعر المتر الطولي: خطين (د.ك)", name: "priceDouble", widget: "number", value_type: "float", min: 0, step: 0.5}
          - {label: "تركيب الستارة الواحدة (د.ك)", name: "installFee", widget: "number", value_type: "float", min: 0, step: 0.5}
          - {label: "التركيب مجاني من كم ستارة", name: "installFreeFrom", widget: "number", value_type: "int", min: 1}
          - {label: "رقم المحل أو الطابق في مجمع كتارا", name: "unit", widget: "string", required: false}
          - {label: "ساعات العمل كما تظهر للزائر", name: "openingHoursText", widget: "string", required: false, hint: "مثل: يوميًا من 9 صباحًا إلى 9 مساءً"}
          - {label: "ساعات العمل لجوجل", name: "openingHours", widget: "list", required: false, hint: "مثل: Sa-Fr 09:00-21:00"}
          - {label: "رابط الخريطة", name: "mapUrl", widget: "string", required: false}
          - {label: "رابط إنستغرام", name: "instagram", widget: "string", required: false}
          - {label: "رابط تيك توك", name: "tiktok", widget: "string", required: false}
`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
