  function switchSubTab(tab, options) {
    if (!['team', 'compare', 'growth'].includes(tab)) tab = 'team';
    const prevTab = labState.currentSubTab;
    const fromPager = !!(options && options.fromPager);
    if (!fromPager && prevTab !== tab && !labState.editMode && typeof window !== 'undefined' && window._labPager) {
      window._labPager.animateTo(prevTab, tab, (aborted) => {
        if (aborted) return;
        if (typeof _commitLabSubTabFragment === 'function' && _commitLabSubTabFragment(tab)) return;
        labState.currentSubTab = tab;
        labState.editMode = false;
        updateLabUI();
      });
      return;
    }
    if (!fromPager && typeof window !== 'undefined' && window._labPager && typeof window._labPager.isAnimating === 'function' && window._labPager.isAnimating()) {
      window._labPager.cancel();
    }
    if (typeof _commitLabSubTabFragment === 'function' && _commitLabSubTabFragment(tab)) return;
    labState.currentSubTab = tab;
    labState.editMode = false;
    updateLabUI();
  }

  function setTeamIsland(islandId) {
    labState.teamIslandId = islandId;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_lab_team_island', islandId);
      }
    } catch (e) {}
    autoOptimizeTeam(false);
  }

  function setTeamSlot(slotIndex, uid) {
    if (slotIndex >= 0 && slotIndex < 5) {
      if (uid && Array.isArray(labState.teamSlots)) {
        const otherIdx = labState.teamSlots.findIndex((u, i) => u === uid && i !== slotIndex);
        if (otherIdx !== -1) {
          if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
            window.showToast(window.I18N?.t?.('lab.t_toast_dup_team') ?? '該寶可夢已在隊伍中，無法重複選擇！');
          }
          return false;
        }
      }
      labState.teamSlots[slotIndex] = uid;
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('pksleep_lab_team_slots', JSON.stringify(labState.teamSlots));
        }
      } catch (e) {}
      updateLabUI();
      return true;
    }
    return false;
  }

  function clearTeamSlot(slotIndex) {
    if (slotIndex >= 0 && slotIndex < 5) {
      labState.teamSlots[slotIndex] = null;
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('pksleep_lab_team_slots', JSON.stringify(labState.teamSlots));
        }
      } catch (e) {}
      updateLabUI();
    }
  }

  function clearAllTeamSlots() {
    labState.teamSlots = [null, null, null, null, null];
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_lab_team_slots', JSON.stringify(labState.teamSlots));
      }
    } catch (e) {}
    updateLabUI();
  }

  function setCompareSlot(slot, uid) {
    let idx = 0;
    if (typeof slot === 'number') idx = slot;
    else if (String(slot).toLowerCase() === 'b' || slot === '1') idx = 1;
    else if (String(slot).toLowerCase() === 'c' || slot === '2') idx = 2;
    else idx = 0;

    if (!Array.isArray(labState.compareSlots)) {
      labState.compareSlots = [null, null, null];
    }

    if (uid) {
      const otherIdx = labState.compareSlots.findIndex((u, i) => u === uid && i !== idx);
      if (otherIdx !== -1) {
        if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
          window.showToast(window.I18N?.t?.('lab.t_toast_dup_compare') ?? 'lab.t_toast_dup_compare');
        }
        return;
      }
    }

    labState.compareSlots[idx] = uid || null;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_lab_compare_slots', JSON.stringify(labState.compareSlots));
        localStorage.setItem('pksleep_lab_compare_uids', JSON.stringify({
          a: labState.compareSlots[0],
          b: labState.compareSlots[1],
          c: labState.compareSlots[2]
        }));
      }
    } catch (e) {}
    updateLabUI();
  }

  function clearCompareSlot(slot) {
    let idx = 0;
    if (typeof slot === 'number') idx = slot;
    else if (String(slot).toLowerCase() === 'b' || slot === '1') idx = 1;
    else if (String(slot).toLowerCase() === 'c' || slot === '2') idx = 2;
    else idx = 0;

    if (Array.isArray(labState.compareSlots) && idx >= 0 && idx < 3) {
      labState.compareSlots[idx] = null;
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('pksleep_lab_compare_slots', JSON.stringify(labState.compareSlots));
          localStorage.setItem('pksleep_lab_compare_uids', JSON.stringify({
            a: labState.compareSlots[0],
            b: labState.compareSlots[1],
            c: labState.compareSlots[2]
          }));
        }
      } catch (e) {}
      updateLabUI();
    }
  }

  function swapCompareSlots() {
    if (!Array.isArray(labState.compareSlots)) labState.compareSlots = [null, null, null];
    const tmp = labState.compareSlots[0];
    labState.compareSlots[0] = labState.compareSlots[1];
    labState.compareSlots[1] = tmp;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_lab_compare_slots', JSON.stringify(labState.compareSlots));
        localStorage.setItem('pksleep_lab_compare_uids', JSON.stringify({
          a: labState.compareSlots[0],
          b: labState.compareSlots[1],
          c: labState.compareSlots[2]
        }));
      }
    } catch (e) {}
    updateLabUI();
  }

  function setCompareBenchmarkLevel(lvl) {
    const val = (lvl === 'box' || !lvl) ? 'box' : parseInt(lvl, 10);
    labState.compareBenchmarkLevel = val;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('pksleep_lab_compare_benchmark', String(val));
      }
    } catch (e) {}
    updateLabUI();
  }

  /* ─── 自訂隊員/選手挑選彈窗 (Custom Pokémon Picker Modal) ────────────── */
  let activePickerState = null;

  const _FALLBACK_LAB_CANONICAL_INGREDIENTS = [
    '特選蘋果', '哞哞鮮奶', '萌綠大豆', '甜甜蜜', '豆製肉',
    '暖暖薑', '好眠番茄', '一口堅果', '特選蛋', '純粹油', '窩心洋芋',
    '火辣香草', '萌綠玉米', '放鬆可可', '醒腦咖啡豆', '嫩亮酪梨',
    '品鮮蘑菇', '粗枝大蔥', '沉甸甸南瓜', '美味尾巴'
  ];

  function _getLabCanonicalIngredients() {
    const gc = _getLabGameConfig();
    if (gc && Array.isArray(gc.CANONICAL_INGREDIENTS) && gc.CANONICAL_INGREDIENTS.length > 0) {
      return gc.CANONICAL_INGREDIENTS.map(item => item.name);
    }
    return _FALLBACK_LAB_CANONICAL_INGREDIENTS.slice();
  }

  function openLabPicker(opts) {
    activePickerState = opts || {};
    const userBox = (window.UserBox && typeof window.UserBox.getUserBox === 'function') ? window.UserBox.getUserBox() : [];

    let modal = document.getElementById('modal-lab-picker');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'modal-lab-picker';
      modal.className = 'lab-picker-modal';
      document.body.appendChild(modal);
    }

    if (opts.type === 'recipe') {
      const allRecipesList = getAllTargetRecipes();
      const currentTargetName = labState.targetRecipeName || '彈跳咖哩烏龍麵';
      const lockedCategory = ['curry', 'salad', 'dessert'].includes(labState.cookingType) ? labState.cookingType : null;
      let currentRecipeCategoryFilter = lockedCategory || 'all';
      const selectedRecipeIngredients = new Set();

      function matchesRecipeCategory(r, catKey) {
        if (!catKey || catKey === 'all') return true;
        const cat = (r.category || '').toLowerCase();
        if (catKey === 'curry') return cat.includes('咖哩') || cat.includes('curry') || cat.includes('濃湯') || cat.includes('stew');
        if (catKey === 'salad') return cat.includes('沙拉') || cat.includes('salad');
        if (catKey === 'dessert') return cat.includes('甜') || cat.includes('點心') || cat.includes('dessert') || cat.includes('飲料') || cat.includes('drink');
        return true;
      }

      function getRecipeBaseEnergy(r) {
        if (!r) return 0;
        const raw = r.base_energy !== undefined ? r.base_energy : (r.energy !== undefined ? r.energy : 0);
        const num = typeof raw === 'number' ? raw : parseInt(String(raw).replace(/,/g, ''), 10);
        return Number.isFinite(num) ? num : 0;
      }

      const scopedRecipesList = (lockedCategory
        ? allRecipesList.filter(r => matchesRecipeCategory(r, lockedCategory))
        : allRecipesList.slice()
      ).sort((a, b) => {
        const energyDiff = getRecipeBaseEnergy(b) - getRecipeBaseEnergy(a);
        if (energyDiff !== 0) return energyDiff;
        return (b.pot_size || 0) - (a.pot_size || 0);
      });

      function generateRecipeItemsHtml(query = '') {
        const q = (query || '').trim().toLowerCase();
        const filtered = scopedRecipesList.filter(r => {
          const nameCn = (r.name_cn || r.name || '').toLowerCase();
          const nameEn = (r.name_en || '').toLowerCase();
          const cat = (r.category || '').toLowerCase();

          if (!matchesRecipeCategory(r, currentRecipeCategoryFilter)) return false;

          if (selectedRecipeIngredients.size > 0) {
            if (!Array.isArray(r.ingredients)) return false;
            for (const selIng of selectedRecipeIngredients) {
              if (!r.ingredients.some(ing => ing.name === selIng)) return false;
            }
          }

          if (!q) return true;
          if (nameCn.includes(q) || nameEn.includes(q) || cat.includes(q)) return true;
          if (Array.isArray(r.ingredients)) {
            return r.ingredients.some(ing => (ing.name || '').toLowerCase().includes(q));
          }
          return false;
        });

        if (filtered.length === 0) {
          return `<div class="lab-picker-empty">${window.I18N?.t?.('lab.t_picker_no_recipe') ?? 'lab.t_picker_no_recipe'}</div>`;
        }

        return filtered.map(r => {
          const rNameCn = r.name_cn || r.name || '';
          const rNameDisplay = window.I18N?.getRecipeName?.(r) ?? (r.name_en || rNameCn);
          const isSelected = (rNameCn === currentTargetName || r.name === currentTargetName);
          const ings = Array.isArray(r.ingredients) ? r.ingredients : [];
          const cat = (r.category || '').toLowerCase();
          let catClass = 'lab-recipe-cat-curry';
          if (cat.includes('沙拉') || cat.includes('salad')) catClass = 'lab-recipe-cat-salad';
          else if (cat.includes('甜') || cat.includes('點心') || cat.includes('dessert') || cat.includes('飲料') || cat.includes('drink')) catClass = 'lab-recipe-cat-dessert';

          const ingsHtml = ings.map(ing => {
            const iDisp = window.I18N?.getIngredientName?.(ing.name) ?? ing.name;
            const rawIconUrl = ing.icon || (window.I18N && typeof window.I18N.getIngredientIcon === 'function' ? window.I18N.getIngredientIcon(ing.name) : '');
            const iconUrl = (rawIconUrl && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
              ? window.resolveLocalAssetUrl(rawIconUrl)
              : rawIconUrl;
            return `
              <span class="lab-recipe-ing-chip" title="${escapeHtml(iDisp)} x${ing.count}">
                ${iconUrl ? `<img src="${iconUrl}" class="lab-recipe-ing-icon" alt="${escapeHtml(iDisp)}" width="18" height="18" loading="lazy" decoding="async">` : ''}
                <span class="lab-recipe-ing-count">x${ing.count}</span>
              </span>
            `;
          }).join('');

          const baseEnergy = getRecipeBaseEnergy(r);
          const energyText = baseEnergy > 0 ? baseEnergy.toLocaleString() : '';
          const recipeIconUrl = (r.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
            ? window.resolveLocalAssetUrl(r.icon)
            : (r.icon || '');

          return `
            <div class="lab-recipe-card ${catClass} ${isSelected ? 'selected' : ''}" onclick="window.AppraisalLab.onRecipePickerSelect('${escapeHtml(rNameCn)}')">
              <div class="lab-recipe-card-left">
                ${recipeIconUrl ? `<img src="${recipeIconUrl}" class="lab-recipe-card-icon" alt="" width="38" height="38" loading="lazy" decoding="async">` : ''}
                <div class="lab-recipe-card-info">
                  <div class="lab-recipe-card-title-row">
                    <span class="lab-recipe-card-title">${escapeHtml(rNameDisplay)}</span>
                    ${r.pot_size ? `<span class="lab-recipe-card-pot">${r.pot_size}${window.I18N?.t?.('lab.t_pots_unit') ?? 'lab.t_pots_unit'}</span>` : ''}
                    ${energyText ? `<span class="lab-recipe-card-pot">${energyText}</span>` : ''}
                    ${isSelected ? `<span class="lab-recipe-active-badge">${window.I18N?.t?.('lab.t_current_badge') ?? 'lab.t_current_badge'}</span>` : ''}
                  </div>
                  <div class="lab-recipe-card-ingredients">
                    ${ingsHtml}
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      function renderRecipeItems(query = '') {
        const listEl = (modal && typeof modal.querySelector === 'function' ? modal.querySelector('#lab-picker-recipe-list') : null) || document.getElementById('lab-picker-recipe-list');
        if (listEl) {
          listEl.innerHTML = generateRecipeItemsHtml(query);
        }
      }

      const categoryLabelMap = {
        curry: window.I18N?.t?.('lab.t_cook_curry') ?? 'lab.t_cook_curry',
        salad: window.I18N?.t?.('lab.t_cook_salad') ?? 'lab.t_cook_salad',
        dessert: window.I18N?.t?.('lab.t_cook_dessert') ?? 'lab.t_cook_dessert'
      };
      const allText = window.I18N?.t?.('lab.t_all') ?? 'lab.t_all';
      const categoryFilterHtml = lockedCategory
        ? `<button type="button" class="box-btn box-btn-secondary active lab-picker-chip-btn is-recipe is-locked" data-filter="${lockedCategory}">${categoryLabelMap[lockedCategory]} (${scopedRecipesList.length})</button>`
        : `
          <button type="button" class="box-btn box-btn-secondary active lab-picker-chip-btn is-recipe" data-filter="all">${allText} (${allRecipesList.length})</button>
          <button type="button" class="box-btn box-btn-secondary lab-picker-chip-btn is-recipe" data-filter="curry">${categoryLabelMap.curry}</button>
          <button type="button" class="box-btn box-btn-secondary lab-picker-chip-btn is-recipe" data-filter="salad">${categoryLabelMap.salad}</button>
          <button type="button" class="box-btn box-btn-secondary lab-picker-chip-btn is-recipe" data-filter="dessert">${categoryLabelMap.dessert}</button>
        `;

      const recipeIngChipsHtml = _getLabCanonicalIngredients().map(iName => {
        const iDisp = window.I18N?.getIngredientName?.(iName) ?? iName;
        const icon = window.I18N && typeof window.I18N.getIngredientIcon === 'function' ? window.I18N.getIngredientIcon(iName) : '';
        return `
          <button type="button" class="lab-picker-ing-chip-btn" data-recipe-ing="${escapeHtml(iName)}" aria-pressed="false" title="${escapeHtml(iDisp)}" aria-label="${escapeHtml(iDisp)}">
            ${icon ? `<img src="${icon}" class="lab-picker-filter-ing-img" alt="${escapeHtml(iDisp)}" width="22" height="22" loading="lazy" decoding="async">` : `<span>${escapeHtml(iDisp)}</span>`}
          </button>
        `;
      }).join('');

      modal.innerHTML = `
        <div class="lab-picker-container lab-recipe-picker-container">
          <div class="lab-picker-header">
            <div class="lab-picker-header-title">
              <span>${window.I18N?.t?.('lab.t_picker_recipe_title') ?? 'lab.t_picker_recipe_title'}</span>
              <span class="lab-picker-count-pill">${scopedRecipesList.length} ${window.I18N?.t?.('lab.t_dishes_unit') ?? 'lab.t_dishes_unit'}</span>
            </div>
            <button type="button" class="appraisal-close-btn" onclick="window.AppraisalLab.closePicker()" aria-label="${window.I18N?.t?.('lab.t_close') ?? 'lab.t_close'}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="lab-picker-controls-section">
            <div class="lab-picker-search-bar">
              <input type="text" id="lab-picker-recipe-search" class="box-form-input lab-picker-search-input" placeholder="${window.I18N?.t?.('lab.t_picker_recipe_search_ph') ?? 'lab.t_picker_recipe_search_ph'}">
              <div class="lab-picker-filter-chips is-recipe">
                ${categoryFilterHtml}
              </div>
            </div>

            <div class="lab-picker-secondary-filters lab-picker-secondary-mt">
              <div class="lab-picker-ing-filter-group lab-picker-filter-group-full">
                <div class="lab-picker-ing-chips-scroll" id="lab-recipe-picker-ing-scroll">
                  ${recipeIngChipsHtml}
                </div>
              </div>
            </div>
          </div>

          <div class="lab-picker-list lab-recipe-picker-list" id="lab-picker-recipe-list">
            ${generateRecipeItemsHtml('')}
          </div>
        </div>
      `;

      const searchInput = modal.querySelector('#lab-picker-recipe-search');
      if (searchInput) {
        let recipeSearchTimer = null;
        searchInput.addEventListener('input', () => {
          if (recipeSearchTimer) clearTimeout(recipeSearchTimer);
          recipeSearchTimer = setTimeout(() => {
            recipeSearchTimer = null;
            renderRecipeItems(searchInput.value);
          }, 150);
        });
      }

      modal.querySelectorAll('.lab-picker-filter-chips button').forEach(btn => {
        btn.addEventListener('click', () => {
          modal.querySelectorAll('.lab-picker-filter-chips button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentRecipeCategoryFilter = btn.getAttribute('data-filter') || 'all';
          renderRecipeItems(searchInput ? searchInput.value : '');
        });
      });

      const recipeIngScroll = modal.querySelector('#lab-recipe-picker-ing-scroll');
      if (recipeIngScroll) {
        recipeIngScroll.querySelectorAll('.lab-picker-ing-chip-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const targetIng = btn.getAttribute('data-recipe-ing') || '';
            if (!targetIng) return;
            if (selectedRecipeIngredients.has(targetIng)) selectedRecipeIngredients.delete(targetIng);
            else selectedRecipeIngredients.add(targetIng);
            const isActive = selectedRecipeIngredients.has(targetIng);
            btn.classList.toggle('active', isActive);
            if (typeof btn.setAttribute === 'function') btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            renderRecipeItems(searchInput ? searchInput.value : '');
          });
        });
      }

      if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
      modal.style.display = 'flex';
      if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal);
      document.body.style.overflow = 'hidden';
      if (modal._onKeydown && typeof document.removeEventListener === 'function') {
        document.removeEventListener('keydown', modal._onKeydown);
      }
      modal._onKeydown = (e) => {
        if (e && e.key === 'Escape') closeLabPicker();
      };
      if (typeof document.addEventListener === 'function') {
        document.addEventListener('keydown', modal._onKeydown);
      }

      modal.onclick = (e) => {
        if (e.target === modal) closeLabPicker();
      };
      return;
    }

    const favBerries = getIslandFavoredBerries(labState.teamIslandId);
    const favTypes = getIslandFavoredTypes(labState.teamIslandId);

    let compareTargetIdx = 0;
    if (opts.type === 'compare') {
      if (typeof opts.compareSlot === 'number') compareTargetIdx = opts.compareSlot;
      else if (String(opts.compareSlot).toLowerCase() === 'b' || opts.compareSlot === '1') compareTargetIdx = 1;
      else if (String(opts.compareSlot).toLowerCase() === 'c' || opts.compareSlot === '2') compareTargetIdx = 2;
      else compareTargetIdx = 0;
    }
    const compareLetter = ['A', 'B', 'C'][compareTargetIdx] || 'A';

    const title = opts.type === 'team'
      ? (window.I18N?.t?.('lab.t_picker_title_team', { slot: opts.slotIndex + 1 }) ?? 'lab.t_picker_title_team')
      : (opts.type === 'growth'
        ? (window.I18N?.t?.('lab.t_picker_title_growth') ?? 'lab.t_picker_title_growth')
        : (window.I18N?.t?.('lab.t_picker_title_compare', { letter: compareLetter }) ?? 'lab.t_picker_title_compare'));

    const berriesList = _getLabBerryValuesData();

    let selectedSpecialty = '';
    const selectedBerries = new Set();
    const selectedIngredients = new Set();
    let currentQuery = '';

    const favCanonicalList = [];
    const _favSeen = new Set();
    (Array.isArray(favBerries) ? favBerries : []).forEach(fb => {
      const fCid = _resolveLabBerryCanonicalId(fb);
      const matched = berriesList.find(b => (fCid && b.id && _resolveLabBerryCanonicalId(b.name) === fCid) || b.name === fb);
      const canonical = matched ? matched.name : fb;
      if (canonical && !_favSeen.has(canonical)) {
        _favSeen.add(canonical);
        favCanonicalList.push(canonical);
      }
    });

    function generatePickerItemsHtml() {
      const q = (currentQuery || '').trim().toLowerCase();
      const filtered = userBox.filter(item => {
        const base = findBasePkm(item.pokemonId || item.name);
        const nameCn = (item.name || (base ? base.name_cn : '')).toLowerCase();
        const nameEn = (base && base.name_en ? base.name_en : '').toLowerCase();
        const nick = (item.nickname || '').toLowerCase();
        const dexNo = String(base ? (base.formatted_no || base.id) : (item.pokemonId || ''));

        if (q && !nameCn.includes(q) && !nameEn.includes(q) && !nick.includes(q) && !dexNo.includes(q)) {
          return false;
        }

        const berry = (typeof window.getPokemonBerry === 'function' && base) ? window.getPokemonBerry(base) : (base && base.berry ? base.berry : {});
        const bName = berry.name || '';

        const spec = (base && base.specialty) || '';
        if (selectedSpecialty) {
          let pSpecKey = 'all';
          if (spec.includes('樹果') || spec === 'Berries') pSpecKey = 'berry';
          else if (spec.includes('食材') || spec === 'Ingredients') pSpecKey = 'ingredient';
          else if (spec.includes('技能') || spec === 'Skills') pSpecKey = 'skill';
          if (pSpecKey !== 'all' && pSpecKey !== selectedSpecialty) return false;
        }

        if (selectedBerries.size > 0) {
          const bCid = _resolveLabBerryCanonicalId(bName);
          let matchedBerry = false;
          for (const selBerry of selectedBerries) {
            const fCid = _resolveLabBerryCanonicalId(selBerry);
            if ((bCid && fCid && bCid === fCid) || bName === selBerry) {
              matchedBerry = true;
              break;
            }
          }
          if (!matchedBerry) return false;
        }

        if (selectedIngredients.size > 0) {
          const pLv = item.level || 1;
          const unlocked = [item.ing1 || (base && base.ingredients && base.ingredients[0] ? base.ingredients[0].name : '')];
          if (pLv >= 30) unlocked.push(item.ing2 || (base && base.ingredients && base.ingredients[1] ? base.ingredients[1].name : ''));
          if (pLv >= 60) unlocked.push(item.ing3 || (base && base.ingredients && base.ingredients[2] ? base.ingredients[2].name : ''));
          const validUnlocked = unlocked.filter(Boolean);
          if (!validUnlocked.some(u => selectedIngredients.has(u))) return false;
        }

        return true;
      });

      if (filtered.length === 0) {
        return `<div class="lab-picker-empty">${window.I18N?.t?.('lab.t_picker_no_pkm') ?? 'lab.t_picker_no_pkm'}</div>`;
      }

      // Check occupied in comparison or team slots (prevent duplicate members & mark other selected members)
      const occupiedInOtherSlot = new Set();
      const occupiedSlotMap = new Map();
      let currentSelectedUid = null;
      if (opts.type === 'compare' && Array.isArray(labState.compareSlots)) {
        currentSelectedUid = labState.compareSlots[compareTargetIdx] || null;
        labState.compareSlots.forEach((uid, idx) => {
          if (uid && idx !== compareTargetIdx) {
            occupiedInOtherSlot.add(uid);
            occupiedSlotMap.set(uid, idx + 1);
          }
        });
      } else if (opts.type === 'team' && Array.isArray(labState.teamSlots)) {
        currentSelectedUid = labState.teamSlots[opts.slotIndex] || null;
        labState.teamSlots.forEach((uid, idx) => {
          if (uid && idx !== opts.slotIndex) {
            occupiedInOtherSlot.add(uid);
            occupiedSlotMap.set(uid, idx + 1);
          }
        });
      } else if (opts.type === 'growth') {
        currentSelectedUid = growthState.selectedUid || null;
      }

      return filtered.map(item => {
        const base = findBasePkm(item.pokemonId || item.name);
        const pDisplayName = window.I18N?.getPokemonName?.(base || item.name) ?? (item.name || (base ? (base.name_cn || base.name_en) : ''));
        const rawAvatarUrl = (base && (base.icon_url || base.icon)) || (base && base.formatted_no ? `https://www.serebii.net/pokemonsleep/pokemon/icon/${base.formatted_no}.png` : '');
        const avatarUrl = (rawAvatarUrl && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawAvatarUrl)
          : (rawAvatarUrl || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="%23334155"/></svg>');
        const berry = (typeof window.getPokemonBerry === 'function' && base) ? window.getPokemonBerry(base) : (base && base.berry ? base.berry : {});
        const berryIconUrl = (berry && berry.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(berry.icon)
          : (berry && berry.icon ? berry.icon : '');
        const berryDisp = window.I18N?.getBerryName?.(berry.name || '') ?? (berry.name || '');
        const isFav = favBerries.includes(berry.name || '') || favTypes.includes(berry.type || (base ? base.type : '') || '');
        const specHtml = (window.I18N && window.I18N.getSpecialtyIconHtml && base) ? window.I18N.getSpecialtyIconHtml(base.specialty, 15) : '';

        const isOccupied = occupiedInOtherSlot.has(item.uid);
        const isSel = (item.uid === currentSelectedUid);
        const isTeamPicker = opts.type === 'team';
        const occSlotNum = occupiedSlotMap.get(item.uid);

        let clickAttr;
        let occupiedBadgeText = '';
        let occupiedTitleText = '';
        if (isOccupied) {
          const toastMsg = isTeamPicker
            ? (window.I18N?.t?.('lab.t_toast_dup_team') ?? '該寶可夢已在隊伍中，無法重複選擇！')
            : (window.I18N?.t?.('lab.t_toast_dup_compare') ?? 'lab.t_toast_dup_compare');
          occupiedBadgeText = isTeamPicker
            ? (window.I18N?.t?.('lab.t_in_team_badge', { slot: occSlotNum }) ?? `隊員 ${occSlotNum}`)
            : (window.I18N?.t?.('lab.t_in_compare_badge') ?? 'lab.t_in_compare_badge');
          occupiedTitleText = isTeamPicker
            ? (window.I18N?.t?.('lab.t_already_team_title', { slot: occSlotNum }) ?? `已在隊伍槽位 ${occSlotNum}`)
            : (window.I18N?.t?.('lab.t_already_compare_title') ?? 'lab.t_already_compare_title');
          clickAttr = `onclick="if(typeof window.showToast==='function')window.showToast('${escapeHtml(toastMsg)}');"`;
        } else {
          clickAttr = `onclick="window.AppraisalLab.onPickerSelect('${item.uid}')"`;
        }

        // 3 食材槽呈現 (純圖示、清晰展示解鎖狀態)
        const pLv = item.level || 1;
        const pIng1 = item.ing1 || (base && base.ingredients && base.ingredients[0] ? base.ingredients[0].name : '');
        const pIng2 = item.ing2 || (base && base.ingredients && base.ingredients[1] ? base.ingredients[1].name : '');
        const pIng3 = item.ing3 || (base && base.ingredients && base.ingredients[2] ? base.ingredients[2].name : '');
        const pIngSlots = [
          { name: pIng1, req: 1, unlocked: true },
          { name: pIng2, req: 30, unlocked: pLv >= 30 },
          { name: pIng3, req: 60, unlocked: pLv >= 60 }
        ];

        const pIngsHtml = pIngSlots.map(s => {
          const iName = s.name || '';
          const iDisp = window.I18N?.getIngredientName?.(iName) ?? iName;
          const icon = window.I18N && typeof window.I18N.getIngredientIcon === 'function' ? window.I18N.getIngredientIcon(iName) : '';
          return `
            <span class="lab-picker-ing-chip ${!s.unlocked ? 'is-locked' : ''}" title="Lv.${s.req}: ${escapeHtml(iDisp)}${!s.unlocked ? (window.I18N?.t?.('lab.t_locked_paren') ?? 'lab.t_locked_paren') : ''}">
              ${icon ? `<img src="${icon}" class="lab-picker-ing-icon" alt="${escapeHtml(iDisp)}" width="20" height="20" loading="lazy" decoding="async">` : `<span class="lab-picker-ing-dash">-</span>`}
            </span>
          `;
        }).join('');

        return `
          <div class="lab-picker-card ${isSel ? 'selected' : ''} ${isOccupied ? 'occupied disabled' : ''} ${isFav ? 'fav' : ''}" data-uid="${item.uid}" ${clickAttr} title="${isOccupied ? escapeHtml(occupiedTitleText) : escapeHtml(pDisplayName)}">
            ${isOccupied ? `<span class="lab-picker-occupied-badge">${escapeHtml(occupiedBadgeText)}</span>` : (isSel ? `<span class="lab-picker-current-badge">${window.I18N?.t?.('lab.t_current_badge') ?? '當前'}</span>` : '')}
            <div class="lab-picker-main">
              <div class="lab-picker-avatar">
                <img src="${avatarUrl}" alt="${escapeHtml(pDisplayName)}" width="44" height="44" loading="lazy" decoding="async">
                <span class="lab-picker-lv">Lv.${item.level || 1}</span>
              </div>
              <div class="lab-picker-meta">
                <div class="lab-picker-sub">
                  ${berryIconUrl ? `<img src="${berryIconUrl}" class="lab-picker-berry" alt="Berry" title="${escapeHtml(berryDisp)}" width="15" height="15" loading="lazy" decoding="async">` : ''}
                  ${specHtml}
                </div>
                <div class="lab-picker-ings">
                  ${pIngsHtml}
                </div>
              </div>
            </div>
            <div class="lab-picker-nick">${escapeHtml(item.nickname || pDisplayName)}</div>
          </div>
        `;
      }).join('');
    }

    function renderPickerItems() {
      const listEl = (modal && typeof modal.querySelector === 'function' ? modal.querySelector('#lab-picker-items-list') : null) || document.getElementById('lab-picker-items-list');
      if (listEl) {
        listEl.innerHTML = generatePickerItemsHtml();
      }
    }

    const specIconFn = (window.I18N && typeof window.I18N.getSpecialtyIconHtml === 'function')
      ? window.I18N.getSpecialtyIconHtml
      : ((typeof window.getSpecialtyIconHtml === 'function') ? window.getSpecialtyIconHtml : null);
    const renderSpecFilterBtn = (filterKey, rawSpecName, fallbackLabel) => {
      const label = escapeHtml(fallbackLabel);
      const inner = specIconFn ? specIconFn(rawSpecName, 18) : `<span>${label}</span>`;
      return `<button type="button" class="lab-picker-chip-btn lab-picker-spec-icon-btn" data-filter="${filterKey}" aria-pressed="false" title="${label}" aria-label="${label}">${inner}</button>`;
    };

    const favBtnTitle = window.I18N?.t?.('lab.t_filter_fav') ?? 'lab.t_filter_fav';
    const favBerriesBtnHtml = `
      <button type="button" class="lab-picker-fav-berries-btn" data-action="fav-berries" aria-pressed="false" title="${escapeHtml(favBtnTitle)}" aria-label="${escapeHtml(favBtnTitle)}">
        <svg class="lab-picker-fav-berries-svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    `;

    const berryChipsHtml = favBerriesBtnHtml + berriesList.map(b => {
      const bDisp = window.I18N?.getBerryName?.(b.name) ?? b.name;
      const tDisp = window.I18N?.getTypeName?.(b.type) ?? b.type;
      const bIcon = (b.icon && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? window.resolveLocalAssetUrl(b.icon)
        : (b.icon || '');
      return `
        <button type="button" class="lab-picker-berry-chip-btn" data-berry="${escapeHtml(b.name)}" aria-pressed="false" title="${escapeHtml(bDisp)} (${escapeHtml(tDisp)})" aria-label="${escapeHtml(bDisp)}">
          ${bIcon ? `<img src="${bIcon}" class="lab-picker-filter-berry-img" alt="${escapeHtml(bDisp)}" width="22" height="22" loading="lazy" decoding="async">` : `<span>${escapeHtml(bDisp)}</span>`}
        </button>
      `;
    }).join('');

    const ingChipsHtml = _getLabCanonicalIngredients().map(iName => {
      const iDisp = window.I18N?.getIngredientName?.(iName) ?? iName;
      const icon = window.I18N && typeof window.I18N.getIngredientIcon === 'function' ? window.I18N.getIngredientIcon(iName) : '';
      return `
        <button type="button" class="lab-picker-ing-chip-btn" data-ing="${escapeHtml(iName)}" aria-pressed="false" title="${escapeHtml(iDisp)}" aria-label="${escapeHtml(iDisp)}">
          ${icon ? `<img src="${icon}" class="lab-picker-filter-ing-img" alt="${escapeHtml(iDisp)}" width="22" height="22" loading="lazy" decoding="async">` : `<span>${escapeHtml(iDisp)}</span>`}
        </button>
      `;
    }).join('');

    modal.innerHTML = `
      <div class="lab-picker-container">
        <div class="lab-picker-header">
          <div class="lab-picker-header-title">${title}</div>
          <button type="button" class="appraisal-close-btn" onclick="window.AppraisalLab.closePicker()" aria-label="${window.I18N?.t?.('lab.t_close') ?? 'lab.t_close'}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="lab-picker-controls-section">
          <div class="lab-picker-search-bar">
            <input type="text" id="lab-picker-search-input" class="box-form-input lab-picker-search-input is-wide" placeholder="${window.I18N?.t?.('lab.t_picker_pkm_search_ph') ?? 'lab.t_picker_pkm_search_ph'}">
            <div class="lab-picker-filter-chips">
              ${renderSpecFilterBtn('berry', '樹果', window.I18N?.t?.('lab.t_filter_berries') ?? 'lab.t_filter_berries')}
              ${renderSpecFilterBtn('ingredient', '食材', window.I18N?.t?.('lab.t_filter_ings') ?? 'lab.t_filter_ings')}
              ${renderSpecFilterBtn('skill', '技能', window.I18N?.t?.('lab.t_filter_skills') ?? 'lab.t_filter_skills')}
            </div>
          </div>

          <div class="lab-picker-secondary-filters lab-picker-secondary-filters-pkm">
            <div class="lab-picker-berry-filter-group lab-picker-filter-group-full">
              <div class="lab-picker-berry-chips-scroll" id="lab-picker-berry-scroll">
                ${berryChipsHtml}
              </div>
            </div>
            <div class="lab-picker-ing-filter-group lab-picker-filter-group-full">
              <div class="lab-picker-ing-chips-scroll" id="lab-picker-ing-scroll">
                ${ingChipsHtml}
              </div>
            </div>
          </div>
        </div>

        <div class="lab-picker-list" id="lab-picker-items-list">${generatePickerItemsHtml()}</div>
      </div>
    `;

    const searchInput = modal.querySelector('#lab-picker-search-input');
    if (searchInput) {
      let pickerSearchTimer = null;
      searchInput.addEventListener('input', () => {
        currentQuery = searchInput.value;
        if (pickerSearchTimer) clearTimeout(pickerSearchTimer);
        pickerSearchTimer = setTimeout(() => {
          pickerSearchTimer = null;
          renderPickerItems();
        }, 150);
      });
    }

    const specButtons = modal.querySelectorAll('.lab-picker-filter-chips button');
    specButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-filter') || '';
        if (key === 'berry' || key === 'ingredient' || key === 'skill') {
          selectedSpecialty = (selectedSpecialty === key) ? '' : key;
          specButtons.forEach(b => {
            const bKey = b.getAttribute('data-filter') || '';
            const isActive = bKey === selectedSpecialty;
            b.classList.toggle('active', isActive);
            if (typeof b.setAttribute === 'function') {
              b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            }
          });
          renderPickerItems();
        }
      });
    });

    const berryScroll = modal.querySelector('#lab-picker-berry-scroll');
    if (berryScroll) {
      const favBerriesBtn = typeof berryScroll.querySelector === 'function' ? berryScroll.querySelector('.lab-picker-fav-berries-btn') : null;
      const syncBerryChipUi = () => {
        berryScroll.querySelectorAll('.lab-picker-berry-chip-btn').forEach(b => {
          const name = b.getAttribute('data-berry') || '';
          const active = selectedBerries.has(name);
          b.classList.toggle('active', active);
          if (typeof b.setAttribute === 'function') b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (favBerriesBtn) {
          const allFavSelected = favCanonicalList.length > 0 && favCanonicalList.every(b => selectedBerries.has(b));
          favBerriesBtn.classList.toggle('active', allFavSelected);
          if (typeof favBerriesBtn.setAttribute === 'function') favBerriesBtn.setAttribute('aria-pressed', allFavSelected ? 'true' : 'false');
        }
      };

      if (favBerriesBtn) {
        favBerriesBtn.addEventListener('click', () => {
          const allFavSelected = favCanonicalList.length > 0 && favCanonicalList.every(b => selectedBerries.has(b));
          if (allFavSelected) {
            favCanonicalList.forEach(b => selectedBerries.delete(b));
          } else {
            selectedBerries.clear();
            favCanonicalList.forEach(b => selectedBerries.add(b));
          }
          syncBerryChipUi();
          renderPickerItems();
        });
      }

      berryScroll.querySelectorAll('.lab-picker-berry-chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetBerry = btn.getAttribute('data-berry') || '';
          if (!targetBerry) return;
          if (selectedBerries.has(targetBerry)) selectedBerries.delete(targetBerry);
          else selectedBerries.add(targetBerry);
          syncBerryChipUi();
          renderPickerItems();
        });
      });
    }

    const ingScroll = modal.querySelector('#lab-picker-ing-scroll');
    if (ingScroll) {
      ingScroll.querySelectorAll('.lab-picker-ing-chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetIng = btn.getAttribute('data-ing') || '';
          if (!targetIng) return;
          if (selectedIngredients.has(targetIng)) selectedIngredients.delete(targetIng);
          else selectedIngredients.add(targetIng);
          const isActive = selectedIngredients.has(targetIng);
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
          renderPickerItems();
        });
      });
    }

    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    modal.style.display = 'flex';
    if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal);
    document.body.style.overflow = 'hidden';
    if (modal._onKeydown && typeof document.removeEventListener === 'function') {
      document.removeEventListener('keydown', modal._onKeydown);
    }
    modal._onKeydown = (e) => {
      if (e && e.key === 'Escape') closeLabPicker();
    };
    if (typeof document.addEventListener === 'function') {
      document.addEventListener('keydown', modal._onKeydown);
    }

    modal.onclick = (e) => {
      if (e.target === modal) closeLabPicker();
    };
  }

  function closeLabPicker() {
    activePickerState = null;
    const modal = document.getElementById('modal-lab-picker');
    if (modal && modal._onKeydown && typeof document.removeEventListener === 'function') {
      document.removeEventListener('keydown', modal._onKeydown);
      modal._onKeydown = null;
    }
    const done = () => {
      if (!modal || modal.style.display === 'none') {
        document.body.style.overflow = '';
      }
      if (typeof window !== 'undefined' && typeof window.syncOverlayOpenState === 'function') {
        window.syncOverlayOpenState();
      }
    };
    if (!modal) {
      done();
      return;
    }
    if (typeof window !== 'undefined' && typeof window.animateOverlayClose === 'function') {
      window.animateOverlayClose(modal, done);
    } else {
      modal.style.display = 'none';
      done();
    }
  }

  function onPickerSelect(uid) {
    if (!activePickerState) return;
    if (activePickerState.type === 'team') {
      if (setTeamSlot(activePickerState.slotIndex, uid) === false) return;
    } else if (activePickerState.type === 'compare') {
      const slot = activePickerState.compareSlot !== undefined ? activePickerState.compareSlot : (activePickerState.slotIndex || 0);
      setCompareSlot(slot, uid);
    } else if (activePickerState.type === 'recipe') {
      setTargetRecipe(uid);
    } else if (activePickerState.type === 'growth') {
      setGrowthTarget(uid);
    }
    closeLabPicker();
  }

  function onRecipePickerSelect(recipeName) {
    setTargetRecipe(recipeName);
    closeLabPicker();
  }

