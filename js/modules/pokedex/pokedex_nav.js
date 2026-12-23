    function initSpaTabs() {
      const tabPokemon = document.getElementById('tab-pokemon');
      const tabRecipes = document.getElementById('tab-recipes');
      const tabWiki    = document.getElementById('tab-wiki');
      const tabBox     = document.getElementById('tab-box');
      const tabNews    = document.getElementById('tab-news');
      const panelPokemon = document.getElementById('panel-pokemon');
      const panelRecipes = document.getElementById('panel-recipes');
      const panelWiki    = document.getElementById('panel-wiki');
      const panelBox     = document.getElementById('panel-box');
      const panelNews    = document.getElementById('panel-news');

      if (!tabPokemon || !tabRecipes || !panelPokemon || !panelRecipes) return;

      /* ─── 側邊欄展開/收合狀態持久化管理 (僅限桌面版，H5/移動端一律預設收合且不套用暫時記憶) ─── */
      function getSidebarSavedState(key, defaultOpen = true) {
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 1024;
        if (isMobileH5 || isSmallScreen) {
          return false; // H5 移動端切換 tab 或載入時一律保持收合，不受到暫時狀態保存影響
        }
        try {
          const saved = sessionStorage.getItem(key);
          if (saved !== null) return saved === 'true';
        } catch (e) {}
        return defaultOpen;
      }

      function setSidebarSavedState(key, isOpen) {
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 1024;
        if (isMobileH5 || isSmallScreen) {
          return; // H5 移動端不寫入持久化開啟狀態
        }
        try {
          sessionStorage.setItem(key, isOpen ? 'true' : 'false');
        } catch (e) {}
      }

      window.getSidebarSavedState = getSidebarSavedState;
      window.setSidebarSavedState = setSidebarSavedState;

      function getStorage() {
        try {
          if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
          if (typeof localStorage !== 'undefined') return localStorage;
        } catch (e) {}
        return null;
      }

      const STORAGE_KEY_MAIN_TAB = 'pksleep_active_main_tab';
      const VALID_MAIN_TABS = ['pokemon', 'recipes', 'wiki', 'box', 'news'];
      const VALID_WIKI_SUBTABS = ['ingredients', 'skills_ladder', 'ratings', 'skills', 'subskills', 'values', 'islands', 'items'];
      const VALID_BOX_SUBTABS = ['list', 'lab'];

      let _activeMainTab = 'pokemon';
      const _lazyScriptPromises = new Map();
      const _lazyTabPromises = new Map();

      const SUBNAV_BARS = '.wiki-subnav-tabs, .wiki-filter-pills, .box-subnav-bar, .lab-subnav-bar, .news-category-tags, .subtab-pills, .mobile-segmented-bar';
      const SUBNAV_BTNS = '.wiki-subtab-btn, .wiki-pill-btn, .box-subnav-item, .lab-subtab-btn, .news-tag-btn, .subtab-pill, .segmented-item';
      function scrollActiveSubnavIntoView(container) {
        if (typeof document === 'undefined') return;
        const list = container ? (typeof container === 'string' ? document.querySelectorAll(container) : [container]) : document.querySelectorAll(SUBNAV_BARS);
        const behavior = (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';
        list.forEach(el => {
          if (!el || typeof el.querySelector !== 'function' || el.scrollWidth <= el.clientWidth + 1) return;
          const active = el.querySelector('.active, [aria-selected="true"], [aria-pressed="true"]');
          if (!active || typeof active.getBoundingClientRect !== 'function' || typeof el.getBoundingClientRect !== 'function') return;
          const er = el.getBoundingClientRect(), br = active.getBoundingClientRect();
          if (!er.width || !br.width) return;
          const left = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + (br.left - er.left) - (er.width - br.width) / 2));
          if (typeof el.scrollTo === 'function') el.scrollTo({ left, behavior });
          else el.scrollLeft = left;
        });
      }
      if (typeof window !== 'undefined') window.scrollActiveSubnavIntoView = scrollActiveSubnavIntoView;
      if (typeof document !== 'undefined' && !document.__pksleepSubnavScrollBound) {
        document.__pksleepSubnavScrollBound = true;
        document.addEventListener('click', (e) => {
          const btn = e.target && typeof e.target.closest === 'function' ? e.target.closest(SUBNAV_BTNS) : null;
          if (!btn) return;
          const bar = btn.closest(SUBNAV_BARS) || null;
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => scrollActiveSubnavIntoView(bar));
          else scrollActiveSubnavIntoView(bar);
          setTimeout(() => scrollActiveSubnavIntoView(), 60);
        }, true);
      }

      function isTabModuleReady(tab) {
        if (tab === 'pokemon') return true;
        if (tab === 'recipes') return !!(typeof window !== 'undefined' && window.RecipesApp);
        if (tab === 'wiki') return !!(typeof window !== 'undefined' && window.WikiDB);
        if (tab === 'box') return !!(typeof window !== 'undefined' && window.PokemonBoxApp && (window.AppraisalLab || window.AppraisalEngine || window.openAppraisalModal));
        if (tab === 'news') return !!(typeof window !== 'undefined' && window.NewsApp);
        return true;
      }

      function loadScriptSequential(url) {
        if (!url || typeof document === 'undefined' || !document.head) return Promise.resolve(false);
        if (_lazyScriptPromises.has(url)) return _lazyScriptPromises.get(url);
        const p = new Promise((resolve) => {
          const existing = document.querySelector(`script[src="${url}"]`);
          if (existing && existing.getAttribute && existing.getAttribute('data-loaded') === '1') {
            resolve(true);
            return;
          }
          if (existing && existing.parentNode) {
            try { existing.parentNode.removeChild(existing); } catch (e) {}
          }
          const el = document.createElement('script');
          el.src = url;
          el.async = false;
          el.onload = () => {
            if (el.setAttribute) el.setAttribute('data-loaded', '1');
            resolve(true);
          };
          el.onerror = () => {
            _lazyScriptPromises.delete(url);
            if (el.parentNode) {
              try { el.parentNode.removeChild(el); } catch (e) {}
            }
            resolve(false);
          };
          document.head.appendChild(el);
        });
        _lazyScriptPromises.set(url, p);
        return p;
      }

      function ensureTabModules(tab) {
        if (isTabModuleReady(tab)) return Promise.resolve(true);
        const manifest = (typeof window !== 'undefined' && window.__LAZY_BUNDLES__) ? window.__LAZY_BUNDLES__ : null;
        const urls = manifest && Array.isArray(manifest[tab]) ? manifest[tab] : null;
        if (!urls || urls.length === 0) return Promise.resolve(true);
        if (_lazyTabPromises.has(tab)) return _lazyTabPromises.get(tab);
        const chain = urls.reduce((acc, u) => acc.then(() => loadScriptSequential(u)), Promise.resolve())
          .then(() => {
            if (!isTabModuleReady(tab)) {
              _lazyTabPromises.delete(tab);
              return false;
            }
            if (window.I18N && typeof window.I18N.updatePageTranslations === 'function') {
              try { window.I18N.updatePageTranslations(); } catch (e) {}
            }
            return true;
          });
        _lazyTabPromises.set(tab, chain);
        return chain;
      }
      if (typeof window !== 'undefined') window.ensureTabModules = ensureTabModules;

      function retryPendingTabModules() {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
        const curTab = _activeMainTab || 'pokemon';
        if (!isTabModuleReady(curTab)) {
          ensureTabModules(curTab).then((ok) => {
            if (ok && _activeMainTab === curTab) {
              switchMainTab(curTab);
            }
          });
        }
        scheduleIdleModulePreload();
      }
      if (typeof window !== 'undefined') window.retryPendingTabModules = retryPendingTabModules;

      function scheduleIdleModulePreload() {
        if (typeof window === 'undefined' || !window.__LAZY_BUNDLES__ || typeof document === 'undefined' || !document.head) return;
        const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
        if (conn && conn.saveData) return;
        const prefetch = () => {
          ['recipes', 'news', 'box', 'wiki'].forEach((tab) => {
            const urls = window.__LAZY_BUNDLES__[tab];
            if (!Array.isArray(urls)) return;
            urls.forEach((u) => {
              if (!u || document.querySelector(`link[rel="prefetch"][href="${u}"]`)) return;
              const link = document.createElement('link');
              link.rel = 'prefetch';
              link.as = 'script';
              link.href = u;
              document.head.appendChild(link);
            });
          });
        };
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(prefetch, { timeout: 3500 });
        else setTimeout(prefetch, 1500);
      }

      function switchMainTab(target) {
        if (typeof window !== 'undefined' && typeof window.cancelPullToRefresh === 'function') {
          try { window.cancelPullToRefresh(); } catch (e) {}
        }
        if (target === 'pokedex') target = 'pokemon';
        if (!VALID_MAIN_TABS.includes(target)) target = 'pokemon';
        _activeMainTab = target;
        if (!isTabModuleReady(target)) {
          ensureTabModules(target).then(() => {
            if (_activeMainTab === target) {
              switchMainTab(target);
            }
          });
        }
        try {
          const storage = getStorage();
          if (storage) {
            storage.setItem(STORAGE_KEY_MAIN_TAB, target);
          }
        } catch (e) {}

        if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
          window.scrollTo(0, 0);
        }

        if (typeof dismissAllFloatingTooltips === 'function') {
          dismissAllFloatingTooltips();
        }

        // 移除所有 tab active 狀態
        [tabPokemon, tabRecipes, tabWiki, tabBox, tabNews].forEach(t => t && t.classList.remove('active'));
        // 隱藏所有 panels
        [panelPokemon, panelRecipes, panelWiki, panelBox, panelNews].forEach(p => p && (p.style.display = 'none'));

        const filterSidebar = document.getElementById('pokemon-filter-sidebar');
        const bookmarkHandle = document.getElementById('sidebar-bookmark-handle');
        const backdrop = document.getElementById('sidebar-backdrop');
        const recipeSidebar = document.getElementById('recipe-filter-sidebar');
        const recipeBookmarkHandle = document.getElementById('recipe-sidebar-bookmark-handle');
        const recipeBackdrop = document.getElementById('recipe-sidebar-backdrop');
        const ladderSidebar = document.getElementById('ladder-filter-sidebar');
        const ladderBackdrop = document.getElementById('ladder-sidebar-backdrop');
        const boxSidebar = document.getElementById('box-filter-sidebar');
        const boxBookmarkHandle = document.getElementById('box-sidebar-bookmark-handle');
        const boxBackdrop = document.getElementById('box-sidebar-backdrop');
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');

        // 隱藏非當前分頁的側邊欄 DOM（不覆寫其內部 collapsed 記憶狀態）
        if (target !== 'recipes') {
          if (recipeBookmarkHandle) recipeBookmarkHandle.style.display = 'none';
          if (recipeSidebar) recipeSidebar.style.display = 'none';
          if (recipeBackdrop) recipeBackdrop.classList.remove('active');
        }

        if (target !== 'pokemon') {
          if (isMobileH5) document.body.classList.remove('pokemon-active');
          if (bookmarkHandle) bookmarkHandle.style.display = 'none';
          if (filterSidebar) filterSidebar.style.display = 'none';
          if (backdrop) backdrop.classList.remove('active');
        }

        if (target !== 'box') {
          if (document.body) document.body.classList.remove('box-lab-active');
          if (panelBox) panelBox.classList.remove('box-lab-active');
          if (boxBookmarkHandle) boxBookmarkHandle.style.display = 'none';
          if (boxSidebar) boxSidebar.style.display = 'none';
          if (boxBackdrop) boxBackdrop.classList.remove('active');
          const boxFab = document.getElementById('box-fab-container');
          if (boxFab && boxFab.style) {
            boxFab.style.display = 'none';
            if (typeof boxFab.style.setProperty === 'function') boxFab.style.setProperty('display', 'none', 'important');
          }
        }

        if (target !== 'wiki') {
          document.body.classList.remove('ladder-active');
          document.body.classList.remove('ing-ladder-active');
          document.body.classList.remove('skill-ladder-active');
          document.body.classList.remove('values-active');
          const curLadderHandle = document.getElementById('ladder-sidebar-bookmark-handle');
          if (curLadderHandle && curLadderHandle.style) {
            curLadderHandle.style.display = 'none';
            if (typeof curLadderHandle.style.setProperty === 'function') curLadderHandle.style.setProperty('display', 'none', 'important');
          }
          if (ladderSidebar && ladderSidebar.style) {
            ladderSidebar.style.display = 'none';
            if (typeof ladderSidebar.style.setProperty === 'function') ladderSidebar.style.setProperty('display', 'none', 'important');
          }
          if (ladderBackdrop) ladderBackdrop.classList.remove('active');
          const curSkillLadderHandle = document.getElementById('skill-ladder-sidebar-bookmark-handle');
          if (curSkillLadderHandle && curSkillLadderHandle.style) {
            curSkillLadderHandle.style.display = 'none';
            if (typeof curSkillLadderHandle.style.setProperty === 'function') curSkillLadderHandle.style.setProperty('display', 'none', 'important');
          }
          const skillLadderSidebar = document.getElementById('skill-ladder-filter-sidebar');
          if (skillLadderSidebar && skillLadderSidebar.style) {
            skillLadderSidebar.style.display = 'none';
            if (typeof skillLadderSidebar.style.setProperty === 'function') skillLadderSidebar.style.setProperty('display', 'none', 'important');
          }
          const skillLadderBackdrop = document.getElementById('skill-ladder-sidebar-backdrop');
          if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
          const curLadderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
          if (curLadderRecipeFab && curLadderRecipeFab.style) {
            curLadderRecipeFab.style.display = 'none';
            if (typeof curLadderRecipeFab.style.setProperty === 'function') curLadderRecipeFab.style.setProperty('display', 'none', 'important');
          }
          if (panelWiki && panelWiki.style) {
            panelWiki.style.display = 'none';
            if (typeof panelWiki.style.setProperty === 'function') panelWiki.style.setProperty('display', 'none', 'important');
          }
          if (window.WikiDB && typeof window.WikiDB.closeLadderRecipeModal === 'function') {
            window.WikiDB.closeLadderRecipeModal();
          }
        }

        if (target === 'news' && panelNews && tabNews) {
          tabNews.classList.add('active');
          panelNews.style.display = 'block';
          if (window.NewsApp && typeof window.NewsApp.render === 'function') {
            try { window.NewsApp.render(); } catch (e) {}
          }
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', '#news');
          }
        } else if (target === 'box' && panelBox && tabBox) {
          tabBox.classList.add('active');
          panelBox.style.display = 'block';
          if (window.CloudSync && typeof window.CloudSync.updateBoxAuthOverlay === 'function') {
            window.CloudSync.updateBoxAuthOverlay(true);
          }
          let boxSubtab = 'list';
          try {
            const storage = getStorage();
            const curHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash.replace(/^#/, '') : '';
            const hashParts = curHash.split(/[/_?]/);
            if (hashParts[0] === 'box' && hashParts[1] === 'lab') {
              boxSubtab = 'lab';
            } else if (hashParts[0] === 'box' && hashParts[1] === 'list') {
              boxSubtab = 'list';
            } else {
              const savedSub = storage ? (storage.getItem('pksleep_active_box_subtab') || storage.getItem('pksleep_box_subtab')) : null;
              boxSubtab = (savedSub === 'lab') ? 'lab' : 'list';
            }
            if (storage) {
              storage.setItem('pksleep_active_box_subtab', boxSubtab);
              storage.setItem('pksleep_box_subtab', boxSubtab);
            }
          } catch (e) {}
          if (boxSubtab === 'lab') {
            if (document.body) document.body.classList.add('box-lab-active');
            if (panelBox) panelBox.classList.add('box-lab-active');
          } else {
            if (document.body) document.body.classList.remove('box-lab-active');
            if (panelBox) panelBox.classList.remove('box-lab-active');
          }
          if (boxSidebar) {
            if (boxSubtab === 'list') {
              boxSidebar.style.display = 'flex';
              const isBoxOpen = getSidebarSavedState('pksleep_box_sidebar_open', false);
              if (isBoxOpen && !isMobileH5 && window.innerWidth > 1024) {
                boxSidebar.classList.remove('collapsed');
              } else {
                boxSidebar.classList.add('collapsed');
                if (boxBackdrop) boxBackdrop.classList.remove('active');
              }
            } else {
              boxSidebar.style.display = 'none';
              boxSidebar.classList.add('collapsed');
              if (boxBackdrop) boxBackdrop.classList.remove('active');
            }
          }
          if (boxBookmarkHandle) {
            const isCollapsed = boxSidebar ? boxSidebar.classList.contains('collapsed') : true;
            if (boxSubtab === 'list' && isCollapsed) {
              boxBookmarkHandle.classList.remove('drawer-open');
              boxBookmarkHandle.style.display = 'flex';
              boxBookmarkHandle.style.opacity = '1';
              boxBookmarkHandle.style.pointerEvents = 'auto';
              boxBookmarkHandle.style.visibility = 'visible';
            } else {
              if (boxSubtab === 'list' && !isCollapsed) boxBookmarkHandle.classList.add('drawer-open');
              boxBookmarkHandle.style.display = 'none';
              boxBookmarkHandle.style.opacity = '0';
              boxBookmarkHandle.style.pointerEvents = 'none';
              boxBookmarkHandle.style.visibility = 'hidden';
            }
          }
          if (window.PokemonBoxApp && typeof window.PokemonBoxApp.ensureInitialized === 'function') {
            try { window.PokemonBoxApp.ensureInitialized(); } catch (e) {}
          }
          if (typeof window.switchBoxSubtab === 'function') {
            try { window.switchBoxSubtab(boxSubtab); } catch (e) {}
          } else if (window.PokemonBoxApp && typeof window.PokemonBoxApp.renderBox === 'function') {
            try { window.PokemonBoxApp.renderBox(); } catch (e) {}
          }
          // 若已登入但目前本機倉庫仍為空（例如首次載入同步失敗或剛切換裝置），主動觸發一次防抖雲端拉取
          if (window.CloudSync && typeof window.CloudSync.isLoggedIn === 'function' && window.CloudSync.isLoggedIn() && typeof window.CloudSync.syncNow === 'function') {
            const curBox = (window.PokemonBoxApp && typeof window.PokemonBoxApp.getUserBox === 'function') ? window.PokemonBoxApp.getUserBox() : null;
            if (!Array.isArray(curBox) || curBox.length === 0) {
              try { window.CloudSync.syncNow(false); } catch (e) {}
            }
          }
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', boxSubtab === 'list' ? '#box' : `#box/${boxSubtab}`);
          }
        } else if (target === 'wiki' && panelWiki && tabWiki) {
          tabWiki.classList.add('active');
          if (panelWiki.style && typeof panelWiki.style.removeProperty === 'function') panelWiki.style.removeProperty('display');
          panelWiki.style.display = 'block';
          if (window.WikiDB && typeof window.WikiDB.init === 'function') {
            try { window.WikiDB.init(); } catch (e) { console.error('WikiDB.init error:', e); }
          }
          let wikiSubTab = 'skills';
          try {
            const storage = getStorage();
            const saved = storage ? storage.getItem('pksleep_active_wiki_subtab') : null;
            if (saved && VALID_WIKI_SUBTABS.includes(saved)) {
              wikiSubTab = saved;
            }
          } catch (e) {}
          if (window.WikiDB && typeof window.WikiDB.switchSubTab === 'function') {
            try { window.WikiDB.switchSubTab(wikiSubTab); } catch (e) {}
          }
          const isIng = wikiSubTab === 'ingredients';
          const isSkillLadder = wikiSubTab === 'skills_ladder';
          const isVal = wikiSubTab === 'values';
          if (isMobileH5) {
            if (isIng || isSkillLadder) {
              document.body.classList.add('ladder-active');
            } else {
              document.body.classList.remove('ladder-active');
            }
            document.body.classList.toggle('ing-ladder-active', isIng);
            document.body.classList.toggle('skill-ladder-active', isSkillLadder);
            if (isVal) {
              document.body.classList.add('values-active');
            } else {
              document.body.classList.remove('values-active');
            }
          }
          if (ladderSidebar) {
            if (isIng) {
              if (ladderSidebar.style && typeof ladderSidebar.style.removeProperty === 'function') ladderSidebar.style.removeProperty('display');
              ladderSidebar.style.display = 'flex';
              const isLadderOpen = getSidebarSavedState('pksleep_ladder_sidebar_open', true);
              if (isLadderOpen && !isMobileH5 && window.innerWidth > 1024) {
                ladderSidebar.classList.remove('collapsed');
              } else {
                ladderSidebar.classList.add('collapsed');
                if (ladderBackdrop) ladderBackdrop.classList.remove('active');
              }
            } else {
              ladderSidebar.style.display = 'none';
              ladderSidebar.classList.add('collapsed');
              if (ladderBackdrop) ladderBackdrop.classList.remove('active');
            }
          }
          const curLadderHandle = document.getElementById('ladder-sidebar-bookmark-handle');
          if (curLadderHandle) {
            const isCollapsed = ladderSidebar ? ladderSidebar.classList.contains('collapsed') : true;
            if (isIng && isCollapsed) {
              curLadderHandle.classList.remove('drawer-open');
              if (curLadderHandle.style && typeof curLadderHandle.style.removeProperty === 'function') curLadderHandle.style.removeProperty('display');
              curLadderHandle.style.display = 'flex';
              curLadderHandle.style.opacity = '1';
              curLadderHandle.style.pointerEvents = 'auto';
              curLadderHandle.style.visibility = 'visible';
            } else {
              curLadderHandle.classList.add('drawer-open');
              curLadderHandle.style.display = 'none';
              curLadderHandle.style.opacity = '0';
              curLadderHandle.style.pointerEvents = 'none';
              curLadderHandle.style.visibility = 'hidden';
            }
          }

          const skillLadderSidebar = document.getElementById('skill-ladder-filter-sidebar');
          const skillLadderBackdrop = document.getElementById('skill-ladder-sidebar-backdrop');
          if (skillLadderSidebar) {
            if (isSkillLadder) {
              if (skillLadderSidebar.style && typeof skillLadderSidebar.style.removeProperty === 'function') skillLadderSidebar.style.removeProperty('display');
              skillLadderSidebar.style.display = 'flex';
              const isSkillLadderOpen = getSidebarSavedState('pksleep_skill_ladder_sidebar_open', true);
              if (isSkillLadderOpen && !isMobileH5 && window.innerWidth > 1024) {
                skillLadderSidebar.classList.remove('collapsed');
              } else {
                skillLadderSidebar.classList.add('collapsed');
                if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
              }
            } else {
              skillLadderSidebar.style.display = 'none';
              skillLadderSidebar.classList.add('collapsed');
              if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
            }
          }
          const curSkillLadderHandle = document.getElementById('skill-ladder-sidebar-bookmark-handle');
          if (curSkillLadderHandle) {
            const isCollapsed = skillLadderSidebar ? skillLadderSidebar.classList.contains('collapsed') : true;
            if (isSkillLadder && isCollapsed) {
              curSkillLadderHandle.classList.remove('drawer-open');
              if (curSkillLadderHandle.style && typeof curSkillLadderHandle.style.removeProperty === 'function') curSkillLadderHandle.style.removeProperty('display');
              curSkillLadderHandle.style.display = 'flex';
              curSkillLadderHandle.style.opacity = '1';
              curSkillLadderHandle.style.pointerEvents = 'auto';
              curSkillLadderHandle.style.visibility = 'visible';
            } else {
              curSkillLadderHandle.classList.add('drawer-open');
              curSkillLadderHandle.style.display = 'none';
              curSkillLadderHandle.style.opacity = '0';
              curSkillLadderHandle.style.pointerEvents = 'none';
              curSkillLadderHandle.style.visibility = 'hidden';
            }
          }

          const curLadderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
          if (curLadderRecipeFab) {
            if (curLadderRecipeFab.style && typeof curLadderRecipeFab.style.removeProperty === 'function') curLadderRecipeFab.style.removeProperty('display');
            curLadderRecipeFab.style.display = (wikiSubTab === 'ingredients') ? 'flex' : 'none';
          }

          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', wikiSubTab === 'skills' ? '#wiki' : `#wiki/${wikiSubTab}`);
          }
        } else if (target === 'recipes' && panelRecipes && tabRecipes) {
          tabRecipes.classList.add('active');
          panelRecipes.style.display = 'block';
          if (recipeSidebar) {
            recipeSidebar.style.display = 'flex';
            const isRecipeOpen = getSidebarSavedState('pksleep_recipe_sidebar_open', true);
            if (isRecipeOpen && !isMobileH5 && window.innerWidth > 1024) {
              recipeSidebar.classList.remove('collapsed');
            } else {
              recipeSidebar.classList.add('collapsed');
              if (recipeBackdrop) recipeBackdrop.classList.remove('active');
            }
          }
          if (recipeBookmarkHandle) {
            const isCollapsed = recipeSidebar ? recipeSidebar.classList.contains('collapsed') : false;
            if (isCollapsed) {
              recipeBookmarkHandle.classList.remove('drawer-open');
              recipeBookmarkHandle.style.display = 'flex';
              recipeBookmarkHandle.style.opacity = '1';
              recipeBookmarkHandle.style.pointerEvents = 'auto';
              recipeBookmarkHandle.style.visibility = 'visible';
            } else {
              recipeBookmarkHandle.classList.add('drawer-open');
              recipeBookmarkHandle.style.display = 'none';
              recipeBookmarkHandle.style.opacity = '0';
              recipeBookmarkHandle.style.pointerEvents = 'none';
              recipeBookmarkHandle.style.visibility = 'hidden';
            }
          }
          if (window.RecipesApp && typeof window.RecipesApp.render === 'function') {
            try { window.RecipesApp.render(); } catch (e) {}
          }
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', '#recipes');
          }
        } else {
          if (isMobileH5) document.body.classList.add('pokemon-active');
          tabPokemon.classList.add('active');
          panelPokemon.style.display = 'block';
          if (filterSidebar) {
            filterSidebar.style.display = 'flex';
            const isDexOpen = getSidebarSavedState('pksleep_dex_sidebar_open', true);
            if (isDexOpen && !isMobileH5 && window.innerWidth > 1024) {
              filterSidebar.classList.remove('collapsed');
            } else {
              filterSidebar.classList.add('collapsed');
              if (backdrop) backdrop.classList.remove('active');
            }
          }
          if (bookmarkHandle) {
            const isCollapsed = filterSidebar ? filterSidebar.classList.contains('collapsed') : false;
            if (isCollapsed) {
              bookmarkHandle.classList.remove('drawer-open');
              bookmarkHandle.style.display = 'flex';
              bookmarkHandle.style.opacity = '1';
              bookmarkHandle.style.pointerEvents = 'auto';
              bookmarkHandle.style.visibility = 'visible';
            } else {
              bookmarkHandle.classList.add('drawer-open');
              bookmarkHandle.style.display = 'none';
              bookmarkHandle.style.opacity = '0';
              bookmarkHandle.style.pointerEvents = 'none';
              bookmarkHandle.style.visibility = 'hidden';
            }
          }
          if (window.PokemonApp && typeof window.PokemonApp.render === 'function' && (!panelPokemon.dataset || panelPokemon.dataset.lastTabSig !== ((window.I18N && window.I18N.getLang && window.I18N.getLang()) || ''))) {
            try { window.PokemonApp.render(); } catch (e) {}
            if (panelPokemon.dataset) panelPokemon.dataset.lastTabSig = (window.I18N && window.I18N.getLang && window.I18N.getLang()) || '';
          }
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', '#pokemon');
          }
        }

        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => scrollActiveSubnavIntoView());
        else scrollActiveSubnavIntoView();
        if (typeof window.updateBackToTopVisibility === 'function') {
          window.updateBackToTopVisibility();
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(window.updateBackToTopVisibility);
          }
        }
      }

      window.switchMainTab = switchMainTab;

      tabPokemon.addEventListener('click', () => switchMainTab('pokemon'));
      tabRecipes.addEventListener('click', () => switchMainTab('recipes'));
      if (tabWiki) tabWiki.addEventListener('click', () => switchMainTab('wiki'));
      if (tabBox) tabBox.addEventListener('click', () => switchMainTab('box'));
      if (tabNews) tabNews.addEventListener('click', () => switchMainTab('news'));

      function parseSpaHash(raw) {
        const clean = (raw || '').replace(/^#/, '').split('?')[0];
        if (!clean) return { main: '', sub: '' };
        const slashIdx = clean.indexOf('/');
        if (slashIdx !== -1) {
          return { main: clean.slice(0, slashIdx), sub: clean.slice(slashIdx + 1) };
        }
        const underIdx = clean.indexOf('_');
        if (underIdx !== -1) {
          return { main: clean.slice(0, underIdx), sub: clean.slice(underIdx + 1) };
        }
        return { main: clean, sub: '' };
      }

      // 監聽網址 hash 變更 (SPA 路由)
      window.addEventListener('hashchange', () => {
        const parsed = parseSpaHash(window.location.hash);
        let main = parsed.main;
        if (main === 'pokedex') main = 'pokemon';
        const sub = parsed.sub;
        if (VALID_MAIN_TABS.includes(main)) {
          const storage = getStorage();
          if (storage) {
            if (main === 'wiki' && sub && VALID_WIKI_SUBTABS.includes(sub)) {
              try { storage.setItem('pksleep_active_wiki_subtab', sub); } catch (e) {}
            } else if (main === 'box' && sub && VALID_BOX_SUBTABS.includes(sub)) {
              try { storage.setItem('pksleep_active_box_subtab', sub); } catch (e) {}
            }
          }
          switchMainTab(main);
        }
      });

      // 依網址 hash 或 localStorage 載入預設 tab 與子 tab
      const initialParsed = parseSpaHash(window.location.hash);
      let mainFromHash = initialParsed.main;
      if (mainFromHash === 'pokedex') mainFromHash = 'pokemon';
      const subFromHash = initialParsed.sub;

      let savedMainTab = null;
      try {
        const storage = getStorage();
        if (storage) savedMainTab = storage.getItem(STORAGE_KEY_MAIN_TAB);
      } catch (e) {}

      const initialTab = (VALID_MAIN_TABS.includes(mainFromHash) ? mainFromHash : null)
        || (VALID_MAIN_TABS.includes(savedMainTab) ? savedMainTab : null)
        || 'pokemon';

      const storage = getStorage();
      if (storage) {
        if (initialTab === 'wiki' && subFromHash && VALID_WIKI_SUBTABS.includes(subFromHash)) {
          try { storage.setItem('pksleep_active_wiki_subtab', subFromHash); } catch (e) {}
        } else if (initialTab === 'box' && subFromHash && VALID_BOX_SUBTABS.includes(subFromHash)) {
          try { storage.setItem('pksleep_active_box_subtab', subFromHash); } catch (e) {}
        }
      }

      switchMainTab(initialTab);
      scheduleIdleModulePreload();
    }

    initSpaTabs();

    const CACHE_KEY_DATA_JSON = 'pksleep_cache_data_json';
    const CACHE_KEY_DATA_JSON_TIME = 'pksleep_cache_data_json_time';

    function isDatasetHealthy(data) {
      if (!Array.isArray(data) || data.length < 247) return false;
      const p429 = data.find(p => p && (String(p.id) === '429' || String(p.formatted_no) === '429'));
      if (!p429 || !p429.is_final || !Array.isArray(p429.ingredients) || p429.ingredients.length === 0) {
        return false;
      }
      const p200 = data.find(p => p && (String(p.id) === '200' || String(p.formatted_no) === '200'));
      if (!p200 || !Array.isArray(p200.ingredients) || p200.ingredients.length === 0) {
        return false;
      }
      const p94 = data.find(p => p && (String(p.id) === '94' || String(p.formatted_no) === '094'));
      if (!p94 || p94.ingredient_rate === '16.10%') {
        return false;
      }
      return true;
    }

    const fetchDataWithFallback = async (...customUrls) => {
      // 1. 優先自本機快取瞬間載入 (Cache-First 0ms 秒開：IndexedDB / LocalStorage)，背景再由 manifest 檢查是否需更新
      try {
        if (typeof window !== 'undefined') {
          let cachedData = null;
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_DATA_JSON);
          } else {
            const storage = getStorage();
            if (storage) {
              const cachedText = storage.getItem(CACHE_KEY_DATA_JSON);
              if (cachedText) {
                cachedData = JSON.parse(cachedText);
              }
            }
          }
          if (Array.isArray(cachedData) && cachedData.length > 0) {
            if (isDatasetHealthy(cachedData)) {
              return cachedData;
            } else {
              console.warn('[Data Engine] 檢測到本地快取資料為舊版（缺少夢妖魔完整資料或耿鬼未更新），立即廢棄並強制由網路重新載入最新資料庫！');
              try {
                if (window.DataCacheManager && typeof window.DataCacheManager.invalidateCache === 'function') {
                  window.DataCacheManager.invalidateCache(CACHE_KEY_DATA_JSON, 'data.json');
                } else {
                  const storage = getStorage();
                  if (storage) storage.removeItem(CACHE_KEY_DATA_JSON);
                  if (window.DataCacheManager && typeof window.DataCacheManager.setFileHash === 'function') {
                    window.DataCacheManager.setFileHash('data.json', '');
                  }
                }
              } catch (e) {}
            }
          }
        }
      } catch (cacheReadErr) {}

      const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
      const defaultCandidates = [
        `${base}data/data.json`,
        `data/data.json`,
        `../data/data.json`,
        `${base}data.json`,
        `data.json`,
        `../data.json`,
        `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json`
      ];
      const rawUrls = customUrls.length > 0 ? customUrls : defaultCandidates;
      const cleanUrls = Array.from(new Set(rawUrls.filter(Boolean).map(u => u.split('?')[0])));

      const maxAttempts = 3;
      let lastErr = null;
      const manifestPromise = (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.fetchManifest === 'function')
        ? Promise.resolve(window.DataCacheManager.fetchManifest(false)).catch(() => null)
        : Promise.resolve(null);

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const uniqueUrls = attempt === 1 ? cleanUrls : cleanUrls.map(u => `${u}?t=${Date.now()}`);

        for (const url of uniqueUrls) {
          try {
            const res = await fetch(url, { cache: attempt === 1 ? 'default' : 'no-store' });
            if (res && res.ok) {
              const text = await res.text();
              const parsed = JSON.parse(text);
              if (!isDatasetHealthy(parsed)) {
                console.warn('[Data Engine] 候選來源返回之資料庫未通過健全性檢查（缺少夢妖魔或耿鬼數值為舊版），跳過此來源：', url);
                continue;
              }
              try {
                const manifest = await manifestPromise;
                const explicitHash = (manifest && manifest.files && manifest.files['data.json'] && manifest.files['data.json'].hash) || '';
                if (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.saveCachedJson === 'function') {
                  window.DataCacheManager.saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json', text, explicitHash);
                } else {
                  const storage = getStorage();
                  if (storage) {
                    storage.setItem(CACHE_KEY_DATA_JSON, text);
                    storage.setItem(CACHE_KEY_DATA_JSON_TIME, String(Date.now()));
                  }
                }
              } catch (e) {}
              return parsed;
            }
          } catch (e) {
            lastErr = e;
          }
        }

        // 若前次嘗試未成功，短暫退避等待後重試 (平滑跨過 GitHub Pages 部署瞬間)
        if (attempt < maxAttempts) {
          await new Promise(r => setTimeout(r, attempt * 600));
        }
      }

      // 若所有網路請求重試皆失敗，嘗試自本機快取 (IndexedDB / LocalStorage) 離線載入
      try {
        if (typeof window !== 'undefined') {
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            const cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_DATA_JSON);
            if (Array.isArray(cachedData) && cachedData.length > 0 && isDatasetHealthy(cachedData)) {
              console.warn('[Data Engine] 網路請求暫時失敗，已自動自本機離線快取載入 data.json (' + cachedData.length + ' 筆資料)');
              return cachedData;
            }
          } else {
            const storage = getStorage();
            if (storage) {
              const cachedText = storage.getItem(CACHE_KEY_DATA_JSON);
              if (cachedText) {
                const cachedData = JSON.parse(cachedText);
                if (Array.isArray(cachedData) && cachedData.length > 0 && isDatasetHealthy(cachedData)) {
                  console.warn('[Data Engine] 網路請求暫時失敗，已自動自本機離線快取載入 data.json (' + cachedData.length + ' 筆資料)');
                  return cachedData;
                }
              }
            }
          }
        }
      } catch (cacheErr) {
        console.warn('[Data Engine] 讀取離線快取失敗:', cacheErr);
      }

      throw lastErr || new Error('Failed to load data.json from candidate paths: ' + cleanUrls.join(', '));
    };

    function scheduleDynamicDataSync() {
      if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
      let isSyncing = false;

      async function runSyncCheck(forceManifest = false) {
        if (isSyncing) return;
        isSyncing = true;
        try {
          let remoteHash = '';
          if (window.DataCacheManager && typeof window.DataCacheManager.checkFileNeedsUpdate === 'function') {
            const isCurrentHealthy = isDatasetHealthy(allPokemons);
            const hasInMem = Array.isArray(allPokemons) && allPokemons.length > 0 && isCurrentHealthy;
            const check = await window.DataCacheManager.checkFileNeedsUpdate('data.json', CACHE_KEY_DATA_JSON, forceManifest, hasInMem);
            if (!check.needsUpdate && hasInMem) {
              return;
            }
            remoteHash = check.remoteHash || '';
          }

          const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
          const syncCandidates = [
            `${base}data/data.json?v=${remoteHash || Date.now()}`,
            `data/data.json?v=${remoteHash || Date.now()}`,
            `../data/data.json?v=${remoteHash || Date.now()}`,
            `${base}data.json?v=${remoteHash || Date.now()}`,
            `data.json?v=${remoteHash || Date.now()}`,
            `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json?t=${Date.now()}`
          ];
          const uniqueSyncUrls = Array.from(new Set(syncCandidates));
          let res = null;
          let rawText = '';
          let freshData = null;

          for (const url of uniqueSyncUrls) {
            try {
              const r = await fetch(url, { cache: 'no-cache' });
              if (r && r.ok) {
                const txt = await r.text();
                const json = JSON.parse(txt);
                if (isDatasetHealthy(json)) {
                  res = r;
                  rawText = txt;
                  freshData = json;
                  break;
                } else {
                  console.warn('[Data Engine] 同步候選網址返回資料未通過健全性檢查，跳過：', url);
                }
              }
            } catch (e) {}
          }

          if (!res || !freshData) return;

          if (window.DataCacheManager) {
            window.DataCacheManager.saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json', rawText, remoteHash);
          } else {
            const storage = getStorage();
            if (storage) {
              try {
                storage.setItem(CACHE_KEY_DATA_JSON, rawText);
                storage.setItem(CACHE_KEY_DATA_JSON_TIME, String(Date.now()));
              } catch (e) {}
            }
          }

          function isContentDifferent(freshList, curList) {
            if (!Array.isArray(freshList) || !Array.isArray(curList) || freshList.length !== curList.length) return true;
            for (let i = 0; i < freshList.length; i++) {
              const a = freshList[i], b = curList[i];
              if (a === b) continue;
              if (!a || !b) return true;
              const keysA = Object.keys(a), keysB = Object.keys(b);
              if (keysA.length !== keysB.length) return true;
              for (let k = 0; k < keysA.length; k++) {
                const key = keysA[k];
                const va = a[key], vb = b[key];
                if (va === vb) continue;
                if (Array.isArray(va) && Array.isArray(vb)) {
                  if (va.length !== vb.length) return true;
                  for (let j = 0; j < va.length; j++) {
                    const ea = va[j], eb = vb[j];
                    if (ea === eb) continue;
                    if (!ea || !eb || typeof ea !== 'object' || typeof eb !== 'object') return true;
                    const ekA = Object.keys(ea), ekB = Object.keys(eb);
                    if (ekA.length !== ekB.length) return true;
                    for (let m = 0; m < ekA.length; m++) {
                      if (ea[ekA[m]] !== eb[ekA[m]]) return true;
                    }
                  }
                } else {
                  return true;
                }
              }
            }
            return false;
          }

          const currentLen = Array.isArray(allPokemons) ? allPokemons.length : 0;
          const isDifferent = currentLen > 0 ? isContentDifferent(freshData, allPokemons) : true;

          if (isDifferent || !currentLen) {
            console.log(`[Data Engine] 動態連線取得最新寶可夢資料庫 (${freshData.length} 筆)，正在原地更新...`);
            allPokemons = freshData;
            window.allPokemons = freshData;

            if (PokemonApp && typeof PokemonApp.init === 'function') {
              PokemonApp.init(freshData);
            }
            if (typeof initFilters === 'function') {
              initFilters();
            }
            if (typeof renderUI === 'function') {
              renderUI();
            }
            if (window.initUserBox) {
              window.initUserBox(freshData);
            }
            window.dispatchEvent(new CustomEvent('pokemon-data-updated', { detail: freshData }));
          }
        } catch (err) {
          // 靜默處理網路連線異常
        } finally {
          isSyncing = false;
        }
      }

      // 網頁執行後透過輕量級 manifest.json 強制檢查雜湊是否變更
      setTimeout(() => runSyncCheck(true), 1500);
      // 每 30 分鐘定期背景檢查 manifest
      setInterval(() => runSyncCheck(false), 30 * 60 * 1000);
      // 使用者切回分頁時透過具備 10 分鐘冷卻節流的 manifest 檢查
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            runSyncCheck(false);
          }
        });
      }
    }

    fetchDataWithFallback(
      (typeof window !== 'undefined' && window.__DATA_BASE_PATH__ ? window.__DATA_BASE_PATH__ : '') + `data/data.json`,
      `data/data.json`,
      `../data/data.json`,
      `data.json`,
      `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json`
    )
      .then(data => {
        allPokemons = data;
        window.allPokemons = data;
        PokemonApp.init(data);
        initFilters();
        renderUI();
        if (window.initUserBox) {
          window.initUserBox(data);
        }
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent('pokemon-data-updated', { detail: data }));
        }
        scheduleDynamicDataSync();
      })
      .catch(err => {
        console.error('Error loading data.json:', err);
        if (typeof window.__renderInPlaceError === 'function') {
          window.__renderInPlaceError('content-area', window.I18N?.t?.('dex.ui_db_load_failed') ?? 'dex.ui_db_load_failed', err);
        } else if (contentArea) {
          const safeMsg = (window.DOMUtils && typeof window.DOMUtils.escapeHtml === 'function')
            ? window.DOMUtils.escapeHtml(err.message)
            : String(err.message).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          contentArea.innerHTML = `<div style="text-align:center; padding: 40px; color: #ef4444;">${window.I18N?.t?.('dex.ui_data_json_load_err') ?? 'dex.ui_data_json_load_err'}${safeMsg}</div>`;
        }
      });

    const types = ['ALL', '一般', '格鬥', '飛行', '毒', '地面', '岩石', '蟲', '幽靈', '鋼', '火', '水', '草', '電', '超能力', '冰', '龍', '惡', '妖精'];
    const specialties = ['樹果', '食材', '技能'];
    let uniqueIngredients = [];
    let baseSkillCounts = {};

