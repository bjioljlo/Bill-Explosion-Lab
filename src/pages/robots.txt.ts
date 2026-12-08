import type { APIRoute } from 'astro';
import { url } from '../utils';

// 注意：GitHub Pages 專案網站位於子路徑，搜尋引擎只會讀網域根目錄的 robots.txt。
// 這份檔案主要是給之後改用 bjioljlo.github.io 根網域時使用，sitemap 仍會透過 <link rel="sitemap"> 被找到。
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(url('/sitemap-index.xml'), site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
