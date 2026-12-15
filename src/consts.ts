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

/**
 * 作品試用報名表（Google 表單）。
 * url：表單的公開網址（https://docs.google.com/forms/d/e/…/viewform）。
 * projectEntry：表單裡「想試用哪個作品」題目的 entry 編號（例如 entry.123456789），
 *   會自動帶入作品名稱；取得方式：表單 → ⋮ → 取得預先填入的連結。留空就不預填。
 * url 留空時，「我想試用」按鈕會改成捲到下方留言區報名。
 */
export const TRIAL_FORM = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSeuz_hYTnfZhTAAtwjFrgI89tpv4GQvSfXf3mClQU2oUb-O1A/viewform',
  projectEntry: 'entry.1676850151',
};
