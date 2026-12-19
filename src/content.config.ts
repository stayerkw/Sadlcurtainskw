import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// لوحة التحكم قد تحفظ الحقل الاختياري الفارغ كنص فارغ: نعامله كأنه غير موجود فلا يفشل النشر
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const optStr = () => z.preprocess(blank, z.string().optional());
const opt = <T extends z.ZodTypeAny>(t: T) => z.preprocess(blank, t.optional());
const toList = (v: unknown) => (Array.isArray(v) ? v : v ? [v] : []).filter((x) => x !== '' && x != null);

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      kind: z.enum(['type', 'service', 'room', 'guide']),
      title: z.string(), // الاسم القصير في القوائم
      h1: z.string(),
      seoTitle: optStr(),
      description: z.preprocess(blank, z.string().default('')),
      focusKeyword: optStr(),
      lead: z.preprocess(blank, z.string().default('')), // أول فقرة: الجواب المباشر
      line: z.preprocess(blank, z.string().default('')), // سطر واحد في القوائم
      art: optStr(), // الرسم المستخدم ما دامت لا توجد صورة
      image: opt(image()), // صورة حقيقية تحل محل الرسم
      imageAlt: optStr(),
      light: optStr(),
      bestFor: optStr(),
      mind: optStr(), // ما يجب الانتباه له
      care: optStr(),
      related: z.preprocess(toList, z.array(z.string()).default([])),
      faqs: z.preprocess((v) => v ?? [], z.array(z.object({ question: z.string(), answer: z.string() }))),
      order: z.number().default(0),
      draft: z.boolean().default(false),
    }),
});

// أعمال منفّذة: صور حقيقية فقط. صفحة «أعمالنا» تظهر في القائمة وفي جوجل تلقائيًا بعد أول عمل
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      images: z.preprocess(toList, z.array(image()).default([])),
      imageAlt: optStr(),
      type: optStr(), // اسم ملف النوع في src/content/pages
      room: optStr(),
      area: optStr(),
      description: z.preprocess(blank, z.string().default('')),
      seoTitle: optStr(),
      draft: z.boolean().default(false),
      publishDate: opt(z.coerce.date()), // فارغ = فورًا، تاريخ قادم = يظهر صباح ذلك اليوم
      date: opt(z.coerce.date()),
    }),
});

export const collections = { pages, works };
