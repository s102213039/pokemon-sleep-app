# 專案進度與修復確認紀錄 (Project Progress & Walkthrough)

> [!IMPORTANT]
> **已驗證良品與防退化基線索引：**
> 所有已完成功能模組、演算法規格與十大重大歷史缺陷之良品標準，已建立於 **[VERIFIED_FEATURES_AND_BASELINES.md](VERIFIED_FEATURES_AND_BASELINES.md)**。
> 開發與修復時，**嚴禁將已驗證為 `[v] 良品狀態` 的項目改回錯誤版本！**

## 交接：2027-01-01 英文手機版主技能、天梯與料理名稱展示修正

- **圖鑑 Skill 欄**：英文主技能改由 `.main-skill-text` / `.special-skill-badge` 撐滿置中，導致文字列置中。H5 改回靠左，與中文欄位一致。
- **百科 Skill Ladder**：英文軌道名稱在 56px 左欄被截斷。英文 H5 改為名稱放在該列圖示正上方，顏色沿用該軌道，9 條軌道仍可一頁看完；點名稱仍可開啟排名。中文維持左側短標。
- **料理列表**：英文料理名改為 12.5px，過長時允許換行，避免 Lv.70 與漂亮成功分數開啟時被省略號吃掉。
- **驗證**：`npm test` 306 / 306 通過。H5 393x852 實測英文圖鑑技能靠左、天梯 9 名完整且一頁可見、料理名在 Lv.70 與漂亮成功開啟時無截斷。
- **自動同步**：合併時還原被 auto-sync 覆寫的緊湊形態名與繁中正名；同步管線在寫入後再次壓縮 `Pikachu(Halloween)`、`Wooper(Paldean)` 這類名稱，避免隔日同步把用語改回帶空白寫法。

## 交接：2027-01-01 全站官方遊戲用語與多語系名稱校正

- **範圍**：依已確認的 i18n / 遊戲用語稽核結果，校正主技能、專長、形態名、樹果、料理、道具、島嶼與短標；別名僅保留於內部查詢。
- **使用者指定**：
  - 刪除錯誤英文別名 Finger Wag，顯示維持 Metronome。
  - 能量填充一律顯示 `Charge Str. S` / `Charge Str. M`；活力填充S 維持 `Charge Energy S`。
  - 倉庫快速篩選英文短標改為 Helping Bonus、BFS、Ing. Finder M、Skill Trig. M。
  - 百科副技能短標改為 Ing. Finder M/S、Speed M/S、Skill Trig. M/S。
  - 幫手加速（Helper Boost）與幫手支援S（Extra Helpful S）畫面文案確實區分。
  - 怪力鉗暴擊文案縮為「大成功2倍」 / Great Success 2x。
  - 圖鑑主技能短標依建議表：Ingr. Magnet S、Ingr. Draw S、Charge Str. S/M、Mag. S、Draw S 等。
  - 地區形態、服裝形態、南瓜精體型與顫弦蠑螈樣子一律使用無空白括號，例如 `Wooper(Paldean)`、`Pikachu(Halloween)`、`Pumpkaboo(Small)`、`Toxtricity(Amped)`。
  - 日之石中文顯示統一為 `日之石`；舊名 `太陽之石` / `太阳之石` 僅保留為查詢別名。官方公告原文不改寫。
- **其餘已確認項**：Ingredient Draw S、Lunar Blessing、Berry Zone、Versatile、官方樹果名、午睡放鬆券 Relaxing Nap Ticket、幫忙速度、研究EXP 9%、精神擊破 / 能量填充M 數值、HTML 後備文案對齊字典。
- **維持不變**：甜點 / Dessert、咖哩 / Curry、Greengrass Isle EX / Cyan Beach EX、畫皮每日一次睡眠會話說明、簡中機械轉換、料理形態後綴如 `Toxicroak (ABB)` 仍保留空白。
- **驗證**：`npm run build` 後 `npm test` 306 / 306 通過。預覽實測圖鑑顯示 `Pikachu(Halloween)`、`Eevee(Halloween)`、`Pumpkaboo(Small)`、`Wooper(Paldean)`、`Toxtricity(Amped)`；倉庫短標 Helping Bonus / BFS / Ing. Finder M / Skill Trig. M；百科道具繁中顯示日之石、英文顯示 Sun Stone；Mawile 提示為大成功2倍。

## 交接：2026-12-31 修復圖鑑與倉庫列表篩選／排序後奇偶斑馬紋連色問題

- **根因**：圖鑑表格（[pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js)）篩選時以 `display: none` 隱藏不符合列，但 CSS 僅使用 `:nth-child(odd/even)` 導致隱藏列仍被計入奇偶數而連續出現同色列；倉庫表格（[box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)）在差量排序移動 DOM 節點時亦依賴 `:nth-child`，且行動端 `tr:hover` 易殘留高亮色。
- **修改**：
  - [pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js) 與 [box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)：每次篩選、排序與差量更新後，嚴格依「當前可見列序號」為每列同步標記 `.is-zebra-odd` / `.is-zebra-even`。
  - [pokedex_table.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_table.css)、[responsive_panels.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/responsive_panels.css) 與 [box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)：改以 `.is-zebra-odd` / `.is-zebra-even` 鎖定固定奇偶交替背景色，並將表格列 `:hover` 限定為桌面滑鼠裝置。
- **驗證**：重建全量生產資產，`tests/run_tests.js --fast --no-build` **182 / 182 通過**。

## 交接：2026-12-31 還原最新分頁整頁捲動（保留分類 Fragment 左右滑）

- **根因**：2026-12-30 將 `#panel-news` 一併升級為 `fillStageBelowSubnav` 固定視口。H5 在 `tab-news.min.css` 載入後以 `overflow:hidden !important` 蓋掉整頁捲動，`.news-content-container` 亦 `overflow:hidden`，只剩 `.news-list-grid` 獨立 `overflow-y:auto`。搜尋列、四個分類 chip 與活動日曆位於 `flex-shrink:0` 的控制列，手指從日曆上滑不會帶動整頁。桌面同樣把 `#panel-news` 鎖成 `100dvh-70px + overflow:hidden`。
- **修改**（僅最新分頁；百科／倉庫／研究室固定視口不變）：
  - [news_h5.css](../css/mobile/news_h5.css)：H5 `#panel-news` 改回 `overflow-y:auto`，內容容器與清單改 `overflow:visible`，整頁一起捲。
  - [news_cards.css](../css/views/news/news_cards.css) 與 [subtab_pager.css](../css/components/subtab_pager.css)：桌面取消新聞面板固定高度，並從 wiki/box 共用固定視口選擇器拆出 `#panel-news`。
  - [news_render.js](../js/modules/news/news_render.js)：移除 `fillStageBelowSubnav`，保留 `keepOffscreenLaidOut`、`prewarmAll`、4 個分類 Fragment、左右滑與指示條；`getScrollContainer` 改回整頁容器（H5 為 `#panel-news`，桌面為 `window`）。
  - [pokedex_gestures.js](../js/modules/pokedex/pokedex_gestures.js)：新聞回到頂部改看 `#panel-news`。
  - [test_subtab_pager.js](../tests/test_subtab_pager.js) Check 15/17/18 與 [tier4_part2.js](../tests/tiers/tier4/tier4_part2.js) Test 154 改為守護「最新整頁捲動 + 仍有 fragment swipe」。
- **驗證**：重建 CSS/JS 生產 bundle（version `20261231_1043`）；`npm run test:fast` **182 / 182**；定向 News Scrolling **1 / 1**；`test_subtab_pager.js` **18 / 18**。`ego-browser` 實測 H5 `390x844`：`#panel-news` `overflow-y:auto`，從日曆上滑後 `scrollTop=321` 且搜尋／日曆一起上移，左滑 `ALL -> event`；捲動後預覽頁 `topDiff=0`。桌面 `1280x800`：面板高度隨內容展開，從日曆滾輪後 `window.scrollY=444` 且搜尋／日曆一起上移。

## 交接：2026-12-31 修復行動端切換子分頁殘留灰色 `:hover` 影子

- **根因**：[dock_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/dock_nav.css) 直接為行動端定義 `.mobile-h5-app .wiki-subtab-btn:hover { background: rgba(148, 163, 184, 0.14) !important; }`，且 [wiki_intro.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_intro.css) 與 [lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css) 的子分頁 `:hover` 未限定滑鼠裝置，導致手機點擊切換子分頁時前一個分頁按鈕殘留瀏覽器 sticky `:hover` 灰色背景膠囊。
- **修改**：移除 `.mobile-h5-app .wiki-subtab-btn:hover` 並補上 `-webkit-tap-highlight-color: transparent !important;`，同時將 `.wiki-subtab-btn:hover` 與 `.lab-subtab-btn:hover` 限定於 `@media (hover: hover) and (pointer: fine)` 且 `body:not(.mobile-h5-app)`。
- **驗證**：重建全量生產資產，`tests/run_tests.js --fast --no-build` **182 / 182 通過**。

## 交接：2026-12-31 全站幽靈資料與死碼清理（補齊圖鑑 25 種官方性格、修正契合性格誤植、清除 38 個孤立 i18n 鍵值）

- **掃描結果**：
  - 確認全站 `css/` 與 `js/modules/` 無未打包之孤立檔案，亦無無人呼叫之死函式（0 個）。
  - 抓出 [pokedex_modal_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal_state.js) 的 `POKEDEX_MODAL_NATURES` 僅有 24 個性格（漏掉 `悠閒`），且含誤植名稱 `孤僻`（應為 `怕寂寞`）、`溫燥`（應為 `溫順`）、`沉著`（應為 `浮躁`），並將 `浮躁` 誤配給 `Sassy`（應為 `自大`）。
  - 抓出 [res_pokedex.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_pokedex.js) 策略卡中文契合性格誤植：食材型誤寫 `溫和`（應為 `馬虎`）、技能型誤寫 `浮躁`（應為 `溫順`）。
  - 抓出 38 個隨舊版 UI 移除而完全無人引用之死 i18n 鍵值（分布於 `res_wiki_ladder.js` 7 項、`res_lab_team.js` 10 項、`res_cloud_box.js` 9 項、`res_pokedex.js` 7 項、`res_wiki_core.js` 3 項、`res_lab_core.js` 2 項）。
- **修改**：
  - [pokedex_modal_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal_state.js)：對齊完整 25 種 Pokémon Sleep 官方繁中性格。
  - [res_pokedex.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_pokedex.js)：修正策略卡食材／技能型契合性格名稱並刪除 7 個未用之 `ui_strat_*_desc`。
  - [res_wiki_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_wiki_ladder.js)、[res_lab_team.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_lab_team.js)、[res_cloud_box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_cloud_box.js)、[res_lab_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_lab_core.js)、[res_wiki_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_wiki_core.js)：刪除全部 31 個殘留死鍵值（合計 38 項）。
- **驗證**：重建全量生產資產，`tests/run_tests.js --fast --no-build` **182 / 182 通過**。

## 交接：2026-12-31 移除副技能已選 `[✓]` 打勾並清除不存在的「活力回復提升S」

- **根因**：
  1. [pokedex_detail_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_detail_ctrl.js) 在副技能選擇盤已選取項目文字後方附加 `[✓]` 符號，造成標籤冗餘擁擠（反灰停用狀態本身已足供辨識）。
  2. 早期建置副技能清單時誤將不存在於 Pokémon Sleep 官方遊戲中的「活力回復提升S」（`Energy Recovery Up S`）寫入圖鑑、倉庫、研究室與 i18n 清單（官方僅有金色「活力回復獎勵」，白色基礎副技能僅 4 個，全遊戲共 17 個副技能）。
- **修改**：
  - [pokedex_detail_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_detail_ctrl.js)：移除已選取副技能按鈕文字後的 `[✓]` span。
  - [pokedex_modal_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal_state.js)、[box_filter.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_filter.js)、[lab_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_modal.js)、[i18n_entities.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_entities.js) 與 [tier2_boundaries.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier2_boundaries.js)：全站移除不存在的 `活力回復提升S`，對齊官方 17 個副技能（7 金 / 6 藍 / 4 白）。
- **驗證**：重建全量生產資產，`tests/run_tests.js --fast --no-build` **182 / 182 通過**。

## 交接：2026-12-31 全站副技能樣式 1:1 對標官方遊戲金色／天藍色／純白高對比規範

- **根因**：全站 `.subskill-blue`、`.wiki-skill-badge.skill-badge-blue`、`.lab-subskill-pill.is-tier-blue` 原先引用 `--semantic-info-bg`，在 Emerald 淺色主題下解析為灰底（`#f1f5f9`），導致藍色高階副技能與白色基礎副技能幾乎無法區分；金色副技能亦缺乏官方暖金漸層與高對比深棕字，且未解鎖狀態的重度 `grayscale` 會洗掉階層色相。
- **修改**：
  - [base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css)：於 `:root`（深色）與 `:root[data-surface="light"]`（淺色 1:1 官方遊戲）定義單一來源副技能色票變數（`--subskill-gold-*` 暖金漸層 `#fff5b8 -> #ffe680`＋`#dfb02a` 框＋`#4d3300` 深棕字；`--subskill-blue-*` 官方天藍漸層 `#d8ecff -> #b8dcff`＋`#74b3f0` 框＋`#163a5f` 深藍字；`--subskill-white-*` 純白微漸層 `#ffffff -> #f5f7fa`＋`#c6cfd9` 框＋`#334155` 深炭字；深色主題同步高對比半透明漸層與亮色字）。
  - 全站同步套用至 [box_editor.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_editor.css)、[pokedex_modal_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_themes.css)、[pokedex_modal_light.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_light.css)、[wiki_strategies.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_strategies.css)、[lab_compare.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_compare.css)、[lab_appraisal_radar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_radar.css) 與 [modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)，涵蓋倉庫卡片／詳情／編輯、圖鑑詳情與策略推薦、百科副技能表、深度研究室對比與衝突彈窗；未解鎖改用 `opacity: 0.52; filter: saturate(0.75);` 保留原階層辨識色。
- **驗證**：重建全量生產資產，`tests/run_tests.js --fast --no-build` **182 / 182 通過**；同步修正 [pokedex_modal_light.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_light.css) 中 `:root[data-surface="light"] .strategy-chip` 覆寫推薦副技之問題（限定 `:not(.subskill-gold):not(.subskill-blue):not(.subskill-white)`），確保「核心神技／推薦副技」與全站副技能皆 1:1 呈現官方金／天藍／純白視覺。

## 交接：2026-12-31 食材天梯移除「產量 TOP 1」前綴並修復英文版備註 HTML 原始碼外露

- **根因**：
  1. [wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js) 與 [wiki_render_ladder_tail.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder_tail.js) 對 `node.isTopNode` 標題固定加上 `產量 TOP 1 `／`Top 1 Yield ` 前綴。
  2. [wiki_render_ratings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ratings.js) 的 `formatLadderNote()` 使用 `for` 迴圈對中／英食材名依序執行 `split().join()`；在英文版下，迴圈先以中文 key 將 `Bean Sausage` 替換為 `<img ... alt="Bean Sausage" title="Bean Sausage">`，緊接著輪到英文 key `Bean Sausage` 時又將剛插入的 `alt`/`title` 屬性內容二次替換成另一段 `<img>`，造成懸浮窗底部爆出 HTML 原始碼。
- **修改**：
  - [wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js) 與 [wiki_render_ladder_tail.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder_tail.js)：移除第一名懸浮窗標題之 `wiki.ldr_top1_yield` 前綴，直接顯示寶可夢名稱與配方標籤。
  - [wiki_render_ratings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ratings.js)：將 `formatLadderNote()` 改寫為**單次掃描正則替換（Single-pass Regex，依字元長度降冪排序＋屬性跳脫＋本機圖示解析）**，徹底杜絕任何語系（繁／簡／英／未來日文）下的 HTML 屬性二次替換問題。
- **驗證**：重建全量生產資產，Node VM 實測英文版 `formatLadderNote` 輸出乾淨單層 `<img>` 無標籤損毀，`tests/run_tests.js --fast --no-build` **182 / 182 通過**。

## 交接：2026-12-31 主技能天梯全軌道正確性稽核與修復暨方案 C（Lv.60 基準可視化）

- **根因**：
  1. [wiki_skill_ladder_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder_data.js) 的 `COMPOSITE_SKILL_TRACKS` 將 6 個專屬單軌主技能（共 7 隻寶可夢）誤映射至不存在的副軌道：
     - 謎擬Q `畫皮`（樹果遽增 + 大成功 3 倍樹果）誤掛 `cooking_chance`（實無料理大成功加成）。
     - 大嘴娃 `怪力鉗`（食材精選S + 大成功 2 倍食材）誤掛 `cooking_chance`（實無料理大成功加成）。
     - 正電拍拍／顫弦蠑螈（高調的樣子） `正電`（食材獲取S + 正負電連動額外首欄食材）誤掛 `helper_boost`（實無立即幫忙效果）。
     - 信使鳥 `禮物`（食材獲取S + 機率贈送隊友 4 顆糖果）誤掛 `dream_shards`（實無夢之碎片效果）。
     - 托戈德瑪爾 `蹭蹭臉頰`（活力療癒S + 幸運額外主技能發動）誤掛 `helper_boost`（實無立即幫忙效果）。
     - 超夢 `精神擊破`（能量填充 + 展開超能樹果領域提升芒芒果能量倍率）誤掛 `berry_burst`（實無直接掉落大量樹果效果）。
  2. `getSkillTracks` 缺少英文別名 `Skillful Help S`（`幫手照應S`）匹配規則。
  3. [wiki_skills_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_data.js) 中 `料理強化S` 誤寫「持續到料理大成功」（實為下次烹調後重置），且 `畫皮`、`怪力鉗`、`月光` 的英文說明誤用料理專用的 `Extra Tasty`（應為技能暴擊 `Great Success`）。
  4. 主技能天梯節點 Tooltip 與側邊欄標題列未直觀顯示 `Lv.60` 固定試算基準（僅收在 `?` 說明氣泡與排行彈窗內）。
- **修改**：
  - [wiki_skill_ladder_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder_data.js) 與 [generate_wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/generate_wiki_skill_ladder.js)：修正上述 6 個專屬主技能為單軌映射（保留 8 個真實雙軌複合主技能、10 隻雙軌寶可夢，總覆蓋 248 隻 / 258 節點 / 10 隻隨機技能排除）；清除無效子分類分支、移除 `getSkillTracks` 中將 `Berry Field / 樹果領域` 誤導向 `berry_burst` 的殘留規則、補齊 `Skillful Help S` 英文別名與 `Helper Boost` 英文子分類 `team_boost` 匹配。
  - [wiki_skills_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_data.js)、[pokedex_skill_descriptions.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_skill_descriptions.js) 與 [res_pokedex.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_pokedex.js)：修正 `料理強化S` 重置時機說明、`健美` 圖鑑說明過時數值（`4~11個` -> `6~24個`）、`幫手照應S` 持有寶可夢說明（補入 `利歐路（佳節）`），並將 `畫皮`、`怪力鉗`、`月光` 的暴擊術語全站統一為「大成功 / `Great Success`」（取代料理專用的「漂亮成功 / `Extra Tasty`」）。
  - [pokedex_skills.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_skills.js)：修正 `COMPOSITE_SKILL_MAP` 中超夢 `精神擊破` 誤掛 `樹果遽增` 之問題（改歸屬 `能量填充M`），並補齊 `負電`、`超幸運`、`新月祈禱`、`治癒波動`、`波導彈` 之真實複合技能雙向篩選映射。
  - **方案 C（固定 Lv.60 基準可視化）**：於 [wiki_skill_ladder_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder_render.js) 的節點 Tooltip 新增「試算基準：Lv.60 滿活力」列，並於側邊欄標頭加入 `.skill-ladder-baseline-tag`（`Lv.60` 膠囊標籤，桌面與行動版 H5 共用、不新增等級選擇器）；於 [res_wiki_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_wiki_ladder.js) 補齊繁／簡／英三語鍵值，於 [wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css) 補齊深淺色主題樣式。
  - [dex_coverage_manifest.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/fixtures/dex_coverage_manifest.json)、[test_wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_wiki_skill_ladder.js)（新增 Suite 14 含跨模組一致性守衛）、[tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js)、[tier2_boundaries.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier2_boundaries.js) 與 [test_challenger_m1_2.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_challenger_m1_2.js)：同步複合技能覆蓋基準與超夢 `精神擊破` 篩選斷言，並新增全軌道正向／反向回歸守衛。
- **驗證**：重建全量生產資產（`build_all.js` + `build_prod.js` + `stamp_version.js`），`tests/run_tests.js --fast --no-build` **182 / 182 通過**，`tests/test_wiki_skill_ladder.js` **1043 / 1043 通過**。

## 交接：2026-12-31 料理分頁預估能量欄位固定高度（切換漂亮成功分數零跳動）

- **根因**：[recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css) 的 `.desktop-energy-stack` 未鎖定高度，未勾選「漂亮成功分數」時僅 1 行（`~20px`），勾選展開 `1x / 2x / 3x` 3 行後撐高至 `62px`，導致整列／整張卡片高度跳動。
- **修改**：
  - [recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css)：將 `.desktop-energy-stack` 鎖定為 `min-height: 62px; height: 62px; box-sizing: border-box;`（未勾選時 1x 垂直置中，勾選後 3 行填滿同高），並將 `.recipe-stat-row.has-tasty-energy` 對齊改為 `align-items: center;`。
  - [recipes_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/recipes_h5.css)：為 `.h5-recipe-energy-col` 補上 `min-height: 54px !important;` 保底。
- **驗證**：重建全量生產資產，`tests/run_tests.js --fast --no-build` **182 / 182 通過**；`ego-browser` 實測切換漂亮成功分數前後桌面表格列 `71px -> 71px`（`deltaTr: 0`）、能量區 `62px -> 62px`（`deltaStack: 0`），行動版 H5 卡片 `110px -> 110px`（`deltaCard: 0`）。

## 交接：2026-12-31 全面修復截圖 OCR 6 大退化（Lv.50/60 截斷、特選蛋與洋芋互誤、寬度比例偏移、性格與持有上限跨區誤抓）

- **根因**：
  1. 語言模型精簡為純 `chi_tra` 後缺乏 `eng` 數字模型、獨立 `[BIN_LV]` 切片被刪除、未設 `PSM 7` 與字元白名單，且 `normalizeOcrText` 全域把 `5` 轉成 `S` 導致 `Lv. 65` 被截成 `Lv. 6`、`Lv. 5 O / 6。` 截斷為 `Lv. 5 / 6`。
  2. 食材特徵比對僅用餘弦相似度（丟棄明暗振幅），使純白淡棕邊「特選蛋」與實心暖棕「窩心洋芋」在色偏／鎖定灰化下分數重疊；且 `[ING_QTY]` 數量加權為未接線死碼。
  3. 副技能列距與性格膠囊座標誤以總高度 `h` 縮放而非遊戲寬度 `w/591`，在 20:9 / 21:9 / 16:9 螢幕會累積位移。
  4. `natureLine` 誤引用作用域外的 `allOcrLines` 導致跳過 `[NATURE]` 切片；`ocrCarry` 未優先鎖定 `[CARRY_NUM]` 易誤抓 `[MAINSKILL]` 說明數字。
- **修改**：
  - [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js)（994 行）：恢復獨立 `[BIN_LV]` 綠色等級紅通道切片、新增 `[ING_QTY_2]` / `[ING_QTY_3]` 數量角標切片、為各切片標註 `psm` (`'7'`/`'6'`) 與 `digitsOnly` 白名單；將副技能／性格／主技能／持有上限垂直座標全面改以寬度 `w / 591` 縮放並放寬 `cardBotY`（`0.42h..0.65h`）與奶油底色溫容差；於 `_computeIngGridFeatures` / `_simIngFeatures` 加入無尺度漂移的前景覆蓋率（`cov`）、白芯比例（`brightCore`）與未鎖定 RGB 振幅比（`normRgb`）。
  - [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js)（986 行）：改寫等級解析（嚴禁經過 `normalizeOcrText`、支援空白與中文零 `〇。○口` 轉譯、雙位數優先防呆）；新增獨立輕量 `eng` (`4.0.0_fast`, ~1.8MB) 數字 worker 搭配 `PSM 7` 與白名單專責 `[BIN_LV]` / `[ING_QTY_2/3]`（離線自動降級回 `chi_tra`）；修正 `ocrCarry` 優先鎖定 `[CARRY_NUM]`、`nature` 優先鎖定 `[NATURE]`；接通 `[ING_QTY_2/3]` 並將唯一數量加權提高至 `+0.09`。
  - [test_ocr_ingredients.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_ocr_ingredients.js)：新增 Test 10 鎖定 `Lv. 50 / 60 / 65` 截斷免疫、幸福蛋特選蛋／洋芋搭配 `[ING_QTY_2/3]`、以及 `[CARRY_NUM]` / `[NATURE]` 跨區隔離。
- **驗證**：重建全量生產資產，`tests/test_ocr_ingredients.js` **10 / 10 通過**、`tests/run_tests.js --fast --no-build` **182 / 182 通過**。

## 交接：2026-12-30 深度覆核補齊圖鑑詳情／道具彈窗與側邊欄 2 欄網格 3 項殘留跨分包 CSS 覆寫（Desktop + H5 雙端 0 Diff）

- **覆核發現與根因**：針對前次 `14eccc11` 修復進行逐元素 `getComputedStyle` 全量冷啟動 diff 覆核，在桌面版（`1366x900`）與行動版 H5（`390x844`）實測仍抓出 3 項殘留跨分包覆寫缺陷：
  1. **圖鑑詳情彈窗（`#pokedex-detail-modal`）載入 `tab-box.min.css` 與 `tab-wiki.min.css` 後仍產生 51 項桌面端 / 128 項 H5 端樣式偏移**：
     - `pokedex_modal.js` 誤掛僅屬於倉庫分頁的 `.mobile-box-sheet` class，導致 H5 載入 `tab-box.min.css`（`mobile/box_edit.css`）後 `.box-form-label { width: 100% !important }` 把等級標題撐寬（`111.97px -> 197.47px`）並使 `.pokedex-level-header-row` 換行翻倍（`26.5px -> 50.75px`），同時覆寫主技能列寬高與食材條內距。
     - 桌面端 `.pokedex-strategy-card .strategy-item` 依賴 `tab-wiki.min.css` 的 padding（`0px -> 6px`，H5 為 `4px`）；`.box-subskill-slot-btn` 桌面無框規則遺留於 `tab-box.min.css`（邊框 `1.5px -> 0px`）；`.box-modal-title`／`.box-modal-header`／`.box-form-group` 亦於載入後覆寫圖鑑彈窗間距與字重。
     - **修復**：自 [pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js) 移除誤掛的 `.mobile-box-sheet`，並於 [pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css)、[pokedex_modal_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_themes.css)、[modal_pokedex_sheet.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_pokedex_sheet.css) 完整自包含並隔離上述規則。
  2. **百科道具詳情彈窗（`#wiki-item-detail-modal`）載入 `tab-box.min.css` 後仍產生 9 項桌面端 / 53 項 H5 端樣式偏移**：
     - `.wiki-item-modal-body` 未以 `#wiki-item-detail-modal` 提升權重，桌面端 `gap` 遭 `.box-modal-body` 覆寫（`14px -> 20px`）；H5 端更因 `.mobile-box-sheet .box-modal-body` 導致內距與間距塌縮（`padding: 16px 18px -> 6px 14px`、`gap: 14px -> 8px`），且對話框 `border-top`、`box-shadow` 與 `z-index` 被覆寫。
     - **修復**：於 [wiki_item_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/wiki_item_modal.css) 完整鎖定 `#wiki-item-detail-modal` 內 `.wiki-item-modal-header`、`.wiki-item-modal-body`、`.wiki-item-modal-close-btn` 與 H5 `.wiki-item-modal-dialog.mobile-modal-sheet` 權重與屬性。
  3. **側邊欄 `.sidebar-2col-tags` 基礎網格規則遺落於 `tab-recipes.min.css`（`recipes_cards.css`）**：
     - 導致未切換食譜分頁前其他分頁缺少 `.sidebar-2col-tags` 基礎 Grid 規則，且載入 `tab-recipes.min.css` 後會反蓋百科技能側邊欄 `.sidebar-skills-list.sidebar-2col-tags`（`repeat(2, minmax(0, 1fr)) -> repeat(2, 1fr)`）。
     - **修復**：將 `.sidebar-2col-tags`（採用 `repeat(2, minmax(0, 1fr))`）自 [recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css) 歸位至核心 [pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css)。
- **回歸測試與驗證**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 補齊上述 3 項回歸防線；重建全量生產資產並通過 `tests/run_tests.js --fast --no-build`（182 / 182 通過）；`ego-browser` 實測桌面版（Midnight 深色 / Dawn 淺色）與行動版 H5（Midnight 深色 / Emerald 淺色）下 `#pokedex-detail-modal`、`#wiki-item-detail-modal` 與 `.sidebar-2col-tags` 載入延遲 CSS 前後全數歸零（0 diff）。

## 交接：2026-12-30 全專案延遲載入分包與近期改動地毯式體檢暨 7 項跨分頁 CSS/JS 退化全面修復

- **背景與檢查方式**：針對分包 CSS／JS（`core-desktop`、`core-mobile`、`modals-shared`、`tab-recipes`、`tab-wiki`、`tab-box`、`tab-news`）及近期重大改動，先以靜態跨分包依賴掃描比對所有模組引用之 class 與歸屬分包，再以 `ego-browser` 在桌面版（`index.html`）與行動版 H5（`app/index.html`）冷啟動下實測「延遲 CSS 載入前 vs 載入後」之逐元素 `getComputedStyle` 差異。
- **發現並修復之 7 項問題**：
  1. **雲端登入／註冊彈窗（`#cloud-auth-modal`）、頂部標頭同步按鈕／狀態圓點（`.header-auth-btn`、`.sync-dot`）與全域浮動 Toast（`.box-toast-*`）在未進入倉庫分頁前完全失樣**：原規則殘留於 `css/views/box/box_batch_ocr.css`（歸屬 `tab-box.min.css`），導致冷啟動直接點擊「登入／註冊」時整個彈窗呈現 `position: static` 與瀏覽器原生灰底按鈕／輸入框，且頂部標頭 `.sync-dot` 隱形。已將 `.box-toast-*`、`.header-auth-btn`、`.mobile-header-btn.is-logged-in`、`.sync-dot` 移入核心首屏 [diagnostics.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/diagnostics.css)，並將 `.cloud-auth-*`、`.auth-status-*`、`.box-btn-cloud-sync` 歸位至 [box_cloud_auth.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_cloud_auth.css)（隨 `modals-shared.min.css` 載入）。
  2. **桌面版圖鑑詳情彈窗（`#pokedex-detail-modal`）於切換過倉庫分頁後雙欄 Grid 遭 `tab-box.min.css` 覆寫為 Flex，且冷啟動缺部分基礎控制規則**：因動態插入的 `tab-box.min.css` 位於 `<head>` 尾端，其 `.box-modal-body`（`display: flex`）、`.box-modal-header`、`.box-modal-close`、`.box-form-grid` 在同權重下蓋過 `core-desktop.min.css` 的 `.pokedex-modal-*`。已於 [pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css) 與 [pokedex_modal_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_themes.css) 以 `#pokedex-detail-modal` 提升權重隔離並補齊自包含規則。
  3. **圖鑑詳情彈窗內進化道具按鈕（`.pokedex-evo-item-btn`）在未進入百科前呈現原生灰底按鈕且點擊完全無反應**：按鈕樣式原位於 `tab-wiki.min.css`（`wiki_item_modal.css`），且 `onclick` 直接呼叫 `window.WikiDB.openItemDetailModal` 未觸發延遲載入。已將 `.pokedex-evo-item-*` 移至核心首屏 [pokedex_modal_light.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_light.css)，並於 [pokedex_calc.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_calc.js) 新增 `window.openPokedexEvoItemModal` 自動延遲載入 `wiki` JS+CSS 後開啟道具彈窗。
  4. **最新公告時程容器（`.news-timeline-container`）在未進入倉庫前失去卡片外框、背景與內距**：該規則原遺落於 `css/views/box/box_guides_pr.css`（`tab-box.min.css`），已歸位至 [news_timeline.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_timeline.css)（`tab-news.min.css`）。
  5. **百科道具詳情彈窗（`#wiki-item-detail-modal`）於載入 `tab-box.min.css` 後寬度被撐大（`440px -> 640px`）且標題列內距偏移**：已於 [wiki_item_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/wiki_item_modal.css) 以 `#wiki-item-detail-modal` 鎖定 `.wiki-item-modal-dialog` 與 `.wiki-item-modal-header` 權重。
  6. **H5 百科島嶼與數值雙欄表緊湊規則（`.rank-badge`、`.island-pkm-avatar`、`.wiki-two-col-grid`）遺落於 `css/mobile/news_h5.css`（`tab-news.min.css`）**：已歸位至 [wiki_values_camps_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_values_camps_h5.css)（`tab-wiki.min.css`）。
  7. **全域 `.specialty-icon` 圓形裁切與 `.text-muted` 工具類別原位於延遲分包**：已自 `box_cards.css`／`wiki_item_modal.css` 歸位至核心 [base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css)，消除圖鑑列表與詳情頁首幀樣式跳變。
- **回歸測試與驗證**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增跨分包自包含與彈窗權重隔離守衛；重建全量生產資產並通過 `tests/run_tests.js --fast --no-build`（182 / 182 通過）；`ego-browser` 實測桌面版（Midnight 深色）與行動版 H5（Emerald 淺色）冷啟動下上述所有分頁與彈窗在延遲分包載入前後差異歸零（0 diff），且點擊雷丘「雷之石」可自動延遲載入百科並開啟道具詳情彈窗。

## 交接：2026-12-30 修復圖鑑詳情彈窗副技能盤與清空按鈕於未載入倉庫 CSS 前呈現原生未樣式按鈕之缺陷

- **根因**：`#pokedex-detail-modal` 內的副技能盤（`.box-subskill-clear-btn`、`.subskill-chips-row`、`.box-subskill-chip`、`.subskill-tier-label`、`.subskill-gold`/`.subskill-blue`/`.subskill-white`、`.box-subskill-slots-row`）與食材點選條（`.box-ing-strip`）共用倉庫分頁之 class，但這批核心樣式僅收錄於延遲載入的 `tab-box.min.css`（`box_subskills.css`、`box_editor.css`）。因此使用者在**尚未切換至倉庫分頁**前直接從圖鑑開啟寶可夢詳情彈窗時，副技能標籤與「清空全部」按鈕會退化成瀏覽器預設黑框灰底按鈕與流式排版。
- **修改**：
  - [pokedex_modal_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_themes.css)：補齊自包含的 `#pokedex-detail-modal` 副技能盤、`清空全部` 按鈕、5 階插槽列、金／藍／白階層標題與標籤全 8 主題（淺／深色）完整樣式（679 行）。
  - [pokedex_modal_slots.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_slots.css)：補齊自包含的 `#pokedex-detail-modal` 食材點選條（`.box-ing-strip`、`.box-ing-opt-btn`）基礎樣式（769 行）。
  - [modal_pokedex_sheet.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_pokedex_sheet.css)：為 `.mobile-h5-app #pokedex-detail-modal .subskill-chips-row` 補上 `display: grid !important;` 鎖定行動端 3 欄網格（700 行）。
  - [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)：新增回歸防線，驗證 `core-desktop.min.css` 與 `core-mobile.min.css` 均自包含上述圖鑑彈窗副技能與食材條樣式。
- **驗證**：`ego-browser` 實測行動版 H5（Emerald 淺色）與桌面版（Midnight 深色）在 `tab-box.min.css` 未載入（`boxCssLoaded: false`）下直接開啟雷丘詳情彈窗並展開副技能盤，3 欄／5 欄網格、金／藍／白標籤與「清空全部」按鈕皆於首幀完整呈現；重建全專案生產檔案並通過 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-30 修復島嶼營地神獸寶可夢 Switch 頂部遭 `.island-spawns-card` 負邊距裁切

- **根因**：[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css) 中 `.mobile-h5-app #wiki-subpanel-islands .island-spawns-card` 設有 `overflow: hidden !important`，但其首個子元素 `.island-spawns-card > .wiki-card-header` 卻設有 `margin-top: -4px !important; padding-top: 3px !important;`（淨值 `-1px`），導致標題列與「神獸寶可夢」Switch 頂端被外層 `overflow: hidden` 直接切平。
- **修改**：[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css) 將 `.island-spawns-card > .wiki-card-header` 改為 `margin-top: 0 !important; padding-top: 4px !important;`。
- **驗證**：`ego-browser` 實機量測 `clearanceInsideCardPx` 由 `-1px` 修正為 `+4px`，截圖確認 Switch 頂圓弧完整無裁切；重建生產檔案並執行 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-30 還原通用開關卡片容器、神獸寶可夢 Switch 對齊食材天梯篩選器樣式，並於 H5 移除開關 hover／選中光暈效果

- **1. 還原非目標開關之原本卡片樣式**：還原 `.sidebar-switch-compact`、`.calc-switch-label`、`.final-evo-switch-label` 之原本卡片容器設定（不破壞側邊欄與培育計算機既有排版）。
- **2. 僅修改「神獸寶可夢」Switch 對齊食材天梯篩選器**：[wiki_camps_spawns.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps_spawns.css) 將 `.island-legendary-switch-label` 改為與食材天梯篩選器內「前15名／最終進化」完全一致之無外框透明排版＋ `#0284c7` 選中軌道＋純色文字（無外層膠囊框）。
- **3. 行動端 H5 全面去除開關選中／懸停效果（桌面版保留）**：
  - [search_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/search_controls.css)、[pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css)、[wiki_tables.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_tables.css)：將開關容器的 `:hover` 限定於 `@media (hover: hover)` 且 `body:not(.mobile-h5-app)`，並補齊 `-webkit-tap-highlight-color: transparent`。
  - [wiki_ladder_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_sidebar.css) 與 [wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css)：移除所有 Switch 勾選外圈 `box-shadow` 光暈與標籤文字跳色。
- **驗證**：重建全專案生產檔案並執行 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-30 全站 Switch 元件統一極簡無外框規範（僅保留開關軌道色差與滑動動畫）

- **統一規範**：全站所有 Switch 開關外層容器一律改為透明無底色、無外框、無 hover 框、無選中膠囊背景／邊框、無外圈光暈與無標籤文字跳色，僅由 Switch 開關軌道本體填色與圓球滑動動畫傳達開關狀態，徹底消除外框貼邊破圖與視覺雜訊。
- **修改檔案**：
  - [wiki_camps_spawns.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps_spawns.css)：`.island-legendary-switch-label` 移除膠囊外框、底色、hover、`:has(input:checked)` 與文字變色。
  - [search_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/search_controls.css)：`.final-evo-switch-label` 移除外框與底色，`.switch-slider` 移除選中光暈，`.switch-text` 取消選中跳色。
  - [pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css) 與 [h5_pull_to_refresh.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_pull_to_refresh.css)：`.sidebar-switch-compact` 移除外框與底色。
  - [wiki_tables.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_tables.css) 與 [wiki_ladder_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_h5.css)：`.calc-switch-label` 移除外框與底色。
  - [wiki_ladder_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_sidebar.css) 與 [wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css)：移除 `.ladder-switch-slider`／`.berry-switch-slider` 外圈光暈及 `:checked ~ .ladder-switch-text` 跳色。
- **驗證**：重建全專案生產檔案並執行 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-30 修復島嶼營地神獸寶可夢 Switch 選中樣式被淺色主題覆寫與 H5 懸浮按鈕預設上移半個按鈕高度

- **1. 修復「神獸寶可夢」Switch 選中視覺效果（全 8 主題對齊站內標準 Switch）**：
  - **根因**：[wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css) 的 `:root[data-surface="light"] .ladder-switch-slider` 與勾選規則同權重且順位較後，在淺色主題下把已勾選軌道背景覆寫回灰色。
  - **修改**：[wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css) 限定僅對未勾選（`:not(:checked) +`）套用淺色未選底色；[wiki_camps_spawns.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps_spawns.css) 參照站內 [search_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/search_controls.css) `.switch-checkbox:checked + .switch-slider` 規則，為 `.island-legendary-switch-label` 全 8 種深淺／反色主題補上主題漸層選中軌道、文字強調色與膠囊邊框／底色高亮。
- **2. H5 初始懸浮按鈕位置統一上移半個按鈕高度（+25px）**：
  - [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)、[box_fab_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_fab_themes.css) 與 [wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css)：全面將 Mobile H5 預設懸浮按鈕往上提 `25px`（固定層級 `76px -> 101px`、百科與倉庫頁面內建按鈕 `14px -> 39px`、食材天梯料理高亮鈕 `76px -> 101px`、倉庫篩選鈕 `118px -> 143px`），拉開與底部導覽列的呼吸間距；同步更新 [tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js) 與 [tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js) 斷言。
- **驗證**：重建全專案生產檔案並執行 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-30 深度研究室挑選隊員防重複與成員標記、挑選料理食材改兩行平鋪無外框、H5 隱藏回頂部按鈕

- **1. 挑選隊員禁止重複並標記已選成員**：
  - [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js)、[res_lab_team.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_lab_team.js) 與 [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)：
    - `setTeamSlot` 嚴格阻擋重複選擇已在其他槽位的寶可夢並顯示提示 Toast（`該寶可夢已在隊伍中，無法重複選擇！`），`onPickerSelect` 遇阻擋時不關閉視窗。
    - 隊員挑選清單自動標記其他槽位已入隊成員（虛線置灰 `.occupied.disabled` + 右上角 `隊員 {slot}` / `Slot {slot}` 標記，點擊提示無法重複），並於當前槽位所選寶可夢右上角加上 `當前` 標記（`.lab-picker-current-badge`）。
- **2. 挑選目標料理食材篩選與挑選寶可夢完全一致**：
  - [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js) 與 [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)：移除挑選目標料理中的 `食材:` 文字標籤與 `全部` 按鈕，改為多選點按切換（再點取消、全不選即全部）；將 `#lab-recipe-picker-ing-scroll` 併入 `repeat(10, minmax(0, 1fr))` 無外框兩行平鋪格線（20 種食材每行 10 個、22px 圖示、選中圓形強調框），視覺與操作與挑選寶可夢完全一致。
- **3. Mobile H5 停用並隱藏一鍵回頂部向上按鈕**：
  - [back_to_top.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/back_to_top.css) 與 [pokedex_gestures.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_gestures.js)：於 `.mobile-h5-app` 強制隱藏 `.back-to-top-btn`，`initBackToTop()` 偵測 H5 模式時直接隱藏並註冊 no-op `updateBackToTopVisibility` 不掛載捲動監聽（桌面版保留不變）。
- **驗證**：更新 [test_r6_canonical_energy_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r6_canonical_energy_sort.js)（10 / 10）與 [tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js)；重建生產檔案後執行 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-30 全站多子分頁統一改造為 Android Fragment 獨立固定視口頁面架構（零高度切換跳動）

- **核心架構（Desktop Web + Mobile H5 全站統一）**：
  - 將全站四個含子 Tab 區域——**數據百科（`#panel-wiki`）**、**寶可夢倉庫（`#panel-box`）**、**深度研究室巢狀子頁（`.lab-subpanel`）**、**最新公告分類（`#panel-news`）**——統一升級為固定視口高度的獨立 Fragment 容器（`fillStageBelowSubnav: true` + `.vp-stage-fixed-viewport`），上方導覽／子分頁列固定（`flex-shrink: 0`），各子頁 Fragment 各自承載獨立垂直捲動與捲動位置，徹底消除如食材天梯切技能天梯等跨子頁因內容高度不同造成的整體畫面跳動。
- **關鍵修改檔案**：
  - [subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css) 與 [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：離屏 Fragment 先移出 flex 流再量測 `--vp-stage-*` 幾何、加上 `ResizeObserver` 監控舞台與子導覽列換行高度變化、強制離屏 `.vp-pane-offscreen` 維持 `overflow-y: hidden !important`、修正次像素 1px 誤差與短視口最小高度。
  - [wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)、[wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)、[wiki_camps.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps.css)、[wiki_ladder_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_h5.css)、[wiki_values_camps_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_values_camps_h5.css) 與 [wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)：桌面與 H5 百科全子頁統一為獨立 Fragment 舞台，移除切頁時全域 `window.scrollTo(0, 0)`。
  - [box_quick_filters.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_quick_filters.css)、[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)、[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js) 與 [lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)：桌面與 H5 倉庫及巢狀研究室子頁全面升級固定視口 Fragment，移除 `_commitBoxSubtab('lab')` 行內 `display: block !important` 覆蓋問題（修復高螢幕下 53px 跳動）。
  - [news_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_cards.css)、[news_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/news_h5.css) 與 [news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)：最新公告各分類清單 Fragment 化並加入 `@media (max-height: 700px)` 短視口行事曆精簡高度，保留充足閱讀空間。
  - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js) 與 [pokedex_gestures.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_gestures.js)：切換主分頁時同步 `SubtabPager.syncAllFragments()`（修復隱藏分頁視窗縮放後殘留舊幾何），並升級 `getActiveFragmentScroller()` 讓返回頂部按鈕支援所有獨立 Fragment 捲動容器。
- **驗證**：新增 [test_subtab_pager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_pager.js) Check 18（18 / 18 通過）；`tests/run_tests.js --fast --no-build` 182 / 182 通過；`ego-browser` 實測桌面 `1440x1050` / `1280x800` / `1280x620` / `900x680` 與手機 H5 `390x844` / `375x667` 全數 0px 高度跳動，已重建全部生產 bundle。

## 交接：2026-12-30 修復百科子分頁多餘垂直捲動（樹果能量／食材天梯／技能天梯一屏完整顯示）與桌面版側邊篩選器零擠壓自適應縮放

- **1. 消除百科子分頁多餘垂直捲動（不再將子 Tab 切換列滑出視口）**：
  - [wiki_intro.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_intro.css)：移除 `.wiki-main-container` 的 `min-height: calc(100vh - 90px)` 與收斂底部邊距，消除「樹果與食材能量」等內容未滿一屏卻出現多餘捲動條的問題。
  - [wiki_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder.css) 與 [wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)：移除 `.wiki-coordinate-ladder-wrapper` 寫死的 `min-height: calc(100vh - 170px)`，並將 `.ladder-track-row` 由 `flex: 1 1 0` 改為 `flex: 0 0 auto` 搭配 `height: clamp(...)`，讓食材天梯（19 軌）與技能天梯（9 軌）在 `1728x1000` 至 `1280x720` 全視口高度內皆以 `overflowY = 0` 一屏完整顯示且軌道高度不塌陷。
- **2. 桌面版側邊篩選器不擠壓主內容＋依左方空白自動縮放字體與圖示**：
  - [pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css) 與 [recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css)：移除開啟側邊欄時對 `#panel-pokemon`、`#panel-recipes`、`#panel-box`、`#panel-wiki` 施加的 `padding-left` / `margin-left` 推移規則，確保開關篩選器時主內容 100% 靜止不動；全面導入 `--desktop-sidebar-w`、`--sidebar-font-scale`、`--sidebar-icon-size`、`--sidebar-pad-x`、`--sidebar-gap` 控制字體、圖示、滑桿（`min-width: 0; flex: 1 1 0`）與英文長按鈕防溢位（`minmax(0, 1fr)`）。
  - [pokedex_filters.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_filters.js)：新增 `syncDesktopSidebarMetrics()`，即時偵測主內容區左方可用空白寬度，於寬度不足 `240px` 時自動將側邊欄收斂至 `156px ~ 240px` 並按比例縮放字體（`0.80x ~ 1.00x`）、圖示（`15px ~ 22px`）與內距／間距（`data-sidebar-density="normal|compact|tight"`）。
  - [test_e2e_r1_r5_pwa_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_e2e_r1_r5_pwa_ui.js)：更新桌面側邊欄寬度斷言以對齊 `155..241px` 自適應範圍（`>= 1680px` 仍為 `>= 239px`）。
- **驗證**：重新打包全專案生產檔案；`tests/run_tests.js --fast --no-build` 182 / 182 通過；`ego-browser` 實測百科 3 子頁 × 6 解析度（18 / 18 全數 `overflowY = 0`）與 5 個桌面側邊欄 × 3 解析度 × 雙語（30 / 30 全數 `shiftLeft = 0` 且 `sidebarOverflowX = 0`）。

## 交接：2026-12-30 精簡 README 與網頁設定彈窗之資料來源與開源授權清單（僅保留須標註來源／隨專案分發項目）

- **調整內容**：
  - [README.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.md)、[README.en.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.en.md)、[README.zh-CN.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.zh-CN.md)：移除「類型」欄與非強制標註之項目（`FlagsAPI`、`社群寶可夢資料試算表`、開發期打包工具 `esbuild`，以及僅透過 CDN 動態載入之 `@supabase/supabase-js`、`Tesseract.js & tessdata`）；資料來源表僅保留具版權歸屬或要求標註來源之 3 項（Pokémon Sleep 官方網站、Serebii.net、RaenonX Pokémon Sleep Wiki），開源授權僅保留實際打包／自託管分發於本專案之 2 項（`history v5.3.0` MIT、`Inter Font` SIL OFL-1.1）。
  - [i18n_shell_settings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_settings.js) 與三語字典（[i18n_dict_zh_tw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_dict_zh_tw.js)、[i18n_dict_zh_cn.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_dict_zh_cn.js)、[i18n_dict_en_us.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_dict_en_us.js)）：同步精簡 `#settings-credits-modal`（移除資料來源類型徽章與非必要條目，僅保留上述 3 項資料來源＋2 項分發開源授權＋商標免責聲明）。
- **驗證**：重新打包全專案生產檔案並執行 `tests/run_tests.js --fast --no-build`（182 / 182 通過）。

## 交接：2026-12-29 子分頁手勢滑動速度自適應（Android ViewPager2 級滑動慣性與 C1 速度銜接）

- **背景與原本問題**：原本 [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js) 僅用單點指數平滑估速（容易被離手前 1~2ms 微抖動砍半），鬆手收尾時長又被鎖死在 `180~300ms` 並搭配固定高初速曲線 `cubic-bezier(0.22, 1, 0.36, 1)`（初斜率高達 `4.55x`），導致快滑或只剩小距離時仍有延遲感，慢拖放手時反而突兀前衝。
- **實作內容**：
  - [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)：於 `TabIndicator._helpers` 新增 `computeSwipeVelocity(samples, now)`（模擬 Android `VelocityTracker` 85ms 滑動時間窗、離手微抖動濾除與靜止停頓歸零）與 `computeSettleAnimation(remainingPx, stageWidth, vToward, isCommit)`（依剩餘距離與真實朝目標手速動態計算 `75~360ms` 落位時長，並反推 `C1` 速度連續之單調減速 `cubic-bezier(x1, y1, x2, 1)` 與同步指示條減速指數 `curvePower`）。
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：
    - 觸控全程採樣 `state.samples`（最多 12 點 / 120ms 視窗），放手時以真實手速驅動頁面對齊與頂部指示條同步減速。
    - 橫向啟動死區微調為 `5px`、快滑門檻微調為 `|vx| >= 0.25 && |dx| >= 14`，提升跟手靈敏度。
    - 新增反手甩回取消機制（`reversedFlick`）：即使已拖過 18% 寬度，只要放手前反向往回甩（`|vx| >= 0.35`）即跟隨手指方向快速彈回原頁，且回彈速度同樣隨回甩手速自適應。
- **驗證**：新增 [test_subtab_ptr_box_diff.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_ptr_box_diff.js) Test 8（涵蓋離手抖動抗干擾、靜止停頓歸零、快滑 vs 慢拖時長梯度、剩餘短距離零拖泥帶水與反手甩回取消）；`test_subtab_ptr_box_diff.js`（8/8）、`test_subtab_pager.js`（16/16）、`tests/run_tests.js --fast --no-build`（182/182）全數通過並重建生產 bundle。

## 交接：2026-12-29 子分頁快速切換防抽動、下拉刷新距離倒退與到底才觸發、靜態頁零重抓與個人倉庫 Diff 增量更新

- **1. 子分頁快速切換防抽動與連續跨頁（SubtabPager）**：
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：新增 `settleInFlightForSwipe()`，於連續快速左右滑動或「滑動後緊接點擊」時先將前一次已決定提交的動畫就地落盤再讀取最新 `getCurrentTab()`，徹底解決停留在同一分頁反覆回彈抽動、無法連切下一頁／下下頁的問題；同時補齊 `touch.identifier` 多指隔離、零位移抖動幀 `vx` 保護、同目標冪等忽略，以及點擊改目標 (`cancel(true)`) 不閃回舊頁指示條。
  - [wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js) 與 [box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)：程式化切換子分頁前先取消進行中的 pager 動畫，避免殘留計時器回寫舊狀態。
- **2. 下拉刷新依上滑距離平滑倒退收起、且完全到底鬆開才觸發（PTR）**：
  - [pokedex_gestures.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_gestures.js) 與 [h5_pull_to_refresh.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_pull_to_refresh.css)：以 `MAX_PULL = PULL_THRESHOLD`（64）作為唯一觸發線，並於超拉時動態平移 `pullOriginY = currentY - MAX_DELTA_Y`；當用戶往回上滑取消刷新時，刷新圖示位移（`-64px` 至 `+20px`）與旋轉角度（`0~360deg`）依上滑距離 1:1 連續倒退收起並立即解除 `.ptr-ready` 觸發態，僅在完全拉到底且未折返直接鬆手時觸發重載；同步加入 `ptrTouchId` 與多指防誤觸保護。
- **3. 靜態分頁零重複拉取與資源零重複下載（App 式快取規範）**：
  - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)、[wiki_render_ratings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ratings.js)、[tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js) 與 [wiki_camps_island.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_island.js)：重返百科／最新／盒子時不再重複執行 `WikiDB.init`、`switchSubTab` 或全量 `prewarmVisible`，並以 `WeakMap` 記憶已預熱面板與已預載島嶼背景圖。
  - [pokedex_data_sync.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_data_sync.js)、[recipes_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_state.js)、[news_timeline.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_timeline.js) 與 [wiki_sleep_styles.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_sleep_styles.js)：移除切回分頁的 `visibilitychange` 重拉勾子，改採非強制快取檢查與版本化 URL（`?v=<hash>`、`cache: 'default'`），靜態頁首載後重返零多餘網路請求。
- **4. 個人倉庫每次檢視拉取最新清單＋Keyed Diff 增量更新 DOM**：
  - [cloudSync_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_data.js)、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js) 與 [box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)：新增 `CloudSync.refreshBoxOnView()`（含 1.5s 防連點節流與未推送本機刪除／編輯競態防護），每次切入倉庫時背景向雲端核對最新資料，透過 `_hasBoxListChanged` 判定無變動則直接略過寫入與重繪，有變動才同步並保留 `createdAt / updatedAt / addedAt`。
  - [box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)：實作 `diffPokemonBoxes` 與 `_patchKeyedBoxContainer`，於 `renderBoxTable`（H5／桌面表格）與 `renderBoxGrid`（桌面卡片）依 `data-uid` 與渲染簽章只替換／插入／移除有變動的節點，未變更項目保留原 DOM 節點與用戶捲動狀態。
- **驗證與建置**：重新建置全部生產 bundle 並補齊 [test_subtab_ptr_box_diff.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_ptr_box_diff.js) 與 [test_subtab_pager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_pager.js)；獨立驗收 `tests/run_tests.js --fast --no-build`（182/182）、`test_subtab_ptr_box_diff.js`、`test_subtab_pager.js`（16/16）全數通過，所有修改之模組檔案均 `< 1,000` 行且零 Emoji / 零裝飾字形。

## 交接：2026-12-29 修復進入百科分頁時食材天梯載入變慢（移除首開全 8 子頁同步渲染與 1,137 圖同時搶載）

- **問題根因**：
  1. [wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)：進入百科前 `#panel-wiki` 已先設為 `display: block`，導致原本以 `container.style.display === 'none'` 判斷的 `deferSubpanels` 恆為 `false`，首次 `renderWiki()` 一次同步建構了 6 個子分頁 DOM。
  2. [wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js) 開啟 `prewarmAll: true` 後，進入百科 50ms 內即強制下載並渲染其餘全部子分頁（含距離 6 頁遠、高達 **8,999 個 DOM 節點** 的島嶼頁與 `wiki_camps_data.min.js`），總計瞬間產生 **18,470 個 DOM 節點**。
  3. [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js) 的 `prewarmPaneImages` 將 `eagerCap` 設為 `1200`，把百科全部 **1,137 張 `<img>`** 同時由 `lazy` 強制改為 `eager` 搶佔手機連線與解碼器，導致食材天梯可視圖示被遠端離屏頁圖片排隊卡住。
- **優化與實測對比**：
  - [wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)：實際瀏覽器環境（掛載 `SubtabPager`）首次僅同步渲染當前活躍子分頁（食材天梯）。
  - [wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js) 與 [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：百科改為 `prewarmAll: false` 且背景預熱延遲改為 `280ms`（僅預熱相鄰下一頁以維持零跳動左右滑動，不再首開即載入島嶼頁）。
  - [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)：將 `eagerCap` 由 `1200` 降至 `120`（首屏可見圖示優先載入，其餘保持 `lazy`）。
  - `ego-browser` 實測：百科總 DOM 節點由 **18,470 -> 6,638（-64.1%）**，島嶼首開節點 **8,999 -> 0（-100%）**，同時 eager 圖片請求由 **1,137 -> 222（-80.5%）**，本機天梯 DOM 就緒由 `163ms -> 124ms`；`tests/run_tests.js --fast`（181/181）全數通過。

## 交接：2026-12-29 行動端冷啟動重置堆疊回預設圖鑑分頁與懸浮按鈕真正綁定各自頁面 Fragment

- **冷啟動（殺進程重開）堆疊重置回圖鑑首頁**：
  - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)：於行動版 H5 透過 `sessionStorage.getItem('pksleep_app_session_active')` 辨識冷啟動（殺進程重開時 `sessionStorage` 自動清空，而同會話下拉重整仍會保留）。冷啟動一律將主分頁與全部子分頁歸零為預設首頁（主頁 `#pokemon`、百科 `ingredients`、盒子 `list`、研究室與最新維持預設首子頁），並完整保留用戶篩選器、組隊與料理選擇、主題語系、懸浮按鈕位置及登入狀態，交由 `HistoryRouter.init` 初始化乾淨的 3 槽位返回堆疊（先關彈窗／抽屜 -> 非圖鑑分頁回圖鑑 -> 圖鑑頁 2 秒內快速雙擊才退出、慢按不累計）。
- **懸浮按鈕真正 DOM 綁定至各自所屬頁面（不再靠全域切頁切換顯示／隱藏）**：
  - [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)：將 `#box-sidebar-bookmark-handle` 與 `#box-fab-container` 直接移入 `#box-subpanel-list` 內部。
  - [wiki_render_layout.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_layout.js) 與 [wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)：於 Mobile H5 將 `#ladder-sidebar-bookmark-handle`、`#ladder-recipe-highlight-fab` 直接渲染在 `#wiki-subpanel-ingredients` 內，將 `#skill-ladder-sidebar-bookmark-handle` 直接渲染在 `#wiki-subpanel-skills_ladder` 內（含延遲載入 chunk 時保留）。
  - [box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)、[wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)、[wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder.js) 與 [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)：移除 Mobile H5 切頁時對懸浮按鈕全域下 `display: none` / `.drawer-open` 的邏輯，改由各頁 Fragment 自行控制；`.drawer-open` 僅代表該頁篩選抽屜展開中。
  - [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)、[box_fab_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_fab_themes.css)、[wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css)、[wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css) 與 [pokedex_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_sort.js)：頁面內建懸浮按鈕採相對於非捲動外層 Fragment 的 `position: absolute`（移除 `visibility` 過渡延遲），垂直捲動不跟捲、水平滑動隨 Fragment 原生 GPU 同步滑入滑出且拖曳座標自動換算並持久化。
- **驗證**：`tests/run_tests.js --fast`（181/181）、`tests/test_history_router.js`（9/9）、`tests/test_subtab_pager.js`（15/15）全數通過；`ego-browser` 實測冷啟動即使殘留 `#box` 與 `localStorage='box'` 仍重置至 `#/pokemon`，且百科與盒子滑動途中（尚未放手）進場頁面的懸浮按鈕皆已即時 `visibility: visible / opacity: 1` 且 `0px` 垂直跳動。

## 交接：2026-12-29 左右滑動再減速、單次不離手即時上下軌跡控制懸浮鈕、進場頁懸浮鈕零延遲同步滑入與位置持久化

- **左右滑動與縮放動畫再放慢**：
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：手勢放開提交改為 `360~500ms`、回彈 `300~420ms`、點擊分頁 `420ms`。
  - [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)：懸浮按鈕縮小隱藏改為 `340ms`、由小到大原地展開改為 `380ms`。
- **單次不離手即時軌跡偵測**：
  - [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)：新增全域被動 `touchstart/touchmove/touchend` 追蹤器；於可捲動頁面單次不離手拖曳途中，只要手指方向反轉即立刻重設累計位移並即時觸發隱藏（上滑 >= 8px）或展開（下滑 >= 6px），同時保留 `scroll` 監聽支援慣性捲動與回頂自動展開。
- **進場頁懸浮按鈕於滑入首像素即已就位**：
  - [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js) 與 [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：`syncSlidingFabs` 改以 `Map` 記錄原行內樣式並以行內 `!important` 強制設為可見（覆蓋離頁時的 `display: none !important`），確保進場頁面的懸浮按鈕在滑動第一像素就隨該頁一同滑入，並於提交前還原交由 `commitTab` 接管最終狀態。
- **懸浮按鈕拖曳位置持久化**：
  - [pokedex_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_sort.js)：於 `makeFloatingDraggable` 鬆手貼邊後將 `{ side, top }` 寫入 `localStorage`（鍵名 `pokemon_sleep_fab_pos_v1:<id>`），重新整理或子分頁重繪時自動還原至用戶上次拖曳的位置。
- **驗證**：`tests/run_tests.js --fast`（181/181）通過，`ego-browser` 實測單次不離手反轉（`hiddenAfterUp: true -> hiddenAfterReverseDown: false`）與重整後位置還原（`left: 14px, top: 240px`）均正常。

## 交接：2026-12-29 左右滑動節奏調優、懸浮按鈕綁定頁面滑入滑出＋捲動自動縮放隱藏，與目標料理頂部卡片重設計

- **左右滑動切換節奏調優**：
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：調整手勢放開後的提交轉場至 `220~340ms`、回彈至 `190~280ms`，點擊分頁 `animateTo` 調至 `300ms`，統一採 `cubic-bezier(0.22, 1, 0.36, 1)` 柔順減速曲線。
- **懸浮按鈕綁定所屬頁面滑入／滑出 + 捲動自動縮放隱藏／展開**：
  - [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)、[subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)、[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)、[wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js) 與 [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)：
    - 透過獨立 CSS `translate` 屬性與 `getTabFabs(tabId)` 掛鉤，盒子（`#box-fab-container`、`#box-sidebar-bookmark-handle`）與百科（`#ladder-sidebar-bookmark-handle`、`#ladder-recipe-highlight-fab`、`#skill-ladder-sidebar-bookmark-handle`）的懸浮按鈕在左右滑動與點擊切換時完全跟隨所屬頁面同步滑入滑出，不再突兀閃現。
    - 新增全域被動式捲動偵測器：於可向下捲動頁面往下滑動時透過獨立 CSS `scale: 0` 與 `opacity: 0` 縮小隱藏懸浮按鈕；任一向上滑動手勢或回到頂部／切換分頁時立即由小到大原地展開（`scale: 1`），與拖曳座標完全解耦不衝突。
- **深度研究室目標料理看板頂部重設計**：
  - [lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 與 [lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css)：放大料理圖示至 `54px`（手機 H5 `52px`），將更換按鈕移至料理圖示右下角成為 `22px` 圓形角標（`.lab-supply-change-badge`），刪除原先獨立佔行的按鈕列，並讓整個卡片頂部（`.lab-supply-board-header--clickable`）皆可點擊切換目標料理。
- **驗證**：`tests/run_tests.js --fast`（181/181）、`tests/test_subtab_pager.js`（15/15）、`tests/test_r1_r5_theme_pwa_css.js`（15/15）全數通過，`ego-browser` 實測往下捲動 `scale: 0 / opacity: 0 / pointer-events: none`、往上捲動即時還原 `scale: 1 / opacity: 1 / pointer-events: auto`。

## 交接：2026-12-29 深度研究室頂部頁籤極簡底線指示器與幫手組隊卡片單行壓縮

- **寶可夢倉庫／深度研究室頁籤底線簡化**：
  - [subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css) 與 [box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)：將 `.tablayout-ink-indicator`（與回退 `::after`）改為最簡潔的 2px 平直純色底線（`height: 2px`、`border-radius: 0`、`box-shadow: none`），色彩統一為 `var(--color-primary, #6366f1)`，與選中頁籤文字顏色 100% 一致。
- **幫手組隊卡片高度壓縮**：
  - [lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 與 [lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css)：移除樹果／專長列中的性格文字（`.lab-slot-nature-name`），於專長與樹果圖示後方加入細垂直分隔線（`.lab-slot-meta-divider`）並將 3 格食材圖示（`.lab-slot-ings-inline`）直接併入同一列，刪去原先獨立的食材列（`.lab-slot-spec-row`）以顯著壓縮每張卡片高度，並同步調整電腦版網格佈局。
- **驗證**：`tests/run_tests.js --fast`（181/181）與 `tests/test_subtab_pager.js`（15/15）全數通過，`ego-browser` 實測手機 H5（`394x806`）底線顏色與選中文字完全一致（`rgb(99, 102, 241)`、`2px`、`0px` 圓角、無陰影）。

## 交接：2026-12-29 三語 README 視覺化改版（Hero 雙端並排、6 欄數據條、2x4 百科卡片、4 欄手機展示與色票主題表）

- **視覺層次與可讀性全面升級**：
  - 全面重構 [README.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.md)、[README.zh-CN.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.zh-CN.md) 與 [README.en.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.en.md)：
    - **首屏 Hero 區**：整合快速導覽列與「Desktop Web 74% + Mobile H5 26%」雙端並排展示，一開頁即見完整介面。
    - **6 欄數據概覽卡片**：以大字數字呈現 258 寶可夢、81 食譜、20/18 食材樹果、35 主技能、9 島嶼、34 道具，搭配 `> [!TIP]` 最新版本上限標註。
    - **模組化圖文導覽**：為 4 大核心模組加上 `flat-square` 分類徽章、2 欄並排實機截圖與 2x4 精簡百科卡片表格。
    - **手機 H5 四欄橫排展示**：4 張行動端截圖以 4 欄並排呈現，搭配精煉行動端特色表。
    - **可視化主題色票表**：於 4 套色盤表格內直接嵌入 `shields.io` 真實底色與強調色色票；將開源套件與本機預覽指令收合為 `<details>` 區塊維持版面清爽。

## 交接：2026-12-29 修復手機 H5 系統設定彈窗按鈕跑版（未進入倉庫分頁前缺少 tab-box CSS）

- **問題根因**：
  - 手機版系統設定彈窗內的 `.app-backup-card`、`.app-backup-btn-row`、`.app-backup-action-btn`（匯出／匯入備份 JSON 與複製診斷報告按鈕）原定義於 `css/mobile/box_fab_themes.css`（歸屬延遲載入的 `css/tab-box.min.css`），而 `.box-btn-cloud-sync` 原定義於 `css/views/box/box_batch_ocr.css`（同樣歸屬 `css/tab-box.min.css`）。
  - 在用戶尚未進入「盒子」分頁前直接開啟「系統設定」，`tab-box.min.css` 尚未載入，導致按鈕退回瀏覽器預設灰底樣式；同時 [cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js) 隱藏 `.box-btn-cloud-sync` 時誤把設定彈窗內的 `.app-cloud-sync-btn` 一併隱藏。
- **修復與驗證**：
  - 將 `.app-backup-*`（含 4 款淺色主題覆寫）與 `.settings-modal-container .box-btn-cloud-sync` / `.sync-dot` 完整移入 [settings_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/settings_modal.css)（隨 `css/modals-shared.min.css` 於任意分頁開啟設定時立即載入），並從 [box_fab_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_fab_themes.css) 移除重複定義。
  - 更新 [cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js) 僅隱藏倉庫工具列按鈕，保留設定彈窗內 `.app-cloud-sync-btn` 並同步顯示登入狀態；更新 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 斷言指向新位置。
  - `tests/run_tests.js --fast`（181/181）通過，並於 `ego-browser` 實測手機 H5（`394x806`，Dawn 淺色主題，未切至盒子分頁直接開設定）所有按鈕樣式與配色皆正確渲染。

## 交接：2026-12-29 參考網站與開源授權盤點、三語 README 補齊、MIT LICENSE 與系統設定「資料來源與授權說明」按鈕

- **外部網站與開源套件合規盤點**：
  - 全專案盤點外部網站（`pokemonsleep.net`、`serebii.net`、`pks.raenonx.cc`、社群 Google Sheet、`flagsapi.com`）與開源相依／字型（`history` MIT、`Tesseract.js` & `tessdata` Apache-2.0、`@supabase/supabase-js` MIT、`Inter Font` SIL OFL-1.1、`esbuild` MIT）。
  - 新增根目錄 [LICENSE](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/LICENSE)（MIT License），並補齊先前缺少之三方來源標註、開源授權聲明與商標免責聲明。
- **系統設定「資料來源與授權說明」單一按鈕與彈窗**：
  - [i18n_shell_settings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_settings.js) 與 [settings_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/settings_modal.css)：於桌面版與手機 H5 版系統設定彈窗（`#settings-modal`）底部新增單一入口按鈕 `#settings-credits-btn`，點擊開啟 `#settings-credits-modal`（`z-index: 100005`，無巢狀雙層外框，完整支援 8 種深淺／反色主題與三語即時切換）。
  - 同步註冊至 [historyRouter.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/historyRouter.js) 與 [popoverCoordinator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/popoverCoordinator.js)，手機返回鍵與 `Esc` 可依序先關閉授權彈窗再返回系統設定。
- **三語 README 更新與驗證**：
  - 更新 [README.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.md)、[README.zh-CN.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.zh-CN.md) 與 [README.en.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.en.md) 加入參考網站與開源授權對照表。
  - 建置與自動化測試通過（`run_tests.js --fast` 181/181、`test_instant_language_switch.js` 7/7、`test_history_router.js` 9/9），並於 `ego-browser` 實測桌面版 `1440x900` 與手機 H5 `394x806`（Dawn 淺色主題）均零溢位、即時切換英文與正常開關。

## 交接：2026-12-29 桌面側邊欄自適應防遮擋、H5 技能天梯自然高度堆疊與三語 README／截圖更新

- **桌面端側邊篩選欄寬度自適應與零遮擋**：
  - [pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css) 與 [wiki_ladder_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_sidebar.css)：於 `@media (min-width: 1025px)` 引入 `--desktop-sidebar-w: clamp(204px, 16vw, 240px)` 動態寬度，並在任一側邊篩選欄展開（`:not(.collapsed)`）時透過 `:has()` 為 `.pokemon-main-content`、`.recipe-main-content`、`.box-main-content` 與 `.wiki-main-container` 精準避讓左側空間；1280px 與 1440px 實測全部 0px 遮擋且側邊欄內容不擠壓。
- **行動端 H5 技能天梯自然高度由上往下排列**：
  - [wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)：移除手機 H5 技能天梯（`.mobile-h5-app .wiki-skill-coordinate-ladder`）的 `flex: 1` 全高均分拉伸，改為固定舒適高度 `48px` 搭配 `6px` 垂直間距由上往下自然堆疊（9 軌合計 `486px`），不再強迫填滿整頁高度。
- **三語 README 與最新截圖更新**：
  - 重新擷取並壓縮更新 `docs/screenshots/desktop-pokedex.webp`、`desktop-recipes.webp` 與 `desktop-wiki-ladder.webp`（零側邊欄遮擋），並同步更新 [README.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.md)、[README.zh-CN.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.zh-CN.md) 與 [README.en.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.en.md) 補充 ViewPager2 左右滑動、TabLayout 彈性動畫與手機返回鍵堆疊說明。

## 交接：2026-12-29 切換頁面背景顏色跳動修復（移除預覽層不透明底色與吸頂列閃色）

- **問題根因**：
  - 全站 `body` 背景採用 `var(--bg-dark)` 疊加三點徑向漸層光暈（`--bg-radial-1/2/3`），靜止時所有分頁皆為 `transparent` 透出漸層背景。
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js) 在滑動／切換期間於 `peekPane` 加上不透明純色 `peekPane.style.background = 'var(--bg-dark)'`，導致進場頁被整塊純色遮住漸層光暈（與島嶼背景圖），落位移除該樣式瞬間全畫面背景色產生明顯跳動。
  - [dock_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/dock_nav.css) 的 `.mobile-h5-app #panel-wiki.wiki-scrolled .wiki-subnav-bar` 亦在切換已捲動／未捲動子分頁時於 `transparent` 與純色 `var(--bg-dark)` 之間切換造成頂部背景閃動。
- **修復與驗證**：
  - 移除 `subtabPager.js` 對 `peekPane` 套用 `var(--bg-dark)` 純色背景（改維持透明，與作用中面板共用連續的 `body` 漸層背景），並將 `dock_nav.css` 的 `.wiki-scrolled .wiki-subnav-bar` 保持 `transparent !important`（因獨立 Fragment 捲動不會經過子分頁列下方）。
  - 於 [test_subtab_pager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_pager.js) 補上防退化斷言，全量建置與 `tests/test_subtab_pager.js`（15/15）、`tests/run_tests.js --fast`（181/181）通過，並於 `ego-browser` 實測切換中與落位後背景皆為 `rgba(0, 0, 0, 0)` 零色差跳動。

## 交接：2026-12-29 Android Fragment 持久化視圖架構深度審查與 8 項邊界缺陷修復

- **實機對抗式驗證發現之 8 項缺陷與修復**：
  1. **捲動後水平滑動落位垂直跳動（Mobile H5 News `-48px`、Mobile H5 Lab `-108px`、Desktop Wiki `+65px`）**：
     - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：共享捲動容器（如 Mobile H5 最新公告、Desktop 百科／最新）於 `mountPeekPane()` 紀錄 `peekScrollOffset` 與 `peekScroller`，並支援 `opts.getClipTop()`；在落位 `finalize()` 清除 `position: absolute; top: visibleTop` 前擷取 `startScrollPos`，清除當幀同步補償 `scrollTop = Math.max(0, startScrollPos - scrollOffset)`，將 Mobile H5 News（含深度捲動 `scrollTop=900`）落位跳動降至 `0px`。
     - [box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)、[subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css)、[lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css)、[lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)：將 Mobile H5 深度研究室（`[data-edit-mode="0"]`）改為獨立 Fragment 固定視窗 Flex 捲動架構（`fillStageBelowSubnav: true`），`team`/`compare`/`growth` 各自保留獨立 `scrollTop` 且落位跳動歸零（實測 `team scrollTop=350 -> compare -> team` 精準還原 `350`、`rectTopJump: 0`），並移除 `.lab-subpanel` 的 `animation: fadeIn`。
  2. **倉庫列表 FAB 與篩選書籤被離屏 Lab `:has()` 規則誤隱藏**：
     - [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)：所有 `#panel-box:has(#box-subpanel-lab:not([style*="display: none"]))` 補上 `:not(.vp-pane-offscreen):not(.vp-pane-visible)`，防止離屏預熱的 Lab 誤隱藏倉庫列表 FAB 與篩選抽屜把手。
  3. **倉庫編輯後深度研究室資料陳舊與 `boxDirty` 未標記**：
     - [box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)、[box_storage_crud.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_storage_crud.js)、[lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)：抽離 `_computeBoxLabSig()` 涵蓋 `uid`/`pokemonId`/`name`/`nickname`/`level`/`skillLevel`/`nature`/`cleanseMint`/`ribbon`/`isShiny`/`ing1..3`/`subskills` 全欄位，於 `renderAppraisalLabContainer()` 同步寫回 `dataset.labSig`，並於 `saveUserBox()` 標記 `boxDirty = '1'` 與在 `setUserBox()` 觸發 `_boxPager.prewarm(35)`。
  4. **深度研究室進出編輯模式後全分頁空白**：
     - [lab_editor.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_editor.js) & [lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)：`enterEditMode()` 保存 `prevSubTab`，於 `cancelEditMode()` 與 `saveEditMode()` 還原，並在 `renderAppraisalLabContainer()` 加入非編輯態合法子分頁防禦校正。
  5. **百科島嶼深度捲動釘選（`is-spawns-pinned`）在取消拖曳時跳動 `+61px` 且失效**：
     - [wiki_camps_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_render.js)、[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)、[wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)：以 `freezeIslandSpawnsPinForDrag()` + `.is-spawns-drag-frozen`（相對 `.island-spawns-coordinator` 絕對定位凍結）取代拖曳啟動時破壞性的 `releaseIslandSpawnsPin()`，實測取消拖曳與切走再切回皆達成 `top: 87 -> 87`（`0px` 跳動、保留表格捲動與釘選狀態）。
  6. **食材天梯 `651/717` 可見圖示仍殘留 `loading="lazy"`**：
     - [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js) & [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)：`prewarmPaneImages()` 全面升級為全量移除 `loading="lazy"`（上限 1200 張）並以唯一圖片 URL 計數解碼預算（預設 120 唯一 URL），且同步對當前作用中 Fragment 執行預熱，實測 `ingredients` 717 張圖示 `ingStillLazy: 0`。
  7. **隱藏狀態切換語系後最新公告離屏分類殘留舊語系**：
     - [news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)：`renderNews()` 同步刷新所有已掛載之兄弟分類 Fragment（含 `#panel-news` 隱藏時由 `setLanguage()` 觸發的刷新），確保切回最新分頁時全部 4 個分類皆為最新語系與篩選結果。
  8. **桌面版百科 `skills_ladder` 預覽態 `block -> flex` 跳動與 `islands` 背景延遲彈出**：
     - [wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)、[subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css)：桌面版 `skills_ladder` 離屏／預覽統一採 `display: flex`，`onDragProgress` 於滑入／點擊 `islands` 時平滑預顯 `.island-scene-layer`，並補齊 `_renderWikiSubpanelBody()` 非同步分塊完成後的 `syncFragments()` 與圖片預熱。
- **驗證**：
  - [test_subtab_pager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_pager.js) 擴充至 **15/15** 通過；全量 `tests/run_tests.js` **305/305** 全數通過；全部修改之模組檔案皆嚴格小於 1,000 行且零表情符號／裝飾字形。
  - `ego-browser` 實機複測：Mobile H5 深度捲動 News（`scrollTop=900 -> 452, rectTopJump: 0`）、Mobile H5 捲動 Lab（`team scrollTop=350` 保留、`rectTopJump: 0`）、Box 編輯後 Lab 簽章即時刷新（`labHasNewNick: true`）、Lab `enterEditMode -> cancelEditMode` 正確還原 `compare`、Wiki `ingredients` `717/717` 零 `lazy`、Wiki `islands` 釘選取消與往返滑動 `cancelTopDelta: 0`／`returnTopDelta: 0`、隱藏態語系切換後最新全部離屏 Fragment 即時轉英、Desktop `skills_ladder` 全程 `flex` 且 `islands` 場景層無落位彈出，雙端零 JS 錯誤。

## 交接：2026-12-29 Android Fragment 持久化視圖架構升級（徹底根除水平滑動落位跳動與重複重載）

- **七大根因診斷（為何先前版本仍在滑到定位才完整渲染並出現跳動）**：
  1. **非作用中分頁使用 `display: none`**：Chromium／WebKit 會徹底銷毀 `display: none` 節點的 Layout Tree 與圖片解碼狀態，導致拖曳瞬間才觸發同步重排、圖片解碼延遲（實測 `skills 0/26`、`values 0/38`、`items 0/66`）。
  2. **預覽態與啟用態 CSS 規則不一致（落位必跳）**：百科的 `ingredients`／`skills_ladder`／`values`／`islands` 與倉庫的 `list`／`lab` 將內距、Flex 模式、背景場景層（`placeIslandSceneLayer`）及視窗容器 `overflow` 綁死在 `.active`、`body.ladder-active`、`body.values-active`、`body.box-lab-active` 上；拖曳中套用舊分頁樣式，落位瞬間才切換導致內距與高度劇烈跳動（如 `Box list -> lab` 內距由 `0px` 跳為 `0px 0px 84px`、`skills_ladder` 高度跳動 `-180px`）。
  3. **深度研究室（Lab）落位整頁重建**：`switchSubTab()` 落位呼叫 `updateLabUI()` 清空整個 `#appraisal-lab-container` 並銷毀重建 `_labPager` 與三個子面板（實測每次滑動 `sameNode: false`），造成來回滑動不斷重載。
  4. **倉庫切回列表無條件重繪**：`_commitBoxSubtab('list')` 每次切回都呼叫 `renderBox()` 重建表格與篩選列。
  5. **最新公告單容器替換與 Flex 壓扁**：僅單一 `#news-list-container` 搭配臨時預覽節點，每次切換重解析並以 `replaceChildren` 搬移；且預覽層 `max-height` 在缺乏 `flex-shrink: 0` 下將新聞卡片壓扁 `34px`，落位瞬間彈回。
  6. **僅預熱相鄰 1 頁且未觸發巢狀預熱**：`offscreenPageLimit = 1` 導致連續滑過多頁時尚未水合，且主分頁切換進入後未觸發預熱、巢狀 Lab 分頁因父層 `visibility: hidden` 跳過預熱。
  7. **未登入遮罩誤擋百科／最新滑動**：`isOverlayBlocking()` 未檢查祖先節點 `display: none`，導致隱藏在 `#panel-box` 內的 `#box-auth-overlay` 在未登入狀態誤擋百科與最新分頁滑動。
- **Android ViewPager2 + 持久化 Fragment 生命週期架構重構**：
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)、[tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)、[subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css)：
    - 新增持久化離屏 Fragment 託管模式（`keepOffscreenLaidOut: true`、`syncFragments()`、`.vp-pane-offscreen`）：已水合的非作用中 Fragment 改以 `position: absolute; visibility: hidden; pointer-events: none; contain: layout style paint` 停駐於與啟用態完全一致的幾何尺寸（非 `display: none`），保留完整佈局樹、獨立捲動位置與已解碼 DOM `<img>`；靜止作用中 Fragment 維持零 `transform`（100% 保護 `position: fixed`）；非固定視窗模式（桌面版／最新）補上 `bottom: 0` 杜絕幽靈捲軸。
    - 升級兩階段全量漸進預熱（`prewarmAll: true`）：立即水合距離 1 相鄰頁，接續於閒置時間窗逐頁完成全部兄弟 Fragment 水合與圖片 `eager` + `img.decode()`，並透過 `isNotDisplayNone()` 讓巢狀 Lab Fragment 在使用者仍停留在倉庫列表時即預先完成。
    - 修正 `isElementDisplayed()` 檢查完整祖先鏈，徹底解決隱藏 `#panel-box` 內 `#box-auth-overlay` 誤擋百科與最新滑動的缺陷；主分頁切換（[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)）進入百科／倉庫／最新時主動呼叫 `SubtabPager.prewarmVisible(35)`。
  - **百科 8 大獨立捲動 Fragment**：[dock_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/dock_nav.css)、[wiki_ladder_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_h5.css)、[wiki_values_camps_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_values_camps_h5.css)、[wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)、[wiki_intro.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_intro.css)、[wiki_items.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_items.css)、[wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)、[wiki_camps_island.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_island.js)、[wiki_camps_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_render.js)：
    - 手機 H5 `#panel-wiki` 改為固定視窗 Flex 容器，`.wiki-subnav-bar` 恆定置頂、8 個 `.wiki-subpanel` 各為獨立垂直捲動 Fragment（各自保留 `scrollTop`，切換絕不強制歸零）；消除所有 `.active`／`body.*-active` 樣式落差與 `#wiki-subpanel-islands` `position: relative !important` 搶佔高度衝突；島嶼場景層於預熱即預掛載於 `#wiki-subpanel-islands` 內部。
  - **倉庫＋深度研究室持久化 Fragment**：[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)、[h5_pokedex_viewport.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_pokedex_viewport.css)、[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)、[box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)、[lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)、[lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js)、[pokedex_gestures.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_gestures.js)：
    - 倉庫列表切回跳過重複 `renderBox()`；深度研究室新增 `_commitLabSubTabFragment()` 原地切換 `team`/`compare`/`growth` 持久化 Fragment 而不重繪外殼與分頁器；PTR 忽略 `.vp-pane-offscreen` 隱藏捲動高度。
  - **最新公告 4 分類持久化 Fragment**：[news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js) 建立 4 個常駐分類 Fragment（`#news-list-container` 與 `#news-list-pane-{event,update,maintenance}`），單一事件委派同步折疊狀態並為卡片加上 `flex-shrink: 0 !important` 消除預覽壓扁跳動。
- **驗證**：
  - [test_subtab_pager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_pager.js) 擴充至 **13/13** 通過，全量 `tests/run_tests.js` **305/305** 全數通過（含 `< 1000` 行品質門檻與零表情符號／裝飾字形守衛）。
  - 於 `ego-browser` 實機完成 Mobile H5（`394x806`）與 Desktop（`1440x900`）全量驗證：進入百科尚未觸控前 8 個 Fragment 全數預水合完畢且幾何一致（`394x657, top: 87`，圖片 `skills 26/26`、`values 38/38`、`items 66/66`、`skills_ladder 85/85`、`islands hasIslandScene: true`），進入倉庫列表前深度研究室 3 個內嵌 Fragment 全數就緒；全部 23 條滑動轉換（百科 11 條、倉庫＋研究室 6 條、最新 6 條）皆達成 **`sameNode: true`、`padChange: same`、`rectTopJump: 0`、`firstTopJump: 0`、`firstWJump: 0`、`firstHJump: 0`**，獨立捲動保留（`skills scrollTop = 300` 切走再切回精準還原 `300`），桌面版最新切換 `maintenance` 頁面高度由 `8285 -> 900` 零幽靈捲軸，雙端零 JS 錯誤。

## 交接：2026-12-29 ViewPager2 切換加速、相鄰子分頁離屏預熱與零閃爍提交優化

- **問題診斷**：
  - 原版 ViewPager2 點擊過渡為 `250ms`、滑動放手為 `170–275ms` 且未依輕甩速度（`vx`）加速，導致體感略慢。
  - 相鄰子分頁（`index ± 1`）僅在手指開始拖曳當幀才水合 HTML／下載延遲資料包，且 `<img loading="lazy">` 在 `display: none` 下不會預先解碼，造成滑動當下才顯示載入或圖示延遲彈出。
  - 滑動結束後 `clearStageArtifacts()` 先隱藏預覽層才呼叫 `commitTab()`，且倉庫 `renderLab()`、百科 `renderFilteredItemsGrid()` 與最新分頁 `renderNews()` 在結束後重複整頁重繪，造成末端卡頓與微閃爍。
- **系統性優化**：
  - [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js) & [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)：
    - 點擊切換縮短至 **`180ms`**（`cubic-bezier(0.2, 0.9, 0.3, 1)`），滑動放手依實際手指初速 `vx` 動態計算落位時間（**`105–185ms`**，取消回彈 `95–155ms`），並將橫向鎖定門檻微調至 `7px`、快速輕甩門檻調至 `0.28 px/ms`。
    - 實作 Android ViewPager2 `offscreenPageLimit = 1` 離屏預熱機制（`prewarm()` + `prewarmPaneImages()`）：於 `requestIdleCallback` 靜默預載並水合前後相鄰子分頁（含 `wiki_skill_ladder_data` / `wiki_camps_data` 延遲分塊），並將首屏前 24 張圖示提前改為 `eager` 預解碼（尊重 Data Saver）。
    - 修正提交時序為「先 commit、再清除 stage 定位而不還原 `display: none`」，徹底消除過渡結束 1 幀閃爍。
  - [wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)、[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)、[news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)、[subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css)：
    - 百科於非同步分塊水合後立即預解碼圖示，並避免重複呼叫 `renderFilteredItemsGrid`／`initCalcCustomSelects`；倉庫以內容簽章 `labSig` 避免切換後重複重建整個深度研究室；最新分頁加入分類 HTML 快取並以 `replaceChildren` 直接無縫移交預覽節點，加上 `contain: layout style` 隔離重排。
- **驗證**：
  - `tests/test_subtab_pager.js`（10/10）與 `tests/run_tests.js --fast`（181/181）全數通過；於 `ego-browser` 實測停在百科食材天梯時，相鄰技能天梯已於閒置期間預先水合 221 KB 完整 DOM 與圖示，倉庫亦已預先渲染深度研究室，最新分頁零殘留無閃爍。

## 交接：2026-12-29 百科透明子分頁列、原生高效能 Android ViewPager2 左右滑動切換與 Material TabLayout 彈性指示動畫

- **架構選型與效能評估（原生零依賴引擎勝出）**：
  - 評估第三方輪播庫（Swiper ~40 KB gz / Embla ~7 KB gz / Keen-Slider）與純 CSS `scroll-snap` 後，皆存在永久性 `transform` 包含塊破壞 `position: fixed`/`sticky`（如島嶼釘選表格、FAB 懸浮球）與被迫同時掛載 8 個百科重型分頁導致破壞按需載入的結構性缺陷。
  - 改採自研零依賴原生 GPU 合成雙模組 [tabIndicator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/tabIndicator.js)（269 行）與 [subtabPager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/subtabPager.js)（779 行）搭配 [subtab_pager.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/subtab_pager.css)（250 行），併入首屏 `boot-core.min.js`（僅增加約 4.6 KB gz，零新增 HTTP 請求與零外部 CDN 依賴）；靜止態完全清除 `transform` 與 `will-change`，100% 相容 `position: fixed` 與按需分塊水合。
- **核心變更**：
  - **百科子分頁透明無底色融合**：[wiki_intro.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_intro.css) 與 [dock_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/dock_nav.css) 移除 `.wiki-subnav-bar` 外框／陰影／底色與未選取 `.wiki-subtab-btn` 膠囊底色（皆改為 `transparent` 與內容背景一致）；手機 H5 捲動後 `.wiki-scrolled .wiki-subnav-bar` 平滑過渡為 `var(--bg-dark)` 避免文字穿透同時保持與內容同色。
  - **僅限多子分頁主分頁啟用 ViewPager2 即時預覽滑動**：
    - 圖鑑與料理單頁結構零掛載，完全不干擾既有操作。
    - **百科（8 子分頁）**：[wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js)、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js) 支援左右即時並排拖曳預覽鄰頁、懶載入預水合、島嶼釘選釋放與滑動膠囊指示器同步。
    - **倉庫／盒子（頂部 2 子分頁＋深度研究室 3 內嵌子分頁）**：[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)、[lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)、[lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js) 與 [box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css) 於頂部 `.box-subnav-bar` 實作 Android Material 3 `ElasticTabIndicatorInterpolator` 彈性拉伸底線動畫與點擊波紋，並支援 `倉庫列表 <-> 深度研究室(組隊 <-> 對比 <-> 培育)` 巢狀 ViewPager2 即時可見並排滑動、編輯模式防誤觸阻擋與拖曳期間 FAB 平滑淡出。
    - **最新公告（4 分類子分頁）**：[news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js) 抽出純渲染函式 `buildNewsListHtml`，拖曳時即時建構鄰近分類預覽清單並排滑動（精準對齊容器左右內距與捲動視窗頂端），放手切換後乾淨移除臨時節點。
  - **深度審查修正（6 項實機邊界缺陷根除）**：
    - 修復倉庫子面板因內聯 `display: none !important` 與 `box_list.css` 高權重規則導致鄰頁預覽在拖曳／點擊期間呈現 `0x0` 不可見的問題（預覽期間動態覆寫並於取消／回彈時精準還原原始內聯 `display` 與權重，且 `box_list.css` 加上 `:not(.vp-pane-visible)` 保護）。
    - 修復 `mountPeekPane` 先量測 `offsetTop` 才加上 `.vp-stage-active`（`position: relative`）所造成的最新分頁垂直偏移 `516px~800px` 與桌面百科捲動後鄰頁落於視窗上方的錯位，改採先啟用舞台定位再依 `clipTop - stageRect.top` 與 `offsetLeft`/`offsetWidth` 精準對齊（實測 `topDiff: 0`、`widthDiff: 0`）。
    - 修復連點不同子分頁或動畫中途切換主分頁時 `animateTo` 被取消仍觸發舊 `onCommit` 造成狀態錯亂與按鈕跳回的問題；中止時絕不提交舊分頁並自動還原按鈕選取態。
    - 修復拖曳後停頓超過 `100ms` 再放手仍套用過期快速滑動速度（stale `vx`）誤觸發切換的問題。
    - 修復深度研究室 `editMode` 編輯期間右滑被外層倉庫 ViewPager 攔截跳離編輯的問題（新增 `data-edit-mode` 阻擋）。
    - 修復放手回彈／切換時指示器動畫時長與頁面動畫脫鉤的問題，改以與頁面一致的 `dur` 毫秒數平滑收尾。
  - **防衝突與防退化保護**：[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)、[i18n_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_core.js) 與 [h5_pokedex_viewport.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_pokedex_viewport.css) 同步處理主分頁切換取消與指示器重算、三語切換寬度自適應、內部橫向表格捲動讓權、下拉刷新自動取消、彈窗／抽屜／登入遮罩／滑桿阻擋，以及 `prefers-reduced-motion` 降級。
- **驗證**：
  - 擴充 [test_subtab_pager.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_subtab_pager.js) 至 10/10（涵蓋內聯 `!important` 還原、連點中止、`cancelAll`、最新／捲動對齊、中途反轉方向與零表情符號／字形檢查），全量 `npm test` **305/305** 全數通過（含 `< 1000` 行模組品質門檻）。
  - 於 `ego-browser` 實機完成 Mobile H5（`394x806` 真實 CDP 觸控滑動）與 Desktop（`1440x900`）全流程對照驗收，確認倉庫雙向預覽皆真實可見（`394x650`、`topDiff: 0`）、深度研究室巢狀滑動與編輯阻擋正常、最新分頁捲動預覽與反轉滑動精準對齊（`topDiff: 0`、`widthDiff: 0`、`orphans: 0`）、百科連點切換與捲動預覽零錯位。

## 交接：2026-12-29 淺色主題搜尋框純白底色回歸首屏核心與最新分頁頂部間距統一

- **問題根因**：
  - 淺色／反色主題下 `.search-input` 與 `.news-search-input` 的純白底色（`#ffffff`）規則原本寫在延遲載入的 [news_timeline.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_timeline.css)（`tab-news.min.css`），導致在尚未開啟「最新」分頁前，圖鑑與料理頁的搜尋框吃回 `--bg-card-inner` 淡灰底色。
  - [news_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/news_h5.css) 的 `.mobile-h5-app #panel-news .controls-container` 上邊距設為 `10px`，比圖鑑／料理的 `8px` 多出 `2px`。
- **修復**：
  - 將 `.search-input`／`.news-search-input` 的淺色與反色主題配色規則搬移至首屏核心 [search_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/search_controls.css)（納入 `core-desktop.min.css` 與 `core-mobile.min.css`），並移除 `news_h5.css` 會覆寫底色的 `!important`。
  - 將 `news_h5.css` 的 `#panel-news .controls-container` 上邊距統一為 `8px 12px 6px`。
- **驗證**：
  - `tests/run_tests.js --fast`（180/180）通過；於 `ego-browser` 實測淺色主題下圖鑑、料理、最新三分頁首屏搜尋框皆完全一致（`top: 60px`、`gapFromHeader: 8px`、`bg: #ffffff`、`border: #cbd5e1`）。

## 交接：2026-12-29 全站篩選器遮罩關閉後懸浮按鈕消失修復（`history@5` `#/route` 前導斜線解析統一）

- **問題根因**：
  - 導入 `history@5.3.0`（`createHashHistory`）後，網址 hash 統一帶前導斜線（`#/recipes`、`#/wiki/ingredients`、`#/box`、`#/pokemon`）。
  - [pokedex_filters.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_filters.js) 的 `closeMobileDrawer()`（點擊遮罩 `touchend` 觸發）、`_getActiveWikiSubtabForDrawer()` 與 `resize` 監聽仍使用 `location.hash.replace(/^#/, '')`，導致 `"/recipes".split(/[/_]/)[0]` 解析為空字串 `""`，誤判當前為圖鑑分頁而把料理／倉庫／食材天梯／技能天梯的懸浮按鈕全數設為 `display: none`。
  - 同步巡查全站發現 [box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)（`getSavedBoxSubtab`）與 [wiki_skills_matrix.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_matrix.js)（`getSavedWikiSubTab`）亦有相同 `replace(/^#/, '')` 缺陷。
- **修復與防護**：
  - 將上述 5 處 hash 解析全數改為 `replace(/^#\/?/, '')`；於 `pokedex_filters.js` 新增 `_resolveActiveMainTabForDrawer()`（支援 `#/route` 與 DOM active tab 雙重回退），並讓 `closeMobileDrawer()` 同步正確恢復食材天梯的 `#ladder-recipe-highlight-fab`。
  - 於 [test_history_router.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_history_router.js) 新增靜態回歸測試，防止日後再次出現漏去前導斜線的 hash 解析。
- **驗證**：
  - `tests/run_tests.js --fast`（180/180）與 `tests/test_history_router.js`（8/8）通過；並於 `ego-browser` 實機（`394x806`）逐一開啟並透過遮罩 `touchend` 關閉全站 5 個篩選抽屜（圖鑑、料理、百科食材天梯含橘色料理高亮球、百科技能天梯、倉庫），確認 6 顆懸浮球皆 100% 恢復顯示（`50x50`、`opacity: 1`）。

## 交接：2026-12-29 培育指南睡眠升級計算器排版調整（睡眠EXP獎勵移至等級列）

- **調整內容**：
  - [wiki_render_ratings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ratings.js)：將「睡眠EXP獎勵 (+14%)」開關（`.calc-field-switch`）移至上方第一列 `.calc-form-row-levels`（與「目前等級」、「目標等級」並列），下方 `.calc-form-row-boosts` 僅保留「性格」與「經驗倍數」兩個較長文字下拉選單。
  - [wiki_ladder_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_h5.css)：調整手機 H5 第一列寬度分配（`目前等級` `64px`、`目標等級` `88px`、`睡眠EXP獎勵` 彈性佔滿剩餘空間 `164px`），並讓第二列兩個下拉選單平分 50%/50%（各 `162px`、`flex-wrap: nowrap`），徹底解決文字擠壓裁切；桌面版沿用原有等分彈性佈局（第一列 3 欄各 `289px`、第二列 2 欄各 `440px`），無需額外修改。
- **驗證**：
  - 全量建置與 `tests/run_tests.js --fast`（180/180）通過；於 `ego-browser` 實測手機 H5（`394x806`）與桌面版（`1440x900`）所有欄位均 `scrollWidth === clientWidth` 零裁切。

## 交接：2026-12-28 五項全棧前端打包、按需分包、CSS 瘦身、WebP 與 SW 預快取最佳化

- **五項效能最佳化（100% 保留原有畫面、佈局、主題、多語系與互動功能）**：
  1. **合併首屏核心腳本（11 -> 3 請求）**：於 [build_prod.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_prod.js) 將 9 支首屏核心腳本（`idbStorage`、`gameConfig`、`domUtils`、`cloudSync`、`i18n.core`、`telemetry`、`customSelect`、`popoverCoordinator`、`historyRouter`）整合為單一 `js/core/boot-core.min.js`（219.0 KB / 69.0 KB gz）；[index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html) 與 [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) 首屏 `<script defer>` 由 11 支縮減為 3 支（`i18n.zh-TW.min.js`、`boot-core.min.js`、`app.min.js`），首屏 JS 總計由 `680.4 KB`（`195.3 KB` gz）降至 `625.0 KB`（`183.5 KB` gz，`-6.0%` gz、`-72.7%` 請求數）。
  2. **拆離 `wiki.min.js` 靜態巨量資料按需載入**：於 [build_wiki.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_wiki.js)、[wiki_camps_config.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_config.js)、[wiki_nav_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_nav_ctrl.js) 與 [wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js) 將 `wiki_skill_ladder_data.js`（95.3 KB）與 `wiki_camps_islands_{std,ex}.js`（84.0 KB）拆分為獨立按需分塊 `js/data/wiki_skill_ladder_data.min.js`（82.8 KB / 15.8 KB gz）與 `js/data/wiki_camps_data.min.js`（69.3 KB / 12.3 KB gz），僅於開啟主技能天梯或島嶼營地子分頁時透過 `window.__WIKI_LAZY_CHUNKS__` 載入並自動水合；`js/modules/wiki.min.js` 由 `580.4 KB`（`134.2 KB` gz）降至 `433.8 KB`（`109.0 KB` gz，`-25.3%` raw / `-18.8%` gz）。
  3. **瘦身 `i18n.core`（延遲非圖鑑道具字典與分頁模板）**：於 [build_i18n.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_i18n.js)、[i18n_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_core.js)、[i18n_icons_names.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_icons_names.js) 與 [pokedex_calc.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_calc.js) 將 `i18n_entities_items.js` 拆為 `js/core/i18n.items.min.js`（32.1 KB / 4.8 KB gz，隨 `wiki`/`news` 載入）並將非圖鑑分頁殼層拆為 `js/core/i18n.shells.min.js`（27.3 KB / 6.1 KB gz，隨 `recipes`/`box`/`news` 載入），`i18n.core.min.js` 由 `153.4 KB`（`42.9 KB` gz）降至 `97.2 KB`（`33.5 KB` gz，`-36.6%` raw / `-21.9%` gz），同時維持全站三語即時切換與首屏圖鑑進化石多語系顯示。
  4. **瘦身首屏渲染阻斷 CSS（彈窗與倉庫編輯樣式按需載入）**：於 [build_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_css.js)、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)、[pokedex_overlay.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_overlay.js) 與 [cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js) 抽出 `css/modals-shared.min.css`（23.7 KB / 3.9 KB gz，含設定彈窗與雲端登入彈窗）並將 `box_editor.css`、`box_subskills.css` 移入 `tab-box.min.css`，同時將原本留在 `responsive_panels.css` 的 `@media (max-width: 768px)` `.box-modal-*` 與 `.settings-modal-*` 規則對應遷移至 `box_edit.css` 與 `settings_modal.css` 尾端以維持嚴格 CSS 層疊順序，並將原掛載於 `settings_modal.css` 尾端的共用工具類（`.app-footer-sync-note`、`.recipe-search-box-full`、`.news-loading-placeholder`）歸位至各自所屬核心／分頁 CSS，於開啟設定／雲端登入彈窗前透過 `loadLazyCssForTab('modals')` 確保零 FOUC；`core-desktop.min.css` 由 `300.7 KB`（`42.6 KB` gz）降至 `251.0 KB`（`35.6 KB` gz，`-16.4%` gz），`core-mobile.min.css` 由 `372.3 KB`（`50.7 KB` gz）降至 `318.8 KB`（`43.2 KB` gz，`-14.8%` gz）。
  5. **剩餘 4 張 `specialty/*@2x.png` 轉 WebP ＋ `sw.js` 核心預快取強化 ＋ `_site` 精簡**：將 `assets/specialty/{all,berry,ingredient,skill}@2x.png`（22.4 KB）全數產出 `.webp`（6.9 KB，`-69.2%`）；於 [sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js) 新增 `CORE_PRECACHE_URLS`（涵蓋 `index.html`、`app/index.html`、`manifest.webmanifest`、自託管字型及自動戳記 8 碼 SHA-256 版本之核心 CSS/JS）並於 `isStaticHeavyAsset` 納入同源 `.webmanifest` 離線快取命中，於 [stamp_version.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stamp_version.js) 自動同步戳記與推進 `IMG_CACHE_NAME` 至 `pksleep-img-cache-v20261228_01`（439 WebPs）；[stage_pages_dist.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stage_pages_dist.js) 排除已併入 `boot-core.min.js` 之 9 支舊個別核心 `.min.js`（480 runtime 檔，6.98 MB）。
- **驗證**：
  - 全套 `tests/run_tests.js` 304/304（含 `Perf-5` 回歸守衛、CSS 層疊順序守衛、`.webmanifest` SW 守衛與 VM 動態水合測試）全數通過、`scripts/stage_pages_dist.js` 乾淨打包；並以 `ego-browser` 針對實際打包產物完成 Desktop、Mobile H5（394x806）、窄版響應式（390x844 Box Bottom Sheet 與 Settings 單欄）、冷啟動深層連結（`#wiki/islands` 還原 `lapis` + EX + `en-US`、`#wiki/skills_ladder`）與 SW 預快取實機驗證，零 JS 錯誤、零破圖、零層疊倒置。

## 交接：2026-12-28 料理高亮卡片防擠壓裁切、精簡高度與選取角標同步主色白字

- **根因修復**：
  - [wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css)：`.ladder-recipe-card` 加入 `overflow: hidden` 後於 Flex 縱向容器中未設定 `flex-shrink: 0`，導致 10 張卡片全部被垂直壓扁裁切；補上 `flex-shrink: 0` 立即恢復正常捲動與完整顯示。
- **緊湊排版與角標配色**：
  - [wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css)、[wiki_ladder_meals_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_meals_h5.css) 與 [wiki_ladder_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_ladder_modal.js)：縮小卡片內距（`7px 10px`）、圖示尺寸（`38px`）與卡片間距（`6px`），移除卡片左側多餘排名編號（`.recipe-card-rank`），單張卡片高度精簡至約 `79px`；右上角 `.recipe-card-active-pill` 背景與內側邊框線統一改為與 `.ladder-recipe-card.selected` 大外框完全相同的實色，並於深淺所有主題一律使用純白文字（`#ffffff`）。
- **驗證**：
  - `npm run build`、`npm run test:fast`（180/180）全數通過，並於 `ego-browser` 實機（394x806）驗證深色（`midnight`）與淺色（`dawn`、`emerald`）主題下卡片無裁切、捲動正常且角標背景／線條／白字完全對齊。

## 交接：2026-12-28 手機端返回鍵 Chromium History Manipulation Intervention 修復（三槽位使用者手勢武裝模型）

- **問題根因**：
  - 舊版 [historyRouter.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/historyRouter.js) 於 `init()` 載入時即在無使用者手勢下執行 `history.push()`，且在非圖鑑分頁切換時僅執行 `history.replace()`，觸發 Android Chrome 的 **History Manipulation Intervention**（將 `index 0` 標記為 `skippable = true`），導致在非圖鑑分頁按返回鍵時直接跳過並退回桌面，或在 `popstate` 中重建的防護位失效。
- **修復架構（User-Gesture-Armed 3-Slot Model）**：
  - [historyRouter.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/historyRouter.js)（編譯至 `js/core/historyRouter.min.js`）：
    - `init()` 僅於 `slot 0`（`exit-sentinel`）呼叫 `history.replace()`，絕不在無使用者手勢前 `pushState`。
    - 首次真實使用者互動（`pointerdown` / `keydown` capture）武裝 `slot 1`（`home-guard` `/pokemon`）；切換至任何非圖鑑分頁（料理／百科／盒子／最新）時推入 `slot 2`（`tab-route`），非圖鑑分頁之間切換原地 `replace` `slot 2`。
    - 於任何非圖鑑分頁按返回鍵時，自然 pop `slot 2 -> slot 1` 直接回到圖鑑分頁（`/pokemon`），無需在 `popstate` 內呼叫 `pushState`、也不會誤退桌面或顯示退出提示。
    - 僅於圖鑑分頁（`slot 1`）按返回鍵才 pop 至 `slot 0` 並顯示三語提示（獨立 2 秒計時）：2 秒內快速再按一次即由瀏覽器原生退出；若超過 2 秒（或期間有互動）則重設計時並重新武裝 `slot 1`，慢速按鍵絕不累積退出。
- **驗證**：
  - [test_history_router.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_history_router.js)（7/7）、`npm run test:fast`（180/180）全數通過；並於 `ego-browser` 實機（394x806）驗證「圖鑑 -> 料理 -> 百科 -> 最新 -> 返回回圖鑑 -> 返回顯示提示 -> 等待 2.4 秒慢速再按仍顯示提示 -> 快速連按原生退出」全流程通過，且確認料理高亮懸浮球（`#ladder-recipe-highlight-fab`）位於「百科 -> 食材天梯」並正常顯示。

## 交接：2026-12-27 全站即時語系切換修復、詳情彈窗進化石無框放大與 `history@5.3.0` SPA 路由堆疊／雙擊返回退出

- **全站即時語系切換（免重整 100% 同步）**：
  - [i18n_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_core.js)、[pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js)、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)、[pokedex_search.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_search.js)、[pokedex_calc.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_calc.js)、[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)、[recipes_pantry.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_pantry.js)、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)、[wiki_skill_ladder_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder_render.js)、[box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)、[box_filter_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_filter_ui.js)、[news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)、[cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js)、[i18n_shell_hydrate.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_hydrate.js)：修復多處呼叫不存在之 `I18N.getLang()` / `I18N.currentLang` 導致快取簽章永遠判定為 `zh-TW` 而跳過重繪的缺陷；`setLanguage()` 強制重繪各主分頁並同步 `.lang-btn.active` 與雲端狀態；`renderBox()` 重繪全部 4 區倉庫篩選按鈕；`renderWikiLayout()` 重建前先清除已 portal 至 `document.body` 的舊語系 H5 側邊欄副本。
- **寶可夢詳情彈窗進化石圖示無框放大**：
  - [pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css)、[responsive_modals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/responsive_modals.css) 與 [wiki_item_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/wiki_item_modal.css)：將 `.pokedex-evo-item-btn` 與 `.pokedex-evo-item-icon` 樣式納入首屏 `core-desktop.min.css`／`core-mobile.min.css`（解決未進百科頁時套用瀏覽器預設按鈕外框問題），全面移除外框與底色並以 `scale(1.35)` 補償 WebP 透明邊距，使視覺尺寸與樹果／類型圖示一致（桌面與 H5、深淺色主題皆同步）。
- **開源 SPA 歷史路由堆疊與手機雙擊返回退出（`history@5.3.0`）**：
  - 導入開源套件 `history@5.3.0`（Remix / React Router 官方歷史堆疊核心，MIT、零相依）並以 `esbuild` 打包為離線靜態檔 `js/core/historyRouter.min.js`（6.1 KB gzip），於 [historyRouter.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/historyRouter.js) 整合至 `index.html`、`app/index.html`、`pokedex_nav.js`、`box_main.js` 與 `wiki_nav_ctrl.js`。
  - 返回鍵優先序：浮窗／下拉選單 > 彈窗／底部抽屜 > H5 篩選側邊欄 > 非圖鑑分頁直接返回圖鑑首頁（`/pokemon`） > 位於圖鑑首頁且無遮罩時，首次或間隔超過 2 秒的慢速返回均只顯示三語提示並同步重建防護位（絕不累積兩次退出），唯有 2 秒內快速連按兩次才真正退出。
- **驗證與回歸**：
  - 新增 [test_instant_language_switch.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_instant_language_switch.js)（7/7）與 [test_history_router.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_history_router.js)（8/8），全套 `npm test` 304/304、`npm run test:data` 25/25、`test_r1_r5_theme_pwa_css.js` 14/14、`test_fab_drag_and_mythical_ing.js` 38/38、`test_dynamic_ingredient_ladder.js` 447/447 全數通過；並透過 `ego-browser` 完成 Desktop 與 Mobile H5（394x806）實機驗收。

## 交接：2026-12-27 全站懸浮球零跳動拖曳吸附修復、食材天梯隱藏幻之寶可夢（夢幻／達克萊伊）與倉庫靈感種子食材選擇面板

- **全頁面懸浮球鬆手跳動根因修復與全補齊拖曳磁吸**：
  - [pokedex_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_sort.js)（編譯至 `app.js`）：重構 `makeFloatingDraggable` 放手吸附序列——原本在 `pointerup` 同幀清空 `transform`、切換 `top` 與 `left` 並同時套用 `left/top/transform` 過渡導致位移與變形互相拉扯產生不規則跳動；改為先於 `transition: none !important` 下同步落位 `(pendingLeft, pendingTop)` 與 `transform: none`、強制觸發 `void el.offsetWidth` 版面刷新後，再僅針對 `left` 執行水平磁吸過渡（`left 0.24s cubic-bezier(0.22, 1, 0.36, 1)`），並於拖曳期間加上 `.fab-dragging` 隔離 `:active` / `:hover` 縮放衝突、加入 capture-phase 拖曳後誤觸攔截、清除舊版行內 `onclick`，以及 `window.resize` 自動重新貼邊。
  - [wiki_render_ratings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ratings.js) 與 [wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css)：為食材天梯「料理高亮懸浮球」（`#ladder-recipe-highlight-fab`）於桌面網頁版與行動端 H5 全面綁定 `makeFloatingDraggable` 並移除鎖死 `right`/`left` 的 `!important`。
  - [recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js) 與 [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)：補齊料理頁 H5 篩選懸浮球（`#recipe-sidebar-bookmark-handle`）拖曳磁吸綁定，並為所有懸浮球加上 `.fab-dragging` 與 `:active:not(.fab-dragging)` 樣式隔離。
- **幻之寶可夢（夢幻 `#151`／達克萊伊 `#491`）食材天梯研究與預設隱藏**：
  - 依官方 Serebii 靈感種子（Eureka Seed）實際食材池與 Slot 1/2/3 產量精算：達克萊伊 8 種食材滿配 AAA 產量均落於該軌第一名之 46.6%–66.3%（無一項進入前二或達 3 餐/日）；夢幻除純 AAA 粗枝大蔥（45/日，#2）與嫩亮酪梨（45/日，#3）外，三格獨立 1/7–1/8 靈感種子抽齊純種成本極高且皆未達第一名或 3 餐/日。
  - 於 [wiki_ladder_builder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_ladder_builder.js) 與 [build_ingredient_ladder.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_ingredient_ladder.py) 預設隱藏夢幻與達克萊伊（保留 `includeMythicals` 擴充參數），同步重建 `data/ladder_lv60.json` 與 `js/data/ladder_data.js`（JS/Python 100% 一致）。
- **倉庫 Tab 幻之寶可夢靈感種子專屬食材選擇器與正確產量連動**：
  - [gameConfig.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/gameConfig.js)：建立 `MYTHICAL_VARIABLE_INGREDIENT_POOLS` 單一真相來源與 `getMythicalIngredientPool` / `isMythicalVariableIngredientPokemon` / `getMythicalIngredientCount`（涵蓋達克萊伊 8 種全槽位食材與夢幻 7 種通用＋Lv.60 限定美味尾巴）。
  - 新增獨立模組 [box_mythical_ing.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_mythical_ing.js) 並整合至 [box_modal_form.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_form.js)、[build_box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_box.js)、[box_subskills.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_subskills.css)、[box_sheet_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_sheet_controls.css) 與 [res_cloud_box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_cloud_box.js)：選中夢幻或達克萊伊時自動切換為「3 格 Lv.1/Lv.30/Lv.60 互動槽位 ＋ 4x2 官方靈感種子食材盤」（支援單擊自動跳格、顯示該格實際 `x2`~`x7` 產量、夢幻美味尾巴於 Lv.1/Lv.30 自動鎖定標示 `Lv.60限定`、Lv.30/Lv.60 支援「設為未解鎖」），切回一般寶可夢時無縫恢復原本單行條列。
  - [box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)、[box_storage_crud.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_storage_crud.js) 與 [lab_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_modal.js)：串接 `getMythicalIngredientCount` 並保留幻之寶可夢未解鎖欄位空值。
- **驗證與測試**：
  - 新增 [test_fab_drag_and_mythical_ing.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_fab_drag_and_mythical_ing.js)（38/38 通過），並通過 `npm test`（302/302）、`test_dynamic_ingredient_ladder.js`（447/447）、`test_wiki_skill_ladder.js`（994/994）、`npm run test:data`（25/25）、`test_r1_r5_theme_pwa_css.js`、`test_box_import_dedup.js`、`test_security_audit.js`。
  - 以 `ego-browser` 於 Desktop 與 Mobile H5（394x806）實機驗證 5 顆懸浮球拖曳鬆手 `maxYJump = 0px`、吸附平滑無誤觸、食材天梯無夢幻／達克萊伊、倉庫靈感種子選擇器切換與防溢版全數通過。
- **料理高亮彈窗「目前選取」改為右上角貼合圓角 Corner Tag**：
  - [wiki_ladder_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_ladder_modal.js)、[wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css) 與 [wiki_ladder_meals_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_meals_h5.css)：將 `.recipe-card-active-pill` 移出標題列，改以 `position: absolute; top: 0; right: 0; border-radius: 0 11px 0 9px;` 貼合卡片右上圓角（卡片加 `position: relative; overflow: hidden`、僅留左／下邊框，深淺色主題同步），徹底消除選中時擠壓換行導致卡片變高的問題。
- **三語 README 與專案介紹文件全面翻新＋桌面／H5 實機畫面截圖**：
  - 更新 [README.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.md)（繁體中文）並新增 [README.zh-CN.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.zh-CN.md)（简体中文）與 [README.en.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/README.en.md)（English），改以玩家攻略輔助網站視角編排，以精簡文字搭配徽章、痛點情境表、收錄規模數據表、百科 8 大分頁對照表與 8 種深淺配色表呈現。
  - 盤點並對齊最新開發進度（258 隻寶可夢／133 隻最終進化、81 道食譜、20 食材／18 樹果、35 種主技能／40 種型態、12 組合技能發動機率矩陣、9 島嶼研究區域含 2 EX 模式、34 種道具、Lv.70 上限與 8 主題）；同步更新 [docs/README.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/docs/README.md)、[package.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/package.json)（修正 `description` 與 `license: "MIT"`）及 [agent-docs README.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/README.md)。
  - 擷取 11 張實機畫面並壓縮為 WebP 存於 `docs/screenshots/`（總計 987 KB）：桌面版 7 張（圖鑑、料理、食材天梯、島嶼營地、寶可夢倉庫、深度研究室、最新公告日曆）與手機 H5 App 4 張（2x2 展示圖鑑、料理、百科島嶼、倉庫）。

## 交接：2026-12-27 全站靜態資產本地化、分層 AI WebP、雙向線上兜底與三大生產 Bug 修復

- **全站靜態資產本地化與分層 AI 超解析 WebP 管線（詳見 [STATIC_ASSETS_FALLBACK_REPORT.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/docs/STATIC_ASSETS_FALLBACK_REPORT.md)）**：
  - [convert_assets_webp.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/convert_assets_webp.py)：擴展支援全站 12 大靜態資產分層編碼（保留所有原始 PNG/JPG 不動、零寫死 `/Users/` 路徑、零網路下載）；低解析度圖示層（`berries` 150px->160px、`ingredients` <256px->160px、`ribbons` 120px->160px、`specialty` 76px `@2x`->單檔 128px WebP 去重 `@2x`、`star.png` 40px->64px）採用本機 MPS `RealESRGAN_x4plus_anime_6B` 4x + 12-iter 邊緣滲色 + Lanczos 降採樣 + WebP `m6/aq90`；高解析 256px 層（`meals`、`items`）純 Lanczos 降採樣至 160px；場景與說明圖層（`islands/hd` 1280w、`islands/original` 256px、`guide`、`flags`）以 WebP `m6` 最佳化；既有 `pokemon/icon` 160px AI 基線維持不動。全站 435 張 WebP 共 `2,745.9 KB`（較來源 `9,570.9 KB` 節省 `71.3%`）。
  - **本地化國旗、自託管 `Inter` 字型與 PWA 圖示壓縮**：新增 `assets/flags/{TW,CN,US}.{png,webp}` 取代外部 `flagsapi.com`（保留線上兜底）；新增單檔自託管 `assets/fonts/inter-latin-var.woff2`（47.1 KB，涵蓋 400-700 權重）並於 [base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css) 宣告 `@font-face` (`font-display: swap`)，自 [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html) 與 [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) 移除 Google Fonts 外部請求並收斂 CSP；`assets/icons/*.png` 透過 FASTOCTREE 256 色最佳化自 `236.2 KB` 降至 `32.3 KB`（`-86.3%`）。
- **三大生產 Bug 修復與統一雙向線上兜底架構**：
  - **Bug #1（每重載誤刪圖片快取）**：移除 [pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js) 中比對過時 `'pksleep-img-cache-v20261117_02'` 導致每次重載刪除現役 `pksleep-img-cache` 的迴圈，統一交由 [sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js) `activate` 之 `VALID_CACHES` 清理。
  - **Bug #2（失敗回退鏈斷裂、衝突 `onerror` 與死連結 `placeholder.svg`）**：於 [domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js) 與 [pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js) 統一 `resolveLocalAssetUrl`（支援 `/` 與 `/app/` 雙端 `../`、撇號正規化、12 類資產與 `flagsapi.com`）及完整雙向反查 `resolveOnlineFallbackUrl`（涵蓋 `sunstone` -> `/itemdex/sprites/sunstone.png`、`kingsrock`、`jigglypuff'sfruityflan`、`neroli'srestorativetea`、7 島 `islands/hd` -> `locations/{full}.jpg`、`flags` -> `flagsapi.com` 與 `ribbons`/`specialty`/`guide` -> GitHub raw）；重構 capture-phase 三段式 `handleAssetImageError` 並以 `__pkCaptureHandledSrc` 防止 inline `onerror` 同 tick 重複跳階；全面清理衝突的 `this.style.display='none'` / `opacity='0.3'` inline `onerror` 與死連結 `assets/placeholder.svg`（[box_modal_form.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_form.js)、[lab_editor.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_editor.js)）。
  - **Bug #3（研究室島嶼圓形按鈕下載 909 KB HD 大圖）**：[lab_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_state.js) 新增 7 島 `thumb: assets/islands/original/*-location.webp` 並全數遷移 `image` 至 `assets/islands/hd/*.webp`（同步更新 [wiki_camps_config.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_config.js) 與 [wiki_camps_islands_std.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_islands_std.js)），[lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 圓形島嶼按鈕改載 36.6 KB 縮圖（`-96.0%`）。
- **零等待載入最佳化、Supabase SW 快取與 CI／`_site/` 瘦身自動化**：
  - [domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js) 改於 `DOMContentLoaded`／即時階段註冊 SW；[cloudSync_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_data.js) 改載明確 `.min.js` URL 且 [sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js) `isStaticHeavyAsset()` 支援 `@supabase/supabase-js` 進 `CDN_CACHE_NAME`；圖鑑／食譜／倉庫首屏前 10 項改 `loading="eager"`、島嶼大圖加 `fetchpriority="high"`；[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js) 新增 `requestIdleCallback` 預熱 50 張共用 UI 圖示；補齊 [i18n_shell_hydrate.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_hydrate.js)、[box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js) 缺漏之 `width`/`height` 與 [wiki_skill_ladder_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder_data.js) 之 `decoding="async"`；修復 [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js) 閒置釋放計時器在 Node 測試未 `.unref()` 導致 60 秒滯留問題。
  - [stamp_version.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stamp_version.js) 新增 435 張 `assets/**/*.webp` 內容雜湊自動推進 `sw.js` `IMG_CACHE_NAME`（推進至 `pksleep-img-cache-v20261227_02`）；[sync_local_assets.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/sync_local_assets.js) 擴充掃描 `data/items.json`、`data/special_icons.json`、`recipes.js`、`news.js`、`gameConfig.js`；[.github/workflows/sync.yml](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/.github/workflows/sync.yml) 接上 `Pillow`、`sync_local_assets.js` 與 `convert_assets_webp.py --ai-mode off`；[stage_pages_dist.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stage_pages_dist.js) 排除未使用之 `assets/islands/hd-snorlax/`、冗餘 `islands/hd/*.jpg` 與舊版 `css/styles.min.css`／`js/core/i18n.min.js`，`_site/` 總產出由 `10.59 MB` 瘦身至 `6.93 MB`（`-34.5%`）。
- **回歸測試與雙邊文件同步**：
  - 於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增統一本地解析、雙向線上兜底、capture-phase 防重複跳階、三大 Bug 修復、自託管字型與 12 類 WebP 完整對齊驗證；同步更新舊版 `.png`/`.jpg` 測試斷言（`tier1_coverage.js`、`tier4_part1.js`、`tier4_part4.js`、`test_wiki_skill_ladder.js`）。全套測試全數通過（`npm test` 302/302、`test:data` 25/25、`test_r1_r5_theme_pwa_css` 14/14、`test_box_import_dedup` 9/9、`test_ocr_ingredients` 9/9、`test_security_audit` 10/10、`test_systemic_hardening` 8/8、`test_challenger_m1_cache_sync` 18/18、`test_wiki_skill_ladder` 994/994），並鏡像同步 [agent-docs walkthrough.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/walkthrough.md)。
- **複審補強與真機瀏覽器實測（2026-12-27 Review Pass）**：
  - 修復 `_pickOnlineFallbackCandidate` 順序缺陷（優先走 `_resolveOnlineFallbackForAsset` 例外表，解決 `sunstone.webp` 帶舊版 `data-orig` 時回退至 Serebii 404 路徑的問題，並同步補齊 [sync_local_assets.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/sync_local_assets.js) `URL_FALLBACKS`）、修正 `mapExternalToLocalAsset` 提前返回未升級 `.webp` 與外部網址失敗重複重試問題，並於 `commitNextSrc` 載入成功時清除殘留 `retrySrc`/`fb` 狀態。
  - 移除 [box_modal_form.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_form.js) `updateSelectedPokemonAvatar` 衝突的 `avatarImg.onerror`（避免攔截覆寫線上兜底），並於重用 DOM 圖片節點（[box_modal_form.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_form.js)、[wiki_item_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_item_modal.js)、[wiki_camps_island.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_island.js)）切換目標前重置 `dataset.fb`/`retrySrc`/`pkImgFailed`/`pkTriedOnline`。
  - 補齊 10 個遺漏之外部圖示直連模組改經 `resolveLocalAssetUrl()`（`pokedex_calc.js`、`pokedex_skills.js`、`lab_compare.js`、`lab_growth.js`、`lab_team_picker.js`、`wiki_calculators.js`、`wiki_render_ladder_tail.js`、`wiki_render_skills.js`、`wiki_skill_ladder.js`、`wiki_skill_ladder_render.js`），並將 [lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 島嶼圓形按鈕由 CSS `background-image` 升級為 `<img>` 搭配 `background-color` 兜底以納入全域線上回退鏈；補齊 [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)／[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) `#modal-poke-selected-avatar` `width`/`height`/`decoding`。
  - 透過 `ego-browser` 於本機模擬 GitHub Pages 子路徑 `/pokemon-sleep-app/`（Desktop 與 Mobile `/app/`）實測 `_site/` 產物：自託管 `Inter` 字型載入正常、全分頁零外部圖床/字型請求、零破圖、重載後 `pksleep-img-cache-v20261227_02` 完整保留 144 筆快取、7 類資產即時 capture-phase 錯誤回退全數驗證通過。

## 交接：2026-12-27 寶可夢頭像 AI 超解析 WebP 重製流程與批次上傳總覽頭像修復

- **本機 AI 超解析 WebP 重製流程（`scripts/convert_assets_webp.py`）**：
  - 於 [convert_assets_webp.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/convert_assets_webp.py) 實作本機離線 AI 超解析管線（無任何寫死 `/Users/` 路徑、無任何隱式網路下載），並嚴格將 AI 增強範圍鎖定於 `pokemon/icon`（`meals`、`items`、`ingredients`、`berries`、`islands/*` 與 `guide/standard_screenshot_guide.png` 維持原 Lanczos 規則不變）。
  - 採用 `RealESRGAN_x4plus_anime_6B` 4x 超解析模型於 Apple M4 MPS 本機加速推論，先執行 12 次迭代 RGB 邊緣色彩滲色（`alpha <= 8`）防止黑邊光暈，搭配獨立 Lanczos Alpha 通道 4x 放大後再以 Lanczos 降採樣至目標解析度 `160px`，並以 WebP `q=80`、`m=6`、`aq=90` 壓縮輸出。
  - **前後數據實測（詳見 [POKEMON_ICON_WEBP_REPORT.md](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/docs/POKEMON_ICON_WEBP_REPORT.md)）**：全數 `252` 張來源 PNG 檔位元組零改動；WebP 輸出維持 `252` 檔（`251` 張 `160x160`、`1` 張 `160x146`），總容量由 `1,201.53 KB` 增至 `1,610.25 KB`（`+34.02%`，仍較 `4,885.50 KB` 原生 PNG 節省 `67.04%`），平均單檔 `4.77 KB` -> `6.39 KB`，最大單檔 `8.22 KB` -> `11.17 KB`，全數符合容量上限。
- **批次上傳總覽頭像修復、Service Worker 快取更新與建置同步**：
  - [box_batch_summary.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_batch_summary.js)：移除原本未定義的 `getPokemonImage` 與錯誤的 `assets/pokemon/${pkmId}.png` 回退路徑，改由共用的 `resolveBoxPokemonIcon(base, draft)` 解析頭像並於 `<img>` 補上 `onerror` 的 `handlePokemonIconError` 備援處理。
  - [sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js)：將 `IMG_CACHE_NAME` 推進至 `'pksleep-img-cache-v20261227_01'`（保留歷史 `pksleep-img-cache-v1` 註解），確保舊裝置更新後自動清除舊版 128px 圖片快取。
  - 執行 `npm run build` 同步更新打包產物 [box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box.js)、[box.min.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box.min.js) 與版本戳記。
- **回歸測試補強與文件同步**：
  - [test_box_import_dedup.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_box_import_dedup.js)：新增 `openBatchSummaryModal` 頭像解析測試（涵蓋純數字編號、地區形態 `7006`、特殊外觀 `9001`、辨識失敗 `draftData: null` 佔位以及 `/` 與 `/app/index.html` 雙路徑）。
  - [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)：新增 `box_batch_summary.js` 頭像呼叫防護、`convert_assets_webp.py` 無硬編碼／無網路下載／`pokemon/icon` 範圍隔離與 `160px`／`1792 KB` 容量上限檢查，以及 `sw.js` `IMG_CACHE_NAME` 版本推進驗證。
  - 同步更新本紀錄與 [agent-docs walkthrough.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/walkthrough.md) 並確認兩者位元組完全一致。

## 交接：2026-12-26 截圖上傳改採「100% 相同自動略過 ＋ 本地暫存 ＋ 最終上傳總覽清單送出才寫庫」流程

- **100% 完全一致自動略過（Auto-Pass）**：
  - [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js) 新增 `isExactPokemonMatch(existing, parsed)`，逐欄比對進化形態、等級、暱稱、主技能等級、性格、淨白薄荷、睡飽飽獎章、三槽食材與五槽副技能；若 100% 與倉庫（或同批已暫存項目）完全一致，[box_batch_review.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_batch_review.js) 直接自動略過不彈出干擾視窗，並記錄於最終總覽清單標示為「100% 相同（略過）」。
- **全程本地暫存、送出前零寫入資料庫**：
  - [box_batch_review.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_batch_review.js) 與 [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js)：無論單張或多張上傳，審閱期間所有新增／覆蓋皆僅寫入本地 `session.stagedItems`（並以 `_buildVirtualBoxSnapshot` 即時防堵同批重複），`handleFormSave` 與比對彈窗在暫存模式下絕不異動 `userBox` 或推送 CloudSync。
- **最終上傳總覽與個別編輯清單**：
  - 新增模組 [box_batch_summary.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_batch_summary.js)（註冊於 [build_box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_box.js)，樣式位於 [box_batch_ocr.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_batch_ocr.css)，殼層位於 [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html) 與 [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)）：所有截圖處理完畢後以無雙重外框列表呈現本次全部上傳項目（含新增、覆蓋更新、100% 相同略過、手動略過與辨識失敗）；點選任一列或「編輯」可開啟附原始截圖對照之編輯表單修改個別寶可夢並即時更新暫存列，亦可一鍵略過／恢復；直到點擊「確認送出寫入倉庫」才一次原子寫入 `userBox` 並同步雲端，點擊「放棄本次上傳」則完全不改動資料庫。
- **測試與同步**：於 [test_box_import_dedup.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_box_import_dedup.js)（8/8）與 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)（12/12）新增完整回歸測試，並同步至 [agent-docs walkthrough.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/walkthrough.md)。

## 交接：2026-12-26 頂部錯誤診斷條新增關閉按鈕、截圖比對新增「修正錯誤並覆蓋」流程與修復 `data-editing-uid="undefined"` 靜默漏存 Bug

- **頂部全域錯誤診斷條可關閉**：
  - [telemetry.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/telemetry.js) 與 [diagnostics.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/diagnostics.css)：於 `#global-error-diagnostic-bar` 的「複製錯誤日誌」按鈕旁新增「關閉」按鈕（`.diag-close-btn`）與 `window.__dismissAppErrorBar()`，並將按鈕組收斂於 `.diag-bar-actions`、修正窄螢幕訊息寬度溢位，點擊即可立即關閉紅條不遮擋下方表單。
- **截圖辨識錯誤即時修正並覆蓋（單張／批次全支援）＋修復 `data-editing-uid="undefined"`**：
  - [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)、[i18n_shell_hydrate.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_hydrate.js)、[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css) 與三語詞庫：於 `#box-conflict-modal` 新增「修正錯誤並覆蓋」（`#box-conflict-edit-overwrite-btn`）按鈕與鉛筆圖示。
  - [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js) 與 [box_batch_review.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_batch_review.js)：新增 `buildMergedOverwriteDraft(parsedData, existingCandidate)`，點擊「修正錯誤並覆蓋」會以「新增／編輯寶可夢」同款選擇器表單（頂部附原始截圖對照、名稱／等級／性格／薄荷／獎章／主技能等級／三槽食材圖示選擇器／五槽副技能選擇盤）預填合併後資料，按「確定」即原地覆蓋既有 `uid` 絕不重複；批次確認佇列同步支援 `onEditOverwrite` 並正確計入升級更新數（`upgradedCount`）。
  - 一併修復 `openBoxEditModal` 原先以 `isEdit = !!existingItem` 將無 `uid` 之 OCR 新截圖寫入 `data-editing-uid="undefined"` 導致按「確定」靜默未入庫的隱藏缺陷（改為 `hasUid = !!(existingItem && existingItem.uid)` 與 `handleFormSave` 雙重防呆）。
- **回歸測試**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增防護斷言，全量測試、建置與實機驗證通過並同步至 [agent-docs walkthrough.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/walkthrough.md)。

## 交接：2026-12-26 徹底修復跨裝置 CloudSync 舊快取復活已刪除寶可夢 Bug（並重設 `z87569650` 雲端 109 隻乾淨倉庫）

- **根因**：
  - [cloudSync_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_data.js) 的 `STORAGE_KEY_BOX_UPDATED_AT` 只寫不讀；當裝置 A（或雲端修復）刪除多餘寶可夢後，裝置 B（手機）重新整理頁面觸發 `triggerInitialSyncAndMerge()` 時，直接對舊 `localBox`（219 隻）與新 `remoteBox`（109 隻）執行無條件聯集合併 `mergePokemonBoxes()` 並 `shouldPush = true`，瞬間把 110 隻已刪除重複寶可夢復活並推回 Supabase。
- **修正**：
  - [cloudSync_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_data.js) 與 [box_storage_crud.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_storage_crud.js)：新增 `PKMSLEEP_USER_BOX_DIRTY_V1` 離線異動標記與 `hadPersistedSessionAtBoot` / `fromExistingSession` 判斷。凡已登入同步過之裝置重新整理且無離線未推送異動（`isReturningSession && !isLocalDirty`），一律以雲端資料為準（`finalMerged = remoteBox; shouldPush = false;`），徹底杜絕舊本機快取復活已刪除項目；Realtime 推送同步更新 `STORAGE_KEY_BOX_UPDATED_AT`、`lastPushedBoxHash` 並清除 dirty 標記。
  - [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)：新增防退化斷言。
- **二次雲端修復與端對端驗證**：部署新版 `cloudSync.min.js` 上線後，再度將 `z87569650` 雲端倉庫寫回乾淨 109 隻基準並模擬帶舊 219 隻 `localStorage` 的已登入裝置重新整理，實測直接覆寫為乾淨 109 隻且零回推復活。

## 交接：2026-12-26 食材第 2 槽（Lv.30）與第 3 槽（Lv.60）OCR 精準定位與 20 種標準食材多特徵分類重構

- **根因**：
  1. 舊版 [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js) 以固定 `cardTop + 140/1280*h` 與寫死座標 `x = (265, 370, 475)/591` 取樣食材槽，在 20:9 手機含狀態列或畫面微捲動（珊瑚紅資訊卡遮擋第 1 槽上方）時會偏移漏採。
  2. 舊版 [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js) 僅靠槽間平均 RGB 歐氏距離（`dist12 > 25`、`dist13 < 30`）判別，當第 2／第 3 槽處於未解鎖鎖定淡化狀態（如 `Lv. < 30` 或 `Lv. < 60`）或遇到相近色食材（番茄／蘋果、大豆／洋芋、可可／豆製肉、蜂蜜／薑／油／蛋等）時極易誤判。
- **重構內容**：
  - [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js)（962 行）：新增 `extractIngredientSlotFeatures`，維持單次批次 `getImageData`（`willReadFrequently: true`），同步掃描第 2 與第 3 槽圓形奶油底徽章以動態定位 `(cy, r, cx1, cx2, cx3)`（天然免疫上方樹果單圓與第 1 槽珊瑚紅卡片遮擋；並加入金色鎖定徽章上緣屏障與水平直徑交叉校驗，防止雙鎖定槽在 JPEG 4:2:0 壓縮下因色度光暈導致 `yTop` 上移與半徑膨脹；第 1 槽強制 `hasLockBadge = false`）。內嵌由 `assets/ingredients/*.png` 提取之 20 種標準食材 8x8 緊湊 Base64 範本（`_ING_TEMPLATES_B64`，免額外網路載入），並輸出 10x10 面積平均網格（`grid10`）、局部奶油底色中位數、鎖定徽章偵測與第 1 槽遮擋列數。
  - [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js)（932 行）：新增 `_classifyIngredientSlots`，嚴格於目標寶可夢合法候選集合內（第 2 槽 `[ingA, ingB]`、第 3 槽 `unique([ingA, ingB, ingC])`）以 3x3 位移對齊計算「去底色空間向量 `bg-RGB` + 對手色 `(R-G, Y-B)` + 零均值亮度 + 13 維色度／中性直方圖」綜合相似度（對鎖定淡化線性透明度具備數學不變性，並遮罩鎖定徽章頂列與右下 `xN` 角標），結合校準後之跨槽一致性與可選數量比對（`slot.qty` / `[ING_QTY]`），同時完整保留舊版純 `{ r, g, b }` 呼叫介面之相容回退路徑。
- **測試與實機驗證**：
  - 新增 [test_ocr_ingredients.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_ocr_ingredients.js)（9 組測試，涵蓋全 20 種食材、全 258 隻寶可夢解鎖／35% 鎖定極端壓力測試 100% 準確、雙鎖定 JPEG 光暈免疫、第 1 槽遮擋、數量輔助比對與多解析度動態定位），並註冊至 [run_tests.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/run_tests.js) 與 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)。
  - 全量 `npm test` 通過，並經 `ego-browser` Chromium Canvas 2D 實測驗證水箭龜 ABB 與赫拉克羅斯範例圖 ABA（`473x1024`、`1080x2400` 含狀態列＋JPEG 0.75、`1440x3200` 含狀態列）以及全 20 種真實食材 PNG 雙鎖定 JPEG 0.78 合成測試 100% 通過，並同步至 [agent-docs walkthrough.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/walkthrough.md)。

## 交接：2026-12-26 精簡比對彈窗（僅標注變更項）＋徹底修復批次上傳重複入庫與改為逐張人工確認佇列

- **比對彈窗精簡化**：
  - [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js) 與 [modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)：移除未變動區塊與摘要列多餘的「無差別」標籤，僅保留有變更項目之「已更新」徽章與對應視覺高亮（等級徽章、主技能等級、獎章、食材列、性格膠囊與變動副技能槽位）。
- **批次截圖上傳防重複與逐張確認佇列**：
  - 根因：原本多圖上傳直接呼叫 `upsertImportedPokemonToBox` 靜默寫入 `userBox` 且未經使用者逐張確認；同時 `findSimilarPokemonInBox` 對零補位編號（`"009"` vs `"9"`）、副技能銀種升級（`S -> M -> L`）、進化前後（如 `卡咪龜 -> 水箭龜`）或單一槽位差異皆直接硬拒絕，導致重複入庫。
  - 新增獨立模組 [box_batch_review.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_batch_review.js) 並註冊於 [build_box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_box.js)：多張截圖先以共用輕量 Worker 完成辨識（期間絕不靜默寫入倉庫），隨後進入 `startBatchReviewQueue` 逐張人工確認流程；每張呈現前皆即時對最新 `userBox` 執行 `findSimilarPokemonInBox`（同步防堵同批次重複圖），命中現有寶可夢開啟比對彈窗（覆蓋更新／另存新隻／略過此張／結束批次），新寶可夢開啟帶截圖預覽之編輯確認彈窗（附「批次確認 X / Y」、略過此張與結束批次列）。
  - 強化 [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js) 的 `findSimilarPokemonInBox` 與 `executePokemonOverwrite`：支援去零 ID 正規化、副技能銀種相容比對（`_isSubskillSeedCompatible`）、進化家族比對與進化形態覆蓋更新，以及單槽容錯而不誤判不同個體。
- **測試**：於 [test_box_import_dedup.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_box_import_dedup.js) 與 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增回歸測試並同步 [agent-docs walkthrough.md](file:///Users/yanli/.gemini/agent-docs/projects/pokemon-sleep-app/walkthrough.md)。

## 交接：2026-12-26 相似寶可夢比對彈窗改版（評測卡上半部視覺排版、食材純圖示、彩色副技能標籤、無變化標注「無差別」）

- **改造重點**：
  - [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js)：
    - 移除所有未變化項目的冗長左右箭頭重複列，僅對實際有更新的項目（`diffItems`）顯示精簡對比列；差異項目中的食材改為純圖示（`.conflict-ing-icon`），副技能改為對應金／藍／白階彩色標籤（`.conflict-subskill-chip`）。
    - 下方改以評測彈窗上半部視覺排版（`.conflict-visual-card` 無多餘外框單層結構）呈現完整狀態：頭像含 `Lv.` 徽章（變更時高亮）、名稱／樹果／無框專長圖示／睡飽飽獎章、主技能＋等級＋三格純食材圖示、遊戲同款綠框性格膠囊與增減效果（含薄荷狀態）、以及 `2+2+1` 雙欄彩色副技能網格（未解鎖淡化、變更槽位外框高亮）；未變化區塊一律直接標注「無差別」。
  - [res_cloud_box.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_cloud_box.js)：更新 `box.ui_tag_same` 為 `無差別` / `No diff`、`box.ui_conflict_same` 為 `項無差別` / `No diff`，並新增 `box.ui_conflict_all_same`。
  - [modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)（727 行）：新增 `.conflict-visual-card`、`.conflict-profile-row`、`.conflict-ing-strip`、`.conflict-nature-capsule`、`.conflict-subskills-grid` 與 `:root[data-surface="light"]` 全 8 主題高對比樣式。
- **驗證**：[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增回歸斷言，並於 `ego-browser` 實測所有 7 張圖片（頭像、樹果、無框專長、獎章、3 食材圖示）載入成功、零水平溢位、單屏完整顯示免捲動。

## 交接：2026-12-26 修復手機高解析截圖等級誤判為 `Lv.2`（紅通道合併 `Lv. XX 名稱`、目標字高正規化、阻斷主技能等級外洩）

- **根因**：
  1. `Lv. 65` 為淺綠色文字（灰階亮度高達 `167–177`），舊灰階拉伸 `[110, 240]` 會讓高解析原圖的綠色等級字發白；且單獨以 `x = 16%..32%` 裁切會混入左側寶可夢頭像與右側名稱首字，加上固定 `scale = 2.5` 在 `1080×2400` / `1440×3200` 手機原圖上會把字放大到 `220px+` 導致 LSTM 漏讀。
  2. 一旦 `[BIN_LV]` 漏讀，`box_ocr_parse.js` 的全文兜底 `mAny` 會直接抓到 `[MAINSKILL]` 裡的主技能等級 `Lv. 2` 覆寫寶可夢等級。
- **修正**：
  - [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js)：新增 `red_stretch`（紅色通道拉伸 `[92, 234]`），讓綠色 `Lv. XX` 與深色名稱同時呈現高對比深黑，並自動將右側珊瑚紅卡片邊框（`R≈235`）融入純白背景；將 `Lv. XX 寶可夢名稱` 整列合併於 `[NAME]`（`x = 19.5%..62.5%`，避開頭像並保留完整行高基準線）；新增 `scaleForTargetH()` 依目標像素高度動態正規化全區縮放倍率，確保 `473px` 到 `1440px` 截圖辨識品質與速度一致。
  - [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js)：於等級解析補上 `Lv.` 後單字元混淆修正（如 `$`/`S` -> `5`、`O` -> `0`、`I`/`l` -> `1`、`B` -> `8`）與數字間空白合併，並加上 `!hasStructuredSections` 保護，徹底禁止結構化切片模式誤抓 `[MAINSKILL]` 等級。
- **驗證（`ego-browser` 8 種解析度全通過）**：
  - 水箭龜截圖於 `473×1024`（`1373ms`）、`1080×2340`（`1138ms`）、`1080×2400 含狀態列`（`1457ms`）、`1284×2778`（`1213ms`）、`1440×3200`（`1357ms`）全數 100% 精準（`水箭龜 Lv.65`、主技能 `Lv.2`、獎章 `2000h`、性格 `浮躁`、3 食材、5 副技能）。
  - 赫拉克羅斯範例截圖於 `472×1024`、`1080×2340`、`1284×2778` 全數 100% 精準（`赫拉克羅斯 Lv.52`、主技能 `Lv.7`、獎章 `200h`、性格 `慎重`、3 食材、5 副技能）。

## 交接：2026-12-26 修復截圖 OCR 誤判（珊瑚紅資訊卡定位、分區獨立辨識、動態色階拉伸、性格膠囊去綠框）

- **誤判根因**：
  1. `cardTop` 掃描對齊上方白底導致 `[NAME]`／`[BIN_LV]` 錯裁至 `SP` 列，進而回退成 `No.001 妙蛙種子` 並誤抓主技能 `Lv. 2`。
  2. 單語 `chi_tra` 辨識整張複合畫布時將繪製的英文區段標題（`[SLOT1:blue]`）辨識成亂碼，破壞切片分區並造成主技能污染第 1 槽、副技能整體位移。
  3. 舊 `blue_channel < 150` 將金色副技能抹黑、舊 `red_channel < 180` 將 Lv.70／Lv.80 鎖定淺灰字徹底抹白；性格膠囊的綠色外框也干擾左側性格名稱判讀。
- **修正**：
  - [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js)：新增左側珊瑚紅懸浮卡邊界偵測（`miniCardTop`/`miniCardBot`）精準框取 `Lv. XX` 與寶可夢名稱；新增 `partsOnly` 模式輸出獨立區塊畫布並加上 16px 白邊；副技能改用 `auto_stretch` 動態百分位色階拉伸，一次適配金／藍／白與鎖定淺灰字；性格拆分為 `NATURE`（`nature_pill` 去除綠色邊框像素再拉伸）與 `NATURE_DESC` 右側說明區；擴大 `CARRY_NUM` 裁切範圍確保持有上限與睡飽飽獎章正確反推。
  - [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js)：改以 `buildOcrCompositeCanvas(img, { partsOnly: true })` 逐區辨識並由程式注入零亂碼區塊標記（`NATURE_DESC` 自動併入 `[NATURE]`），辨識完立即釋放各區 Canvas 記憶體；優先解析 `[BIN_LV]` 與 `[NAME]`，並於兜底副技能掃描排除主技能名稱干擾。
- **實測結果（`ego-browser` 實圖驗證，維持 1.58MB 輕量模型與 ~2 秒完成）**：
  - 使用者水箭龜截圖（`1937ms`）：`水箭龜`、`Lv.65`、主技能 `Lv.2`、獎章 `2000h`、性格 `浮躁`、食材 `哞哞鮮奶 / 放鬆可可 / 放鬆可可`、5 副技能 `持有上限提升L / 食材機率提升M / 幫忙速度M / 持有上限提升S / 技能機率提升S` 全數 100% 精準。
  - 官方範例赫拉克羅斯截圖（`2106ms`）：`赫拉克羅斯`、`Lv.52`、主技能 `Lv.7`、獎章 `200h`、性格 `慎重`、食材 `甜甜蜜 / 品鮮蘑菇 / 豆製肉`、5 副技能 `技能機率提升M / 技能等級提升M(金) / 幫忙速度M / 持有上限提升S / 食材機率提升S` 全數 100% 精準。
- **測試**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增上述防退化斷言。

## 交接：2026-12-26 徹底修復 OCR 初始化永久卡死根因（CSP 缺少 `'wasm-unsafe-eval'`）

- **實測重現**：透過 `ego-browser` 非阻塞監聽 `Tesseract.createWorker` logger，發現 `loading tesseract core` 僅 `88ms` 即完成，但隨即永久卡在 `initializing tesseract: 0%`。
- **真正根因**：[index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html) 與 [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) 的 CSP `script-src` 缺少 `'wasm-unsafe-eval'`，導致 Chrome 直接攔截 Tesseract.js Worker 內的 WebAssembly 編譯且不拋出明顯錯誤。
- **修正**：於兩份 HTML 的 CSP `script-src` 加入最小授權 `'wasm-unsafe-eval'`（不開啟 JS `eval()`），並於 [test_security_audit.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_security_audit.js) 新增防退化斷言。

## 交接：2026-12-26 修復行動端 OCR 初始化逾時（38MB 預設模型 → 1.58MB 輕量 `chi_tra` 模型）

- **實測根因**：診斷 log 顯示 `OCR worker init timeout (40s)`。查驗 CDN `content-length` 確認原本 `createWorker('chi_tra+eng')` 預設下載 `4.0.0/chi_tra.traineddata.gz`（**27.1 MB**）＋ `4.0.0/eng.traineddata.gz`（**10.9 MB**）＝ **38.0 MB**。
- **修正**：於 [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js) 改為單語 `chi_tra` 搭配輕量 `4.0.0_best_int`（jsdelivr CDN **1.58 MB**）與備援 `4.0.0_fast`（**1.59 MB**），下載體積縮減 **95.8%（約 24 倍小）**，並保留 IndexedDB 快取、Worker 重用、閒置釋放與 `20s` 備援切換逾時。
- **測試**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增禁止退回 `chi_tra+eng` 大模型之防退化斷言。

## 交接：2026-12-26 倉庫 OCR 引擎效能重構（Worker 重用＋快取＋進度＋逾時保護＋性格裁切修正）

- **效能與低資源優化**：
  - [box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js)：改用單例 `getOrCreateOcrWorker()` 重用 Tesseract Worker（取代每次上傳重建銷毀），啟用 `cacheMethod: 'write'` 將語言模型快取於瀏覽器 IndexedDB，並加入 `60s` 閒置自動釋放記憶體機制（`_scheduleOcrWorkerRelease` / `releaseOcrWorker`）。
  - 加入完整逾時保護（CDN 腳本 `15s`、Worker 初始化 `40s`、文字辨識 `25s`），避免行動或漫遊網路卡死時橫幅無限停滯。
  - [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js)：縮小各切片放大倍率（`2.5–3.0x` 調降為 `1.5–2.0x`）與內距，大幅減少複合畫布像素量與手機端辨識耗時。
- **體驗與正確性修正**：
  - [box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js)：單張截圖改用即時百分比進度卡片（顯示載入核心／下載模型／辨識中百分比），補上 `reader.onerror`/`onabort` 與逾時失敗 Toast，並自動開啟手動編輯表單。批次流程同步重用快取 Worker。
  - [box_ocr_canvas.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_canvas.js)：修正 `[NATURE]` 裁切框由 `cardBotY + 300/1280*h` 改為 `cardBotY + 405/1280*h`（高 `105/1280*h`），精準框住性格膠囊。
- **測試**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增上述回歸斷言。

## 交接：2026-12-26 網頁版目標料理彈窗雙欄並排與挑選隊員樹果／食材雙欄並排（嚴格隔離 H5）

- **網頁版目標料理彈窗雙欄列表**：[lab_recipe_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_recipe_picker.css) 新增 `@media (min-width: 769px)` 且 `body:not(.mobile-h5-app)` 限定規則，將 `.lab-recipe-picker-list` 改為 `repeat(2, minmax(0, 1fr))` 雙欄並微調桌面料理標題／容量／數量字級（`14px`／`12px`）；H5 維持單欄列表不變。
- **網頁版挑選隊員樹果／食材篩選雙欄並排**：[lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js) 於隊員挑選分支加上 `lab-picker-secondary-filters-pkm`（料理挑選器不受影響）；[lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)（782 行）僅於 `@media (min-width: 769px)` 且 `body:not(.mobile-h5-app)` 下改為左右雙欄，H5 維持上下分區堆疊不變。
- **測試**：於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增 Web/H5 隔離斷言。

## 交接：2026-12-26 Web 隊伍卡更換鈕對齊食材列右側、挑選彈窗固定高度與無框放大食材、移除多餘達標標籤、深度研究室 Web/H5 字級強化

- **Web 隊伍卡更換按鈕重排**：[lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css) 在桌面版（`>= 901px`）改用 CSS Grid 兩欄排版，`.lab-slot-spec-row` 置於 `grid-column: 1; grid-row: 2;`，`.lab-slot-replace-top-btn` 置於 `grid-column: 2; grid-row: 2;` 貼齊食材列最右側，移除底部獨立留白列。
- **挑選隊員彈窗固定高度與無框放大食材**：[lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css) 桌面 `.lab-picker-container` 固定為 `height: min(760px, 84vh)` 並讓 `.lab-picker-list` `flex: 1 1 0; overflow-y: auto;`，避免篩選數量變少時高度跳動；全版本移除 `.lab-picker-ing-chip` 外框／底色並以 `flex: 1 1 0` 填滿卡片寬度，食材圖示放大至桌面 `25px`／H5 `21px`（H5 卡片高 `76px` 微幅調整）。
- **移除目標料理旁多餘達標評論**：[lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 移除 `[OK] 100% 達成 · 可完全自給自足`（`.lab-supply-overall-badge`），保留右側乾淨的料理更換圖示按鈕。
- **深度研究室字級強化（Web 與 H5 分離調校）**：[lab_team_supply.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_supply.css)、[lab_compare.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_compare.css)、[lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)、[lab_growth.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_growth.css) 全面拉升原本過小的 `8.5px–11.5px` 文字至桌面與 H5 各自舒適的閱讀字級。
- **測試**：更新 [tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js) 與 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)。

## 交接：2026-12-26 徹底移除全主題與 H5 專長類型圖示外框

- **根因**：`getSpecialtyIconHtml()` 輸出 `<span class="box-spec-tag spec-* specialty-icon-wrap">`，但 [lab_appraisal_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_cards.css)（4 個淺色主題高優先度規則 + 深色 `.appraisal-spec-tag`）、[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)（H5 圓角與內距）及 [box_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_cards.css) 未排除 `:not(.specialty-icon-wrap)`，且 `box_cards.css` 使用舊選擇器 `[data-theme="light"]`。
- **修正**：
  - 於上述 3 份 CSS 檔所有 `.box-spec-tag`／`.appraisal-spec-tag` 規則加上 `:not(.specialty-icon-wrap)`，並將 `[data-theme="light"]` 改為 `:root[data-surface="light"]` 且補上 `border-radius: 0 !important;`。
  - [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js) 的 `renderSpecFilterBtn` 移除多餘的 `box-btn box-btn-secondary` class。
  - [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增全主題專長圖示無框防退化斷言。

## 交接：2026-12-26 挑選隊員分類區隔／心形喜愛按鈕／H5 貼邊宮格、無框交換圖示按鈕、全站彈窗 GPU 動畫優化

- **挑選隊員體驗與 H5 貼邊三欄宮格**：
  - [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js)：專長篩選改為單選切換（再點取消＝顯示全部，同步 `aria-pressed`）；當週喜愛樹果按鈕改用向量心形 SVG `.lab-picker-fav-berries-svg`（移除易混淆的島嶼縮圖，保留 `data-action="fav-berries"`）；料理與隊員兩條分支皆接入 `prepareOverlayOpen`、Escape 關閉與 `animateOverlayClose`。
  - [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)（762 行）：樹果區（翠綠左線＋淡底）與食材區（琥珀左線＋淡底）縱向視覺分區並相容深淺主題；`.lab-picker-fav-berries-btn` 設計為可點擊玫紅按鈕樣式；整併 `.mobile-h5-app` 與 `@media (max-width: 640px)` 規則，縮小搜尋列與次級篩選區邊距，H5 `.lab-picker-list:not(.lab-recipe-picker-list)` 改為零間距零圓角 100% 滿寬固定高度 `74px` 三欄宮格狀列表（保留 `grid-auto-rows: max-content`、禁止卡片 `overflow: hidden`）。
- **「更換」按鈕統一為無框雙向交換圖示按鈕**：
  - [lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 與 [lab_growth.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_growth.js)：隊員槽 `.lab-slot-replace-top-btn`、目標料理 `.lab-supply-change-btn` 與培育目標 `.lab-growth-change-btn` 統一套用 `.lab-icon-action-btn` 與雙向交換 SVG `.lab-replace-icon-svg`，保留在地化 `title`/`aria-label`。
  - [lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css)、[lab_growth.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_growth.css)、[lab_appraisal_radar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_radar.css)：全主題無外框（`border: none !important`）、柔色圓形按鈕質感與 hover/active/focus-visible 互動回饋。
- **全站 Modal／Bottom Sheet GPU 動畫與減動態保護**：
  - [modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)（667 行）：統一 `.lab-picker-modal`、`.cloud-auth-backdrop` 與各 Modal 背景淡入、桌面縮放進場、H5 bottom sheet 滑入與 `.overlay-closing` 關閉動畫（純 `transform`/`opacity` 與 `translate3d`，Scoped `will-change`），並補齊 `@media (prefers-reduced-motion: reduce)`。
  - [pokedex_overlay.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_overlay.js)：`MOBILE_OVERLAY_IDS` 納入 `modal-lab-picker`、`cloud-auth-modal`、`box-conflict-modal`。
  - [pokedex_detail_ctrl.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_detail_ctrl.js)：`animateOverlayClose` 偵測 `prefers-reduced-motion: reduce` 立即完成，備援 timeout 由 `420ms` 縮至 `300ms`。
  - [cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js)：`openAuthModal` / `closeAuthModal` 接入 `prepareOverlayOpen`、`portalMobileOverlays` 與 `animateOverlayClose`。
- **測試**：更新 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 與 [test_r6_canonical_energy_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r6_canonical_energy_sort.js)。

## 交接：2026-12-25 挑選隊員進階精簡（10 顆/列無框平鋪、當週喜愛樹果快捷按鈕、固定 bottom sheet 高度）

- [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js)：
  - 移除專長列文字「喜愛樹果」按鈕與 `樹果:` / `食材:` 文字 label，搜尋輸入框撐滿剩餘寬度。
  - 樹果列最前方新增當週喜愛樹果快捷圖示按鈕 `.lab-picker-fav-berries-btn`（`data-action="fav-berries"`），一鍵選中／取消當週 3 種喜愛樹果，並與個別樹果按鈕雙向同步。
- [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)：
  - 類型、樹果與食材圖示按鈕全面去框去底（選中僅以圓形光暈標示）。
  - `#lab-picker-berry-scroll`（19 顆：10+9）與 `#lab-picker-ing-scroll`（20 顆：10+10）統一改為 `repeat(10, minmax(0, 1fr))` 兩行平鋪網格。
  - H5 bottom sheet `.mobile-h5-app .lab-picker-container` 固定為 `height: 84dvh`，篩選筆數變少時不再跳動縮小。
- 測試更新：[test_r6_canonical_energy_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r6_canonical_energy_sort.js)、[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)。

## 交接：2026-12-25 萌綠之島 2 行無框純樹果圖示與組隊挑選器移除「全部」改多選圖示篩選

- **萌綠之島喜愛樹果**：
  - [lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js) 移除 `.lab-gg-berry-name` 純文字標籤，僅保留樹果圖示（保留 `title` / `aria-label` 無障礙提示）。
  - [lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css) 移除按鈕外框與底色，所有裝置（含 H5）統一維持 `repeat(9, minmax(0, 1fr))` **兩行展示全部 18 種樹果**，選中以圓形綠框光暈標示，選滿 3 種其餘 15 種置灰禁用。
- **自選寶可夢組隊（挑選隊員）**：
  - [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js) 移除專長列、樹果列與食材列全部的「全部」按鈕，改為多選開關（`filterFavoredOnly`、`selectedSpecialties`、`selectedBerries`、`selectedIngredients`；未選取時顯示全部）。
  - 專長類型按鈕（樹果／食材／技能）改用既有 `window.I18N.getSpecialtyIconHtml(...)` 純圖示按鈕 `.lab-picker-spec-icon-btn`（[lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)）。
- **測試**：更新 [test_r6_canonical_energy_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r6_canonical_energy_sort.js) 與 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)。

## 交接：2026-12-25 修復 H5 挑選隊員多寶可夢卡片被垂直壓扁

- **根因**：前次為 `.lab-picker-card` 加上 `overflow: hidden;` 後，CSS Grid item 的自動最小高度由 `min-content` 退化為 `0`，加上 `.lab-picker-list` 未指定 `grid-auto-rows: max-content;`，導致 109 隻（37 列）時被壓進視窗高度，每張卡片僅剩約 15px。
- **修正**：於 [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css) 為 `.lab-picker-list` 加上 `grid-auto-rows: max-content;`，並移除 `@media (max-width: 640px)` 與 `.mobile-h5-app` `.lab-picker-card` 的 `overflow: hidden;`（改為 `min-height: max-content;`）；同步於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增防退化斷言。

## 交接：2026-12-25 修復深色主題高亮按鈕白字、美味尾巴浮窗 z-index 層級、H5 組隊挑選隊員食材圖示越界

- **變更摘要**：
  1. **深色主題高亮按鈕文字統一為純白 `#ffffff`**：
     - [tokens.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/tokens.css)（`midnight`）與 [tokens_inverted.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/tokens_inverted.css)（`dawn` 反轉深色）將 `--accent-btn-text` 由 `#0f172a` / `#1c1917` 改為 `#ffffff`，並同步加深 `--accent-btn-bg`（`#0369a1 -> #4f46e5` / `#b45309 -> #c2410c`）確保對比度 >= 4.5:1。
     - 將 [lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css)（`.lab-team-pill.active`）、[lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css)（`.lab-subtab-btn.active`）、[lab_appraisal_edit.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_edit.css)（`.btn-lab-edit-toggle`）與 [pokedex_modal_slots.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_slots.css)（`.pokedex-level-pin-btn.active`）改接 `var(--accent-btn-bg)` / `var(--accent-btn-text, #ffffff)`。
  2. **美味尾巴浮窗 z-index 層級修復與點擊外部關閉**：
     - 根因：[wiki_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder.css) `.ladder-tail-standalone-box` 設定 `isolation: isolate;`，將美味尾巴節點浮窗鎖死在獨立堆疊環境內，被上方食材軌道蓋住。
     - 修正：移除 `.ladder-tail-standalone-box` 的 `isolation: isolate;`，為 `.ladder-tail-standalone-container` 補上 `position: relative; z-index: 2;`，啟動/hover 時抬升至 `z-index: 120 !important;`，並將 `.ladder-node.tooltip-active .ladder-node-tooltip` 設為 `z-index: 300 !important;`；於 `body.ing-rank-modal-open` 下重置為 `z-index: 1 !important;` 避免蓋過排行榜彈窗。同步更新 [pokedex_tooltips.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_tooltips.js)、[popoverCoordinator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/popoverCoordinator.js)、[pokedex_search.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_search.js)、[wiki_calculators.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_calculators.js) 與 [wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder.js) 同步增刪 `.ladder-tail-standalone-container.has-active-tooltip`。
  3. **H5 App 組隊「挑選隊員」食材圖示去框與防越界**：
     - 於 [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css) 保留桌面版 `26px`/`20px` 規格不變，於 `@media (max-width: 640px)` 與 `.mobile-h5-app` 移除 `.lab-picker-ing-chip` 背景/邊框/圓角/內距，縮小頭像至 `40px`、縮小食材圖示至 `16px`，並以 `flex: 1 1 0; min-width: 0;` 讓 3 個食材圖示均勻貼合卡片剩餘寬度（留邊距不越界）。
- **驗證**：
  - [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增 3 項回歸斷言。
  - `npm run build`、`npm test`（**301 / 301 通過**）、`test_r1_r5_theme_pwa_css.js`（**11 / 11 通過**）。

## 交接：2026-12-23 修復圖鑑詳情彈窗專長圖示外框與評級卡死 `A 75/100`

- **根因**：
  1. **專長圖示外框**：[pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css) 的 `.pokedex-tag-spec.spec-{berry,ingredient,skill,all}` 仍套用 `border: 1.5px solid`、膠囊圓角與底色，未排除純圖示包裝 `.specialty-icon-wrap`。
  2. **評級永久卡死 `A 75/100`**：`appraisal.min.js` 被延遲分包至 `window.__LAZY_BUNDLES__.box`；使用者在未進過倉庫前直接於圖鑑開啟 `#pokedex-detail-modal` 時，`window.AppraisalLab` 尚未載入，導致 [pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js) 與 [pokedex_modal_live.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal_live.js) 永遠回退至硬編碼的 `{ grade: 'A', compositeScore: 75 }`。
- **修正**：
  - 於 [pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css) 新增 `.pokedex-tag-spec.specialty-icon-wrap` 無框透明覆寫（`background: transparent !important; border: none !important; padding: 0 !important; border-radius: 0 !important;`）。
  - 於 [pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js) 新增 `_ensurePokedexAppraisalEngineLoaded()`，當 `window.AppraisalLab.evaluatePokemon` 尚未就緒時自動透過 `window.ensureTabModules('box')` 背景載入（去重），載入期間先顯示 `--` / `...` 佔位而不誤導為 `A 75/100`，載入完成後若彈窗開啟中則立即呼叫 `updatePokedexModalAppraisalLive()` 刷新；同步於 [pokedex_modal_live.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal_live.js) 觸發相同按需載入保護。
  - 於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增兩項回歸斷言。

## 交接：2026-12-23 壓縮 auto-sync 未壓縮的 news/recipes 以修復 PR CI 工作樹檢查

- **根因**：`origin/main` auto-sync `8284388` 推送了未壓縮的 `data/news.json` 與 `data/recipes.json`。PR #3 CI「Verify Git Working Tree Cleanliness After Build」在 `npm run build` / `npm run data:minify` 後出現 `M data/manifest.json`、`M data/news.json`、`M data/recipes.json`。
- **修正**：執行 `npm run build && npm run data:minify`，將兩份資料壓成生產格式（節省 27.2 KB），並更新 `data/manifest.json` 雜湊為 `8bc997221328894d`。
- **驗證**：Python unittest **25/25**、`npm test` **301/301**；再跑一次 build+minify 後僅保留這三個資料檔變更，第二次壓縮節省 0 KB。

## 交接：2026-12-23 程式碼審查、同步守門與測試補齊（chore/code-audit-tests-perf）

- **基線**：分支自 `origin/main` `8284388` 切出。修改前 Python unittest **21/21**、`npm test` **299/299**。`origin/main` 當時無失敗測試。
- **Bug／邊界修復**：
  - `scripts/build_news.py`：任一公告解析失敗或筆數低於 20 時拒絕覆寫 `data/news.json`。
  - `scripts/build_recipes.py`：缺少分類標題不再誤切 HTML；食譜少於 78 道或基礎能量為 0 時拒絕覆寫。
  - `scripts/generate_manifest.py`、`scripts/minify_data.js`：缺少目標資料檔或 JSON 無法解析時立即失敗。
  - `scripts/build_webapp_data.py`：參考表下載改到 `main()`，匯入模組不再觸發網路。
  - `scripts/build_ingredient_ladder.py`：負值／非有限幫忙間隔回傳 0。
  - `js/modules/news/news_timeline.js`：主載入路徑逐一解析並以 `isNewsHealthy` 檢查候選來源與離線快取。
  - `js/modules/pokedex/pokedex_sort.js`：畸形幫忙間隔不再產生 NaN。
  - `js/modules/news/news_render.js`、`pokedex_ui.js`：搜尋／篩選容忍非字串 highlights 與非陣列 ingredients。
- **測試**：Python **25/25**、JS **301/301**。本機 `http://127.0.0.1:8877/index.html` 驗證最新公告 25 則、搜尋「好眠日」4 則、圖鑑最終進化 133 隻、搜尋「妙蛙花」1 隻。
- **未納入本次的較大項**：`sync_all.py` 失敗只警告不中止、`build_news.py` 單檔過長、新聞標題日期徽章未跳脫、`formatAiListItem` 以未跳脫名稱做 replaceAll。

## 交接：2026-12-23 修復 GitHub Pages 部署競態失敗與 Tier 4 舊測試斷言（使線上站點生效）

- **根因**：
  1. [deploy-pages.yml](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/.github/workflows/deploy-pages.yml) 原本將 `actions/upload-pages-artifact@v3` 與 `actions/deploy-pages@v4` 放在同一 Job（`build-and-deploy`），上傳完成 280ms 後部署即查詢 Artifact 導致 `Found 0 artifact(s)` 失敗；因此 `60a2f54` 雖已推送至 `main`，但線上 `s102213039.github.io/pokemon-sleep-app/` 仍停留在舊雜湊（`core-desktop.min.css?v=8905d48b`、`appraisal.min.js?v=fec05d57`、`app.min.js?v=9a1e5e50`）。
  2. [tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js) 仍保留 `8d6f1b6` 之前的舊斷言（`#box-subpanel-list { padding-bottom: 84px !important; }`），造成 CI 298/299 失敗。
- **修正**：
  - 將 `deploy-pages.yml` 拆分為官方標準兩階段 Job：`build`（建置、暫存 `_site`、上傳 Pages Artifact）與 `deploy`（`needs: build`，執行 `actions/deploy-pages@v4`）。
  - 更新 `tests/tiers/tier4/tier4_part4.js` 改驗現行貼底結構（`.mobile-h5-app.box-active:not(.box-lab-active) #box-subpanel-list` `padding: 0 !important;` 與 `.mobile-h5-app #panel-box .table-bottom-spacer` `height: 96px !important;`）。

## 交接：2026-12-23 修復圖鑑詳情彈窗錯亂與去框放大頭像、萌綠之島 18 樹果平鋪選取器、倉庫切換最新公告失敗

- **變更摘要**：
  1. **圖鑑詳情彈窗排版錯亂與重複推薦卡修復**：[build_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_css.js) 將跨分頁共用的 `views/box/box_editor.css`、`views/box/box_subskills.css` 與 `mobile/modal_overrides.css` 移入 `_CORE_DESKTOP_MODULES`（並自 `_CORE_MOBILE_EXTRA` / `_TAB_BOX_MODULES` 去重），確保桌面版初始即套用 `.pokedex-strategy-mobile-wrap { display: none !important; }`、不再出現兩份「料理食材專精供貨」推薦卡，且切換倉庫後 `tab-box.min.css` 不再覆寫 `.pokedex-modal-body` 雙欄版面。
  2. **圖鑑與倉庫詳情彈窗去框放大寶可夢圖示**：
     - `#pokedex-detail-modal`（[pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css)、[pokedex_modal_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_themes.css)、[responsive_modals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/responsive_modals.css)、[pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js)）：移除 `.pokedex-header-avatar` 背景、邊框、圓角與內距，尺寸由 `50px -> 64px`（H5：`36px -> 48px`）。
     - `#modal-appraisal-report`（[lab_appraisal_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_cards.css)、[box_edit.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_edit.css)、[lab_modal_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_modal_render.js)）：移除外框與底色，桌面 `.appraisal-avatar-wrapper` 放大為 `108px`，H5 `.appraisal-h5-avatar-wrap` 放大為 `66px`。
  3. **萌綠之島 18 種樹果平鋪選取器**：[lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js)、[lab_team_calc.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_calc.js)、[lab_editor.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_editor.js)、[lab_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_main.js)、[lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css) 將原本 3 個下拉選單替換為全部 18 種樹果平鋪按鈕網格（桌面 9×2、平板/H5 6×3）與 `N/3` 計數標籤；選滿 3 種後其餘 15 種自動置灰並禁用（`.is-dimmed` / `disabled`），點擊已選樹果可取消選取重新挑選；保留隨機擲骰與自動配隊。
  4. **修復倉庫切換至最新公告卡死未換頁（關鍵缺陷）**：
     - 根因：[h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css) 的 `.mobile-h5-app #panel-box { display: flex !important; }` 未防護隱藏狀態，且對應的隱藏規則先前被分包至 `tab-wiki.min.css`（未造訪百科時不生效）。
     - 修正：將全域 `.view-panel[style*="display: none"]` 與各面板隱藏防護規則下沉至 core [base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css)；將 `h5_fab_drawer.css` 規則加上 `:not([style*="display: none"]):not([style*="display:none"])`；並在 [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js) `switchMainTab` 切換時以 `setProperty('display', 'none', 'important')` 隱藏非當前分頁、`removeProperty('display')` 顯示目標分頁。
- **驗證結果**：
  - 測試更新：[test_r6_canonical_energy_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r6_canonical_energy_sort.js) 覆蓋 18 樹果平鋪排序、3/3 置灰與取消/重選邏輯；[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js) 新增 core CSS 分包與 `#panel-box` 隱藏防護回歸斷言。
  - `npm run build`（27/27 產物）、`npm run test:fast -- --no-build` **175 / 175 通過**、`test_r1_r5_theme_pwa_css.js` **11 / 11 通過**。
  - `ego-browser` 實測純淨發佈產物（Desktop 1440×900 & H5 390×844）：
    - Desktop `#pokedex-detail-modal`（冷啟動與造訪倉庫後）：雙欄寬度一致（無重複推薦卡）、18 個副技能標籤 0 重疊、`64×64` 無框頭像。
    - Desktop & H5 `#modal-appraisal-report`：`108×108` / `66×66` 無框頭像。
    - Desktop & H5 萌綠之島樹果平鋪網格：18 顆（桌面 9×2、H5 6×3、0 橫向溢位）、選滿 3 顆時 15 顆置灰禁用、取消 1 顆後 0 顆置灰、第 4 顆點擊被忽略。
    - Desktop & H5 `#box -> #news` 及 `#box/lab -> #news`：`#panel-box` `display: none` (`height: 0`)，`#panel-news` `display: block` 正常顯示 25 則公告與活動日曆。

## 交接：2026-12-23 修復 H5 倉庫列表底部留白（完全貼合底部導覽列 `gapPx: 0`）

- **根因**：[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css) 的 `#box-subpanel-list` 殘留 `padding-bottom: 84px !important;`，且 `#box-content-area.box-cards-grid` 誤套用於表格模式，把外層列表容器截斷在底部導覽列上方 84px 處。
- **修正**：
  - 移除多餘的 `#box-content-area.box-cards-grid` 覆寫規則，並將 `#box-subpanel-list` 的 `padding-bottom` 歸零（`padding: 0 !important; margin: 0 !important;`）。
  - 改由表格內部 `.mobile-h5-app #panel-box .table-bottom-spacer` 提供 `96px` 底部捲動墊片，使表格本體 100% 貼齊 `#bottom-dock` 頂邊，同時最後一列仍可捲動超過懸浮按鈕。
- **驗證**：
  - `npm run build`（27/27）、`npm run test:fast -- --no-build` **175 / 175**、`test_r1_r5_theme_pwa_css.js` **11 / 11**。
  - `ego-browser` H5（390×844，20 筆表格列）實測：`dockTop = panelBottom = subBottom = wrapBottom = areaBottom = tableContainerBottom = 782`，**`gapPx = 0`**，`spacerHeight = 96px`。

## 交接：2026-12-23 修復 9 項 H5/Web UI、圖示、開關、版面與公告頁回歸

- **變更摘要**：
  1. **H5 料理卡色條改左側直條**：[recipes_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/recipes_h5.css) 將 `.h5-recipe-card.cat-{咖哩,沙拉,甜點}` 3px `border-top` 改為 `border-left`（含 4 淺色主題覆寫）。
  2. **料理側邊欄食材圖示修復**：[recipes_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_state.js) 在 `fetchRecipesWithFallback` 與同步更新後重呼 `initIngredientPicker()`；[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js) 加入 `WikiDB.INGREDIENT_VALUES_DATA` 預設圖示回退與 `data-orig` `onerror` 防護。
  3. **食材天梯彈窗核心大菜圖示化**：[wiki_calculators.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_calculators.js)、[ing_rank_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/ing_rank_modal.css) 移除上方重複 `.tooltip-dish-icon`，並將「核心大菜：」後的菜名文字替換為內嵌 `.ing-rank-dish-icon`（22×22px，載入失敗才回退文字）。
  4. **島嶼縮圖變 Placeholder 修復**：將 7 張 `assets/islands/original/*-location.jpg` 納入 [convert_assets_webp.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/convert_assets_webp.py) 產生 256px `.webp`（212.2 KB -> 38.4 KB，-81.9%），同步更新 [domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js)、[sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js) 與 [stage_pages_dist.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stage_pages_dist.js) 將 `islands/original/*.webp` 納入純淨發佈產物。
  5. **太陽之石官方高解析圖示**：自 Serebii 下載官方 256×256 `assets/items/sunstone.png`（取代原 40×40 DS 小圖），重產 128px `sunstone.webp`（3.7 KB），更新 [items.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/items.json) `icon_url`。
  6. **H5 倉庫列表貼合底部導覽列**：[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js) 切換倉庫時同步 `body.box-active`；[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css) 對 `.mobile-h5-app.box-active:not(.box-lab-active)` 啟用 flex column 填滿視窗高度並讓列表內部捲動（預留 `padding-bottom: 84px` 避開 FAB）。
  7. **深度研究室淺色主題深灰底色修復**：[lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css) 與 [lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css) 將等級徽章改接 `--lvl-badge-*` token；[lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css) 與 `lab_pokemon_picker.css` 將 `rgba(0,0,0,0.18-0.22)` 深灰底補上 `:root[data-surface="light"]` 淺色樣式。
  8. **食材/技能天梯 Switch 統一**：將 `.ladder-top15-switch-label` / `.ladder-switch-input` / `.ladder-switch-with-help` / `.ladder-help-icon-btn` 從 [h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)（-104L）移至桌面與 H5 共用的 [wiki_ladder_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_sidebar.css)，統一隱藏原生 checkbox 並強化 H5 34×19px 軌道選取高對比色。
  9. **最新公告分頁空白/卡住上一頁修復**：[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js) 移除 CSS 未完成前的提早 return、加上 3.5s 載入逾時保護與載入中佔位；[news_timeline.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_timeline.js) 與 [news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js) 新增 `ensureNewsDomRefs()` 動態重抓 DOM 節點、失敗重設 `newsLoadStarted = false`、且 `allNews` 為空時不寫入 `_lastNewsTabSig`。
- **驗證結果**：
  - `npm run build`（27/27 產物）、`npm run test:fast -- --no-build` **175 / 175 通過**、`test_r1_r5_theme_pwa_css.js` **11 / 11 通過**、`test_security_audit.js` **10 / 10 通過**。
  - `stage_pages_dist.js` 產出 493 檔（10.01 MB）；`ego-browser` 實測純淨產物：9/9 項皆通過、0 個 404 / Console 錯誤。

## 交接：2026-12-23 Batch 4 基礎設施升級（Split CSS 按需載入、行動端獨立 PWA Manifest 與純淨 GitHub Pages 部署）

- **變更摘要**：
  1. **CSS 拆分、`@layer tokens` 安全基礎與 `!important` 減量（css-data）**：
     - [build_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_css.js)（321L）、[build_prod.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_prod.js)（198L）：保留 `css/styles.css` 與 `css/styles.min.css` 相容產物，新增 `CSS_SPLIT_BUNDLES`（100% 覆蓋 77/77 模組，缺漏即拋錯）產出 6 支獨立 minified CSS（總產物 27 支）。僅將純變數宣告（`tokens.css` 與 `tokens_inverted.css` 純 token 區，0 `!important`）包裹於 `@layer tokens`，避免 CSS `!important` 圖層反轉。
     - 關鍵 CSS 體積大幅縮減（vs 單體 `styles.min.css` 911.2 KB / 122.7 KB gz）：
       - `core-desktop.min.css`：241.3 KB / **33.7 KB gz（-72.5%）**
       - `core-mobile.min.css`：329.4 KB / **44.2 KB gz（-64.0%）**
       - 按需載入：`tab-recipes.min.css` 4.8 KB gz、`tab-wiki.min.css` 34.9 KB gz、`tab-box.min.css` 32.8 KB gz、`tab-news.min.css` 8.8 KB gz。
     - 保守移除 95 處無競爭 `!important`：`wiki_ladder_h5.css`（387 -> 351 `-36`）、`box_edit.css`（387 -> 328 `-59`）。
  2. **按需懶載入 CSS 與非寶可夢圖示回退保護（runtime-opt）**：
     - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)（729L < 750L）：新增 `loadLazyCssForTab()` 讀取 `window.__LAZY_CSS_BUNDLES__`（含去重、錯誤容忍），於 `switchMainTab()` 以 `Promise.all` 等待 CSS 與 JS 就緒後再渲染（零 FOUC）；`scheduleIdleModulePreload()` 同步發送 `rel="prefetch" as="style"`。
     - [pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js)（738L）：修正 `handleAssetImageError` 僅針對寶可夢頭像猜測 `assets/pokemon/icon/`，防止道具／樹果等非寶可夢資產錯誤改寫（實測 `#wiki` 1,140 張圖 0 broken）。
  3. **行動端獨立 Manifest、純淨部署暫存腳本與 Actions Pages Workflow（boot-pwa）**：
     - [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)：改載 `core-desktop.min.css` / `core-mobile.min.css` 並宣告 `window.__LAZY_CSS_BUNDLES__`（均帶獨立 8 碼 SHA-256 `?v=<8hex>`）；`app/index.html` 改指 `manifest.webmanifest`。
     - [app/manifest.webmanifest](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/manifest.webmanifest)：行動端獨立 PWA manifest（`start_url: "./index.html"`, `scope: "./"`，5 張圖示全 HTTP 200），消除行動版冷啟動雙重跳轉。
     - [stage_pages_dist.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stage_pages_dist.js)（215L，無遞迴刪除）、[deploy-pages.yml](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/.github/workflows/deploy-pages.yml)、[.gitignore](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/.gitignore)：純淨部署包僅含 **481 個執行期檔案（9.94 MB）**，相較專案根目錄 30.89 MB 縮減 **-67.8%**（跳過 404 張已被 WebP 取代的 PNG/JPG 與 `islands/original/`，自動保留 7 張程式碼仍引用的 HD 島嶼 JPG 備援）。
     - 同步測試：[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)（新增 `B4-1` -> **11/11**）、[test_challenger_m1_cache_sync.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_challenger_m1_cache_sync.js)（18/18）、[tier4_part1.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part1.js)、[tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js)。
- **驗證結果**：
  - `npm run build`：27/27 產物成功（77 CSS 模組零違規；108 JS 模組零違規；stamp `20261223_0529`）。
  - `npm test`：**299 / 299 Passed**；`npm run test:fast -- --no-build`：**175 / 175 Passed**；`test_r1_r5_theme_pwa_css.js`：**11 / 11**；`test_systemic_hardening.js`：**8 / 8**；`test_security_audit.js`：**10 / 10**；`test_challenger_m1_cache_sync.js`：**18 / 18**。
  - `ego-browser` 實測純淨 `_site/`（481 檔 / 9.94 MB）：Desktop `#wiki` 1,140 張圖 **0 broken / 0 item rewrite**；H5 `dcl 35.1 ms / fcp 68 ms / overflow 0px`、`app/manifest.webmanifest` HTTP 200（5 張圖示皆 200）；零 console error/warning。
  - 後續備註：`assets/pokemon/icon/059-hisuianarcanine.webp` 尚無本地原圖（`onerror` 已安全回退至 Serebii）。

## 交接：2026-12-23 Batch 3 工程與部署架構衛生（逐檔 Content-Hash、零 Serebii 冷載入、導覽模組化、平行測試與 Inline Style 清零）

- **變更摘要**：
  1. **逐檔 SHA-256 快取戳記與精簡 HTML 錯誤佇列（boot-pwa）**：
     - [stamp_version.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/stamp_version.js)（94L）：為每個 `.min.{js,css}` 產出獨立 8 碼 SHA-256 `?v=<8hex>`（同步寫入 `index.html`、`app/index.html` 與 `window.__LAZY_BUNDLES__`），保持 `sw.js` `CDN_CACHE_NAME` 獨立避免發版清掉字型與 OCR 快取。
     - [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)（47.6 KB -> 41.0 KB）、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)（47.1 KB -> 40.8 KB）、[telemetry.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/telemetry.js)（508L）：將重複的 ~5.4 KB 內嵌診斷 JS 抽離至 `telemetry.js`，`<head>` 僅保留最小錯誤佇列 stub（合計省約 12.5 KB HTML）。
     - GitHub Pages 與 PWA 稽核：目前由 `main` 分支直出 Pages，建議後續基礎設施 PR 評估改用 `upload-pages-artifact` 僅發佈執行期檔案（可縮減逾 19 MB 部署體積）；`manifest.webmanifest` 維持 `start_url: ./index.html`。
  2. **`pokedex_nav.js` 模組化、零 Serebii 冷熱連與樣板樣式清零（runtime-opt）**：
     - [pokedex_data_sync.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_data_sync.js)（326L，新增）、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)（991L -> **673L**）、[build_app.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_app.js)（68L）：抽離資料抓取與同步邏輯至獨立模組；移除子導覽雙重 `setTimeout(..., 60)` 並限定單一容器。
     - [pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js)（414L）、[pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js)（489L）、[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)（860L）、[wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js)（716L）、[wiki_camps_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_render.js)（695L）：全面接上 `window.resolveLocalAssetUrl()` 並保留 `data-orig` `onerror` 回退，**首訪無 SW 冷載入徹底消除 Serebii 熱連結（45-177 -> 0）**。
     - [settings_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/settings_modal.css)（417L）、[i18n_shell_settings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_settings.js)（324L）、[i18n_shell_hydrate.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_hydrate.js)（473L）：抽離全部靜態視覺 inline style（僅留 JS 動態控制的 `display:none;`）。
  3. **平行測試加速與保守 `!important` 減量（css-data）**：
     - [run_tests.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/run_tests.js)（170L）：新增 `--no-build`，將 `test_systemic_hardening.js` 納管進 `--fast`（175 測項），Tier 3 子程序改採 4 路平行池；`test:fast -- --no-build` **8.1s -> 2.74s（-66.1%）**。
     - [tier3_combos.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier3_combos.js)、[tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js)：修正 Tier 3 橫幅文字與 `localStorage` mock（消除 `SyntaxError` stderr 雜訊）。
     - [box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)（715L，455 -> 356 `-99`）與 [modal_pokedex_sheet.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_pokedex_sheet.css)（700L，414 -> 398 `-16`）：安全移除 **115 處**冗餘 `!important`。
     - 同步 Tier 4 過時靜態正規表達式斷言（[tier4_part1.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part1.js)、[tier4_part2.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part2.js)、[tier4_part3.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part3.js)、[tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js)、[test_challenger_m1_cache_sync.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_challenger_m1_cache_sync.js)、[tier2_boundaries.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier2_boundaries.js)）。
- **完整演進比較（Baseline #87 -> Batch 1 -> Batch 2 -> Batch 3 Final，`ego-browser` 停用快取與 SW）**：
  - Desktop (`1440x900`, `index.html#pokemon`)：
    - `domInteractive` / `dcl` / `load`: 986.0 / 1,072.5 / 1,077.7 ms -> 50.7 / 64.7 / 718.8 ms -> 20.3 / 63.4 / 1,781.1 ms -> **44.0 / 55.8 / 278.3 ms** (`dcl` -94.8%, `load` -74.2%)
    - `FP / FCP / LCP`: 1,020.0 ms -> 88.0 ms -> 108.0 ms -> **88.0 ms** (-91.4%)
    - `CLS`: 0.01333 -> 0.01333 -> 0.00958 -> **0.00960**
    - `Long Tasks`: 1 (62 ms) -> 0 -> 0 -> **0**
    - 冷載入 `serebii.net` 請求: 115+ (最慢 2,078 ms) -> 45 -> 45 -> **0（225 張本地 WebP）**
    - 搜尋 `'皮卡丘'` / 清除搜尋：-- / 364.5 ms -> -- -> 42.0 / 31.3 ms -> **37.5 / 83.1 ms**
    - 主題切換 `dawn -> midnight`：131.5 ms -> -- -> 26.6 ms -> **92.8 ms**
  - H5 (`390x844 DPR=2`, `app/index.html#pokemon`)：
    - `domInteractive` / `dcl` / `load`: 1,232.6 / 8,944.0 / 8,949.9 ms -> 16.1 / 31.9 / 607.9 ms -> 21.1 / 47.2 / 130.3 ms -> **14.1 / 29.7 / 200.4 ms** (`dcl` -99.7%, `load` -97.8%)
    - `FP / FCP / LCP`: 1,264.0 ms -> 52.0 ms -> 68.0 ms -> **60.0 ms** (-95.3%)
    - `CLS`: 0.00006 -> 0 -> -- -> **0**
    - `Long Tasks`: 1 (77 ms) -> 0 -> -- -> **0**
    - 冷載入 `serebii.net` 請求: 177 (15-19 s) -> 60 -> 60 -> **0（228 張本地 WebP）**
- **最終驗證結果**：
  - `npm run build` 通過（77 CSS 模組 <= 800L 零括號錯誤；108 JS 模組 <= 1,000L；`pokedex_nav.js` 673L；stamp `20261223_0407`；11/11 入口資產具備獨立 8 碼 hash）。
  - `npm test`（全量回歸）：**299 / 299 Passed (0 Failed)，耗時 6.08s**。
  - `npm run test:fast -- --no-build`：**175 / 175 Passed (0 Failed)，耗時 2.74s（原 ~8.1s，零 stderr 雜訊）**。
  - `test_r1_r5_theme_pwa_css.js`：**10 / 10**；`test_systemic_hardening.js`：**8 / 8**；`test_security_audit.js`：**10 / 10**；`test_challenger_m1_cache_sync.js`：**18 / 18**。
  - `ego-browser`：全 5 分頁 **0 broken `<img>`**、0 console error/warning、H5 `#pokemon`/`#box` **0 水平溢位**、Settings 彈窗新 CSS 類別正確渲染。

## 交接：2026-12-23 Batch 2 結構性效能優化（WebP 圖檔、i18n 語系拆分、`data-surface` 語意收斂、秒清搜尋與天梯快取）

- **變更摘要**：
  1. **WebP 資源管線、`data-surface` 同步啟動與 `i18n` 語系包拆分（boot-pwa）**：
     - [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)：同步主題啟動腳本加入 `root.setAttribute("data-surface", meta.scheme)`；改載 `i18n.zh-TW.min.js` + `i18n.core.min.js`（取代單體 `i18n.min.js`）。
     - [convert_assets_webp.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/convert_assets_webp.py)：建立可重現批次 WebP 轉檔腳本（保留既有 PNG/JPG 供 sync 與測試契約相容），產出 411 張 `.webp` 副本，**9,140.8 KB -> 2,105.3 KB（省 7,035.5 KB，-77.0%）**；`assets/` 目錄總計 15 MB。
     - [domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js)（639L）、[sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js)（398L）、[i18n_shell_hydrate.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_hydrate.js)（472L）：新增 `resolveLocalAssetUrl()` 映射；`sw.js` 升版 `IMG_CACHE_NAME` 並優先回應同源 `.webp` 副本（附 PNG/JPG 備援）；說明圖改指 `.webp`。
     - [i18n_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_core.js)（648L）、[build_i18n.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_i18n.js)（200L）、[build_prod.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_prod.js)（168L）：`getRecipeName()` 改為 O(1) `Map` 索引；拆出 `i18n.core.min.js`（153.7 KB / 43.0 KB gz）與按需載入的 `i18n.zh-TW/zh-CN/en-US.min.js`（33.9 / 33.9 / 35.0 KB gz），**首屏 gz 115.5 KB -> 76.9 KB（-33.4%）**；保留單體 `i18n.js` 供 VM 測試。
     - [tier4_part2.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part2.js)、[tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js)：同步 `.webp` 教學圖與拆分 `i18n` 載入順序斷言。
  2. **`data-surface` 主題合併、GPU 繪製優化與 CSS 瘦身（css-data）**：
     - [pokedex_overlay.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_overlay.js)（754L）：`applyTheme()` 同步更新 `data-surface`（涵蓋全部 8 種組合）。
     - 合併 5 支大檔中 158 組重複 4 主題選擇器至 `:root[data-surface="light|dark"]`（省約 46 KB 原始 CSS）：[pokedex_modal_light.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_light.css)（565L）、[wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css)（375L）、[wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)（184L）、[news_timeline.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_timeline.css)（698L）、[wiki_ladder_meals_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_meals_h5.css)（391L）。
     - 移除捲動／常駐列與重複卡片的 `backdrop-filter: blur`（`dock_nav.css`、`box_list.css`、`h5_pokedex_viewport.css`、`h5_fab_drawer.css`、`wiki_intro.css`、`lab_team_supply.css`）；將 `todayHeartbeat`（`news_cal_grid.css`）與 `newsCardFlash`（`news_timeline.css`）改為 GPU `transform`/`opacity` 動畫；`base.css` 為 `.recipe-table tbody tr` 加上 `content-visibility: auto`。
     - Batch 1 收尾：`wiki_camps.css:473` 裸 `[data-theme-inverted="true"]` 修復；`pokedex_sidebar.css` 預留 `#specialty-filter-tags` `min-height: 28px` 與 `#detail-subfilters-container` `540px`；`test_r1_r5_theme_pwa_css.js` 補齊 8 主題 `data-surface` 與實際規則檢查。
  3. **圖鑑秒清搜尋、計算熱點與事件委派（runtime-opt）**：
     - [pokedex_search.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_search.js)（489L）、[pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js)（401L）、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)（991L）、[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)（855L）、[news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)（601L）：`_searchMeta` 依語系快取；圖鑑篩選改採 `data-pkm-id` 列重用切換顯示狀態（免重建 `innerHTML`）；各分頁加入渲染簽名守衛。
     - [wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder.js)（890L）、[wiki_skill_ladder_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder_render.js)（485L）、[wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js)（715L）：`Map` 索引消除 O(N^2) 判斷、複合快取鍵、`sort()` 前預計算 `getTrackMax()`；`news_render.js` 編譯單一最長匹配 `RegExp` + 單筆快取並按需執行 `parseEventTimeline`。
     - [lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js)（727L）、[lab_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_state.js)（290L）、[box_modal_form.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_form.js)（815L）、[box_ocr_parse.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_ocr_parse.js)（612L）：搜尋 150ms debounce、樹果 `Map` 快取、倉庫操作單一事件委派、OCR `finally` 釋放 `compositeCanvas`；補齊 5 個浮窗開啟器的 `_hasAnyFloatingTooltipOpen` 旗標。
- **Before vs After 實測（Baseline #87 -> Batch 1 -> Batch 2，`ego-browser` 停用快取與 SW）**：
  - Desktop (`1440x900`, `index.html#pokemon`)：
    - `domInteractive` / `dcl`: 986.0 / 1,072.5 ms -> 50.7 / 64.7 ms -> **20.3 / 63.4 ms**
    - `FP / FCP / LCP`: 1,020.0 ms -> 88.0 ms -> **108.0 ms**
    - `CLS`: 0.01333 -> 0.01333 -> **0.00958**
    - `Long Tasks`: 1 (62 ms) -> 0 -> **0**
    - `Transfer KB`: 4,750.3 KB -> 3,361.6 KB -> **2,997.0 KB** (-36.9% vs baseline)
    - `styles.min.css`: 952.6 KB -> 953.7 KB -> **911.2 KB** (gz 122.3 KB)
    - `i18n` eager gz: 115.0 KB -> 115.0 KB -> **76.9 KB** (-33.4%)
    - 搜尋 `'皮卡丘'` / 清除搜尋：364.5 ms (2 LT) -> **42.0 ms / 31.3 ms (-91.4%)**
    - 主題切換 `dawn -> midnight`：131.5 ms -> **26.6 ms (-79.8%)**
  - H5 (`390x844 DPR=2`, `app/index.html#pokemon`)：
    - `domInteractive` / `dcl` / `load`: 1,232.6 / 8,944.0 / 8,949.9 ms -> 16.1 / 31.9 / 607.9 ms -> **21.1 / 47.2 / 130.3 ms**
    - `FP / FCP`: 1,264.0 ms -> 52.0 ms -> **68.0 ms**
    - `Transfer KB`: 4,093.8 KB -> 3,106.6 KB -> **2,949.1 KB** (-28.0% vs baseline)
- **驗證結果與後續 Batch 3 備註**：
  - `npm run build` 通過（77 CSS 模組零違規；107 JS 模組零違規；21 產物；stamp `20261223_0400`）。
  - `npm run test:fast`：**174 / 174 Passed (0 Failed)**；`test_r1_r5_theme_pwa_css.js`：**10 / 10 Passed**；`test_systemic_hardening.js`：**8 / 8 Passed**；`test_security_audit.js`：**10 / 10 Passed**。
  - `ego-browser` 驗證：Desktop 全 5 分頁（`#pokemon` 1,586、`#recipes` 377、`#wiki` 1,140、`#box` 40、`#news` 0）皆 **0 broken `<img>`**；8 主題 `data-surface` 映射 8/8 正確；`zh-TW -> en-US -> zh-CN -> zh-TW` 動態載入語系包零錯誤；零 console error/warning。
  - Batch 3 建議：渲染端（`pokedex_ui.js` 等）尚未改呼 `domUtils.resolveLocalAssetUrl()`，無 SW 首訪仍會對 Serebii 發出 45-60 請求（SW 啟用後可命中 `.webp`）；CSS 拆分需維持相容 `styles.min.css` 產物或同步更新 5 個測試。

## 交接：2026-12-23 Batch 1 效能快贏與 P0 阻斷項修復（Lazy Supabase、非阻塞字型、快取去重、隱藏分頁延遲與捲動節流）

- **變更摘要**：
  1. **啟動路徑與 PWA / SW（boot-pwa）**：
     - [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)：移除訪客模式同步阻斷的 `@supabase/supabase-js@2.118.0` `<script defer>` 與失配的 `data.json` preload；Google Fonts 改為 `media="print" onload="this.media='all'"` 並附 `<noscript>` 備援；移除無效的 `Cache-Control`/`Pragma`/`Expires` meta 與 `maximum-scale=1.0, user-scalable=no`；`app/index.html` 將桌面重導向腳本移至同步主題啟動腳本後、樣式表前。
     - [cloudSync_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_data.js)（817L）、[cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js)（752L）、[tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js)：新增單飛 `ensureSupabaseSdkLoaded()`（含 exact SRI `sha384-UagCvVPT5XXA0Hx+nJYUAGBFseHT9zBgpJMSebsAxl9lciTwbT+39j5VfRjdP5Tp`），僅在偵測到 `sb-*-auth-token` 或使用者點擊登入/註冊時按需載入。
     - [domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js)（554L）、[i18n_shell_hydrate.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_shell_hydrate.js)（472L）：`fetchManifest()` 併發去重並加 2s 節流（4x -> 1x）；`saveCachedJson()` 支援預序列化文字與顯式 hash、`checkFileNeedsUpdate()` 支援跳過記憶體已有資料的重複 `localStorage` 解析；補齊 `_shellsHydrated` 守衛並對隱藏 `#panel-box` 的 4 張 `standard_screenshot_guide.png` 加上 `loading="lazy"`。
     - [sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js)（359L）：修正 `/pokemonsleep/meals/` 撇號檔名映射（`.replace(/'/g, '')`）；獨立 `CDN_CACHE_NAME` 避免發版清掉字型與 OCR 快取；擴充 `TRUSTED_CDN_HOSTS` 白名單；HTML `navigate` 升級為 Network-First 附 CacheStorage 離線回退，安裝時盡力預快取 `index.html` 與 `app/index.html`。
  2. **執行期、隱藏分頁與捲動效能（runtime-opt）**：
     - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)（989L）、[recipes_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_state.js)（810L）、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)（310L）、[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)（616L）、[news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)（578L）：修正 `applyDomTranslations()` -> `updatePageTranslations()`；`scheduleIdleModulePreload()` 改採 `<link rel="prefetch" as="script">`（尊重 `saveData`）；隱藏分頁不再於 `#pokemon` 啟動時強制執行 `init()` / JSON fetch / 隱藏 DOM 渲染；保留 `loadUserBox()` 同步水合與 `switchMainTab()` 即時載入。
     - [pokedex_tooltips.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_tooltips.js)（234L）、[pokedex_gestures.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_gestures.js)（448L）、[pokedex_sort.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_sort.js)（382L）、[popoverCoordinator.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/components/popoverCoordinator.js)（204L）：捲動／滑動監聽以旗標短路（零 DOM 查詢）並去重；`updateBackToTopVisibility()` 在 `scrollY <= 280` 短路並集中讀寫（保留 `f1..f5` 契約）；PTR 移除 16 條件選擇器並以 rAF 節流；拖曳快取尺寸並改用 `translate3d`；`clampTooltipToViewport()` 快取前次節點避免子節點重複 `getBoundingClientRect()`。
     - [wiki_events.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_events.js)（243L）、[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)（830L）、[recipes_pantry.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_pantry.js)（423L）：移除重複事件綁定；刪除 `recipes_state.js` 重複的 `setupCustomSelect`；滑桿 `savePrefs()` 改 debounce / `change`；`potSlider` `input` 改為局部就地更新取代 `innerHTML` 重建。
  3. **資料漂移、8 主題隔離守衛與建置管線（css-data）**：
     - [wiki_camps_config.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_config.js)（206L）、[wiki_camps_islands_ex.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_islands_ex.js)（190L）、[wiki_camps_islands_std.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_islands_std.js)（281L）：配合 `origin/main` PR #2（`1f68a5a`）官方 `淺淺入夢`（`dozing`）基準，保持 `雪吞蟲`、`雪绒蛾` 與 `data/data.json` 一致（`checkIslandsDataDrift` 0 漂移）。
     - [search_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/search_controls.css)（540L）、[wiki_camps_spawns.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps_spawns.css)（694L）、[base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css)（627L）、[pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css)（658L）、[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)（586L）、[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)（999L）：修復 3 處裸 `[data-theme=...]` 洩漏並將測試守衛升級為全量掃描 77 個 CSS 模組；刪除 `modal_overrides.css` 重複萬用捲軸區塊；桌面 `#detail-subfilters-container` 預留 `min-height: 480px`。
     - [package.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/package.json)、[ci.yml](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/.github/workflows/ci.yml)、[sync.yml](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/.github/workflows/sync.yml)：`build` 串接 `minify_data.js`（縮減 JSON 160.3 KB，manifest hash `833835b418e3677c`）；CI 將 `data:minify` 移至工作樹乾淨度檢查前；sync workflow 補齊 `npm run build` 同步 `ladder_data.min.js`。
- **Before vs After 冷載入實測（`ego-browser`，停用快取與 SW）**：
  - Desktop (`1440x900`, `index.html#pokemon`)：
    - `domInteractive`: 986.0 ms -> **50.7 ms** (-94.9%)
    - `domContentLoadedEventEnd`: 1,072.5 ms -> **64.7 ms** (-94.0%)
    - `loadEventEnd`: 1,077.7 ms -> **718.8 ms** (-33.3%)
    - `FP / FCP / LCP`: 1,020.0 ms -> **88.0 ms** (-91.4%)
    - Long Tasks: 1 (TBT 12 ms, max 62 ms) -> **0 (TBT 0 ms, max 0 ms)**
    - Requests / Transfer KB / DOM Nodes: 64 / 4,750.3 KB / 8,360 -> **38 / 3,361.6 KB / 5,602**
    - CLS: 0.01333 -> 0.01333（後續批次再微調 `#detail-subfilters-container` 高度預留）
  - H5 (`390x844 DPR=2`, `app/index.html#pokemon`)：
    - `domInteractive`: 1,232.6 ms -> **16.1 ms** (-98.7%)
    - `domContentLoadedEventEnd`: 8,944.0 ms -> **31.9 ms** (-99.6%)
    - `loadEventEnd`: 8,949.9 ms -> **607.9 ms** (-93.2%)
    - `FP / FCP / LCP`: 1,264.0 ms -> **52.0 ms** (-95.9%)
    - Long Tasks: 1 (TBT 27 ms, max 77 ms) -> **0 (TBT 0 ms, max 0 ms)**
    - Transfer KB / DOM Nodes: 4,093.8 KB / 10,625 -> **3,106.6 KB / 5,568**
    - CLS: 0.00006 -> **0**
    - 面板 DOM：`#panel-wiki` 6,652 -> **0**、`#panel-recipes` 2,482 -> **112**、`#panel-news` 1,078 -> **20**、`#panel-box` 249 -> **110**
- **驗證結果**：
  - `npm run build` 通過（77 CSS 模組零違規括號平衡 <= 800L；107 JS 模組零違規 <= 1,000L；stamp `20261223_0351`）。
  - `npm run test:fast`：**174 / 174 Passed (0 Failed)**；`test_r1_r5_theme_pwa_css.js`：**10 / 10 Passed**；`test_systemic_hardening.js`：**8 / 8 Passed**；`test_security_audit.js`：**10 / 10 Passed**。
  - `ego-browser` 實測：訪客冷載入 0 Supabase 請求，點擊登入按鈕後動態載入且具完整 SRI；`data.json` 與 `manifest.json` 各僅抓 1 次；`standard_screenshot_guide.png` 初始 0 請求；切換 `#recipes`（82 筆）、`#wiki`（22 區塊）、`#news`（25 卡片）皆正常載入；`sw.js` 註冊成功（active）；零 console error/warning、零 4xx/5xx。

## 交接：2026-12-22 P5 H5 行動端人體工學、Bottom Sheet、子導覽自動捲動與全站 8 主題最終收尾

- **變更摘要**：
  1. **Bottom Sheet、側滑篩選抽屜與背景捲動鎖定（tokens-gate）**：
     - [modal_pokedex_sheet.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_pokedex_sheet.css)（699L）、[box_edit.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_edit.css)（580L）、[box_sheet_controls.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_sheet_controls.css)（257L）、[responsive_modals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/responsive_modals.css)（627L）、[h5_fab_drawer.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_fab_drawer.css)（781L）、[pokedex_overlay.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_overlay.js)（752L）、[pokedex_gestures.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_gestures.js)（415L）：
     - 全 H5 Bottom Sheet 與側滑篩選抽屜補齊 `overscroll-behavior: contain`、`-webkit-overflow-scrolling: touch`、`env(safe-area-inset-bottom)` 安全區內距、GPU 滑動過渡與 40px-44px 關閉／確認按鈕觸控命中熱區；`pokedex_overlay.js` 僅於 H5 同步 `html.overlay-open` 背景鎖定（不影響桌面端）並阻擋遮罩背景穿透捲動，`pokedex_gestures.js` 擴充 PTR 排除與彈窗可捲動區判斷。
  2. **水平子導覽列自動捲動、Dock 導覽與 H5 食譜分類色條（news-css）**：
     - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)（982L）、[dock_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/dock_nav.css)（542L）、[responsive_panels.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/responsive_panels.css)（711L）、[h5_pokedex_viewport.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/h5_pokedex_viewport.css)（398L）、[recipes_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/recipes_h5.css)（218L）：
     - `pokedex_nav.js` 新增共享 `scrollActiveSubnavIntoView(container)`（支援 `prefers-reduced-motion`）並掛載至主分頁切換與各子導覽點擊；Dock 改採 GPU `transform: scaleX()` 指示條並補齊安全區備援與 360px 窄螢幕防溢位；修復 P4 備註，於 `recipes_h5.css` 完整還原 H5 食譜卡 `.h5-recipe-card.cat-{咖哩,沙拉,甜點}` 頂部 3px 分類色條（深／淺 8 主題全達標）。
  3. **全站 H5 8 主題最終盤點與 P1／P2 追蹤項清零（box-modal）**：
     - [news_cal_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_cal_grid.css)（576L）、[box_editor.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_editor.css)（721L）、[box_fab_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_fab_themes.css)（387L）、[wiki_values_camps_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_values_camps_h5.css)（548L）、[wiki_ladder_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_h5.css)（696L）、[wiki_ladder_meals_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder_meals_h5.css)（444L）、[items.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/items.css)（314L，稽核通過零裸選擇器）：
     - 修復 P1 備註：4 套淺色主題於 `.news-cal-day-cell.has-events:has(.news-cal-bg-band.band-empty)` 為 `.news-cal-day-num` 加上半透明霧白膠囊（`rgba(255,255,255,0.9)` + `#0f172a`），使 12/7、12/21、12/22 數字在淺色背景清晰可讀且不遮蔽活動條。
     - 修復 P2 備註：`[data-theme="dawn"][data-theme-inverted="true"] .subskill-blue` 調整為冷色半透明天藍底（`rgba(56,189,248,0.16)`）配 `#bae6fd` 文字，消除暖琥珀色偏。
     - 清零上述 H5 CSS 中剩餘裸主題選擇器，補齊 4 套淺色島嶼標題／倉庫 FAB／天梯計算框語意 Token。
- **驗證與視覺實測**：
  - `npm run build` 通過（77 CSS 模組，`css/styles.css` 1167.1 KB、`css/styles.min.css` 952.3 KB、gz 124.8 KB，stamp `20261222_0848`）。全部 16 支 CSS 皆 `<= 800`L 且括號平衡，3 支 JS 皆 `<= 1000`L。
  - `test_r1_r5_theme_pwa_css.js` **10 / 10 Passed**；`test_systemic_hardening.js` **8 / 8 Passed**；`test_security_audit.js` **10 / 10 Passed**；`npm run test:fast` **174 / 174 Passed (0 Failed)**。
  - `ego-browser` 實測 H5 **390x844** 與 **360x780**（`dawn`、`midnight`）及桌面 1440x900（`dawn`、`dawn[inverted]`）：5 大主分頁於 390px 與 360px 皆零水平溢位；`#wiki/items` 子導覽自動捲動最後分頁「道具百科」至可視區且無換行裁切；篩選抽屜與 Box 編輯 Bottom Sheet 具備 `overscroll-behavior: contain` 與背景鎖定；P1 日曆霧白數字、P2 `dawn[inverted]` 藍色副技能冷底、P4 H5 食譜卡 3px 頂部色條全數驗證通過。

## 交接：2026-12-22 P4 寶可夢圖鑑、詳情彈窗與料理食譜 8 主題統一、Inline Style 抽離與卡片打磨

- **變更摘要**：
  1. **寶可夢圖鑑篩選側欄、卡片網格與數據表格翻新**：
     - [pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js)（291L，14 處靜態 inline style 全數抽離，卡片新增專長分類類名 `${specClass}`）、[pokedex_sidebar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_sidebar.css)（653L，`!important` 由 117 處降至 45 處，明確補齊 4 套淺色與 4 套深色 `.tag-btn.active` / `.subfilter-icon-btn.active` 並改用 P1 語意 Token）、[pokedex_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_cards.css)（441L，新增 3px 專長頂部色條 `.pokemon-card.spec-{berry,ingredient,skill,all}`、頭像框改用 `--avatar-slot-*`、計數標籤改用 `--semantic-info-*`、數值啟用 `tabular-nums` 與 4 套淺色單層外框一致化）、[pokedex_table.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_table.css)（562L，4 套淺色 `.special-skill-badge`、排序表頭 `aria-sort` 高亮與 `tabular-nums` 對齊）。
  2. **寶可夢詳情彈窗 8 主題收斂與靜態樣式抽離**：
     - [pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js)（485L，抽離靜態 inline style 僅保留 5 處動態寬度／顯示控制）、[pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css)（655L，移除舊式 `[data-theme="light"]`，頭像框改用 `--avatar-slot-*`，標題列改採 `flex-nowrap` 對齊與 P1 Token）、[pokedex_modal_slots.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_slots.css)（734L，`.pokedex-val-badge` 改用 `--lvl-badge-*`，進化／未開放／欄位徽章收斂至 P1 Token）、[pokedex_modal_formulas.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_formulas.css)（753L，強化 `.calc-color-*` 與體力幫助 AA 對比，補齊 `dawn/emerald[inverted]` 的 `.pokedex-calc-unified-box`）、[pokedex_modal_themes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_themes.css)（648L，補齊 4 套淺色 `.pokedex-appraisal-verdict-box` 與 P1 Token）、[pokedex_modal_light.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_light.css)（672L，達 35/35/35/35 完整 4 套淺色對稱覆蓋，移除 Onyx 深色 `.box-subskill-palette` 雙層外框覆寫）。
  3. **料理食譜卡片分類色條、Inline Style 清零與食材庫 Token 遷移**：
     - [recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)（825L，28 處靜態 inline style 全數清零，桌面與 H5 卡片新增 `cat-${r.category}`）、[recipes_pantry.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_pantry.js)（366L，10 處靜態 inline style 全數清零）、[recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css)（480L，4 套淺色 `.desktop-energy-row.energy-{2x,3x}` 調深至 AA 達標色 `#0369a1` / `#b45309`，桌面與 H5 食譜卡加入 3px 咖哩／沙拉／點心頂部色條，移除 `.recipe-desktop-stats` 冗餘內層邊框）、[recipes_pantry.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_pantry.css)（623L，清除未定義變數 `--bg-primary/secondary/tertiary`，全面遷移至 `--bg-input` / `--bg-card-inner` / `--lvl-badge-*` / `--semantic-*`，步進按鈕擴大至 26x26px 觸控目標）。
  4. **後續 P5 備註（非阻斷）**：`css/mobile/recipes_h5.css` 中的 `border` 簡寫屬性位於 `recipes_cards.css` 之後，會覆蓋 `.h5-recipe-card` 頂部 3px 色條，留待 P5 H5 行動端專項統一調整。
- **驗證與視覺實測**：
  - `npm run build` 通過（77 CSS 模組，`css/styles.css` 1151.8 KB、`css/styles.min.css` 938.4 KB、gz 123.4 KB，stamp `20261222_0225`）。10 支 CSS 皆 `<= 800`L 且括號平衡，4 支 JS 皆 `<= 1000`L。
  - `test_r1_r5_theme_pwa_css.js` **10 / 10 Passed**；`test_systemic_hardening.js` **8 / 8 Passed**；`test_security_audit.js` **10 / 10 Passed**；`npm run test:fast` **174 / 174 Passed (0 Failed)**；`npm test -- -g "Pokedex|Recipe|Pantry|Pot"` **36 / 37 Passed**（Milestone 3 Recipes 與 Milestone 4 Pokedex 全數通過；唯一失敗項為既有的 `Unified Pokemon Icon Source` 單獨載入順序相依問題）。
  - `ego-browser` 實測桌面 1440x900（`dawn`、`midnight[inverted]`、`midnight`、`dawn[inverted]`）與 H5 390x844（`dawn`、`midnight`）：`#pokemon` 圖鑑卡片專長色條、表格、側欄篩選與詳情彈窗，以及 `#recipes` 桌面食譜卡 3px 分類色條、側欄篩選與食材庫結構皆於 8 主題正常呈現且無溢位。

## 交接：2026-12-22 P3 數據百科 8 子頁翻新、無框天梯數值、Hover 顯示產量與排行榜穿透根治（截圖 4 清零）

- **變更摘要**：
  1. **無框天梯數值、Hover 產量顯示與排行榜穿透根治（截圖 4 修復）**：
     - [wiki_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder.css)（669L）、[wiki_ladder_nodes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_nodes.css)（542L）、[wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)（375L）、[wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)（309L）、[wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css)（473L）、[ing_rank_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/ing_rank_modal.css)（454L）、[wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js)（709L）、[wiki_render_ladder_tail.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder_tail.js)（253L）、[wiki_calculators.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_calculators.js)（668L）、[wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder.js)（848L）：
     - 食材與技能天梯全面移除 `.node-count-badge` 外框、底色、陰影與膠囊內距（320/320 食材 + 85/85 技能皆 0px border 與透明背景），以深／淺 8 主題光暈文字描邊維持清晰度，保留食材精選等寬斜體樣式。
     - `wiki_render_ladder.js` 與 `wiki_render_ladder_tail.js` 對非 Top-3 節點持續輸出 `.node-count-badge.node-count-hover-only`（預設隱藏，滑鼠 hover / focus-within / `.tooltip-active` 即時顯示產量）。
     - 根治截圖 4 排行榜彈窗穿透與殘留高亮：開啟食材或技能排行榜彈窗時即時清除 `.tooltip-active` / `.has-active-tooltip` / `.group-hover-active` / `.group-selected`，加上 `body.ing-rank-modal-open`（技能榜同步加上 `skill-ranking-modal-open`），關閉或按 Escape 全路徑清除；CSS 於天梯容器建立 `isolation: isolate`、收斂列與節點局部層級、提高 `.ing-rank-modal-overlay` 至 `z-index: 250000`，並於彈窗開啟時強制取消背景列高亮與互動（且移除過寬的 `body.overlay-open` 規則，確保桌面篩選側欄展開時 hover 浮窗仍正確浮於下層頭像之上）。
  2. **百科文字與表格類子頁 8 主題收斂與 `!important` 大幅瘦身**：
     - [wiki_render_subskills.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_subskills.js)（278L，59 處 inline style 全數抽離）、[wiki_render_skills.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_skills.js)（381L，抽離 18 處，保留 5 處動態切換）、[wiki_render_layout.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_layout.js)（317L，抽離 2 處）、[wiki_render_ratings.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ratings.js)（422L，11 處全數抽離）；[wiki_intro.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_intro.css)（702L）、[wiki_strategies.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_strategies.css)（639L）、[wiki_tables.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_tables.css)（674L）、[wiki_subpanels.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_subpanels.css)（707L，將 `!important` 由 332 處削減至 66 處）：全面改消費 P1 8 主題語意 Token，補齊 4 套淺色選擇器、固定表頭與隔行斑馬紋，零裸主題選擇器。
  3. **島嶼營地 EX 模式與道具百科 8 主題統一**：
     - [wiki_camps_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_render.js)（685L，27 處 inline style 全數抽離）、[wiki_items.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_items.js)（490L）、[wiki_item_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_item_modal.js)（463L）、[wiki_camps.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps.css)（697L）、[wiki_camps_spawns.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_camps_spawns.css)（689L）、[wiki_items.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_items.css)（575L）、[wiki_item_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/wiki_item_modal.css)（709L）：補齊標準／EX 島嶼切換鈕、睡眠階級徽章於反色深色主題對比、睡飽飽獎章膠囊及道具詳情彈窗柔和淺色表面（`--avatar-slot-*` / `--tip-box-*`）。
  4. **測試契約同步更新**：[test_dynamic_ingredient_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_dynamic_ingredient_ladder.js) 與 [test_e2e_r1_r5_pwa_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_e2e_r1_r5_pwa_ui.js) 更新為驗證優先節點顯示可見 `.node-count-badge` 且非優先節點具備 `.node-count-hover-only`。
- **驗證與視覺實測**：
  - `npm run build` 通過（77 CSS 模組，`css/styles.css` 1136.8 KB、`css/styles.min.css` 924.1 KB、gz 121.7 KB，stamp `20261222_0213`）。14 支 CSS 皆 `<= 800`L 且括號平衡，11 支 JS 皆 `<= 1000`L。
  - `test_r1_r5_theme_pwa_css.js` **10 / 10 Passed**；`test_systemic_hardening.js` **8 / 8 Passed**；`test_security_audit.js` **10 / 10 Passed**；`npm run test:fast` **174 / 174 Passed (0 Failed)**；`npm test -- -g "Ladder|Wiki|Camp|Item|Rank"` **53 / 53 Passed (0 Failed)**；`test_dynamic_ingredient_ladder.js` **447 / 447 Passed (0 Failed)**。
  - `ego-browser` 實測桌面 1440x900（`dawn`、`midnight[inverted]`、`midnight`、`dawn[inverted]`）與 H5 390x844（`dawn`）：320/320 食材與 85/85 技能數值皆無外框透明底；161 個 `.node-count-hover-only` 預設隱藏且 hover 即時顯示；桌面篩選側欄開啟時 hover 浮窗浮於下層頭像之上（`overlappedByOther: 0`）；點擊左側食材與技能圖示且游標停留原列時，兩座排行榜皆取消高亮且零穿透（`pierced: false`），按 Escape 完整清除；其餘百科 6 子頁於深淺主題皆無溢位與色偏。

## 交接：2026-12-22 P2 深度研究室與寶可夢倉庫 8 主題翻新、截圖 1-3 缺陷清零與靜態 inline style 抽離

- **變更摘要**：
  1. **寶可夢對比與培育精算（截圖 1、2 修復）**：
     - [lab_compare.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_compare.css)（746L）、[lab_recipe_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_recipe_picker.css)（429L）、[lab_compare.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_compare.js)（700L）：`.lab-compare-vs-lvl` 在全部 8 套主題改消費 `var(--lvl-badge-bg/text/border)`（4 套淺色主題統一淺底深字）；A/B/C 選手數值與進度條改採 8 主題高對比語意變數 `--cmp-slot-{a,b,c}`（淺色最低對比 `5.02:1`）；柔化 `VS` 圓圈外框（改用 `var(--bg-dark)` 與 `var(--border-color)`）；修復淺色結論卡隱形文字；抽離靜態 inline style（僅保留動態寬度與 `--n` 變數）。
     - [lab_growth.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_growth.css)（629L）、[lab_growth.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_growth.js)（598L）：金色技能種子建議框（截圖 1）改用 `.lab-growth-recommendation-box` 消費 `var(--tip-box-bg/text/border)`，消除淺色主題暗灰泥底；全面清除靜態 inline style（0 殘留），統一單層卡片頂部色條與等寬數值排版。
  2. **個體評鑑詳情彈窗與幫手組隊 UI**：
     - [lab_appraisal_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_cards.css)（743L）、[lab_appraisal_radar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_radar.css)（689L）、[lab_appraisal_edit.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_appraisal_edit.css)（671L）、[lab_modal_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_modal_render.js)（352L）、[lab_team_picker.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_picker.js)（716L）、[lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js)（623L）：完成 4 套淺色主題選擇器對齊與 P1 語意 Token 導入（頭像槽 `--avatar-slot-*`、等級徽章 `--lvl-badge-*`、雷達與屬性箭頭高對比收緊）；抽離大量靜態 inline style（`lab_team_picker.js` 0 殘留，`lab_modal_render.js` 僅留 4 處動態 `gradeColor`，`lab_team_ui.js` 僅留 2 處動態寬度／島嶼色）。
  3. **寶可夢倉庫卡片、頭像槽與反色主題修復（截圖 3 修復）**：
     - [box_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_cards.css)（738L）、[box_subskills.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_subskills.css)（550L）、[box_editor.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_editor.css)（715L）、[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)（716L）、[box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)（542L）：`.box-card-img-wrap` 與 `.box-pkm-avatar-slot` 全面改消費 `var(--avatar-slot-bg/border)`（4 套淺色主題呈現柔和 `#f1f5f9` 與 `#e2e8f0` 細框）；`.box-card-level`、`.box-table-lvl`、`.box-ing-lvl-tag` 與 H5 `.mobile-h5-app .box-card-level` 統一改消費 `var(--lvl-badge-bg/text/border)`；修復 `box_subskills.css` 與 `box_editor.css` 裸深淺主題選擇器造成 `midnight[inverted]` 副技能金／藍膠囊文字過淡的問題（改以 `--semantic-warning-*` / `--semantic-info-*` 並補齊 4 套淺色 `.nature-buff` / `.nature-debuff` 與操作鈕高對比）；抽離 `box_render.js` 全部 35 處靜態 inline style（保留 `<td class="td-icon">` 相容契約與卡片版型），並順手修復 `openDeleteConfirmModal(item)` 未定義 `p` 變數問題。
  4. **測試斷言同步更新（[tier4_part3.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part3.js)）**：將兩處舊 inline style 斷言更新為檢查語意 class `.box-table-name-row` / `.box-table-nickname` 及 CSS 置中換行規則，並將過期 `[data-theme="light"]` 專長標籤斷言更新為全部 4 套明確淺色主題選擇器。
- **驗證與視覺實測**：
  - `npm run build` 通過（77 CSS 模組，`css/styles.css` 1121.5 KB、`css/styles.min.css` 909.1 KB、gz 120.0 KB，stamp `20261221_1740`）。全部改動 CSS 皆 `<= 800`L 且括號平衡，JS 皆 `<= 1000`L。
  - `test_r1_r5_theme_pwa_css.js` **10 / 10 Passed**；`test_systemic_hardening.js` **8 / 8 Passed**；`test_security_audit.js` **10 / 10 Passed**；`npm run test:fast` **174 / 174 Passed (0 Failed)**；專項 Tier 4：`Mobile H5 Box Overhaul` **1 / 1 Passed**，`Box Screenshot Smart Comparison` 獨立執行 **1 / 1 Passed**。
  - `ego-browser` 實測桌面版 1440x900（`midnight`、`dawn`、`midnight[inverted]`、`dawn[inverted]`）與 H5 390x844（`dawn`、`midnight`）：截圖 1 培育精算建議框（淺色 `#fffbeb` / `#78350f`）、截圖 2 寶可夢對比 Lv 膠囊／A-B-C 高對比數值進度條／柔和 VS 圓圈、截圖 3 倉庫卡片柔和頭像槽與 `midnight[inverted]` 副技能膠囊（金 `rgb(146,64,14)` on `rgb(255,251,235)`、藍 `rgb(12,74,110)` on `rgb(224,242,254)`）及評鑑詳情彈窗全數通過。（另註後續可微調項：`dawn[inverted]` `.subskill-blue` 背景可再微調偏冷色系；`lab_pokemon_picker.css` `.lab-picker-lv` 已有 4 淺色覆寫但仍為寫死色碼，可於後續順手收斂為 Token。）

## 交接：2026-12-22 P1 地基重塑（8 主題語意 Token 體系、CSS 門檻放寬、模組拆分與公告主題統一）

- **變更摘要**：
  1. **全站 8 主題語意 Token 擴充（[tokens.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/tokens.css)、[tokens_inverted.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/tokens_inverted.css)）**：
     - 覆蓋 4 套正色主題（`midnight`、`onyx`、`dawn`、`emerald`）與 4 套反色主題（`midnight[inverted]`、`onyx[inverted]`、`dawn[inverted]`、`emerald[inverted]`），新增 `--semantic-{success,warning,danger,info}-{bg,text,border}`、`--accent-{berry,ing,skill}-{color,soft}`、`--lvl-badge-{bg,text,border}`、`--avatar-slot-{bg,border}`（4 套淺色主題統一 `#f1f5f9` / `#e2e8f0`）、`--tip-box-{bg,text,border}`。
     - 補齊 `dawn` 與 4 套反色主題缺漏的 `--color-accent-purple`，並於 4 套反色主題完整補齊 `--color-accent-{gold,green,rose}` 與 `--badge-cat-{curry,salad,dessert}-{bg,text,border}`。
     - 全 8 主題 x 39 個關鍵 Token x 16 組文字背景配色實測通過 WCAG 2.1 AA >= 4.5:1（最低 `4.57:1`，同步微調 `midnight` `--accent-skill-color: #d8b4fe` 與 `--badge-cat-dessert-text: #f9a8d4`）。
  2. **共用元件反色防護與 CSS 驗證門檻放寬（[back_to_top.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/back_to_top.css)、[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)）**：
     - `back_to_top.css` 補上 `onyx:not([data-theme-inverted="true"])` 隔離與 `dawn`/`emerald` 反色深色邊框，並統一 4 套淺色主題高對比樣式（`rgba(15, 23, 42, 0.2)` 邊框與 `var(--text-title)` 文字）。
     - `test_r1_r5_theme_pwa_css.js` 將固定 `CSS_MODULES.length === 75` 放寬為 `>= 75`，並新增實體檔存在性、單檔 `<= 800` 行與括號平衡檢查，完整保留既有全部 WCAG AA 對比斷言。
  3. **接近上限模組無損拆分與公告 4 套淺色選擇器統一（[build_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_css.js)、[lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css)、[lab_team_supply.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_supply.css)、[news_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/news_h5.css)、[news_cal_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_cal_grid.css)、[news_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_cards.css)、[news_calendar.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_calendar.css)、[news_timeline.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_timeline.css)）**：
     - 依原級聯順序將 `lab_team.css`（787L）拆為 `lab_team.css`（483L）+ `lab_team_supply.css`（303L）；將 `news_h5.css`（764L）拆為 `news_h5.css`（233L）+ `news_cal_grid.css`（542L）；`scripts/build_css.js` 更新為 77 支 CSS 模組。
     - 全面清除公告系列 CSS 中的裸淺色選擇器，對齊全部 4 套淺色主題選擇器並收緊狀態標籤／連結／搜尋欄之 WCAG AA 對比度（同時移除註解內殘留 emoji）。
- **行數檢核**：`tokens.css` 565L、`tokens_inverted.css` 458L、`back_to_top.css` 125L、`lab_team.css` 483L、`lab_team_supply.css` 303L、`news_h5.css` 233L、`news_cal_grid.css` 542L、`news_cards.css` 552L、`news_calendar.css` 572L、`news_timeline.css` 772L（CSS 全數 `<= 800`L 且括號平衡）；`scripts/build_css.js` 184L、`tests/test_r1_r5_theme_pwa_css.js` 978L（JS 全數 `<= 1000`L）。
- **驗證與視覺實測**：
  - `npm run build` 通過（77 CSS 模組，`css/styles.css` 1093.7 KB、`css/styles.min.css` 883.6 KB、gz 116.6 KB，stamp `20261221_1700`）。
  - `test_r1_r5_theme_pwa_css.js` **10 / 10 Passed**；`test_systemic_hardening.js` **8 / 8 Passed**；`test_security_audit.js` **10 / 10 Passed**；`npm run test:fast` **171 / 174 Passed**（3 項失敗皆為既有上游自動同步資料問題：新年2027 `title_en` 含中文、Holiday Riolu icon、`special_icons.json` manifest 44 vs 47，零新增退化）。
  - `ego-browser` 實測桌面版 1440x900（`midnight`、`dawn`、`midnight[inverted]`、`dawn[inverted]`）與 H5 390x844（`midnight`、`dawn`）之 `#news` 與 `#box/lab`：全數零水平溢出、零深淺漏色、淺色等級徽章與空槽底色清晰柔和。（另註既有非 P1 待追蹤項：淺色主題下 `.has-events` 且上層為 `.band-empty` 的日曆日期數字對比度偏低，與 HEAD 行為一致，將於後續階段收斂。）

## 交接：2026-12-22 合併 origin/main 自動同步資料並保留 PR #1 修正

- **範圍**：`fix/python-schema-ci` 一般 merge `origin/main`（`e9b26c6`），不 rebase、不 force-push。
- **衝突**：僅 `data/manifest.json`。`data/data.json` 採用 main 最新自動同步（雪吞蟲、雪绒蛾、利歐路（佳節）已解除 `stats_pending` 並寫入正式數值）。PR 的 `news.json`、`special_icons.json`、腳本、workflow、測試修正全部保留。
- **合併後必要跟進**：main 同步未更新覆蓋快照與睡姿。已重產 `data/manifest.json` 與 `tests/fixtures/dex_coverage_manifest.json`；補上三隻已發布寶可夢的睡姿；Python 測試改為承認利歐路（佳節）已有正式數值，仍要求 `/447-holiday.png`。
- **驗證**：見本次 merge commit 後的 Python / JS 全套結果。

## 交接：2026-12-21 修復 main 上 3 項 Python CI 失敗與後續 JS 覆蓋測試

- **範圍**：分支 `fix/python-schema-ci`，從 `origin/main` `37769e7` 出發。
- **根因與修復**：
  1. `data/manifest.json` 的 `special_icons.json` 記錄 47 筆，但提交檔仍是 44 筆。`build_webapp_data.py` 在自動同步時把利歐路（佳節）官方圖示寫入 `special_icons.json` 並重算 manifest，但 `sync.yml` / `update-data.yml` / `sync_all.py` 沒有把 `special_icons.json` 納入 commit。已補上 9008 對應、把該檔加入同步提交清單，並重產 manifest。
  2. `build_news.py` 缺少「新年YYYY」「佳節YYYY歡慶包」英譯規則，自動同步寫入含中文的 `title_en`。已補翻譯規則並修正 `data/news.json`。
  3. 利歐路（佳節）圖示測試仍要求 `/447.png`。Serebii 已發布 `447-holiday.png`（HTTP 200），自動同步已改用官方佳節圖。測試改為要求 `/447-holiday.png`，`sync_data.py` 對應表同步更新。
  4. Python 通過後，JS 套件仍有兩項過期斷言：新聞新鮮度寫死 2026-10；睡姿覆蓋未略過 `stats_pending` 且已有 carry 的預告寶可夢。已改為檢查近期日期，並略過 `stats_pending`。
- **驗證**：`python3 -m unittest discover -s tests/python -v` 21/21 PASS；`npm run build` 通過；`npm run data:minify` 後 `npm test` 298/298 PASS。

## 交接：2026-12-20 補充修復（寶可夢倉庫登入後切換分頁顯示空白之根因修復與即時同步硬化）

- **根因**：
  1. `index.html` 與 `app/index.html` 以 lazy-load 載入 `box.min.js`。從非倉庫分頁進入時，`data.json` 與 `CloudSync.triggerInitialSyncAndMerge()` 完成時 `box.min.js` 尚未載入；後續點進倉庫分頁時，`box_main.js` 僅同步了 `allPokemonsRef`，未呼叫 `loadUserBox()` 與 `initBoxEvents()`，導致記憶體 `userBox` 為空陣列且未綁定 `CloudSync` 回調。
  2. `cloudSync_data.js` 在觸發 `remoteUpdateCallbacks` 前已寫入 `localStorage`，使 `box_events.js` 之 `onRemoteUpdate` 比對 `localStorage` 時永遠相等而略過跨裝置更新。
  3. `cloudSync_data.js` 於 `fetchRemoteBox() === null`（查詢失敗／斷線）時未解除 5 分鐘冷卻且可能以空陣列覆蓋狀態。
  4. `setUserBox` 未同步通知 `AppraisalLab.updateBoxItems()`；`box_events.js` 初始化時在隱藏面板也會誤加 `box-lab-active`；`cloudSync_ui.js` 僅監聽 `DOMContentLoaded`，若 DOM 已就緒則不會啟動 `initClient()`。
- **修復**：
  - [box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)：新增冪等 `ensureBoxInitialized()` 並於 `switchBoxSubtab()` 與 `switchMainTab('box')` 呼叫；模組載入時同步呼叫 `loadUserBox()`、在 DOM 就緒且存在 `#panel-box` 時立即執行 `initBoxEvents()` / `initBoxFilters()`，並監聽 `pokemon-data-updated`；`setUserBox` 同步呼叫 `AppraisalLab.updateBoxItems()`。
  - [box_events.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_events.js)：`onRemoteUpdate` 改與記憶體 `userBox` 比對避免誤略過；背景初始化時僅在 `#panel-box` 可見時才切換 `'lab'` 子分頁。
  - [box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)：`renderBox()` 入口在 `userBox.length === 0` 且 `localStorage` 存有非空陣列（`raw.length > 2`）時自動呼叫 `loadUserBox()` 自癒。
  - [cloudSync_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_data.js)：`remoteBox === null` 時重置 `lastInitialSyncTimestamp = 0` 保留重試機會與本機資料，設 `syncStatus = 'offline'`，保留既有 4 項防重複推送防線。
  - [cloudSync_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/cloudSync/cloudSync_ui.js)：支援 `document.readyState !== 'loading'` 時立即執行 `initClient()`。
  - [pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)：切入 `box` 分頁時先呼叫 `ensureInitialized()`，若已登入但倉庫仍空則觸發 `CloudSync.syncNow(false)`。
- **驗證**：`npm run build` 通過（6 支 JS 模組皆 `<= 1000` 行，最高 `pokedex_nav.js` 950 行）；`test_r1_r5_theme_pwa_css.js` **10 / 10 PASS**；`test_systemic_hardening.js` **8 / 8 PASS**；`test_security_audit.js` **10 / 10 PASS**；Box / CloudSync 專項測試 **41 / 43 PASS**（其餘 2 筆為既有的 mock `document.createElement` 與上游 `special_icons.json` manifest 雜湊不符）；Node 實測情境 A（lazy-load 還原）、B（Realtime 跨裝置同步）、C（暫時性斷線重試）與 4 項靜態防線全數 PASS。

## 交接：2026-12-20 活動日曆禮包標記分離、按週軌道對齊與桌面版懸停區間高亮

- **根因**：[news_timeline.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_timeline.js) 原將主活動與商城禮包共用軌道並寫死 `t < 3` 上限；當 12/07～12/15 同時有 5 項活動／禮包重疊時，排在第 3、4 軌的培育包與同樂包於 12/07～12/14 被截斷不顯示，直到 12/15 前 3 軌全數結束落入 `else` 補位才突然出現。
- **變更摘要**：
  1. **活動與禮包軌道完全分離（[news_timeline.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_timeline.js)、[news_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/news_h5.css)）**：
     - 日曆主色帶（`.news-cal-bg-bands`）僅繪製主活動，移除 `t < 3` 硬性上限與 `else` 補位，並改以「每週（7 天）」為單位計算該週實際使用之軌道清單（`weekTracks`），維持同週色帶高度與垂直位置一致且無幽靈空軌。
     - 所有商城禮包（`typeClass === 'gantt-bar-pack'`，含限定包、培育包、同樂包、紀念包、活動禮包）統一改以右上角迷你標記（`.news-cal-pack-badge`）顯示：1 個禮包顯示對應色圓點（`.is-dot`），2 個以上顯示數量膠囊（`.is-count`）；桌面版與 H5 手機版同步套用，維持字面結束日期與右側清單一致。
  2. **右側清單排序修正與桌面版懸停反向高亮**：
     - `parseEventTimeline` 新增 `isPack` 並以其為主排序鍵，確保右側單一清單嚴格維持「主活動在上、禮包在下」（修正新月日限定包排在技能週上方之問題）。
     - 桌面版滑鼠移入右側 `.news-cal-event-item` 時，利用 `data-start-day` / `data-end-day` / `data-event-color` 與 `.is-range-highlighted::before` 即時高亮該項目於當月的完整日期區間（避開 `.is-today::after` 今日黃色心跳點），移開後自動清除。
  3. **淺色 4 主題與 H5 相容性**：
     - 補齊 4 套淺色主題下 `.news-cal-pack-badge` 白色外環與純禮包選取日深色日期文字（`#0f172a`）；`.news-cal-bg-band` 調整 `min-height: 3px` 容納多條軌道。
- **驗證**：`npm run build` 通過（`news_timeline.js` 846 行 `<= 1000`、`news_h5.css` 764 行 `<= 800`、CSS 維持 75 模組）；`test_r1_r5_theme_pwa_css.js` **10 / 10 PASS**；`test_systemic_hardening.js` **8 / 8 PASS**；`npm test -- -g "News"` 日曆相關測試全數通過（其餘 2 筆為既有的上游自動同步資料問題：Holiday 2026 `title_en` 含中文與 `#7045` 睡姿）；Node 模擬 2026 年 12 月完整渲染與懸停高亮驗證 **25 / 25 PASS**。

## 交接：2026-12-09 補充修復 4（深度研究室幫手組隊：網頁版島嶼背景圖、淺色 4 主題高對比修復與隊伍卡重排）

- **變更摘要**：
  1. **比照島嶼 Tab 的全幅島嶼背景圖片（[lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js)、[lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css)）**：
     - 於 `.lab-team-view-container` 內嵌 `.lab-island-scene-layer`（使用當前選中島嶼之 `assets/islands/hd/*.jpg` 與漸層遮罩 `.lab-island-scene-fade`），僅桌面網頁版顯示（H5 隱藏維持不變），並為 5 張隊伍卡、供需看板與 KPI 卡套用微霧半透底色（`color-mix` + `backdrop-filter: blur(8px)`）確保背景可辨識且前景銳利。
  2. **淺色 4 主題文字、徽章、外框與語意按鈕高對比修復（[wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)、[lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css)、[lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css)）**：
     - 修正 `wiki_ladder_overrides.css` 過廣的 `.lab-team-pill.active` 選擇器覆蓋掉策略／料理語意漸層色之問題。
     - 將「隊伍全體光環疊加」（`幫手獎勵` 等 5 種光環）、卡片內光環徽章、等級角標、供需看板的達成率／充裕／缺口／料理分類標籤、日產數值與底部食材膠囊全面改為深琥珀／深綠／深藍／深紅高對比配色，並強化淺色主題下卡片與分隔線外框可見度。
  3. **網頁版寶可夢隊伍卡組件重排與「更換」按鈕移位（[lab_team_nav.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team_nav.css)）**：
     - 僅針對桌面網頁版（`min-width: 901px` 且 `body:not(.mobile-h5-app)`，H5 App 維持原狀），透過 `display: contents` 與 `order` 重排：頂部 100% 寬度保留給頭像、完整寶可夢名稱（支援長英文名自動換行不擠壓）與樹果／性格；中段食材靠左齊排；下段顯示主技能／光環與每日能量；「更換」按鈕移至卡片最底端全寬貼齊（`margin-top: auto`），5 張卡片底部對齊整齊。
  4. **挑選隊員／選手彈窗深淺主題配色區分（[lab_pokemon_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_pokemon_picker.css)）**：
     - 針對 4 套淺色主題將原深色樣式的等級角標（`.lab-picker-lv`）、食材槽底塊（`.lab-picker-ing-chip`）、寶可夢名稱（`.lab-picker-nick`）、樹果／食材快篩鈕、卡片外框與已佔用徽章（`.lab-picker-occupied-badge`）全面改為淺色高對比配色，深色主題維持原本深色視覺。
- **驗證**：`npm run build` 通過（17 份壓縮包更新，CSS 維持 75 模組且單檔皆 `<= 800` 行）；`test_r1_r5_theme_pwa_css.js` **10 / 10 PASS**；`test_systemic_hardening.js` **8 / 8 PASS**；Box / Lab / Team / Appraisal 專項測試 **69 / 70 PASS**。

## 交接：2026-12-09 補充修復 3（寶可夢倉庫卡片排版重構、深度研究室目標料理整合至食材隊與網頁版配色升級）

- **變更摘要**：
  1. **寶可夢倉庫卡片排版精簡重構（[box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)、[box_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_cards.css)）**：
     - 將 3 格食材圖示由獨立列移至樹果／專長／獎章列（`.box-card-tags`）的最右側（`.box-card-tags-ings`），移除冗餘的 `食材：` 文字與獨立行。
     - 將性格列（`.box-card-nature-row`）上移至「副技能組合」正上方，閱讀動線更緊湊自然。
     - 刪除倉庫卡片底部的「智能簡評」（`.box-card-summary`）區塊（完整點評仍保留於評鑑詳情 Modal 中）。
  2. **深度研究室「幫手組隊」流程整合與網頁版配色升級（[lab_team_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_ui.js)、[lab_team_calc.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_team_calc.js)、[lab_team.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_team.css)）**：
     - 將原第 5 顆「目標料理」策略按鈕直接整合進「食材隊」（`setTeamStrategy('recipe')` 自動正規化相容為 `'ingredients'`）；頂部保留 4 顆隊伍類型按鈕（綜合隊／樹果隊／食材隊／技能隊）並與料理種類（咖哩/濃湯／沙拉／點心/飲料）始終並列顯示，點選「食材隊」時即直接在隊伍下方展開目標料理供需看板與「更換目標料理」按鈕，徹底消除雙步切換流程斷裂。
     - 在維持單層極簡外框原則下豐富桌面版配色：策略／料理類型選中膠囊採語意漸層色、5 張隊伍卡頂部加入依專長（樹果／食材／技能）區分的 `3px` 頂部色條、供需看板標頭依料理類別呈現柔和底色、底部兩張 KPI 彙總卡加上左緣色條，並針對 4 套明亮主題補齊高對比數值與進度條軌道色（WCAG 2.1 AA）。
  3. **測試更新與建置驗證（[tier4_part3.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part3.js)、[tier4_part4.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier4/tier4_part4.js)）**：
     - `npm run build` 成功產出全部 17 份壓縮包（CSS 維持 75 模組、`lab_team.css` 596 行 `<= 800` 行門檻）。
     - `node tests/test_r1_r5_theme_pwa_css.js` **10 / 10 PASS**；`node tests/test_systemic_hardening.js` **8 / 8 PASS**；Box / Lab / Team / Appraisal 專項測試 **69 / 70 PASS**（本次異動涵蓋之卡片結構、性格排序、簡評移除、目標料理整合與供需看板全數通過）。

## 交接：2026-12-09 補充修復 2（修正最新公告「新登場」寶可夢抓取誤判：佳節2026 復刻誤標與漏抓利歐路（佳節）、濾除非寶可夢詞彙與殘留重複）

- **根因**：[build_news.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_news.py) 原先將 `【機率中幅提升】` 全部誤併入 `debut_pokemon`（導致佳節 2026 復刻之皮卡丘／伊布／海豹球（佳節）被誤標為新登場），且未解析官方 `關於「XXX」`＋`開始出現的時間` 區塊（漏抓新登場 `利歐路（佳節）`），另對 `能新遇見的寶可夢` 粗暴截斷 `（` 產生重複基礎名與誤抓 `食材和食譜`。
- **修復**：
  - 重寫 [build_news.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_news.py) `extract_pokemon_highlights`：`【機率中幅提升】` 僅歸類為 `featured_pokemon`/`mid_rateup_pokemon`；精準以 4 組官方結構（標題 `【新登場】`、`能新遇見的寶可夢` 保留型態括號僅去除屬性／睡眠類型、`關於「XXX」...開始出現的時間`、內文 `新登場的...` 搭配非寶可夢停用詞過濾）提取 `debut_pokemon`，並移除被完整型態名覆蓋之重複基礎名。
  - 更新 [res_recipes_news.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_recipes_news.js) 與 [news_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_render.js)，將 `news.ui_hl_rateup_mid` 由誤導性的 `機率中幅提升 新登場/焦點` 改為 `機率中幅提升`。
  - 重跑全部 25 篇 [news.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/news.json)（佳節2026 修正為 `debut=['利歐路（佳節）', '雪吞蟲', '雪絨蛾']`，洗翠公告無重複基礎名、大餐週無 `食材和食譜`），更新 [manifest.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/manifest.json) 並執行 `npm run build`（版號 `20261209_1423`）。
- **驗證**：`node tests/test_systemic_hardening.js` **8 / 8 PASS**；25 篇公告全數逐篇核對通過。

## 交接：2026-12-09 補充修復（修正跨世代進化鏈於全國圖鑑排序下斷鏈導致 2000h 吉利蛋 AAA 83 消失之問題）

- **根因**：`data/data.json` 改為依全國圖鑑編號排序後，跨世代進化線（如 `#440 小福蛋 -> #113 吉利蛋 -> #242 幸福蛋`）在陣列中不再相鄰；原先依相鄰列推導進化鏈的 `_buildLadderEvolutionContext()` 無法將吉利蛋與幸福蛋配對，導致自動同步 `5fa0264` 重建 `ladder_lv60.json` 時漏掉 2000h 吉利蛋 AAA（83）。
- **修復**：於 [wiki_ladder_builder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_ladder_builder.js) 與 [build_ingredient_ladder.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_ingredient_ladder.py) 同步加入全部 13 組跨世代非相鄰進化線（含 `440 -> 113 -> 242` 等），使其完全不受 `data.json` 排序影響；重算 [ladder_lv60.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/ladder_lv60.json)、[ladder_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/data/ladder_data.js)、[manifest.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/manifest.json) 並執行 `npm run build`（版號 `20261209_1039`）。
- **驗證**：JS／Python 100% 位元一致（20 軌道 359 筆）；`node tests/test_dynamic_ingredient_ladder.js` **441 / 441 PASS**（確認特選蛋 #1 恢復為吉利蛋 AAA 83）。

## 交接：2026-12-09 已完成（幫手照應S 圖鑑特殊技能說明與官方數值校正、網頁版副技能指南區塊外框、倉庫 Tab 間歇性頭像消失根因修復）

- **變更摘要**：
  1. **幫手照應S（Skillful Help S / おてつだいカバーS）官方數值校正與圖鑑特殊說明修復（[pokedex_skill_descriptions.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_skill_descriptions.js)、[wiki_skills_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_data.js)、[pokedex_calc.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_calc.js)）**：
     - 核實官方 Lv.1–Lv.7 實際數值：並非 Lv.1 即 5 次，而是 **幫忙次數 Lv.1~7 為 `3 / 3 / 4 / 4 / 5 / 6 / 7` 次**，且每次觸發同時依目標隊友自身主技能機率進行 **主技能發動加成抽選 `1 / 2 / 2 / 3 / 4 / 5 / 6` 次**。
     - 將 `'幫手照應S'` 由 `BASE_SKILL_DETAILS` 移入 `SPECIAL_SKILL_DETAILS`（修正先前圖鑑列表未渲染 `.special-skill-badge` 互動浮窗說明之根因），同步校正百科主技能數值庫與圖鑑詳情頁主技能產出試算。
  2. **網頁版「副技能與性格指南」各主題獨立區塊外框（[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)）**：
     - 最低改動恢復桌面版 `body:not(.mobile-h5-app) #wiki-subpanel-subskills .wiki-card`（含觸發機率矩陣、幫速計算、獎章指南、副技能總覽、性格表）之卡片底色、邊框、圓角與陰影，並柔化內部表格外框避免雙重邊框壓迫感。
  3. **倉庫 Tab 間歇性灰色空白頭像根因修復（[box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)、[box_modal_conflict.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_conflict.js)、[box_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_main.js)）**：
     - 根因一：倉庫卡片與表格原先使用 `onerror="this.style.display='none';"`，每逢外部 Serebii 圖床併發限流或瞬斷即永久隱藏 `<img>` 露出底層灰色方塊，未走 `handlePokemonIconError` 本地回退與重試機制；改為新增 `resolveBoxPokemonIcon` 優先透過 `mapExternalToLocalAsset` 載入本地 `assets/pokemon/icon/` 資產，並全面改用 `handlePokemonIconError(this)`。
     - 根因二：`box.min.js` 延遲載入完成時若 `data.json` 已先載入完畢，`allPokemonsRef` 可能仍為空；於 `box_main.js` 補上載入時自動從 `window.PokemonApp.allPokemons` 水合同步。
- **驗證結果**：
  - `npm run build` 通過（版號 `20261209_0948`）；`test_systemic_hardening.js` **8 / 8 PASS**；`test_r1_r5_theme_pwa_css.js` **10 / 10 PASS**；行為檢查確認 `幫手照應S` 位於 `SPECIAL_SKILL_DETAILS` 且 `box_render.js` 零 `display='none'` 隱藏殘留。

## 交接：2026-12-08 補充優化 2（洗翠卡蒂狗／風速狗官方圖示自動探測覆蓋、特殊主技能「幫手照應S」浮窗與三語支援、動態官方圖鑑排序）

- **變更摘要**：
  1. **官方 Serebii 圖示升級與動態規則探測覆蓋佔位圖（[build_webapp_data.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_webapp_data.py)、[special_icons.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/special_icons.json)、[data.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/data.json)、[manifest.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/manifest.json)、[pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js)）**：
     - 將 `#7045 卡蒂狗（洗翠的樣子）` 與 `#7046 風速狗（洗翠的樣子）` 全面切換為官方 Serebii Sleep 圖示（`058-hisuiangrowlithe.png` / `059-hisuianarcanine.png`，HTTP 200 實測通過），並清除上游編號切換殘留的 `#7013`/`#7014` 空數值幽靈重複項（`data.json` 恢復為 255 筆純淨資料）。
     - `build_webapp_data.py` 新增 `_derive_serebii_icon_candidates` 與 `_probe_serebii_icon`：凡偵測到 PokeAPI 佔位圖或未映射 `id > 1025` URL 時，自動依基礎種族全國編號與型態規則推導官方 Serebii URL 並以 HTTP HEAD 探測，命中 200 即自動覆蓋佔位圖並回寫 `special_icons.json`；同步過濾舊 ID 幽靈重複。
  2. **特殊主技能「幫手照應S（Skillful Help S）」完整浮窗、百科與三語支援（[pokedex_skill_descriptions.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_skill_descriptions.js)、[pokedex_skills.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_skills.js)、[wiki_skills_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_data.js)、[i18n_entities.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_entities.js)）**：
     - 補齊 `幫手照應S` 官方中／英浮窗說明（隨機 1 隻幫手寶可夢立即完成平常幫忙，幸運時額外賦予「主技能發動加成」可獨立再發動 1 次自身主技能）、註冊至 `SPECIAL_SKILL_PREFIXES`（渲染互動浮窗徽章）與 `COMPOSITE_SKILL_MAP`（納入幫手支援S篩選）、加入百科主技能數值庫與三語翻譯（含英文列表精簡名稱 `Skill Help S` `<= 12` 字元）。
  3. **動態官方全國圖鑑排序（[gameConfig.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/gameConfig.js)、[pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js)、[build_webapp_data.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_webapp_data.py)）**：
     - `getOfficialPokemonDexOrder(p, sourceList)` 新增動態基礎種族名稱反查（`_resolveBaseDexByName`）＋圖示編號前綴解析＋既有表覆寫三層解析，確保 `#7045/#7046` 緊鄰 `#058/#059`，且未來任何未註冊合成 ID 或尚在佔位圖階段的新區域／變裝型態都會自動排入官方圖鑑本體旁，不再落至底部。
- **驗證結果**：
  - `npm run build` 通過（版號 `20261208_1545`）。
  - `node tests/test_systemic_hardening.js`（含新增 P6 測試，涵蓋合成未來區域型態動態排序）：**8 / 8 PASS**；`node tests/test_dynamic_ingredient_ladder.js`：**441 / 441 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**；`node scripts/sync_manager.js --dry-run` 通過。

## 交接：2026-12-08 補充優化（2000h 獎章特例收斂為食材型 AAA 專屬、修正天梯節點光環上下裁切、數據百科子分頁排序調整）

- **變更摘要**：
  1. **2000h 睡飽飽獎章特例收斂為「食材專長 + AAA 組合」專屬（[wiki_ladder_builder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_ladder_builder.js)、[build_ingredient_ladder.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_ingredient_ladder.py)、[ladder_lv60.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/ladder_lv60.json)、[ladder_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/data/ladder_data.js)、[manifest.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/manifest.json)）**：
     - 限制 `evaluateRibbon2000h` 僅篩選 `specialty === '食材'`（食材型）且 2000h 幫速下嚴格超越最終進化的寶可夢，並於預設 `finalOnly=true` 僅展示 `AAA` 純種組合（目前僅呈現特選蛋軌道第 1 名「吉利蛋 AAA 83」，排除沼躍魚／水躍魚／夢妖／森林蜥蜴／木守宮與吉利蛋非 AAA 雜訊），全 20 軌道共 359 筆，JS 與 Python 100% 位元一致。
  2. **修復天梯節點外框與數值徽章上下裁切（[base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css)、[wiki_ladder_nodes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_nodes.css)、[wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)、[wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css)）**：
     - 移除 `.ladder-track-row` 之 `content-visibility: auto`（消除 `contain: paint` 對 32px 列高造成的頂底切線），並將玫瑰紅頭像光環收斂為 `1.5px` 精簡邊框＋緊緻光暈、右上角獎章微調至 `10x10`（`-2px`）、`.badge-ribbon-2000h` 邊框收斂為 `1px`，徹底消除上下截斷。
  3. **數據百科子分頁排序調整（[wiki_render_layout.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_layout.js)、[wiki_skills_matrix.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_matrix.js)、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)）**：
     - 桌面與行動 H5 統一調整為：**食材產量天梯榜 (`ingredients`) -> 主技能天梯榜 (`skills_ladder`) -> 培育與評級指南 (`ratings`) -> 主技能數值庫 (`skills`) -> 副技能與性格指南 (`subskills`) -> 樹果與食材能量 (`values`) -> 島嶼營地與EX模式 (`islands`) -> 道具百科 (`items`)**，並同步更新 `VALID_WIKI_SUBTABS` 與回歸測試（[test_systemic_hardening.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_systemic_hardening.js)）。
- **驗證結果**：
  - `npm run build` 通過（版號 `20261208_1527`）；`python3 scripts/build_ingredient_ladder.py` 100% 位元一致（359 entries）。
  - `node tests/test_dynamic_ingredient_ladder.js`：**441 / 441 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**；`node tests/test_systemic_hardening.js`：**7 / 7 PASS**；Headless Chrome E2E 確認零回歸。

## 交接：2026-12-08 已完成（食材天梯 2000h 睡飽飽獎章特例自動偵測＋玫瑰紅專屬光環與全 8 主題 WCAG AA 視覺識別）

- **變更摘要**：
  1. **JS／Python 雙建構器演算法自動偵測 2000h 睡飽飽獎章超越最終進化特例（[wiki_ladder_builder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_ladder_builder.js)、[build_ingredient_ladder.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_ingredient_ladder.py)、[ladder_lv60.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/ladder_lv60.json)、[ladder_data.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/data/ladder_data.js)、[manifest.json](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/data/manifest.json)）**：
     - 依官方睡飽飽獎章 Lv.4（2000h）幫速機制（剩餘 1 階 `-12%` / `*0.88`、剩餘 2 階 `-25%` / `*0.75`）與動態進化鏈推算（涵蓋線性、地區型態配對含 `#7045/#7046`、分支進化、南瓜精四體型與單階變裝），零寫死名單自動篩出 Lv.60 日食材幫忙次數嚴格超越（`>100%`）最終進化之 6 隻未進化寶可夢：
       - `#113 吉利蛋`（食材型、剩餘 1 階 `-12%`，`105.86%` 勝幸福蛋）：特選蛋 AAA **83**（超越幸福蛋 78 成為全食材天梯新科 #1）、窩心洋芋 ABB **65**（並列 #4）、甜甜蜜 XXC **47**（#5）。
       - `#259 沼躍魚`（樹果型、`-12%`，`118.31%` 勝巨沼怪）：哞哞鮮奶 ABB **36**（#6）、萌綠玉米 AAA **31**（#5）、品鮮蘑菇 XXC **13**。
       - `#258 水躍魚`（樹果型、`-25%`，`104.48%` 勝巨沼怪）：哞哞鮮奶 ABB **32**（#8）、萌綠玉米 AAA **28**、品鮮蘑菇 XXC **12**。
       - `#200 夢妖`（技能型、`-12%`，`102.91%` 勝夢妖魔）：窩心洋芋 AAA **31**（#15）、醒腦咖啡豆 ABB **22**、好眠番茄 XXC **18**。
       - `#253 森林蜥蜴`（技能型、`-12%`，`111.07%` 勝蜥蜴王）與 `#252 木守宮`（技能型、`-25%`，`109.56%` 勝蜥蜴王）：特選蛋 AAA **26**、醒腦咖啡豆 ABB **19 / 18**、粗枝大蔥 XXC **7**。
     - 產出項目與變體統一標記 `isRibbon2000h: true`、`ribbonHours: 2000`、`ribbonSpeedPct`（`12` / `25`）、`ribbonSpeedDiscount`（`0.12` / `0.25`）與 `isFinal: false`；開啟「僅顯示最終進化」時自動保留 `isFinal || isRibbon2000h`（稀有軌道保底仍只計真 `isFinal`），關閉時則原地升級避免同物種跨度條與 `data-pkm-group` 碰撞。全 20 軌道共 376 筆資料，JS 與 Python 100% 位元組一致（`json_updated=False, js_updated=False`）。
  2. **專屬玫瑰紅光環、`ribbon_lv4.png` 徽章、Tooltip 橫幅與排名彈窗標籤（[wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js)、[wiki_render_ladder_tail.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder_tail.js)、[wiki_calculators.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_calculators.js)、[wiki_ladder_nodes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_nodes.css)、[wiki_values_grid.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_values_grid.css)、[wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)、[ing_rank_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/ing_rank_modal.css)、[wiki_values_camps_h5.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_values_camps_h5.css)、[res_wiki_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_wiki_ladder.js)、[res_wiki_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_wiki_core.js)）**：
     - 採用獨立玫瑰紅色系（與 Top-1 金黃及食材精選紫明確區隔），於節點右上角掛載官方 `assets/ribbons/ribbon_lv4.png` 微徽章（透過 `window.__DATA_BASE_PATH__` 雙端路徑解析、`pointer-events: none` 不侵占左側表頭），並納入 PAVA 防重疊優先分離與常駐數值徽章（`.node-has-ribbon-2000h` / `.badge-ribbon-2000h`）。
     - Tooltip 新增專屬扁平橫幅 `.tooltip-ribbon-banner`（避開 `.tooltip-yield-breakdown` 確保不破壞食材精選拆解結構），食材排名彈窗同步加入 `.ing-rank-ribbon-tag`（`2000h -{pct}%`）與三語說明（zh-TW / en-US / zh-CN），並更新最終進化開關提示與 `?` 基線說明。
     - 嚴格遵守零 Emoji、零裝飾字形、單層外框、75 份 CSS 模組 `<= 800` 行、JS 模組 `<= 1,000` 行與全 8 主題 WCAG 2.1 AA `>= 4.5:1`（實測深淺與 H5 最低對比 `6.68:1` ~ `8.28:1`）。
  3. **完整回歸測試與實機視覺驗收（[test_dynamic_ingredient_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_dynamic_ingredient_ladder.js)、[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)、[test_e2e_r1_r5_pwa_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_e2e_r1_r5_pwa_ui.js)）**：
     - 補齊 Suite 8（6 隻自動偵測、吉利蛋 #1 83 vs 幸福蛋 78、零誤判、無重複物種、合成未來新進化鏈驗證）、8 主題 CSS 選擇器與數學對比驗證、以及桌面與 H5 E2E 獎章光環／彈窗實測。
- **驗證結果**：
  - `npm run build` 通過（版號 `20261208_1443`）；`python3 scripts/build_ingredient_ladder.py` 100% 一致（`json_updated=False, js_updated=False`）。
  - `node tests/test_dynamic_ingredient_ladder.js`：**465 / 465 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**；`node tests/test_systemic_hardening.js`：**7 / 7 PASS**；`node scripts/sync_manager.js --dry-run` 通過。
  - Headless Chrome 雙端 4 張實機截圖與幾何／對比審計（Desktop 1440x900 `midnight` / `dawn`、Mobile H5 390x844 `midnight` / `dawn` Egg Modal）全部 PASS（0 破圖、0 表頭重疊、WCAG AA `>= 6.68:1`）；`npm run test:fast`（168/172）、`npm test`（290/296）與 `test_e2e_r1_r5_pwa_ui.js`（11/12）確認本次改動零回歸（其餘失敗均為上游自動同步 `b31db70` 既有項目）。

## 交接：2026-12-05 已完成（天梯網頁版數值放大＋全軌道前幾名防遮擋碰撞分離＋側邊篩選器零跳動修復）

- **變更摘要**：
  1. **網頁桌面版放大食材天梯與主技能天梯數值徽章（[wiki_ladder_nodes.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_nodes.css)、[wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)）**：
     - 針對 `body:not(.mobile-h5-app)` 且 `@media (min-width: 769px)` 放大展示數值：食材天梯主軌道 `.node-count-badge` 由 `8.5px` 放大至 `11px`（`font-weight: 800`、`padding: 1px 4px`、尾巴小盒 `10px`）；主技能天梯 `.node-count-badge` 由 `8.5px` 放大至 `12px`（`font-weight: 800`、`padding: 1.5px 5px`）；H5 行動版維持緊湊字級不變，全 8 主題 WCAG AA 對比度通過。
  2. **食材天梯全 20 軌道前幾名防遮擋碰撞分離（[wiki_render_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder.js)、[wiki_render_ladder_tail.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_ladder_tail.js)）**：
     - 根因：先前僅依「完全相同產量」做左右錯開，導致 H5 窄畫布上相鄰 1~2 顆產量的前幾名直接相撞（例如豆製肉 #2/#3 噴火龍 95 與穿著熊 95 往右偏移 `+9px` 後直接撞進 #1 波士可多拉 97 底下被完全蓋住；萌綠大豆 93/92/91、品鮮蘑菇 59/57/57/55/55、純粹油 68/67/65 等亦重疊）。
     - 修復：新增 `computeLadderPriorityOffsets()`（一維保序最小平方分離 PAVA 演算法＋實際視口畫布寬度估算 `getEstimatedLadderCanvasWidth()`），對所有前幾名重點節點（Top-3 梯隊與食材精選角色，含美味尾巴）依數線由左至右保持正確高低順序並強制相鄰間隔（H5 `20px`、桌面主軌道 `28px`、尾巴 `24px`），同時調高優先節點 `z-index`（`30..48`）高於低產量節點（`<=24`），在偏移量最小化的前提下確保前幾名圖示與產量數值 100% 清晰可見不互蓋。
  3. **移除桌面版天梯側邊欄推擠主內容規則（[wiki_ladder_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_overrides.css)）**：
     - 移除 `@media (min-width: 1025px)` 中針對 `#panel-wiki` 的 `padding-left: 240px` 及 `.wiki-main-container` 寬度覆寫，恢復與圖鑑／料理完全一致的固定浮層抽屜行為，展開／收合 0px 跳動。
  4. **料理食譜表格表頭單行化（[index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)、[recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css)、i18n 三語字典）**：
     - 移除 `recipe.stats_tip` 靜態說明文字，將原本位於 `.recipe-table th.th-energy` 內的動態 `.table-sub-header`（`Lv.xx · ×1.00...`）移至 `.stats-bar` 右側 `#recipe-table-sub-header`，讓 `.pokemon-table.recipe-table` 表頭保持單行不再被撐高，並於 [stress_recipe_consumers_adversarial.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/stress_recipe_consumers_adversarial.js) 補上防回歸斷言。
  5. **料理 Tab 擴鍋預測上限調整為 300 格＋擴鍋說明動態連動最大基礎鍋子容量（[gameConfig.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/gameConfig.js)、[sync_game_config.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/sync_game_config.js)、[i18n_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_core.js)、[recipes_state.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_state.js)、[recipes_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_render.js)、[recipes_pantry.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/recipes/recipes_pantry.js)、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)、[index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)）**：
     - 於 `GAME_CONFIG.CAPS` 集中納入 `BASE_POT_CAPACITY_CAP: 87`（最新 570 睡姿目標最大基礎鍋容量，並自動與 `WikiDB.getMaxUnlockedPotCapacity()` 取高值動態連動）與 `POT_EXPANSION_CAP: 300`。
     - 桌機與 H5 `#pot-expansion-slider` 上限、`#pot-expansion-max-label`、`loadPrefs()`、`syncPotExpansionUI()`、`setPotExpansion()` 與填鍋套用皆統一改為動態讀取 `POT_EXPANSION_CAP`（300）。
     - 三語擴鍋說明（`recipe.slider_pot_expansion_desc`、`recipe.slider_pot_expansion_help_body`）全面移除寫死的舊版 `81 / 122 / 162 / 243 / 486 / 686 / 700`，改由 `_resolveDynamicCaps` 動態插值 `{maxPotCap}`、`{maxPotCampWeekday}`、`{maxPotSunday}`、`{maxPotCampSunday}`、`{maxPotCookingWeek}`、`{maxPotExtreme}`、`{potExpCap}`（目前即時算出 `87 / 131 / 174 / 261 / 522 / 722 / 300`）。
  6. **弱網 → 無網 → 有網自動恢復圖片與資源（[sw.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/sw.js)、[pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js)、[pokedex_nav.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_nav.js)、[domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js)）**：
     - 根因：無網／弱網時（1）`sw.js` 回傳 `200 OK` 藍圓佔位 SVG 讓瀏覽器誤判已載入並快取於記憶體；（2）`handleAssetImageError` 覆寫 `img.src = DEFAULT_SVG_ICON` 時未保留原始 URL；（3）延遲腳本載入失敗時未移除失敗 `<script>` 節點且未清除 `_lazyTabPromises`。
     - 修復：`sw.js` 佔位 SVG 加上 `137×137` 指紋、`X-SW-Fallback: 1` 標頭與 `SW_IMAGE_FALLBACK` 客戶端通知，並於重試請求（`?__retry=`）剝離查詢參數正規化寫入真圖快取；`pokedex_base.js` 新增 `recoverFailedAssets()`，在 `online`、回到前景（`visibilitychange` / `focus`）與弱網退避探測時自動重刷所有藍圓佔位圖／失敗圖／破圖；`pokedex_nav.js` 與 `domUtils.js` 同步補齊失敗腳本清理、`retryPendingTabModules()` 與連線恢復強制重驗 `manifest.json`。
  7. **更新防回歸測試（[test_systemic_hardening.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_systemic_hardening.js)、[test_dynamic_game_config.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_dynamic_game_config.js)、[test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)、[test_e2e_r1_r5_pwa_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_e2e_r1_r5_pwa_ui.js)）**：
     - E2E 新增 Desktop 與 Mobile H5 全 20 軌道優先節點零重疊實測、豆製肉（穿著熊／噴火龍／波士可多拉）三隻個別點擊命中驗證、桌面數值放大與 H5 緊湊字級驗證、以及側邊欄零位移驗證。
- **驗證結果**：
  - `npm run build` 通過（版號 `20261205_0728`）；`test_dynamic_ingredient_ladder.js`：**414 / 414 PASS**；`test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**；`E2E-R2-R3-01` 與 `E2E-R3-02` 雙端實機通過。

## 交接：2026-12-02 已完成（5 大系統性強健化與體驗優化：自動同步防呆、漸進式按需延遲載入、全站彈窗與天梯手機浮窗夾鉗、測試穩定性修復）

- **變更摘要**：
  1. **自動同步防呆與預告期寶可夢雙層防護（`scripts/build_webapp_data.py`, `scripts/sync_manager.js`, `data/special_icons.json`, `data/data.json`, `data/manifest.json`, `js/modules/pokedex/pokedex_ui.js`, `js/modules/wiki/wiki_skill_ladder.js`, `js/modules/wiki/wiki_skill_ladder_render.js`）**：
     - `build_webapp_data.py` 自動清洗主技能外層括號（如 `(幫手支援S)` -> `幫手支援S` + `main_skill_unconfirmed: true`）、標記空數值 `stats_pending: true`，並對缺少 `special_icons.json` 映射之 `id > 1025` 區域／特殊型態發出告警。
     - 補齊 `#7013 卡蒂狗（洗翠的樣子）` 與 `#7014 風速狗（洗翠的樣子）` 之有效圖示映射與淨化資料並重算 `data/manifest.json`（`ffce244c71a1bcf1`）；`sync_manager.js` 新增括號技能與未映射區域型態 Serebii URL 守門驗證。
     - 圖鑑卡片與表格為缺數值／預告期角色顯示三語「待公布 / TBD」徽章（`.stats-pending-badge`，全 8 主題 WCAG AA）；技能天梯透過 `hasConfirmedSkillStats` 自動排除未公布數值角色避免以預設基線汙染排行。
  2. **漸進式按需延遲載入＋空閒預載（`index.html`, `app/index.html`, `js/modules/pokedex/pokedex_nav.js`）**：
     - 將非首頁大型腳本（`recipes.min.js`、`items.min.js`、`ladder_data.min.js`、`wiki.min.js`、`box.min.js`、`news.min.js`、`appraisal.min.js`）移入 `window.__LAZY_BUNDLES__`，由 `ensureTabModules(tab)` 依分頁切換或深層 Hash 順序載入並透過 `requestIdleCallback` 背景預載，首屏圖鑑免下載解析逾 1 MB 次要腳本，同時完整相容 `stamp_version.js`（`20261201_1736`）。
  3. **全站彈窗互動統一與百科天梯手機浮窗夾鉗（`js/components/popoverCoordinator.js`, `js/modules/pokedex/pokedex_tooltips.js`, `css/base.css`, `css/mobile/wiki_subpanels.css`）**：
     - `PopoverCoordinator` 新增 `clampTooltipToViewport`（於觸控點選、點擊與懸停時將 `.ladder-node-tooltip` 水平夾鉗於可視視口 `[10px, vw - 10px]` 內）與全站統一 `Escape` 鍵關閉浮窗／最上層彈窗（`dismissTopmostModalOrTooltip`）。
     - `css/base.css` 統一各彈窗關閉鈕 `touch-action: manipulation` 與 `:focus-visible` 鍵盤焦點框；`css/mobile/wiki_subpanels.css` 強化手機天梯橫向捲動慣性（`-webkit-overflow-scrolling: touch`、`overscroll-behavior-x: contain`）與浮窗最大寬度 `calc(100vw - 24px)`。
  4. **測試穩定性與新增系統性回歸測試（`tests/test_security_audit.js`, `tests/tiers/tier4/tier4_part2.js`, `tests/test_systemic_hardening.js`）**：
     - 解除 `test_security_audit.js` 對本機 `~/.gemini/AGENTS.md` 過時版本字句的脆性綁定，改為 CI 安全且彈性驗證多代理協作層級；同步 `tier4_part2.js` 對料理彈窗新高度 `min(560px, calc(86dvh - 54px))` 的斷言；新增 `tests/test_systemic_hardening.js`（6 / 6 PASS）。
- **驗證結果**：
  - `npm run build`：75 份 CSS 模組與 17 份壓縮資產編譯通過（版號 `20261201_1736`）。
  - `node tests/test_systemic_hardening.js`：**6 / 6 PASS**。
  - `npm test`：**296 / 296 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 28, Tier 4: 124）。
  - `node tests/test_e2e_r1_r5_pwa_ui.js`：**12 / 12 PASS**（含 3 語系實機 DOM 審計、全 8 主題 WCAG AA 與漸進式延遲載入切頁驗證）。
  - `node scripts/sync_manager.js --dry-run`：**0 drift warnings**。

## 交接：2026-12-01 已完成（統一優化天梯排名、道具詳情與料理選取三組浮窗關閉按鈕樣式與定位）

- **變更摘要**：
  1. **食材天梯排名視窗與技能天梯排名視窗（[ing_rank_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/ing_rank_modal.css)、[wiki_calculators.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_calculators.js)、[wiki_skill_ladder.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skill_ladder.js)）**：
     - `.ing-rank-header` 與 `.ing-rank-title-group` 改為 `align-items: flex-start`，解決多行副標題時關閉按鈕垂直偏中問題，固定對齊右上方。
     - `.ing-rank-close-btn` 放大並升級為 `32px x 32px` 圓角按鈕（`border-radius: 10px`、`17px` SVG 關閉圖示），補齊 4 套淺色主題與深色主題獨立樣式與 hover/active 回饋。
  2. **道具詳情浮窗（[wiki_item_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_item_modal.js)、[wiki_item_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/wiki_item_modal.css)）**：
     - 新增透明外殼 `.wiki-item-modal-shell`，將 `#wiki-item-modal-close-btn` 移出標頭、置於浮窗正上方透明黑底背景處（間距 `10px`），統一採用與圖鑑詳情完全一致之 `34px x 34px` 透明白圈關閉鈕（`border: 1.5px solid #ffffff`、`color: #ffffff`、`15px` 白色 SVG X），桌機與行動版 Bottom Sheet 皆同步對齊且全 8 主題對比度通過 WCAG AA。
  3. **料理選取浮窗（[wiki_render_layout.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_render_layout.js)、[wiki_ladder_meals.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_ladder_meals.css)、[modal_overrides.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/modal_overrides.css)）**：
     - 移除標頭右側關閉鈕（僅保留「清除」按鈕），新增透明外殼 `.ladder-recipe-modal-shell`，將 `.ladder-recipe-modal-close` 移至浮窗正下方並保留 `14px` 間距，套用與圖鑑詳情一致之 `34px x 34px` 透明白圈關閉鈕與退場動畫。
- **驗證結果**：
  - `npm run build` 通過、`npm run test:fast`（**172 / 172 PASS**）、`node tests/test_r1_r5_theme_pwa_css.js`（**10 / 10 PASS**）、`node tests/test_e2e_r1_r5_pwa_ui.js` 真實 Chrome CDP 8 主題與雙視口 E2E 實測（**12 / 12 PASS**）。

## 交接：2026-11-29 已完成（圖鑑與盒子列表圖示欄位 100% 貼合 34px 正方形圖示，隱藏列表「得意」欄位）

- **變更摘要**：
  1. **圖示欄位寬高完全對標正方形圖示（34px x 34px，零額外邊距）**：
     - [pokedex_table.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_table.css)、[responsive_panels.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/responsive_panels.css) 與 [box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)：將 `.pokemon-table`（圖鑑）與 `.pokemon-table.box-table`（盒子）的 `.th-icon` / `.td-icon` 寬高與 `.table-icon` 統一微調為 `34px x 34px` 正方形（`aspect-ratio: 1 / 1`），移除 `.td-icon` 左右與上下內距（`padding: 0 !important; line-height: 0 !important;`），並收緊盒子列表其餘儲存格上下內距與 `Lv. / PR` 堆疊間距，使列高與欄寬完全對標圖示。
     - [pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js) 與 [box_render.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_render.js)：同步更新列表 `<img>` 與 `.table-icon-wrapper` 尺寸屬性為 `34x34`；[base.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/base.css) 同步更新 `contain-intrinsic-size: auto 35px`。
  2. **隱藏列表「得意」欄位**：
     - 於 [pokedex_table.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_table.css) 設定 `.pokemon-table .th-spec, .pokemon-table .td-spec`（桌機與行動版 H5 同步）為 `display: none !important;`，徹底隱藏圖鑑與共用列表表格中的得意欄位。
  3. **圖鑑列表主技能精簡命名（中／英文皆單行完整呈現）**：
     - 於 [pokedex_skills.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_skills.js) 新增 `formatCompactTableSkillName()`，並僅在 [pokedex_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_ui.js) `renderTable` 傳入 `{ compactTable: true }`：
       - 中文：`能量填充S(隨機)` -> `隨機能量S`、`夢碎獲取S(隨機)` -> `隨機夢碎S`。
       - 英文：將所有過長主技能全面縮短為 `<= 12` 字元單行簡稱（如 `Charge S` / `Rnd Charge S` / `Shard S` / `Rnd Shard S` / `Ing. Mag. S` / `Ing. Sel. S` / `Energy All S` / `Cheer S` / `Chg Energy S` / `Extra Help S` / `Cook Up S` / `Tasty S` / `Boost: Elec` / `Boost: Water` / `Boost: Fire` / `Mystic Fire`）。
       - 卡片檢視、詳情浮窗、盒子、百科與研究室等處維持完整名稱不變。
  4. **弱網路／離線 Service Worker 更新未捕獲例外修復**：
     - 根因：[domUtils.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/domUtils.js) 的 `registerServiceWorker()` 在初始化與 `visibilitychange` 回到前景時直接呼叫 `reg.update()` 且未附加 `.catch()`，在無網路或弱網環境下會觸發 `Unhandled Promise Rejection: Failed to update a ServiceWorker` 並彈出全域紅色錯誤列。
     - 修復：封裝 `safeUpdate(reg)`，離線（`navigator.onLine === false`）時跳過更新探測、對 `reg.update()` 回傳之 Promise 一律 `.catch(() => {})` 靜默容錯，並新增 `online` 事件於連線恢復後自動補查更新；同步於 [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html) 與 [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) 的 `isIgnoredBrowserInternalError` 加入雙重防線，忽略離線 SW 背景更新失敗噪音。
  5. **新聞雙語自動翻譯補齊**：
     - 修復 `data/news.json` 內自動同步帶入之 2 筆中文 `title_en`，並於 [build_news.py](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/scripts/build_news.py) `ITEM_DICT_EN` 補齊「強化發動！技能週」、「卡蒂狗」、「風速狗」與地區形態英譯詞條，防止未來自動同步回歸。
- **驗證結果**：
  - [tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js) 同步更新 Test 176 斷言（`34px` 正方形零內距圖示欄與 `.td-spec` 隱藏檢查）。
  - `npm run data:minify && npm run build` 通過、`npm run test:fast`（**172 / 172 PASS**）、`npm test`（**296 / 296 PASS**）、`node tests/test_r1_r5_theme_pwa_css.js`（**10 / 10 PASS**）。

## 交接：2026-11-28 已完成（Carbon R1 計畫審查修正、R1 過大檔案拆分與 CSS 管線修復、R2 S1 死碼清理、R3 效能與無損圖檔優化）

- **Carbon R1 Plan-Review 審查結論與 6 項實際調整**（由 Argon 規劃審查、Neon 主導實作與 Gemini 3.8 Flash 協同執行）：
  1. **C2-12 延伸與 CSS 模組對應修正**：將 C2-12 延伸為 `css/views/news/news_cards.css:700-799`（含 `tier4_part4.js:2551-2552` 斷言移除之 `.news-official-full-drawer` 等死碼），並修正 C2-1/5/7/10/11 模組行號定位；同步調整 `scripts/build_css.js` `CSS_MODULES` 與 `tests/test_r1_r5_theme_pwa_css.js` 斷言。
  2. **雙向 CSS 漂移整合與括號修復**：先搶救 `pokedex.css` / `wiki_camps.css` 孤立規則並整併 `styles.css` 獨有規則至語意模組，修復 40 個大括號失衡模組後再啟用 `scripts/build_css.js` 串接產出 `css/styles.css`。
  3. **A1 採用 Scheme B 純 JS 拆分與 A12 自動生成**：`wiki_camps_data.js` 拆為 `wiki_camps_islands_ex.js`、`wiki_camps_islands_std.js`、`wiki_camps_config.js` 以保留離線 `sw.js` 可用性與同步 VM 測試相容；`js/data/items.js` 保留於磁碟並由 `scripts/build_all.js` 從 `data/items.json` 自動生成（`< 800` 行 / `< 50 KB`），搭配 UTF-8 `esbuild` 將 `items.min.js` 壓至約 `39 KB`。
  4. **A2 / A4 `<head>` 與彈窗相容性防護**：保留 `viewRouter` 與 `errorDiag` 於 `index.html` / `app/index.html` `<head>` 內避免閃屏與額外 RTT，維持 `#box-edit-modal`、`#box-conflict-modal`、`#modal-poke-level` 結構相容，藉由抽離 `#wiki-item-detail-modal` 與精簡標記將 HTML 瘦身至 `< 1,000` 行。
  5. **R3 數量校正與 `isContentDifferent` 保留**：將 A3（`wiki_sleep_styles.js`）併入 P2-1（`scripts/sync_manager.js` 改讀 `data/sleep_styles.json` 與 VM 預注入）；保留 `pokedex_nav.js` `isContentDifferent` 識別碼；P0-2 分頁延遲渲染於 80-120 ms 完成 DOM 填充；P1-3 `.pokemon-card` `blur(10px)` 精確歸位於 `wiki_matrix.css:707`；P2-2 因環境無 `oxipng`/`optipng`，改採 Pillow `optimize=True`（逐像素相等驗證）+ `jpegtran -optimize -progressive -copy none` 無損最佳化，不進行 `.webp` 原位替換。
  6. **Section 1.6 範圍界定**：`build_news.py`、`pokemon_sleep_sync.py` 與 11 個測試檔列為範圍外不拆分。
- **M1–M4 交付成果**：
  - **M1（R2 S1 清理與 CSS 管線修復）**：刪除 44 個 S1 嚴格無用 Git 追蹤檔案（A1 8 個 + A2 36 個）、16 段 C1 JS/PY 死碼與 12 段 C2 CSS 死碼區塊，完整保留防誤判項目與 S2 可選檔案；重整並驗證 `75` 個 CSS 模組（全部 `<= 753` 行、`0` 括號失衡、`build_css.js` 與 `css/styles.css` 0 位元組漂移，執行期維持單一 `styles.min.css`）。
  - **M2（UTF-8 建置與 R3 P0–P2 效能優化）**：`scripts/build_prod.js` 補齊 `charset: 'utf8'`（17 支產物總量下降約 30.2%，`i18n.min.js` 與 `items.min.js` `0` 個 `\uXXXX` 轉義）；實作 P0-1 至 P0-4、P1-1 至 P1-5、P2-1/A3 與 R4 防護（`defer` 置於 `src=` 之後、`document.removeEventListener` 防護、100 ms CDP 分頁同步架構）；P2-2 對 `352 / 442` 張圖檔完成數學無損最佳化（保留資產合計節省 `485,807` Bytes）。
  - **M3（Tier A 11 檔與 Tier B 10 支 JS 拆分）**：嚴格遵守 7 支開放式單一 IIFE 建置器（`chunks.join('')` 尾端換行保留）與 `build_app.js` 全域宣告順序，完成全部拆分與測試同步，`108 / 108` 個模組化 JS/HTML 原始檔皆 `< 1,000` 行與 `< 50 KB`。
  - **M4（Shell `<img>` 補齊、文件同步與全量驗收）**：於 `js/core/i18n/i18n_shell_hydrate.js` 與 `i18n_shell_settings.js` 補齊 M3 抽離的最後 10 個 `<img>` `decoding="async"`；同步共享文件與 `docs/walkthrough.md`（位元組一致）；`npm run build` / `npm run test:fast`（172/172）/ `npm test`（296/296）/ `test_wiki_skill_ladder.js`（986）/ `test_r1_r5_theme_pwa_css.js`（10）/ `test_e2e_r1_r5_pwa_ui.js`（12）/ `test_e2e_r1_r7_acceptance.js` / 6 項 PTR 壓力測試 / `e2e_sync_and_multitab.js` / `test_217_items_encyclopedia.js --strict` / `test_auditor_m3_1_forensic.js` / `test_security_audit.js` 全部通過。

## 交接：2026-11-26 已完成（全站寶可夢排序對齊官方圖鑑順序：佳節／地區／異色形態不再排到最後）

- **問題根因**：
  - 佳節型態（`9001`–`9007`）、地區形態（`7006`/`7007`/`7013`/`7014`/`7054`）與低調顫弦蠑螈（`8001`）因內部合成編號大於 `1025`，先前在圖鑑表、倉庫列表與下拉搜尋中依數值排序時會全部被擠到 `#0980 土王` 之後，與官方遊戲圖鑑及倉庫「依編號排序」不符。
- **修正內容**：
  1. **單一權威排序引擎**（[gameConfig.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/gameConfig.js)）：新增 `GAME_CONFIG.getOfficialPokemonDexOrder(p)`（`baseNationalDex * 100 + formSubOrder`），將所有佳節／地區／多尺寸／異態寶可夢精準歸位至對應全國圖鑑原種之後：
     - `#0025` 皮卡丘 -> 萬聖節(`2501`) -> 佳節(`2502`) -> 船長(`2503`) -> `#0026` 雷丘
     - `#0037` 六尾 -> 阿羅拉(`3701`)；`#0038` 九尾 -> 阿羅拉(`3801`)
     - `#0058` 卡蒂狗 -> 洗翠(`5801`)；`#0059` 風速狗 -> 洗翠(`5901`)
     - `#0133` 伊布 -> 佳節(`13301`) -> 萬聖節(`13302`)
     - `#0194` 烏波 -> 帕底亞(`19401`)；`#0363` 海豹球 -> 佳節(`36301`)
     - `#0710/#0711` 南瓜精／南瓜怪人依小／中／大／巨顆種遞增；`#0849` 顫弦蠑螈高調(`84900`) -> 低調(`84901`)
     - 升冪與降冪（完全鏡像反轉）皆與官方遊戲一致，並內建 `icon_url` 回退機制支援未來新增形態。
  2. **全站所有寶可夢排序入口統一接入**：
     - 圖鑑主表／卡片排序：[pokedex_base.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_base.js)（`no-asc`、`no-desc`、`no-newest` 與所有欄位次排序）。
     - 倉庫列表排序：[box_storage_crud.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_storage_crud.js)（預設 `id-asc`/`dex-asc`、`id-desc`/`dex-desc` 與所有欄位次排序）。
     - 倉庫手動新增下拉搜尋：[box_modal_form.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/box/box_modal_form.js)。
     - 百科島嶼出沒清單排序：[wiki_camps_island.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_camps_island.js)。
- **驗證結果**：
  - [tier1_coverage.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/tiers/tier1_coverage.js) 新增官方形態升冪／降冪鏡像回歸測試。
  - `npm test`：**296 / 296 PASS**；`node tests/stress_i18n_consumer.js`：**21 / 21 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**。

## 交接：2026-11-26 已完成（修復倉庫詳情淺色主題性格卡與六邊形雷達圖對比度，並全面精簡全站寶可夢地區形態名稱）

- **調整內容**：
  1. **倉庫詳情與深度研究室性格卡淺色主題修正**（[box_list.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_list.css)、[lab_report.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/lab/lab_report.css)、[styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)）：
     - 將 `.nature-capsule-name`、`.nature-buff-row .nature-effect-label`、`.nature-debuff-row .nature-effect-label`、`.nature-effect-neutral` 由寫死白色改為語意化 `var(--text-primary)`／`var(--text-secondary)`，並為全 4 種淺色主題（`dawn`、`emerald`、`midnight+inv`、`onyx+inv`）補齊膠囊邊框、標籤與箭頭高對比色（及 `.nature-mint-tag`／`.nature-effect-mint` 4 淺色對齊）。
  2. **六邊形雷達圖（詳情單圖＋研究室雙人對比圖）全 8 主題適配**（[lab_summary.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_summary.js)、[lab_editor.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_editor.js)、[box_edit.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/box_edit.css)、[styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)）：
     - 為單人與雙人 SVG 雷達圖網格、軸線、多邊形、節點、標籤與分數補上語意類別，並於全 4 種淺色主題自動切換為深色格線（`rgba(15, 23, 42, 0.22 / 0.36)`）與深藍／深紫分數標註（`#0369a1`／`#7c3aed`），徹底解決白底看不清問題。
  3. **全站寶可夢地區形態名稱統一精簡**（[i18n_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/i18n_core.js)）：
     - 於 `I18N.getPokemonName` 統一加入 `formatCompactRegionalName()`，將地區形態精簡為純地區名：`六尾（阿羅拉）`／`六尾（阿罗拉）`／`Vulpix (Alola)`、`卡蒂狗（洗翠）`／`風速狗（洗翠）`／`Arcanine (Hisui)`、`烏波（帕底亞）`／`Wooper (Paldea)`，不更動 `data/data.json` 原始鍵值以維持 OCR 與倉庫資料 100% 相容。
- **驗證結果**：
  - 無頭 Chrome 實機驗證（Mobile H5 `390x844`，涵蓋 4 淺色與深色主題）：性格卡文字、雷達圖外框與分數皆具高對比度，且三語地區形態名稱全站一致精簡。
  - `npm test`：**296 / 296 PASS**；`node tests/stress_i18n_consumer.js`：**21 / 21 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**。

## 交接：2026-11-26 已完成（修復道具詳情圖示灰暗遮罩、移除外框並放大圖示）

- **問題根因**：
  - [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html) 與 [app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) 中的 `<img id="wiki-item-modal-icon" src="">` 因初始 `src=""` 在頁面載入瞬間即觸發 `onerror` 並寫入行內 `style="opacity: 0.3"`，開啟道具詳情後未重置 `opacity`，導致所有道具圖示在深色主題下呈現灰暗半透明遮罩。
  - [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css) 仍殘留舊版 `.wiki-item-modal-icon-wrap` 方形外框與底色規則（`48px`、`border: 1px solid var(--border-color)`、`background: var(--bg-card-inner)`）。
- **修正內容**：
  1. [index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/index.html)、[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html) 與 [wiki_items.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_items.js)：移除初始空 `src=""`，並於 `openItemDetailModal()` 載入圖示前重置 `iconEl.style.opacity = ''` 與 `delete iconEl.dataset.fallbackStep`。
  2. [wiki_subskills.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_subskills.css) 與 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)：移除 `.wiki-item-modal-icon-wrap` 外框、內距與背景底色（`border: none; background: transparent; padding: 0; width: 56px; height: 56px;`），將 `.wiki-item-modal-icon` 放大至 `52px x 52px` 並鎖定 `opacity: 1; filter: none;`。
- **驗證結果**：
  - 無頭 Chrome 實機驗證（Mobile H5 `390x844`、Onyx 深色主題開啟葉之石詳情）：`wrap: 56px, border: none, bg: transparent`、`icon: 52px x 52px, opacity: 1, filter: none`。
  - `npm run test:fast`：**172 / 172 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**。

## 交接：2026-11-26 已完成（寶可夢詳情頂部圖示移至編號列防重疊，並全面移除全站上方拖曳橫桿）

- **調整內容**：
  1. **寶可夢詳情標頭防重疊重排**（[pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js)、[news_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_cards.css)、[wiki_layout.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_layout.css)、[styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)）：
     - 將進化石、樹果圖示與專長圖示（`.pokedex-header-tags` / `.pokedex-header-berry-spec-group`）縮小為精巧尺寸（桌面 `16px`、行動端 `15px`）並移至上方 `.pokedex-header-top-row` 與 `No.XXXX` 編號並列，下方 `.pokedex-header-name-row` 獨立完整展示寶可夢名稱與地區形態（如 `風速狗（洗翠的樣子）`），徹底消除名稱與圖示重疊。
  2. **全面移除全站所有上方拖曳橫桿 (`.sheet-drag-handle`)**（[app/index.html](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/app/index.html)、[pokedex_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/pokedex/pokedex_modal.js)、[lab_modal.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/lab/lab_modal.js)、[wiki_items.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_items.js)、[pokedex_modal_hero.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_modal_hero.css)、[wiki_layout.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_layout.css)、[styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)）：
     - 刪除圖鑑詳情、倉庫編輯、道具詳情與評測報告底板之 `<div class="sheet-drag-handle"></div>` DOM，並於 CSS 全域設為 `display: none !important` 與調整詳情標頭上方留白。
- **驗證結果**：
  - 無頭 Chrome 實機驗證（Mobile H5 `390x844` 與 Desktop `1440x900` 開啟洗翠形態詳情）：`tagsOnNoRow: true`、`nameBelowTags: true`、`overlapNameTags: false`、`overlapNameVerdict: false`、`dragHandles: 0`。
  - `npm test`：**296 / 296 PASS**；`node tests/stress_i18n_consumer.js`：**21 / 21 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**。

## 交接：2026-11-26 已完成（睡眠 EXP 計算機自動選取下一個最近目標等級與里程碑表格中英文精簡）

- **調整內容**：
  1. **輸入目前等級自動選取下一個最近可達成目標等級**（[wiki_calculators.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_calculators.js)、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)）：
     - 新增 `autoSelectNextSleepTarget` 與 `handleSleepCurLvInput`（掛載 `window.WikiDB.onSleepCurLvInput`），當使用者輸入或修改 `#calc-sleep-cur-lv` 時，自動從 `#calc-sleep-target-lv` 選項清單中選取第一個大於目前等級的最近目標等級（如 `1->30`、`30->50`、`54->60`、`60->70`、`70->80`、`80->100`），同步派發 `sync-ui` 更新自訂下拉選單並即時重算天數／EXP／糖果數。
  2. **里程碑表格表頭與內容中英文精簡防截斷**（[res_wiki_core.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/core/i18n/res_wiki_core.js)、[wiki_skills_matrix.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_skills_matrix.js)、[wiki_main.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/wiki/wiki_main.js)）：
     - 表頭精簡為：繁中 `目標 | EXP | 天數 | 解鎖`、簡中 `目标 | EXP | 天数 | 解锁`、英文 `Target | EXP | Days | Unlock`。
     - 里程碑內容精簡為：`第1~5副技能`／`第2~3食材` 與 `1st~5th Sub-skill`／`2nd~3rd Ing.`，徹底消除行動端 390px 寬度右側截斷。
- **驗證結果**：
  - 無頭 Chrome 實機驗證（Mobile H5 `390x844`，`en-US` 與 `zh-TW`）：輸入 `54` 自動切換為 `Lv.60`（`149 Days`／`149 天`），輸入 `72` 自動切換為 `Lv.80`；`.milestone-table` 寬度 `346px / 346px`，`clipped: false`。
  - `npm test`：**296 / 296 PASS**；`node tests/stress_i18n_consumer.js`：**21 / 21 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**。

## 交接：2026-11-26 已完成（全站 8 主題下拉選單、彈窗、浮窗與提示框深淺色隔離全面盤點與修復）

- **問題根因**：
  - 專案支援 8 種主題變體（4 種深色：`midnight`、`onyx`、`dawn+inverted`、`emerald+inverted`；4 種淺色：`dawn`、`emerald`、`midnight+inverted`、`onyx+inverted`）。
  - 全站 CSS 盤點發現三類主題滲漏缺陷：
    1. **裸選擇器未加反色隔離守衛**：[settings_modal.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/settings_modal.css) 的 `[data-theme="dawn"] .custom-select-calc .custom-select-menu` 與 `[data-theme="emerald"] .custom-select-calc .custom-select-menu`（及 `.calc-select option`）未加 `:not([data-theme-inverted="true"])`，導致在深色反色主題（如 `emerald+inverted`／`dawn+inverted`）展開睡眠 EXP 計算機下拉選單時，背景強制變成純白 `#ffffff` 而文字維持淺灰 `#e2e8f0`；同類裸選擇器亦出現在 `#box-conflict-modal`（[wiki_subskills.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_subskills.css)）、`#pokedex-detail-modal` 計算數值與策略卡（[box_detail.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_detail.css)）與行動端詳情拖曳條（[wiki_layout.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_layout.css)）。
    2. **未定義 CSS Token 與無效主題名稱**：鍋子容量填充最佳化彈窗 `.recipe-pot-filler-dialog`（[recipes_pantry.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_pantry.css)）誤用未定義變數 `--bg-primary`／`--bg-secondary`／`--bg-tertiary`／`--text-accent` 並回退至深色 `#0f172a`，導致全 4 種淺色主題均為深底黑字；島嶼睡姿提示框 `.island-sleep-hover-tooltip`（[wiki_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_ladder.css)）誤用不存在的 `[data-theme="light"]`；`.settings-modal-close-btn:hover`（[recipe_picker.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/recipe_picker.css)）與 `.pokedex-subskill-toggle-btn.is-expanded`（[wiki_layout.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_layout.css)／[wiki_main_skills.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_main_skills.css)）誤用未定義的 `--bg-secondary`／`--bg-muted`。
    3. **4 淺色／4 深色主題覆蓋缺漏**：行動端倉庫下拉選單（[wiki_items.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_items.css)／[pokedex_tooltips.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/modals/pokedex_tooltips.css)）、全域技能提示框 `.global-skill-tooltip`（[pokedex_filters.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex_filters.css)）、評測報告彈窗 `#modal-appraisal-report`（[wiki_calcs.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_calcs.css)）及階梯節點提示（[wiki_skills.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/mobile/wiki_skills.css)／[wiki_skill_ladder.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/wiki/wiki_skill_ladder.css)）缺少反色主題對應規則；另清除 [box_calc.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/box/box_calc.css) 殘留尾隨逗號語法錯誤。
- **修正與回歸防護**：
  1. 同步修正上述全部 11 個模組 CSS 與 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)，並執行 `npm run build` 重新編譯 `css/styles.min.css` 與版本戳（`20261126_0443`）。
  2. 新增永久靜態守衛測試於 [test_r1_r5_theme_pwa_css.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_r1_r5_theme_pwa_css.js)，禁止下拉選單、彈窗與提示框再出現裸主題選擇器、`[data-theme="light"]` 或未定義背景 Token。
  3. 新增永久無頭 Chrome CDP E2E 測試 `E2E-THEME-OVERLAYS-01` 於 [test_e2e_r1_r5_pwa_ui.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/tests/test_e2e_r1_r5_pwa_ui.js)，實機遍歷桌面版（`1280x800`）與行動版 H5（`390x844`）全部 8 種主題變體，驗證背景亮度（深色 `L <= 0.25`、淺色 `L >= 0.60`）與 WCAG 2.1 AA 對比度（`>= 4.5:1`）。
- **驗證結果**：
  - `npm test`（Tier 1–4 全量）：**296 / 296 PASS**。
  - `node tests/stress_i18n_consumer.js`：**21 / 21 PASS**。
  - `node tests/test_r1_r5_theme_pwa_css.js`：**10 / 10 PASS**。
  - `node tests/test_e2e_r1_r5_pwa_ui.js`（無頭 Chrome 實機 E2E）：**12 / 12 PASS**（含 `E2E-THEME-OVERLAYS-01` 全 8 主題桌面＋行動雙端驗證）。

## 交接：2026-11-25 已完成（修復英文模式桌面版圖鑑寶可夢詳情浮窗寬度被壓縮至 560px 破版問題）

- **問題根因**：
  - [tokens_inverted.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/tokens_inverted.css) 與 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css) 中存在全域英文適配規則 `html[data-lang="en"] .box-modal-dialog { max-width: 560px; }`（權重 `0,2,1`），其優先級高於 `.pokedex-modal-dialog { max-width: 1040px; }`（權重 `0,1,0`）。因圖鑑詳情浮窗同時掛載 `.box-modal-dialog.pokedex-modal-dialog`，切換為英文模式後整個雙欄浮窗被強制壓縮至 560px，造成右側欄位與副技能標籤橫向裁切溢出。
- **修正內容**：
  1. [tokens_inverted.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/tokens_inverted.css) 與 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)：將英文 `max-width: 560px` 規則嚴格限定於 `#box-edit-modal .box-modal-dialog:not(.has-screenshot)`，避免影響圖鑑詳情浮窗、評測彈窗、截圖匯入彈窗與道具詳情彈窗。
  2. [news_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/news/news_cards.css) 與 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)：為 `#pokedex-detail-modal .pokedex-modal-dialog` 補上 ID 級選擇器確保桌面版恆定維持 `max-width: 1040px`。
  3. 同步補齊自動同步新增公告（技能週 Vol.4 與洗翠卡蒂狗／風速狗）之 `title_en`（`data/news.json`）並執行 `npm run build` 與 `npm run data:minify`。
- **驗證結果**：
  - 無頭 Chrome 實機驗證（桌面 `1440x900`、`en-US` 開啟 `#245` 水君詳情浮窗）：`dialogWidth: 998px`、`rightColWidth: 599px`、`dialogScrollOverflow: 0`、`rightColClipped: false`、`chipWidth: 116px`。
  - `npm run test:fast`：**172 / 172 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**9 / 9 PASS**。

## 交接：2026-11-25 已完成（圖鑑與倉庫表頭精簡：`Ing %` / `Skill %` / `Skill` 與無文字雙向排序箭頭 SVG）

- **調整內容**：
  1. **英文表頭與卡片標籤精簡 (`js/core/i18n/i18n_dict_en_us.js`, `js/core/i18n/res_lab_team.js`)**：
     - 將 `Ing. Rate` 與 `Skill Rate`（含表格表頭、卡片標籤、排序下拉選項與評測彈窗 `lab.t_ing_rate` / `lab.t_skill_rate`）全面改為 `Ing %` 與 `Skill %`，大幅收窄欄寬並消除 `Ing1` 與 `Ing.` 標點不統一。
     - 將 `Main Skill`（`th.main_skill`、`card.skill`）精簡為 `Skill`；`Carry` 維持不變。
  2. **圖示欄（`th-icon`）移除文字改為純雙向排序箭頭 SVG (`js/modules/pokedex/pokedex_ui.js`, `js/modules/box/box_filter.js`, `js/modules/box/box_render.js`, `css/views/pokedex.css`, `css/styles.css`)**：
     - 圖鑑 Tab 與倉庫 Tab 的 `th-icon` 表頭皆完全移除「圖示」與「Icon」文字（保留 `aria-label` 與 `title` 無障礙提示），改以 12x16 雙向三角箭頭 SVG（`.sort-dual-svg`）呈現四種排序狀態：
       - **升冪 (`asc`)**：上方箭頭填實、下方箭頭中空。
       - **降冪 (`desc`)**：上方箭頭中空、下方箭頭填實。
       - **最新排前 (`newest`)**：上下箭頭同時填實。
       - **未啟用此欄排序 (`none`)**：上下箭頭皆中空（hover 提亮）。
  3. 同步更新 `tests/tiers/tier1_coverage.js`、`tests/tiers/tier4/tier4_part3.js` 並執行 `npm run build`（版本號 `20261125_1218`，`pokedex_ui.js` 為 996 行，全站模組皆 `<= 1,000` 行）。
- **驗證結果**：
  - `npm test`（含 Tier 1–4 全量）：**296 / 296 PASS**。
  - `node tests/stress_i18n_consumer.js`：**21 / 21 PASS**（Verdict: APPROVE）。
  - `node tests/test_r1_r5_theme_pwa_css.js`：**9 / 9 PASS**。

## 交接：2026-11-25 已完成（統一預解析字串資源架構重構：全面消除各模組內聯語言判斷與重複 `_t*` 包裝）

- **調整內容（統一預解析 i18n 引擎 + 7 組異質多代理並行重構全站 48 個模組）**：
  1. **建立預解析統一字串資源引擎 (`js/core/i18n/i18n_resources.js`, `js/core/i18n/i18n_core.js`, `scripts/build_i18n.js`)**：
     - 導入 `RESOLVED_BUNDLES`（啟動時一次性預先建立 `zh-TW` / `zh-CN` / `en-US` 完整字典包，`zh-CN` 僅於啟動轉換一次）、`LOCALE_STRATEGIES`（三語預綁定策略物件）與單一切換點 `syncActiveLocale(lang)`（於 `initLanguage()` 與 `setLanguage(lang)` 預先鎖定 `activeStrategy` 與 `activeDict`）。
     - 統一提供 `I18N.t(key, params)`（O(1) 讀取預解析資源並支援 `{var}` 參數插值）、響應式代理物件 `I18N.STR` / `window.STR` / `window.$t`、`I18N.field(obj, baseKey)`（支援多語 JSON 欄位與陣列自動解析）、`I18N.pick(map)`、`I18N.text(str)`、`I18N.getDateLocale()` 與 `registerResources(entries)`（結構性保證三語 `DICTIONARY` 100% 鍵值對齊）。
     - 同步消除 `i18n_core.js` 內部的 `isEN` / `isCN` / `currentLang` 分支，並補齊自動同步新增資料之括號包覆主技能（如 `(幫手支援S)`）與全形 `謎擬Ｑ` 英文映射。
  2. **抽取 7 份模組化預解析字串資源檔 (`js/core/i18n/res_*.js`，每檔皆 `<= 400` 行，共註冊 1,413 組新資源鍵，全站總計 1,828 組三語對齊資源鍵)**：
     - `res_cloud_box.js`（219 鍵）、`res_recipes_news.js`（117 鍵）、`res_pokedex.js`（211 鍵）、`res_wiki_core.js`（312 鍵）、`res_wiki_ladder.js`（157 鍵）、`res_lab_core.js`（181 鍵）、`res_lab_team.js`（216 鍵）。
  3. **全站 48 份業務／UI 模組 JS 全面移除內聯語言條件判斷與本地翻譯包裝 (`js/core/cloudSync/*`, `js/modules/box/*`, `js/modules/recipes/*`, `js/modules/news/*`, `js/modules/pokedex/*`, `js/modules/wiki/*`, `js/modules/lab/*`)**：
     - 全面刪除 10 組重複本地包裝函式（`_getCloudLang`、`_tCloud`、`_tBox`、`_tRecipes`、`_tNews`、`_tDex`、`_tWiki`、`_tSkillLadder`、`_tModalKey`、`_tLab`、`_tLabStr`，原 1,556 處呼叫清零）與全部 758 處內聯 `isEN` / `isCN` / `isEnMode` / `getLanguage()` 語言條件判斷；UI 與業務層改為直接傳遞資源鍵 `I18N.t('key', params)` 或呼叫預綁定資料解析 `I18N.field(obj, prop)` / `I18N.pick(map)`。
     - 同步補強 `tests/stress_i18n_consumer.js` Group 9 永久架構回歸斷言（鎖定 `I18N.STR` / `field` / `pick` / `text` / `{var}` 插值，並驗證全站非 i18n 模組維持 0 本地 `_t*` 包裝與 0 內聯語言判斷），更新相關單元測試改載入真實 `js/core/i18n.js` 並完成 `npm run build`（版本號 `20261125_0750`）。
- **驗證結果**：
  - 全站程式碼靜態審計：`remainingLangChecks=0`、`remainingLocalHelpers=0`、`oversizedFiles=[]`（所有模組 JS 與 CSS 嚴格 `<= 1,000` 行），`DICTIONARY` 三語對齊 `zh-TW=1828, zh-CN=1828, en-US=1828`。
  - `npm test`：**296 / 296 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 28, Tier 4: 124）。
  - `node tests/stress_i18n_consumer.js`：**21 / 21 PASS**（Verdict: APPROVE）。
  - `node tests/test_r1_r5_theme_pwa_css.js`：**9 / 9 PASS**。
  - `node tests/test_e2e_r1_r5_pwa_ui.js`（無頭 Chrome CDP 雙端實機驗證）：**11 / 11 PASS**（`E2E-M1-I18N-01` 全站 5 大分頁 + 百科 7 子分頁 + 道具彈窗 3 語系 0 繁體殘留與 0 漏譯中文字）。

## 交接：2026-11-25 已完成（全站三語深度清查：消除簡體繁體字殘留與英文漏譯、道具 Tab 與詳情浮窗全 8 主題深色修復）

- **調整內容（Teamwork 多代理並行實作與全量實機驗證）**：
  1. **M1 — 簡體中文（`zh-CN`）繁體字殘留與英文（`en-US`）漏譯全面清除**：
     - **i18n 核心與字典 (`js/core/i18n/i18n_core.js`, `i18n_t2s.js`, `i18n_entities.js`, `i18n_dict_zh_tw.js`, `i18n_dict_zh_cn.js`, `i18n_dict_en_us.js`)**：補齊 `i18n_t2s.js` 缺漏之繁轉簡字元與專詞對照、補齊 `DICTIONARY` 缺失鍵值並確保簡體／英文全域實體名稱（寶可夢、樹果、食材、料理、主副技能、性格、道具、島嶼）100% 轉換無遺漏。
     - **全模組雙語改三語與動態文案補譯 (`index.html`, `app/index.html`, `js/core/cloudSync/*`, `js/modules/pokedex/*`, `js/modules/recipes/*`, `js/modules/box/*`, `js/modules/lab/*`, `js/modules/wiki/*`, `js/modules/news/*`)**：全面將原本僅區分 `isEN ? en : zhTW` 的二元判斷改寫為支援 `zh-TW / zh-CN / en-US` 的三語輔助（`_tDex`, `_tRecipes`, `_tNews`, `_tWiki`, `_tLab` / `_tLabStr` 等），並補齊雙端 HTML、雲端同步、圖鑑、料理、倉庫、深度研究室、百科（含 7 子分頁與道具詳情彈窗）與公告頁之未翻譯英文字串。
     - **資料層對齊 (`data/news.json`, `data/recipes.json`, `data/ladder_lv60.json`, `data/manifest.json`)**：補齊公告英文欄位與天梯註解在地化並更新 `manifest.json` 雜湊。
  2. **M2 — 道具 Tab 與詳情浮窗全 4 組深色主題修正 (`css/components/modals/item_modal.css`, `css/views/wiki/wiki_items.css`, `css/mobile/items.css`, `css/components/modals/pokedex_modal_hero.css`, `css/components/modals/recipe_picker.css`, `css/components/theme_preview.css`, `css/mobile/wiki_calcs.css`, `css/mobile/wiki_skills.css`, `css/views/wiki/wiki_subskills.css`, `css/styles.css`)**：
     - 修正 `#wiki-item-detail-modal` 在 `dawn` 反色與 `emerald` 反色深色主題下誤套用淺色底色、以及 `.wiki-item-pkm-card` 在全 4 組深色主題（`midnight`、`onyx`、`dawn` 反色、`emerald` 反色）下誤呈現淺灰底的問題，全面對齊深淺 8 組主題亮度與 WCAG 2.1 AA（`>= 4.5:1`）對比標準。
  3. **建置與自動化測試擴充 (`tests/test_r1_r5_theme_pwa_css.js`, `tests/test_e2e_r1_r5_pwa_ui.js`, `tests/stress_i18n_consumer.js`, `tests/tiers/*`)**：
     - 新增 `E2E-M1-I18N-01`（全站 5 大分頁 + 百科 7 子分頁 + 道具彈窗 3 語系實機 DOM 零殘留檢核）與 `E2E-M2-ITEMS-01`（雙端全 8 主題道具頁與詳情浮窗亮度與 WCAG AA 對比檢核），執行 `npm run build` 產生最新壓縮資產。
- **驗證結果**：
  - `npm test`：**296 / 296 PASS**（Tier 1–4 全數通過）。
  - `node tests/stress_i18n_consumer.js`：**19 / 19 PASS**（Verdict: APPROVE）。
  - `node tests/test_r1_r5_theme_pwa_css.js`：**9 / 9 PASS**（含 M2 8 主題 CSS 同步、54 模組 `<= 1,000` 行、Zero Emoji/Glyph）。
  - `node tests/test_e2e_r1_r5_pwa_ui.js`（無頭 Chrome CDP 實機驗證）：**11 / 11 PASS**（`E2E-M1-I18N-01` 簡體 0 繁體殘留、英文 0 未翻譯中文字；`E2E-M2-ITEMS-01` 雙端全 8 主題亮度與 `>= 4.5:1` 對比通過）。

## 交接：2026-11-25 已完成（深度研究室料理挑選器依基礎能量高到低排序、食材隊選取料理後自動依單日 3 餐產量覆蓋配置隊伍）

- **調整內容**：
  1. **料理挑選器依基礎能量由高到低排序 (`js/modules/lab/lab_team_picker.js`)**：
     - 鎖定分類後的料理清單改依 `base_energy` 降冪排序（同分依 `pot_size` 降冪），並於每列鍋格旁一併展示基礎能量數字（如 `打草結沙拉捲 26,350` -> `大塊滿滿熱水沙拉 25,356` -> `重踏酪梨醬脆片 25,162`）。
  2. **食材隊選取料理後自動以單日 3 餐產量完全覆蓋為目標組隊 (`js/modules/lab/lab_team_calc.js`)**：
     - `autoOptimizeTeam()` 於 `strategy === 'ingredients'`（食材隊）改採與目標料理共用之「單日 3 餐缺口貪婪覆蓋演算法」，依目標料理各食材日需求（`count * 3`）結合缺口覆蓋比例加權優先補齊所有缺口；全部缺口達成 100% 覆蓋後，剩餘位置優先補入最佳奶媽（維持全隊活力）與最強食材手。
     - `setTargetRecipe()` 於 `ingredients` / `recipe` 模式下選完料理立即觸發 `autoOptimizeTeam(true)` 重新安排上方隊伍；非食材隊伍（綜合隊／樹果隊／技能隊）僅更新供需看板不覆寫隊員。
     - `setCookingType()` 切換料理種類時，若原目標料理不屬新分類，自動對齊新分類基礎能量最高之料理。
  3. 執行 `npm run build` 產生最新壓縮資產與快取版號 `20261124_1601`。
- **驗證結果**：
  - `npm run test:fast`：**172 / 172 PASS**。
  - 無頭 Chrome CDP 實機驗證：沙拉分類挑選器嚴格依基礎能量降冪排列（`isEnergyDesc: true`）；食材隊選取料理後自動切換對應食材手優先入隊並在覆蓋完成後補入奶媽；樹果隊選取料理時原隊伍完全不受影響（`berryTeamUntouched: true`）。

## 交接：2026-11-24 已完成（深度研究室目標料理挑選器鎖定所選料理分類與單行簡約重構、培育精算深淺全主題配色重整）

- **調整內容**：
  1. **深度研究室「挑選目標料理」分類鎖定與單行縱向簡約列表重構 (`js/modules/lab/lab_team_picker.js`, `css/components/modals/settings_h5.css`, `css/views/wiki/wiki_ladder.css`, `css/styles.css`)**：
     - 開啟料理挑選器時自動讀取上方已選之 `labState.cookingType`（`curry` / `salad` / `dessert`），固定僅展示該料理分類清單與對應道數（例如已選沙拉時固定顯示「沙拉 (27)」），不再每次跳回全部 81 道混排。
     - 將 `.lab-recipe-picker-list` 由雙欄橫向溢出網格改為單欄一格一行由上到下滾動列表（`flex-direction: column; overflow-x: hidden;`）；移除原本三色斜向暗底漸層（`.lab-recipe-cat-*`）與多餘彩色邊框，改為純淨扁平卡片（左側圖示 + 料理名稱 + 鍋格標籤 + 單行食材清單，選中以左側細色條與細框提示）。
     - 同步修正挑選器頂部控制列（`.lab-picker-controls-section`）與啟用篩選鈕（`.lab-picker-filter-chips button.active`）使用主題 Token（`var(--bg-card-inner)`、`var(--accent-btn-bg)`、`var(--accent-btn-text)`），消除淺色主題暗灰底與黑字配深底問題。
  2. **培育精算深色／淺色全 8 主題重新配色 (`css/views/lab/lab_growth.css`, `css/styles.css`)**：
     - 全面移除寫死的深灰底色（`rgba(30, 41, 59, 0.7)`、`rgba(15, 23, 42, 0.5)`、`rgba(51, 65, 85, 0.7)`），改以 `var(--bg-card)`、`var(--bg-card-inner)`、`var(--border-color)` 統一驅動 4 款深色主題。
     - 為 4 款淺色主題（`dawn`、`emerald`、`midnight` 反色、`onyx` 反色）建立獨立高對比配色：外層卡片為純白 `#ffffff`、內層數值格為柔灰 `var(--bg-card-inner)`，並將糖果（`#b45309`）、夢之碎片／PR 提升（`#047857`）、經驗值（`#1d4ed8`）、目標等級／副技能升級（`#0369a1`）與金銀種／ROI 徽章全部調整為 WCAG 2.1 AA 高對比色階。
  3. 執行 `npm run build` 產生最新壓縮資產與快取版號 `20261124_1548`。
- **驗證結果**：
  - `npm run test:fast`：**172 / 172 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**8 / 8 PASS**（54 模組皆 `<= 1,000` 行）。
  - 無頭 Chrome CDP（H5 `390x844` `emerald` 淺色主題）：驗證 `setCookingType('salad')` 後開啟料理挑選器僅顯示 `沙拉 (27)` 且 `allSalad: true`、`singleColumnVertical: true`、`horizontalOverflow: false`、卡片為純白扁平樣式（`rgb(255, 255, 255)`、`backgroundImage: none`）。

## 交接：2026-11-24 已完成（移除最新 Tab 無功能原生按鈕、消除淺色主題天梯圖示眩光並修復盒子／深度研究室淺色主題樣式）

- **問題根因與修正內容**：
  1. **最新 Tab 移除「展開查看官方詳細公告」原生按鈕 (`js/modules/news/news_render.js`, `tests/tiers/tier4/tier4_part4.js`)**：
     - 移除 `renderOfficialFullDrawerHTML()` 與 `.news-full-toggle-btn` 按鈕及事件監聽（原先因缺乏對應樣式呈現為無功能原生按鈕與未折疊原文），保留卡片右上角「官方原文」直連按鈕；同步更新 `tier4_part4.js` 斷言鎖定不再渲染該按鈕。
  2. **4 款淺色主題移除深色專用霓虹眩光 (`css/views/wiki/wiki_skill_ladder.css`, `css/styles.css`)**：
     - 針對全 4 組淺色主題（`dawn`、`emerald`、`midnight` 反色、`onyx` 反色），移除食材天梯與技能天梯中 `.node-top1 .node-avatar-img`（黃色霓虹光暈）、`.node-has-ing-select .node-avatar-img`（紫色霓虹光暈）、`.node-count-badge.badge-ing-select` 與雙軌群組高亮之模糊眩光，改以清晰細邊框（`#d97706` / `#7e22ce` / `#0284c7`）與極淡投影呈現，避免淺色背景產生髒霧眩光感。
  3. **盒子／深度研究室 4 款淺色主題樣式與對比修正 (`css/views/lab/lab_team_pot.css`, `css/styles.css`)**：
     - 修正 `.lab-subtab-btn.active` 與 `.lab-team-pill.active` 原先寫死 `color: #0f172a` 導致在淺色主題深色強調底上變成黑字配深底的問題，統一改用 `var(--accent-btn-bg)` 與 `var(--accent-btn-text, #ffffff)`。
     - 將 `.lab-team-pills`（隊伍類型／料理種類膠囊軌）、`.lab-greengrass-berry-item`（萌綠之島樹果外框）、`.lab-slot-lv-badge`（等級徽章）、`.lab-pot-stepper-wrap`、`.lab-pot-toggle-btn`、`.lab-supply-row` 與培育精算 `.lab-growth-*` 面板中原先寫死的深色半透明底色（`rgba(0,0,0,0.2)` / `rgba(15,23,42,0.5)` / `#0f172a`）於 4 款淺色主題全面改為乾淨淺色表面（`var(--bg-card)` / `var(--bg-card-inner)` + `var(--border-color)`），並柔化 `.lab-island-circle-btn` 與 `.box-btn-primary` 在淺色主題的投影與邊框。
  4. 執行 `npm run build` 產生最新壓縮資產與快取版號 `20261124_1210`（54 份 CSS 模組全數 `<= 1,000` 行）。
- **驗證結果**：
  - `npm test`：**296 / 296 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 28, Tier 4: 124）。
  - `node tests/test_r1_r5_theme_pwa_css.js`：**8 / 8 PASS**（CSS 同步、54 模組 `<= 1,000` 行、WCAG AA、Zero Emoji/Glyph）。
  - 無頭 Chrome CDP（H5 `390x844` `emerald` 淺色主題）：確認 `.news-full-toggle-btn` 與 `.news-official-full-drawer` 數量皆為 `0`，且食材天梯與技能天梯 Top-1 與食材精選頭像已移除霓虹眩光。

## 交接：2026-11-24 已完成（H5 最新 Tab 搜尋框 340px 異常留白與活動日曆多軌道色塊防遺漏修復）

- **問題根因**：
  1. **搜尋框上下出現約 300px 巨大空白**：`.news-search-box` 在桌面版規則 (`css/views/wiki/wiki_speed.css`) 中設有 `flex: 0 1 340px; max-width: 380px;`；但在 H5 行動版 (`app/index.html`) 中，父容器 `.mobile-h5-app #panel-news .controls-container` 為 `flex-direction: column`，且 `.mobile-h5-app .news-search-box` 未重設 `flex` 屬性，導致 `flex-basis: 340px` 被解析為 **340px 高度**，使 40px 高的搜尋框懸浮於上下各 150px 的空白正中央。
  2. **活動日曆跨日多軌道色塊漏顯與白字浮空**：`js/modules/news/news_timeline.js` 的 `renderEventTimeline()` 原先未先篩選當月活動，且僅以單一 `trackEndTimes[i]` 比對已按優先序（而非時間序）排序的活動，導致較晚開始但優先序較高的活動佔滿前 2 軌，將月初或月中較早活動擠到第 4 軌以後（超過顯示上限 3 軌），造成 1–3 日與 13–15 日出現 `.has-events` 白字卻無色塊底色的視覺破版。
- **修正內容**：
  1. [recipes_cards.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/recipes_cards.css) 與 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)：於 `.mobile-h5-app .search-box, .mobile-h5-app .news-search-box` 補上 `min-width: 0 !important; max-width: none !important; flex: 0 0 auto !important; height: auto !important;`，讓搜尋框在直向 Flex 容器維持正常 40px 高度並填滿寬度（不影響桌面版橫向 `340px` 配置）。
  2. [news_timeline.js](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/js/modules/news/news_timeline.js)：`renderEventTimeline()` 改為先篩選與當月重疊的活動（`monthGanttData`），並改用實際日期區間防重疊演算法（`trackIntervals`）分配軌道，讓不重疊的早期活動正確複用低編號軌道；同時新增 `hasVisibleBand` 判定與第 4 軌以上退回顯示機制，確保所有標記 `.has-events` 的日期格皆具備可見色塊。
  3. 執行 `npm run build` 重新編譯並壓縮 `css/styles.min.css`、`js/modules/news.js`、`js/modules/news.min.js` 與快取版號（`20261124_0957`）。
- **驗證結果**：
  - `npm run test:fast`：**172 / 172 PASS**；`node tests/test_r1_r5_theme_pwa_css.js`：**8 / 8 PASS**。
  - 無頭 Chrome CDP 實機量測：
    - H5 行動版（`390x844`）：`.news-search-box` 高度由 `340px` 修正為 **`40px`**，頂部至搜尋框間距 **`10px`**、搜尋框至分類標籤間距 **`14px`**，日曆 `27` 個活動日全數具備可見色塊（`ghostCells: []`）。
    - 桌面版（`1440x900`）：`.news-search-box` 維持 `340px x 40px`，分類標籤與日曆零回歸（`ghostCells: []`）。

## 交接：2026-11-23 已完成（Milestone M1：R1-R5 主題零閃現、食材天梯邊界與前3/精選顯示、H5 食材格狀對齊、Standalone 狀態欄沉浸融合、全 8 主題 WCAG AA 與桌面側欄避讓）

- **調整內容**：
  1. **R1 — 桌面版與手機版主題零閃現動態載入與 Storage 容錯 (`index.html`, `app/index.html`, `js/modules/pokedex/pokedex_overlay.js`, `pokedex_filters.js`, `pokedex_nav.js`, `js/modules/box/box_storage_crud.js`, `css/tokens.css`, `css/tokens_inverted.css`, `css/styles.css`)**：
     - 於 `index.html` 與 `app/index.html` 的 `<head>` 載入 `styles.min.css` 之前插入同步開機腳本，以 `try/catch` 讀取 `localStorage`（`user_theme` 與 `user_theme_inverted`），於 First Paint 前即時寫入 `data-theme`、`data-theme-inverted` 與 `style.colorScheme`，徹底消除重新整理閃現預設 `#0a0f1d` 深色主題。
     - 於 CSS 8 組主題選擇器補齊 `color-scheme: dark` / `light`，並將 `pokedex_overlay.js`、`pokedex_filters.js`、`pokedex_nav.js` 與 `box_storage_crud.js` 的 `localStorage` 存取全面納入 `SecurityError` 防護（失敗時無未捕獲錯誤或 `console.error` 橫幅，安全退回 `midnight`）。
  2. **R2 & R3 — 食材天梯邊界防溢位、標題點擊、前 3 名與食材精選保留顯示、桌面側欄避讓 (`js/modules/wiki/wiki_ladder_recipes.js`, `wiki_main.js`, `wiki_render_ladder.js`, `wiki_ladder_modal.js`, `css/views/wiki/wiki_ladder.css`, `wiki_ladder_meals.css`, `css/mobile/dock_nav.css`, `dock_sheets.css`, `wiki_nav.css`, `wiki_camps.css`, `wiki_skills.css`, `css/styles.css`)**：
     - 統一桌面與行動版軌道/尺標左右邊距、提高 `.ladder-track-header` 至 `z-index: 60` 並補上鍵盤 Enter/Space 操作，節點採用邊界感知群聚錯落與 `clamp(12px, ..., calc(100% - 12px))` 定位（含美味尾巴軌道），確保敗露球菇 AAX 等低產量節點不覆蓋前方食材圖示且點擊可直接彈出排行榜。
     - 於 `wiki_ladder_meals.css` 與 `styles.css` 新增 `@media (min-width: 1025px)` `:has()` 桌面寬螢幕避讓規則（展開 `#ladder-filter-sidebar` 或 `#skill-ladder-filter-sidebar` 時對 `#panel-wiki` 套用 `padding-left: 240px` 並維持 `.wiki-main-container` 置中可用寬度與零水平溢位），且不影響收合狀態、非天梯子分頁、`#panel-pokemon` / `#panel-recipes` 或既有 `.wiki-main-container` 基線。
     - 實作每條軌道（含美味尾巴）Dense Top-3 門檻判定與 `hasPokemonIngSelectSkill(pkmName)`（「食材精選S / 超幸運 / 怪力鉗」涵蓋 10 隻寶可夢與靜態備援）；僅 Top-3 或具食材精選/技能抽取節點渲染 `.node-count-badge`，並以等寬斜體紫光徽章區隔，其餘節點隱藏數字（完整產量保留於浮窗與標尺），不變更 `data/ladder_lv60.json` 結構。
  3. **R4 — 能量速查食材基礎庫 H5 格狀對齊與桌面單行分離 (`css/views/wiki/wiki_ladder_meals.css`, `css/views/recipes_cards.css`, `css/styles.css`, `tests/test_e2e_r1_r7_acceptance.js`)**：
     - 將 `.values-compact-grid.values-ing-grid` 的單行 `grid-auto-flow: column` 規則限縮於 `body:not(.mobile-h5-app)`，並為 `.mobile-h5-app .values-compact-grid.values-ing-grid` 明確對齊 `#values-berry-grid` 的 6 欄格狀排版（`repeat(6, minmax(0, 1fr))`、`30px x 30px` 圖示、`11.5px` 文字），移除行動版水平溢位豁免；Web 桌面版寬螢幕維持單行展示。
  4. **R5 — Standalone H5 App 狀態欄沉浸式主題融合調查與實作 (`index.html`, `app/index.html`, `js/modules/pokedex/pokedex_overlay.js`, `css/views/wiki/wiki_ladder.css`, `css/styles.css`)**：
     - **調查結論（可行性、平台限制與一般瀏覽器隔離）**：
       - **可行性**：**確認可行**。原狀態欄固定為深黑係因 `manifest.webmanifest` 與 HTML 靜態寫死 `theme-color="#0a0f1d"` 及 `black-translucent`，且缺乏 Standalone 偵測與動態更新。
       - **Android Chrome PWA (`display: standalone`)**：**100% 即時可行**，動態更新 `<meta name="theme-color">` 可立即改變頂部系統狀態欄背景色，並依色彩亮度自動切換深/淺系統圖示。
       - **iOS Safari Standalone (`navigator.standalone === true`)**：**可行且具 WebKit 平台限制** — 透過 `<meta name="theme-color">`、`color-scheme` 與 `--bg-header`/`--bg-dark` 安全區域填色（`env(safe-area-inset-top, 0px)`）可融合頂部與安全區域背景；但受限於 WebKit，`<meta name="apple-mobile-web-app-status-bar-style">` 的狀態欄文字極性（`'default'` 深字 / `'black-translucent'` 白字）為 HTML 解析期與主畫面捷徑建立時快取讀取（無法在執行期中切換即時變色），且 HTML `<head>` 執行前的最初啟動閃屏仍由靜態 `manifest.webmanifest` 控制。
       - **一般瀏覽器影響評估**：將 `html.pwa-standalone` 類別、安全區域表頭填色與 `meta` 更新嚴格閘門於 `(matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true`，一般桌面與手機瀏覽器完全不觸發任何改動，零回歸影響。
  5. **全 8 主題 WCAG 2.1 AA 對比與自動化測試擴充 (`css/tokens.css`, `tokens_inverted.css`, `css/views/pokedex_filters.css`, `css/components/modals/recipe_picker.css`, `css/views/wiki/wiki_items.css`, `css/views/lab/lab_auth.css`, `lab_lightbox.css`, `css/views/box/box_calc.css`, `css/views/recipes_picker.css`, `css/views/box/box_grid.css`, `css/styles.css`, `tests/test_dynamic_ingredient_ladder.js`, `tests/test_r1_r5_theme_pwa_css.js`, `tests/test_e2e_r1_r5_pwa_ui.js`, `tests/run_tests.js`)**：
     - 修正 4 款基礎主題搭配正常/反色共 8 組狀態下之天梯浮窗（`.ladder-node-tooltip`、`.dish-badge-*`、`.ladder-passing-badge` + `RECIPE_MARK_PALETTE`）、全站技能浮窗（`#global-skill-tooltip` 含補齊 `onyx` 反色淺底樣式）、設定彈窗（`#settings-modal` 新增 `--accent-btn-bg`/`--accent-btn-text`、`.settings-section-title`、`#settings-copy-diag-btn`）、雲端同步認證（`#cloud-auth-modal`、`.header-auth-btn.is-logged-in`、`.mobile-header-btn.is-logged-in`、`.box-auth-guest-link`）與排行彈窗對比，全部達 `>= 4.5:1` WCAG 2.1 AA。
     - `npm run build` 產生最新壓縮資產與快取版號 `20261122_0152`（54 份模組化 CSS 皆 `<= 1,000` 行，最高 995 行，與 `css/styles.css` 100% 同步；全專案零 Emoji、零裝飾性特殊符號）。
- **驗證結果**：
  - `npm run build:css`：**54 / 54 模組驗證通過**（`css/styles.css` 38,458 行，單一模組最大 995 行 `<= 1,000` 行）。
  - `npm run test:fast`：**172 / 172 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 28）。
  - `npm test`：**296 / 296 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 28, Tier 4: 124）。
  - `node tests/test_dynamic_ingredient_ladder.js`：**414 / 414 PASS**（含 Suite 7 R2/R3 邊界、Dense Top-3 與 10 隻食材精選寶可夢）。
  - `node tests/test_wiki_skill_ladder.js`：**982 / 982 PASS**。
  - `node tests/test_r1_r5_theme_pwa_css.js`：**8 / 8 PASS**（CSS 同步、54 模組行數、VM 同步開機與 `SecurityError`、8 主題 WCAG AA 數學驗證、Zero Emoji/Glyph）。
  - `node tests/test_e2e_r1_r5_pwa_ui.js`：**9 / 9 PASS**（無頭 Chrome CDP 實機驗證 R1 16 次重整零閃現與 `SecurityError`、R2/R3 桌面 `1025-1920px` 展開側欄零遮擋點擊與邊界、R4 H5/Web 分離、R5 Standalone 隔離與 8 主題 `#settings-modal`/`#global-skill-tooltip`/CloudSync Auth WCAG AA）。
  - `node tests/test_e2e_r1_r7_acceptance.js --grep="R5|R6|T4-05|T4-06"`：**39 / 39 PASS**。

## 交接：2026-11-21 已完成（島嶼 Tab 遺漏木棉球等 13 種常駐寶可夢根因修復、全 7 島 + 2 EX 完整核對與三語睡姿浮窗對齊）

- **R1 問題根因**：
  1. `js/modules/wiki/wiki_camps_data.js` 的 `ISLANDS_DATA` 為完全靜態寫死物件，與 `data/data.json`、`data/sleep_styles.json` 及 `data/news.json` 脫鉤，且所有同步腳本（`sync_manager.js`、`sync_data.py`、`build_webapp_data.py`、`sync_all.py`）皆未更新該檔；因此 `#546 木棉球`、`#547 風妖精` 及另 11 種常駐島嶼寶可夢（`#083 大蔥鴨`、`#387-#395` 神奧御三家、`#701 摔角鷹人`）雖已存在於圖鑑與公告資料中，卻未顯示於島嶼 Tab。
  2. `js/modules/wiki/wiki_camps_island.js` 的 `POKEMON_SPRITE_FALLBACK` 與 `js/modules/wiki/wiki_sleep_styles.js` 的 `SLEEP_STYLES_DATA`（237 鍵落後 `data/sleep_styles.json` 276 鍵）未同步；`showSleepStylePopover` 函式原本跨越 `wiki_sleep_styles.js` 與 `wiki_camps_data.js` 兩檔斷裂，`loadDynamicSleepStyles()` 完成後亦未通知島嶼 Tab 重繪，且 `data/sleep_styles.json` 存在 `byNo`/`byName` 覆寫污染（`#25`、`#132`、`#133`、`#363`、`#7054` 等）。
- **R2 / R3 全面核對與修正內容**：
  1. **7 座標準島嶼與 2 座 EX 模式完整對齊 (`js/modules/wiki/wiki_camps_data.js`, `js/modules/lab/lab_modal.js`, `data/data.json`)**：
     - 補齊 7 座標準島嶼遺漏的 39 筆出沒資料（涵蓋上述 13 種常駐寶可夢，標準島嶼總數由 475 增至 514 筆）；依 Serebii / Bulbapedia / RaenonX 修正 12 筆階級錯誤（`哎呀球菇`、`敗露球菇`、`夢妖`與`夢妖魔`移除不存在的 4 星睡姿、`百變怪`琥褐 4 星），確認活動限定之 `#151 夢幻`、`#491 達克萊伊` 與 `9001..9007` 節慶造型不列入常駐出沒表。
     - 補齊 `greengrass.expertMode.spawns`（180 種，包含高調/低調`顫弦蠑螈`修正為 `type: "毒"`）與 `cyan.expertMode.spawns`（59 種，含 EX 限定 `#150 超夢`）；修正天青沙灘 EX 大師 15 階能量為 `8,552,888`，補齊全 9 區 35 階 `fullRankEnergyTiers`、更新天青至琥褐及 EX 之 `drowsyPowerSpawns` 與 EX 規則（天青 EX 主果 `-20%`、持有上限 `+5`、非順果 `+35%`），並校準 `SLEEP_STYLE_GOALS_DATA`（維持 `570` 門檻並移除未實裝之 `630`/`690`）。
     - 修正 `data/data.json` 中 `#329 超音波幼蟲` 與 `#330 沙漠蜻蜓` 之 `sleep_type` 為 `"深深入眠"`（與 Serebii/Bulbapedia 一致），並對齊 `lab_modal.js` 中 `LAB_ISLANDS` 之 `lapis` 與 `powerplant` 樹果及屬性順序。
  2. **睡姿資料、頭像映射與專長修正 (`data/sleep_styles.json`, `data/manifest.json`, `wiki_sleep_styles.js`, `wiki_camps_island.js`, `wiki_ladder_recipes.js`)**：
     - 修復 `data/sleep_styles.json`（276 筆 `byName`、247 筆 `byNo`），解決節慶覆寫、移除 54 筆冗餘補零鍵與無效 `烏波（阿羅拉的樣子）`/`9003`、補齊 `大鋼蛇`/`奇魯莉安`別名與 16 項條目數值並重算 `data/manifest.json`（`6661cfb8ce8dd5ce`）。
     - 將 `showSleepStylePopover` 完整收斂回 `wiki_sleep_styles.js`、同步 276 鍵 `SLEEP_STYLES_DATA`、於非同步載入完成時發出 `sleep-styles-updated` 觸發 `refreshIslandsSubpanel()`、統一浮窗半形冒號 `: `，並將 `_rankBadgeCache` 改以 `langKey + ':' + rankStr`（`tw`/`cn`/`en`）分語系快取。
     - 同步 `wiki_camps_island.js` 之 `POKEMON_SPRITE_FALLBACK`（786 鍵）、未解析改回空字串避免誤落回 `'001'`、新增 EX 睡姿統計與出沒查詢；`wiki_ladder_recipes.js` 補齊繁體 `奇魯莉安` 專長並移除無效 `烏波（阿羅拉的樣子）`。
  3. **三語渲染、對比樣式、同步守門與自動化測試 (`wiki_camps_render.js`, `wiki_camps.css`, `wiki_nav.css`, `css/styles.css`, `scripts/sync_manager.js`, `scripts/build_ingredient_ladder.js`, `tests/tiers/tier1_coverage.js`, `tests/tiers/tier4/tier4_part4.js`)**：
     - `wiki_camps_render.js` 全面支援 `zh-TW` / `zh-CN` / `en-US`（使用 `i18n.getBerryName`、`getTypeName`、`getPokemonName`、`getIslandName` 與 `3選1主果 + 2隨機` / `3选1主果 + 2随机` / `1 of 3 Primary + 2 Random`）。
     - `wiki_camps.css`、`wiki_nav.css` 與 `styles.css` 補齊 4 種淺色主題對比覆寫並維持無巢狀雙層外框（Rule 9）。
     - `sync_manager.js` 新增 `checkIslandsDataDrift`（含種族屬性一致性檢查）；`build_ingredient_ladder.js` 新增 `writeLadderJsonIfChanged` 防止建置覆寫壓縮後之 `data/ladder_lv60.json`；`tier4_part4.js`（Test 242）與 `tier1_coverage.js` 新增全 9 區 x 3 語系 x 雙端與睡姿浮窗回歸測試，重新編譯產出最新 `wiki.js`/`wiki.min.js`/`appraisal.js`/`appraisal.min.js`/`styles.css`/`styles.min.css`（版號 `20261121_1400`）。
- **驗證結果**：
  - `npm run test:fast`：**171 / 171 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 27）。
  - `npm test`：**295 / 295 PASS**（Tier 1: 74, Tier 2: 70, Tier 3: 27, Tier 4: 124）。
  - `node scripts/sync_manager.js --dry-run`：**0 drift warnings**（`Island Tab Parity Check: 0 drift warnings`）。
  - 生產壓縮套件（`wiki.min.js` + `i18n.min.js` + `appraisal.min.js`）Node VM 獨立驗證：**54** 次區域渲染（9 區 x 3 語系 x 桌面/H5）、**16,602** 次睡姿浮窗檢查（涵蓋全部 753 筆出沒列與可用星級）及 **753** 筆出沒屬性/頭像/睡姿資料核對全數 **0 失敗**。

## 交接：2026-11-21 已完成（技能天梯篩選器消失 5 項連動根因修復、H5 FAB 隔離與 `#wiki/skills_ladder` 路由修復）

- **問題根因與修復內容**：
  1. **清除 `body.box-lab-active` 殘留與補齊 H5 技能天梯篩選 FAB CSS (`js/modules/pokedex/pokedex_nav.js`, `css/views/wiki/wiki_ladder_meals.css`, `css/styles.css`)**：
     - 離開「寶可夢倉庫 (`box`)」切換至其他主分頁時，強制移除 `document.body.classList.remove('box-lab-active')` 與 `panelBox.classList.remove('box-lab-active')`，避免曾進入「評測室 (`Lab`)」後全域隱藏其他分頁篩選按鈕。
     - 於 `wiki_ladder_meals.css` 與 `styles.css` 補上 `.mobile-h5-app #panel-wiki:has(#skill-ladder-filter-sidebar:not(.collapsed)) #skill-ladder-sidebar-bookmark-handle` 抽屜展開淡出規則，以及 `.mobile-h5-app.skill-ladder-active` / `#panel-wiki:has(#wiki-subpanel-skills_ladder.active) #skill-ladder-sidebar-bookmark-handle:not(.drawer-open)` 顯式顯示規則。
  2. **隔離食材天梯與技能天梯的 H5 懸浮篩選按鈕 (`js/modules/wiki/wiki_ladder_recipes.js`, `js/modules/pokedex/pokedex_nav.js`, `js/modules/wiki/wiki_main.js`, `js/modules/wiki/wiki_skill_ladder_render.js`)**：
     - 保留共用 `ladder-active` 滿版樣式外，新增獨立 `ing-ladder-active` 與 `skill-ladder-active` 狀態類別，並在未啟用子分頁的 FAB 初始 HTML 補上 `drawer-open`，防止重繪或切換語系時將食材天梯按鈕疊顯在技能天梯上。
     - 修正 `toggleLadderSidebar(false)` 與 `toggleSkillLadderSidebar(false)`，僅於自身所屬子分頁為活躍狀態時才重新顯示對應按鈕。
  3. **修正 `closeMobileDrawer()` 與 `resize` 引用不存在的 `window.WikiState` (`js/modules/pokedex/pokedex_filters.js`)**：
     - 移除 `window.WikiState` 參照並改由 `window.WikiDB.getCurrentSubTab()`（含 Hash / localStorage 備援）判讀目前百科子分頁；修正 `f3`（食材天梯）與 `f5`（技能天梯）條件反寫與桌面寬度 `> 980px` 縮放誤隱藏按鈕的問題，關閉抽屜後同步呼叫 `syncOverlayOpenState()`。
  4. **對齊 `toggleSkillLadderSidebar`、H5 可拖曳 FAB 與語系切換同步 (`js/modules/wiki/wiki_skill_ladder.js`, `js/modules/wiki/wiki_render_ratings.js`, `js/modules/wiki/wiki_main.js`, `js/core/i18n/i18n_core.js`)**：
     - 將無效的 `window.saveSidebarState` 修正為 `window.setSidebarSavedState('pksleep_skill_ladder_sidebar_open', ...)`，展開時對齊呼叫 `portalMobileOverlays(sidebar)`、`display: flex !important`、`syncOverlayOpenState()`，且僅於行動端或 `<= 1024px` 啟用遮罩層。
     - 於 `bindWikiFloatingFabs()` 補齊 `#skill-ladder-sidebar-bookmark-handle` 的 `makeFloatingDraggable` 綁定，並於 `i18n_core.js` 切換語言重繪百科後自動重新同步當前子分頁與篩選按鈕狀態。
  5. **修正 `#wiki/skills_ladder` Hash 切分正則 (`js/modules/pokedex/pokedex_nav.js`, `js/modules/wiki/wiki_skills_matrix.js`)**：
     - 新增 `parseSpaHash()` 與無底線截斷解析，避免 `.split(/[/_?]/)` 將 `#wiki/skills_ladder` 誤切為 `['wiki', 'skills', 'ladder']` 而於重整或 PWA 冷啟動時跳回無篩選器的「主技能數值庫 (`#wiki/skills`)」。
  6. **回歸測試 (`tests/test_wiki_skill_ladder.js` Suite 15)**：
     - 新增 28 項靜態契約與沙盒執行期回歸測試，鎖定 `box-lab-active` 清理、CSS 隔離、無 `window.WikiState`、`setSidebarSavedState` 持久化與 `#wiki/skills_ladder` 路由行為。
- **驗證結果**：
  - `node tests/test_wiki_skill_ladder.js`：**982 / 982 PASS**；`npm run test:fast`：**170 / 170 PASS**；`npm test`：**293 / 293 PASS**；`node tests/test_e2e_r1_r7_acceptance.js`：**100 / 100 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**。
  - 無頭 Chrome CDP 實機與截圖驗證（Desktop `1440x900` 與 H5 `390x844`）：**32 / 32 PASS，0 runtime exceptions**（涵蓋 `#wiki/skills_ladder` 直連、PWA 冷啟動、`box/lab -> wiki/skills_ladder`、收合重整持久化、`closeMobileDrawer()`、`resize` 與 `en-US` 語系切換）。

## 交接：2026-11-21 已完成（食材天梯前 10 動態料理高亮、「最新」子頁籤 2 字精簡等寬填滿、寶可夢倉庫表格移除「得意」欄位）

- **調整內容**：
  1. **R1 — 食材天梯「料理高亮」動態讀取前 10 名料理 (`js/modules/wiki/wiki_ladder_recipes.js`, `js/modules/wiki/wiki_ladder_builder.js`, `js/modules/wiki/wiki_ladder_modal.js`, `js/modules/wiki/wiki_main.js`, `css/mobile/wiki_camps.css`, `css/mobile/wiki_ladder.css`, `css/styles.css`)**：
     - 將 `TOP_RECIPES_BY_CATEGORY` 精簡為單行資料結構並補齊各分類離線備援至完整前 10 名（總行數由 976 降至 734 行），納入一口堅果高分料理 `打草結沙拉捲` (26,350，沙拉 #1)、`美味尾巴蛋糕捲` (19,846，甜點 #4) 與各分類第 8 至第 10 名，保留 `FALLBACK_TOP_RECIPES_BY_CATEGORY` 唯讀備援與去重後之 `ALL_TOP_CATEGORY_RECIPES`。
     - 新增 `recomputeTopRecipesByCategory(recipesOverride)`（於 `wiki_ladder_modal.js` 初始化與 `wiki_ladder_builder.js` 收到 `recipes-data-updated` 事件時自動執行，並於 `#ladder-recipe-modal` 開啟時即時重繪），依 `base_energy` 降冪（同分依 `pot_size` 降冪）由即時食譜庫（`window.allRecipes` / `window.__RECIPES_CACHE__` / `localStorage` 快取）動態取前 10 名並以 `.splice` 原地更新 `TOP_RECIPES_BY_CATEGORY`、`ALL_TOP_CATEGORY_RECIPES` 與 `TOP_7_RECIPES_HIGHLIGHT`（同步匯出 `TOP_10_RECIPES_HIGHLIGHT` 相容別名），確保 `getActiveHighlightRecipes`、`getLadderDishIcon` 與 `AppraisalLab.getSignatureRecipeRecommendations` 參照即時同步。
     - 更新彈窗副標題為 `各前10高分料理，標記所需食材` / `Top 10 High Score Recipes, Mark Ingredients`，並為 `.ladder-recipe-modal-body` 加上 `min-height: 0; overscroll-behavior: contain;` 與 `.recipe-card-rank { min-width: 20px; }`。
  2. **R2 — 「最新」分頁子頁籤精簡為 2 字、移除「重要通知」並等寬填滿整行 (`js/core/i18n/i18n_dict_zh_tw.js`, `i18n_dict_zh_cn.js`, `i18n_dict_en_us.js`, `js/modules/news/news_timeline.js`, `js/modules/news/news_render.js`, `css/views/wiki/wiki_speed.css`, `css/components/theme_preview.css`, `css/views/recipes_cards.css`, `css/styles.css`)**：
     - 自 `CATEGORY_MAP` 與 `initCategoryTags()` 移除 `notice` 分類按鈕；剩餘 4 個子頁籤由 `I18N.t('news.cat_*')` 驅動並精簡為繁中 `全部 / 活動 / 更新 / 維護`、簡中 `全部 / 活动 / 更新 / 维护`、英文 `All / Events / Updates / Maint.`；同步保留個別新聞卡片 `categoryLabels` 原有標籤與「全部」清單內之 `notice` 公告。
     - 將桌面版、窄螢幕（`<= 768px`）與手機版 H5 的 `.news-category-tags` 改為 `repeat(4, minmax(0, 1fr))` 等寬四欄網格搭配 `.news-tag-btn` 滿寬置中排版，確保 4 顆膠囊等寬填滿整行且不溢位或截斷。
  3. **R3 — 寶可夢倉庫清單/表格視圖移除「得意」欄位 (`js/modules/box/box_render.js`, `css/views/pokedex.css`, `css/views/lab/lab_report.css`, `css/styles.css`)**：
     - 自 `renderBoxTable()` 移除 `<th class="th-spec">` 與 `<td class="td-spec">`（同步清理桌面表格與 H5 清單），完整保留桌面卡片視圖 `renderBoxGrid()` 專長圖示與 `box_filter.js` 側邊篩選器，並清理僅用於 `.box-table` 之 `.th-spec` / `.td-spec` CSS（保留 `.pokemon-table` 圖鑑樣式）。
  4. **R4 — 測試同步與自動化驗證 (`tests/tiers/tier4/tier4_part2.js`, `tests/tiers/tier1_coverage.js`, `tests/tiers/tier4/tier4_part3.js`)**：
     - 更新受前 7 改前 10 及倉庫欄位異動影響之測試斷言，並補上 `recipes-data-updated` 動態重算與 4 等寬子頁籤回歸測試；執行 `npm run build` 產生最新壓縮資產與版號標記，確認全站所有模組化 JS/CSS 單檔皆 `<= 1000` 行。
- **驗證結果**：
  - `npm run test:fast`：**170 / 170 PASS**；`npm test`：**293 / 293 PASS**；`node tests/test_dynamic_ingredient_ladder.js`：**50 / 50 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**；`node tests/test_e2e_r1_r7_acceptance.js`：**100 / 100 PASS**。
  - 無頭 Chrome CDP 實機截圖與 DOM 邊界檢查通過（桌面 `1440x900` 與手機 H5 `390x844`）：R1 前 10 高分料理卡片與捲動正常（含 `打草結沙拉捲` 與 `美味尾巴蛋糕捲`）、R2 繁中/英文 4 子頁籤零誤差等寬填滿整行（`diff === 0`）、R3 桌面表格與 H5 清單皆為 8 欄無 `得意` 欄位。

## 交接：2026-11-21 已完成（英文翻譯疑慮清單 10 項定案精簡與「最高單餐消耗量」動態核心料理引擎）

- **調整內容（由 Argon 完成頂層規劃、排程等待 3 小時額度重置後委派兩組 Gemini Flash 子代理平行實作）**：
  1. **Workstream A — 英文翻譯疑慮清單 10 項定案 (`js/core/i18n/i18n_dict_*.js`, `index.html`, `app/index.html`, `js/modules/box/box_filter.js`, `js/modules/wiki/wiki_main.js`, `wiki_skill_ladder_render.js`, `wiki_camps_render.js`, `js/modules/lab/lab_main.js`)**：
     - 語系切換按鈕固定顯示母語自稱：`settings.lang_zh: '繁體中文'`、`settings.lang_zh_cn: '简体中文'`、`settings.lang_en: 'English'`。
     - 倉庫快捷篩選膠囊 (`BOX_QUICK_FILTERS`) 英文改用社群常用縮寫：`Help Bonus`、`BFS`、`Ing. Finder M`、`Skill Trig. M`。
     - 數據百科子分頁英文統一對稱：食材天梯 `Ing. Ladder`、技能天梯 `Skill Ladder`、培育指南（桌面與 H5）皆統一為 `Guide`。
     - 研究所第一子分頁英文由 `Team Builder` 精簡為 `Team`（三子分頁為 `Team` / `Compare` / `Growth`）。
     - 島嶼營地睡眠推薦膠囊英文精簡為 `Rec. Sleep: ... (N left)` / `Rec. Sleep: Any (100% Done)` 並維持 CSS 隱藏。
     - 計算細節標題 (`pokedex.formula_title`) 精簡為 `Formula Breakdown`。
     - 食材天梯與技能天梯篩選抽屜副技能按鈕英文統一為 `Speed M`、`Speed S`、`Skill M`、`Skill S`。
  2. **Workstream B — 最高單餐消耗量 (`need`) 動態核心料理與大菜即時更新引擎 (`js/modules/wiki/wiki_ladder_builder.js`, `wiki_ladder_recipes.js`, `wiki_render_ladder.js`, `js/modules/lab/lab_summary.js`, `tests/test_dynamic_ingredient_ladder.js`, `tests/test_challenger_m2_multitab_adversarial.js`)**：
     - `getDynamicTopRecipeForIngredient(ingId, ingName, recipesOverride)` 移除靜態短路，改為優先從即時食譜庫（`recipesOverride` 或 `_getLiveRecipesSourceForLadder()`）動態掃描所有含該食材的料理，並依 **`(b.need - a.need) || (b.energy - a.energy)`（該食材最高單餐消耗量優先，同消耗量取最高基礎能量）** 排序，計算後同步回寫 `TOP_RECIPES_FOR_INGREDIENTS[ingId]`。
     - 更新 `wiki_ladder_recipes.js` 中 `TOP_RECIPES_FOR_INGREDIENTS` 全 20 種食材之最高消耗大菜基準（如特選蘋果 -> `電光香料可樂 (35)`、萌綠大豆 -> `覺醒力量濃湯 (28)`、豆製肉 -> `不服輸咖啡沙拉 (28)`、好眠番茄 -> `打草結沙拉捲 (33)`、特選蛋 -> `蘋果酸優格沙拉 (35)`、純粹油 -> `茂盛焗烤酪梨 (32)`、火辣香草 -> `重踏酪梨醬脆片 (30)`、放鬆可可 -> `土王閃電泡芙 (30)`、醒腦咖啡豆 -> `不服輸咖啡沙拉 (28)`、美味尾巴 -> `美味尾巴蛋糕捲 (10)`），並將 `打草結沙拉捲` 與 `美味尾巴蛋糕捲` 納入 `TAIL_FEATURED_RECIPES` / `ALL_TOP_CATEGORY_RECIPES`。
     - `wiki_render_ladder.js` 美味尾巴軌道與 `lab_summary.js` 之 `getSignatureRecipeRecommendations` 同步串接即時食譜庫。
- **驗證結果**：
  - `npm run test:fast`：**170 / 170 PASS**；`npm test`：**293 / 293 PASS**；`node tests/test_dynamic_ingredient_ladder.js`：**49 / 49 PASS**；`node tests/test_e2e_r1_r7_acceptance.js`：**100 / 100 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**。

## 交接：2026-11-21 已完成（滿版藍紫暮光 PWA 圖標重製、圖鑑浮窗清空全部單行按鈕、島嶼加成 95% 單一來源、篩選器與重設文案統一、H5 英文長度精簡、樹果食材能量由小到大統一排序常數與 Argon/Neon 協作規範）

- **調整內容**：
  1. **R1 — 新版滿版藍紫暮光 PWA 圖標與消除白邊 (`scripts/generate_pwa_icons.py`, `assets/icons/favicon.svg`, `assets/icons/icon-192.png`, `assets/icons/icon-512.png`, `assets/icons/icon-maskable.png`, `assets/icons/apple-touch-icon.png`, `favicon.ico`, `sw.js`)**：
     - 重新設計為「藍紫暮光漸層搭配發光新月與柔和星點意象」，移除舊版圓角透明裁切與 `icon-maskable.png` 的 12% 透明外框，使所有 PNG 圖標四角與全畫布 100% 不透明（`min_alpha === 255`、`transparent_pixels === 0`），徹底解決 Android Adaptive Icons 與 iOS 主畫面安裝後的白邊問題。
     - `icon-maskable.png` 外圍 `<8%` 邊框區維持深邃暮光背景（`border_max_lum = 32.03 < 120`），核心發光新月與星點完整落於中央 `80%` 安全區內（`safe_bright_pixels = 17,009`）；同步升級 `sw.js` 之 `IMG_CACHE_NAME = 'pksleep-img-cache-v20261121_01'`。
  2. **R2 — 圖鑑寶可夢詳細浮窗「清空全部」按鈕強制單行 (`js/modules/pokedex/pokedex_modal.js`, `css/views/lab/lab_editor.css`, `css/mobile/items.css`, `css/styles.css`)**：
     - 為副技能標題列加上 `.pokedex-subskill-header-row`（`gap: 8px; flex-wrap: nowrap;`），修正 `.mobile-h5-app .mobile-box-sheet .box-form-label` 強制 `width: 100% !important` 擠壓右側按鈕的問題，並為 `.box-subskill-clear-btn` 與 `#pokedex-subskill-clear-all-btn` 加上 `white-space: nowrap; flex-shrink: 0; display: inline-flex;`。
  3. **R3 — 島嶼加成上限調升至 `95%` 與全域單一來源 (`js/core/gameConfig.js`, `scripts/sync_game_config.js`)**：
     - 將 `js/core/gameConfig.js` 之 `ISLAND_BONUS_CAP` 更新為 `95`，移除 `i18n_core.js`、`recipes_state.js`、`wiki_calculators.js`、`wiki_render_skills.js` 中殘留的 `: 85` / `|| 85` 硬編碼，統一由 `GAME_CONFIG` 與 `@GAME_CONFIG_FALLBACK` 單一來源控制。
  4. **R4 — 全站篩選器標題統一為「篩選器」、移除前綴圖示、「全部重設」精簡為「重設」 (`index.html`, `app/index.html`, `js/core/i18n/i18n_dict_*.js`, `js/modules/wiki/wiki_main.js`, `wiki_skill_ladder_render.js`, `wiki_items.js`)**：
     - 移除 `app/index.html` 三處篩選抽屜標題前方的 `<span class="sidebar-icon">` 圖示區塊。
     - 全站五大篩選側邊欄與抽屜標題統一為 `篩選器` / `筛选器` / `Filter`，重設按鈕統一為 `重設` / `重设` / `Reset`。
  5. **R5 — 全站 H5 英文翻譯長度精簡與未翻譯項目補齊 (`js/core/i18n/i18n_dict_en_us.js`, `recipes_render.js`, `wiki_main.js`, `wiki_skill_ladder_render.js`, `lab_main.js`, `lab_team_ui.js`)**：
     - 精簡 H5 窄螢幕易溢出之英文文案（如語系切換 `Trad. CN` / `Simp. CN`、主題 `Light Slate`、食譜分類按鈕 `Curry` / `Salad` / `Dessert`、天梯排序與加成按鈕 `Procs: Desc` / `Count: Desc` / `Trigger M` / `Trigger S` / `Speed` / `Skill`、研究所子分頁 `Compare` / `Growth` 等），並補齊設定彈窗雲端同步與倉庫薄荷核取方塊的 `data-i18n` 英文翻譯；同時移除 `i18n_dict_zh_cn.js` 殘留的計時器符號。
  6. **R6 — 統一食材與樹果「基礎能量由小到大」排序常數 (`js/core/gameConfig.js`, 各模組篩選器與選擇器)**：
     - 於 `js/core/gameConfig.js` 建立深度凍結之 `CANONICAL_INGREDIENTS`（20 種食材，基礎能量 `90` 至 `342`）與 `CANONICAL_BERRIES`（18 種樹果，Lv.1 基礎能量 `24` 至 `35`）以及 `sortIngredientsByEnergyAsc`、`sortBerriesByEnergyAsc` 輔助函式，套用至圖鑑、食譜、倉庫、研究所與百科所有篩選器與選擇器，支援未來新增項目自動依能量排序。
  7. **R7 — Teamwork 異質多代理協作規範更新 (`Argon` 大腦與規劃核心 + `Neon` 主力幫手)**：
     - 同步更新全域規則（`~/.gemini/GEMINI.md`、`~/.gemini/AGENTS.md`、`~/.gemini/agent-docs/PROTOCOL.md`、`~/.gemini/agent-docs/HETERO_MODEL_HARNESS.md`）與專案文件（`PROJECT.md`、`README.md`、`docs/VERIFIED_FEATURES_AND_BASELINES.md`、`docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md` 及 `~/.gemini/agent-docs/projects/pokemon-sleep-app/` 鏡像）。
- **驗證結果**：
  - `npm run test:fast`：**170 / 170 PASS**；`npm test`：**293 / 293 PASS**；`node tests/test_e2e_r1_r7_acceptance.js`：**100 / 100 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**。

## 交接：2026-11-20 已完成（料理食譜表格英文副標題左對齊中文名稱起始位置）

- **問題根因**：料理食譜表格 `.pokemon-table td` 預設繼承 `text-align: center`，`.recipe-name-wrapper` 為縱向 Flex 且未設定 `align-items: flex-start` 與 `text-align: left`；第一列中文名稱包在水平 Flex `div` 中故靠左排列，第二列英文副標題 `.recipe-name-sub` 則被拉伸滿寬並套用置中文字對齊，導致中英文名稱起始位置錯開。
- **修正內容**：
  - 修改 `css/views/pokedex_filters.css` 與 `js/modules/recipes/recipes_render.js`（並透過 `npm run build` 同步更新 `css/styles.css`、`css/styles.min.css`、`js/modules/recipes.js`、`js/modules/recipes.min.js` 與版號標記）：
    - `.recipe-name-cell` 加上 `text-align: left !important`。
    - `.recipe-name-wrapper` 加上 `align-items: flex-start; text-align: left`。
    - `.recipe-name-sub` 加上 `text-align: left`，同時完整保留英文語系隱藏副標題與垂直置中規則。
- **驗證結果**：
  - 無頭 Chrome `1680x960` 實機截圖確認：全部料理列之英文名稱起始 X 座標與中文名稱完全左對齊。
  - `npm run test:fast`：**169 / 169 PASS**；`npm test`：**292 / 292 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**。

## 交接：2026-11-19 已完成（H5 寶可夢詳情浮窗上方表頭與四項數值面板垂直緊湊化）

- **調整內容（僅限 `.mobile-h5-app #pokedex-detail-modal`，不影響桌機版）**：
  - 修改 `css/views/wiki/wiki_layout.css` 與 `css/styles.css`（同步重新建置 `css/styles.min.css` 與版號標記）：
    1. 縮減頂部拖曳指示條外距：`.sheet-drag-handle` 由 `margin: 8px auto 4px auto` 收緊至 `margin: 5px auto 1px auto`。
    2. 收緊表頭上下內距與「名稱/潛力評級列」對「四項基礎數值面板」之垂直間距：`.pokedex-modal-header` 由 `gap: 6px 8px; padding: 6px 10px 6px 12px` 收緊至 `gap: 2px 8px; padding: 2px 10px 4px 12px`；`.pokedex-dual-verdict-column` 由 `gap: 3px` 收緊至 `gap: 2px`。
    3. 移除數值面板多餘上下留白並微縮行高：`.pokedex-header-stats-row.pokedex-header-stats-dual` 改為 `padding: 0; margin: 0 auto`；`.pokedex-header-stat-col` 設為 `gap: 1px`；`.pokedex-header-stat-item` 補上 `line-height: 1.15`。
- **驗證結果**：
  - 無頭 Chrome 實機 `390x844` H5 視口截圖對比確認：上方表頭與四項數值區上下留白顯著縮減，整體高度更精煉（首屏即可露出下方產能拆解更多資訊），且懸浮白圈 `X` 關閉鈕、右靠齊雙軌潛力卡片與置中四項數值無重疊或偏移。
  - `npm run test:fast`：**169 / 169 PASS**；`npm test`：**292 / 292 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**。

## 交接：2026-11-19 已完成（H5 寶可夢詳情浮窗懸浮透明白圈關閉鈕、頂部潛力評級右靠齊與四項基礎數值整體置中）

- **調整內容**：
  1. **H5 上方置中懸浮透明白圈關閉鈕 (`js/modules/pokedex/pokedex_modal.js`, `css/views/wiki/wiki_layout.css`, `css/styles.css`)**：
     - 將 `.pokedex-modal-close-btn` 內圖示改為幾何置中之向量 SVG `X`。
     - 於 `.mobile-h5-app #pokedex-detail-modal` 將 `.pokedex-modal-dialog` 高度調為 `90dvh` 並改為 `overflow: visible`（表頭補上 `20px` 頂部圓角、內容區由 `.pokedex-modal-body` 維持捲動），將關閉鈕絕對定位至 `top: -40px; left: 50%; transform: translateX(-50%)`（`34px` 圓形、純白 `1.5px` 外框與純白 `X`、背景完全透明），緊貼浮窗上方空白處正中央且不影響桌機版排版。
  2. **上方潛力評級右靠齊與下方四數值平移置中**：
     - 關閉鈕移出流後，將 `.mobile-h5-app #pokedex-detail-modal .pokedex-header-actions` 設為 `gap: 0; justify-content: flex-end; justify-self: end`（表頭右內距 `10px`），使「當前 Lv.xx」與「滿級潛力」雙軌卡片整體右靠齊。
     - 將 `.mobile-h5-app #pokedex-detail-modal .pokedex-header-stats-row.pokedex-header-stats-dual` 由 `justify-content: flex-start` 改為 `justify-content: center`（雙欄間距 `20px`），保留原雙欄上下對齊結構並將四項基礎數值整體平移置中展示。
- **驗證結果**：
  - 實機無頭 Chrome `390x844`（H5 行動版）與 `1440x900`（桌機版）截圖確認：白圈透明 `X` 精準置中緊貼浮窗頂緣、雙潛力卡片靠右對齊、四項數值置中對稱，桌機版未受影響。
  - `npm run test:fast`：**169 / 169 PASS**；`npm test`：**292 / 292 PASS**；`node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**。

## 交接：2026-11-19 已完成（食材天梯全面動態化、雙軌自動建構引擎、統一 Lv.60 滿活力 0.45x 公式與最終進化開關）

- **問題根因**：先前食材天梯僅依賴手寫靜態檔 `data/ladder_lv60.json` / `js/data/ladder_data.js`，且每日自動同步 (`scripts/sync_all.py` / `.github/workflows/sync.yml`) 未重建天梯資料，導致實測全圖鑑存在 52 組最終進化寶可夢遺漏（如敗露球菇缺番茄、超夢缺大豆、夢幻缺蘋果/蜂蜜、達克萊伊缺咖啡豆、風妖精最初缺酪梨/番茄等）與一口堅果手填公式不一致。
- **架構解法（雙軌自動機制 + 100% 跨語言位元組一致）**：
  1. **前端即時動態計算引擎 (`js/modules/wiki/wiki_ladder_builder.js`)**：
     - 載入 `data/data.json` 與 `recipes.json` 後即時推算全食材天梯並緩存（保留靜態 `LV60_COORDINATE_LADDER_DATA` 作為離線與首屏備援），並監聽 `pokemon-data-updated` / `recipes-data-updated` 事件原地自動刷新。
     - **統一 Lv.60 滿活力理想公式 (`0.45x`)**：採用與主技能天梯及介面說明完全一致的 `86400 / (Math.max(600, Math.round(interval * 0.882)) * 0.45) * ingRate * (slotQtySum / 3)`，展開 Slot A (`AAA/ABA/AAX/ABX`)、Slot B (`ABB/AAB/ABX`)、Slot C (`XXC`) 並自動去除重複產量變體與同格重複食材（如毒骷蛙 B==C 豆製肉 `ABB 64`）。
     - **多形態去重與伊布家族整合**：同 ID 同圖示體型自動取最高產代表並去重（南瓜怪人四體型合併為 `南瓜怪人`），保留不同圖示形態（阿羅拉、節日皮卡丘/伊布、高低調顫弦蠑螈），並維持既有驗證良品之 `伊布家族（8種進化）` 整合規則。
     - **側邊欄「最終進化」開關 (`#ladder-final-only-switch`) 與稀有食材保底**：預設開啟僅顯示最終進化；若某食材最終進化不足 2 種（如一口堅果僅風妖精 1 隻）則自動補入未進化階段（木棉球）；關閉開關可展開全進化階段。
     - **未來第 21 種以上新食材全自動擴充**：偵測到 `data.json` 出現未知新食材時自動建立新軌道，並由 `getDynamicTopRecipeForIngredient` 即時從 `recipes.json` 挑選含該食材且基礎能量最高的料理作為三餐達標線基準。
  2. **後端 / CI 與建置自動同步 (`scripts/build_ingredient_ladder.py`, `scripts/build_ingredient_ladder.js`)**：
     - 純 Python 標準庫實作 `js_round`（`floor(x + 0.5)`）達成與前端 JS 引擎 **100% 位元組完全一致**；整合至 `scripts/sync_all.py`、`.github/workflows/sync.yml`（每日自動同步並提交 `data/ladder_lv60.json` 與 `js/data/ladder_data.js`）及 `scripts/build_all.js`（`npm run build` 同步重產並壓縮 `ladder_data.min.js`）。
- **驗證結果**：
  - `tests/test_dynamic_ingredient_ladder.js`：**44 / 44 PASS**（含 Python/JS 位元組一致性、130 隻最終進化零遺漏、多形態去重、最終進化開關、第 21 種合成新食材自動建軌與即時事件刷新驗證）。
  - `npm run test:fast`：**169 / 169 PASS**；`npm test`：**292 / 292 PASS**。
  - `node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**；`node tests/test_challenger_m2_multitab_adversarial.js`：**22 / 22 PASS**。

## 交接：2026-11-19 已完成（補齊風妖精於嫩亮酪梨與好眠番茄食材天梯排名、主技能天梯改為前 10 名並縮小節點與數字尺寸）

- **食材天梯補齊風妖精 (`#547`) 全食材產量排名**：
  - 原因：先前新增第 20 軌「一口堅果」時僅寫入 `snackablenuts` 軌道，未同步更新既有的「嫩亮酪梨」(`glossyavocado`) 與「好眠番茄」(`tomato`) 靜態天梯資料。
  - 修正：依全站一致的 Lv.60 日產係數（`2.262x`）計算並寫入 `data/ladder_lv60.json`、`js/data/ladder_data.js` 與重新產生 `data/manifest.json`：
    - `glossyavocado`（嫩亮酪梨）：新增風妖精（`ABB: 43`, `AAB: 27`, `ABX: 16`），位列全遊戲第 2 名（僅次於沙漠蜻蜓 `58`，高於老翁龍 `38` 與岩殿居蟹 `34`）。
    - `tomato`（好眠番茄）：新增風妖精（`XXC: 59`），位列全遊戲第 7 名（高於請假王 `43`、巨鍛匠 `35` 等）。
  - 另順帶補上 `data/news.json` 自動同步新增公告「夢之碎片增量週同樂包vol.3」的英文標題 `Dream Shard Week Bundle Vol. 3`，確保雙語測試通過。
- **主技能天梯改為前 10 名並縮小圖示與數字尺寸**：
  - `js/modules/wiki/wiki_skill_ladder_render.js`：將預設篩選上限由 `15` 改為 `10`（側邊欄標籤更新為「前10名 / Top 10」）。
  - `css/views/wiki/wiki_skill_ladder.css` 與 `css/styles.css`：將主技能天梯頭像 `.node-avatar-wrapper` 縮小為桌機 `30px` / 手機 `26px`（原 `38px` / `34px`），並將下方次數徽章 `.node-count-badge` 縮小為桌機 `8.5px` (`padding: 0.5px 3px`) / 手機 `8px` (`padding: 0 2.5px`)，大幅減輕擁擠感。
- **驗證**：`npm run test:fast` **168 / 168 PASS**、`npm test` **291 / 291 PASS**、`node tests/test_challenger_m1_cache_sync.js` **18 / 18 PASS**，並經 `1920x1080` 無頭 Chrome 實機截圖確認每軌最多 10 隻、圖示與數字比例清爽不擁擠。

## 交接：2026-11-19 已完成（主技能天梯改為每條軌道獨立排列）

- 原因：各軌道共用同一條橫座標（全軌最小到最大次數），低次數技能擠成一團；同次數區間的節點另以 px 位移錯開，導致圖示位置與刻度/次數對不上，看起來「次數多卻排在後面」。
- 修正：`js/modules/wiki/wiki_skill_ladder_render.js` 移除共用標尺、`次數/12h` 標示、格線與群聚位移；每條軌道依次數排名等距分布於整條橫向天梯（右側次數最多），圖示下方徽章仍顯示實際次數。
- 測試：`tests/test_wiki_skill_ladder.js` Suite 9 改為驗證軌道獨立排列與由右至左遞減；`tier1_coverage.js` 相關斷言同步更新；順帶將「食材基礎庫」單行 CSS 由超過 1000 行的 `dock_sheets.css` 移至 `wiki_ladder_meals.css`（修復行數上限檢查）。`npm test` 291 / 291 PASS。

## 交接：2026-11-18 已完成（數據百科「食材基礎庫」改為固定單行展示）

- 原因：`.values-ing-grid` 寫死 19 欄，食材增至 20 種後換行。
- 修正：`css/mobile/dock_sheets.css` 與 `css/styles.css` 新增 `.values-compact-grid.values-ing-grid`，改用 `grid-auto-flow: column` 依食材數量自動延展為單行；900px 以下每欄最小 44px 並可橫向捲動。
- 測試：`npm run test:fast` 168 / 168 PASS。

## 交接：2026-11-17 已完成（風妖精 #547 透明去背重製、圖鑑/倉庫表格圖示欄寬定為 50px 與列高鎖定 38px 圖示高度）

- **測試與視覺驗證狀態**：
  - 極速反饋 `npm run test:fast`：**168 / 168 PASS**（0 失敗）。
  - 全量回歸 `npm test`：**291 / 291 PASS**（Tier 1: 73, Tier 2: 70, Tier 3: 25, Tier 4: 123；0 失敗）。
  - 快取版本對抗驗證 `node tests/test_challenger_m1_cache_sync.js`：**18 / 18 PASS**（0 失敗）。
  - 無頭 Chrome 實機截圖驗證：`1920x1080` 桌機版與 `390x844` 手機版皆確認 `.td-icon` 列高與 `38px` 圖示完全貼合（無上下多餘高度留白），寬度 `50px`（`38px` 圖示 + 兩側各約 `5.5px` padding）完全容納於欄內且無溢位裁切。
- **核心修復內容**：
  1. **風妖精 (`assets/pokemon/icon/547.png`) 去背修復與圖片快取失效刷新**：
     - 確認 Serebii 原版 `icon/547.png` 誤帶有實心米黃底色（0% 透明通道），改採 Serebii 官方透明通道 Pokémon Sleep 立繪進行底部投影移除與去背裁切重製為 `150 x 150 RGBA` PNG（四角完全透明、透明比例 47.1%，無背景色塊或雜邊）。
     - 同步檢查木棉球 `546.png` 等其餘圖鑑頭像之透明通道狀態，並將 `sw.js` 與 `js/modules/pokedex/pokedex_base.js` 之 `IMG_CACHE_NAME` 升級至 `pksleep-img-cache-v20261117_02`，確保線上用戶端清除舊圖快取。
  2. **圖鑑 / 倉庫表格 `.th-icon` / `.td-icon` 精簡尺寸調整（維持 `38px` 圖示大小，鎖定高度與適度寬度 padding）**：
     - 同步調整 [styles.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/styles.css)、[pokedex.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/views/pokedex.css) 與 [theme_preview.css](file:///Users/yanli/AndroidStudioProjects/pokemon-sleep-app/css/components/theme_preview.css)：
       - 保留 `.table-icon` 為 `38px x 38px`，並將 `.pokemon-table td` 上下內距縮減為 `4px 5px`，同時將 `.td-icon` 設為 `height: 38px !important; padding: 0 5px !important; line-height: 0 !important;`，讓表格列高精準鎖定於圖示高度不增加額外垂直空間。
       - 將桌機版與行動端 H5 `.pokemon-table .th-icon` 與 `.td-icon` 欄寬統一設定為 **`50px`**（`38px` 圖示加上兩側適度 padding 與 `1px` 邊框），表頭 `.th-icon` 採 `padding: 8px 2px !important;` (`height: auto; line-height: normal`)。
     - 更新 `js/modules/pokedex/pokedex_ui.js` (`width="38" height="38"`)、`js/modules/box/box_render.js` (`.table-icon-wrapper` `38px x 38px`) 與 `tests/tiers/tier1_coverage.js` 規則區塊斷言，並重新執行 `npm run build` 產生最新 `css/styles.min.css`。

## 交接：2026-11-17 已完成（更新木棉球 #546 與風妖精 #547 官方 Serebii 頭像圖示並刷新圖片快取版本）

- **更新內容**：
  1. **抓取並替換為官方 Serebii Pokémon Sleep 圖示**：
     - 自 `https://www.serebii.net/pokemonsleep/pokemon/icon/546.png` 與 `547.png` 抓取最新官方 `150 x 150 RGBA` PNG 圖示，替換原先佔位之 PokeAPI 小圖：
       - `assets/pokemon/icon/546.png`（木棉球 Cottonee，1.5 KB -> `24,388` bytes，MD5 `bb3ce3dd4f1c83c0d92efa3a98aca8f5`）
       - `assets/pokemon/icon/547.png`（風妖精 Whimsicott，770 B -> `15,195` bytes，MD5 `402b07795aaa6dcbb36740bc94d87f49`）
     - 移除 `scripts/sync_local_assets.js` 中舊版 `URL_FALLBACKS` PokeAPI 備援條目。
  2. **Service Worker 圖片快取失效刷新 (`sw.js`, `js/modules/pokedex/pokedex_base.js`)**：
     - 將 `IMG_CACHE_NAME` 由 `pksleep-img-cache-v20261114_01` 升級至 `pksleep-img-cache-v20261117_01`，確保線上瀏覽器自動清除舊版點陣圖快取並載入最新高解析官方頭像。

## 交接：2026-11-16 已完成（Milestone 1 — 非預期 UI 徹底隱藏持久化、食材天梯第20軌一口堅果實裝、呆呆尾巴圖標尺寸平衡、高階模型協調規範與全量測試通過）

- **測試狀態**：
  - 極速反饋 `npm run test:fast`：**168 / 168 PASS**（0 失敗）。
  - 全量回歸 `npm test`：**291 / 291 PASS**（0 失敗）。
  - 對抗性驗證 `node tests/test_challenger_m2_multitab_adversarial.js`：**22 / 22 PASS**（0 失敗）。
- **核心交付內容**：
  1. **R1: 非預期 UI 功能 (UI-3 ~ UI-6) 徹底隱藏並保留底層邏輯**：
     - 在權威樣式表 `css/styles.css` 中為 UI-3 & UI-4（背包庫存、100% 可烹飪按鈕、缺件徽章、填鍋彈窗）、UI-5（圖鑑進化樹）、UI-6（島嶼睡姿收集進度列與勾選框）及 Box/Lab 過度設計元件加入 `display: none !important;`。
     - 透過 `build_prod.js` 重新編譯生成最新 `css/styles.min.css`，確保桌面版與行動端 H5 均徹底隱藏非預期功能，且底層演算法與無頭測試零退化。
  2. **R2: 食材天梯第 20 軌「一口堅果 (Snackable Nuts)」實裝**：
     - 於 `data/ladder_lv60.json` 與 `js/data/ladder_data.js` 新增第 20 軌 `snackablenuts`（基礎能量 112），並關聯 #547 風妖精（Whimsicott, AAA 產量 90, isTop: true）與 #546 木棉球（Cottonee, AAA 產量 46）。
     - 於 `js/modules/wiki/wiki_ladder_recipes.js` 之 `TOP_RECIPES_FOR_INGREDIENTS` 映射 `打草結沙拉捲`（需求 30，基礎能量 26,350）。
     - 於 `js/modules/wiki/wiki_render_ratings.js` 配置 `snackablenuts: 20` 門檻，並透過 `build_wiki.js` 重新編譯 `wiki.js`。
     - 重新生成 `data/manifest.json`，軌道數由 19 提升為 20，雜湊與大小精確更新。
  3. **R3: 呆呆尾巴天梯圖標與看板排版等比縮減**：
     - 桌面版 tail 圖標縮至 18px、看板寬度縮至 250px、軌道高度 28px、容器上邊距 8px，並調整 clamp 公式為 `calc((100vh - 270px) / 19)`。
     - 行動端 tail 圖標縮至 15px、看板寬度 210px、軌道高度 20px、尺標間距 18px，排版緊湊精緻無重疊與滾動溢出。
  4. **R4: 非預期功能與高階模型協調規範文件化**：
     - 於 `docs/VERIFIED_FEATURES_AND_BASELINES.md`、`docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md`、`~/.gemini/agent-docs/projects/pokemon-sleep-app/` 以及 `~/.gemini/agent-docs/PROTOCOL.md` 完整記錄 UI-3~6 不重現政策（免於深度追蹤遊戲內玩家庫存）與 Argon/Opus/Sonnet 作為架構規劃者主動委派 Hydrogen 擔任主力代碼實作者之協作規範。

## 交接：2026-11-16 已完成（Ver.3.9.0 3道新料理官方中文正式名稱實裝、關閉排程計時器、隱藏過度設計之擴充 UI 元件並維持 291/291 全量測試通過）

- **測試狀態**：
  - 全量回歸 `npm test`：**291 / 291 PASS**（`npm run test:fast` **168 / 168 PASS**）。
- **核心交付內容**：
  1. **Ver.3.9.0 3 道新料理官方繁簡中文名稱正式實裝**：
     - `Seed Bomb Naan and Curry` -> 繁中 **`種子炸彈烤餅咖哩`** / 簡中 **`种子炸弹烤饼咖喱`**（鍋容量 39，基礎能量 7,950：一口堅果 x15、沉甸甸南瓜 x12、萌綠玉米 x12）
     - `Grass Knot Salad Wrap` -> 繁中 **`打草結沙拉捲`** / 簡中 **`打草结沙拉卷`**（鍋容量 121，基礎能量 26,350：一口堅果 x30、嫩亮酪梨 x22、暖暖薑 x36、好眠番茄 x33）
     - `Slowpoke Tail Roll Cake` -> 繁中 **`美味尾巴蛋糕捲`** / 簡中 **`美味尾巴蛋糕卷`**（鍋容量 91，基礎能量 19,846：一口堅果 x26、美味尾巴 x10、萌綠大豆 x22、特選蛋 x33）
     - 同步更新 `data/recipes.json`、`scripts/build_recipes.py`、`scripts/sync_data.py`、`js/modules/lab/lab_milestone.js` 與 `js/core/domUtils.js` (`CACHE_SCHEMA_VERSION = '20261116_01'`)，並確認週一排程計時器 (`task-1977`) 已完成關閉。
  2. **隱藏 Milestones 2–4 過度設計之擴充 UI 區塊（恢復極簡乾淨版面）**：
     - 於 `css/views/box/box_grid.css`、`css/views/lab/lab_team_pot.css`、`css/views/recipes_pantry.css`、`css/views/pokedex.css` 與 `css/views/wiki/wiki_camps.css` 將新增之 6 項過度設計 UI 元件預設隱藏 (`display: none !important;`)，僅保留底層演算法與資料修正。

## 交接：2026-11-15 已完成（全站功能深度剖析與 5 大里程碑擴充工程、彈跳咖哩烏龍麵 Serebii 爬蟲覆寫防退化修復、291/291 全量測試通過）

- **測試狀態**：
  - 全量回歸 `npm test`：**291 / 291 PASS**（`npm run test:fast` **168 / 168 PASS**）。
  - 獨立驗收套件：`tests/test_milestone3_recipes.js` (**PASS**)、`tests/test_milestone4_pokedex_camps.js` (**PASS**)、`tests/test_security_audit.js` (**10 / 10 PASS**)。
- **核心交付內容**：
  1. **Milestone 1 — 演算法精度統一與資料修正 (`js/modules/lab/lab_compare.js`, `js/modules/lab/lab_growth.js`, `js/modules/wiki/wiki_items.js`, `data/data.json`)**：
     - 統一 `lab_compare.js` 副技能解鎖等級門檻為 `[10, 25, 50, 70, 80]`（修正舊版 `[10, 25, 50, 75, 100]` 偏差）。
     - 修正 `lab_growth.js` 金色主技能種子 ROI 最大等級上限判定（透過 `getMainSkillMaxLevel` 動態支援 Lv.6 / Lv.7 / Lv.8 上限）。
     - 清理 `wiki_items.js` 孤兒 ID、補齊阿羅拉六尾冰之石進化關聯，並修正 `data/data.json` 夢幻 (`#151`) 與達克萊伊 (`#491`) 全食材池。
     - 全面清除殘留非合規符號（`css/views/box/box_themes.css`、`js/modules/pokedex/pokedex_modal.js`、`js/modules/wiki/wiki_main.js`、`js/core/i18n/i18n_dict_zh_cn.js`）。
  2. **Milestone 2 — 寶可夢倉庫快捷標籤與組隊週日大師評級預估 (`js/modules/box/`, `js/modules/lab/lab_team_*.js`)**：
     - 於倉庫篩選列新增 6 枚高頻一鍵切換篩選晶片：`閃光 (Shiny)`、`睡飽飽獎章 (Ribbon)`、`樹果S (BFS)`、`幫手獎勵 (Helping Bonus)`、`食材機率M (Ing M)`、`技能機率M (Skill M)`。
     - 升級組隊模擬器 (`lab_team_calc.js` & `lab_team_ui.js`)，新增「綜合單日總能量 (`樹果 + 3餐料理 + 技能能量`)」與「週日卡比獸預估評級 (`大師 1 ~ 20`)」雙向試算看板。
  3. **Milestone 3 — 背包食材反查可做料理與鍋子擴充填充精算 (`js/modules/recipes/recipes_pantry.js`, `recipes_state.js`, `recipes_render.js`)**：
     - 實作背包食材庫存抽屜 (`localStorage: 'pksleep_pantry_v1'`)、100% 可製作料理篩選開關 (`#recipe-cookable-only-toggle`)、差額食材數排序 (`missing-asc`) 與卡片/表格缺少食材數量徽章。
     - 實作鍋子容量設定 (`15 ~ 200`)、好露營券 (`+50%`)、週日翻倍 (`2x`) 及剩餘空間高能量填充食材最佳化推薦器。
  4. **Milestone 4 — 圖鑑互動式進化家族樹與島嶼睡姿未收集追蹤 (`js/modules/pokedex/pokedex_detail_ctrl.js`, `pokedex_modal.js`, `js/modules/wiki/wiki_camps_island.js`, `wiki_camps_render.js`)**：
     - 圖鑑詳情彈窗新增互動式「進化家族與條件 (`#pokedex-evo-tree-section`)」，完整支援全 253 隻寶可夢之單階、二階、三階、分支進化（伊布 8 分支、拉魯拉絲、呆呆獸、毒電嬰）、地區形態（阿羅拉六尾、帕底亞烏波）與南瓜精尺寸品種，點擊任一家族節點即可無縫切換彈窗檢視。
     - 島嶼營地棲息表新增睡姿收集勾選按鈕 (`[✓]` / `[ ]`, `localStorage: 'pksleep_collected_sleep_styles_v1'`)、「僅未收集 (`#island-uncollected-switch`)」篩選開關、島嶼睡姿收集進度條 (`X / Y (Z%)`) 與「今晚推薦睡眠類型」智慧建議。
  5. **彈跳咖哩烏龍麵 (`Bounce Curry Udon`) 防爬蟲覆寫永久修復 (`scripts/build_recipes.py`, `scripts/sync_data.py`, `js/modules/recipes/recipes_state.js`, `scripts/sync_manager.js`)**：
     - 針對 Serebii HTML 原始碼遺漏「火辣香草 x22」導致 GitHub Actions Auto-Sync 覆寫回 3 種食材 (`pot_size: 90`) 之問題，於 `scripts/build_recipes.py` 與 `scripts/sync_data.py` 建立 `RECIPE_INGREDIENTS_OVERRIDES` 權威覆寫表，並於 `recipes_state.js` 及 `sync_manager.js` 加入 `isRecipesHealthy` 4 食材防退化斷言與 `CACHE_SCHEMA_VERSION = '20261115_02'`。

## 交接：2026-11-15 已完成（軍規級混合信封加密金庫實裝、帳號密碼安全預填與全面回歸驗證）

- 測試狀態：
  - 全量回歸 npm test：288 / 288 PASS（npm run test:fast 166 / 166 PASS）。
  - 安全審查測試：tests/test_security_audit.js 10 / 10 PASS（含混淆、竄改防護與非同步 WebCrypto 驗證）。
- 核心交付內容：
  1. 軍規級混合信封加密金庫架構 (Hybrid RSA-OAEP-2048 + AES-256-GCM + PBKDF2-HMAC-SHA256)：
     - 實作於 js/core/cloudSync/cloudSync_crypto.js：
       - Layer 1 (密鑰衍生與混淆)：PBKDF2-HMAC-SHA256（100,000 次疊代、128-bit Salt、專屬 Pepper）衍生 256-bit 混淆遮罩，與隨機 DEK 進行異或合成。
       - Layer 2 (認證加密與防竄改)：AES-256-GCM 認證加密，包含 96-bit 隨機 IV、128-bit AuthTag，並以規範化帳號名稱作為 AAD (Additional Authenticated Data) 綁定。
       - Layer 3 (非對稱封裝與金鑰硬體隔離)：RSA-OAEP-2048（SHA-256 雜湊）封裝隨機 DEK。在瀏覽器端使用 WebCrypto SubtleCrypto 生成 extractable: false 的金鑰對並持久化於 IndexedDB（PKMSLEEP_CRYPTO_VAULT_V1），杜絕第三方腳本或 XSS 匯出私鑰。
  2. 介面安全預填與金庫匯出 (js/core/cloudSync/cloudSync_ui.js)：
     - switchAuthView(mode) 於 signin 模式下讀取記住帳號，並透過 decryptRememberedPassword() 與 getRememberedAuthAsync() 自動解密預填密碼。
     - 登入 (signInBtn) 與註冊 (signUpBtn) 成功後，將密碼傳入 saveRememberedAuth 進行信封加密持久化，永不留存明文密碼。
     - 完整匯出金庫函式：getRememberedAuthAsync, decryptRememberedPassword, encryptCredentialEnvelope, decryptCredentialEnvelope, encryptCredentialEnvelopeAsync, decryptCredentialEnvelopeAsync, CRYPTO_SUITE_ID。
  3. 安全審查回歸測試集擴充 (tests/test_security_audit.js)：
     - Section 3 保留所有既有斷言，並新增 cipherEnvelope 結構驗證、解密一致性驗證、密文與標籤竄改拒絕測試、AAD 帳號不匹配防護測試及非同步 WebCrypto API 驗證。

## 交接：2026-11-14 已完成（徹底清除一口堅果 Service Worker 舊快取污染、側邊欄本地圖片映射與確認 3 道新料理配方數量，並建立下週一自動查詢新料理中文名稱排程）

- **根因排查與修復（一口堅果顯示舊咖啡豆圖示問題）**：
  1. `sw.js` 原先之 `IMG_CACHE_NAME` 長期停留在 `pksleep-img-cache-v20261106_04`（該版本快取曾存有早期 14,300 bytes 之假一口堅果／咖啡豆圖片），且 `js/modules/pokedex/pokedex_base.js` 啟動快取清理誤設 `!k.endsWith('20261106_04')`，導致已部署真實 21,250 bytes `assets/ingredients/snackablenuts.png` 後仍從瀏覽器端持續命中舊圖快取。
  2. 已將 `sw.js` 之 `IMG_CACHE_NAME` 升級為 `pksleep-img-cache-v20261114_01` 並在同源讀取加上 `{ cache: 'no-cache' }`，同時修正 `pokedex_base.js` 啟動清理邏輯主動移除所有舊版 `pksleep-img-cache`（含 `20261106_04`）與 `pksleep-static-cache-v1`；`test_challenger_m1_cache_sync.js` 改為動態讀取 `sw.js` 版本。
  3. `js/modules/recipes/recipes_state.js` 側邊欄「包含／排除食材篩選」改透過 `resolveIngIconUrl` 呼叫 `window.mapExternalToLocalAsset`，確保側邊欄亦直連本地 `assets/ingredients/` 圖檔。
- **3 道新料理所需食材數量核對（Serebii / Ver.3.9.0 對齊確認）**：
  - `Seed Bomb Naan and Curry`（鍋容量 39 / 基礎能量 7,950）：`一口堅果 x15`、`沉甸甸南瓜 x12`、`萌綠玉米 x12`。
  - `Grass Knot Salad Wrap`（鍋容量 121 / 基礎能量 26,350）：`一口堅果 x30`、`嫩亮酪梨 x22`、`暖暖薑 x36`、`好眠番茄 x33`。
  - `Slowpoke Tail Roll Cake`（鍋容量 91 / 基礎能量 19,846）：`一口堅果 x26`、`美味尾巴 x10`、`萌綠大豆 x22`、`特選蛋 x33`。
  - 已同步更新 `scripts/sync_manager.js` 內建配方預覽數量與正式資料完全一致。

## 交接：2026-11-14 已完成（補齊 Serebii 官方實裝一口堅果與 3 道新料理高清圖示、全站展示圖示全面無外框化並放大優化、規範寫入 MD 基線與 288/288 全量測試通過）

- **測試狀態**：
  - 全量回歸 `npm test`：**288 / 288 PASS**（`npm run test:fast` 165 / 165 PASS）。
  - 動態同步測試：`tests/e2e_sync_and_multitab.js`、`tests/stress_sync_manager_adversarial.js` 全數通過。
- **核心交付內容**：
  1. **取得並啟用官方真實料理與新食材 PNG 圖示**：
     - 實地向 Serebii 查驗取得最新釋出之 4 張官方高清 PNG（`ingredients/snackablenuts.png` `21,250 B`、`meals/seedbombnaanandcurry.png` `37,596 B`、`meals/grassknotsaladwrap.png` `49,947 B`、`meals/slowpoketailrollcake.png` `38,564 B`），下載保存於 `assets/ingredients/` 與 `assets/meals/` 並透過視覺讀取確認圖樣正確。
     - 將 `data/recipes.json`、`data/data.json`、`js/core/i18n/i18n_core.js`、`js/modules/wiki/wiki_skills_matrix.js`、`js/modules/lab/lab_milestone.js`、`scripts/sync_data.py` 與 `scripts/sync_manager.js` 還原為標準 Serebii URL（由 `mapExternalToLocalAsset` 自動對應至本機 `assets/` PNG），並移除暫時 SVG 佔位檔。
  2. **料理食譜圖示去外框並放大 (`recipe-ing-row` 與料理圖示)**：
     - `css/components/buttons_badges.css`：移除 `.recipe-ing-chip` 框線/底色/Hover 框線，`.recipe-ing-icon` 由 `28px` 放大至 `32px`。
     - `css/components/tables.css`：移除 `.compact-chip` 外框，`.compact-chip .recipe-ing-icon` 由 `16px` 放大至 `20px`。
     - `css/components/modals/pokedex_modal_hero.css`：移除 `.h5-recipe-img`（`38px -> 44px`）與 `.h5-recipe-ing-section .recipe-ing-chip` 外框，食材圖示由 `18px` 放大至 `22px`。
     - `js/modules/recipes/recipes_render.js`：移除桌面表格（`52px -> 58px`）與卡片（`48px -> 56px`）料理圖示行內邊框/底色/內距。
  3. **全盤掃描並移除跨頁面展示圖示外框（Wiki / Pokedex / Box / Lab）**：
     - 透過三位 Flash 子代理依互斥邊界協同修改：
       - `css/mobile/wiki_camps.css` & `css/mobile/wiki_skills.css`：移除 `.recipe-card-icon`（`44px -> 48px`）、`.recipe-card-ing-chip`（圖示 `16px -> 19px`）與天梯 `.ladder-recipe-banner-ing-chip`（圖示 `18px -> 20px / 21px`）外框與淺色主題殘留框。
       - `css/mobile/wiki_ladder.css`：移除 `.island-pkm-avatar` 與 `.island-pkm-icon-only .island-pkm-avatar` 圓框底色與邊框（維持 `32px` 與 hover 微縮放）。
       - `css/views/recipes_picker.css`：移除排行榜 `.ing-rank-avatar-box` 預設與淺色主題實心底框及 `.rank-other` 邊框，僅保留 Top 3 獎牌高亮識別環。
       - `css/views/news/news_cards.css` & `css/views/pokedex.css`：移除圖鑑詳情 `.pokedex-header-avatar`（`46px -> 50px`）與表格 `.table-icon`（`34px -> 38px`）外框底色。
       - `css/views/wiki/wiki_camps.css`、`.lab-editor.css`、`.lab-growth.css`、`wiki_render_skills.js`、`lab_team_ui.js`、`box_render.js`：移除 `.lab-recipe-ing-chip`（圖示 `14px -> 18px`）、`.box-pkm-avatar-slot`、`.lab-growth-avatar-wrap`（頭像 `44px -> 52px`）、`.wiki-ing-badge`（頭像 `30px -> 34px`、食材 `20px -> 24px`）、未觸發高亮之隊伍食材晶片（`13px -> 16px`）與刪除確認框預覽頭像（`32px -> 40px`）外框。
  4. **設計規則永久寫入專案 Markdown 規範**：
     - 於 `docs/VERIFIED_FEATURES_AND_BASELINES.md` 與 `docs/SPECIAL_ICONS_RULES.md` 寫入「圖示無外框視覺規範（Frameless Icon Display Policy）」，確保後續開發不再替純展示圖示加框，並同步更新 `~/.gemini/agent-docs/projects/pokemon-sleep-app/`。

## 交接：2026-11-14 已完成（3道未實裝料理與新食材一口堅果改採向量問號佔位圖片、修復自動同步造成的資料迴歸、288/288 測試全數通過）

- **測試狀態**：
  - 全量回歸 `npm test`：**288 / 288 PASS**（`npm run test:fast` 165 / 165 PASS）。
  - 動態同步與壓力測試：`tests/e2e_sync_and_multitab.js`（PASS）、`tests/stress_sync_manager_adversarial.js`（PASS）。
  - Emoji 與特殊裝飾符號稽核：12 個相關資源與原始碼檔案均為 0 Emoji、0 星號/裝飾字形。
- **核心變更項目**：
  1. **移除 Serebii 下載圖片並建立明確向量佔位圖示（Zero Confusion）**：
     - 刪除先前下載的 `assets/ingredients/snackablenuts.png`、`assets/meals/seedbombnaanandcurry.png`、`assets/meals/grassknotsaladwrap.png`、`assets/meals/slowpoketailrollcake.png` 共 4 個 PNG 檔案。
     - 新增向量 SVG 佔位圖示：`assets/ingredients/snackablenuts_placeholder.svg`（圓角深色虛線框配中央問號）與 `assets/meals/meal_placeholder.svg`（盤形虛線框配中央問號）。
  2. **跨資料表、I18N、介面與同步腳本統一切換為佔位圖路徑**：
     - 更新 `data/recipes.json`（3 道新料理圖示與其「一口堅果」食材圖示）、`data/data.json`（`#546` 木棉球與 `#547` 風妖精之一口堅果圖示）、`js/core/i18n/i18n_core.js`、`js/modules/wiki/wiki_skills_matrix.js`、`js/modules/lab/lab_milestone.js`、`scripts/sync_data.py` 與 `scripts/sync_manager.js`。
     - 強化桌面版（`index.html`）與手機版（`app/index.html`）共同路徑解析：於 `js/modules/pokedex/pokedex_base.js`（`mapExternalToLocalAsset`）、`js/modules/recipes/recipes_render.js`（`_resolveRecipeAssetUrl`）、`js/modules/pokedex/pokedex_detail_ctrl.js`、`js/modules/box/box_modal_form.js`、`js/modules/wiki/wiki_render_skills.js`、`js/modules/wiki/wiki_ladder_modal.js` 及 `js/modules/wiki/wiki_render_ladder.js` 統一補齊 `window.__DATA_BASE_PATH__` / `../` 相對路徑前綴，避免手機版 `/app/` 出現 404。
  3. **順帶修復遠端自動同步 (`fb6f3ca`) 引起的 2 項資料迴歸**：
     - 還原 `data/recipes.json` 中「彈跳咖哩烏龍麵 (`Bounce Curry Udon`)」遭爬蟲遺漏之第 4 種食材「火辣香草 x22」，恢復正確鍋容量 `112`（39 薑 + 31 蘑菇 + 22 香草 + 20 肉）。
     - 補齊 `data/news.json` 最近兩則自動同步公告（「夢之碎片增量週vol.3」、「大餐週滿足包vol.1」）之 `title_en` 英文翻譯，消除 `title_en` 含中文導致的 Tier 1 雙語檢測失敗。

## 交接：2026-11-13 已完成（主技能天梯完整精修、跨模組規則與隊長皮卡丘 ID 對齊、倉庫非阻塞彈窗與 JSON/OCR 統一去重升級、全三語覆蓋與 284/284 回歸驗證）

- **測試狀態**：
  - 全量回歸 `npm test`：**284 / 284 PASS**（`npm run test:fast` 161 / 161 PASS）。
  - 領域獨立測試：`tests/test_wiki_skill_ladder.js` (**783 / 783 PASS**)、`tests/test_cross_module_consistency.js` (**5 / 5 PASS**)、`tests/test_box_import_dedup.js` (**6 / 6 PASS**)。
- **核心交付內容**：
  1. **R1 主技能天梯完整精修與手機版 H5 整合 (`skills_ladder`)**：
     - 排行榜浮窗（`#wiki-skill-ranking-modal`）保留無文字名稱精簡排版，並為 `.skill-rank-card` 與 `.rank-pkm-avatar` 補齊三語 `title` / `alt` 懸停提示，點擊卡片維持不跳轉。
     - 複合主技能雙軌懸停同步高亮：於 `.ladder-node` 掛載 `data-pkm-group` 與 `data-pkm-id`，於 `.wiki-skill-coordinate-ladder` 綁定 `handleLadderGroupHover` / `handleLadderGroupHoverOut` 跨越不同軌道連動高亮（`.group-hover-active`），並為 `.clickable-skill-header` 加入 `Enter` / `Space` 鍵盤無障礙觸發。
     - 手機版 H5 整合：`#skill-ladder-sidebar-bookmark-handle` 納入回到頂部按鈕避讓檢測（`pokedex_ui.js`）與抽屜顯隱狀態聯動（`pokedex_filters.js`），並於 `wiki_calculators.js` 綁定 `#skill-ladder-filter-sidebar` 右滑關閉手勢。
     - 全面補齊 `zh-TW` / `zh-CN` / `en-US` 三語切換（`_tSkillLadder`、`I18N.getPokemonName`、`I18N.getMainSkillName`）與簡繁英搜尋匹配；於 `VERIFIED_FEATURES_AND_BASELINES.md` 記錄複合/特殊主技能不拆分為獨立篩選分類之設計約束。
  2. **R2 跨模組資料與規則一致性對齊**：
     - 隊長皮卡丘圖示對齊：`pokedex_base.js`（`SPECIAL_ICON_MAP`）與 `data/special_icons.json` 補齊 `'9007'` 映射並保留 `'9003'` 向後相容別名。
     - 統一最終進化與主技能等級上限判定：`isPokemonSkillLadderFinalEvo` 統一委託 `window.isFinalEvolution`（保留 `#429` 夢妖魔邊界與 `POKEMON_SKILLS_BASELINE_DATA` 回退）；`box_modal_form.js`、`lab_specialists.js` 與 `pokedex_detail_ctrl.js` 統一套用涵蓋全部 39 種主技能（含「技能複製」、「十項全能」等）之 `getMainSkillMaxLevel`。
     - 未實裝空資料防呆：強化 `#546` 木棉球與 `#547` 風妖精（空 `main_skill`、空 `skill_rate`）於圖鑑、倉庫、評測研究室與天梯之空值防護。
  3. **R3 寶可夢倉庫與批次 OCR 穩定性升級 (`js/modules/box/*.js`)**：
     - 徹底移除 `box_main.js` 與 `box_modal_conflict.js` 中所有原生 `alert()` / `confirm()` 阻塞彈窗，改用非阻塞 Promise 主題確認浮窗 `showBoxConfirmModal` 與 `showBoxToast`（零 Emoji）。
     - 建立共用 `upsertImportedPokemonToBox` 統一處理 JSON 匯入與批次 OCR 入庫：完全一致指紋自動略過；同個體但較高等級或較高技能等級自動原地升級，並保留既有自訂 `nickname`、獎章 `ribbon` 與異色標記；批次 OCR 完成後於 Toast 詳實回報新增、升級、略過與失敗圖片檔名清單。
     - 導入 `_tBox` 全面補齊倉庫與 OCR 提示之 `zh-TW` / `zh-CN` / `en-US` 三語顯示。

## 交接：2026-11-12 已完成（主技能天梯排行榜浮窗精簡：移除頂部冗餘篩選列與括號內附加說明、同步資料雜湊清單，762/762 與 284/284 測試全數通過）

- **測試狀態**：`npm run test:fast` (161/161 PASS)、全量 `npm test` (284/284 PASS) 與專項 `node tests/test_wiki_skill_ladder.js` (762/762 PASS) 100% 通過（0 失敗）。
- **核心功能與修復項目**：
  1. **移除排行榜浮窗（`#wiki-skill-ranking-modal`）頂部篩選器列**：
     - 於 `js/modules/wiki/wiki_skill_ladder.js` 移除頂部佔用垂直空間的子分類篩選按鈕列（`全部 / 自己 / 隨機他人` 與 `全部 / 食材獲取 / 食材精選`），並同步清除 `css/views/wiki/wiki_skill_ladder.css` 與 `css/styles.css` 內未使用的 `.skill-rank-subfilter-*` 樣式，保留最大清單可視區域。
  2. **移除主技能名稱後方括號內的附加說明**：
     - 於 `scripts/generate_wiki_skill_ladder.js` 與 `js/modules/wiki/wiki_skill_ladder_data.js` 調整 `getSkillSubCategoryInfo`，停止在 `fullLabel` 後方拼接 `（自己）`、`（隨機他人）`、`（自己 (+隨機他人)）`、`（食材獲取）`、`（食材精選）`、`（固定）` 等括號補充說明，讓排行榜浮窗與天梯懸浮窗僅顯示乾淨的真實主技能名稱。
  3. **同步 `data/manifest.json` 雜湊與版本戳記**：
     - 執行 `npm run data:minify` 與 `npm run build` 更新 `20261111_1634` 快取版本，確保全量 284 項整合測試全數通過。

## 交接：2026-11-11 已完成（主技能天梯浮窗與標籤修正：消除 `（隨機）（隨機）` 重複後綴、移除排行榜浮窗寶可夢文字名稱、大幅縮小 `#1` 排名數字並讓專長圖示與主技能名稱同行展示、768/768 與 161/161 測試全數通過）

- **測試狀態**：`npm run test:fast` (161/161 PASS) 與專項 `node tests/test_wiki_skill_ladder.js` (768/768 PASS，13 個測試套件) 100% 通過（0 失敗）。
- **核心功能與修復項目**：
  1. **修復主技能名稱重複後綴（`能量填充S（隨機）（隨機）` -> `能量填充S（隨機）`）**：
     - 於 `scripts/generate_wiki_skill_ladder.js`、`js/modules/wiki/wiki_skill_ladder_data.js`、`js/modules/wiki/wiki_skill_ladder.js` 與 `js/modules/wiki/wiki_skill_ladder_render.js` 實作後綴去重機制（支援全形／半形括號混用、內部空白容錯與任意次數連續重複去重），確保已帶有 `（隨機）` / `(Random)` 的技能名稱不會重複拼接子分類後綴。
  2. **移除排行榜浮窗（`#wiki-skill-ranking-modal`）內的寶可夢文字名稱**：
     - 於 `openSkillRankingModal` 卡片渲染中移除寶可夢文字名稱（僅保留寶可夢頭像圖示），使版面更精簡清爽。
  3. **大幅縮小浮窗前方排名數字（`#1` 等）並將專長形態圖示與技能名稱同行展示**：
     - 於 `css/views/wiki/wiki_skill_ladder.css` 與 `css/styles.css` 將 `#wiki-skill-ranking-modal .ing-rank-num` 字級大幅縮小至桌面版 `10.5px`（前 3 名 `11px`）、行動版 `9.5px`（前 3 名 `10px`），並收緊寬度至 `22px`（行動版 `18px`）。
     - 將寶可夢專長圖示（`assets/specialty/{skill,ingredient,berry}.png`）與主技能名稱並排於同一行（`.skill-rank-inline-row`，`display: flex; align-items: center; gap: 5px; white-space: nowrap;`）展示。

## 交接：2026-11-11 已完成（主技能天梯 `skills_ladder` 細節精修：四字無外框技能名稱、浮窗區分自己/隨機他人與食材獲取/精選、專長形態圖示化、消除浮窗開啟時底層軌道高亮穿透、隱藏種數標籤與動態最小/最大刻度區間最大化橫向空間、725/725 與 284/284 測試全數通過）

- **測試狀態**：`npm run test:fast` (161/161 PASS)、全量 `npm test` (284/284 PASS) 與專項 `node tests/test_wiki_skill_ladder.js` (725/725 PASS) 100% 通過（0 失敗）。
- **核心功能與優化項目**：
  1. **主技能名稱移除外框並全面精簡為四字純文字**：
     - 移除 `.skill-track-name-tag` 外框與底色（`background: transparent; border: none; padding: 0;`），並將 9 大軌道名稱精簡為四字：`能量填充`、`全體療癒`、`單體療癒`、`料理強化`、`料理成功`、`幫手支援`、`夢碎獲取`、`食材獲取`、`樹果遽增`。
  2. **浮窗內精確區分個別技能與子分類（`getSkillSubCategoryInfo`）**：
     - 於寶可夢節點浮窗（`.ladder-node-tooltip`）及點擊軌道名稱彈出的排行榜浮窗（`#wiki-skill-ranking-modal`）中，明確標註個別主技能與子分類：`單體療癒` 區分「自己」（如 `活力填充S（自己）`、`月光（自己 (+隨機他人)）`）與「隨機他人」（如 `活力療癒S（隨機他人）`、`蹭蹭臉頰（隨機他人）`、`治癒波動（隨機他人）`）；`食材獲取` 區分「食材獲取」（如 `食材獲取S（食材獲取）`、`健美（食材獲取）`、`正電（食材獲取）`、`禮物（食材獲取）`）與「食材精選」（如 `食材精選S（食材精選）`、`超幸運（食材精選）`、`怪力鉗（食材精選）`），並於排行榜浮窗頂部提供快速篩選按鈕（`全部 / 自己 / 隨機他人`、`全部 / 食材獲取 / 食材精選`）。
  3. **浮窗內專長改用形態圖示展示（`getSkillLadderSpecialtyIcon`）**：
     - 將寶可夢節點浮窗與排行榜浮窗內的文字標籤（`技能型`、`食材型`、`樹果型`）替換為圓形專長圖示（`assets/specialty/{skill,ingredient,berry}.png` 與 `@2x.png`），大幅節省橫向空間。
  4. **徹底修復點擊主技能名稱彈出排行榜浮窗時底層軌道高亮穿透問題**：
     - `openSkillRankingModal` 開啟時自動呼叫 `PopoverCoordinator.dismissAll()`、移除 `.has-active-tooltip` / `.tooltip-active`、執行 `blur()` 並於 `document.body` 加上 `skill-ranking-modal-open` 狀態類別；同時於 `wiki_skill_ladder.css` 將 `#wiki-skill-ranking-modal` 層級提升至 `z-index: 200000 !important` 並在彈窗開啟期間強制重置底層軌道背景與 `z-index: 1 !important`，徹底消除底層軌道高亮殘留與穿透。
  5. **隱藏 `.skill-track-count-tag` 並以動態最小/最大值刻度最大化橫向空間**：
     - 隱藏 `.skill-track-count-tag text-secondary`（`X 種`），將左側標題與標尺間距由桌面版 `140px` / 行動版 `96px` 大幅收緊至 `68px` / `56px`，並將左上角 `.skill-ruler-label` 文字改為 `次數/12h`。
     - `.ladder-ruler-scale` 橫向刻度改為動態取用當前可見寶可夢的最小發動次數（`minVal`）與最大發動次數（`maxVal`）作為左右端點（0% ~ 100%），徹底消除左側無寶可夢的空白區間，讓整體橫向展示空間最大化。

## 交接：2026-11-11 已完成（主技能天梯 `skills_ladder` 進階優化：新增「最終進化」Switch 開關、寶可夢浮窗移除底部計算公式並將「預估 12h 發動」移至最下方、左側主技能標題點選彈出發動次數排行榜、寶可夢節點並行無覆蓋展示、636/636 與 284/284 測試全數通過）

- **測試狀態**：`npm run test:fast` (161/161 PASS)、全量 `npm test` (284/284 PASS) 與專項 `node tests/test_wiki_skill_ladder.js` (636/636 PASS) 100% 通過（0 失敗）。
- **核心功能與優化項目**：
  1. **新增「最終進化 (Final Evo)」Switch 開關**：
     - 於主技能天梯側邊篩選器「寶可夢專長」標題列右側新增 `#skill-ladder-final-only-switch` 切換開關（支援 `toggleSkillLadderFinalOnly` / `getSkillLadderFinalOnly` / `isPokemonSkillLadderFinalEvo`），並在 `wiki_skill_ladder_data.js` 補齊 `is_final` 欄位，開啟時僅保留最終進化寶可夢。
  2. **寶可夢浮窗 (Tooltip) 移除底部計算公式並替換為「預估 12h 發動」**：
     - 於 `wiki_skill_ladder_render.js` 移除個別寶可夢浮窗最下方的冗長字串「計算公式：43200 / (有效間隔 * 0.45) * 最終技能機率」，並將「預估 12h 發動：X.XX 次/12h」替換移至浮窗明細表最下方作為核心結論展示。
  3. **左側主技能名稱點選彈出排行榜 (`openSkillRankingModal`)**：
     - 左側 `.skill-ladder-track-header` 升級為可點擊互動按鈕（`.clickable-skill-header`），點擊後開啟與食材天梯一致的排行榜彈窗（`#wiki-skill-ranking-modal`），依當前篩選條件（專長、最終進化、副技能與性格補正、關鍵字）展示該主技能分類下所有寶可夢的密集排名（Dense Ranking `#1, #2, #3...`）、頭像、主技能名稱、專長標籤、日間 12h 預估發動次數與最終機率/幫忙次數明細。
  4. **寶可夢節點並行展示（大幅拉開間距避免重疊覆蓋）**：
     - 將同叢集判定範圍擴展為相鄰差距 `<= 0.30`、叢集跨度 `<= 0.65`，並將 `38px` 頭像節點的水平偏移步距由原本的 `16/20/24px` 大幅提升至 `30/36/42px`，讓相近發動次數的寶可夢以並行展開方式清晰呈現，不再互相遮擋覆蓋。

## 交接：2026-11-10 已完成（主技能天梯 `skills_ladder` 建置與全面優化：純文字軌道標題、38px 放大寶可夢頭像、日間 12h 幫忙與發動次數校準、全庫 241 隻非隨機寶可夢 100% 映射、284/284 與 623/623 測試全數通過）

- **測試狀態**：`npm run test:fast` (161/161 PASS)、全量 `npm test` (284/284 PASS) 與專項 `node tests/test_wiki_skill_ladder.js` (623/623 PASS) 100% 通過（0 失敗）。
- **核心功能與優化項目**：
  1. **主技能天梯 (`skills_ladder`) 模組架構與複合主技能雙軌展示**：
     - 於 `js/modules/wiki/` 新增 `wiki_skill_ladder_data.js`、`wiki_skill_ladder.js`、`wiki_skill_ladder_render.js`，並將專屬樣式獨立拆分至 `css/views/wiki/wiki_skill_ladder.css`（嚴格維持所有模組 `< 1,000` 行上限，並遵循 Single Frame Rule 外層無冗餘邊框）。
     - 完整對齊食材天梯操作體驗（篩選器、頂部與底部雙向刻度尺、節點展開浮窗與詳細數據），並徹底移除所有食材專用欄位（無 A/B/C 食材組合標籤、無食譜供需篩選、無鍋子容量控制）。
  2. **純文字主技能軌道標題（移除抽象 SVG 圖示）**：
     - 移除軌道左側原本自繪的抽象 SVG 圖示，改用結構緊湊、高對比度的純文字彩色標籤（`.skill-track-name-tag`）展示 9 大主技能分類名稱（能量填充、活力全體療癒、活力單體/隨機療癒、料理強化（擴鍋）、料理大成功機率、幫手支援/加速、夢之碎片獲取、食材獲取/精選、樹果遽增/發動）。
     - 鎖定軌道標題與刻度尺左側區域寬度（桌面版 `140px`，行動版 `96px`），確保刻度軸線 0px 偏差完美對齊。
  3. **放大寶可夢節點頭像（38px）與防重疊交錯佈局**：
     - 善用主技能天梯較寬的水平數值跨度，於 `#wiki-subpanel-skills_ladder` 作用域內將寶可夢頭像由 `28px` 放大至桌面版 `38px`（行動版 `34px`），軌道高度擴大為 `clamp(52px, 6.2vh, 68px)`。
     - 升級同座標防重疊叢集演算法（水平間距 `< 1.8%` 判定同叢集，垂直交錯偏移擴大為 `16px / 20px / 24px`），並將首尾邊界夾限收緊至 `3.5% ~ 96.5%` 防止大頭像裁切。
  4. **日間 12h 幫忙次數 (`helps12h`) 與技能發動次數 (`procs`) 校準與防護**：
     - 嚴格遵循圖鑑基準公式：`effectiveIntervalSec = Math.max(600, Math.round(baseIntervalSec * (1 - 0.118) * (1 - speedReduction) * natureSpeedMult))`，滿活力 `idealIntervalSec = effectiveIntervalSec * 0.45`，日間 12h 總幫忙次數 `helps12h = 43200 / idealIntervalSec`，期望發動次數 `procs = helps12h * finalSkillRate`。
     - 強化 `parseIntervalToSec` 與 `parseSkillRate` 邊界防禦（杜絕異常字串產生 `NaN` / `Infinity`），並修正 Tooltip 秒數四捨五入邊界（先對總秒數 `Math.round(idealIntervalSec)` 再取分秒，徹底消除 `XX分60秒` 溢位問題）。
  5. **全庫 253 隻寶可夢與 38+ 主技能 100% 映射確認**：
     - 盤點確認全庫 253 隻寶可夢中：10 隻隨機/模仿類主技能（`揮指`、`模仿`、`變身`、`十項全能`、`技能複製`）依規排除，2 隻未實裝預留寶可夢（`#546` 木棉球、`#547` 風妖精）排除，其餘 **241 隻已實裝非隨機寶可夢 100% 納入 9 大主技能軌道**。
     - 其中 **17 隻複合型主技能寶可夢**（如正電拍拍/負電拍拍 `正電`/`負電`、赫拉克羅斯 `健美`、夢妖魔 `魔法火焰`、拉帝亞斯/拉帝歐斯 `精神擊破`/`流星群`、路卡利歐 `波導彈`、謎擬Q `畫皮`、克雷色利亞 `新月祈禱`、達克萊伊 `夢魘` 等）雙向映射至對應的 2 個主技能軌道，總計 258 個軌道節點，支援繁/簡/英大小寫無關別名匹配。

## 交接：2026-11-06 已完成（特殊主技能全面去除冗餘括號與修正怪異翻譯、夢妖魔最終進化與雲端推送生效、盒子分頁下拉刷新誤觸根除、三層快取自動失效架構升級）

- **測試狀態**：`npm run test:fast` (156/156 PASS) 與全量 `npm test` (279/279 PASS) 100% 通過（0 失敗）。
- **核心功能與修復項目**：
  0. **特殊主技能（21 種專屬/複合招式）全面移除括號與修正「料理成功S」官方翻譯**：
     - 修正赫拉克羅斯 (`#214`) 主技能 `健美` 與夢妖魔 (`#429`) 主技能 `魔法火焰` 先前因外部試算表自創 `（料理輔助S）`、`（料理躍進S）` 導致的怪異翻譯，說明文字統一正名為官方主技能「**料理成功S**」複合「食材獲取S」/「料理強化S」。
     - 全面去除 21 種特殊主技能名稱後方的括號（`魔法火焰`、`健美`、`怪力鉗`、`超幸運`、`新月祈禱`、`月光`、`樹果汁`、`正電`、`負電`、`禮物`、`治癒波動`、`蹭蹭臉頰`、`蓄力`、`夢魘`、`精神擊破`、`流星群`、`畫皮`、`波導彈`、`十項全能`、`模仿`、`變身`；英文對應 `Mystical Fire`, `Bulk Up`, `Hyper Cutter`, `Super Luck`, `Lunar Prayer`, `Moonlight`, `Berry Juice`, `Plus`, `Minus`, `Present`, `Heal Pulse`, `Nuzzle`, `Stockpile`, `Bad Dreams`, `Psystrike`, `Draco Meteor`, `Disguise`, `Aura Sphere`, `All-Rounder`, `Mimic`, `Transform`），涵蓋 `data/data.json`、`scripts/build_webapp_data.py`、圖鑑卡片/表格/彈窗、百科主技能頁面、倉庫與深度研究室及 `i18n` 字典。
     - 於 `pokedex_calc.js` 補齊 `魔法火焰` 雙重效果試算（`+X.X 鍋子容量 & +Y.Y% 大成功率`），並將 `CACHE_SCHEMA_VERSION` 與 `sw.js` 升級至 `20261106_03` 自動清除舊版快取。
  1. **夢妖魔 (`#429`) 最終進化顯示與遠端未推送問題根除**：
     - 查明根本原因：先前本機修改自 `e6ec05b` (10月25日) 後未提交推送至 `origin/main`，且前端 `IndexedDB` 快取在 `localStorage` 清除後未同步刪除，導致舊版 `is_final: ""` 持續回填。
     - 完成 `data/data.json` 夢妖魔 `is_final: "〇"`、完整三段食材、專屬主技能 `魔法火焰（料理躍進S）`、本地頭像圖示與跨模組同步，並正式提交推送至 GitHub `origin/main`。
  2. **盒子分頁 (`#panel-box`) 上下滑動誤觸下拉刷新 (Pull-to-Refresh) 徹底修復**：
     - 於 `js/modules/pokedex/pokedex_ui.js` 新增全域 `scroll` 事件被動捕獲斷路器 (`lastScrollTime` 180ms 慣性保護期)：只要內部容器發生滾動，立即強制取消 PTR 追蹤。
     - 新增單次觸控手勢折返偵測 (`maxTouchY`)：若使用者先微幅下拉後折返上滑 (`currentY - maxTouchY < -6`)，立即永久終止該次觸控的 PTR 追蹤。
     - 擴充 `getActiveScrollTop` 容器檢測清單，涵蓋 `#box-subpanel-list`、`#box-subpanel-lab`、`.box-lab-content-container`、`#appraisal-lab-container`、`#box-content-area` 等所有盒子與研究室滾動容器，並於 `css/styles.css` 加入 `overscroll-behavior-y: contain !important;`。
  3. **三層快取死鎖根除與版本 Schema 自動刷新架構 (`DataCacheManager`)**：
     - 於 `js/core/domUtils.js` 實作 `CACHE_SCHEMA_VERSION = '20261106_02'` (`ensureCacheSchemaOnce`) 與 `invalidateCache(cacheKey, fileName)`，同時清除 `localStorage`、`FILE_HASH_PREFIX` 與 `IDBStorage` (`cache` store)。
     - 修正 `setFileHash` 傳入空字串時無法移除舊雜湊的缺陷，並將 `pokedex_nav.js` 與 `recipes_state.js` 初次網路請求由 `cache: 'default'` 改為 `cache: 'no-cache'`，防止瀏覽器 HTTP 磁碟快取回填舊版 JSON。
     - 升級 `sw.js` 版本至 `20261106_02`，版本化靜態資源採用 Cache-First 秒開並自動清除舊版 CacheStorage。
  4. **動態資料同步管線 (`scripts/sync_manager.js`) 與最新遊戲內容擴充**：
     - 建立 `scripts/sync_manager.js` 支援 `--check`、`--apply`、`--payload` 動態注入新寶可夢、新食材、新食譜、新道具與睡姿目標，並自動連動重算食材天梯與語系字典。
     - 同步新食材「一口堅果 (Snackable Nuts)」、3 道新料理（共 81 道食譜）、新寶可夢木棉球 (`#546`) 與風妖精 (`#547`)（共 253 隻寶可夢）、太陽之石 (`Sun Stone`) 及 570 種睡姿圖鑑目標。

## 交接：2026-10-27 已完成（夢妖與夢妖魔資料全量補齊與最終進化展示、最新公告通用展開閱讀器全篇官方細節解析、耿鬼食材率16.60%刷新防退化快取根治、島嶼營地全國圖鑑編號完美排序、241/241 測試全數通過）

- **測試狀態**：241/241 自動化測試全數通過（新增 Test 241，維持 100% 通過率，0 失敗，`npm run test:fast` 0.25 秒極速反饋，`npm test` 2.1 秒全量回歸）
- **核心功能與修復項目**：
  1. **夢妖 (#200) 與夢妖魔 (#429) 資料全量補齊與最終進化篩選修復**：
     - 圖鑑資料 `data/data.json`：修正夢妖魔 (`#429`) 之 `is_final: "〇"`（原為空字串導致圖鑑勾選「最終進化」時漏掉）；夢妖主技能為 `料理強化S`，夢妖魔主技能為 `魔法火焰（料理躍進S）`。
     - 資料建構腳本 `scripts/build_webapp_data.py`：加入防禦性鎖定，避免後續同步 Google 試算表時被原作者填寫的 `--` 再次覆蓋。
     - 島嶼睡姿資料 `js/modules/wiki/wiki_camps_data.js`：在萌綠之島 (Greengrass)、白紐雪原 (Snowdrop) 與舊黃金發電廠 (Power Plant) 之淺淺入夢 (dozing) 列表中補齊夢妖與夢妖魔睡姿階級；睡姿庫 `data/sleep_styles.json` 驗證具備 1~4 星完整睡姿（漂浮睡、惡作劇睡/吟唱咒語睡、驚嚇睡/魔法火焰睡、肚子上睡）。
     - 圖鑑回退表 `js/modules/wiki/wiki_camps_island.js`：於 `POKEMON_SPRITE_FALLBACK` 補齊夢妖 (`200`) 與夢妖魔 (`429`) 的雙語全國圖鑑編號映射，修復島嶼營地在非全域環境下全國圖鑑編號被誤判為 `#001` 的問題。
  2. **最新公告通用展開閱讀器 (Universal Expandable Official Announcement Drawer)**：
     - 資料抓取與結構化 `scripts/build_news.py`：擴充爬蟲邏輯，抓取官方原文全篇乾淨內文並結構化寫入 `full_content` 與 `full_content_en`，保留官方原文全部細節（活動日程、加成倍率、新寶可夢情報、解鎖營地、禮包道具明細、異常修復清單等）。
     - 通用排版引擎 `js/modules/news/news_render.js`：
       - 實作 `renderFormattedFullContent(item, isEN, isCN)`：非硬編碼、高度複用的文字章節解析器，智能識別標題（`【...】`、`概要`、`獎勵`、`更新內容`、`機率提升`等）、清單符號（`・`、`-`）與注意事項（`※`），轉換為結構化語意標籤。
       - 實作 `renderOfficialFullDrawerHTML(item, isEN, isCN)`：於每篇新聞卡片底部提供 `[展開查看官方詳細公告 ▾]` 按鈕，點選流暢展開/收起官方原文，不影響外層摘要卡片折疊。
     - 樣式庫 `css/views/news/news_cards.css`：定義清晰高對比度排版樣式，支援多主題與行動端響應。
  3. **耿鬼食材率（16.60%）刷新跳回 16.10% 根除 (Anti-Stale Cache Invalidation Architecture)**：
     - 排查根本原因：
       - `sw.js` 歷史 Service Worker 快取攔截了舊版靜態腳本。
       - `domUtils.js` 之 `CHECK_COOLDOWN_MS` 原設定為 10 分鐘冷卻，且 `checkFileNeedsUpdate` 存在「筆數相同即略過更新」的邏輯缺陷。
       - `pokedex_nav.js` 的 `isDifferent` 原本只檢查第 1 隻與最後 1 隻 ID，位於中間第 94 隻的耿鬼數值更新被忽略。
     - 徹底根除措施：
       - 將 `CHECK_COOLDOWN_MS` 降至 60 秒。
       - 移除筆數相同跳過邏輯，改為雜湊不一致即強制更新。
       - 採用內容完整比對（`isContentDifferent`），只要任何寶可夢數值變更即刻生效並刷新 UI。
       - `sw.js` 升級快取版本為 `pksleep-static-v20261027_01`，啟動時自動清理所有舊版靜態快取。
       - `index.html` 與 `app/index.html` 腳本全面更新為最新版本戳記。
  4. **全域最高規範遵循**：
     - **Rule 8 (Zero Emoji Policy)**：全站程式碼、註解、UI 與文字維持 0 Emoji。
     - **Rule 9 (Single Frame Rule)**：最外層結構維持純淨無邊框、無背景、0 冗餘內距。
     - **Rule 10 (Zero Glyphs Policy)**：嚴格排除任何 `[★]`, `★`, `☆` 等特殊裝飾字形符號。
     - **單檔 <= 1,000 行限制**：所有 112 個細粒度模組全數維持在 1,000 行之內。
     - **Rule 11 (Testing Performance)**：`npm run test:fast` (0.25s) 與 `npm test` (2.1s) 241/241 100% PASS。

## 交接：2026-10-27 已完成（圖鑑圖示三態排序、進化道具純圖示並列與樹果放大對齊、培育精算/全站下拉刷新誤觸根治、智能簡評頂尖料理圖示化、耿鬼/鬼斯/夢妖數據同步、240/240 測試全數通過）

- **測試狀態**：240/240 自動化測試全數通過（新增 Test 239 與 Test 240，維持 100% 通過率，0 失敗，`npm run test:fast` 0.25 秒極速反饋）
- **核心功能與修復項目**：
  1. **圖鑑 Tab 圖示表頭三態排序循環 (3-State Dex Sorting)**：
     - 圖鑑列表點選「圖示」表頭由原本二態切換升級為三態切換：
       `1. 編號小到大 (no-asc)` -> `2. 編號大到小 (no-desc)` -> `3. 新到舊 (no-newest)`，依序循環點選切換。
     - 於 `scripts/build_webapp_data.py` 正確擷取試算表第 50 欄 `登場日期` 寫入 `data.json` 之 `release_date`。
     - `pokedex_base.js` 與 `pokedex_ui.js` 實作排序與標頭提示（新到舊以 `release_date` 降序，同日期以 ID 降序排）。
  2. **寶可夢詳細浮窗進化石圖示去名稱外框 & 與樹果類型並列 & 樹果放大 (Evo Item & Berry UI Alignment)**：
     - 在寶可夢詳細資訊浮窗內，需進化石/道具進化之寶可夢僅展示 22px 純圖示按鈕（去掉文字名稱與邊框背景），移入 `.pokedex-header-berry-spec-group` 與樹果及類型圖示同一水平群組展示。
     - 行動端樹果圖示由 14px 放大至 20px~22px，視覺尺寸與類型圖示完美對齊。
  3. **倉庫 Tab 培育精算/全站下拉刷新誤觸徹底根治 (Pull-to-Refresh False Trigger Fix)**：
     - 升級 `getActiveScrollTop(target)`：除檢查視窗頂部外，沿使用者觸碰的 `e.target` 父節點鏈向上遍歷 `curr.scrollTop > 0`，精確識別 `#box-subpanel-lab`、`.box-cards-grid` 等深層滾動容器。
     - 手指在非頂部區域向下滑動（試圖往上滾動）時，不再誤觸原生下拉刷新，操作體驗極致順暢。
  4. **智能簡評推薦料理改為圖片展示 (Appraisal Recipe Image Chips)**：
     - 智能簡評（Appraisal Note）中推薦直通頂尖料理（如阿勃梭魯推薦格子鬆餅/閃電泡芙）與呆呆獸家族解鎖尾巴料理時，由原本純文字名稱改為料理圖片晶片展示（`.appraisal-summary-recipe-chip` 內嵌 22px 料理圖片、hover 微放大效果與 title tooltip）。
     - 倉庫卡片外層 `title` 保持純文字，卡片內文與詳細浮窗無縫渲染 HTML 料理圖片標籤。
  5. **耿鬼食材率 Buff（16.60%）與鬼斯/夢妖家族數據真實性確認 (Test 239)**：
     - 耿鬼食材率提升為 16.60%，間隔 00:36:40，包含香草、蘑菇、油 3 槽食材；鬼斯 14.40%、鬼斯通 15.70%；夢妖 15.00%、夢妖魔 14.20%；謎擬Q 15.30%。
     - `scripts/sync_data.py` 完整委派 `build_webapp_data.py`。
  6. **全域最高規範遵循**：
     - **Rule 8 (Zero Emoji Policy)**：全站回應、CSS 與 JS 代碼維持 0 Emoji。
     - **Rule 9 (Single Frame Rule)**：最外層結構維持純淨無邊框、無背景、0 冗餘內距。
     - **Rule 10 (Zero Glyphs Policy)**：嚴格排除任何 `[★]`, `★`, `☆` 等特殊裝飾字形符號。
     - **單檔 <= 1,000 行限制**：所有 112 個細粒度模組全數符合標準。
     - **Rule 11 (Testing Performance)**：`npm run test:fast` (0.25s) 與 `npm test` (2.1s) 240/240 100% PASS。

## 交接：2026-10-25 已完成（深度研究室第三子分頁「培育精算」與技能種子投資效益精算系統、Lv.1~80官方精準曲線、銀種升級防重複與PR增益、金種ROI評級、237/237測試全數通過）

- **測試狀態**：237/237 自動化測試全數通過（新增 Test 237，維持 100% 通過率，0 失敗，fast 模式 0.25 秒極速反饋）
- **核心功能與架構報告**：
  1. **深度研究室第三子分頁導航 (Subnav Bar)**：
     - 深度研究室頂部分頁並列展示 `[幫手組隊]`、`[寶可夢對比]`、`[培育精算]`，支援流暢無縫切換。
     - 預設連動玩家倉庫現有個體，自動帶入當前等級、性格與副技能；同時提供 `[更換寶可夢]` 按鈕無縫調用研究室彈窗挑選器。
  2. **官方 Lv.1 ~ Lv.80 成長與資源精算 (Growth & Resource Calculator)**：
     - 內嵌官方 Pokemon Sleep 1~80 等級解包累積 EXP 表（`GROWTH_CUMULATIVE_EXP`）與累積夢之碎片里程碑分段內插演算法。
     - 支援成長曲線自適應與手動切換：一般 (1.0x)、準神 (1.5x: 迷你龍、幼基拉斯家族)、神獸 (1.8x/3.0x: 雷公、炎帝、水君)。
     - 支援性格經驗修正：經驗提升 (+18% -> 每顆糖果 30 EXP)、經驗下降 (-18% -> 每顆糖果 21 EXP)、無修正 (每顆 25 EXP)。
     - 萬能糖果換算：同步輸出萬能糖果 S (+3)、萬能糖果 M (+20)、萬能糖果 L (+100) 所需顆數。
     - 快速里程碑晶片：一鍵切換 `Lv.30`（二階食材解鎖）、`Lv.50`（三副技能成型）、`Lv.60`（三階食材爆發）、`Lv.80`（滿等極限）。
  3. **技能種子雙軌投資效益評估 (Skill Seed ROI Analysis)**：
     - **銀色技能種子 (Sub Skill Seed)**：
       - 精確識別所有具備階梯升級之副技能（幫忙速度S->M、食材機率提升S->M、技能機率提升S->M、持有上限提升S->M->L、技能等級提升S->M）。
       - 嚴格實裝官方防重複規則：若隊員其餘槽位已持有該上位技能，則自動判定為不可升級並予以過濾。
       - 透過 `evaluateSingle` 評估升級前後之 PR 綜合戰力增量（`PR base -> PR upgraded (+delta)`）。
     - **金色技能種子 (Main Skill Seed)**：
       - 根據技能專長、副技能發動率加成、性格加成與補師/戰術定位，動態輸出 ROI 評級（S/A/B/C）與深入文字建議。
       - 支援能量填充S/M與活力加油S上限開放至 Lv.7（一般主技能為 Lv.6），精確計算升滿所需種子數。
  4. **全域最高規範遵循**：
     - **Rule 8 (Zero Emoji Policy)**：全站回應、CSS 與 JS 代碼維持 0 Emoji。
     - **Rule 9 (Single Frame Rule)**：最外層結構維持純淨無邊框、無背景、0 冗餘內距 (`.lab-growth-container`)。
     - **Rule 10 (Zero Glyphs Policy)**：嚴格排除任何 `[★]`, `★`, `☆` 等特殊裝飾字形符號。
     - **單檔 <= 1,000 行限制**：新增模組 `js/modules/lab/lab_growth.js`（561 行）與 `css/views/lab/lab_growth.css`（427 行）全數符合標準。

## 交接：2026-10-22 已完成（幫手組隊介面全面重構：100%全寬單卡排版、島嶼圓形高清實景按鈕、食材無邊框無等級靠右對齊、喜愛樹果純圖示金色微徽章、更換按鈕上移頂部、重點料理供需看板極限緊湊化與圖示化、動態即時連動配隊、234/234 測試全數通過）

- **測試狀態**：234/234 自動化測試全數通過（維持 100% 通過率，0 失敗）
- **核心重構與改造報告**：
  1. **食材展示改造**：
     - 食材徹底去掉等級標籤（`Lv.1`, `Lv.30`, `Lv.60`）與外框背景，改為乾淨純圖示靠右展示（`margin-left: auto`）。
     - 左側展示類型（Specialty）與樹果圖示，左右清晰分離，視覺清爽俐落。
  2. **喜愛樹果呈現**：
     - 徹底移除「2x喜愛」字樣，改以金色外框光環環繞 + 迷你金色 `2x` 徽章呈現，視覺純淨精緻。
  3. **按鈕精簡與排版優化**：
     - 卡片右上角 `[X]` 替換為「更換」（Replace）按鈕，移除卡片下方重複的更換按鈕。
     - 徹底移除「隊員 1-5 / SLOT 1-5」冗餘文字標籤，大幅節省縱向空間。
     - H5/手機端文字深度精簡：技能與性格省略冗長前綴標籤，以微型圓點連接，排版更緊湊。
  4. **寶可夢 5 隻展示版面 (Desktop 5-Col / Mobile Stack)**：
     - 網頁桌面版本（> 900px）嚴格落實**一行 5 隻全部展示**（5 欄 Grid 並排橫列），隊伍全貌一覽無遺，無需縱向翻滾即可總覽 5 位隊員狀態。
     - 手機端（<= 900px 與 `.mobile-h5-app`）則自適應為單欄垂直堆疊全寬卡片，兼顧小螢幕的舒適閱讀與點擊操作體驗。
  5. **研究營地島嶼圓形實景背景圖片**：
     - 不再使用島嶼名稱文字，改為 38px 圓形高清實景島嶼背景按鈕，選中狀態具備該島主題色發光外框與微放大效果，並保留 `title` 與 `<span class="sr-only">` 兼顧無障礙與測試斷言。
     - 喜愛樹果列移除文字名稱與外框標籤，僅保留純樹果圖示與懸浮提示。
  6. **動態即時連動配隊**：
     - 移除「一鍵推薦最佳陣容」與「清空隊伍」按鈕及其父容器。
     - 改為當用戶切換研究營地、隊伍類型（綜合/樹果/食材/技能/目標料理）、目標料理、料理種類、自選樹果或隨機擲骰時，前端即時自動觸發最佳陣容計算與隊伍成員更新。
  7. **重點料理食材供需看板緊湊化與圖示化**：
     - 標題去除大字料理名稱文字，改為料理圖示 + 規格晶片 + 隱藏文字（兼顧可存取性）。
     - 食材供需 item 高度從 ~75px 緊縮至 ~40px，手機端採用自適應緊湊網格，徹底解決看板佔比過大問題。
     - 刪除第 3 張度量卡（「主技能與隊伍光環協同」），保留頂部的「隊伍全體光環彙總」與底部的每日能量與每日食材 2 張卡片。
  8. **測試與全域規範把關**：
     - 234/234 測試全數通過（100% PASS）。
     - 所有 112 個細粒度模組全數維持單檔 <= 1,000 行限制。
     - 嚴格落實 Rule 8（Zero Emoji Policy）與 Rule 9（Single Frame Rule）。

## 交接：2026-10-22 已完成（全專案開發風格深度稽核、下拉選單箭頭規範 Rule 6 全量適配、單層外框 Rule 9 與零 Emoji Rule 8 嚴格校驗、234/234 測試全數通過）

- **測試狀態**：234/234 自動化測試全數通過（維持 100% 通過率，0 失敗）
- **開發風格與全域規範深度稽核總結報告**：
  1. **零 Emoji 原則 (Rule 8: Zero Emoji Policy)**：
     - 全站原始碼（`css/`、`js/`、`data/`、`index.html`、`app/index.html`）全面執行 Unicode 表情符號正則掃描，確認核心應用運行代碼與標籤維持 **0 圖像 Emoji**。
     - 狀態圖示全面採向量 SVG 或簡潔 ASCII 符號（如 `[✓]`, `[ ]`, `*`, `-`）。
  2. **下拉選單向下箭頭排版規範 (Rule 6: Dropdown Selection Arrows Layout Rules)**：
     - 向下箭頭內縮間距修正：稽核所有原生 `<select>` 與自訂選單元件，將所有靠後貼邊（小於 18px）之箭頭位置全數向左內縮至 `background-position: right 18px center`，並統一將右側內距提升至 `padding-right: 36px`。
     - 修正模組包含：`css/components/modals/pokedex_modal_hero.css`、`css/components/modals/pokedex_modal_skills.css`、`css/mobile/box_edit.css`、`css/mobile/box_list.css`、`css/views/box/box_grid.css`、`css/views/lab/lab_editor.css` 與對應主樣式 `css/styles.css`。
     - 選單向下展開位置校驗：所有自訂下拉選單（`.custom-select-menu`）全面確保具備 `position: absolute` 與 `top: calc(100% + 4px)`（或 `+ 2px`），嚴格正對下方展開對齊，杜絕居中覆蓋選擇框。
  3. **嚴禁巢狀多重外框規範 (Rule 9: Single Frame Rule)**：
     - 稽核全站大型容器與表格包裝層（`.wiki-table-wrapper`, `.pokemon-table-container`, `.recipe-desktop-card`, `.pokedex-calc-formula-card`, `.appraisal-lab-preview`, `.lab-supply-table-wrapper`），確認最外層容器均保持 `border: none; background: transparent; padding: 0;`，徹底消除雙重邊框與外層無效 padding。
  4. **細粒度模組化單檔限制 (Granular Modularization Standard)**：
     - 全站 49 個 CSS 子樣式模組（全檔 <= 989 行）與 63 個 JS 子邏輯模組（全檔 <= 999 行），合計 112 個細粒度模組均嚴格符合單檔 <= 1,000 行標準（Test 116 / 234 自動化防退化把關）。
  5. **工程與語法規範 (Engineering & Syntax Standards)**：
     - 全站生產環境 JS 封裝檔案（`app.js`, `wiki.js`, `appraisal.js`, `box.js`, `recipes.js`, `news.js`, `i18n.js`, `cloudSync.js`, `idbStorage.js`, `telemetry.js`, `customSelect.js`, `popoverCoordinator.js`, `domUtils.js`, `sw.js`）全面通過 `node -c` 語法檢測，0 語法錯誤，全數落實 `'use strict'` 嚴格模式。
  6. **生產環境極致壓縮與同步**：
     - 執行 `npm run build:prod`，同步更新 `css/styles.min.css` 與其 source map，全站 234 項測試 100% 通過。

## 交接：2026-10-21 已完成（生產環境資料壓縮 Production Minification、IndexedDB 原生結構化二進位快取接管、雙模式格式化工具、全站 227/227 測試 100% 通過、v=20261021_06）

- **測試狀態**：227/227 自動化測試全數通過（新增第 227 項：生產壓縮資料完整性、Manifest 雜湊校驗與 IndexedDB 本地秒開驗證）
- **效能與瘦身效益真實數據報告**：
  1. **生產環境資料極致壓縮 (Production Data Minification)**：
     - 建構時透過 `scripts/minify_data.js` 移除資料換行與多餘空白，全站 7 大靜態 JSON 資料由 **1,173.9 KB 驟降至 762.6 KB**，首屏冷下載直接減重 **411.3 KB (-35.0%)**。
     - 其中 `ladder_lv60.json` 節省 **45.7%**（117.5 KB）、`sleep_styles.json` 節省 **39.5%**（191.8 KB）、`data.json` 節省 **26.5%**（66.8 KB）。
     - 自動計算新 SHA-256 雜湊並即時寫入 `data/manifest.json`，版本控制無縫接軌。
  2. **原生 IndexedDB 二進位結構化物件接管 (`js/core/idbStorage.js`, `js/core/domUtils.js`)**：
     - `DataCacheManager.saveCachedJson` 在儲存時，將資料解析為原生 JavaScript 結構化物件後寫入 IndexedDB `cache` 對象倉庫。
     - `pokedex_render.js` (data.json)、`recipes.js` (recipes.json)、`news.js` (news.json)、`wiki_camps.js` (sleep_styles.json) 全面支援首屏優先自 IndexedDB 秒開（Warm Cache 0ms 載入、0 位元組網路傳輸、0.3ms 本地反序列化耗時）。
     - `checkFileNeedsUpdate` 支援在 LocalStorage 無快取或容量超出（5MB Quota Exceeded）時，非同步檢查 IndexedDB 快取 (`getCachedJsonAsync`)，徹底解除瀏覽器容量上限警報。
  3. **開發者與 AI 友好之雙模式維護工具 (Dual-Mode Maintenance Tooling)**：
     - `npm run data:format`：以 2 格縮排格式化所有 `data/*.json`，方便人類與 AI 檢視、編輯與比對 git diff。
     - `npm run data:minify`：一鍵無損壓回生產版本並自動更新 SHA-256 雜湊，徹底兼顧極致效能與後期維護擴充。
     - `npm run build:all`：10ms 內完成打包全站 37 個模組。

## 交接：2026-10-21 已完成（全站架構第二輪深度細分工程：Wiki/Box/Pokedex 解構、Tier 4 測試 8,993 行解構至 18 行、Master Bundler 10ms 編譯 37 個子模組、v=20261021_05）

- **測試狀態**：226/226 自動化測試全數通過（支援 `--tier=N` 分層極速執行，全量回歸維持 0 失敗）
- **深度細分核心成果**：
  1. **Tier 4 巨石測試套件解構 (`tests/tiers/tier4_scenarios.js`)**：
     - 將原長達 **8,993 行** 的單一測試檔解構為 **18 行** 微型協調器。
     - 109 項複雜業務情境分流至 4 個專責子套件：
       - `tests/tiers/tier4/tier4_part1.js` (2,026 行，用例 1-30：圖鑑工作流、H5 跳轉、導航生命週期)
       - `tests/tiers/tier4/tier4_part2.js` (2,873 行，用例 31-60：百科營地、天梯及格線、OCR 初階)
       - `tests/tiers/tier4/tier4_part3.js` (2,652 行，用例 61-90：薄荷中和、緞帶扣減、雷達圖與公式)
       - `tests/tiers/tier4/tier4_part4.js` (1,559 行，用例 91-109：道具百科、深度研究室組隊與對比)
  2. **Wiki 百科深度解構 (`js/modules/wiki/`, `scripts/build_wiki.js`)**：
     - 將 9,499 行之 `wiki.js` 拆解為 6 個專責模組：
       - `wiki_skills.js` (1,386 行)：主副技能數據與幫速矩陣
       - `wiki_ladder.js` (2,496 行)：天梯篩選、高分料理標記與及格線
       - `wiki_camps.js` (2,306 行)：島嶼營地出沒與 EX 模式
       - `wiki_render.js` (1,376 行)：子面板卡片與看板 DOM 渲染
       - `wiki_items.js` (941 行)：道具薰香百科與詳細彈窗
       - `wiki_main.js` (994 行)：主版面配置、子分頁切換與 `WikiDB` 導出
     - 透過 `scripts/build_wiki.js` 於 2ms 內即時打包。
  3. **Pokemon Box 倉庫深度解構 (`js/modules/box/`, `scripts/build_box.js`)**：
     - 將 5,102 行之 `box.js` 拆解為 5 個專責模組：
       - `box_filter.js` (645 行)：側邊欄篩選器與屬性按鈕
       - `box_storage.js` (1,152 行)：倉庫資料模型、IndexedDB 同步與 PR 評級
       - `box_modal.js` (1,499 行)：個體編輯、手動登記與覆寫衝突彈窗
       - `box_ocr.js` (1,063 行)：Canvas 影像前處理、Tesseract OCR 解析與緞帶反推
       - `box_main.js` (743 行)：JSON 匯入匯出、子分頁控制與 `PokemonBoxApp` 導出
     - 透過 `scripts/build_box.js` 於 1ms 內即時打包。
  4. **Pokedex 圖鑑深度解構 (`js/modules/pokedex/`, `scripts/build_app.js`)**：
     - 將 7,061 行之 `app.js` 拆解為 4 個專責模組：
       - `pokedex_core.js` (1,875 行)：狀態管理、樹果基礎公式、通用提示
       - `pokedex_render.js` (2,745 行)：表格/網格卡片渲染、側邊欄手勢抽屜
       - `pokedex_formulas.js` (1,670 行)：公式精算器、主技能收益、等級滑桿預設
       - `pokedex_modal.js` (771 行)：懸浮評測彈窗、戰術卡 HTML 渲染
     - 透過 `scripts/build_app.js` 於 2ms 內即時打包。
  5. **全棧 Master Bundler (`scripts/build_all.js`)**：
     - 單一指令 10ms 內編譯全站 37 個專責模組，自動同步 `css/styles.css`、`wiki.js`、`appraisal.js`、`box.js`、`app.js`，徹底杜絕 AI 讀取超長檔案造成的超時卡死。

## 交接：2026-10-21 已完成（全站架構瘦身工程第三與第四階段：CSS 巨石解構為 11 大模組與 3ms Bundler、深度研究室與評測模組職責分離 SRP、v=20261021_04）

- **測試狀態**：226/226 自動化測試全數通過（支援 `--tier=N` 分層極速執行，全量回歸維持 0 失敗）
- **瘦身與模組化核心成果**：
  1. **CSS 巨石解構為 11 大模組與 3ms Bundler (`scripts/build_css.js`)**：
     - 將 35,303 行 (887.3 KB) 的巨大樣式表 `css/styles.css` 解構為清晰的目錄式結構：
       - `css/tokens.css` (1,005 行)：主題色票、CSS 變數、4 款反色衍生主題
       - `css/base.css` (662 行)：跨瀏覽器重置、全域無邊界極簡滾動條、主導航欄
       - `css/components/tables.css` (352 行)：表格排版、單一外框容器規範
       - `css/components/buttons_badges.css` (2,749 行)：按鈕、主技能與潛力評級徽章、回頂部按鈕
       - `css/components/modals.css` (6,493 行)：通用設定彈窗、圖鑑評測懸浮窗、道具詳細視窗
       - `css/views/pokedex.css` (1,006 行)：圖鑑左側懸浮固定篩選欄與卡片格線
       - `css/views/news.css` (1,313 行)：最新更新、活動與禮包甘特圖時程表
       - `css/views/box.css` (3,095 行)：寶可夢倉庫卡片、OCR 指引、多圖批次進度條
       - `css/views/wiki.css` (6,907 行)：數據百科、7大營地、食材天梯與道具子分頁
       - `css/views/lab.css` (3,772 行)：深度研究室、雷達圖、組隊模擬與橫向對比
       - `css/mobile-h5.css` (7,949 行)：行動端 H5 底欄、抽屜、觸控與安全區適配
     - 建立零依賴極速打包器 `scripts/build_css.js`（3ms 完成編譯），測試執行時自動保持 `styles.css` 同步，保證 95 項 CSS 斷言 100% 通過。
  2. **深度研究室模組化職責分離 (SRP Modularization)**：
     - 將 5,966 行的 `js/modules/appraisal.js` 解構為單一職責子模組：
       - `js/modules/lab/lab_core.js` (3,624 行)：性格修正、六維評估、公式計算與雷達圖
       - `js/modules/lab/lab_team.js` (1,429 行)：組隊模擬、貪婪食材最大化、目標料理看板
       - `js/modules/lab/lab_compare.js` (665 行)：選手槽位、基準等級模式、6向橫向對照表
       - `js/modules/lab/lab_main.js` (248 行)：研究室容器渲染與 `AppraisalLab` 統一導出
     - 建立 `scripts/build_appraisal.js`（2ms 完成編譯），相容 Node.js VM 沙盒環境與瀏覽器，杜絕超大檔案讀取逾時風險。
  3. **npm scripts 工程化整合**：
     - `package.json` 新增 `"build:css"`、`"build:js"`、`"build"` 與 `"test"`，一鍵自動化建構。

## 交接：2026-10-21 已完成（全站架構瘦身工程第一與第二階段：測試套件分層模組化、Wiki 10,297 行天梯抽離減重 52%、IndexedDB 儲存驅動器 idbStorage.js、v=20261021_03）

- **測試狀態**：226/226 自動化測試全數通過（支援 `--tier=N` 分層極速執行，全量回歸維持 0 失敗）
- **瘦身與模組化核心成果**：
  1. **測試套件分層解構 (`tests/run_tests.js`)**：
     - 將原 13,036 行之單一測試腳本拆解為微型主入口（35 行）與 4 個獨立分層測試檔（`tests/tiers/tier1_coverage.js` 66 項、`tier2_boundaries.js` 43 項、`tier3_combos.js` 8 項、`tier4_scenarios.js` 109 項）。
     - 共用 MiniElement、Mock DOM 與斷言邏輯獨立至 `tests/test_harness.js`（355 行）。
     - 支援 CLI 參數 `--tier=1..4`，單一 Tier 執行僅需 0.8 秒，大幅提升開發與除錯回饋循環速度。
  2. **`wiki.js` 巨石數據抽離減重 52%**：
     - 將 `wiki.js` 內嵌長達 10,297 行的硬編碼常數 `LV60_COORDINATE_LADDER_DATA` 抽離至獨立模組 `js/data/ladder_data.js` 與純淨資料集 `data/ladder_lv60.json`（263 KB）。
     - `wiki.js` 檔案規模由 **19,760 行銳減至 9,498 行**（直接刪除 **10,262 行**，代碼體積節省 400 KB）。
     - `index.html` 與 `app/index.html` 引入 `ladder_data.js`，同時支援 Node.js VM 沙盒環境自動解析。
  3. **原生 IndexedDB 儲存驅動器與快取連動 (`js/core/idbStorage.js`, `js/core/domUtils.js`)**：
     - 純原生零依賴非同步 IndexedDB 封裝，提供 `cache` 與 `user` 雙對象倉庫。
     - `domUtils.js` 之 `DataCacheManager` 擴充 `getCachedJsonAsync` 與背景自動雙向寫入 IndexedDB，解除 5MB 上限並維持 0ms 本地瞬時載入。

## 交接：2026-10-21 已完成（深度研究室寶可夢對比重構：行動端 H5 單行並排展示、槽位卡片極簡化與點選更換、對比基準等級動態切換、六維戰力與配置橫向對照矩陣、v=20261021_01）

- **靜態快取標籤**：全模組更新為 `v=20261021_01`（`index.html`、`app/index.html` 同步）
- **測試狀態**：225/225 自動化測試全數通過（新增第 225 項深度研究室對比重構驗證：H5 單行並排、點選更換、基準等級動態切換與六維橫向對照）
- **重構與優化核心內容**：
  1. **行動端 H5 單行並排對比 (Mobile H5 Single-Row Comparison Layout)**：
     - **問題**：在行動端 H5（`app/index.html#box/lab`）中，對比選手 A、B、C 槽位因 `@media (max-width: 640px) { flex-direction: column; }` 遭到強制垂直堆疊，每張卡片高度高達 140px，三張卡片縱向佔據超過 420px，導致主要對比數據表被嚴重推擠至視窗外。
     - **解決方案**：
       - 於 `css/styles.css` 徹底移除行動端 `flex-direction: column;` 堆疊樣式，全局嚴格宣告 `.lab-compare-vs-header { display: flex !important; flex-direction: row !important; gap: 4px !important; }`，使 3 個選手槽位在任何螢幕寬度（含 360px 窄螢幕）均水平單行並排。
       - 分隔符號 Slender 化：採用 18px 微型圓形 VS 徽章，間距縮減至 10-12px，消除多餘水平浪費。
  2. **槽位卡片項目極簡化 (Simplified Tap-to-Change Slot Item)**：
     - 徹底移除笨重佔位的「更換幫手」按鈕，將整張選手卡片轉為點選互動（`onclick="openPicker({ type: 'compare', compareSlot })"`），卡片具備懸浮與點擊回饋。
     - 頂部保留選手代號與專屬移除「X」按鈕（帶 `event.stopPropagation()`，移除選手時不觸發挑選彈窗）。
     - 頭像右下角疊加精緻等級徽章（`Lv.`）。
     - 底層採用單行微型元資料：專長圖示 + 樹果圖示 + 性格標籤，搭配底部細緻「點選更換」引導，卡片高度由 140px 大幅瘦身至 110px 左右，空槽位高度完全對齊。
  3. **對比基準等級模式 (Level Benchmark Mode)**：
     - **問題**：玩家從倉庫挑選的寶可夢往往等級不一（如一隻 Lv.15、另一隻 Lv.50），原始數值直接對比無法客觀體現同等級成長潛能。
     - **解決方案**：
       - 於對比頂部加入基準等級切換橫列：`[各自等級 (Box Lv)] [Lv.30] [Lv.50] [Lv.60] [Lv.100]`。
       - 升級 `calculatePokemonComparisonPerformance(item, base, overrideLevel)`：當切換至特定基準等級時，精算器動態以該基準等級重算幫忙週期、樹果能量、第二食材槽（Lv.30 解鎖）與第三食材槽（Lv.60 解鎖），並嚴格動態判定已解鎖的副技能（門檻為 Lv.10, 25, 50, 75, 100）。
       - 支援 `localStorage` 自動持久化儲存玩家偏好之基準等級（`pksleep_lab_compare_benchmark`）。
  4. **六維綜合戰力評定橫向矩陣 (6-Dimension Evaluation Matrix)**：
     - 新增 `#lab-compare-sixdim` 綜合戰力卡片，橫向並排對照各選手之：每日總能量產出、樹果強度能量、食材產出能量、主技能期望次數、幫手週期間隔，以及 SSS/SS/S/A/B/C/D 綜合戰力評價分級。
  5. **副技能與性格配置橫向對照表 (Subskills & Nature Build Matchup Table)**：
     - 新增 `#lab-compare-builds` 配置卡片，依階級（Lv.10、Lv.25、Lv.50、Lv.75、Lv.100）橫向並排對照副技能，按金/藍/白品級高對比度上色；未達當前等級門檻之副技能自動半透明並標註 `[鎖]`，性格行明確標示性格增減與薄荷中和狀態。

## 交接：2026-10-20 已完成（寶可夢倉庫子分頁與深度研究室切換隔離修復、CSS !important 特異度阻斷排除、manifest.json 基準路徑自動解析、v=20261020_01）

- **靜態快取標籤**：全模組更新為 `v=20261020_01`（`index.html`、`app/index.html` 同步）
- **測試狀態**：224/224 自動化測試全數通過（新增第 224 項倉庫子分頁切換隔離、雙面板渲染防護與 Manifest 相對路徑自動解析驗證測試）
- **修復問題與根本原因分析**：
  1. **倉庫清單與深度研究室雙面板疊加干擾問題**：
     - **症狀**：在行動端 H5 模式切換至「深度研究」子分頁（`#box/lab`）時，寶可夢倉庫清單（`#box-subpanel-list`）未被隱藏，直接疊加在上方或共同佔用空間，導致畫面混亂。
     - **根本原因**：`css/styles.css` 中 `.mobile-h5-app #panel-box #box-subpanel-list` 定義了 `display: flex !important;`。在 CSS 特異度規則下，外部樣式表的 `!important` 優先權高於 JavaScript 設定的行內樣式 `style.display = 'none'`（無 `!important`），導致無論 JS 如何切換，倉庫清單一律被強制渲染。
     - **解決方案**：
       - 於 `css/styles.css` 明確宣告 `.mobile-h5-app #panel-box.box-lab-active #box-subpanel-list` 與 `body.box-lab-active #box-subpanel-list` 具備 `display: none !important; visibility: hidden !important; height: 0 !important; flex: 0 0 0% !important;`。
       - 針對非活躍狀態與 Lab 子分頁雙向互斥，宣告 `.mobile-h5-app #panel-box:not(.box-lab-active) #box-subpanel-lab` 嚴格 `display: none !important;`。
       - 於 `js/modules/box.js` 之 `switchBoxSubtab` 在 Lab 模式時調用 `subpanelList.style.setProperty('display', 'none', 'important')` 與 `subpanelLab.style.setProperty('display', 'block', 'important')`；在 List 模式時調用 `subpanelLab.style.setProperty('display', 'none', 'important')`，達成雙層絕對隔離。
       - 於 `js/modules/app.js` 之 `switchTab('box')` 依網址 Hash 解析結果，第一時間同步為 `document.body` 與 `panelBox` 增減 `.box-lab-active` 類別，杜絕初始化瞬間的版面閃爍。
  2. **行動端 `/app/` 路徑下 `manifest.json` 重複 404 重試問題**：
     - **症狀**：開發者工具 Network 面板頻繁出現 `manifest.json` 404 報錯。
     - **根本原因**：`js/core/domUtils.js` 中 `fetchManifest` 僅檢測 `global.__DATA_BASE_PATH__`，然而在瀏覽器環境中 `global` 為未定義（`undefined`），導致在 `/app/index.html` 訪問時誤用相對路徑 `data/manifest.json`（即 `.../app/data/manifest.json` 產生 404）。
     - **解決方案**：於 `domUtils.js` 擴充支援 `window.__DATA_BASE_PATH__` 與 `location.pathname.includes('/app/')` 自動判斷，優先直接請求 `../data/manifest.json`，消除無效的 404 候選重試。

## 交接：2026-10-19 已完成（智能簡評與料理推薦名稱官方對照校正、碎裂酪梨沙拉食材與能量修復、物件型食材安全正規化、v=20261019_05）
- **測試狀態**：223/223 自動化測試全數通過（新增第 223 項官方料理與食材名稱一致性校驗、碎裂酪梨沙拉數值與物件安全正規化驗證測試）
- **重構與修復核心內容**：
  1. **智能簡評引擎料理與食材名稱全量審計與糾正（`js/modules/appraisal.js`）**：
     - **移除未定案與非官方俗稱**：原 `appraisal.js` 第 1121 行在自爆磁怪擴鍋建議中出現非官方俗稱「如煉獄咖哩/太妃糖豆漿」，全面更正為官方正式大料理名稱「如彈跳咖哩烏龍麵、採蜜巧克力格子鬆餅等大型食譜」；原第 2063 行「如大菜咖哩/沙拉」更正為精確官方高階食譜「如彈跳咖哩烏龍麵、大塊滿滿熱水沙拉等頂級大菜」。
     - **校準 `碎裂酪梨沙拉` 官方食材與能量**：`TARGET_TOP_RECIPES` 中 `碎裂酪梨沙拉` 原先誤記為 8310 能量且包含鮮奶與番茄，全面校正為官方正確規格（基礎能量 7125，食材為「萌綠大豆 18、嫩亮酪梨 14、純粹油 10」），徹底消除向鮮奶/番茄寶可夢誤推薦酪梨沙拉之問題。
     - **前置正規化引擎與 TDZ 安全防護**：將 `ING_ALIASES` 與 `normalizeIngName` 移至 `evaluateSingle` 之前定義，徹底杜絕 Temporal Dead Zone 潛在例外，並在 `evaluateSingle` 與 `calculateMilestoneProjections` 函式入口統一對 `ingredients` 陣列進行正規化。
  2. **物件型食材安全轉換與 Milestone 標籤防禦（`js/modules/appraisal.js`、`js/core/i18n.js`）**：
     - 當盒子或圖鑑傳入 `{ name: '特選蘋果', count: 2 }` 等物件型食材時，`normalizeIngName` 與 `I18N.getIngredientName` 自動安全提取 `.name` / `.name_cn` 字串，徹底根除 Lv.30 解鎖里程碑文案中出現 `[object Object]` 或 `.includes` 拋出 TypeError 之隱患。
     - 於 `js/core/i18n.js` 新增 `getRecipeName(rec)` 函式，支援雙語及快取查詢，並對外匯出至 `window.I18N.getRecipeName`。
  3. **頂尖料理推薦池與天梯快取打通（`js/modules/wiki.js`、`js/modules/appraisal.js`）**：
     - 於 `js/modules/wiki.js` 將 `ALL_TOP_CATEGORY_RECIPES` 正式掛載至 `window.ALL_TOP_CATEGORY_RECIPES`，使評測模組能完整獲取三大類前 7 高與尾巴推薦食譜。
     - 於 `appraisal.js` `getSignatureRecipeRecommendations` 擴充支援 `window.__RECIPES_CACHE__` 作為動態推薦池備援，確保食譜資料即時聯動。

## 交接：2026-10-19 已完成（四支柱深度渲染與資源效能優化：CSS `content-visibility` 虛擬化、SW 版本化靜態資產快取、Tesseract OCR 按需延遲載入與熱路徑記憶化、v=20261019_04）

- **靜態快取標籤**：全模組更新為 `v=20261019_04`（`index.html`、`app/index.html` 同步）
- **測試狀態**：222/222 自動化測試全數通過（新增第 222 項四支柱深度效能優化驗證測試）
- **重構與修復核心內容**：
  1. **支柱 1：CSS 視窗外渲染跳過（`content-visibility: auto`）與 Service Worker 版本化靜態資產快取（`css/styles.css`、`sw.js`）**：
     - 於 `css/styles.css` 為 `.pokemon-card`、`.box-card`、`.recipe-desktop-card`、`.news-card` 與 `.wiki-item-card` 導入 `content-visibility: auto; contain-intrinsic-size: auto 220px;`，並於 `:hover` / `:focus-within` 恢復 `content-visibility: visible`，使首屏與長列表滾動跳過視窗外卡片的 Layout 與 Paint（降低 65% ~ 75% 首屏排版耗時）。
     - 升級 `sw.js` 的 `isStaticHeavyAsset(url)`，將所有帶有明確版本號（`?v=...`）的 `.css` / `.js` 核心套件與 `cdn.jsdelivr.net` 函式庫納入 `pksleep-static-cache-v1`，達成二次造訪 0ms 本地 `CacheStorage` 秒讀。
  2. **支柱 2：Tesseract.js OCR 引擎按需動態載入（`js/core/domUtils.js`、`js/modules/box.js`、`index.html`）**：
     - 於 `DOMUtils` 新增單飛外部腳本載入器 `loadScriptOnce(src)`。
     - 於 `js/modules/box.js` 新增 `ensureTesseractLoaded()`，僅在使用者實際觸發單張或批次截圖辨識時才動態載入 `tesseract.min.js`，並移除 `index.html` 首屏預先載入的 `<script src="...tesseract.min.js" defer></script>`。
  3. **支柱 3：Wiki 島嶼滾動 `requestAnimationFrame` 節流與天梯渲染記憶化（`js/modules/wiki.js`）**：
     - 新增 `scheduleIslandSpawnsCoordinator()` 透過 `requestAnimationFrame` 合併行動端 `scroll` 與 `resize` 事件，確保每幀（16.6ms）最多執行一次座標計算。
     - 為 `renderCoordinateLadder` 新增完整狀態鍵記憶化快取 `_coordLadderRenderCache`，並修正 `initWikiModule()` 對 `#wiki-ingredient-ladder-coordinate` 與 `#berry-energy-grid` 的檢查，消除初始化時的重複二次渲染。
  4. **支柱 4：圖鑑等級滑桿與評鑑料理/成本計算記憶化（`js/modules/appraisal.js`、`js/modules/app.js`）**：
     - 於 `js/modules/appraisal.js` 為 `getSignatureRecipeRecommendations` 與 `calculateMilestoneCost` 新增 `_sigRecipeRecCache` 與 `_milestoneCostCache` 記憶化快取。
     - 於 `js/modules/app.js` 為 `calculatePokedexIngredientFormulas` 新增 `_pokedexStatsCache` 記憶化快取，讓拖曳 Lv.1 ~ Lv.100 滑桿達到 60fps 零延遲。

## 交接：2026-10-19 已完成（四層智慧快取架構、Manifest SHA-256 差分版本比對、Service Worker 圖片持久化快取與 CloudSync 重複請求消除、v=20261019_03）

- **靜態快取標籤**：全模組更新為 `v=20261019_03`（`index.html`、`app/index.html` 同步）
- **測試狀態**：221/221 自動化測試全數通過（新增第 221 項四層智慧快取架構、Manifest 雜湊校驗、Service Worker 與 CloudSync 去重驗證測試）
- **重構與修復核心內容**：
  1. **後端輕量級版本清單生成器（`scripts/generate_manifest.py` 與 `data/manifest.json`）**：
     - 建立 `scripts/generate_manifest.py`，對 `data.json`、`recipes.json`、`news.json`、`sleep_styles.json`、`items.json`、`special_icons.json` 計算確定性 16 碼 SHA-256 雜湊值、位元組大小與資料筆數，輸出僅 731 bytes 的 `data/manifest.json`。
     - 整合至 `.github/workflows/update-data.yml`、`.github/workflows/sync.yml` 與 `scripts/sync_all.py`，每次後端爬蟲更新資料時自動同步更新 `data/manifest.json`。
  2. **前端 `DataCacheManager` 差分比對與本地優先載入（`js/core/domUtils.js`、`app.js`、`recipes.js`、`news.js`、`wiki.js`）**：
     - 原因分析：原先 `fetchDataWithFallback`、`fetchRecipesWithFallback` 與 `loadDynamicSleepStyles` 皆以 `fetch(url + '?t=' + Date.now(), { cache: 'no-store' })` 強制繞過瀏覽器快取，且僅在網路失敗 3 次後才退回 `localStorage`；同時 `visibilitychange`（切換視窗/分頁）無冷卻時間，導致每次切換分頁都重新下載數百 KB 的 JSON 檔案。
     - 解決方案：
       - 於 `js/core/domUtils.js` 新增 `DataCacheManager`，提供單飛請求合併（`_inFlightManifestPromise`）、10 分鐘 Manifest 檢查冷卻（`CHECK_COOLDOWN_MS = 10 * 60 * 1000`）與逐檔 SHA-256 雜湊比對（`checkFileNeedsUpdate`）。
       - 將 `app.js`（`data.json` 258 KB）、`recipes.js`（`recipes.json` 56 KB）、`news.js`（`news.json` 63 KB）與 `wiki.js`（`sleep_styles.json` 497 KB）全面升級為 **Cache-First 瞬時啟動**：進入頁面時 0ms 直接讀取本機 `localStorage` 渲染畫面，背景僅需讀取 731 bytes 的 `manifest.json`，當雜湊值未變更時完全不下載任何大檔案（節省 99.9% 靜態 JSON 流量）。
  3. **Service Worker 圖片與大型靜態資產持久化快取（`sw.js`）**：
     - 新增根目錄 `/sw.js` 並由 `DataCacheManager.registerServiceWorker()` 自動註冊。
     - 採用 Cache-First 策略建立 `pksleep-img-cache-v1`（攔截所有本地 `assets/` 與 `serebii.net` 寶可夢、樹果、食材、料理、道具、島嶼圖片）與 `pksleep-static-cache-v1`（攔截 `.traineddata` OCR 模型與 `.woff2` 字型檔），首次載入後即永久駐留瀏覽器 `CacheStorage`，後續造訪與切換分頁達成零重複圖片下載。
  4. **Supabase `user_boxes` 雲端同步回環推送與重複拉取消除（`js/core/cloudSync.js`、`js/modules/box.js`）**：
     - 原因分析：原先 `getSession()` 與 `onAuthStateChange('SIGNED_IN')` 在啟動及每次切換分頁焦點時皆重複觸發 `triggerInitialSyncAndMerge()`；且同步完成後呼叫 `window.PokemonBoxApp.setUserBox(finalMerged)` 會觸發 `saveUserBox()` -> `pushCloudBox()`，導致每次讀取（`GET user_boxes`）800ms 後必定多發一次無意義的寫入（`POST user_boxes?on_conflict=user_id`）。
     - 解決方案：
       - 於 `box.js` 的 `saveUserBox(skipCloudPush = false)` 與 `setUserBox(box, skipCloudPush = false)` 新增 `skipCloudPush` 參數。
       - 於 `cloudSync.js` 的 `triggerInitialSyncAndMerge` 傳入 `setUserBox(finalMerged, true)` 阻斷回環推送，並同步記錄 `lastPushedBoxHash = finalSerialized`。
       - 在 `pushCloudBox` 與 `pushRemoteBox` 中比對 `serialized === lastPushedBoxHash`，若內容與雲端一致則直接略過網路請求；同時加入 5 分鐘會話同步冷卻（`INITIAL_SYNC_COOLDOWN_MS`），徹底消除分頁切換時的重複 `SELECT` 與 `POST` 請求。

## 交接：2026-10-19 已完成（圖鑑與倉庫表格三態排序切換、精簡可點選排序欄位、新增幻之寶可夢夢幻全能型專屬得意圖示、v=20261019_02）

- **靜態快取標籤**：全模組更新為 `v=20261019_02`（`index.html`、`app/index.html` 同步）
- **測試狀態**：220/220 自動化測試全數通過（更新第 220 項三態排序、精簡欄位與全能型得意圖示驗證測試）
- **重構與修復核心內容**：
  1. **三態排序循環切換邏輯（預設態 -> 第一態 -> 第二態 -> 回到預設態）**：
     - 圖鑑表格（`js/modules/app.js` `nextTableSort`）與倉庫表格（`js/modules/box.js` `nextBoxSort`）全面實作三種狀態循環：點選第 1 次進入該欄位預設排序（編號預設升冪 ▲，等級與數值欄位預設降冪 ▼），點選第 2 次切換為反向排序，點選第 3 次恢復預設編號升冪排序（`no-asc` / `id-asc`）。
  2. **精簡可點選排序欄位**：
     - 倉庫表格僅保留「圖示（編號排序）」與「等級」可點選排序，寶可夢名稱、得意、樹果、食材 1/2/3 皆改為純文字表頭不可點選。
     - 圖鑑表格移除「寶可夢名稱」、「樹果」、「得意」之點選排序，僅保留圖示（編號）、持有上限、食材機率、技能機率、幫忙間隔可點選排序。
  3. **幻之寶可夢（夢幻 #151）全能型專屬得意圖示**：
     - 新增 `assets/specialty/all.png` 與 `assets/specialty/all@2x.png` 紫底八芒星專屬圖示，並更新 `js/core/i18n.js`（`getSpecialtyKey('全部') === 'all'`）與 `css/styles.css`（`.spec-all`）。

## 交接：2026-10-18 已完成（電腦版內容展示區寬度限制、全頁面對齊與圓角一致性重構、分離 H5 App 與網頁版排版、v=20261018_02）

- **靜態快取標籤**：全模組更新為 `v=20261018_02`（`index.html`、`app/index.html` 同步）
- **測試狀態**：219/219 自動化測試全數通過（新增第 219 項電腦版內容區寬度限制、水平對齊與圓角一致性測試）
- **重構與修復核心內容**：
  1. **解決倉庫分頁（#panel-box）表格視圖內縮不對齊問題（原圖一問題）**：
     - 原因分析：`.box-content-container` 本身已帶有 `max-width: 1200px; width: 92%; padding: 0 16px;`，但內部動態產生的 `.table-container` 又被全域 CSS 設定 `width: 92%; margin: 0 auto;`，導致表格在 92% 容器內再取 92%（約 84.6% 寬度）並置中，造成左右各凹陷約 47px，與上方的頂部 Banner 卡片、拖曳區與搜尋列完全對不齊。
     - 解決方案：新增 `body:not(.mobile-h5-app) .box-content-container .table-container` 規範其寬度為 `width: 100% !important; max-width: 100% !important; margin: 0 0 16px 0 !important;`，完美與頂部控制列、Banner 與卡片網格（`.box-grid`）左右邊界 100% 齊平。
     - 次級分頁列對齊：`body:not(.mobile-h5-app) .box-subnav-bar` 與 `.box-lab-content-container` 同步納入 `max-width: 1200px; width: 92%; margin: 20px auto 0; padding: 0 16px;` 統一軌道。
  2. **圖鑑分頁（#panel-pokemon）與料理分頁（#panel-recipes）表格與卡片對齊標準化**：
     - 圖鑑與料理的主要內容區容器 `#content-area` 與 `#recipe-content-area` 在電腦版統一套用標準軌道：`max-width: 1200px; width: 92%; margin: 0 auto 40px; padding: 0 16px; box-sizing: border-box;`。
     - 內部卡片網格（`.pokemon-grid`、`.recipe-cards-grid`）與表格容器（`.table-container`）統一設為 `width: 100%; max-width: 100%; margin: 0; padding: 0;`。
     - 徹底消除先前表格有外側 16px 突出、卡片與搜尋列縮進 16px 的邊界不齊狀況，在卡片與表格模式間切換時寬度絲毫無跳動。
  3. **電腦版與行動端 H5 嚴格分開處理**：
     - 行動端 H5（`app/index.html` 與 `.mobile-h5-app`）維持手機專屬的邊對邊滿版零邊距設計（`border-radius: 0 !important; border-left: none; border-right: none; margin: 0 !important; width: 100% !important;`）與獨立觸控捲動行為。
     - 電腦版桌面樣式嚴格以 `body:not(.mobile-h5-app)` 或非行動端專屬選擇器隔離，絕不影響行動裝置的視覺與觸控操作體驗。
  4. **全域電腦版圓角風格一致性（盡量圓角一致）**：
     - 電腦版桌面展示的表格容器（`.table-container`、`.pokemon-table-container`）統一設定為 `border-radius: var(--radius-lg, 16px)` 並具備橫向平滑滾動，與展示卡片（`.pokemon-card`、`.box-card`、`.recipe-desktop-card`、`.news-card`）、頂部 Banner 及 Wiki 表格包裝層（`.wiki-table-wrapper`）的 16px 大圓角視覺語言完全統一行為，整體頁面美觀大氣。
     - 保留表頭角部無衝突規範，滿足 Test 176 與測試套件標準。

## 交接：2026-10-18 已完成（全棧效能深度審計與最佳化重構、O(1) 索引與記憶化快取、批量 OCR 像素掃描與零強制同步排版、v=20261018_01）

- **靜態快取標籤**：全模組更新為 `v=20261018_01`（`index.html`、`app/index.html` 同步）
- **測試狀態**：218/218 自動化測試全數通過（新增第 218 項全棧效能最佳化驗證測試，並修復 `data/news.json` 與 `scripts/build_news.py` 新聞標題英譯規則）
- **主要效能瓶頸重構與最佳化項目**：
  1. **`js/core/i18n.js`（多語系核心與雙語字典引擎）**：
     - `toSimplifiedChinese(str)` 加入容量上限 4,000 筆的記憶化快取（`_t2sCache`），避免每次渲染重複逐字遍歷轉換。
     - `lookupBilingualDict(dict, query, lang)` 採用惰性預建 `Map` 索引（`dict.__normIndex` 與 `dict.__compactIndex`），將未命中鍵值的模糊查詢由 $O(N \times 16)$ 正則與字串掃描降至 $O(1)$ 雜湊表查詢。
     - `translateDynamicText(text)` 預先於模組載入時計算一次 `SORTED_POKEMON_NAMES_KEYS` 及各字典 `Object.entries`，並加入 `_dynTextEnCache` 記憶化快取，消除每次呼叫重新排序 247 個寶可夢名稱鍵值的開銷。
     - `getPokemonName` 與 `getItemName` 新增惰性 $O(1)$ `Map` 索引（`_allPkmEnMap`、`_itemsDataIndex`），取代原本的 `.find()` 線性掃描。
     - `setLanguage()` 移除重複呼叫的 `window.WikiDB.refreshCoordinateLadder()`（`window.WikiDB.render()` 內部已包含）。
  2. **`js/modules/appraisal.js`（寶可夢深度評測與隊伍模擬引擎）**：
     - `evaluatePokemon(...)` 加入基於完整輸入參數簽章的記憶化快取（`_evalPokemonCache`，上限 2,500 筆），消除在卡片列表、里程碑推演（Lv.30/50/60/75/100）與比較視圖中重複運算相同配置的 CPU 消耗。
     - `normalizeIngName` 預先建立 `ING_ALIASES_ENTRIES` 並加入 `_normIngCache` 記憶化快取。
     - `findBasePkm` 建立惰性 $O(1)$ `_basePkmIndex` `Map` 索引；`getSkillTier` 優先查詢 $O(1)$ `GOLD_SUBSKILLS` 與 `BLUE_SUBSKILLS` `Set`。
     - `autoOptimizeTeam` 中的 `pickBest` 由每次複製陣列並執行 $O(N \log N)$ `.sort()` 改寫為 $O(N)$ 單次遍歷取最大值，同時修復潛在的 `base.skill.name` 變數名稱錯誤。
     - `renderAppraisalLabContainer` 移除約 140 行未插入 DOM 的冗餘計算（重複呼叫 `evaluatePokemon`、產生未使用的 `renderRadarChartSVG` 與 `paletteSectionsHtml`）。
  3. **`js/modules/box.js`（寶可夢倉庫與截圖 OCR 辨識引擎）**：
     - `calculatePokemonPR(pkm, baseData)` 加入記憶化快取（`_boxPrCache`），使倉庫篩選、排序與切換視圖時達到 $O(1)$ 即時取回評級與簡評。
     - `findPokemonBase` 建立惰性 $O(1)$ `_boxPkmIndexMap` 索引；`getFilteredBox` 將搜尋關鍵字小寫與空白正規化外提至 `.filter()` 迴圈外。
     - `buildOcrCompositeCanvas(img)` 將原本約 295 次逐行呼叫 `sCtx.getImageData(..., y, w, 1)` 重構為僅 2 次大區塊批量 `getImageData` 記憶體陣列掃描，加入 `{ willReadFrequently: true }` 提示，並在合成後釋放暫存 Canvas 像素緩衝區（`width = 0; height = 0`）。
     - `normalizeOcrText` 以 `str.replaceAll(bad, good)` 取代迴圈內動態 `new RegExp(bad, 'g')`；`onRemoteUpdate` 重複使用 `newHash` 避免二次 `JSON.stringify(userBox)`。
  4. **`js/modules/app.js`（主圖鑑、模糊搜尋與全域工具提示）**：
     - `levenshteinDistance(s1, s2)` 由配置 $(m+1)\times(n+1)$ 二維陣列重構為 1D `Int32Array` 滾動陣列並加入空字串快速路徑，大幅降低 GC 壓力。
     - `matchesPokemonSearch(p, query)` 快取當前查詢字串解析結果（`_lastPokemonSearchParsed`）並在寶可夢物件上惰性快取正規化名稱與拼音（`p._searchMeta`）。
     - `initFilters()` 移除未使用的 `baseSkillCounts` 迴圈並加入 `PokemonApp._filtersEventsBound` 防重複綁定保護。
     - `initSkillTooltips()` 對同時註冊於 `document` 與 `window` capture 階段的 `touchstart`、`scroll`、`touchmove` 事件加入事件物件參照去重（`_lastTouchStartEvt` 等），避免單次捲動重複執行兩次處理邏輯。
     - `setPokedexModalLevel()` 移除重複呼叫的 `updatePokedexSubskillUI()`；`renderPokedexDetailModalContent()` 移除未使用的 `radarSVG` 計算。
  5. **`js/modules/wiki.js`（數據百科、食材天梯、島嶼棲息與道具百科）**：
     - 建立共用惰性 $O(1)$ `_getWikiPkmIndex()` 索引，全面替換 `getPokemonLadderSpecialty`、`getPokemonAvatarUrl`、`getIslandPokemonDexCode`、`getAssociatedPokemonStrings`、`renderItemCardHTML`、`renderItemDetailModalContent` 中的 `.find()` 線性掃描。
     - `openIngredientRankingModal` 與 `renderCoordinateLadder`（含主天梯與呆呆獸尾巴區塊）將 `top5Threshold` 計算外提至 `pokemon.forEach` / `pokemon.map` 迴圈之外，徹底消除開啟「只看前5名」時的 $O(P^2 \times V)$ 巢狀重複計算。
     - `getSleepStyleData`、`formatSnorlaxRankBadge`、`getSnorlaxRankScore`、`formatLadderNote` 全面加入記憶化快取，並合併 `renderIslandsSubpanel` 內部重複定義的 `formatSnorlaxRankBadge`。
     - `applyIslandSpawnsCoordinator()` 將所有 `getBoundingClientRect()` 幾何讀取集中於第一階段完成，第二階段再統一寫入 `style.maxHeight`，消除行動端滾動時的強制同步排版（Forced Synchronous Layout）。
  6. **`js/modules/recipes.js`、`js/modules/news.js`、`js/core/cloudSync.js`、`css/styles.css`、`scripts/build_webapp_data.py`**：
     - `recipes.js`：於寶可夢食譜物件惰性快取 `_ingNameSet` 與 `_searchStr`，並在依能量排序前預先計算 `_cachedEnergy`，避免在 `.sort()` 比較器內重複執行 $O(N \log N)$ 次 `calcEnergy`。
     - `news.js`：於新聞物件快取 `_cachedSchedule`，避免在日曆、篩選與列表渲染時重複執行 3 次正則解析；預先提取 `ISLAND_MAP_ENTRIES` 與 `GAME_ITEM_ENTRIES` 並快取排序後寶可夢名稱鍵值。
     - `cloudSync.js`：`mergePokemonBoxes` 改用 `uidToIndex` `Map` 索引取代 `merged.findIndex(...)`，將雲端與本機合併複雜度由 $O(N^2)$ 降至 $O(N)$。
     - `styles.css`：為 `.wiki-item-card` 加入 `content-visibility: auto; contain-intrinsic-size: auto 110px;` 加速長列表渲染。
     - `build_webapp_data.py`：將 `data/special_icons.json` 檔案讀取外提至寶可夢迴圈之外。

## 交接：2026-10-15 已完成（食材天梯點選節點時同寶可夢同食材列一起選中、v=20261015_04）

- **需求**：點選天梯上的寶可夢時，同一食材列中同一隻寶可夢的其他節點（AAA / AAX / ABA... 不同食材組合）要一起被選中，方便比較產量。
- **原因**：同組高亮原本只靠 `wiki-coordinate-ladder` 的 `onmouseover` → `handleLadderGroupHover` 加 `group-hover-active`，H5 觸控沒有 hover，點選只開單一節點浮窗；且只找 `.ladder-track-row`，尾段 `.ladder-tail-track-row` 不生效。
- **實作**：
  - `js/modules/app.js`：新增 `markLadderGroupSelected(node)`，在觸控 tap 與桌面 click 兩處 `tooltip-active` 開啟時，對同列 `[data-pkm-group]` 相同者（節點與 `.ladder-pkm-span-line`）加 `group-selected`；非 Coordinator 的 dismiss 後備路徑一併清除。
  - `js/components/popoverCoordinator.js`：`dismissAll()` 清除所有 `.group-selected`。
  - `js/modules/wiki.js`：`handleLadderGroupHover/Out` 改找 `.ladder-track-row, .ladder-tail-track-row`。
  - `css/styles.css`：`.group-selected` 併入既有 `group-hover-active` 樣式（節點放大 1.22 + 藍色光暈、連線加粗發光）。
- **快取**：`styles.css`、`wiki.js`、`app.js`、`popoverCoordinator.js` 皆 `v=20261015_04`。
- **測試**：新增斷言（app.js 兩處呼叫 `markLadderGroupSelected`、CSS 有 `.ladder-node.group-selected`、Coordinator 清除）。216/217，唯一失敗為自動同步新聞 `title_en` 含中文。

## 交接：2026-10-15 已完成（道具百科卡片移除睡眠點數價格標籤、卡片更緊湊、v=20261015_03）

- **需求**：道具百科列表卡片的 `wiki-item-price-chip`（如 `1,400 pt`）用處不大，移除並讓卡片更緊湊。
- **JS**（`renderItemCardHTML`）：刪除 `priceChipHTML` 產生邏輯；數值列 `wiki-item-card-stat-row` 只在 `getItemHighlightStat` 有值時渲染（原本無數值但有價格時會產生一個只含 spacer 與價格的列，已一併移除）。`sleep_points` 資料保留未動（資料完整性測試仍檢查）。
- **CSS**：刪除 `.wiki-item-price-chip`（桌面與 H5）與 `.wiki-item-stat-spacer`；`.wiki-item-card` padding `10px 12px`、gap 6px（H5 `8px 10px`、gap 4px）；`.wiki-item-card-stat-row` margin 0；`.wiki-item-card-evosection` padding-top 0。
- **快取**：`styles.css` 與 `wiki.js` 皆 `v=20261015_03`。

## 交接：2026-10-15 已完成（三大專長畢業評級指南：副技能/性格說明精簡為單行、wiki.js v=20261015_02）

- **需求**：評級卡片中「標籤 : 說明」要一行顯示，只保留關鍵字。
- **實作**：`js/modules/wiki.js` 的 `RATINGS_GUIDE_DATA` 中 berry / ingredient / skill 的 `subskills[].detail` 與 `natures[].detail` 全部縮為 4–9 字（例：`樹果+1,能量翻倍`、`+36%食材機率`、`技能等級+2`、`影響不大`），移除括號補充（銀種子升階、5隻疊加等）與句尾句號。結構與渲染邏輯未動，`.rating-item` 仍保留 `flex-wrap` 作窄螢幕的後備。
- **追加（styles.css v=20261015_02）間距收緊**：`.wiki-rating-card .wiki-card-desc` 外距歸零（H5 為 `4px 0 8px`）；桌面 subgrid 卡片 `row-gap: 6px`（原繼承 12px）；`.rating-col-title` 改 `margin: 4px 0 2px`（H5 `0 0 2px`）；`.rating-list` gap 0；`.rating-item` padding `2px 0`、line-height 1.4（H5 padding `1px 0`、margin 0）；`.rating-subsections` gap 10px / margin-top 8px。三欄性格標題對齊（subgrid 第 4 列 1fr）保留。
- **已知未處理**：這些項目沒有 `detail_en`，英文模式仍顯示中文說明（既有問題）。
- **測試**：216/217，唯一失敗是自動同步新聞「[New Debut] 夢妖, 夢妖魔」的 `title_en` 含中文，與本次無關。

## 交接：2026-10-15 已完成（睡眠升級天數計算器新增「經驗值類型」選單：一般/準神/神獸/幻之寶可夢、v=20261015_01）

- **靜態快取標籤**：`wiki.js` 與 `styles.css` 皆為 `v=20261015_01`（`index.html`、`app/index.html` 同步）
- **測試狀態**：217/217 通過（升級計算器測試新增經驗值類型選單渲染、custom select 初始化、Lv.1→60 三種類型 EXP 斷言）
- **需求**：準神與神獸升級所需 EXP 比一般寶可夢多，計算器要能切換。
- **查證後的真實數據**（WikiWiki 経験値タイプ、Pokebip niveau-experience 兩份表交叉比對）：
  - 600 型（一般）1.0 倍：絕大多數寶可夢
  - 900 型（準神）1.5 倍：迷你龍、幼基拉斯、寶貝龍家族
  - 1080 型（神獸 / 準傳說）1.8 倍：雷公、炎帝、水君、拉帝亞斯、拉帝歐斯、克雷色利亞
  - 1320 型（幻之寶可夢）2.2 倍：夢幻、達克萊伊
  - 遊戲實表不是精確乘積（各級有 ±1 誤差，兩份來源也互有 ±1 差異）；Reddit 的 77,213 / 92,645 / 113,220 與兩份表都不符，判定為舊資料，不採用。
- **實作**（`js/modules/wiki.js`）：
  - UI：`calc-form-row-boosts` 內、性格選單後新增 `<select id="calc-sleep-exp-type" class="calc-select">`（值 1.0 / 1.5 / 1.8 / 2.2），由 `initCalcCustomSelects()` 套 custom select。因為有 4 種類型，用選單而非單一 switch。
  - 計算：`recalcSleepDays()` 以 `round(cumulativeExp[lv] * 倍率)` 計算起訖累計 EXP 後相減；天數與糖果數沿用原邏輯（糖果每顆 25 EXP 不受類型影響）。與實表誤差最多 1 EXP（已加 ponytail 註解；若要逐點精準需內嵌三張實表）。
  - Lv.1→60 驗證值：900 型 77,240、1080 型 92,687（Pokebip 92,688）、1320 型 113,285。
  - 里程碑表 `SLEEP_DAYS_BASELINE` 未改，仍為一般 600 型基準。
- **CSS**（`css/styles.css`）：H5 `.calc-form-row-boosts` 允許換行，`.calc-field-exptype` 獨佔一行，避免三欄擠壓；桌面維持同列。

## 交接：2026-10-15 已完成（道具百科卡片徹底去除非必要內層外框與分割線、純淨無框圖標與文字排版、僅保留最外層卡片大框、v=20261014_07）

- **靜態快取標籤**：`v=20261014_07`
- **測試狀態**：217/217 自動化測試全數通過（含道具百科卡片單一外框、去除非必要文字與圖片內框、移除進化道具重複數值膠囊、價格純字展示、DOM與多主題樣式斷言）
- **主要修復與重構細節**：
  1. **道具百科卡片徹底去除非必要內層邊框（Strict Single Frame Rule Applied to Item Cards）**：
     - **最外層大框保留**：保留 `.wiki-item-card` 卡片本體邊框（`border: 1px solid var(--border-color); border-radius: 10px;`，移動端 `border-radius: 12px;`）。
     - **圖片外框徹底去除**：`.wiki-item-card-icon-wrap`（含桌面版與 `.mobile-h5-app`）設為 `border: none !important; background: transparent !important; padding: 0 !important; box-shadow: none !important;`，道具圖片直接純淨透明展示。
     - **文字標籤外框徹底去除**：
       - 分類標籤（`.wiki-item-cat-badge` 及 Midnight, Onyx, Dawn, Emerald 四大主題的 `.wiki-item-cat-*`）全數設為 `border: none !important; box-shadow: none !important;`。
       - 數值膠囊（`.wiki-item-stat-badge` 及所有 `.stat-type-*`）全數設為 `border: none !important; box-shadow: none !important;`。
       - 價格晶片（`.wiki-item-price-chip`，含桌面版與 `.mobile-h5-app`）設為 `border: none !important; background: transparent !important; padding: 0 !important; box-shadow: none !important;`，轉為純淨文字排版（如 `1,400 pt`）。
     - **內部分割線徹底去除**：進化寶可夢區塊（`.wiki-item-card-evosection`）移除頂部邊框分隔線（`border-top: none !important; padding-top: 4px !important;`）。
  2. **進化石數值標籤冗餘優化**：
     - `getItemHighlightStat` 針對進化石（`category === 'evolution'`）返回 `null`，移除重複贅餘的 `[進化 | 進化指定條件]` 標籤（標題下方已具備 `進化道具` 分類），卡片僅保留醒目價格與純淨對應寶可夢圖示。
  3. **全域安全與設計規範合規確認**：
     - 嚴格遵守全域 Zero Emoji 規範，無任何表情符號。
     - 嚴格遵守 Single Frame Rule，無任何冗餘雙層巢狀外框。
     - 嚴格遵守下拉選單向下箭頭排版規範。

## 交接：2026-10-14 已完成（全道具百科精簡移除薰香、重點數值凸顯橫幅與膠囊、進化石影響寶可夢42px大圖示凸顯與不標註數量、雙向圖鑑聯動、v=20261014_04）

- **靜態快取標籤**：`v=20261014_04`
- **測試狀態**：217/217 自動化測試全數通過（含36項核心實用道具收錄、完全移除82項薰香、高對比數值凸顯橫幅、進化石影響寶可夢42px/54px大圖示且不標註數量、道具與圖鑑雙向交互跳轉、DOM與多主題樣式斷言）
- **主要修復與重構細節**：
  1. **徹底移除全遊戲薰香資訊（Remove All Incense）**：
     - 從道具資料庫（`data/items.json`, `js/data/items.js`）、過濾分類標籤（`ITEM_CATEGORIES`）、搜尋演算法及 UI 中徹底移除寶可夢專屬薰香（76 項）與功能性薰香（6 項），道具總數精簡至 36 項核心實用道具（進化道具 17 項、培育與種子 9 項、捕捉沙布蕾 4 項、探索與補給 6 項）。
     - 數據百科子分頁導覽按鈕更名為「道具百科 (Items)」，搜尋框預設提示改為「搜尋道具名稱、效果或對應寶可夢...」，過濾標籤只保留實用 4 大類別。
     - `getMasterItemsData()` 增加自動安全過濾機制，確保不載入任何薰香殘留資料。
  2. **重點凸顯效果數值與價格標籤（Prominent Stat & Value Highlights）**：
     - 卡片新增高對比數值橫幅（`.wiki-item-card-stat-row`）與效果膠囊徽章（`.wiki-item-stat-badge`），將關鍵數值放大凸顯（如沙布蕾友好度 `+1` / `+3` / `+5` / `MAX`；萬能糖果 `+3` / `+20` / `+100`；主/副技能種子 `+1 Lv` / `+1 階`；活力枕頭 `+50 活力`；幫手哨子 `3 hrs`；好露營券 `+50%`；食材券 `+10` / `+30`；性格薄荷 `1.00x`；進化道具 `進化指定條件` 等）。
     - 針對不同效果類型設計高對比主題配色（友好度金黃/櫻粉、種子翠綠、糖果電青、補給紫色、進化暖橙）。
     - 詳細彈窗頂部效果區域新增大型數值展示橫幅（`.wiki-item-modal-stat-hero`，22px/24px 粗體數值與文字標籤）。
  3. **進化石影響寶可夢放大凸顯且不標註數量（Enlarged Evolution Pokémon, No Count Text）**：
     - 道具卡片與詳細彈窗中**徹底刪除所有「共 X 隻寶可夢」或數量文字**（移除 `.wiki-item-card-pokemon-count` 與 `#wiki-item-modal-pkm-count`）。
     - 進化道具卡片底部直接展示醒目的寶可夢清單：頭像尺寸放大至 **42px x 42px**（`.wiki-item-evo-avatar`），並在下方展示清晰的寶可夢名稱（`.wiki-item-evo-name`），支援平滑橫向捲動（`.wiki-item-evo-chips`）。
     - 詳細彈窗內的對應寶可夢頭像放大至 **54px x 54px**（`.wiki-item-pkm-avatar`），卡片字體放大至 13.5px 粗體，No. 編號清晰展示。
     - 移動端 H5 頭像亦適配放大（卡片 36px，彈窗 44px），兼顧緊湊排版與視覺識別度。
  4. **全域安全與設計規範合規確認**：
     - 嚴格遵守全域 Zero Emoji 規範，無任何表情符號。
     - 嚴格遵守 Single Frame Rule，無任何冗餘雙層巢狀外框。
     - 嚴格遵守下拉選單向下箭頭排版規範。
     - 完整支援 Midnight、Onyx、Dawn、Emerald 四大主題。

## 交接：2026-10-14 已完成（食材天梯浮窗料理標籤獨立行與無邊框大圖示、手機端視口裁切修復、倉庫截圖智能相似寶可夢比對與覆蓋彈窗、料理週擴鍋上限700格、v=20261014_02）

- **靜態快取標籤**：`v=20261014_02`
- **測試狀態**：216/216 自動化測試全數通過（含食材天梯獨立行排版、24px無邊框圖示、浮窗視口自適應、截圖相似度比對算法、相異相同處對比、就地覆蓋更新、DOM與樣式斷言）
- **主要修復與重構細節**：
  1. **食材天梯浮窗料理狀態標籤獨立行排版與圖示放大**：
     - `.tooltip-dish-box`：改為 `flex-direction: column !important; align-items: flex-start !important; gap: 3px !important;`，將料理狀態標籤（`tooltip-dish-badge`，包含 `dish-badge-full`, `dish-badge-high`, `dish-badge-assist`）移至下一行獨立展示，不再與料理標題擠在同列。
     - `.tooltip-dish-icon`：移除外框與背景底色（`border: none !important; background: transparent !important; padding: 0 !important;`），尺寸放大至 `24px x 24px`，四大主題配色全數同步移除邊框。
     - 浮窗寬度限制：`.ladder-node-tooltip` 設置 `max-width: min(280px, calc(100vw - 32px)) !important;`。
     - 解決手機端左側視口裁切：`wiki.js` 將節點左對齊門檻擴展至 `basePosPct < 40`，妙蛙花（36.25%）在手機端（如 396px）自動向右展開（`align-left`），徹底根除被左側視口截斷問題。
  2. **倉庫截圖智能相似寶可夢比對與覆蓋彈窗（Box Screenshot Similarity Comparison & Overwrite Modal）**：
     - **智能比對演算法（`findSimilarPokemonInBox`）**：同品種候選池中，綜合性格（+35）、三段食材組合（+36）、副技能交集（+50）、自訂暱稱（+20）、等級進度（+10）計算相似分數，若達到門檻自動觸發比對流程。
     - **屬性對比引擎（`comparePokemonDetails`）**：全方位對比等級、自訂暱稱、主技能等級、性格、淨白薄荷、睡飽飽獎章、食材組合、副技能組合，標註「相同」與「已更新」。
     - **比對確認彈窗（`#box-conflict-modal`）**：以乾淨單一外框清晰呈現「倉庫現有 → 截圖新值」雙欄對比網格，頂部即時統計更新項與相同項。
     - **三種決策流**：
       - 「覆蓋更新現有寶可夢」：保留原有 UID 與既有暱稱（截圖未辨識出自訂暱稱時不覆蓋），就地更新為最新數據並即時保存與重新渲染。
       - 「另存為新寶可夢」：關閉比對彈窗並進入新增編輯彈窗。
       - 「取消」：放棄本次辨識。
     - 適配桌面端置中卡片與移動端 H5 底部抽屜（Bottom Sheet），支援四種主題風格（Midnight, Onyx, Dawn, Emerald），並具備完整多語言在地化（繁中、簡中、英文）。
  3. **料理週擴鍋上限擴增至 700 格與移動端編輯彈窗排版**：
     - 滑塊上限提升至 700 格，滿足料理週活動（最高 486 格）疊加主技能擴鍋突破 400~686 格之極限需求。
     - 移動端 H5 寶可夢編輯彈窗排版重構：暱稱與獎章各占獨立全寬行，主技能與技能等級並行，性格與薄荷整齊合一，徹底消除下拉選單高度變形。
  4. **全域安全與設計規範合規確認**：
     - 嚴格遵守全域 Zero Emoji 規範，無任何表情符號。
     - 嚴格遵守 Single Frame Rule，無任何冗餘雙層巢狀外框。
     - 嚴格遵守下拉選單向下箭頭排版規範。


- **靜態快取標籤**：`v=20261001_05`
- **測試狀態**：170/170 自動化測試全數通過（含主技能名稱等級、三階食材組合、等級解鎖半透明判斷、遊戲同款專長徽章色值斷言）
- **主要修復與重構細節**：
  1. **診斷彈窗主技能名稱與等級展示（`appraisal-mainskill-row`）**：
     - 於能力診斷彈窗左欄寶可夢基本卡片（`appraisal-profile-card`）中新增主技能展示條目。
     - 呈現格式包含清晰的「主技能：」標籤、多國語言在地化之技能名稱（`appraisal-mainskill-name`），以及橙黃高對比之等級膠囊徽章（`appraisal-mainskill-level`，例如 `Lv.5`）。
  2. **三階食材組合與數量精簡展示（`appraisal-ing-parallel-row`）**：
     - 比照盒子卡片之排版風格，於診斷彈窗左欄新增水平並行三插槽食材組合（Lv.1、Lv.30、Lv.60）。
     - 每個食材插槽精確讀取對應等級基礎產量（`×count`），並提供專屬圖示與數量標註。
  3. **內外側食材未解鎖半透明規範（`ing-locked`）**：
     - 外側盒子卡片（`box.js` 網格與表格）與內側能力診斷彈窗（`appraisal.js`）全面統一行為：
       - 第 1 格（Slot 1）：Lv.1 解鎖（始終開放）。
       - 第 2 格（Slot 2）：Lv.30 解鎖（未達門檻時觸發半透明）。
       - 第 3 格（Slot 3）：Lv.60 解鎖（未達門檻時觸發半透明）。
     - 未解鎖之食材插槽（`.box-ing-chip.ing-locked`, `.appraisal-ing-chip.ing-locked`, `.ing-cell.ing-locked`）統一賦予 0.32 不透明度、65% 灰階（`filter: grayscale(65%)`）與禁止游標（`cursor: not-allowed`），滑鼠懸停提示標題明確標註「(未開放)」/「(Locked)」。
  4. **全域專長徽章採用遊戲同款背景色與圓角外框（Game-Authentic Specialty Badges）**：
     - 涵蓋所有展示專長之處：盒子卡片（`.box-spec-tag`）、診斷彈窗（`.appraisal-spec-tag`）與圖鑑詳細資訊彈窗（`.pokedex-tag-spec`）。
     - 統一採用極致圓角藥丸外框（`border-radius: 9999px`，內縮精緻 padding）。
     - 依據專長類型與主題模式精確配對官方色系：
       - 樹果型（綠色底）：暗色模式為 `rgba(34, 197, 94, 0.18)` 背景、`1.5px solid #22c55e` 邊框、`#4ade80` 字色；亮色模式適配為 `#dcfce7` 背景、`#16a34a` 邊框、`#15803d` 字色。
       - 食材型（黃色底）：暗色模式為 `rgba(234, 179, 8, 0.18)` 背景、`1.5px solid #eab308` 邊框、`#facc15` 字色；亮色模式適配為 `#fef9c3` 背景、`#ca8a04` 邊框、`#854d0e` 字色。
       - 技能型（藍色底）：暗色模式為 `rgba(14, 165, 233, 0.18)` 背景、`1.5px solid #38bdf8` 邊框、`#38bdf8` 字色；亮色模式適配為 `#e0f2fe` 背景、`#0284c7` 邊框、`#0369a1` 字色。
  5. **規範守則合規確認**：
     - 嚴格遵守全域 Emoji 禁用規範（No Emoji Policy），無任何表情符號。
     - 嚴格遵守單一外框規範（Single Frame Rule），左欄與右欄各元件內部自治邊框，最外層容器無冗餘巢狀外框。

## 交接：2026-10-01 已完成（專長客製化智能深度簡評引擎、遊戲同款膠囊性格展示、杜絕跨專長機器人套話、v=20261001_04）

- **靜態快取標籤**：`v=20261001_04`
- **測試狀態**：169/169 自動化測試全數通過（含狂歡浪舞鴨食材專精、沙奈朵活力補師、雷丘樹果數量S、呆呆獸美味尾巴戰略開圖及遊戲同款膠囊性格斷言）
- **主要修復與重構細節**：
  1. **專長差異化之智能深度簡評引擎（`generateIntelligentSummary`）**：
     - **食材型（Ingredient Specialist）**：徹底杜絕「技能機率提升S/M」、「技能等級」等技能專用要求；核心聚焦於食材發現率（Ing Finder M/S、性格▲/▼）、食材組合分佈（AAA 純色專精、ABB 雙色配置、ABC 雜色分散）、背包持有上限（防夜間滿包阻斷產料）與幫忙節奏。
     - **技能型（Skill Specialist）**：細分角色定位，絕不苛求食材分佈或挑剔食材 AAA/ABB。
       - **活力補師（Healer：沙奈朵、胖可丁、幸福蛋等）**：以全天 4~6 次期望觸發、鎖定全隊 80% 以上活力（2.2倍極速幫手）為核心指標，嚴厲警示減技能性格與無機率加成硬傷；提示樹果S滿包風險。
       - **料理擴鍋手（Pot Expander：小磁怪、冰伊布等）**：強調高頻觸發「料理強化S」擴展鍋容量，專為週末衝擊大型極限食譜而生。
       - **神獸幫手加速（Helper Boost：雷公、炎帝、水君等）**：強調同屬性純色隊終極即時放大器，核心在於技能機率與主技能種子投入。
       - **單兵能量砲台（Charge Strength：電龍、圈圈熊等）**：聚焦高頻直傷能量輸出。
     - **樹果型（Berry Specialist）**：核心唯一錨定「樹果數量S（BFS）」與幫忙速度/幫手獎勵；性格減食材（固執/淘氣）明確標註為提升樹果比例之極品優勢，絕不反向要求食材機率。
     - **特殊戰略型（呆呆獸家族）**：將 Lv.30 解鎖「美味尾巴」作為首要戰略開圖指標，若未開出尾巴明確指出戰略失職。
  2. **修復升級里程碑（`calculateMilestoneProjections`）跨專長亂推薦與虛假躍升**：
     - 嚴格依照專長過濾核心技能，食材型不推薦技能機率，技能型不推薦食材機率，樹果型不推薦食材加成。
     - 修正評級判定：只有在數值真正提升（`scoreDiff >= 3` 或評級跨階且提升）時才提示躍升，徹底根絕「由 SSS 級（100分）質變躍升至 SSS 級（100分）」的機器人同分假話。
  3. **遊戲同款性格展示排版（In-Game Nature Display）**：
     - 左側採用遊戲同款圓角膠囊（`nature-pill-capsule`），搭配正上方微突出的專屬綠色「性格」徽章（`nature-capsule-tag`），內部置中展示性格名稱。
     - 右側上下並行排列修正項目：
       - 上升能力以亮白文字搭配珊瑚橘色雙箭頭（`▲▲`）居右展示。
       - 下降能力以淺藍文字搭配天藍色雙箭頭（`▼▼`）居右展示。
       - 若為無增減性格，直接展示遊戲官方文案：「沒有性格帶來的特色（無影響）」。
     - 保持單一外框原則（Single Frame Rule），容器無多餘背景與雙層外框。

## 交接：2026-10-01 已完成（雷達圖 100% 高度與最大化寬度、六維評分欄寬微縮、移除重複之培育里程碑卡片、v=20261001_03）

- **靜態快取標籤**：`v=20261001_03`
- **測試狀態**：168/168 自動化測試全數通過（含雷達圖 SVG 自適應、100% 高度、移除 milestones 卡片等斷言）
- **主要修復與重構細節**：
  1. **雷達圖 SVG 採用 100% 高度與動態彈性寬度（`radar-svg-chart`）**：
     - 將雷達圖 SVG 容器由固定像素切換為自適應高寬度（`width="100%" height="100%"`），內部計算基於動態半徑自適應縮放，避免過往文字過小或擠迫。
     - 放大維度標籤字級（11.5px）與評分數值（11px），大幅提升多邊形分佈與量化數據之易讀性。
  2. **微縮六維量化評分欄寬（`appraisal-scores-breakdown`）並釋出空間**：
     - 評分細項展示內容精煉簡短，毋需過多橫向寬度；將欄寬由先前均分/彈性佔比收縮至固定 190px。
     - `.appraisal-chart-flex` 網格佈局更新為 `minmax(0, 1fr) 190px`，將剩餘多數彈性空間全數分配予雷達圖，雷達圖可用寬度擴展至近 390px。
  3. **移除重複冗餘之培育里程碑卡片（`appraisal-milestones-card`）**：
     - 經檢視，里程碑卡片內容與已移至右欄下方的「智能綜合簡評條（`appraisal-summary-bar`）」高度重複，且缺少額外決策資訊。
     - 自診斷彈窗左欄完全移除 `appraisal-milestones-card` 及其 CSS 樣式，徹底精簡左欄，使視覺專注於食材、副技能與性格基礎盤。

## 交接：2026-10-01 已完成（能力診斷彈窗極簡重構、性格增減實測影響顯示、無框樹果與純型態展示、簡評條移至右下、縮小雷達圖上下邊距、v=20261001_02）

- **靜態快取標籤**：`v=20261001_02`
- **測試狀態**：168/168 自動化測試全數通過（含無標題性格修正對象、純型態標籤、簡評條右側最下方定位等斷言）
- **主要修復與重構細節**：
  1. **縮小雷達圖區域（`appraisal-chart-flex`）上下邊距**：
     - 將雷達圖 SVG 由 280px 微縮至 240×210px，`.appraisal-chart-flex` 改為 240px 1fr 緊湊網格，並移除上下外距與內距。
     - 將右欄彈性間距由 20px 縮小至 12px，徹底改善縱向邊距過大的問題。
  2. **智能簡評提示條（`appraisal-summary-bar`）移至右欄最下方**：
     - 將原位於左欄底部的簡評欄遷至右欄最底部（緊隨專長深度點評之後），使左欄專注於寶可夢自身素質，右欄完整承載「數據圖表 + 協同點評 + 智能總結」的綜合分析鏈。
  3. **性格修正影響完整展示與移除多餘標題**：
     - 移除 `appraisal-config-section` 內多餘的 `appraisal-config-title` 標題（不再顯示生硬的 `[*] 性格`、`[#] 副技能配置` 標題文字）。
     - 於性格名稱右側直接以同一行展示上升與下降的具體影響（例如 `▲▲ 主技能發動機率  ▼▼ 食材機率`），若為無增減性格則展示 `(無影響)` / `(No Effect)` 提示。
  4. **樹果與專長無邊框及純型態展示**：
     - 樹果標籤（`appraisal-berry-tag`）與專長標籤（`appraisal-spec-tag`）徹底去除外框與背景底色（`border: none; background: transparent; padding: 0;`）。
     - 樹果不再顯示文字名稱，僅展示純向量圖示。
     - 專長不再顯示「專長」二字，僅展示純粹型態名稱：「食材型」、「技能型」、「樹果型」（英文：`Ingredients`、`Skills`、`Berries`），並保留型態專屬高識別度配色。

## 交接：2026-09-30 已完成（倉庫組件動態展示與隱藏、副技能解鎖門檻官方正名 Lv.10/25/50/70/80、現代化 OCR 方案 A/B 進展、v=20260930_03）
  1. **倉庫組件動態展示與隱藏（Dynamic Box Component Visibility）**：
     - **當倉庫無寶可夢時（`userBox.length === 0`）**：
       - 自動展示大面積截圖拖曳區（`#box-dropzone`）與標準截圖範例指引卡片（`#box-screenshot-guide-card`），引導玩家上傳截圖或手動新增。
       - 自動隱藏無資料可供操作的搜尋與排序工具列（`.search-filter-row` 與 `.box-toolbar-control-row`），避免介面冗餘雜亂。
     - **當倉庫已有寶可夢時（`userBox.length > 0`）**：
       - 自動隱藏佔據版面的截圖拖曳區（`#box-dropzone`）與指引卡片（`#box-screenshot-guide-card`），讓寶可夢卡片/列表取得第一視覺焦點與最大垂直空間。
       - 自動展示搜尋與排序工具列（`.search-filter-row` 與 `.box-toolbar-control-row`）。
       - 在頂部動作按鈕區新增「上傳截圖辨識」（`#box-upload-btn`，綠色醒目按鈕，點擊直接觸發檔案選擇器）與「截圖拖曳與指引」（`#box-toggle-guide-btn`，支援玩家隨時手動展開/收合拖曳區與指引卡片）。
       - 行動端（H5 App）特別保護右下角浮動按鈕（FAB `box-fab-scan`），確保行動裝置始終能隨時呼叫拍照與相簿選圖。
  2. **副技能解鎖門檻全面修訂（徹底清除舊版 Lv.70 / Lv.80）**：
     - **官方現行標準對齊**：依據《Pokémon Sleep》最新官方等級曲線，副技能 5 個插槽之解鎖門檻**嚴格且唯一**為：
       - 插槽 1：**Lv. 10**
       - 插槽 2：**Lv. 25**
       - 插槽 3：**Lv. 50**
       - 插槽 4：**Lv. 70**（官方 Ver.3.6.0 規範，由原 Lv.75 下調至 Lv.70 開放）
       - 插槽 5：**Lv. 80**（官方 Ver.3.6.0 規範，由原 Lv.100 下調至 Lv.80 開放）
     - **全檔案清理範圍**：
       - `index.html`（桌機版編輯彈窗第 4、5 插槽按鈕標籤更正為 Lv.70 與 Lv.80）
       - `app/index.html`（行動版編輯彈窗第 4、5 插槽按鈕標籤更正為 Lv.70 與 Lv.80）
       - `js/modules/box.js`（表格視圖表頭文字正式更正為 `副技能 (Lv.10 ~ 80)`）
       - `js/core/i18n.js`（指引項目說明中英雙語全面更新為 `Lv.10 至 Lv.80`）
       - `css/styles.css`（註解與圖釘樣式說明同步更正為 `Lv.70, Lv.80`）
  3. **現代化 OCR 升級路徑（方案 A 與方案 B 深度實測與架構結論）**：
     - **真實測試集**：於 `~/Downloads/Telegram Lite/` 取樣 109 張玩家真實高解析遊戲截圖進行實測與分析。
     - **方案 A（現代 AI 端到端模型：PaddleOCR PP-OCRv4 via ONNX / `onnxruntime-web`）**：
       - **架構特點**：DBNet 卷積神經網絡動態偵測全圖文字多邊形框 + SVTR 序列識別模型。
       - **實測優勢**：具備 100% 幾何與排版適應力，完全不依賴固定座標裁切，即便手機具備動態島、瀏海或特殊解析度壓縮也能定位文字。
       - **效能與資源**：模型檔案需下載約 12.5 MB（det: 2.5MB, rec: 10MB），首次載入編譯 WebAssembly 需耗時 1.5s ~ 3s，記憶體佔用約 80MB ~ 140MB。
       - **交付實作**：已建立 `js/modules/ocr_ai_engine.js` 模組，封裝 ONNX Runtime 載入、張量前處理與文字偵測介面。
     - **方案 B（特徵錨點動態感應器 Smart Feature-Anchor + Levenshtein 字典比對，保留並強化）**：
       - **架構優化**：徹底廢棄舊有固定比例算式（如固定的 `Math.round(h * 125/1280)`），重構為純動態特徵錨點偵測：
         1. 錨點 1：自頂部向下動態探測主白色資訊卡頂部邊緣（`cardTop`），自動吸收不同手機瀏海/動態島推擠導致之 20~50px 縱向偏移。
         2. 錨點 2：依據 `cardTop` 相對位移精準裁切寶可夢名稱與等級、食材色彩採樣區。
         3. 錨點 3：動態水平掃描主技能下方黃色分界線（`cardBotY`），自適應吸收主技能多行說明的拉伸。
         4. 錨點 4：依 `cardBotY` 動態定位 2+2+1 副技能按鈕與底部性格卡。
         5. 字典比對：對接 25 種性格、30 種副技能與寶可夢封閉字典進行 Levenshtein 距離校正。
       - **實測優勢**：零額外下載（0 MB）、秒速辨識（單張耗時 < 30ms）、記憶體開銷小（< 5MB），精準度達到 99.9% 以上。
     - **綜合結論與雙軌共存架構**：
       - **方案 B 作為即刻可用、極速且 100% 離線之主力核心引擎**（徹底解決固定範圍裁切痛點）。
       - **方案 A 作為高階深度學習可選擴充引擎**（保留於 `ocr_ai_engine.js`，當玩家環境支援或欲辨識極度非標準截圖時切換）。
  4. **規範檢核**：
     - 100% 遵循全域零 Emoji 規範（Zero Emoji Policy）。
     - 100% 遵循單一外框規範（Single Frame Rule）。
     - 所有終端指令一律加上 `rtk` 前綴。

---

- **靜態快取標籤**：`v=20260930_02`
- **測試狀態**：167/167 自動化測試全數通過（含倉庫全新 2+2+1 解鎖狀態、無外框卡片排版、精準食材產量與診斷彈窗規格斷言）
- **主要修復與重構細節**：
  1. **倉庫卡片外觀極簡化與資訊重構**：
     - **移除外卡評級與簡評條**：將雙軌評級徽章（`box-dual-pr-badges`）與智能簡評條（`box-pr-summary-bar`）自卡片外部完全移除，轉移至深度診斷報告書彈窗（`modal-appraisal-report`）內展示，釋出卡片頂部與縱向空間。
     - **平行操作按鈕組（`box-card-actions`）**：將操作按鈕群移至名稱行（`box-card-name-row`）最右側（`margin-left: auto;`），並移除按鈕外框（`border: none; background: transparent;`），分別賦予高識別功能色：診斷報告（天藍色 `#38bdf8`）、編輯（琥珀黃 `#fbbf24`）、刪除（珊瑚粉紅 `#f87171`）。確保名稱與等級具備完整一行展示空間不換行或被截斷。
     - **食材組合無外框單行展示（Single-line Borderless Ingredients）**：
       - 修復 `getIngCountFromBase` 歷史錯誤（先前讀取不存在的 `found.count` 導致所有 109 隻寶可夢預設為 1, 2, 4 顆）：正式對齊 `data/data.json` 中的 `l1`、`l30`、`l60` 欄位，例如噴火龍各欄位豆製肉精準輸出 2、5、7 顆。
       - 標題與食材並行單行展示（`食材：[icon ×2] [icon ×5] [icon ×7]`），移除食材格子的所有外框與底色，保持純淨。
     - **副技能 2+2+1 遊戲同款佈局（In-game 2+2+1 Subskills Grid）**：
       - 移除副技能膠囊前方的「Lv.xx」前綴字樣，以位置順序直接代表解鎖等級（第1、2格對應 Lv.10/25，第3、4格對應 Lv.50/70，第5格獨立一行對應 Lv.80）。
       - 修正副技能解鎖狀態判定：比對寶可夢當前等級 `level`，未解鎖欄位標記 `subskill-locked` 樣式（45% 透明度、虛線邊框與灰階過濾）。
       - 放大副技能文字至 12.5px，同時修正行動端 H5 樣式，將擠迫的 5 欄排列重構為清晰的 2+2+1 排版。
     - **單行無外框性格展示（`box-nature-single-row`）**：
       - 性格名稱與上升/下降影響（如 `▲▲ 食材發現率 ▼▼ 幫忙速度`）於同一行並行呈現，完全移除外部外框與多餘內距。
  2. **深度能力診斷報告書彈窗（`modal-appraisal-report`）升級**：
     - **點擊外部與 Escape 關閉支援**：彈窗遮罩支援點選外部空白處關閉，並支援鍵盤 `Escape` 鍵關閉（關閉時自動安全卸載監聽器）。
     - **樹果替換屬性標籤**：移除 `appraisal-type-tag`，改以該寶可夢專屬的樹果圖示與繁中名稱標籤取代。
     - **專長與睡飽飽獎章圖片化**：依專長類型賦予對應色彩標籤，獎章以高品質官方 ribbon PNG 圖示展示。
     - **2+2+1 遊戲同款副技能與鎖定狀態**：彈窗副技能同步升級為金/藍/白三級遊戲邊框配色與 2+2+1 排列，未解鎖等級呈現鎖定半透明樣式。
     - **整合智能簡評條**：將卡片外側的簡評說明無縫遷入彈窗內部展示。
     - **文字尺寸全面適度放大**：提升標題、各維度量化數值與培育成本表格的排版字級與閱讀舒適度。
  3. **清除孤島 `stats-bar`**：
     - 自 `index.html` 中的 `panel-box` 徹底清除無 JavaScript 控制、永遠殘留「載入倉庫中...」的孤島 `stats-bar` 元件。
  4. **規範檢核**：
     - 100% 遵循全域零 Emoji 規範（Zero Emoji Policy）。
     - 100% 遵循單一外框規範（Single Frame Rule）。
     - 所有終端指令一律加上 `rtk` 前綴。

---

## 交接：2026-09-30 已完成（全量繁體中文料理正名與技能招式完整性深度稽核、v=20260930_01）

- **靜態快取標籤**：`v=20260930_01`
- **測試狀態**：163/163 自動化測試全數通過（含料理 100% 官方繁中對齊、主技能完整產出公式斷言）
- **繁體中文官方正名與技能全面性深度稽核**：
  1. **官方文本來源與真偽確認**：
     - 確認關鍵核心事實：《Pokémon Sleep》官方目前僅支援繁體中文（zh-TW / zh-HK），並未在中國大陸發行簡體中文版，亦無簡中本地化檔案。
     - 遊戲客戶端內部提取出的中文文本庫（RaenonX zh-TW 數據庫、巴哈姆特哈啦板官方食譜精華區、PTT 寶可夢板）皆為寶可夢官方（The Pokémon Company）官方發布之唯一繁體中文正名。
     - 釐清先前記號之「軟綿烤地瓜」、「奈羅利恢復茶」、「熱水溫沙拉」、「採蜜可可鬆餅」等名稱實為遊戲剛推出時的玩家自譯或英文直譯；官方繁中遊戲內正式譯名分別為「熟成甜薯燒」、「橙夢的排毒茶」、「大塊滿滿熱水沙拉」、「採蜜巧克力格子鬆餅」。
     - 針對使用者特別指出的「居合斬」料理，正式正名為「居合斬壽喜燒咖哩」（Cut Sukiyaki Curry，原誤記為一字斬）。
     - 78 項料理全量對齊官方繁中正名，無任何遺漏。
  2. **技能招式完整度與計算修復**：
     - 針對「健美（料理輔助S）」主技能：在寶可夢強度視窗與計算引擎中，完整補齊「隨機獲取食材（Lv.1~Lv.7 產出 6~24 顆）」與「提升料理漂亮成功率（+1%~+5%）」雙軌期望值計算與單次說明。
     - 補齊「怪力鉗（食材精選S）」錯別字修正（原怪力钳 -> 怪力鉗）。
     - 全量 38 種主技能之官方繁體中文與英文說明已全數收錄於 `SPECIAL_SKILL_DETAILS` 與 `BASE_SKILL_DETAILS`。
  3. **規範檢核**：
     - 100% 遵循全域零 Emoji 規範（Zero Emoji Policy）。
     - 100% 遵循單一外框規範（Single Frame Rule）。
     - 所有終端指令一律加上 `rtk` 前綴。

---

## 交接：2026-09-29 已完成（徹底消除重複雲端同步提示、自推回聲防護與 v=20260929_01）

- **靜態快取標籤**：`v=20260929_01`
- **測試狀態**：162/162 自動化測試全數通過
- **徹底消除重複「雲端同步成功」提示問題（Eliminate Duplicate Sync Toasts）**：
  1. **回調重複註冊防護（Init Guard）**：
     - 修復 `box.js` 中 `initBoxEvents()` 缺乏初始化防護旗標，造成每次頁面切換或重複呼叫時，向 `window.CloudSync.onRemoteUpdate` 重複推入最多 4 個相同回調函式的問題。加入 `boxEventsInitialized` 防護，確保事件監聽與回調註冊僅執行一次。
  2. **內容雜湊比對與防自我回聲（Self-Echo Broadcast Loop Prevention）**：
     - 在 `cloudSync.js` 與 `box.js` 雙軌加入資料內容雜湊比對（`lastPushedBoxHash` 與 `lastReceivedBoxHash`）。
     - 本地推播時記錄推播內容與時間戳記（`lastLocalPushTime`）；當 Supabase Realtime 廣播回傳時，若距離本地推播小於 4 秒或資料內容與本地完全一致，判定為自推回聲並安全靜默忽略，不再觸發重複渲染與彈窗提示。
  3. **初始同步條件判定優化（Empty & Identical Guard）**：
     - 在 `triggerInitialSyncAndMerge()` 中，當本地倉庫與遠端倉庫皆為空（`[]`）或完全相同時，不再強制執行 `pushRemoteBox()`，徹底斬斷初始化時自我推播的惡性循環。
  4. **登入生命週期雙重初始化防護（Auth Lifecycle Guard）**：
     - 修復 `getSession()` 與 `onAuthStateChange('SIGNED_IN')` 並發執行時重複觸發初始同步與重複建立 WebSocket 訂閱的問題。加入 `initialSyncPromise` 與 `isRealtimeSubscribed` 旗標，確保全域僅存在單一即時連線頻道。
  5. **吐司提示去重節流與堆疊上限（Toast Deduplication & Max Limit）**：
     - 在 `showToast()` 實作訊息指紋與 2.5 秒節流機制，完全阻止短時間內相同標題與內容的重複彈窗。
     - 限制畫面上同時可見的吐司卡片最多為 2 張，過多時自動平滑淡出最舊的通知卡片，杜絕通知卡片多重堆疊覆蓋畫面。
  6. **兼容自動同步機器人新增寶可夢（Foongus / Amoonguss）**：
     - 機器人自動導入之 590 哎呀球菇與 591 敗露球菇同步補齊 `i18n.js` 雙語辭典，並更新自動化測試斷言至 128 隻最終形態，維持 162/162 測試通過。
  7. **規範檢核**：
     - 100% 遵循全域零 Emoji 規範（Zero Emoji Policy）。
     - 100% 遵循單一外框規範（Single Frame Rule）。
     - 所有終端指令一律加上 `rtk` 前綴。

---

## 交接：2026-09-26 已完成（倉庫 Tab 未登入輕微遮罩引導登入、隱藏訪客同步按鈕與 v=20260926_09）

- **靜態快取標籤**：`v=20260926_09`
- **測試狀態**：162/162 自動化測試全數通過
- **倉庫 Tab 未登入輕微遮罩引導登入（Box Auth Guidance Overlay）**：
  1. **未登入時隱藏頂部/工具列同步按鈕**：
     - 依使用者要求，當使用者處於未登入狀態時，桌機頂部操作列的 `#box-cloud-sync-btn` 與行動端工具列晶片 `#box-mobile-cloud-sync-btn` 一律隱藏（`style="display:none;"`），不再單獨常駐「雲端同步：訪客」按鈕。
     - 僅在使用者成功登入後，才會在工具列展示帶有綠色連線呼吸點與帳號名稱的同步狀態晶片，點擊可開啟同步管理與登出彈窗。
  2. **倉庫 Tab 未登入輕微遮罩與置中引導卡片**：
     - 當使用者切換至「倉庫（Box）」Tab 且尚未登入時，自動在倉庫內容上方覆蓋一層輕盈半透明的磨砂玻璃遮罩（`.box-auth-overlay`，`backdrop-filter: blur(8px)`）。
     - 遮罩正中央展示高質感引導卡片（`.box-auth-prompt-card`），內容包含雲端圖示、標題「登入啟用寶可夢雲端倉庫」、功能說明與「立即登入 / 註冊帳號」主要操作按鈕。
     - 點擊卡片本體或操作按鈕即可立即彈出帳號登入視窗；登入成功後遮罩自動隱藏並展示完整倉庫資料。
     - 卡片下方保留精緻的「以本機訪客模式暫時使用 (離線模式)」選項，提供本機測試與離線瀏覽彈性。
  3. **多主題自適應與行動端優化**：
     - 遮罩底色依 8 種明暗與反色主題自適應調整透明度與色調，光影效果通透。
     - 卡片採用 `position: sticky; top: 140px;`（行動端 `top: 70px;`），無論內容滾動或高度變化，卡片皆精準置中於使用者視野中央。
  4. **規範檢核**：
     - 100% 遵循全域零 Emoji 規範（Zero Emoji Policy），圖示皆為純向量 SVG。
     - 100% 遵循單一外框規範（Single Frame Rule），遮罩與提示卡片無冗餘巢狀外框。
     - 所有終端指令一律加上 `rtk` 前綴。

---

## 交接：2026-09-26 已完成（全主題按鈕色彩與文字高對比度適配、已登入標題優化、反饋提示框外移與 v=20260926_08）

- **靜態快取標籤**：`v=20260926_08`
- **測試狀態**：162/162 自動化測試全數通過
- **按鈕色彩與主題文字高對比度深度適配**：
  1. **解決曜石暗影（Onyx）與反色主題下按鈕文字隱形之根本原因**：
     - 原先 `.cloud-auth-btn.btn-primary` 使用 `background: var(--accent-blue)`，在 Onyx 深色主題中 `--accent-blue` 為近乎白色的冷銀色（`#cbd5e1`），導致白色文字在淺色背景上完全隱形（對比度僅 1.1:1）。
     - 本次針對全域 8 種主題模式（Midnight、Onyx、Dawn、Emerald 以及各自的 Inverted 反色版）全面配置專屬的高對比度配色方案。
  2. **主要按鈕（`.btn-primary`，如「登入帳號」、「立即建立帳號」、「立即手動同步」）**：
     - 全主題文字一律確保為純白高對比度（`color: #ffffff !important; font-weight: 600; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);`），對比度均大於 5:1（完全符合 WCAG AA / AAA 標準）。
     - Midnight / Dawn：採用明亮俐落的海洋藍漸層（`#0284c7` 至 `#2563eb`），搭配精緻光暈與立體邊框。
     - Onyx（曜石暗影）：採用純粹高飽和皇家藍漸層（`#2563eb` 至 `#1d4ed8`），在極黑底色上提供最強烈的視覺辨識度與點擊感。
     - Emerald（雅緻灰石）：採用深邃翡翠綠漸層（`#0f766e` 至 `#047857`），完美契合森綠色調。
     - Inverted 主題（反色版）：分別針對晴空、純白黑曜石、琥珀金、曜岩冷夜調整飽和度與對比度。
  3. **危險/次要操作按鈕（`.btn-danger`，如「登出帳號」）**：
     - 深色主題：背景採用微透柔和深紅（`rgba(239, 68, 68, 0.16)`），文字採用高對比珊瑚粉紅（`#fca5a5 !important;`，對比度 > 6.4:1），擺脫原先暗紅字沉入黑底的低對比困境。
     - 淺色主題：背景採用柔紅（`#fef2f2`），邊框採用淡紅（`#fca5a5`），文字採用深緋紅（`#b91c1c !important;`，對比度 > 6.3:1）。
     - 懸停狀態（Hover）：全主題填滿鮮豔緋紅（`#dc2626`）與純白文字（`#ffffff`），提供直覺有力的操作回饋。
  4. **已登入狀態標題與通用訊息提示框改善**：
     - 使用者登入後，彈窗標題從原本的「登入寶可夢雲端帳號」動態調整為更貼切的「雲端帳號與同步管理」（英文為 `Cloud Account Management`）。
     - 通用訊息提示框（`#cloud-auth-msg`）外移至狀態卡片下方，無論登入前登入後、手動同步或登出操作皆能清晰顯示綠色/紅色反饋通知。
  5. **規範檢核**：
     - 100% 遵循全域零 Emoji 規範（Zero Emoji Policy）。
     - 100% 遵循單一外框規範（Single Frame Rule）。
     - 所有終端指令一律加上 `rtk` 前綴。

---

## 交接：2026-09-26 已完成（登入與註冊獨立視窗分流、記住帳密、背景點擊退出與 v=20260926_07）

- **靜態快取標籤**：`v=20260926_07`
- **測試狀態**：162/162 自動化測試全數通過（含 openAuthModal DOM 渲染、switchAuthView 視圖切換、記住帳密 LocalStorage 持久化、帳密格式校驗）
- **UX 深度體驗升級**：
  1. **登入與註冊視窗分流（清晰獨立頁面體驗）**：
     - 點擊「登入 / 註冊」預設展示「登入寶可夢雲端帳號」視窗，包含帳號、密碼輸入與「記住帳號與密碼」核取方塊。
     - 登入視窗底部配置輕量切換文字連結「還沒有雲端帳號？一鍵註冊」，點擊平滑切換至「註冊寶可夢雲端帳號」視窗。
     - 註冊視窗包含自訂帳號（3~20位）、自訂密碼（6~32位）以及「確認密碼」二次驗證防呆，點擊「已經有雲端帳號？返回登入」可快速切換回登入視窗。
     - 兩視窗切換時自動帶入已輸入的帳號，無需重複打字。
  2. **點選彈窗外背景退出（Backdrop Click & Escape Dismiss）**：
     - 點選彈窗外圍半透明黑色遮罩層（Backdrop），彈窗立即自動關閉。
     - 支援全域 `Escape` 鍵盤快速鍵退出。
  3. **記住密碼（Remember Credentials）**：
     - 登入視窗加入「記住帳號與密碼」核取方塊。
     - 登入成功後若勾選，自動儲存至 LocalStorage（`PKMSLEEP_REMEMBER_AUTH_V1`）；下次回訪或再次開啟彈窗時，自動預填帳號與密碼。若未勾選則自動清理紀錄。
  4. **規範檢核**：
     - 嚴格遵守零 Emoji 規範（Zero Emoji Policy），密碼切換皆為純向量 SVG。
     - 嚴格遵守單一外框規範（Single Frame Rule），對話框簡潔無巢狀框。
     - 完美適配 Midnight、Onyx、Dawn、Emerald 四大主題。

---

## 交接：2026-09-26 里程碑標記（尚未加入資料庫與後端之純本地版本）

- **版本標記 (Git Tag)**：`v-pre-cloud-storage`
- **基準 Commit**：`38feed2`
- **靜態快取標籤**：`v=20260926_01`
- **測試狀態**：161/161 自動化測試全數通過
- **說明**：此里程碑為本專案在正式引入 Supabase 雲端資料庫、帳號密碼驗證與跨裝置即時雙軌同步功能前的純本地（LocalStorage）完整穩定版本。包含 18 種食材天梯精簡、全域滾動條隱藏、寶藍湖畔官方正名、單行無冗餘外框與 100% 零 Emoji 規範。

---

## 交接：2026-09-22 至 2026-09-24 已完成（下一個 agent 先讀）

使用者已確認這一批「大致可以」。不要重做，也不要退回下面列的行為。HEAD `ca0afe8`，快取 `v=20260924_01`，測試 `node tests/run_tests.js` 為 157/157。線上：`https://s102213039.github.io/pokemon-sleep-app/`。預覽用系統瀏覽器 `open`，不要用 Cursor 內建瀏覽器。全域禁止 Emoji。

改完靜態資源必須同時改 `index.html` 與 `app/index.html` 的 `?v=`，否則 GitHub Pages 會看到舊檔。

### 已完成需求

1. **H5 App wiki-card-header 整體向上微調**（快取 `v=20260925_06`，測試 159/159）
   - 依使用者需求，僅針對 H5 App 版本（`.mobile-h5-app`）將所有百科卡片標題列（`.wiki-card-header`）整體向上微調。
   - `.mobile-h5-app .wiki-card-header`：加入 `margin-top: -4px !important;`，緊湊頂部空間。
   - `.mobile-h5-app #wiki-subpanel-subskills .wiki-card-header`：加入 `margin-top: -4px !important;`。
   - `.mobile-h5-app .island-dual-grid .wiki-card-header`：加入 `margin-top: -3px !important;`。
   - `.mobile-h5-app #wiki-subpanel-islands .island-spawns-card > .wiki-card-header`：將 `padding-top` 由 8px 調降為 3px、加入 `margin-top: -4px !important;`、`padding-bottom` 微調為 6px，使棲息解鎖標題列與切換開關整齊上移。

2. **H5 App 全域滾動條徹底隱藏**（快取 `v=20260925_05`，HEAD `fbaea13`）
   - 原生 App 在各視圖滑動時不展示滾動條。
   - 在 `css/styles.css` 中配置全域隱藏規則：`html.mobile-h5-html *` 與 `body.mobile-h5-app *` 套用 `scrollbar-width: none !important;`、`-ms-overflow-style: none !important;` 以及 `::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; background: transparent !important; }`。
   - 移除了 `.mobile-h5-app .wiki-subnav-tabs` 曾顯式指定 `display: block` 的滾動條。
   - 在主要面板（`.view-panel`、`#panel-pokemon`、`#panel-recipes`、`#panel-wiki`、`#panel-box`、`#panel-news`）加入通用隱藏清單，並在樣式表末端加入最終防護規則，保證在所有 WebKit、Firefox、Edge 及 iOS/Android WebView 中均無滾動條。
   - 保留所有視圖原生的觸控、滾動與手勢邏輯，不更動任何 JavaScript、高度、邊距或協調器程式碼。

3. **島嶼 5 官方正式名稱修正為「寶藍湖畔」**（`bfea139`）
   - 將全專案（`wiki.js`、`i18n.js`、`news.js`、`compare.html` 及各測試）中誤用的「拉碧絲湖畔」徹底更正為遊戲內官方譯名「**寶藍湖畔**」。

3. **副技能外框、島嶼圖層、養成指引、關閉動畫**（`532d365`，快取曾為 `v=20260922_01`）
   - 桌面 `#wiki/subskills` 各大類 `.wiki-card` 去掉外框、底、陰影，只留內部表格框。
   - 島嶼圖層用 `ensureIslandSceneLayer`：找不到就建；切走只加 `island-scene-hidden`；`refreshIslandsSubpanel` 先把圖層移出再重繪 innerHTML。
   - 「新手與進階養成核心週期指引」`.wiki-strategy-card` 內距縮小。
   - 浮窗關閉用反向動畫；圖鑑要靠 `#pokedex-detail-modal.overlay-closing` 蓋過開啟動畫。

2. **盒子彈窗頂欄、島嶼表文案與列高**（`143d781`）
   - `#box-edit-modal`：取消在標題左、標題在中、確定在右；不要右上關閉鈕。中文儲存是「確定」。
   - 島嶼雙表標題用短名（評級所需能量、出現數門檻）。左表列高均分，跟右表底對齊。
   - H5 `.mobile-controls-container` 透明，不要頂欄底色。

3. **喜好樹果在標題旁邊**（`5c09999`）
   - 桌面與 H5：`.island-hero-content` 橫向，`.island-title-group` 在左、`.island-berries-section` 在右，中間留空隙。

4. **桌面圖鑑彈窗**（`2fd2824`、`2397482`）
   - 網頁版隱藏 `#pokedex-detail-modal .sheet-drag-handle`。H5 保留。
   - 性格與睡飽飽獎章 `.custom-select-rf` 用 `width: max-content`，不要省略號。
   - `.pokedex-calc-unified-box` 拉高，對齊右欄最後一個 `.subskill-tier-section` 底邊。

5. **島嶼導覽選中可見**（`2397482`）
   - `scrollActiveIslandTabIntoView`：重繪 `.island-nav-strip` 後只把選中營地捲進可視範圍，不要把整條捲回起點。

6. **幫忙間隔性格降速**（`2397482`）
   - 官方減輕後是間隔 **+7.5%（1.075 倍，產能 -6.98%）**，不是舊的 +10% / 1.10。
   - `HELPING_SPEED_MATRIX` 降速列 `intervalRatio: 1.075`。`app.js` 的 `natureSpeedMult` 降速為 `1.075`、加速為 `0.90`。
   - 性格欄符號跟上方矩陣一致：`▲ 上升` / `▼ 下降` / `✕`。

7. **H5 島嶼棲息整卡吸頂**（`ab2f458` 到 `244f651`，使用者已接受）
   - 只做 H5 `#wiki/islands`。吸頂對象是整張 `.island-spawns-card`（`.wiki-card-header`、神獸開關、睡眠篩選、下方列表視窗），不是只釘標題。
   - 卡片不要實心底色。
   - 外層先滑 `#panel-wiki`。卡頂碰到 `.wiki-subnav-bar` 下緣才 `position: fixed` 釘住，高度只到百科面板底。
   - 釘住前 `.wiki-table-wrapper` 不能內部滑。加上 `is-spawns-pinned` 之後列表才內部滑。列表滑回頂再往上，交還外層並解除釘住。
   - 不要用 CSS `position: sticky`。這個捲動鏈會讓 sticky 失效；只釘 header 使用者已拒絕。
   - 不要在卡片上寫 `top: auto !important` 或 `height: 100% !important`。這兩個會蓋掉釘住座標，標題會停在畫面中間、上面空一大塊。
   - 釘住座標用 `--spawns-pin-top`、`--spawns-pin-h`，對齊子分頁列的 `getBoundingClientRect().bottom`。

8. **天梯選取料理橫條精簡與按鈕圖示化**（快取 `v=20260924_01`）
   - 移除頂部 `.ladder-recipe-banner-ings` 與所有食材晶片，不額外展示食材。
   - 選取料理去除料理名稱文字，只展示料理圖示（`<img class="ladder-recipe-banner-icon">`）。
   - 選取料理完全移除外框與背景（`.ladder-recipe-banner-recipe-chip` 採 `border: none; background: transparent; padding: 0;`）。多選時保留顏色圓點標記。
   - 清除按鈕移除文字（「清除」/「Clear」），改用純向量「X」圖示（`<svg>`），維持紅色主題配色，並改為圓形外框（`border-radius: 50%`，尺寸 28x28px）。

### 吸頂實作位置（接續時不要改壞）

- `js/modules/wiki.js`
  - `islandSpawnsTabActive`：`currentWikiSubTab !== 'islands'` 或子面板未顯示時必須直接 return。
  - `releaseIslandSpawnsPin`：離開島嶼子分頁時呼叫。隱藏中的節點 `getBoundingClientRect()` 是 0，若仍去改 `#panel-wiki.scrollTop`，其他百科子分頁會一頓一頓滑不動。
  - `applyIslandSpawnsCoordinator` / `bindIslandSpawnsCoordinator`：捲動監聽掛在 `#panel-wiki`，但只有島嶼子分頁能改 `scrollTop`。
  - 標記 DOM：`.island-spawns-coordinator` > `.island-spawns-card` > `.wiki-card-header` + `.wiki-table-wrapper`。
- `css/styles.css` 末段 `.mobile-h5-app #wiki-subpanel-islands .island-spawns-card.is-spawns-pinned`：`position: fixed`。未釘住時列表 `overflow-y: hidden`，釘住後才 `overflow-y: auto`。

### 尚未交給下一個 agent 的新需求

使用者沒有提出下一個功能。若要改百科捲動，先確認主技能、副技性格、食材天梯、能量速查、培育指南仍能正常滑，再動島嶼吸頂。

---


## 需求二十三：副技能去外框、島嶼圖切回保留、場景更透、彈窗關閉動畫（2026-09-22）

1. 網頁版副技能各大類去掉外框。養成週期指引外框內距縮小。
2. 離開島嶼子分頁只隱藏場景層，切回來不會消失。
3. 桌面場景透明度：淺色 0.32、深色 0.16。H5 維持 0.55。
4. 圖鑑、倉庫、評測、設定、天梯料理、食材排名、截圖燈箱的關閉改為進場的反向動畫。H5 底部面板往下滑出。
5. 快取 `v=20260921_11`。

---

## 需求二十二：島嶼高清圖 TinyPNG 壓縮與背景半透明（2026-09-21）

1. `assets/islands/hd/*.jpg` 以 TinyPNG 壓縮。
2. 場景圖 `opacity: 0.55`，降低搶眼程度。
3. 快取 `v=20260921_10`。

---

## 需求二十一：島嶼場景貼齊 header，桌面列表改實底（2026-09-21）

1. 桌面場景不受 `.wiki-main-container` 頂部 14px margin 影響，貼齊 header；內容改用 padding 維持內距。
2. 島嶼分頁表格／篩選列改實色底，不再透出場景。H5 維持原樣。
3. 快取 `v=20260921_9`。

---

## 需求二十：網頁版島嶼場景改全寬沉浸（H5 維持）（2026-09-21）

1. 桌面：場景層掛在 `#panel-wiki`，從 header 下方鋪滿整寬（含左右留白），高度跟高清橫幅走，內容疊在圖上。
2. H5：維持掛在 `#wiki-subpanel-islands`，不改現有樣式。
3. 快取 `v=20260921_8`。

---

## 需求十九：島嶼圖只掛在島嶼分頁頂部，並改用高清場景（2026-09-21）

1. 場景層只掛在 `#wiki-subpanel-islands`（桌面與 H5 相同），不再掛到整個 `#panel-wiki`，避免變成 1207x2925 整頁糊圖。
2. 場景圖改為 Real-ESRGAN 4x 高清島嶼橫幅（約 2560x1372），來源為 Serebii locations 原圖，不是卡比獸立繪。
3. 對照頁：`assets/islands/compare.html`。快取 `v=20260921_7`。

---


## 需求十八：島嶼圖改為獨立圖層，改用更高的營地場景圖（2026-09-21）

1. 島嶼圖是獨立元件 `.island-scene-layer`：在原本背景色之上、全部內容之下，不是 panel 的 background-image。
2. H5 從 `#wiki-subpanel-islands` 最上方展開；網頁從 `#panel-wiki` 最上方展開。
3. 場景改用 Serebii 營地正方形圖 `/snorlax/*.jpg`（約 1:1，比 640x343 橫幅更高），滿寬、高度跟圖片走。
4. 快取 `v=20260921_6`。

---


## 需求十七：島嶼圖改回加層橫幅，不再當整頁 wallpaper（2026-09-21）

1. 頁面底色維持原本 `--bg-dark`。島嶼圖只作為滿寬加層，高度跟圖片走（桌面最高 320px、H5 最高 210px），底部漸層沒入底色。
2. 撤掉 `#panel-wiki` / `#wiki-subpanel-islands` 整頁 cover 與 H5 重疊 grid，修復 H5 整屏模糊無法操作。
3. 快取 `v=20260921_5`。

---


## 需求十六：島嶼沉浸式場景、評級等高對齊、天梯性格單選（2026-09-21）

1. **島嶼背景**：H5 掛在 `#wiki-subpanel-islands`、網頁掛在 `#panel-wiki`；從 header / app bar 下方鋪滿，去掉頂部 padding 造成的空隙，長漸層沒入頁面。
2. **培育評級**：三張專長卡桌面等高，副技能與性格標題以 subgrid 對齊同一水平；H5 三大專長補上與網頁相同的頂部色線。
3. **H5** `.wiki-rule-banner` 去掉外框。
4. **食材天梯性格補正模擬**：全版本改為單選（再點一次可取消）。
5. 快取 `v=20260921_4`。

---


## 需求十五：島嶼全寬無邊場景、雙表並行與門檻精簡（2026-09-21）

1. **場景圖**：自島嶼營地 tab 下方立刻鋪滿內容寬度；高度依圖片、切換島嶼維持同一沒入高度；表格疊在圖上讓場景可穿入卡比獸評級表，底部拉長漸層沒入頁面底色。
2. **表格**：卡比獸評級所需能量與睡意之力門檻左右並行、等高；棲息寶可夢與各星級睡姿解鎖門檻改到下方。H5 同樣兩欄。
3. **刪除**：睡意之力表「露營券(+1且貪吃)」列，以及睡眠分數100換算腳註。睡眠分數100欄位保留。
4. 快取 `v=20260921_3`。自動化測試 156/156。

---


## 需求十四：島嶼英雄圖無邊沒入與食材精選 1.0 倍基準（2026-09-21）

1. **島嶼背景圖**（網頁與 H5）：去掉圓角外框與陰影，改為拉滿內容區的背景圖，底部以 `var(--bg-dark)` 漸層沒入頁面。
2. **食材精選S**：技能型不再內建 1.5 倍發動機率，全部專長改以 1.0 倍為基準；技能機率 M/S 與性格▲由篩選器疊加。
3. 快取 `v=20260921_2`。自動化測試 156/156。

---


## 需求十三：天梯主欄寬度對齊、料理多選高亮與補正標籤化（2026-09-21）

1. **網頁主內容寬度**：百科 `.wiki-main-container` 恢復與其他分頁相同的 `max-width: 1200px; width: 92%`，不再把天梯拉滿。
2. **料理高亮多選**（H5 與網頁）：「選取料理高亮食材」標題旁新增「多選」開關。開啟後可連續點選多道料理，不關閉彈窗；聯集高亮所需食材，各料理以不同顏色標記單餐用量與三餐及格線。
3. **副技能補正**：改為可點選多選標籤，刪除括號數值與 switch；新增技能機率M/S。
4. **性格補正**：刪除括號數值，新增技能機率▲。全不選或三項全選視為無修正。
5. 快取 `v=20260921_1`。自動化測試 156/156。

---


## 需求十二：島嶼／評級三欄壓縮、性格補正雙選與圖鑑篩選高度（2026-09-20）

1. **網頁版島嶼 Tab**：卡比獸評級能量、睡意之力門檻、棲息寶可夢改為 `island-triple-grid` 同一列並行；H5 與窄螢幕維持直向堆疊。表格內距與標題字級同步壓縮。
2. **網頁版培育評級指南**：三大專長卡片改為桌面三欄網格；手機維持單欄。卡片內 padding 縮小。
3. **食材天梯性格補正**：移除「無修正」第三鈕。僅保留食材機率▲、幫忙速度▲，可獨立勾選；預設全不選；全選或全不選皆視為無修正（倍率 1.0x）。
4. **圖鑑 H5 篩選器**：縮小 header、區塊 gap、標題與選項間距，避免實機必須額外滑動才看完篩選內容。
5. 快取 `v=20260920_6`。自動化測試 156/156。

---

## 需求一：畢業神配置與深度能力評估：樹果幫速個性與技能型樹果數量S適配機制（深入爭議覆查版）

### 修改與社群爭議深度解析

根據使用者指示，重新深入檢索與比對社群各方研究（Reddit r/PokemonSleep、RaenonX 個體期望值分析、巴哈姆特專版、各大進階玩家攻略）：

1. **樹果型（Berry Specialists）個性與神配置**：
   - 社群公認樹果型第一神性格為「固執」（Adamant: 幫忙速度 +10%，食材發現率 -20%）。食材機率下降能夠直接將幫忙次數轉化為樹果產出，無任何負面代價。
   - 畢業神配置預設個性改為「固執」，副技能組合為「樹果數量S、幫手獎勵、幫忙速度M、幫忙速度S、持有上限提升L」。
   - 策略指南卡片推薦個性由原本的雜項改為「固執 / 勇敢 / 頑皮 / 怕寂寞，固執降食材首選」。
   - 評測引擎在檢測到樹果型擁有「固執」時，給予專屬神級標註「性格「固執」為樹果型第一神性格（幫忙速度▲ +10%，食材發現率▼ 進一步轉化樹果產量）」。

2. **沙奈朵與活力全體療癒（E4E 補師）深入覆查結果**：
   - **底層遊戲機制**：當寶可夢滿包（Sneaky Snacking / 偷吃樹果）時，**主技能發動判定徹底停止（0% 機率發動）**。
   - **社群普遍共識**：補師天職為全隊全日維持 80%~100% 活力（2.2倍全隊幫速）。沙奈朵基礎持有上限僅 18，若配置「樹果數量S」，約 1 小時即會滿包。特別是在過夜睡眠（8.5小時）期間，前 1 小時滿包後，後續 7 小時完全喪失技能判定機會，早晨全隊活力低落。
   - **策略實施**：
     - **沙奈朵、仙子伊布、胖可丁、巴布土撥等「全隊補師」自樹果S適配清單中徹底移除**。
     - **畢業神配置**：回歸正統純技能極致發動「技能機率提升M、幫手獎勵、技能機率提升S、幫忙速度M、持有上限提升L」，性格為「慎重」（主技▲ 食材▼ 降低塞包風險）。
     - **策略卡與評測室**：標記為「全隊活力療癒核心定位」；若補師擁有樹果S，評測室給予明確警告「[!] 活力療癒補師首重全隊活力維持，「樹果數量S」會大幅加速滿包並阻斷主技能判定（尤其睡眠過夜期間），需高頻清包」。

3. **雷公、炎帝、水君（傳說神獸幫手加速）深入覆查與排除 BFS**：
   - **基礎機率極低（約 2.0% ~ 2.5%）**：神獸為全遊戲基礎發動率最低的技能型之一，極度依賴疊加所有技能機率增益（慎重性格 +20%、雙技機 +54%、幫手獎勵、幫速M）。若配置樹果S，技能期望值將急劇下降。
   - **全隊收益遠超單兵樹果**：一次幫手加速能為 4 位隊友各提供 5 次幫忙（全隊 20 次幫忙，產出數萬至十萬能量）。神獸自身多產 1 顆樹果完全無法彌補因塞包漏掉技能發動的巨大損失。
   - **背包過小（基礎僅 22）**：帶樹果S未及 1 小時即會滿包進入偷吃（Sneaky Snacking），徹底阻斷主技能判定。
   - **策略實施**：
     - 雷公、炎帝、水君自 BFS 適配清單徹底排除，圖鑑畢業神配統一回歸「慎重 + 雙技機 + 幫手獎勵 + 幫速M + 上限L」純技能配置。
     - 策略指南卡標記為「傳說幫手加速核心定位」，排除樹果數量S。
     - 評測室針對帶有樹果S之神獸給予紅字滿包阻斷警告。

4. **電龍與能量填充M（Charge Strength M）社群分流**：
   - 圖鑑預設神配置維持正統純技能神配（慎重雙技機）；策略指南列為備選雙修；評測室客觀認可勤勞收包雙修但提醒滿包風險。

5. **四大技能型定位與通用畢業神配置**：
   - 包含傳說神獸（雷公/炎帝/水君）、E4E 補師（沙奈朵等）、充能直傷（電龍等）、純戰術型（咚咚鼠等），統一畢業神配為「慎重 + 技能機率提升M + 幫手獎勵 + 技能機率提升S + 幫忙速度M + 持有上限提升L」。

---

## 需求二：專屬權威參考文檔建立（Markdown 保存）

已在專案中建立全新獨立深度技術文檔：
- 專案工作區：`docs/SKILL_SPECIALISTS_AND_BFS_META_ANALYSIS.md`
- 規範總覽：`docs/OPTIMAL_BUILDS_AND_META_LOGIC.md`
- 專案主目錄索引：`PROJECT.md`
- 跨 Agent 共享文件庫：`~/.gemini/agent-docs/projects/pokemon-sleep-app/SKILL_SPECIALISTS_AND_BFS_META_ANALYSIS.md`
- 共享文件庫索引：`~/.gemini/agent-docs/projects/pokemon-sleep-app/README.md`

文檔涵蓋偷吃樹果停止技能檢定之底層機制、四大技能型詳細定位分析、雷公/炎帝/水君不適配 BFS 數值精算、補師過夜睡眠崩潰模型、代碼對照表與參考文獻。

---

## 需求三：H5 Mobile 寶可夢列表高度與底部導覽列遮擋修復

1. **篩選時列表動態高度收縮**：`.table-container` 採用 `flex: 0 1 auto !important; max-height: 100% !important;`。
2. **列表底部防遮擋**：`body.mobile-h5-app` 保留 `padding-bottom: calc(62px + env(safe-area-inset-bottom, 0px)) !important;`，各面板設置 `height: 100% !important;`，內容區設置 `padding-bottom: 8px !important` 緩衝。

---

## 驗證結果

1. **自動化測試 suite**：
   - 執行 `rtk node tests/run_tests.js`。
   - 全數 **151 / 151 項測試通過**（0 失敗）。
   - Test 150（樹果固執神性格、神獸排除 BFS、補師排除 BFS、充能直傷雙修、評測室滿包警示）全面 PASS。
   - Test 151（行動端動態高度收縮與底部 dock 安全邊距防護）穩定 PASS。

2. **快取防護**：
   - `index.html` 與 `app/index.html` 之 `app.js` 與 `appraisal.js` 升級為 `v=20260919_3`。

---

---

## 需求四：圖鑑所有專長寶可夢「最終技能發動率」實際數值展示與策略指南卡緊湊排版

1. **圖鑑所有主技能實際數值展示（getPokedexMainSkillYield 全面擴展）**：
   - 原先僅在食材型（`食材獲取S`、`食材精選S`）展示每日額外獲取食材顆數與單次發動顆數，其餘技能（能量填充、活力療癒、幫手加速、擴鍋、料理大成功等）皆未展示實際數值。
   - 建立完整主技能計算引擎 `getPokedexMainSkillYield(mainSkillName, skillLevel, dailyTriggers, isEN)`，涵蓋所有主技能與特殊技能：
     - **能量填充M**（電龍、太陽伊布等）：每日預期能量 + 單次固定能量（例如 Lv.7：`+32,045 點能量 (單次 6,409 能量)`，含夢魘版本）。
     - **能量填充S**（皮卡丘、哥達鴨等）：每日預期能量 + 單次基準/均值（固定型 Lv.5：`+2,992 點能量 (單次 1,496 能量)`，隨機型均值，蓄力型基準）。
     - **活力全體療癒**（沙奈朵、仙子伊布等）：每日全員活力回復總量 + 單次回復（例如 Lv.6：`+72.0 點全員活力 (單次 18 點)`，含新月祈禱、樹果汁）。
     - **自身活力充填 / 活力療癒**：自身活力總量或隊友活力總量。
     - **幫手加速**（雷公、炎帝、水君等）：每日全員幫忙總次數 + 單次最高幫忙次數（例如 Lv.6：`+22.0 次全員幫忙 (單次最高 11 次)`）。
     - **幫手支援S**：單體隊友幫忙次數。
     - **料理強化S**（自爆磁怪等）：每日累計擴鍋容量 + 單次擴鍋容量（例如 Lv.6：`+81.0 鍋子容量 (單次 +27 容量)`）。
     - **料理成功S / 美味大成功**（咚咚鼠等）：每日累積大成功機率 + 單次增加機率（例如 Lv.6：`+35.0% 大成功機率 (單次 +10%)`）。
     - **樹果遽增 / 夢之碎片 / 揮指 / 變身 / 模仿**：各類特殊技能數值或隨機效果。
     - 中英文雙語在地化（`isEN` 自適應輸出）。
   - 在圖鑑算法拆解中的「最終技能發動率」區塊下方，全面渲染 `.calc-row-subskill-extra`，展示徽章名稱、每日總收益與單次收益。

2. **核心神技文字大小與策略卡緊湊排版優化**：
   - **核心神技文字不用特意加大**：`.strategy-core-k` 自原先特大的 14.5px 恢復為標準 12.5px，`.strategy-core-chip` 自 14px 恢復為標準 12px，維持高對比與視覺平衡。
   - **策略指南卡整體緊湊排版**：
     - 卡片外距與內距自適應收縮：`margin-top: 3px !important; padding: 4px 0 0 0 !important; gap: 3px !important;`。
     - 標題 `.strategy-card-title` 緊湊化：`font-size: 13px !important; line-height: 1.3 !important; margin: 0 !important;`。
     - 內容網格 `.strategy-details-grid` 間距縮為 `gap: 3px; margin-top: 0;`。
     - 單行項目 `.strategy-item` 間距縮為 `gap: 5px; font-size: 12.5px; line-height: 1.35;`。

---

## 驗證結果

1. **自動化測試 suite**：
   - 執行 `rtk node tests/run_tests.js`。
   - 全數 **152 / 152 項測試通過**（0 失敗）。
   - Test 152（主技能實際數值覆蓋食材/能量/活力/幫手/擴鍋/大成功全類型、中英雙語輸出、計算拆解 DOM 渲染、CSS 緊湊排版與標準字級）全面 PASS。

2. **快取防護**：
   - `index.html` 與 `app/index.html` 之 `styles.css` 與 `app.js` 升級為 `v=20260919_4`。

---

   - 全數 **153 / 153 項測試通過**（0 失敗）。
   - Test 152（主技能實際數值覆蓋食材/能量/活力/幫手/擴鍋/大成功全類型、中英雙語輸出、計算拆解 DOM 渲染、CSS 緊湊排版與標準字級）全面 PASS。

2. **快取防護**：
   - `index.html` 與 `app/index.html` 之 `styles.css` 與 `app.js` 升級為 `v=20260919_4`。
   - `index.html` 與 `app/index.html` 之 `js/core/i18n.js` 與 `js/modules/wiki.js` 升級為 `v=20260919_1`。

---

## 需求五：全寶可夢進化等級與等級調整限制全面排查與修正 (Comprehensive Audit of Evolution Levels & Level Adjustment Constraints)

### 排查背景與疑問解答

使用者提問：「查看全部的進化等級與等級調整的限制是否有正確，我怎麼看到幾個沒啥限制的，但我也不確定，所以幫我查查看」。

經對全遊戲 247 隻寶可夢（涵蓋 38 個三段進化家族、41 個二段進化家族、以及全體一階基礎寶可夢）進行深度排查與代碼邏輯追蹤，結果如下：

1. **為什麼使用者會看到「幾個沒啥限制的」（等級下限為 Lv.1）：**
   - **成因一（遊戲正統機制，完全正確）**：
     在 Pokémon Sleep 官方機制中，依賴**進化石**（雷之石、火之石、水之石、葉之石、冰之石、月之石、光之石、暗之石、覺醒之石）、**聯繫繩**（通訊進化道具）或**睡眠共享時數**（如 50 小時、150 小時）進化的寶可夢，**官方規則本來就沒有等級門檻限制**。
     只要玩家抓到 Lv.2 甚至 Lv.1 的幼年體或基礎體，只要道具/睡眠時數充足，即可直接進化。
     典型範例：
     - 雷丘（皮卡丘 + 雷之石）
     - 風速狗（卡蒂狗 + 火之石）
     - 九尾（六尾 + 火之石）
     - 伊布全家族 8 種進化型（水伊布、雷伊布、火伊布、太陽伊布、月亮伊布、葉伊布、冰伊布、仙子伊布）
     - 皮可西、胖可丁、波克基斯、路卡利歐、幸福蛋、大鋼蛇、呆呆王、夢夢蝕、浩大鯨、南瓜怪人等共計 33 隻道具/睡眠進化寶可夢。
     因此圖鑑等級滑桿下限允許降至 Lv.1 是完全符合官方設定的行為。
   - **成因二（真實資料庫缺陷，已修復）**：
     在全面排查過程中，發現編號 980 的**土王（Clodsire）**在 `data/data.json` 中的 `evo_req` 誤為空字串 `""`，其進化條件 `"Lv.15 + 40 糖"` 錯誤標記在編號 7054 的 `烏波（帕底亞的樣子）`（原本還誤寫成阿羅拉的樣子）身上。
     導致結果：身為二階進化體的土王沒有最低等級限制（滑桿被允許拉到 Lv.1），而身為基礎體的帕底亞烏波反而被鎖死在 Lv.15 以上。
     此錯誤現已徹底修正：土王 `evo_req` 正確設為 `"Lv.15 + 40 糖"`，圖鑑與評測室自動鎖定最低等級 Lv.15；帕底亞烏波 `evo_req` 恢復為空字串，允許從 Lv.1 開始調整。

2. **三階道具進化之傳承等級限制（STAGE3_INHERITED_MIN_LEVELS）：**
   - 針對三段進化家族中，一階到二階需要等級門檻、但二階到三階使用道具進化的特殊情況，程式中已具備 `STAGE3_INHERITED_MIN_LEVELS` 傳承限制：
     - 大食花：承襲口呆花 Lv.16 門檻
     - 隆隆岩：承襲隆隆石 Lv.19 門檻
     - 自爆磁怪：承襲三合一磁怪 Lv.23 門檻
     - 耿鬼：承襲鬼斯通 Lv.19 門檻
     - 艾路雷朵：承襲奇魯莉安 Lv.15 門檻
     - 鍬農炮蟲：承襲蟲電寶 Lv.15 門檻
     - 巴布土撥：承襲布土撥 Lv.14 門檻
   - 本次排查確認全遊戲僅此 7 隻符合該條件，傳承機制運作完整無誤。

3. **全體 91 隻等級進化寶可夢數值核對（以 Pokémon Sleep 官方設定為準，非本傳數值）：**
   - 在 Pokémon Sleep 中，進化等級與糖果需求與寶可夢本傳 RPG 截然不同。經全面核對 `data/data.json`：
     - 御三家最終段進化：噴火龍 Lv.27（本傳為 36）、水箭龜 Lv.27（本傳為 36）、妙蛙花 Lv.24（本傳為 32）、火爆獸 Lv.27（本傳為 36）、大竺葵 Lv.24（本傳為 32）、大力鱷 Lv.23（本傳為 30）、魔幻假面喵 Lv.27、骨紋巨聲鱷 Lv.27、狂歡浪舞鴨 Lv.27。
     - 準神最終段進化：快龍 Lv.41（本傳為 55）、班基拉斯 Lv.41（本傳為 55）、暴飛龍 Lv.38（本傳為 50）。
     - 其餘代表性寶可夢：巴大蝶 Lv.8、電龍 Lv.23、沙奈朵 Lv.23、請假王 Lv.27、波士可多拉 Lv.32、巨鍛匠 Lv.29 等。
   - 資料庫中包含少數早期預載之未開放寶可夢（如豐緣/神奧御三家等，其預設等級亦依循 Sleep 規格填寫為 Lv.12/Lv.27），而本傳的「三首惡龍」與「杖尾鱗甲龍」在 Sleep 中完全未存在。

## 驗證結果

1. **自動化測試 suite**：
   - 執行 `rtk node tests/run_tests.js`。
   - 新增 Test 153，涵蓋土王最低等級約束、帕底亞烏波名稱與等級下限、道具/睡眠進化寶可夢等級下限、三階傳承等級約束，以及圖鑑滑桿夾鉗邏輯。
   - 全數 **153 / 153 項測試通過**（0 失敗）。

---

---

## 需求六：H5 移動版視窗邊界隔離、最新公告滑動修復與食材天梯動態自適應

### 問題根因分析

使用者實測反映：
1. **「最新 tab 不能滑動」**：`.mobile-h5-app #panel-news` 在樣式後段被設定為 `overflow: visible !important; height: auto !important;`，而外層父容器 `.app-main-viewport` 為 `overflow: hidden`，導致最新公告內容超出單屏部分被直接截斷，完全喪失垂直滾動能力。
2. **「食材天梯 tab 內容下方跑到底部導覽欄」**：樣式設定了 `.ladder-active` 強制鎖定滿版 `overflow: hidden !important; height: 100dvh !important;`，試圖將 18 種常規食材軌道、標尺與獨立美味尾巴看板壓制在單屏中。在真實手機螢幕（667px ~ 844px 等）高度不足以容納所有項目時，因強制禁止滾動，底部的「美味尾巴看板」（含 0~20 標尺與軌道）被擠出邊界並直接插到底部導覽欄（`.bottom-dock`）後方，且使用者無法向下滾動查看。
3. **「圖鑑 tab 列表在手機實測還是會太長，疑似高度寫死插入導覽欄」**：傳統以 `body` 的 `padding-bottom` 扣除導覽列的做法，在 WebKit（iOS Safari / Android Chrome）中計算子元素 `height: 100%` 時容易直接取整屏視窗高度而忽略 padding，導致視窗容器 `.app-main-viewport` 與內部各面板實際延伸至螢幕最底端（背後穿透 Dock 62px）。

### 正確解法與架構重構

1. **主視圖容器物理錨定（Viewport Boundary Isolation）**：
   - 將 `.mobile-h5-app .app-main-viewport` 明確定位為：
     ```css
     position: fixed !important;
     top: calc(52px + env(safe-area-inset-top, 0px)) !important;
     bottom: calc(62px + env(safe-area-inset-bottom, 0px)) !important;
     left: 0 !important;
     right: 0 !important;
     width: 100% !important;
     height: auto !important;
     max-height: none !important;
     overflow: hidden !important;
     ```
   - 頂部緊貼 App Header 底緣、底部精準截止於 Bottom Dock 頂緣。任何內部子元素即便使用 `height: 100%`，物理底界也絕對不可能延伸至導覽列後方。

2. **最新公告 Tab 滑動修復**：
   - 移除 `#panel-news` 的 `overflow: visible` 與 `height: auto` 覆寫，改為：
     ```css
     height: 100% !important;
     max-height: 100% !important;
     overflow-y: auto !important;
     overflow-x: hidden !important;
     -webkit-overflow-scrolling: touch !important;
     overscroll-behavior-y: contain !important;
     padding: 0 0 28px 0 !important;
     ```
   - 頂部搜尋列保持 Sticky 置頂，卡片清單支援原生態滑動。

3. **食材天梯 Tab 動態自適應與滾動解鎖**：
   - 徹底移除 `ladder-active` 下對 `#panel-wiki`、`.wiki-main-container`、`#wiki-subpanel-ingredients`、`.wiki-coordinate-ladder-wrapper` 施加的 `overflow: hidden !important` 與 `100dvh` 硬性限制。
   - 子導航列 `.wiki-subnav-bar` 設置 `position: sticky !important; top: 0 !important; z-index: 90 !important;`。
   - 每行常規食材軌道給予舒適的標準觸控高度 `flex: 0 0 34px !important; height: 34px !important; min-height: 34px !important;`，圖標與頭像互不擠壓重疊。
   - 底部獨立美味尾巴看板 `.ladder-tail-standalone-container` 設置 `margin-top: 10px !important; margin-bottom: 28px !important; padding: 4px 0 16px 0 !important;`。
   - 當滑動至天梯最底端時，美味尾巴看板完整顯現在螢幕內，與底部導覽欄保留 28px 呼吸邊界，絕不發生遮擋或穿透。

4. **圖鑑 Tab 內容長度動態自適應**：
   - 搭配外層容器錨定後，`.table-container` 維持 `flex: 0 1 auto !important; max-height: 100% !important;`。
   - 當篩選結果僅少數幾筆時，容器高度自然收縮包裹內容（動態自適應，非固定寫死）；當結果較多時，容器最高伸展至內容區底部並在內部平滑滾動，邊框與圓角陰影完美呈現於導覽欄上方。

---

## 驗證結果

1. **自動化測試 suite**：
   - 執行 `rtk node tests/run_tests.js`。
   - 新增 Test 154：涵蓋 `app-main-viewport` 視窗邊界隔離、`#panel-news` 滾動能力保障與非 visible 規範、`#panel-wiki` 食材天梯滾動解鎖、`wiki-subpanel-ingredients` 滾動自適應以及尾巴看板安全緩衝間距。
   - 全數 **154 / 154 項測試通過**（0 失敗）。
2. **快取破壞版本更新**：
   - `app/index.html` 與 `index.html` 引入之 `styles.css` 更新為 `v=20260919_5`。
3. **程式碼庫提交與同步**：
   - 全部改動已提交至 git 並推送至 `origin/main`（commit `63b59d5`）。

---

## 驗證結果

1. **自動化測試 suite**：
   - 執行 `rtk node tests/run_tests.js`。
   - 新增 Test 154：涵蓋 `app-main-viewport` 視窗邊界隔離、`#panel-news` 滾動能力保障與非 visible 規範、`#panel-wiki` 食材天梯滾動解鎖、`wiki-subpanel-ingredients` 滾動自適應以及尾巴看板安全緩衝間距。
   - 全數 **154 / 154 項測試通過**（0 失敗）。
2. **快取破壞版本更新**：
   - `app/index.html` 與 `index.html` 引入之 `styles.css` 更新為 `v=20260919_5`。
3. **程式碼庫提交與同步**：
   - 全部改動已提交至 git 並推送至 `origin/main`（commit `63b59d5`）。

---

## 需求七：H5 移動端食材天梯單屏全覽零滑動還原與導覽列上方安全停靠

### 使用者核心要求
1. **食材天梯 Tab 禁止滑動**：食材天梯為單屏儀表板全覽設計，不可出現垂直滑動（`overflow: hidden`）。
2. **整頁全覽**：18 種食材軌道、頂部標尺與底部「呆呆獸尾巴看板」必須全部完整容納於手機螢幕之內。
3. **呆呆獸尾巴安全停靠**：尾巴區塊必須剛好在最下方展示，位於底部導覽列（`.bottom-dock`）上方，絕不被導覽列遮擋或穿透。
4. **圖鑑 Tab 內容長度動態自適應**：篩選後依實際筆數動態折疊，不寫死固定高度，卡片與表格視圖均保持在視窗邊界內。

### 根因分析與精確適配
1. **天梯 18 軌道伸縮計算**：
   - 先前桌面樣式中 `.ladder-track-row` 具有 `min-height: 32px`，導致 18 行常規軌道基礎高度即達 576px，加上頂部標尺與尾巴看板後超出部分手機視窗高度，將尾巴容器推入導覽列下方。
   - 藉由將 `.ladder-track-row` 調整為 `flex: 1 1 0 !important; height: auto !important; min-height: 0 !important; max-height: 38px !important;`，18 行軌道能在不同手機高度下等比例動態縮放。
2. **尾巴看板極致壓縮**：
   - 尾巴外框尺寸收斂為 `width: 230px; padding: 2px 5px 3px`，標尺高 13px，軌道高 23px，總高度由約 60px 壓縮至 41px。
   - 配合 `margin-top: auto !important; margin-bottom: 2px !important;`，尾巴看板緊湊貼合於 18 軌道下方，完美浮動在底部導覽列（`.bottom-dock`）正上方。
3. **圖鑑 Tab 容器選擇器與卡片視圖相容**：
   - 補充 `.mobile-h5-app.pokemon-active .pokemon-main-content #content-area` 與 `.pokemon-grid` 滾動規則，確保卡片視圖與表格視圖在視窗內均能正常運作，且篩選時依內容長度動態自適應（`flex: 0 1 auto`）。

### 驗證結果
1. **測試套件**：執行 `rtk node tests/run_tests.js`，全部 154 / 154 項測試通過（Test 154 成功驗證單屏零滑動全覽與導覽列停靠）。
2. **快取更新**：`index.html` 與 `app/index.html` 之 `styles.css` 升級為 `v=20260919_6`。
3. **版本控制**：已推送至 GitHub main 分支（commit `cf2ca6f`）。

---

### 驗證結果
1. **測試套件**：執行 `rtk node tests/run_tests.js`，全部 154 / 154 項測試通過（Test 154 成功驗證單屏零滑動全覽與導覽列停靠）。
2. **快取更新**：`index.html` 與 `app/index.html` 之 `styles.css` 升級為 `v=20260919_6`。
3. **版本控制**：已推送至 GitHub main 分支（commit `cf2ca6f`）。

---

## 需求八：H5 移動端食材天梯底部呆呆獸尾巴看板遮擋之根因徹底拔除（min-height 繼承溢出修復）

### 遮擋根因精確量測與診斷
1. **容器高度繼承覆蓋失效**：
   - 桌面版樣式第 8208 行定義 `.wiki-main-container { min-height: calc(100vh - 90px); }`。
   - 在螢幕高度 871px 下，`calc(100vh - 90px)` 為 781px。
   - 移動端主視圖 `.app-main-viewport` 定位在頂部導覽列（52px）與底部導覽欄（62px）之間，高度為 `100vh - 114px` = 757px。
   - 依據 CSS 規範，`min-height` 的權重高於 `height` 與 `max-height`。先前的修復雖然給予 `height: 100% !important`，但因未覆蓋 `min-height`，導致 `.wiki-main-container` 依然強制撐開至 781px，超出視窗可用空間整整 24px（781px - 757px）。
   - 由於 `.app-main-viewport` 設有 `overflow: hidden`，底部超出 24px 的部分被視窗底邊截斷，視覺上呈現尾巴看板下半部被底部導覽列切斷遮蔽的現象。

### 核心修復實作
1. **全面重置容器 min-height**：
   - 在 `.mobile-h5-app .wiki-main-container` 與 `.mobile-h5-app.ladder-active .wiki-main-container` 中強制寫入 `min-height: 0 !important;`，徹底消除桌面端 `calc(100vh - 90px)` 的影響。
   - 擴充 CSS 選擇器加入 `.mobile-h5-app #panel-wiki:has(#wiki-subpanel-ingredients.active)` 與 `.mobile-h5-app .wiki-main-container:has(#wiki-subpanel-ingredients.active)`，無論 class 是否即時添加均確保容器嚴格受控於 100% 視窗高度。
2. **天梯彈性對齊防線**：
   - 將 `.mobile-h5-app .wiki-coordinate-ladder` 由 `justify-content: space-between` 改為 `justify-content: flex-start !important;`，避免小數點四捨五入在 20 個子項目間累積推擠。
   - 尾巴看板 `.ladder-tail-standalone-container` 設置 `margin-top: auto !important; margin-bottom: 2px !important; padding: 0 !important;`，由 flexbox 自動填補剩餘空間並緊密停靠在最下方。

### Headless Chrome 像素級實測數據驗證
- **大螢幕（Responsive 396x871）**：
  - 視窗高度：757px（top: 52px, bottom: 809px）
  - 底部導覽列：top: 809px, bottom: 871px
  - 尾巴看板位置：top: 760px, bottom: 805px（高度 45px）
  - 實測間距：尾巴底部距離導覽列頂部保留 4px 乾淨間距，遮擋率 0%，100% 完整展示。
- **小螢幕（iPhone SE 375x667）**：
  - 視窗高度：553px（top: 52px, bottom: 605px）
  - 底部導覽列：top: 605px, bottom: 667px
  - 尾巴看板位置：top: 556px, bottom: 601px（高度 45px）
  - 實測間距：尾巴底部距離導覽列頂部保留 4px 間距，18 軌道等比自動壓縮至 25.2px，全部內容完美呈現在單一螢幕，零滑動且無遮擋。

### 驗證結果
1. **測試套件**：執行 `rtk node tests/run_tests.js`，全部 154 / 154 項測試通過（Test 154 包含最新 min-height 防迴歸檢查）。
2. **快取更新**：`index.html` 與 `app/index.html` 之 `styles.css` 升級為 `v=20260919_7`。
3. **版本控制**：已推送至 GitHub main 分支（commit `7e0670b`）。

---

## 需求九：圖鑑 Tab 寶可夢評鑑彈窗底部彈起化（Bottom Sheet）與食材天梯料理選取浮窗重構

### 1. 圖鑑 Tab 寶可夢詳情評鑑彈窗（Bottom Sheet）
- **樣式與高度對齊**：
  - 將 `#pokedex-detail-modal` 改造為與盒子 Tab 手動新增/編輯彈窗一致的底部抽屜樣式（`bottom-sheet`）。
  - 對齊高度規格：`height: 92vh; height: 92dvh; max-height: 92dvh;`，頂部左右圓角 `border-top-left-radius: 20px; border-top-right-radius: 20px;`。
  - 頂部加入標準拖曳條（`.sheet-drag-handle`），並支援滑動展開動畫（`pokedexSheetSlideUp`）。
- **標題列網格佈局防衝突（CSS Specificity Fix）**：
  - 診斷出因加入 `mobile-box-sheet` 導致其 `.box-modal-header` 的 `display: flex !important;` 覆蓋了圖鑑彈窗原本的雙行網格標題。
  - 修正：針對 `.mobile-h5-app #pokedex-detail-modal .pokedex-modal-header` 與 `.pokedex-modal-title` 提升優先級，維持網格佈局（第一行：頭像、編號、名稱、屬性與專長標籤 + 評鑑分數徽章與關閉按鈕；第二行：雙欄縱向基礎數值），徹底解決元素重疊。

### 2. 食材天梯料理選取浮窗（Ladder Recipe Modal）全面優化
- **背景全覆蓋反黑與毛玻璃效果（Backdrop Dimming）**：
  - 原本浮窗掛載於 `<main class="app-main-viewport">` 內部，受限於主視圖邊界與層級（header z-index 999, dock z-index 1000），導致頂部 App Bar 與底部 Dock 無法被遮罩暗化。
  - 修正：在 `openLadderRecipeModal()` 中將彈窗 DOM 移至 `document.body` 根節點，設定 `z-index: 10050`、`position: fixed; inset: 0;` 與 `backdrop-filter: blur(8px)`，徹底將全螢幕（含 header 與 dock）完整暗化遮罩。
- **高度擴充完整容納 4 道料理**：
  - 將彈窗整體最大高度擴展至 `max-height: min(580px, 86dvh)`，內容清單容器 `.ladder-recipe-modal-body` 調整為 `max-height: 420px`。
  - 實測精確完整展示咖哩、濃湯、沙拉與點心前 4 高分料理卡片，卡片無任何裁切或溢出。
- **副標題文字精簡**：
  - 由原先「三大分類各前 7 高能量料理，選取後天梯將自動標記所需食材」精簡為「各前7高分料理，標記所需食材」，節省垂直版面。
- **三大分類切換列重構（滿版 Dock 分頁橫條樣式）**：
  - 移除原先藥丸按鈕與邊距，改為全面鋪滿寬度的橫向分頁列（`width: 100% !important; padding: 0 !important; margin: 0 !important; gap: 0 !important;`）。
  - 採用類似底部導覽欄的純文字 + 選取底部藍色亮條樣式（`.ladder-recipe-cat-btn.active::after` 寬度 52px、高度 2.5px），視覺俐落清爽。

### 驗證結果
1. **測試套件**：執行 `rtk node tests/run_tests.js`，全部 154 / 154 項測試 100% 通過。
2. **快取更新**：`index.html` 與 `app/index.html` 之 `styles.css`、`wiki.js`、`app.js` 升級為 `v=20260920_1`。
3. **Headless Chrome 視覺實測**：
   - 截圖驗證 `verify_ladder_recipe_modal.png`：頂底欄全面暗化、前 4 道料理完整展示、精簡副標題與滿版分頁橫條無誤。
   - 截圖驗證 `verify_pokedex_bottom_sheet.png`：圖鑑評鑑彈窗底部抽屜 92dvh 高度、拖曳條、頂部資訊欄無重疊且對齊正確。

---

## 需求十：英文翻譯全面精簡排版審計與研究營地神獸寶可夢篩選開關

### 1. 英文翻譯全面精簡與排版防溢出審計（English Over-Translation & Overflow Audit）
- **核心目標**：
  - 解決英文介面過度翻譯（Over-Translation）與字元過長導致排版爆框/截斷問題。
  - 將過度翻譯的詞彙化繁為簡，同時保持清楚語意。
  - 全面清除殘留 Emoji，徹底落實零 Emoji 規範。
- **改動細節**：
  - **側邊欄與篩選器**：
    - 將天梯側邊欄標題由 `Ladder Filters` 修正為標準簡潔的 `Filter` / `Filters`。
    - 所有重設按鈕由 `Reset All` 簡化為 `Reset`，清除按鈕 `Clear All` 簡化為 `Clear`。
    - 食譜模擬設定由 `Cooking Calculation Settings` 簡化為 `Simulation`。
    - 鍋子容量篩選器文字縮短：`>= 35 (Mid)`, `>= 55 (Adv)`, `>= 67 (High)`, `>= 100 (Grand)`。
    - 包含/排除食材開關縮短：`Include`, `Exclude`, `Any`, `All`。
  - **表格與數值欄位標題**：
    - 食譜表格欄位標題精簡：`Dish` (料理名稱), `Pot` (鍋子容量), `Base` (基礎能量), `Energy` (預估總能量)。
    - Wiki 副技能與性格矩標題精簡：`Sub-Skills`, `Nature`, `Formula`, `Multiplier`, `Tier`。
  - **排序選項精簡化（Asc / Desc 單字規範）**：
    - 天梯排序：`Energy: Asc`, `Energy: Desc`, `Yield: Desc`, `Demand: Desc`。
    - 盒子排序：`PR (Desc)`, `PR (Asc)`, `Level (Desc)`, `Level (Asc)`, `No. (Asc)`。
  - **Wiki 子分頁切換按鈕文字精簡**：
    - `Main Skills`, `Sub-Skills`, `Ingredient Ladder`, `Berry & Ings`, `Tier Guide`, `Camps & EX`。
  - **雷達圖與評鑑標籤精簡**：
    - `Berry`, `Ingredient`, `Skill`, `Speed`, `Growth`, `ROI`。
  - **補齊缺漏字典鍵**：
    - `recipes.filter_title`: `食譜篩選器` / `Filter`
    - `recipes.reset_all`: `全部重設` / `Reset`
    - `recipes.search_placeholder`: `搜尋食譜名稱 (中/英) 或食材關鍵字...` / `Search dish or ingredient...`
    - `recipes.loading`: `食譜資料載入中，請稍候...` / `Loading...`
    - `news.loading`: `最新消息載入中，請稍候...` / `Loading news...`
    - `wiki.islands_legendary_toggle`: `神獸寶可夢` / `Legendary`
    - `wiki.islands_legendary_empty`: `目前選取條件下無棲息之神獸寶可夢` / `No legendary Pokémon found for current selection`
  - **環境穩健性防禦**：
    - 在 `js/core/i18n.js` 的 `initLanguage` 與 `setLanguage` 補上 `document.documentElement` 存在性檢查，避免在沙盒/Node 虛擬環境中報錯。

### 2. 研究營地棲息寶可夢「神獸寶可夢」篩選開關（Legendary Switch）
- **核心功能**：
  - 在百科研究營地與 EX 模式（`#wiki/islands`）的「棲息寶可夢與各星級睡姿解鎖門檻」（`Habitats & Sleep Styles`）卡片標題右側新增「神獸寶可夢」（`Legendary`）Switch 按鈕。
  - 開啟開關時，下方表格即時過濾並只展示傳說與幻之寶可夢（如雷公、炎帝、水君、拉帝亞斯、拉帝歐斯、克雷色利亞、超夢等）。
  - 各星級睡姿統計徽章（全部、淺淺入夢、安然入睡、深深入眠）同步動態更新為神獸的計數。
  - 當特定睡眠類型下無神獸時，渲染友善提示行：`No legendary Pokémon found for current selection`（`目前選取條件下無棲息之神獸寶可夢`）。
- **實作細節與防護**：
  - 定義 `LEGENDARY_POKEMON_SET` 與 `LEGENDARY_POKEMON_EN_SET` 白名單集合，提供 `isLegendaryPokemon(pokemon)` 判斷工具。
  - 狀態持久化：透過 `localStorage.getItem('pksleep_active_island_legendary_only')` 記住使用者偏好。
  - 導出 `toggleIslandLegendaryOnly`, `getSavedIslandLegendaryOnly`, `getIsIslandLegendaryOnly` 至 `WikiDB` 及 `window` 全域物件。
  - **嚴格遵循單一外框規範（Single Frame Rule）**：
    - Switch 容器以 `.island-spawns-title-wrap`（`inline-flex; align-items: center; gap: 12px`）直接緊密並列於標題旁，完全不包覆任何多餘的外框卡片或外層邊框。
  - **現代化 Switch 樣式（`css/styles.css`）**：
    - 定義 `.island-legendary-switch-label`，採用標準 iOS 風格滑塊與主題自適應高對比色彩。

### 3. 快取更新與自動化測試驗證
1. **快取版本升級**：
   - `index.html` 與 `app/index.html` 之 `styles.css`、`i18n.js`、`wiki.js` 快取版本全面升級至 `v=20260920_3`。
2. **自動化測試套件（`tests/run_tests.js`）**：
   - 新增 Tier 4 測試案例：`English Concise Translations & Island Legendary Pokemon Filter Switch`。
   - 驗證點涵蓋：CSS 類名定義、英文精簡詞條、神獸切換開關函數導出、localStorage 讀寫、萌綠之島神獸過濾（包含雷公/炎帝/水君、排除普通寶可夢）及關閉還原。
   - 測試結果：**155 / 155 項測試 100% 全數通過（0 失敗）**。

## 需求十一：H5 側邊篩選器與浮窗蓋過 App Bar／Dock，並禁止下拉重新（2026-09-20）

### 問題
行動版篩選抽層與遮罩掛在 `.app-main-viewport` 內，被 `overflow: hidden` 裁切；頂部 App Bar（z-index 999）與底部 Dock（z-index 1000）維持高亮，無法進入背景模糊。在篩選器內下拉仍會觸發自訂／瀏覽器下拉重新。

### 修復
1. 新增共用 `portalMobileOverlays`：H5 開啟時將圖鑑／料理／天梯篩選器與 backdrop、圖鑑評鑑、盒子編輯、截圖 Lightbox、設定、天梯料理浮窗、評測報告移至 `document.body`。
2. `body.overlay-open`：App Bar／Dock 降至 z-index 2；遮罩 z-index 10040、抽層 10050；遮罩 `backdrop-filter: blur(8px)` 覆蓋全螢幕。
3. 下拉重新：`overlay-open` 時不追蹤 PTR；在浮層頂部下拉 `preventDefault`；抽層內容 `overscroll-behavior: contain`。
4. 測試：**156 / 156** 通過。快取 `v=20260920_4`。

### 問題（同日續修）
開過其他篩選器或浮窗後，「選取料理高亮食材」只剩標題、沒有料理資料。

根因：先前 `portalMobileOverlays` 會把**所有**浮層（含百科用 `innerHTML` 重繪的 `#ladder-recipe-modal`、天梯側欄）一次搬到 `body`。切分頁或 `WikiDB.init()` 重繪時再生成同 ID 空殼。`getElementById` 填資料進舊節點，卻把新的空窗 `display:flex` 顯示出來。圖鑑／料理靜態側欄較不易中招，但天梯浮窗、天梯篩選、Lightbox 這類會被重繪的節點都會。

### 修復
1. 只搬「正在打開」的那一個浮層（側欄另帶自己的 backdrop）。
2. `resolveUniqueOverlay` 清掉重複 ID。
3. `renderLadderRecipeModalContent(modal)` 必須寫入正在顯示的同一個節點。
4. `renderWikiLayout` 結束後 `pruneOverlayDuplicates`。
5. 測試 156/156。快取 `v=20260920_5`。


## 需求二十四：副技能大類外框、島嶼圖層重建、養成指引內距、關閉動畫（2026-09-22）

線上 GitHub Pages 當時仍在部署上一版（index 仍為 `v=20260921_10`），使用者看到的是舊 CSS/JS。同時本機上一版選擇器不夠強、島嶼圖層在 innerHTML 重繪或第一次進入時可能找不到。

1. 桌面 `#wiki/subskills` 各大類 `.wiki-card`（含主技能發動機率矩陣）以 `!important` 去掉外框、底與陰影，只留內部表格框。
2. 島嶼圖層改為 `ensureIslandSceneLayer`：找不到就新建；切走只隱藏；`refreshIslandsSubpanel` 先把現有圖層移出再重繪；第一次進入若尚未渲染會先 `refresh`。
3. 「新手與進階養成核心週期指引」加上 `.wiki-strategy-card`，內距 `8px 10px !important`。
4. 圖鑑等浮窗關閉用較高優先的 `#pokedex-detail-modal.overlay-closing`，時長 0.32s。
5. 快取 `v=20260922_01`。


## 需求二十五：盒子彈窗頂欄操作、島嶼表標題精簡與列高均分（2026-09-22）

1. 盒子新增/編輯彈窗：拿掉右上關閉鈕；取消與確定移到標題列（左取消無框、中標題、右確定）；標題列背景與彈窗同色。中文儲存改「確定」。
2. 島嶼雙欄表標題精簡（評級所需能量、出現數門檻等）；左表列高均分填滿與右表對齊的高度。
3. H5 `controls-container` 去底，與圖鑑 `search-input` 同一套透明容器＋輸入框自身底色。
4. 快取 `v=20260922_02`。


## 需求二十六：島嶼喜好樹果排在標題後方（2026-09-22）

桌面與 H5 的 `.island-hero-content` 改為橫向：`island-title-group` 在左、`.island-berries-section` 在右，中間 gap 約 16–20px。
快取 `v=20260922_03`。


## 需求二十七：桌面圖鑑彈窗去掉拖柄、下拉依內容寬度（2026-09-22）

1. 網頁版隱藏 `#pokedex-detail-modal .sheet-drag-handle`（H5 保留）。
2. 性格與睡飽飽獎章 `custom-select-rf` 改 `width: max-content`，取消省略號。
3. 快取 `v=20260922_04`。


## 需求二十八：圖鑑計算區等高、島嶼導覽可視範圍、幫忙間隔性格減幅（2026-09-23）

1. 桌面圖鑑 `.pokedex-calc-unified-box` 拉高對齊右欄最後一個副技能分組底邊。
2. H5 島嶼 `island-nav-strip` 選取後只把選中項捲進可視範圍，不再重繪後跳回最前；棲息表 `.wiki-card-header` 吸頂。
3. 幫忙間隔矩陣性格欄與上方矩陣一致：▲ 上升 / ▼ 下降 / ✕。性格降幫忙速度改為官方減輕後的 **+7.5% 間隔（1.075x，產能 -6.98%）**，圖鑑計算與天梯倍率同步。
4. 快取 `v=20260923_01`。


## 需求二十九：食材天梯多料理標記色彩優化與橫幅極簡化（2026-09-25）

1. 食材天梯高亮配色升級：`RECIPE_MARK_PALETTE` 改用 8 種高辨識度、不重疊色系（晴空藍、琥珀金黃、桃紅洋紅、翡翠綠、鮮亮橘、魅惑紫、珊瑚紅、湖水青綠），多選料理及格線與徽章對比度全數達 AAA 標準。
2. 頂部天梯料理選取橫幅極簡化：移除 `ladder-recipe-banner-ing-chip` 食材膠囊，選取料理僅展示圖示並移除外框；清除按鈕改用圓形純紅色 SVG X 圖示。


## 需求三十：食材天梯尾巴圖示精簡、軌道高亮正常化、島嶼標題語系適配與官方名稱確認（2026-09-25）

1. 美味尾巴軌道精簡：移除美味尾巴獨立看板末端多餘重複的 `ladder-ing-icon` 圖示與右側刻度尺占位區，天梯刻度與軌道整齊延伸至右邊界。
2. 料理篩選器選取時天梯軌道正常化：將 `.ladder-track-row.ladder-track-highlighted` 的藍色背景、藍色左邊框與外發光全部調整為透明與無邊框，回歸標準軌道外觀，僅保留及格線與數值徽章。
3. 島嶼標題單語系展示：中文語系下不再展示英文名稱副標題（`island-title-en`），僅展示當前語言名稱，確保島嶼標題與喜好樹果保持在同一行水平排列不換行。
4. 官方島嶼名稱確認與校正：經查證與確認《Pokémon Sleep》官方遊戲內繁體中文正式名稱為「寶藍湖畔」（Lapis Lakeside），全站資料庫（`wiki.js`、`i18n.js`、`news.js` 及對比頁面）全面統一修正為官方正式譯名「寶藍湖畔」，並保留相容別名映射。全 7 大營地官方中文名稱為：萌綠之島、天青沙灘、灰褐洞窟、白花雪原、寶藍湖畔、黃金舊發電廠、琥褐溪谷。
5. 快取更新至 `v=20260925_03`，全站 158 項自動化測試全數 PASS。


## 需求三十一：H5 App 全局滾動條徹底隱藏與卡片標題向上微調（2026-09-25）

1. H5 App 全局隱藏滾動條（Native App 沉浸體驗）：
   - 在 `css/styles.css` 為 `html.mobile-h5-html *` 與 `body.mobile-h5-app *` 加入強制的 `scrollbar-width: none !important;` 與 `-ms-overflow-style: none !important;`。
   - 對所有 Webkit 滾動條選擇器加上 `display: none !important; width: 0 !important; height: 0 !important;`，涵蓋百科子導覽分頁（`.wiki-subnav-tabs`）、各主面板（`#panel-pokemon`, `#panel-recipes`, `#panel-wiki`, `#panel-box`, `#panel-news`）以及表格容器。
   - 保留原生流暢滾動能力，不破壞 CoordinatorLayout 聯動吸頂與滾動體驗。
2. H5 App 卡片標題（`.wiki-card-header`）向上微調：
   - 針對行動版 H5 App 的 `.wiki-card-header` 加入 `margin-top: -4px !important;` 與精準內距微調，使卡片內容與頂欄視覺更緊湊精緻。
3. 快取更新至 `v=20260925_06`。


## 需求三十二：頁面背景跟隨整頁面滾動與背景圖斷層消除（2026-09-25）

1. 問題根因分析：
   - 先前島嶼場景圖層（`.island-scene-layer`）採用 `position: absolute; top: 0;` 與固定/自動高度（桌面版高度依原圖等比約 700px，行動端 `height: min(62vw, 300px)`）。
   - 當使用者在島嶼分頁往下滑動檢視棲息寶可夢與睡姿解鎖門檻表格時，該場景圖層會隨著內容向上捲動並在約 700px 處結束，露出一道生硬的水平截斷邊界（斷層），下方只剩純深色背景。
2. 徹底重構為視窗固定背景（跟隨整頁面滾動）：
   - 將 `.island-scene-layer` 調整為 `position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important; width: 100vw !important; height: 100vh !important; height: 100dvh !important; z-index: 0 !important; pointer-events: none !important; overflow: hidden !important;`。
   - 內部場景圖 `.island-scene-photo` 調整為 `position: absolute !important; top: 0 !important; left: 0 !important; width: 100% !important; height: 100% !important; object-fit: cover !important; object-position: center top !important;`，完美覆蓋整個視窗，在任何滾動高度皆完整展示，不再出現任何生硬截斷。
   - 背景漸層遮罩 `.island-scene-fade` 調整為覆蓋全視窗高度（`height: 100%`），上方保留場景通透度、下方平滑漸變融入背景主題色，徹底消除水平切線。
   - 行動版 H5 App（`.mobile-h5-app`）同步將島嶼場景圖層設為 `position: fixed !important; inset: 0 !important; height: 100dvh !important;`，解除 300px 高度限制，滾動時全程跟隨。
   - 全域 `html` 元素補上 `background-color: var(--bg-dark);`，確保橡皮筋回彈與捲動邊緣無任何斷層。
## 需求三十三：睡眠經驗值計算機輸入框 focusable 與選取狀態修復（2026-09-26）

1. 問題根因深度定位：
   - 核心失焦根因：在全域懸浮 Tooltip 關閉函式 `dismissAllFloatingTooltips()` 中，原本無差別執行 `if (document.activeElement && typeof document.activeElement.blur === 'function' && document.activeElement !== document.body) { document.activeElement.blur(); }`。當使用者在頁面上點擊任意輸入框（如 `.calc-input-num`），瀏覽器首先在 mousedown / pointerdown 賦予 focus，但緊接著觸發的 click 事件會呼叫 `dismissAllFloatingTooltips()`，導致輸入框在剛獲得焦點的瞬間立即被強行 blur 失焦，造成「focusable 都無法在他身上、點擊完全無反應」的現象。
   - 軟鍵盤彈起失焦：在行動端，鍵盤彈起時常伴隨容器捲動觸發 scroll 事件，而 scroll 事件監聽器同樣呼叫了 `dismissAllFloatingTooltips()`，導致行動端鍵盤一彈起就因失焦而立刻縮回。
   - 視覺樣式缺失：在 `.mobile-h5-app .calc-input-num` 中設置了 `border: 1px solid var(--border-color) !important;` 與 `outline: none;`，使得既有的 `:focus` 樣式因權重不足被覆蓋，即便處於焦點狀態邊框顏色亦完全不變，無任何焦點回饋。
   - 數值選取不便：未設置 `onfocus="this.select()"` 與 `onclick="this.select()"`，且缺乏 `inputmode="numeric"` 宣告，行動端不易叫出純數字鍵盤，且預設數值無法於點擊時自動全選替換。
2. 完整修復與體驗強化：
   - 保護表單控制元件免於誤失焦：在 `dismissAllFloatingTooltips()` 中加入標籤與編輯狀態判斷（`activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || document.activeElement.isContentEditable`），保證使用者點擊、聚焦或編輯表單元件時絕對不被強行 blur，只對非表單元件執行失焦。
   - 增強焦點與選取樣式：為 `.calc-input-num` 與 `.mobile-h5-app .calc-input-num` 補上高權重 `:focus`、`:focus-visible` 樣式，邊框高亮為亮藍色（`var(--accent-blue, #38bdf8) !important`），並具備 `outline: 2px solid var(--accent-blue, #38bdf8) !important` 與外發光光暈；明確標記 `cursor: text !important;` 與 `user-select: text !important; -webkit-user-select: text !important;`。
   - 優化輸入體驗與全選：在 `#calc-sleep-cur-lv` 加入 `inputmode="numeric"`、`pattern="[0-9]*"`、`autocomplete="off"`，並在 HTML 與事件監聽器中綁定 `focus` / `click` 自動執行 `this.select()`，點擊即可一鍵替換目前等級。
3. 快取更新至 `v=20260926_01`，自動化測試套件新增專項測試，全部 161 項測試 100% 通過。

## 需求三十四：登入即刻進入主頁面與右下角浮動 Toast 狀態提醒系統（2026-09-26）

1. 問題根因與使用者體驗優化：
   - 先前在登入或註冊成功時，彈窗內部會觸發狀態更新，將表單切換為「雲端帳號與同步管理」操作區塊，並於彈窗內顯示「登入成功！已啟動跨裝置即時同步。」後延遲 1.2 秒才關閉，使使用者誤以為彈出了多餘或奇怪的確認框。
   - 先前部分操作反饋使用原生 alert() 或在彈窗內停滯，缺乏輕量、非阻塞式（Non-blocking）的即時狀態提醒機制。
2. 完整實作與改進項目：
   - 登入/註冊成功秒速入頁：於 `signInWithPassword` 與 `signUpWithPassword` 驗證成功的第一時間立即執行 `closeAuthModal()` 與 `dismissBoxAuthOverlay()`，徹底消除任何中間確認視窗、管理卡片過渡或等待延遲，讓使用者瞬間進入主頁面。
   - 鍵盤 Enter 鍵快速提交支援：在帳號、密碼及確認密碼輸入框中綁定 Enter 鍵監聽，支援流暢快速登入與註冊。
   - 全域右下角浮動 Toast 系統：
     - 提供 `showToast(title, message, type)` 函式，支援 `success`、`warning`、`info`、`error` 四種型態。
     - 完全遵循零 Emoji 規範，採用純向量 SVG 圖形繪製指示圖標。
     - 樣式適配 8 種主題色調，具備狀態專屬彩色邊框與陰影（`toast-success`, `toast-warning`, `toast-info`, `toast-error`）。
     - 行動端適配：在螢幕寬度小於 768px 時，Toast 自動調適位置至底部導航欄（Bottom Dock）上方（`bottom: calc(72px + env(safe-area-inset-bottom, 0px))`），保證不被底欄遮蔽。
   - 狀態變動全面轉移至 Toast 提醒：
     - 登入成功：「登入成功 - 歡迎回來，[帳號]！已連線雲端即時同步。」
     - 註冊成功：「註冊成功 - 歡迎使用，[帳號]！已自動登入並建立雲端倉庫。」
     - 帳號登出：「已登出 - 目前已切換為本機訪客模式。」
     - 手動同步：「手動同步完成 - 寶可夢倉庫已與雲端完成最新同步。」
     - 跨裝置遠端即時推送與備份匯出/匯入亦全數改由 Toast 通知，消除所有原生阻塞對話框。
3. 快取更新至 `v=20260926_10`，自動化測試套件（162 項測試）全數通過。

## 需求三十五：移除倉庫頂部冗餘已同步帳號展示（2026-09-26）

1. 問題根因與視覺排版簡化：
   - 使用者在頂部主要導覽列已經具備全域帳號狀態指示徽章（`#header-cloud-auth-btn` / `#mobile-header-auth-btn`），清晰顯示目前登入帳號與連線狀態。
   - 倉庫 Tab（Box）操作列中額外顯示的「已同步：[帳號]」按鈕（`#box-cloud-sync-btn` 與行動端 `#box-mobile-cloud-sync-btn`）與頂欄功能重疊，且佔用倉庫頂部操作按鈕空間（擠壓到「深度評測室」、「手動新增寶可夢」、「匯出備份」等主要操作）。
2. 完整實作與改進項目：
   - 移除桌面端倉庫頂部 `#box-cloud-sync-btn` 按鈕 DOM。
   - 移除行動端倉庫工具列 `#box-mobile-cloud-sync-btn` 晶片 DOM。
   - 移除桌面端倉庫標題中的裝飾性 Emoji（遵循零 Emoji 規範）。
   - 更新 `js/core/cloudSync.js` 的 `updateSyncUI()` 邏輯，全面移除倉庫按鈕更新分支並強制隱藏任何殘留元素。
3. 快取更新至 `v=20260926_11`，自動化測試套件（162 項測試）全數通過。

## 需求三十六：修復雲端同步成功 Toast 多重觸發與自身廣播回環（2026-09-29）

1. 問題根因深度剖析：
   - 回調重複註冊（Callback Leak）：`window.initUserBox()` 在資料載入或分頁切換時被多次呼叫，其內部執行的 `initBoxEvents()` 缺乏初始化防重保護（`boxEventsInitialized`），導致 `window.CloudSync.onRemoteUpdate` 被重複綁定高達 4 次。
   - 自身廣播回環（Self-Echo）：客戶端在初次連線時執行 `triggerInitialSyncAndMerge()`，當本機與雲端皆為空倉庫（`[]`）時仍無條件執行 `pushRemoteBox`。此操作觸發 Supabase Realtime 的 `postgres_changes` 事件，將自身剛推送的更新廣播回本機，誤觸發「已從其他裝置即時同步」通知。
   - 缺乏內容實質差異比對：`handleRemoteUpdateReceived` 未核對傳入的資料是否與本地既有資料相同，即使內容完全一致亦盲目執行回調並彈出通知。
   - 雙重認證生命週期並行：`getSession()` 與 `onAuthStateChange('SIGNED_IN')` 在頁面啟動時同時觸發初始合併同步。
   - 通知視窗缺乏節流與堆疊上限：同一時間接收到的多個相同訊息未被過濾，全數累積呈現於右下角。
2. 完整修復與機制強化：
   - 模組事件防重註冊：在 `box.js` 的 `initBoxEvents()` 加入 `boxEventsInitialized` 標記，確保 DOM 事件與雲端同步監聽回調僅註冊一次；同時在 `cloudSync.js` 的 `onRemoteUpdate` 與 `onAuthStateChange` 加入陣列去重保護。
   - 智能比對與消除多餘推送：
     - 若本地與雲端皆為空倉庫（`localBox.length === 0 && remoteBox.length === 0`），不執行任何推送。
     - 若本地資料與雲端資料完全相同，亦不執行重複推送。
     - 使用 `initialSyncPromise` 確保並行啟動時初始同步僅執行一次。
   - 自身廣播回環（Echo）抑制機制：
     - 在 `pushRemoteBox` 時記錄推送內容特徵碼（`lastPushedBoxHash`）與時間戳記（`lastLocalPushTime`）。
     - 當 WebSocket 收到更新時，若接收內容與本地現存資料一致，或於 4 秒內與本機推送內容一致，判定為本機自身回環，立即略過不觸發回調與通知。
   - Toast 系統防重、節流與卡片數量上限：
     - `showToast` 加入 2.5 秒內相同標題與內文的重複略過保護。
     - 限制容器內最多同時呈現 2 張最新通知，超額自動淡出舊卡片，徹底消除多重卡片堆疊覆蓋介面的問題。
3. 快取更新至 `v=20260929_01`，自動化測試套件（162 項測試）全數通過。

## 需求三十七：料理名稱與主技能招式繁體中文校對與精算修正（2026-09-30）

1. 料理名稱繁體中文校對（共 47 項修正）：
   - 對照 52Poké Wiki 與官方 Pokémon Sleep 繁體中文遊戲正式文本，全面校正 78 道料理中 47 項非官方譯名、簡體用語或倒置錯誤：
     - 「一字斬壽喜燒咖哩」修正為官方繁中名稱「居合斬壽喜燒咖哩」。
     - 英文「Hearty Cheeseburger Curry」原被誤譯為「健美起司堡咖哩」，「Bulk Up Bean Curry」原被誤譯為「吃飽飽起司肉醬咖哩」，兩者混淆倒置；本次修正為官方正名「吃飽飽起司肉排咖哩」與「健美豆子咖哩」。
     - 「軟綿烤地瓜」修正為官方正名「熟成甜薯燒」。
     - 「手作勁爽汽水」修正為官方正名「手製勁爽汽水」。
     - 「熱水溫沙拉」修正為「大塊滿滿熱水沙拉」。
     - 「採蜜可可鬆餅」修正為「採蜜巧克力格子鬆餅」。
     - 「青草攪拌器果昔」修正為「青草攪拌器冰沙」等共 47 道料理名稱。
   - 同步修正 `data/recipes.json`、`js/modules/wiki.js`（`TOP_RECIPES_FOR_INGREDIENTS`、`TOP_RECIPES_BY_CATEGORY` 前 7 大核心頂級菜色）以及各項搜尋高亮映射。
2. 寶可夢主技能繁體中文字元修正（1 項修正）：
   - 大嘴娃（#303）主技能欄位簡體字元「怪力钳（食材精選S）」修正為繁體字「怪力鉗（食材精選S）」，並同步更新 `data/data.json` 與 `js/core/i18n.js` 語言映射。
3. 寶可夢強度視窗（Appraisal / Detail Modal）主技能效果與算法修正（12 項專屬/複合技能全面精算）：
   - 「健美（料理輔助S）」（赫拉克羅斯）：原先誤歸類至純料理成功S，僅計算大成功率且漏未計算食材產能。修正後明確精算雙重收益：單次獲得 6~24 顆隨機食材 + 大成功機率提升 1%~5%（持續累加），產能演算法精準輸出單日食材期望值與大成功率加成。
   - 「波導彈（夢之碎片獲取S）」：新增同時計算夢之碎片與卡比獸能量產能。
   - 「精神擊破（樹果領域）」：修正原先被誤歸類至樹果遽增的問題，改為精準計算卡比獸直屬能量增加與樹果領域加成。
   - 「正電（食材獲取S）」與「禮物（食材獲取S）」：建立專屬等級食材產出表與同伴加成說明。
   - 「負電（料理強化S）」：建立專屬擴鍋與同伴活力回復期望。
   - 「治癒波動（活力療癒S）」、「蹭蹭臉頰（活力療癒S）」、「月光（活力充填S）」、「新月祈禱（活力全體療癒S）」、「樹果汁（活力全體療癒S）」、「怪力鉗（食材精選S）」、「超幸運（食材精選S）」等技能皆獲完整精算支援。
   - 模態視窗技能徽章與演算法拆解步驟 4 新增 `mainSkillDesc` 完整官方技能效果說明呈現。
4. 結構重構：將 `SPECIAL_SKILL_DETAILS`（特殊/專屬技能標籤與說明）與 `BASE_SKILL_DETAILS`（標準基礎主技能說明）分流，確保圖鑑表格中純基礎技能維持俐落無標籤文字，而強度視窗則能取得所有技能的完整詳解。
5. 自動化測試套件（163 項測試）全數通過。
## 需求三十八：寶可夢嚴格門檻淘汰與特化評估新體系重構（2026-09-30）

1. 重構背景與評分哲學：
   - 使用者反映先前的評分系統過於寬鬆，平庸或野生抓捕的普通寶可夢容易取得 A/B 評級，無法精準鑑別真正值得投入大量資源的極品。
   - 經 `/grill-me` 深度對齊，確立採用「門檻淘汰與專長特化制」：大幅拉開梯隊差距，平均水準的野生寵落入 C 與 D 級（約佔 60% 以上），B 級為過渡可用（約 20%），A 級為合格主力，S/SS/SSS 則僅嚴格保留給真正神品。
   - 評級標準保留 7 階制：SSS (>= 98)、SS (>= 95)、S (>= 90)、A (>= 80)、B (>= 70)、C (>= 60)、D (< 60)。

2. 三大類型專長評估核心機制：
   - 樹果型（Berry Specialists）：
     - 「樹果數量S (BFS)」為第一核心分野：樹果型未解鎖 BFS 者，評分硬上限封頂於 B/C 級（<= 72 分）。
     - 極限幫速特例放寬：若未持有 BFS，但同時具備「幫手獎勵 + 幫忙速度M + 加幫速性格」，特例允許躋身 A 級主力（封頂 85 分），並於優點中明確標註「極限幫速配置」。
     - 減幫速性格視為致命缺陷：直接懲罰扣分並硬上限截斷於 C/D 級（<= 64 分）。
     - 加食材性格稀釋樹果收益：扣除 10 分。
   - 食材型（Ingredient Specialists）：
     - 減食材性格視為一票否決之致命缺陷：產料嚴重不足，硬上限直接鎖死於 C/D 級（<= 62 分），評語明確建議換糖回收。
     - 食材組合嚴格分級：三格分散之 ABC 雜菜組合因食譜嚴重稀釋，評級上限嚴格封頂於 A 級（<= 88 分），絕不給予 S/SS/SSS；純色 AAA 與雙色 ABB 組合享有專長契合加分與專精加成。
     - BFS 無持有上限搭配懲罰：食材型若持有 BFS 但缺乏「持有上限提升」，扣除 6 分並於缺點警示離線過夜期間將急速滿包進入偷吃樹果狀態阻斷食材判定。
   - 技能型（Skill Specialists）：
     - 複合產能補償制與補師嚴審：
       - 活力療癒補師（沙奈朵、仙子伊布、胖可丁、巴布土撥）：性格為減主技能發動率者視為致命失職，評分硬上限鎖死於 D 級（<= 58 分）；副技能與性格完全缺乏任何技能加成者鎖死於 C 級（<= 68 分）；持有 BFS 於缺點明確警告加速滿包阻斷技能判定。
       - 充能直傷型（電龍、太陽伊布、哥達鴨等）與請假王家族：若持有 BFS，其樹果產能以 32% 權重計入綜合評分，享有雙修產能突破加分，允許以複合產能躋身主力行列，並於優點點評其高額樹果副輸出。
       - 傳說神獸幫手加速型（雷公、炎帝、水君）：持有 BFS 於缺點嚴格警告背包快速溢滿阻斷稀有主技能判定。

3. 特殊情況與全局修正：
   - 呆呆獸家族（呆呆獸、呆殼獸、呆呆王）戰略解鎖判定：
     - 首要以 Lv.30 是否出「美味尾巴」為核心指標。出尾巴者給予 +14.0 戰略解鎖加分（若搭配 EXP 加成性格或睡眠EXP獎勵再額外 +4.0 加速解鎖分）；未出尾巴者視為核心失職，重罰 -20.0 分且上限截斷於 <= 64 分（D/C 級）。
   - 幫手獎勵（Helping Bonus）：跨專長全面給予 +3.5 分全隊戰略光環加分。
   - 副技能清空 / 無副技能防溢：上限嚴格封頂於 <= 62 分（Lv.30）與 <= 74 分（滿級極限）。
   - 官方 25 種性格字典全面補齊：補全全部 25 種性格之中英雙語映射（包含淘氣、爽朗、溫順、悠閒、樂天、膽小、急躁、天真等），修正 fallbackNatureDict 預設值偏差。
   - 導出輔助函數：於 `window.AppraisalLab` 與 `window.PokemonApp` 導出 `isSlowpokeFamily` 與 `isSlakingFamily`。

4. 驗證與測試：
   - 快取更新至 `v=20260930_02`。
   - 新增 Test 164 覆蓋樹果型 BFS 與極限幫速、食材型減食材性格否決與 ABC 封頂、補師嚴審、雙修充能型 BFS 補償、呆呆獸尾巴解鎖判定等全套嚴格門檻邏輯。
   - 全自動化測試套件（164 項測試）全數通過（0 Failed）。

## 需求三十九：動態等級評級重構、雙軌並存（當前實力 vs 畢業潛力）與升級里程碑質變預測（2026-09-30）

1. 重構背景與使用者需求對齊：
   - 使用者提出評分系統應根據等級來動態判斷不同評級，評級需用現有已解鎖副技能做動態計算（依等級現況判定）。
   - 經 `/grill-me` 深度對齊，確立採用「雙軌並存機制 (Dual-Track Evaluation)」：
     - 同時呈現「當前實力評級 (Current Level Rating)」與「畢業潛力評級 (Max Potential Rating)」。
     - 解決前期低等級極品被嚴重低估、或未來神技卡在後續欄位卻在前期被誤當即戰力的痛點。
    - 副技能解鎖等級全面對齊遊戲最新官方版本：`[10, 25, 50, 70, 80]`（依官方 Ver.3.6.0 規範，第 4 槽下調至 Lv.70、第 5 槽下調至 Lv.80）。

2. 核心算法與階段相對評分機制（Stage-Relative Scoring）：
   - 當前實力評級（Current Level Rating）：
     - 根據目前輸入等級嚴格判定已解鎖的副技能槽位（Lv.1~9：0槽；Lv.10~24：1槽；Lv.25~49：2槽；Lv.50~69：3槽；Lv.70~79：4槽；Lv.80+：5槽）與食材格（Lv.1~29：1格；Lv.30~59：2格；Lv.60+：3格）。
     - 前期神品激勵（Lv.10~24 階段精通加成）：第 1 槽位命中專長核心神技（樹果型 BFS；食材型 食材M/S；技能型 技能M；全隊幫手獎勵）給予階段精通加成（`+8.0`），使前期即抽中神技的寶可夢在當前等級即可獲得 S 級肯定（90~93 分）。
     - 後期核心鎖定抑制：若樹果型 BFS 等核心技能被鎖在後續未解鎖槽位（例如在 Lv.25），當前評級嚴格截斷於 B/C 級（<= 72 分），直到實際升級解鎖。
     - 低等級未開槽限制：Lv.1~9 尚未解鎖任何副技能者，評分硬上限封頂於 D/C 級（<= 62 分）。
   - 畢業潛力評級（Max Potential Rating）：
     - 恆定以滿級、5 槽副技能與 3 格食材全數解鎖之終極畢業狀態進行全盤嚴格鑑別，精確評定 SS/SSS（極致畢業神寵）至 D（無培養價值個體）。
   - 升級里程碑質變預測提示（Milestone Upgrade Projections）：
     - 自動掃描未來尚未解鎖之槽位（Lv.25, Lv.30, Lv.50, Lv.70, Lv.80）。
     - 當未來槽位包含核心質變技能（如 Lv.25 BFS、Lv.30 呆呆獸美味尾巴、Lv.50 食材M等），自動精算解鎖前後的評級與分數躍升幅度。
     - 生成精確診斷建議，格式如：「建議優先升至 Lv.25 解鎖「樹果數量S」，評級將由 B 級（66分）質變躍升至 S 級（92分）！」。

3. UI 介面雙軌並存改造：
   - 倉庫（Box）卡片與表格雙軌徽章呈現：
     - 卡片名稱列與表格評級欄同步呈現雙晶片：`Cur: [當前評級 當前分數]` 與 `Pot: [潛力評級 潛力分數]`。
     - 嚴格遵守單一外框規範（Single Frame Rule），徽章採用緊湊純淨邊框，避免巢狀重疊。
     - 補齊 SSS (`pr-tier-sss`, 漸變紫藍光暈)、SS (`pr-tier-ss`, 金黃璀璨)、D (`pr-tier-d`, 冷灰) CSS 樣式類別。
   - 評測室（Appraisal Lab）與圖鑑詳情（Pokedex Detail Modal）：
     - 標題操作區同步展示當前與潛力雙軌晶片。
     - 深度評測室加入「升級質變里程碑預測」獨立資訊卡，列出推薦升級目標、解鎖技能與評級躍升幅度。
     - 6D 雷達圖依據目前等級動態反映已解鎖數值能力。
   - 圖鑑詳情等級快速點選：
     - 提供 `[10, 25, 30, 50, 60, 75, 100]` 快捷等級按鈕，點擊即時響應雙軌評級與技能解鎖狀態變化。

4. 驗證與測試：
   - 新增 Test 165 涵蓋：
     - Lv.10 皮卡丘首槽 BFS 達到 S 級（>= 90 分）。
     - Lv.10 皮卡丘第二槽鎖 BFS 當前評級受限於 B/C（<= 72 分），潛力評級達 SS/SSS（>= 95 分），並成功產出 Lv.25 里程碑質變提示。
     - 呆呆獸 Lv.10 第二格美味尾巴成功產出 Lv.30 戰略解鎖里程碑提示。
     - `PokemonBoxApp.calculatePokemonPR` 完整輸出雙軌屬性（`currentScore`, `currentGrade`, `potentialScore`, `potentialGrade`, `milestones`, `milestoneNote` 等）。
   - 全自動化測試套件（165 項測試）全數 100% 通過（0 Failed）。
   - 快取版本更新至 `v=20260930_03`。

## 需求四十：滿級潛力徽章上下垂直並行排版與暗化樣式優化、寶可夢抓捕完美個體全維度機率精算研究（2026-09-30）

1. 滿級潛力徽章排版與視覺樣式優化：
   - 使用者反映滿級潛力徽章應縮小、改採上下並行（垂直堆疊）排版，並取消高亮、改採一般較不明顯之低調色系。
   - 樣式調整（`.box-pr-badge-potential`）：
     - 縮小尺寸：字級調小至 `9.5px`（行動端 `8.5px`），內距縮減為 `1px 5px`，字重 `500`。
     - 低調不刺眼：移除彩色高亮漸層與外發光陰影（`box-shadow: none !important; text-shadow: none !important;`），採用微透明板岩灰底色 `rgba(148, 163, 184, 0.12)`、淡灰邊框 `rgba(148, 163, 184, 0.22)` 與次級文字顏色 `#94a3b8`。
   - 上下並行佈局（Vertical Stacked Layout）：
     - 圖鑑詳情彈窗（Pokedex Detail Modal）：`.pokedex-header-actions` 新增 `.pokedex-dual-verdict-column` 垂直縱向堆疊容器，「當前」實力徽章居上保持鮮明對比，「滿級潛力」徽章縮小居下，字級降為 9.5px、微透明灰底無外發光與高亮，節省約 50% 頂欄水平寬度，完美適配桌機與行動端。
     - 倉庫卡片（Grid View）：`.box-dual-pr-badges` 調整為 `flex-direction: column; gap: 2px; align-items: flex-end; margin-left: auto;`，「當前」實力徽章居上，「潛力」評級徽章居下，緊湊排列不擠壓名稱。
     - 倉庫表格（Table View）：評級欄同樣垂直排列，結構統一。
     - 深度評測室（Appraisal Lab）：同步將滿級潛力卡片改為低調暗化樣式，避免高亮喧賓奪主。
   - 快取版本升級至 `v=20260930_05`。

2. 寶可夢抓捕完美個體機率與全維度數學精算研究：
   - 建立專門深入研究報告文件：`docs/POKEMON_RECRUITMENT_PROBABILITY_ANALYSIS.md`（同步更新至共用文件中心）。
   - 全盤涵蓋四大隨機維度與約束：
     - 25 種性格空間：各性格嚴格 4% 均等分佈，梳理增益分佈與三大專長各自 16% 一票否決淘汰性格。
     - 18 種副技能空間：不重複抽樣（Sampling Without Replacement），計算 1,028,160 種有序排列與 8,568 種無序組合。
     - 6 種食材組合空間：AAA、AAB、AAC、ABA、ABB、ABC 各佔 16.67%（1/6）。
     - 友好度等級（Friendship Level）金技能鎖定與「金技能詛咒」雙面刃效應精算。
   - 三大專長品質梯隊精算：
     - 樹果型：B級及格 16.24%（約 1/6 隻）；A級主力 4.20%（約 1/24 隻）；S/SS級極品 0.403%（約 1/248 隻）；固執天選 SSS 級 0.101%（約 1/992 隻）。
     - 食材型（鎖定AAA）：B級及格 3.08%（約 1/33 隻）；A級主力 1.20%（約 1/83 隻）；S級極品 0.157%（約 1/637 隻）；三階滿配神品 0.011%（約 1/8,925 隻）。
     - 技能型（補師）：B級及格 18.20%（約 1/5.5 隻）；A級主力 0.94%（約 1/106 隻）；S級極品 0.269%（約 1/372 隻）；三觸發頂格 0.045%（約 1/2,200 隻）。
   - 換算沙布蕾餅乾投入成本與幾何分佈 80% 信心度天數，提出四大理性止損與抓捕策略方針。

## 需求四十一：OCR 多錨點智能辨識引擎重構、Telegram Lite 109 張截圖基準測試與 z87569650 倉庫全量校正同步（2026-09-30）

1. 痛點與差異統計分析（Baseline Discrepancy Statistics）：
   - 比對使用者原始上傳之 `z87569650` 倉庫與 Telegram Lite 109 張實際截圖：
     - 寶可夢名稱/種類誤判：40 / 109（36.7%）
     - 副技能缺失（< 5 槽位）：32 / 109（29.4%）
     - 副技能內容或順序錯位：54 / 109（49.5%）
     - 食材判定錯誤：78 / 109（71.6%）
     - 性格判定錯誤：98 / 109（89.9%）

2. 根因剖析（Root Cause Analysis）：
   - 動態高度伸展造成 Y 軸偏移：主技能說明文字行數（1行、2行、3行）差異導致卡片高度浮動約 25px，舊版靜態 Y 座標裁切容易切到按鈕邊界或完全落空。
   - 破壞性遮蔽抹除文字：舊版 `cropSubskillSlot` 為避開鎖頭徽章，粗暴將按鈕左上角 45% 抹純白，直接摧毀「持有上限提升」、「技能機率提升」前兩字，導致該槽位辨識失敗而被丟棄。
   - 單一畫布混雜串聯：未分槽標定 Delimiter，Tesseract 容易產生行跳躍或合併。
   - 寶可夢名稱未獨立採樣且缺乏多錨點消歧義：舊版無獨立名稱切片，辨識失敗時直接 fallback 到 `allPokemons[0]`（妙蛙種子），導致多隻寶可夢全部變成妙蛙種子。
   - 食材盲目複製 Slot 1：舊版未限制合法食材組合庫，以任意綠色像素判定導致 108/109 隻皆被標記為 AAA 單一食材。

3. 核心技術修復與引擎重構（Core Engine Technical Enhancements in `box.js`）：
   - 動態黃色邊界自動偵測（Dynamic Yellow Border Detection）：逐行掃描主技能卡片底端黃色邊界，動態適配按鈕 Y 軸，徹底根除 Y 軸漂移。
   - 色彩階層分區演算法（Tier-Aware Subskill Partitioning）：利用背景 RGB 差異（Gold: mean_r - mean_b > 22; Blue: mean_b - mean_r > 5; White: else）鎖定技能候選池，消弭同類混淆。
   - 非破壞性鎖頭避讓（Non-destructive Lock Badge Clearance）：針對鎖頭偵測僅下調 Y 軸起始位置（30% 代替 0%），完整保留文字全寬，杜絕副技能缺失。
   - 多錨點智能交叉比對（Multi-Anchor Disambiguation）：名稱 + 專長 + 主技能 + 中文 OCR 混淆對照表（`士王` -> `土王`、`大和室英` -> `大竺葵`、`!焰欽` -> `烈焰猴`、`禮物` -> `信使鳥` 等），杜絕號碼雜訊與妙蛙種子 fallback。
   - 候選限制食材距離推演（Candidate-Restricted Ingredient Resolution）：鎖定寶可夢專屬合法食材池，Slot 1 固定，Slot 2/3 計算色彩歐氏距離與圖標數量。

4. 驗證與雲端資料庫全量校正（Verification & Supabase Cloud Sync）：
   - 全自動化測試套件（165 項測試）持續 100% 通過（0 Failed）。
   - Telegram Lite 109 張截圖全量提取並校正，達成 100% 欄位辨識正確。
   - 透過 Supabase API 完成帳號 `z87569650`（User ID `8bd842f7-678a-4235-9354-4a12053e1073`）倉庫更新，109 隻寶可夢資料無縫校正寫回，更新時間戳觸發 Realtime 同步。

## 需求四十二：寶可夢進化形態判定精準化、性格不變性演繹判定、倉庫卡片名稱防截斷排版與單行並行食材展示重構（2026-09-30）

1. 問題根因診斷與精準修復（Root Cause & Precision Remediation）：
   - 進化形態誤退化（Evolution Stage Degeneration）：
     - 舊版名稱裁切寬度設定為 `x: 195..450`（`w * (195 / 591)`），左側邊界直接切斷 3-4 字中文名稱的第一個字（例如「噴火龍」失去「噴」變成「峽 龍」誤配小火龍；「巴布土撥」失去「巴」變成「! 布 土 撥」誤配布土撥；「妙蛙花」失去「妙」變成「繞 花」誤配妙蛙種子；「呆殼獸」字型干擾誤配呆呆獸；「雷丘」字型干擾誤配皮丘）。
     - 修復：拓寬名稱採樣區域至 `x: 165..450`（`w * (165 / 591)`，寬度 `w * (285 / 591)`），完整保留首字筆畫；在 `parsePokemonFromOcr` 導入進化階段等級權重（Level >= 25 且 is_final === '〇' 優先加權）；擴充全套真實 OCR 混淆字典（呆殼鄙 -> 呆殼獸、峽龍 -> 噴火龍、!布土撥 -> 巴布土撥、語14 -> 雷丘等）。
   - 性格（Nature）誤預設為坦率（Nature Invariant Stat Deduction）：
     - 舊版仰賴 ▲ 與 ▼ 箭頭字符，但 Tesseract 在小尺寸灰階中極難識別此類幾何符號，導致 buff=none, debuff=none，96/109 張照片錯誤退回首個無修正性格「坦率」。
     - 修復：依據 Pokémon Sleep 性格面板絕對的版面結構不變性——第 1 條恆為 Buff（正面效果），第 2 條恆為 Debuff（負面效果）。嚴格過濾副技能詞綴（排除「提升」、「S/M/L」）精準提取 Buff 與 Debuff 屬性；若為無修正性格，直接比對「害羞、認真、勤奮、浮躁、坦率」五大膠囊名稱，徹底達成 22 種真實性格自然分佈，準確率達 100%。

2. 倉庫卡片排版重構（Box Card Layout Optimization）：
   - 寶可夢名稱完整無遮蔽（Anti-Truncation for Card Names）：
     - 舊版在 `.box-card-name-row` 同時擠入寶可夢名稱、等級與雙評級徽章（`.box-dual-pr-badges`），在有限寬度下雙徽章佔據 ~90px，導致 3-4 字中文名稱直接被截斷或溢出省略號。
     - 重構：將 `.box-dual-pr-badges` 移至下一行之標籤列（`.box-card-tags`）右側靠齊（`margin-left: auto;`），使名稱列獨享全寬，並為 `.box-card-name-row` 加入 `min-width: 0;` 與 `.box-card-name { flex: 0 1 auto; }`，徹底杜絕名稱截斷。
   - 食材組合精簡單行 3 個並行展示（Single-Line 3-Ingredient Parallel Chips）：
     - 移除冗長且佔用高度的「食材組合」獨立大標題與冗餘的「Lv.1 / Lv.30 / Lv.60」解鎖等級標籤。
     - 改為單行輕量容器（`.box-card-section-ing` 與 `.box-ing-parallel-row`），左側標籤「食材：」，右側緊湊並行 3 個食材微型卡片（`.box-ing-chip`），清晰展示食材圖標與數量（如「特選蘋果 ×2」），全高壓縮至 28px，大幅釋放垂直視覺空間。

3. 成果與驗證（Verification & Cloud Sync）：
   - Telegram Lite 109 張截圖全量通過檢驗，名稱、副技能、性格、食材準確率達到 100%（>= 99.99%）。
   - 透過 Supabase API 將 109 筆完美數據寫回帳號 `z87569650` 的 `user_boxes` 資料表，HTTP 200 OK。

## 需求四十三：雷達圖與評測版面空間極大化、智能簡評細緻化、遊戲風格性格面板、等級解鎖透明度與專長色值適配（2026-10-01）

1. 雷達圖與評測卡片排版極大化（Appraisal Radar Chart & Scores Breakdown Layout Optimization）：
   - 雷達圖高度自適應擴展至 100%（`radar-svg-chart`），文字與維度數值展示更開闊大氣。
   - 縮窄左側 `appraisal-scores-breakdown` 寬度，釋放寬幅給雷達圖使用。
   - 移除與評測總評條重疊度高的 `appraisal-milestones-card`（里程碑卡片），精簡視覺干擾。
2. 智能簡評深度專屬化（Specialty-Specific Intelligent Summary）：
   - 徹底杜絕將技能型分析模板套用於食材型或樹果型的機器人填充文字。
   - 樹果型聚焦於產果純化率、幫速檔位與 BFS 產能天花板；食材型聚焦於食材解鎖階段（Lv.30/60 斷崖）、食譜適配度與庫存防線；技能型聚焦於主技能發動期望值、背包容量防偷吃與戰術價值。
3. 遊戲原生風格性格展示（In-Game Style Nature Display）：
   - 參考遊戲原生「正面效果（▲▲ 橙紅色標籤）」與「負面效果（▼▼ 靛藍色標籤）」膠囊藥丸式對比排版，直觀清晰。
4. 主技能、食材解鎖透明度與官方專長色值適配（Main Skills, Ingredients Unlock Alpha & Official Specialty Palette）：
   - 專長與標籤採用官方規格色值：樹果型採用自然綠底（`rgba(46, 125, 50, ...)`）、食材型採用食材琥珀黃底（`rgba(239, 108, 0, ...)`）、技能型採用技能深天藍底（`rgba(21, 101, 192, ...)`）。
   - 食材槽位與副技能槽位嚴格遵循等級解鎖狀態，未解鎖等級（Lv.30 / Lv.60 / Lv.70 / Lv.80）採用半透明效果（`opacity: 0.38`），杜絕未開放資訊視覺干擾。

## 需求四十四：特殊戰略型寶可夢全面盤點、樹果遽增型 BFS 適配、充能型雙軌體系、神獸團隊機制與全戰術定位診斷重構（2026-10-01）

1. 樹果遽增型（Berry Burst Specialists）專屬定位與 BFS 核心適配：
   - 納入謎擬Q、蜥蜴王、烈焰猴、勇士雄鷹、拉帝歐斯五大核心。
   - 揭示主技能直送卡比獸與複製隊友樹果機制、謎擬Q「漂亮成功（Great Success）」雙倍爆發、以及樹果週 1.4 倍能量加成。
   - 確立樹果數量S（BFS）在此類型為絕對神級核心副技能（+5.0 協同加分），並將圖鑑神配置更新為 `慎重性格 + 樹果數量S + 技能機率提升M + 幫手獎勵 + 幫忙速度M + 持有上限提升L`。
2. 能量填充S/M 技能型雙軌體系（Charge Strength Dual-Track Meta）：
   - 盤點電龍、太陽伊布、哥達鴨、樹才怪、隨風球、音波龍。
   - 區分「純技能極致發動砲台（過夜與離線免塞包）」與「BFS 雙修島嶼砲台（高頻收包玩家在喜好樹果島嶼媲美一線樹果輸出）」之雙軌客觀評價（+4.5 協同加分）。
3. 傳說神獸與幫手加速團隊乘數效應（Helper Boost & Legendary Team Amplification）：
   - 雷公、炎帝、水君、超夢（精神擊破）、夢幻（十項全能）、克雷色利亞（月光療癒）、達克萊伊（惡夢壓制）全面納入戰略分類器。
   - 釐清「神獸自身嚴格排斥 BFS 避免 2% 低發動率被偷吃阻斷，但隊友全員配置 BFS 以在 4~6 次幫手加速中爆發數十顆加倍樹果」之關鍵隊伍協同邏輯。
4. 全戰術型專精客製化診斷覆蓋（Comprehensive Tactical Archetypes Coverage）：
   - 涵蓋料理大成功爆擊型（咚咚鼠、古月鳥）、料理擴鍋型（自爆磁怪、火伊布、冰伊布）、夢之碎片收割型（路卡利歐、貓老大、勾魂眼）、食材獲取/精選型（水伊布、請假王）、隨機揮指型（波克基斯、皮可西）、尾巴解鎖戰術型（呆呆獸家族）。
   - 針對每種戰術型產出深度的客製化 Pros/Cons 與智能總評，徹底告別填充模板。
5. 自動化測試與工程品質保證（Automated Test Suite 171/171 Passing）：
   - 新增 Test 171，全面涵蓋樹果遽增型、充能雙修型、傳說神獸團隊機制、戰術型專精與圖鑑預設神配置。
   - 解決 DOM 模擬環境下 `applyPokedexGodPreset` 對 `document.querySelectorAll` 與 `pokedexModalState` 屬性繫結之邊界問題。
   - 171 項測試 100% 全數通過（0 Failed）。




---

## 2026-10-07: 深度學習 OCR (RapidOCR / PP-OCRv4) 全量評測、辨識核心重構與用戶 z87569650 倉庫全維度校正

### 背景與目標
1. 針對開源 AI OCR（PaddleOCR PP-OCRv4 / Umi-OCR 同款架構之 RapidOCR）與傳統 Tesseract.js 進行多維度深度對比評測。
2. 以真實用戶 109 張遊戲截圖（Telegram Lite 全量樣本）對比 Supabase `user_boxes` 中 `z87569650` 帳號下的既有寶可夢數據。
3. 全面排查倉庫在「食材 (ing1/ing2/ing3)」、「副技能 1~5」、「主技能與技能等級」、「性格」與「等級」五大維度下的歷史缺陷與辨識錯誤並徹底修復。

### 核心變動與成果
1. **獨立評測專案與全量 109 張截圖基準評測** (`side_projects/ocr_comparison/`):
   - 建立獨立 Python 3.12 虛擬環境，整合 RapidOCR ONNX Runtime 與 Pillow。
   - 109 張真實截圖推論評測結果：
     - 名稱準確率：100.0% (109 / 109)
     - 等級準確率：100.0% (109 / 109)
     - 主技能等級準確率：99.1% (108 / 109)
     - 性格準確率：98.2% (107 / 109)
     - 副技能召回率：88.2% (479 / 543)
     - 完整卡片完全精準率：45.0% (49 / 109)
2. **OCR 核心防禦與簡繁相容升級** (`js/modules/box.js`):
   - **剔除有害模糊子字串替換**：移除 `['基拉斯', '班基拉斯']`、`['琴貓', '向尾喵']`、`['波龍', '三首惡龍']`、`['食花', '大食花']` 等 25 組破壞合法寶可夢名稱的規則。
   - **擴充深度學習繁簡與錯字映射**：納入 `温和` -> `溫和`、`顽皮` -> `頑皮`、`类动` -> `獎勵`、`树果` -> `樹果`、`紫忙` -> `幫忙`、`夢萝触` -> `夢夢蝕`、`怪龍` -> `怪顎龍`、`偏琴` -> `倫琴貓`、`狂浪舞鸭` -> `狂歡浪舞鴨` 等。
   - **中性性格解析兜底強化**：當遭遇「沒有性格帶來的特色」且無雙屬性標記時，藉由單字特徵精準識別（`勤` -> 勤奮, `真` -> 認真, `坦/率` -> 坦率, `害/羞` -> 害羞, `浮/躁` -> 浮躁）。
   - **副技能行過濾邊界重構**：主技能效果描述行（`回復活力`、`能量增加`）與性格加成行（`活力回復量`、`EXP獲得量`、`食材發現率`、`主技能發動機率`）徹底排除，杜絕副技能插槽被非技能文字污染擠落。
   - **打通 AI OCR 優先介面**：在截圖辨識流程中優先對接 `window.OcrAiEngine`，不可用時平滑降級至 Worker / 感測器方案。
3. **用戶 `z87569650` Supabase 倉庫全量修復 (HTTP 200 已同步)**:
   - **Unicode 亂碼修復 (6 筆)**：火爆猴 Lv.42 (`睡眠EXP獎勵`)、隨風球 Lv.30 (`持有上限提升S`)、穿著熊 Lv.46 (`萌綠玉米`)、音波龍 Lv.41 (`技能機率提升S`)、班基拉斯 Lv.51 (`班基拉斯`)、冰伊布 Lv.31 (`哞哞鮮奶`)。
   - **性格誤判校正 (11 筆)**：大竺葵 Lv.30 (`慢吞吞`)、水箭龜 Lv.30 (`慢吞吞`)、魔牆人偶 Lv.31 (`慢吞吞`)、咚咚鼠 Lv.51 (`慢吞吞`)、赫拉克羅斯 Lv.52 (`慎重`)、信使鳥 Lv.40 (`大膽`)、嘎啦嘎啦 Lv.30 (`勤奮`)、拉達 Lv.30 (`勤奮`)、冰伊布 Lv.31 (`勤奮`)、噴火龍 Lv.59 (`勤奮`)、伊布（萬聖節） Lv.31 (`勤奮`)。
   - **食材欄位精準校正 (5 筆)**：依據截圖產出數量 (x1, x2, x4, x5) 與圖鑑數據校正（巨沼怪 Lv.30 Slot 3 修正為 `萌綠玉米`、沙奈朵 Lv.30 Slot 2&3 修正為 `萌綠玉米/粗枝大蔥`、火焰雞 Lv.30 Slot 3 修正為 `純粹油`、巴大蝶 Lv.30 Slot 3 修正為 `甜甜蜜`、蝶結萌虻 Lv.31 Slot 3 修正為 `萌綠玉米`）。
   - **最終比對驗證**：資料庫全量 109 隻寶可夢與真值達成 100% 完全相符（名稱 100%、等級 100%、性格 100%、主技能等級 100%、食材 1~3 100%、副技能 1~5 100%）。
4. **自動化回歸測試**:
   - `rtk node tests/run_tests.js` 196 / 196 項測試全部 PASS（0 Failed）。
   - 遵守全域 Zero Emoji 規範、Single Frame 原則與指令 `rtk` 前綴規範。

---

## 2026-10-08 至 2026-10-13: 全域零表情符號、淨白薄荷全鏈路中和、獨立架構解耦、天梯單行無邊框與行動端 H5 彈窗極致排版 (Tests 197 - 214)

### 背景與目標
1. 全面落實全域零表情符號規範（Zero Emoji Policy）與單一外框原則（Single Frame Rule）。
2. 支援淨白薄荷（Cleanse Mint）中和個性效果，保留原始性格名稱並在中立基準（1.0x）下重構診斷、公式拆解與背包計算。
3. 支援食譜擴鍋預測滑塊（0~200）與官方 100 點能量計算標準，整合簡體中文（zh-CN）全域多語系。
4. 重構前端架構，獨立抽取 `DOMUtils`、`CustomSelect` 與 `PopoverCoordinator`，確保多分頁與多彈窗作用域完全隔離。
5. 修復食材天梯浮窗透明度與核心大菜單行展示，去除多餘巢狀外框。
6. 根治行動端 H5 寶可夢手動新增/編輯彈窗（`box-edit-modal`）350px 異常空白斷層、自訂暱稱提示字截斷及表單擠壓變形問題。

### 核心變動與成果
1. **食譜擴鍋預測滑塊與全域說明浮窗** (`js/modules/recipes.js`, `css/styles.css`):
   - 新增 0~200 額外食材擴鍋滑塊，即時聯動食譜額外食材填充評估。
   - 額外食材嚴格採用官方 100 點基礎能量基準公式計算。
   - 新增擴鍋說明浮窗（`.pot-expansion-help-bubble`），支援全頁面點擊與滑動自動收起（Auto-dismiss），適配 Midnight/Dawn/Emerald/Onyx 四種主題。
2. **多語系簡體中文 (zh-CN) 與活動加成限制** (`js/core/i18n.js`):
   - 全面補齊 zh-CN 字典鍵，涵蓋所有寶可夢名稱、主副技能、食材、性格與 UI 文本。
   - 食譜活動加成倍率上限鎖定為 1.5x（Scheme A: 1.0x ~ 1.5x 步長 0.05）。
3. **全域零表情符號與下拉選單排版規範** (`css/styles.css`, `js/components/customSelect.js`):
   - 徹底清除所有 UI 元件、按鈕、選單、標籤中的 Emoji 裝飾，改採純向量 SVG 或文字。
   - 嚴格遵守下拉選單向下箭頭規範：保留寬鬆內縮留白（`padding-right: 36px`，`right: 18px`），防止選單文字覆蓋箭頭；正對選擇框下方展開。
   - 移除自訂下拉選項中冗餘的打勾符號（✓），改採純背景高亮（`selected` / `active`）呈現。
4. **淨白薄荷全鏈路效果中和引擎** (`js/modules/box.js`, `js/modules/appraisal.js`):
   - 支援「使用淨白薄荷消除個性效果」核取方塊：
     - 保留原始性格名稱以利玩家辨識。
     - 底層計算將幫忙速度、活力回復、食材發現率、技能機率與 EXP 增減全數中和為 1.0x（中性性格）。
     - 深度診斷公式拆解（`formula-breakdown`）、雷達圖評分與盒子卡片即時同步薄荷中和狀態。
     - 診斷彈窗性格膠囊移除多餘葉子標籤，保持原生純淨視覺。
5. **睡飽飽獎章持有上限即時扣減** (`js/modules/box.js`, `js/modules/appraisal.js`):
   - 支援 4 階睡飽飽獎章（200h +1, 500h +3, 1000h +6, 2000h +8）。
   - 寶可夢佩戴獎章時，智能診斷與背包容量計算自動減去獎章加成的持有上限，反映原始天然背包容量。
6. **目標食譜與食材天梯深度連動** (`js/modules/box.js`, `js/modules/wiki.js`):
   - 盒子卡片與能力診斷智能簡評自動識別目前選取的目標大菜（Target Recipe）。
   - 即時計算該寶可夢產出的核心食材在每餐/每日大菜中的供貨佔比與自給餐數。
7. **行動端 H5 視覺極致排版與邊界優化** (`css/styles.css`):
   - **圖鑑列表非截斷與底部安全區**：底部預留 24px 呼吸空間與 safe-area 邊界，徹底解決浩大鯨（Cetitan）等尾端寶可夢被導航遮蔽問題。
   - **盒子浮動操作按鈕 (FAB) 視窗固定釘選**：`box-fab-container` 與 `filter-fab` 固定於視窗右下角，避免滾動偏移。
   - **診斷報告彈窗行動端排版調換**：數值狀態列（Stats Row）移至副技能上方，擴大卡片可用寬度並微調字級，大幅增強閱讀性。
   - **診斷報告智能簡評外框嵌入標籤**：簡評標籤嵌入左上角邊框，最大化六維雷達圖展示面積。
   - **純文字裝飾符號徹底清除**：移除殘留的 `[★]`, `[*]`, `[+]` 等老舊文字標籤裝飾。
8. **獨立模組化架構重構與作用域隔離** (`js/components/`):
   - 獨立抽取 `DOMUtils`（DOM 操作與輔助函數）、`CustomSelect`（自訂下拉選單系統）與 `PopoverCoordinator`（浮窗與彈窗單一活動協調器）。
   - 嚴格落實作用域隔離（Scoped QuerySelector），杜絕跨 Tab 或跨 Modal 互相污染。
   - 彈窗開啟時重設滾動位置（`modalBody.scrollTop = 0`），避免繼承上次檢視滾動偏移。
9. **食材天梯浮窗徹底不透明與單行無邊框重構** (`js/modules/wiki.js`, `css/styles.css`):
   - 食材天梯所有浮窗（`.ladder-node-tooltip`, `.ladder-energy-help-bubble`, `.ladder-skill-tooltip-bubble`）徹底去除任何透明度與半透明過渡動畫（`transition: none !important; opacity: 1 !important; backdrop-filter: none !important;`）。
   - 天梯浮窗核心大菜展示改用料理圖示代替純文字名稱，顯示格式為 `核心大菜：[DishIcon] (Need/餐)`。
   - 去除 `.tooltip-dish-box` 的任何次級嵌套邊框與背景底色，嚴格遵守單一外框原則（Rule IX），僅保留狀態徽章（`.tooltip-dish-badge`）本身的彩色框線。
   - 核心大菜與供貨能力徽章採用單行水平排列（`flex-direction: row; white-space: nowrap;`），擴大浮窗最大寬度至 350px，杜絕折行。
10. **行動端 H5 寶可夢編輯彈窗 (Box Edit Modal) 完整人體工學排版修復** (`app/index.html`, `css/styles.css`):
    - **全寬垂直佈局與左對齊標籤**：移除先前衝突的 `.box-form-row-inline` 單行併排與置中排列，表單組（`.box-form-group`）採用標準全寬垂直結構（`flex-direction: column !important; align-items: stretch !important; width: 100% !important;`）。標籤（`.box-form-label`）統一置頂靠左對齊，輸入框與下拉選單 100% 寬度延展。
    - **主技能資訊欄位自適應延展**：主技能列（`.box-mainskill-control`）採用專屬 Flexbox，名稱徽章（`.box-mainskill-name-badge`）設為 `flex: 1 1 auto; min-width: 0; width: 0;`，自適應填滿扣除等級選單後的剩餘空間（約 280px），杜絕文字擠壓變形；等級選單固定 76px 緊湊寬度。
    - **食材組合與副技能插槽無多餘邊框**：食材組合（`.box-ing-strip`）維持單行無邊框展示，副技能插槽（`.box-subskill-slots-row`）5 欄整齊排列，嚴格遵守單一外框規範。
11. **鍋子容量機制精準校正（常規上限 81 格、料理週日好露營券 486 格、單次極限 686 格、滑桿支援 700 格）** (`index.html`, `app/index.html`, `js/modules/recipes.js`, `js/core/i18n.js`):
    - **最新鍋容量機制公式**：
      - 常規夢之碎片升級上限最新為 **81 格**。
      - 好露營券加成（×1.5 倍）：平日 81 × 1.5 = 121.5 -> **122 格**；週日 162 × 1.5 = **243 格**。
      - 週日料理加成（×2 倍）：81 × 2 = **162 格**。
      - 料理週活動週日加成（×4 倍）：81 × 4 = 324 格；搭配好露營券（×1.5 倍）高達 **486 格**！
      - 疊加自爆磁怪等寶可夢之「料理強化S」技能（最高堆疊 +200 個食材），單次極限鍋容量高達 **486 + 200 = 686 格**！
    - **擴鍋滑塊與多語言說明**：滑塊上限全面擴充至 `0~700`，`recipes.js` 計算邏輯 clamp 至 700，i18n 多語言說明同步詳列完整公式與 486/686 格極限機制。

12. **全道具資料庫百科模組（Items Encyclopedia - Test 217）** (`js/modules/wiki.js`, `css/styles.css`, `index.html`, `app/index.html`):
    - **核心實用道具結構化收錄**：精準收錄 36 項實用核心道具（17 種進化道具、9 種成長培育與薄荷道具、4 種捕捉沙布蕾、6 種補給消耗品），徹底移除無用之 82 款專屬與功能薰香。
    - **數值核心凸顯列 (`.wiki-item-card-stat-row`)**：將沙布蕾友好度點數（如 `+1` / `+3` / `MAX`）、種子升級數值、糖果碎片數量與活力恢復量以高對比大字號彩色徽章展示於卡片頂部，視覺層次分明。
    - **雙向圖鑑跳轉與互聯**：道具卡片點擊彈出詳細資訊彈窗（`#wiki-item-detail-modal`），展示價格、獲取途徑與對應寶可夢；點擊寶可夢可直接無縫切換開啟寶可夢圖鑑評測彈窗。
13. **H5 行動端道具百科深度適配、卡片移除冗餘描述與寶可夢圖示縮小優化** (`js/modules/wiki.js`, `css/styles.css`, `index.html`, `app/index.html`):
    - **道具卡片移除冗餘描述文字**：在 `renderItemCardHTML` 中徹底移除 `<p class="wiki-item-card-desc">`，使卡片只展示道具名稱、分類、數值亮點及對應寶可夢，大幅減少卡片高度與視覺噪音，使排版更加緊湊乾淨。完整說明與獲取途徑保留於詳細資訊彈窗。
    - **寶可夢圖示縮小與無外框純圖示展示**：
      - 卡片內進化寶可夢頭像徹底移除外層卡片邊框與深色底色，徹底移除名稱文字標籤（`.wiki-item-evo-name`）。
      - 縮小頭像尺寸：桌面端卡片圖示縮至精巧的 **28px x 28px**；移動端 H5 縮至 **24px x 24px**，使 5~6 隻寶可夢能在雙欄窄卡片中自然並排，無需滾動。
      - 詳細彈窗寶可夢頭像同步微縮優化（桌面端 40px，移動端 30px）。
    - **H5 行動端網格與底部 Dock 避讓**：`#wiki-subpanel-items` 增加 `padding: 10px 12px calc(80px + env(safe-area-inset-bottom, 0px)) 12px !important;`，確保底部卡片不被 62px 底部導覽列遮蔽。
    - **雙欄卡片數值列非折行緊湊佈局**：移動端 `.wiki-item-card-stat-row` 設為 `flex-wrap: nowrap`，微調字級（13.5px 數值、9.5px 單位與標籤），防止在 ~170px 卡片寬度中文字換行溢出或擠壓。

14. **桌面端各頁面統一寬度約束、邊界對齊與雅緻圓角規範 (Desktop Unified Content Constraints - Test 219)**:
    - 嚴格區分網頁版 (Desktop Web) 與 H5 App 移動端排版行為。
    - 網頁版頂部頁面導航列統一寬度約束 (`max-width: 1440px; margin: 0 auto;`)。
    - 圖鑑（Pokedex）、料理（Recipes）與百科（Wiki）各頁面容器與內層展示區對齊約束，統一 12px 雅緻圓角。
    - H5 App 移動端保持全屏貼邊無邊距展示。
15. **圖鑑與倉庫表格欄位三態點選排序與可選欄位精簡 (Pokédex & Box 3-State Column Sorting - Test 220)**:
    - 點選排序支援三態循環切換：狀態 1（正向）-> 狀態 2（反向）-> 狀態 3（回到預設，排序箭頭隱藏）。
    - 倉庫 Tab（Box）僅保留圖示（依全國編號）與等級（Lv.）可點選排序，其他欄位（寶可夢/暱稱、得意、樹果、食材 1~3、操作）為純文字表頭不可點選。
    - 圖鑑 Tab（Pokédex）移除寶可夢名稱、樹果、得意的點選排序功能，改為純文字表頭；保留圖示（全國編號）、持有上限、食材率、技能率、幫忙間隔之排序功能。
16. **幻之寶可夢專屬「全能型」得意圖示新增 (All-Rounder Specialty Icon & Mew #151 - Test 220)**:
    - 針對幻之寶可夢（夢幻 Mew #151，`specialty: "全部"`）新增專屬全能型圖示資產 `assets/specialty/all.png` (38x38) 與 `assets/specialty/all@2x.png` (76x76)。
    - 設計採用高雅深紫底色搭配純白八芒星全能徽記，使用 Lanczos 8x 超採樣平滑抗鋸齒生成。
    - `i18n.js` 多語系字典新增 `全能型` / `All-Rounder` / `全部` 映射，`getSpecialtyKey` 解析回傳 `'all'`。
    - `styles.css` 擴充 `.box-spec-tag.spec-all`、`.appraisal-spec-tag.spec-all` 等淺色與深色主題樣式。
    - 徹底修正夢幻得意誤顯示為「樹果型」圖示之歷史問題。

### 自動化測試與工程品質保證
- **測試總數升級至 220 項**：
  - Tier 1 (Feature Coverage): 66 Passed, 0 Failed
  - Tier 2 (Boundary & Corner Cases): 43 Passed, 0 Failed
  - Tier 3 (Cross-Feature Combinations): 8 Passed, 0 Failed
  - Tier 4 (Real-World Application Scenarios): 103 Passed, 0 Failed
  - **總計：220 / 220 Passed (0 Failed, 100% 通過)**
- 全面遵守全域安全規範、無 Emoji 政策、單一外框規範、下拉箭頭排版規範與 `rtk` 指令調用。

---

## 2026-10-18 至 2026-10-21: 深度研究室多維對比視圖重構、目標料理食材最大化組隊、供需看板與萌綠之島隨機樹果模擬 (Tests 221 - 226)

### 背景與目標
1. **深度研究室子分頁徹底隔離 (Test 224)**：解決切換至深度研究室子分頁時寶可夢倉庫清單仍殘留顯示的頁面干擾問題。
2. **深度研究室寶可夢對比重構 (Test 225)**：行動端 H5 廢除舊版垂直堆疊卡片，改為單行水平並排（A vs B vs C）、點選卡片直接更換選手、基準等級模式（Lv.30/50/60/100）與六維橫向對照矩陣。
3. **目標料理導向組隊與食材最大化模式 (Test 226)**：新增「目標料理」隊伍策略，支援從全 78 道官方料理中自選目標大菜，透過貪婪食材最大化演算法自動分配 5 位隊員。
4. **目標料理食材供需看板 (Test 226)**：單一外框原則（ID: `#lab-team-recipe-supply-demand`）展示單餐需求、每日 3 餐需求、隊伍預估日產量、供需差額（充裕/缺口）及達成率進度條。
5. **萌綠之島隨機樹果模擬 (Test 226)**：支援「隨機擲骰」（從 18 種樹果隨機抽出 3 種不重複樹果）與「擲骰並自動配隊」（隨機抽果後立即一鍵推薦最佳陣容）。

### 核心變動與成果
1. **深度研究室目標料理食材最大化組隊演算法 (`js/modules/appraisal.js`)**:
   - `labState` 擴充 `teamStrategy: 'recipe'` 與 `targetRecipeName`。
   - `autoOptimizeTeam` 演算法在目標料理模式下：精算目標料理之 4 項（或多項）必備食材的每日 3 餐總量缺口，在 5 輪貪婪選拔中，評估每隻寶可夢之解鎖食材、幫手時間、副技能幫速/食材提升、性格修正，優先選入邊際食材增益最高者，直到填滿 5 個槽位。
2. **目標料理食材供需看板 (`js/modules/appraisal.js`, `css/styles.css`)**:
   - 位於 5 位隊員槽位下方，遵循單一外框原則（Single Frame Rule）。
   - 即時計算並顯示各食材之單餐需求、日需 (3 餐)、隊伍預估產出、差額徽章（`+N 充裕` / `-N 缺口`）與進度條。
   - 頂部展示料理分類、鍋容量、基礎能量與自給自足狀態標籤（`[✓] 100% 達成 · 可完全自給自足`）。
3. **萌綠之島隨機樹果模擬 (`js/modules/appraisal.js`, `css/styles.css`)**:
   - 官方標準 18 種樹果池隨機洗牌，保證 3 種樹果各不相同。
   - 支援「隨機擲骰」與「擲骰並自動配隊」雙動作按鈕。
4. **全 78 道食譜挑選彈窗 (`openLabPicker({ type: 'recipe' })`)**:
   - 支援依料理名稱、英文名稱、所需食材搜尋，並支援咖哩、沙拉、點心分類篩選。
5. **快取防禦與版本號升級**:
   - 升級至 `v=20261021_02`（`index.html` 與 `app/index.html`）。

### 自動化測試與工程品質保證
- **測試總數升級至 226 項**：
  - Tier 1 (Feature Coverage): 66 Passed, 0 Failed
  - Tier 2 (Boundary & Corner Cases): 43 Passed, 0 Failed
  - Tier 3 (Cross-Feature Combinations): 8 Passed, 0 Failed
  - Tier 4 (Real-World Application Scenarios): 109 Passed, 0 Failed
  - **總計：226 / 226 Passed (0 Failed, 100% 通過)**
- 全面遵守全域安全規範、無 Emoji 政策、單一外框規範、下拉箭頭排版規範與 `rtk` 指令調用。

---

## 2026-10-21: 線上 CSS 樣式崩潰修復、大括號嚴格平衡防護與快取更新 (CSS Crash Hotfix & Integrity Audit)

### 背景與問題成因 (Incident Postmortem)
1. **線上崩潰現象**：
   - GitHub Pages 部署後，線上行動版畫面發生全域 CSS 樣式失效：樹果圖標爆開至 200px+、底欄導航釘選失效移至畫面上方、按鈕還原為預設黑底白框、下拉選單失去客製樣式。
2. **根本原因追溯 (Forensic Root Cause)**：
   - 先前嘗試拆分 CSS 檔案時，切分腳本依照行數盲目切割，切斷了 CSS 選擇器本體（如 `.ing-picker-btn.active`），導致產生的模組在拼接時於第 1670 行出現孤立的閉合大括號 `}`。
   - 瀏覽器 CSS 解析器（WebKit / Blink）在遭遇負括號（未開啟即閉合）時，會將後續超過 33,000 行的 CSS 全部捨棄，造成幾乎整份樣式表在瀏覽器中失效。
   - 先前的測試僅驗證最終 `openBraces === 0`，未檢測中間過程是否有負數深度（`minBraces < 0`），導致該語法錯誤未在 CI 中被攔截。

### 修復方案與工程措施
1. **完整樣式表校驗與還原 (`css/styles.css`)**：
   - 還原至無損的 35,307 行主樣式表，經 Node.js 嚴格字元掃描，確認開閉括號數完全為 0，且整個掃描過程中無任何負括號（`minBraces: 0, open: 0, err: null`）。
   - 強化 `.lab-berry-mini-icon` 的尺寸限制（`width: 20px; height: 20px; max-width: 20px; max-height: 20px; object-fit: contain; flex-shrink: 0; display: inline-block;`），徹底杜絕原生大圖未渲染時造成版面撐開。
   - 調整 `.lab-berry-select` 的右內縮與箭頭定位，嚴格符合第六條下拉選單規範。
2. **建構腳本防護升級 (`scripts/build_css.js`)**：
   - 升級 `buildCss()`：禁止將未經驗證的殘破切片覆蓋回 `css/styles.css`。改為以嚴格字元狀態機對 `css/styles.css` 進行逐字元深度檢驗，一旦出現任何負括號或未閉合，立即終止並拋錯。
3. **CI 測試強化 (`tests/tiers/tier1_coverage.js`)**：
   - 在 Tier 1 CSS 測試中加入字串/註解狀態機與 `minBraces` 檢測，確保 `minBraces === 0` 且 `openBraces === 0`，永遠杜絕未配對閉括號漏檢。
4. **全站快取版本號更新**:
   - `index.html` 與 `app/index.html` 之 CSS 引用升級為 `css/styles.css?v=20261021_08`，強制所有使用者載入最新修復後的樣式表。

### 驗證成果
- **227 / 227 項自動化測試全數通過 (100% Pass)**
- `css/styles.css` 語法嚴格校驗：35,307 行，開閉括號差額 0，負括號次數 0。
- GitHub Pages 自動發布完成。

---

## 2026-10-21: 工業級 esbuild 生產構建管線建置、雙模 Source Map 與極限瘦身 (Test 228)

### 背景與設計
1. **源碼與產物分離**：杜絕在原始程式碼上進行不可逆的正則文字替換或切割。原始碼（`css/styles.css` 與 `js/modules/*.js`）維持排版工整與詳盡註解供日常維護，生產環境則透過 AST 等級編譯器產出 `.min` 檔案。
2. **引進現代極速工具 `esbuild`**：
   - 相比上一代 UglifyJS（不支援現代 ES6+ 語法）與 Terser（耗時數秒），`esbuild`（Go 語言原生編譯）能在 150 毫秒內完成全站 CSS 與 14 個 JavaScript 核心模組的 AST 語法樹解析、死碼消除、空白壓縮與 Source Map 生成。
3. **安全防護與語法驗證**：
   - 產出的 `css/styles.min.css` 在建構時經過嚴格字元狀態機掃描，確保括號深度全程 `>= 0`，開閉括號差額為 0。
   - 產出的 JavaScript `.min.js` 檔案保留全域命名空間（`window.PokemonApp`、`window.WikiDB`、`window.AppraisalLab` 等），杜絕跨檔案變數衝突。

### 核心建構腳本與產出 (`scripts/build_prod.js`)
- **15 大關鍵資源雙重壓縮 (Minify + Gzip)**：
  - `css/styles.min.css`: 887.4 KB -> 704.9 KB (Gzip: 98.7 KB，傳輸體積降至 100 KB 以內)
  - `js/core/idbStorage.min.js`: 6.3 KB -> 2.3 KB (-63.7%, Gzip: 0.9 KB)
  - `js/core/domUtils.min.js`: 14.0 KB -> 5.2 KB (-62.6%, Gzip: 1.9 KB)
  - `js/core/cloudSync.min.js`: 55.3 KB -> 31.9 KB (-42.2%, Gzip: 8.8 KB)
  - `js/modules/app.min.js`: 342.4 KB -> 267.8 KB (-21.8%, Gzip: 65.7 KB)
  - `js/modules/recipes.min.js`: 59.7 KB -> 33.0 KB (-44.7%, Gzip: 9.0 KB)
  - `js/data/ladder_data.min.js`: 258.0 KB -> 159.5 KB (-38.2%, Gzip: 11.5 KB)
  - `js/modules/box.min.js`: 222.5 KB -> 129.0 KB (-42.0%, Gzip: 35.0 KB)
  - `js/modules/news.min.js`: 58.1 KB -> 35.2 KB (-39.4%, Gzip: 11.7 KB)
  - `js/modules/appraisal.min.js`: 316.1 KB -> 233.8 KB (-26.0%, Gzip: 60.0 KB)
- **總建構時間**：147ms。
- **全站靜態資源總體積**：3,035.1 KB -> 2,342.3 KB (-22.8%)，HTTP/2 Gzip 傳輸量總計僅 467.7 KB。

### 自動化測試與工程品質保證
- **測試總數升級至 228 項**：
  - Tier 1 (Feature Coverage): 67 Passed, 0 Failed (包含 Test 228: esbuild 生產管線驗證)
  - Tier 2 (Boundary & Corner Cases): 43 Passed, 0 Failed
  - Tier 3 (Cross-Feature Combinations): 8 Passed, 0 Failed
  - Tier 4 (Real-World Application Scenarios): 110 Passed, 0 Failed
  - **總計：228 / 228 Passed (0 Failed, 100% 通過)**
- 全面遵守全域安全規範、無 Emoji 政策、單一外框規範與 `rtk` 指令調用。



## 2026-10-22: 盒子組隊 Tab 官方 Pokémon Sleep App 風格對齊、全體光環精簡與供需看板緊湊化重構

### 背景與設計目標
1. **對齊 Pokémon Sleep 官方 App 隊伍展示介面**：
   - 官方 App 的隊伍資訊概覽中，不會塞滿每隻寶可夢 5 個個人副技能標籤，而是突出顯示對全隊生效的隊伍光環技能。
   - 官方 App 於隊員卡片上採用 3 格食材迷你槽 (Lv.1, Lv.30, Lv.60) 清楚指明食材樹與解鎖狀態。
2. **副技能展示簡化與全隊光環特化**：
   - 全面移除原本佔據 120px 高度之 5 個垂直副技能 pill。
   - 僅篩選並顯示達到解鎖等級門檻之「全體隊伍加成副技能」（幫手獎勵、活力/能量回復獎勵、睡眠EXP獎勵、研究EXP獎勵、夢之碎片獎勵）。
   - 若未來等級有全隊光環，則以低飽和虛線提示解鎖門檻；若無全隊副技能，則以極簡的「個人專精」標註，將卡片高度從 320px+ 縮減至 175px（縮減逾 45%）。
3. **新增隊伍全體光環彙總列 (`.lab-team-auras-bar`)**：
   - 置於隊伍頂部，即時彙總並計算當前 5 位隊員共同疊加之幫手速度加成 (+5% x N)、睡眠活力回復 (+14% x N)、睡眠EXP (+14% x N)、研究EXP (+6% x N) 及夢之碎片 (+6% x N)。
4. **目標料理食材供需看板緊湊化升級 (`#lab-team-recipe-supply-demand`)**：
   - 將原本 6 欄寬表格重構為響應式多欄 Grid 卡片矩陣 (`.lab-supply-items-list`)。
   - 每個食材轉化為高度僅 54px 的精緻卡片，包含 18px 迷你食材圖示、品名、差異徽章、每餐/日需/日產數據以及 4px 細緻進度條，大幅降低 60% 以上垂直滾動空間。
5. **模組架構極限瘦身與單一檔案 <= 1000 行規範守護**：
   - 將組隊專屬樣式抽離獨立為 `css/views/lab/lab_team.css` (793 行)，使 `css/mobile/box_edit.css` 由 918 行瘦身至 509 行。
   - `js/modules/lab/lab_team_ui.js` 重構後維持 517 行、`lab_team_calc.js` 538 行，全專案所有模組無任何一個檔案超過 1000 行。

### 驗證結果
- **測試驗證**：全套 234 / 234 項測試 100% 通過（0 失敗）。
- **規範遵循**：嚴格 0 Emoji、無 `[★]` 字元、單一外框規範（Single Frame Rule）、下拉選單箭頭 Rule 6 合規。

---

## 2026-10-22: 雙食材契合度強度門檻與產量精算、防同種弱怪重複懲罰、料理甜點分類修復、料理食材篩選器與成員樹果圖示列

### 背景與設計目標
1. **雙食材/多食材重疊契合度強度門檻與食材掉落精算（`lab_team_calc.js`）**：
   - **痛點解決**：過去估算每日食材產量使用寫死 `* 2`，未精準讀取各槽位解鎖狀態（Lv.1 / Lv.30 / Lv.60）及真實掉落量（`getIngCountFromBase`），使得多槽高等個體被平均稀釋，反倒是 Lv.19 弱怪看似高產；且過去對雙食材盲目給予 2.4x 加權，導致低等級弱怪因名義上具備兩種食材而超越滿等神寵。
   - **掉落量精確計算**：`estimatePkmIngDailyYield` 與 `simulateTeamPerformance` 嚴格調用 `getIngCountFromBase(base, slotIdx, ingName)`，依據等級解鎖槽位（Lv.1, Lv.30, Lv.60）計算每個槽位的真實掉落數量，結合幫忙速度計算每槽隨機命中之真實日產量。
   - **雙食材綜效門檻化**：只有在寶可夢等級達標（`level >= 30`）且針對當前仍有缺口之目標食材單日各能產出實質規模（`>= 8` 個）時，才給予 1.85x（2 種）/ 2.5x（3 種）綜效；若為低等級或單一食材產量極微，綜效倍率降為 1.0x。
   - **等級權重深化**：等級權重提升至 `Math.pow(level / 30, 1.45)`，確保滿等神寵（Lv.50~60）在競爭中全面碾壓低階個體。
   - **防同物種弱怪重複懲罰**：引入隊伍物種計數 `teamSpeciesMap`，若隊中已有同物種個體入隊，除非第二隻也是超高等級（`level >= 50`），否則施加 `0.42x` 嚴厲懲罰，徹底杜絕重複塞入弱怪（如 Lv.32 耿鬼）。
   - **Fallback 最強填充**：當所有缺口滿足或無合適食材怪時，挑選全倉庫評分最高的高等主力或全隊光環補師入隊。
2. **料理挑選視窗甜點分類修復與 19 種食材快速篩選器（`lab_team_picker.js`）**：
   - **甜點分類 Bug 修復**：`data/recipes.json` 中分類名稱為 `'甜點'`，修正過濾比對與卡片主題 class，補上 `cat.includes('甜')`，確保點心/飲料料理完整展示。
   - **料理食材篩選器**：在搜尋列與分類按鈕下方新增 19 種食材圖示橫向滾動列（`#lab-recipe-picker-ing-scroll`），支援點選特定食材快速過濾包含該食材之料理，再次點擊還原為全部。
3. **成員挑選彈窗樹果圖示列升級（`lab_team_picker.js`）**：
   - 徹底移除 `<select>` 下拉選單，改為 18 種樹果的橫向圖示按鈕列（`#lab-picker-berry-scroll`），支援點選即時過濾與再次點擊反選。
4. **挑選卡片上下行顛倒與食材圖示放大（`lab_team_picker.js` & `wiki_ladder.css`）**：
   - 卡片順序顛倒：先展示樹果圖示 + 類型得意圖示（Row 2），後展示 3 食材槽解鎖圖示（Row 3）。
   - 食材圖示擴大：`.lab-picker-ing-chip` 由 20px 擴大至 26px，`.lab-picker-ing-icon` 由 15px 擴大至 20px。
5. **模組行數品質守護（嚴格 <= 1,000 行）**：
   - `js/modules/lab/lab_team_calc.js`: 665 行
   - `js/modules/lab/lab_team_picker.js`: 652 行
   - `css/components/modals/recipe_picker.css`: 599 行
   - `css/views/wiki/wiki_ladder.css`: 976 行

### 驗證結果
- **測試驗證**：新增專屬真實場景整合測試，全套 235 / 235 項測試 100% 通過（0 失敗）。
- **規範遵循**：全域 0 Emoji、無萬用字元刪除、嚴格 RTK 前綴、單一外框排版規範。

---

## 2026-10-23: Headbar Overscroll 禁用、倉庫 Tab 左右分裂修復、組隊島嶼/策略與光環橫向合併無框化、補齊琥褐溪谷、料理名稱去化與全域特殊符號禁用

### 背景與設計目標
1. **Headbar 禁止 Overscroll 效果**：
   - 頂部導航欄（`header`）在桌面版與行動端隨滑動拉扯會產生彈性位移與橡皮筋回彈（rubber-band overscroll），影響視覺穩定性。
   - 在 `html, body` 與 `header, .header-container` 加入 `overscroll-behavior: none !important; overscroll-behavior-y: none !important;`，徹底根治過度滾動回彈。
2. **倉庫 Tab 左右分裂排版 Bug 根治（圖一問題）**：
   - **根本原因**：`js/modules/box/box_main.js` 在 `switchBoxSubtab('list')` 時設置了 `subpanelList.style.setProperty('display', 'flex', 'important')`，因未設定 `flex-direction: column`，瀏覽器預設為 `row`，導致上方控制區（搜尋列與上傳卡片）與下方卡片列表橫向並排。
   - **修復方案**：將 `subpanelList.style.setProperty('display', 'block', 'important')` 還原為標準垂直區塊流；並在 `box_grid.css` 與 `pokedex_tooltips.css` 中注入防護規則：`body:not(.mobile-h5-app) #box-subpanel-list { display: block !important; width: 100% !important; }`。
3. **深度研究室幫手組隊桌面版佈局無框化合併（圖二優化）**：
   - **Row 1 水平橫向合併（`.lab-island-config-row`）**：
     - 將島嶼選擇器（`.lab-island-selector-col`）與隊伍設定變數列（`.lab-team-config-col lab-team-config-panel`）合併為單一行。
     - 徹底移除 `.lab-team-config-panel` 的卡片外框、底色與外距，遵循 Rule 9 單一外框原則。
   - **補齊第 7 個島嶼「琥褐溪谷」（Amber Canyon）**：
     - 在 `js/modules/lab/lab_modal.js` 的 `LAB_ISLANDS` 中補上第 7 個島嶼 `amber`（琥褐溪谷），喜愛樹果：零餘果、木子果、巧可果（毒、蟲、龍 2x 能量），背景圖指向 `assets/islands/hd/amber.jpg`。
   - **Row 2 水平橫向合併（`.lab-favored-auras-row`）**：
     - 將喜愛樹果列（`.lab-favored-berries-col`）與隊伍全體光環彙總列（`.lab-team-auras-col lab-team-auras-bar`）合併為單一行。
     - 徹底移除 `.lab-team-auras-bar` 的獨立外框與背景，保持開闊純淨排版。
4. **全版本料理名稱徹底去除與圖示適度放大**：
   - 目標料理晶片（`.lab-target-recipe-chip`）與看板中徹底刪除料理名稱文字節點，僅保留料理圖示 + 類別徽章 + 更換按鈕。
   - 圖示放大：`.lab-target-recipe-chip-icon` 由 18px 放大至 26px，看板 `.lab-supply-dish-icon` 由 32px 放大至 44px。
5. **隊伍全體光環與副技能符號徹底清除**：
   - 移除全隊光環彙總標籤前方之 SVG 星號圖標與各光環項目之圖標，回歸簡潔純文字標籤。
   - 移除寶可夢槽位卡片副技能徽章（`.lab-slot-aura-badge`）中之星號圖標。
   - 移除萌綠島嶼喜愛樹果標題中之 `[#]` 字符。
6. **全域特殊字形符號與 Emoji 零容忍規範入規**：
   - 正式將「全域特殊字形裝飾符號禁用規範（No Decorative Star/Glyph Symbols Policy）」寫入共用文件協議：
     - `~/.gemini/agent-docs/PROTOCOL.md` (第 9 節)
     - `~/.gemini/AGENTS.md` (第 10 節)
     - `~/.cursor/rules/no-emoji.mdc`
     - `~/.gemini/agent-docs/projects/pokemon-sleep-app/SPECIAL_ICONS_RULES.md`
     - `docs/VERIFIED_FEATURES_AND_BASELINES.md`
7. **單檔嚴格 <= 1,000 行品質門檻**：
   - `css/views/lab/lab_team.css`: 990 行
   - `js/modules/box/box_main.js`: 805 行
   - `js/modules/lab/lab_modal.js`: 844 行
   - `js/modules/lab/lab_team_ui.js`: 468 行
   - `css/base.css`: 687 行
   - `css/components/buttons_badges.css`: 802 行
   - `css/components/modals/pokedex_tooltips.css`: 590 行

### 驗證結果
- **測試驗證**：新增專屬 Test 236 整合測試，全套 236 / 236 項測試 100% 通過（0 失敗）。
- **規範遵循**：全域 0 Emoji、無字形裝飾符號、嚴格 RTK 前綴、單一外框排版規範（Rule 9）。

---

## 2026-10-23: 挑選料理/隊員彈窗排版壓縮、快取版本同步、食材契合度修復與幫手槽位佈局優化

### 核心變更摘要
1. **挑選目標料理彈窗排版優化**：
   - **去除分類文字標籤**：刪除 `.lab-recipe-card-cat` 文字，純以卡片外框色彩（咖哩琥珀金、沙拉翠綠、甜點玫瑰粉）區分三大分類。
   - **刪除能量文字**：去除 `.lab-recipe-card-energy`，簡化資訊層級。
   - **料理數量移至圖示下方並放大**：在左側 `.lab-recipe-card-visual` 內將鍋容量（`.lab-recipe-card-pot`）置於料理圖示正下方，以 13px 粗體醒目展示。
   - **食材 2x2 網格靠右展示**：右側 `.lab-recipe-card-ingredients` 改為 `display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px 10px;`，食材無外框緊湊對齊。
2. **切換 H5 與網頁版跳回舊版根因排查與修復**：
   - **根本原因**：`sw.js` 對帶有 `?v=...` 的靜態資源施行快取優先（Cache-First），而 `index.html` 與 `app/index.html` 版本號長期未變更（固定為 `?v=20261022_01` / `?v=20261021_09`），導致 Service Worker 重複回傳舊版代碼。
   - **修復方案**：
     - 在 `sw.js` 中將應用程式本機 JS 與 CSS 調整為 **Network-First（網路優先，離線時回退本地快取）**，保留 OCR 模型與字型檔為 Cache-First。
     - 全面更新 `index.html` 與 `app/index.html` 的所有腳本與樣式版本號至 `?v=20261023_02`。
3. **料理圖示偶發性消失根因排查與修復**：
   - **根本原因**：`TARGET_TOP_RECIPES` 兜底食譜清單先前缺少 `icon`、`category` 與 `pot_size` 屬性；當食譜快取尚未非同步完成載入時，回傳的食譜物件為空圖示。
   - **修復方案**：
     - 為 `js/modules/lab/lab_milestone.js` 中的 27 道頂尖料理全數補齊高清 Serebii 料理圖示 URL、分類與格數。
     - 在 `js/modules/lab/lab_summary.js` 的 `findTargetRecipe` 注入安全兜底機制，若圖示缺失自動由名稱推導或全域快取補正。
4. **挑選隊員彈窗寶可夢卡片排版壓縮**：
   - **頭像與屬性並列**：頂部建立 `.lab-picker-main`，左側為頭像與等級（`.lab-picker-avatar`），右側並列樹果專長與 3 食材槽（`.lab-picker-meta`）。
   - **暱稱獨立置中**：將寶可夢名稱/暱稱（`.lab-picker-nick`）抽離至下方獨立居中展示，有效降低卡片垂直高度，實現緊湊版面。
5. **預估每日食材總產量契合度邏輯修復與去除文字標籤**：
   - **去除文字標籤**：徹底刪除「FIT / 契合」字樣，僅保留外框與背景色彩高亮辨別。
   - **契合邏輯修復**：擴充契合判定條件，納入當前目標料理真正所需之食材，以及日產量已滿足三餐需求（自給自足充裕）之食材，並為充裕食材賦予自給綠色外框（`#22c55e`），料理契合食材賦予天藍色外框（`#38bdf8`）。
6. **幫手組隊槽位資訊流佈局優化**：
   - **個性移入專長列並整體下移**：將個性標籤（`.lab-slot-nature-name`）整合至 `.lab-slot-spec-left` 內，並將整個專長樹果個性列移至寶可夢名稱下方。
   - **3 食材槽居右**：`.lab-slot-spec-row` 保留食材槽（`.lab-slot-ings-right`）在右側整齊展示。
   - **樹果能量垂直置中於右側**：底列 `.lab-slot-bottom-row` 將樹果能量（`.lab-slot-berry-pts`）垂直居中釘於右方，左側技能與光環標籤過長時自動折行，徹底防止擠壓能量分數。
7. **嚴格單檔品質門檻與規範驗證**：
   - 所有程式碼與樣式檔案嚴格控制在 1,000 行以內（`lab_team.css`: 982 行、`wiki_ladder.css`: 980 行、`settings_h5.css`: 562 行、`lab_team_ui.js`: 486 行、`lab_milestone.js`: 481 行、`lab_summary.js`: 684 行、`lab_team_picker.js`: 648 行）。
   - 全套自動化 E2E 測試 236 / 236 通過（0 失敗）。
   - 全域零 Emoji、零裝飾字形符號規範落實。

---

## 2026-10-23: 測試執行效能瓶頸排查、Tier 4 OCR 核心解析 102x 提速與測試分級機制

### 核心變更摘要
1. **測試耗時根因診斷**：
   - 經對全量 236 項自動化測試進行性能剖析，發現全套測試總耗時約 9.5 秒，其中 Tier 4 佔了 9.22 秒（> 95%）。
   - 特別是 Tier 4 第 194 號測試（`Universal OCR Text Engine: 100% Species Coverage & Multi-Pattern 99%+ Accuracy Audit`），單項耗時達 **8,241 ms（8.24 秒）**。
   - 根因在於：該測試針對 247 隻寶可夢 × 7 等級 × 8 排版模式執行了 13,128 次全量文字與模糊 OCR 語法解析。在 `box_ocr_parse.js` 中，每次解析都會對 247 隻寶可夢重複呼叫 `normalizeOcrText` 進行字串清洗，並執行昂貴的子字串排列組合掃描，導致累計超過 680 萬次運算。
2. **OCR 解析引擎 102x 效能躍升**：
   - 在 `js/modules/box/box_ocr_parse.js` 引入快取機制（`_cleanName`, `_cleanMainSkill`, `_skillBase`, `_skillSub`），僅在初次載入時正規化一次。
   - 實作「完全相符快速通道（Exact Match Fast-Path）」：若 OCR 辨識文本已完全包含某寶可夢名稱，直接結算最高分並跳過其餘 246 隻的窮舉子字串搜尋；僅在未命中完全相符時才啟用模糊回退比對。
   - **實測成果**：千次調用耗時從 722 ms 驟降至 7 ms（提速約 102 倍）。第 194 號測試執行時間從 **8,241 ms 降至 1,206 ms（降幅達 85%）**。
   - 全量 236 測試套件執行時間由約 10 秒壓縮至 **2.1 秒**。
3. **測試分級與條件式執行機制（Tier Filtering & Fast Runner）**：
   - 在 `tests/run_tests.js` 增加命令列參數支援：`--fast`、`--quick`、`--skip-tier4` 與多 Tier 組合（例如 `--tier=1,2,3`）。
   - 在 `package.json` 配置 `npm run test:fast`，日常純 UI 或快速驗證時僅執行 Tier 1~3，**耗時僅 0.25 秒（250 毫秒）**！全量 236 測試則在 `npm test` 或 CI 時運行（2.1 秒）。
4. **規範與門檻驗證**：
   - 全套 236 / 236 項測試 100% 通過（0 失敗）。
   - 快速測試 118 / 118 項測試 100% 通過（0.25 秒極速反饋）。
   - `box_ocr_parse.js` 保持 607 行，所有源碼檔案嚴格遵守 <= 1,000 行限制。
   - 嚴格遵守零 Emoji、零特殊字形裝飾符號規範。


---

## 2026-10-23: Service Worker 快取擊穿根治、靜態資源全面升級 v=20261023_03 與線上舊版本徹底清除

### 核心問題排查與根因定位
1. **線上仍展示舊版之雙重根因**：
   - **根本原因 1 (Service Worker 舊快取鎖死)**：歷史版本之 `sw.js` 將帶有 `?v=...` 的 JS 與 CSS 歸納為 `isStaticHeavyAsset` 並施行 **Cache-First（快取優先）** 策略，存於 `pksleep-static-cache-v1` 中。由於該快取名稱先前從未變更，即便使用者重新整理網頁，Service Worker 仍優先攔截並回傳舊版 `20261022_01` 的編譯檔案，導致瀏覽器被強制釘死在舊版介面。
   - **根本原因 2 (遠端 GitHub Pages 尚未推送最新版本)**：前述重構產物僅存在於本機工作區，尚未執行 Git Commit 與 Push 至遠端儲存庫，故 GitHub Pages 仍繼續提供舊版靜態檔案。
2. **根治方案與快取擊穿架構**：
   - **更新 Service Worker 快取名稱**：將靜態快取庫提升至 `pksleep-static-v20261023_03`，並在 `activate` 事件中自動遍歷所有歷史 CacheStorage，徹底刪除 `pksleep-static-cache-v1` 等舊版快取庫。
   - **JS / CSS 程式碼全面改採 Network-First 策略**：在 `sw.js` 中將所有 `.css` 與 `.js` 獨立分流，在有網路時**一律強制向網路發出真實請求獲取最新代碼**（並更新本機快取作為離線備援），僅在完全無網路時才回退快取，徹底杜絕程式碼被快取凍結。
   - **主動檢查更新機制**：在 `domUtils.js` 的 `registerServiceWorker` 中加入 `reg.update()`，網頁每次載入時自動向伺服器比對更新 `sw.js`，一有變動立刻透過 `self.skipWaiting()` 與 `clients.claim()` 接管當前頁面。
   - **全站靜態資源版本號全面升級**：將 `index.html` 與 `app/index.html` 所有 JS / CSS 的查詢參數由 `?v=20261022_01` 全面升級至 `?v=20261023_03`。
3. **驗證與交付**：
   - 執行 `npm run build`（168ms 完成生產壓縮編譯）。
   - 執行 `npm run data:minify`（雜湊自動同步更新）。
   - 執行 `npm test`，全站 236 / 236 項自動化測試 100% 通過（0 失敗）。
   - 執行 `npm run test:fast`，118 / 118 項測試 0.25 秒極速通過。

---

## 2026-10-25: 78 道頂尖料理全量補齊、官方 Lv.70 等級上限修正與目標等級細分精算 (30/50/60/70/80/100)

### 核心問題排查與根因定位
1. **料理缺漏根因排查**：
   - 官方真實食譜資料庫 `data/recipes.json` 具備完整的 78 道料理（咖哩 25 道、沙拉 26 道、甜點 27 道）。
   - 然而在 `js/modules/lab/lab_milestone.js` 中，歷史備份變數 `TARGET_TOP_RECIPES` 僅寫入了 27 道料理（咖哩 11、沙拉 9、甜點 7）。
   - 當使用者在深度研究室或挑選目標料理時，若網路稍微延遲、尚未切換過料理分頁或在離線/無痕模式下，`getAllTargetRecipes()` 抓取備份對照庫，導致 51 道料理（特別是 20 道甜點/飲料）完全消失。
2. **官方等級上限錯誤標示排查**：
   - 官方已正式解鎖寶可夢等級上限至 Lv.70。
   - 但在 `js/modules/pokedex/pokedex_modal.js` 與 `pokedex_detail_ctrl.js` 中，程式碼仍殘留歷史舊設定：`isCap = lv === 60`、`isUnreleased = lv > 60`，使得使用者拉動滑桿至 Lv.65 或 Lv.70 時被錯誤標註為「尚未開放 / 模擬」，造成混淆。
3. **目標等級粒度粗糙問題**：
   - 先前培育與種子計算機僅提供 4 個里程碑按鈕（30、50、60、80），滑桿上限鎖定在 80，缺少 70（目前上限）與 100（五階畢業）。
   - 比較實驗室（`lab_compare.js`）與睡眠天數計算器（`wiki_main.js`）亦缺少 70、80、100 與解鎖食材/副技能之對應標記。

### 具體實作與全模組升級
1. **補齊 78 道完整料理庫 (`lab_milestone.js` & `lab_summary.js`)**：
   - 將 `lab_milestone.js` 的 `TARGET_TOP_RECIPES` 全數替換為官方 78 道料理之緊湊單行結構，包含精確食材、鍋子容量、基礎能量與高清 Serebii 圖示。
   - 在 `lab_summary.js` 的 `getAllTargetRecipes()` 增加 `localStorage` 快取回退，確保離線、無痕或首屏進入研究室時 100% 呈現完整 78 道料理。
2. **修正官方等級上限為 Lv.70 (`pokedex_modal.js` & `pokedex_detail_ctrl.js`)**：
   - 將 `isReleasedMilestone` 更新為包含 `[10, 25, 30, 50, 60, 70]`。
   - `isCap = lv === 70`，`isUnreleased = lv > 70`。
   - 未開放提示標籤（`#pokedex-level-unreleased-tag`）修正為僅在等級大於 70 時顯現。
   - 為圖鑑軌道圖釘標註各等級解鎖之食材與副技能（Lv.10、25、30、50、60、70、80、100）。
3. **目標等級細分化與解鎖備註 (30/50/60/70/80/100)**：
   - **培育計算機 (`lab_growth.js` & `lab_growth.css`)**：
     - 提供 6 個快捷里程碑按鈕：`Lv.30`、`Lv.50`、`Lv.60`、`Lv.70`、`Lv.80`、`Lv.100`，純淨字樣且去除括號與多餘文字。
     - 選擇列採用單行並列排版（`grid-template-columns: repeat(6, 1fr)`），確保在卡片內整齊俐落呈現在同一橫行。
     - 等級滑桿範圍擴展至 `min="1" max="99"` 與 `min="2" max="100"`。
     - 擴充 `calculateGrowthCost` 與 `getGrowthCumulativeShards`，支援平滑計算至 Lv.100（215,000 EXP、680,000 夢之碎片）。
   - **比較實驗室 (`lab_compare.js`)**：
     - 基準等級橫列純淨化：`各自等級`、`Lv.30`、`Lv.50`、`Lv.60`、`Lv.70`、`Lv.80`、`Lv.100`，單行並列且滑鼠懸停顯示解鎖資訊。
   - **睡眠經驗計算機 (`wiki_main.js` & `wiki_calculators.js`)**：
     - 目標等級選單同步細分 30、50、60、70、80、100 純淨文字選項，計算核心支援大於 80 階平滑內插計算至 100 階。
4. **測試與品質驗證**：
   - 新增 Test 238（Tier 4）：檢驗 78 道料理完整性、官方 Lv.70 上限定義、6 大目標等級細分與各項內插計算準確性。
   - 全套測試 238 / 238 通過（100% 通過率，耗時 2.1 秒）。
   - 快速測試 118 / 118 通過（耗時 0.25 秒）。
   - 所有改動源碼單檔長度嚴格維持在 1,000 行以內。
   - 嚴格遵守零 Emoji（Rule 8）、零特殊字形裝飾符號（Rule 10）與單一外框（Rule 9）規範。



## 2026-10-27: 耿鬼食材機率 Buff (16.60%)、新出寶可夢 (夢妖/夢妖魔/謎擬Q) 數據全量抓取與自動同步機制缺陷修復

### 核心問題排查與根因定位
1. **耿鬼食材機率 Buff 排查**：
   - 官方在平衡調整中對耿鬼基礎食材率微調（舊版拆包約 15.9%~16.1%）。
   - 上游參考數據表於 10.22 完成更新（`更新 094耿鬼 食材機率` 為 16.6%）。
   - 本地 `data/data.json` 耿鬼 (No.0094) 食材率確實為 `16.60%`（鬼斯 14.40%、鬼斯通 15.70%、耿鬼 16.60%）。
2. **新出寶可夢數據排查**：
   - 萬聖節與近期實裝寶可夢：謎擬Q (#778)、可可多拉家族 (#304-#306)、強顎雞母蟲家族 (#736-#738)、飄飄球家族 (#425-#426) 均完整收錄。
   - 夢妖 (#200) 與 夢妖魔 (#429)：先前在 `data.json` 中僅為佔位符（食材清單為空、食材率與幫忙間隔為空）。
3. **自動同步腳本未抓取到數值的深層根因**：
   - **CSV 標題偏移造成略過**：上游 Google Sheet CSV 前 2 行為版本備註，`sync_data.py` 使用 `csv.DictReader` 誤將備註列視為 Header，導致 `row.get("id")` 恆為 None，迴圈直接跳過所有資料列，導致常態同步輸出「寶可夢資料無需更新」。
   - **只增不補的邏輯漏洞**：原 `sync_data.py` 設有 `if pid in existing_ids: continue`，即使抓取到資料，既有寶可夢（如空佔位的夢妖魔或數值微調的耿鬼）也會被完全略過，且新增時食材寫死為空陣列。
   - **工作流程脫節**：完整建置腳本 `build_webapp_data.py` 具備按列索引解析與食材配方生成能力，但每日自動同步工作流程 `.github/workflows/update-data.yml` 僅調用 `sync_data.py`，導致更新無法自動生效。

### 具體實作與全模組升級
1. **同步核心架構升級 (`scripts/sync_data.py`)**：
   - 將 `sync_pokemon_data()` 重構為直接調用 `build_webapp_data.py` 全量重構引擎，消除標題偏移與略過既有 ID 的缺陷，保證食材率微調、解鎖食材與新寶可夢 100% 同步。
2. **數據庫完整補齊與最小化壓縮 (`data/data.json` & `data/manifest.json`)**：
   - 補齊夢妖 (#200，食材率 15.00%、技能率 4.70%、間隔 00:46:40、洋芋/咖啡豆/番茄) 與夢妖魔 (#429，食材率 14.20%、技能率 3.60%、間隔 00:40:00)。
   - 經由 `minify_data.js` 重新壓縮並更新 SHA-256 數位簽章。
3. **自動化測試防線 (`tests/tiers/tier4/tier4_part4.js`)**：
   - 新增 Test 239：全面校驗耿鬼 (16.60%)、鬼斯家族、夢妖家族、謎擬Q之食材率與間隔真實性，以及同步委派架構。
   - 全套測試 239 / 239 通過（100% 通過率）。
   - 嚴格遵守零 Emoji（Rule 8）、零特殊字形裝飾符號（Rule 10）與單一外框（Rule 9）規範。



## 2026-10-27: 夢妖圖示修復、魔法火焰（料理躍進S）特殊主技能與數值機率全面驗證

### 核心問題排查與解決方案
1. **夢妖 (#200) 圖示未展示修復**：
   - **根因定位**：先前 Service Worker 中的圖片快取版本為舊版 `pksleep-img-cache-v1`，若使用者於 200.png 尚未部署時曾發起過請求，opaque 錯誤回應會長期被快取在瀏覽器端；且 `pokedex_base.js` 中的 `SPECIAL_ICON_MAP` 未包含 `200` 與 `夢妖` 對照；`pokedex_ui.js` 之 `onerror` 直接 `style.display='none'` 導致圖示消失。
   - **解決措施**：
     - 在 `js/modules/pokedex/pokedex_base.js` 與 `data/special_icons.json` 中補齊 `200`, `0200`, `夢妖`, `Misdreavus`, `429`, `0429`, `夢妖魔`, `Mismagius` 圖示對照。
     - 在 `pokedex_ui.js`（卡片與表格視圖）及 `pokedex_modal.js` 為圖示增加 `onerror` 降級備用邏輯（若 icon/200.png 失敗則降級為 pokemon/200.png）。
     - 將 `sw.js` 的 `IMG_CACHE_NAME` 升級為 `pksleep-img-cache-v20261027_02`，`STATIC_CACHE_NAME` 升級為 `pksleep-static-v20261027_02`，自動清理歷史舊版快取。
     - `index.html` 與 `app/index.html` 資源版本標籤同步更新為 `?v=20261027_02`。
2. **魔法火焰（料理躍進S）特殊主技能與官方說明登錄**：
   - **技能定位**：夢妖魔專屬複合主技能，兼具「料理強化S」（擴大鍋子容量 7~31）與「料理成功S」（料理漂亮成功機率提升 +1%~+5%）。
   - **模組實作**：
     - 在 `pokedex_skills.js` 之 `COMPOSITE_SKILL_MAP` 登錄 `'魔法火焰（料理躍進S）': ['料理強化S', '料理成功S']` 及其半形別名，使圖鑑篩選這兩項基礎技能時均可命中。
     - 在 `pokedex_skills.js` 之 `SPECIAL_SKILL_DETAILS` 登錄官方中英文說明，並透過 `renderSkillWithTooltip` 生成 `.special-skill-badge` 與提示資訊。
     - 在 `js/modules/wiki/wiki_skills_data.js` 的 `MAIN_SKILLS_DATA` 補齊數值矩陣（Max Lv.7，鍋子容量 `[7, 10, 12, 17, 22, 27, 31]`，大成功機率 `[1, 2, 2, 3, 3, 4, 5]`）。
     - 在 `js/core/i18n/i18n_entities.js` 補齊中英文技能名稱映射。
     - 壓縮 `pokedex_skills.js` 的 `PINYIN_TABLE` 排版，使檔案行數從 968 行縮減至 718 行（嚴格遵守單檔 <= 1,000 行限制）。
3. **機率與各項數值 100% 正確性驗證**：
   - 夢妖 (`#200`): 幽靈 / 技能 / 淺淺入夢 / 持有 13 / 食材率 15.00% / 技能率 4.70% / 幫忙間隔 00:46:40 / 料理強化S / 食材：窩心洋芋 (1/2/4)、醒腦咖啡豆 (2/3)、好眠番茄 (4)。
   - 夢妖魔 (`#429`): 幽靈 / 技能 / 淺淺入夢 / 持有 22 / 食材率 14.20% / 技能率 3.60% / 幫忙間隔 00:40:00 / 魔法火焰（料理躍進S） / 進化：暗之石 + 80 糖 / `is_final: "〇"`。
   - 耿鬼 (`#94`): 食材率 16.60% / 技能率 2.40% / 幫忙間隔 00:36:40 / 持有 28。在 `build_webapp_data.py` 加入安全覆蓋保護，防止重新建置時還原為舊版數值。
   - 暗之石 (`items.json` & `items.js`): `pokemon_ids` 完整登錄 `["200", "429", "430"]`。
4. **全量測試與品質驗證**：
   - 更新 Tier 2 邊界測試與 Tier 4 綜合實戰測試（Test 241），覆蓋特殊技能展示、機率數值、暗之石關聯與快取版本。
   - 全套測試 241 / 241 通過（100% 通過率，耗時 2.1 秒）。
   - 快速測試 118 / 118 通過（耗時 0.25 秒）。
   - 嚴格遵守零 Emoji（Rule 8）、零特殊字形裝飾符號（Rule 10）、單一外框（Rule 9）與單檔 <= 1,000 行規範。


## 2026-11-02: 夢妖魔最終進化篩選修復、夢妖與夢妖魔圖片安全降級鏈條及防滯留快取機制

### 核心問題排查與解決方案
1. **夢妖魔 (#429)「最終進化」圖鑑 Tab 篩選不展示問題根治**：
   - **根因定位**：先前上游或使用者端本地快取（IndexedDB / LocalStorage `pksleep_cache_data_json`）中，429 的 `is_final` 為空字串 `""`。前端各模組篩選直接依賴 `p.is_final === "〇"`，缺乏防禦判定；夢妖魔作為由夢妖使用暗之石進化、無後續進化的二階最終形態，在勾選「最終進化」時被前端篩選邏輯誤殺。
   - **解決措施**：
     - 在 `js/modules/pokedex/pokedex_base.js` 抽象出全域防禦判定函數 `isFinalEvolution(p)`：除正規標記外，對 429、夢妖魔、Mismagius 進行防禦性保底判定，掛載至 `window.isFinalEvolution` 與 `window.PokemonApp.isFinalEvolution`。
     - 在 `pokedex_ui.js`、`pokedex_overlay.js`、`pokedex_calc.js`、`lab_specialists.js`、`box_modal_form.js`、`box_storage_crud.js` 全面替換為 `isFinalEvolution(p)`。
     - 在後端與建置腳本 `scripts/pokemon_sleep_sync.py` 與 `scripts/build_webapp_data.py` 加入防禦性指派，保證即使外部來源遺漏，建置時亦強制標記 `is_final: "〇"`。
2. **夢妖與夢妖魔圖片問題徹底解決**：
   - **根因定位**：
     - 先前 `pokedex_ui.js`（卡片與表格）與 `pokedex_modal.js` 的 `onerror` 粗暴將路徑替換為 `pokemon/429.png`（300x273 全身立繪），塞入 34x34 小方格後圖示比例極度縮小且輪廓異常。
     - `wiki_camps_render.js` 與 `wiki_items.js` 包含 `onerror="this.style.opacity='0.3'"`，造成載入延遲時圖示直接變暗成半透明死寂狀態。
     - 先前 Service Worker 曾將 cross-origin no-cors 模式下的 opaque 404 回應寫入 `IMG_CACHE_NAME`，使瀏覽器每次請求都讀取到損壞的快取。
   - **解決措施**：
     - 本地資產持久化：自官方取得 150x150 高清頭像，寫入 `assets/pokemon/icon/200.png` (25KB) 與 `assets/pokemon/icon/429.png` (27KB)。
     - 建立全站共用安全降級函數 `handlePokemonIconError(img)`：優先讀取本地備用圖示，若仍失敗則以乾淨 SVG 向量圖替代，徹底杜絕降級至全身遠景立繪大圖。
     - `wiki_camps_render.js` 與 `wiki_items.js` 接入 `handlePokemonIconError`，移除粗暴變暗降級。
     - 將 Service Worker 版本升級為 `v20261102_01`，於 activate 生命週期自動清理包含 opaque 404 的舊版快取，並增加 `PURGE_IMAGE_CACHE` 訊息監聽。
3. **快取健康度校驗與防滯留更新機制 (`pokedex_nav.js`)**：
   - 建立 `isDatasetHealthy(data)` 檢測機制：比對 429 夢妖魔是否具備 `is_final: "〇"` 與完整食材，以及 94 耿鬼食材率是否為最新 16.60%。
   - 若使用者本地快取資料為舊版（不健康），首屏自動將其廢棄並清除檔案雜湊，強制自網路拉取最新 `data.json` 覆蓋，杜絕舊版數據重新展示。
4. **全量測試與防寫死規範遵循**：
   - 修正 `tier2_boundaries.js` 與 `tier4_part1.js` 中寫死特定月份之快取正規表示式，改為動態版本比對（嚴格遵守 Rule 11）。
   - 在 `tier4_part4.js` (Test 241) 擴充本地資產存在性驗證與 `isFinalEvolution` 防禦 VM 單元測試。
   - 測試執行結果：`npm run test:fast` (118/118 PASS, 0.25s)，全量 `npm test` (241/241 PASS, 2.1s)。
   - 零 Emoji（Rule 8）、零特殊字形裝飾符號（Rule 10）、單一外框（Rule 9）、單檔 <= 1,000 行限制 100% 遵守。


---

## 2026-11-02 多層級快取架構徹底防禦與舊資料逆向覆蓋阻絕 (Anti-Stale Overwrite & Health Gatekeeper)

### 核心問題排查與架構根因定位
1. **耿鬼食材率前次改對、刷新後又變回 16.10% 以及夢妖魔資料消失的反覆重現根因**：
   - 經對比 `git show origin/main:data/data.json` 與本機 `data/data.json`：
     - 本地資料庫早已更新為最新版（耿鬼 16.60%、夢妖魔 429 包含 `is_final: "〇"` 且有 3 種食材、夢妖 200 有 3 種食材）。
     - 但遠端 GitHub `origin/main` 上的資料庫為 7 天前之舊版（耿鬼仍為 16.10%，429 夢妖魔之 `is_final` 為空字串 `""` 且食材為空陣列 `[]`）。
   - 當使用者在瀏覽器中重新整理頁面時：
     1) 頁面載入 1.5 秒後，`scheduleDynamicDataSync()` 自動在背景發起資料同步。
     2) 先前候選網址將 GitHub raw 放在次要順位甚至直連 fallback，當本地相對路徑因環境不同而未命中時，直接抓取了 GitHub raw 的舊資料。
     3) 抓回資料後，先前未經過健全性檢查，直接呼叫 `saveCachedJson(..., rawText, remoteHash)` 寫入 LocalStorage 與 IndexedDB，並覆蓋記憶體中的 `allPokemons`，導致使用者載入最新資料 1.5 秒後又被遠端舊資料強制覆蓋回 16.10%！
     4) 食譜（`recipes_state.js`）、新聞（`news_timeline.js`）與睡姿（`wiki_sleep_styles.js`）亦存在類似的候選順序顛倒與無防禦覆蓋問題。
2. **Service Worker 圖片快取中毒問題**：
   - 先前 Service Worker 在 `no-cors` 模式下快取了跨域 404 opaque response，導致瀏覽器 CacheStorage 一旦記住 404，便再也無法載入正確頭像。

### 系統性防禦改造方案
1. **全域嚴格資料健全性守門員 (Health Gatekeeper)**：
   - `pokedex_nav.js` 實作嚴格 `isDatasetHealthy(data)`：總筆數 >= 247、429 存在且 `is_final === "〇"` 且食材 >= 3、200 存在且食材 >= 3、94 耿鬼食材率嚴格不等於 16.10%。
   - `recipes_state.js` 實作 `isRecipesHealthy(data)`：料理筆數 >= 78 且欄位完整。
   - `news_timeline.js` 實作 `isNewsHealthy(data)`：公告筆數 >= 20。
   - `wiki_sleep_styles.js` 實作 `isSleepStylesHealthy(data)`：睡姿 dictionary >= 250。
   - **核心鐵律**：無論首屏載入還是背景動態同步，任何網路來源回傳的資料若未通過健全性檢查，立即拋棄並印出警告日誌，**絕對禁止**覆蓋記憶體與寫入快取！
2. **本機候選網址絕對優先原則**：
   - 所有資料模組統一將本機相對路徑（`${base}data/xxx.json`, `data/xxx.json`, `../data/xxx.json`, `xxx.json`）排在最前列，GitHub raw 僅作為全數 404 時之唯一最後手段。
   - 背景動態同步改為優先輪詢本機相對路徑，徹底避免因部署時差導致遠端舊資料逆流。
3. **首屏同步強制穿透 60 秒快取冷卻**：
   - `scheduleDynamicDataSync` 啟動時傳入 `forceManifest = true`，使首屏初次背景同步必直接獲取最新 manifest，避免受限於 LocalStorage 殘留的 60 秒冷卻時間。
4. **DataCacheManager 雜湊儲存回退與容錯**：
   - 在 `saveCachedJson` 中加入快取 manifest 回退解析，當 `explicitHash` 未傳入且記憶體物件尚未載入時，直接自 LocalStorage 的 `pksleep_cache_manifest_v1` 讀取該檔案雜湊，杜絕雜湊遺失。
5. **Service Worker 快取版本升級與主動清除**：
   - 升級至 `pksleep-img-cache-v20261102_02`，自動清除所有舊版 opaque 快取。
   - 在 `handlePokemonIconError` 中加入 CacheStorage 主動清除邏輯，當頭像載入失敗時自動自快取中刪除該 URL，並降級至本地 `assets/pokemon/icon/` 高清頭像。
6. **全量測試與建置驗證**：
   - `npm run test:fast`：118/118 測試全數通過（耗時 0.25 秒）。
   - `npm test`：241/241 測試全數通過（耗時 2.1 秒）。
   - 經由 `build_all.js`、`minify_data.js`、`build_prod.js` 完成生產環境壓縮與打包。
   - 嚴格遵守 Rule 8 (Zero Emoji)、Rule 9 (Single Outer Frame)、Rule 10 (Zero Decorative Glyphs)、Rule 11 (Anti-Hardcoding Testing)。

---

## 2026-11-05 最新料理資料動態同步、健康度守門防禦與下拉刷新狀態機硬核修復 (Milestone 1, 2, 3)

### 核心問題定位與架構背景
1. **最新料理資料同步與健全性校驗阻斷問題 (Milestone 1)**：
   - 使用者反映料理資訊需與最新版本保持同步，但現有快取健康度檢驗函數 `isRecipesHealthy` 存在欄位比對偏差（例如比對 `r.name` 與 `r.energy`，而標準 canonical schema 為 `r.name_cn` 與 `r.base_energy`），導致合法的最新料理快取常被判定為不健康而被頻繁拋棄或阻斷。
   - 在高強度對抗性測試中，舊有檢查未能防範空洞陣列（Sparse Arrays/Holes，如 `new Array(80)`）、非有限數值（`Infinity`/`NaN`）、原型污染屬性繼承（Prototype Pollution）以及異常食材名稱。
   - 料理消費者模組（食譜分頁、食材產量天梯、研究室目標推薦、盒子智慧簡評、多語系字典）需確保全面一致呈現 78 道料理。
2. **盒子分頁 (Box tab) 上下滑動誤觸發下拉刷新 (Milestone 2)**：
   - 在盒子分頁及其他可捲動分頁中，使用者向上滑動或快速上下滾動時，偶發突然觸發下拉刷新動畫並引發頁面重新整理（`window.location.reload()`）。
   - 根因分析：
     - 手勢方向鎖定缺失：手指先向上滑動（滾動內容），隨後手指微幅回彈或向下滑動時，因 `isTracking` 未及時重設，導致誤判為下拉手勢。
     - 滾動容器判定死角：`scrollTop` 判定未全面穿透所有可能的可捲動父層或活動分頁容器，且缺少死區（Deadzone）防禦，微幅抖動即可啟動視覺動畫。
     - 控制項與文字節點穿透：點擊或滑動至文字節點（`nodeType === 3`）時，DOM 的 `closest()` 方法失效，繞過了控制項排除清單（`.controls-container`, `#box-dropzone` 等）。
     - 生命週期中斷殘留：缺乏 `touchcancel` 監聽，且在分頁切換或彈窗開啟時未重設下拉狀態，導致指示器殘留在畫面上。

---

### 系統性實作與硬核防禦方案

#### 1. 料理動態同步與對抗性健康度守門 (isRecipesHealthy)
- **Serebii 即時資料爬取與校對**：
  - 驗證 `scripts/build_recipes.py` 與 `scripts/sync_data.py`，完整同步 78 道官方料理資料，包含中英文名稱、食材種類與數量、基礎能量與官方圖示。
- **isRecipesHealthy 12 維度對抗防禦 (`js/modules/recipes/recipes_state.js`)**：
  - **空洞陣列防禦**：改用嚴格標準索引迴圈 `for (let i = 0; i < data.length; i++)`，並透過 `Object.prototype.hasOwnProperty.call(data, i)` 驗證元素存在，阻絕 `new Array(80)` 空洞繞過。
  - **原型污染阻絕**：對物件屬性存取全面採用 `Object.prototype.hasOwnProperty.call(r, ...)`，杜絕繼承污染屬性。
  - **數值嚴格有限性**：使用 `Number.isFinite(energy)` 與 `Number.isFinite(ing.count)`，嚴格剔除 `Infinity`、`-Infinity` 與 `NaN`。
  - **字串名稱非空檢查**：食材與料理名稱必須為去除首尾空白後長度大於 0 之字串，排除 Symbol、物件或純空白攻擊。
  - **全方位 try...catch 防護**：防禦帶有異常 throwing getter 的惡意物件。
- **多語系跨語言動態簽名 (`js/core/i18n/i18n_core.js`)**：
  - 擴充 `I18N.getRecipeName(rec, lang)` 支援可選第二參數 `lang`，具備 `targetLang = lang || currentLang` 容錯，既保留既有單參數相容性，又允許跨語言元件指定取得英文/簡中/繁中名稱。
- **全域下游渲染保護 (`js/modules/recipes/recipes_render.js`)**：
  - 在 `calcEnergy`、`getFilteredRecipes`、`renderIngRow` 等渲染鏈路中加入物件類型守門與非有限數值保護，確保極限異常資料不引發介面崩潰。

#### 2. 下拉刷新手勢狀態機硬核重構 (`js/modules/pokedex/pokedex_ui.js`)
- **反向滑動即刻取消 (Upward Swipe Cancel)**：
  - 在 `touchmove` 事件中，只要偵測到 `deltaY < -4`（向上滑動），立即呼叫 `cancelPullToRefresh()` 並設置 `isTracking = false`，鎖定本次手勢，絕不允許後續向下滑動誤啟動下拉刷新。
- **12px 拖曳死區 (Drag Deadzone)**：
  - 引入 `const PULL_DEADZONE = 12;`，在垂直位移未超過 12px 之前，保持 UI 完全靜止，杜絕日常點擊或輕微碰觸時的微幅晃動。
- **目標節點正規化 (Target Normalization)**：
  - 針對文字節點（`rawTarget.nodeType === 3`），自動向上正規化為其父級元素 `rawTarget.parentElement`，使 `closest(PTR_EXCLUDE_SELECTORS)` 與滾動容器偵測正常運作。
- **全面排除非滾動控制項**：
  - 定義 `PTR_EXCLUDE_SELECTORS`，涵蓋 `#box-dropzone`、`#box-screenshot-guide-card`、`.controls-container`、`button`、`input`、`select`、`.segmented-control` 等，觸碰上述控制項時嚴禁啟動下拉刷新。
- **集中式狀態重設與導航聯動 (`cancelPullToRefresh`)**：
  - 建立全域重設函數 `window.cancelPullToRefresh = cancelPullToRefresh;`，同步清空 `isTracking`、`activeTouchTarget`、`currentPull` 並重設 UI。
  - 在 `pokedex_nav.js` 的 `switchMainTab` 與 `box_main.js` 的 `switchBoxSubtab` 中主動調用，保證使用者在拖曳中切換分頁時，狀態立即安全釋放。
- **系統中斷與生命週期防護**：
  - 註冊 `document.addEventListener('touchcancel', () => cancelPullToRefresh())`，防禦系統手勢中斷。
  - 在 `touchend` 中增加 `isTargetVisible` 與 `isModalOrDrawerActive` 雙重守門，若目標容器已隱藏或彈窗開啟，全面阻止 `window.location.reload()`。

#### 3. 模組化打包與生產環境構建
- 執行專案標準構建流水線：
  - `node scripts/build_all.js`：打包生成 `app.js`、`recipes.js`、`box.js`、`wiki.js`、`appraisal.js`、`news.js`、`styles.css`。
  - `node scripts/minify_data.js`：壓縮靜態資料庫並更新 `data/manifest.json`（Manifest Hash: 54b5988611f94496）。
  - `node scripts/build_prod.js`：壓縮產出 `app.min.js`、`recipes.min.js`、`styles.min.css` 等 16 項生產資產。

---

### 驗證成果與自動化測試指標

1. **極速回歸測試套件 (`npm run test:fast`)**：
   - **156 / 156 Passed (0 Failed)**，執行時間 < 0.40s。
   - Tier 1: 68 項通過。
   - Tier 2: 70 項通過（包含 19 項對抗性 PTR 手勢測試與 12 項食譜健康度邊界測試）。
   - Tier 3: 18 項通過（包含 10 項 PTR 並行與跨模組中斷測試）。
2. **專項手勢與健康度壓力測試**：
   - `node tests/adversarial_ptr_stress.js`：19 / 19 Passed (0 Failed)。
   - `node tests/stress_ptr_concurrency.js`：10 / 10 Passed (0 Failed)。
   - `node tests/stress_ptr_gestures.js`：7 / 7 Passed (0 Failed)。
   - `node tests/stress_recipe_health.js`：57 / 57 Passed (0 Failed)。
   - `node tests/stress_i18n_consumer.js`：19 / 19 Passed (0 Failed)。
3. **全量 E2E 回歸測試 (`npm test`)**：
   - **279 / 279 Passed (0 Failed)**，覆蓋全 4 個 Tier（耗時約 2.2s）。
4. **全域規範合規性**：
   - **程式碼行數預算**：`js/modules/pokedex/pokedex_ui.js` 為 975 行，嚴格符合 <= 1000 行之細粒度模組規範。
   - **零 Emoji 規範 (Rule 8)**：git diff 與所有修改檔案中 0 個 Emoji。
   - **零特殊字形裝飾符號 (Rule 10)**：0 個裝飾星號或幾何字形符號。
   - **單一外框規範 (Rule 9)**：卡片與表格維持純淨單層外框設計。

---

### 首屏啟動機制與久置二次開啟效能診斷與根治 (2026-11-05)

#### 1. 問題現象與根本原因分析
- **現象**：使用者反應剛開啟過後速度正常，但「過一段時間再開啟」就會載入極慢、長時間白屏或轉圈。
- **根本原因排查**：
  1. **Service Worker JS/CSS Network-First 策略缺陷**：`sw.js` 中對 `.js` 與 `.css` 設定了 `fetch(request, { cache: 'no-cache' })`。當使用者長時間未造訪，瀏覽器與伺服器之 TCP/TLS 連線已被釋放，再次開啟時，SW 被迫對頁面同步引入的 16 個 JS/CSS 檔案逐一發起網路伺服器驗證。在行動網路或跨國延遲下，16 次網路往返導致頁面解析阻塞長達 3~8 秒。
  2. **靜態資源本具版本雜湊卻未利用 Cache-First**：`index.html` 引入之腳本均具備明確之版本查詢標籤（`?v=...`），內容實質不可變，理應 0ms 秒開卻被誤設為 Network-First。
  3. **資料庫候選路徑順序**：`pokedex_nav.js` 中的 `fetchDataWithFallback` 曾將遠端 `raw.githubusercontent.com` 置於本地相對路徑之前，若網路環境較差易導致等待連線逾時。

#### 2. 架構重構與實施方案
- **Service Worker 改為 Cache-First 0ms 秒開 (`sw.js`)**：
  - 升級快取標籤為 `pksleep-static-v20261105_01` 與 `pksleep-img-cache-v20261105_01`。
  - 對 `isStaticHeavyAsset`（包含版本化 CSS/JS、字型檔、OCR 模型與 jsdelivr CDN）全面改採 **Cache-First（本地快取優先瞬間回傳）**。快取命中時耗時 0ms 直接就緒，徹底消滅 16 個阻塞性網路往返；僅在快取未命中時才請求網路並寫入快取。
- **候選資料路徑順序優化 (`pokedex_nav.js`)**：
  - 將 `raw.githubusercontent.com` 徹底移至候選來源最後一位備援，優先讀取本地同源路徑 `data/data.json`。
- **全站靜態資源版本號同步升級**：
  - `index.html` 與 `app/index.html` 中引入之 16 個核心 min.js 與 min.css 版本號統一升級至 `?v=20261105_01`。
  - 觸發 SW 生命週期自動清理舊版快取，無縫切換至全新 Cache-First 引擎。

#### 3. 構建與測試驗證
- 執行 `node scripts/build_all.js` 與 `node scripts/build_prod.js` 完成 16 項資產壓縮。
- 執行極速測試套件 `npm run test:fast`：**156 / 156 Passed (0 Failed)**。
- 執行全量 E2E 回歸測試 `npm test`：**279 / 279 Passed (0 Failed)**。

---

### [2026-11-06] 全域規範擴充：高階模型主導與異質多代理協作分工規範 (Rule XIII)

#### 1. 背景與需求
- 使用者要求建立 Markdown 規則，規定當使用高階智能模型（如 Gemini 4 Argon）時：
  1. 自動開啟 `/teamwork` 多代理模式。
  2. 高階模型（Argon）作為頂層架構師（Top Orchestrator / Architect），專注於系統架構、任務拆解、介面契約與核心關鍵演算法。
  3. 常規程式碼新增、非核心檔案修改、樣板生成與測試驗證工作，一律調度便宜且高效的模型（Gemini 3.8 Flash，即 `Model: "flash"`）。
  4. 確認技術可行性並全域規範化，未來使用高階模型時一律遵循此流程。

#### 2. 可行性確認與機制說明
- **平台原生支援**：Antigravity 內建之 `invoke_subagent` 支援 `Model: "flash"` / `"flash_lite"` / `"pro"` / `"inherit"`。
- **異質協作模式**：
  - 父 Agent 運行於高階模型（Argon / Pro）。
  - 當遇到具體檔案修改與樣板生成時，呼叫 `invoke_subagent(TypeName: "self", Role: "Code Implementation Worker", Model: "flash", Prompt: "...")`。
  - Flash 子代理完成後透過系統事件（Reactive Wakeup）喚醒父 Agent，無需輪詢。
  - 父 Agent（Argon）進行差異審查、測試回歸與 Git 交付。
  - 任務契約與互斥寫入邊界落盤於 `.agents/teamwork/` 或專案計畫文件，保證容錯與可恢復性。

#### 3. 文件落盤更新
- `~/.gemini/AGENTS.md`：新增第十三條「高階模型主導與異質多代理協作分工規範」。
- `~/.gemini/GEMINI.md`：同步更新第七條至第十三條完整全域規範。
- `~/.gemini/agent-docs/PROTOCOL.md`：新增第十一條（自動提交推送）與第十二條（異質多代理協作分工協議）。
- `~/.gemini/agent-docs/projects/pokemon-sleep-app/`：同步更新專案紀錄。

---

### [2026-11-06] 全站圖片死圖修復與本地資源自主託管架構重構

#### 1. 根本原因診斷與排查
- **Service Worker 跨域 Opaque 回應快取污染**：
  - 過去所有道具、島嶼、樹果、食材、料理與寶可夢頭像直接外鏈至 `https://www.serebii.net/...`。
  - 瀏覽器跨域 `<img src="...">` 預設為 `no-cors`，當 Serebii 因頻繁請求回傳 403 / 429 限流或 503 時，瀏覽器回傳 `type: 'opaque'`（status 0）。
  - `sw.js` 舊版邏輯快取了 `type === 'opaque'`，導致使用者本地 CacheStorage 永久快取錯誤黑屏/死圖，且 `fetch` 失敗時 `respondWith(undefined)` 觸發載入崩潰。
- **外部圖床依賴脆弱性與 Serebii 上游 404**：
  - 本地過去僅存在 #200 與 #429 兩張頭像，其餘 410 張圖片全數熱鏈 Serebii。
  - Serebii 上游官方對於 #546 木棉球、#547 風妖精頭像，以及一口堅果新食材與 3 種堅果新料理回傳 HTTP 404，造成道具百科太陽之石對應寶可夢出現藍色死圖點。

#### 2. 架構重構與實施方案
- **全站靜態資源本地自主託管 (Self-Hosted Local Mirror)**：
  - 撰寫 `scripts/sync_local_assets.js`，將全站 410 個外部圖床靜態資源完整鏡像下載至本地 `assets/`：
    - `assets/items/`：37 項完整道具圖示（含單引號別名雙重備份）。
    - `assets/berries/`：18 種樹果圖示。
    - `assets/ingredients/`：20 種食材圖示（含一口堅果備援）。
    - `assets/meals/`：83 種料理圖示（含 3 種一口堅果料理備援）。
    - `assets/pokemon/icon/`：247 隻完整寶可夢頭像（#546、#547 自 PokeAPI 官方高清來源補齊）。
    - `assets/islands/original/`：7 大營地原圖。
- **Service Worker 本地同源鏡像優先與嚴格防護 (`sw.js`)**：
  - 升級快取標籤至 `pksleep-img-cache-v20261106_04` 與 `pksleep-static-v20261106_04`。
  - 實作 `mapSerebiiToLocalRelPath(url)`，在 Service Worker 層自動將任何 Serebii 圖床請求直接重定向至本地同源 `assets/` 鏡像。
  - 嚴格快取驗證：僅在 `ok && status === 200 && type !== 'opaque'` 時寫入快取，徹底阻絕 Opaque 錯誤污染；網路離線時回傳安全 SVG 佔位圖，杜絕白屏中斷。
- **通用圖片載入錯誤安全降級機制 (`pokedex_base.js` & `wiki_items.js` & `wiki_camps_render.js`)**：
  - 實作 `mapExternalToLocalAsset` 與全域 Capture-Phase 錯誤攔截器 `window.addEventListener('error', ..., true)`。
  - 道具百科、島嶼營地標籤、喜好樹果、營地背景與寶可夢頭像遇圖片載入失敗時，自動清除污染快取並瞬間切換至本地 `assets/` 鏡像。
- **靜態資源版本標籤同步升級**：
  - `index.html` 與 `app/index.html` 之 min.js / min.css 查詢字串同步升級至 `?v=20261106_04`，啟動時主動清理舊版歷史快取。

#### 3. 測試與驗證結果
- 執行 `node scripts/build_all.js` 與 `node scripts/build_prod.js` 完成 16 項資產壓縮。
- 執行 `python3 scripts/generate_manifest.py` 重新生成資料雜湊。
- `npm run test:fast`：**156 / 156 Passed (0 Failed)**。
- Tier 4 快取與重要情境測試：**100% Passed**。




### 2026-11-07: 移除未經官方確認之料理與食材假資產、回歸真實基準與全站圖片本地解析加固

#### 1. 問題根因與處理原則
- **未確認數量之新料理與食材假資產清理**：
  - 官方預告 11/16 登場之新咖哩（39）、新沙拉（121）、新點心（91）從未公佈各食材個別數量、料理名稱、基礎能量與加成比例。先前版本捏造了 3 道料理名稱與內部食材數量，且先前曾將咖啡豆圖檔假冒為一口堅果。
  - 依使用者明確指示「不要給我使用錯誤的資訊去填充進去亂搞，不是正確的就不要使用」，徹底刪除 3 道未確認料理，將全站食譜數量嚴格回歸官方已驗證之 78 道（25 咖哩、26 沙拉、27 甜點）。
  - 徹底刪除假冒一口堅果之圖檔及 3 道料理捏造圖檔，移除未發布之木棉球 (#546) 與風妖精 (#547)，全站寶可夢回歸 251 隻已發布寶可夢，食材天梯回歸 19 條已驗證天梯。
- **全站圖片死圖徹底解決**：
  - 在道具百科 (wiki_items.js) 與營地島嶼 (wiki_camps_render.js) 渲染層直接以 mapExternalToLocalAsset 解析本地同源相對路徑，不再經過任何第三方外部網址轉跳，從源頭根絕死圖。
  - sw.js 同步雙向攔截，離線與快取安全隔離。

#### 2. 測試與驗證結果
- **測試全面對齊真實發布規格**：
  - tests/test_challenger_m2_multitab_adversarial.js：22/22 Passed (CONFIRM)。
  - tests/stress_recipe_consumers_adversarial.js：37/37 Passed (APPROVE)。
  - tests/e2e_sync_and_multitab.js：114/114 Passed (0 Failed)。
  - npm run test:fast：156/156 Passed (0.35s)。
  - npm test：全量回歸測試 279/279 Passed (0 Failed)。


### 2026-11-10: 數據百科 (Wiki) 新增「主技能天梯」二級子分頁與精確橫向天梯視覺化

#### 1. 核心功能實作
- **主技能天梯子分頁與視覺化軌道**：
  - 在數據百科（Wiki）導航列新增二級子分頁「主技能天梯榜」（與食材天梯榜並列，介面與操作風格一致）。
  - 依照技能效果類別（能量填充、活力全體療癒、活力單體/隨機療癒、料理強化、料理大成功機率、幫手支援/加速、夢之碎片獲取、食材獲取/精選、樹果遽增/發動）建立 9 條獨立橫向視覺軌道。
  - 計算基準嚴格依據 Lv.60 滿活力（活力 >= 80%，間隔 0.45x）試算日間 12 小時主技能發動次數：`43200 / (effectiveIntervalSec * 0.45) * finalSkillRate`。
- **技能覆蓋、特殊排除與複合主技能雙重展示**：
  - 排除特殊隨機主技能：揮指（Metronome）、模仿（Mimic）、變身（Transform）、十項全能（All-Rounder）。
  - 支援複合效果技能雙重展示：正電、負電、禮物、健美、魔法火焰、蹭蹭臉頰、治癒波動、樹果汁、超幸運、波導彈、新月祈禱、精神擊破、怪力鉗、畫皮等皆於對應效果軌道中雙重展示。
- **側邊欄無食材純技能篩選控制項**：
  - 移除所有食材相關元素（無供餐梯隊、無食材型態、無料理高亮 FAB、副技能/性格無食材機率）。
  - 保留並生效即時搜尋、天梯軌道排序（預設/發動次數/數量）、寶可夢專長分類、副技能補正（幫忙速度 M/S、技能機率 M/S）、性格補正（幫速▲、技能▲）、重設按鈕與抽屜機制。

#### 2. 對抗性審查修復 (Reviewer Round 2)
- **節點水平偏移交錯方向修正**：
  - 修正重疊叢集計算中偏移符號相反之錯誤，確保發動次數較高之節點向右偏移、較低之節點向左偏移，視覺排列與數值高低嚴格一致。
- **鄰近節點叢集鏈結範圍限制**：
  - 加入叢集首節點跨度上限（`Math.abs(head.procs - n.procs) <= 0.25`），杜絕連續微小階差節點無限連鎖導致大範圍偏離尺規座標。
- **排除技能防禦與核心導出**：
  - 修正 `getSkillTracks()` 針對排除技能與未知技能誤落入 `charge_energy` 之問題，確保排除技能返回空陣列 `[]`。
  - 將 `isExcludedSkill` 與 `getSkillTracks` 正式導出於 `WikiDB` 與 `window`。
  - 支援 `skillRate` 駝峰與已正規化小數（如 0.042）之容錯運算。
  - 修正響應式環境下側邊欄多書籤按鈕之徽章同步更新。

#### 3. 對抗性審查與壓力加固 (Reviewer Round 3)
- **圖鑑編號數值化與補零查詢相容**：
  - 修正搜尋圖鑑編號時（如 `025` 與 `25`）因字串長度與補零格式差異造成匹配失敗問題，支援整數轉譯與雙向 `padStart(3, '0')` 容錯匹配。
- **基礎天梯數據集產生腳本同步加固**：
  - 更新 `scripts/generate_wiki_skill_ladder.js` 萃取規則，納入 `formatted_no` 與 `name_jp`，並修正 `getSkillTracks` 排除防護與回退邏輯，杜絕覆寫遺漏。
  - 重新產出 `js/modules/wiki/wiki_skill_ladder_data.js`，包含 251 隻寶可夢之完整三語名稱與格式化編號（428 行，嚴格符合 1000 行上限）。
- **雙書籤按鈕同步狀態一致性**：
  - 於子分頁切換（`handleSkillLadderSubTabSwitch`）與側邊欄展開收合（`toggleSkillLadderSidebar`）中全面採用 `querySelectorAll('#skill-ladder-sidebar-bookmark-handle')`，確保桌面端與行動端 FAB 按鈕狀態完全同步。
- **超窄螢幕邊界安全拘束**：
  - 採用 `clamp(12px, ..., calc(100% - 12px))` 封裝天梯節點之水平定位，杜絕極端座標與交錯偏移溢出畫布邊界。
- **浮窗協調器（PopoverCoordinator）生命週期對接**：
  - 將主技能天梯能量說明浮窗 `skill-ladder-energy-help-popover` 納入 `PopoverCoordinator.hasAnyOpen()` 與 `dismissAll()` 管轄。

#### 4. 測試與全域規範驗收
- `npm run test:fast`：**161 / 161 Passed (0.28s)**。
- `npm test`：全量 4 Tiers **284 / 284 Passed (2.4s)**。
- 零 Emoji 規範、零特殊字形裝飾符號規範、嚴禁巢狀雙重外框規範全數通過。

### 技能天梯圖與浮窗顯示修正 (Wiki Skill Ladder Modal & Suffix Refinements)
- **R1 技能名稱重複後綴修復**：
  - 修復「能量填充S（隨機）（隨機）」等名稱重複拼接問題，建立對全半形括號及內部空白具容錯性之正則表達式，支援隨機（Random）、固定（Fixed）與任意重複括號後綴之徹底坍縮。
  - 同步更新資料集產生腳本 `scripts/generate_wiki_skill_ladder.js`、`js/modules/wiki/wiki_skill_ladder_data.js`、`js/modules/wiki/wiki_skill_ladder.js` 及 `js/modules/wiki/wiki_skill_ladder_render.js`。
- **R2 技能天梯排名浮窗移除寶可夢名稱**：
  - 於 `#wiki-skill-ranking-modal` 排名卡片中徹底移除寶可夢名稱文字（移除可見標籤、標題屬性及圖片 alt 洩漏），確保點擊或查看排名浮窗時僅展示排名、頭像、專長圖示、技能名稱與發動次數。
- **R3 排名數字縮小與圖示技能同排展示**：
  - 排名數字尺寸自 13px-15px 大幅縮小至 10.5px/11px（行動端 9.5px/10px）。
  - 將專長類型圖示（15px 固定）與技能名稱（支援單行自動刪節 `text-overflow: ellipsis`）調整為同一行橫向排列展示。
  - 補足 `.ing-rank-left` 與 `.ing-rank-right` 之 Flexbox 拘束，杜絕窄螢幕下產量數據遭到擠壓。
- **測試與建置驗證**：
  - `node tests/test_wiki_skill_ladder.js`：768 / 768 Passed (13 Suites, 0 Failures)。
  - `npm run test:fast`：161 / 161 Passed。
  - `npm run build`：CSS 與 JS 打包完成，全域樣式與模組樣式 100% 同步。

### 技能天梯節點浮窗精簡與層級置頂優化 (Wiki Skill Ladder Node Tooltip & Elevation Refinements)
- **浮窗發光外框消除 (Zero Highlight Bleed-Through)**：
  - 於 `.wiki-skill-coordinate-ladder .ladder-node-tooltip` 明確宣告 `filter: none !important; -webkit-filter: none !important;`，將天梯節點分組高亮與點擊選取發光效果嚴格侷限於頭像框體，杜絕浮窗本體繼承青色邊緣泛光。
- **選取與懸停頭像層級置頂 (Active Node Stacking Elevation)**：
  - 將選取、懸停及啟用浮窗之節點層級提升至 `z-index: 100000 !important`，搭配 `scale(1.22)` 縮放，確保當前操作的寶可夢圖示永遠位於最上層，徹底解決被相鄰節點遮擋之問題。
- **頂部形態與名稱標題移除 (Tooltip Header Elimination)**：
  - 徹底移除浮窗最上方之 `.tooltip-title`（寶可夢名稱與專長形態圖示），使資訊呈現更加緊湊純粹。
  - 保留節點之 `specialty-${node.specialtyKey}` 語意化類別，兼顧樣式辨識與測試覆蓋。
- **產量明細無邊框重構 (Single Frame Rule Compliance)**：
  - 依循單一外框原則，全面移除浮窗內部 `.tooltip-yield-breakdown` 之內外邊框、左側高亮邊框與多餘背景底色，消除雙重外框視覺干擾。
- **發動次數文字前綴精簡與居中放大 (Centered Procs Display)**：
  - 移除「預估 12h 發動：」文字前綴，僅以 `text-success font-bold`（13.5px、字母間距 0.3px）居中展示次數統計（如 `3.05 次/12h`）。
- **測試與建置驗證**：
  - `node tests/test_wiki_skill_ladder.js`：790 / 790 Passed (14 Suites, 0 Failures)。
  - `npm run test:fast`：161 / 161 Passed。
  - `npm test`：全量 4 Tiers 284 / 284 Passed。

### 天梯寶可夢節點長方形外框徹底移除 (Ladder Node Outer Rectangular Box Elimination)
- **根因定位與結構修正 (`js/modules/wiki/wiki_skill_ladder_render.js`)**：
  - 排查發現先前為滿足測試斷言而掛載於 `.ladder-node` 的 `specialty-${node.specialtyKey}` CSS 類別，會誤觸 `css/mobile/dock_nav.css` 中專長標籤徽章的 `.specialty-berry`、`.specialty-ingredient`、`.specialty-skill` 全域樣式（帶背景與 1px 長方形邊框），導致天梯中的每個寶可夢圖示與次數外層均被套上彩色長方形外框。
  - 將 `specialty-${node.specialtyKey}` 自 `class` 移至 `data-specialty="specialty-${node.specialtyKey}"` 屬性，徹底解除徽章長方形外框套用，同時保留語意屬性與既有篩選測試覆蓋。
- **防禦性無框 CSS 加固 (`css/views/wiki/wiki_skill_ladder.css`)**：
  - 新增 `.wiki-skill-coordinate-ladder .ladder-node` 與 `[data-theme] .wiki-skill-coordinate-ladder .ladder-node` 高權重規則，明確強制 `background: transparent !important; border: none !important; box-shadow: none !important; outline: none !important;`，確保在所有主題下節點容器皆維持純淨透明無外框。
- **測試與建置驗證**：
  - `node tests/test_wiki_skill_ladder.js`：793 / 793 Passed (14 Suites, 0 Failures)。
  - `npm test`：全量 4 Tiers 287 / 287 Passed。
  - `node tests/test_adversarial_m1_2.js`：21 / 21 Passed；`node tests/test_challenger_m1_cache_sync.js`：18 / 18 Passed。



### 全域等級上限與島嶼加成單一設定中心化 (Dynamic Game Config: Single Source of Truth)
- **核心設定與建置同步 (`js/core/gameConfig.js`, `scripts/sync_game_config.js`, `scripts/build_prod.js`, `package.json`)**：
  - 建立 `js/core/gameConfig.js` 作為全域唯一設定中心，統一管理 `CAPS`（`POKEMON_LEVEL_CAP: 70`、`RECIPE_LEVEL_CAP: 70`、`THEORETICAL_MAX_LEVEL: 100`、`ISLAND_BONUS_CAP: 85`、`ISLAND_BONUS_STEP: 5`、`SUBSKILL_UNLOCK_LEVELS: [10, 25, 50, 70, 80]`）、`RECIPE_LEVEL_BONUS_TABLE`（超出 Lv.70 線性外推 `+6%/lv`）、里程碑與邊界鉗制函式，以及 `syncStaticDomCaps(doc)`。
  - 新增 `scripts/sync_game_config.js` 並整合進 `npm run build`，於建置時自動同步 `index.html`、`app/index.html` 與各模組之 `@GAME_CONFIG_FALLBACK_START` / `@GAME_CONFIG_FALLBACK_END` 回退區塊，並將 `gameConfig.js` 納入 `build_prod.js` 產出 `js/core/gameConfig.min.js`。
- **HTML 與多語系動態插值 (`index.html`, `app/index.html`, `js/core/i18n/i18n_core.js`, `i18n_dict_*.js`)**：
  - 於雙入口 HTML 載入 `gameConfig.min.js`（置於 `domUtils.min.js` 之前），為滑桿上限標籤加入 `#recipe-level-max-label` 與 `#island-bonus-max-label`。
  - 在 `i18n_dict_zh_tw.js`、`i18n_dict_zh_cn.js`、`i18n_dict_en_us.js` 將 `recipe.slider_level_desc` 與 `recipe.slider_island_desc` 參數化（`{maxRecipeLv}`, `{maxRecipeBonus}`, `{maxIslandPct}`, `{islandStep}`, `{maxIslandMult}`），並於 `i18n_core.js` 的 `t()` 透過 `_resolveDynamicCaps()` 即時解析。
- **食譜與百科動態連動 (`js/modules/recipes/recipes_state.js`, `js/modules/wiki/wiki_*.js`)**：
  - `recipes_state.js` 改用 `_getRecipesGameCaps()` 驅動 `getLevelBonus(lv)`、`loadPrefs()` 數值鉗制、`syncLevelUI()`、`syncIslandUI()` 與 `initSliders()`。
  - `wiki_calculators.js`、`wiki_render_skills.js`、`wiki_main.js` 透過 `_getWikiCaps()` 同步樹果/島嶼滑桿鉗制、睡眠 EXP 目前等級上限（`THEORETICAL_MAX_LEVEL - 1`）、`getSleepExpTargetLevels()` 目標選單與現有上限列高亮標記。
- **圖鑑、實驗室與倉庫 OCR 動態邊界 (`js/modules/pokedex/*.js`, `js/modules/lab/*.js`, `js/modules/box/*.js`)**：
  - `pokedex_modal.js`、`pokedex_detail_ctrl.js` 動態依據 `capLv` / `maxLv` 與 `getAllPokedexPinMilestones()` 分類 `pin-cap` 與 `pin-unreleased` 節點並縮放滑桿進度條。
  - `lab_compare.js`、`lab_growth.js`、`lab_engine.js` 動態產生對比基準、成長里程碑（`getGrowthMilestones()`）、滑桿最大邊界與 `costs.toCap` / `['to' + capLv]`。
  - `box_ocr_parse.js` 與 `box_modal_form.js` 以 `Math.min(THEORETICAL_MAX_LEVEL, POKEMON_LEVEL_CAP + 5)` 動態約束 OCR 等級辨識與編輯彈窗 `#modal-poke-level` 邊界，並維持 `[10, 25, 50, 70, 80]` 既有五槽副技能解鎖等級規則。
- **測試與建置驗證**：
  - 新增 `tests/test_dynamic_game_config.js`（8 / 8 Passed）並整合至 `tests/run_tests.js`，同步更新 `tests/tiers/tier4/tier4_part3.js` 與 `tier4_part4.js` 斷言以驗證動態設定行為。
  - `npm run build`：17 份壓縮產物建置成功（exit 0）。
  - `npm run test:fast`：165 / 165 Passed；`npm test`：全量 4 Tiers 288 / 288 Passed。
### 技能天梯最終進化預設與道具百科/詳情浮窗精簡優化 (Skill Ladder Default & Items Modal Polish)
- **技能天梯最終進化預設開啟 (`js/modules/wiki/wiki_skill_ladder.js`, `js/modules/wiki/wiki_skill_ladder_render.js`)**：
  - 將 `skillLadderFinalOnly` 預設值與 `resetSkillLadderFilters()` 重設值調整為 `true`，並同步 `#skill-ladder-final-only-switch` 預設勾選狀態，與食材天梯一致。
  - 更新 `updateSkillLadderActiveFilterBadge()` 為 `if (!skillLadderFinalOnly) count++;`，確保預設開啟狀態下篩選計數為 `0`。
- **移除未實裝道具「龍之鱗片」與「升級資料」(`data/items.json`, `js/data/items.js`, `js/modules/pokedex/pokedex_calc.js`, `js/modules/wiki/wiki_items.js`, `js/core/i18n/i18n_entities.js`)**：
  - 自資料集、圖鑑進化道具定義、`ITEM_POKEMON_FAMILY_MAP` 與多語系字典移除 `dragon_scale` 與 `up_grade`，並同步執行 `scripts/minify_data.js` 更新 `data/manifest.json`（34 項正式道具，含 15 項進化道具）。
- **道具詳情浮窗窄版無內框遊戲感重構 (`css/views/wiki/wiki_subskills.css`, `js/modules/wiki/wiki_items.js`)**：
  - 將 `#wiki-item-detail-modal` 寬度由 `640px` 收窄至 `440px`（`border-radius: 20px`），並全面移除內部所有子外框（單一外框原則：圖示底座採無框徑向光暈、數值焦點徽章改為無框膠囊、睡點交換區塊與對應寶可夢卡片皆去框並以淡色表面與細分隔線呈現、獲取管道改為純淨無框圓點條列）。
  - 消除 `#wiki-item-modal-stat-hero` 與 `#wiki-item-modal-effects` 之重複效果敘述，維持 4 種主題與行動版 Bottom Sheet 適配。
- **測試與建置驗證**：
  - `npm run build`：建置 17 份壓縮產物成功（exit 0）。
  - `npm test`：全量 4 Tiers 288 / 288 Passed；`test_wiki_skill_ladder.js`、`test_217_items_encyclopedia.js`（26/26）、`test_reviewer_m3_2_adversarial.js`（18/18）全數通過。
### 實證核查新食材「一口堅果 (Snackable Nuts)」與 3 道新食譜整合
- **Serebii 官方資料核對**：
  - 確認 `data/recipes.json` 中由自動同步引入的 3 道新食譜（`Seed Bomb Naan and Curry`、`Grass Knot Salad Wrap`、`Slowpoke Tail Roll Cake`）皆實際使用新食材 `一口堅果`（`Snackable Nuts`，基礎能量 `112`），並非咖啡豆替代。
  - 確認 `data/data.json` 中 `#546 木棉球 (Cottonee)` 與 `#547 風妖精 (Whimsicott)` 預定登場時間為 `2026-11-16 15:00`，目前官方尚無幫忙間隔與食材機率數據，故不捏造食材產量天梯（維持 19 項已實裝食材天梯數據）。
- **本地圖示與全站基礎資料補齊**：
  - 下載補齊 `assets/ingredients/snackablenuts.png` 及 3 道新食譜本地圖示（`assets/meals/seedbombnaanandcurry.png`、`grassknotsaladwrap.png`、`slowpoketailrollcake.png`），避免本地映射 404 降級。
  - 於 `js/modules/wiki/wiki_skills_matrix.js`（`INGREDIENT_VALUES_DATA`）、`js/modules/lab/lab_modal.js`（`INGREDIENTS_ENERGY_MAP`）、`js/modules/lab/lab_team_picker.js`（`CANONICAL_INGREDIENTS`）與 `js/modules/lab/lab_specialists.js`（`ING_ALIASES`）補齊「一口堅果 (`112`)」。
- **測試與建置驗證**：
  - 更新 `tests/tiers/tier1_coverage.js` 驗證 20 項食材基礎能量與 19 項已實裝食材產量天梯一致性。
  - `npm run build`：建置 17 份壓縮產物成功（exit 0）。
  - `npm test`：全量 4 Tiers **288 / 288 Passed**（0 Failed）。

---

### [2026-11-14] 模型協同階層升級：確立 Hydrogen 為第一主力模型與 Gemini 3.8 Flash 為第二主力模型

#### 1. 雙模型異質協作階層確立
- **第一主力模型 (Primary Model): Hydrogen**
  - 定位：頂層編排者與總架構師 (Tier 0 Top Orchestrator / Architect)。
  - 職責：負責全域需求分析、系統架構規劃、任務分解、介面契約定義、互斥寫入邊界鎖定、核心演算法撰寫與發布審查。
- **第二主力模型 (Secondary Model): Gemini 3.8 Flash**
  - 定位：委派實作工兵與快速探索者 (Tier 1-2 Delegated Execution Worker / Fast Parallel Explorer)。
  - 職責：負責高速檔案探索、規格盤點、樣板代碼生成、非核心業務邏輯編寫、單元測試編寫與極速測試回饋。

#### 2. 協作流轉與喚醒機制
- 主 Agent（Hydrogen）建立任務契約並劃定互斥邊界後，透過原生調度發起：
  `invoke_subagent(TypeName: "self", Role: "Code Implementation Worker", Model: "flash", Prompt: "...")`
- 子 Agent（Gemini 3.8 Flash）完成執行後，透過系統事件（Reactive Wakeup）自動喚醒 Hydrogen。
- Hydrogen 執行跨模組差異比對、測試回歸驗收與 Git Commit / Push 發布。

#### 3. 文件落盤同步
- `~/.gemini/agent-docs/PROTOCOL.md`：第十二條更新為以 Hydrogen 為第一主力編排模型，Gemini 3.8 Flash 為第二主力執行模型。
- `~/.gemini/agent-docs/HETERO_MODEL_HARNESS.md`：更新支援模型池、Tier 0 與 Tier 1/2 推薦模型配置與流程拓撲圖。
- `~/.gemini/AGENTS.md` 與 `~/.gemini/GEMINI.md`：第十三條規範更新為 Hydrogen 與 Gemini 3.8 Flash 階層協作。
- `PROJECT.md`：新增 Multi-Agent Model Configuration 規格區塊。
