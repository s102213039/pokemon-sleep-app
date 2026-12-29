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

test('init() does NOT push before user gesture; first gesture arms slot 1; non-Pokedex tabs push slot 2 and Back returns to /pokemon', () => {
  const env = createMockEnv({ mobile: true });
  // index 0 = outside (phone home screen), index 1 = our app boot entry
  const memHistory = createMemoryHistory({ initialEntries: ['/outside', '/pokemon'], initialIndex: 1 });
  const visited = [];
  const toasts = [];
  let exited = 0;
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
    showToast: (msg) => toasts.push(msg),
    onExit: () => { exited++; }
  });

  // No pushState at init (prevents Chromium History Manipulation Intervention!)
  assert.strictEqual(memHistory.index, 1, 'init() must only replace slot 0, never push');
  assert.strictEqual(router.getState().slot, 0);

  // First real user gesture arms slot 1 (home-guard)
  env.doc.dispatch('pointerdown');
  assert.strictEqual(memHistory.index, 2, 'First user gesture pushes home-guard at slot 1');
  assert.strictEqual(router.getState().slot, 1);

  // Switching across non-Pokedex tabs pushes slot 2 once, then replaces in place
  router.navigate('#recipes');
  assert.strictEqual(memHistory.index, 3, 'First non-Pokedex tab pushes slot 2');
  assert.strictEqual(router.getState().slot, 2);

  router.navigate('#wiki');
  router.navigate('#wiki/islands');
  router.navigate('#box');
  router.navigate('#box/lab');
  router.navigate('#news');

  assert.strictEqual(router.getCurrentRoute(), '/news');
  assert.strictEqual(memHistory.index, 3, 'Switching between non-Pokedex tabs stays at slot 2');
  assert.strictEqual(router.getState().slot, 2);

  // Back from /news pops slot 2 -> slot 1 (/pokemon) with NO pushState and NO toast
  router.back();
  assert.strictEqual(router.getCurrentRoute(), '/pokemon');
  assert.strictEqual(memHistory.index, 2, 'Back from non-Pokedex tab lands naturally on home-guard (slot 1)');
  assert.strictEqual(router.getState().slot, 1);
  assert.deepStrictEqual(visited, ['/pokemon']);
  assert.strictEqual(toasts.length, 0, 'No exit toast when returning from non-Pokedex tab');
  assert.strictEqual(exited, 0);

  // Navigate to #wiki/islands -> tap Pokedex dock tab directly -> cleanly pops slot 2 -> slot 1
  router.navigate('#wiki/islands');
  assert.strictEqual(memHistory.index, 3);
  router.navigate('#pokemon');
  assert.strictEqual(router.getCurrentRoute(), '/pokemon');
  assert.strictEqual(memHistory.index, 2);
  assert.strictEqual(router.getState().slot, 1);

  // One Back at /pokemon pops slot 1 -> slot 0 and shows exit toast
  router.back();
  assert.strictEqual(memHistory.index, 1, '1st Back on Pokedex lands on exit-sentinel (slot 0)');
  assert.strictEqual(router.getState().slot, 0);
  assert.strictEqual(toasts.length, 1);
  assert.strictEqual(toasts[0], '再按一次返回鍵退出');
  assert.strictEqual(router.getState().isAtExitGuard, true);
  assert.strictEqual(exited, 0);

  router.destroy();
});

test('deep-link boot on non-root tab returns to /pokemon before exit guard', () => {
  const env = createMockEnv({ mobile: true });
  const memHistory = createMemoryHistory({ initialEntries: ['/outside', '/wiki/islands'], initialIndex: 1 });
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
  env.doc.dispatch('pointerdown');
  assert.strictEqual(router.getState().slot, 1);

  router.back();
  assert.strictEqual(router.getCurrentRoute(), '/pokemon');
  assert.deepStrictEqual(visited, ['/pokemon']);
  assert.strictEqual(toasts.length, 0);
  assert.strictEqual(router.getState().slot, 1);

  router.back();
  assert.strictEqual(toasts.length, 1);
  assert.strictEqual(router.getState().isAtExitGuard, true);
  assert.strictEqual(router.getState().slot, 0);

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

test('Slow Back presses NEVER accumulate to exit; only rapid double-back (<=2s) exits', () => {
  const cases = [
    { lang: 'zh-TW', expected: '再按一次返回鍵退出' },
    { lang: 'zh-CN', expected: '再按一次返回键退出' },
    { lang: 'en-US', expected: 'Press back again to exit' }
  ];

  for (const tc of cases) {
    const env = createMockEnv({ mobile: true, lang: tc.lang });
    const memHistory = createMemoryHistory({ initialEntries: ['/outside', '/pokemon'], initialIndex: 1 });
    const toasts = [];
    let exited = 0;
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
      showToast: (msg) => toasts.push(msg),
      onExit: () => { exited++; }
    });

    // User interacts to arm slot 1 (home-guard)
    env.doc.dispatch('pointerdown');
    assert.strictEqual(memHistory.index, 2);
    assert.strictEqual(router.getState().slot, 1);

    // Press 1 at t=0 -> pops to slot 0 (exit-sentinel), shows toast, stays at slot 0 during 2s window
    router.back();
    assert.strictEqual(router.getState().isAtExitGuard, true);
    assert.strictEqual(toasts.length, 1);
    assert.strictEqual(toasts[0], tc.expected);
    assert.strictEqual(memHistory.index, 1, 'Stays at exit-sentinel (slot 0) during 2s window for native rapid exit');
    assert.strictEqual(router.getState().slot, 0);
    assert.strictEqual(exited, 0);

    // Wait 2500ms (slow!) -> timer re-arms slot 1 -> Press 2 MUST NOT exit, must show toast again
    env.advanceTime(2500);
    assert.strictEqual(router.getState().isAtExitGuard, false);
    assert.strictEqual(router.getState().slot, 1, 'Timer re-armed home-guard at slot 1');
    assert.strictEqual(memHistory.index, 2);
    router.back();
    assert.strictEqual(toasts.length, 2, 'Slow second press shows toast again');
    assert.strictEqual(exited, 0, 'Slow second press MUST NOT exit');
    assert.strictEqual(router.getState().slot, 0);

    // Wait another 3000ms (slow again!) -> Press 3 MUST STILL NOT exit
    env.advanceTime(3000);
    router.back();
    assert.strictEqual(toasts.length, 3, 'Third slow press still shows toast');
    assert.strictEqual(exited, 0, 'Cumulative slow presses MUST NOT exit');

    // User interaction during 2s window cancels countdown & re-arms slot 1 -> immediate Back shows toast instead of exiting
    env.doc.dispatch('pointerdown');
    assert.strictEqual(router.getState().isAtExitGuard, false);
    assert.strictEqual(router.getState().slot, 1);
    router.back();
    assert.strictEqual(toasts.length, 4);
    assert.strictEqual(exited, 0);
    assert.strictEqual(router.getState().slot, 0);

    // Rapid second Back within 600ms (<= 2000ms) -> natively pops past exit-sentinel to /outside!
    env.advanceTime(600);
    router.back();
    assert.strictEqual(memHistory.index, 0, 'Rapid double-back natively pops past exit-sentinel');
    assert.strictEqual(exited, 1, 'Rapid double-back within 2s must exit');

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
  const bootCoreSrc = fs.existsSync(path.join(ROOT, 'js/core/boot-core.min.js'))
    ? fs.readFileSync(path.join(ROOT, 'js/core/boot-core.min.js'), 'utf8')
    : '';
  assert.ok(
    desktopHtml.includes('js/core/historyRouter.min.js?v=') ||
      (desktopHtml.includes('js/core/boot-core.min.js?v=') && bootCoreSrc.includes('HistoryRouter')),
    'index.html must load historyRouter (directly or via boot-core.min.js)'
  );
  assert.ok(
    mobileHtml.includes('../js/core/historyRouter.min.js?v=') ||
      (mobileHtml.includes('../js/core/boot-core.min.js?v=') && bootCoreSrc.includes('HistoryRouter')),
    'app/index.html must load historyRouter (directly or via boot-core.min.js)'
  );

  const tw = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_dict_zh_tw.js'), 'utf8');
  const cn = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_dict_zh_cn.js'), 'utf8');
  const en = fs.readFileSync(path.join(ROOT, 'js/core/i18n/i18n_dict_en_us.js'), 'utf8');
  assert.ok(tw.includes("'common.back_exit_toast': '再按一次返回鍵退出'"));
  assert.ok(cn.includes("'common.back_exit_toast': '再按一次返回键退出'"));
  assert.ok(en.includes("'common.back_exit_toast': 'Press back again to exit'"));
});

test('all modular JS hash parsers strip optional leading slash (#/route) so backdrop dismiss never hides FABs', () => {
  const filesToGuard = [
    'js/modules/pokedex/pokedex_filters.js',
    'js/modules/pokedex/pokedex_nav.js',
    'js/modules/box/box_main.js',
    'js/modules/wiki/wiki_skills_matrix.js',
    'js/modules/wiki/wiki_nav_ctrl.js'
  ];
  for (const rel of filesToGuard) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.strictEqual(
      /location\.hash\.replace\(\/\^#\//g.test(src),
      false,
      `${rel} must strip optional leading slash (/^#\\/?/) when parsing history@5 hash routes`
    );
  }
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
