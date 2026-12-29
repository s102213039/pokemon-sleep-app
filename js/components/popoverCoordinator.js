/**
 * PopoverCoordinator — 專案全域浮窗與懸浮氣泡協調器
 * 統一管理全站 Tooltip、Popover、能量說明氣泡之開啟互斥、滾動自動解綁與分頁切換時的安全銷毀
 */
(function (global) {
  'use strict';

  let _lastClampedNode = null;
  let _lastClampedPadding = null;
  let _lastClampedVw = null;

  const PopoverCoordinator = {
    /**
     * 檢查當前是否有任何開啟中的浮動視窗
     * @returns {boolean}
     */
    hasAnyOpen: function () {
      if (typeof global.document === 'undefined') return false;
      const lPop = global.document.getElementById('ladder-energy-help-popover');
      if (lPop && lPop.style.display !== 'none' && lPop.style.display !== '') return true;
      const skPop = global.document.getElementById('skill-ladder-energy-help-popover');
      if (skPop && skPop.style.display !== 'none' && skPop.style.display !== '') return true;
      const sPop = global.document.getElementById('ladder-skill-help-modal');
      if (sPop && sPop.style.display !== 'none' && sPop.style.display !== '') return true;
      if (global.document.getElementById('island-sleep-popover')) return true;
      if (typeof global.document.querySelector === 'function' && global.document.querySelector('.ladder-node.tooltip-active')) return true;
      return false;
    },

    /**
     * 一鍵安全關閉並清理所有浮窗與氣泡
     */
    dismissAll: function () {
      _lastClampedNode = null;
      _lastClampedPadding = null;
      _lastClampedVw = null;
      if (typeof global !== 'undefined') {
        global._hasAnyFloatingTooltipOpen = false;
      }

      // 1. 關閉全域基礎 Tooltip
      if (global.PokemonApp && typeof global.PokemonApp.hideGlobalTooltip === 'function') {
        global.PokemonApp.hideGlobalTooltip();
      } else if (typeof global.hideGlobalTooltip === 'function') {
        global.hideGlobalTooltip();
      }

      // 2. 關閉圖鑑彈窗能量說明
      if (global.PokemonApp && typeof global.PokemonApp.closePokedexEnergyHelp === 'function') {
        global.PokemonApp.closePokedexEnergyHelp();
      } else if (typeof global.closePokedexEnergyHelp === 'function') {
        global.closePokedexEnergyHelp();
      }

      // 3. 關閉天梯與百科各浮窗
      if (global.WikiDB) {
        if (typeof global.WikiDB.closeLadderEnergyHelp === 'function') global.WikiDB.closeLadderEnergyHelp();
        if (typeof global.WikiDB.closeSkillLadderEnergyHelp === 'function') global.WikiDB.closeSkillLadderEnergyHelp();
        if (typeof global.WikiDB.closeSkillDrawHelpModal === 'function') global.WikiDB.closeSkillDrawHelpModal();
        if (typeof global.WikiDB.closeSleepStylePopover === 'function') global.WikiDB.closeSleepStylePopover();
      }
      if (typeof global.closeLadderEnergyHelp === 'function') global.closeLadderEnergyHelp();
      if (typeof global.closeSkillLadderEnergyHelp === 'function') global.closeSkillLadderEnergyHelp();
      if (typeof global.closeSkillDrawHelpModal === 'function') global.closeSkillDrawHelpModal();
      if (typeof global.closeSleepStylePopover === 'function') global.closeSleepStylePopover();

      // 4. 清理 DOM 元素狀態
      if (typeof global.document !== 'undefined') {
        const pPop = global.document.getElementById('pokedex-energy-help-popover');
        if (pPop) pPop.style.display = 'none';
        const lPop = global.document.getElementById('ladder-energy-help-popover');
        if (lPop) lPop.style.display = 'none';
        const skPop = global.document.getElementById('skill-ladder-energy-help-popover');
        if (skPop) skPop.style.display = 'none';
        const sPop = global.document.getElementById('ladder-skill-help-modal');
        if (sPop) sPop.style.display = 'none';

        const islandPop = global.document.getElementById('island-sleep-popover');
        if (islandPop && islandPop.parentNode) islandPop.parentNode.removeChild(islandPop);
        const islandBackdrop = global.document.getElementById('island-sleep-popover-backdrop');
        if (islandBackdrop && islandBackdrop.parentNode) islandBackdrop.parentNode.removeChild(islandBackdrop);

        if (typeof global.document.querySelectorAll === 'function') {
          const helpButtons = global.document.querySelectorAll(
            '.pokedex-formula-help-btn, .ladder-formula-help-btn, .ladder-help-icon-btn, .special-skill-badge, .pot-expansion-help-btn'
          );
          helpButtons.forEach(function (btn) {
            btn.classList.remove('active');
            btn.setAttribute('aria-expanded', 'false');
            if (typeof btn.blur === 'function') btn.blur();
          });

          const activeNodes = global.document.querySelectorAll('.ladder-node.tooltip-active');
          activeNodes.forEach(function (node) {
            node.classList.remove('tooltip-active');
            const tip = node.querySelector && node.querySelector('.ladder-node-tooltip');
            if (tip && tip.style) {
              tip.style.marginLeft = '';
              tip.style.removeProperty('--tooltip-shift-x');
            }
          });
          global.document.querySelectorAll('.group-selected').forEach(function (el) {
            el.classList.remove('group-selected');
          });
          const activeTrackRows = global.document.querySelectorAll('.ladder-track-row.has-active-tooltip, .ladder-tail-track-row.has-active-tooltip, .ladder-tail-standalone-container.has-active-tooltip');
          activeTrackRows.forEach(function (row) {
            row.classList.remove('has-active-tooltip');
          });
        }

        if (global.document.activeElement && typeof global.document.activeElement.blur === 'function' && global.document.activeElement !== global.document.body) {
          const activeTag = (global.document.activeElement.tagName || '').toUpperCase();
          const isFormField = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || global.document.activeElement.isContentEditable;
          if (!isFormField) {
            global.document.activeElement.blur();
          }
        }
      }
    },

    /**
     * 將天梯節點浮窗夾鉗在可視視口內，避免手機端左右裁切
     */
    clampTooltipToViewport: function (nodeEl, padding) {
      if (!nodeEl || typeof global.window === 'undefined' || typeof nodeEl.querySelector !== 'function') return;
      const pad = typeof padding === 'number' ? padding : 10;
      const vw = global.window.innerWidth || (global.document && global.document.documentElement ? global.document.documentElement.clientWidth : 0);
      if (!vw || vw <= 0) return;
      if (nodeEl === _lastClampedNode && pad === _lastClampedPadding && vw === _lastClampedVw) return;
      const tip = nodeEl.querySelector('.ladder-node-tooltip');
      if (!tip || typeof tip.getBoundingClientRect !== 'function') return;
      _lastClampedNode = nodeEl;
      _lastClampedPadding = pad;
      _lastClampedVw = vw;
      tip.style.marginLeft = '';
      tip.style.removeProperty('--tooltip-shift-x');
      const rect = tip.getBoundingClientRect();
      if (!rect || rect.width === 0) return;
      let shiftX = 0;
      if (rect.left < pad) {
        shiftX = Math.ceil(pad - rect.left);
      } else if (rect.right > vw - pad) {
        shiftX = Math.floor((vw - pad) - rect.right);
      }
      if (shiftX !== 0) {
        tip.style.setProperty('--tooltip-shift-x', shiftX + 'px');
        tip.style.marginLeft = shiftX + 'px';
      }
    },

    /**
     * 統一處理全站 Escape 鍵關閉浮窗或最上層彈窗
     */
    dismissTopmostModalOrTooltip: function () {
      if (PopoverCoordinator.hasAnyOpen()) {
        PopoverCoordinator.dismissAll();
        return true;
      }
      if (typeof global.document === 'undefined') return false;
      const closeOrder = [
        { modal: 'cloud-auth-modal', close: 'cloud-auth-close-btn' },
        { modal: 'box-conflict-modal', close: 'box-conflict-cancel-btn' },
        { modal: 'box-edit-modal', close: 'box-modal-close-btn' },
        { modal: 'settings-credits-modal', close: 'settings-credits-close-btn' },
        { modal: 'settings-modal', close: 'settings-modal-close-btn' },
        { modal: 'wiki-item-detail-modal', close: 'wiki-item-modal-close-btn' },
        { modal: 'ing-ranking-modal', close: 'ing-ranking-modal-close' },
        { modal: 'ladder-recipe-modal', close: 'ladder-recipe-modal-close' },
        { modal: 'recipe-detail-modal', close: 'recipe-modal-close' },
        { modal: 'pokedex-detail-modal', close: 'pokedex-modal-close' },
        { modal: 'appraisal-modal', close: 'appraisal-modal-close' }
      ];
      for (let i = 0; i < closeOrder.length; i++) {
        const entry = closeOrder[i];
        const m = global.document.getElementById(entry.modal);
        if (!m) continue;
        const isVisible = (m.style && m.style.display && m.style.display !== 'none') || m.classList.contains('active') || m.classList.contains('open');
        if (!isVisible) continue;
        const closeBtn = global.document.getElementById(entry.close) || m.querySelector('[class*="close-btn"], .modal-close');
        if (closeBtn && typeof closeBtn.click === 'function') {
          closeBtn.click();
          return true;
        }
      }
      return false;
    }
  };

  if (typeof global.document !== 'undefined' && typeof global.document.addEventListener === 'function' && !global._pkEscModalBound) {
    global._pkEscModalBound = true;
    global.document.addEventListener('keydown', function (e) {
      if (e && e.key === 'Escape') {
        PopoverCoordinator.dismissTopmostModalOrTooltip();
      }
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PopoverCoordinator;
  }
  if (typeof global !== 'undefined') {
    global.PopoverCoordinator = PopoverCoordinator;
    global.dismissAllFloatingTooltips = PopoverCoordinator.dismissAll;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
