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
          entry.isAlt = isAlt;
          entry.el.classList.toggle('is-alt-row', isAlt);
          entry.el.classList.toggle('is-zebra-odd', !isAlt);
          entry.el.classList.toggle('is-zebra-even', isAlt);
          visibleIdx++;
        } else {
          entry.el.classList.remove('is-alt-row', 'is-zebra-odd', 'is-zebra-even');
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
