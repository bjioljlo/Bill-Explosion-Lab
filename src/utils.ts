import { PROD_BASE } from './consts';

/** 產生含 base 路徑的站內連結，例如 url('/blog/') → /Bill-Explosion-Lab/blog/ */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** 把站內路徑轉成「正式站」的完整網址，例如 prodURL('/blog/', site) → https://bjioljlo.github.io/Bill-Explosion-Lab/blog/ */
export function prodURL(path: string, site: URL | undefined): string {
  return new URL(`${PROD_BASE}${path.startsWith('/') ? path : `/${path}`}`, site).href;
}

/** 去掉目前環境的 base，得到站內路徑，例如 /Bill-Explosion-Lab/blog/ → /blog/ */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
}
