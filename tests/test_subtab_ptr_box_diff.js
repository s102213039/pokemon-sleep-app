#!/usr/bin/env node
/**
 * tests/test_subtab_ptr_box_diff.js
 * =================================
 * Targeted regression suite verifying:
 * 1. Pull-to-Refresh:
 *    - Smooth distance-based reverse retraction when user swipes back UP (no abrupt vanish)
 *    - Immediate retraction & disarming even after over-pulling past bottom
 *    - Strict full-bottom-only trigger (currentPull >= MAX_PULL === 64, ptr-ready visual cue)
 * 2. Box Personal Pokemon List:
 *    - diffPokemonBoxes detects added / updated / removed / reordered / unchanged accurately
 *    - renderBoxTable & renderBoxGrid patch ONLY changed/added/removed DOM nodes (preserving exact node references for unchanged rows/cards!)
 *    - CloudSync.refreshBoxOnView fetches fresh list on view, skips setUserBox when unchanged, patches when changed, preserves local dirty edits
 * 3. Static Tabs Zero-Refetch Guards:
 *    - wiki_sleep_styles.js, recipes_state.js, news_timeline.js reuse session manifest (force=false) and avoid cache-busting no-store
 *    - pokedex_nav.js skips redundant WikiDB.init / switchSubTab on revisit and invokes CloudSync.refreshBoxOnView on Box view
 */
'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const vm = require('vm');
const { createMockPtrEnvironment } = require('./stress_ptr_gestures');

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

async function checkAsync(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err && err.message ? err.message : err}`);
  }
}

function parseTranslateY(transformStr) {
  const m = /translate\([^,]+,\s*([-\d.]+)px\)/.exec(String(transformStr || ''));
  return m ? parseFloat(m[1]) : null;
}

function parseRotateDeg(transformStr) {
  const m = /rotate\(([-\d.]+)deg\)/.exec(String(transformStr || ''));
  return m ? parseFloat(m[1]) : null;
}

/* ─── Minimal DOM supporting keyed node patching (replaceChild/insertBefore/removeChild) ─── */
function createKeyedDomMock() {
  class NodeEl {
    constructor(tag) {
      this.nodeType = 1;
      this.tagName = String(tag || 'DIV').toUpperCase();
      this.children = [];
      this.parentNode = null;
      this.parentElement = null;
      this.attrs = {};
      this.dataset = {};
      this.style = {};
      this._className = '';
      this._innerHTML = '';
      this._listeners = {};
      this.classList = {
        add: (...cls) => {
          const s = new Set(this._className.split(/\s+/).filter(Boolean));
          cls.forEach(c => c && s.add(c));
          this._className = Array.from(s).join(' ');
        },
        remove: (...cls) => {
          const s = new Set(this._className.split(/\s+/).filter(Boolean));
          cls.forEach(c => s.delete(c));
          this._className = Array.from(s).join(' ');
        },
        contains: (c) => this._className.split(/\s+/).includes(c)
      };
    }
    get className() { return this._className; }
    set className(v) { this._className = String(v || ''); }
    get firstElementChild() { return this.children[0] || null; }
    get firstChild() { return this.children[0] || null; }
    setAttribute(k, v) {
      this.attrs[k] = String(v);
      if (k === 'class') this._className = String(v);
      if (k === 'id') this.id = String(v);
      if (k.startsWith('data-')) {
        const camel = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
        this.dataset[camel] = String(v);
      }
    }
    getAttribute(k) { return this.attrs[k] !== undefined ? this.attrs[k] : null; }
    addEventListener(t, fn) {
      if (!this._listeners[t]) this._listeners[t] = [];
      this._listeners[t].push(fn);
    }
    appendChild(child) {
      if (child.parentNode) child.parentNode.removeChild(child);
      child.parentNode = this;
      child.parentElement = this;
      this.children.push(child);
      return child;
    }
    removeChild(child) {
      const idx = this.children.indexOf(child);
      if (idx !== -1) this.children.splice(idx, 1);
      child.parentNode = null;
      child.parentElement = null;
      return child;
    }
    insertBefore(newChild, refChild) {
      if (newChild.parentNode) newChild.parentNode.removeChild(newChild);
      newChild.parentNode = this;
      newChild.parentElement = this;
      if (!refChild) {
        this.children.push(newChild);
      } else {
        const idx = this.children.indexOf(refChild);
        if (idx === -1) this.children.push(newChild);
        else this.children.splice(idx, 0, newChild);
      }
      return newChild;
    }
    replaceChild(newChild, oldChild) {
      if (newChild.parentNode) newChild.parentNode.removeChild(newChild);
      const idx = this.children.indexOf(oldChild);
      if (idx !== -1) {
        oldChild.parentNode = null;
        oldChild.parentElement = null;
        newChild.parentNode = this;
        newChild.parentElement = this;
        this.children[idx] = newChild;
      }
      return oldChild;
    }
    get innerHTML() { return this._innerHTML; }
    set innerHTML(html) {
      this._innerHTML = String(html || '');
      this.children = [];
      const raw = this._innerHTML;
      // Parse table wrapper structure for renderBoxTable
      if (raw.includes('<table') && raw.includes('box-table')) {
        const table = new NodeEl('table');
        table.setAttribute('class', 'pokemon-table box-table');
        const headSigM = /data-box-head-sig="([^"]*)"/.exec(raw);
        if (headSigM) table.setAttribute('data-box-head-sig', headSigM[1]);
        const thead = new NodeEl('thead');
        const headTr = new NodeEl('tr');
        thead.appendChild(headTr);
        const tbody = new NodeEl('tbody');
        const trRe = /<tr\s+([^>]*)>([\s\S]*?)<\/tr>/g;
        const bodySlice = raw.slice(raw.indexOf('<tbody>'));
        let m;
        while ((m = trRe.exec(bodySlice)) !== null) {
          const tr = new NodeEl('tr');
          const uidM = /data-uid="([^"]*)"/.exec(m[1]);
          const sigM = /data-box-sig="([^"]*)"/.exec(m[1]);
          if (uidM) tr.setAttribute('data-uid', uidM[1]);
          if (sigM) tr.setAttribute('data-box-sig', sigM[1]);
          tr._innerHTML = m[2];
          tbody.appendChild(tr);
        }
        table.appendChild(thead);
        table.appendChild(tbody);
        this.appendChild(table);
        return;
      }
      // Parse single <tr> inside temporary <tbody>
      if (this.tagName === 'TBODY' && raw.trim().startsWith('<tr')) {
        const m = /^<tr\s+([^>]*)>([\s\S]*?)<\/tr>$/.exec(raw.trim());
        if (m) {
          const tr = new NodeEl('tr');
          const uidM = /data-uid="([^"]*)"/.exec(m[1]);
          const sigM = /data-box-sig="([^"]*)"/.exec(m[1]);
          if (uidM) tr.setAttribute('data-uid', uidM[1]);
          if (sigM) tr.setAttribute('data-box-sig', sigM[1]);
          tr._innerHTML = m[2];
          this.appendChild(tr);
        }
        return;
      }
      // Parse .box-grid wrapper for renderBoxGrid
      if (raw.includes('class="box-grid"')) {
        const grid = new NodeEl('div');
        grid.setAttribute('class', 'box-grid');
        const cardRe = /<div class="box-card"([^>]*)>/g;
        let m;
        while ((m = cardRe.exec(raw)) !== null) {
          const card = new NodeEl('div');
          card.setAttribute('class', 'box-card');
          const uidM = /data-uid="([^"]*)"/.exec(m[1]);
          const sigM = /data-box-sig="([^"]*)"/.exec(m[1]);
          if (uidM) card.setAttribute('data-uid', uidM[1]);
          if (sigM) card.setAttribute('data-box-sig', sigM[1]);
          grid.appendChild(card);
        }
        this.appendChild(grid);
        return;
      }
      // Parse single .box-card inside temporary <div>
      if (this.tagName === 'DIV' && raw.trim().startsWith('<div class="box-card"')) {
        const m = /^<div class="box-card"([^>]*)>/.exec(raw.trim());
        if (m) {
          const card = new NodeEl('div');
          card.setAttribute('class', 'box-card');
          const uidM = /data-uid="([^"]*)"/.exec(m[1]);
          const sigM = /data-box-sig="([^"]*)"/.exec(m[1]);
          if (uidM) card.setAttribute('data-uid', uidM[1]);
          if (sigM) card.setAttribute('data-box-sig', sigM[1]);
          card._innerHTML = raw;
          this.appendChild(card);
        }
      }
    }
    querySelector(sel) {
      if (sel === 'table.box-table') return this.children.find(c => c.tagName === 'TABLE') || null;
      if (sel === 'tbody') return this.children.find(c => c.tagName === 'TBODY') || null;
      if (sel === 'thead tr') {
        const th = this.children.find(c => c.tagName === 'THEAD');
        return th ? th.children[0] || null : null;
      }
      if (sel.includes('.box-grid')) return this.children.find(c => c.classList.contains('box-grid')) || null;
      return null;
    }
  }
  return { NodeEl };
}

(async () => {
  console.log('\n=== Subtab, PTR Retraction & Box Diff Patch Regression Suite ===');

  /* ─── 1. Pull-to-Refresh Retraction & Full-Bottom Trigger ─── */
  check('1. PTR over-pull then upward swipe smoothly retracts icon by distance & disarms reload', () => {
    const env = createMockPtrEnvironment();
    const list = new env.MockElement('DIV', 'view', 'table-container');
    env.docBody.appendChild(list);

    // Start at Y=100, pull far past bottom stop (Y=240, deltaY=140)
    env.touchStart(list, 100, 100);
    env.touchMove(list, 100, 240);
    assert(env.ptrEl.classList.contains('ptr-active'), 'PTR must be active at bottom');
    assert(env.ptrEl.classList.contains('ptr-ready'), 'PTR must gain ptr-ready at full bottom');
    const bottomY = parseTranslateY(env.ptrEl.style.transform);
    const bottomRot = parseRotateDeg(env.ptrEl.querySelector('.ptr-icon').style.transform);
    assert.strictEqual(bottomY, 20, `Bottom stop translateY must be 20px (64-44), got ${bottomY}`);
    assert.strictEqual(bottomRot, 360, `Bottom stop rotation must be 360deg, got ${bottomRot}`);

    // User changes mind and drags UP 15px (Y=225): must IMMEDIATELY retract & disarm!
    env.touchMove(list, 100, 225);
    assert(env.ptrEl.classList.contains('ptr-active'), 'PTR must stay visibly retracting (not abruptly vanishing) on upward drag');
    assert(!env.ptrEl.classList.contains('ptr-ready'), 'PTR must immediately drop ptr-ready once pulled up from bottom');
    const retractY1 = parseTranslateY(env.ptrEl.style.transform);
    const retractRot1 = parseRotateDeg(env.ptrEl.querySelector('.ptr-icon').style.transform);
    assert(retractY1 < bottomY && retractY1 > -64, `Retracting Y (${retractY1}) must lie smoothly between -64 and ${bottomY}`);
    assert(retractRot1 < bottomRot && retractRot1 > 0, `Retracting rotation (${retractRot1}) must reverse proportionally`);

    // Drag further UP step-by-step across [0, 12) deadzone ramp
    env.touchMove(list, 100, 195);
    const retractY2 = parseTranslateY(env.ptrEl.style.transform);
    const retractRot2 = parseRotateDeg(env.ptrEl.querySelector('.ptr-icon').style.transform);
    assert(retractY2 < retractY1, `Further upward drag must continue retracting Y (${retractY2} < ${retractY1})`);
    assert(retractRot2 < retractRot1, `Further upward drag must continue reversing rotation (${retractRot2} < ${retractRot1})`);

    // Drag near start of pullOriginY (effectiveDeltaY ~ 6px inside 12px ramp)
    env.touchMove(list, 100, 160);
    const retractY3 = parseTranslateY(env.ptrEl.style.transform);
    assert(retractY3 < retractY2 && retractY3 > -64, `Near-top retraction must smoothly interpolate inside [0, 12) ramp toward -64, got ${retractY3}`);

    // Release -> must NOT trigger reload!
    env.touchEnd();
    assert(!env.isReloadTriggered(), 'Releasing after retracting upward from bottom must NOT trigger reload');
  });

  check('2. PTR triggers ONLY at full bottom (not partway), and re-pulling back to bottom re-arms cleanly', () => {
    const env = createMockPtrEnvironment();
    const list = new env.MockElement('DIV', 'view', 'table-container');
    env.docBody.appendChild(list);

    // Pull partway (deltaY = 75px -> currentPull ~ 57 < 64)
    env.touchStart(list, 100, 100);
    env.touchMove(list, 100, 175);
    assert(env.ptrEl.classList.contains('ptr-active'), 'PTR must be active at 75px');
    assert(!env.ptrEl.classList.contains('ptr-ready'), 'PTR must NOT be ready before full bottom');
    env.touchEnd();
    assert(!env.isReloadTriggered(), 'Releasing before full bottom must NOT trigger reload');

    // Pull to bottom -> pull up partway -> pull back down to bottom -> release => MUST trigger!
    env.touchStart(list, 100, 100);
    env.touchMove(list, 100, 220); // bottom
    assert(env.ptrEl.classList.contains('ptr-ready'), 'Should be ready at bottom');
    env.touchMove(list, 100, 190); // retract up 30px
    assert(!env.ptrEl.classList.contains('ptr-ready'), 'Should disarm when retracted up');
    env.touchMove(list, 100, 240); // pull back down to bottom
    assert(env.ptrEl.classList.contains('ptr-ready'), 'Should re-arm when pulled back to bottom');
    env.touchEnd();
    assert(env.isReloadTriggered(), 'Releasing at full bottom must trigger reload');
  });

  /* ─── 2. Box Diff & Keyed DOM Incremental Patching ─── */
  check('3. Box diffPokemonBoxes accurately classifies unchanged, added, updated, removed, and reordered lists', () => {
    const boxModule = require(path.join(ROOT, 'js/modules/box.js'));
    assert.strictEqual(typeof boxModule.diffPokemonBoxes, 'function', 'diffPokemonBoxes must be exported');

    const p1 = { uid: 'u1', name: '皮卡丘', level: 25, nature: '爽朗', ing1: '特選蘋果', subskills: ['樹果數量S'] };
    const p2 = { uid: 'u2', name: '噴火龍', level: 50, nature: '內斂', ing1: '豆製肉', subskills: ['食材機率提升M'] };
    const p3 = { uid: 'u3', name: '妙蛙花', level: 30, nature: '冷靜', ing1: '甜甜蜜', subskills: ['幫手獎勵'] };

    const same = boxModule.diffPokemonBoxes([p1, p2], [{ ...p1 }, { ...p2 }]);
    assert.strictEqual(same.changed, false, 'Identical lists must report changed=false');

    const added = boxModule.diffPokemonBoxes([p1, p2], [p1, p2, p3]);
    assert.strictEqual(added.changed, true);
    assert.deepStrictEqual(added.added, ['u3']);
    assert.deepStrictEqual(added.updated, []);
    assert.deepStrictEqual(added.removed, []);

    const updated = boxModule.diffPokemonBoxes([p1, p2], [p1, { ...p2, level: 55 }]);
    assert.strictEqual(updated.changed, true);
    assert.deepStrictEqual(updated.updated, ['u2']);
    assert.deepStrictEqual(updated.added, []);
    assert.deepStrictEqual(updated.removed, []);

    const removed = boxModule.diffPokemonBoxes([p1, p2], [p2]);
    assert.strictEqual(removed.changed, true);
    assert.deepStrictEqual(removed.removed, ['u1']);

    const reordered = boxModule.diffPokemonBoxes([p1, p2], [p2, p1]);
    assert.strictEqual(reordered.changed, true);
    assert.strictEqual(reordered.orderChanged, true);
  });

  check('4. Box renderBoxTable & renderBoxGrid incrementally patch ONLY changed/added/removed DOM nodes', () => {
    const { NodeEl } = createKeyedDomMock();
    const boxSrc = fs.readFileSync(path.join(ROOT, 'js/modules/box.js'), 'utf8');
    const body = new NodeEl('body');
    const area = new NodeEl('div');
    area.id = 'box-content-area';
    const doc = {
      body,
      createElement: (tag) => new NodeEl(tag),
      getElementById: (id) => (id === 'box-content-area' ? area : null),
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {}
    };
    const win = {
      document: doc,
      localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } },
      addEventListener: () => {},
      I18N: {
        getLanguage: () => 'zh-TW',
        t: (k) => k,
        getPokemonName: (p) => (typeof p === 'string' ? p : (p && (p.name_cn || p.name_en)) || ''),
        getSpecialtyName: (s) => s || '--',
        getNatureName: (n) => n || '',
        getBerryName: (b) => b || '',
        getSubSkillName: (s) => s || '',
        getIngredientName: (i) => i || ''
      }
    };
    const sb = { window: win, document: doc, localStorage: win.localStorage, console, setTimeout: () => 1, clearTimeout: () => {} };
    vm.createContext(sb);
    vm.runInContext(boxSrc, sb);
    const BoxApp = sb.window.PokemonBoxApp;

    const p1 = { uid: 'u1', pokemonId: '25', name: '皮卡丘', level: 25, nature: '爽朗', ing1: '特選蘋果', subskills: ['樹果數量S'], createdAt: 1700000001000, updatedAt: 1700000005000 };
    const p2 = { uid: 'u2', pokemonId: '6', name: '噴火龍', level: 50, nature: '內斂', ing1: '豆製肉', subskills: ['食材機率提升M'], createdAt: 1700000002000 };
    const p3 = { uid: 'u3', pokemonId: '3', name: '妙蛙花', level: 30, nature: '冷靜', ing1: '甜甜蜜', subskills: ['幫手獎勵'], createdAt: 1700000003000 };
    const p4 = { uid: 'u4', pokemonId: '9', name: '水箭龜', level: 40, nature: '溫和', ing1: '哞哞鮮奶', subskills: ['食材機率提升S'], createdAt: 1700000004000 };

    // A. Table mode (Mobile H5)
    body.classList.add('mobile-h5-app');
    BoxApp.setUserBox([p1, p2, p3], true);
    assert.strictEqual(BoxApp.getUserBox()[0].createdAt, 1700000001000, 'setUserBox must preserve createdAt timestamp');
    assert.strictEqual(BoxApp.getUserBox()[0].updatedAt, 1700000005000, 'setUserBox must preserve updatedAt timestamp');
    const table = area.querySelector('table.box-table');
    const tbody = table && table.querySelector('tbody');
    assert(tbody && tbody.children.length === 3, 'Initial table render must mount 3 rows');
    const r1 = tbody.children.find(r => r.getAttribute('data-uid') === 'u1');
    const r2 = tbody.children.find(r => r.getAttribute('data-uid') === 'u2');
    const r3 = tbody.children.find(r => r.getAttribute('data-uid') === 'u3');

    // Inject a stray non-keyed child to verify keyed reconciler cleans it up cleanly
    const stray = new NodeEl('tr');
    tbody.insertBefore(stray, tbody.children[0]);

    // Update u2 level + insert u4 -> u1 and u3 DOM nodes MUST remain identical object references!
    BoxApp.setUserBox([p1, { ...p2, level: 58 }, p3, p4], true);
    assert.strictEqual(tbody.children.length, 4, 'Patched table must have 4 rows and drop stray non-keyed node');
    const r1After = tbody.children.find(r => r.getAttribute('data-uid') === 'u1');
    const r2After = tbody.children.find(r => r.getAttribute('data-uid') === 'u2');
    const r3After = tbody.children.find(r => r.getAttribute('data-uid') === 'u3');
    const r4After = tbody.children.find(r => r.getAttribute('data-uid') === 'u4');
    assert.strictEqual(r1After, r1, 'Unchanged row u1 MUST keep exact same DOM node reference');
    assert.strictEqual(r3After, r3, 'Unchanged row u3 MUST keep exact same DOM node reference');
    assert.notStrictEqual(r2After, r2, 'Modified row u2 MUST be replaced in-place with updated DOM node');
    assert(r4After, 'Newly added row u4 MUST be inserted');

    // Delete u2 -> u1, u3, u4 MUST all keep exact same DOM node references!
    BoxApp.setUserBox([p1, p3, p4], true);
    assert.strictEqual(tbody.children.length, 3, 'Table after delete must have 3 rows');
    assert.strictEqual(tbody.children.find(r => r.getAttribute('data-uid') === 'u1'), r1, 'u1 must stay untouched on delete of u2');
    assert.strictEqual(tbody.children.find(r => r.getAttribute('data-uid') === 'u3'), r3, 'u3 must stay untouched on delete of u2');
    assert.strictEqual(tbody.children.find(r => r.getAttribute('data-uid') === 'u4'), r4After, 'u4 must stay untouched on delete of u2');

    // B. Grid mode (Desktop)
    body.classList.remove('mobile-h5-app');
    area.innerHTML = '';
    BoxApp.renderBoxGrid([p1, p2], area);
    const grid = area.querySelector('.box-grid');
    assert(grid && grid.children.length === 2, 'Initial grid render must mount 2 cards');
    const c1 = grid.children[0];
    const c2 = grid.children[1];
    BoxApp.renderBoxGrid([p1, { ...p2, level: 60 }, p3], area);
    assert.strictEqual(grid.children.length, 3, 'Patched grid must have 3 cards');
    assert.strictEqual(grid.children[0], c1, 'Unchanged card u1 MUST keep exact same DOM node reference in Grid mode');
    assert.notStrictEqual(grid.children[1], c2, 'Modified card u2 MUST be replaced in-place in Grid mode');
  });

  /* ─── 3. CloudSync.refreshBoxOnView Diff & Dirty Protection ─── */
  await checkAsync('5. CloudSync.refreshBoxOnView fetches fresh personal list, skips DOM write when unchanged, updates only on diff, respects dirty edits', async () => {
    const cloudSrc = fs.readFileSync(path.join(ROOT, 'js/core/cloudSync.js'), 'utf8');
    let remotePayload = [{ uid: 'u1', name: '皮卡丘', level: 25 }];
    let remoteUpdatedAt = '2026-12-29T10:00:00.000Z';
    let fetchCount = 0;
    let pushCount = 0;
    let setUserBoxCalls = [];
    let currentLocalMem = [{ uid: 'u1', name: '皮卡丘', level: 25 }];

    const storeMap = {
      PKMSLEEP_USER_BOX_V1: JSON.stringify(currentLocalMem),
      PKMSLEEP_USER_BOX_UPDATED_AT_V1: remoteUpdatedAt
    };
    const mockLS = {
      getItem: (k) => (k in storeMap ? storeMap[k] : null),
      setItem: (k, v) => { storeMap[k] = String(v); },
      removeItem: (k) => { delete storeMap[k]; },
      get length() { return Object.keys(storeMap).length; },
      key: (i) => Object.keys(storeMap)[i] || null
    };
    const mockSupabase = {
      createClient: () => ({
        auth: {
          getSession: async () => ({ data: { session: { user: { id: 'user-1', email: 'u@pkmsleep.internal' } } }, error: null }),
          onAuthStateChange: () => {}
        },
        from: () => ({
          select: () => ({
            eq: () => ({
              maybeSingle: async () => {
                fetchCount++;
                return { data: { box_data: remotePayload, updated_at: remoteUpdatedAt }, error: null };
              }
            })
          }),
          upsert: async () => { pushCount++; return { error: null }; }
        }),
        channel: () => ({ on: function () { return this; }, subscribe: () => ({}) }),
        removeChannel: () => {}
      })
    };
    const win = {
      supabase: mockSupabase,
      localStorage: mockLS,
      addEventListener: () => {},
      PokemonBoxApp: {
        getUserBox: () => currentLocalMem,
        setUserBox: (b, skip) => { setUserBoxCalls.push({ box: b, skip }); currentLocalMem = b; }
      }
    };
    const sb = {
      window: win,
      localStorage: mockLS,
      document: { readyState: 'complete', getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
      console,
      setTimeout: (fn) => { fn(); return 1; },
      clearTimeout: () => {}
    };
    vm.createContext(sb);
    vm.runInContext(cloudSrc, sb);
    await new Promise(r => setImmediate(r)); // let getSession initial sync finish

    const CloudSync = sb.window.CloudSync;
    assert.strictEqual(typeof CloudSync.refreshBoxOnView, 'function', 'CloudSync.refreshBoxOnView must be exported');
    fetchCount = 0;
    setUserBoxCalls = [];

    // Case 1: Remote equals local -> fetches remote, detects NO change, does NOT touch setUserBox!
    const r1 = await CloudSync.refreshBoxOnView({ force: true });
    assert.strictEqual(fetchCount, 1, 'refreshBoxOnView must fetch remote box');
    assert.strictEqual(r1.fetched, true);
    assert.strictEqual(r1.changed, false, 'Identical remote box must report changed=false');
    assert.strictEqual(setUserBoxCalls.length, 0, 'Identical remote box must NOT call setUserBox or disturb UI');

    // Case 2: Remote adds a new Pokemon -> detects change and calls setUserBox(nextBox, true)
    remotePayload = [
      { uid: 'u1', name: '皮卡丘', level: 25 },
      { uid: 'u2', name: '雷丘', level: 50 }
    ];
    remoteUpdatedAt = '2026-12-29T10:05:00.000Z';
    const r2 = await CloudSync.refreshBoxOnView({ force: true });
    assert.strictEqual(r2.fetched, true);
    assert.strictEqual(r2.changed, true, 'Added remote Pokemon must report changed=true');
    assert.strictEqual(setUserBoxCalls.length, 1, 'Changed remote box must call setUserBox once');
    assert.strictEqual(setUserBoxCalls[0].skip, true, 'Remote pull must pass skipCloudPush=true');
    assert.strictEqual(setUserBoxCalls[0].box.length, 2);

    // Case 3: Local dirty edit newer than remote -> preserves local edit and pushes instead of overwriting
    currentLocalMem = [
      { uid: 'u1', name: '皮卡丘', level: 25 },
      { uid: 'u2', name: '雷丘', level: 60 }
    ];
    storeMap.PKMSLEEP_USER_BOX_V1 = JSON.stringify(currentLocalMem);
    storeMap.PKMSLEEP_USER_BOX_DIRTY_V1 = '1';
    storeMap.PKMSLEEP_USER_BOX_UPDATED_AT_V1 = '2026-12-29T10:05:00.000Z';
    pushCount = 0;
    setUserBoxCalls = [];
    const r3 = await CloudSync.refreshBoxOnView({ force: true });
    assert.strictEqual(r3.fetched, true);
    assert.strictEqual(pushCount, 1, 'Unsynced local edit must push to remote rather than being clobbered');
    assert.strictEqual(currentLocalMem[1].level, 60, 'Local edited level 60 must be preserved');

    // Case 4: User intentionally deletes all local Pokemon (empty dirty box) -> refreshBoxOnView must push empty box instead of resurrecting stale remote items!
    currentLocalMem = [];
    storeMap.PKMSLEEP_USER_BOX_V1 = '[]';
    storeMap.PKMSLEEP_USER_BOX_DIRTY_V1 = '1';
    storeMap.PKMSLEEP_USER_BOX_UPDATED_AT_V1 = '2026-12-29T10:05:00.000Z';
    pushCount = 0;
    const r4 = await CloudSync.refreshBoxOnView({ force: true });
    assert.strictEqual(r4.fetched, true);
    assert.strictEqual(pushCount, 1, 'Dirty local empty deletion must push to remote');
    assert.strictEqual(currentLocalMem.length, 0, 'Intentionally deleted local box must not resurrect remote items');
  });

  /* ─── 5. SubtabPager Swipe-to-Click Handoff & Multi-Touch Identifier Isolation ─── */
  check('7. SubtabPager swipe-then-click same/next target & multi-touch finger handoff prevent twitching and teleportation', () => {
    const tabIndSrc = fs.readFileSync(path.join(ROOT, 'js/components/tabIndicator.js'), 'utf8');
    const pagerSrc = fs.readFileSync(path.join(ROOT, 'js/components/subtabPager.js'), 'utf8');
    const timers = [];
    let nowMs = 1000;
    class El {
      constructor(tag, id, cls) {
        this.nodeType = 1; this.tagName = tag; this.id = id || ''; this._cls = new Set((cls || '').split(/\s+/).filter(Boolean));
        this.children = []; this.parentElement = null; this.offsetParent = null; this.offsetLeft = 0; this.offsetTop = 0;
        this.offsetWidth = 390; this.offsetHeight = 600; this.clientWidth = 390; this.clientHeight = 600;
        this._listeners = {}; this.attrs = {}; this._innerHTML = '<div>x</div>';
        this.style = {
          _m: {},
          setProperty(k, v) { this._m[k] = String(v); this[k] = String(v); },
          getPropertyValue(k) { return this._m[k] || this[k] || ''; },
          getPropertyPriority() { return ''; },
          removeProperty(k) { delete this._m[k]; delete this[k]; }
        };
        this.classList = {
          add: (...a) => a.forEach(c => this._cls.add(c)),
          remove: (...a) => a.forEach(c => this._cls.delete(c)),
          contains: (c) => this._cls.has(c),
          toggle: (c, f) => { if (f === undefined ? !this._cls.has(c) : !!f) this._cls.add(c); else this._cls.delete(c); }
        };
      }
      get innerHTML() { return this._innerHTML; }
      set innerHTML(v) { this._innerHTML = String(v); }
      appendChild(c) { c.parentElement = this; this.children.push(c); return c; }
      setAttribute(k, v) { this.attrs[k] = String(v); }
      getAttribute(k) { return this.attrs[k] || null; }
      removeAttribute(k) { delete this.attrs[k]; }
      closest() { return null; }
      querySelector() { return null; }
      querySelectorAll() { return []; }
      addEventListener(t, fn) { (this._listeners[t] = this._listeners[t] || []).push(fn); }
      removeEventListener(t, fn) { if (this._listeners[t]) this._listeners[t] = this._listeners[t].filter(f => f !== fn); }
      dispatch(ev) { (this._listeners[ev.type] || []).slice().forEach(fn => fn(ev)); }
    }
    const body = new El('BODY');
    const host = new El('DIV', 'panel-wiki');
    const stage = new El('DIV', 'stage');
    const tabs = ['t0', 't1', 't2'];
    const panels = {};
    tabs.forEach((id, i) => {
      const p = new El('DIV', `p-${id}`);
      p.offsetParent = stage;
      p.style.display = i === 0 ? '' : 'none';
      stage.appendChild(p);
      panels[id] = p;
    });
    host.appendChild(stage);
    body.appendChild(host);
    const doc = { body, documentElement: body, createElement: (t) => new El(t), getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} };
    const win = { document: doc, innerWidth: 390, innerHeight: 844, performance: { now: () => nowMs }, requestAnimationFrame: (fn) => { fn(nowMs); return 1; }, cancelAnimationFrame: () => {}, addEventListener: () => {} };
    const sb = { window: win, document: doc, performance: win.performance, requestAnimationFrame: win.requestAnimationFrame, cancelAnimationFrame: win.cancelAnimationFrame, setTimeout: (fn) => { timers.push(fn); return timers.length; }, clearTimeout: (id) => { timers[id - 1] = null; }, console };
    vm.createContext(sb);
    vm.runInContext(tabIndSrc, sb);
    vm.runInContext(pagerSrc, sb);

    let current = 't0';
    const committed = [];
    const pager = sb.window.SubtabPager.attachViewPager({
      id: 'mt-handoff',
      gestureHost: host,
      stageHost: stage,
      getTabs: () => tabs,
      getCurrentTab: () => current,
      getPanel: (t) => panels[t],
      commitTab: (t) => { current = t; committed.push(t); tabs.forEach(k => { panels[k].style.display = k === t ? '' : 'none'; }); }
    });

    // A. Swipe t0 -> t1 mid-flight, then click t1 (same target) -> MUST NOT cancel/restart
    host.dispatch({ type: 'touchstart', target: panels.t0, touches: [{ identifier: 1, clientX: 320, clientY: 200 }] });
    nowMs += 20;
    host.dispatch({ type: 'touchmove', target: panels.t0, touches: [{ identifier: 1, clientX: 160, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    host.dispatch({ type: 'touchend', target: panels.t0, touches: [], changedTouches: [{ identifier: 1, clientX: 160, clientY: 200 }] });
    const timersAfterSwipe = timers.length;
    pager.animateTo('t0', 't1', () => { current = 't1'; committed.push('click-t1'); });
    assert.strictEqual(timers.length, timersAfterSwipe, 'Clicking same target mid-swipe must be idempotent (zero restart)');

    // B. Now click t2 BEFORE swipe t0 -> t1 finishes -> MUST settle t1 first, then animate t1 -> t2 (no bounce to t0)
    pager.animateTo('t0', 't2', (aborted) => { if (!aborted) { current = 't2'; committed.push('click-t2'); } });
    assert.strictEqual(committed[0], 't1', 'Clicking t2 mid-swipe to t1 must settle t1 before sliding to t2');
    timers.forEach(fn => { if (typeof fn === 'function') fn(); });
    assert.strictEqual(current, 't2', 'Final tab after swipe->click retarget must be t2');

    // C. Multi-touch finger handoff: Finger 1 drags left (-80px), Finger 2 touches down at x=50, Finger 1 lifts -> gesture MUST finish with Finger 1 instead of teleporting to Finger 2!
    current = 't0';
    tabs.forEach(k => { panels[k].style.display = k === 't0' ? '' : 'none'; });
    timers.length = 0;
    host.dispatch({ type: 'touchstart', target: panels.t0, touches: [{ identifier: 11, clientX: 300, clientY: 200 }] });
    nowMs += 20;
    host.dispatch({ type: 'touchmove', target: panels.t0, touches: [{ identifier: 11, clientX: 250, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    // Finger 2 touches down while Finger 1 stays
    host.dispatch({ type: 'touchstart', target: panels.t0, touches: [{ identifier: 11, clientX: 250, clientY: 200 }, { identifier: 12, clientX: 50, clientY: 200 }] });
    // Finger 1 lifts while Finger 2 remains on screen
    host.dispatch({ type: 'touchend', target: panels.t0, touches: [{ identifier: 12, clientX: 50, clientY: 200 }], changedTouches: [{ identifier: 11, clientX: 250, clientY: 200 }] });
    // Finger 2 moves -> must NOT move panels.t0 by (60 - 300 = -240px)!
    const tBeforeF2 = panels.t0.style.transform;
    host.dispatch({ type: 'touchmove', target: panels.t0, touches: [{ identifier: 12, clientX: 60, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    assert.strictEqual(panels.t0.style.transform, tBeforeF2, 'Secondary finger move after primary finger lift must NOT teleport active pane');
  });

  /* ─── 4. Static Tab Zero-Refetch & Revisit Guards ─── */
  check('6. Static tabs (Wiki, Recipes, News) avoid forced manifest/cache-busting refetches & skip redundant Wiki re-init', () => {
    const sleepStylesSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_sleep_styles.js'), 'utf8');
    const recipesStateSrc = fs.readFileSync(path.join(ROOT, 'js/modules/recipes/recipes_state.js'), 'utf8');
    const newsTimelineSrc = fs.readFileSync(path.join(ROOT, 'js/modules/news/news_timeline.js'), 'utf8');
    const pokedexNavSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_nav.js'), 'utf8');
    const wikiInitSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_render_ratings.js'), 'utf8');

    assert(sleepStylesSrc.includes("checkFileNeedsUpdate('sleep_styles.json', CACHE_KEY_SLEEP_STYLES_JSON, false)"), 'wiki_sleep_styles must reuse session manifest (force=false)');
    assert(!sleepStylesSrc.includes("cache: 'no-store'"), 'wiki_sleep_styles must not bypass cache with no-store');
    assert(recipesStateSrc.includes('setTimeout(() => runSyncCheck(false), 1800)'), 'recipes_state must reuse session manifest on startup check');
    assert(newsTimelineSrc.includes("checkFileNeedsUpdate('news.json', CACHE_KEY_NEWS_JSON, false)"), 'news_timeline must reuse session manifest (force=false)');
    assert(pokedexNavSrc.includes('window.CloudSync.refreshBoxOnView()'), 'pokedex_nav must trigger refreshBoxOnView on Box tab view');
    assert(pokedexNavSrc.includes('!wikiWasInit && window.WikiDB'), 'pokedex_nav must skip redundant WikiDB.init when Wiki is already initialized');
    assert(wikiInitSrc.includes('if (alreadyRendered) {\n      bindWikiFloatingFabs();\n      return;'), 'WikiDB.init must short-circuit cleanly when already rendered');
  });

  /* ─── 5. Android ViewPager2 Velocity-Matched Swipe Settling ─── */
  check('8. SubtabPager velocity-matched settling adapts duration & C1 easing to fast/slow gestures and honors reverse-flick cancel', () => {
    const pagerSrc = fs.readFileSync(path.join(ROOT, 'js/components/subtabPager.js'), 'utf8');
    const indSrc = fs.readFileSync(path.join(ROOT, 'js/components/tabIndicator.js'), 'utf8');
    const timers = [];
    let nowMs = 5000;
    function makeEl(id) {
      const listeners = {};
      return {
        id, clientWidth: 390, clientHeight: 700, offsetWidth: 390, offsetHeight: 700, offsetTop: 0, offsetLeft: 0,
        isConnected: true, style: { display: '', transform: '', transition: '', removeProperty(k) { delete this[k]; }, setProperty(k, v) { this[k] = v; }, getPropertyValue(k) { return this[k] || ''; } },
        classList: { _s: new Set(), add(...a) { a.forEach(x => this._s.add(x)); }, remove(...a) { a.forEach(x => this._s.delete(x)); }, contains(x) { return this._s.has(x); }, toggle(x, f) { f ? this._s.add(x) : this._s.delete(x); } },
        getBoundingClientRect() { return { top: 0, left: 0, width: 390, height: 700 }; },
        querySelectorAll() { return []; }, querySelector() { return null; }, closest() { return null; },
        setAttribute() {}, removeAttribute() {},
        addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
        removeEventListener(ev, fn) { listeners[ev] = (listeners[ev] || []).filter(f => f !== fn); },
        dispatch(ev) { (listeners[ev.type] || []).slice().forEach(fn => fn(ev)); }
      };
    }
    const sandbox = {
      window: { innerWidth: 390, innerHeight: 700, matchMedia: () => ({ matches: false }), addEventListener() {}, scrollY: 0 },
      document: { body: { classList: { contains: () => false, add() {}, remove() {} } }, addEventListener() {}, querySelector: () => null, getElementById: () => null },
      performance: { now: () => nowMs },
      setTimeout: (fn) => { timers.push(fn); return timers.length; },
      clearTimeout: () => {},
      requestAnimationFrame: (fn) => { fn(nowMs); return 1; },
      cancelAnimationFrame: () => {},
      console
    };
    sandbox.window.window = sandbox.window;
    sandbox.window.document = sandbox.document;
    sandbox.window.performance = sandbox.performance;
    sandbox.globalThis = sandbox;
    const ctx = vm.createContext(sandbox);
    vm.runInContext(indSrc, ctx);
    vm.runInContext(pagerSrc, ctx);

    const helpers = sandbox.window.TabIndicator._helpers;
    assert(typeof helpers.computeSwipeVelocity === 'function', 'computeSwipeVelocity helper must be exposed');
    assert(typeof helpers.computeSettleAnimation === 'function', 'computeSettleAnimation helper must be exposed');

    // A. Lift-jitter immunity: fast flick followed by 2ms 0px thumb-lift noise preserves fast velocity
    const vFastWithJitter = helpers.computeSwipeVelocity([
      { x: 320, t: 100 }, { x: 270, t: 116 }, { x: 215, t: 132 }, { x: 160, t: 148 }, { x: 160, t: 150 }
    ], 150);
    assert(vFastWithJitter < -2.5, `Fast flick with lift jitter must stay fast, got ${vFastWithJitter.toFixed(2)}`);

    // B. Stationary pause >= 45ms before release zeroes out residual velocity
    const vHeldStill = helpers.computeSwipeVelocity([
      { x: 320, t: 100 }, { x: 200, t: 130 }, { x: 200, t: 190 }
    ], 190);
    assert.strictEqual(vHeldStill, 0, 'Holding finger still before lifting must zero out fling momentum');

    // C. Settle duration scales inversely with finger speed and shrinks cleanly on short remaining distance
    const settleFast = helpers.computeSettleAnimation(260, 390, 3.2, true);
    const settleMedium = helpers.computeSettleAnimation(260, 390, 1.4, true);
    const settleSlow = helpers.computeSettleAnimation(260, 390, 0.25, true);
    const settleAlmostDone = helpers.computeSettleAnimation(45, 390, 0.4, true);
    assert(settleFast.duration < settleMedium.duration && settleMedium.duration < settleSlow.duration,
      `Duration must scale smoothly with finger speed (fast=${settleFast.duration}, med=${settleMedium.duration}, slow=${settleSlow.duration})`);
    assert(settleFast.duration <= 150, `Fast flick settle must be crisp (<=150ms), got ${settleFast.duration}`);
    assert(settleAlmostDone.duration <= 110, `Short remaining drag must finish quickly (<=110ms), got ${settleAlmostDone.duration}`);
    assert(/^cubic-bezier\(0\.\d{3}, 0\.\d{3}, 0\.\d{3}, 1\)$/.test(settleFast.easing), `Expected valid ease-out bezier, got ${settleFast.easing}`);

    // D. Live pager gesture test: fast flick vs slow drag produce distinct transition durations, and reverse-flick cancels commit
    const host = makeEl('panel-vel');
    const stage = makeEl('stage-vel');
    const tabs = ['a', 'b', 'c'];
    const panels = { a: makeEl('pa'), b: makeEl('pb'), c: makeEl('pc') };
    panels.b.style.display = 'none';
    panels.c.style.display = 'none';
    let current = 'a';
    sandbox.window.SubtabPager.attachViewPager({
      id: 'vel-pager', gestureHost: host, stageHost: stage,
      getTabs: () => tabs, getCurrentTab: () => current, getPanel: (t) => panels[t],
      commitTab: (t) => { current = t; tabs.forEach(k => { panels[k].style.display = k === t ? '' : 'none'; }); }
    });

    // D1. Fast flick a -> b
    host.dispatch({ type: 'touchstart', target: panels.a, touches: [{ identifier: 1, clientX: 330, clientY: 200 }] });
    nowMs += 16;
    host.dispatch({ type: 'touchmove', target: panels.a, touches: [{ identifier: 1, clientX: 270, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    nowMs += 16;
    host.dispatch({ type: 'touchmove', target: panels.a, touches: [{ identifier: 1, clientX: 210, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    host.dispatch({ type: 'touchend', target: panels.a, touches: [], changedTouches: [{ identifier: 1, clientX: 210, clientY: 200 }] });
    const fastMatch = String(panels.b.style.transition || '').match(/(\d+)ms/);
    const fastMs = fastMatch ? parseInt(fastMatch[1], 10) : 999;
    timers.splice(0).forEach(fn => fn());
    assert.strictEqual(current, 'b', 'Fast flick must commit a -> b');

    // D2. Slow deliberate drag b -> c (past 30% width, slow speed)
    host.dispatch({ type: 'touchstart', target: panels.b, touches: [{ identifier: 2, clientX: 330, clientY: 200 }] });
    nowMs += 120;
    host.dispatch({ type: 'touchmove', target: panels.b, touches: [{ identifier: 2, clientX: 260, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    nowMs += 120;
    host.dispatch({ type: 'touchmove', target: panels.b, touches: [{ identifier: 2, clientX: 210, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    host.dispatch({ type: 'touchend', target: panels.b, touches: [], changedTouches: [{ identifier: 2, clientX: 210, clientY: 200 }] });
    const slowMatch = String(panels.c.style.transition || '').match(/(\d+)ms/);
    const slowMs = slowMatch ? parseInt(slowMatch[1], 10) : 0;
    timers.splice(0).forEach(fn => fn());
    assert.strictEqual(current, 'c', 'Slow drag past threshold must commit b -> c');
    assert(fastMs < slowMs - 80, `Fast flick (${fastMs}ms) must settle significantly faster than slow drag (${slowMs}ms) for same remaining distance`);

    // D3. Reverse-flick cancel: drag right >25% toward b, then whip back left -> must snap back to c!
    host.dispatch({ type: 'touchstart', target: panels.c, touches: [{ identifier: 3, clientX: 60, clientY: 200 }] });
    nowMs += 60;
    host.dispatch({ type: 'touchmove', target: panels.c, touches: [{ identifier: 3, clientX: 210, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    nowMs += 20;
    host.dispatch({ type: 'touchmove', target: panels.c, touches: [{ identifier: 3, clientX: 165, clientY: 200 }], cancelable: true, preventDefault() {}, stopPropagation() {} });
    host.dispatch({ type: 'touchend', target: panels.c, touches: [], changedTouches: [{ identifier: 3, clientX: 165, clientY: 200 }] });
    timers.splice(0).forEach(fn => fn());
    assert.strictEqual(current, 'c', 'Reverse flick back toward origin must cancel commit and snap back to c');
  });

  console.log(`\nSubtab/PTR/BoxDiff Suite Result: ${passed} Passed, ${failed} Failed (Total ${passed + failed})\n`);
  if (failed > 0) process.exit(1);
})();
