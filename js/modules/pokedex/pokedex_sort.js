/**
 * pokedex_sort.js — Pokédex Stat Accessors, Official Dex Sorting, Draggable FAB & Ingredient Badges
 * Extracted from pokedex_base.js to keep every modular JS source file strictly <= 1000 lines.
 */

function getItemHelpInterval(p) {
  if (!p) return 0;
  if (typeof p.helpInterval === 'number') {
    return Number.isFinite(p.helpInterval) && p.helpInterval > 0 ? p.helpInterval : 0;
  }
  if (typeof p.interval === 'number') {
    return Number.isFinite(p.interval) && p.interval > 0 ? p.interval : 0;
  }
  const val = p.interval || p.helpInterval;
  if (typeof val === 'string') {
    const parts = val.split(':').map(Number);
    if (parts.some(n => !Number.isFinite(n))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    const parsed = parseFloat(val);
    return isNaN(parsed) || parsed <= 0 ? 0 : parsed;
  }
  return 0;
}

function formatHelpInterval(val) {
  if (!val || val === '--') return '--';
  if (typeof val === 'number') {
    const totalMin = Math.floor(val / 60);
    const sec = Math.floor(val % 60);
    return `${String(totalMin).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed || trimmed === '--') return '--';
    const parts = trimmed.split(':').map(Number);
    if (parts.length === 3) {
      const totalMin = (isNaN(parts[0]) ? 0 : parts[0]) * 60 + (isNaN(parts[1]) ? 0 : parts[1]);
      const sec = isNaN(parts[2]) ? 0 : parts[2];
      return `${String(totalMin).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }
    if (parts.length === 2) {
      return trimmed;
    }
  }
  return String(val);
}

function getItemIngredientRate(p) {
  if (!p) return 0;
  if (typeof p.ingredientRate === 'number') return p.ingredientRate;
  if (typeof p.ingredient_rate === 'number') return p.ingredient_rate;
  const parsed = parseFloat(p.ingredient_rate || p.ingredientRate || '0');
  return isNaN(parsed) ? 0 : parsed;
}

function getItemCarry(p) {
  if (!p) return 0;
  if (typeof p.carryCapacity === 'number') return p.carryCapacity;
  if (typeof p.carry === 'number') return p.carry;
  const parsed = parseInt(p.carry || p.carryCapacity || '0', 10);
  return isNaN(parsed) ? 0 : parsed;
}

function getItemSkillRate(p) {
  if (!p) return 0;
  if (typeof p.skillRate === 'number') return p.skillRate;
  if (typeof p.skill_rate === 'number') return p.skill_rate;
  const parsed = parseFloat(p.skill_rate || p.skillRate || '0');
  return isNaN(parsed) ? 0 : parsed;
}

function getItemNo(p) {
  if (!p) return 99999;
  const val = p.formatted_no || p.id || p.pokedex_id || '99999';
  const num = parseInt(val, 10);
  return isNaN(num) ? 99999 : num;
}

const _POKEDEX_FALLBACK_FORM_ORDER = {
  9001: 2501, 9002: 2502, 9003: 2503, 9007: 2503, 9008: 44701,
  7006: 3701, 7007: 3801, 7013: 5801, 7014: 5901, 7045: 5801, 7046: 5901,
  9004: 13301, 9005: 13302, 7054: 19401, 9006: 36301, 8001: 84901
};

function getOfficialDexOrder(p) {
  const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
             (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
  if (gc && typeof gc.getOfficialPokemonDexOrder === 'function') {
    return gc.getOfficialPokemonDexOrder(p);
  }
  if (!p) return 9999999;
  const num = getItemNo(p);
  if (Object.prototype.hasOwnProperty.call(_POKEDEX_FALLBACK_FORM_ORDER, num)) {
    return _POKEDEX_FALLBACK_FORM_ORDER[num];
  }
  if (num === 710 || num === 711) {
    const cn = String(p.name_cn || p.name || '');
    const en = String(p.name_en || '');
    let sub = 0;
    if (cn.includes('中顆') || cn.includes('中颗') || /\bMedium\b/i.test(en)) sub = 1;
    else if (cn.includes('大顆') || cn.includes('大颗') || /\bLarge\b/i.test(en)) sub = 2;
    else if (cn.includes('巨顆') || cn.includes('巨颗') || /\bJumbo\b/i.test(en)) sub = 3;
    return num * 100 + sub;
  }
  return num * 100;
}

function getItemName(p) {
  if (!p) return '';
  if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function') {
    return window.I18N.getPokemonName(p) || '';
  }
  return p.name_cn || p.name_en || '';
}

function getItemSpecialty(p) {
  if (!p) return '';
  return p.specialty || '';
}

function getItemBerry(p) {
  if (!p) return '';
  const berry = (typeof getPokemonBerry === 'function') ? getPokemonBerry(p) : (p.berry || null);
  return (berry && berry.name) || '';
}

const SORT_GETTERS = {
  no: getOfficialDexOrder,
  id: getOfficialDexOrder,
  name: getItemName,
  specialty: getItemSpecialty,
  berry: getItemBerry,
  carry: getItemCarry,
  ingredientRate: getItemIngredientRate,
  skillRate: getItemSkillRate,
  interval: getItemHelpInterval
};
const SORT_DEFAULT_DIR = {
  no: 'asc',
  id: 'asc',
  name: 'asc',
  specialty: 'asc',
  berry: 'asc',
  carry: 'desc',
  ingredientRate: 'desc',
  skillRate: 'desc',
  interval: 'asc'
};

function parseTableSort(sortKey) {
  if (!sortKey) return { col: null, dir: null };
  const i = sortKey.lastIndexOf('-');
  if (i <= 0) return { col: null, dir: null };
  const col = sortKey.slice(0, i);
  const dir = sortKey.slice(i + 1);
  if (!SORT_GETTERS[col] || (dir !== 'asc' && dir !== 'desc' && dir !== 'newest')) return { col: null, dir: null };
  return { col, dir };
}

function nextColumnSort(currentSort, col) {
  const targetCol = (col === 'id') ? 'no' : col;
  if (!SORT_DEFAULT_DIR[targetCol]) return currentSort;
  const parsed = parseTableSort(currentSort);

  if (targetCol === 'no') {
    if (parsed.col === 'no') {
      if (parsed.dir === 'asc') return 'no-desc';
      if (parsed.dir === 'desc') return 'no-newest';
      return 'no-asc';
    }
    return 'no-asc';
  }

  if (parsed.col === targetCol) {
    const defDir = SORT_DEFAULT_DIR[targetCol];
    if (parsed.dir === defDir) {
      return `${targetCol}-${defDir === 'desc' ? 'asc' : 'desc'}`;
    }
    return 'no-asc';
  }
  return `${targetCol}-${SORT_DEFAULT_DIR[targetCol]}`;
}

function sortPokemonList(list, sortKey) {
  const out = [...(list || [])];
  const { col, dir } = parseTableSort(sortKey);
  if (col === 'no' && dir === 'newest') {
    out.sort((a, b) => {
      const dateA = a.release_date || '';
      const dateB = b.release_date || '';
      if (dateA !== dateB) {
        return dateB.localeCompare(dateA); // Newest release date first
      }
      return getOfficialDexOrder(b) - getOfficialDexOrder(a); // Newer/higher official Dex order first
    });
    return out;
  }
  const getter = col && SORT_GETTERS[col];
  if (!getter) return out;
  const mul = dir === 'desc' ? -1 : 1;
  const dateLocale = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getDateLocale === 'function')
    ? window.I18N.getDateLocale()
    : 'zh-Hant';
  out.sort((a, b) => {
    const valA = getter(a);
    const valB = getter(b);
    if (typeof valA === 'string' && typeof valB === 'string') {
      const cmp = valA.localeCompare(valB, dateLocale);
      if (cmp !== 0) return cmp * mul;
      return getOfficialDexOrder(a) - getOfficialDexOrder(b);
    }
    const numA = typeof valA === 'number' ? valA : 0;
    const numB = typeof valB === 'number' ? valB : 0;
    if (numA !== numB) return (numA - numB) * mul;
    return getOfficialDexOrder(a) - getOfficialDexOrder(b);
  });
  return out;
}

/* ─── 懸浮按鈕觸控 / 滑鼠平滑拖曳控制器 (Draggable FAB Controller) ─── */
function makeFloatingDraggable(el, onClick) {
  if (!el || el._hasDragInit) return;
  el._hasDragInit = true;

  if (typeof onClick === 'function') {
    el.onclick = null;
    if (typeof el.removeAttribute === 'function') {
      el.removeAttribute('onclick');
    }
  }

  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;
  let cachedBtnW = 50;
  let cachedBtnH = 50;
  let dragRafId = null;
  let snapResetTimer = null;
  let pendingLeft = 0;
  let pendingTop = 0;
  let isDragging = false;
  let isPointerDown = false;
  let pointerId = null;
  let suppressClickUntil = 0;
  let hasDraggedOnce = false;
  let snappedSide = 'right';
  const storageKey = el.id ? `pokemon_sleep_fab_pos_v1:${el.id}` : '';

  function getContainingBlock() {
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const pos = window.getComputedStyle(el).position;
      if (pos === 'absolute') {
        const parent = el.offsetParent || el.parentElement;
        if (parent && parent !== document.body && parent !== document.documentElement) {
          const r = parent.getBoundingClientRect();
          if (r && r.width > 40 && r.height > 40) {
            return { isPane: true, left: r.left, top: r.top, width: r.width, height: r.height };
          }
        }
      }
    }
    return {
      isPane: false,
      left: 0,
      top: 0,
      width: (typeof window !== 'undefined' && window.innerWidth) || 390,
      height: (typeof window !== 'undefined' && window.innerHeight) || 800
    };
  }

  function getBounds() {
    const isMobileH5 = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
    const cb = getContainingBlock();
    const screenW = cb.width || 390;
    const screenH = cb.height || 800;
    const edgeMargin = isMobileH5 ? 14 : 20;
    const minX = 8;
    const maxX = Math.max(minX, screenW - cachedBtnW - 8);
    const minY = cb.isPane ? 8 : (isMobileH5 ? 56 : 16);
    const maxY = Math.max(minY, screenH - (cb.isPane ? 8 : (isMobileH5 ? 68 : 16)) - cachedBtnH);
    return { cb, screenW, screenH, edgeMargin, minX, maxX, minY, maxY };
  }

  function saveFabPosition(side, topPx) {
    if (!storageKey) return;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify({ side: side === 'left' ? 'left' : 'right', top: Math.round(topPx) }));
      }
    } catch (_) {}
  }

  function restoreSavedFabPosition() {
    if (!storageKey) return;
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.top !== 'number' || !Number.isFinite(parsed.top)) return;
      const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
      cachedBtnW = el.offsetWidth || (rect && rect.width) || 50;
      cachedBtnH = el.offsetHeight || (rect && rect.height) || 50;
      const b = getBounds();
      snappedSide = parsed.side === 'left' ? 'left' : 'right';
      hasDraggedOnce = true;
      const snapMinX = b.edgeMargin;
      const snapMaxX = Math.max(snapMinX, b.screenW - cachedBtnW - b.edgeMargin);
      const nextLeft = snappedSide === 'left' ? snapMinX : snapMaxX;
      const nextTop = Math.max(b.minY, Math.min(b.maxY, parsed.top));
      pendingLeft = nextLeft;
      pendingTop = nextTop;
      el.style.setProperty('left', `${nextLeft}px`, 'important');
      el.style.setProperty('top', `${nextTop}px`, 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
    } catch (_) {}
  }

  restoreSavedFabPosition();

  function clearSnapTimer() {
    if (snapResetTimer !== null) {
      clearTimeout(snapResetTimer);
      snapResetTimer = null;
    }
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    clearSnapTimer();
    isPointerDown = true;
    isDragging = false;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;

    const rect = el.getBoundingClientRect();
    const cb = getContainingBlock();
    initialLeft = rect.left - cb.left;
    initialTop = rect.top - cb.top;
    cachedBtnW = el.offsetWidth || rect.width || 50;
    cachedBtnH = el.offsetHeight || rect.height || 50;
    pendingLeft = initialLeft;
    pendingTop = initialTop;

    try {
      if (el.setPointerCapture && pointerId !== null) {
        el.setPointerCapture(pointerId);
      }
    } catch (_) {}

    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  function flushDragTransform() {
    dragRafId = null;
    const tx = pendingLeft - initialLeft;
    const ty = pendingTop - initialTop;
    el.style.setProperty('transform', `translate3d(${tx}px, ${ty}px, 0)`, 'important');
  }

  function onPointerMove(e) {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    // Use 6px threshold to begin dragging
    if (!isDragging && Math.hypot(dx, dy) > 6) {
      isDragging = true;
      hasDraggedOnce = true;
      if (el.classList) el.classList.add('fab-dragging');
      el.style.setProperty('transition', 'none', 'important');
      el.style.setProperty('cursor', 'grabbing', 'important');
      el.style.setProperty('left', `${initialLeft}px`, 'important');
      el.style.setProperty('top', `${initialTop}px`, 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
      el.style.setProperty('transform', 'translate3d(0px, 0px, 0px)', 'important');
    }

    if (isDragging) {
      if (e.cancelable) e.preventDefault();
      const b = getBounds();
      pendingLeft = Math.max(b.minX, Math.min(b.maxX, initialLeft + dx));
      pendingTop = Math.max(b.minY, Math.min(b.maxY, initialTop + dy));

      if (dragRafId === null) {
        if (typeof requestAnimationFrame === 'function') {
          dragRafId = requestAnimationFrame(flushDragTransform);
        } else {
          flushDragTransform();
        }
      }
    }
  }

  function onPointerUp() {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (dragRafId !== null) {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(dragRafId);
      dragRafId = null;
    }

    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);

    try {
      if (el.releasePointerCapture && pointerId !== null) {
        el.releasePointerCapture(pointerId);
      }
    } catch (_) {}

    if (isDragging) {
      isDragging = false;
      suppressClickUntil = Date.now() + 400; // Suppress any synthetic click generated by drag release

      // 左右側邊緣智慧磁吸吸附 (Zero-jump commit + pure horizontal edge snap)
      const b = getBounds();
      const snapMinX = b.edgeMargin;
      const snapMaxX = Math.max(snapMinX, b.screenW - cachedBtnW - b.edgeMargin);
      const midX = b.screenW / 2;
      const snapToLeft = (pendingLeft + cachedBtnW / 2) < midX;
      snappedSide = snapToLeft ? 'left' : 'right';
      const snapLeft = snapToLeft ? snapMinX : snapMaxX;

      // Step 1: Commit exact release coordinates with transition disabled and zero transform
      el.style.setProperty('transition', 'none', 'important');
      el.style.setProperty('left', `${pendingLeft}px`, 'important');
      el.style.setProperty('top', `${pendingTop}px`, 'important');
      el.style.setProperty('transform', 'none', 'important');

      // Step 2: Force synchronous layout flush so browser starts transition from exact release pixel
      void el.offsetWidth;

      // Step 3: Animate ONLY horizontal left from pendingLeft -> snapLeft (no top/transform fighting)
      if (el.classList) el.classList.remove('fab-dragging');
      el.style.removeProperty('cursor');
      el.style.setProperty('transition', 'left 0.24s cubic-bezier(0.22, 1, 0.36, 1)', 'important');
      el.style.setProperty('left', `${snapLeft}px`, 'important');
      saveFabPosition(snappedSide, pendingTop);

      clearSnapTimer();
      snapResetTimer = setTimeout(() => {
        snapResetTimer = null;
        el.style.removeProperty('transition');
        el.style.removeProperty('transform');
      }, 260);
    } else {
      if (el.classList) el.classList.remove('fab-dragging');
      el.style.removeProperty('cursor');
      el.style.removeProperty('transition');
      el.style.removeProperty('transform');
    }
  }

  function onViewportResize() {
    if (!hasDraggedOnce || !el.isConnected) return;
    const b = getBounds();
    const snapMinX = b.edgeMargin;
    const snapMaxX = Math.max(snapMinX, b.screenW - cachedBtnW - b.edgeMargin);
    const nextLeft = snappedSide === 'left' ? snapMinX : snapMaxX;
    const curTop = parseFloat(el.style.top);
    const nextTop = Number.isFinite(curTop)
      ? Math.max(b.minY, Math.min(b.maxY, curTop))
      : Math.max(b.minY, Math.min(b.maxY, pendingTop));
    el.style.setProperty('transition', 'none', 'important');
    el.style.setProperty('left', `${nextLeft}px`, 'important');
    el.style.setProperty('top', `${nextTop}px`, 'important');
    el.style.setProperty('right', 'auto', 'important');
    el.style.setProperty('bottom', 'auto', 'important');
    void el.offsetWidth;
    el.style.removeProperty('transition');
  }

  el.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('resize', onViewportResize, { passive: true });

  el.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (typeof onClick === 'function') {
      onClick(e);
    }
  }, true);
}

if (typeof window !== 'undefined') {
  window.makeFloatingDraggable = makeFloatingDraggable;
}

function ingQtyBadges(ing, idx) {
  if (!ing) return '';
  const qtys = [];
  if (idx === 0) {
    if (ing.l1)  qtys.push(ing.l1);
    if (ing.l30) qtys.push(ing.l30);
    if (ing.l60) qtys.push(ing.l60);
  } else if (idx === 1) {
    if (ing.l30) qtys.push(ing.l30);
    if (ing.l60) qtys.push(ing.l60);
  } else {
    if (ing.l60) qtys.push(ing.l60);
  }
  const ingDisplayName = (ing.name && window.I18N) ? window.I18N.getIngredientName(ing.name) : (ing.name || '');
  return `<span class="ing-qty-group" title="${ingDisplayName}">${qtys.map(q => `<span class="ing-qty">${q}</span>`).join('<span class="ing-arrow">→</span>')}</span>`;
}
