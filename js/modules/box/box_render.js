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
