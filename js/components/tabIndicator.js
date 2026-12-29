/**
 * TabIndicator — Android Material 3 Elastic TabLayout & Sliding Pill Engine
 * =========================================================================
 * Zero external runtime dependencies. GPU-composited translate3d + scaleX.
 *
 * Modes:
 * - 'underline': Material 3 ElasticTabIndicatorInterpolator (leading edge ease-out,
 *   trailing edge ease-in) with subtle touch ripple burst for Box/Lab TabLayouts.
 * - 'pill': Smooth sliding background pill synced 1:1 with drag & click for Wiki/News.
 */
(function () {
  'use strict';

  const _indicators = new Set();
  let _globalResizeBound = false;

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

  function bindGlobalResize() {
    if (_globalResizeBound || !isBrowserEnv()) return;
    _globalResizeBound = true;
    let rafId = null;
    window.addEventListener('resize', () => {
      if (rafId !== null) return;
      const run = () => { rafId = null; syncAll(false); };
      rafId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(run) : setTimeout(run, 16);
    }, { passive: true });
  }

  function attachTabIndicator(opts) {
    if (!isBrowserEnv() || !opts || !opts.bar) return null;
    const bar = opts.bar;
    const btnSelector = opts.btnSelector || 'button';
    const mode = opts.mode === 'pill' ? 'pill' : 'underline';
    const insetRatio = typeof opts.insetRatio === 'number' ? opts.insetRatio : (mode === 'underline' ? 0.16 : 0);
    const indicatorClass = opts.indicatorClass || (mode === 'underline' ? 'tablayout-ink-indicator' : 'subtab-pill-indicator');
    const hostClass = mode === 'underline' ? 'has-tablayout-indicator' : 'has-tab-indicator';

    if (bar._subtabIndicatorCtrl) {
      bar._subtabIndicatorCtrl.ensureMounted();
      bar._subtabIndicatorCtrl.sync(false);
      return bar._subtabIndicatorCtrl;
    }

    bar.classList.add(hostClass);
    let indicatorEl = bar.querySelector('.' + indicatorClass);
    if (!indicatorEl) {
      indicatorEl = document.createElement('span');
      indicatorEl.className = indicatorClass;
      indicatorEl.setAttribute('aria-hidden', 'true');
      bar.appendChild(indicatorEl);
    }

    let currentRect = null;
    let hasMeasured = false;
    let animRafId = null;
    let resizeObs = null;

    function getButtons() {
      return Array.from(bar.querySelectorAll(btnSelector));
    }

    function measureBtn(btn) {
      if (!btn) return null;
      const w = btn.offsetWidth || 0;
      const h = btn.offsetHeight || 0;
      if (w <= 0) return null;
      const inset = mode === 'underline' ? Math.round(w * insetRatio) : 0;
      return { left: (btn.offsetLeft || 0) + inset, top: btn.offsetTop || 0, width: Math.max(8, w - inset * 2), height: h };
    }

    function applyRect(r) {
      if (!r || !indicatorEl) return;
      currentRect = { left: r.left, top: r.top, width: r.width, height: r.height };
      if (mode === 'underline') {
        indicatorEl.style.transform = `translate3d(${r.left.toFixed(2)}px, 0, 0) scaleX(${r.width.toFixed(2)})`;
        indicatorEl.style.opacity = r.width > 0 ? '1' : '0';
      } else {
        indicatorEl.style.transform = `translate3d(${r.left.toFixed(2)}px, ${r.top.toFixed(2)}px, 0)`;
        indicatorEl.style.width = `${r.width.toFixed(2)}px`;
        indicatorEl.style.height = `${r.height.toFixed(2)}px`;
        indicatorEl.style.opacity = r.width > 0 ? '1' : '0';
      }
    }

    function interpolateElastic(fromR, toR, rawT, smoothSettle, curvePower) {
      const t = clamp(rawT, 0, 1);
      if (mode === 'underline' && !smoothSettle) {
        const acc = 1 - Math.cos((t * Math.PI) / 2);
        const dec = Math.sin((t * Math.PI) / 2);
        const movingRight = toR.left >= fromR.left;
        const fromRight = fromR.left + fromR.width;
        const toRight = toR.left + toR.width;
        const left = fromR.left + (toR.left - fromR.left) * (movingRight ? acc : dec);
        const right = fromRight + (toRight - fromRight) * (movingRight ? dec : acc);
        return { left, top: toR.top, width: Math.max(8, right - left), height: toR.height };
      }
      const p = (typeof curvePower === 'number' && curvePower >= 1.1 && curvePower <= 4) ? curvePower : 3;
      const eased = 1 - Math.pow(1 - t, p);
      return {
        left: fromR.left + (toR.left - fromR.left) * eased,
        top: fromR.top + (toR.top - fromR.top) * eased,
        width: fromR.width + (toR.width - fromR.width) * eased,
        height: fromR.height + (toR.height - fromR.height) * eased
      };
    }

    function cancelAnim() {
      if (animRafId !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(animRafId);
      }
      animRafId = null;
    }

    function spawnRipple(btn, clientX, clientY) {
      if (mode !== 'underline' || prefersReducedMotion() || !btn || typeof btn.getBoundingClientRect !== 'function') return;
      try {
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const ripple = document.createElement('span');
        ripple.className = 'tablayout-ripple-burst';
        const size = Math.max(rect.width, rect.height) * 1.35;
        const x = (typeof clientX === 'number' && clientX > 0 ? clientX - rect.left : rect.width / 2) - size / 2;
        const y = (typeof clientY === 'number' && clientY > 0 ? clientY - rect.top : rect.height / 2) - size / 2;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        btn.appendChild(ripple);
        setTimeout(() => { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 420);
      } catch (e) {}
    }

    const onBarPointerDown = (e) => {
      if (mode !== 'underline') return;
      const btn = e.target && typeof e.target.closest === 'function' ? e.target.closest(btnSelector) : null;
      if (btn && bar.contains(btn)) spawnRipple(btn, e.clientX, e.clientY);
    };
    bar.addEventListener('pointerdown', onBarPointerDown, { passive: true });

    function ensureMounted() {
      bar.classList.add(hostClass);
      if (!indicatorEl || !indicatorEl.isConnected || indicatorEl.parentNode !== bar) {
        indicatorEl = bar.querySelector('.' + indicatorClass);
        if (!indicatorEl) {
          indicatorEl = document.createElement('span');
          indicatorEl.className = indicatorClass;
          indicatorEl.setAttribute('aria-hidden', 'true');
          bar.appendChild(indicatorEl);
        }
      }
    }

    function sync(animate, customDuration, smoothSettle, customPower) {
      if (!bar.isConnected) { destroy(); return; }
      ensureMounted();
      cancelAnim();
      const btns = getButtons();
      const activeBtn = btns.find((b) => b.classList.contains('active')) || btns[0];
      const targetRect = measureBtn(activeBtn);
      if (!targetRect) return;

      const shouldAnimate = !!(animate && hasMeasured && currentRect && !prefersReducedMotion() && typeof requestAnimationFrame === 'function');
      if (!shouldAnimate) {
        hasMeasured = true;
        applyRect(targetRect);
        return;
      }

      const startRect = { ...currentRect };
      if (
        Math.abs(startRect.left - targetRect.left) < 0.5 &&
        Math.abs(startRect.width - targetRect.width) < 0.5 &&
        Math.abs(startRect.top - targetRect.top) < 0.5
      ) {
        applyRect(targetRect);
        return;
      }

      const duration = (typeof customDuration === 'number' && customDuration > 0)
        ? customDuration
        : (mode === 'underline' ? 190 : 180);
      const startTime = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
      const step = (now) => {
        const ts = typeof now === 'number' ? now : Date.now();
        const rawT = clamp((ts - startTime) / duration, 0, 1);
        applyRect(interpolateElastic(startRect, targetRect, rawT, !!smoothSettle, customPower));
        if (rawT < 1) { animRafId = requestAnimationFrame(step); }
        else { animRafId = null; applyRect(targetRect); }
      };
      animRafId = requestAnimationFrame(step);
    }

    function setProgress(fromIdx, toIdx, progress) {
      cancelAnim();
      const btns = getButtons();
      const fromR = measureBtn(btns[fromIdx]);
      const toR = measureBtn(btns[toIdx]);
      if (!fromR || !toR) return;
      hasMeasured = true;
      const t = clamp(progress, 0, 1);
      if (mode === 'underline') {
        applyRect(interpolateElastic(fromR, toR, t));
      } else {
        applyRect({
          left: fromR.left + (toR.left - fromR.left) * t,
          top: fromR.top + (toR.top - fromR.top) * t,
          width: fromR.width + (toR.width - fromR.width) * t,
          height: fromR.height + (toR.height - fromR.height) * t
        });
      }
    }

    function setEdgeTension(activeIdx, ratio) {
      cancelAnim();
      const btns = getButtons();
      const baseR = measureBtn(btns[activeIdx]);
      if (!baseR) return;
      hasMeasured = true;
      const shift = clamp(ratio, -0.25, 0.25) * 18;
      applyRect({ left: baseR.left + shift, top: baseR.top, width: Math.max(8, baseR.width - Math.abs(shift) * 0.25), height: baseR.height });
    }

    function destroy() {
      cancelAnim();
      bar.removeEventListener('pointerdown', onBarPointerDown);
      if (resizeObs) {
        try { resizeObs.disconnect(); } catch (e) {}
        resizeObs = null;
      }
      _indicators.delete(ctrl);
      if (bar._subtabIndicatorCtrl === ctrl) delete bar._subtabIndicatorCtrl;
    }

    const ctrl = { bar, mode, ensureMounted, sync, setProgress, setEdgeTension, destroy };
    bar._subtabIndicatorCtrl = ctrl;
    _indicators.add(ctrl);
    bindGlobalResize();

    if (typeof ResizeObserver === 'function') {
      try {
        resizeObs = new ResizeObserver(() => { if (animRafId === null) sync(false); });
        resizeObs.observe(bar);
      } catch (e) {}
    }

    sync(false);
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => sync(false));
    return ctrl;
  }

  function syncAll(animate) {
    _indicators.forEach((ind) => { try { ind.sync(!!animate); } catch (e) {} });
  }

  /* ─── Shared ViewPager2 DOM, Overlay & Image Prewarm Helpers ─── */
  const EXCLUDED_TARGET_SELECTOR = [
    'input', 'textarea', 'select', 'option', '[contenteditable="true"]',
    '.custom-select-dropdown', '.custom-select-options',
    '.sidebar-bookmark-handle', '.sidebar-fab-btn',
    '.box-fab-container', '.box-fab-btn',
    '.ladder-recipe-highlight-fab', '.back-to-top-btn',
    '.wiki-subnav-bar', '.box-subnav-bar', '.lab-subnav-bar',
    '.news-category-tags', '.news-timeline-container',
    '.island-nav-strip', '.wiki-filter-pills',
    '.bottom-dock', '.mobile-app-header', '.app-header',
    '.box-auth-overlay', '.berry-slider', '.rf-slider'
  ].join(', ');

  const BLOCKING_MODAL_IDS = [
    'pokedex-detail-modal', 'settings-modal', 'box-edit-modal', 'box-conflict-modal',
    'box-batch-summary-modal', 'box-delete-confirm-modal', 'box-guide-lightbox-modal',
    'ladder-recipe-modal', 'wiki-item-detail-modal', 'wiki-ingredient-ranking-modal',
    'wiki-skill-ranking-modal', 'lab-picker-modal', 'lab-recipe-picker-modal'
  ];

  const _decodedImageUrls = new Set();
  const _prewarmedPanes = typeof WeakMap === 'function' ? new WeakMap() : null;

  function prewarmPaneImages(pane, maxCount) {
    if (!pane || typeof pane.querySelectorAll !== 'function') return;
    try {
      if (typeof navigator !== 'undefined' && navigator.connection && navigator.connection.saveData) return;
    } catch (e) {}
    const decodeBudget = typeof maxCount === 'number' ? maxCount : 80;
    const eagerCap = 120;
    const imgs = pane.querySelectorAll('img');
    if (!imgs || !imgs.length) return;
    if (_prewarmedPanes && _prewarmedPanes.get(pane) === imgs.length) {
      let hasLazy = false;
      const checkLim = Math.min(imgs.length, eagerCap);
      for (let i = 0; i < checkLim; i++) {
        const im = imgs[i];
        if (im && (im.loading === 'lazy' || (typeof im.getAttribute === 'function' && im.getAttribute('loading') === 'lazy'))) {
          hasLazy = true;
          break;
        }
      }
      if (!hasLazy) return;
    }
    let decodedCount = 0;
    const eagerLimit = Math.min(imgs.length, eagerCap);
    for (let i = 0; i < eagerLimit; i++) {
      const img = imgs[i];
      if (!img) continue;
      if (img.loading === 'lazy') {
        try { img.loading = 'eager'; } catch (e) {}
      }
      if (typeof img.removeAttribute === 'function' && img.getAttribute && img.getAttribute('loading') === 'lazy') {
        try { img.removeAttribute('loading'); } catch (e) {}
      }
      if (decodedCount >= decodeBudget) continue;
      const src = img.currentSrc || (typeof img.getAttribute === 'function' ? img.getAttribute('src') : img.src) || '';
      if (typeof img.decode === 'function' && !img.complete) {
        try { img.decode().catch(() => {}); } catch (e) {}
      }
      if (src && !src.startsWith('data:') && !_decodedImageUrls.has(src)) {
        _decodedImageUrls.add(src);
        if (_decodedImageUrls.size > 2500) {
          let pruned = 0;
          for (const oldKey of _decodedImageUrls) {
            _decodedImageUrls.delete(oldKey);
            if (++pruned >= 300) break;
          }
        }
        decodedCount++;
        try {
          if (typeof Image === 'function') {
            const loader = new Image();
            loader.decoding = 'async';
            loader.src = src;
            if (typeof loader.decode === 'function') loader.decode().catch(() => {});
          }
        } catch (e) {}
      }
    }
    if (_prewarmedPanes) _prewarmedPanes.set(pane, imgs.length);
  }

  function isElementDisplayed(el) {
    if (!el || !el.style) return false;
    if (el.style.display === 'none') return false;
    const hasCS = typeof window !== 'undefined' && typeof window.getComputedStyle === 'function';
    if (hasCS) {
      try {
        const s = window.getComputedStyle(el);
        if (!s || s.display === 'none' || s.visibility === 'hidden') return false;
      } catch (e) {}
    }
    let parent = el.parentElement;
    while (parent && parent !== document.body && parent !== document.documentElement) {
      if (parent.style && parent.style.display === 'none') return false;
      if (hasCS) {
        try {
          const ps = window.getComputedStyle(parent);
          if (ps && (ps.display === 'none' || ps.visibility === 'hidden')) return false;
        } catch (e) {}
      }
      parent = parent.parentElement;
    }
    return true;
  }

  function isNotDisplayNone(el) {
    if (!el || !el.style) return false;
    if (el.style.display === 'none') return false;
    const hasCS = typeof window !== 'undefined' && typeof window.getComputedStyle === 'function';
    let curr = el;
    while (curr && curr !== document.body && curr !== document.documentElement) {
      if (curr.style && curr.style.display === 'none') return false;
      if (hasCS) {
        try {
          const cs = window.getComputedStyle(curr);
          if (cs && cs.display === 'none') return false;
        } catch (e) {}
      }
      curr = curr.parentElement;
    }
    return true;
  }

  function isOverlayBlocking() {
    if (!isBrowserEnv()) return false;
    if (document.body && document.body.classList) {
      const cl = document.body.classList;
      if (
        cl.contains('overlay-open') || cl.contains('modal-open') ||
        cl.contains('pokedex-modal-open') || cl.contains('ing-rank-modal-open') ||
        cl.contains('skill-ranking-modal-open')
      ) return true;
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

  function _resolveTabFabs(opts, tabId) {
    if (!opts || typeof opts.getTabFabs !== 'function' || !tabId) return [];
    try {
      const list = opts.getTabFabs(tabId);
      return Array.isArray(list) ? list.filter((el) => el && el.style) : [];
    } catch (e) {
      return [];
    }
  }

  function syncSlidingFabs(activeFabs, peekFabs, activeDx, peekDx, transitionVal, touchedMap) {
    const tVal = transitionVal || 'none';
    const applyTo = (list, dx) => {
      for (let i = 0; i < list.length; i++) {
        const el = list[i];
        if (!el || !el.style || el.classList.contains('drawer-open') || el.classList.contains('fab-dragging')) continue;
        if (touchedMap && !touchedMap.has(el)) {
          touchedMap.set(el, {
            display: el.style.getPropertyValue ? el.style.getPropertyValue('display') : (el.style.display || ''),
            displayPrio: el.style.getPropertyPriority ? el.style.getPropertyPriority('display') : '',
            opacity: el.style.getPropertyValue ? el.style.getPropertyValue('opacity') : (el.style.opacity || ''),
            opacityPrio: el.style.getPropertyPriority ? el.style.getPropertyPriority('opacity') : '',
            visibility: el.style.getPropertyValue ? el.style.getPropertyValue('visibility') : (el.style.visibility || ''),
            visibilityPrio: el.style.getPropertyPriority ? el.style.getPropertyPriority('visibility') : ''
          });
        }
        el.classList.add('fab-vp-sliding');
        if (typeof el.style.setProperty === 'function') {
          el.style.setProperty('display', 'flex', 'important');
          el.style.setProperty('opacity', '1', 'important');
          el.style.setProperty('visibility', 'visible', 'important');
        } else {
          el.style.display = 'flex';
          el.style.opacity = '1';
          el.style.visibility = 'visible';
        }
        el.style.transition = tVal;
        el.style.translate = `${dx.toFixed(1)}px 0px`;
      }
    };
    applyTo(activeFabs, activeDx);
    applyTo(peekFabs, peekDx);
  }

  function clearSlidingFabs(touchedMap) {
    if (!touchedMap || typeof touchedMap.forEach !== 'function') return;
    touchedMap.forEach((saved, el) => {
      if (!el || !el.style) return;
      el.classList.remove('fab-vp-sliding');
      el.style.removeProperty('translate');
      el.style.removeProperty('transition');
      const restore = (prop, val, prio) => {
        if (val) {
          if (typeof el.style.setProperty === 'function') el.style.setProperty(prop, val, prio || '');
          else el.style[prop] = val;
        } else {
          el.style.removeProperty(prop);
        }
      };
      if (saved) {
        restore('display', saved.display, saved.displayPrio);
        restore('opacity', saved.opacity, saved.opacityPrio);
        restore('visibility', saved.visibility, saved.visibilityPrio);
      } else {
        el.style.removeProperty('display');
        el.style.removeProperty('opacity');
        el.style.removeProperty('visibility');
      }
    });
    touchedMap.clear();
  }

  function resetFabScrollVisibility() {
    if (typeof document !== 'undefined' && document.body && document.body.classList) {
      document.body.classList.remove('fab-scroll-hidden');
    }
  }

  let _fabScrollAutoHideBound = false;
  function _bindFabScrollAutoHide() {
    if (_fabScrollAutoHideBound || typeof document === 'undefined' || typeof window === 'undefined') return;
    _fabScrollAutoHideBound = true;
    const _lastScrollMap = typeof WeakMap === 'function' ? new WeakMap() : null;
    const IGNORE_SCROLL_SEL = '.modal-overlay, .settings-modal-overlay, .filter-sidebar, .custom-select-menu, .box-auth-overlay, .wiki-subnav-tabs, .news-category-tags, .lab-subnav-bar, .sidebar-bookmark-handle, .sidebar-fab-btn, .box-fab-container, .ladder-recipe-highlight-fab';

    let isTouching = false;
    let touchCanScroll = false;
    let lastTouchY = 0;
    let lastTouchX = 0;
    let accumDy = 0;

    function findVerticalScroller(startEl) {
      let cur = startEl && startEl.nodeType === 3 ? startEl.parentElement : startEl;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        if (cur.scrollHeight - cur.clientHeight > 24) {
          try {
            const ov = window.getComputedStyle(cur).overflowY;
            if (ov === 'auto' || ov === 'scroll' || ov === 'overlay') return cur;
          } catch (e) {
            return cur;
          }
        }
        cur = cur.parentElement;
      }
      const docEl = document.documentElement;
      if (docEl && (docEl.scrollHeight - (window.innerHeight || 0)) > 24) return docEl;
      return null;
    }

    const onTouchStart = (ev) => {
      if (!document.body || !document.body.classList || !document.body.classList.contains('mobile-h5-app')) return;
      if (!ev || !ev.touches || ev.touches.length !== 1) return;
      const rawTarget = ev.target && ev.target.nodeType === 3 ? ev.target.parentElement : ev.target;
      if (rawTarget && typeof rawTarget.closest === 'function' && rawTarget.closest(IGNORE_SCROLL_SEL)) {
        isTouching = false;
        touchCanScroll = false;
        return;
      }
      isTouching = true;
      touchCanScroll = !!findVerticalScroller(rawTarget);
      lastTouchY = ev.touches[0].clientY;
      lastTouchX = ev.touches[0].clientX;
      accumDy = 0;
    };

    const onTouchMove = (ev) => {
      if (!isTouching || !touchCanScroll) return;
      if (!document.body || !document.body.classList || !document.body.classList.contains('mobile-h5-app')) return;
      if (!ev || !ev.touches || ev.touches.length !== 1) return;
      if (document.querySelector('.vp-stage-active, .fab-dragging')) return;

      const curY = ev.touches[0].clientY;
      const curX = ev.touches[0].clientX;
      const stepY = curY - lastTouchY;
      const stepX = curX - lastTouchX;
      lastTouchY = curY;
      lastTouchX = curX;

      if (Math.abs(stepY) < 0.5 || Math.abs(stepX) > Math.abs(stepY) * 1.4) return;

      // Instant direction-reversal reset within a single unbroken touch gesture
      if (accumDy !== 0 && ((stepY > 0) !== (accumDy > 0))) {
        accumDy = stepY;
      } else {
        accumDy += stepY;
      }

      if (accumDy <= -8) {
        document.body.classList.add('fab-scroll-hidden');
      } else if (accumDy >= 6) {
        document.body.classList.remove('fab-scroll-hidden');
      }
    };

    const onTouchEnd = () => {
      isTouching = false;
      touchCanScroll = false;
      accumDy = 0;
    };

    const onAnyScroll = (ev) => {
      if (!document.body || !document.body.classList || !document.body.classList.contains('mobile-h5-app')) return;
      const rawTarget = ev && ev.target ? ev.target : window;
      const isWin = rawTarget === window || rawTarget === document || rawTarget === document.documentElement || rawTarget === document.body;
      let curTop = 0;
      let canVertScroll = false;
      let keyObj = window;

      if (isWin) {
        const docEl = document.documentElement;
        curTop = window.scrollY || window.pageYOffset || (docEl ? docEl.scrollTop : 0) || 0;
        const maxScroll = (docEl ? docEl.scrollHeight : 0) - (window.innerHeight || 0);
        canVertScroll = maxScroll > 24;
      } else if (rawTarget && rawTarget.nodeType === 1) {
        if (typeof rawTarget.closest === 'function' && rawTarget.closest(IGNORE_SCROLL_SEL)) return;
        curTop = rawTarget.scrollTop || 0;
        canVertScroll = (rawTarget.scrollHeight - rawTarget.clientHeight) > 24;
        keyObj = rawTarget;
      } else {
        return;
      }

      if (!canVertScroll) return;
      const prevTop = _lastScrollMap && _lastScrollMap.has(keyObj) ? _lastScrollMap.get(keyObj) : curTop;
      if (_lastScrollMap) _lastScrollMap.set(keyObj, curTop);
      const deltaY = curTop - prevTop;

      if (curTop <= 16) {
        document.body.classList.remove('fab-scroll-hidden');
        return;
      }
      if (isTouching) return; // Active finger trajectory is handled in real time by touchmove
      if (deltaY >= 10 && curTop > 20) {
        if (document.querySelector('.fab-dragging')) return;
        document.body.classList.add('fab-scroll-hidden');
      } else if (deltaY <= -6) {
        document.body.classList.remove('fab-scroll-hidden');
      }
    };

    if (typeof document.addEventListener === 'function') {
      document.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });
      document.addEventListener('touchmove', onTouchMove, { capture: true, passive: true });
      document.addEventListener('touchend', onTouchEnd, { capture: true, passive: true });
      document.addEventListener('touchcancel', onTouchEnd, { capture: true, passive: true });
      document.addEventListener('scroll', onAnyScroll, { capture: true, passive: true });
    }
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('scroll', onAnyScroll, { passive: true });
      window.addEventListener('hashchange', resetFabScrollVisibility, { passive: true });
    }
  }

  /* ─── Android ViewPager2-style Velocity Tracker & C1 Settle Physics ─── */
  function computeSwipeVelocity(samples, now) {
    if (!Array.isArray(samples) || samples.length < 2) return 0;
    let lastIdx = samples.length - 1;
    let last = samples[lastIdx];
    if (typeof now === 'number' && (now - last.t) > 100) return 0;

    // Stationary hold before release (>=45ms with <2px motion) means zero residual momentum
    if ((last.t - samples[lastIdx - 1].t) >= 45 && Math.abs(last.x - samples[lastIdx - 1].x) < 2) {
      return 0;
    }

    // Ignore final micro lift-jitter frame (<1.5px within <=12ms right before touchend)
    if (lastIdx >= 2) {
      const prev = samples[lastIdx - 1];
      const prev2 = samples[lastIdx - 2];
      if ((last.t - prev.t) <= 12 && Math.abs(last.x - prev.x) < 1.5 && (prev.t - prev2.t) <= 45) {
        lastIdx--;
        last = prev;
      }
    }

    let tailSign = 0;
    for (let i = lastIdx - 1; i >= 0; i--) {
      const diff = last.x - samples[i].x;
      if (Math.abs(diff) >= 1.5) {
        tailSign = Math.sign(diff);
        break;
      }
    }
    if (!tailSign) tailSign = Math.sign(last.x - samples[lastIdx - 1].x);

    let startIdx = lastIdx - 1;
    for (let i = lastIdx - 1; i >= 0; i--) {
      if ((last.t - samples[i].t) > 85) break;
      if (i < lastIdx - 1) {
        const segDx = samples[i + 1].x - samples[i].x;
        if (tailSign !== 0 && Math.abs(segDx) >= 4 && Math.sign(segDx) !== tailSign) break;
      }
      startIdx = i;
    }

    const totalDx = last.x - samples[startIdx].x;
    const totalDt = last.t - samples[startIdx].t;
    const vWindow = totalDt >= 1
      ? totalDx / totalDt
      : (Math.abs(totalDx) < 1 ? 0 : totalDx / 16);

    let velocity = vWindow;
    const recentIdx = Math.max(startIdx, lastIdx - 2);
    const recentDt = last.t - samples[recentIdx].t;
    if (recentIdx > startIdx && recentDt >= 4) {
      const vRecent = (last.x - samples[recentIdx].x) / recentDt;
      if (vWindow === 0 || Math.sign(vRecent) === Math.sign(vWindow)) {
        velocity = vRecent * 0.65 + vWindow * 0.35;
      }
    }
    return clamp(velocity, -6, 6);
  }

  function computeSettleAnimation(remainingPx, stageWidth, vToward, isCommit) {
    const R = Math.max(0, remainingPx || 0);
    if (R < 1) return { duration: 0, easing: 'linear', curvePower: 1 };
    const W = Math.max(100, stageWidth || 375);
    const vPos = Math.max(0, vToward || 0);
    const widthScale = clamp(W / 390, 0.85, 1.5);
    const vBase = (isCommit ? 1.05 : 1.15) * widthScale;
    const vEff = Math.max(vBase, vPos);
    const decelFactor = 1.55;
    const minDur = isCommit ? 75 : 70;
    const maxDur = isCommit ? 360 : 300;
    const duration = clamp(Math.round((R * decelFactor) / vEff), minDur, maxDur);

    const rawK = vPos > 0.15
      ? (vPos * duration) / R
      : (1.2 + (vPos / 0.15) * 0.3);
    const k = clamp(rawK, 1.2, 3.5);
    let x1 = clamp(0.42 - (k - 1.2) * 0.095, 0.18, 0.42);
    const y1 = clamp(x1 * k, 0.38, 0.98);
    x1 = clamp(y1 / k, 0.16, 0.44);
    const x2 = clamp(0.46 - (k - 1.2) * 0.08, 0.28, 0.48);

    return {
      duration,
      easing: `cubic-bezier(${x1.toFixed(3)}, ${y1.toFixed(3)}, ${x2.toFixed(3)}, 1)`,
      curvePower: Number(clamp(k, 1.4, 3.5).toFixed(2))
    };
  }

  _bindFabScrollAutoHide();

  const TabIndicator = {
    attachTabIndicator,
    syncAll,
    resetFabScrollVisibility,
    _helpers: {
      EXCLUDED_TARGET_SELECTOR,
      prewarmPaneImages,
      isElementDisplayed,
      isNotDisplayNone,
      isOverlayBlocking,
      canInnerHorizontalScroll,
      resolveTabFabs: _resolveTabFabs,
      syncSlidingFabs,
      clearSlidingFabs,
      resetFabScrollVisibility,
      computeSwipeVelocity,
      computeSettleAnimation
    }
  };
  if (typeof window !== 'undefined') window.TabIndicator = TabIndicator;
  if (typeof module !== 'undefined' && module.exports) module.exports = TabIndicator;
})();
