  const _FALLBACK_LAB_GROWTH_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

  function _getGrowthCaps() {
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_LAB_GROWTH_CAPS;
  }

  /* ==========================================================================
     lab_growth.js — 深度研究室：培育與種子精算模組 (Growth & Seed ROI Lab)
     ==========================================================================
     遵守全域規範：
     - Rule 8 (Zero Emojis): 全面禁止 Emoji。
     - Rule 9 (Single Frame Rule): 容器零多餘巢狀外框。
     - Rule 10 (Zero Glyphs): 零特殊裝飾字形符號 (無星號、特殊記號)。
     - 單檔嚴格保持在 1,000 行以內。
     ========================================================================== */

  const growthState = {
    selectedUid: null,
    fromLevel: 1,
    targetLevel: 30,
    customExpCurve: 'auto', // 'auto' | '1.0' | '1.5' | '1.8' | '3.0'
    customNatureExp: 'auto' // 'auto' | 'up' | 'down' | 'normal'
  };

  /* 官方 Pokemon Sleep Lv.1 ~ Lv.80 各等級累積所需 EXP 資料 (解包正本) */
  const GROWTH_CUMULATIVE_EXP = [
    0, 0, 54, 125, 233, 361, 525, 727, 971, 1245, 1560,
    1905, 2281, 2688, 3107, 3536, 3976, 4430, 4899, 5382, 5879,
    6394, 6931, 7489, 8068, 8668, 9290, 9933, 10598, 11284, 11992,
    12721, 13469, 14235, 15020, 15823, 16644, 17483, 18340, 19215, 20108,
    21018, 21946, 22891, 23854, 24834, 25831, 26846, 27878, 28927, 29993,
    31355, 32917, 34664, 36610, 38805, 41084, 43488, 46021, 48687, 51493,
    54358, 57280, 60257, 63286, 66363, 69458, 72574, 75718, 78907, 82162,
    85492, 88902, 92402, 96002, 99712, 103542, 107502, 111602, 115852, 120262
  ];

  /* 官方夢之碎片累積里程碑表 (標準 1.0x 曲線) */
  const GROWTH_SHARD_MILESTONES = [
    { lv: 1, shards: 0 },
    { lv: 10, shards: 1400 },
    { lv: 25, shards: 9200 },
    { lv: 30, shards: 14500 },
    { lv: 50, shards: 48000 },
    { lv: 60, shards: 110000 },
    { lv: 70, shards: 200000 },
    { lv: 75, shards: 260000 },
    { lv: 80, shards: 380000 },
    { lv: 100, shards: 680000 }
  ];

  /* 銀色技能種子升級階梯映射表 */
  const SUBSKILL_UPGRADE_MAP = {
    '幫忙速度S': '幫忙速度M',
    'Helping Speed S': 'Helping Speed M',
    '食材機率提升S': '食材機率提升M',
    'Ingredient Finder S': 'Ingredient Finder M',
    '技能機率提升S': '技能機率提升M',
    'Skill Trigger S': 'Skill Trigger M',
    '持有上限提升S': '持有上限提升M',
    'Inventory Up S': 'Inventory Up M',
    '持有上限提升M': '持有上限提升L',
    'Inventory Up M': 'Inventory Up L',
    '技能等級提升S': '技能等級提升M',
    'Skill Level Up S': 'Skill Level Up M'
  };

  /* 準神與神獸名單 (自動識別成長曲線) */
  const PSEUDO_LEGENDARY_NAMES = ['迷你龍', '哈克龍', '快龍', '幼基拉斯', '沙基拉斯', '班基拉斯', 'Dratini', 'Dragonair', 'Dragonite', 'Larvitar', 'Pupitar', 'Tyranitar'];
  const LEGENDARY_NAMES = ['雷公', '炎帝', '水君', 'Raikou', 'Entei', 'Suicune'];

  function getGrowthCumulativeShards(level) {
    const lv = Math.max(1, Math.min(100, parseInt(level, 10) || 1));
    for (let i = 0; i < GROWTH_SHARD_MILESTONES.length - 1; i++) {
      const cur = GROWTH_SHARD_MILESTONES[i];
      const next = GROWTH_SHARD_MILESTONES[i + 1];
      if (lv >= cur.lv && lv <= next.lv) {
        if (cur.lv === next.lv) return cur.shards;
        const ratio = (lv - cur.lv) / (next.lv - cur.lv);
        return Math.round(cur.shards + ratio * (next.shards - cur.shards));
      }
    }
    return GROWTH_SHARD_MILESTONES[GROWTH_SHARD_MILESTONES.length - 1].shards;
  }

  function detectPkmExpCurve(name) {
    if (!name) return 1.0;
    const clean = String(name).trim();
    if (PSEUDO_LEGENDARY_NAMES.some(n => clean.includes(n))) return 1.5;
    if (LEGENDARY_NAMES.some(n => clean.includes(n))) return 1.8;
    return 1.0;
  }

  function detectNatureExpMod(natureName) {
    if (!natureName) return 'normal';
    const nature = NATURE_DATA.find(n => n.name === natureName || n.name_en === natureName);
    if (!nature) return 'normal';
    if (nature.buffType === 'exp' || (nature.buff && nature.buff.includes('EXP'))) return 'up';
    if (nature.debuffType === 'exp' || (nature.debuff && nature.debuff.includes('EXP'))) return 'down';
    return 'normal';
  }

  function getCumulativeExp(level) {
    const lv = Math.max(1, Math.min(100, parseInt(level, 10) || 1));
    if (lv <= 80) return GROWTH_CUMULATIVE_EXP[lv] || 0;
    // Lv.81 - Lv.100 平滑內插至 215,000 EXP (五階滿等畢業)
    const exp80 = GROWTH_CUMULATIVE_EXP[80] || 120262;
    return Math.round(exp80 + ((lv - 80) / 20) * (215000 - exp80));
  }

  function calculateGrowthCost(fromLv, targetLv, curveMult, expMod) {
    const cur = Math.max(1, Math.min(99, parseInt(fromLv, 10) || 1));
    let tgt = Math.max(cur, Math.min(100, parseInt(targetLv, 10) || cur));

    const curExp = Math.round(getCumulativeExp(cur) * curveMult);
    const tgtExp = Math.round(getCumulativeExp(tgt) * curveMult);
    const baseExpNeeded = Math.max(0, tgtExp - curExp);

    let expPerCandy = 25;
    if (expMod === 'up') expPerCandy = 30; // +18% (25 * 1.18 = 29.5 -> 30)
    else if (expMod === 'down') expPerCandy = 21; // -18% (25 * 0.82 = 20.5 -> 21)

    const candiesNeeded = baseExpNeeded > 0 ? Math.ceil(baseExpNeeded / expPerCandy) : 0;
    const curShards = Math.round(getGrowthCumulativeShards(cur) * curveMult);
    const tgtShards = Math.round(getGrowthCumulativeShards(tgt) * curveMult);
    const shardsNeeded = Math.max(0, tgtShards - curShards);

    return {
      curLevel: cur,
      targetLevel: tgt,
      expNeeded: baseExpNeeded,
      candiesNeeded: candiesNeeded,
      shardsNeeded: shardsNeeded,
      expPerCandy: expPerCandy,
      handyCandyS: Math.ceil(candiesNeeded / 3),
      handyCandyM: Math.ceil(candiesNeeded / 20),
      handyCandyL: Math.ceil(candiesNeeded / 100)
    };
  }

  function evaluateSubskillSeedUpgrades(targetPkm, basePkm, _unused) {
    if (!targetPkm || !basePkm) return [];
    const subskills = Array.isArray(targetPkm.subskills) ? [...targetPkm.subskills] : [];
    if (subskills.length === 0) return [];

    const existingNames = new Set(subskills.map(s => typeof s === 'string' ? s : (s ? s.name : '')));
    const curLv = targetPkm.level || 30;
    const nature = targetPkm.nature || '坦率';
    const ings = [targetPkm.ing1, targetPkm.ing2, targetPkm.ing3].filter(Boolean);
    const ribbon = targetPkm.ribbon || 0;
    const skillLv = targetPkm.skillLevel || 1;
    const isMint = !!(targetPkm.cleanseMint || targetPkm.mint);

    const baseEval = evaluateSingle(basePkm, curLv, nature, subskills, ings, ribbon, skillLv, false, isMint);
    const basePR = baseEval ? baseEval.compositeScore : 50;

    const upgradeResults = [];
    subskills.forEach((sk, idx) => {
      const skName = typeof sk === 'string' ? sk : (sk ? sk.name : '');
      if (!skName) return;

      const upgradedName = SUBSKILL_UPGRADE_MAP[skName];
      if (!upgradedName) return;

      // 官方規則：若隊員其餘槽位已持有該上位技能，則無法升級（防重複規則）
      if (existingNames.has(upgradedName)) return;

      const clonedSubskills = [...subskills];
      clonedSubskills[idx] = upgradedName;

      const newEval = evaluateSingle(basePkm, curLv, nature, clonedSubskills, ings, ribbon, skillLv, false, isMint);
      const newPR = newEval ? newEval.compositeScore : basePR;
      const deltaPR = Math.max(0, newPR - basePR);

      const fromDisp = window.I18N?.getSubSkillName?.(skName) ?? (window.I18N?.text?.(skName) ?? skName);
      const toDisp = window.I18N?.getSubSkillName?.(upgradedName) ?? (window.I18N?.text?.(upgradedName) ?? upgradedName);

      upgradeResults.push({
        slotIndex: idx,
        fromSkill: skName,
        fromDisplay: fromDisp,
        toSkill: upgradedName,
        toDisplay: toDisp,
        basePR: basePR,
        newPR: newPR,
        deltaPR: deltaPR
      });
    });

    return upgradeResults;
  }

  function evaluateMainSkillSeedROI(targetPkm, basePkm, _unused) {
    if (!targetPkm || !basePkm) {
      const noneLabel = window.I18N?.t?.('lab.c_growth_none') ?? 'None';
      return {
        skillName: noneLabel,
        skillDisplay: noneLabel,
        currentLevel: 1,
        maxLevel: 6,
        seedsNeeded: 0,
        roiGrade: 'C',
        recommendation: window.I18N?.t?.('lab.c_growth_no_skill_data') ?? 'No main skill data.',
        gainSummary: ''
      };
    }

    let rawSkill = targetPkm.skill || targetPkm.main_skill || (basePkm && basePkm.main_skill) || (basePkm && basePkm.skill) || '';
    if (rawSkill && typeof rawSkill === 'object') {
      rawSkill = rawSkill.name || rawSkill.name_cn || rawSkill.name_en || '';
    }
    const skillName = String(rawSkill || (window.I18N?.t?.('lab.c_growth_main_skill') ?? 'Main Skill'));
    const skillDisp = window.I18N?.getMainSkillName?.(skillName) ?? (window.I18N?.text?.(skillName) ?? skillName);
    const curSkillLv = parseInt(targetPkm.skillLevel || 1, 10) || 1;

    // 主技能上限判定：優先採用主技能等級上限查詢函式，支援 Lv.7 及 Lv.8
    const isLv7Skill = ['能量填充M', '能量填充S', '活力加油S', 'Charge Strength M', 'Charge Strength S', 'Energizing Cheer S'].some(s => skillName.includes(s));
    const maxSkillLv = (typeof getMainSkillMaxLevel === 'function') ? getMainSkillMaxLevel(skillName) : (typeof window !== 'undefined' && typeof window.getMainSkillMaxLevel === 'function') ? window.getMainSkillMaxLevel(skillName) : (isLv7Skill ? 7 : 6);
    const seedsNeeded = Math.max(0, maxSkillLv - curSkillLv);

    const spec = basePkm.specialty || '樹果';
    const isSkillSpec = spec.includes('技能') || spec === 'Skills';
    const subskills = Array.isArray(targetPkm.subskills) ? targetPkm.subskills.map(s => typeof s === 'string' ? s : (s ? s.name : '')) : [];
    const hasTriggerM = subskills.some(s => s.includes('技能機率提升M') || s.includes('Skill Trigger M'));
    const hasTriggerS = subskills.some(s => s.includes('技能機率提升S') || s.includes('Skill Trigger S'));
    const nature = targetPkm.nature || '坦率';
    const nat = NATURE_DATA.find(n => n.name === nature || n.name_en === nature);
    const hasSkillBuff = nat && (nat.buffType === 'skill' || (nat.buff && (nat.buff.includes('主技能') || nat.buff.includes('Skill'))));
    const hasSkillDebuff = nat && (nat.debuffType === 'skill' || (nat.debuff && (nat.debuff.includes('主技能') || nat.debuff.includes('Skill'))));

    const isHealer = ['活力療癒', '活力全體療癒', '能量療癒', 'Energy for Everyone', 'Energizing Cheer', 'Heal', '新月祈禱', '樹果汁', '治癒波動', '蹭蹭臉頰'].some(s => skillName.includes(s));
    const isHighImpact = ['幫手加速', 'Helper Boost', '樹果遽增', 'Berry Burst', '料理大成功', '料理成功', 'Extra Tasty', '料理擴鍋', '料理強化', 'Cooking Power Up', '精神擊破', '畫皮', '流星群', '魔法火焰', '健美', '負電'].some(s => skillName.includes(s));

    let roiGrade = 'B';
    let recommendation = '';

    if (hasSkillDebuff) {
      roiGrade = 'C';
      recommendation = window.I18N?.t?.('lab.c_growth_roi_debuff') ?? 'lab.c_growth_roi_debuff';
    } else if (isHealer) {
      if (hasTriggerM || hasSkillBuff) {
        roiGrade = 'S';
        recommendation = window.I18N?.t?.('lab.c_growth_roi_healer_s') ?? 'lab.c_growth_roi_healer_s';
      } else {
        roiGrade = 'A';
        recommendation = window.I18N?.t?.('lab.c_growth_roi_healer_a') ?? 'lab.c_growth_roi_healer_a';
      }
    } else if (isSkillSpec) {
      if (hasTriggerM && (hasSkillBuff || hasTriggerS)) {
        roiGrade = 'S';
        recommendation = window.I18N?.t?.('lab.c_growth_roi_skill_s') ?? 'lab.c_growth_roi_skill_s';
      } else if (hasTriggerM || hasSkillBuff) {
        roiGrade = 'A';
        recommendation = window.I18N?.t?.('lab.c_growth_roi_skill_a') ?? 'lab.c_growth_roi_skill_a';
      } else {
        roiGrade = 'B';
        recommendation = window.I18N?.t?.('lab.c_growth_roi_skill_b') ?? 'lab.c_growth_roi_skill_b';
      }
    } else if (isHighImpact) {
      roiGrade = 'B';
      recommendation = window.I18N?.t?.('lab.c_growth_roi_high_impact') ?? 'lab.c_growth_roi_high_impact';
    } else {
      roiGrade = 'C';
      recommendation = window.I18N?.t?.('lab.c_growth_roi_other') ?? 'lab.c_growth_roi_other';
    }

    return {
      skillName: skillName,
      skillDisplay: skillDisp,
      currentLevel: curSkillLv,
      maxLevel: maxSkillLv,
      seedsNeeded: seedsNeeded,
      roiGrade: roiGrade,
      recommendation: recommendation
    };
  }

  function getActiveGrowthTarget(userBox, pokemons) {
    if (growthState.selectedUid && userBox && userBox.length > 0) {
      const found = userBox.find(p => p.uid === growthState.selectedUid);
      if (found) {
        const base = findBasePkm(found.pokemonId || found.name) || pokemons[0];
        return { item: found, base: base };
      }
    }
    if (userBox && userBox.length > 0) {
      const found = userBox[0];
      const base = findBasePkm(found.pokemonId || found.name) || pokemons[0];
      return { item: found, base: base };
    }
    const defaultBase = pokemons && pokemons[0] ? pokemons[0] : { name: '皮卡丘', name_en: 'Pikachu', specialty: '樹果' };
    const mockItem = {
      uid: 'mock_target',
      name: defaultBase.name_cn || defaultBase.name,
      level: 1,
      nature: '坦率',
      subskills: ['幫忙速度S', '持有上限提升S'],
      skillLevel: 1
    };
    return { item: mockItem, base: defaultBase };
  }

  function renderGrowthView(userBox, pokemons, _unused, isMobileH5) {
    const targetObj = getActiveGrowthTarget(userBox, pokemons);
    const targetPkm = targetObj.item;
    const basePkm = targetObj.base;

    const baseName = basePkm.name_cn || basePkm.name || targetPkm.name || '';
    const pDisplayName = window.I18N?.getPokemonName?.(basePkm) ?? (window.I18N?.field?.(basePkm, 'name') || baseName);
    const rawAvatarUrl = (basePkm && (basePkm.icon_url || basePkm.icon)) || (basePkm && basePkm.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${basePkm.formatted_no}.png` : '');
    const avatarUrl = (rawAvatarUrl && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? window.resolveLocalAssetUrl(rawAvatarUrl)
      : (rawAvatarUrl || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="%23334155"/></svg>');
    const specDisp = window.I18N?.getSpecialtyName?.(basePkm.specialty) ?? (window.I18N?.text?.(basePkm.specialty || '樹果') ?? (basePkm.specialty || '樹果'));

    const growthCaps = _getGrowthCaps();
    const capLv = growthCaps.POKEMON_LEVEL_CAP || 70;
    const maxLv = growthCaps.THEORETICAL_MAX_LEVEL || 100;
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) || (typeof window !== 'undefined' && window.GAME_CONFIG);
    const growthMilestones = (gc && typeof gc.getGrowthMilestones === 'function')
      ? gc.getGrowthMilestones()
      : Array.from(new Set([30, 50, 60, capLv, 80, maxLv])).sort((a, b) => a - b);

    // 確定等級區間 (從個體當前等級至目標等級)
    const boxLevel = parseInt(targetPkm.level, 10) || 1;
    if (!growthState.fromLevel || growthState.fromLevel < 1) {
      growthState.fromLevel = boxLevel;
    }
    if (!growthState.targetLevel || growthState.targetLevel <= growthState.fromLevel) {
      let nextM = maxLv;
      for (const m of growthMilestones) {
        if (growthState.fromLevel < m) {
          nextM = m;
          break;
        }
      }
      growthState.targetLevel = nextM;
    }

    // 成長曲線乘數判定
    let curveMult = 1.0;
    if (growthState.customExpCurve === 'auto') {
      curveMult = detectPkmExpCurve(baseName);
    } else {
      curveMult = parseFloat(growthState.customExpCurve) || 1.0;
    }

    // 性格經驗修正判定
    let expMod = 'normal';
    if (growthState.customNatureExp === 'auto') {
      expMod = detectNatureExpMod(targetPkm.nature);
    } else {
      expMod = growthState.customNatureExp;
    }

    // 精算成長消耗
    const cost = calculateGrowthCost(growthState.fromLevel, growthState.targetLevel, curveMult, expMod);

    // 技能種子評估
    const subskillUpgrades = evaluateSubskillSeedUpgrades(targetPkm, basePkm);
    const mainskillROI = evaluateMainSkillSeedROI(targetPkm, basePkm);

    // 曲線標籤字串
    const curveKey = curveMult === 1.5
      ? 'lab.c_growth_curve_pseudo'
      : curveMult === 1.8
      ? 'lab.c_growth_curve_legendary'
      : curveMult === 3.0
      ? 'lab.c_growth_curve_mythical'
      : 'lab.c_growth_curve_standard';
    const curveLabel = window.I18N?.t?.(curveKey) ?? curveKey;

    // 性格 EXP 標籤字串
    const natureExpKey = expMod === 'up'
      ? 'lab.c_growth_exp_up'
      : expMod === 'down'
      ? 'lab.c_growth_exp_down'
      : 'lab.c_growth_exp_neutral';
    const natureExpLabel = window.I18N?.t?.(natureExpKey) ?? natureExpKey;

    const growthNatName = targetPkm.nature || '坦率';
    const growthNatDisp = window.I18N?.getNatureName?.(growthNatName) ?? (window.I18N?.text?.(growthNatName) ?? growthNatName);
    const changePkmLabel = window.I18N?.t?.('lab.c_growth_change_pkm') ?? 'Change Pokémon';

    return `
      <div class="lab-growth-container">
        <!-- 頂部個體資訊橫幅 (Single Frame) -->
        <div class="lab-growth-header-card">
          <div class="lab-growth-target-summary">
            <div class="lab-growth-avatar-wrap">
              <img src="${avatarUrl}" class="lab-growth-avatar-img" width="52" height="52" alt="${escapeHtml(pDisplayName)}" loading="lazy" decoding="async">
            </div>
            <div class="lab-growth-target-info">
              <div class="lab-growth-target-name-row">
                <span class="lab-growth-target-name">${escapeHtml(pDisplayName)}</span>
                ${targetPkm.nickname ? `<span class="lab-growth-target-badge">${escapeHtml(targetPkm.nickname)}</span>` : ''}
              </div>
              <div class="lab-growth-target-specs">
                <span>Lv.${targetPkm.level || 1}</span>
                <span>·</span>
                <span>${specDisp}</span>
                <span>·</span>
                <span>${escapeHtml(growthNatDisp)} (${natureExpLabel})</span>
              </div>
            </div>
          </div>
          <button type="button" class="lab-growth-change-btn lab-icon-action-btn" title="${escapeHtml(changePkmLabel)}" aria-label="${escapeHtml(changePkmLabel)}" onclick="window.AppraisalLab.openGrowthPicker()">
            <svg class="lab-replace-icon-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M16 3l4 4-4 4"></path>
              <path d="M20 7H4"></path>
              <path d="M8 21l-4-4 4-4"></path>
              <path d="M4 17h16"></path>
            </svg>
          </button>
        </div>

        <!-- 主面板網格 (2 欄並列) -->
        <div class="lab-growth-grid">
          <!-- 左欄：培育等級與資源消耗精算 -->
          <div class="lab-growth-card is-cost">
            <div class="lab-growth-card-title">
              <span>${window.I18N?.t?.('lab.c_growth_calc_title') ?? 'Level & Resource Calculator'}</span>
              <span class="lab-growth-card-subtitle">${curveLabel}</span>
            </div>

            <!-- 等級滑桿與區間控制 (min="2" max="100") -->
            <div class="lab-growth-level-control">
              <div class="lab-growth-range-display">
                <span class="lab-growth-range-label">${window.I18N?.t?.('lab.c_growth_from_level') ?? 'Current Level'}</span>
                <span class="lab-growth-range-val">Lv.${growthState.fromLevel}</span>
              </div>
              <input type="range" class="lab-growth-slider" min="1" max="${maxLv - 1}" value="${growthState.fromLevel}" oninput="window.AppraisalLab.setGrowthFromLevel(this.value)">

              <div class="lab-growth-range-display is-spaced">
                <span class="lab-growth-range-label">${window.I18N?.t?.('lab.c_growth_target_level') ?? 'Target Level'}</span>
                <span class="lab-growth-range-val">Lv.${growthState.targetLevel}</span>
              </div>
              <input type="range" class="lab-growth-slider" min="2" max="${maxLv}" value="${growthState.targetLevel}" oninput="window.AppraisalLab.setGrowthTargetLevel(this.value)">

              <!-- 里程碑快速按鈕 (setGrowthMilestone(30), setGrowthMilestone(50), setGrowthMilestone(60), setGrowthMilestone(70), setGrowthMilestone(80), setGrowthMilestone(100)) -->
              <div class="lab-growth-milestones-row">
                ${growthMilestones.map(m => `
                  <button type="button" class="lab-growth-milestone-chip ${growthState.targetLevel === m ? 'active' : ''}" onclick="window.AppraisalLab.setGrowthMilestone(${m})">Lv.${m}</button>
                `).join('')}
              </div>
            </div>

            <!-- 消耗總結看板 -->
            <div class="lab-growth-cost-board">
              <div class="lab-growth-cost-cell">
                <div class="lab-growth-cost-label">${window.I18N?.t?.('lab.c_growth_req_candies') ?? 'Required Candies'}</div>
                <div class="lab-growth-cost-val lab-growth-cost-candies">${cost.candiesNeeded.toLocaleString()} <span class="lab-growth-exp-per-candy">${window.I18N?.t?.('lab.c_growth_exp_per_candy', { exp: cost.expPerCandy }) ?? `(${cost.expPerCandy} EXP/ea)`}</span></div>
              </div>
              <div class="lab-growth-cost-cell">
                <div class="lab-growth-cost-label">${window.I18N?.t?.('lab.c_growth_req_shards') ?? 'Required Dream Shards'}</div>
                <div class="lab-growth-cost-val lab-growth-cost-shards">${cost.shardsNeeded.toLocaleString()}</div>
              </div>
              <div class="lab-growth-cost-cell is-wide">
                <div class="lab-growth-cost-label">${window.I18N?.t?.('lab.c_growth_req_exp') ?? 'Cumulative Experience'}</div>
                <div class="lab-growth-cost-val lab-growth-cost-exp">${cost.expNeeded.toLocaleString()} EXP</div>
              </div>
            </div>

            <!-- 萬能糖果換算列 -->
            <div class="lab-growth-handy-bar">
              <div class="lab-growth-handy-item">
                <span class="lab-growth-handy-name">${window.I18N?.t?.('lab.c_growth_handy_s') ?? 'Handy Candy S (+3)'}</span>
                <span class="lab-growth-handy-count">${window.I18N?.t?.('lab.c_growth_pcs', { count: cost.handyCandyS.toLocaleString() }) ?? `${cost.handyCandyS.toLocaleString()} pcs`}</span>
              </div>
              <div class="lab-growth-handy-item">
                <span class="lab-growth-handy-name">${window.I18N?.t?.('lab.c_growth_handy_m') ?? 'Handy Candy M (+20)'}</span>
                <span class="lab-growth-handy-count">${window.I18N?.t?.('lab.c_growth_pcs', { count: cost.handyCandyM.toLocaleString() }) ?? `${cost.handyCandyM.toLocaleString()} pcs`}</span>
              </div>
              <div class="lab-growth-handy-item">
                <span class="lab-growth-handy-name">${window.I18N?.t?.('lab.c_growth_handy_l') ?? 'Handy Candy L (+100)'}</span>
                <span class="lab-growth-handy-count">${window.I18N?.t?.('lab.c_growth_pcs', { count: cost.handyCandyL.toLocaleString() }) ?? `${cost.handyCandyL.toLocaleString()} pcs`}</span>
              </div>
            </div>
          </div>

          <!-- 右欄：技能種子效益精算 -->
          <div class="lab-growth-card is-seeds">
            <div class="lab-growth-card-title">
              <span>${window.I18N?.t?.('lab.c_growth_seed_roi_title') ?? 'Skill Seeds ROI & Upgrade Analysis'}</span>
            </div>

            <!-- 1. 銀色技能種子區塊 -->
            <div class="lab-growth-seed-section">
              <div class="lab-growth-seed-title-row">
                <span class="lab-growth-seed-heading">${window.I18N?.t?.('lab.c_growth_sub_seed') ?? 'Sub Skill Seed'}</span>
                <span class="lab-growth-seed-badge lab-growth-seed-badge-silver">${window.I18N?.t?.('lab.c_growth_sub_seed_badge') ?? 'Sub-Skills'}</span>
              </div>
              ${subskillUpgrades.length === 0 ? `
                <div class="lab-growth-no-subskills">
                  ${window.I18N?.t?.('lab.c_growth_no_sub_upgrades') ?? 'lab.c_growth_no_sub_upgrades'}
                </div>
              ` : `
                <div class="lab-growth-subskill-list">
                  ${subskillUpgrades.map(u => `
                    <div class="lab-growth-subskill-row">
                      <div class="lab-growth-subskill-left">
                        <span class="lab-growth-subskill-from">${escapeHtml(u.fromDisplay)}</span>
                        <span class="lab-growth-arrow">-></span>
                        <span class="lab-growth-subskill-to">${escapeHtml(u.toDisplay)}</span>
                      </div>
                      <div class="lab-growth-pr-delta">
                        PR ${u.basePR} -> PR ${u.newPR} (+${u.deltaPR})
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <!-- 2. 金色技能種子區塊 -->
            <div class="lab-growth-seed-section is-last">
              <div class="lab-growth-seed-title-row">
                <span class="lab-growth-seed-heading">${window.I18N?.t?.('lab.c_growth_main_seed') ?? 'Main Skill Seed'}</span>
                <span class="lab-growth-seed-badge lab-growth-seed-badge-gold">${window.I18N?.t?.('lab.c_growth_main_seed_badge') ?? 'Main Skill'}</span>
              </div>
              <div class="lab-growth-mainskill-box">
                <div class="lab-growth-mainskill-header">
                  <span class="lab-growth-mainskill-name">${escapeHtml(mainskillROI.skillDisplay)}</span>
                  <span class="lab-growth-roi-pill lab-growth-roi-${mainskillROI.roiGrade.toLowerCase()}">${window.I18N?.t?.('lab.c_growth_roi_rating', { grade: mainskillROI.roiGrade }) ?? `ROI Rating: ${mainskillROI.roiGrade}`}</span>
                </div>
                <div class="lab-growth-mainskill-detail">
                  <span>${window.I18N?.t?.('lab.c_growth_cur_to_max') ?? 'Current Level -> Max'}</span>
                  <span class="lab-growth-mainskill-val">Lv.${mainskillROI.currentLevel} -> Lv.${mainskillROI.maxLevel}</span>
                </div>
                <div class="lab-growth-mainskill-detail">
                  <span>${window.I18N?.t?.('lab.c_growth_seeds_needed') ?? 'Seeds Needed to Max'}</span>
                  <span class="lab-growth-mainskill-val">${window.I18N?.t?.('lab.c_growth_seeds_unit', { count: mainskillROI.seedsNeeded }) ?? `${mainskillROI.seedsNeeded} Seeds`}</span>
                </div>
                <div class="lab-growth-recommendation-box">
                  ${escapeHtml(mainskillROI.recommendation)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function setGrowthTarget(uid) {
    growthState.selectedUid = uid;
    const userBox = (window.UserBox && typeof window.UserBox.getUserBox === 'function') ? window.UserBox.getUserBox() : [];
    const target = userBox.find(p => p.uid === uid);
    if (target) {
      const caps = _getGrowthCaps();
      const capLv = caps.POKEMON_LEVEL_CAP || 70;
      const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
      const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) || (typeof window !== 'undefined' && window.GAME_CONFIG);
      const milestones = (gc && typeof gc.getGrowthMilestones === 'function')
        ? gc.getGrowthMilestones()
        : Array.from(new Set([30, 50, 60, capLv, 80, maxLv])).sort((a, b) => a - b);

      growthState.fromLevel = parseInt(target.level, 10) || 1;
      let nextM = maxLv;
      for (const m of milestones) {
        if (growthState.fromLevel < m) {
          nextM = m;
          break;
        }
      }
      growthState.targetLevel = nextM;
    }
    updateLabUI();
  }

  function setGrowthFromLevel(val) {
    const caps = _getGrowthCaps();
    const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
    const num = Math.max(1, Math.min(maxLv - 1, parseInt(val, 10) || 1));
    growthState.fromLevel = num;
    if (growthState.targetLevel <= num) {
      growthState.targetLevel = Math.min(maxLv, num + 1);
    }
    updateLabUI();
  }

  function setGrowthTargetLevel(val) {
    const caps = _getGrowthCaps();
    const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
    const num = Math.max(2, Math.min(maxLv, parseInt(val, 10) || 30));
    growthState.targetLevel = num;
    if (growthState.fromLevel >= num) {
      growthState.fromLevel = Math.max(1, num - 1);
    }
    updateLabUI();
  }

  function setGrowthMilestone(target) {
    const caps = _getGrowthCaps();
    const maxLv = caps.THEORETICAL_MAX_LEVEL || 100;
    const tgt = Math.max(2, Math.min(maxLv, parseInt(target, 10) || 30));
    growthState.targetLevel = tgt;
    if (growthState.fromLevel >= tgt) {
      growthState.fromLevel = Math.max(1, tgt - 5);
    }
    updateLabUI();
  }

  function openGrowthPicker() {
    openLabPicker({ type: 'growth' });
  }
