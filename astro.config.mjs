// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// الدومين الرسمي: منه canonical وsitemap وبيانات جوجل
const SITE = 'https://sadlcurtainskw.com';
if (process.env.BASE_PATH && process.env.BASE_PATH !== '/') {
  throw new Error('اربط الدومين sadlcurtainskw.com بالمستودع قبل النشر. راجع README.');
}

// «أعمالنا» خارج sitemap حتى يُنشر أول عمل فيه صورة
const dir = fileURLToPath(new URL('./src/content/works/', import.meta.url));
const hasWorks = existsSync(dir) && readdirSync(dir).some((f) => f.endsWith('.md') && !/^draft:\s*true\s*$/m.test(readFileSync(dir + f, 'utf8')));

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (p) => !p.includes('/admin/') && !p.includes('/404') && (hasWorks || !p.endsWith('/aamalna/')) })],
  vite: { plugins: [tailwindcss()] },
});
