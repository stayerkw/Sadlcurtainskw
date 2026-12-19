import type { APIRoute } from 'astro';
import { business, fullAddress, fullAddressEn } from '../data/business';
import { livePages, priceText } from '../lib/content';
// ملخص النشاط لأدوات الذكاء الاصطناعي
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const pages = await livePages();
  return new Response([
    `# ${business.name} (${business.nameEn})`, '', `> ${business.description}`, '',
    `- العنوان: ${fullAddress}`, `- اتصال وواتساب: +965${business.phone}`,
    ...(business.openingHoursText ? [`- ساعات العمل: ${business.openingHoursText}`] : []), '', '## الصفحات',
    ...pages.map((p) => `- [${p.data.title}](${u(`/${p.id}/`)}): ${p.data.lead}${priceText(p) ? ` السعر ${priceText(p)}.` : ''}`),
    '', '## English', `- [Wave curtains in Kuwait](${u('/en/')})`, `- ${fullAddressEn}. Phone and WhatsApp +965${business.phone}.`, '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
