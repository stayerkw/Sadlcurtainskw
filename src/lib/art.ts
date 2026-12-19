/**
 * رسوم الستائر: SVG خفيف داخل الصفحة (بلا ملفات صور تُحمَّل)، وتُستبدل تلقائيًا بالصورة الحقيقية حين تُضاف من اللوحة.
 * مساحة الرسم 200×250: نافذة خلفية ثم الستارة حسب النوع.
 */
let uid = 0;
const rng = (n: number) => Array.from({ length: n }, (_, i) => i);
const FR = '#f9fbfa', ED = '#c3cfca';

const win = (id: string, x = 34, y = 34, w = 132, h = 168) =>
  `<rect width="200" height="250" fill="#e3eae7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${FR}" stroke="${ED}" stroke-width="1.5"/>` +
  `<rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" fill="url(#s${id})"/><path d="M${x + w / 2} ${y + 7}V${y + h - 7}" stroke="${FR}" stroke-width="6"/>`;
const sky = (id: string) => `<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d3dc"/><stop offset=".7" stop-color="#e9efe9"/><stop offset="1" stop-color="#f0e4cf"/></linearGradient>`;
const fold = (id: string, a: string, b: string, c: string) =>
  `<linearGradient id="f${id}"><stop offset="0" stop-color="${a}"/><stop offset=".35" stop-color="${b}"/><stop offset=".8" stop-color="${c}"/><stop offset="1" stop-color="${a}"/></linearGradient>`;

/** طيات متجاورة بأطراف مستديرة */
export const folds = (fill: string, x: number, y: number, w: number, h: number, n: number, o = 1) =>
  `<g fill="${fill}" opacity="${o}">` + rng(n).map((i) => { const fw = w / n, l = +(x + i * fw).toFixed(1), r = +(fw / 2).toFixed(1), k = +(fw + .4).toFixed(1); return `<path d="M${l} ${y}h${k}v${h - r}a${(k / 2).toFixed(1)} ${(r * .6).toFixed(1)} 0 0 1-${k} 0z"/>`; }).join('') + '</g>';

const bar = (y = 20) => `<rect y="${y}" width="200" height="5" fill="#b08d52"/>`;

const draw: Record<string, (id: string) => [string, string]> = {
  wave: (id) => [fold(id, '#9fb3ab', '#dfe8e3', '#b7c8c1'), win(id) + folds(`url(#f${id})`, 14, 25, 66, 205, 6) + folds(`url(#f${id})`, 134, 25, 52, 205, 5) + bar()],
  sheer: (id) => [fold(id, '#ffffff', '#f2f6f5', '#dfe8e6'), win(id) + folds(`url(#f${id})`, 14, 25, 172, 205, 15, .66) + bar()],
  blackout: (id) => [fold(id, '#1d3432', '#3d625d', '#284441'), `<rect width="200" height="250" fill="#e3eae7"/>` + folds(`url(#f${id})`, 12, 25, 176, 208, 13) + bar()],
  double: (id) => [fold(id, '#9fb3ab', '#dfe8e3', '#b7c8c1') + `<linearGradient id="g${id}"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f2f6f5"/><stop offset="1" stop-color="#dfe8e6"/></linearGradient>`, win(id) + folds(`url(#g${id})`, 30, 25, 140, 200, 12, .72) + folds(`url(#f${id})`, 10, 30, 44, 206, 4) + folds(`url(#f${id})`, 146, 30, 44, 206, 4) + bar(18) + bar(27)],
};

export const artSvg = (type: string, label?: string) => {
  const id = `a${uid++}`;
  const [defs, body] = (draw[type] ?? draw.wave)(id);
  const svg = `<svg class="pic" viewBox="0 0 200 250" preserveAspectRatio="xMidYMin slice" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><defs>${sky(id)}${defs}</defs>${body}</svg>`;
  return svg.replace(/(\d\.\d)00/g, '$1');
};
/** أي رسم يمثل الصفحة حين لا يكون لها نوع ستارة محدد */
export const artFor = (a?: string) => (a && a in draw ? a : 'wave');
