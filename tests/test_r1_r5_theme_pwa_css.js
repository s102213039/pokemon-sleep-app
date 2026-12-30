/**
 * Standalone Unit & Structural Verification Suite for R1, R2, R3, R4, R5
 * Runs in Node VM without requiring browser launch (fast tier integration).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT_DIR = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function check(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    failed++;
  }
}

console.log('======================================================');
console.log('  R1-R5 Theme Boot, Standalone PWA & CSS Sync Suite');
console.log('======================================================');

const { CSS_MODULES } = require(path.join(ROOT_DIR, 'scripts', 'build_css.js'));
const readMod = (rel) => fs.readFileSync(path.join(ROOT_DIR, 'css', rel), 'utf8');
const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
const appHtml = fs.readFileSync(path.join(ROOT_DIR, 'app', 'index.html'), 'utf8');
const stylesCss = fs.readFileSync(path.join(ROOT_DIR, 'css', 'styles.css'), 'utf8');
const tokensCss = readMod('tokens.css');
const tokensInvCss = readMod('tokens_inverted.css');
const h5PokedexViewportCss = readMod('mobile/h5_pokedex_viewport.css');
const wikiLadderCss = readMod('views/wiki/wiki_ladder.css');
const wikiLadderOverridesCss = readMod('views/wiki/wiki_ladder_overrides.css');
const wikiLadderNodesCss = readMod('views/wiki/wiki_ladder_nodes.css');
const wikiLadderSidebarCss = readMod('views/wiki/wiki_ladder_sidebar.css');
const wikiLadderPassingCss = readMod('views/wiki/wiki_ladder_passing.css');
const wikiLadderMealsH5Css = readMod('mobile/wiki_ladder_meals_h5.css');
const wikiValuesGridCss = readMod('views/wiki/wiki_values_grid.css');
const wikiValuesCampsH5Css = readMod('mobile/wiki_values_camps_h5.css');
const wikiStrategiesCss = readMod('views/wiki/wiki_strategies.css');
const wikiTablesCss = readMod('views/wiki/wiki_tables.css');
const wikiCampsSpawnsCss = readMod('views/wiki/wiki_camps_spawns.css');
const dockNavCss = readMod('mobile/dock_nav.css');
const wikiSkillLadderCss = readMod('views/wiki/wiki_skill_ladder.css');
const ingRankModalCss = readMod('components/modals/ing_rank_modal.css');
const settingsModalCss = readMod('components/modals/settings_modal.css');
const settingsH5Css = readMod('components/modals/settings_h5.css');
const wikiItemsCss = readMod('views/wiki/wiki_items.css');
const wikiItemModalCss = readMod('components/modals/wiki_item_modal.css');
const itemCategoriesCss = readMod('components/item_categories.css');
const pokedexModalFormulasCss = readMod('components/modals/pokedex_modal_formulas.css');
const mobileItemsCss = readMod('mobile/items.css');
const boxEditCss = readMod('mobile/box_edit.css');
const boxSheetControlsCss = readMod('mobile/box_sheet_controls.css');
const boxFabThemesCss = readMod('mobile/box_fab_themes.css');
const modalOverridesCss = readMod('mobile/modal_overrides.css');
const pokedexFiltersCss = readMod('views/pokedex_filters.css');
const boxBatchOcrCss = readMod('views/box/box_batch_ocr.css');
const boxCloudAuthCss = readMod('views/box/box_cloud_auth.css');
const recipesPantryCss = readMod('views/recipes_pantry.css');
const wikiLadderModalJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_ladder_modal.js'), 'utf8');
const wikiRenderLadderJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_render_ladder.js'), 'utf8');
const pokedexOverlayJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'pokedex', 'pokedex_overlay.js'), 'utf8');
const pokedexFiltersJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'pokedex', 'pokedex_filters.js'), 'utf8');
const pokedexNavJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'pokedex', 'pokedex_nav.js'), 'utf8');

function extractHeadBootScript(html) {
  const m = html.match(/<!-- 同步主題初始化與 Standalone 狀態欄融合引擎 -->\s*<script>([\s\S]*?)<\/script>/);
  return m ? m[1] : null;
}

check('R1-1: Both index.html and app/index.html execute synchronous theme boot script BEFORE core CSS bundle', () => {
  for (const [label, html, cands] of [
    ['index.html', indexHtml, ['css/core-desktop.min.css', 'css/styles.min.css']],
    ['app/index.html', appHtml, ['../css/core-mobile.min.css', '../css/styles.min.css']]
  ]) {
    const bootIdx = html.indexOf('同步主題初始化與 Standalone 狀態欄融合引擎');
    const matched = cands.find(c => html.includes(c));
    assert(matched && bootIdx > 0 && html.indexOf(matched) > bootIdx, `${label} must run theme boot before ${matched || cands.join('/')}`);
  }
});

check('B4-1: Split CSS bundles cover 100% of CSS_MODULES, keep @layer tokens free of !important, and app/manifest.webmanifest is valid', () => {
  const { buildSplitCss, CSS_SPLIT_BUNDLES } = require(path.join(ROOT_DIR, 'scripts', 'build_css.js'));
  const covered = new Set(Object.values(CSS_SPLIT_BUNDLES).flat());
  assert.strictEqual(CSS_MODULES.filter(m => !covered.has(m)).length, 0, 'CSS_SPLIT_BUNDLES must cover all CSS_MODULES');
  const split = buildSplitCss();
  for (const k of ['core-desktop', 'core-mobile', 'modals-shared', 'tab-recipes', 'tab-wiki', 'tab-box', 'tab-news']) {
    assert(split[k] && split[k].length > 0, `Split CSS ${k} empty`); assertBalancedBraces(split[k], `split:${k}`);
  }
  const tok = split['core-desktop'].match(/@layer tokens \{([\s\S]*?)\n\}/);
  assert(tok && !tok[1].includes('!important'), '@layer tokens must have zero !important');
  // Cross-tab modal & panel-hide guarantees: modal_overrides stays in core; settings/cloud-auth in modals-shared; box_editor/box_subskills in tab-box
  assert(CSS_SPLIT_BUNDLES['core-desktop'].includes('mobile/modal_overrides.css'), 'core-desktop must include mobile/modal_overrides.css');
  for (const mod of ['views/box/box_cloud_auth.css', 'components/modals/settings_modal.css', 'components/modals/settings_h5.css']) {
    assert(CSS_SPLIT_BUNDLES['modals-shared'].includes(mod), `modals-shared must include ${mod}`);
  }
  for (const mod of ['views/box/box_editor.css', 'views/box/box_subskills.css']) {
    assert(CSS_SPLIT_BUNDLES['tab-box'].includes(mod), `tab-box must include ${mod}`);
  }
  for (const sel of ['#pokedex-detail-modal .box-ing-strip', '#pokedex-detail-modal .box-subskill-clear-btn', '#pokedex-detail-modal .subskill-chips-row', '#pokedex-detail-modal .subskill-gold', '#pokedex-detail-modal .subskill-blue', '#pokedex-detail-modal .subskill-white']) {
    assert(split['core-desktop'].includes(sel) && split['core-mobile'].includes(sel), `core-desktop and core-mobile must self-contain ${sel} before tab-box lazy-loads`);
  }
  assert(split['core-desktop'].includes('.pokedex-strategy-mobile-wrap'), 'core-desktop must include .pokedex-strategy-mobile-wrap hide rule');
  assert(split['core-mobile'].includes('.mobile-h5-app #panel-box[style*="display: none"]'), 'core-mobile must include #panel-box[style*="display: none"] hide rule');
  const h5FabDrawer = readMod('mobile/h5_fab_drawer.css');
  assert(h5FabDrawer.includes('.mobile-h5-app #panel-box:not([style*="display: none"]):not([style*="display:none"])'), 'h5_fab_drawer.css must guard #panel-box flex rule');
  // Specialty icon borderless override & on-demand AppraisalLab loader in Pokédex modal
  const dexHeroCss = readMod('components/modals/pokedex_modal_hero.css');
  assert(dexHeroCss.includes('.pokedex-tag-spec.specialty-icon-wrap') && dexHeroCss.includes('background: transparent !important;') && dexHeroCss.includes('border: none !important;'), 'pokedex_modal_hero.css must keep specialty icon borderless');
  // Evolution stone icon frameless & size-matched in core-desktop and core-mobile (dark & light)
  assert(dexHeroCss.includes('#pokedex-detail-modal .pokedex-evo-item-btn') && dexHeroCss.includes(':root[data-surface="light"] #pokedex-detail-modal .pokedex-evo-item-btn') && dexHeroCss.includes('#pokedex-detail-modal .pokedex-evo-item-btn .pokedex-evo-item-icon'), 'pokedex_modal_hero.css must define frameless evolution stone button & size-matched icon');
  assert(split['core-desktop'].includes('.pokedex-evo-item-btn') && split['core-mobile'].includes('.pokedex-evo-item-btn'), 'core-desktop and core-mobile must include frameless .pokedex-evo-item-btn rules before wiki CSS lazy-loads');
  const responsiveModalsCss = readMod('mobile/responsive_modals.css');
  assert(responsiveModalsCss.includes('#pokedex-detail-modal .pokedex-evo-item-btn') && responsiveModalsCss.includes('#pokedex-detail-modal .pokedex-evo-item-btn .pokedex-evo-item-icon'), 'responsive_modals.css must match mobile evolution stone icon size to berry and type icons');
  const dexModalJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'pokedex', 'pokedex_modal.js'), 'utf8');
  assert(dexModalJs.includes("window.ensureTabModules('box')") && dexModalJs.includes('updatePokedexModalAppraisalLive()'), 'pokedex_modal.js must lazy-load AppraisalLab via ensureTabModules and refresh rating live');
  // Dark themes keep pure white --accent-btn-text; Slowpoke Tail tooltip escapes stacking context; H5 picker ingredients borderless
  assert(!/--accent-btn-text:\s*#(0f172a|1c1917)/i.test(tokensCss + '\n' + tokensInvCss), 'All 8 themes must use white --accent-btn-text');
  const tailBoxBlock = (wikiLadderCss.match(/\.ladder-tail-standalone-box\s*\{[^}]*\}/) || [''])[0];
  assert(!tailBoxBlock.includes('isolation: isolate'), '.ladder-tail-standalone-box must not trap tooltip in isolated stacking context');
  assert(wikiLadderCss.includes('.ladder-tail-standalone-container.has-active-tooltip') && wikiLadderCss.includes('z-index: 120 !important;'), 'wiki_ladder.css must elevate active tail container z-index');
  const pickerCssMod = readMod('views/lab/lab_pokemon_picker.css');
  assert(pickerCssMod.includes('.mobile-h5-app .lab-picker-ing-chip') && pickerCssMod.includes('border: none !important;'), 'lab_pokemon_picker.css must remove .lab-picker-ing-chip frame on H5');
  assert(pickerCssMod.includes('grid-auto-rows: max-content;') && !/\.lab-picker-card\s*\{[^}]*overflow:\s*hidden/.test(pickerCssMod), 'lab_pokemon_picker.css must prevent vertical grid squish on .lab-picker-card');
  const labTeamCssMod = readMod('views/lab/lab_team.css');
  assert(labTeamCssMod.includes('repeat(9, minmax(0, 1fr))') && !labTeamCssMod.includes('repeat(6, minmax(0, 1fr))'), 'lab_team.css must keep Greengrass berries in 2 rows (9 columns)');
  const labTeamPickerJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'lab', 'lab_team_picker.js'), 'utf8');
  const pkmPickerSection = labTeamPickerJs.slice(labTeamPickerJs.indexOf('const favBerries = getIslandFavoredBerries('));
  assert(pkmPickerSection.includes('lab-picker-spec-icon-btn') && pkmPickerSection.includes('data-action="fav-berries"') && pkmPickerSection.includes('lab-picker-fav-berries-svg') && !pkmPickerSection.includes('lab-picker-fav-berries-img') && !pkmPickerSection.includes('data-filter="fav"') && !pkmPickerSection.includes('lab-picker-filter-label') && !pkmPickerSection.includes('data-filter="all"') && !pkmPickerSection.includes('data-berry="all"') && !pkmPickerSection.includes('data-ing="all"'), 'lab_team_picker.js must use icon specialty buttons, vector heart favored berries button, and omit labels/all-buttons in team picker');
  assert(labTeamPickerJs.includes('let selectedSpecialty = ') && labTeamPickerJs.includes('animateOverlayClose(modal'), 'lab_team_picker.js must use single-select specialty toggle and animateOverlayClose');
  assert(pickerCssMod.includes('repeat(10, minmax(0, 1fr))') && pickerCssMod.includes('height: 84dvh;') && pickerCssMod.includes('#lab-picker-berry-scroll .lab-picker-fav-berries-btn'), 'lab_pokemon_picker.css must use 10-per-row flat borderless icon grids and fixed 84dvh sheet height');
  assert(pickerCssMod.includes('.lab-picker-berry-filter-group') && pickerCssMod.includes('.lab-picker-ing-filter-group') && pickerCssMod.includes('border-left: 3px solid #22c55e;') && pickerCssMod.includes('border-left: 3px solid #f59e0b;'), 'lab_pokemon_picker.css must visually separate berry and ingredient filter groups');
  assert(pickerCssMod.includes('.lab-picker-list:not(.lab-recipe-picker-list)') && pickerCssMod.includes('gap: 0;') && pickerCssMod.includes('height: 76px;') && pickerCssMod.includes('border-radius: 0;'), 'lab_pokemon_picker.css must render flush edge-to-edge 3-column grid on H5');
  // Borderless tactile swap icon buttons across Lab views
  const labTeamUiJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'lab', 'lab_team_ui.js'), 'utf8');
  const labGrowthJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'lab', 'lab_growth.js'), 'utf8');
  const labTeamNavCss = readMod('views/lab/lab_team_nav.css');
  const labGrowthCss = readMod('views/lab/lab_growth.css');
  const labRadarCss = readMod('views/lab/lab_appraisal_radar.css');
  assert(labTeamUiJs.includes('lab-slot-replace-top-btn lab-icon-action-btn') && labTeamUiJs.includes('lab-supply-board-header--clickable') && labTeamUiJs.includes('lab-supply-change-badge') && labGrowthJs.includes('lab-growth-change-btn lab-icon-action-btn'), 'Lab replace buttons must use borderless lab-icon-action-btn swap icons and clickable recipe supply header badge');
  assert(labTeamNavCss.includes('.lab-icon-action-btn') && labTeamNavCss.includes('border: none !important;') && labGrowthCss.includes('.lab-growth-change-btn') && labGrowthCss.includes('border: none !important;') && labRadarCss.includes('.lab-supply-change-btn') && labRadarCss.includes('border: none !important;'), 'Lab replace icon CSS must stay borderless across themes');
  // Full-app modal/bottom-sheet GPU animations and reduced-motion safeguard
  const modalOverridesCss = readMod('mobile/modal_overrides.css');
  assert(modalOverridesCss.includes('.lab-picker-modal') && modalOverridesCss.includes('.overlay-closing.lab-picker-modal') && modalOverridesCss.includes('.overlay-closing.cloud-auth-backdrop') && modalOverridesCss.includes('prefers-reduced-motion: reduce'), 'modal_overrides.css must define open/close animations for lab picker/cloud auth and prefers-reduced-motion safeguard');
  // Specialty icon borderless guard across all 8 themes & H5
  const labAppraisalCardsCss = readMod('views/lab/lab_appraisal_cards.css');
  const boxListCss = readMod('mobile/box_list.css');
  const boxCardsCss = readMod('views/box/box_cards.css');
  const baseCssMod = readMod('base.css');
  assert(labAppraisalCardsCss.includes('.box-spec-tag.spec-berry:not(.specialty-icon-wrap)') && labAppraisalCardsCss.includes('.appraisal-spec-tag.spec-skill:not(.specialty-icon-wrap)'), 'lab_appraisal_cards.css must exclude .specialty-icon-wrap from spec tag borders');
  assert(boxListCss.includes('.mobile-h5-app .box-spec-tag:not(.specialty-icon-wrap)'), 'box_list.css must exclude .specialty-icon-wrap from H5 spec tag padding/radius');
  assert(boxCardsCss.includes('.box-spec-tag:not(.specialty-icon-wrap)') && baseCssMod.includes(':root[data-surface="light"] .box-spec-tag.specialty-icon-wrap'), 'box_cards.css must exclude .specialty-icon-wrap and base.css must own data-surface light selector');
  assert(!pkmPickerSection.includes('box-btn box-btn-secondary lab-picker-chip-btn lab-picker-spec-icon-btn'), 'lab_team_picker.js specialty icon buttons must not carry box-btn-secondary');
  // Web slot swap aligned with ingredient row, fixed desktop picker height, borderless enlarged ings, no supply status pill, and Lab typography upgrade
  assert(labTeamNavCss.includes('grid-column: 2;') && labTeamNavCss.includes('grid-row: 2;'), 'lab_team_nav.css must place desktop swap button at far right of ingredient row');
  assert(pickerCssMod.includes('height: min(760px, 84vh);') && pickerCssMod.includes('width: 25px;') && pickerCssMod.includes('width: 21px;'), 'lab_pokemon_picker.css must fix desktop picker height and enlarge borderless ingredient icons');
  assert(!labTeamUiJs.includes('lab-supply-overall-badge') && !labTeamUiJs.includes('overallStatusBadge'), 'lab_team_ui.js must omit redundant overall fulfillment status pill next to target recipe swap button');
  const labSupplyCss = readMod('views/lab/lab_team_supply.css');
  const labCompareCss = readMod('views/lab/lab_compare.css');
  assert(labSupplyCss.includes('body:not(.mobile-h5-app) .lab-slot-name { font-size: 14.5px; }') && labSupplyCss.includes('.mobile-h5-app .lab-slot-name { font-size: 13.5px; }'), 'lab_team_supply.css must separate Web and H5 typography scales');
  assert(labCompareCss.includes('font-size: 14px;') && labGrowthCss.includes('font-size: 17px;'), 'lab_compare.css and lab_growth.css must upgrade readable font sizes');
  // Web-only 2-column Recipe Picker & side-by-side Berry/Ingredient filter bands (strictly isolated from H5)
  const labRecipePickerCss = readMod('views/lab/lab_recipe_picker.css');
  assert(labRecipePickerCss.includes('@media (min-width: 769px)') && labRecipePickerCss.includes('body:not(.mobile-h5-app) .lab-recipe-picker-list') && labRecipePickerCss.includes('grid-template-columns: repeat(2, minmax(0, 1fr)) !important;'), 'lab_recipe_picker.css must scope 2-column recipe grid strictly to Web');
  assert(pkmPickerSection.includes('lab-picker-secondary-filters-pkm') && pickerCssMod.includes('@media (min-width: 769px)') && pickerCssMod.includes('body:not(.mobile-h5-app) .lab-picker-secondary-filters.lab-picker-secondary-filters-pkm'), 'Berry/ingredient side-by-side 2-column bands must be strictly scoped to Web');
  // OCR worker reuse, IndexedDB model caching, timeouts, progress UI, coral mini-card anchor, auto-stretch subskills & per-region recognition
  const ocrCanvasJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_ocr_canvas.js'), 'utf8');
  const ocrParseJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_ocr_parse.js'), 'utf8');
  const boxConflictJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_modal_conflict.js'), 'utf8');
  assert(ocrCanvasJs.includes('miniCardTop') && ocrCanvasJs.includes("mode === 'red_stretch'") && ocrCanvasJs.includes('scaleForTargetH') && ocrCanvasJs.includes("mode === 'auto_stretch'") && ocrCanvasJs.includes("mode === 'nature_pill'") && ocrCanvasJs.includes("name: 'NATURE_DESC'") && ocrCanvasJs.includes('if (partsOnly)'), 'box_ocr_canvas.js must anchor coral mini-card, red-stretch Lv+Name row, normalize crop scale, auto-stretch subskills, clean nature pill borders, and support partsOnly per-region canvases');
  assert(ocrCanvasJs.includes('extractIngredientSlotFeatures') && ocrCanvasJs.includes('ingSlotsGeom') && ocrCanvasJs.includes('_ING_TEMPLATES_B64') && ocrCanvasJs.includes('hasLockBadge') && ocrCanvasJs.includes('occludedRows') && ocrCanvasJs.includes('grid10'), 'box_ocr_canvas.js must dynamically locate circular cream ingredient badges, embed 20 canonical ingredient templates, and extract lock/occlusion/10x10 grid features');
  assert(ocrParseJs.includes('getOrCreateOcrWorker') && ocrParseJs.includes("cacheMethod: 'write'") && ocrParseJs.includes('_withOcrTimeout') && ocrParseJs.includes('OCR_IDLE_RELEASE_MS') && ocrParseJs.includes('4.0.0_best_int') && ocrParseJs.includes('partsOnly: true') && ocrParseJs.includes("part.name === 'NATURE_DESC'") && ocrParseJs.includes('!hasStructuredSections') && !ocrParseJs.includes("createWorker('chi_tra+eng'"), 'box_ocr_parse.js must use compact fast chi_tra model, per-region partsOnly OCR, block [MAINSKILL] level leakage, reuse worker, cache model, timeout, and idle-release RAM');
  assert(ocrParseJs.includes('_classifyIngredientSlots') && ocrParseJs.includes('_scoreSlotVsTemplate') && ocrParseJs.includes('_compareSlotPair') && ocrParseJs.includes('_parseOptionalIngQty'), 'box_ocr_parse.js must classify ingredient slots via canonical multi-feature template matching, cross-slot consistency, lock awareness, and optional quantity tie-breaker');
  assert(ocrCanvasJs.split('\n').length < 1000 && ocrParseJs.split('\n').length < 1000, 'box_ocr_canvas.js and box_ocr_parse.js must each stay under 1000 lines');
  const boxBatchReviewJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_batch_review.js'), 'utf8');
  const boxBatchSummaryJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_batch_summary.js'), 'utf8');
  assert(boxBatchReviewJs.includes('single-ocr-bar-fill') && boxBatchReviewJs.includes('reader.onerror') && boxBatchReviewJs.includes('startBatchReviewQueue') && boxBatchReviewJs.includes('_buildVirtualBoxSnapshot') && boxBatchReviewJs.includes('isExactPokemonMatch'), 'box_batch_review.js must show single-image progress, handle FileReader errors, auto-pass exact matches, and stage items locally via virtual snapshot before final commit');
  assert(boxBatchSummaryJs.includes('box-batch-summary-modal') && boxBatchSummaryJs.includes('commitBatchSession') && boxBatchSummaryJs.includes('discardBatchSession') && boxBatchSummaryJs.includes('editBatchSummaryItem'), 'box_batch_summary.js must render staged upload summary list with per-row edit and explicit final DB commit/discard');
  assert(boxConflictJs.includes('conflict-visual-card') && boxConflictJs.includes('conflict-ing-icon') && boxConflictJs.includes('conflict-subskill-pill') && boxConflictJs.includes('conflict-nature-capsule') && boxConflictJs.includes('diffItems.map(') && !boxConflictJs.includes("tag-same'>${noDiffTag}") && boxConflictJs.includes('_isSubskillSeedCompatible'), 'box_modal_conflict.js must render Image-2 style visual preview highlighting only changed fields, ingredient icons, colored subskills, nature capsule, and seed/evo-aware similarity matching');
  const cloudSyncDataJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'cloudSync', 'cloudSync_data.js'), 'utf8');
  assert(cloudSyncDataJs.includes('STORAGE_KEY_BOX_DIRTY') && cloudSyncDataJs.includes('isReturningSession && !isLocalDirty') && cloudSyncDataJs.includes('hadPersistedSessionAtBoot'), 'cloudSync_data.js must respect cloud authority on returning sessions without offline edits so stale caches never resurrect deleted Pokemon');
  assert(modalOverridesCss.includes('.conflict-visual-card') && modalOverridesCss.includes('.conflict-subskills-grid') && modalOverridesCss.includes('.box-batch-review-bar') && modalOverridesCss.includes(':root[data-surface="light"] .conflict-nature-capsule'), 'modal_overrides.css must style visual conflict preview and batch review bar across dark and light surfaces');
  const m = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'app', 'manifest.webmanifest'), 'utf8'));
  assert(m.start_url === './index.html' && m.scope === './' && Array.isArray(m.icons) && m.icons.length > 0, 'app/manifest.webmanifest invalid');
  for (const ic of m.icons) assert(fs.existsSync(path.resolve(ROOT_DIR, 'app', ic.src)), `icon missing: ${ic.src}`);
});

check('R1-2: Synchronous head boot script applies all 8 theme/inverted combinations & colorScheme synchronously', () => {
  const cases = [
    { theme: 'midnight', inv: 'false', expTheme: 'midnight', expInv: null, expScheme: 'dark', expHeader: '#0a0f1d' },
    { theme: 'onyx', inv: 'false', expTheme: 'onyx', expInv: null, expScheme: 'dark', expHeader: '#0a0a0a' },
    { theme: 'dawn', inv: 'false', expTheme: 'dawn', expInv: null, expScheme: 'light', expHeader: '#f8fafc' },
    { theme: 'emerald', inv: 'false', expTheme: 'emerald', expInv: null, expScheme: 'light', expHeader: '#f1f5f9' },
    { theme: 'midnight', inv: 'true', expTheme: 'midnight', expInv: 'true', expScheme: 'light', expHeader: '#f0f9ff' },
    { theme: 'onyx', inv: 'true', expTheme: 'onyx', expInv: 'true', expScheme: 'light', expHeader: '#fafafa' },
    { theme: 'dawn', inv: 'true', expTheme: 'dawn', expInv: 'true', expScheme: 'dark', expHeader: '#1c1917' },
    { theme: 'emerald', inv: 'true', expTheme: 'emerald', expInv: 'true', expScheme: 'dark', expHeader: '#0f172a' },
    { theme: 'invalid_theme', inv: 'false', expTheme: 'midnight', expInv: null, expScheme: 'dark', expHeader: '#0a0f1d' }
  ];

  for (const html of [indexHtml, appHtml]) {
    const script = extractHeadBootScript(html);
    assert(script, 'Extracted head boot script must not be null');
    for (const c of cases) {
      const attrs = {};
      const classes = new Set();
      const themeMeta = { content: '#0a0f1d', setAttribute(k, v) { if (k === 'content') this.content = v; } };
      const appleMeta = { content: 'black-translucent', setAttribute(k, v) { if (k === 'content') this.content = v; } };
      const sb = {
        localStorage: {
          getItem: (k) => (k === 'user_theme' ? c.theme : (k === 'user_theme_inverted' ? c.inv : null))
        },
        document: {
          documentElement: {
            style: {},
            setAttribute: (k, v) => { attrs[k] = v; },
            removeAttribute: (k) => { delete attrs[k]; },
            classList: { add: (cls) => classes.add(cls), remove: (cls) => classes.delete(cls) }
          },
          querySelector: (sel) => sel.includes('theme-color') ? themeMeta : (sel.includes('apple-mobile-web-app-status-bar-style') ? appleMeta : null)
        },
        window: {
          matchMedia: () => ({ matches: false }),
          navigator: { standalone: false }
        }
      };
      vm.createContext(sb);
      vm.runInContext(script, sb);

      assert.strictEqual(attrs['data-theme'], c.expTheme);
      assert.strictEqual(attrs['data-theme-inverted'] || null, c.expInv);
      assert.strictEqual(attrs['data-surface'], c.expScheme, 'head boot script must set data-surface matching colorScheme');
      assert.strictEqual(sb.document.documentElement.style.colorScheme, c.expScheme);
      assert.strictEqual(classes.has('pwa-standalone'), false, 'Regular browser must not get pwa-standalone');
      assert.strictEqual(themeMeta.content, '#0a0f1d', 'Regular browser must not mutate theme-color');
      assert.strictEqual(appleMeta.content, 'black-translucent', 'Regular browser must not mutate apple status bar style');
    }
  }
});

check('R5-1: Standalone mode adds html.pwa-standalone and updates theme-color & apple status bar style across all 8 variants', () => {
  const script = extractHeadBootScript(appHtml);
  const cases = [
    { theme: 'dawn', inv: 'false', expHeader: '#f8fafc', expApple: 'default' },
    { theme: 'emerald', inv: 'false', expHeader: '#f1f5f9', expApple: 'default' },
    { theme: 'midnight', inv: 'true', expHeader: '#f0f9ff', expApple: 'default' },
    { theme: 'onyx', inv: 'true', expHeader: '#fafafa', expApple: 'default' },
    { theme: 'midnight', inv: 'false', expHeader: '#0a0f1d', expApple: 'black-translucent' },
    { theme: 'onyx', inv: 'false', expHeader: '#0a0a0a', expApple: 'black-translucent' },
    { theme: 'dawn', inv: 'true', expHeader: '#1c1917', expApple: 'black-translucent' },
    { theme: 'emerald', inv: 'true', expHeader: '#0f172a', expApple: 'black-translucent' }
  ];

  for (const standaloneVia of ['matchMedia', 'iosNavigator']) {
    for (const c of cases) {
      const attrs = {};
      const classes = new Set();
      const themeMeta = { content: '#0a0f1d', setAttribute(k, v) { if (k === 'content') this.content = v; } };
      const appleMeta = { content: 'black-translucent', setAttribute(k, v) { if (k === 'content') this.content = v; } };
      const sb = {
        localStorage: {
          getItem: (k) => (k === 'user_theme' ? c.theme : (k === 'user_theme_inverted' ? c.inv : null))
        },
        document: {
          documentElement: {
            style: {},
            setAttribute: (k, v) => { attrs[k] = v; },
            removeAttribute: (k) => { delete attrs[k]; },
            classList: { add: (cls) => classes.add(cls), remove: (cls) => classes.delete(cls) }
          },
          querySelector: (sel) => sel.includes('theme-color') ? themeMeta : (sel.includes('apple-mobile-web-app-status-bar-style') ? appleMeta : null)
        },
        window: {
          matchMedia: () => ({ matches: standaloneVia === 'matchMedia' }),
          navigator: { standalone: standaloneVia === 'iosNavigator' }
        }
      };
      vm.createContext(sb);
      vm.runInContext(script, sb);

      assert.strictEqual(classes.has('pwa-standalone'), true, `Standalone via ${standaloneVia} must add pwa-standalone`);
      assert.strictEqual(themeMeta.content, c.expHeader);
      assert.strictEqual(appleMeta.content, c.expApple);
    }
  }
});

check('R1+R5 CSS Sync: color-scheme tokens and html.pwa-standalone rules exist in modular CSS and styles.css', () => {
  for (const [label, css] of [
    ['css/tokens.css + tokens_inverted.css', tokensCss + '\n' + tokensInvCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert((css.match(/color-scheme:\s*dark;/g) || []).length >= 4, `${label} missing 4 dark color-scheme declarations`);
    assert((css.match(/color-scheme:\s*light;/g) || []).length >= 4, `${label} missing 4 light color-scheme declarations`);
  }

  for (const [label, css] of [
    ['css/mobile/h5_pokedex_viewport.css', h5PokedexViewportCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('html.pwa-standalone .mobile-app-header'), `${label} missing standalone header rule`);
    assert(css.includes('html.pwa-standalone .mobile-app-header::before'), `${label} missing standalone safe-area fill`);
  }

  assert(pokedexOverlayJs.includes('syncStandaloneStatusBar') && pokedexOverlayJs.includes('colorScheme') && pokedexOverlayJs.includes("setAttribute('data-surface', meta.scheme)"), 'pokedex_overlay.js syncs standalone status bar, colorScheme, and data-surface');
});

check('R2+R3+R4 CSS Sync: track header z-index, aligned margins, badge-ing-select styles, and H5/Desktop grid separation', () => {
  assert(stylesCss.includes('z-index: 60;') && stylesCss.includes('.ladder-track-header'), 'styles.css sets z-index: 60 on .ladder-track-header');
  assert(!stylesCss.includes('margin: 0 10px;\n}') || !/\.ladder-track-canvas\s*\{[^}]*margin:\s*0 10px;/.test(stylesCss), 'Duplicate 0 10px margin on .ladder-track-canvas removed');
  assert(stylesCss.includes('.node-count-badge.badge-ing-select') && stylesCss.includes('font-style: italic'), 'styles.css styles .badge-ing-select with distinct italic monospace font');

  for (const [label, css] of [
    ['css/views/wiki/wiki_ladder_overrides.css', wikiLadderOverridesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('body:not(.mobile-h5-app) .values-compact-grid.values-ing-grid'), `${label} scopes single-row .values-ing-grid to desktop`);
    assert(!/\n\.mobile-h5-app \.values-compact-grid\.values-ing-grid\s*\{\s*grid-template-columns:\s*none/.test(css), `${label} must not override H5 .values-ing-grid back to single-row`);
    assert(!css.includes('body:not(.mobile-h5-app) #panel-wiki:has(> #ladder-filter-sidebar:not(.collapsed)'),
      `${label} must not push #panel-wiki when #ladder-filter-sidebar opens (overlay drawer parity with Pokédex & Recipes)`);
    assert(!css.includes('body:not(.mobile-h5-app) #panel-wiki:has(> #skill-ladder-filter-sidebar:not(.collapsed)'),
      `${label} must not push #panel-wiki when #skill-ladder-filter-sidebar opens (overlay drawer parity with Pokédex & Recipes)`);
  }

  for (const [label, css] of [
    ['css/mobile/wiki_values_camps_h5.css', wikiValuesCampsH5Css],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('.mobile-h5-app .values-compact-grid.values-ing-grid'), `${label} defines explicit H5 6-column parity rule`);
  }
});

check('R1-3: Throwing localStorage SecurityError fails safely in head boot script and pokedex storage helpers', () => {
  for (const [label, html] of [['index.html', indexHtml], ['app/index.html', appHtml]]) {
    const script = extractHeadBootScript(html);
    assert(script, `${label} missing head boot script`);
    const attrs = {};
    const sb = {
      document: {
        documentElement: {
          style: {},
          setAttribute: (k, v) => { attrs[k] = v; },
          removeAttribute: (k) => { delete attrs[k]; },
          classList: { add: () => {}, remove: () => {} }
        },
        querySelector: () => null
      },
      window: {
        matchMedia: () => ({ matches: false }),
        navigator: { standalone: false }
      }
    };
    Object.defineProperty(sb, 'localStorage', {
      configurable: true,
      get() { throw new Error('SecurityError: Blocked localStorage'); }
    });
    vm.createContext(sb);
    vm.runInContext(script, sb);
    assert.strictEqual(attrs['data-theme'], 'midnight', `${label}: throwing localStorage must fall back to midnight`);
    assert.strictEqual(sb.document.documentElement.style.colorScheme, 'dark', `${label}: throwing localStorage must set dark colorScheme`);
  }

  assert(pokedexOverlayJs.includes('safeStorageGet') && !/\blet\s+(?:ghPat|currentTheme|isThemeInverted)\s*=\s*localStorage\.getItem/.test(pokedexOverlayJs),
    'pokedex_overlay.js must guard boot localStorage reads via safeStorageGet');
  assert(pokedexFiltersJs.includes('_safeReadStorage') && !/:\s*\(typeof localStorage !== 'undefined'\s*\?\s*localStorage\.getItem/.test(pokedexFiltersJs),
    'pokedex_filters.js must guard drawer/resize localStorage reads via _safeReadStorage');
  assert(pokedexNavJs.includes('getStorage()') && !/window\.localStorage\.getItem|window\.localStorage\.setItem/.test(pokedexNavJs),
    'pokedex_nav.js must route localStorage accesses through try/catch-guarded getStorage()');
});

function assertBalancedBraces(cssText, label) {
  let depth = 0;
  let inComment = false;
  let quote = null;
  for (let i = 0; i < cssText.length; i++) {
    const ch = cssText[i];
    const next = cssText[i + 1];
    if (inComment) {
      if (ch === '*' && next === '/') {
        inComment = false;
        i++;
      }
      continue;
    }
    if (quote) {
      if (ch === '\\') {
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '/' && next === '*') {
      inComment = true;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      assert(depth >= 0, `${label} has unexpected closing brace at offset ${i}`);
    }
  }
  assert(!inComment, `${label} has unclosed comment`);
  assert(!quote, `${label} has unclosed string literal`);
  assert.strictEqual(depth, 0, `${label} has unclosed braces (depth=${depth})`);
}

check('R3+8-Theme WCAG AA CSS Sync: inverted theme isolation, light/dark tooltip & badge contrast, and <=800 line modular CSS', () => {
  assert(CSS_MODULES.length >= 75, `scripts/build_css.js must list at least 75 CSS modules (got ${CSS_MODULES.length})`);
  for (const mod of CSS_MODULES) {
    const modPath = path.join(ROOT_DIR, 'css', mod);
    assert(fs.existsSync(modPath), `css/${mod} listed in scripts/build_css.js must exist on disk`);
    const content = fs.readFileSync(modPath, 'utf8');
    const lines = content.split('\n').length;
    assert(lines <= 800, `css/${mod} must stay <= 800 lines (got ${lines})`);
    assertBalancedBraces(content, `css/${mod}`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_values_grid.css', wikiValuesGridCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes(':root[data-surface="light"] .ladder-node-tooltip'), `${label} styles light tooltip via data-surface`);
    assert(css.includes('[data-theme="onyx"]:not([data-theme-inverted="true"]) .ladder-node-tooltip'), `${label} guards onyx tooltip rule`);
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .ladder-node-tooltip'), `${label} styles dawn+inverted tooltip`);
    assert(css.includes('[data-theme="emerald"][data-theme-inverted="true"] .ladder-node-tooltip'), `${label} styles emerald+inverted tooltip`);
    assert(css.includes(':root[data-surface="light"] .tooltip-yield-breakdown'), `${label} styles light breakdown via data-surface`);
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .tooltip-yield-breakdown'), `${label} styles dawn+inverted breakdown`);
    assert(css.includes('[data-theme="emerald"][data-theme-inverted="true"] .tooltip-yield-breakdown'), `${label} styles emerald+inverted breakdown`);
    assert(css.includes(':root[data-surface="light"] .node-count-badge.badge-ing-select'), `${label} styles light badge-ing-select via data-surface`);
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .node-count-badge.badge-ing-select'), `${label} styles dawn+inverted badge-ing-select`);
    assert(css.includes('[data-theme="emerald"][data-theme-inverted="true"] .node-count-badge.badge-ing-select'), `${label} styles emerald+inverted badge-ing-select`);
    assert(css.includes(':root[data-surface="light"] .node-count-badge.badge-ribbon-2000h'), `${label} styles light badge-ribbon-2000h via data-surface`);
    assert(css.includes(':root[data-surface="light"] .tooltip-ribbon-banner'), `${label} styles light tooltip-ribbon-banner via data-surface`);
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .node-count-badge.badge-ribbon-2000h'), `${label} styles dawn+inv badge-ribbon-2000h`);
    assert(css.includes('[data-theme="emerald"][data-theme-inverted="true"] .tooltip-ribbon-banner'), `${label} styles emerald+inv tooltip-ribbon-banner`);
    assert(css.includes(':root[data-surface="light"] .ing-rank-split-line .split-skill'), `${label} styles light split-skill via data-surface`);
    assert(css.includes('color: #92400e;') && css.includes('.value-compact-energy.ing-val'), `${label} updates light .value-compact-energy.ing-val to #92400e`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_skill_ladder.css', wikiSkillLadderCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme] .wiki-skill-coordinate-ladder .ladder-node-tooltip .tooltip-yield-breakdown'), `${label} preserves skill ladder breakdown Single Frame rule`);
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .wiki-skill-coordinate-ladder .ladder-node-tooltip .breakdown-val.text-accent'), `${label} fixes dawn skill ladder .text-accent`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .wiki-skill-coordinate-ladder .ladder-node-tooltip .breakdown-val.text-accent'), `${label} fixes midnight+inv skill ladder .text-accent`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_ladder_nodes.css', wikiLadderNodesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="midnight"]:not([data-theme-inverted="true"]) .dish-badge-full'), `${label} guards midnight .dish-badge-full`);
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .dish-badge-full'), `${label} styles dawn+inv .dish-badge-full`);
    assert(css.includes('[data-theme="emerald"][data-theme-inverted="true"] .dish-badge-assist'), `${label} styles emerald+inv .dish-badge-assist`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_ladder_sidebar.css', wikiLadderSidebarCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .ladder-switch-text.nature-ing-text'), `${label} guards dawn .nature-ing-text`);
  }

  for (const [label, css] of [
    ['css/mobile/wiki_ladder_meals_h5.css', wikiLadderMealsH5Css],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes(':root[data-surface="light"] .ladder-node-tooltip .tooltip-detail .text-success'), `${label} fixes light tooltip .text-success via data-surface`);
    assert(css.includes(':root[data-surface="light"] .ladder-node-tooltip .tooltip-note'), `${label} fixes light .tooltip-note via data-surface`);
    assert(css.includes('var(--ladder-passing-color-light'), `${label} uses --ladder-passing-color-light on light passing badge`);
    assert(css.includes('.mobile-app-header .mobile-brand-title'), `${label} enforces high-contrast .mobile-brand-title`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_ladder_passing.css', wikiLadderPassingCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('var(--ladder-passing-color-dark'), `${label} uses --ladder-passing-color-dark on .ladder-passing-badge`);
    assert(css.includes('.ladder-passing-line-container.passing-edge-right .ladder-passing-badge'), `${label} aligns right-edge passing badge`);
  }

  for (const [label, css] of [
    ['css/tokens_inverted.css', tokensInvCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('--ladder-passing-badge-bg: rgba(28, 25, 23, 0.94);'), `${label} defines dawn+inv --ladder-passing-badge-bg`);
    assert(css.includes('--ladder-passing-badge-bg: rgba(15, 23, 42, 0.94);'), `${label} defines emerald+inv --ladder-passing-badge-bg`);
  }

  for (const [label, css] of [
    ['css/mobile/wiki_values_camps_h5.css', wikiValuesCampsH5Css],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .mobile-h5-app .value-compact-energy.berry-val'), `${label} guards H5 .value-compact-energy`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .mobile-h5-app .value-compact-energy.ing-val'), `${label} styles midnight+inv H5 .ing-val`);
    assert(css.includes('.mobile-h5-app .value-compact-node.value-tail-highlight .value-compact-energy'), `${label} styles H5 tail highlight`);
  }

  for (const [label, css] of [
    ['css/components/modals/ing_rank_modal.css', ingRankModalCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .ing-rank-avatar-box'), `${label} guards .ing-rank-avatar-box`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .ing-rank-yield-num'), `${label} styles light .ing-rank-yield-num`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .ing-rank-ribbon-tag'), `${label} styles light .ing-rank-ribbon-tag`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_ladder_overrides.css', wikiLadderOverridesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes(':root[data-surface="light"] .ladder-node.node-has-ribbon-2000h .node-avatar-img'), `${label} styles light 2000h ribbon avatar ring via data-surface`);
    assert(css.includes(':root[data-surface="light"] .ladder-node.node-top1.node-has-ribbon-2000h .node-avatar-img'), `${label} styles light top1 2000h ribbon avatar ring via data-surface`);
  }

  for (const [label, css] of [
    ['css/components/modals/settings_modal.css', settingsModalCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .settings-section-title') && css.includes('[data-theme="midnight"][data-theme-inverted="true"] .settings-section-title'),
      `${label} darkens .settings-section-title in dawn & midnight+inv`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .theme-card-badge'), `${label} styles midnight+inv .theme-card-badge`);
    assert(css.includes('var(--accent-btn-bg') && css.includes('var(--accent-btn-text'), `${label} uses --accent-btn-bg/--accent-btn-text for settings accent buttons`);
    assert(!/\.settings-modal-close-btn\s*\{[^}]*color:\s*var\(--text-muted\)/.test(css), `${label} must not use low-contrast --text-muted on .settings-modal-close-btn`);
    assert(/\.settings-modal-close-btn\s*\{[^}]*color:\s*var\(--text-secondary\)/.test(css), `${label} uses --text-secondary on .settings-modal-close-btn`);
  }

  for (const [label, css] of [
    ['css/components/modals/settings_h5.css', settingsH5Css],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .app-theme-chip.active'), `${label} styles midnight+inv .app-theme-chip.active`);
    assert(!/\.app-theme-chip\s+\.theme-chip-check\s*\{[^}]*color:\s*var\(--accent-blue/.test(css), `${label} must not hardcode --accent-blue on .theme-chip-check`);
    assert(/\.app-theme-chip\s+\.theme-chip-check\s*\{[^}]*color:\s*inherit;/.test(css), `${label} sets color: inherit on .theme-chip-check`);
    assert(css.includes('var(--accent-btn-bg') && css.includes('var(--accent-btn-text'), `${label} uses --accent-btn-bg/--accent-btn-text for settings accent buttons`);
    assert(!/\.settings-modal-close-btn\s*\{[^}]*color:\s*var\(--text-muted\)/.test(css), `${label} must not use low-contrast --text-muted on .settings-modal-close-btn`);
    assert(/\.settings-modal-close-btn\s*\{[^}]*color:\s*var\(--text-secondary\)/.test(css), `${label} uses --text-secondary on .settings-modal-close-btn`);
  }

  for (const [label, css] of [
    ['css/views/pokedex_filters.css', pokedexFiltersCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .global-skill-tooltip .tooltip-body .text-accent'),
      `${label} overrides .global-skill-tooltip .tooltip-body .text-accent in dawn & midnight+inv`);
    assert(css.includes('[data-theme="emerald"]:not([data-theme-inverted="true"]) .global-skill-tooltip .tooltip-body .text-accent'),
      `${label} overrides .global-skill-tooltip .tooltip-body .text-accent in emerald`);
    assert(css.includes('[data-theme="onyx"][data-theme-inverted="true"] .global-skill-tooltip') && css.includes('[data-theme="onyx"][data-theme-inverted="true"] .global-skill-tooltip .tooltip-tag'),
      `${label} defines light onyx+inv .global-skill-tooltip rules`);
    assert(css.includes('color: #0369a1 !important;') && css.includes('color: #047857 !important;'),
      `${label} uses >= AA darkened tooltip title/tag colors`);
  }

  const diagnosticsCssMod = readMod('components/diagnostics.css');
  for (const [label, css] of [
    ['css/components/diagnostics.css', diagnosticsCssMod],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .header-auth-btn.is-logged-in'),
      `${label} darkens .header-auth-btn.is-logged-in in light themes`);
    assert(css.includes('[data-theme="onyx"][data-theme-inverted="true"] .mobile-header-btn.is-logged-in'),
      `${label} darkens .mobile-header-btn.is-logged-in in light themes`);
  }
  for (const [label, css] of [
    ['css/views/box/box_batch_ocr.css', boxBatchOcrCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .box-cloud-sync-chip.is-logged-in'),
      `${label} darkens .box-cloud-sync-chip.is-logged-in in light themes`);
  }

  for (const [label, css] of [
    ['css/views/box/box_cloud_auth.css', boxCloudAuthCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(!/\.cloud-auth-close-btn\s*\{[^}]*var\(--text-muted\)/.test(css), `${label} must not use --text-muted on .cloud-auth-close-btn`);
    assert(!/\.auth-sub-hint\s*\{[^}]*var\(--text-muted\)/.test(css), `${label} must not use --text-muted on .auth-sub-hint`);
    assert(!/\.cloud-auth-pwd-toggle\s*\{[^}]*var\(--text-muted\)/.test(css), `${label} must not use --text-muted on .cloud-auth-pwd-toggle`);
    assert(!/\.cloud-auth-footer-link\s*\{[^}]*var\(--text-muted\)/.test(css), `${label} must not use --text-muted on .cloud-auth-footer-link`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .cloud-auth-btn.btn-secondary'),
      `${label} defines midnight+inv .cloud-auth-btn.btn-secondary`);
    assert(css.includes('[data-theme="onyx"][data-theme-inverted="true"] .cloud-auth-btn.btn-secondary'),
      `${label} defines onyx+inv .cloud-auth-btn.btn-secondary`);
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .cloud-auth-switch-btn {\n  color: #0369a1;'),
      `${label} darkens dawn .cloud-auth-switch-btn to #0369a1`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .cloud-auth-switch-btn {\n  color: #0369a1;'),
      `${label} darkens midnight+inv .cloud-auth-switch-btn to #0369a1`);
    assert(!/\.box-auth-guest-link\s*\{[^}]*var\(--text-muted\)/.test(css), `${label} must not use --text-muted on .box-auth-guest-link`);
    assert(/\.box-auth-guest-link\s*\{[^}]*var\(--text-secondary\)/.test(css), `${label} uses --text-secondary on .box-auth-guest-link`);
  }

  for (const [label, css] of [
    ['css/components/modals/settings_modal.css', settingsModalCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(/\.app-backup-action-btn\.export-btn\s*\{[^}]*--accent-btn-bg/.test(css), `${label} uses --accent-btn-bg on .app-backup-action-btn.export-btn`);
    assert(/\.app-backup-action-btn\.export-btn\s*\{[^}]*--accent-btn-text/.test(css), `${label} uses --accent-btn-text on .app-backup-action-btn.export-btn`);
  }

  for (const [label, css] of [
    ['css/tokens.css + tokens_inverted.css', tokensCss + '\n' + tokensInvCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert((css.match(/--accent-btn-bg:/g) || []).length >= 8, `${label} defines --accent-btn-bg across all 8 themes`);
    assert((css.match(/--accent-btn-text:/g) || []).length >= 8, `${label} defines --accent-btn-text across all 8 themes`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_strategies.css', wikiStrategiesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .ladder-max-badge'), `${label} styles dawn+inv .ladder-max-badge`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_ladder.css', wikiLadderCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="emerald"][data-theme-inverted="true"] .ladder-track-champion-badge'), `${label} styles emerald+inv .ladder-track-champion-badge`);
  }

  for (const [label, css] of [
    ['css/components/modals/pokedex_modal_formulas.css', pokedexModalFormulasCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"][data-theme-inverted="true"] .ladder-skill-tooltip-bubble'), `${label} styles dawn+inv .ladder-skill-tooltip-bubble`);
  }

  assert(wikiRenderLadderJs.includes('--ladder-passing-color-dark') && wikiRenderLadderJs.includes('--ladder-passing-color-light'),
    'wiki_render_ladder.js must pass dual passing-badge CSS variables');
  assert(!/<div class="ladder-passing-badge"\s+style="/.test(wikiRenderLadderJs),
    'wiki_render_ladder.js must not inject hardcoded inline color on .ladder-passing-badge');

  // Verify mathematical WCAG 2.1 contrast ratios (>= 4.5:1) for all 8 theme palette pairs used in tooltips and badges
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
  }
  function blendOver(fgRgb, alpha, bgRgb) {
    return [
      fgRgb[0] * alpha + bgRgb[0] * (1 - alpha),
      fgRgb[1] * alpha + bgRgb[1] * (1 - alpha),
      fgRgb[2] * alpha + bgRgb[2] * (1 - alpha)
    ];
  }
  function relLumRgb(rgb) {
    const lin = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  }
  function contrastRgb(fg, bg) {
    const l1 = relLumRgb(fg), l2 = relLumRgb(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function contrastHex(fg, bg) {
    return contrastRgb(hexToRgb(fg), hexToRgb(bg));
  }
  const pairs = [
    ['midnight:0 title', '#cbd5e1', '#0d1527'],
    ['midnight:0 detail', '#94a3b8', '#0d1527'],
    ['onyx:0 title', '#d4d4d8', '#09090b'],
    ['onyx:0 detail', '#a1a1aa', '#09090b'],
    ['dawn:0 title', '#0f172a', '#ffffff'],
    ['dawn:0 detail', '#475569', '#ffffff'],
    ['emerald:0 title', '#1e293b', '#ffffff'],
    ['emerald:0 detail', '#475569', '#ffffff'],
    ['midnight:1 title', '#0c4a6e', '#ffffff'],
    ['midnight:1 detail', '#0369a1', '#ffffff'],
    ['onyx:1 title', '#09090b', '#ffffff'],
    ['onyx:1 detail', '#52525b', '#ffffff'],
    ['dawn:1 title', '#e7e5e4', '#1c1917'],
    ['dawn:1 detail', '#a8a29e', '#1c1917'],
    ['emerald:1 title', '#e2e8f0', '#0f172a'],
    ['emerald:1 detail', '#94a3b8', '#0f172a'],
    ['dawn:1 breakdown skill', '#d8b4fe', '#141211'],
    ['emerald:1 breakdown skill', '#d8b4fe', '#0a0f1d'],
    ['light breakdown skill', '#7e22ce', '#f1f5f9'],
    ['light tooltip .text-success', '#047857', '#ffffff'],
    ['dawn/midnight+inv .tooltip-note', '#0369a1', '#ffffff'],
    ['light .ing-rank-yield-num on emerald card', '#065f46', '#e2e8f0'],
    ['light .ing-rank-num.rank-1', '#92400e', '#e2e8f0'],
    ['light .ing-rank-num.rank-2', '#334155', '#e2e8f0'],
    ['light .ing-rank-num.rank-3', '#9a3412', '#e2e8f0'],
    ['dawn .settings-section-title', '#0369a1', '#f8fafc'],
    ['midnight+inv .settings-section-title', '#0369a1', '#f0f9ff'],
    ['dawn/midnight+inv tooltip title', '#0369a1', '#ffffff'],
    ['emerald tooltip title', '#047857', '#ffffff'],
    ['onyx+inv tooltip title', '#18181b', '#ffffff'],
    ['light auth switch btn dawn/midnight+inv', '#0369a1', '#ffffff'],
    ['light auth chip logged-in', '#065f46', '#ffffff'],
    ['auth primary btn midnight/dawn stop 1', '#ffffff', '#0369a1'],
    ['auth primary btn dawn+inv stop 1', '#ffffff', '#b45309'],
    ['auth primary btn emerald+inv stop 1', '#ffffff', '#047857'],
    ['light 2000h ribbon badge/banner/tag', '#9f1239', '#fff1f2'],
    ['light 2000h top1 ribbon badge', '#9f1239', '#ffe4e6']
  ];
  for (const [label, fg, bg] of pairs) {
    const ratio = contrastHex(fg, bg);
    assert(ratio >= 4.5, `${label} contrast ${ratio.toFixed(2)} < 4.5`);
  }
  for (const darkSurf of ['#1e293b', '#18181b', '#292524', '#0f172a']) {
    const rBg = blendOver(hexToRgb('#f43f5e'), 0.2, hexToRgb(darkSurf));
    const rTopBg = blendOver(hexToRgb('#f43f5e'), 0.26, hexToRgb(darkSurf));
    assert(contrastRgb(hexToRgb('#fda4af'), rBg) >= 4.5, `dark 2000h ribbon badge on ${darkSurf} < 4.5`);
    assert(contrastRgb(hexToRgb('#fecdd3'), rTopBg) >= 4.5, `dark 2000h top1 ribbon badge on ${darkSurf} < 4.5`);
  }

  // Alpha-blended tooltip tags & logged-in header auth buttons
  const dawnTagBg = blendOver(hexToRgb('#0369a1'), 0.1, hexToRgb('#ffffff'));
  assert(contrastRgb(hexToRgb('#0369a1'), dawnTagBg) >= 4.5, 'dawn/midnight+inv .tooltip-tag < 4.5');
  const emTagBg = blendOver(hexToRgb('#047857'), 0.1, hexToRgb('#ffffff'));
  assert(contrastRgb(hexToRgb('#047857'), emTagBg) >= 4.5, 'emerald .tooltip-tag < 4.5');
  for (const lBg of ['#f8fafc', '#f1f5f9', '#f0f9ff', '#fafafa']) {
    const hdrAuthBg = blendOver(hexToRgb('#059669'), 0.12, hexToRgb(lBg));
    assert(contrastRgb(hexToRgb('#065f46'), hdrAuthBg) >= 4.5, `header-auth-btn.is-logged-in on ${lBg} < 4.5`);
  }

  // Alpha-blended dish badges across light & dark tooltip surfaces
  const dishSpecs = [
    ['dish-badge-full', '#065f46', '#34d399', '#10b981', 0.2],
    ['dish-badge-high', '#075985', '#38bdf8', '#38bdf8', 0.2],
    ['dish-badge-assist', '#92400e', '#fbbf24', '#f59e0b', 0.15]
  ];
  for (const [cls, fgLight, fgDark, tintHex, alpha] of dishSpecs) {
    const lightBg = blendOver(hexToRgb(tintHex), alpha, hexToRgb('#ffffff'));
    assert(contrastRgb(hexToRgb(fgLight), lightBg) >= 4.5, `${cls} light contrast < 4.5`);
    for (const darkHex of ['#0d1527', '#09090b', '#1c1917', '#0f172a']) {
      const darkBg = blendOver(hexToRgb(tintHex), alpha, hexToRgb(darkHex));
      assert(contrastRgb(hexToRgb(fgDark), darkBg) >= 4.5, `${cls} dark (${darkHex}) contrast < 4.5`);
    }
  }

  // All 8 RECIPE_MARK_PALETTE entries parsed from wiki_ladder_modal.js against light & dark passing badge bgs
  const paletteMatches = [...wikiLadderModalJs.matchAll(/\{\s*fg:\s*'([^']+)',\s*color:\s*'([^']+)'/g)];
  assert.strictEqual(paletteMatches.length, 8, 'RECIPE_MARK_PALETTE must have 8 entries');
  for (const [, fgLight, fgDark] of paletteMatches) {
    for (const lBg of ['#fffbeb', '#fef3c7']) {
      assert(contrastHex(fgLight, lBg) >= 4.5, `Palette fg ${fgLight} on ${lBg} < 4.5`);
    }
    for (const dBg of ['#19150d', '#12100c', '#1c1917', '#0f172a']) {
      assert(contrastHex(fgDark, dBg) >= 4.5, `Palette color ${fgDark} on ${dBg} < 4.5`);
    }
  }

  // R4 H5 & Desktop .value-compact-energy light contrast
  for (const lBg of ['#f8fafc', '#f1f5f9', '#f0f9ff', '#fafafa']) {
    const berryBg = blendOver(hexToRgb('#0369a1'), 0.08, hexToRgb(lBg));
    const ingBg = blendOver(hexToRgb('#b45309'), 0.08, hexToRgb(lBg));
    assert(contrastRgb(hexToRgb('#0369a1'), berryBg) >= 4.5, `berry-val on ${lBg} < 4.5`);
    assert(contrastRgb(hexToRgb('#92400e'), ingBg) >= 4.5, `ing-val on ${lBg} < 4.5`);
  }

  // All 8 theme --accent-btn-bg gradient stops vs --accent-btn-text >= 4.5:1
  const combinedTokens = tokensCss + '\n' + tokensInvCss;
  const btnMatches = [...combinedTokens.matchAll(/--accent-btn-bg:\s*([^;]+);\s*--accent-btn-text:\s*(#[0-9a-fA-F]{6});/g)];
  assert.strictEqual(btnMatches.length, 8, 'tokens.css + tokens_inverted.css must define 8 --accent-btn-bg/--accent-btn-text pairs');
  for (const [, bgExpr, fgHex] of btnMatches) {
    const stops = [...bgExpr.matchAll(/#[0-9a-fA-F]{6}/g)].map(m => m[0]);
    assert(stops.length >= 2, `Expected gradient stops in ${bgExpr}`);
    for (const stopHex of stops) {
      assert(contrastHex(fgHex, stopHex) >= 4.5, `--accent-btn-text ${fgHex} on ${stopHex} < 4.5`);
    }
  }
});

check('M2 Items Tab & Item Detail Modal 8-Theme CSS Sync & WCAG AA Contrast', () => {
  // 1. #wiki-item-detail-modal & light/dark 8-theme rules in wiki_item_modal.css <-> styles.css
  for (const [label, css] of [
    ['css/components/modals/wiki_item_modal.css', wikiItemModalCss],
    ['css/styles.css', stylesCss]
  ]) {
    for (const sel of [
      '[data-theme="dawn"]:not([data-theme-inverted="true"]) .wiki-item-modal-dialog',
      '[data-theme="emerald"]:not([data-theme-inverted="true"]) .wiki-item-modal-dialog',
      '[data-theme="midnight"][data-theme-inverted="true"] .wiki-item-modal-dialog',
      '[data-theme="onyx"][data-theme-inverted="true"] .wiki-item-modal-dialog',
      '[data-theme="midnight"]:not([data-theme-inverted="true"]) .wiki-item-modal-dialog',
      '[data-theme="dawn"][data-theme-inverted="true"] .wiki-item-modal-dialog',
      '[data-theme="emerald"][data-theme-inverted="true"] .wiki-item-modal-dialog',
      '[data-theme="onyx"]:not([data-theme-inverted="true"]) .wiki-item-modal-dialog',
      '[data-theme="dawn"]:not([data-theme-inverted="true"]) .wiki-item-price-pill .price-value.text-highlight',
      '[data-theme="onyx"][data-theme-inverted="true"] .wiki-item-price-pill .price-value.text-diamonds',
      '.mobile-h5-app #wiki-item-detail-modal .wiki-item-modal-dialog.mobile-modal-sheet'
    ]) {
      assert(css.includes(sel), `${label} missing selector: ${sel}`);
    }
  }

  // 2. .wiki-item-cat-* in item_categories.css <-> styles.css
  for (const [label, css] of [
    ['css/components/item_categories.css', itemCategoriesCss],
    ['css/styles.css', stylesCss]
  ]) {
    for (const cat of ['evolution', 'pokemon_incense', 'functional_incense', 'training', 'biscuit', 'supply']) {
      assert(css.includes(`:root:not([data-theme-inverted="true"]) .wiki-item-cat-${cat}`), `${label} guards :root .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="midnight"]:not([data-theme-inverted="true"]) .wiki-item-cat-${cat}`), `${label} guards midnight .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="dawn"][data-theme-inverted="true"] .wiki-item-cat-${cat}`), `${label} styles dawn+inv .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="emerald"][data-theme-inverted="true"] .wiki-item-cat-${cat}`), `${label} styles emerald+inv .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="onyx"]:not([data-theme-inverted="true"]) .wiki-item-cat-${cat}`), `${label} guards onyx .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="dawn"]:not([data-theme-inverted="true"]) .wiki-item-cat-${cat}`), `${label} guards dawn .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="emerald"]:not([data-theme-inverted="true"]) .wiki-item-cat-${cat}`), `${label} guards emerald .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="midnight"][data-theme-inverted="true"] .wiki-item-cat-${cat}`), `${label} styles midnight+inv .wiki-item-cat-${cat}`);
      assert(css.includes(`[data-theme="onyx"][data-theme-inverted="true"] .wiki-item-cat-${cat}`), `${label} styles onyx+inv .wiki-item-cat-${cat}`);
    }
  }

  // 3. .stat-type-* in wiki_items.css <-> styles.css
  for (const [label, css] of [
    ['css/views/wiki/wiki_items.css', wikiItemsCss],
    ['css/styles.css', stylesCss]
  ]) {
    for (const st of ['biscuit', 'biscuit-max', 'seed', 'mint', 'candy', 'shard', 'energy', 'whistle', 'camp', 'ticket', 'evolution']) {
      assert(css.includes(`[data-theme="dawn"]:not([data-theme-inverted="true"]) .stat-type-${st}`), `${label} guards dawn .stat-type-${st}`);
      assert(css.includes(`[data-theme="emerald"]:not([data-theme-inverted="true"]) .stat-type-${st}`), `${label} guards emerald .stat-type-${st}`);
      assert(css.includes(`[data-theme="midnight"][data-theme-inverted="true"] .stat-type-${st}`), `${label} styles midnight+inv .stat-type-${st}`);
      assert(css.includes(`[data-theme="onyx"][data-theme-inverted="true"] .stat-type-${st}`), `${label} styles onyx+inv .stat-type-${st}`);
    }
  }

  // 4. .sheet-drag-handle, .wiki-items-filter-pills .wiki-pill-btn.active, .mobile-box-sheet .box-modal-close
  for (const [label, css] of [
    ['css/mobile/dock_nav.css', dockNavCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .sheet-drag-handle'), `${label} guards dawn .sheet-drag-handle`);
    assert(css.includes('[data-theme="emerald"]:not([data-theme-inverted="true"]) .sheet-drag-handle'), `${label} guards emerald .sheet-drag-handle`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .sheet-drag-handle'), `${label} styles midnight+inv .sheet-drag-handle`);
    assert(css.includes('[data-theme="onyx"][data-theme-inverted="true"] .sheet-drag-handle'), `${label} styles onyx+inv .sheet-drag-handle`);
  }
  for (const [label, css] of [
    ['css/mobile/box_edit.css', boxEditCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .mobile-h5-app .mobile-box-sheet .sheet-drag-handle'), `${label} guards dawn mobile sheet drag handle`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .mobile-h5-app .mobile-box-sheet .sheet-drag-handle'), `${label} styles midnight+inv mobile sheet drag handle`);
    assert(css.includes('[data-theme="onyx"][data-theme-inverted="true"] .mobile-h5-app .mobile-box-sheet .sheet-drag-handle'), `${label} styles onyx+inv mobile sheet drag handle`);
  }
  for (const [label, css] of [
    ['css/views/wiki/wiki_items.css', wikiItemsCss],
    ['css/mobile/items.css', mobileItemsCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('.wiki-items-filter-pills .wiki-pill-btn.active'), `${label} styles .wiki-items-filter-pills .wiki-pill-btn.active`);
    assert(css.includes('var(--accent-btn-bg') && css.includes('var(--accent-btn-text'), `${label} uses --accent-btn-bg/--accent-btn-text`);
  }
  for (const [label, css] of [
    ['css/mobile/box_sheet_controls.css', boxSheetControlsCss],
    ['css/styles.css', stylesCss]
  ]) {
    for (const sel of [
      '[data-theme="dawn"]:not([data-theme-inverted="true"]) .mobile-h5-app .mobile-box-sheet .box-modal-close',
      '[data-theme="emerald"]:not([data-theme-inverted="true"]) .mobile-h5-app .mobile-box-sheet .box-modal-close',
      '[data-theme="midnight"][data-theme-inverted="true"] .mobile-h5-app .mobile-box-sheet .box-modal-close',
      '[data-theme="onyx"][data-theme-inverted="true"] .mobile-h5-app .mobile-box-sheet .box-modal-close'
    ]) {
      assert(css.includes(sel), `${label} missing ${sel}`);
    }
  }
  for (const [label, css] of [
    ['css/mobile/box_edit.css', boxEditCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('color: var(--text-secondary) !important;'), `${label} uses --text-secondary for mobile item controls`);
  }

  // 5. Mathematical WCAG AA (>= 4.5:1) contrast for .wiki-item-cat-*, .stat-type-*, modal price/title/close across all 8 themes
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
  }
  function blendOver(fgRgb, alpha, bgRgb) {
    return [fgRgb[0] * alpha + bgRgb[0] * (1 - alpha), fgRgb[1] * alpha + bgRgb[1] * (1 - alpha), fgRgb[2] * alpha + bgRgb[2] * (1 - alpha)];
  }
  function relLumRgb(rgb) {
    const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
    return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  }
  function contrastRgb(fg, bg) {
    const l1 = relLumRgb(fg), l2 = relLumRgb(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  const darkSurfaces = ['#131d31', '#0a0a0c', '#1c1917', '#0f172a'];
  const catDarkSpecs = [
    ['evolution', '#fbbf24', '#f59e0b', 0.2],
    ['pokemon_incense', '#d8b4fe', '#a855f7', 0.2],
    ['functional_incense', '#38bdf8', '#38bdf8', 0.2],
    ['training', '#34d399', '#10b981', 0.2],
    ['biscuit', '#f9a8d4', '#f472b6', 0.2],
    ['supply', '#2dd4bf', '#14b8a6', 0.2]
  ];
  for (const [cat, fgHex, tintHex, alpha] of catDarkSpecs) {
    for (const surf of darkSurfaces) {
      const effBg = blendOver(hexToRgb(tintHex), alpha, hexToRgb(surf));
      const ratio = contrastRgb(hexToRgb(fgHex), effBg);
      assert(ratio >= 4.5, `Dark .wiki-item-cat-${cat} on ${surf} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
  const catOnyxFunctionalBg = blendOver(hexToRgb('#cbd5e1'), 0.15, hexToRgb('#0a0a0c'));
  assert(contrastRgb(hexToRgb('#e2e8f0'), catOnyxFunctionalBg) >= 4.5, 'Onyx .wiki-item-cat-functional_incense < 4.5');

  for (const [cat, fgHex, bgHex] of [
    ['dawn evolution', '#92400e', '#fef3c7'],
    ['dawn pokemon_incense', '#6b21a8', '#f3e8ff'],
    ['dawn functional_incense', '#0369a1', '#e0f2fe'],
    ['dawn training', '#166534', '#dcfce7'],
    ['dawn biscuit', '#9d174d', '#fce7f3'],
    ['dawn supply', '#0f766e', '#ccfbf1'],
    ['emerald evolution', '#854d0e', '#fef9c3'],
    ['emerald pokemon_incense', '#5b21b6', '#ede9fe'],
    ['emerald functional_incense', '#075985', '#e0f2fe'],
    ['emerald training', '#15803d', '#dcfce7'],
    ['emerald biscuit', '#9d174d', '#fce7f3'],
    ['emerald supply', '#115e59', '#ccfbf1']
  ]) {
    const ratio = contrastRgb(hexToRgb(fgHex), hexToRgb(bgHex));
    assert(ratio >= 4.5, `${cat} contrast ${ratio.toFixed(2)} < 4.5`);
  }

  // .stat-type-* dark and light contrast checks
  for (const [st, fgHex, tintHex, alpha] of [
    ['biscuit', '#fbbf24', '#f59e0b', 0.18],
    ['biscuit-max', '#f9a8d4', '#f472b6', 0.18],
    ['seed/mint', '#34d399', '#10b981', 0.18],
    ['candy/shard', '#38bdf8', '#38bdf8', 0.18],
    ['energy/whistle/camp/ticket', '#d8b4fe', '#a855f7', 0.18],
    ['evolution', '#fb923c', '#fb923c', 0.18]
  ]) {
    for (const surf of darkSurfaces) {
      const effBg = blendOver(hexToRgb(tintHex), alpha, hexToRgb(surf));
      const ratio = contrastRgb(hexToRgb(fgHex), effBg);
      assert(ratio >= 4.5, `Dark .stat-type-${st} on ${surf} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
  for (const [st, fgHex, tintHex, alpha] of [
    ['biscuit', '#92400e', '#f59e0b', 0.18],
    ['biscuit-max', '#9d174d', '#f472b6', 0.18],
    ['seed/mint', '#065f46', '#10b981', 0.18],
    ['candy/shard', '#0369a1', '#38bdf8', 0.18],
    ['energy/whistle/camp/ticket', '#6b21a8', '#a855f7', 0.18],
    ['evolution', '#9a3412', '#fb923c', 0.18]
  ]) {
    for (const surf of ['#ffffff', '#f1f5f9']) {
      const effBg = blendOver(hexToRgb(tintHex), alpha, hexToRgb(surf));
      const ratio = contrastRgb(hexToRgb(fgHex), effBg);
      assert(ratio >= 4.5, `Light .stat-type-${st} on ${surf} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
  assert(contrastRgb(hexToRgb('#0f172a'), hexToRgb('#f8fafc')) >= 4.5, 'Light .mobile-box-sheet .box-modal-close < 4.5');
  assert(contrastRgb(hexToRgb('#b45309'), hexToRgb('#f1f5f9')) >= 4.5, 'Light .wiki-item-price-pill .price-value.text-highlight < 4.5');
  assert(contrastRgb(hexToRgb('#0369a1'), hexToRgb('#f1f5f9')) >= 4.5, 'Light .wiki-item-price-pill .price-value.text-diamonds < 4.5');
});

check('8-Theme Dropdown, Modal, Tooltip & Popover Isolation Guard (Zero Bare/Bogus Selectors & Zero Undefined Vars)', () => {
  for (const [label, css] of [
    ['css/views/wiki/wiki_tables.css', wikiTablesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(!/\[data-theme="(?:dawn|emerald)"\]\s+\.custom-select-calc\s+\.custom-select-menu/.test(css),
      `${label} must not have bare [data-theme="dawn|emerald"] on .custom-select-calc .custom-select-menu`);
    assert(!/\[data-theme="(?:dawn|emerald)"\]\s+\.calc-select\s+option/.test(css),
      `${label} must not have bare [data-theme="dawn|emerald"] on .calc-select option`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .custom-select-calc .custom-select-menu') &&
      css.includes('[data-theme="onyx"][data-theme-inverted="true"] .custom-select-calc .custom-select-menu'),
      `${label} must cover all 4 light themes on .custom-select-calc .custom-select-menu`);
  }

  for (const [label, css] of [
    ['css/mobile/modal_overrides.css', modalOverridesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(!/\[data-theme="(?:dawn|emerald)"\]\s+\.box-conflict-dialog/.test(css),
      `${label} must not have bare [data-theme="dawn|emerald"] on .box-conflict-dialog`);
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .box-conflict-dialog') &&
      css.includes('[data-theme="onyx"][data-theme-inverted="true"] .box-conflict-dialog'),
      `${label} must cover all 4 light themes on .box-conflict-dialog`);
  }

  for (const [label, css] of [
    ['css/views/recipes_pantry.css', recipesPantryCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(!/\.recipe-pot-filler-dialog\s*\{[^}]*var\(--bg-primary\b/.test(css),
      `${label} must not use undefined --bg-primary on .recipe-pot-filler-dialog`);
    assert(!/\.filler-dialog-header\s*\{[^}]*var\(--bg-secondary\b/.test(css),
      `${label} must not use undefined --bg-secondary on .filler-dialog-header`);
  }

  for (const [label, css] of [
    ['css/views/wiki/wiki_camps_spawns.css', wikiCampsSpawnsCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(!/\[data-theme="light"\]\s+\.island-sleep-hover-tooltip/.test(css),
      `${label} must not use non-existent [data-theme="light"] on .island-sleep-hover-tooltip`);
    assert(css.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .island-sleep-hover-tooltip') &&
      css.includes('[data-theme="onyx"][data-theme-inverted="true"] .island-sleep-hover-tooltip'),
      `${label} must cover all 4 light themes on .island-sleep-hover-tooltip`);
  }

  for (const [label, css] of [
    ['css/mobile/box_fab_themes.css', boxFabThemesCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(css.includes('[data-theme="midnight"][data-theme-inverted="true"] .mobile-h5-app .box-toolbar-control-row .custom-select-menu') &&
      css.includes('[data-theme="onyx"][data-theme-inverted="true"] .mobile-h5-app .box-toolbar-control-row .custom-select-menu'),
      `${label} must cover all 4 light themes on H5 box toolbar .custom-select-menu`);
  }

  for (const [label, css] of [
    ['css/components/modals/pokedex_modal_formulas.css', pokedexModalFormulasCss],
    ['css/styles.css', stylesCss]
  ]) {
    assert(!/\[data-theme="(?:midnight|onyx)"\]\s+#pokedex-detail-modal\s+\.calc-color-/.test(css),
      `${label} must guard [data-theme="midnight|onyx"] with :not([data-theme-inverted="true"]) on #pokedex-detail-modal .calc-color-*`);
  }

  const bareThemeRe = /\[data-theme="(dawn|emerald|midnight|onyx)"\](?!\s*:not\(\[data-theme-inverted="true"\]\)|\[data-theme-inverted="true"\])/g;
  const globalViolations = [];
  for (const rel of CSS_MODULES) {
    if (rel === 'tokens.css') continue;
    const lines = readMod(rel).replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      bareThemeRe.lastIndex = 0;
      if (bareThemeRe.test(lines[i])) globalViolations.push(`css/${rel}:${i + 1}: ${lines[i].trim()}`);
    }
  }
  assert(CSS_MODULES.length >= 75, `Expected >= 75 CSS modules, got ${CSS_MODULES.length}`);
  assert(globalViolations.length === 0, `Bare [data-theme="..."] selector(s):\n  ${globalViolations.join('\n  ')}`);
});

check('Telemetry error bar dismiss button & Box OCR edit-before-overwrite regression guard', () => {
  const telemetryJs = fs.readFileSync(path.join(ROOT_DIR, 'js/core/telemetry.js'), 'utf8');
  const diagCss = fs.readFileSync(path.join(ROOT_DIR, 'css/components/diagnostics.css'), 'utf8');
  const boxConflictJs = fs.readFileSync(path.join(ROOT_DIR, 'js/modules/box/box_modal_conflict.js'), 'utf8');
  const boxBatchJs = fs.readFileSync(path.join(ROOT_DIR, 'js/modules/box/box_batch_review.js'), 'utf8');
  const hydrateJs = fs.readFileSync(path.join(ROOT_DIR, 'js/core/i18n/i18n_shell_hydrate.js'), 'utf8');

  assert(telemetryJs.includes('window.__dismissAppErrorBar'), 'telemetry.js must expose window.__dismissAppErrorBar');
  assert(telemetryJs.includes('class="diag-close-btn"'), 'telemetry.js must render .diag-close-btn in error bar');
  assert(diagCss.includes('.diag-close-btn') && diagCss.includes('.diag-bar-actions'), 'diagnostics.css must style .diag-close-btn and .diag-bar-actions');

  for (const [label, html] of [['index.html', indexHtml], ['app/index.html', appHtml]]) {
    assert(html.includes('id="box-conflict-edit-overwrite-btn"'), `${label} must include #box-conflict-edit-overwrite-btn`);
    assert(html.includes('data-conflict-svg="edit"'), `${label} must include edit icon slot on conflict modal`);
    assert(html.includes('id="box-batch-summary-modal"'), `${label} must include #box-batch-summary-modal`);
  }
  assert(hydrateJs.includes('"edit":'), 'i18n_shell_hydrate.js must define edit SVG in cSvgs');
  assert(!boxConflictJs.includes("isEdit ? existingItem.uid : ''"), 'box_modal_conflict.js must not set data-editing-uid="undefined" for new OCR items without uid');
  assert(boxConflictJs.includes('hasUid ? String(existingItem.uid) : \'\''), 'box_modal_conflict.js must guard data-editing-uid on existingItem.uid');
  assert(boxConflictJs.includes('function buildMergedOverwriteDraft('), 'box_modal_conflict.js must define buildMergedOverwriteDraft');
  assert(boxConflictJs.includes("getElementById('box-conflict-edit-overwrite-btn')"), 'box_modal_conflict.js must bind #box-conflict-edit-overwrite-btn');
  assert(boxBatchJs.includes('onEditOverwrite:') && boxBatchJs.includes('currentEditIsOverwrite'), 'box_batch_review.js must support edit-before-overwrite in batch queue');
});

check('Box batch summary avatar fallback, AI WebP pipeline guard & SW IMG_CACHE_NAME bump', () => {
  const boxBatchSummaryJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_batch_summary.js'), 'utf8');
  assert(boxBatchSummaryJs.includes('resolveBoxPokemonIcon(base, draft)'), 'box_batch_summary.js must resolve avatar via resolveBoxPokemonIcon(base, draft)');
  assert(boxBatchSummaryJs.includes('handlePokemonIconError'), 'box_batch_summary.js avatar img must include handlePokemonIconError fallback');
  assert(!boxBatchSummaryJs.includes('assets/pokemon/${'), 'box_batch_summary.js must not contain assets/pokemon/${ fallback template');
  assert(!boxBatchSummaryJs.includes('getPokemonImage'), 'box_batch_summary.js must not call undefined getPokemonImage');

  const convertWebpPy = fs.readFileSync(path.join(ROOT_DIR, 'scripts', 'convert_assets_webp.py'), 'utf8');
  assert(!convertWebpPy.includes('/Users/'), 'scripts/convert_assets_webp.py must not hardcode /Users/ paths');
  assert(!/\b(urllib|requests|httpx|aiohttp|curl|wget)\b|https?:\/\//i.test(convertWebpPy), 'scripts/convert_assets_webp.py must not perform implicit network downloads');
  assert(convertWebpPy.includes('RealESRGAN_x4plus_anime_6B'), 'scripts/convert_assets_webp.py must reference RealESRGAN_x4plus_anime_6B model');
  const iconSpecMatch = convertWebpPy.match(/\(\s*["']pokemon\/icon["']\s*,\s*\([^)]+\)\s*,\s*(\d+)/);
  assert(iconSpecMatch && parseInt(iconSpecMatch[1], 10) <= 160, 'scripts/convert_assets_webp.py pokemon/icon max_dim must stay <= 160');
  assert(
    /(?:allow_ai|AI_MIN_SKIP_DIM)/i.test(convertWebpPy) &&
    convertWebpPy.includes('"berries"') &&
    convertWebpPy.includes('"ribbons"') &&
    convertWebpPy.includes('"specialty"') &&
    convertWebpPy.includes('"flags"') &&
    convertWebpPy.includes('"star.png"'),
    'scripts/convert_assets_webp.py must define tiered AI + WebP targets across all static asset categories'
  );

  const swJs = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
  const imgCacheMatch = swJs.match(/const\s+IMG_CACHE_NAME\s*=\s*['"](pksleep-img-cache-v([^'"]+))['"]/);
  assert(imgCacheMatch && imgCacheMatch[1] > 'pksleep-img-cache-v20261223_01', 'sw.js must bump IMG_CACHE_NAME beyond pksleep-img-cache-v20261223_01');
  assert(swJs.includes('pksleep-img-cache-v1'), 'sw.js must preserve pksleep-img-cache-v1 historical comment');

  const iconDir = path.join(ROOT_DIR, 'assets', 'pokemon', 'icon');
  const iconEntries = fs.readdirSync(iconDir);
  const pngFiles = iconEntries.filter(f => f.toLowerCase().endsWith('.png'));
  assert(pngFiles.length > 0, 'assets/pokemon/icon must contain PNG sources');
  let totalWebpBytes = 0;
  for (const png of pngFiles) {
    const webpPath = path.join(iconDir, png.replace(/\.png$/i, '.webp'));
    assert(fs.existsSync(webpPath), `Missing WebP sibling for ${png}`);
    const sz = fs.statSync(webpPath).size;
    assert(sz > 0, `Empty WebP sibling for ${png}`);
    totalWebpBytes += sz;
  }
  assert(totalWebpBytes <= 1792 * 1024, `Total assets/pokemon/icon/*.webp size (${(totalWebpBytes / 1024).toFixed(1)} KB) exceeds 1792 KB ceiling`);
});

check('Unified Local-First WebP Resolution, Bidirectional Online Fallback, Bug #1-#3 & Self-Hosted Font Guards', () => {
  // 1. Self-hosted Inter font & zero external Google Fonts dependencies in HTML
  const interWoff2 = path.join(ROOT_DIR, 'assets', 'fonts', 'inter-latin-var.woff2');
  assert(fs.existsSync(interWoff2) && fs.statSync(interWoff2).size > 20000, 'assets/fonts/inter-latin-var.woff2 must exist');
  assert(fs.readFileSync(interWoff2).subarray(0, 4).toString('ascii') === 'wOF2', 'inter-latin-var.woff2 must have valid WOFF2 header');
  const baseCss = readMod('base.css');
  assert(baseCss.includes("@font-face") && baseCss.includes("../assets/fonts/inter-latin-var.woff2") && baseCss.includes("font-display: swap"), 'base.css must self-host Inter with font-display: swap');
  for (const [label, html] of [['index.html', indexHtml], ['app/index.html', appHtml]]) {
    assert(!html.includes('fonts.googleapis.com') && !html.includes('fonts.gstatic.com'), `${label} must not reference external Google Fonts`);
  }

  // 2. Active Bug #1: stale cache-wipe loop removed from pokedex_base.js
  const pokedexBaseJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'pokedex', 'pokedex_base.js'), 'utf8');
  assert(!pokedexBaseJs.includes('pksleep-img-cache-v20261117_02'), 'pokedex_base.js must NOT contain stale pksleep-img-cache-v20261117_02 cache-wipe loop');

  // 3. Active Bug #2: dead placeholder.svg removed & capture-phase deduplication present
  const boxFormJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_modal_form.js'), 'utf8');
  const labEditorJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'lab', 'lab_editor.js'), 'utf8');
  assert(!boxFormJs.includes('placeholder.svg') && !labEditorJs.includes('placeholder.svg'), 'box_modal_form.js and lab_editor.js must not reference dead assets/placeholder.svg');
  assert(pokedexBaseJs.includes('__pkCaptureHandledSrc'), 'pokedex_base.js must guard capture-phase vs inline onerror double execution');

  // 4. Active Bug #3: Lab island selector pills use lightweight original/*.webp, zero HD .jpg refs in runtime modules
  const labStateJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'lab', 'lab_state.js'), 'utf8');
  const labTeamUiJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'lab', 'lab_team_ui.js'), 'utf8');
  const wikiCampsCfgJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_camps_config.js'), 'utf8');
  const wikiCampsStdJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_camps_islands_std.js'), 'utf8');
  for (const [lbl, src] of [['lab_state.js', labStateJs], ['wiki_camps_config.js', wikiCampsCfgJs], ['wiki_camps_islands_std.js', wikiCampsStdJs]]) {
    assert(!/assets\/islands\/hd\/[a-z]+\.jpg/i.test(src), `${lbl} must not contain literal assets/islands/hd/*.jpg`);
  }
  assert(labStateJs.includes('assets/islands/original/greengrassisle-location.webp') && labTeamUiJs.includes('isl.thumb || isl.image'), 'Lab island selector pills must use lightweight assets/islands/original/*.webp');

  // 5. Supabase SDK SW caching & early SW registration
  const cloudSyncDataJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'cloudSync', 'cloudSync_data.js'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
  const domUtilsJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'domUtils.js'), 'utf8');
  assert(cloudSyncDataJs.includes('supabase.min.js'), 'cloudSync_data.js must load explicit supabase.min.js URL');
  assert(swJs.includes('/npm/@supabase/supabase-js') && swJs.includes('mapFlagsApiToLocalRelPath'), 'sw.js must cache Supabase SDK and map flagsapi.com');
  assert(domUtilsJs.includes('DOMContentLoaded') && domUtilsJs.includes("document.readyState !== 'loading'"), 'domUtils.js must register Service Worker on DOMContentLoaded/immediate');

  // 6. Behavioral VM test for resolveLocalAssetUrl (desktop + /app/) & resolveOnlineFallbackUrl & handleAssetImageError
  const domSb = {
    window: { __DATA_BASE_PATH__: '../' },
    location: { pathname: '/pokemon-sleep-app/app/index.html', protocol: 'https:', href: 'https://s102213039.github.io/pokemon-sleep-app/app/index.html' },
    document: { readyState: 'loading', addEventListener() {} },
    navigator: {},
    URL,
    decodeURIComponent,
    module: { exports: {} }
  };
  domSb.global = domSb;
  vm.createContext(domSb);
  vm.runInContext(domUtilsJs, domSb);
  const { resolveLocalAssetUrl, resolveOnlineFallbackUrl } = domSb.module.exports;

  // /app/ relative & external resolution
  assert.strictEqual(resolveLocalAssetUrl('assets/ribbons/ribbon_lv1.png'), '../assets/ribbons/ribbon_lv1.webp');
  assert.strictEqual(resolveLocalAssetUrl('../assets/specialty/berry@2x.png'), '../assets/specialty/berry.webp');
  assert.strictEqual(resolveLocalAssetUrl("assets/items/king'srock.png"), '../assets/items/kingsrock.webp');
  assert.strictEqual(resolveLocalAssetUrl('https://flagsapi.com/TW/flat/64.png'), '../assets/flags/TW.webp');
  assert.strictEqual(resolveLocalAssetUrl('https://www.serebii.net/pokemonsleep/star.png'), '../assets/star.webp');
  assert.strictEqual(resolveLocalAssetUrl("https://www.serebii.net/pokemonsleep/meals/jigglypuff'sfruityflan.png"), '../assets/meals/jigglypuffsfruityflan.webp');

  // Bidirectional online fallback reverse map
  assert.strictEqual(resolveOnlineFallbackUrl('../assets/items/sunstone.webp'), 'https://www.serebii.net/itemdex/sprites/sunstone.png');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/items/kingsrock.webp'), "https://www.serebii.net/pokemonsleep/items/king'srock.png");
  assert.strictEqual(resolveOnlineFallbackUrl('assets/meals/jigglypuffsfruityflan.webp'), "https://www.serebii.net/pokemonsleep/meals/jigglypuff'sfruityflan.png");
  assert.strictEqual(resolveOnlineFallbackUrl('assets/meals/nerolisrestorativetea.webp'), "https://www.serebii.net/pokemonsleep/meals/neroli'srestorativetea.png");
  assert.strictEqual(resolveOnlineFallbackUrl('assets/islands/hd/oldgold.webp'), 'https://www.serebii.net/pokemonsleep/locations/oldgoldpowerplant.jpg');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/islands/hd/amber.webp'), 'https://www.serebii.net/pokemonsleep/locations/ambercanyon.jpg');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/flags/CN.webp'), 'https://flagsapi.com/CN/flat/64.png');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/star.webp'), 'https://www.serebii.net/pokemonsleep/star.png');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/ribbons/ribbon_lv4.webp'), 'https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/assets/ribbons/ribbon_lv4.png');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/specialty/skill.webp'), 'https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/assets/specialty/skill.png');
  assert.strictEqual(resolveOnlineFallbackUrl('assets/guide/standard_screenshot_guide.webp'), 'https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/assets/guide/standard_screenshot_guide.png');

  // Capture-phase 3-stage fallback & inline onerror dedup behavioral test (Desktop context)
  const deskDomSb = {
    window: { __DATA_BASE_PATH__: '' },
    location: { pathname: '/pokemon-sleep-app/index.html', protocol: 'https:', href: 'https://s102213039.github.io/pokemon-sleep-app/index.html' },
    document: { readyState: 'loading', addEventListener() {} },
    navigator: {},
    URL,
    decodeURIComponent,
    module: { exports: {} }
  };
  deskDomSb.global = deskDomSb;
  vm.createContext(deskDomSb);
  vm.runInContext(domUtilsJs, deskDomSb);
  const deskResolveLocal = deskDomSb.module.exports.resolveLocalAssetUrl;
  const deskResolveOnline = deskDomSb.module.exports.resolveOnlineFallbackUrl;

  const errSb = {
    window: { __DATA_BASE_PATH__: '', resolveLocalAssetUrl: deskResolveLocal, resolveOnlineFallbackUrl: deskResolveOnline, addEventListener() {} },
    document: { querySelectorAll: () => [], addEventListener() {} },
    navigator: { onLine: true },
    location: { href: 'https://s102213039.github.io/pokemon-sleep-app/index.html' },
    URL,
    Date,
    Promise,
    setTimeout: () => 1,
    clearTimeout: () => {},
    console
  };
  errSb.window.window = errSb.window;
  errSb.globalThis = errSb;
  vm.createContext(errSb);
  vm.runInContext(pokedexBaseJs, errSb);

  const imgSun = {
    tagName: 'IMG',
    src: 'assets/items/sunstone.webp',
    dataset: { orig: 'https://www.serebii.net/pokemonsleep/items/sunstone.png' },
    style: {},
    getAttribute(k) { return k === 'src' ? this.src : null; }
  };
  // Capture-phase error transitions local .webp -> Serebii itemdex sprite even when data-orig has stale /pokemonsleep/items/sunstone.png
  errSb.window.handleAssetImageError(imgSun, { type: 'error' });
  assert.strictEqual(imgSun.src, 'https://www.serebii.net/itemdex/sprites/sunstone.png', 'sunstone.webp must fall back to Serebii itemdex sprite even with stale data-orig');
  // Duplicate inline call on same tick must be ignored (no premature SVG degradation)
  errSb.window.handleAssetImageError(imgSun);
  assert.strictEqual(imgSun.src, 'https://www.serebii.net/itemdex/sprites/sunstone.png', 'Duplicate inline onerror on same tick must be deduplicated');
  // Subsequent real online failure degrades cleanly to DEFAULT_SVG_ICON while preserving retrySrc
  delete imgSun.__pkCaptureHandledSrc;
  errSb.window.handleAssetImageError(imgSun, { type: 'error' });
  assert(imgSun.src.startsWith('data:image/svg+xml'), 'Online fallback failure must degrade to DEFAULT_SVG_ICON');
  assert.strictEqual(imgSun.dataset.retrySrc, 'assets/items/sunstone.webp', 'retrySrc must preserve local .webp path');

  // External-origin failure -> Stage 1 local .webp -> Stage 2 must NOT retry already-failed external URL
  const imgExt = {
    tagName: 'IMG',
    src: 'https://www.serebii.net/pokemonsleep/pokemon/icon/025.png',
    dataset: {},
    style: {},
    getAttribute(k) { return k === 'src' ? this.src : null; }
  };
  errSb.window.handleAssetImageError(imgExt, { type: 'error' });
  assert.strictEqual(imgExt.src, 'assets/pokemon/icon/025.webp', 'Failed external URL must switch to local .webp on Stage 1');
  delete imgExt.__pkCaptureHandledSrc;
  errSb.window.handleAssetImageError(imgExt, { type: 'error' });
  assert(imgExt.src.startsWith('data:image/svg+xml'), 'If local .webp also fails after external already failed, must degrade directly to SVG without retrying same external URL');

  // mapExternalToLocalAsset must upgrade local assets/*.png -> .webp
  assert.strictEqual(errSb.window.mapExternalToLocalAsset('assets/ribbons/ribbon_lv1.png'), 'assets/ribbons/ribbon_lv1.webp', 'mapExternalToLocalAsset must upgrade local PNG paths to WebP');

  // Reused modal/scene <img> state resets & no conflicting avatarImg.onerror override
  assert(!boxFormJs.includes('avatarImg.onerror = () =>'), 'box_modal_form.js must not override online fallback with inline avatarImg.onerror');
  assert(boxFormJs.includes('delete avatarImg.dataset.fb') && boxFormJs.includes('delete avatarImg.dataset.retrySrc'), 'box_modal_form.js must reset fallback dataset on avatar reuse');
  const wikiItemModalJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_item_modal.js'), 'utf8');
  const wikiCampsIslandJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_camps_island.js'), 'utf8');
  assert(wikiItemModalJs.includes('delete iconEl.dataset.fb') && wikiItemModalJs.includes('delete iconEl.dataset.retrySrc'), 'wiki_item_modal.js must reset fallback dataset on item reuse');
  assert(wikiCampsIslandJs.includes('delete img.dataset.fb') && wikiCampsIslandJs.includes('fetchpriority="high"'), 'wiki_camps_island.js must reset fallback dataset on island switch and mark scene fetchpriority="high"');
  assert(labTeamUiJs.includes('class="lab-island-circle-img"') && labTeamUiJs.includes('background-color:${isl.color};'), 'lab_team_ui.js must render <img> inside .lab-island-circle-btn for unified online fallback + color backing');

  // Previously-missed source modules must resolve icons through resolveLocalAssetUrl
  for (const rel of [
    'js/modules/pokedex/pokedex_calc.js',
    'js/modules/pokedex/pokedex_skills.js',
    'js/modules/lab/lab_compare.js',
    'js/modules/lab/lab_growth.js',
    'js/modules/lab/lab_team_picker.js',
    'js/modules/wiki/wiki_calculators.js',
    'js/modules/wiki/wiki_render_ladder_tail.js',
    'js/modules/wiki/wiki_render_skills.js',
    'js/modules/wiki/wiki_skill_ladder.js',
    'js/modules/wiki/wiki_skill_ladder_render.js'
  ]) {
    const src = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    assert(src.includes('resolveLocalAssetUrl'), `${rel} must resolve static asset URLs via resolveLocalAssetUrl`);
  }

  // 7. Full WebP parity across all 12 static asset categories
  const webpDirs = [
    ['berries', '.png'],
    ['ingredients', '.png'],
    ['ribbons', '.png'],
    ['meals', '.png'],
    ['items', '.png'],
    ['islands/hd', '.jpg'],
    ['islands/original', '.jpg'],
    ['flags', '.png']
  ];
  for (const [relDir, ext] of webpDirs) {
    const dirAbs = path.join(ROOT_DIR, 'assets', relDir);
    const srcs = fs.readdirSync(dirAbs).filter(f => f.toLowerCase().endsWith(ext));
    assert(srcs.length > 0, `assets/${relDir} must have ${ext} sources`);
    for (const s of srcs) {
      const wp = path.join(dirAbs, s.slice(0, -ext.length) + '.webp');
      assert(fs.existsSync(wp) && fs.statSync(wp).size > 0, `Missing WebP sibling: assets/${relDir}/${path.basename(wp)}`);
    }
  }
  for (const sp of ['all', 'berry', 'ingredient', 'skill']) {
    const wp = path.join(ROOT_DIR, 'assets', 'specialty', `${sp}.webp`);
    assert(fs.existsSync(wp) && fs.statSync(wp).size > 0, `Missing assets/specialty/${sp}.webp`);
  }
  assert(fs.existsSync(path.join(ROOT_DIR, 'assets', 'star.webp')), 'Missing assets/star.webp');
  assert(fs.existsSync(path.join(ROOT_DIR, 'assets', 'guide', 'standard_screenshot_guide.webp')), 'Missing assets/guide/standard_screenshot_guide.webp');
  for (const code of ['TW', 'CN', 'US']) {
    assert(fs.existsSync(path.join(ROOT_DIR, 'assets', 'flags', `${code}.png`)) && fs.existsSync(path.join(ROOT_DIR, 'assets', 'flags', `${code}.webp`)), `Missing flag PNG/WebP for ${code}`);
  }
});

check('Zero Emoji & Zero Decorative Glyphs compliance in all modified R1-R5 & M2 files', () => {
  const emojiRe = /[\u{1F300}-\u{1FAFF}\u23F1\u2605\u2606\u2B50\u2728\u2764\uFE0F\u20E3]/u;
  const glyphRe = /[★☆]|\[★\]|\[☆\]|\[\*\]|\[\+\]|\[#\]/;
  const files = [
    'index.html',
    'app/index.html',
    'js/modules/pokedex/pokedex_overlay.js',
    'js/modules/pokedex/pokedex_filters.js',
    'js/modules/pokedex/pokedex_nav.js',
    'js/modules/box/box_storage_crud.js',
    'js/modules/wiki/wiki_nav_ctrl.js',
    'js/modules/wiki/wiki_ladder_top_recipes.js',
    'js/modules/wiki/wiki_ladder_recipes.js',
    'js/modules/wiki/wiki_ladder_modal.js',
    'js/modules/wiki/wiki_calculators.js',
    'js/modules/wiki/wiki_events.js',
    'js/modules/wiki/wiki_camps_islands_ex.js',
    'js/modules/wiki/wiki_camps_islands_std.js',
    'js/modules/wiki/wiki_camps_config.js',
    'js/modules/wiki/wiki_render_ladder_tail.js',
    'js/modules/wiki/wiki_render_ladder.js',
    'js/modules/wiki/wiki_items.js',
    'js/modules/wiki/wiki_item_modal.js',
    'js/modules/wiki/wiki_render_subskills.js',
    'js/modules/wiki/wiki_render_layout.js',
    'js/modules/wiki/wiki_main.js',
    'js/core/i18n/i18n_entities_items.js',
    'js/core/i18n/i18n_entities.js',
    'js/core/i18n/i18n_icons_names.js',
    'js/core/i18n/i18n_translate_en.js',
    'js/core/i18n/i18n_shell_settings.js',
    'js/core/i18n/i18n_shell_hydrate.js',
    'js/core/i18n/i18n_core.js',
    ...CSS_MODULES.map(m => 'css/' + m),
    'css/styles.css'
  ];
  for (const rel of files) {
    const txt = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    assert(!emojiRe.test(txt), `${rel} contains prohibited emoji`);
    assert(!glyphRe.test(txt), `${rel} contains prohibited decorative star/glyph symbol`);
  }
});

check('Perf-5: Consolidated boot-core, lazy wiki/i18n/modal chunks, @2x.webp siblings, and SW core precache', () => {
  // 1. Exactly 3 <script defer> tags in index.html & app/index.html
  for (const [label, html] of [['index.html', indexHtml], ['app/index.html', appHtml]]) {
    const deferScripts = html.match(/<script\s+[^>]*defer[^>]*>/gi) || [];
    assert.strictEqual(deferScripts.length, 3, `${label} must have exactly 3 <script defer> tags (found ${deferScripts.length})`);
    assert(html.includes('i18n.zh-TW.min.js?v='), `${label} must load i18n.zh-TW.min.js`);
    assert(html.includes('boot-core.min.js?v='), `${label} must load boot-core.min.js`);
    assert(html.includes('app.min.js?v='), `${label} must load app.min.js`);
    assert(html.includes('window.__WIKI_LAZY_CHUNKS__'), `${label} must configure window.__WIKI_LAZY_CHUNKS__`);
    assert(html.includes('modals-shared.min.css?v='), `${label} must configure modals-shared.min.css in __LAZY_CSS_BUNDLES__`);
  }

  // 2. All split production bundles exist and wiki.min.js excludes static camps/skill_ladder data
  const requiredBundles = [
    'js/core/boot-core.min.js',
    'js/core/i18n.items.min.js',
    'js/core/i18n.shells.min.js',
    'js/data/wiki_camps_data.min.js',
    'js/data/wiki_skill_ladder_data.min.js',
    'css/modals-shared.min.css'
  ];
  for (const rel of requiredBundles) {
    assert(fs.existsSync(path.join(ROOT_DIR, rel)), `Missing production bundle: ${rel}`);
  }
  const wikiMin = fs.readFileSync(path.join(ROOT_DIR, 'js/modules/wiki.min.js'), 'utf8');
  assert(!wikiMin.includes('Taupe Hollow'), 'wiki.min.js must not inline ISLANDS_STD_DATA (Taupe Hollow)');
  assert(!wikiMin.includes('Greengrass Isle EX'), 'wiki.min.js must not inline ISLAND_EXPERT_MODES');

  // 3. VM runtime hydration test for wiki split chunks
  const campsMin = fs.readFileSync(path.join(ROOT_DIR, 'js/data/wiki_camps_data.min.js'), 'utf8');
  const skillLadderMin = fs.readFileSync(path.join(ROOT_DIR, 'js/data/wiki_skill_ladder_data.min.js'), 'utf8');
  const wikiSandbox = {
    window: {},
    document: { body: { classList: { contains: () => false } }, getElementById: () => null, querySelectorAll: () => [] },
    localStorage: { getItem: () => null, setItem: () => {} },
    console
  };
  wikiSandbox.window = wikiSandbox;
  wikiSandbox.globalThis = wikiSandbox;
  vm.createContext(wikiSandbox);
  vm.runInContext(wikiMin, wikiSandbox);
  assert.strictEqual(wikiSandbox.WikiDB.ISLANDS_DATA.length, 2, 'Before camps chunk loads, ISLANDS_DATA has only base 2 islands');
  vm.runInContext(campsMin, wikiSandbox);
  assert(wikiSandbox.WikiDB.ISLANDS_DATA.length >= 7, 'After camps chunk loads, ISLANDS_DATA hydrates all 7+ islands');
  assert(wikiSandbox.WikiDB.ISLANDS_DATA[0].expertMode && wikiSandbox.WikiDB.ISLANDS_DATA[0].expertMode.name_en === 'Greengrass Isle EX', 'Greengrass EX mode hydrated');
  vm.runInContext(skillLadderMin, wikiSandbox);
  assert(Array.isArray(wikiSandbox.POKEMON_SKILLS_BASELINE_DATA) && wikiSandbox.POKEMON_SKILLS_BASELINE_DATA.length >= 240, 'Skill ladder baseline data hydrated');

  // 4. All 4 specialty @2x.webp siblings exist and are smaller than @2x.png
  for (const stem of ['all', 'berry', 'ingredient', 'skill']) {
    const pngPath = path.join(ROOT_DIR, 'assets/specialty', `${stem}@2x.png`);
    const webpPath = path.join(ROOT_DIR, 'assets/specialty', `${stem}@2x.webp`);
    assert(fs.existsSync(webpPath), `Missing WebP sibling: ${stem}@2x.webp`);
    assert(fs.statSync(webpPath).size < fs.statSync(pngPath).size, `${stem}@2x.webp must be smaller than ${stem}@2x.png`);
  }

  // 5. sw.js precaches core critical assets with stamped 8-char SHA-256 versions & serves .webmanifest from STATIC_CACHE_NAME
  const swJs = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
  assert(swJs.includes('CORE_PRECACHE_URLS'), 'sw.js must define CORE_PRECACHE_URLS');
  assert(swJs.includes(".endsWith('.webmanifest')"), 'sw.js isStaticHeavyAsset must serve precached .webmanifest offline');
  assert(/\.\/css\/core-desktop\.min\.css\?v=[0-9a-f]{8}/.test(swJs), 'sw.js must stamp core-desktop.min.css hash');
  assert(/\.\/css\/core-mobile\.min\.css\?v=[0-9a-f]{8}/.test(swJs), 'sw.js must stamp core-mobile.min.css hash');
  assert(/\.\/js\/core\/boot-core\.min\.js\?v=[0-9a-f]{8}/.test(swJs), 'sw.js must stamp boot-core.min.js hash');
  assert(/\.\/js\/modules\/app\.min\.js\?v=[0-9a-f]{8}/.test(swJs), 'sw.js must stamp app.min.js hash');

  // 6. Split CSS cascade & utility-class ownership guards (no mobile @media inversion or evicted utility classes)
  const coreDeskCss = fs.readFileSync(path.join(ROOT_DIR, 'css/core-desktop.min.css'), 'utf8');
  const coreMobCss = fs.readFileSync(path.join(ROOT_DIR, 'css/core-mobile.min.css'), 'utf8');
  const modalsCss = fs.readFileSync(path.join(ROOT_DIR, 'css/modals-shared.min.css'), 'utf8');
  const tabBoxCss = fs.readFileSync(path.join(ROOT_DIR, 'css/tab-box.min.css'), 'utf8');
  const tabRecipesCss = fs.readFileSync(path.join(ROOT_DIR, 'css/tab-recipes.min.css'), 'utf8');
  const tabNewsCss = fs.readFileSync(path.join(ROOT_DIR, 'css/tab-news.min.css'), 'utf8');
  assert(coreDeskCss.includes('.app-footer-sync-note') && coreMobCss.includes('.app-footer-sync-note'), 'core CSS must retain .app-footer-sync-note');
  assert(tabRecipesCss.includes('.recipe-search-box-full'), 'tab-recipes.min.css must include .recipe-search-box-full');
  assert(tabNewsCss.includes('.news-loading-placeholder'), 'tab-news.min.css must include .news-loading-placeholder');
  const boxModalBaseIdx = tabBoxCss.indexOf('.box-modal-backdrop{');
  const boxModalMediaMatch = /@media\s*\(max-width:\s*768px\)\s*\{\s*\.box-modal-backdrop\{/.exec(tabBoxCss);
  assert(boxModalBaseIdx >= 0 && boxModalMediaMatch && boxModalMediaMatch.index > boxModalBaseIdx, 'tab-box.min.css must place @media (max-width:768px) .box-modal-backdrop after base rule');
  const settingsGridBaseIdx = modalsCss.indexOf('.theme-picker-grid{');
  const settingsGridMediaIdx = modalsCss.lastIndexOf('.theme-picker-grid,.lang-switcher-row{grid-template-columns:1fr');
  assert(settingsGridBaseIdx >= 0 && settingsGridMediaIdx > settingsGridBaseIdx, 'modals-shared.min.css must place @media (max-width:768px) .theme-picker-grid after base rule');

  // 7. Cross-bundle cold-start CSS ownership & modal specificity isolation guards
  const tabWikiCss = fs.readFileSync(path.join(ROOT_DIR, 'css/tab-wiki.min.css'), 'utf8');
  for (const [name, css] of [['core-desktop.min.css', coreDeskCss], ['core-mobile.min.css', coreMobCss]]) {
    for (const sel of [
      '.header-auth-btn', '.sync-dot', '.box-toast-container', '.box-toast-item',
      '.specialty-icon', '.text-muted', '.pokedex-evo-item-btn',
      '#pokedex-detail-modal .pokedex-modal-body', '#pokedex-detail-modal .pokedex-modal-header',
      '#pokedex-detail-modal .pokedex-modal-close-btn', '#pokedex-detail-modal .pokedex-controls-container',
      '#pokedex-detail-modal .box-mainskill-name-badge'
    ]) {
      assert(css.includes(sel), `${name} must self-contain ${sel} before lazy tab bundles load`);
    }
  }
  for (const sel of [
    '.cloud-auth-backdrop', '.cloud-auth-dialog', '.cloud-auth-header',
    '.cloud-auth-input', '.cloud-auth-btn', '.auth-status-card', '.box-btn-cloud-sync'
  ]) {
    assert(modalsCss.includes(sel), `modals-shared.min.css must self-contain ${sel}`);
  }
  assert(tabNewsCss.includes('.news-timeline-container{'), 'tab-news.min.css must own .news-timeline-container');
  assert(!tabBoxCss.includes('.news-timeline-container{'), 'tab-box.min.css must not own .news-timeline-container');
  assert(tabWikiCss.includes('.wiki-two-col-grid .wiki-data-table th'), 'tab-wiki.min.css must own H5 .wiki-two-col-grid table rules');
  assert(!tabNewsCss.includes('.wiki-two-col-grid'), 'tab-news.min.css must not contain stray .wiki-two-col-grid rules');
  assert(tabWikiCss.includes('#wiki-item-detail-modal .wiki-item-modal-dialog'), 'tab-wiki.min.css must scope #wiki-item-detail-modal .wiki-item-modal-dialog against tab-box override');
  assert(tabWikiCss.includes('#wiki-item-detail-modal .wiki-item-modal-header'), 'tab-wiki.min.css must scope #wiki-item-detail-modal .wiki-item-modal-header against tab-box override');
  assert(tabWikiCss.includes('#wiki-item-detail-modal .wiki-item-modal-body'), 'tab-wiki.min.css must scope #wiki-item-detail-modal .wiki-item-modal-body against tab-box override');
  assert(coreDeskCss.includes('.sidebar-2col-tags{') && coreMobCss.includes('.sidebar-2col-tags{'), 'core CSS bundles must own .sidebar-2col-tags base grid rule');
  assert(!tabRecipesCss.includes('.sidebar-2col-tags{'), 'tab-recipes.min.css must not duplicate/override .sidebar-2col-tags');
  assert(coreDeskCss.includes('#pokedex-detail-modal .pokedex-strategy-card .strategy-item'), 'core CSS must self-contain #pokedex-detail-modal .pokedex-strategy-card .strategy-item');
  assert(coreDeskCss.includes('#pokedex-detail-modal .pokedex-modal-title'), 'core CSS must scope #pokedex-detail-modal .pokedex-modal-title against tab-box override');
  assert(coreDeskCss.includes('body:not(.mobile-h5-app) #pokedex-detail-modal .box-subskill-slots-row .box-subskill-slot-btn'), 'core CSS must self-contain desktop borderless subskill slots for #pokedex-detail-modal');
  assert(coreMobCss.includes('.mobile-h5-app #pokedex-detail-modal .pokedex-level-header-left .box-form-label.pokedex-level-label'), 'core-mobile.min.css must isolate #pokedex-detail-modal H5 level label width');
  const pokedexModalJs = fs.readFileSync(path.join(ROOT_DIR, 'js/modules/pokedex/pokedex_modal.js'), 'utf8');
  assert(!pokedexModalJs.includes('mobile-box-sheet'), 'pokedex_modal.js must not attach tab-box-owned .mobile-box-sheet class to #pokedex-detail-modal');
  const pokedexCalcJs = fs.readFileSync(path.join(ROOT_DIR, 'js/modules/pokedex/pokedex_calc.js'), 'utf8');
  assert(pokedexCalcJs.includes('function openPokedexEvoItemModal') && pokedexCalcJs.includes("window.ensureTabModules('wiki')") && pokedexCalcJs.includes("window.loadLazyCssForTab('wiki')"), 'pokedex_calc.js must lazy-load wiki JS+CSS before opening evolution item detail modal');
});

console.log('\n======================================================');
console.log(`  R1-R5 Theme/PWA/CSS Suite: ${passed} / ${passed + failed} Passed (${failed} Failed)`);
console.log('======================================================');
if (failed > 0) process.exit(1);
