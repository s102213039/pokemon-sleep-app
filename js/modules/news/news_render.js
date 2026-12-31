  let _newsTabIndicator = null;
  let _newsPager = null;
  const _newsHtmlCache = new Map();

  function _getNewsHtmlCacheKey(catKey) {
    const lang = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') ? window.I18N.getLanguage() : 'zh-TW';
    return `${catKey}|${searchQuery}|${filterOnlyOngoing ? 1 : 0}|${calCurrentYear}-${calCurrentMonth}-${calSelectedDay}|${lang}|${allNews.length}`;
  }

  function _getCachedNewsListHtml(catKey) {
    const key = _getNewsHtmlCacheKey(catKey);
    if (_newsHtmlCache.has(key)) return _newsHtmlCache.get(key);
    const html = buildNewsListHtml(catKey);
    if (_newsHtmlCache.size > 12) _newsHtmlCache.clear();
    _newsHtmlCache.set(key, html);
    return html;
  }

  function _getNewsOrderedCategories() {
    return CATEGORY_MAP.map(c => c.key);
  }

  function _getNewsContentContainer() {
    if (typeof document === 'undefined') return null;
    const panelNews = document.getElementById('panel-news');
    if (panelNews && typeof panelNews.querySelector === 'function') {
      const cc = panelNews.querySelector('.news-content-container');
      if (cc) return cc;
    }
    return newsListContainer ? newsListContainer.parentNode : null;
  }

  function _getNewsPageScrollContainer() {
    if (typeof document === 'undefined') return typeof window !== 'undefined' ? window : null;
    const panelNews = document.getElementById('panel-news');
    const isH5 = !!(document.body && document.body.classList && document.body.classList.contains('mobile-h5-app'));
    if (isH5) return panelNews || (typeof window !== 'undefined' ? window : null);
    if (panelNews && typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      try {
        const oy = window.getComputedStyle(panelNews).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && panelNews.scrollHeight > panelNews.clientHeight + 4) {
          return panelNews;
        }
      } catch (e) {}
    }
    return typeof window !== 'undefined' ? window : panelNews;
  }

  function _getNewsCategoryPane(catKey) {
    ensureNewsDomRefs();
    if (catKey === 'ALL') return newsListContainer;
    if (typeof document === 'undefined') return newsListContainer;
    const paneId = `news-list-pane-${catKey}`;
    let pane = document.getElementById(paneId);
    const host = _getNewsContentContainer();
    if (!pane && host && typeof document.createElement === 'function' && typeof host.appendChild === 'function') {
      pane = document.createElement('div');
      pane.id = paneId;
      pane.className = 'news-list-grid news-cat-fragment';
      pane.setAttribute('data-news-cat', catKey);
      pane.style.display = 'none';
      const footer = host.querySelector ? host.querySelector('.news-minimal-footer') : null;
      if (footer && typeof host.insertBefore === 'function') {
        host.insertBefore(pane, footer);
      } else {
        host.appendChild(pane);
      }
    }
    return pane || newsListContainer;
  }

  function _ensureNewsCategoryPane(catKey) {
    const pane = _getNewsCategoryPane(catKey);
    if (!pane) return null;
    const key = _getNewsHtmlCacheKey(catKey);
    if (pane.dataset && pane.dataset.newsSig === key && pane.children && pane.children.length > 0) {
      return pane;
    }
    pane.innerHTML = _getCachedNewsListHtml(catKey);
    if (pane.dataset) pane.dataset.newsSig = key;
    return pane;
  }

  function _bindNewsAccordionDelegate() {
    const host = _getNewsContentContainer() || newsListContainer;
    if (!host || host._hasAccordionListener || typeof host.addEventListener !== 'function') return;
    host._hasAccordionListener = true;
    host.addEventListener('click', e => {
      if (e.target && typeof e.target.closest === 'function' && (e.target.closest('a') || e.target.closest('button'))) {
        return;
      }
      const card = e.target && typeof e.target.closest === 'function' ? e.target.closest('.news-accordion-card') : null;
      if (!card) return;
      const id = card.getAttribute('data-id');
      const nowExpanded = !expandedMap.has(id);
      if (nowExpanded) expandedMap.add(id);
      else expandedMap.delete(id);
      // Keep card expansion synchronized across ALL category fragments (e.g. ALL and event)
      if (typeof host.querySelectorAll === 'function') {
        host.querySelectorAll(`.news-accordion-card[data-id="${id}"]`).forEach(c => {
          if (!c || !c.classList) return;
          if (nowExpanded) c.classList.add('expanded');
          else c.classList.remove('expanded');
        });
      } else if (card.classList) {
        if (nowExpanded) card.classList.add('expanded');
        else card.classList.remove('expanded');
      }
    });
  }

  function _commitNewsCategory(catKey) {
    currentCategory = catKey;
    if (newsCategoryContainer) {
      newsCategoryContainer.querySelectorAll('.news-tag-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-cat') === catKey);
      });
    }
    const cats = _getNewsOrderedCategories();
    const targetPane = _ensureNewsCategoryPane(catKey);
    _bindNewsAccordionDelegate();
    const hasPager = !!_newsPager;
    for (let i = 0; i < cats.length; i++) {
      const c = cats[i];
      const p = c === 'ALL' ? newsListContainer : (typeof document !== 'undefined' ? document.getElementById(`news-list-pane-${c}`) : null);
      if (!p) continue;
      if (c === catKey) {
        if (p.classList) p.classList.remove('vp-pane-offscreen');
        if (typeof p.removeAttribute === 'function') p.removeAttribute('aria-hidden');
        if (p.style) p.style.display = '';
      } else if (!hasPager) {
        if (p.style) p.style.display = 'none';
      }
    }
    if (_newsPager) {
      if (typeof _newsPager.syncFragments === 'function') _newsPager.syncFragments();
      if (typeof _newsPager.prewarm === 'function') _newsPager.prewarm(30);
    }
    if (_newsTabIndicator) {
      _newsTabIndicator.sync(false);
    }
    if (typeof window !== 'undefined' && typeof window.updateBackToTopVisibility === 'function') {
      try { window.updateBackToTopVisibility(); } catch (e) {}
    }
    return targetPane;
  }

  function switchNewsCategory(catKey, options) {
    const validKeys = _getNewsOrderedCategories();
    if (!validKeys.includes(catKey)) catKey = 'ALL';
    const prevCat = currentCategory;
    const fromPager = !!(options && options.fromPager);
    if (!fromPager && _newsPager && prevCat !== catKey) {
      _newsPager.animateTo(prevCat, catKey, (aborted) => {
        if (!aborted) _commitNewsCategory(catKey);
      });
      return;
    }
    if (!fromPager && _newsPager && typeof _newsPager.isAnimating === 'function' && _newsPager.isAnimating()) {
      _newsPager.cancel();
    }
    _commitNewsCategory(catKey);
  }

  function bindNewsSubtabPager() {
    if (typeof document === 'undefined' || typeof window === 'undefined' || !window.SubtabPager) return;
    ensureNewsDomRefs();
    const panelNews = document.getElementById('panel-news');
    if (!panelNews) return;

    if (newsCategoryContainer) {
      _newsTabIndicator = window.SubtabPager.attachTabIndicator({
        bar: newsCategoryContainer,
        btnSelector: '.news-tag-btn',
        mode: 'pill'
      });
    }

    const contentContainer = panelNews.querySelector ? panelNews.querySelector('.news-content-container') : null;
    if (contentContainer && newsListContainer) {
      _newsPager = window.SubtabPager.attachViewPager({
        id: 'news',
        gestureHost: panelNews,
        stageHost: contentContainer,
        btnSelector: '.news-tag-btn',
        keepOffscreenLaidOut: true,
        prewarmAll: true,
        getIndicator: () => _newsTabIndicator,
        getTabs: _getNewsOrderedCategories,
        getCurrentTab: () => currentCategory,
        getPanel: (catKey) => _getNewsCategoryPane(catKey),
        getPeekDisplay: () => 'flex',
        getScrollContainer: _getNewsPageScrollContainer,
        getClipTop: null,
        stickyHeaderOffset: 0,
        windowStickyOffset: 0,
        preparePanel: (targetCat) => {
          _ensureNewsCategoryPane(targetCat);
        },
        commitTab: (targetCat) => switchNewsCategory(targetCat, { fromPager: true })
      });
    }
  }

  function initCategoryTags() {
    ensureNewsDomRefs();
    if (!newsCategoryContainer) return;
    const t = (k, def) => (window.I18N && typeof window.I18N.t === 'function') ? window.I18N.t(k, def) : def;
    const labels = {
      ALL: t('news.cat_all', '全部'),
      event: t('news.cat_event', '活動'),
      update: t('news.cat_update', '更新'),
      maintenance: t('news.cat_maintenance', '維護')
    };

    // 計算各分類數量 (單次遍歷 O(N))
    const counts = { ALL: allNews.length, event: 0, update: 0, maintenance: 0 };
    for (let i = 0; i < allNews.length; i++) {
      const bk = allNews[i].badge_key;
      if (bk && counts[bk] !== undefined) counts[bk]++;
    }

    newsCategoryContainer.innerHTML = CATEGORY_MAP.map(cat => {
      const active = cat.key === currentCategory ? 'active' : '';
      const count = counts[cat.key] || 0;
      const catLabel = labels[cat.key] || window.I18N?.field?.(cat, 'label') || cat.label;
      return `
        <button type="button" class="news-tag-btn ${active}" data-cat="${cat.key}">
          <span>${catLabel}</span>
          <span class="news-tag-count">${count}</span>
        </button>
      `;
    }).join('');

    if (!newsCategoryContainer._hasListener) {
      newsCategoryContainer._hasListener = true;
      newsCategoryContainer.addEventListener('click', e => {
        const btn = e.target.closest('.news-tag-btn');
        if (btn) {
          switchNewsCategory(btn.getAttribute('data-cat'));
        }
      });
    }
    try { bindNewsSubtabPager(); } catch (e) {}
  }

  /* ─── 初始化搜尋功能與一鍵清空 ─────────────────────────── */
  function updateClearBtn() {
    if (!newsSearchInput) return;
    if (typeof window !== 'undefined' && typeof window.updateSearchInputHighlight === 'function') {
      window.updateSearchInputHighlight(newsSearchInput, newsSearchClear);
    } else if (newsSearchClear) {
      newsSearchClear.style.display = newsSearchInput.value.trim() ? 'flex' : 'none';
    }
  }

  function initSearch() {
    ensureNewsDomRefs();
    if (!newsSearchInput || newsSearchInput._hasSearchListener) return;
    newsSearchInput._hasSearchListener = true;
    let newsSearchTimer = null;

    newsSearchInput.addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      updateClearBtn();
      if (newsSearchTimer) clearTimeout(newsSearchTimer);
      newsSearchTimer = setTimeout(() => {
        newsSearchTimer = null;
        renderNews();
      }, 90);
    });

    if (newsSearchClear) {
      newsSearchClear.addEventListener('click', () => {
        if (newsSearchTimer) { clearTimeout(newsSearchTimer); newsSearchTimer = null; }
        newsSearchInput.value = '';
        searchQuery = '';
        updateClearBtn();
        newsSearchInput.focus();
        renderNews();
      });
    }
  }

  /* ─── 篩選新聞清單 ───────────────────────────────────── */
  function getFilteredNews(categoryOverride) {
    const activeCat = categoryOverride !== undefined ? categoryOverride : currentCategory;
    let ongoingEventIds = null;
    if (filterOnlyOngoing) {
      const ganttData = parseEventTimeline(allNews);
      const selectedDayStart = new Date(calCurrentYear, calCurrentMonth, calSelectedDay, 0, 0, 0);
      const selectedDayEnd = new Date(calCurrentYear, calCurrentMonth, calSelectedDay, 23, 59, 59);
      ongoingEventIds = new Set(
        ganttData.filter(ev => ev.startDate <= selectedDayEnd && ev.endDate >= selectedDayStart).map(ev => ev.id)
      );
    }

    return allNews.filter(item => {
      // 0. 若啟用了「只在下方展示進行中活動」
      if (filterOnlyOngoing && !ongoingEventIds.has(item.id)) {
        return false;
      }
      // 1. 分類過濾
      if (activeCat !== 'ALL' && item.badge_key !== activeCat) {
        return false;
      }
      // 2. 關鍵字搜尋（標題、英文標題、簡述、重點項目、預覽、日期）
      if (searchQuery) {
        const titleMatch = (item.title || '').toLowerCase().includes(searchQuery);
        const titleEnMatch = (item.title_en || '').toLowerCase().includes(searchQuery);
        const overviewMatch = (item.overview || '').toLowerCase().includes(searchQuery);
        const highlightsMatch = (Array.isArray(item.highlights) ? item.highlights : []).some(h => String(h || '').toLowerCase().includes(searchQuery));
        const dateMatch = (item.date || '').includes(searchQuery);
        const contentMatch = (item.content_preview || '').toLowerCase().includes(searchQuery);
        if (!titleMatch && !titleEnMatch && !overviewMatch && !highlightsMatch && !dateMatch && !contentMatch) {
          return false;
        }
      }
      return true;
    });
  }

  /* ─── 渲染新聞列表 (折疊式 Accordion 卡片) ─────────────── */
  const CATEGORY_LABEL_KEYS = {
    event: 'news.ui_cat_label_event',
    update: 'news.ui_cat_label_update',
    maintenance: 'news.ui_cat_label_maintenance',
    notice: 'news.ui_cat_label_notice'
  };

  function _resolveNewsPokemonName(p) {
    const rawName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
      ? window.I18N.getPokemonName(p)
      : p;
    return (window.I18N && typeof window.I18N.text === 'function')
      ? window.I18N.text(rawName)
      : rawName;
  }

  function buildNewsListHtml(categoryOverride) {
    const activeCat = categoryOverride !== undefined ? categoryOverride : currentCategory;
    const filtered = getFilteredNews(activeCat);

    if (filtered.length === 0) {
      return `
        <div class="empty-state" style="padding: 50px 20px; text-align: center;">
          <div style="font-size: 16px; font-weight: 600; color: var(--text-primary); margin-bottom: 6px;">${window.I18N?.t?.('news.ui_empty_title') ?? '找不到符合的新聞或公告'}</div>
          <div style="font-size: 13px; color: var(--text-muted);">${window.I18N?.t?.('news.ui_empty_sub') ?? '請嘗試更換搜尋關鍵字，或切換至「全部」分類。'}</div>
        </div>
      `;
    }

    return filtered.map((item, index) => {
      const isExpanded = expandedMap.has(item.id);
      const isLatest = index === 0 && activeCat === 'ALL' && !searchQuery;

      // 新登場寶可夢 / 焦點寶可夢頂部橫條
      let debutBannerHTML = '';
      if (item.debut_pokemon && item.debut_pokemon.length > 0) {
        debutBannerHTML = `
          <div class="news-debut-banner">
            <span class="news-debut-label">${window.I18N?.t?.('news.ui_debut_label') ?? '新登場：'}</span>
            <div class="news-poke-pill-group">
              ${item.debut_pokemon.map(p => `<span class="news-poke-pill-new">${escapeHtml(_resolveNewsPokemonName(p))}</span>`).join('')}
            </div>
          </div>
        `;
      } else if (item.featured_pokemon && item.featured_pokemon.length > 0 && item.badge_key === 'event') {
        debutBannerHTML = `
          <div class="news-featured-banner">
            <span class="news-featured-label">${window.I18N?.t?.('news.ui_featured_label') ?? '焦點：'}</span>
            <div class="news-poke-pill-group">
              ${item.featured_pokemon.map(p => `<span class="news-poke-pill-featured">${escapeHtml(_resolveNewsPokemonName(p))}</span>`).join('')}
            </div>
          </div>
        `;
      }

      // 渲染多維度 AI 智能摘要區塊 (Sections - 極簡純淨無邊框排版)
      let aiSectionsHTML = '';
      if (item.sections && item.sections.length > 0) {
        aiSectionsHTML = `
          <div class="news-ai-dashboard">
            <div class="news-ai-sections-grid">
              ${item.sections.map(sec => {
                const secTitle = window.I18N?.field?.(sec, 'title') ?? (sec.title || '');
                const rawItems = window.I18N?.field?.(sec, 'items') ?? sec.items;
                const secItems = Array.isArray(rawItems) ? rawItems : [];
                const cleanTitle = (secTitle || '').replace(/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\s]+/u, '').replace(/^[^\w\u4e00-\u9fa5\s]+/, '').trim();
                return `
                <div class="news-ai-section-box news-sec-${sec.key || 'general'}">
                  <div class="news-ai-section-title">
                    <span>${escapeHtml(cleanTitle)}</span>
                  </div>
                  <ul class="news-ai-section-list">
                    ${secItems.map(it => `<li>${formatAiListItem(it, item)}</li>`).join('')}
                  </ul>
                </div>
              `;}).join('')}
            </div>
          </div>
        `;
      } else if (item.highlights && item.highlights.length > 0) {
        const rawHighlights = window.I18N?.field?.(item, 'highlights') ?? item.highlights;
        const highlightsList = Array.isArray(rawHighlights) ? rawHighlights : [];
        aiSectionsHTML = `
          <div class="news-ai-highlights">
            <ul class="news-ai-list">
              ${highlightsList.map(h => `<li>${formatAiListItem(h, item)}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      const displayTitle = window.I18N?.field?.(item, 'title') ?? (item.title || '');
      const displayOverview = window.I18N?.field?.(item, 'overview') ?? (item.overview || '');

      const isEvent = item.badge_key === 'event' || (item.title && (item.title.includes('活動') || item.title.includes('企畫') || item.title.includes('企劃') || item.title.includes('快照') || item.title.includes('新月日') || item.title.includes('好眠日') || item.title.includes('秘境') || item.title.includes('超夢') || item.title.includes('夢幻') || item.title.includes('任務')));
      const isPack = (item.title && (item.title.includes('包') || item.title.includes('限定包') || item.title.includes('培育包') || item.title.includes('同樂包') || item.title.includes('紀念包')));
      const schedule = (isEvent || isPack) ? extractEventSchedule(item) : null;

      let timeStatus = null; // 'expired' | 'ongoing' | 'upcoming'
      if (schedule) {
        const now = new Date();
        if (now > schedule.endDate) {
          timeStatus = 'expired';
        } else if (now < schedule.startDate) {
          timeStatus = 'upcoming';
        } else {
          timeStatus = 'ongoing';
        }
      }

      let statusBadgeHTML = '';
      if (timeStatus === 'expired') {
        statusBadgeHTML = `<span class="news-status-badge status-expired">${window.I18N?.t?.('news.ui_status_expired') ?? '已結束'}</span>`;
      } else if (timeStatus === 'ongoing') {
        statusBadgeHTML = `<span class="news-status-badge status-ongoing">${window.I18N?.t?.('news.ui_status_ongoing') ?? '進行中'}</span>`;
      } else if (timeStatus === 'upcoming') {
        statusBadgeHTML = `<span class="news-status-badge status-upcoming">${window.I18N?.t?.('news.ui_status_upcoming') ?? '即將開始'}</span>`;
      }

      const catKey = CATEGORY_LABEL_KEYS[item.badge_key];
      const badgeLabelText = catKey
        ? (window.I18N?.t?.(catKey) ?? catKey)
        : (window.I18N?.field?.(item, 'badge_label') || window.I18N?.field?.(item, 'category') || window.I18N?.t?.('news.ui_badge_notice_default') || '公告');

      return `
        <article class="news-card news-accordion-card ${isExpanded ? 'expanded' : ''} ${isLatest ? 'news-card-featured' : ''} ${timeStatus === 'expired' ? 'is-expired' : ''}" id="news-${item.id}" data-id="${item.id}">
          <div class="news-card-header-meta">
            <div class="news-meta-left">
              <span class="news-date-badge">${item.date}</span>
              <span class="news-badge news-badge-${item.badge_key || 'notice'}" style="--badge-color:${item.badge_color || '#8b5cf6'};">
                ${badgeLabelText}
              </span>
              ${statusBadgeHTML}
              ${isLatest ? '<span class="news-latest-tag">NEW</span>' : ''}
            </div>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="news-official-link-btn" onclick="event.stopPropagation()">
              <span>${window.I18N?.t?.('news.ui_official_link') ?? '官方原文 ↗'}</span>
            </a>
          </div>

          <h3 class="news-card-title">
            <span>${escapeHtml(displayTitle)}</span>
          </h3>

          ${debutBannerHTML}

          <p class="news-overview-text">${escapeHtml(displayOverview || '')}</p>

          <div class="news-accordion-body">
            ${aiSectionsHTML}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderNews() {
    ensureNewsDomRefs();
    if (!newsListContainer) return;

    // 隱藏統計數量列
    if (newsCountBadge) {
      newsCountBadge.style.display = 'none';
    }

    const activePane = _getNewsCategoryPane(currentCategory);
    if (activePane) {
      activePane.innerHTML = _getCachedNewsListHtml(currentCategory);
      if (activePane.dataset) activePane.dataset.newsSig = _getNewsHtmlCacheKey(currentCategory);
      if (activePane.classList) activePane.classList.remove('vp-pane-offscreen');
      if (activePane.style) activePane.style.display = '';
    }
    // Keep already-mounted sibling News category fragments synchronized (e.g. after language switch while News is hidden or search/date filter change)
    const allCats = _getNewsOrderedCategories();
    for (let i = 0; i < allCats.length; i++) {
      const cat = allCats[i];
      if (cat === currentCategory) continue;
      const sibPane = cat === 'ALL' ? newsListContainer : (typeof document !== 'undefined' ? document.getElementById(`news-list-pane-${cat}`) : null);
      if (!sibPane) continue;
      const sibKey = _getNewsHtmlCacheKey(cat);
      if (!sibPane.dataset || sibPane.dataset.newsSig !== sibKey) {
        sibPane.innerHTML = _getCachedNewsListHtml(cat);
        if (sibPane.dataset) sibPane.dataset.newsSig = sibKey;
      }
    }
    _bindNewsAccordionDelegate();
    if (_newsPager) {
      if (typeof _newsPager.syncFragments === 'function') _newsPager.syncFragments();
      if (typeof _newsPager.prewarm === 'function') _newsPager.prewarm(35);
    }
  }

  /* ─── 關鍵字高亮格式化 ─────────────────────────────────── */
  const ISLAND_MAP = {
    '萌綠之島EX': 'Greengrass Isle EX',
    '萌綠之島': 'Greengrass Isle',
    '天青沙灘EX': 'Cyan Beach EX',
    '天青沙灘': 'Cyan Beach',
    '灰褐洞窟': 'Taupe Hollow',
    '白花雪原': 'Snowdrop Tundra',
    '拉碧絲湖畔': 'Lapis Lakeside',
    '寶藍湖畔': 'Lapis Lakeside',
    '黃金舊發電廠': 'Old Gold Power Plant',
    '琥褐溪谷': 'Amber Canyon'
  };

  const GAME_ITEM_TRANSLATIONS = {
    '寶可沙布蕾': 'Poké Biscuit',
    '超級沙布蕾': 'Great Biscuit',
    '高級沙布蕾': 'Ultra Biscuit',
    '大師沙布蕾': 'Master Biscuit',
    '主技能種子': 'Main Skill Seed',
    '副技能種子': 'Sub Skill Seed',
    '萬能糖果S': 'Handy Candy S',
    '萬能糖果M': 'Handy Candy M',
    '萬能糖果L': 'Handy Candy L',
    '萬能糖果': 'Handy Candy',
    '夢之塊S': 'Dream Cluster S',
    '夢之塊M': 'Dream Cluster M',
    '夢之塊L': 'Dream Cluster L',
    '夢之塊': 'Dream Cluster',
    '友好薰香': 'Friend Incense',
    '專用薰香': 'Specific Incense',
    '鑽石': 'Diamonds',
    '睡眠點數': 'Sleep Points',
    '幫手哨子': 'Helper Whistle',
    '好的營地套票': 'Good Camp Ticket',
    '露營券': 'Good Camp Ticket',
    '能量枕頭': 'Energy Pillow',
    '寶可夢的糖果': 'Pokémon Candy',
    '寶可夢糖果': 'Pokémon Candy',
    '睡意之力': 'Drowsy Power',
    '睡眠經驗值': 'Sleep EXP',
    '睡眠EXP': 'Sleep EXP',
    '幫忙速度': 'Helping Speed',
    '主技能發動機率': 'Main Skill Trigger Rate',
    '技能機率': 'Skill Trigger Rate',
    '食材發現率': 'Ingredient Finding Rate',
    '食材機率': 'Ingredient Rate',
    '料理能量': 'Cooking Strength',
    '料理效果': 'Cooking Bonus'
  };

  const ISLAND_MAP_ENTRIES = Object.entries(ISLAND_MAP);
  const GAME_ITEM_ENTRIES = Object.entries(GAME_ITEM_TRANSLATIONS);
  let _sortedNewsPkmNames = null;

  const GAME_PHRASE_RULES = [
    // 禮包名稱模式
    [/「(.+?)同樂包([SML])?」/g, '"$1 Celebration Bundle$2"'],
    [/「(.+?)培育包([SML])?」/g, '"$1 Growth Bundle$2"'],
    [/「(.+?)紀念包([SML])?」/g, '"$1 Commemorative Bundle$2"'],
    [/「(.+?)限定包([SML])?」/g, '"$1 Limited Bundle$2"'],
    [/「(.+?)包([SML])?」/g, '"$1 Pack$2"'],
    [/夏日嘉年華(\d*)/g, 'Summer Festival $1'],
    [/嘉年華(\d*)/g, 'Festival $1'],
    [/週年紀念/g, 'Anniversary '],
    [/電屬性/g, 'Electric Type '],
    [/水屬性/g, 'Water Type '],
    [/火屬性/g, 'Fire Type '],
    [/草屬性/g, 'Grass Type '],
    [/滿月/g, 'Good Sleep Day '],
    [/萬聖節/g, 'Halloween '],
    [/佳節/g, 'Holiday '],
    [/新年/g, 'New Year '],
    [/第(\d+)回/g, 'Vol. $1'],

    // 禮包文案與活動說明
    [/本商品裡裝有\s*專門迎接\s*(.+?)\s*成為夥伴並且培育牠的道具\s*，?\s*歡迎選購。?/g, 'Contains special items to help you befriend and raise $1.'],
    [/在\s*(.+?)\s*會出現的營地使用薰香，與牠相遇吧！?/g, 'Use incense in areas where $1 appears to encounter it!'],
    [/銷售期間\s*:\s*|販售期間\s*:\s*|活動期間\s*:\s*/g, 'Sale Period: '],
    [/限購(\d+)個|限購(\d+)次/g, 'Limit: $1 per user'],

    // 糖果與特殊形態通用說明
    [/※此道具與「寶可夢的糖果」相同，對道具名稱中所標示的寶可夢的不同樣子，以及(.+?)等有著特別裝扮的寶可夢也可使用。?/g, '※This item functions the same as Pokémon Candy and can also be used on different forms and special costume Pokémon (such as $1).'],

    // 更新與功能公告
    [/新增功能\s*:\s*|新增機能\s*:\s*/g, 'New Feature: '],
    [/問題修正\s*:\s*|異常修復\s*:\s*/g, 'Bug Fixes: '],
    [/平衡調整\s*:\s*/g, 'Balance Adjustments: '],
    [/的長期開發計畫/g, 'Ongoing long-term development roadmap'],
    [/透過此功能，玩家將\s*能獲得包含主技能種子在內的各種道具\s*。?/g, 'Through this feature, players will be able to obtain various items including Main Skill Seeds.'],
    [/此外，自下週起全新的「主技能種子」將會登場。?/g, 'In addition, brand-new Main Skill Seeds will debut starting next week.'],
    [/各寶可夢專用的新「主技能種子」/g, 'New Pokémon-specific Main Skill Seeds'],
    [/各寶可夢專用的全新「主技能種子」將自\s*(.+?)\s*起登場。?/g, 'Brand-new Pokémon-specific Main Skill Seeds will debut starting $1.'],
    [/的薰香/g, ' Incense'],
    [/的糖果/g, ' Candy']
  ];

  /* ─── 關鍵字高亮與雙語格式化 (編譯單一 Alternation RegExp + Per-Item 快取) ─── */
  let _enNewsReplaceRe = null;
  let _enNewsReplaceMap = null;
  let _enNewsPkmRef = null;
  const _formattedNewsItemCache = new Map();

  function _ensureEnNewsRegex() {
    const pkmMap = (window.I18N && window.I18N.POKEMON_NAMES) || null;
    if (_enNewsReplaceRe && _enNewsPkmRef === pkmMap) return;
    _enNewsPkmRef = pkmMap;
    const dict = Object.create(null);
    for (let i = 0; i < ISLAND_MAP_ENTRIES.length; i++) dict[ISLAND_MAP_ENTRIES[i][0]] = ISLAND_MAP_ENTRIES[i][1];
    for (let i = 0; i < GAME_ITEM_ENTRIES.length; i++) dict[GAME_ITEM_ENTRIES[i][0]] = GAME_ITEM_ENTRIES[i][1];
    if (pkmMap) {
      if (!_sortedNewsPkmNames) {
        _sortedNewsPkmNames = Object.keys(pkmMap).sort((a, b) => b.length - a.length);
      }
      for (let i = 0; i < _sortedNewsPkmNames.length; i++) {
        const cn = _sortedNewsPkmNames[i];
        if (dict[cn] === undefined) dict[cn] = pkmMap[cn];
      }
    }
    const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
    _enNewsReplaceMap = dict;
    _enNewsReplaceRe = keys.length > 0 ? new RegExp(keys.map(escapeRegExp).join('|'), 'g') : null;
  }

  function _applyEnNewsFormatting(str) {
    let processed = str;

    // 1. 執行語句與通用模式替換
    for (let i = 0; i < GAME_PHRASE_RULES.length; i++) {
      processed = processed.replace(GAME_PHRASE_RULES[i][0], GAME_PHRASE_RULES[i][1]);
    }

    // 2-4. 單次編譯 RegExp 同步取代島嶼、道具與寶可夢名稱
    _ensureEnNewsRegex();
    if (_enNewsReplaceRe && _enNewsReplaceMap) {
      processed = processed.replace(_enNewsReplaceRe, (m) => _enNewsReplaceMap[m] ?? m);
    }

    // 5. 標點符號與常見標籤規格化 (無 Emoji)
    return processed
      .replaceAll('、', ', ')
      .replaceAll('：', ': ')
      .replaceAll('；', '; ')
      .replaceAll('【機率中幅提升】', '【Greater Appearance Rate】')
      .replaceAll('【機率大幅提升】', '【Significantly Greater Appearance Rate】')
      .replaceAll('【機率小幅提升】', '【Slightly Greater Appearance Rate】')
      .replaceAll('【新登場】', '【New Debut】')
      .replaceAll('【各營地出現寶可夢一覽】', '【Featured Pokémon by Area】')
      .replaceAll('【活動時間】', '【Event Period】')
      .replaceAll('【活動營地】', '【Event Areas】')
      .replaceAll('【特別任務】', '【Special Missions】')
      .replaceAll('【活動禮包】', '【Event Bundles】')
      .replaceAll('【禮包內容】', '【Bundle Contents】')
      .replaceAll('【販售期間】', '【Sale Period】')
      .replaceAll('【注意事項】', '【Important Notes】')
      .replaceAll('【平衡調整】', '【Balance Adjustments】')
      .replaceAll('【機能追加】', '【New Features】')
      .replaceAll('【異常修復】', '【Bug Fixes】')
      .replaceAll('【更新維護】', '【Maintenance】')
      .replaceAll('【限定任務】', '【Limited-Time Missions】');
  }

  const NEWS_ITEM_FORMATTERS = {
    'zh-TW': (s) => s,
    'zh-CN': (s) => s,
    'en-US': _applyEnNewsFormatting
  };

  function formatAiListItem(text, item) {
    if (!text) return '';
    const langKey = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function')
      ? window.I18N.getLanguage()
      : 'zh-TW';
    const cacheKey = `${langKey}|${item && item.id ? item.id : ''}|${text}`;
    if (_formattedNewsItemCache.has(cacheKey)) {
      return _formattedNewsItemCache.get(cacheKey);
    }
    let processed = String(text);

    // 移除所有 Emoji 字符
    processed = processed.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, '').trim();

    if (window.I18N && typeof window.I18N.text === 'function') {
      processed = window.I18N.text(processed);
    }
    const postFormatter = (window.I18N && typeof window.I18N.pick === 'function')
      ? window.I18N.pick(NEWS_ITEM_FORMATTERS)
      : null;
    if (typeof postFormatter === 'function') {
      processed = postFormatter(processed);
    }

    let formatted = escapeHtml(processed);

    // 1. 機率分級標題高亮 (無 Emoji)
    formatted = formatted.replace(/【\s*(?:機率中幅提升|几率中幅提升|Greater Appearance Rate)(?:\s*(?:新登場|新登场)\/(?:焦點|焦点))?\s*】/g, '<span class="hl-rateup-mid">【' + (window.I18N?.t?.('news.ui_hl_rateup_mid') ?? '機率中幅提升') + '】</span>');
    formatted = formatted.replace(/【\s*(?:機率大幅提升|几率大幅提升|Significantly Greater Appearance Rate)(?:\s*(?:超絕UP|超绝UP))?\s*】/g, '<span class="hl-rateup-large">【' + (window.I18N?.t?.('news.ui_hl_rateup_large') ?? '機率大幅提升 超絕UP') + '】</span>');
    formatted = formatted.replace(/【\s*(?:機率小幅提升|几率小幅提升|Slightly Greater Appearance Rate)\s*】/g, '<span class="hl-rateup-small">【' + (window.I18N?.t?.('news.ui_hl_rateup_small') ?? '機率小幅提升') + '】</span>');
    formatted = formatted.replace(/【\s*(?:新登場|新登场|New Debut)\s*】/g, '<span class="hl-rateup-mid">【' + (window.I18N?.t?.('news.ui_hl_new_debut') ?? '新登場') + '】</span>');

    // 2. 新登場 / 機率中幅提升寶可夢高亮（無 Emoji）
    const debutList = item.debut_pokemon || [];
    debutList.forEach(name => {
      if (!name) return;
      const displayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? window.I18N.getPokemonName(name)
        : name;
      if (formatted.includes(displayName)) {
        formatted = formatted.replaceAll(displayName, `<span class="hl-poke-new">${displayName}</span>`);
      }
    });

    // 3. 焦點 / 機率提升寶可夢高亮（無 Emoji）
    const featList = item.featured_pokemon || [];
    featList.forEach(name => {
      if (!name || debutList.includes(name)) return;
      const displayName = (window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? window.I18N.getPokemonName(name)
        : name;
      if (formatted.includes(displayName)) {
        formatted = formatted.replaceAll(displayName, `<span class="hl-poke-feat">${displayName}</span>`);
      }
    });

    // 4. 關鍵倍率與數值高亮 (如 1.25倍, 2.5x, +1,000pt, 1,200鑽石, 3,000鑽石, 250鑽石, 1,200 Diamonds)
    formatted = formatted.replace(/([1-4](?:\.\d+)?(?:倍|x)|\+\d{1,3}(?:[,，]\d{3})*pt|(?:\d{1,3}(?:[,，]\d{3})+|\d+)\s*(?:鑽石|钻石|Diamonds))/gi, '<span class="hl-mult">$1</span>');

    // 5. 島嶼 / 營地名稱高亮 (無 Emoji)
    formatted = formatted.replace(/(Greengrass Isle EX|Greengrass Isle|Cyan Beach EX|Cyan Beach|Taupe Hollow|Snowdrop Tundra|Lapis Lakeside|Old Gold Power Plant|Amber Canyon|萌綠之島EX|萌绿之岛EX|天青沙灘EX|天青沙滩EX|萌綠之島|萌绿之岛|天青沙灘|天青沙滩|灰褐洞窟|白花雪原|拉碧絲湖畔|拉碧丝湖畔|寶藍湖畔|宝蓝湖畔|黃金舊發電廠|黄金旧发电厂|琥褐溪谷)/g, '<span class="hl-island">$1</span>');

    if (_formattedNewsItemCache.size > 1500) _formattedNewsItemCache.clear();
    _formattedNewsItemCache.set(cacheKey, formatted);
    return formatted;
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* ─── XSS 防護 ───────────────────────────────────────── */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 初始化載入新聞（僅於新聞分頁可見時載入；隱藏分頁交由 switchMainTab 按需觸發）
  function scheduleNewsInit() {
    if (isNewsPanelHidden()) {
      return;
    }
    loadNews();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', scheduleNewsInit);
    } else {
      scheduleNewsInit();
    }
  }

  let _lastNewsTabSig = null;

  // 暴露全域刷新介面（如從同步完成後觸發）
  if (typeof window !== 'undefined') {
    window.PokemonNewsApp = {
      loadNews,
      parseEventTimeline
    };
    window.NewsApp = {
      switchCategory: switchNewsCategory,
      renderCategoryHtml: buildNewsListHtml,
      render: function(force) {
        ensureNewsDomRefs();
        if (!newsLoadStarted) {
          loadNews();
        }
        const lang = (window.I18N && typeof window.I18N.getLanguage === 'function') ? window.I18N.getLanguage() : 'zh-TW';
        const nextSig = `${lang}|${currentCategory}|${searchQuery}|${filterOnlyOngoing ? 1 : 0}|${calCurrentYear}-${calCurrentMonth}-${calSelectedDay}|${allNews.length}`;
        if (!force && allNews.length > 0 && _lastNewsTabSig === nextSig && newsListContainer && newsListContainer.firstChild) {
          return;
        }
        if (allNews.length > 0) {
          _lastNewsTabSig = nextSig;
        }
        initCategoryTags();
        initSearch();
        if (allNews.length > 0) {
          renderNews();
          renderEventTimeline();
        } else if (newsListContainer && !newsListContainer.children.length) {
          newsListContainer.innerHTML = `<div class="app-loading-view"><div class="app-loading-spinner"></div><div class="app-loading-text">${window.I18N?.t?.('news.loading') ?? '載入最新公告中...'}</div></div>`;
        }
      }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PokemonNewsApp: typeof window !== 'undefined' ? window.PokemonNewsApp : { parseEventTimeline },
      parseEventTimeline
    };
  }
})();
