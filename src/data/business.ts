/**
 * بيانات النشاط في مكان واحد: كل الصفحات وبيانات جوجل وروابط واتساب تقرأ من هنا.
 * القيم الفارغة في settings.json معلومات لم تُحدَّد بعد، ولا يظهر مكانها في الموقع حتى تُعبّأ.
 */
import raw from './settings.json';

// اللوحة تحذف الحقل الفارغ عند الحفظ، فنضمن وجود كل الحقول
const settings = { phone: '99326300', unit: '', openingHoursText: '', openingHours: [] as string[], mapUrl: '', instagram: '', tiktok: '', priceSingle: 12, priceDouble: 19, installFee: 5, installFreeFrom: 5, ...(raw as Record<string, unknown>) };

const phone = settings.phone.replace(/\D/g, '').slice(-8);

export const business = {
  name: 'سدل للستائر',
  nameEn: 'Sadl Curtains',
  description: 'سدل للستائر متخصصة في ستائر الويفي في الكويت: كتان وشيفون وبلاك اوت، خط واحد أو خطين، تفصيل على مقاس النافذة وتركيب. مجمع كتارا، الضجيج.',
  descriptionEn: 'Sadl Curtains specialises in made-to-measure wave curtains in Kuwait: linen, sheer and blackout, single or double track, with installation. Katara Complex, Al Dajeej.',
  phone,
  tel: `tel:+965${phone}`,
  whatsapp: `965${phone}`,
  street: 'مجمع كتارا',
  locality: 'الضجيج',
  country: 'الكويت',
  unit: settings.unit.trim(),
  mapUrl: settings.mapUrl.trim() || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('مجمع كتارا الضجيج الكويت'),
  openingHoursText: settings.openingHoursText.trim(),
  openingHours: (settings.openingHours as string[]).filter(Boolean),
  sameAs: [settings.instagram, settings.tiktok].filter((u) => u && u.trim()),
  instagram: settings.instagram.trim(),
};
export const fullAddress = [business.unit, business.street, business.locality, business.country].filter(Boolean).join('، ');
export const fullAddressEn = 'Katara Complex, Al Dajeej, Kuwait';

const wa = (m: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(m)}`;
export const waGeneral = () => wa(`مرحباً ${business.name}، أريد الاستفسار عن ستائر الويفي.`);
export const waAbout = (what: string) => wa(`مرحباً ${business.name}، أريد الاستفسار عن ${what}.`);
export const waEn = (what = 'wave curtains') => wa(`Hello ${business.nameEn}, I have a question about ${what}.`);

/** الأسعار بالدينار للمتر الطولي، شاملة القماش والسكة والتفصيل. تُعدَّل من «بيانات المحل» في اللوحة */
export const prices = { single: settings.priceSingle, double: settings.priceDouble, install: settings.installFee, freeFrom: settings.installFreeFrom };
