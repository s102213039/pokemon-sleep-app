/**
 * Pokemon Sleep - 最新更新與新聞 (News & Updates Module)
 * 載入官方繁體中文新聞、AI 智能總結、分類篩選與即時搜尋
 */

(function () {
  'use strict';

  let allNews = [];
  let currentCategory = 'ALL';
  let searchQuery = '';
  const expandedMap = new Set();

  // DOM 元素 (支援延遲 hydrate 後動態重抓，避免 null 導致空白頁)
  let newsCategoryContainer = typeof document !== 'undefined' ? document.getElementById('news-category-tags') : null;
  let newsSearchInput       = typeof document !== 'undefined' ? document.getElementById('news-search-input') : null;
  let newsSearchClear       = typeof document !== 'undefined' ? document.getElementById('news-search-clear') : null;
  let newsCountBadge        = typeof document !== 'undefined' ? document.getElementById('news-count-badge') : null;
  let newsListContainer     = typeof document !== 'undefined' ? document.getElementById('news-list-container') : null;
  let newsTimelineContainer = typeof document !== 'undefined' ? document.getElementById('news-event-timeline') : null;

  function ensureNewsDomRefs() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    if (!newsListContainer && typeof window !== 'undefined' && typeof window.hydrateAppShells === 'function') {
      try { window.hydrateAppShells(); } catch (e) {}
    }
    newsCategoryContainer = newsCategoryContainer || document.getElementById('news-category-tags');
    newsSearchInput       = newsSearchInput       || document.getElementById('news-search-input');
    newsSearchClear       = newsSearchClear       || document.getElementById('news-search-clear');
    newsCountBadge        = newsCountBadge        || document.getElementById('news-count-badge');
    newsListContainer     = newsListContainer     || document.getElementById('news-list-container');
    newsTimelineContainer = newsTimelineContainer || document.getElementById('news-event-timeline');
  }

  const CATEGORY_MAP = [
    { key: 'ALL', label: '全部', label_en: 'All' },
    { key: 'event', label: '活動', label_en: 'Events' },
    { key: 'update', label: '更新', label_en: 'Updates' },
    { key: 'maintenance', label: '維護', label_en: 'Maint.' }
  ];

  /* ─── 載入新聞資料 ───────────────────────────────────── */
  const CACHE_KEY_NEWS_JSON = 'pksleep_cache_news_json';

  function isNewsHealthy(data) {
    return Array.isArray(data) && data.length >= 20;
  }

  function scheduleDynamicNewsSync() {
    if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
    // 網頁載入執行時，透過輕量級 manifest.json 檢查雜湊是否有更新
    setTimeout(async () => {
      try {
        let remoteHash = '';
        if (window.DataCacheManager && typeof window.DataCacheManager.checkFileNeedsUpdate === 'function') {
          const check = await window.DataCacheManager.checkFileNeedsUpdate('news.json', CACHE_KEY_NEWS_JSON, false);
          if (!check.needsUpdate && Array.isArray(allNews) && allNews.length >= 20) {
            return;
          }
          remoteHash = check.remoteHash || '';
        }

        const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
        const syncCandidates = [
          `${base}data/news.json?v=${remoteHash || Date.now()}`,
          `data/news.json?v=${remoteHash || Date.now()}`,
          `../data/news.json?v=${remoteHash || Date.now()}`,
          `${base}news.json?v=${remoteHash || Date.now()}`,
          `news.json?v=${remoteHash || Date.now()}`,
          `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/news.json?t=${Date.now()}`
        ];
        const uniqueSyncUrls = Array.from(new Set(syncCandidates));
        let res = null;
        let rawText = '';
        let freshData = null;

        for (const url of uniqueSyncUrls) {
          try {
            const r = await fetch(url, { cache: 'no-cache' });
            if (r && r.ok) {
              const txt = await r.text();
              const json = JSON.parse(txt);
              if (isNewsHealthy(json)) {
                res = r;
                rawText = txt;
                freshData = json;
                break;
              } else {
                console.warn('[News Engine] 同步來源回傳公告未通過健全性檢查，跳過：', url);
              }
            }
          } catch (e) {}
        }

        if (!res || !freshData) return;

        if (window.DataCacheManager) {
          window.DataCacheManager.saveCachedJson(CACHE_KEY_NEWS_JSON, 'news.json', rawText, remoteHash);
        } else if (window.localStorage) {
          try {
            window.localStorage.setItem(CACHE_KEY_NEWS_JSON, rawText);
          } catch (e) {}
        }
        const currentLen = Array.isArray(allNews) ? allNews.length : 0;
        let hasUpdate = true;
        if (currentLen === freshData.length && currentLen > 0) {
          try {
            hasUpdate = JSON.stringify(freshData) !== JSON.stringify(allNews);
          } catch (e) {
            hasUpdate = true;
          }
        }
        if (hasUpdate) {
          allNews = freshData;
          renderEventTimeline();
          initCategoryTags();
          renderNews();
          console.log('[News Engine] 動態連線取得最新官方公告完成，已自動更新至最新資料 (' + freshData.length + ' 筆)');
        }
      } catch (e) {}
    }, 1500);
  }

  let newsLoadStarted = false;

  function isNewsPanelHidden() {
    if (typeof document === 'undefined' || !document.getElementById) return false;
    const panel = document.getElementById('panel-news');
    return !!(panel && panel.style && panel.style.display === 'none');
  }

  function applyLoadedNewsUI() {
    ensureNewsDomRefs();
    initSearch();
    if (!isNewsPanelHidden()) {
      renderEventTimeline();
      initCategoryTags();
      renderNews();
    }
  }

  async function loadNews() {
    newsLoadStarted = true;
    try {
      // 1. 優先自本機快取瞬間載入 (Cache-First 0ms 秒開：IndexedDB / LocalStorage)
      try {
        if (typeof window !== 'undefined') {
          let cachedData = null;
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_NEWS_JSON);
          } else if (window.localStorage) {
            const cachedText = window.localStorage.getItem(CACHE_KEY_NEWS_JSON);
            if (cachedText) cachedData = JSON.parse(cachedText);
          }
          if (Array.isArray(cachedData) && cachedData.length > 0 && isNewsHealthy(cachedData)) {
            allNews = cachedData;
            applyLoadedNewsUI();
            scheduleDynamicNewsSync();
            return;
          }
        }
      } catch (cacheReadErr) {}

      const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
      const defaultCandidates = [
        `${base}data/news.json`,
        `data/news.json`,
        `../data/news.json`,
        `${base}news.json`,
        `news.json`,
        `../news.json`,
        `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/news.json`
      ];
      const cleanUrls = Array.from(new Set(defaultCandidates.filter(Boolean).map(u => u.split('?')[0])));

      const maxAttempts = 3;
      let loadedText = '';
      let loadedData = null;
      let lastErr = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const uniqueUrls = attempt === 1 ? cleanUrls : cleanUrls.map(u => `${u}?t=${Date.now()}`);

        for (const url of uniqueUrls) {
          try {
            const attemptRes = await fetch(url, { cache: attempt === 1 ? 'default' : 'no-store' });
            if (!(attemptRes && attemptRes.ok)) continue;
            const text = await attemptRes.text();
            const parsed = JSON.parse(text);
            if (!isNewsHealthy(parsed)) {
              console.warn('[News Engine] 候選來源返回之公告未通過健全性檢查，跳過：', url);
              continue;
            }
            loadedText = text;
            loadedData = parsed;
            break;
          } catch (e) {
            lastErr = e;
          }
        }
        if (loadedData) break;

        // 若前次嘗試未成功，短暫退避等待後重試 (平滑跨過 GitHub Pages 部署瞬間)
        if (attempt < maxAttempts) {
          await new Promise(r => setTimeout(r, attempt * 600));
        }
      }

      if (!loadedData) {
        // 若網路請求失敗，嘗試自本機快取 (IndexedDB / LocalStorage) 離線載入
        try {
          if (typeof window !== 'undefined') {
            let cachedData = null;
            if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
              cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_NEWS_JSON);
            } else if (window.localStorage) {
              const cachedText = window.localStorage.getItem(CACHE_KEY_NEWS_JSON);
              if (cachedText) cachedData = JSON.parse(cachedText);
            }
            if (isNewsHealthy(cachedData)) {
              console.warn('[News Engine] 網路請求暫時失敗，已自動自本機離線快取載入 news.json (' + cachedData.length + ' 筆公告)');
              allNews = cachedData;
              applyLoadedNewsUI();
              scheduleDynamicNewsSync();
              return;
            }
          }
        } catch (cacheErr) {
          console.warn('[News Engine] 讀取離線快取失敗:', cacheErr);
        }
        throw lastErr || new Error('Fetch Failed');
      }

      allNews = loadedData;
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          try {
            window.localStorage.setItem(CACHE_KEY_NEWS_JSON, loadedText);
          } catch (e) {}
        }
        if (typeof window !== 'undefined' && window.DataCacheManager) {
          window.DataCacheManager.saveCachedJson(CACHE_KEY_NEWS_JSON, 'news.json', loadedText);
        }
      } catch (e) {}
      applyLoadedNewsUI();
      scheduleDynamicNewsSync();
    } catch (err) {
      newsLoadStarted = false;
      console.error('Failed to load news.json:', err);
      ensureNewsDomRefs();
      if (typeof window.__renderInPlaceError === 'function') {
        window.__renderInPlaceError('news-list-container', window.I18N?.t?.('news.ui_err_load_db') ?? '最新新聞與公告載入失敗 (news.json)', err);
      } else if (newsListContainer) {
        const safeMsg = (window.DOMUtils && typeof window.DOMUtils.escapeHtml === 'function')
          ? window.DOMUtils.escapeHtml(err.message)
          : String(err.message).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        newsListContainer.innerHTML = `
          <div class="empty-state" style="padding: 40px 20px; text-align: center;">
            <div style="font-size: 16px; font-weight: 600; color: var(--text-primary); margin-bottom: 6px;">${window.I18N?.t?.('news.ui_err_load_prefix') ?? '新聞資料載入失敗：'}${safeMsg}</div>
            <div style="font-size: 13px; color: var(--text-muted);">${window.I18N?.t?.('news.ui_err_load_hint') ?? '請稍後重整頁面，或點擊頂部「同步資料」更新最新官方新聞。'}</div>
          </div>
        `;
      }
    }
  }

  /* ─── 官方活動與禮包甘特圖時程 (Gantt Schedule Timeline) ─── */
  function extractEventSchedule(item) {
    if (!item) return null;
    if (item._cachedSchedule !== undefined) return item._cachedSchedule;
    let texts = [];
    if (Array.isArray(item.sections)) {
      item.sections.forEach(sec => {
        if (sec && Array.isArray(sec.items)) {
          sec.items.forEach(entry => {
            if (entry) texts.push(String(entry));
          });
        }
      });
    }
    if (Array.isArray(item.highlights)) {
      item.highlights.forEach(entry => {
        if (entry) texts.push(String(entry));
      });
    }
    if (item.content_preview) texts.push(String(item.content_preview));
    const combinedText = texts.join(' ');

    const regex = /(?:(\d{4})\/)?(\d{1,2})\/(\d{1,2})(?:\s*\([^\)]+\))?\s*(?:(\d{1,2}):(\d{2}))?\s*[～~-]\s*(?:(\d{4})\/)?(\d{1,2})\/(\d{1,2})(?:\s*\([^\)]+\))?\s*(?:(\d{1,2}):(\d{2}))?/g;
    let match;
    let earliestStart = null;
    let latestEnd = null;
    let startStr = '', endStr = '';

    const defaultYear = item.date ? parseInt(item.date.split('/')[0] || item.date.split('-')[0], 10) : _today.getFullYear();

    while ((match = regex.exec(combinedText)) !== null) {
      const sYear = match[1] ? parseInt(match[1], 10) : defaultYear;
      const sMonth = parseInt(match[2], 10);
      const sDay = parseInt(match[3], 10);
      const sHour = match[4] ? parseInt(match[4], 10) : 4;

      const eYear = match[6] ? parseInt(match[6], 10) : (match[1] ? parseInt(match[1], 10) : defaultYear);
      const eMonth = parseInt(match[7], 10);
      const eDay = parseInt(match[8], 10);
      const eHour = match[9] ? parseInt(match[9], 10) : 3;

      const sDate = new Date(sYear, sMonth - 1, sDay, sHour);
      const eDate = new Date(eYear, eMonth - 1, eDay, eHour);

      if (!earliestStart || sDate < earliestStart) {
        earliestStart = sDate;
        startStr = `${String(sMonth).padStart(2, '0')}/${String(sDay).padStart(2, '0')}`;
      }
      if (!latestEnd || eDate > latestEnd) {
        latestEnd = eDate;
        endStr = `${String(eMonth).padStart(2, '0')}/${String(eDay).padStart(2, '0')}`;
      }
    }

    if (earliestStart && latestEnd) {
      item._cachedSchedule = {
        startStr,
        endStr,
        startDate: earliestStart,
        endDate: latestEnd
      };
      return item._cachedSchedule;
    }
    item._cachedSchedule = null;
    return null;
  }

  function parseEventTimeline(items) {
    const newsList = items || allNews;
    const ganttItems = [];
    // 動態計算當月的起始日與天數 (不再寫死)
    const baseStart = new Date(calCurrentYear, calCurrentMonth, 1, 0, 0, 0);
    const totalDays = new Date(calCurrentYear, calCurrentMonth + 1, 0).getDate();

    newsList.forEach(item => {
      const isEvent = item.badge_key === 'event' || (item.title && (item.title.includes('活動') || item.title.includes('企畫') || item.title.includes('企劃') || item.title.includes('快照') || item.title.includes('新月日') || item.title.includes('好眠日') || item.title.includes('秘境') || item.title.includes('超夢') || item.title.includes('夢幻') || item.title.includes('任務')));
      const isPack = (item.title && (item.title.includes('包') || item.title.includes('限定包') || item.title.includes('培育包') || item.title.includes('同樂包') || item.title.includes('紀念包')));

      if (!isEvent && !isPack) return;

      const schedule = extractEventSchedule(item);
      if (!schedule) return;

      const diffStartMs = schedule.startDate.getTime() - baseStart.getTime();
      const diffEndMs = schedule.endDate.getTime() - baseStart.getTime();

      let startCol = Math.floor(diffStartMs / (1000 * 60 * 60 * 24)) + 1;
      let endCol = Math.floor(diffEndMs / (1000 * 60 * 60 * 24)) + 1;

      startCol = Math.max(1, Math.min(totalDays, startCol));
      endCol = Math.max(startCol, Math.min(totalDays, endCol));
      const spanCols = Math.max(1, endCol - startCol + 1);

      const i18nRef = typeof globalThis !== 'undefined' ? globalThis.I18N : null;
      let rawTitle = i18nRef?.field?.(item, 'title') ?? (item.title || item.title_en || '');
      let cleanTitle = rawTitle
        .replace(/【[^】]+】|\[[^\]]+\]/g, '')
        .replace(/「|」|“|”/g, '')
        .replace(/(介紹|介绍|資訊|资讯)$/g, '')
        .trim();

      let eventCat = 'event';
      let typeLabel = i18nRef?.t?.('news.ui_type_special_event') ?? '活動企劃';
      let typeClass = 'gantt-bar-event';
      let typeColor = '#f97316'; // 暖陽落日橘 (Warm Coral)

      const titleLower = (item.title + ' ' + (item.title_en || '')).toLowerCase();
      if (titleLower.includes('快照') || titleLower.includes('snapshot')) {
        eventCat = 'snapshot';
        typeLabel = isPack ? (i18nRef?.t?.('news.ui_type_snapshot_pack') ?? '快照同樂包') : (i18nRef?.t?.('news.ui_type_miracle_snapshot') ?? '奇跡快照');
        typeClass = isPack ? 'gantt-bar-pack' : 'gantt-bar-event';
        typeColor = '#38bdf8'; // 亮天藍 (Sky Blue)
      } else if (titleLower.includes('超夢') || titleLower.includes('mewtwo') || titleLower.includes('秘境')) {
        eventCat = 'mewtwo';
        typeLabel = i18nRef?.t?.('news.ui_type_mewtwo_research') ?? '超夢秘境研究';
        typeClass = 'gantt-bar-event';
        typeColor = '#a855f7'; // 霓虹亮紫
      } else if (titleLower.includes('好眠日限定包')) {
        eventCat = 'good-sleep';
        typeLabel = i18nRef?.t?.('news.ui_type_good_sleep_pack') ?? '好眠限定包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#f59e0b'; // 滿月曜石琥珀金
      } else if (titleLower.includes('好眠日') || titleLower.includes('good sleep')) {
        eventCat = 'good-sleep';
        typeLabel = i18nRef?.t?.('news.ui_type_good_sleep_day') ?? '好眠日';
        typeClass = 'gantt-bar-event';
        typeColor = '#eab308'; // 陽光純金黃
      } else if (titleLower.includes('新月日限定包')) {
        eventCat = 'new-moon';
        typeLabel = i18nRef?.t?.('news.ui_type_new_moon_pack') ?? '新月限定包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#a855f7'; // 霓虹亮紫
      } else if (titleLower.includes('新月日') || titleLower.includes('new moon')) {
        eventCat = 'new-moon';
        typeLabel = i18nRef?.t?.('news.ui_type_new_moon_day') ?? '新月日';
        typeClass = 'gantt-bar-event';
        typeColor = '#6366f1'; // 宇宙深靛藍
      } else if (titleLower.includes('30週年') || titleLower.includes('30th')) {
        eventCat = 'pack-bundle';
        typeLabel = i18nRef?.t?.('news.ui_type_30th_anniv_pack') ?? '30週年紀念包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#f43f5e'; // 慶典緋紅
      } else if (titleLower.includes('合作紀念包')) {
        eventCat = 'collab';
        typeLabel = i18nRef?.t?.('news.ui_type_collab_pack') ?? '合作紀念包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#0284c7'; // 晴空海藍
      } else if (titleLower.includes('合作') || titleLower.includes('collab') || titleLower.includes('動畫')) {
        eventCat = 'collab';
        typeLabel = i18nRef?.t?.('news.ui_type_collab_event') ?? '合作特企';
        typeClass = 'gantt-bar-event';
        typeColor = '#ec4899'; // 洋紅亮粉
      } else if (titleLower.includes('小鍛匠')) {
        eventCat = 'pack-growth';
        typeLabel = i18nRef?.t?.('news.ui_type_tinkatink_pack') ?? '小鍛匠培育包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#14b8a6'; // 薄荷青碧
      } else if (titleLower.includes('摔角鷹人')) {
        eventCat = 'pack-growth';
        typeLabel = i18nRef?.t?.('news.ui_type_hawlucha_pack') ?? '摔角鷹人培育包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#10b981'; // 翡翠翠綠
      } else if (titleLower.includes('培育包') || titleLower.includes('growth')) {
        eventCat = 'pack-growth';
        typeLabel = i18nRef?.t?.('news.ui_type_growth_pack') ?? '培育包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#10b981'; // 翡翠翠綠
      } else if (titleLower.includes('同樂包')) {
        eventCat = 'pack-bundle';
        typeLabel = i18nRef?.t?.('news.ui_type_festival_bundle') ?? '同樂包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#06b6d4'; // 加勒比天青
      } else if (titleLower.includes('嘉年華') || titleLower.includes('festival') || titleLower.includes('夏日') || titleLower.includes('慶典')) {
        eventCat = isPack ? 'pack-bundle' : 'festival';
        typeLabel = isPack ? (i18nRef?.t?.('news.ui_type_event_bundle') ?? '活動禮包') : (i18nRef?.t?.('news.ui_type_summer_carnival') ?? '夏日嘉年華');
        typeClass = isPack ? 'gantt-bar-pack' : 'gantt-bar-event';
        typeColor = isPack ? '#06b6d4' : '#f97316'; // 暖陽落日橘
      } else if (isPack || titleLower.includes('包') || titleLower.includes('bundle') || titleLower.includes('pack')) {
        eventCat = 'pack-bundle';
        typeLabel = i18nRef?.t?.('news.ui_type_event_bundle') ?? '活動禮包';
        typeClass = 'gantt-bar-pack';
        typeColor = '#0284c7'; // 晴空海藍
      } else if (item.badge_key === 'update' || titleLower.includes('更新') || titleLower.includes('維護')) {
        eventCat = 'update';
        typeLabel = i18nRef?.t?.('news.ui_type_update') ?? '版本更新';
        typeClass = 'gantt-bar-event';
        typeColor = '#f43f5e'; // 薔薇亮紅
      } else {
        eventCat = 'event';
        typeLabel = i18nRef?.t?.('news.ui_type_special_event') ?? '活動企劃';
        typeClass = 'gantt-bar-event';
        typeColor = '#d946ef'; // 炫彩紫羅蘭
      }

      ganttItems.push({
        id: item.id,
        title: cleanTitle,
        fullTitle: rawTitle,
        eventCat,
        typeLabel,
        typeClass,
        typeColor,
        isPack: typeClass === 'gantt-bar-pack',
        startStr: schedule.startStr,
        endStr: schedule.endStr,
        startCol,
        spanCols,
        startDate: schedule.startDate,
        endDate: schedule.endDate
      });
    });

    return ganttItems.sort((a, b) => {
      const isPackA = a.isPack ? 1 : 0;
      const isPackB = b.isPack ? 1 : 0;
      if (isPackA !== isPackB) return isPackA - isPackB;
      const priorityOrder = { 'snapshot': 1, 'mewtwo': 2, 'good-sleep': 3, 'festival': 4, 'collab': 5, 'new-moon': 6, 'event': 7, 'pack-growth': 8, 'pack-bundle': 9, 'update': 10 };
      const pa = priorityOrder[a.eventCat] || 99;
      const pb = priorityOrder[b.eventCat] || 99;
      if (pa !== pb) return pa - pb;
      return a.startDate - b.startDate;
    });
  }

  const _today = new Date();
  let calCurrentYear = _today.getFullYear();
  let calCurrentMonth = _today.getMonth(); // 0-indexed
  let calSelectedDay = _today.getDate();
  let filterOnlyOngoing = false; // 是否在下方卡片列表只展示進行中的活動

  function renderEventTimeline() {
    ensureNewsDomRefs();
    if (!newsTimelineContainer) return;
    const ganttData = parseEventTimeline(allNews);
    if (ganttData.length === 0) {
      newsTimelineContainer.style.display = 'none';
      return;
    }

    newsTimelineContainer.style.display = 'block';

    // 僅針對主活動進行多軌道分配，商城禮包改以右上角迷你標記呈現，避免互搶軌道或被截斷
    const monthStart = new Date(calCurrentYear, calCurrentMonth, 1, 0, 0, 0);
    const monthEnd = new Date(calCurrentYear, calCurrentMonth + 1, 0, 23, 59, 59);
    const monthGanttData = ganttData.filter(ev => ev.startDate <= monthEnd && ev.endDate >= monthStart);
    const monthEventData = monthGanttData.filter(ev => !ev.isPack);
    const monthPackData = monthGanttData.filter(ev => ev.isPack);

    const trackIntervals = [];
    monthEventData.forEach(ev => {
      const evStartDay = new Date(ev.startDate.getFullYear(), ev.startDate.getMonth(), ev.startDate.getDate(), 0, 0, 0).getTime();
      const evEndDay = new Date(ev.endDate.getFullYear(), ev.endDate.getMonth(), ev.endDate.getDate(), 23, 59, 59).getTime();
      let assignedTrack = -1;
      for (let i = 0; i < trackIntervals.length; i++) {
        const hasOverlap = trackIntervals[i].some(slot => !(evEndDay < slot.start || evStartDay > slot.end));
        if (!hasOverlap) {
          assignedTrack = i;
          trackIntervals[i].push({ start: evStartDay, end: evEndDay });
          break;
        }
      }
      if (assignedTrack === -1) {
        assignedTrack = trackIntervals.length;
        trackIntervals.push([{ start: evStartDay, end: evEndDay }]);
      }
      ev.trackIndex = assignedTrack;
    });

    const defaultWeekdays = ['日', '一', '二', '三', '四', '五', '六'];
    const monthName = window.I18N?.t?.(`news.ui_month_${calCurrentMonth + 1}`) ?? `${calCurrentMonth + 1} 月`;
    const monthTitle = window.I18N?.t?.('news.ui_cal_header', { year: calCurrentYear, monthName }) ?? `${calCurrentYear} 年 ${monthName}`;
    const weekdayLabels = defaultWeekdays.map((fallback, idx) => window.I18N?.t?.(`news.ui_weekday_${idx}`) ?? fallback);

    const firstDayWeekday = new Date(calCurrentYear, calCurrentMonth, 1).getDay();
    const daysInMonth = new Date(calCurrentYear, calCurrentMonth + 1, 0).getDate();

    // 預先計算每日活動/禮包與每週實際使用的軌道清單，讓同週色帶高度與位置保持一致
    const dayEventsByDay = {};
    const dayPacksByDay = {};
    const weekTrackSets = {};
    for (let d = 1; d <= daysInMonth; d++) {
      const dayStart = new Date(calCurrentYear, calCurrentMonth, d, 0, 0, 0);
      const dayEnd = new Date(calCurrentYear, calCurrentMonth, d, 23, 59, 59);
      const dayEvents = monthEventData
        .filter(ev => ev.startDate <= dayEnd && ev.endDate >= dayStart)
        .sort((a, b) => (a.trackIndex || 0) - (b.trackIndex || 0));
      const dayPacks = monthPackData.filter(ev => ev.startDate <= dayEnd && ev.endDate >= dayStart);
      dayEventsByDay[d] = dayEvents;
      dayPacksByDay[d] = dayPacks;
      const weekIdx = Math.floor((firstDayWeekday + d - 1) / 7);
      if (!weekTrackSets[weekIdx]) weekTrackSets[weekIdx] = new Set();
      dayEvents.forEach(ev => weekTrackSets[weekIdx].add(ev.trackIndex || 0));
    }
    const weekTracksMap = {};
    Object.keys(weekTrackSets).forEach(w => {
      weekTracksMap[w] = Array.from(weekTrackSets[w]).sort((a, b) => a - b);
    });

    // 建立日曆網格
    const dayCellsHTML = [];
    for (let i = 0; i < firstDayWeekday; i++) {
      dayCellsHTML.push('<div class="news-cal-day-cell empty"></div>');
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(calCurrentYear, calCurrentMonth, d);
      const dayOfWeek = dateObj.getDay(); // 0: Sun, 6: Sat
      const activeEvents = dayEventsByDay[d] || [];
      const activePacks = dayPacksByDay[d] || [];
      const weekIdx = Math.floor((firstDayWeekday + d - 1) / 7);
      const weekTracks = weekTracksMap[weekIdx] || [];
      const isToday = (calCurrentYear === _today.getFullYear() && calCurrentMonth === _today.getMonth() && d === _today.getDate());
      const isSelected = (d === calSelectedDay);

      // 每個主活動各自獨立的專屬色塊貫穿背景 (按週對齊軌道，無截斷)
      let bgBandsHTML = '';
      let hasVisibleBand = false;
      if (activeEvents.length > 0 && weekTracks.length > 0) {
        const trackMap = {};
        activeEvents.forEach(ev => {
          trackMap[ev.trackIndex] = ev;
        });

        const bands = [];
        const renderBandForEvent = (ev) => {
          const prevDayEnd = new Date(calCurrentYear, calCurrentMonth, d - 1, 23, 59, 59);
          const nextDayStart = new Date(calCurrentYear, calCurrentMonth, d + 1, 0, 0, 0);
          const hasLeft = (dayOfWeek > 0) && (d > 1) && (ev.startDate <= prevDayEnd);
          const hasRight = (dayOfWeek < 6) && (d < daysInMonth) && (ev.endDate >= nextDayStart);

          let segType = 'body';
          if (!hasLeft && !hasRight) {
            segType = 'single';
          } else if (!hasLeft && hasRight) {
            segType = 'head';
          } else if (hasLeft && hasRight) {
            segType = 'body';
          } else if (hasLeft && !hasRight) {
            segType = 'foot';
          }

          hasVisibleBand = true;
          return `
            <div class="news-cal-bg-band band-${segType}" 
                 style="background-color: ${ev.typeColor};"
                 title="${escapeHtml(ev.title)} (${ev.typeLabel})"></div>
          `;
        };

        for (let i = 0; i < weekTracks.length; i++) {
          const ev = trackMap[weekTracks[i]];
          if (!ev) {
            bands.push('<div class="news-cal-bg-band band-empty"></div>');
          } else {
            bands.push(renderBandForEvent(ev));
          }
        }

        bgBandsHTML = `<div class="news-cal-bg-bands">${bands.join('')}</div>`;
      }

      let packBadgeHTML = '';
      if (activePacks.length > 0) {
        const packTitles = escapeHtml(activePacks.map(p => p.title).join(' / '));
        if (activePacks.length === 1) {
          packBadgeHTML = `<span class="news-cal-pack-badge is-dot" style="background-color: ${activePacks[0].typeColor};" title="${packTitles}" aria-label="${packTitles}"></span>`;
        } else {
          packBadgeHTML = `<span class="news-cal-pack-badge is-count" title="${packTitles}" aria-label="${packTitles}">${activePacks.length}</span>`;
        }
      }

      dayCellsHTML.push(`
        <div class="news-cal-day-cell ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''} ${hasVisibleBand ? 'has-events' : ''} ${activePacks.length > 0 ? 'has-packs' : ''}" data-day="${d}" data-dow="${dayOfWeek}">
          ${bgBandsHTML}
          ${packBadgeHTML}
          <span class="news-cal-day-num">${d}</span>
        </div>
      `);
    }

    // 計算當前選取日期的活動
    const selectedDayStart = new Date(calCurrentYear, calCurrentMonth, calSelectedDay, 0, 0, 0);
    const selectedDayEnd = new Date(calCurrentYear, calCurrentMonth, calSelectedDay, 23, 59, 59);
    const selectedDateEvents = ganttData.filter(ev => ev.startDate <= selectedDayEnd && ev.endDate >= selectedDayStart);

    let selectedEventsHTML = '';
    if (selectedDateEvents.length > 0) {
      selectedEventsHTML = selectedDateEvents.map(ev => {
        let evStatus = '';
        if (_today > ev.endDate) {
          evStatus = `<span class="news-cal-status-tag status-expired">${window.I18N?.t?.('news.ui_cal_status_ended') ?? '已結束'}</span>`;
        } else if (_today >= ev.startDate && _today <= ev.endDate) {
          evStatus = `<span class="news-cal-status-tag status-ongoing">${window.I18N?.t?.('news.ui_cal_status_ongoing') ?? '進行中'}</span>`;
        } else {
          evStatus = `<span class="news-cal-status-tag status-upcoming">${window.I18N?.t?.('news.ui_cal_status_upcoming') ?? '即將開始'}</span>`;
        }
        const evStartDayDate = new Date(ev.startDate.getFullYear(), ev.startDate.getMonth(), ev.startDate.getDate(), 0, 0, 0);
        const evEndDayDate = new Date(ev.endDate.getFullYear(), ev.endDate.getMonth(), ev.endDate.getDate(), 0, 0, 0);
        const clampedStart = evStartDayDate < monthStart ? 1 : evStartDayDate.getDate();
        const clampedEnd = evEndDayDate > monthEnd ? daysInMonth : evEndDayDate.getDate();
        return `
        <div class="news-cal-event-item cat-${ev.eventCat} ${_today > ev.endDate ? 'is-expired' : ''}" data-event-id="${ev.id}" data-event-title="${escapeHtml(ev.title)}" data-start-day="${clampedStart}" data-end-day="${clampedEnd}" data-event-color="${ev.typeColor}" title="${window.I18N?.t?.('news.ui_cal_click_search') ?? '點擊直接搜尋此活動'}">
          <div class="news-cal-event-left">
            <span class="news-cal-event-badge badge-${ev.eventCat}" style="border-left: 3px solid ${ev.typeColor};">${ev.typeLabel}</span>
            <span class="news-cal-event-name">${escapeHtml(ev.title)}</span>
            ${evStatus}
          </div>
          <span class="news-cal-event-time">${ev.startStr} ~ ${ev.endStr}</span>
        </div>
      `;}).join('');
    } else {
      selectedEventsHTML = `
        <div class="news-cal-empty-hint">
          ${window.I18N?.t?.('news.ui_cal_no_events') ?? '當日暫無進行中的特殊活動或禮包'}
        </div>
      `;
    }

    const isTodaySelected = (calCurrentYear === _today.getFullYear() && calCurrentMonth === _today.getMonth() && calSelectedDay === _today.getDate());
    const baseDateStr = window.I18N?.t?.('news.ui_date_md', {
      month: calCurrentMonth + 1,
      day: calSelectedDay,
      monthName
    }) ?? `${calCurrentMonth + 1}月${calSelectedDay}日`;
    const todaySuffix = isTodaySelected ? (window.I18N?.t?.('news.ui_today_suffix') ?? ' (今日)') : '';
    const selectedDateStr = `${baseDateStr}${todaySuffix}`;

    newsTimelineContainer.innerHTML = `
      <div class="news-calendar-wrapper">
        <div class="news-calendar-cal-col">
          <div class="news-calendar-top-bar">
            <div class="news-calendar-title-group">
              <span>${window.I18N?.t?.('news.ui_cal_title') ?? '活動日曆'}</span>
              <span class="news-calendar-month-text">(${monthTitle})</span>
            </div>
            <div class="news-calendar-nav-group">
              <button type="button" class="news-calendar-nav-btn prev-btn" title="${window.I18N?.t?.('news.ui_cal_prev') ?? '上個月'}">◀</button>
              <button type="button" class="news-calendar-nav-btn today-btn" title="${window.I18N?.t?.('news.ui_cal_today_title') ?? '今日'}">${window.I18N?.t?.('news.ui_cal_today') ?? '今日'}</button>
              <button type="button" class="news-calendar-nav-btn next-btn" title="${window.I18N?.t?.('news.ui_cal_next') ?? '下個月'}">▶</button>
            </div>
          </div>

          <div class="news-calendar-weekdays">
            ${weekdayLabels.map((w, idx) => `<div class="news-calendar-weekday ${idx === 0 ? 'sun' : idx === 6 ? 'sat' : ''}">${w}</div>`).join('')}
          </div>

          <div class="news-calendar-grid">
            ${dayCellsHTML.join('')}
          </div>
        </div>

        <div class="news-calendar-events-box">
          <div class="news-cal-box-title-row">
            <div class="news-cal-box-title-left">
              <span class="news-cal-box-heading">${selectedDateStr} ${window.I18N?.t?.('news.ui_cal_active_events') ?? '進行中的活動與禮包'}</span>
              <span class="news-cal-box-count">${window.I18N?.t?.('news.ui_cal_items_count', { count: selectedDateEvents.length }) ?? `${selectedDateEvents.length} 項`}</span>
            </div>
            <button type="button" class="news-cal-filter-ongoing-btn ${filterOnlyOngoing ? 'active' : ''}" title="${window.I18N?.t?.('news.ui_cal_filter_ongoing_title') ?? '在下方卡片列表展示所有正在進行的活動'}">
              ${filterOnlyOngoing ? (window.I18N?.t?.('news.ui_cal_reset_cards') ?? '× 還原全部卡片') : (window.I18N?.t?.('news.ui_cal_show_in_cards') ?? '在下方展示進行中活動')}
            </button>
          </div>
          <div class="news-cal-events-scroll-list">
            ${selectedEventsHTML}
          </div>
        </div>
      </div>
    `;

    // 綁定日曆切換與點選事件 (單一委派監聽)
    if (!newsTimelineContainer._hasTimelineListener) {
      newsTimelineContainer._hasTimelineListener = true;
      const clearCalendarRangeHighlight = () => {
        newsTimelineContainer.querySelectorAll('.news-cal-day-cell.is-range-highlighted').forEach(cell => {
          cell.classList.remove('is-range-highlighted', 'range-start', 'range-end', 'range-single');
          cell.style.removeProperty('--range-hl-color');
        });
      };
      const applyCalendarRangeHighlight = (startDay, endDay, color) => {
        clearCalendarRangeHighlight();
        if (!Number.isFinite(startDay) || !Number.isFinite(endDay)) return;
        newsTimelineContainer.querySelectorAll('.news-cal-day-cell[data-day]').forEach(cell => {
          const day = parseInt(cell.getAttribute('data-day'), 10);
          if (day >= startDay && day <= endDay) {
            cell.classList.add('is-range-highlighted');
            cell.style.setProperty('--range-hl-color', color || '#0d9488');
            const dow = parseInt(cell.getAttribute('data-dow'), 10);
            const isStart = (day === startDay || dow === 0);
            const isEnd = (day === endDay || dow === 6);
            if (isStart && isEnd) cell.classList.add('range-single');
            else if (isStart) cell.classList.add('range-start');
            else if (isEnd) cell.classList.add('range-end');
          }
        });
      };
      newsTimelineContainer.addEventListener('mouseover', e => {
        if (typeof document !== 'undefined' && document.body && document.body.classList.contains('mobile-h5-app')) return;
        const item = e.target && e.target.closest ? e.target.closest('.news-cal-event-item') : null;
        if (!item) {
          clearCalendarRangeHighlight();
          return;
        }
        const sDay = parseInt(item.getAttribute('data-start-day'), 10);
        const eDay = parseInt(item.getAttribute('data-end-day'), 10);
        const color = item.getAttribute('data-event-color') || '#0d9488';
        applyCalendarRangeHighlight(sDay, eDay, color);
      });
      newsTimelineContainer.addEventListener('mouseleave', () => {
        clearCalendarRangeHighlight();
      });
      newsTimelineContainer.addEventListener('click', e => {
        const target = e.target;
        if (!target || !target.closest) return;

        if (target.closest('.news-cal-filter-ongoing-btn')) {
          filterOnlyOngoing = !filterOnlyOngoing;
          if (filterOnlyOngoing) {
            const curGantt = parseEventTimeline(allNews);
            const selectedDayStart = new Date(calCurrentYear, calCurrentMonth, calSelectedDay, 0, 0, 0);
            const selectedDayEnd = new Date(calCurrentYear, calCurrentMonth, calSelectedDay, 23, 59, 59);
            const activeIds = curGantt.filter(ev => ev.startDate <= selectedDayEnd && ev.endDate >= selectedDayStart).map(ev => ev.id);
            activeIds.forEach(id => expandedMap.add(id));
          }
          renderNews();
          renderEventTimeline();
          if (filterOnlyOngoing && newsListContainer) {
            newsListContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }

        if (target.closest('.prev-btn')) {
          if (calCurrentMonth > 0) calCurrentMonth--;
          else { calCurrentYear--; calCurrentMonth = 11; }
          calSelectedDay = 1;
          renderEventTimeline();
          return;
        }

        if (target.closest('.next-btn')) {
          if (calCurrentMonth < 11) calCurrentMonth++;
          else { calCurrentYear++; calCurrentMonth = 0; }
          calSelectedDay = 1;
          renderEventTimeline();
          return;
        }

        if (target.closest('.today-btn')) {
          const nowToday = new Date();
          calCurrentYear = nowToday.getFullYear();
          calCurrentMonth = nowToday.getMonth();
          calSelectedDay = nowToday.getDate();
          renderEventTimeline();
          return;
        }

        const dayCell = target.closest('.news-cal-day-cell:not(.empty)');
        if (dayCell) {
          const day = parseInt(dayCell.getAttribute('data-day'), 10);
          if (day) {
            calSelectedDay = day;
            if (filterOnlyOngoing) {
              renderNews();
            }
            renderEventTimeline();
          }
          return;
        }

        const item = target.closest('.news-cal-event-item');
        if (item) {
          const evId = item.getAttribute('data-event-id');
          const evTitle = item.getAttribute('data-event-title') || '';
          const targetItem = allNews.find(n => n.id === evId);
          const searchWord = evTitle || (targetItem ? targetItem.title : '');

          if (newsSearchInput) {
            newsSearchInput.value = searchWord;
            searchQuery = searchWord.trim().toLowerCase();
            updateClearBtn();
          }

          currentCategory = 'ALL';
          if (newsCategoryContainer) {
            newsCategoryContainer.querySelectorAll('.news-tag-btn').forEach(b => {
              b.classList.toggle('active', b.getAttribute('data-cat') === 'ALL');
            });
          }

          if (evId) {
            expandedMap.add(evId);
          }
          filterOnlyOngoing = false;
          renderNews();
          renderEventTimeline();

          setTimeout(() => {
            const el = document.getElementById(`news-${evId}`) || newsSearchInput;
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              if (el.classList) {
                el.classList.add('news-card-highlight-flash');
                setTimeout(() => el.classList.remove('news-card-highlight-flash'), 1800);
              }
            }
          }, 80);
        }
      });
    }
  }

  /* ─── 初始化分類標籤 ─────────────────────────────────── */
