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
      const _lazyCssPromises = new Map();
      const _lazyCssReady = new Set();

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
          const bar = btn.closest(SUBNAV_BARS);
          if (!bar) return;
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => scrollActiveSubnavIntoView(bar));
          else scrollActiveSubnavIntoView(bar);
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
              switchMainTab(curTab, { fromRouter: true });
            }
          });
        }
        scheduleIdleModulePreload();
      }
      if (typeof window !== 'undefined') window.retryPendingTabModules = retryPendingTabModules;

      function isTabCssReady(tab) {
        if (tab === 'pokemon' || _lazyCssReady.has(tab)) return true;
        const cssMap = (typeof window !== 'undefined' && window.__LAZY_CSS_BUNDLES__) ? window.__LAZY_CSS_BUNDLES__ : null;
        const urls = cssMap && Array.isArray(cssMap[tab]) ? cssMap[tab] : null;
        return !urls || urls.length === 0;
      }

      function loadLazyCssForTab(tabName) {
        if (isTabCssReady(tabName)) return Promise.resolve(true);
        if (typeof document === 'undefined' || !document.head) {
          _lazyCssReady.add(tabName);
          return Promise.resolve(true);
        }
        const urls = window.__LAZY_CSS_BUNDLES__[tabName];
        const jobs = urls.map((u) => {
          if (!u) return Promise.resolve(true);
          if (_lazyCssPromises.has(u)) return _lazyCssPromises.get(u);
          if (document.querySelector(`link[rel="stylesheet"][href="${u}"]`)) {
            const done = Promise.resolve(true);
            _lazyCssPromises.set(u, done);
            return done;
          }
          const p = new Promise((resolve) => {
            let settled = false;
            const finish = (ok) => {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              resolve(ok);
            };
            const timer = setTimeout(() => {
              console.warn('[LazyCSS] Stylesheet load timeout:', u);
              finish(false);
            }, 3500);
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = u;
            link.onload = () => finish(true);
            link.onerror = () => {
              console.warn('[LazyCSS] Failed to load stylesheet:', u);
              finish(false);
            };
            document.head.appendChild(link);
          });
          _lazyCssPromises.set(u, p);
          return p;
        });
        return Promise.all(jobs).then((results) => {
          _lazyCssReady.add(tabName);
          return results.every(Boolean);
        });
      }
      if (typeof window !== 'undefined') {
        window.loadLazyCssForTab = loadLazyCssForTab;
        window.isTabCssReady = isTabCssReady;
      }

      let _uiIconWarmupDone = false;
      function scheduleIdleUiIconWarmup() {
        if (_uiIconWarmupDone || typeof window === 'undefined' || typeof fetch !== 'function') return;
        if (typeof navigator !== 'undefined') {
          if (navigator.onLine === false) return;
          if (navigator.connection && navigator.connection.saveData) return;
        }
        _uiIconWarmupDone = true;
        const base = (window.__DATA_BASE_PATH__) || (typeof location !== 'undefined' && location.pathname && location.pathname.includes('/app/') ? '../' : '');
        const urls = [];
        if (typeof BERRY_DATA !== 'undefined' && Array.isArray(BERRY_DATA)) {
          BERRY_DATA.forEach((b) => {
            if (b && b.icon) urls.push(typeof window.resolveLocalAssetUrl === 'function' ? window.resolveLocalAssetUrl(b.icon) : b.icon);
          });
        }
        const ingStems = [
          'fancyapple', 'moomoomilk', 'greengrasssoybeans', 'honey', 'beansausage',
          'warmingginger', 'snoozytomato', 'fancyegg', 'pureoil', 'softpotato',
          'fieryherb', 'greengrasscorn', 'soothingcacao', 'rousingcoffee', 'glossyavocado',
          'tastymushroom', 'largeleek', 'plumppumpkin', 'slowpoketail', 'snackablenuts'
        ];
        ingStems.forEach((s) => urls.push(`${base}assets/ingredients/${s}.webp`));
        ['ribbon_lv1', 'ribbon_lv2', 'ribbon_lv3', 'ribbon_lv4'].forEach((r) => urls.push(`${base}assets/ribbons/${r}.webp`));
        ['all', 'berry', 'ingredient', 'skill'].forEach((s) => urls.push(`${base}assets/specialty/${s}.webp`));
        ['TW', 'CN', 'US'].forEach((f) => urls.push(`${base}assets/flags/${f}.webp`));
        urls.push(`${base}assets/star.webp`);

        const unique = Array.from(new Set(urls.filter(Boolean)));
        let cursor = 0;
        const pump = () => {
          if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
          const batch = unique.slice(cursor, cursor + 6);
          cursor += batch.length;
          if (batch.length === 0) return;
          Promise.all(batch.map((u) => fetch(u, { credentials: 'same-origin' }).catch(() => {}))).then(() => {
            if (cursor < unique.length) {
              if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(pump, { timeout: 2500 });
              else setTimeout(pump, 120);
            }
          });
        };
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(pump, { timeout: 4000 });
        else setTimeout(pump, 2000);
      }

      function scheduleIdleModulePreload() {
        if (typeof window === 'undefined' || typeof document === 'undefined' || !document.head) return;
        const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
        if (conn && conn.saveData) return;
        const jsMap = window.__LAZY_BUNDLES__ || null;
        const cssMap = window.__LAZY_CSS_BUNDLES__ || null;
        if (!jsMap && !cssMap) return;
        const emitPrefetch = (map, asType) => {
          if (!map) return;
          ['recipes', 'news', 'box', 'wiki'].forEach((tab) => {
            const urls = map[tab];
            if (!Array.isArray(urls)) return;
            urls.forEach((u) => {
              if (!u || document.querySelector(`link[rel="prefetch"][href="${u}"]`)) return;
              const link = document.createElement('link');
              link.rel = 'prefetch';
              link.as = asType;
              link.href = u;
              document.head.appendChild(link);
            });
          });
        };
        const prefetch = () => {
          emitPrefetch(cssMap, 'style');
          emitPrefetch(jsMap, 'script');
          scheduleIdleUiIconWarmup();
        };
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(prefetch, { timeout: 3500 });
        else setTimeout(prefetch, 1500);
      }

      function syncSpaHistoryRoute(hashPath, options) {
        const opts = options || {};
        if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.navigate === 'function') {
          if (opts.isInit) return;
          if (opts.fromRouter || (typeof window.HistoryRouter.isRestoring === 'function' && window.HistoryRouter.isRestoring())) {
            return;
          }
          if (typeof window.HistoryRouter.isInitialized === 'function' && window.HistoryRouter.isInitialized()) {
            window.HistoryRouter.navigate(hashPath);
            return;
          }
        }
        if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', hashPath);
        }
      }

      function switchMainTab(target, options) {
        if (typeof window !== 'undefined' && typeof window.cancelPullToRefresh === 'function') {
          try { window.cancelPullToRefresh(); } catch (e) {}
        }
        if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.cancelAll === 'function') {
          try { window.SubtabPager.cancelAll(); } catch (e) {}
        }
        if (target === 'pokedex') target = 'pokemon';
        if (!VALID_MAIN_TABS.includes(target)) target = 'pokemon';
        _activeMainTab = target;
        const needCss = !isTabCssReady(target);
        const needJs = !isTabModuleReady(target);
        if (needCss || needJs) {
          Promise.all([loadLazyCssForTab(target), ensureTabModules(target)])
            .catch(() => {})
            .then(() => {
              if (_activeMainTab === target) {
                switchMainTab(target, { fromRouter: true });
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
        [panelPokemon, panelRecipes, panelWiki, panelBox, panelNews].forEach(p => {
          if (!p || !p.style) return;
          if (typeof p.style.setProperty === 'function') p.style.setProperty('display', 'none', 'important');
          else p.style.display = 'none';
        });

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

        // 隱藏非當前分頁的側邊欄 DOM（Mobile H5 懸浮按鈕皆已直接綁定在各自頁面內，無需全域強制 display:none）
        if (target !== 'recipes') {
          if (!isMobileH5 && recipeBookmarkHandle) recipeBookmarkHandle.style.display = 'none';
          if (recipeSidebar) recipeSidebar.style.display = 'none';
          if (recipeBackdrop) recipeBackdrop.classList.remove('active');
        }

        if (target !== 'pokemon') {
          if (isMobileH5) document.body.classList.remove('pokemon-active');
          if (!isMobileH5 && bookmarkHandle) bookmarkHandle.style.display = 'none';
          if (filterSidebar) filterSidebar.style.display = 'none';
          if (backdrop) backdrop.classList.remove('active');
        }

        if (target !== 'box') {
          if (document.body) document.body.classList.remove('box-active');
          if (document.body) document.body.classList.remove('box-lab-active');
          if (panelBox) panelBox.classList.remove('box-lab-active');
          if (!isMobileH5 && boxBookmarkHandle) boxBookmarkHandle.style.display = 'none';
          if (boxSidebar) boxSidebar.style.display = 'none';
          if (boxBackdrop) boxBackdrop.classList.remove('active');
          if (!isMobileH5) {
            const boxFab = document.getElementById('box-fab-container');
            if (boxFab && boxFab.style) {
              boxFab.style.display = 'none';
              if (typeof boxFab.style.setProperty === 'function') boxFab.style.setProperty('display', 'none', 'important');
            }
          }
        }

        if (target !== 'wiki') {
          document.body.classList.remove('ladder-active');
          document.body.classList.remove('ing-ladder-active');
          document.body.classList.remove('skill-ladder-active');
          document.body.classList.remove('values-active');
          if (!isMobileH5) {
            const curLadderHandle = document.getElementById('ladder-sidebar-bookmark-handle');
            if (curLadderHandle && curLadderHandle.style) {
              curLadderHandle.style.display = 'none';
              if (typeof curLadderHandle.style.setProperty === 'function') curLadderHandle.style.setProperty('display', 'none', 'important');
            }
          }
          if (ladderSidebar && ladderSidebar.style) {
            ladderSidebar.style.display = 'none';
            if (typeof ladderSidebar.style.setProperty === 'function') ladderSidebar.style.setProperty('display', 'none', 'important');
          }
          if (ladderBackdrop) ladderBackdrop.classList.remove('active');
          if (!isMobileH5) {
            const curSkillLadderHandle = document.getElementById('skill-ladder-sidebar-bookmark-handle');
            if (curSkillLadderHandle && curSkillLadderHandle.style) {
              curSkillLadderHandle.style.display = 'none';
              if (typeof curSkillLadderHandle.style.setProperty === 'function') curSkillLadderHandle.style.setProperty('display', 'none', 'important');
            }
          }
          const skillLadderSidebar = document.getElementById('skill-ladder-filter-sidebar');
          if (skillLadderSidebar && skillLadderSidebar.style) {
            skillLadderSidebar.style.display = 'none';
            if (typeof skillLadderSidebar.style.setProperty === 'function') skillLadderSidebar.style.setProperty('display', 'none', 'important');
          }
          const skillLadderBackdrop = document.getElementById('skill-ladder-sidebar-backdrop');
          if (skillLadderBackdrop) skillLadderBackdrop.classList.remove('active');
          if (!isMobileH5) {
            const curLadderRecipeFab = document.getElementById('ladder-recipe-highlight-fab');
            if (curLadderRecipeFab && curLadderRecipeFab.style) {
              curLadderRecipeFab.style.display = 'none';
              if (typeof curLadderRecipeFab.style.setProperty === 'function') curLadderRecipeFab.style.setProperty('display', 'none', 'important');
            }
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
          if (panelNews.style && typeof panelNews.style.removeProperty === 'function') panelNews.style.removeProperty('display');
          panelNews.style.display = 'block';
          if (typeof window.hydrateAppShells === 'function' && !document.getElementById('news-list-container')) {
            try { window.hydrateAppShells(); } catch (e) {}
          }
          if (window.NewsApp && typeof window.NewsApp.render === 'function') {
            try { window.NewsApp.render(); } catch (e) {}
          } else if (needJs) {
            const listEl = document.getElementById('news-list-container');
            if (listEl && !listEl.children.length) {
              listEl.innerHTML = `<div class="app-loading-view"><div class="app-loading-spinner"></div><div class="app-loading-text">${window.I18N?.t?.('news.loading') ?? '載入最新公告中...'}</div></div>`;
            }
          }
          if ((!panelNews.dataset || panelNews.dataset.newsPrewarmed !== '1') && window.SubtabPager && typeof window.SubtabPager.prewarmVisible === 'function') {
            if (panelNews.dataset) panelNews.dataset.newsPrewarmed = '1';
            try { window.SubtabPager.prewarmVisible(35); } catch (e) {}
          }
          syncSpaHistoryRoute('#news', options);
        } else if (target === 'box' && panelBox && tabBox) {
          if (isMobileH5 && document.body) document.body.classList.add('box-active');
          tabBox.classList.add('active');
          if (panelBox.style && typeof panelBox.style.removeProperty === 'function') panelBox.style.removeProperty('display');
          panelBox.style.display = 'block';
          if (window.CloudSync && typeof window.CloudSync.updateBoxAuthOverlay === 'function') {
            window.CloudSync.updateBoxAuthOverlay(true);
          }
          let boxSubtab = 'list';
          try {
            const storage = getStorage();
            const curHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash.replace(/^#\/?/, '') : '';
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
            try { window.switchBoxSubtab(boxSubtab, { fromPager: true }); } catch (e) {}
          } else if (window.PokemonBoxApp && typeof window.PokemonBoxApp.renderBox === 'function') {
            try { window.PokemonBoxApp.renderBox(); } catch (e) {}
          }
          if ((!panelBox.dataset || panelBox.dataset.boxPrewarmed !== '1') && window.SubtabPager && typeof window.SubtabPager.prewarmVisible === 'function') {
            if (panelBox.dataset) panelBox.dataset.boxPrewarmed = '1';
            try { window.SubtabPager.prewarmVisible(35); } catch (e) {}
          }
          // 個人倉庫資料：每次切換查看時都在背景抓取最新雲端清單，並交由 diff 判斷有變更才增量更新 DOM
          if (window.CloudSync && typeof window.CloudSync.isLoggedIn === 'function' && window.CloudSync.isLoggedIn()) {
            if (typeof window.CloudSync.refreshBoxOnView === 'function') {
              try { window.CloudSync.refreshBoxOnView(); } catch (e) {}
            } else if (typeof window.CloudSync.syncNow === 'function') {
              const curBox = (window.PokemonBoxApp && typeof window.PokemonBoxApp.getUserBox === 'function') ? window.PokemonBoxApp.getUserBox() : null;
              if (!Array.isArray(curBox) || curBox.length === 0) {
                try { window.CloudSync.syncNow(false); } catch (e) {}
              }
            }
          }
          syncSpaHistoryRoute(boxSubtab === 'list' ? '#box' : `#box/${boxSubtab}`, options);
        } else if (target === 'wiki' && panelWiki && tabWiki) {
          tabWiki.classList.add('active');
          if (panelWiki.style && typeof panelWiki.style.removeProperty === 'function') panelWiki.style.removeProperty('display');
          panelWiki.style.display = 'block';
          const wikiWasInit = !!(panelWiki.dataset && panelWiki.dataset.wikiInitDone === '1' && document.getElementById('wiki-subpanel-skills'));
          if (!wikiWasInit && window.WikiDB && typeof window.WikiDB.init === 'function') {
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
          const curWikiSub = (window.WikiDB && typeof window.WikiDB.getCurrentSubTab === 'function') ? window.WikiDB.getCurrentSubTab() : null;
          if (window.WikiDB && typeof window.WikiDB.switchSubTab === 'function' && curWikiSub !== wikiSubTab) {
            try { window.WikiDB.switchSubTab(wikiSubTab, { fromPager: true }); } catch (e) {}
          }
          if (!wikiWasInit && window.SubtabPager && typeof window.SubtabPager.prewarmVisible === 'function') {
            try { window.SubtabPager.prewarmVisible(35); } catch (e) {}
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

          syncSpaHistoryRoute(wikiSubTab === 'skills' ? '#wiki' : `#wiki/${wikiSubTab}`, options);
        } else if (target === 'recipes' && panelRecipes && tabRecipes) {
          tabRecipes.classList.add('active');
          if (panelRecipes.style && typeof panelRecipes.style.removeProperty === 'function') panelRecipes.style.removeProperty('display');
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
          syncSpaHistoryRoute('#recipes', options);
        } else {
          if (isMobileH5) document.body.classList.add('pokemon-active');
          tabPokemon.classList.add('active');
          if (panelPokemon.style && typeof panelPokemon.style.removeProperty === 'function') panelPokemon.style.removeProperty('display');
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
          const curDexLang = (window.I18N && typeof window.I18N.getLanguage === 'function' ? window.I18N.getLanguage() : '') || '';
          if (window.PokemonApp && typeof window.PokemonApp.render === 'function' && (!panelPokemon.dataset || panelPokemon.dataset.lastTabSig !== curDexLang)) {
            try { window.PokemonApp.render(); } catch (e) {}
            if (panelPokemon.dataset) panelPokemon.dataset.lastTabSig = curDexLang;
          }
          syncSpaHistoryRoute('#pokemon', options);
        }

        if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.syncAllFragments === 'function') {
          try { window.SubtabPager.syncAllFragments(); } catch (e) {}
        }
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            scrollActiveSubnavIntoView();
            if (window.SubtabPager) {
              if (typeof window.SubtabPager.syncAllFragments === 'function') {
                try { window.SubtabPager.syncAllFragments(); } catch (e) {}
              }
              if (typeof window.SubtabPager.syncAll === 'function') {
                try { window.SubtabPager.syncAll(false); } catch (e) {}
              }
            }
          });
        } else {
          scrollActiveSubnavIntoView();
          if (typeof window !== 'undefined' && window.SubtabPager && typeof window.SubtabPager.syncAll === 'function') {
            try { window.SubtabPager.syncAll(false); } catch (e) {}
          }
        }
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
        const clean = (raw || '').replace(/^#\/?/, '').split('?')[0];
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

      // 監聽網址 hash 變更 (SPA 路由，HistoryRouter 啟用時由其統一接管)
      window.addEventListener('hashchange', () => {
        if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.isInitialized === 'function' && window.HistoryRouter.isInitialized()) {
          return;
        }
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

      // 行動版冷啟動（App 被殺進程重開，sessionStorage 已清空）：一律重置導航堆疊並回到預設圖鑑分頁
      let isMobileColdStart = false;
      try {
        const isH5Boot = !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
        if (isH5Boot && typeof sessionStorage !== 'undefined') {
          if (!sessionStorage.getItem('pksleep_app_session_active')) {
            isMobileColdStart = true;
            sessionStorage.setItem('pksleep_app_session_active', '1');
          }
        }
      } catch (e) {}

      // 依網址 hash 或 localStorage 載入預設 tab 與子 tab（冷啟動時一律歸零至圖鑑首頁）
      const initialParsed = isMobileColdStart ? { main: '', sub: '' } : parseSpaHash(window.location.hash);
      let mainFromHash = initialParsed.main;
      if (mainFromHash === 'pokedex') mainFromHash = 'pokemon';
      const subFromHash = initialParsed.sub;

      let savedMainTab = null;
      if (!isMobileColdStart) {
        try {
          const storage = getStorage();
          if (storage) savedMainTab = storage.getItem(STORAGE_KEY_MAIN_TAB);
        } catch (e) {}
      }

      const initialTab = isMobileColdStart
        ? 'pokemon'
        : ((VALID_MAIN_TABS.includes(mainFromHash) ? mainFromHash : null)
          || (VALID_MAIN_TABS.includes(savedMainTab) ? savedMainTab : null)
          || 'pokemon');

      const storage = getStorage();
      if (storage) {
        if (isMobileColdStart) {
          try {
            storage.setItem(STORAGE_KEY_MAIN_TAB, 'pokemon');
            storage.setItem('pksleep_active_wiki_subtab', 'ingredients');
            storage.setItem('pksleep_active_box_subtab', 'list');
            storage.setItem('pksleep_box_subtab', 'list');
          } catch (e) {}
        } else if (initialTab === 'wiki' && subFromHash && VALID_WIKI_SUBTABS.includes(subFromHash)) {
          try { storage.setItem('pksleep_active_wiki_subtab', subFromHash); } catch (e) {}
        } else if (initialTab === 'box' && subFromHash && VALID_BOX_SUBTABS.includes(subFromHash)) {
          try { storage.setItem('pksleep_active_box_subtab', subFromHash); } catch (e) {}
        }
      }

      let initialRoute = `#${initialTab}`;
      if (isMobileColdStart && typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
        try { window.history.replaceState(null, '', '#pokemon'); } catch (e) {}
      }
      if (initialTab === 'wiki') {
        const initWikiSub = (subFromHash && VALID_WIKI_SUBTABS.includes(subFromHash))
          ? subFromHash
          : (storage && VALID_WIKI_SUBTABS.includes(storage.getItem('pksleep_active_wiki_subtab')) ? storage.getItem('pksleep_active_wiki_subtab') : 'skills');
        initialRoute = initWikiSub === 'skills' ? '#wiki' : `#wiki/${initWikiSub}`;
      } else if (initialTab === 'box') {
        const initBoxSub = (subFromHash && VALID_BOX_SUBTABS.includes(subFromHash))
          ? subFromHash
          : (storage && (storage.getItem('pksleep_active_box_subtab') === 'lab' || storage.getItem('pksleep_box_subtab') === 'lab') ? 'lab' : 'list');
        initialRoute = initBoxSub === 'list' ? '#box' : `#box/${initBoxSub}`;
      }

      if (typeof window !== 'undefined' && window.HistoryRouter && typeof window.HistoryRouter.init === 'function') {
        window.HistoryRouter.init({
          initialRoute,
          onNavigate: (parsed) => {
            if (!parsed || !VALID_MAIN_TABS.includes(parsed.tab)) return;
            const st = getStorage();
            if (st) {
              if (parsed.tab === 'wiki' && parsed.sub && VALID_WIKI_SUBTABS.includes(parsed.sub)) {
                try { st.setItem('pksleep_active_wiki_subtab', parsed.sub); } catch (e) {}
              } else if (parsed.tab === 'box' && parsed.sub && VALID_BOX_SUBTABS.includes(parsed.sub)) {
                try { st.setItem('pksleep_active_box_subtab', parsed.sub); } catch (e) {}
              }
            }
            if (parsed.tab === _activeMainTab) {
              if (parsed.tab === 'wiki' && window.WikiDB && typeof window.WikiDB.switchSubTab === 'function') {
                window.WikiDB.switchSubTab(parsed.sub || 'skills');
                return;
              }
              if (parsed.tab === 'box' && typeof window.switchBoxSubtab === 'function') {
                window.switchBoxSubtab(parsed.sub || 'list');
                return;
              }
            }
            switchMainTab(parsed.tab, { fromRouter: true });
          }
        });
      }

      switchMainTab(initialTab, { isInit: true });
      scheduleIdleModulePreload();
    }

    initSpaTabs();

    const types = ['ALL', '一般', '格鬥', '飛行', '毒', '地面', '岩石', '蟲', '幽靈', '鋼', '火', '水', '草', '電', '超能力', '冰', '龍', '惡', '妖精'];
    const specialties = ['樹果', '食材', '技能'];
    let uniqueIngredients = [];
    let baseSkillCounts = {};

