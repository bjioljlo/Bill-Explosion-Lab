// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 網址：https://bjioljlo.github.io/Bill-Explosion-Lab/
// 若之後把儲存庫改名為 bjioljlo.github.io，把 base 改成 '/' 即可。
export default defineConfig({
  site: 'https://bjioljlo.github.io',
  base: '/Bill-Explosion-Lab',
  integrations: [sitemap()],
});
