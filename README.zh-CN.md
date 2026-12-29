<div align="center">

# Pokémon Sleep 攻略辅助数据库

[繁體中文](README.md) · **简体中文** · [English](README.en.md)

**专为《Pokémon Sleep》睡眠研究员打造的一站式攻略与策略决策平台**  
免安装、打开浏览器即可查图鉴、试算料理、查阅食材与技能天梯、规划岛屿睡姿、截图识别建仓并追踪官方活动排程。

[![Desktop Web](https://img.shields.io/badge/在线体验-Desktop%20Web-2563eb?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Mobile H5 App](https://img.shields.io/badge/手机专属-H5%20App-0f766e?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/app/index.html)
[![Languages](https://img.shields.io/badge/三语实时切换-繁中%20%7C%20简中%20%7C%20EN-d97706?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Themes](https://img.shields.io/badge/外观主题-8%20种深浅配色-7c3aed?style=for-the-badge)](#多语言与外观主题)
[![License](https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge)](LICENSE)

[立即使用电脑版](https://s102213039.github.io/pokemon-sleep-app/) · [打开手机 H5 版](https://s102213039.github.io/pokemon-sleep-app/app/index.html) · [数据库规模](#数据库规模一览) · [功能导览](#核心功能与实机画面) · [手机版体验](#手机专属-h5-app-体验) · [数据来源与授权](#参考网站与数据来源) · [问题反馈](https://github.com/s102213039/pokemon-sleep-app/issues)

<table>
  <tr>
    <td align="center" width="74%">
      <img src="docs/screenshots/desktop-pokedex.webp" alt="Pokémon Sleep 电脑版全图鉴" width="100%" /><br />
      <sub><strong>Desktop Web</strong> — 自适应侧边筛选栏 · 表格／卡片双视图</sub>
    </td>
    <td align="center" width="26%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="Pokémon Sleep 手机 H5 全图鉴" width="100%" /><br />
      <sub><strong>Mobile H5 PWA</strong> — 单手导航 Dock</sub>
    </td>
  </tr>
</table>

</div>

---

## 数据库规模一览

> [!TIP]
> 全站游戏数值与最新官方版本上限保持同步：**宝可梦与食谱上限 Lv.70（+258%）** · **岛屿加成上限 95%** · **基础锅子上限 87**

<table>
  <tr>
    <td align="center" width="16.6%">
      <h3>258</h3>
      <strong>宝可梦图鉴</strong><br />
      <sub>含 133 只最终进化与梦幻</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>81</h3>
      <strong>官方食谱</strong><br />
      <sub>咖喱 26 · 沙拉 27 · 甜点 28</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>20 / 18</h3>
      <strong>食材与树果</strong><br />
      <sub>含一口坚果 · 按能量排序</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>35</h3>
      <strong>主技能数据库</strong><br />
      <sub>40 种形态 · Lv.1~8 矩阵</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>9</h3>
      <strong>岛屿研究区</strong><br />
      <sub>7 标准岛 + 2 EX 模式</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>34</h3>
      <strong>官方道具</strong><br />
      <sub>进化石 · 薰香 · 沙布蕾</sub>
    </td>
  </tr>
</table>

---

## 为什么需要这个工具？

玩《Pokémon Sleep》时常需在电子表格、图鉴站与社区文章之间反复切换。本站将日常研究最常面对的五大决策整合至同一界面：

| 日常研究场景 | 使用模块 | 立即解决的问题 |
|---|---|---|
| **下一餐煮什么最划算？** | `料理食谱模拟器` | 按库存食材筛选、套用食谱等级与岛屿加成，实时比较最终能量与 2x / 3x 漂亮成功分数 |
| **新抓的宝可梦值得练吗？** | `宝可梦仓库 + 深度研究室` | 截图自动识别入库，直接看六维雷达评测、个体对决与 Lv.30 / 50 / 60 糖果梦碎成本 |
| **哪只宝可梦产特定食材最强？** | `食材天梯榜 / 主技能天梯榜` | 按 AAA / ABB / AAX 食材形态与副技能补正，一眼对比各食材与技能轨道梯队排名 |
| **下周换岛需要多少卡比兽能量？** | `岛屿营地与 EX 模式` | 完整查询 9 区评级能量、3~8 只宝可梦出现门槛与 1~4 星睡姿解锁条件 |
| **这周有哪些活动与礼包？** | `最新公告与活动日历` | 交互式月历搭配「今日进行中」面板，活动期间、营地倍率与限定礼包一目了然 |

---

## 核心功能与实机画面

### 01 · 料理食谱与能量试算

![Recipes](https://img.shields.io/badge/MODULE-料理食谱模拟器-ea580c?style=flat-square) ![Count](https://img.shields.io/badge/收录-81%20道官方食谱-475569?style=flat-square)

支持**包含／排除食材**与锅子容量复合筛选，内置食谱等级（Lv.1~70，最高 +258%）、岛屿加成（0%~95%）、活动倍率、扩锅追加与漂亮成功（2x / 3x）实时试算，并提供全站食材高亮联动。

<div align="center">
  <img src="docs/screenshots/desktop-recipes.webp" alt="电脑版料理食谱模拟器" width="96%" />
</div>

---

### 02 · 数据百科与双核心天梯

![Wiki](https://img.shields.io/badge/MODULE-策略百科-0284c7?style=flat-square) ![Subtabs](https://img.shields.io/badge/内置-8%20大策略子标签-475569?style=flat-square)

<table>
  <tr>
    <td width="50%">
      <strong>食材产量天梯榜</strong><br />
      <sub>20 种食材日产量排行，支持 AAA / ABB / AAX 形态、满载 3 餐门槛与副技能／性格模拟</sub>
    </td>
    <td width="50%">
      <strong>主技能天梯榜</strong><br />
      <sub>9 大技能轨道横向排名，复合型主技能支持双轨联动高亮与排行浮窗</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>培育与评级指南</strong><br />
      <sub>树果／食材／技能三大专长评级标准与每日 100 分睡眠升级天数试算</sub>
    </td>
    <td width="50%">
      <strong>主技能数值库</strong><br />
      <sub>Lv.1~8 完整倍率、蓄力次数矩阵、神兽同属队友加速与食材精选池</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>副技能与性格指南</strong><br />
      <sub>12 种技能发动概率组合矩阵、副技能阶级、帮速上限与性格五维倍率表</sub>
    </td>
    <td width="50%">
      <strong>树果与食材能量</strong><br />
      <sub>树果 Lv.1~70 能量成长、顺果 2x 试算与 20 种食材基础能量速查</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>岛屿营地与 EX 模式</strong><br />
      <sub>9 区评级能量表、出现数门槛与全栖息宝可梦 1~4 星睡姿解锁条件</sub>
    </td>
    <td width="50%">
      <strong>道具百科</strong><br />
      <sub>34 种官方道具完整效果说明与对应进化宝可梦一览</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-wiki-ladder.webp" alt="电脑版食材产量天梯榜" width="100%" /><br />
      <sub><strong>食材产量天梯榜</strong> — 支持目标料理高亮与形态切换</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-wiki-islands.webp" alt="电脑版岛屿营地与睡姿门槛" width="100%" /><br />
      <sub><strong>岛屿营地与睡姿图鉴</strong> — 9 区能量门槛与 1~4 星睡姿查询</sub>
    </td>
  </tr>
</table>

---

### 03 · 宝可梦仓库、截图 OCR 与深度研究室

![Box & Lab](https://img.shields.io/badge/MODULE-仓库与深度研究室-7c3aed?style=flat-square) ![Sync](https://img.shields.io/badge/支持-本地%20OCR%20%2B%20云端同步-475569?style=flat-square)

- **单张／批量截图自动入库**：在浏览器本地端解析等级、食材组合、性格、净白薄荷、睡饱饱奖章与副技能，并自动检测重复或升级项目。
- **跨设备云端同步**：可离线使用或登录账号在电脑与手机间实时同步，亦支持 JSON 备份导出与还原。
- **深度研究室三大分析**：目标料理导向**组队模拟**（含萌绿之岛随机树果掷骰）、**六维雷达个体对决**与 Lv.30 / 50 / 60 **培育成本精算**。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-box.webp" alt="电脑版宝可梦仓库" width="100%" /><br />
      <sub><strong>宝可梦仓库</strong> — 批量截图识别与自定义筛选管理</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-lab.webp" alt="电脑版深度研究室对比" width="100%" /><br />
      <sub><strong>深度研究室</strong> — 六维雷达评测、个体对决与组队模拟</sub>
    </td>
  </tr>
</table>

---

### 04 · 官方公告与交互活动日历

![News](https://img.shields.io/badge/MODULE-最新公告与活动日历-059669?style=flat-square)

将官方公告整理为可视化月历排程，右侧实时呈现「今日进行中」活动与限定礼包区间，下方提供分类筛选、重点摘要与原文直达。

<div align="center">
  <img src="docs/screenshots/desktop-news.webp" alt="电脑版最新公告与活动日历" width="96%" />
</div>

---

## 手机专属 H5 App 体验

专为手机单手浏览与 PWA 添加到主屏幕打造的移动版界面（入口：[`app/index.html`](https://s102213039.github.io/pokemon-sleep-app/app/index.html)）：

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="手机 H5 宝可梦图鉴" width="100%" /><br />
      <strong>宝可梦图鉴</strong><br />
      <sub>固定左栏速览 · 悬浮筛选球</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-recipes.webp" alt="手机 H5 料理食谱" width="100%" /><br />
      <strong>料理食谱</strong><br />
      <sub>左色条分类 · 实时能量试算</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-wiki.webp" alt="手机 H5 岛屿营地" width="100%" /><br />
      <strong>策略百科</strong><br />
      <sub>左右滑动切换 · 8 大子标签</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-box.webp" alt="手机 H5 宝可梦仓库" width="100%" /><br />
      <strong>仓库与识别</strong><br />
      <sub>手机截图入库 · 云端同步</sub>
    </td>
  </tr>
</table>

| 移动端体验特色 | 设计说明 |
|---|---|
| **底部 5 大导航 Dock 与返回键堆栈** | 图鉴、料理、百科、盒子、最新一键切换；实体／手势返回键会依次关闭弹窗与抽屉，非首页返回图鉴，首页需快速双击才退出 |
| **类原生左右滑动切换与 TabLayout 动画** | 百科、盒子（含深度研究室）与最新标签支持 Android ViewPager2 式实时预览滑动与独立滚动记忆，仓库顶部搭载弹性底条动画 |
| **可拖拽悬浮球 (FAB) 与底部抽屉** | 筛选与料理高亮按钮可自由拖拽并平滑贴边吸附，不遮挡阅读视野，点击即开抽屉完成设置 |
| **离线 PWA 与跨设备同步** | 支持「添加到主屏幕」全屏启动与离线缓存，登录账号后手机与电脑仓库实时双向同步 |

---

## 多语言与外观主题

- **三语实时切换**：在系统设置一键切换 **繁體中文**、**简体中文**、**English**，全站图鉴名称、料理、技能、道具与筛选器无需刷新实时更新。
- **8 种高对比外观配色**：内置 4 套基础色盘，每套均支持标准／反色模式：

| 主题色盘 | 默认底色与强调色 | 默认风格 | 反色模式 | 推荐场景 |
|---|---|---|---|---|
| **Midnight (深邃夜空)** | ![#0a0f1d](https://img.shields.io/badge/-%230a0f1d-0a0f1d?style=flat-square) ![#38bdf8](https://img.shields.io/badge/-%2338bdf8-38bdf8?style=flat-square) | 深蓝夜色 | 明亮浅蓝 | 默认均衡配色，夜间护眼与日间清晰兼顾 |
| **Onyx (曜石暗影)** | ![#050505](https://img.shields.io/badge/-%23050505-050505?style=flat-square) ![#94a3b8](https://img.shields.io/badge/-%2394a3b8-94a3b8?style=flat-square) | 纯黑 OLED | 纯净亮白 | OLED 屏幕省电、极致高对比 |
| **Dawn (晨曦暖阳)** | ![#f8fafc](https://img.shields.io/badge/-%23f8fafc-f8fafc?style=flat-square) ![#0284c7](https://img.shields.io/badge/-%230284c7-0284c7?style=flat-square) | 温润亮白 | 暖炭深色 | 日间阅读、柔和低眩光 |
| **Emerald (雅致灰石)** | ![#f1f5f9](https://img.shields.io/badge/-%23f1f5f9-f1f5f9?style=flat-square) ![#475569](https://img.shields.io/badge/-%23475569-475569?style=flat-square) | 极简浅灰 | 沉稳深钛 | 低干扰数据检阅风格 |

---

## 参考网站与数据来源

> [!NOTE]
> 本项目所有游戏参考来源与开源许可均完整收录于网页 **「系统设置 → 数据来源与授权说明」** 按钮中，随时可在站内查阅。

| 来源网站 / 项目 | 类型 | 用途与许可使用说明 |
|---|---|---|
| [Pokémon Sleep 官方网站](https://www.pokemonsleep.net/) | `Official` | 官方活动公告、维护通知与版本信息（附原文链接）；官方版权所有，仅作非营利攻略索引 |
| [Serebii.net (Pokémon Sleep)](https://www.serebii.net/pokemonsleep/) | `Fan Reference` | 宝可梦图鉴、料理、道具、岛屿资料参考与图标来源；原创版面与文字归 Serebii.net 所有，本站已将图标转存本地优化 WebP 以避免热链接消耗带宽 |
| [RaenonX Pokémon Sleep Wiki](https://pks.raenonx.cc/) | `Community` | 宝可梦产量与技能机制数值交叉参考；本站不实时爬取其页面，仅作开发期数据比对并标注来源 |
| [社区宝可梦资料电子表格](https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598) | `Community` | 宝可梦基础参数、食材率与技能概率参考表（公开社区维护数据） |
| [FlagsAPI](https://flagsapi.com/) | `Public Utility` | 语言切换国旗图标（已缓存转存为本地 WebP） |

<details>
<summary><strong>展开查看：开源套件与字体许可（5 项）</strong></summary>

<br />

| 套件 / 资源 | 用途 | 许可条款 |
|---|---|---|
| [history](https://github.com/remix-run/history) (`v5.3.0`) | 手机 H5 与网页路由／返回键堆栈管理 | `MIT License` |
| [Tesseract.js](https://github.com/naptha/tesseract.js) & [tessdata](https://github.com/naptha/tessdata) | 本地端宝可梦仓库截图 OCR 文字识别 | `Apache-2.0 License` |
| [@supabase/supabase-js](https://github.com/supabase/supabase-js) | 可选跨设备云端仓库同步 | `MIT License` |
| [Inter Font](https://rsms.me/inter/) (Rasmus Andersson) | 界面数值与西文可变字体（本地自托管） | `SIL OFL-1.1` |
| [esbuild](https://esbuild.github.io/) | 开发期资源打包与压缩工具 | `MIT License` |

</details>

<details>
<summary><strong>展开查看：本地预览与开发者文档</strong></summary>

<br />

本项目为纯静态前端网站，下载后使用任意 HTTP 服务器即可在本地预览：

```bash
python3 -m http.server 8000
# 电脑版：http://localhost:8000/
# 手机 H5：http://localhost:8000/app/index.html
```

开发与维护文档：
- [开发与数据库维护指南](docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)
- [自动化测试策略](docs/TESTING_STRATEGY.md)
- [已验证功能基线](docs/VERIFIED_FEATURES_AND_BASELINES.md)

</details>

---

## 授权与免责声明

- 本项目源代码采用 [MIT License](LICENSE) 开源许可。
- **Pokémon** 与 **Pokémon Sleep** 及相关名称、图像与游戏资产均为 Nintendo、Creatures Inc.、GAME FREAK inc. 及 SELECT BUTTON inc. 的注册商标与版权所有。
- 本网站为玩家社区制作之非营利、非官方攻略与数据参考工具，与官方无任何隶属关系。
