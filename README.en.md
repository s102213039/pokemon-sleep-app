# Pokémon Sleep Companion & Strategy Database

<div align="center">

[繁體中文](README.md) | [简体中文](README.zh-CN.md) | **English**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Desktop%20Web-2563eb?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Mobile H5 App](https://img.shields.io/badge/Mobile-H5%20App-0f766e?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/app/index.html)
[![Languages](https://img.shields.io/badge/Languages-繁體中文%20%7C%20简体中文%20%7C%20English-d97706?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![Themes](https://img.shields.io/badge/Themes-8%20Color%20Variants-7c3aed?style=for-the-badge)](https://s102213039.github.io/pokemon-sleep-app/)
[![License](https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge)](#license--disclaimer)

**An all-in-one strategy companion web app built for Pokémon Sleep researchers.**  
No install required — look up Pokémon stats, simulate dish power, browse ingredient and skill ladders, check island sleep style thresholds, import your box via screenshot OCR, and track live events in one place.

[Open Desktop Web](https://s102213039.github.io/pokemon-sleep-app/) | [Open Mobile H5 App](https://s102213039.github.io/pokemon-sleep-app/app/index.html) | [Report an Issue](https://github.com/s102213039/pokemon-sleep-app/issues)

</div>

---

## Why Use This Companion?

Playing Pokémon Sleep often means jumping between spreadsheets, wikis, and social posts just to answer everyday questions. This site brings the tools you actually use every week into one clean interface:

| Everyday Player Question | Built-in Tool | How It Helps |
|---|---|---|
| Which dish gives the most strength with the ingredients I have? | **Recipe & Pot Simulator** | Filter by included/excluded ingredients and preview final dish power with recipe level, island bonus, and Extra Tasty multipliers |
| Is this newly caught Pokémon worth investing candies in? | **Pokémon Box + Research Lab** | Auto-import from game screenshots via OCR, then inspect 6D radar ratings, side-by-side comparisons, and Lv.30/50/60 growth costs |
| Who is the strongest farmer for a specific ingredient or main skill? | **Ingredient & Main Skill Ladders** | Compare rankings across AAA / ABB / AAX spreads with subskill and nature modifiers at a glance |
| Which island should I pick next week, and what rank unlocks each sleep style? | **Islands & EX Modes Guide** | Browse all 7 islands and 2 EX modes with Snorlax rank energy tables, spawn thresholds, and 1-to-4-star sleep style requirements |
| What events, bonuses, or limited bundles are active right now? | **News & Event Calendar** | Interactive calendar with a live "Active Today" sidebar so you never miss an event window or bundle |

---

## Database Coverage

All game data stays aligned with current official caps (Pokémon & Recipe Cap Lv.70, Island Bonus Cap 95%, Base Pot Cap 87):

| Category | Current Coverage | Notes |
|---|---|---|
| Pokédex | **258** Pokémon (**133** Final Evolutions) | Includes Legendaries, special forms, and All-Rounder Mew |
| Official Recipes | **81** Recipes | 26 Curries · 27 Salads · 28 Desserts & Drinks |
| Ingredients & Berries | **20** Ingredients / **18** Berries | Includes Snackable Nuts; sorted canonically by base energy |
| Main Skills | **35** Main Skills (**40** skill variants) | Lv.1–Lv.8 tables, Stockpile matrix, Legendary Helper Boost, and Ingredient Draw pools |
| Research Areas | **9** Areas | 7 Standard Islands + Greengrass Isle EX & Cyan Beach EX |
| Items Wiki | **34** Official Items | Evolution items, incenses, biscuits, and growth items |

---

## Desktop Web Preview & Highlights

### 1. Pokédex

Instant search by English, Chinese, Japanese, or National Dex number. Combine sidebar filters for specialty, berry, ingredients, main skill, final evolution only, and base ingredient only, with seamless switching between table and card views.

![Desktop Pokedex](docs/screenshots/desktop-pokedex.webp)

### 2. Cooking & Recipe Energy Simulator

Browse all 81 dishes with include/exclude ingredient pickers and pot capacity filters. Simulate exact dish strength with Recipe Level (Lv.1–70, up to +258%), Island Bonus (0%–95%), Event Multiplier, Pot Expansion, and Extra Tasty (2x / 3x).

![Desktop Recipes Simulator](docs/screenshots/desktop-recipes.webp)

### 3. Strategy Wiki & Ladders

The Wiki packs **8 dedicated reference tabs** covering everything from beginner guides to endgame optimization:

| Wiki Tab | What You Can Check |
|---|---|
| **Ingredient Ladder** | Daily output rankings across all 20 ingredients, with AAA / ABB / AAX spreads, 3-meals/day thresholds, and subskill/nature toggles |
| **Main Skill Ladder** | 9 skill tracks with cross-track highlighting for dual-effect skills and full ranking popovers |
| **Rating & Breeding Guide** | Grading criteria for Berry, Ingredient, and Skill specialists plus sleep-day baseline calculators |
| **Main Skills Database** | Lv.1–Lv.8 values, Stockpile stack matrix, Legendary Helper Boost calculator, and Ingredient Draw pools |
| **Subskills & Natures** | 12-combination skill trigger probability matrix, subskill tiers, helping speed cap guide, and nature multipliers |
| **Berries & Ingredients** | Berry Lv.1–70 scaling with 2x favorite-berry simulation and base energy reference for all 20 ingredients |
| **Islands & EX Modes** | Rank energy tables, 3-to-8 spawn count thresholds, and 1-to-4-star sleep style unlock ranks across all 9 areas |
| **Items Wiki** | Full list of 34 official items and linked evolutions |

![Desktop Ingredient Production Ladder](docs/screenshots/desktop-wiki-ladder.webp)

![Desktop Islands and Sleep Styles](docs/screenshots/desktop-wiki-islands.webp)

### 4. Pokémon Box, Screenshot OCR & Research Lab

Upload single or batch game screenshots to auto-fill level, ingredients, nature, Cleanse Mint, Good-Night Ribbon, and subskills, or edit manually and sync across devices with a cloud account. Switch to the **Research Lab** for:
- **Team Builder**: Target-recipe team optimization and Greengrass random berry roll simulation.
- **Pokémon Compare**: 6D strength radar chart comparing current level or Lv.30 / 50 / 60 benchmarks.
- **Growth Calculator**: Exact candy and dream shard costs to reach key level milestones.

![Desktop Pokemon Box](docs/screenshots/desktop-box.webp)

![Desktop Research Lab Comparison](docs/screenshots/desktop-lab.webp)

### 5. Official News & Event Calendar

Turns official announcements into an interactive monthly calendar with an "Active Today" summary panel, category filters, and trilingual support.

![Desktop News and Event Calendar](docs/screenshots/desktop-news.webp)

---

## Mobile H5 App Preview

Built specifically for one-handed phone use and Add-to-Home-Screen PWA installation (`app/index.html`):
- **5-Tab Bottom Dock & Native Back Stack**: Switch effortlessly between Pokédex, Recipes, Wiki, Box, and News, with layered hardware/gesture back-button dismissal, non-home return to Pokédex, and double-back-to-exit guard.
- **ViewPager2 Horizontal Swipe & TabLayout Animations**: Wiki, Box (including Research Lab), and News support live-peek horizontal swiping with persistent offscreen Fragment state, paired with a Material elastic underline indicator for Box tabs.
- **Draggable Floating Filter FAB & Bottom Sheets**: Edge-snapping floating controls keep full Multi-Filter and Energy Sliders tucked cleanly away until needed.
- **Cross-Device Cloud Sync & Offline PWA**: Sign in to keep your Pokémon Box synced between mobile and desktop, with full-screen standalone PWA support.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-pokedex.webp" alt="Mobile H5 Pokedex" width="280" /><br />
      <strong>Pokédex</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-recipes.webp" alt="Mobile H5 Recipes" width="280" /><br />
      <strong>Recipes Simulator</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-wiki.webp" alt="Mobile H5 Wiki Islands" width="280" /><br />
      <strong>Wiki & Islands</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-box.webp" alt="Mobile H5 Pokemon Box" width="280" /><br />
      <strong>Pokémon Box & OCR</strong>
    </td>
  </tr>
</table>

---

## Languages & Appearance Themes

- **Trilingual UI & Data**: Switch seamlessly between **English**, **繁體中文 (Traditional Chinese)**, and **简体中文 (Simplified Chinese)**.
- **8 High-Contrast Theme Variants**: 4 palettes, each supporting both standard and inverted light/dark modes:

| Palette | Default Mode | Inverted Mode | Best For |
|---|---|---|---|
| **Midnight** | Deep Navy Dark | Crisp Sky Light | Default balanced dark/light look |
| **Onyx** | True OLED Black | Pure Bright White | OLED battery savings and maximum contrast |
| **Dawn** | Warm Cream Light | Warm Charcoal Dark | Low-glare daytime reading |
| **Emerald** | Fresh Mint Light | Deep Forest Slate | Soft nature-inspired contrast |

---

## Local Preview & Developer Docs

This is a static frontend web app — serve the repo with any local HTTP server to preview:

```bash
python3 -m http.server 8000
# Open http://localhost:8000/ (Mobile H5: http://localhost:8000/app/index.html)
```

For contributors looking to update game data, build bundles, or run the automated test suite:
- [Maintenance & Development Guide](docs/MAINTENANCE_AND_DEVELOPMENT_GUIDE.md)
- [Testing Strategy](docs/TESTING_STRATEGY.md)
- [Verified Features & Baselines](docs/VERIFIED_FEATURES_AND_BASELINES.md)

---

## References & Data Sources

All game references, announcements, and open-source packages follow non-commercial fan-community standards and their respective open-source licenses. Full attribution is also accessible in-app under **Settings → Data Sources & Licenses**:

| Source Website / Project | Usage Scope | License / Usage Notes |
|---|---|---|
| [Pokémon Sleep Official](https://www.pokemonsleep.net/) | Official event notices, schedules & patch notes (with direct links to originals) | Official copyright; indexed for non-commercial community reference |
| [Serebii.net (Pokémon Sleep)](https://www.serebii.net/pokemonsleep/) | Pokédex, dishes, items, islands data reference & icon source | Original site text/layouts © Serebii.net; icons are self-hosted as optimized local WebP to avoid hotlinking bandwidth |
| [RaenonX Pokémon Sleep Wiki](https://pks.raenonx.cc/) | Cross-reference for production & skill trigger mechanics | Independent community platform; no runtime scraping, cited for game mechanics cross-checking |
| [Community Pokémon Data Sheet](https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598) | Structured base stats, ingredient & skill probability sheet | Public community spreadsheet with source link |
| [FlagsAPI](https://flagsapi.com/) | Language selector country flags (cached locally as WebP) | Free public utility resource |

### Open-Source Libraries & Fonts

| Package / Asset | Purpose | License |
|---|---|---|
| [history](https://github.com/remix-run/history) (`v5.3.0`) | SPA & Mobile H5 back-navigation history stack | MIT License |
| [Tesseract.js](https://github.com/naptha/tesseract.js) & [tessdata](https://github.com/naptha/tessdata) | Client-side Pokémon Box screenshot OCR | Apache-2.0 License |
| [@supabase/supabase-js](https://github.com/supabase/supabase-js) | Optional cross-device cloud Box sync | MIT License |
| [Inter Font](https://rsms.me/inter/) (Rasmus Andersson) | Self-hosted variable UI font | SIL Open Font License 1.1 (OFL-1.1) |
| [esbuild](https://esbuild.github.io/) | Build-time bundling & minification | MIT License |

---

## License & Disclaimer

- Project source code is released under the [MIT License](LICENSE).
- **Pokémon**, **Pokémon Sleep**, and all related names, assets, and trademarks are registered trademarks and property of Nintendo, Creatures Inc., GAME FREAK inc., and SELECT BUTTON inc.
- This is a non-commercial, unofficial fan-made companion and reference site with no affiliation to the official franchise.
