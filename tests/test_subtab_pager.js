#!/usr/bin/env node
/**
 * tests/test_subtab_pager.js — Regression & Edge-Case Suite for SubtabPager
 * =========================================================================
 * Verifies:
 * 1. Wiki transparent subnav bar & transparent unselected subtab buttons (Desktop + Mobile H5 + scrolled bg)
 * 2. SubtabPager bundled in boot-core.min.js & subtab_pager.css in core-desktop/core-mobile.min.css
 * 3. Zero ViewPager attachment on single-tab views (Pokedex, Recipes)
 * 4. TabLayoutIndicator elastic interpolation math (Material 3 leading/trailing edge) & pill tracking
 * 5. ViewPager2 live-peek drag lifecycle:
 *    - Axis lock (vertical scroll ignored, horizontal swipe engages)
 *    - Inner horizontal scroller yield (table scrollLeft < max yields; at edge allows ViewPager)
 *    - Live side-by-side peek positioning & continuous indicator progress sync
 *    - Distance commit (>=20%) and velocity flick commit
 *    - Short drag snap-back (no tab switch)
 *    - Edge rubber-band resistance at first & last tabs
 *    - Modal/overlay blocking & excluded control immunity
 *    - Zero resting transform after transition completes (position: fixed safety)
 *    - Rapid click cancellation (no stuck .vp-stage-active or ghost panes)
 * 6. News category live-peek HTML builder & Wiki/Box/Lab/News wiring
 * 7. Zero emojis and zero decorative star/glyph symbols in new/modified source files
 */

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
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err && err.message ? err.message : err}`);
  }
}

/* ─── Minimal DOM Mock for VM Gesture Testing ────────────────────────────── */
function createMockDom() {
  class MockClassList {
    constructor(el) {
      this._el = el;
      this._set = new Set();
    }
    add(...cls) { cls.forEach(c => c && this._set.add(c)); this._sync(); }
    remove(...cls) { cls.forEach(c => this._set.delete(c)); this._sync(); }
    contains(c) { return this._set.has(c); }
    toggle(c, force) {
      if (force === undefined) {
        if (this._set.has(c)) this._set.delete(c); else this._set.add(c);
      } else if (force) {
        this._set.add(c);
      } else {
        this._set.delete(c);
      }
      this._sync();
      return this._set.has(c);
    }
    _sync() { this._el._className = Array.from(this._set).join(' '); }
  }

  class MockStyle {
    constructor() { this._map = {}; this._prio = {}; }
    setProperty(k, v, p) { this._map[k] = String(v); this._prio[k] = p ? String(p) : ''; this[k] = String(v); }
    getPropertyValue(k) { return this._map[k] !== undefined ? this._map[k] : (this[k] !== undefined ? String(this[k]) : ''); }
    getPropertyPriority(k) { return this._prio[k] || ''; }
    removeProperty(k) { delete this._map[k]; delete this._prio[k]; delete this[k]; }
  }

  class MockElement {
    constructor(tag, id, classes) {
      this.tagName = (tag || 'DIV').toUpperCase();
      this.nodeType = 1;
      this.id = id || '';
      this.children = [];
      this.parentNode = null;
      this.parentElement = null;
      this.isConnected = true;
      this.style = new MockStyle();
      this.classList = new MockClassList(this);
      this._listeners = new Map();
      this._attrs = {};
      this.offsetLeft = 0;
      this.offsetTop = 0;
      this.offsetWidth = 390;
      this.offsetHeight = 600;
      this.clientWidth = 390;
      this.clientHeight = 600;
      this.scrollWidth = 390;
      this.scrollLeft = 0;
      this.scrollTop = 0;
      this.innerHTML = '';
      if (classes) {
        classes.split(/\s+/).filter(Boolean).forEach(c => this.classList.add(c));
      }
    }
    get className() { return this._className || ''; }
    set className(v) {
      this.classList._set = new Set(String(v || '').split(/\s+/).filter(Boolean));
      this._className = Array.from(this.classList._set).join(' ');
    }
    appendChild(child) {
      if (child.parentNode) child.parentNode.removeChild(child);
      child.parentNode = this;
      child.parentElement = this;
      child.isConnected = this.isConnected;
      this.children.push(child);
      return child;
    }
    removeChild(child) {
      const idx = this.children.indexOf(child);
      if (idx !== -1) this.children.splice(idx, 1);
      child.parentNode = null;
      child.parentElement = null;
      child.isConnected = false;
      return child;
    }
    setAttribute(k, v) { this._attrs[k] = String(v); }
    getAttribute(k) { return this._attrs[k] !== undefined ? this._attrs[k] : null; }
    removeAttribute(k) { delete this._attrs[k]; }
    getBoundingClientRect() {
      return { left: this.offsetLeft, top: this.offsetTop, width: this.offsetWidth, height: this.offsetHeight, right: this.offsetLeft + this.offsetWidth, bottom: this.offsetTop + this.offsetHeight };
    }
    addEventListener(type, fn) {
      if (!this._listeners.has(type)) this._listeners.set(type, []);
      this._listeners.get(type).push(fn);
    }
    removeEventListener(type, fn) {
      const arr = this._listeners.get(type);
      if (!arr) return;
      const idx = arr.indexOf(fn);
      if (idx !== -1) arr.splice(idx, 1);
    }
    dispatchEvent(ev) {
      const arr = (this._listeners.get(ev.type) || []).slice();
      arr.forEach(fn => fn.call(this, ev));
    }
    matches(sel) {
      const parts = sel.split(',').map(s => s.trim()).filter(Boolean);
      return parts.some(p => {
        if (p.startsWith('.')) return this.classList.contains(p.slice(1));
        if (p.startsWith('#')) return this.id === p.slice(1);
        return this.tagName.toLowerCase() === p.toLowerCase();
      });
    }
    closest(sel) {
      let cur = this;
      while (cur) {
        if (cur.matches(sel)) return cur;
        cur = cur.parentElement;
      }
      return null;
    }
    querySelectorAll(sel) {
      const out = [];
      const walk = (node) => {
        for (const c of node.children) {
          if (c.matches(sel)) out.push(c);
          walk(c);
        }
      };
      walk(this);
      return out;
    }
    querySelector(sel) {
      return this.querySelectorAll(sel)[0] || null;
    }
  }

  const body = new MockElement('BODY', '', 'mobile-h5-app');
  const doc = {
    body,
    documentElement: new MockElement('HTML', '', ''),
    createElement: (tag) => new MockElement(tag),
    getElementById: (id) => {
      const find = (n) => {
        if (n.id === id) return n;
        for (const c of n.children) {
          const hit = find(c);
          if (hit) return hit;
        }
        return null;
      };
      return find(body);
    },
    querySelector: (sel) => body.querySelector(sel),
    querySelectorAll: (sel) => body.querySelectorAll(sel)
  };

  let rafCallbacks = [];
  let nowMs = 1000;
  let ptrCancelled = 0;

  const win = {
    innerWidth: 390,
    innerHeight: 800,
    document: doc,
    performance: { now: () => nowMs },
    matchMedia: () => ({ matches: false }),
    getComputedStyle: (el) => ({
      display: el.style.display || 'block',
      visibility: el.style.visibility || 'visible',
      overflowX: el._overflowX || 'visible'
    }),
    addEventListener: () => {},
    removeEventListener: () => {},
    cancelPullToRefresh: () => { ptrCancelled++; },
    requestAnimationFrame: (fn) => {
      rafCallbacks.push(fn);
      return rafCallbacks.length;
    },
    cancelAnimationFrame: () => {}
  };

  const sandbox = {
    window: win,
    document: doc,
    performance: win.performance,
    requestAnimationFrame: win.requestAnimationFrame,
    cancelAnimationFrame: win.cancelAnimationFrame,
    setTimeout: (fn) => { fn(); return 1; },
    clearTimeout: () => {},
    console
  };
  win.window = win;
  sandbox.globalThis = sandbox;

  const indSrc = fs.readFileSync(path.join(ROOT, 'js/components/tabIndicator.js'), 'utf8');
  const src = fs.readFileSync(path.join(ROOT, 'js/components/subtabPager.js'), 'utf8');
  vm.createContext(sandbox);
  vm.runInContext(indSrc, sandbox);
  vm.runInContext(src, sandbox);

  return {
    MockElement,
    body,
    doc,
    win,
    SubtabPager: win.SubtabPager,
    setNow: (ms) => { nowMs = ms; },
    getPtrCancelled: () => ptrCancelled,
    flushRaf: () => {
      const q = rafCallbacks.slice();
      rafCallbacks = [];
      q.forEach(fn => fn(nowMs));
    }
  };
}

console.log('\n=== SubtabPager & Transparent Wiki Subtabs Test Suite ===');

check('1. Wiki transparent subnav CSS rules (Desktop + Mobile H5 + scrolled content-bg match)', () => {
  const wikiIntro = fs.readFileSync(path.join(ROOT, 'css/views/wiki/wiki_intro.css'), 'utf8');
  const dockNav = fs.readFileSync(path.join(ROOT, 'css/mobile/dock_nav.css'), 'utf8');
  const stylesCss = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');

  assert(/\.wiki-subnav-bar\s*\{[^}]*background:\s*transparent/.test(wikiIntro), 'Desktop .wiki-subnav-bar must use transparent background');
  assert(/\.wiki-subnav-bar\s*\{[^}]*border:\s*none/.test(wikiIntro), 'Desktop .wiki-subnav-bar must have border: none');
  assert(/\.wiki-subtab-btn\s*\{[^}]*background:\s*transparent/.test(wikiIntro), 'Desktop unselected .wiki-subtab-btn must use transparent background');

  assert(/\.mobile-h5-app\s+\.wiki-subnav-bar\s*\{[^}]*background:\s*transparent\s*!important/.test(dockNav), 'Mobile .wiki-subnav-bar must use transparent background');
  assert(/\.mobile-h5-app\s+\.wiki-subnav-bar\s*\{[^}]*box-shadow:\s*none\s*!important/.test(dockNav), 'Mobile .wiki-subnav-bar must remove shadow');
  assert(dockNav.includes('.mobile-h5-app #panel-wiki.wiki-scrolled .wiki-subnav-bar') && /\.mobile-h5-app\s+#panel-wiki\.wiki-scrolled\s+\.wiki-subnav-bar\s*\{[^}]*background:\s*transparent\s*!important/.test(dockNav), 'Mobile scrolled wiki subnav must remain transparent to avoid background color jump over ambient gradient');
  assert(/\.mobile-h5-app\s+\.wiki-subtab-btn\s*\{[^}]*background:\s*transparent\s*!important/.test(dockNav), 'Mobile unselected .wiki-subtab-btn must use transparent background');
  assert(stylesCss.includes('.tablayout-ink-indicator') && stylesCss.includes('.subtab-pill-indicator'), 'styles.css must include subtab_pager.css rules');

  const pagerSrc = fs.readFileSync(path.join(ROOT, 'js/components/subtabPager.js'), 'utf8');
  assert(!/peekPane\.style\.background\s*=\s*['"]var\(--bg-dark\)['"]/.test(pagerSrc), 'peekPane must stay transparent during slide so body radial-gradient background never flashes on settle');
});

check('2. Production bundles include SubtabPager in boot-core.min.js and subtab_pager.css in core CSS', () => {
  const bootCore = fs.readFileSync(path.join(ROOT, 'js/core/boot-core.min.js'), 'utf8');
  const coreDesk = fs.readFileSync(path.join(ROOT, 'css/core-desktop.min.css'), 'utf8');
  const coreMob = fs.readFileSync(path.join(ROOT, 'css/core-mobile.min.css'), 'utf8');
  assert(bootCore.includes('SubtabPager') && bootCore.includes('attachViewPager') && bootCore.includes('attachTabIndicator'), 'boot-core.min.js must bundle SubtabPager');
  assert(coreDesk.includes('.tablayout-ink-indicator') && coreMob.includes('.tablayout-ink-indicator'), 'core desktop & mobile CSS must include TabLayout indicator styles');
  assert(coreMob.includes('.vp-stage-active'), 'core mobile CSS must include ViewPager stage styles');
});

check('3. Single-tab views (Pokedex & Recipes) never attach ViewPager', () => {
  const appJs = fs.readFileSync(path.join(ROOT, 'js/modules/app.js'), 'utf8');
  const recipesJs = fs.readFileSync(path.join(ROOT, 'js/modules/recipes.js'), 'utf8');
  const wikiJs = fs.readFileSync(path.join(ROOT, 'js/modules/wiki.js'), 'utf8');
  const boxJs = fs.readFileSync(path.join(ROOT, 'js/modules/box.js'), 'utf8');
  const newsJs = fs.readFileSync(path.join(ROOT, 'js/modules/news.js'), 'utf8');
  const appraisalJs = fs.readFileSync(path.join(ROOT, 'js/modules/appraisal.js'), 'utf8');

  assert(!appJs.includes('attachViewPager'), 'Pokedex/app.js must NOT attach a ViewPager');
  assert(!recipesJs.includes('attachViewPager'), 'Recipes must NOT attach a ViewPager');
  assert(wikiJs.includes("id: 'wiki'"), 'Wiki must attach ViewPager');
  assert(boxJs.includes("id: 'box'"), 'Box must attach ViewPager + Material TabLayout indicator');
  assert(newsJs.includes("id: 'news'"), 'News must attach ViewPager');
  assert(appraisalJs.includes("id: 'lab'"), 'Lab nested subtabs must attach ViewPager');
});

check('4. Material 3 TabLayout elastic underline indicator tracks continuous drag progress', () => {
  const env = createMockDom();
  const bar = new env.MockElement('NAV', '', 'box-subnav-bar');
  const b0 = new env.MockElement('BUTTON', 'box-subtab-list', 'box-subnav-item active');
  const b1 = new env.MockElement('BUTTON', 'box-subtab-lab', 'box-subnav-item');
  b0.offsetLeft = 0; b0.offsetWidth = 195; b0.offsetHeight = 42;
  b1.offsetLeft = 195; b1.offsetWidth = 195; b1.offsetHeight = 42;
  bar.appendChild(b0);
  bar.appendChild(b1);
  env.body.appendChild(bar);

  const ind = env.SubtabPager.attachTabIndicator({
    bar,
    btnSelector: '.box-subnav-item',
    mode: 'underline',
    insetRatio: 0.16
  });
  assert(bar.classList.contains('has-tablayout-indicator'), 'Bar should gain has-tablayout-indicator class');
  const ink = bar.querySelector('.tablayout-ink-indicator');
  assert(ink, 'Ink indicator span should be mounted');
  assert(ink.style.transform.includes('translate3d(31.00px'), `Initial ink left should be inset 31px, got ${ink.style.transform}`);

  // Mid-drag progress = 0.5 -> elastic stretch: width MUST be larger than resting width (133px)
  ind.setProgress(0, 1, 0.5);
  const m = /translate3d\(([\d.-]+)px.*scaleX\(([\d.-]+)\)/.exec(ink.style.transform);
  assert(m, `Expected translate3d+scaleX transform, got ${ink.style.transform}`);
  const midLeft = parseFloat(m[1]);
  const midWidth = parseFloat(m[2]);
  assert(midLeft > 31 && midLeft < 226, `Mid-drag left (${midLeft}) should lie between tab 0 and tab 1`);
  assert(midWidth > 135, `Elastic TabLayout mid-flight width (${midWidth}) must stretch wider than resting width (133)`);

  // End progress = 1.0 -> lands cleanly under tab 1
  ind.setProgress(0, 1, 1);
  assert(ink.style.transform.includes('translate3d(226.00px'), `Final ink left should land at 226px, got ${ink.style.transform}`);
});

check('5. ViewPager2 live-peek swipe commits on distance/flick, cleans up transforms, and cancels PTR', () => {
  const env = createMockDom();
  const host = new env.MockElement('DIV', 'panel-wiki', 'view-panel');
  const stage = new env.MockElement('DIV', '', 'wiki-main-container');
  const nav = new env.MockElement('DIV', '', 'wiki-subnav-tabs');
  const tabs = ['ingredients', 'skills_ladder', 'ratings'];
  const panels = {};
  tabs.forEach((id, i) => {
    const btn = new env.MockElement('BUTTON', '', i === 0 ? 'wiki-subtab-btn active' : 'wiki-subtab-btn');
    btn.offsetLeft = i * 90; btn.offsetWidth = 84; btn.offsetHeight = 28;
    nav.appendChild(btn);
    const p = new env.MockElement('DIV', `wiki-subpanel-${id}`, i === 0 ? 'wiki-subpanel active' : 'wiki-subpanel');
    p.style.display = i === 0 ? '' : 'none';
    p.offsetTop = 36;
    panels[id] = p;
    stage.appendChild(p);
  });
  stage.appendChild(nav);
  host.appendChild(stage);
  env.body.appendChild(host);

  let current = 'ingredients';
  let prepared = [];
  let committed = [];
  const ind = env.SubtabPager.attachTabIndicator({ bar: nav, btnSelector: '.wiki-subtab-btn', mode: 'pill' });
  env.SubtabPager.attachViewPager({
    id: 'test-wiki',
    gestureHost: host,
    stageHost: stage,
    btnSelector: '.wiki-subtab-btn',
    getIndicator: () => ind,
    getTabs: () => tabs,
    getCurrentTab: () => current,
    getPanel: (t) => panels[t],
    preparePanel: (t) => prepared.push(t),
    commitTab: (t) => { current = t; committed.push(t); }
  });

  // Start drag left (300 -> 180 = -120px > 20% of 390px)
  env.setNow(1000);
  host.dispatchEvent({ type: 'touchstart', target: panels.ingredients, touches: [{ clientX: 300, clientY: 200 }] });
  env.setNow(1030);
  host.dispatchEvent({ type: 'touchmove', target: panels.ingredients, touches: [{ clientX: 250, clientY: 202 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert(stage.classList.contains('vp-stage-active'), 'Stage must enter vp-stage-active on horizontal lock');
  assert(panels.skills_ladder.classList.contains('vp-pane-visible'), 'Adjacent next pane must become visible for side-by-side peek');
  assert.strictEqual(prepared[0], 'skills_ladder', 'Adjacent next pane must be lazily prepared on drag');
  assert(env.getPtrCancelled() >= 1, 'Pull-to-refresh must be cancelled on horizontal lock');

  // Continue drag to -120px
  env.setNow(1060);
  host.dispatchEvent({ type: 'touchmove', target: panels.ingredients, touches: [{ clientX: 180, clientY: 203 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert(panels.ingredients.style.transform.includes('-120.0px'), `Active pane should track finger at -120px, got ${panels.ingredients.style.transform}`);
  assert(panels.skills_ladder.style.transform.includes('270.0px'), `Peek pane should sit side-by-side at 270px, got ${panels.skills_ladder.style.transform}`);

  // Release -> commits to skills_ladder and cleans up ALL transforms (no persistent transform!)
  host.dispatchEvent({ type: 'touchend', target: panels.ingredients });
  assert.strictEqual(current, 'skills_ladder', 'Commit must switch current tab to skills_ladder');
  assert(!stage.classList.contains('vp-stage-active'), 'vp-stage-active must be removed at rest');
  assert(!panels.ingredients.style.transform, 'Active pane transform must be cleared at rest');
  assert(!panels.skills_ladder.style.transform, 'Peek pane transform must be cleared at rest');
});

check('6. Vertical scroll, inner horizontal table scroll, excluded controls, and short drags do NOT switch tabs', () => {
  const env = createMockDom();
  const host = new env.MockElement('DIV', 'panel-box', 'view-panel');
  const stage = host;
  const listPane = new env.MockElement('DIV', 'box-subpanel-list', 'box-subpanel-view');
  const labPane = new env.MockElement('DIV', 'box-subpanel-lab', 'box-subpanel-view');
  const wideTable = new env.MockElement('DIV', '', 'table-container');
  wideTable.clientWidth = 390;
  wideTable.scrollWidth = 780;
  wideTable.scrollLeft = 40;
  wideTable._overflowX = 'auto';
  const td = new env.MockElement('TD', '', '');
  wideTable.appendChild(td);
  listPane.appendChild(wideTable);
  host.appendChild(listPane);
  host.appendChild(labPane);
  env.body.appendChild(host);

  let current = 'list';
  env.SubtabPager.attachViewPager({
    id: 'test-box',
    gestureHost: host,
    stageHost: stage,
    getTabs: () => ['list', 'lab'],
    getCurrentTab: () => current,
    getPanel: (t) => (t === 'lab' ? labPane : listPane),
    commitTab: (t) => { current = t; }
  });

  // A. Vertical scroll -> ignored
  env.setNow(2000);
  host.dispatchEvent({ type: 'touchstart', target: listPane, touches: [{ clientX: 200, clientY: 200 }] });
  env.setNow(2020);
  host.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 215, clientY: 280 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: listPane });
  assert.strictEqual(current, 'list', 'Vertical scroll must never switch subtabs');

  // B. Inner horizontal scrollable table not at right edge -> yields to table scroll
  env.setNow(2100);
  host.dispatchEvent({ type: 'touchstart', target: td, touches: [{ clientX: 300, clientY: 200 }] });
  env.setNow(2130);
  host.dispatchEvent({ type: 'touchmove', target: td, touches: [{ clientX: 150, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: td });
  assert.strictEqual(current, 'list', 'Inner horizontally scrollable table with remaining scroll room must yield');

  // C. Short slow drag (< 20% width and low velocity) -> snaps back
  env.setNow(2200);
  host.dispatchEvent({ type: 'touchstart', target: listPane, touches: [{ clientX: 300, clientY: 200 }] });
  env.setNow(2400);
  host.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 260, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: listPane });
  assert.strictEqual(current, 'list', 'Short slow drag (-40px) must snap back without switching');

  // D. Edge swipe right on tab 0 ('list') -> rubber-band only, no switch
  env.setNow(2500);
  host.dispatchEvent({ type: 'touchstart', target: listPane, touches: [{ clientX: 100, clientY: 200 }] });
  env.setNow(2550);
  host.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 280, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert(!labPane.classList.contains('vp-pane-visible'), 'Swiping past first edge must not reveal a peek pane');
  host.dispatchEvent({ type: 'touchend', target: listPane });
  assert.strictEqual(current, 'list', 'Edge swipe must remain on list');

  // E. Open modal blocks swipe completely
  const modal = new env.MockElement('DIV', 'settings-modal', '');
  modal.style.display = 'flex';
  env.body.appendChild(modal);
  env.setNow(2600);
  host.dispatchEvent({ type: 'touchstart', target: listPane, touches: [{ clientX: 320, clientY: 200 }] });
  env.setNow(2630);
  host.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 100, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: listPane });
  assert.strictEqual(current, 'list', 'Open modal must block ViewPager swipe');
});

check('7. Zero emojis and zero decorative star/glyph symbols in new/modified source files', () => {
  const files = [
    'js/components/tabIndicator.js',
    'js/components/subtabPager.js',
    'css/components/subtab_pager.css',
    'css/views/wiki/wiki_intro.css',
    'css/mobile/dock_nav.css',
    'js/modules/wiki/wiki_nav_ctrl.js',
    'js/modules/box/box_main.js',
    'js/modules/news/news_render.js'
  ];
  const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
  const glyphRe = /[★☆]|\[[\*+#★☆]\]/;
  for (const rel of files) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    // Note: news_render.js intentionally has a regex stripping emojis on line ~480; exclude regex literals when checking
    const stripped = rel === 'js/modules/news/news_render.js'
      ? content.replace(/\/\[\\u\{1F300\}[^\n]+/g, '')
      : content;
    assert(!emojiRe.test(stripped), `${rel} contains prohibited emoji character`);
    assert(!glyphRe.test(stripped), `${rel} contains prohibited decorative star/glyph symbol`);
  }
});

check('8. Box inline display:none!important override & snap-back restoration + box_list.css guard', () => {
  const boxListCss = fs.readFileSync(path.join(ROOT, 'css/mobile/box_list.css'), 'utf8');
  assert(boxListCss.includes('#box-subpanel-list:not(.vp-pane-visible)'), 'box_list.css must exclude .vp-pane-visible when hiding #box-subpanel-list');
  assert(boxListCss.includes('#box-subpanel-lab:not(.vp-pane-visible)'), 'box_list.css must exclude .vp-pane-visible when hiding #box-subpanel-lab');

  const env = createMockDom();
  const host = new env.MockElement('DIV', 'panel-box', 'view-panel');
  const listPane = new env.MockElement('DIV', 'box-subpanel-list', 'box-subpanel-view');
  const labPane = new env.MockElement('DIV', 'box-subpanel-lab', 'box-subpanel-view');
  listPane.offsetTop = 42;
  listPane.offsetParent = host;
  // Simulate _commitBoxSubtab inline !important hide on inactive Lab pane
  labPane.style.setProperty('display', 'none', 'important');
  host.appendChild(listPane);
  host.appendChild(labPane);
  env.body.appendChild(host);

  let current = 'list';
  env.SubtabPager.attachViewPager({
    id: 'test-box-inline',
    gestureHost: host,
    stageHost: host,
    fillStageBelowSubnav: true,
    getTabs: () => ['list', 'lab'],
    getCurrentTab: () => current,
    getPanel: (t) => (t === 'lab' ? labPane : listPane),
    getPeekDisplay: (t) => (t === 'list' ? 'flex' : 'block'),
    commitTab: (t) => { current = t; }
  });

  // Short drag (should reveal labPane with display: block !important mid-drag, then restore display: none !important on snap-back)
  env.setNow(3000);
  host.dispatchEvent({ type: 'touchstart', target: listPane, touches: [{ clientX: 300, clientY: 300 }] });
  env.setNow(3060);
  host.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 250, clientY: 300 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert.strictEqual(labPane.style.getPropertyValue('display'), 'block', 'Peek pane must override inline display:none!important during drag');
  assert.strictEqual(labPane.style.getPropertyPriority('display'), 'important', 'Peek pane display override must use important priority');
  assert.strictEqual(labPane.style.getPropertyValue('visibility'), 'visible', 'Peek pane must force visibility: visible during drag');

  // Release short slow drag -> snaps back and restores original inline display:none!important
  env.setNow(3400);
  host.dispatchEvent({ type: 'touchend', target: listPane });
  assert.strictEqual(current, 'list', 'Short drag must not commit');
  assert.strictEqual(labPane.style.getPropertyValue('display'), 'none', 'Snap-back must restore original inline display: none');
  assert.strictEqual(labPane.style.getPropertyPriority('display'), 'important', 'Snap-back must preserve original !important priority');
});

check('9. Rapid click cancellation & main-tab cancelAll abort without committing stale tab', () => {
  const env = createMockDom();
  // Defer setTimeout so animations stay in-flight until cancelled
  const timers = [];
  const deferSandbox = {
    window: env.win,
    document: env.doc,
    performance: env.win.performance,
    requestAnimationFrame: env.win.requestAnimationFrame,
    cancelAnimationFrame: env.win.cancelAnimationFrame,
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout: (id) => { timers[id - 1] = null; },
    console
  };
  vm.createContext(deferSandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/components/tabIndicator.js'), 'utf8'), deferSandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/components/subtabPager.js'), 'utf8'), deferSandbox);

  const host = new env.MockElement('DIV', 'panel-wiki', 'view-panel');
  const stage = new env.MockElement('DIV', '', 'wiki-main-container');
  const nav = new env.MockElement('DIV', '', 'wiki-subnav-tabs');
  const tabs = ['a', 'b', 'c'];
  const panels = {};
  const btns = [];
  tabs.forEach((id, i) => {
    const b = new env.MockElement('BUTTON', '', i === 0 ? 'wiki-subtab-btn active' : 'wiki-subtab-btn');
    b.offsetLeft = i * 80; b.offsetWidth = 75; b.offsetHeight = 28;
    nav.appendChild(b);
    btns.push(b);
    const p = new env.MockElement('DIV', `p-${id}`, 'wiki-subpanel');
    p.style.display = i === 0 ? '' : 'none';
    p.offsetParent = stage;
    panels[id] = p;
    stage.appendChild(p);
  });
  stage.appendChild(nav);
  host.appendChild(stage);
  env.body.appendChild(host);

  let current = 'a';
  const commits = [];
  const ind = deferSandbox.window.SubtabPager.attachTabIndicator({ bar: nav, btnSelector: '.wiki-subtab-btn', mode: 'pill' });
  const pager = deferSandbox.window.SubtabPager.attachViewPager({
    id: 'rapid-test',
    gestureHost: host,
    stageHost: stage,
    btnSelector: '.wiki-subtab-btn',
    getIndicator: () => ind,
    getTabs: () => tabs,
    getCurrentTab: () => current,
    getPanel: (t) => panels[t]
  });

  // Start click animation a -> b
  pager.animateTo('a', 'b', (aborted) => { if (!aborted) { current = 'b'; commits.push('b'); } });
  assert(btns[1].classList.contains('active'), 'Button b should be active during a -> b animation');

  // Rapidly click c BEFORE a -> b finishes!
  pager.animateTo('a', 'c', (aborted) => { if (!aborted) { current = 'c'; commits.push('c'); } });
  assert.deepStrictEqual(commits, [], 'Aborted a -> b must NOT commit b');
  assert(!btns[1].classList.contains('active') && btns[2].classList.contains('active'), 'Active button must cleanly switch to c');
  assert.strictEqual(panels.b.style.getPropertyValue('display'), 'none', 'Aborted pane b must restore display: none');
  assert.strictEqual(panels.c.style.getPropertyValue('display'), 'block', 'New target pane c must be visible');

  // Flush final timer -> commits c only
  timers.forEach((fn) => { if (typeof fn === 'function') fn(); });
  assert.strictEqual(current, 'c', 'Final committed tab must be c');
  assert.deepStrictEqual(commits, ['c'], 'Only c should commit');

  // Start c -> a, then simulate main-tab switch via cancelAll() -> must NOT commit a, and must restore button c active!
  timers.length = 0;
  pager.animateTo('c', 'a', (aborted) => { if (!aborted) { current = 'a'; commits.push('a'); } });
  deferSandbox.window.SubtabPager.cancelAll();
  assert.strictEqual(current, 'c', 'cancelAll must abort pending animation without committing a');
  assert(btns[2].classList.contains('active') && !btns[0].classList.contains('active'), 'cancelAll must restore active button to c');
});

check('10. Offset/scrolled peek vertical alignment & mid-gesture direction reversal across dx=0', () => {
  const env = createMockDom();
  const scroller = new env.MockElement('DIV', 'panel-news', 'view-panel');
  scroller.scrollTop = 200;
  scroller.offsetTop = 52;
  const stage = new env.MockElement('DIV', '', 'news-content-container');
  stage.offsetTop = 252; // Below header+calendar; still visible below scroller top (52)
  const listPane = new env.MockElement('DIV', 'news-list-container', 'news-list-grid');
  listPane.offsetParent = stage;
  listPane.offsetTop = 0;
  listPane.offsetLeft = 12;
  listPane.offsetWidth = 370;
  stage.appendChild(listPane);
  scroller.appendChild(stage);
  env.body.appendChild(scroller);

  let current = 'event';
  let peekEl = null;
  const tabs = ['ALL', 'event', 'update'];
  env.SubtabPager.attachViewPager({
    id: 'news-align-test',
    gestureHost: scroller,
    stageHost: stage,
    getTabs: () => tabs,
    getCurrentTab: () => current,
    getPanel: () => listPane,
    getPeekDisplay: () => 'flex',
    getScrollContainer: () => scroller,
    stickyHeaderOffset: 0,
    getPeekPanel: (cat) => {
      if (!peekEl || !peekEl.isConnected) {
        peekEl = new env.MockElement('DIV', '', 'vp-news-peek-pane');
        stage.appendChild(peekEl);
      }
      peekEl.innerHTML = cat;
      return peekEl;
    },
    cleanupPeekPane: (el) => {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      if (peekEl === el) peekEl = null;
    },
    commitTab: (t) => { current = t; }
  });

  // Drag left (-90px) -> peeks 'update' with top=0px, left=12px, width=370px (ZERO vertical misalignment!)
  env.setNow(4000);
  scroller.dispatchEvent({ type: 'touchstart', target: listPane, touches: [{ clientX: 250, clientY: 400 }] });
  env.setNow(4030);
  scroller.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 160, clientY: 400 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert(peekEl && peekEl.innerHTML === 'update', 'Dragging left on event must peek update');
  assert.strictEqual(peekEl.style.top, '0px', `Peek pane top must be 0px when stage is below scroller top, got ${peekEl.style.top}`);
  assert.strictEqual(peekEl.style.left, '12px', `Peek pane left must match activePane padding (12px), got ${peekEl.style.left}`);
  assert.strictEqual(peekEl.style.width, '370px', `Peek pane width must match activePane width (370px), got ${peekEl.style.width}`);

  // Reverse direction mid-gesture across dx=0 to +120px -> seamlessly swaps to 'ALL' with zero orphaned peeks
  env.setNow(4060);
  scroller.dispatchEvent({ type: 'touchmove', target: listPane, touches: [{ clientX: 370, clientY: 400 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert(peekEl && peekEl.innerHTML === 'ALL', 'Reversing across dx=0 must seamlessly swap peek pane to ALL');
  assert.strictEqual(stage.querySelectorAll('.vp-news-peek-pane').length, 1, 'Must have exactly 1 peek pane during reversal');

  scroller.dispatchEvent({ type: 'touchend', target: listPane });
  assert.strictEqual(current, 'ALL', 'Releasing reversed swipe must commit to ALL');
  assert.strictEqual(stage.querySelectorAll('.vp-news-peek-pane').length, 0, 'Must leave zero orphaned peek panes after commit');
});

check('11. Persistent Fragment mode (keepOffscreenLaidOut + prewarmAll) hydrates all siblings & preserves offscreen panes on snap-back/commit', () => {
  const env = createMockDom();
  const host = new env.MockElement('DIV', 'panel-wiki', 'view-panel');
  const stage = new env.MockElement('DIV', '', 'wiki-main-container');
  const tabs = ['t0', 't1', 't2', 't3'];
  const panels = {};
  const prepared = [];
  tabs.forEach((id, i) => {
    const p = new env.MockElement('DIV', `frag-${id}`, 'wiki-subpanel');
    if (i === 0) p.innerHTML = '<div>t0-body</div>';
    else p.style.display = 'none';
    p.offsetParent = stage;
    p.offsetTop = 36;
    panels[id] = p;
    stage.appendChild(p);
  });
  host.appendChild(stage);
  env.body.appendChild(host);

  let current = 't0';
  const pager = env.SubtabPager.attachViewPager({
    id: 'frag-test',
    gestureHost: host,
    stageHost: stage,
    fillStageBelowSubnav: true,
    keepOffscreenLaidOut: true,
    prewarmAll: true,
    getTabs: () => tabs,
    getCurrentTab: () => current,
    getPanel: (t) => panels[t],
    preparePanel: (t) => {
      prepared.push(t);
      if (!panels[t].innerHTML) panels[t].innerHTML = `<div>${t}-body</div>`;
    },
    commitTab: (t) => { current = t; }
  });

  // Because mock setTimeout runs synchronously, prewarmAll should have hydrated t1, t2, t3 in distance order
  assert.deepStrictEqual(prepared, ['t1', 't2', 't3'], `prewarmAll must hydrate all non-active siblings in distance order, got ${JSON.stringify(prepared)}`);
  assert(stage.classList.contains('vp-fragment-stage'), 'Stage must gain vp-fragment-stage');
  assert(stage.classList.contains('vp-stage-fixed-viewport'), 'Fixed-viewport stage must gain vp-stage-fixed-viewport');
  assert(!panels.t0.classList.contains('vp-pane-offscreen'), 'Active pane t0 must not be offscreen');
  ['t1', 't2', 't3'].forEach((id) => {
    assert(panels[id].classList.contains('vp-pane-offscreen'), `Hydrated inactive pane ${id} must stay parked in vp-pane-offscreen`);
    assert.strictEqual(panels[id].getAttribute('aria-hidden'), 'true', `Offscreen pane ${id} must set aria-hidden="true"`);
    assert.notStrictEqual(panels[id].style.getPropertyValue('display'), 'none', `Offscreen pane ${id} must not revert to display:none`);
  });

  // Short drag towards t1 -> snap-back must restore t1 to vp-pane-offscreen (NOT display:none)
  env.setNow(5000);
  host.dispatchEvent({ type: 'touchstart', target: panels.t0, touches: [{ clientX: 300, clientY: 200 }] });
  env.setNow(5060);
  host.dispatchEvent({ type: 'touchmove', target: panels.t0, touches: [{ clientX: 260, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert(!panels.t1.classList.contains('vp-pane-offscreen'), 'Peeking pane t1 must leave vp-pane-offscreen during drag');
  assert(panels.t1.classList.contains('vp-pane-visible'), 'Peeking pane t1 must gain vp-pane-visible during drag');
  env.setNow(5300);
  host.dispatchEvent({ type: 'touchend', target: panels.t0 });
  assert.strictEqual(current, 't0', 'Short drag must stay on t0');
  assert(panels.t1.classList.contains('vp-pane-offscreen'), 'Snap-back must return t1 to vp-pane-offscreen');

  // Full swipe to t1 -> t1 becomes active, t0 parks in vp-pane-offscreen
  env.setNow(6000);
  host.dispatchEvent({ type: 'touchstart', target: panels.t0, touches: [{ clientX: 320, clientY: 200 }] });
  env.setNow(6040);
  host.dispatchEvent({ type: 'touchmove', target: panels.t0, touches: [{ clientX: 120, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: panels.t0 });
  assert.strictEqual(current, 't1', 'Full swipe must commit to t1');
  assert(!panels.t1.classList.contains('vp-pane-offscreen'), 'Newly active t1 must not be offscreen');
  assert(panels.t0.classList.contains('vp-pane-offscreen'), 'Outgoing t0 must park in vp-pane-offscreen');
  assert.strictEqual(typeof pager.syncFragments, 'function', 'Controller must expose syncFragments()');
});

check('12. Hidden ancestor #panel-box containing #box-auth-overlay must NOT block Wiki or News swipes', () => {
  const env = createMockDom();
  const panelBox = new env.MockElement('DIV', 'panel-box', 'view-panel');
  panelBox.style.display = 'none';
  const authOverlay = new env.MockElement('DIV', 'box-auth-overlay', 'box-auth-overlay');
  authOverlay.style.display = 'flex';
  authOverlay.appendChild(new env.MockElement('DIV', '', 'auth-card'));
  panelBox.appendChild(authOverlay);
  env.body.appendChild(panelBox);

  const panelWiki = new env.MockElement('DIV', 'panel-wiki', 'view-panel');
  const stage = new env.MockElement('DIV', '', 'wiki-main-container');
  const p0 = new env.MockElement('DIV', 'wiki-subpanel-a', 'wiki-subpanel active');
  const p1 = new env.MockElement('DIV', 'wiki-subpanel-b', 'wiki-subpanel');
  p0.innerHTML = '<div>A</div>';
  p1.innerHTML = '<div>B</div>';
  stage.appendChild(p0);
  stage.appendChild(p1);
  panelWiki.appendChild(stage);
  env.body.appendChild(panelWiki);

  let current = 'a';
  env.SubtabPager.attachViewPager({
    id: 'auth-immunity-test',
    gestureHost: panelWiki,
    stageHost: stage,
    getTabs: () => ['a', 'b'],
    getCurrentTab: () => current,
    getPanel: (t) => (t === 'a' ? p0 : p1),
    commitTab: (t) => { current = t; }
  });

  env.setNow(7000);
  panelWiki.dispatchEvent({ type: 'touchstart', target: p0, touches: [{ clientX: 320, clientY: 200 }] });
  env.setNow(7030);
  panelWiki.dispatchEvent({ type: 'touchmove', target: p0, touches: [{ clientX: 140, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  panelWiki.dispatchEvent({ type: 'touchend', target: p0 });
  assert.strictEqual(current, 'b', 'Hidden #panel-box > #box-auth-overlay must never block swiping on Wiki');
});

check('13. Fragment CSS & JS architectural guards across Wiki, Box, Lab, and News bundles', () => {
  const wikiJs = fs.readFileSync(path.join(ROOT, 'js/modules/wiki.js'), 'utf8');
  const boxJs = fs.readFileSync(path.join(ROOT, 'js/modules/box.js'), 'utf8');
  const labJs = fs.readFileSync(path.join(ROOT, 'js/modules/appraisal.js'), 'utf8');
  const newsJs = fs.readFileSync(path.join(ROOT, 'js/modules/news.js'), 'utf8');
  const stylesCss = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');

  assert(wikiJs.includes('keepOffscreenLaidOut: true'), 'Wiki pager must enable persistent offscreen fragments');
  assert(boxJs.includes('keepOffscreenLaidOut: true') && boxJs.includes('prewarmAll: true'), 'Box pager must enable persistent offscreen fragments & full prewarm');
  assert(labJs.includes('_commitLabSubTabFragment') && labJs.includes('keepOffscreenLaidOut: true'), 'Lab pager must switch fragments in-place without container teardown');
  assert(newsJs.includes('_getNewsCategoryPane') && newsJs.includes('keepOffscreenLaidOut: true'), 'News pager must maintain persistent category fragments');
  assert(stylesCss.includes('.vp-pane-offscreen') && stylesCss.includes('flex-shrink: 0 !important'), 'CSS must include offscreen fragment hosting and flex-shrink: 0 news card protection');
  assert(stylesCss.includes('#wiki-subpanel-skills_ladder.active'), 'CSS must enforce flex parity on #wiki-subpanel-skills_ladder.active');
  assert(stylesCss.includes('#wiki-subpanel-islands:not(.vp-pane-offscreen):not(.vp-pane-visible)'), 'CSS must scope #wiki-subpanel-islands position:relative away from offscreen/peek panes');
});

check('14. Scrolled shared-scroller compensation & >48 eager image promotion', () => {
  const env = createMockDom();
  const scroller = new env.MockElement('DIV', 'panel-news', 'view-panel');
  scroller.scrollTop = 500;
  scroller.getBoundingClientRect = () => ({ left: 0, top: 52, width: 394, height: 700, bottom: 752 });
  const stage = new env.MockElement('DIV', '', 'news-content-container');
  stage.getBoundingClientRect = () => ({ left: 0, top: 4, width: 394, height: 1400, bottom: 1404 });
  const p0 = new env.MockElement('DIV', 'news-list-container', 'news-list-grid');
  const p1 = new env.MockElement('DIV', 'news-list-pane-event', 'news-list-grid');
  p0.offsetParent = stage;
  p0.offsetTop = 0;
  p0.innerHTML = '<article>All</article>';
  p1.innerHTML = '<article>Event</article>';
  // Attach 80 mock lazy images to p1 to verify >48 eager promotion
  const imgs = [];
  for (let i = 0; i < 80; i++) {
    const img = new env.MockElement('IMG', '', '');
    img.loading = 'lazy';
    img.setAttribute('loading', 'lazy');
    img.src = `assets/icons/pkm_${i % 20}.webp`;
    img.complete = false;
    imgs.push(img);
  }
  p1.querySelectorAll = (sel) => (sel === 'img' ? imgs : []);
  stage.appendChild(p0);
  stage.appendChild(p1);
  scroller.appendChild(stage);
  env.body.appendChild(scroller);

  let current = 'ALL';
  env.SubtabPager.attachViewPager({
    id: 'scrolled-shared-test',
    gestureHost: scroller,
    stageHost: stage,
    keepOffscreenLaidOut: true,
    prewarmAll: true,
    getTabs: () => ['ALL', 'event'],
    getCurrentTab: () => current,
    getPanel: (t) => (t === 'ALL' ? p0 : p1),
    getScrollContainer: () => scroller,
    commitTab: (t) => { current = t; }
  });

  // Verify ALL 80 images had loading="lazy" promoted to eager (not capped at 48)
  const stillLazy = imgs.filter(img => img.loading === 'lazy' || img.getAttribute('loading') === 'lazy').length;
  assert.strictEqual(stillLazy, 0, 'prewarmPaneImages must promote loading=lazy on all >48 images in fragment');

  // Swipe ALL -> event while scrolled (stageRect.top=4, clipTop=52 => offset=48px)
  env.setNow(8000);
  scroller.dispatchEvent({ type: 'touchstart', target: p0, touches: [{ clientX: 320, clientY: 200 }] });
  env.setNow(8040);
  scroller.dispatchEvent({ type: 'touchmove', target: p0, touches: [{ clientX: 120, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  assert.strictEqual(p1.style.top, '48px', 'Peek pane must mount at visibleTop=48px while scrolled');
  scroller.dispatchEvent({ type: 'touchend', target: p0 });
  assert.strictEqual(current, 'event', 'Swipe must commit to event');
  assert.strictEqual(scroller.scrollTop, 452, 'Shared scroller must synchronously compensate scrollTop by -48px on settle to eliminate vertical jump');
});

check('15. Regression guards: Box FAB :has() offscreen exclusion, labSig completeness, Lab editMode restore, Islands drag-freeze, News sibling refresh', () => {
  const stylesCss = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  const boxJs = fs.readFileSync(path.join(ROOT, 'js/modules/box.js'), 'utf8');
  const labJs = fs.readFileSync(path.join(ROOT, 'js/modules/appraisal.js'), 'utf8');
  const wikiJs = fs.readFileSync(path.join(ROOT, 'js/modules/wiki.js'), 'utf8');
  const newsJs = fs.readFileSync(path.join(ROOT, 'js/modules/news.js'), 'utf8');

  assert(stylesCss.includes('#box-subpanel-lab:not([style*="display: none"]):not([style*="display:none"]):not(.vp-pane-offscreen):not(.vp-pane-visible)'), 'h5_fab_drawer.css must exclude offscreen/peek Lab from hiding Box FAB and bookmark handle');
  assert(stylesCss.includes('.is-spawns-drag-frozen'), 'modal_overrides.css must include .is-spawns-drag-frozen for zero-jump Islands drag');
  assert(stylesCss.includes('.wiki-main-container.vp-stage-active #wiki-subpanel-skills_ladder.vp-pane-visible'), 'subtab_pager.css must enforce flex display on Desktop skills_ladder peek/offscreen');
  assert(boxJs.includes('_computeBoxLabSig') && boxJs.includes('p.nickname') && boxJs.includes('boxDirty'), 'box.js must hash all Pokemon fields in _computeBoxLabSig and mark boxDirty on saveUserBox');
  assert(labJs.includes('prevSubTab') && labJs.includes('fillStageBelowSubnav: true'), 'appraisal.js must restore prevSubTab after editMode and enable fixed-viewport fragments across Desktop & Mobile H5');
  assert(wikiJs.includes('fillStageBelowSubnav: true'), 'wiki.js must enable fixed-viewport fragments across Desktop & Mobile H5');
  assert(boxJs.includes('fillStageBelowSubnav: true'), 'box.js must enable fixed-viewport fragments across Desktop & Mobile H5');
  assert(!newsJs.includes('fillStageBelowSubnav: true'), 'news.js must restore whole-page scrolling instead of fixed-viewport news fragments');
  assert(newsJs.includes('keepOffscreenLaidOut: true') && newsJs.includes('prewarmAll: true'), 'news.js must keep persistent category fragments and swipe prewarm');
  assert(newsJs.includes('_getNewsPageScrollContainer'), 'news.js getScrollContainer must target the whole-page news scroller');
  assert(wikiJs.includes('freezeIslandSpawnsPinForDrag'), 'wiki.js must freeze/restore Islands spawns pin across drags without jumping');
  assert(newsJs.includes('Keep already-mounted sibling News category fragments synchronized'), 'news.js renderNews must keep sibling fragments synced across hidden language switches');
});

check('16. Rapid consecutive swipes settle in-flight commits (no infinite bounce-back) & rapid click retargeting has zero indicator flash', () => {
  const env = createMockDom();
  const timers = [];
  const deferSandbox = {
    window: env.win,
    document: env.doc,
    performance: env.win.performance,
    requestAnimationFrame: env.win.requestAnimationFrame,
    cancelAnimationFrame: env.win.cancelAnimationFrame,
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout: (id) => { timers[id - 1] = null; },
    console
  };
  vm.createContext(deferSandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/components/tabIndicator.js'), 'utf8'), deferSandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/components/subtabPager.js'), 'utf8'), deferSandbox);

  const host = new env.MockElement('DIV', 'panel-wiki', 'view-panel');
  const stage = new env.MockElement('DIV', '', 'wiki-main-container');
  const nav = new env.MockElement('DIV', '', 'wiki-subnav-tabs');
  const tabs = ['t0', 't1', 't2', 't3'];
  const panels = {};
  const btns = [];
  tabs.forEach((id, i) => {
    const b = new env.MockElement('BUTTON', '', i === 0 ? 'wiki-subtab-btn active' : 'wiki-subtab-btn');
    b.offsetLeft = i * 80; b.offsetWidth = 75; b.offsetHeight = 28;
    nav.appendChild(b);
    btns.push(b);
    const p = new env.MockElement('DIV', `p-${id}`, 'wiki-subpanel');
    p.style.display = i === 0 ? '' : 'none';
    p.innerHTML = `<div>${id}</div>`;
    p.offsetParent = stage;
    panels[id] = p;
    stage.appendChild(p);
  });
  stage.appendChild(nav);
  host.appendChild(stage);
  env.body.appendChild(host);

  let current = 't0';
  const committed = [];
  const ind = deferSandbox.window.SubtabPager.attachTabIndicator({ bar: nav, btnSelector: '.wiki-subtab-btn', mode: 'pill' });
  const pager = deferSandbox.window.SubtabPager.attachViewPager({
    id: 'rapid-swipe-test',
    gestureHost: host,
    stageHost: stage,
    btnSelector: '.wiki-subtab-btn',
    getIndicator: () => ind,
    getTabs: () => tabs,
    getCurrentTab: () => current,
    getPanel: (t) => panels[t],
    commitTab: (t) => {
      current = t;
      committed.push(t);
      tabs.forEach((id, idx) => {
        panels[id].style.display = id === t ? '' : 'none';
        btns[idx].classList.toggle('active', id === t);
      });
    }
  });

  // Swipe 1: t0 -> t1 (release leaves animation in-flight because timers are deferred!)
  env.setNow(1000);
  host.dispatchEvent({ type: 'touchstart', target: panels.t0, touches: [{ clientX: 320, clientY: 200 }] });
  env.setNow(1030);
  host.dispatchEvent({ type: 'touchmove', target: panels.t0, touches: [{ clientX: 160, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: panels.t0 });
  assert(pager.isAnimating(), 'Swipe 1 animation should still be in-flight before timer fires');

  // Swipe 2 BEFORE Swipe 1 finishes: must settle & commit t1 immediately and advance to t2!
  env.setNow(1100);
  host.dispatchEvent({ type: 'touchstart', target: panels.t1, touches: [{ clientX: 320, clientY: 200 }] });
  assert.strictEqual(current, 't1', 'Next touchstart during committed swipe must settle t1 immediately (no bounce-back to t0)');
  env.setNow(1130);
  host.dispatchEvent({ type: 'touchmove', target: panels.t1, touches: [{ clientX: 160, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: panels.t1 });

  // Swipe 3 BEFORE Swipe 2 finishes: must settle & commit t2 immediately and advance to t3!
  env.setNow(1200);
  host.dispatchEvent({ type: 'touchstart', target: panels.t2, touches: [{ clientX: 320, clientY: 200 }] });
  assert.strictEqual(current, 't2', 'Third rapid touchstart must settle t2 immediately');
  env.setNow(1230);
  host.dispatchEvent({ type: 'touchmove', target: panels.t2, touches: [{ clientX: 160, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
  host.dispatchEvent({ type: 'touchend', target: panels.t2 });

  // Flush remaining timers -> final tab must be t3!
  timers.forEach((fn) => { if (typeof fn === 'function') fn(); });
  assert.strictEqual(current, 't3', 'Three rapid consecutive swipes must reach t3 without getting stuck on t0');
  assert.deepStrictEqual(committed, ['t1', 't2', 't3'], `Expected sequential commits [t1, t2, t3], got ${JSON.stringify(committed)}`);

  // Duplicate click animateTo while already animating to same target must be an idempotent no-op
  timers.length = 0;
  let commitCount = 0;
  pager.animateTo('t3', 't1', (aborted) => { if (!aborted) { current = 't1'; commitCount++; } });
  const timerCountAfterFirst = timers.length;
  pager.animateTo('t3', 't1', (aborted) => { if (!aborted) { current = 't1'; commitCount++; } });
  assert.strictEqual(timers.length, timerCountAfterFirst, 'Duplicate animateTo to same target while in-flight must not restart animation');
  timers.forEach((fn) => { if (typeof fn === 'function') fn(); });
  assert.strictEqual(current, 't1', 'Click animation must settle cleanly to t1');
  assert.strictEqual(commitCount, 1, 'Duplicate animateTo must commit exactly once');
});

check('17. Universal Android Fragment fixed-viewport height parity (exact activePane height match with footer/padding & zero height jump)', () => {
  const env = createMockDom();
  env.body.className = ''; // Desktop mode (not mobile-h5-app)
  const host = new env.MockElement('DIV', 'panel-news', 'view-panel');
  const stage = new env.MockElement('SECTION', '', 'news-content-container');
  stage.clientHeight = 520;
  stage.offsetHeight = 520;
  const pAll = new env.MockElement('DIV', 'news-list-container', 'news-list-grid');
  pAll.offsetParent = stage;
  pAll.offsetTop = 0;
  pAll.offsetHeight = 486; // 520 - 34px footer
  pAll.scrollTop = 320;
  pAll.innerHTML = '<article>All</article>';
  const pEvt = new env.MockElement('DIV', 'news-list-pane-event', 'news-list-grid');
  pEvt.offsetParent = stage;
  pEvt.offsetTop = 0;
  pEvt.offsetHeight = 486;
  pEvt.innerHTML = '<article>Event</article>';
  const footer = new env.MockElement('FOOTER', '', 'news-minimal-footer');
  stage.appendChild(pAll);
  stage.appendChild(pEvt);
  stage.appendChild(footer);
  host.appendChild(stage);
  env.body.appendChild(host);

  let current = 'ALL';
  const pager = env.SubtabPager.attachViewPager({
    id: 'desktop-frag-height-test',
    gestureHost: host,
    stageHost: stage,
    fillStageBelowSubnav: true,
    keepOffscreenLaidOut: true,
    prewarmAll: true,
    getTabs: () => ['ALL', 'event'],
    getCurrentTab: () => current,
    getPanel: (t) => (t === 'ALL' ? pAll : pEvt),
    commitTab: (t) => { current = t; }
  });

  // Offscreen fragment stage CSS variable must match activePane.offsetHeight (486px), NOT full stage height (520px) including footer
  assert.strictEqual(stage.style.getPropertyValue('--vp-stage-h'), '486px', `Stage height var must equal exact activePane height (486px), got ${stage.style.getPropertyValue('--vp-stage-h')}`);
  assert(stage.classList.contains('vp-stage-fixed-viewport'), 'Desktop Fragment stage must gain vp-stage-fixed-viewport');
  assert(pEvt.classList.contains('vp-pane-offscreen'), 'Sibling fragment must stay parked offscreen');

  // Click transition ALL -> event must mount peek pane at exact 486px height & preserve pAll.scrollTop independently
  pager.animateTo('ALL', 'event', (aborted) => { if (!aborted) current = 'event'; });
  assert.strictEqual(current, 'event', 'Transition must commit to event');
  assert.strictEqual(pAll.scrollTop, 320, 'Outgoing fragment scrollTop must remain independently preserved');
  assert(pAll.classList.contains('vp-pane-offscreen'), 'Outgoing fragment must park offscreen after commit');

  const stylesCss = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  assert(stylesCss.includes('body:not(.mobile-h5-app) #panel-wiki:not([style*="display: none"])'), 'Desktop Wiki must use fixed-viewport Fragment host');
  assert(stylesCss.includes('body:not(.mobile-h5-app) #panel-box:not([style*="display: none"])'), 'Desktop Box must use fixed-viewport Fragment host');
  assert(!/body:not\(\.mobile-h5-app\) #panel-wiki:not\(\[style\*="display: none"\]\):not\(\[style\*="display:none"\]\),\s*body:not\(\.mobile-h5-app\) #panel-box:not\(\[style\*="display: none"\]\):not\(\[style\*="display:none"\]\),\s*body:not\(\.mobile-h5-app\) #panel-news/.test(stylesCss), 'Desktop News must stay out of the Wiki/Box fixed-viewport host selector');
  assert(stylesCss.includes('body:not(.mobile-h5-app) #panel-news:not([style*="display: none"]):not([style*="display:none"]) {\n  height: auto;\n  max-height: none;'), 'Desktop News must restore whole-page/panel scrolling instead of a locked viewport');
  const h5NewsPanelMatch = stylesCss.match(/\.mobile-h5-app #panel-news:not\(\[style\*="display: none"\]\):not\(\[style\*="display:none"\]\)\s*\{([^}]*)\}/);
  assert(h5NewsPanelMatch && h5NewsPanelMatch[1].includes('overflow-y: auto !important;') && !h5NewsPanelMatch[1].includes('overflow: hidden !important;'), 'Mobile H5 News panel must scroll as a whole page');
  assert(stylesCss.includes('.mobile-h5-app #panel-news > .news-content-container'), 'Mobile H5 News content stage must remain available for fragment swipe');
});

check('18. Regression guards: Lab flex height on tall viewports, hidden-tab resize resync, offscreen overflow isolation, and short-viewport News', () => {
  // 1) Subpixel 1px parity (activePane=671 vs stageHost-paneTop=670) and short-viewport (<240px) clamping
  const env = createMockDom();
  const host = new env.MockElement('DIV', 'panel-box', 'view-panel');
  const stage = new env.MockElement('DIV', '', 'box-main-content');
  stage.clientHeight = 730;
  const pList = new env.MockElement('DIV', 'box-subpanel-list', 'box-subpanel-view');
  pList.offsetParent = stage;
  pList.offsetTop = 60;
  pList.offsetHeight = 671; // +1px subpixel rounding vs 730-60=670
  pList.innerHTML = '<div>List</div>';
  const pLab = new env.MockElement('DIV', 'box-subpanel-lab', 'box-subpanel-view');
  pLab.offsetParent = stage;
  pLab.offsetTop = 60;
  pLab.offsetHeight = 671;
  pLab.innerHTML = '<div>Lab</div>';
  stage.appendChild(pList);
  stage.appendChild(pLab);
  host.appendChild(stage);
  env.body.appendChild(host);

  let cur = 'list';
  const pager = env.SubtabPager.attachViewPager({
    id: 'subpixel-and-short-vp-test',
    gestureHost: host,
    stageHost: stage,
    fillStageBelowSubnav: true,
    keepOffscreenLaidOut: true,
    prewarmAll: true,
    getTabs: () => ['list', 'lab'],
    getCurrentTab: () => cur,
    getPanel: (t) => (t === 'list' ? pList : pLab),
    commitTab: (t) => { cur = t; }
  });
  assert.strictEqual(stage.style.getPropertyValue('--vp-stage-h'), '671px', 'Subpixel +1px activePane height must be preserved cleanly without 1px jitter');

  // Simulate hidden-tab resize to short viewport (stage=160px) and re-entry syncAllFragments()
  host.style.display = 'none';
  stage.clientHeight = 160;
  pList.offsetTop = 0;
  pList.offsetHeight = 160;
  env.SubtabPager.syncAllFragments(); // skipped while hidden
  assert.strictEqual(stage.style.getPropertyValue('--vp-stage-h'), '671px', 'Hidden host should skip sync while display:none');
  host.style.display = 'block';
  env.SubtabPager.syncAllFragments();
  assert.strictEqual(stage.style.getPropertyValue('--vp-stage-h'), '160px', 'Re-shown host must immediately resync to 160px without clamping up to 240px');
  pager.destroy();

  // 2) Source & bundle contract guards
  const boxMainJs = fs.readFileSync(path.join(ROOT, 'js/modules/box/box_main.js'), 'utf8');
  assert(!boxMainJs.includes("subpanelLab.style.setProperty('display', 'block', 'important')"), 'box_main.js must not clobber #box-subpanel-lab CSS flex layout with inline display:block !important');
  const pokedexNavJs = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_nav.js'), 'utf8');
  assert(pokedexNavJs.includes('SubtabPager.syncAllFragments'), 'pokedex_nav.js switchMainTab must resync fragments on main tab re-entry');
  const gesturesJs = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_gestures.js'), 'utf8');
  assert(gesturesJs.includes('canScrollVert') && gesturesJs.includes('#wiki-ingredient-ladder-coordinate'), 'pokedex_gestures.js must support inner ladder/box scrollers and iterate visible lab subpanels');
  const stylesCss = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  assert(stylesCss.includes('.appraisal-lab-seamless-view[data-edit-mode="0"] > .lab-subpanel:not(.vp-pane-offscreen)'), 'Lab subpanel overflow-y:auto must exclude .vp-pane-offscreen');
  const h5NewsListMatch = stylesCss.match(/\.mobile-h5-app #panel-news \.news-list-grid:not\(\.vp-pane-offscreen\)\s*\{([^}]*)\}/);
  assert(h5NewsListMatch && !h5NewsListMatch[1].includes('overflow-y: auto'), 'Mobile News list must not be an independent vertical scroller');
  assert(stylesCss.includes('.mobile-h5-app #panel-news .news-list-grid.vp-pane-offscreen') || stylesCss.includes('#panel-news .news-list-grid.vp-pane-offscreen'), 'News offscreen category fragments must remain parked for swipe');
  assert(stylesCss.includes('@media (max-height: 700px)'), 'Short-viewport News compact calendar media query must be bundled in styles.css');
});

console.log(`\nSubtabPager Suite Result: ${passed} Passed, ${failed} Failed (Total ${passed + failed})\n`);
if (failed > 0) process.exit(1);
