# Bill Explosion Lab

Bill 的作品集兼部落格，用 [Astro](https://astro.build) 建置，透過 GitHub Actions 部署到 GitHub Pages，建置在自己電腦上、Docker 容器裡的 self-hosted runner 執行。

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

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並發布。建置跑在自己電腦上的 **self-hosted runner**，而且 runner 裝在 **Docker 容器**裡，和電腦本身隔開（設定在 `runner/`）。
workflow 用 `runs-on: [self-hosted, docker]`，只會交給這台 Docker runner 執行。儲存庫 **Settings → Pages → Source** 維持 **GitHub Actions**。

### 第一次設定（只要做一次）

1. **安裝 Docker Desktop**：<https://www.docker.com/products/docker-desktop/>
   - Windows：安裝時勾選使用 **WSL 2**（依提示重開機）。
   - Mac：依晶片下載 Apple Silicon 或 Intel 版本，兩種都支援。
   - 打開 Docker Desktop → Settings → General，勾選 **Start Docker Desktop when you sign in**，開機後 runner 才會自動上線。
2. **建立 token**：GitHub 右上角頭像 → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token
   - Repository access：**Only select repositories** → 選 `Bill-Explosion-Lab`
   - Permissions → Repository permissions → **Administration：Read and write**（用來註冊 runner）
   - 到期日自己決定，過期後要換新 token（見下方）。
3. **填設定檔**：把 `runner/.env.example` 複製成 `runner/.env`，在 `GITHUB_PAT=` 後面貼上 token。`.env` 已被 `.gitignore` 排除，不會被推上 GitHub。
4. **啟動**：在專案資料夾開終端機（Windows 用 PowerShell，Mac 用「終端機」），執行：
   ```bash
   cd runner
   docker compose up -d --build
   ```
5. **確認**：到儲存庫 **Settings → Actions → Runners**，看到 `bill-docker-runner` 狀態是綠色 **Idle** 就完成。

### 平常怎麼用

不用做任何事。合併進 `main` 會自動部署；想手動重跑：Actions → Deploy to GitHub Pages → **Run workflow**。

| 要做的事 | 指令（在 `runner/` 資料夾） |
| --- | --- |
| 看 runner 紀錄 | `docker compose logs -f` |
| 停止並從 GitHub 移除 runner | `docker compose down` |
| 換新 token 後重新啟動 | 改 `.env` 後 `docker compose up -d --force-recreate` |
| 更新 runner 版本 | 改 `Dockerfile` 的 `RUNNER_VERSION` 後 `docker compose up -d --build` |

### 注意

- 電腦關機或 Docker 沒開時，部署會排隊等待，上線後自動接著跑（排超過 24 小時會取消，到 Actions 頁按 Re-run）。
- workflow 只在推到 `main` 或手動觸發時跑，PR（含別人 fork 的 PR）不會在你的電腦上執行任何程式。
- token 可以管理這個儲存庫的設定，不要外流；只放在 `runner/.env`。
