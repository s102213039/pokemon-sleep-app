/**
 * Instant Full-App Language Switching Regression Test Suite
 * Verifies zh-TW -> en-US -> zh-CN -> zh-TW instant updates WITHOUT reload
 * across Pokedex, Recipes, Wiki (Ingredient + Skill Ladders + Mobile H5 portaled overlays),
 * Box, News, CloudSync, and Static/Hydrated HTML Shells.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err && err.stack ? err.stack.split('\n').slice(0, 4).join('\n         ') : err}`);
  }
}

function createEl(tag, id = '', className = '') {
  const attrs = new Map();
  const listeners = new Map();
  const children = [];
  const classSet = new Set(className ? className.split(/\s+/).filter(Boolean) : []);
  const el = {
    tagName: String(tag || 'div').toUpperCase(),
    id,
    style: {},
    dataset: {},
    value: '',
    checked: false,
    title: '',
    parentNode: null,
    parentElement: null,
    children,
    _innerHTML: '',
    _textContent: '',
    get className() { return Array.from(classSet).join(' '); },
    set className(v) {
      classSet.clear();
      String(v || '').split(/\s+/).filter(Boolean).forEach(c => classSet.add(c));
    },
    classList: {
      add(...cs) { cs.forEach(c => c && classSet.add(c)); },
      remove(...cs) { cs.forEach(c => classSet.delete(c)); },
      contains(c) { return classSet.has(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (classSet.has(c)) { classSet.delete(c); return false; }
          classSet.add(c); return true;
        }
        if (force) classSet.add(c); else classSet.delete(c);
        return !!force;
      }
    },
    get firstChild() { return children[0] || (this._innerHTML ? { nodeType: 1 } : null); },
    get innerHTML() { return this._innerHTML; },
    set innerHTML(v) { this._innerHTML = String(v == null ? '' : v); },
    get textContent() { return this._textContent || this._innerHTML.replace(/<[^>]+>/g, ''); },
    set textContent(v) { this._textContent = String(v == null ? '' : v); this._innerHTML = this._textContent; },
    getAttribute(k) {
      if (k === 'id') return this.id || null;
      if (k === 'title') return this.title || attrs.get(k) || null;
      return attrs.has(k) ? attrs.get(k) : null;
    },
    setAttribute(k, v) {
      if (k === 'id') this.id = String(v);
      else if (k === 'title') this.title = String(v);
      else attrs.set(k, String(v));
    },
    removeAttribute(k) { attrs.delete(k); },
    addEventListener(ev, fn) {
      if (!listeners.has(ev)) listeners.set(ev, []);
      listeners.get(ev).push(fn);
    },
    dispatchEvent(ev) {
      const list = listeners.get(ev && ev.type) || [];
      list.forEach(fn => fn(ev));
      return true;
    },
    appendChild(child) {
      if (child.parentNode && child.parentNode !== this) {
        child.parentNode.removeChild(child);
      }
      child.parentNode = this;
      child.parentElement = this;
      children.push(child);
      return child;
    },
    prepend(child) {
      if (child.parentNode && child.parentNode !== this) {
        child.parentNode.removeChild(child);
      }
      child.parentNode = this;
      child.parentElement = this;
      children.unshift(child);
      return child;
    },
    insertBefore(child, ref) {
      if (child.parentNode && child.parentNode !== this) {
        child.parentNode.removeChild(child);
      }
      child.parentNode = this;
      child.parentElement = this;
      const idx = children.indexOf(ref);
      if (idx === -1) children.push(child);
      else children.splice(idx, 0, child);
      return child;
    },
    removeChild(child) {
      const idx = children.indexOf(child);
      if (idx !== -1) children.splice(idx, 1);
      child.parentNode = null;
      child.parentElement = null;
      return child;
    },
    remove() {
      if (this.parentNode) this.parentNode.removeChild(this);
    },
    contains(node) {
      if (!node) return false;
      if (node === this) return true;
      for (const c of children) {
        if (c === node || (c.contains && c.contains(node))) return true;
      }
      return false;
    },
    closest() { return null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    focus() {}
  };
  el.style.removeProperty = (p) => { delete el.style[p]; };
  el.style.setProperty = (p, v) => { el.style[p] = v; };
  return el;
}

function createMockEnv(isMobileH5 = false) {
  const byId = new Map();
  const allEls = [];
  const docListeners = new Map();
  const winListeners = new Map();
  const storage = new Map();

  const body = createEl('body', '', isMobileH5 ? 'mobile-h5-app' : '');
  const docEl = createEl('html');

  function register(el) {
    allEls.push(el);
    if (el.id) byId.set(el.id, el);
    return el;
  }

  function addEl(tag, id, cls, parent = body) {
    const el = register(createEl(tag, id, cls));
    parent.appendChild(el);
    return el;
  }

  // Build core DOM structure needed across modules
  const panelPokemon = addEl('section', 'panel-pokemon');
  const dexSidebar = addEl('aside', 'pokemon-filter-sidebar', 'pokemon-filter-sidebar', panelPokemon);
  addEl('button', 'sidebar-bookmark-handle', 'sidebar-bookmark-handle', dexSidebar);
  addEl('div', 'type-filter-tags', '', dexSidebar);
  addEl('div', 'specialty-filter-tags', '', dexSidebar);
  addEl('div', 'berry-filter-tags', '', dexSidebar);
  addEl('div', 'ingredient-filter-tags', '', dexSidebar);
  addEl('div', 'skill-filter-tags', '', dexSidebar);
  addEl('div', 'content-area', '', panelPokemon);
  addEl('div', 'result-count', '', panelPokemon);

  const panelRecipes = addEl('section', 'panel-recipes');
  const recSidebar = addEl('aside', 'recipe-filter-sidebar', 'recipe-filter-sidebar', panelRecipes);
  const recScroll = addEl('div', 'recipe-sidebar-scroll', 'sidebar-scrollable-content', recSidebar);
  addEl('div', 'recipe-cat-section', 'sidebar-section', recScroll);
  addEl('button', 'recipe-sidebar-bookmark-handle', 'sidebar-bookmark-handle', recSidebar);
  addEl('div', 'category-filter-tags', '', recSidebar);
  addEl('div', 'ingredient-picker-tags', '', recSidebar);
  addEl('div', 'excluded-ingredient-picker-tags', '', recSidebar);
  addEl('input', 'pot-expansion-slider', '', recSidebar);
  addEl('span', 'pot-expansion-badge', '', recSidebar);
  addEl('div', 'recipe-content-area', '', panelRecipes);
  addEl('div', 'recipe-count-badge', '', panelRecipes);

  const panelWiki = addEl('section', 'panel-wiki');

  const panelBox = addEl('section', 'panel-box');
  const boxSidebar = addEl('aside', 'box-filter-sidebar', 'box-filter-sidebar', panelBox);
  addEl('button', 'box-sidebar-bookmark-handle', 'sidebar-bookmark-handle', boxSidebar);
  addEl('div', 'box-specialty-filter-tags', '', boxSidebar);
  addEl('div', 'box-berry-filter-tags', '', boxSidebar);
  addEl('div', 'box-ingredient-pkm-filter-tags', '', boxSidebar);
  addEl('div', 'box-skill-filter-tags', '', boxSidebar);
  addEl('div', 'box-content-area', '', panelBox);
  addEl('div', 'box-auth-overlay', '', panelBox);

  const panelNews = addEl('section', 'panel-news');
  addEl('div', 'news-category-tags', '', panelNews);
  addEl('div', 'news-list-container', '', panelNews);
  addEl('div', 'news-count-badge', '', panelNews);
  addEl('div', 'news-event-timeline', '', panelNews);

  // Header auth & Settings lang buttons
  addEl('button', 'header-cloud-auth-btn', 'is-guest');
  addEl('button', 'mobile-header-auth-btn', 'is-guest');
  const btnZh = addEl('button', 'lang-btn-zh', 'lang-btn active');
  btnZh.setAttribute('data-lang-val', 'zh-TW');
  const btnCn = addEl('button', 'lang-btn-zh-cn', 'lang-btn');
  btnCn.setAttribute('data-lang-val', 'zh-CN');
  const btnEn = addEl('button', 'lang-btn-en', 'lang-btn');
  btnEn.setAttribute('data-lang-val', 'en-US');

  // Dynamic select with data-i18n options
  const potSel = addEl('select', 'pot-filter-select');
  const opt0 = createEl('option');
  opt0.value = '0';
  opt0.setAttribute('data-i18n', 'recipe.all');
  opt0.textContent = '全部';
  potSel.appendChild(opt0);
  register(opt0);

  const document = {
    readyState: 'complete',
    documentElement: docEl,
    body,
    createElement(tag) { return register(createEl(tag)); },
    getElementById(id) {
      if (byId.has(id)) {
        const el = byId.get(id);
        if (el && el.parentNode) return el;
      }
      return allEls.find(e => e.id === id && e.parentNode) || null;
    },
    querySelector(sel) {
      if (sel === '#recipe-filter-sidebar .sidebar-scrollable-content') return recScroll;
      if (sel === '.mobile-h5-app') return isMobileH5 ? body : null;
      if (sel.startsWith('#')) return this.getElementById(sel.slice(1));
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '[data-i18n]') return allEls.filter(e => e.getAttribute('data-i18n'));
      if (sel === '[data-i18n-html]') return allEls.filter(e => e.getAttribute('data-i18n-html'));
      if (sel === '[data-i18n-placeholder]') return allEls.filter(e => e.getAttribute('data-i18n-placeholder'));
      if (sel === '[data-i18n-title]') return allEls.filter(e => e.getAttribute('data-i18n-title'));
      if (sel === '[data-i18n-aria]') return allEls.filter(e => e.getAttribute('data-i18n-aria'));
      if (sel === '.search-filtering-badge') return [];
      if (sel === '.lang-btn[data-lang-val]') return [btnZh, btnCn, btnEn];
      if (sel === 'select') return [potSel];
      const idM = sel.match(/^\[id="([^"]+)"\]$/);
      if (idM) return allEls.filter(e => e.id === idM[1] && e.parentNode);
      return [];
    },
    addEventListener(ev, fn) {
      if (!docListeners.has(ev)) docListeners.set(ev, []);
      docListeners.get(ev).push(fn);
    },
    dispatchEvent(ev) {
      const list = docListeners.get(ev && ev.type) || [];
      list.forEach(fn => fn(ev));
      return true;
    }
  };

  recSidebar.querySelector = (sel) => (sel === '.sidebar-scrollable-content' ? recScroll : null);
  recScroll.querySelector = (sel) => (sel === '.sidebar-section' ? byId.get('recipe-cat-section') : null);

  const windowObj = {
    document,
    innerWidth: isMobileH5 ? 390 : 1440,
    location: { pathname: isMobileH5 ? '/app/' : '/', hash: '' },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k)
    },
    CustomEvent: function CustomEvent(type, init) {
      this.type = type;
      this.detail = init && init.detail;
    },
    Event: function Event(type) { this.type = type; },
    addEventListener(ev, fn) {
      if (!winListeners.has(ev)) winListeners.set(ev, []);
      winListeners.get(ev).push(fn);
    },
    dispatchEvent(ev) {
      const list = winListeners.get(ev && ev.type) || [];
      list.forEach(fn => fn(ev));
      return true;
    },
    requestAnimationFrame: (fn) => setTimeout(fn, 0),
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval: () => {},
    console
  };
  windowObj.window = windowObj;
  windowObj.globalThis = windowObj;

  const sandbox = vm.createContext(windowObj);

  function loadScript(relPath) {
    const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    vm.runInContext(code, sandbox, { filename: relPath });
  }

  return { sandbox, window: windowObj, document, byId, addEl, register, loadScript };
}

console.log('=== Instant Full-App Language Switch Suite ===');

runTest('1. Source audit: zero stale I18N.getLang() calls in js/modules/', () => {
  const dirs = ['pokedex', 'recipes', 'wiki', 'box', 'lab', 'news'];
  const offenders = [];
  for (const d of dirs) {
    const fullDir = path.join(ROOT, 'js', 'modules', d);
    for (const f of fs.readdirSync(fullDir)) {
      if (!f.endsWith('.js')) continue;
      const txt = fs.readFileSync(path.join(fullDir, f), 'utf8');
      // Only allow fallback after getLanguage check; disallow primary getLang without getLanguage
      const lines = txt.split('\n');
      lines.forEach((line, idx) => {
        if (line.includes('I18N.getLang') && !line.includes('I18N.getLanguage')) {
          offenders.push(`${d}/${f}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
  }
  assert.strictEqual(offenders.length, 0, 'Found stale I18N.getLang() calls:\n' + offenders.join('\n'));
});

runTest('2. Core I18N API: getLanguage / getLang / currentLang + lang-btn active + select sync-ui', () => {
  const env = createMockEnv(false);
  env.loadScript('js/core/i18n.js');
  const I18N = env.window.I18N;
  assert.strictEqual(typeof I18N.getLanguage, 'function');
  assert.strictEqual(typeof I18N.getLang, 'function');

  let syncUiFired = 0;
  env.byId.get('pot-filter-select').addEventListener('sync-ui', () => { syncUiFired++; });

  I18N.setLanguage('en-US');
  assert.strictEqual(I18N.getLanguage(), 'en-US');
  assert.strictEqual(I18N.getLang(), 'en-US');
  assert.strictEqual(I18N.currentLang, 'en-US');
  assert.strictEqual(env.byId.get('lang-btn-en').classList.contains('active'), true);
  assert.strictEqual(env.byId.get('lang-btn-zh').classList.contains('active'), false);
  assert.ok(syncUiFired >= 1, 'select sync-ui event must fire on language switch');
  assert.ok(!/[\u4e00-\u9fff]/.test(env.byId.get('pot-filter-select').children[0].textContent), 'pot-filter-select option must be English');

  I18N.setLanguage('zh-CN');
  assert.strictEqual(I18N.getLanguage(), 'zh-CN');
  assert.strictEqual(env.byId.get('lang-btn-zh-cn').classList.contains('active'), true);

  I18N.setLanguage('zh-TW');
  assert.strictEqual(I18N.getLanguage(), 'zh-TW');
  assert.strictEqual(env.byId.get('lang-btn-zh').classList.contains('active'), true);
});

function extractVisibleTextAndAttrs(html) {
  const noComments = String(html || '').replace(/<!--[\s\S]*?-->/g, '');
  const attrValues = [];
  const attrRe = /\b(?:title|placeholder|aria-label|alt)="([^"]*)"/g;
  let m;
  while ((m = attrRe.exec(noComments)) !== null) {
    attrValues.push(m[1]);
  }
  const textOnly = noComments.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return `${textOnly} ${attrValues.join(' ')}`.trim();
}

runTest('3. CloudSync header auth buttons + Box guest offline link update immediately on setLanguage()', () => {
  const env = createMockEnv(false);
  env.loadScript('js/core/i18n.js');
  const hydratedGuestHtml = env.byId.get('box-auth-overlay').innerHTML;
  assert.ok(hydratedGuestHtml.includes('data-i18n="cloud.ui_prompt_guest"'), 'Hydrated box-auth-guest-link must have data-i18n');

  env.loadScript('js/core/cloudSync.js');
  const I18N = env.window.I18N;

  I18N.setLanguage('en-US');
  const headerBtn = env.byId.get('header-cloud-auth-btn');
  const mobileBtn = env.byId.get('mobile-header-auth-btn');
  const overlayVisibleEn = extractVisibleTextAndAttrs(env.byId.get('box-auth-overlay').innerHTML);
  assert.ok(!/[\u4e00-\u9fff]/.test(extractVisibleTextAndAttrs(headerBtn.innerHTML)), `header-cloud-auth-btn should be English, got: ${headerBtn.innerHTML}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(headerBtn.title), `header-cloud-auth-btn title should be English, got: ${headerBtn.title}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(mobileBtn.title), `mobile-header-auth-btn title should be English, got: ${mobileBtn.title}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(overlayVisibleEn), `box-auth-overlay should be English, got: ${overlayVisibleEn}`);

  I18N.setLanguage('zh-TW');
  assert.ok(/[\u4e00-\u9fff]/.test(extractVisibleTextAndAttrs(headerBtn.innerHTML)), 'header-cloud-auth-btn should switch back to zh-TW');
});

runTest('4. Wiki Ingredient & Skill Ladder sidebars + Mobile H5 portaled overlays update immediately on setLanguage()', () => {
  const env = createMockEnv(true); // Mobile H5!
  env.loadScript('js/core/gameConfig.js');
  env.loadScript('js/core/i18n.js');
  env.loadScript('js/data/items.js');
  env.loadScript('js/data/ladder_data.js');
  env.loadScript('js/modules/wiki.js');

  const I18N = env.window.I18N;
  const WikiDB = env.window.WikiDB;
  const wikiPanel = env.byId.get('panel-wiki');
  wikiPanel.style.display = 'block';

  // Initial render in zh-TW
  WikiDB.renderWikiLayout(wikiPanel);
  assert.ok(extractVisibleTextAndAttrs(wikiPanel.innerHTML).includes('篩選器'), 'Initial wiki layout should be zh-TW');

  // Simulate Mobile H5 portalMobileOverlays having moved stale zh-TW sidebars onto document.body
  const staleLadderSidebar = env.addEl('aside', 'ladder-filter-sidebar', 'pokemon-filter-sidebar ladder-fixed-sidebar');
  staleLadderSidebar.innerHTML = '<span>篩選器 舊中文殘留</span>';
  staleLadderSidebar.style.display = 'flex';
  const staleSkillSidebar = env.addEl('aside', 'skill-ladder-filter-sidebar', 'pokemon-filter-sidebar ladder-fixed-sidebar');
  staleSkillSidebar.innerHTML = '<span>篩選器 舊技能中文殘留</span>';
  staleSkillSidebar.style.display = 'flex';

  // Switch to en-US WITHOUT reload
  I18N.setLanguage('en-US');
  assert.strictEqual(staleLadderSidebar.parentNode, null, 'Stale portaled zh-TW ladder-filter-sidebar must be removed from document.body');
  assert.strictEqual(staleSkillSidebar.parentNode, null, 'Stale portaled zh-TW skill-ladder-filter-sidebar must be removed from document.body');
  const wikiVisibleEn = extractVisibleTextAndAttrs(wikiPanel.innerHTML);
  assert.ok(!wikiVisibleEn.includes('篩選器'), 'Wiki layout visible text must not contain zh-TW 篩選器 in en-US');
  assert.ok(!wikiVisibleEn.includes('天梯軌道排序'), 'Wiki ladder sidebar must not contain zh-TW in en-US');
  assert.ok(!wikiVisibleEn.includes('副技能補正模擬'), 'Wiki skill ladder sidebar must not contain zh-TW in en-US');

  // Verify Skill Ladder coordinate render does not hit stale cache
  const skillHtmlEn = extractVisibleTextAndAttrs(WikiDB.renderSkillCoordinateLadder());
  assert.ok(!skillHtmlEn.includes('技能型'), 'Skill ladder coordinate HTML must be English in en-US');

  // Switch to zh-CN
  I18N.setLanguage('zh-CN');
  assert.ok(extractVisibleTextAndAttrs(wikiPanel.innerHTML).includes('筛选器'), 'Wiki layout should switch to zh-CN');

  // Switch back to zh-TW
  I18N.setLanguage('zh-TW');
  assert.ok(extractVisibleTextAndAttrs(wikiPanel.innerHTML).includes('篩選器'), 'Wiki layout should switch back to zh-TW');
});

runTest('5. Box filter sidebar (Specialty, Berry, Ingredient, Skill, Quick Chips, Handle) updates immediately on setLanguage()', () => {
  const env = createMockEnv(false);
  env.loadScript('js/core/gameConfig.js');
  env.loadScript('js/core/i18n.js');
  env.loadScript('js/modules/box.js');

  const I18N = env.window.I18N;
  const BoxApp = env.window.PokemonBoxApp;
  BoxApp.initBoxFilters();
  BoxApp.renderBox();

  assert.ok(extractVisibleTextAndAttrs(env.byId.get('box-specialty-filter-tags').innerHTML).includes('樹果'), 'Initial Box specialty buttons should be zh-TW');

  I18N.setLanguage('en-US');
  const specEn = extractVisibleTextAndAttrs(env.byId.get('box-specialty-filter-tags').innerHTML);
  const berryEn = extractVisibleTextAndAttrs(env.byId.get('box-berry-filter-tags').innerHTML);
  const skillEn = extractVisibleTextAndAttrs(env.byId.get('box-skill-filter-tags').innerHTML);
  const handleEn = env.byId.get('box-sidebar-bookmark-handle').title;
  const contentEn = extractVisibleTextAndAttrs(env.byId.get('box-content-area').innerHTML);

  assert.ok(!/[\u4e00-\u9fff]/.test(specEn), `Box specialty buttons must be English, got: ${specEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(berryEn), `Box berry buttons must be English, got: ${berryEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(skillEn), `Box skill buttons must be English, got: ${skillEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(handleEn), `Box bookmark handle title must be English, got: ${handleEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(contentEn), `Box content must be English, got: ${contentEn}`);

  I18N.setLanguage('zh-CN');
  assert.ok(extractVisibleTextAndAttrs(env.byId.get('box-specialty-filter-tags').innerHTML).includes('树果'), 'Box specialty buttons should switch to zh-CN');

  I18N.setLanguage('zh-TW');
  assert.ok(extractVisibleTextAndAttrs(env.byId.get('box-specialty-filter-tags').innerHTML).includes('樹果'), 'Box specialty buttons should switch back to zh-TW');
});

runTest('6. Recipes filter sidebar (Categories, Ingredient Pickers, Pantry, Pot Badge, Table) updates immediately on setLanguage()', () => {
  const env = createMockEnv(false);
  env.loadScript('js/core/gameConfig.js');
  env.loadScript('js/core/i18n.js');
  env.loadScript('js/modules/recipes.js');

  const I18N = env.window.I18N;
  const RecipesApp = env.window.RecipesApp;
  const sampleRecipes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/recipes.json'), 'utf8')).slice(0, 5);
  RecipesApp.queryRecipes({ recipes: sampleRecipes });
  RecipesApp.render(true);

  assert.ok(extractVisibleTextAndAttrs(env.byId.get('category-filter-tags').innerHTML).includes('咖哩'), 'Initial Recipes category tags should be zh-TW');

  I18N.setLanguage('en-US');
  const catEn = extractVisibleTextAndAttrs(env.byId.get('category-filter-tags').innerHTML);
  const ingEn = extractVisibleTextAndAttrs(env.byId.get('ingredient-picker-tags').innerHTML);
  const excEn = extractVisibleTextAndAttrs(env.byId.get('excluded-ingredient-picker-tags').innerHTML);
  const pantryEn = extractVisibleTextAndAttrs(env.document.getElementById('recipe-pantry-sidebar-section').innerHTML);
  const potBadgeEn = env.byId.get('pot-expansion-badge').textContent;
  const handleEn = env.byId.get('recipe-sidebar-bookmark-handle').title;

  assert.ok(!/[\u4e00-\u9fff]/.test(catEn), `Recipe category tags must be English, got: ${catEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(ingEn), `Recipe ingredient picker must be English, got: ${ingEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(excEn), `Recipe excluded picker must be English, got: ${excEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(pantryEn), `Recipe pantry section must be English, got: ${pantryEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(potBadgeEn), `Pot expansion badge must be English, got: ${potBadgeEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(handleEn), `Recipe sidebar handle title must be English, got: ${handleEn}`);

  I18N.setLanguage('zh-CN');
  assert.ok(extractVisibleTextAndAttrs(env.byId.get('category-filter-tags').innerHTML).includes('甜点'), 'Recipe category tags should switch to zh-CN');

  I18N.setLanguage('zh-TW');
  assert.ok(extractVisibleTextAndAttrs(env.byId.get('category-filter-tags').innerHTML).includes('甜點'), 'Recipe category tags should switch back to zh-TW');
});

runTest('7. Pokedex filter sidebar (Types, Specialties, Berries, Ingredients, Skills, Table) updates immediately on setLanguage()', () => {
  const env = createMockEnv(false);
  env.loadScript('js/core/gameConfig.js');
  env.loadScript('js/core/i18n.js');
  env.loadScript('js/modules/app.js');
  env.document.dispatchEvent(new env.window.Event('DOMContentLoaded'));

  const I18N = env.window.I18N;
  const PokemonApp = env.window.PokemonApp;
  const samplePkm = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/data.json'), 'utf8')).slice(0, 5);
  PokemonApp.allPokemons = samplePkm;
  env.window.allPokemons = samplePkm;
  PokemonApp.render(true);

  assert.ok(extractVisibleTextAndAttrs(env.byId.get('specialty-filter-tags').innerHTML).includes('樹果'), 'Initial Pokedex specialty buttons should be zh-TW');

  I18N.setLanguage('en-US');
  const typeEn = extractVisibleTextAndAttrs(env.byId.get('type-filter-tags').innerHTML);
  const specEn = extractVisibleTextAndAttrs(env.byId.get('specialty-filter-tags').innerHTML);
  const berryEn = extractVisibleTextAndAttrs(env.byId.get('berry-filter-tags').innerHTML);
  const skillEn = extractVisibleTextAndAttrs(env.byId.get('skill-filter-tags').innerHTML);
  const handleEn = env.byId.get('sidebar-bookmark-handle').title;

  assert.ok(!/[\u4e00-\u9fff]/.test(typeEn), `Pokedex type buttons must be English, got: ${typeEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(specEn), `Pokedex specialty buttons must be English, got: ${specEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(berryEn), `Pokedex berry buttons must be English, got: ${berryEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(skillEn), `Pokedex skill buttons must be English, got: ${skillEn}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(handleEn), `Pokedex handle title must be English, got: ${handleEn}`);

  I18N.setLanguage('zh-CN');
  assert.ok(extractVisibleTextAndAttrs(env.byId.get('specialty-filter-tags').innerHTML).includes('树果'), 'Pokedex specialty buttons should switch to zh-CN');

  I18N.setLanguage('zh-TW');
  assert.ok(extractVisibleTextAndAttrs(env.byId.get('specialty-filter-tags').innerHTML).includes('樹果'), 'Pokedex specialty buttons should switch back to zh-TW');
});

console.log(`=== Result: ${passed}/${passed + failed} passed ===`);
if (failed > 0) process.exit(1);
