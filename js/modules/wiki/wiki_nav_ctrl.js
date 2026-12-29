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
        const isH5 = !!(document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
        const activeSub = isH5 ? document.getElementById(`wiki-subpanel-${currentWikiSubTab}`) : null;
        const st = isH5 ? (activeSub ? (activeSub.scrollTop || 0) : 0) : (panelWiki.scrollTop || 0);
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
        fillStageBelowSubnav: isMobileH5,
        keepOffscreenLaidOut: true,
        prewarmAll: false,
        getIndicator: () => _wikiTabIndicator,
        getTabs: _getWikiOrderedSubtabs,
        getCurrentTab: () => currentWikiSubTab,
        getPanel: (tabId) => document.getElementById(`wiki-subpanel-${tabId}`),
        getPeekDisplay: (tabId) => (tabId === 'skills_ladder' || (isMobileH5 && (tabId === 'ingredients' || tabId === 'values')) ? 'flex' : 'block'),
        getScrollContainer: () => (isMobileH5 ? (document.getElementById(`wiki-subpanel-${currentWikiSubTab}`) || panelWiki) : panelWiki),
        getClipTop: isMobileH5 ? null : () => {
          const bar = panelWiki.querySelector ? panelWiki.querySelector('.wiki-subnav-bar') : null;
          if (bar && typeof bar.getBoundingClientRect === 'function') {
            const b = bar.getBoundingClientRect().bottom;
            if (b > 0) return Math.round(b);
          }
          return 128;
        },
        stickyHeaderOffset: 38,
        windowStickyOffset: isMobileH5 ? 0 : 128,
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
      if (!isMobileH5 && panelWikiEl.scrollTop) panelWikiEl.scrollTop = 0;
      if (panelWikiEl.classList) {
        const isScrolled = !!(isMobileH5 && activePanel && (activePanel.scrollTop || 0) > 8);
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

    if (!isMobileH5 && !preserveScroll && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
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
