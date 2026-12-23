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

  // 2. Build split core bundle (entities + t2s for search + core engine + lazy trEn hook)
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

  const coreSource = [
    _readMod('i18n_header.js'),
    "  'zh-TW': {}, 'zh-CN': {}, 'en-US': {} };\n",
    "  if (typeof window !== 'undefined') window.__I18N_SPLIT__ = true;\n",
    _readMod('i18n_entities_items.js'),
    _readMod('i18n_entities.js'),
    t2sSrc,
    _readMod('i18n_resources.js'),
    _readMod('i18n_icons_names.js'),
    trEnHook,
    _readMod('i18n_shell_settings.js'),
    _readMod('i18n_shell_hydrate.js'),
    _readMod('i18n_core.js')
  ].join('');

  // 3. Build standalone per-locale packs
  const trEnSrc = _readMod('i18n_translate_en.js');
  const packs = {
    'zh-TW': `(function(w){var p=w.__I18N_PACKS__=w.__I18N_PACKS__||{};p['zh-TW']={dict:${JSON.stringify(dicts['zh-TW'])}};})(typeof window!=='undefined'?window:globalThis);\n`,
    'zh-CN': `(function(w){var p=w.__I18N_PACKS__=w.__I18N_PACKS__||{};p['zh-CN']={dict:${JSON.stringify(dicts['zh-CN'])}};})(typeof window!=='undefined'?window:globalThis);\n`,
    'en-US': `(function(w){var p=w.__I18N_PACKS__=w.__I18N_PACKS__||{};p['en-US']={dict:${JSON.stringify(dicts['en-US'])},createTrEn:function(ctx){var ITEM_NAMES_EN_ENTRIES=ctx.ITEM_NAMES_EN_ENTRIES,INGREDIENT_NAMES_EN_ENTRIES=ctx.INGREDIENT_NAMES_EN_ENTRIES,ISLAND_NAMES_EN_ENTRIES=ctx.ISLAND_NAMES_EN_ENTRIES,SORTED_POKEMON_NAMES_KEYS=ctx.SORTED_POKEMON_NAMES_KEYS,POKEMON_NAMES=ctx.POKEMON_NAMES,TYPE_NAMES_EN_ENTRIES=ctx.TYPE_NAMES_EN_ENTRIES;\n${trEnSrc}\nreturn _translateDynamicToEn;}};})(typeof window!=='undefined'?window:globalThis);\n`
  };

  return { core: coreSource, packs };
}

if (require.main === module) {
  const startTime = Date.now();
  const result = buildI18n();
  const elapsed = Date.now() - startTime;
  console.log(`[build_i18n] Successfully built ${result.modulesCount} modules into js/core/i18n.js (${result.totalLines} lines, ${(result.totalBytes / 1024).toFixed(1)} KB) in ${elapsed}ms`);
}

module.exports = { buildI18n, buildI18nPacks, I18N_MODULES };
