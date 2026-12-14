/**
 * Print dex coverage counts for tests/fixtures/dex_coverage_manifest.json.
 * Reads data/data.json only. No network.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const pokemon = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'data.json'), 'utf8'));
const skillSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_skill_ladder_data.js'), 'utf8');
const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(skillSrc + '\nthis.isExcludedSkill=isExcludedSkill; this.getSkillTracks=getSkillTracks;', sandbox);

let covered = 0;
let excluded = 0;
let composite = 0;
let placements = 0;
const unskilled = [];

for (const pkm of pokemon) {
  const skill = (pkm.main_skill || '').trim();
  if (!skill) {
    unskilled.push(pkm.name_cn);
    continue;
  }
  if (sandbox.isExcludedSkill(skill)) {
    excluded++;
    continue;
  }
  const tracks = sandbox.getSkillTracks(skill);
  covered++;
  placements += tracks.length;
  if (tracks.length === 2) composite++;
}

let finalWithStats = 0;
let finalIngredientPairs = 0;
for (const pkm of pokemon) {
  if (pkm.is_final !== '〇' || pkm.stats_pending) continue;
  if (!pkm.interval || !pkm.ingredient_rate) continue;
  const ings = (pkm.ingredients || []).filter(ing => ing && ing.name);
  if (!ings.length) continue;
  finalWithStats++;
  finalIngredientPairs += ings.length;
}

const pending = pokemon
  .filter(pkm => pkm.stats_pending)
  .map(pkm => ({
    id: String(pkm.id),
    name_cn: pkm.name_cn,
    name_en: pkm.name_en || '',
    release_date: pkm.release_date || ''
  }))
  .sort((a, b) => a.id.localeCompare(b.id, 'en') || a.name_cn.localeCompare(b.name_cn, 'zh-Hant'));

const keys = pokemon
  .map(pkm => `${pkm.id}|${pkm.name_cn}`)
  .sort();

process.stdout.write(JSON.stringify({
  pokemon_count: pokemon.length,
  keys,
  stats_pending: pending,
  skill_ladder: {
    covered,
    excluded,
    composite,
    placements,
    unskilled: unskilled.slice().sort()
  },
  ingredient_ladder: {
    final_with_stats: finalWithStats,
    final_ingredient_pairs: finalIngredientPairs
  }
}));
