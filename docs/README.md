# pokemon-sleep-app 專案文件索引

> **類型:** 靜態單頁應用程式 (SPA + PWA / Mobile H5)  
> **線上服務:** [Desktop Web](https://s102213039.github.io/pokemon-sleep-app/) | [Mobile H5 App](https://s102213039.github.io/pokemon-sleep-app/app/index.html)  
> **多語 README:** [繁體中文](../README.md) | [简体中文](../README.zh-CN.md) | [English](../README.en.md)

---

## 防退化與開發必讀索引

> [!IMPORTANT]
> 接續開發前請先檢視下列規範文件：
> - **[VERIFIED_FEATURES_AND_BASELINES.md](VERIFIED_FEATURES_AND_BASELINES.md)** — 已驗證良品功能與防退化紅線基線。
> - **[MAINTENANCE_AND_DEVELOPMENT_GUIDE.md](MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)** — 模組化架構、資料庫更新與建置作業指南。
> - **[TESTING_STRATEGY.md](TESTING_STRATEGY.md)** — 分級自動化測試與 E2E 驗證策略。

---

## 專案概覽與目前進度

專為《Pokémon Sleep》玩家打造的攻略與策略輔助網站，提供電腦版（`index.html`）與手機專屬 H5 App（`app/index.html`），並支援繁體中文、简体中文、English 三語即時切換與 8 種深淺高對比主題配色（Midnight、Onyx、Dawn、Emerald 各含標準與反色模式）。

| 模組 | 涵蓋內容與目前規模 |
|---|---|
| **寶可夢圖鑑** | 收錄 258 隻寶可夢（133 隻最終進化），支援多語／編號搜尋與專長、樹果、食材、主技能複合篩選 |
| **料理食譜** | 收錄 81 道官方食譜（咖哩 26 / 沙拉 27 / 甜點 28），支援 Lv.1~70、島嶼加成 0~95%、活動倍率與擴鍋試算 |
| **數據百科** | 8 大子分頁：食材天梯、主技能天梯、培育評級、主技能數值（35 種 / 40 種型態）、副技能性格、樹果食材能量（18 樹果 / 20 食材）、島嶼營地（7 座島嶼 + 2 種 EX 模式）、道具百科（34 種） |
| **寶可夢倉庫與深度研究室** | 單張／批次截圖 OCR 辨識、手動管理、Supabase 雲端帳號同步，以及組隊模擬、六維雷達對決與培育成本精算 |
| **最新公告與活動日曆** | 互動式活動月曆、今日進行中活動與限定禮包面板、官方公告分類篩選與多語切換 |

---

## 技術棧與本機啟動

- **技術棧:** Vanilla HTML5 / ES6 JavaScript / CSS3 + Service Worker (PWA) + IndexedDB 快取 + Tesseract.js OCR + Supabase 雲端同步。
- **本機預覽:**

```bash
python3 -m http.server 8000
# 電腦版: http://localhost:8000/
# 手機版: http://localhost:8000/app/index.html
```

---

## 常用開發與測試命令

```bash
# 極速日常回歸測試 (Tier 1~3)
npm run test:fast

# 完整回歸測試 (Tier 1~4)
npm test

# 建置 CSS / JS 模組與生產資源
npm run build:css
npm run build:all
npm run build

# 資料庫格式化與生產壓縮 (同步更新 manifest.json)
npm run data:format
npm run data:minify
```

---

## 相關文件清單

- [MAINTENANCE_AND_DEVELOPMENT_GUIDE.md](MAINTENANCE_AND_DEVELOPMENT_GUIDE.md) — 模組化架構、資料新增與日常維護指南
- [VERIFIED_FEATURES_AND_BASELINES.md](VERIFIED_FEATURES_AND_BASELINES.md) — 已驗證良品功能與防退化基線
- [TESTING_STRATEGY.md](TESTING_STRATEGY.md) — 測試分級與執行策略
- [THEME_COLOR_SPEC.md](THEME_COLOR_SPEC.md) — 主題配色與深淺色對比檢核規範
- [SIDEBAR_HANDLE_RULE.md](SIDEBAR_HANDLE_RULE.md) — 側邊欄書籤手柄互動規範
- [SKILL_SPECIALISTS_AND_BFS_META_ANALYSIS.md](SKILL_SPECIALISTS_AND_BFS_META_ANALYSIS.md) — 技能型與樹果數量S適配研究
- [OPTIMAL_BUILDS_AND_META_LOGIC.md](OPTIMAL_BUILDS_AND_META_LOGIC.md) — 畢業配置與 Meta 邏輯規範
- [walkthrough.md](walkthrough.md) — 專案演進歷程紀錄
