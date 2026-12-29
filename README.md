# Pokémon Sleep 攻略輔助資料庫

<div align="center">

**繁體中文** | [简体中文](README.zh-CN.md) | [English](README.en.md)

[![Live Demo](https://img.shields.io/badge/線上體驗-Desktop%20Web-2563eb?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Mobile H5 App](https://img.shields.io/badge/手機專屬-H5%20App-0f766e?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/app/index.html)
[![Languages](https://img.shields.io/badge/語言-繁體中文%20%7C%20简体中文%20%7C%20English-d97706?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Themes](https://img.shields.io/badge/主題配色-8%20種深淺配色-7c3aed?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![License](https://img.shields.io/badge/授權-MIT-16a34a?style=for-the-badge)](#授權與免責聲明)

**專為《Pokémon Sleep》睡眠研究員打造的一站式攻略與策略輔助網站**  
免安裝、開網頁就能查圖鑑、算料理、看食材與技能天梯、查島嶼睡姿、截圖建倉評測與追蹤官方活動日程。

[開啟電腦版網站](https://s102213039.github.io/pokemon-sleep-app/) | [開啟手機 H5 App](https://s102213039.github.io/pokemon-sleep-app/app/index.html) | [問題回報與建議](https://github.com/s102213039/pokemon-sleep-app/issues)

</div>

---

## 為什麼需要這個工具？

玩《Pokémon Sleep》時，常需要在試算表、圖鑑網站與社群攻略之間反覆切換。本網站將日常決策最常用的工具整合在同一個介面，讓你邊玩遊戲就能快速找到答案：

| 常見遊戲情境 | 對應功能模組 | 帶來的幫助 |
|---|---|---|
| 手上有一堆食材，不知道下一餐煮哪道分數最高 | **料理食譜模擬器** | 依食材篩選、套用食譜等級與島嶼加成，即時試算最終能量與漂亮成功倍率 |
| 剛抓到新寶可夢，不確定值不值得砸糖果培育 | **寶可夢倉庫 + 深度研究室** | 截圖自動辨識入庫，直接看六維雷達評測、個體對決與 Lv.30/50/60 培育成本 |
| 想找特定食材或主技能最強的打工寶可夢 | **食材天梯榜 / 主技能天梯榜** | 依 AAA / ABB / AAX 食材形態與副技能補正，一眼看清各食材與技能梯隊排名 |
| 準備下週換島，想查睡姿門檻與卡比獸評級能量 | **島嶼營地與 EX 模式** | 完整收錄 7 座島嶼與 2 種 EX 模式，查詢評級能量、出現數門檻與 1~4 星睡姿 |
| 想知道本週有哪些活動、禮包或倍率加成正在進行 | **最新公告與活動日曆** | 互動式月曆搭配進行中活動面板，重點時間、營地與禮包區間一目了然 |

---

## 收錄資料一覽

所有遊戲數據皆同步最新官方版本上限（寶可夢與食譜上限 Lv.70、島嶼加成上限 95%、基礎鍋子上限 87）：

| 資料項目 | 目前收錄規模 | 補充說明 |
|---|---|---|
| 寶可夢圖鑑 | **258** 隻（含 **133** 隻最終進化） | 涵蓋傳說寶可夢、特殊型態與全能型夢幻 |
| 料理食譜 | **81** 道官方食譜 | 咖哩 26 道 · 沙拉 27 道 · 甜點 28 道 |
| 食材與樹果 | **20** 種食材 / **18** 種樹果 | 含最新「一口堅果」，全站依基礎能量由低至高排序 |
| 主技能資料庫 | **35** 種主技能（含 **40** 種細分型態） | 含 Lv.1 ~ Lv.8 數值、蓄力矩陣、神獸幫手加速與食材精選池 |
| 島嶼研究區域 | **9** 個營地區域 | 7 座標準島嶼 + 萌綠之島 EX / 天青沙灘 EX |
| 道具百科 | **34** 種官方道具 | 進化道具、薰香、沙布蕾與成長資源完整說明 |

---

## 電腦版實際畫面與功能亮點

### 1. 寶可夢全圖鑑 (Pokédex)

支援中／英／日文與圖鑑編號即時搜尋，側邊欄可依「專長、樹果、出產食材、主技能、僅最終進化、僅初始食材」自由組合篩選，並可切換表格與卡片檢視。

![電腦版寶可夢圖鑑](docs/screenshots/desktop-pokedex.webp)

### 2. 料理食譜與能量試算 (Recipes)

完整收錄 81 道料理，支援包含／排除食材篩選、鍋子容量篩選，並提供食譜等級（Lv.1~70，最高 +258%）、島嶼加成（0%~95%）、活動倍率、擴鍋追加與漂亮成功（2x / 3x）即時試算。

![電腦版料理食譜模擬器](docs/screenshots/desktop-recipes.webp)

### 3. 數據百科與策略天梯 (Strategy Wiki)

百科內建 **8 大策略子分頁**，涵蓋從新手入門到進階配隊所需的所有數值查詢：

| 百科分頁 | 核心內容 |
|---|---|
| **食材產量天梯榜** | 20 種食材日產量排行，支援 AAA / ABB / AAX 形態、滿載 3 餐門檻與副技能／性格模擬 |
| **主技能天梯榜** | 9 大技能軌道橫向排名，複合型主技能支援雙軌聯動高亮與排行浮窗 |
| **培育與評級指南** | 樹果／食材／技能三大專長評級標準與睡眠天數基線試算 |
| **主技能數值庫** | Lv.1~8 完整倍率、蓄力次數對照、神獸同屬隊友試算與食材精選專屬池 |
| **副技能與性格指南** | 12 種技能發動機率組合矩陣、副技能階級一覽、幫速上限與性格五維倍率表 |
| **樹果與食材能量** | 樹果 Lv.1~70 能量成長與順果 2x 試算、20 種食材基礎能量速查 |
| **島嶼營地與 EX 模式** | 9 區評級能量表、3~8 隻出現門檻與全棲息寶可夢 1~4 星睡姿解鎖條件 |
| **道具百科** | 34 種官方道具效果與對應進化寶可夢一覽 |

![電腦版食材產量天梯榜](docs/screenshots/desktop-wiki-ladder.webp)

![電腦版島嶼營地與睡姿門檻](docs/screenshots/desktop-wiki-islands.webp)

### 4. 寶可夢倉庫、截圖辨識與深度研究室 (Box & Research Lab)

支援單張與批次上傳遊戲截圖自動辨識（等級、食材組合、性格、淨白薄荷、睡飽飽獎章與副技能），也可手動管理與雲端帳號跨裝置同步。切至「深度研究室」即可進行：
- **組隊模擬**：支援目標料理導向配隊與萌綠之島隨機樹果擲骰模擬。
- **個體對決**：六維戰力雷達圖與 Lv.30 / 50 / 60 基準對比。
- **培育精算**：精算升級至關鍵里程碑所需的糖果與夢之碎片。

![電腦版寶可夢倉庫](docs/screenshots/desktop-box.webp)

![電腦版深度研究室對比](docs/screenshots/desktop-lab.webp)

### 5. 最新官方公告與活動日曆 (News & Event Calendar)

將繁雜的官方公告轉化為月曆視覺排程，右側即時列出「今日進行中」的活動與限定禮包，下方提供分類篩選、重點摘要與多語切換。

![電腦版最新公告與活動日曆](docs/screenshots/desktop-news.webp)

---

## 手機專屬 H5 App 畫面

專為手機瀏覽與 PWA 加入主畫面設計（入口：`app/index.html`），單手即可操作：
- **底部 5 大導航 Dock**：圖鑑、料理、百科、盒子、最新一鍵切換，並支援手機實體／手勢返回鍵逐層關閉彈窗與抽屜、非首頁返回圖鑑與首頁雙擊防誤退。
- **類原生左右滑動切換與 TabLayout 動畫**：百科、盒子（含深度研究室）與最新分頁支援 Android ViewPager2 式即時預覽左右滑動與持久化 Fragment 捲動記憶，倉庫頂部雙分頁搭載 Material 彈性底條動畫。
- **可拖曳懸浮篩選按鈕 (FAB) 與底部抽屜**：不佔用閱讀空間，可自由拖曳貼邊吸附，點開即可完成複合篩選與能量滑桿調整。
- **雲端帳號同步與離線 PWA**：登入帳號後，手機與電腦的寶可夢倉庫即時同步，並支援安裝至手機桌面獨立全螢幕使用。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="手機 H5 寶可夢圖鑑" width="280" /><br />
      <strong>寶可夢圖鑑</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-recipes.webp" alt="手機 H5 料理食譜" width="280" /><br />
      <strong>料理食譜模擬</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-wiki.webp" alt="手機 H5 島嶼營地" width="280" /><br />
      <strong>百科與島嶼營地</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-box.webp" alt="手機 H5 寶可夢倉庫" width="280" /><br />
      <strong>寶可夢倉庫與截圖辨識</strong>
    </td>
  </tr>
</table>

---

## 多語系與外觀主題

- **三語即時切換**：完整支援 **繁體中文**、**简体中文**、**English**，圖鑑名稱、料理、技能、道具與介面同步切換。
- **8 種高對比外觀配色**：內建 4 款基礎色盤，並皆可一鍵切換標準／反色模式，兼顧夜間閱讀與日間清晰度：

| 主題色盤 | 預設風格 | 反色模式 | 適合情境 |
|---|---|---|---|
| **Midnight (深邃夜空)** | 深藍夜色 | 明亮淺藍 | 預設主題，夜間護眼與日間清爽兼顧 |
| **Onyx (曜石暗影)** | 純黑 OLED | 純淨亮白 | OLED 手機省電、極致高對比 |
| **Dawn (晨曦暖陽)** | 溫潤奶油白 | 暖炭深色 | 日間閱讀、柔和低眩光 |
| **Emerald (萌綠森林)** | 清新薄荷白 | 森林深藍 | 自然系護眼風格 |

---

## 本機預覽與開發文件

本專案為純靜態前端網站，下載後使用任意 HTTP 伺服器即可於本機預覽：

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000/ （手機版：http://localhost:8000/app/index.html）
```

若要參與開發、擴充資料庫或執行自動化測試，請參閱：
- [開發與資料庫維護指南](docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)
- [自動化測試策略](docs/TESTING_STRATEGY.md)
- [已驗證功能基線](docs/VERIFIED_FEATURES_AND_BASELINES.md)

---

## 參考網站與資料來源

本專案之遊戲資料、公告與開源元件皆遵循非營利社群參考與各開源授權條款，並於網頁「系統設定 → 資料來源與授權說明」中完整標註：

| 來源網站 / 專案 | 用途說明 | 授權 / 使用規範 |
|---|---|---|
| [Pokémon Sleep 官方網站](https://www.pokemonsleep.net/) | 官方活動公告、維護通知與版本資訊（附原文連結） | 官方版權所有；僅作非營利攻略索引與資訊摘要 |
| [Serebii.net (Pokémon Sleep)](https://www.serebii.net/pokemonsleep/) | 寶可夢圖鑑、料理、道具、島嶼資料參考與圖示素材來源 | 原創版面與文字歸 Serebii.net 所有；本站僅參考公開遊戲數值並將圖示轉存本機 WebP，避免熱連結消耗對方頻寬 |
| [RaenonX Pokémon Sleep Wiki](https://pks.raenonx.cc/) | 寶可夢產量與技能機制數值交叉參考 | 社群平台；本站不即時爬取其頁面，僅於開發期交叉比對公開遊戲機制並標註出處 |
| [社群寶可夢資料試算表](https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598) | 寶可夢基礎參數、食材率與技能機率參考表 | 公開社群整理資料，註明來源連結 |
| [FlagsAPI](https://flagsapi.com/) | 語系切換國旗圖示（已快取轉存為本機 WebP） | 免費公開國旗資源工具 |

### 開源套件與字型授權

| 套件 / 資源 | 用途 | 授權條款 |
|---|---|---|
| [history](https://github.com/remix-run/history) (`v5.3.0`) | 手機 H5 與網頁路由／返回鍵堆疊管理 | MIT License |
| [Tesseract.js](https://github.com/naptha/tesseract.js) & [tessdata](https://github.com/naptha/tessdata) | 本機端寶可夢倉庫截圖 OCR 文字辨識 | Apache-2.0 License |
| [@supabase/supabase-js](https://github.com/supabase/supabase-js) | 選配跨裝置雲端倉庫同步 | MIT License |
| [Inter Font](https://rsms.me/inter/) (Rasmus Andersson) | 介面數值與西文可變字型（本機自託管） | SIL Open Font License 1.1 (OFL-1.1) |
| [esbuild](https://esbuild.github.io/) | 開發期資源打包與壓縮工具 | MIT License |

---

## 授權與免責聲明

- 本專案程式碼以 [MIT License](LICENSE) 開源釋出。
- **Pokémon** 與 **Pokémon Sleep** 及相關名稱、圖像與遊戲資產均為 Nintendo、Creatures Inc.、GAME FREAK inc. 與 SELECT BUTTON inc. 之註冊商標與版權所有。
- 本網站為玩家社群製作之非營利、非官方攻略與數據參考工具，與官方無任何隸屬關係。
