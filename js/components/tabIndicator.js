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

    function interpolateElastic(fromR, toR, rawT, smoothSettle) {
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
      const eased = 1 - Math.pow(1 - t, 3);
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

    function sync(animate, customDuration, smoothSettle) {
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
        applyRect(interpolateElastic(startRect, targetRect, rawT, !!smoothSettle));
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

  const TabIndicator = { attachTabIndicator, syncAll };
  if (typeof window !== 'undefined') window.TabIndicator = TabIndicator;
  if (typeof module !== 'undefined' && module.exports) module.exports = TabIndicator;
})();
