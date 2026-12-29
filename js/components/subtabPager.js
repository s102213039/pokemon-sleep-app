/**
 * SubtabPager — Native GPU-Composited Android ViewPager2 Engine
 * =============================================================
 * Zero external runtime dependencies. Designed for 60fps performance and zero resting
 * transform overhead (preserves position: fixed / sticky / lazy chunk hydration).
 * Delegates Material 3 TabLayout / pill indicators to window.TabIndicator.
 */
(function () {
  'use strict';

  const _pagers = new Map();

  const EXCLUDED_TARGET_SELECTOR = [
    'input',
    'textarea',
    'select',
    'option',
    '[contenteditable="true"]',
    '.custom-select-dropdown',
    '.custom-select-options',
    '.sidebar-bookmark-handle',
    '.sidebar-fab-btn',
    '.box-fab-container',
    '.box-fab-btn',
    '.ladder-recipe-highlight-fab',
    '.back-to-top-btn',
    '.wiki-subnav-bar',
    '.box-subnav-bar',
    '.lab-subnav-bar',
    '.news-category-tags',
    '.news-timeline-container',
    '.island-nav-strip',
    '.wiki-filter-pills',
    '.bottom-dock',
    '.mobile-app-header',
    '.app-header',
    '.box-auth-overlay',
    '.berry-slider',
    '.rf-slider'
  ].join(', ');

  const BLOCKING_MODAL_IDS = [
    'pokedex-detail-modal',
    'settings-modal',
    'box-edit-modal',
    'box-conflict-modal',
    'box-batch-summary-modal',
    'box-delete-confirm-modal',
    'box-guide-lightbox-modal',
    'ladder-recipe-modal',
    'wiki-item-detail-modal',
    'wiki-ingredient-ranking-modal',
    'wiki-skill-ranking-modal',
    'lab-picker-modal',
    'lab-recipe-picker-modal'
  ];

  function isBrowserEnv() {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }

  function prefersReducedMotion() {
    if (!isBrowserEnv() || typeof window.matchMedia !== 'function') return false;
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  const _decodedImageUrls = new Set();

  function prewarmPaneImages(pane, maxCount) {
    if (!pane || typeof pane.querySelectorAll !== 'function') return;
    try {
      if (typeof navigator !== 'undefined' && navigator.connection && navigator.connection.saveData) return;
    } catch (e) {}
    const limit = typeof maxCount === 'number' ? maxCount : 24;
    const imgs = pane.querySelectorAll('img');
    if (!imgs || !imgs.length) return;
    let count = 0;
    for (let i = 0; i < imgs.length && count < limit; i++) {
      const img = imgs[i];
      if (!img) continue;
      if (img.loading === 'lazy') {
        try { img.loading = 'eager'; } catch (e) {}
      }
      if (typeof img.removeAttribute === 'function' && img.getAttribute && img.getAttribute('loading') === 'lazy') {
        try { img.removeAttribute('loading'); } catch (e) {}
      }
      const src = img.currentSrc || (typeof img.getAttribute === 'function' ? img.getAttribute('src') : img.src) || '';
      if (src && !src.startsWith('data:') && !_decodedImageUrls.has(src)) {
        _decodedImageUrls.add(src);
        if (_decodedImageUrls.size > 400) _decodedImageUrls.clear();
        try {
          if (typeof Image === 'function') {
            const loader = new Image();
            loader.decoding = 'async';
            loader.src = src;
            if (typeof loader.decode === 'function') {
              loader.decode().catch(() => {});
            }
          }
        } catch (e) {}
      }
      count++;
    }
  }

  function isElementDisplayed(el) {
    if (!el || !el.style) return false;
    if (el.style.display === 'none') return false;
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      try {
        const s = window.getComputedStyle(el);
        return !!(s && s.display !== 'none' && s.visibility !== 'hidden');
      } catch (e) {}
    }
    return true;
  }

  function isOverlayBlocking() {
    if (!isBrowserEnv()) return false;
    if (document.body && document.body.classList) {
      const cl = document.body.classList;
      if (
        cl.contains('overlay-open') ||
        cl.contains('modal-open') ||
        cl.contains('pokedex-modal-open') ||
        cl.contains('ing-rank-modal-open') ||
        cl.contains('skill-ranking-modal-open')
      ) {
        return true;
      }
    }
    if (typeof window.isAnyOverlayOpen === 'function') {
      try { if (window.isAnyOverlayOpen()) return true; } catch (e) {}
    }
    for (let i = 0; i < BLOCKING_MODAL_IDS.length; i++) {
      const m = document.getElementById(BLOCKING_MODAL_IDS[i]);
      if (m && isElementDisplayed(m)) return true;
    }
    const authOverlay = document.getElementById('box-auth-overlay');
    if (authOverlay && authOverlay.children && authOverlay.children.length > 0 && isElementDisplayed(authOverlay)) {
      return true;
    }
    if (typeof document.querySelector === 'function') {
      if (document.querySelector('.sidebar-backdrop.active, .pokemon-filter-sidebar:not(.collapsed)')) {
        return true;
      }
    }
    return false;
  }

  function canInnerHorizontalScroll(startEl, hostEl, dx) {
    if (!startEl || !isBrowserEnv()) return false;
    let curr = startEl.nodeType === 3 ? startEl.parentElement : startEl;
    while (curr && curr !== hostEl && curr !== document.body && curr !== document.documentElement) {
      const sw = curr.scrollWidth || 0;
      const cw = curr.clientWidth || 0;
      if (sw > cw + 3) {
        let ox = '';
        if (typeof window.getComputedStyle === 'function') {
          try { ox = window.getComputedStyle(curr).overflowX || ''; } catch (e) {}
        }
        if (ox === 'auto' || ox === 'scroll') {
          const sl = curr.scrollLeft || 0;
          if (dx < 0 && sl < sw - cw - 2) return true;
          if (dx > 0 && sl > 2) return true;
        }
      }
      curr = curr.parentElement;
    }
    return false;
  }

  function attachViewPager(opts) {
    if (!isBrowserEnv() || !opts || !opts.id || !opts.gestureHost || !opts.stageHost) return null;

    if (_pagers.has(opts.id)) {
      try { _pagers.get(opts.id).destroy(); } catch (e) {}
    }

    const id = opts.id;
    const gestureHost = opts.gestureHost;
    const stageHost = opts.stageHost;

    const state = {
      active: false,
      axis: 'undecided',
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      dx: 0,
      vx: 0,
      stageWidth: 0,
      tabs: [],
      currentIdx: -1,
      currentTab: null,
      peekDir: 0,
      peekIdx: -1,
      peekTab: null,
      activePane: null,
      peekPane: null,
      peekSavedDisplay: null,
      moveAttached: false,
      animating: false,
      cleanupTimer: null,
      pendingCleanup: null,
      prewarmTimer: null,
      prewarmIdleId: null
    };

    function cancelPrewarm() {
      if (state.prewarmTimer !== null) {
        clearTimeout(state.prewarmTimer);
        state.prewarmTimer = null;
      }
      if (state.prewarmIdleId !== null && typeof cancelIdleCallback === 'function') {
        try { cancelIdleCallback(state.prewarmIdleId); } catch (e) {}
        state.prewarmIdleId = null;
      }
    }

    function runPrewarmNow() {
      state.prewarmTimer = null;
      state.prewarmIdleId = null;
      if (state.active || state.animating || !isElementDisplayed(gestureHost)) return;
      const tabs = typeof opts.getTabs === 'function' ? opts.getTabs() : [];
      if (!Array.isArray(tabs) || tabs.length < 2) return;
      const currentTab = typeof opts.getCurrentTab === 'function' ? opts.getCurrentTab() : tabs[0];
      const curIdx = tabs.indexOf(currentTab);
      if (curIdx === -1) return;

      const neighbors = [];
      if (curIdx + 1 < tabs.length) neighbors.push(tabs[curIdx + 1]);
      if (curIdx - 1 >= 0) neighbors.push(tabs[curIdx - 1]);

      const prepFn = typeof opts.prewarmPanel === 'function'
        ? opts.prewarmPanel
        : (typeof opts.preparePanel === 'function' ? opts.preparePanel : null);

      for (let i = 0; i < neighbors.length; i++) {
        const nb = neighbors[i];
        if (prepFn) {
          try { prepFn(nb); } catch (e) {}
        }
        if (typeof opts.getPanel === 'function') {
          try {
            const panel = opts.getPanel(nb);
            if (panel) prewarmPaneImages(panel, 24);
          } catch (e) {}
        }
      }
    }

    function schedulePrewarm(delayMs) {
      if (opts.disableAutoPrewarm) return;
      cancelPrewarm();
      const wait = typeof delayMs === 'number' ? delayMs : 120;
      state.prewarmTimer = setTimeout(() => {
        state.prewarmTimer = null;
        if (typeof requestIdleCallback === 'function') {
          state.prewarmIdleId = requestIdleCallback(() => runPrewarmNow(), { timeout: 450 });
        } else {
          runPrewarmNow();
        }
      }, wait);
    }

    function getIndicator() {
      return typeof opts.getIndicator === 'function' ? opts.getIndicator() : (opts.indicator || null);
    }

    function resetPaneStyles(pane, savedDisplay) {
      if (!pane || !pane.style) return;
      pane.classList.remove('vp-active-pane', 'vp-pane-visible', 'vp-pane-animating');
      [
        'transform', 'transition', 'will-change', 'position', 'top', 'left', 'right',
        'bottom', 'width', 'height', 'max-height', 'min-height', 'z-index', 'overflow',
        'pointer-events', 'background', 'visibility'
      ].forEach((prop) => pane.style.removeProperty(prop));
      if (savedDisplay) {
        if (savedDisplay.val) {
          if (typeof pane.style.setProperty === 'function') {
            pane.style.setProperty('display', savedDisplay.val, savedDisplay.prio || '');
          } else {
            pane.style.display = savedDisplay.val;
          }
        } else {
          pane.style.removeProperty('display');
        }
      }
    }

    function setActiveButtonIndex(targetIdx, scrollIntoView) {
      const ind = getIndicator();
      if (!ind || !ind.bar || typeof ind.bar.querySelectorAll !== 'function') return;
      const btns = Array.from(ind.bar.querySelectorAll(opts.btnSelector || 'button'));
      btns.forEach((b, idx) => {
        const isAct = idx === targetIdx;
        b.classList.toggle('active', isAct);
        if (isAct && scrollIntoView && typeof b.scrollIntoView === 'function') {
          try { b.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' }); } catch (e) {}
        }
      });
    }

    function clearStageArtifacts(preservePeekDisplay) {
      if (state.cleanupTimer) { clearTimeout(state.cleanupTimer); state.cleanupTimer = null; }
      stageHost.classList.remove('vp-stage-active');
      if (state.activePane) resetPaneStyles(state.activePane, null);
      if (state.peekPane) {
        resetPaneStyles(state.peekPane, preservePeekDisplay ? null : state.peekSavedDisplay);
        if (typeof opts.cleanupPeekPane === 'function') {
          try { opts.cleanupPeekPane(state.peekPane, state.peekTab); } catch (e) {}
        }
      }
      if (typeof opts.onDragProgress === 'function') {
        try { opts.onDragProgress(0, state.currentTab, null, true); } catch (e) {}
      }
      state.activePane = null;
      state.peekPane = null;
      state.peekSavedDisplay = null;
      state.peekDir = 0;
      state.peekIdx = -1;
      state.peekTab = null;
      state.animating = false;
      state.pendingCleanup = null;
    }

    function cancel() {
      detachTouchMove();
      if (state.pendingCleanup) {
        const fn = state.pendingCleanup;
        state.pendingCleanup = null;
        try { fn(true); } catch (e) {}
      } else {
        clearStageArtifacts();
      }
      state.active = false;
      state.axis = 'undecided';
    }

    function computePeekGeometry(activePane) {
      const stageW = stageHost.clientWidth || window.innerWidth || 375;
      const isDirectOffsetChild = !!(activePane && activePane.offsetParent === stageHost);
      const paneTop = isDirectOffsetChild ? (activePane.offsetTop || 0) : (activePane ? (activePane.offsetTop || 0) : 0);
      const paneLeft = isDirectOffsetChild ? (activePane.offsetLeft || 0) : 0;
      const paneWidth = (isDirectOffsetChild && activePane.offsetWidth > 0) ? activePane.offsetWidth : stageW;
      const scroller = typeof opts.getScrollContainer === 'function' ? opts.getScrollContainer() : (opts.scrollContainer || null);
      const stageRect = typeof stageHost.getBoundingClientRect === 'function' ? stageHost.getBoundingClientRect() : null;
      const viewportH = window.innerHeight || 720;

      if (opts.fillStageBelowSubnav) {
        const availH = Math.max(240, (stageHost.clientHeight || viewportH) - paneTop);
        return { stageW, left: paneLeft, width: paneWidth, top: paneTop, height: availH, useFixedHeight: true };
      }

      let visibleTop = paneTop;
      if (stageRect && stageRect.height > 0) {
        const scrollerScrolls = !!(scroller && (scroller.scrollTop || 0) > 1);
        const scrollerRect = (scrollerScrolls && typeof scroller.getBoundingClientRect === 'function')
          ? scroller.getBoundingClientRect()
          : null;
        const clipTop = scrollerRect
          ? scrollerRect.top + (opts.stickyHeaderOffset || 0)
          : (opts.windowStickyOffset || 0);
        const topInStage = Math.round(clipTop - stageRect.top);
        if (topInStage > paneTop) {
          visibleTop = topInStage;
        }
      }

      const stageTopInWin = stageRect ? stageRect.top : 0;
      const visibleScreenTop = Math.max(0, stageTopInWin + visibleTop);
      const availH = Math.max(280, viewportH - visibleScreenTop);
      return { stageW, left: paneLeft, width: paneWidth, top: visibleTop, height: availH, useFixedHeight: false };
    }

    function mountPeekPane(targetIdx, dir) {
      const targetTab = state.tabs[targetIdx];
      if (!targetTab) return null;

      if (state.peekPane && state.peekTab !== targetTab) {
        resetPaneStyles(state.peekPane, state.peekSavedDisplay);
        if (typeof opts.cleanupPeekPane === 'function') {
          try { opts.cleanupPeekPane(state.peekPane, state.peekTab); } catch (e) {}
        }
        state.peekPane = null;
        state.peekSavedDisplay = null;
      }

      if (typeof opts.preparePanel === 'function') {
        try { opts.preparePanel(targetTab, dir); } catch (e) {}
      }

      const peekPane = typeof opts.getPeekPanel === 'function'
        ? opts.getPeekPanel(targetTab, dir)
        : (typeof opts.getPanel === 'function' ? opts.getPanel(targetTab) : null);

      if (!peekPane || peekPane === state.activePane) return null;

      // Activate stage positioning BEFORE measuring offsetTop/offsetLeft/offsetWidth
      stageHost.classList.add('vp-stage-active');
      if (state.activePane) {
        state.activePane.classList.add('vp-active-pane');
        state.activePane.style.willChange = 'transform';
      }

      const geo = computePeekGeometry(state.activePane);
      state.stageWidth = geo.stageW;

      const savedVal = typeof peekPane.style.getPropertyValue === 'function'
        ? peekPane.style.getPropertyValue('display')
        : (peekPane.style.display || '');
      const savedPrio = typeof peekPane.style.getPropertyPriority === 'function'
        ? peekPane.style.getPropertyPriority('display')
        : '';
      state.peekSavedDisplay = { val: savedVal, prio: savedPrio };

      const peekDisplay = typeof opts.getPeekDisplay === 'function'
        ? (opts.getPeekDisplay(targetTab) || 'block')
        : 'block';

      peekPane.classList.add('vp-pane-visible');
      if (typeof peekPane.style.setProperty === 'function') {
        peekPane.style.setProperty('display', peekDisplay, 'important');
        peekPane.style.setProperty('visibility', 'visible', 'important');
      } else {
        peekPane.style.display = peekDisplay;
        peekPane.style.visibility = 'visible';
      }
      peekPane.style.position = 'absolute';
      peekPane.style.top = `${geo.top}px`;
      peekPane.style.left = `${geo.left}px`;
      peekPane.style.width = `${geo.width}px`;
      peekPane.style.zIndex = '5';
      peekPane.style.willChange = 'transform';
      peekPane.style.pointerEvents = 'none';
      peekPane.style.overflow = 'hidden';
      peekPane.style.background = 'var(--bg-dark)';
      if (geo.useFixedHeight) {
        if (typeof peekPane.style.setProperty === 'function') {
          peekPane.style.setProperty('height', `${geo.height}px`, 'important');
        } else {
          peekPane.style.height = `${geo.height}px`;
        }
      } else {
        peekPane.style.minHeight = `${geo.height}px`;
        peekPane.style.maxHeight = `${Math.max(geo.height, window.innerHeight || 720)}px`;
      }
      peekPane.style.transition = 'none';
      peekPane.style.transform = `translate3d(${(dir * geo.stageW).toFixed(1)}px, 0, 0)`;

      state.peekDir = dir;
      state.peekIdx = targetIdx;
      state.peekTab = targetTab;
      state.peekPane = peekPane;
      return peekPane;
    }

    function applyDragPositions(dx) {
      const W = state.stageWidth || stageHost.clientWidth || window.innerWidth || 375;
      const dir = dx < 0 ? 1 : (dx > 0 ? -1 : 0);
      const ind = getIndicator();

      if (dir === 0) {
        if (state.activePane) state.activePane.style.transform = 'translate3d(0px, 0, 0)';
        if (state.peekPane) state.peekPane.style.transform = `translate3d(${(state.peekDir * W).toFixed(1)}px, 0, 0)`;
        if (ind) ind.setProgress(state.currentIdx, state.currentIdx, 0);
        return;
      }

      const targetIdx = state.currentIdx + dir;
      if (targetIdx < 0 || targetIdx >= state.tabs.length) {
        if (state.peekPane) {
          resetPaneStyles(state.peekPane, state.peekSavedDisplay);
          if (typeof opts.cleanupPeekPane === 'function') {
            try { opts.cleanupPeekPane(state.peekPane, state.peekTab); } catch (e) {}
          }
          state.peekPane = null;
          state.peekSavedDisplay = null;
          state.peekTab = null;
          state.peekIdx = -1;
          state.peekDir = 0;
        }
        stageHost.classList.add('vp-stage-active');
        if (state.activePane) {
          state.activePane.classList.add('vp-active-pane');
          state.activePane.style.willChange = 'transform';
          state.activePane.style.transition = 'none';
          const dampDx = (dx * 0.22) / (1 + Math.abs(dx) / (W * 1.6));
          state.activePane.style.transform = `translate3d(${dampDx.toFixed(1)}px, 0, 0)`;
          if (ind) ind.setEdgeTension(state.currentIdx, dampDx / W);
        }
        return;
      }

      if (!state.peekPane || state.peekIdx !== targetIdx) {
        mountPeekPane(targetIdx, dir);
      }

      const clampedDx = clamp(dx, -W, W);
      if (state.activePane) {
        state.activePane.style.transition = 'none';
        state.activePane.style.transform = `translate3d(${clampedDx.toFixed(1)}px, 0, 0)`;
      }
      if (state.peekPane) {
        state.peekPane.style.transition = 'none';
        state.peekPane.style.transform = `translate3d(${(clampedDx + dir * W).toFixed(1)}px, 0, 0)`;
      }

      const progress = clamp(Math.abs(clampedDx) / W, 0, 1);
      if (ind) ind.setProgress(state.currentIdx, targetIdx, progress);
      if (typeof opts.onDragProgress === 'function') {
        try { opts.onDragProgress(progress, state.currentTab, state.peekTab, false); } catch (e) {}
      }
    }

    function attachTouchMove() {
      if (state.moveAttached) return;
      gestureHost.addEventListener('touchmove', onTouchMove, { passive: false });
      state.moveAttached = true;
    }

    function detachTouchMove() {
      if (!state.moveAttached) return;
      gestureHost.removeEventListener('touchmove', onTouchMove, { passive: false });
      state.moveAttached = false;
    }

    function onTouchStart(e) {
      if (!e.touches || e.touches.length !== 1) return;
      if (isOverlayBlocking() || !isElementDisplayed(gestureHost)) return;

      const rawTarget = e.target;
      const targetEl = rawTarget && rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
      if (targetEl && typeof targetEl.closest === 'function' && targetEl.closest(EXCLUDED_TARGET_SELECTOR)) return;

      const tabs = typeof opts.getTabs === 'function' ? opts.getTabs() : [];
      if (!Array.isArray(tabs) || tabs.length < 2) return;

      const currentTab = typeof opts.getCurrentTab === 'function' ? opts.getCurrentTab() : tabs[0];
      const currentIdx = tabs.indexOf(currentTab);
      if (currentIdx === -1) return;

      if (typeof opts.shouldBlockSwipe === 'function') {
        try { if (opts.shouldBlockSwipe(targetEl, 0, 0, currentTab)) return; } catch (err) {}
      }

      if (state.animating) cancel();

      const touch = e.touches[0];
      const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
      state.active = true;
      state.axis = 'undecided';
      state.startX = touch.clientX;
      state.startY = touch.clientY;
      state.lastX = touch.clientX;
      state.lastTime = now;
      state.dx = 0;
      state.vx = 0;
      state.tabs = tabs;
      state.currentTab = currentTab;
      state.currentIdx = currentIdx;
      state.targetEl = targetEl;
      state.stageWidth = stageHost.clientWidth || window.innerWidth || 375;

      attachTouchMove();
    }

    function onTouchMove(e) {
      if (!state.active || !e.touches || e.touches.length !== 1) return;
      if (isOverlayBlocking()) { cancel(); return; }

      const touch = e.touches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
      const dt = Math.max(1, now - state.lastTime);
      state.vx = state.vx * 0.4 + ((touch.clientX - state.lastX) / dt) * 0.6;
      state.lastX = touch.clientX;
      state.lastTime = now;
      state.dx = dx;

      if (state.axis === 'undecided') {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 6 && absY < 6) return;

        if (absY >= absX * 0.92) {
          state.axis = 'vertical';
          detachTouchMove();
          return;
        }

        if (absX >= 7 && absX > absY * 1.15) {
          if (canInnerHorizontalScroll(state.targetEl, gestureHost, dx)) {
            state.axis = 'vertical';
            detachTouchMove();
            return;
          }
          if (typeof opts.shouldBlockSwipe === 'function') {
            try {
              if (opts.shouldBlockSwipe(state.targetEl, dx, dy, state.currentTab)) {
                state.axis = 'vertical';
                detachTouchMove();
                return;
              }
            } catch (err) {}
          }

          state.axis = 'horizontal';
          if (typeof window.cancelPullToRefresh === 'function') {
            try { window.cancelPullToRefresh(); } catch (err) {}
          }
          if (typeof opts.onDragStart === 'function') {
            try { opts.onDragStart(state.currentTab, dx < 0 ? 1 : -1); } catch (err) {}
          }
          state.activePane = typeof opts.getPanel === 'function' ? opts.getPanel(state.currentTab) : null;
          if (!state.activePane) {
            state.axis = 'vertical';
            detachTouchMove();
            return;
          }
        } else {
          return;
        }
      }

      if (state.axis === 'horizontal') {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        applyDragPositions(dx);
      }
    }

    function finishGesture(isCancel) {
      detachTouchMove();
      if (!state.active) return;
      state.active = false;

      if (state.axis !== 'horizontal') {
        state.axis = 'undecided';
        return;
      }

      const W = state.stageWidth || stageHost.clientWidth || window.innerWidth || 375;
      const dx = state.dx;
      const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
      const vx = (now - (state.lastTime || 0)) > 100 ? 0 : state.vx;
      const dir = state.peekDir;
      const hasValidPeek = !!(state.peekPane && state.peekTab && dir !== 0);

      const passedDist = Math.abs(dx) >= W * 0.18 && Math.sign(dx) === -dir;
      const passedFlick = Math.abs(vx) >= 0.28 && Math.abs(dx) >= 18 && Math.sign(vx) === -dir;
      const shouldCommit = !isCancel && hasValidPeek && (passedDist || passedFlick);

      const remainingPx = shouldCommit ? Math.max(0, W - Math.abs(dx)) : Math.abs(dx);
      const releaseSpeed = Math.max(0.85, Math.abs(vx) * 1.35);
      const rawDur = shouldCommit
        ? clamp(Math.round(remainingPx / releaseSpeed), 105, 185)
        : clamp(Math.round(remainingPx / 1.45), 95, 155);
      const dur = prefersReducedMotion() ? 0 : rawDur;
      const transitionVal = dur > 0 ? `transform ${dur}ms cubic-bezier(0.2, 0.9, 0.3, 1)` : 'none';

      const activePane = state.activePane;
      const peekPane = state.peekPane;
      const targetTab = state.peekTab;
      const ind = getIndicator();

      state.animating = true;
      let doneCalled = false;

      const finalize = (aborted) => {
        if (doneCalled) return;
        doneCalled = true;
        const willCommit = !!(shouldCommit && !aborted && typeof opts.commitTab === 'function');
        if (willCommit) {
          try { opts.commitTab(targetTab); } catch (err) {}
          clearStageArtifacts(true);
        } else {
          clearStageArtifacts(false);
        }
        const postInd = getIndicator();
        if (postInd) {
          postInd.sync(false);
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => postInd.sync(false));
        }
        if (willCommit) schedulePrewarm(140);
      };

      state.pendingCleanup = finalize;

      if (shouldCommit) {
        if (activePane) { activePane.style.transition = transitionVal; activePane.style.transform = `translate3d(${(-dir * W).toFixed(1)}px, 0, 0)`; }
        if (peekPane) { peekPane.style.transition = transitionVal; peekPane.style.transform = 'translate3d(0px, 0, 0)'; }
        if (ind) {
          setActiveButtonIndex(state.peekIdx, false);
          ind.sync(dur > 0, dur, true);
        }
        if (typeof opts.onDragProgress === 'function') {
          try { opts.onDragProgress(1, state.currentTab, targetTab, false); } catch (err) {}
        }
      } else {
        if (activePane) { activePane.style.transition = transitionVal; activePane.style.transform = 'translate3d(0px, 0, 0)'; }
        if (peekPane) { peekPane.style.transition = transitionVal; peekPane.style.transform = `translate3d(${(dir * W).toFixed(1)}px, 0, 0)`; }
        if (ind) ind.sync(dur > 0, dur, true);
        if (typeof opts.onDragProgress === 'function') {
          try { opts.onDragProgress(0, state.currentTab, targetTab, false); } catch (err) {}
        }
      }

      if (dur <= 0) { finalize(false); return; }

      const listenEl = peekPane || activePane;
      const onEnd = (ev) => {
        if (ev && ev.target !== listenEl) return;
        if (listenEl) listenEl.removeEventListener('transitionend', onEnd);
        finalize(false);
      };
      if (listenEl) listenEl.addEventListener('transitionend', onEnd);
      state.cleanupTimer = setTimeout(() => {
        if (listenEl) listenEl.removeEventListener('transitionend', onEnd);
        finalize(false);
      }, dur + 70);
    }

    function onTouchEnd() { finishGesture(false); }
    function onTouchCancel() { finishGesture(true); }

    function animateTo(fromTab, toTab, onCommit) {
      const ind = getIndicator();
      const tabs = typeof opts.getTabs === 'function' ? opts.getTabs() : [];
      const fromIdx = tabs.indexOf(fromTab);
      const toIdx = tabs.indexOf(toTab);

      if (state.animating) cancel();

      const W = stageHost.clientWidth || 0;
      if (
        !fromTab || !toTab || fromTab === toTab || fromIdx === -1 || toIdx === -1 ||
        W < 40 || prefersReducedMotion() || typeof requestAnimationFrame !== 'function' ||
        !isElementDisplayed(gestureHost)
      ) {
        if (typeof onCommit === 'function') onCommit(false);
        if (ind) ind.sync(true);
        return;
      }

      const dir = toIdx > fromIdx ? 1 : -1;
      const activePane = typeof opts.getPanel === 'function' ? opts.getPanel(fromTab) : null;
      if (!activePane) {
        if (typeof onCommit === 'function') onCommit(false);
        if (ind) ind.sync(true);
        return;
      }

      state.tabs = tabs;
      state.currentTab = fromTab;
      state.currentIdx = fromIdx;
      state.activePane = activePane;

      if (typeof opts.onDragStart === 'function') {
        try { opts.onDragStart(fromTab, dir); } catch (e) {}
      }

      const peekPane = mountPeekPane(toIdx, dir);
      if (!peekPane) {
        clearStageArtifacts();
        if (typeof onCommit === 'function') onCommit(false);
        if (ind) ind.sync(true);
        return;
      }

      const dur = 180;
      const easing = 'cubic-bezier(0.2, 0.9, 0.3, 1)';
      setActiveButtonIndex(toIdx, true);
      if (ind) ind.sync(true, dur, false);

      state.animating = true;
      let doneCalled = false;

      const finalize = (aborted) => {
        if (doneCalled) return;
        doneCalled = true;
        if (aborted) {
          clearStageArtifacts(false);
          setActiveButtonIndex(fromIdx, false);
          const postInd = getIndicator();
          if (postInd) postInd.sync(false);
          return;
        }
        if (typeof onCommit === 'function') { try { onCommit(false); } catch (err) {} }
        clearStageArtifacts(true);
        const postInd = getIndicator();
        if (postInd) postInd.sync(false);
        schedulePrewarm(140);
      };

      state.pendingCleanup = finalize;

      activePane.style.transition = 'none';
      activePane.style.transform = 'translate3d(0px, 0, 0)';
      peekPane.style.transition = 'none';
      peekPane.style.transform = `translate3d(${(dir * W).toFixed(1)}px, 0, 0)`;
      void activePane.offsetWidth;

      requestAnimationFrame(() => {
        if (doneCalled) return;
        activePane.style.transition = `transform ${dur}ms ${easing}`;
        peekPane.style.transition = `transform ${dur}ms ${easing}`;
        activePane.style.transform = `translate3d(${(-dir * W).toFixed(1)}px, 0, 0)`;
        peekPane.style.transform = 'translate3d(0px, 0, 0)';
      });

      const onEnd = (ev) => {
        if (ev && ev.target !== peekPane) return;
        peekPane.removeEventListener('transitionend', onEnd);
        finalize(false);
      };
      peekPane.addEventListener('transitionend', onEnd);
      state.cleanupTimer = setTimeout(() => {
        peekPane.removeEventListener('transitionend', onEnd);
        finalize(false);
      }, dur + 80);
    }

    function destroy() {
      cancelPrewarm();
      cancel();
      gestureHost.removeEventListener('touchstart', onTouchStart);
      gestureHost.removeEventListener('touchend', onTouchEnd);
      gestureHost.removeEventListener('touchcancel', onTouchCancel);
      _pagers.delete(id);
    }

    gestureHost.addEventListener('touchstart', onTouchStart, { passive: true });
    gestureHost.addEventListener('touchend', onTouchEnd, { passive: true });
    gestureHost.addEventListener('touchcancel', onTouchCancel, { passive: true });

    const ctrl = {
      id,
      animateTo,
      cancel,
      destroy,
      prewarm: (delayMs) => schedulePrewarm(delayMs),
      isAnimating: () => !!state.animating,
      syncIndicator: (animate) => { const ind = getIndicator(); if (ind) ind.sync(!!animate); }
    };

    _pagers.set(id, ctrl);
    schedulePrewarm(180);
    return ctrl;
  }

  function attachTabIndicator(opts) {
    return (typeof window !== 'undefined' && window.TabIndicator && typeof window.TabIndicator.attachTabIndicator === 'function')
      ? window.TabIndicator.attachTabIndicator(opts)
      : null;
  }

  function syncAll(animate) {
    if (typeof window !== 'undefined' && window.TabIndicator && typeof window.TabIndicator.syncAll === 'function') {
      window.TabIndicator.syncAll(!!animate);
    }
  }

  function cancelAll() {
    _pagers.forEach((p) => { try { p.cancel(); } catch (e) {} });
  }

  function getPager(id) {
    return _pagers.get(id) || null;
  }

  const SubtabPager = {
    attachTabIndicator,
    attachViewPager,
    prewarmPaneImages,
    syncAll,
    cancelAll,
    getPager,
    _canInnerHorizontalScroll: canInnerHorizontalScroll
  };

  if (typeof window !== 'undefined') window.SubtabPager = SubtabPager;
  if (typeof module !== 'undefined' && module.exports) module.exports = SubtabPager;
})();
