# Paper Atlas · 新增一篇論文

這是一座給 AI 系統研究者使用的繁體中文論文圖書庫。使用者會從研究領域、應用問題或閱讀目的找 paper。每篇只有一筆共用館藏資料，一個穩定的原文連結就是它的識別碼。保留英文論文全名，中文摘要能讓讀者快速決定是否值得精讀。

## 收到 PDF、DOI 或 arXiv 連結時
1. 讀取可用的原文或公開摘要頁；PDF 請從首頁辨認題名與識別碼，核對官方來源。記錄實際讀到的範圍。在標題、摘要不足以確認方法時，保留空值並標示待補。不要依題名生成實驗數字、作者或虛構引文。
2. 先在 docs/catalog.js 以原文網址、DOI、arXiv ID 和題名找重複。arXiv 的 abs、PDF、版本號與 arXiv DOI 指向同一筆。遇到出版版與預印本時對照完整題名和作者，更新同一筆資料並保留舊網址，讓既有深連結可繼續使用。
3. 指定一個 category。沿用 docs/core.js 的 categories；應用用途 uses 可以多選，例如 Coding Agents、RAG Serving、Research Tracking、Game Factory、General Product。領域回答「研究什麼」，應用回答「這能幫我做什麼」。缺乏用途證據時可留空。自動建議由關鍵字產生，AI 要依實際摘要修正。
4. 以自己的話寫 1–3 句 summary，交代問題與方法。guide 寫明先讀哪個方法圖、比較實驗或限制；只有確認原文後才能填章節編號。tags 用 2–5 個可搜尋的技術詞。若為精讀卡，dive 必須包含 question、method、evidence、check 四欄。evidence 記錄作者測了什麼，check 是讀者還要驗證的問題。將可遷移至其他專案的推測寫成待驗證問題。
5. 將 JSON 以 UTF-8 存成暫存檔，執行 `node scripts/add-paper.cjs record.json` 與 `node scripts/check.cjs`。刪除暫存檔，不要一併提交。舊資料的修訂只動對應紀錄。回覆新增或已存在、分類理由、原文連結與待查欄位。只有取得 Notion 寫入要求時才同步修改資料庫。
6. 網站的內容清單會產生搜尋索引、分類選單、應用選單與單篇網址。若有新類別，同步更新 core.js 規則和這份文件。新增一篇不需要修改前端模板。

## 館藏資料契約
範例取自現有館藏，匯入應得到 Already cataloged。

```json
{
  "title": "CacheBlend: Fast Large Language Model Serving for RAG with Cached Knowledge Fusion",
  "url": "https://arxiv.org/abs/2405.16444",
  "category": "Infrastructure",
  "uses": ["RAG Serving"],
  "tags": ["kv-cache", "prefill"],
  "summary": "重用檢索文字片段的 KV，並選擇部分 token 重算，以補足前文改變造成的影響。",
  "guide": "先看跨片段重用帶來的品質問題，再對照完整 prefill 的實驗。"
}
```

## 結構與介面
- docs/index.html 是入口；catalog.js 只有書目；core.js 放正規化、分類建議與搜尋；app.js 管路由、互動與本機狀態；style.css 放共用樣式。
- 以深綠與紙白呈現圖書目錄，英文標題用襯線字。使用可操作的標籤、表單與按鈕，保留鍵盤焦點和手機排版。任何外部文字均以純文字呈現。
- 首頁顯示館藏、可疊加的搜尋與兩個篩選；單篇頁顯示來源、摘要、Deep Dive。複習卡先隱藏答案，看完才評自己是否記住；記住後三天再出現。
- 使用者精讀筆記、排程及瀏覽器收錄存在本機。公開 repo 只放學術書目與可公開的整理，不放 Notion 私人頁面連結、本機路徑、研究會議記錄或憑證。
- 修改後測試一個命中、零結果、回到目錄、複習揭示、儲存筆記、arXiv 版本重複及新論文匯入。缺少來源的細節，頁面應提供導讀問題並保留待補狀態。

## 下次直接這樣要求
「依 AGENTS.md 收錄這篇論文：[連結或附 PDF]。找出它的研究分類和兩個有依據的應用，整理它跟現有館藏的關係，做一張 Deep Dive 卡，完成去重與檢查後告訴我從哪裡讀。」
