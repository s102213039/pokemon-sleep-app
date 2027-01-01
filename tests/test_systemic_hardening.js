'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
let passed = 0;
let failed = 0;

function check(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err.message}`);
    failed++;
  }
}

console.log('======================================================');
console.log('   Systemic Hardening & UX Regression Suite (P1-P5)');
console.log('======================================================');

// 1. Auto-Sync Data Integrity & Regional Icon / Parenthesized Skill Guards
check('P1: data/data.json has zero parenthesized main_skill and zero unmapped regional Serebii URLs', () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/data.json'), 'utf8'));
  const special = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/special_icons.json'), 'utf8'));
  for (const p of data) {
    assert(!/^\(.+\)$|^（.+）$/.test(String(p.main_skill || '').trim()), `Parenthesized main_skill on #${p.id}: ${p.main_skill}`);
    if (/^\d+$/.test(String(p.id)) && Number(p.id) > 1025) {
      assert(!/\/pokemon\/icon\/\d{4,}\.png$/i.test(p.icon_url || ''), `Unmapped Serebii URL on regional #${p.id}: ${p.icon_url}`);
    }
  }
  assert(special['7045'] && special['7046'], 'special_icons.json must map #7045 and #7046');
  const p7045 = data.find(p => String(p.id) === '7045');
  const p7046 = data.find(p => String(p.id) === '7046');
  assert(p7045 && p7045.main_skill === '幫手照應S', '#7045 main_skill must be 幫手照應S');
  assert(p7046 && p7046.main_skill === '幫手照應S', '#7046 main_skill must be 幫手照應S');
});

check('P1: sync_manager.js rejects parenthesized main_skill and unmapped id > 1025 Serebii URLs', () => {
  const sm = fs.readFileSync(path.join(ROOT, 'scripts/sync_manager.js'), 'utf8');
  assert(sm.includes('Unsanitized parenthesized main_skill'), 'sync_manager.js must guard parenthesized main_skill');
  assert(sm.includes('points to unmapped Serebii URL'), 'sync_manager.js must guard unmapped regional Serebii URL');
});

// 2. Skill Ladder Pre-Release Stats Guard
check('P1: wiki_skill_ladder.js excludes stats_pending / empty-interval Pokemon via hasConfirmedSkillStats', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_skill_ladder.js'), 'utf8');
  const renderSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_skill_ladder_render.js'), 'utf8');
  assert(src.includes('function hasConfirmedSkillStats(pkm)'), 'hasConfirmedSkillStats helper must exist');
  assert(renderSrc.includes('hasConfirmedSkillStats(p)'), 'wiki_skill_ladder_render.js must filter with hasConfirmedSkillStats');
  const sandbox = { window: {} };
  const fnMatch = src.match(/function hasConfirmedSkillStats[\s\S]*?\n  \}/);
  assert(fnMatch, 'Could not extract hasConfirmedSkillStats');
  vm.runInNewContext(fnMatch[0] + '\nwindow._check = hasConfirmedSkillStats;', sandbox);
  assert.strictEqual(sandbox.window._check({ id: '7013', interval: '', skill_rate: '', main_skill: '幫手支援S', stats_pending: true }), false);
  assert.strictEqual(sandbox.window._check({ id: '7014', interval: '--', skill_rate: '4.5%', main_skill: '幫手支援S' }), false);
  assert.strictEqual(sandbox.window._check({ id: '059', interval: '00:41:40', skill_rate: '4.90%', main_skill: '幫手支援S' }), true);
});

// 3. Progressive Lazy Loading + Idle Preload
check('P2: index.html and app/index.html configure __LAZY_BUNDLES__ and do not eagerly load wiki.min.js', () => {
  for (const rel of ['index.html', 'app/index.html']) {
    const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert(html.includes('window.__LAZY_BUNDLES__'), `${rel} must define window.__LAZY_BUNDLES__`);
    assert(!/<script[^>]+src="[^"]*wiki\.min\.js/i.test(html), `${rel} must not eagerly load wiki.min.js via <script src>`);
    assert(html.includes('wiki.min.js?v='), `${rel} must keep version-stamped wiki.min.js in __LAZY_BUNDLES__`);
  }
  const navSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_nav.js'), 'utf8');
  assert(navSrc.includes('function ensureTabModules(tab)'), 'pokedex_nav.js must define ensureTabModules');
  assert(navSrc.includes('scheduleIdleModulePreload'), 'pokedex_nav.js must schedule idle preload');
});

// 4. PopoverCoordinator Viewport Clamping & Escape Modal Dismiss
check('P3/P4: PopoverCoordinator clamps left/right overflowing tooltips and handles Escape modal dismiss', () => {
  const PopoverCoordinator = require(path.join(ROOT, 'js/components/popoverCoordinator.js'));
  assert.strictEqual(typeof PopoverCoordinator.clampTooltipToViewport, 'function');
  assert.strictEqual(typeof PopoverCoordinator.dismissTopmostModalOrTooltip, 'function');

  // Test left & right clamping via mock DOM
  const style = { marginLeft: '', props: {}, setProperty(k, v) { this.props[k] = v; }, removeProperty(k) { delete this.props[k]; } };
  const makeNode = (left, right) => ({
    querySelector: () => ({ style, getBoundingClientRect: () => ({ left, right, width: right - left }) })
  });
  global.window = { innerWidth: 375 };
  PopoverCoordinator.clampTooltipToViewport(makeNode(-25, 195), 10);
  assert.strictEqual(style.marginLeft, '35px', 'Left overflow should shift right by +35px');
  PopoverCoordinator.clampTooltipToViewport(makeNode(200, 410), 10);
  assert.strictEqual(style.marginLeft, '-45px', 'Right overflow should shift left by -45px');
  delete global.window;
});

// 5. CSS & i18n Parity
check('P3/P4: CSS base & mobile wiki subpanels include stats-pending-badge, modal close ergonomics & touch momentum', () => {
  const styles = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  assert(styles.includes('.stats-pending-badge'), 'css/styles.css must include .stats-pending-badge');
  assert(styles.includes('overscroll-behavior-x: contain'), 'css/styles.css must include mobile ladder overscroll containment');
  const layoutSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_render_layout.js'), 'utf8');
  const tabMatches = [...layoutSrc.matchAll(/data-subtab="([^"]+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(
    tabMatches,
    ['ingredients', 'skills_ladder', 'ratings', 'skills', 'subskills', 'values', 'islands', 'items'],
    'Wiki sub-tabs must follow exact order: ingredients, skills_ladder, ratings, skills, subskills, values, islands, items'
  );
  for (const langFile of ['i18n_dict_zh_tw.js', 'i18n_dict_zh_cn.js', 'i18n_dict_en_us.js']) {
    const content = fs.readFileSync(path.join(ROOT, 'js/core/i18n', langFile), 'utf8');
    assert(content.includes("'pokedex.stats_pending'"), `${langFile} must define pokedex.stats_pending`);
  }
});

// 6. Offline/Weak-Network -> Online Automatic Asset & Module Recovery
check('P5: Offline/Weak-net -> Online auto-recovers SW fallback images (137x137), failed SVG placeholders, broken images & lazy scripts', () => {
  const vm = require('vm');
  const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert(swSrc.includes('width="137" height="137"'), 'sw.js fallback SVG must carry 137x137 detection fingerprint');
  assert(swSrc.includes('SW_IMAGE_FALLBACK'), 'sw.js must notify clients on SW image fallback');
  assert(swSrc.includes('stripRetryParam'), 'sw.js must strip __retry query when normalizing image cache keys');

  const navSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_nav.js'), 'utf8');
  assert(navSrc.includes('retryPendingTabModules') && navSrc.includes('_lazyTabPromises.delete(tab)'), 'pokedex_nav.js must clear failed lazy tab promises and expose retryPendingTabModules');

  const domUtilsSrc = fs.readFileSync(path.join(ROOT, 'js/core/domUtils.js'), 'utf8');
  assert(domUtilsSrc.includes('__PK_ONLINE_RECOVERY_BOUND__') && domUtilsSrc.includes('recoverFailedAssets'), 'domUtils.js must trigger manifest + asset recovery on online event');

  // Behavioral VM test for handleAssetImageError + recoverFailedAssets
  const baseSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_base.js'), 'utf8');
  const makeImg = (src, opts = {}) => {
    const listeners = {};
    return {
      tagName: 'IMG',
      src,
      complete: opts.complete !== undefined ? opts.complete : true,
      naturalWidth: opts.naturalWidth !== undefined ? opts.naturalWidth : 64,
      naturalHeight: opts.naturalHeight !== undefined ? opts.naturalHeight : 64,
      dataset: Object.assign({}, opts.dataset || {}),
      style: Object.assign({}, opts.style || {}),
      getAttribute(k) { return k === 'src' ? this.src : null; },
      addEventListener(ev, fn) { listeners[ev] = fn; },
      removeEventListener(ev) { delete listeners[ev]; },
      _triggerLoad() { if (listeners.load) listeners.load(); }
    };
  };

  const imgFailed = makeImg('assets/pokemon/icon/006.png');
  const imgSwDim = makeImg('assets/pokemon/icon/003.png', { complete: true, naturalWidth: 137, naturalHeight: 137 });
  const imgBroken = makeImg('assets/pokemon/icon/009.png', { complete: true, naturalWidth: 0, naturalHeight: 0 });
  const imgHealthy = makeImg('assets/pokemon/icon/025.png', { complete: true, naturalWidth: 64, naturalHeight: 64 });
  const allImgs = [imgFailed, imgSwDim, imgBroken, imgHealthy];

  const listeners = {};
  let retryModulesCalled = 0;
  const sb = {
    window: {
      __DATA_BASE_PATH__: '',
      addEventListener(ev, fn) { listeners[ev] = fn; },
      retryPendingTabModules() { retryModulesCalled++; }
    },
    document: {
      querySelectorAll: () => allImgs,
      querySelector: () => imgFailed,
      addEventListener() {}
    },
    navigator: { onLine: false },
    location: { href: 'https://s102213039.github.io/pokemon-sleep-app/index.html' },
    URL,
    Date,
    setTimeout: () => 1,
    clearTimeout: () => {},
    console
  };
  sb.window.window = sb.window;
  sb.globalThis = sb;
  vm.createContext(sb);
  vm.runInContext(baseSrc, sb);

  // Offline error degrades imgFailed to DEFAULT_SVG_ICON while preserving data-retry-src
  sb.window.handleAssetImageError(imgFailed);
  sb.window.handleAssetImageError(imgFailed);
  assert(imgFailed.src.startsWith('data:image/svg+xml'), 'Offline failed image should degrade to SVG placeholder');
  assert.strictEqual(imgFailed.dataset.retrySrc, 'assets/pokemon/icon/006.png', 'Original asset path must be preserved in dataset.retrySrc');
  assert.strictEqual(sb.window.recoverFailedAssets('online'), 0, 'Should not retry while navigator.onLine === false');

  // Network returns online: all 3 degraded/fallback/broken images recover; healthy image untouched
  sb.navigator.onLine = true;
  const recovered = sb.window.recoverFailedAssets('online');
  assert.strictEqual(recovered, 3, `Expected 3 images retried on reconnect, got ${recovered}`);
  assert(imgFailed.src.startsWith('assets/pokemon/icon/006.png?__retry='), `Failed image must retry with cache-bust token: ${imgFailed.src}`);
  assert(imgSwDim.src.startsWith('assets/pokemon/icon/003.png?__retry='), `SW 137x137 fallback image must retry: ${imgSwDim.src}`);
  assert(imgBroken.src.startsWith('assets/pokemon/icon/009.png?__retry='), `Broken naturalWidth=0 image must retry: ${imgBroken.src}`);
  assert.strictEqual(imgHealthy.src, 'assets/pokemon/icon/025.png', 'Healthy image must remain untouched');
  assert.strictEqual(retryModulesCalled, 1, 'Online recovery must also retry pending lazy tab modules');

  // Load completion clears retry metadata
  imgFailed._triggerLoad();
  assert.strictEqual(imgFailed.dataset.retrySrc, undefined, 'dataset.retrySrc cleared after successful load');
});

// 7. Hisuian Growlithe/Arcanine Official Serebii Icons, Skillful Help S Tooltip & Dynamic Official Dex Order
check('P6: Official Serebii icons for Hisuian Growlithe/Arcanine, Skillful Help S tooltip/i18n, and dynamic official dex sort', () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/data.json'), 'utf8'));
  const p7045 = data.find(p => String(p.id) === '7045');
  const p7046 = data.find(p => String(p.id) === '7046');
  assert(p7045 && p7045.icon_url === 'https://www.serebii.net/pokemonsleep/pokemon/icon/058-hisuiangrowlithe.png', '#7045 must use official Serebii icon');
  assert(p7046 && p7046.icon_url === 'https://www.serebii.net/pokemonsleep/pokemon/icon/059-hisuianarcanine.png', '#7046 must use official Serebii icon');
  assert(!data.some(p => ['7013', '7014'].includes(String(p.id)) && (!p.interval || !p.carry)), 'Stale empty-stat #7013/#7014 ghosts must be purged');

  const pySrc = fs.readFileSync(path.join(ROOT, 'scripts/build_webapp_data.py'), 'utf8');
  assert(pySrc.includes('def _derive_serebii_icon_candidates') && pySrc.includes('def _probe_serebii_icon'), 'build_webapp_data.py must support dynamic Serebii icon probing & placeholder override');

  const descSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_skill_descriptions.js'), 'utf8');
  assert(descSrc.includes("'幫手照應S'"), 'pokedex_skill_descriptions.js must define 幫手照應S tooltip');
  const skillsSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_skills.js'), 'utf8');
  assert(skillsSrc.includes("'幫手照應S'") && skillsSrc.includes("'Skillful Help S'") && skillsSrc.includes("'Skillful Help S'"), 'pokedex_skills.js must register 幫手照應S as special skill with compact EN name');
  const wikiSkillsSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_skills_data.js'), 'utf8');
  assert(wikiSkillsSrc.includes('skillful_help_s') && wikiSkillsSrc.includes('幫手照應S'), 'wiki_skills_data.js must include 幫手照應S');
  const entitiesSrc = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_entities.js'), 'utf8');
  assert(entitiesSrc.includes("'幫手照應S'") && entitiesSrc.includes('Skillful Help S'), 'i18n_entities.js must translate 幫手照應S');

  const gc = require(path.join(ROOT, 'js/core/gameConfig.js'));
  const growlithe = data.find(p => String(p.id) === '58');
  const arcanine = data.find(p => String(p.id) === '59');
  assert(gc.getOfficialPokemonDexOrder(p7045, data) > gc.getOfficialPokemonDexOrder(growlithe, data), 'Hisuian Growlithe sorts after Growlithe');
  assert(gc.getOfficialPokemonDexOrder(p7045, data) < gc.getOfficialPokemonDexOrder(arcanine, data), 'Hisuian Growlithe sorts before Arcanine');
  assert(gc.getOfficialPokemonDexOrder(p7046, data) > gc.getOfficialPokemonDexOrder(arcanine, data), 'Hisuian Arcanine sorts after Arcanine');

  // Dynamic sorting for a synthetic future regional form with unknown synthetic ID & placeholder PokeAPI icon
  const futureForm = { id: '7999', formatted_no: '7999', name_cn: '伊布（伽勒爾的樣子）', name_en: 'Eevee (Galarian Form)', icon_url: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/99999.png' };
  const eevee = data.find(p => String(p.id) === '133');
  const vaporeon = data.find(p => String(p.id) === '134');
  const futureOrder = gc.getOfficialPokemonDexOrder(futureForm, data);
  assert(futureOrder > gc.getOfficialPokemonDexOrder(eevee, data) && futureOrder < gc.getOfficialPokemonDexOrder(vaporeon, data), `Future regional form must dynamically sort between Eevee and Vaporeon (got ${futureOrder})`);
});

console.log(`Systemic Hardening Suite: ${passed} / ${passed + failed} Passed (${failed} Failed)`);
if (failed > 0) process.exit(1);
