const GH_OWNER    = 's102213039';
const GH_REPO     = 'pokemon-sleep-app';
const GH_WORKFLOW = 'sync.yml';
const GH_API_BASE = `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}`;
const GH_PAT_KEY  = 'pksleep_gh_pat';

const DEFAULT_SVG_ICON = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="%2338bdf8"/></svg>';

const SPECIAL_ICON_MAP = {
  '9001': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-halloween.png',
  '9002': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-holiday.png',
  '9003': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-captain.png',
  '9007': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-captain.png',
  '9004': 'https://www.serebii.net/pokemonsleep/pokemon/icon/133-holiday.png',
  '9005': 'https://www.serebii.net/pokemonsleep/pokemon/icon/133-halloween.png',
  '9006': 'https://www.serebii.net/pokemonsleep/pokemon/icon/363-holiday.png',
  '7006': 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png',
  '7007': 'https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png',
  '7013': 'https://www.serebii.net/pokemonsleep/pokemon/icon/058-hisuiangrowlithe.png',
  '7014': 'https://www.serebii.net/pokemonsleep/pokemon/icon/059-hisuianarcanine.png',
  '7045': 'https://www.serebii.net/pokemonsleep/pokemon/icon/058-hisuiangrowlithe.png',
  '7046': 'https://www.serebii.net/pokemonsleep/pokemon/icon/059-hisuianarcanine.png',
  '7054': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '8001': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png',
  '卡蒂狗（洗翠的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/058-hisuiangrowlithe.png',
  '風速狗（洗翠的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/059-hisuianarcanine.png',
  '皮卡丘（萬聖節）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-halloween.png',
  '皮卡丘（佳節）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-holiday.png',
  '皮卡丘（船長）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-captain.png',
  '六尾（阿羅拉的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png',
  '六尾（阿羅拉）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png',
  '九尾（阿羅拉的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png',
  '九尾（阿羅拉）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png',
  '伊布（佳節）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/133-holiday.png',
  '伊布（萬聖節）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/133-halloween.png',
  '烏波（阿羅拉的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '烏波（帕底亞的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '烏波（帕底亞）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '海豹球（佳節）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/363-holiday.png',
  '顫弦蠑螈（低調的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png',
  '顫弦蠑螈（低調）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png',
  '皮卡丘 (萬聖節)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-halloween.png',
  '皮卡丘 (佳節)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-holiday.png',
  '皮卡丘 (船長)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/025-captain.png',
  '六尾 (阿羅拉的樣子)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png',
  '六尾 (阿羅拉)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png',
  '九尾 (阿羅拉的樣子)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png',
  '九尾 (阿羅拉)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png',
  '伊布 (佳節)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/133-holiday.png',
  '伊布 (萬聖節)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/133-halloween.png',
  '烏波 (阿羅拉的樣子)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '烏波 (帕底亞的樣子)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '烏波 (帕底亞)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png',
  '海豹球 (佳節)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/363-holiday.png',
  '顫弦蠑螈 (低調的樣子)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png',
  '顫弦蠑螈 (低調)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png',
  '顫弦蠑螈（高調的樣子）': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849.png',
  '顫弦蠑螈 (高調的樣子)': 'https://www.serebii.net/pokemonsleep/pokemon/icon/849.png',
  '南瓜精': 'https://www.serebii.net/pokemonsleep/pokemon/icon/710.png',
  '南瓜怪人': 'https://www.serebii.net/pokemonsleep/pokemon/icon/711.png',
  '200': 'https://www.serebii.net/pokemonsleep/pokemon/icon/200.png',
  '0200': 'https://www.serebii.net/pokemonsleep/pokemon/icon/200.png',
  '夢妖': 'https://www.serebii.net/pokemonsleep/pokemon/icon/200.png',
  'Misdreavus': 'https://www.serebii.net/pokemonsleep/pokemon/icon/200.png',
  '429': 'https://www.serebii.net/pokemonsleep/pokemon/icon/429.png',
  '0429': 'https://www.serebii.net/pokemonsleep/pokemon/icon/429.png',
  '夢妖魔': 'https://www.serebii.net/pokemonsleep/pokemon/icon/429.png',
  'Mismagius': 'https://www.serebii.net/pokemonsleep/pokemon/icon/429.png'
};

const _pkmIndexCache = typeof WeakMap === 'function' ? new WeakMap() : null;
function _getPkmIndex(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let entry = _pkmIndexCache ? _pkmIndexCache.get(arr) : null;
  if (!entry || entry.len !== arr.length) {
    const byId = new Map();
    const byNo = new Map();
    const byCn = new Map();
    const byEn = new Map();
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      if (!item) continue;
      if (item.id !== undefined && item.id !== null) {
        const idKey = String(item.id);
        if (!byId.has(idKey)) byId.set(idKey, item);
      }
      if (item.formatted_no !== undefined && item.formatted_no !== null) {
        const noKey = String(item.formatted_no);
        if (!byNo.has(noKey)) byNo.set(noKey, item);
      }
      if (item.name_cn && !byCn.has(item.name_cn)) byCn.set(item.name_cn, item);
      if (item.name && typeof item.name === 'string' && !byCn.has(item.name)) byCn.set(item.name, item);
      if (item.name_en) {
        const enLow = item.name_en.toLowerCase();
        if (!byEn.has(enLow)) byEn.set(enLow, item);
      }
    }
    entry = { len: arr.length, byId, byNo, byCn, byEn };
    if (_pkmIndexCache) _pkmIndexCache.set(arr, entry);
  }
  return entry;
}

function getIconUrl(p) {
  if (!p) return DEFAULT_SVG_ICON;

  // 1. 若傳入直接為字串 (寶可夢名稱、編號或直接圖片網址)
  if (typeof p === 'string') {
    const trimmed = p.trim();
    if (!trimmed) return DEFAULT_SVG_ICON;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
      return trimmed;
    }
    if (SPECIAL_ICON_MAP[trimmed]) return SPECIAL_ICON_MAP[trimmed];
    const norm = trimmed.replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）');
    if (SPECIAL_ICON_MAP[norm]) return SPECIAL_ICON_MAP[norm];
    const half = trimmed.replace(/（/g, ' (').replace(/）/g, ')');
    if (SPECIAL_ICON_MAP[half]) return SPECIAL_ICON_MAP[half];

    const allPkm = (typeof window !== 'undefined' && Array.isArray(window.allPokemons) && window.allPokemons.length > 0)
      ? window.allPokemons
      : ((typeof PokemonApp !== 'undefined' && Array.isArray(PokemonApp.allPokemons)) ? PokemonApp.allPokemons : []);
    if (allPkm.length > 0) {
      const idx = _getPkmIndex(allPkm);
      const lower = trimmed.toLowerCase();
      const match = idx
        ? (idx.byCn.get(trimmed) || idx.byCn.get(norm) || idx.byCn.get(half) || idx.byEn.get(lower) || idx.byNo.get(trimmed) || idx.byId.get(trimmed))
        : null;
      if (match) return getIconUrl(match);
    }
    return DEFAULT_SVG_ICON;
  }

  // 2. 若傳入為物件 (寶可夢資料、倉庫物件或島嶼棲息資料)
  if (typeof p === 'object') {
    const idStr = String(p.id || p.pokemonId || p.formatted_no || '');
    if (idStr && SPECIAL_ICON_MAP[idStr]) return SPECIAL_ICON_MAP[idStr];

    const nameCn = p.name_cn || (typeof p.name === 'string' ? p.name : (p.name && p.name.cn ? p.name.cn : ''));
    if (nameCn) {
      if (SPECIAL_ICON_MAP[nameCn]) return SPECIAL_ICON_MAP[nameCn];
      const normCn = String(nameCn).replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）');
      if (SPECIAL_ICON_MAP[normCn]) return SPECIAL_ICON_MAP[normCn];
      const halfCn = String(nameCn).replace(/（/g, ' (').replace(/）/g, ')');
      if (SPECIAL_ICON_MAP[halfCn]) return SPECIAL_ICON_MAP[halfCn];
    }

    const nameEn = p.name_en || (p.name && p.name.en ? p.name.en : '');
    if (nameEn && SPECIAL_ICON_MAP[nameEn]) return SPECIAL_ICON_MAP[nameEn];

    if (p.icon && typeof p.icon === 'string' && p.icon.trim() !== '') return p.icon;
    if (p.icon_url && typeof p.icon_url === 'string' && p.icon_url.trim() !== '') return p.icon_url;

    if (p.formatted_no) {
      return `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png`;
    }

    // 若為島嶼棲息資料 (只有 name, name_en) 且無 formatted_no，在全域資料庫中尋找其本體資料
    if (nameCn || nameEn) {
      const allPkm = (typeof window !== 'undefined' && Array.isArray(window.allPokemons) && window.allPokemons.length > 0)
        ? window.allPokemons
        : ((typeof PokemonApp !== 'undefined' && Array.isArray(PokemonApp.allPokemons)) ? PokemonApp.allPokemons : []);
      if (allPkm.length > 0) {
        const idx = _getPkmIndex(allPkm);
        const lowerEn = (nameEn || '').toLowerCase();
        const normCn = String(nameCn).replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）');
        const match = idx
          ? ((nameCn && idx.byCn.get(nameCn)) || (normCn && idx.byCn.get(normCn)) || (lowerEn && idx.byEn.get(lowerEn)))
          : null;
        if (match && match !== p) return getIconUrl(match);
      }
    }
  }

  return DEFAULT_SVG_ICON;
}

/**
 * 判定寶可夢是否為最終進化形態 (Final Evolution)
 * 具備上游資料防禦：即便上游 data.json is_final 暫時標記遺漏，亦能依據寶可夢 ID / 名稱 / 進化狀態精準判定
 */
function isFinalEvolution(p) {
  if (!p) return false;
  const raw = p.is_final !== undefined && p.is_final !== null ? p.is_final : p.isFinal;
  if (raw === '〇' || raw === 'O' || raw === 'o' || raw === true || raw === '1' || raw === 1) {
    return true;
  }
  const idStr = String(p.id || p.formatted_no || p.pokemonId || '');
  if (idStr === '429' || idStr === '0429') return true;
  const name = p.name_cn || (typeof p.name === 'string' ? p.name : (p.name && p.name.cn ? p.name.cn : ''));
  if (name === '夢妖魔') return true;
  const nameEn = (p.name_en || (p.name && p.name.en ? p.name.en : '')).toLowerCase();
  if (nameEn === 'mismagius') return true;

  // 1. window.POKEMON_DB / window.allPokemons / PokemonApp.allPokemons 查核
  const db = (typeof window !== 'undefined' && (window.POKEMON_DB || window.allPokemons))
    ? (window.POKEMON_DB || window.allPokemons)
    : ((typeof PokemonApp !== 'undefined' && PokemonApp.allPokemons) ? PokemonApp.allPokemons : null);
  if (db && Array.isArray(db)) {
    const idx = _getPkmIndex(db);
    const match = idx
      ? ((idStr && (idx.byId.get(idStr) || idx.byNo.get(idStr))) || (name && idx.byCn.get(name)) || (nameEn && idx.byEn.get(nameEn)))
      : null;
    if (match && match !== p) {
      const dRaw = match.is_final !== undefined && match.is_final !== null ? match.is_final : match.isFinal;
      if (dRaw === '〇' || dRaw === 'O' || dRaw === 'o' || dRaw === true || dRaw === '1' || dRaw === 1) return true;
    }
  }

  // 2. window.POKEMON_SKILLS_BASELINE_DATA / POKEMON_SKILLS_BASELINE_DATA 查核 (當 POKEMON_DB 資料不完整或檢查 next-ID 進化時之防禦)
  const baseline = (typeof window !== 'undefined' && Array.isArray(window.POKEMON_SKILLS_BASELINE_DATA))
    ? window.POKEMON_SKILLS_BASELINE_DATA
    : ((typeof POKEMON_SKILLS_BASELINE_DATA !== 'undefined' && Array.isArray(POKEMON_SKILLS_BASELINE_DATA)) ? POKEMON_SKILLS_BASELINE_DATA : null);
  if (baseline) {
    const idx = _getPkmIndex(baseline);
    const match = idx
      ? ((idStr && (idx.byId.get(idStr) || idx.byNo.get(idStr))) || (name && idx.byCn.get(name)) || (nameEn && idx.byEn.get(nameEn)))
      : null;
    if (match) {
      const bRaw = match.is_final !== undefined && match.is_final !== null ? match.is_final : match.isFinal;
      if (bRaw === '〇' || bRaw === 'O' || bRaw === 'o' || bRaw === true || bRaw === '1' || bRaw === 1) return true;
    }
  }

  // 3. 次一編號 (next-ID) 進化檢查防護 (如 #025 皮卡丘 -> #026 雷丘，若後續存在進化則非最終形態)
  if (p.evo_req && String(p.evo_req).trim() !== '') {
    return false;
  }

  return false;
}

/**
 * 將外部 Serebii 圖床網址映射為本地 assets/ 相對路徑
 * 支援：pokemon/icon、items、itemdex/sprites、locations、berries、ingredients、meals、star.png
 */
function mapExternalToLocalAsset(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  let cleanUrl = rawUrl.split('?')[0].split('#')[0];
  try {
    cleanUrl = decodeURIComponent(cleanUrl);
  } catch (e) {}
  const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__)
    ? window.__DATA_BASE_PATH__
    : ((typeof window !== 'undefined' && window.location && window.location.pathname && window.location.pathname.includes('/app/')) ? '../' : '');

  if (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') {
    const resolved = window.resolveLocalAssetUrl(cleanUrl);
    if (resolved && resolved !== cleanUrl) return resolved;
  }

  if (cleanUrl.startsWith('assets/')) {
    return `${base}${cleanUrl}`;
  }

  if (cleanUrl.includes('flagsapi.com')) {
    const fm = cleanUrl.match(/\/(TW|CN|US)\/flat\/64\.png$/i);
    if (fm) return `${base}assets/flags/${fm[1].toUpperCase()}.webp`;
  }
  if (cleanUrl.includes('/pokemonsleep/pokemon/icon/')) {
    const fn = cleanUrl.split('/pokemonsleep/pokemon/icon/')[1];
    if (fn) return `${base}assets/pokemon/icon/${fn.replace(/\.png$/i, '.webp')}`;
  }
  if (cleanUrl.includes('/pokemonsleep/items/')) {
    const fn = cleanUrl.split('/pokemonsleep/items/')[1];
    if (fn) return `${base}assets/items/${fn.replace(/'/g, '').replace(/\.png$/i, '.webp')}`;
  }
  if (cleanUrl.includes('/itemdex/sprites/')) {
    const fn = cleanUrl.split('/itemdex/sprites/')[1];
    if (fn) return `${base}assets/items/${fn.replace(/'/g, '').replace(/\.png$/i, '.webp')}`;
  }
  if (cleanUrl.includes('/pokemonsleep/locations/')) {
    const fn = cleanUrl.split('/pokemonsleep/locations/')[1];
    if (fn) {
      const stem = fn.replace(/\.(jpg|jpeg|png|webp)$/i, '');
      return `${base}assets/islands/original/${stem}-location.webp`;
    }
  }
  if (cleanUrl.includes('/pokemonsleep/berries/')) {
    const fn = cleanUrl.split('/pokemonsleep/berries/')[1];
    if (fn) return `${base}assets/berries/${fn.replace(/\.png$/i, '.webp')}`;
  }
  if (cleanUrl.includes('/pokemonsleep/ingredients/')) {
    const fn = cleanUrl.split('/pokemonsleep/ingredients/')[1];
    if (fn) return `${base}assets/ingredients/${fn.replace(/\.png$/i, '.webp')}`;
  }
  if (cleanUrl.includes('/pokemonsleep/meals/')) {
    const fn = cleanUrl.split('/pokemonsleep/meals/')[1];
    if (fn) return `${base}assets/meals/${fn.replace(/'/g, '').replace(/\.png$/i, '.webp')}`;
  }
  if (cleanUrl.endsWith('/pokemonsleep/star.png')) {
    return `${base}assets/star.webp`;
  }
  return '';
}

const _PB_GH_RAW_ASSETS_BASE = 'https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/';
const _PB_ISLAND_HD_TO_SEREBII = {
  greengrass: 'greengrassisle',
  cyan: 'cyanbeach',
  taupe: 'taupehollow',
  snowdrop: 'snowdroptundra',
  lapis: 'lapislakeside',
  oldgold: 'oldgoldpowerplant',
  amber: 'ambercanyon'
};
const _PB_ITEM_ONLINE_EXCEPTIONS = {
  sunstone: 'https://www.serebii.net/itemdex/sprites/sunstone.png',
  kingsrock: "https://www.serebii.net/pokemonsleep/items/king'srock.png"
};
const _PB_MEAL_ONLINE_EXCEPTIONS = {
  jigglypuffsfruityflan: "https://www.serebii.net/pokemonsleep/meals/jigglypuff'sfruityflan.png",
  nerolisrestorativetea: "https://www.serebii.net/pokemonsleep/meals/neroli'srestorativetea.png"
};

function _resolveOnlineFallbackForAsset(rawUrl) {
  if (typeof window !== 'undefined' && typeof window.resolveOnlineFallbackUrl === 'function') {
    const r = window.resolveOnlineFallbackUrl(rawUrl);
    if (r) return r;
  }
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  let clean = rawUrl.trim().split('?')[0].split('#')[0];
  if (!clean || clean.startsWith('data:') || clean.startsWith('blob:')) return '';
  try { clean = decodeURIComponent(clean); } catch (e) {}
  let rel = '';
  if (/^https?:\/\//i.test(clean)) {
    const idx = clean.indexOf('/assets/');
    if (idx === -1) return '';
    rel = clean.slice(idx + 1);
  } else {
    rel = clean.replace(/^(?:\.\.\/|\.\/|\/)+/, '');
  }
  if (!rel.startsWith('assets/') || rel.includes('..')) return '';

  let m;
  if ((m = rel.match(/^assets\/pokemon\/icon\/([a-zA-Z0-9_\-]+)\.(?:webp|png)$/i))) {
    return `https://www.serebii.net/pokemonsleep/pokemon/icon/${m[1]}.png`;
  }
  if ((m = rel.match(/^assets\/berries\/([a-zA-Z0-9_\-]+)\.(?:webp|png)$/i))) {
    return `https://www.serebii.net/pokemonsleep/berries/${m[1]}.png`;
  }
  if ((m = rel.match(/^assets\/ingredients\/([a-zA-Z0-9_\-]+)\.(?:webp|png)$/i))) {
    return `https://www.serebii.net/pokemonsleep/ingredients/${m[1]}.png`;
  }
  if ((m = rel.match(/^assets\/meals\/([a-zA-Z0-9_\-']+)\.(?:webp|png)$/i))) {
    const key = m[1].toLowerCase().replace(/'/g, '');
    return _PB_MEAL_ONLINE_EXCEPTIONS[key] || `https://www.serebii.net/pokemonsleep/meals/${m[1]}.png`;
  }
  if ((m = rel.match(/^assets\/items\/([a-zA-Z0-9_\-']+)\.(?:webp|png)$/i))) {
    const key = m[1].toLowerCase().replace(/'/g, '');
    return _PB_ITEM_ONLINE_EXCEPTIONS[key] || `https://www.serebii.net/pokemonsleep/items/${m[1]}.png`;
  }
  if ((m = rel.match(/^assets\/islands\/hd\/([a-zA-Z0-9_\-]+)\.(?:webp|jpe?g)$/i))) {
    const full = _PB_ISLAND_HD_TO_SEREBII[m[1].toLowerCase()];
    return full ? `https://www.serebii.net/pokemonsleep/locations/${full}.jpg` : `${_PB_GH_RAW_ASSETS_BASE}assets/islands/hd/${m[1]}.jpg`;
  }
  if ((m = rel.match(/^assets\/islands\/original\/([a-zA-Z0-9_\-]+)-location\.(?:webp|jpe?g)$/i))) {
    return `https://www.serebii.net/pokemonsleep/locations/${m[1]}.jpg`;
  }
  if (/^assets\/star\.(?:webp|png)$/i.test(rel)) {
    return 'https://www.serebii.net/pokemonsleep/star.png';
  }
  if ((m = rel.match(/^assets\/flags\/(TW|CN|US)\.(?:webp|png)$/i))) {
    return `https://flagsapi.com/${m[1].toUpperCase()}/flat/64.png`;
  }
  if ((m = rel.match(/^assets\/(ribbons|specialty|guide)\/([a-zA-Z0-9_\-@]+)\.(?:webp|png)$/i))) {
    return `${_PB_GH_RAW_ASSETS_BASE}assets/${m[1]}/${m[2]}.png`;
  }
  return '';
}

const _swFallbackImageUrls = new Set();
let _lastAssetRecoveryTs = 0;
let _weakNetRecoveryTimer = null;
let _weakNetRecoveryAttempts = 0;

function _stripRetryQuery(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  return rawUrl.replace(/([?&])__retry=[^&]*(&?)/g, (m, p1, p2) => (p1 === '?' && p2 ? '?' : (p2 ? p1 : ''))).replace(/[?&]$/, '');
}

function _normalizeAssetKey(rawUrl) {
  const clean = _stripRetryQuery(String(rawUrl || '').trim());
  if (!clean || clean.startsWith('data:')) return '';
  const mapped = mapExternalToLocalAsset(clean);
  const target = mapped || clean;
  try {
    const base = (typeof location !== 'undefined' && location.href) ? location.href : 'https://local.invalid/';
    return new URL(target, base).pathname.replace(/^\/+/, '');
  } catch (e) {
    return target.replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  }
}

function _appendRetryQuery(rawUrl, token) {
  const clean = _stripRetryQuery(rawUrl);
  if (!clean || clean.startsWith('data:')) return clean;
  const sep = clean.includes('?') ? '&' : '?';
  return `${clean}${sep}__retry=${token}`;
}

function _scheduleWeakNetProbe() {
  // ponytail: 弱網轉有網未必觸發瀏覽器 online 事件；最多退避探測 2 次 (5s, 15s)，全部恢復即停止
  if (typeof window === 'undefined' || typeof setTimeout !== 'function') return;
  if (_weakNetRecoveryTimer || _weakNetRecoveryAttempts >= 2) return;
  const delay = _weakNetRecoveryAttempts === 0 ? 5000 : 15000;
  _weakNetRecoveryTimer = setTimeout(() => {
    _weakNetRecoveryTimer = null;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    _weakNetRecoveryAttempts++;
    recoverFailedAssets('weak-net-probe');
  }, delay);
}

function _markFallbackUrlsInDom() {
  if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
  if (_swFallbackImageUrls.size === 0) return;
  const imgs = document.querySelectorAll('img');
  imgs.forEach((img) => {
    const rawAttr = (img.getAttribute && img.getAttribute('src')) || img.src || '';
    if (!rawAttr || rawAttr.startsWith('data:')) return;
    const key = _normalizeAssetKey(rawAttr);
    if (key && _swFallbackImageUrls.has(key)) {
      if (!img.dataset) img.dataset = {};
      img.dataset.pkImgFallback = '1';
      if (!img.dataset.retrySrc) {
        img.dataset.retrySrc = mapExternalToLocalAsset(_stripRetryQuery(rawAttr)) || _stripRetryQuery(rawAttr);
      }
    }
  });
}

function recoverFailedAssets(reason) {
  if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return 0;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 0;

  const now = Date.now();
  if (reason !== 'online' && (now - _lastAssetRecoveryTs < 1500)) return 0;
  _lastAssetRecoveryTs = now;
  if (reason === 'online') {
    _weakNetRecoveryAttempts = 0;
    if (_weakNetRecoveryTimer) {
      clearTimeout(_weakNetRecoveryTimer);
      _weakNetRecoveryTimer = null;
    }
  }

  const imgs = document.querySelectorAll('img');
  let retriedCount = 0;
  const retryToken = String(now);

  imgs.forEach((img) => {
    if (!img) return;
    if (!img.dataset) img.dataset = {};
    const rawAttr = (img.getAttribute && img.getAttribute('src')) || img.src || '';
    const normCurrentKey = _normalizeAssetKey(rawAttr);
    const isSvgPlaceholder = rawAttr.startsWith('data:image/svg+xml');
    const isSwFallbackDim = Boolean(!isSvgPlaceholder && rawAttr && img.complete && img.naturalWidth === 137 && img.naturalHeight === 137);
    const isSwFallback = isSwFallbackDim || (img.dataset.pkImgFallback === '1') || (normCurrentKey && _swFallbackImageUrls.has(normCurrentKey));
    const isBrokenNative = Boolean(!isSvgPlaceholder && rawAttr && img.complete && img.naturalWidth === 0);
    const isMarkedFailed = img.dataset.pkImgFailed === '1' || Boolean(img.dataset.retrySrc && isSvgPlaceholder);

    if (!isSwFallback && !isBrokenNative && !isMarkedFailed) return;

    const targetSrc = _stripRetryQuery(img.dataset.retrySrc || (!isSvgPlaceholder ? rawAttr : ''));
    if (!targetSrc || targetSrc.startsWith('data:')) return;

    const preferredSrc = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function' && /^https?:\/\//i.test(targetSrc))
      ? window.resolveLocalAssetUrl(targetSrc)
      : (mapExternalToLocalAsset(targetSrc) || targetSrc);
    const targetKey = _normalizeAssetKey(preferredSrc);
    img.dataset.retrySrc = preferredSrc;
    delete img.dataset.fb;
    delete img.dataset.pkImgFailed;
    delete img.dataset.pkImgFallback;

    if (img.style) {
      if (img.style.opacity === '0.3') img.style.opacity = '';
      if (img.style.display === 'none' && img.dataset.pkRestoreDisplay === '1') {
        img.style.display = '';
      }
    }

    const onRecovered = function () {
      img.removeEventListener('load', onRecovered);
      if (targetKey) _swFallbackImageUrls.delete(targetKey);
      if (normCurrentKey) _swFallbackImageUrls.delete(normCurrentKey);
      if (img.dataset) {
        delete img.dataset.pkImgFailed;
        delete img.dataset.pkImgFallback;
        delete img.dataset.pkRestoreDisplay;
        delete img.dataset.retrySrc;
      }
    };
    if (typeof img.addEventListener === 'function') {
      img.addEventListener('load', onRecovered, { once: true });
    }
    img.src = _appendRetryQuery(preferredSrc, retryToken);
    retriedCount++;
  });

  if (reason === 'online' && typeof window !== 'undefined' && typeof window.retryPendingTabModules === 'function') {
    try { window.retryPendingTabModules(); } catch (e) {}
  }
  return retriedCount;
}

/**
 * 全站通用圖片載入錯誤安全降級 (Universal Asset Fallback Loader)
 * 自動清除污染快取並優先切換至同源本地 assets/ 鏡像；若仍失敗則降級為乾淨 SVG 向量圖並保留原網址供網路恢復自動重載
 */
function _pickOnlineFallbackCandidate(img, cleanCurrent) {
  const byCurrent = _resolveOnlineFallbackForAsset(cleanCurrent);
  if (byCurrent && byCurrent !== cleanCurrent) return byCurrent;
  const rawOrig = (img.dataset && img.dataset.orig) ? _stripRetryQuery(img.dataset.orig.trim()) : '';
  if (rawOrig && /^https?:\/\//i.test(rawOrig) && rawOrig !== cleanCurrent) {
    const mappedLocal = mapExternalToLocalAsset(rawOrig);
    const normalizedOrig = mappedLocal ? _resolveOnlineFallbackForAsset(mappedLocal) : '';
    if (normalizedOrig && normalizedOrig !== cleanCurrent) return normalizedOrig;
    return rawOrig;
  }
  const retrySrc = (img.dataset && img.dataset.retrySrc) ? _stripRetryQuery(img.dataset.retrySrc) : '';
  if (retrySrc && retrySrc !== cleanCurrent) {
    const byRetry = _resolveOnlineFallbackForAsset(retrySrc);
    if (byRetry && byRetry !== cleanCurrent) return byRetry;
  }
  return '';
}

function _isExternalOriginUrl(url) {
  if (!/^https?:\/\//i.test(url)) return false;
  if (url.includes('/assets/')) return false;
  return true;
}

function handleAssetImageError(img, ev) {
  if (!img) return;
  const currentSrc = img.getAttribute ? (img.getAttribute('src') || img.src || '') : (img.src || '');
  if (!currentSrc || currentSrc.startsWith('data:image/svg+xml')) return;

  // 若同一 error 事件已於 capture 階段切換過 src，略過緊接而來的 inline onerror 重複觸發
  if (!ev && img.__pkCaptureHandledSrc && img.__pkCaptureHandledSrc === currentSrc) {
    return;
  }

  if (!img.dataset) img.dataset = {};
  const cleanCurrent = _stripRetryQuery(currentSrc);
  if (!img.dataset.retrySrc && cleanCurrent) {
    img.dataset.retrySrc = mapExternalToLocalAsset(cleanCurrent) || cleanCurrent;
  }
  if (_isExternalOriginUrl(cleanCurrent)) {
    img.dataset.pkTriedOnline = '1';
  }

  if (img.style) {
    if (img.style.opacity === '0.3') img.style.opacity = '';
    if (img.style.display === 'none' && img.dataset.pkRestoreDisplay === '1') {
      img.style.display = '';
    }
  }

  if (typeof caches !== 'undefined' && img.src) {
    try {
      caches.keys().then(keys => {
        keys.forEach(k => {
          if (k.includes('pksleep-img-cache')) {
            caches.open(k).then(c => c.delete(img.src)).catch(() => {});
          }
        });
      }).catch(() => {});
    } catch (e) {}
  }

  const commitNextSrc = (nextSrc, nextStage) => {
    img.dataset.fb = nextStage;
    if (_isExternalOriginUrl(nextSrc)) {
      img.dataset.pkTriedOnline = '1';
    }
    if (ev) {
      img.__pkCaptureHandledSrc = nextSrc;
      Promise.resolve().then(() => {
        if (img.__pkCaptureHandledSrc === nextSrc) delete img.__pkCaptureHandledSrc;
      });
    }
    if (typeof img.addEventListener === 'function' && !nextSrc.startsWith('data:')) {
      const clearFallbackFlags = function () {
        img.removeEventListener('load', clearFallbackFlags);
        if (img.dataset) {
          delete img.dataset.fb;
          delete img.dataset.pkImgFailed;
          delete img.dataset.pkImgFallback;
          delete img.dataset.pkTriedOnline;
          delete img.dataset.retrySrc;
        }
      };
      img.addEventListener('load', clearFallbackFlags, { once: true });
    }
    img.src = nextSrc;
  };

  if (!img.dataset.fb) {
    // Stage 1: 若外部網址失敗，優先切本地 .webp 鏡像；若本地 .webp 失敗，立即切線上兜底網址
    if (/^https?:\/\//i.test(cleanCurrent)) {
      const mappedLocal = mapExternalToLocalAsset(cleanCurrent);
      if (mappedLocal && _stripRetryQuery(mappedLocal) !== cleanCurrent) {
        img.dataset.retrySrc = mappedLocal;
        commitNextSrc(mappedLocal, '1');
        return;
      }
    }
    if (img.dataset.pkTriedOnline !== '1') {
      const onlineFallback = _pickOnlineFallbackCandidate(img, cleanCurrent);
      if (onlineFallback) {
        commitNextSrc(onlineFallback, '1');
        return;
      }
    }
  } else if (img.dataset.fb === '1') {
    // Stage 2: 若 Stage 1 切向本地鏡像仍失敗且尚未嘗試線上兜底，才進一步切向線上兜底
    if (img.dataset.pkTriedOnline !== '1' && !/^https?:\/\//i.test(cleanCurrent)) {
      const onlineFallback = _pickOnlineFallbackCandidate(img, cleanCurrent);
      if (onlineFallback) {
        commitNextSrc(onlineFallback, '2');
        return;
      }
    }
  }

  // Stage 3: 本地與線上兜底均失敗，安全降級為向量佔位圖並保留 retrySrc 供網路恢復自動重載
  img.dataset.fb = '2';
  img.dataset.pkImgFailed = '1';
  if (img.style && img.style.display === 'none') {
    img.dataset.pkRestoreDisplay = '1';
  }
  img.src = DEFAULT_SVG_ICON;
  img.onerror = null;
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    _scheduleWeakNetProbe();
  }
}

/**
 * 寶可夢頭像載入錯誤安全降級 (Safe Fallback Loader)
 * 優先載入本地 assets/pokemon/icon/ 圖示；若仍失敗則降級為乾淨 SVG 向量圖，杜絕加載全身立繪大圖
 */
function handlePokemonIconError(img) {
  handleAssetImageError(img);
}

// 全站統一掛載 window.getItemIcon 作為各分頁（圖鑑、倉庫、島嶼、深度研究室、道具百科）唯一寶可夢圖示來源
if (typeof window !== 'undefined') {
  window.getItemIcon = getIconUrl;
  window.isFinalEvolution = isFinalEvolution;
  window.handlePokemonIconError = handlePokemonIconError;
  window.handleAssetImageError = handleAssetImageError;
  window.mapExternalToLocalAsset = mapExternalToLocalAsset;
  window.recoverFailedAssets = recoverFailedAssets;
  if (!window.PokemonApp) window.PokemonApp = {};
  window.PokemonApp.getItemIcon = getIconUrl;
  window.PokemonApp.isFinalEvolution = isFinalEvolution;
  window.PokemonApp.handlePokemonIconError = handlePokemonIconError;
  window.PokemonApp.handleAssetImageError = handleAssetImageError;
  window.PokemonApp.mapExternalToLocalAsset = mapExternalToLocalAsset;
  window.PokemonApp.recoverFailedAssets = recoverFailedAssets;

  // 全域 Capture-Phase 圖片錯誤攔截器與連線恢復自動重載引擎
  if (typeof window.addEventListener === 'function' && !window.__PK_IMG_ERROR_GUARD__) {
    window.__PK_IMG_ERROR_GUARD__ = true;
    window.addEventListener('error', function (ev) {
      const target = ev && ev.target;
      if (target && target.tagName === 'IMG') {
        handleAssetImageError(target, ev);
      }
    }, true);

    // 接收 Service Worker 回報的無網藍圓佔位圖事件，記錄待恢復圖片 URL
    if (typeof navigator !== 'undefined' && navigator.serviceWorker && typeof navigator.serviceWorker.addEventListener === 'function') {
      navigator.serviceWorker.addEventListener('message', function (ev) {
        const data = ev && ev.data;
        if (!data || data.type !== 'SW_IMAGE_FALLBACK') return;
        const k1 = _normalizeAssetKey(data.url);
        const k2 = _normalizeAssetKey(data.localUrl);
        if (k1) _swFallbackImageUrls.add(k1);
        if (k2) _swFallbackImageUrls.add(k2);
        _markFallbackUrlsInDom();
        if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          _scheduleWeakNetProbe();
        }
      });
    }

    // 網路恢復 (online)：立即重載所有先前因無網/弱網降級成藍圓或破圖的圖片與待載入模組
    window.addEventListener('online', function () {
      recoverFailedAssets('online');
    });

    // 回到前景或重新聚焦時，若尚有待恢復圖片且已有網，自動補刷
    const recoverIfPending = function (reason) {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      const hasMarked = typeof document !== 'undefined' && typeof document.querySelector === 'function' &&
        Boolean(document.querySelector('img[data-pk-img-failed="1"], img[data-pk-img-fallback="1"], img[data-retry-src]'));
      let hasSwDimOrBroken = false;
      if (!hasMarked && _swFallbackImageUrls.size === 0 && typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
        const imgs = document.querySelectorAll('img');
        for (let i = 0; i < imgs.length; i++) {
          const im = imgs[i];
          if (im && im.complete && ((im.naturalWidth === 137 && im.naturalHeight === 137) || im.naturalWidth === 0)) {
            hasSwDimOrBroken = true;
            break;
          }
        }
      }
      if (_swFallbackImageUrls.size > 0 || hasMarked || hasSwDimOrBroken) {
        recoverFailedAssets(reason);
      }
    };
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') recoverIfPending('visibility');
      });
    }
    window.addEventListener('focus', function () {
      recoverIfPending('focus');
    });
  }

  // 舊版圖片快取清理由 sw.js activate 事件透過 VALID_CACHES 統一接管，不再於前端硬編碼刪除當前快取桶
}

/* ─── 樹果與屬性對應字典 (Berry & Type Mapping) ───────── */
const _POKEDEX_FALLBACK_BERRY_ORDER = {
  '椰木果': 0, '藍異果': 0, '飛行': 0, '飛': 0, 'pamtre': 0,
  '木子果': 1, '芭亞果': 1, '蟲': 1, 'lum': 1,
  '異奇果': 2, '電': 2, 'grepa': 2,
  '檬果': 3, '幽靈': 3, '鬼': 3, 'bluk': 3,
  '桃桃果': 4, '妖精': 4, '妖': 4, 'pecha': 4,
  '芒念果': 5, '芒芒果': 5, '超能力': 5, '超能': 5, '超': 5, 'mago': 5,
  '蘋野果': 6, '火': 6, 'leppa': 6,
  '櫻子果': 7, '格鬥': 7, '鬥': 7, 'cheri': 7,
  '柿仔果': 8, '一般': 8, 'persim': 8,
  '勿花果': 9, '地面': 9, '地': 9, 'figy': 9,
  '文柚果': 10, '岩石': 10, '岩': 10, 'sitrus': 10,
  '榴石果': 11, '墨莓果': 11, '草': 11, 'durin': 11,
  '橙橙果': 12, '水': 12, 'oran': 12,
  '芭拉果': 13, '威嘻果': 13, '惡': 13, 'wiki': 13,
  '零餘果': 14, '毒': 14, 'chesto': 14,
  '生薑果': 15, '羅子果': 15, '冰': 15, 'rawst': 15,
  '靛莓果': 16, '刺角果': 16, '鋼': 16, 'belue': 16,
  '巧可果': 17, '亞雪果': 17, '龍': 17, 'yache': 17
};

const _POKEDEX_FALLBACK_ING_ORDER = {
  '特選蘋果': 0, '哞哞鮮奶': 1, '純粹鮮奶': 1, '萌綠大豆': 2, '甜甜蜜': 3, '豆製肉': 4,
  '暖暖薑': 5, '好眠番茄': 6, '一口堅果': 7, '特選蛋': 8, '純粹油': 9,
  '窩心洋芋': 10, '火辣香草': 11, '萌綠玉米': 12, '放鬆可可': 13, '醒腦咖啡豆': 14,
  '嫩亮酪梨': 15, '品鮮蘑菇': 16, '粗枝大蔥': 17, '沉甸甸南瓜': 18, '美味尾巴': 19
};

function _getPokedexSortGameConfig() {
  return (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
         (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
}

function _sortPokedexBerriesByEnergyAsc(list) {
  if (!Array.isArray(list)) return [];
  const gc = _getPokedexSortGameConfig();
  if (gc && typeof gc.sortBerriesByEnergyAsc === 'function') {
    return gc.sortBerriesByEnergyAsc(list);
  }
  return list
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const ka = typeof a.item === 'string' ? a.item : (a.item && (a.item.name || a.item.id || a.item.type));
      const kb = typeof b.item === 'string' ? b.item : (b.item && (b.item.name || b.item.id || b.item.type));
      const ra = Object.prototype.hasOwnProperty.call(_POKEDEX_FALLBACK_BERRY_ORDER, ka) ? _POKEDEX_FALLBACK_BERRY_ORDER[ka] : Number.MAX_SAFE_INTEGER;
      const rb = Object.prototype.hasOwnProperty.call(_POKEDEX_FALLBACK_BERRY_ORDER, kb) ? _POKEDEX_FALLBACK_BERRY_ORDER[kb] : Number.MAX_SAFE_INTEGER;
      return ra !== rb ? ra - rb : a.idx - b.idx;
    })
    .map((x) => x.item);
}

function _sortPokedexIngredientsByEnergyAsc(list) {
  if (!Array.isArray(list)) return [];
  const gc = _getPokedexSortGameConfig();
  if (gc && typeof gc.sortIngredientsByEnergyAsc === 'function') {
    return gc.sortIngredientsByEnergyAsc(list);
  }
  return list
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const ka = typeof a.item === 'string' ? a.item : (a.item && (a.item.name || a.item.id));
      const kb = typeof b.item === 'string' ? b.item : (b.item && (b.item.name || b.item.id));
      const ra = Object.prototype.hasOwnProperty.call(_POKEDEX_FALLBACK_ING_ORDER, ka) ? _POKEDEX_FALLBACK_ING_ORDER[ka] : Number.MAX_SAFE_INTEGER;
      const rb = Object.prototype.hasOwnProperty.call(_POKEDEX_FALLBACK_ING_ORDER, kb) ? _POKEDEX_FALLBACK_ING_ORDER[kb] : Number.MAX_SAFE_INTEGER;
      return ra !== rb ? ra - rb : a.idx - b.idx;
    })
    .map((x) => x.item);
}

const BERRY_DATA = _sortPokedexBerriesByEnergyAsc([
  { name: '椰木果', type: '飛行',   icon: 'https://www.serebii.net/pokemonsleep/berries/pamtreberry.png' },
  { name: '芭亞果', type: '蟲',     icon: 'https://www.serebii.net/pokemonsleep/berries/lumberry.png' },
  { name: '異奇果', type: '電',     icon: 'https://www.serebii.net/pokemonsleep/berries/grepaberry.png' },
  { name: '檬果',   type: '幽靈',   icon: 'https://www.serebii.net/pokemonsleep/berries/blukberry.png' },
  { name: '桃桃果', type: '妖精',   icon: 'https://www.serebii.net/pokemonsleep/berries/pechaberry.png' },
  { name: '芒念果', type: '超能力', icon: 'https://www.serebii.net/pokemonsleep/berries/magoberry.png' },
  { name: '蘋野果', type: '火',     icon: 'https://www.serebii.net/pokemonsleep/berries/leppaberry.png' },
  { name: '櫻子果', type: '格鬥',   icon: 'https://www.serebii.net/pokemonsleep/berries/cheriberry.png' },
  { name: '柿仔果', type: '一般',   icon: 'https://www.serebii.net/pokemonsleep/berries/persimberry.png' },
  { name: '勿花果', type: '地面',   icon: 'https://www.serebii.net/pokemonsleep/berries/figyberry.png' },
  { name: '文柚果', type: '岩石',   icon: 'https://www.serebii.net/pokemonsleep/berries/sitrusberry.png' },
  { name: '墨莓果', type: '草',     icon: 'https://www.serebii.net/pokemonsleep/berries/durinberry.png' },
  { name: '橙橙果', type: '水',     icon: 'https://www.serebii.net/pokemonsleep/berries/oranberry.png' },
  { name: '芭拉果', type: '惡',     icon: 'https://www.serebii.net/pokemonsleep/berries/wikiberry.png' },
  { name: '零餘果', type: '毒',     icon: 'https://www.serebii.net/pokemonsleep/berries/chestoberry.png' },
  { name: '生薑果', type: '冰',     icon: 'https://www.serebii.net/pokemonsleep/berries/rawstberry.png' },
  { name: '靛莓果', type: '鋼',     icon: 'https://www.serebii.net/pokemonsleep/berries/belueberry.png' },
  { name: '巧可果', type: '龍',     icon: 'https://www.serebii.net/pokemonsleep/berries/yacheberry.png' }
]);

const TYPE_TO_BERRY = {};
BERRY_DATA.forEach(b => {
  TYPE_TO_BERRY[b.type] = b.name;
});
// 屬性名稱相容簡稱映射
TYPE_TO_BERRY['妖'] = '桃桃果';
TYPE_TO_BERRY['妖精'] = '桃桃果';
TYPE_TO_BERRY['鬥'] = '櫻子果';
TYPE_TO_BERRY['格鬥'] = '櫻子果';
TYPE_TO_BERRY['地'] = '勿花果';
TYPE_TO_BERRY['地面'] = '勿花果';
TYPE_TO_BERRY['岩'] = '文柚果';
TYPE_TO_BERRY['岩石'] = '文柚果';
TYPE_TO_BERRY['鬼'] = '檬果';
TYPE_TO_BERRY['幽靈'] = '檬果';
TYPE_TO_BERRY['超'] = '芒念果';
TYPE_TO_BERRY['超能力'] = '芒念果';
TYPE_TO_BERRY['飛'] = '椰木果';
TYPE_TO_BERRY['飛行'] = '椰木果';

const BERRY_ICON_MAP = {};
BERRY_DATA.forEach(b => {
  BERRY_ICON_MAP[b.name] = b.icon;
  if (b.type) {
    BERRY_ICON_MAP[b.type] = b.icon;
  }
});
BERRY_ICON_MAP['妖'] = 'https://www.serebii.net/pokemonsleep/berries/pechaberry.png';
BERRY_ICON_MAP['鬥'] = 'https://www.serebii.net/pokemonsleep/berries/cheriberry.png';
BERRY_ICON_MAP['地'] = 'https://www.serebii.net/pokemonsleep/berries/figyberry.png';
BERRY_ICON_MAP['岩'] = 'https://www.serebii.net/pokemonsleep/berries/sitrusberry.png';
BERRY_ICON_MAP['鬼'] = 'https://www.serebii.net/pokemonsleep/berries/blukberry.png';
BERRY_ICON_MAP['超'] = 'https://www.serebii.net/pokemonsleep/berries/magoberry.png';
BERRY_ICON_MAP['飛'] = 'https://www.serebii.net/pokemonsleep/berries/pamtreberry.png';

function getPokemonBerry(p) {
  if (!p) return { name: '', icon: '' };
  const berryName = TYPE_TO_BERRY[p.type] || (p.berry && p.berry.name) || '';
  const berryIcon = BERRY_ICON_MAP[berryName] || BERRY_ICON_MAP[p.type] || (p.berry && p.berry.icon) || '';
  return { name: berryName, icon: berryIcon };
}
if (typeof window !== 'undefined') {
  window.getPokemonBerry = getPokemonBerry;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    SPECIAL_ICON_MAP,
    getIconUrl,
    isFinalEvolution,
    mapExternalToLocalAsset,
    getPokemonBerry
  };
}


/**
 * pokedex_sort.js — Pokédex Stat Accessors, Official Dex Sorting, Draggable FAB & Ingredient Badges
 * Extracted from pokedex_base.js to keep every modular JS source file strictly <= 1000 lines.
 */

function getItemHelpInterval(p) {
  if (!p) return 0;
  if (typeof p.helpInterval === 'number') {
    return Number.isFinite(p.helpInterval) && p.helpInterval > 0 ? p.helpInterval : 0;
  }
  if (typeof p.interval === 'number') {
    return Number.isFinite(p.interval) && p.interval > 0 ? p.interval : 0;
  }
  const val = p.interval || p.helpInterval;
  if (typeof val === 'string') {
    const parts = val.split(':').map(Number);
    if (parts.some(n => !Number.isFinite(n))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    const parsed = parseFloat(val);
    return isNaN(parsed) || parsed <= 0 ? 0 : parsed;
  }
  return 0;
}

function formatHelpInterval(val) {
  if (!val || val === '--') return '--';
  if (typeof val === 'number') {
    const totalMin = Math.floor(val / 60);
    const sec = Math.floor(val % 60);
    return `${String(totalMin).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed || trimmed === '--') return '--';
    const parts = trimmed.split(':').map(Number);
    if (parts.length === 3) {
      const totalMin = (isNaN(parts[0]) ? 0 : parts[0]) * 60 + (isNaN(parts[1]) ? 0 : parts[1]);
      const sec = isNaN(parts[2]) ? 0 : parts[2];
      return `${String(totalMin).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }
    if (parts.length === 2) {
      return trimmed;
    }
  }
  return String(val);
}

function getItemIngredientRate(p) {
  if (!p) return 0;
  if (typeof p.ingredientRate === 'number') return p.ingredientRate;
  if (typeof p.ingredient_rate === 'number') return p.ingredient_rate;
  const parsed = parseFloat(p.ingredient_rate || p.ingredientRate || '0');
  return isNaN(parsed) ? 0 : parsed;
}

function getItemCarry(p) {
  if (!p) return 0;
  if (typeof p.carryCapacity === 'number') return p.carryCapacity;
  if (typeof p.carry === 'number') return p.carry;
  const parsed = parseInt(p.carry || p.carryCapacity || '0', 10);
  return isNaN(parsed) ? 0 : parsed;
}

function getItemSkillRate(p) {
  if (!p) return 0;
  if (typeof p.skillRate === 'number') return p.skillRate;
  if (typeof p.skill_rate === 'number') return p.skill_rate;
  const parsed = parseFloat(p.skill_rate || p.skillRate || '0');
  return isNaN(parsed) ? 0 : parsed;
}

function getItemNo(p) {
  if (!p) return 99999;
  const val = p.formatted_no || p.id || p.pokedex_id || '99999';
  const num = parseInt(val, 10);
  return isNaN(num) ? 99999 : num;
}

const _POKEDEX_FALLBACK_FORM_ORDER = {
  9001: 2501, 9002: 2502, 9003: 2503, 9007: 2503, 9008: 44701,
  7006: 3701, 7007: 3801, 7013: 5801, 7014: 5901, 7045: 5801, 7046: 5901,
  9004: 13301, 9005: 13302, 7054: 19401, 9006: 36301, 8001: 84901
};

function getOfficialDexOrder(p) {
  const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
             (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  if (gc && typeof gc.getOfficialPokemonDexOrder === 'function') {
    return gc.getOfficialPokemonDexOrder(p);
  }
  if (!p) return 9999999;
  const num = getItemNo(p);
  if (Object.prototype.hasOwnProperty.call(_POKEDEX_FALLBACK_FORM_ORDER, num)) {
    return _POKEDEX_FALLBACK_FORM_ORDER[num];
  }
  if (num === 710 || num === 711) {
    const cn = String(p.name_cn || p.name || '');
    const en = String(p.name_en || '');
    let sub = 0;
    if (cn.includes('中顆') || cn.includes('中颗') || /\bMedium\b/i.test(en)) sub = 1;
    else if (cn.includes('大顆') || cn.includes('大颗') || /\bLarge\b/i.test(en)) sub = 2;
    else if (cn.includes('巨顆') || cn.includes('巨颗') || /\bJumbo\b/i.test(en)) sub = 3;
    return num * 100 + sub;
  }
  return num * 100;
}

function getItemName(p) {
  if (!p) return '';
  if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function') {
    return window.I18N.getPokemonName(p) || '';
  }
  return p.name_cn || p.name_en || '';
}

function getItemSpecialty(p) {
  if (!p) return '';
  return p.specialty || '';
}

function getItemBerry(p) {
  if (!p) return '';
  const berry = (typeof getPokemonBerry === 'function') ? getPokemonBerry(p) : (p.berry || null);
  return (berry && berry.name) || '';
}

const SORT_GETTERS = {
  no: getOfficialDexOrder,
  id: getOfficialDexOrder,
  name: getItemName,
  specialty: getItemSpecialty,
  berry: getItemBerry,
  carry: getItemCarry,
  ingredientRate: getItemIngredientRate,
  skillRate: getItemSkillRate,
  interval: getItemHelpInterval
};
const SORT_DEFAULT_DIR = {
  no: 'asc',
  id: 'asc',
  name: 'asc',
  specialty: 'asc',
  berry: 'asc',
  carry: 'desc',
  ingredientRate: 'desc',
  skillRate: 'desc',
  interval: 'asc'
};

function parseTableSort(sortKey) {
  if (!sortKey) return { col: null, dir: null };
  const i = sortKey.lastIndexOf('-');
  if (i <= 0) return { col: null, dir: null };
  const col = sortKey.slice(0, i);
  const dir = sortKey.slice(i + 1);
  if (!SORT_GETTERS[col] || (dir !== 'asc' && dir !== 'desc' && dir !== 'newest')) return { col: null, dir: null };
  return { col, dir };
}

function nextColumnSort(currentSort, col) {
  const targetCol = (col === 'id') ? 'no' : col;
  if (!SORT_DEFAULT_DIR[targetCol]) return currentSort;
  const parsed = parseTableSort(currentSort);

  if (targetCol === 'no') {
    if (parsed.col === 'no') {
      if (parsed.dir === 'asc') return 'no-desc';
      if (parsed.dir === 'desc') return 'no-newest';
      return 'no-asc';
    }
    return 'no-asc';
  }

  if (parsed.col === targetCol) {
    const defDir = SORT_DEFAULT_DIR[targetCol];
    if (parsed.dir === defDir) {
      return `${targetCol}-${defDir === 'desc' ? 'asc' : 'desc'}`;
    }
    return 'no-asc';
  }
  return `${targetCol}-${SORT_DEFAULT_DIR[targetCol]}`;
}

function sortPokemonList(list, sortKey) {
  const out = [...(list || [])];
  const { col, dir } = parseTableSort(sortKey);
  if (col === 'no' && dir === 'newest') {
    out.sort((a, b) => {
      const dateA = a.release_date || '';
      const dateB = b.release_date || '';
      if (dateA !== dateB) {
        return dateB.localeCompare(dateA); // Newest release date first
      }
      return getOfficialDexOrder(b) - getOfficialDexOrder(a); // Newer/higher official Dex order first
    });
    return out;
  }
  const getter = col && SORT_GETTERS[col];
  if (!getter) return out;
  const mul = dir === 'desc' ? -1 : 1;
  const dateLocale = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getDateLocale === 'function')
    ? window.I18N.getDateLocale()
    : 'zh-Hant';
  out.sort((a, b) => {
    const valA = getter(a);
    const valB = getter(b);
    if (typeof valA === 'string' && typeof valB === 'string') {
      const cmp = valA.localeCompare(valB, dateLocale);
      if (cmp !== 0) return cmp * mul;
      return getOfficialDexOrder(a) - getOfficialDexOrder(b);
    }
    const numA = typeof valA === 'number' ? valA : 0;
    const numB = typeof valB === 'number' ? valB : 0;
    if (numA !== numB) return (numA - numB) * mul;
    return getOfficialDexOrder(a) - getOfficialDexOrder(b);
  });
  return out;
}

/* ─── 懸浮按鈕觸控 / 滑鼠平滑拖曳控制器 (Draggable FAB Controller) ─── */
function makeFloatingDraggable(el, onClick) {
  if (!el || el._hasDragInit) return;
  el._hasDragInit = true;

  if (typeof onClick === 'function') {
    el.onclick = null;
    if (typeof el.removeAttribute === 'function') {
      el.removeAttribute('onclick');
    }
  }

  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;
  let cachedBtnW = 50;
  let cachedBtnH = 50;
  let dragRafId = null;
  let snapResetTimer = null;
  let pendingLeft = 0;
  let pendingTop = 0;
  let isDragging = false;
  let isPointerDown = false;
  let pointerId = null;
  let suppressClickUntil = 0;
  let hasDraggedOnce = false;
  let snappedSide = 'right';
  const storageKey = el.id ? `pokemon_sleep_fab_pos_v1:${el.id}` : '';

  function getContainingBlock() {
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const pos = window.getComputedStyle(el).position;
      if (pos === 'absolute') {
        const parent = el.offsetParent || el.parentElement;
        if (parent && parent !== document.body && parent !== document.documentElement) {
          const r = parent.getBoundingClientRect();
          if (r && r.width > 40 && r.height > 40) {
            return { isPane: true, left: r.left, top: r.top, width: r.width, height: r.height };
          }
        }
      }
    }
    return {
      isPane: false,
      left: 0,
      top: 0,
      width: (typeof window !== 'undefined' && window.innerWidth) || 390,
      height: (typeof window !== 'undefined' && window.innerHeight) || 800
    };
  }

  function getBounds() {
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
    const cb = getContainingBlock();
    const screenW = cb.width || 390;
    const screenH = cb.height || 800;
    const edgeMargin = isMobileH5 ? 14 : 20;
    const minX = 8;
    const maxX = Math.max(minX, screenW - cachedBtnW - 8);
    const minY = cb.isPane ? 8 : (isMobileH5 ? 56 : 16);
    const maxY = Math.max(minY, screenH - (cb.isPane ? 8 : (isMobileH5 ? 68 : 16)) - cachedBtnH);
    return { cb, screenW, screenH, edgeMargin, minX, maxX, minY, maxY };
  }

  function saveFabPosition(side, topPx) {
    if (!storageKey) return;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify({ side: side === 'left' ? 'left' : 'right', top: Math.round(topPx) }));
      }
    } catch (_) {}
  }

  function restoreSavedFabPosition() {
    if (!storageKey) return;
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.top !== 'number' || !Number.isFinite(parsed.top)) return;
      const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
      cachedBtnW = el.offsetWidth || (rect && rect.width) || 50;
      cachedBtnH = el.offsetHeight || (rect && rect.height) || 50;
      const b = getBounds();
      snappedSide = parsed.side === 'left' ? 'left' : 'right';
      hasDraggedOnce = true;
      const snapMinX = b.edgeMargin;
      const snapMaxX = Math.max(snapMinX, b.screenW - cachedBtnW - b.edgeMargin);
      const nextLeft = snappedSide === 'left' ? snapMinX : snapMaxX;
      const nextTop = Math.max(b.minY, Math.min(b.maxY, parsed.top));
      pendingLeft = nextLeft;
      pendingTop = nextTop;
      el.style.setProperty('left', `${nextLeft}px`, 'important');
      el.style.setProperty('top', `${nextTop}px`, 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
    } catch (_) {}
  }

  restoreSavedFabPosition();

  function clearSnapTimer() {
    if (snapResetTimer !== null) {
      clearTimeout(snapResetTimer);
      snapResetTimer = null;
    }
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    clearSnapTimer();
    isPointerDown = true;
    isDragging = false;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;

    const rect = el.getBoundingClientRect();
    const cb = getContainingBlock();
    initialLeft = rect.left - cb.left;
    initialTop = rect.top - cb.top;
    cachedBtnW = el.offsetWidth || rect.width || 50;
    cachedBtnH = el.offsetHeight || rect.height || 50;
    pendingLeft = initialLeft;
    pendingTop = initialTop;

    try {
      if (el.setPointerCapture && pointerId !== null) {
        el.setPointerCapture(pointerId);
      }
    } catch (_) {}

    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  function flushDragTransform() {
    dragRafId = null;
    const tx = pendingLeft - initialLeft;
    const ty = pendingTop - initialTop;
    el.style.setProperty('transform', `translate3d(${tx}px, ${ty}px, 0)`, 'important');
  }

  function onPointerMove(e) {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    // Use 6px threshold to begin dragging
    if (!isDragging && Math.hypot(dx, dy) > 6) {
      isDragging = true;
      hasDraggedOnce = true;
      if (el.classList) el.classList.add('fab-dragging');
      el.style.setProperty('transition', 'none', 'important');
      el.style.setProperty('cursor', 'grabbing', 'important');
      el.style.setProperty('left', `${initialLeft}px`, 'important');
      el.style.setProperty('top', `${initialTop}px`, 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
      el.style.setProperty('transform', 'translate3d(0px, 0px, 0px)', 'important');
    }

    if (isDragging) {
      if (e.cancelable) e.preventDefault();
      const b = getBounds();
      pendingLeft = Math.max(b.minX, Math.min(b.maxX, initialLeft + dx));
      pendingTop = Math.max(b.minY, Math.min(b.maxY, initialTop + dy));

      if (dragRafId === null) {
        if (typeof requestAnimationFrame === 'function') {
          dragRafId = requestAnimationFrame(flushDragTransform);
        } else {
          flushDragTransform();
        }
      }
    }
  }

  function onPointerUp() {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (dragRafId !== null) {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(dragRafId);
      dragRafId = null;
    }

    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);

    try {
      if (el.releasePointerCapture && pointerId !== null) {
        el.releasePointerCapture(pointerId);
      }
    } catch (_) {}

    if (isDragging) {
      isDragging = false;
      suppressClickUntil = Date.now() + 400; // Suppress any synthetic click generated by drag release

      // 左右側邊緣智慧磁吸吸附 (Zero-jump commit + pure horizontal edge snap)
      const b = getBounds();
      const snapMinX = b.edgeMargin;
      const snapMaxX = Math.max(snapMinX, b.screenW - cachedBtnW - b.edgeMargin);
      const midX = b.screenW / 2;
      const snapToLeft = (pendingLeft + cachedBtnW / 2) < midX;
      snappedSide = snapToLeft ? 'left' : 'right';
      const snapLeft = snapToLeft ? snapMinX : snapMaxX;

      // Step 1: Commit exact release coordinates with transition disabled and zero transform
      el.style.setProperty('transition', 'none', 'important');
      el.style.setProperty('left', `${pendingLeft}px`, 'important');
      el.style.setProperty('top', `${pendingTop}px`, 'important');
      el.style.setProperty('transform', 'none', 'important');

      // Step 2: Force synchronous layout flush so browser starts transition from exact release pixel
      void el.offsetWidth;

      // Step 3: Animate ONLY horizontal left from pendingLeft -> snapLeft (no top/transform fighting)
      if (el.classList) el.classList.remove('fab-dragging');
      el.style.removeProperty('cursor');
      el.style.setProperty('transition', 'left 0.24s cubic-bezier(0.22, 1, 0.36, 1)', 'important');
      el.style.setProperty('left', `${snapLeft}px`, 'important');
      saveFabPosition(snappedSide, pendingTop);

      clearSnapTimer();
      snapResetTimer = setTimeout(() => {
        snapResetTimer = null;
        el.style.removeProperty('transition');
        el.style.removeProperty('transform');
      }, 260);
    } else {
      if (el.classList) el.classList.remove('fab-dragging');
      el.style.removeProperty('cursor');
      el.style.removeProperty('transition');
      el.style.removeProperty('transform');
    }
  }

  function onViewportResize() {
    if (!hasDraggedOnce || !el.isConnected) return;
    const b = getBounds();
    const snapMinX = b.edgeMargin;
    const snapMaxX = Math.max(snapMinX, b.screenW - cachedBtnW - b.edgeMargin);
    const nextLeft = snappedSide === 'left' ? snapMinX : snapMaxX;
    const curTop = parseFloat(el.style.top);
    const nextTop = Number.isFinite(curTop)
      ? Math.max(b.minY, Math.min(b.maxY, curTop))
      : Math.max(b.minY, Math.min(b.maxY, pendingTop));
    el.style.setProperty('transition', 'none', 'important');
    el.style.setProperty('left', `${nextLeft}px`, 'important');
    el.style.setProperty('top', `${nextTop}px`, 'important');
    el.style.setProperty('right', 'auto', 'important');
    el.style.setProperty('bottom', 'auto', 'important');
    void el.offsetWidth;
    el.style.removeProperty('transition');
  }

  el.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('resize', onViewportResize, { passive: true });

  el.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (typeof onClick === 'function') {
      onClick(e);
    }
  }, true);
}

if (typeof window !== 'undefined') {
  window.makeFloatingDraggable = makeFloatingDraggable;
}

function ingQtyBadges(ing, idx) {
  if (!ing) return '';
  const qtys = [];
  if (idx === 0) {
    if (ing.l1)  qtys.push(ing.l1);
    if (ing.l30) qtys.push(ing.l30);
    if (ing.l60) qtys.push(ing.l60);
  } else if (idx === 1) {
    if (ing.l30) qtys.push(ing.l30);
    if (ing.l60) qtys.push(ing.l60);
  } else {
    if (ing.l60) qtys.push(ing.l60);
  }
  const ingDisplayName = (ing.name && window.I18N) ? window.I18N.getIngredientName(ing.name) : (ing.name || '');
  return `<span class="ing-qty-group" title="${ingDisplayName}">${qtys.map(q => `<span class="ing-qty">${q}</span>`).join('<span class="ing-arrow">→</span>')}</span>`;
}

/* ─── 特殊主技能官方詳細說明字典 (Special Main Skill Official In-Game Descriptions) ─ */
const SPECIAL_SKILL_DETAILS = {
  // === 真正複合主技能 (True Composite Skills) ===
  '健美': {
    'zh-TW': '同時發動「食材獲取S」與「料理成功S」兩種效果：隨機獲得多個食材（6~24個），並提升下次料理漂亮成功（大成功）的機率（+1%~+5%）。',
    'en-US': 'Combines Ingredient Magnet S and Tasty Chance S: gets 6~24 random ingredients and raises Extra Tasty rate of the next dish (+1%~+5%).'
  },
  '健美（料理輔助S）': {
    'zh-TW': '同時發動「食材獲取S」與「料理成功S」兩種效果：隨機獲得多個食材（6~24個），並提升下次料理漂亮成功（大成功）的機率（+1%~+5%）。',
    'en-US': 'Combines Ingredient Magnet S and Tasty Chance S: gets 6~24 random ingredients and raises Extra Tasty rate of the next dish (+1%~+5%).'
  },
  '健美 (料理輔助S)': {
    'zh-TW': '同時發動「食材獲取S」與「料理成功S」兩種效果：隨機獲得多個食材（6~24個），並提升下次料理漂亮成功（大成功）的機率（+1%~+5%）。',
    'en-US': 'Combines Ingredient Magnet S and Tasty Chance S: gets 6~24 random ingredients and raises Extra Tasty rate of the next dish (+1%~+5%).'
  },
  '魔法火焰': {
    'zh-TW': '同時發動「料理強化S」與「料理成功S」兩種效果：擴大下次料理時鍋子的容量上限（7~31個），並提升下次料理漂亮成功（大成功）的機率（+1%~+5%）。已提升的機率在料理漂亮成功或移動營地後重置。',
    'en-US': 'Combines Cooking Power-Up S and Tasty Chance S: expands cooking pot size (+7~31) and raises Extra Tasty rate of the next dish (+1%~+5%). Rate resets upon Extra Tasty or changing campsites.'
  },
  '魔法火焰（料理躍進S）': {
    'zh-TW': '同時發動「料理強化S」與「料理成功S」兩種效果：擴大下次料理時鍋子的容量上限（7~31個），並提升下次料理漂亮成功（大成功）的機率（+1%~+5%）。已提升的機率在料理漂亮成功或移動營地後重置。',
    'en-US': 'Combines Cooking Power-Up S and Tasty Chance S: expands cooking pot size (+7~31) and raises Extra Tasty rate of the next dish (+1%~+5%). Rate resets upon Extra Tasty or changing campsites.'
  },
  '魔法火焰 (料理躍進S)': {
    'zh-TW': '同時發動「料理強化S」與「料理成功S」兩種效果：擴大下次料理時鍋子的容量上限（7~31個），並提升下次料理漂亮成功（大成功）的機率（+1%~+5%）。已提升的機率在料理漂亮成功或移動營地後重置。',
    'en-US': 'Combines Cooking Power-Up S and Tasty Chance S: expands cooking pot size (+7~31) and raises Extra Tasty rate of the next dish (+1%~+5%). Rate resets upon Extra Tasty or changing campsites.'
  },
  '幫手照應S': {
    'zh-TW': '洗翠卡蒂狗／風速狗與利歐路（佳節）等持有之特殊技能：立即讓隊伍中隨機 1 隻幫手寶可夢完成 3~7 次平常幫忙（Lv.1~7：3/3/4/4/5/6/7次），同時依該隊友自身主技能機率進行 1~6 次抽選（Lv.1~7：1/2/2/3/4/5/6次），命中時賦予「主技能發動加成」，可額外獨立再發動 1 次自身主技能（不可重複疊加，於下次睡眠研究或移動營地後重置）。',
    'en-US': 'Special skill (Hisuian Growlithe/Arcanine, Riolu (Holiday), etc.): instantly gets 3~7 usual helps from 1 random teammate (Lv.1~7: 3/3/4/4/5/6/7) and rolls 1~6 times (Lv.1~7: 1/2/2/3/4/5/6) using that teammate\'s own skill trigger rate to grant a Main Skill activation bonus (1 extra independent trigger; does not stack; resets on next sleep research or campsite change).'
  },
  '月光': {
    'zh-TW': '讓自己回復活力（12~43點）；若發生「大成功」時，額外隨機讓隊伍中的 1 隻寶可夢回復活力（6~22點）。',
    'en-US': 'Restores energy to self (12~43 pts). On Great Success, also restores energy to a random teammate (6~22 pts).'
  },
  '月光（活力充填S）': {
    'zh-TW': '讓自己回復活力（12~43點）；若發生「大成功」時，額外隨機讓隊伍中的 1 隻寶可夢回復活力（6~22點）。',
    'en-US': 'Restores energy to self (12~43 pts). On Great Success, also restores energy to a random teammate (6~22 pts).'
  },
  '月光 (活力充填S)': {
    'zh-TW': '讓自己回復活力（12~43點）；若發生「大成功」時，額外隨機讓隊伍中的 1 隻寶可夢回復活力（6~22點）。',
    'en-US': 'Restores energy to self (12~43 pts). On Great Success, also restores energy to a random teammate (6~22 pts).'
  },
  '月光（活力填充S）': {
    'zh-TW': '讓自己回復活力（12~43點）；若發生「大成功」時，額外隨機讓隊伍中的 1 隻寶可夢回復活力（6~22點）。',
    'en-US': 'Restores energy to self (12~43 pts). On Great Success, also restores energy to a random teammate (6~22 pts).'
  },
  '月光 (活力填充S)': {
    'zh-TW': '讓自己回復活力（12~43點）；若發生「大成功」時，額外隨機讓隊伍中的 1 隻寶可夢回復活力（6~22點）。',
    'en-US': 'Restores energy to self (12~43 pts). On Great Success, also restores energy to a random teammate (6~22 pts).'
  },
  '樹果汁': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（5~18點），同時有機會額外獲得可讓單隻寶可夢回復 20 活力的「樹果汁」道具（最多持有 5 個）。',
    'en-US': 'Restores energy to all teammates (5~18 pts), with a chance to obtain Berry Juice items (restores 20 energy, max 5).'
  },
  '樹果汁（活力全體療癒S）': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（5~18點），同時有機會額外獲得可讓單隻寶可夢回復 20 活力的「樹果汁」道具（最多持有 5 個）。',
    'en-US': 'Restores energy to all teammates (5~18 pts), with a chance to obtain Berry Juice items (restores 20 energy, max 5).'
  },
  '樹果汁 (活力全體療癒S)': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（5~18點），同時有機會額外獲得可讓單隻寶可夢回復 20 活力的「樹果汁」道具（最多持有 5 個）。',
    'en-US': 'Restores energy to all teammates (5~18 pts), with a chance to obtain Berry Juice items (restores 20 energy, max 5).'
  },

  // === 專屬命名與變體主技能 (Named Variant Skills) ===
  '正電': {
    'zh-TW': '隨機獲得食材（5~18個）；若隊伍中還有 1 隻以上主技能是「正電」或「負電」的寶可夢，則發動時額外獲得 6~14 個食材。',
    'en-US': 'Randomly obtains 5~18 ingredients. Obtains +6~14 bonus ingredients if teammates have Plus or Minus skills.'
  },
  '正電（食材獲取S）': {
    'zh-TW': '隨機獲得食材（5~18個）；若隊伍中還有 1 隻以上主技能是「正電」或「負電」的寶可夢，則發動時額外獲得 6~14 個食材。',
    'en-US': 'Randomly obtains 5~18 ingredients. Obtains +6~14 bonus ingredients if teammates have Plus or Minus skills.'
  },
  '正電 (食材獲取S)': {
    'zh-TW': '隨機獲得食材（5~18個）；若隊伍中還有 1 隻以上主技能是「正電」或「負電」的寶可夢，則發動時額外獲得 6~14 個食材。',
    'en-US': 'Randomly obtains 5~18 ingredients. Obtains +6~14 bonus ingredients if teammates have Plus or Minus skills.'
  },
  '負電': {
    'zh-TW': '擴大下次料理時鍋子的容量上限（5~24個）；若隊伍中還有 1 隻以上主技能是「正電」或「負電」的寶可夢，發動時額外隨機讓隊伍中 1 隻寶可夢回復活力（8~35點）。',
    'en-US': 'Expands cooking pot size (+5~24). If teammates have Plus or Minus, also restores 8~35 energy to a random teammate.'
  },
  '負電（料理強化S）': {
    'zh-TW': '擴大下次料理時鍋子的容量上限（5~24個）；若隊伍中還有 1 隻以上主技能是「正電」或「負電」的寶可夢，發動時額外隨機讓隊伍中 1 隻寶可夢回復活力（8~35點）。',
    'en-US': 'Expands cooking pot size (+5~24). If teammates have Plus or Minus, also restores 8~35 energy to a random teammate.'
  },
  '負電 (料理強化S)': {
    'zh-TW': '擴大下次料理時鍋子的容量上限（5~24個）；若隊伍中還有 1 隻以上主技能是「正電」或「負電」的寶可夢，發動時額外隨機讓隊伍中 1 隻寶可夢回復活力（8~35點）。',
    'en-US': 'Expands cooking pot size (+5~24). If teammates have Plus or Minus, also restores 8~35 energy to a random teammate.'
  },
  '禮物': {
    'zh-TW': '隨機獲得食材（4~17個）；有時除了食材之外，還會額外隨機獲得隊伍中 1 隻寶可夢的 4 顆糖果。',
    'en-US': 'Randomly obtains 4~17 ingredients, and occasionally grants 4 candies for a random team member.'
  },
  '禮物（食材獲取S）': {
    'zh-TW': '隨機獲得食材（4~17個）；有時除了食材之外，還會額外隨機獲得隊伍中 1 隻寶可夢的 4 顆糖果。',
    'en-US': 'Randomly obtains 4~17 ingredients, and occasionally grants 4 candies for a random team member.'
  },
  '禮物 (食材獲取S)': {
    'zh-TW': '隨機獲得食材（4~17個）；有時除了食材之外，還會額外隨機獲得隊伍中 1 隻寶可夢的 4 顆糖果。',
    'en-US': 'Randomly obtains 4~17 ingredients, and occasionally grants 4 candies for a random team member.'
  },
  '食材精選S': {
    'zh-TW': '從發動寶可夢專屬的特定食材候選池中，隨機獲得其中 1 種食材（單一食材獲取量為 5~18 個）。',
    'en-US': 'Gets 1 ingredient type exclusively from this Pokémon\'s specific candidate pool (5~18 of a single ingredient).'
  },
  '超幸運': {
    'zh-TW': '從特定食材 (咖啡豆、大豆、豆肉、蘑菇) 中隨機獲得 1 種食材 (5~18個); 少數情況下暴擊獲得大量夢之碎片代替食材 (暴擊時最高達 20,000 碎片)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Coffee, Soybean, Sausage, Mushroom; 5~18 items); rarely crits for massive Dream Shards instead (up to 20,000).'
  },
  '超幸運（食材精選S）': {
    'zh-TW': '從特定食材 (咖啡豆、大豆、豆肉、蘑菇) 中隨機獲得 1 種食材 (5~18個); 少數情況下暴擊獲得大量夢之碎片代替食材 (暴擊時最高達 20,000 碎片)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Coffee, Soybean, Sausage, Mushroom; 5~18 items); rarely crits for massive Dream Shards instead (up to 20,000).'
  },
  '超幸運 (食材精選S)': {
    'zh-TW': '從特定食材 (咖啡豆、大豆、豆肉、蘑菇) 中隨機獲得 1 種食材 (5~18個); 少數情況下暴擊獲得大量夢之碎片代替食材 (暴擊時最高達 20,000 碎片)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Coffee, Soybean, Sausage, Mushroom; 5~18 items); rarely crits for massive Dream Shards instead (up to 20,000).'
  },
  '怪力鉗': {
    'zh-TW': '從特定食材 (洋芋、純油、玉米、番茄) 中隨機獲得 1 種食材 (5~18個); 若發生「大成功 (暴擊)」時獲得 2 倍食材 (最高達 36 個)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Potato, Oil, Corn, Tomato; 5~18 items); crits on Great Success to award 2x ingredients (up to 36).'
  },
  '怪力钳': {
    'zh-TW': '從特定食材 (洋芋、純油、玉米、番茄) 中隨機獲得 1 種食材 (5~18個); 若發生「大成功 (暴擊)」時獲得 2 倍食材 (最高達 36 個)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Potato, Oil, Corn, Tomato; 5~18 items); crits on Great Success to award 2x ingredients (up to 36).'
  },
  '怪力鉗（食材精選S）': {
    'zh-TW': '從特定食材 (洋芋、純油、玉米、番茄) 中隨機獲得 1 種食材 (5~18個); 若發生「大成功 (暴擊)」時獲得 2 倍食材 (最高達 36 個)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Potato, Oil, Corn, Tomato; 5~18 items); crits on Great Success to award 2x ingredients (up to 36).'
  },
  '怪力鉗 (食材精選S)': {
    'zh-TW': '從特定食材 (洋芋、純油、玉米、番茄) 中隨機獲得 1 種食材 (5~18個); 若發生「大成功 (暴擊)」時獲得 2 倍食材 (最高達 36 個)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Potato, Oil, Corn, Tomato; 5~18 items); crits on Great Success to award 2x ingredients (up to 36).'
  },
  '怪力钳（食材精選S）': {
    'zh-TW': '從特定食材 (洋芋、純油、玉米、番茄) 中隨機獲得 1 種食材 (5~18個); 若發生「大成功 (暴擊)」時獲得 2 倍食材 (最高達 36 個)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Potato, Oil, Corn, Tomato; 5~18 items); crits on Great Success to award 2x ingredients (up to 36).'
  },
  '怪力钳 (食材精選S)': {
    'zh-TW': '從特定食材 (洋芋、純油、玉米、番茄) 中隨機獲得 1 種食材 (5~18個); 若發生「大成功 (暴擊)」時獲得 2 倍食材 (最高達 36 個)。',
    'en-US': 'Gets 1 ingredient type from specific ingredients (Potato, Oil, Corn, Tomato; 5~18 items); crits on Great Success to award 2x ingredients (up to 36).'
  },
  '新月祈禱': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（3~11點），並額外獲得隊伍中所有寶可夢撿來的樹果（超能力屬性隊員越多，樹果數量越多）。',
    'en-US': 'Restores energy to all teammates (3~11 pts) and gathers berries from them (more berries with more Psychic types).'
  },
  '新月祈禱（活力全體療癒S）': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（3~11點），並額外獲得隊伍中所有寶可夢撿來的樹果（超能力屬性隊員越多，樹果數量越多）。',
    'en-US': 'Restores energy to all teammates (3~11 pts) and gathers berries from them (more berries with more Psychic types).'
  },
  '新月祈禱 (活力全體療癒S)': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（3~11點），並額外獲得隊伍中所有寶可夢撿來的樹果（超能力屬性隊員越多，樹果數量越多）。',
    'en-US': 'Restores energy to all teammates (3~11 pts) and gathers berries from them (more berries with more Psychic types).'
  },
  '治癒波動': {
    'zh-TW': '隨機讓隊伍中的 2 隻寶可夢回復活力（6~22點），並讓牠們立刻完成 1~4 次幫忙（若隊伍中有拉帝歐斯，立即幫忙次數增加）。',
    'en-US': 'Restores energy to 2 teammates (6~22 pts) and instantly performs 1~4 helps (more helps if Latios is on team).'
  },
  '治癒波動（活力療癒S）': {
    'zh-TW': '隨機讓隊伍中的 2 隻寶可夢回復活力（6~22點），並讓牠們立刻完成 1~4 次幫忙（若隊伍中有拉帝歐斯，立即幫忙次數增加）。',
    'en-US': 'Restores energy to 2 teammates (6~22 pts) and instantly performs 1~4 helps (more helps if Latios is on team).'
  },
  '治癒波動 (活力療癒S)': {
    'zh-TW': '隨機讓隊伍中的 2 隻寶可夢回復活力（6~22點），並讓牠們立刻完成 1~4 次幫忙（若隊伍中有拉帝歐斯，立即幫忙次數增加）。',
    'en-US': 'Restores energy to 2 teammates (6~22 pts) and instantly performs 1~4 helps (more helps if Latios is on team).'
  },
  '蹭蹭臉頰': {
    'zh-TW': '隨機讓隊伍中的 1 隻寶可夢回復活力（9~35點）；幸運時該寶可夢還會獲得「主技能發動獎勵」，可額外多發動 1 次主技能。',
    'en-US': 'Restores energy to a teammate (9~35 pts); when lucky, grants a bonus main skill trigger to that Pokémon.'
  },
  '蹭蹭臉頰（活力療癒S）': {
    'zh-TW': '隨機讓隊伍中的 1 隻寶可夢回復活力（9~35點）；幸運時該寶可夢還會獲得「主技能發動獎勵」，可額外多發動 1 次主技能。',
    'en-US': 'Restores energy to a teammate (9~35 pts); when lucky, grants a bonus main skill trigger to that Pokémon.'
  },
  '蹭蹭臉頰 (活力療癒S)': {
    'zh-TW': '隨機讓隊伍中的 1 隻寶可夢回復活力（9~35點）；幸運時該寶可夢還會獲得「主技能發動獎勵」，可額外多發動 1 次主技能。',
    'en-US': 'Restores energy to a teammate (9~35 pts); when lucky, grants a bonus main skill trigger to that Pokémon.'
  },
  '蓄力': {
    'zh-TW': '隨機發動「蓄積」或「噴放」；連續蓄積次數越多，噴放時為卡比獸增加的能量就越多（最高達 90,940 能量）。',
    'en-US': 'Stockpiles or spits energy; more consecutive stockpiles result in greater Snorlax Strength gained (up to 90,940).'
  },
  '蓄力（能量填充S）': {
    'zh-TW': '隨機發動「蓄積」或「噴放」；連續蓄積次數越多，噴放時為卡比獸增加的能量就越多（最高達 90,940 能量）。',
    'en-US': 'Stockpiles or spits energy; more consecutive stockpiles result in greater Snorlax Strength gained (up to 90,940).'
  },
  '蓄力 (能量填充S)': {
    'zh-TW': '隨機發動「蓄積」或「噴放」；連續蓄積次數越多，噴放時為卡比獸增加的能量就越多（最高達 90,940 能量）。',
    'en-US': 'Stockpiles or spits energy; more consecutive stockpiles result in greater Snorlax Strength gained (up to 90,940).'
  },
  '夢魘': {
    'zh-TW': '固定增加大量卡比獸能量（2,640~18,515能量）；發動時會降低隊伍中「惡屬性以外」寶可夢的活力 12 點。',
    'en-US': 'Significantly increases Snorlax Strength (2,640~18,515), but reduces energy of non-Dark type teammates by 12.'
  },
  '夢魘（能量填充M）': {
    'zh-TW': '固定增加大量卡比獸能量（2,640~18,515能量）；發動時會降低隊伍中「惡屬性以外」寶可夢的活力 12 點。',
    'en-US': 'Significantly increases Snorlax Strength (2,640~18,515), but reduces energy of non-Dark type teammates by 12.'
  },
  '夢魘 (能量填充M)': {
    'zh-TW': '固定增加大量卡比獸能量（2,640~18,515能量）；發動時會降低隊伍中「惡屬性以外」寶可夢的活力 12 點。',
    'en-US': 'Significantly increases Snorlax Strength (2,640~18,515), but reduces energy of non-Dark type teammates by 12.'
  },
  '精神擊破': {
    'zh-TW': '增加卡比獸能量（2,640~13,638點），並在營地展開「樹果領域」，期間透過芒芒果（超能力屬性）獲得的能量提升。',
    'en-US': 'Increases Strength (2,640~13,638) and deploys a Berry Field, boosting energy gained from Mago Berries.'
  },
  '精神擊破（樹果領域）': {
    'zh-TW': '增加卡比獸能量（2,640~13,638點），並在營地展開「樹果領域」，期間透過芒芒果（超能力屬性）獲得的能量提升。',
    'en-US': 'Increases Strength (2,640~13,638) and deploys a Berry Field, boosting energy gained from Mago Berries.'
  },
  '精神擊破 (樹果領域)': {
    'zh-TW': '增加卡比獸能量（2,640~13,638點），並在營地展開「樹果領域」，期間透過芒芒果（超能力屬性）獲得的能量提升。',
    'en-US': 'Increases Strength (2,640~13,638) and deploys a Berry Field, boosting energy gained from Mago Berries.'
  },
  '流星群': {
    'zh-TW': '獲得自己以及隊伍中寶可夢撿來的樹果（12~48顆，龍屬性隊員越多數量越多；若隊伍中有拉帝亞斯數量進一步增加）。',
    'en-US': 'Gathers berries from self and teammates (12~48 berries; scales with Dragon types, increased if Latias is in party).'
  },
  '流星群（樹果遽增）': {
    'zh-TW': '獲得自己以及隊伍中寶可夢撿來的樹果（12~48顆，龍屬性隊員越多數量越多；若隊伍中有拉帝亞斯數量進一步增加）。',
    'en-US': 'Gathers berries from self and teammates (12~48 berries; scales with Dragon types, increased if Latias is in party).'
  },
  '流星群 (樹果遽增)': {
    'zh-TW': '獲得自己以及隊伍中寶可夢撿來的樹果（12~48顆，龍屬性隊員越多數量越多；若隊伍中有拉帝亞斯數量進一步增加）。',
    'en-US': 'Gathers berries from self and teammates (12~48 berries; scales with Dragon types, increased if Latias is in party).'
  },
  '畫皮': {
    'zh-TW': '獲得一定數量的樹果（8~21顆），並額外獲得隊伍中寶可夢撿來的樹果；少數情況下會發生「大成功」獲得 3 倍樹果。',
    'en-US': 'Gathers berries from self and teammates (8~21 berries); rarely triggers Great Success for 3x berries.'
  },
  '畫皮（樹果遽增）': {
    'zh-TW': '獲得一定數量的樹果（8~21顆），並額外獲得隊伍中寶可夢撿來的樹果；少數情況下會發生「大成功」獲得 3 倍樹果。',
    'en-US': 'Gathers berries from self and teammates (8~21 berries); rarely triggers Great Success for 3x berries.'
  },
  '畫皮 (樹果遽增)': {
    'zh-TW': '獲得一定數量的樹果（8~21顆），並額外獲得隊伍中寶可夢撿來的樹果；少數情況下會發生「大成功」獲得 3 倍樹果。',
    'en-US': 'Gathers berries from self and teammates (8~21 berries); rarely triggers Great Success for 3x berries.'
  },
  '樹果遽增?': {
    'zh-TW': '揮舞巨錘爆發產出自身大量樹果。',
    'en-US': 'Swings a massive hammer to burst a large amount of own berries.'
  },
  '波導彈': {
    'zh-TW': '獲得夢之碎片（240~2,500個），並同時增加卡比獸能量（200~2,042點）。',
    'en-US': 'Gathers 240~2,500 Dream Shards while simultaneously increasing Snorlax Strength by 200~2,042.'
  },
  '波導彈（夢之碎片獲取S）': {
    'zh-TW': '獲得夢之碎片（240~2,500個），並同時增加卡比獸能量（200~2,042點）。',
    'en-US': 'Gathers 240~2,500 Dream Shards while simultaneously increasing Snorlax Strength by 200~2,042.'
  },
  '波導彈 (夢之碎片獲取S)': {
    'zh-TW': '獲得夢之碎片（240~2,500個），並同時增加卡比獸能量（200~2,042點）。',
    'en-US': 'Gathers 240~2,500 Dream Shards while simultaneously increasing Snorlax Strength by 200~2,042.'
  },
  '幫手加速（電）': {
    'zh-TW': '立即獲得隊伍中所有電屬性幫手寶可夢數次幫忙產出（隊伍中電屬性寶可夢種類越多，幫忙次數越多）。',
    'en-US': 'Instantly gathers helps from all Electric helpers on the team (scales with number of distinct Electric species).'
  },
  '幫手加速 (電)': {
    'zh-TW': '立即獲得隊伍中所有電屬性幫手寶可夢數次幫忙產出（隊伍中電屬性寶可夢種類越多，幫忙次數越多）。',
    'en-US': 'Instantly gathers helps from all Electric helpers on the team (scales with number of distinct Electric species).'
  },
  '幫手加速（火）': {
    'zh-TW': '立即獲得隊伍中所有火屬性幫手寶可夢數次幫忙產出（隊伍中火屬性寶可夢種類越多，幫忙次數越多）。',
    'en-US': 'Instantly gathers helps from all Fire helpers on the team (scales with number of distinct Fire species).'
  },
  '幫手加速 (火)': {
    'zh-TW': '立即獲得隊伍中所有火屬性幫手寶可夢數次幫忙產出（隊伍中火屬性寶可夢種類越多，幫忙次數越多）。',
    'en-US': 'Instantly gathers helps from all Fire helpers on the team (scales with number of distinct Fire species).'
  },
  '幫手加速（水）': {
    'zh-TW': '立即獲得隊伍中所有水屬性幫手寶可夢數次幫忙產出（隊伍中水屬性寶可夢種類越多，幫忙次數越多）。',
    'en-US': 'Instantly gathers helps from all Water helpers on the team (scales with number of distinct Water species).'
  },
  '幫手加速 (水)': {
    'zh-TW': '立即獲得隊伍中所有水屬性幫手寶可夢數次幫忙產出（隊伍中水屬性寶可夢種類越多，幫忙次數越多）。',
    'en-US': 'Instantly gathers helps from all Water helpers on the team (scales with number of distinct Water species).'
  },
  '十項全能': {
    'zh-TW': '發動設置的主技能效果，並額外獲得隊伍中 1 隻寶可夢的糖果；可使用「靈感種子」自由切換學習到的主技能。',
    'en-US': 'Triggers equipped main skill and grants candy for a teammate; customizable via Inspiration Seeds.'
  },
  '十項全能（揮指）[可替換]': {
    'zh-TW': '發動設置的主技能效果，並額外獲得隊伍中 1 隻寶可夢的糖果；可使用「靈感種子」自由切換學習到的主技能。',
    'en-US': 'Triggers equipped main skill and grants candy for a teammate; customizable via Inspiration Seeds.'
  },
  '十項全能 (揮指) [可替換]': {
    'zh-TW': '發動設置的主技能效果，並額外獲得隊伍中 1 隻寶可夢的糖果；可使用「靈感種子」自由切換學習到的主技能。',
    'en-US': 'Triggers equipped main skill and grants candy for a teammate; customizable via Inspiration Seeds.'
  },
  '模仿': {
    'zh-TW': '隨機複製並發動隊伍中 1 隻隊友的主技能。',
    'en-US': 'Copies and triggers the main skill used by a random teammate.'
  },
  '模仿（技能複製）': {
    'zh-TW': '隨機複製並發動隊伍中 1 隻隊友的主技能。',
    'en-US': 'Copies and triggers the main skill used by a random teammate.'
  },
  '模仿 (技能複製)': {
    'zh-TW': '隨機複製並發動隊伍中 1 隻隊友的主技能。',
    'en-US': 'Copies and triggers the main skill used by a random teammate.'
  },
  '變身': {
    'zh-TW': '變身為隊友並隨機複製其技能產出與幫忙效果。',
    'en-US': 'Transforms into a teammate, copying its skill and helping effects.'
  },
  '變身（技能複製）': {
    'zh-TW': '變身為隊友並隨機複製其技能產出與幫忙效果。',
    'en-US': 'Transforms into a teammate, copying its skill and helping effects.'
  },
  '變身 (技能複製)': {
    'zh-TW': '變身為隊友並隨機複製其技能產出與幫忙效果。',
    'en-US': 'Transforms into a teammate, copying its skill and helping effects.'
  }
};

// === 標準基礎主技能說明 (Standard Base Skills) ===
const BASE_SKILL_DETAILS = {
  '能量填充S': {
    'zh-TW': '增加卡比獸的能量（固定數值 400~3,212 點）。',
    'en-US': 'Adds a fixed amount of Snorlax Strength (400~3,212 pts).'
  },
  '能量填充S（隨機）': {
    'zh-TW': '隨機增加卡比獸能量（在最小 200 ~ 最大 6,424 區間浮動）。',
    'en-US': 'Adds random Snorlax Strength within a range (200~6,424 pts).'
  },
  '能量填充S (隨機)': {
    'zh-TW': '隨機增加卡比獸能量（在最小 200 ~ 最大 6,424 區間浮動）。',
    'en-US': 'Adds random Snorlax Strength within a range (200~6,424 pts).'
  },
  '能量填充M': {
    'zh-TW': '大量增加卡比獸的能量（固定數值 880~6,409 點）。',
    'en-US': 'Adds a large fixed amount of Snorlax Strength (880~6,409 pts).'
  },
  '食材獲取S': {
    'zh-TW': '隨機獲得已解鎖的食材（全圖鑑已解鎖食材隨機抽選 6~24 個）。',
    'en-US': 'Gets a random assortment of all unlocked ingredients (6~24 ingredients).'
  },
  '料理強化S': {
    'zh-TW': '擴大下次料理時鍋子的容量上限（7~31個，最高累計至 200 個）。',
    'en-US': 'Expands pot capacity for next meal (+7~31, stacks up to 200 max).'
  },
  '料理成功S': {
    'zh-TW': '提升下次料理漂亮成功（大成功）機率（+4%~10%，最高累計至 70%，大成功後重設）。',
    'en-US': 'Raises Extra Tasty rate (+4%~10%, stacks up to 70% until Extra Tasty triggers).'
  },
  '活力充填S': {
    'zh-TW': '讓自身回復活力（12~43點）。',
    'en-US': 'Restores energy to self (12~43 pts).'
  },
  '活力填充S': {
    'zh-TW': '讓自身回復活力（12~43點）。',
    'en-US': 'Restores energy to self (12~43 pts).'
  },
  '活力療癒S': {
    'zh-TW': '隨機讓隊伍中的 1 隻隊友回復活力（12~44點，大幅優先鎖定當前活力最低的隊友）。',
    'en-US': 'Restores 12~44 energy to 1 random teammate (strongly favors lowest energy teammate).'
  },
  '活力全體療癒S': {
    'zh-TW': '讓幫手隊伍的所有寶可夢回復活力（5~18點）。',
    'en-US': 'Restores energy to all teammates (5~18 pts).'
  },
  '幫手支援S': {
    'zh-TW': '隨機讓隊伍中的 1 隻隊友立刻完成 6~12 次幫忙。',
    'en-US': 'Instantly gets 6~12 helps from a random teammate.'
  },
  '幫手加速': {
    'zh-TW': '隊伍中同屬性寶可夢立刻完成數次幫忙（同屬性不同種類越多越強，最高 11 次）。',
    'en-US': 'All same-type allies instantly perform helps (scales with unique species, up to 11 helps).'
  },
  '樹果遽增': {
    'zh-TW': '獲得自身產出的樹果（11~30顆），並額外獲得隊友撿來的樹果（1~5顆）。',
    'en-US': 'Gathers extra berries from user (11~30) and allies (1~5).'
  },
  '夢之碎片獲取S': {
    'zh-TW': '獲得夢之碎片（固定數值 240~2,500 個）。',
    'en-US': 'Obtains a fixed amount of Dream Shards (240~2,500 shards).'
  },
  '夢之碎片獲取S（隨機）': {
    'zh-TW': '隨機獲得夢之碎片（在最小 120 ~ 最大 4,600 區間浮動）。',
    'en-US': 'Obtains random Dream Shards within a range (120~4,600 shards).'
  },
  '夢之碎片獲取S (隨機)': {
    'zh-TW': '隨機獲得夢之碎片（在最小 120 ~ 最大 4,600 區間浮動）。',
    'en-US': 'Obtains random Dream Shards within a range (120~4,600 shards).'
  },
  '揮指': {
    'zh-TW': '從主技能庫中隨機抽選 1 種發動。',
    'en-US': 'Randomly triggers a main skill from the game\'s pool.'
  }
};

function getSkillDescription(skillName) {
  if (!skillName) return '';
  const s = skillName;
  const raw = SPECIAL_SKILL_DETAILS[s] ||
              SPECIAL_SKILL_DETAILS[s.replace(/\(/g, '（').replace(/\)/g, '）')] ||
              SPECIAL_SKILL_DETAILS[s.replace(/（/g, '(').replace(/）/g, ')')] ||
              BASE_SKILL_DETAILS[s] ||
              BASE_SKILL_DETAILS[s.replace(/\(/g, '（').replace(/\)/g, '）')] ||
              BASE_SKILL_DETAILS[s.replace(/（/g, '(').replace(/）/g, ')')];
  if (!raw) return '';
  if (typeof raw === 'object') {
    return (typeof window !== 'undefined' && window.I18N && typeof window.I18N.pick === 'function')
      ? window.I18N.pick(raw)
      : (raw['zh-TW'] || '');
  }
  return (typeof window !== 'undefined' && window.I18N && typeof window.I18N.text === 'function')
    ? window.I18N.text(raw)
    : raw;
}

/* --- 樹果基礎能量對照表與單顆能量成長公式 --- */
const BERRY_BASE_ENERGY_MAP = {
  // 飛行: 椰木果 / Pamtre (24)
  '椰木果': 24, 'Pamtre': 24, 'pamtre': 24,
  // 蟲: 木子果 / 芭亞果 / Lum (24)
  '木子果': 24, '芭亞果': 24, 'Lum': 24, 'lum': 24,
  // 電: 異奇果 / Grepa (25)
  '異奇果': 25, 'Grepa': 25, 'grepa': 25,
  // 幽靈: 檬果 / Bluk (26)
  '檬果': 26, 'Bluk': 26, 'bluk': 26,
  // 妖精: 桃桃果 / Pecha (26)
  '桃桃果': 26, 'Pecha': 26, 'pecha': 26,
  // 超能力: 芒念果 / Mago (26)
  '芒念果': 26, 'Mago': 26, 'mago': 26,
  // 火: 蘋野果 / Leppa (27)
  '蘋野果': 27, 'Leppa': 27, 'leppa': 27,
  // 格鬥: 櫻子果 / Cheri (27)
  '櫻子果': 27, 'Cheri': 27, 'cheri': 27,
  // 一般: 柿仔果 / Persim (28)
  '柿仔果': 28, 'Persim': 28, 'persim': 28,
  // 地面: 勿花果 / Figy (29)
  '勿花果': 29, 'Figy': 29, 'figy': 29,
  // 岩石: 文柚果 / Sitrus (30)
  '文柚果': 30, 'Sitrus': 30, 'sitrus': 30,
  // 草: 榴石果 / 墨莓果 / Durin (30)
  '榴石果': 30, '墨莓果': 30, 'Durin': 30, 'durin': 30,
  // 水: 橙橙果 / Oran (31)
  '橙橙果': 31, 'Oran': 31, 'oran': 31,
  // 惡: 芭拉果 / 威嘻果 / Wiki (31)
  '芭拉果': 31, '威嘻果': 31, 'Wiki': 31, 'wiki': 31,
  // 毒: 零餘果 / Chesto (32)
  '零餘果': 32, 'Chesto': 32, 'chesto': 32,
  // 冰: 生薑果 / 羅子果 / Rawst (32)
  '生薑果': 32, '羅子果': 32, 'Rawst': 32, 'rawst': 32,
  // 鋼: 靛莓果 / 刺角果 / Belue (33)
  '靛莓果': 33, '刺角果': 33, 'Belue': 33, 'belue': 33,
  // 龍: 巧可果 / 亞雪果 / Yache (35)
  '巧可果': 35, '亞雪果': 35, 'Yache': 35, 'yache': 35
};

function getBerryBaseEnergy(nameOrType) {
  if (!nameOrType) return 26;
  const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
             (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  if (gc && typeof gc.getBerryBaseEnergy === 'function') {
    const e = gc.getBerryBaseEnergy(nameOrType);
    if (typeof e === 'number' && Number.isFinite(e)) return e;
  }
  if (BERRY_BASE_ENERGY_MAP[nameOrType]) return BERRY_BASE_ENERGY_MAP[nameOrType];
  const bName = TYPE_TO_BERRY[nameOrType];
  if (bName && BERRY_BASE_ENERGY_MAP[bName]) return BERRY_BASE_ENERGY_MAP[bName];
  return 26;
}

function calculateSingleBerryEnergy(baseEnergy, level) {
  const lv = Math.max(1, parseInt(level, 10) || 1);
  const base = Math.max(20, parseInt(baseEnergy, 10) || 26);
  return Math.round(Math.max(base + (lv - 1), base * Math.pow(1.025, lv - 1)));
}

if (typeof window !== 'undefined') {
  window.getBerryBaseEnergy = getBerryBaseEnergy;
  window.calculateSingleBerryEnergy = calculateSingleBerryEnergy;
}

/* ─── 基礎主技能與複合/專屬技能映射系統 ─────────── */
const BASE_SKILLS = [
  { key: '食材獲取S', label: '食材獲取S', label_en: 'Ingr. Mag. S' },
  { key: '食材精選S', label: '食材精選S', label_en: 'Ingr. Select S' },
  { key: '活力全體療癒S', label: '全體療癒S', label_en: 'Energy All S' },
  { key: '活力療癒S', label: '活力療癒S', label_en: 'Energy Cheer S' },
  { key: '活力填充S', label: '活力填充S', label_en: 'Charge Ene. S' },
  { key: '能量填充M', label: '能量填充M', label_en: 'Charge Str. M' },
  { key: '能量填充S', label: '能量填充S', label_en: 'Charge Str. S' },
  { key: '料理強化S', label: '料理強化S', label_en: 'Cook Power S' },
  { key: '料理成功S', label: '料理成功S', label_en: 'Tasty Chance S' },
  { key: '幫手支援S', label: '幫手支援S', label_en: 'Extra Help S' },
  { key: '幫手加速', label: '幫手加速', label_en: 'Helper Boost' },
  { key: '樹果遽增', label: '樹果遽增', label_en: 'Berry Burst' },
  { key: '夢之碎片獲取S', label: '夢碎獲取S', label_en: 'Dream Shard S' },
  { key: '揮指', label: '揮指', label_en: 'Metronome' },
  { key: '技能複製', label: '技能複製', label_en: 'Skill Copy' }
];

const SPECIAL_SKILL_PREFIXES_ZH = [
  '魔法火焰', '健美', '怪力鉗', '怪力钳', '超幸運', '新月祈禱', '月光', '樹果汁',
  '正電', '負電', '禮物', '治癒波動', '蹭蹭臉頰', '蓄力', '夢魘',
  '精神擊破', '流星群', '畫皮', '波導彈', '十項全能', '模仿', '變身', '幫手照應S'
];

const SPECIAL_SKILL_PREFIXES_EN = [
  'Mystical Fire', 'Bulk Up', 'Hyper Cutter', 'Super Luck', 'Lunar Prayer', 'Moonlight', 'Berry Juice',
  'Plus', 'Minus', 'Present', 'Heal Pulse', 'Nuzzle', 'Stockpile', 'Bad Dreams',
  'Psystrike', 'Draco Meteor', 'Disguise', 'Aura Sphere', 'All-Rounder', 'Mimic', 'Transform', 'Skillful Help S'
];

function stripSpecialSkillParens(skillStr) {
  if (!skillStr) return '';
  const s = String(skillStr).trim().replace('怪力钳', '怪力鉗');
  for (let i = 0; i < SPECIAL_SKILL_PREFIXES_ZH.length; i++) {
    const pre = SPECIAL_SKILL_PREFIXES_ZH[i];
    if (s === pre || s.startsWith(pre + '（') || s.startsWith(pre + ' (') || s.startsWith(pre + '(') || s.startsWith(pre + '[')) {
      return pre === '怪力钳' ? '怪力鉗' : pre;
    }
  }
  for (let i = 0; i < SPECIAL_SKILL_PREFIXES_EN.length; i++) {
    const pre = SPECIAL_SKILL_PREFIXES_EN[i];
    if (s.toLowerCase() === pre.toLowerCase() || s.toLowerCase().startsWith(pre.toLowerCase() + ' (') || s.toLowerCase().startsWith(pre.toLowerCase() + '(') || s.toLowerCase().startsWith(pre.toLowerCase() + ' [')) {
      return pre;
    }
  }
  return s;
}

if (typeof window !== 'undefined') {
  window.stripSpecialSkillParens = stripSpecialSkillParens;
}

const COMPOSITE_SKILL_MAP = {
  // === 真正複合主技能 (True Composite Skills) ===
  // 健美：料理成功S (大成功機率提升) + 食材獲取S (隨機獲得食材) (赫拉克羅斯)
  '健美': ['料理成功S', '食材獲取S'],
  '健美（料理輔助S）': ['料理成功S', '食材獲取S'],
  '健美 (料理輔助S)': ['料理成功S', '食材獲取S'],
  
  // 魔法火焰：料理強化S (擴大鍋容量) + 料理成功S (大成功機率提升) (夢妖魔)
  '魔法火焰': ['料理強化S', '料理成功S'],
  '魔法火焰（料理躍進S）': ['料理強化S', '料理成功S'],
  '魔法火焰 (料理躍進S)': ['料理強化S', '料理成功S'],
  
  // 月光：活力填充S (自身活力) + 大成功時活力療癒S (隊友活力) (月亮伊布)
  '月光': ['活力填充S', '活力療癒S'],
  '月光（活力填充S）': ['活力填充S', '活力療癒S'],
  '月光（活力充填S）': ['活力填充S', '活力療癒S'],
  
  // 樹果汁：活力全體療癒S (全員活力) + 樹果汁道具活力療癒S (單隻活力) (壺壺)
  '樹果汁': ['活力全體療癒S', '活力療癒S'],
  '樹果汁（活力全體療癒S）': ['活力全體療癒S', '活力療癒S'],

  // 幫手照應S：幫手支援S 強化特殊技能（洗翠卡蒂狗／洗翠風速狗，機率賦予主技能額外發動加成）
  '幫手照應S': ['幫手支援S'],
  
  // === 專屬命名與變體主技能 (Named Variant Skills) ===
  // 食材獲取系列
  '正電': ['食材獲取S'],
  '正電（食材獲取S）': ['食材獲取S'],
  '禮物': ['食材獲取S'],
  '禮物（食材獲取S）': ['食材獲取S'],
  
  // 料理強化系列 (負電連動可額外回復 1 隻隊友活力)
  '負電': ['料理強化S', '活力療癒S'],
  '負電（料理強化S）': ['料理強化S', '活力療癒S'],
  
  // 食材精選系列 (超幸運暴擊可獲得大量夢之碎片)
  '超幸運': ['食材精選S', '夢之碎片獲取S'],
  '超幸運（食材精選S）': ['食材精選S', '夢之碎片獲取S'],
  '超幸運 (食材精選S)': ['食材精選S', '夢之碎片獲取S'],
  '怪力鉗': ['食材精選S'],
  '怪力钳': ['食材精選S'],
  '怪力鉗（食材精選S）': ['食材精選S'],
  '怪力鉗 (食材精選S)': ['食材精選S'],
  '怪力钳（食材精選S）': ['食材精選S'],
  '怪力钳 (食材精選S)': ['食材精選S'],
  
  // 活力療癒系列 (新月祈禱含樹果遽增、治癒波動含立即幫忙)
  '新月祈禱': ['活力全體療癒S', '樹果遽增'],
  '新月祈禱（活力全體療癒S）': ['活力全體療癒S', '樹果遽增'],
  '治癒波動': ['活力療癒S', '幫手支援S'],
  '治癒波動（活力療癒S）': ['活力療癒S', '幫手支援S'],
  '蹭蹭臉頰': ['活力療癒S'],
  '蹭蹭臉頰（活力療癒S）': ['活力療癒S'],
  
  // 能量填充系列 (精神擊破為能量增益+樹果領域倍率，非樹果遽增)
  '蓄力': ['能量填充S'],
  '蓄力（能量填充S）': ['能量填充S'],
  '能量填充S（隨機）': ['能量填充S'],
  '夢魘': ['能量填充M'],
  '夢魘（能量填充M）': ['能量填充M'],
  '精神擊破': ['能量填充M'],
  '精神擊破（樹果領域）': ['能量填充M'],
  
  // 樹果遽增系列
  '流星群': ['樹果遽增'],
  '流星群（樹果遽增）': ['樹果遽增'],
  '畫皮': ['樹果遽增'],
  '畫皮（樹果遽增）': ['樹果遽增'],
  '樹果遽增?': ['樹果遽增'],
  
  // 夢之碎片系列 (波導彈同時增加卡比獸能量)
  '波導彈': ['夢之碎片獲取S', '能量填充S'],
  '波導彈（夢之碎片獲取S）': ['夢之碎片獲取S', '能量填充S'],
  '夢之碎片獲取S（隨機）': ['夢之碎片獲取S'],
  
  // 幫手加速系列
  '幫手加速（電）': ['幫手加速'],
  '幫手加速（火）': ['幫手加速'],
  '幫手加速（水）': ['幫手加速'],
  
  // 揮指 / 技能複製系列
  '十項全能': ['揮指'],
  '十項全能（揮指）[可替換]': ['揮指'],
  '模仿': ['技能複製'],
  '模仿（技能複製）': ['技能複製'],
  '變身': ['技能複製'],
  '變身（技能複製）': ['技能複製']
};

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function shortenSkillName(name) {
  if (!name) return '';
  return name
    .replace(/\bIngredient\b/g, 'Ingr.')
    .replace(/\bIngredients\b/g, 'Ingr.')
    .replace(/\bStrength\b/g, 'Str.')
    .replace(/\bEveryone\b/g, 'All')
    .replace(/\bElectric\b/g, 'Elec.')
    .replace(/\[Customizable\]/g, '[Custom]');
}

function formatSkillNameHtml(displayName, compactTable) {
  if (!displayName) return '';
  // 先將特殊主技能的括號去除，再處理基礎技能格式
  let cleaned = stripSpecialSkillParens(displayName)
    .replace(/\s*[\[\(](可替換|Customizable|Custom)[\]\)]/gi, '')
    .replace(/活力全體療癒S/g, '全體療癒S')
    .replace(/活力全体疗愈S/g, '全体疗愈S')
    .replace(/夢之碎片/g, '夢碎')
    .replace(/梦之碎片/g, '梦碎')
    .replace(/\(Energy for Everyone S\)/gi, '(Energy All S)')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .trim();

  if (!/[A-Za-z]{2,}/.test(cleaned)) {
    const out = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.text === 'function')
      ? window.I18N.text(cleaned)
      : cleaned;
    return `<span class="skill-single-line">${escapeHtml(out)}</span>`;
  }

  // 縮短英文主技能名稱（例如 Ingredient -> Ingr., Strength -> Str., Everyone -> All 等）
  const shortName = compactTable ? cleaned : shortenSkillName(cleaned);

  // 1. 列表精簡模式一律單行展示，非精簡模式若有括號或括弧則拆為兩行
  if (!compactTable) {
    const parenMatch = shortName.match(/^(.+?)\s*([(\[].+[)\]])$/);
    if (parenMatch) {
      const mainPart = parenMatch[1].trim();
      const subPart = parenMatch[2].trim();
      return `<span class="skill-line-1">${escapeHtml(mainPart)}</span><span class="skill-line-2">${escapeHtml(subPart)}</span>`;
    }
  }

  // 2. 標準主技能單行完整展示
  return `<span class="skill-single-line">${escapeHtml(shortName)}</span>`;
}

const SUPER_LUCK_INGS = [
  { name: '醒腦咖啡豆', name_en: 'Rousing Coffee', icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' },
  { name: '萌綠大豆', name_en: 'Greengrass Soybeans', icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' },
  { name: '豆製肉', name_en: 'Bean Sausage', icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' },
  { name: '品鮮蘑菇', name_en: 'Tasty Mushroom', icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }
];

const HYPER_CUTTER_INGS = [
  { name: '窩心洋芋', name_en: 'Soft Potato', icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' },
  { name: '純粹油', name_en: 'Pure Oil', icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' },
  { name: '萌綠玉米', name_en: 'Greengrass Corn', icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' },
  { name: '好眠番茄', name_en: 'Snoozy Tomato', icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }
];

function formatCompactTableSkillName(name) {
  if (!name) return '';
  return String(name)
    // 中文隨機型主技能精簡命名（僅用於圖鑑列表）
    .replace(/能量填充S\s*[\(（]\s*(?:隨機(?:\/變動值)?|随机(?:\/变动值)?)\s*[\)）]/g, '隨機能量S')
    .replace(/(?:夢之碎片獲取S|夢碎獲取S|梦之碎片获取S|梦碎获取S)\s*[\(（]\s*(?:隨機(?:\/變動值)?|随机(?:\/变动值)?)\s*[\)）]/g, '隨機夢碎S')
    // 英文主技能精簡命名（全部壓縮至 <= 12 字元單行，僅用於圖鑑列表）
    .replace(/Charge\s+(?:Strength|Str\.)\s+S\s*\(Random\)/gi, 'Rnd Charge S')
    .replace(/Charge\s+(?:Strength|Str\.)\s+S\s*\(Fixed\)/gi, 'Charge S')
    .replace(/Charge\s+(?:Strength|Str\.)\s+S\b/gi, 'Charge S')
    .replace(/Charge\s+(?:Strength|Str\.)\s+M\b/gi, 'Charge M')
    .replace(/Dream\s+Shard\s+Magnet\s+S\s*\(Random\)/gi, 'Rnd Shard S')
    .replace(/Dream\s+Shard\s+Magnet\s+S\s*\(Fixed\)/gi, 'Shard S')
    .replace(/Dream\s+Shard\s+Magnet\s+S\b/gi, 'Shard S')
    .replace(/(?:Ingredient|Ingr\.)\s+Magnet\s+S\b/gi, 'Ing. Mag. S')
    .replace(/(?:Ingredient|Ingr\.)\s+Selection\s+S\b/gi, 'Ing. Sel. S')
    .replace(/Energy\s+for\s+(?:Everyone|All)\s+S\b/gi, 'Energy All S')
    .replace(/Energizing\s+Cheer\s+S\b/gi, 'Cheer S')
    .replace(/Charge\s+Energy\s+S\b/gi, 'Chg Energy S')
    .replace(/\(Extra\s+Helpful\s+S\)/gi, '(Extra Help)')
    .replace(/Extra\s+Helpful\s+S\b/gi, 'Extra Help S')
    .replace(/Cooking\s+Power-Up\s+S\b/gi, 'Cook Up S')
    .replace(/Tasty\s+Chance\s+S\b/gi, 'Tasty S')
    .replace(/Helper\s+Boost\s*\(Electric\)/gi, 'Boost: Elec')
    .replace(/Helper\s+Boost\s*\(Water\)/gi, 'Boost: Water')
    .replace(/Helper\s+Boost\s*\(Fire\)/gi, 'Boost: Fire')
    .replace(/Mystical\s+Fire\b/gi, 'Mystic Fire')
    .replace(/Skillful\s+Help\s+S\b/gi, 'Skill Help S');
}

function renderSkillWithTooltip(skillName, pkm, opts) {
  if (!skillName) return '--';
  const compactTable = !!(opts && opts.compactTable);
  const i18n = (typeof window !== 'undefined' && window.I18N) ? window.I18N : null;
  const rawDisplayName = i18n ? i18n.getMainSkillName(skillName) : skillName;
  const baseDisplayName = stripSpecialSkillParens(rawDisplayName);
  const displayName = compactTable ? formatCompactTableSkillName(baseDisplayName) : baseDisplayName;
  const strippedKey = stripSpecialSkillParens(skillName);
  const rawDetail = SPECIAL_SKILL_DETAILS[skillName] ||
                    SPECIAL_SKILL_DETAILS[strippedKey] ||
                    SPECIAL_SKILL_DETAILS[skillName.replace(/\(/g, '（').replace(/\)/g, '）')] ||
                    SPECIAL_SKILL_DETAILS[skillName.replace(/（/g, '(').replace(/）/g, ')')];
  let detail = '';
  if (rawDetail) {
    if (typeof rawDetail === 'object') {
      detail = (i18n && typeof i18n.pick === 'function') ? i18n.pick(rawDetail) : (rawDetail['zh-TW'] || '');
    } else {
      detail = (i18n && typeof i18n.text === 'function') ? i18n.text(rawDetail) : rawDetail;
    }
  }

  let plainTitle = detail;
  // 針對特定寶可夢的「食材精選S」系列（含超幸運、怪力鉗），精簡直接顯示該寶可夢專屬食材池（單行純圖標，無冗長換行）
  if (skillName && (skillName.includes('食材精選') || skillName.includes('超幸運') || skillName.includes('怪力'))) {
    let targetIngs = [];
    const isSuperLuck = skillName.includes('超幸運');
    const isHyperCutter = skillName.includes('怪力');

    if (isSuperLuck) {
      targetIngs = SUPER_LUCK_INGS;
    } else if (isHyperCutter) {
      targetIngs = HYPER_CUTTER_INGS;
    } else if (pkm && pkm.ingredients && pkm.ingredients.length > 0) {
      const seen = new Set();
      pkm.ingredients.forEach(ig => {
        if (ig.name && !seen.has(ig.name)) {
          seen.add(ig.name);
          targetIngs.push(ig);
        }
      });
    }

    if (targetIngs.length > 0) {
      const separator = i18n?.t?.('dex.ui_list_sep_html') ?? '<span class="skill-tooltip-sep">、</span>';
      const ingIconsHtml = targetIngs.map(ig => {
        const ingName = i18n ? (i18n.getIngredientName(ig.name) || ig.name) : ig.name;
        const rawIcon = ig.icon || (i18n && i18n.getIngredientIcon(ig.name)) || '';
        const icon = (rawIcon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawIcon)
          : rawIcon;
        return icon ? `<img src="${icon}" class="skill-tooltip-inline-ing" width="24" height="24" loading="lazy" decoding="async" alt="${ingName}" title="${ingName}">` : '';
      }).filter(Boolean).join(separator);

      const plainSep = i18n?.t?.('dex.ui_list_sep') ?? '、';
      const ingNamesPlain = targetIngs.map(ig => i18n ? (i18n.getIngredientName(ig.name) || ig.name) : ig.name).join(plainSep);

      const prefix = i18n?.t?.('dex.ui_draws_prefix') ?? 'dex.ui_draws_prefix';
      if (isSuperLuck) {
        const critText = i18n?.t?.('dex.ui_super_luck_crit') ?? 'dex.ui_super_luck_crit';
        detail = `<span class="skill-tooltip-inline-wrap">${prefix}<span class="skill-tooltip-icons-group">${ingIconsHtml}</span></span><div style="font-size:11.5px;color:var(--accent-color,#f59e0b);margin-top:3px;line-height:1.35;font-weight:500;">${critText}</div>`;
        plainTitle = i18n?.t?.('dex.ui_draws_with_crit', { ings: ingNamesPlain, crit: critText }) ?? 'dex.ui_draws_with_crit';
      } else if (isHyperCutter) {
        const critText = i18n?.t?.('dex.ui_hyper_cutter_crit') ?? 'dex.ui_hyper_cutter_crit';
        detail = `<span class="skill-tooltip-inline-wrap">${prefix}<span class="skill-tooltip-icons-group">${ingIconsHtml}</span></span><div style="font-size:11.5px;color:var(--accent-color,#f59e0b);margin-top:3px;line-height:1.35;font-weight:500;">${critText}</div>`;
        plainTitle = i18n?.t?.('dex.ui_draws_with_crit', { ings: ingNamesPlain, crit: critText }) ?? 'dex.ui_draws_with_crit';
      } else {
        detail = `<span class="skill-tooltip-inline-wrap">${prefix}<span class="skill-tooltip-icons-group">${ingIconsHtml}</span></span>`;
        plainTitle = i18n?.t?.('dex.ui_draws_plain', { ings: ingNamesPlain }) ?? 'dex.ui_draws_plain';
      }
    }
  }

  const contentHtml = formatSkillNameHtml(displayName, compactTable);
  const cleanSkillKey = stripSpecialSkillParens(skillName || '')
    .replace(/\s*[\[\(](可替換|Customizable|Custom)[\]\)]/gi, '')
    .replace(/活力全體療癒S/g, '全體療癒S')
    .replace(/活力全体疗愈S/g, '全体疗愈S')
    .replace(/夢之碎片/g, '夢碎')
    .replace(/梦之碎片/g, '梦碎')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .trim();

  // 僅針對特殊/變體/複合主技能展示標籤與詳細說明，純基礎主技能（如能量填充S）保持純文字不展示說明
  if (detail) {
    return `<span class="special-skill-badge" role="button" tabindex="0" data-skill="${escapeHtml(cleanSkillKey)}" data-skill-detail="${escapeHtml(detail)}" title="${escapeHtml(plainTitle || detail)}"><span class="skill-name-text">${contentHtml}</span></span>`;
  }
  if (/[A-Za-z]{2,}/.test(displayName)) {
    return `<span class="main-skill-text">${contentHtml}</span>`;
  }
  let cleaned = stripSpecialSkillParens(displayName)
    .replace(/\s*[\[\(](可替換|Customizable|Custom)[\]\)]/gi, '')
    .replace(/活力全體療癒S/g, '全體療癒S')
    .replace(/活力全体疗愈S/g, '全体疗愈S')
    .replace(/夢之碎片/g, '夢碎')
    .replace(/梦之碎片/g, '梦碎')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .trim();
  const out = (i18n && typeof i18n.text === 'function') ? i18n.text(cleaned) : cleaned;
  return escapeHtml(out);
}

function matchesSkill(pokemonSkill, targetBaseSkill) {
  if (!pokemonSkill || !targetBaseSkill) return false;
  if (pokemonSkill === targetBaseSkill) return true;
  const cleanP = stripSpecialSkillParens(pokemonSkill);
  const cleanT = stripSpecialSkillParens(targetBaseSkill);
  if (cleanP === cleanT) return true;
  const mapped = COMPOSITE_SKILL_MAP[pokemonSkill] || COMPOSITE_SKILL_MAP[cleanP];
  if (mapped && (mapped.includes(targetBaseSkill) || mapped.includes(cleanT))) return true;
  return false;
}

/* ─── 智慧寬鬆搜尋引擎 (Phonetic Pinyin / Subsequence / Typo-tolerant Fuzzy Search) ─── */
const PINYIN_TABLE = [
  ['a', '啊阿'], ['ai', '艾愛矮哀埃礙癌呆'], ['an', '安暗按案岸'], ['ang', '昂'],
  ['ao', '奧熬襖傲敖'], ['ba', '巴拔把吧霸八罷扒靶疤爸叭'], ['bai', '白百擺敗拜柏'], ['ban', '班般搬板版半伴辦'],
  ['bang', '幫榜膀棒邦'], ['bao', '包寶保報爆暴抱飽胞薄豹寶寶'], ['bei', '北被備背貝悲杯倍碑輩'], ['ben', '本奔苯笨'],
  ['beng', '崩蹦繃'], ['bi', '比必皮閉壁幣避碧筆鼻彼畢匕'], ['bian', '邊變編扁遍便辯變'], ['biao', '標表飆鏢'],
  ['bie', '別鱉憋'], ['bin', '賓濱彬冰'], ['bing', '冰兵並病柄餅'], ['bo', '波播撥伯薄泊勃駁脖渤'],
  ['bu', '布不步部補捕怖埠哺簿'], ['cai', '才采彩菜裁財材'], ['cao', '草操槽曹'], ['chan', '產單纏禪顫懺'],
  ['chang', '長常場唱廠昌暢倡嘗'], ['chao', '超潮朝炒巢抄'], ['chen', '陳晨沉趁辰臣'], ['cheng', '城成承程盛稱撐誠呈懲'],
  ['chong', '蟲重沖充崇寵'], ['chou', '愁抽臭仇醜籌綢'], ['chu', '初出除處觸楚儲畜廚'], ['chuan', '穿船川傳串喘'],
  ['chui', '吹垂槌'], ['chun', '春純春唇蠢'], ['ci', '刺次磁詞慈此辭賜雌瓷'], ['cong', '蔥從聰叢匆'],
  ['cui', '翠催脆摧'], ['cun', '村存寸'], ['cuo', '錯措撮'], ['da', '大達搭答打塔'],
  ['dai', '呆帶待袋代貸戴怠逮'], ['dan', '蛋單但擔淡丹彈膽誕'], ['dang', '當擋黨盪蕩檔'], ['dao', '刀導島倒道盜稻到'],
  ['de', '德得的地'], ['deng', '燈等登鄧鄧'], ['di', '低地第底弟帝敵笛遞滴蒂提'], ['dian', '電點店顛典甸墊殿典顛'],
  ['diao', '雕吊釣掉調雕'], ['die', '蝶跌疊碟爹諜'], ['ding', '丁定頂訂盯釘鼎'], ['dong', '咚東冬動洞棟凍懂動'],
  ['dou', '豆都斗逗兜陡'], ['du', '嘟讀度獨毒都杜肚渡督堵睹'], ['duan', '段短斷鍛緞'], ['dui', '隊對堆'],
  ['dun', '盾頓噸頓敦鈍蹲'], ['duo', '朵舵多墮躲惰奪剁哆墮'], ['e', '顎惡額鵝俄餓鵝俄厄鱷'], ['en', '恩'],
  ['er', '爾耳兒二而貳餌'], ['fa', '發法伐罰乏'], ['fan', '反犯范凡繁泛翻煩販'], ['fang', '方房防放訪芳仿仿'],
  ['fei', '飛非肥費廢菲匪沸'], ['fen', '分份紛粉奮憤糞忿酚'], ['feng', '風峰封豐瘋鋒奉逢鳳蜂'], ['fu', '福負服副復富父婦符扶伏浮幅輔覆腐蝠'],
  ['ga', '嘎咖尬噶'], ['gai', '該改概蓋鈣'], ['gan', '乾甘敢趕感竿肝幹'], ['gang', '鋼綱岡崗剛港扛缸釭'],
  ['gao', '高告搞稿膏羔'], ['ge', '哥格各歌割閣隔個革葛戈'], ['geng', '耿梗更耕庚'], ['gong', '公工共功攻宮供恭拱貢弓'],
  ['gou', '勾狗購溝夠構鉤構'], ['gu', '古骨谷孤鼓故固古顧姑咕辜'], ['gua', '瓜掛刮寡'], ['guai', '怪拐乖'],
  ['guan', '關管觀官館冠罐貫慣'], ['guang', '光廣逛'], ['gui', '鬼龜規貴歸軌桂跪硅櫃瑰'], ['guo', '果過國郭鍋裹果'],
  ['ha', '哈蛤'], ['hai', '海害孩還骸'], ['han', '含漢韓汗喊寒涵旱撼'], ['hao', '浩耗好好號豪毫壕濠'],
  ['he', '河合何和盒赫褐鶴核荷喝賀涸'], ['hei', '黑嘿'], ['hong', '紅轟烘弘虹宏鴻洪'], ['hou', '猴侯喉厚後吼猴'],
  ['hu', '壺湖呼護互弧胡虎忽蝴乎核琥'], ['hua', '花華滑化話畫劃'], ['huan', '歡環緩換幻患還煥荒喚'], ['huang', '黃皇晃慌荒謊煌簧皇'],
  ['hui', '灰揮回會毀繪慧恢輝惠悔晦徽'], ['hun', '魂混昏婚葷'], ['huo', '火夥伙獲惑活或貨霍獲火焰'], ['ji', '基吉擊機雞積極集計記季技既際濟寂祭幾己寄繼紀擠脊棘姬緝嫉畸稽飢肌'],
  ['jia', '加假甲家夾佳駕架稼價嘉枷夾'], ['jian', '箭劍健件見間建鑑漸剪檢減堅尖兼監煎揀艱'], ['jiang', '匠江將姜獎講降醬僵殭薑僵'], ['jiao', '交角焦郊腳覺校叫教膠矯澆狡繳'],
  ['jie', '傑結截節接街階介借解姐捷潔竭藉'], ['jin', '金今進近僅斤緊勁錦巾禁晉筋浸'], ['jing', '精經晶驚井景警鏡競境京敬淨靜睛莖荊鯨'], ['jiu', '九酒久救舊就究糾救韭糾'],
  ['ju', '巨劇具聚局居橘懼拒矩沮據桔駒拘舉鋸菊'], ['juan', '卷圈捐倦絹眷'], ['jue', '決絕覺掘爵嚼訣'], ['jun', '君軍均菌俊郡駿鈞'],
  ['ka', '卡咖咯佧喀卡'], ['kai', '凱開慨楷鎧'], ['kan', '看砍刊勘坎檻'], ['kang', '康抗慷炕糠'],
  ['ke', '可克客刻科課顆渴殼柯瞌苛顆克'], ['kong', '恐空孔控'], ['kou', '口扣寇叩'], ['ku', '苦哭庫酷窟骷'],
  ['kua', '跨夸垮誇'], ['kuai', '快筷塊會膾'], ['kuan', '寬款'], ['kuang', '況狂曠框礦筐'],
  ['kui', '虧愧奎葵魁饋匱'], ['kun', '困昆捆坤'], ['kuo', '闊擴括廓'], ['la', '拉辣蠟喇落拉啦落臘'],
  ['lai', '萊來賴萊賴賚'], ['lan', '藍蘭覽懶爛欄籃攬藍覽纜'], ['lang', '狼浪郎朗廊莨'], ['lao', '老勞落牢撈酪姥'],
  ['le', '勒樂了肋'], ['lei', '雷磊累蕾擂類淚羸'], ['li', '利力立例麗李離理歷莉裡厘黎粒璃哩笠靂栗勵歷'], ['lian', '連聯練臉鍊憐鏈蓮聯鐮廉'],
  ['liang', '亮量輛良涼樑梁兩糧'], ['liao', '療料瞭僚廖撩寥燎'], ['lie', '烈列裂劣獵咧'], ['lin', '林臨鱗林麟淋吝嶙磷'],
  ['ling', '令另領零鈴靈凌玲齡陵菱令'], ['liu', '六流留柳溜瘤硫餾榴'], ['long', '龍隆籠聾弄隴瓏瀧籠'], ['lou', '樓漏陋摟簍'],
  ['lu', '路陸錄鹿露魯盧爐魯碌路蘆賂鲁'], ['lun', '輪論倫崙輪輪倫'], ['luo', '羅洛落絡螺裸邏落'], ['lv', '綠律旅率屢鋁履濾綠'],
  ['ma', '嗎媽馬麻碼瑪罵麻瑪'], ['mai', '買賣邁麥脈埋'], ['man', '滿慢曼漫瞞蠻蔓饅'], ['mang', '芒忙盲莽茫'],
  ['mao', '貓毛矛帽茂冒貌錨毛'], ['me', '麼'], ['mei', '沒每妹美枚妹梅媒眉魅昧'], ['men', '門們悶捫'],
  ['meng', '夢蒙猛萌盟懵濛朦虻'], ['mi', '迷咪米密蜜祕祕咪秘謎'], ['mian', '面免綿棉緬免眠免面'], ['miao', '妙秒苗描喵瞄渺眇苗'],
  ['min', '敏民敏皿憫憫'], ['ming', '明名命鳴冥銘'], ['mo', '魔磨摸模膜末莫墨默漠陌抹歿沫模'], ['mou', '謀某牟眸'],
  ['mu', '木目母墓幕幕睦穆募牧'], ['na', '拿那納娜哪鈉鈉'], ['nai', '奈耐奶奶乃奈奈'], ['nan', '南難男喃'],
  ['nao', '腦鬧惱鬧'], ['ne', '呢哪'], ['nei', '內餒'], ['nen', '嫩'],
  ['neng', '能'], ['ni', '泥你擬逆匿尼泥倪旎膩'], ['nian', '年念黏碾念'], ['niao', '鳥尿蔦'],
  ['nie', '聶捏涅鎳'], ['ning', '寧凝檸擰嚀'], ['niu', '牛扭紐鈕狃'], ['nong', '農濃弄農儂'],
  ['nu', '怒奴努弩'], ['nv', '女奴'], ['nuan', '暖'], ['nuo', '挪諾懦糯'],
  ['ou', '歐偶嘔歐鷗藕'], ['pa', '怕爬趴啪耙'], ['pai', '拍排牌派拍'], ['pan', '盤判盼叛潘畔'],
  ['pang', '胖旁膀磅仿'], ['pao', '炮跑泡袍砲'], ['pei', '配陪培培佩沛賠呸'], ['pen', '噴盆盼判噴'],
  ['peng', '朋碰澎彭蓬膨棚棚'], ['pi', '皮批披疲匹屁痞霹匹皮'], ['pian', '片篇便偏片'], ['piao', '票漂飄嫖瓢飄'],
  ['pin', '品貧拼頻貧'], ['ping', '平瓶評屏萍憑萍'], ['po', '破婆魄頗迫坡珀破'], ['pou', '剖'],
  ['pu', '普撲鋪僕蒲埔瀑葡鋪譜'], ['qi', '七奇旗起其期氣器妻齊汽漆欺戚騎乞歧泣琪'], ['qian', '前千牽遷千鉛潛錢乾淺欠簽'], ['qiang', '強槍牆腔強搶薔鏘彊'],
  ['qiao', '巧橋悄敲巧雀殼俏殼鍬僑鞘巧'], ['qie', '切茄且妾怯'], ['qin', '琴親勤禽侵琴寢欽芹琴'], ['qing', '青晴清情輕傾頃慶請蜻清'],
  ['qiu', '丘秋求球仇囚鰍酋蚯鍬'], ['qu', '去區取曲趣屈趨驅蛆軀'], ['quan', '全拳泉權券勸犬圈拳'], ['que', '確卻雀缺瘸雀鵲'],
  ['qun', '群裙群'], ['ran', '然燃染然'], ['rang', '讓嚷壤讓'], ['rao', '繞擾饒'],
  ['re', '熱惹'], ['ren', '人人認任忍刃仁韌任'], ['ri', '日'], ['rong', '蓉絨榮容融溶茸蠑榕戎'],
  ['rou', '肉柔揉揉'], ['ru', '如入汝乳儒辱褥'], ['ruan', '軟阮'], ['rui', '瑞銳蕊芮'],
  ['run', '潤閏潤'], ['ruo', '弱若若'], ['sa', '撒薩灑'], ['sai', '賽塞腮塞'],
  ['san', '三散散傘參'], ['sang', '桑喪嗓'], ['se', '色色澀瑟嗇'], ['sen', '森森'],
  ['seng', '僧'], ['sha', '沙殺砂紗傻廈煞鯊沙'], ['shan', '山珊扇善單閃衫珊膳煽訕'], ['shang', '上商傷賞尚裳晌'],
  ['shao', '少燒稍哨勺紹燒'], ['she', '蛇射設捨舌奢社涉攝捨'], ['shen', '身深神什甚申伸審滲慎腎神'], ['sheng', '聲生升勝繩聖盛牲笙省聖'],
  ['shi', '食石時十實識始使市是事示視式室試世勢士獅師詩失施濕拾蝕矢誓屎飾史逝釋'], ['shou', '手首守受授壽瘦獸獸'], ['shu', '鼠屬署書樹數術輸叔殊熟暑舒束述蜀梳贖梳'], ['shua', '刷耍'],
  ['shuai', '摔率帥衰'], ['shuan', '栓拴栓'], ['shuang', '雙霜爽雙'], ['shui', '水睡稅水'],
  ['shun', '順瞬吮'], ['shuo', '說爍朔碩'], ['si', '斯思絲司私死四寺似肆撕飼斯'], ['song', '松送宋誦聳鬆頌'],
  ['sou', '搜艘嗽颼'], ['su', '速素宿塑俗肅蘇訴溯縮訴速'], ['suan', '算酸蒜'], ['sui', '隨歲碎遂隧隨穗'],
  ['sun', '孫損筍筍'], ['suo', '所鎖索梭縮瑣娑梭'], ['ta', '他她它踏塔塌獺塔獺'], ['tai', '太泰胎台苔態抬臺泰'],
  ['tan', '談探坦炭攤灘潭壇貪檀痰'], ['tang', '堂唐糖湯躺燙趟堂塘搪'], ['tao', '桃逃淘陶套討濤討桃'], ['te', '特忒'],
  ['teng', '騰疼藤謄'], ['ti', '體題踢提替涕剃惕梯啼蹄蒂'], ['tian', '天田甜添填田舔恬天'], ['tiao', '條跳挑調挑'],
  ['tie', '鐵貼帖鐵'], ['ting', '聽庭停廳挺廷蜓婷霆'], ['tong', '同童通痛銅桐桶統彤筒瞳同'], ['tou', '頭投偷透頭'],
  ['tu', '土圖兔途吐突徒塗凸土'], ['tuan', '團團揣'], ['tui', '推退腿褪'], ['tun', '吞屯臀囤吞'],
  ['tuo', '托脫妥駝鴕唾托拖托陀陀'], ['wa', '蛙娃哇挖瓦窪媧襪蛙'], ['wai', '外歪'], ['wan', '萬玩完晚碗彎宛挽腕頑蔓萬'],
  ['wang', '王望往網亡妄忘旺網王'], ['wei', '尾為位微危味未微委衛唯偉圍違唯維畏胃緯偽威'], ['wen', '文問聞紋溫穩吻蚊紊玟紋'], ['weng', '翁甕嗡'],
  ['wo', '我窩握臥窩握渦'], ['wu', '無五物舞物屋武午舞誤悟伍污霧烏巫侮鳥務'], ['xi', '西希西夕析吸息洗細喜稀戲繫息惜隙吸蟋膝席稀習蜥'], ['xia', '夏下峽蝦瞎嚇俠匣轄'],
  ['xian', '仙先線現限鮮險顯縣掀閑閒咸弦銜餡纖腺憲仙'], ['xiang', '相象向像想鄉香響享降箱祥翔巷鑲項'], ['xiao', '小消笑效校銷囂嘯霄宵蕭硝曉梟小'], ['xie', '些寫謝鞋協邪血寫洩屑斜歇諧謝蟹'],
  ['xin', '新心辛信新薪芯馨欣信'], ['xing', '行性形星幸型醒興杏腥杏幸'], ['xiong', '胸雄熊兇兄兇熊雄'], ['xiu', '休秀修袖羞臭宿鏽'],
  ['xu', '許需須序虛續緒蓄敘徐婿徐'], ['xuan', '玄選旋宣懸炫旋眩絃選'], ['xue', '雪穴學靴血削學雪'], ['xun', '尋訓訊迅循旬熏詢尋'],
  ['ya', '牙押崖涯雅牙啞壓芽鴨訝蚜亞雅鴉'], ['yan', '炎焰眼岩言顏研演驗厭演宴嚴煙艷鹽延沿雁燕鹽眼岩'], ['yang', '樣羊楊洋揚漾仰養氧陽央秧樣'], ['yao', '要腰搖藥咬遙耀妖窯謠搖曜鑰'],
  ['ye', '葉頁夜野也業爺液冶咽夜葉'], ['yi', '伊依一衣醫異易意義益譯億役抑翼議疑怡姨乙亦屹移儀宜遺倚矣抑藝裔蟻蜴'], ['yin', '音陰引印隱銀因飲引音殷吟寅蔭'], ['ying', '影應英映硬嬰鷹迎盈熒螢櫻贏營穎鷹嬰'],
  ['yo', '喲'], ['yong', '勇泳永用湧詠蛹擁庸臃湧勇'], ['you', '幼友有由右遊又油優誘幽悠郵尤游'], ['yu', '魚雨語玉育遇魚羽於預域余宇郁域娛遇羽鬱魚禦語怨'],
  ['yuan', '螈原圓源園員遠院願元援淵袁冤緣員猿螈'], ['yue', '月岳越躍悅約樂閱鑰躍月'], ['yun', '運雲勻允暈韻孕運勻員'], ['za', '雜砸咋'],
  ['zai', '在再載災仔栽哉'], ['zan', '讚暫贊簪'], ['zang', '髒藏葬'], ['zao', '早造藻燥噪糟棗造'],
  ['ze', '則責擇澤嘖'], ['zei', '賊'], ['zen', '怎'], ['zeng', '增贈憎'],
  ['zha', '炸扎查榨閘詐眨'], ['zhai', '宅摘窄債寨齋'], ['zhan', '顫站戰佔斬展沾粘詹盞戰氈顫'], ['zhang', '張章丈掌長障帳脹彰'],
  ['zhao', '沼照找爪兆趙召沼招罩肇'], ['zhe', '這著遮折者蜇哲蔗者著'], ['zhen', '真陣針震鎮診枕針甄震'], ['zheng', '正爭整政證征蒸掙睜正'],
  ['zhi', '智隻指枝支知製直值質執治志制至址紙植殖脂蜘織稚炙'], ['zhong', '種中鐘重終眾忠腫衷踵種'], ['zhou', '周洲舟咒晝宙粥皺軸咒'], ['zhu', '竹主著住助注珠株諸祝豬煮逐燭築著竺'],
  ['zhua', '抓爪'], ['zhuai', '拽'], ['zhuan', '專轉傳磚撰賺轉'], ['zhuang', '壯裝撞莊狀妝幢壯'],
  ['zhui', '追錐墜綴贅'], ['zhun', '準准'], ['zhuo', '著捉桌卓濁酌琢灼啄著'], ['zi', '子紫字自姿咨資仔滋諮姊子'],
  ['zong', '總棕宗縱縱鬃縱'], ['zou', '走奏揍走'], ['zu', '組族足阻租卒祖足詛'], ['zuan', '鑽纂'],
  ['zui', '嘴最罪醉嘴'], ['zun', '尊遵'], ['zuo', '做作坐座左昨佐琢']
];

const CHAR_TO_PINYIN = {};
for (let i = 0; i < PINYIN_TABLE.length; i++) {
  const py = PINYIN_TABLE[i][0];
  const chars = PINYIN_TABLE[i][1];
  for (let j = 0; j < chars.length; j++) {
    CHAR_TO_PINYIN[chars[j]] = py;
  }
}


function toPinyin(str) {
  if (!str) return '';
  let res = '';
  for (let i = 0; i < str.length; i++) {
    res += CHAR_TO_PINYIN[str[i]] || str[i];
  }
  return res;
}

function levenshteinDistance(s1, s2) {
  if (s1 === s2) return 0;
  if (!s1) return s2 ? s2.length : 0;
  if (!s2) return s1.length;
  if (s1.length > s2.length) {
    const tmp = s1; s1 = s2; s2 = tmp;
  }
  const m = s1.length, n = s2.length;
  const row = new Int32Array(m + 1);
  for (let i = 0; i <= m; i++) row[i] = i;
  for (let j = 1; j <= n; j++) {
    let prev = row[0];
    row[0] = j;
    const c2 = s2.charCodeAt(j - 1);
    for (let i = 1; i <= m; i++) {
      const temp = row[i];
      const cost = s1.charCodeAt(i - 1) === c2 ? 0 : 1;
      const del = row[i] + 1;
      const ins = row[i - 1] + 1;
      const sub = prev + cost;
      row[i] = del < ins ? (del < sub ? del : sub) : (ins < sub ? ins : sub);
      prev = temp;
    }
  }
  return row[m];
}

function isSubsequence(sub, str) {
  if (!sub || !str) return false;
  let i = 0, j = 0;
  while (i < sub.length && j < str.length) {
    if (sub[i] === str[j]) i++;
    j++;
  }
  return i === sub.length;
}

let _lastPokemonSearchRaw = null;
let _lastPokemonSearchParsed = null;

function matchesPokemonSearch(p, query) {
  if (!query) return true;
  let qInfo = _lastPokemonSearchParsed;
  if (query !== _lastPokemonSearchRaw || !qInfo) {
    const q = String(query).trim().toLowerCase();
    if (!q) return true;
    const qClean = q.replace(/[\s\-_（）\(\)\.\'’]/g, '');
    const isNumeric = /^#?\d+$/.test(qClean);
    qInfo = {
      q,
      qClean,
      isNumeric,
      qNum: isNumeric ? qClean.replace(/^#/, '').replace(/^0+/, '') : '',
      qPinyin: isNumeric ? '' : toPinyin(qClean),
      isAsciiAlpha: isNumeric ? false : /^[a-z\s\-_'\.]+$/i.test(q)
    };
    _lastPokemonSearchRaw = query;
    _lastPokemonSearchParsed = qInfo;
  }

  const { q, qClean, isNumeric, qNum, qPinyin, isAsciiAlpha } = qInfo;
  if (!q) return true;

  // 1. 純數字編號邏輯 (完全精確比對編號，嚴禁寬鬆模糊匹配)
  if (isNumeric) {
    const idStr = String(p.id || '');
    const fNo = String(p.formatted_no || '');
    const fNoNum = fNo.replace(/^0+/, '');
    return (
      qClean === idStr ||
      qClean === `#${fNo}` ||
      qClean === fNo ||
      (qNum !== '' && (idStr === qNum || fNoNum === qNum))
    );
  }

  // 2. 文字精確比對 (快取寶可夢名稱正規化、簡繁互通與拼音，依語系快取避免每次搜尋重算 toSimplified / getPokemonName)
  const rawCN = String((p.name && p.name.cn) || p.name_cn || '');
  const rawEN = String((p.name && p.name.en) || p.name_en || '');
  const rawJP = String((p.name && p.name.jp) || p.name_jp || '');
  const curLang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function')
    ? window.I18N.getLanguage()
    : ((typeof window !== 'undefined' && window.I18N && window.I18N.currentLang) || 'zh-TW');
  let meta = p._searchMeta;
  if (!meta || meta.lang !== curLang || meta.rawCN !== rawCN || meta.rawEN !== rawEN || meta.rawJP !== rawJP) {
    const toSimp = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.toSimplified === 'function')
      ? window.I18N.toSimplified
      : null;
    const rawSimp = (meta && meta.rawCN === rawCN && meta.rawSimp !== undefined)
      ? meta.rawSimp
      : (toSimp ? toSimp(rawCN) : rawCN);
    const rawI18n = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function')
      ? String(window.I18N.getPokemonName(p) || '')
      : '';
    const nameCN = rawCN.toLowerCase();
    const nameSimp = rawSimp.toLowerCase();
    const nameEN = rawEN.toLowerCase();
    const nameJP = rawJP.toLowerCase();
    const nameI18n = rawI18n.toLowerCase();
    const nameCNClean = nameCN.replace(/[\s\-_（）\(\)\.\'’]/g, '');
    const nameSimpClean = nameSimp.replace(/[\s\-_（）\(\)\.\'’]/g, '');
    const nameENClean = nameEN.replace(/[\s\-_（）\(\)\.\'’]/g, '');
    const nameJPClean = nameJP.replace(/[\s\-_（）\(\)\.\'’]/g, '');
    const nameI18nClean = nameI18n.replace(/[\s\-_（）\(\)\.\'’]/g, '');
    const pinyin = p._pinyin || toPinyin(nameCNClean);
    p._pinyin = pinyin;
    meta = {
      lang: curLang,
      rawCN, rawEN, rawJP, rawSimp, rawI18n,
      nameCN, nameSimp, nameEN, nameJP, nameI18n,
      nameCNClean, nameSimpClean, nameENClean, nameJPClean, nameI18nClean,
      pinyin,
      enWords: nameEN ? nameEN.split(/[\s\-_（）\(\)\.\'’]+/).filter(Boolean) : []
    };
    p._searchMeta = meta;
  }

  const { nameCN, nameSimp, nameEN, nameJP, nameI18n, nameCNClean, nameSimpClean, nameENClean, nameJPClean, nameI18nClean, pinyin, enWords } = meta;

  if (
    nameCN.includes(q) || nameSimp.includes(q) || nameEN.includes(q) || nameJP.includes(q) || nameI18n.includes(q) ||
    nameCNClean.includes(qClean) || nameSimpClean.includes(qClean) || nameENClean.includes(qClean) || nameJPClean.includes(qClean) || nameI18nClean.includes(qClean)
  ) {
    return true;
  }

  // 3. 中文拼音 / 同音字寬鬆比對 (解決「一步」、「依布」、「皮卡秋」免選字輸入)
  if (qPinyin && pinyin && pinyin.includes(qPinyin)) {
    return true;
  }

  // 4. 中文子序列匹配 (例如「妙花」匹配「妙蛙花」、「南瓜人」匹配「南瓜怪人」)
  if (qClean.length >= 2 && (isSubsequence(qClean, nameCNClean) || isSubsequence(qClean, nameSimpClean))) {
    return true;
  }

  // 5. 中文字元編輯距離 (單字打錯，長度 >= 3 容許 1 個錯字)
  if (qClean.length >= 3) {
    const zhTargets = nameSimpClean && nameSimpClean !== nameCNClean ? [nameCNClean, nameSimpClean] : [nameCNClean];
    for (let z = 0; z < zhTargets.length; z++) {
      const targetClean = zhTargets[z];
      if (Math.abs(qClean.length - targetClean.length) <= 1) {
        if (levenshteinDistance(qClean, targetClean) <= 1) return true;
      }
      if (targetClean.length > qClean.length) {
        for (let i = 0; i <= targetClean.length - qClean.length; i++) {
          const sub = targetClean.slice(i, i + qClean.length);
          if (levenshteinDistance(qClean, sub) <= 1) return true;
        }
      }
    }
  }

  // 6. 英文拼字錯誤 / 模糊比對 (例如 eeve, pikachuu, blastose, charzard)
  if (isAsciiAlpha) {
    if (qClean.length >= 4 && isSubsequence(qClean, nameENClean)) {
      return true;
    }
    if (qClean.length >= 4) {
      const maxDist = qClean.length >= 7 ? 2 : 1;
      if (Math.abs(qClean.length - nameENClean.length) <= maxDist) {
        if (levenshteinDistance(qClean, nameENClean) <= maxDist) return true;
      }
      for (let w = 0; w < enWords.length; w++) {
        const word = enWords[w];
        if (Math.abs(qClean.length - word.length) <= maxDist) {
          if (levenshteinDistance(qClean, word) <= maxDist) return true;
        }
      }
    }
  }

  return false;
}

let currentGlobalTooltipAnchor = null;
let lastGlobalTooltipShownTime = 0;
let isTooltipPinned = false;
let isTouchInteraction = false;
let hasAnyFloatingTooltipOpen = false;

function getHelpButtonData(btn) {
  if (!btn || !btn.classList) return null;
  if (btn.classList.contains('pot-expansion-help-btn')) {
    return {
      title: window.I18N?.t?.('recipe.slider_pot_expansion_help_title') ?? 'recipe.slider_pot_expansion_help_title',
      body: window.I18N?.t?.('recipe.slider_pot_expansion_help_body') ?? 'recipe.slider_pot_expansion_help_body'
    };
  }
  if (btn.classList.contains('ladder-formula-help-btn')) {
    return {
      title: window.I18N?.t?.('dex.ui_ladder_formula_help_title') ?? 'dex.ui_ladder_formula_help_title',
      body: window.I18N?.t?.('dex.ui_ladder_formula_help_body') ?? 'dex.ui_ladder_formula_help_body'
    };
  }
  if (btn.classList.contains('pokedex-formula-help-btn')) {
    return {
      title: window.I18N?.t?.('dex.ui_energy_help_title') ?? 'dex.ui_energy_help_title',
      body: window.I18N?.t?.('dex.ui_energy_help_body') ?? 'dex.ui_energy_help_body'
    };
  }
  if (btn.classList.contains('ladder-help-icon-btn')) {
    return {
      title: window.I18N?.t?.('dex.ui_ladder_trigger_help_title') ?? 'dex.ui_ladder_trigger_help_title',
      body: window.I18N?.t?.('dex.ui_ladder_trigger_help_body') ?? 'dex.ui_ladder_trigger_help_body'
    };
  }
  return null;
}

function showGlobalTooltip(anchorEl, title, body, tag) {
  if (typeof document === 'undefined' || !anchorEl || (!title && !body)) return;
  let tooltipEl = document.getElementById('global-skill-tooltip');
  if (!tooltipEl && document.body) {
    tooltipEl = document.createElement('div');
    tooltipEl.id = 'global-skill-tooltip';
    tooltipEl.className = 'global-skill-tooltip';
    document.body.appendChild(tooltipEl);
  }
  if (!tooltipEl) return;

  if (currentGlobalTooltipAnchor && currentGlobalTooltipAnchor !== anchorEl) {
    if (currentGlobalTooltipAnchor.classList) {
      currentGlobalTooltipAnchor.classList.remove('active');
    }
    if (typeof currentGlobalTooltipAnchor.setAttribute === 'function') {
      currentGlobalTooltipAnchor.setAttribute('aria-expanded', 'false');
    }
    if (typeof currentGlobalTooltipAnchor.blur === 'function') {
      currentGlobalTooltipAnchor.blur();
    }
    if (currentGlobalTooltipAnchor.dataset && currentGlobalTooltipAnchor.dataset.nativeTitle) {
      currentGlobalTooltipAnchor.setAttribute('title', currentGlobalTooltipAnchor.dataset.nativeTitle);
      delete currentGlobalTooltipAnchor.dataset.nativeTitle;
    }
  }

  currentGlobalTooltipAnchor = anchorEl;
  lastGlobalTooltipShownTime = Date.now();

  if (anchorEl.classList) {
    anchorEl.classList.add('active');
  }
  if (typeof anchorEl.setAttribute === 'function') {
    anchorEl.setAttribute('aria-expanded', 'true');
  }

  if (anchorEl.getAttribute && anchorEl.getAttribute('title')) {
    anchorEl.dataset.nativeTitle = anchorEl.getAttribute('title');
    anchorEl.removeAttribute('title');
  }

  tooltipEl.innerHTML = `
    <div class="tooltip-header">
      <strong class="tooltip-title">${title || ''}</strong>
      ${tag ? `<span class="tooltip-tag">${tag}</span>` : ''}
    </div>
    <div class="tooltip-body">${body || ''}</div>
  `;
  tooltipEl.style.display = 'block';

  if (typeof anchorEl.getBoundingClientRect === 'function') {
    const rect = anchorEl.getBoundingClientRect();
    const tooltipRect = (typeof tooltipEl.getBoundingClientRect === 'function') ? tooltipEl.getBoundingClientRect() : { width: 300, height: 120 };

    let top = rect.top - tooltipRect.height - 10;
    let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);

    if (top < 10) {
      top = rect.bottom + 8;
    }
    const winHeight = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 800;
    const winWidth = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : 1200;
    if (top + tooltipRect.height > winHeight - 10) {
      top = winHeight - tooltipRect.height - 10;
    }
    if (left < 14) left = 14;
    if (left + tooltipRect.width > winWidth - 14) {
      left = winWidth - tooltipRect.width - 14;
    }

    tooltipEl.style.top = `${Math.max(10, top)}px`;
    tooltipEl.style.left = `${Math.max(14, left)}px`;
  }
  tooltipEl.classList.add('visible');
  hasAnyFloatingTooltipOpen = true;
  if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
}

function hideGlobalTooltip() {
  isTooltipPinned = false;
  if (currentGlobalTooltipAnchor) {
    if (currentGlobalTooltipAnchor.classList) {
      currentGlobalTooltipAnchor.classList.remove('active');
    }
    if (typeof currentGlobalTooltipAnchor.setAttribute === 'function') {
      currentGlobalTooltipAnchor.setAttribute('aria-expanded', 'false');
    }
    if (typeof currentGlobalTooltipAnchor.blur === 'function') {
      currentGlobalTooltipAnchor.blur();
    }
    if (currentGlobalTooltipAnchor.dataset && currentGlobalTooltipAnchor.dataset.nativeTitle) {
      currentGlobalTooltipAnchor.setAttribute('title', currentGlobalTooltipAnchor.dataset.nativeTitle);
      delete currentGlobalTooltipAnchor.dataset.nativeTitle;
    }
  }
  currentGlobalTooltipAnchor = null;
  if (typeof document !== 'undefined') {
    const tooltipEl = document.getElementById('global-skill-tooltip');
    if (tooltipEl) {
      tooltipEl.classList.remove('visible');
      tooltipEl.style.display = 'none';
    }
  }
  hasAnyFloatingTooltipOpen = false;
  if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
}

function toggleGlobalTooltip(anchorEl, title, body, tag) {
  if (!anchorEl || typeof document === 'undefined') return;
  const tooltipEl = document.getElementById('global-skill-tooltip');
  if (tooltipEl && tooltipEl.classList.contains('visible') && currentGlobalTooltipAnchor === anchorEl) {
    if (Date.now() - lastGlobalTooltipShownTime < 250) {
      isTooltipPinned = true;
      return;
    }
    if (isTooltipPinned) {
      hideGlobalTooltip();
      return;
    }
    isTooltipPinned = true;
    return;
  }
  isTooltipPinned = true;
  showGlobalTooltip(anchorEl, title, body, tag);
}

function isAnyFloatingTooltipVisible() {
  if (currentGlobalTooltipAnchor || hasAnyFloatingTooltipOpen || (typeof window !== 'undefined' && window._hasAnyFloatingTooltipOpen)) return true;
  if (typeof document === 'undefined') return false;
  const gTip = document.getElementById('global-skill-tooltip');
  if (gTip && (gTip.classList.contains('visible') || (gTip.style.display !== 'none' && gTip.style.display !== ''))) return true;
  const pPop = document.getElementById('pokedex-energy-help-popover');
  if (pPop && pPop.style.display !== 'none' && pPop.style.display !== '') return true;
  const lPop = document.getElementById('ladder-energy-help-popover');
  if (lPop && lPop.style.display !== 'none' && lPop.style.display !== '') return true;
  const sPop = document.getElementById('ladder-skill-help-modal');
  if (sPop && sPop.style.display !== 'none' && sPop.style.display !== '') return true;
  if (document.getElementById('island-sleep-popover')) return true;
  if (document.querySelector && document.querySelector('.ladder-node.tooltip-active')) return true;
  return false;
}

function markLadderGroupSelected(node) {
  const row = node.closest('.ladder-track-row, .ladder-tail-track-row');
  const group = node.getAttribute('data-pkm-group');
  if (!row || !group) return;
  row.querySelectorAll('[data-pkm-group]').forEach(el => {
    if (el.getAttribute('data-pkm-group') === group) el.classList.add('group-selected');
  });
}

function dismissAllFloatingTooltips() {
  hasAnyFloatingTooltipOpen = false;
  if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
  if (typeof window !== 'undefined' && window.PopoverCoordinator && typeof window.PopoverCoordinator.dismissAll === 'function') {
    window.PopoverCoordinator.dismissAll();
    return;
  }
  hideGlobalTooltip();
  if (typeof closePokedexEnergyHelp === 'function') {
    closePokedexEnergyHelp();
  }
  if (typeof window !== 'undefined' && window.PokemonApp && typeof window.PokemonApp.closePokedexEnergyHelp === 'function') {
    window.PokemonApp.closePokedexEnergyHelp();
  }
  if (typeof window !== 'undefined' && window.WikiDB) {
    if (typeof window.WikiDB.closeLadderEnergyHelp === 'function') {
      window.WikiDB.closeLadderEnergyHelp();
    }
    if (typeof window.WikiDB.closeSkillDrawHelpModal === 'function') {
      window.WikiDB.closeSkillDrawHelpModal();
    }
    if (typeof window.WikiDB.closeSleepStylePopover === 'function') {
      window.WikiDB.closeSleepStylePopover();
    }
  }
  if (typeof closeLadderEnergyHelp === 'function') {
    closeLadderEnergyHelp();
  }
  if (typeof closeSkillDrawHelpModal === 'function') {
    closeSkillDrawHelpModal();
  }
  if (typeof closeSleepStylePopover === 'function') {
    closeSleepStylePopover();
  }

  if (typeof document !== 'undefined') {
    const pPop = document.getElementById('pokedex-energy-help-popover');
    if (pPop) pPop.style.display = 'none';
    const lPop = document.getElementById('ladder-energy-help-popover');
    if (lPop) lPop.style.display = 'none';
    const sPop = document.getElementById('ladder-skill-help-modal');
    if (sPop) sPop.style.display = 'none';
    const islandPop = document.getElementById('island-sleep-popover');
    if (islandPop && islandPop.parentNode) islandPop.parentNode.removeChild(islandPop);
    const islandBackdrop = document.getElementById('island-sleep-popover-backdrop');
    if (islandBackdrop && islandBackdrop.parentNode) islandBackdrop.parentNode.removeChild(islandBackdrop);

    if (typeof document.querySelectorAll === 'function') {
      const helpButtons = document.querySelectorAll(
        '.pokedex-formula-help-btn, .ladder-formula-help-btn, .ladder-help-icon-btn, .special-skill-badge, .pot-expansion-help-btn'
      );
      helpButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        if (typeof btn.blur === 'function') {
          btn.blur();
        }
      });
      const activeNodes = document.querySelectorAll('.ladder-node.tooltip-active');
      activeNodes.forEach(node => node.classList.remove('tooltip-active'));
      document.querySelectorAll('.group-selected').forEach(el => el.classList.remove('group-selected'));
      const activeTrackRows = document.querySelectorAll('.ladder-track-row.has-active-tooltip, .ladder-tail-track-row.has-active-tooltip, .ladder-tail-standalone-container.has-active-tooltip');
      activeTrackRows.forEach(row => row.classList.remove('has-active-tooltip'));
    }

    if (document.activeElement && typeof document.activeElement.blur === 'function' && document.activeElement !== document.body) {
      const activeTag = (document.activeElement.tagName || '').toUpperCase();
      const isFormField = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || document.activeElement.isContentEditable;
      if (!isFormField) {
        document.activeElement.blur();
      }
    }
  }
}

if (typeof window !== 'undefined') {
  window.showGlobalTooltip = showGlobalTooltip;
  window.hideGlobalTooltip = hideGlobalTooltip;
  window.toggleGlobalTooltip = toggleGlobalTooltip;
  window.isAnyFloatingTooltipVisible = isAnyFloatingTooltipVisible;
  window.dismissAllFloatingTooltips = dismissAllFloatingTooltips;
}

const PokemonApp = {
  allPokemons: [],
  currentSearch: '',
  onlyFinal: true,
  onlyInitialIng: false,
  showNo: false,
  selectedTypes: new Set(),
  selectedSpecialties: new Set(),
  selectedBerries: new Set(),
  selectedIngredients: new Set(),
  selectedSkills: new Set(),
  currentSort: 'no-asc',
  viewMode: 'table',
  showGlobalTooltip,
  hideGlobalTooltip,
  toggleGlobalTooltip,

  init(data) {
    this.allPokemons = data || [];
    this.currentSearch = '';
    this.onlyFinal = true;
    this.onlyInitialIng = false;
    this.showNo = false;
    this.selectedTypes = new Set();
    this.selectedSpecialties = new Set();
    this.selectedBerries = new Set();
    this.selectedIngredients = new Set();
    this.selectedSkills = new Set();
    this.currentSort = 'no-asc';
    this.viewMode = 'table';
  },
};

if (typeof window !== 'undefined') {
  window.PokemonApp = PokemonApp;
  window.renderSkillWithTooltip = renderSkillWithTooltip;
  window.formatHelpInterval = formatHelpInterval;
  window.matchesPokemonSearch = matchesPokemonSearch;
  window.toPinyin = toPinyin;
  window.BERRY_DATA = BERRY_DATA;
  window.TYPE_TO_BERRY = TYPE_TO_BERRY;
  window.BASE_SKILLS = BASE_SKILLS;
  window.matchesSkill = matchesSkill;
}
PokemonApp.renderSkillWithTooltip = renderSkillWithTooltip;
PokemonApp.formatHelpInterval = formatHelpInterval;
PokemonApp.matchesPokemonSearch = matchesPokemonSearch;
PokemonApp.toPinyin = toPinyin;
PokemonApp.BERRY_DATA = BERRY_DATA;
PokemonApp.TYPE_TO_BERRY = TYPE_TO_BERRY;
PokemonApp.BASE_SKILLS = BASE_SKILLS;
PokemonApp.matchesSkill = matchesSkill;

const MOBILE_OVERLAY_IDS = [
  'pokemon-filter-sidebar', 'sidebar-backdrop',
  'recipe-filter-sidebar', 'recipe-sidebar-backdrop',
  'box-filter-sidebar', 'box-sidebar-backdrop',
  'ladder-filter-sidebar', 'ladder-sidebar-backdrop',
  'skill-ladder-filter-sidebar', 'skill-ladder-sidebar-backdrop',
  'pokedex-detail-modal', 'box-edit-modal', 'box-guide-lightbox-modal',
  'box-delete-confirm-modal', 'settings-modal', 'ladder-recipe-modal',
  'modal-appraisal-report', 'wiki-item-detail-modal',
  'wiki-ingredient-ranking-modal', 'wiki-skill-ranking-modal',
  'lab-picker-modal', 'lab-recipe-picker-modal',
  'modal-lab-picker', 'cloud-auth-modal', 'box-conflict-modal'
];

function isMobileH5Surface() {
  try {
    return !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
  } catch (e) {
    return false;
  }
}

const SIDEBAR_BACKDROP_BY_ID = {
  'pokemon-filter-sidebar': 'sidebar-backdrop',
  'recipe-filter-sidebar': 'recipe-sidebar-backdrop',
  'box-filter-sidebar': 'box-sidebar-backdrop',
  'ladder-filter-sidebar': 'ladder-sidebar-backdrop',
  'skill-ladder-filter-sidebar': 'skill-ladder-sidebar-backdrop'
};

function queryAllById(id) {
  if (!id || typeof document === 'undefined') return [];
  try {
    if (document.querySelectorAll) {
      return Array.prototype.slice.call(document.querySelectorAll('[id="' + id + '"]'));
    }
  } catch (e) {}
  const one = document.getElementById ? document.getElementById(id) : null;
  return one ? [one] : [];
}

function isOverlayShown(el) {
  if (!el) return false;
  const d = (el.style && el.style.display) || '';
  return d === 'flex' || d === 'block';
}

function resolveUniqueOverlay(id) {
  const nodes = queryAllById(id);
  if (!nodes.length) return null;
  if (nodes.length === 1) return nodes[0];
  let keep = null;
  for (let i = 0; i < nodes.length; i++) {
    if (isOverlayShown(nodes[i])) { keep = nodes[i]; break; }
  }
  if (!keep) {
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n && typeof n.closest === 'function') {
        if (n.closest('#panel-wiki') || n.closest('#panel-pokemon') || n.closest('#panel-recipes') || n.closest('#panel-box')) {
          keep = n;
          break;
        }
      }
    }
  }
  if (!keep) keep = nodes[nodes.length - 1];
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i] !== keep && nodes[i].parentNode && typeof nodes[i].parentNode.removeChild === 'function') {
      try { nodes[i].parentNode.removeChild(nodes[i]); } catch (e) {}
    }
  }
  return keep;
}

function portalOverlayToBody(el) {
  if (!el || typeof document === 'undefined' || !document.body) return;
  if (!isMobileH5Surface()) return;
  try {
    if (el.parentElement !== document.body && typeof document.body.appendChild === 'function') {
      document.body.appendChild(el);
    }
  } catch (e) {}
}

function isInlineDisplayNone(el) {
  if (!el) return true;
  const d = (el.style && el.style.display) || '';
  if (d === 'none') return true;
  const attr = (typeof el.getAttribute === 'function') ? (el.getAttribute('style') || '') : '';
  if (/display\s*:\s*none/i.test(attr) && d !== 'flex' && d !== 'block') return true;
  return false;
}

function isDrawerVisiblyOpen(el) {
  if (!el || !el.classList || el.classList.contains('collapsed')) return false;
  if (isInlineDisplayNone(el)) return false;
  return true;
}

function isAnyOverlayOpen() {
  if (typeof document === 'undefined') return false;
  try {
    if (document.body && document.body.classList) {
      if (
        document.body.classList.contains('pokedex-modal-open') ||
        document.body.classList.contains('modal-open') ||
        document.body.classList.contains('ing-rank-modal-open') ||
        document.body.classList.contains('skill-ranking-modal-open')
      ) return true;
    }
    if (document.querySelector && document.querySelector('.sidebar-backdrop.active')) return true;
    if (isDrawerVisiblyOpen(resolveUniqueOverlay('pokemon-filter-sidebar'))) return true;
    if (isDrawerVisiblyOpen(resolveUniqueOverlay('recipe-filter-sidebar'))) return true;
    if (isDrawerVisiblyOpen(resolveUniqueOverlay('box-filter-sidebar'))) return true;
    if (isDrawerVisiblyOpen(resolveUniqueOverlay('ladder-filter-sidebar'))) return true;
    if (isDrawerVisiblyOpen(resolveUniqueOverlay('skill-ladder-filter-sidebar'))) return true;
    for (let i = 0; i < MOBILE_OVERLAY_IDS.length; i++) {
      const id = MOBILE_OVERLAY_IDS[i];
      if (id.indexOf('sidebar') !== -1 || id.indexOf('backdrop') !== -1) continue;
      const nodes = queryAllById(id);
      for (let j = 0; j < nodes.length; j++) {
        if (nodes[j] && !isInlineDisplayNone(nodes[j])) return true;
      }
    }
    if (document.querySelector) {
      const appraisal = document.querySelector('.appraisal-modal-backdrop');
      if (appraisal && !isInlineDisplayNone(appraisal)) return true;
    }
  } catch (e) {}
  return false;
}

function syncOverlayOpenState() {
  if (typeof document === 'undefined' || !document.body || !document.body.classList) return;
  try {
    const open = isAnyOverlayOpen();
    if (open) document.body.classList.add('overlay-open');
    else document.body.classList.remove('overlay-open');
    if (isMobileH5Surface() && document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.toggle('overlay-open', open);
    }
  } catch (e) {}
}

function portalMobileOverlays(extraEl) {
  if (isMobileH5Surface() && extraEl) {
    portalOverlayToBody(extraEl);
    if (extraEl.id && SIDEBAR_BACKDROP_BY_ID[extraEl.id]) {
      const backdrop = resolveUniqueOverlay(SIDEBAR_BACKDROP_BY_ID[extraEl.id]);
      if (backdrop) portalOverlayToBody(backdrop);
    }
  }
  syncOverlayOpenState();
}

function pruneOverlayDuplicates(ids) {
  const list = (ids && ids.length) ? ids : MOBILE_OVERLAY_IDS;
  for (let i = 0; i < list.length; i++) resolveUniqueOverlay(list[i]);
}

if (typeof window !== 'undefined') {
  window.portalOverlayToBody = portalOverlayToBody;
  window.portalMobileOverlays = portalMobileOverlays;
  window.resolveUniqueOverlay = resolveUniqueOverlay;
  window.pruneOverlayDuplicates = pruneOverlayDuplicates;
  window.syncOverlayOpenState = syncOverlayOpenState;
  window.isAnyOverlayOpen = isAnyOverlayOpen;
}
PokemonApp.portalOverlayToBody = portalOverlayToBody;
PokemonApp.portalMobileOverlays = portalMobileOverlays;
PokemonApp.resolveUniqueOverlay = resolveUniqueOverlay;
PokemonApp.pruneOverlayDuplicates = pruneOverlayDuplicates;
PokemonApp.syncOverlayOpenState = syncOverlayOpenState;
PokemonApp.isAnyOverlayOpen = isAnyOverlayOpen;
PokemonApp.levenshteinDistance = levenshteinDistance;
PokemonApp.isSubsequence = isSubsequence;

Object.assign(PokemonApp, {
  filterData() {
    return this.allPokemons.filter(p => {
      const pType = p.type || '';
      const pSpec = p.specialty || '';
      if (this.selectedTypes.size > 0 && !this.selectedTypes.has('ALL') && !this.selectedTypes.has(pType)) return false;

      // 類型篩選 (樹果、食材、技能；若都沒選則展示全部；夢幻 specialty === '全部' 在任何選取下均展示)
      if (this.selectedSpecialties && this.selectedSpecialties.size > 0 && !this.selectedSpecialties.has('ALL')) {
        const isMewAll = pSpec === '全部' || pSpec === 'ALL';
        if (!isMewAll && !this.selectedSpecialties.has(pSpec)) return false;
      }

      // 僅最終進化篩選 (Only Final Evolution)
      if (this.onlyFinal) {
        const isFinal = (typeof isFinalEvolution === 'function')
          ? isFinalEvolution(p)
          : (p.is_final === '〇' || p.is_final === 'O' || p.is_final === 'o' || p.is_final === true || p.is_final === '1');
        if (!isFinal) return false;
      }

      // 樹果細節篩選
      if (this.selectedBerries && this.selectedBerries.size > 0) {
        const berryName = TYPE_TO_BERRY[pType];
        if (!berryName || !this.selectedBerries.has(berryName)) return false;
      }

      // 食材細節篩選 (若開啟「僅初始食材」則只比對 Lv.1 初始食材 p.ingredients[0]，否則比對任意食材)
      if (this.selectedIngredients && this.selectedIngredients.size > 0) {
        if (this.onlyInitialIng) {
          const initialIng = p.ingredients && p.ingredients[0] && p.ingredients[0].name ? p.ingredients[0].name : '';
          if (!initialIng || !this.selectedIngredients.has(initialIng)) return false;
        } else {
          const hasIng = p.ingredients && p.ingredients.some(ing => ing.name && this.selectedIngredients.has(ing.name));
          if (!hasIng) return false;
        }
      }

      // 技能細節篩選 (支援基礎技能與複合技能自動關聯)
      if (this.selectedSkills && this.selectedSkills.size > 0) {
        let hasMatchedSkill = false;
        for (const targetSkill of this.selectedSkills) {
          if (matchesSkill(p.main_skill, targetSkill)) {
            hasMatchedSkill = true;
            break;
          }
        }
        if (!hasMatchedSkill) return false;
      }

      if (this.currentSearch) {
        if (!matchesPokemonSearch(p, this.currentSearch)) return false;
      }
      return true;
    });
  },

  sortData(data) {
    return sortPokemonList(data || this.filterData(), this.currentSort);
  },

  toggleColumnSort(col) {
    this.currentSort = nextColumnSort(this.currentSort, col);
    return this.currentSort;
  },

  render() {
    const filtered = this.filterData();
    return this.sortData(filtered);
  }
});

// 遮罩層專屬事件消費器 (Backdrop Event Consumer - 徹底阻斷穿透至底層元件)
function bindBackdropDismiss(backdropEl, closeFn) {
  if (!backdropEl || backdropEl._hasDismissBound) return;
  backdropEl._hasDismissBound = true;

  backdropEl.addEventListener('touchstart', (e) => {
    e.stopPropagation();
  }, { passive: false });

  backdropEl.addEventListener('touchmove', (e) => {
    if (e.cancelable) e.preventDefault();
    e.stopPropagation();
  }, { passive: false });

  backdropEl.addEventListener('touchend', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeFn();
  }, { passive: false });

  backdropEl.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeFn();
  });
}

// 手勢右滑收合控制 (Swipe Right to Close Sidebar Helper - 支援全組件區域右滑且不干擾點選與滑桿)
function bindSidebarSwipeRightToClose(sidebarEl, closeFn) {
  if (!sidebarEl || sidebarEl._hasSwipeRightListener) return;
  sidebarEl._hasSwipeRightListener = true;

  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let isIgnored = false;

  sidebarEl.addEventListener('touchstart', (e) => {
    if (!e.touches || !e.touches[0]) return;
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    startTime = Date.now();
    isIgnored = false;

    const target = e.target;
    // 僅排除水平滑桿本體操作（防止拖動數值滑桿時誤觸收合）
    if (target && target.tagName === 'INPUT' && (target.type === 'range' || target.classList.contains('rf-slider'))) {
      isIgnored = true;
      return;
    }

    // 若觸控點在右側邊緣滾動條區域（距右邊框 24px 內），視為滾動條操作，不觸發收合
    const sidebarRect = sidebarEl.getBoundingClientRect ? sidebarEl.getBoundingClientRect() : { right: 1000 };
    if (touch.clientX > sidebarRect.right - 24) {
      isIgnored = true;
      return;
    }
  }, { passive: true });

  sidebarEl.addEventListener('touchmove', (e) => {
    if (isIgnored || !e.touches || !e.touches[0]) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = currentX - startX;
    const deltaY = currentY - startY;

    // 若主要為縱向上下滑動瀏覽列表（縱向位移大於橫向且 > 8px），立即忽略本輪收合手勢，保證正常縱向滾動流暢
    if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 8) {
      isIgnored = true;
    }
  }, { passive: false });

  sidebarEl.addEventListener('touchend', (e) => {
    if (isIgnored || !e.changedTouches || !e.changedTouches[0]) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = endX - startX;
    const diffY = endY - startY;
    const elapsed = Date.now() - startTime;

    // 判定向右橫向滑動收合（位移 >= 45px、橫向位移大於縱向位移的 1.2 倍、時間 < 800ms）
    if (diffX >= 45 && diffX > Math.abs(diffY) * 1.2 && elapsed < 800) {
      if (!sidebarEl.classList.contains('collapsed')) {
        closeFn();
      }
    }
  }, { passive: true });
}

function toggleSidebar(forceState) {
  if (typeof PokemonApp !== 'undefined' && typeof PokemonApp.toggleSidebar === 'function' && PokemonApp.toggleSidebar !== toggleSidebar) {
    return PokemonApp.toggleSidebar(forceState);
  }
  const sidebar = (typeof document !== 'undefined') ? document.getElementById('pokemon-filter-sidebar') : null;
  const bookmarkHandle = (typeof document !== 'undefined') ? document.getElementById('sidebar-bookmark-handle') : null;
  const backdrop = (typeof document !== 'undefined') ? document.getElementById('sidebar-backdrop') : null;
  if (!sidebar) return;
  const isCurrentlyCollapsed = sidebar.classList.contains('collapsed');
  const shouldCollapse = forceState !== undefined ? !forceState : !isCurrentlyCollapsed;

  if (shouldCollapse) {
    sidebar.classList.add('collapsed');
    if (backdrop) backdrop.classList.remove('active');
    if (bookmarkHandle) {
      bookmarkHandle.classList.remove('drawer-open');
      bookmarkHandle.setAttribute('aria-expanded', 'false');
      bookmarkHandle.title = window.I18N?.t?.('dex.ui_expand_filter_sidebar') ?? 'dex.ui_expand_filter_sidebar';
      bookmarkHandle.style.removeProperty('display');
      bookmarkHandle.style.removeProperty('opacity');
      bookmarkHandle.style.removeProperty('visibility');
      bookmarkHandle.style.removeProperty('pointer-events');
    }
    if (typeof setSidebarSavedState === 'function') {
      setSidebarSavedState('pksleep_dex_sidebar_open', false);
    }
  } else {
    if (typeof portalMobileOverlays === 'function') portalMobileOverlays(sidebar);
    sidebar.classList.remove('collapsed');
    if (typeof window !== 'undefined' && window.innerWidth <= 1024 && backdrop) {
      backdrop.classList.add('active');
    }
    if (bookmarkHandle) {
      bookmarkHandle.classList.add('drawer-open');
      bookmarkHandle.setAttribute('aria-expanded', 'true');
      bookmarkHandle.title = window.I18N?.t?.('dex.ui_collapse_filter_sidebar') ?? 'dex.ui_collapse_filter_sidebar';
      bookmarkHandle.style.removeProperty('display');
      bookmarkHandle.style.removeProperty('opacity');
      bookmarkHandle.style.removeProperty('visibility');
      bookmarkHandle.style.removeProperty('pointer-events');
    }
    if (typeof setSidebarSavedState === 'function') {
      setSidebarSavedState('pksleep_dex_sidebar_open', true);
    }
  }
  if (typeof syncOverlayOpenState === 'function') syncOverlayOpenState();
}

if (typeof window !== 'undefined') {
  window.bindBackdropDismiss = bindBackdropDismiss;
  window.bindSidebarSwipeRightToClose = bindSidebarSwipeRightToClose;
  window.toggleSidebar = toggleSidebar;
}
PokemonApp.bindBackdropDismiss = bindBackdropDismiss;
PokemonApp.bindSidebarSwipeRightToClose = bindSidebarSwipeRightToClose;
PokemonApp.toggleSidebar = toggleSidebar;

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    let allPokemons = [];
    let currentSearch = '';
    const finalEvoToggle = document.getElementById('final-evo-toggle');
    let onlyFinal = finalEvoToggle ? finalEvoToggle.checked : true;
    const initialIngToggle = document.getElementById('initial-ing-toggle');
    let onlyInitialIng = initialIngToggle ? initialIngToggle.checked : false;
    const showNoToggle = document.getElementById('show-no-toggle');
    let showNo = showNoToggle ? showNoToggle.checked : false;
    PokemonApp.showNo = showNo;
    const selectedTypes = new Set();
    const selectedSpecialties = new Set();
    const selectedBerries = new Set();
    const selectedIngredients = new Set();
    const selectedSkills = new Set();
    let viewMode = 'table';
    let currentSort = 'no-asc';

    const searchInput = document.getElementById('search-input');
    const typeFilterContainer = document.getElementById('type-filter-tags');
    const specialtyFilterContainer = document.getElementById('specialty-filter-tags');

    const subfilterBerryGroup = document.getElementById('subfilter-berry-group');
    const subfilterIngredientGroup = document.getElementById('subfilter-ingredient-group');
    const subfilterSkillGroup = document.getElementById('subfilter-skill-group');

    const berryFilterContainer = document.getElementById('berry-filter-tags');
    const ingredientFilterContainer = document.getElementById('ingredient-pkm-filter-tags');
    const skillFilterContainer = document.getElementById('skill-filter-tags');

    const clearBerriesBtn = document.getElementById('clear-berries-btn');
    const clearIngredientsBtn = document.getElementById('clear-ingredients-pkm-btn');
    const clearSkillsBtn = document.getElementById('clear-skills-btn');

    const countBadge = document.getElementById('count-badge');
    const contentArea = document.getElementById('content-area');
    if (contentArea) {
      contentArea.addEventListener('click', (e) => {
        const th = e.target.closest('th[data-sort]');
        if (!th) return;
        currentSort = nextColumnSort(currentSort, th.dataset.sort);
        PokemonApp.currentSort = currentSort;
        renderUI();
      });
    }
    const toggleGridBtn = document.getElementById('toggle-grid');
    const toggleTableBtn = document.getElementById('toggle-table');
    const syncBtn = document.getElementById('sync-btn');
    const syncStatus = document.getElementById('sync-status');

    function safeStorageGet(key, fallback) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          const val = window.localStorage.getItem(key);
          return val !== null ? val : fallback;
        }
        if (typeof localStorage !== 'undefined') {
          const val = localStorage.getItem(key);
          return val !== null ? val : fallback;
        }
      } catch (e) {}
      return fallback;
    }

    function safeStorageSet(key, val) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(key, val);
        } else if (typeof localStorage !== 'undefined') {
          localStorage.setItem(key, val);
        }
      } catch (e) {}
    }

    let ghPat = safeStorageGet(GH_PAT_KEY, '') || '';

    /* ─── 主題與外觀系統 (Theme System - 4 Themes x 2 Normal/Inverted = 8 Themes) ─── */
    const STORAGE_KEY_THEME = 'user_theme';
    const STORAGE_KEY_THEME_INVERT = 'user_theme_inverted';
    const THEME_META_PALETTE = {
      'midnight:0': { header: '#0a0f1d', scheme: 'dark' },
      'onyx:0':     { header: '#0a0a0a', scheme: 'dark' },
      'dawn:0':     { header: '#f8fafc', scheme: 'light' },
      'emerald:0':  { header: '#f1f5f9', scheme: 'light' },
      'midnight:1': { header: '#f0f9ff', scheme: 'light' },
      'onyx:1':     { header: '#fafafa', scheme: 'light' },
      'dawn:1':     { header: '#1c1917', scheme: 'dark' },
      'emerald:1':  { header: '#0f172a', scheme: 'dark' }
    };
    let currentTheme = safeStorageGet(STORAGE_KEY_THEME, 'midnight') || 'midnight';
    let isThemeInverted = safeStorageGet(STORAGE_KEY_THEME_INVERT, 'false') === 'true';

    function isStandaloneMode() {
      try {
        return Boolean((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true);
      } catch (e) {
        return false;
      }
    }

    function syncStandaloneStatusBar(theme, inverted) {
      const meta = THEME_META_PALETTE[theme + ':' + (inverted ? '1' : '0')] || THEME_META_PALETTE['midnight:0'];
      const root = document && document.documentElement;
      const rootClassList = root && root.classList;
      if (isStandaloneMode()) {
        if (rootClassList && typeof rootClassList.add === 'function') {
          rootClassList.add('pwa-standalone');
        }
        if (typeof document.querySelector === 'function') {
          const themeMeta = document.querySelector('meta[name="theme-color"]');
          if (themeMeta) themeMeta.setAttribute('content', meta.header);
          const appleMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
          if (appleMeta) appleMeta.setAttribute('content', meta.scheme === 'light' ? 'default' : 'black-translucent');
        }
      } else {
        if (rootClassList && typeof rootClassList.remove === 'function') {
          rootClassList.remove('pwa-standalone');
        }
      }
    }

    function applyTheme(theme, inverted) {
      if (!['midnight', 'onyx', 'dawn', 'emerald'].includes(theme)) {
        theme = 'midnight';
      }
      currentTheme = theme;
      if (typeof inverted === 'boolean') {
        isThemeInverted = inverted;
      }
      const meta = THEME_META_PALETTE[theme + ':' + (isThemeInverted ? '1' : '0')] || THEME_META_PALETTE['midnight:0'];
      if (document && document.documentElement) {
        if (typeof document.documentElement.setAttribute === 'function') {
          document.documentElement.setAttribute('data-theme', theme);
          if (isThemeInverted) {
            document.documentElement.setAttribute('data-theme-inverted', 'true');
          } else if (typeof document.documentElement.removeAttribute === 'function') {
            document.documentElement.removeAttribute('data-theme-inverted');
          }
          document.documentElement.setAttribute('data-surface', meta.scheme);
        }
        try {
          if (document.documentElement.style) {
            document.documentElement.style.colorScheme = meta.scheme;
          }
        } catch (e) {}
      }
      syncStandaloneStatusBar(theme, isThemeInverted);
      safeStorageSet(STORAGE_KEY_THEME, theme);
      safeStorageSet(STORAGE_KEY_THEME_INVERT, isThemeInverted ? 'true' : 'false');

      // 更新彈窗內的選中卡片
      document.querySelectorAll('.theme-card-btn').forEach(btn => {
        if (btn.getAttribute('data-theme-val') === theme) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // 更新反色開關狀態
      const invertSwitch = document.getElementById('theme-invert-switch');
      const appInvertSwitch = document.getElementById('app-theme-invert-switch');
      if (invertSwitch) invertSwitch.checked = isThemeInverted;
      if (appInvertSwitch) appInvertSwitch.checked = isThemeInverted;
    }

    // 監聽 standalone 模式動態切換 (若瀏覽器支援)
    try {
      const standaloneMql = window.matchMedia && window.matchMedia('(display-mode: standalone)');
      if (standaloneMql) {
        const onDisplayModeChange = () => syncStandaloneStatusBar(currentTheme, isThemeInverted);
        if (typeof standaloneMql.addEventListener === 'function') {
          standaloneMql.addEventListener('change', onDisplayModeChange);
        } else if (typeof standaloneMql.addListener === 'function') {
          standaloneMql.addListener(onDisplayModeChange);
        }
      }
    } catch (e) {}

    // 初始化主題
    applyTheme(currentTheme, isThemeInverted);
    PokemonApp.applyTheme = applyTheme;
    PokemonApp.getCurrentTheme = () => currentTheme;
    PokemonApp.isThemeInverted = () => isThemeInverted;
    PokemonApp.isStandaloneMode = isStandaloneMode;

    // 綁定主題卡片點擊
    document.querySelectorAll('.theme-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const themeVal = btn.getAttribute('data-theme-val');
        if (themeVal) {
          applyTheme(themeVal, isThemeInverted);
        }
      });
    });

    // 綁定反色開關
    ['theme-invert-switch', 'app-theme-invert-switch'].forEach(id => {
      const sw = document.getElementById(id);
      if (sw) {
        sw.addEventListener('change', (e) => {
          applyTheme(currentTheme, e.target.checked);
        });
      }
    });

    /* ─── 語言系統 (Language System) ─── */
    function updateLangButtons() {
      const currentLang = (window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t('dex.ui_locale_tag') : 'zh-TW';
      document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang-val') === currentLang) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const langVal = btn.getAttribute('data-lang-val');
        if (langVal && window.I18N) {
          window.I18N.setLanguage(langVal);
          updateLangButtons();
        }
      });
    });

    updateLangButtons();

    /* ───  設定彈窗控制 ─── */
    const syncConfigBtn    = document.getElementById('sync-config-btn');
    const settingsModal    = document.getElementById('settings-modal');
    const settingsCloseBtn = document.getElementById('settings-modal-close-btn');
    const ghPatInput       = document.getElementById('gh-pat-input');
    const savePatBtn       = document.getElementById('save-pat-btn');

    if (syncConfigBtn && settingsModal) {
      syncConfigBtn.addEventListener('click', () => {
        const showSettings = () => {
          if (ghPatInput) ghPatInput.value = ghPat || '';
          applyTheme(currentTheme);
          updateLangButtons();
          prepareOverlayOpen(settingsModal);
          settingsModal.style.display = 'flex';
          if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(settingsModal);
        };
        if (typeof window.loadLazyCssForTab === 'function' && !(typeof window.isTabCssReady === 'function' && window.isTabCssReady('modals'))) {
          window.loadLazyCssForTab('modals').then(showSettings, showSettings);
        } else {
          showSettings();
        }
      });

      if (settingsCloseBtn) {
        settingsCloseBtn.addEventListener('click', () => {
          animateOverlayClose(settingsModal, () => { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); });
        });
      }

      if (savePatBtn) {
        savePatBtn.addEventListener('click', () => {
          const val = ghPatInput ? ghPatInput.value.trim() : '';
          if (val) {
            ghPat = val;
            safeStorageSet(GH_PAT_KEY, val);
            animateOverlayClose(settingsModal, () => { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); });
            if (syncStatus) syncStatus.innerHTML = `<span style="color:#4ade80;">${window.I18N?.t?.('dex.ui_pat_saved') ?? 'dex.ui_pat_saved'}</span>`;
          } else {
            animateOverlayClose(settingsModal, () => { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); });
          }
        });
      }

      settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) animateOverlayClose(settingsModal, () => { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); });
      });
    }

    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        if (!ghPat) {
          if (syncStatus) {
            syncStatus.innerHTML = `
              <span style="color:#fbbf24;">${window.I18N?.t?.('dex.ui_pat_missing') ?? 'dex.ui_pat_missing'}</span><br>
              ${window.I18N?.t?.('dex.ui_pat_missing_hint') ?? 'dex.ui_pat_missing_hint'}
            `;
          }
          return;
        }

        syncBtn.disabled = true;
        syncBtn.textContent = window.I18N?.t?.('dex.ui_sync_triggering') ?? 'dex.ui_sync_triggering';
        if (syncStatus) syncStatus.textContent = '';

        try {
          const res = await fetch(
            `${GH_API_BASE}/actions/workflows/${GH_WORKFLOW}/dispatches`,
            {
              method: 'POST',
              headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${ghPat}`,
                'X-GitHub-Api-Version': '2022-11-28',
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ ref: 'main' })
            }
          );

          if (res.status === 204) {
            if (syncStatus) {
              syncStatus.innerHTML = `
                <span style="color:#4ade80;">${window.I18N?.t?.('dex.ui_sync_triggered') ?? 'dex.ui_sync_triggered'}</span><br>
                <span style="font-size:12px;color:#94a3b8;">${window.I18N?.t?.('dex.ui_sync_eta') ?? 'dex.ui_sync_eta'}
                  <a href="https://github.com/${GH_OWNER}/${GH_REPO}/actions" target="_blank" rel="noopener noreferrer"
                    style="color:#38bdf8;">${window.I18N?.t?.('dex.ui_sync_view_progress') ?? 'dex.ui_sync_view_progress'}</a>
                </span>
              `;
            }
            setTimeout(() => location.reload(), 90000);
          } else if (res.status === 401 || res.status === 403) {
            if (syncStatus) syncStatus.innerHTML = `<span style="color:#ef4444;">${window.I18N?.t?.('dex.ui_pat_invalid') ?? 'dex.ui_pat_invalid'}</span>`;
          } else {
            const body = await res.text();
            const safeBody = (window.DOMUtils && typeof window.DOMUtils.escapeHtml === 'function')
              ? window.DOMUtils.escapeHtml(body.slice(0, 120))
              : String(body.slice(0, 120)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            if (syncStatus) syncStatus.innerHTML = `<span style="color:#fbbf24;">${window.I18N?.t?.('dex.ui_sync_http_err', { status: res.status, body: safeBody }) ?? `dex.ui_sync_http_err`}</span>`;
          }
        } catch (e) {
          const safeErr = (window.DOMUtils && typeof window.DOMUtils.escapeHtml === 'function')
            ? window.DOMUtils.escapeHtml(e.message)
            : String(e.message).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          if (syncStatus) syncStatus.innerHTML = `<span style="color:#ef4444;">${window.I18N?.t?.('dex.ui_sync_net_err', { err: safeErr }) ?? `dex.ui_sync_net_err`}</span>`;
        } finally {
          syncBtn.disabled = false;
          syncBtn.textContent = window.I18N?.t?.('dex.ui_sync_data') ?? 'dex.ui_sync_data';
        }
      });
    }

    window.getItemIcon = getIconUrl;


    function initSpaTabs() {
      const tabPokemon = document.getElementById('tab-pokemon');
      const tabRecipes = document.getElementById('tab-recipes');
      const tabWiki    = document.getElementById('tab-wiki');
      const tabBox     = document.getElementById('tab-box');
      const tabNews    = document.getElementById('tab-news');
      const panelPokemon = document.getElementById('panel-pokemon');
      const panelRecipes = document.getElementById('panel-recipes');
      const panelWiki    = document.getElementById('panel-wiki');
      const panelBox     = document.getElementById('panel-box');
      const panelNews    = document.getElementById('panel-news');

      if (!tabPokemon || !tabRecipes || !panelPokemon || !panelRecipes) return;

      /* ─── 側邊欄展開/收合狀態持久化管理 (僅限桌面版，H5/移動端一律預設收合且不套用暫時記憶) ─── */
      function getSidebarSavedState(key, defaultOpen = true) {
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 1024;
        if (isMobileH5 || isSmallScreen) {
          return false; // H5 移動端切換 tab 或載入時一律保持收合，不受到暫時狀態保存影響
        }
        try {
          const saved = sessionStorage.getItem(key);
          if (saved !== null) return saved === 'true';
        } catch (e) {}
        return defaultOpen;
      }

      function setSidebarSavedState(key, isOpen) {
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 1024;
        if (isMobileH5 || isSmallScreen) {
          return; // H5 移動端不寫入持久化開啟狀態
        }
        try {
          sessionStorage.setItem(key, isOpen ? 'true' : 'false');
        } catch (e) {}
      }

      window.getSidebarSavedState = getSidebarSavedState;
      window.setSidebarSavedState = setSidebarSavedState;

      function getStorage() {
        try {
          if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
          if (typeof localStorage !== 'undefined') return localStorage;
        } catch (e) {}
        return null;
      }

      const STORAGE_KEY_MAIN_TAB = 'pksleep_active_main_tab';
      const VALID_MAIN_TABS = ['pokemon', 'recipes', 'wiki', 'box', 'news'];
      const VALID_WIKI_SUBTABS = ['ingredients', 'skills_ladder', 'ratings', 'skills', 'subskills', 'values', 'islands', 'items'];
      const VALID_BOX_SUBTABS = ['list', 'lab'];

      let _activeMainTab = 'pokemon';
      const _lazyScriptPromises = new Map();
      const _lazyTabPromises = new Map();
      const _lazyCssPromises = new Map();
      const _lazyCssReady = new Set();

      const SUBNAV_BARS = '.wiki-subnav-tabs, .wiki-filter-pills, .box-subnav-bar, .lab-subnav-bar, .news-category-tags, .subtab-pills, .mobile-segmented-bar';
      const SUBNAV_BTNS = '.wiki-subtab-btn, .wiki-pill-btn, .box-subnav-item, .lab-subtab-btn, .news-tag-btn, .subtab-pill, .segmented-item';
      function scrollActiveSubnavIntoView(container) {
        if (typeof document === 'undefined') return;
        const list = container ? (typeof container === 'string' ? document.querySelectorAll(container) : [container]) : document.querySelectorAll(SUBNAV_BARS);
        const behavior = (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';
        list.forEach(el => {
          if (!el || typeof el.querySelector !== 'function' || el.scrollWidth <= el.clientWidth + 1) return;
          const active = el.querySelector('.active, [aria-selected="true"], [aria-pressed="true"]');
          if (!active || typeof active.getBoundingClientRect !== 'function' || typeof el.getBoundingClientRect !== 'function') return;
          const er = el.getBoundingClientRect(), br = active.getBoundingClientRect();
          if (!er.width || !br.width) return;
          const left = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + (br.left - er.left) - (er.width - br.width) / 2));
          if (typeof el.scrollTo === 'function') el.scrollTo({ left, behavior });
          else el.scrollLeft = left;
        });
      }
      if (typeof window !== 'undefined') window.scrollActiveSubnavIntoView = scrollActiveSubnavIntoView;
      if (typeof document !== 'undefined' && !document.__pksleepSubnavScrollBound) {
        document.__pksleepSubnavScrollBound = true;
        document.addEventListener('click', (e) => {
          const btn = e.target && typeof e.target.closest === 'function' ? e.target.closest(SUBNAV_BTNS) : null;
          if (!btn) return;
          const bar = btn.closest(SUBNAV_BARS);
          if (!bar) return;
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => scrollActiveSubnavIntoView(bar));
          else scrollActiveSubnavIntoView(bar);
        }, true);
      }

      function isTabModuleReady(tab) {
        if (tab === 'pokemon') return true;
        if (tab === 'recipes') return !!(typeof window !== 'undefined' && window.RecipesApp);
        if (tab === 'wiki') return !!(typeof window !== 'undefined' && window.WikiDB);
        if (tab === 'box') return !!(typeof window !== 'undefined' && window.PokemonBoxApp && (window.AppraisalLab || window.AppraisalEngine || window.openAppraisalModal));
        if (tab === 'news') return !!(typeof window !== 'undefined' && window.NewsApp);
        return true;
      }

      function loadScriptSequential(url) {
        if (!url || typeof document === 'undefined' || !document.head) return Promise.resolve(false);
        if (_lazyScriptPromises.has(url)) return _lazyScriptPromises.get(url);
        const p = new Promise((resolve) => {
          const existing = document.querySelector(`script[src="${url}"]`);
          if (existing && existing.getAttribute && existing.getAttribute('data-loaded') === '1') {
            resolve(true);
            return;
          }
          if (existing && existing.parentNode) {
            try { existing.parentNode.removeChild(existing); } catch (e) {}
          }
          const el = document.createElement('script');
          el.src = url;
          el.async = false;
          el.onload = () => {
            if (el.setAttribute) el.setAttribute('data-loaded', '1');
            resolve(true);
          };
          el.onerror = () => {
            _lazyScriptPromises.delete(url);
            if (el.parentNode) {
              try { el.parentNode.removeChild(el); } catch (e) {}
            }
            resolve(false);
          };
          document.head.appendChild(el);
        });
        _lazyScriptPromises.set(url, p);
        return p;
      }

      function ensureTabModules(tab) {
        if (isTabModuleReady(tab)) return Promise.resolve(true);
        const manifest = (typeof window !== 'undefined' && window.__LAZY_BUNDLES__) ? window.__LAZY_BUNDLES__ : null;
        const urls = manifest && Array.isArray(manifest[tab]) ? manifest[tab] : null;
        if (!urls || urls.length === 0) return Promise.resolve(true);
        if (_lazyTabPromises.has(tab)) return _lazyTabPromises.get(tab);
        const chain = urls.reduce((acc, u) => acc.then(() => loadScriptSequential(u)), Promise.resolve())
          .then(() => {
            if (!isTabModuleReady(tab)) {
              _lazyTabPromises.delete(tab);
              return false;
            }
            if (window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
              try { window.I18N.updatePageTranslations(); } catch (e) {}
            }
            return true;
          });
        _lazyTabPromises.set(tab, chain);
        return chain;
      }
      if (typeof window !== 'undefined') window.ensureTabModules = ensureTabModules;

      function retryPendingTabModules() {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
        const curTab = _activeMainTab || 'pokemon';
        if (!isTabModuleReady(curTab)) {
          ensureTabModules(curTab).then((ok) => {
            if (ok && _activeMainTab === curTab) {
              switchMainTab(curTab, { fromRouter: true });
            }
          });
        }
        scheduleIdleModulePreload();
      }
      if (typeof window !== 'undefined') window.retryPendingTabModules = retryPendingTabModules;

      function isTabCssReady(tab) {
        if (tab === 'pokemon' || _lazyCssReady.has(tab)) return true;
        const cssMap = (typeof window !== 'undefined' && window.__LAZY_CSS_BUNDLES__) ? window.__LAZY_CSS_BUNDLES__ : null;
        const urls = cssMap && Array.isArray(cssMap[tab]) ? cssMap[tab] : null;
        return !urls || urls.length === 0;
      }

      function loadLazyCssForTab(tabName) {
        if (isTabCssReady(tabName)) return Promise.resolve(true);
        if (typeof document === 'undefined' || !document.head) {
          _lazyCssReady.add(tabName);
          return Promise.resolve(true);
        }
        const urls = window.__LAZY_CSS_BUNDLES__[tabName];
        const jobs = urls.map((u) => {
          if (!u) return Promise.resolve(true);
          if (_lazyCssPromises.has(u)) return _lazyCssPromises.get(u);
          if (document.querySelector(`link[rel="stylesheet"][href="${u}"]`)) {
            const done = Promise.resolve(true);
            _lazyCssPromises.set(u, done);
            return done;
          }
          const p = new Promise((resolve) => {
            let settled = false;
            const finish = (ok) => {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              resolve(ok);
            };
            const timer = setTimeout(() => {
              console.warn('[LazyCSS] Stylesheet load timeout:', u);
              finish(false);
            }, 3500);
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = u;
            link.onload = () => finish(true);
            link.onerror = () => {
              console.warn('[LazyCSS] Failed to load stylesheet:', u);
              finish(false);
            };
            document.head.appendChild(link);
          });
          _lazyCssPromises.set(u, p);
          return p;
        });
        return Promise.all(jobs).then((results) => {
          _lazyCssReady.add(tabName);
          return results.every(Boolean);
        });
      }
      if (typeof window !== 'undefined') {
        window.loadLazyCssForTab = loadLazyCssForTab;
        window.isTabCssReady = isTabCssReady;
      }

      let _uiIconWarmupDone = false;
      function scheduleIdleUiIconWarmup() {
        if (_uiIconWarmupDone || typeof window === 'undefined' || typeof fetch !== 'function') return;
        if (typeof navigator !== 'undefined') {
          if (navigator.onLine === false) return;
          if (navigator.connection && navigator.connection.saveData) return;
        }
        _uiIconWarmupDone = true;
        const base = (window.__DATA_BASE_PATH__) || (typeof location !== 'undefined' && location.pathname && location.pathname.includes('/app/') ? '../' : '');
        const urls = [];
        if (typeof BERRY_DATA !== 'undefined' && Array.isArray(BERRY_DATA)) {
          BERRY_DATA.forEach((b) => {
            if (b && b.icon) urls.push(typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(b.icon) : b.icon);
          });
        }
        const ingStems = [
          'fancyapple', 'moomoomilk', 'greengrasssoybeans', 'honey', 'beansausage',
          'warmingginger', 'snoozytomato', 'fancyegg', 'pureoil', 'softpotato',
          'fieryherb', 'greengrasscorn', 'soothingcacao', 'rousingcoffee', 'glossyavocado',
          'tastymushroom', 'largeleek', 'plumppumpkin', 'slowpoketail', 'snackablenuts'
        ];
        ingStems.forEach((s) => urls.push(`${base}assets/ingredients/${s}.webp`));
        ['ribbon_lv1', 'ribbon_lv2', 'ribbon_lv3', 'ribbon_lv4'].forEach((r) => urls.push(`${base}assets/ribbons/${r}.webp`));
        ['all', 'berry', 'ingredient', 'skill'].forEach((s) => urls.push(`${base}assets/specialty/${s}.webp`));
        ['TW', 'CN', 'US'].forEach((f) => urls.push(`${base}assets/flags/${f}.webp`));
        urls.push(`${base}assets/star.webp`);

        const unique = Array.from(new Set(urls.filter(Boolean)));
        let cursor = 0;
        const pump = () => {
          if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
          const batch = unique.slice(cursor, cursor + 6);
          cursor += batch.length;
          if (batch.length === 0) return;
          Promise.all(batch.map((u) => fetch(u, { credentials: 'same-origin' }).catch(() => {}))).then(() => {
            if (cursor < unique.length) {
              if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(pump, { timeout: 2500 });
              else setTimeout(pump, 120);
            }
          });
        };
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(pump, { timeout: 4000 });
        else setTimeout(pump, 2000);
      }

      function scheduleIdleModulePreload() {
        if (typeof window === 'undefined' || typeof document === 'undefined' || !document.head) return;
        const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
        if (conn && conn.saveData) return;
        const jsMap = window.__LAZY_BUNDLES__ || null;
        const cssMap = window.__LAZY_CSS_BUNDLES__ || null;
        if (!jsMap && !cssMap) return;
        const emitPrefetch = (map, asType) => {
          if (!map) return;
          ['recipes', 'news', 'box', 'wiki'].forEach((tab) => {
            const urls = map[tab];
            if (!Array.isArray(urls)) return;
            urls.forEach((u) => {
              if (!u || document.querySelector(`link[rel="prefetch"][href="${u}"]`)) return;
              const link = document.createElement('link');
              link.rel = 'prefetch';
              link.as = asType;
              link.href = u;
              document.head.appendChild(link);
            });
          });
        };
        const prefetch = () => {
          emitPrefetch(cssMap, 'style');
          emitPrefetch(jsMap, 'script');
          scheduleIdleUiIconWarmup();
        };
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(prefetch, { timeout: 3500 });
        else setTimeout(prefetch, 1500);
      }

      function syncSpaHistoryRoute(hashPath, options) {
        const opts = options || {};
        if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.navigate === 'function') {
          if (opts.isInit) return;
          if (opts.fromRouter || (typeof window.HistoryRouter.isRestoring === 'function' && window.HistoryRouter.isRestoring())) {
            return;
          }
          if (typeof window.HistoryRouter.isInitialized === 'function' && window.HistoryRouter.isInitialized()) {
            window.HistoryRouter.navigate(hashPath);
            return;
          }
        }
        if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', hashPath);
        }
      }

      function switchMainTab(target, options) {
        if (typeof window !== 'undefined' && typeof window.cancelPullToRefresh === 'function') {
          try { window.cancelPullToRefresh(); } catch (e) {}
        }
        if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.cancelAll === 'function') {
          try { window.SubtabPager.cancelAll(); } catch (e) {}
        }
        if (target === 'pokedex') target = 'pokemon';
        if (!VALID_MAIN_TABS.includes(target)) target = 'pokemon';
        _activeMainTab = target;
        const needCss = !isTabCssReady(target);
        const needJs = !isTabModuleReady(target);
        if (needCss || needJs) {
          Promise.all([loadLazyCssForTab(target), ensureTabModules(target)])
            .catch(() => {})
            .then(() => {
              if (_activeMainTab === target) {
                switchMainTab(target, { fromRouter: true });
              }
            });
        }
        try {
          const storage = getStorage();
          if (storage) {
            storage.setItem(STORAGE_KEY_MAIN_TAB, target);
          }
        } catch (e) {}

        if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
          window.scrollTo(0, 0);
        }

        if (typeof dismissAllFloatingTooltips === 'function') {
          dismissAllFloatingTooltips();
        }

        // 移除所有 tab active 狀態
        [tabPokemon, tabRecipes, tabWiki, tabBox, tabNews].forEach(t => t && t.classList.remove('active'));
        // 隱藏所有 panels
        [panelPokemon, panelRecipes, panelWiki, panelBox, panelNews].forEach(p => {
          if (!p || !p.style) return;
          if (typeof p.style.setProperty === 'function') p.style.setProperty('display', 'none', 'important');
          else p.style.display = 'none';
        });

        const filterSidebar = document.getElementById('pokemon-filter-sidebar');
        const bookmarkHandle = document.getElementById('sidebar-bookmark-handle');
        const backdrop = document.getElementById('sidebar-backdrop');
        const recipeSidebar = document.getElementById('recipe-filter-sidebar');
        const recipeBookmarkHandle = document.getElementById('recipe-sidebar-bookmark-handle');
        const recipeBackdrop = document.getElementById('recipe-sidebar-backdrop');
        const ladderSidebar = document.getElementById('ladder-filter-sidebar');
        const ladderBackdrop = document.getElementById('ladder-sidebar-backdrop');
        const boxSidebar = document.getElementById('box-filter-sidebar');
        const boxBookmarkHandle = document.getElementById('box-sidebar-bookmark-handle');
        const boxBackdrop = document.getElementById('box-sidebar-backdrop');
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');

        // 隱藏非當前分頁的側邊欄 DOM（Mobile H5 懸浮按鈕皆已直接綁定在各自頁面內，無需全域強制 display:none）
        if (target !== 'recipes') {
          if (!isMobileH5 && recipeBookmarkHandle) recipeBookmarkHandle.style.display = 'none';
          if (recipeSidebar) recipeSidebar.style.display = 'none';
          if (recipeBackdrop) recipeBackdrop.classList.remove('active');
        }

        if (target !== 'pokemon') {
          if (isMobileH5) document.body.classList.remove('pokemon-active');
          if (!isMobileH5 && bookmarkHandle) bookmarkHandle.style.display = 'none';
          if (filterSidebar) filterSidebar.style.display = 'none';
          if (backdrop) backdrop.classList.remove('active');
        }

        if (target !== 'box') {
          if (document.body) document.body.classList.remove('box-active');
          if (document.body) document.body.classList.remove('box-lab-active');
          if (panelBox) panelBox.classList.remove('box-lab-active');
          if (!isMobileH5 && boxBookmarkHandle) boxBookmarkHandle.style.display = 'none';
          if (boxSidebar) boxSidebar.style.display = 'none';
          if (boxBackdrop) boxBackdrop.classList.remove('active');
          if (!isMobileH5) {
            const boxFab = document.getElementById('box-fab-container');
            if (boxFab && boxFab.style) {
              boxFab.style.display = 'none';
              if (typeof boxFab.style.setProperty === 'function') boxFab.style.setProperty('display', 'none', 'important');
            }
          }
        }

        if (target !== 'wiki') {
          document.body.classList.remove('ladder-active');
          document.body.classList.remove('ing-ladder-active');
          document.body.classList.remove('skill-ladder-active');
          document.body.classList.remove('values-active');
          if (!isMobileH5) {
            const curLadderHandle = document.getElementById('ladder-sidebar-bookmark-handle');
            if (curLadderHandle && curLadderHandle.style) {
              curLadderHandle.style.display = 'none';
              if (typeof curLadderHandle.style.setProperty === 'function') curLadderHandle.style.setProperty('display', 'none', 'important');
            }
          }
          if (ladderSidebar && ladderSidebar.style) {
            ladderSidebar.style.display = 'none';
            if (typeof ladderSidebar.style.setProperty === 'function') ladderSidebar.style.setProperty('display', 'none', 'important');
          }
          if (ladderBackdrop) ladderBackdrop.classList.remove('active');
          if (!isMobileH5) {
            const curSkillLadderHandle = document.getElementById('skill-ladder-sidebar-bookmark-handle');
            if (curSkillLadderHandle && curSkillLadderHandle.style) {
              curSkillLadderHandle.style.display = 'none';
              if (typeof curSkillLadderHandle.style.setProperty === 'function') curSkillLadderHandle.style.setProperty('display', 'none', 'important');
            }
          }
          const skillLadderSidebar = document.getElementById('skill-ladder-filter-sidebar');
          if (skillLadderSidebar && skillLadderSidebar.style) {
            skillLadderSidebar.style.display = 'none';
            if (typeof skillLadderSidebar.style.setProperty === 'function') skillLadderSidebar.style.setProperty('display', 'none', 'important');
          }
          const skillLadderBackdrop = document.getElementById('skill-ladder-sidebar-backdrop');
          if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
          if (!isMobileH5) {
            const curLadderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
            if (curLadderRecipeFab && curLadderRecipeFab.style) {
              curLadderRecipeFab.style.display = 'none';
              if (typeof curLadderRecipeFab.style.setProperty === 'function') curLadderRecipeFab.style.setProperty('display', 'none', 'important');
            }
          }
          if (panelWiki && panelWiki.style) {
            panelWiki.style.display = 'none';
            if (typeof panelWiki.style.setProperty === 'function') panelWiki.style.setProperty('display', 'none', 'important');
          }
          if (window.WikiDB && typeof window.WikiDB.closeLadderRecipeModal === 'function') {
            window.WikiDB.closeLadderRecipeModal();
          }
        }

        if (target === 'news' && panelNews && tabNews) {
          tabNews.classList.add('active');
          if (panelNews.style && typeof panelNews.style.removeProperty === 'function') panelNews.style.removeProperty('display');
          panelNews.style.display = 'block';
          if (typeof window.hydrateAppShells === 'function' && !document.getElementById('news-list-container')) {
            try { window.hydrateAppShells(); } catch (e) {}
          }
          if (window.NewsApp && typeof window.NewsApp.render === 'function') {
            try { window.NewsApp.render(); } catch (e) {}
          } else if (needJs) {
            const listEl = document.getElementById('news-list-container');
            if (listEl && !listEl.children.length) {
              listEl.innerHTML = `<div class="app-loading-view"><div class="app-loading-spinner"></div><div class="app-loading-text">${window.I18N?.t?.('news.loading') ?? '載入最新公告中...'}</div></div>`;
            }
          }
          if ((!panelNews.dataset || panelNews.dataset.newsPrewarmed !== '1') && window.SubtabPager && typeof window.SubtabPager.prewarmVisible === 'function') {
            if (panelNews.dataset) panelNews.dataset.newsPrewarmed = '1';
            try { window.SubtabPager.prewarmVisible(35); } catch (e) {}
          }
          syncSpaHistoryRoute('#news', options);
        } else if (target === 'box' && panelBox && tabBox) {
          if (isMobileH5 && document.body) document.body.classList.add('box-active');
          tabBox.classList.add('active');
          if (panelBox.style && typeof panelBox.style.removeProperty === 'function') panelBox.style.removeProperty('display');
          panelBox.style.display = 'block';
          if (window.CloudSync && typeof window.CloudSync.updateBoxAuthOverlay === 'function') {
            window.CloudSync.updateBoxAuthOverlay(true);
          }
          let boxSubtab = 'list';
          try {
            const storage = getStorage();
            const curHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash.replace(/^#\/?/, '') : '';
            const hashParts = curHash.split(/[/_?]/);
            if (hashParts[0] === 'box' && hashParts[1] === 'lab') {
              boxSubtab = 'lab';
            } else if (hashParts[0] === 'box' && hashParts[1] === 'list') {
              boxSubtab = 'list';
            } else {
              const savedSub = storage ? (storage.getItem('pksleep_active_box_subtab') || storage.getItem('pksleep_box_subtab')) : null;
              boxSubtab = (savedSub === 'lab') ? 'lab' : 'list';
            }
            if (storage) {
              storage.setItem('pksleep_active_box_subtab', boxSubtab);
              storage.setItem('pksleep_box_subtab', boxSubtab);
            }
          } catch (e) {}
          if (boxSubtab === 'lab') {
            if (document.body) document.body.classList.add('box-lab-active');
            if (panelBox) panelBox.classList.add('box-lab-active');
          } else {
            if (document.body) document.body.classList.remove('box-lab-active');
            if (panelBox) panelBox.classList.remove('box-lab-active');
          }
          if (boxSidebar) {
            if (boxSubtab === 'list') {
              boxSidebar.style.display = 'flex';
              const isBoxOpen = getSidebarSavedState('pksleep_box_sidebar_open', false);
              if (isBoxOpen && !isMobileH5 && window.innerWidth > 1024) {
                boxSidebar.classList.remove('collapsed');
              } else {
                boxSidebar.classList.add('collapsed');
                if (boxBackdrop) boxBackdrop.classList.remove('active');
              }
            } else {
              boxSidebar.style.display = 'none';
              boxSidebar.classList.add('collapsed');
              if (boxBackdrop) boxBackdrop.classList.remove('active');
            }
          }
          if (boxBookmarkHandle) {
            const isCollapsed = boxSidebar ? boxSidebar.classList.contains('collapsed') : true;
            if (boxSubtab === 'list' && isCollapsed) {
              boxBookmarkHandle.classList.remove('drawer-open');
              boxBookmarkHandle.style.display = 'flex';
              boxBookmarkHandle.style.opacity = '1';
              boxBookmarkHandle.style.pointerEvents = 'auto';
              boxBookmarkHandle.style.visibility = 'visible';
            } else {
              if (boxSubtab === 'list' && !isCollapsed) boxBookmarkHandle.classList.add('drawer-open');
              boxBookmarkHandle.style.display = 'none';
              boxBookmarkHandle.style.opacity = '0';
              boxBookmarkHandle.style.pointerEvents = 'none';
              boxBookmarkHandle.style.visibility = 'hidden';
            }
          }
          if (window.PokemonBoxApp && typeof window.PokemonBoxApp.ensureInitialized === 'function') {
            try { window.PokemonBoxApp.ensureInitialized(); } catch (e) {}
          }
          if (typeof window.switchBoxSubtab === 'function') {
            try { window.switchBoxSubtab(boxSubtab, { fromPager: true }); } catch (e) {}
          } else if (window.PokemonBoxApp && typeof window.PokemonBoxApp.renderBox === 'function') {
            try { window.PokemonBoxApp.renderBox(); } catch (e) {}
          }
          if ((!panelBox.dataset || panelBox.dataset.boxPrewarmed !== '1') && window.SubtabPager && typeof window.SubtabPager.prewarmVisible === 'function') {
            if (panelBox.dataset) panelBox.dataset.boxPrewarmed = '1';
            try { window.SubtabPager.prewarmVisible(35); } catch (e) {}
          }
          // 個人倉庫資料：每次切換查看時都在背景抓取最新雲端清單，並交由 diff 判斷有變更才增量更新 DOM
          if (window.CloudSync && typeof window.CloudSync.isLoggedIn === 'function' && window.CloudSync.isLoggedIn()) {
            if (typeof window.CloudSync.refreshBoxOnView === 'function') {
              try { window.CloudSync.refreshBoxOnView(); } catch (e) {}
            } else if (typeof window.CloudSync.syncNow === 'function') {
              const curBox = (window.PokemonBoxApp && typeof window.PokemonBoxApp.getUserBox === 'function') ? window.PokemonBoxApp.getUserBox() : null;
              if (!Array.isArray(curBox) || curBox.length === 0) {
                try { window.CloudSync.syncNow(false); } catch (e) {}
              }
            }
          }
          syncSpaHistoryRoute(boxSubtab === 'list' ? '#box' : `#box/${boxSubtab}`, options);
        } else if (target === 'wiki' && panelWiki && tabWiki) {
          tabWiki.classList.add('active');
          if (panelWiki.style && typeof panelWiki.style.removeProperty === 'function') panelWiki.style.removeProperty('display');
          panelWiki.style.display = 'block';
          const wikiWasInit = !!(panelWiki.dataset && panelWiki.dataset.wikiInitDone === '1' && document.getElementById('wiki-subpanel-skills'));
          if (!wikiWasInit && window.WikiDB && typeof window.WikiDB.init === 'function') {
            try { window.WikiDB.init(); } catch (e) { console.error('WikiDB.init error:', e); }
          }
          let wikiSubTab = 'skills';
          try {
            const storage = getStorage();
            const saved = storage ? storage.getItem('pksleep_active_wiki_subtab') : null;
            if (saved && VALID_WIKI_SUBTABS.includes(saved)) {
              wikiSubTab = saved;
            }
          } catch (e) {}
          const curWikiSub = (window.WikiDB && typeof window.WikiDB.getCurrentSubTab === 'function') ? window.WikiDB.getCurrentSubTab() : null;
          if (window.WikiDB && typeof window.WikiDB.switchSubTab === 'function' && curWikiSub !== wikiSubTab) {
            try { window.WikiDB.switchSubTab(wikiSubTab, { fromPager: true }); } catch (e) {}
          }
          if (!wikiWasInit && window.SubtabPager && typeof window.SubtabPager.prewarmVisible === 'function') {
            try { window.SubtabPager.prewarmVisible(35); } catch (e) {}
          }
          const isIng = wikiSubTab === 'ingredients';
          const isSkillLadder = wikiSubTab === 'skills_ladder';
          const isVal = wikiSubTab === 'values';
          if (isMobileH5) {
            if (isIng || isSkillLadder) {
              document.body.classList.add('ladder-active');
            } else {
              document.body.classList.remove('ladder-active');
            }
            document.body.classList.toggle('ing-ladder-active', isIng);
            document.body.classList.toggle('skill-ladder-active', isSkillLadder);
            if (isVal) {
              document.body.classList.add('values-active');
            } else {
              document.body.classList.remove('values-active');
            }
          }
          if (ladderSidebar) {
            if (isIng) {
              if (ladderSidebar.style && typeof ladderSidebar.style.removeProperty === 'function') ladderSidebar.style.removeProperty('display');
              ladderSidebar.style.display = 'flex';
              const isLadderOpen = getSidebarSavedState('pksleep_ladder_sidebar_open', true);
              if (isLadderOpen && !isMobileH5 && window.innerWidth > 1024) {
                ladderSidebar.classList.remove('collapsed');
              } else {
                ladderSidebar.classList.add('collapsed');
                if (ladderBackdrop) ladderBackdrop.classList.remove('active');
              }
            } else {
              ladderSidebar.style.display = 'none';
              ladderSidebar.classList.add('collapsed');
              if (ladderBackdrop) ladderBackdrop.classList.remove('active');
            }
          }
          const curLadderHandle = document.getElementById('ladder-sidebar-bookmark-handle');
          if (curLadderHandle) {
            const isCollapsed = ladderSidebar ? ladderSidebar.classList.contains('collapsed') : true;
            if (isIng && isCollapsed) {
              curLadderHandle.classList.remove('drawer-open');
              if (curLadderHandle.style && typeof curLadderHandle.style.removeProperty === 'function') curLadderHandle.style.removeProperty('display');
              curLadderHandle.style.display = 'flex';
              curLadderHandle.style.opacity = '1';
              curLadderHandle.style.pointerEvents = 'auto';
              curLadderHandle.style.visibility = 'visible';
            } else {
              curLadderHandle.classList.add('drawer-open');
              curLadderHandle.style.display = 'none';
              curLadderHandle.style.opacity = '0';
              curLadderHandle.style.pointerEvents = 'none';
              curLadderHandle.style.visibility = 'hidden';
            }
          }

          const skillLadderSidebar = document.getElementById('skill-ladder-filter-sidebar');
          const skillLadderBackdrop = document.getElementById('skill-ladder-sidebar-backdrop');
          if (skillLadderSidebar) {
            if (isSkillLadder) {
              if (skillLadderSidebar.style && typeof skillLadderSidebar.style.removeProperty === 'function') skillLadderSidebar.style.removeProperty('display');
              skillLadderSidebar.style.display = 'flex';
              const isSkillLadderOpen = getSidebarSavedState('pksleep_skill_ladder_sidebar_open', true);
              if (isSkillLadderOpen && !isMobileH5 && window.innerWidth > 1024) {
                skillLadderSidebar.classList.remove('collapsed');
              } else {
                skillLadderSidebar.classList.add('collapsed');
                if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
              }
            } else {
              skillLadderSidebar.style.display = 'none';
              skillLadderSidebar.classList.add('collapsed');
              if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
            }
          }
          const curSkillLadderHandle = document.getElementById('skill-ladder-sidebar-bookmark-handle');
          if (curSkillLadderHandle) {
            const isCollapsed = skillLadderSidebar ? skillLadderSidebar.classList.contains('collapsed') : true;
            if (isSkillLadder && isCollapsed) {
              curSkillLadderHandle.classList.remove('drawer-open');
              if (curSkillLadderHandle.style && typeof curSkillLadderHandle.style.removeProperty === 'function') curSkillLadderHandle.style.removeProperty('display');
              curSkillLadderHandle.style.display = 'flex';
              curSkillLadderHandle.style.opacity = '1';
              curSkillLadderHandle.style.pointerEvents = 'auto';
              curSkillLadderHandle.style.visibility = 'visible';
            } else {
              curSkillLadderHandle.classList.add('drawer-open');
              curSkillLadderHandle.style.display = 'none';
              curSkillLadderHandle.style.opacity = '0';
              curSkillLadderHandle.style.pointerEvents = 'none';
              curSkillLadderHandle.style.visibility = 'hidden';
            }
          }

          const curLadderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
          if (curLadderRecipeFab) {
            if (curLadderRecipeFab.style && typeof curLadderRecipeFab.style.removeProperty === 'function') curLadderRecipeFab.style.removeProperty('display');
            curLadderRecipeFab.style.display = (wikiSubTab === 'ingredients') ? 'flex' : 'none';
          }

          syncSpaHistoryRoute(wikiSubTab === 'skills' ? '#wiki' : `#wiki/${wikiSubTab}`, options);
        } else if (target === 'recipes' && panelRecipes && tabRecipes) {
          tabRecipes.classList.add('active');
          if (panelRecipes.style && typeof panelRecipes.style.removeProperty === 'function') panelRecipes.style.removeProperty('display');
          panelRecipes.style.display = 'block';
          if (recipeSidebar) {
            recipeSidebar.style.display = 'flex';
            const isRecipeOpen = getSidebarSavedState('pksleep_recipe_sidebar_open', true);
            if (isRecipeOpen && !isMobileH5 && window.innerWidth > 1024) {
              recipeSidebar.classList.remove('collapsed');
            } else {
              recipeSidebar.classList.add('collapsed');
              if (recipeBackdrop) recipeBackdrop.classList.remove('active');
            }
          }
          if (recipeBookmarkHandle) {
            const isCollapsed = recipeSidebar ? recipeSidebar.classList.contains('collapsed') : false;
            if (isCollapsed) {
              recipeBookmarkHandle.classList.remove('drawer-open');
              recipeBookmarkHandle.style.display = 'flex';
              recipeBookmarkHandle.style.opacity = '1';
              recipeBookmarkHandle.style.pointerEvents = 'auto';
              recipeBookmarkHandle.style.visibility = 'visible';
            } else {
              recipeBookmarkHandle.classList.add('drawer-open');
              recipeBookmarkHandle.style.display = 'none';
              recipeBookmarkHandle.style.opacity = '0';
              recipeBookmarkHandle.style.pointerEvents = 'none';
              recipeBookmarkHandle.style.visibility = 'hidden';
            }
          }
          if (window.RecipesApp && typeof window.RecipesApp.render === 'function') {
            try { window.RecipesApp.render(); } catch (e) {}
          }
          syncSpaHistoryRoute('#recipes', options);
        } else {
          if (isMobileH5) document.body.classList.add('pokemon-active');
          tabPokemon.classList.add('active');
          if (panelPokemon.style && typeof panelPokemon.style.removeProperty === 'function') panelPokemon.style.removeProperty('display');
          panelPokemon.style.display = 'block';
          if (filterSidebar) {
            filterSidebar.style.display = 'flex';
            const isDexOpen = getSidebarSavedState('pksleep_dex_sidebar_open', true);
            if (isDexOpen && !isMobileH5 && window.innerWidth > 1024) {
              filterSidebar.classList.remove('collapsed');
            } else {
              filterSidebar.classList.add('collapsed');
              if (backdrop) backdrop.classList.remove('active');
            }
          }
          if (bookmarkHandle) {
            const isCollapsed = filterSidebar ? filterSidebar.classList.contains('collapsed') : false;
            if (isCollapsed) {
              bookmarkHandle.classList.remove('drawer-open');
              bookmarkHandle.style.display = 'flex';
              bookmarkHandle.style.opacity = '1';
              bookmarkHandle.style.pointerEvents = 'auto';
              bookmarkHandle.style.visibility = 'visible';
            } else {
              bookmarkHandle.classList.add('drawer-open');
              bookmarkHandle.style.display = 'none';
              bookmarkHandle.style.opacity = '0';
              bookmarkHandle.style.pointerEvents = 'none';
              bookmarkHandle.style.visibility = 'hidden';
            }
          }
          const curDexLang = (window.I18N && typeof window.I18N.getLanguage === 'function' ? window.I18N.getLanguage() : '') || '';
          if (window.PokemonApp && typeof window.PokemonApp.render === 'function' && (!panelPokemon.dataset || panelPokemon.dataset.lastTabSig !== curDexLang)) {
            try { window.PokemonApp.render(); } catch (e) {}
            if (panelPokemon.dataset) panelPokemon.dataset.lastTabSig = curDexLang;
          }
          syncSpaHistoryRoute('#pokemon', options);
        }

        if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.syncAllFragments === 'function') {
          try { window.SubtabPager.syncAllFragments(); } catch (e) {}
        }
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            scrollActiveSubnavIntoView();
            if (window.SubtabPager) {
              if (typeof window.SubtabPager.syncAllFragments === 'function') {
                try { window.SubtabPager.syncAllFragments(); } catch (e) {}
              }
              if (typeof window.SubtabPager.syncAll === 'function') {
                try { window.SubtabPager.syncAll(false); } catch (e) {}
              }
            }
          });
        } else {
          scrollActiveSubnavIntoView();
          if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.syncAll === 'function') {
            try { window.SubtabPager.syncAll(false); } catch (e) {}
          }
        }
        if (typeof window.updateBackToTopVisibility === 'function') {
          window.updateBackToTopVisibility();
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(window.updateBackToTopVisibility);
          }
        }
      }

      window.switchMainTab = switchMainTab;

      tabPokemon.addEventListener('click', () => switchMainTab('pokemon'));
      tabRecipes.addEventListener('click', () => switchMainTab('recipes'));
      if (tabWiki) tabWiki.addEventListener('click', () => switchMainTab('wiki'));
      if (tabBox) tabBox.addEventListener('click', () => switchMainTab('box'));
      if (tabNews) tabNews.addEventListener('click', () => switchMainTab('news'));

      function parseSpaHash(raw) {
        const clean = (raw || '').replace(/^#\/?/, '').split('?')[0];
        if (!clean) return { main: '', sub: '' };
        const slashIdx = clean.indexOf('/');
        if (slashIdx !== -1) {
          return { main: clean.slice(0, slashIdx), sub: clean.slice(slashIdx + 1) };
        }
        const underIdx = clean.indexOf('_');
        if (underIdx !== -1) {
          return { main: clean.slice(0, underIdx), sub: clean.slice(underIdx + 1) };
        }
        return { main: clean, sub: '' };
      }

      // 監聽網址 hash 變更 (SPA 路由，HistoryRouter 啟用時由其統一接管)
      window.addEventListener('hashchange', () => {
        if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.isInitialized === 'function' && window.HistoryRouter.isInitialized()) {
          return;
        }
        const parsed = parseSpaHash(window.location.hash);
        let main = parsed.main;
        if (main === 'pokedex') main = 'pokemon';
        const sub = parsed.sub;
        if (VALID_MAIN_TABS.includes(main)) {
          const storage = getStorage();
          if (storage) {
            if (main === 'wiki' && sub && VALID_WIKI_SUBTABS.includes(sub)) {
              try { storage.setItem('pksleep_active_wiki_subtab', sub); } catch (e) {}
            } else if (main === 'box' && sub && VALID_BOX_SUBTABS.includes(sub)) {
              try { storage.setItem('pksleep_active_box_subtab', sub); } catch (e) {}
            }
          }
          switchMainTab(main);
        }
      });

      // 行動版冷啟動（App 被殺進程重開，sessionStorage 已清空）：一律重置導航堆疊並回到預設圖鑑分頁
      let isMobileColdStart = false;
      try {
        const isH5Boot = !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
        if (isH5Boot && typeof sessionStorage !== 'undefined') {
          if (!sessionStorage.getItem('pksleep_app_session_active')) {
            isMobileColdStart = true;
            sessionStorage.setItem('pksleep_app_session_active', '1');
          }
        }
      } catch (e) {}

      // 依網址 hash 或 localStorage 載入預設 tab 與子 tab（冷啟動時一律歸零至圖鑑首頁）
      const initialParsed = isMobileColdStart ? { main: '', sub: '' } : parseSpaHash(window.location.hash);
      let mainFromHash = initialParsed.main;
      if (mainFromHash === 'pokedex') mainFromHash = 'pokemon';
      const subFromHash = initialParsed.sub;

      let savedMainTab = null;
      if (!isMobileColdStart) {
        try {
          const storage = getStorage();
          if (storage) savedMainTab = storage.getItem(STORAGE_KEY_MAIN_TAB);
        } catch (e) {}
      }

      const initialTab = isMobileColdStart
        ? 'pokemon'
        : ((VALID_MAIN_TABS.includes(mainFromHash) ? mainFromHash : null)
          || (VALID_MAIN_TABS.includes(savedMainTab) ? savedMainTab : null)
          || 'pokemon');

      const storage = getStorage();
      if (storage) {
        if (isMobileColdStart) {
          try {
            storage.setItem(STORAGE_KEY_MAIN_TAB, 'pokemon');
            storage.setItem('pksleep_active_wiki_subtab', 'ingredients');
            storage.setItem('pksleep_active_box_subtab', 'list');
            storage.setItem('pksleep_box_subtab', 'list');
          } catch (e) {}
        } else if (initialTab === 'wiki' && subFromHash && VALID_WIKI_SUBTABS.includes(subFromHash)) {
          try { storage.setItem('pksleep_active_wiki_subtab', subFromHash); } catch (e) {}
        } else if (initialTab === 'box' && subFromHash && VALID_BOX_SUBTABS.includes(subFromHash)) {
          try { storage.setItem('pksleep_active_box_subtab', subFromHash); } catch (e) {}
        }
      }

      let initialRoute = `#${initialTab}`;
      if (isMobileColdStart && typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
        try { window.history.replaceState(null, '', '#pokemon'); } catch (e) {}
      }
      if (initialTab === 'wiki') {
        const initWikiSub = (subFromHash && VALID_WIKI_SUBTABS.includes(subFromHash))
          ? subFromHash
          : (storage && VALID_WIKI_SUBTABS.includes(storage.getItem('pksleep_active_wiki_subtab')) ? storage.getItem('pksleep_active_wiki_subtab') : 'skills');
        initialRoute = initWikiSub === 'skills' ? '#wiki' : `#wiki/${initWikiSub}`;
      } else if (initialTab === 'box') {
        const initBoxSub = (subFromHash && VALID_BOX_SUBTABS.includes(subFromHash))
          ? subFromHash
          : (storage && (storage.getItem('pksleep_active_box_subtab') === 'lab' || storage.getItem('pksleep_box_subtab') === 'lab') ? 'lab' : 'list');
        initialRoute = initBoxSub === 'list' ? '#box' : `#box/${initBoxSub}`;
      }

      if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.init === 'function') {
        window.HistoryRouter.init({
          initialRoute,
          onNavigate: (parsed) => {
            if (!parsed || !VALID_MAIN_TABS.includes(parsed.tab)) return;
            const st = getStorage();
            if (st) {
              if (parsed.tab === 'wiki' && parsed.sub && VALID_WIKI_SUBTABS.includes(parsed.sub)) {
                try { st.setItem('pksleep_active_wiki_subtab', parsed.sub); } catch (e) {}
              } else if (parsed.tab === 'box' && parsed.sub && VALID_BOX_SUBTABS.includes(parsed.sub)) {
                try { st.setItem('pksleep_active_box_subtab', parsed.sub); } catch (e) {}
              }
            }
            if (parsed.tab === _activeMainTab) {
              if (parsed.tab === 'wiki' && window.WikiDB && typeof window.WikiDB.switchSubTab === 'function') {
                window.WikiDB.switchSubTab(parsed.sub || 'skills');
                return;
              }
              if (parsed.tab === 'box' && typeof window.switchBoxSubtab === 'function') {
                window.switchBoxSubtab(parsed.sub || 'list');
                return;
              }
            }
            switchMainTab(parsed.tab, { fromRouter: true });
          }
        });
      }

      switchMainTab(initialTab, { isInit: true });
      scheduleIdleModulePreload();
    }

    initSpaTabs();

    const types = ['ALL', '一般', '格鬥', '飛行', '毒', '地面', '岩石', '蟲', '幽靈', '鋼', '火', '水', '草', '電', '超能力', '冰', '龍', '惡', '妖精'];
    const specialties = ['樹果', '食材', '技能'];
    let uniqueIngredients = [];
    let baseSkillCounts = {};


    const CACHE_KEY_DATA_JSON = 'pksleep_cache_data_json';
    const CACHE_KEY_DATA_JSON_TIME = 'pksleep_cache_data_json_time';

    function _getDataSyncStorage() {
      try {
        if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
        if (typeof localStorage !== 'undefined') return localStorage;
      } catch (e) {}
      return null;
    }

    function isDatasetHealthy(data) {
      if (!Array.isArray(data) || data.length < 247) return false;
      const p429 = data.find(p => p && (String(p.id) === '429' || String(p.formatted_no) === '429'));
      if (!p429 || !p429.is_final || !Array.isArray(p429.ingredients) || p429.ingredients.length === 0) {
        return false;
      }
      const p200 = data.find(p => p && (String(p.id) === '200' || String(p.formatted_no) === '200'));
      if (!p200 || !Array.isArray(p200.ingredients) || p200.ingredients.length === 0) {
        return false;
      }
      const p94 = data.find(p => p && (String(p.id) === '94' || String(p.formatted_no) === '094'));
      if (!p94 || p94.ingredient_rate === '16.10%') {
        return false;
      }
      return true;
    }

    const fetchDataWithFallback = async (...customUrls) => {
      // 1. 優先自本機快取瞬間載入 (Cache-First 0ms 秒開：IndexedDB / LocalStorage)，背景再由 manifest 檢查是否需更新
      try {
        if (typeof window !== 'undefined') {
          let cachedData = null;
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_DATA_JSON);
          } else {
            const storage = _getDataSyncStorage();
            if (storage) {
              const cachedText = storage.getItem(CACHE_KEY_DATA_JSON);
              if (cachedText) {
                cachedData = JSON.parse(cachedText);
              }
            }
          }
          if (Array.isArray(cachedData) && cachedData.length > 0) {
            if (isDatasetHealthy(cachedData)) {
              return cachedData;
            } else {
              console.warn('[Data Engine] 檢測到本地快取資料為舊版（缺少夢妖魔完整資料或耿鬼未更新），立即廢棄並強制由網路重新載入最新資料庫！');
              try {
                if (window.DataCacheManager && typeof window.DataCacheManager.invalidateCache === 'function') {
                  window.DataCacheManager.invalidateCache(CACHE_KEY_DATA_JSON, 'data.json');
                } else {
                  const storage = _getDataSyncStorage();
                  if (storage) storage.removeItem(CACHE_KEY_DATA_JSON);
                  if (window.DataCacheManager && typeof window.DataCacheManager.setFileHash === 'function') {
                    window.DataCacheManager.setFileHash('data.json', '');
                  }
                }
              } catch (e) {}
            }
          }
        }
      } catch (cacheReadErr) {}

      const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
      const defaultCandidates = [
        `${base}data/data.json`,
        `data/data.json`,
        `../data/data.json`,
        `${base}data.json`,
        `data.json`,
        `../data.json`,
        `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json`
      ];
      const rawUrls = customUrls.length > 0 ? customUrls : defaultCandidates;
      const cleanUrls = Array.from(new Set(rawUrls.filter(Boolean).map(u => u.split('?')[0])));

      const maxAttempts = 3;
      let lastErr = null;
      const manifestPromise = (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.fetchManifest === 'function')
        ? Promise.resolve(window.DataCacheManager.fetchManifest(false)).catch(() => null)
        : Promise.resolve(null);

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const uniqueUrls = attempt === 1 ? cleanUrls : cleanUrls.map(u => `${u}?t=${Date.now()}`);

        for (const url of uniqueUrls) {
          try {
            const res = await fetch(url, { cache: attempt === 1 ? 'default' : 'no-store' });
            if (res && res.ok) {
              const text = await res.text();
              const parsed = JSON.parse(text);
              if (!isDatasetHealthy(parsed)) {
                console.warn('[Data Engine] 候選來源返回之資料庫未通過健全性檢查（缺少夢妖魔或耿鬼數值為舊版），跳過此來源：', url);
                continue;
              }
              try {
                const manifest = await manifestPromise;
                const explicitHash = (manifest && manifest.files && manifest.files['data.json'] && manifest.files['data.json'].hash) || '';
                if (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.saveCachedJson === 'function') {
                  window.DataCacheManager.saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json', text, explicitHash);
                } else {
                  const storage = _getDataSyncStorage();
                  if (storage) {
                    storage.setItem(CACHE_KEY_DATA_JSON, text);
                    storage.setItem(CACHE_KEY_DATA_JSON_TIME, String(Date.now()));
                  }
                }
              } catch (e) {}
              return parsed;
            }
          } catch (e) {
            lastErr = e;
          }
        }

        // 若前次嘗試未成功，短暫退避等待後重試 (平滑跨過 GitHub Pages 部署瞬間)
        if (attempt < maxAttempts) {
          await new Promise(r => setTimeout(r, attempt * 600));
        }
      }

      // 若所有網路請求重試皆失敗，嘗試自本機快取 (IndexedDB / LocalStorage) 離線載入
      try {
        if (typeof window !== 'undefined') {
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            const cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_DATA_JSON);
            if (Array.isArray(cachedData) && cachedData.length > 0 && isDatasetHealthy(cachedData)) {
              console.warn('[Data Engine] 網路請求暫時失敗，已自動自本機離線快取載入 data.json (' + cachedData.length + ' 筆資料)');
              return cachedData;
            }
          } else {
            const storage = _getDataSyncStorage();
            if (storage) {
              const cachedText = storage.getItem(CACHE_KEY_DATA_JSON);
              if (cachedText) {
                const cachedData = JSON.parse(cachedText);
                if (Array.isArray(cachedData) && cachedData.length > 0 && isDatasetHealthy(cachedData)) {
                  console.warn('[Data Engine] 網路請求暫時失敗，已自動自本機離線快取載入 data.json (' + cachedData.length + ' 筆資料)');
                  return cachedData;
                }
              }
            }
          }
        }
      } catch (cacheErr) {
        console.warn('[Data Engine] 讀取離線快取失敗:', cacheErr);
      }

      throw lastErr || new Error('Failed to load data.json from candidate paths: ' + cleanUrls.join(', '));
    };

    function scheduleDynamicDataSync() {
      if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
      let isSyncing = false;

      async function runSyncCheck(forceManifest = false) {
        if (isSyncing) return;
        isSyncing = true;
        try {
          let remoteHash = '';
          if (window.DataCacheManager && typeof window.DataCacheManager.checkFileNeedsUpdate === 'function') {
            const isCurrentHealthy = isDatasetHealthy(allPokemons);
            const hasInMem = Array.isArray(allPokemons) && allPokemons.length > 0 && isCurrentHealthy;
            const check = await window.DataCacheManager.checkFileNeedsUpdate('data.json', CACHE_KEY_DATA_JSON, forceManifest, hasInMem);
            if (!check.needsUpdate && hasInMem) {
              return;
            }
            remoteHash = check.remoteHash || '';
          }

          const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
          const syncCandidates = [
            `${base}data/data.json?v=${remoteHash || Date.now()}`,
            `data/data.json?v=${remoteHash || Date.now()}`,
            `../data/data.json?v=${remoteHash || Date.now()}`,
            `${base}data.json?v=${remoteHash || Date.now()}`,
            `data.json?v=${remoteHash || Date.now()}`,
            `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json?t=${Date.now()}`
          ];
          const uniqueSyncUrls = Array.from(new Set(syncCandidates));
          let res = null;
          let rawText = '';
          let freshData = null;

          for (const url of uniqueSyncUrls) {
            try {
              const r = await fetch(url, { cache: 'no-cache' });
              if (r && r.ok) {
                const txt = await r.text();
                const json = JSON.parse(txt);
                if (isDatasetHealthy(json)) {
                  res = r;
                  rawText = txt;
                  freshData = json;
                  break;
                } else {
                  console.warn('[Data Engine] 同步候選網址返回資料未通過健全性檢查，跳過：', url);
                }
              }
            } catch (e) {}
          }

          if (!res || !freshData) return;

          if (window.DataCacheManager) {
            window.DataCacheManager.saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json', rawText, remoteHash);
          } else {
            const storage = _getDataSyncStorage();
            if (storage) {
              try {
                storage.setItem(CACHE_KEY_DATA_JSON, rawText);
                storage.setItem(CACHE_KEY_DATA_JSON_TIME, String(Date.now()));
              } catch (e) {}
            }
          }

          function isContentDifferent(freshList, curList) {
            if (!Array.isArray(freshList) || !Array.isArray(curList) || freshList.length !== curList.length) return true;
            for (let i = 0; i < freshList.length; i++) {
              const a = freshList[i], b = curList[i];
              if (a === b) continue;
              if (!a || !b) return true;
              const keysA = Object.keys(a), keysB = Object.keys(b);
              if (keysA.length !== keysB.length) return true;
              for (let k = 0; k < keysA.length; k++) {
                const key = keysA[k];
                const va = a[key], vb = b[key];
                if (va === vb) continue;
                if (Array.isArray(va) && Array.isArray(vb)) {
                  if (va.length !== vb.length) return true;
                  for (let j = 0; j < va.length; j++) {
                    const ea = va[j], eb = vb[j];
                    if (ea === eb) continue;
                    if (!ea || !eb || typeof ea !== 'object' || typeof eb !== 'object') return true;
                    const ekA = Object.keys(ea), ekB = Object.keys(eb);
                    if (ekA.length !== ekB.length) return true;
                    for (let m = 0; m < ekA.length; m++) {
                      if (ea[ekA[m]] !== eb[ekA[m]]) return true;
                    }
                  }
                } else {
                  return true;
                }
              }
            }
            return false;
          }

          const currentLen = Array.isArray(allPokemons) ? allPokemons.length : 0;
          const isDifferent = currentLen > 0 ? isContentDifferent(freshData, allPokemons) : true;

          if (isDifferent || !currentLen) {
            console.log(`[Data Engine] 動態連線取得最新寶可夢資料庫 (${freshData.length} 筆)，正在原地更新...`);
            allPokemons = freshData;
            window.allPokemons = freshData;

            if (PokemonApp && typeof PokemonApp.init === 'function') {
              PokemonApp.init(freshData);
            }
            if (typeof initFilters === 'function') {
              initFilters();
            }
            if (typeof renderUI === 'function') {
              renderUI();
            }
            if (window.initUserBox) {
              window.initUserBox(freshData);
            }
            window.dispatchEvent(new CustomEvent('pokemon-data-updated', { detail: freshData }));
          }
        } catch (err) {
          // 靜默處理網路連線異常
        } finally {
          isSyncing = false;
        }
      }

      // 網頁執行後透過輕量級 manifest.json 單次檢查雜湊是否變更
      setTimeout(() => runSyncCheck(true), 1500);
      // 每 30 分鐘定期背景檢查 manifest
      setInterval(() => runSyncCheck(false), 30 * 60 * 1000);
    }

    fetchDataWithFallback(
      (typeof window !== 'undefined' && window.__DATA_BASE_PATH__ ? window.__DATA_BASE_PATH__ : '') + `data/data.json`,
      `data/data.json`,
      `../data/data.json`,
      `data.json`,
      `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json`
    )
      .then(data => {
        allPokemons = data;
        window.allPokemons = data;
        PokemonApp.init(data);
        initFilters();
        renderUI();
        if (window.initUserBox) {
          window.initUserBox(data);
        }
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent('pokemon-data-updated', { detail: data }));
        }
        scheduleDynamicDataSync();
      })
      .catch(err => {
        console.error('Error loading data.json:', err);
        if (typeof window.__renderInPlaceError === 'function') {
          window.__renderInPlaceError('content-area', window.I18N?.t?.('dex.ui_db_load_failed') ?? 'dex.ui_db_load_failed', err);
        } else if (contentArea) {
          const safeMsg = (window.DOMUtils && typeof window.DOMUtils.escapeHtml === 'function')
            ? window.DOMUtils.escapeHtml(err.message)
            : String(err.message).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          contentArea.innerHTML = `<div style="text-align:center; padding: 40px; color: #ef4444;">${window.I18N?.t?.('dex.ui_data_json_load_err') ?? 'dex.ui_data_json_load_err'}${safeMsg}</div>`;
        }
      });

    function renderTypeButtons() {
      if (!typeFilterContainer) return;
      typeFilterContainer.innerHTML = types.map(t => {
        const isActive = t === 'ALL' ? selectedTypes.size === 0 : selectedTypes.has(t);
        const label = t === 'ALL'
          ? (window.I18N?.t?.('dex.ui_all_types') ?? 'dex.ui_all_types')
          : (window.I18N ? window.I18N.getTypeName(t) : t);
        return `<button type="button" class="tag-btn ${isActive ? 'active' : ''}" data-type="${t}">${label}</button>`;
      }).join('');
    }

    function renderSpecialtyButtons() {
      if (!specialtyFilterContainer) return;
      specialtyFilterContainer.innerHTML = specialties.map(s => {
        const isActive = selectedSpecialties.has(s);
        const label = window.I18N ? window.I18N.getSpecialtyName(s) : s;
        return `<button type="button" class="tag-btn ${isActive ? 'active' : ''}" data-specialty="${s}">${label}</button>`;
      }).join('');
    }

    function _resolveFilterIcon(raw) {
      if (!raw) return '';
      return (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(raw)
        : raw;
    }

    function renderBerryButtons() {
      if (!berryFilterContainer) return;
      const sortedBerries = _sortPokedexBerriesByEnergyAsc(BERRY_DATA);
      berryFilterContainer.innerHTML = sortedBerries.map(b => {
        const isActive = selectedBerries.has(b.name);
        const berryName = window.I18N ? window.I18N.getBerryName(b.name) : b.name;
        const typeName = window.I18N ? window.I18N.getTypeName(b.type) : b.type;
        const iconUrl = _resolveFilterIcon(b.icon);
        return `
          <button type="button" class="subfilter-icon-btn ${isActive ? 'active' : ''}" data-berry="${b.name}" title="${berryName} (${typeName})" aria-label="${berryName}">
            ${iconUrl ? `<img src="${iconUrl}" data-orig="${b.icon}" class="subfilter-icon-img" width="22" height="22" alt="${berryName}" loading="lazy" decoding="async">` : ''}
          </button>
        `;
      }).join('');

      if (clearBerriesBtn) {
        clearBerriesBtn.style.display = selectedBerries.size > 0 ? 'inline-block' : 'none';
      }
    }

    function renderIngredientButtons() {
      if (!ingredientFilterContainer) return;
      const sortedIngredients = _sortPokedexIngredientsByEnergyAsc(uniqueIngredients);
      ingredientFilterContainer.innerHTML = sortedIngredients.map(ing => {
        const isActive = selectedIngredients.has(ing.name);
        const ingName = window.I18N ? window.I18N.getIngredientName(ing.name) : ing.name;
        const iconUrl = _resolveFilterIcon(ing.icon);
        return `
          <button type="button" class="subfilter-icon-btn ${isActive ? 'active' : ''}" data-ing="${ing.name}" title="${ingName}" aria-label="${ingName}">
            ${iconUrl ? `<img src="${iconUrl}" data-orig="${ing.icon}" class="subfilter-icon-img" width="22" height="22" alt="${ingName}" loading="lazy" decoding="async">` : ''}
          </button>
        `;
      }).join('');

      if (clearIngredientsBtn) {
        clearIngredientsBtn.style.display = selectedIngredients.size > 0 ? 'inline-block' : 'none';
      }
    }

    function renderSkillButtons() {
      if (!skillFilterContainer) return;
      skillFilterContainer.innerHTML = BASE_SKILLS.map(skillItem => {
        const isActive = selectedSkills.has(skillItem.key);
        const label = window.I18N?.pick?.({ 'zh-TW': skillItem.label, 'en-US': skillItem.label_en || skillItem.label }) ?? skillItem.label;
        const fullTitle = window.I18N?.getMainSkillName?.(skillItem.key) ?? skillItem.label;
        return `
          <button type="button" class="subfilter-skill-btn ${isActive ? 'active' : ''}" data-skill="${skillItem.key}" title="${fullTitle}">
            <span class="subfilter-skill-name">${label}</span>
          </button>
        `;
      }).join('');

      if (clearSkillsBtn) {
        clearSkillsBtn.style.display = selectedSkills.size > 0 ? 'inline-block' : 'none';
      }
    }

    function updateSubfilterVisibility() {
      if (subfilterBerryGroup) subfilterBerryGroup.style.display = 'flex';
      if (subfilterIngredientGroup) subfilterIngredientGroup.style.display = 'flex';
      if (subfilterSkillGroup) subfilterSkillGroup.style.display = 'flex';
    }

    function initFilters() {
      // 從資料庫動態收集所有食材與其圖示
      const uniqueIngredientsMap = new Map();
      allPokemons.forEach(p => {
        if (p.ingredients) {
          p.ingredients.forEach(ing => {
            if (ing.name && !uniqueIngredientsMap.has(ing.name)) {
              uniqueIngredientsMap.set(ing.name, ing.icon || '');
            }
          });
        }
      });
      uniqueIngredients = _sortPokedexIngredientsByEnergyAsc(Array.from(uniqueIngredientsMap.entries()).map(([name, icon]) => ({ name, icon })));
      PokemonApp.uniqueIngredients = uniqueIngredients;
      if (typeof window !== 'undefined') window.uniqueIngredients = uniqueIngredients;

      renderTypeButtons();
      renderSpecialtyButtons();
      renderBerryButtons();
      renderIngredientButtons();
      renderSkillButtons();
      updateSubfilterVisibility();

      if (PokemonApp._filtersEventsBound) return;
      PokemonApp._filtersEventsBound = true;

      if (typeFilterContainer) {
        typeFilterContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('.tag-btn');
          if (!btn) return;
          const type = btn.getAttribute('data-type');
          if (type === 'ALL') {
            selectedTypes.clear();
          } else {
            if (selectedTypes.has(type)) {
              selectedTypes.delete(type);
            } else {
              selectedTypes.add(type);
            }
          }
          renderTypeButtons();
          renderUI();
        });
      }

      specialtyFilterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.tag-btn');
        if (!btn) return;
        const specialty = btn.getAttribute('data-specialty');
        if (!specialty) return;
        if (selectedSpecialties.has(specialty)) {
          selectedSpecialties.delete(specialty);
        } else {
          selectedSpecialties.add(specialty);
        }
        renderSpecialtyButtons();
        updateSubfilterVisibility();
        renderUI();
      });

      // 樹果細節點擊
      if (berryFilterContainer) {
        berryFilterContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('.subfilter-icon-btn, .subfilter-tag-btn');
          if (!btn) return;
          const berry = btn.getAttribute('data-berry');
          if (!berry) return;
          if (selectedBerries.has(berry)) {
            selectedBerries.delete(berry);
          } else {
            selectedBerries.add(berry);
          }
          renderBerryButtons();
          renderUI();
        });
      }

      // 食材細節點擊
      if (ingredientFilterContainer) {
        ingredientFilterContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('.subfilter-icon-btn, .subfilter-tag-btn');
          if (!btn) return;
          const ing = btn.getAttribute('data-ing');
          if (!ing) return;
          if (selectedIngredients.has(ing)) {
            selectedIngredients.delete(ing);
          } else {
            selectedIngredients.add(ing);
          }
          renderIngredientButtons();
          renderUI();
        });
      }

      // 技能細節點擊
      if (skillFilterContainer) {
        skillFilterContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('.subfilter-skill-btn, .subfilter-tag-btn');
          if (!btn) return;
          const skill = btn.getAttribute('data-skill');
          if (!skill) return;
          if (selectedSkills.has(skill)) {
            selectedSkills.delete(skill);
          } else {
            selectedSkills.add(skill);
          }
          renderSkillButtons();
          renderUI();
        });
      }

      // 清空按鈕
      if (clearBerriesBtn) {
        clearBerriesBtn.addEventListener('click', () => {
          selectedBerries.clear();
          renderBerryButtons();
          updateSubfilterVisibility();
          renderUI();
        });
      }

      if (clearIngredientsBtn) {
        clearIngredientsBtn.addEventListener('click', () => {
          selectedIngredients.clear();
          renderIngredientButtons();
          updateSubfilterVisibility();
          renderUI();
        });
      }

      if (clearSkillsBtn) {
        clearSkillsBtn.addEventListener('click', () => {
          selectedSkills.clear();
          renderSkillButtons();
          updateSubfilterVisibility();
          renderUI();
        });
      }

      // 側邊欄「全部重設」按鈕
      const sidebarResetAllBtn = document.getElementById('sidebar-reset-all-btn');
      if (sidebarResetAllBtn) {
        sidebarResetAllBtn.addEventListener('click', () => {
          selectedSpecialties.clear();
          selectedBerries.clear();
          selectedIngredients.clear();
          selectedSkills.clear();
          if (showNoToggle) showNoToggle.checked = false;
          showNo = false;
          PokemonApp.showNo = false;
          renderSpecialtyButtons();
          renderBerryButtons();
          renderIngredientButtons();
          renderSkillButtons();
          updateSubfilterVisibility();
          renderUI();
        });
      }

      const pokemonSearchClear = document.getElementById('pokemon-search-clear');
      if (searchInput) {
        const updatePkmClear = () => {
          if (typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
            window.updateSearchInputHighlight(searchInput, pokemonSearchClear);
          } else if (pokemonSearchClear) {
            pokemonSearchClear.style.display = searchInput.value.trim() ? 'flex' : 'none';
          }
        };

        let pkmSearchTimer = null;
        searchInput.addEventListener('input', (e) => {
          currentSearch = e.target.value.trim().toLowerCase();
          updatePkmClear();
          if (pkmSearchTimer) clearTimeout(pkmSearchTimer);
          pkmSearchTimer = setTimeout(() => {
            pkmSearchTimer = null;
            renderUI();
          }, 90);
        });

        if (pokemonSearchClear) {
          pokemonSearchClear.addEventListener('click', () => {
            if (pkmSearchTimer) { clearTimeout(pkmSearchTimer); pkmSearchTimer = null; }
            searchInput.value = '';
            currentSearch = '';
            updatePkmClear();
            searchInput.focus();
            renderUI();
          });
        }
      }

      if (toggleGridBtn) {
        toggleGridBtn.addEventListener('click', () => {
          viewMode = 'grid';
          toggleGridBtn.classList.add('active');
          if (toggleTableBtn) toggleTableBtn.classList.remove('active');
          renderUI();
        });
      }

      if (toggleTableBtn) {
        toggleTableBtn.addEventListener('click', () => {
          viewMode = 'table';
          toggleTableBtn.classList.add('active');
          if (toggleGridBtn) toggleGridBtn.classList.remove('active');
          renderUI();
        });
      }

      if (finalEvoToggle) {
        finalEvoToggle.addEventListener('change', (e) => {
          onlyFinal = e.target.checked;
          PokemonApp.onlyFinal = onlyFinal;
          renderUI();
        });
      }

      if (initialIngToggle) {
        initialIngToggle.addEventListener('change', (e) => {
          onlyInitialIng = e.target.checked;
          PokemonApp.onlyInitialIng = onlyInitialIng;
          renderUI();
        });
      }

      if (showNoToggle) {
        showNoToggle.addEventListener('change', (e) => {
          showNo = e.target.checked;
          PokemonApp.showNo = showNo;
          renderUI();
        });
      }

      //  左側抽屜式側邊欄展開與收合控制 (Left Sliding Sidebar Controller)
      const sidebar = document.getElementById('pokemon-filter-sidebar');
      const bookmarkHandle = document.getElementById('sidebar-bookmark-handle');
      const closeBtn = document.getElementById('sidebar-close-btn');
      const backdrop = document.getElementById('sidebar-backdrop');
      const bookmarkBadge = document.getElementById('sidebar-bookmark-badge');

      function updateActiveFilterBadge() {
        let count = 0;
        if (selectedSpecialties && selectedSpecialties.size > 0) count += 1;
        if (selectedBerries && selectedBerries.size > 0) count += 1;
        if (selectedIngredients && selectedIngredients.size > 0) count += 1;
        if (selectedSkills && selectedSkills.size > 0) count += 1;
        if (onlyInitialIng) count += 1;
        
        if (bookmarkBadge) {
          if (count > 0) {
            bookmarkBadge.textContent = count;
            bookmarkBadge.style.display = 'inline-flex';
          } else {
            bookmarkBadge.style.display = 'none';
          }
        }
      }

      const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');

      function toggleSidebar(forceState) {
        if (!sidebar) return;
        const isCurrentlyCollapsed = sidebar.classList.contains('collapsed');
        const shouldCollapse = forceState !== undefined ? !forceState : !isCurrentlyCollapsed;

        if (shouldCollapse) {
          sidebar.classList.add('collapsed');
          if (backdrop) backdrop.classList.remove('active');
          if (bookmarkHandle) {
            bookmarkHandle.classList.remove('drawer-open');
            bookmarkHandle.setAttribute('aria-expanded', 'false');
            bookmarkHandle.title = window.I18N?.t?.('dex.ui_expand_filter_sidebar') ?? 'dex.ui_expand_filter_sidebar';
            bookmarkHandle.style.opacity = '1';
            bookmarkHandle.style.pointerEvents = 'auto';
            bookmarkHandle.style.display = 'flex';
            bookmarkHandle.style.visibility = 'visible';
          }
          setSidebarSavedState('pksleep_dex_sidebar_open', false);
        } else {
          if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(sidebar);
          sidebar.classList.remove('collapsed');
          if (window.innerWidth <= 1024 && backdrop) {
            backdrop.classList.add('active');
          }
          if (bookmarkHandle) {
            bookmarkHandle.classList.add('drawer-open');
            bookmarkHandle.setAttribute('aria-expanded', 'true');
            bookmarkHandle.title = window.I18N?.t?.('dex.ui_collapse_filter_sidebar') ?? 'dex.ui_collapse_filter_sidebar';
            bookmarkHandle.style.opacity = '0';
            bookmarkHandle.style.pointerEvents = 'none';
            bookmarkHandle.style.display = 'none';
            bookmarkHandle.style.visibility = 'hidden';
          }
          setSidebarSavedState('pksleep_dex_sidebar_open', true);
        }
        if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
      }
      window.toggleSidebar = toggleSidebar;
      PokemonApp.toggleSidebar = toggleSidebar;

      // 依暫存狀態初始化側邊欄展開/收合
      const initialDexOpen = getSidebarSavedState('pksleep_dex_sidebar_open', true);
      if (sidebar) {
        if (initialDexOpen) {
          sidebar.classList.remove('collapsed');
          if (bookmarkHandle) {
            bookmarkHandle.classList.add('drawer-open');
            bookmarkHandle.setAttribute('aria-expanded', 'true');
            bookmarkHandle.style.display = 'none';
            bookmarkHandle.style.opacity = '0';
            bookmarkHandle.style.pointerEvents = 'none';
            bookmarkHandle.style.visibility = 'hidden';
          }
          if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(sidebar);
          if (window.innerWidth <= 1024 && backdrop) backdrop.classList.add('active');
        } else {
          sidebar.classList.add('collapsed');
          if (bookmarkHandle) {
            bookmarkHandle.classList.remove('drawer-open');
            bookmarkHandle.setAttribute('aria-expanded', 'false');
            bookmarkHandle.style.display = 'flex';
            bookmarkHandle.style.opacity = '1';
            bookmarkHandle.style.pointerEvents = 'auto';
            bookmarkHandle.style.visibility = 'visible';
          }
        }
      }

      if (bookmarkHandle) {
        if (typeof makeFloatingDraggable === 'function' && isMobileH5) {
          makeFloatingDraggable(bookmarkHandle, () => toggleSidebar());
        } else {
          bookmarkHandle.addEventListener('click', () => toggleSidebar());
        }
      }
      if (closeBtn) {
        closeBtn.addEventListener('click', () => toggleSidebar(false));
      }

      // 遮罩層專屬事件消費器 (Backdrop Event Consumer - 徹底阻斷穿透至底層元件)
      function bindBackdropDismiss(backdropEl, closeFn) {
        if (!backdropEl || backdropEl._hasDismissBound) return;
        backdropEl._hasDismissBound = true;

        backdropEl.addEventListener('touchstart', (e) => {
          e.stopPropagation();
        }, { passive: false });

        backdropEl.addEventListener('touchend', (e) => {
          e.preventDefault();
          e.stopPropagation();
          closeFn();
        }, { passive: false });

        backdropEl.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          closeFn();
        });
      }
      window.bindBackdropDismiss = bindBackdropDismiss;

      if (backdrop) {
        bindBackdropDismiss(backdrop, () => toggleSidebar(false));
      }

      // 手勢右滑收合控制 (Swipe Right to Close Sidebar Helper - 支援全組件區域右滑且不干擾點選與滑桿)
      function bindSidebarSwipeRightToClose(sidebarEl, closeFn) {
        if (!sidebarEl || sidebarEl._hasSwipeRightListener) return;
        sidebarEl._hasSwipeRightListener = true;

        let startX = 0;
        let startY = 0;
        let startTime = 0;
        let isIgnored = false;

        sidebarEl.addEventListener('touchstart', (e) => {
          if (!e.touches || !e.touches[0]) return;
          const touch = e.touches[0];
          startX = touch.clientX;
          startY = touch.clientY;
          startTime = Date.now();
          isIgnored = false;

          const target = e.target;
          // 僅排除水平滑桿本體操作（防止拖動數值滑桿時誤觸收合）
          if (target && target.tagName === 'INPUT' && (target.type === 'range' || target.classList.contains('rf-slider'))) {
            isIgnored = true;
            return;
          }

          // 若觸控點在右側邊緣滾動條區域（距右邊框 24px 內），視為滾動條操作，不觸發收合
          const sidebarRect = sidebarEl.getBoundingClientRect();
          if (touch.clientX > sidebarRect.right - 24) {
            isIgnored = true;
            return;
          }
        }, { passive: true });

        sidebarEl.addEventListener('touchmove', (e) => {
          if (isIgnored || !e.touches || !e.touches[0]) return;
          const currentX = e.touches[0].clientX;
          const currentY = e.touches[0].clientY;
          const deltaX = currentX - startX;
          const deltaY = currentY - startY;

          // 若主要為縱向上下滑動瀏覽列表（縱向位移大於橫向且 > 8px），立即忽略本輪收合手勢，保證正常縱向滾動流暢
          if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 8) {
            isIgnored = true;
          }
        }, { passive: true });

        sidebarEl.addEventListener('touchend', (e) => {
          if (isIgnored || !e.changedTouches || !e.changedTouches[0]) return;
          const endX = e.changedTouches[0].clientX;
          const endY = e.changedTouches[0].clientY;
          const diffX = endX - startX;
          const diffY = endY - startY;
          const elapsed = Date.now() - startTime;

          // 判定向右橫向滑動收合（位移 >= 45px、橫向位移大於縱向位移的 1.2 倍、時間 < 800ms）
          if (diffX >= 45 && diffX > Math.abs(diffY) * 1.2 && elapsed < 800) {
            if (!sidebarEl.classList.contains('collapsed')) {
              closeFn();
            }
          }
        }, { passive: true });
      }
      window.bindSidebarSwipeRightToClose = bindSidebarSwipeRightToClose;

      if (sidebar) {
        bindSidebarSwipeRightToClose(sidebar, () => toggleSidebar(false));
      }

      function _safeReadStorage(key, fallback) {
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            const v = window.localStorage.getItem(key);
            return v !== null ? v : fallback;
          }
          if (typeof localStorage !== 'undefined') {
            const v = localStorage.getItem(key);
            return v !== null ? v : fallback;
          }
        } catch (e) {}
        return fallback;
      }

      function _getActiveWikiSubtabForDrawer() {
        if (typeof window !== 'undefined' && window.WikiDB && typeof window.WikiDB.getCurrentSubTab === 'function') {
          const live = window.WikiDB.getCurrentSubTab();
          if (live) return live;
        }
        const rawHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash.replace(/^#\/?/, '').split('?')[0] : '';
        const slashIdx = rawHash.indexOf('/');
        if (slashIdx !== -1 && rawHash.slice(0, slashIdx) === 'wiki') {
          return rawHash.slice(slashIdx + 1);
        }
        return _safeReadStorage('pksleep_active_wiki_subtab', 'skills') || 'skills';
      }

      function _resolveActiveMainTabForDrawer() {
        const rawHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash.replace(/^#\/?/, '').split('?')[0] : '';
        if (rawHash) {
          const seg = rawHash.split(/[/_]/)[0];
          if (seg === 'pokedex') return 'pokemon';
          if (seg) return seg;
        }
        if (typeof document !== 'undefined' && document.querySelector) {
          const activeDock = document.querySelector('.dock-tab.active[data-tab]');
          if (activeDock) {
            const tab = activeDock.getAttribute('data-tab');
            if (tab) return tab;
          }
        }
        return _safeReadStorage('pksleep_active_main_tab', 'pokemon') || 'pokemon';
      }

      function closeMobileDrawer() {
        if (typeof window.toggleRecipeSidebar === 'function') {
          window.toggleRecipeSidebar(false);
        }
        if (typeof window.closeLadderSidebar === 'function') {
          window.closeLadderSidebar();
        }
        if (typeof window.toggleSidebar === 'function') {
          window.toggleSidebar(false);
        }
        if (typeof window.toggleBoxSidebar === 'function') {
          window.toggleBoxSidebar(false);
        }
        if (typeof window.closeSkillLadderSidebar === 'function') {
          window.closeSkillLadderSidebar();
        }
        document.querySelectorAll('.pokemon-filter-sidebar, .recipe-filter-sidebar, .box-filter-sidebar, .ladder-fixed-sidebar, .skill-ladder-filter-sidebar').forEach(sb => {
          sb.classList.add('collapsed');
        });
        document.querySelectorAll('.sidebar-backdrop').forEach(bd => bd.classList.remove('active'));
        const rawHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash.replace(/^#\/?/, '').split('?')[0] : '';
        const curMainTab = _resolveActiveMainTabForDrawer();
        const isPoke = curMainTab === 'pokemon' || curMainTab === '';
        const isRecipe = curMainTab === 'recipes';
        const isWiki = curMainTab === 'wiki';
        const isBox = curMainTab === 'box';

        const wikiSubtab = _getActiveWikiSubtabForDrawer();
        const isIngredientSubtab = isWiki && wikiSubtab === 'ingredients';
        const isSkillLadderSubtab = isWiki && wikiSubtab === 'skills_ladder';

        const f1 = document.getElementById('sidebar-bookmark-handle');
        const f2 = document.getElementById('recipe-sidebar-bookmark-handle');
        const f3 = document.getElementById('ladder-sidebar-bookmark-handle');
        const f4 = document.getElementById('box-sidebar-bookmark-handle');
        const f5 = document.getElementById('skill-ladder-sidebar-bookmark-handle');
        const fRecipeHighlight = document.getElementById('ladder-recipe-highlight-fab');

        const syncFab = (el, show) => {
          if (!el) return;
          el.classList.toggle('drawer-open', !show);
          if (show && el.style && typeof el.style.removeProperty === 'function') el.style.removeProperty('display');
          el.style.opacity = show ? '1' : '0';
          el.style.pointerEvents = show ? 'auto' : 'none';
          el.style.display = show ? 'flex' : 'none';
          el.style.visibility = show ? 'visible' : 'hidden';
        };

        syncFab(f1, isPoke);
        syncFab(f2, isRecipe);
        syncFab(f3, isIngredientSubtab);
        const isLabSubtab = rawHash.includes('/lab') || _safeReadStorage('pksleep_active_box_subtab', '') === 'lab';
        syncFab(f4, isBox && !isLabSubtab);
        syncFab(f5, isSkillLadderSubtab);
        if (fRecipeHighlight && fRecipeHighlight.style) {
          fRecipeHighlight.classList.toggle('drawer-open', !isIngredientSubtab);
          if (isIngredientSubtab && typeof fRecipeHighlight.style.removeProperty === 'function') {
            fRecipeHighlight.style.removeProperty('display');
          }
          fRecipeHighlight.style.display = isIngredientSubtab ? 'flex' : 'none';
        }
        if (typeof window.syncOverlayOpenState === 'function') {
          window.syncOverlayOpenState();
        }
      }
      window.closeMobileDrawer = closeMobileDrawer;

      // 全域防護：點擊遮罩層 (sidebar-backdrop) 時優雅收合側邊欄並消費事件
      document.addEventListener('touchend', (e) => {
        const target = e.target;
        if (target && target.classList && target.classList.contains('sidebar-backdrop')) {
          e.preventDefault();
          e.stopPropagation();
          closeMobileDrawer();
        }
      }, { passive: false });

      function syncDesktopSidebarMetrics() {
        if (typeof document === 'undefined' || !document.documentElement) return;
        const root = document.documentElement;
        const isMobileH5 = !!(document.body && document.body.classList.contains('mobile-h5-app'));
        const vw = root.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 0);
        if (isMobileH5 || vw < 1025) {
          root.style.removeProperty('--desktop-sidebar-w');
          root.style.removeProperty('--sidebar-font-scale');
          root.style.removeProperty('--sidebar-icon-size');
          root.style.removeProperty('--sidebar-pad-x');
          root.style.removeProperty('--sidebar-gap');
          root.removeAttribute('data-sidebar-density');
          return;
        }
        const mainWidth = Math.min(1200, vw * 0.92);
        let leftVisualEdge = (vw - mainWidth) / 2 + 16;
        const selectors = [
          '#panel-pokemon .pokemon-main-content .controls-container',
          '#panel-recipes .recipe-main-content .controls-container',
          '#panel-box .box-main-content .controls-container',
          '#panel-wiki .wiki-main-container'
        ];
        for (let i = 0; i < selectors.length; i++) {
          const el = document.querySelector(selectors[i]);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.left >= 0) {
            const padL = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
            leftVisualEdge = rect.left + padL;
            break;
          }
        }
        const MIN_W = 156;
        const MAX_W = 240;
        const availableLeft = Math.floor(leftVisualEdge - 8);
        const sidebarW = Math.max(MIN_W, Math.min(MAX_W, availableLeft));
        const ratio = (sidebarW - MIN_W) / (MAX_W - MIN_W);
        const fontScale = Number((0.80 + 0.20 * ratio).toFixed(3));
        const iconSize = Math.round(15 + 7 * ratio);
        const padX = Math.round(6 + 4 * ratio);
        const gap = Math.round(2 + 2 * ratio);
        const density = sidebarW >= 232 ? 'normal' : (sidebarW >= 188 ? 'compact' : 'tight');
        root.style.setProperty('--desktop-sidebar-w', `${sidebarW}px`);
        root.style.setProperty('--sidebar-font-scale', String(fontScale));
        root.style.setProperty('--sidebar-icon-size', `${iconSize}px`);
        root.style.setProperty('--sidebar-pad-x', `${padX}px`);
        root.style.setProperty('--sidebar-gap', `${gap}px`);
        root.setAttribute('data-sidebar-density', density);
      }
      window.syncDesktopSidebarMetrics = syncDesktopSidebarMetrics;
      syncDesktopSidebarMetrics();

      window.addEventListener('resize', () => {
        syncDesktopSidebarMetrics();
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        if (!isMobileH5 && window.innerWidth > 980) return;
        const f3 = document.getElementById('ladder-sidebar-bookmark-handle');
        const f5 = document.getElementById('skill-ladder-sidebar-bookmark-handle');
        const curMainTab = _resolveActiveMainTabForDrawer();
        const isWiki = curMainTab === 'wiki';
        const wikiSubtab = _getActiveWikiSubtabForDrawer();
        const isIngredientSubtab = isWiki && wikiSubtab === 'ingredients';
        const isSkillLadderSubtab = isWiki && wikiSubtab === 'skills_ladder';
        const hasActiveDrawer = document.querySelector('.pokemon-filter-sidebar:not(.collapsed), .recipe-filter-sidebar:not(.collapsed), .box-filter-sidebar:not(.collapsed), .ladder-fixed-sidebar:not(.collapsed), .skill-ladder-filter-sidebar:not(.collapsed)');
        if (!hasActiveDrawer) {
          if (f5) {
            f5.classList.toggle('drawer-open', !isSkillLadderSubtab);
            if (isSkillLadderSubtab && f5.style && typeof f5.style.removeProperty === 'function') f5.style.removeProperty('display');
            f5.style.display = isSkillLadderSubtab ? 'flex' : 'none';
            f5.style.opacity = isSkillLadderSubtab ? '1' : '0';
            f5.style.pointerEvents = isSkillLadderSubtab ? 'auto' : 'none';
            f5.style.visibility = isSkillLadderSubtab ? 'visible' : 'hidden';
          }
          if (f3) {
            f3.classList.toggle('drawer-open', !isIngredientSubtab);
            if (isIngredientSubtab && f3.style && typeof f3.style.removeProperty === 'function') f3.style.removeProperty('display');
            f3.style.display = isIngredientSubtab ? 'flex' : 'none';
            f3.style.opacity = isIngredientSubtab ? '1' : '0';
            f3.style.pointerEvents = isIngredientSubtab ? 'auto' : 'none';
            f3.style.visibility = isIngredientSubtab ? 'visible' : 'hidden';
          }
        }
      }, { passive: true });

      window.updateActiveFilterBadge = updateActiveFilterBadge;
    }


    function initSkillTooltips() {
      let isRecentTouch = false;
      let touchResetTimer = null;
      let touchStartX = 0;
      let touchStartY = 0;
      let touchStartTime = 0;
      let didHandleTouchTap = false;

      // 1. 觸控開始 (Capture 捕獲：若點選外部立即關閉浮窗，並記錄觸控起點)
      const onTouchStart = (e) => {
        isRecentTouch = true;
        didHandleTouchTap = false;
        if (touchResetTimer) clearTimeout(touchResetTimer);
        if (e.touches && e.touches[0]) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchStartTime = Date.now();
        }

        // 若當前有任何浮窗顯示中，檢查觸控目標是否在浮窗或觸發按鈕內
        if (isAnyFloatingTooltipVisible()) {
          hasAnyFloatingTooltipOpen = true;
          if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
          const target = e.target;
          const isInsideTooltip = target && target.closest && target.closest(
            '.global-skill-tooltip, .pokedex-energy-help-bubble, .ladder-energy-help-bubble, .ladder-skill-tooltip-bubble, .island-sleep-hover-tooltip, .ladder-node-tooltip'
          );
          const isTriggerBtn = target && target.closest && target.closest(
            '.pot-expansion-help-btn, .pokedex-formula-help-btn, .ladder-formula-help-btn, .ladder-help-icon-btn, .special-skill-badge, .ladder-node'
          );
          // 若點選的是其他任何非浮窗且非觸發按鈕的區域，立即關閉浮窗
          if (!isInsideTooltip && !isTriggerBtn) {
            dismissAllFloatingTooltips();
          }
        }
      };

      document.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });

      // 2. 觸控釋放 (輕觸手勢開關浮窗)
      document.addEventListener('touchend', (e) => {
        if (touchResetTimer) clearTimeout(touchResetTimer);
        touchResetTimer = setTimeout(() => {
          isRecentTouch = false;
        }, 350);

        if (e.changedTouches && e.changedTouches[0]) {
          const dx = Math.abs(e.changedTouches[0].clientX - touchStartX);
          const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
          const dt = Date.now() - touchStartTime;

          // 輕觸手勢判定 (位移極小且釋放迅速，代表點選觸發)
          if (dx < 10 && dy < 10 && dt < 450) {
            const ladderNode = e.target.closest('.ladder-node');
            if (ladderNode) {
              if (e.target.closest('.ladder-node-tooltip')) {
                return;
              }
              didHandleTouchTap = true;
              if (e.cancelable) e.preventDefault();
              const wasActive = ladderNode.classList.contains('tooltip-active');
              dismissAllFloatingTooltips();
              if (!wasActive) {
                ladderNode.classList.add('tooltip-active');
                markLadderGroupSelected(ladderNode);
                const trackRow = ladderNode.closest('.ladder-track-row, .ladder-tail-track-row');
                if (trackRow) trackRow.classList.add('has-active-tooltip');
                const tailContainer = ladderNode.closest('.ladder-tail-standalone-container');
                if (tailContainer) tailContainer.classList.add('has-active-tooltip');
                if (typeof window !== 'undefined' && window.PopoverCoordinator && typeof window.PopoverCoordinator.clampTooltipToViewport === 'function') {
                  window.PopoverCoordinator.clampTooltipToViewport(ladderNode, 10);
                }
                hasAnyFloatingTooltipOpen = true;
                if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
              }
              return;
            }

            const badge = e.target.closest('.special-skill-badge');
            if (badge) {
              didHandleTouchTap = true;
              if (e.cancelable) e.preventDefault();
              const skillName = badge.dataset.skill || '';
              const detail = badge.dataset.skillDetail || badge.getAttribute('title') || badge.dataset.nativeTitle || '';
              if (!detail) return;
              const titleName = (typeof window !== 'undefined' && window.I18N) ? window.I18N.getMainSkillName(skillName) : skillName;
              toggleGlobalTooltip(badge, titleName, detail);
              return;
            }

            const helpBtn = e.target.closest('.pokedex-formula-help-btn, .ladder-formula-help-btn, .ladder-help-icon-btn') || e.target.closest('.pot-expansion-help-btn');
            if (helpBtn) {
              didHandleTouchTap = true;
              if (e.cancelable) e.preventDefault();
              const help = getHelpButtonData(helpBtn);
              if (help) {
                toggleGlobalTooltip(helpBtn, help.title, help.body);
              }
              return;
            }
          }
        }
      }, { passive: false });

      document.addEventListener('touchcancel', () => {
        if (touchResetTimer) clearTimeout(touchResetTimer);
        touchResetTimer = setTimeout(() => {
          isRecentTouch = false;
        }, 350);
      }, { passive: true });

      // 3. 滑鼠懸停 (Desktop Web 瞬時響應，無任何動畫延遲)
      document.addEventListener('mouseover', (e) => {
        if (isRecentTouch) return;

        const hoverNode = e.target.closest('.ladder-node');
        if (hoverNode && typeof window !== 'undefined' && window.PopoverCoordinator && typeof window.PopoverCoordinator.clampTooltipToViewport === 'function') {
          window.PopoverCoordinator.clampTooltipToViewport(hoverNode, 10);
        }

        const badge = e.target.closest('.special-skill-badge');
        if (badge) {
          const skillName = badge.dataset.skill || '';
          const detail = badge.dataset.skillDetail || badge.getAttribute('title') || badge.dataset.nativeTitle || '';
          if (!detail) return;
          const titleName = (typeof window !== 'undefined' && window.I18N) ? window.I18N.getMainSkillName(skillName) : skillName;
          showGlobalTooltip(badge, titleName, detail);
          return;
        }

        const helpBtn = e.target.closest('.ladder-formula-help-btn, .ladder-help-icon-btn, .pokedex-formula-help-btn') || e.target.closest('.pot-expansion-help-btn');
        if (helpBtn) {
          const help = getHelpButtonData(helpBtn);
          if (help) {
            showGlobalTooltip(helpBtn, help.title, help.body);
          }
        }
      });

      document.addEventListener('mouseout', (e) => {
        if (isRecentTouch || isTooltipPinned) return;
        const badge = e.target.closest('.special-skill-badge');
        const helpBtn = e.target.closest('.pot-expansion-help-btn, .ladder-formula-help-btn, .ladder-help-icon-btn, .pokedex-formula-help-btn');
        if (badge || helpBtn) {
          hideGlobalTooltip();
        }
      });

      // 4. 點擊事件 (Desktop 點擊固定/切換與 Mobile 備援點選)
      document.addEventListener('click', (e) => {
        if (didHandleTouchTap) {
          didHandleTouchTap = false;
          return;
        }

        const ladderNode = e.target.closest('.ladder-node');
        if (ladderNode) {
          if (e.target.closest('.ladder-node-tooltip')) {
            return;
          }
          e.stopPropagation();
          const wasActive = ladderNode.classList.contains('tooltip-active');
          dismissAllFloatingTooltips();
          if (!wasActive) {
            ladderNode.classList.add('tooltip-active');
            markLadderGroupSelected(ladderNode);
            const trackRow = ladderNode.closest('.ladder-track-row, .ladder-tail-track-row');
            if (trackRow) trackRow.classList.add('has-active-tooltip');
            const tailContainer = ladderNode.closest('.ladder-tail-standalone-container');
            if (tailContainer) tailContainer.classList.add('has-active-tooltip');
            if (typeof window !== 'undefined' && window.PopoverCoordinator && typeof window.PopoverCoordinator.clampTooltipToViewport === 'function') {
              window.PopoverCoordinator.clampTooltipToViewport(ladderNode, 10);
            }
            hasAnyFloatingTooltipOpen = true;
            if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
          }
          return;
        }

        const badge = e.target.closest('.special-skill-badge');
        if (badge) {
          e.stopPropagation();
          const skillName = badge.dataset.skill || '';
          const detail = badge.dataset.skillDetail || badge.getAttribute('title') || badge.dataset.nativeTitle || '';
          if (!detail) return;
          const titleName = (typeof window !== 'undefined' && window.I18N) ? window.I18N.getMainSkillName(skillName) : skillName;
          toggleGlobalTooltip(badge, titleName, detail);
          return;
        }

        const helpBtn = e.target.closest('.pokedex-formula-help-btn, .ladder-formula-help-btn, .ladder-help-icon-btn') || e.target.closest('.pot-expansion-help-btn');
        if (helpBtn) {
          if (helpBtn.classList.contains('pot-expansion-help-btn')) {
            e.stopPropagation();
            const help = getHelpButtonData(helpBtn);
            if (help) {
              toggleGlobalTooltip(helpBtn, help.title, help.body);
            }
            return;
          }
          // 若有自帶 onclick，由自身控制，不執行外部關閉；標記浮窗狀態以利滾動關閉快路徑
          hasAnyFloatingTooltipOpen = true;
          if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
          return;
        }

        // 點擊懸浮窗本體不關閉
        if (e.target.closest && e.target.closest('.global-skill-tooltip, .pokedex-energy-help-bubble, .ladder-energy-help-bubble, .ladder-skill-tooltip-bubble, .island-sleep-hover-tooltip, .ladder-node-tooltip')) {
          return;
        }

        // 點擊其他任何非浮窗區域一律關閉所有懸浮說明
        dismissAllFloatingTooltips();
      });

      // 5. 頁面或任何容器滾動時即時關閉所有浮窗 (僅檢查狀態旗標，避免滾動時執行 DOM 查詢與 Forced Reflow)
      const onScrollDismiss = () => {
        if (!currentGlobalTooltipAnchor && !hasAnyFloatingTooltipOpen && !(typeof window !== 'undefined' && window._hasAnyFloatingTooltipOpen)) return;
        dismissAllFloatingTooltips();
      };

      document.addEventListener('scroll', onScrollDismiss, { capture: true, passive: true });
      window.addEventListener('wheel', onScrollDismiss, { capture: true, passive: true });

      // 6. 手指滑動位移時關閉所有浮窗 (H5 App 移動超過 3px 即判定為滑動瀏覽，立即關閉浮窗)
      const onTouchMove = (e) => {
        if (!currentGlobalTooltipAnchor && !hasAnyFloatingTooltipOpen && !(typeof window !== 'undefined' && window._hasAnyFloatingTooltipOpen)) return;
        if (e.touches && e.touches[0]) {
          const dx = Math.abs(e.touches[0].clientX - touchStartX);
          const dy = Math.abs(e.touches[0].clientY - touchStartY);
          if (dx > 3 || dy > 3) {
            dismissAllFloatingTooltips();
          }
        }
      };

      document.addEventListener('touchmove', onTouchMove, { capture: true, passive: true });
    }

    function initBackToTop() {
      const isH5App = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
      let btn = document.getElementById('back-to-top-btn');
      if (isH5App) {
        if (btn) {
          btn.classList.remove('visible');
          if (btn.style) btn.style.display = 'none';
        }
        const noop = function () {};
        window.updateBackToTopVisibility = noop;
        PokemonApp.updateBackToTopVisibility = noop;
        return;
      }
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'back-to-top-btn';
        btn.className = 'back-to-top-btn';
        btn.setAttribute('aria-label', window.I18N ? window.I18N.t('common.back_to_top', '回到頂部') : '回到頂部');
        btn.setAttribute('title', window.I18N ? window.I18N.t('common.back_to_top', '回到頂部') : '回到頂部');
        btn.setAttribute('data-i18n-title', 'common.back_to_top');
        btn.setAttribute('data-i18n-aria', 'common.back_to_top');
        btn.innerHTML = `
          <svg class="back-to-top-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 19V5"></path>
            <polyline points="5 12 12 5 19 12"></polyline>
          </svg>
        `;
        document.body.appendChild(btn);
      }

      function isElVisible(el) {
        if (!el || !el.style) return false;
        if (el.style.display === 'none') return false;
        if (el.classList && el.classList.contains('vp-pane-offscreen')) return false;
        return true;
      }

      function canScrollVert(el) {
        if (!el || el.scrollHeight <= el.clientHeight + 4) return false;
        if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
          try {
            const ov = window.getComputedStyle(el).overflowY;
            if (ov === 'hidden' || ov === 'clip') return false;
          } catch (e) {}
        }
        return true;
      }

      function getActiveFragmentScroller() {
        const panelWiki = document.getElementById('panel-wiki');
        if (isElVisible(panelWiki)) {
          const sub = panelWiki.querySelector ? panelWiki.querySelector('.wiki-subpanel.active:not(.vp-pane-offscreen)') : null;
          if (sub) {
            if (canScrollVert(sub)) return sub;
            const inner = sub.querySelector ? sub.querySelector('#wiki-ingredient-ladder-coordinate, #wiki-skill-ladder-coordinate, .wiki-coordinate-ladder-wrapper') : null;
            if (inner && canScrollVert(inner)) return inner;
          }
          return null;
        }
        const panelBox = document.getElementById('panel-box');
        if (isElVisible(panelBox)) {
          if (panelBox.classList && panelBox.classList.contains('box-lab-active')) {
            const labSubs = panelBox.querySelectorAll ? panelBox.querySelectorAll('.appraisal-lab-seamless-view[data-edit-mode="0"] > .lab-subpanel') : [];
            for (let i = 0; i < labSubs.length; i++) {
              if (isElVisible(labSubs[i]) && canScrollVert(labSubs[i])) return labSubs[i];
            }
            const labHost = document.getElementById('box-subpanel-lab');
            if (labHost && canScrollVert(labHost)) return labHost;
            return null;
          }
          const listHost = document.getElementById('box-subpanel-list');
          if (listHost) {
            if (canScrollVert(listHost)) return listHost;
            const innerLists = listHost.querySelectorAll ? listHost.querySelectorAll('.table-container, .box-cards-grid, .box-grid') : [];
            for (let i = 0; i < innerLists.length; i++) {
              if (canScrollVert(innerLists[i])) return innerLists[i];
            }
          }
          return null;
        }
        const panelNews = document.getElementById('panel-news');
        if (isElVisible(panelNews)) {
          const panes = panelNews.querySelectorAll ? panelNews.querySelectorAll('.news-list-grid') : [];
          for (let i = 0; i < panes.length; i++) {
            const p = panes[i];
            if (isElVisible(p) && canScrollVert(p)) return p;
          }
          return null;
        }
        return null;
      }

      function updateBackToTopVisibility() {
        if (!btn) return;
        const fragScroller = getActiveFragmentScroller();
        const winScrollY = window.pageYOffset || (document.documentElement ? document.documentElement.scrollTop : 0) || (document.body ? document.body.scrollTop : 0) || 0;
        const scrollY = fragScroller ? (fragScroller.scrollTop || 0) : winScrollY;
        if (scrollY <= 280) {
          if (btn.classList.contains('visible')) {
            btn.classList.remove('visible');
          }
          return;
        }

        // 所有佈局讀取先集中執行，避免讀寫交錯觸發 Forced Reflow
        const docHeight = fragScroller
          ? (fragScroller.scrollHeight || 0)
          : Math.max(
              document.body ? document.body.scrollHeight : 0,
              document.documentElement ? document.documentElement.scrollHeight : 0,
              document.body ? document.body.offsetHeight : 0,
              document.documentElement ? document.documentElement.offsetHeight : 0
            );
        const winHeight = fragScroller
          ? (fragScroller.clientHeight || 0)
          : (window.innerHeight || (document.documentElement ? document.documentElement.clientHeight : 0) || 0);
        const isLongContent = docHeight > winHeight + 150;

        let hasFilterFab = false;
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        if (isMobileH5) {
          const f1 = document.getElementById('sidebar-bookmark-handle');
          const f2 = document.getElementById('recipe-sidebar-bookmark-handle');
          const f3 = document.getElementById('ladder-sidebar-bookmark-handle');
          const f4 = document.getElementById('box-sidebar-bookmark-handle');
          const f5 = document.getElementById('skill-ladder-sidebar-bookmark-handle');
          const fabs = [f1, f2, f3, f4, f5];
          for (let i = 0; i < fabs.length; i++) {
            const el = fabs[i];
            if (!el || el.style.display === 'none') continue;
            if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
              try {
                const s = window.getComputedStyle(el);
                if (s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0') {
                  hasFilterFab = true;
                  break;
                }
              } catch (e) {
                hasFilterFab = true;
                break;
              }
            } else {
              hasFilterFab = true;
              break;
            }
          }
        }

        // 所有 DOM 寫入集中執行
        if (isLongContent) {
          btn.classList.add('visible');
        } else {
          btn.classList.remove('visible');
        }
        if (isMobileH5) {
          btn.classList.toggle('has-filter-fab', hasFilterFab);
        }
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const fragScroller = getActiveFragmentScroller();
        if (fragScroller) {
          try {
            if (typeof fragScroller.scrollTo === 'function') fragScroller.scrollTo({ top: 0, behavior: 'smooth' });
            else fragScroller.scrollTop = 0;
          } catch (err) {
            fragScroller.scrollTop = 0;
          }
        }
        try {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
          window.scrollTo(0, 0);
        }
        if (document.documentElement) {
          try { document.documentElement.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
        }
        if (document.body) {
          try { document.body.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
        }
      });

      let backToTopRafId = null;
      function requestUpdateBackToTopVisibility() {
        if (backToTopRafId) return;
        backToTopRafId = (typeof requestAnimationFrame === 'function')
          ? requestAnimationFrame(() => {
              backToTopRafId = null;
              updateBackToTopVisibility();
            })
          : setTimeout(() => {
              backToTopRafId = null;
              updateBackToTopVisibility();
            }, 16);
      }

      window.addEventListener('scroll', requestUpdateBackToTopVisibility, { passive: true });
      document.addEventListener('scroll', requestUpdateBackToTopVisibility, { passive: true, capture: true });
      window.addEventListener('resize', requestUpdateBackToTopVisibility, { passive: true });

      window.updateBackToTopVisibility = updateBackToTopVisibility;
      PokemonApp.updateBackToTopVisibility = updateBackToTopVisibility;
      updateBackToTopVisibility();
    }

    // 原生 App 風格下拉刷新指示器 (Native App Pull-to-Refresh Controller)
    function initPullToRefresh() {
      if (typeof document === 'undefined') return;
      let ptrEl = document.getElementById('pull-to-refresh-indicator');
      if (!ptrEl) {
        ptrEl = document.createElement('div');
        ptrEl.id = 'pull-to-refresh-indicator';
        ptrEl.className = 'ptr-indicator';
        ptrEl.setAttribute('aria-hidden', 'true');
        ptrEl.innerHTML = `
          <div class="ptr-inner">
            <svg class="ptr-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21.5 2v6h-6"></path>
              <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
            </svg>
          </div>
        `;
        if (document.body) {
          document.body.appendChild(ptrEl);
        }
      }

      let touchStartY = 0;
      let touchStartX = 0;
      let pullOriginY = 0;
      let ptrTouchId = null;
      let isTracking = false;
      let hasEngagedPtr = false;
      let isRefreshing = false;
      let currentPull = 0;
      let activeTouchTarget = null;
      const PULL_THRESHOLD = 64;
      const MAX_PULL = PULL_THRESHOLD;
      const DEADZONE_Y = 12;
      const DEADZONE_PULL = Math.pow(DEADZONE_Y, 0.8) * 1.8;
      const MAX_DELTA_Y = Math.pow(MAX_PULL / 1.8, 1.25);

      function isTargetVisible(el) {
        if (!el) return false;
        if (el.offsetParent === null) {
          if (typeof window.getComputedStyle === 'function') {
            const s = window.getComputedStyle(el);
            if (s && s.position === 'fixed' && s.display !== 'none') {
              // position: fixed element may have offsetParent === null while visible
            } else {
              return false;
            }
          } else {
            return false;
          }
        }
        let curr = el;
        while (curr && curr !== document.body && curr !== document.documentElement) {
          if (curr.style && curr.style.display === 'none') return false;
          if (typeof window.getComputedStyle === 'function') {
            const s = window.getComputedStyle(curr);
            if (s && s.display === 'none') return false;
          }
          curr = curr.parentElement;
        }
        return true;
      }

      let lastScrollTime = 0;
      let ptrMoveAttached = false;

      function attachPtrTouchMove() {
        if (ptrMoveAttached || typeof document.addEventListener !== 'function') return;
        document.addEventListener('touchmove', onPtrTouchMove, { passive: false });
        ptrMoveAttached = true;
      }

      function detachPtrTouchMove() {
        if (!ptrMoveAttached || typeof document.removeEventListener !== 'function') return;
        document.removeEventListener('touchmove', onPtrTouchMove, { passive: false });
        ptrMoveAttached = false;
      }

      function cancelPullToRefresh() {
        const hadPull = currentPull > 0;
        isTracking = false;
        hasEngagedPtr = false;
        ptrTouchId = null;
        activeTouchTarget = null;
        currentPull = 0;
        detachPtrTouchMove();
        if (hadPull && ptrEl) {
          ptrEl.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
          if (ptrIcon) ptrIcon.style.transition = 'transform 0.2s ease';
        }
        updatePtrUI(0);
      }
      PokemonApp.cancelPullToRefresh = cancelPullToRefresh;
      window.cancelPullToRefresh = cancelPullToRefresh;

      if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
        document.addEventListener('scroll', () => {
          lastScrollTime = Date.now();
          if (isTracking) {
            cancelPullToRefresh();
          }
        }, { capture: true, passive: true });
      }

      const PTR_EXCLUDE_SELECTORS =
        '.sidebar-bookmark-handle, .sidebar-fab-btn, .box-fab-container, .box-fab-btn, ' +
        '.bottom-dock, .mobile-bottom-dock, .bottom-dock-nav, .dock-item, ' +
        '.app-header, .mobile-app-header, ' +
        '#pokedex-detail-modal, .pokedex-modal-backdrop, .pokedex-modal-dialog, .pokedex-modal-body, ' +
        '.pokemon-filter-sidebar, .recipe-filter-sidebar, .box-filter-sidebar, .ladder-fixed-sidebar, ' +
        '.sidebar-backdrop, .modal-overlay, .subskill-sheet-modal, .appraisal-modal-overlay, .appraisal-modal-backdrop, ' +
        '#settings-modal, #box-edit-modal, #box-delete-confirm-modal, #ladder-recipe-modal, #box-guide-lightbox-modal, .box-guide-lightbox-backdrop, ' +
        '#wiki-ingredient-ranking-modal, #wiki-skill-ranking-modal, #wiki-item-detail-modal, #lab-picker-modal, #lab-recipe-picker-modal, ' +
        '.box-subnav-bar, .box-subnav-item, #panel-box .controls-container, .controls-container, .mobile-controls-container, .box-top-banner, ' +
        '#box-dropzone, .box-dropzone, #box-screenshot-guide-card, .search-filter-row, ' +
        '.box-auth-overlay, #box-scanner-status, #box-toast-container';

      function getActiveScrollTop(target) {
        const winScroll = window.pageYOffset || (document.documentElement ? document.documentElement.scrollTop : 0) || (document.body ? document.body.scrollTop : 0) || 0;
        if (winScroll > 0) return winScroll;

        // 1. 深度搜尋 touch target 的所有祖先元素，只要任何容器有滾動即視為未在頂部
        const rawTarget = target;
        const targetEl = (rawTarget && rawTarget.nodeType === 3) ? rawTarget.parentElement : rawTarget;
        if (targetEl && targetEl.nodeType === 1) {
          let curr = targetEl;
          while (curr && curr !== document.body && curr !== document.documentElement) {
            if (curr.scrollTop && curr.scrollTop > 0) {
              return curr.scrollTop;
            }
            curr = curr.parentElement;
          }
        }

        const labEl = typeof document !== 'undefined' && document.getElementById ? document.getElementById('box-subpanel-lab') : null;
        if (labEl && labEl.scrollTop && labEl.scrollTop > 0 && (!labEl.style || labEl.style.display !== 'none') && (!labEl.classList || !labEl.classList.contains('vp-pane-offscreen'))) {
          return labEl.scrollTop;
        }

        return 0;
      }

      const ptrIcon = ptrEl ? ptrEl.querySelector('.ptr-icon') : null;
      let ptrRafId = null;
      let pendingPtrDist = 0;

      function applyPtrUI(dist) {
        if (!ptrEl) return;
        if (dist <= 0) {
          ptrEl.style.transform = 'translate(-50%, -64px)';
          ptrEl.style.opacity = '0';
          ptrEl.classList.remove('ptr-active');
          ptrEl.classList.remove('ptr-ready');
          if (ptrIcon) ptrIcon.style.transform = 'rotate(0deg)';
          return;
        }

        ptrEl.classList.add('ptr-active');
        const progress = Math.min(1, dist / MAX_PULL);
        if (dist >= MAX_PULL) {
          ptrEl.classList.add('ptr-ready');
        } else {
          ptrEl.classList.remove('ptr-ready');
        }
        ptrEl.style.opacity = `${Math.min(1, progress * 1.3)}`;
        ptrEl.style.transform = `translate(-50%, ${(-64 + progress * (MAX_PULL + 20)).toFixed(2)}px) scale(${(0.72 + progress * 0.28).toFixed(3)})`;
        if (ptrIcon) {
          ptrIcon.style.transform = `rotate(${Math.round(progress * 360)}deg)`;
        }
      }

      function updatePtrUI(dist) {
        pendingPtrDist = dist;
        if (dist <= 0) {
          if (ptrRafId !== null && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(ptrRafId);
            ptrRafId = null;
          }
          applyPtrUI(0);
          return;
        }
        if (ptrRafId !== null) return;
        if (typeof requestAnimationFrame === 'function') {
          ptrRafId = requestAnimationFrame(() => {
            ptrRafId = null;
            applyPtrUI(pendingPtrDist);
          });
        } else {
          applyPtrUI(pendingPtrDist);
        }
      }

      function isModalOrDrawerActive() {
        if (typeof document === 'undefined') return false;
        if (document.body && document.body.classList) {
          if (
            document.body.classList.contains('overlay-open') ||
            document.body.classList.contains('modal-open') ||
            document.body.classList.contains('pokedex-modal-open') ||
            document.body.classList.contains('ing-rank-modal-open') ||
            document.body.classList.contains('skill-ranking-modal-open')
          ) {
            return true;
          }
        }
        if (typeof window.isAnyOverlayOpen === 'function' && window.isAnyOverlayOpen()) return true;
        const pokedexModal = document.getElementById('pokedex-detail-modal');
        if (pokedexModal && (pokedexModal.style.display === 'flex' || pokedexModal.style.display === 'block')) {
          return true;
        }
        if (document.querySelector('#pokemon-filter-sidebar:not(.collapsed), #recipe-filter-sidebar:not(.collapsed), #ladder-filter-sidebar:not(.collapsed), .ladder-fixed-sidebar:not(.collapsed)')) return true;
        return false;
      }

      document.addEventListener('touchstart', (e) => {
        if (isRefreshing || !e.touches || !e.touches[0]) return;
        if (e.touches.length > 1) {
          if (isTracking) cancelPullToRefresh();
          return;
        }
        const rawTarget = e.target;
        const target = (rawTarget && rawTarget.nodeType === 3) ? rawTarget.parentElement : rawTarget;

        if (isModalOrDrawerActive()) {
          cancelPullToRefresh();
          touchStartY = e.touches[0].clientY;
          touchStartX = e.touches[0].clientX;
          return;
        }
        // 嚴格判定：若剛發生容器滾動 (< 180ms 慣性期) 或未在最頂部，拒絕啟動下拉刷新
        if ((Date.now() - lastScrollTime) < 180 || getActiveScrollTop(target) > 0) {
          cancelPullToRefresh();
          return;
        }

        // 避免在開啟的側邊欄、彈窗、懸浮按鈕或導覽列內誤觸發全頁下拉刷新
        if (target && target.closest && target.closest(PTR_EXCLUDE_SELECTORS)) {
          cancelPullToRefresh();
          return;
        }

        isTracking = true;
        hasEngagedPtr = false;
        ptrTouchId = typeof e.touches[0].identifier === 'number' ? e.touches[0].identifier : null;
        activeTouchTarget = target;
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        pullOriginY = touchStartY;
        currentPull = 0;
        updatePtrUI(0);
        if (ptrEl) {
          ptrEl.classList.remove('ptr-refreshing');
          ptrEl.classList.remove('ptr-ready');
          ptrEl.style.transition = 'none';
          if (ptrIcon) ptrIcon.style.transition = 'none';
        }
        attachPtrTouchMove();
      }, { passive: true });

      function onPtrTouchMove(e) {
        if (!isTracking || isRefreshing || !e.touches || !e.touches[0]) return;
        if (e.touches.length !== 1) {
          cancelPullToRefresh();
          return;
        }
        if (ptrTouchId !== null && typeof e.touches[0].identifier === 'number' && e.touches[0].identifier !== ptrTouchId) {
          cancelPullToRefresh();
          return;
        }
        const rawTargetEl = e.target;
        const targetEl = (rawTargetEl && rawTargetEl.nodeType === 3) ? rawTargetEl.parentElement : rawTargetEl;
        if (targetEl && targetEl.closest && targetEl.closest(PTR_EXCLUDE_SELECTORS)) {
          cancelPullToRefresh();
          return;
        }
        if (isModalOrDrawerActive()) {
          cancelPullToRefresh();
          const t = targetEl;
          const scrollable = t && t.closest ? t.closest('.sidebar-scrollable-content, .pokedex-modal-body, .box-modal-body, .settings-modal-body, .ladder-recipe-modal-body, .appraisal-modal-body, .appraisal-modal-sheet-body, .box-guide-lightbox-dialog, .ing-rank-body, .wiki-item-modal-body, .lab-picker-list, .lab-recipe-picker-list') : null;
          if (!scrollable || scrollable.scrollTop <= 0) {
            if (e.touches[0].clientY > touchStartY && e.cancelable) {
              e.preventDefault();
            }
          }
          return;
        }

        // 任何時刻只要發生內部滾動或離開最頂部，立即斷開下拉刷新追蹤
        if ((Date.now() - lastScrollTime) < 180 || getActiveScrollTop(targetEl) > 0) {
          cancelPullToRefresh();
          return;
        }

        const currentY = e.touches[0].clientY;
        const currentX = e.touches[0].clientX;
        const deltaY = currentY - touchStartY;
        const deltaX = currentX - touchStartX;

        // 尚未展開刷新圖示前：任何向上滑動或橫向左右滑動立即永久終止本次追蹤，防止上滑反轉誤觸
        if (!hasEngagedPtr) {
          if (deltaY < 0 || Math.abs(deltaX) > deltaY) {
            cancelPullToRefresh();
            return;
          }
          if (deltaY < DEADZONE_Y) {
            if (currentPull > 0) {
              currentPull = 0;
              updatePtrUI(0);
            }
            return;
          }
          hasEngagedPtr = true;
          pullOriginY = touchStartY;
        } else if (deltaY < -4) {
          // 展開後若大幅上滑超過起點，完全收起並永久終止本次追蹤
          cancelPullToRefresh();
          return;
        }

        // 若下拉超過物理底限，同步下移原點，讓用戶折返上滑時立刻按距離倒退收起圖示並解除觸發
        if (currentY - pullOriginY > MAX_DELTA_Y) {
          pullOriginY = currentY - MAX_DELTA_Y;
        }
        const effectiveDeltaY = currentY - pullOriginY;

        if (effectiveDeltaY <= 0) {
          currentPull = 0;
          updatePtrUI(0);
          return;
        }
        if (effectiveDeltaY < DEADZONE_Y) {
          currentPull = (effectiveDeltaY / DEADZONE_Y) * DEADZONE_PULL;
        } else {
          currentPull = Math.min(MAX_PULL, Math.pow(effectiveDeltaY, 0.8) * 1.8);
        }
        if (currentPull > 0 && e.cancelable) {
          e.preventDefault();
        }
        updatePtrUI(currentPull);
      }

      document.addEventListener('touchcancel', () => {
        cancelPullToRefresh();
      }, { passive: true });

      document.addEventListener('touchend', (e) => {
        if (!isTracking || isRefreshing) return;
        if (ptrTouchId !== null && e && e.changedTouches && e.changedTouches.length > 0) {
          let matched = false;
          for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i] && e.changedTouches[i].identifier === ptrTouchId) { matched = true; break; }
          }
          if (!matched) return;
        } else if (e && e.touches && e.touches.length > 0) {
          return;
        }
        isTracking = false;
        hasEngagedPtr = false;
        ptrTouchId = null;

        if (isModalOrDrawerActive() || !isTargetVisible(activeTouchTarget)) {
          cancelPullToRefresh();
          return;
        }

        // 嚴格要求下拉完全到底 (currentPull >= MAX_PULL) 鬆開時才觸發刷新，減少誤觸
        if (currentPull >= MAX_PULL) {
          isRefreshing = true;
          ptrEl.classList.remove('ptr-ready');
          ptrEl.classList.add('ptr-refreshing');
          ptrEl.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)';
          if (ptrIcon) ptrIcon.style.transition = '';
          ptrEl.style.transform = `translate(-50%, ${MAX_PULL - 44}px)`;

          setTimeout(() => {
            try {
              window.location.reload();
            } catch (err) {
              window.location.href = window.location.href;
            }
          }, 550);
        } else {
          // 未完全到底：平滑彈回頂部隱藏
          ptrEl.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
          if (ptrIcon) ptrIcon.style.transition = 'transform 0.25s ease';
          updatePtrUI(0);
        }
        currentPull = 0;
        activeTouchTarget = null;
        detachPtrTouchMove();
      }, { passive: true });

      window.cancelPullToRefresh = cancelPullToRefresh;
      PokemonApp.cancelPullToRefresh = cancelPullToRefresh;
      window.initPullToRefresh = initPullToRefresh;
      PokemonApp.initPullToRefresh = initPullToRefresh;
    }

    function filterData() {
      return allPokemons.filter(p => {
        if (selectedTypes.size > 0 && !selectedTypes.has(p.type)) return false;

        // 類型篩選 (樹果、食材、技能；若都沒選則展示全部；夢幻 specialty === '全部' 在任何選取下均展示)
        if (selectedSpecialties.size > 0) {
          const isMewAll = p.specialty === '全部' || p.specialty === 'ALL';
          if (!isMewAll && !selectedSpecialties.has(p.specialty)) return false;
        }

        // 僅最終進化篩選 (Only Final Evolution)
        if (onlyFinal) {
          const isFinal = (typeof isFinalEvolution === 'function')
            ? isFinalEvolution(p)
            : (p.is_final === '〇' || p.is_final === 'O' || p.is_final === 'o' || p.is_final === true || p.is_final === '1');
          if (!isFinal) return false;
        }

        // 樹果細節篩選 (多選)
        if (selectedBerries.size > 0) {
          const berryName = TYPE_TO_BERRY[p.type];
          if (!berryName || !selectedBerries.has(berryName)) return false;
        }

        // 食材細節篩選 (若開啟「僅初始食材」則只比對 Lv.1 初始食材 p.ingredients[0]，否則比對任意食材)
        if (selectedIngredients.size > 0) {
          const ingredients = Array.isArray(p.ingredients) ? p.ingredients : [];
          if (onlyInitialIng) {
            const initialIng = ingredients[0] && ingredients[0].name ? ingredients[0].name : '';
            if (!initialIng || !selectedIngredients.has(initialIng)) return false;
          } else {
            const hasIng = ingredients.some(ing => ing && ing.name && selectedIngredients.has(ing.name));
            if (!hasIng) return false;
          }
        }

        // 技能細節篩選 (多選，支援基礎技能與複合技能自動關聯)
        if (selectedSkills.size > 0) {
          let hasMatchedSkill = false;
          for (const targetSkill of selectedSkills) {
            if (matchesSkill(p.main_skill, targetSkill)) {
              hasMatchedSkill = true;
              break;
            }
          }
          if (!hasMatchedSkill) return false;
        }

        if (currentSearch) {
          if (!matchesPokemonSearch(p, currentSearch)) return false;
        }
        return true;
      });
    }

    function renderDualSortArrowSvg(state) {
      const up = (state === 'asc' || state === 'newest') ? 'filled' : 'hollow';
      const dn = (state === 'desc' || state === 'newest') ? 'filled' : 'hollow';
      return `<svg class="sort-dual-svg" data-sort-state="${state}" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true"><path class="sort-tri-up ${up}" d="M6 1.5L10.5 6.8H1.5Z"/><path class="sort-tri-down ${dn}" d="M6 14.5L10.5 9.2H1.5Z"/></svg>`;
    }

    function sortableTh(col, label, cls) {
      const parsed = parseTableSort(currentSort);
      const on = parsed.col === col;
      let arrow = '', aria = 'none', titleTip = '', sortState = 'none';
      if (on) {
        if (parsed.dir === 'newest') {
          sortState = 'newest'; arrow = window.I18N?.t?.('dex.ui_sort_new_tag') ?? ' (新)'; aria = 'other';
          titleTip = window.I18N?.t?.('dex.ui_sort_tip_newest') ?? 'dex.ui_sort_tip_newest';
        } else if (parsed.dir === 'desc') {
          sortState = 'desc'; arrow = '▼'; aria = 'descending';
          titleTip = window.I18N?.t?.('dex.ui_sort_tip_desc') ?? 'dex.ui_sort_tip_desc';
        } else {
          sortState = 'asc'; arrow = '▲'; aria = 'ascending';
          titleTip = window.I18N?.t?.('dex.ui_sort_tip_asc') ?? 'dex.ui_sort_tip_asc';
        }
      }
      if (cls === 'th-icon') {
        const iconAriaLabel = titleTip || (window.I18N?.t?.('th.icon') ?? 'Icon');
        return `<th class="${cls} th-sortable" data-sort="${col}" aria-sort="${aria}" aria-label="${iconAriaLabel}" ${titleTip ? `title="${titleTip}"` : ''}><span class="sort-arrow sort-arrow-dual" aria-hidden="true">${renderDualSortArrowSvg(sortState)}</span></th>`;
      }
      return `<th class="${cls} th-sortable" data-sort="${col}" aria-sort="${aria}" ${titleTip ? `title="${titleTip}"` : ''}>${label}${arrow ? `<span class="sort-arrow" aria-hidden="true">${arrow}</span>` : ''}</th>`;
    }

    let _renderedStructKey = null;
    let _renderedDatasetRef = null;
    let _renderedRowEntries = null;
    let _renderedListWrap = null;
    let _renderedEmptyEl = null;
    let _lastDexTabSig = null;

    function _getDexLangKey() {
      if (typeof window !== 'undefined' && window.I18N) {
        if (typeof window.I18N.getLanguage === 'function') return window.I18N.getLanguage();
        if (window.I18N.currentLang) return window.I18N.currentLang;
      }
      return 'zh-TW';
    }

    function _buildDexTabSig() {
      return [
        _getDexLangKey(),
        viewMode,
        currentSort,
        currentSearch,
        onlyFinal ? 1 : 0,
        onlyInitialIng ? 1 : 0,
        ((typeof PokemonApp !== 'undefined' && PokemonApp.showNo) || (typeof showNo !== 'undefined' && showNo)) ? 1 : 0,
        allPokemons.length,
        Array.from(selectedTypes).join(','),
        Array.from(selectedSpecialties).join(','),
        Array.from(selectedBerries).join(','),
        Array.from(selectedIngredients).join(','),
        Array.from(selectedSkills).join(',')
      ].join('|');
    }

    function _applyDexRowVisibility(filtered) {
      if (!_renderedRowEntries) return;
      const matchSet = new Set();
      for (let i = 0; i < filtered.length; i++) {
        matchSet.add(String(filtered[i].id));
      }
      let visibleIdx = 0;
      for (let i = 0; i < _renderedRowEntries.length; i++) {
        const entry = _renderedRowEntries[i];
        const show = matchSet.has(entry.id);
        if (entry.visible !== show) {
          entry.visible = show;
          entry.el.hidden = !show;
          entry.el.style.display = show ? '' : 'none';
          entry.el.classList.toggle('is-filtered-out', !show);
        }
        if (show) {
          const isAlt = (visibleIdx & 1) === 1;
          if (entry.isAlt !== isAlt) {
            entry.isAlt = isAlt;
            entry.el.classList.toggle('is-alt-row', isAlt);
          }
          visibleIdx++;
        }
      }
      const isEmpty = filtered.length === 0;
      if (_renderedListWrap) _renderedListWrap.style.display = isEmpty ? 'none' : '';
      if (_renderedEmptyEl) _renderedEmptyEl.style.display = isEmpty ? '' : 'none';
    }

    function _indexRenderedRows(mode) {
      if (!contentArea || typeof contentArea.querySelectorAll !== 'function') {
        _renderedRowEntries = null;
        return;
      }
      const sel = mode === 'grid' ? '.pokemon-card[data-pkm-id]' : '.pokemon-table tbody tr[data-pkm-id]';
      const nodes = contentArea.querySelectorAll(sel);
      _renderedRowEntries = Array.from(nodes).map(el => ({
        id: el.getAttribute('data-pkm-id'),
        el,
        visible: true,
        isAlt: false
      }));
      _renderedListWrap = contentArea.querySelector(mode === 'grid' ? '.pokemon-grid' : '.table-container');
      _renderedEmptyEl = contentArea.querySelector('.pokedex-empty-state');
    }

    function renderUI() {
      if (!contentArea) return;
      try {
        if (typeof updateActiveFilterBadge === 'function') updateActiveFilterBadge();
        const filtered = sortPokemonList(filterData(), currentSort);
        const t = (k, def) => window.I18N ? window.I18N.t(k, def) : def;
        if (countBadge) countBadge.textContent = window.I18N?.t?.('dex.ui_count_fmt', { count: filtered.length }) ?? String(filtered.length);

        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        if (isMobileH5) {
          viewMode = 'table';
        }
        const isShowNo = (typeof PokemonApp !== 'undefined' && PokemonApp.showNo) || (typeof showNo !== 'undefined' && showNo) || false;
        const mode = viewMode === 'grid' ? 'grid' : 'table';
        const structKey = `${mode}|${currentSort}|${isShowNo ? 1 : 0}|${isMobileH5 ? 1 : 0}|${_getDexLangKey()}|${allPokemons.length}`;

        if (
          _renderedStructKey === structKey &&
          _renderedDatasetRef === allPokemons &&
          _renderedRowEntries &&
          _renderedRowEntries.length === allPokemons.length &&
          _renderedListWrap &&
          _renderedListWrap.parentNode === contentArea
        ) {
          _applyDexRowVisibility(filtered);
          _lastDexTabSig = _buildDexTabSig();
          return;
        }

        if (allPokemons.length === 0) {
          _renderedStructKey = null;
          _renderedRowEntries = null;
          contentArea.innerHTML = `<div class="pokedex-empty-state">${t('pokedex.no_results', '查無符合條件的寶可夢')}</div>`;
          _lastDexTabSig = _buildDexTabSig();
          return;
        }

        const fullSorted = sortPokemonList(allPokemons, currentSort);
        if (mode === 'grid') renderGrid(fullSorted);
        else renderTable(fullSorted);
        _renderedStructKey = structKey;
        _renderedDatasetRef = allPokemons;
        _indexRenderedRows(mode);
        _applyDexRowVisibility(filtered);
        _lastDexTabSig = _buildDexTabSig();
      } catch (err) {
        console.error('Error in renderUI:', err);
        if (typeof window.__renderInPlaceError === 'function') {
          window.__renderInPlaceError('content-area', window.I18N?.t?.('dex.ui_render_error') ?? 'dex.ui_render_error', err);
        }
      }
    }

    function _resolveDexAsset(u) {
      if (!u) return '';
      return (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(u)
        : u;
    }

    function _dexAssetFallbackAttr(origUrl) {
      if (!origUrl) return '';
      const safe = String(origUrl).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      return `data-orig="${safe}"`;
    }

    function renderGrid(data) {
      const t = (k, def) => window.I18N ? window.I18N.t(k, def) : def;

      contentArea.innerHTML = `
        <div class="pokemon-grid">
          ${data.map((p, idx) => {
            const loadAttr = idx < 10 ? 'eager' : 'lazy';
            const iconUrl = getIconUrl(p);
            const pkmName = window.I18N?.getPokemonName?.(p) ?? (p.name_cn || p.name_en || '');
            const specName = window.I18N ? window.I18N.getSpecialtyName(p.specialty) : (p.specialty || '--');
            let specClass = 'spec-ingredient';
            const rawSpec = p.specialty || '';
            if (rawSpec.includes('樹果') || rawSpec === 'Berries') {
              specClass = 'spec-berry';
            } else if (rawSpec.includes('技能') || rawSpec === 'Skills') {
              specClass = 'spec-skill';
            } else if (rawSpec.includes('全能') || rawSpec.includes('全部') || rawSpec === 'All-Rounder' || rawSpec.toLowerCase() === 'all') {
              specClass = 'spec-all';
            }
            const berry = getPokemonBerry(p);
            const berryName = window.I18N ? window.I18N.getBerryName(berry.name) : (berry.name || '--');

            const isStatsPending = !!(p.stats_pending || !p.interval || p.interval === '--' || !p.carry || p.carry === '--');
            const pendingBadgeHtml = isStatsPending
              ? `<span class="stats-pending-badge" title="${t('pokedex.stats_pending_tip', '官方尚未公布完整數值')}">${t('pokedex.stats_pending', '待公布')}</span>`
              : '';

            return `
            <div class="pokemon-card ${specClass}${isStatsPending ? ' is-stats-pending' : ''}" data-pkm-id="${p.id}">
              <div class="card-header">
                ${iconUrl ? `<img class="pokemon-icon" src="${_resolveDexAsset(iconUrl)}" width="44" height="44" alt="${pkmName}" loading="${loadAttr}" decoding="async" onerror="handlePokemonIconError(this)" onclick="window.PokemonApp.openPokemonDetailModal('${p.id}')" title="${window.I18N ? window.I18N.t('pokedex.click_appraise', '點擊查看詳細資訊與強度評測') : '點擊查看詳細資訊與強度評測'}">` : ''}
                <div class="card-title-group" onclick="window.PokemonApp.openPokemonDetailModal('${p.id}')" title="${window.I18N ? window.I18N.t('pokedex.click_appraise', '點擊查看詳細資訊與強度評測') : '點擊查看詳細資訊與強度評測'}">
                  <div class="pokemon-no">No.${p.formatted_no}${pendingBadgeHtml}</div>
                  <div class="pokemon-name">${pkmName}</div>
                  ${p.name_en && pkmName !== p.name_en ? `<div class="pokemon-name-en">${p.name_en}</div>` : ''}
                </div>
                <div class="card-header-ingredients">
                  ${p.ingredients ? p.ingredients.map((ing, i) => {
                    const ingName = (ing.name && window.I18N) ? window.I18N.getIngredientName(ing.name) : (ing.name || '');
                    return ing.name ? `
                    <div class="card-header-ing-row" title="${ingName}">
                      ${ing.icon ? `<img class="card-header-ing-icon" src="${_resolveDexAsset(ing.icon)}" width="15" height="15" alt="${ingName}" loading="lazy" decoding="async" ${_dexAssetFallbackAttr(ing.icon)}>` : ''}
                      ${ingQtyBadges(ing, i)}
                    </div>
                  ` : '';
                  }).join('') : ''}
                </div>
              </div>
              <div class="card-stats">
                <div class="stat-item">
                  <span class="stat-label">${t('th.berry', '樹果')}</span>
                  <span class="stat-value" title="${berryName}">
                    ${berry && berry.icon ? `<img src="${_resolveDexAsset(berry.icon)}" width="20" height="20" alt="${berryName}" class="card-berry-icon" loading="lazy" decoding="async" ${_dexAssetFallbackAttr(berry.icon)}>` : `<span class="berry-name-text">${berryName}</span>`}
                  </span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">${t('th.specialty', '得意')}</span>
                  <span class="stat-value">${(window.I18N && window.I18N.getSpecialtyIconHtml) ? window.I18N.getSpecialtyIconHtml(p.specialty, 20) : `<span class="box-spec-tag ${specClass}">${specName}</span>`}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">${t('th.carry', '持有')}</span>
                  <span class="stat-value">${p.carry || '--'}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">${t('th.ingredient_rate', '食材率')}</span>
                  <span class="stat-value">${p.ingredient_rate || '--'}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">${t('th.skill_rate', '技能率')}</span>
                  <span class="stat-value">${p.skill_rate || '--'}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">${t('th.interval', '幫忙間隔')}</span>
                  <span class="stat-value">${formatHelpInterval(p.interval)}</span>
                </div>
              </div>
              <div class="card-skill-footer">
                <span class="card-skill-label">${t('th.main_skill', '主技能')}</span>
                <span class="card-skill-value">${renderSkillWithTooltip(p.main_skill, p)}</span>
              </div>
            </div>
          `}).join('')}
          <div class="table-bottom-spacer" aria-hidden="true"></div>
        </div>
        <div class="pokedex-empty-state" style="display:none;">${t('pokedex.no_results', '查無符合條件的寶可夢')}</div>
      `;
    }

    function renderTable(data) {
      const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
      const t = (k, def) => window.I18N ? window.I18N.t(k, def) : def;
      const isShowNo = (typeof PokemonApp !== 'undefined' && PokemonApp.showNo) || (typeof showNo !== 'undefined' && showNo) || false;

      const ing1Label = isMobileH5 ? t('th.ing1_mobile', '食1') : t('th.ing1', '食材1');
      const ing2Label = isMobileH5 ? t('th.ing2_mobile', '食2') : t('th.ing2', '食材2');
      const ing3Label = isMobileH5 ? t('th.ing3_mobile', '食3') : t('th.ing3', '食材3');

      contentArea.innerHTML = `
        <div class="table-container">
          <table class="pokemon-table ${isShowNo ? '' : 'hide-no'}">
            <thead>
              <tr>
                ${isShowNo ? sortableTh('no', 'No.', 'th-no') : ''}
                ${sortableTh('no', '', 'th-icon')}
                <th class="th-name">${t('th.name', '寶可夢')}</th>
                <th class="th-berry">${t('th.berry', '樹果')}</th>
                <th class="th-spec">${t('th.specialty', '得意')}</th>
                ${sortableTh('carry', t('th.carry', '持有'), 'th-carry')}
                <th class="th-ing">${ing1Label}</th>
                <th class="th-ing">${ing2Label}</th>
                <th class="th-ing">${ing3Label}</th>
                ${sortableTh('ingredientRate', t('th.ingredient_rate', '食材率'), 'th-rate')}
                ${sortableTh('skillRate', t('th.skill_rate', '技能率'), 'th-rate')}
                ${sortableTh('interval', t('th.interval', '幫忙間隔'), 'th-interval')}
                <th class="th-skill">${t('th.main_skill', '主技能')}</th>
              </tr>
            </thead>
            <tbody>
              ${data.map((p, idx) => {
                const loadAttr = idx < 10 ? 'eager' : 'lazy';
                const iconUrl = getIconUrl(p);
                const pkmName = window.I18N?.getPokemonName?.(p) ?? (p.name_cn || p.name_en || '');
                const specName = window.I18N ? window.I18N.getSpecialtyName(p.specialty) : (p.specialty || '--');
                let specClass = 'spec-ingredient';
                const rawSpec = p.specialty || '';
                if (rawSpec.includes('樹果') || rawSpec === 'Berries') {
                  specClass = 'spec-berry';
                } else if (rawSpec.includes('技能') || rawSpec === 'Skills') {
                  specClass = 'spec-skill';
                } else if (rawSpec.includes('全能') || rawSpec.includes('全部') || rawSpec === 'All-Rounder' || rawSpec.toLowerCase() === 'all') {
                  specClass = 'spec-all';
                }
                const berry = getPokemonBerry(p);
                const berryName = window.I18N ? window.I18N.getBerryName(berry.name) : (berry.name || '--');

                const isStatsPending = !!(p.stats_pending || !p.interval || p.interval === '--' || !p.carry || p.carry === '--');
                const pendingBadgeHtml = isStatsPending
                  ? ` <span class="stats-pending-badge" title="${t('pokedex.stats_pending_tip', '官方尚未公布完整數值')}">${t('pokedex.stats_pending', '待公布')}</span>`
                  : '';

                return `
                <tr data-pkm-id="${p.id}"${isStatsPending ? ' class="is-stats-pending"' : ''}>
                  ${isShowNo ? `<td class="td-no">${p.formatted_no}</td>` : ''}
                  <td class="td-icon">
                    ${iconUrl ? `<img src="${_resolveDexAsset(iconUrl)}" width="34" height="34" class="table-icon" alt="${pkmName}" title="${window.I18N ? window.I18N.t('pokedex.click_appraise', '點擊查看詳細資訊與強度評測') : '點擊查看詳細資訊與強度評測'}" loading="${loadAttr}" decoding="async" onerror="handlePokemonIconError(this)" onclick="window.PokemonApp.openPokemonDetailModal('${p.id}')">` : ''}
                  </td>
                  <td class="td-name pokemon-name-cell" onclick="window.PokemonApp.openPokemonDetailModal('${p.id}')" title="${window.I18N ? window.I18N.t('pokedex.click_appraise', '點擊查看詳細資訊與強度評測') : '點擊查看詳細資訊與強度評測'}">${pkmName}${pendingBadgeHtml}</td>
                  <td class="td-berry">${berry.icon ? `<img src="${_resolveDexAsset(berry.icon)}" width="22" height="22" class="table-berry-icon" alt="${berryName}" title="${berryName}" loading="lazy" decoding="async" ${_dexAssetFallbackAttr(berry.icon)}>` : `<span class="berry-name-text">${berryName}</span>`}</td>
                  <td class="td-spec">${(window.I18N && window.I18N.getSpecialtyIconHtml) ? window.I18N.getSpecialtyIconHtml(p.specialty, 20) : `<span class="box-spec-tag ${specClass}">${specName}</span>`}</td>
                  <td class="td-carry">${p.carry || '--'}</td>
                  <td class="td-ing">${p.ingredients && p.ingredients[0] ? `<div class="ing-cell">${p.ingredients[0].icon ? `<img class="ing-icon" width="22" height="22" src="${_resolveDexAsset(p.ingredients[0].icon)}" alt="${window.I18N ? window.I18N.getIngredientName(p.ingredients[0].name) : p.ingredients[0].name}" loading="lazy" decoding="async" title="${window.I18N ? window.I18N.getIngredientName(p.ingredients[0].name) : p.ingredients[0].name}" ${_dexAssetFallbackAttr(p.ingredients[0].icon)}>` : ''}${ingQtyBadges(p.ingredients[0],0)}</div>` : '--'}</td>
                  <td class="td-ing">${p.ingredients && p.ingredients[1] ? `<div class="ing-cell">${p.ingredients[1].icon ? `<img class="ing-icon" width="22" height="22" src="${_resolveDexAsset(p.ingredients[1].icon)}" alt="${window.I18N ? window.I18N.getIngredientName(p.ingredients[1].name) : p.ingredients[1].name}" loading="lazy" decoding="async" title="${window.I18N ? window.I18N.getIngredientName(p.ingredients[1].name) : p.ingredients[1].name}" ${_dexAssetFallbackAttr(p.ingredients[1].icon)}>` : ''}${ingQtyBadges(p.ingredients[1],1)}</div>` : '--'}</td>
                  <td class="td-ing">${p.ingredients && p.ingredients[2] ? `<div class="ing-cell">${p.ingredients[2].icon ? `<img class="ing-icon" width="22" height="22" src="${_resolveDexAsset(p.ingredients[2].icon)}" alt="${window.I18N ? window.I18N.getIngredientName(p.ingredients[2].name) : p.ingredients[2].name}" loading="lazy" decoding="async" title="${window.I18N ? window.I18N.getIngredientName(p.ingredients[2].name) : p.ingredients[2].name}" ${_dexAssetFallbackAttr(p.ingredients[2].icon)}>` : ''}${ingQtyBadges(p.ingredients[2],2)}</div>` : '--'}</td>
                  <td class="td-rate">${p.ingredient_rate || '--'}</td>
                  <td class="td-rate">${p.skill_rate || '--'}</td>
                  <td class="td-interval">${formatHelpInterval(p.interval)}</td>
                  <td class="td-skill">${renderSkillWithTooltip(p.main_skill, p, { compactTable: true })}</td>
                </tr>
              `}).join('')}
            </tbody>
          </table>
          <div class="table-bottom-spacer" aria-hidden="true"></div>
        </div>
        <div class="pokedex-empty-state" style="display:none;">${t('pokedex.no_results', '查無符合條件的寶可夢')}</div>
      `;
    }

    PokemonApp.render = function(force) {
      const nextSig = _buildDexTabSig();
      if (!force && _lastDexTabSig === nextSig && _renderedListWrap && _renderedListWrap.parentNode === contentArea) {
        return;
      }
      if (typeof renderTypeButtons === 'function') renderTypeButtons();
      if (typeof renderSpecialtyButtons === 'function') renderSpecialtyButtons();
      if (typeof renderBerryButtons === 'function') renderBerryButtons();
      if (typeof renderIngredientButtons === 'function') renderIngredientButtons();
      if (typeof renderSkillButtons === 'function') renderSkillButtons();
      const dexHandle = typeof document !== 'undefined' ? document.getElementById('sidebar-bookmark-handle') : null;
      const dexSidebar = typeof document !== 'undefined' ? document.getElementById('pokemon-filter-sidebar') : null;
      if (dexHandle && dexSidebar) {
        const isCollapsed = dexSidebar.classList.contains('collapsed');
        dexHandle.title = isCollapsed
          ? (window.I18N?.t?.('dex.ui_expand_filter_sidebar') ?? 'dex.ui_expand_filter_sidebar')
          : (window.I18N?.t?.('dex.ui_collapse_filter_sidebar') ?? 'dex.ui_collapse_filter_sidebar');
      }
      if (typeof renderUI === 'function') renderUI();
    };

    initSkillTooltips();
    initBackToTop();
    initPullToRefresh();
    PokemonApp.initBackToTop = initBackToTop;
    PokemonApp.initPullToRefresh = initPullToRefresh;
    PokemonApp.cancelPullToRefresh = window.cancelPullToRefresh;
  });
}

/* ═════════════════════════════════════════════════════════════════════════
   圖鑑寶可夢懸浮窗：自訂副技能評測、六維強度評分與食材加成算法展示
   (Pokédex Detail & Appraisal Modal with Real-time Ingredient Breakdown)
   ═════════════════════════════════════════════════════════════════════════ */

const POKEDEX_MODAL_NATURES = [
  { name: '坦率', name_en: 'Hardy', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
  { name: '孤僻', name_en: 'Lonely', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'speed', debuffType: 'energy' },
  { name: '勇敢', name_en: 'Brave', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'speed', debuffType: 'exp' },
  { name: '固執', name_en: 'Adamant', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'speed', debuffType: 'ingredient' },
  { name: '頑皮', name_en: 'Naughty', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'speed', debuffType: 'skill' },
  { name: '大膽', name_en: 'Bold', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'energy', debuffType: 'speed' },
  { name: '淘氣', name_en: 'Impish', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'energy', debuffType: 'ingredient' },
  { name: '樂天', name_en: 'Lax', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'energy', debuffType: 'skill' },
  { name: '內斂', name_en: 'Modest', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'ingredient', debuffType: 'speed' },
  { name: '慢吞吞', name_en: 'Mild', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'ingredient', debuffType: 'energy' },
  { name: '冷靜', name_en: 'Quiet', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'ingredient', debuffType: 'exp' },
  { name: '馬虎', name_en: 'Rash', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'ingredient', debuffType: 'skill' },
  { name: '溫和', name_en: 'Calm', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'skill', debuffType: 'speed' },
  { name: '溫燥', name_en: 'Gentle', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'skill', debuffType: 'energy' },
  { name: '慎重', name_en: 'Careful', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'skill', debuffType: 'ingredient' },
  { name: '浮躁', name_en: 'Sassy', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'skill', debuffType: 'exp' },
  { name: '膽小', name_en: 'Timid', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'exp', debuffType: 'speed' },
  { name: '爽朗', name_en: 'Jolly', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'exp', debuffType: 'ingredient' },
  { name: '急躁', name_en: 'Hasty', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'exp', debuffType: 'energy' },
  { name: '天真', name_en: 'Naive', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'exp', debuffType: 'skill' },
  { name: '害羞', name_en: 'Bashful', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
  { name: '認真', name_en: 'Docile', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
  { name: '勤奮', name_en: 'Serious', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
  { name: '沉著', name_en: 'Quirky', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' }
];

const POKEDEX_MODAL_SUBSKILLS = [
  // 金色技能 (Tier 1 Gold)
  { name: '樹果數量S', name_en: 'Berry Finding S', tier: 'gold', desc: '幫忙時發現的樹果數量增加1個' },
  { name: '幫手獎勵', name_en: 'Helping Bonus', tier: 'gold', desc: '隊伍全員的幫忙時間縮短5%' },
  { name: '睡眠EXP獎勵', name_en: 'Sleep EXP Bonus', tier: 'gold', desc: '睡眠研究獲得的EXP提升14%' },
  { name: '活力回復獎勵', name_en: 'Energy Recovery Bonus', tier: 'gold', desc: '隊伍全員睡眠活力回復量提升14%' },
  { name: '夢之碎片獎勵', name_en: 'Dream Shard Bonus', tier: 'gold', desc: '睡眠研究獲得的夢之碎片增加6%' },
  { name: '研究EXP獎勵', name_en: 'Research EXP Bonus', tier: 'gold', desc: '睡眠研究獲得的研究EXP增加6%' },
  { name: '技能等級提升M', name_en: 'Skill Level Up M', tier: 'gold', desc: '主技能等級提升2級' },
  // 藍色技能 (Tier 2 Silver/Blue)
  { name: '幫忙速度M', name_en: 'Helping Speed M', tier: 'blue', desc: '幫忙時間縮短14%' },
  { name: '食材機率提升M', name_en: 'Ingredient Finder M', tier: 'blue', desc: '發現食材的機率大幅提升 (+36%)' },
  { name: '技能機率提升M', name_en: 'Skill Trigger M', tier: 'blue', desc: '發動主技能的機率大幅提升' },
  { name: '技能等級提升S', name_en: 'Skill Level Up S', tier: 'blue', desc: '主技能等級提升1級' },
  { name: '持有上限提升L', name_en: 'Inventory Up L', tier: 'blue', desc: '最大持有數量增加18' },
  { name: '持有上限提升M', name_en: 'Inventory Up M', tier: 'blue', desc: '最大持有數量增加12' },
  // 白色技能 (Tier 3 White)
  { name: '幫忙速度S', name_en: 'Helping Speed S', tier: 'white', desc: '幫忙時間縮短7%' },
  { name: '食材機率提升S', name_en: 'Ingredient Finder S', tier: 'white', desc: '發現食材的機率小幅提升 (+18%)' },
  { name: '技能機率提升S', name_en: 'Skill Trigger S', tier: 'white', desc: '發動主技能的機率小幅提升' },
  { name: '持有上限提升S', name_en: 'Inventory Up S', tier: 'white', desc: '最大持有數量增加6' },
  { name: '活力回復提升S', name_en: 'Energy Recovery Up S', tier: 'white', desc: '自身的活力回復量提升' }
];

let pokedexModalState = {
  pkmId: null,
  pkm: null,
  level: 30,
  nature: '坦率',
  subskills: ['', '', '', '', ''],
  skillLevel: 1,
  ribbon: 0,
  ingSlots: [0, 0, 0] // 0, 1, 2 indices in pkm.ingredients
};
let pokedexActiveSubskillSlot = 1;
let pokedexSubskillPaletteExpanded = false;

// 1. 樹果遽增型 (Berry Burst Specialists): 主技能為樹果遽增/畫皮/流星群，天然以產果為核心
function isBerryBurstSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('樹果遽增') || skill.includes('Berry Burst') || skill.includes('畫皮') || skill.includes('流星群')) return true;
  const burstNames = ['木守宮', '森林蜥蜴', '蜥蜴王', '小火焰猴', '猛火猴', '烈焰猴', '毛頭小鷹', '勇士雄鷹', '謎擬Q', '拉帝歐斯',
                      'Treecko', 'Grovyle', 'Sceptile', 'Chimchar', 'Monferno', 'Infernape', 'Rufflet', 'Braviary', 'Mimikyu', 'Latios'];
  return burstNames.some(b => name.includes(b));
}

function isBfsSkillSpecialist(pkm) {
  return isBerryBurstSkillSpecialist(pkm);
}

function isHealerSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('活力全體療癒') || skill.includes('Energy for Everyone') || skill.includes('新月祈禱') || skill.includes('樹果汁') || skill.includes('治癒波動') || skill.includes('蹭蹭臉頰') || skill.includes('活力療癒') || skill.includes('活力氣場') || skill.includes('Energizing Cheer')) return true;
  const healerNames = ['沙奈朵', '仙子伊布', '胖可丁', '巴布土撥', '拉魯拉絲', '奇鲁莉安', '寶寶丁', '胖丁', '布撥', '布土撥', '克雷色利亞', '壺壺', '拉帝亞斯', '托戈德瑪爾', '帕奇利茲',
                       'Gardevoir', 'Sylveon', 'Wigglytuff', 'Pawmot', 'Ralts', 'Kirlia', 'Igglybuff', 'Jigglypuff', 'Pawmi', 'Pawmo', 'Cresselia', 'Shuckle', 'Latias', 'Togedemaru', 'Pachirisu'];
  return healerNames.some(h => name.includes(h));
}

function isHelperBoostSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('幫手加速') || skill.includes('幫手支援') || skill.includes('Helper Boost') || skill.includes('Extra Helpful')) return true;
  const beastNames = ['雷公', '炎帝', '水君', '風速狗', '卡蒂狗', '雷伊布', '艾路雷朵',
                      'Raikou', 'Entei', 'Suicune', 'Arcanine', 'Growlithe', 'Jolteon', 'Gallade'];
  return beastNames.some(b => name.includes(b));
}

function isChargeStrengthSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('能量填充') || skill.includes('Charge Strength') || skill.includes('蓄力') || skill.includes('夢魘')) return true;
  const chargeNames = ['電龍', '咩利羊', '茸茸羊', '太陽伊布', '可達鴨', '哥達鴨', '樹才怪', '盆才怪', '隨風球', '飄飄球', '音波龍', '嗡蝠', '達克萊伊',
                       'Ampharos', 'Mareep', 'Flaaffy', 'Espeon', 'Psyduck', 'Golduck', 'Sudowoodo', 'Bonsly', 'Drifblim', 'Drifloon', 'Noivern', 'Noibat', 'Darkrai'];
  return chargeNames.some(c => name.includes(c));
}

function isPotExpanderSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('料理強化') || skill.includes('Cooking Power') || skill.includes('負電') || skill.includes('魔法火焰') || skill.includes('Mystical Fire')) return true;
  const potNames = ['小磁怪', '三合一磁怪', '自爆磁怪', '火伊布', '冰伊布', '負電拍拍', '顫弦蠑螈', '夢妖魔',
                    'Magnemite', 'Magneton', 'Magnezone', 'Flareon', 'Glaceon', 'Minun', 'Toxtricity', 'Mismagius'];
  return potNames.some(p => name.includes(p));
}

function isExtraTastySkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('料理成功') || skill.includes('美味大成功') || skill.includes('Extra Tasty') || skill.includes('Tasty Chance') || skill.includes('魔法火焰') || skill.includes('Mystical Fire') || skill.includes('健美') || skill.includes('Bulk Up')) return true;
  const tastyNames = ['咚咚鼠', '海豹球（佳節）', '古月鳥', '夢妖魔', '赫拉克羅斯', 'Dedenne', 'Spheal (Holiday)', 'Cramorant', 'Mismagius', 'Heracross'];
  return tastyNames.some(t => name.includes(t));
}

function isDreamShardSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('夢之碎片') || skill.includes('Dream Shard') || skill.includes('波導彈')) return true;
  const shardNames = ['利歐路', '路卡利歐', '喵喵', '貓老大', '勾魂眼', '溶食獸', '吞食獸',
                      'Riolu', 'Lucario', 'Meowth', 'Persian', 'Sableye', 'Gulpin', 'Swalot'];
  return shardNames.some(s => name.includes(s));
}

function isIngredientSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('食材獲取') || skill.includes('食材精選') || skill.includes('正電') || skill.includes('怪力鉗') || skill.includes('超幸運') || skill.includes('健美') || skill.includes('禮物')) return true;
  const ingNames = ['水伊布', '伊布', '毒電嬰', '正電拍拍', '穿山鼠', '穿山王', '石居蟹', '岩殿居蟹', '摔角鷹人', '赫拉克羅斯', '黑暗鴉', '烏鴉頭頭',
                    'Vaporeon', 'Eevee', 'Toxel', 'Plusle', 'Sandshrew', 'Sandslash', 'Dwebble', 'Crustle', 'Hawlucha', 'Heracross', 'Murkrow', 'Honchkrow'];
  return ingNames.some(i => name.includes(i));
}

function isMetronomeSkillSpecialist(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('揮指') || skill.includes('十項全能') || skill.includes('Metronome')) return true;
  const metronomeNames = ['波克比', '波克基古', '波克基斯', '夢幻', '皮寶寶', 'Togepi', 'Togetic', 'Togekiss', 'Mew', 'Cleffa'];
  return metronomeNames.some(m => name.includes(m));
}

function isLegendaryPokemon(pkm) {
  if (!pkm) return false;
  const skill = pkm.main_skill || '';
  const name = pkm.name_cn || pkm.name_en || '';
  if (skill.includes('精神擊破') || skill.includes('十項全能') || skill.includes('新月祈禱') || skill.includes('流星群') || skill.includes('夢魘')) return true;
  const legendaryNames = ['雷公', '炎帝', '水君', '超夢', '夢幻', '克雷色利亞', '達克萊伊', '拉帝歐斯', '拉帝亞斯',
                          'Raikou', 'Entei', 'Suicune', 'Mewtwo', 'Mew', 'Cresselia', 'Darkrai', 'Latios', 'Latias'];
  return legendaryNames.some(l => name.includes(l));
}

function isSlowpokeFamily(pkm) {
  if (!pkm) return false;
  const name = pkm.name_cn || (pkm.name && pkm.name.cn) || pkm.name_en || pkm.name || '';
  return ['呆呆獸', '呆殼獸', '呆呆王', 'Slowpoke', 'Slowbro', 'Slowking'].some(s => name.includes(s));
}

function isSlakingFamily(pkm) {
  if (!pkm) return false;
  const name = pkm.name_cn || (pkm.name && pkm.name.cn) || pkm.name_en || pkm.name || '';
  return ['請假王', '過動猿', '懶人獺', 'Slaking', 'Vigoroth', 'Slakoth'].some(s => name.includes(s));
}

function formatPokemonEvoReq(evoReq) {
  if (!evoReq || typeof evoReq !== 'string') return '';
  const twText = evoReq.trim().replace(/，EXP\s*需求\s*([\d.]+)\s*倍/g, '').replace(/Lv(\d+)/g, 'Lv.$1');
  const itemMap = [
    ['雷之石', 'Thunder Stone'], ['火之石', 'Fire Stone'], ['水之石', 'Water Stone'],
    ['葉之石', 'Leaf Stone'], ['月之石', 'Moon Stone'], ['太陽之石', 'Sun Stone'], ['日之石', 'Sun Stone'],
    ['冰之石', 'Ice Stone'], ['光之石', 'Shiny Stone'], ['暗之石', 'Dusk Stone'],
    ['覺醒之石', 'Dawn Stone'], ['渾圓之石', 'Oval Stone'], ['聯繫繩', 'Linking Cord'],
    ['金屬膜', 'Metal Coat'], ['王者之證', "King's Rock"], ['銳利之爪', 'Razor Claw']
  ];
  let enText = evoReq.trim();
  itemMap.forEach(([zh, en]) => { enText = enText.split(zh).join(en); });
  enText = enText.replace(/睡\s*(\d+)\s*小時/g, 'Sleep $1h')
                 .replace(/(\d+)\s*糖/g, '$1 Candies')
                 .replace(/，EXP\s*需求\s*([\d.]+)\s*倍/g, '')
                 .replace(/雄性/g, 'Male')
                 .replace(/指定性格/g, 'Nature')
                 .replace(/Lv(\d+)/g, 'Lv.$1');
  return (typeof window !== 'undefined' && window.I18N && typeof window.I18N.pick === 'function')
    ? window.I18N.pick({ 'zh-TW': twText, 'en-US': enText })
    : twText;
}

function getPokemonEvolutionFamily(pkmOrId, allList) {
  const all = Array.isArray(allList) && allList.length > 0
    ? allList
    : ((typeof PokemonApp !== 'undefined' && Array.isArray(PokemonApp.allPokemons) && PokemonApp.allPokemons.length > 0)
      ? PokemonApp.allPokemons
      : ((typeof window !== 'undefined' && Array.isArray(window.allPokemons)) ? window.allPokemons : []));
  if (!pkmOrId) return [];
  const pkm = (typeof pkmOrId === 'object' && pkmOrId.id)
    ? pkmOrId
    : (all.find(p => p.name_cn === pkmOrId || p.name_en === pkmOrId) ||
       all.find(p => String(p.id) === String(pkmOrId) || p.formatted_no === pkmOrId));
  if (!pkm) return [];
  if (!all || all.length === 0) return [[pkm]];

  const byCn = (cn) => all.find(x => x && x.name_cn === cn);
  const byId = (id) => all.find(x => x && String(x.id) === String(id));
  const idStr = String(pkm.id || '');
  const cn = pkm.name_cn || '';

  const costumeId = parseInt(idStr, 10);
  if (costumeId >= 9001 && costumeId <= 9099) return [[pkm]];
  if (['37', '38'].includes(idStr)) return [[byId('37')], [byId('38')]].filter(s => s[0]);
  if (['7006', '7007'].includes(idStr)) return [[byId('7006')], [byId('7007')]].filter(s => s[0]);
  if (['58', '59'].includes(idStr)) return [[byId('58')], [byId('59')]].filter(s => s[0]);
  if (['7045', '7046'].includes(idStr)) return [[byId('7045')], [byId('7046')]].filter(s => s[0]);
  if (['7013', '7014'].includes(idStr)) return [[byId('7013')], [byId('7014')]].filter(s => s[0]);
  if (['194', '195'].includes(idStr)) return [[byId('194')], [byId('195')]].filter(s => s[0]);
  if (['7054', '980'].includes(idStr)) {
    const s1 = byId('7054');
    const s2Raw = byId('980');
    const s2 = s2Raw ? Object.assign({}, s2Raw, { evo_req: s2Raw.evo_req || 'Lv.15 + 40 糖' }) : null;
    return [s1 ? [s1] : [], s2 ? [s2] : []].filter(s => s.length > 0);
  }
  if (['133', '134', '135', '136', '196', '197', '470', '471', '700'].includes(idStr)) {
    const s1 = byId('133');
    const s2 = ['134', '135', '136', '196', '197', '470', '471', '700'].map(byId).filter(Boolean);
    return [s1 ? [s1] : [], s2].filter(s => s.length > 0);
  }
  if (['79', '80', '199'].includes(idStr)) {
    const s1 = byId('79');
    const s2 = ['80', '199'].map(byId).filter(Boolean);
    return [s1 ? [s1] : [], s2].filter(s => s.length > 0);
  }
  if (['280', '281', '282', '475'].includes(idStr)) {
    const s1 = byId('280');
    const s2 = byId('281');
    const s3 = ['282', '475'].map(byId).filter(Boolean);
    return [s1 ? [s1] : [], s2 ? [s2] : [], s3].filter(s => s.length > 0);
  }
  if (['848', '849', '8001'].includes(idStr)) {
    const s1 = byId('848');
    const s2 = ['849', '8001'].map(byId).filter(Boolean);
    return [s1 ? [s1] : [], s2].filter(s => s.length > 0);
  }
  // Cross-generation non-adjacent evolution lines (order-independent under National Dex sorting)
  const crossGenFamilies = [
    [['440'], ['113'], ['242']],
    [['172'], ['25'], ['26']],
    [['173'], ['35'], ['36']],
    [['174'], ['39'], ['40']],
    [['81'], ['82'], ['462']],
    [['95'], ['208']],
    [['175'], ['176'], ['468']],
    [['198'], ['430']],
    [['200'], ['429']],
    [['215'], ['461']],
    [['438'], ['185']],
    [['439'], ['122']],
    [['360'], ['202']]
  ];
  for (let i = 0; i < crossGenFamilies.length; i++) {
    const stagesIds = crossGenFamilies[i];
    if (stagesIds.some(st => st.includes(idStr))) {
      return stagesIds.map(st => st.map(byId).filter(Boolean)).filter(st => st.length > 0);
    }
  }
  if (cn.startsWith('南瓜精') || cn.startsWith('南瓜怪人')) {
    const m = cn.match(/\((.+?)\)/);
    const suffix = m ? ' (' + m[1] + ')' : '';
    const s1 = byCn('南瓜精' + suffix);
    const s2 = byCn('南瓜怪人' + suffix);
    return (s1 && s2) ? [[s1], [s2]] : [[pkm]];
  }

  const clean = all.filter(x => {
    const n = parseInt(x && x.id, 10);
    return x && !(n >= 9001 && n <= 9099);
  });
  const idx = clean.findIndex(x => x.name_cn === pkm.name_cn && String(x.id) === idStr);
  if (idx === -1) return [[pkm]];
  if (!pkm.evo_req && pkm.is_final === '〇') return [[pkm]];

  let start = idx;
  while (start > 0 && clean[start].evo_req) start--;
  const stages = [[clean[start]]];
  let cur = start + 1;
  while (cur < clean.length && clean[cur].evo_req) {
    stages.push([clean[cur]]);
    if (clean[cur].is_final === '〇') break;
    cur++;
  }
  return stages;
}

function renderPokedexEvolutionTreeHTML(pkm) {
  if (!pkm) return '';
  const tr = (k, params) => (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t(k, params) : k;
  const stages = getPokemonEvolutionFamily(pkm);
  if (!stages || stages.length === 0) return '';

  const totalMembers = stages.reduce((acc, s) => acc + s.length, 0);
  const hasBranch = stages.some(s => s.length > 1);
  let stageBadgeText = '';
  if (stages.length === 1 && totalMembers === 1) {
    stageBadgeText = tr('pokedex.evo_single_stage');
  } else if (hasBranch) {
    stageBadgeText = tr('dex.ui_evo_branch_stage', { count: stages.length });
  } else {
    stageBadgeText = tr('dex.ui_evo_chain_stage', { count: stages.length });
  }

  const stagesHtml = stages.map((stageNodes, sIdx) => {
    const nodesHtml = stageNodes.map(node => {
      const isCurrent = (node.name_cn && pkm.name_cn)
        ? (node.name_cn === pkm.name_cn && String(node.id) === String(pkm.id))
        : (String(node.id) === String(pkm.id));
      const nodeName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? window.I18N.getPokemonName(node)
        : (node.name_cn || node.name_en || '');
      const rawIcon = (typeof getIconUrl === 'function') ? getIconUrl(node) : (node.icon_url || node.icon || '');
      const iconSrc = (typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function')
        ? (window.mapExternalToLocalAsset(rawIcon) || rawIcon)
        : rawIcon;
      const reqStr = sIdx > 0 ? formatPokemonEvoReq(node.evo_req) : '';
      const targetKey = (String(node.id) === '710' || String(node.id) === '711') ? (node.name_cn || node.id) : (node.id || node.name_cn);
      const safeKey = String(targetKey).replace(/'/g, "\\'");
      const clickAttr = isCurrent ? '' : `onclick="window.PokemonApp.openPokemonDetailModal('${safeKey}')"`;
      const tipText = isCurrent
        ? tr('dex.ui_evo_current_tip', { name: nodeName })
        : tr('dex.ui_evo_switch_tip', { name: nodeName });

      return `
        <button type="button" class="pokedex-evo-node-btn ${isCurrent ? 'is-current' : ''}" data-evo-pkm-id="${escapeHtml(String(node.id || ''))}" data-evo-pkm-name="${escapeHtml(node.name_cn || '')}" ${clickAttr} title="${escapeHtml(tipText)}">
          ${reqStr ? `<span class="pokedex-evo-req-pill">${escapeHtml(reqStr)}</span>` : ''}
          <div class="pokedex-evo-node-main">
            ${iconSrc ? `<img src="${iconSrc}" class="pokedex-evo-node-icon" width="30" height="30" alt="${escapeHtml(nodeName)}" loading="lazy" decoding="async" onerror="handlePokemonIconError(this)">` : ''}
            <div class="pokedex-evo-node-meta">
              <span class="pokedex-evo-node-no">#${escapeHtml(String(node.formatted_no || node.id || ''))}</span>
              <span class="pokedex-evo-node-name font-bold">${escapeHtml(nodeName)}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    const arrowHtml = sIdx > 0
      ? `<div class="pokedex-evo-stage-arrow" aria-hidden="true">-&gt;</div>`
      : '';

    return `
      ${arrowHtml}
      <div class="pokedex-evo-stage-col ${stageNodes.length > 1 ? 'is-branch-col' : ''}" data-stage-idx="${sIdx + 1}">
        ${nodesHtml}
      </div>
    `;
  }).join('');

  return `
    <div class="pokedex-evo-tree-section" id="pokedex-evo-tree-section">
      <div class="pokedex-evo-tree-header">
        <span class="box-form-label" style="margin-bottom:0;">${tr('pokedex.evo_family_title')}</span>
        <span class="pokedex-evo-stage-badge">${escapeHtml(stageBadgeText)}</span>
      </div>
      <div class="pokedex-evo-tree-track ${hasBranch ? 'has-branch' : ''}">
        ${stagesHtml}
      </div>
    </div>
  `;
}

if (typeof window !== 'undefined') {
  window.getPokemonEvolutionFamily = getPokemonEvolutionFamily;
  window.formatPokemonEvoReq = formatPokemonEvoReq;
  window.renderPokedexEvolutionTreeHTML = renderPokedexEvolutionTreeHTML;
}

const _FALLBACK_POKEDEX_CTRL_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

function _getPokedexCtrlCaps() {
  const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
             (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_POKEDEX_CTRL_CAPS;
}

function getMainSkillMaxLevel(mainSkillName) {
  if (typeof window !== 'undefined' && typeof window.getMainSkillMaxLevel === 'function' && window.getMainSkillMaxLevel !== getMainSkillMaxLevel) {
    return window.getMainSkillMaxLevel(mainSkillName);
  }
  if (typeof window !== 'undefined' && window.UserBox && typeof window.UserBox.getMainSkillMaxLevel === 'function') {
    return window.UserBox.getMainSkillMaxLevel(mainSkillName);
  }
  if (!mainSkillName || typeof mainSkillName !== 'string') {
    return 6;
  }
  const clean = mainSkillName.trim();
  if (clean.includes('夢之碎片') || clean.includes('波導彈') || clean.includes('Dream Shard') || clean.includes('Aura Sphere')) {
    return 8;
  }
  if (
    clean.includes('能量填充') || clean.includes('能量充填') || clean.includes('Charge Strength') || clean.includes('蓄力') || clean.includes('夢魘') ||
    clean.includes('食材獲取') || clean.includes('食材精選') || clean.includes('Ingredient') || clean.includes('怪力鉗') || clean.includes('怪力钳') || clean.includes('超幸運') || clean.includes('正電') || clean.includes('禮物') ||
    clean.includes('料理強化') || clean.includes('料理等級') || clean.includes('Cooking Power') || clean.includes('負電') || clean.includes('魔法火焰') || clean.includes('Mystical Fire') || clean.includes('料理躍進') || clean.includes('料理輔助') || clean.includes('健美') || clean.includes('Bulk Up') ||
    clean.includes('揮指') || clean.includes('技能複製') || clean.includes('十項全能') || clean.includes('All-Rounder') || clean.includes('Metronome') || clean.includes('Skill Copy') || clean.includes('變身') || clean.includes('模仿') ||
    clean.includes('幫手支援') || clean.includes('Extra Helpful') || clean.includes('Helper Support')
  ) {
    return 7;
  }
  if (typeof window !== 'undefined' && window.MAIN_SKILLS_DATA) {
    const sData = window.MAIN_SKILLS_DATA[clean] || (Array.isArray(window.MAIN_SKILLS_DATA) ? window.MAIN_SKILLS_DATA.find(s => s && s.name === clean) : null);
    if (sData) {
      if (sData.levels && (sData.levels['8'] || sData.levels[8])) return 8;
      if (sData.levels && (sData.levels['7'] || sData.levels[7])) return 7;
      if (sData.maxLevel) return sData.maxLevel;
    }
  }
  return 6;
}

function getPokedexMainSkillMaxLvl(skillName) {
  return getMainSkillMaxLevel(skillName);
}

if (typeof window !== 'undefined') {
  if (!window.getMainSkillMaxLevel) window.getMainSkillMaxLevel = getMainSkillMaxLevel;
  window.getPokedexMainSkillMaxLvl = getPokedexMainSkillMaxLvl;
}

function parsePokedexIntervalToSec(intervalStr) {
  if (!intervalStr || intervalStr === '--') return 3600;
  const parts = intervalStr.split(':').map(n => parseInt(n, 10) || 0);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parseInt(intervalStr, 10) || 3600;
}

function openPokemonDetailModal(pokemonIdOrObject) {
  const pokemons = PokemonApp.allPokemons || window.allPokemons || [];
  let pkm = null;
  if (pokemonIdOrObject && typeof pokemonIdOrObject === 'object') {
    pkm = pokemonIdOrObject.id ? pokemonIdOrObject : null;
  }
  if (!pkm) {
    pkm = pokemons.find(p => p.name_cn === pokemonIdOrObject || p.name_en === pokemonIdOrObject) ||
          pokemons.find(p => String(p.id) === String(pokemonIdOrObject) || p.formatted_no === pokemonIdOrObject);
  }
  if (!pkm) return;

  const minEvoLvl = getPokedexMinEvolutionLevel(pkm);
  pokedexModalState.pkmId = pkm.id;
  pokedexModalState.pkm = pkm;
  pokedexModalState.level = Math.max(minEvoLvl, 30);
  pokedexModalState.skillLevel = 1;
  pokedexModalState.ribbon = 0;
  pokedexModalState.ingSlots = [0, 0, 0];

  // 根據專長給予智慧推薦性格，副技能一開始預設不選取 (留空)
  const spec = pkm.specialty || '';
  if (spec.includes('食材') || spec === 'Ingredients') {
    pokedexModalState.nature = '冷靜';
  } else if (spec.includes('樹果') || spec === 'Berries') {
    pokedexModalState.nature = '固執';
  } else {
    pokedexModalState.nature = '自大';
  }
  pokedexModalState.subskills = ['', '', '', '', ''];
  pokedexActiveSubskillSlot = 1;
  pokedexSubskillPaletteExpanded = false;

  let modalEl = document.getElementById('pokedex-detail-modal');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'pokedex-detail-modal';
    modalEl.className = 'pokedex-modal-backdrop';
    document.body.appendChild(modalEl);
  }

  prepareOverlayOpen(modalEl);
  modalEl.style.display = 'flex';
  try {
    document.body.style.overflow = 'hidden';
    if (document.body && document.body.classList) {
      document.body.classList.add('pokedex-modal-open');
    }
    if (typeof portalMobileOverlays === 'function') portalMobileOverlays(modalEl);
  } catch (e) {}

  renderPokedexDetailModalContent();
}


function prepareOverlayOpen(el) {
  if (!el) return;
  el.__closeGen = (el.__closeGen || 0) + 1;
  if (el.classList && el.classList.remove) el.classList.remove('overlay-closing');
}

function animateOverlayClose(el, done) {
  const finishNow = () => {
    if (el && el.classList && el.classList.remove) el.classList.remove('overlay-closing');
    if (el && el.style) el.style.display = 'none';
    if (typeof done === 'function') done();
  };
  if (!el || !el.style) {
    if (typeof done === 'function') done();
    return;
  }
  if (typeof el.addEventListener !== 'function') {
    finishNow();
    return;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)')?.matches) {
    finishNow();
    return;
  }
  const gen = (el.__closeGen || 0) + 1;
  el.__closeGen = gen;
  if (el.classList && el.classList.add) el.classList.add('overlay-closing');
  let finished = false;
  const finish = () => {
    if (finished || el.__closeGen !== gen) return;
    finished = true;
    finishNow();
  };
  const onEnd = (ev) => {
    const name = ev && ev.animationName;
    if (name !== 'overlayFadeOut' && name !== 'overlayDialogOut' && name !== 'overlaySheetOut') return;
    el.removeEventListener('animationend', onEnd);
    finish();
  };
  el.addEventListener('animationend', onEnd);
  setTimeout(finish, 300);
}

if (typeof window !== 'undefined') {
  window.prepareOverlayOpen = prepareOverlayOpen;
  window.animateOverlayClose = animateOverlayClose;
}

function closePokemonDetailModal() {
  dismissAllFloatingTooltips();
  const modalEl = document.getElementById('pokedex-detail-modal');
  if (modalEl) {
    const cleanup = () => {
      try {
        document.body.style.overflow = '';
        if (document.body && document.body.classList) {
          document.body.classList.remove('pokedex-modal-open');
        }
        if (typeof syncOverlayOpenState === 'function') syncOverlayOpenState();
      } catch (e) {}
    };
    animateOverlayClose(modalEl, cleanup);
  }
}

function updateSliderProgressFill(lvl) {
  const fillBar = document.getElementById('pokedex-slider-fill-bar');
  if (fillBar) {
    const caps = _getPokedexCtrlCaps();
    const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
    const percent = Math.min(100, Math.max(0, ((lvl - 1) / (maxLv - 1)) * 100));
    fillBar.style.width = `${percent.toFixed(2)}%`;
  }
}

function applyPokedexGodPreset() {
  const pkm = pokedexModalState.pkm;
  if (!pkm) return;
  const spec = pkm.specialty || '';
  const minEvoLvl = getPokedexMinEvolutionLevel(pkm);
  pokedexModalState.level = Math.max(minEvoLvl, 60);
  pokedexModalState.ribbon = 4;
  pokedexModalState.skillLevel = getPokedexMainSkillMaxLvl(pkm.main_skill);
  pokedexModalState.ingSlots = [0, 0, 0];

  if (spec.includes('食材') || spec === 'Ingredients') {
    pokedexModalState.nature = '冷靜';
    pokedexModalState.subskills = ['食材機率提升M', '幫手獎勵', '食材機率提升S', '幫忙速度M', '持有上限提升L'];
  } else if (spec.includes('樹果') || spec === 'Berries') {
    pokedexModalState.nature = '固執';
    pokedexModalState.subskills = ['樹果數量S', '幫手獎勵', '幫忙速度M', '幫忙速度S', '持有上限提升L'];
  } else if (isBerryBurstSkillSpecialist(pkm)) {
    // 樹果遽增型：完美結合樹果數量S與主技能爆發
    pokedexModalState.nature = '慎重';
    pokedexModalState.subskills = ['樹果數量S', '技能機率提升M', '幫手獎勵', '幫忙速度M', '持有上限提升L'];
  } else {
    // 技能型：全數回歸社群正統無爭議之「純技能高頻極致發動」神配
    // 避免任何樹果S加速塞包導致滿包（偷吃樹果）阻斷主技能判定
    pokedexModalState.nature = '慎重'; // 主技能機率▲ (+20%), 食材機率▼ (-20% 降低塞包風險，全力保障主技能判定)
    pokedexModalState.subskills = ['技能機率提升M', '幫手獎勵', '技能機率提升S', '幫忙速度M', '持有上限提升L'];
  }
  pokedexActiveSubskillSlot = 1;

  const slider = document.getElementById('pokedex-level-slider');
  const valText = document.getElementById('pokedex-level-val-text');
  if (slider) slider.value = pokedexModalState.level;
  if (valText) valText.textContent = pokedexModalState.level;
  updateSliderProgressFill(pokedexModalState.level);

  const natureSelect = document.getElementById('pokedex-poke-nature');
  if (natureSelect) natureSelect.value = pokedexModalState.nature;

  const skillSelect = document.getElementById('pokedex-poke-skill-level');
  if (skillSelect) skillSelect.value = pokedexModalState.skillLevel;

  const ribbonSelect = document.getElementById('pokedex-poke-ribbon');
  if (ribbonSelect) ribbonSelect.value = pokedexModalState.ribbon;

  syncPokedexCustomSelects();
  renderPokedexIngredientStrip();
  updatePokedexSubskillUI();
  updatePokedexModalAppraisalLive();
}

function syncPokedexCustomSelects() {
  ['pokedex-poke-skill-level', 'pokedex-poke-nature', 'pokedex-poke-ribbon'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el._customized) {
      el.dispatchEvent(new Event('sync-ui'));
    }
  });
}

function flashSliderLockedWall() {
  const lockedZone = document.getElementById('pokedex-slider-locked-zone');
  if (lockedZone) {
    lockedZone.classList.remove('locked-bounce');
    void lockedZone.offsetWidth;
    lockedZone.classList.add('locked-bounce');
  }
}

function applyPokedexResetPreset() {
  const minEvoLvl = getPokedexMinEvolutionLevel(pokedexModalState.pkm);
  pokedexModalState.level = Math.max(minEvoLvl, 30);
  pokedexModalState.nature = '坦率';
  pokedexModalState.subskills = ['', '', '', '', ''];
  pokedexModalState.skillLevel = 1;
  pokedexModalState.ribbon = 0;
  pokedexModalState.ingSlots = [0, 0, 0];
  pokedexActiveSubskillSlot = 1;

  const caps = _getPokedexCtrlCaps();
  const capLv = caps.POKEMON_LEVEL_CAP || 70;
  const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;

  const slider = document.getElementById('pokedex-level-slider');
  const valText = document.getElementById('pokedex-level-val-text');
  const unreleasedTag = document.getElementById('pokedex-level-unreleased-tag');
  if (slider) {
    slider.min = 1;
    slider.max = maxLv;
    slider.value = pokedexModalState.level;
  }
  if (valText) valText.textContent = pokedexModalState.level;
  updateSliderProgressFill(pokedexModalState.level);
  if (unreleasedTag) {
    if (pokedexModalState.level > capLv) { // default: pokedexModalState.level > 70
      unreleasedTag.classList.remove('hidden');
    } else {
      unreleasedTag.classList.add('hidden');
    }
  }

  const natureSelect = document.getElementById('pokedex-poke-nature');
  if (natureSelect) natureSelect.value = pokedexModalState.nature;

  const skillSelect = document.getElementById('pokedex-poke-skill-level');
  if (skillSelect) skillSelect.value = pokedexModalState.skillLevel;

  const ribbonSelect = document.getElementById('pokedex-poke-ribbon');
  if (ribbonSelect) ribbonSelect.value = pokedexModalState.ribbon;

  syncPokedexCustomSelects();
  renderPokedexIngredientStrip();
  updatePokedexSubskillUI();
  updatePokedexModalAppraisalLive();
}

function setPokedexModalLevel(val) {
  const caps = _getPokedexCtrlCaps();
  const capLv = caps.POKEMON_LEVEL_CAP || 70;
  const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
  const minEvoLvl = getPokedexMinEvolutionLevel(pokedexModalState.pkm);
  let parsed = parseInt(val, 10);
  if (isNaN(parsed)) parsed = minEvoLvl;
  let clamped = false;
  if (parsed < minEvoLvl) {
    parsed = minEvoLvl;
    clamped = true;
  } else if (parsed > maxLv) {
    parsed = maxLv;
  }
  pokedexModalState.level = parsed;

  const slider = document.getElementById('pokedex-level-slider');
  const valText = document.getElementById('pokedex-level-val-text');
  const unreleasedTag = document.getElementById('pokedex-level-unreleased-tag');
  if (slider) {
    if (slider.min != 1) slider.min = 1;
    if (slider.max != maxLv) slider.max = maxLv;
    if (parseInt(slider.value, 10) < minEvoLvl) {
      slider.value = minEvoLvl;
    } else if (slider.value != pokedexModalState.level) {
      slider.value = pokedexModalState.level;
    }
    if (clamped) {
      flashSliderLockedWall();
    }
  }
  if (valText) valText.textContent = pokedexModalState.level;
  updateSliderProgressFill(pokedexModalState.level);
  if (unreleasedTag) {
    if (pokedexModalState.level > capLv) { // default: pokedexModalState.level > 70
      unreleasedTag.classList.remove('hidden');
    } else {
      unreleasedTag.classList.add('hidden');
    }
  }
  const pins = document.querySelectorAll('#pokedex-track-pins-bar .pokedex-track-pin-btn');
  pins.forEach(pin => {
    const pinLv = parseInt(pin.getAttribute('data-pin-lv'), 10);
    if (pinLv === pokedexModalState.level) pin.classList.add('active');
    else pin.classList.remove('active');
  });
  renderPokedexIngredientStrip();
  updatePokedexModalAppraisalLive();
}

function setPokedexModalNature(val) {
  pokedexModalState.nature = val || '坦率';
  const natureSelect = document.getElementById('pokedex-poke-nature');
  if (natureSelect && natureSelect.value !== pokedexModalState.nature) natureSelect.value = pokedexModalState.nature;
  syncPokedexCustomSelects();
  updatePokedexModalAppraisalLive();
}

function setPokedexModalSubskill(idx, val) {
  pokedexModalState.subskills[idx] = val || '';
  updatePokedexSubskillUI();
  updatePokedexModalAppraisalLive();
}

function setPokedexModalSkillLevel(val) {
  pokedexModalState.skillLevel = parseInt(val, 10) || 1;
  const skillSelect = document.getElementById('pokedex-poke-skill-level');
  if (skillSelect && skillSelect.value != pokedexModalState.skillLevel) skillSelect.value = pokedexModalState.skillLevel;
  syncPokedexCustomSelects();
  updatePokedexModalAppraisalLive();
}

function setPokedexModalRibbon(val) {
  pokedexModalState.ribbon = parseInt(val, 10) || 0;
  const ribbonSelect = document.getElementById('pokedex-poke-ribbon');
  if (ribbonSelect && ribbonSelect.value != pokedexModalState.ribbon) ribbonSelect.value = pokedexModalState.ribbon;
  syncPokedexCustomSelects();
  updatePokedexModalAppraisalLive();
}

function setPokedexModalIng(slotIdx, val) {
  pokedexModalState.ingSlots[slotIdx] = parseInt(val, 10) || 0;
  renderPokedexIngredientStrip();
  updatePokedexModalAppraisalLive();
}

function selectPokedexSubskillSlot(slotNum) {
  pokedexActiveSubskillSlot = parseInt(slotNum, 10) || 1;
  updatePokedexSubskillUI();
}

function choosePokedexSubskill(skName) {
  if (!skName) return;

  const targetSlotIdx = pokedexActiveSubskillSlot - 1;
  const existingSlotIdx = pokedexModalState.subskills.indexOf(skName);

  if (existingSlotIdx === targetSlotIdx) {
    // Already in target slot: clicking it again clears the slot
    pokedexModalState.subskills[targetSlotIdx] = '';
  } else if (existingSlotIdx !== -1) {
    // Currently in another slot: swap with current skill in target slot
    const currentInTarget = pokedexModalState.subskills[targetSlotIdx] || '';
    pokedexModalState.subskills[existingSlotIdx] = currentInTarget;
    pokedexModalState.subskills[targetSlotIdx] = skName;
  } else {
    // Fresh assignment
    pokedexModalState.subskills[targetSlotIdx] = skName;
  }

  if (pokedexModalState.subskills[targetSlotIdx]) {
    let nextEmpty = -1;
    for (let s = 1; s <= 5; s++) {
      if (!pokedexModalState.subskills[s - 1]) {
        nextEmpty = s;
        break;
      }
    }
    if (nextEmpty !== -1) {
      pokedexActiveSubskillSlot = nextEmpty;
    } else if (pokedexActiveSubskillSlot < 5) {
      pokedexActiveSubskillSlot += 1;
    } else {
      pokedexActiveSubskillSlot = 1;
    }
  }

  updatePokedexSubskillUI();
  updatePokedexModalAppraisalLive();
}

function clearAllPokedexSubskills() {
  pokedexModalState.subskills = ['', '', '', '', ''];
  pokedexActiveSubskillSlot = 1;
  updatePokedexSubskillUI();
  updatePokedexModalAppraisalLive();
}

function togglePokedexSubskillPalette() {
  pokedexSubskillPaletteExpanded = !pokedexSubskillPaletteExpanded;
  const palette = document.getElementById('pokedex-subskill-palette');
  const btn = document.getElementById('pokedex-subskill-toggle-btn');
  if (palette) {
    if (pokedexSubskillPaletteExpanded) {
      palette.classList.add('palette-expanded');
    } else {
      palette.classList.remove('palette-expanded');
    }
  }
  if (btn) {
    const textSpan = (typeof btn.querySelector === 'function') ? btn.querySelector('.pokedex-subskill-toggle-text') : null;
    const label = pokedexSubskillPaletteExpanded
      ? (window.I18N?.t?.('dex.ui_collapse_subskills') ?? 'dex.ui_collapse_subskills')
      : (window.I18N?.t?.('dex.ui_expand_subskills') ?? 'dex.ui_expand_subskills');
    if (textSpan) textSpan.textContent = label;
    else btn.textContent = label;
    if (pokedexSubskillPaletteExpanded) {
      btn.classList.add('is-expanded');
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => {
          if (typeof btn.scrollIntoView === 'function') {
            btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      }
    } else {
      btn.classList.remove('is-expanded');
    }
  }
}

function renderPokedexIngredientStrip() {
  const container = document.getElementById('pokedex-ing-strip');
  if (!container) return;
  const pkm = pokedexModalState.pkm;
  if (!pkm) {
    container.innerHTML = '<span class="box-ing-placeholder-slot">--</span>';
    return;
  }

  const ingList = (pkm.ingredients && pkm.ingredients.length > 0)
    ? pkm.ingredients
    : [{ name: '特選蘋果' }, { name: '暖暖薑' }, { name: '美味尾巴' }];

  const ingA = ingList[0] || { name: '特選蘋果' };
  const ingB = ingList[1] || ingA;
  const ingC = ingList[2] || ingB || ingA;

  const rawLv30 = [ingA, ingB];
  const uniqueLv30 = Array.from(new Set(rawLv30.map(i => i.name))).map(n => rawLv30.find(i => i.name === n));

  const rawLv60 = [ingA, ingB, ingC];
  const uniqueLv60 = Array.from(new Set(rawLv60.map(i => i.name))).map(n => rawLv60.find(i => i.name === n));

  const slots = [
    { level: 1, allowed: [ingA], slotIdx: 0, tag: 'Lv.1' },
    { level: 30, allowed: uniqueLv30, slotIdx: 1, tag: 'Lv.30' },
    { level: 60, allowed: uniqueLv60, slotIdx: 2, tag: 'Lv.60' }
  ];

  container.innerHTML = slots.map((slot, sIdx) => {
    const isUnlocked = pokedexModalState.level >= slot.level;
    const currentOptIdx = pokedexModalState.ingSlots[slot.slotIdx] || 0;

    const optButtons = slot.allowed.map((ing, optIdx) => {
      const isSelected = currentOptIdx === optIdx;
      const ingDisplayName = window.I18N ? window.I18N.getIngredientName(ing.name) : ing.name;
      const rawIconUrl = ing.icon || (window.I18N && window.I18N.getIngredientIcon(ing.name)) || '';
      const iconUrl = (typeof window.mapExternalToLocalAsset === 'function' ? window.mapExternalToLocalAsset(rawIconUrl) : rawIconUrl) || rawIconUrl;
      return `
        <button type="button" class="box-ing-opt-btn ${isSelected ? 'active' : ''}" data-slot-idx="${slot.slotIdx}" data-opt-idx="${optIdx}" title="${escapeHtml(ingDisplayName)}" aria-label="${escapeHtml(ingDisplayName)}" onclick="window.PokemonApp.setPokedexModalIng(${slot.slotIdx}, ${optIdx})">
          <img src="${iconUrl}" class="box-ing-opt-icon" width="20" height="20" alt="${escapeHtml(ingDisplayName)}" loading="lazy" decoding="async">
        </button>
      `;
    }).join('');

    return `
      <div class="box-ing-slot-group ${isUnlocked ? '' : 'slot-locked'}" style="${isUnlocked ? '' : 'opacity:0.6;'}">
        <span class="box-ing-lvl-tag">${slot.tag}</span>
        <div class="box-ing-options-list">${optButtons}</div>
      </div>
      ${sIdx < 2 ? '<span class="box-ing-slot-sep">|</span>' : ''}
    `;
  }).join('');
}

function updatePokedexSubskillUI() {
  const tr = (k, params) => (window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t(k, params) : k;
  const subskills = pokedexModalState.subskills;
  const currentLevel = pokedexModalState.level;
  const caps = _getPokedexCtrlCaps();
  const capLv = caps.POKEMON_LEVEL_CAP || 70;
  const slotLevels = [10, 25, 50, 70, 80];

  // 1. 更新 5 個插槽按鈕
  const slotContainer = document.getElementById('pokedex-subskill-slots-row');
  if (slotContainer) {
    slotContainer.innerHTML = slotLevels.map((lvl, idx) => {
      const slotNum = idx + 1;
      const isActive = slotNum === pokedexActiveSubskillSlot;
      const skName = subskills[idx] || '';
      const isLevelReached = currentLevel >= lvl;
      const isUnreleasedSlot = lvl > capLv; // default: lvl > 70
      const isEffectActive = isLevelReached;

      let badgeHtml = '';
      if (!skName) {
        if (isLevelReached) {
          badgeHtml = `<span class="slot-val-badge slot-val-empty">${tr('dex.ui_slot_empty')}</span>`;
        } else {
          badgeHtml = `<span class="slot-val-badge slot-val-empty">${tr('dex.ui_slot_locked')}</span>`;
        }
      } else {
        const skObj = POKEDEX_MODAL_SUBSKILLS.find(s => s.name === skName);
        const tier = skObj ? skObj.tier : 'white';
        const skLabel = (window.I18N && typeof window.I18N.getSubSkillName === 'function')
          ? window.I18N.getSubSkillName(skName)
          : (skObj ? (window.I18N?.pick?.({ 'zh-TW': skName, 'en-US': skObj.name_en }) ?? skName) : skName);
        const inactiveCls = !isEffectActive ? 'pill-inactive' : '';
        badgeHtml = `<span class="slot-val-badge box-subskill-pill subskill-${tier} ${inactiveCls}">${escapeHtml(skLabel)}</span>`;
      }

      let statusTagHtml = '';
      if (!isLevelReached) {
        if (skName) {
          statusTagHtml = `<span class="slot-unreleased-tag slot-tag-inactive">${tr('dex.ui_slot_inactive')}</span>`;
        } else {
          statusTagHtml = `<span class="slot-unreleased-tag slot-tag-under-lvl">${tr('dex.ui_slot_level_low')}</span>`;
        }
      }

      const buttonClasses = ['box-subskill-slot-btn'];
      if (isActive) buttonClasses.push('active');
      if (!isLevelReached) buttonClasses.push('slot-under-lvl');
      if (skName && !isEffectActive) buttonClasses.push('slot-effect-inactive');

      let tooltipText = `Lv.${lvl}`;
      if (!isLevelReached) {
        tooltipText = `Lv.${lvl} (${tr('dex.ui_slot_requires_lv', { level: lvl })})`;
      } else if (isUnreleasedSlot) {
        tooltipText = `Lv.${lvl} (${tr('dex.ui_slot_sim_lv')})`;
      }

      return `
        <button type="button" class="${buttonClasses.join(' ')}" data-slot="${slotNum}" onclick="window.PokemonApp.selectPokedexSubskillSlot(${slotNum})" title="${tooltipText}">
          <span class="slot-lvl-header">Lv.${lvl} ${statusTagHtml}</span>
          ${badgeHtml}
        </button>
      `;
    }).join('');
  }

  // 2. 獲取已被選取的副技能
  const usedSkills = new Set();
  subskills.forEach(s => { if (s) usedSkills.add(s); });

  // 3. 更新平鋪選擇盤
  ['gold', 'blue', 'white'].forEach(tier => {
    const chipContainer = document.getElementById(`pokedex-subskill-chips-${tier}`);
    if (!chipContainer) return;

    const skillsInTier = POKEDEX_MODAL_SUBSKILLS.filter(s => s.tier === tier);
    chipContainer.innerHTML = skillsInTier.map(sk => {
      const skDisplayName = (window.I18N && typeof window.I18N.getSubSkillName === 'function')
        ? window.I18N.getSubSkillName(sk.name)
        : (window.I18N?.pick?.({ 'zh-TW': sk.name, 'en-US': sk.name_en }) ?? sk.name);
      const isUsed = usedSkills.has(sk.name);
      return `
        <button type="button" class="box-subskill-chip subskill-${tier} ${isUsed ? 'in-use' : ''}" data-name="${escapeHtml(sk.name)}" onclick="window.PokemonApp.choosePokedexSubskill('${escapeHtml(sk.name)}')" title="${escapeHtml(skDisplayName)}${isUsed ? tr('dex.ui_subskill_selected') : ''}">
          <span>${escapeHtml(skDisplayName)}</span>
          ${isUsed ? '<span style="font-size:10px;opacity:0.8;margin-left:2px;">[✓]</span>' : ''}
        </button>
      `;
    }).join('');
  });

  // 4. 更新展開/收合按鈕狀態與樣式
  const toggleBtn = document.getElementById('pokedex-subskill-toggle-btn');
  if (toggleBtn) {
    const textSpan = (typeof toggleBtn.querySelector === 'function') ? toggleBtn.querySelector('.pokedex-subskill-toggle-text') : null;
    const label = pokedexSubskillPaletteExpanded ? tr('dex.ui_collapse_subskills') : tr('dex.ui_expand_subskills');
    if (textSpan) textSpan.textContent = label;
    else toggleBtn.textContent = label;
    if (pokedexSubskillPaletteExpanded) {
      toggleBtn.classList.add('is-expanded');
    } else {
      toggleBtn.classList.remove('is-expanded');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getMainSkillMaxLevel,
    getPokedexMainSkillMaxLvl,
    getPokemonEvolutionFamily: typeof getPokemonEvolutionFamily !== 'undefined' ? getPokemonEvolutionFamily : undefined,
    formatPokemonEvoReq: typeof formatPokemonEvoReq !== 'undefined' ? formatPokemonEvoReq : undefined,
    renderPokedexEvolutionTreeHTML: typeof renderPokedexEvolutionTreeHTML !== 'undefined' ? renderPokedexEvolutionTreeHTML : undefined
  };
}

function getPokedexMainSkillYield(mainSkillName, skillLevel, dailyTriggers) {
  const s = mainSkillName || '';
  const lvl = parseInt(skillLevel, 10) || 1;
  const lvlIdx = Math.max(0, lvl - 1);
  const tr = (key, params) => {
    const res = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function')
      ? window.I18N.t(key, params)
      : undefined;
    return typeof res === 'string' ? res : key;
  };
  let label = s
    ? ((typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function') ? window.I18N.getMainSkillName(s) : s)
    : tr('dex.ui_main_skill_default');
  let singleVal = 0;
  let singleText = '';
  let valueText = '';
  let dailyTotal = 0;

  // 1. 健美 (食材獲取S + 料理成功S)
  if (s.includes('健美') || s.includes('料理輔助') || s.includes('Bulk Up') || s.includes('Cooking Support')) {
    const ingTable = [6, 8, 11, 14, 17, 21, 24];
    const tastyTable = [1, 2, 2, 3, 3, 4, 5];
    const ingVal = ingTable[Math.min(lvlIdx, ingTable.length - 1)];
    const tastyVal = tastyTable[Math.min(lvlIdx, tastyTable.length - 1)];
    const dailyIng = dailyTriggers * ingVal;
    const dailyTasty = dailyTriggers * tastyVal;
    dailyTotal = dailyIng;
    label = tr('dex.ui_sy_bulk_up_lbl');
    valueText = tr('dex.ui_sy_bulk_up_val', { ing: dailyIng.toFixed(1), tasty: dailyTasty.toFixed(1) });
    singleText = tr('dex.ui_sy_bulk_up_sgl', { ing: ingVal, tasty: tastyVal });
  }
  // 1b. 魔法火焰 (料理強化S + 料理成功S)
  else if (s.includes('魔法火焰') || s.includes('料理躍進') || s.includes('Mystical Fire') || s.includes('Cooking Advance')) {
    const potTable = [7, 10, 12, 17, 22, 27, 31];
    const tastyTable = [1, 2, 2, 3, 3, 4, 5];
    const potVal = potTable[Math.min(lvlIdx, potTable.length - 1)];
    const tastyVal = tastyTable[Math.min(lvlIdx, tastyTable.length - 1)];
    const dailyPot = dailyTriggers * potVal;
    const dailyTasty = dailyTriggers * tastyVal;
    dailyTotal = dailyPot;
    label = tr('dex.ui_sy_mystical_fire_lbl');
    valueText = tr('dex.ui_sy_mystical_fire_val', { pot: dailyPot.toFixed(1), tasty: dailyTasty.toFixed(1) });
    singleText = tr('dex.ui_sy_mystical_fire_sgl', { pot: potVal, tasty: tastyVal });
  }
  // 2. 正電
  else if (s.includes('正電') || s.includes('Plus')) {
    const table = [5, 7, 9, 12, 14, 16, 18];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_plus_lbl');
    valueText = tr('dex.ui_sy_extra_ings_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_plus_sgl', { val: singleVal });
  }
  // 3. 禮物
  else if (s.includes('禮物') || s.includes('Present')) {
    const table = [4, 6, 8, 11, 13, 15, 17];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_present_lbl');
    valueText = tr('dex.ui_sy_extra_ings_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_present_sgl', { val: singleVal });
  }
  // 4. 食材獲取S
  else if (s.includes('食材獲取') || s.includes('Ingredient Magnet')) {
    const table = [6, 8, 11, 14, 17, 21, 24];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_magnet_s_lbl');
    valueText = tr('dex.ui_sy_extra_ings_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_ings_sgl', { val: singleVal });
  }
  // 5. 怪力鉗
  else if (s.includes('怪力鉗') || s.includes('怪力钳') || s.includes('Hyper Cutter')) {
    const table = [5, 6, 8, 11, 13, 16, 18];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_hyper_cutter_lbl');
    valueText = tr('dex.ui_sy_selected_ings_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_hyper_cutter_sgl', { val: singleVal });
  }
  // 6. 超幸運
  else if (s.includes('超幸運') || s.includes('Super Luck')) {
    const table = [5, 6, 8, 11, 13, 16, 18];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_super_luck_lbl');
    valueText = tr('dex.ui_sy_selected_ings_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_super_luck_sgl', { val: singleVal });
  }
  // 7. 食材精選S
  else if (s.includes('食材精選') || s.includes('Ingredient Draw')) {
    const table = [5, 6, 8, 11, 13, 16, 18];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_draw_s_lbl');
    valueText = tr('dex.ui_sy_selected_ings_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_ings_sgl', { val: singleVal });
  }
  // 8. 精神擊破
  else if (s.includes('精神擊破') || s.includes('Psystrike')) {
    const table = [2640, 3753, 5178, 7149, 9870, 13638, 18515];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_psystrike_lbl');
    valueText = tr('dex.ui_sy_psystrike_val', { val: Math.round(dailyTotal).toLocaleString() });
    singleText = tr('dex.ui_sy_psystrike_sgl', { val: singleVal.toLocaleString() });
  }
  // 9. 能量填充M / 夢魘
  else if (s.includes('能量填充M') || s.includes('Charge Str. M') || s.includes('Charge Strength M') || s.includes('夢魘') || s.includes('Bad Dreams')) {
    const isBadDreams = s.includes('夢魘') || s.includes('Bad Dreams');
    const table = isBadDreams ? [2640, 3753, 5178, 7149, 9870, 13638, 18515] : [880, 1251, 1726, 2383, 3290, 4546, 6409];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = isBadDreams ? tr('dex.ui_sy_bad_dreams_lbl') : tr('dex.ui_sy_charge_m_lbl');
    valueText = tr('dex.ui_sy_str_val', { val: Math.round(dailyTotal).toLocaleString() });
    singleText = tr('dex.ui_sy_str_sgl', { val: singleVal.toLocaleString() });
  }
  // 10. 能量填充S / 蓄力
  else if (s.includes('能量填充S') || s.includes('Charge Str. S') || s.includes('Charge Strength S') || s.includes('蓄力') || s.includes('Stockpile')) {
    if (s.includes('隨機') || s.includes('Random')) {
      const table = [500, 712, 982, 1354, 1870, 2583, 4015];
      singleVal = table[Math.min(lvlIdx, table.length - 1)];
      dailyTotal = dailyTriggers * singleVal;
      label = tr('dex.ui_sy_charge_s_rand_lbl');
      valueText = tr('dex.ui_sy_charge_s_rand_val', { val: Math.round(dailyTotal).toLocaleString() });
      singleText = tr('dex.ui_sy_charge_s_rand_sgl', { val: singleVal.toLocaleString() });
    } else if (s.includes('蓄力') || s.includes('Stockpile')) {
      const table = [600, 853, 1177, 1625, 2243, 3099, 4502];
      singleVal = table[Math.min(lvlIdx, table.length - 1)];
      dailyTotal = dailyTriggers * singleVal;
      label = tr('dex.ui_sy_stockpile_lbl');
      valueText = tr('dex.ui_sy_stockpile_val', { val: Math.round(dailyTotal).toLocaleString() });
      singleText = tr('dex.ui_sy_stockpile_sgl', { val: singleVal.toLocaleString() });
    } else {
      const table = [400, 569, 785, 1083, 1496, 2066, 3212];
      singleVal = table[Math.min(lvlIdx, table.length - 1)];
      dailyTotal = dailyTriggers * singleVal;
      label = tr('dex.ui_sy_charge_s_lbl');
      valueText = tr('dex.ui_sy_str_val', { val: Math.round(dailyTotal).toLocaleString() });
      singleText = tr('dex.ui_sy_str_sgl', { val: singleVal.toLocaleString() });
    }
  }
  // 11. 新月祈禱
  else if (s.includes('新月祈禱') || s.includes('Lunar Prayer')) {
    const table = [3, 4, 5, 7, 9, 11];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_lunar_prayer_lbl');
    valueText = tr('dex.ui_sy_lunar_prayer_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_lunar_prayer_sgl', { val: singleVal });
  }
  // 12. 樹果汁
  else if (s.includes('樹果汁') || s.includes('Berry Juice')) {
    const table = [5, 7, 9, 11, 15, 18];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_berry_juice_lbl');
    valueText = tr('dex.ui_sy_team_ene_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_berry_juice_sgl', { val: singleVal });
  }
  // 13. 活力全體療癒S
  else if (s.includes('活力全體療癒') || s.includes('Energy for Everyone')) {
    const table = [5, 7, 9, 11, 15, 18];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_e4e_s_lbl');
    valueText = tr('dex.ui_sy_team_ene_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_heal_pts_sgl', { val: singleVal });
  }
  // 14. 月光
  else if (s.includes('月光') || s.includes('Moonlight')) {
    const table = [12, 16, 21, 26, 33, 43];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_moonlight_lbl');
    valueText = tr('dex.ui_sy_self_ene_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_moonlight_sgl', { val: singleVal });
  }
  // 15. 活力充填S
  else if (s.includes('活力充填') || s.includes('活力填充') || s.includes('Charge Energy')) {
    const table = [12, 16, 21, 26, 33, 43];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_charge_ene_s_lbl');
    valueText = tr('dex.ui_sy_self_ene_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_heal_pts_sgl', { val: singleVal });
  }
  // 16. 治癒波動
  else if (s.includes('治癒波動') || s.includes('Heal Pulse')) {
    const table = [6, 8, 11, 14, 18, 22];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal * 2;
    label = tr('dex.ui_sy_heal_pulse_lbl');
    valueText = tr('dex.ui_sy_heal_pulse_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_heal_pulse_sgl', { val: singleVal });
  }
  // 17. 蹭蹭臉頰
  else if (s.includes('蹭蹭臉頰') || s.includes('Nuzzle')) {
    const table = [9, 12, 16, 20, 26, 35];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_nuzzle_lbl');
    valueText = tr('dex.ui_sy_ally_ene_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_nuzzle_sgl', { val: singleVal });
  }
  // 18. 活力療癒S
  else if (s.includes('活力療癒') || s.includes('Energizing Cheer')) {
    const table = [12, 15, 20, 25, 33, 44];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_cheer_s_lbl');
    valueText = tr('dex.ui_sy_ally_ene_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_heal_pts_sgl', { val: singleVal });
  }
  // 19. 幫手加速
  else if (s.includes('幫手加速') || s.includes('Helper Boost')) {
    const table = [6, 7, 8, 9, 10, 11];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    const hbTw = s.includes('（') ? s : '幫手加速';
    label = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.pick === 'function')
      ? window.I18N.pick({ 'zh-TW': hbTw, 'en-US': 'Helper Boost' })
      : hbTw;
    valueText = tr('dex.ui_sy_helper_boost_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_helper_boost_sgl', { val: singleVal });
  }
  // 20a. 幫手照應S (洗翠卡蒂狗 / 洗翠風速狗：Lv.1~7 幫忙 3/3/4/4/5/6/7 次 + 技能加成抽選 1/2/2/3/4/5/6 次)
  else if (s.includes('幫手照應') || s.includes('帮手照应') || s.includes('Skillful Help')) {
    const helpTable = [3, 3, 4, 4, 5, 6, 7];
    const rollTable = [1, 2, 2, 3, 4, 5, 6];
    const idx = Math.min(lvlIdx, helpTable.length - 1);
    singleVal = helpTable[idx];
    const singleRolls = rollTable[idx];
    dailyTotal = dailyTriggers * singleVal;
    const pickText = (tw, en) => (typeof window !== 'undefined' && window.I18N && typeof window.I18N.pick === 'function')
      ? window.I18N.pick({ 'zh-TW': tw, 'en-US': en })
      : tw;
    label = pickText('幫手照應S', 'Skillful Help S');
    valueText = tr('dex.ui_sy_extra_helpful_val', { val: dailyTotal.toFixed(1) });
    singleText = pickText(`${singleVal} 次幫忙 + 抽 ${singleRolls} 次技能加成`, `${singleVal} helps + ${singleRolls} skill roll(s)`);
  }
  // 20. 幫手支援S
  else if (s.includes('幫手支援') || s.includes('Extra Helpful')) {
    const table = [6, 7, 8, 9, 10, 11, 12];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_extra_helpful_lbl');
    valueText = tr('dex.ui_sy_extra_helpful_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_helps_sgl', { val: singleVal });
  }
  // 21. 樹果遽增 / 流星群 / 畫皮 (excluding 精神擊破)
  else if (s.includes('樹果遽增') || s.includes('Berry Burst') || s.includes('流星群') || s.includes('Draco Meteor') || s.includes('畫皮') || s.includes('Disguise')) {
    const isMimikyu = s.includes('畫皮') || s.includes('Disguise');
    const isDraco = s.includes('流星群') || s.includes('Draco Meteor');
    const table = isMimikyu ? [12, 18, 23, 29, 35, 41] : [15, 22, 29, 36, 43, 50];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = isMimikyu ? tr('dex.ui_sy_disguise_lbl') : (isDraco ? tr('dex.ui_sy_draco_meteor_lbl') : tr('dex.ui_sy_berry_burst_lbl'));
    valueText = tr('dex.ui_sy_extra_berries_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_approx_berries_sgl', { val: singleVal });
  }
  // 22. 波導彈
  else if (s.includes('波導彈') || s.includes('Aura Sphere')) {
    const shardTable = [240, 340, 480, 670, 920, 1260, 1800, 2500];
    const strTable = [200, 280, 396, 552, 758, 1038, 1482, 2042];
    const singleShard = shardTable[Math.min(lvlIdx, shardTable.length - 1)];
    const singleStr = strTable[Math.min(lvlIdx, strTable.length - 1)];
    const dailyShard = dailyTriggers * singleShard;
    const dailyStr = dailyTriggers * singleStr;
    dailyTotal = dailyShard;
    label = tr('dex.ui_sy_aura_sphere_lbl');
    valueText = tr('dex.ui_sy_aura_sphere_val', { shards: Math.round(dailyShard).toLocaleString(), str: Math.round(dailyStr).toLocaleString() });
    singleText = tr('dex.ui_sy_aura_sphere_sgl', { shards: singleShard.toLocaleString(), str: singleStr.toLocaleString() });
  }
  // 23. 夢之碎片獲取S
  else if (s.includes('夢之碎片') || s.includes('Dream Shard')) {
    if (s.includes('隨機') || s.includes('Random')) {
      const table = [300, 425, 600, 838, 1150, 1575, 2250, 2875];
      singleVal = table[Math.min(lvlIdx, table.length - 1)];
      dailyTotal = dailyTriggers * singleVal;
      label = tr('dex.ui_sy_shards_rand_lbl');
      valueText = tr('dex.ui_sy_shards_rand_val', { val: Math.round(dailyTotal).toLocaleString() });
      singleText = tr('dex.ui_sy_shards_rand_sgl', { val: singleVal.toLocaleString() });
    } else {
      const table = [240, 340, 480, 670, 920, 1260, 1800, 2500];
      singleVal = table[Math.min(lvlIdx, table.length - 1)];
      dailyTotal = dailyTriggers * singleVal;
      label = tr('dex.ui_sy_shards_s_lbl');
      valueText = tr('dex.ui_sy_shards_s_val', { val: Math.round(dailyTotal).toLocaleString() });
      singleText = tr('dex.ui_sy_shards_s_sgl', { val: singleVal.toLocaleString() });
    }
  }
  // 24. 負電
  else if (s.includes('負電') || s.includes('Minus')) {
    const table = [5, 7, 9, 12, 16, 20, 24];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_minus_lbl');
    valueText = tr('dex.ui_sy_pot_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_minus_sgl', { val: singleVal });
  }
  // 25. 料理強化S
  else if (s.includes('料理強化') || s.includes('Cooking Power Up')) {
    const table = [7, 10, 12, 17, 22, 27, 31];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_cook_power_lbl');
    valueText = tr('dex.ui_sy_pot_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_pot_sgl', { val: singleVal });
  }
  // 26. 料理成功S (not including 健美 / 魔法火焰)
  else if (s.includes('料理成功') || s.includes('Tasty Chance')) {
    const table = [4, 5, 6, 7, 8, 10];
    singleVal = table[Math.min(lvlIdx, table.length - 1)];
    dailyTotal = dailyTriggers * singleVal;
    label = tr('dex.ui_sy_tasty_chance_lbl');
    valueText = tr('dex.ui_sy_tasty_chance_val', { val: dailyTotal.toFixed(1) });
    singleText = tr('dex.ui_sy_tasty_chance_sgl', { val: singleVal });
  }
  // 27. 揮指 / 模仿 / 變身 / 十項全能
  else if (s.includes('揮指') || s.includes('Metronome') || s.includes('模仿') || s.includes('Mimic') || s.includes('變身') || s.includes('Transform') || s.includes('十項全能') || s.includes('All-Rounder')) {
    singleVal = 1;
    dailyTotal = dailyTriggers;
    label = (s.includes('變身') || s.includes('Transform'))
      ? tr('dex.ui_sy_transform_lbl')
      : ((s.includes('模仿') || s.includes('Mimic'))
        ? tr('dex.ui_sy_mimic_lbl')
        : ((s.includes('十項全能') || s.includes('All-Rounder')) ? tr('dex.ui_sy_all_rounder_lbl') : tr('dex.ui_sy_metronome_lbl')));
    valueText = tr('dex.ui_sy_metronome_val');
    singleText = tr('dex.ui_sy_metronome_sgl');
  } else if (s) {
    singleVal = 1;
    dailyTotal = dailyTriggers;
    label = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function')
      ? window.I18N.getMainSkillName(s)
      : s;
    valueText = tr('dex.ui_sy_generic_val', { val: dailyTriggers.toFixed(2) });
    singleText = tr('dex.ui_sy_generic_sgl');
  }

  const mainSkillDesc = typeof getSkillDescription === 'function' ? getSkillDescription(s) : '';

  return {
    mainSkillExtraDaily: dailyTotal,
    mainSkillLabel: `${label} (Lv.${lvl})`,
    mainSkillValueText: valueText,
    mainSkillSingleText: singleText,
    mainSkillDesc: mainSkillDesc
  };
}

function getIngCountFromBase(basePkm, slotIdx, ingName) {
  if (!basePkm || !basePkm.ingredients) {
    return slotIdx === 0 ? 1 : (slotIdx === 1 ? 2 : 4);
  }
  const found = basePkm.ingredients.find(function(ig) { return ig.name === ingName; });
  if (found) {
    if (slotIdx === 0 && found.l1 !== undefined) return parseInt(found.l1, 10);
    if (slotIdx === 1 && found.l30 !== undefined) return parseInt(found.l30, 10);
    if (slotIdx === 2 && found.l60 !== undefined) return parseInt(found.l60, 10);
    if (typeof found.count === 'number') return found.count;
  }
  const slotIng = basePkm.ingredients[slotIdx];
  if (slotIng) {
    if (slotIdx === 0 && slotIng.l1 !== undefined) return parseInt(slotIng.l1, 10);
    if (slotIdx === 1 && slotIng.l30 !== undefined) return parseInt(slotIng.l30, 10);
    if (slotIdx === 2 && slotIng.l60 !== undefined) return parseInt(slotIng.l60, 10);
    if (typeof slotIng.count === 'number') return slotIng.count;
  }
  return slotIdx === 0 ? 1 : (slotIdx === 1 ? 2 : 4);
}

function calculatePokedexIngredientFormulas(customState) {
  const _pokedexStatsCache = calculatePokedexIngredientFormulas._cache || (calculatePokedexIngredientFormulas._cache = new Map());
  const state = customState || pokedexModalState;
  const pkm = (state && state.pkm) || pokedexModalState.pkm;
  if (!pkm) return null;

  const currentLevel = (state && state.level != null) ? state.level : pokedexModalState.level;
  const currentNature = (state && state.nature != null) ? state.nature : pokedexModalState.nature;
  const subskills = (state && state.subskills != null) ? state.subskills : pokedexModalState.subskills;
  const ribbon = (state && state.ribbon != null) ? state.ribbon : pokedexModalState.ribbon;
  const skillLevel = (state && state.skillLevel != null) ? state.skillLevel : pokedexModalState.skillLevel;
  const ingSlots = (state && state.ingSlots != null) ? state.ingSlots : pokedexModalState.ingSlots;
  const customIngredients = (state && (state.customIngredients || state.ingredients)) ? (state.customIngredients || state.ingredients) : null;

  const localeTag = (window.I18N && typeof window.I18N.t === 'function' ? window.I18N.t('dex.ui_locale_tag') : null) || 'zh-TW';
  const isCleanseMintFlag = !!(state && (state.cleanseMint || state.mint || (pkm && (pkm.cleanseMint || pkm.mint))));
  const pkmKey = pkm.id || pkm.formatted_no || pkm.name_cn || (pkm.name && pkm.name.cn) || pkm.name_en || '';
  const subKey = Array.isArray(subskills) ? subskills.map(s => typeof s === 'string' ? s : (s && s.name ? s.name : '')).join(',') : '';
  const ingSlotKey = customIngredients
    ? 'cust:' + customIngredients.map(c => typeof c === 'string' ? c : (c && c.name ? c.name : '')).join(',')
    : 'slots:' + (Array.isArray(ingSlots) ? ingSlots.join(',') : '');
  const pkmIngBaseKey = Array.isArray(pkm.ingredients) ? pkm.ingredients.map(i => `${i.name}:${i.l1 || ''}/${i.l30 || ''}/${i.l60 || ''}`).join(';') : '';
  const statsCacheKey = `${localeTag}|${pkmKey}|${pkm.interval || ''}|${pkm.ingredient_rate || ''}|${pkm.skill_rate || ''}|${pkm.carry || pkm.carryCapacity || ''}|${pkm.main_skill || ''}|${pkm.specialty || ''}|${pkm.is_final || ''}|${pkmIngBaseKey}|${currentLevel}|${currentNature}|${isCleanseMintFlag ? 1 : 0}|${ribbon}|${skillLevel}|${subKey}|${ingSlotKey}`;

  if (_pokedexStatsCache.has(statsCacheKey)) {
    return _pokedexStatsCache.get(statsCacheKey);
  }

  // 1. 基礎數值
  const baseIngRate = parseFloat(pkm.ingredient_rate || '0') || 20.0;
  const baseSkillRate = parseFloat(pkm.skill_rate || '0') || 2.0;
  const baseIntervalSec = parsePokedexIntervalToSec(pkm.interval);

  // 2. 副技能加成判定 (Lv.10, Lv.25, Lv.50, Lv.70, Lv.80)
  const slotLevels = [10, 25, 50, 70, 80];
  let subskillIngBonus = 0;
  let subskillSpeedBonus = 0;
  let subskillSkillBonus = 0;
  const activeSubskillNames = [];

  subskills.forEach((s, idx) => {
    const sName = (typeof s === 'string') ? s : (s && s.name ? s.name : '');
    if (!sName) return;
    const isUnlocked = currentLevel >= slotLevels[idx];
    if (isUnlocked) {
      activeSubskillNames.push(sName);
      if (sName === '食材機率提升M' || sName.includes('Ingredient Finder M')) subskillIngBonus += 36;
      if (sName === '食材機率提升S' || sName.includes('Ingredient Finder S')) subskillIngBonus += 18;
      if (sName === '幫忙速度M' || sName.includes('Helping Speed M')) subskillSpeedBonus += 14;
      if (sName === '幫忙速度S' || sName.includes('Helping Speed S')) subskillSpeedBonus += 7;
      if (sName === '幫手獎勵' || sName.includes('Helping Bonus')) subskillSpeedBonus += 5;
      if (sName === '技能機率提升M' || sName.includes('Skill Trigger M')) subskillSkillBonus += 36;
      if (sName === '技能機率提升S' || sName.includes('Skill Trigger S')) subskillSkillBonus += 18;
    }
  });

  // 3. 性格修正
  const isCleanseMint = !!(state && (state.cleanseMint || state.mint || (pkm && (pkm.cleanseMint || pkm.mint))));
  const natureObj = POKEDEX_MODAL_NATURES.find(n => n.name === currentNature || n.name_en === currentNature) || { buffType: 'none', debuffType: 'none' };
  let natureIngMult = 1.0;
  let natureSpeedMult = 1.0;
  let natureSkillMult = 1.0;

  if (!isCleanseMint) {
    if (natureObj.buffType === 'ingredient') natureIngMult = 1.20;
    else if (natureObj.debuffType === 'ingredient') natureIngMult = 0.80;

    if (natureObj.buffType === 'speed') natureSpeedMult = 0.90;
    else if (natureObj.debuffType === 'speed') natureSpeedMult = 1.075;

    if (natureObj.buffType === 'skill') natureSkillMult = 1.20;
    else if (natureObj.debuffType === 'skill') natureSkillMult = 0.80;
  }

  // 4. 最終食材發動率
  const finalIngRate = baseIngRate * (1 + subskillIngBonus / 100) * natureIngMult;

  // 5. 幫忙速度與每日幫忙次數
  const levelSpeedDiscount = (currentLevel - 1) * 0.002;
  const speedReduction = Math.min(0.35, subskillSpeedBonus / 100);

  let ribbonDiscount = 0;
  if (ribbon > 0 && window.AppraisalLab && typeof window.AppraisalLab.getRibbonBonus === 'function') {
    const remEvos = window.AppraisalLab.getRemainingEvolutions(pkm);
    const rBonus = window.AppraisalLab.getRibbonBonus(ribbon, remEvos);
    ribbonDiscount = rBonus.speedDiscount || 0;
  }

  const effectiveIntervalSec = Math.max(600, Math.round(baseIntervalSec * (1 - levelSpeedDiscount) * (1 - speedReduction) * natureSpeedMult * (1 - ribbonDiscount)));
  const ENERGY_INTERVAL_MULT = 0.45;
  const BASE_CALC_SECONDS = 43200; // 12 小時日間活躍基準 (12 hours = 43200s)
  const idealIntervalSec = Math.round(effectiveIntervalSec * ENERGY_INTERVAL_MULT * 10) / 10;
  const dailyHelps = BASE_CALC_SECONDS / (effectiveIntervalSec * ENERGY_INTERVAL_MULT);
  const dailyIngDrops = dailyHelps * (finalIngRate / 100);

  // 6. 樹果產量與單日能量 (12h) 精算
  const berryObj = (typeof getPokemonBerry === 'function') ? getPokemonBerry(pkm) : { name: '', icon: '' };
  const berryName = window.I18N ? window.I18N.getBerryName(berryObj.name) : berryObj.name;
  const berryRawName = berryObj.name || '';
  const _rawBerryIcon = berryObj.icon || '';
  const berryIcon = (_rawBerryIcon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
    ? window.resolveLocalAssetUrl(_rawBerryIcon)
    : _rawBerryIcon;
  const berryBaseEnergy = getBerryBaseEnergy(berryRawName || pkm.type);
  const singleBerryEnergy = calculateSingleBerryEnergy(berryBaseEnergy, currentLevel);

  const isBerrySpec = !!(pkm.specialty && (pkm.specialty.includes('樹果') || pkm.specialty === 'Berries' || pkm.specialty === 'berry'));
  const baseBerryCount = isBerrySpec ? 2 : 1;
  const hasBFS = activeSubskillNames.some(s => s === '樹果數量S' || s.includes('Berry Finding'));
  const berriesPerHelp = baseBerryCount + (hasBFS ? 1 : 0);

  const dailyBerryHelps = Math.max(0, dailyHelps - dailyIngDrops);
  const dailyBerryCount = dailyBerryHelps * berriesPerHelp;
  const dailyBerryEnergy = Math.round(dailyBerryCount * singleBerryEnergy);
  const dailyBerryEnergyFav = dailyBerryEnergy * 2;

  // 7. 各槽位食材掉落計算
  const ingredientsList = pkm.ingredients || [];
  let unlockedSlotCount = 1;
  if (currentLevel >= 60) unlockedSlotCount = 3;
  else if (currentLevel >= 30) unlockedSlotCount = 2;

  const activeIngredientDetails = [];
  const summaryYieldMap = new Map();

  for (let s = 0; s < unlockedSlotCount; s++) {
    let ingData = null;
    let count = 1;
    if (customIngredients && customIngredients[s]) {
      const cItem = customIngredients[s];
      const cName = (typeof cItem === 'string') ? cItem : (cItem.name || '');
      const found = ingredientsList.find(i => i.name === cName || i.name_en === cName);
      if (found) {
        ingData = found;
      } else {
        const icon = (window.I18N && typeof window.I18N.getIngredientIcon === 'function') ? window.I18N.getIngredientIcon(cName) : '';
        ingData = { name: cName, icon: icon };
      }
      count = getIngCountFromBase(pkm, s, ingData.name);
    } else {
      const ingChoiceIdx = ingSlots[s] || 0;
      ingData = ingredientsList[ingChoiceIdx] || ingredientsList[0] || { name: '甜甜蜜', icon: '' };
      if (s === 0) count = parseInt(ingData.l1 || 1, 10);
      else if (s === 1) count = parseInt(ingData.l30 || ingData.l1 || 1, 10);
      else if (s === 2) count = parseInt(ingData.l60 || ingData.l30 || ingData.l1 || 1, 10);
    }

    const ingName = window.I18N ? window.I18N.getIngredientName(ingData.name) : ingData.name;
    const ingDailyCount = (dailyIngDrops * (count / unlockedSlotCount));
    const rawIngIcon = ingData.icon || '';
    const resolvedIngIcon = (rawIngIcon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? window.resolveLocalAssetUrl(rawIngIcon)
      : rawIngIcon;

    activeIngredientDetails.push({
      slot: s + 1,
      name: ingName,
      rawName: ingData.name,
      icon: resolvedIngIcon,
      count: count,
      dailyYield: ingDailyCount
    });

    const prev = summaryYieldMap.get(ingData.name) || { name: ingName, icon: resolvedIngIcon, daily: 0 };
    prev.daily += ingDailyCount;
    summaryYieldMap.set(ingData.name, prev);
  }

  let totalDailyIngredients = 0;
  summaryYieldMap.forEach(item => {
    totalDailyIngredients += item.daily;
  });

  // 8. 持有上限計算 (基礎持有 + 副技能 + 睡飽飽獎章)
  const baseCarry = parseInt(pkm.carry || pkm.carryCapacity || '0', 10) || 0;
  let subskillCarryBonus = 0;
  subskills.forEach((s, idx) => {
    const sName = (typeof s === 'string') ? s : (s && s.name ? s.name : '');
    if (!sName) return;
    const isUnlocked = currentLevel >= slotLevels[idx];
    if (isUnlocked) {
      if (sName === '持有上限提升L' || sName.includes('Inventory Up L')) subskillCarryBonus += 18;
      else if (sName === '持有上限提升M' || sName.includes('Inventory Up M')) subskillCarryBonus += 12;
      else if (sName === '持有上限提升S' || sName.includes('Inventory Up S')) subskillCarryBonus += 6;
    }
  });

  let ribbonCarryBonus = 0;
  if (ribbon > 0 && window.AppraisalLab && typeof window.AppraisalLab.getRibbonBonus === 'function') {
    const remEvos = window.AppraisalLab.getRemainingEvolutions(pkm);
    const rBonus = window.AppraisalLab.getRibbonBonus(ribbon, remEvos);
    ribbonCarryBonus = rBonus.carry || 0;
  }

  const effectiveCarry = baseCarry + subskillCarryBonus + ribbonCarryBonus;
  const diffCarry = effectiveCarry - baseCarry;

  // 9. 主技能附加期望 (全主技能全量精算支援)
  const finalSkillRate = baseSkillRate * (1 + subskillSkillBonus / 100) * natureSkillMult;
  const dailyTriggers = dailyHelps * (finalSkillRate / 100);

  const diffIngRate = finalIngRate - baseIngRate;
  const diffSkillRate = finalSkillRate - baseSkillRate;
  const diffSec = effectiveIntervalSec - baseIntervalSec;

  const skillYield = getPokedexMainSkillYield(pkm.main_skill, skillLevel, dailyTriggers);
  const mainSkillExtraDaily = skillYield.mainSkillExtraDaily;
  const mainSkillLabel = skillYield.mainSkillLabel;
  const mainSkillValueText = skillYield.mainSkillValueText;
  const mainSkillSingleText = skillYield.mainSkillSingleText;
  const mainSkillDesc = skillYield.mainSkillDesc;

  const resultObj = {
    baseCarry,
    subskillCarryBonus,
    ribbonCarryBonus,
    effectiveCarry,
    diffCarry,
    diffIngRate,
    diffSkillRate,
    diffSec,
    baseIngRate,
    subskillIngBonus,
    natureIngMult,
    cleanseMint: isCleanseMint,
    finalIngRate,
    baseIntervalSec,
    effectiveIntervalSec,
    energyIntervalMult: ENERGY_INTERVAL_MULT,
    baseCalcSeconds: BASE_CALC_SECONDS,
    idealIntervalSec,
    dailyHelps,
    dailyIngDrops,
    berryName,
    berryRawName,
    berryIcon,
    berryBaseEnergy,
    singleBerryEnergy,
    isBerrySpec,
    baseBerryCount,
    hasBFS,
    berriesPerHelp,
    dailyBerryHelps,
    dailyBerryCount,
    dailyBerryEnergy,
    dailyBerryEnergyFav,
    unlockedSlotCount,
    activeIngredientDetails,
    summaryYieldList: Array.from(summaryYieldMap.values()),
    totalDailyIngredients,
    mainSkillExtraDaily,
    mainSkillLabel,
    mainSkillValueText,
    mainSkillSingleText,
    mainSkillDesc,
    dailyTriggers,
    baseSkillRate,
    subskillSkillBonus,
    natureSkillMult,
    finalSkillRate,
    levelSpeedDiscount,
    subskillSpeedBonus,
    natureSpeedMult,
    ribbonDiscount
  };
  if (_pokedexStatsCache.size > 500) {
    _pokedexStatsCache.clear();
  }
  _pokedexStatsCache.set(statsCacheKey, resultObj);
  return resultObj;
}

const STAGE3_INHERITED_MIN_LEVELS = {
  '土王': 15, 'Clodsire': 15,
  '大食花': 16, 'Victreebel': 16,
  '隆隆岩': 19, 'Golem': 19,
  '自爆磁怪': 23, 'Magnezone': 23,
  '耿鬼': 19, 'Gengar': 19,
  '艾路雷朵': 15, 'Gallade': 15,
  '鍬農炮蟲': 15, 'Vikavolt': 15,
  '巴布土撥': 14, 'Pawmot': 14
};

function getPokedexMinEvolutionLevel(pkm) {
  if (!pkm) return 1;
  const name = pkm.name_cn || (pkm.name && pkm.name.cn) || pkm.name_en || (pkm.name && pkm.name.en) || '';
  if (STAGE3_INHERITED_MIN_LEVELS[name]) {
    return STAGE3_INHERITED_MIN_LEVELS[name];
  }
  if (!pkm.evo_req) return 1;
  const match = pkm.evo_req.match(/Lv\.?\s*(\d+)/i);
  if (match) {
    return parseInt(match[1], 10) || 1;
  }
  return 1;
}

// Canonical evolution items definitions for Pokedex modal linkage
const POKEDEX_EVO_ITEM_DEFINITIONS = [
  { id: 'thunder_stone', name_tw: '雷之石', name_cn: '雷之石', name_en: 'Thunder Stone', icon: 'https://www.serebii.net/pokemonsleep/items/thunderstone.png' },
  { id: 'fire_stone',    name_tw: '火之石', name_cn: '火之石', name_en: 'Fire Stone',    icon: 'https://www.serebii.net/pokemonsleep/items/firestone.png' },
  { id: 'water_stone',   name_tw: '水之石', name_cn: '水之石', name_en: 'Water Stone',   icon: 'https://www.serebii.net/pokemonsleep/items/waterstone.png' },
  { id: 'leaf_stone',    name_tw: '葉之石', name_cn: '叶之石', name_en: 'Leaf Stone',    icon: 'https://www.serebii.net/pokemonsleep/items/leafstone.png' },
  { id: 'moon_stone',    name_tw: '月之石', name_cn: '月之石', name_en: 'Moon Stone',    icon: 'https://www.serebii.net/pokemonsleep/items/moonstone.png' },
  { id: 'sun_stone',     name_tw: '太陽之石', name_cn: '太阳之石', name_en: 'Sun Stone', icon: 'https://www.serebii.net/itemdex/sprites/sunstone.png' },
  { id: 'ice_stone',     name_tw: '冰之石', name_cn: '冰之石', name_en: 'Ice Stone',     icon: 'https://www.serebii.net/pokemonsleep/items/icestone.png' },
  { id: 'shiny_stone',   name_tw: '光之石', name_cn: '光之石', name_en: 'Shiny Stone',   icon: 'https://www.serebii.net/pokemonsleep/items/shinystone.png' },
  { id: 'dusk_stone',    name_tw: '暗之石', name_cn: '暗之石', name_en: 'Dusk Stone',    icon: 'https://www.serebii.net/pokemonsleep/items/duskstone.png' },
  { id: 'dawn_stone',    name_tw: '覺醒之石', name_cn: '觉醒之石', name_en: 'Dawn Stone', icon: 'https://www.serebii.net/pokemonsleep/items/dawnstone.png' },
  { id: 'oval_stone',    name_tw: '渾圓之石', name_cn: '浑圆之石', name_en: 'Oval Stone', icon: 'https://www.serebii.net/pokemonsleep/items/ovalstone.png' },
  { id: 'linking_cord',  name_tw: '聯繫繩', name_cn: '联系绳', name_en: 'Linking Cord',  icon: 'https://www.serebii.net/pokemonsleep/items/linkingcord.png' },
  { id: 'metal_coat',    name_tw: '金屬膜', name_cn: '金属膜', name_en: 'Metal Coat',    icon: 'https://www.serebii.net/pokemonsleep/items/metalcoat.png' },
  { id: 'kings_rock',    name_tw: '王者之證', name_cn: '王者之证', name_en: "King's Rock", icon: "https://www.serebii.net/pokemonsleep/items/king'srock.png" },
  { id: 'razor_claw',    name_tw: '銳利之爪', name_cn: '锐利之爪', name_en: 'Razor Claw', icon: 'https://www.serebii.net/pokemonsleep/items/razorclaw.png' }
];

function getPokemonEvolutionItems(pkm) {
  if (!pkm || !pkm.evo_req || typeof pkm.evo_req !== 'string') return [];
  const req = pkm.evo_req;
  const matched = [];

  for (let i = 0; i < POKEDEX_EVO_ITEM_DEFINITIONS.length; i++) {
    const def = POKEDEX_EVO_ITEM_DEFINITIONS[i];
    if (
      req.includes(def.name_tw) ||
      req.includes(def.name_cn) ||
      req.toLowerCase().includes(def.name_en.toLowerCase())
    ) {
      const activeLang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function')
        ? window.I18N.getLanguage()
        : 'zh-TW';
      let displayName = activeLang === 'en-US' ? def.name_en : (activeLang === 'zh-CN' ? def.name_cn : def.name_tw);
      if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getItemName === 'function') {
        const lookedUp = window.I18N.getItemName(def.id);
        if (lookedUp && lookedUp !== def.id) displayName = lookedUp;
      }
      let iconUrl = def.icon;
      if (typeof window !== 'undefined' && Array.isArray(window.ITEMS_DATA)) {
        const itemRecord = window.ITEMS_DATA.find(x => x.id === def.id);
        if (itemRecord && itemRecord.icon_url) {
          iconUrl = itemRecord.icon_url;
        }
      }
      const resolvedIconUrl = (iconUrl && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(iconUrl)
        : iconUrl;
      matched.push({
        id: def.id,
        name: displayName,
        icon_url: resolvedIconUrl
      });
    }
  }
  return matched;
}

function openPokedexEvoItemModal(itemId) {
  if (!itemId || typeof window === 'undefined') return;
  if (window.WikiDB && typeof window.WikiDB.openItemDetailModal === 'function') {
    window.WikiDB.openItemDetailModal(itemId);
    return;
  }
  if (typeof window.openItemDetailModal === 'function') {
    window.openItemDetailModal(itemId);
    return;
  }
  const jobs = [];
  if (typeof window.loadLazyCssForTab === 'function') jobs.push(window.loadLazyCssForTab('wiki'));
  if (typeof window.ensureTabModules === 'function') jobs.push(window.ensureTabModules('wiki'));
  if (jobs.length === 0) return;
  Promise.all(jobs).then(() => {
    if (window.WikiDB && typeof window.WikiDB.openItemDetailModal === 'function') {
      window.WikiDB.openItemDetailModal(itemId);
    } else if (typeof window.openItemDetailModal === 'function') {
      window.openItemDetailModal(itemId);
    }
  }).catch(() => {});
}

if (typeof window !== 'undefined') {
  window.openPokedexEvoItemModal = openPokedexEvoItemModal;
}

function renderPokedexEvoItemChipsHTML(pkm) {
  const items = getPokemonEvolutionItems(pkm);
  if (!items || items.length === 0) return '';

  return items.map(item => {
    const tip = window.I18N?.t?.('dex.ui_evo_item_tip', { name: item.name }) ?? 'dex.ui_evo_item_tip';
    return `<button type="button" class="pokedex-evo-item-btn pokedex-evo-item-icon-only" data-evo-item-id="${item.id}" onclick="window.openPokedexEvoItemModal && window.openPokedexEvoItemModal('${item.id}')" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">${item.icon_url ? `<img src="${item.icon_url}" class="pokedex-evo-item-icon" width="20" height="20" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async">` : ''}</button>`;
  }).join('');
}

function renderPokedexEvoGuardBadgeHTML(pkm, level) {
  const minLv = getPokedexMinEvolutionLevel(pkm);
  if (minLv <= 1) return '';
  const t = (k, def) => window.I18N ? window.I18N.t(k, def) : def;
  const currentLevel = parseInt(level, 10) || 1;
  const isBelow = currentLevel < minLv;
  if (isBelow) {
    const tipTpl = t('pokedex.evo_guard_tip_below', '此形態最低進化等級為 Lv.{0}，點擊可快速調整至門檻等級');
    const tip = tipTpl.replace('{0}', minLv);
    const label = t('pokedex.evo_guard_below', '進化門檻 Lv.');
    return `<button type="button" class="pokedex-evo-guard-badge evo-warning" onclick="window.PokemonApp.setPokedexModalLevel(${minLv})" title="${tip}">[!] ${label}${minLv}</button>`;
  } else {
    const tipTpl = t('pokedex.evo_guard_tip_met', '已達此形態最低進化門檻 (Lv.{0}+)');
    const tip = tipTpl.replace('{0}', minLv);
    const label = t('pokedex.evo_guard_met', '已達門檻 Lv.');
    return `<span class="pokedex-evo-guard-badge evo-passed" title="${tip}">[✓] ${label}${minLv}+</span>`;
  }
}

function formatPokedexIntervalDiff(diffSec) {
  if (diffSec === 0) return { text: '(+0s)', cls: 'diff-zero' };
  const absSec = Math.abs(diffSec);
  const m = Math.floor(absSec / 60);
  const s = absSec % 60;
  const timeStr = m > 0 ? `${m}:${s < 10 ? '0' : ''}${s}` : `${s}s`;
  if (diffSec < 0) {
    return { text: `(-${timeStr})`, cls: 'diff-pos' };
  } else {
    return { text: `(+${timeStr})`, cls: 'diff-neg' };
  }
}

function renderPokedexIntervalValue(f, pkm) {
  if (!f) return formatHelpInterval(pkm ? pkm.interval : 0);
  const mainVal = formatHelpInterval(f.effectiveIntervalSec);
  const diff = formatPokedexIntervalDiff(f.diffSec);
  return `${mainVal}<span class="header-stat-diff ${diff.cls}">${diff.text}</span>`;
}

function renderPokedexCarryValue(f, pkm) {
  if (!f) {
    const baseC = pkm ? (pkm.carry || pkm.carryCapacity || '--') : '--';
    return `${baseC}`;
  }
  const diffVal = f.diffCarry;
  let diffCls = 'diff-zero';
  let diffSign = '+';
  if (diffVal > 0) {
    diffCls = 'diff-pos';
    diffSign = '+';
  } else if (diffVal < 0) {
    diffCls = 'diff-neg';
    diffSign = '';
  }
  return `${f.effectiveCarry}<span class="header-stat-diff ${diffCls}">(${diffSign}${diffVal})</span>`;
}

function formatRateWithTens(val) {
  if (typeof val !== 'number' || isNaN(val)) return '--';
  const parts = val.toFixed(2).split('.');
  // When integer part is single-digit (e.g. 2.10%), pad with a figure space (\u2007)
  // instead of '0', leaving a visual empty space of exact digit width for vertical % alignment.
  const intPart = parts[0].length < 2 ? '\u2007' + parts[0] : parts[0];
  return `${intPart}.${parts[1]}%`;
}

function renderPokedexIngRateValue(f, pkm) {
  if (!f || typeof f.finalIngRate !== 'number') {
    if (!pkm || !pkm.ingredient_rate) return '--';
    const num = parseFloat(pkm.ingredient_rate);
    return isNaN(num) ? pkm.ingredient_rate : formatRateWithTens(num);
  }
  const diffVal = f.diffIngRate;
  let diffCls = 'diff-zero';
  let diffSign = '+';
  if (diffVal > 0.001) {
    diffCls = 'diff-pos';
    diffSign = '+';
  } else if (diffVal < -0.001) {
    diffCls = 'diff-neg';
    diffSign = '';
  }
  return `${formatRateWithTens(f.finalIngRate)}<span class="header-stat-diff ${diffCls}">(${diffSign}${diffVal.toFixed(2)}%)</span>`;
}

function renderPokedexSkillRateValue(f, pkm) {
  if (!f || typeof f.finalSkillRate !== 'number') {
    if (!pkm || !pkm.skill_rate) return '--';
    const num = parseFloat(pkm.skill_rate);
    return isNaN(num) ? pkm.skill_rate : formatRateWithTens(num);
  }
  const diffVal = f.diffSkillRate;
  let diffCls = 'diff-zero';
  let diffSign = '+';
  if (diffVal > 0.001) {
    diffCls = 'diff-pos';
    diffSign = '+';
  } else if (diffVal < -0.001) {
    diffCls = 'diff-neg';
    diffSign = '';
  }
  return `${formatRateWithTens(f.finalSkillRate)}<span class="header-stat-diff ${diffCls}">(${diffSign}${diffVal.toFixed(2)}%)</span>`;
}

function renderPokedexRibbonOptionsHTML(pkm, currentRibbon) {
  let remainingEvos = 0;
  if (pkm) {
    if (typeof window !== 'undefined' && window.AppraisalLab && typeof window.AppraisalLab.getRemainingEvolutions === 'function') {
      remainingEvos = window.AppraisalLab.getRemainingEvolutions(pkm);
    } else {
      const isFinal = (typeof isFinalEvolution === 'function')
        ? isFinalEvolution(pkm)
        : (pkm.is_final === '〇' || pkm.is_final === 'O' || pkm.is_final === 'o' || pkm.is_final === true || pkm.is_final === '1');
      remainingEvos = isFinal ? 0 : 1;
    }
  }

  const tr = (k) => window.I18N?.t?.(k) ?? k;
  const currentVal = parseInt(currentRibbon, 10) || 0;
  let opt2Text = '';
  const opt3Text = tr('dex.ui_ribbon_lv3');
  let opt4Text = '';

  if (!pkm) {
    opt2Text = tr('dex.ui_ribbon_lv2_generic');
    opt4Text = tr('dex.ui_ribbon_lv4_generic');
  } else if (remainingEvos === 2) {
    opt2Text = tr('dex.ui_ribbon_lv2_evo2');
    opt4Text = tr('dex.ui_ribbon_lv4_evo2');
  } else if (remainingEvos === 1) {
    opt2Text = tr('dex.ui_ribbon_lv2_evo1');
    opt4Text = tr('dex.ui_ribbon_lv4_evo1');
  } else {
    opt2Text = tr('dex.ui_ribbon_lv2_evo0');
    opt4Text = tr('dex.ui_ribbon_lv4_evo0');
  }

  const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : (typeof window !== 'undefined' && window.location && window.location.pathname.includes('/app/') ? '../' : '');
  const optionsData = [
    { val: 0, text: tr('dex.ui_ribbon_lv0'), icon: '' },
    { val: 1, text: tr('dex.ui_ribbon_lv1'), icon: `${base}assets/ribbons/ribbon_lv1.webp` },
    { val: 2, text: opt2Text, icon: `${base}assets/ribbons/ribbon_lv2.webp` },
    { val: 3, text: opt3Text, icon: `${base}assets/ribbons/ribbon_lv3.webp` },
    { val: 4, text: opt4Text, icon: `${base}assets/ribbons/ribbon_lv4.webp` }
  ];

  return optionsData.map(o => `
    <option value="${o.val}" ${o.icon ? `data-icon="${o.icon}"` : ''} ${o.val === currentVal ? 'selected' : ''}>${escapeHtml(o.text)}</option>
  `).join('');
}

function renderPokedexStrategyCardHTML(pkm) {
  if (!pkm) return '';

  const tr = (k) => window.I18N?.t?.(k) ?? k;
  const subName = (k) => window.I18N?.getSubSkillName?.(k) ?? k;
  const specialty = pkm.specialty || '';
  let roleTitle = '';
  let coreSkill = '';
  let coreTier = 'gold';
  let recommendedSubs = [];
  let recommendedNatures = '';

  if (specialty === '樹果' || specialty.indexOf('樹果') !== -1 || specialty === 'Berries') {
    roleTitle = tr('dex.ui_strat_berry_title');
    coreSkill = subName('樹果數量S');
    coreTier = 'gold';
    recommendedSubs = ['樹果數量S', '幫手獎勵', '幫忙速度M', '幫忙速度S', '持有上限提升L'].map(subName);
    recommendedNatures = tr('dex.ui_strat_berry_nature');
  } else if (specialty === '食材' || specialty.indexOf('食材') !== -1 || specialty === 'Ingredients') {
    roleTitle = tr('dex.ui_strat_ing_title');
    coreSkill = subName('食材機率提升M');
    coreTier = 'blue';
    recommendedSubs = ['幫手獎勵', '食材機率提升M', '食材機率提升S', '幫忙速度M', '幫忙速度S', '持有上限提升L'].map(subName);
    recommendedNatures = tr('dex.ui_strat_ing_nature');
  } else {
    const isBerryBurst = isBerryBurstSkillSpecialist(pkm);
    const isHealer = isHealerSkillSpecialist(pkm);
    const isHelper = isHelperBoostSkillSpecialist(pkm);
    const isCharge = isChargeStrengthSkillSpecialist(pkm);

    if (isBerryBurst) {
      roleTitle = tr('dex.ui_strat_burst_title');
      coreSkill = [subName('樹果數量S'), subName('技能機率提升M')];
      coreTier = 'gold';
      recommendedSubs = ['樹果數量S', '技能機率提升M', '幫手獎勵', '幫忙速度M', '持有上限提升L', '技能機率提升S'].map(subName);
      recommendedNatures = tr('dex.ui_strat_burst_nature');
    } else if (isHealer) {
      roleTitle = tr('dex.ui_strat_healer_title');
      coreSkill = subName('技能機率提升M');
      coreTier = 'blue';
      recommendedSubs = ['技能機率提升M', '幫手獎勵', '技能機率提升S', '幫忙速度M', '幫忙速度S', '持有上限提升L'].map(subName);
      recommendedNatures = tr('dex.ui_strat_healer_nature');
    } else if (isHelper) {
      roleTitle = tr('dex.ui_strat_helper_title');
      coreSkill = subName('技能機率提升M');
      coreTier = 'blue';
      recommendedSubs = ['技能機率提升M', '幫手獎勵', '技能機率提升S', '持有上限提升L', '幫忙速度M', '持有上限提升M'].map(subName);
      recommendedNatures = tr('dex.ui_strat_helper_nature');
    } else if (isCharge) {
      roleTitle = tr('dex.ui_strat_charge_title');
      coreSkill = subName('技能機率提升M');
      coreTier = 'blue';
      recommendedSubs = ['技能機率提升M', '幫手獎勵', '技能機率提升S', '幫忙速度M', '持有上限提升L', '樹果數量S'].map(subName);
      recommendedNatures = tr('dex.ui_strat_charge_nature');
    } else {
      roleTitle = tr('dex.ui_strat_tactical_title');
      coreSkill = subName('技能機率提升M');
      coreTier = 'blue';
      recommendedSubs = ['幫手獎勵', '技能機率提升M', '技能機率提升S', '幫忙速度M', '幫忙速度S', '持有上限提升L'].map(subName);
      recommendedNatures = tr('dex.ui_strat_tactical_nature');
    }
  }

  const getSubskillTier = (name) => {
    const sk = POKEDEX_MODAL_SUBSKILLS.find(item =>
      item.name === name ||
      item.name_en === name ||
      (typeof window !== 'undefined' && window.I18N && typeof window.I18N.toSimplified === 'function' && window.I18N.toSimplified(item.name) === name)
    );
    return sk ? sk.tier : 'white';
  };

  const coreChipsHtml = Array.isArray(coreSkill)
    ? coreSkill.map(sk => `<span class="strategy-chip subskill-${getSubskillTier(sk)} strategy-core-chip">${escapeHtml(sk)}</span>`).join(' ')
    : `<span class="strategy-chip subskill-${coreTier} strategy-core-chip">${escapeHtml(coreSkill)}</span>`;

  return `
    <div class="pokedex-strategy-card">
      <div class="strategy-card-title pokedex-formula-badge font-bold">${roleTitle}</div>
      <div class="strategy-details-grid">
        <div class="strategy-item strategy-item-core">
          <span class="strategy-k strategy-core-k">${tr('dex.ui_strat_core_skill')}：</span>
          ${coreChipsHtml}
        </div>
        <div class="strategy-item">
          <span class="strategy-k">${tr('dex.ui_strat_recommended')}：</span>
          <div class="strategy-chips-wrap">
            ${recommendedSubs.map(s => `<span class="strategy-chip subskill-${getSubskillTier(s)}">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
        <div class="strategy-item">
          <span class="strategy-k">${tr('dex.ui_strat_best_nature')}：</span>
          <span class="strategy-v text-accent">${recommendedNatures}</span>
        </div>
      </div>
    </div>
  `;
}

function renderPokedexFormulaBreakdownHTML(f, pkm) {
  if (!f) return '';
  const t = (k, def) => window.I18N ? window.I18N.t(k, def) : def;
  const tr = (k, params) => (window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t(k, params) : k;

  const natureIngMultStr = f.cleanseMint
    ? tr('dex.ui_mint_mult', { val: f.natureIngMult.toFixed(2) })
    : f.natureIngMult.toFixed(2);
  const natureSkillMultStr = f.cleanseMint
    ? tr('dex.ui_mint_mult', { val: f.natureSkillMult.toFixed(2) })
    : f.natureSkillMult.toFixed(2);
  const subskillIngMultStr = (1 + f.subskillIngBonus / 100).toFixed(2);
  const subskillSkillMultStr = (1 + f.subskillSkillBonus / 100).toFixed(2);

  return `
    <div class="pokedex-formula-inner">
      <div class="pokedex-formula-header">
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="pokedex-formula-badge font-bold">${t('pokedex.formula_title', '產能算法精算拆解')}</span>
          <button type="button" class="pokedex-formula-help-btn" onclick="window.PokemonApp.togglePokedexEnergyHelp(event)" title="${tr('dex.ui_energy_help_btn_tip')}" aria-label="Energy Info">?</button>
        </div>
        <div id="pokedex-energy-help-popover" class="pokedex-energy-help-popover" style="display:none;" role="tooltip">
          <div class="pokedex-energy-help-backdrop" onclick="window.PokemonApp.closePokedexEnergyHelp(event)"></div>
          <div class="pokedex-energy-help-bubble">
            <div class="energy-help-title font-bold">${tr('dex.ui_energy_help_title')}</div>
            <div class="energy-help-body">${tr('dex.ui_energy_help_body')}</div>
          </div>
        </div>
      </div>

      <!-- 單一整合精算卡片 (無冗餘外框，邏輯由間隔頻率 -> 樹果能量 -> 食材產量 -> 技能期望，清晰順暢) -->
      <div class="pokedex-calc-unified-box">
        <!-- 步驟 1：實質幫忙間隔與日間次數基準 -->
        <div class="unified-calc-row">
          <div class="calc-row-header">
            <span class="calc-row-label font-bold">${tr('dex.ui_step_helps_title')}</span>
            <div class="calc-row-header-values">
              <span class="calc-val-main font-bold calc-color-helps">${f.dailyHelps.toFixed(1)} ${tr('dex.ui_unit_helps')}</span>
            </div>
          </div>
          <div class="calc-row-formula">
            <span class="formula-derive font-mono">${tr('dex.ui_helps_formula_prefix')}${f.effectiveIntervalSec}s × 0.45) = <strong class="calc-color-helps">${f.dailyHelps.toFixed(1)} ${tr('dex.ui_unit_helps')}</strong></span>
          </div>
        </div>

        <!-- 步驟 2：樹果產量與單日能量 -->
        <div class="unified-calc-row">
          <div class="calc-row-header">
            <span class="calc-row-label font-bold">${tr('dex.ui_step_berry_title')}</span>
            <div class="calc-row-header-values">
              <span class="calc-val-main font-bold calc-color-berry">${f.dailyBerryEnergy.toLocaleString()} ${tr('dex.ui_unit_strength')}</span>
            </div>
          </div>
          <div class="calc-row-formula">
            <span class="formula-derive font-mono"><span class="formula-var font-bold">${f.dailyBerryHelps.toFixed(1)}${tr('dex.ui_unit_helps_compact')}</span> × <span class="calc-color-berry font-bold">${f.berriesPerHelp}${tr('dex.ui_unit_berries_compact')}</span> × <span class="formula-var" title="${tr('dex.ui_single_berry_tip')}">${f.singleBerryEnergy}</span> = <strong class="calc-color-berry">${f.dailyBerryEnergy.toLocaleString()} ${tr('dex.ui_unit_strength')}</strong></span>
          </div>
          <div class="berry-row-detail font-mono">
            <span class="berry-detail-left">${f.berryIcon ? `<img src="${f.berryIcon}" class="yield-pill-img" width="17" height="17" alt="${escapeHtml(f.berryName)}" loading="lazy" decoding="async" style="vertical-align:middle;margin-right:2px;">` : ''}<span class="yield-pill-name">${escapeHtml(f.berryName)}</span> <span class="calc-color-berry font-bold">${f.singleBerryEnergy} ${tr('dex.ui_energy_per_berry')}</span></span>
            <span class="calc-color-berry-fav font-bold" title="${tr('dex.ui_fav_berry_tip')}">${tr('dex.ui_fav_berry_prefix')}${f.dailyBerryEnergyFav.toLocaleString()} ${tr('dex.ui_unit_strength')}</span>
          </div>
        </div>

        <!-- 步驟 3：最終食材發動率與單日掉落產量 -->
        <div class="unified-calc-row">
          <div class="calc-row-header">
            <span class="calc-row-label font-bold">${t('pokedex.final_ing_rate', '最終食材發動率')}</span>
            <div class="calc-row-header-values">
              <span class="calc-val-main font-bold calc-color-ing">${f.finalIngRate.toFixed(2)}%</span>
            </div>
          </div>
          <div class="calc-row-formula">
            <span class="formula-var" title="${tr('dex.ui_base_ing_rate_tip')}">${f.baseIngRate.toFixed(1)}%</span>
            <span class="formula-op">×</span>
            <span class="formula-var" title="${tr('dex.ui_subskill_mult_tip')}">${subskillIngMultStr}</span>
            <span class="formula-op">×</span>
            <span class="formula-var" title="${f.cleanseMint ? tr('dex.ui_nature_mint_tip') : tr('dex.ui_nature_tip')}">${natureIngMultStr}</span>
            <span class="formula-op">=</span>
            <span class="formula-res font-bold calc-color-ing">${f.finalIngRate.toFixed(2)}%</span>
            <span class="formula-op">-&gt;</span>
            <span class="formula-derive font-mono"><span class="calc-color-helps font-bold">${f.dailyHelps.toFixed(1)}${tr('dex.ui_unit_helps_compact')}</span> × <span class="calc-color-ing font-bold">${f.finalIngRate.toFixed(2)}%</span> = <strong class="calc-color-yield">${f.dailyIngDrops.toFixed(1)} ${tr('dex.ui_unit_drops')}</strong></span>
          </div>
          <div class="pokedex-yield-items-grid">
            ${f.summaryYieldList.map(item => `
              <div class="pokedex-yield-pill">
                ${item.icon ? `<img src="${item.icon}" class="yield-pill-img" width="17" height="17" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async">` : ''}
                <span class="yield-pill-name">${escapeHtml(item.name)}</span>
                <span class="yield-pill-count font-bold calc-color-yield">${item.daily.toFixed(1)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 步驟 4：最終技能發動率與單日發動次數 -->
        <div class="unified-calc-row">
          <div class="calc-row-header">
            <span class="calc-row-label font-bold">${tr('dex.ui_step_skill_title')}</span>
            <div class="calc-row-header-values">
              <span class="calc-val-main font-bold calc-color-skill">${f.finalSkillRate.toFixed(2)}%</span>
            </div>
          </div>
          <div class="calc-row-formula">
            <span class="formula-var" title="${tr('dex.ui_base_skill_rate_tip')}">${f.baseSkillRate.toFixed(1)}%</span>
            <span class="formula-op">×</span>
            <span class="formula-var" title="${tr('dex.ui_subskill_mult_tip')}">${subskillSkillMultStr}</span>
            <span class="formula-op">×</span>
            <span class="formula-var" title="${f.cleanseMint ? tr('dex.ui_nature_mint_tip') : tr('dex.ui_nature_tip')}">${natureSkillMultStr}</span>
            <span class="formula-op">=</span>
            <span class="formula-res font-bold calc-color-skill">${f.finalSkillRate.toFixed(2)}%</span>
            <span class="formula-op">-&gt;</span>
            <span class="formula-derive font-mono"><span class="calc-color-helps font-bold">${f.dailyHelps.toFixed(1)}${tr('dex.ui_unit_helps_compact')}</span> × <span class="calc-color-skill font-bold">${f.finalSkillRate.toFixed(2)}%</span> = <strong class="calc-color-triggers">${f.dailyTriggers.toFixed(2)} ${tr('dex.ui_unit_triggers')}</strong></span>
          </div>
          ${f.mainSkillLabel ? `
            <div class="calc-row-subskill-extra">
              <span class="badge-skill-extra">${escapeHtml(f.mainSkillLabel)}</span>
              <span class="text-skill-extra font-bold text-success">${escapeHtml(f.mainSkillValueText || `+${f.mainSkillExtraDaily.toFixed(1)}`)}</span>
              ${f.mainSkillSingleText ? `<span class="text-skill-single font-mono text-muted">(${escapeHtml(f.mainSkillSingleText)})</span>` : ''}
            </div>
            ${f.mainSkillDesc ? `
              <div class="calc-row-skill-desc text-muted" style="margin-top: 4px; font-size: 11.5px; line-height: 1.4;">${escapeHtml(f.mainSkillDesc)}</div>
            ` : ''}
          ` : ''}
        </div>

        <!-- 桌面端專屬：最佳配置指南 (收納於同一個外框內，增加到下一行) -->
        <div class="pokedex-strategy-desktop-wrap" id="pokedex-strategy-desktop-container">
          ${renderPokedexStrategyCardHTML(pkm)}
        </div>
      </div>
    </div>
  `;
}

function togglePokedexEnergyHelp(event) {
  if (event) {
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
    if (typeof event.preventDefault === 'function') event.preventDefault();
  }
  const popover = document.getElementById('pokedex-energy-help-popover');
  if (popover) popover.style.display = 'none';
  const modalEl = document.getElementById('pokedex-detail-modal');
  const btn = (event && (event.currentTarget || event.target)) || (modalEl ? modalEl.querySelector('.pokedex-formula-help-btn') : (typeof document.querySelector === 'function' ? document.querySelector('.pokedex-formula-help-btn') : null));
  const title = window.I18N?.t?.('dex.ui_energy_help_title') ?? 'dex.ui_energy_help_title';
  const body = window.I18N?.t?.('dex.ui_energy_help_body') ?? 'dex.ui_energy_help_body';

  if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
  if (PokemonApp && typeof PokemonApp.toggleGlobalTooltip === 'function') {
    PokemonApp.toggleGlobalTooltip(btn, title, body);
  }
}

function closePokedexEnergyHelp(event) {
  if (event && typeof event.stopPropagation === 'function') {
    event.stopPropagation();
  }
  if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
  const popover = document.getElementById('pokedex-energy-help-popover');
  if (popover) popover.style.display = 'none';
  if (PokemonApp && typeof PokemonApp.hideGlobalTooltip === 'function') {
    PokemonApp.hideGlobalTooltip();
  }
}

function updatePokedexModalAppraisalLive() {
  const pkm = pokedexModalState.pkm;
  if (!pkm) return;

  const tr = (k, params) => (window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t(k, params) : k;

  // 1. 重新計算評估
  const chosenIngs = (pkm.ingredients || []).map((ing, i) => {
    const selIdx = pokedexModalState.ingSlots[i] || 0;
    return (pkm.ingredients && pkm.ingredients[selIdx]) ? pkm.ingredients[selIdx].name : (ing.name || '');
  });

  let evaluation = null;
  if (window.AppraisalLab && typeof window.AppraisalLab.evaluatePokemon === 'function') {
    evaluation = window.AppraisalLab.evaluatePokemon(pkm, pokedexModalState.level, pokedexModalState.nature, pokedexModalState.subskills, chosenIngs, pokedexModalState.ribbon, pokedexModalState.skillLevel);
  }
  if (!evaluation) {
    const loadingAppraisal = (typeof _ensurePokedexAppraisalEngineLoaded === 'function') && _ensurePokedexAppraisalEngineLoaded();
    evaluation = loadingAppraisal
      ? {
          compositeScore: '--',
          grade: '...',
          gradeTitle: '',
          gradeColor: '#94a3b8',
          scores: { berry: 0, ingredient: 0, skill: 0, speed: 0, growth: 0, roi: 0 }
        }
      : {
          compositeScore: 75,
          grade: 'A',
          gradeTitle: tr('dex.ui_solid_pick'),
          gradeColor: '#10b981',
          scores: { berry: 60, ingredient: 70, skill: 65, speed: 65, growth: 60, roi: 65 }
        };
  }

  // 2. 更新評估 UI (頂部右側雙軌徽章)
  const curBadge = document.getElementById('pokedex-header-verdict-badge');
  const potBadge = document.getElementById('pokedex-header-potential-badge');
  const curGradeEl = document.getElementById('pokedex-header-verdict-grade') || (curBadge && curBadge.querySelector('.verdict-grade'));
  const curNumEl = document.getElementById('pokedex-header-verdict-num') || (curBadge && curBadge.querySelector('.verdict-num'));
  const potGradeEl = document.getElementById('pokedex-header-potential-grade') || (potBadge && potBadge.querySelector('.verdict-potential-grade'));
  const potNumEl = document.getElementById('pokedex-header-potential-num') || (potBadge && potBadge.querySelector('.verdict-potential-num'));

  const curEval = evaluation.current || evaluation;
  const potEval = evaluation.potential || evaluation;

  if (curGradeEl) {
    curGradeEl.textContent = curEval.grade;
    curGradeEl.style.color = curEval.gradeColor;
  }
  if (curNumEl) curNumEl.textContent = curEval.compositeScore;
  if (curBadge) {
    curBadge.style.borderColor = curEval.gradeColor;
    curBadge.setAttribute('title', tr('dex.ui_cur_rating_tip', { level: pokedexModalState.level }));
    if (typeof curBadge.querySelector === 'function') {
      const curLvLabel = curBadge.querySelector('.pokedex-verdict-track-lbl') || curBadge.querySelector('span:first-child');
      if (curLvLabel) curLvLabel.textContent = tr('dex.ui_cur_lv_badge', { level: pokedexModalState.level });
    }
  }

  if (potGradeEl) {
    potGradeEl.textContent = potEval.grade;
    potGradeEl.style.color = '#94a3b8';
  }
  if (potNumEl) potNumEl.textContent = potEval.compositeScore;
  if (potBadge) {
    potBadge.style.borderColor = 'rgba(148, 163, 184, 0.25)';
    potBadge.setAttribute('title', tr('dex.ui_pot_rating_tip'));
  }

  // 3. 更新食材產能算法拆解卡片與動態數值 (幫忙間隔、持有、食材率、技能率)
  const formulaData = calculatePokedexIngredientFormulas();
  const formulaContainer = document.getElementById('pokedex-calc-formula-container');
  if (formulaContainer && formulaData) {
    formulaContainer.innerHTML = renderPokedexFormulaBreakdownHTML(formulaData, pkm);
  }

  // 更新最佳配置指南卡片 (同時支援桌面端與移動端容器)
  const deskStrategyContainer = document.getElementById('pokedex-strategy-desktop-container');
  if (deskStrategyContainer) {
    deskStrategyContainer.innerHTML = renderPokedexStrategyCardHTML(pkm);
  }
  const mobStrategyContainer = document.getElementById('pokedex-strategy-mobile-container');
  if (mobStrategyContainer) {
    mobStrategyContainer.innerHTML = renderPokedexStrategyCardHTML(pkm);
  }

  const intervalEl = document.getElementById('pokedex-stat-interval');
  if (intervalEl && formulaData) {
    intervalEl.innerHTML = renderPokedexIntervalValue(formulaData, pkm);
  }

  const carryEl = document.getElementById('pokedex-stat-carry');
  if (carryEl && formulaData) {
    carryEl.innerHTML = renderPokedexCarryValue(formulaData, pkm);
  }

  const ingRateEl = document.getElementById('pokedex-stat-ingredient-rate');
  if (ingRateEl && formulaData && typeof formulaData.finalIngRate === 'number') {
    ingRateEl.innerHTML = renderPokedexIngRateValue(formulaData, pkm);
  }

  const skillRateEl = document.getElementById('pokedex-stat-skill-rate');
  if (skillRateEl && formulaData && typeof formulaData.finalSkillRate === 'number') {
    skillRateEl.innerHTML = renderPokedexSkillRateValue(formulaData, pkm);
  }

  // 5. 更新等級數值標籤與重點圖釘狀態
  const pokedexModalEl = document.getElementById('pokedex-detail-modal');
  const valText = document.getElementById('pokedex-level-val-text');
  if (valText) {
    valText.textContent = pokedexModalState.level;
  } else {
    const levelBadge = (pokedexModalEl && typeof pokedexModalEl.querySelector === 'function')
      ? pokedexModalEl.querySelector('.pokedex-val-badge')
      : (typeof document.querySelector === 'function' ? document.querySelector('.pokedex-val-badge') : null);
    if (levelBadge) levelBadge.textContent = `Lv. ${pokedexModalState.level}`;
  }
  const unreleasedTag = document.getElementById('pokedex-level-unreleased-tag');
  if (unreleasedTag) {
    const caps = _getPokedexModalCaps();
    const capLv = caps.POKEMON_LEVEL_CAP || 70;
    if (pokedexModalState.level > capLv) { // default: pokedexModalState.level > 70
      unreleasedTag.classList.remove('hidden');
    } else {
      unreleasedTag.classList.add('hidden');
    }
  }

  const evoGuardContainer = document.getElementById('pokedex-evo-guard-container');
  if (evoGuardContainer) {
    evoGuardContainer.innerHTML = '';
  }

  const levelCtrlGroup = (pokedexModalEl && typeof pokedexModalEl.querySelector === 'function')
    ? pokedexModalEl.querySelector('.pokedex-level-ctrl-group')
    : (typeof document.querySelector === 'function' ? document.querySelector('.pokedex-level-ctrl-group') : null);
  if (levelCtrlGroup) {
    levelCtrlGroup.classList.remove('has-evo-warning');
  }

  const trackPinBtns = (pokedexModalEl && typeof pokedexModalEl.querySelectorAll === 'function')
    ? pokedexModalEl.querySelectorAll('.pokedex-track-pin-btn')
    : (typeof document.querySelectorAll === 'function' ? document.querySelectorAll('.pokedex-track-pin-btn') : []);
  trackPinBtns.forEach(btn => {
    const titleVal = btn.getAttribute('title') || '';
    const pinLv = parseInt(btn.getAttribute('data-pin-lv') || titleVal.replace(/[^0-9]/g, ''), 10);
    btn.classList.toggle('active', pinLv === pokedexModalState.level);
  });
  const levelPinBtns = (pokedexModalEl && typeof pokedexModalEl.querySelectorAll === 'function')
    ? pokedexModalEl.querySelectorAll('.pokedex-level-pin-btn')
    : (typeof document.querySelectorAll === 'function' ? document.querySelectorAll('.pokedex-level-pin-btn') : []);
  levelPinBtns.forEach(btn => {
    const pinLv = parseInt(btn.textContent, 10);
    btn.classList.toggle('active', pinLv === pokedexModalState.level);
  });

  // 動態同步更新副技能狀態標籤與未生效標記
  updatePokedexSubskillUI();

  // 更新食材插槽解鎖標籤
  const ingSlotBoxes = (pokedexModalEl && typeof pokedexModalEl.querySelectorAll === 'function')
    ? pokedexModalEl.querySelectorAll('.pokedex-ing-slot-box')
    : (typeof document.querySelectorAll === 'function' ? document.querySelectorAll('.pokedex-ing-slot-box') : []);
  ingSlotBoxes.forEach((boxEl, sIdx) => {
    const reqLv = sIdx === 0 ? 1 : (sIdx === 1 ? 30 : 60);
    const isUnlocked = pokedexModalState.level >= reqLv;
    boxEl.classList.toggle('slot-active', isUnlocked);
    boxEl.classList.toggle('slot-locked', !isUnlocked);
  });
}

const _FALLBACK_POKEDEX_MODAL_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

function _getPokedexModalCaps() {
  const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
             (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_POKEDEX_MODAL_CAPS;
}

let _pokedexAppraisalLoadPromise = null;

function _ensurePokedexAppraisalEngineLoaded() {
  if (typeof window === 'undefined') return false;
  if (window.AppraisalLab && typeof window.AppraisalLab.evaluatePokemon === 'function') return false;
  if (typeof window.ensureTabModules !== 'function') return false;
  if (!_pokedexAppraisalLoadPromise) {
    _pokedexAppraisalLoadPromise = Promise.resolve()
      .then(() => window.ensureTabModules('box'))
      .then(() => {
        _pokedexAppraisalLoadPromise = null;
        if (typeof window !== 'undefined' && window.AppraisalLab && typeof window.AppraisalLab.evaluatePokemon === 'function') {
          const modalEl = typeof document !== 'undefined' ? document.getElementById('pokedex-detail-modal') : null;
          if (modalEl && modalEl.style.display !== 'none' && typeof pokedexModalState !== 'undefined' && pokedexModalState.pkm && typeof updatePokedexModalAppraisalLive === 'function') {
            updatePokedexModalAppraisalLive();
          }
        }
      })
      .catch(() => {
        _pokedexAppraisalLoadPromise = null;
      });
  }
  return true;
}

function renderPokedexDetailModalContent() {
  const modalEl = document.getElementById('pokedex-detail-modal');
  if (!modalEl) return;
  const pkm = pokedexModalState.pkm;
  if (!pkm) return;

  const modalCaps = _getPokedexModalCaps();
  const capLv = modalCaps.POKEMON_LEVEL_CAP || 70;
  const maxLv = modalCaps.THEORETICAL_MAX_LEVEL || 100;

  const t = (k, def) => window.I18N ? window.I18N.t(k, def) : def;
  const tr = (k, params) => (window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t(k, params) : k;

  const pkmName = window.I18N?.getPokemonName?.(pkm) ?? (pkm.name_cn || pkm.name_en || '');
  const specName = window.I18N ? window.I18N.getSpecialtyName(pkm.specialty) : pkm.specialty;
  const berry = (typeof getPokemonBerry === 'function') ? getPokemonBerry(pkm) : { name: '', icon: '' };
  const berryName = window.I18N ? window.I18N.getBerryName(berry.name) : berry.name;
  const rawIconUrl = (typeof getIconUrl === 'function') ? getIconUrl(pkm) : (pkm.icon_url || '');
  const _resolveModalAsset = (u) => (u && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(u) : (u || '');
  const iconUrl = _resolveModalAsset(rawIconUrl);
  const resolvedBerryIcon = _resolveModalAsset(berry.icon);

  let specClass = 'spec-ingredient';
  if (pkm.specialty && (pkm.specialty.includes('樹果') || pkm.specialty === 'Berries')) {
    specClass = 'spec-berry';
  } else if (pkm.specialty && (pkm.specialty.includes('技能') || pkm.specialty === 'Skills')) {
    specClass = 'spec-skill';
  } else if (pkm.specialty && (pkm.specialty.includes('全能') || pkm.specialty.includes('全部') || pkm.specialty === 'All-Rounder' || pkm.specialty.toLowerCase() === 'all')) {
    specClass = 'spec-all';
  }

  // 6D 評估計算
  const chosenIngs = (pkm.ingredients || []).map((ing, i) => {
    const selIdx = pokedexModalState.ingSlots[i] || 0;
    return (pkm.ingredients && pkm.ingredients[selIdx]) ? pkm.ingredients[selIdx].name : (ing.name || '');
  });

  let evaluation = null;
  if (window.AppraisalLab && typeof window.AppraisalLab.evaluatePokemon === 'function') {
    evaluation = window.AppraisalLab.evaluatePokemon(pkm, pokedexModalState.level, pokedexModalState.nature, pokedexModalState.subskills, chosenIngs, pokedexModalState.ribbon, pokedexModalState.skillLevel);
  }

  if (!evaluation) {
    const loadingAppraisal = _ensurePokedexAppraisalEngineLoaded();
    evaluation = loadingAppraisal
      ? {
          compositeScore: '--',
          grade: '...',
          gradeTitle: '',
          gradeColor: '#94a3b8',
          scores: { berry: 0, ingredient: 0, skill: 0, speed: 0, growth: 0, roi: 0 }
        }
      : {
          compositeScore: 75,
          grade: 'A',
          gradeTitle: tr('dex.ui_solid_pick'),
          gradeColor: '#10b981',
          scores: { berry: 60, ingredient: 70, skill: 65, speed: 65, growth: 60, roi: 65 }
        };
  }

  const formulaData = calculatePokedexIngredientFormulas();
  const maxSkillLvl = getPokedexMainSkillMaxLvl(pkm.main_skill);
  const minEvoLvl = getPokedexMinEvolutionLevel(pkm);
  const modalSkillDesc = typeof getSkillDescription === 'function' ? getSkillDescription(pkm.main_skill) : '';

  modalEl.innerHTML = `
    <div class="pokedex-modal-backdrop-dismiss" onclick="window.PokemonApp.closePokemonDetailModal()"></div>
    <div class="box-modal-dialog pokedex-modal-dialog bottom-sheet mobile-modal-sheet" role="dialog" aria-modal="true">
      <!-- 頂部標題列 (編號與進化石/樹果/專長並列於首行、名稱獨佔次行防重疊、單行水平基礎數值) -->
      <div class="box-modal-header pokedex-modal-header">
        <div class="pokedex-modal-header-main">
          <div class="box-modal-title pokedex-modal-title">
            ${iconUrl ? `<img src="${iconUrl}" class="pokedex-header-avatar" width="64" height="64" alt="${escapeHtml(pkmName)}" loading="lazy" decoding="async" onerror="handlePokemonIconError(this)">` : ''}
            <div class="pokedex-header-info">
              <div class="pokedex-header-top-row">
                <span class="pokedex-header-no">No.${pkm.formatted_no || ''}</span>
                <div class="pokedex-header-tags pokedex-header-berry-spec-group">
                  ${renderPokedexEvoItemChipsHTML(pkm)}
                  <span class="pokedex-tag pokedex-tag-berry" title="${escapeHtml(berryName)}">
                    ${resolvedBerryIcon ? `<img src="${resolvedBerryIcon}" class="pokedex-berry-icon-img" width="22" height="22" alt="${escapeHtml(berryName)}" title="${escapeHtml(berryName)}" loading="lazy" decoding="async" data-orig="${escapeHtml(berry.icon)}">` : ''}
                  </span>
                  ${(window.I18N && window.I18N.getSpecialtyIconHtml) ? window.I18N.getSpecialtyIconHtml(pkm.specialty, 20, 'pokedex-tag pokedex-tag-spec') : `<span class="pokedex-tag pokedex-tag-spec ${specClass}">${escapeHtml(specName)}</span>`}
                </div>
              </div>
              <div class="pokedex-header-name-row">
                <span class="pokedex-header-pkm-name font-bold">${escapeHtml(pkmName)}</span>
              </div>
            </div>
          </div>

          <!-- 基礎數值雙欄縱向列 (左欄：幫忙間隔 & 持有；右欄：食材率 & 技能率，附帶括號基準差值) -->
          <div class="pokedex-header-stats-row pokedex-header-stats-dual">
            <div class="pokedex-header-stat-col">
              <div class="pokedex-header-stat-item">
                <span class="header-stat-k">${t('th.interval', '幫忙間隔')}</span>
                <span class="header-stat-v font-bold" id="pokedex-stat-interval">${renderPokedexIntervalValue(formulaData, pkm)}</span>
              </div>
              <div class="pokedex-header-stat-item">
                <span class="header-stat-k">${t('th.carry', '持有')}</span>
                <span class="header-stat-v font-bold" id="pokedex-stat-carry">${renderPokedexCarryValue(formulaData, pkm)}</span>
              </div>
            </div>
            <div class="pokedex-header-stat-col">
              <div class="pokedex-header-stat-item">
                <span class="header-stat-k">${t('th.ingredient_rate', '食材率')}</span>
                <span class="header-stat-v font-bold" id="pokedex-stat-ingredient-rate">${renderPokedexIngRateValue(formulaData, pkm)}</span>
              </div>
              <div class="pokedex-header-stat-item">
                <span class="header-stat-k">${t('th.skill_rate', '技能率')}</span>
                <span class="header-stat-v font-bold" id="pokedex-stat-skill-rate">${renderPokedexSkillRateValue(formulaData, pkm)}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pokedex-header-actions">
          <div class="pokedex-dual-verdict-column">
            <!-- 當前實力 (主要，清晰亮眼) -->
            <div class="pokedex-header-verdict-badge current-track" id="pokedex-header-verdict-badge" style="border-color: ${(evaluation.current || evaluation).gradeColor};" title="${tr('dex.ui_cur_rating_tip', { level: pokedexModalState.level })}">
              <span class="pokedex-verdict-track-lbl pokedex-verdict-lbl-cur">${tr('dex.ui_cur_lv_badge', { level: pokedexModalState.level })}</span>
              <span class="verdict-grade pokedex-header-grade-text pokedex-verdict-grade-cur" id="pokedex-header-verdict-grade" style="color: ${(evaluation.current || evaluation).gradeColor};">${(evaluation.current || evaluation).grade}</span>
              <span class="pokedex-header-score-text pokedex-verdict-score-cur"><span class="verdict-num font-bold" id="pokedex-header-verdict-num">${(evaluation.current || evaluation).compositeScore}</span>/100</span>
            </div>
            <!-- 滿級潛力 (次要，小一點，上下並行在下方，一般較不明顯的顏色，不要高亮) -->
            <div class="pokedex-header-verdict-badge potential-track" id="pokedex-header-potential-badge" title="${tr('dex.ui_pot_rating_tip')}">
              <span class="pokedex-verdict-track-lbl pokedex-verdict-lbl-pot">${tr('dex.ui_pot_badge')}</span>
              <span class="verdict-potential-grade pokedex-header-grade-text pokedex-verdict-grade-pot" id="pokedex-header-potential-grade">${(evaluation.potential || evaluation).grade}</span>
              <span class="pokedex-header-score-text pokedex-verdict-score-pot"><span class="verdict-potential-num pokedex-verdict-num-pot" id="pokedex-header-potential-num">${(evaluation.potential || evaluation).compositeScore}</span>/100</span>
            </div>
          </div>
          <button type="button" class="box-modal-close pokedex-modal-close-btn" onclick="window.PokemonApp.closePokemonDetailModal()" aria-label="${tr('dex.ui_close')}"><svg class="pokedex-close-x-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg></button>
        </div>
      </div>

      <!-- 彈窗內容主體 (雙欄/響應式) -->
      <div class="box-modal-body pokedex-modal-body">
        <!-- 左欄：食材產能算法拆解與最佳配置指南 (空間最大化，單一整合外框) -->
        <div class="pokedex-modal-col pokedex-left-col">
          <!-- 食材產能算法拆解與最佳配置 (單一整合卡片) -->
          <div class="pokedex-calc-formula-card" id="pokedex-calc-formula-container">
            ${renderPokedexFormulaBreakdownHTML(formulaData, pkm)}
          </div>
        </div>

        <!-- 右欄：表單控制項 (進化家族樹、等級軌道圖釘、食材平鋪、主技能一行展示、性格、睡飽飽獎章、副技能) -->
        <div class="pokedex-modal-col pokedex-right-col box-modal-form">
          <div class="box-form-grid pokedex-controls-container">
            <!-- 0. 互動式進化家族樹與條件跳轉 -->
            <div class="box-form-group box-full-width pokedex-evo-tree-group">
              ${typeof renderPokedexEvolutionTreeHTML === 'function' ? renderPokedexEvolutionTreeHTML(pkm) : ''}
            </div>

            <!-- 1. 等級軌道錨定滑桿 + 畢業神配置與重置預設快捷按鈕 -->
            <div class="box-form-group box-full-width pokedex-level-ctrl-group">
              <div class="pokedex-level-header-row">
                <div class="pokedex-level-header-left">
                  <label class="box-form-label pokedex-level-label" for="pokedex-level-slider">${t('pokedex.level_slider', '等級設定')} (<span class="pokedex-val-badge font-bold" id="pokedex-level-val-badge">Lv. <span id="pokedex-level-val-text">${pokedexModalState.level}</span><span id="pokedex-level-unreleased-tag" class="pokedex-unreleased-pill ${pokedexModalState.level > capLv ? '' : 'hidden'}">${t('pokedex.unreleased', '尚未開放')}</span></span>)</label>
                  <button type="button" class="pokedex-btn-preset preset-god" onclick="window.PokemonApp.applyPokedexGodPreset()" title="${t('pokedex.preset_god', '畢業神配置')}">${t('pokedex.preset_god', '畢業神配置')}</button>
                </div>
                <div class="pokedex-level-header-right">
                  <button type="button" class="pokedex-header-reset-btn pokedex-btn-preset preset-reset" onclick="window.PokemonApp.applyPokedexResetPreset()" title="${t('pokedex.preset_reset', '重置預設')}">[↺] ${t('pokedex.preset_reset', '重置預設')}</button>
                </div>
              </div>
              <div class="pokedex-anchored-slider-wrap">
                <div class="pokedex-slider-track-wrap">
                  <div class="pokedex-slider-track-bar">
                    <div class="pokedex-slider-fill-bar" id="pokedex-slider-fill-bar" style="width: ${((pokedexModalState.level - 1) / (maxLv - 1) * 100).toFixed(2)}%;"></div>
                    ${minEvoLvl > 1 ? `
                      <div class="pokedex-slider-locked-zone" id="pokedex-slider-locked-zone" style="width: ${((minEvoLvl - 1) / (maxLv - 1) * 100).toFixed(2)}%;" title="${tr('dex.ui_locked_evo_tip', { level: minEvoLvl })}">
                        <span class="pokedex-slider-locked-edge"></span>
                      </div>
                    ` : ''}
                  </div>
                  <input type="range" id="pokedex-level-slider" min="1" max="${maxLv}" value="${pokedexModalState.level}" class="pokedex-slider ${minEvoLvl > 1 ? 'has-locked-zone' : ''}" oninput="window.PokemonApp.setPokedexModalLevel(this.value)">
                </div>
                <div class="pokedex-track-pins-bar" id="pokedex-track-pins-bar">
                  ${(() => {
                    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) || (typeof window !== 'undefined' && window.GAME_CONFIG);
                    const allMilestones = (gc && typeof gc.getAllPokedexPinMilestones === 'function')
                      ? gc.getAllPokedexPinMilestones()
                      : Array.from(new Set([10, 25, 30, 50, 60, ...(modalCaps.SUBSKILL_UNLOCK_LEVELS || [10, 25, 50, 70, 80]), capLv, maxLv])).sort((a, b) => a - b);
                    // 紅色不可滑動區間（低於最低進化等級）不展示快捷等級圖釘，亦不額外插入重疊門檻圖釘
                    const pins = allMilestones.filter(lv => lv >= minEvoLvl);
                    const unlockNotes = {
                      10: tr('dex.ui_pin_sub1'),
                      25: tr('dex.ui_pin_sub2'),
                      30: tr('dex.ui_pin_ing2'),
                      50: tr('dex.ui_pin_sub3'),
                      60: tr('dex.ui_pin_ing3'),
                      80: tr('dex.ui_pin_sub4'),
                      [maxLv]: tr('dex.ui_pin_max')
                    };
                    if (capLv !== 60) {
                      unlockNotes[capLv] = tr('dex.ui_pin_cap');
                    } else {
                      unlockNotes[60] = tr('dex.ui_pin_ing3_cap');
                    }
                    return pins.map(lv => {
                      const pct = ((lv - 1) / (maxLv - 1)) * 100;
                      const isUnreleased = lv > capLv;
                      const isCap = lv === capLv;
                      const isActive = pokedexModalState.level === lv;
                      const classes = ['pokedex-track-pin-btn', 'pin-milestone'];
                      if (isActive) classes.push('active');
                      if (isCap) classes.push('pin-cap');
                      if (isUnreleased) classes.push('pin-unreleased');

                      let tooltip = `Lv.${lv}`;
                      if (isCap && capLv !== 60) {
                        tooltip += ` (${tr('dex.ui_pin_cap')})`;
                      } else if (unlockNotes[lv]) {
                        tooltip += ` (${unlockNotes[lv]})`;
                      } else if (isUnreleased) {
                        tooltip = `Lv.${lv} (${tr('dex.ui_pin_unreleased')})`;
                      } else if (isCap) {
                        tooltip = `Lv.${lv} (${tr('dex.ui_pin_cap')})`;
                      }

                      return `
                        <button type="button" class="${classes.join(' ')}" data-pin-lv="${lv}" style="left: ${pct.toFixed(2)}%;" onclick="window.PokemonApp.setPokedexModalLevel(${lv})" title="${tooltip}">
                          <span class="track-pin-tick"></span>
                          <span class="track-pin-label">${lv}</span>
                        </button>
                      `;
                    }).join('');
                  })()}
                </div>
              </div>
            </div>

            <!-- 2. 食材組合平鋪選擇器 -->
            <div class="box-form-group box-full-width box-form-row-inline pokedex-ing-row">
              <label class="box-form-label box-form-inline-label">${t('box.modal_poke_ing', '食材組合')}</label>
              <div class="box-ing-strip" id="pokedex-ing-strip"></div>
            </div>

            <!-- 3. 主技能與睡飽飽獎章並列行 (主技能無外框、選單貼近標題、睡飽飽獎章移至主技能右側) -->
            <div class="box-form-group box-full-width box-form-row-inline box-mainskill-row pokedex-mainskill-ribbon-row">
              <div class="pokedex-inline-unit pokedex-mainskill-unit">
                <label class="box-form-label box-form-inline-label" for="pokedex-poke-skill-level">${t('box.modal_main_skill_short', '主技能')}</label>
                <span id="pokedex-poke-main-skill-name" class="box-mainskill-name-badge" title="${escapeHtml(modalSkillDesc)}">${escapeHtml((typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function') ? window.I18N.getMainSkillName(pkm.main_skill || '--') : (typeof stripSpecialSkillParens === 'function' ? stripSpecialSkillParens(pkm.main_skill || '--') : (pkm.main_skill || '--')))}</span>
                <div class="box-mainskill-select-wrap">
                  <select id="pokedex-poke-skill-level" class="box-form-select box-mainskill-select pokedex-custom-select" onchange="window.PokemonApp.setPokedexModalSkillLevel(this.value)">
                    ${Array.from({ length: maxSkillLvl }, (_, i) => i + 1).map(lvl => `
                      <option value="${lvl}" ${pokedexModalState.skillLevel === lvl ? 'selected' : ''}>Lv. ${lvl}</option>
                    `).join('')}
                  </select>
                </div>
              </div>

              <div class="pokedex-inline-unit pokedex-ribbon-unit">
                <label class="box-form-label box-form-inline-label" for="pokedex-poke-ribbon">${t('box.modal_poke_ribbon', '睡飽飽獎章')}</label>
                <div class="box-form-inline-control">
                  <select id="pokedex-poke-ribbon" class="box-form-select pokedex-custom-select" onchange="window.PokemonApp.setPokedexModalRibbon(this.value)">
                    ${renderPokedexRibbonOptionsHTML(pkm, pokedexModalState.ribbon)}
                  </select>
                </div>
              </div>
            </div>

            <!-- 4. 性格選單 -->
            <div class="box-form-group box-full-width box-form-row-inline pokedex-nature-row">
              <label class="box-form-label box-form-inline-label" for="pokedex-poke-nature">${t('box.modal_poke_nature', '性格')}</label>
              <div class="box-form-inline-control">
                <select id="pokedex-poke-nature" class="box-form-select pokedex-custom-select" onchange="window.PokemonApp.setPokedexModalNature(this.value)">
                  ${POKEDEX_MODAL_NATURES.map(n => {
                    const natDisplayName = (window.I18N && typeof window.I18N.getNatureName === 'function') ? window.I18N.getNatureName(n.name) : n.name;
                    const buffLabel = window.I18N?.pick?.({ 'zh-TW': n.buff, 'en-US': n.buff_en || n.buff }) ?? n.buff;
                    const debuffLabel = n.debuff ? (window.I18N?.pick?.({ 'zh-TW': n.debuff, 'en-US': n.debuff_en || n.debuff }) ?? n.debuff) : '';
                    return `<option value="${n.name}" ${pokedexModalState.nature === n.name ? 'selected' : ''}>${natDisplayName} (${buffLabel}${debuffLabel ? ' / ' + debuffLabel : ''})</option>`;
                  }).join('')}
                </select>
              </div>
            </div>

            <!-- 6. 副技能配置：單行 5 階插槽 + 平鋪副技能選擇盤 (清空全部按鈕) -->
            <div class="box-form-group box-full-width">
              <div class="pokedex-subskill-header-row">
                <label class="box-form-label">${t('box.modal_poke_subskills', '副技能配置')}</label>
                <button type="button" id="pokedex-subskill-clear-all-btn" class="box-subskill-clear-btn" onclick="window.PokemonApp.clearAllPokedexSubskills()" title="${t('box.modal_clear_all_subskills', '清空全部副技能')}">${t('box.modal_clear_all_subskills', '清空全部')}</button>
              </div>

              <!-- 單行 5 階插槽列 -->
              <div class="box-subskill-slots-row" id="pokedex-subskill-slots-row"></div>

              <!-- H5 App 專用展開/隱藏切換按鈕 (佔滿版寬，網頁版維持默認顯示且不展示按鈕) -->
              <button type="button" id="pokedex-subskill-toggle-btn" class="pokedex-subskill-toggle-btn ${pokedexSubskillPaletteExpanded ? 'is-expanded' : ''}" onclick="window.PokemonApp.togglePokedexSubskillPalette()">
                <span class="pokedex-subskill-toggle-text">${pokedexSubskillPaletteExpanded ? tr('dex.ui_collapse_subskills') : tr('dex.ui_expand_subskills')}</span>
              </button>

              <!-- 平鋪副技能選擇盤 -->
              <div class="box-subskill-palette ${pokedexSubskillPaletteExpanded ? 'palette-expanded' : ''}" id="pokedex-subskill-palette">
                <div class="subskill-tier-section">
                  <div class="subskill-tier-label gold-label">${t('box.modal_gold_skills', '金色頂級技能')}</div>
                  <div class="subskill-chips-row" id="pokedex-subskill-chips-gold"></div>
                </div>
                <div class="subskill-tier-section">
                  <div class="subskill-tier-label blue-label">${t('box.modal_blue_skills', '藍色高階技能')}</div>
                  <div class="subskill-chips-row" id="pokedex-subskill-chips-blue"></div>
                </div>
                <div class="subskill-tier-section">
                  <div class="subskill-tier-label white-label">${t('box.modal_white_skills', '白色基礎技能')}</div>
                  <div class="subskill-chips-row" id="pokedex-subskill-chips-white"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 移動端/H5 App專用：策略指南 (全寬置底，僅在移動端/H5 App展示) -->
        <div class="pokedex-strategy-mobile-wrap box-full-width" id="pokedex-strategy-mobile-container">
          ${renderPokedexStrategyCardHTML(pkm)}
        </div>
      </div>
    </div>
  `;

  // 初始化食材平鋪選擇器與副技能插槽選擇盤
  renderPokedexIngredientStrip();
  updatePokedexSubskillUI();

  // 初始化自訂下拉選單 (主技能等級、性格、睡飽飽獎章)
  ['pokedex-poke-skill-level', 'pokedex-poke-nature', 'pokedex-poke-ribbon'].forEach(id => {
    const el = document.getElementById(id);
    if (el && typeof window.setupCustomSelect === 'function' && !el._customized) {
      window.setupCustomSelect(el);
    }
  });
}

// 導出至 PokemonApp 與 全域 window
PokemonApp.openPokemonDetailModal = openPokemonDetailModal;
PokemonApp.closePokemonDetailModal = closePokemonDetailModal;
PokemonApp.applyPokedexGodPreset = applyPokedexGodPreset;
PokemonApp.applyPokedexResetPreset = applyPokedexResetPreset;
PokemonApp.setPokedexModalLevel = setPokedexModalLevel;
PokemonApp.setPokedexModalNature = setPokedexModalNature;
PokemonApp.setPokedexModalSubskill = setPokedexModalSubskill;
PokemonApp.setPokedexModalSkillLevel = setPokedexModalSkillLevel;
PokemonApp.setPokedexModalRibbon = setPokedexModalRibbon;
PokemonApp.setPokedexModalIng = setPokedexModalIng;
PokemonApp.selectPokedexSubskillSlot = selectPokedexSubskillSlot;
PokemonApp.choosePokedexSubskill = choosePokedexSubskill;
PokemonApp.clearAllPokedexSubskills = clearAllPokedexSubskills;
PokemonApp.renderPokedexIngredientStrip = renderPokedexIngredientStrip;
PokemonApp.updatePokedexSubskillUI = updatePokedexSubskillUI;
PokemonApp.calculatePokedexIngredientFormulas = calculatePokedexIngredientFormulas;
PokemonApp.getIngCountFromBase = getIngCountFromBase;
PokemonApp.getBerryBaseEnergy = getBerryBaseEnergy;
PokemonApp.calculateSingleBerryEnergy = calculateSingleBerryEnergy;
PokemonApp.BERRY_BASE_ENERGY_MAP = BERRY_BASE_ENERGY_MAP;
PokemonApp.getPokedexMinEvolutionLevel = getPokedexMinEvolutionLevel;
PokemonApp.renderPokedexEvoGuardBadgeHTML = renderPokedexEvoGuardBadgeHTML;
PokemonApp.renderPokedexRibbonOptionsHTML = renderPokedexRibbonOptionsHTML;
PokemonApp.isBfsSkillSpecialist = isBfsSkillSpecialist;
PokemonApp.isHealerSkillSpecialist = isHealerSkillSpecialist;
PokemonApp.isHelperBoostSkillSpecialist = isHelperBoostSkillSpecialist;
PokemonApp.isBerryBurstSkillSpecialist = isBerryBurstSkillSpecialist;
PokemonApp.isHealerSkillSpecialist = isHealerSkillSpecialist;
PokemonApp.isHelperBoostSkillSpecialist = isHelperBoostSkillSpecialist;
PokemonApp.isChargeStrengthSkillSpecialist = isChargeStrengthSkillSpecialist;
PokemonApp.isPotExpanderSkillSpecialist = isPotExpanderSkillSpecialist;
PokemonApp.isExtraTastySkillSpecialist = isExtraTastySkillSpecialist;
PokemonApp.isDreamShardSkillSpecialist = isDreamShardSkillSpecialist;
PokemonApp.isIngredientSkillSpecialist = isIngredientSkillSpecialist;
PokemonApp.isMetronomeSkillSpecialist = isMetronomeSkillSpecialist;
PokemonApp.isLegendaryPokemon = isLegendaryPokemon;
PokemonApp.isSlowpokeFamily = isSlowpokeFamily;
PokemonApp.isSlakingFamily = isSlakingFamily;
PokemonApp.renderPokedexStrategyCardHTML = renderPokedexStrategyCardHTML;
PokemonApp.flashSliderLockedWall = flashSliderLockedWall;
PokemonApp.togglePokedexSubskillPalette = togglePokedexSubskillPalette;
PokemonApp.togglePokedexEnergyHelp = togglePokedexEnergyHelp;
PokemonApp.closePokedexEnergyHelp = closePokedexEnergyHelp;
PokemonApp.renderPokedexFormulaBreakdownHTML = renderPokedexFormulaBreakdownHTML;
PokemonApp.showGlobalTooltip = showGlobalTooltip;
PokemonApp.hideGlobalTooltip = hideGlobalTooltip;
PokemonApp.toggleGlobalTooltip = toggleGlobalTooltip;
PokemonApp.isAnyFloatingTooltipVisible = isAnyFloatingTooltipVisible;
PokemonApp.dismissAllFloatingTooltips = dismissAllFloatingTooltips;
PokemonApp.renderPokedexIntervalValue = renderPokedexIntervalValue;
PokemonApp.renderPokedexCarryValue = renderPokedexCarryValue;
PokemonApp.renderPokedexIngRateValue = renderPokedexIngRateValue;
PokemonApp.renderPokedexSkillRateValue = renderPokedexSkillRateValue;
PokemonApp.getPokedexModalState = () => pokedexModalState;
PokemonApp.setPokedexModalState = (newState) => { pokedexModalState = Object.assign(pokedexModalState, newState); return pokedexModalState; };
Object.defineProperty(PokemonApp, 'pokedexModalState', {
  get() { return pokedexModalState; },
  set(val) { pokedexModalState = val; },
  configurable: true,
  enumerable: true
});
PokemonApp.getPokedexMainSkillYield = getPokedexMainSkillYield;
PokemonApp.getSkillDescription = getSkillDescription;
PokemonApp.BASE_SKILL_DETAILS = BASE_SKILL_DETAILS;
PokemonApp.getPokemonEvolutionItems = getPokemonEvolutionItems;
PokemonApp.renderPokedexEvoItemChipsHTML = renderPokedexEvoItemChipsHTML;
PokemonApp.getPokemonEvolutionFamily = getPokemonEvolutionFamily;
PokemonApp.formatPokemonEvoReq = formatPokemonEvoReq;
PokemonApp.renderPokedexEvolutionTreeHTML = renderPokedexEvolutionTreeHTML;

if (typeof window !== 'undefined') {
  window.openPokemonDetailModal = openPokemonDetailModal;
  window.closePokemonDetailModal = closePokemonDetailModal;
  window.getPokedexMinEvolutionLevel = getPokedexMinEvolutionLevel;
  window.renderPokedexEvoGuardBadgeHTML = renderPokedexEvoGuardBadgeHTML;
  window.getPokemonEvolutionItems = getPokemonEvolutionItems;
  window.renderPokedexEvoItemChipsHTML = renderPokedexEvoItemChipsHTML;
  window.getPokemonEvolutionFamily = getPokemonEvolutionFamily;
  window.formatPokemonEvoReq = formatPokemonEvoReq;
  window.renderPokedexEvolutionTreeHTML = renderPokedexEvolutionTreeHTML;
  window.renderPokedexRibbonOptionsHTML = renderPokedexRibbonOptionsHTML;
  window.renderPokedexStrategyCardHTML = renderPokedexStrategyCardHTML;
  window.isBerryBurstSkillSpecialist = isBerryBurstSkillSpecialist;
  window.isBfsSkillSpecialist = isBfsSkillSpecialist;
  window.isHealerSkillSpecialist = isHealerSkillSpecialist;
  window.isHelperBoostSkillSpecialist = isHelperBoostSkillSpecialist;
  window.isChargeStrengthSkillSpecialist = isChargeStrengthSkillSpecialist;
  window.isPotExpanderSkillSpecialist = isPotExpanderSkillSpecialist;
  window.isExtraTastySkillSpecialist = isExtraTastySkillSpecialist;
  window.isDreamShardSkillSpecialist = isDreamShardSkillSpecialist;
  window.isIngredientSkillSpecialist = isIngredientSkillSpecialist;
  window.isMetronomeSkillSpecialist = isMetronomeSkillSpecialist;
  window.isLegendaryPokemon = isLegendaryPokemon;
  window.isSlowpokeFamily = isSlowpokeFamily;
  window.isSlakingFamily = isSlakingFamily;
  window.getPokedexMainSkillYield = getPokedexMainSkillYield;
  window.getIngCountFromBase = getIngCountFromBase;
  window.renderPokedexFormulaBreakdownHTML = renderPokedexFormulaBreakdownHTML;
  window.togglePokedexSubskillPalette = togglePokedexSubskillPalette;
  window.togglePokedexEnergyHelp = togglePokedexEnergyHelp;
  window.closePokedexEnergyHelp = closePokedexEnergyHelp;
  window.showGlobalTooltip = showGlobalTooltip;
  window.hideGlobalTooltip = hideGlobalTooltip;
  window.toggleGlobalTooltip = toggleGlobalTooltip;
  window.dismissAllFloatingTooltips = dismissAllFloatingTooltips;
  window.getSkillDescription = getSkillDescription;
  window.BASE_SKILL_DETAILS = BASE_SKILL_DETAILS;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getItemIcon: (p) => getIconUrl(p),
    getItemId: (p) => String(p.id || p.formatted_no || ''),
    getItemFormattedNo: (p) => p.formatted_no || '',
    getItemNameCN: (p) => (p.name && p.name.cn) || p.name_cn || '',
    getItemNameEN: (p) => (p.name && p.name.en) || p.name_en || '',
    getItemNameJP: (p) => (p.name && p.name.jp) || p.name_jp || '',
    getItemCarry: (p) => getItemCarry(p),
    getItemIngredientRate: (p) => getItemIngredientRate(p),
    getItemSkillRate: (p) => getItemSkillRate(p),
    getItemHelpInterval: (p) => getItemHelpInterval(p),
    DEFAULT_SVG_ICON,
    PokemonApp,
    getPokedexMinEvolutionLevel,
    renderPokedexEvoGuardBadgeHTML,
    getPokemonEvolutionItems,
    renderPokedexEvoItemChipsHTML,
    getPokemonEvolutionFamily,
    formatPokemonEvoReq,
    renderPokedexEvolutionTreeHTML,
    BASE_SKILLS,
    COMPOSITE_SKILL_MAP,
    SPECIAL_SKILL_DETAILS,
    BASE_SKILL_DETAILS,
    getSkillDescription,
    getBerryBaseEnergy,
    calculateSingleBerryEnergy,
    BERRY_BASE_ENERGY_MAP,
    matchesSkill,
    renderSkillWithTooltip,
    initBackToTop: (typeof PokemonApp !== 'undefined' && PokemonApp.initBackToTop) ? PokemonApp.initBackToTop : undefined,
    updateBackToTopVisibility: (typeof PokemonApp !== 'undefined' && PokemonApp.updateBackToTopVisibility) ? PokemonApp.updateBackToTopVisibility : undefined,
    initPullToRefresh: (typeof PokemonApp !== 'undefined' && PokemonApp.initPullToRefresh) ? PokemonApp.initPullToRefresh : undefined,
    bindBackdropDismiss,
    bindSidebarSwipeRightToClose,
    toggleSidebar,
    isAnyFloatingTooltipVisible,
    getHelpButtonData,
    dismissAllFloatingTooltips,
    getItemNo,
    sortPokemonList,
    parseTableSort,
    nextColumnSort,
    SORT_GETTERS,
    SORT_DEFAULT_DIR
  };
}
