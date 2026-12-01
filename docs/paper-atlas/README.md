# Paper Atlas · 論文圖書庫
以 Notion Research Paper Hub → Paper Library 的 2026-12-01 館藏快照建立。首版沿用 247 筆原文連結、研究分類、可用的用途與摘要；四張中文精讀卡綜合自 CacheBlend、CITYWALK、ASPIRE 與 Cache Engineering for Agents 的原始摘要。少數欠缺的欄位留白。包含主題、用途和全文字搜尋、回想卡、個人筆記與新增論文。

## 使用
解壓縮後開啟 docs/index.html；可離線瀏覽既有館藏。要讓本機儲存使用固定的網址，可在根目錄執行 `python -m http.server 8000 --directory docs`，開啟 http://localhost:8000。個人筆記僅保存在使用時的瀏覽器與同一網站來源。
- 搜尋 CacheBlend 並選 Infrastructure、RAG Serving。開啟原文或 Deep Dive，記下哪些比較能回答你的研究問題。
- 把一篇論文加入複習書架。先回想，再對照答案；記住後三天才會再次到期。
- 收錄論文可貼 arXiv（DataCite）或 DOI（Crossref）以取得書目並建議分類；查詢失敗、舊式 arXiv 或其他出版社網址可手動補題名與摘要。頁面新增的論文保存在本機。
- 要更新所有訪客共用的館藏，請將論文交給有此專案的 AI，依根目錄 AGENTS.md 處理。這是 Notion 快照，沒有背景同步。用 `node scripts/check.cjs` 驗證資料。

## 公開
GitHub repository 中保留 AGENTS.md、README.md、docs/ 和 scripts/。Settings → Pages 選 Deploy from a branch，再選 main、/docs，儲存即可。發布後可從首頁挑選任一篇測試搜尋、連結與複習。

## 第十一週補交第九週作業
原主題為「建立自己的 AGENTS.md 或 CLAUDE.md」。本作品透過固定的書目資料契約，讓 AI 讀過規則後能辨識同一篇論文的不同網址、整理方法與證據、產出精讀問題，並自動出現在網站搜尋與閱讀頁。
