// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式網址：https://bjioljlo.github.io/Bill-Explosion-Lab/
// PR 預覽：在 Cloudflare 建置時（Workers Builds 會帶 WORKERS_CI=1，Pages 會帶 CF_PAGES=1），
// 網站放在網域根目錄，所以 base 改成 '/'。
// site 維持正式網址，讓 canonical 與分享圖都指向正式站，預覽站不會跟正式站搶搜尋排名。
const isPreview = process.env.WORKERS_CI === '1' || process.env.CF_PAGES === '1';

export default defineConfig({
  site: 'https://bjioljlo.github.io',
  base: isPreview ? '/' : '/Bill-Explosion-Lab',
  integrations: [sitemap()],
  vite: {
    define: {
      // 預覽建置時為 true，用來關閉分析等只該在正式站執行的功能
      'import.meta.env.IS_PREVIEW': JSON.stringify(isPreview),
    },
  },
});
