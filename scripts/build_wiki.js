/**
 * build_wiki.js — Modular Wiki JS Bundler
 * =======================================
 * Compiles modular JS files from js/modules/wiki/
 * (wiki_skills.js, wiki_ladder.js, wiki_camps.js, wiki_render.js, wiki_items.js, wiki_main.js)
 * into js/modules/wiki.js.
 * 
 * Zero external dependencies. Fast compilation (< 10ms).
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const WIKI_DIR = path.join(ROOT_DIR, 'js', 'modules', 'wiki');
const OUTPUT_FILE = path.join(ROOT_DIR, 'js', 'modules', 'wiki.js');

const WIKI_MODULES = [
  'wiki_skills_data.js',
  'wiki_skills_matrix.js',
  'wiki_nav_ctrl.js',
  'wiki_ladder_top_recipes.js',
  'wiki_ladder_recipes.js',
  'wiki_ladder_builder.js',
  'wiki_ladder_modal.js',
  'wiki_ladder_filter.js',
  'wiki_calculators.js',
  'wiki_events.js',
  'wiki_sleep_styles.js',
  'wiki_camps_islands_ex.js',
  'wiki_camps_islands_std.js',
  'wiki_camps_config.js',
  'wiki_camps_island.js',
  'wiki_camps_render.js',
  'wiki_render_ratings.js',
  'wiki_render_ladder_tail.js',
  'wiki_render_ladder.js',
  'wiki_skill_ladder_data.js',
  'wiki_skill_ladder.js',
  'wiki_skill_ladder_render.js',
  'wiki_render_skills.js',
  'wiki_items.js',
  'wiki_render_subskills.js',
  'wiki_render_layout.js',
  'wiki_item_modal.js',
  'wiki_main.js'
];

function buildWiki() {
  const chunks = [];
  for (const mod of WIKI_MODULES) {
    const modPath = path.join(WIKI_DIR, mod);
    if (!fs.existsSync(modPath)) {
      throw new Error(`[build_wiki] Missing module: ${modPath}`);
    }
    const content = fs.readFileSync(modPath, 'utf8');
    chunks.push(content);
  }

  const bundledJs = chunks.join('\n');
  fs.writeFileSync(OUTPUT_FILE, bundledJs, 'utf8');
  return {
    modulesCount: WIKI_MODULES.length,
    totalBytes: Buffer.byteLength(bundledJs, 'utf8'),
    totalLines: bundledJs.split('\n').length
  };
}

const WIKI_LAZY_CAMPS_MODULES = new Set([
  'wiki_camps_islands_ex.js',
  'wiki_camps_islands_std.js'
]);

const WIKI_LAZY_SKILL_LADDER_MODULES = new Set([
  'wiki_skill_ladder_data.js'
]);

function buildWikiProdSplit() {
  const coreChunks = [];
  let insertedCampsShim = false;

  for (const mod of WIKI_MODULES) {
    const modPath = path.join(WIKI_DIR, mod);
    if (!fs.existsSync(modPath)) {
      throw new Error(`[build_wiki] Missing module: ${modPath}`);
    }
    if (WIKI_LAZY_CAMPS_MODULES.has(mod)) {
      if (!insertedCampsShim) {
        insertedCampsShim = true;
        coreChunks.push(`
  let ISLAND_EXPERT_MODES = (typeof window !== 'undefined' && window.__WIKI_CAMPS_DATA__ && window.__WIKI_CAMPS_DATA__.ISLAND_EXPERT_MODES) ? Object.assign({}, window.__WIKI_CAMPS_DATA__.ISLAND_EXPERT_MODES) : {};
  let ISLANDS_STD_DATA = (typeof window !== 'undefined' && window.__WIKI_CAMPS_DATA__ && Array.isArray(window.__WIKI_CAMPS_DATA__.ISLANDS_STD_DATA)) ? window.__WIKI_CAMPS_DATA__.ISLANDS_STD_DATA : [];
  let _wikiCampsDataHydrated = !!(ISLANDS_STD_DATA && ISLANDS_STD_DATA.length > 0);
`);
      }
      continue;
    }
    if (WIKI_LAZY_SKILL_LADDER_MODULES.has(mod)) {
      coreChunks.push(`
  let POKEMON_SKILLS_BASELINE_DATA = (typeof window !== 'undefined' && window.__WIKI_SKILL_LADDER_DATA__ && window.__WIKI_SKILL_LADDER_DATA__.POKEMON_SKILLS_BASELINE_DATA) || [];
  let EXCLUDED_SKILL_NAMES = (typeof window !== 'undefined' && window.__WIKI_SKILL_LADDER_DATA__ && window.__WIKI_SKILL_LADDER_DATA__.EXCLUDED_SKILL_NAMES) || [];
  let SKILL_TRACK_DEFINITIONS = (typeof window !== 'undefined' && window.__WIKI_SKILL_LADDER_DATA__ && window.__WIKI_SKILL_LADDER_DATA__.SKILL_TRACK_DEFINITIONS) || [];
  let COMPOSITE_SKILL_TRACKS = (typeof window !== 'undefined' && window.__WIKI_SKILL_LADDER_DATA__ && window.__WIKI_SKILL_LADDER_DATA__.COMPOSITE_SKILL_TRACKS) || {};
  let _wikiSkillLadderDataHydrated = !!(POKEMON_SKILLS_BASELINE_DATA && POKEMON_SKILLS_BASELINE_DATA.length > 0);
  function isExcludedSkill(skillName) {
    const d = typeof window !== 'undefined' ? window.__WIKI_SKILL_LADDER_DATA__ : null;
    return (d && typeof d.isExcludedSkill === 'function') ? d.isExcludedSkill(skillName) : false;
  }
  function getSkillTracks(mainSkill) {
    const d = typeof window !== 'undefined' ? window.__WIKI_SKILL_LADDER_DATA__ : null;
    return (d && typeof d.getSkillTracks === 'function') ? d.getSkillTracks(mainSkill) : [];
  }
  function _tSkillLadder(zhTw, en) {
    const d = typeof window !== 'undefined' ? window.__WIKI_SKILL_LADDER_DATA__ : null;
    return (d && typeof d._tSkillLadder === 'function') ? d._tSkillLadder(zhTw, en) : zhTw;
  }
  function getSkillSubCategoryInfo(mainSkill, trackId, isEN) {
    const d = typeof window !== 'undefined' ? window.__WIKI_SKILL_LADDER_DATA__ : null;
    return (d && typeof d.getSkillSubCategoryInfo === 'function')
      ? d.getSkillSubCategoryInfo(mainSkill, trackId, isEN)
      : { subKey: '', subLabel: '', fullLabel: String(mainSkill || '') };
  }
  function getSkillLadderSpecialtyIcon(specKey, specDisplay, size) {
    const d = typeof window !== 'undefined' ? window.__WIKI_SKILL_LADDER_DATA__ : null;
    return (d && typeof d.getSkillLadderSpecialtyIcon === 'function')
      ? d.getSkillLadderSpecialtyIcon(specKey, specDisplay, size)
      : '';
  }
  function _hydrateSkillLadderData(d) {
    if (!d || _wikiSkillLadderDataHydrated) return;
    POKEMON_SKILLS_BASELINE_DATA = d.POKEMON_SKILLS_BASELINE_DATA || [];
    EXCLUDED_SKILL_NAMES = d.EXCLUDED_SKILL_NAMES || [];
    SKILL_TRACK_DEFINITIONS = d.SKILL_TRACK_DEFINITIONS || [];
    COMPOSITE_SKILL_TRACKS = d.COMPOSITE_SKILL_TRACKS || {};
    _wikiSkillLadderDataHydrated = true;
    if (typeof window !== 'undefined') {
      window.POKEMON_SKILLS_BASELINE_DATA = POKEMON_SKILLS_BASELINE_DATA;
      if (window.WikiDB) {
        window.WikiDB.POKEMON_SKILLS_BASELINE_DATA = POKEMON_SKILLS_BASELINE_DATA;
        window.WikiDB.SKILL_TRACK_DEFINITIONS = SKILL_TRACK_DEFINITIONS;
        window.WikiDB.COMPOSITE_SKILL_TRACKS = COMPOSITE_SKILL_TRACKS;
      }
    }
  }
`);
      continue;
    }
    coreChunks.push(fs.readFileSync(modPath, 'utf8'));
  }

  const campsExSrc = fs.readFileSync(path.join(WIKI_DIR, 'wiki_camps_islands_ex.js'), 'utf8');
  const campsStdSrc = fs.readFileSync(path.join(WIKI_DIR, 'wiki_camps_islands_std.js'), 'utf8');
  const campsData = `(function (w) {\n  'use strict';\n${campsExSrc}\n${campsStdSrc}\n  const payload = { ISLAND_EXPERT_MODES, ISLANDS_STD_DATA };\n  w.__WIKI_CAMPS_DATA__ = payload;\n  if (w.WikiDB && typeof w.WikiDB._hydrateCampsData === 'function') {\n    w.WikiDB._hydrateCampsData(payload);\n  }\n})(typeof window !== 'undefined' ? window : globalThis);\n`;

  const skillLadderDataSrc = fs.readFileSync(path.join(WIKI_DIR, 'wiki_skill_ladder_data.js'), 'utf8');
  const skillLadderData = `(function (w) {\n  'use strict';\n${skillLadderDataSrc}\n  const payload = { POKEMON_SKILLS_BASELINE_DATA, EXCLUDED_SKILL_NAMES, isExcludedSkill, SKILL_TRACK_DEFINITIONS, COMPOSITE_SKILL_TRACKS, getSkillTracks, _tSkillLadder, getSkillSubCategoryInfo, getSkillLadderSpecialtyIcon };\n  w.__WIKI_SKILL_LADDER_DATA__ = payload;\n  w.POKEMON_SKILLS_BASELINE_DATA = POKEMON_SKILLS_BASELINE_DATA;\n  if (w.WikiDB && typeof w.WikiDB._hydrateSkillLadderData === 'function') {\n    w.WikiDB._hydrateSkillLadderData(payload);\n  }\n})(typeof window !== 'undefined' ? window : globalThis);\n`;

  return {
    wikiCore: coreChunks.join('\n'),
    campsData,
    skillLadderData
  };
}

if (require.main === module) {
  const startTime = Date.now();
  const result = buildWiki();
  const elapsed = Date.now() - startTime;
  console.log(`[build_wiki] Successfully built ${result.modulesCount} modules into js/modules/wiki.js (${result.totalLines} lines, ${(result.totalBytes / 1024).toFixed(1)} KB) in ${elapsed}ms`);
}

module.exports = { buildWiki, buildWikiProdSplit, WIKI_MODULES };
