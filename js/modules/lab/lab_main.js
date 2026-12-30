  function renderAppraisalLabContainer(targetElement) {
    if (!targetElement) return;
    const isMobileH5 = typeof document !== 'undefined' && (
      (typeof document.querySelector === 'function' && !!document.querySelector('.mobile-h5-app')) ||
      (document.body && document.body.classList && typeof document.body.classList.contains === 'function' && document.body.classList.contains('mobile-h5-app'))
    );
    const showControls = labState.editMode;

    const pokemons = window.allPokemons || (window.PokemonApp && (window.PokemonApp.allPokemons || (typeof window.PokemonApp.getPokemons === 'function' && window.PokemonApp.getPokemons()))) || [];
    const userBox = (window.UserBox && typeof window.UserBox.getUserBox === 'function') ? window.UserBox.getUserBox() : [];
    
    if (pokemons.length === 0) {
      targetElement.innerHTML = `<div style="padding:20px;text-align:center;color:#94a3b8;">${window.I18N?.t?.('lab.c_loading_pokedex') ?? 'lab.c_loading_pokedex'}</div>`;
      return;
    }

    if (userBox.length === 0) {
      targetElement.innerHTML = `
        <div class="lab-box-empty-container" style="padding:48px 20px;text-align:center;color:var(--text-muted);">
          <div style="font-size:32px;margin-bottom:12px;opacity:0.8;">[!]</div>
          <div style="font-size:15px;font-weight:700;color:var(--text-primary);margin-bottom:8px;">
            ${window.I18N?.t?.('lab.c_no_pokemon_box') ?? 'lab.c_no_pokemon_box'}
          </div>
          <div style="font-size:13px;color:var(--text-secondary);max-width:320px;margin:0 auto 18px;line-height:1.5;">
            ${window.I18N?.t?.('lab.c_register_first_desc') ?? 'lab.c_register_first_desc'}
          </div>
          <button type="button" class="btn-primary" onclick="if(window.switchMainTab)window.switchMainTab('box');" style="padding:8px 20px;border-radius:8px;font-size:13px;cursor:pointer;">
            ${window.I18N?.t?.('lab.c_go_to_box') ?? 'lab.c_go_to_box'}
          </button>
        </div>
      `;
      return;
    }

    // 若尚未選中任何倉庫寶可夢，或選中的寶可夢已不存在，預設載入倉庫列表中第一隻寶可夢（依當前排序與篩選順序）
    const displayBoxList = (window.UserBox && typeof window.UserBox.getFilteredBox === 'function')
      ? window.UserBox.getFilteredBox()
      : userBox;
    const activeList = displayBoxList.length > 0 ? displayBoxList : userBox;

    if ((!labState.selectedBoxUid || !userBox.some(function (p) { return p.uid === labState.selectedBoxUid; })) && activeList.length > 0) {
      loadBoxItem(activeList[0]);
    }

    const currentPkm = findBasePkm(labState.selectedPkmId) || pokemons[0];
    // Spec icon helper reference for subviews: getSpecialtyIconHtml(currentPkm.specialty, 16)

    if (!labState.editMode && !['team', 'compare', 'growth'].includes(labState.currentSubTab)) {
      labState.currentSubTab = 'team';
    }

    // Auto populate team if empty
    if (labState.teamSlots.every(s => !s) && userBox.length > 0) {
      autoOptimizeTeam(false);
    }

    targetElement.innerHTML = `
      <div class="appraisal-lab-seamless-view" data-edit-mode="${labState.editMode ? '1' : '0'}">
        ${!labState.editMode ? `
        <!-- 深度研究室 頂部子分頁導航 (Subnav Bar) -->
        <div class="lab-subnav-bar">
          <button type="button" class="lab-subtab-btn ${labState.currentSubTab === 'team' ? 'active' : ''}" onclick="window.AppraisalLab.switchSubTab('team')">
            <span class="lab-subtab-title">${window.I18N?.t?.('lab.c_subtab_team') ?? 'lab.c_subtab_team'}</span>
          </button>
          <button type="button" class="lab-subtab-btn ${labState.currentSubTab === 'compare' ? 'active' : ''}" onclick="window.AppraisalLab.switchSubTab('compare')">
            <span class="lab-subtab-title">${window.I18N?.t?.('lab.c_subtab_compare') ?? 'lab.c_subtab_compare'}</span>
          </button>
          <button type="button" class="lab-subtab-btn ${labState.currentSubTab === 'growth' ? 'active' : ''}" onclick="window.AppraisalLab.switchSubTab('growth')">
            <span class="lab-subtab-title">${window.I18N?.t?.('lab.c_subtab_growth') ?? 'lab.c_subtab_growth'}</span>
          </button>
        </div>
        ` : ''}

        <!-- 1. 幫手組隊子面板 (Team Builder & Simulator) -->
        <div id="lab-subpanel-team" class="lab-subpanel" style="${labState.currentSubTab === 'team' && !labState.editMode ? '' : 'display:none;'}">
          ${labState.currentSubTab === 'team' && !labState.editMode ? renderTeamBuilderView(userBox, pokemons, undefined, isMobileH5) : ''}
        </div>

        <!-- 2. 寶可夢對比子面板 (Side-by-Side Comparison) -->
        <div id="lab-subpanel-compare" class="lab-subpanel" style="${labState.currentSubTab === 'compare' ? '' : 'display:none;'}">
          ${labState.currentSubTab === 'compare' ? renderComparisonView(userBox, pokemons, undefined, isMobileH5) : ''}
        </div>

        <!-- 3. 培育精算子面板 (Growth & Seeds Calculator) -->
        <div id="lab-subpanel-growth" class="lab-subpanel" style="${labState.currentSubTab === 'growth' ? '' : 'display:none;'}">
          ${labState.currentSubTab === 'growth' ? renderGrowthView(userBox, pokemons, undefined, isMobileH5) : ''}
        </div>
      </div>
    `;

    function hydrateLabFragment(tabId) {
      const p = document.getElementById(`lab-subpanel-${tabId}`);
      if (!p || (p.innerHTML && p.innerHTML.trim())) return p;
      const curPokemons = window.allPokemons || (window.PokemonApp && (window.PokemonApp.allPokemons || (typeof window.PokemonApp.getPokemons === 'function' && window.PokemonApp.getPokemons()))) || pokemons;
      const curUserBox = (window.UserBox && typeof window.UserBox.getUserBox === 'function') ? window.UserBox.getUserBox() : userBox;
      if (tabId === 'team') p.innerHTML = renderTeamBuilderView(curUserBox, curPokemons, undefined, isMobileH5);
      else if (tabId === 'compare') p.innerHTML = renderComparisonView(curUserBox, curPokemons, undefined, isMobileH5);
      else if (tabId === 'growth') p.innerHTML = renderGrowthView(curUserBox, curPokemons, undefined, isMobileH5);
      if (window.SubtabPager && typeof window.SubtabPager.prewarmPaneImages === 'function') {
        try { window.SubtabPager.prewarmPaneImages(p, 48); } catch (e) {}
      }
      return p;
    }

    targetElement._hydrateLabFragment = hydrateLabFragment;

    if (labState.editMode) {
      if (typeof window !== 'undefined' && typeof window.setupCustomSelect === 'function') {
        ['lab-nature-select', 'lab-ribbon-select', 'lab-mainskill-select'].forEach(id => {
          const el = targetElement.querySelector('#' + id);
          if (el && !el._customized) {
            window.setupCustomSelect(el);
          }
        });
      }
      initLabPokemonCombobox(pokemons, currentPkm);
    } else if (typeof window !== 'undefined' && window.SubtabPager) {
      try {
        const labSubnavBar = targetElement.querySelector('.lab-subnav-bar');
        const seamlessView = targetElement.querySelector('.appraisal-lab-seamless-view');
        if (labSubnavBar) {
          window._labTabIndicator = window.SubtabPager.attachTabIndicator({
            bar: labSubnavBar,
            btnSelector: '.lab-subtab-btn',
            mode: 'pill'
          });
        }
        if (seamlessView) {
          window._labPager = window.SubtabPager.attachViewPager({
            id: 'lab',
            gestureHost: targetElement,
            stageHost: seamlessView,
            btnSelector: '.lab-subtab-btn',
            fillStageBelowSubnav: true,
            keepOffscreenLaidOut: true,
            prewarmAll: true,
            getIndicator: () => window._labTabIndicator || null,
            getTabs: () => ['team', 'compare', 'growth'],
            getCurrentTab: () => labState.currentSubTab,
            getPanel: (tabId) => document.getElementById(`lab-subpanel-${tabId}`),
            getScrollContainer: () => (document.getElementById(`lab-subpanel-${labState.currentSubTab}`) || document.getElementById('box-subpanel-lab')),
            stickyHeaderOffset: 0,
            windowStickyOffset: 0,
            shouldBlockSwipe: (targetEl, dx, dy, currentTab) => {
              if (labState.editMode) return true;
              // At first inner tab ('team'), swiping right yields to parent Box pager to slide back to Box List
              if (currentTab === 'team' && dx > 0) return true;
              return false;
            },
            preparePanel: (tabId) => hydrateLabFragment(tabId),
            commitTab: (targetTab) => switchSubTab(targetTab, { fromPager: true })
          });
        }
      } catch (e) {}
    }

    if (targetElement.dataset && typeof window !== 'undefined' && window.PokemonBoxApp && typeof window.PokemonBoxApp._computeBoxLabSig === 'function') {
      try { targetElement.dataset.labSig = window.PokemonBoxApp._computeBoxLabSig(); } catch (e) {}
    }
  }

  function _commitLabSubTabFragment(tab) {
    if (typeof document === 'undefined' || labState.editMode) return false;
    const container = document.getElementById('appraisal-lab-container');
    const targetPanel = document.getElementById(`lab-subpanel-${tab}`);
    if (!container || !targetPanel) return false;
    const tabs = ['team', 'compare', 'growth'];
    labState.currentSubTab = tab;
    labState.editMode = false;

    if (typeof container._hydrateLabFragment === 'function') {
      try { container._hydrateLabFragment(tab); } catch (e) {}
    }

    const btns = container.querySelectorAll ? container.querySelectorAll('.lab-subtab-btn') : [];
    const targetIdx = tabs.indexOf(tab);
    for (let i = 0; i < btns.length; i++) {
      if (btns[i] && btns[i].classList) btns[i].classList.toggle('active', i === targetIdx);
    }

    const hasPager = !!(typeof window !== 'undefined' && window._labPager);
    for (let i = 0; i < tabs.length; i++) {
      const t = tabs[i];
      const p = document.getElementById(`lab-subpanel-${t}`);
      if (!p) continue;
      if (t === tab) {
        if (p.classList) p.classList.remove('vp-pane-offscreen');
        if (typeof p.removeAttribute === 'function') p.removeAttribute('aria-hidden');
        if (p.style) p.style.display = '';
      } else if (!hasPager) {
        if (p.style) p.style.display = 'none';
      }
    }

    if (typeof window !== 'undefined' && window._labPager) {
      try {
        if (typeof window._labPager.syncFragments === 'function') window._labPager.syncFragments();
        if (typeof window._labPager.prewarm === 'function') window._labPager.prewarm(30);
      } catch (e) {}
    }
    if (typeof window !== 'undefined' && window._labTabIndicator && typeof window._labTabIndicator.sync === 'function') {
      try { window._labTabIndicator.sync(false); } catch (e) {}
    }
    if (typeof window !== 'undefined' && typeof window.updateBackToTopVisibility === 'function') {
      try { window.updateBackToTopVisibility(); } catch (e) {}
    }
    return true;
  }

  function onPkmChange(pkmId) {
    labState.selectedPkmId = pkmId;
    if (labState.selectedBoxUid) {
      labState.isCustomized = true;
    }
    updateLabUI();
  }

  function onLevelChange(val, isLiveDragging = false) {
    labState.level = Math.max(1, Math.min(100, parseInt(val, 10) || 1));
    if (labState.selectedBoxUid) {
      labState.isCustomized = true;
    }
    const numInput = document.getElementById('lab-level-num-input');
    if (numInput && numInput.value != labState.level) {
      numInput.value = labState.level;
    }
    const slider = document.getElementById('lab-level-slider');
    if (slider && slider.value != labState.level) {
      slider.value = labState.level;
    }
    if (!isLiveDragging) {
      updateLabUI();
    }
  }

  function onNatureChange(nature) {
    labState.nature = nature;
    if (labState.selectedBoxUid) {
      labState.isCustomized = true;
    }
    updateLabUI();
  }

  function onRibbonChange(val) {
    labState.ribbon = parseInt(val, 10) || 0;
    if (labState.selectedBoxUid) {
      labState.isCustomized = true;
    }
    updateLabUI();
  }

  function onSubskillChange(idx, val) {
    labState.subskills[idx] = val;
    if (labState.selectedBoxUid) {
      labState.isCustomized = true;
    }
    updateLabUI();
  }

  function updateLabUI() {
    const container = document.getElementById('appraisal-lab-container');
    if (container) {
      renderAppraisalLabContainer(container);
    }
  }

  /* ─── 全域導出 ─────────────────────────────────────────── */
  const AppraisalLab = {
    isBerryBurstSkillSpecialist: isBerryBurstSkillSpecialist,
    isBfsSkillSpecialist: isBfsSkillSpecialist,
    isHealerSkillSpecialist: isHealerSkillSpecialist,
    isHelperBoostSkillSpecialist: isHelperBoostSkillSpecialist,
    isChargeStrengthSkillSpecialist: isChargeStrengthSkillSpecialist,
    isPotExpanderSkillSpecialist: isPotExpanderSkillSpecialist,
    isExtraTastySkillSpecialist: isExtraTastySkillSpecialist,
    isDreamShardSkillSpecialist: isDreamShardSkillSpecialist,
    isIngredientSkillSpecialist: isIngredientSkillSpecialist,
    isMetronomeSkillSpecialist: isMetronomeSkillSpecialist,
    isLegendaryPokemon: isLegendaryPokemon,
    isSlowpokeFamily: isSlowpokeFamily,
    isSlakingFamily: isSlakingFamily,
    evaluateSingle: evaluateSingle,
    calculateMilestoneProjections: calculateMilestoneProjections,
    evaluatePokemon: evaluatePokemon,
    generateSummary: generateIntelligentSummary,
    generateIntelligentSummary: generateIntelligentSummary,
    getSignatureRecipeRecommendations: getSignatureRecipeRecommendations,
    getRemainingEvolutions: getRemainingEvolutions,
    getRibbonBonus: getRibbonBonus,
    getEffectiveSkillLevel: getEffectiveSkillLevel,
    getPokemonEvolutionStage: getPokemonEvolutionStage,
    getSubskillLevelBonus: getSubskillLevelBonus,
    getMainSkillMaxLevel: getMainSkillMaxLevel,
    renderRadarChartSVG: renderRadarChartSVG,
    calculateMilestoneCost: calculateMilestoneCost,
    openModal: openAppraisalModal,
    closeModal: closeAppraisalModal,
    openCurrentEditModal: openCurrentEditModal,
    reopenAfterEdit: reopenAfterEdit,
    calculatePokemonComparisonPerformance: calculatePokemonComparisonPerformance,
    renderLab: renderAppraisalLabContainer,
    getSkillTier: getSkillTier,
    loadBoxItem: loadBoxItem,
    onBoxItemSelect: onBoxItemSelect,
    resetToBoxOriginal: resetToBoxOriginal,
    enterEditMode: enterEditMode,
    cancelEditMode: cancelEditMode,
    saveEditMode: saveEditMode,
    onNicknameChange: onNicknameChange,
    onIngredientChange: onIngredientChange,
    onSkillLevelChange: onSkillLevelChange,
    clearAllSubskills: clearAllSubskills,
    selectSubskillSlot: selectSubskillSlot,
    onSubskillSlotSelect: selectSubskillSlot,
    onSubskillChipSelect: onSubskillChipSelect,
    onPkmChange: onPkmChange,
    onLevelChange: onLevelChange,
    onNatureChange: onNatureChange,
    onRibbonChange: onRibbonChange,
    onSubskillChange: onSubskillChange,
    switchSubTab: switchSubTab,
    setTeamIsland: setTeamIsland,
    setTeamSlot: setTeamSlot,
    clearTeamSlot: clearTeamSlot,
    clearAllTeamSlots: clearAllTeamSlots,
    autoOptimizeTeam: autoOptimizeTeam,
    setTeamStrategy: setTeamStrategy,
    setCookingType: setCookingType,
    setTargetRecipe: setTargetRecipe,
    rerollGreengrassBerries: rerollGreengrassBerries,
    getAllTargetRecipes: getAllTargetRecipes,
    findTargetRecipe: findTargetRecipe,
    toggleGreengrassBerry: toggleGreengrassBerry,
    setGreengrassBerry: setGreengrassBerry,
    setCompareSlot: setCompareSlot,
    clearCompareSlot: clearCompareSlot,
    swapCompareSlots: swapCompareSlots,
    setCompareBenchmarkLevel: setCompareBenchmarkLevel,
    openPicker: openLabPicker,
    closePicker: closeLabPicker,
    onPickerSelect: onPickerSelect,
    onRecipePickerSelect: onRecipePickerSelect,
    renderGrowthView: renderGrowthView,
    setGrowthTarget: setGrowthTarget,
    setGrowthFromLevel: setGrowthFromLevel,
    setGrowthTargetLevel: setGrowthTargetLevel,
    setGrowthMilestone: setGrowthMilestone,
    openGrowthPicker: openGrowthPicker,
    calculateGrowthCost: calculateGrowthCost,
    evaluateSubskillSeedUpgrades: evaluateSubskillSeedUpgrades,
    evaluateMainSkillSeedROI: evaluateMainSkillSeedROI,
    simulateTeamPerformance: simulateTeamPerformance,
    toggleLab: function () {
      if (typeof document === 'undefined') return;
      const container = document.getElementById('appraisal-lab-container');
      if (container) {
        const isHidden = container.style.display === 'none' || getComputedStyle(container).display === 'none';
        const willOpen = isHidden;
        if (typeof window !== 'undefined' && typeof window.switchBoxSubtab === 'function') {
          window.switchBoxSubtab(willOpen ? 'lab' : 'list');
        } else {
          container.style.display = willOpen ? 'block' : 'none';
          if (willOpen) {
            renderAppraisalLabContainer(container);
          }
        }
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.AppraisalLab = AppraisalLab;
    window.openAppraisalModal = openAppraisalModal;
    window.closeAppraisalModal = closeAppraisalModal;
    window.openCurrentEditModal = openCurrentEditModal;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppraisalLab;
  }
})();