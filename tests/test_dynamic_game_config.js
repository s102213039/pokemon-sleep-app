/**
 * tests/test_dynamic_game_config.js
 * Single-Source-of-Truth Verification Suite for Dynamic Level & Island Bonus Caps
 * ===============================================================================
 * Verifies that updating parameters in js/core/gameConfig.js (or runtime
 * window.GAME_CONFIG overrides) propagates cleanly across:
 *   1. js/core/gameConfig.js API & extrapolation formulas
 *   2. index.html & app/index.html script order & static slider/label bounds
 *   3. i18n trilingual slider descriptions (zh-TW, zh-CN, en-US)
 *   4. Recipes module (getLevelBonus, clamping, slider UI sync)
 *   5. Wiki module (Berry energy clamping, rendered sliders, Sleep EXP options)
 *   6. Pokedex modal (unreleased boundary, pin-cap, milestones)
 *   7. Appraisal Lab (compare benchmarks, growth milestones, engine costs.toCap)
 *   8. Box OCR parser (dynamic Lv. parsing headroom)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT_DIR = path.resolve(__dirname, '..');
const GAME_CONFIG = require(path.join(ROOT_DIR, 'js', 'core', 'gameConfig.js'));

let total = 0;
let passed = 0;

async function checkAsync(name, fn) {
  total++;
  try {
    await fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exit(1);
  }
}

function makeMockElement(id = '') {
  const classes = new Set();
  const attrs = Object.create(null);
  return {
    id,
    value: '',
    min: '',
    max: '',
    step: '',
    placeholder: '',
    textContent: '',
    innerHTML: '',
    disabled: false,
    style: { setProperty() {}, removeProperty() {}, display: '' },
    listeners: {},
    classList: {
      add(...cls) { cls.forEach(c => classes.add(c)); },
      remove(...cls) { cls.forEach(c => classes.delete(c)); },
      toggle(c, force) {
        if (force === undefined) {
          if (classes.has(c)) classes.delete(c); else classes.add(c);
        } else if (force) classes.add(c);
        else classes.delete(c);
      },
      contains(c) { return classes.has(c); }
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] !== undefined ? attrs[k] : null; },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    removeEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    closest() { return null; },
    dispatchEvent() { return true; }
  };
}

function createOverriddenGameConfig(overrides = {}) {
  const caps = Object.freeze({
    ...GAME_CONFIG.CAPS,
    ...overrides
  });
  return {
    ...GAME_CONFIG,
    CAPS: caps,
    getCaps: () => caps,
    getPokemonLevelCap: () => caps.POKEMON_LEVEL_CAP,
    getRecipeLevelCap: () => caps.RECIPE_LEVEL_CAP,
    getTheoreticalMaxLevel: () => caps.THEORETICAL_MAX_LEVEL,
    getIslandBonusCap: () => caps.ISLAND_BONUS_CAP,
    getIslandBonusStep: () => caps.ISLAND_BONUS_STEP,
    getSubskillUnlockLevels: () => caps.SUBSKILL_UNLOCK_LEVELS.slice(),
    isLevelUnreleased: (lv) => Number(lv) > caps.POKEMON_LEVEL_CAP,
    isPokemonLevelCap: (lv) => Number(lv) === caps.POKEMON_LEVEL_CAP,
    getRecipeLevelBonus: (lv) => GAME_CONFIG.getRecipeLevelBonus(lv, caps.RECIPE_LEVEL_CAP),
    getRecipeMaxBonusPct: () => GAME_CONFIG.getRecipeLevelBonus(caps.RECIPE_LEVEL_CAP, caps.RECIPE_LEVEL_CAP),
    getReleasedPokemonMilestones: () => Array.from(new Set([10, 25, 30, 50, 60, ...caps.SUBSKILL_UNLOCK_LEVELS, caps.POKEMON_LEVEL_CAP].filter(l => l <= caps.POKEMON_LEVEL_CAP))).sort((a, b) => a - b),
    getAllPokedexPinMilestones: () => Array.from(new Set([10, 25, 30, 50, 60, ...caps.SUBSKILL_UNLOCK_LEVELS, caps.POKEMON_LEVEL_CAP, caps.THEORETICAL_MAX_LEVEL])).sort((a, b) => a - b),
    getGrowthMilestones: () => Array.from(new Set([30, 50, 60, caps.POKEMON_LEVEL_CAP, 80, caps.THEORETICAL_MAX_LEVEL])).sort((a, b) => a - b),
    getSleepExpTargetLevels: () => Array.from(new Set([30, 50, 60, caps.POKEMON_LEVEL_CAP, 80, caps.THEORETICAL_MAX_LEVEL])).sort((a, b) => a - b)
  };
}

function check(name, fn) {
  total++;
  try {
    fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exit(1);
  }
}

console.log('======================================================');
console.log('Dynamic Game Config Single-Source Verification Suite');
function check(name, fn) {
  total++;
  try {
    fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exit(1);
  }
}

console.log('======================================================');

check('GAME_CONFIG canonical defaults and extrapolation math', () => {
  assert.strictEqual(GAME_CONFIG.getPokemonLevelCap(), 70);
  assert.strictEqual(GAME_CONFIG.getRecipeLevelCap(), 70);
  assert.strictEqual(GAME_CONFIG.getTheoreticalMaxLevel(), 100);
  assert.strictEqual(GAME_CONFIG.getIslandBonusCap(), 95);
  assert.strictEqual(GAME_CONFIG.getIslandBonusStep(), 5);
  assert.strictEqual(GAME_CONFIG.getRecipeLevelBonus(70), 258);
  assert.strictEqual(GAME_CONFIG.getRecipeMaxBonusPct(), 258);
  assert.strictEqual(GAME_CONFIG.getRecipeLevelBonus(75, 75), 288);
  assert.strictEqual(GAME_CONFIG.isLevelUnreleased(70), false);
  assert.strictEqual(GAME_CONFIG.isLevelUnreleased(71), true);
  assert.deepStrictEqual(GAME_CONFIG.getAllPokedexPinMilestones(), [10, 25, 30, 50, 60, 70, 80, 100]);
});

check('index.html & app/index.html load gameConfig before domUtils & match synced caps', () => {
  const caps = GAME_CONFIG.getCaps();
  const bootCorePath = path.join(ROOT_DIR, 'js/core/boot-core.min.js');
  const bootCoreSrc = fs.existsSync(bootCorePath) ? fs.readFileSync(bootCorePath, 'utf8') : '';
  for (const rel of ['index.html', path.join('app', 'index.html')]) {
    const html = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    if (html.includes('boot-core.min.js')) {
      const cfgIdx = bootCoreSrc.indexOf('GAME_CONFIG');
      const domIdx = bootCoreSrc.indexOf('DOMUtils');
      assert(cfgIdx > 0 && domIdx > cfgIdx, `boot-core.min.js (loaded by ${rel}) must define GAME_CONFIG before DOMUtils`);
    } else {
      const cfgIdx = html.indexOf('gameConfig.min.js');
      const domIdx = html.indexOf('domUtils.min.js');
      assert(cfgIdx > 0 && domIdx > cfgIdx, `${rel} must load gameConfig.min.js before domUtils.min.js`);
    }
    assert(html.includes(`id="recipe-level-slider"`) && html.includes(`max="${caps.RECIPE_LEVEL_CAP}"`), `${rel} recipe-level-slider max matches config`);
    assert(html.includes(`id="recipe-level-max-label">Lv.${caps.RECIPE_LEVEL_CAP}</span>`), `${rel} recipe-level-max-label matches config`);
    assert(html.includes(`id="island-bonus-slider"`) && html.includes(`max="${caps.ISLAND_BONUS_CAP}" step="${caps.ISLAND_BONUS_STEP}"`), `${rel} island-bonus-slider max/step matches config`);
    assert(html.includes(`id="island-bonus-max-label">${caps.ISLAND_BONUS_CAP}%</span>`), `${rel} island-bonus-max-label matches config`);
    assert(html.includes(`id="modal-poke-level"`) && html.includes(`max="${caps.THEORETICAL_MAX_LEVEL}"`), `${rel} modal-poke-level max matches config`);
  }
});

check('syncStaticDomCaps updates DOM sliders, steps, and labels from active GAME_CONFIG', () => {
  const els = {
    'recipe-level-slider': makeMockElement('recipe-level-slider'),
    'recipe-level-max-label': makeMockElement('recipe-level-max-label'),
    'island-bonus-slider': makeMockElement('island-bonus-slider'),
    'island-bonus-max-label': makeMockElement('island-bonus-max-label'),
    'modal-poke-level': makeMockElement('modal-poke-level')
  };
  const futureCfg = createOverriddenGameConfig({ RECIPE_LEVEL_CAP: 75, ISLAND_BONUS_CAP: 100, ISLAND_BONUS_STEP: 5, THEORETICAL_MAX_LEVEL: 100 });
  const prev = globalThis.GAME_CONFIG;
  globalThis.GAME_CONFIG = futureCfg;
  try {
    GAME_CONFIG.syncStaticDomCaps({ getElementById: (id) => els[id] || null });
  } finally {
    globalThis.GAME_CONFIG = prev;
  }
  assert.strictEqual(els['recipe-level-slider'].max, '75');
  assert.strictEqual(els['recipe-level-max-label'].textContent, 'Lv.75');
  assert.strictEqual(els['island-bonus-slider'].max, '100');
  assert.strictEqual(els['island-bonus-max-label'].textContent, '100%');
  assert.strictEqual(els['modal-poke-level'].max, '100');
});

check('i18n dynamically interpolates default & future GAME_CONFIG caps across all 3 locales', () => {
  const i18nCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'i18n.js'), 'utf8');
  const futureCfg = createOverriddenGameConfig({ RECIPE_LEVEL_CAP: 75, ISLAND_BONUS_CAP: 100, ISLAND_BONUS_STEP: 5 });

  const sandbox = {
    window: { GAME_CONFIG: futureCfg },
    globalThis: null,
    localStorage: { getItem: () => null, setItem: () => {} },
    document: { documentElement: { setAttribute: () => {} }, readyState: 'loading', addEventListener: () => {} },
    console
  };
  sandbox.window.window = sandbox.window;
  sandbox.globalThis = sandbox;
  sandbox.GAME_CONFIG = futureCfg;
  vm.createContext(sandbox);
  vm.runInContext(i18nCode, sandbox);

  const I18N = sandbox.window.I18N;
  I18N.setLanguage('zh-TW');
  assert(I18N.t('recipe.slider_level_desc').includes('Lv.75') && I18N.t('recipe.slider_level_desc').includes('+288%'), 'zh-TW must reflect future Lv.75 +288%');
  assert(I18N.t('recipe.slider_island_desc').includes('100%') && I18N.t('recipe.slider_island_desc').includes('2.00'), 'zh-TW must reflect future 100% ×2.00');

  I18N.setLanguage('zh-CN');
  assert(I18N.t('recipe.slider_level_desc').includes('Lv.75') && I18N.t('recipe.slider_level_desc').includes('+288%'), 'zh-CN must reflect future Lv.75 +288%');
  assert(I18N.t('recipe.slider_island_desc').includes('100%') && I18N.t('recipe.slider_island_desc').includes('2.00'), 'zh-CN must reflect future 100% ×2.00');

  I18N.setLanguage('en-US');
  assert(I18N.t('recipe.slider_level_desc').includes('Lv.75') && I18N.t('recipe.slider_level_desc').includes('+288%'), 'en-US must reflect future Lv.75 +288%');
  assert(I18N.t('recipe.slider_island_desc').includes('100%') && I18N.t('recipe.slider_island_desc').includes('2.00'), 'en-US must reflect future 100% ×2.00');
});

(async function main() {
await checkAsync('recipes.js dynamically adopts future RECIPE_LEVEL_CAP & ISLAND_BONUS_CAP', async () => {
  const recipesCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'recipes.js'), 'utf8');
  const recipesJsonText = fs.readFileSync(path.join(ROOT_DIR, 'data', 'recipes.json'), 'utf8');
  const recipesJson = JSON.parse(recipesJsonText);
  const futureCfg = createOverriddenGameConfig({ RECIPE_LEVEL_CAP: 75, ISLAND_BONUS_CAP: 100 });
  const levelSlider = makeMockElement('recipe-level-slider');
  const levelBadge = makeMockElement('level-badge');
  const levelMaxLabel = makeMockElement('recipe-level-max-label');
  const islandSlider = makeMockElement('island-bonus-slider');
  const islandBadge = makeMockElement('island-bonus-badge');
  const islandMaxLabel = makeMockElement('island-bonus-max-label');

  const els = {
    'recipe-level-slider': levelSlider,
    'level-badge': levelBadge,
    'recipe-level-max-label': levelMaxLabel,
    'island-bonus-slider': islandSlider,
    'island-bonus-badge': islandBadge,
    'island-bonus-max-label': islandMaxLabel
  };

  const sandbox = {
    window: { GAME_CONFIG: futureCfg, innerWidth: 1200 },
    document: {
      readyState: 'complete',
      addEventListener: () => {},
      getElementById: (id) => els[id] || null,
      querySelector: () => null,
      querySelectorAll: () => []
    },
    localStorage: {
      getItem: (k) => (k === 'pksleep_recipe_prefs_v3' ? JSON.stringify({ recipeLevel: 75, islandBonus: 100 }) : null),
      setItem: () => {}
    },
    fetch: () => Promise.resolve({
      ok: true,
      text: () => Promise.resolve(recipesJsonText),
      json: () => Promise.resolve(recipesJson)
    }),
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval: () => {},
    CustomEvent: function(type, init) { this.type = type; this.detail = init ? init.detail : null; },
    dispatchEvent: () => true,
    console
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.document = sandbox.document;
  sandbox.window.localStorage = sandbox.localStorage;
  sandbox.window.CustomEvent = sandbox.CustomEvent;
  sandbox.window.dispatchEvent = sandbox.dispatchEvent;
  sandbox.globalThis = sandbox;
  sandbox.GAME_CONFIG = futureCfg;
  vm.createContext(sandbox);
  vm.runInContext(recipesCode, sandbox);

  await new Promise(r => setTimeout(r, 60));

  const RecipesApp = sandbox.window.RecipesApp;
  assert.strictEqual(RecipesApp.getLevelBonus(75), 288, 'RecipesApp.getLevelBonus(75) must compute 288');
  assert.strictEqual(levelSlider.max, '75', 'Synced levelSlider.max must be 75');
  assert.strictEqual(levelSlider.value, 75, 'Loaded Lv.75 must not be clamped to 70');
  assert.strictEqual(levelMaxLabel.textContent, 'Lv.75');
  assert.strictEqual(islandSlider.max, '100', 'Synced islandSlider.max must be 100');
  assert.strictEqual(islandSlider.value, 100, 'Loaded 100% islandBonus must not be clamped to 95');
  assert.strictEqual(islandMaxLabel.textContent, '100%');
});

check('wiki.js dynamically scales Berry sliders, Sleep EXP options, and level clamps', () => {
  const wikiCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki.js'), 'utf8');
  const futureCfg = createOverriddenGameConfig({ POKEMON_LEVEL_CAP: 75, ISLAND_BONUS_CAP: 100 });
  const berryDisplay = makeMockElement('berry-level-display');
  const berrySlider = makeMockElement('berry-level-slider');
  const islandDisplay = makeMockElement('berry-island-display');
  const islandSlider = makeMockElement('berry-island-slider');
  const wikiPanel = makeMockElement('panel-wiki');
  const els = {
    'berry-level-display': berryDisplay,
    'berry-level-slider': berrySlider,
    'berry-island-display': islandDisplay,
    'berry-island-slider': islandSlider,
    'panel-wiki': wikiPanel
  };

  const sandbox = {
    window: { GAME_CONFIG: futureCfg, innerWidth: 1200, localStorage: { getItem: () => null, setItem: () => {} } },
    document: {
      readyState: 'complete',
      addEventListener: () => {},
      getElementById: (id) => els[id] || null,
      querySelectorAll: () => [],
      createElement: () => makeMockElement()
    },
    localStorage: { getItem: () => null, setItem: () => {} },
    PokemonApp: { getAllData: () => [] },
    console
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.document = sandbox.document;
  sandbox.globalThis = sandbox;
  sandbox.GAME_CONFIG = futureCfg;
  vm.createContext(sandbox);
  vm.runInContext(wikiCode, sandbox);

  const WikiDB = sandbox.window.WikiDB;
  WikiDB.updateBerryLevel(75);
  assert.strictEqual(berryDisplay.textContent, 'Lv. 75', 'Berry level 75 must not be clamped to 70');
  WikiDB.updateBerryIsland(100);
  assert.strictEqual(islandDisplay.textContent, '+100%', 'Berry island bonus 100% must not be clamped to 95%');

  WikiDB.renderWikiLayout(wikiPanel);
  assert(wikiPanel.innerHTML.includes('id="berry-level-slider" min="1" max="75"'), 'Rendered berry slider max must be 75');
  assert(wikiPanel.innerHTML.includes('id="berry-island-slider" min="0" max="100"'), 'Rendered island slider max must be 100');
  assert(wikiPanel.innerHTML.includes('<option value="75">Lv.75</option>'), 'Sleep EXP target dropdown must include Lv.75');
});

check('app.js (Pokedex modal) dynamically adapts unreleased boundary & pin-cap to POKEMON_LEVEL_CAP', () => {
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'app.js'), 'utf8');
  const dataJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'data.json'), 'utf8'));
  const pikachu = dataJson.find(p => p.formatted_no === '0025' || p.name_cn === '皮卡丘') || dataJson[0];

  const futureCfg = createOverriddenGameConfig({ POKEMON_LEVEL_CAP: 75 });
  const modalEl = makeMockElement('pokedex-detail-modal');
  const sliderEl = makeMockElement('pokedex-level-slider');
  const valTextEl = makeMockElement('pokedex-level-val-text');
  const unreleasedEl = makeMockElement('pokedex-level-unreleased-tag');
  const els = {
    'pokedex-detail-modal': modalEl,
    'pokedex-level-slider': sliderEl,
    'pokedex-level-val-text': valTextEl,
    'pokedex-level-unreleased-tag': unreleasedEl,
    'pokedex-subskill-slots-row': makeMockElement('pokedex-subskill-slots-row'),
    'pokedex-subskill-palette': makeMockElement('pokedex-subskill-palette'),
    'pokedex-ing-strip': makeMockElement('pokedex-ing-strip')
  };

  const sandbox = {
    window: { GAME_CONFIG: futureCfg, innerWidth: 1200, localStorage: { getItem: () => null, setItem: () => {} } },
    globalThis: null,
    document: {
      readyState: 'complete',
      body: { style: {}, classList: { add() {}, remove() {} } },
      documentElement: { setAttribute() {} },
      addEventListener: () => {},
      getElementById: (id) => {
        if (!els[id]) els[id] = makeMockElement(id);
        return els[id];
      },
      querySelectorAll: () => [],
      querySelector: () => null,
      createElement: () => makeMockElement()
    },
    localStorage: { getItem: () => null, setItem: () => {} },
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(dataJson), text: () => Promise.resolve(JSON.stringify(dataJson)) }),
    CustomEvent: function(type, init) { this.type = type; this.detail = init ? init.detail : null; },
    dispatchEvent: () => true,
    setTimeout,
    clearTimeout,
    console
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.document = sandbox.document;
  sandbox.window.CustomEvent = sandbox.CustomEvent;
  sandbox.window.dispatchEvent = sandbox.dispatchEvent;
  sandbox.globalThis = sandbox;
  sandbox.GAME_CONFIG = futureCfg;
  vm.createContext(sandbox);
  vm.runInContext(appCode, sandbox);

  const PokemonApp = sandbox.window.PokemonApp;
  PokemonApp.openPokemonDetailModal(pikachu);
  assert(modalEl.innerHTML.includes('data-pin-lv="75"'), 'Pokedex pin bar must render Lv.75 milestone when cap=75');
  const pin75Idx = modalEl.innerHTML.indexOf('data-pin-lv="75"');
  const pin75Snippet = modalEl.innerHTML.slice(Math.max(0, pin75Idx - 120), pin75Idx + 60);
  assert(pin75Snippet.includes('pin-cap'), 'Lv.75 pin must carry pin-cap class when cap=75');

  PokemonApp.setPokedexModalLevel(75);
  assert(unreleasedEl.classList.contains('hidden'), 'Lv.75 must hide unreleased tag when cap=75');
  PokemonApp.setPokedexModalLevel(76);
  assert(!unreleasedEl.classList.contains('hidden'), 'Lv.76 must show unreleased tag when cap=75');
});

check('appraisal.js & box.js adapt dynamic cap benchmarks, growth milestones, costs.toCap, and OCR limits', () => {
  const appraisalCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'appraisal.js'), 'utf8');
  const boxCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box.js'), 'utf8');
  const dataJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'data.json'), 'utf8'));
  const futureCfg = createOverriddenGameConfig({ POKEMON_LEVEL_CAP: 75 });

  // Appraisal Lab
  const labSandbox = {
    window: { GAME_CONFIG: futureCfg, PokemonApp: { getAllData: () => dataJson } },
    document: { readyState: 'loading', addEventListener: () => {}, getElementById: () => null, querySelectorAll: () => [] },
    module: { exports: {} },
    exports: {},
    console
  };
  labSandbox.window.window = labSandbox.window;
  labSandbox.globalThis = labSandbox;
  labSandbox.GAME_CONFIG = futureCfg;
  vm.createContext(labSandbox);
  vm.runInContext(appraisalCode, labSandbox);

  const Lab = labSandbox.window.AppraisalLab;
  const pikaEval = Lab.evaluatePokemon({
    pkm: dataJson[0],
    level: 30,
    nature: '坦率',
    subskills: []
  });
  assert(pikaEval.costs && pikaEval.costs.toCap && pikaEval.costs.to75, 'Lab evaluation costs must expose toCap and dynamic to75 when cap=75');

  // Box OCR
  const boxSandbox = {
    window: { GAME_CONFIG: futureCfg, PokemonApp: { getAllData: () => dataJson } },
    document: { readyState: 'loading', addEventListener: () => {}, getElementById: () => null, querySelectorAll: () => [] },
    localStorage: { getItem: () => null, setItem: () => {} },
    console
  };
  boxSandbox.window.window = boxSandbox.window;
  boxSandbox.globalThis = boxSandbox;
  boxSandbox.GAME_CONFIG = futureCfg;
  vm.createContext(boxSandbox);
  vm.runInContext(boxCode, boxSandbox);

  boxSandbox.window.PokemonBoxApp.setAllPokemons(dataJson);
  const parsed80 = boxSandbox.window.PokemonBoxApp.parsePokemonFromOcr('Lv. 80 皮卡丘\n持有上限 17個', null, dataJson);
  assert.strictEqual(parsed80.level, 80, 'OCR parser must accept up to POKEMON_LEVEL_CAP + 5 (Lv.80 when cap=75)');
});

check('All @GAME_CONFIG_FALLBACK blocks match GAME_CONFIG.getCaps() (ISLAND_BONUS_CAP === 95)', () => {
  const expectedCaps = GAME_CONFIG.getCaps();
  const dirs = [
    path.join(ROOT_DIR, 'js', 'core', 'i18n'),
    path.join(ROOT_DIR, 'js', 'modules', 'box'),
    path.join(ROOT_DIR, 'js', 'modules', 'lab'),
    path.join(ROOT_DIR, 'js', 'modules', 'pokedex'),
    path.join(ROOT_DIR, 'js', 'modules', 'recipes'),
    path.join(ROOT_DIR, 'js', 'modules', 'wiki')
  ];
  const blockRe = /\/\*\s*@GAME_CONFIG_FALLBACK_START\s*\*\/([\s\S]*?)\/\*\s*@GAME_CONFIG_FALLBACK_END\s*\*\//g;
  let blockCount = 0;

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.js') && !entry.name.endsWith('.min.js')) {
        const content = fs.readFileSync(full, 'utf8');
        let m;
        while ((m = blockRe.exec(content)) !== null) {
          blockCount++;
          const parsed = JSON.parse(m[1].trim());
          assert.strictEqual(parsed.ISLAND_BONUS_CAP, 95, `${path.relative(ROOT_DIR, full)} fallback ISLAND_BONUS_CAP must be 95`);
          assert.strictEqual(parsed.ISLAND_BONUS_CAP, expectedCaps.ISLAND_BONUS_CAP, `${path.relative(ROOT_DIR, full)} fallback ISLAND_BONUS_CAP must match GAME_CONFIG`);
          assert.strictEqual(parsed.POKEMON_LEVEL_CAP, expectedCaps.POKEMON_LEVEL_CAP, `${path.relative(ROOT_DIR, full)} fallback POKEMON_LEVEL_CAP must match GAME_CONFIG`);
          assert.strictEqual(parsed.RECIPE_LEVEL_CAP, expectedCaps.RECIPE_LEVEL_CAP, `${path.relative(ROOT_DIR, full)} fallback RECIPE_LEVEL_CAP must match GAME_CONFIG`);
          assert.strictEqual(parsed.ISLAND_BONUS_STEP, expectedCaps.ISLAND_BONUS_STEP, `${path.relative(ROOT_DIR, full)} fallback ISLAND_BONUS_STEP must match GAME_CONFIG`);
        }
      }
    }
  }
  dirs.forEach(walk);
  assert(blockCount >= 11, `Expected at least 11 @GAME_CONFIG_FALLBACK blocks, found ${blockCount}`);
});

await checkAsync('Standalone VM execution without GAME_CONFIG supports 95% island bonus across i18n, recipes, and wiki', async () => {
  // 1. i18n.js without GAME_CONFIG
  const i18nCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'i18n.js'), 'utf8');
  const i18nSandbox = {
    window: {},
    globalThis: null,
    localStorage: { getItem: () => null, setItem: () => {} },
    document: { documentElement: { setAttribute: () => {} }, readyState: 'loading', addEventListener: () => {} },
    console
  };
  i18nSandbox.window.window = i18nSandbox.window;
  i18nSandbox.globalThis = i18nSandbox;
  vm.createContext(i18nSandbox);
  vm.runInContext(i18nCode, i18nSandbox);
  i18nSandbox.window.I18N.setLanguage('zh-TW');
  assert(i18nSandbox.window.I18N.t('recipe.slider_island_desc').includes('95%'), 'Standalone i18n must interpolate 95%');
  assert(i18nSandbox.window.I18N.t('recipe.slider_island_desc').includes('1.95'), 'Standalone i18n must interpolate 1.95x');

  // 2. recipes.js without GAME_CONFIG
  const recipesCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'recipes.js'), 'utf8');
  const recipesJsonText = fs.readFileSync(path.join(ROOT_DIR, 'data', 'recipes.json'), 'utf8');
  const recipesJson = JSON.parse(recipesJsonText);
  const rIslandSlider = makeMockElement('island-bonus-slider');
  const rIslandBadge = makeMockElement('island-bonus-badge');
  const rIslandMaxLabel = makeMockElement('island-bonus-max-label');
  const rEls = {
    'recipe-level-slider': makeMockElement('recipe-level-slider'),
    'level-badge': makeMockElement('level-badge'),
    'recipe-level-max-label': makeMockElement('recipe-level-max-label'),
    'island-bonus-slider': rIslandSlider,
    'island-bonus-badge': rIslandBadge,
    'island-bonus-max-label': rIslandMaxLabel
  };
  const rSandbox = {
    window: { innerWidth: 1200 },
    document: {
      readyState: 'complete',
      addEventListener: () => {},
      getElementById: (id) => rEls[id] || null,
      querySelector: () => null,
      querySelectorAll: () => []
    },
    localStorage: {
      getItem: (k) => (k === 'pksleep_recipe_prefs_v3' ? JSON.stringify({ recipeLevel: 70, islandBonus: 95 }) : null),
      setItem: () => {}
    },
    fetch: () => Promise.resolve({ ok: true, text: () => Promise.resolve(recipesJsonText), json: () => Promise.resolve(recipesJson) }),
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval: () => {},
    CustomEvent: function (type, init) { this.type = type; this.detail = init ? init.detail : null; },
    dispatchEvent: () => true,
    console
  };
  rSandbox.window.window = rSandbox.window;
  rSandbox.window.document = rSandbox.document;
  rSandbox.window.localStorage = rSandbox.localStorage;
  rSandbox.window.CustomEvent = rSandbox.CustomEvent;
  rSandbox.window.dispatchEvent = rSandbox.dispatchEvent;
  rSandbox.globalThis = rSandbox;
  vm.createContext(rSandbox);
  vm.runInContext(recipesCode, rSandbox);
  await new Promise(r => setTimeout(r, 60));
  assert.strictEqual(rIslandSlider.max, '95', 'Standalone recipes.js islandSlider.max must be 95');
  assert.strictEqual(rIslandSlider.value, 95, 'Standalone recipes.js must allow 95% islandBonus');
  assert.strictEqual(rIslandMaxLabel.textContent, '95%');
  assert(rIslandBadge.textContent.includes('95%') && rIslandBadge.textContent.includes('1.95'), 'Standalone recipes.js badge must show +95% (x1.95)');

  // 3. wiki.js without GAME_CONFIG
  const wikiCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki.js'), 'utf8');
  const wIslandDisplay = makeMockElement('berry-island-display');
  const wIslandSlider = makeMockElement('berry-island-slider');
  const wPanel = makeMockElement('panel-wiki');
  const wEls = {
    'berry-level-display': makeMockElement('berry-level-display'),
    'berry-level-slider': makeMockElement('berry-level-slider'),
    'berry-island-display': wIslandDisplay,
    'berry-island-slider': wIslandSlider,
    'panel-wiki': wPanel
  };
  const wSandbox = {
    window: { innerWidth: 1200, localStorage: { getItem: () => null, setItem: () => {} } },
    document: {
      readyState: 'complete',
      addEventListener: () => {},
      getElementById: (id) => wEls[id] || null,
      querySelectorAll: () => [],
      createElement: () => makeMockElement()
    },
    localStorage: { getItem: () => null, setItem: () => {} },
    PokemonApp: { getAllData: () => [] },
    console
  };
  wSandbox.window.window = wSandbox.window;
  wSandbox.window.document = wSandbox.document;
  wSandbox.globalThis = wSandbox;
  vm.createContext(wSandbox);
  vm.runInContext(wikiCode, wSandbox);
  wSandbox.window.WikiDB.updateBerryIsland(95);
  assert.strictEqual(wIslandDisplay.textContent, '+95%', 'Standalone wiki.js must allow +95%');
  wSandbox.window.WikiDB.renderWikiLayout(wPanel);
  assert(wPanel.innerHTML.includes('id="berry-island-slider" min="0" max="95"'), 'Standalone wiki.js must render island slider max="95"');
});

await checkAsync('Dynamic Base Pot Capacity (87) & Pot Expansion Cap (300) propagate to GAME_CONFIG, HTML, i18n, and recipes.js', async () => {
  const caps = GAME_CONFIG.getCaps();
  assert.strictEqual(caps.BASE_POT_CAPACITY_CAP, 87, 'CAPS.BASE_POT_CAPACITY_CAP must be 87');
  assert.strictEqual(caps.POT_EXPANSION_CAP, 300, 'CAPS.POT_EXPANSION_CAP must be 300');
  assert.strictEqual(GAME_CONFIG.getBasePotCapacityCap(), 87);
  assert.strictEqual(GAME_CONFIG.getPotExpansionCap(), 300);
  assert.strictEqual(GAME_CONFIG.clampPotExpansion(500), 300);
  assert.strictEqual(GAME_CONFIG.clampPotExpansion(-10), 0);

  // Verify HTML bounds synced
  for (const rel of ['index.html', 'app/index.html']) {
    const html = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    assert(html.includes('id="pot-expansion-slider" class="rf-slider pot-slider" min="0" max="300"'), `${rel} must set pot-expansion-slider max="300"`);
    assert(html.includes('id="pot-expansion-max-label"') && html.includes('>300</span>'), `${rel} must display pot-expansion-max-label as 300`);
  }

  // Verify i18n dynamically resolves latest base pot (87 -> 131 / 174 / 261 / 522 / 722) and slider cap (300) in zh-TW, zh-CN, en-US
  const i18nCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'i18n.js'), 'utf8');
  const i18nSb = { window: { GAME_CONFIG }, document: { documentElement: { lang: 'zh-TW', setAttribute: () => {} }, querySelectorAll: () => [], getElementById: () => null }, localStorage: { getItem: () => null, setItem: () => {} }, console };
  i18nSb.globalThis = i18nSb;
  i18nSb.GAME_CONFIG = GAME_CONFIG;
  vm.createContext(i18nSb);
  vm.runInContext(i18nCode, i18nSb);
  for (const lang of ['zh-TW', 'zh-CN', 'en-US']) {
    i18nSb.window.I18N.setLanguage(lang);
    const desc = i18nSb.window.I18N.t('recipe.slider_pot_expansion_desc');
    const body = i18nSb.window.I18N.t('recipe.slider_pot_expansion_help_body');
    assert(desc.includes('300') && !desc.includes('{potExpCap}'), `${lang} desc must resolve {potExpCap} to 300: ${desc}`);
    for (const expected of ['87', '131', '174', '261', '522', '722', '300']) {
      assert(body.includes(expected), `${lang} pot help body must contain dynamically computed ${expected}: ${body}`);
    }
    assert(!/\{maxPot|\{potExpCap\}/.test(body), `${lang} pot help body must not leak raw placeholders`);
  }

  // Verify future pot cap increase propagates dynamically through WikiDB.getMaxUnlockedPotCapacity()
  const prevWin = globalThis.window;
  globalThis.window = { WikiDB: { getMaxUnlockedPotCapacity: () => 90 } };
  try {
    assert.strictEqual(GAME_CONFIG.getBasePotCapacityCap(), 90, 'getBasePotCapacityCap must dynamically pick up higher WikiDB max unlocked pot');
    i18nSb.window.I18N.setLanguage('zh-TW');
    const futureBody = i18nSb.window.I18N.t('recipe.slider_pot_expansion_help_body');
    assert(futureBody.includes('90') && futureBody.includes('135') && futureBody.includes('180') && futureBody.includes('270') && futureBody.includes('540') && futureBody.includes('740'),
      `Future base pot 90 must auto-update all calculated values in help body: ${futureBody}`);
  } finally {
    if (prevWin === undefined) delete globalThis.window;
    else globalThis.window = prevWin;
  }
});

console.log(`\n[Result] Passed ${passed}/${total} dynamic game config checks.`);
})();
