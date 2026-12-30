    function initBackToTop() {
      const isH5App = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
      let btn = document.getElementById('back-to-top-btn');
      if (isH5App) {
        if (btn) {
          btn.classList.remove('visible');
          if (btn.style) btn.style.display = 'none';
        }
        const noop = function () {};
        window.updateBackToTopVisibility = noop;
        PokemonApp.updateBackToTopVisibility = noop;
        return;
      }
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'back-to-top-btn';
        btn.className = 'back-to-top-btn';
        btn.setAttribute('aria-label', window.I18N ? window.I18N.t('common.back_to_top', '回到頂部') : '回到頂部');
        btn.setAttribute('title', window.I18N ? window.I18N.t('common.back_to_top', '回到頂部') : '回到頂部');
        btn.setAttribute('data-i18n-title', 'common.back_to_top');
        btn.setAttribute('data-i18n-aria', 'common.back_to_top');
        btn.innerHTML = `
          <svg class="back-to-top-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 19V5"></path>
            <polyline points="5 12 12 5 19 12"></polyline>
          </svg>
        `;
        document.body.appendChild(btn);
      }

      function isElVisible(el) {
        if (!el || !el.style) return false;
        if (el.style.display === 'none') return false;
        if (el.classList && el.classList.contains('vp-pane-offscreen')) return false;
        return true;
      }

      function canScrollVert(el) {
        if (!el || el.scrollHeight <= el.clientHeight + 4) return false;
        if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
          try {
            const ov = window.getComputedStyle(el).overflowY;
            if (ov === 'hidden' || ov === 'clip') return false;
          } catch (e) {}
        }
        return true;
      }

      function getActiveFragmentScroller() {
        const panelWiki = document.getElementById('panel-wiki');
        if (isElVisible(panelWiki)) {
          const sub = panelWiki.querySelector ? panelWiki.querySelector('.wiki-subpanel.active:not(.vp-pane-offscreen)') : null;
          if (sub) {
            if (canScrollVert(sub)) return sub;
            const inner = sub.querySelector ? sub.querySelector('#wiki-ingredient-ladder-coordinate, #wiki-skill-ladder-coordinate, .wiki-coordinate-ladder-wrapper') : null;
            if (inner && canScrollVert(inner)) return inner;
          }
          return null;
        }
        const panelBox = document.getElementById('panel-box');
        if (isElVisible(panelBox)) {
          if (panelBox.classList && panelBox.classList.contains('box-lab-active')) {
            const labSubs = panelBox.querySelectorAll ? panelBox.querySelectorAll('.appraisal-lab-seamless-view[data-edit-mode="0"] > .lab-subpanel') : [];
            for (let i = 0; i < labSubs.length; i++) {
              if (isElVisible(labSubs[i]) && canScrollVert(labSubs[i])) return labSubs[i];
            }
            const labHost = document.getElementById('box-subpanel-lab');
            if (labHost && canScrollVert(labHost)) return labHost;
            return null;
          }
          const listHost = document.getElementById('box-subpanel-list');
          if (listHost) {
            if (canScrollVert(listHost)) return listHost;
            const innerLists = listHost.querySelectorAll ? listHost.querySelectorAll('.table-container, .box-cards-grid, .box-grid') : [];
            for (let i = 0; i < innerLists.length; i++) {
              if (canScrollVert(innerLists[i])) return innerLists[i];
            }
          }
          return null;
        }
        const panelNews = document.getElementById('panel-news');
        if (isElVisible(panelNews)) {
          const panes = panelNews.querySelectorAll ? panelNews.querySelectorAll('.news-list-grid') : [];
          for (let i = 0; i < panes.length; i++) {
            const p = panes[i];
            if (isElVisible(p) && canScrollVert(p)) return p;
          }
          return null;
        }
        return null;
      }

      function updateBackToTopVisibility() {
        if (!btn) return;
        const fragScroller = getActiveFragmentScroller();
        const winScrollY = window.pageYOffset || (document.documentElement ? document.documentElement.scrollTop : 0) || (document.body ? document.body.scrollTop : 0) || 0;
        const scrollY = fragScroller ? (fragScroller.scrollTop || 0) : winScrollY;
        if (scrollY <= 280) {
          if (btn.classList.contains('visible')) {
            btn.classList.remove('visible');
          }
          return;
        }

        // 所有佈局讀取先集中執行，避免讀寫交錯觸發 Forced Reflow
        const docHeight = fragScroller
          ? (fragScroller.scrollHeight || 0)
          : Math.max(
              document.body ? document.body.scrollHeight : 0,
              document.documentElement ? document.documentElement.scrollHeight : 0,
              document.body ? document.body.offsetHeight : 0,
              document.documentElement ? document.documentElement.offsetHeight : 0
            );
        const winHeight = fragScroller
          ? (fragScroller.clientHeight || 0)
          : (window.innerHeight || (document.documentElement ? document.documentElement.clientHeight : 0) || 0);
        const isLongContent = docHeight > winHeight + 150;

        let hasFilterFab = false;
        const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app');
        if (isMobileH5) {
          const f1 = document.getElementById('sidebar-bookmark-handle');
          const f2 = document.getElementById('recipe-sidebar-bookmark-handle');
          const f3 = document.getElementById('ladder-sidebar-bookmark-handle');
          const f4 = document.getElementById('box-sidebar-bookmark-handle');
          const f5 = document.getElementById('skill-ladder-sidebar-bookmark-handle');
          const fabs = [f1, f2, f3, f4, f5];
          for (let i = 0; i < fabs.length; i++) {
            const el = fabs[i];
            if (!el || el.style.display === 'none') continue;
            if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
              try {
                const s = window.getComputedStyle(el);
                if (s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0') {
                  hasFilterFab = true;
                  break;
                }
              } catch (e) {
                hasFilterFab = true;
                break;
              }
            } else {
              hasFilterFab = true;
              break;
            }
          }
        }

        // 所有 DOM 寫入集中執行
        if (isLongContent) {
          btn.classList.add('visible');
        } else {
          btn.classList.remove('visible');
        }
        if (isMobileH5) {
          btn.classList.toggle('has-filter-fab', hasFilterFab);
        }
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const fragScroller = getActiveFragmentScroller();
        if (fragScroller) {
          try {
            if (typeof fragScroller.scrollTo === 'function') fragScroller.scrollTo({ top: 0, behavior: 'smooth' });
            else fragScroller.scrollTop = 0;
          } catch (err) {
            fragScroller.scrollTop = 0;
          }
        }
        try {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
          window.scrollTo(0, 0);
        }
        if (document.documentElement) {
          try { document.documentElement.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
        }
        if (document.body) {
          try { document.body.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
        }
      });

      let backToTopRafId = null;
      function requestUpdateBackToTopVisibility() {
        if (backToTopRafId) return;
        backToTopRafId = (typeof requestAnimationFrame === 'function')
          ? requestAnimationFrame(() => {
              backToTopRafId = null;
              updateBackToTopVisibility();
            })
          : setTimeout(() => {
              backToTopRafId = null;
              updateBackToTopVisibility();
            }, 16);
      }

      window.addEventListener('scroll', requestUpdateBackToTopVisibility, { passive: true });
      document.addEventListener('scroll', requestUpdateBackToTopVisibility, { passive: true, capture: true });
      window.addEventListener('resize', requestUpdateBackToTopVisibility, { passive: true });

      window.updateBackToTopVisibility = updateBackToTopVisibility;
      PokemonApp.updateBackToTopVisibility = updateBackToTopVisibility;
      updateBackToTopVisibility();
    }

    // 原生 App 風格下拉刷新指示器 (Native App Pull-to-Refresh Controller)
    function initPullToRefresh() {
      if (typeof document === 'undefined') return;
      let ptrEl = document.getElementById('pull-to-refresh-indicator');
      if (!ptrEl) {
        ptrEl = document.createElement('div');
        ptrEl.id = 'pull-to-refresh-indicator';
        ptrEl.className = 'ptr-indicator';
        ptrEl.setAttribute('aria-hidden', 'true');
        ptrEl.innerHTML = `
          <div class="ptr-inner">
            <svg class="ptr-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21.5 2v6h-6"></path>
              <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
            </svg>
          </div>
        `;
        if (document.body) {
          document.body.appendChild(ptrEl);
        }
      }

      let touchStartY = 0;
      let touchStartX = 0;
      let pullOriginY = 0;
      let ptrTouchId = null;
      let isTracking = false;
      let hasEngagedPtr = false;
      let isRefreshing = false;
      let currentPull = 0;
      let activeTouchTarget = null;
      const PULL_THRESHOLD = 64;
      const MAX_PULL = PULL_THRESHOLD;
      const DEADZONE_Y = 12;
      const DEADZONE_PULL = Math.pow(DEADZONE_Y, 0.8) * 1.8;
      const MAX_DELTA_Y = Math.pow(MAX_PULL / 1.8, 1.25);

      function isTargetVisible(el) {
        if (!el) return false;
        if (el.offsetParent === null) {
          if (typeof window.getComputedStyle === 'function') {
            const s = window.getComputedStyle(el);
            if (s && s.position === 'fixed' && s.display !== 'none') {
              // position: fixed element may have offsetParent === null while visible
            } else {
              return false;
            }
          } else {
            return false;
          }
        }
        let curr = el;
        while (curr && curr !== document.body && curr !== document.documentElement) {
          if (curr.style && curr.style.display === 'none') return false;
          if (typeof window.getComputedStyle === 'function') {
            const s = window.getComputedStyle(curr);
            if (s && s.display === 'none') return false;
          }
          curr = curr.parentElement;
        }
        return true;
      }

      let lastScrollTime = 0;
      let ptrMoveAttached = false;

      function attachPtrTouchMove() {
        if (ptrMoveAttached || typeof document.addEventListener !== 'function') return;
        document.addEventListener('touchmove', onPtrTouchMove, { passive: false });
        ptrMoveAttached = true;
      }

      function detachPtrTouchMove() {
        if (!ptrMoveAttached || typeof document.removeEventListener !== 'function') return;
        document.removeEventListener('touchmove', onPtrTouchMove, { passive: false });
        ptrMoveAttached = false;
      }

      function cancelPullToRefresh() {
        const hadPull = currentPull > 0;
        isTracking = false;
        hasEngagedPtr = false;
        ptrTouchId = null;
        activeTouchTarget = null;
        currentPull = 0;
        detachPtrTouchMove();
        if (hadPull && ptrEl) {
          ptrEl.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
          if (ptrIcon) ptrIcon.style.transition = 'transform 0.2s ease';
        }
        updatePtrUI(0);
      }
      PokemonApp.cancelPullToRefresh = cancelPullToRefresh;
      window.cancelPullToRefresh = cancelPullToRefresh;

      if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
        document.addEventListener('scroll', () => {
          lastScrollTime = Date.now();
          if (isTracking) {
            cancelPullToRefresh();
          }
        }, { capture: true, passive: true });
      }

      const PTR_EXCLUDE_SELECTORS =
        '.sidebar-bookmark-handle, .sidebar-fab-btn, .box-fab-container, .box-fab-btn, ' +
        '.bottom-dock, .mobile-bottom-dock, .bottom-dock-nav, .dock-item, ' +
        '.app-header, .mobile-app-header, ' +
        '#pokedex-detail-modal, .pokedex-modal-backdrop, .pokedex-modal-dialog, .pokedex-modal-body, ' +
        '.pokemon-filter-sidebar, .recipe-filter-sidebar, .box-filter-sidebar, .ladder-fixed-sidebar, ' +
        '.sidebar-backdrop, .modal-overlay, .subskill-sheet-modal, .appraisal-modal-overlay, .appraisal-modal-backdrop, ' +
        '#settings-modal, #box-edit-modal, #box-delete-confirm-modal, #ladder-recipe-modal, #box-guide-lightbox-modal, .box-guide-lightbox-backdrop, ' +
        '#wiki-ingredient-ranking-modal, #wiki-skill-ranking-modal, #wiki-item-detail-modal, #lab-picker-modal, #lab-recipe-picker-modal, ' +
        '.box-subnav-bar, .box-subnav-item, #panel-box .controls-container, .controls-container, .mobile-controls-container, .box-top-banner, ' +
        '#box-dropzone, .box-dropzone, #box-screenshot-guide-card, .search-filter-row, ' +
        '.box-auth-overlay, #box-scanner-status, #box-toast-container';

      function getActiveScrollTop(target) {
        const winScroll = window.pageYOffset || (document.documentElement ? document.documentElement.scrollTop : 0) || (document.body ? document.body.scrollTop : 0) || 0;
        if (winScroll > 0) return winScroll;

        // 1. 深度搜尋 touch target 的所有祖先元素，只要任何容器有滾動即視為未在頂部
        const rawTarget = target;
        const targetEl = (rawTarget && rawTarget.nodeType === 3) ? rawTarget.parentElement : rawTarget;
        if (targetEl && targetEl.nodeType === 1) {
          let curr = targetEl;
          while (curr && curr !== document.body && curr !== document.documentElement) {
            if (curr.scrollTop && curr.scrollTop > 0) {
              return curr.scrollTop;
            }
            curr = curr.parentElement;
          }
        }

        const labEl = typeof document !== 'undefined' && document.getElementById ? document.getElementById('box-subpanel-lab') : null;
        if (labEl && labEl.scrollTop && labEl.scrollTop > 0 && (!labEl.style || labEl.style.display !== 'none') && (!labEl.classList || !labEl.classList.contains('vp-pane-offscreen'))) {
          return labEl.scrollTop;
        }

        return 0;
      }

      const ptrIcon = ptrEl ? ptrEl.querySelector('.ptr-icon') : null;
      let ptrRafId = null;
      let pendingPtrDist = 0;

      function applyPtrUI(dist) {
        if (!ptrEl) return;
        if (dist <= 0) {
          ptrEl.style.transform = 'translate(-50%, -64px)';
          ptrEl.style.opacity = '0';
          ptrEl.classList.remove('ptr-active');
          ptrEl.classList.remove('ptr-ready');
          if (ptrIcon) ptrIcon.style.transform = 'rotate(0deg)';
          return;
        }

        ptrEl.classList.add('ptr-active');
        const progress = Math.min(1, dist / MAX_PULL);
        if (dist >= MAX_PULL) {
          ptrEl.classList.add('ptr-ready');
        } else {
          ptrEl.classList.remove('ptr-ready');
        }
        ptrEl.style.opacity = `${Math.min(1, progress * 1.3)}`;
        ptrEl.style.transform = `translate(-50%, ${(-64 + progress * (MAX_PULL + 20)).toFixed(2)}px) scale(${(0.72 + progress * 0.28).toFixed(3)})`;
        if (ptrIcon) {
          ptrIcon.style.transform = `rotate(${Math.round(progress * 360)}deg)`;
        }
      }

      function updatePtrUI(dist) {
        pendingPtrDist = dist;
        if (dist <= 0) {
          if (ptrRafId !== null && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(ptrRafId);
            ptrRafId = null;
          }
          applyPtrUI(0);
          return;
        }
        if (ptrRafId !== null) return;
        if (typeof requestAnimationFrame === 'function') {
          ptrRafId = requestAnimationFrame(() => {
            ptrRafId = null;
            applyPtrUI(pendingPtrDist);
          });
        } else {
          applyPtrUI(pendingPtrDist);
        }
      }

      function isModalOrDrawerActive() {
        if (typeof document === 'undefined') return false;
        if (document.body && document.body.classList) {
          if (
            document.body.classList.contains('overlay-open') ||
            document.body.classList.contains('modal-open') ||
            document.body.classList.contains('pokedex-modal-open') ||
            document.body.classList.contains('ing-rank-modal-open') ||
            document.body.classList.contains('skill-ranking-modal-open')
          ) {
            return true;
          }
        }
        if (typeof window.isAnyOverlayOpen === 'function' && window.isAnyOverlayOpen()) return true;
        const pokedexModal = document.getElementById('pokedex-detail-modal');
        if (pokedexModal && (pokedexModal.style.display === 'flex' || pokedexModal.style.display === 'block')) {
          return true;
        }
        if (document.querySelector('#pokemon-filter-sidebar:not(.collapsed), #recipe-filter-sidebar:not(.collapsed), #ladder-filter-sidebar:not(.collapsed), .ladder-fixed-sidebar:not(.collapsed)')) return true;
        return false;
      }

      document.addEventListener('touchstart', (e) => {
        if (isRefreshing || !e.touches || !e.touches[0]) return;
        if (e.touches.length > 1) {
          if (isTracking) cancelPullToRefresh();
          return;
        }
        const rawTarget = e.target;
        const target = (rawTarget && rawTarget.nodeType === 3) ? rawTarget.parentElement : rawTarget;

        if (isModalOrDrawerActive()) {
          cancelPullToRefresh();
          touchStartY = e.touches[0].clientY;
          touchStartX = e.touches[0].clientX;
          return;
        }
        // 嚴格判定：若剛發生容器滾動 (< 180ms 慣性期) 或未在最頂部，拒絕啟動下拉刷新
        if ((Date.now() - lastScrollTime) < 180 || getActiveScrollTop(target) > 0) {
          cancelPullToRefresh();
          return;
        }

        // 避免在開啟的側邊欄、彈窗、懸浮按鈕或導覽列內誤觸發全頁下拉刷新
        if (target && target.closest && target.closest(PTR_EXCLUDE_SELECTORS)) {
          cancelPullToRefresh();
          return;
        }

        isTracking = true;
        hasEngagedPtr = false;
        ptrTouchId = typeof e.touches[0].identifier === 'number' ? e.touches[0].identifier : null;
        activeTouchTarget = target;
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        pullOriginY = touchStartY;
        currentPull = 0;
        updatePtrUI(0);
        if (ptrEl) {
          ptrEl.classList.remove('ptr-refreshing');
          ptrEl.classList.remove('ptr-ready');
          ptrEl.style.transition = 'none';
          if (ptrIcon) ptrIcon.style.transition = 'none';
        }
        attachPtrTouchMove();
      }, { passive: true });

      function onPtrTouchMove(e) {
        if (!isTracking || isRefreshing || !e.touches || !e.touches[0]) return;
        if (e.touches.length !== 1) {
          cancelPullToRefresh();
          return;
        }
        if (ptrTouchId !== null && typeof e.touches[0].identifier === 'number' && e.touches[0].identifier !== ptrTouchId) {
          cancelPullToRefresh();
          return;
        }
        const rawTargetEl = e.target;
        const targetEl = (rawTargetEl && rawTargetEl.nodeType === 3) ? rawTargetEl.parentElement : rawTargetEl;
        if (targetEl && targetEl.closest && targetEl.closest(PTR_EXCLUDE_SELECTORS)) {
          cancelPullToRefresh();
          return;
        }
        if (isModalOrDrawerActive()) {
          cancelPullToRefresh();
          const t = targetEl;
          const scrollable = t && t.closest ? t.closest('.sidebar-scrollable-content, .pokedex-modal-body, .box-modal-body, .settings-modal-body, .ladder-recipe-modal-body, .appraisal-modal-body, .appraisal-modal-sheet-body, .box-guide-lightbox-dialog, .ing-rank-body, .wiki-item-modal-body, .lab-picker-list, .lab-recipe-picker-list') : null;
          if (!scrollable || scrollable.scrollTop <= 0) {
            if (e.touches[0].clientY > touchStartY && e.cancelable) {
              e.preventDefault();
            }
          }
          return;
        }

        // 任何時刻只要發生內部滾動或離開最頂部，立即斷開下拉刷新追蹤
        if ((Date.now() - lastScrollTime) < 180 || getActiveScrollTop(targetEl) > 0) {
          cancelPullToRefresh();
          return;
        }

        const currentY = e.touches[0].clientY;
        const currentX = e.touches[0].clientX;
        const deltaY = currentY - touchStartY;
        const deltaX = currentX - touchStartX;

        // 尚未展開刷新圖示前：任何向上滑動或橫向左右滑動立即永久終止本次追蹤，防止上滑反轉誤觸
        if (!hasEngagedPtr) {
          if (deltaY < 0 || Math.abs(deltaX) > deltaY) {
            cancelPullToRefresh();
            return;
          }
          if (deltaY < DEADZONE_Y) {
            if (currentPull > 0) {
              currentPull = 0;
              updatePtrUI(0);
            }
            return;
          }
          hasEngagedPtr = true;
          pullOriginY = touchStartY;
        } else if (deltaY < -4) {
          // 展開後若大幅上滑超過起點，完全收起並永久終止本次追蹤
          cancelPullToRefresh();
          return;
        }

        // 若下拉超過物理底限，同步下移原點，讓用戶折返上滑時立刻按距離倒退收起圖示並解除觸發
        if (currentY - pullOriginY > MAX_DELTA_Y) {
          pullOriginY = currentY - MAX_DELTA_Y;
        }
        const effectiveDeltaY = currentY - pullOriginY;

        if (effectiveDeltaY <= 0) {
          currentPull = 0;
          updatePtrUI(0);
          return;
        }
        if (effectiveDeltaY < DEADZONE_Y) {
          currentPull = (effectiveDeltaY / DEADZONE_Y) * DEADZONE_PULL;
        } else {
          currentPull = Math.min(MAX_PULL, Math.pow(effectiveDeltaY, 0.8) * 1.8);
        }
        if (currentPull > 0 && e.cancelable) {
          e.preventDefault();
        }
        updatePtrUI(currentPull);
      }

      document.addEventListener('touchcancel', () => {
        cancelPullToRefresh();
      }, { passive: true });

      document.addEventListener('touchend', (e) => {
        if (!isTracking || isRefreshing) return;
        if (ptrTouchId !== null && e && e.changedTouches && e.changedTouches.length > 0) {
          let matched = false;
          for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i] && e.changedTouches[i].identifier === ptrTouchId) { matched = true; break; }
          }
          if (!matched) return;
        } else if (e && e.touches && e.touches.length > 0) {
          return;
        }
        isTracking = false;
        hasEngagedPtr = false;
        ptrTouchId = null;

        if (isModalOrDrawerActive() || !isTargetVisible(activeTouchTarget)) {
          cancelPullToRefresh();
          return;
        }

        // 嚴格要求下拉完全到底 (currentPull >= MAX_PULL) 鬆開時才觸發刷新，減少誤觸
        if (currentPull >= MAX_PULL) {
          isRefreshing = true;
          ptrEl.classList.remove('ptr-ready');
          ptrEl.classList.add('ptr-refreshing');
          ptrEl.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)';
          if (ptrIcon) ptrIcon.style.transition = '';
          ptrEl.style.transform = `translate(-50%, ${MAX_PULL - 44}px)`;

          setTimeout(() => {
            try {
              window.location.reload();
            } catch (err) {
              window.location.href = window.location.href;
            }
          }, 550);
        } else {
          // 未完全到底：平滑彈回頂部隱藏
          ptrEl.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
          if (ptrIcon) ptrIcon.style.transition = 'transform 0.25s ease';
          updatePtrUI(0);
        }
        currentPull = 0;
        activeTouchTarget = null;
        detachPtrTouchMove();
      }, { passive: true });

      window.cancelPullToRefresh = cancelPullToRefresh;
      PokemonApp.cancelPullToRefresh = cancelPullToRefresh;
      window.initPullToRefresh = initPullToRefresh;
      PokemonApp.initPullToRefresh = initPullToRefresh;
    }
