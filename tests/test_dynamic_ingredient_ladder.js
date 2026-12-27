/**
 * Dynamic Ingredient Ladder Auto-Builder, Parity & Future-Proofing Test Suite
 * ===========================================================================
 * Verifies:
 * 1. Byte-for-byte parity between Python (scripts/build_ingredient_ladder.py)
 *    and JS (js/modules/wiki/wiki_ladder_builder.js).
 * 2. Complete data/data.json coverage (zero missing final evolutions across all 20 tracks).
 * 3. Unified Lv.60 Ideal Energy (0.45x) formula accuracy & duplicate-slot handling.
 * 4. Multi-form same-ID same-icon dedupe (Gourgeist) + 8 Eeveelutions consolidation,
 *    while preserving distinct-icon forms (Alolan, Holiday, Toxtricity Amped/Low Key).
 * 5. Final Evolution toggle (#ladder-final-only-switch) + rare-track (<2 final) safety floor.
 * 6. Automatic 21st+ new ingredient track creation & dynamic top-recipe resolution from recipes.json.
 * 7. Live runtime auto-refresh on 'pokemon-data-updated' & 'recipes-data-updated' events.
 * 8. Zero Emojis & Zero Decorative Glyphs compliance.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const { dexCoverageErrors } = require('./lib/dex_coverage');
const DATA_JSON = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'data.json'), 'utf8'));
const RECIPES_JSON = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'recipes.json'), 'utf8'));
const LADDER_JSON = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'ladder_lv60.json'), 'utf8'));
const WIKI_JS = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki.js'), 'utf8');
const BUILDER_JS = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'wiki', 'wiki_ladder_builder.js'), 'utf8');
const PYTHON_BUILDER_PATH = path.join(ROOT_DIR, 'scripts', 'build_ingredient_ladder.py');

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error(`  [FAIL] ${msg}`);
  }
}

function assertEquals(actual, expected, msg) {
  if (actual === expected) {
    passed++;
  } else {
    failed++;
    console.error(`  [FAIL] ${msg} (Expected: ${JSON.stringify(expected)}, Got: ${JSON.stringify(actual)})`);
  }
}

function createWikiEnv(pokemonList, recipesList) {
  const listeners = Object.create(null);
  const domElements = Object.create(null);
  const coordContainer = { id: 'wiki-ingredient-ladder-coordinate', innerHTML: '', style: { setProperty: () => {} } };
  const finalSwitch = { id: 'ladder-final-only-switch', checked: true };
  domElements['wiki-ingredient-ladder-coordinate'] = coordContainer;
  domElements['ladder-final-only-switch'] = finalSwitch;

  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    CustomEvent: function (type, init) { this.type = type; this.detail = init && init.detail; },
    localStorage: {
      _m: new Map(),
      getItem(k) { return this._m.has(k) ? this._m.get(k) : null; },
      setItem(k, v) { this._m.set(k, String(v)); },
      removeItem(k) { this._m.delete(k); }
    },
    document: {
      body: { classList: { contains: () => false, add: () => {}, remove: () => {} }, appendChild: () => {} },
      getElementById: (id) => domElements[id] || null,
      querySelectorAll: (sel) => {
        if (sel === '#ladder-final-only-switch') return [finalSwitch];
        return [];
      },
      querySelector: () => null,
      createElement: () => ({ id: '', className: '', innerHTML: '', style: {}, setAttribute: () => {}, addEventListener: () => {} }),
      addEventListener: () => {}
    },
    window: null
  };
  sandbox.window = sandbox;
  sandbox.window.I18N = {
    getLanguage: () => 'zh-TW',
    t: (k, d) => d,
    getIngredientName: (n) => n,
    getPokemonName: (n) => n,
    getMainSkillName: (n) => n,
    getSpecialtyName: (n) => n,
    toSimplified: (s) => s
  };
  sandbox.window.LV60_COORDINATE_LADDER_DATA = LADDER_JSON;
  if (pokemonList) {
    sandbox.window.allPokemons = pokemonList;
    sandbox.window.PokemonApp = { allPokemons: pokemonList };
  }
  if (recipesList) {
    sandbox.window.allRecipes = recipesList;
    sandbox.window.__RECIPES_CACHE__ = recipesList;
  }
  sandbox.window.addEventListener = (type, fn) => {
    if (!listeners[type]) listeners[type] = [];
    listeners[type].push(fn);
  };
  sandbox.window.dispatchEvent = (evt) => {
    const fns = listeners[evt.type] || [];
    fns.forEach(fn => fn(evt));
  };

  vm.createContext(sandbox);
  vm.runInContext(WIKI_JS, sandbox);
  return { sandbox, WikiDB: sandbox.WikiDB, coordContainer, finalSwitch };
}

console.log('======================================================');
console.log('  Dynamic Ingredient Ladder Auto-Builder Test Suite');
console.log('======================================================');

// Suite 1: Python vs JS Byte-for-Byte Parity
console.log('\n[Suite 1] Python vs JS Deterministic Parity');
{
  const { WikiDB } = createWikiEnv(DATA_JSON, RECIPES_JSON);
  assert(typeof WikiDB.buildDynamicIngredientLadder === 'function', 'WikiDB exports buildDynamicIngredientLadder');
  assert(typeof WikiDB.getActiveCoordinateLadderData === 'function', 'WikiDB exports getActiveCoordinateLadderData');
  assert(typeof WikiDB.getDynamicTopRecipeForIngredient === 'function', 'WikiDB exports getDynamicTopRecipeForIngredient');
  assert(typeof WikiDB.toggleLadderFinalOnly === 'function', 'WikiDB exports toggleLadderFinalOnly');
  assert(typeof WikiDB.getLadderFinalOnly === 'function', 'WikiDB exports getLadderFinalOnly');

  const jsBuilt = WikiDB.buildDynamicIngredientLadder(DATA_JSON, { finalOnly: true, minFinalSafetyFloor: 2 });
  const pyOut = execFileSync(
    'python3',
    ['-c', 'import json, sys; sys.path.insert(0, "scripts"); import build_ingredient_ladder as b; d=json.load(open("data/data.json", encoding="utf-8")); print(json.dumps(b.build_dynamic_ingredient_ladder(d, final_only=True, min_final_safety_floor=2), ensure_ascii=False))'],
    { cwd: ROOT_DIR, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }
  );
  const pyBuilt = JSON.parse(pyOut);

  assertEquals(JSON.stringify(jsBuilt), JSON.stringify(pyBuilt), 'JS and Python builders produce 100% identical JSON');
  assertEquals(JSON.stringify(jsBuilt), JSON.stringify(LADDER_JSON), 'Static data/ladder_lv60.json matches dynamic builder 100%');

  const jsBuiltAll = WikiDB.buildDynamicIngredientLadder(DATA_JSON, { finalOnly: false, minFinalSafetyFloor: 2 });
  const pyOutAll = execFileSync(
    'python3',
    ['-c', 'import json, sys; sys.path.insert(0, "scripts"); import build_ingredient_ladder as b; d=json.load(open("data/data.json", encoding="utf-8")); print(json.dumps(b.build_dynamic_ingredient_ladder(d, final_only=False, min_final_safety_floor=2), ensure_ascii=False))'],
    { cwd: ROOT_DIR, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }
  );
  assertEquals(JSON.stringify(jsBuiltAll), JSON.stringify(JSON.parse(pyOutAll)), 'JS and Python builders produce 100% identical JSON when finalOnly=false');
}

// Suite 2: Complete data.json Coverage (Zero Missing Final Evolutions)
console.log('\n[Suite 2] Zero Missing Final Evolutions Across All Tracks');
{
  const { WikiDB } = createWikiEnv(DATA_JSON, RECIPES_JSON);
  const tracks = WikiDB.getActiveCoordinateLadderData(true);
  const byTrackName = new Map(tracks.map(t => [t.name, new Set(t.pokemon.map(p => p.name))]));
  const eeveelutions = new Set(['水伊布', '雷伊布', '火伊布', '太陽伊布', '月亮伊布', '葉伊布', '冰伊布', '仙子伊布']);
  const hiddenMythicals = new Set(['夢幻', '達克萊伊']);

  let missingCount = 0;
  let finalWithStats = 0;
  let finalIngredientPairs = 0;
  DATA_JSON.forEach(p => {
    if (p.is_final !== '〇') return;
    if (p.stats_pending) return; // Placeholder rows are not on the published ladder yet
    if (!p.interval || !p.ingredient_rate) return; // Skip unreleased Pokemon without stats yet
    const namedIngs = (p.ingredients || []).filter(ing => ing && ing.name);
    if (namedIngs.length) {
      finalWithStats++;
      finalIngredientPairs += namedIngs.length;
    }
    if (hiddenMythicals.has(p.name_cn) || String(p.id) === '151' || String(p.id) === '491') return;
    const expectedName = eeveelutions.has(p.name_cn)
      ? '伊布家族（8種進化）'
      : (p.name_cn.startsWith('南瓜怪人') ? '南瓜怪人' : p.name_cn);
    (p.ingredients || []).forEach(ing => {
      const members = byTrackName.get(ing.name);
      if (!members || !members.has(expectedName)) {
        missingCount++;
        console.error(`  Missing: ${ing.name} -> ${expectedName} (${p.name_cn})`);
      }
    });
  });
  assertEquals(missingCount, 0, 'Every final-evolution (Pokemon, Ingredient) pair in data.json appears in its track');
  const coverageErrors = dexCoverageErrors(DATA_JSON, {
    ingredient: { final_with_stats: finalWithStats, final_ingredient_pairs: finalIngredientPairs }
  });
  assertEquals(coverageErrors.length, 0, `Ingredient ladder counts match the checked-in snapshot (${coverageErrors.join('; ')})`);

  // Spot-check previously missing Pokemon
  const findEntry = (trackId, name) => {
    const t = tracks.find(x => x.id === trackId);
    return t ? t.pokemon.find(p => p.name === name) : null;
  };
  const whimNuts = findEntry('snackablenuts', '風妖精');
  const whimAvocado = findEntry('glossyavocado', '風妖精');
  const whimTomato = findEntry('tomato', '風妖精');
  const amoongussTomato = findEntry('tomato', '敗露球菇');
  const mewtwoSoy = findEntry('soybeans', '超夢');
  const mewApple = findEntry('apple', '夢幻');
  const darkraiCoffee = findEntry('coffee', '達克萊伊');
  const toxicroakSausage = findEntry('sausage', '毒骷蛙');

  assert(whimNuts && whimNuts.count === 84 && whimNuts.isTop === true, 'Whimsicott ranks #1 in snackablenuts (AAA 84)');
  assert(whimAvocado && whimAvocado.count === 48 && whimAvocado.recipe === 'ABB', 'Whimsicott ranks #2 in glossyavocado (ABB 48)');
  assert(whimTomato && whimTomato.count === 66 && whimTomato.recipe === 'XXC', 'Whimsicott ranks in tomato (XXC 66)');
  assert(amoongussTomato && amoongussTomato.count === 47 && amoongussTomato.recipe === 'XXC', 'Amoonguss ranks in tomato (XXC 47)');
  assert(mewtwoSoy && mewtwoSoy.count === 35, 'Mewtwo appears in soybeans (35)');
  assert(!mewApple, 'Mew (151) is hidden by default in the Ingredient Ladder');
  assert(!darkraiCoffee, 'Darkrai (491) is hidden by default in the Ingredient Ladder');
  assert(!tracks.some(t => t.pokemon.some(p => p.name === '夢幻' || p.name === '達克萊伊')), 'Neither Mew nor Darkrai appears on any default Ingredient Ladder track');
  const tracksWithMythicals = WikiDB.buildDynamicIngredientLadder(DATA_JSON, { finalOnly: true, includeMythicals: true });
  const mewOptIn = tracksWithMythicals.find(t => t.id === 'apple').pokemon.find(p => p.name === '夢幻');
  const darkraiOptIn = tracksWithMythicals.find(t => t.id === 'coffee').pokemon.find(p => p.name === '達克萊伊');
  assert(mewOptIn && mewOptIn.specialty === '全部', 'Mew can still be opt-in included when includeMythicals: true');
  assert(darkraiOptIn && darkraiOptIn.specialty === '全部', 'Darkrai can still be opt-in included when includeMythicals: true');
  assert(toxicroakSausage && toxicroakSausage.count === 64 && toxicroakSausage.recipe === 'ABB', 'Toxicroak B==C slot sausage calculates ABB 64 cleanly');
}

// Suite 3: Multi-Form Deduplication & Distinct Forms Preservation
console.log('\n[Suite 3] Multi-Form Deduplication & Distinct Forms Preservation');
{
  const { WikiDB } = createWikiEnv(DATA_JSON, RECIPES_JSON);
  const tracks = WikiDB.getActiveCoordinateLadderData(true);

  ['pumpkin', 'soybeans', 'potato'].forEach(tid => {
    const gourgeists = tracks.find(t => t.id === tid).pokemon.filter(p => p.name.includes('南瓜怪人'));
    assertEquals(gourgeists.length, 1, `${tid} consolidates 4 Gourgeist sizes into 1 entry`);
    assertEquals(gourgeists[0].name, '南瓜怪人', `${tid} consolidated Gourgeist uses clean name`);
  });

  const milkNames = tracks.find(t => t.id === 'milk').pokemon.map(p => p.name);
  assert(milkNames.includes('顫弦蠑螈（高調的樣子）') && milkNames.includes('顫弦蠑螈（低調的樣子）'), 'Distinct-icon Toxtricity forms remain separate');

  const appleNames = tracks.find(t => t.id === 'apple').pokemon.map(p => p.name);
  assert(appleNames.includes('皮卡丘（萬聖節）') && appleNames.includes('皮卡丘（船長）'), 'Distinct-icon Pikachu forms remain separate');
}

// Suite 4: Final Evolution Toggle + Rare-Track Safety Floor
console.log('\n[Suite 4] Final Evolution Toggle & Rare-Track Safety Floor');
{
  const { WikiDB, finalSwitch } = createWikiEnv(DATA_JSON, RECIPES_JSON);
  assertEquals(WikiDB.getLadderFinalOnly(), true, 'ladderFinalOnly defaults to true');

  const defaultTracks = WikiDB.getActiveCoordinateLadderData();
  const defaultNuts = defaultTracks.find(t => t.id === 'snackablenuts').pokemon.map(p => p.name);
  const defaultHoney = defaultTracks.find(t => t.id === 'honey').pokemon.map(p => p.name);
  assert(defaultNuts.includes('風妖精') && defaultNuts.includes('雪绒蛾'), 'Snackablenuts final-only view includes Whimsicott and Frosmoth');
  assert(!defaultNuts.includes('木棉球'), 'Snackablenuts no longer auto-includes Cottonee after a second final evolution arrived');
  assert(!defaultHoney.includes('妙蛙種子'), 'Normal track excludes pre-evo Bulbasaur when finalOnly=true');

  WikiDB.toggleLadderFinalOnly(false);
  assertEquals(WikiDB.getLadderFinalOnly(), false, 'toggleLadderFinalOnly(false) disables final-only filter');
  assertEquals(finalSwitch.checked, false, 'toggleLadderFinalOnly syncs #ladder-final-only-switch checkbox');

  const allTracks = WikiDB.getActiveCoordinateLadderData();
  const allHoney = allTracks.find(t => t.id === 'honey').pokemon.map(p => p.name);
  assert(allHoney.includes('妙蛙種子'), 'Normal track includes pre-evo Bulbasaur when finalOnly=false');

  WikiDB.resetLadderFilters();
  assertEquals(WikiDB.getLadderFinalOnly(), true, 'resetLadderFilters restores ladderFinalOnly to true');
  assertEquals(finalSwitch.checked, true, 'resetLadderFilters restores #ladder-final-only-switch checked=true');
}

// Suite 5: Future 21st+ Brand-New Ingredient & Recipe Auto-Discovery + Live Sync Event
console.log('\n[Suite 5] Future 21st+ Ingredient Auto-Discovery & Live Event Refresh');
{
  const syntheticPkm = {
    id: '9999',
    formatted_no: '9999',
    name_cn: '星塵精靈',
    name_en: 'Stardust Sprite',
    specialty: '食材',
    interval: '00:40:00',
    ingredient_rate: '25.00%',
    is_final: '〇',
    icon_url: 'https://www.serebii.net/pokemonsleep/pokemon/icon/9999.png',
    ingredients: [
      { name: '星塵莓果', icon: 'https://www.serebii.net/pokemonsleep/ingredients/stardustberry.png', l1: '2', l30: '5', l60: '7' },
      { name: '嫩亮酪梨', icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png', l30: '4', l60: '6' },
      { name: '好眠番茄', icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png', l60: '10' }
    ]
  };
  const syntheticRecipe = {
    name_cn: '星塵特調蛋糕',
    name_en: 'Stardust Special Cake',
    category: '甜點',
    base_energy: 29500,
    icon: 'https://www.serebii.net/pokemonsleep/meals/stardustcake.png',
    ingredients: [
      { name: '星塵莓果', count: 25 },
      { name: '嫩亮酪梨', count: 18 }
    ]
  };

  const extendedPkm = DATA_JSON.concat([syntheticPkm]);
  const extendedRecipes = RECIPES_JSON.concat([syntheticRecipe]);
  const { sandbox, WikiDB, coordContainer } = createWikiEnv(DATA_JSON, RECIPES_JSON);

  // Initial render has 20 tracks
  const initialHtml = WikiDB.renderCoordinateLadder();
  assert(!initialHtml.includes('星塵精靈'), 'Initial render does not include synthetic Pokemon');

  // Simulate live data.json + recipes.json update arriving via CustomEvent
  sandbox.window.allPokemons = extendedPkm;
  sandbox.window.PokemonApp.allPokemons = extendedPkm;
  sandbox.window.allRecipes = extendedRecipes;
  sandbox.window.__RECIPES_CACHE__ = extendedRecipes;
  sandbox.window.dispatchEvent(new sandbox.CustomEvent('pokemon-data-updated', { detail: extendedPkm }));

  const liveTracks = WikiDB.getActiveCoordinateLadderData();
  assertEquals(liveTracks.length, 21, 'Brand-new 21st ingredient auto-creates 21st track');
  const newTrack = liveTracks.find(t => t.id === 'stardustberry');
  assert(newTrack && newTrack.name === '星塵莓果', 'Derived new track id=stardustberry from icon filename');
  assert(newTrack.pokemon.length === 1 && newTrack.pokemon[0].name === '星塵精靈', 'Synthetic Pokemon ranks in new 21st track');

  const avocadoWithNew = liveTracks.find(t => t.id === 'glossyavocado').pokemon.find(p => p.name === '星塵精靈');
  assert(avocadoWithNew && avocadoWithNew.recipe === 'ABB' && avocadoWithNew.count > 50, 'Synthetic Pokemon auto-ranks in existing glossyavocado track');

  const derivedDish = WikiDB.getDynamicTopRecipeForIngredient('stardustberry', '星塵莓果');
  assertEquals(derivedDish.name, '星塵特調蛋糕', 'Auto-derives highest-energy recipe for 21st ingredient');
  assertEquals(derivedDish.need, 25, 'Auto-derives exact per-meal need (25) for 3-meal passing line');

  // Verify max-consumption priority over higher base_energy
  const maxConsumpOverride = [
    { name_cn: '高能量少料菜', name_en: 'High Energy Low Need', category: '咖哩', base_energy: 30000, ingredients: [{ name: '特選蘋果', count: 10 }] },
    { name_cn: '最高消耗大菜', name_en: 'Max Consumption Dish', category: '甜點', base_energy: 18000, ingredients: [{ name: '特選蘋果', count: 40 }] }
  ];
  const overrideDish = WikiDB.getDynamicTopRecipeForIngredient('apple', '特選蘋果', maxConsumpOverride);
  assertEquals(overrideDish.name, '最高消耗大菜', 'Prioritizes highest ingredient consumption over higher base_energy');
  assertEquals(overrideDish.need, 40, 'Returns exact max consumption need (40)');

  const liveAppleDish = WikiDB.getDynamicTopRecipeForIngredient('apple', '特選蘋果');
  assertEquals(liveAppleDish.name, '電光香料可樂', 'Live apple key dish is Zing Zap Spiced Cola');
  assertEquals(liveAppleDish.need, 35, 'Live apple key dish need is 35');

  const liveTomatoDish = WikiDB.getDynamicTopRecipeForIngredient('tomato', '好眠番茄');
  assertEquals(liveTomatoDish.name, '打草結沙拉捲', 'Live tomato key dish is Grass Knot Salad Wrap');
  assertEquals(liveTomatoDish.need, 33, 'Live tomato key dish need is 33');

  assert(coordContainer.innerHTML.includes('星塵精靈'), 'Live pokemon-data-updated event refreshes coordinate ladder DOM automatically');
  assert(coordContainer.innerHTML.includes('星塵莓果'), 'Refreshed DOM displays brand-new 21st ingredient track');
  assert(!coordContainer.innerHTML.includes('undefined'), 'Refreshed DOM has zero undefined text tokens');
}

// Suite 6: Zero Emoji & Zero Decorative Glyphs Compliance
console.log('\n[Suite 6] Zero Emoji & Zero Decorative Glyphs Compliance');
{
  const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  const glyphRe = /[★☆]|\[★\]|\[☆\]|\[\*\]|\[\+\]|\[#\]/;
  const pySrc = fs.readFileSync(PYTHON_BUILDER_PATH, 'utf8');
  assert(!emojiRe.test(BUILDER_JS) && !glyphRe.test(BUILDER_JS), 'wiki_ladder_builder.js complies with Zero Emoji & Zero Glyph rules');
  assert(!emojiRe.test(pySrc) && !glyphRe.test(pySrc), 'build_ingredient_ladder.py complies with Zero Emoji & Zero Glyph rules');
}

// Suite 7: R2 Bounds/Click Safety & R3 Top-3 + Ingredient Selection Skill Badges
console.log('\n[Suite 7] R2 Bounds & R3 Top-3 / Ingredient Selection Skill Badges');
{
  const { sandbox, WikiDB } = createWikiEnv(DATA_JSON, RECIPES_JSON);

  assert(typeof WikiDB.hasPokemonIngSelectSkill === 'function', 'WikiDB exports hasPokemonIngSelectSkill');

  const ingSelectNames = ['穿山鼠', '穿山王', '黑暗鴉', '烏鴉頭頭', '大嘴娃', '石居蟹', '岩殿居蟹', '摔角鷹人', '萌虻', '蝶結萌虻'];
  ingSelectNames.forEach(name => {
    assert(WikiDB.hasPokemonIngSelectSkill(name) === true, `hasPokemonIngSelectSkill("${name}") returns true`);
  });
  assert(WikiDB.hasPokemonIngSelectSkill('妙蛙花') === false, 'hasPokemonIngSelectSkill("妙蛙花") returns false');
  assert(WikiDB.hasPokemonIngSelectSkill('敗露球菇') === false, 'hasPokemonIngSelectSkill("敗露球菇") returns false');

  // Render with default settings (isLadderSkillDrawExpected = false, ladderTop15Only = true, ladderFinalOnly = true)
  const htmlDefault = WikiDB.renderCoordinateLadder();

  // R2: Every node left style must use clamp(12px, ..., calc(100% - 12px))
  const leftMatches = [...htmlDefault.matchAll(/class="ladder-node[^"]*"[^>]*style="left:\s*([^;"]+);/g)].map(m => m[1]);
  assert(leftMatches.length > 50, 'Rendered ladder has >50 nodes with left style');
  const unclampedCount = leftMatches.filter(expr => !expr.startsWith('clamp(12px,') || !expr.endsWith('calc(100% - 12px))')).length;
  assertEquals(unclampedCount, 0, 'Every main and tail node left style is clamped inside [12px, calc(100% - 12px)]');

  // R2: Mushroom track Amoonguss AAX must not have negative offsetPx at left boundary
  const mushroomTrackSection = htmlDefault.split('data-ladder-ing="mushroom"')[1].split('data-ladder-ing="')[0];
  const amoongussNodeMatch = mushroomTrackSection.match(/<div class="ladder-node[^"]*"[^>]*data-pkm="敗露球菇"[^>]*data-recipe="AAX"[^>]*style="left:\s*([^;"]+);/);
  assert(amoongussNodeMatch, 'Mushroom track contains 敗露球菇 AAX node');
  assert(!amoongussNodeMatch[1].includes('+-') && !amoongussNodeMatch[1].includes('+ -'), `敗露球菇 AAX left style has no negative stagger offset: ${amoongussNodeMatch[1]}`);

  // R2: Keyboard activation present on clickable headers
  assert(htmlDefault.includes("onkeydown=\"if(event.key==='Enter'||event.key===' '){event.preventDefault();window.WikiDB.openIngredientRankingModal('mushroom');}\""), 'Clickable track headers support Enter/Space keyboard activation');

  // R3: Verify Top-3 + Ing Select skill badge filtering across all tracks (with Top15 off to test all nodes)
  WikiDB.toggleLadderTop15(false);
  const htmlAll = WikiDB.renderCoordinateLadder();
  const trackChunks = htmlAll.split(/data-ladder-ing="([^"]+)"/);
  // trackChunks: [prefix, ingId1, chunk1, ingId2, chunk2, ...]
  let totalCheckedTracks = 0;
  let totalHiddenBadges = 0;
  let totalIngSelectBadges = 0;
  let totalRibbon2kBadges = 0;
  for (let i = 1; i < trackChunks.length; i += 2) {
    const ingId = trackChunks[i];
    const body = trackChunks[i + 1].split('<!-- 獨立美味尾巴')[0];
    const nodeBlocks = body.split('<div class="ladder-node ').slice(1);
    if (nodeBlocks.length === 0) continue;
    totalCheckedTracks++;
    const counts = nodeBlocks.map(b => {
      const m = b.match(/class="text-success font-bold">(\d+)/);
      return m ? parseInt(m[1], 10) : 0;
    });
    const distinct = [...new Set(counts)].sort((a, b) => b - a);
    const threshold = distinct[Math.min(2, distinct.length - 1)];
    nodeBlocks.forEach((b, idx) => {
      const pkmM = b.match(/data-pkm="([^"]+)"/);
      const pkmName = pkmM ? pkmM[1] : '';
      const count = counts[idx];
      const hasIngSkill = WikiDB.hasPokemonIngSelectSkill(pkmName);
      const isRibbon2k = b.includes('data-ribbon-2000h="1"');
      const hasBadge = b.includes('class="node-count-badge');
      const isHoverOnly = b.includes('node-count-hover-only');
      const hasVisibleBadge = hasBadge && !isHoverOnly;
      const shouldShow = count >= threshold || hasIngSkill || isRibbon2k;
      if (!hasBadge || hasVisibleBadge !== shouldShow || isHoverOnly === shouldShow) {
        assert(false, `Track ${ingId} node ${pkmName} (${count}, threshold=${threshold}, ingSkill=${hasIngSkill}, ribbon2k=${isRibbon2k}): badge=${hasBadge}, hoverOnly=${isHoverOnly}, expectedVisible=${shouldShow}`);
      }
      if (isHoverOnly) totalHiddenBadges++;
      if (hasIngSkill) {
        assert(b.includes('node-has-ing-select') && b.includes('badge-ing-select'), `Ing-select node ${pkmName} on ${ingId} has special classes`);
        totalIngSelectBadges++;
      }
      if (isRibbon2k) {
        assert(b.includes('node-has-ribbon-2000h') && b.includes('badge-ribbon-2000h'), `2000h ribbon node ${pkmName} on ${ingId} has special classes`);
        totalRibbon2kBadges++;
      }
      // Full yield must still exist in tooltip
      assert(b.includes(`class="text-success font-bold">${count}`), `Tooltip preserves full yield ${count} for ${pkmName}`);
    });
  }
  assert(totalCheckedTracks === 20, `Checked all 20 tracks (19 main + tail), got ${totalCheckedTracks}`);
  assert(totalHiddenBadges > 50, `Non-Top-3 non-skill nodes mark .node-count-badge as .node-count-hover-only (${totalHiddenBadges} hover-only)`);
  assert(totalIngSelectBadges >= 6, `Ingredient Selection skill Pokemon retain badges (${totalIngSelectBadges} shown)`);
  assert(totalRibbon2kBadges === 1, `2000h Good-Night Ribbon Ingredient Specialist AAA node retains badge (${totalRibbon2kBadges} shown)`);

  // Also test pre-evolution 萌虻 (Cutiefly) rendered on live ladder when finalOnly = false
  WikiDB.toggleLadderFinalOnly(false);
  const htmlWithPreEvo = WikiDB.renderCoordinateLadder();
  assert(htmlWithPreEvo.includes('data-pkm="萌虻"') && htmlWithPreEvo.includes('node-has-ing-select'), 'Pre-evolution 萌虻 gets node-has-ing-select when finalOnly=false');
  WikiDB.toggleLadderFinalOnly(true);
  WikiDB.toggleLadderTop15(true);
}

// Suite 8: 2000h Good-Night Ribbon Algorithmic Outperformer Auto-Detection
console.log('\n[Suite 8] 2000h Good-Night Ribbon Algorithmic Outperformer Auto-Detection');
{
  const { WikiDB } = createWikiEnv(DATA_JSON, RECIPES_JSON);
  const tracksFinalOnly = WikiDB.buildDynamicIngredientLadder(DATA_JSON, { finalOnly: true, minFinalSafetyFloor: 2 });
  const tracksAll = WikiDB.buildDynamicIngredientLadder(DATA_JSON, { finalOnly: false, minFinalSafetyFloor: 2 });

  const ribbonSpecies = new Set();
  tracksFinalOnly.forEach(t => {
    t.pokemon.forEach(p => {
      if (p.isRibbon2000h) ribbonSpecies.add(p.name);
    });
  });

  const expectedRibbonSpecies = ['吉利蛋'];
  assertEquals(ribbonSpecies.size, expectedRibbonSpecies.length, 'Only Ingredient Specialist non-finals strictly beating final evo qualify for 2000h ribbon');
  assert(ribbonSpecies.has('吉利蛋'), '2000h Ingredient Specialist outperformer auto-detected: 吉利蛋');

  // Verify non-Ingredient-Specialist ribbon outperformers & non-qualifying pre-evos are excluded when finalOnly=true
  const excludedNames = ['沼躍魚', '水躍魚', '夢妖', '森林蜥蜴', '木守宮', '過動猿', '大岩蛇', '皮卡丘', '黑暗鴉', '狃拉', '伊布'];
  excludedNames.forEach(name => {
    assert(!ribbonSpecies.has(name), `Non-Ingredient or non-qualifying pre-evo excluded from 2000h outperformers: ${name}`);
  });

  const findEntry = (tracks, trackId, name) => {
    const t = tracks.find(x => x.id === trackId);
    return t ? t.pokemon.find(p => p.name === name) : null;
  };

  // Chansey #113 (-12%, 1 evo left) shows ONLY AAA on Egg (83, #1 overall) under finalOnly=true; no Potato/Honey clutter
  const chanseyEgg = findEntry(tracksFinalOnly, 'egg', '吉利蛋');
  const blisseyEgg = findEntry(tracksFinalOnly, 'egg', '幸福蛋');
  const chanseyPotato = findEntry(tracksFinalOnly, 'potato', '吉利蛋');
  const chanseyHoney = findEntry(tracksFinalOnly, 'honey', '吉利蛋');
  assert(chanseyEgg && chanseyEgg.count === 83 && chanseyEgg.isTop === true, 'Chansey (2000h) takes #1 on Egg track (AAA 83, isTop=true)');
  assert(chanseyEgg && chanseyEgg.variants.length === 1 && chanseyEgg.variants[0].recipe === 'AAA', 'Chansey (2000h) under finalOnly=true renders AAA variant only');
  assert(blisseyEgg && blisseyEgg.count === 78 && blisseyEgg.isTop === false, 'Blissey is 78 (isTop=false) behind 2000h Chansey on Egg track');
  assert(chanseyEgg && chanseyEgg.isFinal === false && chanseyEgg.isRibbon2000h === true && chanseyEgg.ribbonHours === 2000 && chanseyEgg.ribbonSpeedPct === 12 && chanseyEgg.ribbonSpeedDiscount === 0.12, 'Chansey carries full 2000h -12% ribbon metadata');
  assert(chanseyEgg.variants.every(v => v.isRibbon2000h === true && v.ribbonHours === 2000 && v.ribbonSpeedPct === 12 && v.ribbonSpeedDiscount === 0.12), 'Chansey variants inherit full 2000h ribbon metadata');
  assert(!chanseyPotato && !chanseyHoney, 'Non-AAA tracks (Potato ABB / Honey XXC) do not show 2000h Chansey under finalOnly=true');

  // Verify finalOnly=false upgrades qualifying species in-place with zero duplicate species per track
  let dupeCount = 0;
  tracksAll.forEach(t => {
    const seen = new Set();
    t.pokemon.forEach(p => {
      if (seen.has(p.name)) dupeCount++;
      seen.add(p.name);
    });
  });
  assertEquals(dupeCount, 0, 'finalOnly=false has zero duplicate species entries on any track');
  const chanseyAllEgg = findEntry(tracksAll, 'egg', '吉利蛋');
  assert(chanseyAllEgg && chanseyAllEgg.count === 83 && chanseyAllEgg.isRibbon2000h === true, 'finalOnly=false uses upgraded 2000h Chansey entry (83)');

  // Snackablenuts now has multiple final evolutions, so the rare-track floor no longer keeps Cottonee
  const cottoneeFinal = findEntry(tracksFinalOnly, 'snackablenuts', '木棉球');
  assert(!cottoneeFinal, 'finalOnly=true excludes Cottonee from snackablenuts after Frosmoth debut');
  const cottoneeAll = findEntry(tracksAll, 'snackablenuts', '木棉球');
  assert(cottoneeAll && cottoneeAll.isFinal === false, 'finalOnly=false still lists Cottonee on snackablenuts');

  // Verify zero hardcoding: synthetic future 2-stage line auto-qualifies when 2000h beats final evo
  const syntheticPre = {
    id: '9997', formatted_no: '9997', name_cn: '測試幼體', name_en: 'Test PreEvo',
    specialty: '食材', interval: '00:52:00', ingredient_rate: '24.00%', evo_req: '', is_final: '',
    icon_url: 'https://www.serebii.net/pokemonsleep/pokemon/icon/9997.png',
    ingredients: [{ name: '特選蛋', l1: '2', l30: '5', l60: '7' }]
  };
  const syntheticFin = {
    id: '9998', formatted_no: '9998', name_cn: '測試終態', name_en: 'Test FinalEvo',
    specialty: '食材', interval: '00:50:00', ingredient_rate: '24.00%', evo_req: 'Lv.30 + 80 糖', is_final: '〇',
    icon_url: 'https://www.serebii.net/pokemonsleep/pokemon/icon/9998.png',
    ingredients: [{ name: '特選蛋', l1: '2', l30: '5', l60: '7' }]
  };
  const synthTracks = WikiDB.buildDynamicIngredientLadder(DATA_JSON.concat([syntheticPre, syntheticFin]), { finalOnly: true, minFinalSafetyFloor: 2 });
  const synthPreEntry = findEntry(synthTracks, 'egg', '測試幼體');
  const synthFinEntry = findEntry(synthTracks, 'egg', '測試終態');
  assert(synthPreEntry && synthPreEntry.isRibbon2000h === true && synthPreEntry.ribbonSpeedPct === 12 && synthPreEntry.count > synthFinEntry.count, 'Synthetic future pre-evo auto-qualifies for 2000h ribbon without hardcoding');
}

console.log('\n======================================================');
console.log(`  Dynamic Ingredient Ladder Suite: ${passed} / ${passed + failed} Passed (${failed} Failed)`);
console.log('======================================================');
if (failed > 0) process.exit(1);
