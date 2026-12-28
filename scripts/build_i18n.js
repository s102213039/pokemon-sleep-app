/**
 * build_i18n.js — Modular I18N Engine Bundler
 * ===========================================
 * Compiles modular JS files from js/core/i18n/ into js/core/i18n.js.
 * Zero external dependencies. Fast compilation (< 5ms).
 */

const vm = require('vm');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const I18N_DIR = path.join(ROOT_DIR, 'js', 'core', 'i18n');
const OUTPUT_FILE = path.join(ROOT_DIR, 'js', 'core', 'i18n.js');

const I18N_MODULES = [
  'i18n_header.js',
  'i18n_dict_zh_tw.js',
  'i18n_dict_zh_cn.js',
  'i18n_dict_en_us.js',
  'i18n_entities_items.js',
  'i18n_entities.js',
  'i18n_t2s.js',
  'i18n_resources.js',
  'res_cloud_box.js',
  'res_recipes_news.js',
  'res_pokedex.js',
  'res_wiki_core.js',
  'res_wiki_ladder.js',
  'res_lab_core.js',
  'res_lab_team.js',
  'i18n_icons_names.js',
  'i18n_translate_en.js',
  'i18n_shell_settings.js',
  'i18n_shell_hydrate.js',
  'i18n_core.js'
];

const RES_MODULES = [
  'res_cloud_box.js',
  'res_recipes_news.js',
  'res_pokedex.js',
  'res_wiki_core.js',
  'res_wiki_ladder.js',
  'res_lab_core.js',
  'res_lab_team.js'
];

function buildI18n() {
  const chunks = [];
  for (const mod of I18N_MODULES) {
    const modPath = path.join(I18N_DIR, mod);
    if (!fs.existsSync(modPath)) {
      throw new Error(`[build_i18n] Missing module: ${modPath}`);
    }
    chunks.push(fs.readFileSync(modPath, 'utf8'));
  }

  const bundledJs = chunks.join('');
  fs.writeFileSync(OUTPUT_FILE, bundledJs, 'utf8');
  return {
    modulesCount: I18N_MODULES.length,
    totalBytes: Buffer.byteLength(bundledJs, 'utf8'),
    totalLines: bundledJs.split('\n').length
  };
}

function _readMod(name) {
  const modPath = path.join(I18N_DIR, name);
  if (!fs.existsSync(modPath)) {
    throw new Error(`[build_i18n] Missing module: ${modPath}`);
  }
  return fs.readFileSync(modPath, 'utf8');
}

function buildI18nPacks() {
  // 1. Evaluate base dicts + t2s + all res_*.js inside an isolated VM to extract resolved per-locale dicts
  const dictSrc = 'const DICTIONARY = {\n' +
    _readMod('i18n_dict_zh_tw.js') +
    _readMod('i18n_dict_zh_cn.js') +
    _readMod('i18n_dict_en_us.js');
  const t2sSrc = _readMod('i18n_t2s.js');
  const resSrc = RES_MODULES.map(_readMod).join('\n');

  const sandbox = {
    DICTIONARY: null,
    console
  };
  vm.createContext(sandbox);
  const extractor = `
    ${dictSrc}
    ${t2sSrc}
    const RESOLVED = {
      'zh-TW': Object.assign(Object.create(null), DICTIONARY['zh-TW']),
      'zh-CN': Object.create(null),
      'en-US': Object.create(null)
    };
    const tw0 = DICTIONARY['zh-TW'] || {};
    const cn0 = DICTIONARY['zh-CN'] || {};
    const en0 = DICTIONARY['en-US'] || {};
    for (const k of Object.keys(tw0)) {
      RESOLVED['zh-CN'][k] = cn0[k] !== undefined ? cn0[k] : toSimplifiedChinese(tw0[k]);
      RESOLVED['en-US'][k] = en0[k] !== undefined ? en0[k] : tw0[k];
    }
    for (const k of Object.keys(cn0)) {
      if (RESOLVED['zh-CN'][k] === undefined) RESOLVED['zh-CN'][k] = cn0[k];
    }
    for (const k of Object.keys(en0)) {
      if (RESOLVED['en-US'][k] === undefined) RESOLVED['en-US'][k] = en0[k];
    }
    function registerResources(entries) {
      if (!entries || typeof entries !== 'object') return;
      const keys = Object.keys(entries);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const entry = entries[k];
        if (!entry) continue;
        let tw, en, cn;
        if (Array.isArray(entry)) {
          tw = entry[0]; en = entry[1]; cn = entry[2];
        } else if (typeof entry === 'object') {
          tw = entry['zh-TW'] !== undefined ? entry['zh-TW'] : entry.tw;
          en = entry['en-US'] !== undefined ? entry['en-US'] : entry.en;
          cn = entry['zh-CN'] !== undefined ? entry['zh-CN'] : entry.cn;
        } else {
          continue;
        }
        const resolvedTw = tw !== undefined ? String(tw) : '';
        RESOLVED['zh-TW'][k] = resolvedTw;
        RESOLVED['zh-CN'][k] = cn !== undefined ? String(cn) : toSimplifiedChinese(resolvedTw);
        RESOLVED['en-US'][k] = en !== undefined ? String(en) : resolvedTw;
      }
    }
    ${resSrc}
    globalThis.__OUT__ = {
      'zh-TW': Object.assign({}, RESOLVED['zh-TW']),
      'zh-CN': Object.assign({}, RESOLVED['zh-CN']),
      'en-US': Object.assign({}, RESOLVED['en-US'])
    };
  `;
  vm.runInContext(extractor, sandbox);
  const dicts = sandbox.__OUT__;

  // 2. Build slimmed split core bundle (defers 37 KB ITEM_NAMES + 25 KB non-Pokedex tab shells)
  const trEnHook = `
  let _lazyTrEnFn = null;
  function _translateDynamicToEn(text) {
    if (!_lazyTrEnFn) {
      const pack = (typeof window !== 'undefined' && window.__I18N_PACKS__ && window.__I18N_PACKS__['en-US']);
      if (pack && typeof pack.createTrEn === 'function') {
        _lazyTrEnFn = pack.createTrEn({
          ITEM_NAMES_EN_ENTRIES,
          INGREDIENT_NAMES_EN_ENTRIES,
          ISLAND_NAMES_EN_ENTRIES,
          SORTED_POKEMON_NAMES_KEYS,
          POKEMON_NAMES,
          TYPE_NAMES_EN_ENTRIES
        });
      } else {
        return text == null ? '' : String(text);
      }
    }
    return _lazyTrEnFn(text);
  }
  `;

  const coreHydrateShim = `
  let _coreShellsHydrated = false;
  function hydrateAppShells() {
    if (_coreShellsHydrated) return;
    if (typeof document === "undefined" || typeof document.getElementById !== "function") return;
    const isMobileH5 = !!(document.body && document.body.classList && typeof document.body.classList.contains === "function" && document.body.classList.contains("mobile-h5-app"));
    const settingsModal = document.getElementById("settings-modal");
    if (settingsModal && (!settingsModal.children || settingsModal.children.length === 0) && typeof _getSettingsModalHtml === "function") {
      settingsModal.innerHTML = _getSettingsModalHtml(isMobileH5);
    }
    const dockSvgs = {"pokemon":"<svg class=\\"dock-svg\\" viewBox=\\"0 0 24 24\\" width=\\"22\\" height=\\"22\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"></circle><path d=\\"M2 12h7\\"></path><path d=\\"M15 12h7\\"></path><circle cx=\\"12\\" cy=\\"12\\" r=\\"3\\"></circle></svg>","recipes":"<svg class=\\"dock-svg\\" viewBox=\\"0 0 24 24\\" width=\\"22\\" height=\\"22\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><path d=\\"M3 11h18a1 1 0 0 1 1 1v2a7 7 0 0 1-14 0v-2\\"></path><path d=\\"M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5\\"></path><line x1=\\"12\\" y1=\\"2\\" x2=\\"12\\" y2=\\"4\\"></line></svg>","wiki":"<svg class=\\"dock-svg\\" viewBox=\\"0 0 24 24\\" width=\\"22\\" height=\\"22\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><path d=\\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\\"></path><path d=\\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\\"></path><line x1=\\"8\\" y1=\\"6\\" x2=\\"16\\" y2=\\"6\\"></line><line x1=\\"8\\" y1=\\"10\\" x2=\\"14\\" y2=\\"10\\"></line></svg>","box":"<svg class=\\"dock-svg\\" viewBox=\\"0 0 24 24\\" width=\\"22\\" height=\\"22\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><path d=\\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\\"></path><polyline points=\\"3.27 6.96 12 12.01 20.73 6.96\\"></polyline><line x1=\\"12\\" y1=\\"22.08\\" x2=\\"12\\" y2=\\"12\\"></line></svg>","news":"<svg class=\\"dock-svg\\" viewBox=\\"0 0 24 24\\" width=\\"22\\" height=\\"22\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><path d=\\"M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1\\"></path><path d=\\"M19 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-5v14z\\"></path><line x1=\\"7\\" y1=\\"8\\" x2=\\"11\\" y2=\\"8\\"></line><line x1=\\"7\\" y1=\\"12\\" x2=\\"11\\" y2=\\"12\\"></line><line x1=\\"7\\" y1=\\"16\\" x2=\\"9\\" y2=\\"16\\"></line></svg>"};
    if (typeof document.querySelectorAll === "function") {
      document.querySelectorAll("[data-dock-svg]").forEach(el => {
        const key = el.getAttribute("data-dock-svg");
        if (dockSvgs[key] && (!el.children || el.children.length === 0)) el.innerHTML = dockSvgs[key];
      });
    }
    if (settingsModal) _coreShellsHydrated = true;
  }
  `;

  const coreSource = [
    _readMod('i18n_header.js'),
    "  'zh-TW': {}, 'zh-CN': {}, 'en-US': {} };\n",
    "  if (typeof window !== 'undefined') window.__I18N_SPLIT__ = true;\n",
    "  const ITEM_NAMES = {};\n",
    _readMod('i18n_entities.js'),
    t2sSrc,
    _readMod('i18n_resources.js'),
    _readMod('i18n_icons_names.js'),
    trEnHook,
    _readMod('i18n_shell_settings.js'),
    coreHydrateShim,
    _readMod('i18n_core.js')
  ].join('');

  // 2b. Deferred items entity map (loaded with wiki/news lazy bundles)
  const itemsSource = `(function(w){\n  'use strict';\n${_readMod('i18n_entities_items.js')}\n  if (w.I18N && typeof w.I18N._registerItemNames === 'function') {\n    w.I18N._registerItemNames(ITEM_NAMES);\n  }\n})(typeof window !== 'undefined' ? window : globalThis);\n`;

  // 2c. Deferred non-Pokedex tab shell templates (loaded with recipes/box/news lazy bundles)
  const shellsSource = `(function(w){\n  'use strict';\n${_readMod('i18n_shell_hydrate.js')}\n  hydrateAppShells();\n  if (w.I18N && typeof w.I18N.updatePageTranslations === 'function') {\n    try { w.I18N.updatePageTranslations(); } catch (e) {}\n  }\n})(typeof window !== 'undefined' ? window : globalThis);\n`;

  // 3. Build standalone per-locale packs
  const trEnSrc = _readMod('i18n_translate_en.js');
  const packs = {
    'zh-TW': `(function(w){var p=w.__I18N_PACKS__=w.__I18N_PACKS__||{};p['zh-TW']={dict:${JSON.stringify(dicts['zh-TW'])}};})(typeof window!=='undefined'?window:globalThis);\n`,
    'zh-CN': `(function(w){var p=w.__I18N_PACKS__=w.__I18N_PACKS__||{};p['zh-CN']={dict:${JSON.stringify(dicts['zh-CN'])}};})(typeof window!=='undefined'?window:globalThis);\n`,
    'en-US': `(function(w){var p=w.__I18N_PACKS__=w.__I18N_PACKS__||{};p['en-US']={dict:${JSON.stringify(dicts['en-US'])},createTrEn:function(ctx){var ITEM_NAMES_EN_ENTRIES=ctx.ITEM_NAMES_EN_ENTRIES,INGREDIENT_NAMES_EN_ENTRIES=ctx.INGREDIENT_NAMES_EN_ENTRIES,ISLAND_NAMES_EN_ENTRIES=ctx.ISLAND_NAMES_EN_ENTRIES,SORTED_POKEMON_NAMES_KEYS=ctx.SORTED_POKEMON_NAMES_KEYS,POKEMON_NAMES=ctx.POKEMON_NAMES,TYPE_NAMES_EN_ENTRIES=ctx.TYPE_NAMES_EN_ENTRIES;\n${trEnSrc}\nreturn _translateDynamicToEn;}};})(typeof window!=='undefined'?window:globalThis);\n`
  };

  return { core: coreSource, items: itemsSource, shells: shellsSource, packs };
}

if (require.main === module) {
  const startTime = Date.now();
  const result = buildI18n();
  const elapsed = Date.now() - startTime;
  console.log(`[build_i18n] Successfully built ${result.modulesCount} modules into js/core/i18n.js (${result.totalLines} lines, ${(result.totalBytes / 1024).toFixed(1)} KB) in ${elapsed}ms`);
}

module.exports = { buildI18n, buildI18nPacks, I18N_MODULES };
