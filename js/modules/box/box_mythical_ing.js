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
