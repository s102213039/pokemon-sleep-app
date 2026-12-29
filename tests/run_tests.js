/**
 * Pokémon Sleep SPA Automated E2E Test Suite (Modular Architecture)
 * Supports running all 226 tests or specific tier via --tier=1..4
 */

const harness = require('./test_harness');
const { registerTier1Tests } = require('./tiers/tier1_coverage');
const { registerTier2Tests } = require('./tiers/tier2_boundaries');
const { registerTier3Tests } = require('./tiers/tier3_combos');
const { registerTier4Tests } = require('./tiers/tier4_scenarios');

(async function main() {
  const args = process.argv.slice(2);
  const noBuild = args.includes('--no-build') || process.env.NO_BUILD === '1';

  // Ensure all CSS and JS modules are synchronized, minified, and version stamped
  if (!noBuild) {
    try {
      const { syncGameConfig } = require('../scripts/sync_game_config');
      const { buildAll } = require('../scripts/build_all');
      const { buildProd } = require('../scripts/build_prod');
      const { stamp } = require('../scripts/stamp_version');
      syncGameConfig();
      buildAll();
      await buildProd();
      stamp();
    } catch (e) {
      // Silent fallback if running in custom environments
    }
  }

  // CLI option parsing: e.g. --tier=1..4, --tier=1,2,3, --fast, --skip-tier4, --no-build, --grep="pattern"
  let targetTiers = null;
  let grepFilter = null;
  const isFastMode = args.includes('--fast') || args.includes('--quick') || args.includes('-f') || process.env.FAST_TEST === '1';
  const skipTier4 = args.includes('--skip-tier4') || isFastMode;

  const parseTierString = (str) => {
    return str.split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n) && n >= 1 && n <= 4);
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith('--tier=') || arg.startsWith('--tiers=') || arg.startsWith('-t=') || arg.startsWith('-T=')) {
      const val = arg.split('=')[1];
      targetTiers = parseTierString(val);
    } else if (arg === '-t' || arg === '-T' || arg === '--tier' || arg === '--tiers') {
      if (args[i + 1] && !args[i + 1].startsWith('-')) {
        targetTiers = parseTierString(args[i + 1]);
        i++;
      }
    } else if (arg.startsWith('--grep=') || arg.startsWith('-g=')) {
      grepFilter = arg.split('=')[1].trim();
    } else if (arg === '--grep' || arg === '-g') {
      if (args[i + 1] && !args[i + 1].startsWith('-')) {
        grepFilter = args[i + 1].trim();
        i++;
      }
    }
  }

  if (skipTier4) {
    if (!targetTiers || targetTiers.length === 0) {
      targetTiers = [1, 2, 3];
    } else {
      targetTiers = targetTiers.filter(t => t !== 4);
      if (targetTiers.length === 0) targetTiers = [1, 2, 3];
    }
  }

  if (targetTiers && targetTiers.length === 0) {
    targetTiers = null;
  }

  if (grepFilter) {
    harness.setGrepFilter(grepFilter);
  }

  const shouldRun = (t) => !targetTiers || targetTiers.includes(t);

  console.log('\n======================================================');
  console.log('      Pokémon Sleep SPA Automated E2E Test Suite');
  if (targetTiers) console.log(`      Running Tiers: ${targetTiers.join(', ')}`);
  if (grepFilter) console.log(`      Filter Grep: "${grepFilter}"`);
  console.log('======================================================\n');

  async function runStandaloneTests() {
    const { spawn } = require('child_process');
    const path = require('path');
    const standaloneSuites = [
      { name: 'Standalone: Cross-Module Consistency & Pokedex H5', file: 'test_cross_module_consistency.js' },
      { name: 'Standalone: Box Import Deduplication & Upgrade Logic', file: 'test_box_import_dedup.js' },
      { name: 'Standalone: OCR Ingredient Slot B/C Multi-Feature Classification Suite', file: 'test_ocr_ingredients.js' },
      { name: 'Standalone: Wiki Main Skill Ladder Integration Suite', file: 'test_wiki_skill_ladder.js' },
      { name: 'Standalone: Dynamic Ingredient Ladder Auto-Builder & Parity Suite', file: 'test_dynamic_ingredient_ladder.js' },
      { name: 'Standalone: Dynamic Game Config Single-Source Suite', file: 'test_dynamic_game_config.js' },
      { name: 'Standalone: R6 Canonical Energy Sort Suite', file: 'test_r6_canonical_energy_sort.js' },
      { name: 'Standalone: Security Audit & Hardening Regression Suite', file: 'test_security_audit.js' },
      { name: 'Standalone: Systemic Hardening & Regression Guards Suite', file: 'test_systemic_hardening.js' },
      { name: 'Standalone: Milestone 3 Recipes Reverse-Search & Pot Optimization Suite', file: 'test_milestone3_recipes.js' },
      { name: 'Standalone: Milestone 4 Pokedex Evolution Tree & Island Sleep Style Tracker Suite', file: 'test_milestone4_pokedex_camps.js' },
      { name: 'Standalone: R1-R5 Theme Boot, Standalone PWA & CSS Sync Suite', file: 'test_r1_r5_theme_pwa_css.js' },
      { name: 'Standalone: Instant Full-App Language Switch Suite', file: 'test_instant_language_switch.js' },
      { name: 'Standalone: Recipe Filter, SPA Hash, and Python Data Pipeline', file: 'test_recipe_filter_and_spa_hash.js' },
      { name: 'Standalone: Mobile Back-Button & SPA History Stack Router Suite', file: 'test_history_router.js' },
      { name: 'Standalone: SubtabPager ViewPager2 & Material TabLayout Suite', file: 'test_subtab_pager.js' },
      { name: 'Standalone: Subtab Rapid Switch, PTR Retraction & Box Diff Patch Suite', file: 'test_subtab_ptr_box_diff.js' },
      { name: 'Standalone: Python Data Parsers, Manifest, and JSON Schema', file: 'python_data_pipeline_tests.js' }
    ];

    const grepRe = grepFilter ? new RegExp(grepFilter, 'i') : null;
    const activeSuites = grepRe ? standaloneSuites.filter(s => grepRe.test(s.name)) : standaloneSuites;
    const results = new Array(activeSuites.length);
    const CONCURRENCY = 4;
    let nextIdx = 0;

    function runOne(suite) {
      return new Promise((resolve) => {
        const scriptPath = path.join(__dirname, suite.file);
        const child = spawn(process.execPath, [scriptPath], {
          stdio: ['ignore', 'pipe', 'pipe'],
          env: process.env
        });
        let stdout = '';
        let stderr = '';
        child.stdout.on('data', (chunk) => { stdout += chunk; });
        child.stderr.on('data', (chunk) => { stderr += chunk; });
        child.on('error', (err) => {
          resolve({ suite, code: 1, stdout, stderr: stderr + String(err && err.message || err) });
        });
        child.on('close', (code) => {
          resolve({ suite, code: code === null ? 1 : code, stdout, stderr });
        });
      });
    }

    async function worker() {
      while (nextIdx < activeSuites.length) {
        const i = nextIdx++;
        results[i] = await runOne(activeSuites[i]);
      }
    }

    const workers = [];
    const poolSize = Math.min(CONCURRENCY, activeSuites.length);
    for (let w = 0; w < poolSize; w++) workers.push(worker());
    await Promise.all(workers);

    for (const res of results) {
      harness.test('Tier 3 - Cross-Feature Combinations', res.suite.name, () => {
        if (res.code !== 0) {
          if (res.stdout) console.error(res.stdout);
          if (res.stderr) console.error(res.stderr);
          throw new Error(`Standalone test suite ${res.suite.file} failed with exit code ${res.code}`);
        }
      });
    }
  }

  if (shouldRun(1)) registerTier1Tests();
  if (shouldRun(2)) registerTier2Tests();
  if (shouldRun(3)) {
    registerTier3Tests();
    await runStandaloneTests();
  }
  if (shouldRun(4)) registerTier4Tests();

  harness.printSummaryAndExit();
})().catch(err => {
  console.error('[run_tests] Fatal execution failure:', err);
  process.exit(1);
});
