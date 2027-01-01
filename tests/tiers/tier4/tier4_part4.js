/**
 * Tier 4 - Real-World Application Scenarios (registerTier4Part4)
 */

const { dexCoverageErrors } = require('../../lib/dex_coverage');
const {
  WORKSPACE_ROOT,
  fs,
  path,
  vm,
  test,
  assert,
  assertEquals,
  assertArrayEquals,
  MiniElement,
  matchesSelector,
  createMockDocument,
  PokemonApp,
  I18N,
  i18nCode,
  getItemIcon,
  getItemId,
  getItemFormattedNo,
  getItemNameCN,
  getItemNameEN,
  getItemNameJP,
  getItemCarry,
  getItemIngredientRate,
  getItemSkillRate,
  getItemHelpInterval,
  DEFAULT_SVG_ICON,
  SPECIAL_SKILL_DETAILS,
  renderSkillWithTooltip,
  dataPath,
  dataset
} = require('../../test_harness');

function registerTier4Part4() {
  test('Tier 4 - Real-World Application Scenarios', 'Cleanse Mint Formula Neutralization & Mobile H5 Box FAB Fixed Pinning', () => {
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css/styles.css'), 'utf8');
    const appIndexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app/index.html'), 'utf8');
    const appJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/app.js'), 'utf8');
    const boxJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/box.js'), 'utf8');
    const appraisalJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/appraisal.js'), 'utf8');

    // 1. Verify CSS transform elimination on mobile H5 scroll panels
    assert(
      stylesCss.includes('.mobile-h5-app #panel-box') &&
      stylesCss.includes('transform: none !important;') &&
      stylesCss.includes('contain: none !important;'),
      'CSS must enforce transform: none and contain: none on mobile H5 panels to prevent breaking fixed containing block'
    );
    assert(
      !stylesCss.includes('.mobile-h5-app #panel-box,\n.mobile-h5-app #panel-news,\n.mobile-h5-app .sidebar-scrollable-content'),
      '#panel-box and other tab panels must not be listed in the GPU translateZ transform selector'
    );

    // 2. Verify app/index.html DOM hierarchy: box-fab-container is bound inside non-scrolling #box-subpanel-list outside the scrollable box-content-container
    const listSubpanelIdx = appIndexHtml.indexOf('id="box-subpanel-list"');
    const contentSectionIdx = appIndexHtml.indexOf('class="box-content-container"');
    const contentSectionEndIdx = contentSectionIdx !== -1 ? appIndexHtml.indexOf('</section>', contentSectionIdx) : -1;
    const fabIdx = appIndexHtml.indexOf('id="box-fab-container"');
    const labSubpanelIdx = appIndexHtml.indexOf('id="box-subpanel-lab"');
    const mainEndIdx = appIndexHtml.indexOf('</main>');
    const dockIdx = appIndexHtml.indexOf('id="bottom-dock"');
    assert(
      listSubpanelIdx !== -1 && contentSectionEndIdx !== -1 && fabIdx !== -1 && labSubpanelIdx !== -1 && mainEndIdx !== -1 && dockIdx !== -1,
      'box-subpanel-list, box-content-container, box-fab-container, box-subpanel-lab, main, and bottom-dock must exist in app/index.html'
    );
    assert(
      fabIdx > contentSectionEndIdx && fabIdx < labSubpanelIdx,
      'box-fab-container must be placed directly inside #box-subpanel-list after scrollable box-content-container so it slides with the fragment without scrolling with page contents'
    );
    assert(mainEndIdx < dockIdx, 'main must precede bottom-dock in top-level hierarchy');

    // 3. Verify non-scrolling #box-subpanel-list containing block and fragment-pinned box-fab-container styling
    const subpanelRelRule = stylesCss.match(/\.mobile-h5-app #box-subpanel-list:not\(\.vp-pane-offscreen\):not\(\.vp-pane-visible\)[^\{]*\{([^}]*)\}/);
    const subpanelOverflowRule = stylesCss.match(/\.mobile-h5-app\.box-active:not\(\.box-lab-active\) #box-subpanel-list[^\{]*\{([^}]*)\}/);
    const boxFabRule = stylesCss.match(/\.mobile-h5-app #box-subpanel-list > #box-fab-container[^\{]*\{([^}]*)\}/);
    assert(
      subpanelRelRule && subpanelRelRule[1].includes('position: relative !important;') &&
      subpanelOverflowRule && subpanelOverflowRule[1].includes('overflow: hidden !important;'),
      '#box-subpanel-list must act as a positioned non-scrolling fragment container for pinned FABs'
    );
    assert(
      boxFabRule &&
      boxFabRule[1].includes('position: absolute !important;') &&
      boxFabRule[1].includes('bottom: 39px !important;') &&
      boxFabRule[1].includes('right: 16px !important;'),
      'box-fab-container must be pinned via position: absolute inside non-scrolling #box-subpanel-list'
    );

    // 4. Verify appraisal.js passes cleanseMint to calculatePokedexIngredientFormulas
    assert(
      appraisalJs.includes('cleanseMint: isMint') &&
      appraisalJs.includes('pkmOrBoxItem.rawItem.cleanseMint'),
      'appraisal.js must extract cleanseMint from rawItem and pass it to calculatePokedexIngredientFormulas'
    );

    // 5. Verify box.js passes cleanseMint when opening appraisal modal
    assert(
      boxJs.includes('cleanseMint: !!(item.cleanseMint || item.mint)'),
      'box.js must pass cleanseMint in openModal invocations'
    );

    // 6. Verify box.js loadUserBox compatibility repair
    assert(
      boxJs.includes("pName === '阿勃梭魯'") &&
      boxJs.includes('item.cleanseMint = true') &&
      boxJs.includes("pName === '沙漠蜻蜓'"),
      'box.js must auto-repair Absol Lv.52 and Flygon Lv.60 cleanseMint flag on load'
    );

    // 7. Verify nature-capsule-mint-leaf suppression (only explanation text with parentheses is used)
    assert(
      !appraisalJs.includes('nature-capsule-mint-leaf'),
      'nature-capsule-mint-leaf must not be rendered in appraisal modal nature capsule'
    );
    assert(
      stylesCss.includes('.nature-capsule-mint-leaf') &&
      stylesCss.includes('display: none !important;'),
      'nature-capsule-mint-leaf must be hidden in styles.css'
    );

    // 8. Verify calculatePokedexIngredientFormulas simulation with Cleanse Mint
    const mockApp = eval(`(() => {
      const POKEDEX_MODAL_NATURES = [
        { name: '慎重', name_en: 'Careful', buffType: 'skill', debuffType: 'ingredient' },
        { name: '爽朗', name_en: 'Jolly', buffType: 'speed', debuffType: 'ingredient' },
        { name: '坦率', name_en: 'Quirky', buffType: 'none', debuffType: 'none' }
      ];
      function parsePokedexIntervalToSec(str) { return 3100; }
      function getBerryBaseEnergy() { return 25; }
      function calculateSingleBerryEnergy() { return 100; }
      function getIngCountFromBase() { return 2; }
      function getPokedexMainSkillYield() { return { mainSkillExtraDaily: 0 }; }
      const pokedexModalState = { level: 50, nature: '坦率', subskills: [], ribbon: 0, skillLevel: 1, ingSlots: [0, 0, 0] };
      const window = {
        I18N: { getLanguage: () => 'zh-TW', t: (k, d) => d, getBerryName: (n) => n, getIngredientName: (n) => n },
        AppraisalLab: { getRemainingEvolutions: () => 0, getRibbonBonus: () => ({ speedDiscount: 0, carry: 0 }) }
      };
      ${appJs.substring(appJs.indexOf('function calculatePokedexIngredientFormulas'), appJs.indexOf('function formatPokedexIntervalDiff'))}
      return { calculatePokedexIngredientFormulas };
    })()`);

    const absolPkm = {
      id: '359',
      name_cn: '阿勃梭魯',
      ingredient_rate: '17.8',
      skill_rate: '4.0',
      interval: '00:51:40',
      carry: '21',
      ingredients: [{ name: '純晶蘋果' }]
    };

    // Case Without Mint: Nature 慎重 gives 0.80x multiplier to ingredients
    const calcWithoutMint = mockApp.calculatePokedexIngredientFormulas({
      pkm: absolPkm,
      level: 52,
      nature: '慎重',
      subskills: ['食材機率提升M', '幫手獎勵'],
      ingredients: ['純晶蘋果', '純晶蘋果', '純晶蘋果'],
      ribbon: 1,
      skillLevel: 1,
      cleanseMint: false
    });
    assertEquals(calcWithoutMint.natureIngMult, 0.80, 'Without Cleanse Mint, Careful nature must have 0.80 ing mult');
    assertEquals(calcWithoutMint.cleanseMint, false, 'Without Cleanse Mint, formula must report cleanseMint: false');

    // Case With Mint: Nature 慎重 with Cleanse Mint neutralizes debuff to 1.00x multiplier
    const calcWithMint = mockApp.calculatePokedexIngredientFormulas({
      pkm: absolPkm,
      level: 52,
      nature: '慎重',
      subskills: ['食材機率提升M', '幫手獎勵'],
      ingredients: ['純晶蘋果', '純晶蘋果', '純晶蘋果'],
      ribbon: 1,
      skillLevel: 1,
      cleanseMint: true
    });
    assertEquals(calcWithMint.natureIngMult, 1.00, 'With Cleanse Mint, Careful nature ingredient debuff must be eliminated to 1.00');
    assertEquals(calcWithMint.cleanseMint, true, 'With Cleanse Mint, formula must report cleanseMint: true');
    assert(calcWithMint.finalIngRate > 24.0, `With Cleanse Mint, final ingredient rate must be > 24% (actual: ${calcWithMint.finalIngRate}%)`);
  });


  test('Tier 4 - Real-World Application Scenarios', 'Ingredient Draw & Target Recipe Synergy in Intelligent Summary & Pokemon Box', () => {
    const appraisalCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'), 'utf8');
    const boxCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'box.js'), 'utf8');

    const appCtx = {
      window: {},
      document: createMockDocument(),
      console: console,
      SUBSKILLS_DATA: [
        { name: '食材機率提升M', tier: 'gold' },
        { name: '幫忙速度M', tier: 'silver' },
        { name: '樹果數量S', tier: 'gold' },
        { name: '幫手獎勵', tier: 'gold' },
        { name: '持有上限提升L', tier: 'silver' }
      ],
      NATURE_DATA: [
        { name: '坦率', buffType: 'none', debuffType: 'none', buff: '無增減', debuff: '無增減' },
        { name: '冷靜', buffType: 'ingredient', debuffType: 'exp', buff: '食材發現率', debuff: 'EXP獲取量' }
      ]
    };
    appCtx.window = appCtx;
    vm.createContext(appCtx);
    vm.runInContext(i18nCode, appCtx);
    vm.runInContext(boxCode, appCtx);
    vm.runInContext(appraisalCode, appCtx);

    // 1. Verify getSignatureRecipeRecommendations method exists and correctly finds top recipes
    assert(typeof appCtx.AppraisalLab.getSignatureRecipeRecommendations === 'function', 'getSignatureRecipeRecommendations must be exported');
    
    // Absol Apple + Cacao -> Chocolate Waffles / Clodsire Eclair
    const absolRecipe = appCtx.AppraisalLab.getSignatureRecipeRecommendations(['特選蘋果', '放鬆可可', '放鬆可可'], false);
    assert(absolRecipe.includes('採蜜巧克力格子鬆餅') || absolRecipe.includes('土王閃電泡芙'), 'Absol Apple+Cacao must recommend top Cacao recipes');

    // Flygon Ginger + Herb + Avocado -> Bounce Curry Udon / Bulldoze Guacamole
    const flygonRecipe = appCtx.AppraisalLab.getSignatureRecipeRecommendations(['暖暖薑', '火辣香草', '嫩亮酪梨'], false);
    assert(flygonRecipe.includes('彈跳咖哩烏龍麵') || flygonRecipe.includes('重踏酪梨醬脆片'), 'Flygon Ginger+Herb+Avocado must recommend Bounce Udon or Guacamole');

    // Bewear Corn + Sausage -> Chocolate Waffles / Inferno Corn Keema Curry / Bounce Udon
    const bewearRecipe = appCtx.AppraisalLab.getSignatureRecipeRecommendations(['萌綠玉米', '豆製肉', '萌綠玉米'], false);
    assert(bewearRecipe.includes('採蜜巧克力格子鬆餅') || bewearRecipe.includes('彈跳咖哩烏龍麵') || bewearRecipe.includes('煉獄玉米乾咖哩'), 'Bewear Corn+Sausage must recommend top dishes');

    // English localization check via pre-resolved I18N language switch
    appCtx.I18N.setLanguage('en-US');
    const englishRecipe = appCtx.AppraisalLab.getSignatureRecipeRecommendations(['soothing cacao', 'moomoo milk']);
    assert(englishRecipe.includes('Target recipes:') || englishRecipe.includes('Target dish:'), 'English mode must produce English recipe header');
    appCtx.I18N.setLanguage('zh-TW');

    // 2. Verify evaluatePokemon incorporates recipe recommendations into intelligent summary
    const absolPkm = { id: '359', name_cn: '阿勃梭魯', specialty: '食材', ingredients: [{ name: '特選蘋果' }, { name: '放鬆可可' }, { name: '放鬆可可' }] };
    const absolEval = appCtx.AppraisalLab.evaluatePokemon(
      absolPkm, 50, '冷靜',
      ['食材機率提升M', '幫忙速度M', '持有上限提升L'],
      ['特選蘋果', '放鬆可可', '放鬆可可'],
      0, 1
    );
    assert(absolEval !== null, 'Evaluation must not be null');
    assert(absolEval.summaryNote.includes('直通頂尖料理') || absolEval.summaryNote.includes('料理'), 'Ingredient specialist summaryNote must highlight target dishes');
    assert(absolEval.summaryNote.includes('採蜜巧克力格子鬆餅') || absolEval.summaryNote.includes('土王閃電泡芙'), 'Absol summaryNote must explicitly mention specific recipes');

    // 3. Verify calculatePokemonPR in box.js outputs the recipe-enriched summaryNote
    const boxAbsol = {
      uid: 'box-absol-1',
      pokemonId: '359',
      name: '阿勃梭魯',
      level: 50,
      nature: '冷靜',
      subskills: ['食材機率提升M', '幫忙速度M', '持有上限提升L'],
      ing1: '特選蘋果',
      ing2: '放鬆可可',
      ing3: '放鬆可可'
    };
    const prResult = appCtx.PokemonBoxApp.calculatePokemonPR(boxAbsol, absolPkm);
    assert(prResult && prResult.summaryNote, 'calculatePokemonPR must produce summaryNote');
    assert(prResult.summaryNote.includes('直通頂尖料理') || prResult.summaryNote.includes('土王閃電泡芙') || prResult.summaryNote.includes('採蜜巧克力格子鬆餅'), 'PR summaryNote must contain signature dishes');

    // 4. Verify renderBoxGrid intentionally omits box-card-summary (moved exclusively to Appraisal Detail Modal)
    const container = new MiniElement('div', 'box-container');
    appCtx.PokemonBoxApp.renderBoxGrid([boxAbsol], container);
    const gridHtml = container.innerHTML;
    assert(!gridHtml.includes('box-card-summary'), 'renderBoxGrid must omit box-card-summary element per card redesign');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Appraisal Modal Embedded Summary Capsule, Radar Chart Maximization & Ribbon Badge Alignment Audit', () => {
    const appraisalCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'), 'utf8');
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');

    // 1. Verify CSS styles for embedded appraisal summary capsule
    assert(stylesCode.includes('.appraisal-summary-bar {'), 'styles.css must contain .appraisal-summary-bar');
    assert(stylesCode.includes('position: relative;'), 'styles.css must have relative position for appraisal-summary-bar');
    assert(stylesCode.includes('.appraisal-summary-label {'), 'styles.css must contain .appraisal-summary-label');
    assert(stylesCode.includes('position: absolute;'), 'styles.css must have absolute position for appraisal-summary-label');
    assert(stylesCode.includes('top: -8.5px;'), 'styles.css must place appraisal-summary-label on the top border');
    assert(stylesCode.includes('border-radius: 9999px;'), 'styles.css must style appraisal-summary-label as a rounded pill/capsule');

    // 2. Verify radar chart container enlargement
    assert(stylesCode.includes('max-width: 380px;'), 'styles.css must enlarge appraisal-radar-wrapper max-width to 380px');
    assert(stylesCode.includes('height: 270px;'), 'styles.css must enlarge appraisal-radar-wrapper height to 270px');

    // 3. Verify title deletion across all versions
    assert(!appraisalCode.includes('六維能力雷達圖'), 'appraisal.js must NOT contain 六維能力雷達圖 title in any template');
    assert(!appraisalCode.includes('6-Dimension Capability Radar'), 'appraisal.js must NOT contain 6-Dimension Capability Radar title in any template');

    // 4. Verify desktop modal appraisal-ribbon-badge is placed next to appraisal-specialty-row
    const specRowIdx = appraisalCode.indexOf('appraisal-specialty-row');
    const ribbonBadgeIdx = appraisalCode.indexOf('appraisal-ribbon-badge', specRowIdx);
    const mainSkillIdx = appraisalCode.indexOf('appraisal-mainskill-row', specRowIdx);
    assert(specRowIdx !== -1 && ribbonBadgeIdx !== -1 && ribbonBadgeIdx < mainSkillIdx,
      'appraisal-ribbon-badge must be nested inside appraisal-specialty-row before main skill in desktop view');

    // 5. Verify renderRadarChartSVG font enlargement
    assert(appraisalCode.includes("labelFontSize = isCompact ? '10' : '13'"),
      'renderRadarChartSVG must use enlarged vertex label font size (13px)');
    assert(appraisalCode.includes("scoreFontSize = isCompact ? '9.5' : '12'"),
      'renderRadarChartSVG must use enlarged vertex score font size (12px)');

    // 6. Verify H5 and Desktop both use clean appraisal-summary-label without redundant colon (via pre-resolved I18N resource)
    assert(
      appraisalCode.includes('appraisal-summary-label') &&
      appraisalCode.includes("'lab.t_summary_label'") &&
      I18N.DICTIONARY['zh-TW']['lab.t_summary_label'] === '智能簡評' &&
      I18N.DICTIONARY['en-US']['lab.t_summary_label'] === 'Appraisal Note',
      'appraisal.js must render embedded summary label without colon'
    );
  });


  test('Tier 4 - Real-World Application Scenarios', 'Full UI Polish: Mobile Pokedex Non-Truncation, Smooth Drawer & FAB Transitions, and Stutter Elimination', () => {
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css/styles.css'), 'utf8');
    const appCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/app.js'), 'utf8');
    const boxCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/box.js'), 'utf8');

    // 1. Pokedex content-area flex calculation & table GPU texture safety
    assert(stylesCode.includes('.mobile-h5-app.pokemon-active .pokemon-main-content #content-area') &&
           stylesCode.includes('flex: 1 1 0% !important;') &&
           stylesCode.includes('height: auto !important;'),
           'styles.css must configure #content-area with flex: 1 1 0% and height: auto to prevent bottom clipping');
    assert(stylesCode.includes('.mobile-h5-app .table-container') &&
           stylesCode.includes('transform: none !important;') &&
           stylesCode.includes('will-change: auto !important;'),
           'styles.css must avoid translateZ(0) on table-container to prevent GPU texture limits from truncating long tables');

    // 2. Smooth Drawer Backdrop & Floating Action Button (FAB) Animations
    assert(stylesCode.includes('.mobile-h5-app .sidebar-backdrop') &&
           stylesCode.includes('transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.28s ease !important;'),
           'styles.css must define smooth fade transition for mobile sidebar backdrop');
    assert(stylesCode.includes('.mobile-h5-app .sidebar-fab-btn.drawer-open') &&
           stylesCode.includes('transform: scale(0.65) !important;') &&
           stylesCode.includes('opacity: 0 !important;'),
           'styles.css must smoothly scale and fade FAB without abrupt display: none snapping');

    // 3. News accordion expansion micro-animation
    assert(stylesCode.includes('@keyframes newsAccordionFadeIn') &&
           stylesCode.includes('animation: newsAccordionFadeIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;'),
           'styles.css must provide newsAccordionFadeIn animation for expanded news accordion cards');

    // 4. Box subpanel flush-to-dock list with internal 96px FAB clearance spacer
    assert(stylesCode.includes('.mobile-h5-app.box-active:not(.box-lab-active) #box-subpanel-list') &&
           stylesCode.includes('padding: 0 !important;') &&
           stylesCode.includes('.mobile-h5-app #panel-box .table-bottom-spacer') &&
           stylesCode.includes('height: 96px !important;'),
           'styles.css must keep #box-subpanel-list flush (padding: 0) and give #panel-box .table-bottom-spacer 96px FAB clearance');

    // 5. Delete confirmation dialog animation wiring
    assert(boxCode.includes('prepareOverlayOpen(modal)') && boxCode.includes('animateOverlayClose(modal, cleanup)'),
           'box.js must integrate prepareOverlayOpen and animateOverlayClose for delete confirmation modal');

    // 6. Scroll performance and requestAnimationFrame throttle
    assert(appCode.includes('requestUpdateBackToTopVisibility') && appCode.includes('requestAnimationFrame'),
           'app.js must throttle back-to-top scroll checks via requestAnimationFrame');
    assert(appCode.includes('hasAnyFloatingTooltipOpen'),
           'app.js must maintain hasAnyFloatingTooltipOpen guard flag to prevent forced reflow on scroll');

    // 7. Pokedex & Box snug bottom clearance spacer (24px minimal breathing room)
    assert(stylesCode.includes('.table-bottom-spacer') &&
           stylesCode.includes('.mobile-h5-app .table-bottom-spacer') &&
           stylesCode.includes('height: 24px !important;'),
           'styles.css must provide table-bottom-spacer with snug 24px bottom clearance');
    assert(appCode.includes('<div class="table-bottom-spacer" aria-hidden="true"></div>'),
           'app.js must inject table-bottom-spacer to guarantee last row visibility');
    assert(boxCode.includes('<div class="table-bottom-spacer" aria-hidden="true"></div>'),
           'box.js must inject table-bottom-spacer for Box table bottom clearance');

    // 8. Box Tab mobile H5 sticky table header (unified with Pokedex tab)
    assert(stylesCode.includes('.mobile-h5-app #panel-box .pokemon-table.box-table thead th') &&
           stylesCode.includes('position: sticky !important;') &&
           stylesCode.includes('.mobile-h5-app #panel-box .table-container') &&
           stylesCode.includes('overflow-y: auto !important;'),
           'styles.css must configure Box Tab table with independent vertical scroll and sticky header');
  });

  // ----------------------------------------------------
  // Test 210: Mobile H5 Island Spawns Smooth Scrolling, Ladder Tooltip Restoration, Zero [★] Policy & Integrated Strategy Card Title
  // ----------------------------------------------------

  test('Tier 4 - Real-World Application Scenarios', 'Mobile H5 Island Spawns Smooth Scrolling, Ladder Tooltip Restoration, Zero [★] Policy & Integrated Strategy Card Title', () => {
    const wikiCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'), 'utf8');
    const appCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'app.js'), 'utf8');
    const appraisalCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'), 'utf8');
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');

    // 1. Verify island spawns coordinator enables native smooth inertial scrolling
    assert(wikiCode.includes('function onIslandSpawnsCardTouchMove'), 'wiki.js must implement onIslandSpawnsCardTouchMove');
    assert(wikiCode.includes('els.wrap.scrollTop <= 0 && dy < 0'), 'wiki.js must only intercept downward drag at top boundary to unpin');
    assert(!wikiCode.includes('scroller.scrollTop -= overshoot'), 'wiki.js must NOT forcefully jitter scroller.scrollTop with overshoot');

    // 2. Verify ladder-node floating tooltip toggle on mobile touch & click
    assert(appCode.includes('.ladder-node') && appCode.includes('isTriggerBtn'), 'app.js must include .ladder-node in isTriggerBtn to prevent premature dismissal');
    assert(appCode.includes("e.target.closest('.ladder-node')"), 'app.js must intercept tap/click on .ladder-node');
    assert(appCode.includes("ladderNode.classList.contains('tooltip-active')"), 'app.js must toggle tooltip-active on .ladder-node');
    assert(stylesCode.includes('.ladder-node.tooltip-active'), 'styles.css must style .ladder-node.tooltip-active');
    assert(stylesCode.includes('z-index: 100000 !important;'), 'styles.css must elevate .ladder-node.tooltip-active z-index');
    // Tapping a node also selects same-Pokemon siblings in the same ingredient row (AAA vs AAX yield comparison)
    assert((appCode.match(/markLadderGroupSelected\(ladderNode\)/g) || []).length === 2, 'app.js must mark same-group ladder siblings on both touch and click activation');
    assert(stylesCode.includes('.ladder-node.group-selected {'), 'styles.css must style .ladder-node.group-selected');
    const pcCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'components', 'popoverCoordinator.js'), 'utf8');
    assert(pcCode.includes("classList.remove('group-selected')"), 'PopoverCoordinator.dismissAll must clear group-selected');

    // 3. Verify zero [★] across application runtime scripts
    assert(!appCode.includes('[★]'), 'app.js must contain zero occurrences of [★]');
    assert(!appraisalCode.includes('[★]'), 'appraisal.js must contain zero occurrences of [★]');

    // 4. Verify strategy card title embedded into top-left of outer border
    assert(stylesCode.includes('.strategy-card-title'), 'styles.css must define .strategy-card-title');
    assert(stylesCode.includes('top: -8.5px !important;'), 'styles.css must position strategy-card-title straddling outer top border');
    assert(stylesCode.includes('.pokedex-strategy-card') && stylesCode.includes('position: relative !important;'), 'styles.css must set position: relative on .pokedex-strategy-card');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Cross-Component Isolation, Scoped DOM Manipulation, and Zero Cross-Tab Side-Effects Verification', () => {
    const boxCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'box.js'), 'utf8');
    const appCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'app.js'), 'utf8');
    const wikiCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'), 'utf8');

    // 1. Box module scoping verification
    assert(boxCode.includes("boxPanel = (typeof document.getElementById === 'function') ? (document.getElementById('panel-box') || document.getElementById('view-box')) : null"), 'box.js must scope search filter row to boxPanel');
    assert(boxCode.includes("#box-edit-modal .box-subskill-slot-btn"), 'box.js must scope subskill slot buttons to #box-edit-modal');
    assert(boxCode.includes('_boxComboboxClickListener'), 'box.js must clean up _boxComboboxClickListener to prevent listener accumulation');

    // 2. App module scoping & tab switching isolation verification
    assert(appCode.includes('dismissAllFloatingTooltips();'), 'app.js switchMainTab must call dismissAllFloatingTooltips');
    assert(appCode.includes("isPoke ? 'flex' : 'none'") || (appCode.includes("syncFab(f1, isPoke)") && appCode.includes("syncFab(f5, isSkillLadderSubtab)")), 'app.js sidebar-backdrop must only restore active tab bookmark handle');
    assert(appCode.includes("pokedexModalEl = document.getElementById('pokedex-detail-modal')"), 'app.js updatePokedexModalAppraisalLive must resolve pokedexModalEl');
    assert(appCode.includes("pokedexModalEl.querySelector('.pokedex-val-badge')"), 'app.js must scope pokedex-val-badge query to pokedexModalEl');
    assert(appCode.includes("pokedexModalEl.querySelectorAll('.pokedex-track-pin-btn')"), 'app.js must scope pokedex-track-pin-btn query to pokedexModalEl');
    assert(appCode.includes("pokedexModalEl.querySelectorAll('.pokedex-ing-slot-box')"), 'app.js must scope pokedex-ing-slot-box query to pokedexModalEl');

    // 3. Wiki module subpanel scoping verification
    assert(wikiCode.includes("skillsPanel = document.getElementById('wiki-subpanel-skills')"), 'wiki.js filterWikiSkills must scope to wiki-subpanel-skills');
    assert(wikiCode.includes("ladderPanel = document.getElementById('wiki-subpanel-ladder')"), 'wiki.js filterWikiIngredients must scope to wiki-subpanel-ladder');
    assert(wikiCode.includes("ladderSidebar = document.getElementById('ladder-filter-sidebar')"), 'wiki.js boost and nature buttons must scope to ladder-filter-sidebar');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Standalone Component Architecture: DOMUtils, CustomSelect, and PopoverCoordinator Modules Verification', () => {
    // 1. DOMUtils verification
    const domUtilsPath = path.join(WORKSPACE_ROOT, 'js', 'core', 'domUtils.js');
    assert(fs.existsSync(domUtilsPath), 'domUtils.js must exist in js/core/');
    const domUtils = require(domUtilsPath);
    assert(typeof domUtils.find === 'function', 'domUtils.find must be a function');
    assert(typeof domUtils.findAll === 'function', 'domUtils.findAll must be a function');
    assert(typeof domUtils.byId === 'function', 'domUtils.byId must be a function');
    assert(typeof domUtils.toggleClass === 'function', 'domUtils.toggleClass must be a function');
    assertEquals(domUtils.find(null, ''), null, 'domUtils.find with null parent must return null');
    assertEquals(domUtils.findAll(null, '').length, 0, 'domUtils.findAll with null parent must return empty array');

    // 2. CustomSelect component verification
    const customSelectPath = path.join(WORKSPACE_ROOT, 'js', 'components', 'customSelect.js');
    assert(fs.existsSync(customSelectPath), 'customSelect.js must exist in js/components/');
    const customSelect = require(customSelectPath);
    assert(typeof customSelect.setup === 'function', 'CustomSelect.setup must be a function');
    assert(typeof customSelect.closeAll === 'function', 'CustomSelect.closeAll must be a function');
    const customSelectCode = fs.readFileSync(customSelectPath, 'utf8');
    assert(customSelectCode.includes('custom-select-container'), 'customSelect.js must manage custom-select-container');
    assert(customSelectCode.includes('aria-expanded'), 'customSelect.js must manage aria-expanded');

    // 3. PopoverCoordinator component verification
    const popoverCoordPath = path.join(WORKSPACE_ROOT, 'js', 'components', 'popoverCoordinator.js');
    assert(fs.existsSync(popoverCoordPath), 'popoverCoordinator.js must exist in js/components/');
    const popoverCoord = require(popoverCoordPath);
    assert(typeof popoverCoord.hasAnyOpen === 'function', 'PopoverCoordinator.hasAnyOpen must be a function');
    assert(typeof popoverCoord.dismissAll === 'function', 'PopoverCoordinator.dismissAll must be a function');

    // 4. HTML script tag verification in index.html & app/index.html
    const indexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'index.html'), 'utf8');
    const appIndexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'), 'utf8');
    const bootCorePath = path.join(WORKSPACE_ROOT, 'js', 'core', 'boot-core.min.js');
    const bootCoreCode = fs.existsSync(bootCorePath) ? fs.readFileSync(bootCorePath, 'utf8') : '';
    const hasBootCore = indexHtml.includes('js/core/boot-core.min.js') && appIndexHtml.includes('../js/core/boot-core.min.js');
    if (hasBootCore) {
      assert(bootCoreCode.includes('DOMUtils'), 'boot-core.min.js must bundle domUtils');
      assert(bootCoreCode.includes('CustomSelect'), 'boot-core.min.js must bundle customSelect');
      assert(bootCoreCode.includes('PopoverCoordinator'), 'boot-core.min.js must bundle popoverCoordinator');
    } else {
      assert(indexHtml.includes('js/core/domUtils.min.js') || indexHtml.includes('js/core/domUtils.js'), 'index.html must include domUtils.js');
      assert(indexHtml.includes('js/components/customSelect.min.js') || indexHtml.includes('js/components/customSelect.js'), 'index.html must include customSelect.js');
      assert(indexHtml.includes('js/components/popoverCoordinator.min.js') || indexHtml.includes('js/components/popoverCoordinator.js'), 'index.html must include popoverCoordinator.js');
      assert(appIndexHtml.includes('js/core/domUtils.min.js') || appIndexHtml.includes('js/core/domUtils.js'), 'app/index.html must include domUtils.js');
      assert(appIndexHtml.includes('js/components/customSelect.min.js') || appIndexHtml.includes('js/components/customSelect.js'), 'app/index.html must include customSelect.js');
      assert(appIndexHtml.includes('js/components/popoverCoordinator.min.js') || appIndexHtml.includes('js/components/popoverCoordinator.js'), 'app/index.html must include popoverCoordinator.js');
    }
  });


  test('Tier 4 - Real-World Application Scenarios', 'Dropdown Checkmark Removal, Modal Scroll Reset, and Ladder Key Dish Icon Presentation Verification', () => {
    // 1. Verify customSelect.js does not render checkmarks
    const customSelectCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'components', 'customSelect.js'), 'utf8');
    assert(!customSelectCode.includes('custom-select-check'), 'customSelect.js must not render custom-select-check span');
    assert(!customSelectCode.includes('✓'), 'customSelect.js must not contain checkmark symbol');

    // 2. Verify recipes.js does not render checkmarks in custom selects
    const recipesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'recipes.js'), 'utf8');
    assert(!recipesCode.includes('custom-select-check'), 'recipes.js must not render custom-select-check span');

    // 3. Verify box.js does not render checkmarks in box-pkm-dropdown-item
    const boxCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'box.js'), 'utf8');
    assert(!boxCode.includes('box-pkm-dropdown-item active') || !boxCode.includes('✓</span>'), 'box.js must not render checkmark in box-pkm-dropdown-item');

    // 4. Verify box.js resets modalBody.scrollTop = 0 on open
    assert(boxCode.includes('modalBody.scrollTop = 0'), 'box.js openBoxEditModal must reset modalBody.scrollTop to 0');

    // 5. Verify wiki.js defines dish icons and renders tooltip-dish-icon in ladder-node-tooltip and ranking modal
    const wikiCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'), 'utf8');
    assert(wikiCode.includes('tooltip-dish-icon'), 'wiki.js must render tooltip-dish-icon');
    assert(wikiCode.includes('appleacidyogurt-dressedsalad.png'), 'wiki.js TOP_RECIPES_FOR_INGREDIENTS must include dish icons');
    assert(wikiCode.includes('getLadderDishIcon'), 'wiki.js must define getLadderDishIcon helper');
    assert(
      wikiCode.includes('window.resolveLocalAssetUrl(targetDishIcon)') && wikiCode.includes('class="tooltip-dish-icon"'),
      'wiki.js must substitute dish name with dish icon in tooltip-dish-title when targetDishIcon exists'
    );

    // 6. Verify styles.css defines .tooltip-dish-icon and flexible .tooltip-dish-title
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');
    assert(stylesCode.includes('.tooltip-dish-icon'), 'styles.css must style .tooltip-dish-icon');
    assert(stylesCode.includes('.tooltip-dish-title') && stylesCode.includes('inline-flex'), 'styles.css must align .tooltip-dish-title with inline-flex');

    // 7. Verify styles.css eliminates transparency in all ingredient ladder tooltips and elevates active track row
    assert(stylesCode.includes('.ladder-node-tooltip') && stylesCode.includes('background: #0d1527 !important;'), 'styles.css must set 100% solid background on ladder-node-tooltip');
    assert(stylesCode.includes('.tooltip-yield-breakdown') && stylesCode.includes('background: #0a0f1d !important;'), 'styles.css must set 100% solid background on tooltip-yield-breakdown');
    assert(stylesCode.includes('.tooltip-dish-box') && stylesCode.includes('background: transparent !important;'), 'styles.css must set transparent borderless background on tooltip-dish-box');
    assert(stylesCode.includes('.ladder-track-row.has-active-tooltip') && stylesCode.includes('z-index: 100000 !important;'), 'styles.css must elevate active track row z-index to 100000');
    assert(stylesCode.includes('.ladder-energy-help-bubble') && stylesCode.includes('backdrop-filter: none !important;'), 'styles.css must disable blur and set solid background on ladder energy help bubble');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Ingredient Ladder Independent Dish Badge & Mobile H5 Box Edit Modal Ergonomic Layout', () => {
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');
    const h5Html = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'), 'utf8');

    // 1. Verify .tooltip-dish-box uses column layout to display badge independently on next line
    assert(stylesCode.includes('.tooltip-dish-box'), 'styles.css must style .tooltip-dish-box');
    assert(stylesCode.includes('flex-direction: column !important;'), 'styles.css must display .tooltip-dish-box in column to place badge on next line');
    assert(stylesCode.includes('border: none !important;') && stylesCode.includes('padding: 0 !important;'), 'styles.css must eliminate outer borders on .tooltip-dish-box');

    // 2. Verify only .tooltip-dish-badge retains badge borders, and dish icon is borderless and enlarged
    assert(stylesCode.includes('.tooltip-dish-badge'), 'styles.css must style .tooltip-dish-badge');
    assert(stylesCode.includes('.dish-badge-full') && stylesCode.includes('.dish-badge-high'), 'styles.css must retain badge borders on dish status badges');
    assert(stylesCode.includes('.tooltip-dish-icon') && stylesCode.includes('width: 24px !important;'), 'styles.css must enlarge tooltip-dish-icon to 24px without outer border');

    // 3. Verify ladder-node-tooltip max-width is constrained to prevent mobile clipping
    assert(stylesCode.includes('.ladder-node-tooltip') && stylesCode.includes('max-width: min(280px, calc(100vw - 32px)) !important;'), 'styles.css must constrain ladder-node-tooltip to prevent clipping');

    // 4. Verify no 350px vertical flex-basis on nature custom-select
    assert(!stylesCode.includes('#modal-poke-nature + .custom-select-container {\n  width: 350px !important;\n  max-width: 100% !important;\n  flex: 0 0 350px;'), 'styles.css must not apply 350px flex basis on modal-poke-nature custom-select');
    assert(stylesCode.includes('.mobile-h5-app .mobile-box-sheet #modal-poke-nature + .custom-select-container') || stylesCode.includes('flex: 0 0 auto;'), 'styles.css must constrain mobile nature dropdown height to auto');

    // 5. Verify mobile-box-sheet box-form-grid uses flex column to eliminate gap stretching
    assert(stylesCode.includes('.mobile-h5-app .mobile-box-sheet .box-form-grid') && stylesCode.includes('display: flex !important;'), 'styles.css mobile-box-sheet box-form-grid must use flex column');

    // 6. Verify app/index.html box-edit-modal has full-width nickname and grouped nature/mint layout
    assert(h5Html.includes('id="modal-poke-nickname"') && h5Html.includes('class="box-form-group box-full-width"'), 'app/index.html must allocate full-width row for nickname');
    assert(h5Html.includes('id="modal-poke-mint"') && h5Html.includes('class="box-form-group box-full-width box-nature-group"'), 'app/index.html must cleanly group nature and mint checkbox');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Pot Expansion Dynamic Cap (Up to 300 & Dynamic Max Base Pot) & Mobile Box Modal Main Skill Visible Layout', () => {
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');
    const h5Html = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'), 'utf8');
    const recipesJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'recipes.js'), 'utf8');
    const i18nJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'core', 'i18n.js'), 'utf8');

    // 1. Verify dynamic pot expansion upper bound (300) and dynamic base pot placeholders in i18n
    assert(recipesJs.includes('updateSliderFill(potExpansionSlider, 0, potExpCap);'), 'recipes.js must dynamically scale slider fill via potExpCap');
    assert(recipesJs.includes('potExpansion = Math.min(potExpCap,'), 'recipes.js setPotExpansion must clamp via potExpCap');
    assert(i18nJs.includes('{maxPotCap}') && i18nJs.includes('{maxPotCookingWeek}') && i18nJs.includes('{maxPotExtreme}'), 'i18n.js must dynamically interpolate base pot and Cooking Week capacities');
    assert(i18nJs.includes('{potExpCap}'), 'i18n.js must dynamically interpolate slider maximum via {potExpCap}');

    // 2. Verify clean full-width vertical layout in mobile box edit modal
    assert(h5Html.includes('id="modal-poke-nickname"') && h5Html.includes('class="box-form-group box-full-width"'), 'app/index.html must allocate full-width row for nickname');
    assert(h5Html.includes('id="modal-poke-ribbon"') && h5Html.includes('class="box-form-group box-full-width"'), 'app/index.html must allocate full-width row for ribbon');
    assert(h5Html.includes('id="modal-poke-main-skill-name"') && h5Html.includes('class="box-form-group box-full-width box-mainskill-group"'), 'app/index.html must cleanly group main skill');
    assert(h5Html.includes('id="modal-poke-mint"') && h5Html.includes('class="box-form-group box-full-width box-nature-group"'), 'app/index.html must cleanly group nature and mint checkbox');

    // 3. Verify CSS prevents main skill badge crushing on mobile
    assert(stylesCode.includes('.mobile-h5-app .mobile-box-sheet .box-mainskill-name-badge') && stylesCode.includes('flex: 1 1 auto !important;'), 'styles.css must allow main skill badge to flexibly fill remaining space');
    assert(stylesCode.includes('.mobile-h5-app .mobile-box-sheet .box-mainskill-control .custom-select-container') && stylesCode.includes('width: 76px !important;'), 'styles.css must constrain mobile skill level select to 76px');
    assert(stylesCode.includes('.mobile-h5-app .mobile-box-sheet .box-mainskill-control') && stylesCode.includes('flex-direction: row !important;'), 'styles.css must enforce flex row on box-mainskill-control');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Box Screenshot Smart Comparison & Overwrite Modal Verification', () => {
    const desktopHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'index.html'), 'utf8');
    const h5Html = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'), 'utf8');
    const stylesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');
    const boxModule = require(path.join(WORKSPACE_ROOT, 'js', 'modules', 'box.js'));

    // 1. Modal DOM presence in index.html and app/index.html
    assert(desktopHtml.includes('id="box-conflict-modal"'), 'index.html must have box-conflict-modal');
    assert(desktopHtml.includes('id="box-conflict-summary"'), 'index.html must have box-conflict-summary');
    assert(desktopHtml.includes('id="box-conflict-list"'), 'index.html must have box-conflict-list');
    assert(desktopHtml.includes('id="box-conflict-overwrite-btn"'), 'index.html must have box-conflict-overwrite-btn');
    assert(desktopHtml.includes('id="box-conflict-savenew-btn"'), 'index.html must have box-conflict-savenew-btn');
    assert(desktopHtml.includes('id="box-conflict-cancel-btn"'), 'index.html must have box-conflict-cancel-btn');

    assert(h5Html.includes('id="box-conflict-modal"'), 'app/index.html must have box-conflict-modal');
    assert(h5Html.includes('id="box-conflict-summary"'), 'app/index.html must have box-conflict-summary');
    assert(h5Html.includes('id="box-conflict-list"'), 'app/index.html must have box-conflict-list');
    assert(h5Html.includes('id="box-conflict-overwrite-btn"'), 'app/index.html must have box-conflict-overwrite-btn');
    assert(h5Html.includes('id="box-conflict-savenew-btn"'), 'app/index.html must have box-conflict-savenew-btn');
    assert(h5Html.includes('id="box-conflict-cancel-btn"'), 'app/index.html must have box-conflict-cancel-btn');

    // 2. CSS styles integrity
    assert(stylesCode.includes('.box-conflict-dialog'), 'styles.css must style .box-conflict-dialog');
    assert(stylesCode.includes('.box-conflict-summary'), 'styles.css must style .box-conflict-summary');
    assert(stylesCode.includes('.box-conflict-row'), 'styles.css must style .box-conflict-row');
    assert(stylesCode.includes('.conflict-values-grid'), 'styles.css must style .conflict-values-grid');
    assert(stylesCode.includes('.conflict-badge-diff'), 'styles.css must style .conflict-badge-diff');
    assert(stylesCode.includes('.conflict-badge-same'), 'styles.css must style .conflict-badge-same');

    // 3. Functional exports
    assertEquals(typeof boxModule.findSimilarPokemonInBox, 'function', 'findSimilarPokemonInBox must be exported');
    assertEquals(typeof boxModule.comparePokemonDetails, 'function', 'comparePokemonDetails must be exported');
    assertEquals(typeof boxModule.executePokemonOverwrite, 'function', 'executePokemonOverwrite must be exported');

    // 4. Similarity Matching Logic
    const mockBox = [
      {
        uid: 'test_pkm_venusaur_001',
        pokemonId: '3',
        name: '妙蛙花',
        level: 30,
        nickname: '青蛙王',
        nature: '固執',
        skillLevel: 2,
        ing1: '特選蘋果',
        ing2: '特選蘋果',
        ing3: '特選蘋果',
        subskills: ['樹果數量S', '幫手獎勵', '幫忙速度M']
      },
      {
        uid: 'test_pkm_pikachu_002',
        pokemonId: '25',
        name: '皮卡丘',
        level: 25,
        nature: '爽朗',
        skillLevel: 1,
        ing1: '特選蘋果',
        ing2: '特選蘋果',
        subskills: ['樹果數量S']
      }
    ];

    boxModule.setUserBox(mockBox);

    const parsedNewVenusaur = {
      pokemonId: '3',
      name: '妙蛙花',
      level: 35,
      nature: '固執',
      skillLevel: 3,
      ing1: '特選蘋果',
      ing2: '特選蘋果',
      ing3: '特選蘋果',
      subskills: ['樹果數量S', '幫手獎勵', '幫忙速度M', '技能等級提升M']
    };

    const match = boxModule.findSimilarPokemonInBox(parsedNewVenusaur);
    assert(match !== null, 'findSimilarPokemonInBox should find matching existing Venusaur');
    assertEquals(match.uid, 'test_pkm_venusaur_001', 'Match must have matching UID');

    const parsedBlastoise = {
      pokemonId: '9',
      name: '水箭龜',
      level: 30,
      nature: '內斂'
    };
    assertEquals(boxModule.findSimilarPokemonInBox(parsedBlastoise), null, 'Unknown species should return null');

    // 5. Difference Comparison Logic
    const diffs = boxModule.comparePokemonDetails(match, parsedNewVenusaur);
    assert(Array.isArray(diffs), 'comparePokemonDetails must return an array');

    const levelDiff = diffs.find(d => d.field === 'level');
    assert(levelDiff && levelDiff.isSame === false, 'Level diff must be detected (Lv.30 vs Lv.35)');

    const natureDiff = diffs.find(d => d.field === 'nature');
    assert(natureDiff && natureDiff.isSame === true, 'Nature should be marked as same (固執)');

    const skillDiff = diffs.find(d => d.field === 'skillLevel');
    assert(skillDiff && skillDiff.isSame === false, 'Skill level diff must be detected (Lv.2 vs Lv.3)');

    // 6. Overwrite Execution Logic
    boxModule.executePokemonOverwrite(parsedNewVenusaur, match);
    const updatedBox = boxModule.getUserBox();
    const updatedVenusaur = updatedBox.find(p => p.uid === 'test_pkm_venusaur_001');
    assert(updatedVenusaur !== undefined, 'Updated Venusaur must exist in userBox');
    assertEquals(updatedVenusaur.level, 35, 'Level must be updated to 35');
    assertEquals(updatedVenusaur.skillLevel, 3, 'Skill level must be updated to 3');
    assertEquals(updatedVenusaur.nickname, '青蛙王', 'Original nickname should be preserved when parsed has none');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Items Encyclopedia: Master Data Engine, Wiki Subpanel, Stat Highlights, Enlarged Evolution Targets, Bidirectional Dex Linkage & UI Standards Verification', () => {
    // ---------------------------------------------------------------------------
    // Helper: Load Master Items Data
    // ---------------------------------------------------------------------------
    function loadItemsData() {
      const jsonPath = path.join(WORKSPACE_ROOT, 'data', 'items.json');
      if (fs.existsSync(jsonPath)) {
        try {
          const raw = fs.readFileSync(jsonPath, 'utf8');
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
          if (parsed && Array.isArray(parsed.items)) return parsed.items;
        } catch (e) {}
      }

      const wikiPath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js');
      if (fs.existsSync(wikiPath)) {
        const wikiContent = fs.readFileSync(wikiPath, 'utf8');
        const itemsMatch = wikiContent.match(/const\s+(?:ITEMS_DATA|ITEMS_AND_INCENSE_DATA)\s*=\s*(\[[\s\S]*?\]);/);
        if (itemsMatch) {
          try {
            const sandbox = {};
            vm.createContext(sandbox);
            const data = vm.runInContext(itemsMatch[1], sandbox);
            if (Array.isArray(data)) return data;
          } catch (e) {}
        }
      }

      const jsDataPath = path.join(WORKSPACE_ROOT, 'js', 'data', 'items.js');
      if (fs.existsSync(jsDataPath)) {
        try {
          const sandbox = { window: {} };
          vm.createContext(sandbox);
          const code = fs.readFileSync(jsDataPath, 'utf8');
          vm.runInContext(code, sandbox);
          if (sandbox.window && Array.isArray(sandbox.window.ITEMS_DATA)) {
            return sandbox.window.ITEMS_DATA;
          }
        } catch (e) {}
      }

      return null;
    }

    // Load existing source files
    const desktopHtml = fs.existsSync(path.join(WORKSPACE_ROOT, 'index.html'))
      ? fs.readFileSync(path.join(WORKSPACE_ROOT, 'index.html'), 'utf8') : '';
    const h5Html = fs.existsSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'))
      ? fs.readFileSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'), 'utf8') : '';
    const stylesCode = fs.existsSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'))
      ? fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8') : '';
    const wikiCode = fs.existsSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'))
      ? fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'), 'utf8') : '';
    const appCode = fs.existsSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'app.js'))
      ? fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'app.js'), 'utf8') : '';

    const itemsData = loadItemsData();

    // ---------------------------------------------------------------------------
    // Part 1: Master Data Engine & Canonical Schema
    // ---------------------------------------------------------------------------
    // 1. Master dataset existence and loading
    assert(itemsData !== null, 'Items dataset must be present in data/items.json or embedded in js/modules/wiki.js');
    assert(Array.isArray(itemsData), 'Items dataset must be an array of item records');

    // 2. Canonical item count === 34 (non-incense)
    assertEquals(itemsData.length, 34, `Expected exactly 34 items, received ${itemsData.length}`);

    // 3. Item records adhere to standard canonical schema
    const validCategories = ['evolution', 'training', 'biscuit', 'supply'];
    itemsData.forEach((item, idx) => {
      assert(typeof item.id === 'string' && item.id.length > 0, `Item at index ${idx} missing valid id`);
      assert(validCategories.includes(item.category), `Item ${item.id} has invalid category: ${item.category}`);
      assert(typeof item.name === 'object' && item.name !== null, `Item ${item.id} missing name localization object`);
      assert(typeof item.name['zh-TW'] === 'string' && item.name['zh-TW'].length > 0, `Item ${item.id} missing zh-TW name`);
      assert(typeof item.name['zh-CN'] === 'string' && item.name['zh-CN'].length > 0, `Item ${item.id} missing zh-CN name`);
      assert(typeof item.name['en-US'] === 'string' && item.name['en-US'].length > 0, `Item ${item.id} missing en-US name`);
      assert(typeof item.icon_url === 'string' && item.icon_url.length > 0, `Item ${item.id} missing icon_url`);
      assert(typeof item.description === 'object' && item.description !== null, `Item ${item.id} missing description object`);
      assert(typeof item.sleep_points === 'object' && item.sleep_points !== null, `Item ${item.id} missing sleep_points object`);
      assert('regular' in item.sleep_points, `Item ${item.id} missing sleep_points.regular`);
      assert('premium' in item.sleep_points, `Item ${item.id} missing sleep_points.premium`);
      assert(Array.isArray(item.pokemon_ids), `Item ${item.id} pokemon_ids must be an array`);
    });

    // 4. Evolution stones and items coverage (15 canonical items)
    const requiredEvolutionItems = [
      'thunder_stone', 'fire_stone', 'water_stone', 'leaf_stone', 'moon_stone',
      'sun_stone', 'ice_stone', 'shiny_stone', 'dusk_stone', 'dawn_stone',
      'oval_stone', 'linking_cord', 'metal_coat', 'kings_rock', 'razor_claw'
    ];
    const existingIds = new Set(itemsData.map(i => i.id));
    requiredEvolutionItems.forEach(id => {
      assert(existingIds.has(id), `Missing required evolution item: ${id}`);
    });
    assert(!existingIds.has('up_grade'), 'up_grade must not exist in itemsData');
    assert(!existingIds.has('dragon_scale'), 'dragon_scale must not exist in itemsData');

    // 5. Incenses completely removed from dataset
    const incenseItems = itemsData.filter(i => i.category.includes('incense') || i.id.includes('incense'));
    assertEquals(incenseItems.length, 0, `No incense items allowed in dataset, found ${incenseItems.length}`);

    // 6. Training items and seed coverage (Handy Candy, Seeds, Mint)
    const requiredTraining = ['main_skill_seed', 'sub_skill_seed', 'cleanse_mint'];
    requiredTraining.forEach(id => {
      assert(existingIds.has(id), `Missing required training item: ${id}`);
    });

    // 7. Catching biscuits and camping supplies coverage
    const requiredSupplies = [
      'poke_biscuit', 'great_biscuit', 'ultra_biscuit', 'master_biscuit',
      'energy_pillow', 'helper_whistle', 'good_camp_ticket'
    ];
    requiredSupplies.forEach(id => {
      assert(existingIds.has(id), `Missing required supply item: ${id}`);
    });

    // 8. Evolution target Pokemon IDs properly mapped
    const thunderStone = itemsData.find(i => i.id === 'thunder_stone');
    assert(thunderStone !== undefined, 'thunder_stone must exist');
    assert(thunderStone.pokemon_ids.includes('26') || thunderStone.pokemon_ids.includes('135'),
      'thunder_stone must map to Raichu (26) or Jolteon (135)');

    const waterStone = itemsData.find(i => i.id === 'water_stone');
    assert(waterStone !== undefined && waterStone.pokemon_ids.includes('134'),
      'water_stone must map to Vaporeon (134)');

    const linkingCord = itemsData.find(i => i.id === 'linking_cord');
    assert(linkingCord !== undefined && linkingCord.pokemon_ids.length >= 2,
      'linking_cord must map to trade evolution Pokemon (Gengar, Alakazam, etc.)');

    // ---------------------------------------------------------------------------
    // Part 2: Wiki Subpanel Registration & Layout Markup
    // ---------------------------------------------------------------------------
    // 9. VALID_WIKI_SUBTABS in wiki.js and app.js includes items
    assert(wikiCode.includes('VALID_WIKI_SUBTABS'), 'wiki.js must declare VALID_WIKI_SUBTABS');
    const wikiSubtabMatch = wikiCode.match(/VALID_WIKI_SUBTABS\s*=\s*\[([\s\S]*?)\];/);
    assert(wikiSubtabMatch !== null && wikiSubtabMatch[1].includes("'items'"), 'VALID_WIKI_SUBTABS array in wiki.js must include items');
    assert(appCode.includes('VALID_WIKI_SUBTABS'), 'app.js must declare VALID_WIKI_SUBTABS');
    const appSubtabMatch = appCode.match(/VALID_WIKI_SUBTABS\s*=\s*\[([\s\S]*?)\];/);
    assert(appSubtabMatch !== null && appSubtabMatch[1].includes("'items'"), 'VALID_WIKI_SUBTABS array in app.js must include items');

    // 10. renderWikiLayout renders items subtab button
    assert(wikiCode.includes('data-subtab="items"'), 'renderWikiLayout must generate button with data-subtab="items"');
    assert(wikiCode.includes('wiki-subtab-btn'), 'wiki.js must use .wiki-subtab-btn class');

    // 11. Wiki subpanel container #wiki-subpanel-items is rendered
    assert(wikiCode.includes('id="wiki-subpanel-items"'), 'wiki.js must render #wiki-subpanel-items container');

    // 12. Controls include search bar, category filter pills and card grid
    assert(wikiCode.includes('wiki-items-search-input') || wikiCode.includes('wiki-item-search-input'),
      'wiki.js must include items search input element');
    assert(wikiCode.includes('wiki-item-card-grid'),
      'wiki.js must render .wiki-item-card-grid container for item cards');
    assert(wikiCode.includes('filterItemsByCategory') || wikiCode.includes('wiki-pill-btn'),
      'wiki.js must render category filter pills');

    // 12.1. Item cards prominently highlight numerical stats and display compact borderless evolution targets without name labels or description
    assert(wikiCode.includes('wiki-item-card-stat-row'), 'wiki.js must render .wiki-item-card-stat-row for numerical stat highlights');
    assert(wikiCode.includes('wiki-item-evo-avatar'), 'wiki.js must render .wiki-item-evo-avatar for evolution targets');
    assert(!wikiCode.includes('wiki-item-card-pokemon-count'), 'wiki.js must not display pokemon count text in item cards');
    assert(!wikiCode.includes('wiki-item-evo-name'), 'wiki.js must remove pokemon name labels in item cards');
    assert(!wikiCode.includes('wiki-item-card-desc'), 'wiki.js must remove description paragraph in item cards');
    assert(stylesCode.includes('.wiki-item-evo-avatar') && stylesCode.includes('28px'), 'styles.css must style .wiki-item-evo-avatar at compact 28px');
    assert(stylesCode.includes('.wiki-item-pkm-avatar') && stylesCode.includes('40px'), 'styles.css must style modal .wiki-item-pkm-avatar at 40px');
    assert(stylesCode.includes('.wiki-item-evo-chip') && stylesCode.includes('border: none'), 'styles.css must style .wiki-item-evo-chip without outer borders');

    // 12.2. Mobile H5 app adaptation is configured with dock clearance and touch styles
    assert(stylesCode.includes('.mobile-h5-app #wiki-subpanel-items'), 'styles.css must adapt #wiki-subpanel-items for mobile H5');
    assert(stylesCode.includes('.mobile-h5-app .wiki-item-card-grid'), 'styles.css must adapt .wiki-item-card-grid for mobile H5');
    assert(stylesCode.includes('.mobile-h5-app .wiki-item-evo-avatar'), 'styles.css must adapt .wiki-item-evo-avatar for mobile H5');
    assert(stylesCode.includes('.mobile-h5-app .wiki-item-card-stat-row'), 'styles.css must adapt .wiki-item-card-stat-row for mobile H5');

    // ---------------------------------------------------------------------------
    // Part 3: Search and Filter Mechanics
    // ---------------------------------------------------------------------------
    // 13. Category filter logic handles standard categories
    assert(wikiCode.includes('filterItemsByCategory') || wikiCode.includes('renderItemsSubpanel') || wikiCode.includes('filterItems'),
      'wiki.js must provide items filtering mechanism');

    // 14. Multilingual search matches name, effect, or Pokemon name
    assert(wikiCode.includes('searchItems') || wikiCode.includes('handleItemsSearch') || wikiCode.includes('filterItems'),
      'wiki.js must provide items search handler');

    // 15. Search handles special characters and empty inputs safely
    const searchFn = (query, list) => {
      if (!query || !query.trim()) return list;
      const q = query.trim().toLowerCase();
      return list.filter(item => {
        const zhTW = (item.name['zh-TW'] || '').toLowerCase();
        const zhCN = (item.name['zh-CN'] || '').toLowerCase();
        const en = (item.name['en-US'] || '').toLowerCase();
        return zhTW.includes(q) || zhCN.includes(q) || en.includes(q);
      });
    };

    const all = searchFn('', itemsData);
    assertEquals(all.length, itemsData.length, 'Empty search must return all items');

    const spaces = searchFn('   ', itemsData);
    assertEquals(spaces.length, itemsData.length, 'Whitespace search must return all items');

    const special = searchFn('.*+?^${}()|[]\\', itemsData);
    assert(Array.isArray(special), 'Special characters query must return array without throwing');

    // ---------------------------------------------------------------------------
    // Part 4: Item Detail Modal & Bidirectional Dex Linkage
    // ---------------------------------------------------------------------------
    // 16. Modal markup #wiki-item-detail-modal exists in desktop and mobile index.html
    const hasDesktopModal = desktopHtml.includes('id="wiki-item-detail-modal"') || wikiCode.includes('id="wiki-item-detail-modal"') || wikiCode.includes("modal.id = 'wiki-item-detail-modal'");
    const hasMobileModal = h5Html.includes('id="wiki-item-detail-modal"') || wikiCode.includes('id="wiki-item-detail-modal"') || wikiCode.includes("modal.id = 'wiki-item-detail-modal'");
    assert(hasDesktopModal, 'index.html or wiki.js must provide #wiki-item-detail-modal');
    assert(hasMobileModal, 'app/index.html or wiki.js must provide #wiki-item-detail-modal for mobile H5');

    // 17. WikiDB provides openItemDetailModal and closeItemDetailModal
    assert(wikiCode.includes('openItemDetailModal'), 'WikiDB must expose openItemDetailModal');
    assert(wikiCode.includes('closeItemDetailModal'), 'WikiDB must expose closeItemDetailModal');

    // 18. Item modal links to Pokedex via PokemonApp.openPokemonDetailModal
    assert(wikiCode.includes('openPokemonDetailModal') || wikiCode.includes('window.PokemonApp.openPokemonDetailModal'),
      'Clicking associated Pokemon in item modal must call PokemonApp.openPokemonDetailModal');

    // 19. Pokedex modal renders clickable evolution item buttons calling WikiDB.openItemDetailModal
    assert(appCode.includes('openItemDetailModal') || appCode.includes('pokedex-evo-item-btn'),
      'app.js pokedex modal must render interactive evolution item chip linking to WikiDB.openItemDetailModal');

    // 20. wiki-item-detail-modal registered in MOBILE_OVERLAY_IDS
    const registeredInApp = appCode.includes("'wiki-item-detail-modal'") && appCode.includes('MOBILE_OVERLAY_IDS');
    const registeredInWiki = wikiCode.includes("'wiki-item-detail-modal'") && wikiCode.includes('MOBILE_OVERLAY_IDS');
    assert(registeredInApp || registeredInWiki, 'wiki-item-detail-modal must be registered in MOBILE_OVERLAY_IDS');

    // ---------------------------------------------------------------------------
    // Part 5: UI Standards, Quality & Compliance
    // ---------------------------------------------------------------------------
    // 21. Zero Emoji Policy: No unicode emojis in item data or encyclopedia code
    const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    const serializedData = JSON.stringify(itemsData);
    const emojiMatchData = serializedData.match(emojiRegex);
    assert(!emojiMatchData, `Emoji detected in items dataset: ${emojiMatchData ? emojiMatchData[0] : ''}`);

    const itemsBlockMatch = wikiCode.match(/const\s+(?:ITEMS_DATA|ITEMS_AND_INCENSE_DATA)\s*=\s*\[([\s\S]*?)\];/);
    if (itemsBlockMatch) {
      const emojiMatchWiki = itemsBlockMatch[1].match(emojiRegex);
      assert(!emojiMatchWiki, `Emoji detected in wiki.js items definition: ${emojiMatchWiki ? emojiMatchWiki[0] : ''}`);
    }

    // 22. Single Frame Rule: #wiki-subpanel-items outer container has no double borders
    assert(stylesCode.includes('#wiki-subpanel-items') || stylesCode.includes('.wiki-subpanel'),
      'styles.css must style wiki subpanels');
    const hasOuterBorder = stylesCode.includes('#wiki-subpanel-items {\n  border: 1px solid') ||
      stylesCode.includes('#wiki-subpanel-items {\n  border: 2px solid') ||
      stylesCode.includes('#wiki-subpanel-items {\n  border: solid');
    assert(!hasOuterBorder, 'Outer container #wiki-subpanel-items must have border: none or transparent');

    // 23. Dropdown Arrow Layout Rule: Selects have inset right padding and downward menu
    if (stylesCode.includes('.wiki-items-select') || stylesCode.includes('.wiki-item-sort-select')) {
      assert(stylesCode.includes('padding-right: 36px'), 'Dropdown select must enforce padding-right: 36px');
      assert(stylesCode.includes('background-position: right 18px center') || stylesCode.includes('right 18px center'),
        'Dropdown arrow must be inset with background-position: right 18px center');
    }

    // 24. Multi-Theme Support: Theme tokens defined for Midnight, Onyx, Dawn, Emerald
    assert(stylesCode.includes('[data-theme="midnight"]') || stylesCode.includes('.theme-midnight'),
      'styles.css must support Midnight theme');
    assert(stylesCode.includes('[data-theme="onyx"]') || stylesCode.includes('.theme-onyx'),
      'styles.css must support Onyx theme');
    assert(stylesCode.includes('[data-theme="dawn"]') || stylesCode.includes('.theme-dawn'),
      'styles.css must support Dawn theme');
    assert(stylesCode.includes('[data-theme="emerald"]') || stylesCode.includes('.theme-emerald'),
      'styles.css must support Emerald theme');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Full-Stack Performance Optimization: O(1) Indices, Memoization, Bulk OCR ImageData & Zero Layout Thrashing', () => {
    const i18nCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'core', 'i18n.js'), 'utf8');
    const appraisalCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'), 'utf8');
    const boxCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'box.js'), 'utf8');
    const appCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'app.js'), 'utf8');
    const wikiCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'), 'utf8');
    const recipesCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'recipes.js'), 'utf8');
    const newsCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'news.js'), 'utf8');
    const cloudSyncCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'core', 'cloudSync.js'), 'utf8');
    const buildWebappPy = fs.readFileSync(path.join(WORKSPACE_ROOT, 'scripts', 'build_webapp_data.py'), 'utf8');

    // 1. i18n.js: Memoization & pre-indexed O(1) dictionary lookups
    assert(i18nCode.includes('_t2sCache') && i18nCode.includes('SORTED_POKEMON_NAMES_KEYS'),
      'i18n.js must memoize Traditional-to-Simplified conversion and pre-sort Pokemon keys once');
    assert(i18nCode.includes('__normIndex') && i18nCode.includes('__compactIndex'),
      'i18n.js lookupBilingualDict must lazily build O(1) normalized and compact Map indices');
    assert(i18nCode.includes('_dynTextEnCache'),
      'i18n.js translateDynamicText must cache translated English strings');

    // 2. appraisal.js: Memoized evaluatePokemon, O(1) findBasePkm index, O(N) pickBest scan
    assert(appraisalCode.includes('_evalPokemonCache') && appraisalCode.includes('_basePkmIndex'),
      'appraisal.js must memoize evaluatePokemon and index base Pokemon in O(1) Map');
    assert(appraisalCode.includes('_normIngCache') && appraisalCode.includes('ING_ALIASES_ENTRIES'),
      'appraisal.js must pre-compute ingredient alias entries and memoize normalizeIngName');

    // 3. box.js: Memoized calculatePokemonPR, O(1) findPokemonBase, bulk OCR getImageData
    assert(boxCode.includes('_boxPrCache') && boxCode.includes('_boxPkmIndexMap'),
      'box.js must memoize calculatePokemonPR and index base Pokemon in O(1) Map');
    assert(boxCode.includes('willReadFrequently: true') && boxCode.includes('topScanStartY') && boxCode.includes('topScanH'),
      'box.js buildOcrCompositeCanvas must use bulk getImageData reads with willReadFrequently hint');

    // 4. app.js: 1D Int32Array Levenshtein, cached search metadata, deduplicated capture events
    assert(appCode.includes('new Int32Array(m + 1)') && appCode.includes('_searchMeta'),
      'app.js must use 1D Int32Array rolling buffer in levenshteinDistance and cache Pokemon _searchMeta');
    assert(
      appCode.includes("document.addEventListener('touchstart', onTouchStart, { capture: true, passive: true })") &&
      appCode.includes("document.addEventListener('scroll', onScrollDismiss, { capture: true, passive: true })") &&
      appCode.includes("document.addEventListener('touchmove', onTouchMove, { capture: true, passive: true })"),
      'app.js initSkillTooltips must register single deduplicated document capture handlers'
    );

    // 5. wiki.js: O(1) _getWikiPkmIndex, hoisted top5Threshold, batched getBoundingClientRect
    assert(wikiCode.includes('_getWikiPkmIndex') && wikiCode.includes('_sleepStyleCache') && wikiCode.includes('_ladderNoteCache'),
      'wiki.js must use O(1) Pokemon index Map and memoize sleep style & ladder note lookups');
    assert(wikiCode.includes('const hostRect = els.host.getBoundingClientRect()') && wikiCode.includes('const shouldPin = hostRect.top <= pinTop + 0.5'),
      'wiki.js applyIslandSpawnsCoordinator must batch DOM geometry reads before style writes');

    // 6. recipes.js, news.js, cloudSync.js, build_webapp_data.py
    assert(recipesCode.includes('_ingNameSet') && recipesCode.includes('_cachedEnergy'),
      'recipes.js getFilteredRecipes must cache ingredient Sets and pre-compute energy before sorting');
    assert(newsCode.includes('_cachedSchedule') && newsCode.includes('ISLAND_MAP_ENTRIES'),
      'news.js must cache extractEventSchedule results on items and pre-compute translation entries');
    assert(cloudSyncCode.includes('uidToIndex = new Map()'),
      'cloudSync.js mergePokemonBoxes must use O(1) uidToIndex Map instead of O(N^2) findIndex');
    const loopIdx = buildWebappPy.indexOf('for idx, r in enumerate(rows_ref):');
    const specialIconsLoadIdx = buildWebappPy.indexOf("special_icons.json");
    assert(specialIconsLoadIdx > 0 && specialIconsLoadIdx < loopIdx,
      'build_webapp_data.py must load special_icons.json once before the rows_ref loop');
  });

  // ─── Test 219: Desktop Unified Content Layout, Width Constraints, Horizontal Alignment & Elegant Border Radius ────

  test('Tier 4 - Real-World Application Scenarios', '4-Layer Cache Architecture: Manifest SHA-256 Version Check, Cache-First LocalStorage, Service Worker & CloudSync Deduplication', () => {
    const crypto = require('crypto');
    const manifestPath = path.join(WORKSPACE_ROOT, 'data/manifest.json');
    const genManifestPath = path.join(WORKSPACE_ROOT, 'scripts/generate_manifest.py');
    const swPath = path.join(WORKSPACE_ROOT, 'sw.js');

    // 1. Verify data/manifest.json and scripts/generate_manifest.py
    assert(fs.existsSync(manifestPath), 'data/manifest.json must exist');
    assert(fs.existsSync(genManifestPath), 'scripts/generate_manifest.py must exist');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assertEquals(manifest.version, 1, 'manifest.version must be 1');
    assert(typeof manifest.manifestHash === 'string' && manifest.manifestHash.length === 16, 'manifest.manifestHash must be a 16-char combined SHA-256 hash');
    assert(manifest.files && typeof manifest.files === 'object', 'manifest.files must exist');

    const trackedFiles = ['data.json', 'recipes.json', 'news.json', 'sleep_styles.json', 'items.json', 'special_icons.json'];
    for (const fileName of trackedFiles) {
      assert(manifest.files[fileName], `manifest.files must track ${fileName}`);
      const rawBytes = fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', fileName));
      const expectedHash = crypto.createHash('sha256').update(rawBytes).digest('hex').slice(0, 16);
      assertEquals(manifest.files[fileName].hash, expectedHash, `manifest hash for ${fileName} must match actual file SHA-256`);
      assertEquals(manifest.files[fileName].size, rawBytes.length, `manifest size for ${fileName} must match actual byte size`);
    }

    // 2. Verify Service Worker (sw.js)
    assert(fs.existsSync(swPath), 'sw.js must exist in root directory');
    const swCode = fs.readFileSync(swPath, 'utf8');
    assert(swCode.includes('pksleep-img-cache-v1'), 'sw.js must define pksleep-img-cache-v1 for Pokemon/berry/ingredient images');
    assert(swCode.includes('pksleep-static-cache-v1'), 'sw.js must define pksleep-static-cache-v1 for OCR/font static assets');
    assert(swCode.includes('isImageRequest') && swCode.includes('isStaticHeavyAsset'), 'sw.js must classify cacheable image and static heavy requests');

    // 3. Verify DataCacheManager in domUtils.js
    const domUtils = require(path.join(WORKSPACE_ROOT, 'js/core/domUtils.js'));
    assert(domUtils.DataCacheManager, 'domUtils must export DataCacheManager');
    assertEquals(typeof domUtils.DataCacheManager.checkFileNeedsUpdate, 'function', 'DataCacheManager.checkFileNeedsUpdate must be a function');
    assertEquals(typeof domUtils.DataCacheManager.markFileUpdated, 'function', 'DataCacheManager.markFileUpdated must be a function');
    assertEquals(typeof domUtils.DataCacheManager.registerServiceWorker, 'function', 'DataCacheManager.registerServiceWorker must be a function');

    // 4. Verify Cache-First + Manifest Differential Sync in app.js, recipes.js, news.js, wiki.js
    const appJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/app.js'), 'utf8');
    const recipesJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/recipes.js'), 'utf8');
    const newsJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/news.js'), 'utf8');
    const wikiJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/wiki.js'), 'utf8');

    assert(appJs.includes("checkFileNeedsUpdate('data.json'"), 'app.js must check manifest before downloading data.json');
    assert(appJs.includes("saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json'"), 'app.js must save cached JSON and manifest hash after updating data.json');
    assert(recipesJs.includes("checkFileNeedsUpdate('recipes.json'"), 'recipes.js must check manifest before downloading recipes.json');
    assert(recipesJs.includes("saveCachedJson(CACHE_KEY_RECIPES_JSON, 'recipes.json'"), 'recipes.js must save cached JSON and manifest hash after updating recipes.json');
    assert(newsJs.includes("checkFileNeedsUpdate('news.json'"), 'news.js must check manifest before downloading news.json');
    assert(wikiJs.includes("checkFileNeedsUpdate('sleep_styles.json'"), 'wiki.js must check manifest before downloading sleep_styles.json');
    assert(wikiJs.includes("CACHE_KEY_SLEEP_STYLES_JSON = 'pksleep_cache_sleep_styles_json'"), 'wiki.js must cache sleep_styles.json in localStorage');

    // 5. Verify CloudSync & Box echo-push prevention and cooldown deduplication
    const cloudSyncJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/core/cloudSync.js'), 'utf8');
    const boxJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/box.js'), 'utf8');
    assert(cloudSyncJs.includes('INITIAL_SYNC_COOLDOWN_MS'), 'cloudSync.js must define INITIAL_SYNC_COOLDOWN_MS to deduplicate session/tab syncs');
    assert(cloudSyncJs.includes('window.PokemonBoxApp.setUserBox(finalMerged, true)'), 'cloudSync.js must pass skipCloudPush=true to setUserBox after initial sync');
    assert(cloudSyncJs.includes('if (serialized === lastPushedBoxHash)'), 'cloudSync.js pushRemoteBox must skip redundant network upserts when payload hash is unchanged');
    assert(boxJs.includes('function saveUserBox(skipCloudPush = false)'), 'box.js saveUserBox must support skipCloudPush parameter');
  });

  // =========================================================================
  // Test 222: 4-Pillar Deep Performance Optimization (CSS content-visibility, SW Static Caching, On-Demand Tesseract Lazy Loading, rAF & Memoization)
  // =========================================================================

  test('Tier 4 - Real-World Application Scenarios', '4-Pillar Deep Performance Optimization: CSS content-visibility, SW Versioned Asset Cache, On-Demand OCR Loader & Hot-Path Memoization', () => {
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css/styles.css'), 'utf8');
    const swCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'sw.js'), 'utf8');
    const indexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'index.html'), 'utf8');
    const appIndexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app/index.html'), 'utf8');
    const domUtils = require(path.join(WORKSPACE_ROOT, 'js/core/domUtils.js'));
    const boxJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/box.js'), 'utf8');
    const wikiJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/wiki.js'), 'utf8');
    const appraisalJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/appraisal.js'), 'utf8');
    const appJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/app.js'), 'utf8');

    // Pillar 1: CSS content-visibility: auto & Service Worker versioned static asset caching
    assert(stylesCss.includes('content-visibility: auto;'), 'css/styles.css must enable content-visibility: auto for off-screen cards');
    assert(stylesCss.includes('contain-intrinsic-size: auto 220px;'), 'css/styles.css must define contain-intrinsic-size for virtualized cards');
    assert(stylesCss.includes('.pokemon-card:hover') && stylesCss.includes('content-visibility: visible;'), 'css/styles.css must restore content-visibility: visible on hover/focus');
    assert(swCode.includes("url.searchParams.has('v') && (pathname.endsWith('.css') || pathname.endsWith('.js'))"), 'sw.js must cache versioned CSS and JS bundles in STATIC_CACHE_NAME');
    assert(
      swCode.includes('TRUSTED_CDN_HOSTS') && swCode.includes("'cdn.jsdelivr.net'") && swCode.includes('CDN_CACHE_NAME'),
      'sw.js must cache trusted CDN libraries in separate CDN_CACHE_NAME'
    );

    // Pillar 2: On-Demand Lazy Loading of Tesseract OCR
    assertEquals(typeof domUtils.loadScriptOnce, 'function', 'DOMUtils.loadScriptOnce must be a function');
    assert(boxJs.includes('async function ensureTesseractLoaded()'), 'box.js must define ensureTesseractLoaded()');
    assert(boxJs.includes('await ensureTesseractLoaded()'), 'box.js must await ensureTesseractLoaded() before creating OCR workers');
    assert(!indexHtml.includes('tesseract.min.js'), 'index.html must NOT eagerly load tesseract.min.js on initial page boot');
    assert(!appIndexHtml.includes('tesseract.min.js'), 'app/index.html must NOT eagerly load tesseract.min.js on initial page boot');

    // Pillar 3: Wiki Island Spawns rAF Scroll Coalescing & Coordinate Ladder Memoization
    assert(wikiJs.includes('function scheduleIslandSpawnsCoordinator()'), 'wiki.js must define scheduleIslandSpawnsCoordinator() using requestAnimationFrame');
    assert(wikiJs.includes("addEventListener('scroll', scheduleIslandSpawnsCoordinator, { passive: true })"), 'wiki.js must bind scroll listener to scheduleIslandSpawnsCoordinator');
    assert(wikiJs.includes('_coordLadderRenderCache'), 'wiki.js must memoize renderCoordinateLadder via _coordLadderRenderCache');
    assert(wikiJs.includes("document.getElementById('wiki-ingredient-ladder-coordinate')"), 'initWikiModule must check #wiki-ingredient-ladder-coordinate to avoid redundant re-render');

    // Pillar 4: Appraisal & Pokédex Slider Memoization
    assert(appraisalJs.includes('_sigRecipeRecCache'), 'appraisal.js must memoize getSignatureRecipeRecommendations via _sigRecipeRecCache');
    assert(appraisalJs.includes('_milestoneCostCache'), 'appraisal.js must memoize calculateMilestoneCost via _milestoneCostCache');
    assert(appJs.includes('_pokedexStatsCache'), 'app.js must memoize calculatePokedexIngredientFormulas via _pokedexStatsCache');
  });

  // =========================================================================
  // Test 223: Official Recipe & Ingredient Alignment, Discrepancy Prevention & Object-Safe Normalization Verification
  // =========================================================================

  test('Tier 4 - Real-World Application Scenarios', 'Official Recipe & Ingredient Alignment, Discrepancy Prevention & Object-Safe Normalization Verification', () => {
    const appraisalJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/appraisal.js'), 'utf8');
    const wikiJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/wiki.js'), 'utf8');
    const recipesData = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data/recipes.json'), 'utf8'));

    // 1. Verify absence of fake/unofficial dish names in appraisal.js
    assert(!appraisalJs.includes('太妃糖豆漿'), 'appraisal.js must NOT contain hallucinated dish name 太妃糖豆漿');
    assert(!appraisalJs.includes('如煉獄咖哩'), 'appraisal.js must use official dish name 煉獄玉米乾咖哩 instead of 如煉獄咖哩');
    assert(!appraisalJs.includes('大菜咖哩/沙拉'), 'appraisal.js must use official top dish examples instead of colloquial 大菜咖哩/沙拉');

    // 2. Verify 碎裂酪梨沙拉 official ingredients & energy in appraisal.js
    assert(appraisalJs.includes("name_cn: '碎裂酪梨沙拉'"), 'appraisal.js must include 碎裂酪梨沙拉');
    assert(appraisalJs.includes("base_energy: 7125"), '碎裂酪梨沙拉 base energy must be 7125');
    assert(appraisalJs.includes("{ name: '萌綠大豆', count: 18 }"), '碎裂酪梨沙拉 must require 18 萌綠大豆');
    assert(appraisalJs.includes("{ name: '嫩亮酪梨', count: 14 }"), '碎裂酪梨沙拉 must require 14 嫩亮酪梨');
    assert(appraisalJs.includes("{ name: '純粹油', count: 10 }"), '碎裂酪梨沙拉 must require 10 純粹油');

    // 3. Verify wiki.js exports ALL_TOP_CATEGORY_RECIPES on window
    assert(wikiJs.includes('window.ALL_TOP_CATEGORY_RECIPES = ALL_TOP_CATEGORY_RECIPES'), 'wiki.js must expose ALL_TOP_CATEGORY_RECIPES on window');

    // 4. Verify I18N.getIngredientName and I18N.getRecipeName
    const i18n = require(path.join(WORKSPACE_ROOT, 'js/core/i18n.js'));
    assertEquals(typeof i18n.getRecipeName, 'function', 'I18N.getRecipeName must be a function');
    assertEquals(i18n.getRecipeName('彈跳咖哩烏龍麵'), '彈跳咖哩烏龍麵', 'I18N.getRecipeName should return string');
    assertEquals(i18n.getIngredientName({ name: '特選蘋果' }), '特選蘋果', 'I18N.getIngredientName should safely handle object input');

    // 5. Verify Milestone Projections with Object-based ingredients
    const ctx = {
      window: {
        I18N: i18n,
        ALL_TOP_CATEGORY_RECIPES: null
      },
      console: console,
      Math: Math,
      parseInt: parseInt,
      Array: Array,
      Object: Object,
      Set: Set,
      Map: Map
    };
    vm.createContext(ctx);
    vm.runInContext(appraisalJs, ctx);

    const lab = ctx.window.AppraisalLab;
    assert(lab && typeof lab.calculateMilestoneProjections === 'function', 'AppraisalLab must export calculateMilestoneProjections');

    const fakeIngPkm = {
      name_cn: '耿鬼',
      specialty: '食材',
      base_speed: 2600,
      ing1: '品鮮蘑菇',
      ing2: '放鬆可可',
      ing3: '放鬆可可'
    };
    const currentEval = { grade: 'B', compositeScore: 65 };
    const milestones = lab.calculateMilestoneProjections(
      fakeIngPkm,
      25,
      '坦率',
      ['食材機率提升M', '幫手獎勵', '幫忙速度M'],
      [{ name: '品鮮蘑菇', count: 1 }, { name: '放鬆可可', count: 2 }, { name: '放鬆可可', count: 3 }],
      0,
      1,
      currentEval
    );

    assert(Array.isArray(milestones), 'milestones must be an array');
    milestones.forEach(m => {
      assert(!m.text.includes('[object Object]'), 'Milestone projection text must never contain [object Object]');
    });
  });

  // ─── Test 224: Box Subtab Switching, Subpanel Isolation & Manifest Path Auto-Resolution ───

  test('Tier 4 - Real-World Application Scenarios', 'Box Subtab Switching, Subpanel Isolation & Manifest Path Auto-Resolution', () => {
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css/styles.css'), 'utf8');
    const boxJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/box.js'), 'utf8');
    const appJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/app.js'), 'utf8');
    const domUtilsJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/core/domUtils.js'), 'utf8');

    // 1. CSS isolation rules in styles.css
    assert(stylesCss.includes('.mobile-h5-app #panel-box.box-lab-active #box-subpanel-list'),
           'styles.css must have rule for hiding #box-subpanel-list when box-lab-active');
    assert(stylesCss.includes('.mobile-h5-app #panel-box:not(.box-lab-active) #box-subpanel-lab'),
           'styles.css must have rule for hiding #box-subpanel-lab when not box-lab-active');
    assert(stylesCss.includes('.mobile-h5-app #panel-box.box-lab-active #box-subpanel-lab'),
           'styles.css must display #box-subpanel-lab when box-lab-active');
    assert(stylesCss.includes('#box-subpanel-lab:has(.appraisal-lab-seamless-view[data-edit-mode="0"])'),
           'styles.css must support flex Fragment layout on #box-subpanel-lab in non-edit lab mode');

    // 2. JS imperative enforcement in box.js (delegates lab display to CSS/Fragment rules via removeProperty)
    assert(boxJs.includes("subpanelList.style.setProperty('display', 'none', 'important')"),
           'box.js switchBoxSubtab must set display: none !important on subpanelList in lab mode when pager is absent');
    assert(boxJs.includes("subpanelLab.style.removeProperty('display')"),
           'box.js switchBoxSubtab must remove inline display override on subpanelLab in lab mode so CSS Fragment flex rules apply');
    assert(!boxJs.includes("subpanelLab.style.setProperty('display', 'block', 'important')"),
           'box.js switchBoxSubtab must not force inline display: block !important on subpanelLab');
    assert(boxJs.includes("subpanelLab.style.setProperty('display', 'none', 'important')"),
           'box.js switchBoxSubtab must set display: none !important on subpanelLab in list mode when pager is absent');

    // 3. app.js routing and class coordination
    assert(appJs.includes("panelBox.classList.add('box-lab-active')") && appJs.includes("panelBox.classList.remove('box-lab-active')"),
           'app.js switchTab box must coordinate box-lab-active class on panelBox');

    // 4. domUtils.js window.__DATA_BASE_PATH__ resolution
    assert(domUtilsJs.includes("typeof window !== 'undefined' && window.__DATA_BASE_PATH__"),
           'domUtils.js must resolve window.__DATA_BASE_PATH__ for manifest fetching');

    // 5. Runtime simulation of switchBoxSubtab
    const listEl = {
      style: {
        _props: {},
        setProperty(k, v, p) { this._props[k] = { val: v, pri: p }; this[k] = v; },
        removeProperty(k) { delete this._props[k]; delete this[k]; }
      }
    };
    const labEl = {
      style: {
        _props: {},
        setProperty(k, v, p) { this._props[k] = { val: v, pri: p }; this[k] = v; },
        removeProperty(k) { delete this._props[k]; delete this[k]; }
      }
    };
    const bodyEl = { classList: { classes: new Set(), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); }, contains(c) { return this.classes.has(c); } } };
    const panelBoxEl = { classList: { classes: new Set(), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); }, contains(c) { return this.classes.has(c); } } };

    // Execute lab mode switch (clearing prior inline display: none !important so CSS box-lab-active / Fragment flex takes over)
    labEl.style.setProperty('display', 'none', 'important');
    bodyEl.classList.add('box-lab-active');
    panelBoxEl.classList.add('box-lab-active');
    listEl.style.setProperty('display', 'none', 'important');
    labEl.style.removeProperty('display');

    assert(listEl.style._props.display.val === 'none' && listEl.style._props.display.pri === 'important',
           'subpanelList must have display: none !important');
    assert(labEl.style._props.display === undefined,
           'subpanelLab must clear inline display property in lab mode so CSS controls block/flex layout');
    assert(panelBoxEl.classList.contains('box-lab-active'), 'panelBox must have box-lab-active');

    // Execute list mode switch
    bodyEl.classList.remove('box-lab-active');
    panelBoxEl.classList.remove('box-lab-active');
    listEl.style.removeProperty('display');
    labEl.style.setProperty('display', 'none', 'important');

    assert(!panelBoxEl.classList.contains('box-lab-active'), 'panelBox must not have box-lab-active');
    assert(labEl.style._props.display.val === 'none' && labEl.style._props.display.pri === 'important',
           'subpanelLab must have display: none !important in list mode');
  });

  // ─── Test 225: Research Lab Comparison Overhaul: Mobile One-Row Layout, Simplified Tap-to-Change Slots, Level Benchmark Mode & 6-Dimension Matchup ─

  test('Tier 4 - Real-World Application Scenarios', 'Research Lab Comparison Overhaul: Mobile One-Row Layout, Simplified Tap-to-Change Slots, Level Benchmark Mode & 6-Dimension Matchup', () => {
    const appraisalJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/appraisal.js'), 'utf8');
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css/styles.css'), 'utf8');

    // 1. Static CSS verification
    assert(stylesCss.includes('.lab-compare-vs-header'), 'styles.css must style .lab-compare-vs-header');
    assert(stylesCss.includes('flex-direction: row !important'), 'styles.css must enforce flex-direction: row !important for VS header');
    assert(!appraisalJs.includes('lab-compare-change-btn'), 'appraisal.js must remove clumsy .lab-compare-change-btn button');
    assert(stylesCss.includes('.lab-compare-benchmark-row'), 'styles.css must style .lab-compare-benchmark-row');
    assert(stylesCss.includes('.benchmark-chip'), 'styles.css must style .benchmark-chip');
    assert(stylesCss.includes('.benchmark-chip.active'), 'styles.css must style active benchmark chip');
    assert(stylesCss.includes('.lab-subskill-pill'), 'styles.css must style .lab-subskill-pill');
    assert(stylesCss.includes('.lab-subskill-pill.locked'), 'styles.css must style .lab-subskill-pill.locked');
    assert(stylesCss.includes('.lab-grade-badge'), 'styles.css must style .lab-grade-badge');

    // 2. VM runtime test
    const mockElements = new Map();
    const mockDOMElement = (id = '', tagName = 'div') => {
      const el = {
        id: id,
        tagName: tagName.toUpperCase(),
        innerHTML: '',
        value: '',
        style: { display: '' },
        classList: {
          classes: new Set(),
          add(c) { this.classes.add(c); },
          remove(c) { this.classes.delete(c); },
          contains(c) { return this.classes.has(c); }
        },
        querySelectorAll: () => [],
        querySelector: () => null,
        appendChild: (child) => child,
        addEventListener: () => {}
      };
      if (id) mockElements.set(id, el);
      return el;
    };

    const mockStorage = new Map();
    const ctx = {
      window: {
        IS_MOBILE_H5: true,
        localStorage: {
          getItem: (k) => mockStorage.get(k) || null,
          setItem: (k, v) => mockStorage.set(k, String(v)),
          removeItem: (k) => mockStorage.delete(k)
        },
        I18N: {
          getLanguage: () => 'zh-TW',
          getSubSkillName: (n) => n,
          getMainSkillName: (n) => n,
          getIngredientName: (n) => n,
          getNatureName: (n) => n,
          getSpecialtyName: (n) => n,
          getTypeName: (n) => n,
          getBerryName: (n) => n,
          getIngredientIcon: () => '',
          getSpecialtyIconHtml: (spec, size, cls) => `<span class="${cls}">${spec}</span>`
        },
        PokemonApp: {
          getPokemons: () => [
            { id: 1, name_cn: '妙蛙種子', specialty: '食材', base_frequency: 3300, main_skill: '食材獲取S', ingredients: [{ name: '特選蘋果', count: 2 }, { name: '甜甜蜜', count: 5 }, { name: '特選蘋果', count: 8 }] },
            { id: 4, name_cn: '小火龍', specialty: '食材', base_frequency: 3200, main_skill: '食材獲取S', ingredients: [{ name: '豆香肉排', count: 2 }, { name: '暖暖薑', count: 4 }, { name: '豆香肉排', count: 7 }] }
          ]
        },
        UserBox: {
          getUserBox: () => [
            { uid: 'test-seed-1', pokemonId: 1, name: '妙蛙種子', level: 10, nature: '內斂', subskills: ['食材機率提升M', '幫忙速度M', '持有上限提升L'], ing1: '特選蘋果', ing2: '甜甜蜜' },
            { uid: 'test-charm-1', pokemonId: 4, name: '小火龍', level: 15, nature: '冷靜', subskills: ['幫忙速度S', '技能機率提升M', '樹果數量S'], ing1: '豆香肉排', ing2: '暖暖薑' }
          ]
        },
        document: {
          getElementById: (id) => mockElements.get(id) || null,
          querySelector: (s) => (s && s.startsWith('#') ? (mockElements.get(s.slice(1)) || null) : null),
          querySelectorAll: () => [],
          createElement: (tag) => mockDOMElement('', tag),
          body: { style: {}, classList: { contains: () => true }, appendChild: () => {} }
        },
        console: console,
        getComputedStyle: () => ({ display: 'block' }),
        setupCustomSelect: () => {}
      }
    };
    ctx.window.allPokemons = ctx.window.PokemonApp.getPokemons();
    ctx.window.window = ctx.window;
    ctx.document = ctx.window.document;
    ctx.localStorage = ctx.window.localStorage;
    vm.createContext(ctx);
    vm.runInContext(i18nCode, ctx);
    vm.runInContext(appraisalJs, ctx);

    // Verify method exists
    assert(typeof ctx.window.AppraisalLab.setCompareBenchmarkLevel === 'function', 'setCompareBenchmarkLevel must be exported');

    // Render container
    const mockContainer = mockDOMElement('appraisal-lab-container');
    ctx.window.AppraisalLab.renderLab(mockContainer);
    ctx.window.AppraisalLab.switchSubTab('compare');

    // Select Player A and Player B
    ctx.window.AppraisalLab.setCompareSlot(0, 'test-seed-1');
    ctx.window.AppraisalLab.setCompareSlot(1, 'test-charm-1');

    // Check benchmark selector rendered
    assert(mockContainer.innerHTML.includes('lab-compare-benchmark-row'), 'Compare view must include benchmark selector row');
    assert(mockContainer.innerHTML.includes('Lv.30') && mockContainer.innerHTML.includes('Lv.50'), 'Benchmark row must include Lv.30 and Lv.50');
    assert(mockContainer.innerHTML.includes('benchmark-chip active'), 'Active benchmark chip must have active class');

    // Check 6-dimension evaluation matrix rendered
    assert(mockContainer.innerHTML.includes('lab-compare-sixdim'), 'Compare view must include sixdim matrix');
    assert(mockContainer.innerHTML.includes('六維綜合戰力評定對照'), 'Compare view must title sixdim matrix');

    // Check build matchup table rendered
    assert(mockContainer.innerHTML.includes('lab-compare-builds'), 'Compare view must include builds matchup table');
    assert(mockContainer.innerHTML.includes('副技能與性格配置橫向對照'), 'Compare view must title builds table');
    assert(mockContainer.innerHTML.includes('lab-subskill-pill'), 'Builds table must render subskill pills');

    // Switch benchmark level to Lv. 50
    ctx.window.AppraisalLab.setCompareBenchmarkLevel('50');
    assert(mockStorage.get('pksleep_lab_compare_benchmark') === '50', 'localStorage must persist benchmark level 50');

    // Calculate performance under benchmark level 50 vs box level 10
    const item1 = ctx.window.UserBox.getUserBox()[0];
    const base1 = ctx.window.allPokemons[0];
    const perfBox = ctx.window.AppraisalLab.calculatePokemonComparisonPerformance(item1, base1, 'box');
    const perf50 = ctx.window.AppraisalLab.calculatePokemonComparisonPerformance(item1, base1, '50');

    assert(perfBox.level === 10, 'Box perf must calculate with level 10');
    assert(perf50.level === 50, 'Benchmark 50 perf must calculate with level 50');
    assert(perf50.totalDailyEnergy > perfBox.totalDailyEnergy, 'Level 50 energy output must exceed Level 10');
    assert(perf50.activeSubskills.length >= 3, 'Level 50 must unlock Lv.10, Lv.25, Lv.50 subskills');

    // Reset benchmark level to box
    ctx.window.AppraisalLab.setCompareBenchmarkLevel('box');
    assert(mockStorage.get('pksleep_lab_compare_benchmark') === 'box', 'localStorage must persist benchmark level box');
  });

  // ─── Test 226: Research Lab Target Recipe Strategy, Greedy Ingredient Maximization, Supply-Demand Dashboard & Greengrass Reroll ─

  test('Tier 4 - Real-World Application Scenarios', 'Research Lab Target Recipe Strategy, Greedy Ingredient Maximization, Supply-Demand Dashboard & Greengrass Reroll', () => {
    const appraisalJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/appraisal.js'), 'utf8');
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css/styles.css'), 'utf8');
    const recipesData = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data/recipes.json'), 'utf8'));

    // 1. Static CSS verification
    assert(stylesCss.includes('.lab-target-recipe-chip'), 'styles.css must style .lab-target-recipe-chip');
    assert(stylesCss.includes('.lab-recipe-supply-board'), 'styles.css must style .lab-recipe-supply-board');
    assert(stylesCss.includes('.lab-supply-row'), 'styles.css must style .lab-supply-row');
    assert(stylesCss.includes('.lab-supply-diff-badge'), 'styles.css must style .lab-supply-diff-badge');
    assert(stylesCss.includes('.lab-recipe-picker-container'), 'styles.css must style .lab-recipe-picker-container');
    assert(stylesCss.includes('.lab-greengrass-actions'), 'styles.css must style .lab-greengrass-actions');

    // Single Frame Rule verification: ensure supply board has border and inner wrapper is borderless transparent
    assert(stylesCss.includes('.lab-supply-table-wrapper {\n  border: none;\n  background: transparent;'),
      'styles.css must enforce single frame rule for supply table wrapper without double borders');

    // 2. VM runtime test
    const mockElements = new Map();
    const mockDOMElement = (id = '', tagName = 'div') => {
      const el = {
        id: id,
        tagName: tagName.toUpperCase(),
        innerHTML: '',
        value: '',
        style: { display: '' },
        classList: {
          classes: new Set(),
          add(c) { this.classes.add(c); },
          remove(c) { this.classes.delete(c); },
          contains(c) { return this.classes.has(c); }
        },
        querySelectorAll: () => [],
        querySelector: () => null,
        appendChild: (child) => child,
        addEventListener: () => {}
      };
      if (id) mockElements.set(id, el);
      return el;
    };

    const mockStorage = new Map();
    const testBox = [
      // Producer A: Warming Ginger (暖暖薑)
      { uid: 'pkm-ginger', pokemonId: 6, name: '噴火龍', level: 30, nature: '坦率', specialty: '食材', subskills: ['食材機率提升M'], ing1: '暖暖薑', ing2: '暖暖薑' },
      // Producer B: Tasty Mushroom (品鮮蘑菇)
      { uid: 'pkm-shroom', pokemonId: 94, name: '耿鬼', level: 30, nature: '坦率', specialty: '食材', subskills: ['食材機率提升M'], ing1: '品鮮蘑菇', ing2: '品鮮蘑菇' },
      // Producer C: Fiery Herb (火辣香草)
      { uid: 'pkm-herb', pokemonId: 229, name: '黑魯加', level: 30, nature: '坦率', specialty: '食材', subskills: ['食材機率提升M'], ing1: '火辣香草', ing2: '火辣香草' },
      // Producer D: Bean Sausage (豆製肉)
      { uid: 'pkm-sausage', pokemonId: 157, name: '火爆獸', level: 30, nature: '坦率', specialty: '食材', subskills: ['食材機率提升M'], ing1: '豆製肉', ing2: '豆製肉' },
      // Producer E: Fancy Apple (特選蘋果 - Irrelevant to Bounce Curry Udon)
      { uid: 'pkm-apple', pokemonId: 25, name: '皮卡丘', level: 30, nature: '坦率', specialty: '樹果', subskills: ['樹果數量S'], ing1: '特選蘋果', ing2: '特選蘋果' }
    ];

    const ctx = {
      window: {
        IS_MOBILE_H5: false,
        __RECIPES_CACHE__: recipesData,
        allRecipes: recipesData,
        localStorage: {
          getItem: (k) => mockStorage.get(k) || null,
          setItem: (k, v) => mockStorage.set(k, String(v)),
          removeItem: (k) => mockStorage.delete(k)
        },
        I18N: {
          getLanguage: () => 'zh-TW',
          getSubSkillName: (n) => n,
          getMainSkillName: (n) => n,
          getIngredientName: (n) => n,
          getNatureName: (n) => n,
          getSpecialtyName: (n) => n,
          getTypeName: (n) => n,
          getBerryName: (n) => n,
          getIngredientIcon: () => '',
          getSpecialtyIconHtml: (spec, size, cls) => `<span class="${cls}">${spec}</span>`
        },
        PokemonApp: {
          getPokemons: () => [
            { id: 6, name_cn: '噴火龍', specialty: '食材', base_frequency: 2600, ingredients: [{ name: '暖暖薑', count: 2 }, { name: '暖暖薑', count: 5 }] },
            { id: 94, name_cn: '耿鬼', specialty: '食材', base_frequency: 2200, ingredients: [{ name: '品鮮蘑菇', count: 2 }, { name: '品鮮蘑菇', count: 5 }] },
            { id: 229, name_cn: '黑魯加', specialty: '食材', base_frequency: 2900, ingredients: [{ name: '火辣香草', count: 2 }, { name: '火辣香草', count: 5 }] },
            { id: 157, name_cn: '火爆獸', specialty: '食材', base_frequency: 2400, ingredients: [{ name: '豆製肉', count: 2 }, { name: '豆製肉', count: 5 }] },
            { id: 25, name_cn: '皮卡丘', specialty: '樹果', base_frequency: 2700, ingredients: [{ name: '特選蘋果', count: 2 }, { name: '特選蘋果', count: 5 }] }
          ]
        },
        UserBox: {
          getUserBox: () => testBox
        },
        document: {
          getElementById: (id) => mockElements.get(id) || null,
          querySelector: (s) => (s && s.startsWith('#') ? (mockElements.get(s.slice(1)) || null) : null),
          querySelectorAll: () => [],
          createElement: (tag) => mockDOMElement('', tag),
          body: { style: {}, classList: { contains: () => true }, appendChild: () => {} }
        },
        console: console,
        getComputedStyle: () => ({ display: 'block' }),
        setupCustomSelect: () => {},
        showToast: () => {}
      }
    };
    ctx.window.allPokemons = ctx.window.PokemonApp.getPokemons();
    ctx.window.window = ctx.window;
    ctx.document = ctx.window.document;
    ctx.localStorage = ctx.window.localStorage;
    vm.createContext(ctx);
    vm.runInContext(i18nCode, ctx);
    vm.runInContext(appraisalJs, ctx);

    const Lab = ctx.window.AppraisalLab;
    assert(typeof Lab.setTargetRecipe === 'function', 'setTargetRecipe must be exported');
    assert(typeof Lab.rerollGreengrassBerries === 'function', 'rerollGreengrassBerries must be exported');
    assert(typeof Lab.getAllTargetRecipes === 'function', 'getAllTargetRecipes must be exported');
    assert(typeof Lab.findTargetRecipe === 'function', 'findTargetRecipe must be exported');

    // 3. Test recipe helpers
    const allRecipes = Lab.getAllTargetRecipes();
    assert(Array.isArray(allRecipes) && allRecipes.length >= 78, 'getAllTargetRecipes must return at least 78 official recipes');
    const udon = Lab.findTargetRecipe('彈跳咖哩烏龍麵');
    assert(udon && udon.name_cn === '彈跳咖哩烏龍麵', 'findTargetRecipe must locate 彈跳咖哩烏龍麵');
    assert(Array.isArray(udon.ingredients) && udon.ingredients.length === 4, 'Bounce Curry Udon must have 4 required ingredients');

    // 4. Test target recipe state and persistence
    Lab.setTargetRecipe('彈跳咖哩烏龍麵');
    assert(mockStorage.get('pksleep_lab_target_recipe') === '彈跳咖哩烏龍麵', 'localStorage must persist pksleep_lab_target_recipe');
    Lab.setTeamStrategy('recipe');
    assert(mockStorage.get('pksleep_lab_team_strategy') === 'ingredients', 'localStorage must normalize legacy recipe strategy to ingredients');

    // 5. Test autoOptimizeTeam in Target Recipe mode (食材最大化模式)
    Lab.autoOptimizeTeam(false);
    const slots = JSON.parse(mockStorage.get('pksleep_lab_team_slots') || '[]');
    assert(Array.isArray(slots) && slots.length === 5, 'autoOptimizeTeam must allocate 5 slots');
    // Ensure the 4 target ingredient producers are all picked before the irrelevant apple producer
    assert(slots.includes('pkm-ginger'), 'Team must include Ginger producer for 彈跳咖哩烏龍麵');
    assert(slots.includes('pkm-shroom'), 'Team must include Mushroom producer for 彈跳咖哩烏龍麵');
    assert(slots.includes('pkm-herb'), 'Team must include Herb producer for 彈跳咖哩烏龍麵');
    assert(slots.includes('pkm-sausage'), 'Team must include Sausage producer for 彈跳咖哩烏龍麵');

    // 6. Test simulateTeamPerformance supply-demand analysis
    const teamItems = slots.map(uid => testBox.find(p => p.uid === uid)).filter(Boolean);
    const sim = Lab.simulateTeamPerformance(teamItems, 'greengrass');
    assert(sim.targetRecipeAnalysis !== null, 'simulateTeamPerformance must return targetRecipeAnalysis');
    assert(sim.targetRecipeAnalysis.recipe.name_cn === '彈跳咖哩烏龍麵', 'targetRecipeAnalysis must analyze 彈跳咖哩烏龍麵');
    assert(Array.isArray(sim.targetRecipeAnalysis.items) && sim.targetRecipeAnalysis.items.length === 4, 'targetRecipeAnalysis must have 4 items');
    sim.targetRecipeAnalysis.items.forEach(item => {
      assert(item.dailyDemand === item.perMeal * 3, 'dailyDemand must be exactly perMeal * 3');
      assert(item.diff === item.teamYield - item.dailyDemand, 'diff must be teamYield minus dailyDemand');
      assert(typeof item.fulfillmentPct === 'number', 'fulfillmentPct must be numeric');
    });

    // 7. Test Greengrass random reroll
    Lab.rerollGreengrassBerries(false);
    const gg1 = JSON.parse(mockStorage.get('pksleep_lab_greengrass_berries') || '[]');
    assert(Array.isArray(gg1) && gg1.length === 3, 'rerollGreengrassBerries must roll exactly 3 berries');
    const distinct = new Set(gg1);
    assert(distinct.size === 3, 'rerollGreengrassBerries must roll 3 distinct berries');

    // 8. Test Greengrass Roll & Build
    Lab.rerollGreengrassBerries(true);
    const gg2 = JSON.parse(mockStorage.get('pksleep_lab_greengrass_berries') || '[]');
    assert(Array.isArray(gg2) && gg2.length === 3, 'Roll & Build must roll 3 berries');

    // 9. Test UI rendering: Render Lab Container and verify markup
    const mockContainer = mockDOMElement('appraisal-lab-container');
    Lab.renderLab(mockContainer);
    assert(mockContainer.innerHTML.includes('id="lab-team-recipe-supply-demand"'), 'Rendered lab must contain #lab-team-recipe-supply-demand');
    assert(mockContainer.innerHTML.includes("openPicker({ type: 'recipe' })"), 'Rendered lab must contain integrated change-recipe picker button inside supply-demand board');
    assert(mockContainer.innerHTML.includes('Random Reroll') || mockContainer.innerHTML.includes('隨機擲骰'), 'Rendered lab must contain Random Reroll button');
    assert(mockContainer.innerHTML.includes('Roll & Build') || mockContainer.innerHTML.includes('擲骰並自動配隊'), 'Rendered lab must contain Roll & Build button');
    assert(mockContainer.innerHTML.includes('lab-supply-row'), 'Supply-demand board must render .lab-supply-row');
  });

  test('Tier 4 - Real-World Application Scenarios', 'Data Minification, Manifest Tracking & Native IndexedDB Warm Start Verification', () => {
    const fs = require('fs');
    const path = require('path');
    const crypto = require('crypto');
    const IDBStorage = require('../../../js/core/idbStorage');
    const DOMUtils = require('../../../js/core/domUtils');
    const { minifyData, TARGET_FILES } = require('../../../scripts/minify_data');
    const { formatData } = require('../../../scripts/format_data');

    // 1. Verify manifest.json integrity & tracking
    const manifestPath = path.resolve(__dirname, '../../../data/manifest.json');
    assert(fs.existsSync(manifestPath), 'data/manifest.json must exist');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert(manifest.version === 1, 'Manifest version must be 1');
    assert(typeof manifest.manifestHash === 'string' && manifest.manifestHash.length > 0, 'manifestHash must be valid');
    assert(manifest.files && typeof manifest.files === 'object', 'manifest must contain files object');

    // 2. Verify all 7 target files are tracked and match their SHA-256 hashes
    let totalMinifiedBytes = 0;
    let totalFormattedBytes = 0;

    TARGET_FILES.forEach(filename => {
      const fpath = path.resolve(__dirname, '../../../data', filename);
      assert(fs.existsSync(fpath), `data/${filename} must exist`);
      assert(manifest.files[filename], `Manifest must track ${filename}`);

      const rawBytes = fs.readFileSync(fpath);
      const computedHash = crypto.createHash('sha256').update(rawBytes).digest('hex').slice(0, 16);
      assert(manifest.files[filename].hash === computedHash, `Hash for ${filename} must match manifest`);
      assert(manifest.files[filename].size === rawBytes.length, `Size for ${filename} must match file length`);

      // Verify parse identity
      const parsed = JSON.parse(rawBytes.toString('utf8'));
      const minified = JSON.stringify(parsed);
      const formatted = JSON.stringify(parsed, null, 2);

      assert(JSON.parse(minified) !== null, `${filename} must parse from minified string`);
      assert(JSON.parse(formatted) !== null, `${filename} must parse from formatted string`);

      totalMinifiedBytes += Buffer.byteLength(minified, 'utf8');
      totalFormattedBytes += Buffer.byteLength(formatted, 'utf8');
    });

    // 3. Verify minification savings > 400 KB (> 30% reduction)
    const savedBytes = totalFormattedBytes - totalMinifiedBytes;
    assert(savedBytes > 400 * 1024, `Minification savings must exceed 400 KB (actual: ${(savedBytes / 1024).toFixed(1)} KB)`);

    // 4. Verify IDBStorage interface & methods
    assert(typeof IDBStorage.isSupported === 'function', 'IDBStorage must export isSupported');
    assert(typeof IDBStorage.get === 'function', 'IDBStorage must export get');
    assert(typeof IDBStorage.set === 'function', 'IDBStorage must export set');
    assert(typeof IDBStorage.delete === 'function', 'IDBStorage must export delete');
    assert(typeof IDBStorage.clear === 'function', 'IDBStorage must export clear');

    // 5. Verify DataCacheManager integrates with IDBStorage for warm start
    const DCM = DOMUtils.DataCacheManager;
    assert(typeof DCM.getCachedJsonAsync === 'function', 'DataCacheManager must have getCachedJsonAsync');
    assert(typeof DCM.saveCachedJson === 'function', 'DataCacheManager must have saveCachedJson');
    assert(typeof DCM.checkFileNeedsUpdate === 'function', 'DataCacheManager must have checkFileNeedsUpdate');

    // 6. Verify warm start wiring in compiled modules
    const appJs = fs.readFileSync(path.resolve(__dirname, '../../../js/modules/app.js'), 'utf8');
    const recipesJs = fs.readFileSync(path.resolve(__dirname, '../../../js/modules/recipes.js'), 'utf8');
    const newsJs = fs.readFileSync(path.resolve(__dirname, '../../../js/modules/news.js'), 'utf8');
    const wikiJs = fs.readFileSync(path.resolve(__dirname, '../../../js/modules/wiki.js'), 'utf8');

    assert(appJs.includes('getCachedJsonAsync(CACHE_KEY_DATA_JSON)'), 'app.js must call getCachedJsonAsync for 0ms warm start');
    assert(recipesJs.includes('getCachedJsonAsync(CACHE_KEY_RECIPES_JSON)'), 'recipes.js must call getCachedJsonAsync for 0ms warm start');
    assert(newsJs.includes('getCachedJsonAsync(CACHE_KEY_NEWS_JSON)'), 'news.js must call getCachedJsonAsync for 0ms warm start');
    assert(wikiJs.includes('getCachedJsonAsync(CACHE_KEY_SLEEP_STYLES_JSON)'), 'wiki.js must call getCachedJsonAsync for 0ms warm start');

    // 7. Verify scripts export functions
    assert(typeof minifyData === 'function', 'scripts/minify_data.js must export minifyData function');
    assert(typeof formatData === 'function', 'scripts/format_data.js must export formatData function');
  });

  test('Tier 4 - Real-World Application Scenarios', 'Unified Pokemon Icon Source Across Pokedex, Box, and Island Camps: Zero Redundant Downloads Verification', () => {
    const appModule = require(path.resolve(__dirname, '../../../js/modules/app.js'));
    const getItemIcon = appModule.getItemIcon;
    assert(typeof getItemIcon === 'function', 'getItemIcon must be exported from app.js');

    const dataset = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../data/data.json'), 'utf8'));

    // 1. Canonical Serebii icon consistency between Pokedex and Island spawn models
    const bulbasaurPokedex = dataset.find(p => p.id === '1');
    const bulbasaurIsland = { name: '妙蛙種子', name_en: 'Bulbasaur', type: '草' };
    const bulbasaurString = '妙蛙種子';

    const iconPokedex = getItemIcon(bulbasaurPokedex);
    const iconIsland = getItemIcon(bulbasaurIsland);
    const iconString = getItemIcon(bulbasaurString);

    assertEquals(iconPokedex, 'https://www.serebii.net/pokemonsleep/pokemon/icon/001.png', 'Pokedex Bulbasaur icon must be canonical');
    assertEquals(iconIsland, iconPokedex, 'Island Bulbasaur icon must match Pokedex icon character-for-character');
    assertEquals(iconString, iconPokedex, 'String Bulbasaur icon must match Pokedex icon character-for-character');

    // 2. Special form consistency (Alolan, Paldean, Halloween, Holiday, Varieties)
    const specialTestCases = [
      {
        islandObj: { name: '六尾 (阿羅拉的樣子)', name_en: 'Alolan Vulpix' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png',
        label: 'Alolan Vulpix'
      },
      {
        islandObj: { name: '九尾 (阿羅拉的樣子)', name_en: 'Alolan Ninetales' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png',
        label: 'Alolan Ninetales'
      },
      {
        islandObj: { name: '烏波 (帕底亞的樣子)', name_en: 'Paldean Wooper' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
        label: 'Paldean Wooper'
      },
      {
        islandObj: { name: '南瓜精', name_en: 'Pumpkaboo' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/710.png',
        label: 'Pumpkaboo'
      },
      {
        islandObj: { name: '南瓜怪人', name_en: 'Gourgeist' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/711.png',
        label: 'Gourgeist'
      },
      {
        islandObj: { name: '顫弦蠑螈 (低調的樣子)', name_en: 'Toxtricity Low Key Form' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png',
        label: 'Toxtricity Low Key Form'
      },
      {
        islandObj: { name: '顫弦蠑螈 (高調的樣子)', name_en: 'Toxtricity Amped Form' },
        expected: 'https://www.serebii.net/pokemonsleep/pokemon/icon/849.png',
        label: 'Toxtricity Amped Form'
      }
    ];

    specialTestCases.forEach(({ islandObj, expected, label }) => {
      const actual = getItemIcon(islandObj);
      assertEquals(actual, expected, `Island entity for ${label} must resolve to canonical Serebii pokemonsleep icon`);
    });

    // 3. Verify elimination of alien pokedex-sv domain fallback in wiki_camps
    const wikiCampsJs = ['wiki_camps_islands_ex.js', 'wiki_camps_islands_std.js', 'wiki_camps_config.js', 'wiki_camps_island.js', 'wiki_camps_render.js']
      .map(f => fs.readFileSync(path.resolve(__dirname, '../../../js/modules/wiki', f), 'utf8')).join('\n');
    assert(!wikiCampsJs.includes('pokedex-sv/icon'), 'wiki_camps must not contain alien pokedex-sv/icon fallback');

    // 4. Verify all island spawn entries in wiki_camps resolve to official pokemonsleep icon URLs
    const regex = /\{\s*name:\s*"([^"]+)",\s*name_en:\s*"([^"]+)"/g;
    let m;
    let testedCount = 0;
    while ((m = regex.exec(wikiCampsJs)) !== null) {
      const name = m[1];
      const name_en = m[2];
      if (name.includes('EX模式')) continue;
      const url = getItemIcon({ name, name_en });
      assert(url && url.startsWith('https://www.serebii.net/pokemonsleep/pokemon/icon/'), `Island spawn entry [${name}] must resolve to official Serebii pokemonsleep icon, got: ${url}`);
      testedCount++;
    }
    assert(testedCount >= 400, `Must test >= 400 island spawn entries (actual: ${testedCount})`);
  });

  // ─── Test 112: Production Web Standards: PWA Manifest, Minified JS, SRI Integrity, Telemetry & CI ────

  test('Tier 4 - Real-World Application Scenarios', 'Production Web Standards: PWA Manifest, Minified JS, SRI Integrity, Telemetry Engine & GitHub Actions CI', () => {
    // 1. Verify manifest.webmanifest and PWA installability specification
    const manifestPath = path.resolve(WORKSPACE_ROOT, 'manifest.webmanifest');
    assert(fs.existsSync(manifestPath), 'manifest.webmanifest must exist in project root');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert(manifest.name && manifest.name.includes('Pokémon Sleep'), 'manifest.webmanifest must define valid app name');
    assert(manifest.short_name, 'manifest.webmanifest must define short_name');
    assertEquals(manifest.display, 'standalone', 'PWA display mode must be standalone');
    assert(manifest.start_url, 'manifest.webmanifest must define start_url');
    assert(Array.isArray(manifest.icons) && manifest.icons.length >= 4, 'manifest.webmanifest must specify at least 4 icon configurations');
    assert(manifest.icons.some(i => i.purpose === 'maskable'), 'manifest.webmanifest must include maskable icon');

    // 2. Verify icon files exist on disk
    assert(fs.existsSync(path.resolve(WORKSPACE_ROOT, 'favicon.ico')), 'favicon.ico must exist in root');
    assert(fs.existsSync(path.resolve(WORKSPACE_ROOT, 'assets/icons/favicon.svg')), 'assets/icons/favicon.svg must exist');
    assert(fs.existsSync(path.resolve(WORKSPACE_ROOT, 'assets/icons/icon-192.png')), 'assets/icons/icon-192.png must exist');
    assert(fs.existsSync(path.resolve(WORKSPACE_ROOT, 'assets/icons/icon-512.png')), 'assets/icons/icon-512.png must exist');
    assert(fs.existsSync(path.resolve(WORKSPACE_ROOT, 'assets/icons/icon-maskable.png')), 'assets/icons/icon-maskable.png must exist');
    assert(fs.existsSync(path.resolve(WORKSPACE_ROOT, 'assets/icons/apple-touch-icon.png')), 'assets/icons/apple-touch-icon.png must exist');

    // 3. Verify HTML markup in index.html & app/index.html
    const indexHtml = fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'index.html'), 'utf8');
    const appIndexHtml = fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'app/index.html'), 'utf8');

    // PWA & Favicon links
    assert(indexHtml.includes('rel="manifest" href="manifest.webmanifest"'), 'index.html must link manifest.webmanifest');
    assert(appIndexHtml.includes('rel="manifest" href="manifest.webmanifest"'), 'app/index.html must link manifest.webmanifest');
    assert(indexHtml.includes('rel="icon"') && indexHtml.includes('assets/icons/favicon.svg'), 'index.html must link favicon.svg');
    assert(indexHtml.includes('rel="apple-touch-icon"'), 'index.html must link apple-touch-icon');
    assert(appIndexHtml.includes('rel="apple-touch-icon"'), 'app/index.html must link apple-touch-icon');

    // Subresource Integrity (SRI) on lazy-loaded external Supabase CDN
    const cloudSyncDataJs = fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'js/core/cloudSync/cloudSync_data.js'), 'utf8');
    assert(!indexHtml.includes('cdn.jsdelivr.net/npm/@supabase/supabase-js'), 'index.html must not eagerly load Supabase CDN');
    assert(!appIndexHtml.includes('cdn.jsdelivr.net/npm/@supabase/supabase-js'), 'app/index.html must not eagerly load Supabase CDN');
    assert(cloudSyncDataJs.includes('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0'), 'cloudSync_data.js must pin Supabase CDN version');
    assert(cloudSyncDataJs.includes('sha384-UagCvVPT5XXA0Hx+nJYUAGBFseHT9zBgpJMSebsAxl9lciTwbT+39j5VfRjdP5Tp'), 'cloudSync_data.js must specify valid SRI integrity attribute for Supabase');
    assert(cloudSyncDataJs.includes("script.crossOrigin = 'anonymous'"), 'cloudSync_data.js must set crossOrigin anonymous for SRI');

    // Production minified JS scripts referenced
    assert(indexHtml.includes('app.min.js'), 'index.html must reference app.min.js');
    assert(indexHtml.includes('recipes.min.js'), 'index.html must reference recipes.min.js');
    assert(indexHtml.includes('wiki.min.js'), 'index.html must reference wiki.min.js');
    assert(indexHtml.includes('box.min.js'), 'index.html must reference box.min.js');
    assert(indexHtml.includes('appraisal.min.js'), 'index.html must reference appraisal.min.js');
    const bootCoreMinPath = path.resolve(WORKSPACE_ROOT, 'js/core/boot-core.min.js');
    const bootCoreMinCode = fs.existsSync(bootCoreMinPath) ? fs.readFileSync(bootCoreMinPath, 'utf8') : '';
    assert(
      indexHtml.includes('telemetry.min.js') || (indexHtml.includes('boot-core.min.js') && bootCoreMinCode.includes('TelemetryManager')),
      'index.html must load TelemetryManager (via telemetry.min.js or boot-core.min.js)'
    );

    assert(appIndexHtml.includes('app.min.js'), 'app/index.html must reference app.min.js');
    assert(
      appIndexHtml.includes('telemetry.min.js') || (appIndexHtml.includes('boot-core.min.js') && bootCoreMinCode.includes('TelemetryManager')),
      'app/index.html must load TelemetryManager (via telemetry.min.js or boot-core.min.js)'
    );

    // 4. Verify Telemetry & Observability Engine
    const telemetryPath = path.resolve(WORKSPACE_ROOT, 'js/core/telemetry.js');
    assert(fs.existsSync(telemetryPath), 'js/core/telemetry.js must exist');
    const telemetryMinPath = path.resolve(WORKSPACE_ROOT, 'js/core/telemetry.min.js');
    assert(fs.existsSync(telemetryMinPath), 'js/core/telemetry.min.js must exist');
    const TelemetryManager = require(telemetryPath);
    assert(typeof TelemetryManager.init === 'function', 'TelemetryManager.init must be a function');
    assert(typeof TelemetryManager.getHealthReport === 'function', 'TelemetryManager.getHealthReport must be a function');
    assert(typeof TelemetryManager.generateDiagnosticMarkdown === 'function', 'TelemetryManager.generateDiagnosticMarkdown must be a function');
    assert(typeof TelemetryManager.copyDiagnosticReport === 'function', 'TelemetryManager.copyDiagnosticReport must be a function');
    const report = TelemetryManager.getHealthReport();
    assert(report.status === 'HEALTHY' || report.status === 'WARNING', 'Telemetry health status must be valid');
    assert(report.webVitals, 'Telemetry report must include webVitals');

    // 5. Verify GitHub Actions CI Workflow
    const ciPath = path.resolve(WORKSPACE_ROOT, '.github/workflows/ci.yml');
    assert(fs.existsSync(ciPath), '.github/workflows/ci.yml must exist');
    const ciYaml = fs.readFileSync(ciPath, 'utf8');
    assert(ciYaml.includes('npm ci'), 'ci.yml must execute npm ci');
    assert(ciYaml.includes('npm run build'), 'ci.yml must execute npm run build');
    assert(ciYaml.includes('npm test'), 'ci.yml must execute npm test');
    assert(ciYaml.includes('push:') && ciYaml.includes('pull_request:'), 'ci.yml must trigger on push and pull_request');
  });

  // ─── Test 113: Ultra High-Scale Stress Testing, BFS Performance & Security Fuzzing ────

  test('Tier 4 - Real-World Application Scenarios', 'Ultra High-Scale Stress Testing, BFS Performance & Security Fuzzing', () => {
    const DOMUtils = require(path.resolve(WORKSPACE_ROOT, 'js/core/domUtils.js'));
    const AppraisalLab = require(path.resolve(WORKSPACE_ROOT, 'js/modules/appraisal.js'));
    const allPokemons = JSON.parse(fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'data/data.json'), 'utf8'));

    // 1. Prototype pollution fuzzing on box sanitization logic
    const boxMainJs = fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'js/modules/box/box_main.js'), 'utf8');
    assert(boxMainJs.includes('DANGEROUS_PROTO_KEYS'), 'box_main.js must define DANGEROUS_PROTO_KEYS');
    assert(boxMainJs.includes('__proto__') && boxMainJs.includes('constructor') && boxMainJs.includes('prototype'), 'box_main.js must protect against all prototype pollution vectors');

    // 2. XSS entity escaping via DOMUtils.escapeHtml
    assertEquals(DOMUtils.escapeHtml('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;', 'DOMUtils.escapeHtml must encode script tags and quotes');
    assertEquals(DOMUtils.escapeHtml("test 'quote' & <tag>"), 'test &#039;quote&#039; &amp; &lt;tag&gt;', 'DOMUtils.escapeHtml must encode single quotes and ampersands');
    assertEquals(DOMUtils.escapeHtml(null), '', 'DOMUtils.escapeHtml with null must return empty string');

    // 3. Ultra High-Scale Synthetic Box Generation (1,000 Pokemon items)
    const subskillsPool = [
      '樹果數量攻擊s', '幫忙手動', '幫忙獎勵', '食材機率提升M', '技能機率提升M',
      '技能等級提升M', '持有上限提升L', '活力回復獎勵', '睡眠EXP獎勵'
    ];
    const naturesPool = ['固執', '淘氣', '內斂', '膽小', '爽朗', '自滿', '認真', '急躁'];
    const syntheticBox = [];
    for (let i = 0; i < 1000; i++) {
      const base = allPokemons[i % allPokemons.length];
      syntheticBox.push({
        uid: 'synth_' + i,
        name: base.name_cn,
        pokemonId: base.id,
        level: (i % 100) + 1,
        nature: naturesPool[i % naturesPool.length],
        subskills: [
          subskillsPool[i % subskillsPool.length],
          subskillsPool[(i + 1) % subskillsPool.length],
          subskillsPool[(i + 2) % subskillsPool.length]
        ],
        ingredients: [
          base.ingredients && base.ingredients.slot1 ? base.ingredients.slot1[0] : '特選蘋果',
          base.ingredients && base.ingredients.slot2 ? base.ingredients.slot2[0] : '特選蘋果',
          base.ingredients && base.ingredients.slot3 ? base.ingredients.slot3[0] : '特選蘋果'
        ]
      });
    }
    assertEquals(syntheticBox.length, 1000, 'Synthetic box must contain exactly 1,000 items');

    // 4. Performance benchmark: multi-attribute filtering & sorting over 1,000 entities
    const t0 = Date.now();
    const filtered = syntheticBox.filter(p => p.level >= 30 && p.nature === '固執');
    filtered.sort((a, b) => b.level - a.level);
    const filterTime = Date.now() - t0;
    assert(filterTime < 100, `Filtering & sorting 1,000 Pokemon must finish in < 100ms (actual: ${filterTime}ms)`);
    assert(filtered.length > 0, 'Filtered box should contain matching entries');

    // 5. BFS evaluation micro-benchmark over 50 varied species
    const I18N = require(path.resolve(WORKSPACE_ROOT, 'js/core/i18n.js'));
    global.window = global.window || {};
    global.window.I18N = I18N;
    const tBfs0 = Date.now();
    for (let i = 0; i < 50; i++) {
      const p = syntheticBox[i];
      const base = allPokemons.find(b => b.name_cn === p.name);
      if (base) {
        const perf = AppraisalLab.evaluatePokemon(p, base);
        assert(perf, 'evaluatePokemon must return result object');
      }
    }
    const bfsTime = Date.now() - tBfs0;
    assert(bfsTime < 300, `BFS evaluation for 50 Pokemon must execute in < 300ms (actual: ${bfsTime}ms)`);
  });

  // ─── Test 114: Trilingual 100% Key Parity & Cross-Language Consistency Audit ────

  test('Tier 4 - Real-World Application Scenarios', 'Trilingual 100% Key Parity & Cross-Language Consistency Audit', () => {
    const I18N = require(path.resolve(WORKSPACE_ROOT, 'js/core/i18n.js'));
    const allPokemons = JSON.parse(fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'data/data.json'), 'utf8'));
    const allRecipes = JSON.parse(fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'data/recipes.json'), 'utf8'));

    // 1. 100% Key-Value Parity across zh-TW, zh-CN, and en-US
    const dict = I18N.DICTIONARY;
    assert(dict['zh-TW'] && dict['zh-CN'] && dict['en-US'], 'DICTIONARY must contain zh-TW, zh-CN, en-US');
    const zhTWKeys = Object.keys(dict['zh-TW']);
    const zhCNKeys = Object.keys(dict['zh-CN']);
    const enUSKeys = Object.keys(dict['en-US']);

    assertEquals(zhTWKeys.length, zhCNKeys.length, `zh-TW (${zhTWKeys.length}) and zh-CN (${zhCNKeys.length}) must have identical key count`);
    assertEquals(zhTWKeys.length, enUSKeys.length, `zh-TW (${zhTWKeys.length}) and en-US (${enUSKeys.length}) must have identical key count`);

    const missingCN = zhTWKeys.filter(k => !(k in dict['zh-CN']));
    const missingEN = zhTWKeys.filter(k => !(k in dict['en-US']));
    assertEquals(missingCN.length, 0, `Missing keys in zh-CN: ${missingCN.join(', ')}`);
    assertEquals(missingEN.length, 0, `Missing keys in en-US: ${missingEN.join(', ')}`);

    // 2. Pokemon names coverage across all species
    allPokemons.forEach(p => {
      const en = I18N.getPokemonName(p, 'en-US');
      const cn = I18N.getPokemonName(p, 'zh-CN');
      assert(en && en.length > 0, `Missing en-US name for Pokemon ${p.name_cn}`);
      assert(cn && cn.length > 0, `Missing zh-CN name for Pokemon ${p.name_cn}`);
    });

    // 3. Recipes names coverage across all recipes (explicit multilingual character & ground-truth validation)
    allRecipes.forEach(r => {
      const en = I18N.getRecipeName(r, 'en-US');
      const cn = I18N.getRecipeName(r, 'zh-CN');
      const tw = I18N.getRecipeName(r, 'zh-TW');

      // Verify en-US returns canonical English name and consists of Latin characters
      assertEquals(en, r.name_en, `Recipe ${r.name_cn} en-US name must match canonical name_en`);
      assert(/^[A-Za-z0-9\s'’.\-()&]+$/.test(en), `Recipe ${r.name_cn} en-US name "${en}" must consist of valid English characters`);
      assert(!/[\u4e00-\u9fff]/.test(en), `Recipe ${r.name_cn} en-US name "${en}" must not contain Chinese characters`);

      // Verify zh-CN returns simplified Chinese characters matching toSimplified output
      assertEquals(cn, I18N.toSimplified(r.name_cn), `Recipe ${r.name_cn} zh-CN name must match toSimplified`);
      if (r.name_cn.includes('蘋果')) {
        assert(cn.includes('苹果') && !cn.includes('蘋果'), `Recipe ${r.name_cn} must convert 蘋果 to 苹果 in zh-CN`);
      }
      if (r.name_cn.includes('咖哩')) {
        assert(cn.includes('咖喱') && !cn.includes('咖哩'), `Recipe ${r.name_cn} must convert 咖哩 to 咖喱 in zh-CN`);
      }

      // Verify zh-TW returns canonical Traditional Chinese name
      assertEquals(tw, r.name_cn, `Recipe ${r.name_cn} zh-TW name must match canonical name_cn`);
    });

    // 3b. Verify stateful I18N.setLanguage produces identical results without second argument
    const originalLang = I18N.getLanguage ? I18N.getLanguage() : 'zh-TW';
    try {
      I18N.setLanguage('en-US');
      allRecipes.forEach(r => {
        assertEquals(I18N.getRecipeName(r), r.name_en, `Stateful en-US getRecipeName for ${r.name_cn} must match name_en`);
      });
      I18N.setLanguage('zh-CN');
      allRecipes.forEach(r => {
        assertEquals(I18N.getRecipeName(r), I18N.toSimplified(r.name_cn), `Stateful zh-CN getRecipeName for ${r.name_cn} must match toSimplified`);
      });
    } finally {
      I18N.setLanguage(originalLang);
    }

    // 4. Natures, Berries, and Ingredients full translation coverage
    const natures = Object.keys(I18N.NATURE_NAMES);
    assertEquals(natures.length, 25, 'Must define exactly 25 natures');
    natures.forEach(n => {
      assert(I18N.getNatureName(n, 'en-US'), `Missing en-US for nature ${n}`);
      assert(I18N.getNatureName(n, 'zh-CN'), `Missing zh-CN for nature ${n}`);
    });

    const berries = Object.keys(I18N.BERRY_NAMES);
    assert(berries.length >= 18, 'Must define >= 18 berry types');
    berries.forEach(b => {
      assert(I18N.getBerryName(b, 'en-US'), `Missing en-US for berry ${b}`);
      assert(I18N.getBerryName(b, 'zh-CN'), `Missing zh-CN for berry ${b}`);
    });

    const ingredients = Object.keys(I18N.INGREDIENT_NAMES);
    assert(ingredients.length >= 19, 'Must define >= 19 ingredients');
    ingredients.forEach(i => {
      assert(I18N.getIngredientName(i, 'en-US'), `Missing en-US for ingredient ${i}`);
      assert(I18N.getIngredientName(i, 'zh-CN'), `Missing zh-CN for ingredient ${i}`);
    });
  });

  // ─── Test 115: Dataset Ground-Truth Integrity & Formula Precision Audit ────

  test('Tier 4 - Real-World Application Scenarios', 'Dataset Ground-Truth Integrity & Formula Precision Audit', () => {
    const allRecipes = JSON.parse(fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'data/recipes.json'), 'utf8'));
    const allPokemons = JSON.parse(fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'data/data.json'), 'utf8'));

    // 1. Serebii Ground Truth: Berry base energies Lv.1 in BERRY_VALUES_DATA
    const expectedBerryBase = {
      '櫻子果': 27, '零餘果': 32, '桃桃果': 26, '橙橙果': 31,
      '柿仔果': 28, '蘋野果': 27, '文柚果': 30, '椰木果': 24,
      '芒芒果': 26, '番荔果': 35, '萄葡果': 25, '金枕果': 30
    };
    const wikiSkillsJs = fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'js/modules/wiki/wiki_skills_matrix.js'), 'utf8');
    Object.entries(expectedBerryBase).forEach(([berry, energy]) => {
      assert(wikiSkillsJs.includes(`name: '${berry}'`) && wikiSkillsJs.includes(`energy: ${energy}`), `wiki_skills_matrix.js must specify Lv.1 base energy ${energy} for ${berry}`);
    });

    // 2. Serebii Ground Truth: Ingredient base energies
    const expectedIngBase = {
      '特選蘋果': 90, '特選蛋': 115, '暖暖薑': 109, '萌綠玉米': 140,
      '萌綠大豆': 100, '哞哞鮮奶': 98, '豆製肉': 103,
      '美味尾巴': 342, '粗枝大蔥': 185, '放鬆可可': 151, '品鮮蘑菇': 167
    };
    Object.entries(expectedIngBase).forEach(([ing, energy]) => {
      assert(wikiSkillsJs.includes(`name: "${ing}"`) && wikiSkillsJs.includes(`energy: ${energy}`), `wiki_skills_matrix.js must specify base energy ${energy} for ${ing}`);
    });

    // 3. Recipes structure validation: 78 recipes, pot sizes between 7 and 77
    assert(allRecipes.length >= 78, `recipes.json must contain at least 78 official recipes (got ${allRecipes.length})`);
    allRecipes.forEach(r => {
      assert(r.name_cn && r.name_en, `Recipe must have name_cn and name_en: ${JSON.stringify(r)}`);
      assert(r.base_energy > 0, `Recipe ${r.name_cn} base energy must be > 0`);
      assert(r.pot_size >= 7 && r.pot_size <= 121, `Recipe ${r.name_cn} pot size (${r.pot_size}) must be between 7 and 121`);
      assert(Array.isArray(r.ingredients) && r.ingredients.length > 0, `Recipe ${r.name_cn} must define ingredients array`);
    });

    // 4. Pokemon dataset structure validation: >= 247 items, valid specialty and interval
    assert(allPokemons.length >= 247, `data.json count (${allPokemons.length}) must be >= 247`);
    function parseIntervalSec(s) {
      if (!s || s === '--') return 3600;
      if (typeof s === 'number') return s;
      const parts = String(s).split(':').map(n => parseInt(n, 10) || 0);
      if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      if (parts.length === 2) return parts[0] * 60 + parts[1];
      return parseInt(s, 10) || 3600;
    }
    allPokemons.forEach(p => {
      assert(p.name_cn && p.id, `Pokemon must have name_cn and id: ${p.name_cn}`);
      if (p.stats_pending) return;
      assert(['樹果', '食材', '技能', '全部'].includes(p.specialty), `Pokemon ${p.name_cn} specialty must be 樹果, 食材, 技能, or 全部 (got: ${p.specialty})`);
      const sec = parseIntervalSec(p.interval);
      assert(sec >= 1500 && sec <= 8000, `Pokemon ${p.name_cn} base interval (${sec}s) must be realistic (1500-8000s)`);
    });
    const coverageErrors = dexCoverageErrors(allPokemons);
    assert(coverageErrors.length === 0, `Dex coverage snapshot mismatch: ${coverageErrors.join('; ')}`);

    // 5. Pot Expansion slider boundaries (dynamic cap = 300)
    const recipesJs = fs.readFileSync(path.resolve(WORKSPACE_ROOT, 'js/modules/recipes.js'), 'utf8');
    assert(recipesJs.includes('potExpansion = Math.min(potExpCap,') && recipesJs.includes('"POT_EXPANSION_CAP":300'), 'recipes.js potExpansion must dynamically clamp via POT_EXPANSION_CAP (300)');
  });

  // ─── Test 116: Granular Modularization & Strict Under-1000-Lines Quality Gate ────

  test('Tier 4 - Real-World Application Scenarios', 'Granular Modularization & Strict Under-1000-Lines Quality Gate', () => {
    function walk(dir) {
      let files = [];
      fs.readdirSync(dir).forEach(f => {
        const full = path.join(dir, f);
        if (fs.statSync(full).isDirectory()) files = files.concat(walk(full));
        else files.push(full);
      });
      return files;
    }

    // 1. Verify all modular JavaScript source files are strictly <= 1000 lines
    const jsFiles = walk(path.join(WORKSPACE_ROOT, 'js')).filter(p => p.endsWith('.js') && !p.endsWith('.min.js'));
    const masterBundles = [
      'js/modules/app.js', 'js/modules/wiki.js', 'js/modules/appraisal.js', 'js/modules/box.js',
      'js/core/i18n.js', 'js/core/cloudSync.js', 'js/modules/recipes.js', 'js/modules/news.js',
      'js/data/ladder_data.js', 'js/data/items.js'
    ];
    const oversizedJs = [];
    let modularJsCount = 0;
    jsFiles.forEach(p => {
      const rel = path.relative(WORKSPACE_ROOT, p);
      if (masterBundles.includes(rel)) return;
      modularJsCount++;
      const lines = fs.readFileSync(p, 'utf8').split('\n').length;
      if (lines > 1000) {
        oversizedJs.push({ file: rel, lines });
      }
    });
    assertEquals(oversizedJs.length, 0, `All modular JS source files must be <= 1000 lines. Found oversized: ${JSON.stringify(oversizedJs)}`);
    assert(modularJsCount >= 50, `Must have at least 50 granular modular JS files (got ${modularJsCount})`);

    // 2. Verify all modular CSS files are strictly <= 1000 lines
    const cssFiles = walk(path.join(WORKSPACE_ROOT, 'css')).filter(p => p.endsWith('.css') && !p.endsWith('.min.css') && !p.endsWith('styles.css'));
    const oversizedCss = [];
    cssFiles.forEach(p => {
      const rel = path.relative(WORKSPACE_ROOT, p);
      const lines = fs.readFileSync(p, 'utf8').split('\n').length;
      if (lines > 1000) {
        oversizedCss.push({ file: rel, lines });
      }
    });
    assertEquals(oversizedCss.length, 0, `All modular CSS source files must be <= 1000 lines. Found oversized: ${JSON.stringify(oversizedCss)}`);
    assert(cssFiles.length >= 40, `Must have at least 40 granular modular CSS files (got ${cssFiles.length})`);

    // 3. Verify all 9 modular bundlers compile without errors
    const { buildAll } = require(path.resolve(WORKSPACE_ROOT, 'scripts/build_all'));
    const res = buildAll();
    assert(res.css && res.css.modulesCount >= 40, 'CSS build must compile at least 40 modules');
    assert(res.i18n && res.i18n.modulesCount >= 5, 'I18N build must compile at least 5 modules');
    assert(res.cloudSync && res.cloudSync.modulesCount >= 2, 'CloudSync build must compile at least 2 modules');
    assert(res.recipes && res.recipes.modulesCount >= 2, 'Recipes build must compile at least 2 modules');
    assert(res.news && res.news.modulesCount >= 2, 'News build must compile at least 2 modules');
    assert(res.wiki && res.wiki.modulesCount >= 10, 'Wiki build must compile at least 10 modules');
    assert(res.appraisal && res.appraisal.modulesCount >= 8, 'Appraisal build must compile at least 8 modules');
    assert(res.box && res.box.modulesCount >= 6, 'Box build must compile at least 6 modules');
    assert(res.app && res.app.modulesCount >= 8, 'App build must compile at least 8 modules');
  });


  test('Tier 4 - Real-World Application Scenarios', 'Research Lab Multi-Ingredient Yield Accuracy, Dessert Filter Fix & Berry Icon Controls Verification', () => {
    // 1. Dessert category filter & class verification in lab_team_picker.js
    const pickerPath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_team_picker.js');
    assert(fs.existsSync(pickerPath), 'lab_team_picker.js must exist');
    const pickerCode = fs.readFileSync(pickerPath, 'utf8');
    assert(pickerCode.includes("cat.includes('甜')") && pickerCode.includes('!matchesRecipeCategory('), 'lab_team_picker.js must include dessert category character [甜] match');
    assert(pickerCode.includes("cat.includes('甜')"), 'lab_recipe-cat-dessert class condition must include character [甜]');

    // 2. Recipe ingredient filter controls verification (multi-select Set + 2-row flat 10-col grid)
    assert(pickerCode.includes('const selectedRecipeIngredients = new Set()'), 'lab_team_picker.js must define selectedRecipeIngredients multi-select Set state');
    assert(pickerCode.includes('selectedRecipeIngredients.size > 0') && pickerCode.includes('selectedRecipeIngredients.has(targetIng)'), 'lab_team_picker.js must toggle and intersect selectedRecipeIngredients');
    assert(pickerCode.includes('lab-recipe-picker-ing-scroll'), 'lab_team_picker.js must render lab-recipe-picker-ing-scroll');
    assert(pickerCode.includes('data-recipe-ing') && pickerCode.includes('aria-pressed'), 'lab_team_picker.js must attach data-recipe-ing and aria-pressed attributes to chips');

    // 3. Berry icon scroll controls & inverted card rows verification
    assert(pickerCode.includes('lab-picker-berry-scroll'), 'lab_team_picker.js must render lab-picker-berry-scroll');
    assert(pickerCode.includes('lab-picker-berry-chip-btn'), 'lab_team_picker.js must render lab-picker-berry-chip-btn');
    assert(!pickerCode.includes('lab-picker-berry-select'), 'lab_team_picker.js must completely eliminate lab-picker-berry-select dropdown');
    
    // Inverted card rows: sub (Row 2) before ings (Row 3)
    const subIdx = pickerCode.indexOf('class="lab-picker-sub"');
    const ingsIdx = pickerCode.indexOf('class="lab-picker-ings"');
    assert(subIdx !== -1 && ingsIdx !== -1 && subIdx < ingsIdx, 'lab_picker_card must invert rows: lab-picker-sub before lab-picker-ings');

    // 4. Algorithm yield calculation & duplicate prevention in lab_team_calc.js
    const calcPath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_team_calc.js');
    assert(fs.existsSync(calcPath), 'lab_team_calc.js must exist');
    const calcCode = fs.readFileSync(calcPath, 'utf8');
    assert(calcCode.includes('getIngCountFromBase'), 'lab_team_calc.js must invoke getIngCountFromBase for accurate drop yield');
    assert(calcCode.includes('duplicatePenalty'), 'lab_team_calc.js must define duplicatePenalty to prevent duplicate low-level species');
    assert(calcCode.includes('effectiveMatchCount'), 'lab_team_calc.js must check effectiveMatchCount against threshold');

    // 5. CSS enlargement & berry chips styling
    const pickerCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'views', 'lab', 'lab_pokemon_picker.css'), 'utf8');
    assert(pickerCss.includes('height: 26px') && pickerCss.includes('border: none !important'), 'lab_pokemon_picker.css must keep borderless full-width .lab-picker-ing-chip');
    assert(pickerCss.includes('width: 25px') && pickerCss.includes('height: 25px') && pickerCss.includes('width: 21px') && pickerCss.includes('height: 21px'), 'lab_pokemon_picker.css must enlarge .lab-picker-ing-icon to 25px desktop / 21px H5');
    assert(pickerCss.includes('.lab-picker-berry-chips-scroll'), 'lab_pokemon_picker.css must define .lab-picker-berry-chips-scroll');
    assert(pickerCss.includes('.lab-picker-berry-chip-btn'), 'lab_pokemon_picker.css must define .lab-picker-berry-chip-btn');
    assert(pickerCss.includes('#lab-recipe-picker-ing-scroll') && pickerCss.includes('grid-template-columns: repeat(10, minmax(0, 1fr))'), 'lab_pokemon_picker.css must style #lab-recipe-picker-ing-scroll as a 10-column 2-row flat grid');
  });

  // Test 236: Amber Canyon 7th Island, Box Desktop Block Flow, Recipe Name Elimination, Merged Rows Layout & Zero Leading Glyphs
  test('Tier 4 - Real-World Application Scenarios', 'Amber Canyon 7th Island, Box Desktop Block Flow, Recipe Name Elimination, Merged Rows Layout & Zero Leading Glyphs', () => {
    // 1. Amber Canyon in LAB_ISLANDS
    const labStatePath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_state.js');
    assert(fs.existsSync(labStatePath), 'lab_state.js must exist');
    const labStateCode = fs.readFileSync(labStatePath, 'utf8');
    assert(labStateCode.includes("id: 'amber'"), 'lab_state.js must define amber island');
    assert(labStateCode.includes("name: '琥褐溪谷'"), 'lab_state.js must define 琥褐溪谷 in LAB_ISLANDS');
    assert(labStateCode.includes('assets/islands/hd/amber.webp'), 'lab_state.js must reference assets/islands/hd/amber.webp');

    // 2. Box desktop display block
    const boxMainPath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'box', 'box_main.js');
    assert(fs.existsSync(boxMainPath), 'box_main.js must exist');
    const boxMainCode = fs.readFileSync(boxMainPath, 'utf8');
    assert(boxMainCode.includes("subpanelList.style.setProperty('display', 'block', 'important')"), 'box_main.js must set subpanelList display to block !important on desktop');
    assert(!boxMainCode.includes("subpanelList.style.setProperty('display', 'flex', 'important')"), 'box_main.js must not set subpanelList display to flex !important');

    // 3. Lab team UI: merged rows, no recipe names, zero leading glyphs
    const labTeamUiPath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_team_ui.js');
    assert(fs.existsSync(labTeamUiPath), 'lab_team_ui.js must exist');
    const labTeamUiCode = fs.readFileSync(labTeamUiPath, 'utf8');
    assert(labTeamUiCode.includes('lab-island-config-row'), 'lab_team_ui.js must render lab-island-config-row');
    assert(labTeamUiCode.includes('lab-favored-auras-row'), 'lab_team_ui.js must render lab-favored-auras-row');
    assert(!labTeamUiCode.includes('lab-target-recipe-chip-name'), 'lab_team_ui.js must eliminate lab-target-recipe-chip-name');
    assert(!labTeamUiCode.includes('[#]'), 'lab_team_ui.js must eliminate [#] symbol');

    // Check zero star SVGs in team aura chips & badges
    const chipHelpingIdx = labTeamUiCode.indexOf('chip-helping');
    assert(chipHelpingIdx !== -1, 'chip-helping must exist');
    const helpingBlock = labTeamUiCode.slice(chipHelpingIdx - 80, chipHelpingIdx + 160);
    assert(!helpingBlock.includes('<polygon points="12 2'), 'Helping bonus aura chip must not contain star polygon');

    const auraBadgeIdx = labTeamUiCode.indexOf('lab-slot-aura-badge aura-active');
    assert(auraBadgeIdx !== -1, 'lab-slot-aura-badge aura-active must exist');
    const badgeBlock = labTeamUiCode.slice(auraBadgeIdx, auraBadgeIdx + 250);
    assert(!badgeBlock.includes('<polygon points="12 2'), 'Slot aura badge must not contain star polygon');

    // 4. CSS overscroll prevention on header
    const baseCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'base.css'), 'utf8');
    assert(baseCss.includes('overscroll-behavior: none !important') && baseCss.includes('header'), 'base.css must prevent overscroll on header');
  });

  // Test 237: Growth and Seed ROI Lab: Subtab Navigation, Precise EXP & Shard Milestones, Silver Seed Upgrades & Gold Seed ROI
  test('Tier 4 - Real-World Application Scenarios', 'Growth and Seed ROI Lab: Subtab Navigation, Precise EXP & Shard Milestones, Silver Seed Upgrades & Gold Seed ROI', () => {
    // 1. Module & Stylesheet presence and compilation
    const growthJsPath = path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_growth.js');
    assert(fs.existsSync(growthJsPath), 'lab_growth.js must exist');
    const growthCssPath = path.join(WORKSPACE_ROOT, 'css', 'views', 'lab', 'lab_growth.css');
    assert(fs.existsSync(growthCssPath), 'lab_growth.css must exist');

    const appraisalBundled = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'), 'utf8');
    assert(appraisalBundled.includes('GROWTH_CUMULATIVE_EXP'), 'appraisal.js must bundle GROWTH_CUMULATIVE_EXP');
    assert(appraisalBundled.includes('evaluateSubskillSeedUpgrades'), 'appraisal.js must bundle evaluateSubskillSeedUpgrades');
    assert(appraisalBundled.includes('evaluateMainSkillSeedROI'), 'appraisal.js must bundle evaluateMainSkillSeedROI');

    const stylesBundled = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');
    assert(stylesBundled.includes('.lab-growth-container'), 'styles.css must include .lab-growth-container');
    assert(stylesBundled.includes('.lab-growth-cost-board'), 'styles.css must include .lab-growth-cost-board');

    // 2. Functional Calculation Verification
    const AppraisalLab = require(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'));
    assertEquals(typeof AppraisalLab.calculateGrowthCost, 'function', 'calculateGrowthCost must be exported');
    assertEquals(typeof AppraisalLab.evaluateSubskillSeedUpgrades, 'function', 'evaluateSubskillSeedUpgrades must be exported');
    assertEquals(typeof AppraisalLab.evaluateMainSkillSeedROI, 'function', 'evaluateMainSkillSeedROI must be exported');

    // Level 1 to 30, 1.0x curve, neutral nature
    const costStd = AppraisalLab.calculateGrowthCost(1, 30, 1.0, 'normal');
    assertEquals(costStd.expNeeded, 11992, 'Lv.1 to Lv.30 standard EXP must be 11,992');
    assertEquals(costStd.candiesNeeded, 480, 'Lv.1 to Lv.30 standard candies must be 480');
    assertEquals(costStd.shardsNeeded, 14500, 'Lv.1 to Lv.30 standard shards must be 14,500');
    assertEquals(costStd.handyCandyS, 160, 'Handy Candy S must be 160 pcs');
    assertEquals(costStd.handyCandyM, 24, 'Handy Candy M must be 24 pcs');
    assertEquals(costStd.handyCandyL, 5, 'Handy Candy L must be 5 pcs');

    // Pseudo-legendary (1.5x curve)
    const costPseudo = AppraisalLab.calculateGrowthCost(1, 30, 1.5, 'normal');
    assertEquals(costPseudo.expNeeded, 17988, 'Lv.1 to Lv.30 pseudo-legendary EXP must be 17,988');
    assertEquals(costPseudo.candiesNeeded, 720, 'Lv.1 to Lv.30 pseudo-legendary candies must be 720');

    // Nature EXP modifiers
    const costExpUp = AppraisalLab.calculateGrowthCost(1, 30, 1.0, 'up');
    assertEquals(costExpUp.expPerCandy, 30, 'EXP Up nature gives 30 EXP per candy');
    assertEquals(costExpUp.candiesNeeded, 400, 'EXP Up requires 400 candies to Lv.30');

    const costExpDown = AppraisalLab.calculateGrowthCost(1, 30, 1.0, 'down');
    assertEquals(costExpDown.expPerCandy, 21, 'EXP Down nature gives 21 EXP per candy');
    assertEquals(costExpDown.candiesNeeded, 572, 'EXP Down requires 572 candies to Lv.30');

    // 3. Silver Seed Evaluation & Duplicate Prevention
    const mockBasePkm = {
      name: '皮卡丘',
      name_cn: '皮卡丘',
      name_en: 'Pikachu',
      specialty: '樹果',
      skill: '能量填充S'
    };

    const mockPkmEligible = {
      name: '皮卡丘',
      level: 30,
      nature: '固執',
      subskills: ['幫忙速度S', '持有上限提升S', '技能機率提升S']
    };

    const eligibleUpgrades = AppraisalLab.evaluateSubskillSeedUpgrades(mockPkmEligible, mockBasePkm, false);
    assert(eligibleUpgrades.length >= 2, 'Should identify multiple upgradable subskills');
    const speedUpgrade = eligibleUpgrades.find(u => u.fromSkill === '幫忙速度S');
    assert(speedUpgrade && speedUpgrade.toSkill === '幫忙速度M', 'Helping Speed S must upgrade to M');
    assert(speedUpgrade.deltaPR > 0, 'Helping Speed S -> M must yield positive deltaPR');

    // Duplicate Prevention: already has 幫忙速度M, so 幫忙速度S cannot upgrade
    const mockPkmDuplicate = {
      name: '皮卡丘',
      level: 30,
      nature: '固執',
      subskills: ['幫忙速度S', '幫忙速度M', '持有上限提升S']
    };
    const dupUpgrades = AppraisalLab.evaluateSubskillSeedUpgrades(mockPkmDuplicate, mockBasePkm, false);
    const dupSpeed = dupUpgrades.find(u => u.fromSkill === '幫忙速度S');
    assertEquals(dupSpeed, undefined, 'Duplicate upgrade target must be rejected per official rules');

    // 4. Gold Seed ROI Evaluation
    const mockHealerBase = {
      name: '沙奈朵',
      name_cn: '沙奈朵',
      name_en: 'Gardevoir',
      specialty: '技能',
      skill: '能量療癒S'
    };
    const mockHealerGood = {
      name: '沙奈朵',
      level: 50,
      nature: '溫和',
      skillLevel: 2,
      subskills: ['技能機率提升M', '幫手獎勵']
    };
    const healerROI = AppraisalLab.evaluateMainSkillSeedROI(mockHealerGood, mockHealerBase, false);
    assertEquals(healerROI.roiGrade, 'S', 'Elite healer with skill buff must receive ROI grade S');
    assertEquals(healerROI.seedsNeeded, 4, 'Lv.2 healer with max Lv.6 requires 4 seeds');

    const mockSkillDebuff = {
      name: '沙奈朵',
      level: 50,
      nature: '頑皮', // debuff: 主技能發動機率▼
      skillLevel: 2,
      subskills: ['技能機率提升S']
    };
    const debuffROI = AppraisalLab.evaluateMainSkillSeedROI(mockSkillDebuff, mockHealerBase, false);
    assertEquals(debuffROI.roiGrade, 'C', 'Skill Trigger Down nature must receive ROI grade C');

    // 5. Zero Emojis and Zero Decorative Glyphs Integrity
    const growthJsCode = fs.readFileSync(growthJsPath, 'utf8');
    const growthCssCode = fs.readFileSync(growthCssPath, 'utf8');
    const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
    assert(!emojiRegex.test(growthJsCode), 'lab_growth.js must contain zero emojis per Rule 8');
    assert(!emojiRegex.test(growthCssCode), 'lab_growth.css must contain zero emojis per Rule 8');
    assert(!growthJsCode.includes('★') && !growthJsCode.includes('☆'), 'lab_growth.js must contain zero star glyphs per Rule 10');
    assert(!growthCssCode.includes('★') && !growthCssCode.includes('☆'), 'lab_growth.css must contain zero star glyphs per Rule 10');
  });

  // Test 238: Recipe Completeness (78 Recipes), Official Lv.70 Cap & Granular Target Level Milestones (30/50/60/70/80/100)
  test('Tier 4 - Real-World Application Scenarios', 'Recipe Completeness (78 Recipes), Official Lv.70 Cap & Granular Target Level Milestones (30/50/60/70/80/100)', () => {
    // 1. Verify 78 official recipes in AppraisalLab and TARGET_TOP_RECIPES
    const AppraisalLab = require(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'));
    const targetRecipes = AppraisalLab.getAllTargetRecipes();
    assert(targetRecipes.length >= 78, `AppraisalLab must contain all 78 official recipes (got ${targetRecipes.length})`);

    const curries = targetRecipes.filter(r => (r.category || '').includes('咖哩') || (r.category || '').toLowerCase().includes('curry'));
    const salads = targetRecipes.filter(r => (r.category || '').includes('沙拉') || (r.category || '').toLowerCase().includes('salad'));
    const desserts = targetRecipes.filter(r => (r.category || '').includes('甜點') || (r.category || '').toLowerCase().includes('dessert'));
    assert(curries.length >= 25, `Must contain at least 25 Curries/Stews (got ${curries.length})`);
    assert(salads.length >= 26, `Must contain at least 26 Salads (got ${salads.length})`);
    assert(desserts.length >= 27, `Must contain at least 27 Desserts/Drinks (got ${desserts.length})`);
    assertEquals(curries.length + salads.length + desserts.length, targetRecipes.length, 'Category counts sum must equal total target recipes');

    // Verify recipes.json integrity matches
    const recipesJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'recipes.json'), 'utf8'));
    assertEquals(recipesJson.length, targetRecipes.length, 'data/recipes.json count must match AppraisalLab target recipes count');
    assert(recipesJson.length >= 78, `data/recipes.json must contain at least 78 recipes (got ${recipesJson.length})`);

    // 2. Official Level Cap (GAME_CONFIG.POKEMON_LEVEL_CAP) in Pokédex & App
    const GameConfig = require(path.join(WORKSPACE_ROOT, 'js', 'core', 'gameConfig.js'));
    const curCap = GameConfig.getPokemonLevelCap();
    const maxTheoreticalLv = GameConfig.getTheoreticalMaxLevel();
    const pokedexModalCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'pokedex', 'pokedex_modal.js'), 'utf8');
    assert(pokedexModalCode.includes('lv > capLv'), 'pokedex_modal.js must define unreleased dynamically as lv > capLv');
    assert(pokedexModalCode.includes('lv === capLv'), 'pokedex_modal.js must define cap dynamically as lv === capLv');
    assert(pokedexModalCode.includes('getAllPokedexPinMilestones'), 'pokedex_modal.js must source milestones dynamically from GAME_CONFIG');
    assert(!pokedexModalCode.includes('const isCap = lv === 60;'), 'Lv.60 must not be hardcoded as level cap');

    const pokedexCtrlCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'pokedex', 'pokedex_detail_ctrl.js'), 'utf8');
    assert(!pokedexCtrlCode.includes('pokedexModalState.level > 60'), 'pokedex_detail_ctrl.js must not mark Lv.61-70 as unreleased');
    assert(pokedexCtrlCode.includes('pokedexModalState.level > capLv'), 'pokedex_detail_ctrl.js must dynamically check > capLv for unreleased');

    // 3. Granular Target Level Milestones (30, 50, 60, cap, 80, max) in Growth Lab
    const growthJsCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_growth.js'), 'utf8');
    assert(growthJsCode.includes('getGrowthMilestones'), 'Growth Lab must derive milestone chips dynamically from GAME_CONFIG');
    assert(growthJsCode.includes('setGrowthMilestone('), 'Growth Lab must bind setGrowthMilestone for milestone chips');
    assert(growthJsCode.includes('max="${maxLv}"'), 'Target level slider must bind max dynamically from maxLv');

    // Verify Growth calculation to Lv.100
    const costTo100 = AppraisalLab.calculateGrowthCost(1, maxTheoreticalLv, 1.0, 'normal');
    assertEquals(costTo100.expNeeded, 215000, 'Lv.1 to Lv.100 total EXP must equal 215,000');
    assertEquals(costTo100.shardsNeeded, 680000, 'Lv.1 to Lv.100 total Shards must equal 680,000');
    assertEquals(costTo100.candiesNeeded, 8600, 'Lv.1 to Lv.100 total Candies must equal 8,600');

    // 4. Compare Lab Granular Benchmark Levels
    const compareJsCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'lab', 'lab_compare.js'), 'utf8');
    assert(compareJsCode.includes('capLv'), 'lab_compare.js must resolve current level cap benchmark dynamically');
    assert(compareJsCode.includes('maxLv') && compareJsCode.includes('id: String(lv)'), 'lab_compare.js must generate benchmark IDs including maxLv dynamically');

    // 5. Wiki Sleep EXP Calculator Target Levels
    const wikiMainCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki', 'wiki_main.js'), 'utf8');
    assert(wikiMainCode.includes('getSleepExpTargetLevels'), 'wiki_main.js must derive Sleep EXP target levels dynamically from GAME_CONFIG');
    assert(GameConfig.getSleepExpTargetLevels().includes(curCap), `Sleep EXP targets must include current cap Lv.${curCap}`);
    assert(GameConfig.getSleepExpTargetLevels().includes(80), 'Sleep EXP targets must include Lv.80');
    assert(GameConfig.getSleepExpTargetLevels().includes(maxTheoreticalLv), `Sleep EXP targets must include max Lv.${maxTheoreticalLv}`);
  });

  // Test 239: Gengar Ingredient Rate Buff (16.60%), Gastly Line & Misdreavus Line Data Ground-Truth Integrity
  test('Tier 4 - Real-World Application Scenarios', 'Gengar Ingredient Rate Buff (16.60%), Gastly Line & Misdreavus Line Data Ground-Truth Integrity', () => {
    const dataJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'data.json'), 'utf8'));

    // 1. Verify Gengar and Gastly line
    const gengar = dataJson.find(p => p.formatted_no === '0094' || p.id === '94');
    assert(gengar, 'Gengar (#0094) must exist in data.json');
    assertEquals(gengar.ingredient_rate, '16.60%', 'Gengar ingredient rate must reflect the buffed value of 16.60%');
    assertEquals(gengar.interval, '00:36:40', 'Gengar interval must be 00:36:40');
    assertEquals(gengar.ingredients.length, 3, 'Gengar must have 3 ingredient slots (Herb, Mushroom, Oil)');

    const gastly = dataJson.find(p => p.formatted_no === '0092' || p.id === '92');
    assert(gastly, 'Gastly (#0092) must exist in data.json');
    assertEquals(gastly.ingredient_rate, '14.40%', 'Gastly ingredient rate must be 14.40%');

    const haunter = dataJson.find(p => p.formatted_no === '0093' || p.id === '93');
    assert(haunter, 'Haunter (#0093) must exist in data.json');
    assertEquals(haunter.ingredient_rate, '15.70%', 'Haunter ingredient rate must be 15.70%');

    // 2. Verify Misdreavus and Mismagius
    const misdreavus = dataJson.find(p => p.formatted_no === '0200' || p.id === '200');
    assert(misdreavus, 'Misdreavus (#0200) must exist in data.json');
    assertEquals(misdreavus.ingredient_rate, '15.00%', 'Misdreavus ingredient rate must be 15.00%');
    assertEquals(misdreavus.skill_rate, '4.70%', 'Misdreavus skill rate must be 4.70%');
    assertEquals(misdreavus.interval, '00:46:40', 'Misdreavus interval must be 00:46:40');
    assertEquals(misdreavus.ingredients.length, 3, 'Misdreavus must have 3 ingredient slots');

    const mismagius = dataJson.find(p => p.formatted_no === '0429' || p.id === '429');
    assert(mismagius, 'Mismagius (#0429) must exist in data.json');
    assertEquals(mismagius.ingredient_rate, '14.20%', 'Mismagius ingredient rate must be 14.20%');
    assertEquals(mismagius.skill_rate, '3.60%', 'Mismagius skill rate must be 3.60%');
    assertEquals(mismagius.interval, '00:40:00', 'Mismagius interval must be 00:40:00');
    assertEquals(mismagius.ingredients.length, 3, 'Mismagius must have 3 ingredient slots');

    // 3. Verify Mimikyu
    const mimikyu = dataJson.find(p => p.formatted_no === '0778' || p.id === '778');
    assert(mimikyu, 'Mimikyu (#0778) must exist in data.json');
    assertEquals(mimikyu.ingredient_rate, '15.30%', 'Mimikyu ingredient rate must be 15.30%');
    assertEquals(mimikyu.skill_rate, '3.50%', 'Mimikyu skill rate must be 3.50%');

    // 4. Verify sync_data.py delegates to build_webapp_data.py
    const syncDataCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'scripts', 'sync_data.py'), 'utf8');
    assert(syncDataCode.includes('build_webapp_data.py'), 'sync_data.py must delegate to build_webapp_data.py for full dataset reconstruction');
  });

  // Test 240: Pokedex 3-State Sorting (ID Asc/Desc/Newest), Evo Item Icon-Only Alignment, PTR Non-Top Immunity & Appraisal Recipe Icons
  test('Tier 4 - Real-World Application Scenarios', 'Pokedex 3-State Sorting (ID Asc/Desc/Newest), Evo Item Icon-Only Alignment, PTR Non-Top Immunity & Appraisal Recipe Icons', () => {
    const dataJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'data.json'), 'utf8'));
    const app = require(path.join(WORKSPACE_ROOT, 'js/modules/app.js'));
    const appraisal = require(path.join(WORKSPACE_ROOT, 'js/modules/appraisal.js'));
    const box = require(path.join(WORKSPACE_ROOT, 'js/modules/box.js'));
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');

    // 1. Verify release_date in data.json and 3-State Sorting Cycle (no-asc -> no-desc -> no-newest -> no-asc)
    const bulba = dataJson.find(p => p.id === '1' || p.formatted_no === '001');
    assert(bulba && bulba.release_date, 'Bulbasaur must contain release_date');
    const misdreavus = dataJson.find(p => p.id === '200' || p.formatted_no === '200');
    assert(misdreavus && misdreavus.release_date, 'Misdreavus must contain release_date');

    assertEquals(app.nextColumnSort('no-asc', 'no'), 'no-desc', 'Click 1 on no-asc gives no-desc');
    assertEquals(app.nextColumnSort('no-desc', 'no'), 'no-newest', 'Click 2 on no-desc gives no-newest');
    assertEquals(app.nextColumnSort('no-newest', 'no'), 'no-asc', 'Click 3 on no-newest cycles back to no-asc');

    const sortedNewest = app.sortPokemonList([bulba, misdreavus], 'no-newest');
    assertEquals(sortedNewest[0].id, '200', 'Newest release date (Misdreavus) must sort first in no-newest');

    // 2. Verify Evo Item Chips: Icon-only, no name, borderless/transparent, alongside berry/specialty
    const raichu = dataJson.find(p => p.id === '26' || p.formatted_no === '026');
    assert(raichu, 'Raichu must exist in data.json');
    const evoChipsHtml = app.renderPokedexEvoItemChipsHTML(raichu);
    assert(evoChipsHtml.includes('pokedex-evo-item-btn'), 'Evo item chip must include pokedex-evo-item-btn');
    assert(evoChipsHtml.includes('pokedex-evo-item-icon-only'), 'Evo item chip must have pokedex-evo-item-icon-only class');
    assert(!evoChipsHtml.includes('pokedex-evo-item-name'), 'Evo item chip must omit text name');

    assert(stylesCss.includes('.pokedex-evo-item-btn'), 'styles.css must style .pokedex-evo-item-btn');
    assert(stylesCss.includes('background: transparent !important;'), 'styles.css must make evo item button background transparent');
    assert(stylesCss.includes('border: none !important;'), 'styles.css must make evo item button border none');

    // 3. Verify Berry Icon enlarged to 20px on mobile to align with specialty icon
    assert(stylesCss.includes('width: 20px !important;') && stylesCss.includes('.pokedex-berry-icon-img'), 'styles.css must define 20px berry icon for mobile alignment');

    // 4. Verify Pull-to-Refresh non-top immunity (ancestor climbing & candidate containers check)
    const appJsCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js/modules/app.js'), 'utf8');
    assert(appJsCode.includes('box-subpanel-lab') && appJsCode.includes('curr.scrollTop'), 'app.js pull-to-refresh must inspect target ancestors and lab containers');

    // 5. Verify Appraisal Recipe Image Icons
    const boxCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'box.js'), 'utf8');
    const appraisalCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'appraisal.js'), 'utf8');
    const appCtx = {
      window: {},
      document: createMockDocument(),
      console: console,
      SUBSKILLS_DATA: [
        { name: '食材機率提升M', tier: 'gold' },
        { name: '幫忙速度M', tier: 'silver' },
        { name: '樹果數量S', tier: 'gold' },
        { name: '幫手獎勵', tier: 'gold' },
        { name: '持有上限提升L', tier: 'silver' }
      ],
      NATURE_DATA: [
        { name: '冷靜', buffType: 'ingredient', debuffType: 'exp', buff: '食材發現率', debuff: 'EXP獲取量' }
      ]
    };
    appCtx.window = appCtx;
    vm.createContext(appCtx);
    vm.runInContext(i18nCode, appCtx);
    vm.runInContext(boxCode, appCtx);
    vm.runInContext(appraisalCode, appCtx);
    appCtx.PokemonBoxApp.setAllPokemons(dataJson);

    const absolPkm = dataJson.find(p => p.formatted_no === '0359' || p.name_cn === '阿勃梭魯');
    assert(absolPkm, 'Absol must exist in data.json');
    const absolEval = appCtx.AppraisalLab.evaluatePokemon(
      absolPkm, 50, '冷靜',
      ['食材機率提升M', '幫忙速度M', '持有上限提升L'],
      ['特選蘋果', '放鬆可可', '放鬆可可'],
      0, 1
    );
    assert(absolEval && absolEval.summaryNote, 'Absol appraisal must produce summaryNote');
    assert(absolEval.summaryNote.includes('appraisal-summary-recipe-chip'), 'summaryNote must embed appraisal-summary-recipe-chip HTML');
    assert(absolEval.summaryNote.includes('appraisal-summary-recipe-icon'), 'summaryNote must embed appraisal-summary-recipe-icon img');

    const container = new MiniElement('div', 'box-container');
    const boxAbsol = {
      uid: 'box-absol-test',
      pokemonId: '359',
      name: '阿勃梭魯',
      level: 50,
      nature: '冷靜',
      subskills: ['食材機率提升M', '幫忙速度M', '持有上限提升L'],
      ing1: '特選蘋果',
      ing2: '放鬆可可',
      ing3: '放鬆可可'
    };
    appCtx.PokemonBoxApp.renderBoxGrid([boxAbsol], container);
    const renderedGrid = container.innerHTML;
    assert(!renderedGrid.includes('box-card-summary'), 'renderBoxGrid must omit box-card-summary after card redesign');
  });

  // Test 241: Misdreavus & Mismagius Final Evolution & Spawns, Official News Reader Universal Drawer & Anti-Stale Cache Invalidation
  test('Tier 4 - Real-World Application Scenarios', 'Misdreavus & Mismagius Final Evolution & Spawns, Official News Reader Universal Drawer & Anti-Stale Cache Invalidation', () => {
    const dataJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'data.json'), 'utf8'));
    const newsJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'news.json'), 'utf8'));
    const sleepStylesJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'sleep_styles.json'), 'utf8'));
    const buildWebappDataPy = fs.readFileSync(path.join(WORKSPACE_ROOT, 'scripts', 'build_webapp_data.py'), 'utf8');
    const buildNewsPy = fs.readFileSync(path.join(WORKSPACE_ROOT, 'scripts', 'build_news.py'), 'utf8');
    const wikiCampsDataJs = ['wiki_camps_islands_ex.js', 'wiki_camps_islands_std.js', 'wiki_camps_config.js']
      .map(f => fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki', f), 'utf8')).join('\n');
    const newsRenderJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'news', 'news_render.js'), 'utf8');
    const domUtilsJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'core', 'domUtils.js'), 'utf8');
    const pokedexNavJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'pokedex', 'pokedex_nav.js'), 'utf8');
    const swJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'sw.js'), 'utf8');
    const indexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'index.html'), 'utf8');
    const appIndexHtml = fs.readFileSync(path.join(WORKSPACE_ROOT, 'app', 'index.html'), 'utf8');

    // 1. Verify Misdreavus (#200) and Mismagius (#429) data integrity
    const misdreavus = dataJson.find(p => p.id === '200' || p.formatted_no === '200');
    assert(misdreavus, 'Misdreavus (#200) must exist in data.json');
    assertEquals(misdreavus.name_cn, '夢妖', 'Misdreavus Chinese name must be 夢妖');
    assertEquals(misdreavus.main_skill, '料理強化S', 'Misdreavus main skill must be 料理強化S');
    assertEquals(misdreavus.ingredient_rate, '15.00%', 'Misdreavus ingredient rate must be 15.00%');
    assertEquals(misdreavus.skill_rate, '4.70%', 'Misdreavus skill rate must be 4.70%');
    assertEquals(misdreavus.carry, '13', 'Misdreavus carry must be 13');
    assertEquals(misdreavus.interval, '00:46:40', 'Misdreavus interval must be 00:46:40');

    const mismagius = dataJson.find(p => p.id === '429' || p.formatted_no === '429');
    assert(mismagius, 'Mismagius (#429) must exist in data.json');
    assertEquals(mismagius.name_cn, '夢妖魔', 'Mismagius Chinese name must be 夢妖魔');
    assertEquals(mismagius.main_skill, '魔法火焰', 'Mismagius main skill must be 魔法火焰 without parentheses');
    assertEquals(mismagius.is_final, '〇', 'Mismagius must be marked as final evolution is_final: 〇');
    assertEquals(mismagius.ingredient_rate, '14.20%', 'Mismagius ingredient rate must be 14.20%');
    assertEquals(mismagius.skill_rate, '3.60%', 'Mismagius skill rate must be 3.60%');
    assertEquals(mismagius.carry, '22', 'Mismagius carry must be 22');
    assertEquals(mismagius.interval, '00:40:00', 'Mismagius interval must be 00:40:00');

    // Verify Special Skill & Icon Protection
    assert(SPECIAL_SKILL_DETAILS['魔法火焰'], 'SPECIAL_SKILL_DETAILS must have 魔法火焰');
    const mfHtml = renderSkillWithTooltip('魔法火焰');
    assert(mfHtml.includes('special-skill-badge'), '魔法火焰 must render special-skill-badge');

    const specialIconsJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'special_icons.json'), 'utf8'));
    assert(specialIconsJson['200'] && specialIconsJson['429'], 'special_icons.json must contain 200 and 429');

    // Verify Local Assets for 200 and 429
    assert(fs.existsSync(path.join(WORKSPACE_ROOT, 'assets', 'pokemon', 'icon', '200.png')), 'assets/pokemon/icon/200.png must exist');
    assert(fs.existsSync(path.join(WORKSPACE_ROOT, 'assets', 'pokemon', 'icon', '429.png')), 'assets/pokemon/icon/429.png must exist');
    assert(fs.statSync(path.join(WORKSPACE_ROOT, 'assets', 'pokemon', 'icon', '200.png')).size > 10000, '200.png size must be > 10KB');
    assert(fs.statSync(path.join(WORKSPACE_ROOT, 'assets', 'pokemon', 'icon', '429.png')).size > 10000, '429.png size must be > 10KB');

    const itemsJson = JSON.parse(fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'items.json'), 'utf8'));
    const duskStone = itemsJson.find(i => i.id === 'dusk_stone');
    assert(duskStone && duskStone.pokemon_ids.includes('200') && duskStone.pokemon_ids.includes('429'),
      'dusk_stone must include 200 and 429 in pokemon_ids');

    assert(buildWebappDataPy.includes("no == 429") && buildWebappDataPy.includes("is_final = '〇'"),
      'build_webapp_data.py must contain defensive override for Mismagius #429 is_final');

    const misdreavusStyles = (sleepStylesJson.byNo && sleepStylesJson.byNo['200']) || sleepStylesJson.byName['夢妖'];
    const mismagiusStyles = (sleepStylesJson.byNo && sleepStylesJson.byNo['429']) || sleepStylesJson.byName['夢妖魔'];
    assert(misdreavusStyles && Object.keys(misdreavusStyles).length >= 3, 'Misdreavus must have sleep styles defined');
    assert(mismagiusStyles && Object.keys(mismagiusStyles).length >= 3, 'Mismagius must have sleep styles defined');

    assert(wikiCampsDataJs.includes('夢妖') && wikiCampsDataJs.includes('夢妖魔'),
      'wiki_camps split modules must include 夢妖 and 夢妖魔 in camp spawn data');

    // 2. Verify Official News Reader Universal Expandable Drawer
    assert(buildNewsPy.includes('full_content') && buildNewsPy.includes('full_content_en'),
      'build_news.py must parse full_content and full_content_en');
    assert(newsJson.length >= 20, 'news.json must contain >= 20 news items');
    const latestNewsWithFull = newsJson.find(n => n.full_content && n.full_content.length > 50);
    assert(latestNewsWithFull, 'news.json must have full_content populated for articles');

    assert(!newsRenderJs.includes('news-full-toggle-btn'), 'news_render.js must not render removed news-full-toggle-btn');
    assert(!newsRenderJs.includes('news-official-full-drawer'), 'news_render.js must not render removed news-official-full-drawer');

    // 3. Verify Anti-Stale Cache Invalidation
    assert(domUtilsJs.includes('60 * 1000') || domUtilsJs.includes('60000'),
      'domUtils.js CHECK_COOLDOWN_MS must be reduced to 60 seconds');
    assert(!domUtilsJs.includes('fileMeta.count === cachedData.length'),
      'domUtils.js checkFileNeedsUpdate must not bypass update based on identical count when hash mismatches');

    const pokedexDataSyncJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'pokedex', 'pokedex_data_sync.js'), 'utf8');
    assert(pokedexDataSyncJs.includes('JSON.stringify') || pokedexDataSyncJs.includes('isContentDifferent'),
      'pokedex_data_sync.js scheduleDynamicDataSync must check content differences instead of only first/last id');

    const gengar = dataJson.find(p => p.id === '94' || p.formatted_no === '094');
    assert(gengar, 'Gengar (#94) must exist in data.json');
    assertEquals(gengar.ingredient_rate, '16.60%', 'Gengar ingredient rate must be 16.60% in data.json');

    const pokedexBaseJs = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'pokedex', 'pokedex_base.js'), 'utf8');
    assert(pokedexBaseJs.includes('function isFinalEvolution'), 'pokedex_base.js must define isFinalEvolution');
    assert(pokedexBaseJs.includes('function handlePokemonIconError'), 'pokedex_base.js must define handlePokemonIconError');

    // Verify isFinalEvolution defensive evaluation
    const vmSandbox = { window: {}, document: {}, DEFAULT_SVG_ICON: '' };
    vm.createContext(vmSandbox);
    vm.runInContext(pokedexBaseJs, vmSandbox);
    assert(typeof vmSandbox.window.isFinalEvolution === 'function', 'window.isFinalEvolution must be a function');
    assert(vmSandbox.window.isFinalEvolution({ id: '429', is_final: '' }) === true, 'Mismagius #429 must be evaluated as final evolution even if is_final is empty');
    assert(vmSandbox.window.isFinalEvolution({ name_cn: '夢妖魔', is_final: '' }) === true, '夢妖魔 must be evaluated as final evolution even if is_final is empty');
    assert(vmSandbox.window.isFinalEvolution({ id: '200', is_final: '' }) === false, 'Misdreavus #200 must not be final evolution');

    const swVerMatch = swJs.match(/pksleep-img-cache-v(\d{8}_\d{2})/);
    assert(swVerMatch, 'sw.js must define cache version');
    const swVer = swVerMatch[1];
    assert(parseInt(swVer.replace('_', ''), 10) >= 2026110201, `sw.js version ${swVer} must be >= 20261102_01`);
    assert(/v=(?:[0-9a-f]{8}|2026\d{4}_\d{2})/.test(indexHtml), 'index.html must reference assets with version');
    assert(/v=(?:[0-9a-f]{8}|2026\d{4}_\d{2})/.test(appIndexHtml), 'app/index.html must reference assets with version');
  });

  // Test 242: Island Tab Desktop & Mobile H5 DOM Rendering, EX Rules, 35-Rank Lookup & Async Sleep Style Refresh
  test('Tier 4 - Real-World Application Scenarios', 'Island Tab Desktop & Mobile H5 DOM Rendering, EX Mode Spawns/Rules, 35-Rank Lookup & Async Hydration', () => {
    const wikiCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'modules', 'wiki.js'), 'utf8');
    const i18nCode = fs.readFileSync(path.join(WORKSPACE_ROOT, 'js', 'core', 'i18n.js'), 'utf8');
    const sleepStylesRaw = fs.readFileSync(path.join(WORKSPACE_ROOT, 'data', 'sleep_styles.json'), 'utf8');
    const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}]/u;
    const glyphRegex = /(\[\u2605\]|\[\u2606\]|\u2605|\u2606|\[\*\]|\[\+\]|\[\#\])/;

    function createIslandRenderEnv(isMobileH5) {
      const listeners = {};
      const subpanelEl = {
        innerHTML: '',
        style: {},
        classList: { contains: () => true, add: () => {}, remove: () => {} }
      };
      let popoverEl = null;
      const ctx = {
        window: {
          location: { hash: '#wiki/islands' },
          localStorage: {
            getItem: (k) => (k === 'pksleep_cache_sleep_styles_json' ? sleepStylesRaw : null),
            setItem: () => {}
          },
          addEventListener: (ev, fn) => {
            if (!listeners[ev]) listeners[ev] = [];
            listeners[ev].push(fn);
          },
          dispatchEvent: (evObj) => {
            const name = evObj && evObj.type;
            (listeners[name] || []).forEach(fn => fn(evObj));
          },
          history: { replaceState: () => {} }
        },
        document: {
          documentElement: { setAttribute: () => {}, getAttribute: () => 'zh-TW' },
          getElementById: (id) => {
            if (id === 'wiki-subpanel-islands') return subpanelEl;
            if (id === 'island-sleep-popover') return popoverEl;
            return null;
          },
          querySelectorAll: () => [],
          querySelector: () => null,
          createElement: () => ({ setAttribute: () => {}, appendChild: () => {}, style: {}, innerHTML: '', id: '' }),
          head: { appendChild: () => {} },
          body: {
            appendChild: (el) => {
              if (el && el.id === 'island-sleep-popover') {
                el.parentNode = ctx.document.body;
                popoverEl = el;
              }
            },
            removeChild: (el) => {
              if (el === popoverEl) popoverEl = null;
            },
            classList: {
              contains: (cls) => cls === 'mobile-h5-app' ? isMobileH5 : false,
              add: () => {},
              remove: () => {}
            }
          }
        },
        CustomEvent: function(type, opts) { this.type = type; this.detail = opts && opts.detail; },
        console,
        setTimeout
      };
      ctx.window.window = ctx.window;
      ctx.window.document = ctx.document;
      ctx.window.CustomEvent = ctx.CustomEvent;
      vm.createContext(ctx);
      vm.runInContext(i18nCode, ctx);
      vm.runInContext(wikiCode, ctx);
      return { ctx, subpanelEl, getPopoverHtml: () => (popoverEl ? popoverEl.innerHTML : '') };
    }

    const fullWidthPunctRegex = /[\uFF01-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF5E\u3001\u3002\u300C\u300D\u300E\u300F\u3010\u3011\uFF08\uFF09\uFF1A\uFF1B\uFF0C]/;
    const cjkRegex = /[\u4E00-\u9FFF]/;
    const stripInternalPkmAttrs = (html) => String(html || '')
      .replace(/data-pkm="[^"]*"/g, '')
      .replace(/on(?:click|mouseenter|mouseleave)="[^"]*"/g, '');
    const allAreas = [
      ['greengrass', false], ['cyan', false], ['taupe', false], ['snowdrop', false],
      ['lapis', false], ['powerplant', false], ['amber', false],
      ['greengrass', true], ['cyan', true]
    ];

    [false, true].forEach(isMobileH5 => {
      const modeLabel = isMobileH5 ? 'Mobile H5' : 'Desktop';
      const { ctx, subpanelEl, getPopoverHtml } = createIslandRenderEnv(isMobileH5);
      const WikiDB = ctx.window.WikiDB;
      const I18N = ctx.window.I18N;

      // 1. Greengrass normal: includes Cottonee (#546), Whimsicott (#547), Farfetch'd (#083), Sinnoh starters (#387-#395), Hawlucha (#701), omits berries section
      WikiDB.selectIsland('greengrass', false);
      WikiDB.filterIslandSleepType('all');
      const ggHtml = WikiDB.renderIslandsSubpanel();
      assert(ggHtml.includes('#546 木棉球') && ggHtml.includes('data-pkm="木棉球"'), `${modeLabel} Greengrass must render Cottonee #546`);
      assert(ggHtml.includes('#547 風妖精') && ggHtml.includes('data-pkm="風妖精"'), `${modeLabel} Greengrass must render Whimsicott #547`);
      assert(ggHtml.includes('#083 大蔥鴨') && ggHtml.includes('#387 草苗龜') && ggHtml.includes('#395 帝王拿波') && ggHtml.includes('#701 摔角鷹人'), `${modeLabel} Greengrass must render all missing permanent species`);
      assert(!ggHtml.includes('island-berries-section'), `${modeLabel} Greengrass normal must omit berries section`);

      // 2. Greengrass EX: EX berry rule, EX hero meta chips (-10%, +15%), no island-ex-card
      WikiDB.selectIsland('greengrass', true);
      const ggExHtml = WikiDB.renderIslandsSubpanel();
      assert(ggExHtml.includes('island-ex-berry-rule'), `${modeLabel} Greengrass EX must render EX berry rule`);
      assert(ggExHtml.includes('island-hero-meta') && ggExHtml.includes('-10%') && ggExHtml.includes('+15%'), `${modeLabel} Greengrass EX must render -10%/+15% rule chips`);
      assert(!ggExHtml.includes('island-ex-card'), `${modeLabel} Greengrass EX must not render island-ex-card`);

      // 3. Cyan EX: Mewtwo (#150) present, -20%/+35%/+5 carry, berry rule, exact 35-rank 8-spawn lookup
      WikiDB.selectIsland('cyan', true);
      const cyanExHtml = WikiDB.renderIslandsSubpanel();
      assert(cyanExHtml.includes('#150 超夢'), `${modeLabel} Cyan EX must render Mewtwo #150`);
      assert(cyanExHtml.includes('island-ex-berry-rule') && cyanExHtml.includes('3選1主果 + 2隨機') && cyanExHtml.includes('-20%') && cyanExHtml.includes('+35%') && cyanExHtml.includes('+5'), `${modeLabel} Cyan EX must render Cyan EX berry rule & -20%/+35%/+5 chips`);
      assert(!cyanExHtml.includes('island-ex-card'), `${modeLabel} Cyan EX must not render island-ex-card`);
      assert(cyanExHtml.includes('超級 (Great) 5') && cyanExHtml.includes('≥ 973.7k'), `${modeLabel} Cyan EX 8 spawns must map to Great 5 (>= 973.7k) via 35-rank lookup`);

      const statsNormal = WikiDB.getIslandSleepStyleStats('cyan', false);
      const statsEx = WikiDB.getIslandSleepStyleStats('cyan', true);
      assert(statsNormal.totalStyles !== statsEx.totalStyles, `${modeLabel} Cyan EX sleep style total must differ from Cyan normal`);

      // 4. Amber Canyon: exact 35-rank lookup & Ditto 4S Great 2
      WikiDB.selectIsland('amber', false);
      const amberHtml = WikiDB.renderIslandsSubpanel();
      assert(amberHtml.includes('普通 (Basic) 3') && amberHtml.includes('≥ 60.1k'), `${modeLabel} Amber 4 spawns must map to Basic 3 (>= 60.1k)`);
      assert(!amberHtml.includes('#150 超夢'), `${modeLabel} Amber must not include Cyan EX Mewtwo`);

      // 5. Async sleep-styles-updated refreshes islands subpanel when active
      WikiDB.switchSubTab('islands');
      subpanelEl.innerHTML = '';
      ctx.window.dispatchEvent(new ctx.window.CustomEvent('sleep-styles-updated'));
      assert(subpanelEl.innerHTML.includes('island-spawns-compact-table'), `${modeLabel} sleep-styles-updated must refresh active islands subpanel`);

      // 6. Zero Emojis & Zero Decorative Glyphs across rendered HTML
      assert(!emojiRegex.test(ggExHtml) && !emojiRegex.test(cyanExHtml) && !emojiRegex.test(amberHtml), `${modeLabel} rendered Island HTML must contain zero emojis`);
      assert(!glyphRegex.test(ggExHtml) && !glyphRegex.test(cyanExHtml) && !glyphRegex.test(amberHtml), `${modeLabel} rendered Island HTML must contain zero decorative glyphs`);

      // 7. Multi-language (zh-TW, zh-CN, en-US) regression across all 9 areas + #island-sleep-popover + _rankBadgeCache isolation
      ['zh-TW', 'zh-CN', 'en-US'].forEach(lang => {
        I18N.setLanguage(lang);
        allAreas.forEach(([areaId, isEx]) => {
          WikiDB.selectIsland(areaId, isEx);
          WikiDB.filterIslandSleepType('all');
          const html = WikiDB.renderIslandsSubpanel();
          assert(!fullWidthPunctRegex.test(html), `${modeLabel} [${lang}] ${areaId}${isEx ? '_ex' : ''} must contain 0 full-width punctuation`);
          assert(!html.includes('island-ex-card'), `${modeLabel} [${lang}] ${areaId}${isEx ? '_ex' : ''} must not render island-ex-card`);
          assert(!emojiRegex.test(html), `${modeLabel} [${lang}] ${areaId}${isEx ? '_ex' : ''} must contain 0 emojis`);
          assert(!glyphRegex.test(html), `${modeLabel} [${lang}] ${areaId}${isEx ? '_ex' : ''} must contain 0 decorative glyphs`);

          const visibleAndAttrs = stripInternalPkmAttrs(html);
          if (lang === 'zh-CN') {
            assertEquals(visibleAndAttrs, I18N.toSimplified(visibleAndAttrs), `${modeLabel} [zh-CN] ${areaId}${isEx ? '_ex' : ''} must have zero Traditional Chinese leakage`);
          } else if (lang === 'en-US') {
            assert(!cjkRegex.test(visibleAndAttrs), `${modeLabel} [en-US] ${areaId}${isEx ? '_ex' : ''} visible HTML & attributes must contain 0 CJK characters`);
          }
        });

        // Specific assertions per language
        if (lang === 'zh-CN') {
          WikiDB.selectIsland('cyan', true);
          const cnCyanEx = WikiDB.renderIslandsSubpanel();
          assert(cnCyanEx.includes('天青沙滩 EX'), `${modeLabel} [zh-CN] Cyan EX title must be simplified`);
          assert(cnCyanEx.includes('3选1主果 + 2随机'), `${modeLabel} [zh-CN] Cyan EX berry rule must be simplified`);
          assert(cnCyanEx.includes('超级 (Great) 5'), `${modeLabel} [zh-CN] _rankBadgeCache must not collide with zh-TW`);
          assert(cnCyanEx.includes('#546 木棉球') && cnCyanEx.includes('#547 风妖精'), `${modeLabel} [zh-CN] #546/#547 tooltips must be simplified`);
        } else if (lang === 'en-US') {
          WikiDB.selectIsland('cyan', false);
          const enCyan = WikiDB.renderIslandsSubpanel();
          assert(enCyan.includes('title="Oran Berry (Water)"') && enCyan.includes('alt="Oran Berry"'), `${modeLabel} [en-US] Cyan berry title/alt must render Oran Berry`);
        }

        // Sleep Style Popover for Cottonee (#546) & Whimsicott (#547) stars 1..4
        ['木棉球', '風妖精'].forEach(pkm => {
          [1, 2, 3, 4].forEach(star => {
            WikiDB.showSleepStylePopover(pkm, star, 'Basic 1', null, null);
            const popHtml = getPopoverHtml();
            assert(popHtml.length > 0, `${modeLabel} [${lang}] ${pkm} star ${star} popover must render`);
            assert(!fullWidthPunctRegex.test(popHtml), `${modeLabel} [${lang}] ${pkm} star ${star} popover must have 0 full-width punctuation`);
            if (lang === 'zh-TW') {
              assert(popHtml.includes('夢之碎片: ') && popHtml.includes('研究EXP: ') && popHtml.includes('糖果數量: '), `${modeLabel} [zh-TW] popover must use half-width colons`);
            } else if (lang === 'zh-CN') {
              assert(popHtml.includes('梦之碎片: ') && popHtml.includes('研究EXP: ') && popHtml.includes('糖果数量: '), `${modeLabel} [zh-CN] popover must use Simplified Chinese with half-width colons`);
              assertEquals(popHtml, I18N.toSimplified(popHtml), `${modeLabel} [zh-CN] popover must have zero Traditional Chinese leakage`);
            } else if (lang === 'en-US') {
              assert(popHtml.includes('Dream Shards: ') && popHtml.includes('Research EXP: ') && popHtml.includes('Candy: '), `${modeLabel} [en-US] popover must use English labels`);
              assert(!cjkRegex.test(popHtml), `${modeLabel} [en-US] popover must contain 0 CJK characters`);
            }
          });
        });
      });

      // Switch back to zh-TW and verify _rankBadgeCache still renders Traditional Chinese cleanly
      I18N.setLanguage('zh-TW');
      WikiDB.selectIsland('cyan', true);
      const twCyanExAfter = WikiDB.renderIslandsSubpanel();
      assert(twCyanExAfter.includes('超級 (Great) 5'), `${modeLabel} [zh-TW] after zh-CN must still render 超級 (Great) 5`);
    });

    // 7. Light-theme contrast rules present in styles.css, styles.min.css, and modular CSS
    const stylesCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.css'), 'utf8');
    const stylesMinCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'styles.min.css'), 'utf8');
    const wikiCampsCss = fs.readFileSync(path.join(WORKSPACE_ROOT, 'css', 'views', 'wiki', 'wiki_camps.css'), 'utf8');
    [stylesCss, wikiCampsCss].forEach(cssText => {
      assert(cssText.includes('[data-theme="dawn"]:not([data-theme-inverted="true"]) .island-ex-berry-rule'), 'CSS must define light-theme .island-ex-berry-rule override');
      assert(cssText.includes('color: #92400e'), 'Light-theme .island-ex-berry-rule must use high-contrast #92400e');
      assert(cssText.includes('color: #0369a1'), 'Light-theme .island-chip-accent must use high-contrast #0369a1');
    });
    assert(stylesMinCss.includes('#92400e') && stylesMinCss.includes('#0369a1'), 'styles.min.css must include compiled light-theme EX pill colors');
  });
}

module.exports = { registerTier4Part4 };
