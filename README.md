<div align="center">

# Pokémon Sleep 攻略輔助資料庫

**繁體中文** · [简体中文](README.zh-CN.md) · [English](README.en.md)

**專為《Pokémon Sleep》睡眠研究員打造的一站式攻略與策略決策平台**  
免安裝、開啟瀏覽器即可查圖鑑、試算料理、查閱食材與技能天梯、規劃島嶼睡姿、截圖辨識建倉並追蹤官方活動排程。

[![Desktop Web](https://img.shields.io/badge/線上體驗-Desktop%20Web-2563eb?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Mobile H5 App](https://img.shields.io/badge/手機專屬-H5%20App-0f766e?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/app/index.html)
[![Languages](https://img.shields.io/badge/三語即時切換-繁中%20%7C%20简中%20%7C%20EN-d97706?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Themes](https://img.shields.io/badge/外觀主題-8%20種深淺配色-7c3aed?style=for-the-badge)](#多語系與外觀主題)
[![License](https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge)](LICENSE)

[立即使用電腦版](https://s102213039.github.io/pokemon-sleep-app/) · [開啟手機 H5 版](https://s102213039.github.io/pokemon-sleep-app/app/index.html) · [資料庫規模](#資料庫規模一覽) · [功能導覽](#核心功能與實機畫面) · [手機版體驗](#手機專屬-h5-app-體驗) · [資料來源與授權](#參考網站與資料來源) · [問題回報](https://github.com/s102213039/pokemon-sleep-app/issues)

<table>
  <tr>
    <td align="center" width="74%">
      <img src="docs/screenshots/desktop-pokedex.webp" alt="Pokémon Sleep 電腦版全圖鑑" width="100%" /><br />
      <sub><strong>Desktop Web</strong> — 自適應側邊篩選欄 · 表格／卡片雙檢視</sub>
    </td>
    <td align="center" width="26%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="Pokémon Sleep 手機 H5 全圖鑑" width="100%" /><br />
      <sub><strong>Mobile H5 PWA</strong> — 單手導航 Dock</sub>
    </td>
  </tr>
</table>

</div>

---

## 資料庫規模一覽

> [!TIP]
> 全站遊戲數值與最新官方版本上限保持同步：**寶可夢與食譜上限 Lv.70（+258%）** · **島嶼加成上限 95%** · **基礎鍋子上限 87**

<table>
  <tr>
    <td align="center" width="16.6%">
      <h3>258</h3>
      <strong>寶可夢圖鑑</strong><br />
      <sub>含 133 隻最終進化與夢幻</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>81</h3>
      <strong>官方食譜</strong><br />
      <sub>咖哩 26 · 沙拉 27 · 甜點 28</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>20 / 18</h3>
      <strong>食材與樹果</strong><br />
      <sub>含一口堅果 · 依能量排序</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>35</h3>
      <strong>主技能資料庫</strong><br />
      <sub>40 種型態 · Lv.1~8 矩陣</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>9</h3>
      <strong>島嶼研究區</strong><br />
      <sub>7 標準島 + 2 EX 模式</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>34</h3>
      <strong>官方道具</strong><br />
      <sub>進化石 · 薰香 · 沙布蕾</sub>
    </td>
  </tr>
</table>

---

## 為什麼需要這個工具？

玩《Pokémon Sleep》時常需在試算表、圖鑑站與社群文章之間反覆切換。本站將日常研究最常面對的五大決策整合至同一介面：

| 日常研究情境 | 使用模組 | 立即解決的問題 |
|---|---|---|
| **下一餐煮什麼最划算？** | `料理食譜模擬器` | 依庫存食材篩選、套用食譜等級與島嶼加成，即時比較最終能量與 2x / 3x 漂亮成功分數 |
| **新抓的寶可夢值得練嗎？** | `寶可夢倉庫 + 深度研究室` | 截圖自動辨識入庫，直接看六維雷達評測、個體對決與 Lv.30 / 50 / 60 糖果夢碎成本 |
| **哪隻寶可夢產特定食材最強？** | `食材天梯榜 / 主技能天梯榜` | 依 AAA / ABB / AAX 食材形態與副技能補正，一眼比對各食材與技能軌道梯隊排名 |
| **下週換島需要多少卡比獸能量？** | `島嶼營地與 EX 模式` | 完整查詢 9 區評級能量、3~8 隻寶可夢出現門檻與 1~4 星睡姿解鎖條件 |
| **這週有哪些活動與禮包？** | `最新公告與活動日曆` | 互動式月曆搭配「今日進行中」面板，活動期間、營地倍率與限定禮包一目了然 |

---

## 核心功能與實機畫面

### 01 · 料理食譜與能量試算

![Recipes](https://img.shields.io/badge/MODULE-料理食譜模擬器-ea580c?style=flat-square) ![Count](https://img.shields.io/badge/收錄-81%20道官方食譜-475569?style=flat-square)

支援**包含／排除食材**與鍋子容量複合篩選，內建食譜等級（Lv.1~70，最高 +258%）、島嶼加成（0%~95%）、活動倍率、擴鍋追加與漂亮成功（2x / 3x）即時試算，並提供全站食材高亮聯動。

<div align="center">
  <img src="docs/screenshots/desktop-recipes.webp" alt="電腦版料理食譜模擬器" width="96%" />
</div>

---

### 02 · 數據百科與雙核心天梯

![Wiki](https://img.shields.io/badge/MODULE-策略百科-0284c7?style=flat-square) ![Subtabs](https://img.shields.io/badge/內建-8%20大策略子分頁-475569?style=flat-square)

<table>
  <tr>
    <td width="50%">
      <strong>食材產量天梯榜</strong><br />
      <sub>20 種食材日產量排行，支援 AAA / ABB / AAX 形態、滿載 3 餐門檻與副技能／性格模擬</sub>
    </td>
    <td width="50%">
      <strong>主技能天梯榜</strong><br />
      <sub>9 大技能軌道橫向排名，複合型主技能支援雙軌聯動高亮與排行浮窗</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>培育與評級指南</strong><br />
      <sub>樹果／食材／技能三大專長評級標準與每日 100 分睡眠升級天數試算</sub>
    </td>
    <td width="50%">
      <strong>主技能數值庫</strong><br />
      <sub>Lv.1~8 完整倍率、蓄力次數矩陣、神獸同屬隊友加速與食材精選池</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>副技能與性格指南</strong><br />
      <sub>12 種技能發動機率組合矩陣、副技能階級、幫速上限與性格五維倍率表</sub>
    </td>
    <td width="50%">
      <strong>樹果與食材能量</strong><br />
      <sub>樹果 Lv.1~70 能量成長、順果 2x 試算與 20 種食材基礎能量速查</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>島嶼營地與 EX 模式</strong><br />
      <sub>9 區評級能量表、出現數門檻與全棲息寶可夢 1~4 星睡姿解鎖條件</sub>
    </td>
    <td width="50%">
      <strong>道具百科</strong><br />
      <sub>34 種官方道具完整效果說明與對應進化寶可夢一覽</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-wiki-ladder.webp" alt="電腦版食材產量天梯榜" width="100%" /><br />
      <sub><strong>食材產量天梯榜</strong> — 支援目標料理高亮與形態切換</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-wiki-islands.webp" alt="電腦版島嶼營地與睡姿門檻" width="100%" /><br />
      <sub><strong>島嶼營地與睡姿圖鑑</strong> — 9 區能量門檻與 1~4 星睡姿查詢</sub>
    </td>
  </tr>
</table>

---

### 03 · 寶可夢倉庫、截圖 OCR 與深度研究室

![Box & Lab](https://img.shields.io/badge/MODULE-倉庫與深度研究室-7c3aed?style=flat-square) ![Sync](https://img.shields.io/badge/支援-本機%20OCR%20%2B%20雲端同步-475569?style=flat-square)

- **單張／批次截圖自動入庫**：於瀏覽器本機端解析等級、食材組合、性格、淨白薄荷、睡飽飽獎章與副技能，並自動偵測重複或升級項目。
- **跨裝置雲端同步**：可離線使用或登入帳號於電腦與手機間即時同步，亦支援 JSON 備份匯出與還原。
- **深度研究室三大分析**：目標料理導向**組隊模擬**（含萌綠之島隨機樹果擲骰）、**六維雷達個體對決**與 Lv.30 / 50 / 60 **培育成本精算**。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-box.webp" alt="電腦版寶可夢倉庫" width="100%" /><br />
      <sub><strong>寶可夢倉庫</strong> — 批次截圖辨識與自訂篩選管理</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-lab.webp" alt="電腦版深度研究室對比" width="100%" /><br />
      <sub><strong>深度研究室</strong> — 六維雷達評測、個體對決與組隊模擬</sub>
    </td>
  </tr>
</table>

---

### 04 · 官方公告與互動活動日曆

![News](https://img.shields.io/badge/MODULE-最新公告與活動日曆-059669?style=flat-square)

將官方公告整理為視覺化月曆排程，右側即時呈現「今日進行中」活動與限定禮包區間，下方提供分類篩選、重點摘要與原文直連。

<div align="center">
  <img src="docs/screenshots/desktop-news.webp" alt="電腦版最新公告與活動日曆" width="96%" />
</div>

---

## 手機專屬 H5 App 體驗

專為手機單手瀏覽與 PWA 加入主畫面打造的行動版介面（入口：[`app/index.html`](https://s102213039.github.io/pokemon-sleep-app/app/index.html)）：

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="手機 H5 寶可夢圖鑑" width="100%" /><br />
      <strong>寶可夢圖鑑</strong><br />
      <sub>固定左欄速覽 · 懸浮篩選球</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-recipes.webp" alt="手機 H5 料理食譜" width="100%" /><br />
      <strong>料理食譜</strong><br />
      <sub>左色條分類 · 即時能量試算</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-wiki.webp" alt="手機 H5 島嶼營地" width="100%" /><br />
      <strong>策略百科</strong><br />
      <sub>左右滑動切換 · 8 大子分頁</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-box.webp" alt="手機 H5 寶可夢倉庫" width="100%" /><br />
      <strong>倉庫與辨識</strong><br />
      <sub>手機截圖入庫 · 雲端同步</sub>
    </td>
  </tr>
</table>

| 行動端體驗特色 | 設計說明 |
|---|---|
| **底部 5 大導航 Dock 與返回鍵堆疊** | 圖鑑、料理、百科、盒子、最新一鍵切換；實體／手勢返回鍵會依序關閉彈窗與抽屜，非首頁返回圖鑑，首頁需快速雙擊才退出 |
| **類原生左右滑動切換與 TabLayout 動畫** | 百科、盒子（含深度研究室）與最新分頁支援 Android ViewPager2 式即時預覽滑動與獨立捲動記憶，倉庫頂部搭載彈性底條動畫 |
| **可拖曳懸浮球 (FAB) 與底部抽屜** | 篩選與料理高亮按鈕可自由拖曳並平滑貼邊吸附，不遮擋閱讀視野，點擊即開抽屜完成設定 |
| **離線 PWA 與跨裝置同步** | 支援「加入主畫面」全螢幕啟動與離線快取，登入帳號後手機與電腦倉庫即時雙向同步 |

---

## 多語系與外觀主題

- **三語即時切換**：於系統設定一鍵切換 **繁體中文**、**简体中文**、**English**，全站圖鑑名稱、料理、技能、道具與篩選器無需重整即時更新。
- **8 種高對比外觀配色**：內建 4 款基礎色盤，每款皆支援標準／反色模式：

| 主題色盤 | 預設底色與強調色 | 預設風格 | 反色模式 | 推薦情境 |
|---|---|---|---|---|
| **Midnight (深邃夜空)** | ![#0a0f1d](https://img.shields.io/badge/-%230a0f1d-0a0f1d?style=flat-square) ![#38bdf8](https://img.shields.io/badge/-%2338bdf8-38bdf8?style=flat-square) | 深藍夜色 | 明亮淺藍 | 預設均衡配色，夜間護眼與日間清晰兼顧 |
| **Onyx (曜石暗影)** | ![#050505](https://img.shields.io/badge/-%23050505-050505?style=flat-square) ![#94a3b8](https://img.shields.io/badge/-%2394a3b8-94a3b8?style=flat-square) | 純黑 OLED | 純淨亮白 | OLED 螢幕省電、極致高對比 |
| **Dawn (晨曦暖陽)** | ![#f8fafc](https://img.shields.io/badge/-%23f8fafc-f8fafc?style=flat-square) ![#0284c7](https://img.shields.io/badge/-%230284c7-0284c7?style=flat-square) | 溫潤亮白 | 暖炭深色 | 日間閱讀、柔和低眩光 |
| **Emerald (雅緻灰石)** | ![#f1f5f9](https://img.shields.io/badge/-%23f1f5f9-f1f5f9?style=flat-square) ![#475569](https://img.shields.io/badge/-%23475569-475569?style=flat-square) | 極簡淺灰 | 沉穩深鈦 | 低干擾數據檢閱風格 |

---

## 參考網站與資料來源

> [!NOTE]
> 本專案所有遊戲參考來源與開源授權亦完整收錄於網頁 **「系統設定 → 資料來源與授權說明」** 按鈕中，隨時可於站內查閱。

| 來源網站 / 專案 | 類型 | 用途與授權使用說明 |
|---|---|---|
| [Pokémon Sleep 官方網站](https://www.pokemonsleep.net/) | `Official` | 官方活動公告、維護通知與版本資訊（附原文連結）；官方版權所有，僅作非營利攻略索引 |
| [Serebii.net (Pokémon Sleep)](https://www.serebii.net/pokemonsleep/) | `Fan Reference` | 寶可夢圖鑑、料理、道具、島嶼資料參考與圖示來源；原創版面與文字歸 Serebii.net 所有，本站已將圖示轉存本機最佳化 WebP 以避免熱連結消耗頻寬 |
| [RaenonX Pokémon Sleep Wiki](https://pks.raenonx.cc/) | `Community` | 寶可夢產量與技能機制數值交叉參考；本站不即時爬取其頁面，僅作開發期數據比對並標註來源 |
| [社群寶可夢資料試算表](https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598) | `Community` | 寶可夢基礎參數、食材率與技能機率參考表（公開社群維護資料） |
| [FlagsAPI](https://flagsapi.com/) | `Public Utility` | 語系切換國旗圖示（已快取轉存為本機 WebP） |

<details>
<summary><strong>展開查看：開源套件與字型授權（5 項）</strong></summary>

<br />

| 套件 / 資源 | 用途 | 授權條款 |
|---|---|---|
| [history](https://github.com/remix-run/history) (`v5.3.0`) | 手機 H5 與網頁路由／返回鍵堆疊管理 | `MIT License` |
| [Tesseract.js](https://github.com/naptha/tesseract.js) & [tessdata](https://github.com/naptha/tessdata) | 本機端寶可夢倉庫截圖 OCR 文字辨識 | `Apache-2.0 License` |
| [@supabase/supabase-js](https://github.com/supabase/supabase-js) | 選配跨裝置雲端倉庫同步 | `MIT License` |
| [Inter Font](https://rsms.me/inter/) (Rasmus Andersson) | 介面數值與西文可變字型（本機自託管） | `SIL OFL-1.1` |
| [esbuild](https://esbuild.github.io/) | 開發期資源打包與壓縮工具 | `MIT License` |

</details>

<details>
<summary><strong>展開查看：本機預覽與開發者文件</strong></summary>

<br />

本專案為純靜態前端網站，下載後以任意 HTTP 伺服器即可於本機預覽：

```bash
python3 -m http.server 8000
# 電腦版：http://localhost:8000/
# 手機 H5：http://localhost:8000/app/index.html
```

開發與維護文件：
- [開發與資料庫維護指南](docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)
- [自動化測試策略](docs/TESTING_STRATEGY.md)
- [已驗證功能基線](docs/VERIFIED_FEATURES_AND_BASELINES.md)

</details>

---

## 授權與免責聲明

- 本專案程式碼以 [MIT License](LICENSE) 開源釋出。
- **Pokémon** 與 **Pokémon Sleep** 及相關名稱、圖像與遊戲資產均為 Nintendo、Creatures Inc.、GAME FREAK inc. 與 SELECT BUTTON inc. 之註冊商標與版權所有。
- 本網站為玩家社群製作之非營利、非官方攻略與數據參考工具，與官方無任何隸屬關係。
