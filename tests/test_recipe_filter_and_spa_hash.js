/**
 * Recipe filter behavior and SPA hash parsing.
 * Hash parser is loaded from pokedex_nav.js. Filters call RecipesApp.queryRecipes.
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log('  [PASS] ' + name);
  } catch (err) {
    failed++;
    console.error('  [FAIL] ' + name + ': ' + err.message);
  }
}

function extractFunction(src, name) {
  const sig = 'function ' + name + '(';
  const start = src.indexOf(sig);
  if (start < 0) throw new Error('missing ' + name);
  const brace = src.indexOf('{', start);
  let depth = 0;
  for (let i = brace; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return new Function(src.slice(start, i + 1) + '\nreturn ' + name + ';')();
      }
    }
  }
  throw new Error('unclosed ' + name);
}

console.log('\n=== SPA hash routing ===');
const navSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_nav.js'), 'utf8');
const parseSpaHash = extractFunction(navSrc, 'parseSpaHash');

test('empty hash', () => {
  assert.deepStrictEqual(parseSpaHash(''), { main: '', sub: '' });
  assert.deepStrictEqual(parseSpaHash('#'), { main: '', sub: '' });
  assert.deepStrictEqual(parseSpaHash(null), { main: '', sub: '' });
});

test('main tab and query string', () => {
  assert.deepStrictEqual(parseSpaHash('#recipes?x=1'), { main: 'recipes', sub: '' });
  assert.deepStrictEqual(parseSpaHash('news'), { main: 'news', sub: '' });
});

test('slash subtab keeps underscores', () => {
  assert.deepStrictEqual(parseSpaHash('#wiki/skills_ladder'), { main: 'wiki', sub: 'skills_ladder' });
  assert.deepStrictEqual(parseSpaHash('#wiki/skills_ladder?tab=1'), { main: 'wiki', sub: 'skills_ladder' });
  assert.deepStrictEqual(parseSpaHash('#wiki/islands'), { main: 'wiki', sub: 'islands' });
});

test('underscore subtab when there is no slash', () => {
  assert.deepStrictEqual(parseSpaHash('#box_ocr'), { main: 'box', sub: 'ocr' });
});

test('pokedex alias is applied at both call sites', () => {
  assert.deepStrictEqual(parseSpaHash('#pokedex'), { main: 'pokedex', sub: '' });
  assert.ok(navSrc.includes("if (main === 'pokedex') main = 'pokemon'"));
  assert.ok(navSrc.includes("if (mainFromHash === 'pokedex') mainFromHash = 'pokemon'"));
});

console.log('\n=== Recipe filters ===');

const recipes = [
  { name_cn: '蘋果咖哩', name_en: 'Fancy Apple Curry', category: '咖哩', pot_size: 7, base_energy: 748, bonus_pct: 19, ingredients: [{ name: '特選蘋果', count: 7 }] },
  { name_cn: '番茄沙拉', name_en: 'Tomato Salad', category: '沙拉', pot_size: 15, base_energy: 2000, bonus_pct: 20, ingredients: [{ name: '好眠番茄', count: 10 }, { name: '特選蘋果', count: 5 }] },
  { name_cn: '尾巴甜點', name_en: 'Tail Dessert', category: '甜點', pot_size: 8, base_energy: 500, bonus_pct: 19, ingredients: [{ name: '美味尾巴', count: 8 }] },
  { name_cn: '空能量', name_en: 'Empty', category: '咖哩', pot_size: 1, base_energy: NaN, bonus_pct: 0, ingredients: [{ name: '甜甜蜜', count: 1 }] },
  null
];

function loadRecipesApp() {
  const store = {};
  const localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };
  const elements = {};
  function el(id) {
    if (!elements[id]) {
      elements[id] = {
        id,
        value: '',
        style: { setProperty() {} },
        classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
        setAttribute() {},
        getAttribute() { return null; },
        addEventListener() {},
        querySelector() { return null; },
        querySelectorAll() { return []; },
        appendChild() {},
        innerHTML: ''
      };
    }
    return elements[id];
  }
  const document = {
    readyState: 'complete',
    getElementById: el,
    querySelector: el,
    querySelectorAll() { return []; },
    createElement: el,
    body: { classList: { contains() { return false; } } },
    addEventListener() {}
  };
  const sandbox = {
    window: { innerWidth: 1200, localStorage, document },
    document,
    localStorage,
    fetch: () => Promise.reject(new Error('offline fixture')),
    setTimeout(fn) { if (typeof fn === 'function') fn(); return 0; },
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    console: { log() {}, error() {}, warn() {} }
  };
  sandbox.window.window = sandbox.window;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/modules/recipes.js'), 'utf8'), sandbox);
  return sandbox.window.RecipesApp;
}

const RecipesApp = loadRecipesApp();

function query(opts) {
  return RecipesApp.queryRecipes(Object.assign({
    recipes,
    category: 'ALL',
    minBonus: 0,
    minPot: 0,
    search: '',
    matchMode: 'any',
    sort: 'name-asc',
    cookableOnly: false,
    include: [],
    exclude: [],
    level: 1,
    island: 0,
    event: 1,
    pantry: {}
  }, opts));
}

test('queryRecipes is available', () => {
  assert.strictEqual(typeof RecipesApp.queryRecipes, 'function');
});

test('category, search, pot and bonus filters', () => {
  assert.deepStrictEqual(query({ category: '咖哩', sort: 'name-asc' }).filter(Boolean).sort(), ['蘋果咖哩', '空能量'].sort());
  assert.deepStrictEqual(query({ search: 'tomato' }), ['番茄沙拉']);
  assert.deepStrictEqual(query({ minPot: 10 }), ['番茄沙拉']);
  assert.deepStrictEqual(query({ minBonus: 20 }), ['番茄沙拉']);
});

test('include any, include all, and exclude', () => {
  assert.deepStrictEqual(query({ include: ['特選蘋果'], matchMode: 'any' }).sort(), ['蘋果咖哩', '番茄沙拉'].sort());
  assert.deepStrictEqual(query({ include: ['特選蘋果', '好眠番茄'], matchMode: 'all' }), ['番茄沙拉']);
  assert.deepStrictEqual(query({ exclude: ['特選蘋果'] }).sort(), ['尾巴甜點', '空能量'].sort());
});

test('null recipes are dropped and energy sort uses calcEnergy', () => {
  const names = query({ sort: 'energy-desc' });
  assert.ok(!names.includes(null));
  assert.deepStrictEqual(names.filter(Boolean), ['番茄沙拉', '蘋果咖哩', '尾巴甜點', '空能量']);
  assert.strictEqual(RecipesApp.calcEnergy(748, 1, 0, 1, 0), 748);
  assert.strictEqual(RecipesApp.calcEnergy(NaN, 1, 0, 1, 0), 0);
});

test('cookable filter uses pantry quantities', () => {
  assert.deepStrictEqual(query({
    cookableOnly: true,
    pantry: { '特選蘋果': 7 },
    sort: 'name-asc'
  }), ['蘋果咖哩']);
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
