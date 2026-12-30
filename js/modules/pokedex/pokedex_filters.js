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

