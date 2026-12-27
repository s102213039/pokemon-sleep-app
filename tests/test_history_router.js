/**
 * tests/test_history_router.js — Mobile Back-Button & SPA History Stack Router Suite
 * ===================================================================================
 * Verifies:
 *   1. Route parsing & canonical normalization (hash + slash + underscore aliases)
 *   2. SPA tab/subtab history stack powered by `history` v5 (`createMemoryHistory`)
 *   3. Priority 1: Overlay dismissal (popovers > modals/lightboxes/sheets > mobile drawers)
 *   4. Priority 2: In-app route back-stack traversal & deep-link return to root
 *   5. Priority 3: Root double-back-to-exit timing window, re-arming, and trilingual toasts
 *   6. Offline esbuild bundle (`js/core/historyRouter.min.js`) & HTML entry wiring
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const HistoryRouterModule = require('../js/core/historyRouter.js');
const { createHistoryRouter, createMemoryHistory } = HistoryRouterModule;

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

function makeMockClassList(initial) {
  const set = new Set(initial || []);
  return {
    add: (...cls) => cls.forEach(c => set.add(c)),
    remove: (...cls) => cls.forEach(c => set.delete(c)),
    contains: (c) => set.has(c),
    toggle: (c, force) => {
      if (force === undefined) {
        if (set.has(c)) { set.delete(c); return false; }
        set.add(c); return true;
      }
      if (force) set.add(c); else set.delete(c);
      return !!force;
    }
  };
}

function makeMockEl(id, opts) {
  const o = opts || {};
  const el = {
    id,
    style: Object.assign({ display: o.display || 'none' }, o.style || {}),
    classList: makeMockClassList(o.classes || []),
    attrs: {},
    textContent: '',
    clicked: 0,
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k] || null; },
    click() {
      this.clicked++;
      if (typeof o.onClick === 'function') o.onClick(this);
    },
    querySelector(sel) {
      return typeof o.querySelector === 'function' ? o.querySelector(sel) : null;
    }
  };
  return el;
}

function createMockEnv(opts) {
  const o = opts || {};
  const elements = {};
  const docListeners = {};
  const timers = new Map();
  let nextTimerId = 1;
  let now = 10000;

  if (o.elements) {
    Object.keys(o.elements).forEach(k => { elements[k] = o.elements[k]; });
  }

  const body = makeMockEl('body', { classes: o.mobile ? ['mobile-h5-app'] : [] });
  body.appendChild = (child) => {
    if (child && child.id) elements[child.id] = child;
    return child;
  };

  const doc = {
    body,
    documentElement: { lang: o.lang || 'zh-TW' },
    getElementById(id) { return elements[id] || null; },
    querySelector(sel) {
      if (typeof o.querySelector === 'function') return o.querySelector(sel);
      return null;
    },
    createElement(tag) { return makeMockEl('', { style: { display: '' } }); },
    addEventListener(evt, fn) {
      if (!docListeners[evt]) docListeners[evt] = [];
      docListeners[evt].push(fn);
    },
    removeEventListener(evt, fn) {
      if (!docListeners[evt]) return;
      docListeners[evt] = docListeners[evt].filter(f => f !== fn);
    },
    dispatch(evt) {
      (docListeners[evt] || []).slice().forEach(fn => fn({ type: evt }));
    }
  };

  const lang = o.lang || 'zh-TW';
  const i18nMap = {
    'zh-TW': { 'common.back_exit_toast': '再按一次返回鍵退出' },
    'zh-CN': { 'common.back_exit_toast': '再按一次返回键退出' },
    'en-US': { 'common.back_exit_toast': 'Press back again to exit' }
  };

  const win = {
    innerWidth: o.innerWidth != null ? o.innerWidth : (o.mobile ? 390 : 1440),
    document: doc,
    I18N: {
      getLang: () => lang,
      t: (key) => (i18nMap[lang] && i18nMap[lang][key]) || key
    },
    PopoverCoordinator: o.popoverCoordinator || {
      hasAnyOpen: () => false,
      dismissAll: () => {}
    },
    PokemonApp: o.pokemonApp || {},
    PokemonBoxApp: o.boxApp || {},
    WikiDB: o.wikiDB || {},
    CloudSync: o.cloudSync || {},
    AppraisalLab: o.appraisalLab || {}
  };

  function mockSetTimeout(fn, delay) {
    const id = nextTimerId++;
    timers.set(id, { fn, runAt: now + (delay || 0) });
    return id;
  }

  function mockClearTimeout(id) {
    timers.delete(id);
  }

  function advanceTime(ms) {
    now += ms;
    for (const [id, t] of Array.from(timers.entries())) {
      if (t.runAt <= now) {
        timers.delete(id);
        t.fn();
      }
    }
  }

  return { win, doc, elements, setTimeout: mockSetTimeout, clearTimeout: mockClearTimeout, advanceTime, now: () => now };
}

console.log('\n=== 1. Route Parsing & Normalization ===');

test('parseRoute handles root, aliases, slash and underscore subtabs', () => {
  assert.deepStrictEqual(HistoryRouterModule.parseRoute(''), { tab: 'pokemon', sub: '', route: '/pokemon' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#pokedex'), { tab: 'pokemon', sub: '', route: '/pokemon' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#/recipes?x=1'), { tab: 'recipes', sub: '', route: '/recipes' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#wiki/skills_ladder'), { tab: 'wiki', sub: 'skills_ladder', route: '/wiki/skills_ladder' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#wiki/skills'), { tab: 'wiki', sub: 'skills', route: '/wiki' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#box_lab'), { tab: 'box', sub: 'lab', route: '/box/lab' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#/box/list'), { tab: 'box', sub: 'list', route: '/box' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#news'), { tab: 'news', sub: '', route: '/news' });
  assert.deepStrictEqual(HistoryRouterModule.parseRoute('#invalid_tab'), { tab: 'pokemon', sub: '', route: '/pokemon' });
});

console.log('\n=== 2. SPA Tab & Subtab History Stack ===');

test('navigating tabs and subtabs builds LIFO stack and Back restores each step', () => {
  const env = createMockEnv({ mobile: true });
  const memHistory = createMemoryHistory({ initialEntries: ['/pokemon'] });
  const visited = [];
  const toasts = [];
  const router = createHistoryRouter({
    window: env.win,
    document: env.doc,
    now: env.now,
    setTimeout: env.setTimeout,
    clearTimeout: env.clearTimeout
  });

  router.init({
    history: memHistory,
    initialRoute: '#pokemon',
    onNavigate: (parsed) => visited.push(parsed.route),
    showToast: (msg) => toasts.push(msg)
  });

  router.navigate('#recipes');
  router.navigate('#recipes'); // duplicate consecutive route must be ignored
  router.navigate('#wiki');
  router.navigate('#wiki/islands');
  router.navigate('#box');
  router.navigate('#box/lab');
  router.navigate('#news');

  assert.strictEqual(router.getCurrentRoute(), '/news');

  // Step back through entire stack
  router.back(); assert.strictEqual(router.getCurrentRoute(), '/box/lab');
  router.back(); assert.strictEqual(router.getCurrentRoute(), '/box');
  router.back(); assert.strictEqual(router.getCurrentRoute(), '/wiki/islands');
  router.back(); assert.strictEqual(router.getCurrentRoute(), '/wiki');
  router.back(); assert.strictEqual(router.getCurrentRoute(), '/recipes');
  router.back(); assert.strictEqual(router.getCurrentRoute(), '/pokemon');

  assert.deepStrictEqual(visited, ['/box/lab', '/box', '/wiki/islands', '/wiki', '/recipes', '/pokemon']);
  assert.strictEqual(toasts.length, 0, 'No exit toast while traversing in-app history');

  // One more Back at root triggers exit toast
  router.back();
  assert.strictEqual(toasts.length, 1);
  assert.strictEqual(toasts[0], '再按一次返回鍵退出');
  assert.strictEqual(router.getState().isAtExitGuard, true);

  router.destroy();
});

test('deep-link boot on non-root tab returns to /pokemon before exit guard', () => {
  const env = createMockEnv({ mobile: true });
  const memHistory = createMemoryHistory({ initialEntries: ['/wiki/islands'] });
  const visited = [];
  const toasts = [];
  const router = createHistoryRouter({
    window: env.win,
    document: env.doc,
    now: env.now,
    setTimeout: env.setTimeout,
    clearTimeout: env.clearTimeout
  });

  router.init({
    history: memHistory,
    initialRoute: '#wiki/islands',
    onNavigate: (parsed) => visited.push(parsed.route),
    showToast: (msg) => toasts.push(msg)
  });

  assert.strictEqual(router.getCurrentRoute(), '/wiki/islands');

  router.back();
  assert.strictEqual(router.getCurrentRoute(), '/pokemon');
  assert.deepStrictEqual(visited, ['/pokemon']);
  assert.strictEqual(toasts.length, 0);

  router.back();
  assert.strictEqual(toasts.length, 1);
  assert.strictEqual(router.getState().isAtExitGuard, true);

  router.destroy();
});

console.log('\n=== 3. Overlay Dismissal Priority (Popovers > Modals > Drawers > Routes) ===');

test('Back dismisses popover, then modal, then drawer, before navigating back', () => {
  let popoverOpen = true;
  const pokedexModal = makeMockEl('pokedex-detail-modal', { display: 'flex' });
  const recipeSidebar = makeMockEl('recipe-filter-sidebar', { display: 'flex', classes: [] });
  const recipeBackdrop = makeMockEl('recipe-sidebar-backdrop', { classes: ['active'] });
  const recipeCloseBtn = makeMockEl('recipe-sidebar-close-btn', {
    onClick: () => {
      recipeSidebar.classList.add('collapsed');
      recipeBackdrop.classList.remove('active');
    }
  });

  const env = createMockEnv({
    mobile: true,
    elements: {
      'pokedex-detail-modal': pokedexModal,
      'recipe-filter-sidebar': recipeSidebar,
      'recipe-sidebar-backdrop': recipeBackdrop,
      'recipe-sidebar-close-btn': recipeCloseBtn
    },
    popoverCoordinator: {
      hasAnyOpen: () => popoverOpen,
      dismissAll: () => { popoverOpen = false; }
    },
    pokemonApp: {
      closePokemonDetailModal: () => { pokedexModal.style.display = 'none'; }
    }
  });

  const memHistory = createMemoryHistory({ initialEntries: ['/pokemon'] });
  const visited = [];
  const router = createHistoryRouter({
    window: env.win,
    document: env.doc,
    now: env.now,
    setTimeout: env.setTimeout,
    clearTimeout: env.clearTimeout
  });

  router.init({
    history: memHistory,
    initialRoute: '#pokemon',
    onNavigate: (parsed) => visited.push(parsed.route)
  });

  router.navigate('#recipes');
  assert.strictEqual(router.getCurrentRoute(), '/recipes');

  // Back 1: closes popover ONLY
  router.back();
  assert.strictEqual(popoverOpen, false);
  assert.strictEqual(pokedexModal.style.display, 'flex');
  assert.strictEqual(recipeSidebar.classList.contains('collapsed'), false);
  assert.strictEqual(router.getCurrentRoute(), '/recipes');

  // Back 2: closes pokedex detail modal ONLY
  router.back();
  assert.strictEqual(pokedexModal.style.display, 'none');
  assert.strictEqual(recipeSidebar.classList.contains('collapsed'), false);
  assert.strictEqual(router.getCurrentRoute(), '/recipes');

  // Back 3: closes mobile recipe filter drawer ONLY
  router.back();
  assert.strictEqual(recipeSidebar.classList.contains('collapsed'), true);
  assert.strictEqual(recipeBackdrop.classList.contains('active'), false);
  assert.strictEqual(router.getCurrentRoute(), '/recipes');
  assert.strictEqual(visited.length, 0);

  // Back 4: no overlays left -> navigates back to /pokemon
  router.back();
  assert.strictEqual(router.getCurrentRoute(), '/pokemon');
  assert.deepStrictEqual(visited, ['/pokemon']);

  router.destroy();
});

test('Desktop docked sidebar is NOT treated as an overlay drawer', () => {
  const dexSidebar = makeMockEl('pokemon-filter-sidebar', { display: 'flex', classes: [] });
  const dexBackdrop = makeMockEl('sidebar-backdrop', { classes: [] });
  const env = createMockEnv({
    mobile: false,
    innerWidth: 1440,
    elements: {
      'pokemon-filter-sidebar': dexSidebar,
      'sidebar-backdrop': dexBackdrop
    }
  });

  const router = createHistoryRouter({ window: env.win, document: env.doc });
  assert.strictEqual(router.hasOpenOverlay(), false);
  assert.strictEqual(router.dismissTopmostOverlay(), false);
});

test('All key modals (lightbox, settings, cloud-auth, box-edit, wiki-item, pot-filler) dismiss cleanly', () => {
  const ids = [
    'box-guide-lightbox-modal',
    'settings-modal',
    'cloud-auth-modal',
    'box-edit-modal',
    'wiki-item-detail-modal',
    'recipe-pot-filler-modal'
  ];
  const elements = {};
  ids.forEach(id => {
    elements[id] = makeMockEl(id, { display: 'flex', classes: ['active'] });
  });
  const env = createMockEnv({ mobile: true, elements });
  const router = createHistoryRouter({ window: env.win, document: env.doc });

  for (let i = 0; i < ids.length; i++) {
    assert.strictEqual(router.hasOpenOverlay(), true, `Overlay ${i} should be detected`);
    assert.strictEqual(router.dismissTopmostOverlay(), true, `Overlay ${i} should dismiss`);
  }
  assert.strictEqual(router.hasOpenOverlay(), false, 'All modals should now be closed');
});

console.log('\n=== 4. Double-Back-to-Exit Timing & Localized Toasts ===');

test('Exit guard re-arms after 2s timeout and localized toast matches zh-TW / zh-CN / en-US', () => {
  const cases = [
    { lang: 'zh-TW', expected: '再按一次返回鍵退出' },
    { lang: 'zh-CN', expected: '再按一次返回键退出' },
    { lang: 'en-US', expected: 'Press back again to exit' }
  ];

  for (const tc of cases) {
    const env = createMockEnv({ mobile: true, lang: tc.lang });
    const memHistory = createMemoryHistory({ initialEntries: ['/pokemon'] });
    const toasts = [];
    const router = createHistoryRouter({
      window: env.win,
      document: env.doc,
      now: env.now,
      setTimeout: env.setTimeout,
      clearTimeout: env.clearTimeout
    });

    router.init({
      history: memHistory,
      initialRoute: '#pokemon',
      doubleBackWindowMs: 2000,
      showToast: (msg) => toasts.push(msg)
    });

    // First back -> enters exit-guard and shows toast
    router.back();
    assert.strictEqual(router.getState().isAtExitGuard, true);
    assert.strictEqual(toasts[0], tc.expected);
    assert.strictEqual(memHistory.index, 0, 'At index 0 so immediate second Back exits app');

    // Wait 2000ms without second press -> exit guard re-arms
    env.advanceTime(2000);
    assert.strictEqual(router.getState().isAtExitGuard, false);
    assert.strictEqual(memHistory.index, 1, 'Re-armed back to index 1');

    // Pressing Back again after timeout shows toast again instead of exiting
    router.back();
    assert.strictEqual(toasts.length, 2);
    assert.strictEqual(router.getState().isAtExitGuard, true);

    // User interaction while on exit-guard immediately re-arms
    env.doc.dispatch('pointerdown');
    assert.strictEqual(router.getState().isAtExitGuard, false);
    assert.strictEqual(memHistory.index, 1);

    router.destroy();
  }
});

console.log('\n=== 5. Production Offline Bundle & HTML/i18n Wiring ===');

test('historyRouter.min.js is bundled offline via esbuild and wired into HTML + i18n', () => {
  const minPath = path.join(ROOT, 'js/core/historyRouter.min.js');
  assert.ok(fs.existsSync(minPath), 'js/core/historyRouter.min.js must exist');
  const minSrc = fs.readFileSync(minPath, 'utf8');
  assert.ok(minSrc.length > 1000, 'Bundled historyRouter.min.js should include history v5');
  assert.ok(!minSrc.includes('cdn.jsdelivr.net'), 'Must have zero CDN dependency');

  // Execute minified browser bundle in VM sandbox
  const sandbox = {
    window: { location: { hash: '#pokemon', href: 'https://example.com/#pokemon' }, addEventListener() {}, removeEventListener() {}, history: { state: null, replaceState() {}, pushState() {}, go() {} } },
    document: { querySelector() { return null; }, addEventListener() {}, removeEventListener() {} },
    setTimeout,
    clearTimeout,
    console
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.document = sandbox.document;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(minSrc, sandbox);
  assert.strictEqual(typeof sandbox.window.HistoryRouter, 'object');
  assert.strictEqual(typeof sandbox.window.HistoryRouter.init, 'function');
  assert.strictEqual(typeof sandbox.window.HistoryRouter.navigate, 'function');

  const desktopHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const mobileHtml = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  assert.ok(desktopHtml.includes('js/core/historyRouter.min.js?v='), 'index.html must load historyRouter.min.js');
  assert.ok(mobileHtml.includes('../js/core/historyRouter.min.js?v='), 'app/index.html must load historyRouter.min.js');

  const tw = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_dict_zh_tw.js'), 'utf8');
  const cn = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_dict_zh_cn.js'), 'utf8');
  const en = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_dict_en_us.js'), 'utf8');
  assert.ok(tw.includes("'common.back_exit_toast': '再按一次返回鍵退出'"));
  assert.ok(cn.includes("'common.back_exit_toast': '再按一次返回键退出'"));
  assert.ok(en.includes("'common.back_exit_toast': 'Press back again to exit'"));
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
