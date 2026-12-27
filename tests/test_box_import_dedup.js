/**
 * test_box_import_dedup.js
 * Test suite for Box Import, Deduplication, Upgrade Logic, Modal Non-blocking, and I18N.
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const BOX_DIR = path.join(ROOT_DIR, 'js', 'modules', 'box');
const I18N = require('../js/core/i18n.js');

let passedTests = 0;

function runTest(desc, fn) {
  try {
    fn();
    passedTests++;
    console.log(`[PASS] ${desc}`);
  } catch (err) {
    console.error(`[FAIL] ${desc}`);
    console.error(err);
    process.exit(1);
  }
}

// 1. Verify zero active alert, confirm, prompt in js/modules/box/*.js
runTest('Zero active alert, confirm, prompt calls in js/modules/box/*.js', () => {
  const files = fs.readdirSync(BOX_DIR).filter(f => f.endsWith('.js'));
  assert(files.length > 0, 'Must find JS files in js/modules/box');

  files.forEach(file => {
    const filePath = path.join(BOX_DIR, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const cleanContent = content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    const forbiddenRegex = /\b(alert|confirm|prompt)\s*\(/g;
    const matches = cleanContent.match(forbiddenRegex);
    assert(!matches || matches.length === 0, `Found forbidden active calls in ${file}: ${matches ? matches.join(', ') : ''}`);
  });
});

// Setup environment and load box modules into sandbox
const BOX_MODULES = require('../scripts/build_box').BOX_MODULES;
const concatenatedCode = BOX_MODULES.map(m => fs.readFileSync(path.join(BOX_DIR, m), 'utf8')).join('\n');

const sandbox = {
  window: {},
  document: {
    getElementById: () => null,
    createElement: () => ({ setAttribute: () => {}, querySelectorAll: () => [], appendChild: () => {} }),
    body: { appendChild: () => {}, classList: { add: () => {}, remove: () => {} } }
  },
  console, setTimeout, clearTimeout, Date, Math, parseInt, Number, String, Array, Object, Set, JSON, Boolean
};
sandbox.window = sandbox;
sandbox.window.I18N = I18N;
vm.createContext(sandbox);
vm.runInContext(concatenatedCode, sandbox);

const UserBox = sandbox.window.UserBox;
assert(typeof UserBox === 'object', 'UserBox must be exposed on window');
const { upsertImportedPokemonToBox, getMainSkillMaxLevel } = UserBox;
assert(typeof upsertImportedPokemonToBox === 'function', 'upsertImportedPokemonToBox must be a function');
assert(typeof I18N.t === 'function' && typeof I18N.pick === 'function', 'Unified I18N.t and I18N.pick must be functions');
assert(typeof getMainSkillMaxLevel === 'function', 'getMainSkillMaxLevel must be a function');

// 2. upsertImportedPokemonToBox skips exact duplicates (status: 'skipped')
runTest('upsertImportedPokemonToBox skips exact duplicates', () => {
  const userBox = [{
    uid: 'pkm_test_01', name: '皮卡丘', pokemonId: '25', level: 30, skillLevel: 2,
    nature: '固執', subskills: ['幫手獎勵', '樹果數量S'], ing1: '特選蘋果', ing2: '純粹油', nickname: '皮神', ribbon: 2
  }];
  const incomingExact = {
    name: '皮卡丘', pokemonId: '25', level: 30, skillLevel: 2, nature: '固執',
    subskills: ['幫手獎勵', '樹果數量S'], ing1: '特選蘋果', ing2: '純粹油'
  };
  const res = upsertImportedPokemonToBox(incomingExact, userBox);
  assert.strictEqual(res.status, 'skipped', 'Exact duplicate must return status skipped');
  assert.strictEqual(userBox.length, 1, 'Box length should remain 1');
  assert.strictEqual(res.entry.uid, 'pkm_test_01', 'Should return the existing entry');

  // Also skip if incoming has lower level
  const incomingLower = {
    name: '皮卡丘', pokemonId: '25', level: 25, skillLevel: 1, nature: '固執',
    subskills: ['幫手獎勵'], ing1: '特選蘋果'
  };
  const resLower = upsertImportedPokemonToBox(incomingLower, userBox);
  assert.strictEqual(resLower.status, 'skipped', 'Lower level duplicate must return status skipped');
});

// 3. upsertImportedPokemonToBox upgrades when incoming has higher level or skillLevel
runTest('upsertImportedPokemonToBox upgrades existing Pokemon and preserves custom nickname and ribbon', () => {
  const userBox = [{
    uid: 'pkm_test_02', name: '噴火龍', pokemonId: '6', level: 35, skillLevel: 2,
    nature: '內斂', subskills: ['食材機率提升M'], ing1: '暖暖醬菜', nickname: '噴火老將', ribbon: 3
  }];

  const incomingUpgrade = {
    name: '噴火龍', pokemonId: '6', level: 55, skillLevel: 4, nature: '內斂',
    subskills: ['食材機率提升M', '幫手獎勵'], ing1: '暖暖醬菜', ing2: '特選薑', nickname: '', ribbon: 1
  };

  const res = upsertImportedPokemonToBox(incomingUpgrade, userBox);
  assert.strictEqual(res.status, 'upgraded', 'Higher level entry must return status upgraded');
  assert.strictEqual(userBox.length, 1, 'Box length should remain 1');
  assert.strictEqual(userBox[0].level, 55, 'Level must be upgraded to 55');
  assert.strictEqual(userBox[0].skillLevel, 4, 'Skill level must be upgraded to 4');
  assert.strictEqual(userBox[0].nickname, '噴火老將', 'Existing custom nickname must be preserved');
  assert.strictEqual(userBox[0].ribbon, 3, 'Higher existing ribbon must be preserved');
  assert.strictEqual(userBox[0].ing2, '特選薑', 'New unlocked ingredient slot must be populated');
  assert.deepStrictEqual(userBox[0].subskills, ['食材機率提升M', '幫手獎勵'], 'Subskills must be updated');
  assert(userBox[0].updatedAt, 'updatedAt timestamp must be set');
});

// 4. upsertImportedPokemonToBox adds new non-conflicting Pokemon (status: 'added')
runTest('upsertImportedPokemonToBox adds new non-conflicting Pokemon', () => {
  const userBox = [{
    uid: 'pkm_test_03', name: '卡比獸', pokemonId: '143', level: 50, nature: '淘氣'
  }];
  const incomingNew = {
    name: '耿鬼', pokemonId: '94', level: 40, skillLevel: 2, nature: '膽小',
    subskills: ['幫手支援S'], ing1: '幽靈菇'
  };

  const res = upsertImportedPokemonToBox(incomingNew, userBox);
  assert.strictEqual(res.status, 'added', 'New Pokemon must return status added');
  assert.strictEqual(userBox.length, 2, 'Box length must increase to 2');
  assert(res.entry.uid, 'New entry must have a unique uid');
  assert(res.entry.createdAt || res.entry.addedAt, 'New entry must have a timestamp');
});

// 5. Unified I18N engine properly outputs zh-TW, zh-CN (Simplified Chinese), and en-US strings without module wrappers
runTest('Unified I18N engine properly outputs zh-TW, zh-CN, and en-US strings', () => {
  let currentLang = 'zh-TW';
  I18N.getLanguage = () => currentLang;

  const sampleMap = { 'zh-TW': '寶可夢倉庫確認', 'en-US': 'Confirm Pokemon Box' };

  // zh-TW
  currentLang = 'zh-TW';
  assert.strictEqual(I18N.pick(sampleMap), '寶可夢倉庫確認', 'Must return Traditional Chinese in zh-TW');
  assert.strictEqual(I18N.t('box.ui_th_ing1'), '食1', 'Pre-resolved resource key must return zh-TW');

  // zh-CN
  currentLang = 'zh-CN';
  assert.strictEqual(I18N.pick(sampleMap), '宝可梦仓库确认', 'Must return Simplified Chinese in zh-CN');
  assert.strictEqual(I18N.t('box.ui_th_name_nickname'), '宝可梦 / 昵称', 'Pre-resolved resource key must return zh-CN');

  // en-US
  currentLang = 'en-US';
  assert.strictEqual(I18N.pick(sampleMap), 'Confirm Pokemon Box', 'Must return English in en-US');
  assert.strictEqual(I18N.t('box.ui_th_ing1'), 'Ing 1', 'Pre-resolved resource key must return en-US');
});

// 6. Authoritative getMainSkillMaxLevel check
runTest('getMainSkillMaxLevel returns correct max skill levels', () => {
  assert.strictEqual(getMainSkillMaxLevel(''), 6, 'Empty string must return 6');
  assert.strictEqual(getMainSkillMaxLevel(null), 6, 'Null must return 6');
  assert.strictEqual(getMainSkillMaxLevel('能量填充M'), 7, 'Charge Strength M must return 7');
  assert.strictEqual(getMainSkillMaxLevel('夢之碎片獲取S'), 8, 'Dream Shard Magnet S must return 8');
  assert.strictEqual(getMainSkillMaxLevel('料理強化S'), 7, 'Cooking Power-Up S must return 7');
  assert.strictEqual(getMainSkillMaxLevel('幫手加速（水）'), 6, 'Helper Boost must return 6');
  assert.strictEqual(getMainSkillMaxLevel('樹果遽增'), 6, 'Berry Burst must return 6');
  assert.strictEqual(getMainSkillMaxLevel('技能複製'), 7, 'Skill Copy must return 7');
  assert.strictEqual(getMainSkillMaxLevel('十項全能'), 7, 'All-Rounder must return 7');
});

// 7. Enhanced findSimilarPokemonInBox catches zero-padded IDs, subskill-seed upgrades, 1-slot tolerance & evolution lines
runTest('findSimilarPokemonInBox catches zero-padded IDs, Sub Skill Seed upgrades, and evolved forms without false positives', () => {
  const { findSimilarPokemonInBox, setAllPokemons } = UserBox;
  const pkmData = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'data.json'), 'utf8'));
  setAllPokemons(pkmData);

  const box = [
    {
      uid: 'pkm_blastoise_01', pokemonId: '009', name: '水箭龜', level: 64, skillLevel: 2,
      nature: '浮躁', ing1: '哞哞鮮奶', ing2: '放鬆可可', ing3: '放鬆可可',
      subskills: ['持有上限提升L', '食材機率提升S', '幫忙速度M', '持有上限提升S', '技能機率提升S']
    },
    {
      uid: 'pkm_wartortle_01', pokemonId: '8', name: '卡咪龜', level: 26, skillLevel: 2,
      nature: '冷靜', ing1: '哞哞鮮奶', ing2: '哞哞鮮奶', ing3: '豆製肉',
      subskills: ['食材機率提升M', '幫忙速度S', '持有上限提升M', '幫手獎勵', '技能機率提升S']
    }
  ];

  // Zero-padded ID ('009' vs '9') + Sub Skill Seed upgrade ('食材機率提升S' -> '食材機率提升M')
  const seedUpgraded = {
    pokemonId: '9', name: '水箭龜', level: 65, skillLevel: 2,
    nature: '浮躁', ing1: '哞哞鮮奶', ing2: '放鬆可可', ing3: '放鬆可可',
    subskills: ['持有上限提升L', '食材機率提升M', '幫忙速度M', '持有上限提升S', '技能機率提升S']
  };
  const m1 = findSimilarPokemonInBox(seedUpgraded, box);
  assert(m1 && m1.uid === 'pkm_blastoise_01', 'Must match existing Blastoise across 009/9 ID and Sub Skill Seed upgrade');

  // Evolution line match (卡咪龜 -> 水箭龜 with same nature, ingredients, and subskills)
  const evolvedBlastoise = {
    pokemonId: '9', name: '水箭龜', level: 30, skillLevel: 3,
    nature: '冷靜', ing1: '哞哞鮮奶', ing2: '哞哞鮮奶', ing3: '豆製肉',
    subskills: ['食材機率提升M', '幫忙速度S', '持有上限提升M', '幫手獎勵', '技能機率提升S']
  };
  const m2 = findSimilarPokemonInBox(evolvedBlastoise, box);
  assert(m2 && m2.uid === 'pkm_wartortle_01', 'Must match pre-evolution Wartortle when evolved into Blastoise');

  // Genuinely different Blastoise (different nature + different subskills + different ingredients) must NOT match
  const differentBlastoise = {
    pokemonId: '9', name: '水箭龜', level: 30, skillLevel: 1,
    nature: '固執', ing1: '哞哞鮮奶', ing2: '哞哞鮮奶', ing3: '哞哞鮮奶',
    subskills: ['樹果數量S', '幫忙速度M', '睡眠EXP獎勵', '活力回復獎勵', '夢之碎片獎勵']
  };
  assert.strictEqual(findSimilarPokemonInBox(differentBlastoise, box), null, 'Distinct Blastoise must not false-match');
});

// 8. Exact-match auto-pass, local-only staging before final submit, and atomic commit/discard
runTest('isExactPokemonMatch auto-passes 100% identical items and stages edits locally until commitBatchSession', () => {
  const { isExactPokemonMatch, setUserBox, getUserBox, startBatchReviewQueue, getActiveBatchSession, commitBatchSession, discardBatchSession } = UserBox;
  assert.strictEqual(typeof isExactPokemonMatch, 'function', 'isExactPokemonMatch must be exposed');

  const existing = {
    uid: 'pkm_exact_01', pokemonId: '9', name: '水箭龜', type: '水', specialty: '食材',
    level: 65, skillLevel: 2, nickname: '阿龜', nature: '浮躁', cleanseMint: false, ribbon: 4,
    ing1: '哞哞鮮奶', ing2: '放鬆可可', ing3: '放鬆可可',
    subskills: ['持有上限提升L', '食材機率提升M', '幫忙速度M', '持有上限提升S', '技能機率提升S']
  };
  setUserBox([existing], true);

  // 100% identical OCR (even with zero-padded ID and blank nickname) -> exact match true
  const exactParsed = {
    pokemonId: '009', name: '水箭龜', level: 65, skillLevel: 2, nature: '浮躁', cleanseMint: false, ribbon: 4,
    ing1: '哞哞鮮奶', ing2: '放鬆可可', ing3: '放鬆可可',
    subskills: ['持有上限提升L', '食材機率提升M', '幫忙速度M', '持有上限提升S', '技能機率提升S']
  };
  assert.strictEqual(isExactPokemonMatch(existing, exactParsed), true, '100% identical Pokemon must return true');

  // Any single difference (level +1 or different ing3) -> false
  assert.strictEqual(isExactPokemonMatch(existing, Object.assign({}, exactParsed, { level: 66 })), false, 'Level diff must return false');
  assert.strictEqual(isExactPokemonMatch(existing, Object.assign({}, exactParsed, { ing3: '哞哞鮮奶' })), false, 'Ingredient diff must return false');

  // Queue containing only 100% exact match -> auto-passes directly to staged summary with ZERO DB mutation
  startBatchReviewQueue([{ fileName: 'blastoise.jpg', imgSrc: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', parsed: exactParsed }], []);
  const session = getActiveBatchSession();
  assert(session && session.stagedItems.length === 1, 'Session must stage the uploaded screenshot');
  assert.strictEqual(session.stagedItems[0].action, 'auto_pass', '100% identical screenshot must auto_pass without prompt');
  assert.strictEqual(getUserBox().length, 1, 'userBox must remain untouched before commit');

  // Edit staged item locally (simulating user clicking row in summary list) -> still NOT written to userBox
  session.stagedItems[0].draftData.level = 68;
  session.stagedItems[0].action = 'overwrite';
  assert.strictEqual(getUserBox()[0].level, 65, 'userBox must still have Lv.65 before final submit');

  // Discard check: discard leaves userBox untouched
  discardBatchSession(true);
  assert.strictEqual(getUserBox()[0].level, 65, 'discardBatchSession must not mutate userBox');

  // Re-run and commit: atomic in-place update + new add with zero duplicates
  startBatchReviewQueue([{ fileName: 'blastoise.jpg', imgSrc: null, parsed: exactParsed }], []);
  const session2 = getActiveBatchSession();
  session2.stagedItems[0].draftData.level = 69;
  session2.stagedItems[0].action = 'overwrite';
  session2.stagedItems.push({
    index: 1, fileName: 'new_pika.jpg', imgSrc: null, parsed: null, action: 'add',
    targetUid: '', existingSnapshot: null,
    draftData: { pokemonId: '25', name: '皮卡丘', type: '電', specialty: '樹果', level: 20, skillLevel: 1, nickname: '', nature: '固執', cleanseMint: false, ribbon: 0, ing1: '特選蘋果', ing2: '特選蘋果', ing3: '特選蘋果', subskills: ['樹果數量S'] },
    diffCount: 0
  });
  const res = commitBatchSession();
  assert.strictEqual(res.upgraded, 1, 'Must commit 1 upgrade');
  assert.strictEqual(res.added, 1, 'Must commit 1 new Pokemon');
  assert.strictEqual(getUserBox().length, 2, 'Box must contain exactly 2 Pokemon (zero duplicates)');
  assert.strictEqual(getUserBox().find(p => p.uid === 'pkm_exact_01').level, 69, 'Existing Pokemon must be updated in-place to Lv.69');
});

// 9. Batch summary modal resolves Pokemon avatar icons via resolveBoxPokemonIcon (numeric, regional, special, failed, root & /app/)
runTest('openBatchSummaryModal resolves numeric, regional, special, and failed avatars via resolveBoxPokemonIcon', () => {
  const { setAllPokemons, setUserBox, startBatchReviewQueue, getActiveBatchSession, openBatchSummaryModal, discardBatchSession } = UserBox;
  assert.strictEqual(typeof openBatchSummaryModal, 'function', 'openBatchSummaryModal must be exposed');

  const pkmData = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'data.json'), 'utf8'));
  setAllPokemons(pkmData);

  const existingBlastoise = {
    uid: 'pkm_summary_009', pokemonId: '9', name: '水箭龜', type: '水', specialty: '食材',
    level: 65, skillLevel: 2, nickname: '', nature: '浮躁', cleanseMint: false, ribbon: 0,
    ing1: '哞哞鮮奶', ing2: '放鬆可可', ing3: '放鬆可可',
    subskills: ['持有上限提升L', '食材機率提升M', '幫忙速度M', '持有上限提升S', '技能機率提升S']
  };
  setUserBox([existingBlastoise], true);

  const exactBlastoise = {
    pokemonId: '009', name: '水箭龜', level: 65, skillLevel: 2, nature: '浮躁', cleanseMint: false, ribbon: 0,
    ing1: '哞哞鮮奶', ing2: '放鬆可可', ing3: '放鬆可可',
    subskills: ['持有上限提升L', '食材機率提升M', '幫忙速度M', '持有上限提升S', '技能機率提升S']
  };

  const mockModalEl = {
    id: 'box-batch-summary-modal',
    innerHTML: '',
    style: { display: 'none' },
    querySelector: () => null,
    querySelectorAll: () => []
  };

  const origGetElementById = sandbox.document.getElementById;
  const origGetItemIcon = sandbox.window.getItemIcon;
  const origMapExternal = sandbox.window.mapExternalToLocalAsset;
  const origLocation = sandbox.window.location;

  try {
    sandbox.document.getElementById = (id) => (id === 'box-batch-summary-modal' ? mockModalEl : origGetElementById(id));
    sandbox.window.getItemIcon = (item) => {
      if (!item) return '';
      const id = String(item.id || '');
      if (id === '7006') return 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png';
      if (id === '9001') return 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-halloween.png';
      return item.icon_url || '';
    };
    sandbox.window.mapExternalToLocalAsset = (raw) => {
      if (!raw) return '';
      const prefix = (sandbox.window.location && sandbox.window.location.pathname && sandbox.window.location.pathname.includes('/app/')) ? '../' : '';
      const match = String(raw).match(/\/pokemonsleep\/pokemon\/icon\/([^/?#]+)$/);
      return match ? `${prefix}assets/pokemon/icon/${match[1]}` : raw;
    };

    sandbox.window.location = { pathname: '/' };
    startBatchReviewQueue([{ fileName: 'blastoise.jpg', imgSrc: null, parsed: exactBlastoise }], []);
    const session = getActiveBatchSession();
    assert(session && Array.isArray(session.stagedItems) && session.stagedItems.length === 1, 'Session must stage auto-pass item');

    session.stagedItems.push(
      {
        index: 1, fileName: 'alolan_vulpix.jpg', imgSrc: null, parsed: null, action: 'add',
        targetUid: '', existingSnapshot: null,
        draftData: { pokemonId: '7006', name: '六尾（阿羅拉的樣子）', level: 15, nature: '膽小', ing1: '特選蘋果', subskills: [] },
        diffCount: 0
      },
      {
        index: 2, fileName: 'halloween_pika.jpg', imgSrc: null, parsed: null, action: 'add',
        targetUid: '', existingSnapshot: null,
        draftData: { pokemonId: '9001', name: '皮卡丘（萬聖節）', level: 25, nature: '固執', ing1: '特選蘋果', subskills: [] },
        diffCount: 0
      },
      {
        index: 3, fileName: 'bad_crop.jpg', imgSrc: null, parsed: null, action: 'failed',
        targetUid: '', existingSnapshot: null,
        draftData: null,
        diffCount: 0
      }
    );

    openBatchSummaryModal();
    const rootHtml = mockModalEl.innerHTML;
    assert(rootHtml.includes('src="assets/pokemon/icon/009.png"'), 'Root pathname must resolve numeric ID 009/9 to assets/pokemon/icon/009.png');
    assert(rootHtml.includes('src="assets/pokemon/icon/037-alolanvulpix.png"'), 'Root pathname must resolve regional ID 7006 to assets/pokemon/icon/037-alolanvulpix.png');
    assert(rootHtml.includes('src="assets/pokemon/icon/025-halloween.png"'), 'Root pathname must resolve special ID 9001 to assets/pokemon/icon/025-halloween.png');
    assert(!rootHtml.includes('assets/pokemon/9.png'), 'Summary modal must never emit legacy assets/pokemon/9.png fallback');
    assert(!rootHtml.includes('assets/pokemon/7006.png'), 'Summary modal must never emit legacy assets/pokemon/7006.png fallback');
    assert(rootHtml.includes('onerror="if(typeof handlePokemonIconError===\'function\'){handlePokemonIconError(this)}"'), 'Summary avatar img must include handlePokemonIconError onerror handler');
    assert(rootHtml.includes('box-summary-avatar-fallback'), 'Failed row with draftData: null must render box-summary-avatar-fallback');

    sandbox.window.location = { pathname: '/app/index.html' };
    openBatchSummaryModal();
    const appHtml = mockModalEl.innerHTML;
    assert(appHtml.includes('src="../assets/pokemon/icon/009.png"'), 'H5 /app/ pathname must resolve numeric ID 009/9 to ../assets/pokemon/icon/009.png');
    assert(appHtml.includes('src="../assets/pokemon/icon/037-alolanvulpix.png"'), 'H5 /app/ pathname must resolve regional ID 7006 to ../assets/pokemon/icon/037-alolanvulpix.png');
    assert(appHtml.includes('src="../assets/pokemon/icon/025-halloween.png"'), 'H5 /app/ pathname must resolve special ID 9001 to ../assets/pokemon/icon/025-halloween.png');
    assert(!appHtml.includes('assets/pokemon/9.png'), 'H5 summary modal must never emit legacy assets/pokemon/9.png fallback');
    assert(!appHtml.includes('assets/pokemon/7006.png'), 'H5 summary modal must never emit legacy assets/pokemon/7006.png fallback');
  } finally {
    discardBatchSession(true);
    sandbox.document.getElementById = origGetElementById;
    sandbox.window.getItemIcon = origGetItemIcon;
    sandbox.window.mapExternalToLocalAsset = origMapExternal;
    sandbox.window.location = origLocation;
    setUserBox([], true);
  }
});

console.log(`\nAll ${passedTests} tests passed successfully.`);
