# Static Assets Localization, Tiered AI WebP & Bidirectional Online Fallback Report

Generated: 2026-12-27

## 1. Executive Summary

All static visual assets, national flag icons, and Latin typography (`Inter`) are now served **local-first** as optimized WebP / WOFF2 / quantized PNG assets with **complete bidirectional online fallback** (local `.webp` -> remote origin `serebii.net` / `flagsapi.com` / GitHub raw -> inline SVG placeholder with `retrySrc` auto-recovery on network restoration). Three active production bugs that caused repeated image cache wipes, broken fallback chains, and 909 KB HD JPEG downloads on Lab island selector pills have been resolved.

### Headline Impact (`_site/` Production Pages Artifact)

| Metric | BEFORE | AFTER | Delta |
| :--- | ---: | ---: | ---: |
| Staged runtime files | 493 | 478 | -15 files |
| Total `_site/` size | 11,100,998 B (10.59 MB) | 7,269,435 B (6.93 MB) | **-3,831,563 B (-3.65 MB, -34.5%)** |
| `_site/assets/` size | 5,376,031 B (5.13 MB) | 2,898,792 B (2.76 MB) | **-2,477,239 B (-2.36 MB, -46.1%)** |
| `_site/css/` size | 2,241,864 B (2.14 MB) | 1,272,337 B (1.21 MB) | **-969,527 B (-946.8 KB, -43.2%)** |
| `_site/js/` size | 2,626,105 B (2.50 MB) | 2,241,731 B (2.14 MB) | **-384,374 B (-375.4 KB, -14.6%)** |
| External font requests on boot | 2 hosts (`fonts.googleapis.com`, `fonts.gstatic.com`) | **0** (self-hosted 47.1 KB `inter-latin-var.woff2`) | -2 DNS/TLS roundtrips |
| External flag requests in Settings | 3 (`flagsapi.com`) | **0** (local 2.2 KB `.webp`, online fallback preserved) | -1 external host |
| Lab island selector pills payload | 909.2 KB (7x 2560px HD `.jpg`) | **36.6 KB** (7x 256px `original/*.webp`) | **-872.6 KB (-96.0%)** |
| PWA PNG icons (`assets/icons/*.png`) | 236.2 KB (4 PNGs) | **32.3 KB** (4 quantized PNGs, 37.7 dB PSNR) | **-203.9 KB (-86.3%)** |

---

## 2. Asset-by-Asset Before vs After Metrics

All original source `.png` / `.jpg` files under `assets/` are preserved byte-identically for `scripts/sync_local_assets.js` and offline test parity.

| Category | Source Files | Source Size | BEFORE WebP / Runtime | AFTER WebP / Runtime | Pipeline Tier |
| :--- | ---: | ---: | :--- | :--- | :--- |
| `assets/pokemon/icon/` | 252 PNG | 4,885.5 KB | 252 WebP, 1,610.2 KB (160px) | **252 WebP, 1,610.2 KB (160px)** | Preserved AI baseline (RealESRGAN 4x -> 160px, q80/m6/aq90) |
| `assets/berries/` | 18 PNG (150px) | 120.3 KB | 18 WebP, 68.6 KB (128px, m4) | **18 WebP, 90.9 KB (160px, m6/aq90)** | RealESRGAN 4x + 12-iter bleed -> 160px |
| `assets/ingredients/` | 20 PNG (17x 150px, 3x 256px) | 200.4 KB | 20 WebP, 69.7 KB (128px, m4) | **20 WebP, 89.9 KB (160px, m6/aq90)** | RealESRGAN 4x (<256px) / Lanczos (256px) -> 160px |
| `assets/ribbons/` | 4 PNG (120px) | 48.5 KB | None (served 48.5 KB PNG) | **4 WebP, 27.8 KB (160px, m6/aq90)** | RealESRGAN 4x + 12-iter bleed -> 160px (-42.7% vs PNG) |
| `assets/specialty/` | 8 PNG (38px + 76px @2x) | 30.9 KB | None (served 30.9 KB PNG + `@2x`) | **4 WebP, 19.8 KB (128px, m6/aq90)** | RealESRGAN 4x from 76px `@2x` -> 128px single WebP (-35.9% vs PNG) |
| `assets/star.png` | 1 PNG (40px) | 1.7 KB | None (served 1.7 KB PNG) | **1 WebP, 2.6 KB (64px, m6/aq90)** | RealESRGAN 4x + 12-iter bleed -> 64px |
| `assets/meals/` | 83 PNG (256px) | 2,416.6 KB | 83 WebP, 350.8 KB (128px, m4) | **83 WebP, 420.3 KB (160px, m6/aq90)** | Clean Lanczos 256px -> 160px (-82.6% vs PNG) |
| `assets/items/` | 35 PNG (256px) | 511.4 KB | 35 WebP, 107.4 KB (128px, m4) | **35 WebP, 123.0 KB (160px, m6/aq90)** | Clean Lanczos 256px -> 160px (-76.0% vs PNG) |
| `assets/islands/hd/` | 7 JPG (2560w) | 909.2 KB | 7 WebP (308.7 KB) + **7 JPG staged** | **7 WebP, 298.3 KB (1280w, m6)** | Clean Lanczos 1280w m6; literal `.jpg` refs eliminated (-67.2%) |
| `assets/islands/original/` | 7 JPG (640w) | 212.2 KB | 7 WebP, 38.4 KB (256px, m4) | **7 WebP, 36.6 KB (256px, m6)** | Clean Lanczos 256px m6 (-82.7% vs JPG); used for Lab pills |
| `assets/islands/hd-snorlax/` | 7 JPG (1860px) | 1,440.8 KB | **7 JPG staged (1,440.8 KB)** | **Excluded from `_site/` (0 B)** | Unused directory excluded by `stage_pages_dist.js` |
| `assets/flags/` | 3 PNG (64px) | 1.6 KB | External `flagsapi.com` | **3 WebP, 2.2 KB (64px, m6/aq90)** | Localized from `flagsapi.com` with online fallback |
| `assets/guide/` | 1 PNG (472x1024) | 240.8 KB | 1 WebP, 25.0 KB (m4) | **1 WebP, 24.3 KB (m6)** | Optimized WebP m6 (-89.9% vs PNG) |
| `assets/icons/` | 4 PNG + 1 SVG | 240.0 KB | 4 PNG (236.2 KB) + 1 SVG (3.8 KB) | **4 PNG (32.3 KB) + 1 SVG (3.8 KB)** | FASTOCTREE 256-color PNG optimization (-86.3%) |
| `assets/fonts/` | 1 WOFF2 (new) | 47.1 KB | External Google Fonts CSS + WOFF2 | **1 WOFF2, 47.1 KB (`inter-latin-var`)** | Variable font 400-700 Latin with `font-display: swap` |

Total WebP corpus across all 12 converted categories: **435 WebP files = 2,745.9 KB** vs **9,570.9 KB** source PNG/JPG (**-71.3%**, saving **6,824.9 KB**).

---

## 3. Active Production Bugs Fixed

1. **Bug #1 — Stale Image Cache Wipe Loop (`js/modules/pokedex/pokedex_base.js`)**:
   - Removed the boot-time `caches.keys()` loop that compared against hardcoded `'pksleep-img-cache-v20261117_02'` and deleted the active `pksleep-img-cache-v20261227_01` bucket on every reload. Cache lifecycle cleanup is now exclusively handled by `sw.js` `activate` via `VALID_CACHES`.
2. **Bug #2 — Broken Fallback Chain & Dead `placeholder.svg` (`pokedex_base.js`, `box_modal_form.js`, `lab_editor.js`, and 15+ view modules)**:
   - Rebuilt `handleAssetImageError(img, ev)` as a deterministic 3-stage state machine: `external -> local .webp` or `local .webp -> online fallback -> DEFAULT_SVG_ICON` (retaining `dataset.retrySrc` for `recoverFailedAssets` when connectivity returns).
   - Added microtask capture-phase deduplication (`__pkCaptureHandledSrc`) so legacy inline `onerror="handlePokemonIconError(this)"` hooks cannot double-advance the fallback state on the same error event.
   - Removed all conflicting inline `onerror="this.style.display='none'"`, `onerror="this.style.opacity='0.3'"`, and duplicate `if(!this.dataset.fb...)` blocks across Pokédex, Box, Recipes, Lab, Wiki, and Settings so recovered images are never hidden or dimmed.
   - Eliminated dead `'assets/placeholder.svg'` references in `box_modal_form.js` and `lab_editor.js`.
3. **Bug #3 — 909 KB HD JPEGs on Lab Island Selector Pills (`lab_state.js`, `lab_team_ui.js`)**:
   - Added `thumb: 'assets/islands/original/{full}-location.webp'` to all 7 entries of `LAB_ISLANDS` and migrated `image` to `assets/islands/hd/{id}.webp`.
   - Updated `.lab-island-circle-btn` pills to use `isl.thumb || isl.image` (~36.6 KB total instead of 909.2 KB, **-96.0%**).
   - Eliminated all literal `assets/islands/hd/*.jpg` references across `wiki_camps_config.js`, `wiki_camps_islands_std.js`, `lab_state.js`, and `lab_team_ui.js`.

---

## 4. Unified Local-First & Bidirectional Online Fallback Matrix

| Local WebP Asset | Local-First Resolver (`resolveLocalAssetUrl`) | Online Fallback (`resolveOnlineFallbackUrl`) | Final Fallback |
| :--- | :--- | :--- | :--- |
| `assets/pokemon/icon/{fn}.webp` | Desktop `/` and Mobile `/app/` (`../`) | `https://www.serebii.net/pokemonsleep/pokemon/icon/{fn}.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/berries/{fn}.webp` | Desktop & `/app/` | `https://www.serebii.net/pokemonsleep/berries/{fn}.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/ingredients/{fn}.webp` | Desktop & `/app/` | `https://www.serebii.net/pokemonsleep/ingredients/{fn}.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/meals/{fn}.webp` | Strips apostrophes (`'` -> `''`) | `https://www.serebii.net/pokemonsleep/meals/{fn}.png` (restores `jigglypuff'sfruityflan`, `neroli'srestorativetea`) | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/items/{fn}.webp` | Strips apostrophes | `https://www.serebii.net/pokemonsleep/items/{fn}.png` (`sunstone` -> `/itemdex/sprites/sunstone.png`, `kingsrock` -> `king'srock.png`) | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/islands/hd/{id}.webp` | Desktop & `/app/` | Explicit 7-island map -> `https://www.serebii.net/pokemonsleep/locations/{full}.jpg` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/islands/original/{full}-location.webp` | Desktop & `/app/` | `https://www.serebii.net/pokemonsleep/locations/{full}.jpg` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/star.webp` | Desktop & `/app/` | `https://www.serebii.net/pokemonsleep/star.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/flags/{XX}.webp` | Maps `flagsapi.com/{XX}/flat/64.png` | `https://flagsapi.com/{XX}/flat/64.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/ribbons/{fn}.webp` | Desktop & `/app/` | `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/assets/ribbons/{fn}.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/specialty/{fn}.webp` | Normalizes `@2x.png` -> `.webp` | `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/assets/specialty/{fn}.png` | `DEFAULT_SVG_ICON` + `retrySrc` |
| `assets/guide/{fn}.webp` | Desktop & `/app/` | `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/assets/guide/{fn}.png` | `DEFAULT_SVG_ICON` + `retrySrc` |

---

## 5. Perceived Loading, Caching & Automation Improvements

- **Earlier Service Worker Registration (`js/core/domUtils.js`)**: Registers `sw.js` immediately if `document.readyState !== 'loading'` or on `DOMContentLoaded`, rather than blocking on `window.load`.
- **Supabase SDK Persistent Caching (`cloudSync_data.js`, `sw.js`)**: Loads explicit `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.min.js` (identical SHA-384 SRI) and matches `/npm/@supabase/supabase-js` in `sw.js` `isStaticHeavyAsset()` so `CDN_CACHE_NAME` caches it cleanly across deploys.
- **Above-the-Fold Priority**: Marks the first 10 visible Pokédex / Recipes / Box cards & rows with `loading="eager"` and hero island scenes (`.island-scene-photo`, `.lab-island-scene-photo`) with `fetchpriority="high"`.
- **Idle UI Icon Warmup (`js/modules/pokedex/pokedex_nav.js`)**: Schedules `requestIdleCallback` background warming (gated on `!navigator.connection?.saveData` and `navigator.onLine !== false`) in batches of 6 for the 50 shared UI icons (`berries`, `ingredients`, `ribbons`, `specialty`, `flags`, `star`) so filter bars and tab switches paint immediately.
- **CLS & Decode Hygiene**: Added explicit `width`/`height` to the 4 `standard_screenshot_guide.webp` images (`472x1024`) in `i18n_shell_hydrate.js` and `box-screenshot-img` (`360x640`) in `box_modal_conflict.js`, and added missing `decoding="async"` in `wiki_skill_ladder_data.js`.
- **Auto-Stamping & CI Pipeline**:
  - `scripts/stamp_version.js` hashes all 435 `assets/**/*.webp` files (`webpHash` + `imgCacheVersion` in `scripts/.build_stamp.json`) and automatically bumps `IMG_CACHE_NAME` in `sw.js` (`pksleep-img-cache-v20261227_02`) strictly when WebP contents change.
  - `scripts/sync_local_assets.js` now scans `data/items.json`, `data/special_icons.json`, `js/modules/recipes.js`, `js/modules/news.js`, and `js/core/gameConfig.js` in addition to existing targets.
  - `.github/workflows/sync.yml` installs `Pillow`, runs `node scripts/sync_local_assets.js` and `python scripts/convert_assets_webp.py --ai-mode off` before `npm run build`, and stages `assets/` on auto-sync commits.
  - `scripts/stage_pages_dist.js` excludes `assets/islands/hd-snorlax/`, unused legacy `css/styles.min.css` and `js/core/i18n.min.js`, and superseded PNG/JPGs while staging `assets/fonts/inter-latin-var.woff2` and all `.webp` assets.

## 5. Review Hardening & Live Browser Verification

- **Fallback & Coverage Fixes**:
  - Prioritized canonical `_resolveOnlineFallbackForAsset(cleanCurrent)` ahead of raw `data-orig` in `_pickOnlineFallbackCandidate` (`pokedex_base.js`), ensuring `sunstone.webp` with stale `data-orig="https://www.serebii.net/pokemonsleep/items/sunstone.png"` falls back to `https://www.serebii.net/itemdex/sprites/sunstone.png` (also added to `URL_FALLBACKS` in `scripts/sync_local_assets.js`).
  - Added `pkTriedOnline` tracking and `load`-event state cleanup in `handleAssetImageError`, fixed `mapExternalToLocalAsset` ordering so local `assets/*.png` inputs upgrade to `.webp`, and reset fallback dataset keys on reused DOM `<img>` nodes (`box_modal_form.js`, `wiki_item_modal.js`, `wiki_camps_island.js`) while removing the conflicting `avatarImg.onerror` override in `box_modal_form.js`.
  - Migrated 10 remaining source views (`pokedex_calc.js`, `pokedex_skills.js`, `lab_compare.js`, `lab_growth.js`, `lab_team_picker.js`, `wiki_calculators.js`, `wiki_render_ladder_tail.js`, `wiki_render_skills.js`, `wiki_skill_ladder.js`, `wiki_skill_ladder_render.js`) to `resolveLocalAssetUrl()`, converted `.lab-island-circle-btn` pills (`lab_team_ui.js`) to `<img>` + `background-color` for unified online fallback, and added `width="36" height="36" decoding="async"` to `#modal-poke-selected-avatar` in `index.html` and `app/index.html`.
- **Live Chromium Verification (Staged `_site/` on `/pokemon-sleep-app/` subpath via `ego-browser`)**:
  - Desktop `/pokemon-sleep-app/` & Mobile `/pokemon-sleep-app/app/index.html`: Self-hosted `Inter` (`400 700`) loaded from `inter-latin-var.woff2`; **0** external requests (`serebii.net`, `flagsapi.com`, `fonts.googleapis.com`, `fonts.gstatic.com`) across boot and all tabs (Pokédex, Recipes, Wiki Islands/Items/Skills, Box/Lab, Settings); **0** broken images across 1,592+ rendered `<img>` nodes.
  - Service Worker persistence: `pksleep-img-cache-v20261227_02` retained 144 cached WebP entries across page reload (confirming Bug #1 removal).
  - Live DOM capture-phase error dispatch: all 7 categories (`sunstone` with stale `data-orig`, `kingsrock`, `jigglypuffsfruityflan`, `oldgold`, `TW`, `ribbon_lv4`, `specialty/berry`) transitioned cleanly to expected online URLs, then to `DEFAULT_SVG_ICON` while preserving `dataset.retrySrc`.
