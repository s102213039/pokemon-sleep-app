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
  const _H = (typeof window !== 'undefined' && window.TabIndicator && window.TabIndicator._helpers) || {};
  const EXCLUDED_TARGET_SELECTOR = _H.EXCLUDED_TARGET_SELECTOR || 'input, textarea, select, option, [contenteditable="true"]';
  const prewarmPaneImages = _H.prewarmPaneImages || function () {};
  const isElementDisplayed = _H.isElementDisplayed || function (el) { return !!(el && el.style && el.style.display !== 'none'); };
  const isNotDisplayNone = _H.isNotDisplayNone || isElementDisplayed;
  const isOverlayBlocking = _H.isOverlayBlocking || function () { return false; };
  const canInnerHorizontalScroll = _H.canInnerHorizontalScroll || function () { return false; };
  const resolveTabFabs = _H.resolveTabFabs || function () { return []; };
  const syncSlidingFabs = _H.syncSlidingFabs || function () {};
  const clearSlidingFabs = _H.clearSlidingFabs || function () {};
  const resetFabScrollVisibility = _H.resetFabScrollVisibility || function () {};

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
      peekWasOffscreen: false,
      peekScrollOffset: 0,
      peekScroller: null,
      touchedFabs: new Map(),
      moveAttached: false,
      animating: false,
      cleanupTimer: null,
      pendingCleanup: null,
      prewarmTimer: null,
      prewarmIdleId: null,
      prewarmQueueTimer: null
    };

    function cancelPrewarm() {
      if (state.prewarmTimer !== null) {
        clearTimeout(state.prewarmTimer);
        state.prewarmTimer = null;
      }
      if (state.prewarmQueueTimer !== null) {
        clearTimeout(state.prewarmQueueTimer);
        state.prewarmQueueTimer = null;
      }
      if (state.prewarmIdleId !== null && typeof cancelIdleCallback === 'function') {
        try { cancelIdleCallback(state.prewarmIdleId); } catch (e) {}
        state.prewarmIdleId = null;
      }
    }

    function isPaneHydrated(pane) {
      if (!pane) return false;
      if (pane.getAttribute && pane.getAttribute('data-wiki-pending') === '1') return false;
      return !!(pane.innerHTML && pane.innerHTML.trim());
    }

    function syncFragments() {
      if (!opts.keepOffscreenLaidOut || state.active || state.animating) return;
      if (!isNotDisplayNone(gestureHost)) return;
      const tabs = typeof opts.getTabs === 'function' ? opts.getTabs() : [];
      if (!Array.isArray(tabs) || tabs.length < 2) return;
      const currentTab = typeof opts.getCurrentTab === 'function' ? opts.getCurrentTab() : tabs[0];
      const activePane = typeof opts.getPanel === 'function' ? opts.getPanel(currentTab) : null;

      stageHost.classList.add('vp-fragment-stage');
      if (opts.fillStageBelowSubnav) stageHost.classList.add('vp-stage-fixed-viewport');

      const geo = computePeekGeometry(activePane);
      if (stageHost.style && typeof stageHost.style.setProperty === 'function') {
        stageHost.style.setProperty('--vp-stage-top', `${geo.top}px`);
        stageHost.style.setProperty('--vp-stage-left', `${geo.left}px`);
        stageHost.style.setProperty('--vp-stage-w', `${geo.width}px`);
        stageHost.style.setProperty('--vp-stage-h', `${geo.height}px`);
      }

      for (let i = 0; i < tabs.length; i++) {
        const tab = tabs[i];
        const pane = typeof opts.getPanel === 'function' ? opts.getPanel(tab) : null;
        if (!pane || !pane.style) continue;
        if (tab === currentTab) {
          pane.classList.remove('vp-pane-offscreen', 'vp-pane-visible', 'vp-pane-animating');
          if (typeof pane.removeAttribute === 'function') pane.removeAttribute('aria-hidden');
          if (pane.style.display === 'none') pane.style.removeProperty('display');
        } else if (isPaneHydrated(pane)) {
          const disp = typeof opts.getPeekDisplay === 'function' ? (opts.getPeekDisplay(tab) || 'block') : 'block';
          pane.classList.remove('vp-pane-visible', 'vp-pane-animating', 'vp-active-pane');
          pane.classList.add('vp-pane-offscreen');
          if (typeof pane.setAttribute === 'function') pane.setAttribute('aria-hidden', 'true');
          [
            'transform', 'transition', 'will-change', 'position', 'top', 'left', 'right',
            'bottom', 'width', 'height', 'max-height', 'min-height', 'z-index', 'overflow',
            'pointer-events', 'background', 'visibility'
          ].forEach((prop) => pane.style.removeProperty(prop));
          if (typeof pane.style.setProperty === 'function') {
            pane.style.setProperty('display', disp, 'important');
          } else {
            pane.style.display = disp;
          }
        }
      }
    }

    function hydrateSingleTab(tabId, imgLimit) {
      const prepFn = typeof opts.prewarmPanel === 'function'
        ? opts.prewarmPanel
        : (typeof opts.preparePanel === 'function' ? opts.preparePanel : null);
      if (prepFn) {
        try { prepFn(tabId); } catch (e) {}
      }
      if (typeof opts.getPanel === 'function') {
        try {
          const panel = opts.getPanel(tabId);
          if (panel) prewarmPaneImages(panel, imgLimit);
        } catch (e) {}
      }
    }

    function runPrewarmNow() {
      state.prewarmTimer = null;
      state.prewarmIdleId = null;
      if (state.active || state.animating || !isNotDisplayNone(gestureHost)) return;
      const tabs = typeof opts.getTabs === 'function' ? opts.getTabs() : [];
      if (!Array.isArray(tabs) || tabs.length < 2) return;
      const currentTab = typeof opts.getCurrentTab === 'function' ? opts.getCurrentTab() : tabs[0];
      const curIdx = tabs.indexOf(currentTab);
      if (curIdx === -1) return;

      // Also promote above-the-fold lazy images on the currently active fragment so visible icons load fast
      if (typeof opts.getPanel === 'function') {
        try {
          const curPane = opts.getPanel(currentTab);
          if (curPane) prewarmPaneImages(curPane, 80);
        } catch (e) {}
      }

      const ordered = [];
      for (let dist = 1; dist < tabs.length; dist++) {
        if (curIdx + dist < tabs.length) ordered.push(tabs[curIdx + dist]);
        if (curIdx - dist >= 0) ordered.push(tabs[curIdx - dist]);
      }

      const immediateCount = opts.prewarmAll ? Math.min(2, ordered.length) : Math.min(2, ordered.length);
      for (let i = 0; i < immediateCount; i++) {
        hydrateSingleTab(ordered[i], 80);
      }
      if (opts.keepOffscreenLaidOut) syncFragments();

      if (!opts.prewarmAll || ordered.length <= immediateCount) return;

      let nextIdx = immediateCount;
      const drainNext = () => {
        state.prewarmQueueTimer = null;
        state.prewarmIdleId = null;
        if (nextIdx >= ordered.length || !isNotDisplayNone(gestureHost)) return;
        if (state.active || state.animating) {
          state.prewarmQueueTimer = setTimeout(drainNext, 160);
          return;
        }
        hydrateSingleTab(ordered[nextIdx++], 100);
        if (opts.keepOffscreenLaidOut) syncFragments();
        if (nextIdx < ordered.length) {
          state.prewarmQueueTimer = setTimeout(() => {
            state.prewarmQueueTimer = null;
            if (typeof requestIdleCallback === 'function') {
              state.prewarmIdleId = requestIdleCallback(drainNext, { timeout: 220 });
            } else {
              drainNext();
            }
          }, 40);
        }
      };

      state.prewarmQueueTimer = setTimeout(() => {
        state.prewarmQueueTimer = null;
        if (typeof requestIdleCallback === 'function') {
          state.prewarmIdleId = requestIdleCallback(drainNext, { timeout: 220 });
        } else {
          drainNext();
        }
      }, 45);
    }

    function schedulePrewarm(delayMs) {
      if (opts.disableAutoPrewarm) return;
      cancelPrewarm();
      const wait = typeof delayMs === 'number' ? delayMs : (opts.prewarmAll ? 40 : 120);
      state.prewarmTimer = setTimeout(() => {
        state.prewarmTimer = null;
        if (opts.prewarmAll && wait <= 60) {
          runPrewarmNow();
        } else if (typeof requestIdleCallback === 'function') {
          state.prewarmIdleId = requestIdleCallback(() => runPrewarmNow(), { timeout: 260 });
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
        const restoreOffscreen = !preservePeekDisplay && opts.keepOffscreenLaidOut && state.peekWasOffscreen;
        resetPaneStyles(state.peekPane, (preservePeekDisplay || restoreOffscreen) ? null : state.peekSavedDisplay);
        if (restoreOffscreen) {
          state.peekPane.classList.add('vp-pane-offscreen');
          if (typeof state.peekPane.setAttribute === 'function') state.peekPane.setAttribute('aria-hidden', 'true');
        }
        if (typeof opts.cleanupPeekPane === 'function') {
          try { opts.cleanupPeekPane(state.peekPane, state.peekTab); } catch (e) {}
        }
      }
      if (typeof opts.onDragProgress === 'function') {
        try { opts.onDragProgress(0, state.currentTab, null, true); } catch (e) {}
      }
      clearSlidingFabs(state.touchedFabs);
      if (preservePeekDisplay) resetFabScrollVisibility();
      state.activePane = null;
      state.peekPane = null;
      state.peekSavedDisplay = null;
      state.peekWasOffscreen = false;
      state.peekScrollOffset = 0;
      state.peekScroller = null;
      state.peekDir = 0;
      state.peekIdx = -1;
      state.peekTab = null;
      state.animating = false;
      state.pendingCleanup = null;
      if (opts.keepOffscreenLaidOut) syncFragments();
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
        return { stageW, left: paneLeft, width: paneWidth, top: paneTop, paneTop, height: availH, useFixedHeight: true, scroller: null };
      }

      let visibleTop = paneTop;
      let activeScroller = null;
      if (stageRect && stageRect.height > 0) {
        const scrollerScrolls = !!(scroller && (scroller.scrollTop || 0) > 1);
        const scrollerRect = (scrollerScrolls && typeof scroller.getBoundingClientRect === 'function')
          ? scroller.getBoundingClientRect()
          : null;
        const winScrollY = (typeof window !== 'undefined' && (window.scrollY || window.pageYOffset || 0)) || 0;
        if (scrollerScrolls) activeScroller = scroller;
        else if (winScrollY > 1) activeScroller = window;
        const customClipTop = typeof opts.getClipTop === 'function' ? opts.getClipTop() : null;
        const clipTop = (typeof customClipTop === 'number' && !isNaN(customClipTop))
          ? customClipTop
          : (scrollerRect
            ? scrollerRect.top + (opts.stickyHeaderOffset || 0)
            : (opts.windowStickyOffset || 0));
        const topInStage = Math.round(clipTop - stageRect.top);
        if (topInStage > paneTop) {
          visibleTop = topInStage;
        }
      }

      const stageTopInWin = stageRect ? stageRect.top : 0;
      const visibleScreenTop = Math.max(0, stageTopInWin + visibleTop);
      const availH = Math.max(280, viewportH - visibleScreenTop);
      return { stageW, left: paneLeft, width: paneWidth, top: visibleTop, paneTop, height: availH, useFixedHeight: false, scroller: activeScroller };
    }

    function mountPeekPane(targetIdx, dir) {
      const targetTab = state.tabs[targetIdx];
      if (!targetTab) return null;

      if (state.peekPane && state.peekTab !== targetTab) {
        const restorePrevOffscreen = opts.keepOffscreenLaidOut && state.peekWasOffscreen;
        resetPaneStyles(state.peekPane, restorePrevOffscreen ? null : state.peekSavedDisplay);
        if (restorePrevOffscreen) {
          state.peekPane.classList.add('vp-pane-offscreen');
          if (typeof state.peekPane.setAttribute === 'function') state.peekPane.setAttribute('aria-hidden', 'true');
        }
        if (typeof opts.cleanupPeekPane === 'function') {
          try { opts.cleanupPeekPane(state.peekPane, state.peekTab); } catch (e) {}
        }
        state.peekPane = null;
        state.peekSavedDisplay = null;
        state.peekWasOffscreen = false;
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
      state.peekScrollOffset = (!geo.useFixedHeight && geo.top > geo.paneTop) ? (geo.top - geo.paneTop) : 0;
      state.peekScroller = geo.scroller || null;

      const wasOffscreen = !!(peekPane.classList && peekPane.classList.contains('vp-pane-offscreen'));
      state.peekWasOffscreen = wasOffscreen;
      if (wasOffscreen) {
        peekPane.classList.remove('vp-pane-offscreen');
        if (typeof peekPane.removeAttribute === 'function') peekPane.removeAttribute('aria-hidden');
      }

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
        peekPane.style.setProperty('position', 'absolute', 'important');
      } else {
        peekPane.style.display = peekDisplay;
        peekPane.style.visibility = 'visible';
        peekPane.style.position = 'absolute';
      }
      peekPane.style.top = `${geo.top}px`;
      peekPane.style.left = `${geo.left}px`;
      peekPane.style.width = `${geo.width}px`;
      peekPane.style.zIndex = '5';
      peekPane.style.willChange = 'transform';
      peekPane.style.pointerEvents = 'none';
      peekPane.style.overflow = 'hidden';
      peekPane.style.removeProperty('background');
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
          const restoreOff = opts.keepOffscreenLaidOut && state.peekWasOffscreen;
          resetPaneStyles(state.peekPane, restoreOff ? null : state.peekSavedDisplay);
          if (restoreOff) {
            state.peekPane.classList.add('vp-pane-offscreen');
            if (typeof state.peekPane.setAttribute === 'function') state.peekPane.setAttribute('aria-hidden', 'true');
          }
          if (typeof opts.cleanupPeekPane === 'function') {
            try { opts.cleanupPeekPane(state.peekPane, state.peekTab); } catch (e) {}
          }
          state.peekPane = null;
          state.peekSavedDisplay = null;
          state.peekWasOffscreen = false;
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
      syncSlidingFabs(
        resolveTabFabs(opts, state.currentTab),
        resolveTabFabs(opts, state.peekTab),
        clampedDx,
        clampedDx + dir * W,
        'none',
        state.touchedFabs
      );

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
      const releaseSpeed = Math.max(0.52, Math.abs(vx) * 0.9);
      const rawDur = shouldCommit
        ? clamp(Math.round(remainingPx / releaseSpeed), 360, 500)
        : clamp(Math.round(remainingPx / 0.8), 300, 420);
      const dur = prefersReducedMotion() ? 0 : rawDur;
      const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
      const transitionVal = dur > 0 ? `transform ${dur}ms ${easing}` : 'none';
      const fabTransVal = dur > 0 ? `translate ${dur}ms ${easing}` : 'none';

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
        const scrollOffset = willCommit ? (state.peekScrollOffset || 0) : 0;
        const scrollTarget = willCommit ? state.peekScroller : null;
        const startScrollPos = (scrollOffset > 0 && scrollTarget)
          ? (scrollTarget === window ? (window.scrollY || window.pageYOffset || 0) : (scrollTarget.scrollTop || 0))
          : 0;
        if (willCommit) {
          clearSlidingFabs(state.touchedFabs);
          try { opts.commitTab(targetTab); } catch (err) {}
          clearStageArtifacts(true);
          if (scrollOffset > 0 && scrollTarget) {
            try {
              const nextPos = Math.max(0, startScrollPos - scrollOffset);
              if (scrollTarget === window && typeof window.scrollTo === 'function') {
                window.scrollTo(0, nextPos);
              } else if (typeof scrollTarget.scrollTop === 'number') {
                scrollTarget.scrollTop = nextPos;
              }
            } catch (e) {}
          }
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
        syncSlidingFabs(resolveTabFabs(opts, state.currentTab), resolveTabFabs(opts, targetTab), -dir * W, 0, fabTransVal, state.touchedFabs);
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
        syncSlidingFabs(resolveTabFabs(opts, state.currentTab), resolveTabFabs(opts, targetTab), 0, dir * W, fabTransVal, state.touchedFabs);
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

      const dur = 420;
      const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
      setActiveButtonIndex(toIdx, true);
      if (ind) ind.sync(true, dur, false);
      if (typeof opts.onDragProgress === 'function') {
        try { opts.onDragProgress(1, fromTab, toTab, false); } catch (e) {}
      }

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
        const scrollOffset = state.peekScrollOffset || 0;
        const scrollTarget = state.peekScroller;
        const startScrollPos = (scrollOffset > 0 && scrollTarget)
          ? (scrollTarget === window ? (window.scrollY || window.pageYOffset || 0) : (scrollTarget.scrollTop || 0))
          : 0;
        clearSlidingFabs(state.touchedFabs);
        if (typeof onCommit === 'function') { try { onCommit(false); } catch (err) {} }
        clearStageArtifacts(true);
        if (scrollOffset > 0 && scrollTarget) {
          try {
            const nextPos = Math.max(0, startScrollPos - scrollOffset);
            if (scrollTarget === window && typeof window.scrollTo === 'function') {
              window.scrollTo(0, nextPos);
            } else if (typeof scrollTarget.scrollTop === 'number') {
              scrollTarget.scrollTop = nextPos;
            }
          } catch (e) {}
        }
        const postInd = getIndicator();
        if (postInd) postInd.sync(false);
        schedulePrewarm(140);
      };

      state.pendingCleanup = finalize;

      activePane.style.transition = 'none';
      activePane.style.transform = 'translate3d(0px, 0, 0)';
      peekPane.style.transition = 'none';
      peekPane.style.transform = `translate3d(${(dir * W).toFixed(1)}px, 0, 0)`;
      const fromFabs = resolveTabFabs(opts, fromTab);
      const toFabs = resolveTabFabs(opts, toTab);
      syncSlidingFabs(fromFabs, toFabs, 0, dir * W, 'none', state.touchedFabs);
      void activePane.offsetWidth;

      requestAnimationFrame(() => {
        if (doneCalled) return;
        activePane.style.transition = `transform ${dur}ms ${easing}`;
        peekPane.style.transition = `transform ${dur}ms ${easing}`;
        activePane.style.transform = `translate3d(${(-dir * W).toFixed(1)}px, 0, 0)`;
        peekPane.style.transform = 'translate3d(0px, 0, 0)';
        syncSlidingFabs(fromFabs, toFabs, -dir * W, 0, `translate ${dur}ms ${easing}`, state.touchedFabs);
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
      syncFragments,
      isAnimating: () => !!state.animating,
      syncIndicator: (animate) => { const ind = getIndicator(); if (ind) ind.sync(!!animate); }
    };

    _pagers.set(id, ctrl);
    if (opts.keepOffscreenLaidOut) syncFragments();
    schedulePrewarm(opts.prewarmAll ? 50 : 280);
    return ctrl;
  }

  let _vpResizeBound = false;
  if (isBrowserEnv() && typeof window.addEventListener === 'function' && !_vpResizeBound) {
    _vpResizeBound = true;
    let _vpResizeRaf = null;
    window.addEventListener('resize', () => {
      if (_vpResizeRaf !== null) return;
      const run = () => {
        _vpResizeRaf = null;
        _pagers.forEach((p) => { try { if (typeof p.syncFragments === 'function') p.syncFragments(); } catch (e) {} });
      };
      _vpResizeRaf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(run) : setTimeout(run, 32);
    }, { passive: true });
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

  function syncAllFragments() {
    _pagers.forEach((p) => { try { if (typeof p.syncFragments === 'function') p.syncFragments(); } catch (e) {} });
  }

  function prewarmVisible(delayMs) {
    _pagers.forEach((p) => {
      try {
        if (typeof p.syncFragments === 'function') p.syncFragments();
        if (typeof p.prewarm === 'function') p.prewarm(delayMs);
      } catch (e) {}
    });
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
    syncAllFragments,
    prewarmVisible,
    cancelAll,
    getPager,
    _canInnerHorizontalScroll: canInnerHorizontalScroll
  };

  if (typeof window !== 'undefined') window.SubtabPager = SubtabPager;
  if (typeof module !== 'undefined' && module.exports) module.exports = SubtabPager;
})();
