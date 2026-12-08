# Bill Explosion Lab

Bill 的作品集兼部落格，用 [Astro](https://astro.build) 建置，透過 GitHub Actions 部署到 GitHub Pages。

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

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並發布。
第一次使用前，需在儲存庫 **Settings → Pages → Source** 選擇 **GitHub Actions**。
