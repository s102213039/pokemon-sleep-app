'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error('  [FAIL]', msg);
  }
}

function assertEq(actual, expected, msg) {
  if (actual === expected) {
    passed++;
  } else {
    failed++;
    console.error(`  [FAIL] ${msg} (expected=${JSON.stringify(expected)}, actual=${JSON.stringify(actual)})`);
  }
}

console.log('=== Regression Suite: Floating Ball Drag/Snap & Mythical Ingredients ===');

// 1. GAME_CONFIG Mythical Eureka Seed Ingredient Pools
console.log('\n[1] GAME_CONFIG Mythical Variable Ingredient Pools');
{
  const gc = require(path.join(ROOT, 'js', 'core', 'gameConfig.js'));
  assert(gc.isMythicalVariableIngredientPokemon({ id: '151', name_cn: '夢幻' }), 'Mew #151 detected as Mythical variable-ingredient Pokemon');
  assert(gc.isMythicalVariableIngredientPokemon({ id: '491', name_cn: '達克萊伊' }), 'Darkrai #491 detected as Mythical variable-ingredient Pokemon');
  assert(!gc.isMythicalVariableIngredientPokemon({ id: '150', name_cn: '超夢' }), 'Mewtwo #150 is NOT a variable-ingredient Mythical');
  assert(!gc.isMythicalVariableIngredientPokemon({ id: '1', name_cn: '妙蛙種子' }), 'Bulbasaur #1 is NOT Mythical');

  const mewPool = gc.getMythicalIngredientPool('151');
  const darkraiPool = gc.getMythicalIngredientPool('491');
  assertEq(mewPool.ingredients.length, 8, 'Mew pool has 8 official ingredients');
  assertEq(darkraiPool.ingredients.length, 8, 'Darkrai pool has 8 official ingredients');

  // Official Serebii drop quantities
  assertEq(gc.getMythicalIngredientCount('151', 0, '粗枝大蔥'), 2, 'Mew Slot 1 Large Leek = 2');
  assertEq(gc.getMythicalIngredientCount('151', 1, '粗枝大蔥'), 3, 'Mew Slot 2 Large Leek = 3');
  assertEq(gc.getMythicalIngredientCount('151', 2, '粗枝大蔥'), 4, 'Mew Slot 3 Large Leek = 4');
  assertEq(gc.getMythicalIngredientCount('151', 0, '美味尾巴'), null, 'Mew Slowpoke Tail disallowed in Slot 1');
  assertEq(gc.getMythicalIngredientCount('151', 1, '美味尾巴'), null, 'Mew Slowpoke Tail disallowed in Slot 2');
  assertEq(gc.getMythicalIngredientCount('151', 2, '美味尾巴'), 2, 'Mew Slowpoke Tail allowed in Slot 3 = 2');

  assertEq(gc.getMythicalIngredientCount('491', 0, '特選蘋果'), 2, 'Darkrai Slot 1 Fancy Apple = 2');
  assertEq(gc.getMythicalIngredientCount('491', 1, '特選蘋果'), 5, 'Darkrai Slot 2 Fancy Apple = 5');
  assertEq(gc.getMythicalIngredientCount('491', 2, '特選蘋果'), 7, 'Darkrai Slot 3 Fancy Apple = 7');
  assertEq(gc.getMythicalIngredientCount('491', 0, '醒腦咖啡豆'), 2, 'Darkrai Slot 1 Rousing Coffee = 2');
  assertEq(gc.getMythicalIngredientCount('491', 2, '醒腦咖啡豆'), 4, 'Darkrai Slot 3 Rousing Coffee = 4');
}

// 2. Static & Dynamic Ingredient Ladder hides Mew & Darkrai by default
console.log('\n[2] Ingredient Ladder Mythical Exclusion');
{
  const ladderJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'ladder_lv60.json'), 'utf8'));
  const foundMew = ladderJson.some(t => t.pokemon.some(p => p.name === '夢幻' || p.name_en === 'Mew'));
  const foundDarkrai = ladderJson.some(t => t.pokemon.some(p => p.name === '達克萊伊' || p.name_en === 'Darkrai'));
  assert(!foundMew, 'data/ladder_lv60.json excludes Mew by default');
  assert(!foundDarkrai, 'data/ladder_lv60.json excludes Darkrai by default');
}

// 3. Floating Ball Zero-Jump Drag & Snap Physics + All FAB Bindings
console.log('\n[3] Floating Ball Zero-Jump Drag & Snap Physics');
{
  const sortSrc = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'pokedex', 'pokedex_sort.js'), 'utf8');
  const recipesRenderSrc = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'recipes', 'recipes_render.js'), 'utf8');
  const wikiRatingsSrc = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'wiki', 'wiki_render_ratings.js'), 'utf8');
  const mealsCss = fs.readFileSync(path.join(ROOT, 'css', 'views', 'wiki', 'wiki_ladder_meals.css'), 'utf8');

  assert(recipesRenderSrc.includes('makeFloatingDraggable(bookmarkHandle'), 'Recipes sidebar FAB binds makeFloatingDraggable on H5');
  assert(wikiRatingsSrc.includes("document.getElementById('ladder-recipe-highlight-fab')") && wikiRatingsSrc.includes('makeFloatingDraggable(recipeHighlightFab'), 'Ingredient Ladder recipe highlight FAB binds makeFloatingDraggable on Desktop & H5');
  assert(!mealsCss.includes('right: 16px !important;'), 'Mobile ladder recipe highlight FAB does not lock right with !important');

  // Behavioral simulation of makeFloatingDraggable zero-jump sequence
  const events = { el: {}, win: {} };
  const styleLog = [];
  const styleMap = {};
  let layoutFlushes = 0;

  const mockEl = {
    style: {
      setProperty(k, v, p) {
        styleMap[k] = v;
        styleLog.push({ op: 'set', k, v, p });
      },
      removeProperty(k) {
        delete styleMap[k];
        styleLog.push({ op: 'del', k });
      }
    },
    classList: {
      _set: new Set(),
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      contains(c) { return this._set.has(c); }
    },
    offsetWidth: 50,
    offsetHeight: 50,
    isConnected: true,
    onclick: () => {},
    removeAttribute(a) { if (a === 'onclick') this.onclick = null; },
    getBoundingClientRect() { return { left: 320, top: 500, width: 50, height: 50 }; },
    addEventListener(type, fn) { (events.el[type] = events.el[type] || []).push(fn); }
  };
  Object.defineProperty(mockEl, 'offsetWidth', {
    get() { layoutFlushes++; styleLog.push({ op: 'reflow' }); return 50; }
  });

  const sandbox = {
    window: {
      innerWidth: 390,
      innerHeight: 800,
      addEventListener(type, fn) { (events.win[type] = events.win[type] || []).push(fn); },
      removeEventListener(type, fn) {
        if (events.win[type]) events.win[type] = events.win[type].filter(f => f !== fn);
      }
    },
    document: { body: { classList: { contains: (c) => c === 'mobile-h5-app' } } },
    setTimeout: (fn) => 1,
    clearTimeout: () => {},
    Date
  };
  vm.createContext(sandbox);
  const fnStart = sortSrc.indexOf('function makeFloatingDraggable');
  const fnEnd = sortSrc.indexOf('function ingQtyBadges');
  vm.runInContext(sortSrc.slice(fnStart, fnEnd), sandbox);

  let clicked = 0;
  sandbox.window.makeFloatingDraggable(mockEl, () => { clicked++; });
  assertEq(mockEl.onclick, null, 'makeFloatingDraggable clears legacy inline onclick');

  // Drag left past midpoint (from x=320 to x=100, y=500 to y=300)
  events.el.pointerdown[0]({ button: 0, pointerId: 1, clientX: 345, clientY: 525 });
  events.win.pointermove[0]({ clientX: 125, clientY: 325, cancelable: true, preventDefault() {} });
  assert(mockEl.classList.contains('fab-dragging'), 'fab-dragging class active during drag');

  styleLog.length = 0;
  events.win.pointerup[0]({});

  const commitLeftIdx = styleLog.findIndex(x => x.op === 'set' && x.k === 'left' && x.v === '100px');
  const commitTransformIdx = styleLog.findIndex(x => x.op === 'set' && x.k === 'transform' && x.v === 'none');
  const reflowIdx = styleLog.findIndex((x, i) => i > commitTransformIdx && x.op === 'reflow');
  const snapTransitionIdx = styleLog.findIndex((x, i) => i > reflowIdx && x.op === 'set' && x.k === 'transition' && x.v.startsWith('left '));
  const snapLeftIdx = styleLog.findIndex((x, i) => i > snapTransitionIdx && x.op === 'set' && x.k === 'left' && x.v === '14px');

  assert(commitLeftIdx >= 0 && commitTransformIdx >= 0, 'pointerup commits exact release left and clears transform before snap');
  assert(reflowIdx > commitTransformIdx, 'pointerup forces layout flush between release commit and snap transition');
  assert(snapTransitionIdx > reflowIdx && !styleLog[snapTransitionIdx].v.includes('top') && !styleLog[snapTransitionIdx].v.includes('transform'), 'snap transition animates ONLY left (no top/transform jump)');
  assert(snapLeftIdx > snapTransitionIdx, 'snap sets final edge left (14px) after transition enabled');
  assert(!mockEl.classList.contains('fab-dragging'), 'fab-dragging class removed on pointerup');

  // Synthetic click immediately after drag must be suppressed
  let prevented = false;
  events.el.click[0]({ preventDefault() { prevented = true; }, stopImmediatePropagation() {} });
  assert(prevented && clicked === 0, 'synthetic click right after drag is suppressed in capture phase');
}

// 4. Module line limits check
console.log('\n[4] Modular Line-Count Guardrails');
{
  const jsFiles = [
    'js/core/gameConfig.js',
    'js/modules/pokedex/pokedex_sort.js',
    'js/modules/box/box_mythical_ing.js',
    'js/modules/box/box_modal_form.js'
  ];
  jsFiles.forEach(rel => {
    const lines = fs.readFileSync(path.join(ROOT, rel), 'utf8').split('\n').length;
    assert(lines < 1000, `${rel} stays under 1000 lines (${lines})`);
  });
  const cssFiles = [
    'css/views/box/box_subskills.css',
    'css/mobile/box_sheet_controls.css',
    'css/mobile/h5_fab_drawer.css',
    'css/views/wiki/wiki_ladder_meals.css'
  ];
  cssFiles.forEach(rel => {
    const lines = fs.readFileSync(path.join(ROOT, rel), 'utf8').split('\n').length;
    assert(lines <= 800, `${rel} stays <= 800 lines (${lines})`);
  });
}

console.log(`\nResult: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
