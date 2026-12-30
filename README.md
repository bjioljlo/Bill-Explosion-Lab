# Bill Explosion Lab

Bill 的作品集兼部落格，用 [Astro](https://astro.build) 建置，透過 GitHub Actions 部署到 GitHub Pages。CI（建置檢查）在自己電腦上、Docker 容器裡的 self-hosted runner 執行。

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
| `/privacy/easyelder-pos/` | 「簡易賣貨記帳」App 的隱私權政策（內容在 `src/legal/`，與 App 內的政策一起更新） |
| `/rss.xml` | RSS 訂閱 |

## 代表角色 Goldie

網站圖示和頁面插圖用 Bill 的代表角色 Goldie（戴紅色尖角墨鏡的賽博龐克黃金獵犬）。

- `public/favicon.svg`、`public/favicon-32.png`、`public/apple-touch-icon.png`：網站圖示（分頁、手機主畫面）
- `public/images/goldie/goldie-grin.svg`：首頁打招呼（咧嘴笑）
- `public/images/goldie/goldie-surprised.svg`：404 頁（嚇一跳）

## SEO 與分享預覽

- 每頁自動產生 title、description、canonical、Open Graph、Twitter Card 與 JSON-LD 結構化資料（`src/components/SEO.astro`）。
- 預設分享圖是 `public/og-default.jpg`（1200×630），原始檔在 `scripts/og-default.html`。
- 文章或作品在開頭加上 `image` 就能換成自己的分享圖，建議尺寸 1200×630。
- `sitemap-index.xml` 與 `robots.txt` 會在建置時自動產生。

## 網站分析

使用 Google Analytics 4。在 `src/consts.ts` 的 `GA4_MEASUREMENT_ID` 填入評估 ID（G- 開頭）就會啟用，留空則不載入。只在正式建置時啟用，本機開發不會計入流量。`/privacy/` 底下的隱私權政策頁一律不載入。

## 留言

文章頁和作品頁底部有 [Giscus](https://giscus.app/zh-TW) 留言區，留言存在本儲存庫的 GitHub Discussions（Announcements 分類），訪客用 GitHub 帳號登入即可留言。設定在 `src/consts.ts` 的 `GISCUS`，`categoryId` 留空就不顯示。留言區配色是 `public/giscus-cyberpunk.css`。

## PR 預覽

每個 PR 會由 Cloudflare Workers Builds 自動建置一個預覽網址（在 PR 的檢查項目或 Cloudflare 後台的 Previews 可以找到連結），合併前可以先實際看效果。設定檔是 `wrangler.jsonc`。

- 在 Cloudflare 建置時有環境變數 `WORKERS_CI=1`，網站放在根目錄（`base: '/'`）
- 預覽站不載入 GA4、不顯示留言區；canonical、分享圖、RSS 仍指向正式站
- 本機模擬預覽：`WORKERS_CI=1 npm run build && WORKERS_CI=1 npm run preview`

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會在 GitHub 的雲端機器上自動建置並發布到 GitHub Pages（Settings → Pages → Source 選 **GitHub Actions**）。

## CI（在自己電腦上跑）

`.github/workflows/ci.yml` 會在每次 push 和開 PR 到 `main` 時執行 `npm ci` + `npm run build`，確認網站建置得起來。
它用 `runs-on: [self-hosted, linux, compose-runner]`，跑在自己電腦上 Docker 容器裡的 runner（設定在 `runner/`），和其他專案的 runner 用同一套標籤。外人 fork 來的 PR 不會在自己電腦上執行。

### 第一次設定（只要做一次）

個人帳號的 runner 只能服務一個儲存庫，所以這個專案要另外註冊一個 runner，但 token 可以沿用。

1. **Docker Desktop** 已安裝並設定開機自動啟動（其他專案用過就不用再裝）。
2. **token**：可以沿用其他專案 runner 用的 token，只要它能存取這個儲存庫（classic token 需 `repo` 權限；fine-grained token 的範圍要包含 `Bill-Explosion-Lab`，且有 **Administration：Read and write**）。不行的話就建一個新的。
3. 把 `runner/.env.example` 複製成 `runner/.env`，填入 `GITHUB_PAT`。`.env` 不會被推上 GitHub。
4. 在 `runner/` 資料夾執行：
   ```bash
   docker compose up -d --build
   ```
5. 到儲存庫 **Settings → Actions → Runners**，看到 `bill-docker-runner` 是綠色 **Idle** 就完成。

| 要做的事 | 指令（在 `runner/` 資料夾） |
| --- | --- |
| 看 runner 紀錄 | `docker compose logs -f` |
| 停止並從 GitHub 移除 runner | `docker compose down` |
| 換新 token 後重新啟動 | 改 `.env` 後 `docker compose up -d --force-recreate` |
| 更新 runner 版本 | 改 `Dockerfile` 的 `RUNNER_VERSION` 後 `docker compose up -d --build` |

電腦關機或 runner 離線時，CI 會排隊等待，上線後自動接著跑。部署不受影響。

> 這是公開儲存庫：請在 **Settings → Actions → General → Fork pull request workflows** 選 **Require approval for all external contributors**，外人的 PR 要你核准後才會在自己電腦上執行。這個 runner 也刻意不掛 Docker socket、以非 root 執行，和 teamservice_platform 的 runner 分開。
