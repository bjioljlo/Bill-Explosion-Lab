export const SITE_TITLE = 'Bill Explosion Lab';
export const SITE_DESCRIPTION = 'Bill 的作品集與文章。';
export const AUTHOR = 'Bill';
export const GITHUB_URL = 'https://github.com/bjioljlo';
/** 預設分享預覽圖（1200×630），位於 public/og-default.jpg */
export const DEFAULT_OG_IMAGE = '/og-default.jpg';

/**
 * Google Analytics 4 評估 ID，格式像 G-XXXXXXXXXX（GA4 → 管理 → 資料串流 → 網頁）。
 * 留空就不載入追蹤程式；只在正式建置時啟用，本機開發不會計入流量。
 */
export const GA4_MEASUREMENT_ID = 'G-GX04DEXQE2';

/**
 * Giscus 留言設定（留言存在 GitHub Discussions）。
 * categoryId 從 https://giscus.app/zh-TW 取得；留空就不顯示留言區。
 */
export const GISCUS = {
  repo: 'bjioljlo/Bill-Explosion-Lab',
  repoId: 'R_kgDOWLQBhA',
  category: 'Announcements',
  categoryId: 'DIC_kwDOWLQBhM4DM-3z',
};

/** 正式站的 base 路徑（GitHub Pages）。PR 預覽時網站在根目錄，但 canonical 等網址仍指向正式站。 */
export const PROD_BASE = '/Bill-Explosion-Lab';
