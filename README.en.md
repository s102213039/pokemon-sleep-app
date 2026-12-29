<div align="center">

# Pokémon Sleep Companion & Strategy Hub

[繁體中文](README.md) · [简体中文](README.zh-CN.md) · **English**

**An all-in-one strategy companion and decision hub built for Pokémon Sleep researchers.**  
Zero installation required — open in any browser to search the Pokédex, simulate dish energy, inspect ingredient & skill ladders, check island sleep styles, import your Box via screenshot OCR, and track official events.

[![Desktop Web](https://img.shields.io/badge/Live%20Demo-Desktop%20Web-2563eb?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Mobile H5 App](https://img.shields.io/badge/Mobile%20PWA-H5%20App-0f766e?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/app/index.html)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20繁中%20%7C%20简中-d97706?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Themes](https://img.shields.io/badge/Themes-8%20Color%20Modes-7c3aed?style=for-the-badge)](#languages--appearance-themes)
[![License](https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge)](LICENSE)

[Launch Desktop Web](https://s102213039.github.io/pokemon-sleep-app/) · [Launch Mobile H5](https://s102213039.github.io/pokemon-sleep-app/app/index.html) · [Dataset](#dataset-at-a-glance) · [Feature Tour](#feature-tour--screenshots) · [Mobile Experience](#mobile-h5-app-experience) · [Data Sources & Licenses](#references--data-sources) · [Issues](https://github.com/s102213039/pokemon-sleep-app/issues)

<table>
  <tr>
    <td align="center" width="74%">
      <img src="docs/screenshots/desktop-pokedex.webp" alt="Desktop Pokédex" width="100%" /><br />
      <sub><strong>Desktop Web</strong> — Adaptive filter sidebar · Table & Card views</sub>
    </td>
    <td align="center" width="26%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="Mobile H5 Pokédex" width="100%" /><br />
      <sub><strong>Mobile H5 PWA</strong> — One-hand bottom dock</sub>
    </td>
  </tr>
</table>

</div>

---

## Dataset at a Glance

> [!TIP]
> Synced with the latest official game caps: **Pokémon & Recipe Cap Lv.70 (+258%)** · **Island Bonus up to 95%** · **Base Pot Cap 87**

<table>
  <tr>
    <td align="center" width="16.6%">
      <h3>258</h3>
      <strong>Pokédex</strong><br />
      <sub>133 final evos + Mew</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>81</h3>
      <strong>Recipes</strong><br />
      <sub>26 Curry · 27 Salad · 28 Dessert</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>20 / 18</h3>
      <strong>Ing. & Berries</strong><br />
      <sub>Sorted by base energy</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>35</h3>
      <strong>Main Skills</strong><br />
      <sub>40 variants · Lv.1–8 matrix</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>9</h3>
      <strong>Research Areas</strong><br />
      <sub>7 Islands + 2 EX Modes</sub>
    </td>
    <td align="center" width="16.6%">
      <h3>34</h3>
      <strong>Official Items</strong><br />
      <sub>Stones · Incenses · Biscuits</sub>
    </td>
  </tr>
</table>

---

## Why Use This Companion?

Instead of juggling spreadsheets, wikis, and news threads every day, this hub brings the five most common Pokémon Sleep decisions into one responsive workspace:

| Daily Gameplay Question | Module | How It Helps |
|---|---|---|
| **Which dish gives the highest score right now?** | `Recipe Simulator` | Filter by ingredients & pot size, apply recipe level and island bonus, and compare final energy with 2x / 3x Extra Tasty multipliers |
| **Is my newly caught Pokémon worth investing in?** | `Pokémon Box + Research Lab` | Import screenshots via on-device OCR, inspect 6-axis radar appraisals, compare candidates head-to-head, and calculate Lv.30/50/60 candy & shard costs |
| **Who farms a specific ingredient or skill best?** | `Ingredient & Skill Ladders` | Compare AAA / ABB / AAX spreads and subskill modifiers across all 20 ingredients and 9 skill tracks |
| **How much Snorlax strength do I need next week?** | `Islands & EX Modes` | Look up rank strength thresholds, 3–8 spawn milestones, and 1–4 Star sleep style requirements across all 9 areas |
| **What events and bundles are active today?** | `News & Event Calendar` | Interactive monthly calendar with an "Active Today" panel highlighting event periods, bonuses, and bundle windows |

---

## Feature Tour & Screenshots

### 01 · Recipe Simulator & Energy Calculator

![Recipes](https://img.shields.io/badge/MODULE-Recipe%20Simulator-ea580c?style=flat-square) ![Count](https://img.shields.io/badge/Catalog-81%20Official%20Dishes-475569?style=flat-square)

Filter by **include / exclude ingredients** and pot capacity, simulate recipe levels (Lv.1–70, up to +258%), island bonus (0%–95%), event multipliers, pot expansion filler, and Extra Tasty (2x / 3x) scores in real time.

<div align="center">
  <img src="docs/screenshots/desktop-recipes.webp" alt="Desktop Recipe Simulator" width="96%" />
</div>

---

### 02 · Strategy Wiki & Dual Ladders

![Wiki](https://img.shields.io/badge/MODULE-Strategy%20Wiki-0284c7?style=flat-square) ![Subtabs](https://img.shields.io/badge/Includes-8%20Strategy%20Subtabs-475569?style=flat-square)

<table>
  <tr>
    <td width="50%">
      <strong>Ingredient Yield Ladder</strong><br />
      <sub>Daily output rankings across 20 ingredients with AAA / ABB / AAX spreads, 3-meal self-sufficiency thresholds & subskill simulation</sub>
    </td>
    <td width="50%">
      <strong>Main Skill Ladder</strong><br />
      <sub>9 horizontal skill tracks with dual-track hover highlighting for hybrid main skills and quick ranking popovers</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Training & Rating Guide</strong><br />
      <sub>Evaluation criteria for Berry, Ingredient, and Skill specialists plus a sleep-days leveling calculator</sub>
    </td>
    <td width="50%">
      <strong>Main Skills Database</strong><br />
      <sub>Lv.1–8 scaling tables, charge matrices, legendary helper-boost calculations, and Ingredient Draw pools</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Subskills & Natures</strong><br />
      <sub>12-combination skill trigger matrix, subskill tiers, helping speed cap breakdown, and nature multipliers</sub>
    </td>
    <td width="50%">
      <strong>Berry & Ingredient Power</strong><br />
      <sub>Lv.1–70 berry growth with 2x favorite bonus simulation and base ingredient energy lookup</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Islands & EX Modes</strong><br />
      <sub>9 area rank strength tables, spawn thresholds, and complete 1–4 Star sleep style unlock lookups</sub>
    </td>
    <td width="50%">
      <strong>Items Encyclopedia</strong><br />
      <sub>All 34 official items with descriptions and linked evolution Pokémon</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-wiki-ladder.webp" alt="Desktop Ingredient Yield Ladder" width="100%" /><br />
      <sub><strong>Ingredient Yield Ladder</strong> — Target dish highlighting & spread filters</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-wiki-islands.webp" alt="Desktop Islands & Sleep Styles" width="100%" /><br />
      <sub><strong>Islands & Sleep Styles</strong> — 9 area thresholds & 1–4 Star sleep style dex</sub>
    </td>
  </tr>
</table>

---

### 03 · Pokémon Box, Screenshot OCR & Research Lab

![Box & Lab](https://img.shields.io/badge/MODULE-Box%20%26%20Research%20Lab-7c3aed?style=flat-square) ![Sync](https://img.shields.io/badge/Features-On--Device%20OCR%20%2B%20Cloud%20Sync-475569?style=flat-square)

- **Single & Batch Screenshot OCR**: Parses level, ingredient spread, nature, Neutralizing Mint, Good-Night Ribbon, and subskills locally in your browser with smart duplicate/upgrade detection.
- **Cross-Device Cloud Sync**: Works offline with JSON export/import, or sign in to sync your Box seamlessly between Desktop and Mobile.
- **Research Lab Suite**: Target-dish **Team Builder** (with Greengrass random berry roller), **6-Axis Radar Comparison**, and Lv.30 / 50 / 60 **Investment Cost Estimator**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-box.webp" alt="Desktop Pokémon Box" width="100%" /><br />
      <sub><strong>Pokémon Box</strong> — Batch OCR import & flexible filtering</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop-lab.webp" alt="Desktop Research Lab" width="100%" /><br />
      <sub><strong>Research Lab</strong> — 6-axis radar comparison & team simulator</sub>
    </td>
  </tr>
</table>

---

### 04 · Official News & Interactive Event Calendar

![News](https://img.shields.io/badge/MODULE-News%20%26%20Event%20Calendar-059669?style=flat-square)

Transforms official announcements into a clean monthly calendar with an "Active Today" schedule panel, category filters, concise highlights, and direct links to official posts.

<div align="center">
  <img src="docs/screenshots/desktop-news.webp" alt="Desktop News & Event Calendar" width="96%" />
</div>

---

## Mobile H5 App Experience

Built specifically for one-handed phone browsing and standalone PWA installation (entry: [`app/index.html`](https://s102213039.github.io/pokemon-sleep-app/app/index.html)):

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="Mobile H5 Pokédex" width="100%" /><br />
      <strong>Pokédex</strong><br />
      <sub>Sticky icon column · Filter FAB</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-recipes.webp" alt="Mobile H5 Recipes" width="100%" /><br />
      <strong>Recipes</strong><br />
      <sub>Color-coded bars · Live scores</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-wiki.webp" alt="Mobile H5 Strategy Wiki" width="100%" /><br />
      <strong>Strategy Wiki</strong><br />
      <sub>Horizontal swipe · 8 subtabs</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/mobile-box.webp" alt="Mobile H5 Pokémon Box" width="100%" /><br />
      <strong>Box & OCR</strong><br />
      <sub>Screenshot import · Cloud sync</sub>
    </td>
  </tr>
</table>

| Mobile UX Highlight | Description |
|---|---|
| **5-Tab Bottom Dock & Back-Button Stack** | Switch between Pokédex, Recipes, Wiki, Box, and News with one tap; hardware/gesture Back cleanly dismisses modals and drawers first, returns to Pokédex, and requires a rapid double-back on root to exit |
| **Native-Feel Horizontal Swipe & TabLayout** | Wiki, Box (with Research Lab), and News support ViewPager2-style live-peek horizontal swiping with persistent scroll positions and an elastic Material tab indicator |
| **Draggable Floating Action Buttons (FAB)** | Drag filter and dish-highlight buttons freely with smooth edge-snapping; tap to open responsive bottom sheets |
| **Installable Offline PWA & Cloud Sync** | Add to Home Screen for full-screen standalone play with offline caching and real-time Desktop–Mobile Box sync |

---

## Languages & Appearance Themes

- **Instant Trilingual Switching**: Switch seamlessly between **English**, **繁體中文**, and **简体中文** in Settings — Pokédex names, dishes, skills, items, and filter sidebars update immediately without reloading.
- **8 High-Contrast Theme Variants**: 4 palettes, each supporting both standard and inverted light/dark modes:

| Palette | Swatches | Default Mode | Inverted Mode | Best For |
|---|---|---|---|---|
| **Midnight** | ![#0a0f1d](https://img.shields.io/badge/-%230a0f1d-0a0f1d?style=flat-square) ![#38bdf8](https://img.shields.io/badge/-%2338bdf8-38bdf8?style=flat-square) | Deep Navy Dark | Crisp Sky Light | Balanced default for both night and daytime |
| **Onyx** | ![#050505](https://img.shields.io/badge/-%23050505-050505?style=flat-square) ![#94a3b8](https://img.shields.io/badge/-%2394a3b8-94a3b8?style=flat-square) | True OLED Black | Pure Bright White | OLED battery savings & maximum contrast |
| **Dawn** | ![#f8fafc](https://img.shields.io/badge/-%23f8fafc-f8fafc?style=flat-square) ![#0284c7](https://img.shields.io/badge/-%230284c7-0284c7?style=flat-square) | Warm Cream Light | Warm Charcoal Dark | Low-glare daytime reading |
| **Emerald** | ![#f1f5f9](https://img.shields.io/badge/-%23f1f5f9-f1f5f9?style=flat-square) ![#475569](https://img.shields.io/badge/-%23475569-475569?style=flat-square) | Clean Light Slate | Deep Titanium Dark | Minimalist distraction-free data review |

---

## References & Data Sources

> [!NOTE]
> Full data attributions and open-source notices are also accessible inside the web app under **Settings → Data Sources & Licenses**.

| Source Website / Project | Category | Usage Scope & License Notes |
|---|---|---|
| [Pokémon Sleep Official](https://www.pokemonsleep.net/) | `Official` | Official event notices, schedules & patch notes (linked directly to originals); indexed for non-commercial community reference |
| [Serebii.net (Pokémon Sleep)](https://www.serebii.net/pokemonsleep/) | `Fan Reference` | Pokédex, dishes, items, islands data reference & icon source; original site text/layouts © Serebii.net, icons self-hosted as optimized local WebP to avoid hotlinking |
| [RaenonX Pokémon Sleep Wiki](https://pks.raenonx.cc/) | `Community` | Cross-reference for production & skill trigger mechanics; no runtime scraping, cited for game mechanics verification |
| [Community Pokémon Data Sheet](https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598) | `Community` | Structured base stats, ingredient & skill probability sheet maintained by the community |
| [FlagsAPI](https://flagsapi.com/) | `Public Utility` | Language selector country flags (cached locally as WebP) |

<details>
<summary><strong>Expand: Open-Source Libraries & Fonts (5 items)</strong></summary>

<br />

| Package / Asset | Purpose | License |
|---|---|---|
| [history](https://github.com/remix-run/history) (`v5.3.0`) | SPA & Mobile H5 back-navigation history stack | `MIT License` |
| [Tesseract.js](https://github.com/naptha/tesseract.js) & [tessdata](https://github.com/naptha/tessdata) | Client-side Pokémon Box screenshot OCR | `Apache-2.0 License` |
| [@supabase/supabase-js](https://github.com/supabase/supabase-js) | Optional cross-device cloud Box sync | `MIT License` |
| [Inter Font](https://rsms.me/inter/) (Rasmus Andersson) | Self-hosted variable UI font | `SIL OFL-1.1` |
| [esbuild](https://esbuild.github.io/) | Build-time bundling & minification | `MIT License` |

</details>

<details>
<summary><strong>Expand: Local Preview & Developer Docs</strong></summary>

<br />

This is a static frontend web app — serve the repository with any local HTTP server to preview:

```bash
python3 -m http.server 8000
# Desktop Web: http://localhost:8000/
# Mobile H5:   http://localhost:8000/app/index.html
```

Developer documentation:
- [Maintenance & Development Guide](docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)
- [Testing Strategy](docs/TESTING_STRATEGY.md)
- [Verified Features & Baselines](docs/VERIFIED_FEATURES_AND_BASELINES.md)

</details>

---

## License & Disclaimer

- Project source code is released under the [MIT License](LICENSE).
- **Pokémon**, **Pokémon Sleep**, and all related names, assets, and trademarks are registered trademarks and property of Nintendo, Creatures Inc., GAME FREAK inc., and SELECT BUTTON inc.
- This is a non-commercial, unofficial fan-made companion and reference site with no affiliation to the official franchise.
