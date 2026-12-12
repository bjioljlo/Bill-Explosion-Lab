# Bill Explosion Lab

Bill 的作品集兼部落格，用 [Astro](https://astro.build) 建置，透過 GitHub Actions 部署到 GitHub Pages，建置在自己電腦上的 self-hosted runner 執行。

網址：https://bjioljlo.github.io/Bill-Explosion-Lab/

## 本機開發

需要 Node.js 22 以上。

```bash
npm install
npm run dev      # http://localhost:4321/Bill-Explosion-Lab/
npm run build    # 輸出到 dist/
```

## 寫文章

在 `src/content/blog/` 新增 `.md` 檔：

```markdown
---
title: '文章標題'
description: '一句話摘要'
pubDate: 2026-12-08
tags: ['標籤']
draft: false   # true 時不會發布
image: '/og/my-post.jpg'   # 選填：分享預覽圖（放在 public/og/），不填就用預設圖
imageAlt: '圖片說明'        # 選填
---

內文用 Markdown 寫。
```

## 新增作品

在 `src/content/projects/` 新增 `.md` 檔：

```markdown
---
title: '作品名稱'
summary: '一句話介紹'
date: 2026-12-08
tech: ['Unity', 'C#']
repo: 'https://github.com/...'   # 選填
demo: 'https://...'              # 選填
featured: true                   # 顯示在首頁精選
image: '/og/my-project.jpg'      # 選填：分享預覽圖
---
```

## 網站結構

| 路徑 | 內容 |
| --- | --- |
| `/` | 首頁：自我介紹、精選作品、最新文章 |
| `/projects/` | 作品集 |
| `/blog/` | 文章列表，可用標籤篩選 |
| `/blog/?tag=<標籤>` | 直接開啟某個標籤的篩選結果（可分享） |
| `/about/` | 關於我 |
| `/rss.xml` | RSS 訂閱 |

## SEO 與分享預覽

- 每頁自動產生 title、description、canonical、Open Graph、Twitter Card 與 JSON-LD 結構化資料（`src/components/SEO.astro`）。
- 預設分享圖是 `public/og-default.jpg`（1200×630），原始檔在 `scripts/og-default.html`。
- 文章或作品在開頭加上 `image` 就能換成自己的分享圖，建議尺寸 1200×630。
- `sitemap-index.xml` 與 `robots.txt` 會在建置時自動產生。

## 網站分析

使用 Google Analytics 4。在 `src/consts.ts` 的 `GA4_MEASUREMENT_ID` 填入評估 ID（G- 開頭）就會啟用，留空則不載入。只在正式建置時啟用，本機開發不會計入流量。

## 留言

文章頁和作品頁底部有 [Giscus](https://giscus.app/zh-TW) 留言區，留言存在本儲存庫的 GitHub Discussions（Announcements 分類），訪客用 GitHub 帳號登入即可留言。設定在 `src/consts.ts` 的 `GISCUS`，`categoryId` 留空就不顯示。留言區配色是 `public/giscus-cyberpunk.css`。

## PR 預覽

每個 PR 會由 Cloudflare Workers Builds 自動建置一個預覽網址（在 PR 的檢查項目或 Cloudflare 後台的 Previews 可以找到連結），合併前可以先實際看效果。設定檔是 `wrangler.jsonc`。

- 在 Cloudflare 建置時有環境變數 `WORKERS_CI=1`，網站放在根目錄（`base: '/'`）
- 預覽站不載入 GA4、不顯示留言區；canonical、分享圖、RSS 仍指向正式站
- 本機模擬預覽：`WORKERS_CI=1 npm run build && WORKERS_CI=1 npm run preview`

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並發布。建置跑在自己電腦上的 **self-hosted runner**（`runs-on: self-hosted`），不用 GitHub 的雲端機器。
儲存庫 **Settings → Pages → Source** 維持 **GitHub Actions**。

### 安裝 runner（只要做一次）

1. 到儲存庫 **Settings → Actions → Runners → New self-hosted runner**，選你的作業系統（Windows / macOS / Linux）。
2. 照頁面上的 **Download** 指令下載並解壓縮 runner（建議放在 `C:\actions-runner` 或 `~/actions-runner`）。
3. 照頁面上的 **Configure** 指令執行 `config.cmd`（Windows）或 `./config.sh`（macOS/Linux），指令裡已帶好一次性的 token。問題都按 Enter 用預設值即可。
4. 設成常駐服務，開機就自動上線：
   - Windows：在 config 時問「run as service?」回答 **Y**（需用系統管理員身分開 PowerShell）
   - macOS：`./svc.sh install && ./svc.sh start`
   - Linux：`sudo ./svc.sh install && sudo ./svc.sh start`
5. 回到 **Settings → Actions → Runners**，看到 runner 狀態是綠色 **Idle** 就完成。

### 注意

- **不需要 Docker**。runner 直接在電腦上執行，workflow 會自動下載對應版本的 Node.js。
- 電腦需要裝 **Git**；Windows 另外需要讓 `bash` 在 PATH 裡（安裝 Git for Windows 後，把 `C:\Program Files\Git\bin` 加到系統 PATH，再重開 runner 服務）。
- 電腦關機或 runner 離線時，部署會排隊等待，上線後自動接著跑（排超過 24 小時會取消，到 Actions 頁按 Re-run 即可）。
- 想手動重新部署：Actions → Deploy to GitHub Pages → **Run workflow**。
