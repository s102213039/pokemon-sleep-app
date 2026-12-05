  const _FALLBACK_BOX_FORM_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

  function _getBoxFormCaps() {
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_BOX_FORM_CAPS;
  }

  function bindCardActions(container) {
    if (!container || typeof container.querySelectorAll !== 'function') return;
    container.querySelectorAll('.btn-appraise').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.getAttribute('data-uid');
        const item = userBox.find(p => p.uid === uid);
        if (item && window.AppraisalLab) {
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
        }
      });
    });

    container.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.getAttribute('data-uid');
        const item = userBox.find(p => p.uid === uid);
        if (item) openBoxEditModal(item);
      });
    });

    container.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.getAttribute('data-uid');
        const item = userBox.find(p => p.uid === uid);
        if (item) {
          openDeleteConfirmModal(item);
        }
      });
    });

    // 點擊表格整行開啟寶可夢深度診斷評測彈窗
    container.querySelectorAll('.box-table tbody tr[data-uid]').forEach(row => {
      row.style.cursor = 'pointer';
      row.addEventListener('click', (e) => {
        if (e.target.closest('.box-action-btn') || e.target.closest('button')) return;
        const uid = row.getAttribute('data-uid');
        const item = userBox.find(p => p.uid === uid);
        if (item && window.AppraisalLab) {
          if (typeof window.AppraisalLab.loadBoxItem === 'function') {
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
        }
      });
    });

    // 點擊卡片開啟寶可夢深度診斷評測彈窗
    container.querySelectorAll('.box-card[data-uid]').forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        if (e.target.closest('.box-card-actions') || e.target.closest('button')) return;
        const uid = card.getAttribute('data-uid');
        const item = userBox.find(p => p.uid === uid);
        if (item && window.AppraisalLab) {
          if (typeof window.AppraisalLab.loadBoxItem === 'function') {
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
        }
      });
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
      { val: '1', text: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_form_ribbon_1') : undefined) ?? '200 小時 (+1 持有上限)', icon: `${base}assets/ribbons/ribbon_lv1.png` },
      { val: '2', text: opt2Text, icon: `${base}assets/ribbons/ribbon_lv2.png` },
      { val: '3', text: opt3Text, icon: `${base}assets/ribbons/ribbon_lv3.png` },
      { val: '4', text: opt4Text, icon: `${base}assets/ribbons/ribbon_lv4.png` }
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
      '能量填充S', '能量填充M', '能量填充', 'Charge Strength S', 'Charge Strength M', 'Charge Strength',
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
        const avatarUrl = p.icon_url || p.icon || (p.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png` : '') || 'assets/placeholder.svg';

        return `
          <div class="box-pkm-dropdown-item ${isSelected ? 'active' : ''}" data-id="${p.id}" data-name="${escapeHtml(p.name_cn)}">
            <img src="${avatarUrl}" class="box-pkm-dropdown-avatar" width="24" height="24" alt="${escapeHtml(pkmDisplayName)}" loading="lazy" decoding="async" onerror="this.src='https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png'">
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
      if (p) {
        const avatarUrl = p.icon_url || p.icon || (p.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${p.formatted_no}.png` : '') || POKEBALL_PLACEHOLDER_SVG;
        avatarImg.src = avatarUrl;
        avatarImg.alt = (window.I18N && typeof window.I18N.getPokemonName === 'function')
          ? window.I18N.getPokemonName(p)
          : (p.name_cn || p.name_en || 'Pokémon');
        avatarImg.onerror = () => {
          avatarImg.src = POKEBALL_PLACEHOLDER_SVG;
        };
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
    const slots = [
      { key: 'ing1', level: 1, containerId: 'modal-ing-options-1' },
      { key: 'ing2', level: 30, containerId: 'modal-ing-options-2' },
      { key: 'ing3', level: 60, containerId: 'modal-ing-options-3' }
    ];

    if (!basePkm) {
      slots.forEach(slot => {
        const hiddenInput = document.getElementById(`modal-${slot.key}`);
        const container = document.getElementById(slot.containerId);
        if (hiddenInput) hiddenInput.value = '';
        if (container) container.innerHTML = `<span class="box-ing-placeholder-slot">--</span>`;
      });
      return;
    }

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
