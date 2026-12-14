/**
 * Checked-in dex coverage snapshot.
 *
 * Counts live in tests/fixtures/dex_coverage_manifest.json, which the data
 * sync rewrites on purpose. Tests fail when data.json drifts from that
 * snapshot, when a snapshotted row disappears, or when stats_pending rows
 * are extra, too many, or older than the current release wave.
 * No network.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const MANIFEST_PATH = path.resolve(__dirname, '../fixtures/dex_coverage_manifest.json');
const DAY_MS = 24 * 60 * 60 * 1000;

function loadDexCoverageManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
}

function releaseUtc(value) {
  const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function dexCoverageErrors(pokemon, extra) {
  const errors = [];
  let manifest;
  try {
    manifest = loadDexCoverageManifest();
  } catch (err) {
    return [`dex coverage manifest missing: ${err.message}`];
  }
  if (!Array.isArray(pokemon)) return ['pokemon list is not an array'];

  const keys = pokemon.map(p => `${p.id}|${p.name_cn}`);
  const keySet = new Set(keys);
  if (pokemon.length < manifest.pokemon_count) {
    errors.push(`unexpected dex drop: data.json has ${pokemon.length}, snapshot has ${manifest.pokemon_count}`);
  } else if (pokemon.length !== manifest.pokemon_count) {
    errors.push(`dex count drift: data.json has ${pokemon.length}, snapshot has ${manifest.pokemon_count}`);
  }
  for (const key of manifest.keys || []) {
    if (!keySet.has(key)) errors.push(`unexpected drop of ${key}`);
  }

  const pending = pokemon.filter(p => p.stats_pending);
  const pendingKeys = pending.map(p => `${p.id}|${p.name_cn}`).sort();
  const expectedPending = (manifest.stats_pending || [])
    .map(p => `${p.id}|${p.name_cn}`)
    .sort();
  if (pendingKeys.join('\n') !== expectedPending.join('\n')) {
    errors.push(`stats_pending list drifted: data [${pendingKeys.join(', ')}] snapshot [${expectedPending.join(', ')}]`);
  }
  const maxPending = (manifest.policy && manifest.policy.stats_pending_max) || 6;
  if (pending.length > maxPending) {
    errors.push(`stats_pending has ${pending.length} rows; cap is ${maxPending}`);
  }

  let newest = null;
  for (const row of pokemon) {
    const day = releaseUtc(row.release_date);
    if (day != null && (newest == null || day > newest)) newest = day;
  }
  const windowDays = (manifest.policy && manifest.policy.recent_window_days) || 120;
  for (const row of pending) {
    const day = releaseUtc(row.release_date);
    if (day == null || newest == null) {
      errors.push(`stats_pending ${row.name_cn} has no release_date`);
      continue;
    }
    const ageDays = Math.round((newest - day) / DAY_MS);
    if (ageDays > windowDays) {
      errors.push(`stats_pending ${row.name_cn} is ${ageDays} days older than the newest release`);
    }
  }

  if (extra && extra.skill && manifest.skill_ladder) {
    const skill = extra.skill;
    const expected = manifest.skill_ladder;
    for (const field of ['covered', 'excluded', 'composite', 'placements']) {
      if (skill[field] !== expected[field]) {
        errors.push(`skill ladder ${field} drift: computed ${skill[field]}, snapshot ${expected[field]}`);
      }
    }
    const unskilled = (skill.unskilled || []).slice().sort().join('|');
    const expectedUnskilled = (expected.unskilled || []).slice().sort().join('|');
    if (unskilled !== expectedUnskilled) {
      errors.push(`unskilled list drift: computed [${unskilled}] snapshot [${expectedUnskilled}]`);
    }
  }

  if (extra && extra.ingredient && manifest.ingredient_ladder) {
    const ingredient = extra.ingredient;
    const expected = manifest.ingredient_ladder;
    if (ingredient.final_with_stats < expected.final_with_stats) {
      errors.push(`unexpected drop of final evolutions with stats: ${ingredient.final_with_stats} < ${expected.final_with_stats}`);
    }
    if (ingredient.final_with_stats !== expected.final_with_stats) {
      errors.push(`ingredient final-with-stats drift: computed ${ingredient.final_with_stats}, snapshot ${expected.final_with_stats}`);
    }
    if (ingredient.final_ingredient_pairs !== expected.final_ingredient_pairs) {
      errors.push(`ingredient pair drift: computed ${ingredient.final_ingredient_pairs}, snapshot ${expected.final_ingredient_pairs}`);
    }
  }

  return errors;
}

module.exports = {
  MANIFEST_PATH,
  loadDexCoverageManifest,
  dexCoverageErrors
};
