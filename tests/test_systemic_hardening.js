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
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err.message}`);
    failed++;
  }
}

console.log('======================================================');
console.log('   Systemic Hardening & UX Regression Suite (P1-P5)');
console.log('======================================================');

// 1. Auto-Sync Data Integrity & Regional Icon / Parenthesized Skill Guards
check('P1: data/data.json has zero parenthesized main_skill and zero unmapped regional Serebii URLs', () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/data.json'), 'utf8'));
  const special = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/special_icons.json'), 'utf8'));
  for (const p of data) {
    assert(!/^\(.+\)$|^（.+）$/.test(String(p.main_skill || '').trim()), `Parenthesized main_skill on #${p.id}: ${p.main_skill}`);
    if (/^\d+$/.test(String(p.id)) && Number(p.id) > 1025) {
      assert(!/\/pokemon\/icon\/\d{4,}\.png$/i.test(p.icon_url || ''), `Unmapped Serebii URL on regional #${p.id}: ${p.icon_url}`);
    }
  }
  assert(special['7013'] && special['7014'], 'special_icons.json must map #7013 and #7014');
  const p7013 = data.find(p => String(p.id) === '7013');
  const p7014 = data.find(p => String(p.id) === '7014');
  assert(p7013 && p7013.main_skill === '幫手支援S', '#7013 main_skill must be sanitized to 幫手支援S');
  assert(p7014 && p7014.main_skill === '幫手支援S', '#7014 main_skill must be sanitized to 幫手支援S');
});

check('P1: sync_manager.js rejects parenthesized main_skill and unmapped id > 1025 Serebii URLs', () => {
  const sm = fs.readFileSync(path.join(ROOT, 'scripts/sync_manager.js'), 'utf8');
  assert(sm.includes('Unsanitized parenthesized main_skill'), 'sync_manager.js must guard parenthesized main_skill');
  assert(sm.includes('points to unmapped Serebii URL'), 'sync_manager.js must guard unmapped regional Serebii URL');
});

// 2. Skill Ladder Pre-Release Stats Guard
check('P1: wiki_skill_ladder.js excludes stats_pending / empty-interval Pokemon via hasConfirmedSkillStats', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_skill_ladder.js'), 'utf8');
  const renderSrc = fs.readFileSync(path.join(ROOT, 'js/modules/wiki/wiki_skill_ladder_render.js'), 'utf8');
  assert(src.includes('function hasConfirmedSkillStats(pkm)'), 'hasConfirmedSkillStats helper must exist');
  assert(renderSrc.includes('hasConfirmedSkillStats(p)'), 'wiki_skill_ladder_render.js must filter with hasConfirmedSkillStats');
  const sandbox = { window: {} };
  const fnMatch = src.match(/function hasConfirmedSkillStats[\s\S]*?\n  \}/);
  assert(fnMatch, 'Could not extract hasConfirmedSkillStats');
  vm.runInNewContext(fnMatch[0] + '\nwindow._check = hasConfirmedSkillStats;', sandbox);
  assert.strictEqual(sandbox.window._check({ id: '7013', interval: '', skill_rate: '', main_skill: '幫手支援S', stats_pending: true }), false);
  assert.strictEqual(sandbox.window._check({ id: '7014', interval: '--', skill_rate: '4.5%', main_skill: '幫手支援S' }), false);
  assert.strictEqual(sandbox.window._check({ id: '059', interval: '00:41:40', skill_rate: '4.90%', main_skill: '幫手支援S' }), true);
});

// 3. Progressive Lazy Loading + Idle Preload
check('P2: index.html and app/index.html configure __LAZY_BUNDLES__ and do not eagerly load wiki.min.js', () => {
  for (const rel of ['index.html', 'app/index.html']) {
    const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert(html.includes('window.__LAZY_BUNDLES__'), `${rel} must define window.__LAZY_BUNDLES__`);
    assert(!/<script[^>]+src="[^"]*wiki\.min\.js/i.test(html), `${rel} must not eagerly load wiki.min.js via <script src>`);
    assert(html.includes('wiki.min.js?v='), `${rel} must keep version-stamped wiki.min.js in __LAZY_BUNDLES__`);
  }
  const navSrc = fs.readFileSync(path.join(ROOT, 'js/modules/pokedex/pokedex_nav.js'), 'utf8');
  assert(navSrc.includes('function ensureTabModules(tab)'), 'pokedex_nav.js must define ensureTabModules');
  assert(navSrc.includes('scheduleIdleModulePreload'), 'pokedex_nav.js must schedule idle preload');
});

// 4. PopoverCoordinator Viewport Clamping & Escape Modal Dismiss
check('P3/P4: PopoverCoordinator clamps left/right overflowing tooltips and handles Escape modal dismiss', () => {
  const PopoverCoordinator = require(path.join(ROOT, 'js/components/popoverCoordinator.js'));
  assert.strictEqual(typeof PopoverCoordinator.clampTooltipToViewport, 'function');
  assert.strictEqual(typeof PopoverCoordinator.dismissTopmostModalOrTooltip, 'function');

  // Test left & right clamping via mock DOM
  const style = { marginLeft: '', props: {}, setProperty(k, v) { this.props[k] = v; }, removeProperty(k) { delete this.props[k]; } };
  const makeNode = (left, right) => ({
    querySelector: () => ({ style, getBoundingClientRect: () => ({ left, right, width: right - left }) })
  });
  global.window = { innerWidth: 375 };
  PopoverCoordinator.clampTooltipToViewport(makeNode(-25, 195), 10);
  assert.strictEqual(style.marginLeft, '35px', 'Left overflow should shift right by +35px');
  PopoverCoordinator.clampTooltipToViewport(makeNode(200, 410), 10);
  assert.strictEqual(style.marginLeft, '-45px', 'Right overflow should shift left by -45px');
  delete global.window;
});

// 5. CSS & i18n Parity
check('P3/P4: CSS base & mobile wiki subpanels include stats-pending-badge, modal close ergonomics & touch momentum', () => {
  const styles = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  assert(styles.includes('.stats-pending-badge'), 'css/styles.css must include .stats-pending-badge');
  assert(styles.includes('overscroll-behavior-x: contain'), 'css/styles.css must include mobile ladder overscroll containment');
  for (const langFile of ['i18n_dict_zh_tw.js', 'i18n_dict_zh_cn.js', 'i18n_dict_en_us.js']) {
    const content = fs.readFileSync(path.join(ROOT, 'js/core/i18n', langFile), 'utf8');
    assert(content.includes("'pokedex.stats_pending'"), `${langFile} must define pokedex.stats_pending`);
  }
});

console.log(`Systemic Hardening Suite: ${passed} / ${passed + failed} Passed (${failed} Failed)`);
if (failed > 0) process.exit(1);
