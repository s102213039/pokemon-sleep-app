/**
 * js/core/historyRouter.js — SPA History Stack & Mobile Back-Button Router
 * =========================================================================
 * Built on the established open-source `history` (v5, Remix / React Training)
 * library, bundled offline via esbuild into `js/core/historyRouter.min.js`.
 *
 * Mobile Back-Button Priority Contract (User-Gesture-Armed 3-Slot Model):
 *   To comply with Chromium's History Manipulation Intervention
 *   (`should_skip_on_back_forward_ui_`), `init()` NEVER calls `history.push()`
 *   without user activation. Instead:
 *     - slot 0 (`exit-sentinel`): initialized via `history.replace()`
 *     - slot 1 (`home-guard`, `/pokemon`): pushed on first real user gesture
 *     - slot 2 (`tab-route`, non-Pokedex tab): pushed on user tab switch;
 *       switching between non-Pokedex tabs replaces slot 2 in place.
 *
 *   1. If any overlay is open (popover, dropdown, modal, lightbox, bottom sheet,
 *      or mobile filter sidebar drawer), pressing Back closes the topmost overlay
 *      and preserves the current route.
 *   2. Otherwise, if on any tab other than the Home/Pokedex tab (`/pokemon`),
 *      pressing Back pops slot 2 -> slot 1 and returns directly to `/pokemon`
 *      (never exiting directly to the home screen).
 *   3. Only when already on the Home/Pokedex tab (`/pokemon`) with no open overlays:
 *      - Pressing Back pops slot 1 -> slot 0, shows a localized exit toast, and
 *        stays at slot 0 during the 2-second window.
 *      - A rapid 2nd Back within 2s natively exits the app.
 *      - If >2s elapses (or the user touches the screen), the exit window resets
 *        and slot 1 (`home-guard`) is re-armed so any slow Back is treated as a
 *        fresh, independent 1st press (never cumulative).
 */
'use strict';

const historyLib = require('history');
const { createHashHistory, createMemoryHistory, Action } = historyLib;

const VALID_MAIN_TABS = ['pokemon', 'recipes', 'wiki', 'box', 'news'];
const VALID_WIKI_SUBTABS = ['ingredients', 'skills_ladder', 'ratings', 'skills', 'subskills', 'values', 'islands', 'items'];
const VALID_BOX_SUBTABS = ['list', 'lab'];
const ROOT_ROUTE = '/pokemon';
const DEFAULT_DOUBLE_BACK_WINDOW_MS = 2000;

/**
 * Parse a route string or hash (e.g. '#wiki/islands', '/box/lab', 'recipes', '#pokedex')
 * into canonical `{ tab, sub, route }`.
 */
function parseRoute(raw) {
  const clean = String(raw || '').replace(/^#/, '').replace(/^\/+/, '').split('?')[0].trim();
  if (!clean) {
    return { tab: 'pokemon', sub: '', route: ROOT_ROUTE };
  }
  let main = '';
  let sub = '';
  const slashIdx = clean.indexOf('/');
  if (slashIdx !== -1) {
    main = clean.slice(0, slashIdx);
    sub = clean.slice(slashIdx + 1);
  } else {
    const underIdx = clean.indexOf('_');
    if (underIdx !== -1) {
      main = clean.slice(0, underIdx);
      sub = clean.slice(underIdx + 1);
    } else {
      main = clean;
    }
  }
  if (main === 'pokedex') main = 'pokemon';
  if (!VALID_MAIN_TABS.includes(main)) {
    return { tab: 'pokemon', sub: '', route: ROOT_ROUTE };
  }
  if (main === 'wiki') {
    const validSub = VALID_WIKI_SUBTABS.includes(sub) ? sub : 'skills';
    const route = validSub === 'skills' ? '/wiki' : `/wiki/${validSub}`;
    return { tab: 'wiki', sub: validSub, route };
  }
  if (main === 'box') {
    const validSub = VALID_BOX_SUBTABS.includes(sub) ? sub : 'list';
    const route = validSub === 'list' ? '/box' : `/box/${validSub}`;
    return { tab: 'box', sub: validSub, route };
  }
  return { tab: main, sub: '', route: `/${main}` };
}

function normalizeRoute(raw) {
  return parseRoute(raw).route;
}

function isElementVisible(el) {
  if (!el) return false;
  const styleDisplay = el.style && typeof el.style.display === 'string' ? el.style.display : '';
  const hasActiveClass = !!(el.classList && (el.classList.contains('active') || el.classList.contains('open')));
  if (styleDisplay === 'none') return false;
  if (styleDisplay && styleDisplay !== 'none') return true;
  if (hasActiveClass) return true;
  return false;
}

function isMobileViewport(win, doc) {
  if (doc && doc.body && doc.body.classList && doc.body.classList.contains('mobile-h5-app')) {
    return true;
  }
  if (win && typeof win.innerWidth === 'number' && win.innerWidth > 0 && win.innerWidth <= 1024) {
    return true;
  }
  return false;
}

function getLocalizedExitToastText(win) {
  try {
    if (win && win.I18N && typeof win.I18N.t === 'function') {
      const translated = win.I18N.t('common.back_exit_toast');
      if (translated && translated !== 'common.back_exit_toast') {
        return translated;
      }
    }
    const lang = (win && win.I18N && typeof win.I18N.getLanguage === 'function')
      ? win.I18N.getLanguage()
      : (win && win.I18N && typeof win.I18N.getLang === 'function')
        ? win.I18N.getLang()
        : (win && win.document && win.document.documentElement && win.document.documentElement.lang) || 'zh-TW';
    if (lang === 'en-US' || String(lang).toLowerCase().startsWith('en')) {
      return 'Press back again to exit';
    }
    if (lang === 'zh-CN') {
      return '再按一次返回键退出';
    }
  } catch (e) {}
  return '再按一次返回鍵退出';
}

function defaultShowExitToast(message, win, doc, durationMs) {
  if (!doc || !doc.body || typeof doc.createElement !== 'function') return null;
  let el = typeof doc.getElementById === 'function' ? doc.getElementById('app-exit-toast') : null;
  if (!el) {
    el = doc.createElement('div');
    el.id = 'app-exit-toast';
    el.className = 'app-exit-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.style.position = 'fixed';
    el.style.left = '50%';
    el.style.bottom = 'calc(84px + env(safe-area-inset-bottom, 0px))';
    el.style.transform = 'translateX(-50%)';
    el.style.zIndex = '99999';
    el.style.padding = '10px 18px';
    el.style.borderRadius = '999px';
    el.style.background = 'rgba(15, 23, 42, 0.92)';
    el.style.color = '#f8fafc';
    el.style.fontSize = '13px';
    el.style.fontWeight = '600';
    el.style.letterSpacing = '0.02em';
    el.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.35)';
    el.style.border = '1px solid rgba(148, 163, 184, 0.28)';
    el.style.pointerEvents = 'none';
    el.style.whiteSpace = 'nowrap';
    el.style.transition = 'opacity 0.2s ease';
    doc.body.appendChild(el);
  }
  el.textContent = message;
  el.style.display = 'block';
  el.style.opacity = '1';
  if (el._hideTimer) {
    clearTimeout(el._hideTimer);
  }
  const hideDelay = typeof durationMs === 'number' ? durationMs : DEFAULT_DOUBLE_BACK_WINDOW_MS;
  el._hideTimer = setTimeout(() => {
    if (!el) return;
    el.style.opacity = '0';
    el._fadeTimer = setTimeout(() => {
      if (el && el.style) el.style.display = 'none';
    }, 220);
  }, hideDelay);
  return el;
}

function hideExitToast(doc) {
  if (!doc || typeof doc.getElementById !== 'function') return;
  const el = doc.getElementById('app-exit-toast');
  if (!el) return;
  if (el._hideTimer) {
    clearTimeout(el._hideTimer);
    el._hideTimer = null;
  }
  if (el._fadeTimer) {
    clearTimeout(el._fadeTimer);
    el._fadeTimer = null;
  }
  if (el.style) {
    el.style.opacity = '0';
    el.style.display = 'none';
  }
}

/**
 * Create a self-contained SPA HistoryRouter instance.
 * Uses `history` v5 (`createHashHistory` in browsers, or injected `createMemoryHistory` in tests).
 */
function createHistoryRouter(envOptions) {
  const opts = envOptions || {};
  const win = opts.window || (typeof window !== 'undefined' ? window : null);
  const doc = opts.document || (win && win.document) || (typeof document !== 'undefined' ? document : null);
  const nowFn = typeof opts.now === 'function' ? opts.now : () => Date.now();
  const setTimer = typeof opts.setTimeout === 'function' ? opts.setTimeout : setTimeout;
  const clearTimer = typeof opts.clearTimeout === 'function' ? opts.clearTimeout : clearTimeout;

  let history = null;
  let unlisten = null;
  let initialized = false;
  let currentRoute = ROOT_ROUTE;
  let slot = 0; // 0 = exit-sentinel, 1 = home-guard, 2 = tab-route
  let isAtExitGuard = false;
  let isExiting = false;
  let isRestoringFromPop = false;
  let pendingSelfPop = false;
  let exitRearmTimer = null;
  let lastExitPromptAt = 0;
  let doubleBackWindowMs = DEFAULT_DOUBLE_BACK_WINDOW_MS;
  let onNavigateCb = null;
  let showToastCb = null;
  let onExitCb = null;
  let interactionRearmHandler = null;
  let overlayInspectors = [];

  function cancelExitTimer() {
    if (exitRearmTimer !== null) {
      clearTimer(exitRearmTimer);
      exitRearmTimer = null;
    }
  }

  function makeRouteState(route, role) {
    const parsed = parseRoute(route);
    return {
      pksleep: true,
      role: role || 'route',
      tab: parsed.tab,
      sub: parsed.sub,
      route: parsed.route
    };
  }

  function clickOrHide(el, closeBtnId, closeSelector, closeFn) {
    if (typeof closeFn === 'function') {
      try {
        closeFn();
        if (!isElementVisible(el)) return true;
      } catch (e) {}
    }
    if (doc && closeBtnId && typeof doc.getElementById === 'function') {
      const btn = doc.getElementById(closeBtnId);
      if (btn && typeof btn.click === 'function') {
        btn.click();
        return true;
      }
    }
    if (el && closeSelector && typeof el.querySelector === 'function') {
      const btn = el.querySelector(closeSelector);
      if (btn && typeof btn.click === 'function') {
        btn.click();
        return true;
      }
    }
    if (el) {
      if (el.classList) {
        el.classList.remove('active');
        el.classList.remove('open');
      }
      if (el.style) el.style.display = 'none';
      return true;
    }
    return false;
  }

  function getModalDefinitions() {
    return [
      { id: 'box-guide-lightbox-modal', closeId: 'box-guide-lightbox-close', selector: '.box-guide-lightbox-close' },
      { id: 'box-delete-confirm-modal', closeId: 'box-delete-cancel-btn', selector: 'button[class*="cancel"], button[class*="close"]' },
      {
        id: 'box-conflict-modal',
        closeId: 'box-conflict-cancel-btn',
        closeFn: () => win && win.PokemonBoxApp && typeof win.PokemonBoxApp.closePokemonConflictModal === 'function' && win.PokemonBoxApp.closePokemonConflictModal()
      },
      { id: 'box-batch-summary-modal', selector: 'button[class*="close"], button[class*="cancel"]' },
      {
        id: 'cloud-auth-modal',
        closeId: 'cloud-auth-close-btn',
        selector: '.cloud-auth-close-btn',
        closeFn: () => win && win.CloudSync && typeof win.CloudSync.closeAuthModal === 'function' && win.CloudSync.closeAuthModal()
      },
      { id: 'settings-credits-modal', closeId: 'settings-credits-close-btn', selector: '#settings-credits-close-btn' },
      { id: 'settings-modal', closeId: 'settings-modal-close-btn', selector: '.settings-modal-close-btn' },
      {
        id: 'lab-picker-modal',
        selector: '.appraisal-close-btn',
        closeFn: () => win && win.AppraisalLab && typeof win.AppraisalLab.closePicker === 'function' && win.AppraisalLab.closePicker()
      },
      {
        id: 'lab-recipe-picker-modal',
        selector: '.appraisal-close-btn',
        closeFn: () => win && win.AppraisalLab && typeof win.AppraisalLab.closePicker === 'function' && win.AppraisalLab.closePicker()
      },
      {
        id: 'modal-lab-picker',
        selector: '.appraisal-close-btn',
        closeFn: () => win && win.AppraisalLab && typeof win.AppraisalLab.closePicker === 'function' && win.AppraisalLab.closePicker()
      },
      {
        id: 'modal-appraisal-report',
        selector: '.appraisal-close-btn',
        closeFn: () => win && win.AppraisalLab && typeof win.AppraisalLab.closeModal === 'function' && win.AppraisalLab.closeModal()
      },
      {
        id: 'appraisal-modal',
        closeId: 'appraisal-modal-close',
        selector: '.appraisal-close-btn',
        closeFn: () => win && win.AppraisalLab && typeof win.AppraisalLab.closeModal === 'function' && win.AppraisalLab.closeModal()
      },
      {
        id: 'box-edit-modal',
        closeId: 'box-modal-cancel-btn',
        selector: '#box-modal-close-btn, .box-modal-header-cancel',
        closeFn: () => win && win.PokemonBoxApp && typeof win.PokemonBoxApp.closeBoxEditModal === 'function' && win.PokemonBoxApp.closeBoxEditModal()
      },
      {
        id: 'wiki-item-detail-modal',
        closeId: 'wiki-item-modal-close-btn',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.closeItemDetailModal === 'function' && win.WikiDB.closeItemDetailModal()
      },
      {
        id: 'wiki-ingredient-ranking-modal',
        selector: '.ing-rank-close-btn',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.closeIngredientRankingModal === 'function' && win.WikiDB.closeIngredientRankingModal()
      },
      {
        id: 'ing-ranking-modal',
        closeId: 'ing-ranking-modal-close',
        selector: '.ing-rank-close-btn',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.closeIngredientRankingModal === 'function' && win.WikiDB.closeIngredientRankingModal()
      },
      {
        id: 'wiki-skill-ranking-modal',
        selector: '.ing-rank-close-btn',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.closeSkillRankingModal === 'function' && win.WikiDB.closeSkillRankingModal()
      },
      {
        id: 'ladder-recipe-modal',
        closeId: 'ladder-recipe-modal-close',
        selector: '.ladder-recipe-modal-close',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.closeLadderRecipeModal === 'function' && win.WikiDB.closeLadderRecipeModal()
      },
      { id: 'recipe-pot-filler-modal', closeId: 'filler-dialog-close-btn', selector: '#filler-dialog-close-btn' },
      { id: 'recipe-detail-modal', closeId: 'recipe-modal-close', selector: '.modal-close' },
      {
        id: 'pokedex-detail-modal',
        closeId: 'pokedex-modal-close',
        selector: '.pokedex-modal-close-btn',
        closeFn: () => win && win.PokemonApp && typeof win.PokemonApp.closePokemonDetailModal === 'function' && win.PokemonApp.closePokemonDetailModal()
      }
    ];
  }

  function getDrawerDefinitions() {
    return [
      {
        id: 'pokemon-filter-sidebar',
        backdropId: 'sidebar-backdrop',
        closeId: 'sidebar-close-btn',
        closeFn: () => win && typeof win.closeMobileDrawer === 'function' && win.closeMobileDrawer()
      },
      {
        id: 'recipe-filter-sidebar',
        backdropId: 'recipe-sidebar-backdrop',
        closeId: 'recipe-sidebar-close-btn'
      },
      {
        id: 'box-filter-sidebar',
        backdropId: 'box-sidebar-backdrop',
        closeId: 'box-sidebar-close-btn'
      },
      {
        id: 'ladder-filter-sidebar',
        backdropId: 'ladder-sidebar-backdrop',
        closeId: 'ladder-sidebar-close-btn',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.toggleLadderSidebar === 'function' && win.WikiDB.toggleLadderSidebar(false)
      },
      {
        id: 'skill-ladder-filter-sidebar',
        backdropId: 'skill-ladder-sidebar-backdrop',
        closeId: 'skill-ladder-sidebar-close-btn',
        closeFn: () => win && win.WikiDB && typeof win.WikiDB.toggleSkillLadderSidebar === 'function' && win.WikiDB.toggleSkillLadderSidebar(false)
      }
    ];
  }

  function isDrawerOpen(def) {
    if (!doc || typeof doc.getElementById !== 'function') return false;
    const sidebar = doc.getElementById(def.id);
    if (!sidebar) return false;
    const backdrop = def.backdropId ? doc.getElementById(def.backdropId) : null;
    const backdropActive = !!(backdrop && backdrop.classList && backdrop.classList.contains('active'));
    if (!backdropActive && !isMobileViewport(win, doc)) {
      return false;
    }
    const styleDisplay = sidebar.style && sidebar.style.display;
    if (styleDisplay === 'none') return false;
    const isCollapsed = !!(sidebar.classList && sidebar.classList.contains('collapsed'));
    return !isCollapsed || backdropActive;
  }

  function closeDrawer(def) {
    const sidebar = doc && typeof doc.getElementById === 'function' ? doc.getElementById(def.id) : null;
    const backdrop = doc && def.backdropId && typeof doc.getElementById === 'function' ? doc.getElementById(def.backdropId) : null;
    if (typeof def.closeFn === 'function') {
      try { def.closeFn(); } catch (e) {}
    }
    if (sidebar && isDrawerOpen(def)) {
      const btn = def.closeId && doc && typeof doc.getElementById === 'function' ? doc.getElementById(def.closeId) : null;
      if (btn && typeof btn.click === 'function') {
        btn.click();
      }
    }
    if (sidebar && sidebar.classList) sidebar.classList.add('collapsed');
    if (backdrop && backdrop.classList) backdrop.classList.remove('active');
    return true;
  }

  function hasOpenOverlay() {
    for (let i = overlayInspectors.length - 1; i >= 0; i--) {
      if (overlayInspectors[i].isOpen()) return true;
    }
    if (win && win.PopoverCoordinator && typeof win.PopoverCoordinator.hasAnyOpen === 'function' && win.PopoverCoordinator.hasAnyOpen()) {
      return true;
    }
    if (!doc) return false;
    if (typeof doc.getElementById === 'function') {
      const pPop = doc.getElementById('pokedex-energy-help-popover');
      if (isElementVisible(pPop)) return true;
      const pkmDrop = doc.getElementById('box-pkm-dropdown');
      if (isElementVisible(pkmDrop)) return true;
    }
    if (typeof doc.querySelector === 'function') {
      if (doc.querySelector('.custom-select-wrapper.open, .custom-select-dropdown.open')) return true;
    }
    const modals = getModalDefinitions();
    for (let i = 0; i < modals.length; i++) {
      const el = typeof doc.getElementById === 'function' ? doc.getElementById(modals[i].id) : null;
      if (isElementVisible(el)) return true;
    }
    if (typeof doc.querySelector === 'function') {
      if (doc.querySelector('.subskill-sheet-modal.active, .modal-overlay.active, .modal-overlay.open')) return true;
    }
    const drawers = getDrawerDefinitions();
    for (let i = 0; i < drawers.length; i++) {
      if (isDrawerOpen(drawers[i])) return true;
    }
    return false;
  }

  function dismissTopmostOverlay() {
    // 0. Custom registered overlay handlers (LIFO)
    for (let i = overlayInspectors.length - 1; i >= 0; i--) {
      if (overlayInspectors[i].isOpen()) {
        overlayInspectors[i].close();
        return true;
      }
    }

    // 1. Popovers / Floating Tooltips (highest visual priority)
    if (win && win.PopoverCoordinator && typeof win.PopoverCoordinator.hasAnyOpen === 'function' && win.PopoverCoordinator.hasAnyOpen()) {
      win.PopoverCoordinator.dismissAll();
      return true;
    }
    if (!doc) return false;

    if (typeof doc.getElementById === 'function') {
      const pPop = doc.getElementById('pokedex-energy-help-popover');
      if (isElementVisible(pPop)) {
        if (win && win.PokemonApp && typeof win.PokemonApp.closePokedexEnergyHelp === 'function') {
          win.PokemonApp.closePokedexEnergyHelp();
        } else if (pPop.style) {
          pPop.style.display = 'none';
        }
        return true;
      }
      const pkmDrop = doc.getElementById('box-pkm-dropdown');
      if (isElementVisible(pkmDrop)) {
        if (pkmDrop.style) pkmDrop.style.display = 'none';
        return true;
      }
    }

    if (typeof doc.querySelector === 'function') {
      const openSelect = doc.querySelector('.custom-select-wrapper.open, .custom-select-dropdown.open');
      if (openSelect && openSelect.classList) {
        openSelect.classList.remove('open');
        return true;
      }
    }

    // 2. Modals, Lightboxes, Confirm Dialogs & Bottom Sheets (topmost-first)
    const modals = getModalDefinitions();
    for (let i = 0; i < modals.length; i++) {
      const def = modals[i];
      const el = typeof doc.getElementById === 'function' ? doc.getElementById(def.id) : null;
      if (isElementVisible(el)) {
        return clickOrHide(el, def.closeId, def.selector, def.closeFn);
      }
    }

    if (typeof doc.querySelector === 'function') {
      const genericModal = doc.querySelector('.subskill-sheet-modal.active, .modal-overlay.active, .modal-overlay.open');
      if (genericModal) {
        return clickOrHide(genericModal, null, '[class*="close-btn"], .modal-close', null);
      }
    }

    // 3. Mobile Filter Sidebar Drawers
    const drawers = getDrawerDefinitions();
    for (let i = 0; i < drawers.length; i++) {
      if (isDrawerOpen(drawers[i])) {
        return closeDrawer(drawers[i]);
      }
    }

    return false;
  }

  function armGuardSlot() {
    if (!initialized || !history || isExiting) return;
    if (slot === 0) {
      const parsed = parseRoute(currentRoute);
      if (parsed.tab === 'pokemon') {
        history.push(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'home-guard'));
        slot = 1;
      } else {
        history.push(parsed.route, makeRouteState(parsed.route, 'tab-route'));
        slot = 1;
      }
    }
  }

  function rearmExitGuard() {
    cancelExitTimer();
    const wasAtGuard = isAtExitGuard || slot === 0;
    isAtExitGuard = false;
    lastExitPromptAt = 0;
    hideExitToast(doc);
    if (wasAtGuard && initialized && history && !isExiting && slot === 0) {
      armGuardSlot();
    }
  }

  function handleHistoryUpdate(update) {
    if (!update || update.action !== Action.Pop || isExiting) return;

    if (pendingSelfPop) {
      pendingSelfPop = false;
      return;
    }

    const targetState = update.location && update.location.state;
    const targetRole = (targetState && targetState.pksleep) ? targetState.role : null;

    // Popped past our exit-sentinel (native rapid double-back exit)
    if (slot === 0 && !targetRole) {
      cancelExitTimer();
      isAtExitGuard = false;
      lastExitPromptAt = 0;
      isExiting = true;
      hideExitToast(doc);
      if (typeof unlisten === 'function') {
        try { unlisten(); } catch (e) {}
        unlisten = null;
      }
      if (typeof onExitCb === 'function') {
        onExitCb();
      }
      return;
    }

    // Forward button navigation within our own guarded slots
    if (slot === 0 && targetRole === 'home-guard') {
      cancelExitTimer();
      isAtExitGuard = false;
      lastExitPromptAt = 0;
      slot = 1;
      hideExitToast(doc);
      return;
    }
    if (slot === 1 && targetRole === 'tab-route' && targetState && targetState.route) {
      cancelExitTimer();
      isAtExitGuard = false;
      lastExitPromptAt = 0;
      slot = 2;
      currentRoute = normalizeRoute(targetState.route);
      hideExitToast(doc);
      applyRouteToApp(parseRoute(currentRoute));
      return;
    }

    // Priority 1: If any overlay is open, close the topmost overlay and keep current route
    if (dismissTopmostOverlay()) {
      cancelExitTimer();
      isAtExitGuard = false;
      lastExitPromptAt = 0;
      hideExitToast(doc);
      const role = slot >= 2 ? 'tab-route' : 'home-guard';
      history.push(currentRoute, makeRouteState(currentRoute, role));
      return;
    }

    // Priority 2: If on any non-Pokedex tab, return directly to Home/Pokedex tab (/pokemon)
    const curParsed = parseRoute(currentRoute);
    if (curParsed.tab !== 'pokemon') {
      cancelExitTimer();
      isAtExitGuard = false;
      lastExitPromptAt = 0;
      hideExitToast(doc);
      currentRoute = ROOT_ROUTE;
      if (slot >= 2) {
        // Browser naturally popped slot 2 (tab-route) -> slot 1 (home-guard /pokemon)
        slot = 1;
      } else {
        // Deep-link boot on non-Pokedex tab popped slot 1 -> slot 0: establish Pokedex guard cleanly
        history.replace(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'exit-sentinel'));
        history.push(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'home-guard'));
        slot = 1;
      }
      applyRouteToApp(parseRoute(ROOT_ROUTE));
      return;
    }

    // Priority 3: On Home/Pokedex tab (/pokemon) with no open overlays ->
    // Independent double-back window: 1st Back pops slot 1 -> slot 0 and shows toast;
    // rapid 2nd Back within doubleBackWindowMs natively exits from slot 0;
    // after doubleBackWindowMs (or user interaction), slot 1 is re-armed cleanly.
    const now = nowFn();
    const elapsed = lastExitPromptAt > 0 ? (now - lastExitPromptAt) : Infinity;

    if (elapsed <= doubleBackWindowMs) {
      cancelExitTimer();
      isAtExitGuard = false;
      lastExitPromptAt = 0;
      isExiting = true;
      hideExitToast(doc);
      if (typeof unlisten === 'function') {
        try { unlisten(); } catch (e) {}
        unlisten = null;
      }
      if (typeof onExitCb === 'function') {
        onExitCb();
      } else if (history && typeof history.back === 'function') {
        history.back();
      }
      return;
    }

    // Fresh independent 1st press on Pokedex: land on slot 0 and show toast
    slot = 0;
    lastExitPromptAt = now;
    isAtExitGuard = true;
    const msg = getLocalizedExitToastText(win);
    if (typeof showToastCb === 'function') {
      showToastCb(msg, doubleBackWindowMs);
    } else {
      defaultShowExitToast(msg, win, doc, doubleBackWindowMs);
    }
    cancelExitTimer();
    exitRearmTimer = setTimer(() => {
      rearmExitGuard();
    }, doubleBackWindowMs);
  }

  function applyRouteToApp(parsed) {
    if (typeof onNavigateCb !== 'function') return;
    isRestoringFromPop = true;
    try {
      onNavigateCb(parsed);
    } finally {
      isRestoringFromPop = false;
    }
  }

  function init(config) {
    if (initialized) {
      destroy();
    }
    const cfg = config || {};
    onNavigateCb = typeof cfg.onNavigate === 'function' ? cfg.onNavigate : null;
    showToastCb = typeof cfg.showToast === 'function' ? cfg.showToast : null;
    onExitCb = typeof cfg.onExit === 'function' ? cfg.onExit : null;
    doubleBackWindowMs = typeof cfg.doubleBackWindowMs === 'number' && cfg.doubleBackWindowMs > 0
      ? cfg.doubleBackWindowMs
      : DEFAULT_DOUBLE_BACK_WINDOW_MS;

    if (cfg.history) {
      history = cfg.history;
    } else if (win && win.history && typeof win.history.replaceState === 'function') {
      history = createHashHistory({ window: win });
    } else {
      history = createMemoryHistory({ initialEntries: [ROOT_ROUTE] });
    }

    const initialParsed = parseRoute(cfg.initialRoute || (win && win.location && win.location.hash) || ROOT_ROUTE);
    currentRoute = initialParsed.route;
    slot = 0;
    isAtExitGuard = false;
    isExiting = false;
    pendingSelfPop = false;
    lastExitPromptAt = 0;
    cancelExitTimer();

    // Only replace slot 0 at init (NO history.push before user gesture so Chromium's
    // History Manipulation Intervention never marks slot 0 as skippable).
    history.replace(currentRoute, makeRouteState(currentRoute, 'exit-sentinel'));

    unlisten = history.listen(handleHistoryUpdate);
    initialized = true;

    // First real user gesture arms slot 1 (home-guard) with user activation;
    // any subsequent interaction during the 2s exit window cancels & re-arms cleanly.
    if (doc && typeof doc.addEventListener === 'function') {
      interactionRearmHandler = () => {
        if (isExiting) return;
        if (isAtExitGuard || lastExitPromptAt > 0) {
          rearmExitGuard();
        } else if (slot === 0) {
          armGuardSlot();
        }
      };
      doc.addEventListener('pointerdown', interactionRearmHandler, { capture: true, passive: true });
      doc.addEventListener('keydown', interactionRearmHandler, { capture: true, passive: true });
    }

    return api;
  }

  function navigate(rawRoute) {
    const parsed = parseRoute(rawRoute);

    if (!initialized || !history) {
      currentRoute = parsed.route;
      return parsed;
    }
    if (isRestoringFromPop) {
      currentRoute = parsed.route;
      return parsed;
    }

    cancelExitTimer();
    isAtExitGuard = false;
    lastExitPromptAt = 0;
    hideExitToast(doc);

    if (parsed.route === currentRoute) {
      if (slot === 0) armGuardSlot();
      return parsed;
    }

    if (parsed.tab === 'pokemon') {
      currentRoute = ROOT_ROUTE;
      if (slot >= 2) {
        slot = 1;
        pendingSelfPop = true;
        history.back();
      } else if (slot === 1) {
        history.replace(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'home-guard'));
      } else {
        history.replace(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'exit-sentinel'));
        history.push(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'home-guard'));
        slot = 1;
      }
      return parsed;
    }

    // Navigating to any non-Pokedex tab: ensure slot 1 (home-guard /pokemon) sits below slot 2 (tab-route)
    currentRoute = parsed.route;
    if (slot === 0) {
      history.replace(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'exit-sentinel'));
      history.push(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'home-guard'));
      history.push(parsed.route, makeRouteState(parsed.route, 'tab-route'));
      slot = 2;
    } else if (slot === 1) {
      const prevState = history.location && history.location.state;
      if (!prevState || prevState.role !== 'home-guard') {
        history.replace(ROOT_ROUTE, makeRouteState(ROOT_ROUTE, 'home-guard'));
      }
      history.push(parsed.route, makeRouteState(parsed.route, 'tab-route'));
      slot = 2;
    } else {
      // Already on slot 2 (tab-route): update in-place so Back returns directly to /pokemon
      history.replace(parsed.route, makeRouteState(parsed.route, 'tab-route'));
    }
    return parsed;
  }

  function registerOverlay(inspector) {
    if (!inspector || typeof inspector.isOpen !== 'function' || typeof inspector.close !== 'function') {
      return () => {};
    }
    overlayInspectors.push(inspector);
    return () => {
      const idx = overlayInspectors.indexOf(inspector);
      if (idx !== -1) overlayInspectors.splice(idx, 1);
    };
  }

  function destroy() {
    cancelExitTimer();
    if (typeof unlisten === 'function') {
      try { unlisten(); } catch (e) {}
    }
    if (doc && interactionRearmHandler && typeof doc.removeEventListener === 'function') {
      try { doc.removeEventListener('pointerdown', interactionRearmHandler, { capture: true }); } catch (e) {}
      try { doc.removeEventListener('keydown', interactionRearmHandler, { capture: true }); } catch (e) {}
    }
    unlisten = null;
    interactionRearmHandler = null;
    history = null;
    initialized = false;
    slot = 0;
    isAtExitGuard = false;
    isExiting = false;
    isRestoringFromPop = false;
    pendingSelfPop = false;
    lastExitPromptAt = 0;
    onNavigateCb = null;
    showToastCb = null;
    onExitCb = null;
    overlayInspectors = [];
  }

  const api = {
    init,
    navigate,
    back: () => history && history.back(),
    go: (delta) => history && history.go(delta),
    parseRoute,
    normalizeRoute,
    hasOpenOverlay,
    dismissTopmostOverlay,
    registerOverlay,
    rearmExitGuard,
    isInitialized: () => initialized,
    isRestoring: () => isRestoringFromPop,
    getCurrentRoute: () => currentRoute,
    getState: () => ({
      initialized,
      currentRoute,
      slot,
      isAtExitGuard,
      lastExitPromptAt,
      location: history ? history.location : null
    }),
    getHistory: () => history,
    destroy,
    createHistoryRouter,
    createMemoryHistory,
    Action
  };

  return api;
}

const defaultRouter = createHistoryRouter();

if (typeof window !== 'undefined') {
  window.HistoryRouter = defaultRouter;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = defaultRouter;
}
