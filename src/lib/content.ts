import { getCollection, type CollectionEntry } from 'astro:content';
import { prices } from '../data/business';

export type Page = CollectionEntry<'pages'>;
export type Work = CollectionEntry<'works'>;

export const livePages = async (kind?: Page['data']['kind']) =>
  (await getCollection('pages'))
    .filter((p) => !p.data.draft && (!kind || p.data.kind === kind))
    .sort((a, b) => a.data.order - b.data.order);

// يوم الكويت الحالي: الأعمال المجدولة تظهر مع البناء اليومي
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kuwait' }).format(new Date());

export const liveWorks = async () =>
  (await getCollection('works'))
    .filter((w) => !w.data.draft && w.data.images.length > 0 && (!w.data.publishDate || w.data.publishDate.toISOString().slice(0, 10) <= today()))
    .sort((a, b) => (b.data.publishDate ?? b.data.date ?? new Date(0)).getTime() - (a.data.publishDate ?? a.data.date ?? new Date(0)).getTime());

/** سعر المتر الطولي لصفحات الأقمشة فقط */
export const priceOf = (p: Page) => (p.data.kind !== 'type' ? undefined : p.id === 'wave-khatain' ? prices.double : prices.single);
export const priceText = (p: Page) => { const v = priceOf(p); return v ? `${v} د.ك للمتر الطولي` : undefined; };
