  function getIslandSpawnsCoordinatorEls() {
    const isH5 = !!(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
    const islandsPane = document.getElementById('wiki-subpanel-islands');
    const scroller = (isH5 && islandsPane) ? islandsPane : document.getElementById('panel-wiki');
    const host = document.querySelector('#wiki-subpanel-islands .island-spawns-coordinator');
    const card = host && host.querySelector('.island-spawns-card');
    const wrap = card && card.querySelector('.wiki-table-wrapper');
    const subnav = document.querySelector('#panel-wiki .wiki-subnav-bar');
    return { scroller: scroller, host: host, card: card, wrap: wrap, subnav: subnav };
  }

  function islandSpawnsTabActive() {
    if (currentWikiSubTab !== 'islands') return false;
    const panel = document.getElementById('wiki-subpanel-islands');
    return !!(panel && panel.classList.contains('active') && !panel.classList.contains('vp-pane-offscreen') && panel.style.display !== 'none');
  }

  function releaseIslandSpawnsPin() {
    const els = getIslandSpawnsCoordinatorEls();
    if (els.card) {
      els.card.classList.remove('is-spawns-pinned', 'is-spawns-drag-frozen');
      els.card.style.left = '';
      els.card.style.width = '';
      els.card.style.removeProperty('--spawns-pin-top');
      els.card.style.removeProperty('--spawns-pin-h');
      els.card.style.removeProperty('--spawns-drag-top');
    }
    if (els.host) els.host.style.height = '';
    if (els.wrap) els.wrap.scrollTop = 0;
  }

  function freezeIslandSpawnsPinForDrag(freeze) {
    if (!document.body || !document.body.classList.contains('mobile-h5-app')) return;
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.card || !els.host) return;
    if (freeze) {
      if (!els.card.classList.contains('is-spawns-pinned')) return;
      if (els.card.classList.contains('is-spawns-drag-frozen')) return;
      const pinTop = els.subnav
        ? els.subnav.getBoundingClientRect().bottom
        : (els.scroller ? els.scroller.getBoundingClientRect().top : 0);
      const hostRect = els.host.getBoundingClientRect();
      const offsetTop = Math.max(0, Math.round(pinTop - hostRect.top));
      els.card.style.setProperty('--spawns-drag-top', offsetTop + 'px');
      els.card.classList.add('is-spawns-drag-frozen');
    } else {
      if (els.card.classList.contains('is-spawns-drag-frozen')) {
        els.card.classList.remove('is-spawns-drag-frozen');
        els.card.style.removeProperty('--spawns-drag-top');
      }
      if (islandSpawnsTabActive()) {
        applyIslandSpawnsCoordinator();
      }
    }
  }

  function applyIslandSpawnsCoordinator() {
    if (!document.body || !document.body.classList.contains('mobile-h5-app')) return;
    const islandsPane = document.getElementById('wiki-subpanel-islands');
    if (islandsPane && (islandsPane.classList.contains('vp-active-pane') || islandsPane.classList.contains('vp-pane-visible'))) {
      return;
    }
    if (!islandSpawnsTabActive()) {
      if (islandsPane && islandsPane.classList.contains('vp-pane-offscreen')) {
        freezeIslandSpawnsPinForDrag(true);
        return;
      }
      releaseIslandSpawnsPin();
      return;
    }
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.scroller || !els.host || !els.card || !els.wrap) return;
    // 批次執行所有 Layout 讀取，避免讀寫交錯觸發 Forced Synchronous Layout
    const sRect = els.scroller.getBoundingClientRect();
    const pinTop = els.subnav ? els.subnav.getBoundingClientRect().bottom : sRect.top;
    const hostRect = els.host.getBoundingClientRect();
    const pinH = Math.max(160, Math.round(sRect.bottom - pinTop));
    const shouldPin = hostRect.top <= pinTop + 0.5;
    // 批次執行所有 DOM Style 寫入
    els.card.style.setProperty('--spawns-pin-h', pinH + 'px');
    if (!shouldPin) {
      els.card.classList.remove('is-spawns-pinned');
      els.card.style.left = '';
      els.card.style.width = '';
      els.card.style.removeProperty('--spawns-pin-top');
      els.host.style.height = '';
      els.wrap.scrollTop = 0;
      return;
    }
    if (!els.host.style.height) {
      els.host.style.height = pinH + 'px';
    }
    els.card.classList.add('is-spawns-pinned');
    els.card.style.setProperty('--spawns-pin-top', pinTop + 'px');
    els.card.style.left = hostRect.left + 'px';
    els.card.style.width = hostRect.width + 'px';
  }

  let _islandCoordRafId = 0;

  function scheduleIslandSpawnsCoordinator() {
    if (_islandCoordRafId) return;
    if (typeof requestAnimationFrame === 'function') {
      _islandCoordRafId = requestAnimationFrame(function () {
        _islandCoordRafId = 0;
        applyIslandSpawnsCoordinator();
      });
    } else {
      applyIslandSpawnsCoordinator();
    }
  }

  function consumeIslandSpawnsNestedDy(dy) {
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.scroller || !els.wrap || !els.card || !dy) return;
    if (!els.card.classList.contains('is-spawns-pinned')) {
      els.scroller.scrollTop += dy;
      scheduleIslandSpawnsCoordinator();
      return;
    }
    if (els.wrap.scrollTop <= 0 && dy < 0) {
      els.scroller.scrollTop += dy;
      scheduleIslandSpawnsCoordinator();
    }
  }

  function onIslandSpawnsCardTouchStart(e) {
    if (e.touches && e.touches[0]) islandSpawnsTouchY = e.touches[0].clientY;
  }

  function onIslandSpawnsCardTouchMove(e) {
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.card || !els.card.classList.contains('is-spawns-pinned')) return;
    if (!e.touches || !e.touches[0]) return;
    const y = e.touches[0].clientY;
    const dy = islandSpawnsTouchY - y;
    islandSpawnsTouchY = y;
    if (!dy) return;
    if (els.wrap && els.wrap.scrollTop <= 0 && dy < 0) {
      if (e.cancelable) e.preventDefault();
      consumeIslandSpawnsNestedDy(dy);
    }
  }

  function onIslandSpawnsCardWheel(e) {
    const els = getIslandSpawnsCoordinatorEls();
    if (!els.card || !els.card.classList.contains('is-spawns-pinned')) return;
    if (e.deltaY < 0 && els.wrap && els.wrap.scrollTop <= 0) {
      if (e.cancelable) e.preventDefault();
      consumeIslandSpawnsNestedDy(e.deltaY);
    }
  }

  function bindIslandSpawnsCoordinator() {
    if (!document.body || !document.body.classList.contains('mobile-h5-app')) return;
    const els = getIslandSpawnsCoordinatorEls();
    if (els.scroller && els.scroller.dataset.spawnsCoordinatorBound !== '1') {
      els.scroller.dataset.spawnsCoordinatorBound = '1';
      els.scroller.addEventListener('scroll', scheduleIslandSpawnsCoordinator, { passive: true });
      window.addEventListener('resize', scheduleIslandSpawnsCoordinator);
    }
    if (els.card && els.card.dataset.spawnsCoordinatorBound !== '1') {
      els.card.dataset.spawnsCoordinatorBound = '1';
      els.card.addEventListener('touchstart', onIslandSpawnsCardTouchStart, { passive: true });
      els.card.addEventListener('touchmove', onIslandSpawnsCardTouchMove, { passive: false });
      els.card.addEventListener('wheel', onIslandSpawnsCardWheel, { passive: false });
    }
    applyIslandSpawnsCoordinator();
  }

  function refreshIslandsSubpanel() {
    const panel = document.getElementById('wiki-subpanel-islands');
    const panelWiki = document.getElementById('panel-wiki');
    const live = (typeof document !== 'undefined' && document.querySelector)
      ? document.querySelector('.island-scene-layer')
      : null;
    if (live && panelWiki && live.parentElement !== panelWiki && typeof panelWiki.insertBefore === 'function') {
      panelWiki.insertBefore(live, panelWiki.firstChild);
    }
    if (panel) {
      panel.innerHTML = renderIslandsSubpanel();
    }
    placeIslandSceneLayer();
    try { scrollActiveIslandTabIntoView(); } catch (e) {}
    try { bindIslandSpawnsCoordinator(); } catch (e) {}
  }

  function renderIslandsSubpanel() {
    const getLocIslandName = (isl) => {
      if (!isl) return '';
      return window.I18N?.getIslandName?.(isl.name) || (window.I18N?.field?.(isl, 'name') ?? isl.name);
    };
    const island = ISLANDS_DATA.find(i => i.id === currentIslandId) || ISLANDS_DATA[0];
    const isExpert = island.hasExpertMode && isExpertModeActive;

    const normalNavHtml = ISLANDS_DATA.map(isl => {
      const isActive = !isExpert && isl.id === currentIslandId;
      const islName = getLocIslandName(isl);
      const thumbSrc = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? (window.resolveLocalAssetUrl(isl.image) || isl.image)
        : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function') ? (window.mapExternalToLocalAsset(isl.image) || isl.image) : isl.image);
      return `
        <button type="button" class="island-tab-btn ${isActive ? 'active' : ''}" onclick="window.WikiDB.selectIsland('${isl.id}', false)" title="${islName}" aria-label="${islName}">
          <img src="${thumbSrc}" class="island-tab-thumb" alt="${islName}" width="48" height="48" loading="lazy" decoding="async" data-orig="${isl.image || ''}">
          <span class="island-tab-indicator"></span>
        </button>
      `;
    }).join('');

    const exIslands = ISLANDS_DATA.filter(isl => isl.hasExpertMode);
    const exNavHtml = exIslands.map(isl => {
      const isActive = isExpert && isl.id === currentIslandId;
      const baseName = getLocIslandName(isl);
      const islName = baseName + ' EX';
      const thumbSrc = (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
        ? (window.resolveLocalAssetUrl(isl.image) || isl.image)
        : ((typeof window !== 'undefined' && typeof window.mapExternalToLocalAsset === 'function') ? (window.mapExternalToLocalAsset(isl.image) || isl.image) : isl.image);
      return `
        <button type="button" class="island-tab-btn island-tab-ex-item ${isActive ? 'active' : ''}" onclick="window.WikiDB.selectIsland('${isl.id}', true)" title="${islName}" aria-label="${islName}">
          <div class="island-tab-thumb-wrapper">
            <img src="${thumbSrc}" class="island-tab-thumb" alt="${islName}" width="48" height="48" loading="lazy" decoding="async" data-orig="${isl.image || ''}">
            <span class="island-tab-ex-tag">EX</span>
          </div>
          <span class="island-tab-indicator"></span>
        </button>
      `;
    }).join('');

    let berriesHtml = '';
    if (island.berriesMode === 'random') {
      if (isExpert) {
        berriesHtml = `
          <div class="island-berries-section">
            <span class="island-berries-label">${window.I18N?.t?.('wiki.ui_island_fav_berries') ?? '喜好樹果:'}</span>
            <span class="island-ex-berry-rule">${window.I18N?.t?.('wiki.ui_island_ex_berry_random') ?? '1種主樹果 + 2種副樹果 (每週隨機)'}</span>
          </div>
        `;
      } else {
        // 萌綠森林為每週隨機樹果, 依需求不展示亦不說明
        berriesHtml = '';
      }
    } else {
      const activeFavBerries = (isExpert && island.expertMode && island.expertMode.favoriteBerries)
        ? island.expertMode.favoriteBerries
        : (island.favoriteBerries || []);
      const berryChips = activeFavBerries.map(bName => {
        const bInfo = BERRY_VALUES_DATA.find(b => b.name === bName);
        const displayName = window.I18N?.getBerryName?.(bName) || (window.I18N?.text?.(bName) ?? bName);
        const rawIconSrc = bInfo ? bInfo.icon : '';
        const iconSrc = (rawIconSrc && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawIconSrc)
          : rawIconSrc;
        const rawType = bInfo ? bInfo.type : '';
        const typeLabel = window.I18N?.getTypeName?.(rawType) || (window.I18N?.text?.(rawType) ?? rawType);
        return `
          <div class="island-berry-chip island-berry-icon-only" title="${displayName} (${typeLabel})">
            ${iconSrc ? `<img src="${iconSrc}" class="island-berry-icon" alt="${displayName}" width="38" height="38" loading="lazy" decoding="async" data-orig="${rawIconSrc}">` : ''}
          </div>
        `;
      }).join('');
      const exBerryRuleHtml = isExpert
        ? `<span class="island-ex-berry-rule">${window.I18N?.t?.('wiki.ui_island_ex_berry_choice') ?? '3選1主果 + 2隨機'}</span>`
        : '';
      berriesHtml = `
        <div class="island-berries-section">
          <span class="island-berries-label">${window.I18N?.t?.('wiki.ui_island_fav_berries') ?? '喜好樹果:'}</span>
          <div class="island-berries-list">${berryChips}</div>
          ${exBerryRuleHtml}
        </div>
      `;
    }

    function renderIslandSleepCell(p, star, rankStr) {
      if (!rankStr || rankStr === '-') {
        return `<span class="rank-badge rank-dash" title="${window.I18N?.t?.('wiki.ui_rank_unavailable') ?? '未出現'}">-</span>`;
      }
      const badgeHtml = formatSnorlaxRankBadge(rankStr);
      const style = getSleepStyleData(p.name, star);
      const safePkmName = (p.name || '').replace(/'/g, "\\'");
      const isCollected = typeof isSleepStyleCollected === 'function' ? isSleepStyleCollected(p.name, star) : false;
      const checkBtnTitle = isCollected
        ? (window.I18N?.t?.('wiki.ui_sleep_collected_title') ?? '已收集 (點擊標記為未收集)')
        : (window.I18N?.t?.('wiki.ui_sleep_uncollected_title') ?? '未收集 (點擊標記為已收集)');
      const checkBtnHtml = `
        <button type="button" class="island-style-check-btn ${isCollected ? 'is-checked' : ''}" data-pkm="${safePkmName}" data-star="${star}" onclick="window.WikiDB.toggleCollectedSleepStyle('${safePkmName}', ${star}, event)" title="${checkBtnTitle}" aria-label="${checkBtnTitle}">${isCollected ? '[✓]' : '[ ]'}</button>
      `;

      if (!style) {
        return `<div class="island-sleep-cell-wrap ${isCollected ? 'is-style-collected' : 'is-style-uncollected'}">${badgeHtml}${checkBtnHtml}</div>`;
      }

      return `
        <div class="island-sleep-cell-wrap ${isCollected ? 'is-style-collected' : 'is-style-uncollected'}" 
             data-pkm="${safePkmName}" 
             data-star="${star}" 
             data-rank="${rankStr}"
             onmouseenter="window.WikiDB.showSleepStylePopover('${safePkmName}', ${star}, '${rankStr}', this, event)"
             onmouseleave="window.WikiDB.closeSleepStylePopover()"
             onclick="window.WikiDB.showSleepStylePopover('${safePkmName}', ${star}, '${rankStr}', this, event)">
          ${badgeHtml}
          ${checkBtnHtml}
        </div>
      `;
    }

    const activeEnergyTiers = (isExpert && island.expertMode && island.expertMode.snorlaxEnergyTiers)
      ? island.expertMode.snorlaxEnergyTiers
      : island.snorlaxEnergyTiers;

    const energyRows = activeEnergyTiers.map(t => `
      <tr>
        <td class="font-bold island-td-mid">${formatSnorlaxRankBadge(t.rank)}</td>
        <td class="font-bold text-accent island-td-mid">${t.energy.toLocaleString()}</td>
      </tr>
    `).join('');

    function formatEnergyK(val) {
      if (!val || val === 0) return '0';
      if (val >= 1000000) {
        return '≥ ' + (val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1) + 'M';
      }
      if (val >= 10000) {
        return '≥ ' + (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k';
      }
      return '≥ ' + val.toLocaleString();
    }

    function getMinRankForDrowsyPower(powerStr, tiers) {
      if (!powerStr || !tiers || !tiers.length) return { rank: 'Basic 1', energy: 0 };
      const cleanNum = parseInt(String(powerStr).replace(/[^0-9]/g, ''), 10) || 0;
      if (cleanNum === 0) return { rank: 'Basic 1', energy: 0 };
      const minEnergyNeeded = Math.ceil(cleanNum / 100);

      if (tiers.length >= 35) {
        let rank = tiers[0].rank || 'Basic 1';
        for (let i = 0; i < tiers.length; i++) {
          if (minEnergyNeeded >= tiers[i].energy) {
            rank = tiers[i].rank;
          } else {
            break;
          }
        }
        return { rank, energy: minEnergyNeeded };
      }

      const great1Obj = tiers.find(t => t.rank === 'Great 1') || { energy: 23385 };
      const ultra1Obj = tiers.find(t => t.rank === 'Ultra 1') || { energy: 79197 };
      const master1Obj = tiers.find(t => t.rank === 'Master 1') || { energy: 187832 };

      const g1 = great1Obj.energy;
      const u1 = ultra1Obj.energy;
      const m1 = master1Obj.energy;

      let rank = 'Basic 1';
      if (minEnergyNeeded < g1) {
        const ratio = minEnergyNeeded / g1;
        if (ratio < 0.133) rank = 'Basic 1';
        else if (ratio < 0.307) rank = 'Basic 2';
        else if (ratio < 0.500) rank = 'Basic 3';
        else if (ratio < 0.733) rank = 'Basic 4';
        else rank = 'Basic 5';
      } else if (minEnergyNeeded < u1) {
        const ratio = (minEnergyNeeded - g1) / (u1 - g1);
        if (ratio < 0.145) rank = 'Great 1';
        else if (ratio < 0.321) rank = 'Great 2';
        else if (ratio < 0.531) rank = 'Great 3';
        else if (ratio < 0.757) rank = 'Great 4';
        else rank = 'Great 5';
      } else if (minEnergyNeeded < m1) {
        const ratio = (minEnergyNeeded - u1) / (m1 - u1);
        if (ratio < 0.132) rank = 'Ultra 1';
        else if (ratio < 0.276) rank = 'Ultra 2';
        else if (ratio < 0.422) rank = 'Ultra 3';
        else if (ratio < 0.708) rank = 'Ultra 4';
        else rank = 'Ultra 5';
      } else {
        rank = 'Master 1';
        for (let i = 0; i < tiers.length; i++) {
          if (tiers[i].rank.startsWith('Master') && minEnergyNeeded >= tiers[i].energy) {
            rank = tiers[i].rank;
          }
        }
      }
      return { rank, energy: minEnergyNeeded };
    }

    const activeFullEnergyTiers = (isExpert && island.expertMode && Array.isArray(island.expertMode.fullRankEnergyTiers))
      ? island.expertMode.fullRankEnergyTiers
      : (Array.isArray(island.fullRankEnergyTiers) ? island.fullRankEnergyTiers : activeEnergyTiers);
    const activeDrowsyPowerSpawns = (isExpert && island.expertMode && Array.isArray(island.expertMode.drowsyPowerSpawns))
      ? island.expertMode.drowsyPowerSpawns
      : (island.drowsyPowerSpawns || []);

    const drowsyRows = activeDrowsyPowerSpawns.map(d => {
      const match = getMinRankForDrowsyPower(d.power, activeFullEnergyTiers);
      const energyText = formatEnergyK(match.energy);
      return `
        <tr>
          <td class="font-bold text-success island-td-mid">${d.count} ${window.I18N?.t?.('wiki.ui_pkm_count_unit') ?? '隻'}</td>
          <td class="font-bold island-td-mid">${d.power}</td>
          <td class="island-drowsy-rank-td">
            <div class="island-drowsy-rank-stack">
              ${formatSnorlaxRankBadge(match.rank)}
              <span class="island-drowsy-energy-sub">${energyText}</span>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const sleepTypeNameMap = {
      dozing: window.I18N?.t?.('wiki.ui_sleep_dozing') ?? '淺淺入夢',
      snoozing: window.I18N?.t?.('wiki.ui_sleep_snoozing') ?? '安然入睡',
      slumbering: window.I18N?.t?.('wiki.ui_sleep_slumbering') ?? '深深入眠'
    };

    const activeSpawns = (typeof getActiveIslandSpawns === 'function')
      ? getActiveIslandSpawns(island, isExpert)
      : (island.spawns || { dozing: [], snoozing: [], slumbering: [] });

    let dozingList = (activeSpawns && activeSpawns.dozing) ? activeSpawns.dozing.map(p => ({ ...p, sleepType: 'dozing' })) : [];
    let snoozingList = (activeSpawns && activeSpawns.snoozing) ? activeSpawns.snoozing.map(p => ({ ...p, sleepType: 'snoozing' })) : [];
    let slumberingList = (activeSpawns && activeSpawns.slumbering) ? activeSpawns.slumbering.map(p => ({ ...p, sleepType: 'slumbering' })) : [];

    if (isIslandLegendaryOnly) {
      dozingList = dozingList.filter(isLegendaryPokemon);
      snoozingList = snoozingList.filter(isLegendaryPokemon);
      slumberingList = slumberingList.filter(isLegendaryPokemon);
    }

    if (typeof isIslandUncollectedOnly !== 'undefined' && isIslandUncollectedOnly && typeof hasUncollectedStylesOnRow === 'function') {
      dozingList = dozingList.filter(hasUncollectedStylesOnRow);
      snoozingList = snoozingList.filter(hasUncollectedStylesOnRow);
      slumberingList = slumberingList.filter(hasUncollectedStylesOnRow);
    }

    let spawnList = [];
    if (currentIslandSleepType === 'all') {
      spawnList = [...dozingList, ...snoozingList, ...slumberingList];
    } else if (currentIslandSleepType === 'dozing') {
      spawnList = [...dozingList];
    } else if (currentIslandSleepType === 'snoozing') {
      spawnList = [...snoozingList];
    } else if (currentIslandSleepType === 'slumbering') {
      spawnList = [...slumberingList];
    } else {
      spawnList = [...dozingList, ...snoozingList, ...slumberingList];
    }

    // 全島嶼睡姿排序處理 (依選中欄位進行 降冪 -> 升冪 -> 預設編號排序)
    if (islandSpawnsSortCol === 'pokemon') {
      spawnList.sort((a, b) => {
        const orderA = getIslandPokemonDexOrder(a);
        const orderB = getIslandPokemonDexOrder(b);
        if (islandSpawnsSortDir === 'desc') {
          if (orderB !== orderA) return orderB - orderA;
          return (b.name || '').localeCompare(a.name || '');
        } else {
          if (orderA !== orderB) return orderA - orderB;
          return (a.name || '').localeCompare(b.name || '');
        }
      });
    } else if (['s1', 's2', 's3', 's4'].includes(islandSpawnsSortCol)) {
      const col = islandSpawnsSortCol;
      spawnList.sort((a, b) => {
        const scoreA = getSnorlaxRankScore(a[col]);
        const scoreB = getSnorlaxRankScore(b[col]);

        if (scoreA >= 0 && scoreB < 0) return -1;
        if (scoreA < 0 && scoreB >= 0) return 1;

        if (scoreA >= 0 && scoreB >= 0 && scoreA !== scoreB) {
          if (islandSpawnsSortDir === 'desc') {
            return scoreB - scoreA;
          } else {
            return scoreA - scoreB;
          }
        }

        const orderDiff = getIslandPokemonDexOrder(a) - getIslandPokemonDexOrder(b);
        if (orderDiff !== 0) return orderDiff;
        return (a.name || '').localeCompare(b.name || '');
      });
    } else {
      // 全島嶼睡姿一律整合並依全國圖鑑編號由小到大排序, 避免三個睡眠狀態分塊堆疊不直觀
      spawnList.sort((a, b) => {
        const orderDiff = getIslandPokemonDexOrder(a) - getIslandPokemonDexOrder(b);
        if (orderDiff !== 0) return orderDiff;
        return (a.name || '').localeCompare(b.name || '');
      });
    }

    let spawnsRows = '';
    if (spawnList.length === 0) {
      const emptyMsg = isIslandLegendaryOnly
        ? (window.I18N?.t?.('wiki.ui_island_leg_empty') ?? '目前選取條件下無棲息之神獸寶可夢')
        : (window.I18N?.t?.('wiki.ui_island_empty') ?? '目前無符合條件之寶可夢');
      spawnsRows = `
        <tr>
          <td colspan="5" class="island-spawns-empty-td">
            ${emptyMsg}
          </td>
        </tr>
      `;
    } else {
      spawnsRows = spawnList.map(p => {
        const pName = window.I18N?.getPokemonName?.(p.name) || (window.I18N?.field?.(p, 'name') ?? p.name);
        const rawPkmAvatar = getPokemonAvatarUrl(p, p.name_en);
        const pkmAvatar = (rawPkmAvatar && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
          ? window.resolveLocalAssetUrl(rawPkmAvatar)
          : rawPkmAvatar;
        const pkmDex = getIslandPokemonDexCode(p);
        const dexNum = parseInt(pkmDex, 10);
        const dexPrefix = isNaN(dexNum) ? '' : `#${String(dexNum).padStart(3, '0')} `;
        const sleepTypeName = p.sleepType ? (sleepTypeNameMap[p.sleepType] || '') : '';
        const tooltipText = `${dexPrefix}${pName}${sleepTypeName ? ' (' + sleepTypeName + ')' : ''}`;
        return `
          <tr data-sleep-type="${p.sleepType || ''}">
            <td class="island-spawn-td">
              <div class="island-pkm-item island-pkm-icon-only" title="${tooltipText}">
                <img src="${pkmAvatar}" class="island-pkm-avatar" alt="${pName}" title="${tooltipText}" width="32" height="32" loading="lazy" decoding="async" data-orig="${rawPkmAvatar}">
              </div>
            </td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 1, p.s1)}</td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 2, p.s2)}</td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 3, p.s3)}</td>
            <td class="island-spawn-td">${renderIslandSleepCell(p, 4, p.s4)}</td>
          </tr>
        `;
      }).join('');
    }

    const totalCount = dozingList.length + snoozingList.length + slumberingList.length;
    const dozingCount = dozingList.length;
    const snoozingCount = snoozingList.length;
    const slumberingCount = slumberingList.length;

    const basePath = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) || '';
    const starImgSrc = `${basePath}assets/star.webp`;

    function renderIslandSortTh(colKey, labelHtml, titleText, extraClass) {
      const isSorted = islandSpawnsSortCol === colKey;
      const thClass = `island-sort-th ${extraClass || 'island-th-center'} ${isSorted ? 'active-sort' : ''}`.trim();
      let arrowSvg = '';
      if (isSorted) {
        if (islandSpawnsSortDir === 'desc') {
          arrowSvg = `<svg class="island-sort-arrow-svg active" viewBox="0 0 10 6" width="10" height="6" fill="currentColor" aria-label="${window.I18N?.t?.('wiki.ui_sort_desc') ?? '降冪'}"><path d="M0 0l5 6 5-6z"/></svg>`;
        } else if (islandSpawnsSortDir === 'asc') {
          arrowSvg = `<svg class="island-sort-arrow-svg active" viewBox="0 0 10 6" width="10" height="6" fill="currentColor" aria-label="${window.I18N?.t?.('wiki.ui_sort_asc') ?? '升冪'}"><path d="M0 6l5-6 5 6z"/></svg>`;
        }
      } else {
        arrowSvg = `<svg class="island-sort-arrow-svg inactive" viewBox="0 0 10 12" width="8" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5L5 1.5L8 4.5M2 7.5L5 10.5L8 7.5"/></svg>`;
      }

      if (colKey === 'pokemon') {
        return `<th class="${thClass}" onclick="window.WikiDB.sortIslandSpawns('${colKey}')" title="${titleText}" data-col="${colKey}"><span class="island-sort-arrow-wrap island-sort-arrow-inline">${arrowSvg}</span>${window.I18N?.t?.('wiki.ui_pkm_col') ?? '寶可夢'}</th>`;
      }

      return `
        <th class="${thClass}" onclick="window.WikiDB.sortIslandSpawns('${colKey}')" title="${titleText}" data-col="${colKey}">
          <div class="island-th-content">
            ${labelHtml}
            <span class="island-sort-arrow-wrap">${arrowSvg}</span>
          </div>
        </th>
      `;
    }

    const exMetaHtml = (isExpert && island.expertMode) ? `
      <div class="island-hero-meta">
        <span class="island-info-chip">${window.I18N?.field?.(island.expertMode, 'unlockReq') ?? (island.expertMode.unlockReq || '')}</span>
        <span class="island-info-chip">${window.I18N?.t?.('wiki.ui_island_ex_pass') ?? '需消耗 EX券 1張'}</span>
        <span class="island-info-chip island-chip-accent">${island.expertMode.primaryBonus ? (window.I18N?.field?.(island.expertMode, 'primaryBonus') ?? island.expertMode.primaryBonus) : (window.I18N?.field?.(island.expertMode, 'bonus') ?? (island.expertMode.bonus || ''))}</span>
        <span class="island-info-chip">${window.I18N?.field?.(island.expertMode, 'penalty') ?? (island.expertMode.penalty || '')}</span>
        <span class="island-info-chip">${window.I18N?.t?.('wiki.ui_island_ex_indep') ?? '獨立 EX 營地加成'}</span>
      </div>
    ` : '';

    const rawSceneSrc = islandSceneSrc(island);
    const sceneSrc = (rawSceneSrc && typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function')
      ? window.resolveLocalAssetUrl(rawSceneSrc)
      : rawSceneSrc;
    const islImageFallback = island.image || '';
    const heroIslandTitle = isExpert ? (getLocIslandName(island) + ' EX') : getLocIslandName(island);
    return `
      <div class="island-scene-layer" aria-hidden="true">
        <img class="island-scene-photo" src="${sceneSrc}" alt="" width="1280" height="686" fetchpriority="high" decoding="async" data-orig="${islImageFallback}">
        <div class="island-scene-fade"></div>
      </div>
      <div class="island-nav-strip">
        ${normalNavHtml}
        <div class="island-nav-divider" title="${window.I18N?.t?.('wiki.ui_island_ex_mode') ?? 'EX 專家模式'}"></div>
        ${exNavHtml}
      </div>

      <div class="island-overview-card">
        <div class="island-hero-banner">
          <div class="island-hero-body">
          <div class="island-hero-content">
            <div class="island-title-group">
              <h3 class="island-hero-title">${heroIslandTitle}</h3>
            </div>
            ${berriesHtml}
          </div>
          ${exMetaHtml}
          <div class="island-dual-grid">
        <div class="island-table-card">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_island_rank_energy') ?? '評級所需能量'}</h3>
          </div>
          <div class="wiki-table-wrapper">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="island-col-rank">${window.I18N?.t?.('wiki.ui_island_rank_col') ?? '評級'}</th>
                  <th class="island-col-energy">${window.I18N?.t?.('wiki.ui_island_energy_col') ?? '所需能量'}</th>
                </tr>
              </thead>
              <tbody>
                ${energyRows}
              </tbody>
            </table>
          </div>
        </div>

        <div class="island-table-card">
          <div class="wiki-card-header">
            <h3 class="wiki-card-title">${window.I18N?.t?.('wiki.ui_island_spawn_thresholds') ?? '出現數門檻'}</h3>
          </div>
          <div class="wiki-table-wrapper">
            <table class="wiki-data-table">
              <thead>
                <tr>
                  <th class="island-col-spawns">${window.I18N?.t?.('wiki.ui_island_spawns_col') ?? '出現數'}</th>
                  <th class="island-col-power">${window.I18N?.t?.('wiki.ui_island_min_power') ?? '最低門檻'}</th>
                  <th class="island-col-100pt">${window.I18N?.t?.('wiki.ui_island_100pt_rank') ?? '分數100分'}</th>
                </tr>
              </thead>
              <tbody>
                ${drowsyRows}
              </tbody>
            </table>
          </div>
        </div>
          </div>
          </div>
        </div>
      </div>

      <div class="island-spawns-coordinator">
      <div class="island-spawns-card">
        <div class="wiki-card-header island-spawns-header">
          <div class="island-spawns-title-wrap">
            <h3 class="wiki-card-title island-spawns-title">${window.I18N?.t?.('wiki.ui_island_habitats_title') ?? '棲息寶可夢與各星級睡姿解鎖門檻'}</h3>
            <label class="island-legendary-switch-label" title="${window.I18N?.t?.('wiki.ui_island_leg_title') ?? '僅展示神獸寶可夢'}">
              <input type="checkbox" id="island-legendary-switch" class="ladder-switch-input" ${isIslandLegendaryOnly ? 'checked' : ''} onchange="window.WikiDB.toggleIslandLegendaryOnly(this.checked)">
              <span class="ladder-switch-slider"></span>
              <span class="ladder-switch-text font-bold">${window.I18N?.t?.('wiki.ui_island_leg_label') ?? '神獸寶可夢'}</span>
            </label>
            <label class="island-legendary-switch-label island-uncollected-switch-label" title="${window.I18N?.t?.('wiki.ui_island_uncol_title') ?? '僅顯示尚有未收集睡姿之寶可夢'}">
              <input type="checkbox" id="island-uncollected-switch" class="ladder-switch-input" ${(typeof isIslandUncollectedOnly !== 'undefined' && isIslandUncollectedOnly) ? 'checked' : ''} onchange="window.WikiDB.toggleIslandUncollectedOnly(this.checked)">
              <span class="ladder-switch-slider"></span>
              <span class="ladder-switch-text font-bold">${window.I18N?.t?.('wiki.ui_island_uncol_label') ?? '僅未收集'}</span>
            </label>
          </div>
          <div class="island-sleep-filters">
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'all' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('all')">
              ${window.I18N?.t?.('wiki.ui_all') ?? '全部'} <span class="island-sleep-count">${totalCount}</span>
            </button>
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'dozing' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('dozing')">
              ${sleepTypeNameMap.dozing} <span class="island-sleep-count">${dozingCount}</span>
            </button>
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'snoozing' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('snoozing')">
              ${sleepTypeNameMap.snoozing} <span class="island-sleep-count">${snoozingCount}</span>
            </button>
            <button type="button" class="island-sleep-btn ${currentIslandSleepType === 'slumbering' ? 'active' : ''}" onclick="window.WikiDB.filterIslandSleepType('slumbering')">
              ${sleepTypeNameMap.slumbering} <span class="island-sleep-count">${slumberingCount}</span>
            </button>
          </div>
        </div>
        ${(() => {
          if (typeof getIslandSleepStyleStats !== 'function') return '';
          const stats = getIslandSleepStyleStats(island.id, isExpert);
          const recType = stats.recommendedSleepType || 'dozing';
          const recLabel = sleepTypeNameMap[recType] || recType;
          const recText = stats.uncollectedStyles === 0
            ? (window.I18N?.t?.('wiki.ui_island_rec_done') ?? '本島嶼睡姿已 100% 收集完成')
            : (window.I18N?.t?.('wiki.ui_island_rec_left', { recLabel, count: stats.recommendedUncollectedCount }) ?? `今晚推薦睡眠類型: ${recLabel} (尚有 ${stats.recommendedUncollectedCount} 種未收集)`);
          return `
            <div class="island-sleep-tracker-bar" id="island-sleep-tracker-bar">
              <div class="island-sleep-progress-pill">
                <span class="tracker-lbl">${window.I18N?.t?.('wiki.ui_island_collected_lbl') ?? '睡姿收集進度:'}</span>
                <strong class="tracker-val text-accent">${stats.collectedStyles} / ${stats.totalStyles}</strong>
                <span class="tracker-pct">(${stats.completionPct}%)</span>
              </div>
              <button type="button" class="island-sleep-rec-pill" onclick="window.WikiDB.filterIslandSleepType('${recType}')" title="${window.I18N?.t?.('wiki.ui_island_rec_title') ?? '點擊篩選推薦睡眠類型'}">
                <span class="rec-text font-bold">${recText}</span>
              </button>
            </div>
          `;
        })()}
        <div class="wiki-table-wrapper">
          <table class="wiki-data-table island-spawns-compact-table">
            <thead>
              <tr>
                ${renderIslandSortTh('pokemon', `<span>${window.I18N?.t?.('wiki.ui_pkm_col') ?? '寶可夢'}</span>`, window.I18N?.t?.('wiki.ui_island_sort_pkm_title') ?? '點選依寶可夢編號排序 (降冪 -> 升冪 -> 回復預設)', 'island-th-pkm')}
                ${[1, 2, 3, 4].map(star => renderIslandSortTh(`s${star}`, `<span class="sleep-star-label">${star}<img src="${starImgSrc}" class="sleep-style-star-icon" alt="Star" width="14" height="14" decoding="async" data-orig="https://www.serebii.net/pokemonsleep/star.png"></span>`, window.I18N?.t?.('wiki.ui_island_sort_star_title', { star }) ?? `點選依 ${star} 星睡姿門檻排序 (降冪 -> 升冪 -> 回復預設)`, 'island-th-center')).join('')}
              </tr>
            </thead>
            <tbody>
              ${spawnsRows}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    `;
  }

  // 監聽寶可夢與睡姿資料庫載入與更新事件，確保非同步載入完成後島嶼分頁若為活動狀態能無縫重刷圖示與睡姿彈窗
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    const refreshIfIslandsActive = function() {
      try {
        if (typeof getCurrentSubTab === 'function' && getCurrentSubTab() === 'islands') {
          refreshIslandsSubpanel();
        }
      } catch (e) {}
    };
    window.addEventListener('pokemon-data-updated', refreshIfIslandsActive);
    window.addEventListener('sleep-styles-updated', refreshIfIslandsActive);
  }
