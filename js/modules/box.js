/**
 * box.js — 我的寶可夢倉庫與截圖智能辨識系統
 * =========================================================
 * 功能：
 * 1. 個人寶可夢倉庫管理 (LocalStorage CRUD + 匯出/匯入)
 * 2. 截圖影像智能分析與 OCR 辨識 (等級、食材、副技能、性格)
 * 3. 視覺化核對與防呆編輯彈窗
 * 4. 倉庫卡片與表格雙視圖呈現、多維度篩選
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'PKMSLEEP_USER_BOX_V1';

  /* ─── 字典常數定義 ─────────────────────────────────────── */
  const NATURE_DATA = [
    { name: '固執', name_en: 'Adamant', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'speed', debuffType: 'ingredient' },
    { name: '勇敢', name_en: 'Brave', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'speed', debuffType: 'exp' },
    { name: '怕寂寞', name_en: 'Lonely', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'speed', debuffType: 'energy' },
    { name: '頑皮', name_en: 'Naughty', buff: '幫忙速度▲', buff_en: 'Speed ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'speed', debuffType: 'skill' },
    { name: '內斂', name_en: 'Modest', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'ingredient', debuffType: 'speed' },
    { name: '冷靜', name_en: 'Quiet', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'ingredient', debuffType: 'exp' },
    { name: '慢吞吞', name_en: 'Mild', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'ingredient', debuffType: 'energy' },
    { name: '馬虎', name_en: 'Rash', buff: '食材機率▲', buff_en: 'Ingr. ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'ingredient', debuffType: 'skill' },
    { name: '溫和', name_en: 'Calm', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'skill', debuffType: 'speed' },
    { name: '慎重', name_en: 'Careful', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'skill', debuffType: 'ingredient' },
    { name: '自大', name_en: 'Sassy', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'skill', debuffType: 'exp' },
    { name: '溫順', name_en: 'Gentle', buff: '主技能發動機率▲', buff_en: 'Skill ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'skill', debuffType: 'energy' },
    { name: '大膽', name_en: 'Bold', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'energy', debuffType: 'speed' },
    { name: '淘氣', name_en: 'Impish', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'energy', debuffType: 'ingredient' },
    { name: '悠閒', name_en: 'Relaxed', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: 'EXP獲得量▼', debuff_en: 'EXP ▼', buffType: 'energy', debuffType: 'exp' },
    { name: '樂天', name_en: 'Lax', buff: '活力回復量▲', buff_en: 'Energy ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'energy', debuffType: 'skill' },
    { name: '膽小', name_en: 'Timid', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '幫忙速度▼', debuff_en: 'Speed ▼', buffType: 'exp', debuffType: 'speed' },
    { name: '爽朗', name_en: 'Jolly', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '食材機率▼', debuff_en: 'Ingr. ▼', buffType: 'exp', debuffType: 'ingredient' },
    { name: '急躁', name_en: 'Hasty', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '活力回復量▼', debuff_en: 'Energy ▼', buffType: 'exp', debuffType: 'energy' },
    { name: '天真', name_en: 'Naive', buff: 'EXP獲得量▲', buff_en: 'EXP ▲', debuff: '主技能發動機率▼', debuff_en: 'Skill ▼', buffType: 'exp', debuffType: 'skill' },
    { name: '坦率', name_en: 'Hardy', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
    { name: '害羞', name_en: 'Bashful', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
    { name: '認真', name_en: 'Docile', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
    { name: '勤奮', name_en: 'Serious', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' },
    { name: '浮躁', name_en: 'Quirky', buff: '無增減', buff_en: 'Neutral', debuff: '', debuff_en: '', buffType: 'none', debuffType: 'none' }
  ];

  const SUBSKILLS_DATA = [
    // 金色技能 (Tier 1 Gold)
    { name: '樹果數量S', name_en: 'Berry Finding S', tier: 'gold', desc: '幫忙時發現的樹果數量增加1個', desc_en: 'Finds 1 additional berry when helping.' },
    { name: '幫手獎勵', name_en: 'Helping Bonus', tier: 'gold', desc: '隊伍全員的幫忙時間縮短5%', desc_en: 'Reduces helping time of all team members by 5%.' },
    { name: '睡眠EXP獎勵', name_en: 'Sleep EXP Bonus', tier: 'gold', desc: '全隊睡眠後獲得的EXP提升14%', desc_en: 'Boosts Sleep EXP gained by the whole team by 14%.' },
    { name: '活力回復獎勵', name_en: 'Energy Recovery Bonus', tier: 'gold', desc: '隊伍全員睡眠活力回復量為1.14倍（自己上限105）', desc_en: 'Boosts sleep energy recovery for all team members to 1.14x (self cap 105).' },
    { name: '夢之碎片獎勵', name_en: 'Dream Shard Bonus', tier: 'gold', desc: '睡眠研究獲得的夢之碎片增加6%', desc_en: 'Boosts Dream Shards gained from sleep research by 6%.' },
    { name: '研究EXP獎勵', name_en: 'Research EXP Bonus', tier: 'gold', desc: '睡眠研究獲得的研究EXP增加9%', desc_en: 'Boosts Research EXP gained from sleep research by 9%.' },
    { name: '技能等級提升M', name_en: 'Skill Level Up M', tier: 'gold', desc: '主技能等級提升2級', desc_en: 'Increases the level of the main skill by 2.' },
    // 藍色技能 (Tier 2 Silver/Blue)
    { name: '幫忙速度M', name_en: 'Helping Speed M', tier: 'blue', desc: '幫忙時間縮短14%', desc_en: 'Reduces helping time by 14%.' },
    { name: '食材機率提升M', name_en: 'Ingredient Finder M', tier: 'blue', desc: '發現食材的機率大幅提升', desc_en: 'Significantly increases the chance of finding ingredients.' },
    { name: '技能機率提升M', name_en: 'Skill Trigger M', tier: 'blue', desc: '發動主技能的機率大幅提升', desc_en: 'Significantly increases the chance of triggering main skill.' },
    { name: '技能等級提升S', name_en: 'Skill Level Up S', tier: 'blue', desc: '主技能等級提升1級', desc_en: 'Increases the level of the main skill by 1.' },
    { name: '持有上限提升L', name_en: 'Inventory Up L', tier: 'blue', desc: '最大持有數量增加18', desc_en: 'Increases max carry capacity by 18.' },
    { name: '持有上限提升M', name_en: 'Inventory Up M', tier: 'blue', desc: '最大持有數量增加12', desc_en: 'Increases max carry capacity by 12.' },
    // 白色技能 (Tier 3 White)
    { name: '幫忙速度S', name_en: 'Helping Speed S', tier: 'white', desc: '幫忙時間縮短7%', desc_en: 'Reduces helping time by 7%.' },
    { name: '食材機率提升S', name_en: 'Ingredient Finder S', tier: 'white', desc: '發現食材的機率小幅提升', desc_en: 'Slightly increases the chance of finding ingredients.' },
    { name: '技能機率提升S', name_en: 'Skill Trigger S', tier: 'white', desc: '發動主技能的機率小幅提升', desc_en: 'Slightly increases the chance of triggering main skill.' },
    { name: '持有上限提升S', name_en: 'Inventory Up S', tier: 'white', desc: '最大持有數量增加6', desc_en: 'Increases max carry capacity by 6.' }
  ];

  /* ─── 狀態管理 ─────────────────────────────────────────── */
  let userBox = [];
  let currentSearch = '';
  let selectedType = 'ALL';
  let selectedSpecialty = 'ALL';
  let sortBy = 'id-asc';
  let boxViewMode = 'grid'; // 'grid' | 'table'
  let allPokemonsRef = [];

  /* ─── 倉庫表格欄位點選排序 (Table Column Sorting) ───────── */
  const BOX_SORT_DEFAULT_DIR = {
    id: 'asc',
    no: 'asc',
    level: 'desc',
    name: 'asc',
    specialty: 'asc',
    berry: 'asc',
    ing1: 'asc',
    ing2: 'asc',
    ing3: 'asc',
    created: 'desc'
  };

  function parseBoxSort(sortKey) {
    if (!sortKey) return { col: null, dir: null };
    const i = sortKey.lastIndexOf('-');
    if (i <= 0) return { col: null, dir: null };
    let col = sortKey.slice(0, i);
    const dir = sortKey.slice(i + 1);
    if (col === 'dex' || col === 'no') col = 'id';
    if (!BOX_SORT_DEFAULT_DIR[col] || (dir !== 'asc' && dir !== 'desc')) return { col: null, dir: null };
    return { col, dir };
  }

  function nextBoxSort(currentSort, col) {
    const targetCol = (col === 'dex' || col === 'no') ? 'id' : col;
    if (targetCol !== 'id' && targetCol !== 'level') return currentSort;
    const parsed = parseBoxSort(currentSort);

    if (targetCol === 'id') {
      if (parsed.col === 'id') {
        return parsed.dir === 'asc' ? 'id-desc' : 'id-asc';
      }
      return 'id-asc';
    }

    if (targetCol === 'level') {
      if (parsed.col === 'level') {
        if (parsed.dir === 'desc') {
          return 'level-asc';
        }
        return 'id-asc';
      }
      return 'level-desc';
    }

    return currentSort;
  }

  function renderBoxDualSortArrowSvg(state) {
    const upFilled = state === 'asc' || state === 'newest';
    const downFilled = state === 'desc' || state === 'newest';
    return `<svg class="sort-dual-svg" data-sort-state="${state}" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true"><path class="sort-tri-up ${upFilled ? 'filled' : 'hollow'}" d="M6 1.5L10.5 6.8H1.5Z"/><path class="sort-tri-down ${downFilled ? 'filled' : 'hollow'}" d="M6 14.5L10.5 9.2H1.5Z"/></svg>`;
  }

  // Contract for Test 176: <th class="th-icon"
  function boxSortableTh(col, label, cls = '') {
    const targetCol = (col === 'dex' || col === 'no') ? 'id' : col;
    const parsed = parseBoxSort(sortBy);
    const on = parsed.col === targetCol;
    const sortState = on ? (parsed.dir === 'desc' ? 'desc' : 'asc') : 'none';
    const arrow = on ? (parsed.dir === 'desc' ? '▼' : '▲') : '';
    const aria = on ? (parsed.dir === 'desc' ? 'descending' : 'ascending') : 'none';
    const classAttr = cls ? `${cls} th-sortable` : 'th-sortable';
    if (cls === 'th-icon') {
      const ariaLbl = (typeof window !== 'undefined' ? window.I18N?.t?.('th.icon') : undefined) ?? 'Icon';
      return `<th class="${classAttr}" data-sort="${targetCol}" aria-sort="${aria}" aria-label="${ariaLbl}" style="text-align:center;"><span class="sort-arrow sort-arrow-dual" aria-hidden="true">${renderBoxDualSortArrowSvg(sortState)}</span></th>`;
    }
    return `<th class="${classAttr}" data-sort="${targetCol}" aria-sort="${aria}" style="text-align:center;">${label}${arrow ? `<span class="sort-arrow" aria-hidden="true">${arrow}</span>` : ''}</th>`;
  }

  /* ─── 倉庫多維篩選器狀態 ─────────────────────────────────── */
  const boxSelectedSpecialties = new Set();
  const boxSelectedBerries = new Set();
  const boxSelectedIngredients = new Set();
  const boxSelectedSkills = new Set();
  let boxOnlyFinal = false;
  let boxOnlyInitialIng = false;
  let boxShowNo = false;
  let boxShinyOnly = false;
  let boxRibbonOnly = false;
  const boxSelectedKeySubskills = new Set();

  const BOX_QUICK_FILTERS = [
    { id: 'shiny', label: '異色', label_en: 'Shiny', type: 'shiny' },
    { id: 'ribbon', label: '睡飽飽獎章', label_en: 'Ribbon', type: 'ribbon' },
    { id: 'hb', label: '幫手獎勵', label_en: 'Helping Bonus', type: 'subskill', subskill: '幫手獎勵' },
    { id: 'bfs', label: '樹果數量S', label_en: 'BFS', type: 'subskill', subskill: '樹果數量S' },
    { id: 'ing_m', label: '食材機率提升M', label_en: 'Ing. Finder M', type: 'subskill', subskill: '食材機率提升M' },
    { id: 'skill_m', label: '技能機率提升M', label_en: 'Skill Trig. M', type: 'subskill', subskill: '技能機率提升M' }
  ];

  const _BOX_FALLBACK_BERRY_ORDER = {
    '椰木果': 0, '藍異果': 0, '飛行': 0, '飛': 0, 'pamtre': 0,
    '木子果': 1, '芭亞果': 1, '蟲': 1, 'lum': 1,
    '萄葡果': 2, '電': 2, 'grepa': 2,
    '墨莓果': 3, '幽靈': 3, '鬼': 3, 'bluk': 3,
    '桃桃果': 4, '妖精': 4, '妖': 4, 'pecha': 4,
    '芒芒果': 5, '芒念果': 5, '超能力': 5, '超能': 5, '超': 5, 'mago': 5,
    '蘋野果': 6, '火': 6, 'leppa': 6,
    '櫻子果': 7, '格鬥': 7, '鬥': 7, 'cheri': 7,
    '柿仔果': 8, '一般': 8, 'persim': 8,
    '勿花果': 9, '地面': 9, '地': 9, 'figy': 9,
    '文柚果': 10, '岩石': 10, '岩': 10, 'sitrus': 10,
    '金枕果': 11, '榴石果': 11, '草': 11, 'durin': 11,
    '橙橙果': 12, '水': 12, 'oran': 12,
    '異奇果': 13, '威嘻果': 13, '惡': 13, 'wiki': 13,
    '零餘果': 14, '毒': 14, 'chesto': 14,
    '莓莓果': 15, '羅子果': 15, '冰': 15, 'rawst': 15,
    '靛莓果': 16, '刺角果': 16, '鋼': 16, 'belue': 16,
    '番荔果': 17, '亞雪果': 17, '龍': 17, 'yache': 17
  };

  const _BOX_FALLBACK_ING_ORDER = {
    '特選蘋果': 0, '哞哞鮮奶': 1, '純粹鮮奶': 1, '萌綠大豆': 2, '甜甜蜜': 3, '豆製肉': 4,
    '暖暖薑': 5, '好眠番茄': 6, '一口堅果': 7, '特選蛋': 8, '純粹油': 9,
    '窩心洋芋': 10, '火辣香草': 11, '萌綠玉米': 12, '放鬆可可': 13, '醒腦咖啡豆': 14,
    '嫩亮酪梨': 15, '品鮮蘑菇': 16, '粗枝大蔥': 17, '沉甸甸南瓜': 18, '美味尾巴': 19
  };

  function _getBoxGameConfig() {
    return (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
           (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  }

  function _sortBoxBerriesByEnergyAsc(list) {
    if (!Array.isArray(list)) return [];
    const gc = _getBoxGameConfig();
    if (gc && typeof gc.sortBerriesByEnergyAsc === 'function') {
      return gc.sortBerriesByEnergyAsc(list);
    }
    return list
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const ka = typeof a.item === 'string' ? a.item : (a.item && (a.item.name || a.item.id || a.item.type));
        const kb = typeof b.item === 'string' ? b.item : (b.item && (b.item.name || b.item.id || b.item.type));
        const ra = Object.prototype.hasOwnProperty.call(_BOX_FALLBACK_BERRY_ORDER, ka) ? _BOX_FALLBACK_BERRY_ORDER[ka] : Number.MAX_SAFE_INTEGER;
        const rb = Object.prototype.hasOwnProperty.call(_BOX_FALLBACK_BERRY_ORDER, kb) ? _BOX_FALLBACK_BERRY_ORDER[kb] : Number.MAX_SAFE_INTEGER;
        return ra !== rb ? ra - rb : a.idx - b.idx;
      })
      .map((x) => x.item);
  }

  function _sortBoxIngredientsByEnergyAsc(list) {
    if (!Array.isArray(list)) return [];
    const gc = _getBoxGameConfig();
    if (gc && typeof gc.sortIngredientsByEnergyAsc === 'function') {
      return gc.sortIngredientsByEnergyAsc(list);
    }
    return list
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const ka = typeof a.item === 'string' ? a.item : (a.item && (a.item.name || a.item.id));
        const kb = typeof b.item === 'string' ? b.item : (b.item && (b.item.name || b.item.id));
        const ra = Object.prototype.hasOwnProperty.call(_BOX_FALLBACK_ING_ORDER, ka) ? _BOX_FALLBACK_ING_ORDER[ka] : Number.MAX_SAFE_INTEGER;
        const rb = Object.prototype.hasOwnProperty.call(_BOX_FALLBACK_ING_ORDER, kb) ? _BOX_FALLBACK_ING_ORDER[kb] : Number.MAX_SAFE_INTEGER;
        return ra !== rb ? ra - rb : a.idx - b.idx;
      })
      .map((x) => x.item);
  }

  const DEFAULT_BERRY_DATA = _sortBoxBerriesByEnergyAsc([
    { name: '椰木果', type: '飛行', icon: 'https://www.serebii.net/pokemonsleep/berries/pamtreberry.png' },
    { name: '木子果', type: '蟲', icon: 'https://www.serebii.net/pokemonsleep/berries/lumberry.png' },
    { name: '萄葡果', type: '電', icon: 'https://www.serebii.net/pokemonsleep/berries/grepaberry.png' },
    { name: '墨莓果', type: '幽靈', icon: 'https://www.serebii.net/pokemonsleep/berries/blukberry.png' },
    { name: '桃桃果', type: '妖精', icon: 'https://www.serebii.net/pokemonsleep/berries/pechaberry.png' },
    { name: '芒芒果', type: '超能力', icon: 'https://www.serebii.net/pokemonsleep/berries/magoberry.png' },
    { name: '蘋野果', type: '火', icon: 'https://www.serebii.net/pokemonsleep/berries/leppaberry.png' },
    { name: '櫻子果', type: '格鬥', icon: 'https://www.serebii.net/pokemonsleep/berries/cheriberry.png' },
    { name: '柿仔果', type: '一般', icon: 'https://www.serebii.net/pokemonsleep/berries/persimberry.png' },
    { name: '勿花果', type: '地面', icon: 'https://www.serebii.net/pokemonsleep/berries/figyberry.png' },
    { name: '文柚果', type: '岩石', icon: 'https://www.serebii.net/pokemonsleep/berries/sitrusberry.png' },
    { name: '金枕果', type: '草', icon: 'https://www.serebii.net/pokemonsleep/berries/durinberry.png' },
    { name: '橙橙果', type: '水', icon: 'https://www.serebii.net/pokemonsleep/berries/oranberry.png' },
    { name: '異奇果', type: '惡', icon: 'https://www.serebii.net/pokemonsleep/berries/wikiberry.png' },
    { name: '零餘果', type: '毒', icon: 'https://www.serebii.net/pokemonsleep/berries/chestoberry.png' },
    { name: '莓莓果', type: '冰', icon: 'https://www.serebii.net/pokemonsleep/berries/rawstberry.png' },
    { name: '靛莓果', type: '鋼', icon: 'https://www.serebii.net/pokemonsleep/berries/belueberry.png' },
    { name: '番荔果', type: '龍', icon: 'https://www.serebii.net/pokemonsleep/berries/yacheberry.png' }
  ]);

  const DEFAULT_TYPE_TO_BERRY = {
    '一般': '柿仔果', '火': '蘋野果', '水': '橙橙果', '電': '萄葡果', '草': '金枕果',
    '冰': '莓莓果', '格鬥': '櫻子果', '鬥': '櫻子果', '毒': '零餘果', '地面': '勿花果', '地': '勿花果',
    '飛行': '椰木果', '飛': '椰木果', '超能力': '芒芒果', '超': '芒芒果', '蟲': '木子果',
    '岩石': '文柚果', '岩': '文柚果', '幽靈': '墨莓果', '鬼': '墨莓果', '龍': '番荔果',
    '惡': '異奇果', '鋼': '靛莓果', '妖精': '桃桃果', '妖': '桃桃果'
  };

  const DEFAULT_BASE_SKILLS = [
    { key: '能量填充S', label: '能量填充S', label_en: 'Charge Str. S' },
    { key: '能量填充M', label: '能量填充M', label_en: 'Charge Str. M' },
    { key: '能量填充S (隨機)', label: '能量填充S(變動)', label_en: 'Charge Str. S (Var)' },
    { key: '夢之碎片獲取S', label: '夢之碎片S', label_en: 'Dream Shard Magnet S' },
    { key: '夢之碎片獲取S (隨機)', label: '夢之碎片S(變動)', label_en: 'Dream Shard Magnet S (Var)' },
    { key: '活力療癒S', label: '活力療癒S', label_en: 'Energizing Cheer S' },
    { key: '活力全體療癒S', label: '活力全體療癒S', label_en: 'Energy for Everyone S' },
    { key: '活力填充S', label: '活力填充S', label_en: 'Charge Energy S' },
    { key: '幫手支援S', label: '幫手支援S', label_en: 'Extra Helpful S' },
    { key: '食材獲取S', label: '食材獲取S', label_en: 'Ingredient Magnet S' },
    { key: '料理強化S', label: '料理強化S', label_en: 'Cooking Power-Up S' },
    { key: '揮指', label: '揮指', label_en: 'Metronome' },
    { key: '料理成功S', label: '料理成功S', label_en: 'Tasty Chance S' },
    { key: '幫手加速', label: '幫手加速', label_en: 'Helper Boost' },
    { key: '月光（活力填充S）', label: '月光(活力填充)', label_en: 'Moonlight' }
  ];

  function getBerryData() {
    const raw = (typeof window !== 'undefined' && window.PokemonApp && window.PokemonApp.BERRY_DATA) || DEFAULT_BERRY_DATA;
    return _sortBoxBerriesByEnergyAsc(raw);
  }
  function getTypeToBerry() {
    return (typeof window !== 'undefined' && window.PokemonApp && window.PokemonApp.TYPE_TO_BERRY) || DEFAULT_TYPE_TO_BERRY;
  }
  function getBaseSkills() {
    return (typeof window !== 'undefined' && window.PokemonApp && window.PokemonApp.BASE_SKILLS) || DEFAULT_BASE_SKILLS;
  }
  function checkMatchesSkill(actualSkill, baseSkillKey) {
    if (typeof window !== 'undefined' && window.PokemonApp && typeof window.PokemonApp.matchesSkill === 'function') {
      return window.PokemonApp.matchesSkill(actualSkill, baseSkillKey);
    }
    if (typeof window !== 'undefined' && typeof window.matchesSkill === 'function') {
      return window.matchesSkill(actualSkill, baseSkillKey);
    }
    return actualSkill && actualSkill.includes(baseSkillKey);
  }
  function getUniqueIngredients() {
    if (typeof window !== 'undefined' && window.PokemonApp && Array.isArray(window.PokemonApp.uniqueIngredients) && window.PokemonApp.uniqueIngredients.length > 0) {
      return _sortBoxIngredientsByEnergyAsc(window.PokemonApp.uniqueIngredients);
    }
    if (typeof window !== 'undefined' && Array.isArray(window.uniqueIngredients) && window.uniqueIngredients.length > 0) {
      return _sortBoxIngredientsByEnergyAsc(window.uniqueIngredients);
    }
    const source = (allPokemonsRef && allPokemonsRef.length > 0) ? allPokemonsRef : ((typeof window !== 'undefined' && window.allPokemons) || []);
    const map = new Map();
    source.forEach(p => {
      if (p.ingredients) {
        p.ingredients.forEach(ing => {
          if (ing && ing.name && !map.has(ing.name)) {
            map.set(ing.name, ing.icon || '');
          }
        });
      }
    });
    return _sortBoxIngredientsByEnergyAsc(Array.from(map.entries()).map(([name, icon]) => ({ name, icon })));
  }


  const BOX_SPECIALTIES = ['樹果', '食材', '技能'];

  function renderBoxSpecialtyButtons() {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('box-specialty-filter-tags');
    if (!container) return;
    container.innerHTML = BOX_SPECIALTIES.map(s => {
      const isActive = boxSelectedSpecialties.has(s);
      const label = window.I18N ? window.I18N.getSpecialtyName(s) : s;
      return `<button type="button" class="tag-btn ${isActive ? 'active' : ''}" data-specialty="${s}">${label}</button>`;
    }).join('');
  }

  function _resolveBoxFilterIcon(raw) {
    if (!raw) return '';
    return (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? window.resolveLocalAssetUrl(raw)
      : raw;
  }

  function renderBoxBerryButtons() {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('box-berry-filter-tags');
    if (!container) return;
    const clearBtn = document.getElementById('box-clear-berries-btn');
    const berryData = getBerryData();
    container.innerHTML = berryData.map(b => {
      const isActive = boxSelectedBerries.has(b.name);
      const berryName = (typeof window !== 'undefined' ? window.I18N?.getBerryName?.(b.name) : undefined) ?? b.name;
      const typeName = (typeof window !== 'undefined' ? window.I18N?.getTypeName?.(b.type) : undefined) ?? b.type;
      const iconUrl = _resolveBoxFilterIcon(b.icon);
      return `
        <button type="button" class="subfilter-icon-btn ${isActive ? 'active' : ''}" data-berry="${b.name}" title="${berryName} (${typeName})" aria-label="${berryName}">
          ${iconUrl ? `<img src="${iconUrl}" data-orig="${b.icon}" class="subfilter-icon-img" width="22" height="22" alt="${berryName}" loading="lazy" decoding="async">` : ''}
        </button>
      `;
    }).join('');

    if (clearBtn) {
      clearBtn.style.display = boxSelectedBerries.size > 0 ? 'inline-block' : 'none';
    }
  }

  function renderBoxIngredientButtons() {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('box-ingredient-pkm-filter-tags');
    if (!container) return;
    const clearBtn = document.getElementById('box-clear-ingredients-pkm-btn');
    const uniqueIngs = getUniqueIngredients();
    container.innerHTML = uniqueIngs.map(ing => {
      const isActive = boxSelectedIngredients.has(ing.name);
      const ingName = typeof window !== 'undefined' && window.I18N ? window.I18N.getIngredientName(ing.name) : ing.name;
      const iconUrl = _resolveBoxFilterIcon(ing.icon);
      return `
        <button type="button" class="subfilter-icon-btn ${isActive ? 'active' : ''}" data-ing="${ing.name}" title="${ingName}" aria-label="${ingName}">
          ${iconUrl ? `<img src="${iconUrl}" data-orig="${ing.icon}" class="subfilter-icon-img" width="22" height="22" alt="${ingName}" loading="lazy" decoding="async">` : ''}
        </button>
      `;
    }).join('');

    if (clearBtn) {
      clearBtn.style.display = boxSelectedIngredients.size > 0 ? 'inline-block' : 'none';
    }
  }

  function renderBoxSkillButtons() {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('box-skill-filter-tags');
    if (!container) return;
    const clearBtn = document.getElementById('box-clear-skills-btn');
    const baseSkills = getBaseSkills();
    container.innerHTML = baseSkills.map(skillItem => {
      const isActive = boxSelectedSkills.has(skillItem.key);
      const label = (typeof window !== 'undefined' ? window.I18N?.field?.(skillItem, 'label') : undefined) || skillItem.label || '';
      const resolvedFull = typeof window !== 'undefined' ? window.I18N?.getMainSkillName?.(skillItem.key || skillItem.label) : undefined;
      const isEn = typeof window !== 'undefined' && window.I18N?.getLanguage?.() === 'en-US';
      const fullTitle = (resolvedFull && (!isEn || !/[\u4e00-\u9fff]/.test(resolvedFull))) ? resolvedFull : label;
      return `
        <button type="button" class="subfilter-skill-btn ${isActive ? 'active' : ''}" data-skill="${skillItem.key}" title="${fullTitle}">
          <span class="subfilter-skill-name">${label}</span>
        </button>
      `;
    }).join('');

    if (clearBtn) {
      clearBtn.style.display = boxSelectedSkills.size > 0 ? 'inline-block' : 'none';
    }
  }

  function updateBoxActiveFilterBadge() {
    if (typeof document === 'undefined') return;
    let count = 0;
    if (boxSelectedSpecialties && boxSelectedSpecialties.size > 0) count += 1;
    if (boxSelectedBerries && boxSelectedBerries.size > 0) count += 1;
    if (boxSelectedIngredients && boxSelectedIngredients.size > 0) count += 1;
    if (boxSelectedSkills && boxSelectedSkills.size > 0) count += 1;
    if (boxOnlyInitialIng) count += 1;
    if (boxOnlyFinal) count += 1;
    if (boxShinyOnly) count += 1;
    if (boxRibbonOnly) count += 1;
    if (boxSelectedKeySubskills && boxSelectedKeySubskills.size > 0) count += boxSelectedKeySubskills.size;

    const badge = document.getElementById('box-sidebar-bookmark-badge');
    if (badge) {
      if (count > 0) {
        badge.textContent = count;
        badge.style.display = 'inline-flex';
      } else {
        badge.style.display = 'none';
      }
    }
  }

  function toggleBoxSidebar(forceState) {
    const sidebar = document.getElementById('box-filter-sidebar');
    const bookmarkHandle = document.getElementById('box-sidebar-bookmark-handle');
    const backdrop = document.getElementById('box-sidebar-backdrop');
    if (!sidebar) return;

    const isCurrentlyCollapsed = sidebar.classList.contains('collapsed');
    const shouldCollapse = forceState !== undefined ? !forceState : !isCurrentlyCollapsed;

    if (shouldCollapse) {
      sidebar.classList.add('collapsed');
      if (backdrop) backdrop.classList.remove('active');
      if (bookmarkHandle) {
        bookmarkHandle.classList.remove('drawer-open');
        bookmarkHandle.setAttribute('aria-expanded', 'false');
        bookmarkHandle.title = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_expand_sidebar') : undefined) ?? '展開篩選側邊欄';
        bookmarkHandle.style.removeProperty('display');
        bookmarkHandle.style.removeProperty('opacity');
        bookmarkHandle.style.removeProperty('visibility');
        bookmarkHandle.style.removeProperty('pointer-events');
      }
      if (typeof window !== 'undefined' && typeof window.setSidebarSavedState === 'function') {
        window.setSidebarSavedState('pksleep_box_sidebar_open', false);
      }
    } else {
      if (typeof window !== 'undefined' && typeof window.portalMobileOverlays === 'function') {
        window.portalMobileOverlays(sidebar);
      }
      sidebar.classList.remove('collapsed');
      const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && typeof document.body.classList.contains === 'function' && document.body.classList.contains('mobile-h5-app');
      const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 1024;
      if ((isMobileH5 || isSmallScreen) && backdrop) {
        backdrop.classList.add('active');
      }
      if (bookmarkHandle) {
        bookmarkHandle.classList.add('drawer-open');
        bookmarkHandle.setAttribute('aria-expanded', 'true');
        bookmarkHandle.title = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_collapse_sidebar') : undefined) ?? '收合篩選側邊欄';
        bookmarkHandle.style.removeProperty('display');
        bookmarkHandle.style.removeProperty('opacity');
        bookmarkHandle.style.removeProperty('visibility');
        bookmarkHandle.style.removeProperty('pointer-events');
      }
      if (typeof window !== 'undefined' && typeof window.setSidebarSavedState === 'function') {
        window.setSidebarSavedState('pksleep_box_sidebar_open', true);
      }
    }
    if (typeof window !== 'undefined' && typeof window.syncOverlayOpenState === 'function') {
      window.syncOverlayOpenState();
    }
  }

  function renderBoxQuickFilterChips() {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return;
    let bar = document.getElementById('box-quick-filter-chips');
    if (!bar) {
      if (typeof document.createElement !== 'function') return;
      const contentArea = document.getElementById('box-content-area');
      const searchRow = (typeof document.querySelector === 'function')
        ? document.querySelector('#panel-box .search-filter-row, #view-box .search-filter-row, .search-filter-row')
        : null;
      bar = document.createElement('div');
      bar.id = 'box-quick-filter-chips';
      bar.className = 'box-quick-filter-bar';
      if (searchRow && searchRow.parentNode && typeof searchRow.parentNode.insertBefore === 'function') {
        searchRow.parentNode.insertBefore(bar, searchRow.nextSibling);
      } else if (contentArea && contentArea.parentNode && typeof contentArea.parentNode.insertBefore === 'function') {
        contentArea.parentNode.insertBefore(bar, contentArea);
      } else {
        return;
      }
    }

    const escapeText = (s) => (s ? String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') : '');
    bar.innerHTML = BOX_QUICK_FILTERS.map(qf => {
      let isActive = false;
      if (qf.type === 'shiny') isActive = boxShinyOnly;
      else if (qf.type === 'ribbon') isActive = boxRibbonOnly;
      else if (qf.type === 'subskill') isActive = boxSelectedKeySubskills.has(qf.subskill);

      const label = (typeof window !== 'undefined' ? window.I18N?.field?.(qf, 'label') : undefined) ?? qf.label;
      return `<button type="button" class="box-quick-chip ${isActive ? 'active' : ''}" data-qf-id="${qf.id}">${escapeText(label)}</button>`;
    }).join('');

    if (!bar._hasQuickChipListener) {
      bar._hasQuickChipListener = true;
      if (typeof bar.addEventListener === 'function') {
        bar.addEventListener('click', (e) => {
          const btn = e.target.closest('.box-quick-chip');
          if (!btn) return;
          const qfId = btn.getAttribute('data-qf-id');
          const qf = BOX_QUICK_FILTERS.find(f => f.id === qfId);
          if (!qf) return;

          if (qf.type === 'shiny') {
            boxShinyOnly = !boxShinyOnly;
          } else if (qf.type === 'ribbon') {
            boxRibbonOnly = !boxRibbonOnly;
          } else if (qf.type === 'subskill') {
            if (boxSelectedKeySubskills.has(qf.subskill)) {
              boxSelectedKeySubskills.delete(qf.subskill);
            } else {
              boxSelectedKeySubskills.add(qf.subskill);
            }
          }
          renderBoxQuickFilterChips();
          updateBoxActiveFilterBadge();
          if (typeof renderBox === 'function') renderBox();
        });
      }
    }
  }

  function resetBoxFilters() {
    boxSelectedSpecialties.clear();
    boxSelectedBerries.clear();
    boxSelectedIngredients.clear();
    boxSelectedSkills.clear();
    boxOnlyFinal = false;
    boxOnlyInitialIng = false;
    boxShowNo = false;
    boxShinyOnly = false;
    boxRibbonOnly = false;
    boxSelectedKeySubskills.clear();
    sortBy = 'id-asc';
    if (typeof document !== 'undefined') {
      const sortSelect = document.getElementById('box-sort-select');
      if (sortSelect) sortSelect.value = 'id-asc';
      const finalToggle = document.getElementById('box-final-evo-toggle');
      const initialToggle = document.getElementById('box-initial-ing-toggle');
      const showNoToggle = document.getElementById('box-show-no-toggle');
      if (finalToggle) finalToggle.checked = false;
      if (initialToggle) initialToggle.checked = false;
      if (showNoToggle) showNoToggle.checked = false;
      renderBoxSpecialtyButtons();
      renderBoxBerryButtons();
      renderBoxIngredientButtons();
      renderBoxSkillButtons();
      renderBoxQuickFilterChips();
      updateBoxActiveFilterBadge();
      renderBox();
    }
  }

  function getBoxFilterState() {
    return {
      selectedSpecialties: new Set(boxSelectedSpecialties),
      selectedBerries: new Set(boxSelectedBerries),
      selectedIngredients: new Set(boxSelectedIngredients),
      selectedSkills: new Set(boxSelectedSkills),
      onlyFinal: boxOnlyFinal,
      onlyInitialIng: boxOnlyInitialIng,
      showNo: boxShowNo,
      shinyOnly: boxShinyOnly,
      ribbonOnly: boxRibbonOnly,
      selectedKeySubskills: new Set(boxSelectedKeySubskills)
    };
  }

  function setBoxFilterState(state) {
    if (!state) return;
    if (state.selectedSpecialties) {
      boxSelectedSpecialties.clear();
      state.selectedSpecialties.forEach(s => boxSelectedSpecialties.add(s));
    }
    if (state.selectedBerries) {
      boxSelectedBerries.clear();
      state.selectedBerries.forEach(b => boxSelectedBerries.add(b));
    }
    if (state.selectedIngredients) {
      boxSelectedIngredients.clear();
      state.selectedIngredients.forEach(i => boxSelectedIngredients.add(i));
    }
    if (state.selectedSkills) {
      boxSelectedSkills.clear();
      state.selectedSkills.forEach(k => boxSelectedSkills.add(k));
    }
    if (state.selectedKeySubskills) {
      boxSelectedKeySubskills.clear();
      state.selectedKeySubskills.forEach(k => boxSelectedKeySubskills.add(k));
    }
    if (state.onlyFinal !== undefined) boxOnlyFinal = Boolean(state.onlyFinal);
    if (state.onlyInitialIng !== undefined) boxOnlyInitialIng = Boolean(state.onlyInitialIng);
    if (state.showNo !== undefined) boxShowNo = Boolean(state.showNo);
    if (state.shinyOnly !== undefined) boxShinyOnly = Boolean(state.shinyOnly);
    if (state.ribbonOnly !== undefined) boxRibbonOnly = Boolean(state.ribbonOnly);
    renderBoxQuickFilterChips();
    updateBoxActiveFilterBadge();
  }

  let boxFiltersInitialized = false;
  function initBoxFilters() {
    renderBoxSpecialtyButtons();
    renderBoxBerryButtons();
    renderBoxIngredientButtons();
    renderBoxSkillButtons();
    renderBoxQuickFilterChips();
    updateBoxActiveFilterBadge();

    if (boxFiltersInitialized) return;
    boxFiltersInitialized = true;

    const sidebar = document.getElementById('box-filter-sidebar');
    const bookmarkHandle = document.getElementById('box-sidebar-bookmark-handle');
    const closeBtn = document.getElementById('box-sidebar-close-btn');
    const resetAllBtn = document.getElementById('box-sidebar-reset-all-btn');
    const backdrop = document.getElementById('box-sidebar-backdrop');
    const finalEvoToggle = document.getElementById('box-final-evo-toggle');
    const initialIngToggle = document.getElementById('box-initial-ing-toggle');
    const showNoToggle = document.getElementById('box-show-no-toggle');
    const specialtyContainer = document.getElementById('box-specialty-filter-tags');
    const berryContainer = document.getElementById('box-berry-filter-tags');
    const ingredientContainer = document.getElementById('box-ingredient-pkm-filter-tags');
    const skillContainer = document.getElementById('box-skill-filter-tags');
    const clearBerriesBtn = document.getElementById('box-clear-berries-btn');
    const clearIngredientsBtn = document.getElementById('box-clear-ingredients-pkm-btn');
    const clearSkillsBtn = document.getElementById('box-clear-skills-btn');
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && typeof document.body.classList.contains === 'function' && document.body.classList.contains('mobile-h5-app');

    if (finalEvoToggle) {
      finalEvoToggle.addEventListener('change', (e) => {
        boxOnlyFinal = e.target.checked;
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (initialIngToggle) {
      initialIngToggle.addEventListener('change', (e) => {
        boxOnlyInitialIng = e.target.checked;
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (showNoToggle) {
      showNoToggle.addEventListener('change', (e) => {
        boxShowNo = e.target.checked;
        renderBox();
      });
    }

    if (specialtyContainer) {
      specialtyContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.tag-btn');
        if (!btn) return;
        const specialty = btn.getAttribute('data-specialty');
        if (!specialty) return;
        if (boxSelectedSpecialties.has(specialty)) {
          boxSelectedSpecialties.delete(specialty);
        } else {
          boxSelectedSpecialties.add(specialty);
        }
        renderBoxSpecialtyButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (berryContainer) {
      berryContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.subfilter-icon-btn, .subfilter-tag-btn');
        if (!btn) return;
        const berry = btn.getAttribute('data-berry');
        if (!berry) return;
        if (boxSelectedBerries.has(berry)) {
          boxSelectedBerries.delete(berry);
        } else {
          boxSelectedBerries.add(berry);
        }
        renderBoxBerryButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (ingredientContainer) {
      ingredientContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.subfilter-icon-btn, .subfilter-tag-btn');
        if (!btn) return;
        const ing = btn.getAttribute('data-ing');
        if (!ing) return;
        if (boxSelectedIngredients.has(ing)) {
          boxSelectedIngredients.delete(ing);
        } else {
          boxSelectedIngredients.add(ing);
        }
        renderBoxIngredientButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (skillContainer) {
      skillContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.subfilter-skill-btn, .subfilter-tag-btn');
        if (!btn) return;
        const skill = btn.getAttribute('data-skill');
        if (!skill) return;
        if (boxSelectedSkills.has(skill)) {
          boxSelectedSkills.delete(skill);
        } else {
          boxSelectedSkills.add(skill);
        }
        renderBoxSkillButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (clearBerriesBtn) {
      clearBerriesBtn.addEventListener('click', () => {
        boxSelectedBerries.clear();
        renderBoxBerryButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (clearIngredientsBtn) {
      clearIngredientsBtn.addEventListener('click', () => {
        boxSelectedIngredients.clear();
        renderBoxIngredientButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (clearSkillsBtn) {
      clearSkillsBtn.addEventListener('click', () => {
        boxSelectedSkills.clear();
        renderBoxSkillButtons();
        updateBoxActiveFilterBadge();
        renderBox();
      });
    }

    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', () => {
        resetBoxFilters();
      });
    }

    if (bookmarkHandle && sidebar && !bookmarkHandle._hasListener) {
      bookmarkHandle._hasListener = true;
      if (typeof window !== 'undefined' && typeof window.makeFloatingDraggable === 'function' && isMobileH5) {
        window.makeFloatingDraggable(bookmarkHandle, () => toggleBoxSidebar());
      } else {
        bookmarkHandle.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleBoxSidebar();
        });
      }
    }

    if (closeBtn && sidebar && !closeBtn._hasListener) {
      closeBtn._hasListener = true;
      closeBtn.addEventListener('click', () => {
        toggleBoxSidebar(false);
      });
    }

    if (backdrop && sidebar && !backdrop._hasListener) {
      backdrop._hasListener = true;
      if (typeof window !== 'undefined' && typeof window.bindBackdropDismiss === 'function') {
        window.bindBackdropDismiss(backdrop, () => toggleBoxSidebar(false));
      } else {
        backdrop.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleBoxSidebar(false);
        });
      }
    }

    if (sidebar && typeof window !== 'undefined' && typeof window.bindSidebarSwipeRightToClose === 'function') {
      window.bindSidebarSwipeRightToClose(sidebar, () => toggleBoxSidebar(false));
    }
  }

  if (typeof window !== 'undefined') {
    window.toggleBoxSidebar = toggleBoxSidebar;
    window.resetBoxFilters = resetBoxFilters;
    window.initBoxFilters = initBoxFilters;
    window.renderBoxQuickFilterChips = renderBoxQuickFilterChips;
    window.getBoxFilterState = getBoxFilterState;
    window.setBoxFilterState = setBoxFilterState;
  }


  function getBoxStorage() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
      if (typeof localStorage !== 'undefined') return localStorage;
    } catch (e) {}
    return null;
  }

  function loadUserBox() {
    try {
      const storage = getBoxStorage();
      if (!storage) {
        userBox = [];
        return;
      }
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) {
        userBox = JSON.parse(raw);
        if (!Array.isArray(userBox)) userBox = [];
      } else {
        userBox = [];
      }

      // 資料相容性校正：確保淨白薄荷標記與正確的睡飽飽獎章持有計算
      let modified = false;
      userBox.forEach(item => {
        const pName = (item.pokemonId || item.name || '').trim();
        const pLv = parseInt(item.level, 10);
        // 校正舊版阿勃梭魯 Lv.52 (原慎重使用淨白薄荷中和，消除 -20% 食材扣分；獎章持有40 - 基礎21 - 技能18 = 1)
        if ((pName === '阿勃梭魯' || pName === 'Absol' || item.pokemonId === 359 || item.pokemonId === '359') && pLv === 52) {
          if (!item.cleanseMint) {
            item.cleanseMint = true;
            modified = true;
          }
          if (item.nature === '坦率') {
            item.nature = '慎重';
            item.cleanseMint = true;
            modified = true;
          }
          if (item.ribbon === 4) {
            item.ribbon = 1;
            modified = true;
          }
        }
        // 校正舊版沙漠蜻蜓 Lv.60 (原爽朗使用淨白薄荷中和，消除 -20% 食材扣分；獎章持有28 - 基礎27 = 1)
        if ((pName === '沙漠蜻蜓' || pName === 'Flygon' || item.pokemonId === 330 || item.pokemonId === '330') && pLv === 60) {
          if (!item.cleanseMint) {
            item.cleanseMint = true;
            modified = true;
          }
          if (item.nature === '坦率') {
            item.nature = '爽朗';
            item.cleanseMint = true;
            modified = true;
          }
          if (item.ribbon === 4) {
            item.ribbon = 1;
            modified = true;
          }
        }
      });
      if (modified) {
        saveUserBox();
      }
    } catch (e) {
      console.error('Failed to load user box:', e);
      userBox = [];
    }
  }

  function saveUserBox(skipCloudPush = false) {
    try {
      const area = typeof document !== 'undefined' && typeof document.getElementById === 'function'
        ? document.getElementById('box-content-area')
        : null;
      if (area && area.dataset) area.dataset.boxDirty = '1';
      const storage = getBoxStorage();
      if (storage) {
        storage.setItem(STORAGE_KEY, JSON.stringify(userBox));
        if (skipCloudPush) {
          storage.removeItem('PKMSLEEP_USER_BOX_DIRTY_V1');
        } else {
          storage.setItem('PKMSLEEP_USER_BOX_DIRTY_V1', '1');
        }
      }
    } catch (e) {
      console.error('Failed to save user box:', e);
    }
    if (!skipCloudPush && typeof window !== 'undefined' && window.CloudSync && typeof window.CloudSync.pushCloudBox === 'function') {
      window.CloudSync.pushCloudBox(userBox);
    }
  }

  /* ─── 獲取寶可夢基礎資訊 (O(1) 預索引快取) ─────────────────── */
  let _boxPkmRefObj = null;
  let _boxPkmRefLen = 0;
  let _boxPkmIndexMap = null;

  function findPokemonBase(idOrName) {
    if (!allPokemonsRef || allPokemonsRef.length === 0) return null;
    if (idOrName === undefined || idOrName === null || idOrName === '') return null;
    if (_boxPkmRefObj !== allPokemonsRef || _boxPkmRefLen !== allPokemonsRef.length || !_boxPkmIndexMap) {
      _boxPkmRefObj = allPokemonsRef;
      _boxPkmRefLen = allPokemonsRef.length;
      _boxPkmIndexMap = Object.create(null);
      for (let i = 0; i < allPokemonsRef.length; i++) {
        const p = allPokemonsRef[i];
        if (!p) continue;
        if (p.id !== undefined) _boxPkmIndexMap[String(p.id)] = p;
        if (p.formatted_no) _boxPkmIndexMap[String(p.formatted_no)] = p;
        if (p.name_cn) _boxPkmIndexMap[p.name_cn] = p;
        if (p.name_en) _boxPkmIndexMap[p.name_en] = p;
        if (p.name && typeof p.name === 'object') {
          if (p.name.cn) _boxPkmIndexMap[p.name.cn] = p;
          if (p.name.en) _boxPkmIndexMap[p.name.en] = p;
          if (p.name.jp) _boxPkmIndexMap[p.name.jp] = p;
        }
      }
    }
    const key = String(idOrName);
    if (_boxPkmIndexMap[key]) return _boxPkmIndexMap[key];
    return allPokemonsRef.find(p => 
      String(p.id) === key ||
      p.formatted_no === key ||
      (p.name && (p.name.cn === idOrName || p.name.en === idOrName || p.name.jp === idOrName)) ||
      p.name_cn === idOrName ||
      p.name_en === idOrName
    ) || null;
  }

  /* ─── RaenonX 級潛力 PR 評分演算法 (含核心及格線快速檢驗與 Lv.70/80 覆蓋) ─── */
  const _boxPrCache = Object.create(null);
  let _boxPrCacheCount = 0;

  function calculatePokemonPR(pkm, baseData = null) {
    if (!pkm) return { pr: 0, tier: 'C', tierBadgeClass: 'pr-tier-c', summaryNote: '', score: 0 };
    const base = baseData || findPokemonBase(pkm.pokemonId || pkm.name);
    const specialty = (base && base.specialty) || pkm.specialty || '樹果';
    const nature = pkm.nature || '坦率';
    const subskills = pkm.subskills || [];

    const isMint = !!(pkm && (pkm.cleanseMint || pkm.mint));
    const currentLang = (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW';
    const lab = (typeof window !== 'undefined' && window.AppraisalLab) || (typeof AppraisalLab !== 'undefined' ? AppraisalLab : null);
    const hasLab = !!(lab && typeof lab.evaluatePokemon === 'function' && base);

    const prCacheKey = ((base && (base.id || base.name_cn)) || pkm.pokemonId || pkm.name || '') +
      ':' + specialty +
      ':' + (pkm.level || 30) +
      ':' + nature +
      ':' + (Array.isArray(subskills) ? subskills.join('|') : '') +
      ':' + (pkm.ing1 || '') + ',' + (pkm.ing2 || '') + ',' + (pkm.ing3 || '') +
      ':' + (pkm.ribbon || 0) +
      ':' + (pkm.skillLevel || pkm.mainSkillLevel || '') +
      ':' + (isMint ? 1 : 0) +
      ':' + currentLang +
      ':' + (hasLab ? 1 : 0);

    if (_boxPrCache[prCacheKey]) {
      return _boxPrCache[prCacheKey];
    }

    const natureObj = (typeof NATURE_DICT !== 'undefined' && NATURE_DICT[nature]) || NATURE_DATA.find(n => n.name === nature) || { buffType: 'none', debuffType: 'none' };
    const buff = isMint ? 'none' : natureObj.buffType;
    const debuff = isMint ? 'none' : natureObj.debuffType;

    // 前三格核心技能 (Lv.10, Lv.25, Lv.50)
    const earlySubskills = subskills.slice(0, 3);

    // ─── 階段 1：核心及格線快速判定 (Fast-Exit Baseline Filter) ───
    let passedBaseline = true;
    let baselineFailReason = '';

    if (specialty === '樹果') {
      const hasEarlyBFS = earlySubskills.includes('樹果數量S');
      const hasEarlyHB = earlySubskills.includes('幫手獎勵');
      const hasEarlySpeedM = earlySubskills.includes('幫忙速度M');
      const isSpeedDown = debuff === 'speed';
      const isSpeedUp = buff === 'speed';

      if (isSpeedDown && !hasEarlyBFS && !hasEarlyHB) {
        passedBaseline = false;
        baselineFailReason = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_fail_berry_speed_down') : undefined) ?? '性格減慢幫忙速度，未達樹果手及格線（且前三格無樹果S/幫手獎勵補救）';
      } else if (!hasEarlyBFS && !hasEarlyHB && !hasEarlySpeedM && !isSpeedUp) {
        passedBaseline = false;
        baselineFailReason = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_fail_berry_no_boost') : undefined) ?? '前三格缺乏樹果S/速度加成，未達樹果手及格線';
      }
    } else if (specialty === '食材') {
      const hasEarlyIngM = earlySubskills.includes('食材機率提升M');
      const hasEarlyIngS = earlySubskills.includes('食材機率提升S');
      const hasEarlyHB = earlySubskills.includes('幫手獎勵');
      const isIngDown = debuff === 'ingredient';
      const isIngUp = buff === 'ingredient';

      if (isIngDown && !hasEarlyIngM) {
        passedBaseline = false;
        baselineFailReason = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_fail_ing_down') : undefined) ?? '性格減少食材機率，未達食材手及格線';
      } else if (!hasEarlyIngM && !hasEarlyIngS && !hasEarlyHB && !isIngUp) {
        passedBaseline = false;
        baselineFailReason = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_fail_ing_no_boost') : undefined) ?? '缺乏食材機率加成，未達食材手及格線';
      }
    } else { // 技能型
      const hasEarlySkillM = earlySubskills.includes('技能機率提升M');
      const hasEarlySkillS = earlySubskills.includes('技能機率提升S');
      const hasEarlySkillLvlM = earlySubskills.includes('技能等級提升M');
      const hasEarlyHB = earlySubskills.includes('幫手獎勵');
      const isSkillDown = debuff === 'skill';
      const isSkillUp = buff === 'skill';

      if (isSkillDown && !hasEarlySkillM) {
        passedBaseline = false;
        baselineFailReason = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_fail_skill_down') : undefined) ?? '性格減少主技能機率，未達技能手及格線';
      } else if (!hasEarlySkillM && !hasEarlySkillS && !hasEarlySkillLvlM && !hasEarlyHB && !isSkillUp) {
        passedBaseline = false;
        baselineFailReason = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_fail_skill_no_boost') : undefined) ?? '缺乏技能發動率加成，未達技能手及格線';
      }
    }

    // 若未通過及格線：快速出口 (Fast-Exit) 歸類為 B/C 級，免去多餘高階比對
    if (!passedBaseline) {
      let failScore = 15;
      if (earlySubskills.length > 0) failScore += 10;
      let pr = Math.min(42, Math.max(12, failScore));
      const failRes = {
        pr,
        tier: pr >= 30 ? 'B' : 'C',
        tierBadgeClass: pr >= 30 ? 'pr-tier-b' : 'pr-tier-c',
        summaryNote: `[!] ${baselineFailReason}`,
        score: failScore
      };
      if (_boxPrCacheCount > 2500) {
        for (const k in _boxPrCache) delete _boxPrCache[k];
        _boxPrCacheCount = 0;
      }
      _boxPrCache[prCacheKey] = failRes;
      _boxPrCacheCount++;
      return failRes;
    }

    // ─── 階段 2：及格線以上的高階精確評分 (覆蓋 Lv.10, 25, 50, 70, 80) ───
    let score = 0;
    const highlights = [];

    // 1. 性格評分
    if (specialty === '樹果') {
      if (buff === 'speed') { score += 25; highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_speed_up') : undefined) ?? '幫忙速度▲'); }
      if (debuff === 'speed') { score -= 25; }
      if (debuff === 'ingredient') { score += 12; highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_ing_down_berry') : undefined) ?? '食材▼ (樹果極限流)'); }
      if (buff === 'ingredient') { score -= 6; }
    } else if (specialty === '食材') {
      if (buff === 'ingredient') { score += 28; highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_ing_up') : undefined) ?? '食材機率▲'); }
      if (debuff === 'ingredient') { score -= 28; }
      if (buff === 'speed') { score += 16; highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_speed_up') : undefined) ?? '幫忙速度▲'); }
      if (debuff === 'speed') { score -= 16; }
    } else { // 技能
      if (buff === 'skill') { score += 30; highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_skill_up') : undefined) ?? '主技能機率▲'); }
      if (debuff === 'skill') { score -= 30; }
      if (buff === 'speed') { score += 15; highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_speed_up') : undefined) ?? '幫忙速度▲'); }
      if (debuff === 'speed') { score -= 15; }
    }

    // 2. 5 格副技能解鎖權重 (Lv.10: 30%, Lv.25: 30%, Lv.50: 20%, Lv.70: 12%, Lv.80: 8%)
    const slotWeights = [0.30, 0.30, 0.20, 0.12, 0.08];
    const lvlLabels = [10, 25, 50, 70, 80];

    subskills.forEach((skName, idx) => {
      const w = slotWeights[idx] || 0.08;
      const lvl = lvlLabels[idx] || 10;
      let skScore = 0;

      if (skName === '樹果數量S') {
        skScore = specialty === '樹果' ? 100 : 40;
        highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_bfs', { lv: lvl }) : undefined) ?? `Lv.${lvl} 樹果S`);
      } else if (skName === '幫手獎勵') {
        skScore = 65;
        highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_hb', { lv: lvl }) : undefined) ?? `Lv.${lvl} 幫手獎勵`);
      } else if (skName === '食材機率提升M') {
        skScore = specialty === '食材' ? 85 : 20;
        if (specialty === '食材') highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_ing_m', { lv: lvl }) : undefined) ?? `Lv.${lvl} 食材機率M`);
      } else if (skName === '食材機率提升S') {
        skScore = specialty === '食材' ? 45 : 10;
      } else if (skName === '技能機率提升M') {
        skScore = specialty === '技能' ? 85 : 20;
        if (specialty === '技能') highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_skill_m', { lv: lvl }) : undefined) ?? `Lv.${lvl} 技能機率M`);
      } else if (skName === '技能機率提升S') {
        skScore = specialty === '技能' ? 45 : 10;
      } else if (skName === '技能等級提升M') {
        skScore = specialty === '技能' ? 60 : 15;
        if (specialty === '技能') highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_skill_lvl_m', { lv: lvl }) : undefined) ?? `Lv.${lvl} 技能等級M`);
      } else if (skName === '技能等級提升S') {
        skScore = specialty === '技能' ? 30 : 10;
      } else if (skName === '幫忙速度M') {
        skScore = 50;
        highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_speed_m', { lv: lvl }) : undefined) ?? `Lv.${lvl} 幫忙速度M`);
      } else if (skName === '幫忙速度S') {
        skScore = 25;
      } else if (skName === '持有上限提升L') {
        skScore = specialty === '食材' ? 40 : 20;
      } else if (skName === '持有上限提升M') {
        skScore = specialty === '食材' ? 26 : 14;
      } else if (skName === '持有上限提升S') {
        skScore = specialty === '食材' ? 14 : 7;
      } else if (skName === '睡眠EXP獎勵' || skName === '活力回復獎勵') {
        skScore = 18;
      } else {
        skScore = 8;
      }

      score += skScore * w;
    });

    // 睡飽飽獎章加成 (Good-Night Ribbon Bonus)
    const ribbonLvl = parseInt(pkm.ribbon, 10) || 0;
    if (ribbonLvl > 0) {
      const remainingEvos = typeof window !== 'undefined' && window.AppraisalLab && typeof window.AppraisalLab.getRemainingEvolutions === 'function'
        ? window.AppraisalLab.getRemainingEvolutions(base)
        : 1;
      const ribbonBonus = typeof window !== 'undefined' && window.AppraisalLab && typeof window.AppraisalLab.getRibbonBonus === 'function'
        ? window.AppraisalLab.getRibbonBonus(ribbonLvl, remainingEvos)
        : { carry: 8, speedDiscount: 0.12 };
      
      if (ribbonBonus.speedDiscount > 0) {
        const pct = Math.round(ribbonBonus.speedDiscount * 100);
        score += Math.round(ribbonBonus.speedDiscount * 25);
        highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_ribbon_speed', { pct }) : undefined) ?? `獎章幫速 -${pct}%`);
      } else {
        score += ribbonBonus.carry * 0.8;
        highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_ribbon_carry', { carry: ribbonBonus.carry }) : undefined) ?? `獎章持有 +${ribbonBonus.carry}`);
      }
    }

    if (isMint) {
      highlights.push((typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_hl_cleanse_mint') : undefined) ?? '使用淨白薄荷消除個性效果');
    }

    // 3. 正規化至 PR 百分位數 [50 ~ 100] (及格線以上個體)
    const minPassBenchmark = 10;
    const maxBenchmark = 75;
    let pr = 50 + Math.round(((score - minPassBenchmark) / (maxBenchmark - minPassBenchmark)) * 50);
    pr = Math.min(100, Math.max(50, pr));

    // 評級判定
    let tier = 'A';
    let tierBadgeClass = 'pr-tier-a';

    if (pr >= 90) {
      tier = 'S+';
      tierBadgeClass = 'pr-tier-splus';
    } else if (pr >= 75) {
      tier = 'S';
      tierBadgeClass = 'pr-tier-s';
    }

    // 4. AppraisalLab 雙軌評分與升級里程碑整合 (Dual-Track Rating & Milestone Projection)
    let currentGrade = tier;
    let currentScore = pr;
    let potentialGrade = tier;
    let potentialScore = pr;
    let currentTierBadgeClass = tierBadgeClass;
    let potentialTierBadgeClass = tierBadgeClass;
    let milestones = [];
    let milestoneNote = '';

    const gradeToBadgeClass = {
      'SSS': 'pr-tier-sss',
      'SS': 'pr-tier-ss',
      'S': 'pr-tier-s',
      'A': 'pr-tier-a',
      'B': 'pr-tier-b',
      'C': 'pr-tier-c',
      'D': 'pr-tier-d'
    };

    let appResult = null;
    if (hasLab) {
      const currentLv = parseInt(pkm.level, 10) || 30;
      const subArr = pkm.subskills || [];
      const ingArr = [pkm.ing1, pkm.ing2, pkm.ing3].filter(Boolean);
      const ribLvl = parseInt(pkm.ribbon, 10) || 0;
      const skLvl = getEffectiveSkillLevel(pkm, base);
      appResult = lab.evaluatePokemon(base, currentLv, pkm.nature, subArr, ingArr, ribLvl, skLvl, isMint);
      if (appResult) {
        currentGrade = (appResult.current && appResult.current.grade) || appResult.grade;
        currentScore = (appResult.current && appResult.current.compositeScore) || appResult.compositeScore;
        potentialGrade = (appResult.potential && appResult.potential.grade) || appResult.grade;
        potentialScore = (appResult.potential && appResult.potential.compositeScore) || appResult.compositeScore;
        currentTierBadgeClass = gradeToBadgeClass[currentGrade] || 'pr-tier-b';
        potentialTierBadgeClass = gradeToBadgeClass[potentialGrade] || 'pr-tier-b';
        milestones = appResult.milestones || [];
        if (milestones.length > 0) {
          milestoneNote = milestones[0].text;
        }
      }
    }

    let summaryNote = '';
    if (appResult && (appResult.intelligentSummary || appResult.summaryNote)) {
      summaryNote = appResult.intelligentSummary || appResult.summaryNote;
    } else if (milestoneNote) {
      summaryNote = milestoneNote;
    } else if (highlights.length > 0) {
      summaryNote = highlights.slice(0, 3).join(' · ');
    } else {
      summaryNote = (typeof window !== 'undefined' ? window.I18N?.t?.('box.pr_solid_starter') : undefined) ?? '及格主力，基礎能力扎實';
    }

    const finalRes = {
      pr,
      tier,
      tierBadgeClass,
      currentGrade,
      currentScore,
      potentialGrade,
      potentialScore,
      currentTierBadgeClass,
      potentialTierBadgeClass,
      milestones,
      milestoneNote,
      summaryNote,
      highlights,
      score: Math.round(score * 10) / 10
    };
    if (_boxPrCacheCount > 2500) {
      for (const k in _boxPrCache) delete _boxPrCache[k];
      _boxPrCacheCount = 0;
    }
    _boxPrCache[prCacheKey] = finalRes;
    _boxPrCacheCount++;
    return finalRes;
  }

  /* ─── 渲染倉庫清單 ─────────────────────────────────────── */
  function getFilteredBox() {
    const typeToBerry = getTypeToBerry();
    const q = currentSearch ? currentSearch.toLowerCase().trim() : '';

    return userBox.filter(p => {
      const base = findPokemonBase(p.pokemonId || p.name);
      const pType = (base && base.type) || p.type || '';
      const pSpec = (base && base.specialty) || p.specialty || '';

      if (selectedType !== 'ALL' && pType !== selectedType) return false;
      if (selectedSpecialty !== 'ALL' && pSpec !== selectedSpecialty) return false;

      // 1. 專長類型多選篩選
      if (boxSelectedSpecialties.size > 0) {
        const isMewAll = pSpec === '全部' || pSpec === 'ALL';
        if (!isMewAll && !boxSelectedSpecialties.has(pSpec)) return false;
      }

      // 2. 僅最終進化篩選
      if (boxOnlyFinal) {
        const isFinal = (typeof isFinalEvolution === 'function')
          ? (isFinalEvolution(base) || isFinalEvolution(p))
          : ((base && (base.is_final === '〇' || base.is_final === 'O' || base.is_final === 'o' || base.is_final === true || base.is_final === '1')) ||
            p.is_final === true || p.is_final === '〇');
        if (!isFinal) return false;
      }

      // 3. 樹果細節篩選 (多選)
      if (boxSelectedBerries.size > 0) {
        const berryName = typeToBerry[pType];
        if (!berryName || !boxSelectedBerries.has(berryName)) return false;
      }

      // 4. 食材細節篩選 (若開啟「僅初始食材」則只比對 Lv.1 食材，否則比對該寶可夢擁有的任何食材)
      if (boxSelectedIngredients.size > 0) {
        const initialIng = p.ing1 || (Array.isArray(p.ingredients) && p.ingredients[0] && (p.ingredients[0].name || p.ingredients[0])) ||
          (base && base.ingredients && base.ingredients[0] && base.ingredients[0].name) || '';

        if (boxOnlyInitialIng) {
          if (!initialIng || !boxSelectedIngredients.has(initialIng)) return false;
        } else {
          const itemIngs = [];
          if (p.ing1) itemIngs.push(p.ing1);
          if (p.ing2) itemIngs.push(p.ing2);
          if (p.ing3) itemIngs.push(p.ing3);
          if (itemIngs.length === 0 && Array.isArray(p.ingredients)) {
            p.ingredients.forEach(i => {
              const name = (typeof i === 'object' && i) ? i.name : i;
              if (name) itemIngs.push(name);
            });
          }
          if (itemIngs.length === 0 && base && Array.isArray(base.ingredients)) {
            base.ingredients.forEach(i => {
              const name = (typeof i === 'object' && i) ? i.name : i;
              if (name) itemIngs.push(name);
            });
          }
          const hasIng = itemIngs.some(ing => boxSelectedIngredients.has(ing));
          if (!hasIng) return false;
        }
      }

      // 5. 技能細節篩選 (多選，支援基礎技能與複合技能自動關聯)
      if (boxSelectedSkills.size > 0) {
        const mainSkill = p.main_skill || (base && base.main_skill) || '';
        let hasMatchedSkill = false;
        for (const targetSkill of boxSelectedSkills) {
          if (checkMatchesSkill(mainSkill, targetSkill)) {
            hasMatchedSkill = true;
            break;
          }
        }
        if (!hasMatchedSkill) return false;
      }

      // 5.5. 快速標籤篩選 (Quick Filter Chips: Shiny, Ribbon, Key Subskills)
      if (typeof boxShinyOnly !== 'undefined' && boxShinyOnly) {
        const isShinyPkm = !!(p.shiny || p.isShiny || p.is_shiny);
        if (!isShinyPkm) return false;
      }
      if (typeof boxRibbonOnly !== 'undefined' && boxRibbonOnly) {
        const ribVal = parseInt(p.ribbon, 10) || 0;
        if (ribVal < 1) return false;
      }
      if (typeof boxSelectedKeySubskills !== 'undefined' && boxSelectedKeySubskills && boxSelectedKeySubskills.size > 0) {
        const pSubs = p.subskills || [];
        for (const reqSk of boxSelectedKeySubskills) {
          const hasMatch = pSubs.some(s => {
            if (!s) return false;
            if (s === reqSk) return true;
            if (typeof SUBSKILLS_DATA !== 'undefined' && Array.isArray(SUBSKILLS_DATA)) {
              const found = SUBSKILLS_DATA.find(item => item.name === reqSk);
              if (found && (s === found.name || s === found.name_en)) return true;
            }
            return false;
          });
          if (!hasMatch) return false;
        }
      }

      // 6. 搜尋文字 (中/英/暱稱/性格/副技能/圖鑑編號)
      if (q) {
        const nameCN = (p.name || (base && base.name_cn) || '').toLowerCase();
        const nameEN = ((base && base.name_en) || '').toLowerCase();
        const nickname = (p.nickname || '').toLowerCase();
        const natureName = (p.nature || '').toLowerCase();
        const subskillStr = (p.subskills || []).join(' ').toLowerCase();
        const dexNo = String(p.pokemonId || (base && base.id) || (base && base.formatted_no) || '').toLowerCase();

        if (!nameCN.includes(q) && !nameEN.includes(q) && !nickname.includes(q) && !natureName.includes(q) && !subskillStr.includes(q) && !dexNo.includes(q)) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      const getPkmDexId = (p) => {
        if (!p) return 9999999;
        const base = findPokemonBase(p.pokemonId || p.name);
        const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                   (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
        if (gc && typeof gc.getOfficialPokemonDexOrder === 'function') {
          if (base) return gc.getOfficialPokemonDexOrder(base);
          return gc.getOfficialPokemonDexOrder({ id: p.pokemonId, formatted_no: p.pokemonId, name_cn: p.name });
        }
        const fallbackMap = {
          9001: 2501, 9002: 2502, 9003: 2503, 9007: 2503, 9008: 44701,
          7006: 3701, 7007: 3801, 7013: 5801, 7014: 5901, 7045: 5801, 7046: 5901,
          9004: 13301, 9005: 13302, 7054: 19401, 9006: 36301, 8001: 84901
        };
        const raw = base
          ? parseInt(base.formatted_no || base.id, 10)
          : parseInt(p.pokemonId, 10);
        if (!isNaN(raw)) {
          if (Object.prototype.hasOwnProperty.call(fallbackMap, raw)) return fallbackMap[raw];
          return raw * 100;
        }
        return 9999999;
      };

      const getPkmName = (p) => {
        if (!p) return '';
        if (p.nickname) return p.nickname;
        const base = findPokemonBase(p.pokemonId || p.name);
        if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function') {
          return base ? window.I18N.getPokemonName(base) : window.I18N.getPokemonName(p.name || '');
        }
        return (base ? (base.name_cn || base.name_en) : p.name) || '';
      };

      const getPkmSpecialty = (p) => {
        if (!p) return '';
        const base = findPokemonBase(p.pokemonId || p.name);
        return (base && base.specialty) || p.specialty || '';
      };

      const getPkmBerry = (p) => {
        if (!p) return '';
        const base = findPokemonBase(p.pokemonId || p.name);
        const berry = (window.getPokemonBerry && base) ? window.getPokemonBerry(base) : (base && base.berry ? base.berry : null);
        return (berry && berry.name) || '';
      };

      const getPkmIng = (p, slotIdx) => {
        if (!p) return '';
        const slotKey = slotIdx === 0 ? 'ing1' : slotIdx === 1 ? 'ing2' : 'ing3';
        if (p[slotKey]) return p[slotKey];
        if (Array.isArray(p.ingredients) && p.ingredients[slotIdx]) {
          const item = p.ingredients[slotIdx];
          return (item && item.name) ? item.name : (typeof item === 'string' ? item : '');
        }
        const base = findPokemonBase(p.pokemonId || p.name);
        const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                   (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
        if (slotIdx > 0 && base && gc && typeof gc.isMythicalVariableIngredientPokemon === 'function' && gc.isMythicalVariableIngredientPokemon(base)) {
          return '';
        }
        if (base && Array.isArray(base.ingredients) && base.ingredients[slotIdx]) {
          return base.ingredients[slotIdx].name || '';
        }
        return '';
      };

      if (sortBy === 'level-desc') {
        const diff = (b.level || 1) - (a.level || 1);
        if (diff !== 0) return diff;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'level-asc') {
        const diff = (a.level || 1) - (b.level || 1);
        if (diff !== 0) return diff;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'id-desc' || sortBy === 'dex-desc' || sortBy === 'no-desc') {
        const idA = getPkmDexId(a);
        const idB = getPkmDexId(b);
        if (idA !== idB) return idB - idA;
        return (b.level || 1) - (a.level || 1);
      }
      if (sortBy === 'created-asc') {
        const diff = (a.createdAt || 0) - (b.createdAt || 0);
        if (diff !== 0) return diff;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'created-desc') {
        const diff = (b.createdAt || 0) - (a.createdAt || 0);
        if (diff !== 0) return diff;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'name-asc' || sortBy === 'name-desc') {
        const mul = sortBy === 'name-desc' ? -1 : 1;
        const cmp = getPkmName(a).localeCompare(getPkmName(b), (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW');
        if (cmp !== 0) return cmp * mul;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'specialty-asc' || sortBy === 'specialty-desc') {
        const mul = sortBy === 'specialty-desc' ? -1 : 1;
        const cmp = getPkmSpecialty(a).localeCompare(getPkmSpecialty(b), (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW');
        if (cmp !== 0) return cmp * mul;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'berry-asc' || sortBy === 'berry-desc') {
        const mul = sortBy === 'berry-desc' ? -1 : 1;
        const cmp = getPkmBerry(a).localeCompare(getPkmBerry(b), (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW');
        if (cmp !== 0) return cmp * mul;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'ing1-asc' || sortBy === 'ing1-desc') {
        const mul = sortBy === 'ing1-desc' ? -1 : 1;
        const cmp = getPkmIng(a, 0).localeCompare(getPkmIng(b, 0), (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW');
        if (cmp !== 0) return cmp * mul;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'ing2-asc' || sortBy === 'ing2-desc') {
        const mul = sortBy === 'ing2-desc' ? -1 : 1;
        const cmp = getPkmIng(a, 1).localeCompare(getPkmIng(b, 1), (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW');
        if (cmp !== 0) return cmp * mul;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      if (sortBy === 'ing3-asc' || sortBy === 'ing3-desc') {
        const mul = sortBy === 'ing3-desc' ? -1 : 1;
        const cmp = getPkmIng(a, 2).localeCompare(getPkmIng(b, 2), (typeof window !== 'undefined' && window.I18N?.getDateLocale?.()) || 'zh-TW');
        if (cmp !== 0) return cmp * mul;
        return getPkmDexId(a) - getPkmDexId(b);
      }
      // Default: 'id-asc' / 'dex-asc' (編號由低到高)
      const idA = getPkmDexId(a);
      const idB = getPkmDexId(b);
      if (idA !== idB) return idA - idB;
      return (b.level || 1) - (a.level || 1);
    });
  }

  let boxUserForcedGuideVisible = false;

  function syncBoxVisibility() {
    if (typeof document === 'undefined') return;
    const hasItems = userBox && userBox.length > 0;
    const dropzone = document.getElementById('box-dropzone');
    const guideCard = document.getElementById('box-screenshot-guide-card');
    const boxPanel = (typeof document.getElementById === 'function') ? (document.getElementById('panel-box') || document.getElementById('view-box')) : null;
    let searchFilterRow = null;
    let toolbarControlRow = null;
    if (boxPanel && typeof boxPanel.querySelector === 'function') {
      searchFilterRow = boxPanel.querySelector('.search-filter-row');
      toolbarControlRow = boxPanel.querySelector('.box-toolbar-control-row');
    } else if (typeof document.querySelector === 'function') {
      searchFilterRow = document.querySelector('#panel-box .search-filter-row, #view-box .search-filter-row') || document.querySelector('.search-filter-row');
      toolbarControlRow = document.querySelector('#panel-box .box-toolbar-control-row, #view-box .box-toolbar-control-row') || document.querySelector('.box-toolbar-control-row');
    }
    const toggleGuideBtn = document.getElementById('box-toggle-guide-btn');

    // On desktop, dropzone is div.box-dropzone; on mobile H5, it is button.box-fab-scan
    const isDesktopDropzone = dropzone && !dropzone.classList.contains('box-fab-btn');

    if (hasItems) {
      const showGuide = boxUserForcedGuideVisible;
      if (isDesktopDropzone) {
        dropzone.style.display = showGuide ? '' : 'none';
      }
      if (guideCard) {
        guideCard.style.display = showGuide ? '' : 'none';
      }
      if (toggleGuideBtn) {
        toggleGuideBtn.style.display = '';
        toggleGuideBtn.textContent = showGuide
          ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_hide_guide') : undefined) ?? '收合指引')
          : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_show_guide') : undefined) ?? '截圖拖曳與指引');
      }
      if (searchFilterRow) searchFilterRow.style.display = '';
      if (toolbarControlRow) toolbarControlRow.style.display = '';
    } else {
      boxUserForcedGuideVisible = false;
      if (isDesktopDropzone) {
        dropzone.style.display = '';
      }
      if (guideCard) {
        guideCard.style.display = '';
      }
      if (toggleGuideBtn) {
        toggleGuideBtn.style.display = 'none';
      }
      if (searchFilterRow) searchFilterRow.style.display = 'none';
      if (toolbarControlRow) toolbarControlRow.style.display = 'none';
    }
  }

  function renderBox() {

    if (typeof document === 'undefined') return;
    if (userBox.length === 0) {
      try {
        const st = getBoxStorage();
        const raw = st ? st.getItem(STORAGE_KEY) : null;
        if (raw && raw.length > 2) {
          loadUserBox();
        }
      } catch (e) {}
    }
    const _curBoxLang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') ? window.I18N.getLanguage() : 'zh-TW';
    const _boxFilterContentSig = _computeBoxFilterContentSig(userBox);
    const _filterUiSig = `${_curBoxLang}|${userBox.length}|${_boxFilterContentSig}|${Array.from(boxSelectedSpecialties).join(',')}|${Array.from(boxSelectedBerries).join(',')}|${Array.from(boxSelectedIngredients).join(',')}|${Array.from(boxSelectedSkills).join(',')}|${typeof boxShinyOnly !== 'undefined' && boxShinyOnly ? 1 : 0}|${typeof boxRibbonOnly !== 'undefined' && boxRibbonOnly ? 1 : 0}|${typeof boxSelectedKeySubskills !== 'undefined' && boxSelectedKeySubskills ? Array.from(boxSelectedKeySubskills).join(',') : ''}`;
    if (_lastBoxFilterUiSig !== _filterUiSig) {
      _lastBoxFilterUiSig = _filterUiSig;
      if (typeof renderBoxSpecialtyButtons === 'function') renderBoxSpecialtyButtons();
      if (typeof renderBoxBerryButtons === 'function') renderBoxBerryButtons();
      if (typeof renderBoxIngredientButtons === 'function') renderBoxIngredientButtons();
      if (typeof renderBoxSkillButtons === 'function') renderBoxSkillButtons();
      if (typeof renderBoxQuickFilterChips === 'function') renderBoxQuickFilterChips();
    }
    const boxHandle = document.getElementById('box-sidebar-bookmark-handle');
    const boxSidebar = document.getElementById('box-filter-sidebar');
    if (boxHandle && boxSidebar) {
      const isCollapsed = boxSidebar.classList.contains('collapsed');
      boxHandle.title = isCollapsed
        ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_expand_sidebar') : undefined) ?? '展開篩選側邊欄')
        : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_collapse_sidebar') : undefined) ?? '收合篩選側邊欄');
    }
    syncBoxVisibility();
    updateBoxActiveFilterBadge();
    const container = document.getElementById('box-content-area');
    if (!container) return;

    try {
      const filtered = getFilteredBox();

      if (filtered.length === 0) {
        if (userBox.length === 0) {
          container.innerHTML = `
            <div class="box-simple-empty-state">
              <p class="box-simple-empty-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_empty_title') : undefined) ?? '目前尚未登錄任何寶可夢'}</p>
              <p class="box-simple-empty-hint">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_empty_hint') : undefined) ?? '請點擊右下角的「截圖辨識」或「手動新增」按鈕開始建立你的幫手隊伍！'}</p>
            </div>
          `;
        } else {
          container.innerHTML = `
            <div class="box-simple-empty-state">
              <p class="box-simple-empty-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_no_match_title') : undefined) ?? '查無符合條件的寶可夢'}</p>
              <p class="box-simple-empty-hint">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_no_match_hint') : undefined) ?? '請嘗試更換搜尋關鍵字或清空篩選條件。'}</p>
            </div>
          `;
        }
        return;
      }

      const isMobileH5 = typeof document !== 'undefined' && (!!document.querySelector('.mobile-h5-app') || (document.body && document.body.classList && typeof document.body.classList.contains === 'function' && document.body.classList.contains('mobile-h5-app')));
      if (isMobileH5 || boxViewMode === 'table') {
        renderBoxTable(filtered, container);
      } else {
        renderBoxGrid(filtered, container);
      }
      if (container.dataset) {
        container.dataset.boxRendered = '1';
        delete container.dataset.boxDirty;
      }
    } catch (err) {
      console.error('Error rendering Box:', err);
      if (typeof window.__renderInPlaceError === 'function') {
        window.__renderInPlaceError('box-content-area', (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_render_error') : undefined) ?? '寶可夢倉庫渲染異常', err);
      }
    }
  }

  const _boxIngMapCache = typeof WeakMap === 'function' ? new WeakMap() : null;
  let _lastBoxFilterUiSig = '';
  let _boxNatureMapCache = null;
  let _boxNatureMapLen = -1;
  let _boxSubskillMapCache = null;
  let _boxSubskillMapLen = -1;

  function _computeBoxFilterContentSig(list) {
    if (!Array.isArray(list) || list.length === 0) return '0';
    let shinyCnt = 0;
    let ribbonCnt = 0;
    let hash = list.length;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (!p) continue;
      if (p.isShiny || p.shiny || p.is_shiny) shinyCnt++;
      if (parseInt(p.ribbon, 10) > 0) ribbonCnt++;
      const s = `${p.pokemonId || p.name || ''}:${p.specialty || ''}:${p.type || ''}:${p.main_skill || ''}:${p.ing1 || ''}:${p.ing2 || ''}:${p.ing3 || ''}:${Array.isArray(p.subskills) ? p.subskills.join('.') : ''}`;
      for (let j = 0; j < s.length; j++) {
        hash = ((hash << 5) - hash + s.charCodeAt(j)) | 0;
      }
    }
    return `${shinyCnt}:${ribbonCnt}:${hash}`;
  }

  function _getBoxItemDataSig(p) {
    if (!p || typeof p !== 'object') return '';
    return [
      p.uid || p.id || '',
      p.pokemonId || p.pkmId || '',
      p.name || '',
      p.nickname || '',
      p.level || 1,
      p.skillLevel || p.mainSkillLevel || p.main_skill_level || 1,
      p.nature || '',
      p.cleanseMint || p.mint ? 1 : 0,
      p.ribbon || 0,
      p.isShiny || p.shiny || p.is_shiny ? 1 : 0,
      p.ing1 || '',
      p.ing2 || '',
      p.ing3 || '',
      Array.isArray(p.subskills) ? p.subskills.join('.') : '',
      p.specialty || '',
      p.type || '',
      p.main_skill || ''
    ].join('|');
  }

  function diffPokemonBoxes(prevList, nextList) {
    const prev = Array.isArray(prevList) ? prevList : [];
    const next = Array.isArray(nextList) ? nextList : [];
    const prevMap = new Map();
    for (let i = 0; i < prev.length; i++) {
      const item = prev[i];
      if (!item) continue;
      const uid = String(item.uid || item.id || i);
      prevMap.set(uid, { idx: i, sig: _getBoxItemDataSig(item) });
    }
    const added = [];
    const updated = [];
    const removed = [];
    const seenNext = new Set();
    let orderChanged = false;
    for (let i = 0; i < next.length; i++) {
      const item = next[i];
      if (!item) continue;
      const uid = String(item.uid || item.id || i);
      seenNext.add(uid);
      const old = prevMap.get(uid);
      const nextSig = _getBoxItemDataSig(item);
      if (!old) {
        added.push(uid);
      } else {
        if (old.sig !== nextSig) updated.push(uid);
        if (old.idx !== i) orderChanged = true;
      }
    }
    prevMap.forEach((_, uid) => {
      if (!seenNext.has(uid)) removed.push(uid);
    });
    const changed = added.length > 0 || updated.length > 0 || removed.length > 0 || orderChanged || prev.length !== next.length;
    return { changed, added, updated, removed, orderChanged };
  }

  function _computeBoxItemRenderSig(p, prInfo, lang, showNo, isMobileH5) {
    return `${_getBoxItemDataSig(p)}#${prInfo ? (prInfo.pr || prInfo.score || 0) : 0}#${prInfo ? (prInfo.tierBadgeClass || '') : ''}#${lang}#${showNo ? 1 : 0}#${isMobileH5 ? 1 : 0}`;
  }

  function _parseSingleBoxNode(html, isTableRow) {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null;
    const host = document.createElement(isTableRow ? 'tbody' : 'div');
    host.innerHTML = html.trim();
    return host.firstElementChild || (host.children && host.children[0]) || null;
  }

  function _canPatchKeyedParent(parentEl) {
    return !!(
      parentEl &&
      typeof document !== 'undefined' &&
      typeof document.createElement === 'function' &&
      typeof parentEl.replaceChild === 'function' &&
      typeof parentEl.insertBefore === 'function' &&
      typeof parentEl.removeChild === 'function' &&
      parentEl.children
    );
  }

  function _patchKeyedBoxContainer(parentEl, items, sigs, buildHtmlFn, isTableRow) {
    if (!_canPatchKeyedParent(parentEl)) return false;
    const nextUidSet = new Set();
    for (let i = 0; i < items.length; i++) {
      const rawUid = items[i] && items[i].uid;
      if (rawUid === undefined || rawUid === null || rawUid === '') return false;
      const uid = String(rawUid);
      if (nextUidSet.has(uid)) return false;
      nextUidSet.add(uid);
    }

    const existingByUid = new Map();
    const curChildren = Array.from(parentEl.children);
    for (let i = 0; i < curChildren.length; i++) {
      const el = curChildren[i];
      const uid = el && typeof el.getAttribute === 'function' ? el.getAttribute('data-uid') : null;
      if (!uid || !nextUidSet.has(uid) || existingByUid.has(uid)) {
        parentEl.removeChild(el);
      } else {
        existingByUid.set(uid, el);
      }
    }

    // Patch changed items in-place, insert new items, and leave unchanged DOM nodes untouched
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const uid = String(item.uid);
      const sig = sigs[i];
      let node = existingByUid.get(uid);
      if (node) {
        const curSig = (node.dataset && node.dataset.boxSig) || (typeof node.getAttribute === 'function' ? node.getAttribute('data-box-sig') : '');
        if (curSig !== sig) {
          const fresh = _parseSingleBoxNode(buildHtmlFn(item, i, sig), isTableRow);
          if (!fresh) return false;
          if (fresh.dataset) fresh.dataset.boxSig = sig;
          parentEl.replaceChild(fresh, node);
          existingByUid.set(uid, fresh);
          node = fresh;
        }
      } else {
        const created = _parseSingleBoxNode(buildHtmlFn(item, i, sig), isTableRow);
        if (!created) return false;
        if (created.dataset) created.dataset.boxSig = sig;
        const refNode = parentEl.children[i] || null;
        parentEl.insertBefore(created, refNode);
        existingByUid.set(uid, created);
        continue;
      }

      const currentAtIdx = parentEl.children[i] || null;
      if (currentAtIdx !== node) {
        parentEl.insertBefore(node, currentAtIdx);
      }
    }
    return true;
  }

  function _getBoxNature(name) {
    if (!name || !Array.isArray(NATURE_DATA)) return null;
    if (!_boxNatureMapCache || _boxNatureMapLen !== NATURE_DATA.length) {
      _boxNatureMapCache = new Map();
      for (let i = 0; i < NATURE_DATA.length; i++) {
        if (NATURE_DATA[i]) _boxNatureMapCache.set(NATURE_DATA[i].name, NATURE_DATA[i]);
      }
      _boxNatureMapLen = NATURE_DATA.length;
    }
    return _boxNatureMapCache.get(name) || null;
  }

  function _getBoxSubskill(name) {
    if (!name || !Array.isArray(SUBSKILLS_DATA)) return null;
    if (!_boxSubskillMapCache || _boxSubskillMapLen !== SUBSKILLS_DATA.length) {
      _boxSubskillMapCache = new Map();
      for (let i = 0; i < SUBSKILLS_DATA.length; i++) {
        if (SUBSKILLS_DATA[i]) _boxSubskillMapCache.set(SUBSKILLS_DATA[i].name, SUBSKILLS_DATA[i]);
      }
      _boxSubskillMapLen = SUBSKILLS_DATA.length;
    }
    return _boxSubskillMapCache.get(name) || null;
  }

  function getIngCountFromBase(basePkm, slotIdx, ingName) {
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    if (gc && typeof gc.getMythicalIngredientCount === 'function' && basePkm && ingName) {
      const mythicalCount = gc.getMythicalIngredientCount(basePkm, slotIdx, ingName);
      if (typeof mythicalCount === 'number' && mythicalCount > 0) return mythicalCount;
    }
    if (!basePkm || !basePkm.ingredients) {
      return slotIdx === 0 ? 1 : (slotIdx === 1 ? 2 : 4);
    }
    let found = null;
    if (_boxIngMapCache && Array.isArray(basePkm.ingredients)) {
      let cached = _boxIngMapCache.get(basePkm.ingredients);
      if (!cached || cached.len !== basePkm.ingredients.length) {
        const map = new Map();
        for (let i = 0; i < basePkm.ingredients.length; i++) {
          const ig = basePkm.ingredients[i];
          if (ig && ig.name && !map.has(ig.name)) map.set(ig.name, ig);
        }
        cached = { len: basePkm.ingredients.length, map };
        _boxIngMapCache.set(basePkm.ingredients, cached);
      }
      found = cached.map.get(ingName) || null;
    } else {
      found = basePkm.ingredients.find(ig => ig.name === ingName);
    }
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

  function renderBoxCardIngSlot(ingName, arg2, arg3, arg4, arg5) {
    let basePkm = arg2;
    let slotIdx = 0;
    let currentLv = undefined;

    if (typeof arg2 === 'string' && typeof arg3 === 'object') {
      basePkm = arg3;
      slotIdx = typeof arg4 === 'number' ? arg4 : 0;
      currentLv = typeof arg5 === 'number' ? arg5 : undefined;
    } else if (typeof arg3 === 'number') {
      basePkm = arg2;
      slotIdx = arg3;
      currentLv = typeof arg4 === 'number' ? arg4 : undefined;
    } else if (typeof arg2 === 'object' && typeof arg3 === 'undefined') {
      basePkm = arg2;
      slotIdx = 0;
    }

    const unlockLv = slotIdx === 0 ? 1 : (slotIdx === 1 ? 30 : 60);
    const isUnlocked = currentLv === undefined || currentLv >= unlockLv;
    const lockClass = !isUnlocked ? ' ing-locked' : '';

    if (!ingName || ingName === '--') {
      return `
        <div class="box-ing-chip is-empty${lockClass}">
          <span class="box-ing-chip-empty">--</span>
        </div>
      `;
    }
    const displayName = (typeof window !== 'undefined' ? window.I18N?.getIngredientName?.(ingName) : undefined) ?? ingName;
    const iconUrl = (window.I18N && typeof window.I18N.getIngredientIcon === 'function') 
      ? window.I18N.getIngredientIcon(ingName) 
      : '';
    const count = getIngCountFromBase(basePkm, slotIdx, ingName);
    const lockTitleSuffix = !isUnlocked ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_ing_locked_suffix') : undefined) ?? ' (未開放)') : '';

    return `
      <div class="box-ing-chip${lockClass}" title="${escapeHtml(displayName)}${lockTitleSuffix}">
        ${iconUrl ? `<img src="${iconUrl}" class="box-ing-chip-icon" width="20" height="20" alt="${escapeHtml(displayName)}" loading="lazy" decoding="async">` : ''}
      </div>
    `;
  }

  function renderBoxTableIngCell(ingName, basePkm, slotIdx, currentLv) {
    const unlockLv = slotIdx === 0 ? 1 : (slotIdx === 1 ? 30 : 60);
    const isUnlocked = currentLv === undefined || currentLv >= unlockLv;
    const lockClass = !isUnlocked ? ' ing-locked' : '';

    if (!ingName || ingName === '--') {
      return `<td><span class="text-muted box-table-ing-empty${lockClass}">--</span></td>`;
    }
    const displayName = (typeof window !== 'undefined' ? window.I18N?.getIngredientName?.(ingName) : undefined) ?? ingName;
    const iconUrl = (window.I18N && typeof window.I18N.getIngredientIcon === 'function') 
      ? window.I18N.getIngredientIcon(ingName) 
      : '';
    const count = getIngCountFromBase(basePkm, slotIdx, ingName);
    const lockTitleSuffix = !isUnlocked ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_ing_locked_suffix') : undefined) ?? ' (未開放)') : '';

    return `
      <td class="td-ing" title="${escapeHtml(displayName)}${lockTitleSuffix}">
        <div class="ing-cell${lockClass}">
          ${iconUrl ? `<img src="${iconUrl}" class="ing-icon" width="22" height="22" alt="${escapeHtml(displayName)}" loading="lazy" decoding="async">` : ''}
        </div>
      </td>
    `;
  }

  function stripHtml(str) {
    if (!str) return '';
    return String(str).replace(/<[^>]+>/g, '').trim();
  }

  function resolveBoxPokemonIcon(base, p) {
    let raw = '';
    if (base && typeof window !== 'undefined' && typeof window.getItemIcon === 'function') {
      raw = window.getItemIcon(base) || '';
    }
    if (!raw && base) {
      raw = base.icon_url || base.icon || '';
    }
    if (!raw && p && (p.pokemonId || p.id)) {
      const pid = String(p.pokemonId || p.id).trim();
      if (/^\d+$/.test(pid)) {
        raw = `https://www.serebii.net/pokemonsleep/pokemon/icon/${pid.padStart(3, '0')}.png`;
      }
    }
    if (raw && typeof window !== 'undefined') {
      if (typeof window.resolveLocalAssetUrl === 'function') {
        raw = window.resolveLocalAssetUrl(raw) || raw;
      } else if (typeof window.mapExternalToLocalAsset === 'function') {
        raw = window.mapExternalToLocalAsset(raw) || raw;
      }
    }
    return raw;
  }

  function _buildBoxCardHtml(p, idx, itemSig) {
    const loadAttr = idx < 10 ? 'eager' : 'lazy';
    const base = findPokemonBase(p.pokemonId || p.name);
    const iconUrl = resolveBoxPokemonIcon(base, p);
    const natureObj = _getBoxNature(p.nature);
    const prInfo = calculatePokemonPR(p, base);
    const unknownLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_unknown') : undefined) ?? '未知';
    const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
      ? (base ? window.I18N.getPokemonName(base) : (p.name ? window.I18N.getPokemonName(p.name) : unknownLabel))
      : (p.name || (base ? (base.name_cn || base.name_en) : unknownLabel));
    const specName = window.I18N ? window.I18N.getSpecialtyName((base && base.specialty) || p.specialty || '--') : ((base && base.specialty) || p.specialty || '--');
    let specClass = 'spec-ingredient';
    const rawSpec = (base && base.specialty) || p.specialty || '';
    if (rawSpec.includes('樹果') || rawSpec === 'Berries') {
      specClass = 'spec-berry';
    } else if (rawSpec.includes('技能') || rawSpec === 'Skills') {
      specClass = 'spec-skill';
    } else if (rawSpec.includes('全能') || rawSpec.includes('全部') || rawSpec === 'All-Rounder' || rawSpec.toLowerCase() === 'all') {
      specClass = 'spec-all';
    }
    const natureDisplayName = window.I18N ? window.I18N.getNatureName(p.nature) : p.nature;
    const berry = (window.getPokemonBerry && base) ? window.getPokemonBerry(base) : (base && base.berry ? base.berry : null);
    const berryName = berry ? (window.I18N ? window.I18N.getBerryName(berry.name) : (berry.name || '--')) : '';

    return `
      <div class="box-card" data-uid="${p.uid}" data-box-sig="${escapeHtml(itemSig || '')}" title="${escapeHtml(stripHtml(prInfo.summaryNote || ''))}">
        <div class="box-card-header">
          <div class="box-card-img-wrap">
            ${iconUrl ? `<img src="${iconUrl}" width="40" height="40" alt="${escapeHtml(pkmDisplayName)}" class="box-card-icon" loading="${loadAttr}" decoding="async" onerror="if(typeof handlePokemonIconError==='function'){handlePokemonIconError(this)}">` : ''}
          </div>
          <div class="box-card-info">
            <div class="box-card-name-row">
              ${boxShowNo ? `<span class="box-card-dex-no">No.${base ? (base.formatted_no || base.id) : (p.pokemonId || '')}</span>` : ''}
              <span class="box-card-name">${escapeHtml(pkmDisplayName)}</span>
              <span class="box-card-level">Lv.${p.level || 1}</span>
              <span class="box-pr-badge ${prInfo.tierBadgeClass || 'pr-tier-b'}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_pr_score_title', { score: prInfo.pr || prInfo.score }) : undefined) ?? ('PR 潛力評分: ' + (prInfo.pr || prInfo.score) + '%')}">PR ${prInfo.pr || prInfo.score}</span>
              <div class="box-card-actions">
                <button type="button" class="box-action-btn btn-appraise" data-uid="${p.uid}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_appraisal_report_long') : undefined) ?? '深度診斷報告書與六維雷達圖'}">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                </button>
                <button type="button" class="box-action-btn btn-edit" data-uid="${p.uid}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_edit_pokemon') : undefined) ?? '編輯寶可夢'}">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
                <button type="button" class="box-action-btn btn-delete" data-uid="${p.uid}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_delete_pokemon') : undefined) ?? '刪除寶可夢'}">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
            ${p.nickname ? `<div class="box-card-nickname">${escapeHtml(p.nickname)}</div>` : ''}
            <div class="box-card-tags">
              <div class="box-card-tags-left">
                ${(p.shiny || p.isShiny || p.is_shiny) ? `
                  <span class="box-shiny-tag" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_shiny_pokemon') : undefined) ?? '異色寶可夢'}">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_shiny_tag') : undefined) ?? '異色'}</span>
                ` : ''}
                ${berry && berry.icon ? `
                <span class="pkm-berry-icon-wrapper" title="${berryName}">
                  <img src="${typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(berry.icon) : berry.icon}" width="18" height="18" alt="${berryName}" class="box-card-berry-icon" loading="${loadAttr}" decoding="async">
                </span>` : ''}
                ${(window.I18N && window.I18N.getSpecialtyIconHtml) ? window.I18N.getSpecialtyIconHtml(base ? base.specialty : p.specialty, 18) : `<span class="box-spec-tag ${specClass}">${specName}</span>`}
                ${p.ribbon ? `
                  <span class="box-ribbon-tag" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_ribbon_tier_title', { tier: p.ribbon }) : undefined) ?? '睡飽飽獎章'}">
                    <img src="${(typeof window !== 'undefined' && window.__DATA_BASE_PATH__ ? window.__DATA_BASE_PATH__ : '')}assets/ribbons/ribbon_lv${p.ribbon}.webp" class="box-ribbon-icon" width="20" height="20" loading="lazy" decoding="async" alt="Ribbon" />
                  </span>
                ` : ''}
              </div>
              <div class="box-ing-parallel-row box-card-tags-ings">
                <div class="box-ing-chips-grid">
                  ${renderBoxCardIngSlot(p.ing1, base, 0, p.level || 1)}
                  ${renderBoxCardIngSlot(p.ing2, base, 1, p.level || 1)}
                  ${renderBoxCardIngSlot(p.ing3, base, 2, p.level || 1)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 性格與修正 (置於副技能上方，同一行精簡展示) -->
        <div class="box-card-nature-row">
          <div class="box-nature-single-row">
            <span class="box-nature-label">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_card_nature') : undefined) ?? '性格：'}</span>
            <span class="box-nature-name font-bold">${escapeHtml(natureDisplayName || ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_default_nature_hardy') : undefined) ?? '坦率'))}</span>
            ${(p.cleanseMint || p.mint) ? `
              <span class="box-nature-effects">
                <span class="nature-mint-tag" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_cleanse_mint_title') : undefined) ?? '使用淨白薄荷消除個性效果'}">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_cleanse_mint_tag') : undefined) ?? '使用淨白薄荷消除個性效果'}</span>
              </span>
            ` : (natureObj && natureObj.buff ? `
              <span class="box-nature-effects">
                ${natureObj.buff !== '無增減' ? `
                  <span class="nature-buff">▲▲ ${(typeof window !== 'undefined' ? window.I18N?.field?.(natureObj, 'buff') : undefined) ?? natureObj.buff}</span>
                  <span class="nature-debuff">▼▼ ${(typeof window !== 'undefined' ? window.I18N?.field?.(natureObj, 'debuff') : undefined) ?? natureObj.debuff}</span>
                ` : `<span class="nature-neutral">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_nature_neutral') : undefined) ?? '無修正'}</span>`}
              </span>
            ` : '')}
          </div>
        </div>

        <!-- 副技能清單 (2+2+1 遊戲同款排列，無前置等級標籤，按解鎖狀態呈現) -->
        <div class="box-card-section">
          <div class="box-section-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_subskills') : undefined) ?? '副技能組合'}</div>
          <div class="box-subskills-grid">
            ${[10, 25, 50, 70, 80].map((lv, i) => {
              const skName = (p.subskills || [])[i];
              const sk = _getBoxSubskill(skName);
              const tier = sk ? sk.tier : 'empty';
              const displaySkName = skName ? ((typeof window !== 'undefined' ? window.I18N?.getSubSkillName?.(skName) : undefined) ?? skName) : '--';
              const isUnlocked = (p.level || 1) >= lv;
              const lockClass = !isUnlocked ? 'subskill-locked' : '';
              const skTitleName = sk ? ((typeof window !== 'undefined' ? window.I18N?.getSubSkillName?.(sk.name) : undefined) ?? ((typeof window !== 'undefined' ? window.I18N?.field?.(sk, 'name') : undefined) ?? sk.name)) : '';
              const skTitleDesc = sk ? ((typeof window !== 'undefined' ? window.I18N?.field?.(sk, 'desc') : undefined) ?? sk.desc) : '';
              const lockSuffix = !isUnlocked ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_subskill_locked_suffix') : undefined) ?? '未解鎖') : '';
              const titleText = sk 
                ? `${skTitleName} (Lv.${lv}${lockSuffix}): ${skTitleDesc}`
                : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_subskill_slot_title', { slot: i + 1, lv }) : undefined) ?? `第 ${i + 1} 欄位 (Lv.${lv})`);
              return `
                <div class="box-subskill-pill subskill-${tier} ${lockClass}" title="${escapeHtml(titleText)}">
                  <span class="subskill-name">${escapeHtml(displaySkName)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderBoxGrid(list, container) {
    const lang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') ? window.I18N.getLanguage() : 'zh-TW';
    const sigs = list.map((p) => {
      const base = findPokemonBase(p.pokemonId || p.name);
      return _computeBoxItemRenderSig(p, calculatePokemonPR(p, base), lang, boxShowNo, false);
    });
    const existingGrid = typeof container.querySelector === 'function' ? container.querySelector(':scope > .box-grid, .box-grid') : null;
    if (existingGrid && _patchKeyedBoxContainer(existingGrid, list, sigs, _buildBoxCardHtml, false)) {
      bindCardActions(container);
      return;
    }
    container.innerHTML = `
      <div class="box-grid">
        ${list.map((p, idx) => _buildBoxCardHtml(p, idx, sigs[idx])).join('')}
      </div>
    `;
    bindCardActions(container);
  }

  function renderBoxTable(list, container) {
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && typeof document.body.classList.contains === 'function' && document.body.classList.contains('mobile-h5-app');
    const lang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') ? window.I18N.getLanguage() : 'zh-TW';
    const headRowHtml = `
      ${boxSortableTh('id', '', 'th-icon')}
      ${boxSortableTh('level', (typeof window !== 'undefined' ? window.I18N?.t?.('th.level') : undefined) ?? '等級')}
      <th class="box-th-center">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_th_name_nickname') : undefined) ?? '寶可夢 / 暱稱'}</th>
      <th class="box-th-center">${(typeof window !== 'undefined' ? window.I18N?.t?.('th.berry') : undefined) ?? '樹果'}</th>
      <th class="box-th-center">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_th_ing1') : undefined) ?? '食1'}</th>
      <th class="box-th-center">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_th_ing2') : undefined) ?? '食2'}</th>
      <th class="box-th-center">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_th_ing3') : undefined) ?? '食3'}</th>
      <th class="box-th-center">${(typeof window !== 'undefined' ? window.I18N?.t?.('th.actions') : undefined) ?? '操作'}</th>
    `;

    const buildRowHtml = (p, idx, itemSig) => {
      const loadAttr = idx < 10 ? 'eager' : 'lazy';
      const base = findPokemonBase(p.pokemonId || p.name);
      const iconUrl = resolveBoxPokemonIcon(base, p);
      const prInfo = calculatePokemonPR(p, base);
      const unknownLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_unknown') : undefined) ?? '未知';
      const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? (base ? window.I18N.getPokemonName(base) : (p.name ? window.I18N.getPokemonName(p.name) : unknownLabel))
        : (p.name || (base ? (base.name_cn || base.name_en) : unknownLabel));
      const berry = (window.getPokemonBerry && base) ? window.getPokemonBerry(base) : (base && base.berry ? base.berry : null);
      const berryName = berry ? (window.I18N ? window.I18N.getBerryName(berry.name) : (berry.name || '--')) : '';

      return `
        <tr class="${(idx & 1) === 1 ? 'is-zebra-even' : 'is-zebra-odd'}" data-uid="${p.uid}" data-box-sig="${escapeHtml(itemSig || '')}" title="${escapeHtml(stripHtml(prInfo.summaryNote || ''))}">
          <td class="td-icon">
            <div class="table-icon-wrapper box-table-icon-wrap">
              ${iconUrl ? `<img src="${iconUrl}" width="34" height="34" alt="${pkmDisplayName}" class="table-icon" loading="${loadAttr}" decoding="async" onerror="if(typeof handlePokemonIconError==='function'){handlePokemonIconError(this)}">` : ''}
            </div>
          </td>
          <td class="box-td-center">
            <div class="box-table-lvl-stack">
              <span class="box-table-lvl">Lv.${p.level || 1}</span>
              <span class="box-pr-badge box-table-pr-badge ${prInfo.tierBadgeClass || 'pr-tier-b'}">PR ${prInfo.pr || prInfo.score}</span>
            </div>
          </td>
          <td class="box-td-center">
            <div class="table-name-cn box-table-name-row">
              ${boxShowNo ? `<span class="box-card-dex-no">No.${base ? (base.formatted_no || base.id) : (p.pokemonId || '')}</span>` : ''}
              <span class="box-table-pkm-name">${escapeHtml(pkmDisplayName)}</span>
            </div>
            ${p.nickname ? `<div class="box-table-nickname">${escapeHtml(p.nickname)}</div>` : ''}
          </td>
          <td class="box-td-center">
            ${berry && berry.icon ? `<img src="${typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(berry.icon) : berry.icon}" width="22" height="22" class="table-berry-icon" alt="${berryName}" title="${berryName}" loading="${loadAttr}" decoding="async">` : `<span class="berry-name-text">${berryName || '--'}</span>`}
          </td>
          ${renderBoxTableIngCell(p.ing1, base, 0, p.level || 1)}
          ${renderBoxTableIngCell(p.ing2, base, 1, p.level || 1)}
          ${renderBoxTableIngCell(p.ing3, base, 2, p.level || 1)}
          <td class="box-td-center">
            <div class="box-table-actions">
              ${!isMobileH5 ? `
                <button type="button" class="box-action-btn btn-appraise" data-uid="${p.uid}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_appraisal_report') : undefined) ?? '深度診斷報告'}">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                </button>
                <button type="button" class="box-action-btn btn-edit" data-uid="${p.uid}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_edit') : undefined) ?? '編輯'}">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
              ` : ''}
              <button type="button" class="box-action-btn btn-delete" data-uid="${p.uid}" title="${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_delete') : undefined) ?? '刪除'}">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    };

    const sigs = list.map((p) => {
      const base = findPokemonBase(p.pokemonId || p.name);
      return _computeBoxItemRenderSig(p, calculatePokemonPR(p, base), lang, boxShowNo, isMobileH5);
    });
    const headSig = `${lang}|${sortBy}|${isMobileH5 ? 1 : 0}`;
    const existingTable = typeof container.querySelector === 'function' ? container.querySelector('table.box-table') : null;
    const existingTbody = existingTable && typeof existingTable.querySelector === 'function' ? existingTable.querySelector('tbody') : null;
    if (existingTbody && _patchKeyedBoxContainer(existingTbody, list, sigs, buildRowHtml, true)) {
      const rows = existingTbody.children;
      for (let i = 0; i < rows.length; i++) {
        const isEven = (i & 1) === 1;
        rows[i].classList.toggle('is-zebra-odd', !isEven);
        rows[i].classList.toggle('is-zebra-even', isEven);
      }
      const existingHeadRow = existingTable.querySelector('thead tr');
      if (existingHeadRow && (!existingTable.dataset || existingTable.dataset.boxHeadSig !== headSig)) {
        existingHeadRow.innerHTML = headRowHtml;
        if (existingTable.dataset) existingTable.dataset.boxHeadSig = headSig;
      }
      bindCardActions(container);
      return;
    }

    container.innerHTML = `
      <div class="table-container">
        <table class="pokemon-table box-table" data-box-head-sig="${escapeHtml(headSig)}">
          <thead>
            <tr>${headRowHtml}</tr>
          </thead>
          <tbody>
            ${list.map((p, idx) => buildRowHtml(p, idx, sigs[idx])).join('')}
          </tbody>
        </table>
        <div class="table-bottom-spacer" aria-hidden="true"></div>
      </div>
    `;

    bindCardActions(container);
  }

  /* ─── 二次確認刪除彈窗 (Delete Confirmation Modal) ─── */
  function openDeleteConfirmModal(item) {
    if (!item) return;
    const base = findPokemonBase(item.pokemonId || item.name);
    const unknownLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_unknown') : undefined) ?? '未知';
    const pkmName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
      ? (base ? window.I18N.getPokemonName(base) : (item.name ? window.I18N.getPokemonName(item.name) : unknownLabel))
      : (item.name || (base ? (base.name_cn || base.name_en) : unknownLabel));
    const displayName = item.nickname ? `${pkmName} (${item.nickname})` : pkmName;
    const iconUrl = resolveBoxPokemonIcon(base, item);

    let modal = document.getElementById('box-delete-confirm-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'box-delete-confirm-modal';
      modal.className = 'box-modal-backdrop modal-overlay';
      modal.style.zIndex = '10050';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="box-modal-dialog box-delete-dialog">
        <div class="box-delete-icon-ring">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18"></path>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </div>
        <div class="box-delete-title">
          ${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_delete_modal_title') : undefined) ?? '確認刪除寶可夢？'}
        </div>
        <div class="box-delete-target">
          ${iconUrl ? `<img src="${iconUrl}" width="40" height="40" class="box-delete-target-icon" loading="lazy" decoding="async" alt="">` : ''}
          <div class="box-delete-target-info">
            <div class="box-delete-target-name">${escapeHtml(displayName)}</div>
            <div class="box-delete-target-lvl">Lv.${item.level || 1}</div>
          </div>
        </div>
        <p class="box-delete-desc">
          ${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_delete_modal_desc') : undefined) ?? '確定要將此隻寶可夢從倉庫中永久刪除嗎？刪除後將無法還原。'}
        </p>
        <div class="box-delete-actions">
          <button type="button" id="box-delete-cancel-btn" class="box-delete-btn box-delete-cancel-btn">
            ${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_cancel') : undefined) ?? '取消'}
          </button>
          <button type="button" id="box-delete-confirm-btn" class="box-delete-btn box-delete-confirm-btn">
            ${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_confirm_delete_btn') : undefined) ?? '確認刪除'}
          </button>
        </div>
      </div>
    `;

    if (typeof window !== 'undefined' && typeof window.prepareOverlayOpen === 'function') {
      window.prepareOverlayOpen(modal);
    }
    modal.style.display = 'flex';
    document.body.classList.add('modal-open');

    function closeModal() {
      const cleanup = () => {
        document.body.classList.remove('modal-open');
        if (typeof window !== 'undefined' && typeof window.syncOverlayOpenState === 'function') {
          window.syncOverlayOpenState();
        }
      };
      if (typeof window !== 'undefined' && typeof window.animateOverlayClose === 'function') {
        window.animateOverlayClose(modal, cleanup);
      } else {
        modal.style.display = 'none';
        cleanup();
      }
    }

    const cancelBtn = modal.querySelector('#box-delete-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = closeModal;

    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };

    const confirmBtn = modal.querySelector('#box-delete-confirm-btn');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        userBox = userBox.filter(p => p.uid !== item.uid);
        saveUserBox();
        renderBox();
        closeModal();
        if (typeof showToast === 'function') {
          showToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_deleted_toast', { name: displayName }) : undefined) ?? `已刪除「${displayName}」`);
        }
      };
    }
  }
  if (typeof window !== 'undefined') {
    window.openDeleteConfirmModal = openDeleteConfirmModal;
  }

  /* ─── 幻之寶可夢（夢幻 / 達克萊伊）靈感種子食材選擇器 ────────── */
  let activeMythicalIngSlot = 0; // 0 = Lv.1, 1 = Lv.30, 2 = Lv.60

  function _getMythicalPoolForBox(basePkm) {
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    if (gc && typeof gc.getMythicalIngredientPool === 'function') {
      return gc.getMythicalIngredientPool(basePkm);
    }
    return null;
  }

  function _restoreStandardIngStripLayout(stripShell) {
    if (!stripShell) return;
    if (stripShell.classList) stripShell.classList.remove('is-mythical-ing-mode');
    const formGroup = typeof stripShell.closest === 'function' ? stripShell.closest('.box-form-group') : null;
    if (formGroup && formGroup.classList) formGroup.classList.remove('is-mythical-ing-mode');
    const mythicalWrap = document.getElementById('box-mythical-ing-picker');
    if (mythicalWrap && mythicalWrap.parentNode) mythicalWrap.parentNode.removeChild(mythicalWrap);
    if (typeof stripShell.querySelectorAll === 'function') {
      stripShell.querySelectorAll('.box-ing-slot-group, .box-ing-slot-sep').forEach(el => {
        if (el && el.style) el.style.display = '';
      });
    }
  }

  function _resolveBoxIngIconUrl(ingObj, ingName) {
    const rawIconUrl = (ingObj && ingObj.icon) || (window.I18N && typeof window.I18N.getIngredientIcon === 'function' && window.I18N.getIngredientIcon(ingName)) || '';
    if (!rawIconUrl) return '';
    if (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') {
      return window.resolveLocalAssetUrl(rawIconUrl) || rawIconUrl;
    }
    if (typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function') {
      return window.mapExternalToLocalAsset(rawIconUrl) || rawIconUrl;
    }
    return rawIconUrl;
  }

  function renderMythicalIngredientPicker(basePkm, mythicalPool, existingItem) {
    const stripShell = document.getElementById('box-ing-strip-shell');
    const ingInputs = [
      document.getElementById('modal-ing1'),
      document.getElementById('modal-ing2'),
      document.getElementById('modal-ing3')
    ];
    if (!stripShell || !ingInputs[0] || !ingInputs[1] || !ingInputs[2]) return;

    const getSlotQty = (ingObj, slotIdx) => (slotIdx === 0 ? ingObj.l1 : (slotIdx === 1 ? ingObj.l30 : ingObj.l60));
    const isValidForSlot = (name, slotIdx) => {
      if (!name) return false;
      const found = mythicalPool.ingredients.find(i => i.name === name);
      if (!found) return false;
      const q = getSlotQty(found, slotIdx);
      return typeof q === 'number' && Number.isFinite(q) && q > 0;
    };

    // Initialize hidden inputs cleanly (Lv.1 always populated; Lv.30/60 support locked empty '')
    const raw1 = existingItem ? (existingItem.ing1 || '') : '';
    const raw2 = existingItem ? (existingItem.ing2 || '') : '';
    const raw3 = existingItem ? (existingItem.ing3 || '') : '';
    ingInputs[0].value = isValidForSlot(raw1, 0) ? raw1 : (mythicalPool.defaultIng1 || mythicalPool.ingredients[0].name);
    ingInputs[1].value = isValidForSlot(raw2, 1) ? raw2 : '';
    ingInputs[2].value = isValidForSlot(raw3, 2) ? raw3 : '';

    activeMythicalIngSlot = 0;

    if (stripShell.classList) stripShell.classList.add('is-mythical-ing-mode');
    const formGroup = typeof stripShell.closest === 'function' ? stripShell.closest('.box-form-group') : null;
    if (formGroup && formGroup.classList) formGroup.classList.add('is-mythical-ing-mode');

    if (typeof stripShell.querySelectorAll === 'function') {
      stripShell.querySelectorAll('.box-ing-slot-group, .box-ing-slot-sep').forEach(el => {
        if (el && el.style) el.style.display = 'none';
      });
    }

    let pickerEl = document.getElementById('box-mythical-ing-picker');
    if (!pickerEl) {
      pickerEl = document.createElement('div');
      pickerEl.id = 'box-mythical-ing-picker';
      pickerEl.className = 'box-mythical-ing-picker';
      stripShell.appendChild(pickerEl);
    }

    const tr = (key, fallback) => (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function')
      ? (window.I18N.t(key) !== key ? window.I18N.t(key) : fallback)
      : fallback;

    const poolTitle = tr('box.ui_mythical_ing_pool', '靈感種子自選池');
    const lockedLabel = tr('box.ui_mythical_ing_locked', '未解鎖');
    const lockSlotLabel = tr('box.ui_mythical_lock_slot', '設為未解鎖');
    const lv60OnlyLabel = tr('box.ui_mythical_lv60_only', 'Lv.60限定');
    const hintText = mythicalPool.id === '151'
      ? tr('box.ui_mythical_mew_hint', '美味尾巴僅限 Lv.60')
      : tr('box.ui_mythical_darkrai_hint', '全 3 格皆可由靈感種子自選');
    const slotTags = [
      tr('box.modal_ing_lv1', 'Lv.1'),
      tr('box.modal_ing_lv30', 'Lv.30'),
      tr('box.modal_ing_lv60', 'Lv.60')
    ];

    function updateMythicalPickerUI() {
      const activeVal = ingInputs[activeMythicalIngSlot].value || '';
      const canLockActive = activeMythicalIngSlot > 0 && Boolean(activeVal);

      const slotsHtml = [0, 1, 2].map(slotIdx => {
        const val = ingInputs[slotIdx].value || '';
        const ingObj = val ? mythicalPool.ingredients.find(i => i.name === val) : null;
        const qty = ingObj ? getSlotQty(ingObj, slotIdx) : null;
        const dispName = val && window.I18N && typeof window.I18N.getIngredientName === 'function'
          ? window.I18N.getIngredientName(val)
          : val;
        const iconUrl = ingObj ? _resolveBoxIngIconUrl(ingObj, val) : '';
        const isActive = slotIdx === activeMythicalIngSlot;

        return `
          <button type="button" class="box-mythical-slot-btn ${isActive ? 'active' : ''} ${!val ? 'is-locked' : ''}" data-mythical-slot="${slotIdx}" aria-pressed="${isActive ? 'true' : 'false'}">
            <span class="box-mythical-slot-lvl">${escapeHtml(slotTags[slotIdx])}</span>
            ${val && ingObj ? `
              <span class="box-mythical-slot-val">
                ${iconUrl ? `<img src="${iconUrl}" class="box-mythical-slot-icon" width="20" height="20" alt="${escapeHtml(dispName)}" loading="lazy" decoding="async">` : ''}
                <span class="box-mythical-slot-name">${escapeHtml(dispName)}</span>
                ${qty ? `<span class="box-mythical-slot-qty">x${qty}</span>` : ''}
              </span>
            ` : `
              <span class="box-mythical-slot-empty">${escapeHtml(lockedLabel)}</span>
            `}
          </button>
        `;
      }).join('');

      const optionsHtml = mythicalPool.ingredients.map(ing => {
        const qty = getSlotQty(ing, activeMythicalIngSlot);
        const allowedHere = typeof qty === 'number' && qty > 0;
        const isSelected = allowedHere && activeVal === ing.name;
        const dispName = (window.I18N && typeof window.I18N.getIngredientName === 'function')
          ? window.I18N.getIngredientName(ing.name)
          : ing.name;
        const iconUrl = _resolveBoxIngIconUrl(ing, ing.name);
        const badgeText = allowedHere ? `x${qty}` : lv60OnlyLabel;

        return `
          <button type="button" class="box-mythical-ing-opt ${isSelected ? 'active' : ''} ${!allowedHere ? 'is-slot-restricted' : ''}" data-mythical-ing="${escapeHtml(ing.name)}" ${!allowedHere ? 'disabled' : ''} title="${escapeHtml(dispName)} (${escapeHtml(badgeText)})" aria-label="${escapeHtml(dispName)}">
            ${iconUrl ? `<img src="${iconUrl}" class="box-mythical-opt-icon" width="22" height="22" alt="${escapeHtml(dispName)}" loading="lazy" decoding="async">` : ''}
            <span class="box-mythical-opt-meta">
              <span class="box-mythical-opt-name">${escapeHtml(dispName)}</span>
              <span class="box-mythical-opt-qty">${escapeHtml(badgeText)}</span>
            </span>
          </button>
        `;
      }).join('');

      pickerEl.innerHTML = `
        <div class="box-mythical-ing-header">
          <div class="box-mythical-ing-meta">
            <span class="box-mythical-ing-badge">${escapeHtml(poolTitle)}</span>
            <span class="box-mythical-ing-hint">${escapeHtml(hintText)}</span>
          </div>
          ${canLockActive ? `<button type="button" class="box-subskill-clear-btn box-mythical-lock-btn" id="box-mythical-lock-slot-btn">${escapeHtml(lockSlotLabel)}</button>` : ''}
        </div>
        <div class="box-mythical-slots-row">${slotsHtml}</div>
        <div class="box-mythical-ing-grid">${optionsHtml}</div>
      `;

      pickerEl.querySelectorAll('.box-mythical-slot-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const idx = parseInt(btn.getAttribute('data-mythical-slot'), 10);
          if (!isNaN(idx) && idx >= 0 && idx <= 2) {
            activeMythicalIngSlot = idx;
            updateMythicalPickerUI();
          }
        });
      });

      const lockBtn = pickerEl.querySelector('#box-mythical-lock-slot-btn');
      if (lockBtn) {
        lockBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (activeMythicalIngSlot > 0) {
            ingInputs[activeMythicalIngSlot].value = '';
            updateMythicalPickerUI();
          }
        });
      }

      pickerEl.querySelectorAll('.box-mythical-ing-opt').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (btn.disabled) return;
          const ingName = btn.getAttribute('data-mythical-ing') || '';
          if (!ingName) return;
          ingInputs[activeMythicalIngSlot].value = ingName;
          if (activeMythicalIngSlot < 2) {
            activeMythicalIngSlot += 1;
          }
          updateMythicalPickerUI();
        });
      });
    }

    updateMythicalPickerUI();
  }

  const _FALLBACK_BOX_FORM_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

  function _getBoxFormCaps() {
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_BOX_FORM_CAPS;
  }

  function bindCardActions(container) {
    if (!container || typeof container.addEventListener !== 'function') return;
    if (container._boxActionsDelegated) return;
    container._boxActionsDelegated = true;

    const openAppraisalForItem = (item, shouldLoadBoxItem) => {
      if (!item || !window.AppraisalLab) return;
      if (shouldLoadBoxItem && typeof window.AppraisalLab.loadBoxItem === 'function') {
        window.AppraisalLab.loadBoxItem(item);
      }
      const base = findPokemonBase(item.pokemonId || item.name);
      const prInfo = calculatePokemonPR(item, base);
      window.AppraisalLab.openModal({
        pkm: base,
        level: item.level || 30,
        nature: item.nature || '坦率',
        subskills: item.subskills || [],
        ingredients: [item.ing1, item.ing2, item.ing3],
        ribbon: item.ribbon || 0,
        nickname: item.nickname || '',
        summaryNote: (prInfo && prInfo.summaryNote) || '',
        cleanseMint: !!(item.cleanseMint || item.mint),
        rawItem: item
      });
    };

    container.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const appraiseBtn = target.closest('.btn-appraise');
      if (appraiseBtn) {
        e.stopPropagation();
        const item = userBox.find(p => p.uid === appraiseBtn.getAttribute('data-uid'));
        openAppraisalForItem(item, false);
        return;
      }

      const editBtn = target.closest('.btn-edit');
      if (editBtn) {
        e.stopPropagation();
        const item = userBox.find(p => p.uid === editBtn.getAttribute('data-uid'));
        if (item) openBoxEditModal(item);
        return;
      }

      const delBtn = target.closest('.btn-delete');
      if (delBtn) {
        e.stopPropagation();
        const item = userBox.find(p => p.uid === delBtn.getAttribute('data-uid'));
        if (item) openDeleteConfirmModal(item);
        return;
      }

      if (target.closest('.box-action-btn') || target.closest('.box-card-actions') || target.closest('button')) {
        return;
      }

      const row = target.closest('.box-table tbody tr[data-uid]');
      if (row) {
        const item = userBox.find(p => p.uid === row.getAttribute('data-uid'));
        openAppraisalForItem(item, true);
        return;
      }

      const card = target.closest('.box-card[data-uid]');
      if (card) {
        const item = userBox.find(p => p.uid === card.getAttribute('data-uid'));
        openAppraisalForItem(item, true);
      }
    });
  }

  /* ─── 視覺化確認與編輯彈窗 ───────────────────────────────── */
  let activeSubskillSlot = 1; // 1 to 5

  /* ─── 睡飽飽獎章動態效果選單更新 (依據寶可夢進化形態不同動態調整) ── */
  function updateRibbonSelectOptions(p) {
    const ribbonSelect = document.getElementById('modal-poke-ribbon');
    if (!ribbonSelect) return;

    // 計算剩餘進化次數
    let remainingEvos = 0;
    if (p) {
      if (typeof window !== 'undefined' && window.AppraisalLab && typeof window.AppraisalLab.getRemainingEvolutions === 'function') {
        remainingEvos = window.AppraisalLab.getRemainingEvolutions(p);
      } else {
        const isFinal = (typeof isFinalEvolution === 'function')
          ? isFinalEvolution(p)
          : (p.is_final === '〇' || p.is_final === 'O' || p.is_final === 'o' || p.is_final === true || p.is_final === '1');
        remainingEvos = isFinal ? 0 : 1;
      }
    }

    // 記住當前選取值
    const currentVal = ribbonSelect.value || '0';

    const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
    let opt2Text = '';
    let opt3Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_3') : undefined) ?? '1000 小時 (+6 持有上限)';
    let opt4Text = '';

    if (!p) {
      // 未選擇寶可夢時的通用預設文案
      opt2Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_2_default') : undefined) ?? '500 小時 (+3 持有上限 · 幫速加成)';
      opt4Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_4_default') : undefined) ?? '2000 小時 (+8 持有上限 · 幫速最大加成)';
    } else if (remainingEvos === 2) {
      // 尚可進化 2 次 (例如：小火龍、小貓怪、皮丘)
      opt2Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_2_evo2') : undefined) ?? '500 小時 (+3 持有上限 · 幫速加成 -11%)';
      opt4Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_4_evo2') : undefined) ?? '2000 小時 (+8 持有上限 · 幫速最大加成 -25%)';
    } else if (remainingEvos === 1) {
      // 尚可進化 1 次 (例如：火恐龍、勒克貓、皮卡丘、伊布)
      opt2Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_2_evo1') : undefined) ?? '500 小時 (+3 持有上限 · 幫速加成 -5%)';
      opt4Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_4_evo1') : undefined) ?? '2000 小時 (+8 持有上限 · 幫速最大加成 -12%)';
    } else {
      // 最終進化形或無法進化的寶可夢 (例如：噴火龍、倫琴貓、凱羅斯) -> 無幫速加成
      opt2Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_2_final') : undefined) ?? '500 小時 (+3 持有上限)';
      opt4Text = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_4_final') : undefined) ?? '2000 小時 (+8 持有上限)';
    }

    const optionsData = [
      { val: '0', text: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_0') : undefined) ?? '未佩戴 (0h)', icon: '' },
      { val: '1', text: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_1') : undefined) ?? '200 小時 (+1 持有上限)', icon: `${base}assets/ribbons/ribbon_lv1.webp` },
      { val: '2', text: opt2Text, icon: `${base}assets/ribbons/ribbon_lv2.webp` },
      { val: '3', text: opt3Text, icon: `${base}assets/ribbons/ribbon_lv3.webp` },
      { val: '4', text: opt4Text, icon: `${base}assets/ribbons/ribbon_lv4.webp` }
    ];

    ribbonSelect.innerHTML = optionsData.map(o => `
      <option value="${o.val}" ${o.icon ? `data-icon="${o.icon}"` : ''} ${o.val === currentVal ? 'selected' : ''}>${o.text}</option>
    `).join('');

    ribbonSelect.value = currentVal;

    // 同步自訂下拉元件
    if (typeof window.setupCustomSelect === 'function' && !ribbonSelect._customized) {
      window.setupCustomSelect(ribbonSelect);
    } else if (ribbonSelect._customized) {
      ribbonSelect.dispatchEvent(new Event('sync-ui'));
    }
  }

  /* ─── 取得主技能的最大等級上限 (6 / 7 / 8) ─────────────────── */
  function getMainSkillMaxLevel(mainSkillName) {
    if (!mainSkillName || typeof mainSkillName !== 'string') return 6;
    const clean = mainSkillName.trim();

    // 1. 從 window.MAIN_SKILLS_DATA 動態比對
    if (typeof window !== 'undefined' && window.MAIN_SKILLS_DATA && window.MAIN_SKILLS_DATA[clean] && window.MAIN_SKILLS_DATA[clean].levels) {
      if (window.MAIN_SKILLS_DATA[clean].levels['8']) return 8;
      return window.MAIN_SKILLS_DATA[clean].levels['7'] ? 7 : 6;
    }

    // 2. 夢之碎片系列（夢之碎片獲取S、波導彈）：官方上限 Lv. 8
    if (clean.includes('夢之碎片') || clean.includes('波導彈') || clean.includes('Dream Shard') || clean.includes('Aura Sphere')) {
      return 8;
    }

    // 3. Fallback string check for Lv.7 skills:
    const LV7_SKILLS = [
      '能量填充S', '能量填充M', '能量填充', 'Charge Str. S', 'Charge Str. M', 'Charge Str.', 'Charge Strength S', 'Charge Strength M', 'Charge Strength',
      '食材獲取S', '食材獲取', 'Ingredient Magnet S', '食材精選', '怪力鉗', '怪力钳', '超幸運', '正電', '禮物',
      '幫手支援S', '幫手支援', 'Extra Helpful S', 'Helper Support',
      '料理強化S', '料理強化', 'Cooking Power-Up S', 'Cooking Power', '料理輔助', '健美', 'Bulk Up', '負電', '魔法火焰', 'Mystical Fire', '料理躍進',
      '蓄力', '夢魘',
      '揮指', 'Metronome',
      '技能複製', 'Skill Copy',
      '十項全能', 'All-Rounder',
      '變身', '模仿', 'Transform', 'Mimic'
    ];
    for (let i = 0; i < LV7_SKILLS.length; i++) {
      if (clean.includes(LV7_SKILLS[i])) return 7;
    }

    // 4. Lv. 6 系列 (料理成功, 幫手加速, 樹果遽增, 活力恢復等)
    if (clean.includes('料理成功') || clean.includes('Extra Tasty') ||
        clean.includes('幫手加速') || clean.includes('Helper Boost') ||
        clean.includes('樹果遽增') || clean.includes('Berry Burst') ||
        clean.includes('畫皮') || clean.includes('流星群') || clean.includes('精神擊破') ||
        clean.includes('樹果領域') || clean.includes('Psystrike') ||
        clean.includes('活力') || clean.includes('療癒') || clean.includes('充填') ||
        clean.includes('月光') || clean.includes('新月祈禱') || clean.includes('蹭蹭臉頰') ||
        clean.includes('治癒波動') || clean.includes('樹果汁') ||
        clean.includes('Energizing Cheer') || clean.includes('Energy for Everyone') || clean.includes('Charge Energy')) {
      return 6;
    }

    // 5. 從 window.WikiDB 動態比對
    if (typeof window !== 'undefined' && window.WikiDB && Array.isArray(window.WikiDB.MAIN_SKILLS_DATA)) {
      const norm = clean.replace(/[（(].*?[）)]/, '').replace(/\s+/g, '');
      const found = window.WikiDB.MAIN_SKILLS_DATA.find(s => s.name.replace(/[（(].*?[）)]/, '').replace(/\s+/g, '') === norm);
      if (found && found.maxLevel) return found.maxLevel;
    }

    return 6;
  }

  if (typeof window !== 'undefined') {
    window.getMainSkillMaxLevel = getMainSkillMaxLevel;
    window.UserBox = window.UserBox || {};
    window.UserBox.getMainSkillMaxLevel = getMainSkillMaxLevel;
  }

  /* ─── 最終階段 3 階進化形態清單 (進化兩次，基礎主技能 +2) ─────── */
  const STAGE3_FINAL_NAMES = new Set([
    '妙蛙花', '噴火龍', '水箭龜', '巴大蝶', '雷丘', '皮可西', '胖可丁',
    '大食花', '隆隆岩', '耿鬼', '自爆磁怪', '幸福蛋', '波克基斯', '電龍',
    '快龍', '火爆獸', '大力鱷', '班基拉斯', '蜥蜴王', '火焰雞', '巨沼怪',
    '沙奈朵', '艾路雷朵', '請假王', '波士可多拉', '沙漠蜻蜓', '帝牙海獅',
    '暴飛龍', '土台龜', '烈焰猴', '帝王拿波', '倫琴貓', '鍬農炮蟲',
    '魔幻假面喵', '骨紋巨聲鱷', '狂歡浪舞鴨', '巴布土撥', '巨鍛匠',
    'Venusaur', 'Charizard', 'Blastoise', 'Butterfree', 'Raichu', 'Clefable', 'Wigglytuff',
    'Victreebel', 'Golem', 'Gengar', 'Magnezone', 'Blissey', 'Togekiss', 'Ampharos',
    'Dragonite', 'Typhlosion', 'Feraligatr', 'Tyranitar', 'Sceptile', 'Blaziken', 'Swampert',
    'Gardevoir', 'Gallade', 'Slaking', 'Aggron', 'Flygon', 'Walrein',
    'Salamence', 'Torterra', 'Infernape', 'Empoleon', 'Luxray', 'Vikavolt',
    'Meowscarada', 'Skeledirge', 'Quaquaval', 'Pawmot', 'Tinkaton'
  ]);

  /* ─── 取得寶可夢的進化階段 (1 基礎 / 2 一階進化 / 3 二階最終進化) ─── */
  function getPokemonEvolutionStage(pkm) {
    if (!pkm) return 1;
    const name = pkm.name_cn || (pkm.name && pkm.name.cn) || pkm.name_en || (pkm.name && pkm.name.en) || '';
    if (STAGE3_FINAL_NAMES.has(name)) return 3;
    if (pkm.evo_req && String(pkm.evo_req).trim()) {
      return 2;
    }
    return 1;
  }

  /* ─── 取得已解鎖副技能的主技能等級加成 (技能等級提升S/M) ────────── */
  function getSubskillLevelBonus(subskills, currentLv) {
    if (!Array.isArray(subskills) || subskills.length === 0) return 0;
    const thresholds = [10, 25, 50, 70, 80];
    let bonus = 0;
    subskills.forEach((sub, idx) => {
      const unlockLv = thresholds[idx] || 100;
      if ((currentLv || 1) >= unlockLv) {
        const name = typeof sub === 'string' ? sub : (sub && (sub.name || sub.name_cn) ? (sub.name || sub.name_cn) : '');
        if (name.includes('技能等級提升M') || name.includes('Skill Level Up M')) {
          bonus += 2;
        } else if (name.includes('技能等級提升S') || name.includes('Skill Level Up S')) {
          bonus += 1;
        }
      }
    });
    return bonus;
  }

  /* ─── 計算實際有效主技能等級 (結合進化次數基礎、副技能解鎖加成與自訂上限) ── */
  function getEffectiveSkillLevel(pkmOrBoxItem, basePkm) {
    const pkm = pkmOrBoxItem || {};
    const base = basePkm || (typeof findPokemonBase === 'function' ? findPokemonBase(pkm.name || pkm.name_cn || pkm.pokemonId) : null) || pkm;
    const currentLv = parseInt(pkm.level, 10) || 30;
    const stage = getPokemonEvolutionStage(base);
    const subskills = pkm.subskills || [];
    const subBonus = getSubskillLevelBonus(subskills, currentLv);
    const naturalLvl = stage + subBonus;

    const savedLvl = parseInt(pkm.skillLevel || pkm.skill_level || (pkm.rawItem && pkm.rawItem.skillLevel), 10);
    let effective = (!isNaN(savedLvl) && savedLvl > 0) ? savedLvl : naturalLvl;

    const maxLvl = base && base.main_skill ? getMainSkillMaxLevel(base.main_skill) : 8;
    return Math.min(maxLvl, Math.max(1, effective));
  }

  /* ─── 主技能展示與等級更新 (動態依技能上限調整 Lv.1 ~ Lv.max) ─── */
  function updateModalMainSkill(p, targetLevel = null) {
    const skillEl = document.getElementById('modal-poke-main-skill-name');
    const skillLevelSelect = document.getElementById('modal-poke-skill-level');

    const skillName = p ? (p.main_skill || '--') : '--';
    if (skillEl) {
      const displaySkillName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function') 
        ? window.I18N.getMainSkillName(skillName) 
        : (typeof window !== 'undefined' && typeof window.stripSpecialSkillParens === 'function' ? window.stripSpecialSkillParens(skillName) : skillName);
      skillEl.textContent = displaySkillName;
      skillEl.setAttribute('title', displaySkillName);
    }

    if (skillLevelSelect) {
      const maxLvl = p && p.main_skill ? getMainSkillMaxLevel(p.main_skill) : 7;
      let desiredLvl;
      if (targetLevel != null) {
        desiredLvl = parseInt(targetLevel, 10);
      } else {
        const cur = parseInt(skillLevelSelect.value, 10);
        if (!isNaN(cur) && cur > 0) {
          desiredLvl = cur;
        } else if (p) {
          desiredLvl = getEffectiveSkillLevel({ level: 30, subskills: [] }, p);
        } else {
          desiredLvl = 1;
        }
      }
      const clampedLvl = Math.max(1, Math.min(maxLvl, desiredLvl));

      // 動態更新下拉選單選項至該主技能之最大上限 (Lv.1 ~ Lv.maxLvl)
      const options = [];
      for (let i = 1; i <= maxLvl; i++) {
        options.push(`<option value="${i}" ${i === clampedLvl ? 'selected' : ''}>Lv. ${i}</option>`);
      }
      skillLevelSelect.innerHTML = options.join('');
      skillLevelSelect.value = String(clampedLvl);

      // 同步自訂下拉元件
      if (typeof window !== 'undefined' && typeof window.setupCustomSelect === 'function' && !skillLevelSelect._customized) {
        window.setupCustomSelect(skillLevelSelect);
      } else if (skillLevelSelect._customized) {
        skillLevelSelect.dispatchEvent(new Event('sync-ui'));
      }
    }
  }

  /* ─── 寶可夢名稱 Combobox 搜尋選擇器 ───────────────────────── */
  function initPokemonCombobox(existingItem = null) {
    const searchInput = document.getElementById('modal-poke-search');
    const nameHidden = document.getElementById('modal-poke-name');
    const dropdown = document.getElementById('box-pkm-dropdown');
    const toggleBtn = document.getElementById('box-pkm-dropdown-toggle');
    if (!searchInput || !nameHidden || !dropdown) return;

    const CHEVRON_ICON = `<svg viewBox="0 0 12 8" width="8" height="5"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M1 1.5L6 6.5L11 1.5"/></svg>`;
    const CLEAR_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

    function syncToggleBtnIcon() {
      if (!toggleBtn) return;
      const hasText = !!(searchInput.value && searchInput.value.trim().length > 0);
      if (hasText) {
        toggleBtn.innerHTML = CLEAR_ICON;
        const clearLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_clear_selection') : undefined) ?? '清除已選寶可夢';
        toggleBtn.title = clearLabel;
        toggleBtn.setAttribute('aria-label', clearLabel);
      } else {
        toggleBtn.innerHTML = CHEVRON_ICON;
        const expandLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_expand_list') : undefined) ?? '展開寶可夢列表';
        toggleBtn.title = expandLabel;
        toggleBtn.setAttribute('aria-label', expandLabel);
      }
    }

    const initialPkm = existingItem
      ? allPokemonsRef.find(p => p.id === existingItem.pokemonId || p.name_cn === existingItem.name)
      : null;

    function renderDropdown(filterText = '') {
      const q = (filterText || '').trim().toLowerCase();
      let matchedItems = [];

      const numMatch = q.match(/^(?:#|no\.?\s*)?(\d+)$/i);
      const isNumQuery = !!numMatch;
      const qDigits = numMatch ? numMatch[1] : '';
      const qNoZero = qDigits.replace(/^0+/, '');

      if (!q) {
        matchedItems = allPokemonsRef.slice();
      } else if (isNumQuery && qDigits) {
        // 純數字編號智能查找：只要編號有任何符合 (包含 formatted_no, id, 無前導零) 全部列出
        allPokemonsRef.forEach(p => {
          const fNo = String(p.formatted_no || '');
          const idStr = String(p.id || '');
          const cleanNo = fNo.replace(/^0+/, '');
          const pad4 = fNo.padStart(4, '0');

          let rank = 0;
          if (idStr === qDigits || cleanNo === qDigits || (qNoZero && cleanNo === qNoZero) || fNo === qDigits || pad4 === qDigits) {
            rank = 1; // 完全精確比對，最優先展示
          } else if ((qNoZero && cleanNo.startsWith(qNoZero)) || cleanNo.startsWith(qDigits) || fNo.startsWith(qDigits)) {
            rank = 2; // 前綴符合 (例如輸入 40 時，400, 403, 404, 405 優先展示)
          } else if (fNo.includes(qDigits) || idStr.includes(qDigits) || cleanNo.includes(qDigits) || pad4.includes(qDigits) || (qNoZero && idStr.includes(qNoZero))) {
            rank = 3; // 包含符合 (例如輸入 40 時，140, 240, 340 也列出供挑選)
          } else if (typeof window.matchesPokemonSearch === 'function' && window.matchesPokemonSearch(p, q)) {
            rank = 4; // 名稱或同音錯字符合
          }

          if (rank > 0) {
            matchedItems.push({ p, rank });
          }
        });

        matchedItems.sort((a, b) => {
          if (a.rank !== b.rank) return a.rank - b.rank;
          const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                     (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
          if (gc && typeof gc.getOfficialPokemonDexOrder === 'function') {
            return gc.getOfficialPokemonDexOrder(a.p) - gc.getOfficialPokemonDexOrder(b.p);
          }
          const noA = parseInt(a.p.id || a.p.formatted_no, 10) || 0;
          const noB = parseInt(b.p.id || b.p.formatted_no, 10) || 0;
          return noA - noB;
        });

        matchedItems = matchedItems.map(item => item.p);
      } else {
        matchedItems = allPokemonsRef.filter(p => {
          if (typeof window.matchesPokemonSearch === 'function') {
            return window.matchesPokemonSearch(p, q);
          }
          const cn = (p.name_cn || '').toLowerCase();
          const en = (p.name_en || '').toLowerCase();
          return cn.includes(q) || en.includes(q);
        });
      }

      renderFilteredItems(matchedItems);
    }

    if (typeof window !== 'undefined') {
      window._boxRenderDropdown = renderDropdown;
    }

    function renderFilteredItems(items) {
      if (items.length === 0) {
        dropdown.innerHTML = `<div class="text-muted" style="padding: 12px; text-align: center; font-size: 12px;">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_no_matching_pokemon') : undefined) ?? '找不到符合之寶可夢'}</div>`;
        dropdown.style.display = 'block';
        return;
      }

      dropdown.innerHTML = items.map(p => {
        const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
          ? window.I18N.getPokemonName(p)
          : (p.name_cn || p.name_en || '');
        const isSelected = nameHidden.value === p.name_cn;
        const rawAvatar = p.icon_url || p.icon || (p.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png` : '');
        const avatarUrl = rawAvatar
          ? ((typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(rawAvatar) : rawAvatar)
          : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='40' fill='%2338bdf8'/></svg>";

        return `
          <div class="box-pkm-dropdown-item ${isSelected ? 'active' : ''}" data-id="${p.id}" data-name="${escapeHtml(p.name_cn)}">
            <img src="${avatarUrl}" class="box-pkm-dropdown-avatar" width="24" height="24" alt="${escapeHtml(pkmDisplayName)}" loading="lazy" decoding="async">
            <div class="box-pkm-dropdown-info">
              <div class="box-pkm-dropdown-name">
                <span>No.${p.formatted_no} ${escapeHtml(pkmDisplayName)}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');

      dropdown.querySelectorAll('.box-pkm-dropdown-item').forEach(item => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          const pName = item.getAttribute('data-name');
          const found = allPokemonsRef.find(p => p.name_cn === pName);
          if (found) {
            selectPokemonInCombobox(found, true);
          }
        });
      });

      dropdown.style.display = 'block';
    }

    const POKEBALL_PLACEHOLDER_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><circle cx='20' cy='20' r='18' fill='%23334155' stroke='%2364748b' stroke-width='2'/><path d='M2 20h36' stroke='%2364748b' stroke-width='2'/><circle cx='20' cy='20' r='6' fill='%231e293b' stroke='%2364748b' stroke-width='2'/><circle cx='20' cy='20' r='2.5' fill='%2394a3b8'/></svg>";

    function updateSelectedPokemonAvatar(p) {
      const avatarImg = document.getElementById('modal-poke-selected-avatar');
      if (!avatarImg) return;
      if (avatarImg.dataset) {
        delete avatarImg.dataset.fb;
        delete avatarImg.dataset.retrySrc;
        delete avatarImg.dataset.pkImgFailed;
        delete avatarImg.dataset.pkImgFallback;
        delete avatarImg.dataset.pkTriedOnline;
        delete avatarImg.dataset.orig;
      }
      avatarImg.onerror = null;
      if (p) {
        const rawAvatar = p.icon_url || p.icon || (p.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png` : '');
        const avatarUrl = rawAvatar
          ? ((typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(rawAvatar) : rawAvatar)
          : POKEBALL_PLACEHOLDER_SVG;
        avatarImg.src = avatarUrl;
        avatarImg.alt = (window.I18N && typeof window.I18N.getPokemonName === 'function')
          ? window.I18N.getPokemonName(p)
          : (p.name_cn || p.name_en || 'Pokémon');
      } else {
        avatarImg.src = POKEBALL_PLACEHOLDER_SVG;
        avatarImg.alt = 'Pokémon';
      }
    }

    function selectPokemonInCombobox(p, userChanged = false, existing = null) {
      if (!p) return;
      nameHidden.value = p.name_cn;
      const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? window.I18N.getPokemonName(p)
        : (p.name_cn || p.name_en || '');
      searchInput.value = `No.${p.formatted_no} ${pkmDisplayName}`;
      dropdown.style.display = 'none';
      updateSelectedPokemonAvatar(p);
      syncToggleBtnIcon();
      renderTiledIngredientPickers(p, existing);
      let defLvl = null;
      if (existing && existing.skillLevel != null) {
        defLvl = getEffectiveSkillLevel(existing, p);
      } else if (p) {
        const currentLevelInput = document.getElementById('modal-poke-level');
        const caps = _getBoxFormCaps();
        const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
        const curLv = Math.min(maxLv, Math.max(1, parseInt(currentLevelInput ? currentLevelInput.value : '', 10) || 30));
        defLvl = getEffectiveSkillLevel({ level: curLv, subskills: [] }, p);
      }
      updateRibbonSelectOptions(p);
      updateModalMainSkill(p, defLvl);
    }

    if (initialPkm) {
      selectPokemonInCombobox(initialPkm, false, existingItem);
    } else {
      nameHidden.value = '';
      searchInput.value = '';
      updateSelectedPokemonAvatar(null);
      syncToggleBtnIcon();
      renderTiledIngredientPickers(null, null);
      updateRibbonSelectOptions(null);
      updateModalMainSkill(null);
    }

    searchInput.onfocus = () => {
      renderDropdown(searchInput.value.replace(/^No\.\d+\s*/, ''));
    };

    searchInput.oninput = () => {
      syncToggleBtnIcon();
      if (!searchInput.value.trim()) {
        nameHidden.value = '';
        updateSelectedPokemonAvatar(null);
        renderTiledIngredientPickers(null, null);
        updateRibbonSelectOptions(null);
        updateModalMainSkill(null);
      }
      renderDropdown(searchInput.value);
    };

    if (toggleBtn) {
      toggleBtn.onclick = (e) => {
        e.stopPropagation();
        const hasText = !!(searchInput.value && searchInput.value.trim().length > 0);
        if (hasText) {
          searchInput.value = '';
          nameHidden.value = '';
          updateSelectedPokemonAvatar(null);
          syncToggleBtnIcon();
          renderTiledIngredientPickers(null, null);
          updateRibbonSelectOptions(null);
          updateModalMainSkill(null);
          renderDropdown('');
          searchInput.focus();
        } else {
          if (dropdown.style.display === 'block') {
            dropdown.style.display = 'none';
          } else {
            renderDropdown('');
            searchInput.focus();
          }
        }
      };
    }

    // 點擊外面關閉下拉選單
    if (document._boxComboboxClickListener) {
      document.removeEventListener('click', document._boxComboboxClickListener);
    }
    document._boxComboboxClickListener = (e) => {
      if (!e.target.closest('#box-pkm-combobox')) {
        dropdown.style.display = 'none';
      }
    };
    document.addEventListener('click', document._boxComboboxClickListener);
  }

  /* ─── 解鎖食材組合平鋪選擇器 (符合官方解鎖規則：Lv.1=A, Lv.30=A/B, Lv.60=A/B/C) ── */
  function renderTiledIngredientPickers(basePkm, existingItem = null) {
    const stripShell = document.getElementById('box-ing-strip-shell');
    const slots = [
      { key: 'ing1', level: 1, containerId: 'modal-ing-options-1' },
      { key: 'ing2', level: 30, containerId: 'modal-ing-options-2' },
      { key: 'ing3', level: 60, containerId: 'modal-ing-options-3' }
    ];

    if (!basePkm) {
      _restoreStandardIngStripLayout(stripShell);
      slots.forEach(slot => {
        const hiddenInput = document.getElementById(`modal-${slot.key}`);
        const container = document.getElementById(slot.containerId);
        if (hiddenInput) hiddenInput.value = '';
        if (container) container.innerHTML = `<span class="box-ing-placeholder-slot">--</span>`;
      });
      return;
    }

    // 幻之寶可夢（夢幻 / 達克萊伊）：切換至靈感種子多選食材面板
    const mythicalPool = _getMythicalPoolForBox(basePkm);
    if (mythicalPool && stripShell) {
      renderMythicalIngredientPicker(basePkm, mythicalPool, existingItem);
      return;
    }

    _restoreStandardIngStripLayout(stripShell);

    const ingList = (basePkm && basePkm.ingredients && basePkm.ingredients.length > 0)
      ? basePkm.ingredients
      : [{ name: '特選蘋果' }, { name: '暖暖薑' }, { name: '美味尾巴' }];

    const ingA = ingList[0] || { name: '特選蘋果' };
    const ingB = ingList[1] || ingA;
    const ingC = ingList[2] || ingB || ingA;

    // 依照遊戲規則建立各等級可選食材庫
    const rawLv30 = [ingA, ingB];
    const uniqueLv30 = Array.from(new Set(rawLv30.map(i => i.name))).map(n => rawLv30.find(i => i.name === n));

    const rawLv60 = [ingA, ingB, ingC];
    const uniqueLv60 = Array.from(new Set(rawLv60.map(i => i.name))).map(n => rawLv60.find(i => i.name === n));

    const slotConfigs = [
      {
        key: 'ing1',
        level: 1,
        containerId: 'modal-ing-options-1',
        allowed: [ingA],
        defaultVal: (existingItem && existingItem.ing1) || ingA.name // 預設食材 A
      },
      {
        key: 'ing2',
        level: 30,
        containerId: 'modal-ing-options-2',
        allowed: uniqueLv30,
        defaultVal: (existingItem && existingItem.ing2) || ingA.name // 預設食材 A
      },
      {
        key: 'ing3',
        level: 60,
        containerId: 'modal-ing-options-3',
        allowed: uniqueLv60,
        defaultVal: (existingItem && existingItem.ing3) || ingA.name // 預設食材 A
      }
    ];

    slotConfigs.forEach(slot => {
      const hiddenInput = document.getElementById(`modal-${slot.key}`);
      const container = document.getElementById(slot.containerId);
      if (!hiddenInput || !container) return;

      // 檢查 defaultVal 是否在允許列表中
      const isDefaultValid = slot.allowed.some(i => i.name === slot.defaultVal);
      hiddenInput.value = isDefaultValid ? slot.defaultVal : slot.allowed[0].name;

      container.innerHTML = slot.allowed.map(ing => {
        const isSelected = hiddenInput.value === ing.name;
        const ingDisplayName = window.I18N ? window.I18N.getIngredientName(ing.name) : ing.name;
        const rawIconUrl = ing.icon || (window.I18N && window.I18N.getIngredientIcon(ing.name)) || '';
        const iconUrl = (typeof window.mapExternalToLocalAsset === 'function' ? window.mapExternalToLocalAsset(rawIconUrl) : rawIconUrl) || rawIconUrl;

        return `
          <button type="button" class="box-ing-opt-btn ${isSelected ? 'active' : ''}" data-slot="${slot.key}" data-ing="${escapeHtml(ing.name)}" title="${escapeHtml(ingDisplayName)}" aria-label="${escapeHtml(ingDisplayName)}">
            <img src="${iconUrl}" class="box-ing-opt-icon" width="20" height="20" alt="${escapeHtml(ingDisplayName)}" loading="lazy" decoding="async">
          </button>
        `;
      }).join('');

      container.querySelectorAll('.box-ing-opt-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const ingName = btn.getAttribute('data-ing');
          hiddenInput.value = ingName;
          container.querySelectorAll('.box-ing-opt-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
    });
  }

  /* ─── 單行 5 階副技能插槽 + 平鋪副技能選擇盤 ──────────────────── */
  function initSubskillFlowPicker(initialSubskills = []) {
    activeSubskillSlot = 1;

    for (let slot = 1; slot <= 5; slot++) {
      const hiddenInput = document.getElementById(`modal-subskill-${slot}`);
      if (hiddenInput) {
        hiddenInput.value = (initialSubskills && initialSubskills[slot - 1]) || '';
      }
    }

    function updateSubskillUI() {
      // 1. 更新 5 個插槽按鈕
      const boxModal = document.getElementById('box-edit-modal');
      const slotBtns = (boxModal && typeof boxModal.querySelectorAll === 'function')
        ? boxModal.querySelectorAll('.box-subskill-slot-btn')
        : document.querySelectorAll('#box-edit-modal .box-subskill-slot-btn');
      slotBtns.forEach(btn => {
        const slot = parseInt(btn.getAttribute('data-slot'), 10);
        const hiddenInput = document.getElementById(`modal-subskill-${slot}`);
        const curVal = hiddenInput ? hiddenInput.value : '';
        const valBadge = btn.querySelector('.slot-val-badge');

        if (slot === activeSubskillSlot) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }

        if (valBadge) {
          if (!curVal) {
            valBadge.className = 'slot-val-badge slot-val-empty';
            valBadge.textContent = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_slot_empty') : undefined) ?? '-- 未解鎖 --';
          } else {
            const sk = SUBSKILLS_DATA.find(s => s.name === curVal);
            const tier = sk ? sk.tier : 'white';
            const skDisplayName = (typeof window !== 'undefined' ? window.I18N?.getSubSkillName?.(curVal) : undefined) ?? curVal;
            valBadge.className = `slot-val-badge box-subskill-pill subskill-${tier}`;
            valBadge.textContent = skDisplayName;
          }
        }
      });

      // 2. 獲取所有目前已被使用的副技能
      const usedSkills = new Set();
      for (let slot = 1; slot <= 5; slot++) {
        const input = document.getElementById(`modal-subskill-${slot}`);
        if (input && input.value) usedSkills.add(input.value);
      }

      // 3. 渲染平鋪副技能晶片
      ['gold', 'blue', 'white'].forEach(tier => {
        const container = document.getElementById(`subskill-chips-${tier}`);
        if (!container) return;

        const skillsInTier = SUBSKILLS_DATA.filter(s => s.tier === tier);
        container.innerHTML = skillsInTier.map(sk => {
          const skDisplayName = (typeof window !== 'undefined' ? window.I18N?.getSubSkillName?.(sk.name) : undefined) ?? ((typeof window !== 'undefined' ? window.I18N?.field?.(sk, 'name') : undefined) ?? sk.name);
          const isUsed = usedSkills.has(sk.name);
          const usedSuffix = isUsed ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_already_selected') : undefined) ?? '（已選用）') : '';
          return `
            <button type="button" class="box-subskill-chip subskill-${tier} ${isUsed ? 'in-use' : ''}" data-name="${escapeHtml(sk.name)}" ${isUsed ? 'disabled' : ''} title="${escapeHtml(skDisplayName)}${usedSuffix}">
              <span>${escapeHtml(skDisplayName)}</span>
              ${isUsed ? '<span style="font-size:10px;opacity:0.8;">[v]</span>' : ''}
            </button>
          `;
        }).join('');

        container.querySelectorAll('.box-subskill-chip').forEach(chip => {
          chip.addEventListener('click', (e) => {
            e.preventDefault();
            if (chip.disabled || chip.classList.contains('in-use')) return;
            const skName = chip.getAttribute('data-name');
            const targetInput = document.getElementById(`modal-subskill-${activeSubskillSlot}`);
            if (targetInput) {
              targetInput.value = skName;
            }
            // 自動推進到下一個未選取的插槽
            let nextEmptySlot = -1;
            for (let s = 1; s <= 5; s++) {
              const inp = document.getElementById(`modal-subskill-${s}`);
              if (inp && !inp.value) {
                nextEmptySlot = s;
                break;
              }
            }
            if (nextEmptySlot !== -1) {
              activeSubskillSlot = nextEmptySlot;
            } else if (activeSubskillSlot < 5) {
              activeSubskillSlot += 1;
            } else {
              activeSubskillSlot = 1;
            }
            updateSubskillUI();
          });
        });
      });
    }

    // 綁定插槽按鈕點擊
    const boxModalDialog = document.getElementById('box-edit-modal');
    const targetSlotBtns = (boxModalDialog && typeof boxModalDialog.querySelectorAll === 'function')
      ? boxModalDialog.querySelectorAll('.box-subskill-slot-btn')
      : document.querySelectorAll('#box-edit-modal .box-subskill-slot-btn');
    targetSlotBtns.forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const slot = parseInt(btn.getAttribute('data-slot'), 10);
        activeSubskillSlot = slot;
        updateSubskillUI();
      };
    });

    // 綁定清空全部副技能按鈕
    const clearBtn = document.getElementById('box-subskill-clear-all-btn') || document.getElementById('box-subskill-clear-active-btn');
    if (clearBtn) {
      clearBtn.onclick = (e) => {
        e.preventDefault();
        for (let slot = 1; slot <= 5; slot++) {
          const targetInput = document.getElementById(`modal-subskill-${slot}`);
          if (targetInput) {
            targetInput.value = '';
          }
        }
        activeSubskillSlot = 1;
        updateSubskillUI();
      };
    }

    updateSubskillUI();
  }

  /* ─── 開啟編輯/新增彈窗 ─────────────────────────────────── */
  function openBoxEditModal(existingItem = null, screenshotSrc = null) {
    const _boxCaps = _getBoxFormCaps();
    const _maxLv = _boxCaps.THEORETICAL_MAX_LEVEL || 100;
    const _levelInput = document.getElementById('modal-poke-level');
    if (_levelInput) {
      _levelInput.min = '1';
      _levelInput.max = String(_maxLv);
      _levelInput.placeholder = `1~${_maxLv}`;
      if (!_levelInput._dynamicBoundsBound) {
        _levelInput._dynamicBoundsBound = true;
        _levelInput.addEventListener('change', function () {
          const val = parseInt(this.value, 10);
          if (!isNaN(val)) {
            const c = _getBoxFormCaps();
            const m = c.THEORETICAL_MAX_LEVEL || 100;
            if (val > m) this.value = m;
            else if (val < 1) this.value = 1;
          }
        });
      }
    }

    const modal = document.getElementById('box-edit-modal');
    if (!modal) return;

    const hasUid = !!(existingItem && existingItem.uid);
    const isEditOverwrite = !!(hasUid && existingItem._isConflictEditOverwrite);
    const titleEl = document.getElementById('box-modal-title');
    if (titleEl) {
      titleEl.textContent = isEditOverwrite
        ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_edit_overwrite_title') : undefined) ?? '修正並覆蓋更新')
        : (hasUid
          ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_edit_modal_title') : undefined) ?? '編輯寶可夢')
          : (screenshotSrc
            ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_confirm_ocr_entry') : undefined) ?? '截圖辨識確認入庫')
            : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_add_pokemon') : undefined) ?? '手動新增寶可夢')));
    }

    // 填寫預設值
    const form = document.getElementById('box-edit-form');
    if (!form) return;

    form.setAttribute('data-editing-uid', hasUid ? String(existingItem.uid) : '');

    // 截圖預覽區
    const previewContainer = document.getElementById('box-modal-screenshot-preview');
    if (previewContainer) {
      if (screenshotSrc) {
        previewContainer.innerHTML = `
          <div class="box-screenshot-preview-wrap">
            <span class="box-screenshot-preview-tag">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_original_screenshot') : undefined) ?? '原始截圖對照'}</span>
            <img src="${screenshotSrc}" alt="Screenshot" class="box-screenshot-img" width="360" height="640" loading="lazy" decoding="async">
          </div>
        `;
        previewContainer.style.display = 'block';
      } else {
        previewContainer.innerHTML = '';
        previewContainer.style.display = 'none';
      }
    }

    // 1. 初始化寶可夢 Combobox 搜尋選擇器
    initPokemonCombobox(existingItem);

    // 2. 等級 (手動新增不給預設值)
    const levelInput = document.getElementById('modal-poke-level');
    if (levelInput) levelInput.value = existingItem ? (existingItem.level || '') : '';

    // 3. 暱稱
    const nickInput = document.getElementById('modal-poke-nickname');
    if (nickInput) nickInput.value = existingItem ? (existingItem.nickname || '') : '';

    // 4. 性格選單
    const natureSelect = document.getElementById('modal-poke-nature');
    if (natureSelect) {
      natureSelect.innerHTML = NATURE_DATA.map(n => {
        const natDisplayName = window.I18N ? window.I18N.getNatureName(n.name) : n.name;
        const buffLabel = (typeof window !== 'undefined' ? window.I18N?.field?.(n, 'buff') : undefined) ?? n.buff;
        const debuffLabel = (typeof window !== 'undefined' ? window.I18N?.field?.(n, 'debuff') : undefined) ?? n.debuff;
        return `
        <option value="${n.name}" ${existingItem && existingItem.nature === n.name ? 'selected' : (n.name === '固執' && !existingItem ? 'selected' : '')}>
          ${natDisplayName} (${buffLabel}${debuffLabel ? ' / ' + debuffLabel : ''})
        </option>
      `;}).join('');

      if (typeof window.setupCustomSelect === 'function' && !natureSelect._customized) {
        window.setupCustomSelect(natureSelect);
      } else if (natureSelect._customized) {
        natureSelect.dispatchEvent(new Event('sync-ui'));
      }
    }

    // 4.1 淨白薄荷核取方塊
    const mintCheck = document.getElementById('modal-poke-mint');
    if (mintCheck) {
      mintCheck.checked = !!(existingItem && (existingItem.cleanseMint || existingItem.mint));
    }

    // 4.5 睡飽飽獎章選單 (依據選取寶可夢更新動態文案)
    const currentSelectedPkm = existingItem 
      ? allPokemonsRef.find(p => p.id === existingItem.pokemonId || p.name_cn === existingItem.name) 
      : null;
    const ribbonSelect = document.getElementById('modal-poke-ribbon');
    if (ribbonSelect) {
      ribbonSelect.value = String(existingItem && existingItem.ribbon != null ? existingItem.ribbon : '0');
      updateRibbonSelectOptions(currentSelectedPkm);
      if (typeof window.setupCustomSelect === 'function' && !ribbonSelect._customized) {
        window.setupCustomSelect(ribbonSelect);
      } else if (ribbonSelect._customized) {
        ribbonSelect.dispatchEvent(new Event('sync-ui'));
      }
    }

    // 4.6 主技能展示與技能等級選單 (依據該主技能上限動態生成 Lv.1 ~ Lv.max)
    let initialSkillLevel;
    if (existingItem) {
      initialSkillLevel = getEffectiveSkillLevel(existingItem, currentSelectedPkm);
    } else if (currentSelectedPkm) {
      initialSkillLevel = getEffectiveSkillLevel({ level: 30, subskills: [] }, currentSelectedPkm);
    } else {
      initialSkillLevel = 1;
    }
    updateModalMainSkill(currentSelectedPkm, initialSkillLevel);

    // 5. 初始化副技能單行插槽 + 選擇盤
    initSubskillFlowPicker(existingItem ? existingItem.subskills : []);

    const dialog = modal.querySelector ? modal.querySelector('.box-modal-dialog') : null;
    if (dialog && dialog.classList) {
      if (screenshotSrc) {
        dialog.classList.add('has-screenshot');
      } else {
        dialog.classList.remove('has-screenshot');
      }
    }

    const modalBody = modal.querySelector ? modal.querySelector('.box-modal-body') : null;
    if (modalBody) modalBody.scrollTop = 0;

    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    modal.style.display = 'flex';
    if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal);
  }

  function closeBoxEditModal() {
    const modal = document.getElementById('box-edit-modal');
    if (!modal) return;
    const done = () => {
      if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
      const dialog = modal.querySelector ? modal.querySelector('.box-modal-dialog') : null;
      if (dialog && dialog.classList) dialog.classList.remove('has-screenshot');
      if (typeof _notifyBatchEditClosed === 'function') _notifyBatchEditClosed();
      if (window.AppraisalLab && typeof window.AppraisalLab.reopenAfterEdit === 'function') {
        window.AppraisalLab.reopenAfterEdit();
      }
    };
    if (typeof window.animateOverlayClose === 'function') window.animateOverlayClose(modal, done);
    else { modal.style.display = 'none'; done(); }
  }

  /* ─── 儲存編輯表單 ─────────────────────────────────────── */
  function handleFormSave(e) {
    e.preventDefault();
    const form = document.getElementById('box-edit-form');
    if (!form) return;

    const rawEditingUid = form.getAttribute('data-editing-uid');
    const editingUid = (rawEditingUid && rawEditingUid !== 'undefined' && rawEditingUid !== 'null') ? rawEditingUid : '';
    const nameSelect = document.getElementById('modal-poke-name');
    const levelInput = document.getElementById('modal-poke-level');
    const nickInput = document.getElementById('modal-poke-nickname');
    const natureSelect = document.getElementById('modal-poke-nature');
    const ribbonSelect = document.getElementById('modal-poke-ribbon');
    const skillLevelSelect = document.getElementById('modal-poke-skill-level');
    const ing1Select = document.getElementById('modal-ing1');
    const ing2Select = document.getElementById('modal-ing2');
    const ing3Select = document.getElementById('modal-ing3');

    const pokeName = nameSelect ? nameSelect.value : '';
    if (!pokeName) {
      if (typeof showBoxToast === 'function') {
        showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_select_pokemon') : undefined) ?? '請選擇寶可夢！', 'warning');
      }
      document.getElementById('modal-poke-search')?.focus();
      return;
    }

    const parsedLevel = parseInt(levelInput ? levelInput.value : '', 10);
    if (isNaN(parsedLevel) || parsedLevel < 1 || parsedLevel > 100) {
      if (typeof showBoxToast === 'function') {
        showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_invalid_level') : undefined) ?? '請輸入有效的等級 (1 ~ 100)！', 'warning');
      }
      levelInput?.focus();
      return;
    }

    const base = findPokemonBase(pokeName);
    const maxSkillLvl = base && base.main_skill ? getMainSkillMaxLevel(base.main_skill) : 8;
    const rawSkillLevel = skillLevelSelect ? (parseInt(skillLevelSelect.value, 10) || 1) : 1;

    const subskills = [];
    for (let slot = 1; slot <= 5; slot++) {
      const s = document.getElementById(`modal-subskill-${slot}`);
      if (s && s.value) subskills.push(s.value);
    }

    const effectiveFromForm = getEffectiveSkillLevel({
      level: parsedLevel,
      skillLevel: rawSkillLevel,
      subskills: subskills
    }, base);
    const parsedSkillLevel = Math.max(1, Math.min(maxSkillLvl, effectiveFromForm));

    const ribbonVal = ribbonSelect ? (parseInt(ribbonSelect.value, 10) || 0) : 0;
    const mintCheck = document.getElementById('modal-poke-mint');
    const isMintChecked = !!(mintCheck && mintCheck.checked);

    const itemData = {
      uid: editingUid || ('pkm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6)),
      pokemonId: base ? base.id : '',
      name: pokeName,
      type: base ? base.type : '一般',
      specialty: base ? base.specialty : '樹果',
      level: parsedLevel,
      skillLevel: parsedSkillLevel,
      nickname: nickInput ? nickInput.value.trim() : '',
      nature: natureSelect ? natureSelect.value : '坦率',
      cleanseMint: isMintChecked,
      ribbon: ribbonVal,
      ing1: ing1Select ? ing1Select.value : '',
      ing2: ing2Select ? ing2Select.value : '',
      ing3: ing3Select ? ing3Select.value : '',
      subskills: subskills,
      createdAt: editingUid ? (userBox.find(p => p.uid === editingUid)?.createdAt || Date.now()) : Date.now(),
      updatedAt: Date.now()
    };

    if (typeof isBatchStagingEditActive === 'function' && isBatchStagingEditActive()) {
      if (typeof _receiveStagedEditSave === 'function') {
        _receiveStagedEditSave(itemData);
      }
      closeBoxEditModal();
      return;
    }

    if (editingUid) {
      const idx = userBox.findIndex(p => p.uid === editingUid);
      if (idx !== -1) userBox[idx] = itemData;
      else userBox.unshift(itemData);
    } else {
      userBox.unshift(itemData);
    }

    if (typeof _notifyBatchEditSaved === 'function') _notifyBatchEditSaved();
    saveUserBox();
    closeBoxEditModal();
    renderBox();
  }

  /* ─── 截圖辨識相似寶可夢比對與覆蓋確認彈窗 ───────────────────────── */
  function _normBoxPkmId(id) {
    if (id == null) return '';
    return String(id).trim().replace(/^0+(?=\d)/, '');
  }

  function _isSubskillSeedCompatible(skA, skB) {
    if (!skA || !skB) return true;
    if (skA === skB) return true;
    const stripTier = (s) => String(s).replace(/[SML]$/i, '').trim();
    const baseA = stripTier(skA);
    const baseB = stripTier(skB);
    return !!(baseA && baseB && baseA === baseB && /[SML]$/i.test(skA) && /[SML]$/i.test(skB));
  }

  function _getPkmIngPoolKey(base) {
    if (!base || !Array.isArray(base.ingredients) || base.ingredients.length === 0) return '';
    return base.ingredients.map(i => (typeof i === 'string' ? i : (i && i.name) || '')).filter(Boolean).join('|');
  }

  function findSimilarPokemonInBox(parsed, customList) {
    const list = customList || (typeof userBox !== 'undefined' ? userBox : []);
    if (!parsed || (!parsed.name && !parsed.pokemonId && !parsed.pkmId) || !list || list.length === 0) return null;
    const pkmName = (parsed.name || '').trim();
    const pkmId = _normBoxPkmId(parsed.pokemonId || parsed.pkmId);
    const parsedBase = (typeof findPokemonBase === 'function') ? findPokemonBase(pkmId || pkmName) : null;
    const parsedResolvedId = parsedBase ? _normBoxPkmId(parsedBase.id) : pkmId;
    const parsedIngPool = _getPkmIngPoolKey(parsedBase);

    // 1. 同品種或同進化家族候選池 (支援 "009"==="9"、多語名稱解析與進化前後比對)
    const candidates = list.map(p => {
      if (!p) return null;
      const cName = (p.name || '').trim();
      const cId = _normBoxPkmId(p.pokemonId || p.pkmId);
      const candBase = (typeof findPokemonBase === 'function') ? findPokemonBase(cId || cName) : null;
      const candResolvedId = candBase ? _normBoxPkmId(candBase.id) : cId;

      const isSameSpecies = (pkmName && cName && cName === pkmName) ||
                            (parsedResolvedId && candResolvedId && parsedResolvedId === candResolvedId);
      let isSameEvoLine = false;
      if (!isSameSpecies && parsedBase && candBase && parsedIngPool && parsedIngPool === _getPkmIngPoolKey(candBase)) {
        if (parsedBase.specialty && candBase.specialty && parsedBase.specialty === candBase.specialty) {
          isSameEvoLine = true;
        }
      }
      if (!isSameSpecies && !isSameEvoLine) return null;
      return { cand: p, isSameSpecies, isSameEvoLine };
    }).filter(Boolean);

    if (candidates.length === 0) return null;

    // 2. 計算相似度權重分數 (支援銀種副技能升級、單槽容錯、進化後比對)
    let bestCandidate = null;
    let maxScore = -1;

    candidates.forEach(({ cand, isSameSpecies, isSameEvoLine }) => {
      const parsedSks = (parsed.subskills || []).filter(Boolean);
      const candSks = (cand.subskills || []).filter(Boolean);
      const minSlot = Math.min(parsedSks.length, candSks.length);
      let exactSkMatch = 0;
      let seedSkMatch = 0;
      let skMismatch = 0;
      for (let s = 0; s < minSlot; s++) {
        if (parsedSks[s] === candSks[s]) {
          exactSkMatch++;
        } else if (_isSubskillSeedCompatible(parsedSks[s], candSks[s])) {
          seedSkMatch++;
        } else {
          skMismatch++;
        }
      }
      const totalSkCompatible = exactSkMatch + seedSkMatch;

      // 嚴格防誤判：若副技能有 2 格以上不合，或比對槽數 < 3 卻有不合，則視為不同隻
      if (skMismatch >= 2 || (minSlot < 3 && skMismatch > 0)) return;
      if (skMismatch === 1 && totalSkCompatible < 3) return;

      const pIngs = [
        parsed.ing1 || (parsed.ingredients && parsed.ingredients[0]) || '',
        parsed.ing2 || (parsed.ingredients && parsed.ingredients[1]) || '',
        parsed.ing3 || (parsed.ingredients && parsed.ingredients[2]) || ''
      ];
      const cIngs = [
        cand.ing1 || (cand.ingredients && cand.ingredients[0]) || '',
        cand.ing2 || (cand.ingredients && cand.ingredients[1]) || '',
        cand.ing3 || (cand.ingredients && cand.ingredients[2]) || ''
      ];
      let ingMatchCount = 0;
      let ingMismatch = 0;
      for (let k = 0; k < 3; k++) {
        if (pIngs[k] && cIngs[k]) {
          if (pIngs[k] === cIngs[k]) ingMatchCount++;
          else ingMismatch++;
        }
      }
      // 若食材有 2 格以上不合，或食1不合且副技能不足 4 格吻合，視為不同隻
      if (ingMismatch >= 2) return;
      if (ingMismatch === 1 && !(ingMatchCount >= 2 && totalSkCompatible >= 3)) return;

      const natMatch = !!(parsed.nature && cand.nature && parsed.nature.trim() === cand.nature.trim());
      const natBothSpecified = !!(parsed.nature && cand.nature);
      // 性格不同僅在 4 格以上副技能＋3 格食材全吻合（如淨白薄荷或單欄誤判）才放行
      if (natBothSpecified && !natMatch && !(exactSkMatch >= 4 && ingMatchCount >= 3)) return;

      // 進化家族比對要求更嚴格：須同性格＋至少 3 格相容副技能＋至少 2 格相符食材
      if (isSameEvoLine && !(natMatch && totalSkCompatible >= 3 && ingMatchCount >= 2)) return;

      let score = isSameSpecies ? 20 : 12;
      if (natMatch) score += 35;
      score += ingMatchCount * 12;
      score += exactSkMatch * 10 + seedSkMatch * 8;
      if (skMismatch > 0) score -= 12;
      if (ingMismatch > 0) score -= 10;

      if (parsed.nickname && cand.nickname && parsed.nickname.trim() === cand.nickname.trim()) {
        score += 20;
      }

      const oldLvl = Number(cand.level) || 1;
      const newLvl = Number(parsed.level) || 1;
      if (newLvl >= oldLvl) score += 10;
      else if (Math.abs(newLvl - oldLvl) <= 10) score += 5;

      if (score > maxScore) {
        maxScore = score;
        bestCandidate = cand;
      }
    });

    const threshold = (candidates.length === 1) ? 35 : 45;
    if (bestCandidate && maxScore >= threshold) {
      return bestCandidate;
    }
    return null;
  }

  function comparePokemonDetails(existing, parsed) {
    const comparisons = [];

    // 0. 進化形態 (僅於進化前後品種不同時加入)
    const oldSpeciesName = (existing.name || '').trim();
    const newSpeciesName = (parsed.name || oldSpeciesName).trim();
    const oldSpeciesId = _normBoxPkmId(existing.pokemonId || existing.pkmId);
    const newSpeciesId = _normBoxPkmId(parsed.pokemonId || parsed.pkmId || oldSpeciesId);
    if ((oldSpeciesId && newSpeciesId && oldSpeciesId !== newSpeciesId) || (oldSpeciesName && newSpeciesName && oldSpeciesName !== newSpeciesName)) {
      const oldDisp = (typeof window !== 'undefined' && window.I18N?.getPokemonName) ? window.I18N.getPokemonName(oldSpeciesName) : oldSpeciesName;
      const newDisp = (typeof window !== 'undefined' && window.I18N?.getPokemonName) ? window.I18N.getPokemonName(newSpeciesName) : newSpeciesName;
      comparisons.push({
        field: 'species',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_species_evolved') : undefined) ?? '進化形態',
        isSame: false,
        oldHtml: escapeHtml(oldDisp),
        newHtml: escapeHtml(newDisp)
      });
    }

    // 1. 等級
    const oldLevel = Number(existing.level) || 1;
    const newLevel = Number(parsed.level) || oldLevel;
    comparisons.push({
      field: 'level',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_level') : undefined) ?? '等級',
      isSame: oldLevel === newLevel,
      oldHtml: `Lv.${oldLevel}`,
      newHtml: `Lv.${newLevel}`
    });

    // 2. 暱稱
    const oldNick = existing.nickname ? existing.nickname.trim() : '';
    const newNick = parsed.nickname ? parsed.nickname.trim() : '';
    const isNickSame = !newNick || (oldNick === newNick);
    const unsetText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_none_unset') : undefined) ?? '未設定';
    comparisons.push({
      field: 'nickname',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_nickname') : undefined) ?? '自訂暱稱',
      isSame: isNickSame,
      oldHtml: oldNick ? escapeHtml(oldNick) : `<span style="color:var(--text-muted);">${unsetText}</span>`,
      newHtml: newNick ? escapeHtml(newNick) : (oldNick ? `<span style="color:var(--text-muted);">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_retain_nickname', { nickname: escapeHtml(oldNick) }) : undefined) ?? `(維持原暱稱：${escapeHtml(oldNick)})`}</span>` : `<span style="color:var(--text-muted);">${unsetText}</span>`)
    });

    // 3. 主技能等級
    const oldSkillLvl = Number(existing.skillLevel || existing.mainSkillLevel) || 1;
    const newSkillLvl = Number(parsed.skillLevel || parsed.mainSkillLevel) || oldSkillLvl;
    comparisons.push({
      field: 'skillLevel',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_main_skill_level') : undefined) ?? '主技能等級',
      isSame: oldSkillLvl === newSkillLvl,
      oldHtml: `Lv.${oldSkillLvl}`,
      newHtml: `Lv.${newSkillLvl}`
    });

    // 4. 性格
    const oldNat = existing.nature || '坦率';
    const newNat = parsed.nature || oldNat;
    const oldNatName = (window.I18N && typeof window.I18N.getNatureName === 'function') ? window.I18N.getNatureName(oldNat) : oldNat;
    const newNatName = (window.I18N && typeof window.I18N.getNatureName === 'function') ? window.I18N.getNatureName(newNat) : newNat;
    comparisons.push({
      field: 'nature',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_nature') : undefined) ?? '性格',
      isSame: oldNat === newNat,
      oldHtml: escapeHtml(oldNatName),
      newHtml: escapeHtml(newNatName)
    });

    // 5. 淨白薄荷
    const oldMint = !!(existing.cleanseMint || existing.mint);
    const newMint = !!(parsed.cleanseMint || parsed.useMint);
    const mintUsedText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_mint_used') : undefined) ?? '已消除效果';
    const mintNoneText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_mint_none') : undefined) ?? '未消除';
    comparisons.push({
      field: 'cleanseMint',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_cleanse_mint') : undefined) ?? '淨白薄荷',
      isSame: oldMint === newMint,
      oldHtml: oldMint ? mintUsedText : mintNoneText,
      newHtml: newMint ? mintUsedText : mintNoneText
    });

    // 6. 睡飽飽獎章
    const oldRibbon = Number(existing.ribbon) || 0;
    const newRibbon = (parsed.ribbon !== undefined) ? (Number(parsed.ribbon) || 0) : oldRibbon;
    const getRibbonLabel = (val) => {
      if (val === 1) return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_ribbon_1') : undefined) ?? '200 小時 (+1 上限)';
      if (val === 2) return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_ribbon_2') : undefined) ?? '500 小時 (+3 上限 · 幫速)';
      if (val === 3) return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_ribbon_3') : undefined) ?? '1000 小時 (+6 上限)';
      if (val === 4) return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_ribbon_4') : undefined) ?? '2000 小時 (+8 上限 · 最大幫速)';
      return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_ribbon_0') : undefined) ?? '未佩戴 (0h)';
    };
    comparisons.push({
      field: 'ribbon',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_ribbon') : undefined) ?? '睡飽飽獎章',
      isSame: oldRibbon === newRibbon,
      oldHtml: getRibbonLabel(oldRibbon),
      newHtml: getRibbonLabel(newRibbon)
    });

    // 7. 食材組合 (純圖示展示，不顯示文字名稱)
    const renderIngIconsHtml = (item, refLv) => {
      const ings = [item.ing1, item.ing2, item.ing3];
      const unlockLvs = [1, 30, 60];
      return `<div class="conflict-ing-strip">${ings.map((ing, idx) => {
        if (!ing || ing === '--') return '<span class="conflict-ing-empty">--</span>';
        const displayName = (typeof window !== 'undefined' ? window.I18N?.getIngredientName?.(ing) : undefined) ?? ing;
        const iconUrl = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientIcon === 'function')
          ? window.I18N.getIngredientIcon(ing)
          : '';
        const lockedClass = (typeof refLv === 'number' && refLv < unlockLvs[idx]) ? ' is-locked' : '';
        if (iconUrl) {
          return `<img src="${iconUrl}" class="conflict-ing-icon${lockedClass}" width="22" height="22" alt="${escapeHtml(displayName)}" title="${escapeHtml(displayName)}" loading="lazy" decoding="async">`;
        }
        return `<span class="conflict-ing-empty${lockedClass}" title="${escapeHtml(displayName)}">--</span>`;
      }).join('')}</div>`;
    };
    comparisons.push({
      field: 'ingredients',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_ingredients_combo') : undefined) ?? '食材組合 (Lv1/30/60)',
      isSame: (existing.ing1 === parsed.ing1 && existing.ing2 === parsed.ing2 && existing.ing3 === parsed.ing3),
      oldHtml: renderIngIconsHtml(existing, oldLevel),
      newHtml: renderIngIconsHtml(parsed, newLevel)
    });

    // 8. 副技能組合 (遊戲同款分階標籤展示，不使用純文字)
    const oldSks = (existing.subskills || []).slice(0, 5);
    const newSks = (parsed.subskills || []).slice(0, 5);
    const isSksSame = (oldSks.length === newSks.length) && oldSks.every((sk, i) => sk === newSks[i]);
    const getConflictSkillTier = (name) => {
      if (!name) return 'white';
      const found = Array.isArray(SUBSKILLS_DATA) ? SUBSKILLS_DATA.find(s => s.name === name || s.name_en === name) : null;
      return (found && found.tier) ? found.tier : 'white';
    };
    const renderSubskillChipsHtml = (sks, refLv) => {
      if (!sks || sks.length === 0) return `<span class="conflict-muted-val">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_none') : undefined) ?? '無'}</span>`;
      const unlockLvs = [10, 25, 50, 70, 80];
      return `<div class="conflict-diff-subskills">${sks.map((s, idx) => {
        const sName = (typeof window !== 'undefined' ? window.I18N?.getSubSkillName?.(s) : undefined) ?? s;
        const tier = getConflictSkillTier(s);
        const lockedClass = (typeof refLv === 'number' && refLv < unlockLvs[idx]) ? ' subskill-locked' : '';
        return `<span class="conflict-subskill-chip subskill-${tier}${lockedClass}">${escapeHtml(sName)}</span>`;
      }).join('')}</div>`;
    };
    comparisons.push({
      field: 'subskills',
      label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_subskills') : undefined) ?? '副技能組合',
      isSame: isSksSame,
      oldHtml: renderSubskillChipsHtml(oldSks, oldLevel),
      newHtml: renderSubskillChipsHtml(newSks, newLevel)
    });

    return comparisons;
  }

  function isExactPokemonMatch(existing, parsed) {
    if (!existing || !parsed) return false;
    const comps = comparePokemonDetails(existing, parsed);
    return comps.length > 0 && comps.every(c => c.isSame);
  }

  function openPokemonConflictModal(parsedData, existingCandidate, imgSrc, batchCallbacks) {
    if (typeof document === 'undefined') return;
    let modal = document.getElementById('box-conflict-modal');
    if (!modal) return;

    const targetIdOrName = parsedData.pokemonId || parsedData.name || existingCandidate.pokemonId || existingCandidate.name;
    const base = findPokemonBase(targetIdOrName) || findPokemonBase(existingCandidate.pokemonId || existingCandidate.name);
    const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
      ? (base ? window.I18N.getPokemonName(base) : window.I18N.getPokemonName(parsedData.name || existingCandidate.name || ''))
      : (parsedData.name || existingCandidate.name || (base ? (base.name_cn || base.name_en) : ''));
    const effectiveNick = (parsedData.nickname && parsedData.nickname.trim())
      ? parsedData.nickname.trim()
      : (existingCandidate.nickname ? existingCandidate.nickname.trim() : '');
    const rawIcon = (base && window.getItemIcon) ? window.getItemIcon(base) : (base ? (base.icon_url || base.icon) : '');
    const iconUrl = (rawIcon && typeof window.mapExternalToLocalAsset === 'function') ? (window.mapExternalToLocalAsset(rawIcon) || rawIcon) : rawIcon;

    const comparisons = comparePokemonDetails(existingCandidate, parsedData);
    const diffMap = {};
    comparisons.forEach(c => { diffMap[c.field] = c; });
    const diffItems = comparisons.filter(c => !c.isSame);

    const updatedTag = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_tag_updated') : undefined) ?? '已更新';
    const inBoxLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_in_box') : undefined) ?? '倉庫現有';
    const newShotLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_new_screenshot') : undefined) ?? '截圖新值';

    // Summary banner (精簡狀態列：僅特別標注有更新的項目數量，支援批次進度顯示)
    const summaryEl = document.getElementById('box-conflict-summary');
    if (summaryEl) {
      const uidText = existingCandidate.uid ? `UID: ${existingCandidate.uid.slice(-8)}` : '';
      const updatesLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_updates') : undefined) ?? '項更新';
      const allSameText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_conflict_all_same') : undefined) ?? '資料完全相同';
      const batchPillHtml = (batchCallbacks && batchCallbacks.total > 1)
        ? `<span class="conflict-batch-pill">${escapeHtml((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_progress', { current: batchCallbacks.current, total: batchCallbacks.total }) : undefined) ?? `批次確認 ${batchCallbacks.current} / ${batchCallbacks.total}`)}</span>`
        : '';
      const abortBtnHtml = (batchCallbacks && typeof batchCallbacks.onAbort === 'function')
        ? `<button type="button" id="box-conflict-batch-abort-btn" class="box-batch-mini-btn is-abort">${escapeHtml((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_abort') : undefined) ?? '結束批次')}</button>`
        : '';
      summaryEl.innerHTML = `
        <div class="box-conflict-summary-meta">
          ${batchPillHtml}
          <span class="box-conflict-pkm-sub">${escapeHtml(uidText)}</span>
        </div>
        <div class="box-conflict-pills">
          ${diffItems.length > 0
            ? `<span class="conflict-badge-diff">${diffItems.length} ${updatesLabel}</span>`
            : `<span class="conflict-badge-same">${allSameText}</span>`}
          ${abortBtnHtml}
        </div>
      `;
      const abortBtn = document.getElementById('box-conflict-batch-abort-btn');
      if (abortBtn && batchCallbacks && typeof batchCallbacks.onAbort === 'function') {
        abortBtn.onclick = () => batchCallbacks.onAbort();
      }
    }

    // Main body: (1) 僅對有修改的項目特別標注；(2) 下方以評測卡上半部樣式呈現完整視覺總覽（未變動欄位不贅述標注）
    const listEl = document.getElementById('box-conflict-list');
    if (listEl) {
      const oldLv = Number(existingCandidate.level) || 1;
      const newLv = Number(parsedData.level) || oldLv;
      const newSkillLvl = Number(parsedData.skillLevel || parsedData.mainSkillLevel) || Number(existingCandidate.skillLevel || existingCandidate.mainSkillLevel) || 1;
      const newRibbon = (parsedData.ribbon !== undefined) ? (Number(parsedData.ribbon) || 0) : (Number(existingCandidate.ribbon) || 0);
      const newNat = parsedData.nature || existingCandidate.nature || '坦率';
      const newMint = (parsedData.cleanseMint !== undefined || parsedData.useMint !== undefined)
        ? !!(parsedData.cleanseMint || parsedData.useMint)
        : !!(existingCandidate.cleanseMint || existingCandidate.mint);
      const newIngs = [
        parsedData.ing1 || existingCandidate.ing1 || '',
        parsedData.ing2 || existingCandidate.ing2 || '',
        parsedData.ing3 || existingCandidate.ing3 || ''
      ];
      const oldSks = (existingCandidate.subskills || []).slice(0, 5);
      const newSks = ((parsedData.subskills && parsedData.subskills.length > 0) ? parsedData.subskills : oldSks).slice(0, 5);

      const berry = (base && typeof window !== 'undefined' && typeof window.getPokemonBerry === 'function')
        ? window.getPokemonBerry(base)
        : (base && base.berry ? base.berry : { name: '', icon: '' });
      const berryName = (berry && berry.name && window.I18N?.getBerryName) ? window.I18N.getBerryName(berry.name) : (berry && berry.name ? berry.name : '');
      const specIconHtml = (base && base.specialty && window.I18N && typeof window.I18N.getSpecialtyIconHtml === 'function')
        ? window.I18N.getSpecialtyIconHtml(base.specialty, 18, 'conflict-spec-icon-wrap')
        : '';
      const ribbonCarryMap = { 0: 0, 1: 1, 2: 3, 3: 6, 4: 8 };
      const ribbonCarry = ribbonCarryMap[newRibbon] || 0;
      const basePath = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
      const carryText = (typeof window !== 'undefined' ? window.I18N?.t?.('lab.t_carry') : undefined) ?? '持有';
      const isRibbonDiff = !!(diffMap.ribbon && !diffMap.ribbon.isSame);
      const ribbonHtml = newRibbon > 0 ? `
        <span class="conflict-ribbon-badge${isRibbonDiff ? ' is-diff' : ''}">
          <img src="${basePath}assets/ribbons/ribbon_lv${newRibbon}.webp" class="conflict-ribbon-icon" width="14" height="14" decoding="async" alt="Ribbon">
          <span>+${ribbonCarry} ${escapeHtml(carryText)}</span>
        </span>
      ` : '';

      const rawMainSkill = (base && base.main_skill) ? base.main_skill : '';
      const mainSkillName = (rawMainSkill && window.I18N && typeof window.I18N.getMainSkillName === 'function')
        ? window.I18N.getMainSkillName(rawMainSkill)
        : rawMainSkill;

      const unlockIngLvs = [1, 30, 60];
      const ingIconsHtml = newIngs.map((ing, idx) => {
        if (!ing || ing === '--') return '';
        const ingDisp = (typeof window !== 'undefined' ? window.I18N?.getIngredientName?.(ing) : undefined) ?? ing;
        const ingIcon = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientIcon === 'function')
          ? window.I18N.getIngredientIcon(ing)
          : '';
        const lockCls = newLv < unlockIngLvs[idx] ? ' is-locked' : '';
        return ingIcon
          ? `<img src="${ingIcon}" class="conflict-ing-icon${lockCls}" width="22" height="22" alt="${escapeHtml(ingDisp)}" title="${escapeHtml(ingDisp)}" loading="lazy" decoding="async">`
          : '';
      }).join('');

      const natObj = Array.isArray(NATURE_DATA) ? NATURE_DATA.find(n => n.name === newNat || n.name_en === newNat) : null;
      const natDispName = (window.I18N && typeof window.I18N.getNatureName === 'function') ? window.I18N.getNatureName(newNat) : newNat;
      const natTagLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_nature') : undefined) ?? '性格';
      let natEffectHtml = '';
      if (newMint) {
        const mintNeutral = (typeof window !== 'undefined' ? window.I18N?.t?.('lab.t_nature_mint_neutral') : undefined) ?? '已使用淨白薄荷消除個性效果';
        natEffectHtml = `<div class="conflict-nature-effects"><div class="conflict-nature-neutral is-mint">${escapeHtml(mintNeutral)}</div></div>`;
      } else if (natObj && natObj.buff && natObj.buff !== '無增減') {
        const buffLbl = ((typeof window !== 'undefined' ? window.I18N?.field?.(natObj, 'buff') : undefined) ?? natObj.buff).replace(/[▲▼]/g, '').trim();
        const debuffLbl = ((typeof window !== 'undefined' ? window.I18N?.field?.(natObj, 'debuff') : undefined) ?? natObj.debuff).replace(/[▲▼]/g, '').trim();
        natEffectHtml = `
          <div class="conflict-nature-effects">
            <div class="conflict-nature-eff-row is-buff"><span>${escapeHtml(buffLbl)}</span><span class="conflict-arrows-up">▲▲</span></div>
            <div class="conflict-nature-eff-row is-debuff"><span>${escapeHtml(debuffLbl)}</span><span class="conflict-arrows-down">▼▼</span></div>
          </div>
        `;
      } else {
        const neutralText = (typeof window !== 'undefined' ? window.I18N?.t?.('lab.t_nature_neutral') : undefined) ?? '沒有性格帶來的特色';
        natEffectHtml = `<div class="conflict-nature-effects"><div class="conflict-nature-neutral">${escapeHtml(neutralText)}</div></div>`;
      }

      const getSkillTierLocal = (name) => {
        if (!name) return 'white';
        const found = Array.isArray(SUBSKILLS_DATA) ? SUBSKILLS_DATA.find(s => s.name === name || s.name_en === name) : null;
        return (found && found.tier) ? found.tier : 'white';
      };
      const subskillsGridHtml = [10, 25, 50, 70, 80].map((lv, idx) => {
        const rawSk = newSks[idx] || '';
        const skName = rawSk ? ((typeof window !== 'undefined' ? window.I18N?.getSubSkillName?.(rawSk) : undefined) ?? rawSk) : '--';
        const tier = getSkillTierLocal(rawSk);
        const lockCls = newLv < lv ? ' subskill-locked' : '';
        const changedCls = (oldSks[idx] || '') !== rawSk ? ' is-slot-diff' : '';
        return `<div class="conflict-subskill-pill subskill-${tier}${lockCls}${changedCls}" title="Lv.${lv} ${escapeHtml(skName)}"><span class="conflict-subskill-name">${escapeHtml(skName)}</span></div>`;
      }).join('');

      const isProfileDiff = !!(
        (diffMap.species && !diffMap.species.isSame) ||
        (diffMap.level && !diffMap.level.isSame) ||
        (diffMap.nickname && !diffMap.nickname.isSame) ||
        (diffMap.skillLevel && !diffMap.skillLevel.isSame) ||
        isRibbonDiff ||
        (diffMap.ingredients && !diffMap.ingredients.isSame)
      );
      const isIngDiff = !!(diffMap.ingredients && !diffMap.ingredients.isSame);
      const isNatureDiff = !!((diffMap.nature && !diffMap.nature.isSame) || (diffMap.cleanseMint && !diffMap.cleanseMint.isSame));
      const isSubskillsDiff = !!(diffMap.subskills && !diffMap.subskills.isSame);

      // 1. 僅針對有修改的項目顯示醒目對比列
      const diffRowsHtml = diffItems.map(item => `
        <div class="box-conflict-row is-diff">
          <div class="conflict-row-field">
            <span class="conflict-field-name">${item.label}</span>
            <span class="conflict-status-tag tag-diff">${updatedTag}</span>
          </div>
          <div class="conflict-values-grid">
            <div class="conflict-val-col col-existing">
              <span class="conflict-val-label">${inBoxLabel}</span>
              <div class="conflict-val-content">${item.oldHtml}</div>
            </div>
            <div class="conflict-val-arrow">→</div>
            <div class="conflict-val-col col-parsed">
              <span class="conflict-val-label">${newShotLabel}</span>
              <div class="conflict-val-content">${item.newHtml}</div>
            </div>
          </div>
        </div>
      `).join('');

      // 2. 圖二上半部視覺化總覽卡 (純淨無外框，僅標注有變更之欄位)
      const visualPreviewHtml = `
        <div class="conflict-visual-card">
          <div class="conflict-profile-row">
            <div class="conflict-avatar-wrap">
              ${iconUrl ? `<img src="${iconUrl}" class="conflict-avatar-img" width="60" height="60" alt="${escapeHtml(pkmDisplayName)}" decoding="async" onerror="if(typeof handlePokemonIconError==='function'){handlePokemonIconError(this)}">` : ''}
              <span class="conflict-lv-badge${diffMap.level && !diffMap.level.isSame ? ' is-lv-diff' : ''}">Lv. ${newLv}</span>
            </div>
            <div class="conflict-profile-info">
              <div class="conflict-profile-top">
                <div class="conflict-name-line">
                  <span class="conflict-pkm-name">${escapeHtml(pkmDisplayName)}</span>
                  ${effectiveNick ? `<span class="conflict-pkm-nick">(${escapeHtml(effectiveNick)})</span>` : ''}
                  ${berry && berry.icon ? `<img src="${typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(berry.icon) : berry.icon}" class="conflict-berry-icon" width="18" height="18" alt="${escapeHtml(berryName)}" title="${escapeHtml(berryName)}" decoding="async">` : ''}
                  ${specIconHtml}
                  ${ribbonHtml}
                </div>
                ${isProfileDiff ? `<span class="conflict-status-tag tag-diff">${updatedTag}</span>` : ''}
              </div>
              <div class="conflict-profile-sub">
                ${mainSkillName ? `<span class="conflict-ms-name">${escapeHtml(mainSkillName)}</span>` : ''}
                <span class="conflict-ms-lv${diffMap.skillLevel && !diffMap.skillLevel.isSame ? ' is-diff' : ''}">Lv.${newSkillLvl}</span>
                <div class="conflict-ing-strip${isIngDiff ? ' is-diff' : ''}">${ingIconsHtml}</div>
              </div>
            </div>
          </div>

          <div class="conflict-nature-section">
            <div class="conflict-nature-wrap">
              <div class="conflict-nature-capsule${isNatureDiff ? ' is-diff' : ''}">
                <span class="conflict-nature-tag">${escapeHtml(natTagLabel)}</span>
                <span class="conflict-nature-name">${escapeHtml(natDispName)}</span>
              </div>
              ${natEffectHtml}
            </div>
            ${isNatureDiff ? `<span class="conflict-status-tag tag-diff">${updatedTag}</span>` : ''}
          </div>

          <div class="conflict-subskills-section">
            ${isSubskillsDiff ? `<div class="conflict-section-head"><span class="conflict-field-name">${escapeHtml((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_subskills') : undefined) ?? '副技能組合')}</span><span class="conflict-status-tag tag-diff">${updatedTag}</span></div>` : ''}
            <div class="conflict-subskills-grid">
              ${subskillsGridHtml}
            </div>
          </div>
        </div>
      `;

      listEl.innerHTML = diffRowsHtml + visualPreviewHtml;
    }

    // Bind action buttons (同步支援單張與批次逐張確認佇列)
    const overwriteBtn = document.getElementById('box-conflict-overwrite-btn');
    if (overwriteBtn) {
      overwriteBtn.onclick = () => {
        if (batchCallbacks && typeof batchCallbacks.onStageOverwrite === 'function') {
          const mergedDraft = buildMergedOverwriteDraft(parsedData, existingCandidate);
          closePokemonConflictModal();
          batchCallbacks.onStageOverwrite(mergedDraft, existingCandidate);
          return;
        }
        executePokemonOverwrite(parsedData, existingCandidate);
        if (batchCallbacks && typeof batchCallbacks.onOverwrite === 'function') {
          batchCallbacks.onOverwrite();
        }
      };
    }

    const editOverwriteBtn = document.getElementById('box-conflict-edit-overwrite-btn');
    if (editOverwriteBtn) {
      editOverwriteBtn.onclick = () => {
        const mergedDraft = buildMergedOverwriteDraft(parsedData, existingCandidate);
        closePokemonConflictModal();
        if (batchCallbacks && typeof batchCallbacks.onEditOverwrite === 'function') {
          batchCallbacks.onEditOverwrite(mergedDraft);
        } else {
          openBoxEditModal(mergedDraft, imgSrc);
        }
      };
    }

    const saveNewBtn = document.getElementById('box-conflict-savenew-btn');
    if (saveNewBtn) {
      saveNewBtn.onclick = () => {
        closePokemonConflictModal();
        if (batchCallbacks && typeof batchCallbacks.onSaveNew === 'function') {
          batchCallbacks.onSaveNew();
        } else {
          openBoxEditModal(parsedData, imgSrc);
        }
      };
    }

    const cancelBtn = document.getElementById('box-conflict-cancel-btn');
    if (cancelBtn) {
      const cancelSpan = cancelBtn.querySelector ? cancelBtn.querySelector('span') : null;
      const defaultCancelText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.conflict_btn_cancel') : undefined) ?? '取消';
      const skipText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_skip') : undefined) ?? '略過此張';
      const btnLabel = (batchCallbacks && batchCallbacks.total > 1) ? skipText : defaultCancelText;
      if (cancelSpan) cancelSpan.textContent = btnLabel;
      else cancelBtn.textContent = btnLabel;

      cancelBtn.onclick = () => {
        closePokemonConflictModal();
        if (batchCallbacks && typeof batchCallbacks.onSkip === 'function') {
          batchCallbacks.onSkip();
        }
      };
    }

    modal.onclick = (e) => {
      if (e.target === modal) {
        closePokemonConflictModal();
        if (batchCallbacks && typeof batchCallbacks.onSkip === 'function') {
          batchCallbacks.onSkip();
        }
      }
    };

    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    modal.style.display = 'flex';
    if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
      document.body.classList.add('modal-open');
    }
    if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal);
  }

  function closePokemonConflictModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('box-conflict-modal');
    if (!modal) return;
    const done = () => {
      if (document.body && document.body.classList && typeof document.body.classList.remove === 'function') {
        document.body.classList.remove('modal-open');
      }
      if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
    };
    if (typeof window.animateOverlayClose === 'function') {
      window.animateOverlayClose(modal, done);
    } else {
      modal.style.display = 'none';
      done();
    }
  }

  function buildMergedOverwriteDraft(parsedData, existingCandidate) {
    const p = parsedData || {};
    const ex = existingCandidate || {};
    const base = (typeof findPokemonBase === 'function')
      ? findPokemonBase(p.pokemonId || p.name || ex.pokemonId || ex.name)
      : null;
    const resolvedSubskills = (Array.isArray(p.subskills) && p.subskills.length > 0)
      ? p.subskills.slice()
      : (Array.isArray(ex.subskills) ? ex.subskills.slice() : []);
    const resolvedMint = p.cleanseMint !== undefined
      ? !!p.cleanseMint
      : (p.useMint !== undefined ? !!p.useMint : !!(ex.cleanseMint || ex.mint));
    const resolvedSkillLv = p.skillLevel !== undefined
      ? Number(p.skillLevel)
      : (p.mainSkillLevel !== undefined ? Number(p.mainSkillLevel) : (ex.skillLevel != null ? Number(ex.skillLevel) : undefined));
    const resolvedNickname = (p.nickname && String(p.nickname).trim())
      ? String(p.nickname).trim()
      : (ex.nickname || '');
    return {
      uid: ex.uid || '',
      pokemonId: (base && base.id) || p.pokemonId || ex.pokemonId || '',
      name: p.name || ex.name || '',
      level: p.level != null ? (Number(p.level) || ex.level || '') : (ex.level || ''),
      nickname: resolvedNickname,
      nature: p.nature || ex.nature || '坦率',
      cleanseMint: resolvedMint,
      ribbon: p.ribbon !== undefined ? (Number(p.ribbon) || 0) : (ex.ribbon != null ? Number(ex.ribbon) : 0),
      skillLevel: resolvedSkillLv,
      ing1: p.ing1 || ex.ing1 || '',
      ing2: p.ing2 || ex.ing2 || '',
      ing3: p.ing3 || ex.ing3 || '',
      subskills: resolvedSubskills,
      _isConflictEditOverwrite: true
    };
  }

  function executePokemonOverwrite(parsedData, existingCandidate) {
    const idx = userBox.findIndex(p => p.uid === existingCandidate.uid);
    if (idx === -1) {
      closePokemonConflictModal();
      return;
    }

    // 更新各項數值 (含進化後品種更新)
    if (parsedData.name) {
      const newBase = (typeof findPokemonBase === 'function') ? findPokemonBase(parsedData.pokemonId || parsedData.name) : null;
      userBox[idx].name = parsedData.name;
      if (newBase) {
        userBox[idx].pokemonId = newBase.id;
        userBox[idx].type = newBase.type || userBox[idx].type;
        userBox[idx].specialty = newBase.specialty || userBox[idx].specialty;
      } else if (parsedData.pokemonId) {
        userBox[idx].pokemonId = parsedData.pokemonId;
      }
    }
    if (parsedData.level != null) userBox[idx].level = Number(parsedData.level) || userBox[idx].level;
    if (parsedData.nature) userBox[idx].nature = parsedData.nature;
    if (parsedData.cleanseMint !== undefined) userBox[idx].cleanseMint = !!parsedData.cleanseMint;
    if (parsedData.useMint !== undefined) userBox[idx].cleanseMint = !!parsedData.useMint;
    if (parsedData.ribbon !== undefined) userBox[idx].ribbon = Number(parsedData.ribbon) || 0;
    if (parsedData.skillLevel !== undefined) userBox[idx].skillLevel = Number(parsedData.skillLevel) || userBox[idx].skillLevel;
    if (parsedData.mainSkillLevel !== undefined) userBox[idx].skillLevel = Number(parsedData.mainSkillLevel) || userBox[idx].skillLevel;
    if (parsedData.ing1) userBox[idx].ing1 = parsedData.ing1;
    if (parsedData.ing2) userBox[idx].ing2 = parsedData.ing2;
    if (parsedData.ing3) userBox[idx].ing3 = parsedData.ing3;
    if (parsedData.subskills && parsedData.subskills.length > 0) {
      userBox[idx].subskills = parsedData.subskills.slice();
    }
    // 只有在截圖確實有辨識出自訂暱稱時才覆蓋，否則保留原有暱稱
    if (parsedData.nickname && parsedData.nickname.trim()) {
      userBox[idx].nickname = parsedData.nickname.trim();
    }
    userBox[idx].updatedAt = Date.now();

    saveUserBox();
    renderBox();
    closePokemonConflictModal();

    const base = findPokemonBase(existingCandidate.pokemonId || existingCandidate.name);
    const rawPkmName = (base && (base.name_cn || base.name_en)) || existingCandidate.name || '';
    const pkmName = rawPkmName
      ? ((window.I18N && typeof window.I18N.getPokemonName === 'function')
          ? (base ? window.I18N.getPokemonName(base) : window.I18N.getPokemonName(rawPkmName))
          : (rawPkmName || existingCandidate.name_en || (base && base.name_en) || ''))
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_pokemon') : undefined) ?? '寶可夢');
    const displayName = userBox[idx].nickname ? `${pkmName} (${userBox[idx].nickname})` : pkmName;
    showBoxToast(
      (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_overwrite_success_title') : undefined) ?? '寶可夢覆蓋更新成功！',
      (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_overwrite_success_desc', { name: displayName }) : undefined) ?? `已成功將「${displayName}」覆蓋更新為最新截圖數據！`,
      'success'
    );
  }

  /* ─── 截圖智能分析與 OCR 引擎 (支援單圖與多圖連續批次辨識) ───────────────────────── */
  function makePokemonFingerprint(p) {
    if (!p) return '';
    const sks = (p.subskills || []).slice().sort().join(',');
    const ing1 = p.ing1 || (p.ingredients && p.ingredients[0]) || '';
    const ing2 = p.ing2 || (p.ingredients && p.ingredients[1]) || '';
    const ing3 = p.ing3 || (p.ingredients && p.ingredients[2]) || '';
    const id = p.pokemonId || p.pkmId || p.name || '';
    return `${id}_Lv${p.level || 1}_${p.nature || ''}_${sks}_${ing1}_${ing2}_${ing3}`;
  }

  if (typeof window !== 'undefined') {
    window.makePokemonFingerprint = makePokemonFingerprint;
    window.findSimilarPokemonInBox = findSimilarPokemonInBox;
    window.UserBox = window.UserBox || {};
    window.UserBox.makePokemonFingerprint = makePokemonFingerprint;
    window.UserBox.findSimilarPokemonInBox = findSimilarPokemonInBox;
  }

  /* ─── 批次截圖辨識與本地暫存確認佇列 (Staged Local Batch OCR Review Queue) ─── */
  let _activeBatchSession = null;

  function isBatchReviewActive() {
    return !!(_activeBatchSession && !_activeBatchSession.finished);
  }

  function isBatchStagingEditActive() {
    return !!(_activeBatchSession && !_activeBatchSession.finished && _activeBatchSession.awaitingEditClose);
  }

  function _clearEditModalBatchBar() {
    if (typeof document === 'undefined') return;
    const bar = document.getElementById('box-batch-review-bar');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  }

  function _normalizeStagedDraft(parsed, existingSnapshot, targetUid) {
    if (existingSnapshot && typeof buildMergedOverwriteDraft === 'function') {
      const merged = buildMergedOverwriteDraft(parsed, existingSnapshot);
      if (targetUid) merged.uid = targetUid;
      return merged;
    }
    if (!parsed) return null;
    const base = (typeof findPokemonBase === 'function')
      ? findPokemonBase(parsed.pokemonId || parsed.pkmId || parsed.name)
      : null;
    const resolvedName = parsed.name || (base ? (base.name_cn || base.name_en) : '') || '';
    const resolvedId = (base && base.id) || parsed.pokemonId || parsed.pkmId || '';
    return {
      uid: targetUid || '',
      pokemonId: resolvedId,
      name: resolvedName,
      type: base ? base.type : (parsed.type || '一般'),
      specialty: base ? base.specialty : (parsed.specialty || '樹果'),
      level: Number(parsed.level) || 1,
      skillLevel: Number(parsed.skillLevel || parsed.mainSkillLevel) || 1,
      nickname: parsed.nickname ? String(parsed.nickname).trim() : '',
      nature: parsed.nature || '坦率',
      cleanseMint: !!(parsed.cleanseMint || parsed.useMint),
      ribbon: parsed.ribbon != null ? (Number(parsed.ribbon) || 0) : 0,
      ing1: parsed.ing1 || (parsed.ingredients && parsed.ingredients[0]) || '',
      ing2: parsed.ing2 || (parsed.ingredients && parsed.ingredients[1]) || '',
      ing3: parsed.ing3 || (parsed.ingredients && parsed.ingredients[2]) || '',
      subskills: Array.isArray(parsed.subskills) ? parsed.subskills.slice(0, 5) : []
    };
  }

  function _buildVirtualBoxSnapshot(session) {
    const baseList = Array.isArray(userBox) ? userBox.map(p => Object.assign({}, p)) : [];
    if (!session || !Array.isArray(session.stagedItems)) return baseList;

    session.stagedItems.forEach((entry) => {
      if (!entry || !entry.draftData) return;
      if (entry.action === 'overwrite' && entry.targetUid) {
        const idx = baseList.findIndex(p => p.uid === entry.targetUid);
        if (idx !== -1) {
          baseList[idx] = Object.assign({}, baseList[idx], entry.draftData, { uid: baseList[idx].uid });
        }
      } else if (entry.action === 'add') {
        baseList.unshift(Object.assign({}, entry.draftData, { uid: entry.draftData.uid || ('stage_' + entry.index) }));
      }
    });
    return baseList;
  }

  function _mountEditModalBatchBar(session, fileName) {
    if (typeof document === 'undefined') return;
    _clearEditModalBatchBar();
    if (!session || session.queue.length <= 1) return;
    const body = document.querySelector('#box-edit-modal .box-modal-body');
    if (!body) return;

    const current = session.index + 1;
    const total = session.queue.length;
    const progressText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_progress', { current, total }) : undefined)
      ?? `批次確認 ${current} / ${total}`;
    const skipLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_skip') : undefined) ?? '略過此張';
    const abortLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_to_summary') : undefined) ?? '跳至總覽';

    const bar = document.createElement('div');
    bar.id = 'box-batch-review-bar';
    bar.className = 'box-batch-review-bar';
    bar.innerHTML = `
      <div class="box-batch-review-info">
        <span class="conflict-batch-pill">${escapeHtml(progressText)}</span>
        ${fileName ? `<span class="box-batch-review-fname">${escapeHtml(fileName)}</span>` : ''}
      </div>
      <div class="box-batch-review-btns">
        <button type="button" id="box-batch-edit-skip-btn" class="box-batch-mini-btn">${escapeHtml(skipLabel)}</button>
        <button type="button" id="box-batch-edit-abort-btn" class="box-batch-mini-btn is-abort">${escapeHtml(abortLabel)}</button>
      </div>
    `;
    body.insertBefore(bar, body.firstChild);

    const skipBtn = document.getElementById('box-batch-edit-skip-btn');
    if (skipBtn) {
      skipBtn.onclick = () => {
        if (typeof closeBoxEditModal === 'function') closeBoxEditModal();
      };
    }
    const abortBtn = document.getElementById('box-batch-edit-abort-btn');
    if (abortBtn) {
      abortBtn.onclick = () => {
        abortBatchReview();
      };
    }
  }

  function abortBatchReview() {
    if (!_activeBatchSession || _activeBatchSession.finished) return;
    const session = _activeBatchSession;
    session.awaitingEditClose = false;
    session.savedCurrentEdit = false;

    // 將尚未逐張審閱之剩餘項目標記為「已略過」並直接前往最終總覽清單（絕不寫入資料庫）
    while (session.index < session.queue.length) {
      const rem = session.queue[session.index];
      const alreadyStaged = session.stagedItems.some(s => s.index === session.index);
      if (!alreadyStaged) {
        const hasParsed = !!(rem && rem.parsed && (rem.parsed.name || rem.parsed.pokemonId || rem.parsed.pkmId));
        session.stagedItems.push({
          index: session.index,
          fileName: rem ? rem.fileName : '',
          imgSrc: rem ? rem.imgSrc : null,
          parsed: rem ? rem.parsed : null,
          action: hasParsed ? 'skipped' : 'failed',
          targetUid: '',
          existingSnapshot: null,
          draftData: hasParsed ? _normalizeStagedDraft(rem.parsed, null, '') : null,
          diffCount: 0
        });
      }
      session.index++;
    }

    if (typeof closePokemonConflictModal === 'function') {
      const cm = document.getElementById('box-conflict-modal');
      if (cm && cm.style.display !== 'none') closePokemonConflictModal();
    }
    if (typeof closeBoxEditModal === 'function') {
      const em = document.getElementById('box-edit-modal');
      if (em && em.style.display !== 'none') closeBoxEditModal();
    }
    _clearEditModalBatchBar();
    if (typeof openBatchSummaryModal === 'function') {
      setTimeout(() => {
        if (_activeBatchSession === session && !session.finished) {
          openBatchSummaryModal();
        }
      }, 80);
    }
  }

  function _advanceBatchStep() {
    const session = _activeBatchSession;
    if (!session || session.finished) return;
    session.index++;
    if (session.index >= session.queue.length) {
      if (typeof openBatchSummaryModal === 'function') {
        setTimeout(() => {
          if (_activeBatchSession === session && !session.finished) {
            openBatchSummaryModal();
          }
        }, 80);
      }
      return;
    }
    setTimeout(() => {
      if (_activeBatchSession === session && !session.finished) {
        _presentCurrentBatchItem();
      }
    }, 80);
  }

  function _receiveStagedEditSave(itemData) {
    const session = _activeBatchSession;
    if (!session || session.finished) return;
    session.savedCurrentEdit = true;

    // 1. 從總覽清單點入編輯單一寶可夢
    if (session.phase === 'summary' && session.editingSummaryIndex >= 0 && session.stagedItems[session.editingSummaryIndex]) {
      const entry = session.stagedItems[session.editingSummaryIndex];
      const cleanDraft = Object.assign({}, itemData);
      delete cleanDraft._isConflictEditOverwrite;
      entry.draftData = cleanDraft;
      if (entry.targetUid && entry.existingSnapshot) {
        const stillExact = (typeof isExactPokemonMatch === 'function')
          ? isExactPokemonMatch(entry.existingSnapshot, cleanDraft)
          : false;
        entry.action = stillExact ? 'auto_pass' : 'overwrite';
        entry.draftData.uid = entry.targetUid;
      } else {
        entry.action = 'add';
      }
      return;
    }

    // 2. 逐張審閱期間的暫存確認（不寫入 userBox，先寫入本地 stagedItems）
    const item = session.queue[session.index];
    const cleanDraft = Object.assign({}, itemData);
    delete cleanDraft._isConflictEditOverwrite;
    const isOverwrite = !!(session.currentEditIsOverwrite && session.currentTargetUid);
    if (isOverwrite) {
      cleanDraft.uid = session.currentTargetUid;
    }
    session.stagedItems.push({
      index: session.index,
      fileName: item ? item.fileName : '',
      imgSrc: item ? item.imgSrc : null,
      parsed: item ? item.parsed : null,
      action: isOverwrite ? 'overwrite' : 'add',
      targetUid: isOverwrite ? session.currentTargetUid : '',
      existingSnapshot: isOverwrite ? session.currentExistingSnapshot : null,
      draftData: cleanDraft,
      diffCount: isOverwrite && session.currentExistingSnapshot && typeof comparePokemonDetails === 'function'
        ? comparePokemonDetails(session.currentExistingSnapshot, cleanDraft).filter(c => !c.isSame).length
        : 0
    });
  }

  function _notifyBatchEditSaved() {
    if (!_activeBatchSession || _activeBatchSession.finished) return;
    _activeBatchSession.savedCurrentEdit = true;
  }

  function _notifyBatchEditClosed() {
    const session = _activeBatchSession;
    _clearEditModalBatchBar();
    if (!session || session.finished || !session.awaitingEditClose) return;
    session.awaitingEditClose = false;

    // 回到總覽清單
    if (session.phase === 'summary' && session.editingSummaryIndex >= 0) {
      session.editingSummaryIndex = -1;
      session.savedCurrentEdit = false;
      session.currentEditIsOverwrite = false;
      session.currentTargetUid = '';
      session.currentExistingSnapshot = null;
      if (typeof openBatchSummaryModal === 'function') {
        setTimeout(() => {
          if (_activeBatchSession === session && !session.finished) {
            openBatchSummaryModal();
          }
        }, 80);
      }
      return;
    }

    // 逐張審閱中被取消／略過
    if (!session.savedCurrentEdit) {
      const item = session.queue[session.index];
      const hasParsed = !!(item && item.parsed && (item.parsed.name || item.parsed.pokemonId || item.parsed.pkmId));
      session.stagedItems.push({
        index: session.index,
        fileName: item ? item.fileName : '',
        imgSrc: item ? item.imgSrc : null,
        parsed: item ? item.parsed : null,
        action: hasParsed ? 'skipped' : 'failed',
        targetUid: session.currentTargetUid || '',
        existingSnapshot: session.currentExistingSnapshot || null,
        draftData: hasParsed ? _normalizeStagedDraft(item.parsed, session.currentExistingSnapshot, session.currentTargetUid) : null,
        diffCount: 0
      });
    }

    session.savedCurrentEdit = false;
    session.currentEditIsOverwrite = false;
    session.currentTargetUid = '';
    session.currentExistingSnapshot = null;
    _advanceBatchStep();
  }

  function _presentCurrentBatchItem() {
    const session = _activeBatchSession;
    if (!session || session.finished) return;

    while (session.index < session.queue.length) {
      const item = session.queue[session.index];
      const hasValidParsed = !!(item && item.parsed && (item.parsed.name || item.parsed.pokemonId || item.parsed.pkmId));
      if (!hasValidParsed) {
        session.stagedItems.push({
          index: session.index,
          fileName: item ? item.fileName : '',
          imgSrc: item ? item.imgSrc : null,
          parsed: null,
          action: 'failed',
          targetUid: '',
          existingSnapshot: null,
          draftData: null,
          diffCount: 0
        });
        session.index++;
        continue;
      }

      // 每次比對皆以「真實倉庫 + 本地已暫存變更」快照為準，避免同批重複且絕不提前寫庫
      const virtualBox = _buildVirtualBoxSnapshot(session);
      const similarExisting = (typeof findSimilarPokemonInBox === 'function')
        ? findSimilarPokemonInBox(item.parsed, virtualBox)
        : null;

      // 若 100% 與資料庫（或同批已暫存項目）完全一致：直接自動 pass，不彈出干擾視窗，並記錄於最終總覽清單
      if (similarExisting && typeof isExactPokemonMatch === 'function' && isExactPokemonMatch(similarExisting, item.parsed)) {
        const realExisting = (Array.isArray(userBox) && similarExisting.uid)
          ? (userBox.find(p => p.uid === similarExisting.uid) || similarExisting)
          : similarExisting;
        const targetUid = (Array.isArray(userBox) && userBox.some(p => p.uid === similarExisting.uid))
          ? similarExisting.uid
          : '';
        session.stagedItems.push({
          index: session.index,
          fileName: item.fileName,
          imgSrc: item.imgSrc,
          parsed: item.parsed,
          action: 'auto_pass',
          targetUid,
          existingSnapshot: Object.assign({}, realExisting),
          draftData: _normalizeStagedDraft(item.parsed, realExisting, targetUid),
          diffCount: 0
        });
        session.index++;
        continue;
      }

      if (similarExisting) {
        let handled = false;
        const realExisting = (Array.isArray(userBox) && similarExisting.uid)
          ? (userBox.find(p => p.uid === similarExisting.uid) || similarExisting)
          : similarExisting;
        const targetUid = (Array.isArray(userBox) && userBox.some(p => p.uid === similarExisting.uid))
          ? similarExisting.uid
          : '';
        const batchOpts = {
          current: session.index + 1,
          total: session.queue.length,
          fileName: item.fileName,
          onStageOverwrite: (mergedDraft) => {
            if (handled) return;
            handled = true;
            const cleanDraft = Object.assign({}, mergedDraft);
            delete cleanDraft._isConflictEditOverwrite;
            if (targetUid) cleanDraft.uid = targetUid;
            const diffs = (typeof comparePokemonDetails === 'function')
              ? comparePokemonDetails(realExisting, cleanDraft).filter(c => !c.isSame).length
              : 1;
            session.stagedItems.push({
              index: session.index,
              fileName: item.fileName,
              imgSrc: item.imgSrc,
              parsed: item.parsed,
              action: targetUid ? 'overwrite' : 'add',
              targetUid,
              existingSnapshot: targetUid ? Object.assign({}, realExisting) : null,
              draftData: cleanDraft,
              diffCount: diffs
            });
            _advanceBatchStep();
          },
          onEditOverwrite: (mergedDraft) => {
            if (handled) return;
            handled = true;
            session.awaitingEditClose = true;
            session.savedCurrentEdit = false;
            session.currentEditIsOverwrite = !!targetUid;
            session.currentTargetUid = targetUid;
            session.currentExistingSnapshot = targetUid ? Object.assign({}, realExisting) : null;
            setTimeout(() => {
              if (_activeBatchSession !== session || session.finished) return;
              openBoxEditModal(mergedDraft, item.imgSrc);
              _mountEditModalBatchBar(session, item.fileName);
            }, 80);
          },
          onSaveNew: () => {
            if (handled) return;
            handled = true;
            session.awaitingEditClose = true;
            session.savedCurrentEdit = false;
            session.currentEditIsOverwrite = false;
            session.currentTargetUid = '';
            session.currentExistingSnapshot = null;
            setTimeout(() => {
              if (_activeBatchSession !== session || session.finished) return;
              openBoxEditModal(item.parsed, item.imgSrc);
              _mountEditModalBatchBar(session, item.fileName);
            }, 80);
          },
          onSkip: () => {
            if (handled) return;
            handled = true;
            session.stagedItems.push({
              index: session.index,
              fileName: item.fileName,
              imgSrc: item.imgSrc,
              parsed: item.parsed,
              action: 'skipped',
              targetUid,
              existingSnapshot: targetUid ? Object.assign({}, realExisting) : null,
              draftData: _normalizeStagedDraft(item.parsed, realExisting, targetUid),
              diffCount: 0
            });
            _advanceBatchStep();
          },
          onAbort: () => {
            if (handled) return;
            handled = true;
            abortBatchReview();
          }
        };
        openPokemonConflictModal(item.parsed, similarExisting, item.imgSrc, batchOpts);
        return;
      }

      // 全新寶可夢：進入編輯確認視窗（確認後先暫存本地，不寫入資料庫）
      session.awaitingEditClose = true;
      session.savedCurrentEdit = false;
      session.currentEditIsOverwrite = false;
      session.currentTargetUid = '';
      session.currentExistingSnapshot = null;
      openBoxEditModal(item.parsed, item.imgSrc);
      _mountEditModalBatchBar(session, item.fileName);
      return;
    }

    // 全部截圖處理完畢（含全部 100% 相同自動 pass 的情況）-> 顯示最終上傳總覽清單
    if (typeof openBatchSummaryModal === 'function') {
      openBatchSummaryModal();
    }
  }

  function startBatchReviewQueue(scannedItems, failedFiles) {
    if (!Array.isArray(scannedItems) || scannedItems.length === 0) {
      if (typeof _scheduleOcrWorkerRelease === 'function') _scheduleOcrWorkerRelease();
      if (typeof showBoxToast === 'function') {
        const filesStr = (failedFiles || []).join(', ');
        showBoxToast(
          (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示',
          filesStr ? `截圖辨識失敗（${filesStr}），請確認截圖格式。` : '未辨識出任何有效寶可夢截圖。',
          'warning'
        );
      }
      return;
    }

    _activeBatchSession = {
      queue: scannedItems,
      stagedItems: [],
      index: 0,
      failedFiles: failedFiles || [],
      phase: 'reviewing',
      awaitingEditClose: false,
      savedCurrentEdit: false,
      currentEditIsOverwrite: false,
      currentTargetUid: '',
      currentExistingSnapshot: null,
      editingSummaryIndex: -1,
      finished: false
    };
    _presentCurrentBatchItem();
  }

  /* ─── 截圖上傳總入口 (單張與多張皆採 100% 相同自動略過 + 本地暫存 + 總覽送出寫入) ────────── */
  async function handleScreenshotFiles(files) {
    if (!files || files.length === 0) return;

    const imageFiles = Array.from(files).filter(f => f && f.type && f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      if (typeof showBoxToast === 'function') {
        showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_upload_valid_images') : undefined) ?? '請上傳圖片檔案 (PNG, JPG, WebP)！', 'warning');
      }
      return;
    }

    const scannerStatus = document.getElementById('box-scanner-status');

    // 1. 單張截圖流程 (含即時進度、逾時保護，辨識成功後統一進入本地暫存確認與總覽送出流程)
    if (imageFiles.length === 1) {
      const file = imageFiles[0];
      if (scannerStatus) {
        scannerStatus.style.display = 'flex';
        scannerStatus.innerHTML = `
          <div class="batch-ocr-progress-card">
            <div class="batch-ocr-header">
              <span class="batch-ocr-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_analyzing') : undefined) ?? '正在智能解析截圖中...'}</span>
              <span id="single-ocr-pct" class="batch-ocr-counter">0%</span>
            </div>
            <div class="batch-ocr-bar-bg">
              <div id="single-ocr-bar-fill" class="batch-ocr-bar-fill" style="width: 4%;"></div>
            </div>
            <div id="single-ocr-status-text" class="batch-ocr-status-text">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_initializing') : undefined) ?? '初始化 OCR 引擎中...'}</div>
          </div>
        `;
      }

      const updateSingleProgress = (info) => {
        if (!info) return;
        const pctEl = document.getElementById('single-ocr-pct');
        const fillEl = document.getElementById('single-ocr-bar-fill');
        const textEl = document.getElementById('single-ocr-status-text');
        if (pctEl && typeof info.pct === 'number') pctEl.textContent = `${info.pct}%`;
        if (fillEl && typeof info.pct === 'number') fillEl.style.width = `${info.pct}%`;
        if (textEl && info.text) textEl.textContent = info.text;
      };

      const reader = new FileReader();
      reader.onerror = reader.onabort = () => {
        if (scannerStatus) scannerStatus.style.display = 'none';
        if (typeof showBoxToast === 'function') {
          showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示', '讀取圖片失敗，請重試。', 'warning');
        }
      };
      reader.onload = async (e) => {
        const imgSrc = e.target.result;
        try {
          const parsedData = await parsePokemonScreenshot(imgSrc, updateSingleProgress);
          if (scannerStatus) scannerStatus.style.display = 'none';
          startBatchReviewQueue([{ fileName: file.name, imgSrc, parsed: parsedData }], []);
        } catch (err) {
          console.error('Screenshot parse failed:', err);
          if (scannerStatus) scannerStatus.style.display = 'none';
          if (typeof showBoxToast === 'function') {
            const isTimeout = err && /timeout/i.test(String(err.message || err));
            showBoxToast(
              (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示',
              isTimeout ? 'OCR 辨識逾時（可能為網路較慢），已開啟手動編輯表單。' : 'OCR 辨識失敗，已開啟手動編輯表單。',
              'warning'
            );
          }
          openBoxEditModal(null, imgSrc);
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    // 2. 多圖批次辨識：全部解析後進入本地暫存確認佇列（100% 相同自動略過，最後總覽確認後才寫入資料庫）
    const total = imageFiles.length;
    const scannedItems = [];
    const failedFiles = [];

    if (scannerStatus) {
      scannerStatus.style.display = 'flex';
      scannerStatus.innerHTML = `
        <div class="batch-ocr-progress-card">
          <div class="batch-ocr-header">
            <span class="batch-ocr-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_batch_title') : undefined) ?? '批次智能辨識入庫中...'}</span>
            <span id="batch-ocr-counter" class="batch-ocr-counter">0 / ${total}</span>
          </div>
          <div class="batch-ocr-bar-bg">
            <div id="batch-ocr-bar-fill" class="batch-ocr-bar-fill" style="width: 0%;"></div>
          </div>
          <div id="batch-ocr-status-text" class="batch-ocr-status-text">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_initializing') : undefined) ?? '初始化 OCR 引擎中...'}</div>
        </div>
      `;
    }

    let sharedWorker = null;
    try {
      sharedWorker = await getOrCreateOcrWorker((info) => {
        const initText = document.getElementById('batch-ocr-status-text');
        if (initText && info && info.text) initText.textContent = info.text;
      });
    } catch (e) {
      console.warn('Could not initialize shared Tesseract worker:', e);
    }

    for (let i = 0; i < total; i++) {
      const file = imageFiles[i];
      const statusText = document.getElementById('batch-ocr-status-text');
      const counterEl = document.getElementById('batch-ocr-counter');
      const barFill = document.getElementById('batch-ocr-bar-fill');

      if (statusText) statusText.textContent = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_recognizing_file', { name: file.name, current: i + 1, total }) : undefined) ?? `正在辨識：${file.name} (${i + 1}/${total})...`;
      if (counterEl) counterEl.textContent = `${i + 1} / ${total}`;
      if (barFill) barFill.style.width = `${Math.round(((i + 1) / total) * 100)}%`;

      let imgSrc = null;
      try {
        imgSrc = await readFileAsDataURL(file);
        const parsed = await parsePokemonScreenshotWithWorker(imgSrc, sharedWorker);

        if (!parsed || (!parsed.name && !parsed.pokemonId && !parsed.pkmId)) {
          failedFiles.push(file.name);
          scannedItems.push({ fileName: file.name, imgSrc, parsed: null });
          continue;
        }

        scannedItems.push({ fileName: file.name, imgSrc, parsed });
      } catch (err) {
        console.error(`Error parsing file ${file.name}:`, err);
        failedFiles.push(file.name);
        if (imgSrc) {
          scannedItems.push({ fileName: file.name, imgSrc, parsed: null });
        }
      }
    }

    if (scannerStatus) {
      scannerStatus.style.display = 'none';
    }

    startBatchReviewQueue(scannedItems, failedFiles);
  }

  /* ─── 批次上傳總覽確認清單彈窗 (Staged Batch Summary & Final Commit) ─── */
  function _ensureBatchSummaryModalEl() {
    if (typeof document === 'undefined') return null;
    let modal = document.getElementById('box-batch-summary-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'box-batch-summary-modal';
      modal.className = 'box-modal-backdrop modal-overlay';
      if (modal.style) modal.style.display = 'none';
      if (document.body && typeof document.body.appendChild === 'function') document.body.appendChild(modal);
    }
    return modal;
  }

  function _getBatchSummaryCounts(session) {
    const counts = { add: 0, overwrite: 0, autoPass: 0, skipped: 0, failed: 0 };
    if (!session || !Array.isArray(session.stagedItems)) return counts;
    session.stagedItems.forEach((entry) => {
      if (entry.action === 'add') counts.add++;
      else if (entry.action === 'overwrite') counts.overwrite++;
      else if (entry.action === 'auto_pass') counts.autoPass++;
      else if (entry.action === 'failed') counts.failed++;
      else counts.skipped++;
    });
    return counts;
  }

  function _buildSummaryDiffHint(entry) {
    if (!entry || entry.action !== 'overwrite' || !entry.existingSnapshot || !entry.draftData) return '';
    const comps = (typeof comparePokemonDetails === 'function')
      ? comparePokemonDetails(entry.existingSnapshot, entry.draftData)
      : [];
    const diffs = comps.filter(c => !c.isSame);
    if (diffs.length === 0) return '';
    const lvDiff = diffs.find(d => d.field === 'level');
    if (lvDiff && diffs.length === 1) {
      return `Lv.${Number(entry.existingSnapshot.level) || 1} -> Lv.${Number(entry.draftData.level) || 1}`;
    }
    if (lvDiff) {
      const moreTxt = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_more_diffs', { count: diffs.length - 1 }) : undefined)
        ?? `＋${diffs.length - 1} 項變更`;
      return `Lv.${Number(entry.existingSnapshot.level) || 1} -> Lv.${Number(entry.draftData.level) || 1} · ${moreTxt}`;
    }
    return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_diff_count', { count: diffs.length }) : undefined)
      ?? `${diffs.length} 項變更`;
  }

  function _renderSummaryIngIcons(draft) {
    if (!draft) return '';
    const ings = [draft.ing1, draft.ing2, draft.ing3];
    const lv = Number(draft.level) || 1;
    const unlockLvs = [1, 30, 60];
    return `<span class="box-summary-ings">${ings.map((ing, i) => {
      if (!ing) return '';
      const iconUrl = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientIcon === 'function')
        ? window.I18N.getIngredientIcon(ing)
        : '';
      const name = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientName === 'function')
        ? window.I18N.getIngredientName(ing)
        : ing;
      if (!iconUrl) return '';
      const lockedCls = lv < unlockLvs[i] ? ' is-locked' : '';
      return `<img src="${iconUrl}" class="box-summary-ing-icon${lockedCls}" width="18" height="18" alt="${escapeHtml(name)}" title="${escapeHtml(name)}" loading="lazy" decoding="async">`;
    }).join('')}</span>`;
  }

  function _renderBatchSummaryRowHtml(entry, idx) {
    const draft = entry.draftData;
    const base = draft && typeof findPokemonBase === 'function'
      ? findPokemonBase(draft.pokemonId || draft.name)
      : null;
    const avatarUrl = (typeof resolveBoxPokemonIcon === 'function')
      ? resolveBoxPokemonIcon(base, draft)
      : '';
    const pkmName = draft
      ? ((typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? (base ? window.I18N.getPokemonName(base) : window.I18N.getPokemonName(draft.name || ''))
        : (draft.name || ''))
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_unrecognized') : undefined) ?? '無法辨識截圖');
    const nickHtml = (draft && draft.nickname)
      ? `<span class="box-summary-nick">(${escapeHtml(draft.nickname)})</span>`
      : '';
    const lvText = (draft && draft.level) ? `Lv.${Number(draft.level)}` : '--';

    const natName = (draft && draft.nature)
      ? ((typeof window !== 'undefined' && window.I18N && typeof window.I18N.getNatureName === 'function')
        ? window.I18N.getNatureName(draft.nature)
        : draft.nature)
      : '';

    const statusMetaMap = {
      add: {
        cls: 'is-add',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_add') : undefined) ?? '新增'
      },
      overwrite: {
        cls: 'is-overwrite',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_overwrite') : undefined) ?? '覆蓋更新'
      },
      auto_pass: {
        cls: 'is-autopass',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_autopass') : undefined) ?? '100% 相同（略過）'
      },
      skipped: {
        cls: 'is-skipped',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_skipped') : undefined) ?? '已略過'
      },
      failed: {
        cls: 'is-failed',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_failed') : undefined) ?? '辨識失敗'
      }
    };
    const meta = statusMetaMap[entry.action] || statusMetaMap.skipped;
    const diffHint = _buildSummaryDiffHint(entry);
    const editLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_edit_btn') : undefined) ?? '編輯';
    const canToggle = !!(draft && (entry.action === 'add' || entry.action === 'overwrite' || entry.action === 'skipped'));
    const toggleLabel = (entry.action === 'skipped')
      ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_restore_btn') : undefined) ?? '恢復')
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_skip_btn') : undefined) ?? '略過');
    const rowMutedCls = (entry.action === 'auto_pass' || entry.action === 'skipped') ? ' is-muted' : '';

    return `
      <div class="box-summary-row${rowMutedCls}" data-summary-idx="${idx}">
        <div class="box-summary-row-main" data-summary-edit="${idx}" role="button" tabindex="0">
          <div class="box-summary-avatar-wrap">
            ${avatarUrl
              ? `<img src="${avatarUrl}" class="box-summary-avatar" width="40" height="40" alt="${escapeHtml(pkmName)}" loading="lazy" decoding="async" onerror="if(typeof handlePokemonIconError==='function'){handlePokemonIconError(this)}">`
              : `<span class="box-summary-avatar-fallback">?</span>`}
            <span class="box-summary-lv">${escapeHtml(lvText)}</span>
          </div>
          <div class="box-summary-info">
            <div class="box-summary-top-line">
              <span class="box-summary-name">${escapeHtml(pkmName)}</span>
              ${nickHtml}
              <span class="box-summary-status-badge ${meta.cls}">${escapeHtml(meta.label)}</span>
            </div>
            <div class="box-summary-meta-line">
              ${_renderSummaryIngIcons(draft)}
              ${natName ? `<span class="box-summary-nature">${escapeHtml(natName)}</span>` : ''}
              ${diffHint ? `<span class="box-summary-diff-hint">${escapeHtml(diffHint)}</span>` : ''}
              ${(!draft && entry.fileName) ? `<span class="box-summary-fname">${escapeHtml(entry.fileName)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="box-summary-row-actions">
          <button type="button" class="box-summary-row-btn is-edit" data-summary-edit="${idx}">${escapeHtml(editLabel)}</button>
          ${canToggle ? `<button type="button" class="box-summary-row-btn is-toggle" data-summary-toggle="${idx}">${escapeHtml(toggleLabel)}</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderBatchSummaryModal() {
    const session = _activeBatchSession;
    const modal = _ensureBatchSummaryModalEl();
    if (!session || !modal) return;

    const counts = _getBatchSummaryCounts(session);
    const pendingWrites = counts.add + counts.overwrite;
    const totalCount = session.stagedItems.length;

    const titleText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_title') : undefined) ?? '上傳結果總覽與最終確認';
    const descText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_desc') : undefined)
      ?? '目前僅暫存於本機尚未寫入倉庫；點選任一寶可夢可編輯修正，確認後按送出才會正式寫入。';
    const discardText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_discard') : undefined) ?? '放棄本次上傳';
    const commitText = pendingWrites > 0
      ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_commit', { count: pendingWrites }) : undefined) ?? `確認送出寫入倉庫 (${pendingWrites} 筆)`)
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_close_no_change') : undefined) ?? '完成關閉（無需寫入）');

    const statChips = [];
    const totalLbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_total', { count: totalCount }) : undefined) ?? `共 ${totalCount} 張`;
    statChips.push(`<span class="box-summary-stat-chip is-total">${escapeHtml(totalLbl)}</span>`);
    if (counts.add > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_add', { count: counts.add }) : undefined) ?? `新增 ${counts.add}`;
      statChips.push(`<span class="box-summary-stat-chip is-add">${escapeHtml(lbl)}</span>`);
    }
    if (counts.overwrite > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_overwrite', { count: counts.overwrite }) : undefined) ?? `更新 ${counts.overwrite}`;
      statChips.push(`<span class="box-summary-stat-chip is-overwrite">${escapeHtml(lbl)}</span>`);
    }
    if (counts.autoPass > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_autopass', { count: counts.autoPass }) : undefined) ?? `100% 相同 ${counts.autoPass}`;
      statChips.push(`<span class="box-summary-stat-chip is-autopass">${escapeHtml(lbl)}</span>`);
    }
    if (counts.skipped > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_skipped', { count: counts.skipped }) : undefined) ?? `已略過 ${counts.skipped}`;
      statChips.push(`<span class="box-summary-stat-chip is-skipped">${escapeHtml(lbl)}</span>`);
    }
    if (counts.failed > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_failed', { count: counts.failed }) : undefined) ?? `失敗 ${counts.failed}`;
      statChips.push(`<span class="box-summary-stat-chip is-failed">${escapeHtml(lbl)}</span>`);
    }

    const rowsHtml = session.stagedItems.map((entry, idx) => _renderBatchSummaryRowHtml(entry, idx)).join('');

    modal.innerHTML = `
      <div class="box-modal-dialog box-summary-dialog">
        <div class="box-summary-header">
          <div class="box-summary-header-text">
            <h3 class="box-summary-title">${escapeHtml(titleText)}</h3>
            <p class="box-summary-desc">${escapeHtml(descText)}</p>
          </div>
          <div class="box-summary-stats">${statChips.join('')}</div>
        </div>
        <div class="box-summary-body">
          <div class="box-batch-summary-list" id="box-batch-summary-list">${rowsHtml}</div>
        </div>
        <div class="box-summary-footer">
          <button type="button" id="box-summary-discard-btn" class="conflict-btn conflict-btn-cancel box-summary-discard-btn">${escapeHtml(discardText)}</button>
          <button type="button" id="box-summary-commit-btn" class="conflict-btn conflict-btn-primary box-summary-commit-btn">${escapeHtml(commitText)}</button>
        </div>
      </div>
    `;

    // Bind row edit & skip/restore buttons
    if (typeof modal.querySelectorAll === 'function') {
      modal.querySelectorAll('[data-summary-edit]').forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(el.getAttribute('data-summary-edit'), 10);
          if (!isNaN(idx)) editBatchSummaryItem(idx);
        };
        if (el.getAttribute('role') === 'button') {
          el.onkeydown = (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const idx = parseInt(el.getAttribute('data-summary-edit'), 10);
              if (!isNaN(idx)) editBatchSummaryItem(idx);
            }
          };
        }
      });

      modal.querySelectorAll('[data-summary-toggle]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-summary-toggle'), 10);
          if (!isNaN(idx)) toggleBatchSummaryItem(idx);
        };
      });
    }

    const discardBtn = typeof modal.querySelector === 'function' ? modal.querySelector('#box-summary-discard-btn') : null;
    if (discardBtn) {
      discardBtn.onclick = () => discardBatchSession();
    }

    const commitBtn = typeof modal.querySelector === 'function' ? modal.querySelector('#box-summary-commit-btn') : null;
    if (commitBtn) {
      commitBtn.onclick = () => {
        if (pendingWrites > 0) {
          commitBatchSession();
        } else {
          discardBatchSession(true);
        }
      };
    }

    modal.onclick = (e) => {
      if (e.target === modal && pendingWrites === 0) {
        discardBatchSession(true);
      }
    };
  }

  function openBatchSummaryModal() {
    const session = _activeBatchSession;
    const modal = _ensureBatchSummaryModalEl();
    if (!session || !modal) return;
    session.phase = 'summary';
    session.editingSummaryIndex = -1;
    renderBatchSummaryModal();
    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    if (modal.style) modal.style.display = 'flex';
    if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
      document.body.classList.add('modal-open');
    }
    if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal);
  }

  function closeBatchSummaryModal(keepBackdropState) {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('box-batch-summary-modal');
    if (!modal) return;
    if (keepBackdropState) {
      if (modal.style) modal.style.display = 'none';
      return;
    }
    const done = () => {
      if (document.body && document.body.classList && typeof document.body.classList.remove === 'function') {
        document.body.classList.remove('modal-open');
      }
      if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
    };
    if (typeof window.animateOverlayClose === 'function') {
      window.animateOverlayClose(modal, done);
    } else {
      if (modal.style) modal.style.display = 'none';
      done();
    }
  }

  function toggleBatchSummaryItem(idx) {
    const session = _activeBatchSession;
    if (!session || !session.stagedItems || !session.stagedItems[idx]) return;
    const entry = session.stagedItems[idx];
    if (!entry.draftData) return;
    if (entry.action === 'skipped') {
      entry.action = entry.targetUid ? 'overwrite' : 'add';
    } else if (entry.action === 'add' || entry.action === 'overwrite') {
      entry.action = 'skipped';
    }
    renderBatchSummaryModal();
  }

  function editBatchSummaryItem(idx) {
    const session = _activeBatchSession;
    if (!session || !session.stagedItems || !session.stagedItems[idx]) return;
    const entry = session.stagedItems[idx];
    session.editingSummaryIndex = idx;
    session.awaitingEditClose = true;
    session.savedCurrentEdit = false;
    session.currentEditIsOverwrite = !!entry.targetUid;
    session.currentTargetUid = entry.targetUid || '';
    session.currentExistingSnapshot = entry.existingSnapshot || null;

    closeBatchSummaryModal(true);

    const editPayload = entry.draftData
      ? Object.assign({}, entry.draftData, {
          uid: entry.targetUid || '',
          _isConflictEditOverwrite: !!entry.targetUid
        })
      : null;
    openBoxEditModal(editPayload, entry.imgSrc || null);
  }

  function commitBatchSession() {
    const session = _activeBatchSession;
    if (!session || session.finished) return { added: 0, upgraded: 0, skipped: 0 };

    let addedCount = 0;
    let upgradedCount = 0;
    let skippedCount = 0;
    const toAdd = [];

    session.stagedItems.forEach((entry) => {
      if (entry.action === 'overwrite' && entry.draftData) {
        const targetUid = entry.targetUid || entry.draftData.uid;
        const idx = targetUid ? userBox.findIndex(p => p.uid === targetUid) : -1;
        const now = Date.now();
        if (idx !== -1) {
          const prev = userBox[idx];
          userBox[idx] = Object.assign({}, entry.draftData, {
            uid: prev.uid,
            createdAt: prev.createdAt || now,
            updatedAt: now
          });
        } else {
          const fresh = Object.assign({}, entry.draftData, {
            uid: targetUid || ('pkm_' + now + '_' + Math.random().toString(36).substr(2, 6)),
            createdAt: now,
            updatedAt: now
          });
          userBox.unshift(fresh);
        }
        upgradedCount++;
      } else if (entry.action === 'add' && entry.draftData) {
        toAdd.push(entry.draftData);
        addedCount++;
      } else {
        skippedCount++;
      }
    });

    // 保留上傳順序寫入最前方
    const baseNow = Date.now();
    for (let i = toAdd.length - 1; i >= 0; i--) {
      const draft = toAdd[i];
      const fresh = Object.assign({}, draft, {
        uid: 'pkm_' + (baseNow + i) + '_' + Math.random().toString(36).substr(2, 6),
        createdAt: baseNow + i,
        updatedAt: baseNow + i
      });
      userBox.unshift(fresh);
    }

    session.finished = true;
    _activeBatchSession = null;
    _clearEditModalBatchBar();
    closeBatchSummaryModal();

    if (typeof _scheduleOcrWorkerRelease === 'function') {
      _scheduleOcrWorkerRelease();
    }

    if (addedCount > 0 || upgradedCount > 0) {
      if (typeof saveUserBox === 'function') saveUserBox();
      if (typeof renderBox === 'function') renderBox();
    }

    if (typeof showBoxToast === 'function') {
      const summary = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_batch_summary', {
        added: addedCount,
        upgraded: upgradedCount,
        skipped: skippedCount
      }) : undefined) ?? `成功入庫 ${addedCount} 隻，升級更新 ${upgradedCount} 隻，略過 ${skippedCount} 隻。`;
      showBoxToast(
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_committed_title') : undefined) ?? '倉庫寫入完成！',
        summary,
        (addedCount > 0 || upgradedCount > 0) ? 'success' : 'info'
      );
    }

    return { added: addedCount, upgraded: upgradedCount, skipped: skippedCount };
  }

  function discardBatchSession(silentNoChange) {
    const session = _activeBatchSession;
    _activeBatchSession = null;
    _clearEditModalBatchBar();
    if (session) session.finished = true;
    closeBatchSummaryModal();
    if (typeof _scheduleOcrWorkerRelease === 'function') {
      _scheduleOcrWorkerRelease();
    }
    if (!silentNoChange && typeof showBoxToast === 'function') {
      showBoxToast(
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_discarded_title') : undefined) ?? '已取消本次上傳',
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_discarded_desc') : undefined) ?? '未對寶可夢倉庫與雲端資料庫進行任何變更。',
        'info'
      );
    }
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ─── 圖像預處理與多錨點 OCR 複合畫布建立 ─────────────────── */
  const GOLD_SKILLS = new Set(SUBSKILLS_DATA.filter(s => s.tier === 'gold').map(s => s.name));
  const BLUE_SKILLS = new Set(SUBSKILLS_DATA.filter(s => s.tier === 'blue').map(s => s.name));
  const WHITE_SKILLS = new Set(SUBSKILLS_DATA.filter(s => s.tier === 'white').map(s => s.name));

  const OCR_CONFUSION_MAP = [
    ['士王', '土王'],
    ['大和室英', '大竺葵'],
    ['大和室', '大竺葵'],
    ['和室英', '大竺葵'],
    ['大符英', '大竺葵'],
    ['!焰欽', '烈焰猴'],
    ['焰欽', '烈焰猴'],
    ['其拉克羅斯', '赫拉克羅斯'],
    ['其拉克', '赫拉克羅斯'],
    ['峽龍', '噴火龍'],
    ['峽', '噴'],
    ['!布土撥', '巴布土撥'],
    ['繞花', '妙蛙花'],
    ['箭傾', '水箭龜'],
    ['呆殼鄙', '呆殼獸'],
    ['殼鄙', '殼獸'],
    ['語14', '雷丘'],
    ['2大蝶', '巴大蝶'],
    ['虧龍', '快龍'],
    ['結萌蛇', '蝶結萌虻'],
    ['!炮猴', '投擲猴'],
    ['牙海猴', '帝牙海獅'],
    ['勃梭魯', '阿勃梭魯'],
    ['敗露菇', '敗露球菇'],
    ['哎呀菇', '哎呀球菇'],
    ['夢萝触', '夢夢蝕'],
    ['梦萝触', '夢夢蝕'],
    ['怪龍', '怪顎龍'],
    ['偏琴', '倫琴貓'],
    ['狂浪舞鸭', '狂歡浪舞鴨'],
    ['狂浪舞鴨', '狂歡浪舞鴨'],
    ['温和', '溫和'],
    ['顽皮', '頑皮'],
    ['温顺', '溫順'],
    ['内敛', '內斂'],
    ['认真', '認真'],
    ['冷静', '冷靜'],
    ['大胆', '大膽'],
    ['大瞻', '大膽'],
    ['悠间', '悠閒'],
    ['悠闲', '悠閒'],
    ['淘气', '淘氣'],
    ['乐天', '樂天'],
    ['马虎', '馬虎'],
    ['胆小', '膽小'],
    ['脍小', '膽小'],
    ['固执', '固執']
  ];

  function extractIngredientSlotFeatures(sCtx, w, h, cardTop, miniCardTop, miniCardBot) {
    const scanX0 = Math.max(0, Math.round(w * 0.38));
    const scanX1 = Math.min(w, Math.round(w * 0.96));
    const scanW = Math.max(1, scanX1 - scanX0);
    const scanY0 = Math.max(0, Math.min(miniCardTop, cardTop));
    const scanY1 = Math.min(h, Math.max(miniCardBot + Math.round(w * 0.45), cardTop + Math.round(w * 0.55)));
    const scanH = Math.max(1, scanY1 - scanY0);

    const bulk = sCtx.getImageData(scanX0, scanY0, scanW, scanH).data;
    const stride = scanW * 4;

    const s2x0 = Math.max(0, Math.round(w * 0.585) - scanX0);
    const s2x1 = Math.min(scanW, Math.round(w * 0.748) - scanX0);
    const s3x0 = Math.max(0, Math.round(w * 0.752) - scanX0);
    const s3x1 = Math.min(scanW, Math.round(w * 0.915) - scanX0);

    const isCreamAt = (r, g, b) => (
      r >= 226 && g >= 220 && b >= 170 && b <= 250 &&
      (r - b) >= 4 && (r - b) <= 68 && Math.abs(r - g) <= 18
    );
    const isGoldLockAt = (r, g, b) => (
      r > 135 && g > 85 && g < 205 && b < 115 && (r - b) > 55
    );

    const s2RowCnt = new Int32Array(scanH);
    const s3RowCnt = new Int32Array(scanH);
    const lockRowCnt = new Int32Array(scanH);
    const rowScore = new Float32Array(scanH);

    for (let y = 0; y < scanH; y++) {
      const ro = y * stride;
      let c2 = 0, c3 = 0, lg = 0;
      for (let x = s2x0; x < s2x1; x++) {
        const i = ro + (x << 2);
        const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
        if (isCreamAt(r, g, b)) c2++;
        else if (isGoldLockAt(r, g, b)) lg++;
      }
      for (let x = s3x0; x < s3x1; x++) {
        const i = ro + (x << 2);
        const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
        if (isCreamAt(r, g, b)) c3++;
        else if (isGoldLockAt(r, g, b)) lg++;
      }
      s2RowCnt[y] = c2;
      s3RowCnt[y] = c3;
      lockRowCnt[y] = lg;
      rowScore[y] = Math.min(c2, c3) * 2.0 + 0.25 * (c2 + c3);
    }

    const expD = Math.max(12, Math.round(w * 0.148));
    const lockRowThresh = Math.max(3, Math.floor(expD * 0.14));

    let bestTop = 0;
    let bestVal = 0;
    if (scanH >= expD) {
      let winSum = 0;
      for (let y = 0; y < expD; y++) winSum += rowScore[y];
      bestVal = winSum;
      for (let y = expD; y < scanH; y++) {
        winSum += rowScore[y] - rowScore[y - expD];
        if (winSum > bestVal) {
          bestVal = winSum;
          bestTop = y - expD + 1;
        }
      }
    }

    let rEst = Math.max(6, Math.round(w * 0.074));
    let cy = miniCardBot + Math.round(w * 0.068);
    let cx1 = Math.round(w * 0.495);
    let cx2 = Math.round(w * 0.659);
    let cx3 = Math.round(w * 0.824);
    let detected = false;

    const minCreamThresh = expD * Math.max(3.0, w * 0.015);
    if (bestVal > minCreamThresh) {
      detected = true;
      // Locate any gold lock-badge barrier strictly at/above the top rim of bestTop (never inside warm/brown icon bodies)
      const barrierStart = Math.max(0, bestTop - Math.round(expD * 0.45));
      const barrierEnd = Math.min(scanH, bestTop + Math.round(expD * 0.08));
      let lockBarrierY = -1;
      for (let y = barrierStart; y < barrierEnd; y++) {
        if (lockRowCnt[y] >= lockRowThresh) lockBarrierY = y;
      }

      const ry0 = lockBarrierY !== -1
        ? Math.min(scanH - 1, lockBarrierY + 1)
        : Math.max(0, bestTop - Math.round(expD * 0.12));
      const ry1 = Math.min(scanH, bestTop + Math.round(expD * 1.18));
      const minRowHit = Math.max(2, Math.floor(expD * 0.08));
      let firstRow = -1, lastRow = -1, hitRows = 0;
      for (let y = ry0; y < ry1; y++) {
        if (s2RowCnt[y] >= minRowHit && s3RowCnt[y] >= minRowHit) {
          if (firstRow === -1) firstRow = y;
          lastRow = y;
          hitRows++;
        }
      }

      const hasVertBand = firstRow !== -1 && hitRows >= Math.floor(expD * 0.45);
      let yTop = hasVertBand ? (scanY0 + firstRow) : (scanY0 + bestTop);
      let yBot = hasVertBand ? (scanY0 + lastRow) : (scanY0 + bestTop + expD);
      cy = Math.round((yTop + yBot) * 0.5);
      rEst = Math.min(Math.round(w * 0.079), Math.max(Math.round(w * 0.066), Math.round(expD * 0.5)));

      const bandY0 = Math.max(0, cy - Math.round(rEst * 0.70) - scanY0);
      const bandY1 = Math.min(scanH, cy + Math.round(rEst * 0.35) - scanY0);
      const minColHit = Math.max(2, Math.floor((bandY1 - bandY0) * 0.22));
      const refineCx = (zx0, zx1, fallbackCx) => {
        let fCol = -1, lCol = -1, colHits = 0;
        for (let x = zx0; x < zx1; x++) {
          let cnt = 0;
          for (let y = bandY0; y < bandY1; y++) {
            const i = y * stride + (x << 2);
            if (isCreamAt(bulk[i], bulk[i + 1], bulk[i + 2])) cnt++;
          }
          if (cnt >= minColHit) {
            if (fCol === -1) fCol = x;
            lCol = x;
            colHits++;
          }
        }
        return (fCol !== -1 && colHits >= Math.floor(rEst * 1.1))
          ? { cx: scanX0 + Math.round((fCol + lCol) * 0.5), width: lCol - fCol + 1 }
          : { cx: fallbackCx, width: 0 };
      };

      const r2 = refineCx(s2x0, s2x1, cx2);
      const r3 = refineCx(s3x0, s3x1, cx3);
      cx2 = r2.cx;
      cx3 = r3.cx;
      const validWidths = [r2.width, r3.width].filter(v => v >= Math.round(w * 0.125) && v <= Math.round(w * 0.165));
      const horizD = validWidths.length > 0 ? Math.round(validWidths.reduce((a, b) => a + b, 0) / validWidths.length) : expD;
      const refD = Math.round(0.5 * horizD + 0.5 * expD);

      if (hasVertBand) {
        const vertD = yBot - yTop;
        if (vertD > refD * 1.05) {
          yTop = yBot - refD;
        }
        cy = Math.round((yTop + yBot) * 0.5);
        rEst = Math.min(Math.round(w * 0.079), Math.max(Math.round(w * 0.066), Math.round((yBot - yTop) * 0.5)));
      }

      const step = cx3 - cx2;
      if (step >= Math.round(w * 0.13) && step <= Math.round(w * 0.21)) {
        cx1 = cx2 - step;
      } else {
        const s1x0 = Math.max(0, Math.round(w * 0.415) - scanX0);
        const s1x1 = Math.min(scanW, Math.round(w * 0.580) - scanX0);
        cx1 = refineCx(s1x0, s1x1, cx1).cx;
      }
    }

    const cxs = [cx1, cx2, cx3];
    const medianOf = (arr, fallback) => {
      if (!arr.length) return fallback;
      arr.sort((a, b) => a - b);
      return arr[arr.length >> 1];
    };

    const slots = cxs.map((cx, slotIdx) => {
      // 1. Local cream background estimate from circular ring (excluding bottom-right xN badge & top lock area)
      const bgRs = [], bgGs = [], bgBs = [];
      const rx0 = Math.max(scanX0, Math.floor(cx - rEst));
      const rx1 = Math.min(scanX1, Math.ceil(cx + rEst));
      const ry0 = Math.max(scanY0, Math.floor(cy - rEst));
      const ry1 = Math.min(scanY1, Math.ceil(cy + rEst));
      for (let y = ry0; y < ry1; y++) {
        const dy = (y - cy) / rEst;
        if (dy <= -0.78) continue;
        const ro = (y - scanY0) * stride;
        for (let x = rx0; x < rx1; x++) {
          const dx = (x - cx) / rEst;
          if (dx > 0.25 && dy > 0.25) continue;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 0.52 || dist2 > 0.89) continue;
          const i = ro + ((x - scanX0) << 2);
          const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
          if (r >= 226 && g >= 220 && b >= 170 && b <= 250 && (r - b) >= 4) {
            bgRs.push(r); bgGs.push(g); bgBs.push(b);
          }
        }
      }
      const bg = bgRs.length >= 6
        ? [medianOf(bgRs, 254), medianOf(bgGs, 252), medianOf(bgBs, 229)]
        : [254, 252, 229];

      // 2. Detect golden/brown [padlock] Lv.30/60 badge above the circle (Slot 1 is never locked in game)
      let hasLockBadge = false;
      if (slotIdx > 0) {
        const ly0 = Math.max(scanY0, Math.floor(cy - rEst * 1.48));
        const ly1 = Math.min(scanY1, Math.ceil(cy - rEst * 0.82));
        const lx0 = Math.max(scanX0, Math.floor(cx - rEst * 0.90));
        const lx1 = Math.min(scanX1, Math.ceil(cx + rEst * 0.90));
        let lockGoldPx = 0, lockTotalPx = 0;
        for (let y = ly0; y < ly1; y++) {
          const ro = (y - scanY0) * stride;
          for (let x = lx0; x < lx1; x++) {
            const i = ro + ((x - scanX0) << 2);
            lockTotalPx++;
            if (isGoldLockAt(bulk[i], bulk[i + 1], bulk[i + 2])) lockGoldPx++;
          }
        }
        hasLockBadge = lockTotalPx > 0 && (lockGoldPx / lockTotalPx) > 0.025;
      }

      // 3. Extract 10x10 area-averaged RGB grid covering +/- 0.975r (central 8x8 covers +/- 0.78r)
      const hs = rEst * 0.975;
      const grid10 = new Array(300);
      for (let gy = 0; gy < 10; gy++) {
        const gy0 = Math.max(scanY0, Math.min(scanY1 - 1, Math.round(cy - hs + (gy / 10) * 2 * hs)));
        const gy1 = Math.max(gy0 + 1, Math.min(scanY1, Math.round(cy - hs + ((gy + 1) / 10) * 2 * hs)));
        for (let gx = 0; gx < 10; gx++) {
          const gx0 = Math.max(scanX0, Math.min(scanX1 - 1, Math.round(cx - hs + (gx / 10) * 2 * hs)));
          const gx1 = Math.max(gx0 + 1, Math.min(scanX1, Math.round(cx - hs + ((gx + 1) / 10) * 2 * hs)));
          let sR = 0, sG = 0, sB = 0, cnt = 0;
          for (let y = gy0; y < gy1; y++) {
            const ro = (y - scanY0) * stride;
            for (let x = gx0; x < gx1; x++) {
              const i = ro + ((x - scanX0) << 2);
              sR += bulk[i]; sG += bulk[i + 1]; sB += bulk[i + 2]; cnt++;
            }
          }
          const idx3 = (gy * 10 + gx) * 3;
          grid10[idx3] = cnt > 0 ? Math.round(sR / cnt) : bg[0];
          grid10[idx3 + 1] = cnt > 0 ? Math.round(sG / cnt) : bg[1];
          grid10[idx3 + 2] = cnt > 0 ? Math.round(sB / cnt) : bg[2];
        }
      }

      // 4. Detect top-row miniCard occlusion on Slot 1 & compute legacy mean RGB
      let occludedRows = 0;
      if (slotIdx === 0) {
        const iconTop = cy - rEst * 0.78;
        const rowH = (rEst * 1.56) / 8;
        for (let rIdx = 0; rIdx < 6; rIdx++) {
          const rowMidY = iconTop + (rIdx + 0.5) * rowH;
          if (rowMidY <= miniCardBot + Math.round(rEst * 0.08)) {
            occludedRows = rIdx + 1;
            continue;
          }
          const y0 = Math.max(scanY0, Math.round(iconTop + rIdx * rowH));
          const y1 = Math.min(scanY1, Math.max(y0 + 1, Math.round(iconTop + (rIdx + 1) * rowH)));
          const x0 = Math.max(scanX0, Math.round(cx - rEst * 0.70));
          const x1 = Math.min(scanX1, Math.round(cx + rEst * 0.70));
          let occPx = 0, totPx = 0;
          for (let y = y0; y < y1; y++) {
            const ro = (y - scanY0) * stride;
            for (let x = x0; x < x1; x++) {
              const i = ro + ((x - scanX0) << 2);
              const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
              totPx++;
              if ((r > 250 && g > 250 && b > 250) || (r > 210 && g < 150 && b < 130 && (r - b) > 65)) occPx++;
            }
          }
          if (totPx > 0 && (occPx / totPx) > 0.55) occludedRows = rIdx + 1;
          else break;
        }
      }

      let sumR = 0, sumG = 0, sumB = 0, fgCnt = 0;
      const ir = rEst * 0.78;
      const fx0 = Math.max(scanX0, Math.floor(cx - ir));
      const fx1 = Math.min(scanX1, Math.ceil(cx + ir));
      const fy0 = Math.max(scanY0, Math.floor(cy - ir));
      const fy1 = Math.min(scanY1, Math.ceil(cy + ir));
      for (let y = fy0; y < fy1; y++) {
        const dy = (y - cy) / rEst;
        const ro = (y - scanY0) * stride;
        for (let x = fx0; x < fx1; x++) {
          const dx = (x - cx) / rEst;
          if (dx * dx + dy * dy > 0.61) continue;
          const i = ro + ((x - scanX0) << 2);
          const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
          const dBg = Math.abs(r - bg[0]) + Math.abs(g - bg[1]) + Math.abs(b - bg[2]);
          const dW = Math.abs(r - 255) + Math.abs(g - 255) + Math.abs(b - 255);
          if (dBg > 28 && dW > 24) {
            sumR += r; sumG += g; sumB += b; fgCnt++;
          }
        }
      }

      return {
        r: fgCnt > 0 ? sumR / fgCnt : 200,
        g: fgCnt > 0 ? sumG / fgCnt : 200,
        b: fgCnt > 0 ? sumB / fgCnt : 200,
        bg,
        grid10,
        hasLockBadge,
        occludedRows
      };
    });

    return {
      slots,
      geom: { cy, r: rEst, cxs, detected }
    };
  }

  function buildOcrCompositeCanvas(img, options) {
    const w = img.naturalWidth || img.width || 591;
    const h = img.naturalHeight || img.height || 1280;
    const partsOnly = !!(options && options.partsOnly);
    const keepParts = !!(options && (options.keepParts || options.partsOnly));

    // 1. 採樣食材像素色彩 (Slot 1, Slot 2, Slot 3)
    let rgbSlots = [
      { r: 240, g: 200, b: 140 },
      { r: 180, g: 105, b: 48 },
      { r: 250, g: 220, b: 160 }
    ];
    let meta = {
      slotTiers: ['white', 'white', 'white', 'white', 'white'],
      cardBotY: Math.round(h * 0.5234)
    };

    if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
      return { compositeCanvas: null, rgbSlots, meta };
    }

    let sampleCanvas = null;
    let sCtx = null;
    try {
      sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = w;
      sampleCanvas.height = h;
      sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true }) || sampleCanvas.getContext('2d');
      sCtx.drawImage(img, 0, 0, w, h);

      // 動態偵測白色卡片頂部邊界 (cardTop) - 單次批次讀取像素區塊取代逐列 getImageData
      let cardTop = Math.round(h * 0.05);
      try {
        const topScanStartY = Math.round(h * 0.02);
        const topScanEndY = Math.round(h * 0.16);
        const topScanH = Math.max(1, topScanEndY - topScanStartY);
        const topScanX = Math.round(w * 0.3);
        const topScanW = Math.max(1, Math.round(w * 0.4));
        const topBulkData = sCtx.getImageData(topScanX, topScanStartY, topScanW, topScanH).data;
        const topRowStride = topScanW * 4;
        for (let row = 0; row < topScanH; row++) {
          const rowOffset = row * topRowStride;
          const rowEnd = Math.min(rowOffset + topRowStride, topBulkData.length);
          if (rowEnd <= rowOffset) break;
          let whiteCount = 0;
          const total = (rowEnd - rowOffset) >> 2;
          for (let i = rowOffset; i < rowEnd; i += 4) {
            if (topBulkData[i] > 230 && topBulkData[i + 1] > 230 && topBulkData[i + 2] > 220) whiteCount++;
          }
          if (total > 0 && whiteCount / total > 0.70) {
            cardTop = topScanStartY + row;
            break;
          }
        }
      } catch (e) {}
      meta.cardTop = cardTop;

      // 動態偵測左側珊瑚紅懸浮資訊卡 (SP + Lv. XX 名稱) 的精準上下邊界
      let miniCardTop = cardTop + Math.round(h * (44 / 1024));
      let miniCardBot = miniCardTop + Math.round(h * (74 / 1024));
      try {
        const cScanW = Math.max(4, Math.round(w * 0.04));
        const cScanH = Math.max(1, Math.min(h, Math.round(h * 0.30)));
        const cData = sCtx.getImageData(0, 0, cScanW, cScanH).data;
        const cStride = cScanW * 4;
        let firstY = -1;
        let lastY = -1;
        for (let row = 0; row < cScanH; row++) {
          const ro = row * cStride;
          let coralCnt = 0;
          for (let i = ro; i < ro + cStride; i += 4) {
            const r = cData[i], g = cData[i + 1], b = cData[i + 2];
            if (r > 200 && g < 145 && b < 125 && (r - b) > 75) coralCnt++;
          }
          if (coralCnt >= Math.max(2, Math.floor(cScanW * 0.2))) {
            if (firstY === -1) firstY = row;
            lastY = row;
          }
        }
        if (firstY !== -1 && lastY - firstY >= Math.round(h * 0.04)) {
          miniCardTop = firstY;
          miniCardBot = lastY;
        }
      } catch (e) {}
      meta.miniCardTop = miniCardTop;
      meta.miniCardBot = miniCardBot;

      // 動態定位 3 個圓形奶油底食材槽 (單次批次讀取像素區塊，相容 20:9 / 狀態列 / 捲動遮擋與鎖定槽)
      try {
        const ingRes = extractIngredientSlotFeatures(sCtx, w, h, cardTop, miniCardTop, miniCardBot);
        if (ingRes && Array.isArray(ingRes.slots) && ingRes.slots.length === 3) {
          rgbSlots = ingRes.slots;
          meta.ingSlotsGeom = ingRes.geom;
        }
      } catch (e) {}

      // 動態黃色邊界偵測 (放寬掃描區間至 0.42h..0.65h，相容 16:9 / 20:9 / 21:9 與微捲動截圖)
      const scanStartY = Math.round(h * 0.42);
      const scanEndY = Math.round(h * 0.65);
      const scanH = Math.max(1, scanEndY - scanStartY);
      const scanStartX = Math.round(w * 0.34);
      const scanEndX = Math.round(w * 0.51);
      const scanW = Math.max(1, scanEndX - scanStartX);

      const botBulkData = sCtx.getImageData(scanStartX, scanStartY, scanW, scanH).data;
      const botRowStride = scanW * 4;
      for (let row = 0; row < scanH; row++) {
        const rowOffset = row * botRowStride;
        const rowEnd = Math.min(rowOffset + botRowStride, botBulkData.length);
        if (rowEnd <= rowOffset) break;
        let yellowCount = 0;
        const total = (rowEnd - rowOffset) >> 2;
        for (let i = rowOffset; i < rowEnd; i += 4) {
          const r = botBulkData[i], g = botBulkData[i + 1], b = botBulkData[i + 2];
          if (r > 180 && g > 130 && g < 220 && b < 120 && (r - b > 70)) {
            yellowCount++;
          }
        }
        if (total > 0 && yellowCount / total > 0.50) {
          meta.cardBotY = scanStartY + row;
          break;
        }
      }
    } catch (e) {}

    // 副技能按鈕座標計算 (依遊戲寬度 w/591 等比縮放，消除 16:9 / 20:9 / 21:9 垂直偏移)
    const u = w / 591;
    const cardBotY = meta.cardBotY;
    const r1_y = cardBotY + Math.round(36 * u);
    const r2_y = cardBotY + Math.round(131 * u);
    const r3_y = cardBotY + Math.round(226 * u);
    const btn_h = Math.round(60 * u);
    const btn_w = Math.round(240 * u);
    const col1_x = Math.round(40 * u);
    const col2_x = Math.round(310 * u);

    const slotCoords = [
      { x: col1_x, y: r1_y, w: btn_w, h: btn_h },
      { x: col2_x, y: r1_y, w: btn_w, h: btn_h },
      { x: col1_x, y: r2_y, w: btn_w, h: btn_h },
      { x: col2_x, y: r2_y, w: btn_w, h: btn_h },
      { x: col1_x, y: r3_y, w: btn_w, h: btn_h }
    ];

    // 色階分區與按鈕階層辨別 (金色、藍色、白色)
    const slotTiers = [];
    if (sCtx) {
      for (const slot of slotCoords) {
        try {
          const sampleY0 = slot.y + Math.round(slot.h * 0.55);
          const sampleH = Math.round(slot.h * 0.30);
          const sampleX0 = slot.x + Math.round(slot.w * 0.10);
          const sampleW = Math.round(slot.w * 0.80);
          const patch = sCtx.getImageData(sampleX0, sampleY0, sampleW, sampleH).data;

          let sumR = 0, sumG = 0, sumB = 0, bgCount = 0;
          for (let i = 0; i < patch.length; i += 4) {
            const r = patch[i], g = patch[i + 1], b = patch[i + 2];
            const gray = r * 0.299 + g * 0.587 + b * 0.114;
            if (gray > 130) {
              sumR += r; sumG += g; sumB += b; bgCount++;
            }
          }
          if (bgCount > 0) {
            const meanR = sumR / bgCount;
            const meanB = sumB / bgCount;
            if (meanR - meanB > 22) slotTiers.push('gold');
            else if (meanB - meanR > 5) slotTiers.push('blue');
            else slotTiers.push('white');
          } else {
            slotTiers.push('white');
          }
        } catch (e) {
          slotTiers.push('white');
        }
      }
      meta.slotTiers = slotTiers;
    }

    function cropAndEnhance(sx, sy, sw, sh, scale = 2.5, mode = 'binarize', threshold = 135) {
      const pad = 16;
      const c = document.createElement('canvas');
      const dw = Math.max(10, Math.round(sw * scale));
      const dh = Math.max(10, Math.round(sh * scale));
      c.width = dw + pad * 2;
      c.height = dh + pad * 2;
      const ctx = c.getContext('2d', { willReadFrequently: true }) || c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, pad, pad, dw, dh);

      try {
        const imgData = ctx.getImageData(pad, pad, dw, dh);
        const d = imgData.data;

        if (mode === 'red_channel') {
          for (let i = 0; i < d.length; i += 4) {
            const v = d[i] < 180 ? 0 : 255;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        } else if (mode === 'blue_channel') {
          for (let i = 0; i < d.length; i += 4) {
            const v = d[i + 2] < 150 ? 0 : 255;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        } else if (mode === 'binarize') {
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const v = gray < threshold ? 0 : 255;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        } else if (mode === 'red_stretch') {
          // 以紅色通道拉伸：綠色 Lv. XX 與深色寶可夢名稱在紅通道皆呈深黑，而珊瑚紅卡片邊框 (R≈235) 自動融入純白背景
          const lo = Array.isArray(threshold) ? threshold[0] : 92;
          const hi = Array.isArray(threshold) ? threshold[1] : 234;
          const span = Math.max(1, hi - lo);
          for (let i = 0; i < d.length; i += 4) {
            const cVal = Math.min(255, Math.max(0, Math.round(((d[i] - lo) / span) * 255)));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        } else if (mode === 'auto_stretch' || mode === 'nature_pill') {
          const hist = new Int32Array(256);
          const totalPx = d.length >> 2;
          const eraseGreen = mode === 'nature_pill';
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            if (eraseGreen && g > r + 18 && g > b + 12) {
              d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
              hist[255]++;
            } else {
              const gray = Math.min(255, Math.max(0, Math.round(r * 0.299 + g * 0.587 + b * 0.114)));
              hist[gray]++;
            }
          }
          const targetP1 = Math.max(1, Math.floor(totalPx * 0.01));
          const targetP85 = Math.max(1, Math.floor(totalPx * 0.85));
          let acc = 0, p1 = 80, p85 = 240, gotP1 = false;
          for (let v = 0; v < 256; v++) {
            acc += hist[v];
            if (!gotP1 && acc >= targetP1) { p1 = v; gotP1 = true; }
            if (acc >= targetP85) { p85 = v; break; }
          }
          let lo = 85, hi = 235;
          if (p85 - p1 >= 22) {
            lo = Math.max(0, p1 - 4);
            hi = Math.min(255, p85 - Math.max(8, Math.round((p85 - p1) * 0.14)));
          }
          const span = Math.max(1, hi - lo);
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const cVal = Math.min(255, Math.max(0, Math.round(((gray - lo) / span) * 255)));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        } else if (mode === 'stretch') {
          const lo = Array.isArray(threshold) ? threshold[0] : 100;
          const hi = Array.isArray(threshold) ? threshold[1] : 240;
          const span = Math.max(1, hi - lo);
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const cVal = Math.min(255, Math.max(0, Math.round(((gray - lo) / span) * 255)));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        } else if (mode === 'contrast') {
          const factor = 2.5;
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const cVal = Math.min(255, Math.max(0, factor * (gray - 128) + 128));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        }
        ctx.putImageData(imgData, pad, pad);
      } catch (e) {}

      return c;
    }

    // 依目標像素高度動態正規化縮放倍率，確保 473px 壓縮圖與 1440px 高解析截圖輸出一致字高
    function scaleForTargetH(sh, targetH, minScale = 0.8, maxScale = 3.0) {
      return Math.min(maxScale, Math.max(minScale, targetH / Math.max(1, sh)));
    }

    // 副技能裁切：精準取文字中段並以動態色階拉伸自動適配金／藍／白與鎖定淺灰字
    function cropSubskillSlotSafe(slot, tier) {
      const sx = slot.x + Math.round(slot.w * 0.08);
      const sy = slot.y + Math.round(slot.h * 0.22);
      const sw = Math.round(slot.w * 0.84);
      const sh = Math.round(slot.h * 0.58);
      return cropAndEnhance(sx, sy, sw, sh, scaleForTargetH(sh, 74, 0.9, 2.8), 'auto_stretch');
    }

    // 各個錨點視圖切片 (以珊瑚紅資訊卡 miniCardTop/Bot 與 cardBotY 為精準定位)
    const miniTop = meta.miniCardTop != null ? meta.miniCardTop : Math.round(h * 0.062);
    const miniBot = meta.miniCardBot != null ? meta.miniCardBot : Math.round(h * 0.135);
    const miniH = Math.max(30, miniBot - miniTop);
    const nameY = miniTop + Math.round(miniH * 0.45);
    const nameH = Math.max(20, Math.round(miniH * 0.52));

    // 獨立綠色 Lv. XX 切片 (專供 eng 數字白名單 PSM 7 辨識，徹底杜絕 Lv. 50/60 被截斷為 Lv. 5/6)
    const binLv = cropAndEnhance(Math.round(w * 0.192), nameY, Math.round(w * 0.165), nameH, scaleForTargetH(nameH, 96, 1.0, 3.0), 'red_stretch', [85, 226]);
    // 完整「Lv. XX 寶可夢名稱」整列 (供名稱辨識與雙重等級交叉驗證)
    const binNameLv = cropAndEnhance(Math.round(w * 0.195), nameY, Math.round(w * 0.43), nameH, scaleForTargetH(nameH, 82, 0.85, 2.6), 'red_stretch', [92, 234]);
    const carryH = Math.round(147 * u);
    const carryNum = cropAndEnhance(Math.round(w * 0.35), miniBot + Math.round(122 * u), Math.round(w * 0.35), carryH, scaleForTargetH(carryH, 210, 0.9, 2.2), 'stretch', [90, 235]);
    // 主技能區域精準貼齊 cardBotY 上方黃框內容區，避開持有上限與左側圓示
    const msH = Math.round(186 * u);
    const msY = Math.max(0, cardBotY - msH);
    const msX = Math.round(w * 0.18);
    const msW = Math.round(w * 0.78);
    const mainSkill = cropAndEnhance(msX, msY, msW, msH, scaleForTargetH(msH, 240, 0.85, 2.0), 'stretch', [85, 235]);

    // 食材 Slot 2 / Slot 3 右下角 xN 數量角標切片 (接通 [ING_QTY_2/3] 輔助區分相近色食材)
    const ingQtyParts = [];
    if (meta.ingSlotsGeom && meta.ingSlotsGeom.detected) {
      const { cy: iCy, r: iR, cxs: iCxs } = meta.ingSlotsGeom;
      for (const sIdx of [1, 2]) {
        const qx = Math.max(0, Math.round(iCxs[sIdx] + iR * 0.05));
        const qy = Math.max(0, Math.round(iCy + iR * 0.28));
        const qw = Math.min(w - qx, Math.max(12, Math.round(iR * 0.98)));
        const qh = Math.min(h - qy, Math.max(12, Math.round(iR * 0.74)));
        ingQtyParts.push({
          name: `ING_QTY_${sIdx + 1}`,
          canvas: cropAndEnhance(qx, qy, qw, qh, scaleForTargetH(qh, 64, 1.0, 3.0), 'auto_stretch'),
          psm: '7', digitsOnly: true, whitelist: '0123456789xX×'
        });
      }
    }

    const slotCanvases = slotCoords.map((coord, idx) => {
      const tier = meta.slotTiers[idx] || 'white';
      return { name: `SLOT${idx + 1}:${tier}`, canvas: cropSubskillSlotSafe(coord, tier), psm: '7' };
    });

    // 性格膠囊左半與右半 (以寬度 u 等比定位，消除 16:9 / 20:9 / 21:9 偏移)
    const natNameY = cardBotY + Math.round(425 * u);
    const natNameH = Math.round(78 * u);
    const safeNatNameY = Math.min(h - natNameH - 4, Math.max(0, natNameY));
    const natureName = cropAndEnhance(Math.round(w * 0.09), safeNatNameY, Math.round(w * 0.36), natNameH, scaleForTargetH(natNameH, 125, 0.9, 2.6), 'nature_pill');

    const natDescY = cardBotY + Math.round(410 * u);
    const natDescH = Math.round(112 * u);
    const safeNatDescY = Math.min(h - natDescH - 4, Math.max(0, natDescY));
    const natureDesc = cropAndEnhance(Math.round(w * 0.48), safeNatDescY, Math.round(w * 0.48), natDescH, scaleForTargetH(natDescH, 165, 0.85, 2.2), 'stretch', [85, 235]);

    const parts = [
      { name: 'BIN_LV', canvas: binLv, psm: '7', digitsOnly: true, whitelist: '0123456789Lv.' },
      { name: 'NAME', canvas: binNameLv, psm: '7' },
      ...ingQtyParts,
      { name: 'CARRY_NUM', canvas: carryNum, psm: '6' },
      { name: 'MAINSKILL', canvas: mainSkill, psm: '6' },
      ...slotCanvases,
      { name: 'NATURE', canvas: natureName, psm: '7' },
      { name: 'NATURE_DESC', canvas: natureDesc, psm: '6' }
    ].filter(p => !!p.canvas);

    if (sampleCanvas) {
      sampleCanvas.width = 0;
      sampleCanvas.height = 0;
    }

    if (partsOnly) {
      return { compositeCanvas: null, parts, rgbSlots, meta };
    }

    const padding = 18;
    const headerHeight = 20;
    const totalH = parts.reduce((acc, p) => acc + p.canvas.height + headerHeight + padding, padding);
    const maxW = Math.max(...parts.map(p => p.canvas.width), 500);

    const compCanvas = document.createElement('canvas');
    compCanvas.width = maxW + 40;
    compCanvas.height = totalH;
    const compCtx = compCanvas.getContext('2d');
    compCtx.fillStyle = '#ffffff';
    compCtx.fillRect(0, 0, compCanvas.width, compCanvas.height);
    compCtx.font = 'bold 16px monospace';
    compCtx.fillStyle = '#000000';

    let curY = padding;
    for (const part of parts) {
      compCtx.fillText(`[${part.name}]`, 20, curY + 16);
      curY += headerHeight;
      compCtx.drawImage(part.canvas, 20, curY);
      curY += part.canvas.height + padding;
      if (!keepParts) {
        part.canvas.width = 0;
        part.canvas.height = 0;
      }
    }

    return keepParts
      ? { compositeCanvas: compCanvas, parts, rgbSlots, meta }
      : { compositeCanvas: compCanvas, rgbSlots, meta };
  }

  /* ─── 依據持有上限反推睡飽飽獎章 (Carry to Good-Night Ribbon Deduction) ─── */
  function deduceRibbonFromCarry(pkm, currentLvl, subskillsList, carryVal) {
    if (!pkm || carryVal == null || isNaN(carryVal)) return 0;
    const baseCarry = parseInt(pkm.carry, 10) || 20;

    // 副技能解鎖等級門檻：Lv.10, Lv.25, Lv.50, Lv.70, Lv.80
    const unlockThresholds = [10, 25, 50, 70, 80];
    let subskillCarryBonus = 0;
    const actualLvl = parseInt(currentLvl, 10) || 1;

    for (let i = 0; i < (subskillsList || []).length; i++) {
      const reqLvl = unlockThresholds[i] || 80;
      if (actualLvl >= reqLvl) {
        const skName = subskillsList[i];
        if (skName === '持有上限提升S') subskillCarryBonus += 6;
        else if (skName === '持有上限提升M') subskillCarryBonus += 12;
        else if (skName === '持有上限提升L') subskillCarryBonus += 18;
      }
    }

    const diff = carryVal - baseCarry - subskillCarryBonus;
    if (diff >= 8) return 4;
    if (diff >= 6) return 3;
    if (diff >= 3) return 2;
    if (diff >= 1) return 1;
    return 0;
  }

  /* ─── 多錨點智能 OCR 解析核心 ─────────────────────────────── */
  function normalizeOcrText(txt) {
    if (!txt) return '';
    let str = txt
      .replace(/\s+/g, '')
      .replace(/[（(]/g, '(')
      .replace(/[）)]/g, ')')
      .replace(/提昇/g, '提升')
      .replace(/機傘/g, '機率')
      .replace(/革忙/g, '幫忙')
      .replace(/事忙/g, '幫忙')
      .replace(/紫忙/g, '幫忙')
      .replace(/类动/g, '獎勵')
      .replace(/奖励/g, '獎勵')
      .replace(/树果/g, '樹果')
      .replace(/数量/g, '數量')
      .replace(/等级/g, '等級')
      .replace(/[5$]/g, 'S')
      .replace(/知$/g, 'M')
      .replace(/W$/g, 'M');

    for (const [bad, good] of OCR_CONFUSION_MAP) {
      if (str.includes(bad)) {
        str = str.replaceAll(bad, good);
      }
    }
    return str;
  }

  function matchSubskillTextWithTier(clean, tier) {
    const candidates = tier === 'gold' ? GOLD_SKILLS : (tier === 'blue' ? BLUE_SKILLS : (tier === 'white' ? WHITE_SKILLS : null));
    const pool = candidates ? Array.from(candidates) : SUBSKILLS_DATA.map(s => s.name);

    for (const sk of pool) {
      if (clean.includes(sk)) return sk;
    }

    let bestSk = null;
    let bestScore = -1;
    for (const sk of pool) {
      let score = 0;
      if (clean.includes('樹果') && sk.includes('樹果')) score += 50;
      if (clean.includes('幫手') && sk.includes('幫手')) score += 50;
      if (clean.includes('睡眠') && sk.includes('睡眠')) score += 50;
      if (clean.includes('活力') && sk.includes('活力')) score += 50;
      if ((clean.includes('夢之') || clean.includes('碎片')) && sk.includes('夢之碎片')) score += 60;
      if (clean.includes('研究') && sk.includes('研究')) score += 50;
      if (clean.includes('技能等級') && sk.includes('技能等級')) score += 50;
      if (clean.includes('幫忙速度') && sk.includes('幫忙速度')) score += 50;
      if (clean.includes('食材機率') && sk.includes('食材機率')) score += 50;
      if (clean.includes('技能機率') && sk.includes('技能機率')) score += 50;
      if (clean.includes('持有上限') && sk.includes('持有上限')) score += 50;

      let common = 0;
      for (const c of sk) {
        if (clean.includes(c)) common++;
      }
      score += common * 10;
      if (score > bestScore) {
        bestScore = score;
        bestSk = sk;
      }
    }
    return bestScore >= 20 ? bestSk : pool[0];
  }

  const _ING_CREAM_BG = [254, 252, 229];
  const _ING_TEMPLATES_B64 = {
    '一口堅果': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl8N7A6s6n/vzl/vzl/vzl/vzl9uzT6Mqi57t66adG5sWa7dSw/vzl/vzl4aRw6I8755k32pRI/M955bBx/vzl/vzl26B343Qm5Z1O/M1z5pg77dSy/vzl/vzl9uvSz4NW56FH8KI65LuO/vzl/vzl/vzl/vzl/vzl8ODE7Ne5/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '品鮮蘑菇': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/fvk17yeyIley39a1a+S/vzl/vzl/vzl1LiauVYOyF8Py18XzVgr2Luh/vzl/vzl49G3olESqFACulUPvVcPvH9U/vzl/vzl/vzl1Lib4axusmQlpU0FtXlT/vzl/vzl/vzl1bKL7sKCzK6T0LKU8ObO/vzl/vzl/vzl2L2ezpNb4c+1/vzl/vzl/vzl/vzl/vzl/vzl+fTc/vzl/vzl/vzl/vzl',
    '哞哞鮮奶': '/vzl/vzl/frj5NO649O6/Pri/vzl/vzl/vzl/vzl2MGnjX+lhHKZ0bqk/vzl/vzl/vzl/vzl0rif28/IxMDKy7CX/vzl/vzl/vzl/vzl1Lyo///v///v1r2Y/vzl/vzl/vzl/vzls5+i69HQ7NHQtaCZ/vzl/vzl/vzl/vzlvqil6NHS6dDRwKqZ/vzl/vzl/vzl/vzlzK6X+/jg+/faza+M/vzl/vzl/vzl/vzl9/La2sSr2sSr+PPc/vzl/vzl',
    '好眠番茄': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl59jAyKmLtZJy5da9/vzl/vzl/vzl4MSsz1A9fG0ucHcuxlE42rSd/vzl/vzl1XFf/VJM3Ek91kw8/U5J0lVF/vzl/vzl1m9Y/1RJ/0tG/1dM/1VKz0o5/frj/vzl1aiQ7kU9+1lK+ktD70M8zYx1/vzl/vzl/vzl2LScz3Jhz21c1KeQ/Pni/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '嫩亮酪梨': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl8OXKysOT7eDE9uzT/vzl/vzl/vzl/PnhcIwvbIEbn6wr1LJw/vzl/vzl/vzl9+3Vp5A2yukyyewusL44/vzl/vzl/vzl/vzlt8JDy/BEsOErnbQz/vzl/vzl/vzl/vzlp7BYmNAyntRCtLZu/vzl/vzl/vzl/vzl+PHZycOMx8GI+vTc/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '放鬆可可': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl+PLb1LCMz5ptrHBQ/vvk/vzl/vzl9e7Wx4FD7pc164wrmWcbnIxf/vzl/vzl0ad96owt8JQw5oYrqGsfS2kV697G/vzlzItU7I4u3Xkp44AujGAaRlwP8ObO/vzlzI9f23Mp2nMpwGMq0LCVz7id/Pni/vzl2bufw4plyp+A6t7F/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '暖暖薑': '/vzl/vzl/vzl/vzl/fvk8efP/vzl/vzl/vzl+PLb1bWR5NO6yJBS3qNK17iV/vzl/vzl0q6C+L1Tu3Qx+L1U97lO0rCN/vzl/vzl2LuY87lW9LhU+bxT0Ic128Om/vzl/vzl2LuZ8LZW979b86pF9KtD0Jld/vzl/vzl06Zw+MBb97tX7bVSyZZn5ta8/vzl/vzl4s6y0I9Cy4E6zJZM9OzV/vzl/vzl/vzl/vzl9e7X+/jh9e7W/vzl/vzl/vzl',
    '沉甸甸南瓜': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl6tu78+nQ/vzl/vzl/vzl/vzl9uzS56JOx4gwyIMr5qFP+PHZ/vzl/vzl6Lhy/7Us+rg6+q4f/7Ac6Lx+/vzl/vzl6rls/6wV/7EZ/7EZ/6UT6bV0/vzl/vzl79277qos/b4s/LUl65kj8eHD/vzl/vzl/vzl9uzT6syn6s6p9+/W/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '火辣香草': '/vzl/vzl/vzl/vzl/vzl+/jh/fvk/vzl/vzl/vzl/vzl5tK7wVlWzztHrmVV/vzl/vzlyo98zaePymRh6kVZ1zA/xZmD/vzl/vzlz1tZzyk/zU9D2SY12Sg93sSt/vzl/vzlvU9Kvl1BxmBBwkNGxVRT1q2Y/vzl/vzl0KiR16da0G5P3TVDyi421qOR/vzl/vzl07aWyp1mzoZ4xnBm2Lah/vzl/vzl/vzl+vXe8ejR/vzl/vzl/vzl/vzl/vzl',
    '特選蘋果': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl9OzVt6t2oqNYtZZw7ODI/vzl/vzl/vzl5te+kkcgnDwUhjcfv2lR9O3V/vzl/vzl1KOK9D0p9jwo7S0b9DMhzoBo/vzl/vzl04Zu8SsZ8SsZ8SsZ7yoYyWBK/vzl/vzl2bee3iUT5iMT4y4T2R8OzpiA/vzl/vzl/fvkyIxrx00dylQiw3hS+fXd/vzl/vzl/vzl/vzl9/Ha9/La/vzl/vzl/vzl',
    '特選蛋': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl+PLb1Luh07qg9/La/vzl/vzl/vzl/vzl0LSb/v3q/v7n0rid/vzl/vzl/vzl+/jg18Cm///p//7m176g/Pni/vzl/vzl8ejQ4dC0//7j/vrd38Wi8+rT/vzl/vzl/fvkz6+O/O/L+ejAz6mB/frj/vzl/vzl/vzl6t3E0K2K0K2J59i//vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '甜甜蜜': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl2Miwubmkubml2cmx/vzl/vzl/vzl5da9eMXBzt6cz96bdsC759nA/vzl/vzl3ciurb18i8SSicOSqK1m3squ/vzl/vzl1r2d/8It/74j/78k/6sY1LeJ/vzl/vzl2cKn+bdB/68b/6wZ96Mo2cGi/vzl/vzl/frj0LGO1ZdL1ZNB0rCF/fvk/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '窩心洋芋': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl8OfP2MCk1LiZ7uTM/vzl/vzl/vzl3sis2qZm9cZ898l926Ri1rmZ/vzl+/jh0Zxj+cyC+Mp/+Mh89MBx0ppc+PPc+PPb0JNR9L9w9sN298Z59sR2zpBO+PLb/vzlz6qG4J1M77Jg6KRP2ZFD0a6L/vzl/vzl/vzl2sKmzZ90zqN74M2z/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '粗枝大蔥': '/vzl/vzl/vzl/vzl/vzl/vzl/fvk/vzl/vzl/vzl/vzlm5JqyLqbm590kH5X/vzl/vzl/vzl/vzlqa6ENIU1HYIweWM7+fTd/vzl/vzl/fvkoalpMKxEIJY6tqyK/vzl/vzl/vzlzbGV5uW8q6JphoVY28iu/vzl/vzlzrKX5dy5vZ56+PPc8+zU/frj/vzl/vzlonFPpHlU7+XN/vzl/vzl/vzl/vzl/vzl9OzV7uTM/vzl/vzl/vzl/vzl/vzl',
    '純粹油': '/vzl/vzl/PrjwrGUwK6S/frj/vzl/vzl/vzl/vzl9e7WaXpSXGtF9u/X/vzl/vzl/vzl/vzl3sqw3cqL08N6382y/vzl/vzl/vzl8+vTzbFY6ds/49c6u6A6+PPc/vzl/vzl6NnB4NOX6eSC5eF8yr1v8OfP/vzl/vzl6NnB593F5+vG4ue40ceR8OfP/vzl/vzl7uPLzbNQ49lZ3dVUvKM+9e7X/vzl/vzl/vzl4c+2z7WKzrWJ49K5/vzl/vzl',
    '美味尾巴': '/vzl/vzl/fvk/Pjh/vzl/vzl/vzl/vzl/vzl5dO81ZuX2Jyb3cKs/vzl/vzl/vzl/vzl1aOa/8XT/8XT05qU0LOc5NO7/vzl/vzl1pmY/8XT/cHP06GW1bql1rus9vDY/vzl05iU/8XT/sPS26Kg3MS06tvT4tG4/vzl2Lmk7qi1/b/O/cvV+PHrzK+h9/DZ/vzl/vzl1rahzoyJz4eIyqqZ5dW9/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '萌綠大豆': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl9e3W0auC06+J/vzl/vzl/vzl9e7W0KuEt4dk/d+j56lq17qe/vzl/fvkyZt5/Nme0qJk2aVm68luvZw58urS28Wr0MFP7cFw3tlx+t+b78ByyJBm/Pni8OfPzplnvJtUup097K1p/79506F6/vzl/vzl/vzl/vzl+PPc2sKm1KyI7N/H/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '萌綠玉米': '/vzl/vzl/vzl/vzl/frj9ezT/Pni/vzl/vzl/vzl/vzl/Pni3ruO3rZ42LOT/vzl/vzl7+LIrpxe3rNW++E85rI19erS/vzl/vzl0sqTkqsm+tkk/dsp5Kcu/frj/vzl/Pjhr55Sdrwg0NEd/csapaMYr5pW/Pni/vzlsrhpfcYk1cQUz6UU4NCp/vzl/vzl/vzl3M6qeZ8ga5QXw72G/vzl/vzl/vzl/vzl/vzl8+nQ9ezT/vzl/vzl/vzl/vzl',
    '豆製肉': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl28Cl1JBkw3lO6dvD/vzl/vzl/vzl3sar6KBs+aRo9pJWzZRx/vzl/vzl7eHI25tq+ruJ96Rv8YhPzZh4/vzl/vzl0512+6Rn96Bl9Jhez25B8ejR/vzl/vzlzX5T8olP84tR22073sSp/vzl/vzl/vzl0rCUuFUpx2c72bme/vzl/vzl/vzl/vzl/vzl/Prj/fvk/vzl/vzl/vzl/vzl',
    '醒腦咖啡豆': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl9/DZ0K6P2L6i/vzl/vzl/vzl/vzl/vzly6WF4a943Kdy3car/vzl/vzl/vzl1LWXr3RMzpFc1Z1pqmxEtoJf/Pri6tzEz5hl2qZwp2I3l1Mvv4RVsHNI7eHJ7OHJuX5Rt3NCmlgxpGZBw4tdqWlA5NS8/vzl8ejR6dvD9vDZ28SqvpV33Mas/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl'
  };
  let _decodedIngTemplates = null;
  const _B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  function _getDecodedIngTemplates() {
    if (_decodedIngTemplates) return _decodedIngTemplates;
    _decodedIngTemplates = {};
    for (const key in _ING_TEMPLATES_B64) {
      if (!Object.prototype.hasOwnProperty.call(_ING_TEMPLATES_B64, key)) continue;
      const b64 = _ING_TEMPLATES_B64[key];
      const out = new Uint8Array(192);
      for (let i = 0, oi = 0; i < b64.length; i += 4) {
        const n = (_B64_CHARS.indexOf(b64[i]) << 18) | (_B64_CHARS.indexOf(b64[i + 1]) << 12) | (_B64_CHARS.indexOf(b64[i + 2]) << 6) | _B64_CHARS.indexOf(b64[i + 3]);
        if (oi < 192) out[oi++] = (n >> 16) & 255;
        if (oi < 192) out[oi++] = (n >> 8) & 255;
        if (oi < 192) out[oi++] = n & 255;
      }
      _decodedIngTemplates[key] = out;
    }
    return _decodedIngTemplates;
  }

  function _buildIngMask(isLocked, occludedRows) {
    const mask = new Float32Array(64);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const dx = (x - 3.5) / 3.8, dy = (y - 3.5) / 3.8;
        let w = Math.sqrt(dx * dx + dy * dy) > 1.15 ? 0.20 : 1.0;
        if (y === 6 && x === 6) w = 0.25;
        else if (y === 7 && x === 5) w = 0.25;
        else if ((y === 6 && x === 7) || (y === 7 && x >= 6)) w = 0.0;
        if (isLocked) {
          if (y === 0) w = 0.0;
          else if (y === 1 && (x === 0 || x === 7)) w *= 0.35;
        }
        if (occludedRows > 0 && y < Math.min(6, occludedRows)) w = 0.0;
        mask[y * 8 + x] = w;
      }
    }
    return mask;
  }

  function _computeIngGridFeatures(g8, bg, mask) {
    const vRgb = new Float32Array(192), vOpp = new Float32Array(128), lum = new Float32Array(64), mag = new Float32Array(64);
    let lumSum = 0, wSum = 0, maxMag = 0, rgbSqSum = 0, brightWSum = 0;
    for (let i = 0; i < 64; i++) {
      const m = mask[i], i3 = i * 3;
      const dR = bg[0] - g8[i3], dG = bg[1] - g8[i3 + 1], dB = bg[2] - g8[i3 + 2];
      vRgb[i3] = dR * m; vRgb[i3 + 1] = dG * m; vRgb[i3 + 2] = dB * m;
      vOpp[i * 2] = (dR - dG) * m; vOpp[i * 2 + 1] = (0.5 * (dR + dG) - dB) * m;
      const l = (dR + dG + dB) / 3;
      lum[i] = l; lumSum += l * m; wSum += m;
      const sq = dR * dR + dG * dG + dB * dB;
      rgbSqSum += sq * m * m;
      const mg = Math.sqrt(sq);
      mag[i] = mg;
      if (m > 0.3 && mg > maxMag) maxMag = mg;
      if (m > 0.3 && dB < -4 && dR < 16 && dG < 16) brightWSum += m;
    }
    const lumMean = wSum > 1e-6 ? lumSum / wSum : 0;
    const vLum = new Float32Array(64), hist = new Float32Array(13);
    const thresh = maxMag * 0.18 + 2.0;
    let cSum = 0, lAbsSum = 0, fgWSum = 0, histSum = 0;
    for (let i = 0; i < 64; i++) {
      const m = mask[i];
      vLum[i] = (lum[i] - lumMean) * m;
      if (m > 0.3 && mag[i] > thresh) {
        const i3 = i * 3;
        const dR = bg[0] - g8[i3], dG = bg[1] - g8[i3 + 1], dB = bg[2] - g8[i3 + 2];
        const rg = dR - dG, yb = 0.5 * (dR + dG) - dB;
        const ch = Math.sqrt(rg * rg + yb * yb);
        let bIdx = Math.floor(((Math.atan2(yb, rg) + Math.PI) / (2 * Math.PI)) * 12) % 12;
        if (bIdx < 0) bIdx += 12;
        const cw = ch * m;
        hist[bIdx] += cw; histSum += cw; cSum += cw; lAbsSum += Math.abs(lum[i]) * m; fgWSum += m;
      }
    }
    if (fgWSum > 1e-6) {
      const meanC = cSum / fgWSum, meanL = lAbsSum / fgWSum;
      hist[12] = Math.max(0, (1 - meanC / (meanL + meanC + 1e-3)) * (histSum + 1e-3));
    }
    const normRgb = wSum > 1e-6 ? Math.sqrt(rgbSqSum / wSum) : 0;
    const cov = wSum > 1e-6 ? fgWSum / wSum : 0;
    const brightCore = wSum > 1e-6 ? brightWSum / wSum : 0;
    return { vRgb, vOpp, vLum, hist, normRgb, cov, brightCore };
  }

  function _cosSimVec(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    return (na > 1e-6 && nb > 1e-6) ? dot / Math.sqrt(na * nb) : 0;
  }

  function _simIngFeatures(f1, f2, isLocked) {
    const covSim = 1 - Math.min(1, Math.abs((f1.cov || 0) - (f2.cov || 0)) * 2.2);
    const bcSim = 1 - Math.min(1, Math.abs((f1.brightCore || 0) - (f2.brightCore || 0)) * 3.0);
    const base = 0.30 * _cosSimVec(f1.vRgb, f2.vRgb) + 0.30 * _cosSimVec(f1.vOpp, f2.vOpp) + 0.14 * _cosSimVec(f1.vLum, f2.vLum) + 0.12 * _cosSimVec(f1.hist, f2.hist) + 0.07 * covSim + 0.07 * bcSim;
    if (!isLocked && f1.normRgb > 1 && f2.normRgb > 1) {
      const magSim = Math.min(f1.normRgb, f2.normRgb) / Math.max(f1.normRgb, f2.normRgb);
      return 0.88 * base + 0.12 * magSim;
    }
    return base;
  }

  function _sliceGrid10To8(grid10, dx, dy) {
    const g8 = new Float32Array(192);
    for (let y = 0, oi = 0; y < 8; y++) {
      const rowOff = (y + dy) * 10;
      for (let x = 0; x < 8; x++) {
        const si = (rowOff + (x + dx)) * 3;
        g8[oi++] = grid10[si]; g8[oi++] = grid10[si + 1]; g8[oi++] = grid10[si + 2];
      }
    }
    return g8;
  }

  function parsePokemonFromOcr(text, rgbSlots, allPokemons, meta) {

    const _FALLBACK_BOX_OCR_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

    function _getBoxOcrCaps() {
      const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                 (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
      return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_BOX_OCR_CAPS;
    }

    const clean = normalizeOcrText(text);

    // 1. 等級預先萃取 (優先從 [BIN_LV] 獨立數字切片與 [NAME] 讀取；嚴禁經 normalizeOcrText 避免 5->S 截斷)
    let level = 30;
    let foundLevel = false;
    const caps = _getBoxOcrCaps();
    const maxAllowedLvl = Math.min(caps.THEORETICAL_MAX_LEVEL || 100, (caps.POKEMON_LEVEL_CAP || 70) + 5);
    const fixLvTok = (tok) => tok.replace(/\s+/g, '').replace(/[〇。○oOQD]/g, '0').replace(/[Il|!]/g, '1').replace(/[Zz]/g, '2').replace(/[$Ss]/g, '5').replace(/b/g, '6').replace(/B/g, '8').replace(/[gq]/g, '9');
    const extractLvSeg = (rawSeg, allowBare) => {
      if (!rawSeg) return null;
      const fixed = rawSeg.replace(/((?:L\.?\s*v|LV|1v|iv|v)\.?\s*)([0-9$SsOoIl|!BQDZzgq〇。○\s]{1,5})/gi, (_, pfx, tok) => pfx + fixLvTok(tok));
      const mPfx = fixed.match(/(?:L\.?\s*v|LV|1v|iv|v)\.?\s*(\d{1,3})/i);
      if (mPfx) { const v = parseInt(mPfx[1], 10); if (v >= 1 && v <= maxAllowedLvl) return v; }
      if (allowBare) {
        const bare = fixLvTok(rawSeg).match(/(\d{1,2})/);
        if (bare) { const v = parseInt(bare[1], 10); if (v >= 1 && v <= maxAllowedLvl) return v; }
      } else {
        const mBare = fixed.replace(/(\d)\s+(?=\d)/g, '$1').match(/\b(\d{1,2})\b/);
        if (mBare) { const v = parseInt(mBare[1], 10); if (v >= 1 && v <= maxAllowedLvl) return v; }
      }
      return null;
    };
    const binLvMatch = text.match(/\[BIN_LV\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const nameSecMatch = text.match(/\[NAME\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const lvFromBin = binLvMatch ? extractLvSeg(binLvMatch[1], true) : null;
    const lvFromName = nameSecMatch ? extractLvSeg(nameSecMatch[1], false) : null;
    // 若 [BIN_LV] 與 [NAME] 同時有值且其中一方為 2 位數 (例如 50/60) 而另一方疑似截斷成 1 位數 (5/6)，優先取 2 位數
    if (lvFromBin != null && lvFromName != null && lvFromBin < 10 && lvFromName >= 10 && Math.floor(lvFromName / 10) === lvFromBin) {
      level = lvFromName; foundLevel = true;
    } else if (lvFromBin != null) {
      level = lvFromBin; foundLevel = true;
    } else if (lvFromName != null) {
      level = lvFromName; foundLevel = true;
    }
    if (!foundLevel) {
      const hasStructuredSections = /\[MAINSKILL\]/i.test(text);
      const mainSkillIdx = text.indexOf('[MAINSKILL]') !== -1 ? text.indexOf('[MAINSKILL]') : (text.indexOf('健美') !== -1 ? text.indexOf('健美') : (text.indexOf('料理') !== -1 ? text.indexOf('料理') : -1));
      const headerPart = mainSkillIdx > 0 ? text.substring(0, mainSkillIdx) : text;
      const lvFromHeader = extractLvSeg(headerPart, false);
      if (lvFromHeader != null) {
        level = lvFromHeader; foundLevel = true;
      } else if (!hasStructuredSections) {
        const lvAny = extractLvSeg(text, false);
        if (lvAny != null) { level = lvAny; foundLevel = true; }
      }
    }

    // 2. 寶可夢名稱智能交叉比對 (優先鎖定 [NAME] 獨立區塊，再以主技能唯一性＋進化階段加權)
    let bestPkm = null;
    let maxScore = -1;
    const cleanNameSec = nameSecMatch ? normalizeOcrText(nameSecMatch[1]) : '';

    // 階段 1：快速路徑 — 優先比對完整名稱符合項 (若 [NAME] 獨立區塊直接命中給予壓倒性權重)
    for (const p of allPokemons) {
      const cleanName = p._cleanName || (p._cleanName = normalizeOcrText(p.name_cn || ''));
      const inNameSec = !!(cleanName && cleanNameSec && cleanNameSec.includes(cleanName));
      if (cleanName && (inNameSec || clean.includes(cleanName))) {
        let score = (inNameSec ? 600 : 200) + cleanName.length * 20;
        const cleanMainSkill = p._cleanMainSkill || (p._cleanMainSkill = normalizeOcrText(p.main_skill || ''));
        if (cleanMainSkill) {
          const skillBase = p._skillBase || (p._skillBase = cleanMainSkill.split('(')[0]);
          const skillSub = p._skillSub || (p._skillSub = cleanMainSkill.includes('(') ? cleanMainSkill.split('(')[1].replace(')', '') : '');
          if (clean.includes(cleanMainSkill)) {
            score += 120;
          } else if (skillBase && skillBase.length >= 2 && clean.includes(skillBase)) {
            score += 70;
          }
          if (skillSub && clean.includes(skillSub)) {
            score += 50;
          }
        }
        if (p.specialty && clean.includes(p.specialty)) score += 25;
        if (level >= 25 && p.is_final === '〇') score += 15;

        if (score > maxScore) {
          maxScore = score;
          bestPkm = p;
        }
      }
    }

    // 階段 2：模糊路徑 — 若全文未完全命中任何寶可夢名稱，優先在 [NAME] 區塊做子字串對齊
    if (!bestPkm) {
      const fuzzyTarget = cleanNameSec.length >= 2 ? cleanNameSec : clean;
      for (const p of allPokemons) {
        let score = 0;
        const cleanName = p._cleanName || (p._cleanName = normalizeOcrText(p.name_cn || ''));
        const cleanMainSkill = p._cleanMainSkill || (p._cleanMainSkill = normalizeOcrText(p.main_skill || ''));

        for (let len = cleanName.length - 1; len >= 2; len--) {
          for (let i = 0; i <= cleanName.length - len; i++) {
            const sub = cleanName.substr(i, len);
            if (fuzzyTarget.includes(sub)) {
              score += len * 50;
              break;
            }
          }
        }
        let common = 0;
        for (const char of cleanName) {
          if (fuzzyTarget.includes(char)) common++;
        }
        if (common >= 1) score += common * 20;

        if (cleanMainSkill) {
          const skillBase = p._skillBase || (p._skillBase = cleanMainSkill.split('(')[0]);
          const skillSub = p._skillSub || (p._skillSub = cleanMainSkill.includes('(') ? cleanMainSkill.split('(')[1].replace(')', '') : '');
          if (clean.includes(cleanMainSkill)) {
            score += 120;
          } else if (skillBase && skillBase.length >= 2 && clean.includes(skillBase)) {
            score += 70;
          }
          if (skillSub && clean.includes(skillSub)) {
            score += 50;
          }
        }

        if (p.specialty && clean.includes(p.specialty)) score += 25;
        if (level >= 25 && p.is_final === '〇') score += 15;

        if (score > maxScore) {
          maxScore = score;
          bestPkm = p;
        }
      }
    }

    // 2.5 主技能等級萃取 (通用文字掃描引擎，支援全螢幕文字或 Composite 切片文字)
    let skillLevel = null;
    let foundSkillLevel = false;
    const maxAllowedSkillLvl = bestPkm && bestPkm.main_skill ? getMainSkillMaxLevel(bestPkm.main_skill) : 8;

    // 通用等級正則表達式與副技能/食材里程碑排除規則
    const msLevelRegex = /(?:Lv\.?|LV|tv\.?|1v\.?|lv\.?|iv\.?|v\.?|y\.?|等級|等|Level)\s*([1-8])\b/i;
    const milestoneLvRegex = /Lv\.?\s*(?:10|25|30|50|60|70|75|80|100)\b/i;

    // A. 優先檢查 [MAINSKILL_LV] 專屬等級標籤 (若有)
    const msLvSectionMatch = text.match(/\[MAINSKILL_LV\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i) || text.match(/\[MAINSKILL_LV\]([\s\S]*?)(?:\[|$)/i);
    if (msLvSectionMatch) {
      const msLvText = msLvSectionMatch[1];
      const mLvl = msLvText.match(msLevelRegex) || msLvText.match(/(?:^|\D)([1-8])(?:\D|$)/);
      if (mLvl) {
        const parsedLvl = parseInt(mLvl[1], 10);
        if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
          skillLevel = parsedLvl;
          foundSkillLevel = true;
        }
      }
    }

    // B. 檢查 [MAINSKILL] 切片標籤區塊 (支援水平切片文字)
    if (!foundSkillLevel) {
      const msSectionMatch = text.match(/\[MAINSKILL\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i) || text.match(/\[MAINSKILL\]([\s\S]*?)(?:\[|$)/i);
      if (msSectionMatch) {
        const msText = msSectionMatch[1];
        const msLines = msText.split('\n').map(l => l.trim()).filter(Boolean);
        for (let idx = 0; idx < msLines.length; idx++) {
          const line = msLines[idx];
          const normLine = normalizeOcrText(line);
          // 排除說明中的數量 (如 8個、5點、200能量)
          if (line.match(/\d+\s*(?:個|點|能量|點數)/) && !msLevelRegex.test(line)) continue;

          const mLvl = line.match(msLevelRegex) || normLine.match(/Lv\.?([1-8])$/i) || line.match(/(?:[SML\)\]]|\b)\s*([1-8])$/);
          if (mLvl) {
            const parsedLvl = parseInt(mLvl[1], 10);
            if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
              skillLevel = parsedLvl;
              foundSkillLevel = true;
              break;
            }
          }
        }
        // 切片區塊內換行兜底 (純數字 1-8 單獨一行)
        if (!foundSkillLevel) {
          for (const line of msLines) {
            const mNum = line.match(/^\s*([1-8])\s*$/);
            if (mNum) {
              const parsedLvl = parseInt(mNum[1], 10);
              if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
                skillLevel = parsedLvl;
                foundSkillLevel = true;
                break;
              }
            }
          }
        }
      }
    }

    // C. 通用全文本語意掃描引擎 (支援整張截圖 OCR 文字，無像素座標硬編碼)
    if (!foundSkillLevel) {
      const allOcrLines = text.split('\n');
      const mainSkillKeywords = ['料理', '食材', '能量', '活力', '幫手', '金幣', '碎片', '揮指', '健美', '填充', '怪力', '療癒', '磁鐵', '下一次', '卡比獸', '增加', '獲得', 'skill', 'Skill'];
      if (bestPkm && bestPkm.main_skill) {
        const ms = bestPkm.main_skill;
        mainSkillKeywords.push(ms);
        mainSkillKeywords.push(ms.replace(/[SML]$/i, ''));
        if (ms.includes('(')) mainSkillKeywords.push(ms.split('(')[0]);
        if (ms.includes('（')) mainSkillKeywords.push(ms.split('（')[0]);
      }

      // 階段 1：掃描包含主技能語意關鍵字之行，及其上下相鄰行 (處理 OCR 斷行或位移)
      for (let i = 0; i < allOcrLines.length; i++) {
        const line = allOcrLines[i];
        const normLine = normalizeOcrText(line);
        if (normLine.includes('SP') || (bestPkm && normLine.includes(bestPkm.name_cn))) continue;
        if (normLine.includes('持有上限') || normLine.includes('幫忙間隔') || normLine.includes('性格')) continue;
        if (milestoneLvRegex.test(normLine)) continue;

        const hasKeyword = mainSkillKeywords.some(kw => kw && (line.includes(kw) || normLine.includes(kw)));
        if (hasKeyword) {
          // 先查同本行 (排除技能說明內數量干擾)
          if (!line.match(/\d+\s*(?:個|點|能量|點數)/) || msLevelRegex.test(line)) {
            let mLvl = line.match(msLevelRegex) || normLine.match(/Lv\.?([1-8])$/i) || line.match(/(?:[SML\)\]]|\b)\s*([1-8])$/);
            if (mLvl) {
              const parsedLvl = parseInt(mLvl[1], 10);
              if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
                skillLevel = parsedLvl;
                foundSkillLevel = true;
                break;
              }
            }
          }

          // 同行若無等級，檢查前後相鄰窗口 [i-2 .. i+2] 行 (OCR 常常把技能名放一行、Lv. X 放下一行或隔行)
          for (const offset of [1, -1, 2, -2]) {
            const idx = i + offset;
            if (idx >= 0 && idx < allOcrLines.length) {
              const adjLine = allOcrLines[idx];
              const adjNorm = normalizeOcrText(adjLine);
              if (adjNorm.includes('SP') || milestoneLvRegex.test(adjNorm)) continue;
              if (bestPkm && adjNorm.includes(bestPkm.name_cn)) continue;
              if (adjNorm.includes('持有上限') || adjNorm.includes('幫忙間隔') || adjNorm.includes('性格')) continue;
              if (adjLine.match(/\d+\s*(?:個|點|能量|點數)/) && !msLevelRegex.test(adjLine)) continue;

              const mAdj = adjLine.match(msLevelRegex) || adjNorm.match(/Lv\.?([1-8])$/i) || adjLine.match(/^\s*([1-8])\s*$/);
              if (mAdj) {
                const parsedLvl = parseInt(mAdj[1], 10);
                if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
                  skillLevel = parsedLvl;
                  foundSkillLevel = true;
                  break;
                }
              }
            }
          }
          if (foundSkillLevel) break;
        }
      }

      // 階段 2：全文過濾兜底 (避開寶可夢自身等級、SP、持有上限、副技能/食材里程碑等級與說明數量)
      if (!foundSkillLevel) {
        for (const line of allOcrLines) {
          const normLine = normalizeOcrText(line);
          if (normLine.includes('SP') || (bestPkm && normLine.includes(bestPkm.name_cn))) continue;
          if (normLine.includes('持有上限') || normLine.includes('幫忙間隔') || normLine.includes('性格')) continue;
          if (milestoneLvRegex.test(normLine)) continue;
          if (level && line.includes(String(level))) continue;
          if (line.match(/\d+\s*(?:個|點|能量|點數)/) && !msLevelRegex.test(line)) continue;

          const mLvl = line.match(msLevelRegex) || normLine.match(/Lv\.?([1-8])$/i);
          if (mLvl) {
            const parsedLvl = parseInt(mLvl[1], 10);
            if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
              skillLevel = parsedLvl;
              foundSkillLevel = true;
              break;
            }
          }
        }
      }
    }

    // 2.6 持有上限萃取 (優先鎖定 [CARRY_NUM] 區塊，避免誤抓 [MAINSKILL] 說明裡的「X 個食材」)
    let ocrCarry = null;
    const carrySecMatch = text.match(/\[CARRY_NUM\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const carrySearchSrc = carrySecMatch ? carrySecMatch[1] : text.replace(/\[MAINSKILL\][\s\S]*?(?=\n\s*\[[A-Z0-9_:]+\]|$)/i, '');
    const mCarry = carrySearchSrc.match(/持有上限\s*(\d{1,2})\s*個?/) ||
                   carrySearchSrc.match(/(\d{1,2})\s*個/) ||
                   normalizeOcrText(carrySearchSrc).match(/持有上限(\d{1,2})/) ||
                   normalizeOcrText(carrySearchSrc).match(/(\d{1,2})個/) ||
                   (carrySecMatch ? carrySecMatch[1].match(/\b(\d{1,2})\b/) : null);
    if (mCarry) {
      const parsedCarry = parseInt(mCarry[1], 10);
      if (parsedCarry >= 5 && parsedCarry <= 120) {
        ocrCarry = parsedCarry;
      }
    }

    // 3. 性格辨識 (優先鎖定 [NATURE] 獨立切片，避免跨區誤抓寶可夢名或技能說明文字)
    const natureSecMatch = text.match(/\[NATURE\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const natureSecClean = natureSecMatch ? normalizeOcrText(natureSecMatch[1]) : '';
    const isMintOrNeutral = (natureSecClean || clean).includes('沒有性格') || (natureSecClean || clean).includes('没有性格') || (natureSecClean || clean).includes('特色') || (natureSecClean || clean).includes('带载') || (natureSecClean || clean).includes('帶來');
    let nature = '坦率';
    let nameMatched = false;
    let cleanseMint = false;

    const neutralNatures = ['害羞', '認真', '勤奮', '浮躁', '坦率'];
    const natureLine = text.split('\n').find(l => l.includes('性格')) || '';
    const natureSearchTarget = natureSecClean || (natureLine ? normalizeOcrText(natureLine) : clean);

    let matchedNatureObj = null;
    for (const n of NATURE_DATA) {
      if (natureSearchTarget.includes(n.name)) {
        matchedNatureObj = n;
        break;
      }
    }
    // 若在性格行未精確找到，再搜尋全文 (避開單字誤判)
    if (!matchedNatureObj) {
      for (const n of NATURE_DATA) {
        if (clean.includes(n.name)) {
          matchedNatureObj = n;
          break;
        }
      }
    }

    if (matchedNatureObj) {
      nature = matchedNatureObj.name;
      nameMatched = true;
      if (isMintOrNeutral) {
        if (neutralNatures.includes(matchedNatureObj.name)) {
          cleanseMint = false;
        } else {
          // 非中性性格（如「慎重」、「爽朗」）且文字顯示「沒有性格帶來的特色」：使用淨白薄荷消除個性效果，保留原性格名稱
          cleanseMint = true;
        }
      }
    } else if (isMintOrNeutral) {
      // 找不到明確性格名稱但有「沒有性格帶來的特色」：預設中性「坦率」
      nature = '坦率';
      cleanseMint = false;
      nameMatched = true;
    } else if (!nameMatched) {
      function getStatType(str) {
        if (str.includes('提升') || str.match(/[SML]$/i)) return null;
        if (str.includes('食材發現率') || str.includes('食材發現') || str.includes('僵材') || str.includes('僵堵')) return 'ingredient';
        if (str.includes('主技能發動機率') || str.includes('主技能發動') || str.includes('主技能')) return 'skill';
        if (str.includes('活力回復量') || str.includes('活力回復') || str.includes('活力') || str.includes('洗衣')) return 'energy';
        if (str.includes('EXP獲得量') || str.includes('EXP獲得') || str.includes('EXP') || str.includes('交得')) return 'exp';
        if (str.includes('幫忙速度') || str.includes('忙速度') || str.includes('幫速') || str.includes('圭尺')) return 'speed';
        return null;
      }

      const allLines = text.split('\n').map(normalizeOcrText).filter(Boolean);
      const natureLines = allLines.slice(-6); // 取底部性格卡相關行
      let buffStat = null;
      let debuffStat = null;

      for (const line of natureLines) {
        const st = getStatType(line);
        if (!st) continue;
        if (!buffStat) {
          buffStat = st;
        } else if (!debuffStat && st !== buffStat) {
          debuffStat = st;
        }
      }

      if (buffStat && debuffStat) {
        const match = NATURE_DATA.find(n => n.buffType === buffStat && n.debuffType === debuffStat);
        if (match) nature = match.name;
      }
    }

    // 4. 副技能 5 個插槽精準提取 (支援區塊分段與階層式色彩比對)
    const subskills = [];
    const used = new Set();

    const slotHeaderRegex = /(?:===|\[)S[L1I][O0]T([1-5])(?::([a-z]+))?(?:===|\])/i;
    if (slotHeaderRegex.test(text)) {
      const sections = text.split(/(?=(?:===|\[)S[L1I][O0]T[1-5])/i);
      for (const sec of sections) {
        const m = sec.match(slotHeaderRegex);
        if (m) {
          const slotIdx = parseInt(m[1], 10) - 1;
          const tier = m[2] ? m[2].toLowerCase() : (meta && meta.slotTiers ? meta.slotTiers[slotIdx] : null);
          const secText = sec.replace(slotHeaderRegex, '').trim();
          const matched = matchSubskillTextWithTier(normalizeOcrText(secText), tier);
          if (matched && !used.has(matched)) {
            subskills[slotIdx] = matched;
            used.add(matched);
          }
        }
      }
    }

    if (subskills.filter(Boolean).length < 5) {
      function matchLineToSubskill(line) {
        if (!line) return null;
        if (line.includes('回復量') || line.includes('發現率') || line.includes('獲得量') || line.includes('發動機率')) return null;
        if (line.includes('隨機') || line.includes('效果') || line.includes('移動') || line.includes('每29分') || line.includes('不僅如此')) return null;
        if (line.includes('能量') || line.includes('回復活力') || line.includes('點數') || line.includes('增加') || line.includes('成功')) return null;
        if (/^Lv\.?\s*\d+$/i.test(line) || /^LV\s*\d+$/i.test(line)) return null;

        const c = normalizeOcrText(line)
          .replace(/[5$]/g, 'S')
          .replace(/知$/g, 'M')
          .replace(/W$/g, 'M')
          .replace(/!/g, '');

        let best = null;
        let maxS = -1;

        for (const sk of SUBSKILLS_DATA) {
          let s = 0;
          const cleanSk = normalizeOcrText(sk.name);
          if (c.includes(cleanSk)) {
            s = 100;
          } else {
            const lastChar = cleanSk.slice(-1);
            const baseSk = cleanSk.slice(0, -1);
            if (c.includes(baseSk)) {
              s = 65;
              if (c.includes(lastChar)) s += 30;
            } else {
              let overlap = 0;
              for (const char of cleanSk) {
                if (c.includes(char)) overlap++;
              }
              if (overlap >= 3) {
                s = overlap * 15;
                if (c.includes(lastChar)) s += 15;
              }
            }
          }
          if (s > maxS) {
            maxS = s;
            best = sk.name;
          }
        }
        return maxS >= 50 ? best : null;
      }

      const rawLines = text.split('\n').map(l => l.trim()).filter(Boolean);
      const existing = new Set(subskills.filter(Boolean));
      const extractedList = [];

      for (const line of rawLines) {
        if (line.includes('健美') || line.includes('料理輔助') || line.includes('食材獲取') || line.includes('能量填充') || line.includes('活力療癒') || line.includes('活力填充') || line.includes('幫手支援') || line.includes('料理強化') || line.includes('夢之碎片獲取') || line.includes('揮指') || line.includes('技能複製')) continue;
        if ((line.includes('持有上限') && !line.includes('提升')) || line.includes('料理漂亮') || line.includes('持續到')) continue;
        if (line.includes('SP') || (line.includes('個') && !line.includes('提升'))) continue;

        const matched = matchLineToSubskill(line);
        if (matched && !existing.has(matched)) {
          extractedList.push(matched);
          existing.add(matched);
        }
      }

      let extractIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (!subskills[i] && extractIdx < extractedList.length) {
          subskills[i] = extractedList[extractIdx++];
        }
      }
    }

    const finalSubskills = subskills.filter(Boolean);

    // 依據持有上限反推睡飽飽獎章
    const deducedRibbon = deduceRibbonFromCarry(bestPkm, level, finalSubskills, ocrCarry);

    // 5. 解鎖食材組合 (結合合法食材庫、20 種標準食材多特徵空間比對、跨槽一致性與鎖定槽不變性)
    let ing1 = '';
    let ing2 = '';
    let ing3 = '';

    if (bestPkm && bestPkm.ingredients && bestPkm.ingredients.length > 0) {
      const classified = _classifyIngredientSlots(bestPkm, rgbSlots, level, foundLevel, text);
      ing1 = classified.ing1;
      ing2 = classified.ing2;
      ing3 = classified.ing3;
    }

    return {
      name: bestPkm ? bestPkm.name_cn : (allPokemons[0] ? allPokemons[0].name_cn : ''),
      pokemonId: bestPkm ? bestPkm.id : (allPokemons[0] ? allPokemons[0].id : ''),
      type: bestPkm ? bestPkm.type : (allPokemons[0] ? allPokemons[0].type : ''),
      specialty: bestPkm ? bestPkm.specialty : (allPokemons[0] ? allPokemons[0].specialty : ''),
      level,
      skillLevel: foundSkillLevel ? skillLevel : getEffectiveSkillLevel({ level, subskills: finalSubskills }, bestPkm),
      ribbon: deducedRibbon,
      nature,
      cleanseMint: !!cleanseMint,
      subskills: finalSubskills,
      ing1,
      ing2,
      ing3
    };
  }

  /* ─── 20 種標準食材候選評分器 (空間特徵 + 鎖定槽不變性 + 跨槽一致性 + 可選數量比對) ─── */
  function _scoreSlotVsTemplate(slot, ingName, isLocked, occludedRows) {
    const tpls = _getDecodedIngTemplates();
    const tpl = tpls[ingName];
    if (!tpl || !slot || !Array.isArray(slot.grid10) || slot.grid10.length < 300) return 0;
    const bg = (Array.isArray(slot.bg) && slot.bg.length === 3) ? slot.bg : _ING_CREAM_BG;
    const mask = _buildIngMask(isLocked, occludedRows);
    const fTpl = _computeIngGridFeatures(tpl, _ING_CREAM_BG, mask);
    let best = -999;
    for (let dy = 0; dy <= 2; dy++) {
      for (let dx = 0; dx <= 2; dx++) {
        const s = _simIngFeatures(_computeIngGridFeatures(_sliceGrid10To8(slot.grid10, dx, dy), bg, mask), fTpl, isLocked);
        if (s > best) best = s;
      }
    }
    return best;
  }

  function _compareSlotPair(slotA, slotB, isLocked, occludedRows) {
    if (!slotA || !slotB || !Array.isArray(slotA.grid10) || !Array.isArray(slotB.grid10)) return 0;
    const bgA = (Array.isArray(slotA.bg) && slotA.bg.length === 3) ? slotA.bg : _ING_CREAM_BG;
    const bgB = (Array.isArray(slotB.bg) && slotB.bg.length === 3) ? slotB.bg : _ING_CREAM_BG;
    const mask = _buildIngMask(isLocked, occludedRows);
    const fA = _computeIngGridFeatures(_sliceGrid10To8(slotA.grid10, 1, 1), bgA, mask);
    let best = -999;
    for (let dy = 0; dy <= 2; dy++) {
      for (let dx = 0; dx <= 2; dx++) {
        const s = _simIngFeatures(fA, _computeIngGridFeatures(_sliceGrid10To8(slotB.grid10, dx, dy), bgB, mask), isLocked);
        if (s > best) best = s;
      }
    }
    return best;
  }

  function _compareIngTemplates(nameA, nameB, isLocked, occludedRows) {
    if (nameA === nameB) return 1.0;
    const tpls = _getDecodedIngTemplates();
    const tA = tpls[nameA], tB = tpls[nameB];
    if (!tA || !tB) return 0.7;
    const mask = _buildIngMask(isLocked, occludedRows);
    return _simIngFeatures(_computeIngGridFeatures(tA, _ING_CREAM_BG, mask), _computeIngGridFeatures(tB, _ING_CREAM_BG, mask), isLocked);
  }

  function _parseOptionalIngQty(rgbSlots, text) {
    const out = [null, null, null];
    if (Array.isArray(rgbSlots)) {
      for (let i = 0; i < 3; i++) {
        const q = rgbSlots[i] && rgbSlots[i].qty;
        if (typeof q === 'number' && q >= 1 && q <= 25) out[i] = Math.round(q);
      }
    }
    if (text && /\[ING_QTY\]/i.test(text)) {
      const m = text.match(/\[ING_QTY\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
      if (m) {
        const nums = (m[1].match(/\d{1,2}/g) || []).map(v => parseInt(v, 10)).filter(v => v >= 1 && v <= 25);
        for (let i = 0; i < Math.min(3, nums.length); i++) {
          if (out[i] == null) out[i] = nums[i];
        }
      }
    }
    if (text) {
      for (const sIdx of [1, 2]) {
        if (out[sIdx] != null) continue;
        const mS = text.match(new RegExp(`\\[ING_QTY_${sIdx + 1}\\]([\\s\\S]*?)(?=\\n\\s*\\[[A-Z0-9_:]+\\]|$)`, 'i'));
        if (mS) {
          const mNum = mS[1].match(/[xX×]?\s*(\d{1,2})/);
          if (mNum) { const v = parseInt(mNum[1], 10); if (v >= 1 && v <= 25) out[sIdx] = v; }
        }
      }
    }
    return out;
  }

  function _classifyIngredientSlots(bestPkm, rgbSlots, level, foundLevel, text) {
    const ings = bestPkm.ingredients;
    const ingA = ings[0].name;
    const ingB = ings[1] ? ings[1].name : ingA;
    const ingC = ings[2] ? ings[2].name : ingB;
    const ing1 = ingA;
    let ing2 = ingB, ing3 = ingA;

    if (!rgbSlots || rgbSlots.length < 3 || !rgbSlots[0] || !rgbSlots[1] || !rgbSlots[2]) {
      return { ing1, ing2, ing3 };
    }

    const c1 = rgbSlots[0], c2 = rgbSlots[1], c3 = rgbSlots[2];
    const hasRichGrid = Array.isArray(c1.grid10) && c1.grid10.length >= 300 &&
      Array.isArray(c2.grid10) && c2.grid10.length >= 300 &&
      Array.isArray(c3.grid10) && c3.grid10.length >= 300;
    const isLocked2 = (!!foundLevel && level < 30) || !!c2.hasLockBadge;
    const isLocked3 = (!!foundLevel && level < 60) || !!c3.hasLockBadge;

    if (hasRichGrid) {
      const qtys = _parseOptionalIngQty(rgbSlots, text);
      const occ1 = c1.occludedRows || 0;

      if (ingB === ingA) {
        ing2 = ingA;
      } else {
        let sA = _scoreSlotVsTemplate(c2, ingA, isLocked2, 0);
        let sB = _scoreSlotVsTemplate(c2, ingB, isLocked2, 0);
        if (occ1 <= 4) {
          const sim12 = _compareSlotPair(c1, c2, isLocked2, occ1);
          const mid12 = 0.5 * (0.97 + _compareIngTemplates(ingA, ingB, isLocked2, occ1));
          sA += ((!isLocked2 && occ1 <= 1) ? 0.22 : 0.10) * (sim12 - mid12);
        }
        const q2 = qtys[1];
        const l30A = ings[0] && ings[0].l30 ? parseInt(ings[0].l30, 10) : null;
        const l30B = ings[1] && ings[1].l30 ? parseInt(ings[1].l30, 10) : null;
        if (q2 != null && l30A != null && l30B != null && l30A !== l30B) {
          if (q2 === l30A) sA += 0.09;
          else if (q2 === l30B) sB += 0.09;
        }
        ing2 = sB > sA ? ingB : ingA;
      }

      const cands3 = [];
      for (const nm of [ingA, ingB, ingC]) if (nm && !cands3.includes(nm)) cands3.push(nm);
      if (cands3.length <= 1) {
        ing3 = cands3[0] || ingA;
      } else {
        const scores = {};
        for (const nm of cands3) scores[nm] = _scoreSlotVsTemplate(c3, nm, isLocked3, 0);
        let crossA = 0, cross2 = 0;
        if (occ1 <= 4) {
          const sim13 = _compareSlotPair(c1, c3, isLocked3, occ1);
          let maxOtherA = 0;
          for (const nm of cands3) if (nm !== ingA) maxOtherA = Math.max(maxOtherA, _compareIngTemplates(ingA, nm, isLocked3, occ1));
          crossA = ((!isLocked3 && occ1 <= 1) ? 0.18 : 0.08) * (sim13 - 0.5 * (0.97 + maxOtherA));
        }
        const sim23 = _compareSlotPair(c2, c3, isLocked2 || isLocked3, 0);
        let maxOther2 = 0;
        for (const nm of cands3) if (nm !== ing2) maxOther2 = Math.max(maxOther2, _compareIngTemplates(ing2, nm, isLocked2 || isLocked3, 0));
        cross2 = ((!isLocked2 && !isLocked3) ? 0.22 : ((isLocked2 && isLocked3) ? 0.14 : 0.08)) * (sim23 - 0.5 * (0.97 + maxOther2));
        if (ing2 === ingA) {
          scores[ingA] += 0.5 * (crossA + cross2);
        } else {
          scores[ingA] += crossA;
          scores[ing2] += cross2;
        }
        const q3 = qtys[2];
        if (q3 != null) {
          const l60Map = {}, l60Set = new Set();
          for (let k = 0; k < Math.min(3, ings.length); k++) {
            const v = ings[k] && ings[k].l60 ? parseInt(ings[k].l60, 10) : null;
            if (v != null) { l60Map[ings[k].name] = v; l60Set.add(v); }
          }
          if (l60Set.size >= 2) {
            for (const nm of cands3) if (l60Map[nm] === q3) scores[nm] += 0.09;
          }
        }
        let bestNm = cands3[0], bestSc = scores[bestNm];
        for (let k = 1; k < cands3.length; k++) {
          if (scores[cands3[k]] > bestSc) { bestSc = scores[cands3[k]]; bestNm = cands3[k]; }
        }
        ing3 = bestNm;
      }
      return { ing1, ing2, ing3 };
    }

    // Legacy RGB-only fallback (handles locked/dimmed slots via cream-relative vector direction cosine)
    const rgbDist = (a, b) => Math.sqrt(Math.pow(a.r - b.r, 2) + Math.pow(a.g - b.g, 2) + Math.pow(a.b - b.b, 2));
    const bgDirCos = (a, b) => {
      const a0 = 254 - a.r, a1 = 252 - a.g, a2 = 229 - a.b;
      const b0 = 254 - b.r, b1 = 252 - b.g, b2 = 229 - b.b;
      const na = Math.sqrt(a0 * a0 + a1 * a1 + a2 * a2), nb = Math.sqrt(b0 * b0 + b1 * b1 + b2 * b2);
      return (na > 1 && nb > 1) ? (a0 * b0 + a1 * b1 + a2 * b2) / (na * nb) : 0;
    };
    const isSameLegacy = (a, b, lockedDiff, distThresh) => rgbDist(a, b) < distThresh || (lockedDiff && bgDirCos(a, b) > 0.985);

    ing2 = (ingB !== ingA && !isSameLegacy(c1, c2, isLocked2, 25)) ? ingB : ingA;
    if (isSameLegacy(c1, c3, isLocked3, 30)) ing3 = ingA;
    else if (ing2 === ingB && isSameLegacy(c2, c3, isLocked2 !== isLocked3, 30)) ing3 = ingB;
    else ing3 = ings.length > 2 ? ingC : ingB;
    return { ing1, ing2, ing3 };
  }

  const TESSERACT_CDN_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  const TESSERACT_LANG_CODE = 'chi_tra';
  const TESSERACT_FAST_LANG_PATHS = [
    'https://cdn.jsdelivr.net/npm/@tesseract.js-data/chi_tra/4.0.0_best_int',
    'https://tessdata.projectnaptha.com/4.0.0_fast'
  ];
  const TESSERACT_DIGIT_LANG_PATHS = [
    'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_fast',
    'https://tessdata.projectnaptha.com/4.0.0_fast'
  ];
  const OCR_IDLE_RELEASE_MS = 60000;
  const OCR_SCRIPT_TIMEOUT_MS = 15000;
  const OCR_WORKER_TIMEOUT_MS = 20000;
  const OCR_RECOGNIZE_TIMEOUT_MS = 25000;

  let _sharedOcrWorker = null;
  let _sharedOcrWorkerPromise = null;
  let _sharedDigitWorker = null;
  let _sharedDigitWorkerPromise = null;
  let _sharedOcrIdleTimer = null;
  let _sharedOcrProgressCb = null;

  function _withOcrTimeout(promise, ms, label) {
    let timer = null;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timeout (${Math.round(ms / 1000)}s)`)), ms);
      })
    ]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  function _scheduleOcrWorkerRelease() {
    if (_sharedOcrIdleTimer) clearTimeout(_sharedOcrIdleTimer);
    _sharedOcrIdleTimer = setTimeout(() => {
      releaseOcrWorker();
    }, OCR_IDLE_RELEASE_MS);
    if (_sharedOcrIdleTimer && typeof _sharedOcrIdleTimer.unref === 'function') {
      _sharedOcrIdleTimer.unref();
    }
  }

  async function releaseOcrWorker() {
    if (_sharedOcrIdleTimer) {
      clearTimeout(_sharedOcrIdleTimer);
      _sharedOcrIdleTimer = null;
    }
    const w = _sharedOcrWorker;
    const dw = _sharedDigitWorker;
    _sharedOcrWorker = null;
    _sharedOcrWorkerPromise = null;
    _sharedDigitWorker = null;
    _sharedDigitWorkerPromise = null;
    if (w) { try { await w.terminate(); } catch (e) {} }
    if (dw) { try { await dw.terminate(); } catch (e) {} }
  }

  async function getOrCreateDigitOcrWorker() {
    if (_sharedDigitWorker) return _sharedDigitWorker;
    if (_sharedDigitWorkerPromise) return _sharedDigitWorkerPromise;
    _sharedDigitWorkerPromise = (async () => {
      const ok = await ensureTesseractLoaded();
      if (!ok || !window.Tesseract) return null;
      for (const langPath of TESSERACT_DIGIT_LANG_PATHS) {
        try {
          const dw = await _withOcrTimeout(
            window.Tesseract.createWorker('eng', 1, { langPath, cacheMethod: 'write' }),
            OCR_WORKER_TIMEOUT_MS, 'OCR digit worker init'
          );
          _sharedDigitWorker = dw;
          return dw;
        } catch (err) {
          console.warn('[OCR] digit langPath failed:', langPath, err);
        }
      }
      return null;
    })().catch(() => null);
    return _sharedDigitWorkerPromise;
  }

  function _formatOcrLoggerMsg(m) {
    if (!m || typeof m !== 'object') return null;
    const pct = typeof m.progress === 'number' ? Math.max(0, Math.min(100, Math.round(m.progress * 100))) : null;
    const st = String(m.status || '');
    if (st.includes('loading language traineddata')) {
      return { stage: 'model', pct: pct != null ? pct : 15, text: pct != null ? `下載語言模型 ${pct}%...` : '下載語言模型中...' };
    }
    if (st.includes('initializing tesseract') || st.includes('loading tesseract core')) {
      return { stage: 'core', pct: pct != null ? Math.max(5, Math.round(pct * 0.2)) : 8, text: '載入 OCR 核心中...' };
    }
    if (st.includes('initializing api')) {
      return { stage: 'api', pct: 60, text: '初始化辨識引擎中...' };
    }
    if (st.includes('recognizing text')) {
      return { stage: 'recognize', pct: pct != null ? Math.max(65, Math.round(65 + pct * 0.35)) : 75, text: pct != null ? `辨識截圖文字中 ${pct}%...` : '辨識截圖文字中...' };
    }
    return null;
  }

  async function ensureTesseractLoaded() {
    if (typeof window !== 'undefined' && window.Tesseract) {
      return true;
    }
    if (typeof window !== 'undefined' && window.DOMUtils && typeof window.DOMUtils.loadScriptOnce === 'function') {
      await _withOcrTimeout(window.DOMUtils.loadScriptOnce(TESSERACT_CDN_URL), OCR_SCRIPT_TIMEOUT_MS, 'OCR script load');
    }
    return !!(typeof window !== 'undefined' && window.Tesseract);
  }

  async function getOrCreateOcrWorker(onProgress) {
    if (typeof onProgress === 'function') _sharedOcrProgressCb = onProgress;
    if (_sharedOcrIdleTimer) {
      clearTimeout(_sharedOcrIdleTimer);
      _sharedOcrIdleTimer = null;
    }
    if (_sharedOcrWorker) {
      if (typeof onProgress === 'function') onProgress({ stage: 'ready', pct: 60, text: '重用已就緒 OCR 引擎...' });
      return _sharedOcrWorker;
    }
    if (_sharedOcrWorkerPromise) {
      return _sharedOcrWorkerPromise;
    }

    _sharedOcrWorkerPromise = (async () => {
      if (typeof onProgress === 'function') onProgress({ stage: 'script', pct: 5, text: '載入 OCR 引擎中...' });
      const ok = await ensureTesseractLoaded();
      if (!ok || !window.Tesseract) {
        throw new Error('OCR engine unavailable');
      }
      let lastErr = null;
      let worker = null;
      for (const langPath of TESSERACT_FAST_LANG_PATHS) {
        try {
          worker = await _withOcrTimeout(
            window.Tesseract.createWorker(TESSERACT_LANG_CODE, 1, {
              langPath,
              cacheMethod: 'write',
              logger: (m) => {
                if (typeof _sharedOcrProgressCb === 'function') {
                  const info = _formatOcrLoggerMsg(m);
                  if (info) _sharedOcrProgressCb(info);
                }
              }
            }),
            OCR_WORKER_TIMEOUT_MS,
            'OCR worker init'
          );
          break;
        } catch (err) {
          lastErr = err;
          console.warn('[OCR] langPath failed, trying fallback:', langPath, err);
        }
      }
      if (!worker) throw lastErr || new Error('OCR worker init failed');
      _sharedOcrWorker = worker;
      return worker;
    })();

    try {
      return await _sharedOcrWorkerPromise;
    } catch (e) {
      await releaseOcrWorker();
      throw e;
    }
  }

  async function parsePokemonScreenshot(imageSrc, onProgress) {
    try {
      const worker = await getOrCreateOcrWorker(onProgress);
      const res = await parsePokemonScreenshotWithWorker(imageSrc, worker, onProgress);
      _scheduleOcrWorkerRelease();
      return res;
    } catch (e) {
      await releaseOcrWorker();
      throw e;
    } finally {
      _sharedOcrProgressCb = null;
    }
  }

  async function parsePokemonScreenshotWithWorker(imageSrc, worker, onProgress) {
    if (typeof onProgress === 'function') _sharedOcrProgressCb = onProgress;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = async () => {
        let result = {
          name: '',
          level: 30,
          skillLevel: 1,
          ribbon: 0,
          nature: '固執',
          ing1: '',
          ing2: '',
          ing3: '',
          subskills: []
        };

        let compositeCanvas = null;
        let parts = null;
        try {
          if (!result.name && worker) {
            if (typeof onProgress === 'function') onProgress({ stage: 'preprocess', pct: 62, text: '影像裁切與增強中...' });
            let rgbSlots = [];
            let meta = null;
            if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
              try {
                const prep = buildOcrCompositeCanvas(img, { partsOnly: true });
                compositeCanvas = prep.compositeCanvas;
                parts = Array.isArray(prep.parts) && prep.parts.length > 0 ? prep.parts : null;
                rgbSlots = prep.rgbSlots;
                meta = prep.meta;
              } catch (prepErr) {
                console.warn('[OCR Preprocess Warning]:', prepErr);
              }
            }

            let text = '';
            if (parts) {
              const chunks = [];
              const prevCb = _sharedOcrProgressCb;
              _sharedOcrProgressCb = null;
              const needDigits = parts.some(p => p && p.digitsOnly);
              const digitWorker = needDigits ? await getOrCreateDigitOcrWorker() : null;
              try {
                for (let idx = 0; idx < parts.length; idx++) {
                  const part = parts[idx];
                  if (typeof onProgress === 'function') {
                    const pct = Math.min(98, 64 + Math.round(((idx + 1) / parts.length) * 34));
                    onProgress({ stage: 'recognize', pct, text: `辨識截圖區塊 (${idx + 1}/${parts.length})...` });
                  }
                  const activeWorker = (part.digitsOnly && digitWorker) ? digitWorker : worker;
                  if (typeof activeWorker.setParameters === 'function') {
                    const params = { tessedit_pageseg_mode: part.psm || '6' };
                    if (part.digitsOnly && digitWorker) params.tessedit_char_whitelist = part.whitelist || '0123456789Lv.x';
                    else if (activeWorker === worker) params.tessedit_char_whitelist = '';
                    try { await activeWorker.setParameters(params); } catch (e) {}
                  }
                  const ret = await _withOcrTimeout(activeWorker.recognize(part.canvas), OCR_RECOGNIZE_TIMEOUT_MS, `OCR recognize ${part.name}`);
                  const partTxt = ((ret && ret.data && ret.data.text) || '').trim();
                  if (part.name === 'NATURE_DESC' && chunks.length > 0 && chunks[chunks.length - 1].startsWith('[NATURE]')) {
                    if (partTxt) chunks[chunks.length - 1] += `\n${partTxt}`;
                  } else {
                    chunks.push(`[${part.name}]\n${partTxt}`);
                  }
                  part.canvas.width = 0;
                  part.canvas.height = 0;
                }
              } finally {
                _sharedOcrProgressCb = prevCb;
              }
              text = chunks.join('\n');
            } else {
              const targetSource = compositeCanvas || img;
              const ret = await _withOcrTimeout(worker.recognize(targetSource), OCR_RECOGNIZE_TIMEOUT_MS, 'OCR recognize');
              text = (ret && ret.data && ret.data.text) || '';
            }

            result = parsePokemonFromOcr(text, rgbSlots, allPokemonsRef, meta);
          }
        } catch (ocrErr) {
          console.warn('[OCR Engine Warning]:', ocrErr);
          if (ocrErr && /timeout/i.test(String(ocrErr.message || ocrErr))) {
            reject(ocrErr);
            return;
          }
        } finally {
          if (parts) {
            for (const p of parts) {
              if (p && p.canvas) { p.canvas.width = 0; p.canvas.height = 0; }
            }
            parts = null;
          }
          if (compositeCanvas) {
            compositeCanvas.width = 0;
            compositeCanvas.height = 0;
            compositeCanvas = null;
          }
        }

        // 預設填補
        if (!result.name && allPokemonsRef.length > 0) {
          result.name = allPokemonsRef[0].name_cn;
          result.pokemonId = allPokemonsRef[0].id;
          result.type = allPokemonsRef[0].type;
          result.specialty = allPokemonsRef[0].specialty;
        }

        resolve(result);
      };
      img.onerror = () => {
        resolve({
          name: allPokemonsRef[0] ? allPokemonsRef[0].name_cn : '',
          level: 30,
          skillLevel: 1,
          ribbon: 0,
          nature: '固執',
          subskills: [],
          ing1: '',
          ing2: '',
          ing3: ''
        });
      };
      img.src = imageSrc;
    });
  }

  /* ─── 浮動 Toast 系統 ─────────────────────────────────────── */
  function showBoxToast(title, message, type = 'success') {
    if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
      return window.showToast(title, message, type);
    }
    if (typeof document === 'undefined') return;
    let container = document.getElementById('box-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'box-toast-container';
      container.className = 'box-toast-container';
      if (document.body) {
        document.body.appendChild(container);
      }
    }

    const toast = document.createElement('div');
    toast.className = `box-toast-item toast-${type}`;
    toast.innerHTML = `
      <div class="box-toast-icon">[i]</div>
      <div class="box-toast-body">
        <div class="box-toast-title">${escapeHtml(title)}</div>
        <div class="box-toast-msg">${escapeHtml(message)}</div>
      </div>
      <button type="button" class="box-toast-close" onclick="this.parentElement && this.parentElement.remove()">&times;</button>
    `;

    if (container && typeof container.appendChild === 'function') {
      container.appendChild(toast);
    }

    setTimeout(() => {
      if (toast && toast.parentElement) {
        toast.classList.add('toast-fadeout');
        setTimeout(() => toast.remove(), 300);
      }
    }, 4500);
    return toast;
  }

  /* ─── 非阻塞主題自訂確認彈窗 (Custom Themed Confirmation Modal) ─── */
  function showBoxConfirmModal(message, options = {}) {
    return new Promise((resolve) => {
      if (typeof document === 'undefined') return resolve(true);
      let modal = document.getElementById('box-custom-confirm-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'box-custom-confirm-modal';
        modal.className = 'box-modal-backdrop modal-backdrop modal-overlay';
        modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:10060;';
        document.body.appendChild(modal);
      }
      const title = options.title || ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_confirm_action') : undefined) ?? '確認操作');
      const confirmText = options.confirmText || ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_confirm') : undefined) ?? '確認');
      const cancelText = options.cancelText || ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_cancel') : undefined) ?? '取消');
      const isDanger = options.type === 'danger';
      modal.innerHTML = `
        <div class="box-modal-dialog modal-content" style="max-width:380px;width:90%;border-radius:16px;padding:24px 20px;text-align:center;box-sizing:border-box;margin:auto;background:var(--bg-card-solid, #1e293b);border:1px solid var(--border-color, rgba(255,255,255,0.1));box-shadow:var(--shadow-lg, 0 10px 25px rgba(0,0,0,0.5));">
          <div style="width:48px;height:48px;border-radius:50%;background:${isDanger ? 'rgba(239, 68, 68, 0.15)' : 'rgba(59, 130, 246, 0.15)'};border:1.5px solid ${isDanger ? 'rgba(239, 68, 68, 0.35)' : 'rgba(59, 130, 246, 0.35)'};display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:${isDanger ? '#ef4444' : '#3b82f6'};">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <div style="font-size:16px;font-weight:700;color:var(--text-primary, #f8fafc);margin-bottom:8px;">${escapeHtml(title)}</div>
          <p style="font-size:13px;color:var(--text-secondary, #94a3b8);line-height:1.6;margin:10px 0 20px;word-break:break-word;">${escapeHtml(message)}</p>
          <div style="display:flex;gap:10px;justify-content:center;">
            <button type="button" id="box-confirm-cancel-btn" style="flex:1;padding:10px 14px;border-radius:8px;font-size:13px;font-weight:600;background:var(--bg-card, #0f172a);border:1px solid var(--border-color, rgba(255,255,255,0.15));color:var(--text-secondary, #94a3b8);cursor:pointer;">${escapeHtml(cancelText)}</button>
            <button type="button" id="box-confirm-ok-btn" style="flex:1;padding:10px 14px;border-radius:8px;font-size:13px;font-weight:600;background:${isDanger ? '#ef4444' : 'var(--primary-color, #3b82f6)'};border:none;color:#ffffff;cursor:pointer;">${escapeHtml(confirmText)}</button>
          </div>
        </div>
      `;
      modal.style.display = 'flex';
      if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
      function cleanup(result) {
        modal.style.display = 'none';
        modal.innerHTML = '';
        if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
        resolve(result);
      }
      const okBtn = document.getElementById('box-confirm-ok-btn');
      const cancelBtn = document.getElementById('box-confirm-cancel-btn');
      if (okBtn) okBtn.onclick = (e) => { e.stopPropagation(); cleanup(true); };
      if (cancelBtn) cancelBtn.onclick = (e) => { e.stopPropagation(); cleanup(false); };
      modal.onclick = (e) => { if (e.target === modal) { e.stopPropagation(); cleanup(false); } };
    });
  }

  /* ─── 刪除寶可夢操作 (非阻塞自訂確認彈窗) ────────────────────────── */
  async function removeFromUserBox(boxId) {
    const item = userBox.find(p => (p && (p.uid === boxId || p.id === boxId)));
    if (!item) return false;
    const base = typeof findPokemonBase === 'function' ? findPokemonBase(item.pokemonId || item.name) : null;
    const rawName = (base && (base.name_cn || base.name_en)) || item.name || '';
    const pName = rawName
      ? ((window.I18N && typeof window.I18N.getPokemonName === 'function')
          ? window.I18N.getPokemonName(base || rawName) : (rawName || (base && base.name_en)))
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_pokemon') : undefined) ?? '寶可夢');
    const confirmMsg = (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_confirm_delete_one', { name: pName }) : undefined) ?? `確定要從倉庫刪除「${pName}」嗎？`;
    const confirmed = await showBoxConfirmModal(confirmMsg, {
      title: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_confirm_delete_title') : undefined) ?? '確認刪除',
      confirmText: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_delete') : undefined) ?? '刪除',
      type: 'danger'
    });
    if (!confirmed) return false;
    const idx = userBox.indexOf(item);
    if (idx !== -1) {
      userBox.splice(idx, 1);
      saveUserBox();
      renderBox();
      showBoxToast(
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_delete_success_title') : undefined) ?? '刪除成功',
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_deleted_one', { name: pName }) : undefined) ?? `已刪除「${pName}」`,
        'info'
      );
      return true;
    }
    return false;
  }

  /* ─── 初始化事件監聽器 ───────────────────────────────────── */
  let boxEventsInitialized = false;
  function initBoxEvents() {
    loadUserBox();
    initBoxFilters();
    if (boxEventsInitialized) return;
    boxEventsInitialized = true;

    // 1. 拖曳上傳與截圖掃描
    const dropzone = document.getElementById('box-dropzone');
    const fileInput = document.getElementById('box-file-input');
    const manualBtn = document.getElementById('box-manual-add-btn');
    const exportBtn = document.getElementById('box-export-btn');
    const importInput = document.getElementById('box-import-input');

    const settingsExportBtn = document.getElementById('settings-export-box-btn');
    const settingsImportInput = document.getElementById('settings-import-box-input');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        handleScreenshotFiles(e.target.files);
        fileInput.value = '';
      });

      // 拖曳事件
      ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropzone.classList.add('dragover');
        });
      });
      ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          handleScreenshotFiles(e.dataTransfer.files);
        }
      });
    }

    const uploadBtn = document.getElementById('box-upload-btn');
    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', () => fileInput.click());
    }

    const toggleGuideBtn = document.getElementById('box-toggle-guide-btn');
    if (toggleGuideBtn) {
      toggleGuideBtn.addEventListener('click', () => {
        boxUserForcedGuideVisible = !boxUserForcedGuideVisible;
        syncBoxVisibility();
      });
    }

    // 全域剪貼簿貼上監聽 (Ctrl+V / Cmd+V 支援單張或多張截圖連續入庫)
    window.addEventListener('paste', (e) => {
      const panelBox = document.getElementById('panel-box');
      if (panelBox && panelBox.style.display !== 'none') {
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        const imageBlobs = [];
        for (let index in items) {
          const item = items[index];
          if (item.kind === 'file' && item.type.startsWith('image/')) {
            imageBlobs.push(item.getAsFile());
          }
        }
        if (imageBlobs.length > 0) {
          handleScreenshotFiles(imageBlobs);
        }
      }
    });

    // 1.5 標準截圖指引卡片與 Lightbox 大圖彈窗
    const guideToggleBtn = document.getElementById('box-guide-toggle-btn');
    const guideBody = document.getElementById('box-guide-body');
    const guideThumbWrap = document.getElementById('box-guide-thumb-wrap');
    const guideLightbox = document.getElementById('box-guide-lightbox-modal');
    const guideLightboxClose = document.getElementById('box-guide-lightbox-close');

    if (guideToggleBtn && guideBody) {
      guideToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isCollapsed = guideBody.style.display === 'none';
        guideBody.style.display = isCollapsed ? 'flex' : 'none';
        guideToggleBtn.setAttribute('aria-expanded', isCollapsed ? 'true' : 'false');
        guideToggleBtn.textContent = isCollapsed
          ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_guide_collapse') : undefined) ?? '收合說明')
          : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_guide_expand') : undefined) ?? '展開說明');
      });
    }

    if (guideThumbWrap && guideLightbox) {
      guideThumbWrap.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(guideLightbox);
        guideLightbox.style.display = 'flex'; if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(guideLightbox);
      });
    }

    if (guideLightboxClose && guideLightbox) {
      guideLightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof window.animateOverlayClose === 'function') window.animateOverlayClose(guideLightbox, () => { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); });
        else { guideLightbox.style.display = 'none'; if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); }
      });
    }

    if (guideLightbox) {
      guideLightbox.addEventListener('click', (e) => {
        if (e.target === guideLightbox) {
          if (typeof window.animateOverlayClose === 'function') window.animateOverlayClose(guideLightbox, () => { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); });
        else { guideLightbox.style.display = 'none'; if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); }
        }
      });
    }

    if (manualBtn) {
      manualBtn.addEventListener('click', () => openBoxEditModal());
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', exportBoxJSON);
    }

    if (importInput) {
      importInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          importBoxJSON(e.target.files[0]);
          importInput.value = '';
        }
      });
    }

    if (settingsExportBtn) {
      settingsExportBtn.addEventListener('click', exportBoxJSON);
    }

    if (settingsImportInput) {
      settingsImportInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          importBoxJSON(e.target.files[0]);
          settingsImportInput.value = '';
        }
      });
    }

    // 2. 編輯彈窗表單監聽
    const form = document.getElementById('box-edit-form');
    if (form) form.addEventListener('submit', handleFormSave);

    const closeBtn = document.getElementById('box-modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeBoxEditModal);

    const cancelBtn = document.getElementById('box-modal-cancel-btn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeBoxEditModal);

    const modal = document.getElementById('box-edit-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeBoxEditModal();
      });
    }

    // 3. 倉庫搜尋與一鍵清空
    const searchInput = document.getElementById('box-search-input');
    const boxSearchClear = document.getElementById('box-search-clear');

    function updateBoxClearBtn() {
      if (!searchInput) return;
      if (typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
        window.updateSearchInputHighlight(searchInput, boxSearchClear);
      } else if (boxSearchClear) {
        boxSearchClear.style.display = searchInput.value.trim() ? 'flex' : 'none';
      }
    }

    if (searchInput) {
      let boxSearchTimer = null;
      searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        updateBoxClearBtn();
        if (boxSearchTimer) clearTimeout(boxSearchTimer);
        boxSearchTimer = setTimeout(() => {
          boxSearchTimer = null;
          renderBox();
        }, 90);
      });

      if (boxSearchClear) {
        boxSearchClear.addEventListener('click', () => {
          if (boxSearchTimer) { clearTimeout(boxSearchTimer); boxSearchTimer = null; }
          searchInput.value = '';
          currentSearch = '';
          updateBoxClearBtn();
          searchInput.focus();
          renderBox();
        });
      }
    }

    const sortSelect = document.getElementById('box-sort-select');
    if (sortSelect) {
      if (typeof window.setupCustomSelect === 'function') {
        window.setupCustomSelect(sortSelect);
      }
      sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        renderBox();
      });
    }

    const boxContentArea = document.getElementById('box-content-area');
    if (boxContentArea) {
      boxContentArea.addEventListener('click', (e) => {
        const th = e.target.closest('th[data-sort]');
        if (!th) return;
        const col = th.dataset.sort || th.getAttribute('data-sort');
        if (!col) return;
        sortBy = nextBoxSort(sortBy, col);
        if (sortSelect) {
          const hasOpt = Array.from(sortSelect.options || []).some(o => o.value === sortBy);
          if (hasOpt) {
            sortSelect.value = sortBy;
            if (sortSelect.closest && sortSelect.closest('.custom-select-container')) {
              const trigger = sortSelect.closest('.custom-select-container').querySelector('.custom-select-trigger');
              const opt = sortSelect.options[sortSelect.selectedIndex];
              if (trigger && opt) trigger.textContent = opt.textContent;
            }
          }
        }
        renderBox();
      });
    }

    // 4. 視圖切換
    const toggleGridBtn = document.getElementById('box-toggle-grid');
    const toggleTableBtn = document.getElementById('box-toggle-table');
    if (toggleGridBtn && toggleTableBtn) {
      toggleGridBtn.addEventListener('click', () => {
        boxViewMode = 'grid';
        toggleGridBtn.classList.add('active');
        toggleTableBtn.classList.remove('active');
        renderBox();
      });
      toggleTableBtn.addEventListener('click', () => {
        boxViewMode = 'table';
        toggleTableBtn.classList.add('active');
        toggleGridBtn.classList.remove('active');
        renderBox();
      });
    }

    // 5. 頂部 Segmented 子分頁切換 (寶可夢倉庫 vs 深度評測室)
    const subtabList = document.getElementById('box-subtab-list');
    const subtabLab = document.getElementById('box-subtab-lab');

    if (subtabList) subtabList.addEventListener('click', () => switchBoxSubtab('list'));
    if (subtabLab) subtabLab.addEventListener('click', () => switchBoxSubtab('lab'));

    try {
      const panelBoxEl = typeof document !== 'undefined' ? document.getElementById('panel-box') : null;
      const isPanelVisible = !!(panelBoxEl && panelBoxEl.style && panelBoxEl.style.display !== 'none');
      const initialSubtab = getSavedBoxSubtab();
      if (isPanelVisible && initialSubtab === 'lab') {
        switchBoxSubtab('lab');
      }
    } catch (e) {}

    // 6. 雲端同步監聽與回調綁定 (Supabase CloudSync)
    if (typeof window !== 'undefined' && window.CloudSync) {
      let lastReceivedBoxHash = '';
      window.CloudSync.onRemoteUpdate((remoteBox) => {
        const newHash = JSON.stringify(remoteBox || []);
        const currentMemoryHash = JSON.stringify(userBox || []);

        // 若雲端推送的內容與目前記憶體中倉庫完全一致，或與上次接收的完全一致，直接略過
        if (newHash === currentMemoryHash || newHash === lastReceivedBoxHash) {
          return;
        }
        lastReceivedBoxHash = newHash;

        userBox = Array.isArray(remoteBox) ? remoteBox : [];
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, newHash);
          }
        } catch (e) {}
        renderBox();
        if (window.AppraisalLab && typeof window.AppraisalLab.updateBoxItems === 'function') {
          window.AppraisalLab.updateBoxItems();
        }
        showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_cloud_sync_title') : undefined) ?? '雲端同步成功', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_cloud_sync_desc') : undefined) ?? '已從其他裝置即時同步最新寶可夢倉庫資料！', 'success');
      });

      window.CloudSync.onAuthStateChange(() => {
        loadUserBox();
        renderBox();
        if (window.AppraisalLab && typeof window.AppraisalLab.updateBoxItems === 'function') {
          window.AppraisalLab.updateBoxItems();
        }
      });
    }

    const cloudSyncBtns = document.querySelectorAll('.box-btn-cloud-sync, #box-cloud-sync-btn');
    cloudSyncBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.CloudSync && typeof window.CloudSync.openAuthModal === 'function') {
          window.CloudSync.openAuthModal();
        }
      });
    });
  }

  /* ─── 統一去重與高階升級入庫函式 (Unified Upsert & Deduplication) ───── */
  function upsertImportedPokemonToBox(incomingEntry, userBoxArray) {
    const list = userBoxArray || userBox;
    if (!incomingEntry || typeof incomingEntry !== 'object') return { status: 'skipped', entry: null };

    const incomingLevel = Math.max(1, Math.min(100, parseInt(incomingEntry.level, 10) || 1));
    const incomingSkillLevel = Math.max(1, Math.min(8, parseInt(incomingEntry.skillLevel || incomingEntry.mainSkillLevel || incomingEntry.main_skill_level, 10) || 1));

    // 1. Check exact feature fingerprint via makePokemonFingerprint
    const fpFn = (typeof makePokemonFingerprint === 'function') ? makePokemonFingerprint
      : (typeof window !== 'undefined' && window.UserBox && typeof window.UserBox.makePokemonFingerprint === 'function' ? window.UserBox.makePokemonFingerprint : null);
    const incomingFp = fpFn ? fpFn(incomingEntry) : '';
    if (fpFn && incomingFp) {
      const exactMatch = list.find(p => p && fpFn(p) === incomingFp);
      if (exactMatch) {
        const existLevel = Math.max(1, Math.min(100, parseInt(exactMatch.level, 10) || 1));
        const existSkillLevel = Math.max(1, Math.min(8, parseInt(exactMatch.skillLevel || exactMatch.mainSkillLevel || exactMatch.main_skill_level, 10) || 1));
        if (existLevel >= incomingLevel && existSkillLevel >= incomingSkillLevel) {
          return { status: 'skipped', entry: exactMatch };
        }
      }
    }

    // 2. Check findSimilarPokemonInBox (same pkmId, same nature, compatible subskills / ingredients)
    const similarFn = (typeof findSimilarPokemonInBox === 'function') ? findSimilarPokemonInBox
      : (typeof window !== 'undefined' && window.UserBox && typeof window.UserBox.findSimilarPokemonInBox === 'function' ? window.UserBox.findSimilarPokemonInBox : null);
    const similarExisting = similarFn ? similarFn(incomingEntry, list) : null;

    if (similarExisting) {
      const existLevel = Math.max(1, Math.min(100, parseInt(similarExisting.level, 10) || 1));
      const existSkillLevel = Math.max(1, Math.min(8, parseInt(similarExisting.skillLevel || similarExisting.mainSkillLevel || similarExisting.main_skill_level, 10) || 1));

      if (incomingLevel > existLevel || incomingSkillLevel > existSkillLevel) {
        similarExisting.level = Math.max(existLevel, incomingLevel);
        const upgradedSkillLvl = Math.max(existSkillLevel, incomingSkillLevel);
        similarExisting.skillLevel = upgradedSkillLvl;
        if ('mainSkillLevel' in similarExisting || 'main_skill_level' in similarExisting) {
          similarExisting.mainSkillLevel = upgradedSkillLvl;
          similarExisting.main_skill_level = upgradedSkillLvl;
        }

        const incomingSubs = Array.isArray(incomingEntry.subskills) ? incomingEntry.subskills : [];
        const existingSubs = Array.isArray(similarExisting.subskills) ? similarExisting.subskills : [];
        if (incomingSubs.filter(Boolean).length > existingSubs.filter(Boolean).length) {
          similarExisting.subskills = incomingSubs.slice();
        }

        const incomingIng1 = incomingEntry.ing1 || (incomingEntry.ingredients && incomingEntry.ingredients[0]) || '';
        const incomingIng2 = incomingEntry.ing2 || (incomingEntry.ingredients && incomingEntry.ingredients[1]) || '';
        const incomingIng3 = incomingEntry.ing3 || (incomingEntry.ingredients && incomingEntry.ingredients[2]) || '';
        const existIng1 = similarExisting.ing1 || (similarExisting.ingredients && similarExisting.ingredients[0]) || '';
        const existIng2 = similarExisting.ing2 || (similarExisting.ingredients && similarExisting.ingredients[1]) || '';
        const existIng3 = similarExisting.ing3 || (similarExisting.ingredients && similarExisting.ingredients[2]) || '';
        const incomingIngCount = [incomingIng1, incomingIng2, incomingIng3].filter(Boolean).length;
        const existIngCount = [existIng1, existIng2, existIng3].filter(Boolean).length;

        if (incomingIngCount > existIngCount) {
          if (incomingIng1) similarExisting.ing1 = incomingIng1;
          if (incomingIng2) similarExisting.ing2 = incomingIng2;
          if (incomingIng3) similarExisting.ing3 = incomingIng3;
          if (Array.isArray(similarExisting.ingredients) || Array.isArray(incomingEntry.ingredients)) {
            similarExisting.ingredients = [similarExisting.ing1, similarExisting.ing2, similarExisting.ing3].filter(Boolean);
          }
        }

        const existNick = (similarExisting.nickname || '').trim();
        const incomingNick = (incomingEntry.nickname || '').trim();
        if (!existNick && incomingNick) similarExisting.nickname = incomingNick;

        const incomingRibbon = parseInt(incomingEntry.ribbon, 10) || 0;
        const existRibbon = parseInt(similarExisting.ribbon, 10) || 0;
        similarExisting.ribbon = Math.max(existRibbon, incomingRibbon);

        const isShiny = Boolean(similarExisting.isShiny || similarExisting.shiny || incomingEntry.isShiny || incomingEntry.shiny);
        similarExisting.isShiny = isShiny;
        if ('shiny' in similarExisting || 'shiny' in incomingEntry) similarExisting.shiny = isShiny;

        similarExisting.updatedAt = new Date().toISOString();
        return { status: 'upgraded', entry: similarExisting };
      } else {
        return { status: 'skipped', entry: similarExisting };
      }
    }

    // 3. No match exists -> append incomingEntry to list
    if (!incomingEntry.uid && !incomingEntry.id) {
      incomingEntry.uid = 'pkm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    } else if (!incomingEntry.uid && incomingEntry.id) {
      incomingEntry.uid = incomingEntry.id;
    }
    if (!incomingEntry.addedAt && !incomingEntry.createdAt) {
      incomingEntry.addedAt = new Date().toISOString();
      incomingEntry.createdAt = Date.now();
    }
    list.push(incomingEntry);
    return { status: 'added', entry: incomingEntry };
  }

  /* ─── 備份匯出與匯入 ─────────────────────────────────────── */
  function exportBoxJSON() {
    if (userBox.length === 0) {
      showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_export_notice') : undefined) ?? '匯出提醒', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_export_empty') : undefined) ?? '倉庫內目前沒有任何寶可夢可匯出！', 'warning');
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userBox, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pokemon_sleep_box_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  const MAX_IMPORT_COUNT = 500;
  const DANGEROUS_PROTO_KEYS = ['__proto__', 'constructor', 'prototype'];

  function sanitizeImportedPokemon(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    for (const key of DANGEROUS_PROTO_KEYS) {
      if (Object.prototype.hasOwnProperty.call(raw, key)) return null;
    }

    const clean = {};
    if (typeof raw.uid === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(raw.uid)) {
      clean.uid = raw.uid;
    } else {
      clean.uid = 'pkm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    }

    clean.name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 30) : '未知寶可夢';
    if (typeof raw.nickname === 'string' && raw.nickname.trim()) {
      clean.nickname = raw.nickname.trim().slice(0, 30);
    }

    clean.level = Math.max(1, Math.min(100, parseInt(raw.level, 10) || 1));
    clean.main_skill_level = Math.max(1, Math.min(8, parseInt(raw.main_skill_level || raw.skillLevel || raw.mainSkillLevel, 10) || 1));
    clean.skillLevel = clean.main_skill_level;
    clean.mainSkillLevel = clean.main_skill_level;
    if (raw.pokemonId != null) clean.pokemonId = String(raw.pokemonId).slice(0, 20);
    if (raw.pkmId != null) clean.pkmId = String(raw.pkmId).slice(0, 20);

    clean.nature = typeof raw.nature === 'string' ? raw.nature.trim().slice(0, 20) : '認真';
    clean.cleanseMint = Boolean(raw.cleanseMint);
    clean.ribbon = Math.max(0, Math.min(4, parseInt(raw.ribbon, 10) || 0));
    clean.isShiny = Boolean(raw.isShiny || raw.shiny);

    if (Array.isArray(raw.subskills)) {
      clean.subskills = raw.subskills
        .filter(s => typeof s === 'string')
        .map(s => s.trim().slice(0, 30))
        .slice(0, 5);
    } else {
      clean.subskills = [];
    }

    if (Array.isArray(raw.ingredients)) {
      clean.ingredients = raw.ingredients
        .filter(i => typeof i === 'string')
        .map(i => i.trim().slice(0, 30))
        .slice(0, 3);
    } else {
      clean.ingredients = [];
    }
    clean.ing1 = raw.ing1 || clean.ingredients[0] || '';
    clean.ing2 = raw.ing2 || clean.ingredients[1] || '';
    clean.ing3 = raw.ing3 || clean.ingredients[2] || '';

    if (typeof raw.specialty === 'string') clean.specialty = raw.specialty.slice(0, 20);
    if (typeof raw.type === 'string') clean.type = raw.type.slice(0, 20);
    if (typeof raw.main_skill === 'string') clean.main_skill = raw.main_skill.slice(0, 40);
    if (raw.is_final !== undefined || raw.isFinal !== undefined) {
      clean.is_final = Boolean(raw.is_final !== undefined ? raw.is_final : raw.isFinal);
    }
    if (typeof raw.createdAt === 'number' && Number.isFinite(raw.createdAt)) {
      clean.createdAt = raw.createdAt;
    }
    if (typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt)) {
      clean.updatedAt = raw.updatedAt;
    } else if (typeof raw.updatedAt === 'string' && raw.updatedAt.trim()) {
      clean.updatedAt = raw.updatedAt.trim().slice(0, 40);
    }
    if (typeof raw.addedAt === 'string' && raw.addedAt.trim()) {
      clean.addedAt = raw.addedAt.trim().slice(0, 40);
    }

    return clean;
  }

  function importBoxJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          if (imported.length > MAX_IMPORT_COUNT) {
            showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_limit_title') : undefined) ?? '匯入超限', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_limit_desc', { max: MAX_IMPORT_COUNT }) : undefined) ?? `單次匯入不可超過 ${MAX_IMPORT_COUNT} 隻寶可夢！`, 'warning');
            return;
          }
          const validItems = imported.map(sanitizeImportedPokemon).filter(Boolean);
          if (validItems.length === 0) {
            showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_failed_title') : undefined) ?? '匯入失敗', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_empty') : undefined) ?? '無有效的寶可夢資料可匯入！', 'warning');
            return;
          }

          const confirmMsg = (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_confirm_import', { count: validItems.length }) : undefined) ?? `確定要匯入 ${validItems.length} 隻寶可夢嗎？（將合併至現有倉庫）`;
          const confirmTitle = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_confirm_import_title') : undefined) ?? '確認匯入';
          const confirmed = await showBoxConfirmModal(confirmMsg, {
            title: confirmTitle,
            confirmText: confirmTitle
          });
          if (!confirmed) return;

          let addedCount = 0;
          let upgradedCount = 0;
          let skippedCount = 0;

          validItems.forEach(item => {
            const res = upsertImportedPokemonToBox(item, userBox);
            if (res.status === 'added') addedCount++;
            else if (res.status === 'upgraded') upgradedCount++;
            else if (res.status === 'skipped') skippedCount++;
          });

          saveUserBox();
          renderBox();

          const summaryMsg = (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_summary', { added: addedCount, upgraded: upgradedCount, skipped: skippedCount }) : undefined) ?? `匯入完成！新增 ${addedCount} 隻，升級更新 ${upgradedCount} 隻，略過重複 ${skippedCount} 隻。`;
          showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_success_title') : undefined) ?? '匯入成功', summaryMsg, 'success');
        } else {
          showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_failed_title') : undefined) ?? '匯入失敗', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_import_invalid_format') : undefined) ?? '匯入檔案格式錯誤，請確認為正確的 JSON 備份檔！', 'warning');
        }
      } catch (err) {
        showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_parse_failed_title') : undefined) ?? '解析失敗', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_parse_failed_error', { error: err.message }) : undefined) ?? ('解析 JSON 備份檔案失敗：' + err.message), 'error');
      }
    };
    reader.readAsText(file);
  }

  /* ─── XSS 防護 ───────────────────────────────────────── */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const STORAGE_KEY_BOX_SUBTAB = 'pksleep_active_box_subtab';
  const VALID_BOX_SUBTABS = ['list', 'lab'];

  function getSavedBoxSubtab() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.hash) {
        const rawHash = window.location.hash.replace(/^#\/?/, '');
        const parts = rawHash.split(/[/_?]/);
        if (parts[0] === 'box') {
          if (parts[1] === 'lab') return 'lab';
          return 'list';
        }
      }
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        const saved = storage.getItem(STORAGE_KEY_BOX_SUBTAB);
        if (VALID_BOX_SUBTABS.includes(saved)) {
          return saved;
        }
      }
    } catch (e) {}
    return 'list';
  }

  function ensureBoxInitialized() {
    if (allPokemonsRef.length === 0 && typeof window !== 'undefined') {
      const preloaded = (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0)
        ? window.PokemonApp.allPokemons
        : (Array.isArray(window.allPokemons) && window.allPokemons.length > 0 ? window.allPokemons : null);
      if (preloaded) {
        allPokemonsRef = preloaded;
      }
    }
    if (typeof document !== 'undefined' && typeof boxEventsInitialized !== 'undefined' && !boxEventsInitialized) {
      initBoxEvents();
      initBoxFilters();
    } else if (userBox.length === 0) {
      // Defensive re-read in case CloudSync wrote to localStorage before Box initialized or between tab switches
      loadUserBox();
    }
  }

  let _boxTabIndicator = null;
  let _boxPager = null;

  function _computeBoxLabSig() {
    const lang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') ? window.I18N.getLanguage() : 'zh-TW';
    return `${lang}|${userBox.length}|${userBox.map(p => [
      p.uid || '',
      p.pokemonId || p.pkmId || '',
      p.name || '',
      p.nickname || '',
      p.level || 1,
      p.skillLevel || p.mainSkillLevel || p.main_skill_level || 1,
      p.nature || '',
      p.cleanseMint ? 1 : 0,
      p.ribbon || 0,
      p.isShiny || p.shiny ? 1 : 0,
      p.ing1 || '',
      p.ing2 || '',
      p.ing3 || '',
      (p.subskills || []).join('.')
    ].join(':')).join(',')}`;
  }

  function bindBoxSubtabPager() {
    if (typeof document === 'undefined' || typeof window === 'undefined' || !window.SubtabPager) return;
    const panelBox = document.getElementById('panel-box');
    if (!panelBox) return;
    const isMobileH5 = !!(document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
    const subnavBar = panelBox.querySelector ? panelBox.querySelector('.box-subnav-bar') : null;
    if (subnavBar) {
      _boxTabIndicator = window.SubtabPager.attachTabIndicator({
        bar: subnavBar,
        btnSelector: '.box-subnav-item',
        mode: 'underline',
        insetRatio: isMobileH5 ? 0.16 : 0.06
      });
    }
    const stageHost = isMobileH5 ? panelBox : ((panelBox.querySelector && panelBox.querySelector('.box-main-content')) || panelBox);
    if (!_boxPager || _boxPager._stageHost !== stageHost) {
      _boxPager = window.SubtabPager.attachViewPager({
        id: 'box',
        gestureHost: panelBox,
        stageHost: stageHost,
        btnSelector: '.box-subnav-item',
        fillStageBelowSubnav: true,
        keepOffscreenLaidOut: true,
        prewarmAll: true,
        windowStickyOffset: 0,
        getIndicator: () => _boxTabIndicator,
        getTabs: () => VALID_BOX_SUBTABS,
        getCurrentTab: () => (panelBox.classList && panelBox.classList.contains('box-lab-active') ? 'lab' : 'list'),
        getPanel: (tabId) => document.getElementById(tabId === 'lab' ? 'box-subpanel-lab' : 'box-subpanel-list'),
        getPeekDisplay: (tabId) => {
          if (tabId === 'list') return isMobileH5 ? 'flex' : 'block';
          const labSeamless = document.querySelector && document.querySelector('#box-subpanel-lab .appraisal-lab-seamless-view[data-edit-mode="0"]');
          return labSeamless ? 'flex' : 'block';
        },
        shouldBlockSwipe: (targetEl, dx, dy, currentTab) => {
          if (currentTab !== 'lab') return false;
          const labContainer = document.getElementById('appraisal-lab-container');
          if (labContainer && labContainer.querySelector && labContainer.querySelector('[data-edit-mode="1"], #lab-level-slider, #lab-nickname-input')) {
            return true;
          }
          const labBar = panelBox.querySelector ? panelBox.querySelector('.lab-subnav-bar') : null;
          if (!labBar) return false;
          const labBtns = Array.from(labBar.querySelectorAll('.lab-subtab-btn'));
          const activeIdx = labBtns.findIndex((b) => b.classList.contains('active'));
          // Inside Lab: swipe left or swipe right when not on first Lab subtab belongs to nested Lab pager
          if (dx < 0) return true;
          if (dx > 0 && activeIdx > 0) return true;
          return false;
        },
        preparePanel: (tabId) => {
          ensureBoxInitialized();
          if (tabId === 'lab') {
            const labContainer = document.getElementById('appraisal-lab-container');
            if (labContainer) {
              labContainer.style.display = 'block';
              const sig = _computeBoxLabSig();
              if (window.AppraisalLab && typeof window.AppraisalLab.renderLab === 'function' && (!labContainer.children || labContainer.children.length === 0 || labContainer.dataset.labSig !== sig)) {
                try {
                  window.AppraisalLab.renderLab(labContainer);
                  labContainer.dataset.labSig = sig;
                } catch (e) {}
              }
            }
          } else {
            const area = document.getElementById('box-content-area');
            if (area && (!area.children || area.children.length === 0)) {
              try { renderBox(); } catch (e) {}
            }
          }
        },
        commitTab: (targetTab) => switchBoxSubtab(targetTab, { fromPager: true })
      });
      if (_boxPager) _boxPager._stageHost = stageHost;
    }
  }

  function _commitBoxSubtab(tab) {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_BOX_SUBTAB, tab);
      }
      const nextHash = tab === 'list' ? '#box' : '#box/' + tab;
      if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.isInitialized === 'function' && window.HistoryRouter.isInitialized()) {
        if (typeof window.HistoryRouter.isRestoring !== 'function' || !window.HistoryRouter.isRestoring()) {
          const curRoute = typeof window.HistoryRouter.getCurrentRoute === 'function' ? window.HistoryRouter.getCurrentRoute() : '';
          if (curRoute.startsWith('/box') || !curRoute) {
            window.HistoryRouter.navigate(nextHash);
          }
        }
      } else if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
        const curHash = window.location.hash ? window.location.hash.replace(/^#\/?/, '') : '';
        const mainPart = curHash.split(/[/_?]/)[0];
        if (mainPart === 'box' || !mainPart) {
          window.history.replaceState(null, '', nextHash);
        }
      }
    } catch (e) {}

    const subtabList = document.getElementById('box-subtab-list');
    const subtabLab = document.getElementById('box-subtab-lab');
    const subpanelList = document.getElementById('box-subpanel-list');
    const subpanelLab = document.getElementById('box-subpanel-lab');
    const fabContainer = document.getElementById('box-fab-container');
    const desktopLabBtn = document.getElementById('box-appraisal-lab-btn');
    const panelBox = document.getElementById('panel-box');

    const isMobileH5 = !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
    const hasFragmentPager = !!_boxPager;

    if (tab === 'lab') {
      if (document.body) document.body.classList.add('box-lab-active');
      if (panelBox) panelBox.classList.add('box-lab-active');
      if (subtabLab) subtabLab.classList.add('active');
      if (subtabList) subtabList.classList.remove('active');
      if (subpanelList && subpanelList.style && !hasFragmentPager) {
        if (typeof subpanelList.style.setProperty === 'function') {
          subpanelList.style.setProperty('display', 'none', 'important');
        } else {
          subpanelList.style.display = 'none';
        }
      }
      if (subpanelLab) {
        if (subpanelLab.classList) subpanelLab.classList.remove('vp-pane-offscreen');
        if (typeof subpanelLab.removeAttribute === 'function') subpanelLab.removeAttribute('aria-hidden');
        if (subpanelLab.style) {
          if (typeof subpanelLab.style.removeProperty === 'function') {
            subpanelLab.style.removeProperty('display');
          } else {
            subpanelLab.style.display = '';
          }
        }
      }
      if (!isMobileH5 && fabContainer && fabContainer.style) {
        fabContainer.style.display = 'none';
        if (typeof fabContainer.style.setProperty === 'function') {
          fabContainer.style.setProperty('display', 'none', 'important');
        }
      }
      if (desktopLabBtn) desktopLabBtn.classList.add('active');
      const boxSidebar = document.getElementById('box-filter-sidebar');
      const boxBookmarkHandle = document.getElementById('box-sidebar-bookmark-handle');
      const boxBackdrop = document.getElementById('box-sidebar-backdrop');
      if (boxSidebar) {
        boxSidebar.style.display = 'none';
        boxSidebar.classList.add('collapsed');
      }
      if (!isMobileH5 && boxBookmarkHandle && boxBookmarkHandle.style) {
        boxBookmarkHandle.style.display = 'none';
        boxBookmarkHandle.style.opacity = '0';
        boxBookmarkHandle.style.pointerEvents = 'none';
        boxBookmarkHandle.style.visibility = 'hidden';
        if (typeof boxBookmarkHandle.style.setProperty === 'function') {
          boxBookmarkHandle.style.setProperty('display', 'none', 'important');
        }
      }
      if (!isMobileH5) {
        document.querySelectorAll('#panel-box .sidebar-fab-btn, #panel-box .sidebar-bookmark-handle, .box-fab-container').forEach(el => {
          if (el && el.style) {
            el.style.display = 'none';
            if (typeof el.style.setProperty === 'function') {
              el.style.setProperty('display', 'none', 'important');
            }
          }
        });
      }
      if (boxBackdrop) boxBackdrop.classList.remove('active');
      const labContainer = document.getElementById('appraisal-lab-container');
      if (labContainer) {
        labContainer.style.display = 'block';
        const sig = _computeBoxLabSig();
        if (window.AppraisalLab && typeof window.AppraisalLab.renderLab === 'function' && (!labContainer.children || labContainer.children.length === 0 || labContainer.dataset.labSig !== sig)) {
          window.AppraisalLab.renderLab(labContainer);
          labContainer.dataset.labSig = sig;
        } else if (window._labPager) {
          try { window._labPager.syncFragments(); window._labPager.prewarm(30); } catch (e) {}
        }
      }
    } else {
      if (document.body) document.body.classList.remove('box-lab-active');
      if (panelBox) panelBox.classList.remove('box-lab-active');
      if (subtabList) subtabList.classList.add('active');
      if (subtabLab) subtabLab.classList.remove('active');
      if (subpanelList) {
        if (subpanelList.classList) subpanelList.classList.remove('vp-pane-offscreen');
        if (typeof subpanelList.removeAttribute === 'function') subpanelList.removeAttribute('aria-hidden');
        if (subpanelList.style) {
          if (typeof subpanelList.style.removeProperty === 'function') {
            subpanelList.style.removeProperty('display');
          }
          if (!isMobileH5) {
            if (typeof subpanelList.style.setProperty === 'function') {
              subpanelList.style.setProperty('display', 'block', 'important');
            } else {
              subpanelList.style.display = 'block';
            }
          }
        }
      }
      if (subpanelLab && subpanelLab.style && !hasFragmentPager) {
        if (typeof subpanelLab.style.setProperty === 'function') {
          subpanelLab.style.setProperty('display', 'none', 'important');
        } else {
          subpanelLab.style.display = 'none';
        }
      }
      if (fabContainer && fabContainer.style) {
        if (typeof fabContainer.style.removeProperty === 'function') {
          fabContainer.style.removeProperty('display');
        }
        fabContainer.style.display = 'flex';
      }
      document.querySelectorAll('.box-fab-container').forEach(el => {
        if (el && el.style && typeof el.style.removeProperty === 'function') {
          el.style.removeProperty('display');
        }
      });
      if (desktopLabBtn) desktopLabBtn.classList.remove('active');
      const boxSidebar = document.getElementById('box-filter-sidebar');
      const boxBookmarkHandle = document.getElementById('box-sidebar-bookmark-handle');
      if (boxSidebar) {
        boxSidebar.style.display = 'flex';
      }
      if (boxBookmarkHandle && boxBookmarkHandle.style) {
        if (typeof boxBookmarkHandle.style.removeProperty === 'function') {
          boxBookmarkHandle.style.removeProperty('display');
        }
        const isCollapsed = boxSidebar ? boxSidebar.classList.contains('collapsed') : true;
        if (isCollapsed) {
          boxBookmarkHandle.classList.remove('drawer-open');
          boxBookmarkHandle.style.display = 'flex';
          boxBookmarkHandle.style.opacity = '1';
          boxBookmarkHandle.style.pointerEvents = 'auto';
          boxBookmarkHandle.style.visibility = 'visible';
        }
      }
      document.querySelectorAll('#panel-box .sidebar-fab-btn, #panel-box .sidebar-bookmark-handle').forEach(el => {
        if (el && el.style && typeof el.style.removeProperty === 'function') {
          el.style.removeProperty('display');
        }
      });
      const labContainer = document.getElementById('appraisal-lab-container');
      if (labContainer && !subpanelLab) {
        labContainer.style.display = 'none';
      }
      const area = document.getElementById('box-content-area');
      const alreadyRendered = !!(area && area.children && area.children.length > 0 && area.dataset && area.dataset.boxRendered === '1' && area.dataset.boxDirty !== '1');
      if (!alreadyRendered) {
        renderBox();
      } else {
        try { syncBoxVisibility(); updateBoxActiveFilterBadge(); } catch (e) {}
      }
      if (typeof window !== 'undefined' && window.CloudSync && typeof window.CloudSync.isLoggedIn === 'function' && window.CloudSync.isLoggedIn() && typeof window.CloudSync.refreshBoxOnView === 'function') {
        try { window.CloudSync.refreshBoxOnView(); } catch (e) {}
      }
    }
    if (_boxPager) {
      if (typeof _boxPager.syncFragments === 'function') _boxPager.syncFragments();
      if (typeof _boxPager.prewarm === 'function') _boxPager.prewarm(35);
    }
    if (_boxTabIndicator) {
      _boxTabIndicator.sync(false);
    }
    if (typeof window !== 'undefined' && typeof window.updateBackToTopVisibility === 'function') {
      try { window.updateBackToTopVisibility(); } catch (e) {}
    }
  }

  function switchBoxSubtab(tab, options) {
    ensureBoxInitialized();
    if (typeof window !== 'undefined' && typeof window.cancelPullToRefresh === 'function') {
      try { window.cancelPullToRefresh(); } catch (e) {}
    }
    if (!VALID_BOX_SUBTABS.includes(tab)) tab = 'list';
    try { bindBoxSubtabPager(); } catch (e) {}

    const panelBox = document.getElementById('panel-box');
    const prevTab = (panelBox && panelBox.classList && panelBox.classList.contains('box-lab-active')) ? 'lab' : 'list';
    const fromPager = !!(options && options.fromPager);

    if (!fromPager && _boxPager && prevTab !== tab) {
      _boxPager.animateTo(prevTab, tab, (aborted) => {
        if (!aborted) _commitBoxSubtab(tab);
      });
      return;
    }
    if (!fromPager && _boxPager && typeof _boxPager.isAnimating === 'function' && _boxPager.isAnimating()) {
      _boxPager.cancel();
    }

    _commitBoxSubtab(tab);
  }

  if (typeof window !== 'undefined') {
    window.switchBoxSubtab = switchBoxSubtab;
    window.getCurrentBoxSubtab = getSavedBoxSubtab;
    window.initUserBox = function (pokemons) {
      allPokemonsRef = pokemons || [];
      const boxPanel = typeof document !== 'undefined' && document.getElementById ? document.getElementById('panel-box') : null;
      const isBoxHidden = !!(boxPanel && boxPanel.style && boxPanel.style.display === 'none');
      if (isBoxHidden) return;
      initBoxEvents();
      initBoxFilters();
      const initialSubtab = getSavedBoxSubtab();
      try { bindBoxSubtabPager(); } catch (e) {}
      if (initialSubtab === 'lab') {
        switchBoxSubtab('lab', { fromPager: true });
      } else {
        renderBox();
      }
    };

    // If box.min.js lazy-loaded after data.json already hydrated window.PokemonApp.allPokemons, sync immediately
    if (allPokemonsRef.length === 0) {
      const preloaded = (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0)
        ? window.PokemonApp.allPokemons
        : (Array.isArray(window.allPokemons) && window.allPokemons.length > 0 ? window.allPokemons : null);
      if (preloaded) {
        allPokemonsRef = preloaded;
      }
    }
    try {
      loadUserBox();
    } catch (e) {}
    try {
      if (typeof document !== 'undefined' && document.readyState !== 'loading' && typeof document.getElementById === 'function') {
        const boxPanel = document.getElementById('panel-box');
        if (boxPanel && (!boxPanel.style || boxPanel.style.display !== 'none')) {
          initBoxEvents();
          initBoxFilters();
        }
      }
    } catch (e) {}
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('pokemon-data-updated', (e) => {
        if (e && Array.isArray(e.detail) && e.detail.length > 0) {
          allPokemonsRef = e.detail;
          try {
            const boxPanel = (typeof document !== 'undefined' && typeof document.getElementById === 'function') ? document.getElementById('panel-box') : null;
            if (boxPanel && boxPanel.style && boxPanel.style.display !== 'none') {
              renderBox();
            }
          } catch (err) {}
        }
      });
    }

    const NATURE_DICT = {};
    NATURE_DATA.forEach(n => { NATURE_DICT[n.name] = n; });

    window.PokemonBoxApp = {
      showBoxConfirmModal,
      removeFromUserBox,
      upsertImportedPokemonToBox,
      makePokemonFingerprint: (typeof makePokemonFingerprint === 'function') ? makePokemonFingerprint : (typeof window !== 'undefined' && window.makePokemonFingerprint ? window.makePokemonFingerprint : null),
      getUserBox: () => userBox,
      diffPokemonBoxes: (typeof diffPokemonBoxes === 'function') ? diffPokemonBoxes : null,
      setUserBox: (box, skipCloudPush = false) => {
        const sanitized = Array.isArray(box) ? box.map(sanitizeImportedPokemon).filter(Boolean) : [];
        const diff = typeof diffPokemonBoxes === 'function' ? diffPokemonBoxes(userBox, sanitized) : { changed: true };
        if (!diff.changed && skipCloudPush) {
          const area = typeof document !== 'undefined' && typeof document.getElementById === 'function'
            ? document.getElementById('box-content-area')
            : null;
          if (!area || (area.dataset && area.dataset.boxRendered === '1' && area.dataset.boxDirty !== '1')) {
            return;
          }
          renderBox();
          return;
        }
        userBox = sanitized;
        saveUserBox(skipCloudPush);
        renderBox();
        if (typeof window !== 'undefined' && window.AppraisalLab && typeof window.AppraisalLab.updateBoxItems === 'function') {
          try { window.AppraisalLab.updateBoxItems(); } catch (e) {}
        }
        if (_boxPager && typeof _boxPager.prewarm === 'function') {
          try { _boxPager.prewarm(35); } catch (e) {}
        }
      },
      _computeBoxLabSig,
      ensureInitialized: ensureBoxInitialized,
      reloadUserBox: () => { loadUserBox(); renderBox(); },
      sanitizeImportedPokemon: sanitizeImportedPokemon,
      renderBox: renderBox,
      syncBoxVisibility,
      setBoxUserForcedGuideVisible: (v) => { boxUserForcedGuideVisible = v; },
      renderBoxGrid,
      renderBoxCardIngSlot,
      getIngCountFromBase,
      getCurrentSubTab: getSavedBoxSubtab,
      switchSubTab: switchBoxSubtab,
      calculatePokemonPR,
      getMainSkillMaxLevel,
      getEffectiveSkillLevel,
      getPokemonEvolutionStage,
      getSubskillLevelBonus,
      updateRibbonSelectOptions,
      updateModalMainSkill,
      deduceRibbonFromCarry,
      initPokemonCombobox,
      openBoxEditModal,
      closeBoxEditModal,
      setAllPokemons: (p) => { allPokemonsRef = p || []; },
      buildOcrCompositeCanvas,
      parsePokemonFromOcr,
      parsePokemonScreenshotWithWorker,
      ensureTesseractLoaded,
      TESSERACT_CDN_URL,
      NATURE_DATA,
      NATURE_DICT,
      SUBSKILLS_DATA,
      getFilteredBox,
      initBoxFilters,
      toggleBoxSidebar,
      resetBoxFilters,
      getBoxFilterState,
      setBoxFilterState,
      findSimilarPokemonInBox,
      comparePokemonDetails,
      isExactPokemonMatch,
      buildMergedOverwriteDraft,
      openPokemonConflictModal,
      closePokemonConflictModal,
      executePokemonOverwrite,
      startBatchReviewQueue,
      abortBatchReview,
      isBatchReviewActive,
      openBatchSummaryModal,
      commitBatchSession,
      discardBatchSession,
      getActiveBatchSession: () => (typeof _activeBatchSession !== 'undefined' ? _activeBatchSession : null),
      getSortBy: () => sortBy,
      setSortBy: (s) => { sortBy = s; if (typeof renderBox === 'function') renderBox(); },
      toggleColumnSort: (col) => { sortBy = nextBoxSort(sortBy, col); if (typeof renderBox === 'function') renderBox(); return sortBy; },
      parseBoxSort,
      nextBoxSort,
      BOX_SORT_DEFAULT_DIR
    };
    window.UserBox = window.PokemonBoxApp;
    window.showBoxConfirmModal = showBoxConfirmModal;
    window.removeFromUserBox = removeFromUserBox;
    window.upsertImportedPokemonToBox = upsertImportedPokemonToBox;
    window.getMainSkillMaxLevel = getMainSkillMaxLevel;
  }

  if (typeof module !== 'undefined' && module.exports) {
    const sharedExports = (typeof window !== 'undefined' && window.PokemonBoxApp) ? window.PokemonBoxApp : {
      showBoxConfirmModal,
      removeFromUserBox,
      upsertImportedPokemonToBox,
      makePokemonFingerprint: (typeof makePokemonFingerprint === 'function') ? makePokemonFingerprint : null,
      getUserBox: () => userBox,
      diffPokemonBoxes: (typeof diffPokemonBoxes === 'function') ? diffPokemonBoxes : null,
      setUserBox: (box) => {
        userBox = Array.isArray(box) ? box.map(sanitizeImportedPokemon).filter(Boolean) : [];
      },
      sanitizeImportedPokemon: sanitizeImportedPokemon,
      renderBox: renderBox,
      syncBoxVisibility,
      setBoxUserForcedGuideVisible: (v) => { boxUserForcedGuideVisible = v; },
      renderBoxGrid,
      renderBoxCardIngSlot,
      getIngCountFromBase,
      calculatePokemonPR,
      getMainSkillMaxLevel,
      getEffectiveSkillLevel,
      getPokemonEvolutionStage,
      getSubskillLevelBonus,
      updateRibbonSelectOptions,
      updateModalMainSkill,
      deduceRibbonFromCarry,
      initPokemonCombobox,
      setAllPokemons: (p) => { allPokemonsRef = p || []; },
      buildOcrCompositeCanvas,
      parsePokemonFromOcr,
      parsePokemonScreenshotWithWorker,
      ensureTesseractLoaded,
      TESSERACT_CDN_URL,
      NATURE_DATA,
      NATURE_DICT: (function() { const d = {}; NATURE_DATA.forEach(n => { d[n.name] = n; }); return d; })(),
      SUBSKILLS_DATA,
      getFilteredBox,
      initBoxFilters,
      toggleBoxSidebar,
      resetBoxFilters,
      getBoxFilterState,
      setBoxFilterState,
      findSimilarPokemonInBox,
      comparePokemonDetails,
      isExactPokemonMatch,
      buildMergedOverwriteDraft,
      openPokemonConflictModal,
      closePokemonConflictModal,
      executePokemonOverwrite,
      startBatchReviewQueue,
      abortBatchReview,
      isBatchReviewActive,
      openBatchSummaryModal,
      commitBatchSession,
      discardBatchSession,
      getActiveBatchSession: () => (typeof _activeBatchSession !== 'undefined' ? _activeBatchSession : null),
      getSortBy: () => sortBy,
      setSortBy: (s) => { sortBy = s; if (typeof renderBox === 'function') renderBox(); },
      toggleColumnSort: (col) => { sortBy = nextBoxSort(sortBy, col); if (typeof renderBox === 'function') renderBox(); return sortBy; },
      parseBoxSort, nextBoxSort, BOX_SORT_DEFAULT_DIR
    };
    module.exports = { PokemonBoxApp: sharedExports, ...sharedExports };
  }
})();
