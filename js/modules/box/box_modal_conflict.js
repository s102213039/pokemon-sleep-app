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
