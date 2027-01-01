/**
 * =========================================================
 * Pokémon Sleep 數據百科與知識庫 (Wiki & Strategy Guide)
 * 實體化 Google 試算表圖表與官方最新拆包數據 (v2.7.0)
 * =========================================================
 */

(function () {
  'use strict';

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // --- 0. 食材精選S 專屬寶可夢與食材池對照表 (Ingredient Draw Specific Pools) ---
  const INGREDIENT_DRAW_POKEMONS = [
    {
      id: 28,
      name: '穿山王',
      name_en: 'Sandslash',
      family: '穿山鼠 / 穿山王',
      family_en: 'Sandshrew / Sandslash',
      skill: '食材精選S',
      skill_en: 'Ingr. Draw S',
      icon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/028.png',
      ingredients: [
        { name: '沉甸甸南瓜', name_en: 'Plump Pumpkin', icon: 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png' },
        { name: '萌綠玉米', name_en: 'Greengrass Corn', icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' },
        { name: '窩心洋芋', name_en: 'Soft Potato', icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }
      ],
      extraEffect: '精準產出南瓜、玉米與洋芋',
      extraEffect_en: 'Guaranteed Pumpkin, Corn, or Potato'
    },
    {
      id: 430,
      name: '烏鴉頭頭',
      name_en: 'Honchkrow',
      family: '黑暗鴉 / 烏鴉頭頭',
      family_en: 'Murkrow / Honchkrow',
      skill: '超幸運',
      skill_en: 'Super Luck',
      icon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/430.png',
      ingredients: [
        { name: '醒腦咖啡豆', name_en: 'Rousing Coffee', icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' },
        { name: '萌綠大豆', name_en: 'Greengrass Soybeans', icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' },
        { name: '豆製肉', name_en: 'Bean Sausage', icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' },
        { name: '品鮮蘑菇', name_en: 'Tasty Mushroom', icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }
      ],
      extraEffect: '少數情況暴擊獲得大量夢之碎片 (暴擊時最高 20,000)',
      extraEffect_en: 'Rarely crits for massive Dream Shards (up to 20,000)'
    },
    {
      id: 303,
      name: '大嘴娃',
      name_en: 'Mawile',
      family: '大嘴娃',
      family_en: 'Mawile',
      skill: '怪力鉗',
      skill_en: 'Hyper Cutter',
      icon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/303.png',
      ingredients: [
        { name: '窩心洋芋', name_en: 'Soft Potato', icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' },
        { name: '純粹油', name_en: 'Pure Oil', icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' },
        { name: '萌綠玉米', name_en: 'Greengrass Corn', icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' },
        { name: '好眠番茄', name_en: 'Snoozy Tomato', icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }
      ],
      extraEffect: '大成功2倍',
      extraEffect_en: 'Great Success 2x'
    },
    {
      id: 558,
      name: '岩殿居蟹',
      name_en: 'Crustle',
      family: '石居蟹 / 岩殿居蟹',
      family_en: 'Dwebble / Crustle',
      skill: '食材精選S',
      skill_en: 'Ingr. Draw S',
      icon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/558.png',
      ingredients: [
        { name: '嫩亮酪梨', name_en: 'Glossy Avocado', icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' },
        { name: '窩心洋芋', name_en: 'Soft Potato', icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' },
        { name: '純粹油', name_en: 'Pure Oil', icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }
      ],
      extraEffect: '精準產出酪梨、洋芋與純油',
      extraEffect_en: 'Guaranteed Avocado, Potato, or Oil'
    },
    {
      id: 701,
      name: '摔角鷹人',
      name_en: 'Hawlucha',
      family: '摔角鷹人',
      family_en: 'Hawlucha',
      skill: '食材精選S',
      skill_en: 'Ingr. Draw S',
      icon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/701.png',
      ingredients: [
        { name: '火辣香草', name_en: 'Fiery Herb', icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' },
        { name: '暖暖薑', name_en: 'Warming Ginger', icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' },
        { name: '豆製肉', name_en: 'Bean Sausage', icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }
      ],
      extraEffect: '精準產出香草、暖薑與豆肉',
      extraEffect_en: 'Guaranteed Herb, Ginger, or Sausage'
    },
    {
      id: 743,
      name: '蝶結萌虻',
      name_en: 'Ribombee',
      family: '萌虻 / 蝶結萌虻',
      family_en: 'Cutiefly / Ribombee',
      skill: '食材精選S',
      skill_en: 'Ingr. Draw S',
      icon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/743.png',
      ingredients: [
        { name: '甜甜蜜', name_en: 'Honey', icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' },
        { name: '純粹油', name_en: 'Pure Oil', icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' },
        { name: '萌綠玉米', name_en: 'Greengrass Corn', icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }
      ],
      extraEffect: '精準產出蜂蜜、純油與玉米',
      extraEffect_en: 'Guaranteed Honey, Oil, or Corn'
    }
  ];

  // --- 1. 主技能完整數值資料庫 (Main Skills Lv.1 ~ Lv.8) ---
  const MAIN_SKILLS_DATA = [
    {
      id: "charge_energy_s_fixed",
      name: "能量填充S",
      icon: "",
      category: "energy",
      catName: "能量系",
      desc: "增加卡比獸的能量（固定數值 400 ~ 3,212）。",
      desc_en: "Adds a fixed amount of Snorlax Strength (400 ~ 3,212).",
      maxLevel: 7,
      values: [400, 569, 785, 1083, 1496, 2066, 3212],
      unit: " 能量",
      unit_en: " Strength"
    },
    {
      id: "charge_energy_s_range",
      name: "能量填充S (隨機)",
      icon: "",
      category: "energy",
      catName: "能量系",
      desc: "隨機增加卡比獸能量（在最小~最大區間浮動）。",
      desc_en: "Adds random Snorlax Strength within a range.",
      maxLevel: 7,
      ranges: [
        { min: 200, max: 800 },
        { min: 285, max: 1138 },
        { min: 393, max: 1570 },
        { min: 542, max: 2166 },
        { min: 748, max: 2992 },
        { min: 1033, max: 4132 },
        { min: 1606, max: 6424 }
      ],
      specialNote: "浮動機制：每次發動隨機給予區間內能量（約 0.5x ~ 2.0x 基準值）",
      specialNote_en: "Random: Strength varies per trigger (~0.5x ~ 2.0x base value)",
      unit: " 能量",
      unit_en: " Strength"
    },
    {
      id: "charge_energy_m",
      name: "能量填充M",
      icon: "",
      category: "energy",
      catName: "能量系",
      desc: "大量增加卡比獸的能量（固定數值 880 ~ 6,858）。",
      desc_en: "Adds a large fixed amount of Snorlax Strength (880 ~ 6,858).",
      maxLevel: 7,
      values: [880, 1251, 1726, 2383, 3290, 4546, 6858],
      unit: " 能量",
      unit_en: " Strength"
    },
    {
      id: "charge_stock_s",
      name: "蓄力",
      name_en: "Stockpile",
      icon: "",
      category: "energy",
      catName: "能量系",
      desc: "發動蓄積或噴放。依蓄積次數（0~10次）暴增能量，最高達 90,940 能量！",
      desc_en: "Charges or releases. Scales with 0~10 stacks up to 90,940 Strength!",
      maxLevel: 7,
      hasStackMatrix: true,
      matrix: [
        { stacks: 0, vals: [600, 853, 1177, 1625, 2243, 3099, 4502] },
        { stacks: 1, vals: [1020, 1450, 2001, 2763, 3813, 5268, 7653] },
        { stacks: 2, vals: [1500, 2132, 2943, 4063, 5607, 7747, 11255] },
        { stacks: 3, vals: [2040, 2900, 4002, 5526, 7626, 10536, 15307] },
        { stacks: 4, vals: [2640, 3753, 5179, 7151, 9869, 13635, 19809] },
        { stacks: 5, vals: [3300, 4691, 6474, 8939, 12336, 17044, 24761] },
        { stacks: 6, vals: [4020, 5715, 7886, 10889, 15028, 20763, 30163] },
        { stacks: 7, vals: [4920, 6995, 9652, 13327, 18393, 25412, 36916] },
        { stacks: 8, vals: [6480, 9213, 12712, 17552, 24225, 33469, 48621] },
        { stacks: 9, vals: [8880, 12625, 17420, 24052, 33197, 45865, 66629] },
        { stacks: 10, vals: [12120, 17231, 23776, 32827, 45309, 62600, 90940] }
      ],
      unit: " 能量",
      unit_en: " Strength"
    },
    {
      id: "nightmare_m",
      name: "夢魘",
      name_en: "Bad Dreams",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "卡比獸能量超大幅增加（最高達 18,515 能量），但非惡屬性隊友活力下降。",
      desc_en: "Huge Strength boost (up to 18,515); non-Dark allies lose energy.",
      maxLevel: 7,
      values: [2640, 3753, 5178, 7149, 9870, 13638, 18515],
      penaltyNote: "副作用：非惡屬性隊友全員活力 -12",
      penaltyNote_en: "Penalty: Non-Dark teammates lose 12 Energy",
      unit: " 能量",
      unit_en: " Strength"
    },
    {
      id: "ingredient_magnet_s",
      name: "食材獲取S",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "隨機獲得已解鎖的食材（全圖鑑已解鎖食材隨機抽選 6~24 個）。",
      desc_en: "Gets a random assortment of all unlocked ingredients (6~24 ingredients).",
      maxLevel: 7,
      values: [6, 8, 11, 14, 17, 21, 24],
      unit: " 個食材",
      unit_en: " Ingredients"
    },
    {
      id: "ingredient_draw_s",
      name: "食材精選S",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "從該寶可夢專屬的特定食材候選池中，隨機獲得其中 1 種食材（單一食材獲取量為 5~18 個）。",
      desc_en: "Obtains 1 ingredient type exclusively from this Pokémon's candidate pool (5~18 of a single ingredient).",
      maxLevel: 7,
      values: [5, 6, 8, 11, 13, 16, 18],
      specialNote: "機制: 鎖定抽取發動寶可夢專屬食材池中 1 種食材 (Lv.1 為 5 個, Lv.7 上限最高獲取 18 個). 特殊型態: 超幸運有機率暴擊獲得大量夢之碎片 (暴擊時最高達 20,000 碎片); 怪力鉗大成功2倍.",
      specialNote_en: "Rule: Draws 1 ingredient type only from this Pokémon's candidate pool (Lv.1 yields 5, up to 18 at Lv.7). Variants: Super Luck may crit for massive Dream Shards (up to 20,000); Hyper Cutter Great Success 2x.",
      hasIngredientDrawMatrix: true,
      unit: " 個食材",
      unit_en: " Ingredients"
    },
    {
      id: "cooking_power_up_s",
      name: "料理強化S",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "增加下次烹調時鍋子容量上限（7~31個），於下次料理後或換營地時重置。",
      desc_en: "Expands pot capacity for next meal (+7~31). Resets after next dish or camp move.",
      maxLevel: 7,
      values: [7, 10, 12, 17, 22, 27, 31],
      specialNote: "限制：擴充上限最高累加至鍋子容量 200，達到上限時無法再次發動",
      specialNote_en: "Limit: Pot capacity stacks up to 200 max; cannot trigger once limit is reached",
      unit: " 個容量",
      unit_en: " Pot Space"
    },
    {
      id: "tasty_chance_s",
      name: "料理成功S",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "料理漂亮成功機率提升（4%~10%），可持續疊加直到漂亮成功為止。",
      desc_en: "Boosts Extra Tasty chance (+4%~10%); stacks until an Extra Tasty dish is cooked.",
      maxLevel: 6,
      values: [4, 5, 6, 7, 8, 10],
      specialNote: "機率累加：漂亮成功機率最高累計至 70% 上限。漂亮成功時發動雙倍/三倍能量，成功後機率重設",
      specialNote_en: "Stacks up to 70% max. 2x~3x power on Extra Tasty; resets after trigger",
      unit: "%",
      unit_en: "%"
    },
    {
      id: "extra_helpful_s",
      name: "幫手支援S",
      name_en: "Extra Helpful S",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "隨機 1 隻隊友立刻完成多次幫忙產出（6~12次幫忙）。",
      desc_en: "Instantly gets 6~12 helps from a random teammate.",
      maxLevel: 7,
      values: [6, 7, 8, 9, 10, 11, 12],
      unit: " 次幫忙",
      unit_en: " Helps"
    },
    {
      id: "skillful_help_s",
      name: "幫手照應S",
      name_en: "Skillful Help S",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "隨機 1 隻隊友立即完成 3~7 次幫忙，並依目標隊友主技能機率進行 1~6 次抽選，命中時賦予額外 1 次主技能發動加成。",
      desc_en: "Instantly gets 3~7 helps from 1 random teammate and rolls 1~6 times (at target's own skill rate) to grant an extra Main Skill activation bonus.",
      maxLevel: 7,
      values: [3, 3, 4, 4, 5, 6, 7],
      specialNote: "洗翠卡蒂狗／風速狗與利歐路（佳節）等持有：Lv.1~7 幫忙次數為 3/3/4/4/5/6/7 次；主技能發動加成抽選次數為 1/2/2/3/4/5/6 次（不可疊加，下次睡眠研究或移動營地後重置）。",
      specialNote_en: "Held by Hisuian Growlithe/Arcanine, Riolu(Holiday), etc.: Lv.1~7 Helps 3/3/4/4/5/6/7; Main Skill Bonus Rolls 1/2/2/3/4/5/6 (non-stacking; resets on sleep research or campsite change).",
      unit: " 次幫忙",
      unit_en: " Helps"
    },
    {
      id: "helper_boost_type",
      name: "幫手加速（屬性）",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "全隊幫手立刻幫忙，同屬種類越多越強！",
      desc_en: "All team members help; scales with unique same-type species!",
      maxLevel: 6,
      hasTypeKindsMatrix: true,
      matrix: [
        { kinds: "0 種類", kinds_en: "0 Species", vals: [2, 3, 3, 4, 4, 5] },
        { kinds: "1 種類", kinds_en: "1 Species", vals: [2, 3, 3, 4, 4, 5] },
        { kinds: "2 種類", kinds_en: "2 Species", vals: [2, 3, 3, 4, 5, 6] },
        { kinds: "3 種類", kinds_en: "3 Species", vals: [3, 4, 5, 6, 7, 8] },
        { kinds: "4 種類", kinds_en: "4 Species", vals: [4, 5, 6, 7, 8, 9] },
        { kinds: "5 種類", kinds_en: "5 Species", vals: [6, 7, 8, 9, 10, 11] }
      ],
      unit: " 次幫忙",
      unit_en: " Helps"
    },
    {
      id: "berry_burst",
      name: "樹果遽增",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "獲得自身產出的樹果，並額外獲得隊友撿來的樹果。",
      desc_en: "Gathers extra berries from user and allies.",
      maxLevel: 6,
      hasDualValues: true,
      selfShort: "自",
      teamShort: "他",
      selfValues: [11, 14, 21, 24, 27, 30],
      teamValues: [1, 2, 2, 3, 4, 5],
      unit: " 個",
      unit_en: " Berries"
    },
    {
      id: "disguise_berry_burst",
      name: "畫皮",
      name_en: "Disguise",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "獲得自身與隊友的樹果。大成功時獲得 3 倍樹果。",
      desc_en: "Gathers berries from user and allies; 3x berries on Great Success.",
      maxLevel: 6,
      hasDualValues: true,
      selfShort: "自",
      teamShort: "他",
      selfValues: [8, 10, 15, 17, 19, 21],
      teamValues: [1, 2, 2, 3, 4, 5],
      specialNote: "機率觸發：大成功時獲得 3 倍樹果（至下次睡眠研究前不重複發動）",
      specialNote_en: "3x berries on Great Success (once per sleep session)",
      unit: " 個",
      unit_en: " Berries"
    },
    {
      id: "dream_shard_magnet_s_fixed",
      name: "夢之碎片獲取S",
      icon: "",
      category: "shards",
      catName: "夢之碎片",
      desc: "獲得夢之碎片（固定數量）。最高支援至 Lv.8！",
      desc_en: "Obtains a fixed amount of Dream Shards (up to Lv.8).",
      maxLevel: 8,
      values: [240, 340, 480, 670, 920, 1260, 1800, 2500],
      unit: " 碎片",
      unit_en: " Shards"
    },
    {
      id: "dream_shard_magnet_s_range",
      name: "夢之碎片獲取S (隨機)",
      icon: "",
      category: "shards",
      catName: "夢之碎片",
      desc: "隨機獲得夢之碎片（在最小~最大區間浮動）。最高支援至 Lv.8！",
      desc_en: "Obtains random Dream Shards within a range (up to Lv.8).",
      maxLevel: 8,
      ranges: [
        { min: 120, max: 480 },
        { min: 170, max: 680 },
        { min: 240, max: 960 },
        { min: 335, max: 1340 },
        { min: 460, max: 1840 },
        { min: 630, max: 2520 },
        { min: 900, max: 3600 },
        { min: 1150, max: 4600 }
      ],
      specialNote: "浮動機制：每次發動隨機給予區間內碎片",
      specialNote_en: "Random: Shards vary per trigger",
      unit: " 碎片",
      unit_en: " Shards"
    },
    {
      id: "charge_energy_self_s",
      name: "活力填充S",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "讓自身回復活力。",
      desc_en: "Restores energy to the user.",
      maxLevel: 6,
      values: [12, 16, 21, 26, 33, 43],
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "energizing_cheer_s",
      name: "活力療癒S",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "隨機讓隊伍中的 1 隻隊友回復活力（12~44點，大幅度優先鎖定活力最低的寶可夢）。",
      desc_en: "Restores 12~44 energy to 1 random teammate (strongly favors lowest energy teammate).",
      maxLevel: 6,
      values: [12, 15, 20, 25, 33, 44],
      specialNote: "機制：官方 v3.0.0 平衡調整，大幅提升發動機率，且優先鎖定隊伍中當前活力最低的隊友",
      specialNote_en: "v3.0.0 balance update: Increased trigger rate and strongly favors the lowest energy teammate",
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "energy_for_everyone_s",
      name: "活力全體療癒S",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "讓全體隊友回復活力（主力補師核心招式）。",
      desc_en: "Restores energy to all teammates (core healer skill).",
      maxLevel: 6,
      values: [5, 7, 9, 11, 15, 18],
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "moonlight",
      name: "月光",
      name_en: "Moonlight",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "自己回復活力；大成功時額外隨機讓 1 隻隊友回復活力。",
      desc_en: "Restores self energy; heals 1 random ally on Great Success.",
      maxLevel: 6,
      hasMoonlightChips: true,
      selfValues: [12, 16, 21, 26, 33, 43],
      teamValues: [6, 7, 10, 13, 17, 22],
      specialNote: "機率觸發：大成功時額外隨機讓 1 隻隊友回復活力",
      specialNote_en: "Great Success: Heals 1 additional random teammate",
      unit: " 點",
      unit_en: " Energy"
    },
    {
      id: "lunar_prayer",
      name: "新月祈禱",
      name_en: "Lunar Blessing",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "全隊回復活力，並額外獲得隊友撿來的樹果。",
      desc_en: "Restores team energy and gathers bonus berries from allies.",
      maxLevel: 6,
      hasLunarPrayerMatrix: true,
      healValues: [3, 4, 5, 7, 9, 11],
      berryFormulas: ["14+2n", "19+3n", "24+4n", "29+5n", "30+7n", "32+9n"],
      specialNote: "額外樹果公式：自身基礎 + 隊友額外 × n（n 為其他超能隊友種類數，滿編 5 種類時 n=4）",
      specialNote_en: "Berry Formula: Base + Ally Bonus × n (n = other Psychic species count, n=4 for full team)",
      berryMatrix: [
        { kinds: "1種", kinds_en: "1 Species", vals: ["5", "9", "13", "17", "21", "25"] },
        { kinds: "2種", kinds_en: "2 Species", vals: ["7+1*1", "12+1*1", "17+1*1", "19+2*1", "24+2*1", "29+2*1"] },
        { kinds: "3種", kinds_en: "3 Species", vals: ["9+1*2", "15+1*2", "18+2*2", "25+2*2", "27+3*2", "30+4*2"] },
        { kinds: "4種", kinds_en: "4 Species", vals: ["12+1*3", "16+2*3", "20+3*3", "28+3*3", "28+5*3", "31+6*3"] },
        { kinds: "5種", kinds_en: "5 Species", vals: ["14+2*4", "19+3*4", "24+4*4", "29+5*4", "30+7*4", "32+9*4"] }
      ],
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "transform",
      name: "變身",
      name_en: "Transform",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "隨機發動隊伍中 1 隻隊友的主技能。",
      desc_en: "Randomly triggers a teammate's main skill.",
      maxLevel: 7,
      unit: "比照複製招式等級",
      unit_en: "Matches Target Lv."
    },
    {
      id: "mimic",
      name: "模仿",
      name_en: "Mimic",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "隨機發動隊伍中 1 隻隊友的主技能。",
      desc_en: "Randomly triggers a teammate's main skill.",
      maxLevel: 7,
      unit: "比照複製招式等級",
      unit_en: "Matches Target Lv."
    },
    {
      id: "metronome",
      name: "揮指",
      name_en: "Metronome",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "從多種主技能中隨機發動 1 種。",
      desc_en: "Randomly triggers 1 of several main skills.",
      maxLevel: 7,
      unit: "Lv.1~7 隨機發動",
      unit_en: "Random Lv.1~7 Trigger"
    },
    {
      id: "plus_ingredient_magnet",
      name: "正電",
      name_en: "Plus",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "隨機獲得食材（5~18個）；若隊伍中有「正電」或「負電」隊友，額外獲得食材（6~14個）。",
      desc_en: "Gets 5~18 random ingredients; gets 6~14 bonus ingredients if Plus or Minus teammates present.",
      maxLevel: 7,
      values: [5, 7, 9, 11, 13, 16, 18],
      specialNote: "正負電連動：隊伍中有 1 隻以上正電或負電隊友時，額外獲得 +6, +7, +8, +10, +12, +13, +14 個食材。",
      specialNote_en: "Plus/Minus synergy: If team has Plus or Minus teammates, yields bonus +6, +7, +8, +10, +12, +13, +14 ingredients.",
      unit: " 個食材",
      unit_en: " Ingredients"
    },
    {
      id: "minus_cooking_power_up",
      name: "負電",
      name_en: "Minus",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "擴大下次料理時鍋子容量上限（5~24個）；若隊伍中有「正電」或「負電」隊友，隨機讓 1 隻隊友回復活力（8~35點）。",
      desc_en: "Expands pot capacity (+5~24); if Plus or Minus teammates present, heals 1 teammate (8~35 energy).",
      maxLevel: 7,
      values: [5, 7, 9, 12, 16, 20, 24],
      specialNote: "正負電連動：隊伍中有 1 隻以上正電或負電隊友時，額外回復 1 隻隊友 +8, +10, +13, +17, +23, +30, +35 點活力。",
      specialNote_en: "Plus/Minus synergy: If team has Plus or Minus teammates, restores +8, +10, +13, +17, +23, +30, +35 energy to 1 teammate.",
      unit: " 個容量",
      unit_en: " Pot Space"
    },
    {
      id: "present_ingredient_magnet",
      name: "禮物",
      name_en: "Present",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "隨機獲得食材（4~17個）；有時額外隨機獲得隊伍中 1 隻寶可夢的 4 顆糖果。",
      desc_en: "Gets 4~17 random ingredients; sometimes gets 4 candies for a random team member.",
      maxLevel: 7,
      values: [4, 6, 8, 10, 12, 15, 17],
      specialNote: "信使鳥專屬：發動時機率額外贈送隊伍中隨機 1 隻隊友的 4 顆專屬糖果。",
      specialNote_en: "Delibird signature: Chance to award 4 candies for a random teammate upon trigger.",
      unit: " 個食材",
      unit_en: " Ingredients"
    },
    {
      id: "bulk_up_cooking_assist",
      name: "健美",
      name_en: "Bulk Up",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "同時發動「食材獲取S」與「料理成功S」兩種效果：隨機獲得食材（6~24個），並提升下次料理漂亮成功機率（+1%~+5%）。",
      desc_en: "Combines Ingredient Magnet S and Tasty Chance S: gets 6~24 random ingredients and raises Extra Tasty rate (+1%~+5%).",
      maxLevel: 7,
      values: [6, 8, 11, 14, 17, 21, 24],
      specialNote: "赫拉克羅斯專屬複合效果：同時提供食材獲取S（6~24個）與料理成功S漂亮成功機率疊加（+1%, +2%, +2%, +3%, +3%, +4%, +5%），直到漂亮成功為止。",
      specialNote_en: "Heracross signature dual effect: Grants 6~24 ingredients and stacks Extra Tasty rate (+1%~+5%) until Extra Tasty triggers.",
      unit: " 個食材",
      unit_en: " Ingredients"
    },
    {
      id: "mystical_fire_cooking_advance",
      name: "魔法火焰",
      name_en: "Mystical Fire",
      icon: "",
      category: "ingredient",
      catName: "食材與料理",
      desc: "同時發動「料理強化S」與「料理成功S」兩種效果：擴大下次料理時鍋子的容量上限（7~31個），並稍微提升下次料理漂亮成功的機率（+1%~+5%）。",
      desc_en: "Combines Cooking Power-Up S and Tasty Chance S: expands cooking pot size (+7~31) and slightly raises Extra Tasty rate of next dish (+1%~+5%).",
      maxLevel: 7,
      values: [7, 10, 12, 17, 22, 27, 31],
      specialNote: "夢妖魔專屬複合技能：同時發動料理強化S擴鍋（+7, +10, +12, +17, +22, +27, +31）與料理成功S漂亮成功率提升（+1%, +2%, +2%, +3%, +3%, +4%, +5%），已提升的機率在料理漂亮成功或移動營地後重置。",
      specialNote_en: "Mismagius signature: Expands pot capacity (+7~31) and stacks Extra Tasty rate (+1%~+5%) until Extra Tasty or camp move.",
      unit: " 個容量",
      unit_en: " Pot Space"
    },
    {
      id: "aura_sphere_dream_shard",
      name: "波導彈",
      name_en: "Aura Sphere",
      icon: "",
      category: "shards",
      catName: "夢之碎片",
      desc: "獲得夢之碎片（240~2,500），並同時增加卡比獸能量（200~2,042）。最高支援至 Lv.8！",
      desc_en: "Obtains 240~2,500 Dream Shards while boosting Strength by 200~2,042 (up to Lv.8).",
      maxLevel: 8,
      values: [240, 340, 480, 670, 920, 1260, 1800, 2500],
      specialNote: "路卡利歐專屬：碎片 240~2500 + 能量 +200, +285, +393, +542, +748, +1033, +1501, +2042。",
      specialNote_en: "Lucario signature: Grants 240~2500 Shards + boosts Strength by +200, +285, +393, +542, +748, +1033, +1501, +2042.",
      unit: " 碎片",
      unit_en: " Shards"
    },
    {
      id: "nuzzle_energizing_cheer",
      name: "蹭蹭臉頰",
      name_en: "Nuzzle",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "隨機讓 1 隻隊友回復活力（9~35點）；幸運時該隊友獲得主技能發動獎勵，可額外發動 1 次主技能。",
      desc_en: "Restores 9~35 energy to 1 teammate; lucky teammates gain a bonus main skill trigger.",
      maxLevel: 6,
      values: [9, 12, 16, 20, 27, 35],
      specialNote: "獎勵發動：幸運時該隊友獲得額外 1 次主技能發動機會。",
      specialNote_en: "Lucky Bonus: Target teammate may gain an extra main skill trigger.",
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "heal_pulse_energizing_cheer",
      name: "治癒波動",
      name_en: "Heal Pulse",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "隨機讓 2 隻隊友回復活力（6~22點），並立刻完成 1~4 次幫忙（隊伍中有拉帝歐斯時幫忙次數增加）。",
      desc_en: "Restores 6~22 energy to 2 teammates and instantly performs 1~4 helps (increased if Latios is on team).",
      maxLevel: 6,
      values: [6, 8, 10, 13, 17, 22],
      specialNote: "拉帝亞斯專屬：同時回復 2 隻隊友活力與立即幫忙（x1, x2, x2, x3, x4, x4；隊伍有拉帝歐斯時額外 +1, +1, +2, +2, +2, +3 次幫忙）。",
      specialNote_en: "Latias signature: Heals 2 teammates and grants 1~4 helps (+1~3 bonus helps if Latios is in party).",
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "berry_juice_energy_for_everyone",
      name: "樹果汁",
      name_en: "Berry Juice",
      icon: "",
      category: "energy_heal",
      catName: "活力系",
      desc: "全體隊友回復活力（5~18點）；有機會額外獲得可回復單體 20 活力的「樹果汁」道具（最多持有 5 個）。",
      desc_en: "Restores 5~18 energy to all teammates; occasionally produces Berry Juice item (heals 20 energy, max 5 held).",
      maxLevel: 6,
      values: [5, 7, 9, 11, 15, 18],
      specialNote: "壺壺專屬：全隊活力回復 + 機率產出「樹果汁」背包道具。",
      specialNote_en: "Shuckle signature: Team energy heal + chance to obtain Berry Juice item.",
      unit: " 點活力",
      unit_en: " Energy"
    },
    {
      id: "draco_meteor_berry_burst",
      name: "流星群",
      name_en: "Draco Meteor",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "獲得自己與隊友撿來的樹果（龍屬性隊員越多樹果越多；隊伍中有拉帝亞斯數量進一步增加）。",
      desc_en: "Gathers berries from team (scales with Dragon types; further increased if Latias is on team).",
      maxLevel: 6,
      values: [12, 21, 29, 38, 43, 48],
      specialNote: "拉帝歐斯專屬：樹果爆發產出，龍屬性隊友越多獲得越多，若隊伍中有拉帝亞斯時樹果量再增加（+2~11顆）。",
      specialNote_en: "Latios signature: Berries gathered scales with Dragon types, plus +2~11 extra berries if Latias is in party.",
      unit: " 個樹果",
      unit_en: " Berries"
    },
    {
      id: "psystrike_berry_field",
      name: "精神擊破",
      name_en: "Psystrike",
      icon: "",
      category: "special",
      catName: "神獸與特殊",
      desc: "增加卡比獸能量，並在營地展開「樹果領域」，期間透過芒芒果（超能力屬性）獲得的能量提升。",
      desc_en: "Increases Snorlax Strength and deploys a Berry Zone, boosting energy gained from Mago Berries.",
      maxLevel: 6,
      values: [1408, 2002, 2762, 3813, 5264, 7274],
      specialNote: "超夢專屬：能量增益 + 營地樹果領域（超能力屬性芒芒果能量倍率提升）。",
      specialNote_en: "Mewtwo signature: Strength gain + deploys Berry Zone (boosts Mago Berry power).",
      unit: " 能量",
      unit_en: " Strength"
    }
  ];

  // --- 2. 副技能完整階級與數值資料庫 (Sub-Skills Data - 僅列出官方已開放副技能) ---
  const SUB_SKILLS_DATA = [
    {
      category: "持有上限",
      category_en: "Inventory",
      skills: [
        { name: "持有上限 S", color: "white", val: "+6 個", val_en: "+6" },
        { name: "持有上限 M", color: "blue", val: "+12 個", val_en: "+12" },
        { name: "持有上限 L", color: "blue", val: "+18 個", val_en: "+18" }
      ],
      desc: "持有上限+6/+12/+18個",
      desc_en: "Carry capacity +6 / +12 / +18"
    },
    {
      category: "幫忙速度",
      category_en: "Speed",
      skills: [
        { name: "幫忙速度 S", color: "white", val: "-7%", val_en: "-7%" },
        { name: "幫忙速度 M", color: "blue", val: "-14%", val_en: "-14%" }
      ],
      desc: "幫忙時間-7%/-14%",
      desc_en: "Help time -7% / -14%"
    },
    {
      category: "技能機率",
      category_en: "Skill Trigger",
      skills: [
        { name: "技能機率 S", color: "white", val: "+18%", val_en: "+18%" },
        { name: "技能機率 M", color: "blue", val: "+36%", val_en: "+36%" }
      ],
      desc: "主技能機率+18%/+36%",
      desc_en: "Skill trigger rate +18% / +36%"
    },
    {
      category: "食材機率",
      category_en: "Ingredient",
      skills: [
        { name: "食材機率 S", color: "white", val: "+18%", val_en: "+18%" },
        { name: "食材機率 M", color: "blue", val: "+36%", val_en: "+36%" }
      ],
      desc: "食材機率+18%/+36%",
      desc_en: "Ingredient rate +18% / +36%"
    },
    {
      category: "樹果數量",
      category_en: "Berries",
      skills: [
        { name: "樹果數量 S", color: "gold", val: "+1 個", val_en: "+1 Berry" }
      ],
      desc: "樹果數量+1個(樹果型T0核心)",
      desc_en: "Berries +1 (Berry T0 core)"
    },
    {
      category: "技能等級",
      category_en: "Skill Level",
      skills: [
        { name: "技能等級 S", color: "blue", val: "+1 級", val_en: "+1 Lv." },
        { name: "技能等級 M", color: "gold", val: "+2 級", val_en: "+2 Lv." }
      ],
      desc: "主技能等級+1/+2級",
      desc_en: "Skill level +1 / +2"
    },
    {
      category: "全隊幫忙",
      category_en: "Team Speed",
      skills: [
        { name: "幫手獎勵", color: "gold", val: "全隊 -5%", val_en: "Team -5%" }
      ],
      desc: "全隊幫忙時間-5%(5隻=25%)",
      desc_en: "Team help time -5% (5 helpers = 25%)"
    },
    {
      category: "全隊活力",
      category_en: "Team Recovery",
      skills: [
        { name: "活力回復獎勵", color: "gold", val: "全隊 1.14x", val_en: "Team 1.14x" }
      ],
      desc: "全隊睡眠活力回復1.14x,自己上限105",
      desc_en: "Team sleep energy 1.14x, self cap 105"
    },
    {
      category: "全隊經驗",
      category_en: "Team EXP",
      skills: [
        { name: "睡眠EXP獎勵", color: "gold", val: "全隊 +14%", val_en: "Team +14%" }
      ],
      desc: "全隊睡眠EXP+14%",
      desc_en: "Team sleep EXP +14%"
    },
    {
      category: "研究經驗",
      category_en: "Research EXP",
      skills: [
        { name: "研究EXP獎勵", color: "gold", val: "個人 +9%", val_en: "Self +9%" }
      ],
      desc: "研究EXP+9%",
      desc_en: "Research EXP +9%"
    },
    {
      category: "夢之碎片",
      category_en: "Dream Shards",
      skills: [
        { name: "夢之碎片獎勵", color: "gold", val: "個人 +6%", val_en: "Self +6%" }
      ],
      desc: "夢之碎片+6%",
      desc_en: "Dream shards +6%"
    }
  ];


  // 主技能機率矩陣速查表 (副技能 × 性格全排列)
  const TRIGGER_CHANCE_MATRIX = [
    {
      subskills: [
        { name: "技能機率提升M", color: "blue" },
        { name: "技能機率提升S", color: "white" }
      ],
      nature: "▲ 技能機率上升",
      nature_en: "▲ Trigger Up",
      natureBadge: "up",
      calc: "1.54 × 1.20",
      multiplier: 1.848,
      grade: "SSS (頂級極限)",
      grade_en: "SSS (Peak Meta)"
    },
    {
      subskills: [
        { name: "技能機率提升M", color: "blue" }
      ],
      nature: "▲ 技能機率上升",
      nature_en: "▲ Trigger Up",
      natureBadge: "up",
      calc: "1.36 × 1.20",
      multiplier: 1.632,
      grade: "SS (優秀極限)",
      grade_en: "SS (Top Tier)"
    },
    {
      subskills: [
        { name: "技能機率提升M", color: "blue" },
        { name: "技能機率提升S", color: "white" }
      ],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "1.54 × 1.00",
      multiplier: 1.530,
      grade: "S (雙副技無性格)",
      grade_en: "S (Dual Sub Neutral)"
    },
    {
      subskills: [
        { name: "技能機率提升S", color: "white" }
      ],
      nature: "▲ 技能機率上升",
      nature_en: "▲ Trigger Up",
      natureBadge: "up",
      calc: "1.18 × 1.20",
      multiplier: 1.416,
      grade: "A (單副技+性格)",
      grade_en: "A (Sub + Nature)"
    },
    {
      subskills: [
        { name: "技能機率提升M", color: "blue" }
      ],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "1.36 × 1.00",
      multiplier: 1.360,
      grade: "A (單STM無性格)",
      grade_en: "A (Solo STM Neutral)"
    },
    {
      subskills: [
        { name: "技能機率提升M", color: "blue" },
        { name: "技能機率提升S", color: "white" }
      ],
      nature: "▼ 技能機率下降",
      nature_en: "▼ Trigger Down",
      natureBadge: "down",
      calc: "1.54 × 0.80",
      multiplier: 1.232,
      grade: "B (雙副技補回性格)",
      grade_en: "B (Dual Offset)"
    },
    {
      subskills: [],
      nature: "▲ 技能機率上升",
      nature_en: "▲ Trigger Up",
      natureBadge: "up",
      calc: "1.00 × 1.20",
      multiplier: 1.200,
      grade: "B (純性格無副技)",
      grade_en: "B (Nature Only)"
    },
    {
      subskills: [
        { name: "技能機率提升S", color: "white" }
      ],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "1.18 × 1.00",
      multiplier: 1.180,
      grade: "B (純STS無性格)",
      grade_en: "B (Solo STS Neutral)"
    },
    {
      subskills: [
        { name: "技能機率提升M", color: "blue" }
      ],
      nature: "▼ 技能機率下降",
      nature_en: "▼ Trigger Down",
      natureBadge: "down",
      calc: "1.36 × 0.80",
      multiplier: 1.088,
      grade: "C (STM抵銷性格下修)",
      grade_en: "C (STM Neutralizer)"
    },
    {
      subskills: [],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "1.00 × 1.00",
      multiplier: 1.000,
      grade: "基準線 (1.00x)",
      grade_en: "Baseline (1.00x)"
    },
    {
      subskills: [
        { name: "技能機率提升S", color: "white" }
      ],
      nature: "▼ 技能機率下降",
      nature_en: "▼ Trigger Down",
      natureBadge: "down",
      calc: "1.18 × 0.80",
      multiplier: 0.944,
      grade: "D (微幅受阻)",
      grade_en: "D (Slight Impair)"
    },
    {
      subskills: [],
      nature: "▼ 技能機率下降",
      nature_en: "▼ Trigger Down",
      natureBadge: "down",
      calc: "1.00 × 0.80",
      multiplier: 0.800,
      grade: "E (嚴重削弱)",
      grade_en: "E (Heavy Impair)"
    }
  ];

  // 幫忙速度矩陣速查表 (副技能組合 × 性格獨立乘區)
  const HELPING_SPEED_MATRIX = [
    {
      subskills: [
        { name: "幫手獎勵滿配(35%封頂)", name_en: "Helping Bonus Team Cap (35%)", color: "gold" }
      ],
      nature: "▲ 幫忙速度上升",
      nature_en: "▲ Speed Up",
      natureBadge: "up",
      calc: "(1 - 0.35) × 0.90",
      intervalRatio: 0.585,
      intervalDisplay: "58.5%",
      intervalDiff: "-41.5%",
      outputMultiplier: 1.7094,
      outputBoostDisplay: "+70.94%",
      grade: "SSS (全隊極限滿配)",
      grade_en: "SSS (Full Team Cap)"
    },
    {
      subskills: [
        { name: "幫忙速度M", name_en: "Speed M", color: "blue" },
        { name: "幫忙速度S", name_en: "Speed S", color: "white" },
        { name: "幫手獎勵", name_en: "Helping Bonus", color: "gold" }
      ],
      nature: "▲ 幫忙速度上升",
      nature_en: "▲ Speed Up",
      natureBadge: "up",
      calc: "(1 - 0.26) × 0.90",
      intervalRatio: 0.666,
      intervalDisplay: "66.6%",
      intervalDiff: "-33.4%",
      outputMultiplier: 1.5015,
      outputBoostDisplay: "+50.15%",
      grade: "SS (單體滿配自帶)",
      grade_en: "SS (Solo Max Cap)"
    },
    {
      subskills: [
        { name: "幫忙速度M", name_en: "Speed M", color: "blue" },
        { name: "幫忙速度S", name_en: "Speed S", color: "white" }
      ],
      nature: "▲ 幫忙速度上升",
      nature_en: "▲ Speed Up",
      natureBadge: "up",
      calc: "(1 - 0.21) × 0.90",
      intervalRatio: 0.711,
      intervalDisplay: "71.1%",
      intervalDiff: "-28.9%",
      outputMultiplier: 1.4065,
      outputBoostDisplay: "+40.65%",
      grade: "S (常規雙幫忙速度極限)",
      grade_en: "S (Dual Speed Up)"
    },
    {
      subskills: [
        { name: "幫忙速度M", name_en: "Speed M", color: "blue" }
      ],
      nature: "▲ 幫忙速度上升",
      nature_en: "▲ Speed Up",
      natureBadge: "up",
      calc: "(1 - 0.14) × 0.90",
      intervalRatio: 0.774,
      intervalDisplay: "77.4%",
      intervalDiff: "-22.6%",
      outputMultiplier: 1.2920,
      outputBoostDisplay: "+29.20%",
      grade: "A (單幫忙速度M配性格)",
      grade_en: "A (Speed M + Nature)"
    },
    {
      subskills: [
        { name: "幫忙速度M", name_en: "Speed M", color: "blue" },
        { name: "幫忙速度S", name_en: "Speed S", color: "white" }
      ],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "(1 - 0.21) × 1.00",
      intervalRatio: 0.790,
      intervalDisplay: "79.0%",
      intervalDiff: "-21.0%",
      outputMultiplier: 1.2658,
      outputBoostDisplay: "+26.58%",
      grade: "A (純雙幫忙速度無性格)",
      grade_en: "A (Dual Speed Neutral)"
    },
    {
      subskills: [
        { name: "幫忙速度S", name_en: "Speed S", color: "white" }
      ],
      nature: "▲ 幫忙速度上升",
      nature_en: "▲ Speed Up",
      natureBadge: "up",
      calc: "(1 - 0.07) × 0.90",
      intervalRatio: 0.837,
      intervalDisplay: "83.7%",
      intervalDiff: "-16.3%",
      outputMultiplier: 1.1947,
      outputBoostDisplay: "+19.47%",
      grade: "B (單幫忙速度S配性格)",
      grade_en: "B (Speed S + Nature)"
    },
    {
      subskills: [
        { name: "幫忙速度M", name_en: "Speed M", color: "blue" }
      ],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "(1 - 0.14) × 1.00",
      intervalRatio: 0.860,
      intervalDisplay: "86.0%",
      intervalDiff: "-14.0%",
      outputMultiplier: 1.1628,
      outputBoostDisplay: "+16.28%",
      grade: "B (純幫忙速度M無性格)",
      grade_en: "B (Speed M Neutral)"
    },
    {
      subskills: [],
      nature: "▲ 幫忙速度上升",
      nature_en: "▲ Speed Up",
      natureBadge: "up",
      calc: "1.00 × 0.90",
      intervalRatio: 0.900,
      intervalDisplay: "90.0%",
      intervalDiff: "-10.0%",
      outputMultiplier: 1.1111,
      outputBoostDisplay: "+11.11%",
      grade: "C (純幫忙速度上升)",
      grade_en: "C (Nature Up Only)"
    },
    {
      subskills: [
        { name: "幫忙速度S", name_en: "Speed S", color: "white" }
      ],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "(1 - 0.07) × 1.00",
      intervalRatio: 0.930,
      intervalDisplay: "93.0%",
      intervalDiff: "-7.0%",
      outputMultiplier: 1.0753,
      outputBoostDisplay: "+7.53%",
      grade: "C (純幫忙速度S無性格)",
      grade_en: "C (Speed S Neutral)"
    },
    {
      subskills: [],
      nature: "無修正 / 其它性格",
      nature_en: "Neutral",
      natureBadge: "neutral",
      calc: "1.00 × 1.00",
      intervalRatio: 1.000,
      intervalDisplay: "100.0%",
      intervalDiff: "±0.0%",
      outputMultiplier: 1.0000,
      outputBoostDisplay: "+0.00%",
      grade: "基準線 (1.00x)",
      grade_en: "Baseline (1.00x)"
    },
    {
      subskills: [],
      nature: "▼ 幫忙速度下降",
      nature_en: "▼ Speed Down",
      natureBadge: "down",
      calc: "1.00 × 1.075",
      intervalRatio: 1.075,
      intervalDisplay: "107.5%",
      intervalDiff: "+7.5%",
      outputMultiplier: 0.9302,
      outputBoostDisplay: "-6.98%",
      grade: "D (性格減速削弱)",
      grade_en: "D (Nature Impair)"
    }
  ];

  // 性格五維倍率表 (包含官方最新數值與下降懲罰減輕修正)
  const NATURES_EFFECT_DATA = [
    { 
      stat: "幫忙速度", 
      stat_en: "Speed of Help",
      up: "-10%", 
      up_en: "-10%",
      down: "+7.5%", 
      down_en: "+7.5%",
      desc: "影響所有樹果,食材與技能判定間隔",
      desc_en: "Affects help interval for berries, ingredients, and skills."
    },
    { 
      stat: "活力回復量", 
      stat_en: "Energy Recovery",
      up: "+20%", 
      up_en: "+20%",
      down: "-12%", 
      down_en: "-12%",
      desc: "影響睡眠與隊伍補師回復量",
      desc_en: "Affects sleep energy and healer skill recovery."
    },
    { 
      stat: "食材發現率", 
      stat_en: "Ingredient Finding",
      up: "+20%", 
      up_en: "+20%",
      down: "-20%", 
      down_en: "-20%",
      desc: "每次幫忙時判定獲得食材的機率",
      desc_en: "Probability of finding ingredients during each help cycle."
    },
    { 
      stat: "主技能機率", 
      stat_en: "Main Skill Trigger",
      up: "+20%", 
      up_en: "+20%",
      down: "-20%", 
      down_en: "-20%",
      desc: "每次幫忙時判定觸發主技能的機率",
      desc_en: "Probability of triggering main skill during each help cycle."
    },
    { 
      stat: "EXP 獲得量", 
      stat_en: "EXP Gained",
      up: "+18%", 
      up_en: "+18%",
      down: "-18%", 
      down_en: "-18%",
      desc: "影響睡眠結算與糖果升級經驗值",
      desc_en: "Affects sleep session EXP and candy leveling EXP."
    }
  ];

  // --- 3. 培育與評級指南資料庫 (Image 2) ---
  const RATINGS_GUIDE_DATA = {
    berry: {
      type: "berry",
      badge: "樹果專長",
      badge_en: "Berry Specialist",
      title: "樹果專長",
      title_en: "Berry Specialist",
      spec: "[樹果2個,食材1個]",
      spec_en: "[2 Berries, 1 Ingredient]",
      desc: "以高頻率產出大量樹果累積卡比獸能量為最高目標.",
      desc_en: "Maximizes Snorlax Strength via massive, high-speed berry output.",
      subskills: [
        { name: "樹果數量S", name_en: "Berry Finding S", detail: "樹果+1,能量翻倍", detail_en: "+1 Berry, energy doubles" },
        { name: "幫手獎勵", name_en: "Helping Bonus", detail: "全隊-5%幫忙時間", detail_en: "Team -5% help interval" },
        { name: "幫忙速度M", name_en: "Helping Speed M", detail: "自己-14%幫忙時間", detail_en: "Self -14% help interval" },
        { name: "幫忙速度S", name_en: "Helping Speed S", detail: "自己-7%幫忙時間", detail_en: "Self -7% help interval" }
      ],
      natures: [
        { name: "幫忙速度▲", name_en: "Speed of Help ▲", detail: "樹果產速提升", detail_en: "Boosts berry production speed" },
        { name: "食材發現率▼", name_en: "Ingredient Finding ▼", detail: "變相提高樹果率", detail_en: "Effectively boosts berry rate" },
        { name: "主技能機率▲/▼", name_en: "Main Skill Chance ▲ / ▼", detail: "影響不大", detail_en: "Minimal impact" }
      ]
    },
    ingredient: {
      type: "ingredient",
      badge: "食材專長",
      badge_en: "Ingredient Specialist",
      title: "食材專長",
      title_en: "Ingredient Specialist",
      spec: "[樹果1個,食材2個]",
      spec_en: "[1 Berry, 2 Ingredients]",
      desc: "以穩定供給高階食譜所需的高價值食材為核心職責.",
      desc_en: "Provides consistent supply of high-tier ingredients for powerful dishes.",
      subskills: [
        { name: "食材機率提升M", name_en: "Ingredient Finder M", detail: "+36%食材機率", detail_en: "+36% Ingredient Rate" },
        { name: "幫手獎勵", name_en: "Helping Bonus", detail: "全隊-5%幫忙時間", detail_en: "Team -5% help interval" },
        { name: "食材機率提升S", name_en: "Ingredient Finder S", detail: "+18%食材機率", detail_en: "+18% Ingredient Rate" },
        { name: "幫忙速度M", name_en: "Helping Speed M", detail: "自己-14%幫忙時間", detail_en: "Self -14% help interval" },
        { name: "幫忙速度S", name_en: "Helping Speed S", detail: "自己-7%幫忙時間", detail_en: "Self -7% help interval" },
        { name: "持有上限提升 M/L", name_en: "Inventory Up M/L", detail: "防滿包停產", detail_en: "Prevents full-bag stop" },
        { name: "樹果數量S + 持有上限", name_en: "Berry Finding S + Inventory", detail: "需常收取", detail_en: "Requires frequent collection" }
      ],
      natures: [
        { name: "食材發現率▲", name_en: "Ingredient Finding ▲", detail: "食材量大增", detail_en: "Greatly boosts ingredient yield" },
        { name: "幫忙速度▲", name_en: "Speed of Help ▲", detail: "提高判定頻率", detail_en: "Increases help frequency" },
        { name: "主技能機率▲/▼", name_en: "Main Skill Chance ▲ / ▼", detail: "視技能而定", detail_en: "Depends on Main Skill" }
      ]
    },
    skill: {
      type: "skill",
      badge: "技能專長",
      badge_en: "Skill Specialist",
      title: "技能專長",
      title_en: "Skill Specialist",
      spec: "[樹果1個,食材1個]",
      spec_en: "[1 Berry, 1 Ingredient]",
      desc: "以高頻率觸發核心主技能(全體補血,神獸加速,高額能量,料理擴鍋)為核心職責.",
      desc_en: "Triggers crucial main skills (E4E heal, Legend boost, pot expand, energy burst) frequently.",
      subskills: [
        { name: "技能機率提升M", name_en: "Skill Trigger M", detail: "+36%技能機率", detail_en: "+36% Skill Trigger" },
        { name: "幫手獎勵", name_en: "Helping Bonus", detail: "全隊-5%幫忙時間", detail_en: "Team -5% help interval" },
        { name: "幫忙速度M", name_en: "Helping Speed M", detail: "自己-14%幫忙時間", detail_en: "Self -14% help interval" },
        { name: "技能機率提升S", name_en: "Skill Trigger S", detail: "+18%技能機率", detail_en: "+18% Skill Trigger" },
        { name: "樹果數量S + 持有上限", name_en: "Berry Finding S + Inventory", detail: "補基本能量", detail_en: "Adds base berry strength" },
        { name: "技能等級提升M", name_en: "Skill Level Up M", detail: "技能等級+2", detail_en: "Main Skill Lv.+2" },
        { name: "技能等級提升S", name_en: "Skill Level Up S", detail: "技能等級+1", detail_en: "Main Skill Lv.+1" }
      ],
      natures: [
        { name: "主技能發動機率▲", name_en: "Main Skill Chance ▲", detail: "觸發次數最大化", detail_en: "Maximizes skill triggers" },
        { name: "幫忙速度▲", name_en: "Speed of Help ▲", detail: "提高判定頻率", detail_en: "Increases help frequency" },
        { name: "食材發現率▼", name_en: "Ingredient Finding ▼", detail: "無副作用", detail_en: "No downside" }
      ]
    }
  };

  // 睡眠天數成長基準表 (Image 2)
  const SLEEP_DAYS_BASELINE = [
    { level: 10, totalExp: 1560, days: 16, note: "第1副技能", note_en: "1st Sub-skill" },
    { level: 25, totalExp: 8668, days: 87, note: "第2副技能", note_en: "2nd Sub-skill" },
    { level: 30, totalExp: 11992, days: 120, note: "第2食材", note_en: "2nd Ing." },
    { level: 50, totalExp: 29993, days: 300, note: "第3副技能", note_en: "3rd Sub-skill" },
    { level: 60, totalExp: 51493, days: 515, note: "第3食材", note_en: "3rd Ing." },
    { level: 70, totalExp: 82162, days: 822, note: "第4副技能", note_en: "4th Sub-skill" },
    { level: 80, totalExp: 120262, days: 1203, note: "第5副技能", note_en: "5th Sub-skill" }
  ];

  // --- 4. 樹果與食材基礎能量資料庫 (Image 1 實體化 - Berry & Ingredient Values) ---
  const BERRY_VALUES_DATA = [
    { id: 'pamtre', name: '椰木果', type: '飛行', energy: 24, icon: 'https://www.serebii.net/pokemonsleep/berries/pamtreberry.png' },
    { id: 'lum',    name: '木子果', type: '蟲',   energy: 24, icon: 'https://www.serebii.net/pokemonsleep/berries/lumberry.png' },
    { id: 'grepa',  name: '萄葡果', type: '電',   energy: 25, icon: 'https://www.serebii.net/pokemonsleep/berries/grepaberry.png' },
    { id: 'bluk',   name: '墨莓果',   type: '幽靈', energy: 26, icon: 'https://www.serebii.net/pokemonsleep/berries/blukberry.png' },
    { id: 'pecha',  name: '桃桃果', type: '妖精', energy: 26, icon: 'https://www.serebii.net/pokemonsleep/berries/pechaberry.png' },
    { id: 'mago',   name: '芒芒果', type: '超能', energy: 26, icon: 'https://www.serebii.net/pokemonsleep/berries/magoberry.png' },
    { id: 'leppa',  name: '蘋野果', type: '火',   energy: 27, icon: 'https://www.serebii.net/pokemonsleep/berries/leppaberry.png' },
    { id: 'cheri',  name: '櫻子果', type: '格鬥', energy: 27, icon: 'https://www.serebii.net/pokemonsleep/berries/cheriberry.png' },
    { id: 'persim', name: '柿仔果', type: '一般', energy: 28, icon: 'https://www.serebii.net/pokemonsleep/berries/persimberry.png' },
    { id: 'figy',   name: '勿花果', type: '地面', energy: 29, icon: 'https://www.serebii.net/pokemonsleep/berries/figyberry.png' },
    { id: 'sitrus', name: '文柚果', type: '岩石', energy: 30, icon: 'https://www.serebii.net/pokemonsleep/berries/sitrusberry.png' },
    { id: 'durin',  name: '金枕果', type: '草',   energy: 30, icon: 'https://www.serebii.net/pokemonsleep/berries/durinberry.png' },
    { id: 'oran',   name: '橙橙果', type: '水',   energy: 31, icon: 'https://www.serebii.net/pokemonsleep/berries/oranberry.png' },
    { id: 'wiki',   name: '異奇果', type: '惡',   energy: 31, icon: 'https://www.serebii.net/pokemonsleep/berries/wikiberry.png' },
    { id: 'chesto', name: '零餘果', type: '毒',   energy: 32, icon: 'https://www.serebii.net/pokemonsleep/berries/chestoberry.png' },
    { id: 'rawst',  name: '莓莓果', type: '冰',   energy: 32, icon: 'https://www.serebii.net/pokemonsleep/berries/rawstberry.png' },
    { id: 'belue',  name: '靛莓果', type: '鋼',   energy: 33, icon: 'https://www.serebii.net/pokemonsleep/berries/belueberry.png' },
    { id: 'yache',  name: '番荔果', type: '龍',   energy: 35, icon: 'https://www.serebii.net/pokemonsleep/berries/yacheberry.png' }
  ];

  const INGREDIENT_VALUES_DATA = [
    { id: "apple", name: "特選蘋果", enName: "Fancy Apple", energy: 90, icon: "https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png" },
    { id: "milk", name: "哞哞鮮奶", enName: "Moomoo Milk", energy: 98, icon: "https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png" },
    { id: "soybeans", name: "萌綠大豆", enName: "Greengrass Soybeans", energy: 100, icon: "https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png" },
    { id: "honey", name: "甜甜蜜", enName: "Honey", energy: 101, icon: "https://www.serebii.net/pokemonsleep/ingredients/honey.png" },
    { id: "sausage", name: "豆製肉", enName: "Bean Sausage", energy: 103, icon: "https://www.serebii.net/pokemonsleep/ingredients/beansausage.png" },
    { id: "ginger", name: "暖暖薑", enName: "Warming Ginger", energy: 109, icon: "https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png" },
    { id: "tomato", name: "好眠番茄", enName: "Snoozy Tomato", energy: 110, icon: "https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png" },
    { id: "nuts", name: "一口堅果", enName: "Snackable Nuts", energy: 112, icon: "https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png" },
    { id: "egg", name: "特選蛋", enName: "Fancy Egg", energy: 115, icon: "https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png" },
    { id: "oil", name: "純粹油", enName: "Pure Oil", energy: 121, icon: "https://www.serebii.net/pokemonsleep/ingredients/pureoil.png" },
    { id: "potato", name: "窩心洋芋", enName: "Soft Potato", energy: 124, icon: "https://www.serebii.net/pokemonsleep/ingredients/softpotato.png" },
    { id: "herb", name: "火辣香草", enName: "Fiery Herb", energy: 130, icon: "https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png" },
    { id: "corn", name: "萌綠玉米", enName: "Greengrass Corn", energy: 140, icon: "https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png" },
    { id: "cacao", name: "放鬆可可", enName: "Soothing Cacao", energy: 151, icon: "https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png" },
    { id: "coffee", name: "醒腦咖啡豆", enName: "Rousing Coffee", energy: 153, icon: "https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png" },
    { id: "glossyavocado", name: "嫩亮酪梨", enName: "Glossy Avocado", energy: 162, icon: "https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png" },
    { id: "mushroom", name: "品鮮蘑菇", enName: "Tasty Mushroom", energy: 167, icon: "https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png" },
    { id: "leek", name: "粗枝大蔥", enName: "Large Leek", energy: 185, icon: "https://www.serebii.net/pokemonsleep/ingredients/largeleek.png" },
    { id: "pumpkin", name: "沉甸甸南瓜", enName: "Plump Pumpkin", energy: 250, icon: "https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png" },
    { id: "tail", name: "美味尾巴", enName: "Slowpoke Tail", energy: 342, icon: "https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png" }
  ];

  // --- 5. Lv.60 視覺橫向天梯座標圖資料庫 (Image 2 實體化 - Coordinate Ladder Data) ---
  const LV60_COORDINATE_LADDER_DATA = (function () {
    if (typeof window !== 'undefined' && (window.LV60_COORDINATE_LADDER_DATA || window.__LADDER_DATA__)) {
      return window.LV60_COORDINATE_LADDER_DATA || window.__LADDER_DATA__;
    }
    if (typeof global !== 'undefined' && (global.LV60_COORDINATE_LADDER_DATA || global.__LADDER_DATA__)) {
      return global.LV60_COORDINATE_LADDER_DATA || global.__LADDER_DATA__;
    }
    if (typeof globalThis !== 'undefined' && (globalThis.LV60_COORDINATE_LADDER_DATA || globalThis.__LADDER_DATA__)) {
      return globalThis.LV60_COORDINATE_LADDER_DATA || globalThis.__LADDER_DATA__;
    }
    if (typeof require !== 'undefined') {
      try {
        return require('../data/ladder_data.js');
      } catch (e1) {
        try {
          return require('../../data/ladder_lv60.json');
        } catch (e2) {}
      }
    }
    try {
      const proc = (new Function('return (typeof process !== "undefined" ? process : (this && this.constructor && this.constructor.constructor ? this.constructor.constructor("return process")() : null))'))();
      if (proc) {
        const fsModule = proc.getBuiltinModule ? proc.getBuiltinModule('fs') : (proc.mainModule ? proc.mainModule.require('fs') : null);
        const pathModule = proc.getBuiltinModule ? proc.getBuiltinModule('path') : (proc.mainModule ? proc.mainModule.require('path') : null);
        if (fsModule && pathModule) {
          const ladderPath = pathModule.resolve(proc.cwd(), 'data/ladder_lv60.json');
          if (fsModule.existsSync(ladderPath)) {
            return JSON.parse(fsModule.readFileSync(ladderPath, 'utf8'));
          }
        }
      }
    } catch (e3) {}
    return [];
  })();

  const STORAGE_KEY_WIKI_SUBTAB = 'pksleep_active_wiki_subtab';
  const VALID_WIKI_SUBTABS = ['ingredients', 'skills_ladder', 'ratings', 'skills', 'subskills', 'values', 'islands', 'items'];

  const STORAGE_KEY_SKILLS_CATEGORY = 'pksleep_wiki_skills_category';
  const VALID_SKILLS_CATEGORIES = ['all', 'energy', 'energy_heal', 'ingredient', 'special', 'shards'];

  const STORAGE_KEY_ITEMS_CATEGORY = 'pksleep_wiki_items_category';
  const VALID_ITEMS_CATEGORIES = ['all', 'evolution', 'training', 'biscuit', 'supply'];

  function getSavedWikiSubTab() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.hash) {
        const rawClean = window.location.hash.replace(/^#\/?/, '').split('?')[0];
        const slashIdx = rawClean.indexOf('/');
        const mainPart = slashIdx !== -1 ? rawClean.slice(0, slashIdx) : rawClean.split('_')[0];
        const subPart = slashIdx !== -1 ? rawClean.slice(slashIdx + 1) : (rawClean.includes('_') ? rawClean.slice(rawClean.indexOf('_') + 1) : '');
        if (mainPart === 'wiki' && VALID_WIKI_SUBTABS.includes(subPart)) {
          return subPart;
        }
      }
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        const saved = storage.getItem(STORAGE_KEY_WIKI_SUBTAB);
        if (VALID_WIKI_SUBTABS.includes(saved)) {
          return saved;
        }
      }
    } catch (e) {}
    return 'skills';
  }

  function getSavedSkillsCategory() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        const saved = storage.getItem(STORAGE_KEY_SKILLS_CATEGORY);
        if (VALID_SKILLS_CATEGORIES.includes(saved)) {
          return saved;
        }
      }
    } catch (e) {}
    return 'all';
  }

  function getSavedItemsCategory() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        const saved = storage.getItem(STORAGE_KEY_ITEMS_CATEGORY);
        if (VALID_ITEMS_CATEGORIES.includes(saved)) {
          return saved;
        }
      }
    } catch (e) {}
    return 'all';
  }

  let currentWikiSubTab = getSavedWikiSubTab();
  let currentSkillsCategory = getSavedSkillsCategory();
  let currentItemsCategory = getSavedItemsCategory();
  let currentItemsSearchQuery = '';

  const _wikiChunkPromises = new Map();

  function _isWikiSubtabChunkReady(subTabId) {
    if (subTabId === 'islands') {
      return typeof _wikiCampsDataHydrated === 'undefined' || !!_wikiCampsDataHydrated;
    }
    if (subTabId === 'skills_ladder') {
      return typeof _wikiSkillLadderDataHydrated === 'undefined' || !!_wikiSkillLadderDataHydrated;
    }
    return true;
  }

  function _ensureWikiSubtabChunk(subTabId) {
    if (_isWikiSubtabChunkReady(subTabId)) return Promise.resolve(true);
    const chunks = (typeof window !== 'undefined' && window.__WIKI_LAZY_CHUNKS__) ? window.__WIKI_LAZY_CHUNKS__ : null;
    const urls = chunks && Array.isArray(chunks[subTabId]) ? chunks[subTabId] : null;
    if (!urls || urls.length === 0) return Promise.resolve(true);
    if (_wikiChunkPromises.has(subTabId)) return _wikiChunkPromises.get(subTabId);
    if (typeof window === 'undefined' || !window.DOMUtils || typeof window.DOMUtils.loadScriptOnce !== 'function') {
      return Promise.resolve(false);
    }
    const chain = urls.reduce((acc, u) => acc.then(() => window.DOMUtils.loadScriptOnce(u)), Promise.resolve())
      .then(() => {
        if (!_isWikiSubtabChunkReady(subTabId)) {
          _wikiChunkPromises.delete(subTabId);
          return false;
        }
        return true;
      })
      .catch(() => {
        _wikiChunkPromises.delete(subTabId);
        return false;
      });
    _wikiChunkPromises.set(subTabId, chain);
    return chain;
  }

  // --- 核心互動控制函數 ---
  let _wikiTabIndicator = null;
  let _wikiPager = null;

  function _getWikiOrderedSubtabs() {
    if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
      const btns = document.querySelectorAll('#panel-wiki .wiki-subtab-btn[data-subtab]');
      if (btns && btns.length > 1) {
        const list = [];
        btns.forEach((b) => {
          const id = b.getAttribute('data-subtab');
          if (id && VALID_WIKI_SUBTABS.includes(id) && !list.includes(id)) list.push(id);
        });
        if (list.length > 1) return list;
      }
    }
    return ['ingredients', 'skills_ladder', 'ratings', 'skills', 'subskills', 'values', 'islands', 'items'];
  }

  function _prepareWikiSubpanelForPeek(targetTab) {
    const panel = document.getElementById(`wiki-subpanel-${targetTab}`);
    if (!panel) return;
    const isH5 = !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
    const isPending = (panel.getAttribute && panel.getAttribute('data-wiki-pending') === '1') || !(panel.innerHTML && panel.innerHTML.trim());
    if (!_isWikiSubtabChunkReady(targetTab)) {
      if (!panel.innerHTML || !panel.innerHTML.trim()) {
        const loadingText = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function')
          ? window.I18N.t('pokedex.loading')
          : '載入中...';
        panel.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);">${loadingText}</div>`;
      }
      _ensureWikiSubtabChunk(targetTab).then((ok) => {
        if (!ok) return;
        const curPanel = document.getElementById(`wiki-subpanel-${targetTab}`);
        const wp = document.getElementById('panel-wiki');
        if (curPanel && wp && typeof wp._renderWikiSubpanelBody === 'function') {
          curPanel.innerHTML = wp._renderWikiSubpanelBody(targetTab);
          if (typeof curPanel.removeAttribute === 'function') curPanel.removeAttribute('data-wiki-pending');
          if (targetTab === 'skills_ladder' && typeof bindWikiFloatingFabs === 'function') {
            try { bindWikiFloatingFabs(); } catch (e) {}
          }
          if (targetTab === 'islands') {
            try { placeIslandSceneLayer(true); } catch (e) {}
            if (currentWikiSubTab === 'islands') {
              try { bindIslandSpawnsCoordinator(); } catch (e) {}
            }
          }
          if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
            try { window.I18N.updatePageTranslations(); } catch (e) {}
          }
          if (_wikiPager && typeof _wikiPager.syncFragments === 'function') {
            try { _wikiPager.syncFragments(); } catch (e) {}
          }
          if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.prewarmPaneImages === 'function') {
            try { window.SubtabPager.prewarmPaneImages(curPanel, 48); } catch (e) {}
          }
        }
      }).catch(() => {});
    } else if (isPending) {
      const wp = document.getElementById('panel-wiki');
      if (wp && typeof wp._renderWikiSubpanelBody === 'function') {
        panel.innerHTML = wp._renderWikiSubpanelBody(targetTab);
        if (typeof panel.removeAttribute === 'function') panel.removeAttribute('data-wiki-pending');
        if (targetTab === 'ingredients' && typeof bindWikiFloatingFabs === 'function') {
          try { bindWikiFloatingFabs(); } catch (e) {}
        }
        if (targetTab === 'ratings') {
          try { initCalcCustomSelects(); recalcSleepDays(); } catch (e) {}
        } else if (targetTab === 'items') {
          try { renderFilteredItemsGrid(); } catch (e) {}
        } else if (targetTab === 'islands') {
          try { placeIslandSceneLayer(true); } catch (e) {}
        }
        if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
          try { window.I18N.updatePageTranslations(); } catch (e) {}
        }
        if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.prewarmPaneImages === 'function') {
          try { window.SubtabPager.prewarmPaneImages(panel, 48); } catch (e) {}
        }
      }
    } else if (targetTab === 'islands' && isH5 && !panel.querySelector('.island-scene-layer')) {
      try { placeIslandSceneLayer(true); } catch (e) {}
    } else if (targetTab === 'items') {
      const itemsGrid = document.getElementById('wiki-items-grid');
      if (itemsGrid && (!itemsGrid.children || itemsGrid.children.length === 0)) {
        try { renderFilteredItemsGrid(); } catch (e) {}
      }
    }
  }

  function bindWikiSubtabPager() {
    if (typeof document === 'undefined') return;
    const panelWiki = document.getElementById('panel-wiki');
    if (!panelWiki) return;

    // Toggle scrolled state on #panel-wiki so transparent subnav adopts content bg on active fragment scroll
    if (!panelWiki._wikiScrollBound && typeof panelWiki.addEventListener === 'function') {
      panelWiki._wikiScrollBound = true;
      const syncScrolled = () => {
        if (!panelWiki.classList) return;
        const activeSub = document.getElementById(`wiki-subpanel-${currentWikiSubTab}`);
        const st = activeSub ? (activeSub.scrollTop || 0) : (panelWiki.scrollTop || 0);
        panelWiki.classList.toggle('wiki-scrolled', st > 8);
      };
      panelWiki.addEventListener('scroll', syncScrolled, { passive: true, capture: true });
    }

    if (typeof window === 'undefined' || !window.SubtabPager) return;
    const subnavTabs = panelWiki.querySelector ? panelWiki.querySelector('.wiki-subnav-tabs') : null;
    const stageHost = panelWiki.querySelector ? panelWiki.querySelector('.wiki-main-container') : null;
    if (subnavTabs) {
      _wikiTabIndicator = window.SubtabPager.attachTabIndicator({
        bar: subnavTabs,
        btnSelector: '.wiki-subtab-btn',
        mode: 'pill'
      });
    }
    if (stageHost) {
      const isMobileH5 = !!(document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
      _wikiPager = window.SubtabPager.attachViewPager({
        id: 'wiki',
        gestureHost: panelWiki,
        stageHost: stageHost,
        btnSelector: '.wiki-subtab-btn',
        fillStageBelowSubnav: true,
        keepOffscreenLaidOut: true,
        prewarmAll: false,
        getIndicator: () => _wikiTabIndicator,
        getTabs: _getWikiOrderedSubtabs,
        getCurrentTab: () => currentWikiSubTab,
        getPanel: (tabId) => document.getElementById(`wiki-subpanel-${tabId}`),
        getPeekDisplay: (tabId) => (tabId === 'ingredients' || tabId === 'skills_ladder' || (isMobileH5 && tabId === 'values') ? 'flex' : 'block'),
        getScrollContainer: () => (document.getElementById(`wiki-subpanel-${currentWikiSubTab}`) || panelWiki),
        getClipTop: null,
        stickyHeaderOffset: 38,
        windowStickyOffset: 0,
        preparePanel: (tabId) => _prepareWikiSubpanelForPeek(tabId),
        onDragStart: (fromTab) => {
          if (fromTab === 'islands' && isMobileH5) {
            try { freezeIslandSpawnsPinForDrag(true); } catch (e) {}
          }
        },
        onDragProgress: (progress, fromTab, toTab, isCleanup) => {
          if (isCleanup) {
            if (isMobileH5 && currentWikiSubTab === 'islands') {
              try { freezeIslandSpawnsPinForDrag(false); } catch (e) {}
            }
            if (!isMobileH5) {
              const layer = document.querySelector('#panel-wiki > .island-scene-layer');
              if (layer && layer.style) layer.style.removeProperty('opacity');
              try { placeIslandSceneLayer(); } catch (e) {}
            }
            return;
          }
          if (!isMobileH5 && (toTab === 'islands' || fromTab === 'islands')) {
            try {
              const layer = ensureIslandSceneLayer(panelWiki);
              if (layer) {
                const isl = ISLANDS_DATA.find(i => i.id === currentIslandId) || ISLANDS_DATA[0];
                const src = islandSceneSrc(isl);
                const img = layer.querySelector && layer.querySelector('.island-scene-photo');
                if (img && src && img.getAttribute('src') !== src) img.src = src;
                layer.classList.remove('island-scene-hidden');
                panelWiki.classList.add('has-island-scene');
                const op = toTab === 'islands' ? progress : (1 - progress);
                layer.style.opacity = String(Math.max(0, Math.min(1, op)).toFixed(2));
              }
            } catch (e) {}
          }
        },
        commitTab: (targetTab) => switchWikiSubTab(targetTab, { fromPager: true, preserveScroll: true })
      });
    }
  }

  function _commitWikiSubTabSwitch(targetTab, preserveScroll) {
    currentWikiSubTab = targetTab;

    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_WIKI_SUBTAB, targetTab);
      }
      const nextHash = targetTab === 'skills' ? '#wiki' : '#wiki/' + targetTab;
      if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.isInitialized === 'function' && window.HistoryRouter.isInitialized()) {
        if (typeof window.HistoryRouter.isRestoring !== 'function' || !window.HistoryRouter.isRestoring()) {
          const curRoute = typeof window.HistoryRouter.getCurrentRoute === 'function' ? window.HistoryRouter.getCurrentRoute() : '';
          if (curRoute.startsWith('/wiki') || !curRoute) {
            window.HistoryRouter.navigate(nextHash);
          }
        }
      } else if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
        const curHash = (window.location && window.location.hash) ? window.location.hash.replace(/^#\/?/, '').split('?')[0] : '';
        const mainPart = curHash.split(/[/_]/)[0];
        if (mainPart === 'wiki' || !mainPart) {
          window.history.replaceState(null, '', '#wiki/' + targetTab);
        }
      }
    } catch (e) {}

    const allSubtabBtns = document.querySelectorAll('.wiki-subtab-btn');
    allSubtabBtns.forEach(b => {
      if (b.getAttribute('data-subtab') === targetTab) {
        b.classList.add('active');
        try {
          if (typeof b.scrollIntoView === 'function') {
            b.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
          }
        } catch (e) {}
      } else {
        b.classList.remove('active');
      }
    });

    const allSubpanels = document.querySelectorAll('.wiki-subpanel');
    allSubpanels.forEach(p => {
      p.classList.remove('active');
      const keepLaidOut = !!(_wikiPager && p.id !== `wiki-subpanel-${targetTab}` && p.innerHTML && p.innerHTML.trim() && (!p.getAttribute || p.getAttribute('data-wiki-pending') !== '1'));
      if (!keepLaidOut) {
        p.style.display = 'none';
      }
    });

    const activePanel = document.getElementById(`wiki-subpanel-${targetTab}`);
    if (activePanel) {
      if (activePanel.classList) {
        activePanel.classList.remove('vp-pane-offscreen');
        activePanel.classList.add('active');
      }
      if (typeof activePanel.removeAttribute === 'function') activePanel.removeAttribute('aria-hidden');
      if (activePanel.style) activePanel.style.display = '';
      const isPending = (activePanel.getAttribute && activePanel.getAttribute('data-wiki-pending') === '1') || !(activePanel.innerHTML && activePanel.innerHTML.trim());
      if (!_isWikiSubtabChunkReady(targetTab)) {
        const loadingText = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function')
          ? window.I18N.t('pokedex.loading')
          : '載入中...';
        activePanel.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);">${loadingText}</div>`;
        _ensureWikiSubtabChunk(targetTab).then((ok) => {
          if (!ok) return;
          const curPanel = document.getElementById(`wiki-subpanel-${targetTab}`);
          const wp = document.getElementById('panel-wiki');
          if (curPanel && wp && typeof wp._renderWikiSubpanelBody === 'function') {
            curPanel.innerHTML = wp._renderWikiSubpanelBody(targetTab);
            if (typeof curPanel.removeAttribute === 'function') curPanel.removeAttribute('data-wiki-pending');
            if (targetTab === 'skills_ladder' && typeof bindWikiFloatingFabs === 'function') {
              try { bindWikiFloatingFabs(); } catch (e) {}
            }
            if (targetTab === 'islands') {
              try { placeIslandSceneLayer(true); } catch (e) {}
              if (currentWikiSubTab === 'islands') {
                try { bindIslandSpawnsCoordinator(); } catch (e) {}
              }
            }
            if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
              try { window.I18N.updatePageTranslations(); } catch (e) {}
            }
            if (_wikiPager && typeof _wikiPager.syncFragments === 'function') {
              try { _wikiPager.syncFragments(); } catch (e) {}
            }
          }
        }).catch(() => {});
      } else if (isPending) {
        const wikiPanel = document.getElementById('panel-wiki');
        if (wikiPanel && typeof wikiPanel._renderWikiSubpanelBody === 'function') {
          activePanel.innerHTML = wikiPanel._renderWikiSubpanelBody(targetTab);
          if (typeof activePanel.removeAttribute === 'function') activePanel.removeAttribute('data-wiki-pending');
        }
      }
    }

    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
    const panelWikiEl = document.getElementById('panel-wiki');
    if (panelWikiEl) {
      if (panelWikiEl.classList) {
        const isScrolled = !!(activePanel && (activePanel.scrollTop || 0) > 8);
        if (isScrolled && typeof panelWikiEl.classList.add === 'function') panelWikiEl.classList.add('wiki-scrolled');
        else if (typeof panelWikiEl.classList.remove === 'function') panelWikiEl.classList.remove('wiki-scrolled');
      }
    }
    if (_wikiTabIndicator) {
      _wikiTabIndicator.sync(false);
    }

    const wikiPanel = document.getElementById('panel-wiki');
    const isWikiMainActive = !!(wikiPanel && (
      (wikiPanel.style && wikiPanel.style.display !== 'none' && !wikiPanel.hidden) ||
      (typeof document !== 'undefined' && document.getElementById('tab-wiki') && document.getElementById('tab-wiki').classList && document.getElementById('tab-wiki').classList.contains('active'))
    ));

    if (isMobileH5 && document.body && document.body.classList) {
      if (isWikiMainActive && (targetTab === 'ingredients' || targetTab === 'skills_ladder')) {
        document.body.classList.add('ladder-active');
      } else {
        document.body.classList.remove('ladder-active');
      }
      if (isWikiMainActive && targetTab === 'ingredients') document.body.classList.add('ing-ladder-active');
      else document.body.classList.remove('ing-ladder-active');
      if (isWikiMainActive && targetTab === 'skills_ladder') document.body.classList.add('skill-ladder-active');
      else document.body.classList.remove('skill-ladder-active');
      if (isWikiMainActive && targetTab === 'values') {
        document.body.classList.add('values-active');
      } else {
        document.body.classList.remove('values-active');
      }
    }

    if (typeof window !== 'undefined' && typeof window.updateBackToTopVisibility === 'function') {
      try { window.updateBackToTopVisibility(); } catch (e) {}
    }
    const ladderSidebar = document.getElementById('ladder-filter-sidebar');
    const ladderHandle = document.getElementById('ladder-sidebar-bookmark-handle');
    const ladderBackdrop = document.getElementById('ladder-sidebar-backdrop');

    if (ladderSidebar && ladderSidebar.classList && ladderSidebar.style) {
      if (isWikiMainActive && targetTab === 'ingredients') {
        if (typeof ladderSidebar.style.removeProperty === 'function') ladderSidebar.style.removeProperty('display');
        ladderSidebar.style.display = 'flex';
        const isLadderOpen = typeof window.getSidebarSavedState === 'function' ? window.getSidebarSavedState('pksleep_ladder_sidebar_open', true) : true;
        if (isLadderOpen && !isMobileH5 && window.innerWidth > 1024) {
          ladderSidebar.classList.remove('collapsed');
        } else {
          ladderSidebar.classList.add('collapsed');
          if (ladderBackdrop && ladderBackdrop.classList) ladderBackdrop.classList.remove('active');
        }
      } else {
        ladderSidebar.style.display = 'none';
        ladderSidebar.classList.add('collapsed');
        if (ladderBackdrop && ladderBackdrop.classList) ladderBackdrop.classList.remove('active');
      }
    }

    if (ladderHandle && ladderHandle.classList && ladderHandle.style) {
      if (isMobileH5) {
        const isCollapsed = (ladderSidebar && ladderSidebar.classList) ? ladderSidebar.classList.contains('collapsed') : true;
        ladderHandle.classList.toggle('drawer-open', !isCollapsed);
        if (typeof ladderHandle.style.removeProperty === 'function') {
          ladderHandle.style.removeProperty('display');
          ladderHandle.style.removeProperty('opacity');
          ladderHandle.style.removeProperty('pointer-events');
          ladderHandle.style.removeProperty('visibility');
        }
        if (isWikiMainActive && targetTab === 'ingredients') updateLadderActiveFilterBadge();
      } else if (isWikiMainActive && targetTab === 'ingredients') {
        const isCollapsed = (ladderSidebar && ladderSidebar.classList) ? ladderSidebar.classList.contains('collapsed') : true;
        if (isCollapsed) {
          ladderHandle.classList.remove('drawer-open');
          if (typeof ladderHandle.style.removeProperty === 'function') ladderHandle.style.removeProperty('display');
          ladderHandle.style.display = 'flex';
          ladderHandle.style.opacity = '1';
          ladderHandle.style.pointerEvents = 'auto';
          ladderHandle.style.visibility = 'visible';
        } else {
          ladderHandle.classList.add('drawer-open');
          ladderHandle.style.display = 'none';
          ladderHandle.style.opacity = '0';
          ladderHandle.style.pointerEvents = 'none';
          ladderHandle.style.visibility = 'hidden';
        }
        updateLadderActiveFilterBadge();
      } else {
        ladderHandle.classList.add('drawer-open');
        ladderHandle.style.display = 'none';
        ladderHandle.style.opacity = '0';
        ladderHandle.style.pointerEvents = 'none';
        ladderHandle.style.visibility = 'hidden';
      }
    }

    if (typeof handleSkillLadderSubTabSwitch === 'function') {
      handleSkillLadderSubTabSwitch(targetTab, isWikiMainActive, isMobileH5);
    }

    const ladderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
    if (ladderRecipeFab && ladderRecipeFab.style) {
      if (typeof ladderRecipeFab.style.removeProperty === 'function') {
        ladderRecipeFab.style.removeProperty('display');
      }
      if (isMobileH5) {
        if (isWikiMainActive && targetTab === 'ingredients') {
          updateLadderRecipeFabState();
        } else {
          closeLadderRecipeModal();
        }
      } else if (isWikiMainActive && targetTab === 'ingredients') {
        ladderRecipeFab.style.display = 'flex';
        updateLadderRecipeFabState();
      } else {
        ladderRecipeFab.style.display = 'none';
        closeLadderRecipeModal();
      }
    }

    if (targetTab === 'ratings') {
      try {
        const targetSel = document.getElementById('calc-sleep-target-lv');
        if (!targetSel || !targetSel.dataset || targetSel.dataset.customSelectInit !== '1') {
          initCalcCustomSelects();
        }
        recalcSleepDays();
      } catch (e) {}
    }

    if (targetTab === 'items') {
      try {
        const itemsGrid = document.getElementById('wiki-items-grid');
        if (!itemsGrid || !itemsGrid.children || itemsGrid.children.length === 0) {
          renderFilteredItemsGrid();
        }
      } catch (e) {}
    }

    if (targetTab === 'islands') {
      try {
        const islandsPanel = document.getElementById('wiki-subpanel-islands');
        if (islandsPanel && !islandsPanel.querySelector('.island-nav-strip')) {
          refreshIslandsSubpanel();
        } else {
          placeIslandSceneLayer();
        }
        try { freezeIslandSpawnsPinForDrag(false); } catch (e) {}
        try { bindIslandSpawnsCoordinator(); } catch (e) {}
      } catch (e) {}
    } else {
      if (isMobileH5) {
        try { freezeIslandSpawnsPinForDrag(true); } catch (e) {}
      } else {
        try { releaseIslandSpawnsPin(); } catch (e) {}
      }
      try { placeIslandSceneLayer(); } catch (e) {}
    }

    if (_wikiPager) {
      if (typeof _wikiPager.syncFragments === 'function') _wikiPager.syncFragments();
      if (typeof _wikiPager.prewarm === 'function') _wikiPager.prewarm(35);
    }
  }

  // 1. 切換子分頁 (skills / subskills / ratings / ingredients / values / islands / items)
  function switchWikiSubTab(targetTab, options) {
    if (!targetTab) return;
    if (!VALID_WIKI_SUBTABS.includes(targetTab)) targetTab = 'skills';
    const prevTab = currentWikiSubTab;
    const fromPager = !!(options && options.fromPager);
    const preserveScroll = !!(options && options.preserveScroll);
    if (!_wikiPager) {
      try { bindWikiSubtabPager(); } catch (e) {}
    }

    if (!fromPager && _wikiPager && prevTab && prevTab !== targetTab) {
      _wikiPager.animateTo(prevTab, targetTab, (aborted) => {
        if (!aborted) _commitWikiSubTabSwitch(targetTab, true);
      });
      return;
    }
    if (!fromPager && _wikiPager && typeof _wikiPager.isAnimating === 'function' && _wikiPager.isAnimating()) {
      _wikiPager.cancel();
    }

    _commitWikiSubTabSwitch(targetTab, preserveScroll);
  }

  function openLadderSidebar() {
    toggleLadderSidebar(true);
  }

  function closeLadderSidebar() {
    toggleLadderSidebar(false);
  }

  function toggleLadderSidebar(forceState) {
    const sidebar = getOverlayEl('ladder-filter-sidebar');
    const backdrop = getOverlayEl('ladder-sidebar-backdrop');
    const bookmarkHandle = getOverlayEl('ladder-sidebar-bookmark-handle');
    const ladderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
    if (!sidebar) return;

    const isCurrentlyCollapsed = sidebar.classList.contains('collapsed');
    const shouldCollapse = forceState !== undefined ? !forceState : !isCurrentlyCollapsed;

    if (shouldCollapse) {
      sidebar.classList.add('collapsed');
      if (backdrop) backdrop.classList.remove('active');
      const wikiPanel = document.getElementById('panel-wiki');
      const isWikiMainActive = !!(wikiPanel && wikiPanel.style.display !== 'none' && !wikiPanel.hidden);
      const isIngActive = isWikiMainActive && currentWikiSubTab === 'ingredients';
      if (bookmarkHandle) {
        if (isIngActive) {
          bookmarkHandle.classList.remove('drawer-open');
          bookmarkHandle.setAttribute('aria-expanded', 'false');
          bookmarkHandle.title = window.I18N?.t?.('wiki.ldr_expand_ladder_sidebar') ?? '展開天梯篩選側邊欄';
          if (bookmarkHandle.style && typeof bookmarkHandle.style.removeProperty === 'function') bookmarkHandle.style.removeProperty('display');
          bookmarkHandle.style.opacity = '1';
          bookmarkHandle.style.pointerEvents = 'auto';
          bookmarkHandle.style.display = 'flex';
          bookmarkHandle.style.visibility = 'visible';
        } else {
          bookmarkHandle.classList.add('drawer-open');
          bookmarkHandle.setAttribute('aria-expanded', 'false');
          bookmarkHandle.style.opacity = '0';
          bookmarkHandle.style.pointerEvents = 'none';
          bookmarkHandle.style.display = 'none';
          bookmarkHandle.style.visibility = 'hidden';
        }
      }
      if (ladderRecipeFab && isIngActive) {
        ladderRecipeFab.classList.remove('drawer-open');
        ladderRecipeFab.style.display = 'flex';
      }
      if (typeof window.setSidebarSavedState === 'function') {
        window.setSidebarSavedState('pksleep_ladder_sidebar_open', false);
      }
    } else {
      if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(sidebar);
      sidebar.classList.remove('collapsed');
      sidebar.style.setProperty('display', 'flex', 'important');
      if (backdrop && (isMobileH5 || window.innerWidth <= 1024)) {
        backdrop.classList.add('active');
      }
      if (bookmarkHandle) {
        bookmarkHandle.classList.add('drawer-open');
        bookmarkHandle.setAttribute('aria-expanded', 'true');
        bookmarkHandle.title = window.I18N?.t?.('wiki.ldr_collapse_ladder_sidebar') ?? '收合天梯篩選側邊欄';
        bookmarkHandle.style.opacity = '0';
        bookmarkHandle.style.pointerEvents = 'none';
        bookmarkHandle.style.display = 'none';
        bookmarkHandle.style.visibility = 'hidden';
      }
      if (ladderRecipeFab) {
        ladderRecipeFab.classList.add('drawer-open');
        ladderRecipeFab.style.display = 'none';
      }
      if (typeof window.setSidebarSavedState === 'function') {
        window.setSidebarSavedState('pksleep_ladder_sidebar_open', true);
      }
    }
    if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
  }

  function toggleLadderEnergyHelp(event) {
    if (event) {
      if (typeof event.stopPropagation === 'function') event.stopPropagation();
      if (typeof event.preventDefault === 'function') event.preventDefault();
    }
    const ladderPanel = document.getElementById('wiki-subpanel-ladder') || document.getElementById('panel-wiki') || document;
    const btn = (event && (event.currentTarget || event.target))
      || (ladderPanel && typeof ladderPanel.querySelector === 'function' ? ladderPanel.querySelector('.ladder-formula-help-btn') : (typeof document.querySelector === 'function' ? document.querySelector('.ladder-formula-help-btn') : null));
    const title = window.I18N?.t?.('wiki.ldr_ing_help_title') ?? '天梯基準：Lv.60 滿活力';
    const body = window.I18N?.t?.('wiki.ldr_ing_help_body') ?? '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算單日產能。';

    if (window.PokemonApp && typeof window.PokemonApp.toggleGlobalTooltip === 'function') {
      if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
      window.PokemonApp.toggleGlobalTooltip(btn, title, body);
    } else {
      const popover = document.getElementById('ladder-energy-help-popover');
      if (!popover) return;
      const isVisible = popover.style.display === 'block';
      popover.style.display = isVisible ? 'none' : 'block';
      if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = !isVisible;
    }
  }

  function closeLadderEnergyHelp(event) {
    if (event && typeof event.stopPropagation === 'function') {
      event.stopPropagation();
    }
    if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
    if (window.PokemonApp && typeof window.PokemonApp.hideGlobalTooltip === 'function') {
      window.PokemonApp.hideGlobalTooltip();
    }
    const popover = document.getElementById('ladder-energy-help-popover');
    if (popover) popover.style.display = 'none';
  }

  function getCurrentSubTab() {
    return currentWikiSubTab;
  }

  // 2. 篩選技能類型 (all / energy / energy_heal / ingredient / special / shards)
  function filterWikiSkills(category) {
    if (!category) return;
    if (!VALID_SKILLS_CATEGORIES.includes(category)) category = 'all';
    currentSkillsCategory = category;

    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_SKILLS_CATEGORY, category);
      }
    } catch (e) {}

    const skillsPanel = document.getElementById('wiki-subpanel-skills') || document.getElementById('panel-wiki') || document;
    const allPills = (typeof skillsPanel.querySelectorAll === 'function') ? skillsPanel.querySelectorAll('[data-skill-cat]') : document.querySelectorAll('[data-skill-cat]');
    allPills.forEach(b => {
      if (b.getAttribute('data-skill-cat') === category) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    const allCards = (typeof skillsPanel.querySelectorAll === 'function') ? skillsPanel.querySelectorAll('.wiki-skill-card') : document.querySelectorAll('.wiki-skill-card');
    allCards.forEach(card => {
      const cardCat = card.getAttribute('data-category');
      if (category === 'all' || cardCat === category) {
        card.style.setProperty('display', 'flex', 'important');
      } else {
        card.style.setProperty('display', 'none', 'important');
      }
    });
  }

  // 3. 篩選食材天梯 (all / tail / apple / ...)
  function filterWikiIngredients(ingId) {
    if (!ingId) return;

    const ladderPanel = document.getElementById('wiki-subpanel-ladder') || document.getElementById('panel-wiki') || document;
    const ladderSidebar = document.getElementById('ladder-filter-sidebar') || ladderPanel;
    const allPills = (typeof ladderSidebar.querySelectorAll === 'function') ? ladderSidebar.querySelectorAll('[data-ing-filter]') : document.querySelectorAll('[data-ing-filter]');
    allPills.forEach(b => {
      if (b.getAttribute('data-ing-filter') === ingId) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    const allLadderCards = (typeof ladderPanel.querySelectorAll === 'function') ? ladderPanel.querySelectorAll('.ladder-card, .ladder-track-row') : document.querySelectorAll('.ladder-card, .ladder-track-row');
    allLadderCards.forEach(card => {
      const cardIng = card.getAttribute('data-ladder-ing');
      if (ingId === 'all' || cardIng === ingId) {
        card.style.setProperty('display', card.classList.contains('ladder-track-row') ? 'flex' : 'block', 'important');
      } else {
        card.style.setProperty('display', 'none', 'important');
      }
    });
  }

  const TOP_RECIPES_FOR_INGREDIENTS = {
    apple: { name: '電光香料可樂', name_en: 'Zing Zap Spiced Cola', need: 35, type: '甜點', type_en: 'Dessert', energy: 17494, icon: 'https://www.serebii.net/pokemonsleep/meals/zingzapspicedcola.png', secondary: '蘋果酸優格沙拉 (28)', secondary_en: 'Apple Acid Yogurt-Dressed Salad (28)' },
    milk: { name: '茂盛焗烤酪梨', name_en: 'Overgrow Avocado Gratin', need: 41, type: '咖哩', type_en: 'Curry', energy: 24802, icon: 'https://www.serebii.net/pokemonsleep/meals/overgrowavocadogratin.png', secondary: '土王閃電泡芙 (26)', secondary_en: 'Clodsire Eclair (26)' },
    soybeans: { name: '覺醒力量濃湯', name_en: 'Hidden Power Perk-Up Stew', need: 28, type: '咖哩', type_en: 'Curry', energy: 19061, icon: 'https://www.serebii.net/pokemonsleep/meals/hiddenpowerperk-upstew.png', secondary: '忍者咖哩 (24)', secondary_en: 'Ninja Curry (24)' },
    honey: { name: '採蜜巧克力格子鬆餅', name_en: 'Honey Gather Chocolate Waffles', need: 38, type: '甜點', type_en: 'Dessert', energy: 25484, icon: 'https://www.serebii.net/pokemonsleep/meals/honeygatherchocolatewaffles.png', secondary: '心跳加速鬼面鬆餅 (32)', secondary_en: 'Scary Face Pancakes (32)' },
    sausage: { name: '不服輸咖啡沙拉', name_en: 'Defiant Coffee-Dressed Salad', need: 28, type: '沙拉', type_en: 'Salad', energy: 20218, icon: 'https://www.serebii.net/pokemonsleep/meals/defiantcoffee-dressedsalad.png', secondary: '居合斬壽喜燒咖哩 (26)', secondary_en: 'Cut Sukiyaki Curry (26)' },
    ginger: { name: '彈跳咖哩烏龍麵', name_en: 'Bounce Curry Udon', need: 39, type: '咖哩', type_en: 'Curry', energy: 25539, icon: 'https://www.serebii.net/pokemonsleep/meals/bouncecurryudon.png', secondary: '打草結沙拉捲 (36)', secondary_en: 'Grass Knot Salad Wrap (36)' },
    tomato: { name: '打草結沙拉捲', name_en: 'Grass Knot Salad Wrap', need: 33, type: '沙拉', type_en: 'Salad', energy: 26350, icon: 'https://www.serebii.net/pokemonsleep/meals/grassknotsaladwrap.png', secondary: '心跳加速鬼面鬆餅 (29)', secondary_en: 'Scary Face Pancakes (29)' },
    egg: { name: '蘋果酸優格沙拉', name_en: 'Apple Acid Yogurt-Dressed Salad', need: 35, type: '沙拉', type_en: 'Salad', energy: 19293, icon: 'https://www.serebii.net/pokemonsleep/meals/appleacidyogurt-dressedsalad.png', secondary: '美味尾巴蛋糕捲 (33)', secondary_en: 'Slowpoke Tail Roll Cake (33)' },
    oil: { name: '茂盛焗烤酪梨', name_en: 'Overgrow Avocado Gratin', need: 32, type: '咖哩', type_en: 'Curry', energy: 24802, icon: 'https://www.serebii.net/pokemonsleep/meals/overgrowavocadogratin.png', secondary: '採蜜巧克力格子鬆餅 (28)', secondary_en: 'Honey Gather Chocolate Waffles (28)' },
    potato: { name: '大塊滿滿熱水沙拉', name_en: 'Scald Chunky Salad', need: 30, type: '沙拉', type_en: 'Salad', energy: 25356, icon: 'https://www.serebii.net/pokemonsleep/meals/scaldchunkysalad.png', secondary: '不服輸咖啡沙拉 (22)', secondary_en: 'Defiant Coffee-Dressed Salad (22)' },
    herb: { name: '重踏酪梨醬脆片', name_en: 'Bulldoze Guacamole and Chips', need: 30, type: '沙拉', type_en: 'Salad', energy: 25162, icon: 'https://www.serebii.net/pokemonsleep/meals/bulldozeguacamoleandchips.png', secondary: '煉獄玉米乾咖哩 (27)', secondary_en: 'Inferno Corn Keema Curry (27)' },
    corn: { name: '採蜜巧克力格子鬆餅', name_en: 'Honey Gather Chocolate Waffles', need: 28, type: '甜點', type_en: 'Dessert', energy: 25484, icon: 'https://www.serebii.net/pokemonsleep/meals/honeygatherchocolatewaffles.png', secondary: '重踏酪梨醬脆片 (25)', secondary_en: 'Bulldoze Guacamole and Chips (25)' },
    cacao: { name: '土王閃電泡芙', name_en: 'Clodsire Eclair', need: 30, type: '甜點', type_en: 'Dessert', energy: 20885, icon: 'https://www.serebii.net/pokemonsleep/meals/clodsireeclair.png', secondary: '花之禮馬卡龍 (25)', secondary_en: 'Flower Gift Macarons (25)' },
    coffee: { name: '不服輸咖啡沙拉', name_en: 'Defiant Coffee-Dressed Salad', need: 28, type: '沙拉', type_en: 'Salad', energy: 20218, icon: 'https://www.serebii.net/pokemonsleep/meals/defiantcoffee-dressedsalad.png', secondary: '土王閃電泡芙 (24)', secondary_en: 'Clodsire Eclair (24)' },
    glossyavocado: { name: '重踏酪梨醬脆片', name_en: 'Bulldoze Guacamole and Chips', need: 28, type: '沙拉', type_en: 'Salad', energy: 25162, icon: 'https://www.serebii.net/pokemonsleep/meals/bulldozeguacamoleandchips.png', secondary: '打草結沙拉捲 (22)', secondary_en: 'Grass Knot Salad Wrap (22)' },
    mushroom: { name: '彈跳咖哩烏龍麵', name_en: 'Bounce Curry Udon', need: 31, type: '咖哩', type_en: 'Curry', energy: 25539, icon: 'https://www.serebii.net/pokemonsleep/meals/bouncecurryudon.png', secondary: '大塊滿滿熱水沙拉 (27)', secondary_en: 'Scald Chunky Salad (27)' },
    leek: { name: '居合斬壽喜燒咖哩', name_en: 'Cut Sukiyaki Curry', need: 27, type: '咖哩', type_en: 'Curry', energy: 20655, icon: 'https://www.serebii.net/pokemonsleep/meals/cutsukiyakicurry.png', secondary: '電光香料可樂 (20)', secondary_en: 'Zing Zap Spiced Cola (20)' },
    pumpkin: { name: '大塊滿滿熱水沙拉', name_en: 'Scald Chunky Salad', need: 20, type: '沙拉', type_en: 'Salad', energy: 25356, icon: 'https://www.serebii.net/pokemonsleep/meals/scaldchunkysalad.png', secondary: '心跳加速鬼面鬆餅 (18)', secondary_en: 'Scary Face Pancakes (18)' },
    snackablenuts: { name: '打草結沙拉捲', name_en: 'Grass Knot Salad Wrap', need: 30, type: '沙拉', type_en: 'Salad', energy: 26350, icon: 'https://www.serebii.net/pokemonsleep/meals/grassknotsaladwrap.png', secondary: '美味尾巴蛋糕捲 (26)', secondary_en: 'Slowpoke Tail Roll Cake (26)' },
    tail: { name: '美味尾巴蛋糕捲', name_en: 'Slowpoke Tail Roll Cake', need: 10, type: '甜點', type_en: 'Dessert', energy: 19846, icon: 'https://www.serebii.net/pokemonsleep/meals/slowpoketailrollcake.png', secondary: '呆呆獸尾巴的胡椒沙拉 (10)', secondary_en: 'Slowpoke Tail Pepper Salad (10)' }
  };

  // 食材天梯各分類前 10 高基礎能量之頂級大菜 (離線備援靜態資料，咖哩、沙拉、甜點三大類各 10 種)
  const TOP_RECIPES_BY_CATEGORY = {
    curry: [
      { name_cn: '彈跳咖哩烏龍麵', name_en: 'Bounce Curry Udon', category: '咖哩', pot_size: 112, base_energy: 25539, icon: 'https://www.serebii.net/pokemonsleep/meals/bouncecurryudon.png', ingredients: [{ name: '暖暖薑', count: 39, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }, { name: '品鮮蘑菇', count: 31, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }, { name: '火辣香草', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }, { name: '豆製肉', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }] },
      { name_cn: '茂盛焗烤酪梨', name_en: 'Overgrow Avocado Gratin', category: '咖哩', pot_size: 115, base_energy: 24802, icon: 'https://www.serebii.net/pokemonsleep/meals/overgrowavocadogratin.png', ingredients: [{ name: '嫩亮酪梨', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' }, { name: '窩心洋芋', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }, { name: '哞哞鮮奶', count: 41, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }, { name: '純粹油', count: 32, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }] },
      { name_cn: '居合斬壽喜燒咖哩', name_en: 'Cut Sukiyaki Curry', category: '咖哩', pot_size: 101, base_energy: 20655, icon: 'https://www.serebii.net/pokemonsleep/meals/cutsukiyakicurry.png', ingredients: [{ name: '粗枝大蔥', count: 27, icon: 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png' }, { name: '豆製肉', count: 26, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }, { name: '甜甜蜜', count: 26, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' }, { name: '特選蛋', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }] },
      { name_cn: '覺醒力量濃湯', name_en: 'Hidden Power Perk-Up Stew', category: '咖哩', pot_size: 92, base_energy: 19061, icon: 'https://www.serebii.net/pokemonsleep/meals/hiddenpowerperk-upstew.png', ingredients: [{ name: '萌綠大豆', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }, { name: '好眠番茄', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }, { name: '品鮮蘑菇', count: 23, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }, { name: '醒腦咖啡豆', count: 16, icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' }] },
      { name_cn: '扮演南瓜精濃湯', name_en: 'Role Play Pumpkaboo Stew', category: '咖哩', pot_size: 69, base_energy: 15621, icon: 'https://www.serebii.net/pokemonsleep/meals/roleplaypumpkaboostew.png', ingredients: [{ name: '沉甸甸南瓜', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png' }, { name: '豆製肉', count: 16, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }, { name: '窩心洋芋', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }, { name: '品鮮蘑菇', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }] },
      { name_cn: '煉獄玉米乾咖哩', name_en: 'Inferno Corn Keema Curry', category: '咖哩', pot_size: 77, base_energy: 13690, icon: 'https://www.serebii.net/pokemonsleep/meals/infernocornkeemacurry.png', ingredients: [{ name: '火辣香草', count: 27, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }, { name: '豆製肉', count: 24, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }, { name: '萌綠玉米', count: 14, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '暖暖薑', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }] },
      { name_cn: '萌綠咖哩麵包', name_en: 'Greengrass Curry Bun', category: '咖哩', pot_size: 63, base_energy: 10945, icon: 'https://www.serebii.net/pokemonsleep/meals/greengrasscurrybun.png', ingredients: [{ name: '暖暖薑', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }, { name: '火辣香草', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }, { name: '萌綠大豆', count: 8, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }, { name: '純粹油', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }] },
      { name_cn: '忍者咖哩', name_en: 'Ninja Curry', category: '咖哩', pot_size: 50, base_energy: 9445, icon: 'https://www.serebii.net/pokemonsleep/meals/ninjacurry.png', ingredients: [{ name: '萌綠大豆', count: 24, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }, { name: '豆製肉', count: 9, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }, { name: '粗枝大蔥', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png' }, { name: '品鮮蘑菇', count: 5, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }] },
      { name_cn: '絕對睡眠奶油咖哩', name_en: 'Dream Eater Butter Curry', category: '咖哩', pot_size: 55, base_energy: 9010, icon: 'https://www.serebii.net/pokemonsleep/meals/dreameaterbuttercurry.png', ingredients: [{ name: '窩心洋芋', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }, { name: '好眠番茄', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }, { name: '放鬆可可', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png' }, { name: '哞哞鮮奶', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }] },
      { name_cn: '種子炸彈烤餅咖哩', name_en: 'Seed Bomb Naan and Curry', category: '咖哩', pot_size: 39, base_energy: 7950, icon: 'https://www.serebii.net/pokemonsleep/meals/seedbombnaanandcurry.png', ingredients: [{ name: '一口堅果', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png' }, { name: '沉甸甸南瓜', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png' }, { name: '萌綠玉米', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }] }
    ],
    salad: [
      { name_cn: '打草結沙拉捲', name_en: 'Grass Knot Salad Wrap', category: '沙拉', pot_size: 121, base_energy: 26350, icon: 'https://www.serebii.net/pokemonsleep/meals/grassknotsaladwrap.png', ingredients: [{ name: '一口堅果', count: 30, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png' }, { name: '嫩亮酪梨', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' }, { name: '暖暖薑', count: 36, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }, { name: '好眠番茄', count: 33, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }] },
      { name_cn: '大塊滿滿熱水沙拉', name_en: 'Scald Chunky Salad', category: '沙拉', pot_size: 95, base_energy: 25356, icon: 'https://www.serebii.net/pokemonsleep/meals/scaldchunkysalad.png', ingredients: [{ name: '沉甸甸南瓜', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png' }, { name: '窩心洋芋', count: 30, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }, { name: '萌綠玉米', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '品鮮蘑菇', count: 27, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }] },
      { name_cn: '重踏酪梨醬脆片', name_en: 'Bulldoze Guacamole and Chips', category: '沙拉', pot_size: 105, base_energy: 25162, icon: 'https://www.serebii.net/pokemonsleep/meals/bulldozeguacamoleandchips.png', ingredients: [{ name: '嫩亮酪梨', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' }, { name: '萌綠玉米', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '火辣香草', count: 30, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }, { name: '萌綠大豆', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }] },
      { name_cn: '不服輸咖啡沙拉', name_en: 'Defiant Coffee-Dressed Salad', category: '沙拉', pot_size: 100, base_energy: 20218, icon: 'https://www.serebii.net/pokemonsleep/meals/defiantcoffee-dressedsalad.png', ingredients: [{ name: '醒腦咖啡豆', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' }, { name: '豆製肉', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }, { name: '純粹油', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }, { name: '窩心洋芋', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }] },
      { name_cn: '蘋果酸優格沙拉', name_en: 'Apple Acid Yogurt-Dressed Salad', category: '沙拉', pot_size: 104, base_energy: 19293, icon: 'https://www.serebii.net/pokemonsleep/meals/appleacidyogurt-dressedsalad.png', ingredients: [{ name: '特選蛋', count: 35, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }, { name: '特選蘋果', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png' }, { name: '好眠番茄', count: 23, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }, { name: '哞哞鮮奶', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }] },
      { name_cn: '落英繽紛含羞草蛋沙拉', name_en: 'Petal Blizzard Layered Salad', category: '沙拉', pot_size: 69, base_energy: 11811, icon: 'https://www.serebii.net/pokemonsleep/meals/petalblizzardlayeredsalad.png', ingredients: [{ name: '特選蛋', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }, { name: '純粹油', count: 17, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }, { name: '窩心洋芋', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }, { name: '豆製肉', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }] },
      { name_cn: '忍者沙拉', name_en: 'Ninja Salad', category: '沙拉', pot_size: 57, base_energy: 11659, icon: 'https://www.serebii.net/pokemonsleep/meals/ninjasalad.png', ingredients: [{ name: '粗枝大蔥', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png' }, { name: '萌綠大豆', count: 19, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }, { name: '品鮮蘑菇', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' }, { name: '暖暖薑', count: 11, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }] },
      { name_cn: '萌綠沙拉', name_en: 'Greengrass Salad', category: '沙拉', pot_size: 62, base_energy: 11393, icon: 'https://www.serebii.net/pokemonsleep/meals/greengrasssalad.png', ingredients: [{ name: '純粹油', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }, { name: '萌綠玉米', count: 17, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '好眠番茄', count: 14, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }, { name: '窩心洋芋', count: 9, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' }] },
      { name_cn: '十字切碎丁沙拉', name_en: 'Cross Chop Salad', category: '沙拉', pot_size: 56, base_energy: 8755, icon: 'https://www.serebii.net/pokemonsleep/meals/crosschopsalad.png', ingredients: [{ name: '特選蛋', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }, { name: '豆製肉', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' }, { name: '萌綠玉米', count: 11, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '好眠番茄', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }] },
      { name_cn: '呆呆獸尾巴的胡椒沙拉', name_en: 'Slowpoke Tail Pepper Salad', category: '沙拉', pot_size: 35, base_energy: 8169, icon: 'https://www.serebii.net/pokemonsleep/meals/slowpoketailpeppersalad.png', ingredients: [{ name: '美味尾巴', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png' }, { name: '火辣香草', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }, { name: '純粹油', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }] }
    ],
    dessert: [
      { name_cn: '採蜜巧克力格子鬆餅', name_en: 'Honey Gather Chocolate Waffles', category: '甜點', pot_size: 115, base_energy: 25484, icon: 'https://www.serebii.net/pokemonsleep/meals/honeygatherchocolatewaffles.png', ingredients: [{ name: '甜甜蜜', count: 38, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' }, { name: '萌綠玉米', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '純粹油', count: 28, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }, { name: '放鬆可可', count: 21, icon: 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png' }] },
      { name_cn: '心跳加速鬼面鬆餅', name_en: 'Scary Face Pancakes', category: '甜點', pot_size: 103, base_energy: 24354, icon: 'https://www.serebii.net/pokemonsleep/meals/scaryfacepancakes.png', ingredients: [{ name: '沉甸甸南瓜', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png' }, { name: '特選蛋', count: 24, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }, { name: '甜甜蜜', count: 32, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' }, { name: '好眠番茄', count: 29, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }] },
      { name_cn: '土王閃電泡芙', name_en: 'Clodsire Eclair', category: '甜點', pot_size: 102, base_energy: 20885, icon: 'https://www.serebii.net/pokemonsleep/meals/clodsireeclair.png', ingredients: [{ name: '放鬆可可', count: 30, icon: 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png' }, { name: '哞哞鮮奶', count: 26, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }, { name: '醒腦咖啡豆', count: 24, icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' }, { name: '甜甜蜜', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' }] },
      { name_cn: '美味尾巴蛋糕捲', name_en: 'Slowpoke Tail Roll Cake', category: '甜點', pot_size: 91, base_energy: 19846, icon: 'https://www.serebii.net/pokemonsleep/meals/slowpoketailrollcake.png', ingredients: [{ name: '一口堅果', count: 26, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png' }, { name: '美味尾巴', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png' }, { name: '萌綠大豆', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }, { name: '特選蛋', count: 33, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }] },
      { name_cn: '電光香料可樂', name_en: 'Zing Zap Spiced Cola', category: '甜點', pot_size: 87, base_energy: 17494, icon: 'https://www.serebii.net/pokemonsleep/meals/zingzapspicedcola.png', ingredients: [{ name: '特選蘋果', count: 35, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png' }, { name: '暖暖薑', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }, { name: '粗枝大蔥', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png' }, { name: '醒腦咖啡豆', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' }] },
      { name_cn: '花之禮馬卡龍', name_en: 'Flower Gift Macarons', category: '甜點', pot_size: 77, base_energy: 13834, icon: 'https://www.serebii.net/pokemonsleep/meals/flowergiftmacarons.png', ingredients: [{ name: '放鬆可可', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png' }, { name: '特選蛋', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }, { name: '甜甜蜜', count: 17, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' }, { name: '哞哞鮮奶', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }] },
      { name_cn: '茶會玉米司康', name_en: 'Teatime Corn Scones', category: '甜點', pot_size: 67, base_energy: 10925, icon: 'https://www.serebii.net/pokemonsleep/meals/teatimecornscones.png', ingredients: [{ name: '特選蘋果', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png' }, { name: '暖暖薑', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }, { name: '萌綠玉米', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '哞哞鮮奶', count: 9, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }] },
      { name_cn: '青草攪拌器冰沙', name_en: 'Leaf Tornado Smoothie', category: '甜點', pot_size: 48, base_energy: 8165, icon: 'https://www.serebii.net/pokemonsleep/meals/leaftornadosmoothie.png', ingredients: [{ name: '嫩亮酪梨', count: 18, icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' }, { name: '好眠番茄', count: 16, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }, { name: '哞哞鮮奶', count: 14, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }] },
      { name_cn: '胖丁百匯布丁', name_en: "Jigglypuff's Fruity Flan", category: '甜點', pot_size: 55, base_energy: 7594, icon: "https://www.serebii.net/pokemonsleep/meals/jigglypuff'sfruityflan.png", ingredients: [{ name: '甜甜蜜', count: 20, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' }, { name: '特選蛋', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }, { name: '哞哞鮮奶', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }, { name: '特選蘋果', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png' }] },
      { name_cn: '破格玉米香提拉米蘇', name_en: 'Mold Breaker Corn Tiramisu', category: '甜點', pot_size: 40, base_energy: 7125, icon: 'https://www.serebii.net/pokemonsleep/meals/moldbreakercorntiramisu.png', ingredients: [{ name: '醒腦咖啡豆', count: 14, icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' }, { name: '萌綠玉米', count: 14, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' }, { name: '哞哞鮮奶', count: 12, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' }] }
    ]
  };

  const FALLBACK_TOP_RECIPES_BY_CATEGORY = {
    curry: TOP_RECIPES_BY_CATEGORY.curry.map(r => Object.freeze({ ...r, ingredients: (r.ingredients || []).map(i => Object.freeze({ ...i })) })),
    salad: TOP_RECIPES_BY_CATEGORY.salad.map(r => Object.freeze({ ...r, ingredients: (r.ingredients || []).map(i => Object.freeze({ ...i })) })),
    dessert: TOP_RECIPES_BY_CATEGORY.dessert.map(r => Object.freeze({ ...r, ingredients: (r.ingredients || []).map(i => Object.freeze({ ...i })) }))
  };

  const TAIL_FEATURED_RECIPES = [
    { name_cn: '炙燒尾肉咖哩', name_en: 'Grilled Tail Curry', category: '咖哩', pot_size: 33, base_energy: 7483, icon: 'https://www.serebii.net/pokemonsleep/meals/grilledtailcurry.png', ingredients: [{ name: '美味尾巴', count: 8, icon: 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png' }, { name: '火辣香草', count: 25, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }] },
    { name_cn: '呆呆獸尾巴的胡椒沙拉', name_en: 'Slowpoke Tail Pepper Salad', category: '沙拉', pot_size: 35, base_energy: 8169, icon: 'https://www.serebii.net/pokemonsleep/meals/slowpoketailpeppersalad.png', ingredients: [{ name: '美味尾巴', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png' }, { name: '火辣香草', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' }, { name: '純粹油', count: 15, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' }] },
    { name_cn: '打草結沙拉捲', name_en: 'Grass Knot Salad Wrap', category: '沙拉', pot_size: 121, base_energy: 26350, icon: 'https://www.serebii.net/pokemonsleep/meals/grassknotsaladwrap.png', ingredients: [{ name: '一口堅果', count: 30, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png' }, { name: '嫩亮酪梨', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' }, { name: '暖暖薑', count: 36, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' }, { name: '好眠番茄', count: 33, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' }] },
    { name_cn: '美味尾巴蛋糕捲', name_en: 'Slowpoke Tail Roll Cake', category: '甜點', pot_size: 91, base_energy: 19846, icon: 'https://www.serebii.net/pokemonsleep/meals/slowpoketailrollcake.png', ingredients: [{ name: '一口堅果', count: 26, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png' }, { name: '美味尾巴', count: 10, icon: 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png' }, { name: '萌綠大豆', count: 22, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' }, { name: '特選蛋', count: 33, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' }] }
  ];


  const ALL_TOP_CATEGORY_RECIPES = [];
  const _seenTopCategoryRecipes = new Set();
  for (const r of [...TOP_RECIPES_BY_CATEGORY.curry, ...TOP_RECIPES_BY_CATEGORY.salad, ...TOP_RECIPES_BY_CATEGORY.dessert, ...TAIL_FEATURED_RECIPES]) {
    if (r && r.name_cn && !_seenTopCategoryRecipes.has(r.name_cn)) {
      _seenTopCategoryRecipes.add(r.name_cn);
      ALL_TOP_CATEGORY_RECIPES.push(r);
    }
  }

  if (typeof window !== 'undefined') {
    window.ALL_TOP_CATEGORY_RECIPES = ALL_TOP_CATEGORY_RECIPES;
  }

  // 3.0 食材天梯榜即時副技能與性格補正開關、跨軌道搜尋/三維度篩選狀態
  let isLadderIngM = false;
  let isLadderIngS = false;
  let isLadderSpeedM = false;
  let isLadderSpeedS = false;
  let isLadderSkillM = false;
  let isLadderSkillS = false;
  let ladderNatureIng = false;
  let ladderNatureSpeed = false;
  let ladderNatureSkill = false;
  let ladderNature = 'NONE'; // 'NONE' | 'ING' | 'SPEED' | 'SKILL' | 'MIXED'
  let ladderSearchQuery = '';
  let ladderSupplyFilter = 'ALL'; // 'ALL' | 'TOP' | 'MEALS_3' | 'MEALS_2'
  let ladderRecipeFilter = 'ALL'; // 'ALL' | 'AAA' | 'ABB' | 'AXX'
  let ladderSpecialtyFilter = 'ALL'; // 'ALL' | 'INGREDIENT' | 'BERRY' | 'SKILL'
  let ladderSortOrder = 'ENERGY_ASC'; // 'ENERGY_ASC' | 'ENERGY_DESC' | 'YIELD_DESC' | 'DEMAND_DESC'
  let ladderViewMode = 'coordinate'; // 'coordinate' | 'list'
  let ladderTop15Only = true; // 預設開啟前 15 名排行（有效降低 DOM 節點並消除行動端卡頓）
  let isLadderSkillDrawExpected = false; // 食材精選S 技能期望值加成開關
  try {
    if (typeof localStorage !== 'undefined') {
      isLadderSkillDrawExpected = localStorage.getItem('pksleep_ladder_skill_draw') === 'true';
    }
  } catch (e) {}

  function toggleLadderTop15(enabled) {
    ladderTop15Only = enabled !== undefined ? !!enabled : !ladderTop15Only;
    const switchInput = document.getElementById('ladder-top15-switch');
    if (switchInput) switchInput.checked = ladderTop15Only;
    refreshCoordinateLadder();
  }

  function getLadderTop15Only() {
    return ladderTop15Only;
  }

  function toggleLadderSkillDrawExpected(enabled) {
    isLadderSkillDrawExpected = enabled !== undefined ? !!enabled : !isLadderSkillDrawExpected;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_ladder_skill_draw', String(isLadderSkillDrawExpected));
      }
    } catch (e) {}
    const toggleInput = document.getElementById('ladder-skill-draw-toggle');
    if (toggleInput) toggleInput.checked = isLadderSkillDrawExpected;
    refreshCoordinateLadder();
  }

  function getLadderSkillDrawExpected() {
    return isLadderSkillDrawExpected;
  }

  // 食材精選S 專屬寶可夢主技能期望值加成 (主技能最高等級 Lv.7, 每次 18 顆; 全部專長以 1.0 倍發動機率為基準, 技能機率M/S與性格▲由篩選器另行疊加)
  // 排除暴擊、大成功與碎片，依候選食材池等機率 1/K 均分推導之日獲取期望值
  const INGREDIENT_DRAW_SKILL_EXPECTATIONS = {
    '穿山王': {
      bonus: 18,
      ingredients: ['沉甸甸南瓜', '吉利蛋南瓜', '南瓜', '萌綠玉米', '玉米', '窩心洋芋', '洋芋', 'Plump Pumpkin', 'Greengrass Corn', 'Soft Potato', 'pumpkin', 'corn', 'potato']
    },
    'Sandslash': {
      bonus: 18,
      ingredients: ['沉甸甸南瓜', '吉利蛋南瓜', '南瓜', '萌綠玉米', '玉米', '窩心洋芋', '洋芋', 'Plump Pumpkin', 'Greengrass Corn', 'Soft Potato', 'pumpkin', 'corn', 'potato']
    },
    '烏鴉頭頭': {
      bonus: 18,
      ingredients: ['醒腦咖啡豆', '醒晨咖啡', '咖啡', '萌綠大豆', '大豆', '豆製肉', '美味蘑菇', '蘑菇', 'Rousing Coffee', 'Greengrass Soybeans', 'Bean Sausage', 'Tasty Mushroom', 'coffee', 'soy', 'soybeans', 'meat', 'sausage', 'beansausage', 'mushroom']
    },
    'Honchkrow': {
      bonus: 18,
      ingredients: ['醒腦咖啡豆', '醒晨咖啡', '咖啡', '萌綠大豆', '大豆', '豆製肉', '美味蘑菇', '蘑菇', 'Rousing Coffee', 'Greengrass Soybeans', 'Bean Sausage', 'Tasty Mushroom', 'coffee', 'soy', 'soybeans', 'meat', 'sausage', 'beansausage', 'mushroom']
    },
    '岩殿居蟹': {
      bonus: 23,
      ingredients: ['嫩亮酪梨', '酪梨', '窩心洋芋', '洋芋', '純粹油', '純油', 'Glossy Avocado', 'Soft Potato', 'Pure Oil', 'avocado', 'glossyavocado', 'potato', 'oil']
    },
    'Crustle': {
      bonus: 23,
      ingredients: ['嫩亮酪梨', '酪梨', '窩心洋芋', '洋芋', '純粹油', '純油', 'Glossy Avocado', 'Soft Potato', 'Pure Oil', 'avocado', 'glossyavocado', 'potato', 'oil']
    },
    '摔角鷹人': {
      bonus: 25,
      ingredients: ['火辣香草', '透心涼香草', '香草', '暖暖薑', '豆製肉', 'Fiery Herb', 'Warming Ginger', 'Bean Sausage', 'herb', 'ginger', 'meat', 'sausage', 'beansausage']
    },
    'Hawlucha': {
      bonus: 25,
      ingredients: ['火辣香草', '透心涼香草', '香草', '暖暖薑', '豆製肉', 'Fiery Herb', 'Warming Ginger', 'Bean Sausage', 'herb', 'ginger', 'meat', 'sausage', 'beansausage']
    },
    '蝶結萌虻': {
      bonus: 13,
      ingredients: ['甜甜蜜', '蜜糖', '蜂蜜', '純粹油', '純油', '萌綠玉米', '玉米', 'Honey', 'Pure Oil', 'Greengrass Corn', 'honey', 'oil', 'corn']
    },
    'Ribombee': {
      bonus: 13,
      ingredients: ['甜甜蜜', '蜜糖', '蜂蜜', '純粹油', '純油', '萌綠玉米', '玉米', 'Honey', 'Pure Oil', 'Greengrass Corn', 'honey', 'oil', 'corn']
    },
    '大嘴娃': {
      bonus: 10,
      ingredients: ['窩心洋芋', '洋芋', '純粹油', '純油', '萌綠玉米', '玉米', '好眠番茄', '番茄', 'Soft Potato', 'Pure Oil', 'Greengrass Corn', 'Snoozy Tomato', 'potato', 'oil', 'corn', 'tomato']
    },
    'Mawile': {
      bonus: 10,
      ingredients: ['窩心洋芋', '洋芋', '純粹油', '純油', '萌綠玉米', '玉米', '好眠番茄', '番茄', 'Soft Potato', 'Pure Oil', 'Greengrass Corn', 'Snoozy Tomato', 'potato', 'oil', 'corn', 'tomato']
    }
  };

  function getPokemonSkillDrawBonus(pkmName, ingId, ingName) {
    if (!isLadderSkillDrawExpected) return 0;
    if (!pkmName) return 0;
    const cleanName = pkmName.trim();
    const entry = INGREDIENT_DRAW_SKILL_EXPECTATIONS[cleanName];
    if (!entry) return 0;
    const lowerIngId = ingId ? ingId.toLowerCase().trim() : '';
    const cleanIngName = ingName ? ingName.trim() : '';
    const matched = entry.ingredients.some(target => {
      const lowerTarget = target.toLowerCase();
      return target === cleanIngName || lowerTarget === lowerIngId || target === ingId;
    });
    const bonus = matched ? entry.bonus : 0;
    if (!bonus) return 0;
    return Math.round(bonus * getLadderSkillTriggerMultiplier());
  }

  const ING_SELECT_SKILL_NAMES = new Set([
    '食材精選S', '食材精選', '超幸運', '怪力鉗',
    'Ingredient Draw S', 'Super Luck', 'Hyper Cutter'
  ]);

  const ING_SELECT_POKEMON_FALLBACK = new Set([
    '穿山鼠', '穿山王', '黑暗鴉', '烏鴉頭頭', '大嘴娃',
    '石居蟹', '岩殿居蟹', '摔角鷹人', '萌虻', '蝶結萌虻',
    'Sandshrew', 'Sandslash', 'Murkrow', 'Honchkrow', 'Mawile',
    'Dwebble', 'Crustle', 'Hawlucha', 'Cutiefly', 'Ribombee'
  ]);

  function hasPokemonIngSelectSkill(pkmName) {
    if (!pkmName) return false;
    const cleanName = String(pkmName).trim();
    const baseName = cleanName.replace(/（.*）|\(.*\)/g, '').trim();
    if (typeof window !== 'undefined') {
      const liveArr = (Array.isArray(window.POKEMON_DATA) && window.POKEMON_DATA.length > 0 && window.POKEMON_DATA)
        || (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0 && window.PokemonApp.allPokemons)
        || (Array.isArray(window.allPokemons) && window.allPokemons.length > 0 && window.allPokemons)
        || null;
      if (liveArr) {
        const idx = _getWikiPkmIndex(liveArr);
        const match = idx['cn:' + cleanName] || idx['cn:' + baseName] || idx['en:' + cleanName] || idx['en:' + cleanName.toLowerCase()];
        if (match && match.main_skill) {
          return ING_SELECT_SKILL_NAMES.has(String(match.main_skill).trim());
        }
      }
    }
    return ING_SELECT_POKEMON_FALLBACK.has(cleanName) || ING_SELECT_POKEMON_FALLBACK.has(baseName);
  }

  // 3.0.0 食材天梯相同產量配方動態合併核心 (Dynamic Recipe Wildcard Merger)
  function mergeRecipeCodes(recipeList) {
    if (!recipeList || recipeList.length === 0) return 'AAA';
    if (recipeList.length === 1) return recipeList[0];
    const res = [];
    for (let col = 0; col < 3; col++) {
      const chars = new Set(recipeList.map(r => (r && r[col]) || 'A'));
      if (chars.size === 1) {
        res.push([...chars][0]);
      } else {
        res.push('X');
      }
    }
    return res.join('');
  }

  function matchesLadderRecipeFilter(v, filter) {
    if (!filter || filter === 'ALL') return true;
    const recipe = typeof v === 'string' ? v : (v.recipe || '');
    const origRecipes = (typeof v === 'object' && v.origRecipes) ? v.origRecipes : [recipe];
    if (filter === 'AAA') {
      return recipe === 'AAA' || origRecipes.includes('AAA');
    }
    if (filter === 'ABB') {
      return recipe === 'ABB' || origRecipes.includes('ABB');
    }
    if (filter === 'AXX') {
      return recipe !== 'AAA' && recipe !== 'ABB';
    }
    return recipe === filter || origRecipes.includes(filter);
  }

  const POKEMON_SPECIALTY_MAP = {
    "妙蛙種子": "食材", "妙蛙草": "食材", "妙蛙花": "食材", "小火龍": "食材", "火恐龍": "食材", "噴火龍": "食材",
    "傑尼龜": "食材", "卡咪龜": "食材", "水箭龜": "食材", "綠毛蟲": "樹果", "鐵甲蛹": "樹果", "巴大蝶": "樹果",
    "小拉達": "樹果", "拉達": "樹果", "阿柏蛇": "樹果", "阿柏怪": "樹果", "皮丘": "樹果", "皮卡丘": "樹果",
    "皮卡丘（萬聖節）": "樹果", "皮卡丘（佳節）": "技能", "皮卡丘（節日）": "技能", "皮卡丘（船長）": "樹果", "皮卡丘（戴著紅帽子）": "樹果",
    "雷丘": "樹果", "穿山鼠": "技能", "穿山王": "技能", "皮寶寶": "樹果", "皮皮": "樹果", "皮可西": "樹果",
    "六尾": "樹果", "六尾（阿羅拉的樣子）": "樹果", "九尾": "樹果", "九尾（阿羅拉的樣子）": "樹果",
    "寶寶丁": "技能", "胖丁": "技能", "胖可丁": "技能", "地鼠": "食材", "三地鼠": "食材", "喵喵": "技能", "貓老大": "技能",
    "可達鴨": "技能", "哥達鴨": "技能", "猴怪": "樹果", "火爆猴": "樹果", "卡蒂狗": "技能", "卡蒂狗（洗翠的樣子）": "技能", "風速狗": "技能", "風速狗（洗翠的樣子）": "技能",
    "喇叭芽": "食材", "口呆花": "食材", "大食花": "食材", "小拳石": "食材", "隆隆石": "食材", "隆隆岩": "食材",
    "呆呆獸": "技能", "呆殼獸": "技能", "呆呆王": "技能", "小磁怪": "技能", "三合一磁怪": "技能", "自爆磁怪": "技能",
    "大蔥鴨": "食材", "嘟嘟": "樹果", "嘟嘟利": "樹果", "鬼斯": "食材", "鬼斯通": "食材", "耿鬼": "食材",
    "大岩蛇": "樹果", "大鋼蛇": "樹果", "大綱蛇": "樹果", "卡拉卡拉": "樹果", "嘎啦嘎啦": "樹果", "小福蛋": "食材", "吉利蛋": "食材", "幸福蛋": "食材",
    "袋獸": "食材", "魔尼尼": "食材", "魔牆人偶": "食材", "凱羅斯": "食材", "大甲": "食材", "百變怪": "食材",
    "伊布": "技能", "伊布（佳節）": "樹果", "伊布（萬聖節）": "技能", "伊布家族": "技能", "伊布家族（8種進化）": "技能", "水伊布": "技能", "雷伊布": "技能", "火伊布": "技能",
    "太陽伊布": "技能", "月亮伊布": "技能", "葉伊布": "技能", "冰伊布": "技能", "仙子伊布": "技能",
    "迷你龍": "食材", "哈克龍": "食材", "快龍": "食材", "超夢": "技能", "夢幻": "全部",
    "菊草葉": "樹果", "月桂葉": "樹果", "大竺葵": "樹果", "火球鼠": "樹果", "火岩鼠": "樹果", "火爆獸": "樹果",
    "小鋸鱷": "樹果", "藍鱷": "樹果", "大力鱷": "樹果", "波克比": "技能", "波克基古": "技能", "波克基斯": "技能",
    "天然雀": "樹果", "天然鳥": "樹果", "咩利羊": "技能", "茸茸羊": "技能", "電龍": "技能",
    "盆才怪": "技能", "樹才怪": "技能", "胡說樹": "技能",
    "烏波": "食材", "烏波（帕底亞的樣子）": "食材", "沼王": "食材", "土王": "食材",
    "黑暗鴉": "技能", "烏鴉頭頭": "技能", "小果然": "技能", "果然翁": "技能", "壺壺": "技能",
    "赫拉克羅斯": "技能", "狃拉": "樹果", "瑪狃拉": "樹果", "信使鳥": "食材", "戴魯比": "樹果", "黑魯加": "樹果",
    "雷公": "技能", "炎帝": "技能", "水君": "技能", "幼基拉斯": "食材", "沙基拉斯": "食材", "班基拉斯": "食材",
    "木守宮": "技能", "森林蜥蜴": "技能", "蜥蜴王": "技能", "火稚雞": "樹果", "力壯雞": "樹果", "火焰雞": "樹果",
    "水躍魚": "樹果", "沼躍魚": "樹果", "巨沼怪": "樹果",
    "拉魯拉絲": "技能", "奇魯莉安": "技能", "奇鲁莉安": "技能", "沙奈朵": "技能", "艾路雷朵": "技能",
    "懶人獺": "樹果", "過動猿": "樹果", "請假王": "樹果", "勾魂眼": "技能",
    "大嘴娃": "食材", "可可多拉": "食材", "可多拉": "食材", "波士可多拉": "食材",
    "正電拍拍": "技能", "負電拍拍": "技能", "溶食獸": "技能", "吞食獸": "技能",
    "大顎蟻": "食材", "超音波幼蟲": "食材", "沙漠蜻蜓": "食材",
    "青綿鳥": "樹果", "七夕青鳥": "樹果", "怨影娃娃": "樹果", "詛咒娃娃": "樹果", "阿勃梭魯": "食材",
    "海豹球": "樹果", "海豹球（佳節）": "技能", "海魔獅": "樹果", "帝牙海獅": "樹果",
    "寶貝龍": "樹果", "甲殼龍": "樹果", "暴飛龍": "樹果", "拉帝亞斯": "技能", "拉帝歐斯": "技能",
    "草苗龜": "技能", "樹林龜": "技能", "土台龜": "技能",
    "小火焰猴": "技能", "猛火猴": "技能", "烈焰猴": "技能",
    "波加曼": "樹果", "波皇子": "樹果", "帝王拿波": "樹果",
    "小貓怪": "食材", "勒克貓": "食材", "倫琴貓": "食材",
    "飄飄球": "技能", "隨風球": "技能", "花岩怪": "食材",
    "利歐路": "技能", "利歐路（佳節）": "技能", "路卡利歐": "技能", "不良蛙": "食材", "毒骷蛙": "食材",
    "雪笠怪": "食材", "暴雪王": "食材", "雪吞蟲": "技能", "雪絨蛾": "技能", "雪绒蛾": "技能", "克雷色利亞": "技能", "達克萊伊": "全部",
    "食夢夢": "樹果", "夢夢蝕": "樹果", "石居蟹": "技能", "岩殿居蟹": "技能",
    "毛頭小鷹": "技能", "勇士雄鷹": "技能", "寶寶暴龍": "樹果", "怪顎龍": "樹果",
    "摔角鷹人": "技能", "咚咚鼠": "技能",
    "南瓜精": "食材", "南瓜怪人": "食材", "嗡蝠": "技能", "音波龍": "技能",
    "強顎雞母蟲": "食材", "蟲電寶": "食材", "鍬農炮蟲": "食材",
    "萌虻": "食材", "蝶結萌虻": "食材", "童偶熊": "食材", "穿著熊": "食材", "花療環環": "食材",
    "托戈德瑪爾": "技能", "謎擬Ｑ": "技能", "老翁龍": "食材", "古月鳥": "食材",
    "毒電嬰": "技能", "顫弦蠑螈": "技能", "顫弦蠑螈（高調的樣子）": "技能", "顫弦蠑螈（低調的樣子）": "技能",
    "新葉喵": "食材", "蒂蕾喵": "食材", "魔幻假面喵": "食材",
    "呆火鱷": "食材", "炙燙鱷": "食材", "骨紋巨聲鱷": "食材",
    "潤水鴨": "食材", "湧躍鴨": "食材", "狂歡浪舞鴨": "食材",
    "布撥": "技能", "布土撥": "技能", "巴布土撥": "技能",
    "小鍛匠": "樹果", "巧鍛匠": "樹果", "巨鍛匠": "樹果",
    "走鯨": "食材", "浩大鯨": "食材", "白海獅": "樹果", "巨鉗蟹": "食材", "巨鉗螳螂": "食材",
    "快泳蛙": "樹果", "胡地": "技能", "怪力": "食材", "臭臭泥": "技能",
    "哎呀球菇": "食材", "敗露球菇": "食材",
    "木棉球": "食材", "風妖精": "食材",
    "夢妖": "技能", "夢妖魔": "技能",
    "南瓜精 (小顆種)": "食材", "南瓜精 (中顆種)": "食材", "南瓜精 (大顆種)": "食材", "南瓜精 (巨顆種)": "食材",
    "南瓜精（小顆種）": "食材", "南瓜精（中顆種）": "食材", "南瓜精（大顆種）": "食材", "南瓜精（巨顆種）": "食材",
    "南瓜怪人 (小顆種)": "食材", "南瓜怪人 (中顆種)": "食材", "南瓜怪人 (大顆種)": "食材", "南瓜怪人 (巨顆種)": "食材",
    "南瓜怪人（小顆種）": "食材", "南瓜怪人（中顆種）": "食材", "南瓜怪人（大顆種）": "食材", "南瓜怪人（巨顆種）": "食材"
  };

  let _wikiPkmIdxArr = null;
  let _wikiPkmIdxLen = -1;
  let _wikiPkmIdxMap = null;
  let _ladderSpecCache = Object.create(null);
  let _ladderSpecCachePkmLen = -1;

  function _getWikiPkmIndex(overrideArr) {
    const arr = overrideArr || (typeof window !== 'undefined' && (
      (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0)
        ? window.PokemonApp.allPokemons
        : (Array.isArray(window.allPokemons) && window.allPokemons.length > 0
          ? window.allPokemons
          : (Array.isArray(window.POKEMON_DATA) ? window.POKEMON_DATA : []))
    )) || [];
    if (_wikiPkmIdxMap && _wikiPkmIdxArr === arr && _wikiPkmIdxLen === arr.length) {
      return _wikiPkmIdxMap;
    }
    const map = Object.create(null);
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (!p) continue;
      if (p.id != null) {
        map['id:' + p.id] = p;
        map['no:' + String(p.id).padStart(3, '0')] = p;
      }
      if (p.formatted_no) {
        map['no:' + p.formatted_no] = p;
        map['id:' + p.formatted_no] = p;
      }
      if (p.name_cn) {
        map['cn:' + p.name_cn] = p;
        const normCn = p.name_cn.replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）');
        map['cn:' + normCn] = p;
        const halfCn = p.name_cn.replace(/（/g, ' (').replace(/）/g, ')');
        map['cn:' + halfCn] = p;
      }
      if (p.name && typeof p.name === 'string') {
        map['cn:' + p.name] = p;
        const normName = p.name.replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）');
        map['cn:' + normName] = p;
      }
      if (p.name_en) {
        map['en:' + p.name_en] = p;
        map['en:' + p.name_en.toLowerCase()] = p;
      }
    }
    const p710 = map['id:710'];
    if (p710) {
      map['cn:南瓜精'] = p710;
      map['en:pumpkaboo'] = p710;
    }
    const p711 = map['id:711'];
    if (p711) {
      map['cn:南瓜怪人'] = p711;
      map['en:gourgeist'] = p711;
    }
    const p208 = map['id:208'];
    if (p208) {
      map['cn:大鋼蛇'] = p208;
      map['cn:大鋼蛇'] = p208;
    }
    const p281 = map['id:281'];
    if (p281) {
      map['cn:奇魯莉安'] = p281;
      map['cn:奇魯莉安'] = p281;
    }
    const p7006 = map['id:7006'];
    if (p7006) {
      map['en:Vulpix(Alolan)'] = p7006;
      map['en:alolan vulpix'] = p7006;
    }
    const p7007 = map['id:7007'];
    if (p7007) {
      map['en:Ninetales(Alolan)'] = p7007;
      map['en:alolan ninetales'] = p7007;
    }
    const p7054 = map['id:7054'];
    if (p7054) {
      map['en:Wooper(Paldean)'] = p7054;
      map['en:paldean wooper'] = p7054;
    }
    const p849 = map['id:849'];
    if (p849) {
      map['en:Toxtricity Amped Form'] = p849;
      map['en:toxtricity amped form'] = p849;
    }
    const p8001 = map['id:8001'];
    if (p8001) {
      map['en:Toxtricity Low Key Form'] = p8001;
      map['en:toxtricity low key form'] = p8001;
    }
    _wikiPkmIdxArr = arr;
    _wikiPkmIdxLen = arr.length;
    _wikiPkmIdxMap = map;
    return map;
  }

  function getPokemonLadderSpecialty(pkmName) {
    if (!pkmName) return '食材';
    const livePkmArr = (typeof window !== 'undefined')
      ? ((Array.isArray(window.POKEMON_DATA) && window.POKEMON_DATA.length > 0 && window.POKEMON_DATA)
        || (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0 && window.PokemonApp.allPokemons)
        || (Array.isArray(window.allPokemons) && window.allPokemons.length > 0 && window.allPokemons)
        || null)
      : null;
    const pkmDataLen = livePkmArr ? livePkmArr.length : 0;
    if (pkmDataLen !== _ladderSpecCachePkmLen) {
      _ladderSpecCache = Object.create(null);
      _ladderSpecCachePkmLen = pkmDataLen;
    }
    const cached = _ladderSpecCache[pkmName];
    if (cached !== undefined) return cached;

    const clean = pkmName.replace(/（.*）|\(.*\)/g, '').trim();
    let res = '食材';
    // 1. 若全域寶可夢資料庫（window.POKEMON_DATA / allPokemons）已載入，優先使用官方資料集
    if (pkmDataLen > 0) {
      const idx = _getWikiPkmIndex(livePkmArr);
      const match = idx['cn:' + pkmName] || idx['cn:' + clean] || idx['cn:' + pkmName.replace('大鋼蛇', '大鋼蛇')] || idx['cn:' + pkmName.replace('大鋼蛇', '大鋼蛇')] || idx['en:' + pkmName];
      if (match && match.specialty) {
        _ladderSpecCache[pkmName] = match.specialty;
        return match.specialty;
      }
    }
    // 2. 本地字典速查
    if (POKEMON_SPECIALTY_MAP[pkmName]) res = POKEMON_SPECIALTY_MAP[pkmName];
    else if (POKEMON_SPECIALTY_MAP[clean]) res = POKEMON_SPECIALTY_MAP[clean];
    else if (clean === '大鋼蛇' || clean === '大鋼蛇') res = '樹果';
    _ladderSpecCache[pkmName] = res;
    return res;
  }

  // =========================================================================
  // 動態食材天梯建構引擎 (Dynamic Lv.60 Ingredient Ladder Builder)
  // -------------------------------------------------------------------------
  // 單一真相來源：直接從 data/data.json (allPokemons) 與 recipes.json 即時推算
  // Lv.60 滿活力 (0.45x) 全食材日產量天梯，支援：
  //   1. 24h 滿活力統一公式 (86400 / (Math.max(600, round(interval * 0.882)) * 0.45) * ingRate)
  //   2. 2000h 睡飽飽獎章自動偵測 (剩餘1階 -12% / 剩餘2階 -25%)，嚴格超越最終進化者自動入榜
  //   3. Slot A (AAA/ABA/AAX/ABX)、Slot B (ABB/AAB/ABX)、Slot C (XXC) 自動展開與去重
  //   4. 同 ID 同圖示體型自動合併 (如南瓜怪人四種體型取最高產代表)，保留不同圖示形態
  //   5. 最終進化開關 (預設開啟，含 2000h 獎章特例) + 稀有食材 (<2 最終進化) 自動補入未進化保底
  //   6. 未來第 21 種以上新食材自動建軌並從 recipes.json 自動挑選最高能量代表料理
  // =========================================================================

  let ladderFinalOnly = true;
  let _dynamicLadderCache = { key: '', data: null };
  let _dynamicRecipeCache = { len: -1, ref: null, map: Object.create(null) };

  const CANONICAL_INGREDIENT_META = [
    { id: 'apple', name: '特選蘋果', enName: 'Fancy Apple', energy: 90, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png' },
    { id: 'milk', name: '哞哞鮮奶', enName: 'Moomoo Milk', energy: 98, icon: 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png' },
    { id: 'soybeans', name: '萌綠大豆', enName: 'Greengrass Soybeans', energy: 100, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png' },
    { id: 'honey', name: '甜甜蜜', enName: 'Honey', energy: 101, icon: 'https://www.serebii.net/pokemonsleep/ingredients/honey.png' },
    { id: 'sausage', name: '豆製肉', enName: 'Bean Sausage', energy: 103, icon: 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png' },
    { id: 'ginger', name: '暖暖薑', enName: 'Warming Ginger', energy: 109, icon: 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png' },
    { id: 'tomato', name: '好眠番茄', enName: 'Snoozy Tomato', energy: 110, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png' },
    { id: 'snackablenuts', name: '一口堅果', enName: 'Snackable Nuts', energy: 112, icon: 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png' },
    { id: 'egg', name: '特選蛋', enName: 'Fancy Egg', energy: 115, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png' },
    { id: 'oil', name: '純粹油', enName: 'Pure Oil', energy: 121, icon: 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png' },
    { id: 'potato', name: '窩心洋芋', enName: 'Soft Potato', energy: 124, icon: 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png' },
    { id: 'herb', name: '火辣香草', enName: 'Fiery Herb', energy: 130, icon: 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png' },
    { id: 'corn', name: '萌綠玉米', enName: 'Greengrass Corn', energy: 140, icon: 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png' },
    { id: 'cacao', name: '放鬆可可', enName: 'Soothing Cacao', energy: 151, icon: 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png' },
    { id: 'coffee', name: '醒腦咖啡豆', enName: 'Rousing Coffee', energy: 153, icon: 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png' },
    { id: 'glossyavocado', name: '嫩亮酪梨', enName: 'Glossy Avocado', energy: 162, icon: 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png' },
    { id: 'mushroom', name: '品鮮蘑菇', enName: 'Tasty Mushroom', energy: 167, icon: 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png' },
    { id: 'leek', name: '粗枝大蔥', enName: 'Large Leek', energy: 185, icon: 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png' },
    { id: 'pumpkin', name: '沉甸甸南瓜', enName: 'Plump Pumpkin', energy: 250, icon: 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png' },
    { id: 'tail', name: '美味尾巴', enName: 'Slowpoke Tail', energy: 342, icon: 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png' }
  ];

  function _parseLadderIntervalSec(raw) {
    if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return raw;
    if (!raw) return 0;
    const parts = String(raw).trim().split(':').map(n => parseInt(n, 10));
    if (parts.some(n => isNaN(n))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] || 0;
  }

  function _parseLadderIngRate(raw) {
    if (raw === undefined || raw === null || raw === '') return 0;
    if (typeof raw === 'number') {
      if (!Number.isFinite(raw) || raw <= 0) return 0;
      return raw <= 1 ? raw : raw / 100;
    }
    const str = String(raw).trim();
    const num = parseFloat(str.replace('%', ''));
    if (!Number.isFinite(num) || num <= 0) return 0;
    return (str.includes('%') || num > 1) ? (num / 100) : num;
  }

  function _normalizeIconStem(url) {
    if (!url) return '';
    const clean = String(url).split('?')[0].split('#')[0];
    const parts = clean.split('/');
    return (parts[parts.length - 1] || '').toLowerCase();
  }

  function _deriveNewIngredientId(name, iconUrl, usedIds) {
    let base = '';
    const stem = _normalizeIconStem(iconUrl).replace(/\.(png|jpg|jpeg|webp|svg)$/i, '');
    if (stem && /^[a-z0-9_-]+$/.test(stem)) {
      base = stem.replace(/[^a-z0-9_]/g, '');
    }
    if (!base) {
      base = String(name || 'ingredient').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'custom_ing';
    }
    let id = base;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = base + '_' + suffix;
      suffix++;
    }
    return id;
  }

  function _normalizeLadderSpecialty(raw) {
    const s = String(raw || '').trim();
    if (!s) return '食材';
    if (s.includes('全部') || s.includes('全能') || s === 'All' || s === 'All-Rounder') return '全部';
    if (s.includes('樹果') || s === 'Berries' || s === 'Berry') return '樹果';
    if (s.includes('技能') || s === 'Skills' || s === 'Skill') return '技能';
    if (s.includes('食材') || s === 'Ingredients' || s === 'Ingredient') return '食材';
    return s;
  }

  function isPokemonFinalEvoForLadder(p) {
    if (!p) return false;
    const v = p.is_final;
    return v === '〇' || v === true || v === 'true' || v === 'O' || v === 1;
  }

  function _calcLadderIngHelps(p, ribbonSpeedDiscount) {
    if (!p) return 0;
    const baseIntervalSec = _parseLadderIntervalSec(p.interval || p.help_interval || p.frequency);
    const ingRate = _parseLadderIngRate(p.ingredient_rate || p.ingredientRate);
    if (baseIntervalSec <= 0 || ingRate <= 0) return 0;
    const disc = ribbonSpeedDiscount || 0;
    const effectiveSec = Math.max(600, Math.round(baseIntervalSec * 0.882 * (1 - disc)));
    const idealSec = effectiveSec * 0.45;
    return (86400 / idealSec) * ingRate;
  }

  function _buildLadderEvolutionContext(list) {
    const isCostumeSingleId = (idStr) => {
      const n = parseInt(idStr, 10);
      return n >= 9001 && n <= 9099;
    };
    const byId = new Map();
    const byCn = new Map();
    const clean = [];
    const cleanIdxByKey = new Map();

    list.forEach(p => {
      if (!p) return;
      const idStr = String(p.id || '');
      const cn = p.name_cn || p.name || '';
      if (idStr && !byId.has(idStr)) byId.set(idStr, p);
      if (cn && !byCn.has(cn)) byCn.set(cn, p);
      if (!isCostumeSingleId(idStr)) {
        const key = `${idStr}|${cn}`;
        if (!cleanIdxByKey.has(key)) cleanIdxByKey.set(key, clean.length);
        clean.push(p);
      }
    });

    const PAIR_FAMILIES = [
      ['37', '38'],
      ['7006', '7007'],
      ['58', '59'],
      ['7045', '7046'],
      ['7013', '7014'],
      ['194', '195'],
      ['7054', '980']
    ];
    const PAIR_MAP = new Map();
    PAIR_FAMILIES.forEach(pair => {
      PAIR_MAP.set(pair[0], pair);
      PAIR_MAP.set(pair[1], pair);
    });

    const BRANCH_FAMILIES = [
      [['133'], ['134', '135', '136', '196', '197', '470', '471', '700']],
      [['79'], ['80', '199']],
      [['280'], ['281'], ['282', '475']],
      [['848'], ['849', '8001']],
      // Cross-generation non-adjacent evolution lines (order-independent under National Dex sorting)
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
    const BRANCH_MAP = new Map();
    BRANCH_FAMILIES.forEach(stagesIds => {
      stagesIds.forEach(st => st.forEach(id => BRANCH_MAP.set(id, stagesIds)));
    });

    function getFamilyStages(p) {
      if (!p) return [];
      const idStr = String(p.id || '');
      const cn = p.name_cn || p.name || '';
      if (isCostumeSingleId(idStr)) return [[p]];

      if (PAIR_MAP.has(idStr)) {
        const pair = PAIR_MAP.get(idStr);
        return pair.map(id => byId.get(id)).filter(Boolean).map(x => [x]);
      }

      if (BRANCH_MAP.has(idStr)) {
        return BRANCH_MAP.get(idStr)
          .map(st => st.map(id => byId.get(id)).filter(Boolean))
          .filter(st => st.length > 0);
      }

      if (cn.startsWith('南瓜精') || cn.startsWith('南瓜怪人')) {
        const m = cn.match(/\((.+?)\)/);
        const suffix = m ? ' (' + m[1] + ')' : '';
        const s1 = byCn.get('南瓜精' + suffix);
        const s2 = byCn.get('南瓜怪人' + suffix);
        return (s1 && s2) ? [[s1], [s2]] : [[p]];
      }

      const key = `${idStr}|${cn}`;
      const idx = cleanIdxByKey.has(key) ? cleanIdxByKey.get(key) : -1;
      if (idx === -1) return [[p]];
      if (!p.evo_req && isPokemonFinalEvoForLadder(p)) return [[p]];

      let start = idx;
      while (start > 0 && clean[start].evo_req) start--;
      const stages = [[clean[start]]];
      let cur = start + 1;
      while (cur < clean.length && clean[cur].evo_req) {
        stages.push([clean[cur]]);
        if (isPokemonFinalEvoForLadder(clean[cur])) break;
        cur++;
      }
      return stages;
    }

    function evaluateRibbon2000h(p) {
      if (!p || isPokemonFinalEvoForLadder(p)) return null;
      const specStr = String(p.specialty || '').trim();
      if (!specStr.includes('食材') && specStr !== 'Ingredients' && specStr !== 'Ingredient') return null;
      const stages = getFamilyStages(p);
      if (stages.length < 2) return null;
      const idStr = String(p.id || '');
      const cn = p.name_cn || p.name || '';
      const stageIdx = stages.findIndex(st => st.some(n => String(n.id || '') === idStr && (n.name_cn || n.name || '') === cn));
      if (stageIdx < 0) return null;
      const remEvos = stages.length - 1 - stageIdx;
      if (remEvos !== 1 && remEvos !== 2) return null;

      const finalStage = stages[stages.length - 1].filter(f => isPokemonFinalEvoForLadder(f));
      if (finalStage.length === 0) return null;
      let maxFinalIngHelps = 0;
      finalStage.forEach(f => {
        const fh = _calcLadderIngHelps(f, 0);
        if (fh > maxFinalIngHelps) maxFinalIngHelps = fh;
      });
      if (maxFinalIngHelps <= 0) return null;

      const ribbonSpeedDiscount = remEvos === 2 ? 0.25 : 0.12;
      const ribbonSpeedPct = remEvos === 2 ? 25 : 12;
      const ribbonIngHelps = _calcLadderIngHelps(p, ribbonSpeedDiscount);
      if (ribbonIngHelps > maxFinalIngHelps) {
        return {
          isRibbon2000h: true,
          ribbonHours: 2000,
          ribbonSpeedPct: ribbonSpeedPct,
          ribbonSpeedDiscount: ribbonSpeedDiscount,
          ingHelpsPerDay: ribbonIngHelps
        };
      }
      return null;
    }

    return { evaluateRibbon2000h };
  }

  function _getLivePokemonSourceForLadder() {
    if (typeof window !== 'undefined') {
      if (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0) {
        return window.PokemonApp.allPokemons;
      }
      if (Array.isArray(window.allPokemons) && window.allPokemons.length > 0) {
        return window.allPokemons;
      }
      if (Array.isArray(window.POKEMON_DATA) && window.POKEMON_DATA.length > 0) {
        return window.POKEMON_DATA;
      }
    }
    return null;
  }

  function _getLiveRecipesSourceForLadder() {
    if (typeof window !== 'undefined') {
      if (Array.isArray(window.allRecipes) && window.allRecipes.length > 0) return window.allRecipes;
      if (Array.isArray(window.__RECIPES_CACHE__) && window.__RECIPES_CACHE__.length > 0) return window.__RECIPES_CACHE__;
    }
    try {
      const ls = (typeof window !== 'undefined' && window.localStorage)
        ? window.localStorage
        : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (ls && typeof ls.getItem === 'function') {
        const raw = ls.getItem('pksleep_cache_recipes_json');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      }
    } catch (e) {}
    return [];
  }

  function _categoryToEn(cat) {
    if (cat === '咖哩' || cat === 'Curry') return 'Curry';
    if (cat === '沙拉' || cat === 'Salad') return 'Salad';
    if (cat === '甜點' || cat === 'Dessert') return 'Dessert';
    return cat || 'Dish';
  }

  function getDynamicTopRecipeForIngredient(ingId, ingName, recipesOverride) {
    const staticMap = (typeof TOP_RECIPES_FOR_INGREDIENTS !== 'undefined' && TOP_RECIPES_FOR_INGREDIENTS) ? TOP_RECIPES_FOR_INGREDIENTS : {};
    const recipes = Array.isArray(recipesOverride) ? recipesOverride : _getLiveRecipesSourceForLadder();
    const metaById = ingId ? CANONICAL_INGREDIENT_META.find(m => m.id === ingId) : null;
    const resolvedName = ingName || (metaById && metaById.name) || '';
    const altCnName = (metaById && metaById.name) || '';
    const altEnName = (metaById && metaById.enName) || '';

    const fallback = (ingId && staticMap[ingId])
      ? staticMap[ingId]
      : { name: '高階料理', name_en: 'High Tier Dish', need: 20, type: '料理', type_en: 'Dish', energy: 0, icon: '', secondary: '' };

    if (!recipes || !recipes.length || (!resolvedName && !ingId)) {
      return fallback;
    }

    if (!recipesOverride && (_dynamicRecipeCache.len !== recipes.length || _dynamicRecipeCache.ref !== recipes)) {
      _dynamicRecipeCache = { len: recipes.length, ref: recipes, map: Object.create(null) };
    }
    const cacheKey = (ingId || '') + '|' + resolvedName;
    if (!recipesOverride && _dynamicRecipeCache.map[cacheKey]) {
      return _dynamicRecipeCache.map[cacheKey];
    }

    const matches = [];
    for (let i = 0; i < recipes.length; i++) {
      const r = recipes[i];
      if (!r || !Array.isArray(r.ingredients)) continue;
      const found = r.ingredients.find(item => item && (
        (resolvedName && (item.name === resolvedName || item.name_cn === resolvedName)) ||
        (altCnName && (item.name === altCnName || item.name_cn === altCnName)) ||
        (altEnName && (item.name === altEnName || item.name_en === altEnName)) ||
        (ingId && item.id === ingId) ||
        (ingId === 'tail' && (item.name === '美味尾巴' || item.name === 'Slowpoke Tail'))
      ));
      if (!found) continue;
      const need = Number(found.count || found.qty || 0);
      const energy = Number(r.base_energy || r.energy || 0);
      if (need > 0) {
        matches.push({ recipe: r, need, energy });
      }
    }

    if (matches.length === 0) {
      return fallback;
    }

    // Prioritize highest single-meal ingredient consumption so yield coverage guarantees zero shortage,
    // tie-broken by highest recipe base energy.
    matches.sort((a, b) => (b.need - a.need) || (b.energy - a.energy));
    const top = matches[0];
    const sec = matches[1] || null;
    const topNameCn = top.recipe.name_cn || top.recipe.name || '高階料理';
    const topNameEn = top.recipe.name_en || topNameCn;
    const secNameCn = sec ? (sec.recipe.name_cn || sec.recipe.name || '') : '';
    const secNameEn = sec ? (sec.recipe.name_en || secNameCn) : '';

    const derived = {
      name: topNameCn,
      name_en: topNameEn,
      need: top.need,
      type: top.recipe.category || '料理',
      type_en: _categoryToEn(top.recipe.category),
      energy: top.energy,
      icon: top.recipe.icon || '',
      secondary: sec ? `${secNameCn} (${sec.need})` : '',
      secondary_en: sec ? `${secNameEn} (${sec.need})` : ''
    };

    if (!recipesOverride) {
      _dynamicRecipeCache.map[cacheKey] = derived;
      if (ingId && staticMap) {
        staticMap[ingId] = derived;
      }
    }
    return derived;
  }

  function buildDynamicIngredientLadder(pokemonList, options) {
    const opts = options || {};
    const finalOnly = opts.finalOnly !== undefined ? !!opts.finalOnly : true;
    const includeMythicals = !!opts.includeMythicals;
    const minFinalSafetyFloor = opts.minFinalSafetyFloor !== undefined ? opts.minFinalSafetyFloor : 2;
    const list = Array.isArray(pokemonList) ? pokemonList : [];

    // 1. Build canonical ingredient metadata lookup + auto-discover new ingredients
    const ingValuesList = (typeof INGREDIENT_VALUES_DATA !== 'undefined' && Array.isArray(INGREDIENT_VALUES_DATA))
      ? INGREDIENT_VALUES_DATA
      : CANONICAL_INGREDIENT_META;
    const metaByName = new Map();
    const usedIds = new Set();
    const orderedTracks = [];

    const ladderSeedGc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                         (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    const gcIngs = (ladderSeedGc && Array.isArray(ladderSeedGc.CANONICAL_INGREDIENTS))
      ? ladderSeedGc.CANONICAL_INGREDIENTS
      : [];
    const seedList = CANONICAL_INGREDIENT_META.concat(
      gcIngs.filter(v => v && v.name && !CANONICAL_INGREDIENT_META.some(c => c.name === v.name)),
      ingValuesList.filter(v => v && v.name && !CANONICAL_INGREDIENT_META.some(c => c.name === v.name))
    );
    seedList.forEach(m => {
      if (!m || !m.name || metaByName.has(m.name)) return;
      const trackMeta = {
        id: m.id,
        name: m.name,
        enName: m.enName || m.name,
        energy: Number(m.energy) || 115,
        icon: m.icon || ''
      };
      metaByName.set(m.name, trackMeta);
      usedIds.add(trackMeta.id);
      orderedTracks.push(trackMeta);
    });

    // Discover any 21st+ unknown ingredients from live Pokemon data
    list.forEach(p => {
      if (!p || !Array.isArray(p.ingredients)) return;
      p.ingredients.forEach(ing => {
        if (!ing || !ing.name || metaByName.has(ing.name)) return;
        const derivedId = _deriveNewIngredientId(ing.name, ing.icon, usedIds);
        const enName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientName === 'function')
          ? (window.I18N.getIngredientName(ing.name) || ing.name)
          : derivedId.replace(/_/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase());
        const trackMeta = {
          id: derivedId,
          name: ing.name,
          enName: enName,
          energy: 115,
          icon: ing.icon || ''
        };
        metaByName.set(ing.name, trackMeta);
        usedIds.add(derivedId);
        orderedTracks.push(trackMeta);
      });
    });

    // 2. Deduplicate same-ID same-icon body-size variants (e.g., Gourgeist Small/Average/Large/Super)
    //    and consolidate the 8 Eeveelutions (identical ingredient production) into 伊布家族（8種進化）.
    //    Algorithmically detect non-final Pokemon whose 2000h Good-Night Ribbon (-12% / -25% speed)
    //    strictly beats their final evolution in Lv.60 daily ingredient helps, upgrading their entry.
    const evoCtx = _buildLadderEvolutionContext(list);
    const EEVEELUTION_NAMES = new Set(['水伊布', '雷伊布', '火伊布', '太陽伊布', '月亮伊布', '葉伊布', '冰伊布', '仙子伊布']);
    const HIDDEN_MYTHICAL_IDS = new Set(['151', '491']);
    const HIDDEN_MYTHICAL_NAMES = new Set(['夢幻', '梦幻', 'Mew', '達克萊伊', '达克莱伊', 'Darkrai']);
    const dedupeBuckets = new Map();
    const bucketOrder = [];
    list.forEach((p, rawIdx) => {
      if (!p || !Array.isArray(p.ingredients) || p.ingredients.length === 0) return;
      if (!includeMythicals) {
        const pid = String(p.id || p.formatted_no || '').trim().replace(/^0+(?=\d)/, '');
        const pcn = String(p.name_cn || p.name || '').trim();
        const pen = String(p.name_en || '').trim();
        if (HIDDEN_MYTHICAL_IDS.has(pid) || HIDDEN_MYTHICAL_NAMES.has(pcn) || HIDDEN_MYTHICAL_NAMES.has(pen)) {
          return;
        }
      }
      const baseIntervalSec = _parseLadderIntervalSec(p.interval || p.help_interval || p.frequency);
      const ingRate = _parseLadderIngRate(p.ingredient_rate || p.ingredientRate);
      if (baseIntervalSec <= 0 || ingRate <= 0) return;

      const iconStem = _normalizeIconStem(p.icon_url || p.icon || '');
      const isFinal = isPokemonFinalEvoForLadder(p);
      const rawCn = p.name_cn || p.name || '';
      const isEeveeFam = isFinal && EEVEELUTION_NAMES.has(rawCn);
      const key = isEeveeFam ? 'eevee_family_8' : `${String(p.id || rawIdx)}|${iconStem}|${isFinal ? '1' : '0'}`;

      const ribbonMeta = !isFinal ? evoCtx.evaluateRibbon2000h(p) : null;
      const effectiveSec = Math.max(600, Math.round(baseIntervalSec * 0.882));
      const idealSec = effectiveSec * 0.45;
      const ingHelpsPerDay = ribbonMeta ? ribbonMeta.ingHelpsPerDay : ((86400 / idealSec) * ingRate);

      if (!dedupeBuckets.has(key)) {
        dedupeBuckets.set(key, []);
        bucketOrder.push(key);
      }
      dedupeBuckets.get(key).push({
        p,
        rawIdx,
        isFinal,
        isRibbon2000h: Boolean(ribbonMeta),
        ribbonHours: ribbonMeta ? ribbonMeta.ribbonHours : 0,
        ribbonSpeedPct: ribbonMeta ? ribbonMeta.ribbonSpeedPct : 0,
        ribbonSpeedDiscount: ribbonMeta ? ribbonMeta.ribbonSpeedDiscount : 0,
        ingHelpsPerDay,
        isEeveeFam
      });
    });

    const selectedPokemon = [];
    bucketOrder.forEach(key => {
      const group = dedupeBuckets.get(key);
      if (key === 'eevee_family_8' && group.length > 1) {
        group.sort((a, b) => (b.ingHelpsPerDay - a.ingHelpsPerDay) || (a.rawIdx - b.rawIdx));
        selectedPokemon.push({
          ...group[0],
          displayName: '伊布家族（8種進化）',
          displayNameEn: 'Eevee Evolutions (8 Forms)',
          overrideIcon: 'https://www.serebii.net/pokemonsleep/pokemon/icon/133.png',
          overrideNumId: 133,
          noteSuffix: ' (8種進化產量皆相同)'
        });
        return;
      }
      if (group.length === 1) {
        selectedPokemon.push({
          ...group[0],
          displayName: group[0].p.name_cn || group[0].p.name || '',
          displayNameEn: group[0].p.name_en || ''
        });
        return;
      }
      // Multiple forms share exact same ID + icon -> pick highest daily ingredient helps (fastest)
      group.sort((a, b) => (b.ingHelpsPerDay - a.ingHelpsPerDay) || (a.rawIdx - b.rawIdx));
      const best = group[0];
      const rawName = best.p.name_cn || best.p.name || '';
      const baseCn = rawName.replace(/\s*[（\(][^）\)]+[）\)]\s*$/, '').trim();
      const allSameBase = baseCn && group.every(g => {
        const gn = (g.p.name_cn || g.p.name || '').replace(/\s*[（\(][^）\)]+[）\)]\s*$/, '').trim();
        return gn === baseCn;
      });
      const rawEn = best.p.name_en || '';
      const baseEn = rawEn.replace(/\s*\([^)]+\)\s*$/, '').trim();
      selectedPokemon.push({
        ...best,
        displayName: allSameBase ? baseCn : rawName,
        displayNameEn: allSameBase && baseEn ? baseEn : rawEn
      });
    });

    // 3. Populate raw per-track entries for every (Pokemon, Ingredient) across slots A / B / C
    const trackEntriesMap = new Map();
    orderedTracks.forEach(t => trackEntriesMap.set(t.name, []));

    selectedPokemon.forEach(item => {
      const p = item.p;
      const ingHelpsPerDay = item.ingHelpsPerDay;
      const ings = p.ingredients;
      const ingA = ings[0] || null;
      const ingB = ings[1] || null;
      const ingC = ings[2] || null;
      const spec = _normalizeLadderSpecialty(p.specialty);
      const iconUrl = item.overrideIcon || p.icon_url || p.icon || (p.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png` : '');
      const numericId = item.overrideNumId !== undefined ? item.overrideNumId : (parseInt(String(p.id || '99999'), 10) || 99999);
      const noteSuffix = item.noteSuffix || '';

      function pushEntry(ingName, rawVariants) {
        const listForTrack = trackEntriesMap.get(ingName);
        if (!listForTrack) return;

        // Filter out non-positive yields and deduplicate identical rounded counts (preserving priority)
        const kept = [];
        const seenCounts = new Set();
        rawVariants.forEach(v => {
          if (!v || v.count <= 0) return;
          if (seenCounts.has(v.count)) return;
          seenCounts.add(v.count);
          kept.push(noteSuffix ? { ...v, note: v.note + noteSuffix } : v);
        });
        if (kept.length === 0) return;
        kept.sort((a, b) => b.count - a.count);

        const topVar = kept[0];
        listForTrack.push({
          name: item.displayName,
          name_en: item.displayNameEn || undefined,
          id: String(p.id || ''),
          _numId: numericId,
          isFinal: item.isFinal,
          isRibbon2000h: Boolean(item.isRibbon2000h),
          ribbonHours: item.ribbonHours || 0,
          ribbonSpeedPct: item.ribbonSpeedPct || 0,
          ribbonSpeedDiscount: item.ribbonSpeedDiscount || 0,
          specialty: spec,
          icon: iconUrl,
          recipe: topVar.recipe,
          count: topVar.count,
          note: topVar.note,
          isTop: false,
          variants: kept
        });
      }

      // Slot A (l1, l30, l60)
      if (ingA && ingA.name) {
        const l1 = Number(ingA.l1 || 0);
        const l30 = Number(ingA.l30 || 0);
        const l60 = Number(ingA.l60 || 0);
        const variantsA = [
          { recipe: 'AAA', count: Math.round(ingHelpsPerDay * (l1 + l30 + l60) / 3), note: `AAA ${ingA.name} 純種產出` },
          { recipe: 'ABA', count: Math.round(ingHelpsPerDay * (l1 + l60) / 3), note: `ABA 雙${ingA.name} 產出` },
          { recipe: 'AAX', count: Math.round(ingHelpsPerDay * (l1 + l30) / 3), note: `AAX 雙${ingA.name} 產出`, origRecipes: ['AAB', 'AAC'] },
          { recipe: 'ABX', count: Math.round(ingHelpsPerDay * l1 / 3), note: `ABX 單${ingA.name} 混產`, origRecipes: ['ABB', 'ABC'] }
        ];
        pushEntry(ingA.name, variantsA);
      }

      // Slot B (l30, l60) when distinct from Slot A
      if (ingB && ingB.name && (!ingA || ingB.name !== ingA.name)) {
        const l30 = Number(ingB.l30 || 0);
        const l60 = Number(ingB.l60 || 0);
        const variantsB = [
          { recipe: 'ABB', count: Math.round(ingHelpsPerDay * (l30 + l60) / 3), note: `ABB ${ingB.name} 主力產出` },
          { recipe: 'AAB', count: Math.round(ingHelpsPerDay * l60 / 3), note: `AAB ${ingB.name} 後期主力` },
          { recipe: 'ABX', count: Math.round(ingHelpsPerDay * l30 / 3), note: `ABX ${ingB.name} 兼顧`, origRecipes: ['ABA', 'ABC'] }
        ];
        pushEntry(ingB.name, variantsB);
      }

      // Slot C (l60) when distinct from Slot A and Slot B
      if (ingC && ingC.name && (!ingA || ingC.name !== ingA.name) && (!ingB || ingC.name !== ingB.name)) {
        const l60 = Number(ingC.l60 || 0);
        const variantsC = [
          { recipe: 'XXC', count: Math.round(ingHelpsPerDay * l60 / 3), note: `XXC 單${ingC.name} 補足`, origRecipes: ['AAC', 'ABC'] }
        ];
        pushEntry(ingC.name, variantsC);
      }
    });

    // 4. Sort tracks (energy ascending, tail always last) and apply finalOnly + rare-track floor
    const ladderGc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                     (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    orderedTracks.sort((a, b) => {
      if (a.id === 'tail' && b.id !== 'tail') return 1;
      if (b.id === 'tail' && a.id !== 'tail') return -1;
      if (a.energy !== b.energy) return a.energy - b.energy;
      if (ladderGc && typeof ladderGc.getIngredientSortOrder === 'function') {
        return ladderGc.getIngredientSortOrder(a.name || a.id) - ladderGc.getIngredientSortOrder(b.name || b.id);
      }
      return 0;
    });

    return orderedTracks.map(meta => {
      const allEntries = trackEntriesMap.get(meta.name) || [];
      let chosen = allEntries;
      if (finalOnly) {
        const finals = allEntries.filter(e => e.isFinal);
        if (finals.length >= minFinalSafetyFloor) {
          chosen = [];
          allEntries.forEach(e => {
            if (e.isFinal) {
              chosen.push(e);
            } else if (e.isRibbon2000h) {
              const aaaVariants = (e.variants || []).filter(v => v.recipe === 'AAA');
              if (aaaVariants.length > 0) {
                chosen.push(Object.assign({}, e, {
                  recipe: aaaVariants[0].recipe,
                  count: aaaVariants[0].count,
                  note: aaaVariants[0].note,
                  variants: aaaVariants
                }));
              }
            }
          });
        } else {
          chosen = allEntries;
        }
      }

      chosen.sort((a, b) => (b.count - a.count) || ((b.isFinal ? 1 : 0) - (a.isFinal ? 1 : 0)) || (a._numId - b._numId));

      const maxCount = chosen.length > 0 ? chosen[0].count : 0;
      const cleanPokemon = chosen.map(entry => {
        const isTop = maxCount > 0 && entry.count === maxCount;
        const cleanVariants = entry.variants.map((v, vIdx) => {
          const out = { recipe: v.recipe, count: v.count, note: v.note };
          if (isTop && vIdx === 0) out.isTop = true;
          if (v.origRecipes) out.origRecipes = v.origRecipes.slice();
          if (entry.isRibbon2000h) {
            out.isRibbon2000h = true;
            out.ribbonHours = entry.ribbonHours;
            out.ribbonSpeedPct = entry.ribbonSpeedPct;
            out.ribbonSpeedDiscount = entry.ribbonSpeedDiscount;
          }
          return out;
        });
        const outEntry = {
          name: entry.name,
          specialty: entry.specialty,
          icon: entry.icon,
          recipe: entry.recipe,
          count: entry.count,
          note: entry.note,
          isTop: isTop,
          isFinal: entry.isFinal,
          variants: cleanVariants
        };
        if (entry.isRibbon2000h) {
          outEntry.isRibbon2000h = true;
          outEntry.ribbonHours = entry.ribbonHours;
          outEntry.ribbonSpeedPct = entry.ribbonSpeedPct;
          outEntry.ribbonSpeedDiscount = entry.ribbonSpeedDiscount;
        }
        if (entry.name_en) outEntry.name_en = entry.name_en;
        return outEntry;
      });

      const trackObj = {
        id: meta.id,
        name: meta.name,
        enName: meta.enName,
        energy: meta.energy,
        icon: meta.icon,
        pokemon: cleanPokemon
      };
      if (meta.id === 'tail') {
        trackObj.isSpecialScale = true;
      }
      return trackObj;
    });
  }

  function getActiveCoordinateLadderData(forceFinalOnly) {
    const useFinalOnly = forceFinalOnly !== undefined ? !!forceFinalOnly : ladderFinalOnly;
    const liveList = _getLivePokemonSourceForLadder();
    if (!liveList || liveList.length === 0) {
      return (typeof LV60_COORDINATE_LADDER_DATA !== 'undefined' && Array.isArray(LV60_COORDINATE_LADDER_DATA))
        ? LV60_COORDINATE_LADDER_DATA
        : [];
    }

    const firstId = liveList[0] ? String(liveList[0].id || '') : '';
    const lastId = liveList[liveList.length - 1] ? String(liveList[liveList.length - 1].id || '') : '';
    const cacheKey = `${liveList.length}|${firstId}|${lastId}|${useFinalOnly ? 1 : 0}`;
    if (_dynamicLadderCache.key === cacheKey && Array.isArray(_dynamicLadderCache.data)) {
      return _dynamicLadderCache.data;
    }

    const built = buildDynamicIngredientLadder(liveList, { finalOnly: useFinalOnly });
    _dynamicLadderCache = { key: cacheKey, data: built };
    return built;
  }

  function invalidateDynamicLadderCache() {
    _dynamicLadderCache = { key: '', data: null };
    _dynamicRecipeCache = { len: -1, ref: null, map: Object.create(null) };
    if (typeof _coordLadderRenderCache !== 'undefined' && _coordLadderRenderCache) {
      _coordLadderRenderCache.key = '';
      _coordLadderRenderCache.html = '';
    }
  }

  function toggleLadderFinalOnly(enabled) {
    ladderFinalOnly = enabled !== undefined ? !!enabled : !ladderFinalOnly;
    if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
      document.querySelectorAll('#ladder-final-only-switch').forEach(el => {
        el.checked = ladderFinalOnly;
      });
    }
    invalidateDynamicLadderCache();
    if (typeof refreshCoordinateLadder === 'function') {
      refreshCoordinateLadder();
    }
  }

  function getLadderFinalOnly() {
    return ladderFinalOnly;
  }

  // Register live sync listeners once so incoming data.json / recipes.json refreshes ladders automatically
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && !window.__pksleepLadderSyncBound) {
    window.__pksleepLadderSyncBound = true;
    const _onLiveDataUpdated = function () {
      invalidateDynamicLadderCache();
      if (typeof refreshCoordinateLadder === 'function') {
        try { refreshCoordinateLadder(); } catch (e) {}
      }
      if (typeof refreshSkillCoordinateLadder === 'function') {
        try { refreshSkillCoordinateLadder(); } catch (e) {}
      }
    };
    window.addEventListener('pokemon-data-updated', _onLiveDataUpdated);
    window.addEventListener('recipes-data-updated', function (e) {
      invalidateDynamicLadderCache();
      if (typeof recomputeTopRecipesByCategory === 'function') {
        try { recomputeTopRecipesByCategory(e && e.detail); } catch (err) {}
      }
      if (typeof refreshCoordinateLadder === 'function') {
        try { refreshCoordinateLadder(); } catch (err) {}
      }
      if (typeof document !== 'undefined') {
        const modal = (typeof getOverlayEl === 'function')
          ? getOverlayEl('ladder-recipe-modal')
          : (document.getElementById ? document.getElementById('ladder-recipe-modal') : null);
        if (modal && modal.style && modal.style.display === 'flex' && typeof renderLadderRecipeModalContent === 'function') {
          try { renderLadderRecipeModalContent(modal); } catch (err) {}
        }
      }
    });
  }

  function getLadderDishIcon(dishName) {
    if (!dishName) return '';
    const found = ALL_TOP_CATEGORY_RECIPES.find(r => r.name_cn === dishName || r.name_en === dishName);
    if (found && found.icon) return found.icon;
    if (typeof window !== 'undefined' && Array.isArray(window.__RECIPES_CACHE__)) {
      const cacheFound = window.__RECIPES_CACHE__.find(r => r.name_cn === dishName || r.name_en === dishName);
      if (cacheFound && cacheFound.icon) return cacheFound.icon;
    }
    if (typeof window !== 'undefined' && Array.isArray(window.allRecipes)) {
      const liveFound = window.allRecipes.find(r => r.name_cn === dishName || r.name_en === dishName);
      if (liveFound && liveFound.icon) return liveFound.icon;
    }
    return '';
  }

  // 全局前 10 高能量料理 (保留 TOP_7_RECIPES_HIGHLIGHT 命名以維持舊介面與單元測試相容性)
  const TOP_7_RECIPES_HIGHLIGHT = [];

  function _normalizeLadderRecipeCat(rawCat) {
    const s = String(rawCat || '').trim().toLowerCase();
    if (!s) return null;
    if (s === 'curry' || s === '咖哩' || s === '咖喱' || s.includes('curry') || s.includes('stew') || s.includes('咖哩') || s.includes('咖喱') || s.includes('濃湯') || s.includes('浓汤')) {
      return { key: 'curry', label: '咖哩' };
    }
    if (s === 'salad' || s === '沙拉' || s.includes('salad') || s.includes('沙拉')) {
      return { key: 'salad', label: '沙拉' };
    }
    if (s === 'dessert' || s === '甜點' || s === '甜点' || s === '點心' || s === '点心' || s.includes('dessert') || s.includes('drink') || s.includes('甜點') || s.includes('甜点') || s.includes('點心') || s.includes('飲料')) {
      return { key: 'dessert', label: '甜點' };
    }
    return null;
  }

  function _normalizeLadderRecipeEntry(r, catLabel) {
    const nameCn = r.name_cn || r.name || r.name_en || '';
    const nameEn = r.name_en || nameCn;
    const slug = nameEn.toLowerCase().replace(/[^a-z0-9]/g, '');
    const icon = r.icon || r.icon_url || (slug ? ('https://www.serebii.net/pokemonsleep/meals/' + slug + '.png') : '');
    const rawIngs = Array.isArray(r.ingredients) ? r.ingredients : [];
    const ingredients = rawIngs.map(ing => {
      if (!ing) return null;
      const ingName = ing.name || ing.name_cn || ing.name_en || '';
      const ingCount = Number(ing.count || ing.qty || 0);
      let ingIcon = ing.icon || '';
      if (!ingIcon && ingName && typeof CANONICAL_INGREDIENT_META !== 'undefined') {
        const meta = CANONICAL_INGREDIENT_META.find(m => m.name === ingName || m.enName === ingName);
        if (meta && meta.icon) ingIcon = meta.icon;
      }
      return { name: ingName, count: ingCount, icon: ingIcon };
    }).filter(Boolean);
    return {
      name_cn: nameCn,
      name_en: nameEn,
      category: catLabel,
      pot_size: Number(r.pot_size || 0),
      base_energy: Number(r.base_energy !== undefined ? r.base_energy : (r.energy || 0)),
      icon: icon,
      ingredients: ingredients
    };
  }

  function recomputeTopRecipesByCategory(recipesOverride) {
    const source = (Array.isArray(recipesOverride) && recipesOverride.length > 0)
      ? recipesOverride
      : (typeof _getLiveRecipesSourceForLadder === 'function' ? _getLiveRecipesSourceForLadder() : []);
    const fallbackMap = (typeof FALLBACK_TOP_RECIPES_BY_CATEGORY !== 'undefined' && FALLBACK_TOP_RECIPES_BY_CATEGORY)
      ? FALLBACK_TOP_RECIPES_BY_CATEGORY
      : TOP_RECIPES_BY_CATEGORY;
    const buckets = { curry: [], salad: [], dessert: [] };
    const seenPerCat = { curry: new Set(), salad: new Set(), dessert: new Set() };

    if (Array.isArray(source) && source.length > 0) {
      for (let i = 0; i < source.length; i++) {
        const r = source[i];
        if (!r) continue;
        const catInfo = _normalizeLadderRecipeCat(r.category || r.type);
        if (!catInfo) continue;
        const norm = _normalizeLadderRecipeEntry(r, catInfo.label);
        if (!norm.name_cn || seenPerCat[catInfo.key].has(norm.name_cn)) continue;
        seenPerCat[catInfo.key].add(norm.name_cn);
        buckets[catInfo.key].push(norm);
      }
    }

    ['curry', 'salad', 'dessert'].forEach(catKey => {
      const nextList = buckets[catKey].length > 0
        ? buckets[catKey]
            .slice()
            .sort((a, b) => (b.base_energy - a.base_energy) || (b.pot_size - a.pot_size))
            .slice(0, 10)
        : (fallbackMap[catKey] || []).slice(0, 10);
      TOP_RECIPES_BY_CATEGORY[catKey].splice(0, TOP_RECIPES_BY_CATEGORY[catKey].length, ...nextList);
    });

    const dedupedAll = [];
    const seenAll = new Set();
    const appendUnique = arr => {
      if (!Array.isArray(arr)) return;
      for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        if (!item || !item.name_cn || seenAll.has(item.name_cn)) continue;
        seenAll.add(item.name_cn);
        dedupedAll.push(item);
      }
    };
    appendUnique(TOP_RECIPES_BY_CATEGORY.curry);
    appendUnique(TOP_RECIPES_BY_CATEGORY.salad);
    appendUnique(TOP_RECIPES_BY_CATEGORY.dessert);
    if (typeof TAIL_FEATURED_RECIPES !== 'undefined') {
      appendUnique(TAIL_FEATURED_RECIPES);
    }
    ALL_TOP_CATEGORY_RECIPES.splice(0, ALL_TOP_CATEGORY_RECIPES.length, ...dedupedAll);

    const topHighlightPool = [
      ...TOP_RECIPES_BY_CATEGORY.curry,
      ...TOP_RECIPES_BY_CATEGORY.salad,
      ...TOP_RECIPES_BY_CATEGORY.dessert
    ].sort((a, b) => (b.base_energy - a.base_energy) || (b.pot_size - a.pot_size)).slice(0, 10);
    TOP_7_RECIPES_HIGHLIGHT.splice(0, TOP_7_RECIPES_HIGHLIGHT.length, ...topHighlightPool);
  }

  recomputeTopRecipesByCategory();

  let ladderRecipeCategory = 'curry';
  let ladderHighlightRecipe = null;
  let ladderRecipeMultiSelect = false;
  let ladderHighlightRecipes = [];

  const RECIPE_MARK_PALETTE = [
    { fg: '#0369a1', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.2)' },  // 1. 晴空藍 (Sky Blue)
    { fg: '#92400e', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.2)' },  // 2. 琥珀金黃 (Amber Gold)
    { fg: '#a21caf', color: '#e879f9', bg: 'rgba(232, 121, 249, 0.2)' }, // 3. 桃紅洋紅 (Fuchsia Magenta)
    { fg: '#065f46', color: '#34d399', bg: 'rgba(52, 211, 153, 0.2)' },  // 4. 翡翠綠 (Emerald Green)
    { fg: '#9a3412', color: '#fb923c', bg: 'rgba(251, 146, 60, 0.2)' },  // 5. 鮮亮橘 (Vivid Orange)
    { fg: '#6d28d9', color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.2)' }, // 6. 魅惑紫 (Electric Violet)
    { fg: '#b91c1c', color: '#f87171', bg: 'rgba(248, 113, 113, 0.2)' }, // 7. 珊瑚紅 (Coral Red)
    { fg: '#115e59', color: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.2)' }   // 8. 湖水青綠 (Seafoam Teal)
  ];

  function getRecipeMarkStyle(index) {
    return RECIPE_MARK_PALETTE[index % RECIPE_MARK_PALETTE.length];
  }

  function getActiveHighlightRecipes() {
    const names = ladderRecipeMultiSelect
      ? ladderHighlightRecipes.slice()
      : (ladderHighlightRecipe ? [ladderHighlightRecipe] : []);
    const seen = new Set();
    const list = [];
    names.forEach(n => {
      const rec = ALL_TOP_CATEGORY_RECIPES.find(r => r.name_cn === n || r.name_en === n);
      if (!rec) return;
      if (seen.has(rec.name_cn)) return;
      seen.add(rec.name_cn);
      list.push(rec);
    });
    return list;
  }

  function buildHighlightIngState() {
    const recipes = getActiveHighlightRecipes();
    const map = new Map();
    const marks = new Map();
    recipes.forEach((rec, idx) => {
      const style = getRecipeMarkStyle(idx);
      (rec.ingredients || []).forEach(item => {
        const entry = { count: item.count, recipe: rec, ...style };
        const keys = [item.name];
        if (item.name === '美味尾巴') keys.push('Slowpoke Tail');
        if (item.name === 'Slowpoke Tail') keys.push('美味尾巴');
        keys.forEach(key => {
          const arr = marks.get(key) || [];
          arr.push(entry);
          marks.set(key, arr);
          map.set(key, Math.max(map.get(key) || 0, item.count || 0));
        });
      });
    });
    return { recipes, map, marks };
  }

  function isHighlightRecipeSelected(recipeName) {
    const recipes = getActiveHighlightRecipes();
    return recipes.some(r => r.name_cn === recipeName || r.name_en === recipeName);
  }

  function getOverlayEl(id) {
    if (typeof window !== 'undefined' && typeof window.resolveUniqueOverlay === 'function') {
      return window.resolveUniqueOverlay(id);
    }
    return (typeof document !== 'undefined' && document.getElementById) ? document.getElementById(id) : null;
  }

  function switchLadderRecipeCategory(cat) {
    if (cat !== 'curry' && cat !== 'salad' && cat !== 'dessert') return;
    ladderRecipeCategory = cat;
    renderLadderRecipeModalContent();
  }

  function renderLadderRecipeModalContent(modalEl) {
    const modal = modalEl || getOverlayEl('ladder-recipe-modal');
    if (!modal) return;

    // 1. 渲染三大料理分類切換列
    const catBarEl = modal.querySelector('.ladder-recipe-cat-bar');
    if (catBarEl) {
      const categories = [
        { id: 'curry', key: 'wiki.ldr_cat_curry', fallback: '咖哩、濃湯' },
        { id: 'salad', key: 'wiki.ldr_cat_salad', fallback: '沙拉' },
        { id: 'dessert', key: 'wiki.ldr_cat_dessert', fallback: '點心、飲料' }
      ];
      catBarEl.innerHTML = categories.map(cat => {
        const isActive = (ladderRecipeCategory === cat.id);
        const label = window.I18N?.t?.(cat.key) ?? cat.fallback;
        return `<button type="button" class="ladder-recipe-cat-btn ${isActive ? 'active' : ''}" onclick="window.WikiDB.switchLadderRecipeCategory('${cat.id}')">${label}</button>`;
      }).join('');
    }

    // 2. 渲染當前分類下前 10 頂級料理卡片
    const bodyEl = modal.querySelector('.ladder-recipe-modal-body');
    if (bodyEl) {
      const list = TOP_RECIPES_BY_CATEGORY[ladderRecipeCategory] || [];
      bodyEl.innerHTML = list.map((r, rIdx) => {
        const isCurrent = isHighlightRecipeSelected(r.name_cn);
        const displayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getRecipeName === 'function')
          ? window.I18N.getRecipeName(r)
          : (window.I18N?.field?.(r, 'name') ?? (r.name_cn || r.name_en || ''));
        const catLabel = r.category === '咖哩'
          ? (window.I18N?.t?.('wiki.ldr_badge_curry') ?? '咖哩')
          : (r.category === '沙拉'
            ? (window.I18N?.t?.('wiki.ldr_badge_salad') ?? '沙拉')
            : (r.category === '甜點'
              ? (window.I18N?.t?.('wiki.ldr_badge_dessert') ?? '甜點')
              : (window.I18N?.text?.(r.category) ?? (r.category || ''))));
        const recipeIconUrl = (typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(r.icon) : (typeof window.mapExternalToLocalAsset === 'function' ? window.mapExternalToLocalAsset(r.icon) : r.icon)) || r.icon;
        return `
          <div class="ladder-recipe-card ${isCurrent ? 'selected' : ''}" onclick="window.WikiDB.selectLadderHighlightRecipe('${r.name_cn}')" role="button" tabindex="0">
            ${isCurrent ? `<span class="recipe-card-active-pill">${window.I18N?.t?.('wiki.ldr_active') ?? '目前選取'}</span>` : ''}
            <div class="recipe-card-top">
              <img src="${recipeIconUrl}" data-orig="${r.icon || ''}" class="recipe-card-icon" alt="${displayName}" width="48" height="48" loading="lazy" decoding="async">
              <div class="recipe-card-meta">
                <div class="recipe-card-name-row">
                  <span class="recipe-card-name">${displayName}</span>
                  <span class="recipe-card-cat-badge cat-${r.category}">${catLabel}</span>
                </div>
                <div class="recipe-card-energy-row">
                  <span class="recipe-card-energy-num">${r.base_energy.toLocaleString()}</span>
                  <span class="recipe-card-pot">${window.I18N?.t?.('wiki.ldr_pot_size', { size: r.pot_size }) ?? `鍋容量 ${r.pot_size}`}</span>
                </div>
              </div>
            </div>
            <div class="recipe-card-ings-row">
              ${r.ingredients.map(ing => {
                const ingDisplayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientName === 'function')
                  ? (window.I18N.getIngredientName(ing.name) || (window.I18N?.text?.(ing.name) ?? ing.name))
                  : (window.I18N?.text?.(ing.name) ?? ing.name);
                const ingIconUrl = (typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(ing.icon) : (typeof window.mapExternalToLocalAsset === 'function' ? window.mapExternalToLocalAsset(ing.icon) : ing.icon)) || ing.icon;
                return `
                  <span class="recipe-card-ing-chip" title="${ingDisplayName}">
                    <img src="${ingIconUrl}" data-orig="${ing.icon || ''}" class="recipe-card-ing-icon" alt="${ingDisplayName}" width="19" height="19" loading="lazy" decoding="async">
                    <span class="ing-chip-count">×${ing.count}</span>
                  </span>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function openLadderRecipeModal() {
    const modal = getOverlayEl('ladder-recipe-modal');
    if (!modal) return;
    if (typeof window.portalMobileOverlays === 'function') {
      window.portalMobileOverlays(modal);
    } else if (typeof document !== 'undefined' && document.body && modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }
    const firstSelected = getActiveHighlightRecipes()[0];
    if (firstSelected) {
      if (firstSelected.category === '咖哩') ladderRecipeCategory = 'curry';
      else if (firstSelected.category === '沙拉') ladderRecipeCategory = 'salad';
      else if (firstSelected.category === '甜點') ladderRecipeCategory = 'dessert';
    }
    const multiToggle = modal.querySelector('#ladder-recipe-multi-toggle');
    if (multiToggle) multiToggle.checked = !!ladderRecipeMultiSelect;
    renderLadderRecipeModalContent(modal);
    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    modal.style.display = 'flex';
    if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
  }

  function closeLadderRecipeModal() {
    const modal = getOverlayEl('ladder-recipe-modal');
    const done = () => {
      if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
    };
    if (modal && typeof window.animateOverlayClose === 'function') {
      window.animateOverlayClose(modal, done);
    } else {
      if (modal) modal.style.display = 'none';
      done();
    }
  }

  function openSkillDrawHelpModal(e) {
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
      e.preventDefault();
    }
    const ladderPanel = document.getElementById('wiki-subpanel-ladder') || document.getElementById('panel-wiki') || document;
    const btn = (e && (e.currentTarget || e.target))
      || (ladderPanel && typeof ladderPanel.querySelector === 'function' ? ladderPanel.querySelector('.ladder-help-icon-btn') : (typeof document.querySelector === 'function' ? document.querySelector('.ladder-help-icon-btn') : null));
    const title = window.I18N?.t?.('wiki.ldr_skill_draw_help_title') ?? '專長發動機率加成';
    const body = window.I18N?.t?.('wiki.ldr_skill_draw_help_body') ?? '所有專長皆以 1.0 倍發動機率為基準。<br>請用技能機率M/S與技能機率▲模擬補正。';

    if (window.PokemonApp && typeof window.PokemonApp.toggleGlobalTooltip === 'function') {
      if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
      window.PokemonApp.toggleGlobalTooltip(btn, title, body);
    } else {
      const modal = document.getElementById('ladder-skill-help-modal');
      if (modal) {
        const isVisible = modal.style.display === 'block' || modal.style.display === 'flex';
        if (isVisible) {
          closeSkillDrawHelpModal();
        } else {
          modal.style.display = 'block';
          if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;
        }
      }
    }
  }

  function closeSkillDrawHelpModal() {
    if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
    if (window.PokemonApp && typeof window.PokemonApp.hideGlobalTooltip === 'function') {
      window.PokemonApp.hideGlobalTooltip();
    }
    const modal = document.getElementById('ladder-skill-help-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  }

  function selectLadderHighlightRecipe(recipeName) {
    if (ladderRecipeMultiSelect) {
      const idx = ladderHighlightRecipes.indexOf(recipeName);
      if (idx >= 0) ladderHighlightRecipes.splice(idx, 1);
      else ladderHighlightRecipes.push(recipeName);
      ladderHighlightRecipe = ladderHighlightRecipes[0] || null;
      renderLadderRecipeModalContent();
      updateLadderRecipeFabState();
      refreshCoordinateLadder();
      return;
    }
    if (ladderHighlightRecipe === recipeName) {
      ladderHighlightRecipe = null;
      ladderHighlightRecipes = [];
    } else {
      ladderHighlightRecipe = recipeName;
      ladderHighlightRecipes = [recipeName];
    }
    closeLadderRecipeModal();
    updateLadderRecipeFabState();
    refreshCoordinateLadder();
  }

  function toggleLadderRecipeMultiSelect(enabled) {
    const next = !!enabled;
    const current = getActiveHighlightRecipes().map(r => r.name_cn);
    ladderRecipeMultiSelect = next;
    if (next) {
      ladderHighlightRecipes = current.slice();
      ladderHighlightRecipe = ladderHighlightRecipes[0] || null;
    } else {
      ladderHighlightRecipe = current[0] || null;
      ladderHighlightRecipes = ladderHighlightRecipe ? [ladderHighlightRecipe] : [];
    }
    const toggle = document.getElementById('ladder-recipe-multi-toggle');
    if (toggle) toggle.checked = next;
    renderLadderRecipeModalContent();
    updateLadderRecipeFabState();
    refreshCoordinateLadder();
  }

  function clearLadderHighlightRecipe() {
    ladderHighlightRecipe = null;
    ladderHighlightRecipes = [];
    closeLadderRecipeModal();
    updateLadderRecipeFabState();
    refreshCoordinateLadder();
  }

  function updateLadderRecipeFabState() {
    const fab = document.getElementById('ladder-recipe-highlight-fab');
    if (!fab) return;
    const badge = document.getElementById('ladder-recipe-fab-badge');
    const count = getActiveHighlightRecipes().length;
    if (count > 0) {
      fab.classList.add('has-active');
      if (badge) {
        badge.style.display = 'flex';
        badge.textContent = count > 1 ? String(count) : '✓';
      }
    } else {
      fab.classList.remove('has-active');
      if (badge) {
        badge.style.display = 'none';
        badge.textContent = '✓';
      }
    }
  }

  const EEVEELUTIONS_ALIASES = [
    '雷伊布', 'jolteon', '水伊布', 'vaporeon', '火伊布', 'flareon',
    '太陽伊布', 'espeon', '月亮伊布', 'umbreon', '葉伊布', 'leafeon',
    '冰伊布', 'glaceon', '仙子伊布', 'sylveon', '伊布家族', 'eevee'
  ];

  function matchesLadderSearch(pName, pNameEn, query) {
    if (!query) return true;
    const q = query.toLowerCase().trim();
    if (!q) return true;
    const name = (pName || '').toLowerCase();
    const nameEn = (pNameEn || '').toLowerCase();
    if (name.includes(q) || nameEn.includes(q)) return true;
    if (name.includes('伊布家族') || nameEn.includes('eevee')) {
      if (EEVEELUTIONS_ALIASES.some(alias => alias.includes(q) || q.includes(alias))) {
        return true;
      }
    }
    return false;
  }


  function getLadderMultiplier() {
    let mult = 1.0;
    // 副技能加成：食材機率 (M: +36%, S: +18%)
    let ingRateBoost = 0;
    if (isLadderIngM) ingRateBoost += 0.36;
    if (isLadderIngS) ingRateBoost += 0.18;
    if (ingRateBoost > 0) mult *= (1.0 + ingRateBoost);

    // 副技能加成：幫忙速度 (M: -14% 間隔, S: -7% 間隔)
    let speedReduction = 0;
    if (isLadderSpeedM) speedReduction += 0.14;
    if (isLadderSpeedS) speedReduction += 0.07;
    if (speedReduction > 0) mult *= (1.0 / (1.0 - speedReduction));

    // 性格加成：單選；未選視為無修正
    if (getLadderNature() !== 'NONE') {
      if (ladderNatureIng) mult *= 1.20;
      if (ladderNatureSpeed) mult *= (1.0 / 0.90);
    }

    return mult;
  }

  function getLadderSkillTriggerMultiplier() {
    let m = 1.0;
    let boost = 0;
    if (isLadderSkillM) boost += 0.36;
    if (isLadderSkillS) boost += 0.18;
    if (boost > 0) m *= (1.0 + boost);
    if (getLadderNature() !== 'NONE' && ladderNatureSkill) m *= 1.20;
    return m;
  }

  function toggleLadderIngM(checked) {
    isLadderIngM = (checked === undefined) ? !isLadderIngM : !!checked;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderIngS(checked) {
    isLadderIngS = (checked === undefined) ? !isLadderIngS : !!checked;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderSpeedM(checked) {
    isLadderSpeedM = (checked === undefined) ? !isLadderSpeedM : !!checked;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderSpeedS(checked) {
    isLadderSpeedS = (checked === undefined) ? !isLadderSpeedS : !!checked;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderSkillM(checked) {
    isLadderSkillM = (checked === undefined) ? !isLadderSkillM : !!checked;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderSkillS(checked) {
    isLadderSkillS = (checked === undefined) ? !isLadderSkillS : !!checked;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderSubskill(key) {
    if (key === 'ING_M') isLadderIngM = !isLadderIngM;
    else if (key === 'ING_S') isLadderIngS = !isLadderIngS;
    else if (key === 'SPEED_M') isLadderSpeedM = !isLadderSpeedM;
    else if (key === 'SPEED_S') isLadderSpeedS = !isLadderSpeedS;
    else if (key === 'SKILL_M') isLadderSkillM = !isLadderSkillM;
    else if (key === 'SKILL_S') isLadderSkillS = !isLadderSkillS;
    syncLadderSubskillButtons();
    refreshCoordinateLadder();
  }

  function syncLadderSubskillButtons() {
    const flags = {
      ING_M: isLadderIngM,
      ING_S: isLadderIngS,
      SPEED_M: isLadderSpeedM,
      SPEED_S: isLadderSpeedS,
      SKILL_M: isLadderSkillM,
      SKILL_S: isLadderSkillS
    };
    const ladderSidebar = document.getElementById('ladder-filter-sidebar') || document;
    const boostBtns = (typeof ladderSidebar.querySelectorAll === 'function') ? ladderSidebar.querySelectorAll('[data-subskill-boost]') : document.querySelectorAll('[data-subskill-boost]');
    boostBtns.forEach(btn => {
      const key = btn.getAttribute('data-subskill-boost');
      btn.classList.toggle('active', !!flags[key]);
    });
  }

  function getLadderNature() {
    const selected = [];
    if (ladderNatureIng) selected.push('ING');
    if (ladderNatureSpeed) selected.push('SPEED');
    if (ladderNatureSkill) selected.push('SKILL');
    if (selected.length === 0 || selected.length === 3) return 'NONE';
    if (selected.length === 1) return selected[0];
    return 'MIXED';
  }

  function syncLadderNatureButtons() {
    ladderNature = getLadderNature();
    const ladderSidebar = document.getElementById('ladder-filter-sidebar') || document;
    const natureBtns = (typeof ladderSidebar.querySelectorAll === 'function') ? ladderSidebar.querySelectorAll('[data-nature-filter]') : document.querySelectorAll('[data-nature-filter]');
    natureBtns.forEach(btn => {
      const key = btn.getAttribute('data-nature-filter');
      const on = (key === 'ING' && ladderNatureIng) || (key === 'SPEED' && ladderNatureSpeed) || (key === 'SKILL' && ladderNatureSkill);
      btn.classList.toggle('active', on);
    });
  }

  function setLadderNature(natureType) {
    ladderNatureIng = natureType === 'ING';
    ladderNatureSpeed = natureType === 'SPEED';
    ladderNatureSkill = natureType === 'SKILL';
    if (natureType !== 'ING' && natureType !== 'SPEED' && natureType !== 'SKILL') {
      ladderNatureIng = false;
      ladderNatureSpeed = false;
      ladderNatureSkill = false;
    }
    syncLadderNatureButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderNatureFilter(type) {
    const currentlyOn =
      (type === 'ING' && ladderNatureIng) ||
      (type === 'SPEED' && ladderNatureSpeed) ||
      (type === 'SKILL' && ladderNatureSkill);
    ladderNatureIng = false;
    ladderNatureSpeed = false;
    ladderNatureSkill = false;
    if (!currentlyOn) {
      if (type === 'ING') ladderNatureIng = true;
      else if (type === 'SPEED') ladderNatureSpeed = true;
      else if (type === 'SKILL') ladderNatureSkill = true;
    }
    syncLadderNatureButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderNatureIng(checked) {
    const on = !!checked;
    ladderNatureIng = on;
    if (on) {
      ladderNatureSpeed = false;
      ladderNatureSkill = false;
    }
    syncLadderNatureButtons();
    refreshCoordinateLadder();
  }

  function toggleLadderNatureSpeed(checked) {
    const on = !!checked;
    ladderNatureSpeed = on;
    if (on) {
      ladderNatureIng = false;
      ladderNatureSkill = false;
    }
    syncLadderNatureButtons();
    refreshCoordinateLadder();
  }

  let _ladderSearchTimer = null;

  function onLadderSearchInput(val) {
    const queryStr = (val || '').trim();
    const input = document.getElementById('ladder-pkm-search-input');
    const clearBtn = document.getElementById('ladder-search-clear-btn');
    if (input && typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      window.updateSearchInputHighlight(input, clearBtn);
    } else if (clearBtn) {
      clearBtn.style.display = queryStr ? 'flex' : 'none';
    }
    if (_ladderSearchTimer) clearTimeout(_ladderSearchTimer);
    _ladderSearchTimer = setTimeout(() => {
      _ladderSearchTimer = null;
      onLadderSearch(val);
    }, 90);
  }

  function onLadderSearch(val) {
    ladderSearchQuery = (val || '').trim();
    const input = document.getElementById('ladder-pkm-search-input');
    const clearBtn = document.getElementById('ladder-search-clear-btn');
    if (input && typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      window.updateSearchInputHighlight(input, clearBtn);
    } else if (clearBtn) {
      clearBtn.style.display = ladderSearchQuery ? 'flex' : 'none';
    }
    applyLadderFiltersInPlace();
  }

  function clearLadderSearch() {
    if (_ladderSearchTimer) { clearTimeout(_ladderSearchTimer); _ladderSearchTimer = null; }
    ladderSearchQuery = '';
    const input = document.getElementById('ladder-pkm-search-input');
    if (input) input.value = '';
    const clearBtn = document.getElementById('ladder-search-clear-btn');
    if (input && typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      window.updateSearchInputHighlight(input, clearBtn);
    } else if (clearBtn) {
      clearBtn.style.display = 'none';
    }
    applyLadderFiltersInPlace();
  }

  function setLadderSupplyFilter(filterType) {
    ladderSupplyFilter = filterType || 'ALL';
    document.querySelectorAll('[data-supply-filter]').forEach(btn => {
      if (btn.getAttribute('data-supply-filter') === ladderSupplyFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    refreshCoordinateLadder();
  }

  function setLadderRecipeFilter(filterType) {
    ladderRecipeFilter = filterType || 'ALL';
    document.querySelectorAll('[data-recipe-filter]').forEach(btn => {
      if (btn.getAttribute('data-recipe-filter') === ladderRecipeFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    refreshCoordinateLadder();
  }

  function setLadderSpecialtyFilter(filterType) {
    ladderSpecialtyFilter = filterType || 'ALL';
    document.querySelectorAll('[data-specialty-filter]').forEach(btn => {
      if (btn.getAttribute('data-specialty-filter') === ladderSpecialtyFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    refreshCoordinateLadder();
  }

  function setLadderSortOrder(sortOrder) {
    ladderSortOrder = sortOrder || 'ENERGY_ASC';
    document.querySelectorAll('[data-sort-order]').forEach(btn => {
      if (btn.getAttribute('data-sort-order') === ladderSortOrder) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    refreshCoordinateLadder();
  }

  function getLadderSortOrder() {
    return ladderSortOrder;
  }

  function resetLadderFilters() {
    ladderSearchQuery = '';
    const searchInput = document.getElementById('ladder-pkm-search-input');
    if (searchInput) searchInput.value = '';
    const clearBtn = document.getElementById('ladder-search-clear-btn');
    if (clearBtn) clearBtn.style.display = 'none';

    ladderSortOrder = 'ENERGY_ASC';
    document.querySelectorAll('[data-sort-order]').forEach(btn => {
      if (btn.getAttribute('data-sort-order') === 'ENERGY_ASC') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    ladderSupplyFilter = 'ALL';
    document.querySelectorAll('[data-supply-filter]').forEach(btn => {
      if (btn.getAttribute('data-supply-filter') === 'ALL') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    ladderRecipeFilter = 'ALL';
    document.querySelectorAll('[data-recipe-filter]').forEach(btn => {
      if (btn.getAttribute('data-recipe-filter') === 'ALL') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    ladderSpecialtyFilter = 'ALL';
    document.querySelectorAll('[data-specialty-filter]').forEach(btn => {
      if (btn.getAttribute('data-specialty-filter') === 'ALL') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    switchLadderView('coordinate');

    ladderNatureIng = false;
    ladderNatureSpeed = false;
    ladderNatureSkill = false;
    syncLadderNatureButtons();

    isLadderIngM = false;
    isLadderIngS = false;
    isLadderSpeedM = false;
    isLadderSpeedS = false;
    isLadderSkillM = false;
    isLadderSkillS = false;
    syncLadderSubskillButtons();
    isLadderSkillDrawExpected = false;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_ladder_skill_draw', 'false');
      }
    } catch (e) {}
    ladderTop15Only = true;
    if (typeof ladderFinalOnly !== 'undefined') ladderFinalOnly = true;
    if (typeof invalidateDynamicLadderCache === 'function') invalidateDynamicLadderCache();

    const top15 = document.getElementById('ladder-top15-switch');
    if (top15) top15.checked = true;
    const finalOnlyEl = document.getElementById('ladder-final-only-switch');
    if (finalOnlyEl) finalOnlyEl.checked = true;
    const skillDraw = document.getElementById('ladder-skill-draw-toggle');
    if (skillDraw) skillDraw.checked = false;
    const ingM = document.getElementById('ladder-ing-m-toggle');
    if (ingM) ingM.checked = false;
    const ingS = document.getElementById('ladder-ing-s-toggle');
    if (ingS) ingS.checked = false;
    const speedM = document.getElementById('ladder-speed-m-toggle');
    if (speedM) speedM.checked = false;
    const speedS = document.getElementById('ladder-speed-s-toggle');
    if (speedS) speedS.checked = false;

    refreshCoordinateLadder();
  }

  function applyLadderFiltersInPlace() {
    const q = ladderSearchQuery.toLowerCase();
    const ladderPanel = document.getElementById('wiki-subpanel-ladder') || document.getElementById('panel-wiki') || document;
    const nodes = (typeof ladderPanel.querySelectorAll === 'function') ? ladderPanel.querySelectorAll('.ladder-node') : document.querySelectorAll('.ladder-node');
    const spans = (typeof ladderPanel.querySelectorAll === 'function') ? ladderPanel.querySelectorAll('.ladder-pkm-span-line') : document.querySelectorAll('.ladder-pkm-span-line');

    if (!q) {
      nodes.forEach(n => {
        n.classList.remove('ladder-node-dimmed', 'ladder-node-spotlight');
      });
      spans.forEach(s => {
        s.classList.remove('ladder-span-dimmed', 'ladder-span-spotlight');
      });
      return;
    }

    nodes.forEach(n => {
      const pkmName = n.getAttribute('data-pkm') || '';
      if (matchesLadderSearch(pkmName, '', q)) {
        n.classList.remove('ladder-node-dimmed');
        n.classList.add('ladder-node-spotlight');
      } else {
        n.classList.remove('ladder-node-spotlight');
        n.classList.add('ladder-node-dimmed');
      }
    });

    spans.forEach(s => {
      const pkmGroup = s.getAttribute('data-pkm-group') || '';
      if (matchesLadderSearch(pkmGroup, '', q)) {
        s.classList.remove('ladder-span-dimmed');
        s.classList.add('ladder-span-spotlight');
      } else {
        s.classList.remove('ladder-span-spotlight');
        s.classList.add('ladder-span-dimmed');
      }
    });
  }

  function updateLadderActiveFilterBadge() {
    const badge = document.getElementById('ladder-sidebar-bookmark-badge');
    let count = 0;
    if (ladderSearchQuery && ladderSearchQuery.trim()) count++;
    if (ladderSupplyFilter && ladderSupplyFilter !== 'ALL') count++;
    if (ladderRecipeFilter && ladderRecipeFilter !== 'ALL') count++;
    if (ladderSpecialtyFilter && ladderSpecialtyFilter !== 'ALL') count++;
    if (ladderSortOrder && ladderSortOrder !== 'ENERGY_ASC') count++;
    if (isLadderIngM || isLadderIngS || isLadderSpeedM || isLadderSpeedS || isLadderSkillM || isLadderSkillS) count++;
    if (ladderNature && ladderNature !== 'NONE') count++;
    if (isLadderSkillDrawExpected) count++;
    if (typeof ladderFinalOnly !== 'undefined' && !ladderFinalOnly) count++;

    if (badge) {
      if (count > 0) {
        badge.textContent = count;
        badge.style.display = 'inline-flex';
      } else {
        badge.style.display = 'none';
      }
    }
  }

  function refreshCoordinateLadder() {
    const container = document.getElementById('wiki-ingredient-ladder-coordinate');
    if (container) {
      container.innerHTML = renderCoordinateLadder();
      if (ladderSearchQuery) {
        applyLadderFiltersInPlace();
      }
    }
    updateLadderActiveFilterBadge();
  }

  // 3.1 切換天梯圖呈現模式 (相容性函式)
  function switchLadderView(mode) {
    const coordContainer = document.getElementById('wiki-ingredient-ladder-coordinate');
    if (coordContainer) coordContainer.style.setProperty('display', 'block', 'important');
  }

  // 3.2 點選食材圖示開啟單一食材產量排名浮窗 (Ingredient Output Ranking Modal)

  let _activeIngRankEscHandler = null;

  function openIngredientRankingModal(ingId) {
    const mult = getLadderMultiplier();
    const activeData = (typeof getActiveCoordinateLadderData === 'function')
      ? getActiveCoordinateLadderData()
      : (LV60_COORDINATE_LADDER_DATA || []);
    const ingData = activeData.find(i => i.id === ingId);
    if (!ingData) return;

    // 若當前有高亮料理，且點選的食材非該料理所需食材，則禁止開啟與選取
    const activeRecipes = getActiveHighlightRecipes();
    if (activeRecipes.length) {
      const isRecipeIng = activeRecipes.some(rec => rec.ingredients && rec.ingredients.some(i => i.name === ingData.name || (i.name === '美味尾巴' && ingId === 'tail') || (i.name === 'Slowpoke Tail' && ingId === 'tail')));
      if (!isRecipeIng) return;
    }

    if (typeof window !== 'undefined' && window.PopoverCoordinator && typeof window.PopoverCoordinator.dismissAll === 'function') {
      try { window.PopoverCoordinator.dismissAll(); } catch (e) {}
    }
    if (typeof document !== 'undefined') {
      if (typeof document.querySelectorAll === 'function') {
        document.querySelectorAll('.ladder-track-row.has-active-tooltip, .ladder-tail-track-row.has-active-tooltip, .ladder-tail-standalone-container.has-active-tooltip')
          .forEach(el => el.classList.remove('has-active-tooltip'));
        document.querySelectorAll('.ladder-node.tooltip-active')
          .forEach(el => el.classList.remove('tooltip-active'));
        document.querySelectorAll('[data-pkm-group].group-hover-active')
          .forEach(el => el.classList.remove('group-hover-active'));
        document.querySelectorAll('.group-selected')
          .forEach(el => el.classList.remove('group-selected'));
      }
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        try { document.activeElement.blur(); } catch (e) {}
      }
      if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
        document.body.classList.add('ing-rank-modal-open');
      }
    }

    const ingName = window.I18N?.getIngredientName?.(ingData.name) || (window.I18N?.text?.(ingData.name) ?? ingData.name);
    const dishInfo = (typeof getDynamicTopRecipeForIngredient === 'function')
      ? getDynamicTopRecipeForIngredient(ingId, ingData.name)
      : (TOP_RECIPES_FOR_INGREDIENTS[ingId] || { name: window.I18N?.t?.('wiki.ui_key_dish') ?? '核心大菜', name_en: 'Key Dish', need: 20 });
    const dishName = window.I18N?.field?.(dishInfo, 'name') ?? dishInfo.name;
    const dishIcon = dishInfo.icon || getLadderDishIcon(dishInfo.name);
    const _resolveImg = (u) => (u && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? (window.resolveLocalAssetUrl(u) || u)
      : (u || '');
    const resolvedDishIcon = _resolveImg(dishIcon);
    const resolvedIngHeaderIcon = _resolveImg(ingData.icon);

    // 依當前篩選條件收集並計算所有寶可夢產量排名
    let rankingList = [];
    let modalTop5Threshold = 0;
    if (ladderSupplyFilter === 'TOP') {
      const allMaxCounts = ingData.pokemon.map(pkm => {
        const pkmBonus = getPokemonSkillDrawBonus(pkm.name, ingData.id, ingData.name);
        return Math.max(...(pkm.variants || [{ count: pkm.count }]).map(v => Math.round(v.count * mult) + pkmBonus));
      });
      const distinctCounts = [...new Set(allMaxCounts)].sort((a, b) => b - a);
      modalTop5Threshold = distinctCounts[Math.min(4, distinctCounts.length - 1)] || 0;
    }

    ingData.pokemon.forEach((p, pIdx) => {
      const pkmSpec = p.specialty || getPokemonLadderSpecialty(p.name);
      if (ladderSpecialtyFilter === 'INGREDIENT' && pkmSpec !== '食材' && pkmSpec !== '全部') return;
      if (ladderSpecialtyFilter === 'BERRY' && pkmSpec !== '樹果' && pkmSpec !== '全部') return;
      if (ladderSpecialtyFilter === 'SKILL' && pkmSpec !== '技能' && pkmSpec !== '全部') return;

      const skillBonus = getPokemonSkillDrawBonus(p.name, ingData.id, ingData.name);

      let variants = (p.variants || [{ recipe: p.recipe, count: p.count, note: p.note, isTop: p.isTop }]).filter(v => matchesLadderRecipeFilter(v, ladderRecipeFilter));

      if (ladderSupplyFilter === 'TOP') {
        const pkmMaxCount = Math.max(...(p.variants || [{ count: p.count }]).map(v => Math.round(v.count * mult) + skillBonus));
        if (pkmMaxCount < modalTop5Threshold) return;
        variants = variants.slice(0, 1);
      } else if (ladderSupplyFilter === 'MEALS_3') {
        variants = variants.filter(v => Math.round(v.count * mult) + skillBonus >= dishInfo.need * 3);
      } else if (ladderSupplyFilter === 'MEALS_2') {
        variants = variants.filter(v => Math.round(v.count * mult) + skillBonus >= dishInfo.need * 2);
      }

      if (ladderSearchQuery) {
        if (!matchesLadderSearch(p.name, p.name_en, ladderSearchQuery)) return;
      }

      variants.forEach(v => {
        const dropCount = Math.round(v.count * mult);
        const totalCount = dropCount + skillBonus;
        const isRibbon2000h = Boolean((v && v.isRibbon2000h) || (p && p.isRibbon2000h));
        const ribbonSpeedPct = Number((v && v.ribbonSpeedPct) || (p && p.ribbonSpeedPct) || (isRibbon2000h ? 12 : 0));
        rankingList.push({
          name: p.name,
          name_en: p.name_en,
          icon: p.icon,
          recipe: v.recipe,
          count: totalCount,
          dropCount: dropCount,
          skillBonus: skillBonus,
          rawCount: v.count,
          isTop: v.isTop || (p.isTop && v.recipe === p.recipe),
          isRibbon2000h: isRibbon2000h,
          ribbonSpeedPct: ribbonSpeedPct,
          specialty: pkmSpec,
          note: v.note
        });
      });
    });

    // 依產量由大到小排序
    rankingList.sort((a, b) => b.count - a.count);

    // 密集群組名次演算法 (Dense Ranking)：同產量者並列相同名次，後續名次緊接遞增不跳號
    let currentDenseRank = 0;
    let lastYieldCount = null;
    const rankedList = rankingList.map((item) => {
      if (lastYieldCount === null || item.count < lastYieldCount) {
        currentDenseRank++;
        lastYieldCount = item.count;
      }
      return {
        ...item,
        rank: currentDenseRank
      };
    });

    let modal = document.getElementById('wiki-ingredient-ranking-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wiki-ingredient-ranking-modal';
      modal.className = 'ing-rank-modal-overlay modal-overlay';
      document.body.appendChild(modal);
    }

    const perDayText = window.I18N?.t?.('wiki.ui_per_day') ?? '顆/天';
    const spacePerDayText = window.I18N?.t?.('wiki.ui_space_per_day') ?? ' 顆/天';
    const assetBase = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
    const ribbonLv4Icon = `${assetBase}assets/ribbons/ribbon_lv4.webp`;
    const itemsHTML = rankedList.length === 0 ? `
      <div class="ing-rank-empty">
        <p>${window.I18N?.t?.('wiki.ui_ladder_modal_empty') ?? '當前篩選條件下查無符合之寶可夢。'}</p>
      </div>
    ` : `
      <div class="ing-rank-list">
        ${rankedList.map((item) => {
          const rank = item.rank;
          const rankClass = rank === 1 ? 'rank-1' : (rank === 2 ? 'rank-2' : (rank === 3 ? 'rank-3' : 'rank-other'));
          const pkmDisplayName = window.I18N?.getPokemonName?.(item.name) || (window.I18N?.field?.(item, 'name') ?? item.name);
          const ribbonPct = item.ribbonSpeedPct || 12;
          const ribbonTitleSuffix = item.isRibbon2000h
            ? ` · ${window.I18N?.t?.('wiki.ldr_ribbon_2000h_tooltip', { pct: ribbonPct }) ?? `2000h 睡飽飽獎章 (幫速 -${ribbonPct}%)`}`
            : '';

          return `
            <div class="ing-rank-card ${rankClass} ${item.isRibbon2000h ? 'is-ribbon-2000h' : ''}"${item.isRibbon2000h ? ` data-ribbon-2000h="1" data-ribbon-pct="${ribbonPct}"` : ''} title="${pkmDisplayName} (${item.recipe}) · ${item.count} ${perDayText}${ribbonTitleSuffix}">
              <div class="ing-rank-left">
                <div class="ing-rank-num ${rankClass}">
                  #${rank}
                </div>
                <div class="ing-rank-avatar-box ${rankClass} ${item.isRibbon2000h ? 'is-ribbon-2000h' : ''}">
                  <img src="${_resolveImg(item.icon)}" class="ing-rank-avatar-img" width="32" height="32" alt="${pkmDisplayName}" loading="lazy" decoding="async" data-orig="${item.icon || ''}">
                </div>
                <span class="node-recipe-tag-inline recipe-tag-${item.recipe.toLowerCase()}">${item.recipe}</span>
                ${item.isRibbon2000h ? `
                  <span class="ing-rank-ribbon-tag" title="${window.I18N?.t?.('wiki.ldr_ribbon_2000h_tooltip', { pct: ribbonPct }) ?? `2000h 睡飽飽獎章 (幫速 -${ribbonPct}%)`}">
                    <img src="${ribbonLv4Icon}" class="ing-rank-ribbon-icon" width="12" height="12" alt="" loading="lazy" decoding="async" aria-hidden="true">
                    <span>${window.I18N?.t?.('wiki.ldr_ribbon_2000h_chip', { pct: ribbonPct }) ?? `2000h -${ribbonPct}%`}</span>
                  </span>
                ` : ''}
              </div>
              <div class="ing-rank-right">
                <span class="ing-rank-yield-line"><span class="ing-rank-yield-num">${item.count}</span><span class="ing-rank-yield-unit">${spacePerDayText}</span></span>
                ${item.skillBonus > 0 ? `
                  <span class="ing-rank-split-line" title="${window.I18N?.t?.('wiki.ui_ing_split_title', { drop: item.dropCount, skill: item.skillBonus }) ?? `食材掉落: ${item.dropCount} + 技能獲取: ${item.skillBonus}`}">
                    <span class="split-drop">${item.dropCount}</span>+<span class="split-skill">${item.skillBonus}</span>
                  </span>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    modal.innerHTML = `
      <div class="ing-rank-dialog" onclick="event.stopPropagation()">
        <div class="ing-rank-header">
          <div class="ing-rank-title-group">
            <img src="${resolvedIngHeaderIcon}" class="ing-rank-header-icon" width="28" height="28" decoding="async" alt="${ingName}" data-orig="${ingData.icon || ''}">
            <div class="ing-rank-header-text">
              <div class="ing-rank-header-title">${ingName} <span class="ing-rank-header-energy">[${window.I18N?.t?.('wiki.ui_energy_label') ?? '能量'} ${ingData.energy || ''}]</span></div>
              <div class="ing-rank-header-sub"><span>${window.I18N?.t?.('wiki.ui_key_dish_colon') ?? '核心大菜：'}</span>${resolvedDishIcon ? `<img src="${resolvedDishIcon}" class="ing-rank-dish-icon" width="22" height="22" alt="${dishName}" title="${dishName}" loading="lazy" decoding="async" data-orig="${dishIcon || ''}">` : `<span>${dishName}</span>`}<span>(${dishInfo.need}${window.I18N?.t?.('wiki.ui_per_meal') ?? '顆/餐'}) · ${window.I18N?.t?.('wiki.ui_ideal_energy') ?? '滿活力 (0.45x)'} · ${rankingList.length} ${window.I18N?.t?.('wiki.ui_pkm_count_suffix') ?? '隻寶可夢'}</span></div>
            </div>
          </div>
          <button type="button" class="ing-rank-close-btn" onclick="window.WikiDB.closeIngredientRankingModal()" title="${window.I18N?.t?.('wiki.ui_close') ?? '關閉'}" aria-label="Close">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="ing-rank-body">
          ${itemsHTML}
        </div>
      </div>
    `;

    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    modal.style.display = 'flex';
    modal.onclick = closeIngredientRankingModal;

    if (typeof document.addEventListener === 'function') {
      if (_activeIngRankEscHandler && typeof document.removeEventListener === 'function') {
        document.removeEventListener('keydown', _activeIngRankEscHandler);
      }
      _activeIngRankEscHandler = (e) => {
        if (e.key === 'Escape') {
          closeIngredientRankingModal();
        }
      };
      document.addEventListener('keydown', _activeIngRankEscHandler);
    }
  }

  function closeIngredientRankingModal() {
    if (typeof document !== 'undefined') {
      if (_activeIngRankEscHandler && typeof document.removeEventListener === 'function') {
        document.removeEventListener('keydown', _activeIngRankEscHandler);
        _activeIngRankEscHandler = null;
      }
      if (document.body && document.body.classList && typeof document.body.classList.remove === 'function') {
        document.body.classList.remove('ing-rank-modal-open');
      }
    }
    const modal = document.getElementById('wiki-ingredient-ranking-modal');
    if (!modal) return;
    const wipe = () => { modal.innerHTML = ''; };
    if (typeof window.animateOverlayClose === 'function') {
      window.animateOverlayClose(modal, wipe);
    } else {
      modal.style.display = 'none';
      wipe();
    }
  }

  // 4. 切換蓄力次數 (0 ~ 10)
  function switchChargeStock(stackNum) {
    stackNum = parseInt(stackNum, 10) || 0;
    const chips = document.querySelectorAll('[data-stack-target]');
    chips.forEach(c => {
      if (parseInt(c.getAttribute('data-stack-target'), 10) === stackNum) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });

    const chargeSkill = MAIN_SKILLS_DATA.find(s => s.id === 'charge_stock_s');
    if (chargeSkill && chargeSkill.matrix && chargeSkill.matrix[stackNum]) {
      const vals = chargeSkill.matrix[stackNum].vals;
      const unit = window.I18N?.t?.('wiki.ui_strength_unit') ?? '能量';

      // 更新 Hero 雙核心看板
      const heroBase = document.getElementById('hero-base-charge_stock_s');
      const heroMax = document.getElementById('hero-max-charge_stock_s');
      if (heroBase) heroBase.textContent = `${vals[0].toLocaleString()} ${unit}`;
      if (heroMax) heroMax.textContent = `${vals[6].toLocaleString()} ${unit}`;

      // 更新 Stepper 階梯列表
      const stepper = document.getElementById('skill-stepper-charge_stock_s');
      if (stepper) {
        stepper.innerHTML = vals.map((v, i) => {
          const lv = i + 1;
          const isMax = lv === 7;
          return `
            <div class="skill-step-item ${isMax ? 'item-max' : ''}">
              <span class="step-tag-badge">Lv.${lv}</span>
              <span class="step-val-text">${v.toLocaleString()} ${unit}</span>
            </div>
          `;
        }).join('');
      }
    }
  }

  // 5. 切換幫手加速同屬種類數 (0 ~ 5)
  function switchHelperBoost(kindNum) {
    kindNum = parseInt(kindNum, 10) || 0;
    const chips = document.querySelectorAll('[data-boost-kind]');
    chips.forEach(c => {
      if (parseInt(c.getAttribute('data-boost-kind'), 10) === kindNum) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });

    const boostSkill = MAIN_SKILLS_DATA.find(s => s.id === 'helper_boost_type');
    if (boostSkill && boostSkill.matrix && boostSkill.matrix[kindNum]) {
      const vals = boostSkill.matrix[kindNum].vals;
      const unit = window.I18N?.t?.('wiki.ui_helps_unit') ?? '次幫忙';

      // 更新 Hero 雙核心看板
      const heroBase = document.getElementById('hero-base-helper_boost_type');
      const heroMax = document.getElementById('hero-max-helper_boost_type');
      if (heroBase) heroBase.textContent = `${vals[0]} ${unit}`;
      if (heroMax) heroMax.textContent = `${vals[5]} ${unit}`;

      // 更新 Stepper 階梯列表
      const stepper = document.getElementById('skill-stepper-helper_boost_type');
      if (stepper) {
        stepper.innerHTML = vals.map((v, i) => {
          const lv = i + 1;
          const isMax = lv === 6;
          return `
            <div class="skill-step-item ${isMax ? 'item-max' : ''}">
              <span class="step-tag-badge">Lv.${lv}</span>
              <span class="step-val-text">${v} ${unit}</span>
            </div>
          `;
        }).join('');
      }
    }
  }

  // 5.0 方案 C: 點擊卡片展開 / 收合主技能各等級階梯清單
  function toggleSkillCard(cardEl, skillId, event) {
    if (event) {
      const target = event.target;
      // 避免點擊互動式按鈕、晶片、對照表或展開/收合子按鈕時觸發卡片折疊
      if (target && target.closest && target.closest('button, a, input, select, .wiki-table-wrapper, .stack-chip-btn, .wiki-toggle-detail-btn')) {
        return;
      }
    }
    const card = cardEl || document.getElementById(`skill-card-${skillId}`);
    if (!card) return;
    card.classList.toggle('is-expanded');
  }

  function toggleSkillStepper(skillId) {
    const card = document.getElementById(`skill-card-${skillId}`);
    if (card) {
      card.classList.toggle('is-expanded');
    }
  }

  // 5.1 樹果能量動態等級 (Lv.1 ~ POKEMON_LEVEL_CAP)、島嶼加成 (0% ~ ISLAND_BONUS_CAP) 與 順果 2x 計算 (持久化保存)
  const _WIKI_FALLBACK_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

  function _getWikiGameConfig() {
    return (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
           (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  }

  function _getWikiCaps() {
    const gc = _getWikiGameConfig();
    return (gc && typeof gc.getCaps === 'function' ? gc.getCaps() : null) || _WIKI_FALLBACK_CAPS;
  }

  const STORAGE_KEY_BERRY_LEVEL = 'pksleep_wiki_berry_level';
  const STORAGE_KEY_BERRY_ISLAND = 'pksleep_wiki_berry_island';

  let currentBerryLevel = 1;
  let currentIslandBonus = 0;
  let isFavoriteBerry2x = false;

  function loadPersistedBerrySettings() {
    try {
      if (typeof localStorage === 'undefined') return;
      const caps = _getWikiCaps();
      const pokeCap = caps.POKEMON_LEVEL_CAP || _WIKI_FALLBACK_CAPS.POKEMON_LEVEL_CAP;
      const islandCap = caps.ISLAND_BONUS_CAP !== undefined ? caps.ISLAND_BONUS_CAP : _WIKI_FALLBACK_CAPS.ISLAND_BONUS_CAP;
      const savedLv = localStorage.getItem(STORAGE_KEY_BERRY_LEVEL);
      if (savedLv !== null) {
        const parsedLv = parseInt(savedLv, 10);
        if (!isNaN(parsedLv) && parsedLv >= 1 && parsedLv <= pokeCap) {
          currentBerryLevel = parsedLv;
        }
      }
      const savedIsland = localStorage.getItem(STORAGE_KEY_BERRY_ISLAND);
      if (savedIsland !== null) {
        const parsedIsland = parseInt(savedIsland, 10);
        if (!isNaN(parsedIsland) && parsedIsland >= 0 && parsedIsland <= islandCap) {
          currentIslandBonus = parsedIsland;
        }
      }
    } catch (e) {
      console.warn('Failed to load persisted berry settings from localStorage:', e);
    }
  }

  // 初始載入持久化設定
  loadPersistedBerrySettings();

  function calcBerryEnergy(base, lv, islandBonus, isFav) {
    const baseAtLv = Math.round(Math.max(base + (lv - 1), base * Math.pow(1.025, lv - 1)));
    const islandFactor = 1 + ((parseInt(islandBonus, 10) || 0) / 100);
    const favFactor = isFav ? 2 : 1;
    return Math.round(baseAtLv * islandFactor * favFactor);
  }

  function updateBerryLevel(val) {
    const caps = _getWikiCaps();
    const pokeCap = caps.POKEMON_LEVEL_CAP || 70;
    currentBerryLevel = Math.min(Math.max(parseInt(val, 10) || 1, 1), pokeCap);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY_BERRY_LEVEL, currentBerryLevel.toString());
      }
    } catch (e) {}
    const displayEl = document.getElementById('berry-level-display');
    if (displayEl) displayEl.textContent = `Lv. ${currentBerryLevel}`;
    const sliderEl = document.getElementById('berry-level-slider');
    if (sliderEl) {
      sliderEl.min = '1';
      sliderEl.max = String(pokeCap);
      if (parseInt(sliderEl.value, 10) !== currentBerryLevel) {
        sliderEl.value = currentBerryLevel;
      }
    }
    refreshBerryNodes();
  }

  function updateBerryIsland(val) {
    const caps = _getWikiCaps();
    const islandCap = caps.ISLAND_BONUS_CAP !== undefined ? caps.ISLAND_BONUS_CAP : _WIKI_FALLBACK_CAPS.ISLAND_BONUS_CAP;
    const islandStep = caps.ISLAND_BONUS_STEP || _WIKI_FALLBACK_CAPS.ISLAND_BONUS_STEP;
    currentIslandBonus = Math.min(Math.max(parseInt(val, 10) || 0, 0), islandCap);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY_BERRY_ISLAND, currentIslandBonus.toString());
      }
    } catch (e) {}
    const displayEl = document.getElementById('berry-island-display');
    if (displayEl) displayEl.textContent = `+${currentIslandBonus}%`;
    const sliderEl = document.getElementById('berry-island-slider');
    if (sliderEl) {
      sliderEl.min = '0';
      sliderEl.max = String(islandCap);
      sliderEl.step = String(islandStep);
      if (parseInt(sliderEl.value, 10) !== currentIslandBonus) {
        sliderEl.value = currentIslandBonus;
      }
    }
    refreshBerryNodes();
  }

  function toggleBerryFavorite(checked) {
    isFavoriteBerry2x = !!checked;
    refreshBerryNodes();
  }

  function refreshBerryNodes() {
    const grid = document.getElementById('values-berry-grid');
    if (!grid) return;
    const gc = _getWikiGameConfig();
    const sortedBerries = (gc && typeof gc.sortBerriesByEnergyAsc === 'function')
      ? gc.sortBerriesByEnergyAsc(BERRY_VALUES_DATA, b => b.id || b.name)
      : BERRY_VALUES_DATA;
    grid.innerHTML = sortedBerries.map(b => {
      const energy1x = calcBerryEnergy(b.energy, currentBerryLevel, currentIslandBonus, false);
      const energy2x = calcBerryEnergy(b.energy, currentBerryLevel, currentIslandBonus, true);
      const bName = window.I18N?.getBerryName?.(b.name) || (window.I18N?.text?.(b.name) ?? b.name);
      const bType = window.I18N?.getTypeName?.(b.type) || (window.I18N?.text?.(b.type) ?? b.type);
      const bonusStr = currentIslandBonus > 0 ? (window.I18N?.t?.('wiki.ui_island_bonus_inline', { bonus: currentIslandBonus }) ?? ` +${currentIslandBonus}%島嶼`) : '';
      const bIconUrl = (b.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(b.icon)
        : (b.icon || '');
      return `
        <div class="value-compact-node" title="${bName} (${bType}) - Lv.${currentBerryLevel}${bonusStr} | ${window.I18N?.t?.('wiki.ui_base_label') ?? '基礎'}: ${energy1x} / ${window.I18N?.t?.('wiki.ui_fav_2x') ?? '順果 2x'}: ${energy2x}">
          <img src="${bIconUrl}" class="value-compact-icon" width="32" height="32" loading="lazy" decoding="async" alt="${bName}">
          <span class="value-compact-energy berry-val" title="${window.I18N?.t?.('wiki.ui_base_energy_1x') ?? '基礎能量 (1x)'}"><span class="energy-multiplier-prefix">1x</span> ${energy1x}</span>
          <span class="value-compact-energy berry-val-fav" title="${window.I18N?.t?.('wiki.ui_fav_energy_2x') ?? '順果 2x 能量'}"><span class="energy-multiplier-prefix">2x</span> ${energy2x}</span>
        </div>
      `;
    }).join('');
  }

  // 6. 展開/收合詳細對照表
  function toggleDetailTable(targetId) {
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const isHidden = targetEl.style.display === 'none' || targetEl.style.display === '' || window.getComputedStyle(targetEl).display === 'none';
      targetEl.style.setProperty('display', isHidden ? 'block' : 'none', 'important');
    }
  }

  // 7. 主技能發動機率計算機重新計算
  function recalcTriggerChance() {
    const subskillSelect = document.getElementById('calc-subskill-select');
    const natureSelect   = document.getElementById('calc-nature-select');
    const resultVal      = document.getElementById('calc-result-val');
    const resultBadge    = document.getElementById('calc-result-badge');

    if (!subskillSelect || !natureSelect || !resultVal || !resultBadge) return;

    const subskillBonus = parseFloat(subskillSelect.value) || 0;
    const natureMult    = parseFloat(natureSelect.value) || 1.0;
    const totalMult     = (1 + subskillBonus) * natureMult;

    resultVal.textContent = totalMult.toFixed(3) + (window.I18N?.t?.('wiki.ui_mult_x') ?? ' 倍');

    let grade = window.I18N?.t?.('wiki.ui_grade_a_good') ?? 'A (良好)';
    let gradeCls = 'grade-a';

    if (totalMult >= 1.8) {
      grade = window.I18N?.t?.('wiki.ui_grade_sss') ?? 'SSS (頂級發動極限)';
      gradeCls = 'grade-sss';
    } else if (totalMult >= 1.6) {
      grade = window.I18N?.t?.('wiki.ui_grade_ss') ?? 'SS (優秀極限)';
      gradeCls = 'grade-ss';
    } else if (totalMult >= 1.5) {
      grade = window.I18N?.t?.('wiki.ui_grade_s') ?? 'S (雙副技極高)';
      gradeCls = 'grade-s';
    } else if (totalMult >= 1.35) {
      grade = window.I18N?.t?.('wiki.ui_grade_a') ?? 'A (單STM無性格)';
      gradeCls = 'grade-a';
    } else if (totalMult >= 1.15) {
      grade = window.I18N?.t?.('wiki.ui_grade_b') ?? 'B (微幅加成)';
      gradeCls = 'grade-b';
    } else if (totalMult >= 1.0) {
      grade = window.I18N?.t?.('wiki.ui_grade_c') ?? 'C (基準線附近)';
      gradeCls = 'grade-c';
    } else if (totalMult >= 0.9) {
      grade = window.I18N?.t?.('wiki.ui_grade_d') ?? 'D (受性格下修影響)';
      gradeCls = 'grade-d';
    } else {
      grade = window.I18N?.t?.('wiki.ui_grade_e') ?? 'E (嚴重受阻)';
      gradeCls = 'grade-e';
    }

    resultBadge.className = `calc-result-badge ${gradeCls}`;
    resultBadge.textContent = grade;
  }

  // 8a. 依目前等級自動選取下一個最近可達成的目標等級
  function autoSelectNextSleepTarget(curLv, targetLvInput) {
    if (!targetLvInput) return;
    let optionLevels = [];
    if (targetLvInput.options && targetLvInput.options.length > 0) {
      optionLevels = Array.from(targetLvInput.options)
        .map(opt => parseInt(opt.value, 10))
        .filter(n => Number.isFinite(n))
        .sort((a, b) => a - b);
    }
    if (optionLevels.length === 0) {
      const caps = _getWikiCaps();
      const fallback = (caps && Array.isArray(caps.SLEEP_EXP_TARGET_LEVELS) && caps.SLEEP_EXP_TARGET_LEVELS.length > 0)
        ? caps.SLEEP_EXP_TARGET_LEVELS
        : [30, 50, 60, 70, 80, 100];
      optionLevels = fallback.map(n => parseInt(n, 10)).filter(n => Number.isFinite(n)).sort((a, b) => a - b);
    }
    if (optionLevels.length === 0) return;
    const nextLv = optionLevels.find(lv => lv > curLv) || optionLevels[optionLevels.length - 1];
    const nextVal = String(nextLv);
    if (targetLvInput.value !== nextVal) {
      targetLvInput.value = nextVal;
      if (typeof targetLvInput.dispatchEvent === 'function' && typeof Event === 'function') {
        targetLvInput.dispatchEvent(new Event('sync-ui'));
      }
    }
  }

  function handleSleepCurLvInput() {
    const curLvInput = document.getElementById('calc-sleep-cur-lv');
    const targetLvInput = document.getElementById('calc-sleep-target-lv');
    if (curLvInput && targetLvInput) {
      const raw = String(curLvInput.value || '').trim();
      const parsed = parseInt(raw, 10);
      if (raw !== '' && Number.isFinite(parsed) && parsed >= 1) {
        const caps = _getWikiCaps();
        const maxCurLv = Math.max(1, (caps.THEORETICAL_MAX_LEVEL || 100) - 1);
        const clamped = Math.min(maxCurLv, Math.max(1, parsed));
        autoSelectNextSleepTarget(clamped, targetLvInput);
      }
    }
    recalcSleepDays();
  }

  // 8. 升級睡眠天數計算機重新計算 (Official Pokemon Sleep EXP Table Lv.1~80)
  function recalcSleepDays() {
    const curLvInput    = document.getElementById('calc-sleep-cur-lv');
    const targetLvInput = document.getElementById('calc-sleep-target-lv');
    const expSubskill   = document.getElementById('calc-sleep-exp-subskill');
    const natureSelect  = document.getElementById('calc-sleep-nature-select');
    const daysResult    = document.getElementById('calc-sleep-days-result');
    const expResult     = document.getElementById('calc-sleep-exp-result');
    const candiesResult = document.getElementById('calc-sleep-candies-result');

    if (!curLvInput || !targetLvInput || !daysResult || !expResult) return;

    // 官方 Pokemon Sleep 各等級累積所需 EXP 資料庫 (Lv.1 ~ Lv.80)
    // 依據 WikiWiki 與 RaenonX 實測解包正本
    const cumulativeExp = [
      0,     0,     54,    125,   233,   361,   525,   727,   971,   1245,  1560,
      1905,  2281,  2688,  3107,  3536,  3976,  4430,  4899,  5382,  5879,
      6394,  6931,  7489,  8068,  8668,  9290,  9933,  10598, 11284, 11992,
      12721, 13469, 14235, 15020, 15823, 16644, 17483, 18340, 19215, 20108,
      21018, 21946, 22891, 23854, 24834, 25831, 26846, 27878, 28927, 29993,
      31355, 32917, 34664, 36610, 38805, 41084, 43488, 46021, 48687, 51493,
      54358, 57280, 60257, 63286, 66363, 69458, 72574, 75718, 78907, 82162,
      85492, 88902, 92402, 96002, 99712, 103542, 107502, 111602, 115852, 120262
    ];

    let cur = parseInt(curLvInput.value, 10) || 1;
    let target = parseInt(targetLvInput.value, 10) || 30;

    const caps = _getWikiCaps();
    const maxTheoretical = caps.THEORETICAL_MAX_LEVEL || 100;
    const maxCurLv = Math.max(1, maxTheoretical - 1);

    if (cur < 1) cur = 1;
    if (cur > maxCurLv) cur = maxCurLv;
    if (target < 2) target = 30;
    if (target > maxTheoretical) target = maxTheoretical;

    function getCumulativeExpAt(lv) {
      if (lv <= 80) return cumulativeExp[lv] || 0;
      const exp80 = cumulativeExp[80] || 120262;
      return Math.round(exp80 + ((lv - 80) / 20) * (215000 - exp80));
    }

    // 經驗值類型: 600型 1.0 / 900型(準神) 1.5 / 1080型(神獸) 1.8 / 1320型(幻) 2.2
    // ponytail: 累計值乘倍率四捨五入, 與 Pokebip/WikiWiki 實表誤差 <=1 EXP; 要逐點精準需內嵌三張實表
    const expTypeSelect = document.getElementById('calc-sleep-exp-type');
    const expTypeMult = parseFloat(expTypeSelect ? expTypeSelect.value : 1.0) || 1.0;
    const curExp = Math.round(getCumulativeExpAt(cur) * expTypeMult);
    const targetExp = Math.round(getCumulativeExpAt(target) * expTypeMult);
    const baseExpNeeded = Math.max(0, targetExp - curExp);

    let dailyExp = 100;
    if (expSubskill && expSubskill.checked) dailyExp *= 1.14;
    const natureFactor = parseFloat(natureSelect ? natureSelect.value : 1.0) || 1.0;
    dailyExp *= natureFactor;

    const daysNeeded = baseExpNeeded > 0 ? Math.ceil(baseExpNeeded / dailyExp) : 0;

    // 糖果換算 (Candy calculation):
    // 基礎 1 顆 25 EXP; 性格修正: +18% -> 30 EXP (25*1.18=29.5->30), -18% -> 21 EXP (25*0.82=20.5->21)
    const expPerCandy = Math.round(25 * natureFactor);
    const candiesNeeded = baseExpNeeded > 0 ? Math.ceil(baseExpNeeded / expPerCandy) : 0;

    if (baseExpNeeded === 0) {
      daysResult.textContent = window.I18N?.t?.('wiki.ui_sleep_0_days') ?? '0 天';
      expResult.textContent = window.I18N?.t?.('wiki.ui_sleep_reached') ?? '已達目標等級, 無需額外 EXP';
      if (candiesResult) {
        candiesResult.textContent = window.I18N?.t?.('wiki.ui_sleep_0_candies') ?? '無需額外糖果';
      }
    } else {
      daysResult.textContent = daysNeeded.toLocaleString() + (window.I18N?.t?.('wiki.ui_space_days') ?? ' 天');
      expResult.textContent = window.I18N?.t?.('wiki.ui_sleep_approx_exp', { exp: baseExpNeeded.toLocaleString() })
        ?? `約需 ${baseExpNeeded.toLocaleString()} EXP`;
      if (candiesResult) {
        candiesResult.textContent = window.I18N?.t?.('wiki.ui_sleep_approx_candies', { candies: candiesNeeded.toLocaleString(), per: expPerCandy })
          ?? `約需 ${candiesNeeded.toLocaleString()} 顆糖果 (每顆 ${expPerCandy} EXP)`;
      }
    }
  }

  // 9. 初始化升級天數計算機自訂下拉選單
  function initCalcCustomSelects() {
    if (typeof window === 'undefined' || typeof window.setupCustomSelect !== 'function') return;
    const targetSelect = document.getElementById('calc-sleep-target-lv');
    const natureSelect = document.getElementById('calc-sleep-nature-select');
    if (targetSelect && !targetSelect._customized) {
      window.setupCustomSelect(targetSelect);
    }
    if (natureSelect && !natureSelect._customized) {
      window.setupCustomSelect(natureSelect);
    }
    const expTypeSelect = document.getElementById('calc-sleep-exp-type');
    if (expTypeSelect && !expTypeSelect._customized) {
      window.setupCustomSelect(expTypeSelect);
    }
  }

  // --- 綁定直接節點事件 (Direct DOM Event Listeners) ---
  function bindAllEvents() {
    // 1. 綁定二級子分頁切換按鈕
    document.querySelectorAll('.wiki-subtab-btn').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const tab = this.getAttribute('data-subtab');
        switchWikiSubTab(tab);
      };
    });

    // 2. 綁定技能類型篩選按鈕
    document.querySelectorAll('[data-skill-cat]').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const cat = this.getAttribute('data-skill-cat');
        filterWikiSkills(cat);
      };
    });

    // 3. 綁定食材天梯篩選按鈕
    document.querySelectorAll('[data-ing-filter]').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const ing = this.getAttribute('data-ing-filter');
        filterWikiIngredients(ing);
      };
    });

    // 4. 綁定蓄力次數快速切換按鈕
    document.querySelectorAll('[data-stack-target]').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const num = parseInt(this.getAttribute('data-stack-target'), 10) || 0;
        switchChargeStock(num);
      };
    });

    // 5. 綁定幫手加速種類快速切換按鈕
    document.querySelectorAll('[data-boost-kind]').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const num = parseInt(this.getAttribute('data-boost-kind'), 10) || 0;
        switchHelperBoost(num);
      };
    });

    // 6. 綁定展開/收合詳細對照表
    document.querySelectorAll('[data-toggle-target]').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const targetId = this.getAttribute('data-toggle-target');
        toggleDetailTable(targetId);
      };
    });

    // 7. 主技能發動機率計算機表單改由 bindGlobalDelegationFallback 統一委派處理，避免重複觸發

    // 8. 綁定睡眠天數升級計算器表單的選取體驗（input/change 由 bindGlobalDelegationFallback 統一委派）
    const curLvInput = document.getElementById('calc-sleep-cur-lv');
    if (curLvInput) {
      curLvInput.addEventListener('focus', function () {
        if (typeof this.select === 'function') this.select();
      });
      curLvInput.addEventListener('click', function () {
        if (typeof this.select === 'function') this.select();
      });
    }

    // 9. 綁定天梯篩選側邊欄手勢右滑關閉 (Swipe Right to Close)
    const ladderSidebar = document.getElementById('ladder-filter-sidebar');
    if (ladderSidebar) {
      if (typeof window.bindSidebarSwipeRightToClose === 'function') {
        window.bindSidebarSwipeRightToClose(ladderSidebar, () => closeLadderSidebar());
      } else {
        let startX = 0, startY = 0, startTime = 0;
        ladderSidebar.addEventListener('touchstart', (e) => {
          if (!e.touches || !e.touches[0]) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          startTime = Date.now();
        }, { passive: true });
        ladderSidebar.addEventListener('touchend', (e) => {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          const diffX = e.changedTouches[0].clientX - startX;
          const diffY = e.changedTouches[0].clientY - startY;
          const elapsed = Date.now() - startTime;
          if (diffX > 35 && (diffX > Math.abs(diffY) * 1.05 || (elapsed < 350 && diffX > 25))) {
            if (!ladderSidebar.classList.contains('collapsed')) {
              closeLadderSidebar();
            }
          }
        }, { passive: true });
      }
    }

    const skillLadderSidebar = document.getElementById('skill-ladder-filter-sidebar');
    if (skillLadderSidebar && typeof window.bindSidebarSwipeRightToClose === 'function') {
      window.bindSidebarSwipeRightToClose(skillLadderSidebar, () => {
        if (window.WikiSkillLadder && typeof window.WikiSkillLadder.closeSidebar === 'function') {
          window.WikiSkillLadder.closeSidebar();
        } else if (typeof window.closeSkillLadderSidebar === 'function') {
          window.closeSkillLadderSidebar();
        }
      });
    }
  }

  // --- 全域事件委託備援 (Global Event Delegation Fallback) ---
  let isDelegationBound = false;
  function bindGlobalDelegationFallback() {
    if (isDelegationBound) return;
    isDelegationBound = true;

    document.addEventListener('click', (e) => {
      const subtabBtn = e.target.closest('.wiki-subtab-btn');
      if (subtabBtn) {
        if (typeof subtabBtn.onclick === 'function' || subtabBtn.getAttribute('onclick')) return;
        switchWikiSubTab(subtabBtn.getAttribute('data-subtab'));
        return;
      }

      const skillPillBtn = e.target.closest('[data-skill-cat]');
      if (skillPillBtn) {
        filterWikiSkills(skillPillBtn.getAttribute('data-skill-cat'));
        return;
      }

      const ingPillBtn = e.target.closest('[data-ing-filter]');
      if (ingPillBtn) {
        filterWikiIngredients(ingPillBtn.getAttribute('data-ing-filter'));
        return;
      }

      const stackChipBtn = e.target.closest('[data-stack-target]');
      if (stackChipBtn) {
        switchChargeStock(parseInt(stackChipBtn.getAttribute('data-stack-target'), 10) || 0);
        return;
      }

      const ladderViewBtn = e.target.closest('[data-ladder-view]');
      if (ladderViewBtn) {
        switchLadderView(ladderViewBtn.getAttribute('data-ladder-view'));
        return;
      }

      const boostKindBtn = e.target.closest('[data-boost-kind]');
      if (boostKindBtn) {
        switchHelperBoost(parseInt(boostKindBtn.getAttribute('data-boost-kind'), 10) || 0);
        return;
      }

      const toggleBtn = e.target.closest('[data-toggle-target]');
      if (toggleBtn) {
        toggleDetailTable(toggleBtn.getAttribute('data-toggle-target'));
        return;
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target && (e.target.id === 'calc-subskill-select' || e.target.id === 'calc-nature-select')) {
        recalcTriggerChance();
      }
      if (e.target && (e.target.id === 'calc-sleep-exp-subskill' || e.target.id === 'calc-sleep-incense' || e.target.id === 'calc-sleep-nature-select')) {
        recalcSleepDays();
      }
      if (e.target && e.target.id === 'berry-favorite-toggle') {
        toggleBerryFavorite(e.target.checked);
      }
      if (e.target && e.target.id === 'ladder-ing-m-toggle') {
        toggleLadderIngM(e.target.checked);
      }
      if (e.target && e.target.id === 'ladder-skill-draw-toggle') {
        toggleLadderSkillDrawExpected(e.target.checked);
      }
      if (e.target && e.target.id === 'ladder-speed-m-toggle') {
        toggleLadderSpeedM(e.target.checked);
      }
      if (e.target && e.target.id === 'ladder-nature-ing-toggle') {
        toggleLadderNatureIng(e.target.checked);
      }
      if (e.target && e.target.id === 'ladder-nature-speed-toggle') {
        toggleLadderNatureSpeed(e.target.checked);
      }
    });

    let _berrySliderRafId = null;
    let _pendingBerryLevelVal = null;
    let _pendingBerryIslandVal = null;

    function flushBerrySliderRaf() {
      _berrySliderRafId = null;
      if (_pendingBerryLevelVal !== null) {
        const val = _pendingBerryLevelVal;
        _pendingBerryLevelVal = null;
        updateBerryLevel(val);
      }
      if (_pendingBerryIslandVal !== null) {
        const val = _pendingBerryIslandVal;
        _pendingBerryIslandVal = null;
        updateBerryIsland(val);
      }
    }

    function scheduleBerrySliderRaf() {
      if (_berrySliderRafId !== null) return;
      const raf = (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function')
        ? window.requestAnimationFrame.bind(window)
        : (fn) => setTimeout(fn, 0);
      _berrySliderRafId = raf(flushBerrySliderRaf);
    }

    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'calc-sleep-cur-lv') {
        handleSleepCurLvInput();
      } else if (e.target && e.target.id === 'calc-sleep-target-lv') {
        recalcSleepDays();
      }
      if (e.target && e.target.id === 'berry-level-slider') {
        const displayEl = document.getElementById('berry-level-display');
        if (displayEl) displayEl.textContent = `Lv. ${parseInt(e.target.value, 10) || 1}`;
        _pendingBerryLevelVal = e.target.value;
        scheduleBerrySliderRaf();
      }
      if (e.target && e.target.id === 'berry-island-slider') {
        const displayEl = document.getElementById('berry-island-display');
        if (displayEl) displayEl.textContent = `+${parseInt(e.target.value, 10) || 0}%`;
        _pendingBerryIslandVal = e.target.value;
        scheduleBerrySliderRaf();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSleepStylePopover();
      }
    });
  }

  // --- 7.5. 全睡姿獲取研究點數與夢之碎片資料庫 (Sleep Styles EXP & Shards DB) ---
  const SLEEP_STYLES_DATA = {};

  let dynamicSleepStyles = null;
  const CACHE_KEY_SLEEP_STYLES_JSON = 'pksleep_cache_sleep_styles_json';

  function notifySleepStylesUpdated() {
    try {
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
        window.dispatchEvent(new CustomEvent('sleep-styles-updated'));
      }
    } catch (e) {}
  }

  function loadDynamicSleepStyles() {
    // 1. 優先讀取本機快取 (LocalStorage 同步快取路徑 + IndexedDB 非同步快取)，達成 0ms 瞬時載入與零額外下載
    let hasSyncCache = false;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const cachedRaw = window.localStorage.getItem(CACHE_KEY_SLEEP_STYLES_JSON);
        if (cachedRaw) {
          const parsedSync = JSON.parse(cachedRaw);
          if (parsedSync && parsedSync.byName) {
            dynamicSleepStyles = parsedSync.byName;
            _sleepStyleCacheHasDyn = false;
            hasSyncCache = true;
          }
        }
      }
    } catch (e) {}

    (async () => {
      try {
        if (typeof window !== 'undefined' && !hasSyncCache && window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
          const parsed = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_SLEEP_STYLES_JSON);
          if (parsed && parsed.byName) {
            const prevJson = dynamicSleepStyles ? JSON.stringify(dynamicSleepStyles) : '';
            const nextJson = JSON.stringify(parsed.byName);
            dynamicSleepStyles = parsed.byName;
            _sleepStyleCacheHasDyn = false;
            if (prevJson !== nextJson) {
              notifySleepStylesUpdated();
            }
          }
        }
      } catch (e) {}

      if (typeof fetch === 'undefined') return;
      const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
      const candidates = [
        `${base}data/sleep_styles.json`,
        `data/sleep_styles.json`,
        `../data/sleep_styles.json`,
        `${base}sleep_styles.json`,
        `sleep_styles.json`,
        `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/sleep_styles.json`
      ];

      let remoteHash = '';
      if (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.checkFileNeedsUpdate === 'function') {
        try {
          const check = await window.DataCacheManager.checkFileNeedsUpdate('sleep_styles.json', CACHE_KEY_SLEEP_STYLES_JSON, false);
          remoteHash = check.remoteHash || '';
          if (dynamicSleepStyles && Object.keys(dynamicSleepStyles).length >= 250 && !check.needsUpdate) {
            return;
          }
        } catch (e) {}
      }

      for (const url of candidates) {
        try {
          const fetchUrl = remoteHash ? `${url}?v=${encodeURIComponent(remoteHash)}` : url;
          const res = await fetch(fetchUrl, { cache: 'default' });
          if (res && res.ok) {
            const rawText = await res.text();
            const data = JSON.parse(rawText);
            if (data && data.byName && Object.keys(data.byName).length >= 250) {
              const prevJson = dynamicSleepStyles ? JSON.stringify(dynamicSleepStyles) : '';
              const nextJson = JSON.stringify(data.byName);
              dynamicSleepStyles = data.byName;
              _sleepStyleCacheHasDyn = false;
              if (prevJson !== nextJson) {
                notifySleepStylesUpdated();
              }
              try {
                if (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.saveCachedJson === 'function') {
                  window.DataCacheManager.saveCachedJson(CACHE_KEY_SLEEP_STYLES_JSON, 'sleep_styles.json', data, remoteHash);
                } else if (typeof window !== 'undefined' && window.localStorage) {
                  window.localStorage.setItem(CACHE_KEY_SLEEP_STYLES_JSON, rawText);
                }
                if (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.markFileUpdated === 'function') {
                  window.DataCacheManager.markFileUpdated('sleep_styles.json', remoteHash);
                }
              } catch (e) {}
              break;
            }
          }
        } catch (e) {}
      }
    })();
  }
  loadDynamicSleepStyles();

  const _sleepStyleCache = Object.create(null);
  let _sleepStyleCacheHasDyn = false;

  function getSleepStyleData(pkmName, star) {
    if (!pkmName || !star) return null;
    const hasDyn = !!dynamicSleepStyles;
    if (hasDyn !== _sleepStyleCacheHasDyn) {
      for (const k in _sleepStyleCache) delete _sleepStyleCache[k];
      _sleepStyleCacheHasDyn = hasDyn;
    }
    const cacheKey = pkmName + ':' + star;
    const cached = _sleepStyleCache[cacheKey];
    if (cached !== undefined) return cached;

    const nameStr = String(pkmName);
    const cleanName = nameStr.replace(/（/g, '(').replace(/）/g, ')').trim();
    const fullWidthName = nameStr.replace(/\(/g, '（').replace(/\)/g, '）').trim();
    const db = dynamicSleepStyles || {};

    let entry = db[nameStr] || SLEEP_STYLES_DATA[nameStr] ||
                db[cleanName] || SLEEP_STYLES_DATA[cleanName] ||
                db[fullWidthName] || SLEEP_STYLES_DATA[fullWidthName];

    if (!entry && cleanName.includes('(')) {
      const base = cleanName.split('(')[0].trim();
      entry = db[base] || SLEEP_STYLES_DATA[base];
    }
    let res = null;
    if (entry && entry[star]) {
      const raw = entry[star];
      if (Array.isArray(raw)) {
        res = {
          star: Number(star),
          name: raw[0],
          name_en: raw[1],
          exp: raw[2],
          shards: raw[3],
          candy: raw[4],
          name_jp: raw[5] || ''
        };
      } else if (typeof raw === 'object') {
        res = {
          star: Number(star),
          name: raw.name || '',
          name_en: raw.name_en || '',
          exp: raw.exp || 0,
          shards: raw.shards || 0,
          candy: raw.candy || 0,
          name_jp: raw.name_jp || ''
        };
      }
    }
    _sleepStyleCache[cacheKey] = res;
    return res;
  }

  const _rankBadgeCache = Object.create(null);

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('appLanguageChanged', () => {
      for (const k in _rankBadgeCache) delete _rankBadgeCache[k];
    });
  }

  function formatSnorlaxRankBadge(rankStr) {
    const localeTag = window.I18N?.t?.('wiki.ui_locale_tag') ?? 'tw';
    const cacheKey = localeTag + ':' + (rankStr || '-');
    const cached = _rankBadgeCache[cacheKey];
    if (cached !== undefined) return cached;

    if (!rankStr || rankStr === '-') {
      const dashTitle = window.I18N?.t?.('wiki.ui_rank_unavailable') ?? '未出現';
      const dashHtml = `<span class="rank-badge rank-dash" title="${dashTitle}">-</span>`;
      _rankBadgeCache[cacheKey] = dashHtml;
      return dashHtml;
    }
    const parts = rankStr.trim().split(/\s+/);
    const tier = (parts[0] || '').toLowerCase();
    const num = parts[1] || '';
    const rankKeyMap = {
      basic: 'wiki.ui_rank_basic',
      great: 'wiki.ui_rank_great',
      ultra: 'wiki.ui_rank_ultra',
      master: 'wiki.ui_rank_master'
    };
    const tierKey = rankKeyMap[tier];
    const rawTierTitle = tierKey ? window.I18N?.t?.(tierKey, { num }) : rankStr;
    const tierTitle = (typeof rawTierTitle === 'string' ? rawTierTitle : String(rankStr)).trim();

    let ballSvg = '';
    if (tier === 'basic') {
      ballSvg = `<svg class="pokeball-svg ball-basic" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.2"/><path d="M 1,8 A 7,7 0 0,1 15,8 Z" fill="#ef4444"/><line x1="1" y1="8" x2="15" y2="8" stroke="#334155" stroke-width="1.2"/><circle cx="8" cy="8" r="2.2" fill="#ffffff" stroke="#334155" stroke-width="1.2"/><circle cx="8" cy="8" r="0.8" fill="#334155"/></svg>`;
    } else if (tier === 'great') {
      ballSvg = `<svg class="pokeball-svg ball-great" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.2"/><path d="M 1,8 A 7,7 0 0,1 15,8 Z" fill="#2563eb"/><path d="M 2.6,5.2 A 7,7 0 0,1 5.2,2.6 L 5.8,5.8 Z" fill="#ef4444"/><path d="M 13.4,5.2 A 7,7 0 0,0 10.8,2.6 L 10.2,5.8 Z" fill="#ef4444"/><line x1="1" y1="8" x2="15" y2="8" stroke="#1e3a8a" stroke-width="1.2"/><circle cx="8" cy="8" r="2.2" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.2"/><circle cx="8" cy="8" r="0.8" fill="#1e3a8a"/></svg>`;
    } else if (tier === 'ultra') {
      ballSvg = `<svg class="pokeball-svg ball-ultra" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/><path d="M 1,8 A 7,7 0 0,1 15,8 Z" fill="#1e293b"/><path d="M 3.2,7.5 L 4.4,2.2 L 5.8,2.4 L 4.8,7.5 Z" fill="#facc15"/><path d="M 12.8,7.5 L 11.6,2.2 L 10.2,2.4 L 11.2,7.5 Z" fill="#facc15"/><line x1="1" y1="8" x2="15" y2="8" stroke="#0f172a" stroke-width="1.2"/><circle cx="8" cy="8" r="2.2" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/><circle cx="8" cy="8" r="0.8" fill="#0f172a"/></svg>`;
    } else if (tier === 'master') {
      ballSvg = `<svg class="pokeball-svg ball-master" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#ffffff" stroke="#4c1d95" stroke-width="1.2"/><path d="M 1,8 A 7,7 0 0,1 15,8 Z" fill="#7e22ce"/><circle cx="4.5" cy="4.5" r="1.6" fill="#ec4899"/><circle cx="11.5" cy="4.5" r="1.6" fill="#ec4899"/><path d="M 6.8,3.2 L 7.2,4.8 L 8,4 L 8.8,4.8 L 9.2,3.2" fill="none" stroke="#ffffff" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="1" y1="8" x2="15" y2="8" stroke="#4c1d95" stroke-width="1.2"/><circle cx="8" cy="8" r="2.2" fill="#ffffff" stroke="#4c1d95" stroke-width="1.2"/><circle cx="8" cy="8" r="0.8" fill="#4c1d95"/></svg>`;
    } else {
      const rawHtml = `<span class="rank-badge">${rankStr}</span>`;
      _rankBadgeCache[cacheKey] = rawHtml;
      return rawHtml;
    }

    const html = `
      <span class="rank-badge rank-${tier}" title="${tierTitle}">
        ${ballSvg}
        <span class="rank-num">${num}</span>
      </span>
    `;
    _rankBadgeCache[cacheKey] = html;
    return html;
  }

  function closeSleepStylePopover() {
    if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
    const pop = document.getElementById('island-sleep-popover');
    if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
    const backdrop = document.getElementById('island-sleep-popover-backdrop');
    if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
  }

  function showSleepStylePopover(pkmName, star, rankStr, anchorEl, event) {
    if (event && event.stopPropagation) event.stopPropagation();
    closeSleepStylePopover();

    const style = getSleepStyleData(pkmName, star);
    if (!style) return;
    if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = true;

    if (!anchorEl && event && event.target) {
      anchorEl = event.target.closest('.island-sleep-cell-wrap') || event.target;
    } else if (anchorEl && anchorEl.target) {
      event = anchorEl;
      anchorEl = event.target.closest('.island-sleep-cell-wrap') || event.target;
    }

    const shardsLabel = window.I18N?.t?.('wiki.ui_sleep_shards_lbl') ?? '夢之碎片: ';
    const expLabel = window.I18N?.t?.('wiki.ui_sleep_exp_lbl') ?? '研究EXP: ';
    const candyLabel = window.I18N?.t?.('wiki.ui_sleep_candy_lbl') ?? '糖果數量: ';

    const tip = document.createElement('div');
    tip.id = 'island-sleep-popover';
    tip.className = 'island-sleep-hover-tooltip';
    tip.innerHTML = `
      <div class="island-sleep-tip-line">${shardsLabel}${style.shards}</div>
      <div class="island-sleep-tip-line">${expLabel}${style.exp}</div>
      <div class="island-sleep-tip-line">${candyLabel}${style.candy}</div>
    `;

    document.body.appendChild(tip);

    if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
      const rect = anchorEl.getBoundingClientRect();
      const tipRect = tip.getBoundingClientRect();
      let top = rect.top - tipRect.height - 8;
      let left = rect.left + (rect.width / 2) - (tipRect.width / 2);

      if (top < 8) {
        top = rect.bottom + 8;
      }
      const winWidth = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : 1024;
      const winHeight = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 768;
      if (left < 10) left = 10;
      if (left + tipRect.width > winWidth - 10) {
        left = winWidth - tipRect.width - 10;
      }
      if (top + tipRect.height > winHeight - 8) {
        top = winHeight - tipRect.height - 8;
      }

      tip.style.top = `${Math.round(top)}px`;
      tip.style.left = `${Math.round(left)}px`;
    }
  }

  // --- 8A. EX專家模式資料庫 (Research Camps EX Mode Data) ---
  const ISLAND_EXPERT_MODES = {
    greengrass: {
        name: "萌綠之島 EX模式",
        name_en: "Greengrass Isle EX",
        unlockReq: "萌綠之島卡比獸達到 [大師 18]",
        unlockReq_en: "Reach Snorlax Master 18 on Greengrass Isle",
        ticketReq: "進入需消耗 [EX券] 1張 (普通兌換所200點/進階兌換所100點, 背包上限持有2張)",
        ticketReq_en: "Requires 1 EX Pass (200 Sleep Pts normal / 100 Sleep Pts premium, max hold 2)",
        berryRule: "1種主樹果 + 2種副樹果 (每週隨機輪替)",
        berryRule_en: "1 Primary Berry + 2 Secondary Berries (Weekly random)",
        primaryBonus: "主樹果幫忙間隔 -10% / 主技能等級 +1",
        primaryBonus_en: "Primary Berry -10% interval, Main Skill Lv.+1",
        bonus: "收集主樹果的寶可夢享有幫忙間隔 -10% 與主技能 Lv.+1 加成",
        bonus_en: "Pokemon collecting Primary Berry gain -10% interval and Main Skill Lv.+1",
        penalty: "非喜愛樹果幫忙間隔 +15%",
        penalty_en: "Non-favored +15% interval",
        campReward: "累積獨立的 [EX營地加成], 不消耗也不疊加一般營地加成",
        campReward_en: "Accumulates independent EX Area Bonus, separate from normal area bonus",
        rewards: "異色寶可夢 (Shiny) 出現機率顯著提升, 獲得大量研究EXP與夢之碎片與糖果, 開放專屬高難度每週任務",
        rewards_en: "Higher Shiny rate, massive Research EXP, Dream Shards, Candies, and exclusive weekly missions",
        snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 309675 }, { rank: "Ultra 1", energy: 997610 }, { rank: "Master 1", energy: 2014314 }, { rank: "Master 5", energy: 3057187 }, { rank: "Master 10", energy: 4778794 }, { rank: "Master 15", energy: 7152862 }, { rank: "Master 20", energy: 10981171 }],
        fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 41895 }, { rank: "Basic 3", energy: 96358 }, { rank: "Basic 4", energy: 157104 }, { rank: "Basic 5", energy: 228205 }, { rank: "Great 1", energy: 309675 }, { rank: "Great 2", energy: 414995 }, { rank: "Great 3", energy: 539088 }, { rank: "Great 4", energy: 684812 }, { rank: "Great 5", energy: 839478 }, { rank: "Ultra 1", energy: 997610 }, { rank: "Ultra 2", energy: 1178280 }, { rank: "Ultra 3", energy: 1374658 }, { rank: "Ultra 4", energy: 1580857 }, { rank: "Ultra 5", energy: 1797364 }, { rank: "Master 1", energy: 2014314 }, { rank: "Master 2", energy: 2251791 }, { rank: "Master 3", energy: 2501141 }, { rank: "Master 4", energy: 2760321 }, { rank: "Master 5", energy: 3057187 }, { rank: "Master 6", energy: 3361630 }, { rank: "Master 7", energy: 3667816 }, { rank: "Master 8", energy: 4014149 }, { rank: "Master 9", energy: 4378519 }, { rank: "Master 10", energy: 4778794 }, { rank: "Master 11", energy: 5184989 }, { rank: "Master 12", energy: 5614239 }, { rank: "Master 13", energy: 6067795 }, { rank: "Master 14", energy: 6541407 }, { rank: "Master 15", energy: 7152862 }, { rank: "Master 16", energy: 7780648 }, { rank: "Master 17", energy: 8414117 }, { rank: "Master 18", energy: 9067058 }, { rank: "Master 19", energy: 9752517 }, { rank: "Master 20", energy: 10981171 }],
        drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "6,010,340" }, { count: 5, power: "14,339,760" }, { count: 6, power: "30,491,720" }, { count: 7, power: "49,915,476" }, { count: 8, power: "97,371,672" }],
        spawns: {
          dozing: [
            { name: "妙蛙種子", name_en: "Bulbasaur", type: "草", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "妙蛙草", name_en: "Ivysaur", type: "草", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "妙蛙花", name_en: "Venusaur", type: "草", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" }, { name: "綠毛蟲", name_en: "Caterpie", type: "蟲", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" },
            { name: "鐵甲蛹", name_en: "Metapod", type: "蟲", s1: "Basic 1", s2: "Basic 5", s3: "Great 3", s4: "Great 4" }, { name: "巴大蝶", name_en: "Butterfree", type: "蟲", s1: "Great 2", s2: "Great 5", s3: "Ultra 4", s4: "Ultra 5" },
            { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Great 2", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" }, { name: "菊草葉", name_en: "Chikorita", type: "草", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" },
            { name: "月桂葉", name_en: "Bayleef", type: "草", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" }, { name: "大竺葵", name_en: "Meganium", type: "草", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" },
            { name: "烏波 (帕底亞的樣子)", name_en: "Wooper(Paldean)", type: "毒", s1: "Basic 5", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 3" }, { name: "月亮伊布", name_en: "Umbreon", type: "惡", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" },
            { name: "黑暗鴉", name_en: "Murkrow", type: "惡", s1: "Great 1", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 4" }, { name: "夢妖", name_en: "Misdreavus", type: "幽靈", s1: "Great 1", s2: "Ultra 2", s3: "Master 1", s4: "-" },
            { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Great 3", s2: "Ultra 4", s3: "Master 9", s4: "Master 10" }, { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Great 2", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" },
            { name: "狃拉", name_en: "Sneasel", type: "惡", s1: "Great 1", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 4" }, { name: "信使鳥", name_en: "Delibird", type: "飛行", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" },
            { name: "戴魯比", name_en: "Houndour", type: "惡", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "黑魯加", name_en: "Houndoom", type: "惡", s1: "Basic 5", s2: "Great 2", s3: "Ultra 1", s4: "Ultra 2" },
            { name: "班基拉斯", name_en: "Tyranitar", type: "惡", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 9" }, { name: "木守宮", name_en: "Treecko", type: "草", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" }, { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "Master 11" },
            { name: "過動猿", name_en: "Vigoroth", type: "一般", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" }, { name: "勾魂眼", name_en: "Sableye", type: "惡", s1: "Great 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "七夕青鳥", name_en: "Altaria", type: "龍", s1: "Basic 5", s2: "Great 2", s3: "Ultra 1", s4: "Ultra 2" }, { name: "怨影娃娃", name_en: "Shuppet", type: "幽靈", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "-" },
            { name: "詛咒娃娃", name_en: "Banette", type: "幽靈", s1: "Great 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" }, { name: "阿勃梭魯", name_en: "Absol", type: "惡", s1: "Great 2", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" },
            { name: "拉帝亞斯", name_en: "Latias", type: "龍", s1: "Ultra 4", s2: "Master 7", s3: "Master 16", s4: "-" }, { name: "拉帝歐斯", name_en: "Latios", type: "龍", s1: "Ultra 4", s2: "Master 7", s3: "Master 16", s4: "-" },
            { name: "草苗龜", name_en: "Turtwig", type: "草", s1: "Basic 1", s2: "Great 3", s3: "Ultra 3", s4: "Ultra 4" }, { name: "樹林龜", name_en: "Grotle", type: "草", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 2" },
            { name: "飄飄球", name_en: "Drifloon", type: "幽靈", s1: "Basic 5", s2: "Great 3", s3: "Ultra 5", s4: "-" }, { name: "隨風球", name_en: "Drifblim", type: "幽靈", s1: "Master 1", s2: "Master 2", s3: "Master 9", s4: "-" },
            { name: "夢妖魔", name_en: "Mismagius", type: "幽靈", s1: "Ultra 2", s2: "Master 3", s3: "Master 11", s4: "-" }, { name: "烏鴉頭頭", name_en: "Honchkrow", type: "惡", s1: "Ultra 2", s2: "Master 2", s3: "Master 10", s4: "Master 13" },
            { name: "花岩怪", name_en: "Spiritomb", type: "惡", s1: "Great 3", s2: "Ultra 4", s3: "Master 9", s4: "Master 10" }, { name: "瑪狃拉", name_en: "Weavile", type: "惡", s1: "Ultra 2", s2: "Master 2", s3: "Master 10", s4: "Master 13" },
            { name: "葉伊布", name_en: "Leafeon", type: "草", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" }, { name: "哎呀球菇", name_en: "Foongus", type: "毒", s1: "Basic 1", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 4" },
            { name: "敗露球菇", name_en: "Amoonguss", type: "毒", s1: "Great 3", s2: "Ultra 2", s3: "Master 4", s4: "Master 7" }, { name: "南瓜精", name_en: "Pumpkaboo", type: "幽靈", s1: "Basic 1", s2: "Great 2", s3: "Ultra 3", s4: "Master 1" },
            { name: "南瓜怪人", name_en: "Gourgeist", type: "幽靈", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 7", s4: "Master 9" }, { name: "嗡蝠", name_en: "Noibat", type: "龍", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 4" },
            { name: "音波龍", name_en: "Noivern", type: "龍", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 6" }, { name: "謎擬Ｑ", name_en: "Mimikyu", type: "幽靈", s1: "Great 3", s2: "Ultra 3", s3: "Master 8", s4: "Master 9" },
            { name: "老翁龍", name_en: "Drampa", type: "龍", s1: "Great 3", s2: "Ultra 4", s3: "Master 8", s4: "Master 11" }, { name: "顫弦蠑螈 (高調的樣子)", name_en: "Toxtricity Amped Form", type: "毒", s1: "Ultra 1", s2: "Master 1", s3: "Master 9", s4: "Master 11" },
            { name: "顫弦蠑螈 (低調的樣子)", name_en: "Toxtricity Low Key Form", type: "毒", s1: "Ultra 1", s2: "Master 1", s3: "Master 9", s4: "Master 11" }, { name: "新葉喵", name_en: "Sprigatito", type: "草", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "蒂蕾喵", name_en: "Floragato", type: "草", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" }, { name: "魔幻假面喵", name_en: "Meowscarada", type: "惡", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 8", s4: "Master 10" },
            { name: "骨紋巨聲鱷", name_en: "Skeledirge", type: "幽靈", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 8", s4: "Master 10" }, { name: "土王", name_en: "Clodsire", type: "毒", s1: "Great 3", s2: "Ultra 1", s3: "Master 3", s4: "Master 4" },
            { name: "雪吞蟲", name_en: "Snom", type: "冰", s1: "Basic 1", s2: "Great 3", s3: "Ultra 4", s4: "Master 1" }, { name: "雪絨蛾", name_en: "Frosmoth", type: "冰", s1: "Ultra 1", s2: "Master 3", s3: "Master 11", s4: "Master 12" },
          ],
          snoozing: [
            { name: "小火龍", name_en: "Charmander", type: "火", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "火恐龍", name_en: "Charmeleon", type: "火", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "噴火龍", name_en: "Charizard", type: "火", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" }, { name: "皮卡丘", name_en: "Pikachu", type: "電", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" },
            { name: "雷丘", name_en: "Raichu", type: "電", s1: "Great 2", s2: "Great 5", s3: "Ultra 4", s4: "Ultra 5" }, { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Great 3", s4: "Great 4" },
            { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" }, { name: "六尾", name_en: "Vulpix", type: "火", s1: "Basic 1", s2: "Great 1", s3: "Great 5", s4: "Ultra 1" },
            { name: "九尾", name_en: "Ninetales", type: "火", s1: "Great 1", s2: "Great 5", s3: "Ultra 4", s4: "Master 1" }, { name: "喵喵", name_en: "Meowth", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" },
            { name: "貓老大", name_en: "Persian", type: "一般", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" }, { name: "卡蒂狗", name_en: "Growlithe", type: "火", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" },
            { name: "風速狗", name_en: "Arcanine", type: "火", s1: "Great 4", s2: "Ultra 2", s3: "Master 1", s4: "Master 3" }, { name: "吉利蛋", name_en: "Chansey", type: "一般", s1: "Great 3", s2: "Ultra 4", s3: "Master 4", s4: "Master 8" },
            { name: "袋獸", name_en: "Kangaskhan", type: "一般", s1: "Great 2", s2: "Great 4", s3: "Ultra 4", s4: "Master 1" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "雷伊布", name_en: "Jolteon", type: "電", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" },
            { name: "火伊布", name_en: "Flareon", type: "火", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" }, { name: "超夢", name_en: "Mewtwo", type: "超能力", s1: "Ultra 5", s2: "Master 8", s3: "Master 16", s4: "-" },
            { name: "火球鼠", name_en: "Cyndaquil", type: "火", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "火岩鼠", name_en: "Quilava", type: "火", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "火爆獸", name_en: "Typhlosion", type: "火", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" }, { name: "天然雀", name_en: "Natu", type: "超能力", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 4" },
            { name: "天然鳥", name_en: "Xatu", type: "超能力", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 7" }, { name: "咩利羊", name_en: "Mareep", type: "電", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" },
            { name: "茸茸羊", name_en: "Flaaffy", type: "電", s1: "Basic 1", s2: "Great 1", s3: "Great 4", s4: "Great 5" }, { name: "電龍", name_en: "Ampharos", type: "電", s1: "Great 2", s2: "Great 5", s3: "Ultra 4", s4: "Ultra 5" },
            { name: "太陽伊布", name_en: "Espeon", type: "超能力", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" }, { name: "幸福蛋", name_en: "Blissey", type: "一般", s1: "Ultra 2", s2: "Master 2", s3: "Master 10", s4: "Master 12" },
            { name: "雷公", name_en: "Raikou", type: "電", s1: "Ultra 3", s2: "Master 6", s3: "Master 14", s4: "-" }, { name: "炎帝", name_en: "Entei", type: "火", s1: "Ultra 4", s2: "Master 7", s3: "Master 15", s4: "-" },
            { name: "火稚雞", name_en: "Torchic", type: "火", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" }, { name: "拉魯拉絲", name_en: "Ralts", type: "超能力", s1: "Basic 1", s2: "Great 3", s3: "Great 4", s4: "Great 5" },
            { name: "奇魯莉安", name_en: "Kirlia", type: "超能力", s1: "Basic 5", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" }, { name: "沙奈朵", name_en: "Gardevoir", type: "超能力", s1: "Great 5", s2: "Ultra 3", s3: "Master 3", s4: "Master 4" },
            { name: "懶人獺", name_en: "Slakoth", type: "一般", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Ultra 1" }, { name: "請假王", name_en: "Slaking", type: "一般", s1: "Great 5", s2: "Ultra 3", s3: "Master 3", s4: "Master 5" },
            { name: "正電拍拍", name_en: "Plusle", type: "電", s1: "Ultra 1", s2: "Ultra 4", s3: "Master 4", s4: "Master 5" }, { name: "負電拍拍", name_en: "Minun", type: "電", s1: "Ultra 1", s2: "Ultra 4", s3: "Master 4", s4: "Master 5" },
            { name: "小火焰猴", name_en: "Chimchar", type: "火", s1: "Basic 1", s2: "Great 3", s3: "Ultra 3", s4: "Ultra 4" }, { name: "克雷色利亞", name_en: "Cresselia", type: "超能力", s1: "Ultra 4", s2: "Master 8", s3: "Master 16", s4: "-" },
            { name: "食夢夢", name_en: "Munna", type: "超能力", s1: "Basic 1", s2: "Great 1", s3: "Great 4", s4: "-" }, { name: "夢夢蝕", name_en: "Musharna", type: "超能力", s1: "Great 5", s2: "Ultra 5", s3: "Master 8", s4: "-" },
            { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Basic 1", s2: "Great 3", s3: "Ultra 4", s4: "Master 1" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Ultra 1", s2: "Master 3", s3: "Master 11", s4: "Master 12" },
            { name: "仙子伊布", name_en: "Sylveon", type: "妖精", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" }, { name: "咚咚鼠", name_en: "Dedenne", type: "電", s1: "Great 2", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" },
            { name: "萌虻", name_en: "Cutiefly", type: "妖精", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 4" }, { name: "蝶結萌虻", name_en: "Ribombee", type: "妖精", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 6" },
            { name: "花療環環", name_en: "Comfey", type: "妖精", s1: "Great 2", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" }, { name: "呆火鱷", name_en: "Fuecoco", type: "火", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "炙燙鱷", name_en: "Crocalor", type: "火", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" }, { name: "布撥", name_en: "Pawmi", type: "電", s1: "Basic 1", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "布土撥", name_en: "Pawmo", type: "電", s1: "Great 1", s2: "Great 4", s3: "Ultra 5", s4: "Master 2" }, { name: "巴布土撥", name_en: "Pawmot", type: "電", s1: "Ultra 2", s2: "Master 2", s3: "Master 10", s4: "Master 13" },
            { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Basic 1", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 4" }, { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Master 4" },
            { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "-" },
            { name: "卡蒂狗 (洗翠的樣子)", name_en: "Growlithe(Hisuian)", type: "岩石", s1: "Basic 1", s2: "Great 3", s3: "Ultra 4", s4: "Master 1" }, { name: "風速狗 (洗翠的樣子)", name_en: "Arcanine(Hisuian)", type: "岩石", s1: "Ultra 1", s2: "Master 3", s3: "Master 11", s4: "Master 12" },
          ],
          slumbering: [
            { name: "傑尼龜", name_en: "Squirtle", type: "水", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "卡咪龜", name_en: "Wartortle", type: "水", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "水箭龜", name_en: "Blastoise", type: "水", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" }, { name: "穿山鼠", name_en: "Sandshrew", type: "地面", s1: "Basic 1", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 4" },
            { name: "穿山王", name_en: "Sandslash", type: "地面", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 7" }, { name: "六尾 (阿羅拉的樣子)", name_en: "Vulpix(Alolan)", type: "冰", s1: "Basic 1", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "九尾 (阿羅拉的樣子)", name_en: "Ninetales(Alolan)", type: "冰", s1: "Ultra 2", s2: "Master 2", s3: "Master 10", s4: "Master 13" }, { name: "小磁怪", name_en: "Magnemite", type: "鋼", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "-" },
            { name: "三合一磁怪", name_en: "Magneton", type: "鋼", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "-" }, { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Great 3", s2: "Ultra 4", s3: "Master 8", s4: "Master 10" },
            { name: "嘟嘟", name_en: "Doduo", type: "飛行", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" }, { name: "嘟嘟利", name_en: "Dodrio", type: "飛行", s1: "Basic 1", s2: "Great 1", s3: "Great 4", s4: "Great 5" },
            { name: "大岩蛇", name_en: "Onix", type: "岩石", s1: "Great 2", s2: "Great 4", s3: "Ultra 4", s4: "-" }, { name: "卡拉卡拉", name_en: "Cubone", type: "地面", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 3" },
            { name: "嘎啦嘎啦", name_en: "Marowak", type: "地面", s1: "Basic 5", s2: "Great 1", s3: "Great 5", s4: "Ultra 1" }, { name: "水伊布", name_en: "Vaporeon", type: "水", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" },
            { name: "小鋸鱷", name_en: "Totodile", type: "水", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "藍鱷", name_en: "Croconaw", type: "水", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "大力鱷", name_en: "Feraligatr", type: "水", s1: "Great 4", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" }, { name: "皮丘", name_en: "Pichu", type: "電", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" },
            { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "樹才怪", name_en: "Sudowoodo", type: "岩石", s1: "Basic 1", s2: "Basic 5", s3: "Great 3", s4: "Ultra 1" },
            { name: "大鋼蛇", name_en: "Steelix", type: "鋼", s1: "Ultra 2", s2: "Ultra 5", s3: "Master 6", s4: "-" }, { name: "水君", name_en: "Suicune", type: "水", s1: "Ultra 4", s2: "Master 7", s3: "Master 15", s4: "-" },
            { name: "幼基拉斯", name_en: "Larvitar", type: "岩石", s1: "Basic 1", s2: "Basic 5", s3: "Great 3", s4: "Great 4" }, { name: "沙基拉斯", name_en: "Pupitar", type: "岩石", s1: "Basic 5", s2: "Great 2", s3: "Ultra 1", s4: "Ultra 2" },
            { name: "力壯雞", name_en: "Combusken", type: "格鬥", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" }, { name: "火焰雞", name_en: "Blaziken", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "Master 11" },
            { name: "水躍魚", name_en: "Mudkip", type: "水", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" }, { name: "沼躍魚", name_en: "Marshtomp", type: "地面", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" },
            { name: "巨沼怪", name_en: "Swampert", type: "地面", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "Master 11" }, { name: "大嘴娃", name_en: "Mawile", type: "鋼", s1: "Great 3", s2: "Ultra 4", s3: "Master 8", s4: "Master 10" },
            { name: "可可多拉", name_en: "Aron", type: "鋼", s1: "Basic 1", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 4" }, { name: "可多拉", name_en: "Lairon", type: "鋼", s1: "Great 1", s2: "Great 4", s3: "Ultra 5", s4: "Master 2" },
            { name: "波士可多拉", name_en: "Aggron", type: "鋼", s1: "Ultra 2", s2: "Master 2", s3: "Master 10", s4: "Master 13" }, { name: "青綿鳥", name_en: "Swablu", type: "飛行", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 2" },
            { name: "海豹球", name_en: "Spheal", type: "冰", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 3" }, { name: "海魔獅", name_en: "Sealeo", type: "冰", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "帝牙海獅", name_en: "Walrein", type: "冰", s1: "Great 2", s2: "Great 5", s3: "Ultra 4", s4: "Ultra 5" }, { name: "土台龜", name_en: "Torterra", type: "地面", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "-" },
            { name: "猛火猴", name_en: "Monferno", type: "格鬥", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 2" }, { name: "烈焰猴", name_en: "Infernape", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "Master 11" },
            { name: "波加曼", name_en: "Piplup", type: "水", s1: "Basic 1", s2: "Great 3", s3: "Ultra 3", s4: "Ultra 4" }, { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 2" },
            { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Ultra 2", s2: "Master 1", s3: "Master 10", s4: "Master 11" }, { name: "盆才怪", name_en: "Bonsly", type: "岩石", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" },
            { name: "小福蛋", name_en: "Happiny", type: "一般", s1: "Basic 1", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 3" }, { name: "雪笠怪", name_en: "Snover", type: "冰", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" },
            { name: "暴雪王", name_en: "Abomasnow", type: "冰", s1: "Great 2", s2: "Great 4", s3: "Ultra 3", s4: "-" }, { name: "自爆磁怪", name_en: "Magnezone", type: "鋼", s1: "Great 4", s2: "Ultra 2", s3: "Master 1", s4: "-" },
            { name: "冰伊布", name_en: "Glaceon", type: "冰", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 2" }, { name: "艾路雷朵", name_en: "Gallade", type: "格鬥", s1: "Ultra 2", s2: "Ultra 5", s3: "Master 6", s4: "Master 8" },
            { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 4" }, { name: "勇士雄鷹", name_en: "Braviary", type: "飛行", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 7" },
            { name: "寶寶暴龍", name_en: "Tyrunt", type: "岩石", s1: "Basic 1", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 4" }, { name: "怪顎龍", name_en: "Tyrantrum", type: "岩石", s1: "Ultra 1", s2: "Master 1", s3: "Master 10", s4: "-" },
            { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Great 3", s2: "Ultra 5", s3: "Master 10", s4: "Master 11" }, { name: "托戈德瑪爾", name_en: "Togedemaru", type: "鋼", s1: "Great 3", s2: "Ultra 4", s3: "Master 9", s4: "Master 10" },
            { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Great 2", s2: "Ultra 1", s3: "Master 1", s4: "Master 3" }, { name: "毒電嬰", name_en: "Toxel", type: "毒", s1: "Basic 1", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "潤水鴨", name_en: "Quaxly", type: "水", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" }, { name: "湧躍鴨", name_en: "Quaxwell", type: "水", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" },
            { name: "狂歡浪舞鴨", name_en: "Quaquaval", type: "格鬥", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 8", s4: "Master 10" }, { name: "走鯨", name_en: "Cetoddle", type: "冰", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Master 1" },
            { name: "浩大鯨", name_en: "Cetitan", type: "冰", s1: "Ultra 1", s2: "Master 1", s3: "Master 9", s4: "-" },
          ],
        }
      },
    cyan: {
        name: "天青沙灘 EX模式",
        name_en: "Cyan Beach EX",
        unlockReq: "萌綠之島與天青沙灘卡比獸皆達到 [大師 18]",
        unlockReq_en: "Reach Master 18 on both Greengrass Isle and Cyan Beach",
        ticketReq: "進入需消耗 [EX券] 1張",
        ticketReq_en: "Requires 1 EX Pass",
        berryRule: "1種主樹果 (橙橙果/椰木果/桃桃果 隨機1種) + 2種副樹果 (其餘17種隨機)",
        berryRule_en: "1 Primary (Water/Flying/Fairy) + 2 Random Secondary",
        favoriteBerries: ["橙橙果","椰木果","桃桃果"],
        primaryBonus: "主樹果幫忙間隔 -20% / 主技能等級 +1 / 持有上限 +5",
        primaryBonus_en: "Primary Berry -20% interval, Main Skill Lv.+1, Carry +5",
        bonus: "主樹果幫忙間隔 -20% / 主技能 Lv.+1 / 持有上限 +5, 水君 (Suicune) 與小鍛匠家族遭遇率大幅提升",
        bonus_en: "Primary Berry -20% interval, Skill Lv.+1, Carry +5; boosted Suicune and Tinkatink spawn rates",
        penalty: "非喜愛樹果幫忙間隔 +35%",
        penalty_en: "Non-favored +35% interval",
        campReward: "累積獨立的 [EX營地加成]",
        campReward_en: "Accumulates independent EX Area Bonus",
        rewards: "高額研究EXP與夢之碎片與糖果, 異色率提升, EX專屬每週任務",
        rewards_en: "Massive Research EXP, Dream Shards, Candies, higher Shiny rates, and exclusive weekly missions",
        snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 309675 }, { rank: "Ultra 1", energy: 1037612 }, { rank: "Master 1", energy: 2194292 }, { rank: "Master 5", energy: 3489192 }, { rank: "Master 10", energy: 5609891 }, { rank: "Master 15", energy: 8552888 }, { rank: "Master 20", energy: 14780152 }],
        fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 41895 }, { rank: "Basic 3", energy: 96358 }, { rank: "Basic 4", energy: 157104 }, { rank: "Basic 5", energy: 228205 }, { rank: "Great 1", energy: 309675 }, { rank: "Great 2", energy: 418230 }, { rank: "Great 3", energy: 548434 }, { rank: "Great 4", energy: 698799 }, { rank: "Great 5", energy: 860468 }, { rank: "Ultra 1", energy: 1037612 }, { rank: "Ultra 2", energy: 1235275 }, { rank: "Ultra 3", energy: 1444644 }, { rank: "Ultra 4", energy: 1665846 }, { rank: "Ultra 5", energy: 1907355 }, { rank: "Master 1", energy: 2194292 }, { rank: "Master 2", energy: 2495790 }, { rank: "Master 3", energy: 2813784 }, { rank: "Master 4", energy: 3141221 }, { rank: "Master 5", energy: 3489192 }, { rank: "Master 6", energy: 3851643 }, { rank: "Master 7", energy: 4237798 }, { rank: "Master 8", energy: 4654094 }, { rank: "Master 9", energy: 5118523 }, { rank: "Master 10", energy: 5609891 }, { rank: "Master 11", energy: 6124856 }, { rank: "Master 12", energy: 6656321 }, { rank: "Master 13", energy: 7217801 }, { rank: "Master 14", energy: 7802011 }, { rank: "Master 15", energy: 8552888 }, { rank: "Master 16", energy: 9410567 }, { rank: "Master 17", energy: 10274627 }, { rank: "Master 18", energy: 11147108 }, { rank: "Master 19", energy: 12160074 }, { rank: "Master 20", energy: 14780152 }],
        drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "6,010,340" }, { count: 5, power: "14,339,760" }, { count: 6, power: "30,491,720" }, { count: 7, power: "49,915,476" }, { count: 8, power: "97,371,672" }],
        spawns: {
          dozing: [
            { name: "可達鴨", name_en: "Psyduck", type: "水", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" }, { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Great 2", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" },
            { name: "迷你龍", name_en: "Dratini", type: "龍", s1: "Ultra 3", s2: "Ultra 3", s3: "Great 5", s4: "Ultra 1" }, { name: "哈克龍", name_en: "Dragonair", type: "龍", s1: "Basic 5", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" },
            { name: "快龍", name_en: "Dragonite", type: "龍", s1: "Ultra 3", s2: "Master 1", s3: "Master 7", s4: "Master 8" }, { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Great 3", s2: "Ultra 4", s3: "Master 7", s4: "Master 8" },
            { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Great 2", s2: "Great 4", s3: "Ultra 3", s4: "Ultra 4" }, { name: "木守宮", name_en: "Treecko", type: "草", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Basic 5", s2: "Great 5", s3: "Ultra 4", s4: "Master 1" }, { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Ultra 2", s2: "Ultra 5", s3: "Master 8", s4: "Master 9" },
            { name: "不良蛙", name_en: "Croagunk", type: "毒", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 3" }, { name: "毒骷蛙", name_en: "Toxicroak", type: "毒", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "哎呀球菇", name_en: "Foongus", type: "毒", s1: "Basic 1", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 4" }, { name: "敗露球菇", name_en: "Amoonguss", type: "毒", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 6" },
            { name: "強顎雞母蟲", name_en: "Grubbin", type: "蟲", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 3" }, { name: "蟲電寶", name_en: "Charjabug", type: "蟲", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Master 3" },
            { name: "鍬農炮蟲", name_en: "Vikavolt", type: "蟲", s1: "Ultra 3", s2: "Master 2", s3: "Master 9", s4: "Master 11" }, { name: "老翁龍", name_en: "Drampa", type: "龍", s1: "Great 3", s2: "Ultra 4", s3: "Master 7", s4: "Master 9" },
          ],
          snoozing: [
            { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Great 3", s4: "Great 4" }, { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Great 4", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" },
            { name: "胖丁", name_en: "Jigglypuff", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "胖可丁", name_en: "Wigglytuff", type: "妖精", s1: "Great 1", s2: "Great 3", s3: "Ultra 1", s4: "Ultra 3" },
            { name: "吉利蛋", name_en: "Chansey", type: "一般", s1: "Great 3", s2: "Ultra 3", s3: "Master 3", s4: "Master 6" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 1", s2: "Great 3", s3: "-", s4: "Ultra 3" },
            { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "超夢", name_en: "Mewtwo", type: "超能力", s1: "Ultra 4", s2: "Master 6", s3: "Master 14", s4: "-" },
            { name: "幸福蛋", name_en: "Blissey", type: "一般", s1: "Ultra 1", s2: "Master 1", s3: "Master 8", s4: "Master 9" }, { name: "波克基斯", name_en: "Togekiss", type: "妖精", s1: "Great 4", s2: "Ultra 2", s3: "Master 1", s4: "Master 2" },
            { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Basic 1", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 5" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Ultra 1", s2: "Master 2", s3: "Master 9", s4: "Master 10" },
            { name: "仙子伊布", name_en: "Sylveon", type: "妖精", s1: "Great 3", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" }, { name: "萌虻", name_en: "Cutiefly", type: "妖精", s1: "Basic 1", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "蝶結萌虻", name_en: "Ribombee", type: "妖精", s1: "Great 3", s2: "Ultra 2", s3: "Master 2", s4: "Master 5" }, { name: "花療環環", name_en: "Comfey", type: "妖精", s1: "Great 2", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" },
            { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Basic 1", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 3" }, { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Great 2", s2: "Great 5", s3: "Master 1", s4: "Master 3" },
            { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Ultra 2", s2: "Ultra 5", s3: "Master 8", s4: "-" },
            { name: "卡蒂狗 (洗翠的樣子)", name_en: "Growlithe(Hisuian)", type: "岩石", s1: "Basic 1", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 5" }, { name: "風速狗 (洗翠的樣子)", name_en: "Arcanine(Hisuian)", type: "岩石", s1: "Ultra 1", s2: "Master 2", s3: "Master 9", s4: "Master 10" },
          ],
          slumbering: [
            { name: "傑尼龜", name_en: "Squirtle", type: "水", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "卡咪龜", name_en: "Wartortle", type: "水", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "水箭龜", name_en: "Blastoise", type: "水", s1: "Great 4", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" }, { name: "哥達鴨", name_en: "Golduck", type: "水", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" },
            { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Great 3", s2: "Ultra 4", s3: "Master 6", s4: "Master 7" }, { name: "小鋸鱷", name_en: "Totodile", type: "水", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" },
            { name: "藍鱷", name_en: "Croconaw", type: "水", s1: "Basic 5", s2: "Great 2", s3: "Great 5", s4: "Ultra 1" }, { name: "大力鱷", name_en: "Feraligatr", type: "水", s1: "Great 4", s2: "Ultra 1", s3: "Ultra 5", s4: "Master 1" },
            { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Great 2", s4: "Great 3" }, { name: "寶寶丁", name_en: "Igglybuff", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 2" },
            { name: "水君", name_en: "Suicune", type: "水", s1: "Ultra 3", s2: "Master 5", s3: "Master 12", s4: "-" }, { name: "水躍魚", name_en: "Mudkip", type: "水", s1: "Basic 1", s2: "Great 3", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "沼躍魚", name_en: "Marshtomp", type: "地面", s1: "Basic 5", s2: "Great 5", s3: "Ultra 4", s4: "Master 1" }, { name: "巨沼怪", name_en: "Swampert", type: "地面", s1: "Ultra 2", s2: "Ultra 5", s3: "Master 8", s4: "Master 9" },
            { name: "波加曼", name_en: "Piplup", type: "水", s1: "Basic 1", s2: "Great 3", s3: "Ultra 3", s4: "Ultra 3" }, { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Basic 5", s2: "Great 5", s3: "Ultra 5", s4: "Master 1" },
            { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Ultra 2", s2: "Ultra 5", s3: "Master 8", s4: "Master 9" }, { name: "小福蛋", name_en: "Happiny", type: "一般", s1: "Basic 1", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 3" },
            { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Master 10", s2: "Great 2", s3: "Ultra 2", s4: "Ultra 3" }, { name: "勇士雄鷹", name_en: "Braviary", type: "飛行", s1: "Great 3", s2: "Ultra 2", s3: "Master 2", s4: "Master 5" },
            { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Great 3", s2: "Ultra 5", s3: "Master 8", s4: "Master 10" }, { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Great 2", s2: "Ultra 1", s3: "Master 1", s4: "Master 2" },
          ],
        }
      }
  };

  // --- 8B. 一般島嶼資料庫 (Standard Research Islands Data: Taupe ~ Amber) ---
  const ISLANDS_STD_DATA = [
    {
      id: "taupe",
      name: "灰褐洞窟",
      name_en: "Taupe Hollow",
      image: "https://www.serebii.net/pokemonsleep/locations/taupehollow.jpg",
      imageScene: "assets/islands/hd/taupe.webp",
      badgeColor: "#f97316",
      unlockGoal: 70,
      unlockGoalText: "登錄 70 種睡姿",
      unlockGoalText_en: "70 Sleep Styles",
      snorlaxMultiplier: "1.55x",
      berriesMode: "fixed",
      favoriteBerries: ["蘋野果","勿花果","文柚果"],
      favoriteTypes: ["火","地面","岩石"],
      hasExpertMode: false,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 51635 }, { rank: "Ultra 1", energy: 174869 }, { rank: "Master 1", energy: 366295 }, { rank: "Master 5", energy: 600197 }, { rank: "Master 10", energy: 1050688 }, { rank: "Master 15", energy: 1776213 }, { rank: "Master 20", energy: 4219534 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 6885 }, { rank: "Basic 3", energy: 15835 }, { rank: "Basic 4", energy: 25817 }, { rank: "Basic 5", energy: 37865 }, { rank: "Great 1", energy: 51635 }, { rank: "Great 2", energy: 69534 }, { rank: "Great 3", energy: 91221 }, { rank: "Great 4", energy: 117038 }, { rank: "Great 5", energy: 144921 }, { rank: "Ultra 1", energy: 174869 }, { rank: "Ultra 2", energy: 206538 }, { rank: "Ultra 3", energy: 240961 }, { rank: "Ultra 4", energy: 278826 }, { rank: "Ultra 5", energy: 320478 }, { rank: "Master 1", energy: 366295 }, { rank: "Master 2", energy: 416694 }, { rank: "Master 3", energy: 472133 }, { rank: "Master 4", energy: 533116 }, { rank: "Master 5", energy: 600197 }, { rank: "Master 6", energy: 673986 }, { rank: "Master 7", energy: 755154 }, { rank: "Master 8", energy: 844439 }, { rank: "Master 9", energy: 942653 }, { rank: "Master 10", energy: 1050688 }, { rank: "Master 11", energy: 1169527 }, { rank: "Master 12", energy: 1300250 }, { rank: "Master 13", energy: 1444045 }, { rank: "Master 14", energy: 1602220 }, { rank: "Master 15", energy: 1776213 }, { rank: "Master 16", energy: 1967605 }, { rank: "Master 17", energy: 2333568 }, { rank: "Master 18", energy: 2815203 }, { rank: "Master 19", energy: 3385564 }, { rank: "Master 20", energy: 4219534 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "1,829,448" }, { count: 5, power: "4,626,380" }, { count: 6, power: "9,935,824" }, { count: 7, power: "19,563,553" }, { count: 8, power: "43,706,487" }],
      spawns: {
        dozing: [
          { name: "鬼斯", name_en: "Gastly", type: "幽靈", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "-" }, { name: "鬼斯通", name_en: "Haunter", type: "幽靈", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "-" },
          { name: "耿鬼", name_en: "Gengar", type: "幽靈", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" }, { name: "烏波 (帕底亞的樣子)", name_en: "Wooper(Paldean)", type: "毒", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "月亮伊布", name_en: "Umbreon", type: "惡", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" },
          { name: "戴魯比", name_en: "Houndour", type: "惡", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "黑魯加", name_en: "Houndoom", type: "惡", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 1" },
          { name: "班基拉斯", name_en: "Tyranitar", type: "惡", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "Master 11" }, { name: "勾魂眼", name_en: "Sableye", type: "惡", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "嗡蝠", name_en: "Noibat", type: "龍", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 1" }, { name: "音波龍", name_en: "Noivern", type: "龍", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Master 1" },
          { name: "骨紋巨聲鱷", name_en: "Skeledirge", type: "幽靈", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" }, { name: "土王", name_en: "Clodsire", type: "毒", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" },
          { name: "草苗龜", name_en: "Turtwig", type: "草", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" }, { name: "樹林龜", name_en: "Grotle", type: "草", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" },
        ],
        snoozing: [
          { name: "小火龍", name_en: "Charmander", type: "火", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "火恐龍", name_en: "Charmeleon", type: "火", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Great 5" },
          { name: "噴火龍", name_en: "Charizard", type: "火", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Ultra 1" },
          { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 6" }, { name: "六尾", name_en: "Vulpix", type: "火", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Master 1" },
          { name: "九尾", name_en: "Ninetales", type: "火", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 6" }, { name: "地鼠", name_en: "Diglett", type: "地面", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "-" },
          { name: "三地鼠", name_en: "Dugtrio", type: "地面", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "-" }, { name: "卡蒂狗", name_en: "Growlithe", type: "火", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "風速狗", name_en: "Arcanine", type: "火", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "火伊布", name_en: "Flareon", type: "火", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "火球鼠", name_en: "Cyndaquil", type: "火", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "火岩鼠", name_en: "Quilava", type: "火", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Great 5" }, { name: "火爆獸", name_en: "Typhlosion", type: "火", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" },
          { name: "炎帝", name_en: "Entei", type: "火", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "-" }, { name: "呆火鱷", name_en: "Fuecoco", type: "火", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 1" },
          { name: "炙燙鱷", name_en: "Crocalor", type: "火", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 1" }, { name: "小火焰猴", name_en: "Chimchar", type: "火", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" },
          { name: "卡蒂狗 (洗翠的樣子)", name_en: "Growlithe(Hisuian)", type: "岩石", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" }, { name: "風速狗 (洗翠的樣子)", name_en: "Arcanine(Hisuian)", type: "岩石", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" },
        ],
        slumbering: [
          { name: "穿山鼠", name_en: "Sandshrew", type: "地面", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 1" }, { name: "穿山王", name_en: "Sandslash", type: "地面", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Master 1" },
          { name: "小拳石", name_en: "Geodude", type: "岩石", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 1" }, { name: "隆隆石", name_en: "Graveler", type: "岩石", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 1" },
          { name: "隆隆岩", name_en: "Golem", type: "岩石", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" }, { name: "大岩蛇", name_en: "Onix", type: "岩石", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "-" },
          { name: "卡拉卡拉", name_en: "Cubone", type: "地面", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 1" }, { name: "嘎啦嘎啦", name_en: "Marowak", type: "地面", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Ultra 1" }, { name: "大鋼蛇", name_en: "Steelix", type: "鋼", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "-" },
          { name: "幼基拉斯", name_en: "Larvitar", type: "岩石", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Great 1" }, { name: "沙基拉斯", name_en: "Pupitar", type: "岩石", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "水躍魚", name_en: "Mudkip", type: "水", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" }, { name: "沼躍魚", name_en: "Marshtomp", type: "地面", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" },
          { name: "巨沼怪", name_en: "Swampert", type: "地面", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" }, { name: "大顎蟻", name_en: "Trapinch", type: "地面", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "超音波幼蟲", name_en: "Vibrava", type: "地面", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" }, { name: "沙漠蜻蜓", name_en: "Flygon", type: "地面", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "Master 11" },
          { name: "利歐路", name_en: "Riolu", type: "格鬥", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "寶寶暴龍", name_en: "Tyrunt", type: "岩石", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 1" },
          { name: "怪顎龍", name_en: "Tyrantrum", type: "岩石", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" }, { name: "土台龜", name_en: "Torterra", type: "地面", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" },
          { name: "猛火猴", name_en: "Monferno", type: "格鬥", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" }, { name: "烈焰猴", name_en: "Infernape", type: "格鬥", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" },
        ],
      }
    },
    {
      id: "snowdrop",
      name: "白花雪原",
      name_en: "Snowdrop Tundra",
      image: "https://www.serebii.net/pokemonsleep/locations/snowdroptundra.jpg",
      imageScene: "assets/islands/hd/snowdrop.webp",
      badgeColor: "#38bdf8",
      unlockGoal: 150,
      unlockGoalText: "登錄 150 種睡姿",
      unlockGoalText_en: "150 Sleep Styles",
      snorlaxMultiplier: "2.0x",
      berriesMode: "fixed",
      favoriteBerries: ["柿仔果","莓莓果","異奇果"],
      favoriteTypes: ["一般","冰","惡"],
      hasExpertMode: false,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 78645 }, { rank: "Ultra 1", energy: 266344 }, { rank: "Master 1", energy: 557907 }, { rank: "Master 5", energy: 914159 }, { rank: "Master 10", energy: 1600296 }, { rank: "Master 15", energy: 2705329 }, { rank: "Master 20", energy: 4706403 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 10486 }, { rank: "Basic 3", energy: 24118 }, { rank: "Basic 4", energy: 39323 }, { rank: "Basic 5", energy: 57673 }, { rank: "Great 1", energy: 78645 }, { rank: "Great 2", energy: 105909 }, { rank: "Great 3", energy: 138940 }, { rank: "Great 4", energy: 178262 }, { rank: "Great 5", energy: 220730 }, { rank: "Ultra 1", energy: 266344 }, { rank: "Ultra 2", energy: 314580 }, { rank: "Ultra 3", energy: 367010 }, { rank: "Ultra 4", energy: 424683 }, { rank: "Ultra 5", energy: 488123 }, { rank: "Master 1", energy: 557907 }, { rank: "Master 2", energy: 634669 }, { rank: "Master 3", energy: 719107 }, { rank: "Master 4", energy: 811989 }, { rank: "Master 5", energy: 914159 }, { rank: "Master 6", energy: 1026546 }, { rank: "Master 7", energy: 1150172 }, { rank: "Master 8", energy: 1286161 }, { rank: "Master 9", energy: 1435749 }, { rank: "Master 10", energy: 1600296 }, { rank: "Master 11", energy: 1781298 }, { rank: "Master 12", energy: 1980400 }, { rank: "Master 13", energy: 2199412 }, { rank: "Master 14", energy: 2440325 }, { rank: "Master 15", energy: 2705329 }, { rank: "Master 16", energy: 2996833 }, { rank: "Master 17", energy: 3317487 }, { rank: "Master 18", energy: 3670206 }, { rank: "Master 19", energy: 4058197 }, { rank: "Master 20", energy: 4706403 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "2,821,380" }, { count: 5, power: "7,162,381" }, { count: 6, power: "15,469,184" }, { count: 7, power: "28,772,756" }, { count: 8, power: "65,693,395" }],
      spawns: {
        dozing: [
          { name: "猴怪", name_en: "Mankey", type: "格鬥", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "火爆猴", name_en: "Primeape", type: "格鬥", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 1" },
          { name: "黑暗鴉", name_en: "Murkrow", type: "惡", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "狃拉", name_en: "Sneasel", type: "惡", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "信使鳥", name_en: "Delibird", type: "飛行", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" }, { name: "過動猿", name_en: "Vigoroth", type: "一般", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" },
          { name: "溶食獸", name_en: "Gulpin", type: "毒", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Great 1" }, { name: "吞食獸", name_en: "Swalot", type: "毒", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 1" },
          { name: "七夕青鳥", name_en: "Altaria", type: "龍", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" }, { name: "阿勃梭魯", name_en: "Absol", type: "惡", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "烏鴉頭頭", name_en: "Honchkrow", type: "惡", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "花岩怪", name_en: "Spiritomb", type: "惡", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "瑪狃拉", name_en: "Weavile", type: "惡", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "夢妖", name_en: "Misdreavus", type: "幽靈", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "-" },
          { name: "夢妖魔", name_en: "Mismagius", type: "幽靈", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" },
          { name: "雪吞蟲", name_en: "Snom", type: "冰", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" }, { name: "雪絨蛾", name_en: "Frosmoth", type: "冰", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" },
        ],
        snoozing: [
          { name: "小拉達", name_en: "Rattata", type: "一般", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "拉達", name_en: "Raticate", type: "一般", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" },
          { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" }, { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 6" },
          { name: "吉利蛋", name_en: "Chansey", type: "一般", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Ultra 5" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Basic 5", s2: "Great 4", s3: "-", s4: "Great 5" },
          { name: "咩利羊", name_en: "Mareep", type: "電", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "茸茸羊", name_en: "Flaaffy", type: "電", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" },
          { name: "電龍", name_en: "Ampharos", type: "電", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "幸福蛋", name_en: "Blissey", type: "一般", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "懶人獺", name_en: "Slakoth", type: "一般", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Ultra 1" }, { name: "請假王", name_en: "Slaking", type: "一般", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "克雷色利亞", name_en: "Cresselia", type: "超能力", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "-" }, { name: "布撥", name_en: "Pawmi", type: "電", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" },
          { name: "布土撥", name_en: "Pawmo", type: "電", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" }, { name: "巴布土撥", name_en: "Pawmot", type: "電", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" },
          { name: "卡蒂狗 (洗翠的樣子)", name_en: "Growlithe(Hisuian)", type: "岩石", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 1" }, { name: "風速狗 (洗翠的樣子)", name_en: "Arcanine(Hisuian)", type: "岩石", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" },
        ],
        slumbering: [
          { name: "六尾 (阿羅拉的樣子)", name_en: "Vulpix(Alolan)", type: "冰", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" }, { name: "九尾 (阿羅拉的樣子)", name_en: "Ninetales(Alolan)", type: "冰", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Ultra 1" }, { name: "青綿鳥", name_en: "Swablu", type: "飛行", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" },
          { name: "海豹球", name_en: "Spheal", type: "冰", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "海魔獅", name_en: "Sealeo", type: "冰", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Ultra 1" },
          { name: "帝牙海獅", name_en: "Walrein", type: "冰", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "小福蛋", name_en: "Happiny", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" },
          { name: "利歐路", name_en: "Riolu", type: "格鬥", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "路卡利歐", name_en: "Lucario", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" },
          { name: "雪笠怪", name_en: "Snover", type: "冰", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Ultra 1" }, { name: "暴雪王", name_en: "Abomasnow", type: "冰", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "-" },
          { name: "冰伊布", name_en: "Glaceon", type: "冰", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" }, { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "走鯨", name_en: "Cetoddle", type: "冰", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Master 1" }, { name: "浩大鯨", name_en: "Cetitan", type: "冰", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "-" },
          { name: "波加曼", name_en: "Piplup", type: "水", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" }, { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
        ],
      }
    },
    {
      id: "lapis",
      name: "寶藍湖畔",
      name_en: "Lapis Lakeside",
      image: "https://www.serebii.net/pokemonsleep/locations/lapislakeside.jpg",
      imageScene: "assets/islands/hd/lapis.webp",
      badgeColor: "#10b981",
      unlockGoal: 240,
      unlockGoalText: "登錄 240 種睡姿",
      unlockGoalText_en: "240 Sleep Styles",
      snorlaxMultiplier: "2.65x",
      berriesMode: "fixed",
      favoriteBerries: ["金枕果","櫻子果","芒芒果"],
      favoriteTypes: ["草","格鬥","超能"],
      hasExpertMode: false,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 97031 }, { rank: "Ultra 1", energy: 328610 }, { rank: "Master 1", energy: 675330 }, { rank: "Master 5", energy: 1075709 }, { rank: "Master 10", energy: 1825483 }, { rank: "Master 15", energy: 2925574 }, { rank: "Master 20", energy: 5193272 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 12938 }, { rank: "Basic 3", energy: 29756 }, { rank: "Basic 4", energy: 48515 }, { rank: "Basic 5", energy: 71156 }, { rank: "Great 1", energy: 97031 }, { rank: "Great 2", energy: 130668 }, { rank: "Great 3", energy: 171420 }, { rank: "Great 4", energy: 219936 }, { rank: "Great 5", energy: 272333 }, { rank: "Ultra 1", energy: 328610 }, { rank: "Ultra 2", energy: 388122 }, { rank: "Ultra 3", energy: 452809 }, { rank: "Ultra 4", energy: 522025 }, { rank: "Ultra 5", energy: 596086 }, { rank: "Master 1", energy: 675330 }, { rank: "Master 2", energy: 760123 }, { rank: "Master 3", energy: 850851 }, { rank: "Master 4", energy: 958702 }, { rank: "Master 5", energy: 1075709 }, { rank: "Master 6", energy: 1202596 }, { rank: "Master 7", energy: 1340143 }, { rank: "Master 8", energy: 1489190 }, { rank: "Master 9", energy: 1650645 }, { rank: "Master 10", energy: 1825483 }, { rank: "Master 11", energy: 2014758 }, { rank: "Master 12", energy: 2219603 }, { rank: "Master 13", energy: 2441243 }, { rank: "Master 14", energy: 2680993 }, { rank: "Master 15", energy: 2925574 }, { rank: "Master 16", energy: 3188730 }, { rank: "Master 17", energy: 3454577 }, { rank: "Master 18", energy: 3739033 }, { rank: "Master 19", energy: 4166848 }, { rank: "Master 20", energy: 5193272 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "3,153,520" }, { count: 5, power: "7,730,435" }, { count: 6, power: "16,659,808" }, { count: 7, power: "30,491,710" }, { count: 8, power: "68,664,246" }],
      spawns: {
        dozing: [
          { name: "妙蛙種子", name_en: "Bulbasaur", type: "草", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "妙蛙草", name_en: "Ivysaur", type: "草", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" },
          { name: "妙蛙花", name_en: "Venusaur", type: "草", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" }, { name: "喇叭芽", name_en: "Bellsprout", type: "草", s1: "Basic 1", s2: "Basic 1", s3: "Basic 5", s4: "Great 1" },
          { name: "口呆花", name_en: "Weepinbell", type: "草", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" }, { name: "大食花", name_en: "Victreebel", type: "草", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "迷你龍", name_en: "Dratini", type: "龍", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" }, { name: "哈克龍", name_en: "Dragonair", type: "龍", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Master 1" },
          { name: "快龍", name_en: "Dragonite", type: "龍", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "Master 11" }, { name: "菊草葉", name_en: "Chikorita", type: "草", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" },
          { name: "月桂葉", name_en: "Bayleef", type: "草", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "大竺葵", name_en: "Meganium", type: "草", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "木守宮", name_en: "Treecko", type: "草", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" }, { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "拉帝亞斯", name_en: "Latias", type: "龍", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" },
          { name: "拉帝歐斯", name_en: "Latios", type: "龍", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" }, { name: "葉伊布", name_en: "Leafeon", type: "草", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "老翁龍", name_en: "Drampa", type: "龍", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "新葉喵", name_en: "Sprigatito", type: "草", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Ultra 1" },
          { name: "蒂蕾喵", name_en: "Floragato", type: "草", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Master 1" }, { name: "魔幻假面喵", name_en: "Meowscarada", type: "惡", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" },
          { name: "哎呀球菇", name_en: "Foongus", type: "毒", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Great 1" }, { name: "敗露球菇", name_en: "Amoonguss", type: "毒", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" },
          { name: "草苗龜", name_en: "Turtwig", type: "草", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" }, { name: "樹林龜", name_en: "Grotle", type: "草", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
        ],
        snoozing: [
          { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Ultra 1" }, { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 6" },
          { name: "喵喵", name_en: "Meowth", type: "一般", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "貓老大", name_en: "Persian", type: "一般", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Ultra 1" },
          { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" }, { name: "波克基古", name_en: "Togetic", type: "妖精", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "天然雀", name_en: "Natu", type: "超能力", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" }, { name: "太陽伊布", name_en: "Espeon", type: "超能力", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "果然翁", name_en: "Wobbuffet", type: "超能力", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Ultra 1" }, { name: "火稚雞", name_en: "Torchic", type: "火", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" },
          { name: "拉魯拉絲", name_en: "Ralts", type: "超能力", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "奇魯莉安", name_en: "Kirlia", type: "超能力", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Ultra 1" },
          { name: "沙奈朵", name_en: "Gardevoir", type: "超能力", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "克雷色利亞", name_en: "Cresselia", type: "超能力", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" },
          { name: "食夢夢", name_en: "Munna", type: "超能力", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "-" }, { name: "夢夢蝕", name_en: "Musharna", type: "超能力", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "-" },
          { name: "咚咚鼠", name_en: "Dedenne", type: "電", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
        ],
        slumbering: [
          { name: "嘟嘟", name_en: "Doduo", type: "飛行", s1: "Basic 1", s2: "Basic 1", s3: "Basic 5", s4: "Great 1" }, { name: "嘟嘟利", name_en: "Dodrio", type: "飛行", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Ultra 1" }, { name: "波克比", name_en: "Togepi", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Basic 5", s4: "Great 1" },
          { name: "水君", name_en: "Suicune", type: "水", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "-" }, { name: "力壯雞", name_en: "Combusken", type: "格鬥", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "火焰雞", name_en: "Blaziken", type: "格鬥", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "小果然", name_en: "Wynaut", type: "超能力", s1: "Basic 1", s2: "Basic 1", s3: "Basic 5", s4: "Great 1" },
          { name: "艾路雷朵", name_en: "Gallade", type: "格鬥", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" }, { name: "童偶熊", name_en: "Stufful", type: "格鬥", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Ultra 1" },
          { name: "穿著熊", name_en: "Bewear", type: "格鬥", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Master 6" }, { name: "潤水鴨", name_en: "Quaxly", type: "水", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Ultra 1" },
          { name: "湧躍鴨", name_en: "Quaxwell", type: "水", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Master 1" }, { name: "狂歡浪舞鴨", name_en: "Quaquaval", type: "格鬥", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" },
          { name: "土台龜", name_en: "Torterra", type: "地面", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "-" }, { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
        ],
      }
    },
    {
      id: "powerplant",
      name: "黃金舊發電廠",
      name_en: "Old Gold Power Plant",
      image: "https://www.serebii.net/pokemonsleep/locations/oldgoldpowerplant.jpg",
      imageScene: "assets/islands/hd/oldgold.webp",
      badgeColor: "#a855f7",
      unlockGoal: 340,
      unlockGoalText: "登錄 340 種睡姿",
      unlockGoalText_en: "340 Sleep Styles",
      snorlaxMultiplier: "3.4x",
      berriesMode: "fixed",
      favoriteBerries: ["萄葡果","墨莓果","靛莓果"],
      favoriteTypes: ["電","幽靈","鋼"],
      hasExpertMode: false,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 151061 }, { rank: "Ultra 1", energy: 511595 }, { rank: "Master 1", energy: 1038306 }, { rank: "Master 5", energy: 1582395 }, { rank: "Master 10", energy: 2476059 }, { rank: "Master 15", energy: 3744954 }, { rank: "Master 20", energy: 6674166 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 20142 }, { rank: "Basic 3", energy: 46326 }, { rank: "Basic 4", energy: 75531 }, { rank: "Basic 5", energy: 110779 }, { rank: "Great 1", energy: 151061 }, { rank: "Great 2", energy: 203429 }, { rank: "Great 3", energy: 266875 }, { rank: "Great 4", energy: 342406 }, { rank: "Great 5", energy: 423979 }, { rank: "Ultra 1", energy: 511595 }, { rank: "Ultra 2", energy: 604246 }, { rank: "Ultra 3", energy: 704953 }, { rank: "Ultra 4", energy: 810696 }, { rank: "Ultra 5", energy: 921725 }, { rank: "Master 1", energy: 1038306 }, { rank: "Master 2", energy: 1160717 }, { rank: "Master 3", energy: 1289248 }, { rank: "Master 4", energy: 1431702 }, { rank: "Master 5", energy: 1582395 }, { rank: "Master 6", energy: 1741777 }, { rank: "Master 7", energy: 1910321 }, { rank: "Master 8", energy: 2088527 }, { rank: "Master 9", energy: 2276921 }, { rank: "Master 10", energy: 2476059 }, { rank: "Master 11", energy: 2686523 }, { rank: "Master 12", energy: 2908932 }, { rank: "Master 13", energy: 3143935 }, { rank: "Master 14", energy: 3442846 }, { rank: "Master 15", energy: 3744954 }, { rank: "Master 16", energy: 4086475 }, { rank: "Master 17", energy: 4451914 }, { rank: "Master 18", energy: 4909073 }, { rank: "Master 19", energy: 5472793 }, { rank: "Master 20", energy: 6674166 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "6,010,340" }, { count: 5, power: "14,339,760" }, { count: 6, power: "30,491,720" }, { count: 7, power: "49,915,476" }, { count: 8, power: "97,371,672" }],
      spawns: {
        dozing: [
          { name: "綠毛蟲", name_en: "Caterpie", type: "蟲", s1: "Basic 1", s2: "Basic 1", s3: "Basic 4", s4: "Great 1" }, { name: "鐵甲蛹", name_en: "Metapod", type: "蟲", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "巴大蝶", name_en: "Butterfree", type: "蟲", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" }, { name: "鬼斯", name_en: "Gastly", type: "幽靈", s1: "Basic 1", s2: "Basic 1", s3: "Basic 4", s4: "-" },
          { name: "鬼斯通", name_en: "Haunter", type: "幽靈", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "-" }, { name: "耿鬼", name_en: "Gengar", type: "幽靈", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" },
          { name: "黑暗鴉", name_en: "Murkrow", type: "惡", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" }, { name: "怨影娃娃", name_en: "Shuppet", type: "幽靈", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "-" },
          { name: "詛咒娃娃", name_en: "Banette", type: "幽靈", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 1" }, { name: "飄飄球", name_en: "Drifloon", type: "幽靈", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "-" },
          { name: "隨風球", name_en: "Drifblim", type: "幽靈", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "-" }, { name: "烏鴉頭頭", name_en: "Honchkrow", type: "惡", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" },
          { name: "南瓜精", name_en: "Pumpkaboo", type: "幽靈", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Master 1" }, { name: "南瓜怪人", name_en: "Gourgeist", type: "幽靈", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" },
          { name: "強顎雞母蟲", name_en: "Grubbin", type: "蟲", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" }, { name: "蟲電寶", name_en: "Charjabug", type: "蟲", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "鍬農炮蟲", name_en: "Vikavolt", type: "蟲", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" }, { name: "謎擬Ｑ", name_en: "Mimikyu", type: "幽靈", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Ultra 5" },
          { name: "夢妖", name_en: "Misdreavus", type: "幽靈", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "-" }, { name: "夢妖魔", name_en: "Mismagius", type: "幽靈", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "-" },
        ],
        snoozing: [
          { name: "皮卡丘", name_en: "Pikachu", type: "電", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "雷丘", name_en: "Raichu", type: "電", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" },
          { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Great 2", s4: "Ultra 1" }, { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 6" },
          { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Basic 3", s2: "Great 2", s3: "Great 3", s4: "Great 3" }, { name: "雷伊布", name_en: "Jolteon", type: "電", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" },
          { name: "雷公", name_en: "Raikou", type: "電", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "-" }, { name: "正電拍拍", name_en: "Plusle", type: "電", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" },
          { name: "負電拍拍", name_en: "Minun", type: "電", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" }, { name: "小貓怪", name_en: "Shinx", type: "電", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" },
          { name: "勒克貓", name_en: "Luxio", type: "電", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "倫琴貓", name_en: "Luxray", type: "電", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" },
          { name: "咚咚鼠", name_en: "Dedenne", type: "電", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Ultra 1" }, { name: "布撥", name_en: "Pawmi", type: "電", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Basic 4" },
          { name: "布土撥", name_en: "Pawmo", type: "電", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Great 5" }, { name: "巴布土撥", name_en: "Pawmot", type: "電", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Master 1" },
          { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "-" },
        ],
        slumbering: [
          { name: "小磁怪", name_en: "Magnemite", type: "鋼", s1: "Basic 1", s2: "Basic 1", s3: "Basic 4", s4: "-" }, { name: "三合一磁怪", name_en: "Magneton", type: "鋼", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "-" },
          { name: "皮丘", name_en: "Pichu", type: "電", s1: "Basic 1", s2: "Basic 1", s3: "Basic 4", s4: "Great 1" }, { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Basic 5", s4: "Ultra 1" },
          { name: "大鋼蛇", name_en: "Steelix", type: "鋼", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "-" }, { name: "大嘴娃", name_en: "Mawile", type: "鋼", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "可可多拉", name_en: "Aron", type: "鋼", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Basic 5" }, { name: "可多拉", name_en: "Lairon", type: "鋼", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "波士可多拉", name_en: "Aggron", type: "鋼", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" }, { name: "自爆磁怪", name_en: "Magnezone", type: "鋼", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "-" },
          { name: "托戈德瑪爾", name_en: "Togedemaru", type: "鋼", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "毒電嬰", name_en: "Toxel", type: "毒", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Basic 4" },
          { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
        ],
      }
    },
    {
      id: "amber",
      name: "琥褐溪谷",
      name_en: "Amber Canyon",
      image: "https://www.serebii.net/pokemonsleep/locations/ambercanyon.jpg",
      imageScene: "assets/islands/hd/amber.webp",
      badgeColor: "#d97706",
      unlockGoal: 450,
      unlockGoalText: "登錄 450 種睡姿",
      unlockGoalText_en: "450 Sleep Styles",
      snorlaxMultiplier: "4.2x",
      berriesMode: "fixed",
      favoriteBerries: ["零餘果","木子果","番荔果"],
      favoriteTypes: ["毒","蟲","龍"],
      hasExpertMode: false,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 198585 }, { rank: "Ultra 1", energy: 654607 }, { rank: "Master 1", energy: 1325740 }, { rank: "Master 5", energy: 2015408 }, { rank: "Master 10", energy: 3179971 }, { rank: "Master 15", energy: 4815792 }, { rank: "Master 20", energy: 8528976 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 26478 }, { rank: "Basic 3", energy: 60899 }, { rank: "Basic 4", energy: 99293 }, { rank: "Basic 5", energy: 145629 }, { rank: "Great 1", energy: 198585 }, { rank: "Great 2", energy: 264456 }, { rank: "Great 3", energy: 344986 }, { rank: "Great 4", energy: 440123 }, { rank: "Great 5", energy: 541880 }, { rank: "Ultra 1", energy: 654607 }, { rank: "Ultra 2", energy: 774923 }, { rank: "Ultra 3", energy: 900988 }, { rank: "Ultra 4", energy: 1033561 }, { rank: "Ultra 5", energy: 1176798 }, { rank: "Master 1", energy: 1325740 }, { rank: "Master 2", energy: 1485571 }, { rank: "Master 3", energy: 1650692 }, { rank: "Master 4", energy: 1828870 }, { rank: "Master 5", energy: 2015408 }, { rank: "Master 6", energy: 2215366 }, { rank: "Master 7", energy: 2427642 }, { rank: "Master 8", energy: 2655957 }, { rank: "Master 9", energy: 2904897 }, { rank: "Master 10", energy: 3179971 }, { rank: "Master 11", energy: 3470704 }, { rank: "Master 12", energy: 3774089 }, { rank: "Master 13", energy: 4097770 }, { rank: "Master 14", energy: 4430839 }, { rank: "Master 15", energy: 4815792 }, { rank: "Master 16", energy: 5236414 }, { rank: "Master 17", energy: 5715237 }, { rank: "Master 18", energy: 6304719 }, { rank: "Master 19", energy: 7019168 }, { rank: "Master 20", energy: 8528976 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "6,010,340" }, { count: 5, power: "14,339,760" }, { count: 6, power: "30,491,720" }, { count: 7, power: "49,915,476" }, { count: 8, power: "97,371,672" }],
      spawns: {
        dozing: [
          { name: "阿柏蛇", name_en: "Ekans", type: "毒", s1: "Basic 1", s2: "Basic 1", s3: "Basic 3", s4: "Great 1" }, { name: "阿柏怪", name_en: "Arbok", type: "毒", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Ultra 1" },
          { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 1" }, { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Ultra 1" },
          { name: "寶貝龍", name_en: "Bagon", type: "龍", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "甲殼龍", name_en: "Shelgon", type: "龍", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Great 5" },
          { name: "暴飛龍", name_en: "Salamence", type: "龍", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "Master 11" }, { name: "拉帝亞斯", name_en: "Latias", type: "龍", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "-" },
          { name: "拉帝歐斯", name_en: "Latios", type: "龍", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "-" }, { name: "花岩怪", name_en: "Spiritomb", type: "惡", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "石居蟹", name_en: "Dwebble", type: "蟲", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "岩殿居蟹", name_en: "Crustle", type: "蟲", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" },
          { name: "嗡蝠", name_en: "Noibat", type: "龍", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "音波龍", name_en: "Noivern", type: "龍", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Master 1" },
          { name: "老翁龍", name_en: "Drampa", type: "龍", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" }, { name: "顫弦蠑螈 (高調的樣子)", name_en: "Toxtricity Amped Form", type: "毒", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "顫弦蠑螈 (低調的樣子)", name_en: "Toxtricity Low Key Form", type: "毒", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" }, { name: "哎呀球菇", name_en: "Foongus", type: "毒", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "敗露球菇", name_en: "Amoonguss", type: "毒", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
        ],
        snoozing: [
          { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Master 1" },
          { name: "六尾", name_en: "Vulpix", type: "火", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Ultra 1" }, { name: "九尾", name_en: "Ninetales", type: "火", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Master 1" },
          { name: "吉利蛋", name_en: "Chansey", type: "一般", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" }, { name: "天然雀", name_en: "Natu", type: "超能力", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "天然鳥", name_en: "Xatu", type: "超能力", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "幸福蛋", name_en: "Blissey", type: "一般", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "炎帝", name_en: "Entei", type: "火", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "-" }, { name: "正電拍拍", name_en: "Plusle", type: "電", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "負電拍拍", name_en: "Minun", type: "電", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" }, { name: "小火焰猴", name_en: "Chimchar", type: "火", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" },
        ],
        slumbering: [
          { name: "穿山鼠", name_en: "Sandshrew", type: "地面", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "穿山王", name_en: "Sandslash", type: "地面", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Master 1" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 1", s3: "Basic 4", s4: "Great 1" }, { name: "幼基拉斯", name_en: "Larvitar", type: "岩石", s1: "Basic 1", s2: "Basic 1", s3: "Great 1", s4: "Great 1" },
          { name: "大嘴娃", name_en: "Mawile", type: "鋼", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Ultra 5" }, { name: "大顎蟻", name_en: "Trapinch", type: "地面", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "超音波幼蟲", name_en: "Vibrava", type: "地面", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Great 5" }, { name: "沙漠蜻蜓", name_en: "Flygon", type: "地面", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "小福蛋", name_en: "Happiny", type: "一般", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "勇士雄鷹", name_en: "Braviary", type: "飛行", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "寶寶暴龍", name_en: "Tyrunt", type: "岩石", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Ultra 1" },
          { name: "怪顎龍", name_en: "Tyrantrum", type: "岩石", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "-" }, { name: "托戈德瑪爾", name_en: "Togedemaru", type: "鋼", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "毒電嬰", name_en: "Toxel", type: "毒", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "猛火猴", name_en: "Monferno", type: "格鬥", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" },
          { name: "烈焰猴", name_en: "Infernape", type: "格鬥", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
        ],
      }
    }
  ];

  // --- 8C. 7大研究島嶼營地總表與睡姿目標 (Research Camps Config & Goals) ---
  const ISLANDS_DATA = [
    {
      id: "greengrass",
      name: "萌綠之島",
      name_en: "Greengrass Isle",
      image: "https://www.serebii.net/pokemonsleep/locations/greengrassisle.jpg",
      imageScene: "assets/islands/hd/greengrass.webp",
      badgeColor: "#22c55e",
      unlockGoal: 0,
      unlockGoalText: "初始營地 (0種睡姿)",
      unlockGoalText_en: "Starting Camp (0 Styles)",
      snorlaxMultiplier: "1.0x",
      berriesMode: "random",
      berriesDesc: "每週自18種樹果中隨機指定3種",
      berriesDesc_en: "Random 3 Berries chosen weekly from all 18 types",
      favoriteBerries: [],
      favoriteTypes: [],
      hasExpertMode: true,
      expertMode: ISLAND_EXPERT_MODES.greengrass,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 23385 }, { rank: "Ultra 1", energy: 79197 }, { rank: "Master 1", energy: 187832 }, { rank: "Master 5", energy: 321146 }, { rank: "Master 10", energy: 532707 }, { rank: "Master 15", energy: 1199506 }, { rank: "Master 20", energy: 3245795 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 3118 }, { rank: "Basic 3", energy: 7171 }, { rank: "Basic 4", energy: 11693 }, { rank: "Basic 5", energy: 17149 }, { rank: "Great 1", energy: 23385 }, { rank: "Great 2", energy: 31492 }, { rank: "Great 3", energy: 41314 }, { rank: "Great 4", energy: 53006 }, { rank: "Great 5", energy: 65634 }, { rank: "Ultra 1", energy: 79197 }, { rank: "Ultra 2", energy: 93540 }, { rank: "Ultra 3", energy: 109130 }, { rank: "Ultra 4", energy: 125032 }, { rank: "Ultra 5", energy: 156121 }, { rank: "Master 1", energy: 187832 }, { rank: "Master 2", energy: 220177 }, { rank: "Master 3", energy: 253169 }, { rank: "Master 4", energy: 286821 }, { rank: "Master 5", energy: 321146 }, { rank: "Master 6", energy: 356158 }, { rank: "Master 7", energy: 391870 }, { rank: "Master 8", energy: 428296 }, { rank: "Master 9", energy: 465451 }, { rank: "Master 10", energy: 532707 }, { rank: "Master 11", energy: 601308 }, { rank: "Master 12", energy: 742056 }, { rank: "Master 13", energy: 885619 }, { rank: "Master 14", energy: 1029700 }, { rank: "Master 15", energy: 1199506 }, { rank: "Master 16", energy: 1486800 }, { rank: "Master 17", energy: 1795052 }, { rank: "Master 18", energy: 2165541 }, { rank: "Master 19", energy: 2604280 }, { rank: "Master 20", energy: 3245795 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "920,000" }, { count: 5, power: "2,060,000" }, { count: 6, power: "4,500,000" }, { count: 7, power: "8,320,000" }, { count: 8, power: "19,500,000" }],
      spawns: {
        dozing: [
          { name: "妙蛙種子", name_en: "Bulbasaur", type: "草", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "妙蛙草", name_en: "Ivysaur", type: "草", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "妙蛙花", name_en: "Venusaur", type: "草", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "綠毛蟲", name_en: "Caterpie", type: "蟲", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "鐵甲蛹", name_en: "Metapod", type: "蟲", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "巴大蝶", name_en: "Butterfree", type: "蟲", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" },
          { name: "阿柏蛇", name_en: "Ekans", type: "毒", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "阿柏怪", name_en: "Arbok", type: "毒", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "可達鴨", name_en: "Psyduck", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "猴怪", name_en: "Mankey", type: "格鬥", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "火爆猴", name_en: "Primeape", type: "格鬥", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" }, { name: "喇叭芽", name_en: "Bellsprout", type: "草", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "口呆花", name_en: "Weepinbell", type: "草", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "大食花", name_en: "Victreebel", type: "草", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" },
          { name: "鬼斯", name_en: "Gastly", type: "幽靈", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "-" }, { name: "鬼斯通", name_en: "Haunter", type: "幽靈", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "-" },
          { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "菊草葉", name_en: "Chikorita", type: "草", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "月桂葉", name_en: "Bayleef", type: "草", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" }, { name: "大竺葵", name_en: "Meganium", type: "草", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" },
          { name: "烏波 (帕底亞的樣子)", name_en: "Wooper(Paldean)", type: "毒", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Master 1" }, { name: "月亮伊布", name_en: "Umbreon", type: "惡", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "黑暗鴉", name_en: "Murkrow", type: "惡", s1: "Ultra 1", s2: "Ultra 5", s3: "-", s4: "Master 1" }, { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" },
          { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "狃拉", name_en: "Sneasel", type: "惡", s1: "Ultra 1", s2: "Ultra 5", s3: "-", s4: "Master 1" },
          { name: "信使鳥", name_en: "Delibird", type: "飛行", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "戴魯比", name_en: "Houndour", type: "惡", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "木守宮", name_en: "Treecko", type: "草", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "過動猿", name_en: "Vigoroth", type: "一般", s1: "Great 3", s2: "Ultra 2", s3: "-", s4: "Ultra 3" },
          { name: "溶食獸", name_en: "Gulpin", type: "毒", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "吞食獸", name_en: "Swalot", type: "毒", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" },
          { name: "怨影娃娃", name_en: "Shuppet", type: "幽靈", s1: "Great 1", s2: "Great 5", s3: "-", s4: "-" }, { name: "詛咒娃娃", name_en: "Banette", type: "幽靈", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" },
          { name: "阿勃梭魯", name_en: "Absol", type: "惡", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "拉帝亞斯", name_en: "Latias", type: "龍", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" },
          { name: "拉帝歐斯", name_en: "Latios", type: "龍", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" }, { name: "飄飄球", name_en: "Drifloon", type: "幽靈", s1: "Great 3", s2: "Ultra 2", s3: "-", s4: "-" },
          { name: "烏鴉頭頭", name_en: "Honchkrow", type: "惡", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "花岩怪", name_en: "Spiritomb", type: "惡", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" },
          { name: "不良蛙", name_en: "Croagunk", type: "毒", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "毒骷蛙", name_en: "Toxicroak", type: "毒", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" },
          { name: "瑪狃拉", name_en: "Weavile", type: "惡", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "葉伊布", name_en: "Leafeon", type: "草", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "南瓜精", name_en: "Pumpkaboo", type: "幽靈", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Master 1" }, { name: "南瓜怪人", name_en: "Gourgeist", type: "幽靈", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "嗡蝠", name_en: "Noibat", type: "龍", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "音波龍", name_en: "Noivern", type: "龍", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "謎擬Ｑ", name_en: "Mimikyu", type: "幽靈", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" }, { name: "老翁龍", name_en: "Drampa", type: "龍", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" },
          { name: "顫弦蠑螈 (高調的樣子)", name_en: "Toxtricity Amped Form", type: "毒", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "顫弦蠑螈 (低調的樣子)", name_en: "Toxtricity Low Key Form", type: "毒", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "新葉喵", name_en: "Sprigatito", type: "草", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "蒂蕾喵", name_en: "Floragato", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "魔幻假面喵", name_en: "Meowscarada", type: "惡", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "土王", name_en: "Clodsire", type: "毒", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" },
          { name: "哎呀球菇", name_en: "Foongus", type: "毒", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "敗露球菇", name_en: "Amoonguss", type: "毒", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "夢妖", name_en: "Misdreavus", type: "幽靈", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "-" }, { name: "夢妖魔", name_en: "Mismagius", type: "幽靈", s1: "Master 8", s2: "Master 12", s3: "-", s4: "-" },
          { name: "草苗龜", name_en: "Turtwig", type: "草", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "樹林龜", name_en: "Grotle", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "雪吞蟲", name_en: "Snom", type: "冰", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "雪絨蛾", name_en: "Frosmoth", type: "冰", s1: "Master 8", s2: "Master 12", s3: "-", s4: "Master 13" },
        ],
        snoozing: [
          { name: "小火龍", name_en: "Charmander", type: "火", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "火恐龍", name_en: "Charmeleon", type: "火", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "噴火龍", name_en: "Charizard", type: "火", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "小拉達", name_en: "Rattata", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "拉達", name_en: "Raticate", type: "一般", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" }, { name: "皮卡丘", name_en: "Pikachu", type: "電", s1: "Basic 3", s2: "Great 2", s3: "-", s4: "Great 3" },
          { name: "雷丘", name_en: "Raichu", type: "電", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" }, { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Ultra 1" },
          { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Master 3", s2: "Master 7", s3: "-", s4: "Master 8" }, { name: "六尾", name_en: "Vulpix", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Master 1" },
          { name: "九尾", name_en: "Ninetales", type: "火", s1: "Master 1", s2: "Master 5", s3: "-", s4: "Master 6" }, { name: "胖丁", name_en: "Jigglypuff", type: "妖精", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" },
          { name: "胖可丁", name_en: "Wigglytuff", type: "妖精", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" }, { name: "地鼠", name_en: "Diglett", type: "地面", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "-" },
          { name: "三地鼠", name_en: "Dugtrio", type: "地面", s1: "Great 5", s2: "Ultra 4", s3: "-", s4: "-" }, { name: "喵喵", name_en: "Meowth", type: "一般", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" },
          { name: "貓老大", name_en: "Persian", type: "一般", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" }, { name: "卡蒂狗", name_en: "Growlithe", type: "火", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "呆呆獸", name_en: "Slowpoke", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Ultra 1" }, { name: "呆殼獸", name_en: "Slowbro", type: "水", s1: "Ultra 1", s2: "Ultra 5", s3: "-", s4: "Master 1" },
          { name: "吉利蛋", name_en: "Chansey", type: "一般", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" }, { name: "袋獸", name_en: "Kangaskhan", type: "一般", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" },
          { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Ultra 5" }, { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" },
          { name: "雷伊布", name_en: "Jolteon", type: "電", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "火伊布", name_en: "Flareon", type: "火", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "火球鼠", name_en: "Cyndaquil", type: "火", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "火岩鼠", name_en: "Quilava", type: "火", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "火爆獸", name_en: "Typhlosion", type: "火", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "波克基古", name_en: "Togetic", type: "妖精", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "天然雀", name_en: "Natu", type: "超能力", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "天然鳥", name_en: "Xatu", type: "超能力", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "咩利羊", name_en: "Mareep", type: "電", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "茸茸羊", name_en: "Flaaffy", type: "電", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" },
          { name: "太陽伊布", name_en: "Espeon", type: "超能力", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" }, { name: "果然翁", name_en: "Wobbuffet", type: "超能力", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Ultra 1" },
          { name: "幸福蛋", name_en: "Blissey", type: "一般", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "雷公", name_en: "Raikou", type: "電", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" },
          { name: "炎帝", name_en: "Entei", type: "火", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" }, { name: "火稚雞", name_en: "Torchic", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "懶人獺", name_en: "Slakoth", type: "一般", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Ultra 1" }, { name: "請假王", name_en: "Slaking", type: "一般", s1: "Master 7", s2: "Master 11", s3: "Master 17", s4: "Master 12" },
          { name: "正電拍拍", name_en: "Plusle", type: "電", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" }, { name: "負電拍拍", name_en: "Minun", type: "電", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" },
          { name: "波克基斯", name_en: "Togekiss", type: "妖精", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "Master 11" }, { name: "克雷色利亞", name_en: "Cresselia", type: "超能力", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" },
          { name: "食夢夢", name_en: "Munna", type: "超能力", s1: "Great 1", s2: "Great 5", s3: "-", s4: "-" }, { name: "夢夢蝕", name_en: "Musharna", type: "超能力", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" },
          { name: "仙子伊布", name_en: "Sylveon", type: "妖精", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" }, { name: "咚咚鼠", name_en: "Dedenne", type: "電", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "萌虻", name_en: "Cutiefly", type: "妖精", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "蝶結萌虻", name_en: "Ribombee", type: "妖精", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "花療環環", name_en: "Comfey", type: "妖精", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "呆火鱷", name_en: "Fuecoco", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "布撥", name_en: "Pawmi", type: "電", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" },
          { name: "超夢", name_en: "Mewtwo", type: "超能力", s1: "Master 10", s2: "Master 14", s3: "Master 20", s4: "-" }, { name: "小火焰猴", name_en: "Chimchar", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Master 8", s2: "Master 12", s3: "-", s4: "Master 13" },
          { name: "卡蒂狗 (洗翠的樣子)", name_en: "Growlithe(Hisuian)", type: "岩石", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "風速狗 (洗翠的樣子)", name_en: "Arcanine(Hisuian)", type: "岩石", s1: "Master 8", s2: "Master 12", s3: "-", s4: "Master 13" },
        ],
        slumbering: [
          { name: "傑尼龜", name_en: "Squirtle", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "卡咪龜", name_en: "Wartortle", type: "水", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "水箭龜", name_en: "Blastoise", type: "水", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "穿山鼠", name_en: "Sandshrew", type: "地面", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "穿山王", name_en: "Sandslash", type: "地面", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" }, { name: "小拳石", name_en: "Geodude", type: "岩石", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "隆隆石", name_en: "Graveler", type: "岩石", s1: "Great 3", s2: "Ultra 2", s3: "-", s4: "Ultra 3" }, { name: "小磁怪", name_en: "Magnemite", type: "鋼", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "-" },
          { name: "三合一磁怪", name_en: "Magneton", type: "鋼", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "-" }, { name: "嘟嘟", name_en: "Doduo", type: "飛行", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "嘟嘟利", name_en: "Dodrio", type: "飛行", s1: "Great 5", s2: "Ultra 4", s3: "-", s4: "Ultra 5" }, { name: "卡拉卡拉", name_en: "Cubone", type: "地面", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "嘎啦嘎啦", name_en: "Marowak", type: "地面", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "水伊布", name_en: "Vaporeon", type: "水", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "小鋸鱷", name_en: "Totodile", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "藍鱷", name_en: "Croconaw", type: "水", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "大力鱷", name_en: "Feraligatr", type: "水", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "皮丘", name_en: "Pichu", type: "電", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Ultra 1" }, { name: "寶寶丁", name_en: "Igglybuff", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "波克比", name_en: "Togepi", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "樹才怪", name_en: "Sudowoodo", type: "岩石", s1: "Basic 3", s2: "Great 2", s3: "-", s4: "Ultra 1" },
          { name: "烏波", name_en: "Wooper", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "沼王", name_en: "Quagsire", type: "水", s1: "Master 1", s2: "Master 5", s3: "-", s4: "Master 6" },
          { name: "水君", name_en: "Suicune", type: "水", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" }, { name: "幼基拉斯", name_en: "Larvitar", type: "岩石", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" },
          { name: "力壯雞", name_en: "Combusken", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "火焰雞", name_en: "Blaziken", type: "格鬥", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "水躍魚", name_en: "Mudkip", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "沼躍魚", name_en: "Marshtomp", type: "地面", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "巨沼怪", name_en: "Swampert", type: "地面", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "大嘴娃", name_en: "Mawile", type: "鋼", s1: "Master 3", s2: "Master 7", s3: "-", s4: "Master 8" },
          { name: "青綿鳥", name_en: "Swablu", type: "飛行", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "小果然", name_en: "Wynaut", type: "超能力", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "海豹球", name_en: "Spheal", type: "冰", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" }, { name: "盆才怪", name_en: "Bonsly", type: "岩石", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "小福蛋", name_en: "Happiny", type: "一般", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "利歐路", name_en: "Riolu", type: "格鬥", s1: "Basic 3", s2: "Great 2", s3: "-", s4: "Great 3" },
          { name: "自爆磁怪", name_en: "Magnezone", type: "鋼", s1: "Master 7", s2: "Master 11", s3: "Master 17", s4: "-" }, { name: "冰伊布", name_en: "Glaceon", type: "冰", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "勇士雄鷹", name_en: "Braviary", type: "飛行", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "寶寶暴龍", name_en: "Tyrunt", type: "岩石", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "怪顎龍", name_en: "Tyrantrum", type: "岩石", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" },
          { name: "托戈德瑪爾", name_en: "Togedemaru", type: "鋼", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" }, { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" },
          { name: "毒電嬰", name_en: "Toxel", type: "毒", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "潤水鴨", name_en: "Quaxly", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "走鯨", name_en: "Cetoddle", type: "冰", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Master 1" }, { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Master 3", s2: "Master 7", s3: "-", s4: "Master 8" },
          { name: "土台龜", name_en: "Torterra", type: "地面", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" }, { name: "猛火猴", name_en: "Monferno", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "烈焰猴", name_en: "Infernape", type: "格鬥", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "波加曼", name_en: "Piplup", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
        ],
      }
    },
    {
      id: "cyan",
      name: "天青沙灘",
      name_en: "Cyan Beach",
      image: "https://www.serebii.net/pokemonsleep/locations/cyanbeach.jpg",
      imageScene: "assets/islands/hd/cyan.webp",
      badgeColor: "#06b6d4",
      unlockGoal: 20,
      unlockGoalText: "登錄 20 種睡姿",
      unlockGoalText_en: "20 Sleep Styles",
      snorlaxMultiplier: "1.25x",
      berriesMode: "fixed",
      favoriteBerries: ["橙橙果","椰木果","桃桃果"],
      favoriteTypes: ["水","飛行","妖精"],
      hasExpertMode: true,
      expertMode: ISLAND_EXPERT_MODES.cyan,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 36164 }, { rank: "Ultra 1", energy: 122474 }, { rank: "Master 1", energy: 256544 }, { rank: "Master 5", energy: 420363 }, { rank: "Master 10", energy: 735875 }, { rank: "Master 15", energy: 1379432 }, { rank: "Master 20", energy: 3732664 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 4822 }, { rank: "Basic 3", energy: 11090 }, { rank: "Basic 4", energy: 18082 }, { rank: "Basic 5", energy: 26520 }, { rank: "Great 1", energy: 36164 }, { rank: "Great 2", energy: 48700 }, { rank: "Great 3", energy: 63889 }, { rank: "Great 4", energy: 81971 }, { rank: "Great 5", energy: 101499 }, { rank: "Ultra 1", energy: 122474 }, { rank: "Ultra 2", energy: 144654 }, { rank: "Ultra 3", energy: 168763 }, { rank: "Ultra 4", energy: 195283 }, { rank: "Ultra 5", energy: 224455 }, { rank: "Master 1", energy: 256544 }, { rank: "Master 2", energy: 291842 }, { rank: "Master 3", energy: 330670 }, { rank: "Master 4", energy: 373381 }, { rank: "Master 5", energy: 420363 }, { rank: "Master 6", energy: 472043 }, { rank: "Master 7", energy: 528891 }, { rank: "Master 8", energy: 591424 }, { rank: "Master 9", energy: 660210 }, { rank: "Master 10", energy: 735875 }, { rank: "Master 11", energy: 819107 }, { rank: "Master 12", energy: 910662 }, { rank: "Master 13", energy: 1018462 }, { rank: "Master 14", energy: 1184155 }, { rank: "Master 15", energy: 1379432 }, { rank: "Master 16", energy: 1709820 }, { rank: "Master 17", energy: 2064310 }, { rank: "Master 18", energy: 2490372 }, { rank: "Master 19", energy: 2994922 }, { rank: "Master 20", energy: 3732664 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "1,574,330" }, { count: 5, power: "3,511,234" }, { count: 6, power: "7,162,381" }, { count: 7, power: "13,488,264" }, { count: 8, power: "30,491,710" }],
      spawns: {
        dozing: [
          { name: "綠毛蟲", name_en: "Caterpie", type: "蟲", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "可達鴨", name_en: "Psyduck", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "喇叭芽", name_en: "Bellsprout", type: "草", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" },
          { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" },
          { name: "木守宮", name_en: "Treecko", type: "草", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" },
          { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" }, { name: "溶食獸", name_en: "Gulpin", type: "毒", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "不良蛙", name_en: "Croagunk", type: "毒", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "毒骷蛙", name_en: "Toxicroak", type: "毒", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" },
          { name: "骨紋巨聲鱷", name_en: "Skeledirge", type: "幽靈", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" },
        ],
        snoozing: [
          { name: "皮卡丘", name_en: "Pikachu", type: "電", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Great 1" }, { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Ultra 1" },
          { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 6" }, { name: "胖丁", name_en: "Jigglypuff", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" },
          { name: "胖可丁", name_en: "Wigglytuff", type: "妖精", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" }, { name: "呆呆獸", name_en: "Slowpoke", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" },
          { name: "呆殼獸", name_en: "Slowbro", type: "水", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" }, { name: "袋獸", name_en: "Kangaskhan", type: "一般", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Master 1" },
          { name: "魔牆人偶", name_en: "Mr. Mime", type: "超能力", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Master 1" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" }, { name: "呆呆王", name_en: "Slowking", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "萌虻", name_en: "Cutiefly", type: "妖精", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "蝶結萌虻", name_en: "Ribombee", type: "妖精", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "花療環環", name_en: "Comfey", type: "妖精", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Master 1" }, { name: "呆火鱷", name_en: "Fuecoco", type: "火", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" },
          { name: "炙燙鱷", name_en: "Crocalor", type: "火", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Master 1" }, { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Master 1" }, { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "-" },
          { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" },
        ],
        slumbering: [
          { name: "傑尼龜", name_en: "Squirtle", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "卡咪龜", name_en: "Wartortle", type: "水", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "水箭龜", name_en: "Blastoise", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "哥達鴨", name_en: "Golduck", type: "水", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "水伊布", name_en: "Vaporeon", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "小鋸鱷", name_en: "Totodile", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "藍鱷", name_en: "Croconaw", type: "水", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "大力鱷", name_en: "Feraligatr", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" }, { name: "寶寶丁", name_en: "Igglybuff", type: "妖精", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "樹才怪", name_en: "Sudowoodo", type: "岩石", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Ultra 1" }, { name: "烏波", name_en: "Wooper", type: "水", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" },
          { name: "沼王", name_en: "Quagsire", type: "水", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "水君", name_en: "Suicune", type: "水", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "-" },
          { name: "盆才怪", name_en: "Bonsly", type: "岩石", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "魔尼尼", name_en: "Mime Jr.", type: "超能力", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" },
          { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" },
          { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" }, { name: "波加曼", name_en: "Piplup", type: "水", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" }, { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" },
          { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
        ],
      }
    },
    ...ISLANDS_STD_DATA
  ];

  const STORAGE_KEY_ISLAND_ID = 'pksleep_active_island_id';
  const STORAGE_KEY_ISLAND_EXPERT = 'pksleep_active_island_expert';
  const STORAGE_KEY_ISLAND_SLEEP_TYPE = 'pksleep_active_island_sleep_type';

  function _hydrateCampsData(data) {
    if (!data) return;
    if (data.ISLAND_EXPERT_MODES) {
      if (typeof ISLAND_EXPERT_MODES === 'object' && ISLAND_EXPERT_MODES !== null) {
        Object.assign(ISLAND_EXPERT_MODES, data.ISLAND_EXPERT_MODES);
      }
      if (ISLANDS_DATA[0] && data.ISLAND_EXPERT_MODES.greengrass) {
        ISLANDS_DATA[0].expertMode = data.ISLAND_EXPERT_MODES.greengrass;
      }
      if (ISLANDS_DATA[1] && data.ISLAND_EXPERT_MODES.cyan) {
        ISLANDS_DATA[1].expertMode = data.ISLAND_EXPERT_MODES.cyan;
      }
    }
    if (Array.isArray(data.ISLANDS_STD_DATA) && ISLANDS_DATA.length <= 2) {
      for (let i = 0; i < data.ISLANDS_STD_DATA.length; i++) {
        ISLANDS_DATA.push(data.ISLANDS_STD_DATA[i]);
      }
    }
    if (typeof _wikiCampsDataHydrated !== 'undefined') _wikiCampsDataHydrated = true;
    if (typeof getSavedIslandId === 'function' && typeof currentIslandId !== 'undefined') {
      currentIslandId = getSavedIslandId();
    }
  }

  // --- 9. 睡姿圖鑑目標資料庫 (Sleep Dex Goals DB) ---
  const SLEEP_STYLE_GOALS_DATA = [
    {
      goal: 570,
      title: '睡姿圖鑑目標 570 種',
      title_en: '570 Sleep Styles Goal',
      rewardText: '解鎖料理鍋容量擴充 (最大 84 / 87 格)',
      rewardText_en: 'Unlock Cooking Pot Expansion (Max 84 / 87)',
      diamonds: 200,
      unlockedPotSize: 84,
      upgradeShardCost: 1450000,
      nextPotSize: 87,
      nextUpgradeShardCost: 1750000
    }
  ];

  function getSavedIslandId() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        const saved = storage.getItem(STORAGE_KEY_ISLAND_ID);
        if (saved && ISLANDS_DATA.some(i => i.id === saved)) {
          return saved;
        }
      }
    } catch (e) {}
    return 'greengrass';
  }

  function getSavedIslandExpertMode() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        return storage.getItem(STORAGE_KEY_ISLAND_EXPERT) === 'true';
      }
    } catch (e) {}
    return false;
  }

  function getSavedIslandSleepType() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        const saved = storage.getItem(STORAGE_KEY_ISLAND_SLEEP_TYPE);
        if (['all', 'dozing', 'snoozing', 'slumbering'].includes(saved)) {
          return saved;
        }
      }
    } catch (e) {}
    return 'all';
  }

  const STORAGE_KEY_ISLAND_LEGENDARY = 'pksleep_active_island_legendary_only';

  const LEGENDARY_POKEMON_SET = new Set([
    '雷公', '炎帝', '水君', '超夢', '夢幻', '拉帝亞斯', '拉帝歐斯', '克雷色利亞', '達克萊伊',
    '急凍鳥', '閃電鳥', '火焰鳥', '洛奇亞', '鳳王', '雪拉比', '蓋歐卡', '固拉多', '烈空坐', '基拉祈', '代歐奇希斯'
  ]);
  const LEGENDARY_POKEMON_EN_SET = new Set([
    'Raikou', 'Entei', 'Suicune', 'Mewtwo', 'Mew', 'Latias', 'Latios', 'Cresselia', 'Darkrai',
    'Articuno', 'Zapdos', 'Moltres', 'Lugia', 'Ho-Oh', 'Celebi', 'Kyogre', 'Groudon', 'Rayquaza', 'Jirachi', 'Deoxys'
  ]);

  function isLegendaryPokemon(p) {
    if (!p) return false;
    return LEGENDARY_POKEMON_SET.has(p.name) || LEGENDARY_POKEMON_EN_SET.has(p.name_en);
  }

  function getSavedIslandLegendaryOnly() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        return storage.getItem(STORAGE_KEY_ISLAND_LEGENDARY) === 'true';
      }
    } catch (e) {}
    return false;
  }

  let currentIslandId = getSavedIslandId();
  let isExpertModeActive = getSavedIslandExpertMode();
  let currentIslandSleepType = getSavedIslandSleepType();
  let isIslandLegendaryOnly = getSavedIslandLegendaryOnly();
  const STORAGE_KEY_ISLAND_SLEEP_REWARDS = 'pksleep_island_show_sleep_rewards';

  function getSavedIslandSleepRewards() {
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!storage) return true;
      const v = storage.getItem(STORAGE_KEY_ISLAND_SLEEP_REWARDS);
      if (v === null) {
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        return !isMobileH5;
      }
      return v === 'true';
    } catch (e) {
      return true;
    }
  }

  let isIslandSleepRewardsVisible = getSavedIslandSleepRewards();

  function toggleIslandSleepRewards(checked) {
    isIslandSleepRewardsVisible = typeof checked === 'boolean' ? checked : !isIslandSleepRewardsVisible;
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_ISLAND_SLEEP_REWARDS, isIslandSleepRewardsVisible ? 'true' : 'false');
      }
    } catch (e) {}
    refreshIslandsSubpanel();
  }

  let islandSpawnsSortCol = null;
  let islandSpawnsSortDir = null;

  function toggleIslandLegendaryOnly(checked) {
    isIslandLegendaryOnly = typeof checked === 'boolean' ? checked : !isIslandLegendaryOnly;
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_ISLAND_LEGENDARY, isIslandLegendaryOnly ? 'true' : 'false');
      }
    } catch (e) {}
    refreshIslandsSubpanel();
  }

  function selectIsland(islandId, isExpert = false) {
    if (!islandId) return;
    currentIslandId = islandId;
    isExpertModeActive = !!isExpert;
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_ISLAND_ID, islandId);
        storage.setItem(STORAGE_KEY_ISLAND_EXPERT, String(!!isExpert));
      }
    } catch (e) {}
    refreshIslandsSubpanel();
  }

  function toggleIslandExpertMode() {
    const island = ISLANDS_DATA.find(i => i.id === currentIslandId);
    if (!island || !island.hasExpertMode) {
      currentIslandId = 'greengrass';
      isExpertModeActive = true;
    } else {
      isExpertModeActive = !isExpertModeActive;
    }
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_ISLAND_ID, currentIslandId);
        storage.setItem(STORAGE_KEY_ISLAND_EXPERT, String(isExpertModeActive));
      }
    } catch (e) {}
    refreshIslandsSubpanel();
  }

  const POKEMON_SPRITE_FALLBACK = {
    "妙蛙種子": "001", "Bulbasaur": "001", "bulbasaur": "001", "妙蛙草": "002", "Ivysaur": "002", "ivysaur": "002",
    "妙蛙花": "003", "Venusaur": "003", "venusaur": "003", "小火龍": "004", "Charmander": "004", "charmander": "004",
    "火恐龍": "005", "Charmeleon": "005", "charmeleon": "005", "噴火龍": "006", "Charizard": "006", "charizard": "006",
    "傑尼龜": "007", "Squirtle": "007", "squirtle": "007", "卡咪龜": "008", "Wartortle": "008", "wartortle": "008",
    "水箭龜": "009", "Blastoise": "009", "blastoise": "009", "綠毛蟲": "010", "Caterpie": "010", "caterpie": "010",
    "鐵甲蛹": "011", "Metapod": "011", "metapod": "011", "巴大蝶": "012", "Butterfree": "012", "butterfree": "012",
    "小拉達": "019", "Rattata": "019", "rattata": "019", "拉達": "020", "Raticate": "020", "raticate": "020",
    "阿柏蛇": "023", "Ekans": "023", "ekans": "023", "阿柏怪": "024", "Arbok": "024", "arbok": "024",
    "皮丘": "172", "Pichu": "172", "pichu": "172", "皮卡丘": "025", "Pikachu": "025", "pikachu": "025",
    "皮卡丘（萬聖節）": "025-halloween", "皮卡丘 (萬聖節)": "025-halloween", "Pikachu (Halloween)": "025-halloween", "Pikachu(Halloween)": "025-halloween", "pikachu (halloween)": "025-halloween", "pikachu(halloween)": "025-halloween", "皮卡丘（佳節）": "025-holiday", "皮卡丘 (佳節)": "025-holiday",
    "Pikachu (Holiday)": "025-holiday", "Pikachu(Holiday)": "025-holiday", "pikachu (holiday)": "025-holiday", "pikachu(holiday)": "025-holiday", "皮卡丘（船長）": "025-captain", "皮卡丘 (船長)": "025-captain", "Pikachu (Captain)": "025-captain", "Pikachu(Captain)": "025-captain", "pikachu (captain)": "025-captain", "pikachu(captain)": "025-captain",
    "雷丘": "026", "Raichu": "026", "raichu": "026", "穿山鼠": "027", "Sandshrew": "027", "sandshrew": "027",
    "穿山王": "028", "Sandslash": "028", "sandslash": "028", "皮寶寶": "173", "Cleffa": "173", "cleffa": "173",
    "皮皮": "035", "Clefairy": "035", "clefairy": "035", "皮可西": "036", "Clefable": "036", "clefable": "036",
    "六尾": "037", "Vulpix": "037", "vulpix": "037", "六尾（阿羅拉的樣子）": "037-alolanvulpix", "六尾 (阿羅拉的樣子)": "037-alolanvulpix", "Vulpix(Alolan)": "037-alolanvulpix", "Alolan Vulpix": "037-alolanvulpix",
    "vulpix (alolan form)": "037-alolanvulpix", "九尾": "038", "Ninetales": "038", "ninetales": "038", "九尾（阿羅拉的樣子）": "038-alolanninetales", "九尾 (阿羅拉的樣子)": "038-alolanninetales",
    "Ninetales(Alolan)": "038-alolanninetales", "Alolan Ninetales": "038-alolanninetales", "ninetales (alolan form)": "038-alolanninetales", "寶寶丁": "174", "Igglybuff": "174", "igglybuff": "174", "胖丁": "039",
    "Jigglypuff": "039", "jigglypuff": "039", "胖可丁": "040", "Wigglytuff": "040", "wigglytuff": "040", "地鼠": "050",
    "Diglett": "050", "diglett": "050", "三地鼠": "051", "Dugtrio": "051", "dugtrio": "051", "喵喵": "052",
    "Meowth": "052", "meowth": "052", "貓老大": "053", "Persian": "053", "persian": "053", "可達鴨": "054",
    "Psyduck": "054", "psyduck": "054", "哥達鴨": "055", "Golduck": "055", "golduck": "055", "猴怪": "056",
    "Mankey": "056", "mankey": "056", "火爆猴": "057", "Primeape": "057", "primeape": "057", "卡蒂狗": "058",
    "Growlithe": "058", "growlithe": "058", "卡蒂狗（洗翠的樣子）": "058-hisuiangrowlithe", "卡蒂狗 (洗翠的樣子)": "058-hisuiangrowlithe", "Growlithe(Hisuian)": "058-hisuiangrowlithe", "growlithe (hisuian form)": "058-hisuiangrowlithe", "Hisuian Growlithe": "058-hisuiangrowlithe", "hisuian growlithe": "058-hisuiangrowlithe",
    "風速狗": "059", "Arcanine": "059", "arcanine": "059", "風速狗（洗翠的樣子）": "059-hisuianarcanine", "風速狗 (洗翠的樣子)": "059-hisuianarcanine", "Arcanine(Hisuian)": "059-hisuianarcanine", "arcanine (hisuian form)": "059-hisuianarcanine", "Hisuian Arcanine": "059-hisuianarcanine", "hisuian arcanine": "059-hisuianarcanine", "喇叭芽": "069",
    "Bellsprout": "069", "bellsprout": "069", "口呆花": "070", "Weepinbell": "070", "weepinbell": "070", "大食花": "071",
    "Victreebel": "071", "victreebel": "071", "小拳石": "074", "Geodude": "074", "geodude": "074", "隆隆石": "075",
    "Graveler": "075", "graveler": "075", "隆隆岩": "076", "Golem": "076", "golem": "076", "呆呆獸": "079",
    "Slowpoke": "079", "slowpoke": "079", "呆殼獸": "080", "Slowbro": "080", "slowbro": "080", "呆呆王": "199",
    "Slowking": "199", "slowking": "199", "小磁怪": "081", "Magnemite": "081", "magnemite": "081", "三合一磁怪": "082",
    "Magneton": "082", "magneton": "082", "自爆磁怪": "462", "Magnezone": "462", "magnezone": "462", "大蔥鴨": "083",
    "Farfetch'd": "083", "farfetch'd": "083", "嘟嘟": "084", "Doduo": "084", "doduo": "084", "嘟嘟利": "085",
    "Dodrio": "085", "dodrio": "085", "鬼斯": "092", "Gastly": "092", "gastly": "092", "鬼斯通": "093",
    "Haunter": "093", "haunter": "093", "耿鬼": "094", "Gengar": "094", "gengar": "094", "大岩蛇": "095",
    "Onix": "095", "onix": "095", "大鋼蛇": "208", "大綱蛇": "208", "Steelix": "208", "steelix": "208", "卡拉卡拉": "104",
    "Cubone": "104", "cubone": "104", "嘎啦嘎啦": "105", "Marowak": "105", "marowak": "105", "小福蛋": "440",
    "Happiny": "440", "happiny": "440", "吉利蛋": "113", "Chansey": "113", "chansey": "113", "幸福蛋": "242",
    "Blissey": "242", "blissey": "242", "袋獸": "115", "Kangaskhan": "115", "kangaskhan": "115", "魔尼尼": "439",
    "Mime Jr.": "439", "mime jr.": "439", "魔牆人偶": "122", "Mr. Mime": "122", "mr. mime": "122", "凱羅斯": "127",
    "Pinsir": "127", "pinsir": "127", "百變怪": "132", "Ditto": "132", "ditto": "132", "伊布": "133",
    "Eevee": "133", "eevee": "133", "伊布（佳節）": "133-holiday", "伊布 (佳節)": "133-holiday", "Eevee (Holiday)": "133-holiday", "Eevee(Holiday)": "133-holiday", "eevee (holiday)": "133-holiday", "eevee(holiday)": "133-holiday",
    "伊布（萬聖節）": "133-halloween", "伊布 (萬聖節)": "133-halloween", "Eevee (Halloween)": "133-halloween", "Eevee(Halloween)": "133-halloween", "eevee (halloween)": "133-halloween", "eevee(halloween)": "133-halloween", "水伊布": "134", "Vaporeon": "134",
    "vaporeon": "134", "雷伊布": "135", "Jolteon": "135", "jolteon": "135", "火伊布": "136", "Flareon": "136",
    "flareon": "136", "太陽伊布": "196", "Espeon": "196", "espeon": "196", "月亮伊布": "197", "Umbreon": "197",
    "umbreon": "197", "葉伊布": "470", "Leafeon": "470", "leafeon": "470", "冰伊布": "471", "Glaceon": "471",
    "glaceon": "471", "仙子伊布": "700", "Sylveon": "700", "sylveon": "700", "迷你龍": "147", "Dratini": "147",
    "dratini": "147", "哈克龍": "148", "Dragonair": "148", "dragonair": "148", "快龍": "149", "Dragonite": "149",
    "dragonite": "149", "超夢": "150", "Mewtwo": "150", "mewtwo": "150", "夢幻": "151", "Mew": "151",
    "mew": "151", "菊草葉": "152", "Chikorita": "152", "chikorita": "152", "月桂葉": "153", "Bayleef": "153",
    "bayleef": "153", "大竺葵": "154", "Meganium": "154", "meganium": "154", "火球鼠": "155", "Cyndaquil": "155",
    "cyndaquil": "155", "火岩鼠": "156", "Quilava": "156", "quilava": "156", "火爆獸": "157", "Typhlosion": "157",
    "typhlosion": "157", "小鋸鱷": "158", "Totodile": "158", "totodile": "158", "藍鱷": "159", "Croconaw": "159",
    "croconaw": "159", "大力鱷": "160", "Feraligatr": "160", "feraligatr": "160", "波克比": "175", "Togepi": "175",
    "togepi": "175", "波克基古": "176", "Togetic": "176", "togetic": "176", "波克基斯": "468", "Togekiss": "468",
    "togekiss": "468", "天然雀": "177", "Natu": "177", "natu": "177", "天然鳥": "178", "Xatu": "178",
    "xatu": "178", "咩利羊": "179", "Mareep": "179", "mareep": "179", "茸茸羊": "180", "Flaaffy": "180",
    "flaaffy": "180", "電龍": "181", "Ampharos": "181", "ampharos": "181", "盆才怪": "438", "Bonsly": "438",
    "bonsly": "438", "樹才怪": "185", "Sudowoodo": "185", "sudowoodo": "185", "烏波": "194", "Wooper": "194",
    "wooper": "194", "烏波（帕底亞的樣子）": "194-paldeanwooper", "烏波 (帕底亞的樣子)": "194-paldeanwooper", "Wooper(Paldean)": "194-paldeanwooper", "Paldean Wooper": "194-paldeanwooper", "paldean wooper": "194-paldeanwooper", "wooper (paldea form)": "194-paldeanwooper", "wooper (paldean form)": "194-paldeanwooper", "沼王": "195",
    "Quagsire": "195", "quagsire": "195", "土王": "980", "Clodsire": "980", "clodsire": "980", "黑暗鴉": "198",
    "Murkrow": "198", "murkrow": "198", "烏鴉頭頭": "430", "Honchkrow": "430", "honchkrow": "430", "小果然": "360",
    "Wynaut": "360", "wynaut": "360", "果然翁": "202", "Wobbuffet": "202", "wobbuffet": "202", "夢妖": "200",
    "Misdreavus": "200", "misdreavus": "200", "夢妖魔": "429", "Mismagius": "429", "mismagius": "429", "壺壺": "213",
    "Shuckle": "213", "shuckle": "213", "赫拉克羅斯": "214", "Heracross": "214", "heracross": "214", "狃拉": "215",
    "Sneasel": "215", "sneasel": "215", "瑪狃拉": "461", "Weavile": "461", "weavile": "461", "信使鳥": "225",
    "Delibird": "225", "delibird": "225", "戴魯比": "228", "Houndour": "228", "houndour": "228", "黑魯加": "229",
    "Houndoom": "229", "houndoom": "229", "雷公": "243", "Raikou": "243", "raikou": "243", "炎帝": "244",
    "Entei": "244", "entei": "244", "水君": "245", "Suicune": "245", "suicune": "245", "幼基拉斯": "246",
    "Larvitar": "246", "larvitar": "246", "沙基拉斯": "247", "Pupitar": "247", "pupitar": "247", "班基拉斯": "248",
    "Tyranitar": "248", "tyranitar": "248", "木守宮": "252", "Treecko": "252", "treecko": "252", "森林蜥蜴": "253",
    "Grovyle": "253", "grovyle": "253", "蜥蜴王": "254", "Sceptile": "254", "sceptile": "254", "火稚雞": "255",
    "Torchic": "255", "torchic": "255", "力壯雞": "256", "Combusken": "256", "combusken": "256", "火焰雞": "257",
    "Blaziken": "257", "blaziken": "257", "水躍魚": "258", "Mudkip": "258", "mudkip": "258", "沼躍魚": "259",
    "Marshtomp": "259", "marshtomp": "259", "巨沼怪": "260", "Swampert": "260", "swampert": "260", "拉魯拉絲": "280",
    "Ralts": "280", "ralts": "280", "奇魯莉安": "281", "奇鲁莉安": "281", "Kirlia": "281", "kirlia": "281", "沙奈朵": "282",
    "Gardevoir": "282", "gardevoir": "282", "艾路雷朵": "475", "Gallade": "475", "gallade": "475", "懶人獺": "287",
    "Slakoth": "287", "slakoth": "287", "過動猿": "288", "Vigoroth": "288", "vigoroth": "288", "請假王": "289",
    "Slaking": "289", "slaking": "289", "勾魂眼": "302", "Sableye": "302", "sableye": "302", "大嘴娃": "303",
    "Mawile": "303", "mawile": "303", "可可多拉": "304", "Aron": "304", "aron": "304", "可多拉": "305",
    "Lairon": "305", "lairon": "305", "波士可多拉": "306", "Aggron": "306", "aggron": "306", "正電拍拍": "311",
    "Plusle": "311", "plusle": "311", "負電拍拍": "312", "Minun": "312", "minun": "312", "溶食獸": "316",
    "Gulpin": "316", "gulpin": "316", "吞食獸": "317", "Swalot": "317", "swalot": "317", "大顎蟻": "328",
    "Trapinch": "328", "trapinch": "328", "超音波幼蟲": "329", "Vibrava": "329", "vibrava": "329", "沙漠蜻蜓": "330",
    "Flygon": "330", "flygon": "330", "青綿鳥": "333", "Swablu": "333", "swablu": "333", "七夕青鳥": "334",
    "Altaria": "334", "altaria": "334", "怨影娃娃": "353", "Shuppet": "353", "shuppet": "353", "詛咒娃娃": "354",
    "Banette": "354", "banette": "354", "阿勃梭魯": "359", "Absol": "359", "absol": "359", "海豹球": "363",
    "Spheal": "363", "spheal": "363", "海豹球（佳節）": "363-holiday", "海豹球 (佳節)": "363-holiday", "Spheal (Holiday)": "363-holiday", "Spheal(Holiday)": "363-holiday", "spheal (holiday)": "363-holiday", "spheal(holiday)": "363-holiday",
    "海魔獅": "364", "Sealeo": "364", "sealeo": "364", "帝牙海獅": "365", "Walrein": "365", "walrein": "365",
    "寶貝龍": "371", "Bagon": "371", "bagon": "371", "甲殼龍": "372", "Shelgon": "372", "shelgon": "372",
    "暴飛龍": "373", "Salamence": "373", "salamence": "373", "拉帝亞斯": "380", "Latias": "380", "latias": "380",
    "拉帝歐斯": "381", "Latios": "381", "latios": "381", "草苗龜": "387", "Turtwig": "387", "turtwig": "387",
    "樹林龜": "388", "Grotle": "388", "grotle": "388", "土台龜": "389", "Torterra": "389", "torterra": "389",
    "小火焰猴": "390", "Chimchar": "390", "chimchar": "390", "猛火猴": "391", "Monferno": "391", "monferno": "391",
    "烈焰猴": "392", "Infernape": "392", "infernape": "392", "波加曼": "393", "Piplup": "393", "piplup": "393",
    "波皇子": "394", "Prinplup": "394", "prinplup": "394", "帝王拿波": "395", "Empoleon": "395", "empoleon": "395",
    "小貓怪": "403", "Shinx": "403", "shinx": "403", "勒克貓": "404", "Luxio": "404", "luxio": "404",
    "倫琴貓": "405", "Luxray": "405", "luxray": "405", "飄飄球": "425", "Drifloon": "425", "drifloon": "425",
    "隨風球": "426", "Drifblim": "426", "drifblim": "426", "花岩怪": "442", "Spiritomb": "442", "spiritomb": "442",
    "利歐路": "447", "Riolu": "447", "riolu": "447", "路卡利歐": "448", "Lucario": "448", "lucario": "448",
    "不良蛙": "453", "Croagunk": "453", "croagunk": "453", "毒骷蛙": "454", "Toxicroak": "454", "toxicroak": "454",
    "雪笠怪": "459", "Snover": "459", "snover": "459", "暴雪王": "460", "Abomasnow": "460", "abomasnow": "460",
    "雪吞蟲": "872", "Snom": "872", "snom": "872", "雪絨蛾": "873", "雪绒蛾": "873", "Frosmoth": "873", "frosmoth": "873",
    "利歐路（佳節）": "447-holiday", "利歐路 (佳節)": "447-holiday", "Riolu (Holiday)": "447-holiday", "Riolu(Holiday)": "447-holiday", "riolu (holiday)": "447-holiday", "riolu(holiday)": "447-holiday",
    "克雷色利亞": "488", "Cresselia": "488", "cresselia": "488", "達克萊伊": "491", "Darkrai": "491", "darkrai": "491",
    "食夢夢": "517", "Munna": "517", "munna": "517", "夢夢蝕": "518", "Musharna": "518", "musharna": "518",
    "木棉球": "546", "Cottonee": "546", "cottonee": "546", "風妖精": "547", "Whimsicott": "547", "whimsicott": "547",
    "石居蟹": "557", "Dwebble": "557", "dwebble": "557", "岩殿居蟹": "558", "Crustle": "558", "crustle": "558",
    "哎呀球菇": "590", "Foongus": "590", "foongus": "590", "敗露球菇": "591", "Amoonguss": "591", "amoonguss": "591",
    "毛頭小鷹": "627", "Rufflet": "627", "rufflet": "627", "勇士雄鷹": "628", "Braviary": "628", "braviary": "628",
    "寶寶暴龍": "696", "Tyrunt": "696", "tyrunt": "696", "怪顎龍": "697", "Tyrantrum": "697", "tyrantrum": "697",
    "摔角鷹人": "701", "Hawlucha": "701", "hawlucha": "701", "咚咚鼠": "702", "Dedenne": "702", "dedenne": "702",
    "南瓜精 (小顆種)": "710", "南瓜精（小顆種）": "710", "Pumpkaboo (Small Variety)": "710", "Pumpkaboo(Small)": "710", "pumpkaboo (small variety)": "710", "pumpkaboo(small)": "710", "南瓜精 (中顆種)": "710", "南瓜精（中顆種）": "710",
    "Pumpkaboo (Medium Variety)": "710", "Pumpkaboo(Medium)": "710", "pumpkaboo (medium variety)": "710", "pumpkaboo(medium)": "710", "南瓜精 (大顆種)": "710", "南瓜精（大顆種）": "710", "Pumpkaboo (Large Variety)": "710", "Pumpkaboo(Large)": "710", "pumpkaboo (large variety)": "710", "pumpkaboo(large)": "710",
    "南瓜精 (巨顆種)": "710", "南瓜精（巨顆種）": "710", "Pumpkaboo (Jumbo Variety)": "710", "Pumpkaboo(Jumbo)": "710", "pumpkaboo (jumbo variety)": "710", "pumpkaboo(jumbo)": "710", "南瓜怪人 (小顆種)": "711", "南瓜怪人（小顆種）": "711",
    "Gourgeist (Small Variety)": "711", "Gourgeist(Small)": "711", "gourgeist (small variety)": "711", "gourgeist(small)": "711", "南瓜怪人 (中顆種)": "711", "南瓜怪人（中顆種）": "711", "Gourgeist (Medium Variety)": "711", "Gourgeist(Medium)": "711", "gourgeist (medium variety)": "711", "gourgeist(medium)": "711",
    "南瓜怪人 (大顆種)": "711", "南瓜怪人（大顆種）": "711", "Gourgeist (Large Variety)": "711", "Gourgeist(Large)": "711", "gourgeist (large variety)": "711", "gourgeist(large)": "711", "南瓜怪人 (巨顆種)": "711", "南瓜怪人（巨顆種）": "711",
    "Gourgeist (Jumbo Variety)": "711", "Gourgeist(Jumbo)": "711", "gourgeist (jumbo variety)": "711", "gourgeist(jumbo)": "711", "嗡蝠": "714", "Noibat": "714", "noibat": "714", "音波龍": "715",
    "Noivern": "715", "noivern": "715", "強顎雞母蟲": "736", "Grubbin": "736", "grubbin": "736", "蟲電寶": "737",
    "Charjabug": "737", "charjabug": "737", "鍬農炮蟲": "738", "Vikavolt": "738", "vikavolt": "738", "萌虻": "742",
    "Cutiefly": "742", "cutiefly": "742", "蝶結萌虻": "743", "Ribombee": "743", "ribombee": "743", "童偶熊": "759",
    "Stufful": "759", "stufful": "759", "穿著熊": "760", "Bewear": "760", "bewear": "760", "花療環環": "764",
    "Comfey": "764", "comfey": "764", "托戈德瑪爾": "777", "Togedemaru": "777", "togedemaru": "777", "謎擬Ｑ": "778", "謎擬Q": "778",
    "Mimikyu": "778", "mimikyu": "778", "老翁龍": "780", "Drampa": "780", "drampa": "780", "古月鳥": "845",
    "Cramorant": "845", "cramorant": "845", "毒電嬰": "848", "Toxel": "848", "toxel": "848", "顫弦蠑螈（高調的樣子）": "849",
    "顫弦蠑螈 (高調的樣子)": "849", "Toxtricity (Amped Form)": "849", "Toxtricity(Amped)": "849", "toxtricity (amped form)": "849", "toxtricity(amped)": "849", "顫弦蠑螈（低調的樣子）": "849-toxtricitylowkeyform", "顫弦蠑螈 (低調的樣子)": "849-toxtricitylowkeyform", "Toxtricity (Low Key Form)": "849-toxtricitylowkeyform", "Toxtricity(Low Key)": "849-toxtricitylowkeyform",
    "toxtricity (low key form)": "849-toxtricitylowkeyform", "toxtricity(low key)": "849-toxtricitylowkeyform", "新葉喵": "906", "Sprigatito": "906", "sprigatito": "906", "蒂蕾喵": "907", "Floragato": "907",
    "floragato": "907", "魔幻假面喵": "908", "Meowscarada": "908", "meowscarada": "908", "呆火鱷": "909", "Fuecoco": "909",
    "fuecoco": "909", "炙燙鱷": "910", "Crocalor": "910", "crocalor": "910", "骨紋巨聲鱷": "911", "Skeledirge": "911",
    "skeledirge": "911", "潤水鴨": "912", "Quaxly": "912", "quaxly": "912", "湧躍鴨": "913", "Quaxwell": "913",
    "quaxwell": "913", "狂歡浪舞鴨": "914", "Quaquaval": "914", "quaquaval": "914", "布撥": "921", "Pawmi": "921",
    "pawmi": "921", "布土撥": "922", "Pawmo": "922", "pawmo": "922", "巴布土撥": "923", "Pawmot": "923",
    "pawmot": "923", "小鍛匠": "957", "Tinkatink": "957", "tinkatink": "957", "巧鍛匠": "958", "Tinkatuff": "958",
    "tinkatuff": "958", "巨鍛匠": "959", "Tinkaton": "959", "tinkaton": "959", "走鯨": "974", "Cetoddle": "974",
    "cetoddle": "974", "浩大鯨": "975", "Cetitan": "975", "cetitan": "975", "南瓜精": "710", "Pumpkaboo": "710",
    "pumpkaboo": "710", "南瓜怪人": "711", "Gourgeist": "711", "gourgeist": "711"
  };

  function getActiveIslandSpawns(island, isExpert) {
    if (isExpert && island && island.expertMode && island.expertMode.spawns) {
      return island.expertMode.spawns;
    }
    return (island && island.spawns) ? island.spawns : { dozing: [], snoozing: [], slumbering: [] };
  }

  function getPokemonAvatarUrl(pOrName, name_en) {
    if (typeof window !== 'undefined' && typeof window.getItemIcon === 'function') {
      const arg = (pOrName && typeof pOrName === 'object') ? pOrName : { name: pOrName, name_en: name_en };
      const url = window.getItemIcon(arg);
      if (url && !url.startsWith('data:image/svg+xml')) return url;
    }
    const name = (pOrName && typeof pOrName === 'object') ? (pOrName.name_cn || pOrName.name) : pOrName;
    const nEn = (pOrName && typeof pOrName === 'object') ? pOrName.name_en : name_en;
    const normFull = name ? String(name).replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）') : '';
    const normHalf = name ? String(name).replace(/（/g, ' (').replace(/）/g, ')') : '';
    const nEnLower = nEn ? String(nEn).toLowerCase() : '';
    if (typeof window !== 'undefined' && Array.isArray(window.allPokemons) && window.allPokemons.length > 0) {
      const idx = _getWikiPkmIndex(window.allPokemons);
      const p = (name && idx['cn:' + name]) || (normFull && idx['cn:' + normFull]) || (normHalf && idx['cn:' + normHalf]) || (nEn && (idx['en:' + nEn] || idx['en:' + nEnLower]));
      if (p) {
        if (p.icon && typeof p.icon === 'string' && p.icon.trim() !== '') return p.icon;
        if (p.icon_url && typeof p.icon_url === 'string' && p.icon_url.trim() !== '') return p.icon_url;
        if (p.formatted_no) return `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png`;
      }
    }
    const dex = (name && POKEMON_SPRITE_FALLBACK[name]) ||
                (normFull && POKEMON_SPRITE_FALLBACK[normFull]) ||
                (normHalf && POKEMON_SPRITE_FALLBACK[normHalf]) ||
                (nEn && (POKEMON_SPRITE_FALLBACK[nEn] || POKEMON_SPRITE_FALLBACK[nEnLower]));
    if (dex) {
      return `https://www.serebii.net/pokemonsleep/pokemon/icon/${dex}.png`;
    }
    return '';
  }

  function getIslandPokemonDexCode(p) {
    if (!p) return '';
    const name = p.name_cn || p.name || '';
    const normFull = name ? String(name).replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）') : '';
    const normHalf = name ? String(name).replace(/（/g, ' (').replace(/）/g, ')') : '';
    const nEn = p.name_en || '';
    const nEnLower = nEn ? String(nEn).toLowerCase() : '';
    if (typeof window !== 'undefined' && Array.isArray(window.allPokemons) && window.allPokemons.length > 0) {
      const idx = _getWikiPkmIndex(window.allPokemons);
      const found = (name && idx['cn:' + name]) || (normFull && idx['cn:' + normFull]) || (normHalf && idx['cn:' + normHalf]) || (nEn && (idx['en:' + nEn] || idx['en:' + nEnLower]));
      if (found) {
        if (found.icon_url && typeof found.icon_url === 'string') {
          const m = found.icon_url.match(/\/icon\/([^/.]+)\.png$/);
          if (m) return m[1];
        }
        if (found.formatted_no) return String(found.formatted_no);
      }
    }
    return (name && POKEMON_SPRITE_FALLBACK[name]) ||
           (normFull && POKEMON_SPRITE_FALLBACK[normFull]) ||
           (normHalf && POKEMON_SPRITE_FALLBACK[normHalf]) ||
           (nEn && (POKEMON_SPRITE_FALLBACK[nEn] || POKEMON_SPRITE_FALLBACK[nEnLower])) ||
           '';
  }

  function getIslandPokemonDexOrder(p) {
    if (!p) return 9999999;
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    if (gc && typeof gc.getOfficialPokemonDexOrder === 'function' && typeof window !== 'undefined' && Array.isArray(window.allPokemons) && window.allPokemons.length > 0) {
      const name = p.name_cn || p.name || '';
      const normFull = name ? String(name).replace(/\s*\(\s*/g, '（').replace(/\s*\)\s*/g, '）') : '';
      const normHalf = name ? String(name).replace(/（/g, ' (').replace(/）/g, ')') : '';
      const nEn = p.name_en || '';
      const nEnLower = nEn ? String(nEn).toLowerCase() : '';
      const idx = _getWikiPkmIndex(window.allPokemons);
      const found = (name && idx['cn:' + name]) || (normFull && idx['cn:' + normFull]) || (normHalf && idx['cn:' + normHalf]) || (nEn && (idx['en:' + nEn] || idx['en:' + nEnLower]));
      if (found) return gc.getOfficialPokemonDexOrder(found);
    }
    const rawDex = getIslandPokemonDexCode(p);
    const num = parseInt(rawDex, 10);
    const base = isNaN(num) ? 9999 : num;
    const isForm = String(rawDex).includes('-') || (p.name && (p.name.includes('樣子') || p.name.includes('低調') || p.name.includes('萬聖節') || p.name.includes('佳節') || p.name.includes('船長')));
    return base * 100 + (isForm ? 1 : 0);
  }

  function filterIslandSleepType(sleepType) {
    if (!['all', 'dozing', 'snoozing', 'slumbering'].includes(sleepType)) return;
    currentIslandSleepType = sleepType;
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) {
        storage.setItem(STORAGE_KEY_ISLAND_SLEEP_TYPE, sleepType);
      }
    } catch (e) {}
    refreshIslandsSubpanel();
  }

  const _rankScoreCache = Object.create(null);

  function getSnorlaxRankScore(rankStr) {
    if (!rankStr || rankStr === '-' || rankStr.trim() === '') return -1;
    const cached = _rankScoreCache[rankStr];
    if (cached !== undefined) return cached;
    const parts = rankStr.trim().split(/\s+/);
    const tier = (parts[0] || '').toLowerCase();
    const num = parseInt(parts[1], 10) || 0;
    let score = 0;
    if (tier === 'basic') score = 100 + num;
    else if (tier === 'great') score = 200 + num;
    else if (tier === 'ultra') score = 300 + num;
    else if (tier === 'master') score = 400 + num;
    _rankScoreCache[rankStr] = score;
    return score;
  }

  function sortIslandSpawns(col) {
    if (!['pokemon', 's1', 's2', 's3', 's4'].includes(col)) return;
    if (islandSpawnsSortCol === col) {
      if (islandSpawnsSortDir === 'desc') {
        islandSpawnsSortDir = 'asc';
      } else if (islandSpawnsSortDir === 'asc') {
        islandSpawnsSortCol = null;
        islandSpawnsSortDir = null;
      } else {
        islandSpawnsSortDir = 'desc';
      }
    } else {
      islandSpawnsSortCol = col;
      islandSpawnsSortDir = 'desc';
    }
    refreshIslandsSubpanel();
  }

  function getIslandSpawnsSort() {
    return { col: islandSpawnsSortCol, dir: islandSpawnsSortDir };
  }

  function islandSceneSrc(island) {
    const basePath = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) || '';
    const rel = island && (island.imageScene || island.image);
    if (!rel) return '';
    if (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') {
      return window.resolveLocalAssetUrl(rel);
    }
    if (/^https?:\/\//.test(rel)) return rel;
    return `${basePath}${rel}`;
  }

  function ensureIslandSceneLayer(host) {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return null;
    let layer = document.querySelector('.island-scene-layer');
    if (!layer && typeof document.createElement === 'function') {
      layer = document.createElement('div');
      layer.className = 'island-scene-layer';
      layer.setAttribute('aria-hidden', 'true');
      layer.innerHTML = '<img class="island-scene-photo" width="1280" height="686" fetchpriority="high" decoding="async" alt=""><div class="island-scene-fade"></div>';
    }
    if (!layer) return null;
    if (host && layer.parentElement !== host && typeof host.insertBefore === 'function') {
      host.insertBefore(layer, host.firstChild);
    }
    if (typeof document.querySelectorAll === 'function') {
      document.querySelectorAll('.island-scene-layer').forEach(el => {
        if (el !== layer && el.remove) el.remove();
      });
    }
    return layer;
  }

  const _preloadedIslandSceneUrls = new Set();

  function placeIslandSceneLayer(prewarmMode) {
    const isH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
    const panelWiki = document.getElementById('panel-wiki');
    const islandsPanel = document.getElementById('wiki-subpanel-islands');
    const clearHost = (el) => {
      if (!el) return;
      el.style.backgroundImage = '';
      el.classList.remove('island-scene-host');
      el.classList.remove('has-island-scene');
    };
    if (typeof document.querySelectorAll !== 'function' || typeof document.querySelector !== 'function') return;
    if (currentWikiSubTab !== 'islands') {
      if (isH5 && prewarmMode && islandsPanel) {
        // Pre-mount scene layer inside #wiki-subpanel-islands Fragment so swiping into Islands has zero pop-in
      } else {
        clearHost(panelWiki);
        if (!isH5) {
          clearHost(islandsPanel);
          document.querySelectorAll('.island-scene-layer').forEach(el => {
            if (el.classList) el.classList.add('island-scene-hidden');
          });
          if (prewarmMode && typeof Image === 'function') {
            try {
              const isl = ISLANDS_DATA.find(i => i.id === currentIslandId) || ISLANDS_DATA[0];
              const pSrc = islandSceneSrc(isl);
              if (pSrc && !_preloadedIslandSceneUrls.has(pSrc)) {
                _preloadedIslandSceneUrls.add(pSrc);
                const loader = new Image();
                loader.decoding = 'async';
                loader.src = pSrc;
                if (typeof loader.decode === 'function') loader.decode().catch(() => {});
              }
            } catch (e) {}
          }
        }
        return;
      }
    }
    const host = isH5 ? islandsPanel : panelWiki;
    if (!host) return;
    const layer = ensureIslandSceneLayer(host);
    if (!layer) return;
    const island = ISLANDS_DATA.find(i => i.id === currentIslandId) || ISLANDS_DATA[0];
    const src = islandSceneSrc(island);
    if (layer.classList) layer.classList.remove('island-scene-hidden');
    const img = layer.querySelector && layer.querySelector('.island-scene-photo');
    if (img && src) {
      if (img.dataset) {
        delete img.dataset.fb;
        delete img.dataset.retrySrc;
        delete img.dataset.pkImgFailed;
        delete img.dataset.pkImgFallback;
        delete img.dataset.pkTriedOnline;
        if (island && island.image) img.dataset.orig = island.image;
        else delete img.dataset.orig;
      }
      if (img.getAttribute('src') !== src) img.src = src;
      if (typeof img.decode === 'function' && !img.complete) {
        try { img.decode().catch(() => {}); } catch (e) {}
      }
    }
    host.classList.add('has-island-scene');
    if (panelWiki !== host) clearHost(panelWiki);
    if (islandsPanel !== host) clearHost(islandsPanel);
  }

  function scrollActiveIslandTabIntoView() {
    const strip = typeof document !== 'undefined' && document.querySelector
      ? document.querySelector('#wiki-subpanel-islands .island-nav-strip')
      : null;
    if (!strip) return;
    const active = strip.querySelector && strip.querySelector('.island-tab-btn.active');
    if (!active || typeof active.getBoundingClientRect !== 'function') return;
    const stripRect = strip.getBoundingClientRect();
    const btnRect = active.getBoundingClientRect();
    const pad = 12;
    if (btnRect.left < stripRect.left) {
      strip.scrollLeft += (btnRect.left - stripRect.left) - pad;
    } else if (btnRect.right > stripRect.right) {
      strip.scrollLeft += (btnRect.right - stripRect.right) + pad;
    }
  }

  let islandSpawnsTouchY = 0;

  // --- 8.5. 島嶼睡姿未收集清單追蹤與今晚推薦睡眠類型 (Sleep Style Uncollected Tracker) ---
  const STORAGE_KEY_COLLECTED_SLEEP_STYLES = 'pksleep_collected_sleep_styles_v1';
  const STORAGE_KEY_ISLAND_UNCOLLECTED_ONLY = 'pksleep_island_uncollected_only';

  function _getIslandStorage() {
    try {
      return (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
    } catch (e) {
      return null;
    }
  }

  function loadCollectedSleepStylesSet() {
    const set = new Set();
    try {
      const storage = _getIslandStorage();
      if (storage) {
        const raw = storage.getItem(STORAGE_KEY_COLLECTED_SLEEP_STYLES);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr)) {
            arr.forEach(k => { if (typeof k === 'string' && k) set.add(k); });
          }
        }
      }
    } catch (e) {}
    return set;
  }

  function getSavedIslandUncollectedOnly() {
    try {
      const storage = _getIslandStorage();
      if (storage) {
        return storage.getItem(STORAGE_KEY_ISLAND_UNCOLLECTED_ONLY) === 'true';
      }
    } catch (e) {}
    return false;
  }

  let collectedSleepStylesSet = loadCollectedSleepStylesSet();
  let isIslandUncollectedOnly = getSavedIslandUncollectedOnly();

  function saveCollectedSleepStylesSet() {
    try {
      const storage = _getIslandStorage();
      if (storage) {
        storage.setItem(STORAGE_KEY_COLLECTED_SLEEP_STYLES, JSON.stringify(Array.from(collectedSleepStylesSet)));
      }
    } catch (e) {}
  }

  function getCollectedSleepStyleKey(pkmName, star) {
    if (!pkmName || !star) return '';
    return String(pkmName).trim() + ':' + Number(star);
  }

  function isSleepStyleCollected(pkmName, star) {
    const key = getCollectedSleepStyleKey(pkmName, star);
    return key ? collectedSleepStylesSet.has(key) : false;
  }

  function toggleCollectedSleepStyle(pkmName, star, event) {
    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
    const key = getCollectedSleepStyleKey(pkmName, star);
    if (!key) return false;
    if (collectedSleepStylesSet.has(key)) {
      collectedSleepStylesSet.delete(key);
    } else {
      collectedSleepStylesSet.add(key);
    }
    saveCollectedSleepStylesSet();
    refreshIslandsSubpanel();
    return collectedSleepStylesSet.has(key);
  }

  function setCollectedSleepStyles(keysArray) {
    collectedSleepStylesSet = new Set(Array.isArray(keysArray) ? keysArray.filter(Boolean) : []);
    saveCollectedSleepStylesSet();
    refreshIslandsSubpanel();
  }

  function toggleIslandUncollectedOnly(checked) {
    isIslandUncollectedOnly = typeof checked === 'boolean' ? checked : !isIslandUncollectedOnly;
    try {
      const storage = _getIslandStorage();
      if (storage) {
        storage.setItem(STORAGE_KEY_ISLAND_UNCOLLECTED_ONLY, isIslandUncollectedOnly ? 'true' : 'false');
      }
    } catch (e) {}
    refreshIslandsSubpanel();
  }

  function hasUncollectedStylesOnRow(pkmSpawnRow) {
    if (!pkmSpawnRow || !pkmSpawnRow.name) return false;
    const stars = [
      { star: 1, rank: pkmSpawnRow.s1 },
      { star: 2, rank: pkmSpawnRow.s2 },
      { star: 3, rank: pkmSpawnRow.s3 },
      { star: 4, rank: pkmSpawnRow.s4 }
    ];
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (s.rank && s.rank !== '-' && !isSleepStyleCollected(pkmSpawnRow.name, s.star)) {
        return true;
      }
    }
    return false;
  }

  function getIslandSleepStyleStats(islandId, isExpert) {
    const targetId = islandId || currentIslandId || 'greengrass';
    const island = ISLANDS_DATA.find(i => i.id === targetId) || ISLANDS_DATA[0];
    const useExpert = (typeof isExpert === 'boolean') ? isExpert : (targetId === currentIslandId && isExpertModeActive);
    const activeSpawns = getActiveIslandSpawns(island, useExpert);
    const bySleepType = {
      dozing: { total: 0, collected: 0, uncollected: 0 },
      snoozing: { total: 0, collected: 0, uncollected: 0 },
      slumbering: { total: 0, collected: 0, uncollected: 0 }
    };
    if (activeSpawns) {
      ['dozing', 'snoozing', 'slumbering'].forEach(st => {
        const list = Array.isArray(activeSpawns[st]) ? activeSpawns[st] : [];
        list.forEach(p => {
          if (isIslandLegendaryOnly && !isLegendaryPokemon(p)) return;
          [1, 2, 3, 4].forEach(star => {
            const rankStr = p['s' + star];
            if (rankStr && rankStr !== '-') {
              bySleepType[st].total += 1;
              if (isSleepStyleCollected(p.name, star)) {
                bySleepType[st].collected += 1;
              } else {
                bySleepType[st].uncollected += 1;
              }
            }
          });
        });
      });
    }
    const totalStyles = bySleepType.dozing.total + bySleepType.snoozing.total + bySleepType.slumbering.total;
    const collectedStyles = bySleepType.dozing.collected + bySleepType.snoozing.collected + bySleepType.slumbering.collected;
    const uncollectedStyles = totalStyles - collectedStyles;
    const completionPct = totalStyles > 0 ? Math.round((collectedStyles / totalStyles) * 100) : 0;

    let recommendedSleepType = 'dozing';
    let maxUncollected = -1;
    ['dozing', 'snoozing', 'slumbering'].forEach(st => {
      if (bySleepType[st].uncollected > maxUncollected) {
        maxUncollected = bySleepType[st].uncollected;
        recommendedSleepType = st;
      }
    });

    return {
      islandId: targetId,
      totalStyles,
      collectedStyles,
      uncollectedStyles,
      completionPct,
      bySleepType,
      recommendedSleepType,
      recommendedUncollectedCount: Math.max(0, maxUncollected)
    };
  }

  function attachIslandSleepTrackerExports(targetObj, winObj) {
    const api = {
      STORAGE_KEY_COLLECTED_SLEEP_STYLES,
      STORAGE_KEY_ISLAND_UNCOLLECTED_ONLY,
      getCollectedSleepStyleKey,
      isSleepStyleCollected,
      toggleCollectedSleepStyle,
      setCollectedSleepStyles,
      getCollectedSleepStyles: () => Array.from(collectedSleepStylesSet),
      toggleIslandUncollectedOnly,
      getIsIslandUncollectedOnly: () => isIslandUncollectedOnly,
      hasUncollectedStylesOnRow,
      getIslandSleepStyleStats
    };
    if (targetObj) Object.assign(targetObj, api);
    if (winObj) Object.assign(winObj, api);
  }


  function getIslandSpawnsCoordinatorEls() {
    const isH5 = !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
    const islandsPane = document.getElementById('wiki-subpanel-islands');
    const scroller = (isH5 && islandsPane) ? islandsPane : document.getElementById('panel-wiki');
    const host = document.querySelector('#wiki-subpanel-islands .island-spawns-coordinator');
    const card = host && host.querySelector('.island-spawns-card');
    const wrap = card && card.querySelector('.wiki-table-wrapper');
    const subnav = document.querySelector('#panel-wiki .wiki-subnav-bar');
    return { scroller: scroller, host: host, card: card, wrap: wrap, subnav: subnav };
  }

  function islandSpawnsTabActive() {
    if (currentWikiSubTab !== 'islands') return false;
    const panel = document.getElementById('wiki-subpanel-islands');
    return !!(panel && panel.classList.contains('active') && !panel.classList.contains('vp-pane-offscreen') && panel.style.display !== 'none');
  }

  function releaseIslandSpawnsPin() {
    const els = getIslandSpawnsCoordinatorEls();
    if (els.card) {
      els.card.classList.remove('is-spawns-pinned', 'is-spawns-drag-frozen');
      els.card.style.left = '';
      els.card.style.width = '';
      els.card.style.removeProperty('--spawns-pin-top');
      els.card.style.removeProperty('--spawns-pin-h');
      els.card.style.removeProperty('--spawns-drag-top');
    }
    if (els.host) els.host.style.height = '';
    if (els.wrap) els.wrap.scrollTop = 0;
  }

  function freezeIslandSpawnsPinForDrag(freeze) {
    if (!document.body || !document.body.classList.contains('mobile-h5-app')) return;
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.card || !els.host) return;
    if (freeze) {
      if (!els.card.classList.contains('is-spawns-pinned')) return;
      if (els.card.classList.contains('is-spawns-drag-frozen')) return;
      const pinTop = els.subnav
        ? els.subnav.getBoundingClientRect().bottom
        : (els.scroller ? els.scroller.getBoundingClientRect().top : 0);
      const hostRect = els.host.getBoundingClientRect();
      const offsetTop = Math.max(0, Math.round(pinTop - hostRect.top));
      els.card.style.setProperty('--spawns-drag-top', offsetTop + 'px');
      els.card.classList.add('is-spawns-drag-frozen');
    } else {
      if (els.card.classList.contains('is-spawns-drag-frozen')) {
        els.card.classList.remove('is-spawns-drag-frozen');
        els.card.style.removeProperty('--spawns-drag-top');
      }
      if (islandSpawnsTabActive()) {
        applyIslandSpawnsCoordinator();
      }
    }
  }

  function applyIslandSpawnsCoordinator() {
    if (!document.body || !document.body.classList.contains('mobile-h5-app')) return;
    const islandsPane = document.getElementById('wiki-subpanel-islands');
    if (islandsPane && (islandsPane.classList.contains('vp-active-pane') || islandsPane.classList.contains('vp-pane-visible'))) {
      return;
    }
    if (!islandSpawnsTabActive()) {
      if (islandsPane && islandsPane.classList.contains('vp-pane-offscreen')) {
        freezeIslandSpawnsPinForDrag(true);
        return;
      }
      releaseIslandSpawnsPin();
      return;
    }
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.scroller || !els.host || !els.card || !els.wrap) return;
    // 批次執行所有 Layout 讀取，避免讀寫交錯觸發 Forced Synchronous Layout
    const sRect = els.scroller.getBoundingClientRect();
    const pinTop = els.subnav ? els.subnav.getBoundingClientRect().bottom : sRect.top;
    const hostRect = els.host.getBoundingClientRect();
    const pinH = Math.max(160, Math.round(sRect.bottom - pinTop));
    const shouldPin = hostRect.top <= pinTop + 0.5;
    // 批次執行所有 DOM Style 寫入
    els.card.style.setProperty('--spawns-pin-h', pinH + 'px');
    if (!shouldPin) {
      els.card.classList.remove('is-spawns-pinned');
      els.card.style.left = '';
      els.card.style.width = '';
      els.card.style.removeProperty('--spawns-pin-top');
      els.host.style.height = '';
      els.wrap.scrollTop = 0;
      return;
    }
    if (!els.host.style.height) {
      els.host.style.height = pinH + 'px';
    }
    els.card.classList.add('is-spawns-pinned');
    els.card.style.setProperty('--spawns-pin-top', pinTop + 'px');
    els.card.style.left = hostRect.left + 'px';
    els.card.style.width = hostRect.width + 'px';
  }

  let _islandCoordRafId = 0;

  function scheduleIslandSpawnsCoordinator() {
    if (_islandCoordRafId) return;
    if (typeof requestAnimationFrame === 'function') {
      _islandCoordRafId = requestAnimationFrame(function () {
        _islandCoordRafId = 0;
        applyIslandSpawnsCoordinator();
      });
    } else {
      applyIslandSpawnsCoordinator();
    }
  }

  function consumeIslandSpawnsNestedDy(dy) {
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.scroller || !els.wrap || !els.card || !dy) return;
    if (!els.card.classList.contains('is-spawns-pinned')) {
      els.scroller.scrollTop += dy;
      scheduleIslandSpawnsCoordinator();
      return;
    }
    if (els.wrap.scrollTop <= 0 && dy < 0) {
      els.scroller.scrollTop += dy;
      scheduleIslandSpawnsCoordinator();
    }
  }

  function onIslandSpawnsCardTouchStart(e) {
    if (e.touches && e.touches[0]) islandSpawnsTouchY = e.touches[0].clientY;
  }

  function onIslandSpawnsCardTouchMove(e) {
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.card || !els.card.classList.contains('is-spawns-pinned')) return;
    if (!e.touches || !e.touches[0]) return;
    const y = e.touches[0].clientY;
    const dy = islandSpawnsTouchY - y;
    islandSpawnsTouchY = y;
    if (!dy) return;
    if (els.wrap && els.wrap.scrollTop <= 0 && dy < 0) {
      if (e.cancelable) e.preventDefault();
      consumeIslandSpawnsNestedDy(dy);
    }
  }

  function onIslandSpawnsCardWheel(e) {
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.card || !els.card.classList.contains('is-spawns-pinned')) return;
    if (e.deltaY < 0 && els.wrap && els.wrap.scrollTop <= 0) {
      if (e.cancelable) e.preventDefault();
      consumeIslandSpawnsNestedDy(e.deltaY);
    }
  }

  function bindIslandSpawnsCoordinator() {
    if (!document.body || !document.body.classList.contains('mobile-h5-app')) return;
    const els = getIslandSpawnsCoordinatorEls();
    if (els.scroller && els.scroller.dataset.spawnsCoordinatorBound !== '1') {
      els.scroller.dataset.spawnsCoordinatorBound = '1';
      els.scroller.addEventListener('scroll', scheduleIslandSpawnsCoordinator, { passive: true });
      window.addEventListener('resize', scheduleIslandSpawnsCoordinator);
    }
    if (els.card && els.card.dataset.spawnsCoordinatorBound !== '1') {
      els.card.dataset.spawnsCoordinatorBound = '1';
      els.card.addEventListener('touchstart', onIslandSpawnsCardTouchStart, { passive: true });
      els.card.addEventListener('touchmove', onIslandSpawnsCardTouchMove, { passive: false });
      els.card.addEventListener('wheel', onIslandSpawnsCardWheel, { passive: false });
    }
    applyIslandSpawnsCoordinator();
  }

  function refreshIslandsSubpanel() {
    const panel = document.getElementById('wiki-subpanel-islands');
    const panelWiki = document.getElementById('panel-wiki');
    const live = (typeof document !== 'undefined' && document.querySelector)
      ? document.querySelector('.island-scene-layer')
      : null;
    if (live && panelWiki && live.parentElement !== panelWiki && typeof panelWiki.insertBefore === 'function') {
      panelWiki.insertBefore(live, panelWiki.firstChild);
    }
    if (panel) {
      panel.innerHTML = renderIslandsSubpanel();
    }
    placeIslandSceneLayer();
    try { scrollActiveIslandTabIntoView(); } catch (e) {}
    try { bindIslandSpawnsCoordinator(); } catch (e) {}
  }

  function renderIslandsSubpanel() {
    const getLocIslandName = (isl) => {
      if (!isl) return '';
      return window.I18N?.getIslandName?.(isl.name) || (window.I18N?.field?.(isl, 'name') ?? isl.name);
    };
    const island = ISLANDS_DATA.find(i => i.id === currentIslandId) || ISLANDS_DATA[0];
    const isExpert = island.hasExpertMode && isExpertModeActive;

    const normalNavHtml = ISLANDS_DATA.map(isl => {
      const isActive = !isExpert && isl.id === currentIslandId;
      const islName = getLocIslandName(isl);
      const thumbSrc = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? (window.resolveLocalAssetUrl(isl.image) || isl.image)
        : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function') ? (window.mapExternalToLocalAsset(isl.image) || isl.image) : isl.image);
      return `
        <button type="button" class="island-tab-btn ${isActive ? 'active' : ''}" onclick="window.WikiDB.selectIsland('${isl.id}', false)" title="${islName}" aria-label="${islName}">
          <img src="${thumbSrc}" class="island-tab-thumb" alt="${islName}" width="48" height="48" loading="lazy" decoding="async" data-orig="${isl.image || ''}">
          <span class="island-tab-indicator"></span>
        </button>
      `;
    }).join('');

    const exIslands = ISLANDS_DATA.filter(isl => isl.hasExpertMode);
    const exNavHtml = exIslands.map(isl => {
      const isActive = isExpert && isl.id === currentIslandId;
      const baseName = getLocIslandName(isl);
      const islName = baseName + ' EX';
      const thumbSrc = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? (window.resolveLocalAssetUrl(isl.image) || isl.image)
        : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function') ? (window.mapExternalToLocalAsset(isl.image) || isl.image) : isl.image);
      return `
        <button type="button" class="island-tab-btn island-tab-ex-item ${isActive ? 'active' : ''}" onclick="window.WikiDB.selectIsland('${isl.id}', true)" title="${islName}" aria-label="${islName}">
          <div class="island-tab-thumb-wrapper">
            <img src="${thumbSrc}" class="island-tab-thumb" alt="${islName}" width="48" height="48" loading="lazy" decoding="async" data-orig="${isl.image || ''}">
            <span class="island-tab-ex-tag">EX</span>
          </div>
          <span class="island-tab-indicator"></span>
        </button>
      `;
    }).join('');

    let berriesHtml = '';
    if (island.berriesMode === 'random') {
      if (isExpert) {
        berriesHtml = `
          <div class="island-berries-section">
            <span class="island-berries-label">${window.I18N?.t?.('wiki.ui_island_fav_berries') ?? '喜好樹果:'}</span>
            <span class="island-ex-berry-rule">${window.I18N?.t?.('wiki.ui_island_ex_berry_random') ?? '1種主樹果 + 2種副樹果 (每週隨機)'}</span>
          </div>
        `;
      } else {
        // 萌綠森林為每週隨機樹果, 依需求不展示亦不說明
        berriesHtml = '';
      }
    } else {
      const activeFavBerries = (isExpert && island.expertMode && island.expertMode.favoriteBerries)
        ? island.expertMode.favoriteBerries
        : (island.favoriteBerries || []);
      const berryChips = activeFavBerries.map(bName => {
        const bInfo = BERRY_VALUES_DATA.find(b => b.name === bName);
        const displayName = window.I18N?.getBerryName?.(bName) || (window.I18N?.text?.(bName) ?? bName);
        const rawIconSrc = bInfo ? bInfo.icon : '';
        const iconSrc = (rawIconSrc && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawIconSrc)
          : rawIconSrc;
        const rawType = bInfo ? bInfo.type : '';
        const typeLabel = window.I18N?.getTypeName?.(rawType) || (window.I18N?.text?.(rawType) ?? rawType);
        return `
          <div class="island-berry-chip island-berry-icon-only" title="${displayName} (${typeLabel})">
            ${iconSrc ? `<img src="${iconSrc}" class="island-berry-icon" alt="${displayName}" width="38" height="38" loading="lazy" decoding="async" data-orig="${rawIconSrc}">` : ''}
          </div>
        `;
      }).join('');
      const exBerryRuleHtml = isExpert
        ? `<span class="island-ex-berry-rule">${window.I18N?.t?.('wiki.ui_island_ex_berry_choice') ?? '3選1主果 + 2隨機'}</span>`
        : '';
      berriesHtml = `
        <div class="island-berries-section">
          <span class="island-berries-label">${window.I18N?.t?.('wiki.ui_island_fav_berries') ?? '喜好樹果:'}</span>
          <div class="island-berries-list">${berryChips}</div>
          ${exBerryRuleHtml}
        </div>
      `;
    }

    function renderIslandSleepCell(p, star, rankStr) {
      if (!rankStr || rankStr === '-') {
        return `<span class="rank-badge rank-dash" title="${window.I18N?.t?.('wiki.ui_rank_unavailable') ?? '未出現'}">-</span>`;
      }
      const badgeHtml = formatSnorlaxRankBadge(rankStr);
      const style = getSleepStyleData(p.name, star);
      const safePkmName = (p.name || '').replace(/'/g, "\\'");
      const isCollected = typeof isSleepStyleCollected === 'function' ? isSleepStyleCollected(p.name, star) : false;
      const checkBtnTitle = isCollected
        ? (window.I18N?.t?.('wiki.ui_sleep_collected_title') ?? '已收集 (點擊標記為未收集)')
        : (window.I18N?.t?.('wiki.ui_sleep_uncollected_title') ?? '未收集 (點擊標記為已收集)');
      const checkBtnHtml = `
        <button type="button" class="island-style-check-btn ${isCollected ? 'is-checked' : ''}" data-pkm="${safePkmName}" data-star="${star}" onclick="window.WikiDB.toggleCollectedSleepStyle('${safePkmName}', ${star}, event)" title="${checkBtnTitle}" aria-label="${checkBtnTitle}">${isCollected ? '[✓]' : '[ ]'}</button>
      `;

      if (!style) {
        return `<div class="island-sleep-cell-wrap ${isCollected ? 'is-style-collected' : 'is-style-uncollected'}">${badgeHtml}${checkBtnHtml}</div>`;
      }

      return `
        <div class="island-sleep-cell-wrap ${isCollected ? 'is-style-collected' : 'is-style-uncollected'}" 
             data-pkm="${safePkmName}" 
             data-star="${star}" 
             data-rank="${rankStr}"
             onmouseenter="window.WikiDB.showSleepStylePopover('${safePkmName}', ${star}, '${rankStr}', this, event)"
             onmouseleave="window.WikiDB.closeSleepStylePopover()"
             onclick="window.WikiDB.showSleepStylePopover('${safePkmName}', ${star}, '${rankStr}', this, event)">
          ${badgeHtml}
          ${checkBtnHtml}
        </div>
      `;
    }

    const activeEnergyTiers = (isExpert && island.expertMode && island.expertMode.snorlaxEnergyTiers)
      ? island.expertMode.snorlaxEnergyTiers
      : island.snorlaxEnergyTiers;

    const energyRows = activeEnergyTiers.map(t => `
      <tr>
        <td class="font-bold island-td-mid">${formatSnorlaxRankBadge(t.rank)}</td>
        <td class="font-bold text-accent island-td-mid">${t.energy.toLocaleString()}</td>
      </tr>
    `).join('');

    function formatEnergyK(val) {
      if (!val || val === 0) return '0';
      if (val >= 1000000) {
        return '≥ ' + (val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1) + 'M';
      }
      if (val >= 10000) {
        return '≥ ' + (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k';
      }
      return '≥ ' + val.toLocaleString();
    }

    function getMinRankForDrowsyPower(powerStr, tiers) {
      if (!powerStr || !tiers || !tiers.length) return { rank: 'Basic 1', energy: 0 };
      const cleanNum = parseInt(String(powerStr).replace(/[^0-9]/g, ''), 10) || 0;
      if (cleanNum === 0) return { rank: 'Basic 1', energy: 0 };
      const minEnergyNeeded = Math.ceil(cleanNum / 100);

      if (tiers.length >= 35) {
        let rank = tiers[0].rank || 'Basic 1';
        for (let i = 0; i < tiers.length; i++) {
          if (minEnergyNeeded >= tiers[i].energy) {
            rank = tiers[i].rank;
          } else {
            break;
          }
        }
        return { rank, energy: minEnergyNeeded };
      }

      const great1Obj = tiers.find(t => t.rank === 'Great 1') || { energy: 23385 };
      const ultra1Obj = tiers.find(t => t.rank === 'Ultra 1') || { energy: 79197 };
      const master1Obj = tiers.find(t => t.rank === 'Master 1') || { energy: 187832 };

      const g1 = great1Obj.energy;
      const u1 = ultra1Obj.energy;
      const m1 = master1Obj.energy;

      let rank = 'Basic 1';
      if (minEnergyNeeded < g1) {
        const ratio = minEnergyNeeded / g1;
        if (ratio < 0.133) rank = 'Basic 1';
        else if (ratio < 0.307) rank = 'Basic 2';
        else if (ratio < 0.500) rank = 'Basic 3';
        else if (ratio < 0.733) rank = 'Basic 4';
        else rank = 'Basic 5';
      } else if (minEnergyNeeded < u1) {
        const ratio = (minEnergyNeeded - g1) / (u1 - g1);
        if (ratio < 0.145) rank = 'Great 1';
        else if (ratio < 0.321) rank = 'Great 2';
        else if (ratio < 0.531) rank = 'Great 3';
        else if (ratio < 0.757) rank = 'Great 4';
        else rank = 'Great 5';
      } else if (minEnergyNeeded < m1) {
        const ratio = (minEnergyNeeded - u1) / (m1 - u1);
        if (ratio < 0.132) rank = 'Ultra 1';
        else if (ratio < 0.276) rank = 'Ultra 2';
        else if (ratio < 0.422) rank = 'Ultra 3';
        else if (ratio < 0.708) rank = 'Ultra 4';
        else rank = 'Ultra 5';
      } else {
        rank = 'Master 1';
        for (let i = 0; i < tiers.length; i++) {
          if (tiers[i].rank.startsWith('Master') && minEnergyNeeded >= tiers[i].energy) {
            rank = tiers[i].rank;
          }
        }
      }
      return { rank, energy: minEnergyNeeded };
    }

    const activeFullEnergyTiers = (isExpert && island.expertMode && Array.isArray(island.expertMode.fullRankEnergyTiers))
      ? island.expertMode.fullRankEnergyTiers
      : (Array.isArray(island.fullRankEnergyTiers) ? island.fullRankEnergyTiers : activeEnergyTiers);
    const activeDrowsyPowerSpawns = (isExpert && island.expertMode && Array.isArray(island.expertMode.drowsyPowerSpawns))
      ? island.expertMode.drowsyPowerSpawns
      : (island.drowsyPowerSpawns || []);

    const drowsyRows = activeDrowsyPowerSpawns.map(d => {
      const match = getMinRankForDrowsyPower(d.power, activeFullEnergyTiers);
      const energyText = formatEnergyK(match.energy);
      return `
        <tr>
          <td class="font-bold text-success island-td-mid">${d.count} ${window.I18N?.t?.('wiki.ui_pkm_count_unit') ?? '隻'}</td>
          <td class="font-bold island-td-mid">${d.power}</td>
          <td class="island-drowsy-rank-td">
            <div class="island-drowsy-rank-stack">
              ${formatSnorlaxRankBadge(match.rank)}
              <span class="island-drowsy-energy-sub">${energyText}</span>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const sleepTypeNameMap = {
      dozing: window.I18N?.t?.('wiki.ui_sleep_dozing') ?? '淺淺入夢',
      snoozing: window.I18N?.t?.('wiki.ui_sleep_snoozing') ?? '安然入睡',
      slumbering: window.I18N?.t?.('wiki.ui_sleep_slumbering') ?? '深深入眠'
    };

    const activeSpawns = (typeof getActiveIslandSpawns === 'function')
      ? getActiveIslandSpawns(island, isExpert)
      : (island.spawns || { dozing: [], snoozing: [], slumbering: [] });

    let dozingList = (activeSpawns && activeSpawns.dozing) ? activeSpawns.dozing.map(p => ({ ...p, sleepType: 'dozing' })) : [];
    let snoozingList = (activeSpawns && activeSpawns.snoozing) ? activeSpawns.snoozing.map(p => ({ ...p, sleepType: 'snoozing' })) : [];
    let slumberingList = (activeSpawns && activeSpawns.slumbering) ? activeSpawns.slumbering.map(p => ({ ...p, sleepType: 'slumbering' })) : [];

    if (isIslandLegendaryOnly) {
      dozingList = dozingList.filter(isLegendaryPokemon);
      snoozingList = snoozingList.filter(isLegendaryPokemon);
      slumberingList = slumberingList.filter(isLegendaryPokemon);
    }

    if (typeof isIslandUncollectedOnly !== 'undefined' && isIslandUncollectedOnly && typeof hasUncollectedStylesOnRow === 'function') {
      dozingList = dozingList.filter(hasUncollectedStylesOnRow);
      snoozingList = snoozingList.filter(hasUncollectedStylesOnRow);
      slumberingList = slumberingList.filter(hasUncollectedStylesOnRow);
    }

    let spawnList = [];
    if (currentIslandSleepType === 'all') {
      spawnList = [...dozingList, ...snoozingList, ...slumberingList];
    } else if (currentIslandSleepType === 'dozing') {
      spawnList = [...dozingList];
    } else if (currentIslandSleepType === 'snoozing') {
      spawnList = [...snoozingList];
    } else if (currentIslandSleepType === 'slumbering') {
      spawnList = [...slumberingList];
    } else {
      spawnList = [...dozingList, ...snoozingList, ...slumberingList];
    }

    // 全島嶼睡姿排序處理 (依選中欄位進行 降冪 -> 升冪 -> 預設編號排序)
    if (islandSpawnsSortCol === 'pokemon') {
      spawnList.sort((a, b) => {
        const orderA = getIslandPokemonDexOrder(a);
        const orderB = getIslandPokemonDexOrder(b);
        if (islandSpawnsSortDir === 'desc') {
          if (orderB !== orderA) return orderB - orderA;
          return (b.name || '').localeCompare(a.name || '');
        } else {
          if (orderA !== orderB) return orderA - orderB;
          return (a.name || '').localeCompare(b.name || '');
        }
      });
    } else if (['s1', 's2', 's3', 's4'].includes(islandSpawnsSortCol)) {
      const col = islandSpawnsSortCol;
      spawnList.sort((a, b) => {
        const scoreA = getSnorlaxRankScore(a[col]);
        const scoreB = getSnorlaxRankScore(b[col]);

        if (scoreA >= 0 && scoreB < 0) return -1;
        if (scoreA < 0 && scoreB >= 0) return 1;

        if (scoreA >= 0 && scoreB >= 0 && scoreA !== scoreB) {
          if (islandSpawnsSortDir === 'desc') {
            return scoreB - scoreA;
          } else {
            return scoreA - scoreB;
          }
        }

        const orderDiff = getIslandPokemonDexOrder(a) - getIslandPokemonDexOrder(b);
        if (orderDiff !== 0) return orderDiff;
        return (a.name || '').localeCompare(b.name || '');
      });
    } else {
      // 全島嶼睡姿一律整合並依全國圖鑑編號由小到大排序, 避免三個睡眠狀態分塊堆疊不直觀
      spawnList.sort((a, b) => {
        const orderDiff = getIslandPokemonDexOrder(a) - getIslandPokemonDexOrder(b);
        if (orderDiff !== 0) return orderDiff;
        return (a.name || '').localeCompare(b.name || '');
      });
    }

    let spawnsRows = '';
    if (spawnList.length === 0) {
      const emptyMsg = isIslandLegendaryOnly
        ? (window.I18N?.t?.('wiki.ui_island_leg_empty') ?? '目前選取條件下無棲息之神獸寶可夢')
        : (window.I18N?.t?.('wiki.ui_island_empty') ?? '目前無符合條件之寶可夢');
      spawnsRows = `
        <tr>
          <td colspan="5" class="island-spawns-empty-td">
            ${emptyMsg}
          </td>
        </tr>
      `;
    } else {
      spawnsRows = spawnList.map(p => {
        const pName = window.I18N?.getPokemonName?.(p.name) || (window.I18N?.field?.(p, 'name') ?? p.name);
        const rawPkmAvatar = getPokemonAvatarUrl(p, p.name_en);
        const pkmAvatar = (rawPkmAvatar && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawPkmAvatar)
          : rawPkmAvatar;
        const pkmDex = getIslandPokemonDexCode(p);
        const dexNum = parseInt(pkmDex, 10);
        const dexPrefix = isNaN(dexNum) ? '' : `#${String(dexNum).padStart(3, '0')} `;
        const sleepTypeName = p.sleepType ? (sleepTypeNameMap[p.sleepType] || '') : '';
        const tooltipText = `${dexPrefix}${pName}${sleepTypeName ? ' (' + sleepTypeName + ')' : ''}`;
        return `
          <tr data-sleep-type="${p.sleepType || ''}">
            <td class="island-spawn-td">
              <div class="island-pkm-item island-pkm-icon-only" title="${tooltipText}">
                <img src="${pkmAvatar}" class="island-pkm-avatar" alt="${pName}" title="${tooltipText}" width="32" height="32" loading="lazy" decoding="async" data-orig="${rawPkmAvatar}">
              </div>
            </td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 1, p.s1)}</td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 2, p.s2)}</td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 3, p.s3)}</td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 4, p.s4)}</td>
          </tr>
        `;
      }).join('');
    }

    const totalCount = dozingList.length + snoozingList.length + slumberingList.length;
    const dozingCount = dozingList.length;
    const snoozingCount = snoozingList.length;
    const slumberingCount = slumberingList.length;

    const basePath = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) || '';
    const starImgSrc = `${basePath}assets/star.webp`;

    function renderIslandSortTh(colKey, labelHtml, titleText, extraClass) {
      const isSorted = islandSpawnsSortCol === colKey;
      const thClass = `island-sort-th ${extraClass || 'island-th-center'} ${isSorted ? 'active-sort' : ''}`.trim();
      let arrowSvg = '';
      if (isSorted) {
        if (islandSpawnsSortDir === 'desc') {
          arrowSvg = `<svg class="island-sort-arrow-svg active" viewBox="0 0 10 6" width="10" height="6" fill="currentColor" aria-label="${window.I18N?.t?.('wiki.ui_sort_desc') ?? '降冪'}"><path d="M0 0l5 6 5-6z"/></svg>`;
        } else if (islandSpawnsSortDir === 'asc') {
          arrowSvg = `<svg class="island-sort-arrow-svg active" viewBox="0 0 10 6" width="10" height="6" fill="currentColor" aria-label="${window.I18N?.t?.('wiki.ui_sort_asc') ?? '升冪'}"><path d="M0 6l5-6 5 6z"/></svg>`;
        }
      } else {
        arrowSvg = `<svg class="island-sort-arrow-svg inactive" viewBox="0 0 10 12" width="8" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5L5 1.5L8 4.5M2 7.5L5 10.5L8 7.5"/></svg>`;
      }

      if (colKey === 'pokemon') {
        return `<th class="${thClass}" onclick="window.WikiDB.sortIslandSpawns('${colKey}')" title="${titleText}" data-col="${colKey}"><span class="island-sort-arrow-wrap island-sort-arrow-inline">${arrowSvg}</span>${window.I18N?.t?.('wiki.ui_pkm_col') ?? '寶可夢'}</th>`;
      }

      return `
        <th class="${thClass}" onclick="window.WikiDB.sortIslandSpawns('${colKey}')" title="${titleText}" data-col="${colKey}">
          <div class="island-th-content">
            ${labelHtml}
            <span class="island-sort-arrow-wrap">${arrowSvg}</span>
          </div>
        </th>
      `;
    }

    const exMetaHtml = (isExpert && island.expertMode) ? `
      <div class="island-hero-meta">
        <span class="island-info-chip">${window.I18N?.field?.(island.expertMode, 'unlockReq') ?? (island.expertMode.unlockReq || '')}</span>
        <span class="island-info-chip">${window.I18N?.t?.('wiki.ui_island_ex_pass') ?? '需消耗 EX券 1張'}</span>
        <span class="island-info-chip island-chip-accent">${island.expertMode.primaryBonus ? (window.I18N?.field?.(island.expertMode, 'primaryBonus') ?? island.expertMode.primaryBonus) : (window.I18N?.field?.(island.expertMode, 'bonus') ?? (island.expertMode.bonus || ''))}</span>
        <span class="island-info-chip">${window.I18N?.field?.(island.expertMode, 'penalty') ?? (island.expertMode.penalty || '')}</span>
        <span class="island-info-chip">${window.I18N?.t?.('wiki.ui_island_ex_indep') ?? '獨立 EX 營地加成'}</span>
      </div>
    ` : '';

    const rawSceneSrc = islandSceneSrc(island);
    const sceneSrc = (rawSceneSrc && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? window.resolveLocalAssetUrl(rawSceneSrc)
      : rawSceneSrc;
    const islImageFallback = island.image || '';
    const heroIslandTitle = isExpert ? (getLocIslandName(island) + ' EX') : getLocIslandName(island);
    return `
      <div class="island-scene-layer" aria-hidden="true">
        <img class="island-scene-photo" src="${sceneSrc}" alt="" width="1280" height="686" fetchpriority="high" decoding="async" data-orig="${islImageFallback}">
        <div class="island-scene-fade"></div>
      </div>
      <div class="island-nav-strip">
        ${normalNavHtml}
        <div class="island-nav-divider" title="${window.I18N?.t?.('wiki.ui_island_ex_mode') ?? 'EX 專家模式'}"></div>
        ${exNavHtml}
      </div>

      <div class="island-overview-card">
        <div class="island-hero-banner">
          <div class="island-hero-body">
          <div class="island-hero-content">
            <div class="island-title-group">
              <h3 class="island-hero-title">${heroIslandTitle}</h3>
            </div>
            ${berriesHtml}
          </div>
          ${exMetaHtml}
          <div class="island-dual-grid">
        <div class="island-table-card">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_island_rank_energy') ?? '評級所需能量'}</h3>
          </div>
          <div class="wiki-table-wrapper">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="island-col-rank">${window.I18N?.t?.('wiki.ui_island_rank_col') ?? '評級'}</th>
                  <th class="island-col-energy">${window.I18N?.t?.('wiki.ui_island_energy_col') ?? '所需能量'}</th>
                </tr>
              </thead>
              <tbody>
                ${energyRows}
              </tbody>
            </table>
          </div>
        </div>

        <div class="island-table-card">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_island_spawn_thresholds') ?? '出現數門檻'}</h3>
          </div>
          <div class="wiki-table-wrapper">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="island-col-spawns">${window.I18N?.t?.('wiki.ui_island_spawns_col') ?? '出現數'}</th>
                  <th class="island-col-power">${window.I18N?.t?.('wiki.ui_island_min_power') ?? '最低門檻'}</th>
                  <th class="island-col-100pt">${window.I18N?.t?.('wiki.ui_island_100pt_rank') ?? '分數100分'}</th>
                </tr>
              </thead>
              <tbody>
                ${drowsyRows}
              </tbody>
            </table>
          </div>
        </div>
          </div>
          </div>
        </div>
      </div>

      <div class="island-spawns-coordinator">
      <div class="island-spawns-card">
        <div class="wiki-card-header island-spawns-header">
          <div class="island-spawns-title-wrap">
            <h3 class="wiki-card-title island-spawns-title">${window.I18N?.t?.('wiki.ui_island_habitats_title') ?? '棲息寶可夢與各星級睡姿解鎖門檻'}</h3>
            <label class="island-legendary-switch-label" title="${window.I18N?.t?.('wiki.ui_island_leg_title') ?? '僅展示神獸寶可夢'}">
              <input type="checkbox" id="island-legendary-switch" class="ladder-switch-input" ${isIslandLegendaryOnly ? 'checked' : ''} onchange="window.WikiDB.toggleIslandLegendaryOnly(this.checked)">
              <span class="ladder-switch-slider"></span>
              <span class="ladder-switch-text font-bold">${window.I18N?.t?.('wiki.ui_island_leg_label') ?? '神獸寶可夢'}</span>
            </label>
            <label class="island-legendary-switch-label island-uncollected-switch-label" title="${window.I18N?.t?.('wiki.ui_island_uncol_title') ?? '僅顯示尚有未收集睡姿之寶可夢'}">
              <input type="checkbox" id="island-uncollected-switch" class="ladder-switch-input" ${(typeof isIslandUncollectedOnly !== 'undefined' && isIslandUncollectedOnly) ? 'checked' : ''} onchange="window.WikiDB.toggleIslandUncollectedOnly(this.checked)">
              <span class="ladder-switch-slider"></span>
              <span class="ladder-switch-text font-bold">${window.I18N?.t?.('wiki.ui_island_uncol_label') ?? '僅未收集'}</span>
            </label>
          </div>
          <div class="island-sleep-filters">
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'all' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('all')">
              ${window.I18N?.t?.('wiki.ui_all') ?? '全部'} <span class="island-sleep-count">${totalCount}</span>
            </button>
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'dozing' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('dozing')">
              ${sleepTypeNameMap.dozing} <span class="island-sleep-count">${dozingCount}</span>
            </button>
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'snoozing' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('snoozing')">
              ${sleepTypeNameMap.snoozing} <span class="island-sleep-count">${snoozingCount}</span>
            </button>
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'slumbering' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('slumbering')">
              ${sleepTypeNameMap.slumbering} <span class="island-sleep-count">${slumberingCount}</span>
            </button>
          </div>
        </div>
        ${(() => {
          if (typeof getIslandSleepStyleStats !== 'function') return '';
          const stats = getIslandSleepStyleStats(island.id, isExpert);
          const recType = stats.recommendedSleepType || 'dozing';
          const recLabel = sleepTypeNameMap[recType] || recType;
          const recText = stats.uncollectedStyles === 0
            ? (window.I18N?.t?.('wiki.ui_island_rec_done') ?? '本島嶼睡姿已 100% 收集完成')
            : (window.I18N?.t?.('wiki.ui_island_rec_left', { recLabel, count: stats.recommendedUncollectedCount }) ?? `今晚推薦睡眠類型: ${recLabel} (尚有 ${stats.recommendedUncollectedCount} 種未收集)`);
          return `
            <div class="island-sleep-tracker-bar" id="island-sleep-tracker-bar">
              <div class="island-sleep-progress-pill">
                <span class="tracker-lbl">${window.I18N?.t?.('wiki.ui_island_collected_lbl') ?? '睡姿收集進度:'}</span>
                <strong class="tracker-val text-accent">${stats.collectedStyles} / ${stats.totalStyles}</strong>
                <span class="tracker-pct">(${stats.completionPct}%)</span>
              </div>
              <button type="button" class="island-sleep-rec-pill" onclick="window.WikiDB.filterIslandSleepType('${recType}')" title="${window.I18N?.t?.('wiki.ui_island_rec_title') ?? '點擊篩選推薦睡眠類型'}">
                <span class="rec-text font-bold">${recText}</span>
              </button>
            </div>
          `;
        })()}
        <div class="wiki-table-wrapper">
          <table class="wiki-data-table island-spawns-compact-table">
            <thead>
              <tr>
                ${renderIslandSortTh('pokemon', `<span>${window.I18N?.t?.('wiki.ui_pkm_col') ?? '寶可夢'}</span>`, window.I18N?.t?.('wiki.ui_island_sort_pkm_title') ?? '點選依寶可夢編號排序 (降冪 -> 升冪 -> 回復預設)', 'island-th-pkm')}
                ${[1, 2, 3, 4].map(star => renderIslandSortTh(`s${star}`, `<span class="sleep-star-label">${star}<img src="${starImgSrc}" class="sleep-style-star-icon" alt="Star" width="14" height="14" decoding="async" data-orig="https://www.serebii.net/pokemonsleep/star.png"></span>`, window.I18N?.t?.('wiki.ui_island_sort_star_title', { star }) ?? `點選依 ${star} 星睡姿門檻排序 (降冪 -> 升冪 -> 回復預設)`, 'island-th-center')).join('')}
              </tr>
            </thead>
            <tbody>
              ${spawnsRows}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    `;
  }

  // 監聽寶可夢與睡姿資料庫載入與更新事件，確保非同步載入完成後島嶼分頁若為活動狀態能無縫重刷圖示與睡姿彈窗
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    const refreshIfIslandsActive = function() {
      try {
        if (typeof getCurrentSubTab === 'function' && getCurrentSubTab() === 'islands') {
          refreshIslandsSubpanel();
        }
      } catch (e) {}
    };
    window.addEventListener('pokemon-data-updated', refreshIfIslandsActive);
    window.addEventListener('sleep-styles-updated', refreshIfIslandsActive);
  }

  function bindWikiFloatingFabs() {
    if (typeof window === 'undefined' || typeof window.makeFloatingDraggable !== 'function') return;
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');

    // 食材天梯料理高亮懸浮球：桌面網頁版與行動端 H5 皆支援平滑拖曳與左右磁吸
    const recipeHighlightFab = document.getElementById('ladder-recipe-highlight-fab');
    if (recipeHighlightFab && !recipeHighlightFab._hasDraggable) {
      recipeHighlightFab._hasDraggable = true;
      window.makeFloatingDraggable(recipeHighlightFab, () => openLadderRecipeModal());
    }

    if (!isMobileH5) return;
    const ladderFab = document.getElementById('ladder-sidebar-bookmark-handle-fab') || document.getElementById('ladder-sidebar-bookmark-handle');
    if (ladderFab && !ladderFab._hasDraggable) {
      ladderFab._hasDraggable = true;
      window.makeFloatingDraggable(ladderFab, () => openLadderSidebar());
    }
    const skillLadderFab = document.getElementById('skill-ladder-sidebar-bookmark-handle');
    if (skillLadderFab && !skillLadderFab._hasDraggable) {
      skillLadderFab._hasDraggable = true;
      window.makeFloatingDraggable(skillLadderFab, () => {
        if (typeof openSkillLadderSidebar === 'function') openSkillLadderSidebar();
        else if (window.WikiDB && typeof window.WikiDB.openSkillLadderSidebar === 'function') window.WikiDB.openSkillLadderSidebar();
      });
    }
  }

  let _wikiModuleInitialized = false;

  // --- 初始化 Wiki 模組 ---
  function initWikiModule() {
    _wikiModuleInitialized = true;
    loadPersistedBerrySettings();
    currentWikiSubTab = getSavedWikiSubTab();
    currentSkillsCategory = getSavedSkillsCategory();
    currentIslandId = getSavedIslandId();
    isExpertModeActive = getSavedIslandExpertMode();
    currentIslandSleepType = getSavedIslandSleepType();
    isIslandLegendaryOnly = getSavedIslandLegendaryOnly();
    isIslandSleepRewardsVisible = getSavedIslandSleepRewards();
    const wikiContainer = document.getElementById('panel-wiki');
    if (!wikiContainer) return;

    const alreadyRendered = !!(wikiContainer.dataset && wikiContainer.dataset.wikiInitDone === '1' && document.getElementById('wiki-subpanel-skills'));
    if (alreadyRendered) {
      bindWikiFloatingFabs();
      return;
    }

    if (wikiContainer.dataset) wikiContainer.dataset.wikiInitDone = '1';
    try {
      renderWikiLayout(wikiContainer);
      bindWikiFloatingFabs();
    } catch (e) {
      console.error('Error rendering Wiki layout:', e);
      if (typeof window.__renderInPlaceError === 'function') {
        window.__renderInPlaceError('panel-wiki', window.I18N?.t?.('wiki.ui_layout_error') ?? '數據百科佈局渲染異常', e);
      }
    }

    try {
      bindAllEvents();
      bindGlobalDelegationFallback();
    } catch (e) {
      console.error('Error binding Wiki events:', e);
    }

    try { switchWikiSubTab(currentWikiSubTab); } catch (e) {}
    try {
      if (typeof window !== 'undefined' && window.location) {
        const urlParams = new URLSearchParams(window.location.search);
        const recipeParam = urlParams.get('recipe');
        if (recipeParam) {
          selectLadderHighlightRecipe(decodeURIComponent(recipeParam));
        }
      }
    } catch (e) {}
    try { recalcTriggerChance(); } catch (e) {}
    try { recalcSleepDays(); } catch (e) {}
    try {
      const ladderCanvas = document.getElementById('wiki-ingredient-ladder-coordinate') || document.getElementById('ladder-coordinate-canvas');
      if (ladderCanvas && !ladderCanvas.innerHTML) refreshCoordinateLadder();
    } catch (e) {}
    try {
      const berryCanvas = document.getElementById('berry-energy-grid') || document.getElementById('berry-ladder-canvas');
      if (berryCanvas && !berryCanvas.innerHTML) refreshBerryNodes();
    } catch (e) {}
  }

  // 渲染副技能標籤
  function renderSkillBadge(skill) {
    if (!skill || !skill.name || skill.name === '-') return '<span class="text-muted">-</span>';
    const displayName = window.I18N?.getSubSkillName?.(skill.name) || (window.I18N?.text?.(skill.name) ?? skill.name);
    const cls = skill.color ? `skill-badge-${skill.color}` : '';
    const statusNote = skill.status === 'unreleased'
      ? ` <span class="badge-unreleased">(${window.I18N?.t?.('wiki.ui_unreleased') ?? '未開放'})</span>`
      : '';
    return `<span class="wiki-skill-badge ${cls}">${displayName}${statusNote}</span>`;
  }

  // 獲取副技能遊戲品階顏色 (Gold / Blue / White)
  function getSubSkillBadgeColor(rawName) {
    if (!rawName) return 'white';
    const name = rawName.replace(/\s+/g, '');
    if (name.includes('樹果數量') || name.includes('树果数量') || name.includes('幫手獎勵') || name.includes('帮手奖励') || name.includes('技能等級提升M') || name.includes('技能等级提升M') ||
        name.includes('睡眠EXP') || name.includes('睡眠EXP獎勵') || name.includes('睡眠EXP奖励') || name.includes('活力恢復') || name.includes('活力恢复') ||
        name.includes('研究EXP') || name.includes('夢之碎片') || name.includes('梦之碎片') ||
        name.toLowerCase().includes('berryfinding') || name.toLowerCase().includes('helpingbonus') ||
        name.toLowerCase().includes('skilllevelupm') || name.toLowerCase().includes('sleepexp') ||
        name.toLowerCase().includes('energyrecovery') || name.toLowerCase().includes('researchexp') ||
        name.toLowerCase().includes('dreamshard')) {
      return 'gold';
    }
    if (name.endsWith('M') || name.endsWith('L') || name.includes('M/L') || name.includes('技能等級提升S') || name.includes('技能等级提升S') ||
        name.toLowerCase().includes('finderm') || name.toLowerCase().includes('speedm') || 
        name.toLowerCase().includes('triggerm') || name.toLowerCase().includes('inventoryupm') ||
        name.toLowerCase().includes('inventoryupl') || name.toLowerCase().includes('inventoryupm/l') ||
        name.toLowerCase().includes('skilllevelups') || name.includes('持有上限') || name.toLowerCase().includes('inventory')) {
      return 'blue';
    }
    return 'white';
  }

  // 渲染副技能徽章 (支援複合格式 如 "樹果數量S + 持有上限")
  function renderRatingSubskillBadge(rawName, rawNameEn) {
    if (!rawName) return '';
    const text = window.I18N?.field?.({ name: rawName, name_en: rawNameEn }, 'name')
      || window.I18N?.getSubSkillName?.(rawName)
      || rawName;
    if (text.includes('+')) {
      const parts = text.split('+').map(p => p.trim());
      return parts.map(part => {
        const color = getSubSkillBadgeColor(part);
        return `<span class="wiki-skill-badge skill-badge-${color}">${part}</span>`;
      }).join(' <span class="text-secondary font-bold wiki-rating-plus">+</span> ');
    }
    const color = getSubSkillBadgeColor(text);
    return `<span class="wiki-skill-badge skill-badge-${color}">${text}</span>`;
  }

  // 渲染性格推薦標籤 (高亮 ▲ 與 ▼ 符號)
  function renderRatingNatureBadge(natureName) {
    if (!natureName) return '';
    let html = natureName;
    html = html.replace(/▲/g, '<span class="matrix-rate-up font-bold wiki-rating-arrow">▲</span>');
    html = html.replace(/▼/g, '<span class="matrix-rate-down font-bold wiki-rating-arrow">▼</span>');
    return `<span class="rating-nature-title font-bold">${html}</span>`;
  }

  // 培育指南詳細說明文字色彩強化
  function formatRatingDetail(detail) {
    if (!detail) return '';
    let res = detail;
    // 正向加成數值 (如 +36%, +18%, +1, +2)
    res = res.replace(/(\+\d+(?:\.\d+)?%?)/g, '<span class="text-success font-bold">$1</span>');
    // 時間縮短/減項 (如 -14%, -7%, -5%)
    res = res.replace(/(-\d+(?:\.\d+)?%)/g, '<span class="text-accent font-bold">$1</span>');
    // 關鍵專有名詞加亮
    res = res.replace(/(翻倍|畢業核心|毕业核心|靈魂性格|灵魂性格|金種子|金种子|銀種子|银种子)/g, '<span class="text-warning font-bold">$1</span>');
    res = res.replace(/(doubles|graduation core|essential graduation core|Prime nature|Sub Skill Seed|Main Skill Seed)/g, '<span class="text-warning font-bold">$1</span>');
    // 箭頭高亮
    res = res.replace(/▲/g, '<span class="matrix-rate-up font-bold">▲</span>');
    res = res.replace(/▼/g, '<span class="matrix-rate-down font-bold">▼</span>');
    return res;
  }

  // 渲染專長評級卡片
  function renderRatingCard(data) {
    const badgeText = window.I18N?.field?.(data, 'badge') || window.I18N?.field?.(data, 'title') || data.badge || data.title || '';
    const specText = window.I18N?.field?.(data, 'spec') ?? (data.spec || '');
    const desc = window.I18N?.field?.(data, 'desc') ?? (data.desc || '');
    const type = data.type || 'berry';

    return `
      <div class="wiki-card wiki-rating-card rating-card-${type}">
        <div class="wiki-card-header">
          <h3 class="wiki-card-title rating-card-header-title">
            <span class="rating-specialty-badge specialty-${type}">${badgeText}</span>
            <span class="rating-specialty-desc">${specText}</span>
          </h3>
        </div>
        <p class="wiki-card-desc wiki-mt-6">${desc}</p>
        
        <div class="rating-subsections">
          <div class="rating-col">
            <h4 class="rating-col-title rating-col-${type}">${window.I18N?.t?.('wiki.ui_rating_subskill_priority') ?? '副技能推薦梯度'}</h4>
            <div class="rating-list">
              ${data.subskills.map(s => {
                const sDetail = window.I18N?.field?.(s, 'detail') ?? (s.detail || '');
                return `
                <div class="rating-item">
                  <span class="rating-item-badge">${renderRatingSubskillBadge(s.name, s.name_en)}</span><span class="rating-item-colon">:</span><span class="rating-item-detail text-secondary">${formatRatingDetail(sDetail)}</span>
                </div>
              `;}).join('')}
            </div>
          </div>

          <div class="rating-col">
            <h4 class="rating-col-title rating-col-${type}">${window.I18N?.t?.('wiki.ui_rating_nature_priority') ?? '性格推薦梯度'}</h4>
            <div class="rating-list">
              ${data.natures.map(n => {
                const nName = window.I18N?.field?.(n, 'name') || window.I18N?.getNatureName?.(n.name) || n.name || '';
                const nDetail = window.I18N?.field?.(n, 'detail') ?? (n.detail || '');
                return `
                <div class="rating-item">
                  <span class="rating-item-badge">${renderRatingNatureBadge(nName)}</span><span class="rating-item-colon">:</span><span class="rating-item-detail text-secondary">${formatRatingDetail(nDetail)}</span>
                </div>
              `;}).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const LADDER_NOTE_ING_LIST = [
    '特選蘋果', 'Fancy Apple', '哞哞鮮奶', 'Moomoo Milk', '萌綠大豆', 'Greengrass Soybeans',
    '甜甜蜜', 'Honey', '豆製肉', 'Bean Sausage', '暖暖薑', 'Warming Ginger',
    '好眠番茄', '熟透番茄', 'Snoozy Tomato', '一口堅果', 'Snackable Nuts', '特選蛋', 'Fancy Egg', '純粹油', 'Pure Oil',
    '窩心洋芋', 'Soft Potato', '火辣香草', 'Fiery Herb', '萌綠玉米', 'Greengrass Corn',
    '放鬆可可', 'Soothing Cacao', '醒腦咖啡豆', 'Rousing Coffee', '嫩亮酪梨', 'Glossy Avocado',
    '品鮮蘑菇', 'Tasty Mushroom', '粗枝大蔥', 'Large Leek', '沉甸甸南瓜', 'Plump Pumpkin',
    '美味尾巴', 'Slowpoke Tail'
  ];
  const _ladderNoteCache = Object.create(null);

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('appLanguageChanged', () => {
      for (const k in _ladderNoteCache) delete _ladderNoteCache[k];
    });
  }

  function formatLadderNote(note) {
    if (!note) return '';
    const localeKey = window.I18N?.t?.('wiki.ui_locale_tag') ?? 'tw';
    const cacheKey = localeKey + ':' + note;
    const cached = _ladderNoteCache[cacheKey];
    if (cached !== undefined) return cached;

    let translated = window.I18N?.text?.(note) ?? window.I18N?.translateDynamicText?.(note) ?? note;

    if (window.I18N && typeof window.I18N.getIngredientIcon === 'function') {
      const tokenToTag = Object.create(null);
      const tokens = [];
      for (let i = 0; i < LADDER_NOTE_ING_LIST.length; i++) {
        const ingName = LADDER_NOTE_ING_LIST[i];
        const localizedIng = window.I18N?.text?.(ingName) ?? ingName;
        const candidates = localizedIng && localizedIng !== ingName ? [localizedIng, ingName] : [ingName];
        for (let c = 0; c < candidates.length; c++) {
          const tok = candidates[c];
          if (!tok || tokenToTag[tok] || !translated.includes(tok)) continue;
          const rawIcon = window.I18N.getIngredientIcon(ingName);
          if (!rawIcon) continue;
          const icon = (typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(rawIcon) : rawIcon) || rawIcon;
          const displayName = String(window.I18N?.getIngredientName?.(ingName) ?? ingName).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
          tokenToTag[tok] = `<img src="${icon}" class="ladder-note-ing-icon" alt="${displayName}" title="${displayName}" width="16" height="16" loading="lazy" decoding="async">`;
          tokens.push(tok);
        }
      }
      if (tokens.length > 0) {
        tokens.sort((a, b) => b.length - a.length);
        const pattern = new RegExp(tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
        translated = translated.replace(pattern, m => tokenToTag[m] || m);
      }
    }
    _ladderNoteCache[cacheKey] = translated;
    return translated;
  }

  const DEFAULT_LADDER_MIN_THRESHOLDS = {
    coffee: 20,
    apple: 20,
    ginger: 20,
    milk: 20,
    honey: 20,
    sausage: 20,
    potato: 20,
    tomato: 20,
    corn: 20,
    egg: 20,
    soybeans: 20,
    oil: 20,
    leek: 20,
    mushroom: 20,
    cacao: 20,
    herb: 20,
    glossyavocado: 20,
    snackablenuts: 20,
    pumpkin: 20,
    tail: 1
  };

  let _coordLadderRenderCache = { key: '', html: '' };

  function _renderWikiRatingsBody(caps, sleepExpTargetLevels) {
    return `
          <!-- 區塊 1: 核心養成週期指引 -->
          <div class="wiki-section-heading">
            <h3 class="wiki-section-title">${window.I18N?.t?.('wiki.ui_growth_title') ?? '新手與進階養成核心週期指引'}</h3>
            <p class="wiki-section-subtitle">${window.I18N?.t?.('wiki.ui_growth_sub') ?? '掌握前期突破門檻,活力常駐加成與種子珍稀資源的養成核心思維.'}</p>
          </div>
          <div class="wiki-card wiki-strategy-card">
            <div class="wiki-strategy-grid">
              <div class="strategy-item strategy-early">
                <div class="strategy-header">
                  <span class="strategy-badge badge-early">${window.I18N?.t?.('wiki.ui_early_badge') ?? '前期目標'}</span>
                  <span class="strategy-title">${window.I18N?.t?.('wiki.ui_early_title') ?? '優先放置在 <span class="text-accent font-bold">Lv.30</span>'}</span>
                </div>
                <div class="strategy-desc">${window.I18N?.t?.('wiki.ui_early_desc') ?? '先看性格與 <span class="text-success font-bold">Lv.10</span> &amp; <span class="text-success font-bold">Lv.25</span> 副技能,無課/微課約養成 <span class="text-warning font-bold">2~4個月</span>即可解鎖<span class="text-accent font-bold">第2種食材</span>,成為中流砥柱.'}</div>
              </div>
              <div class="strategy-item strategy-late">
                <div class="strategy-header">
                  <span class="strategy-badge badge-late">${window.I18N?.t?.('wiki.ui_late_badge') ?? '後期投資'}</span>
                  <span class="strategy-title">${window.I18N?.t?.('wiki.ui_late_title') ?? '慎選投入 <span class="text-accent font-bold">Lv.50~60</span>'}</span>
                </div>
                <div class="strategy-desc">${window.I18N?.t?.('wiki.ui_late_desc') ?? '確認副技能與性格皆達畢業級再投入大量糖果與<span class="text-warning font-bold">金種子</span>(約需 <span class="text-warning font-bold">5~10個月</span>養成時間).'}</div>
              </div>
              <div class="strategy-item strategy-energy">
                <div class="strategy-header">
                  <span class="strategy-badge badge-energy">${window.I18N?.t?.('wiki.ui_energy_badge') ?? '活力核心'}</span>
                  <span class="strategy-title">${window.I18N?.t?.('wiki.ui_energy_title') ?? '優先養成一隻主力補師'}</span>
                </div>
                <div class="strategy-desc">${window.I18N?.t?.('wiki.ui_energy_desc') ?? '全體活力維持在 <span class="text-success font-bold">80%以上</span>可享受 <span class="text-accent font-bold">約2.22倍 (間隔 0.45x)</span> 幫忙速度!建議先練:<span class="text-warning font-bold">胖可丁</span>,<span class="text-warning font-bold">仙子伊布</span>,<span class="text-warning font-bold">沙奈朵</span>,<span class="text-warning font-bold">巴布土撥</span>或<span class="text-warning font-bold">土台龜</span>.'}</div>
              </div>
              <div class="strategy-item strategy-seeds">
                <div class="strategy-header">
                  <span class="strategy-badge badge-seeds">${window.I18N?.t?.('wiki.ui_seeds_badge') ?? '種子機制'}</span>
                  <span class="strategy-title">${window.I18N?.t?.('wiki.ui_seeds_title') ?? '主技能與副技能種子規則'}</span>
                </div>
                <div class="strategy-desc">${window.I18N?.t?.('wiki.ui_seeds_desc') ?? '每次進化<span class="text-success font-bold">主技能+1</span>.副技能不能同時存在相同名稱技能(如已有S與M,則S無法再升階為M).'}</div>
              </div>
            </div>
          </div>

          <!-- 區塊 2: 三大專長畢業評級榜 -->
          <div class="wiki-section-heading wiki-mt-24">
            <h3 class="wiki-section-title">${window.I18N?.t?.('wiki.ui_grad_title') ?? '三大專長畢業評級指南'}</h3>
            <p class="wiki-section-subtitle">${window.I18N?.t?.('wiki.ui_grad_sub') ?? '樹果,食材,技能三大專長的頂級副技能與黃金性格搭配方向.'}</p>
          </div>
          <div class="wiki-ratings-container">
            ${renderRatingCard(RATINGS_GUIDE_DATA.berry)}
            ${renderRatingCard(RATINGS_GUIDE_DATA.ingredient)}
            ${renderRatingCard(RATINGS_GUIDE_DATA.skill)}
          </div>

          <!-- 區塊 3: 睡眠天數升級試算器 -->
          <div class="wiki-section-heading wiki-mt-24">
            <h3 class="wiki-section-title">${window.I18N?.t?.('wiki.ui_sleep_calc_title') ?? '寶可夢睡眠升級天數計算器'}</h3>
            <p class="wiki-section-subtitle">${window.I18N?.t?.('wiki.ui_sleep_calc_sub') ?? '依據每日睡滿100分(100 EXP基礎),計算從目前等級升至目標等級所需睡眠天數與經驗值.'}</p>
          </div>
          <div class="wiki-card wiki-calc-card">
            <div class="calc-inputs-row">
              <div class="calc-form-col">
                <div class="calc-form-row calc-form-row-levels">
                  <div class="calc-field-group calc-field-cur">
                    <label class="calc-label" for="calc-sleep-cur-lv">${window.I18N?.t?.('wiki.ui_cur_lv_lbl') ?? '目前等級:'}</label>
                    <input type="number" id="calc-sleep-cur-lv" class="calc-input-num" value="1" min="1" max="${caps.THEORETICAL_MAX_LEVEL - 1}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" onfocus="this.select()" onclick="this.select()" oninput="window.WikiDB.onSleepCurLvInput()" onchange="window.WikiDB.onSleepCurLvInput()">
                  </div>

                  <div class="calc-field-group calc-field-target">
                    <label class="calc-label" for="calc-sleep-target-lv">${window.I18N?.t?.('wiki.ui_target_lv_lbl') ?? '目標等級:'}</label>
                    <select id="calc-sleep-target-lv" class="calc-select" onchange="window.WikiDB.recalcSleepDays()">
                      ${sleepExpTargetLevels.map(lv => `<option value="${lv}">Lv.${lv}</option>`).join('')}
                    </select>
                  </div>

                  <div class="calc-field-group calc-field-switch">
                    <label class="calc-switch-label">
                      <input type="checkbox" id="calc-sleep-exp-subskill" class="switch-checkbox" onchange="window.WikiDB.recalcSleepDays()">
                      <span class="switch-slider"></span>
                      <span class="switch-text">${window.I18N?.t?.('wiki.ui_sleep_exp_sub') ?? '睡眠EXP獎勵 (+14%)'}</span>
                    </label>
                  </div>
                </div>

                <div class="calc-form-row calc-form-row-boosts">
                  <div class="calc-field-group calc-field-nature">
                    <select id="calc-sleep-nature-select" class="calc-select" onchange="window.WikiDB.recalcSleepDays()">
                      <option value="1.0">${window.I18N?.t?.('wiki.ui_exp_neutral') ?? '性格無EXP修正'}</option>
                      <option value="1.18">${window.I18N?.t?.('wiki.ui_exp_up') ?? '性格EXP▲ (+18%)'}</option>
                      <option value="0.82">${window.I18N?.t?.('wiki.ui_exp_down') ?? '性格EXP▼ (-18%)'}</option>
                    </select>
                  </div>

                  <div class="calc-field-group calc-field-exptype">
                    <select id="calc-sleep-exp-type" class="calc-select" onchange="window.WikiDB.recalcSleepDays()">
                      <option value="1.0">${window.I18N?.t?.('wiki.ui_exp_type_10') ?? '一般 (1.0倍)'}</option>
                      <option value="1.5">${window.I18N?.t?.('wiki.ui_exp_type_15') ?? '準神 (1.5倍)'}</option>
                      <option value="1.8">${window.I18N?.t?.('wiki.ui_exp_type_18') ?? '神獸 (1.8倍)'}</option>
                      <option value="2.2">${window.I18N?.t?.('wiki.ui_exp_type_22') ?? '幻之寶可夢 (2.2倍)'}</option>
                    </select>
                  </div>
                </div>
              </div>

              <div class="calc-result-box">
                <div class="calc-result-label">${window.I18N?.t?.('wiki.ui_est_days_lbl') ?? '預估所需睡眠天數'}</div>
                <div id="calc-sleep-days-result" class="calc-result-val">${window.I18N?.t?.('wiki.ui_default_days') ?? '120 天'}</div>
                <div id="calc-sleep-exp-result" class="calc-result-badge">${window.I18N?.t?.('wiki.ui_default_exp') ?? '約需 11,992 EXP'}</div>
                <div id="calc-sleep-candies-result" class="calc-result-candies">${window.I18N?.t?.('wiki.ui_default_candies') ?? '約需 480 顆糖果 (每顆 25 EXP)'}</div>
              </div>
            </div>

            <!-- 基準天數對照表 -->
            <div class="wiki-table-wrapper wiki-mt-14">
              <table class="wiki-data-table milestone-table">
                <thead>
                  <tr>
                    <th class="col-milestone-lv">${window.I18N?.t?.('wiki.ui_target_lv_th') ?? '目標'}</th>
                    <th class="col-milestone-exp">${window.I18N?.t?.('wiki.ui_req_exp_th') ?? 'EXP'}</th>
                    <th class="col-milestone-days">${window.I18N?.t?.('wiki.ui_daily_sleep_th') ?? '天數'}</th>
                    <th class="col-milestone-note">${window.I18N?.t?.('wiki.ui_milestone_th') ?? '解鎖'}</th>
                  </tr>
                </thead>
                <tbody>
                  ${SLEEP_DAYS_BASELINE.map(row => {
                    const milestoneColor = row.level === 10 ? 'milestone-cyan'
                      : row.level === 25 ? 'milestone-purple'
                      : row.level === 30 ? 'milestone-green'
                      : row.level === 50 ? 'milestone-amber'
                      : row.level === 60 ? 'milestone-pink'
                      : row.level === caps.POKEMON_LEVEL_CAP ? 'milestone-purple'
                      : 'milestone-cyan';
                    const rawNote = window.I18N?.field?.(row, 'note') ?? row.note;
                    const formattedNote = rawNote
                      .replace(/(第[一二三四五12345][個个]?副技能|第[一二三123][種种]?食材|1st Sub-skill|2nd Sub-skill|3rd Sub-skill|4th Sub-skill|5th Sub-skill|2nd Ing\.|3rd Ing\.)/g, '<span class="text-accent font-bold">$1</span>');
                    return `
                    <tr>
                      <td class="col-milestone-lv"><span class="milestone-badge ${milestoneColor}">Lv.${row.level}</span></td>
                      <td class="col-milestone-exp font-bold">${row.totalExp.toLocaleString()}</td>
                      <td class="col-milestone-days text-success font-bold">${row.days} ${window.I18N?.t?.('wiki.ui_days_unit') ?? '天'}</td>
                      <td class="col-milestone-note text-secondary">${formattedNote}</td>
                    </tr>
                  `;}).join('')}
                </tbody>
              </table>
            </div>
          </div>
    `;
  }


  // 獨立美味尾巴專屬天梯子渲染器 (Standalone Slowpoke Tail Ladder Sub-Renderer)
  function renderTailStandaloneLadder(tailIng, highlightMarks, highlightedIngMap, mult) {
            const assetBase = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
            const ribbonLv4Icon = `${assetBase}assets/ribbons/ribbon_lv4.webp`;
            const tailReqMarks = highlightMarks.get('美味尾巴') || highlightMarks.get('Slowpoke Tail') || [];
            const tailReqCount = highlightedIngMap ? (highlightedIngMap.get('美味尾巴') || highlightedIngMap.get('Slowpoke Tail')) : null;
            const isTailHighlighted = tailReqMarks.length > 0;
            const isTailDimmed = highlightedIngMap && !isTailHighlighted;
            const tailPassingTargets = tailReqMarks.map(m => ({ ...m, target: m.count * 3 }));
            const tailThreeMealsTarget = isTailHighlighted ? Math.max(...tailPassingTargets.map(m => m.target)) : null;

            let tailMax = 20;
            if (isTailHighlighted && tailThreeMealsTarget > tailMax) {
              tailMax = Math.ceil(tailThreeMealsTarget / 5) * 5;
            }
            const tailStep = tailMax > 30 ? 10 : 5;
            const tailTicks = [];
            for (let t = 0; t <= tailMax; t += tailStep) {
              tailTicks.push(t);
            }
            if (tailTicks[tailTicks.length - 1] < tailMax) {
              tailTicks.push(tailMax);
            }
            function getTailPct(val) {
              const clamped = Math.min(Math.max(val, 0), tailMax);
              return ((clamped / tailMax) * 100).toFixed(2);
            }
            const tailDishInfo = (typeof getDynamicTopRecipeForIngredient === 'function')
              ? getDynamicTopRecipeForIngredient('tail', (tailIng && tailIng.name) || '美味尾巴')
              : (TOP_RECIPES_FOR_INGREDIENTS.tail || { need: 10 });
            let tailTop5Threshold = 0;
            if (ladderSupplyFilter === 'TOP') {
              const allMaxCounts = tailIng.pokemon.map(pkm => Math.max(...(pkm.variants || [{ count: pkm.count }]).map(v => v.count)));
              const distinctCounts = [...new Set(allMaxCounts)].sort((a, b) => b - a);
              tailTop5Threshold = distinctCounts[Math.min(4, distinctCounts.length - 1)] || 0;
            }
            const filteredTailPkm = tailIng.pokemon.map((p, pIdx) => {
              const pkmSpec = p.specialty || getPokemonLadderSpecialty(p.name);
              if (ladderSpecialtyFilter === 'INGREDIENT' && pkmSpec !== '食材' && pkmSpec !== '全部') return null;
              if (ladderSpecialtyFilter === 'BERRY' && pkmSpec !== '樹果' && pkmSpec !== '全部') return null;
              if (ladderSpecialtyFilter === 'SKILL' && pkmSpec !== '技能' && pkmSpec !== '全部') return null;

              if (ladderSearchQuery) {
                if (!matchesLadderSearch(p.name, p.name_en, ladderSearchQuery)) return null;
              }

              let variants = p.variants || [{ recipe: p.recipe, count: p.count, note: p.note, isTop: p.isTop }];
              variants = variants.filter(v => matchesLadderRecipeFilter(v, ladderRecipeFilter));

              if (ladderSupplyFilter === 'TOP') {
                const pkmMaxCount = Math.max(...(p.variants || [{ count: p.count }]).map(v => v.count));
                if (pkmMaxCount < tailTop5Threshold) return null;
                variants = variants.slice(0, 1);
              } else if (ladderSupplyFilter === 'MEALS_3') {
                variants = variants.filter(v => Math.round(v.count * mult) >= tailDishInfo.need * 3);
              } else if (ladderSupplyFilter === 'MEALS_2') {
                variants = variants.filter(v => Math.round(v.count * mult) >= tailDishInfo.need * 2);
              }

              if (variants.length === 0) return null;
              return { ...p, variants };
            }).filter(Boolean);

            const isTailEmpty = filteredTailPkm.length === 0;

            return `
              <div class="ladder-tail-standalone-container ${isTailDimmed ? 'ladder-track-dimmed' : ''}">
                <div class="ladder-tail-standalone-box">
                  <div class="ladder-tail-ruler">
                    <div class="ladder-tail-ruler-spacer"></div>
                    <div class="ladder-tail-ruler-scale">
                      ${tailTicks.map(t => `
                        <div class="ladder-tail-tick" style="left: ${getTailPct(t)}%;">
                          <span class="tick-label">${t}</span>
                          <div class="tick-line"></div>
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <div class="ladder-tail-track-row ${isTailEmpty ? 'ladder-track-empty' : ''} ${isTailDimmed ? 'ladder-track-dimmed' : (isTailHighlighted ? 'ladder-track-highlighted' : '')}" data-ladder-ing="tail">
                    <div class="ladder-track-header ${isTailDimmed ? 'ladder-track-disabled-header' : 'clickable-ing-header'}" 
                         ${isTailDimmed ? 'tabindex="-1"' : `onclick="window.WikiDB.openIngredientRankingModal('tail')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.WikiDB.openIngredientRankingModal('tail');}" role="button" tabindex="0"`} 
                         title="${window.I18N?.t?.('wiki.ldr_slowpoke_tail') ?? '美味尾巴'} · ${isTailDimmed ? (window.I18N?.t?.('wiki.ldr_not_required_for_recipe') ?? '非此料理所需食材') : (window.I18N?.t?.('wiki.ldr_click_view_yield_rank') ?? '點擊查看產量排名')}">
                      <img src="${(typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(tailIng.icon) : tailIng.icon}" class="ladder-ing-icon" alt="${window.I18N?.t?.('wiki.ldr_slowpoke_tail') ?? '美味尾巴'}" width="24" height="24" decoding="async">
                    </div>

                    <div class="ladder-tail-canvas">
                      <div class="ladder-grid-lines">
                        ${tailTicks.map(t => `<div class="ladder-grid-line" style="left: ${getTailPct(t)}%;"></div>`).join('')}
                      </div>

                      <div class="ladder-spans-container">
                        ${filteredTailPkm.map(p => {
                          if (p.variants.length < 2) return '';
                          const scaledCounts = p.variants.map(v => Math.round(v.count * mult));
                          const minC = Math.min(...scaledCounts);
                          const maxC = Math.max(...scaledCounts);
                          const minPct = parseFloat(getTailPct(minC));
                          const maxPct = parseFloat(getTailPct(maxC));
                          const widthPct = Math.max(maxPct - minPct, 1.5).toFixed(2);
                          return `<div class="ladder-pkm-span-line" data-pkm-group="${p.name}" style="left: ${minPct}%; width: ${widthPct}%;"></div>`;
                        }).join('')}
                      </div>

                      <div class="ladder-nodes-container">
                        ${(() => {
                          // 先計算美味尾巴最高產量 (Tail Track Max Yield)
                          let tailMaxYield = 0;
                          filteredTailPkm.forEach(p => {
                            p.variants.forEach(v => {
                              const scaled = Math.round(v.count * mult);
                              if (scaled > tailMaxYield) tailMaxYield = scaled;
                            });
                          });

                          const tailTrackNodes = [];
                          filteredTailPkm.forEach((p, pIdx) => {
                            const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
                              ? (window.I18N.getPokemonName(p.name) || (window.I18N?.field?.(p, 'name') ?? p.name))
                              : (window.I18N?.field?.(p, 'name') ?? (p.name_en || p.name));
                            p.variants.forEach((v, vIdx) => {
                              const scaledCount = Math.round(v.count * mult);
                              const isTopNode = (scaledCount === tailMaxYield && scaledCount > 0) || v.isTop || (p.isTop && v.recipe === p.recipe);
                              const isRibbon2000h = Boolean((v && v.isRibbon2000h) || (p && p.isRibbon2000h));
                              const ribbonSpeedPct = Number((v && v.ribbonSpeedPct) || (p && p.ribbonSpeedPct) || (isRibbon2000h ? 12 : 0));
                              const zIndex = isTopNode ? 45 : Math.max(35 - pIdx * 3 - vIdx, 5);
                              tailTrackNodes.push({
                                p,
                                pIdx,
                                pkmDisplayName,
                                v,
                                vIdx,
                                scaledCount,
                                isTopNode,
                                isRibbon2000h,
                                ribbonSpeedPct,
                                zIndex
                              });
                            });
                          });

                          const tailCountGroups = {};
                          tailTrackNodes.forEach(node => {
                            if (!tailCountGroups[node.scaledCount]) tailCountGroups[node.scaledCount] = [];
                            tailCountGroups[node.scaledCount].push(node);
                          });

                          const distinctTailYields = [...new Set(tailTrackNodes.map(n => n.scaledCount))].sort((a, b) => b - a);
                          const tailTop3Threshold = distinctTailYields.length > 0 ? distinctTailYields[Math.min(2, distinctTailYields.length - 1)] : Infinity;
                          const isTailH5 = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
                          const tailCanvasW = typeof getEstimatedLadderCanvasWidth === 'function' ? getEstimatedLadderCanvasWidth(true) : (isTailH5 ? 160 : 196);
                          const tailMinGap = isTailH5 ? 20 : 24;
                          const tailPriorityOffsets = typeof computeLadderPriorityOffsets === 'function'
                            ? computeLadderPriorityOffsets(
                                tailTrackNodes,
                                getTailPct,
                                (n) => {
                                  const top3 = n.scaledCount > 0 && n.scaledCount >= tailTop3Threshold;
                                  const ingSel = (typeof hasPokemonIngSelectSkill === 'function') && hasPokemonIngSelectSkill(n.p.name);
                                  return top3 || ingSel || Boolean(n.isRibbon2000h);
                                },
                                tailCanvasW,
                                tailMinGap
                              )
                            : new Map();

                          return tailTrackNodes.map(node => {
                            const group = tailCountGroups[node.scaledCount];
                            const groupSize = group.length;
                            const itemIdx = group.indexOf(node);
                            const baseTailPosPct = parseFloat(getTailPct(node.scaledCount));
                            const tailPriorityInfo = tailPriorityOffsets.get(node);

                            let offsetPx = 0;
                            if (tailPriorityInfo) {
                              offsetPx = tailPriorityInfo.offsetPx;
                            } else if (groupSize > 1) {
                              const staggerStep = groupSize >= 6 ? 14 : 18;
                              if (baseTailPosPct <= 4) {
                                offsetPx = Math.round(itemIdx * staggerStep);
                              } else if (baseTailPosPct >= 96) {
                                offsetPx = Math.round((itemIdx - (groupSize - 1)) * staggerStep);
                              } else {
                                offsetPx = Math.round((itemIdx - (groupSize - 1) / 2) * staggerStep);
                              }
                            }

                            const tailAlignClass = baseTailPosPct > 55 ? 'align-right' : (baseTailPosPct < 25 ? 'align-left' : 'align-center');
                            const rawTailPosExpr = offsetPx === 0 ? `${baseTailPosPct}%` : `calc(${baseTailPosPct}% + ${offsetPx}px)`;
                            const leftStyle = `clamp(12px, ${rawTailPosExpr}, calc(100% - 12px))`;
                            const isTop3 = node.scaledCount > 0 && node.scaledCount >= tailTop3Threshold;
                            const hasIngSelectSkill = (typeof hasPokemonIngSelectSkill === 'function') && hasPokemonIngSelectSkill(node.p.name);
                            const isRibbon2000h = Boolean(node.isRibbon2000h);
                            const ribbonSpeedPct = node.ribbonSpeedPct || 12;
                            const showCountBadge = isTop3 || hasIngSelectSkill || isRibbon2000h;
                            const effectiveTailZIndex = tailPriorityInfo
                              ? (node.isTopNode ? 48 : Math.max(44 - tailPriorityInfo.rankIdx, 30))
                              : Math.min(node.zIndex, 24);
                            const tailBadgeTitleAttr = hasIngSelectSkill
                              ? `title="${window.I18N?.t?.('wiki.ldr_ing_select_pkm_title') ?? '食材精選類技能寶可夢'}"`
                              : (isRibbon2000h
                                ? `title="${window.I18N?.t?.('wiki.ldr_ribbon_2000h_badge_title', { pct: ribbonSpeedPct }) ?? `2000h 睡飽飽獎章特例 (幫速 -${ribbonSpeedPct}%)`}"`
                                : '');

                            return `
                              <div class="ladder-node ${node.isTopNode ? 'node-top1' : ''} ${hasIngSelectSkill ? 'node-has-ing-select' : ''} ${isRibbon2000h ? 'node-has-ribbon-2000h' : ''} ${tailAlignClass} recipe-${node.v.recipe.toLowerCase()} ${groupSize > 1 ? 'node-in-cluster' : ''}" 
                                   data-pkm-group="${node.p.name}"
                                   data-pkm="${node.p.name}" 
                                   data-recipe="${node.v.recipe}"${isRibbon2000h ? ` data-ribbon-2000h="1" data-ribbon-pct="${ribbonSpeedPct}"` : ''}
                                   style="left: ${leftStyle}; z-index: ${effectiveTailZIndex};">
                                <div class="node-avatar-wrapper">
                                  <img src="${(typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(node.p.icon) : node.p.icon}" class="node-avatar-img" alt="${node.pkmDisplayName}" width="22" height="22" loading="lazy" decoding="async">
                                  ${isRibbon2000h ? `<img src="${ribbonLv4Icon}" class="node-ribbon-corner-icon" alt="" width="11" height="11" loading="lazy" decoding="async" aria-hidden="true">` : ''}
                                </div>
                                <div class="node-count-badge${showCountBadge ? '' : ' node-count-hover-only'}${hasIngSelectSkill ? ' badge-ing-select' : ''}${isRibbon2000h ? ' badge-ribbon-2000h' : ''}"${tailBadgeTitleAttr ? ` ${tailBadgeTitleAttr}` : ''}>${node.scaledCount}</div>
                                <div class="ladder-node-tooltip">
                                  <div class="tooltip-title">${node.pkmDisplayName} <span class="node-recipe-tag-inline recipe-tag-${node.v.recipe.toLowerCase()}">${node.v.recipe}</span></div>
                                  <div class="tooltip-detail">${window.I18N?.t?.('wiki.ldr_est_daily_output') ?? '預估日產：'}<span class="text-success font-bold">${node.scaledCount} ${window.I18N?.t?.('wiki.ldr_per_day') ?? '顆/天'}</span></div>
                                  ${isRibbon2000h ? `
                                    <div class="tooltip-ribbon-banner">
                                      <img src="${ribbonLv4Icon}" class="tooltip-ribbon-icon" alt="" width="14" height="14" loading="lazy" decoding="async" aria-hidden="true">
                                      <span class="tooltip-ribbon-text">${window.I18N?.t?.('wiki.ldr_ribbon_2000h_tooltip', { pct: ribbonSpeedPct }) ?? `2000h 睡飽飽獎章 (幫速 -${ribbonSpeedPct}%)`}</span>
                                    </div>
                                  ` : ''}
                                  <div class="tooltip-note">${formatLadderNote(node.v.note || '')}</div>
                                </div>
                              </div>
                            `;
                          }).join('');
                        })()}
                      </div>

                      <!-- 尾巴三餐及格線 - 置於節點容器後，確保不被覆蓋 -->
                      ${tailPassingTargets.map(m => {
                        const pctStr = getTailPct(m.target);
                        const pctNum = parseFloat(pctStr);
                        const edgeCls = pctNum >= 96 ? 'passing-edge-right' : (pctNum <= 4 ? 'passing-edge-left' : '');
                        return `
                        <div class="ladder-passing-line-container ${edgeCls}" style="left: ${pctStr}%; --ladder-passing-line-color: ${m.color}; --ladder-passing-line-glow: ${m.color}; --ladder-passing-color-dark: ${m.color}; --ladder-passing-color-light: ${m.fg};" title="${window.I18N?.t?.('wiki.ldr_3meals_target') ?? '三餐及格線: '}${m.target} ${window.I18N?.t?.('wiki.ldr_items_unit') ?? '顆'}">
                          <div class="ladder-passing-line"></div>
                          <div class="ladder-passing-badge">
                            <span class="ladder-passing-num">${m.target}</span>
                          </div>
                        </div>
                      `;
                      }).join('')}
                    </div>
                  </div>
                </div>
              </div>
            `;
  }

  // 估算天梯軌道畫布可用寬度（用於碰撞分離偏移計算，依目前視口自適應）
  function getEstimatedLadderCanvasWidth(isTailBox) {
    const isH5 = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
    const vw = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : (isH5 ? 390 : 1280);
    if (isTailBox) {
      if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
        const tailEl = document.querySelector('#wiki-subpanel-ingredients .ladder-tail-canvas');
        if (tailEl && tailEl.clientWidth > 80) return tailEl.clientWidth;
      }
      return (isH5 || vw <= 768) ? 162 : 186;
    }
    if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
      const el = document.querySelector('#wiki-subpanel-ingredients .ladder-track-canvas');
      if (el && el.clientWidth > 120) return el.clientWidth;
    }
    if (isH5 || vw <= 768) {
      return Math.max(240, vw - 52);
    }
    const containerW = Math.min(1200, vw * 0.92);
    return Math.max(600, Math.round(containerW - 122));
  }

  // 一維保序最小位移碰撞分離（PAVA）：保證高產量前幾名節點依數值由左至右排列、彼此間隔 >= minGapPx 且總位移最小
  function computeLadderPriorityOffsets(trackNodes, getPosPctFn, isPriorityFn, canvasWidthPx, minGapPx) {
    const result = new Map();
    if (!Array.isArray(trackNodes) || trackNodes.length === 0) return result;

    const ranked = trackNodes
      .slice()
      .sort((a, b) => (b.scaledCount - a.scaledCount) || ((b.isTopNode ? 1 : 0) - (a.isTopNode ? 1 : 0)) || (a.pIdx - b.pIdx) || (a.vIdx - b.vIdx));

    const priorityDesc = [];
    ranked.forEach((node, rankIdx) => {
      if (isPriorityFn(node, rankIdx)) {
        priorityDesc.push({ node, rankIdx });
      }
    });
    if (priorityDesc.length === 0) return result;

    // 轉成數線由左至右順序（低產量在左、高產量在右；同產量時排名較高者在右）
    const ordered = priorityDesc.slice().reverse();
    const m = ordered.length;
    const W = Math.max(120, canvasWidthPx || 320);
    const lo = 12;
    const hi = Math.max(lo, W - 12);
    const ideals = ordered.map(({ node }) => (parseFloat(getPosPctFn(node.scaledCount)) / 100) * W);

    let solved;
    if (m === 1) {
      solved = [Math.min(hi, Math.max(lo, ideals[0]))];
    } else {
      const maxSpan = hi - lo;
      const effGap = (m - 1) * minGapPx > maxSpan ? (maxSpan / (m - 1)) : minGapPx;
      const blocks = [];
      for (let i = 0; i < m; i++) {
        blocks.push({ start: i, end: i, sum: ideals[i] - i * effGap, count: 1 });
        while (blocks.length >= 2) {
          const b = blocks[blocks.length - 1];
          const a = blocks[blocks.length - 2];
          if (a.sum / a.count > b.sum / b.count) {
            a.end = b.end;
            a.sum += b.sum;
            a.count += b.count;
            blocks.pop();
          } else {
            break;
          }
        }
      }
      solved = new Array(m);
      for (let bi = 0; bi < blocks.length; bi++) {
        const blk = blocks[bi];
        const u = blk.sum / blk.count;
        for (let i = blk.start; i <= blk.end; i++) {
          solved[i] = u + i * effGap;
        }
      }
      if (solved[m - 1] > hi) {
        solved[m - 1] = hi;
        for (let i = m - 2; i >= 0; i--) {
          if (solved[i] > solved[i + 1] - effGap) solved[i] = solved[i + 1] - effGap;
        }
      }
      if (solved[0] < lo) {
        solved[0] = lo;
        for (let i = 1; i < m; i++) {
          if (solved[i] < solved[i - 1] + effGap) solved[i] = solved[i - 1] + effGap;
        }
      }
    }

    for (let i = 0; i < m; i++) {
      const { node, rankIdx } = ordered[i];
      const basePosPct = parseFloat(getPosPctFn(node.scaledCount));
      let offsetPx = Math.round(solved[i] - ideals[i]);
      if (basePosPct <= 4 && offsetPx < 0) offsetPx = 0;
      result.set(node, { offsetPx, rankIdx });
    }
    return result;
  }

  // 渲染橫向視覺座標天梯圖 (支援多型態並列節點、同組跨度連接線、大菜供應能力評定、動態自適應最大刻度、美味尾巴獨立分離)
  function renderCoordinateLadder(ladderData) {
    const activeDefaultData = (typeof getActiveCoordinateLadderData === 'function')
      ? getActiveCoordinateLadderData()
      : (LV60_COORDINATE_LADDER_DATA || []);
    const data = ladderData || activeDefaultData || [];
    const mult = getLadderMultiplier();
    const skillTrigMult = getLadderSkillTriggerMultiplier();
    const langKey = window.I18N?.t?.('wiki.ldr_locale') ?? 'zh-TW';
    const isDefaultData = (!ladderData || ladderData === LV60_COORDINATE_LADDER_DATA || ladderData === activeDefaultData);
    const livePkmLen = (typeof window !== 'undefined' && ((window.PokemonApp && window.PokemonApp.allPokemons && window.PokemonApp.allPokemons.length) || (window.allPokemons && window.allPokemons.length) || (window.allPokemon && window.allPokemon.length))) || 0;
    const liveRecLen = (typeof window !== 'undefined' && ((window.allRecipes && window.allRecipes.length) || (window.__RECIPES_CACHE__ && window.__RECIPES_CACHE__.length))) || 0;
    const isH5Surface = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
    const assetBase = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
    const ribbonLv4Icon = `${assetBase}assets/ribbons/ribbon_lv4.webp`;
    const mainCanvasWidthPx = getEstimatedLadderCanvasWidth(false);
    const mainTopMinGapPx = (isH5Surface || mainCanvasWidthPx < 520) ? 20 : 28;
    const cacheKey = isDefaultData ? [
      langKey,
      isH5Surface ? 'h5' : 'web',
      Math.round(mainCanvasWidthPx / 40),
      mult.toFixed(6),
      skillTrigMult.toFixed(6),
      isLadderSkillDrawExpected ? 1 : 0,
      ladderTop15Only ? 1 : 0,
      (typeof ladderFinalOnly !== 'undefined' && !ladderFinalOnly) ? 0 : 1,
      ladderSortOrder,
      ladderSupplyFilter,
      ladderRecipeFilter,
      ladderSpecialtyFilter,
      ladderSearchQuery,
      ladderRecipeMultiSelect ? 1 : 0,
      ladderHighlightRecipe || '',
      Array.isArray(ladderHighlightRecipes) ? ladderHighlightRecipes.join(',') : '',
      livePkmLen,
      liveRecLen,
      data.length
    ].join('|') : '';

    if (cacheKey && _coordLadderRenderCache.key === cacheKey && _coordLadderRenderCache.html) {
      return _coordLadderRenderCache.html;
    }
    
    const highlightState = buildHighlightIngState();
    const activeHighlightRecipes = highlightState.recipes;
    const highlightedIngMap = activeHighlightRecipes.length ? highlightState.map : null;
    const highlightMarks = highlightState.marks;
    const activeHighlightRecipe = activeHighlightRecipes[0] || null;

    // 分離常規食材與獨立美味尾巴
    const mainTracks = data.filter(ing => ing.id !== 'tail');
    const tailIng = data.find(ing => ing.id === 'tail');

    const isUnfilteredDefault = (ladderSpecialtyFilter === 'ALL' && ladderRecipeFilter === 'ALL' && ladderSupplyFilter === 'ALL' && !ladderSearchQuery);

    // 1. 預先過濾各常規食材軌道之寶可夢與變體，並計算目前篩選下的全局最高產量
    let globalMaxCount = 20;
    const processedMainTracks = mainTracks.map(ing => {
      const dishInfo = (typeof getDynamicTopRecipeForIngredient === 'function')
        ? getDynamicTopRecipeForIngredient(ing.id, ing.name)
        : (TOP_RECIPES_FOR_INGREDIENTS[ing.id] || {
            name: window.I18N?.t?.('wiki.ldr_high_tier_dish') ?? '高階料理',
            name_en: 'High Tier Dish',
            need: 20,
            type: window.I18N?.t?.('wiki.ldr_dish') ?? '料理',
            secondary: ''
          });
      const dishName = window.I18N?.field?.(dishInfo, 'name') ?? (dishInfo.name || dishInfo.name_en || '');
      const ingName = (window.I18N && typeof window.I18N.getIngredientName === 'function')
        ? (window.I18N.getIngredientName(ing.name) || (window.I18N?.text?.(ing.name) ?? ing.name))
        : (window.I18N?.text?.(ing.name) ?? ing.name);
      const trackRawMax = ing.pokemon && ing.pokemon[0] ? Math.round(ing.pokemon[0].count * mult) : 0;
      const minDefaultThreshold = (isUnfilteredDefault && trackRawMax >= 30)
        ? 30
        : (trackRawMax > 0 && trackRawMax < 20 ? 1 : (DEFAULT_LADDER_MIN_THRESHOLDS[ing.id] || 20));

      const reqMarks = highlightMarks.get(ing.name) || [];
      const reqCount = highlightedIngMap ? highlightedIngMap.get(ing.name) : null;
      const isHighlighted = reqMarks.length > 0;
      const isDimmed = highlightedIngMap && !isHighlighted;
      const targetDishNeed = (isHighlighted && reqCount) ? reqCount : dishInfo.need;
      const targetDishName = isHighlighted
        ? (activeHighlightRecipes.length > 1
          ? (window.I18N?.t?.('wiki.ldr_recipes_count', { count: activeHighlightRecipes.length }) ?? `${activeHighlightRecipes.length} 道料理`)
          : ((window.I18N && typeof window.I18N.getRecipeName === 'function')
              ? window.I18N.getRecipeName(activeHighlightRecipe)
              : (window.I18N?.field?.(activeHighlightRecipe, 'name') ?? (activeHighlightRecipe.name_cn || activeHighlightRecipe.name_en || ''))))
        : dishName;
      const targetDishIcon = isHighlighted
        ? (activeHighlightRecipes.length > 1
          ? (activeHighlightRecipes[0] ? (activeHighlightRecipes[0].icon || getLadderDishIcon(activeHighlightRecipes[0].name_cn)) : '')
          : (activeHighlightRecipe ? (activeHighlightRecipe.icon || getLadderDishIcon(activeHighlightRecipe.name_cn)) : ''))
        : (dishInfo.icon || getLadderDishIcon(dishInfo.name));

      // 若為 TOP 篩選，於軌道外層一次性預先計算 top5Threshold，消除 O(P^2) 重複掃描
      let trackTop5Threshold = 0;
      if (ladderSupplyFilter === 'TOP') {
        const allMaxCounts = ing.pokemon.map(pkm => {
          const pkmBonus = getPokemonSkillDrawBonus(pkm.name, ing.id, ing.name);
          return Math.max(...(pkm.variants || [{ count: pkm.count }]).map(v => Math.round(v.count * mult) + pkmBonus));
        });
        const distinctCounts = [...new Set(allMaxCounts)].sort((a, b) => b - a);
        trackTop5Threshold = distinctCounts[Math.min(4, distinctCounts.length - 1)] || 0;
      }

      // 取得該軌道符合篩選之寶可夢與型態變體
      const filteredPokemonList = ing.pokemon.map((p, pIdx) => {
        const pkmSpec = p.specialty || getPokemonLadderSpecialty(p.name);
        if (ladderSpecialtyFilter === 'INGREDIENT' && pkmSpec !== '食材' && pkmSpec !== '全部') return null;
        if (ladderSpecialtyFilter === 'BERRY' && pkmSpec !== '樹果' && pkmSpec !== '全部') return null;
        if (ladderSpecialtyFilter === 'SKILL' && pkmSpec !== '技能' && pkmSpec !== '全部') return null;

        // 搜尋關鍵字過濾
        if (ladderSearchQuery) {
          if (!matchesLadderSearch(p.name, p.name_en, ladderSearchQuery)) return null;
        }

        const skillBonus = getPokemonSkillDrawBonus(p.name, ing.id, ing.name);

        let variants = p.variants || [{ recipe: p.recipe, count: p.count, note: p.note, isTop: p.isTop }];

        // 全部展示狀態下僅展示產量 >= 30 的主力型態變體；有具體篩選條件時則完整展示 (< 30 也展示)
        variants = variants.filter(v => (Math.round(v.count * mult) + skillBonus) >= minDefaultThreshold);

        variants = variants.filter(v => matchesLadderRecipeFilter(v, ladderRecipeFilter));

        if (ladderSupplyFilter === 'TOP') {
          // 前五名：保留該軌道排名前 5 (Top 1 ~ Top 5) 的寶可夢梯隊，且只展示其最高產量變體
          const pkmMaxCount = Math.max(...(p.variants || [{ count: p.count }]).map(v => Math.round(v.count * mult) + skillBonus));
          if (pkmMaxCount < trackTop5Threshold) return null;
          variants = variants.slice(0, 1);
        } else if (ladderSupplyFilter === 'MEALS_3') {
          // 滿載 3 餐：日產量 >= 當前料理 3 餐所需總量 (選定料理時以選定料理需求計算)
          variants = variants.filter(v => {
            const scaled = Math.round(v.count * mult) + skillBonus;
            return scaled >= targetDishNeed * 3;
          });
        } else if (ladderSupplyFilter === 'MEALS_2') {
          // 充足 2 餐：日產量 >= 當前料理 2 餐所需總量 (選定料理時以選定料理需求計算)
          variants = variants.filter(v => {
            const scaled = Math.round(v.count * mult) + skillBonus;
            return scaled >= targetDishNeed * 2;
          });
        }

        if (variants.length === 0) return null;

        variants.forEach(v => {
          const scaled = Math.round(v.count * mult) + skillBonus;
          if (scaled > globalMaxCount) globalMaxCount = scaled;
        });

        return { ...p, variants };
      }).filter(Boolean);

      return {
        ing,
        dishInfo,
        dishName,
        targetDishNeed,
        targetDishName,
        targetDishIcon,
        isHighlighted,
        isDimmed,
        reqCount,
        reqMarks,
        ingName,
        filteredPokemonList,
        isTrackEmpty: filteredPokemonList.length === 0
      };
    });

    // 預先計算各軌道最高產量，避免 YIELD_DESC sort comparator 內重複計算 O(T log T * P * V)
    if (ladderSortOrder === 'YIELD_DESC') {
      for (let i = 0; i < processedMainTracks.length; i++) {
        const track = processedMainTracks[i];
        let m = 0;
        if (track.filteredPokemonList && track.filteredPokemonList.length > 0) {
          track.filteredPokemonList.forEach(p => {
            const skillBonus = getPokemonSkillDrawBonus(p.name, track.ing.id, track.ing.name);
            p.variants.forEach(v => {
              const scaled = Math.round(v.count * mult) + skillBonus;
              if (scaled > m) m = scaled;
            });
          });
          track._precomputedTrackMax = m;
        } else {
          if (track.ing && track.ing.pokemon) {
            track.ing.pokemon.forEach(p => {
              const skillBonus = getPokemonSkillDrawBonus(p.name, track.ing.id, track.ing.name);
              (p.variants || [{ count: p.count }]).forEach(v => {
                const scaled = (v.count || 0) + skillBonus;
                if (scaled > m) m = scaled;
              });
            });
          }
          track._precomputedTrackMax = m * 0.001;
        }
      }
    }

    // 依天梯軌道排序選項排序 processedMainTracks (Track Sorting)
    processedMainTracks.sort((a, b) => {
      if (ladderSortOrder === 'ENERGY_DESC') {
        return (b.ing.energy || 0) - (a.ing.energy || 0);
      } else if (ladderSortOrder === 'YIELD_DESC') {
        const maxA = a._precomputedTrackMax || 0;
        const maxB = b._precomputedTrackMax || 0;
        if (maxB !== maxA) return maxB - maxA;
        return (b.ing.energy || 0) - (a.ing.energy || 0);
      } else if (ladderSortOrder === 'DEMAND_DESC') {
        const needA = (a.dishInfo && a.dishInfo.need) || 0;
        const needB = (b.dishInfo && b.dishInfo.need) || 0;
        if (needB !== needA) return needB - needA;
        return (b.ing.energy || 0) - (a.ing.energy || 0);
      } else {
        // 預設 ENERGY_ASC：食材能量由低到高
        return (a.ing.energy || 0) - (b.ing.energy || 0);
      }
    });

    // 若有選取高分料理高亮，將符合該料理的食材軌道優先置頂，並依需求量由多到少排序
    if (highlightedIngMap) {
      processedMainTracks.sort((a, b) => {
        const aReq = highlightedIngMap.has(a.ing.name);
        const bReq = highlightedIngMap.has(b.ing.name);
        if (aReq && !bReq) return -1;
        if (!aReq && bReq) return 1;
        if (aReq && bReq) {
          return (highlightedIngMap.get(b.ing.name) || 0) - (highlightedIngMap.get(a.ing.name) || 0);
        }
        return 0;
      });
    }

    // 2. 動態設定最高與最低刻度 (全部展示時自 30 起標，有篩選時動態支援低於 30 之刻度)
    let globalMinCount = 100;
    processedMainTracks.forEach(t => {
      t.filteredPokemonList.forEach(p => {
        const skillBonus = getPokemonSkillDrawBonus(p.name, t.ing.id, t.ing.name);
        p.variants.forEach(v => {
          const scaled = Math.round(v.count * mult) + skillBonus;
          if (scaled < globalMinCount) globalMinCount = scaled;
        });
      });
    });

    let minVal = 30;
    if (!isUnfilteredDefault && globalMinCount < 30) {
      minVal = Math.max(0, Math.floor(globalMinCount / 10) * 10);
      if (minVal > 20) minVal = 20;
    }
    let maxVal = Math.ceil((globalMaxCount + 1) / 10) * 10;
    if (maxVal <= minVal) maxVal = minVal + 10; // 最低跨度至少 10

    // 若有選取料理，計算該料理所有食材之最大三餐及格線需求 (3 Meals Max Target)
    // 若當前範圍數量不足以把及格線畫上，則將最大及格線當作最大展示數量，務必展示出及格線
    let maxPassingTarget = 0;
    activeHighlightRecipes.forEach(rec => {
      (rec.ingredients || []).forEach(item => {
        if (item.name !== '美味尾巴' && item.name !== 'Slowpoke Tail') {
          const target = (item.count || 0) * 3;
          if (target > maxPassingTarget) maxPassingTarget = target;
        }
      });
    });
    if (maxPassingTarget > maxVal) {
      maxVal = Math.ceil(maxPassingTarget / 10) * 10;
    }

    // 動態計算刻度步長 step
    const span = maxVal - minVal;
    let step = 10;
    if (span > 120) {
      step = 20;
    } else if (span > 80) {
      step = 10;
    } else {
      step = 10;
    }

    let ticks = [];
    for (let t = minVal; t <= maxVal; t += step) {
      ticks.push(t);
    }
    if (ticks[ticks.length - 1] < maxVal) {
      ticks.push(maxVal);
    }

    function getPosPct(val) {
      const clamped = Math.min(Math.max(val, minVal), maxVal);
      return ((clamped - minVal) / (maxVal - minVal) * 100).toFixed(2);
    }

    const renderedHtml = `
      <div class="wiki-coordinate-ladder-wrapper">
        <div class="wiki-coordinate-ladder" onmouseover="window.WikiDB.handleLadderGroupHover(event)" onmouseout="window.WikiDB.handleLadderGroupHoverOut(event)">
          ${activeHighlightRecipes.length ? `
            <div class="ladder-recipe-banner ${activeHighlightRecipes.length > 1 ? 'ladder-recipe-banner-multi' : ''}">
              <div class="ladder-recipe-banner-recipes">
                ${activeHighlightRecipes.map((rec, idx) => {
                  const style = getRecipeMarkStyle(idx);
                  const recName = (window.I18N && typeof window.I18N.getRecipeName === 'function')
                    ? window.I18N.getRecipeName(rec)
                    : (window.I18N?.field?.(rec, 'name') ?? (rec.name_cn || rec.name_en || ''));
                  const recIconRaw = rec.icon || '';
                  const recIconUrl = (typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(recIconRaw) : (typeof window.mapExternalToLocalAsset === 'function' ? window.mapExternalToLocalAsset(recIconRaw) : recIconRaw)) || recIconRaw;
                  return `
                    <div class="ladder-recipe-banner-recipe-chip" title="${recName}">
                      ${activeHighlightRecipes.length > 1 ? `<span class="ladder-recipe-banner-recipe-dot" style="background:${style.color}"></span>` : ''}
                      <img src="${recIconUrl}" class="ladder-recipe-banner-icon" alt="${recName}" width="34" height="34" decoding="async" data-orig="${escapeHtml(recIconRaw)}">
                    </div>
                  `;
                }).join('')}
              </div>
              <button type="button" class="ladder-recipe-banner-clear-btn" onclick="window.WikiDB.clearLadderHighlightRecipe()" title="${window.I18N?.t?.('wiki.ldr_clear_recipe_highlight') ?? '清除料理高亮'}" aria-label="${window.I18N?.t?.('wiki.ldr_clear') ?? '清除'}">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          ` : ''}

          <!-- 頂部刻度標尺 (自 20 起標至動態最高值 ${maxVal}) -->
          <div class="ladder-ruler-header">
            <div class="ladder-ruler-spacer"></div>
            <div class="ladder-ruler-scale">
              ${ticks.map(t => `
                <div class="ladder-ruler-tick" style="left: ${getPosPct(t)}%;">
                  <span class="tick-label">${t}</span>
                  <div class="tick-line"></div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 常規食材軌道 (18種食材，依篩選動態縮放) -->
          ${processedMainTracks.map(({ ing, dishInfo, dishName, targetDishNeed, targetDishName, targetDishIcon, isHighlighted, isDimmed, reqCount, reqMarks, ingName, filteredPokemonList, isTrackEmpty }, trackIdx) => {
            // 計算該軌道最低產量起點，用於畫出前方點狀前導虛線
            let minTrackCount = maxVal;
            filteredPokemonList.forEach(p => {
              const skillBonus = getPokemonSkillDrawBonus(p.name, ing.id, ing.name);
              p.variants.forEach(v => {
                const scaled = Math.round(v.count * mult) + skillBonus;
                if (scaled < minTrackCount) minTrackCount = scaled;
              });
            });
            if (minTrackCount > maxVal) minTrackCount = minVal;
            const leadPct = getPosPct(minTrackCount);
            const isTopTrack = trackIdx < 5;
            const popupDirectionClass = isTopTrack ? 'popup-down' : 'popup-up';

            // 先計算該軌道最高產量 (Track Max Yield)
            let trackMaxYield = 0;
            filteredPokemonList.forEach(p => {
              const skillBonus = getPokemonSkillDrawBonus(p.name, ing.id, ing.name);
              p.variants.forEach(v => {
                const scaled = Math.round(v.count * mult) + skillBonus;
                if (scaled > trackMaxYield) trackMaxYield = scaled;
              });
            });

            let trackNodes = [];
            filteredPokemonList.forEach((p, pIdx) => {
              const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
                ? (window.I18N.getPokemonName(p.name) || (window.I18N?.field?.(p, 'name') ?? p.name))
                : (window.I18N?.field?.(p, 'name') ?? (p.name_en || p.name));
              const skillBonus = getPokemonSkillDrawBonus(p.name, ing.id, ing.name);
              p.variants.forEach((v, vIdx) => {
                const dropCount = Math.round(v.count * mult);
                const scaledCount = dropCount + skillBonus;
                const isTopNode = (scaledCount === trackMaxYield && scaledCount > 0) || v.isTop || (p.isTop && v.recipe === p.recipe);
                const isRibbon2000h = Boolean((v && v.isRibbon2000h) || (p && p.isRibbon2000h));
                const ribbonSpeedPct = Number((v && v.ribbonSpeedPct) || (p && p.ribbonSpeedPct) || (isRibbon2000h ? 12 : 0));
                const zIndex = isTopNode ? 45 : Math.max(35 - pIdx * 3 - vIdx, 5);
                trackNodes.push({
                  p,
                  pIdx,
                  pkmDisplayName,
                  v,
                  vIdx,
                  dropCount,
                  skillBonus,
                  scaledCount,
                  isTopNode,
                  isRibbon2000h,
                  ribbonSpeedPct,
                  zIndex
                });
              });
            });

            // 預設或開啟前15名篩選：僅保留產量前 15 名的節點（大幅削減 70% DOM 節點，徹底消除卡頓）
            if (ladderTop15Only && trackNodes.length > 15) {
              trackNodes.sort((a, b) => b.scaledCount - a.scaledCount);
              trackNodes = trackNodes.slice(0, 15);
            }

            const visiblePkmGroupNames = new Set(trackNodes.map(n => n.p.name));
            const highlightClass = isHighlighted ? 'ladder-track-highlighted' : (isDimmed ? 'ladder-track-dimmed' : '');
            const passingTargets = (reqMarks || []).map(m => ({ ...m, target: m.count * 3 }));

            return `
            <div class="ladder-track-row ${isTrackEmpty ? 'ladder-track-empty' : ''} ${isTopTrack ? 'ladder-track-top' : ''} ${highlightClass}" data-ladder-ing="${ing.id}">
              <div class="ladder-track-header ${isDimmed ? 'ladder-track-disabled-header' : 'clickable-ing-header'}" 
                   ${isDimmed ? 'tabindex="-1"' : `onclick="window.WikiDB.openIngredientRankingModal('${ing.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.WikiDB.openIngredientRankingModal('${ing.id}');}" role="button" tabindex="0"`} 
                   title="${ingName} (${window.I18N?.t?.('wiki.ldr_base_energy') ?? '基礎能量'} ${ing.energy}) · ${isHighlighted ? (window.I18N?.t?.('wiki.ldr_selected_dish') ?? '選定料理: ') + targetDishName + ` (${targetDishNeed}${window.I18N?.t?.('wiki.ldr_per_meal') ?? '顆/餐'})` : (isDimmed ? (window.I18N?.t?.('wiki.ldr_not_in_recipe') ?? '非此料理所需食材') : (window.I18N?.t?.('wiki.ldr_key_dish') ?? '核心大菜: ') + dishName)} · ${window.I18N?.t?.('wiki.ldr_click_view_yield_rank') ?? '點擊查看產量排名'}">
                <div class="ladder-track-ing-main">
                  <img src="${(typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(ing.icon) : (typeof window.mapExternalToLocalAsset === 'function' ? window.mapExternalToLocalAsset(ing.icon) : ing.icon)) || ing.icon}" class="ladder-ing-icon" alt="${ingName}" width="24" height="24" decoding="async" data-orig="${escapeHtml(ing.icon || '')}">
                </div>
              </div>

              <div class="ladder-track-canvas">
                <div class="ladder-grid-lines">
                  ${ticks.map(t => `<div class="ladder-grid-line" style="left: ${getPosPct(t)}%;"></div>`).join('')}
                </div>

                <!-- 前導點狀虛線 (20 ~ 最低產量) 與 實體軌道線 (最低產量 ~ 終點) -->
                <div class="ladder-track-lead-line" style="left: 0; width: ${leadPct}%;"></div>
                <div class="ladder-track-line" style="left: ${leadPct}%; right: 0;"></div>

                <!-- 跨度連接線容器 -->
                <div class="ladder-spans-container">
                  ${filteredPokemonList.map(p => {
                    if (ladderTop15Only && !visiblePkmGroupNames.has(p.name)) return '';
                    const pkmNodes = trackNodes.filter(n => n.p.name === p.name);
                    if (pkmNodes.length < 2) return '';
                    const pkmDisplayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
                      ? (window.I18N.getPokemonName(p.name) || (window.I18N?.field?.(p, 'name') ?? p.name))
                      : (window.I18N?.field?.(p, 'name') ?? (p.name_en || p.name));
                    const scaledCounts = pkmNodes.map(n => n.scaledCount);
                    const minCount = Math.min(...scaledCounts);
                    const maxCount = Math.max(...scaledCounts);
                    const minPct = parseFloat(getPosPct(minCount));
                    const maxPct = parseFloat(getPosPct(maxCount));
                    const widthPct = Math.max(0.5, (maxPct - minPct)).toFixed(2);
                    return `
                      <div class="ladder-span-bar" 
                           data-pkm-group="${p.name}" 
                           style="left: ${minPct}%; width: ${widthPct}%;"
                           title="${pkmDisplayName} ${window.I18N?.t?.('wiki.ldr_recipe_range') ?? '配方跨度: '}${minCount} ~ ${maxCount} ${window.I18N?.t?.('wiki.ldr_per_day') ?? '顆/天'}">
                      </div>
                    `;
                  }).join('')}
                </div>

                <!-- 寶可夢型態節點容器 (Nodes Container) -->
                <div class="ladder-nodes-container">
                  ${(() => {
                    // 依據 scaledCount 分組以計算重疊節點之水平偏移量 (Cluster Stagger Offset)
                    const countGroups = {};
                    trackNodes.forEach(node => {
                      if (!countGroups[node.scaledCount]) countGroups[node.scaledCount] = [];
                      countGroups[node.scaledCount].push(node);
                    });

                    // 計算該軌道產量前 3 名門檻 (Dense Top 3，獨立於 Top15 篩選與排序)
                    const distinctYields = [...new Set(trackNodes.map(n => n.scaledCount))].sort((a, b) => b - a);
                    const top3Threshold = distinctYields.length > 0 ? distinctYields[Math.min(2, distinctYields.length - 1)] : Infinity;

                    // 前幾名（Top 3 梯隊、食材精選與 2000h 睡飽飽獎章特例）保序防遮擋碰撞分離
                    const priorityOffsets = computeLadderPriorityOffsets(
                      trackNodes,
                      getPosPct,
                      (n) => {
                        const top3 = n.scaledCount > 0 && n.scaledCount >= top3Threshold;
                        const ingSel = (typeof hasPokemonIngSelectSkill === 'function') && hasPokemonIngSelectSkill(n.p.name);
                        return top3 || ingSel || n.skillBonus > 0 || Boolean(n.isRibbon2000h);
                      },
                      mainCanvasWidthPx,
                      mainTopMinGapPx
                    );

                    return trackNodes.map(node => {
                      const group = countGroups[node.scaledCount];
                      const groupSize = group.length;
                      const itemIdx = group.indexOf(node);
                      const basePosPct = parseFloat(getPosPct(node.scaledCount));
                      const priorityInfo = priorityOffsets.get(node);

                      let offsetPx = 0;
                      if (priorityInfo) {
                        offsetPx = priorityInfo.offsetPx;
                      } else if (groupSize > 1) {
                        const staggerStep = groupSize >= 6 ? 14 : 18;
                        if (basePosPct <= 4) {
                          offsetPx = Math.round(itemIdx * staggerStep);
                        } else if (basePosPct >= 96) {
                          offsetPx = Math.round((itemIdx - (groupSize - 1)) * staggerStep);
                        } else {
                          offsetPx = Math.round((itemIdx - (groupSize - 1) / 2) * staggerStep);
                        }
                      }

                      // 料理供應能力試算 (若有選取料理則依選定料理單餐需求計算，否則依核心大菜計算)
                      const mealsPerDay = (node.scaledCount / targetDishNeed).toFixed(1);
                      let dishTag = '';
                      let dishBadgeClass = '';
                      if (mealsPerDay >= 3.0) {
                        dishTag = window.I18N?.t?.('wiki.ldr_dish_full_3', { meals: mealsPerDay }) ?? `滿載 3 餐大菜 (${mealsPerDay} 餐/天)`;
                        dishBadgeClass = 'dish-badge-full';
                      } else if (mealsPerDay >= 1.8) {
                        dishTag = window.I18N?.t?.('wiki.ldr_dish_solid_2', { meals: mealsPerDay }) ?? `充足供應 2 餐大菜 (${mealsPerDay} 餐/天)`;
                        dishBadgeClass = 'dish-badge-high';
                      } else {
                        dishTag = window.I18N?.t?.('wiki.ldr_dish_assist', { meals: mealsPerDay }) ?? `輔助支援 (${mealsPerDay} 餐/天)`;
                        dishBadgeClass = 'dish-badge-assist';
                      }

                      const alignClass = basePosPct > 60 ? 'align-right' : (basePosPct < 40 ? 'align-left' : 'align-center');
                      const rawPosExpr = offsetPx === 0 ? `${basePosPct}%` : `calc(${basePosPct}% + ${offsetPx}px)`;
                      const leftStyle = `clamp(12px, ${rawPosExpr}, calc(100% - 12px))`;
                      const isTop3 = node.scaledCount > 0 && node.scaledCount >= top3Threshold;
                      const hasIngSelectSkill = (typeof hasPokemonIngSelectSkill === 'function') && hasPokemonIngSelectSkill(node.p.name);
                      const hasSkillDraw = node.skillBonus > 0;
                      const isRibbon2000h = Boolean(node.isRibbon2000h);
                      const ribbonSpeedPct = node.ribbonSpeedPct || 12;
                      const showCountBadge = isTop3 || hasIngSelectSkill || hasSkillDraw || isRibbon2000h;
                      const effectiveZIndex = priorityInfo
                        ? (node.isTopNode ? 48 : Math.max(44 - priorityInfo.rankIdx, 30))
                        : Math.min(node.zIndex, 24);
                      const dishLabel = isHighlighted
                        ? (window.I18N?.t?.('wiki.ldr_selected_dish') ?? '選定料理: ')
                        : (window.I18N?.t?.('wiki.ldr_key_dish') ?? '核心大菜: ');
                      const badgeTitleAttr = hasSkillDraw
                        ? `title="${window.I18N?.t?.('wiki.ldr_skill_draw_badge_title', { drop: node.dropCount, bonus: node.skillBonus }) ?? `常規食材掉落: ${node.dropCount} + 食材精選S Lv.7: ${node.skillBonus}`}"`
                        : (hasIngSelectSkill
                          ? `title="${window.I18N?.t?.('wiki.ldr_ing_select_pkm_title') ?? '食材精選類技能寶可夢'}"`
                          : (isRibbon2000h
                            ? `title="${window.I18N?.t?.('wiki.ldr_ribbon_2000h_badge_title', { pct: ribbonSpeedPct }) ?? `2000h 睡飽飽獎章特例 (幫速 -${ribbonSpeedPct}%)`}"`
                            : ''));

                      return `
                        <div class="ladder-node ${node.isTopNode ? 'node-top1' : ''} ${hasIngSelectSkill ? 'node-has-ing-select' : ''} ${hasSkillDraw ? 'node-has-skill-draw' : ''} ${isRibbon2000h ? 'node-has-ribbon-2000h' : ''} ${alignClass} ${popupDirectionClass} recipe-${node.v.recipe.toLowerCase()} ${groupSize > 1 ? 'node-in-cluster' : ''}" 
                             data-pkm-group="${node.p.name}"
                             data-pkm="${node.p.name}" 
                             data-recipe="${node.v.recipe}"${isRibbon2000h ? ` data-ribbon-2000h="1" data-ribbon-pct="${ribbonSpeedPct}"` : ''}
                             style="left: ${leftStyle}; z-index: ${effectiveZIndex};">
                          <div class="node-avatar-wrapper">
                            <img src="${(typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(node.p.icon) : node.p.icon) || node.p.icon}" class="node-avatar-img" alt="${node.pkmDisplayName}" width="22" height="22" loading="lazy" decoding="async" data-orig="${escapeHtml(node.p.icon || '')}">
                            ${isRibbon2000h ? `<img src="${ribbonLv4Icon}" class="node-ribbon-corner-icon" alt="" width="11" height="11" loading="lazy" decoding="async" aria-hidden="true">` : ''}
                          </div>
                          <div class="node-count-badge${showCountBadge ? '' : ' node-count-hover-only'}${hasIngSelectSkill ? ' badge-ing-select' : ''}${hasSkillDraw ? ' badge-skill-draw' : ''}${isRibbon2000h ? ' badge-ribbon-2000h' : ''}"${badgeTitleAttr ? ` ${badgeTitleAttr}` : ''}>
                            ${node.scaledCount}
                          </div>
                          
                          <div class="ladder-node-tooltip">
                            <div class="tooltip-title">${node.pkmDisplayName} <span class="node-recipe-tag-inline recipe-tag-${node.v.recipe.toLowerCase()}">${node.v.recipe}</span></div>
                            <div class="tooltip-detail">${window.I18N?.t?.('wiki.ldr_est_daily_total') ?? '預估總日產：'}<span class="text-success font-bold">${node.scaledCount} ${window.I18N?.t?.('wiki.ldr_per_day') ?? '顆/天'}</span></div>
                            ${isRibbon2000h ? `
                              <div class="tooltip-ribbon-banner">
                                <img src="${ribbonLv4Icon}" class="tooltip-ribbon-icon" alt="" width="14" height="14" loading="lazy" decoding="async" aria-hidden="true">
                                <span class="tooltip-ribbon-text">${window.I18N?.t?.('wiki.ldr_ribbon_2000h_tooltip', { pct: ribbonSpeedPct }) ?? `2000h 睡飽飽獎章 (幫速 -${ribbonSpeedPct}%)`}</span>
                              </div>
                            ` : ''}
                            
                            ${hasSkillDraw ? `
                              <!-- 食材掉落與技能獲取雙區塊拆解 -->
                              <div class="tooltip-yield-breakdown">
                                <div class="breakdown-row">
                                  <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_ing_drop_label') ?? '常規食材掉落：'}</span>
                                  <span class="breakdown-val">${node.dropCount} ${window.I18N?.t?.('wiki.ldr_items_unit') ?? '顆'}</span>
                                </div>
                                <div class="breakdown-row breakdown-skill">
                                  <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_ing_select_gain_label') ?? '食材精選S 獲取 (Lv.7)：'}</span>
                                  <span class="breakdown-val">+${node.skillBonus} ${window.I18N?.t?.('wiki.ldr_items_unit') ?? '顆'}</span>
                                </div>
                              </div>
                            ` : ''}

                            <!-- 料理供貨能力指標 (動態對應選定料理，以料理圖示代替名稱) -->
                            <div class="tooltip-dish-box">
                              <div class="tooltip-dish-title">${dishLabel}${targetDishIcon ? `<img src="${(typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(targetDishIcon) : targetDishIcon) || targetDishIcon}" class="tooltip-dish-icon" alt="${escapeHtml(targetDishName)}" title="${escapeHtml(targetDishName)}" loading="lazy" width="24" height="24" decoding="async" data-orig="${escapeHtml(targetDishIcon)}">` : `<span class="text-white font-bold">${targetDishName}</span>`} (${targetDishNeed}${window.I18N?.t?.('wiki.ldr_per_meal') ?? '顆/餐'})</div>
                              <div class="tooltip-dish-badge ${dishBadgeClass}">${dishTag}</div>
                            </div>

                            <div class="tooltip-note">${formatLadderNote(node.v.note || '')}</div>
                          </div>
                        </div>
                      `;
                    }).join('');
                  })()}
                </div>

                <!-- 三餐及格線 (3 Meals Passing Line) - 置於節點容器後，確保不被覆蓋 -->
                ${passingTargets.map(m => {
                  const pctStr = getPosPct(m.target);
                  const pctNum = parseFloat(pctStr);
                  const edgeCls = pctNum >= 96 ? 'passing-edge-right' : (pctNum <= 4 ? 'passing-edge-left' : '');
                  return `
                  <div class="ladder-passing-line-container ${edgeCls}" style="left: ${pctStr}%; --ladder-passing-line-color: ${m.color}; --ladder-passing-line-glow: ${m.color}; --ladder-passing-color-dark: ${m.color}; --ladder-passing-color-light: ${m.fg};" title="${window.I18N?.t?.('wiki.ldr_3meals_target') ?? '三餐及格線: '}${m.target} ${window.I18N?.t?.('wiki.ldr_items_unit') ?? '顆'}">
                    <div class="ladder-passing-line"></div>
                    <div class="ladder-passing-badge">
                      <span class="ladder-passing-num">${m.target}</span>
                    </div>
                  </div>
                `;
                }).join('')}
              </div>
            </div>
          `;
          }).join('')}

          <!-- 獨立美味尾巴專屬天梯小看板 (0 ~ 20 獨立刻度，支援高亮與及格線) -->
          ${tailIng ? renderTailStandaloneLadder(tailIng, highlightMarks, highlightedIngMap, mult) : ''}
        </div>
      </div>
    `;
    if (cacheKey) {
      _coordLadderRenderCache = { key: cacheKey, html: renderedHtml };
    }
    return renderedHtml;
  }

  // =========================================================================
  // 主技能天梯基礎數據 (Main Skill Ladder Data)
  // =========================================================================

  const POKEMON_SKILLS_BASELINE_DATA = [
    {"id":"1","formatted_no":"001","name_cn":"妙蛙種子","name_en":"Bulbasaur","name_jp":"フシギダネ","specialty":"食材","interval":"01:13:20","skill_rate":"1.90%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/001.png"},
    {"id":"2","formatted_no":"002","name_cn":"妙蛙草","name_en":"Ivysaur","name_jp":"フシギソウ","specialty":"食材","interval":"00:55:00","skill_rate":"1.90%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/002.png"},
    {"id":"3","formatted_no":"003","name_cn":"妙蛙花","name_en":"Venusaur","name_jp":"フシギバナ","specialty":"食材","interval":"00:46:40","skill_rate":"2.10%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/003.png"},
    {"id":"4","formatted_no":"004","name_cn":"小火龍","name_en":"Charmander","name_jp":"ヒトカゲ","specialty":"食材","interval":"00:58:20","skill_rate":"1.10%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/004.png"},
    {"id":"5","formatted_no":"005","name_cn":"火恐龍","name_en":"Charmeleon","name_jp":"リザード","specialty":"食材","interval":"00:50:00","skill_rate":"1.60%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/005.png"},
    {"id":"6","formatted_no":"006","name_cn":"噴火龍","name_en":"Charizard","name_jp":"リザードン","specialty":"食材","interval":"00:40:00","skill_rate":"1.60%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/006.png"},
    {"id":"7","formatted_no":"007","name_cn":"傑尼龜","name_en":"Squirtle","name_jp":"ゼニガメ","specialty":"食材","interval":"01:15:00","skill_rate":"2.00%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/007.png"},
    {"id":"8","formatted_no":"008","name_cn":"卡咪龜","name_en":"Wartortle","name_jp":"カメール","specialty":"食材","interval":"00:56:40","skill_rate":"2.00%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/008.png"},
    {"id":"9","formatted_no":"009","name_cn":"水箭龜","name_en":"Blastoise","name_jp":"カメックス","specialty":"食材","interval":"00:46:40","skill_rate":"2.10%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/009.png"},
    {"id":"10","formatted_no":"010","name_cn":"綠毛蟲","name_en":"Caterpie","name_jp":"キャタピー","specialty":"樹果","interval":"01:13:20","skill_rate":"0.80%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/010.png"},
    {"id":"11","formatted_no":"011","name_cn":"鐵甲蛹","name_en":"Metapod","name_jp":"トランセル","specialty":"樹果","interval":"01:10:00","skill_rate":"1.80%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/011.png"},
    {"id":"12","formatted_no":"012","name_cn":"巴大蝶","name_en":"Butterfree","name_jp":"バタフリー","specialty":"樹果","interval":"00:41:40","skill_rate":"1.40%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/012.png"},
    {"id":"19","formatted_no":"019","name_cn":"小拉達","name_en":"Rattata","name_jp":"コラッタ","specialty":"樹果","interval":"01:21:40","skill_rate":"3.00%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/019.png"},
    {"id":"20","formatted_no":"020","name_cn":"拉達","name_en":"Raticate","name_jp":"ラッタ","specialty":"樹果","interval":"00:49:10","skill_rate":"3.00%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/020.png"},
    {"id":"23","formatted_no":"023","name_cn":"阿柏蛇","name_en":"Ekans","name_jp":"アーボ","specialty":"樹果","interval":"01:23:20","skill_rate":"3.30%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/023.png"},
    {"id":"24","formatted_no":"024","name_cn":"阿柏怪","name_en":"Arbok","name_jp":"アーボック","specialty":"樹果","interval":"00:56:40","skill_rate":"5.70%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/024.png"},
    {"id":"25","formatted_no":"025","name_cn":"皮卡丘","name_en":"Pikachu","name_jp":"ピカチュウ","specialty":"樹果","interval":"00:45:00","skill_rate":"2.10%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/025.png"},
    {"id":"9001","formatted_no":"9001","name_cn":"皮卡丘（萬聖節）","name_en":"Pikachu(Halloween)","name_jp":"ピカチュウ (ハロウィン)","specialty":"樹果","interval":"00:41:40","skill_rate":"2.80%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/025-halloween.png"},
    {"id":"9002","formatted_no":"9002","name_cn":"皮卡丘（佳節）","name_en":"Pikachu(Holiday)","name_jp":"ピカチュウ (ホリデー)","specialty":"技能","interval":"00:41:40","skill_rate":"4.20%","main_skill":"夢之碎片獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/025-holiday.png"},
    {"id":"9007","formatted_no":"9007","name_cn":"皮卡丘（船長）","name_en":"Pikachu(Captain)","name_jp":"ピカチュウ (キャプテン)","specialty":"樹果","interval":"00:41:40","skill_rate":"1.80%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/025-captain.png"},
    {"id":"26","formatted_no":"026","name_cn":"雷丘","name_en":"Raichu","name_jp":"ライチュウ","specialty":"樹果","interval":"00:36:40","skill_rate":"3.20%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/026.png"},
    {"id":"27","formatted_no":"027","name_cn":"穿山鼠","name_en":"Sandshrew","name_jp":"サンド","specialty":"技能","interval":"01:28:20","skill_rate":"4.60%","main_skill":"食材精選S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/027.png"},
    {"id":"28","formatted_no":"028","name_cn":"穿山王","name_en":"Sandslash","name_jp":"サンドパン","specialty":"技能","interval":"00:46:40","skill_rate":"4.30%","main_skill":"食材精選S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/028.png"},
    {"id":"35","formatted_no":"035","name_cn":"皮皮","name_en":"Clefairy","name_jp":"ピッピ","specialty":"樹果","interval":"01:06:40","skill_rate":"4.00%","main_skill":"揮指","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/035.png"},
    {"id":"36","formatted_no":"036","name_cn":"皮可西","name_en":"Clefable","name_jp":"ピクシー","specialty":"樹果","interval":"00:46:40","skill_rate":"3.60%","main_skill":"揮指","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/036.png"},
    {"id":"37","formatted_no":"037","name_cn":"六尾","name_en":"Vulpix","name_jp":"ロコン","specialty":"樹果","interval":"01:18:20","skill_rate":"3.20%","main_skill":"活力療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/037.png"},
    {"id":"7006","formatted_no":"7006","name_cn":"六尾（阿羅拉的樣子）","name_en":"Vulpix(Alolan)","name_jp":"ロコン (アローラのすがた)","specialty":"樹果","interval":"01:33:20","skill_rate":"2.80%","main_skill":"幫手支援S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/037-alolanvulpix.png"},
    {"id":"38","formatted_no":"038","name_cn":"九尾","name_en":"Ninetales","name_jp":"キュウコン","specialty":"樹果","interval":"00:43:20","skill_rate":"2.90%","main_skill":"活力療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/038.png"},
    {"id":"7007","formatted_no":"7007","name_cn":"九尾（阿羅拉的樣子）","name_en":"Ninetales(Alolan)","name_jp":"キュウコン (アローラのすがた)","specialty":"樹果","interval":"00:48:20","skill_rate":"2.80%","main_skill":"幫手支援S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/038-alolanninetales.png"},
    {"id":"39","formatted_no":"039","name_cn":"胖丁","name_en":"Jigglypuff","name_jp":"プリン","specialty":"技能","interval":"01:05:00","skill_rate":"4.30%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/039.png"},
    {"id":"40","formatted_no":"040","name_cn":"胖可丁","name_en":"Wigglytuff","name_jp":"プクリン","specialty":"技能","interval":"00:48:20","skill_rate":"4.00%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/040.png"},
    {"id":"50","formatted_no":"050","name_cn":"地鼠","name_en":"Diglett","name_jp":"ディグダ","specialty":"食材","interval":"01:11:40","skill_rate":"2.10%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/050.png"},
    {"id":"51","formatted_no":"051","name_cn":"三地鼠","name_en":"Dugtrio","name_jp":"ダグトリオ","specialty":"食材","interval":"00:44:10","skill_rate":"2.00%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/051.png"},
    {"id":"52","formatted_no":"052","name_cn":"喵喵","name_en":"Meowth","name_jp":"ニャース","specialty":"技能","interval":"01:13:20","skill_rate":"4.20%","main_skill":"夢之碎片獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/052.png"},
    {"id":"53","formatted_no":"053","name_cn":"貓老大","name_en":"Persian","name_jp":"ペルシアン","specialty":"技能","interval":"00:46:40","skill_rate":"4.40%","main_skill":"夢之碎片獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/053.png"},
    {"id":"54","formatted_no":"054","name_cn":"可達鴨","name_en":"Psyduck","name_jp":"コダック","specialty":"技能","interval":"01:30:00","skill_rate":"12.60%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/054.png"},
    {"id":"55","formatted_no":"055","name_cn":"哥達鴨","name_en":"Golduck","name_jp":"ゴルダック","specialty":"技能","interval":"00:56:40","skill_rate":"12.50%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/055.png"},
    {"id":"56","formatted_no":"056","name_cn":"猴怪","name_en":"Mankey","name_jp":"マンキー","specialty":"樹果","interval":"01:10:00","skill_rate":"2.20%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/056.png"},
    {"id":"57","formatted_no":"057","name_cn":"火爆猴","name_en":"Primeape","name_jp":"オコリザル","specialty":"樹果","interval":"00:46:40","skill_rate":"2.40%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/057.png"},
    {"id":"58","formatted_no":"058","name_cn":"卡蒂狗","name_en":"Growlithe","name_jp":"ガーディ","specialty":"技能","interval":"01:11:40","skill_rate":"5.00%","main_skill":"幫手支援S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/058.png"},
    {"id":"7045","formatted_no":"7045","name_cn":"卡蒂狗（洗翠的樣子）","name_en":"Growlithe(Hisuian)","name_jp":"ガーディ (ヒスイのすがた)","specialty":"技能","interval":"01:13:20","skill_rate":"4.90%","main_skill":"幫手照應S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/058-hisuiangrowlithe.png"},
    {"id":"59","formatted_no":"059","name_cn":"風速狗","name_en":"Arcanine","name_jp":"ウインディ","specialty":"技能","interval":"00:41:40","skill_rate":"4.90%","main_skill":"幫手支援S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/059.png"},
    {"id":"7046","formatted_no":"7046","name_cn":"風速狗（洗翠的樣子）","name_en":"Arcanine(Hisuian)","name_jp":"ウインディ (ヒスイのすがた)","specialty":"技能","interval":"00:43:20","skill_rate":"5.10%","main_skill":"幫手照應S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/059-hisuianarcanine.png"},
    {"id":"69","formatted_no":"069","name_cn":"喇叭芽","name_en":"Bellsprout","name_jp":"マダツボミ","specialty":"食材","interval":"01:26:40","skill_rate":"3.90%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/069.png"},
    {"id":"70","formatted_no":"070","name_cn":"口呆花","name_en":"Weepinbell","name_jp":"ウツドン","specialty":"食材","interval":"01:03:20","skill_rate":"4.00%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/070.png"},
    {"id":"71","formatted_no":"071","name_cn":"大食花","name_en":"Victreebel","name_jp":"ウツボット","specialty":"食材","interval":"00:46:40","skill_rate":"3.90%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/071.png"},
    {"id":"74","formatted_no":"074","name_cn":"小拳石","name_en":"Geodude","name_jp":"イシツブテ","specialty":"食材","interval":"01:35:00","skill_rate":"5.20%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/074.png"},
    {"id":"75","formatted_no":"075","name_cn":"隆隆石","name_en":"Graveler","name_jp":"ゴローン","specialty":"食材","interval":"01:06:40","skill_rate":"4.80%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/075.png"},
    {"id":"76","formatted_no":"076","name_cn":"隆隆岩","name_en":"Golem","name_jp":"ゴローニャ","specialty":"食材","interval":"00:51:40","skill_rate":"5.20%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/076.png"},
    {"id":"79","formatted_no":"079","name_cn":"呆呆獸","name_en":"Slowpoke","name_jp":"ヤドン","specialty":"技能","interval":"01:35:00","skill_rate":"7.80%","main_skill":"活力療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/079.png"},
    {"id":"80","formatted_no":"080","name_cn":"呆殼獸","name_en":"Slowbro","name_jp":"ヤドラン","specialty":"技能","interval":"01:03:20","skill_rate":"8.00%","main_skill":"活力療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/080.png"},
    {"id":"81","formatted_no":"081","name_cn":"小磁怪","name_en":"Magnemite","name_jp":"コイル","specialty":"技能","interval":"01:36:40","skill_rate":"6.40%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/081.png"},
    {"id":"82","formatted_no":"082","name_cn":"三合一磁怪","name_en":"Magneton","name_jp":"レアコイル","specialty":"技能","interval":"01:06:40","skill_rate":"6.30%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/082.png"},
    {"id":"83","formatted_no":"083","name_cn":"大蔥鴨","name_en":"Farfetch'd","name_jp":"カモネギ","specialty":"食材","interval":"00:50:00","skill_rate":"4.30%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/083.png"},
    {"id":"84","formatted_no":"084","name_cn":"嘟嘟","name_en":"Doduo","name_jp":"ドードー","specialty":"樹果","interval":"01:03:20","skill_rate":"2.00%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/084.png"},
    {"id":"85","formatted_no":"085","name_cn":"嘟嘟利","name_en":"Dodrio","name_jp":"ドードリオ","specialty":"樹果","interval":"00:38:20","skill_rate":"2.00%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/085.png"},
    {"id":"92","formatted_no":"092","name_cn":"鬼斯","name_en":"Gastly","name_jp":"ゴース","specialty":"食材","interval":"01:03:20","skill_rate":"1.50%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/092.png"},
    {"id":"93","formatted_no":"093","name_cn":"鬼斯通","name_en":"Haunter","name_jp":"ゴースト","specialty":"食材","interval":"00:50:00","skill_rate":"2.20%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/093.png"},
    {"id":"94","formatted_no":"094","name_cn":"耿鬼","name_en":"Gengar","name_jp":"ゲンガー","specialty":"食材","interval":"00:36:40","skill_rate":"2.40%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/094.png"},
    {"id":"95","formatted_no":"095","name_cn":"大岩蛇","name_en":"Onix","name_jp":"イワーク","specialty":"樹果","interval":"00:51:40","skill_rate":"2.30%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/095.png"},
    {"id":"104","formatted_no":"104","name_cn":"卡拉卡拉","name_en":"Cubone","name_jp":"カラカラ","specialty":"樹果","interval":"01:20:00","skill_rate":"4.40%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/104.png"},
    {"id":"105","formatted_no":"105","name_cn":"嘎啦嘎啦","name_en":"Marowak","name_jp":"ガラガラ","specialty":"樹果","interval":"00:55:00","skill_rate":"4.50%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/105.png"},
    {"id":"113","formatted_no":"113","name_cn":"吉利蛋","name_en":"Chansey","name_jp":"ラッキー","specialty":"食材","interval":"00:55:00","skill_rate":"2.30%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/113.png"},
    {"id":"115","formatted_no":"115","name_cn":"袋獸","name_en":"Kangaskhan","name_jp":"ガルーラ","specialty":"食材","interval":"00:44:10","skill_rate":"3.20%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/115.png"},
    {"id":"122","formatted_no":"122","name_cn":"魔牆人偶","name_en":"Mr. Mime","name_jp":"バリヤード","specialty":"食材","interval":"00:46:40","skill_rate":"3.90%","main_skill":"模仿","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/122.png"},
    {"id":"127","formatted_no":"127","name_cn":"凱羅斯","name_en":"Pinsir","name_jp":"カイロス","specialty":"食材","interval":"00:40:00","skill_rate":"3.10%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/127.png"},
    {"id":"132","formatted_no":"132","name_cn":"百變怪","name_en":"Ditto","name_jp":"メタモン","specialty":"食材","interval":"00:58:20","skill_rate":"3.60%","main_skill":"變身","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/132.png"},
    {"id":"133","formatted_no":"133","name_cn":"伊布","name_en":"Eevee","name_jp":"イーブイ","specialty":"技能","interval":"01:01:40","skill_rate":"5.50%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/133.png"},
    {"id":"9004","formatted_no":"9004","name_cn":"伊布（佳節）","name_en":"Eevee(Holiday)","name_jp":"イーブイ (ホリデー)","specialty":"樹果","interval":"00:51:40","skill_rate":"3.20%","main_skill":"夢之碎片獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/133-holiday.png"},
    {"id":"9005","formatted_no":"9005","name_cn":"伊布（萬聖節）","name_en":"Eevee(Halloween)","name_jp":"イーブイ (ハロウィン)","specialty":"技能","interval":"00:53:20","skill_rate":"4.60%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/133-halloween.png"},
    {"id":"134","formatted_no":"134","name_cn":"水伊布","name_en":"Vaporeon","name_jp":"シャワーズ","specialty":"技能","interval":"00:51:40","skill_rate":"6.10%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/134.png"},
    {"id":"135","formatted_no":"135","name_cn":"雷伊布","name_en":"Jolteon","name_jp":"サンダース","specialty":"技能","interval":"00:36:40","skill_rate":"3.90%","main_skill":"幫手支援S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/135.png"},
    {"id":"136","formatted_no":"136","name_cn":"火伊布","name_en":"Flareon","name_jp":"ブースター","specialty":"技能","interval":"00:45:00","skill_rate":"5.20%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/136.png"},
    {"id":"147","formatted_no":"147","name_cn":"迷你龍","name_en":"Dratini","name_jp":"ミニリュウ","specialty":"食材","interval":"01:23:20","skill_rate":"2.00%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/147.png"},
    {"id":"148","formatted_no":"148","name_cn":"哈克龍","name_en":"Dragonair","name_jp":"ハクリュー","specialty":"食材","interval":"01:03:20","skill_rate":"2.50%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/148.png"},
    {"id":"149","formatted_no":"149","name_cn":"快龍","name_en":"Dragonite","name_jp":"カイリュー","specialty":"食材","interval":"00:43:20","skill_rate":"2.60%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/149.png"},
    {"id":"150","formatted_no":"150","name_cn":"超夢","name_en":"Mewtwo","name_jp":"ミュウツー","specialty":"技能","interval":"00:38:20","skill_rate":"2.90%","main_skill":"精神擊破","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/150.png"},
    {"id":"151","formatted_no":"151","name_cn":"夢幻","name_en":"Mew","name_jp":"ミュウ","specialty":"全部","interval":"00:48:20","skill_rate":"4.00%","main_skill":"十項全能","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/151.png"},
    {"id":"152","formatted_no":"152","name_cn":"菊草葉","name_en":"Chikorita","name_jp":"チコリータ","specialty":"樹果","interval":"01:13:20","skill_rate":"3.90%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/152.png"},
    {"id":"153","formatted_no":"153","name_cn":"月桂葉","name_en":"Bayleef","name_jp":"ベイリーフ","specialty":"樹果","interval":"00:55:00","skill_rate":"3.80%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/153.png"},
    {"id":"154","formatted_no":"154","name_cn":"大竺葵","name_en":"Meganium","name_jp":"メガニウム","specialty":"樹果","interval":"00:46:40","skill_rate":"4.60%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/154.png"},
    {"id":"155","formatted_no":"155","name_cn":"火球鼠","name_en":"Cyndaquil","name_jp":"ヒノアラシ","specialty":"樹果","interval":"00:58:20","skill_rate":"2.10%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/155.png"},
    {"id":"156","formatted_no":"156","name_cn":"火岩鼠","name_en":"Quilava","name_jp":"マグマラシ","specialty":"樹果","interval":"00:50:00","skill_rate":"4.10%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/156.png"},
    {"id":"157","formatted_no":"157","name_cn":"火爆獸","name_en":"Typhlosion","name_jp":"バクフーン","specialty":"樹果","interval":"00:40:00","skill_rate":"3.90%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/157.png"},
    {"id":"158","formatted_no":"158","name_cn":"小鋸鱷","name_en":"Totodile","name_jp":"ワニノコ","specialty":"樹果","interval":"01:15:00","skill_rate":"2.20%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/158.png"},
    {"id":"159","formatted_no":"159","name_cn":"藍鱷","name_en":"Croconaw","name_jp":"アリゲイツ","specialty":"樹果","interval":"00:56:40","skill_rate":"5.20%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/159.png"},
    {"id":"160","formatted_no":"160","name_cn":"大力鱷","name_en":"Feraligatr","name_jp":"オーダイル","specialty":"樹果","interval":"00:46:40","skill_rate":"5.50%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/160.png"},
    {"id":"172","formatted_no":"172","name_cn":"皮丘","name_en":"Pichu","name_jp":"ピチュー","specialty":"樹果","interval":"01:11:40","skill_rate":"2.30%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/172.png"},
    {"id":"173","formatted_no":"173","name_cn":"皮寶寶","name_en":"Cleffa","name_jp":"ピィ","specialty":"樹果","interval":"01:33:20","skill_rate":"3.40%","main_skill":"揮指","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/173.png"},
    {"id":"174","formatted_no":"174","name_cn":"寶寶丁","name_en":"Igglybuff","name_jp":"ププリン","specialty":"技能","interval":"01:26:40","skill_rate":"3.80%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/174.png"},
    {"id":"175","formatted_no":"175","name_cn":"波克比","name_en":"Togepi","name_jp":"トゲピー","specialty":"技能","interval":"01:20:00","skill_rate":"4.90%","main_skill":"揮指","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/175.png"},
    {"id":"176","formatted_no":"176","name_cn":"波克基古","name_en":"Togetic","name_jp":"トゲチック","specialty":"技能","interval":"01:03:20","skill_rate":"5.60%","main_skill":"揮指","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/176.png"},
    {"id":"177","formatted_no":"177","name_cn":"天然雀","name_en":"Natu","name_jp":"ネイティ","specialty":"樹果","interval":"01:15:00","skill_rate":"1.60%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/177.png"},
    {"id":"178","formatted_no":"178","name_cn":"天然鳥","name_en":"Xatu","name_jp":"ネイティオ","specialty":"樹果","interval":"00:41:40","skill_rate":"2.50%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/178.png"},
    {"id":"179","formatted_no":"179","name_cn":"咩利羊","name_en":"Mareep","name_jp":"メリープ","specialty":"技能","interval":"01:16:40","skill_rate":"4.70%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/179.png"},
    {"id":"180","formatted_no":"180","name_cn":"茸茸羊","name_en":"Flaaffy","name_jp":"モココ","specialty":"技能","interval":"00:55:00","skill_rate":"4.60%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/180.png"},
    {"id":"181","formatted_no":"181","name_cn":"電龍","name_en":"Ampharos","name_jp":"デンリュウ","specialty":"技能","interval":"00:41:40","skill_rate":"4.70%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/181.png"},
    {"id":"185","formatted_no":"185","name_cn":"樹才怪","name_en":"Sudowoodo","name_jp":"ウソッキー","specialty":"技能","interval":"01:06:40","skill_rate":"7.20%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/185.png"},
    {"id":"194","formatted_no":"194","name_cn":"烏波","name_en":"Wooper","name_jp":"ウパー","specialty":"食材","interval":"01:38:20","skill_rate":"3.80%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/194.png"},
    {"id":"7054","formatted_no":"7054","name_cn":"烏波（帕底亞的樣子）","name_en":"Wooper(Paldean)","name_jp":"ウパー  (パルデアのすがた)","specialty":"食材","interval":"01:46:40","skill_rate":"5.60%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/194-paldeanwooper.png"},
    {"id":"195","formatted_no":"195","name_cn":"沼王","name_en":"Quagsire","name_jp":"ヌオー","specialty":"食材","interval":"00:56:40","skill_rate":"3.20%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/195.png"},
    {"id":"196","formatted_no":"196","name_cn":"太陽伊布","name_en":"Espeon","name_jp":"エーフィ","specialty":"技能","interval":"00:40:00","skill_rate":"4.40%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/196.png"},
    {"id":"197","formatted_no":"197","name_cn":"月亮伊布","name_en":"Umbreon","name_jp":"ブラッキー","specialty":"技能","interval":"00:53:20","skill_rate":"10.10%","main_skill":"月光","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/197.png"},
    {"id":"198","formatted_no":"198","name_cn":"黑暗鴉","name_en":"Murkrow","name_jp":"ヤミカラス","specialty":"技能","interval":"01:00:00","skill_rate":"6.20%","main_skill":"超幸運","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/198.png"},
    {"id":"199","formatted_no":"199","name_cn":"呆呆王","name_en":"Slowking","name_jp":"ヤドキング","specialty":"技能","interval":"00:56:40","skill_rate":"8.70%","main_skill":"活力療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/199.png"},
    {"id":"200","formatted_no":"200","name_cn":"夢妖","name_en":"Misdreavus","name_jp":"ムウマ","specialty":"技能","interval":"00:46:40","skill_rate":"4.70%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/200.png"},
    {"id":"202","formatted_no":"202","name_cn":"果然翁","name_en":"Wobbuffet","name_jp":"ソーナンス","specialty":"技能","interval":"00:58:20","skill_rate":"8.20%","main_skill":"活力療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/202.png"},
    {"id":"208","formatted_no":"208","name_cn":"大鋼蛇","name_en":"Steelix","name_jp":"ハガネール","specialty":"樹果","interval":"00:50:00","skill_rate":"3.20%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/208.png"},
    {"id":"213","formatted_no":"213","name_cn":"壺壺","name_en":"Shuckle","name_jp":"ツボツボ","specialty":"技能","interval":"01:00:00","skill_rate":"5.90%","main_skill":"樹果汁","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/213.png"},
    {"id":"214","formatted_no":"214","name_cn":"赫拉克羅斯","name_en":"Heracross","name_jp":"ヘラクロス","specialty":"技能","interval":"00:38:20","skill_rate":"4.70%","main_skill":"健美","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/214.png"},
    {"id":"215","formatted_no":"215","name_cn":"狃拉","name_en":"Sneasel","name_jp":"ニューラ","specialty":"樹果","interval":"00:53:20","skill_rate":"1.90%","main_skill":"料理成功S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/215.png"},
    {"id":"225","formatted_no":"225","name_cn":"信使鳥","name_en":"Delibird","name_jp":"デリバード","specialty":"食材","interval":"00:41:40","skill_rate":"3.00%","main_skill":"禮物","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/225.png"},
    {"id":"228","formatted_no":"228","name_cn":"戴魯比","name_en":"Houndour","name_jp":"デルビル","specialty":"樹果","interval":"01:21:40","skill_rate":"3.70%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/228.png"},
    {"id":"229","formatted_no":"229","name_cn":"黑魯加","name_en":"Houndoom","name_jp":"ヘルガー","specialty":"樹果","interval":"00:55:00","skill_rate":"4.00%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/229.png"},
    {"id":"242","formatted_no":"242","name_cn":"幸福蛋","name_en":"Blissey","name_jp":"ハピナス","specialty":"食材","interval":"00:51:40","skill_rate":"2.30%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/242.png"},
    {"id":"243","formatted_no":"243","name_cn":"雷公","name_en":"Raikou","name_jp":"ライコウ","specialty":"技能","interval":"00:35:00","skill_rate":"1.90%","main_skill":"幫手加速（電）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/243.png"},
    {"id":"244","formatted_no":"244","name_cn":"炎帝","name_en":"Entei","name_jp":"エンテイ","specialty":"技能","interval":"00:40:00","skill_rate":"2.30%","main_skill":"幫手加速（火）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/244.png"},
    {"id":"245","formatted_no":"245","name_cn":"水君","name_en":"Suicune","name_jp":"スイクン","specialty":"技能","interval":"00:45:00","skill_rate":"2.60%","main_skill":"幫手加速（水）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/245.png"},
    {"id":"246","formatted_no":"246","name_cn":"幼基拉斯","name_en":"Larvitar","name_jp":"ヨーギラス","specialty":"食材","interval":"01:20:00","skill_rate":"4.10%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/246.png"},
    {"id":"247","formatted_no":"247","name_cn":"沙基拉斯","name_en":"Pupitar","name_jp":"サナギラス","specialty":"食材","interval":"01:00:00","skill_rate":"4.50%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/247.png"},
    {"id":"248","formatted_no":"248","name_cn":"班基拉斯","name_en":"Tyranitar","name_jp":"バンギラス","specialty":"食材","interval":"00:45:00","skill_rate":"5.20%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/248.png"},
    {"id":"252","formatted_no":"252","name_cn":"木守宮","name_en":"Treecko","name_jp":"キモリ","specialty":"技能","interval":"01:15:00","skill_rate":"3.50%","main_skill":"樹果遽增","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/252.png"},
    {"id":"253","formatted_no":"253","name_cn":"森林蜥蜴","name_en":"Grovyle","name_jp":"ジュプトル","specialty":"技能","interval":"00:55:00","skill_rate":"3.50%","main_skill":"樹果遽增","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/253.png"},
    {"id":"254","formatted_no":"254","name_cn":"蜥蜴王","name_en":"Sceptile","name_jp":"ジュカイン","specialty":"技能","interval":"00:38:20","skill_rate":"3.00%","main_skill":"樹果遽增","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/254.png"},
    {"id":"255","formatted_no":"255","name_cn":"火稚雞","name_en":"Torchic","name_jp":"アチャモ","specialty":"樹果","interval":"01:11:40","skill_rate":"4.40%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/255.png"},
    {"id":"256","formatted_no":"256","name_cn":"力壯雞","name_en":"Combusken","name_jp":"ワカシャモ","specialty":"樹果","interval":"00:56:40","skill_rate":"5.20%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/256.png"},
    {"id":"257","formatted_no":"257","name_cn":"火焰雞","name_en":"Blaziken","name_jp":"バシャーモ","specialty":"樹果","interval":"00:43:20","skill_rate":"4.90%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/257.png"},
    {"id":"258","formatted_no":"258","name_cn":"水躍魚","name_en":"Mudkip","name_jp":"ミズゴロウ","specialty":"樹果","interval":"01:18:20","skill_rate":"2.40%","main_skill":"料理成功S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/258.png"},
    {"id":"259","formatted_no":"259","name_cn":"沼躍魚","name_en":"Marshtomp","name_jp":"ヌマクロー","specialty":"樹果","interval":"00:58:20","skill_rate":"2.70%","main_skill":"料理成功S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/259.png"},
    {"id":"260","formatted_no":"260","name_cn":"巨沼怪","name_en":"Swampert","name_jp":"ラグラージ","specialty":"樹果","interval":"00:46:40","skill_rate":"3.40%","main_skill":"料理成功S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/260.png"},
    {"id":"280","formatted_no":"280","name_cn":"拉魯拉絲","name_en":"Ralts","name_jp":"ラルトス","specialty":"技能","interval":"01:20:00","skill_rate":"4.30%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/280.png"},
    {"id":"281","formatted_no":"281","name_cn":"奇魯莉安","name_en":"Kirlia","name_jp":"キルリア","specialty":"技能","interval":"00:58:20","skill_rate":"4.30%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/281.png"},
    {"id":"282","formatted_no":"282","name_cn":"沙奈朵","name_en":"Gardevoir","name_jp":"サーナイト","specialty":"技能","interval":"00:40:00","skill_rate":"4.20%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/282.png"},
    {"id":"287","formatted_no":"287","name_cn":"懶人獺","name_en":"Slakoth","name_jp":"ナマケロ","specialty":"樹果","interval":"01:21:40","skill_rate":"1.90%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/287.png"},
    {"id":"288","formatted_no":"288","name_cn":"過動猿","name_en":"Vigoroth","name_jp":"ヤルキモノ","specialty":"樹果","interval":"00:53:20","skill_rate":"1.50%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/288.png"},
    {"id":"289","formatted_no":"289","name_cn":"請假王","name_en":"Slaking","name_jp":"ケッキング","specialty":"樹果","interval":"01:00:00","skill_rate":"6.70%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/289.png"},
    {"id":"302","formatted_no":"302","name_cn":"勾魂眼","name_en":"Sableye","name_jp":"ヤミラミ","specialty":"技能","interval":"01:00:00","skill_rate":"6.80%","main_skill":"夢之碎片獲取S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/302.png"},
    {"id":"303","formatted_no":"303","name_cn":"大嘴娃","name_en":"Mawile","name_jp":"クチート","specialty":"食材","interval":"00:53:20","skill_rate":"3.80%","main_skill":"怪力鉗","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/303.png"},
    {"id":"304","formatted_no":"304","name_cn":"可可多拉","name_en":"Aron","name_jp":"ココドラ","specialty":"食材","interval":"01:35:00","skill_rate":"4.60%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/304.png"},
    {"id":"305","formatted_no":"305","name_cn":"可多拉","name_en":"Lairon","name_jp":"コドラ","specialty":"食材","interval":"01:10:00","skill_rate":"4.80%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/305.png"},
    {"id":"306","formatted_no":"306","name_cn":"波士可多拉","name_en":"Aggron","name_jp":"ボスゴドラ","specialty":"食材","interval":"00:50:00","skill_rate":"5.20%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/306.png"},
    {"id":"311","formatted_no":"311","name_cn":"正電拍拍","name_en":"Plusle","name_jp":"プラスル","specialty":"技能","interval":"00:40:00","skill_rate":"4.90%","main_skill":"正電","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/311.png"},
    {"id":"312","formatted_no":"312","name_cn":"負電拍拍","name_en":"Minun","name_jp":"マイナン","specialty":"技能","interval":"00:40:00","skill_rate":"4.90%","main_skill":"負電","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/312.png"},
    {"id":"316","formatted_no":"316","name_cn":"溶食獸","name_en":"Gulpin","name_jp":"ゴクリン","specialty":"技能","interval":"01:38:20","skill_rate":"6.30%","main_skill":"夢之碎片獲取S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/316.png"},
    {"id":"317","formatted_no":"317","name_cn":"吞食獸","name_en":"Swalot","name_jp":"マルノーム","specialty":"技能","interval":"00:58:20","skill_rate":"7.00%","main_skill":"夢之碎片獲取S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/317.png"},
    {"id":"328","formatted_no":"328","name_cn":"大顎蟻","name_en":"Trapinch","name_jp":"ナックラー","specialty":"食材","interval":"01:23:20","skill_rate":"3.10%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/328.png"},
    {"id":"329","formatted_no":"329","name_cn":"超音波幼蟲","name_en":"Vibrava","name_jp":"ビブラーバ","specialty":"食材","interval":"01:01:40","skill_rate":"3.40%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/329.png"},
    {"id":"330","formatted_no":"330","name_cn":"沙漠蜻蜓","name_en":"Flygon","name_jp":"フライゴン","specialty":"食材","interval":"00:45:00","skill_rate":"3.90%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/330.png"},
    {"id":"333","formatted_no":"333","name_cn":"青綿鳥","name_en":"Swablu","name_jp":"チルット","specialty":"樹果","interval":"01:10:00","skill_rate":"3.20%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/333.png"},
    {"id":"334","formatted_no":"334","name_cn":"七夕青鳥","name_en":"Altaria","name_jp":"チルタリス","specialty":"樹果","interval":"00:58:20","skill_rate":"6.10%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/334.png"},
    {"id":"353","formatted_no":"353","name_cn":"怨影娃娃","name_en":"Shuppet","name_jp":"カゲボウズ","specialty":"樹果","interval":"01:05:00","skill_rate":"2.60%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/353.png"},
    {"id":"354","formatted_no":"354","name_cn":"詛咒娃娃","name_en":"Banette","name_jp":"ジュペッタ","specialty":"樹果","interval":"00:43:20","skill_rate":"3.30%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/354.png"},
    {"id":"359","formatted_no":"359","name_cn":"阿勃梭魯","name_en":"Absol","name_jp":"アブソル","specialty":"食材","interval":"00:49:10","skill_rate":"3.80%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/359.png"},
    {"id":"360","formatted_no":"360","name_cn":"小果然","name_en":"Wynaut","name_jp":"ソーナノ","specialty":"技能","interval":"01:36:40","skill_rate":"7.40%","main_skill":"活力療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/360.png"},
    {"id":"363","formatted_no":"363","name_cn":"海豹球","name_en":"Spheal","name_jp":"タマザラシ","specialty":"樹果","interval":"01:33:20","skill_rate":"2.30%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/363.png"},
    {"id":"9006","formatted_no":"9006","name_cn":"海豹球（佳節）","name_en":"Spheal(Holiday)","name_jp":"タマザラシ (ホリデー)","specialty":"技能","interval":"00:55:00","skill_rate":"5.00%","main_skill":"料理成功S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/363-holiday.png"},
    {"id":"364","formatted_no":"364","name_cn":"海魔獅","name_en":"Sealeo","name_jp":"トドグラー","specialty":"樹果","interval":"01:06:40","skill_rate":"2.10%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/364.png"},
    {"id":"365","formatted_no":"365","name_cn":"帝牙海獅","name_en":"Walrein","name_jp":"トドゼルガ","specialty":"樹果","interval":"00:50:00","skill_rate":"2.20%","main_skill":"食材獲取S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/365.png"},
    {"id":"371","formatted_no":"371","name_cn":"寶貝龍","name_en":"Bagon","name_jp":"タツベイ","specialty":"樹果","interval":"01:28:20","skill_rate":"2.70%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/371.png"},
    {"id":"372","formatted_no":"372","name_cn":"甲殼龍","name_en":"Shelgon","name_jp":"コモルー","specialty":"樹果","interval":"01:03:20","skill_rate":"2.70%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/372.png"},
    {"id":"373","formatted_no":"373","name_cn":"暴飛龍","name_en":"Salamence","name_jp":"ボーマンダ","specialty":"樹果","interval":"00:46:40","skill_rate":"3.40%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/373.png"},
    {"id":"380","formatted_no":"380","name_cn":"拉帝亞斯","name_en":"Latias","name_jp":"ラティアス","specialty":"技能","interval":"00:46:40","skill_rate":"4.90%","main_skill":"治癒波動","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/380.png"},
    {"id":"381","formatted_no":"381","name_cn":"拉帝歐斯","name_en":"Latios","name_jp":"ラティオス","specialty":"技能","interval":"00:46:40","skill_rate":"3.00%","main_skill":"流星群","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/381.png"},
    {"id":"387","formatted_no":"387","name_cn":"草苗龜","name_en":"Turtwig","name_jp":"ナエトル","specialty":"技能","interval":"01:15:00","skill_rate":"4.10%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/387.png"},
    {"id":"388","formatted_no":"388","name_cn":"樹林龜","name_en":"Grotle","name_jp":"ハヤシガメ","specialty":"技能","interval":"01:01:40","skill_rate":"4.60%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/388.png"},
    {"id":"389","formatted_no":"389","name_cn":"土台龜","name_en":"Torterra","name_jp":"ドダイトス","specialty":"技能","interval":"00:48:20","skill_rate":"4.80%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/389.png"},
    {"id":"390","formatted_no":"390","name_cn":"小火焰猴","name_en":"Chimchar","name_jp":"ヒコザル","specialty":"技能","interval":"01:08:20","skill_rate":"3.30%","main_skill":"樹果遽增","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/390.png"},
    {"id":"391","formatted_no":"391","name_cn":"猛火猴","name_en":"Monferno","name_jp":"モウカザル","specialty":"技能","interval":"00:51:40","skill_rate":"3.30%","main_skill":"樹果遽增","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/391.png"},
    {"id":"392","formatted_no":"392","name_cn":"烈焰猴","name_en":"Infernape","name_jp":"ゴウカザル","specialty":"技能","interval":"00:40:00","skill_rate":"3.30%","main_skill":"樹果遽增","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/392.png"},
    {"id":"393","formatted_no":"393","name_cn":"波加曼","name_en":"Piplup","name_jp":"ポッチャマ","specialty":"樹果","interval":"01:15:00","skill_rate":"2.60%","main_skill":"幫手支援S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/393.png"},
    {"id":"394","formatted_no":"394","name_cn":"波皇子","name_en":"Prinplup","name_jp":"ポッタイシ","specialty":"樹果","interval":"01:01:40","skill_rate":"3.50%","main_skill":"幫手支援S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/394.png"},
    {"id":"395","formatted_no":"395","name_cn":"帝王拿波","name_en":"Empoleon","name_jp":"エンペルト","specialty":"樹果","interval":"00:53:20","skill_rate":"3.80%","main_skill":"幫手支援S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/395.png"},
    {"id":"403","formatted_no":"403","name_cn":"小貓怪","name_en":"Shinx","name_jp":"コリンク","specialty":"食材","interval":"01:13:20","skill_rate":"1.80%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/403.png"},
    {"id":"404","formatted_no":"404","name_cn":"勒克貓","name_en":"Luxio","name_jp":"ルクシオ","specialty":"食材","interval":"00:53:20","skill_rate":"1.80%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/404.png"},
    {"id":"405","formatted_no":"405","name_cn":"倫琴貓","name_en":"Luxray","name_jp":"レントラー","specialty":"食材","interval":"00:40:00","skill_rate":"2.30%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/405.png"},
    {"id":"425","formatted_no":"425","name_cn":"飄飄球","name_en":"Drifloon","name_jp":"フワンテ","specialty":"技能","interval":"01:20:00","skill_rate":"7.10%","main_skill":"蓄力","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/425.png"},
    {"id":"426","formatted_no":"426","name_cn":"隨風球","name_en":"Drifblim","name_jp":"フワライド","specialty":"技能","interval":"00:41:40","skill_rate":"6.30%","main_skill":"蓄力","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/426.png"},
    {"id":"429","formatted_no":"429","name_cn":"夢妖魔","name_en":"Mismagius","name_jp":"ムウマージ","specialty":"技能","interval":"00:40:00","skill_rate":"3.60%","main_skill":"魔法火焰","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/429.png"},
    {"id":"430","formatted_no":"430","name_cn":"烏鴉頭頭","name_en":"Honchkrow","name_jp":"ドンカラス","specialty":"技能","interval":"00:53:20","skill_rate":"6.70%","main_skill":"超幸運","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/430.png"},
    {"id":"438","formatted_no":"438","name_cn":"盆才怪","name_en":"Bonsly","name_jp":"ウソハチ","specialty":"技能","interval":"01:45:00","skill_rate":"6.10%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/438.png"},
    {"id":"439","formatted_no":"439","name_cn":"魔尼尼","name_en":"Mime Jr.","name_jp":"マネネ","specialty":"食材","interval":"01:11:40","skill_rate":"3.20%","main_skill":"模仿","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/439.png"},
    {"id":"440","formatted_no":"440","name_cn":"小福蛋","name_en":"Happiny","name_jp":"ピンプク","specialty":"食材","interval":"01:30:00","skill_rate":"1.30%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/440.png"},
    {"id":"442","formatted_no":"442","name_cn":"花岩怪","name_en":"Spiritomb","name_jp":"ミカルゲ","specialty":"食材","interval":"00:58:20","skill_rate":"3.60%","main_skill":"幫手支援S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/442.png"},
    {"id":"447","formatted_no":"447","name_cn":"利歐路","name_en":"Riolu","name_jp":"リオル","specialty":"技能","interval":"01:10:00","skill_rate":"3.80%","main_skill":"夢之碎片獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/447.png"},
    {"id":"9008","formatted_no":"9008","name_cn":"利歐路（佳節）","name_en":"Riolu(Holiday)","name_jp":"リオル (ホリデー)","specialty":"技能","interval":"00:48:20","skill_rate":"4.50%","main_skill":"幫手照應S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/447-holiday.png"},
    {"id":"448","formatted_no":"448","name_cn":"路卡利歐","name_en":"Lucario","name_jp":"ルカリオ","specialty":"技能","interval":"00:43:20","skill_rate":"5.10%","main_skill":"波導彈","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/448.png"},
    {"id":"453","formatted_no":"453","name_cn":"不良蛙","name_en":"Croagunk","name_jp":"グレッグル","specialty":"食材","interval":"01:33:20","skill_rate":"4.20%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/453.png"},
    {"id":"454","formatted_no":"454","name_cn":"毒骷蛙","name_en":"Toxicroak","name_jp":"ドクロッグ","specialty":"食材","interval":"00:56:40","skill_rate":"4.30%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/454.png"},
    {"id":"459","formatted_no":"459","name_cn":"雪笠怪","name_en":"Snover","name_jp":"ユキカブリ","specialty":"食材","interval":"01:33:20","skill_rate":"4.40%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/459.png"},
    {"id":"460","formatted_no":"460","name_cn":"暴雪王","name_en":"Abomasnow","name_jp":"ユキノオー","specialty":"食材","interval":"00:50:00","skill_rate":"4.40%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/460.png"},
    {"id":"461","formatted_no":"461","name_cn":"瑪狃拉","name_en":"Weavile","name_jp":"マニューラ","specialty":"樹果","interval":"00:45:00","skill_rate":"1.80%","main_skill":"料理成功S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/461.png"},
    {"id":"462","formatted_no":"462","name_cn":"自爆磁怪","name_en":"Magnezone","name_jp":"ジバコイル","specialty":"技能","interval":"00:51:40","skill_rate":"6.20%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/462.png"},
    {"id":"468","formatted_no":"468","name_cn":"波克基斯","name_en":"Togekiss","name_jp":"トゲキッス","specialty":"技能","interval":"00:43:20","skill_rate":"5.30%","main_skill":"揮指","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/468.png"},
    {"id":"470","formatted_no":"470","name_cn":"葉伊布","name_en":"Leafeon","name_jp":"リーフィア","specialty":"技能","interval":"00:50:00","skill_rate":"6.90%","main_skill":"活力療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/470.png"},
    {"id":"471","formatted_no":"471","name_cn":"冰伊布","name_en":"Glaceon","name_jp":"グレイシア","specialty":"技能","interval":"00:53:20","skill_rate":"6.30%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/471.png"},
    {"id":"475","formatted_no":"475","name_cn":"艾路雷朵","name_en":"Gallade","name_jp":"エルレイド","specialty":"技能","interval":"00:40:00","skill_rate":"5.40%","main_skill":"幫手支援S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/475.png"},
    {"id":"488","formatted_no":"488","name_cn":"克雷色利亞","name_en":"Cresselia","name_jp":"クレセリア","specialty":"技能","interval":"00:38:20","skill_rate":"4.10%","main_skill":"新月祈禱","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/488.png"},
    {"id":"491","formatted_no":"491","name_cn":"達克萊伊","name_en":"Darkrai","name_jp":"ダークライ","specialty":"全部","interval":"00:48:20","skill_rate":"2.30%","main_skill":"夢魘","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/491.png"},
    {"id":"517","formatted_no":"517","name_cn":"食夢夢","name_en":"Munna","name_jp":"ムンナ","specialty":"樹果","interval":"01:35:00","skill_rate":"4.30%","main_skill":"夢之碎片獲取S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/517.png"},
    {"id":"518","formatted_no":"518","name_cn":"夢夢蝕","name_en":"Musharna","name_jp":"ムシャーナ","specialty":"樹果","interval":"00:46:40","skill_rate":"4.10%","main_skill":"夢之碎片獲取S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/518.png"},
    {"id":"546","formatted_no":"546","name_cn":"木棉球","name_en":"Cottonee","name_jp":"モンメン","specialty":"食材","interval":"01:16:40","skill_rate":"3.50%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/546.png"},
    {"id":"547","formatted_no":"547","name_cn":"風妖精","name_en":"Whimsicott","name_jp":"エルフーン","specialty":"食材","interval":"00:40:00","skill_rate":"3.80%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/547.png"},
    {"id":"557","formatted_no":"557","name_cn":"石居蟹","name_en":"Dwebble","name_jp":"イシズマイ","specialty":"技能","interval":"01:11:40","skill_rate":"5.40%","main_skill":"食材精選S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/557.png"},
    {"id":"558","formatted_no":"558","name_cn":"岩殿居蟹","name_en":"Crustle","name_jp":"イワパレス","specialty":"技能","interval":"00:53:20","skill_rate":"6.40%","main_skill":"食材精選S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/558.png"},
    {"id":"590","formatted_no":"590","name_cn":"哎呀球菇","name_en":"Foongus","name_jp":"タマゲタケ","specialty":"食材","interval":"01:35:00","skill_rate":"3.50%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/590.png"},
    {"id":"591","formatted_no":"591","name_cn":"敗露球菇","name_en":"Amoonguss","name_jp":"モロバレル","specialty":"食材","interval":"00:58:20","skill_rate":"4.70%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/591.png"},
    {"id":"627","formatted_no":"627","name_cn":"毛頭小鷹","name_en":"Rufflet","name_jp":"ワシボン","specialty":"技能","interval":"01:03:20","skill_rate":"3.10%","main_skill":"樹果遽增","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/627.png"},
    {"id":"628","formatted_no":"628","name_cn":"勇士雄鷹","name_en":"Braviary","name_jp":"ウォーグル","specialty":"技能","interval":"00:40:00","skill_rate":"3.50%","main_skill":"樹果遽增","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/628.png"},
    {"id":"696","formatted_no":"696","name_cn":"寶寶暴龍","name_en":"Tyrunt","name_jp":"チゴラス","specialty":"樹果","interval":"01:26:40","skill_rate":"2.40%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/696.png"},
    {"id":"697","formatted_no":"697","name_cn":"怪顎龍","name_en":"Tyrantrum","name_jp":"ガチゴラス","specialty":"樹果","interval":"00:46:40","skill_rate":"2.90%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/697.png"},
    {"id":"700","formatted_no":"700","name_cn":"仙子伊布","name_en":"Sylveon","name_jp":"ニンフィア","specialty":"技能","interval":"00:43:20","skill_rate":"4.00%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/700.png"},
    {"id":"701","formatted_no":"701","name_cn":"摔角鷹人","name_en":"Hawlucha","name_jp":"ルチャブル","specialty":"技能","interval":"00:40:00","skill_rate":"5.20%","main_skill":"食材精選S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/701.png"},
    {"id":"702","formatted_no":"702","name_cn":"咚咚鼠","name_en":"Dedenne","name_jp":"デデンネ","specialty":"技能","interval":"00:41:40","skill_rate":"4.50%","main_skill":"料理成功S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/702.png"},
    {"id":"710","formatted_no":"710","name_cn":"南瓜精 (小顆種)","name_en":"Pumpkaboo(Small)","name_jp":"バケッチャ (こだましゅ)","specialty":"食材","interval":"01:28:20","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/710.png"},
    {"id":"710","formatted_no":"710","name_cn":"南瓜精 (中顆種)","name_en":"Pumpkaboo(Medium)","name_jp":"バケッチャ (ちゅうだましゅ)","specialty":"食材","interval":"01:30:00","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/710.png"},
    {"id":"710","formatted_no":"710","name_cn":"南瓜精 (大顆種)","name_en":"Pumpkaboo(Large)","name_jp":"バケッチャ (おおだましゅ)","specialty":"食材","interval":"01:31:40","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/710.png"},
    {"id":"710","formatted_no":"710","name_cn":"南瓜精 (巨顆種)","name_en":"Pumpkaboo(Jumbo)","name_jp":"バケッチャ (ギガだましゅ)","specialty":"食材","interval":"01:33:20","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/710.png"},
    {"id":"711","formatted_no":"711","name_cn":"南瓜怪人 (小顆種)","name_en":"Gourgeist(Small)","name_jp":"パンプジン (こだましゅ)","specialty":"食材","interval":"00:51:40","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/711.png"},
    {"id":"711","formatted_no":"711","name_cn":"南瓜怪人 (中顆種)","name_en":"Gourgeist(Medium)","name_jp":"パンプジン (ちゅうだましゅ)","specialty":"食材","interval":"00:53:20","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/711.png"},
    {"id":"711","formatted_no":"711","name_cn":"南瓜怪人 (大顆種)","name_en":"Gourgeist(Large)","name_jp":"パンプジン (おおだましゅ)","specialty":"食材","interval":"00:55:00","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/711.png"},
    {"id":"711","formatted_no":"711","name_cn":"南瓜怪人 (巨顆種)","name_en":"Gourgeist(Jumbo)","name_jp":"パンプジン (ギガだましゅ)","specialty":"食材","interval":"00:56:40","skill_rate":"4.90%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/711.png"},
    {"id":"714","formatted_no":"714","name_cn":"嗡蝠","name_en":"Noibat","name_jp":"オンバット","specialty":"技能","interval":"01:25:00","skill_rate":"4.80%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/714.png"},
    {"id":"715","formatted_no":"715","name_cn":"音波龍","name_en":"Noivern","name_jp":"オンバーン","specialty":"技能","interval":"00:45:00","skill_rate":"4.80%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/715.png"},
    {"id":"736","formatted_no":"736","name_cn":"強顎雞母蟲","name_en":"Grubbin","name_jp":"アゴジムシ","specialty":"食材","interval":"01:16:40","skill_rate":"2.90%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/736.png"},
    {"id":"737","formatted_no":"737","name_cn":"蟲電寶","name_en":"Charjabug","name_jp":"デンヂムシ","specialty":"食材","interval":"00:55:00","skill_rate":"2.80%","main_skill":"能量填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/737.png"},
    {"id":"738","formatted_no":"738","name_cn":"鍬農炮蟲","name_en":"Vikavolt","name_jp":"クワガノン","specialty":"食材","interval":"00:46:40","skill_rate":"5.10%","main_skill":"能量填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/738.png"},
    {"id":"742","formatted_no":"742","name_cn":"萌虻","name_en":"Cutiefly","name_jp":"アブリー","specialty":"食材","interval":"01:15:00","skill_rate":"1.90%","main_skill":"食材精選S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/742.png"},
    {"id":"743","formatted_no":"743","name_cn":"蝶結萌虻","name_en":"Ribombee","name_jp":"アブリボン","specialty":"食材","interval":"00:38:20","skill_rate":"2.50%","main_skill":"食材精選S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/743.png"},
    {"id":"759","formatted_no":"759","name_cn":"童偶熊","name_en":"Stufful","name_jp":"ヌイコグマ","specialty":"食材","interval":"01:08:20","skill_rate":"1.10%","main_skill":"能量填充S（隨機）","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/759.png"},
    {"id":"760","formatted_no":"760","name_cn":"穿著熊","name_en":"Bewear","name_jp":"キテルグマ","specialty":"食材","interval":"00:46:40","skill_rate":"1.30%","main_skill":"能量填充S（隨機）","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/760.png"},
    {"id":"764","formatted_no":"764","name_cn":"花療環環","name_en":"Comfey","name_jp":"キュワワー","specialty":"食材","interval":"00:41:40","skill_rate":"3.50%","main_skill":"活力療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/764.png"},
    {"id":"777","formatted_no":"777","name_cn":"托戈德瑪爾","name_en":"Togedemaru","name_jp":"トゲデマル","specialty":"技能","interval":"00:45:00","skill_rate":"5.40%","main_skill":"蹭蹭臉頰","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/777.png"},
    {"id":"778","formatted_no":"778","name_cn":"謎擬Ｑ","name_en":"Mimikyu","name_jp":"ミミッキュ","specialty":"技能","interval":"00:41:40","skill_rate":"3.50%","main_skill":"畫皮","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/778.png"},
    {"id":"780","formatted_no":"780","name_cn":"老翁龍","name_en":"Drampa","name_jp":"ジジーロン","specialty":"食材","interval":"00:58:20","skill_rate":"4.60%","main_skill":"料理成功S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/780.png"},
    {"id":"845","formatted_no":"845","name_cn":"古月鳥","name_en":"Cramorant","name_jp":"ウッウ","specialty":"食材","interval":"00:45:00","skill_rate":"3.90%","main_skill":"料理成功S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/845.png"},
    {"id":"848","formatted_no":"848","name_cn":"毒電嬰","name_en":"Toxel","name_jp":"エレズン","specialty":"技能","interval":"01:33:20","skill_rate":"4.80%","main_skill":"食材獲取S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/848.png"},
    {"id":"849","formatted_no":"849","name_cn":"顫弦蠑螈（高調的樣子）","name_en":"Toxtricity(Amped)","name_jp":"ストリンダー (ハイなすがた)","specialty":"技能","interval":"00:51:40","skill_rate":"6.40%","main_skill":"正電","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/849.png"},
    {"id":"8001","formatted_no":"8001","name_cn":"顫弦蠑螈（低調的樣子）","name_en":"Toxtricity(Low Key)","name_jp":"ストリンダー (ローなすがた)","specialty":"技能","interval":"00:51:40","skill_rate":"6.40%","main_skill":"負電","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/849-toxtricitylowkeyform.png"},
    {"id":"872","formatted_no":"872","name_cn":"雪吞蟲","name_en":"Snom","name_jp":"ユキハミ","specialty":"技能","interval":"01:36:40","skill_rate":"4.60%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/872.png"},
    {"id":"873","formatted_no":"873","name_cn":"雪絨蛾","name_en":"Frosmoth","name_jp":"モスノウ","specialty":"技能","interval":"00:51:40","skill_rate":"5.10%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/873.png"},
    {"id":"906","formatted_no":"906","name_cn":"新葉喵","name_en":"Sprigatito","name_jp":"ニャオハ","specialty":"食材","interval":"01:16:40","skill_rate":"2.30%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/906.png"},
    {"id":"907","formatted_no":"907","name_cn":"蒂蕾喵","name_en":"Floragato","name_jp":"ニャローテ","specialty":"食材","interval":"00:58:20","skill_rate":"2.30%","main_skill":"料理強化S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/907.png"},
    {"id":"908","formatted_no":"908","name_cn":"魔幻假面喵","name_en":"Meowscarada","name_jp":"マスカーニャ","specialty":"食材","interval":"00:43:20","skill_rate":"2.20%","main_skill":"料理強化S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/908.png"},
    {"id":"909","formatted_no":"909","name_cn":"呆火鱷","name_en":"Fuecoco","name_jp":"ホゲータ","specialty":"食材","interval":"01:10:00","skill_rate":"5.30%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/909.png"},
    {"id":"910","formatted_no":"910","name_cn":"炙燙鱷","name_en":"Crocalor","name_jp":"アチゲータ","specialty":"食材","interval":"00:51:40","skill_rate":"5.00%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/910.png"},
    {"id":"911","formatted_no":"911","name_cn":"骨紋巨聲鱷","name_en":"Skeledirge","name_jp":"ラウドボーン","specialty":"食材","interval":"00:45:00","skill_rate":"6.20%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/911.png"},
    {"id":"912","formatted_no":"912","name_cn":"潤水鴨","name_en":"Quaxly","name_jp":"クワッス","specialty":"食材","interval":"01:20:00","skill_rate":"2.80%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/912.png"},
    {"id":"913","formatted_no":"913","name_cn":"湧躍鴨","name_en":"Quaxwell","name_jp":"ウェルカモ","specialty":"食材","interval":"01:00:00","skill_rate":"2.70%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/913.png"},
    {"id":"914","formatted_no":"914","name_cn":"狂歡浪舞鴨","name_en":"Quaquaval","name_jp":"ウェーニバル","specialty":"食材","interval":"00:43:20","skill_rate":"2.40%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/914.png"},
    {"id":"921","formatted_no":"921","name_cn":"布撥","name_en":"Pawmi","name_jp":"パモ","specialty":"技能","interval":"01:16:40","skill_rate":"3.60%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/921.png"},
    {"id":"922","formatted_no":"922","name_cn":"布土撥","name_en":"Pawmo","name_jp":"パモット","specialty":"技能","interval":"00:55:00","skill_rate":"3.60%","main_skill":"活力全體療癒S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/922.png"},
    {"id":"923","formatted_no":"923","name_cn":"巴布土撥","name_en":"Pawmot","name_jp":"パーモット","specialty":"技能","interval":"00:40:00","skill_rate":"3.90%","main_skill":"活力全體療癒S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/923.png"},
    {"id":"957","formatted_no":"957","name_cn":"小鍛匠","name_en":"Tinkatink","name_jp":"カヌチャン","specialty":"樹果","interval":"01:15:00","skill_rate":"1.60%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/957.png"},
    {"id":"958","formatted_no":"958","name_cn":"巧鍛匠","name_en":"Tinkatuff","name_jp":"ナカヌチャン","specialty":"樹果","interval":"00:55:00","skill_rate":"1.80%","main_skill":"能量填充M","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/958.png"},
    {"id":"959","formatted_no":"959","name_cn":"巨鍛匠","name_en":"Tinkaton","name_jp":"デカヌチャン","specialty":"樹果","interval":"00:40:00","skill_rate":"2.00%","main_skill":"能量填充M","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/959.png"},
    {"id":"974","formatted_no":"974","name_cn":"走鯨","name_en":"Cetoddle","name_jp":"アルクジラ","specialty":"食材","interval":"01:25:00","skill_rate":"4.20%","main_skill":"活力填充S","is_final":"","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/974.png"},
    {"id":"975","formatted_no":"975","name_cn":"浩大鯨","name_en":"Cetitan","name_jp":"ハルクジラ","specialty":"食材","interval":"00:46:40","skill_rate":"4.20%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/975.png"},
    {"id":"980","formatted_no":"980","name_cn":"土王","name_en":"Clodsire","name_jp":"ドオー","specialty":"食材","interval":"00:58:20","skill_rate":"5.50%","main_skill":"活力填充S","is_final":"〇","icon_url":"https://www.serebii.net/pokemonsleep/pokemon/icon/980.png"}
  ];

  const EXCLUDED_SKILL_NAMES = [
    '揮指', '模仿', '變身', '十項全能', '技能複製',
    '挥指', '变身', '十项全能', '技能复制',
    'Metronome', 'Mimic', 'Transform', 'Versatile', 'All-Rounder', 'Skill Copy'
  ];

  function isExcludedSkill(skillName) {
    if (!skillName) return true;
    const s = String(skillName).trim();
    const sLower = s.toLowerCase();
    return EXCLUDED_SKILL_NAMES.some(ex => {
      const exLower = ex.toLowerCase();
      return s === ex || sLower === exLower ||
        s.startsWith(ex + '（') || s.startsWith(ex + '(') || s.startsWith(ex + ' ') ||
        sLower.startsWith(exLower + '(') || sLower.startsWith(exLower + ' ');
    });
  }

  const SKILL_TRACK_DEFINITIONS = [
    {
      id: 'charge_energy',
      name: '能量填充',
      name_cn: '能量填充',
      name_en: 'Charge Str.',
      desc: '增加卡比獸的能量',
      desc_cn: '增加卡比獸的能量',
      desc_en: 'Increases Snorlax Strength',
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.15)',
      svgPath: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'energy_all',
      name: '全體療癒',
      name_cn: '全體療癒',
      name_en: 'Energy for Everyone',
      desc: '讓全體隊友回復活力',
      desc_cn: '讓全體隊友回復活力',
      desc_en: 'Restores Energy to all teammates',
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.15)',
      svgPath: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'energy_single',
      name: '單體療癒',
      name_cn: '單體療癒',
      name_en: 'Single/Random Heal',
      desc: '回復自身或隊友活力',
      desc_cn: '回復自身或隊友活力',
      desc_en: 'Restores Energy to a specific or random ally',
      color: '#06b6d4',
      bgColor: 'rgba(6, 182, 212, 0.15)',
      svgPath: '<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    },
    {
      id: 'cooking_pot',
      name: '料理強化',
      name_cn: '料理強化',
      name_en: 'Cooking Power-up',
      desc: '擴大下一次料理的鍋子容量',
      desc_cn: '擴大下一次料理的鍋子容量',
      desc_en: 'Expands pot capacity for next cooking',
      color: '#ec4899',
      bgColor: 'rgba(236, 72, 153, 0.15)',
      svgPath: '<path d="M4 19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9H4v10zM12 2v4M8 6h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'cooking_chance',
      name: '料理成功',
      name_cn: '料理成功',
      name_en: 'Tasty Chance',
      desc: '提升下一次料理漂亮成功的機率',
      desc_cn: '提升下一次料理漂亮成功的機率',
      desc_en: 'Boosts extra tasty chance for next dish',
      color: '#8b5cf6',
      bgColor: 'rgba(139, 92, 246, 0.15)',
      svgPath: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'helper_boost',
      name: '幫手支援',
      name_cn: '幫手支援',
      name_en: 'Helper Boost',
      desc: '全隊或特定屬性立即完成幫忙',
      desc_cn: '全隊或特定屬性立即完成幫忙',
      desc_en: 'Instant helps for team or matching types',
      color: '#3b82f6',
      bgColor: 'rgba(59, 130, 246, 0.15)',
      svgPath: '<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><polyline points="12 6 12 12 16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'dream_shards',
      name: '夢碎獲取',
      name_cn: '夢碎獲取',
      name_en: 'Dream Shards',
      desc: '直接獲得夢之碎片',
      desc_cn: '直接獲得夢之碎片',
      desc_en: 'Obtains Dream Shards directly',
      color: '#a855f7',
      bgColor: 'rgba(168, 85, 247, 0.15)',
      svgPath: '<polygon points="12 2 2 7 12 12 22 7 12 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="2 17 12 22 22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="2 12 12 17 22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'ingredient',
      name: '食材獲取',
      name_cn: '食材獲取',
      name_en: 'Ingredients',
      desc: '隨機或精選獲得多個食材',
      desc_cn: '隨機或精選獲得多個食材',
      desc_en: 'Gathers random or selected ingredients',
      color: '#f97316',
      bgColor: 'rgba(249, 115, 22, 0.15)',
      svgPath: '<path d="M12 2a5 5 0 0 1 5 5c0 2.3-1.5 4.3-3.6 4.9V19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-7.1C6.5 11.3 5 9.3 5 7a5 5 0 0 1 7-5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'berry_burst',
      name: '樹果遽增',
      name_cn: '樹果遽增',
      name_en: 'Berry Burst',
      desc: '直接獲得大量樹果',
      desc_cn: '直接獲得大量樹果',
      desc_en: 'Instantly obtains multiple berries',
      color: '#ef4444',
      bgColor: 'rgba(239, 68, 68, 0.15)',
      svgPath: '<circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    }
  ];

  const COMPOSITE_SKILL_TRACKS = {
    // 官方複合主技能雙軌映射（實際同時具備兩種不同軌道效果）
    '負電': ['cooking_pot', 'energy_single'],
    'Minus': ['cooking_pot', 'energy_single'],
    '健美': ['ingredient', 'cooking_chance'],
    'Bulk Up': ['ingredient', 'cooking_chance'],
    '魔法火焰': ['cooking_pot', 'cooking_chance'],
    'Mystical Fire': ['cooking_pot', 'cooking_chance'],
    '治癒波動': ['energy_single', 'helper_boost'],
    'Heal Pulse': ['energy_single', 'helper_boost'],
    '樹果汁': ['energy_all', 'energy_single'],
    'Berry Juice': ['energy_all', 'energy_single'],
    '波導彈': ['charge_energy', 'dream_shards'],
    'Aura Sphere': ['charge_energy', 'dream_shards'],
    '新月祈禱': ['energy_all', 'berry_burst'],
    'Lunar Blessing': ['energy_all', 'berry_burst'],
    '超幸運': ['ingredient', 'dream_shards'],
    'Super Luck': ['ingredient', 'dream_shards'],
    // 官方專屬單軌主技能映射（僅歸屬實際具備之單一主技能軌道）
    '正電': ['ingredient'],
    'Plus': ['ingredient'],
    '禮物': ['ingredient'],
    'Present': ['ingredient'],
    '蹭蹭臉頰': ['energy_single'],
    'Nuzzle': ['energy_single'],
    '精神擊破': ['charge_energy'],
    'Psystrike': ['charge_energy'],
    '怪力鉗': ['ingredient'],
    '怪力钳': ['ingredient'],
    'Hyper Cutter': ['ingredient'],
    '月光': ['energy_single'],
    'Moonlight': ['energy_single'],
    '流星群': ['berry_burst'],
    'Draco Meteor': ['berry_burst'],
    '畫皮': ['berry_burst'],
    'Disguise': ['berry_burst'],
    '蓄力': ['charge_energy'],
    'Stockpile': ['charge_energy'],
    '夢魘': ['charge_energy'],
    'Bad Dreams': ['charge_energy'],
    'Darkrai Nightmare': ['charge_energy']
  };

  function getSkillTracks(mainSkill) {
    if (!mainSkill) return [];
    if (isExcludedSkill(mainSkill)) return [];
    const s = String(mainSkill).trim();
    const sLower = s.toLowerCase();

    for (const [compName, tracks] of Object.entries(COMPOSITE_SKILL_TRACKS)) {
      const compLower = compName.toLowerCase();
      if (s === compName || sLower === compLower ||
          s.startsWith(compName + '（') || s.startsWith(compName + '(') || s.startsWith(compName + ' ') ||
          sLower.startsWith(compLower + '(') || sLower.startsWith(compLower + ' ')) {
        return tracks;
      }
    }

    if (sLower.includes('charge strength') || sLower.includes('darkrai nightmare') || s.includes('能量填充') || s.includes('能量充填') || s.includes('達克萊伊專屬')) return ['charge_energy'];
    if (sLower.includes('energy for everyone') || s.includes('活力全體') || s.includes('活力全体') || s.includes('活力療癒全體') || s.includes('活力疗愈全体') || ((s.includes('活力療癒') || s.includes('活力疗愈')) && (s.includes('全体') || s.includes('全體'))) || s.includes('全體療癒') || s.includes('全体疗愈') || s.includes('全體能量回復') || s.includes('全体能量回复')) return ['energy_all'];
    if (sLower.includes('energizing cheer') || sLower.includes('energy cheer') || sLower.includes('charge energy') || s.includes('活力療癒') || s.includes('活力疗愈') || s.includes('活力填充') || s.includes('活力充填') || s.includes('活力應援') || s.includes('活力应援') || s.includes('自體活力回復') || s.includes('自体活力回复') || s.includes('活力充沛')) return ['energy_single'];
    if (sLower.includes('cooking power-up') || sLower.includes('cooking power up') || s.includes('料理強化') || s.includes('料理擴大') || s.includes('料理扩大')) return ['cooking_pot'];
    if (sLower.includes('tasty chance') || s.includes('料理成功') || s.includes('美味機會') || s.includes('美味机会')) return ['cooking_chance'];
    if (sLower.includes('helper boost') || sLower.includes('extra helpful') || sLower.includes('helper speed') || sLower.includes('skillful help') || s.includes('幫手支援') || s.includes('幫手加速') || s.includes('幫手照應') || s.includes('帮手照应') || s.includes('幫手獎勵') || s.includes('幫手') || s.includes('帮手') || s.includes('傳說降臨') || s.includes('传说降临')) return ['helper_boost'];
    if (sLower.includes('dream shard') || s.includes('夢之碎片') || s.includes('梦之碎片') || s.includes('碎片獲取') || s.includes('碎片获取')) return ['dream_shards'];
    if (sLower.includes('ingredient magnet') || sLower.includes('ingredient draw') || sLower.includes('ingredient selection') || sLower.includes('ingr. selection') || sLower.includes('random ingredients') || s.includes('食材獲取') || s.includes('食材精選') || s.includes('食材精选') || s.includes('食材隨機') || s.includes('食材随机')) return ['ingredient'];
    if (sLower.includes('berry burst') || s.includes('樹果遽增') || s.includes('树果遽增') || s.includes('樹果遽增') || s.includes('树果扩增')) return ['berry_burst'];

    return [];
  }

  function _tSkillLadder(zhTw, en) {
    if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') {
      const lang = window.I18N.getLanguage();
      if (lang === 'en-US') return en !== undefined ? en : zhTw;
      if (lang === 'zh-CN' && typeof window.I18N.toSimplified === 'function') return window.I18N.toSimplified(zhTw);
    }
    return zhTw;
  }

  function getSkillSubCategoryInfo(mainSkill, trackId, isEN) {
    const s = String(mainSkill || '').trim();
    const sLower = s.toLowerCase();
    const skillDisplayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function')
      ? (window.I18N.getMainSkillName(mainSkill) || mainSkill)
      : (isEN ? (mainSkill || s) : s);

    let subKey = '';
    let subLabel = '';

    if (trackId === 'energy_single') {
      if (s.includes('活力填充') || s.includes('活力充填') || sLower.includes('charge energy')) {
        subKey = 'self';
        subLabel = _tSkillLadder('自己', 'Self');
      } else if (s.includes('月光') || sLower.includes('moonlight')) {
        subKey = 'self';
        subLabel = _tSkillLadder('自己 (+隨機他人)', 'Self (+Random Ally)');
      } else {
        subKey = 'ally';
        subLabel = _tSkillLadder('隨機他人', 'Random Ally');
      }
    } else if (trackId === 'ingredient') {
      if (s.includes('食材精選') || s.includes('食材精选') || s.includes('超幸運') || s.includes('超幸运') || s.includes('怪力鉗') || s.includes('怪力钳') || sLower.includes('ingredient draw') || sLower.includes('ingr. select') || sLower.includes('super luck') || sLower.includes('hyper cutter')) {
        subKey = 'select';
        subLabel = _tSkillLadder('食材精選', 'Ingredient Draw');
      } else {
        subKey = 'magnet';
        subLabel = _tSkillLadder('食材獲取', 'Ingredient Magnet');
      }
    } else if (trackId === 'charge_energy') {
      if (s.includes('隨機') || s.includes('随机') || sLower.includes('random')) {
        subKey = 'random';
        subLabel = _tSkillLadder('隨機', 'Random');
      } else if (s.includes('能量填充M') || s.includes('能量充填M') || sLower.includes('charge strength m')) {
        subKey = 'fixed_m';
        subLabel = _tSkillLadder('高倍固定', 'Fixed M');
      } else if (s.includes('蓄力') || sLower.includes('stockpile')) {
        subKey = 'stockpile';
        subLabel = _tSkillLadder('疊加爆發', 'Stockpile');
      } else if (s.includes('波導彈') || s.includes('波导弹') || sLower.includes('aura sphere')) {
        subKey = 'strength_shards';
        subLabel = _tSkillLadder('能量+夢碎', 'Strength+Shards');
      } else if (s.includes('精神擊破') || s.includes('精神击破') || sLower.includes('psystrike')) {
        subKey = 'strength_field';
        subLabel = _tSkillLadder('能量+樹果領域', 'Strength+Berry Zone');
      } else if (s.includes('夢魘') || s.includes('梦魇') || sLower.includes('bad dreams') || sLower.includes('nightmare')) {
        subKey = 'nightmare';
        subLabel = _tSkillLadder('高倍能量', 'High Strength');
      } else {
        subKey = 'fixed_s';
        subLabel = _tSkillLadder('固定', 'Fixed S');
      }
    } else if (trackId === 'energy_all') {
      if (s.includes('樹果汁') || s.includes('树果汁') || sLower.includes('berry juice')) {
        subKey = 'berry_juice';
        subLabel = _tSkillLadder('全體+樹果汁', 'Team+Berry Juice');
      } else if (s.includes('新月祈禱') || s.includes('新月祈祷') || sLower.includes('lunar prayer')) {
        subKey = 'lunar_prayer';
        subLabel = _tSkillLadder('全體+樹果遽增', 'Team+Berry Burst');
      } else {
        subKey = 'team_heal';
        subLabel = _tSkillLadder('全體回復', 'Team Heal');
      }
    } else if (trackId === 'cooking_pot') {
      if (s.includes('魔法火焰') || sLower.includes('mystical fire')) {
        subKey = 'pot_tasty';
        subLabel = _tSkillLadder('擴鍋+料理成功', 'Pot+Tasty');
      } else if (s.includes('負電') || s.includes('负电') || sLower.includes('minus')) {
        subKey = 'pot_heal';
        subLabel = _tSkillLadder('擴鍋+隨機他人', 'Pot+Random Heal');
      } else {
        subKey = 'pot_expand';
        subLabel = _tSkillLadder('擴鍋', 'Pot Expand');
      }
    } else if (trackId === 'cooking_chance') {
      if (s.includes('魔法火焰') || sLower.includes('mystical fire')) {
        subKey = 'tasty_pot';
        subLabel = _tSkillLadder('大成功+擴鍋', 'Tasty+Pot');
      } else if (s.includes('健美') || sLower.includes('bulk up')) {
        subKey = 'tasty_magnet';
        subLabel = _tSkillLadder('大成功+食材獲取', 'Tasty+Ingr. Magnet');
      } else {
        subKey = 'tasty_chance';
        subLabel = _tSkillLadder('漂亮成功機率', 'Tasty Chance');
      }
    } else if (trackId === 'helper_boost') {
      if (s.includes('幫手加速') || s.includes('帮手加速') || sLower.includes('helper speed') || sLower.includes('helper boost')) {
        subKey = 'team_boost';
        subLabel = _tSkillLadder('同屬全隊加速', 'Team Type Boost');
      } else if (s.includes('治癒波動') || s.includes('治愈波动') || sLower.includes('heal pulse')) {
        subKey = 'heal_help';
        subLabel = _tSkillLadder('隨機他人+立即幫忙', 'Random Heal+Instant Help');
      } else {
        subKey = 'single_boost';
        subLabel = _tSkillLadder('單體支援', 'Single Boost');
      }
    } else if (trackId === 'dream_shards') {
      if (s.includes('隨機') || s.includes('随机') || sLower.includes('random')) {
        subKey = 'random';
        subLabel = _tSkillLadder('隨機', 'Random');
      } else if (s.includes('波導彈') || s.includes('波导弹') || sLower.includes('aura sphere')) {
        subKey = 'shards_strength';
        subLabel = _tSkillLadder('固定夢碎+能量', 'Shards+Strength');
      } else if (s.includes('超幸運') || s.includes('超幸运') || sLower.includes('super luck')) {
        subKey = 'draw_crit';
        subLabel = _tSkillLadder('食材精選+暴擊夢碎', 'Ingr. Draw+Crit Shards');
      } else {
        subKey = 'fixed';
        subLabel = _tSkillLadder('固定', 'Fixed');
      }
    } else if (trackId === 'berry_burst') {
      if (s.includes('畫皮') || s.includes('画皮') || sLower.includes('disguise')) {
        subKey = 'disguise_burst';
        subLabel = _tSkillLadder('大成功3倍樹果', 'Disguise 3x');
      } else if (s.includes('流星群') || sLower.includes('draco meteor')) {
        subKey = 'dragon_burst';
        subLabel = _tSkillLadder('龍屬樹果遽增', 'Dragon Burst');
      } else if (s.includes('新月祈禱') || s.includes('新月祈祷') || sLower.includes('lunar prayer')) {
        subKey = 'psychic_burst';
        subLabel = _tSkillLadder('超能樹果遽增', 'Psychic Burst');
      } else {
        subKey = 'standard_burst';
        subLabel = _tSkillLadder('標準樹果遽增', 'Berry Burst');
      }
    }

    let fullLabel = skillDisplayName
      .replace(/(?:[（\(]\s*隨機\s*[）\)])(?:\s*[（\(]\s*隨機\s*[）\)])+/g, '（隨機）')
      .replace(/(?:[（\(]\s*Random\s*[）\)])(?:\s*[（\(]\s*Random\s*[）\)])+/gi, isEN ? '(Random)' : '（Random）')
      .replace(/(?:[（\(]\s*固定\s*[）\)])(?:\s*[（\(]\s*固定\s*[）\)])+/g, '（固定）')
      .replace(/(?:[（\(]\s*Fixed\s*[）\)])(?:\s*[（\(]\s*Fixed\s*[）\)])+/gi, isEN ? '(Fixed)' : '（Fixed）')
      .replace(/[（\(]\s*([^）\(\)\s]+(?:\s+[^）\(\)\s]+)*)\s*[）\)](?:\s*[（\(]\s*\1\s*[）\)])+/gi, (match, p1) => {
        return isEN ? `(${p1})` : `（${p1}）`;
      });

    return {
      subKey,
      subLabel,
      fullLabel
    };
  }

  function getSkillLadderSpecialtyIcon(specKey, specDisplay, size) {
    const s = parseInt(size, 10) || 16;
    const key = (specKey || 'skill').toLowerCase();
    const esc = typeof _escapeHtml === 'function' ? _escapeHtml : (typeof escapeHtml === 'function' ? escapeHtml : (str => String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')));
    const disp = esc(specDisplay || '');
    let basePath = '';
    if (typeof window !== 'undefined') {
      if (typeof window.__DATA_BASE_PATH__ === 'string') {
        basePath = window.__DATA_BASE_PATH__;
      } else if (window.location && typeof window.location.pathname === 'string' && window.location.pathname.includes('/app/')) {
        basePath = '../';
      }
    }
    return `<span class="box-spec-tag spec-${key} specialty-icon-wrap node-specialty-tag specialty-${key}" title="${disp}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;padding:0;line-height:1;vertical-align:middle;"><img src="${basePath}assets/specialty/${key}.webp" class="specialty-icon spec-${key}" width="${s}" height="${s}" alt="${disp}" loading="lazy" decoding="async" style="width:${s}px;height:${s}px;object-fit:contain;vertical-align:middle;display:inline-block;pointer-events:none;" /></span>`;
  }

  // =========================================================================
  // 主技能天梯邏輯與控制器 (Main Skill Ladder Controller)
  // =========================================================================

  let skillLadderSearchQuery = '';
  let skillLadderTop15Only = true;
  let skillLadderFinalOnly = true;
  let skillLadderSortOrder = 'DEFAULT';
  let skillLadderSpecialtyFilter = 'ALL';
  let isSkillLadderSpeedM = false;
  let isSkillLadderSpeedS = false;
  let isSkillLadderSkillM = false;
  let isSkillLadderSkillS = false;
  let skillLadderNatureSpeed = false;
  let skillLadderNatureSkill = false;

  function parseIntervalToSec(intervalStr) {
    if (!intervalStr) return 3600;
    const str = String(intervalStr).trim();
    if (str.includes(':')) {
      const parts = str.split(':').map(n => parseInt(n, 10));
      if (parts.length === 3 && parts.every(n => !isNaN(n) && n >= 0)) {
        return (parts[0] * 3600) + (parts[1] * 60) + parts[2];
      } else if (parts.length === 2 && parts.every(n => !isNaN(n) && n >= 0)) {
        return (parts[0] * 60) + parts[1];
      }
      return 3600;
    }
    const num = parseFloat(str);
    return (!isNaN(num) && Number.isFinite(num)) ? num : 3600;
  }

  function hasConfirmedSkillStats(pkm) {
    if (!pkm || pkm.stats_pending) return false;
    const rawInterval = pkm.interval || pkm.help_interval || pkm.frequency || '';
    const rawRate = pkm.skill_rate !== undefined && pkm.skill_rate !== null ? pkm.skill_rate : pkm.skillRate;
    const intervalStr = String(rawInterval).trim();
    const rateStr = rawRate !== undefined && rawRate !== null ? String(rawRate).trim() : '';
    if (!intervalStr || intervalStr === '--' || !rateStr || rateStr === '--') return false;
    return true;
  }

  function getPokemonSkillLadderProcs(pkm) {
    if (!pkm) return null;
    const rawInterval = pkm.interval || pkm.help_interval || pkm.frequency || '';
    const baseIntervalSec = parseIntervalToSec(rawInterval);
    const speedDiscount = 0.118;
    const speedReduction = Math.min(0.35, (isSkillLadderSpeedM ? 0.14 : 0) + (isSkillLadderSpeedS ? 0.07 : 0));
    const natureSpeedMult = skillLadderNatureSpeed ? 0.90 : 1.0;
    const effectiveIntervalSec = Math.max(600, Math.round(baseIntervalSec * (1 - speedDiscount) * (1 - speedReduction) * natureSpeedMult));
    const idealIntervalSec = effectiveIntervalSec * 0.45;
    const helps12h = 43200 / idealIntervalSec;

    let baseRate = 0.03;
    const rawRate = pkm.skill_rate || pkm.skillRate;
    if (rawRate !== undefined && rawRate !== null) {
      let parsedRate;
      if (typeof rawRate === 'number') {
        parsedRate = rawRate <= 1 ? rawRate : rawRate / 100;
      } else {
        const strRate = String(rawRate).trim();
        if (strRate.includes('%')) {
          parsedRate = parseFloat(strRate) / 100;
        } else {
          const val = parseFloat(strRate);
          parsedRate = (!isNaN(val) && val <= 1) ? val : val / 100;
        }
      }
      if (!isNaN(parsedRate) && Number.isFinite(parsedRate) && parsedRate > 0) {
        baseRate = Math.min(1.0, parsedRate);
      }
    }
    const subskillRateBonus = (isSkillLadderSkillM ? 0.36 : 0) + (isSkillLadderSkillS ? 0.18 : 0);
    const natureSkillMult = skillLadderNatureSkill ? 1.20 : 1.0;
    const finalSkillRate = baseRate * (1 + subskillRateBonus) * natureSkillMult;
    const procs = helps12h * finalSkillRate;

    const mainSkill = pkm.main_skill || pkm.mainSkill || pkm.skill || '';

    return {
      procs,
      helps12h,
      effectiveIntervalSec,
      idealIntervalSec,
      baseSkillRate: baseRate,
      finalSkillRate,
      mainSkill
    };
  }

  function getAllSkillPokemonList() {
    if (typeof window !== 'undefined') {
      if (window.PokemonApp && Array.isArray(window.PokemonApp.allPokemons) && window.PokemonApp.allPokemons.length > 0) {
        return window.PokemonApp.allPokemons;
      }
      if (Array.isArray(window.allPokemons) && window.allPokemons.length > 0) {
        return window.allPokemons;
      }
      if (Array.isArray(window.allPokemon) && window.allPokemon.length > 0) {
        return window.allPokemon;
      }
    }
    return POKEMON_SKILLS_BASELINE_DATA;
  }

  function handleSkillLadderSubTabSwitch(targetTab, isWikiMainActive, isMobileH5) {
    const sidebar = (typeof window !== 'undefined' && typeof window.resolveUniqueOverlay === 'function')
      ? window.resolveUniqueOverlay('skill-ladder-filter-sidebar')
      : document.getElementById('skill-ladder-filter-sidebar');
    const handles = document.querySelectorAll('#skill-ladder-sidebar-bookmark-handle');
    const backdrop = (typeof window !== 'undefined' && typeof window.resolveUniqueOverlay === 'function')
      ? window.resolveUniqueOverlay('skill-ladder-sidebar-backdrop')
      : document.getElementById('skill-ladder-sidebar-backdrop');

    if (sidebar && sidebar.classList && sidebar.style) {
      if (isWikiMainActive && targetTab === 'skills_ladder') {
        if (typeof sidebar.style.removeProperty === 'function') sidebar.style.removeProperty('display');
        sidebar.style.display = 'flex';
        const isOpen = typeof window.getSidebarSavedState === 'function' ? window.getSidebarSavedState('pksleep_skill_ladder_sidebar_open', true) : true;
        if (isOpen && !isMobileH5 && window.innerWidth > 1024) {
          sidebar.classList.remove('collapsed');
        } else {
          sidebar.classList.add('collapsed');
          if (backdrop && backdrop.classList) backdrop.classList.remove('active');
        }
      } else {
        sidebar.style.display = 'none';
        sidebar.classList.add('collapsed');
        if (backdrop && backdrop.classList) backdrop.classList.remove('active');
      }
    }

    if (handles && handles.length > 0) {
      handles.forEach(handle => {
        if (!handle || !handle.classList || !handle.style) return;
        if (isMobileH5) {
          const isCollapsed = (sidebar && sidebar.classList) ? sidebar.classList.contains('collapsed') : true;
          handle.classList.toggle('drawer-open', !isCollapsed);
          if (typeof handle.style.removeProperty === 'function') {
            handle.style.removeProperty('display');
            handle.style.removeProperty('opacity');
            handle.style.removeProperty('pointer-events');
            handle.style.removeProperty('visibility');
          }
        } else if (isWikiMainActive && targetTab === 'skills_ladder') {
          const isCollapsed = (sidebar && sidebar.classList) ? sidebar.classList.contains('collapsed') : true;
          if (isCollapsed) {
            handle.classList.remove('drawer-open');
            if (typeof handle.style.removeProperty === 'function') handle.style.removeProperty('display');
            handle.style.display = 'flex';
            handle.style.opacity = '1';
            handle.style.pointerEvents = 'auto';
            handle.style.visibility = 'visible';
          } else {
            handle.classList.add('drawer-open');
            handle.style.display = 'none';
            handle.style.opacity = '0';
            handle.style.pointerEvents = 'none';
            handle.style.visibility = 'hidden';
          }
        } else {
          handle.classList.add('drawer-open');
          handle.style.display = 'none';
          handle.style.opacity = '0';
          handle.style.pointerEvents = 'none';
          handle.style.visibility = 'hidden';
        }
      });
      if (isWikiMainActive && targetTab === 'skills_ladder') {
        updateSkillLadderActiveFilterBadge();
      }
    }

    if (targetTab === 'skills_ladder') {
      try {
        if (typeof refreshSkillCoordinateLadder === 'function') {
          refreshSkillCoordinateLadder();
        }
      } catch (e) {}
    }
    if (typeof window !== 'undefined' && typeof window.syncOverlayOpenState === 'function') {
      window.syncOverlayOpenState();
    }
  }

  function getSkillLadderSearchQuery() {
    return skillLadderSearchQuery;
  }

  function setSkillLadderSearchQuery(val) {
    onSkillLadderSearch(val);
  }

  let _skillLadderSearchTimer = null;

  function onSkillLadderSearchInput(val) {
    const queryStr = (val || '').trim();
    const clearBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-search-clear-btn')
      : [];
    clearBtns.forEach(b => {
      b.style.display = queryStr ? 'inline-block' : 'none';
    });
    if (_skillLadderSearchTimer) clearTimeout(_skillLadderSearchTimer);
    _skillLadderSearchTimer = setTimeout(() => {
      _skillLadderSearchTimer = null;
      onSkillLadderSearch(val);
    }, 90);
  }

  function onSkillLadderSearch(val) {
    skillLadderSearchQuery = (val || '').trim();
    const clearBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-search-clear-btn')
      : [];
    clearBtns.forEach(b => {
      b.style.display = skillLadderSearchQuery ? 'inline-block' : 'none';
    });
    refreshSkillCoordinateLadder();
  }

  function clearSkillLadderSearch() {
    if (_skillLadderSearchTimer) { clearTimeout(_skillLadderSearchTimer); _skillLadderSearchTimer = null; }
    skillLadderSearchQuery = '';
    const inputs = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-pkm-search-input')
      : [];
    inputs.forEach(input => { input.value = ''; });
    const singleInput = (typeof document !== 'undefined' && typeof document.getElementById === 'function')
      ? document.getElementById('skill-ladder-pkm-search-input')
      : null;
    if (singleInput) singleInput.value = '';

    const clearBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-search-clear-btn')
      : [];
    clearBtns.forEach(b => { b.style.display = 'none'; });
    refreshSkillCoordinateLadder();
  }

  function toggleSkillLadderTop15(enabled) {
    skillLadderTop15Only = enabled !== undefined ? !!enabled : !skillLadderTop15Only;
    const switches = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-top15-switch')
      : [];
    switches.forEach(s => { s.checked = skillLadderTop15Only; });
    refreshSkillCoordinateLadder();
  }

  function getSkillLadderTop15Only() {
    return skillLadderTop15Only;
  }

  let _skillLadderDbRef = null;
  let _skillLadderDbById = null;
  let _skillLadderDbByName = null;
  let _skillLadderBaseRef = null;
  let _skillLadderBaseById = null;
  let _skillLadderBaseByName = null;

  function _ensureSkillLadderIndexes() {
    const db = (typeof window !== 'undefined' && Array.isArray(window.POKEMON_DB)) ? window.POKEMON_DB : null;
    if (db !== _skillLadderDbRef) {
      _skillLadderDbRef = db;
      _skillLadderDbById = new Map();
      _skillLadderDbByName = new Map();
      if (db) {
        for (let i = 0; i < db.length; i++) {
          const x = db[i];
          if (!x) continue;
          if (x.id !== undefined && x.id !== null) _skillLadderDbById.set(String(x.id), x);
          if (x.name_cn) _skillLadderDbByName.set(x.name_cn, x);
        }
      }
    }
    const baseline = (typeof window !== 'undefined' && window.POKEMON_SKILLS_BASELINE_DATA)
      ? window.POKEMON_SKILLS_BASELINE_DATA
      : (typeof POKEMON_SKILLS_BASELINE_DATA !== 'undefined' ? POKEMON_SKILLS_BASELINE_DATA : null);
    if (baseline !== _skillLadderBaseRef) {
      _skillLadderBaseRef = baseline;
      _skillLadderBaseById = new Map();
      _skillLadderBaseByName = new Map();
      if (Array.isArray(baseline)) {
        for (let i = 0; i < baseline.length; i++) {
          const item = baseline[i];
          if (!item) continue;
          if (item.id !== undefined && item.id !== null) _skillLadderBaseById.set(String(item.id), item);
          if (item.name_cn) _skillLadderBaseByName.set(item.name_cn, item);
        }
      }
    }
  }

  function isPokemonSkillLadderFinalEvo(p) {
    if (!p) return false;
    _ensureSkillLadderIndexes();
    let fullPkm = p;
    if (_skillLadderDbRef) {
      const found = (p.id && _skillLadderDbById.get(String(p.id))) || _skillLadderDbByName.get(p.name_cn || p.name);
      if (found) fullPkm = found;
    }
    if (typeof window !== 'undefined' && typeof window.isFinalEvolution === 'function') {
      return window.isFinalEvolution(fullPkm || p);
    }
    if (typeof isFinalEvolution === 'function') {
      return isFinalEvolution(fullPkm || p);
    }

    const raw = (fullPkm && fullPkm.is_final !== undefined && fullPkm.is_final !== null)
      ? fullPkm.is_final
      : (p.is_final !== undefined && p.is_final !== null ? p.is_final : p.isFinal);
    if (raw === '〇' || raw === 'O' || raw === 'o' || raw === true || raw === '1' || raw === 1) return true;

    const idStr = String((fullPkm && fullPkm.id) || p.id || p.formatted_no || p.pokemonId || '');
    if (idStr === '429' || idStr === '0429') return true;
    const name = (fullPkm && fullPkm.name_cn) || p.name_cn || (typeof p.name === 'string' ? p.name : (p.name && p.name.cn ? p.name.cn : ''));
    if (name === '夢妖魔' || name === '梦妖魔') return true;
    const nameEn = String((fullPkm && fullPkm.name_en) || p.name_en || (p.name && p.name.en ? p.name.en : '')).toLowerCase();
    if (nameEn === 'mismagius') return true;

    const baseline = _skillLadderBaseRef;
    if (baseline) {
      let base = null;
      if (Array.isArray(baseline)) {
        base = (p.id && _skillLadderBaseById.get(String(p.id))) || _skillLadderBaseByName.get(p.name_cn || p.name);
      } else if (typeof baseline === 'object') {
        base = baseline[String(p.id)] || baseline[String(Number(p.id) + 1)];
      }
      if (base && (base.is_final === '〇' || base.is_final === 'O' || base.is_final === 'o' || base.is_final === true || base.is_final === '1')) {
        return true;
      }
    }
    return false;
  }

  function toggleSkillLadderFinalOnly(enabled) {
    skillLadderFinalOnly = enabled !== undefined ? !!enabled : !skillLadderFinalOnly;
    const switches = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-final-only-switch')
      : [];
    switches.forEach(s => { s.checked = skillLadderFinalOnly; });
    refreshSkillCoordinateLadder();
  }

  function getSkillLadderFinalOnly() {
    return skillLadderFinalOnly;
  }

  function setSkillLadderSortOrder(order) {
    skillLadderSortOrder = order || 'DEFAULT';
    const btns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('[data-skill-sort-order]')
      : [];
    btns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-skill-sort-order') === skillLadderSortOrder);
    });
    refreshSkillCoordinateLadder();
  }

  function getSkillLadderSortOrder() {
    return skillLadderSortOrder;
  }

  function setSkillLadderSpecialtyFilter(spec) {
    skillLadderSpecialtyFilter = spec || 'ALL';
    const btns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('[data-skill-specialty-filter]')
      : [];
    btns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-skill-specialty-filter') === skillLadderSpecialtyFilter);
    });
    refreshSkillCoordinateLadder();
  }

  function getSkillLadderSpecialtyFilter() {
    return skillLadderSpecialtyFilter;
  }

  function toggleSkillLadderSubskill(key) {
    if (key === 'SPEED_M') isSkillLadderSpeedM = !isSkillLadderSpeedM;
    else if (key === 'SPEED_S') isSkillLadderSpeedS = !isSkillLadderSpeedS;
    else if (key === 'SKILL_M') isSkillLadderSkillM = !isSkillLadderSkillM;
    else if (key === 'SKILL_S') isSkillLadderSkillS = !isSkillLadderSkillS;
    syncSkillLadderSidebarButtons();
    refreshSkillCoordinateLadder();
  }

  function toggleSkillLadderNatureFilter(key) {
    if (key === 'SPEED') {
      skillLadderNatureSpeed = !skillLadderNatureSpeed;
      if (skillLadderNatureSpeed) skillLadderNatureSkill = false;
    } else if (key === 'SKILL') {
      skillLadderNatureSkill = !skillLadderNatureSkill;
      if (skillLadderNatureSkill) skillLadderNatureSpeed = false;
    }
    syncSkillLadderSidebarButtons();
    refreshSkillCoordinateLadder();
  }

  function getSkillLadderNature() {
    if (skillLadderNatureSpeed) return 'SPEED';
    if (skillLadderNatureSkill) return 'SKILL';
    return 'NONE';
  }

  function syncSkillLadderSidebarButtons() {
    const flags = {
      SPEED_M: isSkillLadderSpeedM,
      SPEED_S: isSkillLadderSpeedS,
      SKILL_M: isSkillLadderSkillM,
      SKILL_S: isSkillLadderSkillS
    };
    const subBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('[data-skill-subskill-boost]')
      : [];
    subBtns.forEach(btn => {
      const k = btn.getAttribute('data-skill-subskill-boost');
      btn.classList.toggle('active', !!flags[k]);
    });

    const natBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('[data-skill-nature-filter]')
      : [];
    natBtns.forEach(btn => {
      const k = btn.getAttribute('data-skill-nature-filter');
      const active = (k === 'SPEED' && skillLadderNatureSpeed) || (k === 'SKILL' && skillLadderNatureSkill);
      btn.classList.toggle('active', !!active);
    });
  }

  function resetSkillLadderFilters() {
    skillLadderSearchQuery = '';
    skillLadderTop15Only = true;
    skillLadderFinalOnly = true;
    skillLadderSortOrder = 'DEFAULT';
    skillLadderSpecialtyFilter = 'ALL';
    isSkillLadderSpeedM = false;
    isSkillLadderSpeedS = false;
    isSkillLadderSkillM = false;
    isSkillLadderSkillS = false;
    skillLadderNatureSpeed = false;
    skillLadderNatureSkill = false;

    const inputs = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-pkm-search-input')
      : [];
    inputs.forEach(input => { input.value = ''; });
    const singleInput = (typeof document !== 'undefined' && typeof document.getElementById === 'function')
      ? document.getElementById('skill-ladder-pkm-search-input')
      : null;
    if (singleInput) singleInput.value = '';

    const clearBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-search-clear-btn')
      : [];
    clearBtns.forEach(b => { b.style.display = 'none'; });

    const switches = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-top15-switch')
      : [];
    switches.forEach(s => { s.checked = true; });

    const finalSwitches = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-final-only-switch')
      : [];
    finalSwitches.forEach(s => { s.checked = true; });

    const sortBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('[data-skill-sort-order]')
      : [];
    sortBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-skill-sort-order') === 'DEFAULT'));

    const specBtns = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('[data-skill-specialty-filter]')
      : [];
    specBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-skill-specialty-filter') === 'ALL'));

    syncSkillLadderSidebarButtons();
    updateSkillLadderActiveFilterBadge();
    refreshSkillCoordinateLadder();
  }

  function updateSkillLadderActiveFilterBadge() {
    let count = 0;
    if (skillLadderSearchQuery && skillLadderSearchQuery.trim()) count++;
    if (skillLadderSpecialtyFilter && skillLadderSpecialtyFilter !== 'ALL') count++;
    if (skillLadderSortOrder && skillLadderSortOrder !== 'DEFAULT') count++;
    if (!skillLadderTop15Only) count++;
    if (!skillLadderFinalOnly) count++;
    if (isSkillLadderSpeedM || isSkillLadderSpeedS || isSkillLadderSkillM || isSkillLadderSkillS) count++;
    if (skillLadderNatureSpeed || skillLadderNatureSkill) count++;

    const badges = (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function')
      ? document.querySelectorAll('#skill-ladder-sidebar-bookmark-badge')
      : [];
    if (badges && badges.length > 0) {
      badges.forEach(badge => {
        if (count > 0) {
          badge.textContent = count;
          badge.style.display = 'inline-flex';
        } else {
          badge.style.display = 'none';
        }
      });
    } else {
      const badge = (typeof document !== 'undefined' && typeof document.getElementById === 'function')
        ? document.getElementById('skill-ladder-sidebar-bookmark-badge')
        : null;
      if (badge) {
        if (count > 0) {
          badge.textContent = count;
          badge.style.display = 'inline-flex';
        } else {
          badge.style.display = 'none';
        }
      }
    }
  }

  function openSkillLadderSidebar() {
    toggleSkillLadderSidebar(true);
  }

  function closeSkillLadderSidebar() {
    toggleSkillLadderSidebar(false);
  }

  function toggleSkillLadderSidebar(forceOpen) {
    const sidebar = (typeof window !== 'undefined' && typeof window.resolveUniqueOverlay === 'function')
      ? window.resolveUniqueOverlay('skill-ladder-filter-sidebar')
      : document.getElementById('skill-ladder-filter-sidebar');
    const handles = document.querySelectorAll('#skill-ladder-sidebar-bookmark-handle');
    const backdrop = (typeof window !== 'undefined' && typeof window.resolveUniqueOverlay === 'function')
      ? window.resolveUniqueOverlay('skill-ladder-sidebar-backdrop')
      : document.getElementById('skill-ladder-sidebar-backdrop');
    if (!sidebar) return;

    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
    let open;
    if (typeof forceOpen === 'boolean') {
      open = forceOpen;
    } else {
      open = sidebar.classList.contains('collapsed');
    }

    if (open) {
      if (typeof window !== 'undefined' && typeof window.portalMobileOverlays === 'function') {
        window.portalMobileOverlays(sidebar);
      }
      sidebar.classList.remove('collapsed');
      if (sidebar.style && typeof sidebar.style.setProperty === 'function') {
        sidebar.style.setProperty('display', 'flex', 'important');
      } else if (sidebar.style) {
        sidebar.style.display = 'flex';
      }
      if (backdrop && (isMobileH5 || (typeof window !== 'undefined' && window.innerWidth <= 1024))) {
        backdrop.classList.add('active');
      }
      if (handles && handles.length > 0) {
        handles.forEach(handle => {
          handle.classList.add('drawer-open');
          handle.setAttribute('aria-expanded', 'true');
          handle.style.opacity = '0';
          handle.style.pointerEvents = 'none';
          handle.style.display = 'none';
          handle.style.visibility = 'hidden';
        });
      }
      if (typeof window !== 'undefined' && typeof window.setSidebarSavedState === 'function') {
        window.setSidebarSavedState('pksleep_skill_ladder_sidebar_open', true);
      }
    } else {
      sidebar.classList.add('collapsed');
      if (backdrop) backdrop.classList.remove('active');
      const wikiPanel = document.getElementById('panel-wiki');
      const isWikiMainActive = !!(wikiPanel && wikiPanel.style.display !== 'none' && !wikiPanel.hidden);
      const isSkillLadderActive = isWikiMainActive && (typeof currentWikiSubTab !== 'undefined' ? currentWikiSubTab === 'skills_ladder' : true);
      if (handles && handles.length > 0) {
        handles.forEach(handle => {
          if (isSkillLadderActive) {
            handle.classList.remove('drawer-open');
            handle.setAttribute('aria-expanded', 'false');
            if (handle.style && typeof handle.style.removeProperty === 'function') handle.style.removeProperty('display');
            handle.style.display = 'flex';
            handle.style.opacity = '1';
            handle.style.pointerEvents = 'auto';
            handle.style.visibility = 'visible';
          } else {
            handle.classList.add('drawer-open');
            handle.setAttribute('aria-expanded', 'false');
            handle.style.display = 'none';
            handle.style.opacity = '0';
            handle.style.pointerEvents = 'none';
            handle.style.visibility = 'hidden';
          }
        });
      }
      if (typeof window !== 'undefined' && typeof window.setSidebarSavedState === 'function') {
        window.setSidebarSavedState('pksleep_skill_ladder_sidebar_open', false);
      }
    }
    if (typeof window !== 'undefined' && typeof window.syncOverlayOpenState === 'function') {
      window.syncOverlayOpenState();
    }
    updateSkillLadderActiveFilterBadge();
  }

  function toggleSkillLadderEnergyHelp(e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const popover = document.getElementById('skill-ladder-energy-help-popover');
    if (!popover) return;
    const isVisible = popover.style.display !== 'none';
    popover.style.display = isVisible ? 'none' : 'block';
    if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = !isVisible;
  }

  function closeSkillLadderEnergyHelp(e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const popover = document.getElementById('skill-ladder-energy-help-popover');
    if (popover) popover.style.display = 'none';
    if (typeof window !== 'undefined') window._hasAnyFloatingTooltipOpen = false;
  }

  let _activeSkillRankEscHandler = null;

  function openSkillRankingModal(trackId, subFilter) {
    if (!trackId) return;

    const trackDef = (typeof SKILL_TRACK_DEFINITIONS !== 'undefined' && Array.isArray(SKILL_TRACK_DEFINITIONS))
      ? SKILL_TRACK_DEFINITIONS.find(t => t.id === trackId)
      : null;
    if (!trackDef) return;

    if (typeof window !== 'undefined' && window.PopoverCoordinator && typeof window.PopoverCoordinator.dismissAll === 'function') {
      try { window.PopoverCoordinator.dismissAll(); } catch (e) {}
    }
    if (typeof document !== 'undefined') {
      const activeRows = document.querySelectorAll('.ladder-track-row.has-active-tooltip, .ladder-tail-track-row.has-active-tooltip, .ladder-tail-standalone-container.has-active-tooltip');
      activeRows.forEach(el => el.classList.remove('has-active-tooltip'));
      const activeNodes = document.querySelectorAll('.ladder-node.tooltip-active');
      activeNodes.forEach(el => el.classList.remove('tooltip-active'));
      const activeGroupHovers = document.querySelectorAll('[data-pkm-group].group-hover-active');
      activeGroupHovers.forEach(el => el.classList.remove('group-hover-active'));
      const activeGroupSelected = document.querySelectorAll('.group-selected');
      activeGroupSelected.forEach(el => el.classList.remove('group-selected'));
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        try { document.activeElement.blur(); } catch (e) {}
      }
      if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
        document.body.classList.add('skill-ranking-modal-open');
        document.body.classList.add('ing-rank-modal-open');
      }
    }

    const trackName = window.I18N?.t?.(trackDef.nameKey) ?? (window.I18N?.field?.(trackDef, 'name') ?? (trackDef.name_cn || trackDef.name || ''));
    const trackDesc = window.I18N?.t?.(trackDef.descKey) ?? (window.I18N?.field?.(trackDef, 'desc') ?? (trackDef.desc_cn || trackDef.desc || ''));
    const allPkm = getAllSkillPokemonList();

    const matchingPokemon = allPkm.filter(p => {
      if (!p || isExcludedSkill(p.main_skill) || !hasConfirmedSkillStats(p)) return false;
      const tracks = getSkillTracks(p.main_skill);
      if (!tracks.includes(trackId)) return false;

      if (skillLadderFinalOnly && !isPokemonSkillLadderFinalEvo(p)) return false;

      const spec = p.specialty || '';
      if (skillLadderSpecialtyFilter === 'SKILL' && !spec.includes('技能') && spec !== 'Skills' && spec !== 'Skill') return false;
      if (skillLadderSpecialtyFilter === 'BERRY' && !spec.includes('樹果') && spec !== 'Berries' && spec !== 'Berry') return false;
      if (skillLadderSpecialtyFilter === 'INGREDIENT' && !spec.includes('食材') && spec !== 'Ingredients' && spec !== 'Ingredient') return false;

      if (skillLadderSearchQuery) {
        const q = skillLadderSearchQuery.toLowerCase().trim();
        let matched = false;
        if (typeof matchesLadderSearch === 'function') {
          matched = matchesLadderSearch(p.name_cn || p.name, p.name_en, q);
        }
        if (!matched) {
          const nCn = (p.name_cn || p.name || '').toLowerCase();
          const nEn = (p.name_en || '').toLowerCase();
          const nJp = (p.name_jp || '').toLowerCase();
          const pId = String(p.id || '');
          const pNo = String(p.formatted_no || '');
          const isNum = (/^\d+$/).test(q);
          const numMatch = isNum && (parseInt(pId, 10) === parseInt(q, 10) || pId === q || pNo === q || pNo === q.padStart(3, '0') || pId.padStart(3, '0') === q.padStart(3, '0'));
          const nSimp = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.toSimplified === 'function' && p.name_cn)
            ? window.I18N.toSimplified(p.name_cn).toLowerCase()
            : '';
          matched = nCn.includes(q) || nEn.includes(q) || (nJp && nJp.includes(q)) || (nSimp && nSimp.includes(q)) || !!numMatch;
        }
        if (!matched) return false;
      }
      return true;
    });

    const currentSubFilter = subFilter || 'ALL';

    const rawList = matchingPokemon.map(p => {
      const calcRes = getPokemonSkillLadderProcs(p);
      if (!calcRes) return null;

      const specStr = p.specialty || '技能';
      const specKey = (specStr.includes('樹果') || specStr === 'Berries') ? 'berry'
        : (specStr.includes('食材') || specStr === 'Ingredients') ? 'ingredient'
        : 'skill';
      const specDisplay = (specKey === 'berry')
        ? (window.I18N?.t?.('wiki.ldr_spec_berries') ?? '樹果型')
        : (specKey === 'ingredient')
          ? (window.I18N?.t?.('wiki.ldr_spec_ingredients') ?? '食材型')
          : (window.I18N?.t?.('wiki.ldr_spec_skills') ?? '技能型');

      const pkmDisplayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? window.I18N.getPokemonName(p.name_cn || p.name)
        : (window.I18N?.field?.(p, 'name') ?? (p.name_cn || p.name || p.name_en || ''));
      const skillName = p.main_skill || '';
      const skillDisplayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function')
        ? window.I18N.getMainSkillName(skillName)
        : skillName;
      const subInfo = typeof getSkillSubCategoryInfo === 'function'
        ? getSkillSubCategoryInfo(skillName, trackId)
        : { subKey: '', subLabel: '', fullLabel: skillDisplayName };
      const skillFullDisplay = typeof sanitizeSkillFullLabel === 'function'
        ? sanitizeSkillFullLabel(subInfo.fullLabel || skillDisplayName)
        : (subInfo.fullLabel || skillDisplayName);
      const rawIconUrl = p.icon_url || (p.formatted_no ? 'https://www.serebii.net/pokemonsleep/pokemon/icon/' + p.formatted_no + '.png' : '');
      const iconUrl = (rawIconUrl && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(rawIconUrl)
        : rawIconUrl;

      return {
        name: p.name_cn || p.name,
        pkmDisplayName,
        iconUrl,
        procs: calcRes.procs,
        displayProcs: calcRes.procs.toFixed(2),
        finalRatePct: (calcRes.finalSkillRate * 100).toFixed(2),
        helpsDisplay: (calcRes.helps12h != null ? calcRes.helps12h : (43200 / calcRes.idealIntervalSec)).toFixed(1),
        specKey,
        specDisplay,
        skillName,
        skillDisplayName,
        skillFullDisplay,
        subKey: subInfo.subKey,
        subLabel: subInfo.subLabel
      };
    }).filter(Boolean);

    const rankingList = currentSubFilter === 'ALL'
      ? rawList
      : rawList.filter(item => item.subKey === currentSubFilter);

    rankingList.sort((a, b) => b.procs - a.procs);

    let currentDenseRank = 0;
    let lastProcsStr = null;
    const rankedList = rankingList.map(item => {
      if (lastProcsStr === null || item.displayProcs !== lastProcsStr) {
        currentDenseRank++;
        lastProcsStr = item.displayProcs;
      }
      return {
        ...item,
        rank: currentDenseRank
      };
    });

    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return rankedList;

    let modal = document.getElementById('wiki-skill-ranking-modal');
    if (!modal && typeof document.createElement === 'function') {
      modal = document.createElement('div');
      modal.id = 'wiki-skill-ranking-modal';
      modal.className = 'ing-rank-modal-overlay modal-overlay';
      if (document.body && typeof document.body.appendChild === 'function') {
        document.body.appendChild(modal);
      }
    }
    if (!modal) return rankedList;

    const esc = typeof escapeHtml === 'function' ? escapeHtml : function (s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    };

    const itemsHTML = rankedList.length === 0 ? `
      <div class="ing-rank-empty">
        <p>${window.I18N?.t?.('wiki.ldr_skill_rank_empty') ?? '當前篩選條件下查無符合之寶可夢。'}</p>
      </div>
    ` : `
      <div class="ing-rank-list">
        ${rankedList.map(item => {
          const rank = item.rank;
          const rankClass = rank === 1 ? 'rank-1' : (rank === 2 ? 'rank-2' : (rank === 3 ? 'rank-3' : 'rank-other'));
          return `
            <div class="ing-rank-card ingredient-rank-card skill-rank-card ${rankClass}" title="${esc(item.pkmDisplayName)}">
              <div class="ing-rank-left" style="min-width:0;flex:1 1 auto;">
                <div class="ing-rank-num ${rankClass}" style="font-size:10.5px;font-weight:700;width:20px;min-width:20px;flex-shrink:0;">
                  #${rank}
                </div>
                <div class="ing-rank-avatar-box ${rankClass}" style="flex-shrink:0;">
                  <img src="${item.iconUrl}" class="ing-rank-avatar-img rank-pkm-avatar" alt="${esc(item.pkmDisplayName)}" title="${esc(item.pkmDisplayName)}" loading="lazy" width="32" height="32" decoding="async">
                </div>
                <div class="skill-rank-meta-col" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1 1 auto;">
                  ${typeof getSkillLadderSpecialtyIcon === 'function' ? getSkillLadderSpecialtyIcon(item.specKey, item.specDisplay, 15) : `<span class="node-specialty-tag specialty-${item.specKey}" style="font-size:9.5px;padding:1px 5px;border-radius:4px;background:rgba(255,255,255,0.08);color:var(--accent-color, #38bdf8);">${esc(item.specDisplay)}</span>`}
                  <span class="text-secondary skill-rank-skill-name" style="font-size:11px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;">${esc(item.skillFullDisplay || item.skillDisplayName)}</span>
                </div>
              </div>
              <div class="ing-rank-right" style="flex-shrink:0;margin-left:8px;">
                <span class="ing-rank-yield-line"><span class="ing-rank-yield-num">${item.displayProcs}</span><span class="ing-rank-yield-unit">${window.I18N?.t?.('wiki.ldr_skill_procs_unit_short') ?? ' 次/12h'}</span></span>
                <span class="ing-rank-split-line" style="font-size:10px;color:var(--text-muted);" title="${window.I18N?.t?.('wiki.ldr_skill_rate_helps_title') ?? '最終技能機率 / 日間 12h 幫忙次數'}">
                  ${item.finalRatePct}% · ${item.helpsDisplay}${window.I18N?.t?.('wiki.ldr_skill_helps_short') ?? '次'}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    modal.innerHTML = `
      <div class="ing-rank-dialog" onclick="event.stopPropagation()">
        <div class="ing-rank-header">
          <div class="ing-rank-title-group">
            <div class="ing-rank-header-text">
              <div class="ing-rank-header-title">
                <span class="skill-track-name-tag" style="color:${trackDef.color}; max-width:none; font-size:14px; padding:0; background:transparent; border:none;">
                  ${esc(trackName)}
                </span>
              </div>
              <div class="ing-rank-header-sub">
                <span>${esc(trackDesc)} · ${window.I18N?.t?.('wiki.ldr_skill_lv60_ideal') ?? 'Lv.60 滿活力 (0.45x)'} · ${rankedList.length} ${window.I18N?.t?.('wiki.ldr_skill_pkm_unit') ?? '隻寶可夢'}</span>
              </div>
            </div>
          </div>
          <button type="button" class="ing-rank-close-btn" onclick="window.WikiDB.closeSkillRankingModal()" title="${window.I18N?.t?.('wiki.ldr_close') ?? '關閉'}" aria-label="Close">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="ing-rank-body">
          ${itemsHTML}
        </div>
      </div>
    `;

    if (typeof window !== 'undefined' && typeof window.prepareOverlayOpen === 'function') {
      window.prepareOverlayOpen(modal);
    }
    modal.style.display = 'flex';
    modal.onclick = closeSkillRankingModal;

    if (typeof document.addEventListener === 'function') {
      if (_activeSkillRankEscHandler && typeof document.removeEventListener === 'function') {
        document.removeEventListener('keydown', _activeSkillRankEscHandler);
      }
      _activeSkillRankEscHandler = (e) => {
        if (e.key === 'Escape') {
          closeSkillRankingModal();
        }
      };
      document.addEventListener('keydown', _activeSkillRankEscHandler);
    }
    return rankedList;
  }

  function closeSkillRankingModal() {
    if (typeof document !== 'undefined') {
      if (_activeSkillRankEscHandler && typeof document.removeEventListener === 'function') {
        document.removeEventListener('keydown', _activeSkillRankEscHandler);
        _activeSkillRankEscHandler = null;
      }
      if (document.body && document.body.classList && typeof document.body.classList.remove === 'function') {
        document.body.classList.remove('skill-ranking-modal-open');
        document.body.classList.remove('ing-rank-modal-open');
      }
      if (typeof document.getElementById === 'function') {
        const modal = document.getElementById('wiki-skill-ranking-modal');
        if (!modal) return;
        const wipe = () => { modal.innerHTML = ''; };
        if (typeof window !== 'undefined' && typeof window.animateOverlayClose === 'function') {
          window.animateOverlayClose(modal, wipe);
        } else {
          modal.style.display = 'none';
          wipe();
        }
      }
    }
  }

  function openSkillLadderCategoryModal(catId, subFilter) {
    return openSkillRankingModal(catId, subFilter);
  }

  if (typeof window !== 'undefined') {
    window.WikiSkillLadder = window.WikiSkillLadder || {};
    window.WikiSkillLadder.openCategoryModal = openSkillLadderCategoryModal;
    window.WikiSkillLadder.openSkillLadderCategoryModal = openSkillLadderCategoryModal;
    window.WikiSkillLadder.openSkillRankingModal = openSkillRankingModal;
    window.WikiSkillLadder.closeSidebar = closeSkillLadderSidebar;
    window.WikiSkillLadder.closeSkillRankingModal = closeSkillRankingModal;
  }

  // =========================================================================
  // 主技能天梯渲染與視圖 (Main Skill Ladder View & Renderers)
  // =========================================================================

  const _escapeHtml = typeof escapeHtml === 'function' ? escapeHtml : function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const _skillLadderRenderCache = { key: '', html: '' };

  function renderSkillCoordinateLadder() {
    const allPkm = getAllSkillPokemonList();
    const langKey = (typeof window !== 'undefined' && window.I18N && (typeof window.I18N.getLanguage === 'function' ? window.I18N.getLanguage() : (typeof window.I18N.getLang === 'function' ? window.I18N.getLang() : window.I18N.currentLang))) || 'zh-TW';
    const q = skillLadderSearchQuery ? skillLadderSearchQuery.toLowerCase().trim() : '';
    const cacheKey = [
      langKey,
      q,
      skillLadderTop15Only ? 1 : 0,
      (typeof skillLadderFinalOnly !== 'undefined' && skillLadderFinalOnly) ? 1 : 0,
      skillLadderSortOrder,
      skillLadderSpecialtyFilter,
      isSkillLadderSpeedM ? 1 : 0,
      isSkillLadderSpeedS ? 1 : 0,
      isSkillLadderSkillM ? 1 : 0,
      isSkillLadderSkillS ? 1 : 0,
      skillLadderNatureSpeed ? 1 : 0,
      skillLadderNatureSkill ? 1 : 0,
      allPkm ? allPkm.length : 0
    ].join('|');
    if (_skillLadderRenderCache.key === cacheKey && _skillLadderRenderCache.html) {
      return _skillLadderRenderCache.html;
    }

    let globalMinProcs = Infinity;
    let globalMaxProcs = -Infinity;
    const trackEntriesMap = new Map();
    const isNum = q ? (/^\d+$/).test(q) : false;
    const qNum = isNum ? parseInt(q, 10) : NaN;
    const qPad = isNum ? q.padStart(3, '0') : '';

    for (let i = 0; i < allPkm.length; i++) {
      const p = allPkm[i];
      if (!p || isExcludedSkill(p.main_skill) || (typeof hasConfirmedSkillStats === 'function' && !hasConfirmedSkillStats(p))) continue;

      if (typeof skillLadderFinalOnly !== 'undefined' && skillLadderFinalOnly && typeof isPokemonSkillLadderFinalEvo === 'function' && !isPokemonSkillLadderFinalEvo(p)) continue;

      const spec = p.specialty || '';
      if (skillLadderSpecialtyFilter === 'SKILL' && !spec.includes('技能') && spec !== 'Skills' && spec !== 'Skill') continue;
      if (skillLadderSpecialtyFilter === 'BERRY' && !spec.includes('樹果') && spec !== 'Berries' && spec !== 'Berry') continue;
      if (skillLadderSpecialtyFilter === 'INGREDIENT' && !spec.includes('食材') && spec !== 'Ingredients' && spec !== 'Ingredient') continue;

      if (q) {
        let matched = false;
        if (typeof matchesLadderSearch === 'function') {
          matched = matchesLadderSearch(p.name_cn || p.name, p.name_en, q);
        }
        if (!matched) {
          const nCn = (p.name_cn || p.name || '').toLowerCase();
          const nEn = (p.name_en || '').toLowerCase();
          const nJp = (p.name_jp || '').toLowerCase();
          const pId = String(p.id || '');
          const pNo = String(p.formatted_no || '');
          const numMatch = isNum && (parseInt(pId, 10) === qNum || pId === q || pNo === q || pNo === qPad || pId.padStart(3, '0') === qPad);
          const nSimp = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.toSimplified === 'function' && p.name_cn)
            ? window.I18N.toSimplified(p.name_cn).toLowerCase()
            : '';
          matched = nCn.includes(q) || nEn.includes(q) || (nJp && nJp.includes(q)) || (nSimp && nSimp.includes(q)) || !!numMatch;
        }
        if (!matched) continue;
      }

      const tracks = getSkillTracks(p.main_skill);
      if (!tracks || tracks.length === 0) continue;

      const calcRes = getPokemonSkillLadderProcs(p);
      if (!calcRes) continue;

      const specStr = p.specialty || '技能';
      const specKey = (specStr.includes('樹果') || specStr === 'Berries') ? 'berry'
        : (specStr.includes('食材') || specStr === 'Ingredients') ? 'ingredient'
        : 'skill';
      const specDisplay = (specKey === 'berry')
        ? (window.I18N?.t?.('wiki.ldr_spec_berries') ?? '樹果型')
        : (specKey === 'ingredient')
          ? (window.I18N?.t?.('wiki.ldr_spec_ingredients') ?? '食材型')
          : (window.I18N?.t?.('wiki.ldr_spec_skills') ?? '技能型');

      const pkmDisplayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? window.I18N.getPokemonName(p.name_cn || p.name)
        : (window.I18N?.field?.(p, 'name') ?? (p.name_cn || p.name || p.name_en || ''));
      const skillName = p.main_skill || '';
      const skillDisplayName = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getMainSkillName === 'function')
        ? window.I18N.getMainSkillName(skillName)
        : skillName;
      const rawIconUrl = p.icon_url || (p.formatted_no ? 'https://www.serebii.net/pokemonsleep/pokemon/icon/' + p.formatted_no + '.png' : '');
      const iconUrl = (rawIconUrl && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(rawIconUrl)
        : rawIconUrl;
      const displayCount = calcRes.procs.toFixed(2);

      for (let tIdx = 0; tIdx < tracks.length; tIdx++) {
        const trackId = tracks[tIdx];
        const subInfo = typeof getSkillSubCategoryInfo === 'function'
          ? getSkillSubCategoryInfo(skillName, trackId)
          : { subKey: '', subLabel: '', fullLabel: skillDisplayName };
        const skillFullDisplay = typeof sanitizeSkillFullLabel === 'function'
          ? sanitizeSkillFullLabel(subInfo.fullLabel || skillDisplayName)
          : (subInfo.fullLabel || skillDisplayName);

        let arr = trackEntriesMap.get(trackId);
        if (!arr) {
          arr = [];
          trackEntriesMap.set(trackId, arr);
        }
        arr.push({
          p,
          procs: calcRes.procs,
          displayCount,
          calcRes,
          pkmDisplayName,
          specialtyKey: specKey,
          specialtyDisplay: specDisplay,
          skillName,
          skillDisplayName,
          skillFullDisplay,
          subKey: subInfo.subKey,
          subLabel: subInfo.subLabel,
          iconUrl,
          isTopNode: false
        });
      }
    }

    const processedTracks = SKILL_TRACK_DEFINITIONS.map(track => {
      const trackId = track.id;
      const trackName = window.I18N?.t?.(track.nameKey) ?? (window.I18N?.field?.(track, 'name') ?? (track.name_cn || track.name || ''));
      const trackDesc = window.I18N?.t?.(track.descKey) ?? (window.I18N?.field?.(track, 'desc') ?? (track.desc_cn || track.desc || ''));
      const nodes = trackEntriesMap.get(trackId) || [];

      nodes.sort((a, b) => b.procs - a.procs);
      if (nodes.length > 0) nodes[0].isTopNode = true;

      let visibleNodes = nodes;
      if (skillLadderTop15Only && visibleNodes.length > 10) {
        visibleNodes = visibleNodes.slice(0, 10);
      }

      visibleNodes.forEach(n => {
        if (n.procs < globalMinProcs) globalMinProcs = n.procs;
        if (n.procs > globalMaxProcs) globalMaxProcs = n.procs;
      });

      const trackMaxProcs = visibleNodes.length > 0 ? visibleNodes[0].procs : 0;

      return {
        track,
        trackId,
        trackName,
        trackDesc,
        nodes: visibleNodes,
        totalCount: nodes.length,
        trackMaxProcs,
        isTrackEmpty: visibleNodes.length === 0
      };
    });

    if (skillLadderSortOrder === 'PROCS_DESC') {
      processedTracks.sort((a, b) => b.trackMaxProcs - a.trackMaxProcs);
    } else if (skillLadderSortOrder === 'COUNT_DESC') {
      processedTracks.sort((a, b) => b.nodes.length - a.nodes.length);
    }

    // 每條軌道獨立排列：依次數由低到高等距分布於整條橫向天梯 (右側為次數最多)，
    // 不共用橫座標、不顯示次數/12h 標尺，避免低次數技能擠成一團。
    function getRankPosPct(idx, total) {
      if (total <= 1) return 50;
      const lo = 3;
      const hi = 97;
      return lo + ((total - 1 - idx) / (total - 1)) * (hi - lo);
    }

    const html = `
      <div class="wiki-coordinate-ladder-wrapper">
        <div class="wiki-coordinate-ladder wiki-skill-coordinate-ladder"
             onmouseover="window.WikiDB && window.WikiDB.handleLadderGroupHover && window.WikiDB.handleLadderGroupHover(event)"
             onmouseout="window.WikiDB && window.WikiDB.handleLadderGroupHoverOut && window.WikiDB.handleLadderGroupHoverOut(event)">
          ${processedTracks.map(({ track, trackName, trackDesc, nodes, isTrackEmpty }, trackIdx) => {
            const isTopTrack = trackIdx < 4;
            const popupDirectionClass = isTopTrack ? 'popup-down' : 'popup-up';

            return `
              <div class="ladder-track-row ${isTrackEmpty ? 'ladder-track-empty' : ''} ${isTopTrack ? 'ladder-track-top' : ''}" data-skill-track="${track.id}">
                <div class="ladder-track-header skill-ladder-track-header clickable-skill-header"
                     onclick="if(window.WikiSkillLadder&&typeof window.WikiSkillLadder.openCategoryModal==='function'){window.WikiSkillLadder.openCategoryModal('${_escapeHtml(track.id)}');}else if(window.WikiDB&&typeof window.WikiDB.openSkillRankingModal==='function'){window.WikiDB.openSkillRankingModal('${_escapeHtml(track.id)}');}"
                     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();if(window.WikiSkillLadder&&typeof window.WikiSkillLadder.openCategoryModal==='function'){window.WikiSkillLadder.openCategoryModal('${_escapeHtml(track.id)}');}else if(window.WikiDB&&typeof window.WikiDB.openSkillRankingModal==='function'){window.WikiDB.openSkillRankingModal('${_escapeHtml(track.id)}');}}"
                     role="button"
                     tabindex="0"
                     title="${_escapeHtml(trackName)} · ${_escapeHtml(trackDesc)} · ${window.I18N?.t?.('wiki.ldr_click_view_procs_rank') ?? '點擊查看發動次數排名'}">
                  <span class="skill-track-name-tag" style="color:${track.color};">
                    ${_escapeHtml(trackName)}
                  </span>
                  <span class="skill-track-count-tag text-secondary" style="display:none;">${nodes.length} ${window.I18N?.t?.('wiki.ldr_species_unit') ?? '種'}</span>
                </div>

                <div class="ladder-track-canvas">
                  <div class="ladder-track-line" style="left: 0; right: 0;"></div>

                  <div class="ladder-nodes-container" data-boundary-protection="clamp(12px, calc(100% - 12px))">
                    ${nodes.map((node, nodeIdx) => {
                      const basePosPct = getRankPosPct(nodeIdx, nodes.length);
                      const alignClass = basePosPct > 60 ? 'align-right' : (basePosPct < 40 ? 'align-left' : 'align-center');
                      const leftStyle = `clamp(20px, ${basePosPct.toFixed(2)}%, calc(100% - 20px))`;
                      const zIndex = node.isTopNode ? 50 : Math.max(40 - nodeIdx, 5);

                      const roundedIdealSec = Math.round(node.calcRes.idealIntervalSec);
                      const idealMin = Math.floor(roundedIdealSec / 60);
                      const idealSec = roundedIdealSec % 60;
                      const helpsDisplay = (node.calcRes.helps12h != null ? node.calcRes.helps12h : (43200 / node.calcRes.idealIntervalSec)).toFixed(1);

                      return `
                        <div class="ladder-node ${node.isTopNode ? 'node-top1' : ''} ${alignClass} ${popupDirectionClass} "
                             data-specialty="specialty-${node.specialtyKey}"
                             data-pkm="${_escapeHtml(node.p.name_cn || node.p.name)}"
                             data-pkm-group="pkm-${node.p.id}"
                             data-pkm-id="${node.p.id}"
                             style="left: ${leftStyle}; z-index: ${zIndex};">
                          <div class="node-avatar-wrapper">
                            <img src="${node.iconUrl}" class="node-avatar-img" alt="${_escapeHtml(node.pkmDisplayName)}" width="38" height="38" loading="lazy" decoding="async">
                          </div>
                          <div class="node-count-badge" title="${window.I18N?.t?.('wiki.ldr_12h_expected_triggers') ?? '日間 12h 預估發動次數：'}${node.displayCount}">
                            ${node.displayCount}
                          </div>

                          <div class="ladder-node-tooltip">
                            <div class="tooltip-yield-breakdown">
                              <div class="breakdown-row">
                                <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_main_skill_label') ?? '主技能：'}</span>
                                <span class="breakdown-val font-bold text-primary">${_escapeHtml(node.skillFullDisplay || node.skillDisplayName)}</span>
                              </div>
                              <div class="breakdown-row">
                                <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_baseline_label') ?? '試算基準：'}</span>
                                <span class="breakdown-val">${window.I18N?.t?.('wiki.ldr_skill_lv60_compact') ?? 'Lv.60 滿活力'}</span>
                              </div>
                              <div class="breakdown-row">
                                <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_base_rate_label') ?? '基礎機率：'}</span>
                                <span class="breakdown-val">${(node.calcRes.baseSkillRate * 100).toFixed(2)}%</span>
                              </div>
                              <div class="breakdown-row">
                                <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_final_rate_label') ?? '最終機率：'}</span>
                                <span class="breakdown-val text-accent font-bold">${(node.calcRes.finalSkillRate * 100).toFixed(2)}%</span>
                              </div>
                              <div class="breakdown-row">
                                <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_ideal_interval_label') ?? '滿活力間隔 (0.45x)：'}</span>
                                <span class="breakdown-val">${idealMin}${window.I18N?.t?.('wiki.ldr_min_unit') ?? '分'}${String(idealSec).padStart(2, '0')}${window.I18N?.t?.('wiki.ldr_sec_unit') ?? '秒'}</span>
                              </div>
                              <div class="breakdown-row">
                                <span class="breakdown-label">${window.I18N?.t?.('wiki.ldr_est_helps_12h_label') ?? '日間 12h 總幫忙次數：'}</span>
                                <span class="breakdown-val">${helpsDisplay} ${window.I18N?.t?.('wiki.ldr_helps_unit') ?? '次'}</span>
                              </div>
                            </div>
                            <div class="tooltip-detail" style="margin-top: 6px; text-align: center;">
                              <span class="text-success font-bold" style="font-size: 13.5px; letter-spacing: 0.3px;">${node.displayCount} ${window.I18N?.t?.('wiki.ldr_procs_12h_unit') ?? '次/12h'}</span>
                            </div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    _skillLadderRenderCache.key = cacheKey;
    _skillLadderRenderCache.html = html;
    return html;
  }

  function refreshSkillCoordinateLadder() {
    const container = document.getElementById('wiki-skill-ladder-coordinate');
    if (container) {
      container.innerHTML = renderSkillCoordinateLadder();
    }
    updateSkillLadderActiveFilterBadge();
  }

  function renderSkillLadderMobileHandle(currentWikiSubTab) {
    const isActive = currentWikiSubTab === 'skills_ladder';
    const fabLabel = window.I18N?.t?.('wiki.ldr_expand_skill_filter_fab') ?? '展開技能天梯篩選器';
    return `
      <!-- 右下懸浮技能天梯篩選按鈕 (Mobile FAB) -->
      <button type="button" id="skill-ladder-sidebar-bookmark-handle" class="sidebar-bookmark-handle sidebar-fab-btn ${isActive ? '' : 'drawer-open'}" onclick="window.WikiDB.openSkillLadderSidebar()" title="${fabLabel}" aria-label="${fabLabel}" style="${isActive ? 'display:flex;' : 'display:none;'}">
        <span class="bookmark-icon">
          <svg class="fab-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="21" x2="4" y2="14"></line>
            <line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line>
            <line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line>
            <line x1="9" y1="8" x2="15" y2="8"></line>
            <line x1="17" y1="16" x2="23" y2="16"></line>
          </svg>
        </span>
        <span id="skill-ladder-sidebar-bookmark-badge" class="sidebar-bookmark-badge" style="display:none;"></span>
      </button>
    `;
  }

  function renderSkillLadderSidebar(initialSkillLadderCollapsed, _legacyLangArg, subTab) {
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
    const currentSubTab = subTab || (typeof currentWikiSubTab !== 'undefined' ? currentWikiSubTab : (typeof window !== 'undefined' && typeof window.getCurrentSubTab === 'function' ? window.getCurrentSubTab() : 'skills_ladder'));
    const filterTitle = window.I18N?.t?.('wiki.ldr_filter_title') ?? '篩選器';
    const expandTitle = window.I18N?.t?.('wiki.ldr_expand_skill_sidebar') ?? '展開技能天梯篩選側邊欄';
    const collapseTitle = window.I18N?.t?.('wiki.ldr_collapse_sidebar') ?? '收合側邊欄';
    return `
      <aside id="skill-ladder-filter-sidebar" class="pokemon-filter-sidebar ladder-fixed-sidebar ${initialSkillLadderCollapsed}" style="${currentSubTab === 'skills_ladder' ? 'display:flex;' : 'display:none;'}" aria-label="${filterTitle}">
        ${!isMobileH5 ? `
          <button type="button" id="skill-ladder-sidebar-bookmark-handle" class="sidebar-bookmark-handle" onclick="window.WikiDB.toggleSkillLadderSidebar(true)" title="${expandTitle}" aria-label="${expandTitle}">
            <span class="bookmark-icon">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
            </span>
            <span class="bookmark-text">${window.I18N?.t?.('wiki.ldr_filter_bookmark') ?? '篩選'}</span>
            <span class="bookmark-arrow">◀</span>
            <span id="skill-ladder-sidebar-bookmark-badge" class="sidebar-bookmark-badge" style="display:none;"></span>
          </button>
        ` : ''}

        <div class="sidebar-header">
          <button type="button" id="skill-ladder-sidebar-close-btn" class="sidebar-close-btn" onclick="window.WikiDB.toggleSkillLadderSidebar(false)" title="${collapseTitle}" aria-label="${collapseTitle}">◀</button>
          <div class="sidebar-title-group" style="display:flex;align-items:center;gap:6px;">
            <span class="sidebar-title">${filterTitle}</span>
            <span class="skill-ladder-baseline-tag" title="${window.I18N?.t?.('wiki.ldr_skill_baseline_tooltip') ?? '基準：Lv.60 滿活力 (0.45x) 12小時'}">Lv.60</span>
            <button type="button" class="pokedex-formula-help-btn ladder-formula-help-btn" onclick="window.WikiDB.toggleSkillLadderEnergyHelp(event)" title="${window.I18N?.t?.('wiki.ldr_skill_baseline_tooltip') ?? '基準：Lv.60 滿活力 (0.45x) 12小時'}" aria-label="Skill Ladder Energy Info">?</button>
          </div>
          <button type="button" id="skill-ladder-reset-all-btn" class="sidebar-reset-btn" onclick="window.WikiDB.resetSkillLadderFilters()" title="${window.I18N?.t?.('wiki.ldr_reset_all_title') ?? '重設所有條件'}">${window.I18N?.t?.('wiki.ldr_reset') ?? '重設'}</button>

          <div id="skill-ladder-energy-help-popover" class="ladder-energy-help-popover" style="display:none;" role="tooltip">
            <div class="pokedex-energy-help-backdrop" onclick="window.WikiDB.closeSkillLadderEnergyHelp(event)"></div>
            <div class="pokedex-energy-help-bubble ladder-energy-help-bubble">
              <div class="energy-help-title font-bold">${window.I18N?.t?.('wiki.ldr_skill_help_title') ?? '天梯基準：Lv.60 滿活力 (12h)'}</div>
              <div class="energy-help-body">
                ${window.I18N?.t?.('wiki.ldr_skill_help_body') ?? '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算日間 12 小時主技能發動次數：43200 / (有效間隔 * 0.45) * 最終技能機率。'}
              </div>
            </div>
          </div>
        </div>

        <div class="sidebar-scrollable-content">
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ldr_search_pokemon') ?? '搜尋寶可夢'}</span>
              <button type="button" id="skill-ladder-search-clear-btn" class="sidebar-section-clear-btn" style="${(typeof getSkillLadderSearchQuery === 'function' && getSkillLadderSearchQuery()) ? 'display:inline-block;' : 'display:none;'}" onclick="window.WikiDB.clearSkillLadderSearch()">${window.I18N?.t?.('wiki.ldr_clear_input') ?? '清空'}</button>
            </div>
            <div class="sidebar-search-box" style="margin-top: 4px;">
              <span class="sidebar-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7"></circle>
                  <line x1="21" y1="21" x2="16.5" y2="16.5"></line>
                </svg>
              </span>
              <input type="text" id="skill-ladder-pkm-search-input" class="sidebar-search-input" placeholder="${window.I18N?.t?.('wiki.ldr_search_placeholder') ?? '搜尋寶可夢名稱...'}" value="${(typeof getSkillLadderSearchQuery === 'function' ? getSkillLadderSearchQuery() : '')}" oninput="window.WikiDB.onSkillLadderSearchInput(this.value)">
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ldr_track_sorting') ?? '天梯軌道排序'}</span>
              <label class="ladder-top15-switch-label" title="${window.I18N?.t?.('wiki.ldr_top10_tooltip') ?? '預設開啟前10名排行'}">
                <input type="checkbox" id="skill-ladder-top15-switch" class="ladder-switch-input" ${(typeof getSkillLadderTop15Only === 'function' ? getSkillLadderTop15Only() : true) ? 'checked' : ''} onchange="window.WikiDB.toggleSkillLadderTop15(this.checked)">
                <span class="ladder-switch-slider"></span>
                <span class="ladder-switch-text">${window.I18N?.t?.('wiki.ldr_top10') ?? '前10名'}</span>
              </label>
            </div>
            <div class="sidebar-skills-list sidebar-2col-tags">
              <button type="button" class="tag-btn ${(typeof getSkillLadderSortOrder === 'function' && getSkillLadderSortOrder() === 'DEFAULT') ? 'active' : ''}" data-skill-sort-order="DEFAULT" onclick="window.WikiDB.setSkillLadderSortOrder('DEFAULT')">${window.I18N?.t?.('wiki.ldr_sort_default') ?? '預設分類'}</button>
              <button type="button" class="tag-btn ${(typeof getSkillLadderSortOrder === 'function' && getSkillLadderSortOrder() === 'PROCS_DESC') ? 'active' : ''}" data-skill-sort-order="PROCS_DESC" onclick="window.WikiDB.setSkillLadderSortOrder('PROCS_DESC')">${window.I18N?.t?.('wiki.ldr_sort_procs_desc') ?? '次數：多到少'}</button>
              <button type="button" class="tag-btn ${(typeof getSkillLadderSortOrder === 'function' && getSkillLadderSortOrder() === 'COUNT_DESC') ? 'active' : ''}" data-skill-sort-order="COUNT_DESC" onclick="window.WikiDB.setSkillLadderSortOrder('COUNT_DESC')">${window.I18N?.t?.('wiki.ldr_sort_count_desc') ?? '數量：多到少'}</button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ldr_specialty_type') ?? '寶可夢專長'}</span>
              <label class="ladder-top15-switch-label" title="${window.I18N?.t?.('wiki.ldr_final_evo_tooltip') ?? '僅保留最終進化寶可夢'}">
                <input type="checkbox" id="skill-ladder-final-only-switch" class="ladder-switch-input" ${(typeof getSkillLadderFinalOnly === 'function' ? getSkillLadderFinalOnly() : true) ? 'checked' : ''} onchange="window.WikiDB.toggleSkillLadderFinalOnly(this.checked)">
                <span class="ladder-switch-slider"></span>
                <span class="ladder-switch-text">${window.I18N?.t?.('wiki.ldr_final_evo') ?? '最終進化'}</span>
              </label>
            </div>
            <div class="sidebar-skills-list">
              <button type="button" class="tag-btn ${(typeof getSkillLadderSpecialtyFilter === 'function' && getSkillLadderSpecialtyFilter() === 'ALL') ? 'active' : ''}" data-skill-specialty-filter="ALL" onclick="window.WikiDB.setSkillLadderSpecialtyFilter('ALL')">${window.I18N?.t?.('wiki.ldr_all') ?? '全部'}</button>
              <button type="button" class="tag-btn ${(typeof getSkillLadderSpecialtyFilter === 'function' && getSkillLadderSpecialtyFilter() === 'SKILL') ? 'active' : ''}" data-skill-specialty-filter="SKILL" onclick="window.WikiDB.setSkillLadderSpecialtyFilter('SKILL')">${window.I18N?.t?.('wiki.ldr_spec_skill_short') ?? '技能型'}</button>
              <button type="button" class="tag-btn ${(typeof getSkillLadderSpecialtyFilter === 'function' && getSkillLadderSpecialtyFilter() === 'BERRY') ? 'active' : ''}" data-skill-specialty-filter="BERRY" onclick="window.WikiDB.setSkillLadderSpecialtyFilter('BERRY')">${window.I18N?.t?.('wiki.ldr_spec_berry_short') ?? '樹果型'}</button>
              <button type="button" class="tag-btn ${(typeof getSkillLadderSpecialtyFilter === 'function' && getSkillLadderSpecialtyFilter() === 'INGREDIENT') ? 'active' : ''}" data-skill-specialty-filter="INGREDIENT" onclick="window.WikiDB.setSkillLadderSpecialtyFilter('INGREDIENT')">${window.I18N?.t?.('wiki.ldr_spec_ing_short') ?? '食材型'}</button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ldr_subskills_sim') ?? '副技能補正模擬'}</span>
            </div>
            <div class="sidebar-skills-list sidebar-2col-tags">
              <button type="button" class="tag-btn ${typeof isSkillLadderSpeedM !== 'undefined' && isSkillLadderSpeedM ? 'active' : ''}" id="skill-ladder-speed-m-toggle" data-skill-subskill-boost="SPEED_M" onclick="window.WikiDB.toggleSkillLadderSubskill('SPEED_M')">${window.I18N?.t?.('wiki.ldr_speed_m') ?? '幫忙速度M'}</button>
              <button type="button" class="tag-btn ${typeof isSkillLadderSpeedS !== 'undefined' && isSkillLadderSpeedS ? 'active' : ''}" id="skill-ladder-speed-s-toggle" data-skill-subskill-boost="SPEED_S" onclick="window.WikiDB.toggleSkillLadderSubskill('SPEED_S')">${window.I18N?.t?.('wiki.ldr_speed_s') ?? '幫忙速度S'}</button>
              <button type="button" class="tag-btn ${typeof isSkillLadderSkillM !== 'undefined' && isSkillLadderSkillM ? 'active' : ''}" id="skill-ladder-skill-m-toggle" data-skill-subskill-boost="SKILL_M" onclick="window.WikiDB.toggleSkillLadderSubskill('SKILL_M')">${window.I18N?.t?.('wiki.ldr_skill_m') ?? '技能機率M'}</button>
              <button type="button" class="tag-btn ${typeof isSkillLadderSkillS !== 'undefined' && isSkillLadderSkillS ? 'active' : ''}" id="skill-ladder-skill-s-toggle" data-skill-subskill-boost="SKILL_S" onclick="window.WikiDB.toggleSkillLadderSubskill('SKILL_S')">${window.I18N?.t?.('wiki.ldr_skill_s') ?? '技能機率S'}</button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ldr_nature_sim') ?? '性格補正模擬'}</span>
            </div>
            <div class="sidebar-skills-list sidebar-2col-tags">
              <button type="button" class="tag-btn ${(typeof getSkillLadderNature === 'function' && getSkillLadderNature() === 'SPEED') ? 'active' : ''}" data-skill-nature-filter="SPEED" onclick="window.WikiDB.toggleSkillLadderNatureFilter('SPEED')">${window.I18N?.t?.('wiki.ldr_nature_speed') ?? '幫忙速度▲'}</button>
              <button type="button" class="tag-btn ${(typeof getSkillLadderNature === 'function' && getSkillLadderNature() === 'SKILL') ? 'active' : ''}" data-skill-nature-filter="SKILL" onclick="window.WikiDB.toggleSkillLadderNatureFilter('SKILL')">${window.I18N?.t?.('wiki.ldr_nature_skill') ?? '技能機率▲'}</button>
            </div>
          </div>
        </div>
      </aside>
    `;
  }

  function attachSkillLadderExports(wikiExport, targetWindow) {
    const methods = {
      toggleSkillLadderSidebar: toggleSkillLadderSidebar,
      openSkillLadderSidebar: openSkillLadderSidebar,
      closeSkillLadderSidebar: closeSkillLadderSidebar,
      toggleSkillLadderEnergyHelp: toggleSkillLadderEnergyHelp,
      closeSkillLadderEnergyHelp: closeSkillLadderEnergyHelp,
      resetSkillLadderFilters: resetSkillLadderFilters,
      onSkillLadderSearch: onSkillLadderSearch,
      onSkillLadderSearchInput: typeof onSkillLadderSearchInput === 'function' ? onSkillLadderSearchInput : onSkillLadderSearch,
      setSkillLadderSearchQuery: setSkillLadderSearchQuery,
      getSkillLadderSearchQuery: getSkillLadderSearchQuery,
      clearSkillLadderSearch: clearSkillLadderSearch,
      toggleSkillLadderTop15: toggleSkillLadderTop15,
      getSkillLadderTop15Only: getSkillLadderTop15Only,
      toggleSkillLadderFinalOnly: typeof toggleSkillLadderFinalOnly === 'function' ? toggleSkillLadderFinalOnly : null,
      getSkillLadderFinalOnly: typeof getSkillLadderFinalOnly === 'function' ? getSkillLadderFinalOnly : null,
      isPokemonSkillLadderFinalEvo: typeof isPokemonSkillLadderFinalEvo === 'function' ? isPokemonSkillLadderFinalEvo : null,
      openSkillRankingModal: typeof openSkillRankingModal === 'function' ? openSkillRankingModal : null,
      openSkillLadderCategoryModal: typeof openSkillLadderCategoryModal === 'function' ? openSkillLadderCategoryModal : (typeof openSkillRankingModal === 'function' ? openSkillRankingModal : null),
      openCategoryModal: typeof openSkillLadderCategoryModal === 'function' ? openSkillLadderCategoryModal : (typeof openSkillRankingModal === 'function' ? openSkillRankingModal : null),
      closeSkillRankingModal: typeof closeSkillRankingModal === 'function' ? closeSkillRankingModal : null,
      setSkillLadderSortOrder: setSkillLadderSortOrder,
      getSkillLadderSortOrder: getSkillLadderSortOrder,
      setSkillLadderSpecialtyFilter: setSkillLadderSpecialtyFilter,
      getSkillLadderSpecialtyFilter: getSkillLadderSpecialtyFilter,
      toggleSkillLadderSubskill: toggleSkillLadderSubskill,
      toggleSkillLadderNatureFilter: toggleSkillLadderNatureFilter,
      getSkillLadderNature: getSkillLadderNature,
      refreshSkillCoordinateLadder: refreshSkillCoordinateLadder,
      renderSkillCoordinateLadder: renderSkillCoordinateLadder,
      updateSkillLadderActiveFilterBadge: updateSkillLadderActiveFilterBadge,
      POKEMON_SKILLS_BASELINE_DATA: typeof POKEMON_SKILLS_BASELINE_DATA !== 'undefined' ? POKEMON_SKILLS_BASELINE_DATA : [],
      SKILL_TRACK_DEFINITIONS: typeof SKILL_TRACK_DEFINITIONS !== 'undefined' ? SKILL_TRACK_DEFINITIONS : [],
      COMPOSITE_SKILL_TRACKS: typeof COMPOSITE_SKILL_TRACKS !== 'undefined' ? COMPOSITE_SKILL_TRACKS : {},
      getPokemonSkillLadderProcs: typeof getPokemonSkillLadderProcs === 'function' ? getPokemonSkillLadderProcs : null,
      isExcludedSkill: typeof isExcludedSkill === 'function' ? isExcludedSkill : null,
      getSkillTracks: typeof getSkillTracks === 'function' ? getSkillTracks : null,
      getSkillSubCategoryInfo: typeof getSkillSubCategoryInfo === 'function' ? getSkillSubCategoryInfo : null,
      getSkillLadderSpecialtyIcon: typeof getSkillLadderSpecialtyIcon === 'function' ? getSkillLadderSpecialtyIcon : null
    };

    if (wikiExport && typeof wikiExport === 'object') {
      Object.assign(wikiExport, methods);
    }
    if (targetWindow && typeof targetWindow === 'object') {
      Object.assign(targetWindow, methods);
    }
  }

  const _WIKI_RENDER_FALLBACK_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

  // 渲染樹果與食材基礎能量看板 (極簡無名無滾輪 18 格全展開版 + 等級滑桿、島嶼加成與順果 2x 開關)
  function renderValuesBoard() {
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    const caps = typeof _getWikiCaps === 'function' ? _getWikiCaps() : ((gc && gc.getCaps) ? gc.getCaps() : _WIKI_RENDER_FALLBACK_CAPS);
    const pokeCap = caps.POKEMON_LEVEL_CAP || _WIKI_RENDER_FALLBACK_CAPS.POKEMON_LEVEL_CAP;
    const islandCap = caps.ISLAND_BONUS_CAP !== undefined ? caps.ISLAND_BONUS_CAP : _WIKI_RENDER_FALLBACK_CAPS.ISLAND_BONUS_CAP;
    const islandStep = caps.ISLAND_BONUS_STEP || _WIKI_RENDER_FALLBACK_CAPS.ISLAND_BONUS_STEP;
    const sortedBerries = (gc && typeof gc.sortBerriesByEnergyAsc === 'function')
      ? gc.sortBerriesByEnergyAsc(BERRY_VALUES_DATA, b => b.id || b.name)
      : BERRY_VALUES_DATA;
    const sortedIngredients = (gc && typeof gc.sortIngredientsByEnergyAsc === 'function')
      ? gc.sortIngredientsByEnergyAsc(INGREDIENT_VALUES_DATA, ing => ing.name || ing.id)
      : INGREDIENT_VALUES_DATA;
    currentBerryLevel = Math.min(Math.max(currentBerryLevel || 1, 1), pokeCap);
    currentIslandBonus = Math.min(Math.max(currentIslandBonus || 0, 0), islandCap);
    return `
      <div class="values-horizontal-container">
        <!-- 區塊 1：樹果基礎能量庫 (Lv.1 ~ Lv.${pokeCap} + 島嶼加成 0~${islandCap}% 動態試算 + 雙行 1x/2x 展示) -->
        <div class="values-horizontal-section">
          <div class="values-section-header">
            <div class="values-section-title-group">
              <span class="values-section-badge berry-badge">${window.I18N?.t?.('wiki.ui_berry_power') ?? '樹果能量庫'}</span>
            </div>

            <!-- 等級滑桿與島嶼加成控制器 -->
            <div class="berry-calc-controls">
              <!-- 寶可夢等級滑桿 (1 ~ ${pokeCap}) -->
              <div class="berry-control-group">
                <label for="berry-level-slider" class="berry-control-label">
                  ${window.I18N?.t?.('wiki.ui_level_colon') ?? '等級：'}<span id="berry-level-display" class="berry-level-tag">Lv. ${currentBerryLevel}</span>
                </label>
                <input type="range" id="berry-level-slider" min="1" max="${pokeCap}" value="${currentBerryLevel}" step="1" class="berry-slider">
              </div>

              <!-- 島嶼加成滑桿 (0% ~ ${islandCap}%) -->
              <div class="berry-control-group">
                <label for="berry-island-slider" class="berry-control-label">
                  ${window.I18N?.t?.('wiki.ui_island_bonus_colon') ?? '島嶼加成：'}<span id="berry-island-display" class="berry-island-tag">+${currentIslandBonus}%</span>
                </label>
                <input type="range" id="berry-island-slider" min="0" max="${islandCap}" value="${currentIslandBonus}" step="${islandStep}" class="berry-slider island-slider">
              </div>
            </div>
          </div>

          <div id="values-berry-grid" class="values-compact-grid values-berry-grid">
            ${sortedBerries.map(b => {
              const energy1x = calcBerryEnergy(b.energy, currentBerryLevel, currentIslandBonus, false);
              const energy2x = calcBerryEnergy(b.energy, currentBerryLevel, currentIslandBonus, true);
              const bName = window.I18N?.getBerryName?.(b.name) || (window.I18N?.text?.(b.name) ?? b.name);
              const bType = window.I18N?.getTypeName?.(b.type) || (window.I18N?.text?.(b.type) ?? b.type);
              const bonusStr = currentIslandBonus > 0 ? (window.I18N?.t?.('wiki.ui_island_bonus_inline', { bonus: currentIslandBonus }) ?? ` +${currentIslandBonus}%島嶼`) : '';
              const bIconUrl = (b.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
                ? window.resolveLocalAssetUrl(b.icon)
                : (b.icon || '');
              return `
                <div class="value-compact-node" title="${bName} (${bType}) - Lv.${currentBerryLevel}${bonusStr} | ${window.I18N?.t?.('wiki.ui_base_label') ?? '基礎'}: ${energy1x} / ${window.I18N?.t?.('wiki.ui_fav_2x') ?? '順果 2x'}: ${energy2x}">
                  <img src="${bIconUrl}" class="value-compact-icon" alt="${bName}" width="32" height="32" loading="lazy" decoding="async">
                  <span class="value-compact-energy berry-val" title="${window.I18N?.t?.('wiki.ui_base_energy_1x') ?? '基礎能量 (1x)'}"><span class="energy-multiplier-prefix">1x</span> ${energy1x}</span>
                  <span class="value-compact-energy berry-val-fav" title="${window.I18N?.t?.('wiki.ui_fav_energy_2x') ?? '順果 2x 能量'}"><span class="energy-multiplier-prefix">2x</span> ${energy2x}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 區塊 2：食材基礎庫 (90 ~ 342) -->
        <div class="values-horizontal-section wiki-mt-8">
          <div class="values-section-header">
            <div class="values-section-title-group">
              <span class="values-section-badge ing-badge">${window.I18N?.t?.('wiki.ui_ing_base_values') ?? '食材基礎庫'}</span>
            </div>
          </div>

          <div class="values-compact-grid values-ing-grid">
            ${sortedIngredients.map(ing => {
              const ingName = window.I18N?.getIngredientName?.(ing.name) || (window.I18N?.pick?.({ 'zh-TW': ing.name, 'en-US': ing.enName || ing.name }) ?? ing.name);
              const ingIcon = (ing.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
                ? window.resolveLocalAssetUrl(ing.icon)
                : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function' && ing.icon)
                  ? (window.mapExternalToLocalAsset(ing.icon) || ing.icon)
                  : ing.icon);
              return `
              <div class="value-compact-node ${ing.id === 'tail' ? 'value-tail-highlight' : ''}" title="${ingName} - ${window.I18N?.t?.('wiki.ui_base_energy') ?? '基礎能量'} ${ing.energy}">
                <img src="${ingIcon}" class="value-compact-icon" alt="${ingName}" width="32" height="32" loading="lazy" decoding="async">
                <span class="value-compact-energy ing-val">${ing.energy}</span>
              </div>
            `;}).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 方案 C: 渲染技能「精華單行速查 (Lv.1 -> Lv.Max)」與「縱向階梯清單（隨卡片點擊展開/收合）」
  function renderSkillHeroAndStepper(skillId, levelsData, unitLabel, maxLv = 7) {
    if (!levelsData || levelsData.length === 0) return '';

    const actualMaxLv = levelsData.length;
    const baseVal = levelsData[0];
    const maxVal = levelsData[actualMaxLv - 1];

    return `
      <!-- 精華單行速查 (無外框、無emoji、單行極簡展示) -->
      <div class="skill-hero-summary single-line">
        <span class="hero-stat-item">
          <span class="hero-lv-label">Lv.1</span>
          <span class="hero-val-text" id="hero-base-${skillId}">${baseVal}</span>
        </span>
        <span class="hero-arrow-icon">&rarr;</span>
        <span class="hero-stat-item item-max">
          <span class="hero-lv-label tag-max">Lv.${actualMaxLv}</span>
          <span class="hero-val-text val-max" id="hero-max-${skillId}">${maxVal}</span>
        </span>
      </div>

      <!-- 展開後的縱向階梯列表 (隨卡片 .is-expanded 狀態展開/收合) -->
      <div id="skill-stepper-${skillId}" class="skill-stepper-list">
        ${levelsData.map((val, idx) => {
          const lv = idx + 1;
          const isMax = lv === actualMaxLv;
          return `
            <div class="skill-step-item ${isMax ? 'item-max' : ''}">
              <span class="step-tag-badge">Lv.${lv}</span>
              <span class="step-val-text">${val}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 渲染技能卡片 (方案 C: 精華看板 + 點擊卡片展開/收合階梯)
  function renderSkillsCards(skills) {
    const catNameMap = {
      energy: window.I18N?.t?.('wiki.ui_cat_energy') ?? '能量系',
      energy_heal: window.I18N?.t?.('wiki.ui_cat_energy_heal') ?? '活力系',
      ingredient: window.I18N?.t?.('wiki.ui_cat_ingredient') ?? '食材與料理',
      special: window.I18N?.t?.('wiki.ui_cat_special') ?? '神獸與特殊專屬',
      shards: window.I18N?.t?.('wiki.ui_cat_shards') ?? '夢之碎片'
    };
    const typeParen = window.I18N?.t?.('wiki.ui_type_paren') ?? '（屬性）';
    const timesSuffix = window.I18N?.t?.('wiki.ui_times_suffix') ?? '次';
    const helpsUnit = window.I18N?.t?.('wiki.ui_helps_unit') ?? '次幫忙';
    const helpsShort = window.I18N?.t?.('wiki.ui_helps_short') ?? '次';

    return skills.map(skill => {
      let valuesHtml = '';
      const rawSkillName = skill.name || skill.id;
      let skillName = window.I18N?.getMainSkillName?.(rawSkillName) || (window.I18N?.field?.(skill, 'name') ?? rawSkillName);
      skillName = skillName.replace(/[（\(]\s*(?:屬性|属性)\s*[）\)]/g, typeParen);
      const catLabel = catNameMap[skill.category] || (window.I18N?.field?.(skill, 'catName') ?? skill.catName);
      const unitLabel = skill.unit_en
        ? (window.I18N?.field?.(skill, 'unit') ?? skill.unit)
        : (skill.unit.includes('能量') ? (window.I18N?.t?.('wiki.ui_unit_strength') ?? skill.unit)
          : skill.unit.includes('食材') ? (window.I18N?.t?.('wiki.ui_unit_ingredients') ?? skill.unit)
          : skill.unit.includes('次') ? (window.I18N?.t?.('wiki.ui_unit_helps') ?? skill.unit)
          : skill.unit === ' 點' ? (window.I18N?.t?.('wiki.ui_unit_points') ?? skill.unit)
          : skill.unit.includes('點') ? (window.I18N?.t?.('wiki.ui_unit_energy') ?? skill.unit)
          : (window.I18N?.text?.(skill.unit) ?? skill.unit));

      if (skill.hasStackMatrix) {
        const sampleStrings = skill.matrix[10].vals.map(v => `${v.toLocaleString()} ${unitLabel}`);
        valuesHtml = `
          <div class="skill-interactive-section">
            <div class="stack-selector-row">
              <span class="stack-selector-label">${window.I18N?.t?.('wiki.ui_stack_count_label') ?? '蓄力次數切換：'}</span>
              <div class="stack-chips-group" id="charge-stack-chips">
                ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => `
                  <button type="button" class="stack-chip-btn ${s === 10 ? 'active' : ''}" data-stack-target="${s}" onclick="window.WikiDB.switchStack(${s})">${s}${timesSuffix}</button>
                `).join('')}
              </div>
            </div>

            ${renderSkillHeroAndStepper(skill.id, sampleStrings, unitLabel, 7)}

            <!-- 展開完整對照表按鈕 -->
            <div class="wiki-mt-8">
              <button type="button" class="wiki-toggle-detail-btn" data-toggle-target="charge-matrix-table" onclick="window.WikiDB.toggleDetail('charge-matrix-table')">
                ${window.I18N?.t?.('wiki.ui_toggle_stack_matrix') ?? '展開 / 收合完整 0~10 次蓄力數值表'}
              </button>
            </div>

            <div id="charge-matrix-table" class="wiki-table-wrapper wiki-mt-6" style="display: none;">
              <table class="wiki-mini-table">
                <thead>
                  <tr>
                    <th>${window.I18N?.t?.('wiki.ui_stacks_th') ?? '蓄力'}</th>
                    ${[1, 2, 3, 4, 5, 6, 7].map(lv => `<th>Lv.${lv}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${skill.matrix.map(m => `
                    <tr class="${m.stacks === 10 ? 'row-highlight' : ''}">
                      <td class="font-bold text-accent">${m.stacks}${timesSuffix}</td>
                      ${m.vals.map(v => `<td>${v.toLocaleString()}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (skill.hasTypeKindsMatrix) {
        const sampleStrings = skill.matrix[5].vals.map(v => `${v} ${helpsUnit}`);
        valuesHtml = `
          <div class="skill-interactive-section">
            <div class="stack-selector-row">
              <span class="stack-selector-label">${window.I18N?.t?.('wiki.ui_same_type_label') ?? '同屬性種類數：'}</span>
              <div class="stack-chips-group" id="helper-boost-chips">
                ${[0, 1, 2, 3, 4, 5].map(k => `
                  <button type="button" class="stack-chip-btn ${k === 5 ? 'active' : ''}" data-boost-kind="${k}" onclick="window.WikiDB.switchBoost(${k})">${k} ${window.I18N?.t?.('wiki.ui_types_unit') ?? '種類'}</button>
                `).join('')}
              </div>
            </div>

            ${renderSkillHeroAndStepper(skill.id, sampleStrings, unitLabel, 6)}

            <!-- 展開完整對照表按鈕 -->
            <div class="wiki-mt-8">
              <button type="button" class="wiki-toggle-detail-btn" data-toggle-target="helper-boost-table" onclick="window.WikiDB.toggleDetail('helper-boost-table')">
                ${window.I18N?.t?.('wiki.ui_toggle_boost_matrix') ?? '展開 / 收合完整 0~5 種類對照表'}
              </button>
            </div>

            <div id="helper-boost-table" class="wiki-table-wrapper wiki-mt-8" style="display: none;">
              <table class="wiki-mini-table">
                <thead>
                  <tr>
                    <th>${window.I18N?.t?.('wiki.ui_same_type_th') ?? '同屬種類'}</th>
                    ${[1, 2, 3, 4, 5, 6].map(lv => `<th>Lv.${lv}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${skill.matrix.map(m => `
                    <tr class="${(m.kinds === '5 種類' || m.kinds_en === '5 Species') ? 'row-highlight' : ''}">
                      <td class="font-bold text-accent">${window.I18N?.field?.(m, 'kinds') ?? m.kinds}</td>
                      ${m.vals.map(v => `<td>${v} ${helpsShort}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (skill.hasMoonlightChips) {
        const mlStrings = skill.selfValues.map((v, i) =>
          window.I18N?.t?.('wiki.ui_moonlight_fmt', { self: v, team: skill.teamValues[i], unit: unitLabel.trim() })
          ?? `自${v}+他${skill.teamValues[i]}${unitLabel.trim()}`
        );
        valuesHtml = renderSkillHeroAndStepper(skill.id, mlStrings, unitLabel, 6);
      } else if (skill.hasLunarPrayerMatrix) {
        const lpStrings = skill.healValues.map((v, i) => {
          const formula = skill.berryFormulas ? skill.berryFormulas[i] : ["14+2n", "19+3n", "24+4n", "29+5n", "30+7n", "32+9n"][i];
          return window.I18N?.t?.('wiki.ui_lunar_fmt', { val: v, formula }) ?? `全隊${v}點+${formula}`;
        });
        valuesHtml = `
          ${renderSkillHeroAndStepper(skill.id, lpStrings, unitLabel, 6)}

          <!-- 展開完整 1~5 種類隊友樹果對照表按鈕 -->
          <div class="wiki-mt-6">
            <button type="button" class="wiki-toggle-detail-btn" data-toggle-target="lunar-prayer-table" onclick="window.WikiDB.toggleDetail('lunar-prayer-table')">
              ${window.I18N?.t?.('wiki.ui_toggle_lunar_table') ?? '展開 / 收合 1~5 種類隊友樹果表'}
            </button>
          </div>

          <div id="lunar-prayer-table" class="wiki-table-wrapper wiki-mt-6" style="display: none;">
            <table class="wiki-mini-table">
              <thead>
                <tr>
                  <th class="wiki-nowrap">${window.I18N?.t?.('wiki.ui_species_th') ?? '種類'}</th>
                  ${[1, 2, 3, 4, 5, 6].map(lv => `<th>Lv.${lv}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${skill.berryMatrix.map((m, idx) => `
                  <tr class="${idx === 4 ? 'row-highlight' : ''}">
                    <td class="font-bold text-accent wiki-nowrap">${window.I18N?.field?.(m, 'kinds') ?? m.kinds}</td>
                    ${m.vals.map(v => `<td class="wiki-mini-td-compact">${v}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      } else if (skill.hasIngredientDrawMatrix) {
        const ingStrings = skill.values.map(v => `${v}${unitLabel.trim()}`);
        valuesHtml = `
          ${renderSkillHeroAndStepper(skill.id, ingStrings, unitLabel, skill.maxLevel || 7)}

          <!-- 展開各寶可夢專屬食材池對照表按鈕 -->
          <div class="wiki-mt-6">
            <button type="button" class="wiki-toggle-detail-btn" data-toggle-target="ing-draw-matrix-table" onclick="window.WikiDB.toggleDetail('ing-draw-matrix-table')">
              ${window.I18N?.t?.('wiki.ui_toggle_ing_draw') ?? '展開 / 收合 各寶可夢「專屬食材池」對照表'}
            </button>
          </div>

          <div id="ing-draw-matrix-table" class="wiki-table-wrapper wiki-mt-6" style="display: none;">
            <table class="wiki-mini-table">
              <thead>
                <tr>
                  <th class="wiki-th-pkm-icon">${window.I18N?.t?.('wiki.ui_pkm_proper') ?? '寶可夢'}</th>
                  <th>${window.I18N?.t?.('wiki.ui_skill_variant_th') ?? '主技能型態'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_candidate_ings_th') ?? '專屬食材候選池 (3~4種)'}</th>
                </tr>
              </thead>
              <tbody>
                ${INGREDIENT_DRAW_POKEMONS.map(p => {
                  const pName = window.I18N?.getPokemonName?.(p.name) || (window.I18N?.field?.(p, 'name') ?? p.name);
                  const pTitle = p.family
                    ? (window.I18N?.field?.(p, 'family') ?? p.family)
                    : pName;
                  const pSkill = window.I18N?.field?.(p, 'skill') ?? p.skill;
                  const pExtra = (p.id === 430 || p.id === 303) ? (window.I18N?.field?.(p, 'extraEffect') ?? p.extraEffect) : '';
                  return `
                  <tr>
                    <td class="wiki-td-draw-cell">
                      <img src="${(p.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(p.icon) : p.icon}" class="wiki-draw-pkm-img" width="34" height="34" loading="lazy" decoding="async" alt="${pName}" title="${pTitle}">
                    </td>
                    <td class="wiki-td-draw-skill">
                      <span class="wiki-skill-badge skill-badge-blue">${pSkill}</span>
                      ${pExtra ? `<div class="wiki-draw-extra-note">${pExtra}</div>` : ''}
                    </td>
                    <td class="wiki-td-draw-cell">
                      <div class="wiki-draw-ings-row">
                        ${p.ingredients.map(ig => {
                          const igName = window.I18N?.getIngredientName?.(ig.name) || (window.I18N?.field?.(ig, 'name') ?? ig.name);
                          return `
                          <div class="wiki-ing-badge wiki-draw-ing-badge" title="${igName}">
                            <img src="${(ig.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') ? window.resolveLocalAssetUrl(ig.icon) : ig.icon}" class="wiki-draw-ing-img" width="24" height="24" loading="lazy" decoding="async" alt="${igName}">
                          </div>
                        `;}).join('')}
                      </div>
                    </td>
                  </tr>
                `;})}
              </tbody>
            </table>
          </div>
        `;
      } else if (skill.hasDualValues) {
        const dualStrings = skill.selfValues.map((v, i) => `${v}+${skill.teamValues[i]}*4`);
        valuesHtml = renderSkillHeroAndStepper(skill.id, dualStrings, unitLabel, skill.selfValues.length);
      } else if (skill.ranges) {
        const rangeStrings = skill.ranges.map(r => `${r.min.toLocaleString()}~${r.max.toLocaleString()}${unitLabel.trim()}`);
        valuesHtml = renderSkillHeroAndStepper(skill.id, rangeStrings, unitLabel, skill.ranges.length);
      } else if (skill.values) {
        const valStrings = skill.values.map(v => `${typeof v === 'number' ? v.toLocaleString() : v}${unitLabel.trim()}`);
        valuesHtml = renderSkillHeroAndStepper(skill.id, valStrings, unitLabel, skill.values.length);
      } else {
        valuesHtml = `<div class="skill-level-chip"><span class="level-val">${unitLabel}</span></div>`;
      }

      const skillDesc = window.I18N?.field?.(skill, 'desc') ?? skill.desc;
      const specialNote = skill.specialNote ? (window.I18N?.field?.(skill, 'specialNote') ?? skill.specialNote) : null;
      const penaltyNote = skill.penaltyNote ? (window.I18N?.field?.(skill, 'penaltyNote') ?? skill.penaltyNote) : null;

      const isVisible = currentSkillsCategory === 'all' || skill.category === currentSkillsCategory;
      return `
        <div class="wiki-skill-card clickable-card" id="skill-card-${skill.id}" data-category="${skill.category}" style="display: ${isVisible ? 'flex' : 'none'} !important;" onclick="window.WikiDB.toggleSkillCard(this, '${skill.id}', event)">
          <div class="skill-card-top">
            <div class="skill-title-badges">
              <h4 class="skill-name-text">${skillName}</h4>
              <span class="skill-cat-tag cat-${skill.category}">${catLabel}</span>
            </div>
            <div class="skill-top-right">
              <span class="skill-max-lv-badge">${window.I18N?.t?.('wiki.ui_max_lv_prefix') ?? '上限 Lv.'}${skill.maxLevel}</span>
              <span class="skill-card-chevron">▾</span>
            </div>
          </div>

          <p class="skill-desc-text">
            ${skillDesc}
            ${specialNote ? `<span class="skill-note-inline">${specialNote}</span>` : ''}
            ${penaltyNote ? `<span class="skill-penalty-inline">${penaltyNote}</span>` : ''}
          </p>

          <div class="skill-values-container">
            ${valuesHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  // --- 道具百科模組 (Items Encyclopedia) ---

  const ITEM_CATEGORIES = [
    { key: 'all', labelKey: 'wiki.ui_item_cat_all', labelFb: '全部道具' },
    { key: 'evolution', labelKey: 'wiki.ui_item_cat_evolution', labelFb: '進化道具' },
    { key: 'training', labelKey: 'wiki.ui_item_cat_training', labelFb: '培育與種子' },
    { key: 'biscuit', labelKey: 'wiki.ui_item_cat_biscuit', labelFb: '捕捉沙布蕾' },
    { key: 'supply', labelKey: 'wiki.ui_item_cat_supply', labelFb: '探索與補給' }
  ];

  const ITEM_POKEMON_FAMILY_MAP = {
    'thunder_stone': ['25', '26', '133', '135', '82', '462', '737', '738'],
    'fire_stone': ['133', '136', '37', '38', '58', '59'],
    'water_stone': ['133', '134'],
    'leaf_stone': ['70', '71', '133', '470'],
    'moon_stone': ['35', '36', '39', '40', '517', '518'],
    'sun_stone': ['546', '547'],
    'ice_stone': ['37', '38', '133', '471', '974', '975', '7006', '7007'],
    'shiny_stone': ['176', '468'],
    'dusk_stone': ['200', '429', '198', '430'],
    'dawn_stone': ['281', '475'],
    'oval_stone': ['440', '113'],
    'linking_cord': ['75', '76', '93', '94', '95', '208', '79', '199', '710', '711'],
    'metal_coat': ['95', '208'],
    'kings_rock': ['79', '199'],
    'razor_claw': ['215', '461']
  };

  function getMasterItemsData() {
    let list = [];
    if (typeof window !== 'undefined' && Array.isArray(window.ITEMS_DATA)) {
      list = window.ITEMS_DATA;
    } else if (typeof ITEMS_DATA !== 'undefined' && Array.isArray(ITEMS_DATA)) {
      list = ITEMS_DATA;
    }
    return list.filter(item => item && !String(item.category || '').includes('incense') && !String(item.id || '').includes('incense'));
  }

  function escapeRegExp(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function getAssociatedPokemonStrings(item) {
    const allPkm = (typeof window !== 'undefined' && Array.isArray(window.allPokemons))
      ? window.allPokemons
      : [];
    if (item._assocPkmStr !== undefined && item._assocPkmLen === allPkm.length) {
      return item._assocPkmStr;
    }
    const ids = new Set([
      ...(item.pokemon_ids || []),
      ...(ITEM_POKEMON_FAMILY_MAP[item.id] || [])
    ]);
    const pkmStrings = [];
    const idx = _getWikiPkmIndex(allPkm);

    ids.forEach(id => {
      const idStr = String(id);
      pkmStrings.push(idStr);
      const p = idx['id:' + idStr] || idx['no:' + idStr.padStart(3, '0')];
      if (p) {
        if (p.name_cn) pkmStrings.push(p.name_cn.toLowerCase());
        if (p.name_en) pkmStrings.push(p.name_en.toLowerCase());
        if (p.name_jp) pkmStrings.push(p.name_jp.toLowerCase());
      }
    });

    const joined = pkmStrings.join(' ');
    item._assocPkmStr = joined;
    item._assocPkmLen = allPkm.length;
    return joined;
  }

  function itemMatchesToken(item, token) {
    const t = token.toLowerCase();
    if (!t) return true;

    // Item names
    const nameTW = (item.name && item.name['zh-TW'] || '').toLowerCase();
    const nameCN = (item.name && item.name['zh-CN'] || '').toLowerCase();
    const nameEN = (item.name && item.name['en-US'] || '').toLowerCase();
    if (nameTW.includes(t) || nameCN.includes(t) || nameEN.includes(t)) return true;

    // Item description & effects
    const descTW = (item.description && item.description['zh-TW'] || '').toLowerCase();
    const descCN = (item.description && item.description['zh-CN'] || '').toLowerCase();
    const descEN = (item.description && item.description['en-US'] || '').toLowerCase();
    const effTW = (item.effects && item.effects['zh-TW'] || '').toLowerCase();
    const effCN = (item.effects && item.effects['zh-CN'] || '').toLowerCase();
    const effEN = (item.effects && item.effects['en-US'] || '').toLowerCase();
    if (descTW.includes(t) || descCN.includes(t) || descEN.includes(t)) return true;
    if (effTW.includes(t) || effCN.includes(t) || effEN.includes(t)) return true;

    // Acquisition sources
    const acqTW = ((item.acquisition && item.acquisition['zh-TW']) || []).join(' ').toLowerCase();
    const acqCN = ((item.acquisition && item.acquisition['zh-CN']) || []).join(' ').toLowerCase();
    const acqEN = ((item.acquisition && item.acquisition['en-US']) || []).join(' ').toLowerCase();
    if (acqTW.includes(t) || acqCN.includes(t) || acqEN.includes(t)) return true;

    // Associated Pokemon
    const pkmText = getAssociatedPokemonStrings(item);
    if (pkmText.includes(t)) return true;

    return false;
  }

  function filterItems(category, query) {
    const cat = category || currentItemsCategory || 'all';
    const q = (typeof query === 'string' ? query : currentItemsSearchQuery || '').trim();
    const rawList = getMasterItemsData();

    const tokens = q ? q.toLowerCase().split(/\s+/).filter(Boolean) : [];

    return rawList.filter(item => {
      // 1. Category filter
      if (cat !== 'all' && item.category !== cat) return false;

      // 2. Multilingual search
      if (tokens.length === 0) return true;
      return tokens.every(tok => itemMatchesToken(item, tok));
    });
  }

  function searchItems(query) {
    return filterItems(currentItemsCategory, query);
  }

  function filterItemsByCategory(category) {
    if (!category || !VALID_ITEMS_CATEGORIES.includes(category)) category = 'all';
    currentItemsCategory = category;
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) storage.setItem(STORAGE_KEY_ITEMS_CATEGORY, category);
    } catch (e) {}

    const pillBtns = document.querySelectorAll('.wiki-items-category-pills .wiki-pill-btn');
    pillBtns.forEach(btn => {
      const bCat = btn.getAttribute('data-category');
      btn.classList.toggle('active', bCat === currentItemsCategory);
    });

    renderFilteredItemsGrid();
  }

  let _itemsSearchTimer = null;

  function handleItemsSearchInput(query) {
    const q = (query || '').trim();
    const input = document.getElementById('wiki-items-search-input');
    const clearBtn = document.getElementById('wiki-items-search-clear');
    const searchBox = document.querySelector('.wiki-items-search-box');

    if (input) {
      if (q) {
        input.classList.add('has-value');
        if (searchBox) searchBox.classList.add('has-query');
      } else {
        input.classList.remove('has-value');
        if (searchBox) searchBox.classList.remove('has-query');
      }
    }
    if (clearBtn) {
      clearBtn.style.display = q ? 'flex' : 'none';
    }
    if (input && typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      try { window.updateSearchInputHighlight(input, clearBtn); } catch (e) {}
    }

    if (_itemsSearchTimer) clearTimeout(_itemsSearchTimer);
    _itemsSearchTimer = setTimeout(() => {
      _itemsSearchTimer = null;
      handleItemsSearch(query);
    }, 90);
  }

  function handleItemsSearch(query) {
    currentItemsSearchQuery = (query || '').trim();
    const input = document.getElementById('wiki-items-search-input');
    const clearBtn = document.getElementById('wiki-items-search-clear');
    const searchBox = document.querySelector('.wiki-items-search-box');

    if (input) {
      if (currentItemsSearchQuery) {
        input.classList.add('has-value');
        if (searchBox) searchBox.classList.add('has-query');
      } else {
        input.classList.remove('has-value');
        if (searchBox) searchBox.classList.remove('has-query');
      }
    }

    if (clearBtn) {
      clearBtn.style.display = currentItemsSearchQuery ? 'flex' : 'none';
    }

    if (input && typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      try { window.updateSearchInputHighlight(input, clearBtn); } catch (e) {}
    }

    renderFilteredItemsGrid();
  }

  function clearItemsSearch() {
    if (_itemsSearchTimer) { clearTimeout(_itemsSearchTimer); _itemsSearchTimer = null; }
    currentItemsSearchQuery = '';
    const input = document.getElementById('wiki-items-search-input');
    const clearBtn = document.getElementById('wiki-items-search-clear');
    const searchBox = document.querySelector('.wiki-items-search-box');
    if (input) {
      input.value = '';
      input.classList.remove('has-value');
      input.focus();
    }
    if (searchBox) searchBox.classList.remove('has-query');
    if (clearBtn) clearBtn.style.display = 'none';
    if (input && typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      try { window.updateSearchInputHighlight(input, clearBtn); } catch (e) {}
    }
    renderFilteredItemsGrid();
  }

  function resetItemsFilters() {
    currentItemsCategory = 'all';
    currentItemsSearchQuery = '';
    const input = document.getElementById('wiki-items-search-input');
    const clearBtn = document.getElementById('wiki-items-search-clear');
    const searchBox = document.querySelector('.wiki-items-search-box');
    if (input) {
      input.value = '';
      input.classList.remove('has-value');
    }
    if (searchBox) searchBox.classList.remove('has-query');
    if (clearBtn) clearBtn.style.display = 'none';
    try {
      const storage = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
      if (storage) storage.setItem(STORAGE_KEY_ITEMS_CATEGORY, 'all');
    } catch (e) {}

    const pillBtns = document.querySelectorAll('.wiki-items-category-pills .wiki-pill-btn');
    pillBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === 'all');
    });

    renderFilteredItemsGrid();
  }

  const ITEM_CATEGORY_BADGE_MAP = {
    evolution: ['wiki.ui_item_cat_evolution', '進化道具', '进化道具', 'Evolution'],
    training: ['wiki.ui_item_cat_training', '培育與種子', '培育与种子', 'Training'],
    biscuit: ['wiki.ui_item_cat_biscuit', '捕捉沙布蕾', '捕捉沙布蕾', 'Biscuits'],
    supply: ['wiki.ui_item_cat_supply', '探索與補給', '探索与补给', 'Supplies']
  };

  function getItemCategoryBadgeName(category) {
    const entry = ITEM_CATEGORY_BADGE_MAP[category];
    const lang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function')
      ? window.I18N.getLanguage() : 'zh-TW';
    if (entry) {
      if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') {
        return window.I18N.t(entry[0]);
      }
      return lang === 'en-US' ? entry[3] : (lang === 'zh-CN' ? entry[2] : entry[1]);
    }
    if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') {
      return window.I18N.t('wiki.ui_item_cat_default');
    }
    return lang === 'en-US' ? 'Item' : '道具';
  }

  const ITEM_HIGHLIGHT_STATS = {
    poke_biscuit: { val: '+1', unitKey: 'wiki.ui_unit_pt', unitFb: '格', lblKey: 'wiki.ui_lbl_friendship', lblFb: '友好度', type: 'biscuit' },
    great_biscuit: { val: '+3', unitKey: 'wiki.ui_unit_pt', unitFb: '格', lblKey: 'wiki.ui_lbl_friendship', lblFb: '友好度', type: 'biscuit' },
    ultra_biscuit: { val: '+5', unitKey: 'wiki.ui_unit_pt', unitFb: '格', lblKey: 'wiki.ui_lbl_friendship', lblFb: '友好度', type: 'biscuit' },
    master_biscuit: { val: 'MAX', unit: '', lblKey: 'wiki.ui_lbl_max_catch', lblFb: '友好度滿格', type: 'biscuit-max' },
    main_skill_seed: { val: '+1', unit: 'Lv', lblKey: 'wiki.ui_lbl_main_skill', lblFb: '主技能提升', type: 'seed' },
    sub_skill_seed: { val: '+1', unitKey: 'wiki.ui_unit_tier', unitFb: '階', lblKey: 'wiki.ui_lbl_sub_skill', lblFb: '副技能升級', type: 'seed' },
    cleanse_mint: { val: '1.00x', unit: '', lblKey: 'wiki.ui_lbl_neutral_nature', lblFb: '性格中性化', type: 'mint' },
    handy_candy_s: { val: '+3', unitKey: 'wiki.ui_unit_candies', unitFb: '顆', lblKey: 'wiki.ui_lbl_uni_candy', lblFb: '萬能糖果', type: 'candy' },
    handy_candy_m: { val: '+20', unitKey: 'wiki.ui_unit_candies', unitFb: '顆', lblKey: 'wiki.ui_lbl_uni_candy', lblFb: '萬能糖果', type: 'candy' },
    handy_candy_l: { val: '+100', unitKey: 'wiki.ui_unit_candies', unitFb: '顆', lblKey: 'wiki.ui_lbl_uni_candy', lblFb: '萬能糖果', type: 'candy' },
    dream_cluster_s: { val: 'S', unitKey: 'wiki.ui_unit_cluster', unitFb: '塊', lblKey: 'wiki.ui_lbl_dream_shards', lblFb: '夢之碎片', type: 'shard' },
    dream_cluster_m: { val: 'M', unitKey: 'wiki.ui_unit_cluster', unitFb: '塊', lblKey: 'wiki.ui_lbl_dream_shards', lblFb: '夢之碎片', type: 'shard' },
    dream_cluster_l: { val: 'L', unitKey: 'wiki.ui_unit_cluster', unitFb: '塊', lblKey: 'wiki.ui_lbl_dream_shards', lblFb: '夢之碎片', type: 'shard' },
    energy_pillow: { val: '+50', unitKey: 'wiki.ui_unit_energy_lbl', unitFb: '活力', lblKey: 'wiki.ui_lbl_energy_restore', lblFb: '活力回復', type: 'energy' },
    helper_whistle: { val: '3 hrs', unit: '', lblKey: 'wiki.ui_lbl_help_yield', lblFb: '幫手即時產出', type: 'whistle' },
    good_camp_ticket: { val: '+50%', unit: 'Pot', lblKey: 'wiki.ui_lbl_pot_speed', lblFb: '鍋容量與幫忙速度', type: 'camp' },
    ingredient_ticket_s: { val: '+10', unitKey: 'wiki.ui_unit_ings', unitFb: '個', lblKey: 'wiki.ui_lbl_random_ings', lblFb: '隨機食材', type: 'ticket' },
    ingredient_ticket_m: { val: '+30', unitKey: 'wiki.ui_unit_ings', unitFb: '個', lblKey: 'wiki.ui_lbl_random_ings', lblFb: '隨機食材', type: 'ticket' },
    e_zzz_travel_ticket: { valKey: 'wiki.ui_val_move', valFb: '+450', unit: '', lblKey: 'wiki.ui_lbl_relocate', lblFb: '放鬆組合', type: 'ticket' }
  };

  function getItemHighlightStat(item) {
    if (!item) return null;
    const spec = ITEM_HIGHLIGHT_STATS[item.id];
    if (!spec) return null;
    return {
      val: spec.valKey ? (window.I18N?.t?.(spec.valKey) ?? spec.valFb) : spec.val,
      unit: spec.unitKey ? (window.I18N?.t?.(spec.unitKey) ?? spec.unitFb) : (spec.unit || ''),
      lbl: window.I18N?.t?.(spec.lblKey) ?? spec.lblFb,
      type: spec.type
    };
  }

  function _pickLocalizedObj(obj) {
    if (!obj) return '';
    if (typeof window !== 'undefined' && window.I18N) {
      if (typeof window.I18N.pick === 'function') {
        return window.I18N.pick(obj);
      }
      if (typeof window.I18N.getLanguage === 'function') {
        const lang = window.I18N.getLanguage();
        if (lang && obj[lang]) return obj[lang];
      }
    }
    return obj['zh-TW'] || obj['zh-CN'] || obj['en-US'] || '';
  }

  function getItemLocalizedName(item) {
    if (!item || !item.name) return '';
    return _pickLocalizedObj(item.name);
  }

  function renderItemCardHTML(item) {
    const name = escapeHtml(getItemLocalizedName(item));
    const catBadgeText = escapeHtml(getItemCategoryBadgeName(item.category));

    // Prominent numerical stat highlight
    const stat = getItemHighlightStat(item);
    let statRowHTML = '';
    if (stat) {
      statRowHTML = `
        <div class="wiki-item-card-stat-row">
          <div class="wiki-item-stat-badge stat-type-${stat.type}">
            <span class="wiki-item-stat-number font-mono">${escapeHtml(stat.val)}</span>
            ${stat.unit ? `<span class="wiki-item-stat-unit font-mono">${escapeHtml(stat.unit)}</span>` : ''}
            <span class="wiki-item-stat-divider">|</span>
            <span class="wiki-item-stat-label">${escapeHtml(stat.lbl)}</span>
          </div>
        </div>
      `;
    }

    // Evolution target Pokemon: NO COUNT TEXT! Direct prominent display with enlarged borderless avatars without names
    let evoSectionHTML = '';
    if (Array.isArray(item.pokemon_ids) && item.pokemon_ids.length > 0) {
      const idx = _getWikiPkmIndex();

      const chipsHTML = item.pokemon_ids.map(pkmId => {
        const idStr = String(pkmId);
        const padId = idStr.padStart(3, '0');
        const p = idx['id:' + idStr] || idx['no:' + padId];
        const pkmName = p
          ? (window.I18N?.getPokemonName?.(p) ?? (p.name_cn || p.name || p.name_en || ''))
          : `Pokemon #${pkmId}`;
        const pkmNo = p ? (p.formatted_no || String(p.id).padStart(3, '0')) : padId;
        const rawIconUrl = (p && typeof window !== 'undefined' && typeof window.getItemIcon === 'function')
          ? window.getItemIcon(p)
          : (p && p.icon_url ? p.icon_url : `https://www.serebii.net/pokemonsleep/pokemon/icon/${pkmNo}.png`);
        const iconUrl = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawIconUrl)
          : rawIconUrl;
        return `
          <div class="wiki-item-evo-chip" title="${escapeHtml(pkmName)}">
            <img src="${iconUrl}" class="wiki-item-evo-avatar" alt="${escapeHtml(pkmName)}" width="28" height="28" loading="lazy" decoding="async" />
          </div>
        `;
      }).join('');

      evoSectionHTML = `
        <div class="wiki-item-card-evosection">
          <div class="wiki-item-evo-chips">
            ${chipsHTML}
          </div>
        </div>
      `;
    }

    const rawIcon = item.icon_url || '';
    const iconUrl = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? (window.resolveLocalAssetUrl(rawIcon) || rawIcon)
      : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function')
        ? (window.mapExternalToLocalAsset(rawIcon) || rawIcon)
        : rawIcon);

    return `
      <div class="wiki-item-card" data-item-id="${item.id}" onclick="window.WikiDB.openItemDetailModal('${item.id}')" role="button" tabindex="0">
        <div class="wiki-item-card-header">
          <div class="wiki-item-card-icon-wrap">
            <img src="${iconUrl}" data-orig="${rawIcon}" class="wiki-item-card-icon" alt="${name}" width="44" height="44" loading="lazy" decoding="async" />
          </div>
          <div class="wiki-item-card-title-group">
            <h4 class="wiki-item-card-name" title="${name}">${name}</h4>
            <div class="wiki-item-card-badge-row">
              <span class="wiki-item-cat-badge wiki-item-cat-${item.category}">${catBadgeText}</span>
            </div>
          </div>
        </div>
        ${statRowHTML}
        ${evoSectionHTML}
      </div>
    `;
  }

  function renderFilteredItemsGrid() {
    const grid = document.getElementById('wiki-items-card-grid');
    const empty = document.getElementById('wiki-items-empty-state');
    const badge = document.getElementById('wiki-items-count-badge');
    if (!grid) return;

    const filtered = filterItems(currentItemsCategory, currentItemsSearchQuery);
    const total = getMasterItemsData().length;

    if (badge) {
      badge.textContent = `${filtered.length} / ${total}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.style.display = 'block';
    } else {
      if (empty) empty.style.display = 'none';
      grid.innerHTML = filtered.map(renderItemCardHTML).join('');
    }
  }

  function renderItemsSubpanel() {
    const allItems = getMasterItemsData();
    const totalCount = allItems.length;
    const filtered = filterItems(currentItemsCategory, currentItemsSearchQuery);
    const searchPlaceholder = window.I18N?.t?.('wiki.ui_items_search_ph') ?? '搜尋道具名稱、效果或對應寶可夢...';

    const categoryCounts = { all: totalCount };
    allItems.forEach(i => {
      categoryCounts[i.category] = (categoryCounts[i.category] || 0) + 1;
    });

    const categoryPillsHTML = ITEM_CATEGORIES.map(cat => {
      const isActive = currentItemsCategory === cat.key;
      const label = window.I18N?.t?.(cat.labelKey) ?? cat.labelFb;
      const count = categoryCounts[cat.key] || 0;
      return `<button type="button" class="wiki-pill-btn ${isActive ? 'active' : ''}" data-category="${cat.key}" onclick="window.WikiDB.filterItemsByCategory('${cat.key}')">${label} <span class="wiki-pill-count">(${count})</span></button>`;
    }).join('');

    const cardsHTML = filtered.length > 0
      ? filtered.map(renderItemCardHTML).join('')
      : '';

    const emptyDisplay = filtered.length === 0 ? 'block' : 'none';

    return `
      <div class="wiki-items-container">
        <div class="wiki-items-control-bar">
          <div class="wiki-items-search-row">
            <div class="sidebar-search-box wiki-items-search-box ${currentItemsSearchQuery ? 'has-query' : ''}">
              <span class="wiki-items-search-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              <input type="text" id="wiki-items-search-input" class="sidebar-search-input wiki-items-search-input ${currentItemsSearchQuery ? 'has-value' : ''}"
                placeholder="${searchPlaceholder}"
                data-i18n-placeholder="wiki.items_search_placeholder"
                autocomplete="off"
                value="${escapeHtml(currentItemsSearchQuery)}"
                oninput="window.WikiDB.handleItemsSearchInput(this.value)">
              <button type="button" id="wiki-items-search-clear" class="sidebar-section-clear-btn wiki-items-search-clear"
                style="${currentItemsSearchQuery ? 'display:flex;' : 'display:none;'}"
                onclick="window.WikiDB.clearItemsSearch()"
                title="${window.I18N?.t?.('wiki.ui_clear') ?? '清空'}">
                [X]
              </button>
            </div>
            <div class="wiki-items-count-badge-wrapper">
              <span id="wiki-items-count-badge" class="wiki-items-count-badge font-mono">${filtered.length} / ${totalCount}</span>
            </div>
          </div>

          <div class="wiki-filter-pills wiki-items-filter-pills wiki-items-category-pills" role="tablist">
            ${categoryPillsHTML}
          </div>
        </div>

        <div id="wiki-items-card-grid" class="wiki-item-card-grid">
          ${cardsHTML}
        </div>

        <div id="wiki-items-empty-state" class="wiki-items-empty-state" style="display:${emptyDisplay};">
          <p class="wiki-empty-text font-bold">${window.I18N?.t?.('wiki.ui_items_empty') ?? '未找到符合條件的道具。'}</p>
          <button type="button" class="sidebar-reset-btn" onclick="window.WikiDB.resetItemsFilters()">${window.I18N?.t?.('wiki.ui_reset') ?? '重設'}</button>
        </div>
      </div>
    `;
  }

  // --- Wiki 主技能與副技能指南子面板渲染器 ---
  function _renderWikiSkillsBody() {
    return `
        <div class="wiki-control-bar">
          <div class="wiki-filter-pills">
            <span class="wiki-pill-label">${window.I18N?.t?.('wiki.ui_skill_cat_label') ?? '技能類型：'}</span>
            <button type="button" class="wiki-pill-btn ${currentSkillsCategory === 'all' ? 'active' : ''}" data-skill-cat="all" onclick="window.WikiDB.filterSkills('all')">${window.I18N?.t?.('wiki.ui_all_skills') ?? '全部技能'} (${MAIN_SKILLS_DATA.length})</button>
            <button type="button" class="wiki-pill-btn ${currentSkillsCategory === 'energy' ? 'active' : ''}" data-skill-cat="energy" onclick="window.WikiDB.filterSkills('energy')">${window.I18N?.t?.('wiki.ui_cat_energy') ?? '能量系'}</button>
            <button type="button" class="wiki-pill-btn ${currentSkillsCategory === 'energy_heal' ? 'active' : ''}" data-skill-cat="energy_heal" onclick="window.WikiDB.filterSkills('energy_heal')">${window.I18N?.t?.('wiki.ui_cat_energy_heal_btn') ?? '活力系'}</button>
            <button type="button" class="wiki-pill-btn ${currentSkillsCategory === 'ingredient' ? 'active' : ''}" data-skill-cat="ingredient" onclick="window.WikiDB.filterSkills('ingredient')">${window.I18N?.t?.('wiki.ui_cat_ingredient') ?? '食材與料理'}</button>
            <button type="button" class="wiki-pill-btn ${currentSkillsCategory === 'special' ? 'active' : ''}" data-skill-cat="special" onclick="window.WikiDB.filterSkills('special')">${window.I18N?.t?.('wiki.ui_cat_special_btn') ?? '神獸與特殊專屬'}</button>
            <button type="button" class="wiki-pill-btn ${currentSkillsCategory === 'shards' ? 'active' : ''}" data-skill-cat="shards" onclick="window.WikiDB.filterSkills('shards')">${window.I18N?.t?.('wiki.ui_cat_shards_btn') ?? '夢之碎片'}</button>
          </div>
        </div>

        <div id="wiki-skills-grid" class="wiki-skills-grid">
          ${renderSkillsCards(MAIN_SKILLS_DATA)}
        </div>
    `;
  }

  function _renderWikiSubskillsBody(base) {
    return `
        <!-- 主技能發動機率矩陣速查表 -->
        <div class="wiki-card wiki-card-trigger-matrix">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_trigger_matrix_title') ?? '主技能發動機率矩陣'}</h3>
          </div>
          <div class="wiki-rule-banner">
            ${window.I18N?.t?.('wiki.ui_trigger_matrix_formula') ?? '<strong>公式</strong>: <code>(1 + 副技能提升%) × 性格倍率 = 最終發動總倍率</code>'}
          </div>

          <!-- 速查對照表 -->
          <div class="wiki-table-wrapper wiki-mt-10">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_subskills_col') ?? '副技能組合'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_nature_col') ?? '性格'}</th>
                  <th class="col-hide-mobile wiki-th-center">${window.I18N?.t?.('wiki.ui_formula_mult_col') ?? '乘算計算式'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_multiplier_col') ?? '總倍率'}</th>
                  <th class="col-hide-mobile wiki-th-center">${window.I18N?.t?.('wiki.ui_trigger_tier_col') ?? '發動強度評級'}</th>
                </tr>
              </thead>
              <tbody>
                ${TRIGGER_CHANCE_MATRIX.map(row => {
                  const gradeStr = row.grade || '';
                  const tierClass = gradeStr.startsWith('SSS') ? 'tier-sss'
                    : gradeStr.startsWith('SS') ? 'tier-ss'
                    : gradeStr.startsWith('S') ? 'tier-s'
                    : gradeStr.startsWith('A') ? 'tier-a'
                    : gradeStr.startsWith('B') ? 'tier-b'
                    : gradeStr.startsWith('C') ? 'tier-c'
                    : gradeStr.startsWith('D') ? 'tier-d'
                    : gradeStr.startsWith('E') ? 'tier-e'
                    : 'tier-baseline';
                  return `
                  <tr>
                    <td class="wiki-td-center-nowrap">
                      <div class="wiki-matrix-subskills-nowrap">
                        ${row.subskills && row.subskills.length > 0 
                          ? row.subskills.map(s => {
                              const isM = s.name.includes('M');
                              const sName = window.I18N?.t?.(isM ? 'wiki.ui_trigger_m_short' : 'wiki.ui_trigger_s_short') ?? (isM ? '機率提升M' : '機率提升S');
                              return `<span class="wiki-skill-badge skill-badge-${s.color} wiki-nowrap">${sName}</span>`;
                            }).join('') 
                          : `<span class="text-muted font-bold wiki-fs-13">-</span>`}
                      </div>
                    </td>
                    <td class="wiki-td-center-nowrap">
                      ${row.natureBadge === 'up' 
                        ? `<span class="matrix-rate-up">${window.I18N?.t?.('wiki.ui_nature_up') ?? '▲ 上升'}</span>` 
                        : (row.natureBadge === 'down' 
                          ? `<span class="matrix-rate-down">${window.I18N?.t?.('wiki.ui_nature_down') ?? '▼ 下降'}</span>` 
                          : `<span class="text-muted font-bold wiki-fs-13" data-symbol="-">-</span>`)}
                    </td>
                    <td class="col-hide-mobile wiki-td-center"><code class="matrix-calc-code">${row.calc}</code></td>
                    <td class="wiki-td-center-nowrap">
                      <span class="text-accent font-bold wiki-fs-13">x${row.multiplier.toFixed(3)}</span>
                    </td>
                    <td class="col-hide-mobile wiki-td-center"><span class="wiki-tier-badge ${tierClass}">${window.I18N?.field?.(row, 'grade') ?? row.grade}</span></td>
                  </tr>
                `;}).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 幫忙速度極限與計算機制指南 (Helping Speed Limits & Mechanics) -->
        <div class="wiki-card wiki-card-speed-guide wiki-mt-20">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_speed_guide_title') ?? '幫忙速度極限與計算機制指南'}</h3>
          </div>
          
          <!-- 幫忙速度核心機制重點說明 (無外框直接展示, 文字極簡化) -->
          <div class="wiki-speed-summary-points">
            <div class="summary-point-line">
              <span class="point-prefix">1.</span>
              <span class="point-title">${window.I18N?.t?.('wiki.ui_speed_pt1_title') ?? '副技能上限35%:'}</span>
              <span class="point-desc">${window.I18N?.t?.('wiki.ui_speed_pt1_desc') ?? '副技能合計縮短上限為35%,溢出無效.'}</span>
            </div>
            <div class="summary-point-line">
              <span class="point-prefix">2.</span>
              <span class="point-title">${window.I18N?.t?.('wiki.ui_speed_pt2_title') ?? '性格獨立乘區:'}</span>
              <span class="point-desc">${window.I18N?.t?.('wiki.ui_speed_pt2_desc') ?? '直接與副技能相乘,不受35%上限約束.'}</span>
            </div>
            <div class="summary-point-line">
              <span class="point-prefix">3.</span>
              <span class="point-title">${window.I18N?.t?.('wiki.ui_speed_pt3_title') ?? '產能換算:'}</span>
              <span class="point-desc">${window.I18N?.t?.('wiki.ui_speed_pt3_desc') ?? '產能為時間倒數,間隔58.5%等同產能提升70.94%.'}</span>
            </div>
          </div>

          <!-- 速查對照表 (Quick-Lookup Table) -->
          <div class="wiki-table-wrapper wiki-mt-10">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_subskills_col') ?? '副技能組合'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_nature_col') ?? '性格'}</th>
                  <th class="col-hide-mobile wiki-th-center">${window.I18N?.t?.('wiki.ui_formula_col') ?? '計算式'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_interval_col') ?? '幫忙間隔'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_boost_col') ?? '產能提升'}</th>
                  <th class="col-hide-mobile wiki-th-center">${window.I18N?.t?.('wiki.ui_speed_tier_col') ?? '強度評級'}</th>
                </tr>
              </thead>
              <tbody>
                ${HELPING_SPEED_MATRIX.map(row => {
                  const gradeStr = row.grade || '';
                  const tierClass = gradeStr.startsWith('SSS') ? 'tier-sss'
                    : gradeStr.startsWith('SS') ? 'tier-ss'
                    : gradeStr.startsWith('S') ? 'tier-s'
                    : gradeStr.startsWith('A') ? 'tier-a'
                    : gradeStr.startsWith('B') ? 'tier-b'
                    : gradeStr.startsWith('C') ? 'tier-c'
                    : gradeStr.startsWith('D') ? 'tier-d'
                    : 'tier-baseline';
                  const isBoostPositive = row.outputMultiplier >= 1.0;
                  return `
                  <tr>
                    <td class="wiki-td-center">
                      <div class="wiki-matrix-subskills-wrap">
                        ${row.subskills && row.subskills.length > 0 
                          ? row.subskills.map(s => {
                              const sName = window.I18N?.field?.(s, 'name') ?? s.name;
                              return `<span class="wiki-skill-badge skill-badge-${s.color} wiki-nowrap">${sName}</span>`;
                            }).join('') 
                          : `<span class="text-muted font-bold wiki-fs-13">-</span>`}
                      </div>
                    </td>
                    <td class="wiki-td-center-nowrap">
                      ${row.natureBadge === 'up' 
                        ? `<span class="matrix-rate-up">${window.I18N?.t?.('wiki.ui_nature_up') ?? '▲ 上升'}</span>` 
                        : (row.natureBadge === 'down' 
                          ? `<span class="matrix-rate-down">${window.I18N?.t?.('wiki.ui_nature_down') ?? '▼ 下降'}</span>` 
                          : `<span class="text-muted font-bold wiki-fs-13" data-symbol="-">-</span>`)}
                    </td>
                    <td class="col-hide-mobile wiki-td-center"><code class="matrix-calc-code">${row.calc}</code></td>
                    <td class="wiki-td-center-nowrap">
                      <span class="font-bold text-accent wiki-fs-135">${row.intervalRatio}x</span>
                    </td>
                    <td class="wiki-td-center-nowrap">
                      <span class="${isBoostPositive ? 'matrix-pct-up' : 'matrix-pct-down'} font-bold wiki-fs-13">${row.outputBoostDisplay}</span>
                    </td>
                    <td class="col-hide-mobile wiki-td-center"><span class="wiki-tier-badge ${tierClass}">${window.I18N?.field?.(row, 'grade') ?? row.grade}</span></td>
                  </tr>
                `;}).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 睡飽飽獎章加成指南 (Good-Night Ribbon Quick Guide) -->
        <div class="wiki-card wiki-card-ribbon-guide wiki-mt-16">
          <div class="wiki-card-header wiki-mb-8">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_ribbon_guide_title') ?? '睡飽飽獎章加成指南'}</h3>
          </div>

          <div class="ribbon-compact-tiers">
            <div class="ribbon-compact-chip chip-bronze">
              <span class="chip-tier-tag ribbon-tier-tag-flex">
                <img src="${base}assets/ribbons/ribbon_lv1.webp" class="ribbon-tier-icon" width="18" height="18" loading="lazy" decoding="async" alt="" />
                200h
              </span>
              <span class="chip-effect-text">${window.I18N?.t?.('wiki.ui_ribbon_200h') ?? '+1 持有上限'}</span>
            </div>
            <div class="ribbon-compact-chip chip-silver">
              <span class="chip-tier-tag ribbon-tier-tag-flex">
                <img src="${base}assets/ribbons/ribbon_lv2.webp" class="ribbon-tier-icon" width="18" height="18" loading="lazy" decoding="async" alt="" />
                500h
              </span>
              <span class="chip-effect-text">${window.I18N?.t?.('wiki.ui_ribbon_500h') ?? '+2 持有, 幫速 -5% / -11%'}</span>
            </div>
            <div class="ribbon-compact-chip chip-gold">
              <span class="chip-tier-tag ribbon-tier-tag-flex">
                <img src="${base}assets/ribbons/ribbon_lv3.webp" class="ribbon-tier-icon" width="18" height="18" loading="lazy" decoding="async" alt="" />
                1,000h
              </span>
              <span class="chip-effect-text">${window.I18N?.t?.('wiki.ui_ribbon_1000h') ?? '+3 持有上限'}</span>
            </div>
            <div class="ribbon-compact-chip chip-platinum">
              <span class="chip-tier-tag ribbon-tier-tag-flex">
                <img src="${base}assets/ribbons/ribbon_lv4.webp" class="ribbon-tier-icon" width="18" height="18" loading="lazy" decoding="async" alt="" />
                2,000h
              </span>
              <span class="chip-effect-text">${window.I18N?.t?.('wiki.ui_ribbon_2000h') ?? '+2 持有, 幫速 -12% / -25%'}</span>
            </div>
          </div>

          <div class="ribbon-compact-notes">
            <div class="compact-note-line">
              <span class="compact-note-label">${window.I18N?.t?.('wiki.ui_ribbon_core_lbl') ?? '核心規則:'}</span>
              <span class="compact-note-text">${window.I18N?.t?.('wiki.ui_ribbon_core_txt') ?? '僅未完全進化寶可夢享有幫速縮短(最高 -25%), 與性格/副技能獨立相乘, 不受 35% 上限限制.'}</span>
            </div>
            <div class="compact-note-line">
              <span class="compact-note-label">${window.I18N?.t?.('wiki.ui_ribbon_case_lbl') ?? '經典案例:'}</span>
              <span class="compact-note-text">${window.I18N?.t?.('wiki.ui_ribbon_case_txt') ?? '吉利蛋 vs 幸福蛋: 吉利蛋(能再進化 1 次)滿 2000h 幫速縮短 12% 至 <strong>2904 秒</strong>, 反超幸福蛋(3100 秒).'}</span>
            </div>
          </div>
        </div>

        <!-- 副技能完整階級與數值說明表格 -->
        <div class="wiki-card wiki-card-subskills-overview wiki-mt-20">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_subskills_overview') ?? '副技能階級與數值總覽'}</h3>
          </div>
          <div class="wiki-table-wrapper wiki-mt-10">
            <table class="wiki-data-table wiki-subskills-table">
              <thead>
                <tr>
                  <th class="col-subskills-tags wiki-th-center">${window.I18N?.t?.('wiki.ui_skills_col') ?? '技能標籤'}</th>
                  <th class="col-subskills-effect">${window.I18N?.t?.('wiki.ui_effect_col') ?? '詳細效果說明'}</th>
                </tr>
              </thead>
              <tbody>
                ${SUB_SKILLS_DATA.map(row => `
                  <tr>
                    <td class="col-subskills-tags wiki-td-center">
                      <div class="wiki-subskill-tags-col">
                        ${row.skills.map(s => renderSkillBadge(s)).join('')}
                      </div>
                    </td>
                    <td class="col-subskills-effect text-secondary wiki-td-mid">${window.I18N?.field?.(row, 'desc') ?? row.desc}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 性格五維加成倍率表 -->
        <div class="wiki-card wiki-card-natures-table wiki-mt-20">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_nature_modifiers') ?? '性格五維屬性倍率表'}</h3>
          </div>
          <div class="wiki-table-wrapper wiki-mt-10">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_stat_col') ?? '屬性項目'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_nat_up_col') ?? '▲ 性格'}</th>
                  <th class="wiki-th-center">${window.I18N?.t?.('wiki.ui_nat_down_col') ?? '▼ 性格'}</th>
                </tr>
              </thead>
              <tbody>
                ${NATURES_EFFECT_DATA.map(row => `
                  <tr>
                    <td class="font-bold text-accent wiki-td-center-nowrap">${window.I18N?.field?.(row, 'stat') ?? row.stat}</td>
                    <td class="text-success font-bold wiki-td-center-nowrap">${window.I18N?.field?.(row, 'up') ?? row.up}</td>
                    <td class="text-danger font-bold wiki-td-center-nowrap">${window.I18N?.field?.(row, 'down') ?? row.down}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
    `;
  }

  function _buildIngredientsMobileFabsHtml() {
    return `
      <button type="button" id="ladder-recipe-highlight-fab" class="ladder-recipe-highlight-fab ${ladderHighlightRecipe ? 'has-active' : ''}" onclick="window.WikiDB.openLadderRecipeModal()" title="${window.I18N?.t?.('wiki.ui_highlight_recipe') ?? '選取料理高亮食材'}" aria-label="${window.I18N?.t?.('wiki.ui_highlight_recipe') ?? '選取料理高亮食材'}">
        <span class="recipe-fab-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 11h18a1 1 0 0 1 1 1v2a7 7 0 0 1-14 0v-2"></path>
            <path d="M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"></path>
            <line x1="12" y1="2" x2="12" y2="4"></line>
          </svg>
        </span>
        <span id="ladder-recipe-fab-badge" class="ladder-recipe-fab-badge" style="${ladderHighlightRecipe ? 'display:flex;' : 'display:none;'}">✓</span>
      </button>
      <button type="button" id="ladder-sidebar-bookmark-handle" class="sidebar-bookmark-handle sidebar-fab-btn" onclick="window.WikiDB.openLadderSidebar()" title="${window.I18N?.t?.('wiki.ui_open_ladder_filter') ?? '展開天梯篩選器'}" aria-label="${window.I18N?.t?.('wiki.ui_open_ladder_filter') ?? '展開天梯篩選器'}">
        <span class="bookmark-icon">
          <svg class="fab-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="21" x2="4" y2="14"></line>
            <line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line>
            <line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line>
            <line x1="9" y1="8" x2="15" y2="8"></line>
            <line x1="17" y1="16" x2="23" y2="16"></line>
          </svg>
        </span>
        <span id="ladder-sidebar-bookmark-badge" class="sidebar-bookmark-badge" style="display:none;"></span>
      </button>`;
  }

  // --- Wiki 主框架與側邊欄 HTML 殼層建構器 ---
  function _buildWikiLayoutHtml(ctx) {
    const {
      isMobileH5,
      isWikiMainActive,
      initialLadderCollapsed,
      initialSkillLadderCollapsed,
      caps,
      sleepExpTargetLevels,
      shouldRenderSubpanel,
      renderSkillsBody,
      renderSubskillsBody
    } = ctx;
    const recipeFabHtml = `
      <!-- 天梯頂級料理食材高亮懸浮按鈕 (FAB) -->
      <button type="button" id="ladder-recipe-highlight-fab" class="ladder-recipe-highlight-fab ${ladderHighlightRecipe ? 'has-active' : ''}" onclick="window.WikiDB.openLadderRecipeModal()" title="${window.I18N?.t?.('wiki.ui_highlight_recipe') ?? '選取料理高亮食材'}" aria-label="${window.I18N?.t?.('wiki.ui_highlight_recipe') ?? '選取料理高亮食材'}"${ctx.isMobileH5 ? '' : ` style="${(ctx.isWikiMainActive && currentWikiSubTab === 'ingredients') ? 'display:flex;' : 'display:none;'}"`}>
        <span class="recipe-fab-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 11h18a1 1 0 0 1 1 1v2a7 7 0 0 1-14 0v-2"></path>
            <path d="M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"></path>
            <line x1="12" y1="2" x2="12" y2="4"></line>
          </svg>
        </span>
        <span id="ladder-recipe-fab-badge" class="ladder-recipe-fab-badge" style="${ladderHighlightRecipe ? 'display:flex;' : 'display:none;'}">✓</span>
      </button>`;
    const mobileLadderHandleHtml = ctx.isMobileH5 ? `
      <!-- 食材天梯專屬懸浮篩選按鈕 (直接綁定於 #wiki-subpanel-ingredients 頁面內) -->
      <button type="button" id="ladder-sidebar-bookmark-handle" class="sidebar-bookmark-handle sidebar-fab-btn" onclick="window.WikiDB.openLadderSidebar()" title="${window.I18N?.t?.('wiki.ui_open_ladder_filter') ?? '展開天梯篩選器'}" aria-label="${window.I18N?.t?.('wiki.ui_open_ladder_filter') ?? '展開天梯篩選器'}">
        <span class="bookmark-icon">
          <svg class="fab-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="21" x2="4" y2="14"></line>
            <line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line>
            <line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line>
            <line x1="9" y1="8" x2="15" y2="8"></line>
            <line x1="17" y1="16" x2="23" y2="16"></line>
          </svg>
        </span>
        <span id="ladder-sidebar-bookmark-badge" class="sidebar-bookmark-badge" style="display:none;"></span>
      </button>` : '';
    const mobileSkillHandleHtml = (ctx.isMobileH5 && typeof renderSkillLadderMobileHandle === 'function')
      ? renderSkillLadderMobileHandle('skills_ladder')
      : '';
    return `
      ${!ctx.isMobileH5 ? recipeFabHtml : ''}

      <!-- 天梯頂級料理食材高亮彈窗 (Modal) -->
      <div id="ladder-recipe-modal" class="ladder-recipe-modal" style="display:none;" role="dialog" aria-modal="true" aria-labelledby="ladder-recipe-modal-title">
        <div class="ladder-recipe-modal-backdrop" onclick="window.WikiDB.closeLadderRecipeModal()"></div>
        <div class="ladder-recipe-modal-shell">
          <div class="ladder-recipe-modal-dialog">
            <div class="ladder-recipe-modal-header">
              <div class="ladder-recipe-modal-title-group">
                <div class="ladder-recipe-modal-title-row">
                  <h3 id="ladder-recipe-modal-title" class="ladder-recipe-modal-title">${window.I18N?.t?.('wiki.ui_highlight_recipe_modal') ?? '選取料理高亮食材'}</h3>
                  <label class="ladder-multi-select-label" for="ladder-recipe-multi-toggle">
                    <span class="ladder-multi-select-text">${window.I18N?.t?.('wiki.ui_multi_select') ?? '多選'}</span>
                    <div class="sidebar-switch-wrapper">
                      <input type="checkbox" id="ladder-recipe-multi-toggle" class="switch-checkbox" ${ladderRecipeMultiSelect ? 'checked' : ''} onchange="window.WikiDB.toggleLadderRecipeMultiSelect(this.checked)">
                      <span class="switch-slider"></span>
                    </div>
                  </label>
                </div>
                <p class="ladder-recipe-modal-subtitle">${window.I18N?.t?.('wiki.ui_highlight_recipe_sub') ?? '各前10高分料理，標記所需食材'}</p>
              </div>
              <div class="ladder-recipe-modal-actions">
                <button type="button" class="ladder-recipe-header-clear-btn" onclick="window.WikiDB.clearLadderHighlightRecipe()" title="${window.I18N?.t?.('wiki.ui_clear_selection') ?? '清除選取'}">${window.I18N?.t?.('wiki.ui_clear_btn') ?? '清除'}</button>
              </div>
            </div>
            <div class="ladder-recipe-cat-bar">
              <!-- Dynamically populated on open -->
            </div>
            <div class="ladder-recipe-modal-body">
              <!-- Dynamically populated on open -->
            </div>
          </div>
          <button type="button" class="ladder-recipe-modal-close modal-floating-close-btn" onclick="window.WikiDB.closeLadderRecipeModal()" aria-label="${window.I18N?.t?.('wiki.ui_close') ?? '關閉'}"><svg class="pokedex-close-x-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg></button>
        </div>
      </div>

      <!-- 天梯專屬側邊篩選器 (Mobile: 抽屜式 / Desktop: 左側滑動) -->
      <aside id="ladder-filter-sidebar" class="pokemon-filter-sidebar ladder-fixed-sidebar ${ctx.initialLadderCollapsed}" style="${currentWikiSubTab === 'ingredients' ? 'display:flex;' : 'display:none;'}" aria-label="${window.I18N?.t?.('wiki.ui_filter_label') ?? '篩選器'}">
        ${!ctx.isMobileH5 ? `
          <!-- 側邊欄垂直中央書籤標籤 (Desktop: 抽屜把手，展開時自動隱藏，收合時展示) -->
          <button type="button" id="ladder-sidebar-bookmark-handle" class="sidebar-bookmark-handle" onclick="window.WikiDB.toggleLadderSidebar(true)" title="${window.I18N?.t?.('wiki.ui_expand_ladder_sidebar') ?? '展開天梯篩選側邊欄'}" aria-label="${window.I18N?.t?.('wiki.ui_expand_ladder_sidebar') ?? '展開天梯篩選側邊欄'}">
            <span class="bookmark-icon">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
            </span>
            <span class="bookmark-text">${window.I18N?.t?.('wiki.ui_filter_short') ?? '篩選'}</span>
            <span class="bookmark-arrow">◀</span>
            <span id="ladder-sidebar-bookmark-badge" class="sidebar-bookmark-badge" style="display:none;"></span>
          </button>
        ` : ''}

        <div class="sidebar-header">
          <button type="button" id="ladder-sidebar-close-btn" class="sidebar-close-btn" onclick="window.WikiDB.toggleLadderSidebar(false)" title="${window.I18N?.t?.('wiki.ui_collapse_sidebar') ?? '收合側邊欄'}" aria-label="${window.I18N?.t?.('wiki.ui_collapse_sidebar') ?? '收合側邊欄'}">◀</button>
          <div class="sidebar-title-group wiki-sidebar-title-group">
            <span class="sidebar-title">${window.I18N?.t?.('wiki.ui_filter_label') ?? '篩選器'}</span>
            <button type="button" class="pokedex-formula-help-btn ladder-formula-help-btn" onclick="window.WikiDB.toggleLadderEnergyHelp(event)" title="${window.I18N?.t?.('wiki.ui_ladder_baseline_title') ?? '基準：Lv.60 滿活力 (0.45x)'}" aria-label="Ladder Energy Info">?</button>
          </div>
          <button type="button" id="ladder-reset-all-btn" class="sidebar-reset-btn" onclick="window.WikiDB.resetLadderFilters()" title="${window.I18N?.t?.('wiki.ui_reset_filters_title') ?? '重設所有條件'}">${window.I18N?.t?.('wiki.ui_reset') ?? '重設'}</button>

          <!-- 天梯基準滿活力浮窗 (Toast-style Popover) -->
          <div id="ladder-energy-help-popover" class="ladder-energy-help-popover" style="display:none;" role="tooltip">
            <div class="pokedex-energy-help-backdrop" onclick="window.WikiDB.closeLadderEnergyHelp(event)"></div>
            <div class="pokedex-energy-help-bubble ladder-energy-help-bubble">
              <div class="energy-help-title font-bold">${window.I18N?.t?.('wiki.ui_ladder_energy_help_title') ?? '天梯基準：Lv.60 滿活力'}</div>
              <div class="energy-help-body">
                ${window.I18N?.t?.('wiki.ui_ladder_energy_help_body') ?? '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算單日產能。'}
              </div>
            </div>
          </div>
        </div>

        <div class="sidebar-scrollable-content">
          <!-- 1. 搜尋寶可夢 -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_search_pkm') ?? '搜尋寶可夢'}</span>
              <button type="button" id="ladder-search-clear-btn" class="sidebar-section-clear-btn" style="${ladderSearchQuery ? 'display:inline-block;' : 'display:none;'}" onclick="window.WikiDB.clearLadderSearch()">${window.I18N?.t?.('wiki.ui_clear') ?? '清空'}</button>
            </div>
            <div class="sidebar-search-box wiki-mt-4">
              <span class="sidebar-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7"></circle>
                  <line x1="21" y1="21" x2="16.5" y2="16.5"></line>
                </svg>
              </span>
              <input type="text" id="ladder-pkm-search-input" class="sidebar-search-input" placeholder="${window.I18N?.t?.('wiki.ui_search_pkm_ph') ?? '搜尋寶可夢名稱...'}" value="${ladderSearchQuery}" oninput="window.WikiDB.onLadderSearchInput(this.value)">
            </div>
          </div>

          <!-- 2. 天梯軌道排序 (Track Sorting) -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_track_sorting') ?? '天梯軌道排序'}</span>
              <label class="ladder-top15-switch-label" title="${window.I18N?.t?.('wiki.ui_top15_title') ?? '預設開啟前15名排行'}">
                <input type="checkbox" id="ladder-top15-switch" class="ladder-switch-input" ${ladderTop15Only ? 'checked' : ''} onchange="window.WikiDB.toggleLadderTop15(this.checked)">
                <span class="ladder-switch-slider"></span>
                <span class="ladder-switch-text">${window.I18N?.t?.('wiki.ui_top15') ?? '前15名'}</span>
              </label>
            </div>
            <div class="sidebar-skills-list sidebar-2col-tags">
              <button type="button" class="tag-btn ${ladderSortOrder === 'ENERGY_ASC' ? 'active' : ''}" data-sort-order="ENERGY_ASC" onclick="window.WikiDB.setLadderSortOrder('ENERGY_ASC')">${window.I18N?.t?.('wiki.ui_sort_energy_asc') ?? '能量：低到高'}</button>
              <button type="button" class="tag-btn ${ladderSortOrder === 'ENERGY_DESC' ? 'active' : ''}" data-sort-order="ENERGY_DESC" onclick="window.WikiDB.setLadderSortOrder('ENERGY_DESC')">${window.I18N?.t?.('wiki.ui_sort_energy_desc') ?? '能量：高到低'}</button>
              <button type="button" class="tag-btn ${ladderSortOrder === 'YIELD_DESC' ? 'active' : ''}" data-sort-order="YIELD_DESC" onclick="window.WikiDB.setLadderSortOrder('YIELD_DESC')">${window.I18N?.t?.('wiki.ui_sort_yield_desc') ?? '產量：多到少'}</button>
              <button type="button" class="tag-btn ${ladderSortOrder === 'DEMAND_DESC' ? 'active' : ''}" data-sort-order="DEMAND_DESC" onclick="window.WikiDB.setLadderSortOrder('DEMAND_DESC')">${window.I18N?.t?.('wiki.ui_sort_demand_desc') ?? '大菜需求：多到少'}</button>
            </div>
          </div>

          <!-- 3. 產量與供餐梯隊 (Supply Tier) -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_supply_tier') ?? '產量供餐梯隊'}</span>
              <label class="ladder-top15-switch-label" title="${window.I18N?.t?.('wiki.ui_final_evo_title') ?? '僅顯示最終進化（稀有食材不足 2 種時自動補入未進化）'}">
                <input type="checkbox" id="ladder-final-only-switch" class="ladder-switch-input" ${(typeof getLadderFinalOnly === 'function' ? getLadderFinalOnly() : true) ? 'checked' : ''} onchange="window.WikiDB.toggleLadderFinalOnly(this.checked)">
                <span class="ladder-switch-slider"></span>
                <span class="ladder-switch-text">${window.I18N?.t?.('wiki.ui_final_evo') ?? '最終進化'}</span>
              </label>
            </div>
            <div class="sidebar-skills-list">
              <button type="button" class="tag-btn ${ladderSupplyFilter === 'ALL' ? 'active' : ''}" data-supply-filter="ALL" onclick="window.WikiDB.setLadderSupplyFilter('ALL')">${window.I18N?.t?.('wiki.ui_all') ?? '全部'}</button>
              <button type="button" class="tag-btn ${ladderSupplyFilter === 'TOP' ? 'active' : ''}" data-supply-filter="TOP" onclick="window.WikiDB.setLadderSupplyFilter('TOP')">${window.I18N?.t?.('wiki.ui_top5') ?? '前五名'}</button>
              <button type="button" class="tag-btn ${ladderSupplyFilter === 'MEALS_3' ? 'active' : ''}" data-supply-filter="MEALS_3" onclick="window.WikiDB.setLadderSupplyFilter('MEALS_3')">${window.I18N?.t?.('wiki.ui_meals_3') ?? '滿載 3 餐'}</button>
              <button type="button" class="tag-btn ${ladderSupplyFilter === 'MEALS_2' ? 'active' : ''}" data-supply-filter="MEALS_2" onclick="window.WikiDB.setLadderSupplyFilter('MEALS_2')">${window.I18N?.t?.('wiki.ui_meals_2') ?? '充足 2 餐'}</button>
            </div>
          </div>

          <!-- 4. 食材組合型態 (Recipe Structure) -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_recipe_structure') ?? '食材組合型態'}</span>
            </div>
            <div class="sidebar-skills-list">
              <button type="button" class="tag-btn ${ladderRecipeFilter === 'ALL' ? 'active' : ''}" data-recipe-filter="ALL" onclick="window.WikiDB.setLadderRecipeFilter('ALL')">${window.I18N?.t?.('wiki.ui_all') ?? '全部'}</button>
              <button type="button" class="tag-btn ${ladderRecipeFilter === 'AAA' ? 'active' : ''}" data-recipe-filter="AAA" onclick="window.WikiDB.setLadderRecipeFilter('AAA')">${window.I18N?.t?.('wiki.ui_recipe_aaa') ?? '純種 AAA'}</button>
              <button type="button" class="tag-btn ${ladderRecipeFilter === 'ABB' ? 'active' : ''}" data-recipe-filter="ABB" onclick="window.WikiDB.setLadderRecipeFilter('ABB')">${window.I18N?.t?.('wiki.ui_recipe_abb') ?? '雙食材 ABB'}</button>
              <button type="button" class="tag-btn ${ladderRecipeFilter === 'AXX' ? 'active' : ''}" data-recipe-filter="AXX" onclick="window.WikiDB.setLadderRecipeFilter('AXX')">${window.I18N?.t?.('wiki.ui_recipe_axx') ?? '混搭 AXX'}</button>
            </div>
          </div>

          <!-- 5. 寶可夢專長分類 (Specialty Type) -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_specialty_type') ?? '寶可夢專長'}</span>
              <div class="ladder-switch-with-help">
                <label class="ladder-top15-switch-label" title="${window.I18N?.t?.('wiki.ui_ing_draw_tooltip') ?? '所有專長皆以 1.0 倍發動機率為基準\n請用技能機率M/S與技能機率▲模擬補正'}">
                  <input type="checkbox" id="ladder-skill-draw-toggle" class="ladder-switch-input" ${isLadderSkillDrawExpected ? 'checked' : ''} onchange="window.WikiDB.toggleLadderSkillDrawExpected(this.checked)">
                  <span class="ladder-switch-slider"></span>
                  <span class="ladder-switch-text">${window.I18N?.t?.('wiki.ui_ing_draw') ?? '食材精選'}</span>
                </label>
                <button type="button" class="ladder-help-icon-btn" onclick="window.WikiDB.openSkillDrawHelpModal(event)" title="${window.I18N?.t?.('wiki.ui_ing_draw_tooltip') ?? '所有專長皆以 1.0 倍發動機率為基準\n請用技能機率M/S與技能機率▲模擬補正'}" aria-label="${window.I18N?.t?.('wiki.ui_skill_help') ?? '技能說明'}">?</button>
                <!-- 食材精選S 說明提示框 (點選?展示，格式與樣式與網頁版本滑鼠懸停框一致) -->
                <div id="ladder-skill-help-modal" class="ladder-skill-tooltip-popover" style="display:none;" role="tooltip">
                  <div class="ladder-skill-tooltip-backdrop" onclick="window.WikiDB.closeSkillDrawHelpModal()"></div>
                  <div class="ladder-skill-tooltip-bubble">
                    <div class="ladder-skill-tooltip-line">${window.I18N?.t?.('wiki.ui_ing_draw_line1') ?? '所有專長皆以 1.0 倍發動機率為基準'}</div>
                    <div class="ladder-skill-tooltip-line">${window.I18N?.t?.('wiki.ui_ing_draw_line2') ?? '請用技能機率M/S與技能機率▲模擬補正'}</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="sidebar-skills-list">
              <button type="button" class="tag-btn ${ladderSpecialtyFilter === 'ALL' ? 'active' : ''}" data-specialty-filter="ALL" onclick="window.WikiDB.setLadderSpecialtyFilter('ALL')">${window.I18N?.t?.('wiki.ui_all') ?? '全部'}</button>
              <button type="button" class="tag-btn ${ladderSpecialtyFilter === 'INGREDIENT' ? 'active' : ''}" data-specialty-filter="INGREDIENT" onclick="window.WikiDB.setLadderSpecialtyFilter('INGREDIENT')">${window.I18N?.t?.('wiki.ui_spec_ing') ?? '食材型'}</button>
              <button type="button" class="tag-btn ${ladderSpecialtyFilter === 'BERRY' ? 'active' : ''}" data-specialty-filter="BERRY" onclick="window.WikiDB.setLadderSpecialtyFilter('BERRY')">${window.I18N?.t?.('wiki.ui_spec_berry') ?? '樹果型'}</button>
              <button type="button" class="tag-btn ${ladderSpecialtyFilter === 'SKILL' ? 'active' : ''}" data-specialty-filter="SKILL" onclick="window.WikiDB.setLadderSpecialtyFilter('SKILL')">${window.I18N?.t?.('wiki.ui_spec_skill') ?? '技能型'}</button>
            </div>
          </div>


          <!-- 6. 副技能補正模擬 (Sub-Skill Boost Simulation) -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_subskill_boost') ?? '副技能補正模擬'}</span>
            </div>
            <div class="sidebar-skills-list sidebar-2col-tags">
              <button type="button" class="tag-btn ${isLadderIngM ? 'active' : ''}" id="ladder-ing-m-toggle" data-subskill-boost="ING_M" onclick="window.WikiDB.toggleLadderSubskill('ING_M')">${window.I18N?.t?.('wiki.ui_sub_ing_m') ?? '食材機率M'}</button>
              <button type="button" class="tag-btn ${isLadderIngS ? 'active' : ''}" id="ladder-ing-s-toggle" data-subskill-boost="ING_S" onclick="window.WikiDB.toggleLadderSubskill('ING_S')">${window.I18N?.t?.('wiki.ui_sub_ing_s') ?? '食材機率S'}</button>
              <button type="button" class="tag-btn ${isLadderSpeedM ? 'active' : ''}" id="ladder-speed-m-toggle" data-subskill-boost="SPEED_M" onclick="window.WikiDB.toggleLadderSubskill('SPEED_M')">${window.I18N?.t?.('wiki.ui_sub_spd_m') ?? '幫忙速度M'}</button>
              <button type="button" class="tag-btn ${isLadderSpeedS ? 'active' : ''}" id="ladder-speed-s-toggle" data-subskill-boost="SPEED_S" onclick="window.WikiDB.toggleLadderSubskill('SPEED_S')">${window.I18N?.t?.('wiki.ui_sub_spd_s') ?? '幫忙速度S'}</button>
              <button type="button" class="tag-btn ${isLadderSkillM ? 'active' : ''}" id="ladder-skill-m-toggle" data-subskill-boost="SKILL_M" onclick="window.WikiDB.toggleLadderSubskill('SKILL_M')">${window.I18N?.t?.('wiki.ui_sub_skl_m') ?? '技能機率M'}</button>
              <button type="button" class="tag-btn ${isLadderSkillS ? 'active' : ''}" id="ladder-skill-s-toggle" data-subskill-boost="SKILL_S" onclick="window.WikiDB.toggleLadderSubskill('SKILL_S')">${window.I18N?.t?.('wiki.ui_sub_skl_s') ?? '技能機率S'}</button>
            </div>
          </div>

          <!-- 7. 性格補正模擬 (Nature Boost Simulation - 單選) -->
          <div class="sidebar-section">
            <div class="sidebar-section-header">
              <span class="sidebar-section-title">${window.I18N?.t?.('wiki.ui_nature_boost') ?? '性格補正模擬'}</span>
            </div>
            <div class="sidebar-skills-list sidebar-2col-tags">
              <button type="button" class="tag-btn ${ladderNatureIng ? 'active' : ''}" data-nature-filter="ING" onclick="window.WikiDB.toggleLadderNatureFilter('ING')">${window.I18N?.t?.('wiki.ui_nat_ing') ?? '食材機率▲'}</button>
              <button type="button" class="tag-btn ${ladderNatureSpeed ? 'active' : ''}" data-nature-filter="SPEED" onclick="window.WikiDB.toggleLadderNatureFilter('SPEED')">${window.I18N?.t?.('wiki.ui_nat_spd') ?? '幫忙速度▲'}</button>
              <button type="button" class="tag-btn ${ladderNatureSkill ? 'active' : ''}" data-nature-filter="SKILL" onclick="window.WikiDB.toggleLadderNatureFilter('SKILL')">${window.I18N?.t?.('wiki.ui_nat_skl') ?? '技能機率▲'}</button>
            </div>
          </div>
        </div>
      </aside>

      ${typeof renderSkillLadderSidebar === 'function' ? renderSkillLadderSidebar(initialSkillLadderCollapsed, undefined, currentWikiSubTab) : ''}

      <div class="wiki-main-container">
        <!-- 二級子分頁導航 (Sub-tabs) - 精簡無大標題橫幅 -->
        <div class="wiki-subnav-bar">
          <div class="wiki-subnav-tabs" role="tablist">
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'ingredients' ? 'active' : ''}" data-subtab="ingredients" onclick="window.WikiDB.switchSubTab('ingredients')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_ing_m' : 'wiki.ui_tab_ing') ?? '食材產量天梯榜'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'skills_ladder' ? 'active' : ''}" data-subtab="skills_ladder" onclick="window.WikiDB.switchSubTab('skills_ladder')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_skl_m' : 'wiki.ui_tab_skl') ?? '主技能天梯榜'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'ratings' ? 'active' : ''}" data-subtab="ratings" onclick="window.WikiDB.switchSubTab('ratings')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_ratings_m' : 'wiki.ui_tab_ratings') ?? '培育與評級指南'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'skills' ? 'active' : ''}" data-subtab="skills" onclick="window.WikiDB.switchSubTab('skills')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_skills_m' : 'wiki.ui_tab_skills') ?? '主技能數值庫'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'subskills' ? 'active' : ''}" data-subtab="subskills" onclick="window.WikiDB.switchSubTab('subskills')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_subskills_m' : 'wiki.ui_tab_subskills') ?? '副技能與性格指南'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'values' ? 'active' : ''}" data-subtab="values" onclick="window.WikiDB.switchSubTab('values')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_values_m' : 'wiki.ui_tab_values') ?? '樹果與食材能量'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'islands' ? 'active' : ''}" data-subtab="islands" onclick="window.WikiDB.switchSubTab('islands')">${window.I18N?.t?.(isMobileH5 ? 'wiki.ui_tab_islands_m' : 'wiki.ui_tab_islands') ?? '島嶼營地與EX模式'}</button>
            <button type="button" class="wiki-subtab-btn ${currentWikiSubTab === 'items' ? 'active' : ''}" data-subtab="items" onclick="window.WikiDB.switchSubTab('items')">${window.I18N?.t?.('wiki.ui_tab_items') ?? '道具百科'}</button>
          </div>
        </div>

        <!-- 子分頁 1：主技能數值庫 (Main Skills) -->
        <div id="wiki-subpanel-skills" class="wiki-subpanel ${currentWikiSubTab === 'skills' ? 'active' : ''}" style="${currentWikiSubTab === 'skills' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('skills') ? '' : ' data-wiki-pending="1"'}>
          ${ctx.shouldRenderSubpanel('skills') ? ctx.renderSkillsBody() : ''}
        </div>

        <!-- 子分頁 2：副技能與性格指南 (Sub-Skills & Natures) -->
        <div id="wiki-subpanel-subskills" class="wiki-subpanel ${currentWikiSubTab === 'subskills' ? 'active' : ''}" style="${currentWikiSubTab === 'subskills' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('subskills') ? '' : ' data-wiki-pending="1"'}>
          ${ctx.shouldRenderSubpanel('subskills') ? ctx.renderSubskillsBody() : ''}
        </div>

        <!-- 子分頁 3：食材產量天梯榜 (Ingredient Yield Ladder) -->
        <div id="wiki-subpanel-ingredients" class="wiki-subpanel ${currentWikiSubTab === 'ingredients' ? 'active' : ''}" style="${currentWikiSubTab === 'ingredients' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('ingredients') ? '' : ' data-wiki-pending="1"'}>
          <!-- 橫向視覺天梯座標圖 (預設顯示) -->
          ${ctx.shouldRenderSubpanel('ingredients') ? `<div id="wiki-ingredient-ladder-coordinate">${renderCoordinateLadder()}</div>` : ''}
          ${ctx.isMobileH5 ? recipeFabHtml + mobileLadderHandleHtml : ''}
        </div>

        <!-- 子分頁：主技能天梯榜 (Skill Proc Ladder) -->
        <div id="wiki-subpanel-skills_ladder" class="wiki-subpanel ${currentWikiSubTab === 'skills_ladder' ? 'active' : ''}" style="${currentWikiSubTab === 'skills_ladder' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('skills_ladder') ? '' : ' data-wiki-pending="1"'}>
          <!-- 橫向視覺技能天梯座標圖 -->
          ${ctx.shouldRenderSubpanel('skills_ladder') ? `<div id="wiki-skill-ladder-coordinate">${typeof renderSkillCoordinateLadder === 'function' ? renderSkillCoordinateLadder() : ''}</div>` : ''}
          ${mobileSkillHandleHtml}
        </div>

        <!-- 子分頁 4：樹果與食材基礎能量 (Berry & Ingredient Values) -->
        <div id="wiki-subpanel-values" class="wiki-subpanel ${currentWikiSubTab === 'values' ? 'active' : ''}" style="${currentWikiSubTab === 'values' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('values') ? '' : ' data-wiki-pending="1"'}>
          ${ctx.shouldRenderSubpanel('values') ? renderValuesBoard() : ''}
        </div>

        <!-- 子分頁 5: 培育與評級指南 (Ratings & Growth) -->
        <div id="wiki-subpanel-ratings" class="wiki-subpanel ${currentWikiSubTab === 'ratings' ? 'active' : ''}" style="${currentWikiSubTab === 'ratings' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('ratings') ? '' : ' data-wiki-pending="1"'}>
          ${ctx.shouldRenderSubpanel('ratings') ? _renderWikiRatingsBody(ctx.caps, ctx.sleepExpTargetLevels) : ''}
        </div>

        <!-- 子分頁 6: 島嶼營地與EX專家模式 (Research Camps & EX Mode) -->
        <div id="wiki-subpanel-islands" class="wiki-subpanel ${currentWikiSubTab === 'islands' ? 'active' : ''}" style="${currentWikiSubTab === 'islands' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('islands') ? '' : ' data-wiki-pending="1"'}>
          ${ctx.shouldRenderSubpanel('islands') ? renderIslandsSubpanel() : ''}
        </div>

        <!-- 子分頁 7: 道具百科 (Items Encyclopedia) -->
        <div id="wiki-subpanel-items" class="wiki-subpanel ${currentWikiSubTab === 'items' ? 'active' : ''}" style="${currentWikiSubTab === 'items' ? '' : 'display:none;'}"${ctx.shouldRenderSubpanel('items') ? '' : ' data-wiki-pending="1"'}>
          ${ctx.shouldRenderSubpanel('items') ? renderItemsSubpanel() : ''}
        </div>
      </div>

      <!-- 遮罩層 (Backdrop for Mobile Drawer - 阻斷點擊穿透) -->
      <div id="ladder-sidebar-backdrop" class="sidebar-backdrop" onclick="event.preventDefault(); event.stopPropagation(); window.WikiDB.closeLadderSidebar()" ontouchend="event.preventDefault(); event.stopPropagation(); window.WikiDB.closeLadderSidebar()" ontouchstart="event.stopPropagation()"></div>
      <div id="skill-ladder-sidebar-backdrop" class="sidebar-backdrop" onclick="event.preventDefault(); event.stopPropagation(); window.WikiDB.closeSkillLadderSidebar()" ontouchend="event.preventDefault(); event.stopPropagation(); window.WikiDB.closeSkillLadderSidebar()" ontouchstart="event.stopPropagation()"></div>
    `;
  }

  // --- 道具詳細資訊彈窗與雙向圖鑑跳轉模組 (Item Detail Modal & Bidirectional Dex Linkage) ---

  function getItemLocalizedEffects(item) {
    if (!item) return '';
    return _pickLocalizedObj(item.effects || item.description);
  }

  function getItemFlavorDescription(item) {
    if (!item || !item.description) return '';
    return _pickLocalizedObj(item.description);
  }

  function getItemAcquisitionList(item) {
    if (!item || !item.acquisition) return [];
    if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.pick === 'function') {
      const picked = window.I18N.pick(item.acquisition);
      if (Array.isArray(picked)) return picked.map(s => window.I18N?.text?.(s) ?? s);
    }
    if (Array.isArray(item.acquisition['zh-TW'])) return item.acquisition['zh-TW'];
    return [];
  }

  function formatItemExchangeLimit(limitStr) {
    if (!limitStr) return '';
    const m = String(limitStr).match(/^每月\s*(\d+)\s*[個个]$/);
    if (m) {
      return window.I18N?.t?.('wiki.ui_item_monthly_limit', { n: m[1] }) ?? limitStr;
    }
    return window.I18N?.text?.(limitStr) ?? limitStr;
  }

  let activeItemModalEscHandler = null;

  function navigateToPokemonDex(pokemonId) {
    const pokedexModal = document.getElementById('pokedex-detail-modal');
    if (pokedexModal) pokedexModal.__suspendedForDetail = false;

    closeItemDetailModal();
    if (window.PokemonApp && typeof window.PokemonApp.openPokemonDetailModal === 'function') {
      window.PokemonApp.openPokemonDetailModal(pokemonId);
    } else if (typeof window.openPokemonDetailModal === 'function') {
      window.openPokemonDetailModal(pokemonId);
    }
  }

  function renderItemDetailModalContent(modal, item) {
    if (!modal || !item) return;

    const name = getItemLocalizedName(item);
    const enName = (item.name && item.name['en-US']) || '';
    const subName = (enName && enName !== name) ? enName : '';
    const catBadgeText = getItemCategoryBadgeName(item.category);
    const effectsText = getItemLocalizedEffects(item);
    const descText = getItemFlavorDescription(item);
    const channels = getItemAcquisitionList(item);
    const rawIcon = item.icon_url || '';
    const iconUrl = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? (window.resolveLocalAssetUrl(rawIcon) || rawIcon)
      : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function')
        ? (window.mapExternalToLocalAsset(rawIcon) || rawIcon)
        : rawIcon);

    const closeLabel = window.I18N?.t?.('common.close') ?? '關閉';
    const effectTitle = window.I18N?.t?.('wiki.item_effect_title') ?? '效果與說明';
    const acqTitle = window.I18N?.t?.('wiki.item_acquisition_title') ?? '獲取管道與睡點兌換';
    const relatedTitle = window.I18N?.t?.('wiki.item_related_pokemon') ?? '對應寶可夢';

    // If modal inner elements are missing, generate full markup skeleton
    if (typeof modal.querySelector === 'function' && !modal.querySelector('#wiki-item-modal-body')) {
      const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && typeof document.body.classList.contains === 'function' && document.body.classList.contains('mobile-h5-app');
      modal.innerHTML = `
        <div class="wiki-item-modal-backdrop-dismiss" onclick="window.WikiDB.closeItemDetailModal()"></div>
        <div class="wiki-item-modal-shell ${isMobileH5 ? 'is-mobile-sheet' : ''}">
          <button type="button" id="wiki-item-modal-close-btn" class="box-modal-close wiki-item-modal-close-btn modal-floating-close-btn" onclick="window.WikiDB.closeItemDetailModal()" aria-label="${escapeHtml(closeLabel)}" data-i18n-aria="common.close"><svg class="pokedex-close-x-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg></button>
          <div class="box-modal-dialog wiki-item-modal-dialog ${isMobileH5 ? 'mobile-box-sheet bottom-sheet mobile-modal-sheet' : ''}" role="document">
            <div class="box-modal-header wiki-item-modal-header">
              <div class="wiki-item-modal-title-group">
                <div class="wiki-item-modal-icon-wrap" id="wiki-item-modal-icon-wrap">
                  <img id="wiki-item-modal-icon" class="wiki-item-modal-icon" alt="Item" width="52" height="52" loading="lazy" decoding="async" onerror="if(typeof handleAssetImageError==='function'){handleAssetImageError(this);}">
                </div>
                <div class="wiki-item-modal-heading">
                  <div class="wiki-item-modal-title-row">
                    <h3 id="wiki-item-modal-title" class="wiki-item-modal-title">--</h3>
                    <span id="wiki-item-modal-cat-badge" class="wiki-item-category-badge wiki-item-modal-cat-badge">--</span>
                  </div>
                  <p id="wiki-item-modal-subtitle" class="wiki-item-modal-subtitle">--</p>
                </div>
              </div>
            </div>

            <div class="box-modal-body wiki-item-modal-body" id="wiki-item-modal-body">
              <section class="wiki-item-modal-section wiki-item-desc-section">
                <h4 class="wiki-item-section-title" data-i18n="wiki.item_effect_title">${escapeHtml(effectTitle)}</h4>
                <div id="wiki-item-modal-stat-hero" class="wiki-item-modal-stat-hero" style="display:none;"></div>
                <p id="wiki-item-modal-effects" class="wiki-item-modal-effects font-bold">--</p>
                <p id="wiki-item-modal-desc" class="wiki-item-modal-desc">--</p>
              </section>

              <section class="wiki-item-modal-section wiki-item-shop-section">
                <h4 class="wiki-item-section-title" data-i18n="wiki.item_acquisition_title">${escapeHtml(acqTitle)}</h4>
                <div class="wiki-item-pricing-grid" id="wiki-item-modal-pricing"></div>
                <ul class="wiki-item-acq-list" id="wiki-item-modal-acq-list"></ul>
              </section>

              <section class="wiki-item-modal-section wiki-item-pokemon-section" id="wiki-item-modal-pokemon-section">
                <div class="wiki-item-section-header">
                  <h4 class="wiki-item-section-title" id="wiki-item-pokemon-section-title" data-i18n="wiki.item_related_pokemon">${escapeHtml(relatedTitle)}</h4>
                </div>
                <div class="wiki-item-pokemon-grid" id="wiki-item-modal-pokemon-grid"></div>
              </section>
            </div>
          </div>
        </div>
      `;
    }

    if (typeof modal.querySelector !== 'function') return;

    // Ensure existing or newly created modal headings/aria labels reflect current language immediately
    if (typeof modal.querySelectorAll === 'function') {
      modal.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key === 'wiki.item_effect_title') el.textContent = effectTitle;
        else if (key === 'wiki.item_acquisition_title') el.textContent = acqTitle;
        else if (key === 'wiki.item_related_pokemon') el.textContent = relatedTitle;
        else if (key && typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') {
          el.textContent = window.I18N.t(key, el.textContent);
        }
      });
      modal.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (key === 'common.close' && typeof el.setAttribute === 'function') {
          el.setAttribute('aria-label', closeLabel);
        } else if (key && typeof el.setAttribute === 'function' && typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') {
          el.setAttribute('aria-label', window.I18N.t(key, el.getAttribute('aria-label') || ''));
        }
      });
    }

    // 1. Header populate
    const iconEl = modal.querySelector('#wiki-item-modal-icon');
    if (iconEl) {
      if (iconEl.style) iconEl.style.opacity = '';
      if (iconEl.dataset) {
        delete iconEl.dataset.fallbackStep;
        delete iconEl.dataset.fb;
        delete iconEl.dataset.retrySrc;
        delete iconEl.dataset.pkImgFailed;
        delete iconEl.dataset.pkImgFallback;
        delete iconEl.dataset.pkTriedOnline;
        delete iconEl.dataset.orig;
      }
      iconEl.onerror = null;
      iconEl.src = iconUrl;
      iconEl.alt = name;
    }

    const titleEl = modal.querySelector('#wiki-item-modal-title');
    if (titleEl) {
      titleEl.textContent = name;
    }

    const catBadgeEl = modal.querySelector('#wiki-item-modal-cat-badge');
    if (catBadgeEl) {
      catBadgeEl.textContent = catBadgeText;
      catBadgeEl.className = 'wiki-item-category-badge wiki-item-modal-cat-badge wiki-item-cat-' + item.category;
    }

    const subtitleEl = modal.querySelector('#wiki-item-modal-subtitle');
    if (subtitleEl) {
      subtitleEl.textContent = subName;
      subtitleEl.style.display = subName ? '' : 'none';
    }

    // 2. Effects & Description with Stat Hero
    const effectsEl = modal.querySelector('#wiki-item-modal-effects');
    if (effectsEl) {
      effectsEl.textContent = effectsText;
    }

    let statHeroEl = modal.querySelector('#wiki-item-modal-stat-hero');
    const stat = getItemHighlightStat(item);
    if (!statHeroEl && effectsEl && effectsEl.parentNode) {
      statHeroEl = document.createElement('div');
      statHeroEl.id = 'wiki-item-modal-stat-hero';
      statHeroEl.className = 'wiki-item-modal-stat-hero';
      effectsEl.parentNode.insertBefore(statHeroEl, effectsEl);
    }
    if (statHeroEl) {
      if (stat) {
        statHeroEl.className = `wiki-item-modal-stat-hero stat-type-${stat.type}`;
        statHeroEl.innerHTML = `
          <div class="stat-hero-badge">
            <span class="stat-hero-val font-mono">${escapeHtml(stat.val)}</span>
            ${stat.unit ? `<span class="stat-hero-unit font-mono">${escapeHtml(stat.unit)}</span>` : ''}
          </div>
          <div class="stat-hero-meta">
            <span class="stat-hero-title">${escapeHtml(stat.lbl)}</span>
          </div>
        `;
        statHeroEl.style.display = 'flex';
      } else {
        statHeroEl.innerHTML = '';
        statHeroEl.style.display = 'none';
      }
    }

    const descEl = modal.querySelector('#wiki-item-modal-desc');
    if (descEl) {
      if (descText && descText !== effectsText) {
        descEl.textContent = descText;
        descEl.style.display = '';
      } else {
        descEl.textContent = '';
        descEl.style.display = 'none';
      }
    }

    // 3. Pricing Grid & Acquisition List
    const pricingEl = modal.querySelector('#wiki-item-modal-pricing');
    if (pricingEl) {
      const sleepPoints = item.sleep_points || {};
      const hasRegular = sleepPoints.regular !== null && sleepPoints.regular !== undefined;
      const hasPremium = sleepPoints.premium !== null && sleepPoints.premium !== undefined;
      const hasDiamonds = item.diamonds !== null && item.diamonds !== undefined;

      const regularValText = hasRegular
        ? `${Number(sleepPoints.regular).toLocaleString()} pt`
        : (hasPremium ? (window.I18N?.t?.('wiki.ui_item_prem_only') ?? '僅限高級交換所') : (window.I18N?.t?.('wiki.ui_item_not_sold') ?? '非交換所販售'));
      const regularLimitText = hasRegular && sleepPoints.limit_regular ? formatItemExchangeLimit(sleepPoints.limit_regular) : '';

      const premiumValText = hasPremium
        ? `${Number(sleepPoints.premium).toLocaleString()} pt`
        : (window.I18N?.t?.('wiki.ui_item_none') ?? '無');
      const premiumLimitText = hasPremium && sleepPoints.limit_premium ? formatItemExchangeLimit(sleepPoints.limit_premium) : '';

      pricingEl.innerHTML = `
        <div class="wiki-item-price-pill ${hasRegular ? '' : 'is-empty'}">
          <span class="price-label">${window.I18N?.t?.('wiki.ui_item_reg_exchange') ?? '一般睡眠點數'}</span>
          <span class="price-value ${hasRegular ? 'text-highlight' : 'text-muted'}">${regularValText}</span>
          ${regularLimitText ? `<span class="price-limit font-mono">${escapeHtml(regularLimitText)}</span>` : ''}
        </div>
        <div class="wiki-item-price-pill ${hasPremium ? '' : 'is-empty'}">
          <span class="price-label">${window.I18N?.t?.('wiki.ui_item_prem_exchange') ?? '高級睡眠點數'}</span>
          <span class="price-value ${hasPremium ? 'text-highlight' : 'text-muted'}">${premiumValText}</span>
          ${premiumLimitText ? `<span class="price-limit font-mono">${escapeHtml(premiumLimitText)}</span>` : ''}
        </div>
        ${hasDiamonds ? `
        <div class="wiki-item-price-pill has-diamonds">
          <span class="price-label">${window.I18N?.t?.('wiki.ui_item_diamond_shop') ?? '鑽石商店'}</span>
          <span class="price-value text-diamonds">${item.diamonds} ${window.I18N?.t?.('wiki.ui_item_diamonds_unit') ?? '鑽石'}</span>
          <span class="price-limit">${window.I18N?.t?.('wiki.ui_item_direct_buy') ?? '直接購買'}</span>
        </div>
        ` : ''}
      `;
    }

    const acqListEl = modal.querySelector('#wiki-item-modal-acq-list');
    if (acqListEl) {
      if (channels.length > 0) {
        acqListEl.innerHTML = channels.map(ch => `<li class="wiki-item-acq-item">${escapeHtml(ch)}</li>`).join('');
      } else {
        acqListEl.innerHTML = `<li class="wiki-item-acq-item text-muted">${window.I18N?.t?.('wiki.ui_item_no_channels') ?? '暫無常規獲取紀錄'}</li>`;
      }
    }

    // 4. Associated Pokemon Grid (Item -> Dex)
    const pkmSectionEl = modal.querySelector('#wiki-item-modal-pokemon-section');
    const pkmGridEl = modal.querySelector('#wiki-item-modal-pokemon-grid');
    const pkmCountEl = modal.querySelector('#wiki-item-modal-pkm-count');
    if (pkmCountEl) pkmCountEl.remove();

    const pkmSectionTitleEl = modal.querySelector('#wiki-item-pokemon-section-title');

    const shouldShowPokemon = item.category === 'evolution' || (Array.isArray(item.pokemon_ids) && item.pokemon_ids.length > 0);

    if (pkmSectionEl) {
      if (!shouldShowPokemon) {
        pkmSectionEl.style.display = 'none';
      } else {
        pkmSectionEl.style.display = 'block';
        const pkmIds = item.pokemon_ids || [];

        if (pkmSectionTitleEl) {
          const sectionTitle = item.category === 'evolution'
            ? (window.I18N?.t?.('wiki.ui_item_evo_pkm') ?? '對應可進化寶可夢')
            : (window.I18N?.t?.('wiki.ui_item_assoc_pkm') ?? '對應寶可夢');
          pkmSectionTitleEl.textContent = sectionTitle;
        }

        if (pkmGridEl) {
          if (pkmIds.length === 0) {
            pkmGridEl.innerHTML = `
              <div class="wiki-item-pkm-empty">
                <p>${window.I18N?.t?.('wiki.ui_item_pkm_empty') ?? '目前圖鑑中尚無需要此道具的寶可夢。'}</p>
              </div>
            `;
          } else {
            const idx = typeof _getWikiPkmIndex === 'function' ? _getWikiPkmIndex() : {};

            pkmGridEl.innerHTML = pkmIds.map(pkmId => {
              const idStr = String(pkmId);
              const padId = idStr.padStart(3, '0');
              const p = idx['id:' + idStr] || idx['no:' + padId];
              const pkmName = p
                ? (window.I18N?.getPokemonName?.(p) ?? (p.name_cn || p.name || p.name_en || ''))
                : `Pokemon #${pkmId}`;
              const pkmNo = p ? (p.formatted_no || String(p.id).padStart(3, '0')) : padId;
              const rawPkmIcon = (p && typeof window !== 'undefined' && typeof window.getItemIcon === 'function')
                ? window.getItemIcon(p)
                : (p && p.icon_url ? p.icon_url : `https://www.serebii.net/pokemonsleep/pokemon/icon/${pkmNo}.png`);
              const pkmIcon = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
                ? window.resolveLocalAssetUrl(rawPkmIcon)
                : rawPkmIcon;
              const targetId = p ? p.id : pkmId;
              const viewTitle = window.I18N?.t?.('wiki.ui_item_view_pkm', { name: escapeHtml(pkmName) })
                ?? `查看 ${escapeHtml(pkmName)} 圖鑑評測`;

              return `
                <button type="button" class="wiki-item-pkm-card"
                  onclick="window.WikiDB.navigateToPokemonDex('${targetId}'); if (window.PokemonApp && window.PokemonApp.openPokemonDetailModal) { window.PokemonApp.openPokemonDetailModal('${targetId}'); }"
                  title="${viewTitle}">
                  <img src="${pkmIcon}" class="wiki-item-pkm-avatar" alt="${escapeHtml(pkmName)}" width="40" height="40" loading="lazy" decoding="async" />
                  <div class="wiki-item-pkm-info">
                    <span class="wiki-item-pkm-no font-mono">No.${pkmNo}</span>
                    <span class="wiki-item-pkm-name">${escapeHtml(pkmName)}</span>
                  </div>
                  <span class="wiki-item-pkm-arrow font-mono" aria-hidden="true">&rarr;</span>
                </button>
              `;
            }).join('');
          }
        }
      }
    }
  }

  function openItemDetailModal(itemId) {
    if (!itemId) return;
    try {
      const allItems = getMasterItemsData();
      const item = allItems.find(i => i.id === itemId);
      if (!item) {
        console.warn('[WikiDB] Item not found:', itemId);
        return;
      }

      let modal = null;
      try {
        if (typeof document !== 'undefined' && typeof document.getElementById === 'function') {
          modal = document.getElementById('wiki-item-detail-modal');
        }
      } catch (e) {}

      if (!modal) {
        if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
          try {
            modal = document.createElement('div');
            modal.id = 'wiki-item-detail-modal';
            modal.className = 'wiki-item-modal-backdrop';
            if (typeof modal.setAttribute === 'function') {
              modal.setAttribute('role', 'dialog');
              modal.setAttribute('aria-modal', 'true');
              modal.setAttribute('aria-labelledby', 'wiki-item-modal-title');
            }
            if (document.body && typeof document.body.appendChild === 'function') {
              document.body.appendChild(modal);
            }
          } catch (e) {}
        }
      }

      if (!modal) {
        return;
      }

      // Modal Suspension Protocol: suspend Pokédex modal if open to prevent stacked backdrops
      let pokedexModal = null;
      try {
        if (typeof document !== 'undefined' && typeof document.getElementById === 'function') {
          pokedexModal = document.getElementById('pokedex-detail-modal');
          if (pokedexModal && pokedexModal.style && pokedexModal.style.display !== 'none') {
            pokedexModal.style.display = 'none';
            pokedexModal.__suspendedForDetail = true;
          }
        }
      } catch (e) {}

      renderItemDetailModalContent(modal, item);

      try { if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal); else if (typeof document !== 'undefined' && document.body && typeof document.body.appendChild === 'function' && modal.parentElement !== document.body) document.body.appendChild(modal); } catch (e) {}
      try { if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal); } catch (e) {}
      if (modal.style) modal.style.display = 'flex';
      try {
        if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
          document.body.classList.add('item-modal-open');
          document.body.classList.add('modal-open');
        }
        if (document.body && document.body.style) document.body.style.overflow = 'hidden';
      } catch (e) {}
      try { if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState(); } catch (e) {}
      try {
        if (activeItemModalEscHandler && typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
          document.removeEventListener('keydown', activeItemModalEscHandler);
        }
        activeItemModalEscHandler = (e) => { if (e && e.key === 'Escape') closeItemDetailModal(); };
        if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('keydown', activeItemModalEscHandler);
      } catch (e) {}
    } catch (err) {
      console.warn('[WikiDB] openItemDetailModal error:', err);
    }
  }

  function closeItemDetailModal() {
    try {
      if (activeItemModalEscHandler) {
        if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
          document.removeEventListener('keydown', activeItemModalEscHandler);
        }
        activeItemModalEscHandler = null;
      }

      let modal = null;
      try {
        if (typeof document !== 'undefined' && typeof document.getElementById === 'function') {
          modal = document.getElementById('wiki-item-detail-modal');
        }
      } catch (e) {}
      if (!modal) return;

      const cleanup = () => {
        if (modal.style) modal.style.display = 'none';

        // Restore Pokédex modal if it was suspended
        try {
          const pokedexModal = document.getElementById('pokedex-detail-modal');
          if (pokedexModal && pokedexModal.__suspendedForDetail) {
            pokedexModal.__suspendedForDetail = false;
            if (pokedexModal.style) pokedexModal.style.display = 'flex';
            if (typeof window.prepareOverlayOpen === 'function') {
              window.prepareOverlayOpen(pokedexModal);
            }
            if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
              document.body.classList.add('pokedex-modal-open');
            }
          } else {
            if (document.body && document.body.classList && typeof document.body.classList.remove === 'function') {
              document.body.classList.remove('item-modal-open');
              document.body.classList.remove('modal-open');
            }
            if (document.body && document.body.style) {
              document.body.style.overflow = '';
            }
          }
        } catch (e) {}

        try {
          if (typeof window.syncOverlayOpenState === 'function') {
            window.syncOverlayOpenState();
          }
        } catch (e) {}
      };

      if (typeof window.animateOverlayClose === 'function') {
        window.animateOverlayClose(modal, cleanup);
      } else {
        cleanup();
      }
    } catch (err) {
      console.warn('[WikiDB] closeItemDetailModal error:', err);
    }
  }

  function renderWikiLayout(container) {
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
    const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
    const isLadderOpen = typeof window.getSidebarSavedState === 'function' ? window.getSidebarSavedState('pksleep_ladder_sidebar_open', true) : true;
    const initialLadderCollapsed = isMobileH5 ? 'collapsed' : (isLadderOpen ? '' : 'collapsed');
    const isSkillLadderOpen = typeof window.getSidebarSavedState === 'function' ? window.getSidebarSavedState('pksleep_skill_ladder_sidebar_open', true) : true;
    const initialSkillLadderCollapsed = isMobileH5 ? 'collapsed' : (isSkillLadderOpen ? '' : 'collapsed');
    const isWikiMainActive = !!(container && (
      (container.style && container.style.display !== 'none' && !container.hidden) ||
      (typeof document !== 'undefined' && document.getElementById && document.getElementById('tab-wiki') && document.getElementById('tab-wiki').classList && document.getElementById('tab-wiki').classList.contains('active')) ||
      (!container.style && (!document.getElementById || !document.getElementById('tab-wiki')))
    ));
    const gameCfg = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                    (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    const caps = (typeof _getWikiCaps === 'function') ? _getWikiCaps() : (gameCfg && typeof gameCfg.getCaps === 'function' ? gameCfg.getCaps() : { POKEMON_LEVEL_CAP: 70, THEORETICAL_MAX_LEVEL: 100 });
    const sleepExpTargetLevels = (gameCfg && typeof gameCfg.getSleepExpTargetLevels === 'function')
      ? gameCfg.getSleepExpTargetLevels()
      : Array.from(new Set([30, 50, 60, caps.POKEMON_LEVEL_CAP, 80, caps.THEORETICAL_MAX_LEVEL].filter(Boolean))).sort((a, b) => a - b);

    // 實際瀏覽器環境（掛載 SubtabPager 時）首次渲染僅同步產出當前活躍子分頁（例如食材天梯），其餘子分頁改由 SubtabPager 於首幀後背景預熱，避免一次建構上萬 DOM 節點拖慢首開速度
    const deferSubpanels = !!(container && container.id === 'panel-wiki' && typeof window !== 'undefined' && window.SubtabPager);
    const shouldRenderSubpanel = (subName) => {
      if (typeof _isWikiSubtabChunkReady === 'function' && !_isWikiSubtabChunkReady(subName)) return false;
      return !deferSubpanels || subName === currentWikiSubTab;
    };


    function _renderWikiSubpanelBody(subTabId) {
      if (subTabId === 'skills') return _renderWikiSkillsBody();
      if (subTabId === 'subskills') return _renderWikiSubskillsBody(base);
      if (subTabId === 'ingredients') {
        const ingFabs = (isMobileH5 && typeof _buildIngredientsMobileFabsHtml === 'function') ? _buildIngredientsMobileFabsHtml() : '';
        return `<div id="wiki-ingredient-ladder-coordinate">${renderCoordinateLadder()}</div>${ingFabs}`;
      }
      if (subTabId === 'skills_ladder') {
        const skillFab = (isMobileH5 && typeof renderSkillLadderMobileHandle === 'function') ? renderSkillLadderMobileHandle('skills_ladder') : '';
        if (typeof _isWikiSubtabChunkReady === 'function' && !_isWikiSubtabChunkReady('skills_ladder')) {
          _ensureWikiSubtabChunk('skills_ladder').then((ok) => {
            if (!ok) return;
            const p = document.getElementById('wiki-subpanel-skills_ladder');
            if (p) {
              p.innerHTML = `<div id="wiki-skill-ladder-coordinate">${typeof renderSkillCoordinateLadder === 'function' ? renderSkillCoordinateLadder() : ''}</div>${skillFab}`;
              if (typeof p.removeAttribute === 'function') p.removeAttribute('data-wiki-pending');
              if (typeof bindWikiFloatingFabs === 'function') { try { bindWikiFloatingFabs(); } catch (e) {} }
              if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
                try { window.I18N.updatePageTranslations(); } catch (e) {}
              }
              if (typeof _wikiPager !== 'undefined' && _wikiPager && typeof _wikiPager.syncFragments === 'function') {
                try { _wikiPager.syncFragments(); } catch (e) {}
              }
              if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.prewarmPaneImages === 'function') {
                try { window.SubtabPager.prewarmPaneImages(p, 120); } catch (e) {}
              }
            }
          }).catch(() => {});
          return `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);">${window.I18N?.t?.('pokedex.loading') ?? '載入中...'}</div>${skillFab}`;
        }
        return `<div id="wiki-skill-ladder-coordinate">${typeof renderSkillCoordinateLadder === 'function' ? renderSkillCoordinateLadder() : ''}</div>${skillFab}`;
      }
      if (subTabId === 'values') return renderValuesBoard();
      if (subTabId === 'ratings') return _renderWikiRatingsBody(caps, sleepExpTargetLevels);
      if (subTabId === 'islands') {
        if (typeof _isWikiSubtabChunkReady === 'function' && !_isWikiSubtabChunkReady('islands')) {
          _ensureWikiSubtabChunk('islands').then((ok) => {
            if (!ok) return;
            const p = document.getElementById('wiki-subpanel-islands');
            if (p) {
              p.innerHTML = renderIslandsSubpanel();
              if (typeof p.removeAttribute === 'function') p.removeAttribute('data-wiki-pending');
              try { placeIslandSceneLayer(true); } catch (e) {}
              if (currentWikiSubTab === 'islands') {
                try { bindIslandSpawnsCoordinator(); } catch (e) {}
              }
              if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
                try { window.I18N.updatePageTranslations(); } catch (e) {}
              }
              if (typeof _wikiPager !== 'undefined' && _wikiPager && typeof _wikiPager.syncFragments === 'function') {
                try { _wikiPager.syncFragments(); } catch (e) {}
              }
              if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.prewarmPaneImages === 'function') {
                try { window.SubtabPager.prewarmPaneImages(p, 120); } catch (e) {}
              }
            }
          }).catch(() => {});
          return `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);">${window.I18N?.t?.('pokedex.loading') ?? '載入中...'}</div>`;
        }
        return renderIslandsSubpanel();
      }
      if (subTabId === 'items') return renderItemsSubpanel();
      return '';
    }
    container._renderWikiSubpanelBody = _renderWikiSubpanelBody;

    // 清除先前在 Mobile H5 透過 portalMobileOverlays 搬移至 document.body 的舊語系覆蓋層，避免 pruneOverlayDuplicates 保留舊語系側邊欄
    const WIKI_OVERLAY_IDS = [
      'ladder-recipe-modal',
      'ladder-filter-sidebar',
      'ladder-sidebar-backdrop',
      'ladder-sidebar-bookmark-handle',
      'ladder-recipe-highlight-fab',
      'skill-ladder-filter-sidebar',
      'skill-ladder-sidebar-backdrop',
      'skill-ladder-sidebar-bookmark-handle',
      'wiki-item-detail-modal'
    ];
    if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
      WIKI_OVERLAY_IDS.forEach((oid) => {
        document.querySelectorAll('[id="' + oid + '"]').forEach((node) => {
          if (node && node.parentNode && (!container || !container.contains || !container.contains(node))) {
            try { node.parentNode.removeChild(node); } catch (e) {}
          }
        });
      });
    }

    container.innerHTML = _buildWikiLayoutHtml({
      isMobileH5,
      isWikiMainActive,
      initialLadderCollapsed,
      initialSkillLadderCollapsed,
      caps,
      sleepExpTargetLevels,
      shouldRenderSubpanel,
      renderSkillsBody: _renderWikiSkillsBody,
      renderSubskillsBody: () => _renderWikiSubskillsBody(base)
    });

    if (typeof window.pruneOverlayDuplicates === 'function') {
      window.pruneOverlayDuplicates(WIKI_OVERLAY_IDS);
    }

    try {
      initCalcCustomSelects();
      if (typeof bindWikiFloatingFabs === 'function') bindWikiFloatingFabs();
      if (typeof bindWikiSubtabPager === 'function') bindWikiSubtabPager();
      if (typeof _isWikiSubtabChunkReady === 'function' && !_isWikiSubtabChunkReady(currentWikiSubTab)) {
        const activeSub = document.getElementById(`wiki-subpanel-${currentWikiSubTab}`);
        if (activeSub) activeSub.innerHTML = _renderWikiSubpanelBody(currentWikiSubTab);
      }
    } catch (e) {}
  }

  function handleLadderGroupHover(e) {
    const target = e.target.closest('[data-pkm-group]');
    if (!target) return;
    const groupName = target.getAttribute('data-pkm-group');
    if (!groupName) return;
    const skillLadder = target.closest('.wiki-skill-coordinate-ladder');
    if (skillLadder) {
      const siblings = skillLadder.querySelectorAll(`[data-pkm-group="${groupName}"]`);
      siblings.forEach(el => el.classList.add('group-hover-active'));
      return;
    }
    const row = target.closest('.ladder-track-row, .ladder-tail-track-row');
    if (!row) return;
    const siblings = row.querySelectorAll(`[data-pkm-group="${groupName}"]`);
    siblings.forEach(el => el.classList.add('group-hover-active'));
  }

  function handleLadderGroupHoverOut(e) {
    const target = e.target.closest('[data-pkm-group]');
    if (!target) return;
    const groupName = target.getAttribute('data-pkm-group');
    if (!groupName) return;
    const skillLadder = target.closest('.wiki-skill-coordinate-ladder');
    if (skillLadder) {
      const siblings = skillLadder.querySelectorAll(`[data-pkm-group="${groupName}"]`);
      siblings.forEach(el => el.classList.remove('group-hover-active'));
      return;
    }
    const row = target.closest('.ladder-track-row, .ladder-tail-track-row');
    if (!row) return;
    const siblings = row.querySelectorAll(`[data-pkm-group="${groupName}"]`);
    siblings.forEach(el => el.classList.remove('group-hover-active'));
  }

  // 導出全局命名空間與公共函數 (支援 window.WikiDB 及 window 全域名稱)
  const WikiDBExport = {
    MAIN_SKILLS_DATA,
    SUB_SKILLS_DATA,
    TRIGGER_CHANCE_MATRIX,
    HELPING_SPEED_MATRIX,
    NATURES_EFFECT_DATA,
    RATINGS_GUIDE_DATA,
    SLEEP_DAYS_BASELINE,
    BERRY_VALUES_DATA,
    INGREDIENT_VALUES_DATA,
    LV60_COORDINATE_LADDER_DATA,
    mergeRecipeCodes,
    matchesLadderRecipeFilter,
    matchesLadderSearch,
    init: initWikiModule,
    renderWikiLayout: renderWikiLayout,
    switchSubTab: switchWikiSubTab,
    switchWikiSubTab: switchWikiSubTab,
    getCurrentSubTab: getCurrentSubTab,
    getCurrentSkillsCategory: () => currentSkillsCategory,
    switchLadderView: switchLadderView,
    filterSkills: filterWikiSkills,
    filterWikiSkills: filterWikiSkills,
    filterIngredients: filterWikiIngredients,
    filterWikiIngredients: filterWikiIngredients,
    switchStack: switchChargeStock,
    switchChargeStock: switchChargeStock,
    switchBoost: switchHelperBoost,
    switchHelperBoost: switchHelperBoost,
    toggleDetail: toggleDetailTable,
    toggleDetailTable: toggleDetailTable,
    updateBerryLevel: updateBerryLevel,
    updateBerryIsland: updateBerryIsland,
    toggleBerryFavorite: toggleBerryFavorite,
    toggleFavorite: toggleBerryFavorite,
    toggleLadderTop15: toggleLadderTop15,
    getLadderTop15Only: getLadderTop15Only,
    toggleLadderFinalOnly: typeof toggleLadderFinalOnly === 'function' ? toggleLadderFinalOnly : null,
    getLadderFinalOnly: typeof getLadderFinalOnly === 'function' ? getLadderFinalOnly : null,
    buildDynamicIngredientLadder: typeof buildDynamicIngredientLadder === 'function' ? buildDynamicIngredientLadder : null,
    getActiveCoordinateLadderData: typeof getActiveCoordinateLadderData === 'function' ? getActiveCoordinateLadderData : null,
    getDynamicTopRecipeForIngredient: typeof getDynamicTopRecipeForIngredient === 'function' ? getDynamicTopRecipeForIngredient : null,
    invalidateDynamicLadderCache: typeof invalidateDynamicLadderCache === 'function' ? invalidateDynamicLadderCache : null,
    toggleLadderIngM: toggleLadderIngM,
    toggleLadderIngS: toggleLadderIngS,
    toggleLadderSpeedM: toggleLadderSpeedM,
    toggleLadderSpeedS: toggleLadderSpeedS,
    toggleLadderSkillM: toggleLadderSkillM,
    toggleLadderSkillS: toggleLadderSkillS,
    toggleLadderSubskill: toggleLadderSubskill,
    toggleLadderNatureIng: toggleLadderNatureIng,
    toggleLadderNatureSpeed: toggleLadderNatureSpeed,
    toggleLadderNatureFilter: toggleLadderNatureFilter,
    getLadderNature: getLadderNature,
    setLadderNature: setLadderNature,
    toggleLadderRecipeMultiSelect: toggleLadderRecipeMultiSelect,
    onLadderSearch: onLadderSearch,
    onLadderSearchInput: onLadderSearchInput,
    clearLadderSearch: clearLadderSearch,
    setLadderSupplyFilter: setLadderSupplyFilter,
    setLadderRecipeFilter: setLadderRecipeFilter,
    setLadderSpecialtyFilter: setLadderSpecialtyFilter,
    toggleLadderSkillDrawExpected: toggleLadderSkillDrawExpected,
    getLadderSkillDrawExpected: getLadderSkillDrawExpected,
    getPokemonSkillDrawBonus: getPokemonSkillDrawBonus,
    hasPokemonIngSelectSkill: hasPokemonIngSelectSkill,
    INGREDIENT_DRAW_SKILL_EXPECTATIONS: INGREDIENT_DRAW_SKILL_EXPECTATIONS,
    setLadderSortOrder: setLadderSortOrder,
    getLadderSortOrder: getLadderSortOrder,
    resetLadderFilters: resetLadderFilters,
    refreshCoordinateLadder: refreshCoordinateLadder,
    renderCoordinateLadder: renderCoordinateLadder,
    handleLadderGroupHover: handleLadderGroupHover,
    handleLadderGroupHoverOut: handleLadderGroupHoverOut,
    recalcTriggerChance: recalcTriggerChance,
    recalcSleepDays: recalcSleepDays,
    initCalcCustomSelects: initCalcCustomSelects,
    openLadderSidebar: openLadderSidebar,
    closeLadderSidebar: closeLadderSidebar,
    toggleLadderSidebar: toggleLadderSidebar,
    openIngredientRankingModal: openIngredientRankingModal,
    closeIngredientRankingModal: closeIngredientRankingModal,
    updateLadderActiveFilterBadge: updateLadderActiveFilterBadge,
    toggleSkillCard: toggleSkillCard,
    toggleSkillStepper: toggleSkillStepper,
    TOP_RECIPES_FOR_INGREDIENTS: TOP_RECIPES_FOR_INGREDIENTS,
    getPokemonLadderSpecialty: getPokemonLadderSpecialty,
    ISLANDS_DATA: ISLANDS_DATA,
    _hydrateCampsData: typeof _hydrateCampsData === 'function' ? _hydrateCampsData : undefined,
    _hydrateSkillLadderData: typeof _hydrateSkillLadderData === 'function' ? _hydrateSkillLadderData : undefined,
    SLEEP_STYLE_GOALS_DATA: SLEEP_STYLE_GOALS_DATA,
    selectIsland: selectIsland,
    toggleIslandExpertMode: toggleIslandExpertMode,
    filterIslandSleepType: filterIslandSleepType,
    renderIslandsSubpanel: renderIslandsSubpanel,
    getCurrentIslandId: () => currentIslandId,
    getIsExpertModeActive: () => isExpertModeActive,
    getCurrentIslandSleepType: () => currentIslandSleepType,
    getIslandPokemonDexOrder: getIslandPokemonDexOrder,
    getIslandPokemonDexCode: getIslandPokemonDexCode,
    getPokemonAvatarUrl: getPokemonAvatarUrl,
    sortIslandSpawns: sortIslandSpawns,
    getIslandSpawnsSort: getIslandSpawnsSort,
    getSnorlaxRankScore: getSnorlaxRankScore,
    TOP_7_RECIPES_HIGHLIGHT: TOP_7_RECIPES_HIGHLIGHT, TOP_10_RECIPES_HIGHLIGHT: TOP_7_RECIPES_HIGHLIGHT,
    TOP_RECIPES_BY_CATEGORY: TOP_RECIPES_BY_CATEGORY, recomputeTopRecipesByCategory: recomputeTopRecipesByCategory, getLadderDishIcon: getLadderDishIcon, getActiveHighlightRecipes: getActiveHighlightRecipes,
    openLadderRecipeModal: openLadderRecipeModal,
    closeLadderRecipeModal: closeLadderRecipeModal,
    openSkillDrawHelpModal: openSkillDrawHelpModal,
    closeSkillDrawHelpModal: closeSkillDrawHelpModal,
    selectLadderHighlightRecipe: selectLadderHighlightRecipe,
    clearLadderHighlightRecipe: clearLadderHighlightRecipe,
    switchLadderRecipeCategory: switchLadderRecipeCategory,
    getLadderRecipeCategory: () => ladderRecipeCategory,
    getLadderHighlightRecipe: () => ladderHighlightRecipe,
    toggleLadderEnergyHelp: toggleLadderEnergyHelp,
    closeLadderEnergyHelp: closeLadderEnergyHelp,
    toggleIslandLegendaryOnly: toggleIslandLegendaryOnly,
    getSavedIslandLegendaryOnly: getSavedIslandLegendaryOnly,
    getIsIslandLegendaryOnly: () => isIslandLegendaryOnly,
    getSleepStyleData: getSleepStyleData,
    toggleIslandSleepRewards: toggleIslandSleepRewards,
    getSavedIslandSleepRewards: getSavedIslandSleepRewards,
    getIsIslandSleepRewardsVisible: () => isIslandSleepRewardsVisible,
    showSleepStylePopover: showSleepStylePopover,
    closeSleepStylePopover: closeSleepStylePopover,
    formatSnorlaxRankBadge: formatSnorlaxRankBadge,
    filterItemsByCategory: filterItemsByCategory,
    handleItemsSearch: handleItemsSearch,
    handleItemsSearchInput: handleItemsSearchInput,
    clearItemsSearch: clearItemsSearch,
    resetItemsFilters: resetItemsFilters,
    filterItems: filterItems,
    searchItems: searchItems,
    renderItemsSubpanel: renderItemsSubpanel,
    renderFilteredItemsGrid: renderFilteredItemsGrid,
    getItemsCategory: () => currentItemsCategory,
    getItemsSearchQuery: () => currentItemsSearchQuery,
    getMaxUnlockedPotCapacity: () => {
      const goals = (typeof SLEEP_STYLE_GOALS_DATA !== 'undefined' && Array.isArray(SLEEP_STYLE_GOALS_DATA)) ? SLEEP_STYLE_GOALS_DATA : [];
      return goals.reduce((max, g) => Math.max(max, Number(g && g.unlockedPotSize) || 0, Number(g && g.nextPotSize) || 0), 87);
    },
    openItemDetailModal: openItemDetailModal,
    closeItemDetailModal: closeItemDetailModal,
    navigateToPokemonDex: navigateToPokemonDex,
    onSleepCurLvInput: handleSleepCurLvInput
  };

  if (typeof attachSkillLadderExports === 'function') {
    attachSkillLadderExports(WikiDBExport, window);
  }
  if (typeof attachIslandSleepTrackerExports === 'function') {
    attachIslandSleepTrackerExports(WikiDBExport, window);
  }

  window.WikiDB = WikiDBExport;
  window.filterItemsByCategory = filterItemsByCategory;
  window.handleItemsSearch = handleItemsSearch;
  window.handleItemsSearchInput = handleItemsSearchInput;
  window.clearItemsSearch = clearItemsSearch;
  window.resetItemsFilters = resetItemsFilters;
  window.filterItems = filterItems;
  window.searchItems = searchItems;
  window.renderItemsSubpanel = renderItemsSubpanel;
  window.openItemDetailModal = openItemDetailModal;
  window.closeItemDetailModal = closeItemDetailModal;
  window.navigateToPokemonDex = navigateToPokemonDex;
  window.formatSnorlaxRankBadge = formatSnorlaxRankBadge;

  // 同步掛載至 window 根層級以防止任何命名空間呼叫錯誤
  Object.assign(window, {
    switchWikiSubTab, getCurrentSubTab, getCurrentIslandId: () => currentIslandId,
    getIsExpertModeActive: () => isExpertModeActive, getCurrentIslandSleepType: () => currentIslandSleepType,
    sortIslandSpawns, getIslandSpawnsSort, toggleIslandLegendaryOnly, getSavedIslandLegendaryOnly,
    toggleLadderSidebar, toggleLadderEnergyHelp, closeLadderEnergyHelp, closeSleepStylePopover,
    switchLadderView, filterWikiSkills, filterWikiIngredients, switchChargeStock, switchHelperBoost,
    toggleDetailTable, toggleSkillCard, toggleSkillStepper, updateBerryLevel, updateBerryIsland,
    toggleBerryFavorite, toggleLadderTop15, getLadderTop15Only, toggleLadderIngM, toggleLadderIngS,
    toggleLadderSpeedM, toggleLadderSpeedS, toggleLadderSkillM, toggleLadderSkillS, toggleLadderSubskill,
    toggleLadderNatureIng, toggleLadderNatureSpeed, toggleLadderNatureFilter, toggleLadderRecipeMultiSelect,
    getLadderNature, setLadderNature, onLadderSearch, onLadderSearchInput, clearLadderSearch, setLadderSupplyFilter,
    setLadderRecipeFilter, setLadderSpecialtyFilter, toggleLadderSkillDrawExpected, getLadderSkillDrawExpected,
    getPokemonSkillDrawBonus, hasPokemonIngSelectSkill, INGREDIENT_DRAW_SKILL_EXPECTATIONS, setLadderSortOrder, getLadderSortOrder,
    resetLadderFilters, refreshCoordinateLadder, renderCoordinateLadder, handleLadderGroupHover,
    handleLadderGroupHoverOut, recalcTriggerChance, recalcSleepDays, onSleepCurLvInput: handleSleepCurLvInput, initCalcCustomSelects,
    openLadderSidebar, closeLadderSidebar, openIngredientRankingModal, closeIngredientRankingModal,
    updateLadderActiveFilterBadge, HELPING_SPEED_MATRIX, selectIsland, toggleIslandExpertMode,
    filterIslandSleepType, renderIslandsSubpanel, TOP_7_RECIPES_HIGHLIGHT, TOP_10_RECIPES_HIGHLIGHT: TOP_7_RECIPES_HIGHLIGHT, TOP_RECIPES_BY_CATEGORY, recomputeTopRecipesByCategory,
    openLadderRecipeModal, closeLadderRecipeModal, openSkillDrawHelpModal, closeSkillDrawHelpModal,
    selectLadderHighlightRecipe, clearLadderHighlightRecipe, switchLadderRecipeCategory,
    getLadderRecipeCategory: () => ladderRecipeCategory, getLadderHighlightRecipe: () => ladderHighlightRecipe
  });

  // 當 DOM 準備完成時，僅於百科分頁可見時自動初始化（隱藏分頁交由 switchMainTab 按需載入）
  function scheduleWikiInit() {
    const wikiPanel = typeof document !== 'undefined' && document.getElementById ? document.getElementById('panel-wiki') : null;
    if (wikiPanel && wikiPanel.style && wikiPanel.style.display === 'none') {
      return;
    }
    initWikiModule();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleWikiInit);
  } else {
    scheduleWikiInit();
  }

})();
