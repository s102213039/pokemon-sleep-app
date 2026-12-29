# Pokémon Sleep 攻略辅助数据库

<div align="center">

[繁體中文](README.md) | **简体中文** | [English](README.en.md)

[![Live Demo](https://img.shields.io/badge/在线体验-Desktop%20Web-2563eb?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Mobile H5 App](https://img.shields.io/badge/手机专属-H5%20App-0f766e?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/app/index.html)
[![Languages](https://img.shields.io/badge/语言-繁體中文%20%7C%20简体中文%20%7C%20English-d97706?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Themes](https://img.shields.io/badge/主题配色-8%20种深浅配色-7c3aed?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![License](https://img.shields.io/badge/授权-MIT-16a34a?style=for-the-badge)](#授权与免责声明)

**专为《Pokémon Sleep》睡眠研究员打造的一站式攻略与策略辅助网站**  
无需安装，打开网页即可查图鉴、算料理、看食材与技能天梯、查岛屿睡姿、截图建仓评测与追踪官方活动日程。

[打开电脑版网站](https://s102213039.github.io/pokemon-sleep-app/) | [打开手机 H5 App](https://s102213039.github.io/pokemon-sleep-app/app/index.html) | [问题反馈与建议](https://github.com/s102213039/pokemon-sleep-app/issues)

</div>

---

## 为什么需要这个工具？

玩《Pokémon Sleep》时，常常需要在表格、图鉴网站与社区攻略之间来回切换。本网站把日常决策最常用的工具整合在同一界面中，让你边玩游戏就能快速得到答案：

| 常见游戏场景 | 对应功能模块 | 带来的帮助 |
|---|---|---|
| 手上有一堆食材，不知道下一餐做什么分数最高 | **料理食谱模拟器** | 按食材筛选、套用食谱等级与岛屿加成，实时试算最终能量与漂亮成功倍率 |
| 刚抓到新宝可梦，不确定值不值得投入糖果培养 | **宝可梦仓库 + 深度研究室** | 截图自动识别入库，直接查看六维雷达评测、个体对决与 Lv.30/50/60 培养成本 |
| 想找特定食材或主技能最强的打工宝可梦 | **食材天梯榜 / 主技能天梯榜** | 按 AAA / ABB / AAX 食材形态与副技能补正，一眼看清各食材与技能梯队排名 |
| 准备下周换岛，想查睡姿门槛与卡比兽评级能量 | **岛屿营地与 EX 模式** | 完整收录 7 座岛屿与 2 种 EX 模式，查询评级能量、出现数门槛与 1~4 星睡姿 |
| 想知道本周有哪些活动、礼包或倍率加成正在进行 | **最新公告与活动日历** | 交互式月历搭配进行中活动面板，重点时间、营地与礼包区间一目了然 |

---

## 收录数据一览

所有游戏数据均同步最新官方版本上限（宝可梦与食谱上限 Lv.70、岛屿加成上限 95%、基础锅子上限 87）：

| 数据项目 | 当前收录规模 | 补充说明 |
|---|---|---|
| 宝可梦图鉴 | **258** 只（含 **133** 只最终进化） | 涵盖传说宝可梦、特殊形态与全能型梦幻 |
| 料理食谱 | **81** 道官方食谱 | 咖喱 26 道 · 沙拉 27 道 · 甜点 28 道 |
| 食材与树果 | **20** 种食材 / **18** 种树果 | 含最新「一口坚果」，全站按基础能量由低到高排序 |
| 主技能数据库 | **35** 种主技能（含 **40** 种细分形态） | 含 Lv.1 ~ Lv.8 数值、蓄力矩阵、神兽帮手加速与食材精选池 |
| 岛屿研究区域 | **9** 个营地区域 | 7 座标准岛屿 + 萌绿之岛 EX / 天青沙滩 EX |
| 道具百科 | **34** 种官方道具 | 进化道具、熏香、沙布蕾与成长资源完整说明 |

---

## 电脑版实际画面与功能亮点

### 1. 宝可梦全图鉴 (Pokédex)

支持中／英／日文与图鉴编号实时搜索，侧边栏可按「专长、树果、出产食材、主技能、仅最终进化、仅初始食材」自由组合筛选，并支持表格与卡片双视图切换。

![电脑版宝可梦图鉴](docs/screenshots/desktop-pokedex.webp)

### 2. 料理食谱与能量试算 (Recipes)

完整收录 81 道料理，支持包含／排除食材筛选与锅子容量筛选，提供食谱等级（Lv.1~70，最高 +258%）、岛屿加成（0%~95%）、活动倍率、扩锅追加与漂亮成功（2x / 3x）实时试算。

![电脑版料理食谱模拟器](docs/screenshots/desktop-recipes.webp)

### 3. 数据百科与策略天梯 (Strategy Wiki)

百科内置 **8 大策略子分页**，涵盖从新手入门到进阶配队所需的全部数值查询：

| 百科分页 | 核心内容 |
|---|---|
| **食材产量天梯榜** | 20 种食材日产量排行，支持 AAA / ABB / AAX 形态、满载 3 餐门槛与副技能／性格模拟 |
| **主技能天梯榜** | 9 大技能轨道横向排名，复合型主技能支持双轨联动高亮与排行浮窗 |
| **培养与评级指南** | 树果／食材／技能三大专长评级标准与睡眠天数基线试算 |
| **主技能数值库** | Lv.1~8 完整倍率、蓄力次数对照、神兽同属队友试算与食材精选专属池 |
| **副技能与性格指南** | 12 种技能发动概率组合矩阵、副技能阶级一览、帮速上限与性格五维倍率表 |
| **树果与食材能量** | 树果 Lv.1~70 能量成长与顺果 2x 试算、20 种食材基础能量速查 |
| **岛屿营地与 EX 模式** | 9 区评级能量表、3~8 只出现门槛与全栖息宝可梦 1~4 星睡姿解锁条件 |
| **道具百科** | 34 种官方道具效果与对应进化宝可梦一览 |

![电脑版食材产量天梯榜](docs/screenshots/desktop-wiki-ladder.webp)

![电脑版岛屿营地与睡姿门槛](docs/screenshots/desktop-wiki-islands.webp)

### 4. 宝可梦仓库、截图识别与深度研究室 (Box & Research Lab)

支持单张与批量上传游戏截图自动识别（等级、食材组合、性格、净白薄荷、睡饱饱奖章与副技能），也可手动管理与云端账号跨设备同步。切至「深度研究室」即可进行：
- **组队模拟**：支持目标料理导向配队与萌绿之岛随机树果掷骰模拟。
- **个体对决**：六维战力雷达图与 Lv.30 / 50 / 60 基准对比。
- **培养精算**：精算升级至关键里程碑所需的糖果与梦之碎片。

![电脑版宝可梦仓库](docs/screenshots/desktop-box.webp)

![电脑版深度研究室对比](docs/screenshots/desktop-lab.webp)

### 5. 最新官方公告与活动日历 (News & Event Calendar)

将繁杂的官方公告转化为月历视觉排程，右侧实时列出「今日进行中」的活动与限定礼包，下方提供分类筛选、重点摘要与多语言切换。

![电脑版最新公告与活动日历](docs/screenshots/desktop-news.webp)

---

## 手机专属 H5 App 画面

专为手机浏览与 PWA 添加到主屏幕设计（入口：`app/index.html`），单手即可顺畅操作：
- **底部 5 大导航 Dock**：图鉴、料理、百科、盒子、最新一键切换，并支持手机实体／手势返回键逐层关闭弹窗与抽屉、非首页返回图鉴与首页双击防误退。
- **类原生左右滑动切换与 TabLayout 动画**：百科、盒子（含深度研究室）与最新分页支持 Android ViewPager2 式实时预览左右滑动与持久化 Fragment 滚动记忆，仓库顶部双分页搭载 Material 弹性底条动画。
- **可拖拽悬浮筛选按钮 (FAB) 与底部抽屉**：不占用阅读空间，可自由拖拽贴边吸附，点开即可完成复合筛选与能量滑块调整。
- **云端账号同步与离线 PWA**：登录账号后，手机与电脑的宝可梦仓库实时同步，并支持安装至手机桌面独立全屏运行。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="手机 H5 宝可梦图鉴" width="280" /><br />
      <strong>宝可梦图鉴</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-recipes.webp" alt="手机 H5 料理食谱" width="280" /><br />
      <strong>料理食谱模拟</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-wiki.webp" alt="手机 H5 岛屿营地" width="280" /><br />
      <strong>百科与岛屿营地</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-box.webp" alt="手机 H5 宝可梦仓库" width="280" /><br />
      <strong>宝可梦仓库与截图识别</strong>
    </td>
  </tr>
</table>

---

## 多语言与外观主题

- **三语实时切换**：完整支持 **繁體中文**、**简体中文**、**English**，图鉴名称、料理、技能、道具与界面同步切换。
- **8 种高对比外观配色**：内置 4 套基础色盘，均可一键切换标准／反色模式，兼顾夜间护眼与日间清晰度：

| 主题色盘 | 默认风格 | 反色模式 | 适用场景 |
|---|---|---|---|
| **Midnight (深邃夜空)** | 深蓝夜色 | 明亮浅蓝 | 默认主题，夜间护眼与日间清爽兼顾 |
| **Onyx (曜石暗影)** | 纯黑 OLED | 纯净亮白 | OLED 手机省电、极致高对比 |
| **Dawn (晨曦暖阳)** | 温润奶油白 | 暖炭深色 | 日间阅读、柔和低眩光 |
| **Emerald (萌绿森林)** | 清新薄荷白 | 森林深蓝 | 自然系护眼风格 |

---

## 本地预览与开发文档

本项目为纯静态前端网站，下载后使用任意 HTTP 服务器即可在本地预览：

```bash
python3 -m http.server 8000
# 访问 http://localhost:8000/ （手机版：http://localhost:8000/app/index.html）
```

如需参与开发、扩充数据库或运行自动化测试，请参阅：
- [开发与数据库维护指南](docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)
- [自动化测试策略](docs/TESTING_STRATEGY.md)
- [已验证功能基线](docs/VERIFIED_FEATURES_AND_BASELINES.md)

---

## 参考网站与数据来源

本项目的游戏资料、公告与开源组件均遵循非营利社区参考与各开源许可条款，并在网页「系统设置 → 数据来源与授权说明」中完整标注：

| 来源网站 / 项目 | 用途说明 | 许可 / 使用规范 |
|---|---|---|
| [Pokémon Sleep 官方网站](https://www.pokemonsleep.net/) | 官方活动公告、维护通知与版本信息（附原文链接） | 官方版权所有；仅作非营利攻略索引与信息摘要 |
| [Serebii.net (Pokémon Sleep)](https://www.serebii.net/pokemonsleep/) | 宝可梦图鉴、料理、道具、岛屿资料参考与图标素材来源 | 原创版面与文字归 Serebii.net 所有；本站仅参考公开游戏数值并将图标转存本地 WebP，避免热链接消耗对方带宽 |
| [RaenonX Pokémon Sleep Wiki](https://pks.raenonx.cc/) | 宝可梦产量与技能机制数值交叉参考 | 社区平台；本站不实时爬取其页面，仅于开发期交叉比对公开游戏机制并标注出处 |
| [社区宝可梦资料电子表格](https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598) | 宝可梦基础参数、食材率与技能概率参考表 | 公开社区整理数据，注明来源链接 |
| [FlagsAPI](https://flagsapi.com/) | 语言切换国旗图标（已缓存转存为本地 WebP） | 免费公开国旗资源工具 |

### 开源套件与字体许可

| 套件 / 资源 | 用途 | 许可条款 |
|---|---|---|
| [history](https://github.com/remix-run/history) (`v5.3.0`) | 手机 H5 与网页路由／返回键堆栈管理 | MIT License |
| [Tesseract.js](https://github.com/naptha/tesseract.js) & [tessdata](https://github.com/naptha/tessdata) | 本地端宝可梦仓库截图 OCR 文字识别 | Apache-2.0 License |
| [@supabase/supabase-js](https://github.com/supabase/supabase-js) | 可选跨设备云端仓库同步 | MIT License |
| [Inter Font](https://rsms.me/inter/) (Rasmus Andersson) | 界面数值与西文可变字体（本地自托管） | SIL Open Font License 1.1 (OFL-1.1) |
| [esbuild](https://esbuild.github.io/) | 开发期资源打包与压缩工具 | MIT License |

---

## 授权与免责声明

- 本项目源代码采用 [MIT License](LICENSE) 开源许可。
- **Pokémon** 与 **Pokémon Sleep** 及相关名称、图像与游戏资产均为 Nintendo、Creatures Inc.、GAME FREAK inc. 及 SELECT BUTTON inc. 的注册商标与版权所有。
- 本网站为玩家社区制作的非营利、非官方攻略与数据参考工具，与官方无任何隶属关系。
