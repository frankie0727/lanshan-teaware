# 嵐山器室 Lanshan Teaware

嵐山器室官方品牌靜態網站，使用 **Astro 5** 與 **Tailwind CSS** 建置，內容涵蓋品牌理念、茶席之美（布席品茗、活動茶席、婚禮茶席）、器物選集、材質介紹、主理人與茶席誌專欄文章。

## 環境需求與安裝

建議使用 Node.js 18 以上版本，並以鎖定依賴版本的方式安裝套件：

```bash
npm ci
```

## 開發與建置指令

| 指令 | 說明 |
|---|---|
| `npm run dev` | 同步 `public/images/` 至 `src/assets/images/` 後啟動 Astro 開發伺服器 |
| `npm run build` | 同步圖片並輸出靜態網站至 `dist/`（含 `sitemap-index.xml`、`rss.xml`、`llms.txt`） |
| `npm run preview` | 本機預覽 `dist/` 建置成品 |

## GitHub Pages 部署方式

依 `astro.config.mjs` 設定：

- `site`: `https://frankie0727.github.io`
- `base`: `/lanshan-teaware`
- `build.format`: `'file'`（輸出為 `.html` 靜態頁面）

執行 `npm run build` 後，所有可部署的靜態檔案皆產生於 `dist/` 資料夾，對應的正式網址為 `https://frankie0727.github.io/lanshan-teaware/`。

> 目前專案內未包含 `.github/workflows/` 自動部署腳本，實際將 `dist/` 發布至 GitHub Pages 的發版流程（例如手動推送至發布分支或外部部署流程）**待確認**。
