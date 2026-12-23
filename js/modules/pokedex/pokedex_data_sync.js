    const CACHE_KEY_DATA_JSON = 'pksleep_cache_data_json';
    const CACHE_KEY_DATA_JSON_TIME = 'pksleep_cache_data_json_time';

    function _getDataSyncStorage() {
      try {
        if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
        if (typeof localStorage !== 'undefined') return localStorage;
      } catch (e) {}
      return null;
    }

    function isDatasetHealthy(data) {
      if (!Array.isArray(data) || data.length < 247) return false;
      const p429 = data.find(p => p && (String(p.id) === '429' || String(p.formatted_no) === '429'));
      if (!p429 || !p429.is_final || !Array.isArray(p429.ingredients) || p429.ingredients.length === 0) {
        return false;
      }
      const p200 = data.find(p => p && (String(p.id) === '200' || String(p.formatted_no) === '200'));
      if (!p200 || !Array.isArray(p200.ingredients) || p200.ingredients.length === 0) {
        return false;
      }
      const p94 = data.find(p => p && (String(p.id) === '94' || String(p.formatted_no) === '094'));
      if (!p94 || p94.ingredient_rate === '16.10%') {
        return false;
      }
      return true;
    }

    const fetchDataWithFallback = async (...customUrls) => {
      // 1. 優先自本機快取瞬間載入 (Cache-First 0ms 秒開：IndexedDB / LocalStorage)，背景再由 manifest 檢查是否需更新
      try {
        if (typeof window !== 'undefined') {
          let cachedData = null;
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_DATA_JSON);
          } else {
            const storage = _getDataSyncStorage();
            if (storage) {
              const cachedText = storage.getItem(CACHE_KEY_DATA_JSON);
              if (cachedText) {
                cachedData = JSON.parse(cachedText);
              }
            }
          }
          if (Array.isArray(cachedData) && cachedData.length > 0) {
            if (isDatasetHealthy(cachedData)) {
              return cachedData;
            } else {
              console.warn('[Data Engine] 檢測到本地快取資料為舊版（缺少夢妖魔完整資料或耿鬼未更新），立即廢棄並強制由網路重新載入最新資料庫！');
              try {
                if (window.DataCacheManager && typeof window.DataCacheManager.invalidateCache === 'function') {
                  window.DataCacheManager.invalidateCache(CACHE_KEY_DATA_JSON, 'data.json');
                } else {
                  const storage = _getDataSyncStorage();
                  if (storage) storage.removeItem(CACHE_KEY_DATA_JSON);
                  if (window.DataCacheManager && typeof window.DataCacheManager.setFileHash === 'function') {
                    window.DataCacheManager.setFileHash('data.json', '');
                  }
                }
              } catch (e) {}
            }
          }
        }
      } catch (cacheReadErr) {}

      const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
      const defaultCandidates = [
        `${base}data/data.json`,
        `data/data.json`,
        `../data/data.json`,
        `${base}data.json`,
        `data.json`,
        `../data.json`,
        `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json`
      ];
      const rawUrls = customUrls.length > 0 ? customUrls : defaultCandidates;
      const cleanUrls = Array.from(new Set(rawUrls.filter(Boolean).map(u => u.split('?')[0])));

      const maxAttempts = 3;
      let lastErr = null;
      const manifestPromise = (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.fetchManifest === 'function')
        ? Promise.resolve(window.DataCacheManager.fetchManifest(false)).catch(() => null)
        : Promise.resolve(null);

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const uniqueUrls = attempt === 1 ? cleanUrls : cleanUrls.map(u => `${u}?t=${Date.now()}`);

        for (const url of uniqueUrls) {
          try {
            const res = await fetch(url, { cache: attempt === 1 ? 'default' : 'no-store' });
            if (res && res.ok) {
              const text = await res.text();
              const parsed = JSON.parse(text);
              if (!isDatasetHealthy(parsed)) {
                console.warn('[Data Engine] 候選來源返回之資料庫未通過健全性檢查（缺少夢妖魔或耿鬼數值為舊版），跳過此來源：', url);
                continue;
              }
              try {
                const manifest = await manifestPromise;
                const explicitHash = (manifest && manifest.files && manifest.files['data.json'] && manifest.files['data.json'].hash) || '';
                if (typeof window !== 'undefined' && window.DataCacheManager && typeof window.DataCacheManager.saveCachedJson === 'function') {
                  window.DataCacheManager.saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json', text, explicitHash);
                } else {
                  const storage = _getDataSyncStorage();
                  if (storage) {
                    storage.setItem(CACHE_KEY_DATA_JSON, text);
                    storage.setItem(CACHE_KEY_DATA_JSON_TIME, String(Date.now()));
                  }
                }
              } catch (e) {}
              return parsed;
            }
          } catch (e) {
            lastErr = e;
          }
        }

        // 若前次嘗試未成功，短暫退避等待後重試 (平滑跨過 GitHub Pages 部署瞬間)
        if (attempt < maxAttempts) {
          await new Promise(r => setTimeout(r, attempt * 600));
        }
      }

      // 若所有網路請求重試皆失敗，嘗試自本機快取 (IndexedDB / LocalStorage) 離線載入
      try {
        if (typeof window !== 'undefined') {
          if (window.DataCacheManager && typeof window.DataCacheManager.getCachedJsonAsync === 'function') {
            const cachedData = await window.DataCacheManager.getCachedJsonAsync(CACHE_KEY_DATA_JSON);
            if (Array.isArray(cachedData) && cachedData.length > 0 && isDatasetHealthy(cachedData)) {
              console.warn('[Data Engine] 網路請求暫時失敗，已自動自本機離線快取載入 data.json (' + cachedData.length + ' 筆資料)');
              return cachedData;
            }
          } else {
            const storage = _getDataSyncStorage();
            if (storage) {
              const cachedText = storage.getItem(CACHE_KEY_DATA_JSON);
              if (cachedText) {
                const cachedData = JSON.parse(cachedText);
                if (Array.isArray(cachedData) && cachedData.length > 0 && isDatasetHealthy(cachedData)) {
                  console.warn('[Data Engine] 網路請求暫時失敗，已自動自本機離線快取載入 data.json (' + cachedData.length + ' 筆資料)');
                  return cachedData;
                }
              }
            }
          }
        }
      } catch (cacheErr) {
        console.warn('[Data Engine] 讀取離線快取失敗:', cacheErr);
      }

      throw lastErr || new Error('Failed to load data.json from candidate paths: ' + cleanUrls.join(', '));
    };

    function scheduleDynamicDataSync() {
      if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
      let isSyncing = false;

      async function runSyncCheck(forceManifest = false) {
        if (isSyncing) return;
        isSyncing = true;
        try {
          let remoteHash = '';
          if (window.DataCacheManager && typeof window.DataCacheManager.checkFileNeedsUpdate === 'function') {
            const isCurrentHealthy = isDatasetHealthy(allPokemons);
            const hasInMem = Array.isArray(allPokemons) && allPokemons.length > 0 && isCurrentHealthy;
            const check = await window.DataCacheManager.checkFileNeedsUpdate('data.json', CACHE_KEY_DATA_JSON, forceManifest, hasInMem);
            if (!check.needsUpdate && hasInMem) {
              return;
            }
            remoteHash = check.remoteHash || '';
          }

          const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
          const syncCandidates = [
            `${base}data/data.json?v=${remoteHash || Date.now()}`,
            `data/data.json?v=${remoteHash || Date.now()}`,
            `../data/data.json?v=${remoteHash || Date.now()}`,
            `${base}data.json?v=${remoteHash || Date.now()}`,
            `data.json?v=${remoteHash || Date.now()}`,
            `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json?t=${Date.now()}`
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
                if (isDatasetHealthy(json)) {
                  res = r;
                  rawText = txt;
                  freshData = json;
                  break;
                } else {
                  console.warn('[Data Engine] 同步候選網址返回資料未通過健全性檢查，跳過：', url);
                }
              }
            } catch (e) {}
          }

          if (!res || !freshData) return;

          if (window.DataCacheManager) {
            window.DataCacheManager.saveCachedJson(CACHE_KEY_DATA_JSON, 'data.json', rawText, remoteHash);
          } else {
            const storage = _getDataSyncStorage();
            if (storage) {
              try {
                storage.setItem(CACHE_KEY_DATA_JSON, rawText);
                storage.setItem(CACHE_KEY_DATA_JSON_TIME, String(Date.now()));
              } catch (e) {}
            }
          }

          function isContentDifferent(freshList, curList) {
            if (!Array.isArray(freshList) || !Array.isArray(curList) || freshList.length !== curList.length) return true;
            for (let i = 0; i < freshList.length; i++) {
              const a = freshList[i], b = curList[i];
              if (a === b) continue;
              if (!a || !b) return true;
              const keysA = Object.keys(a), keysB = Object.keys(b);
              if (keysA.length !== keysB.length) return true;
              for (let k = 0; k < keysA.length; k++) {
                const key = keysA[k];
                const va = a[key], vb = b[key];
                if (va === vb) continue;
                if (Array.isArray(va) && Array.isArray(vb)) {
                  if (va.length !== vb.length) return true;
                  for (let j = 0; j < va.length; j++) {
                    const ea = va[j], eb = vb[j];
                    if (ea === eb) continue;
                    if (!ea || !eb || typeof ea !== 'object' || typeof eb !== 'object') return true;
                    const ekA = Object.keys(ea), ekB = Object.keys(eb);
                    if (ekA.length !== ekB.length) return true;
                    for (let m = 0; m < ekA.length; m++) {
                      if (ea[ekA[m]] !== eb[ekA[m]]) return true;
                    }
                  }
                } else {
                  return true;
                }
              }
            }
            return false;
          }

          const currentLen = Array.isArray(allPokemons) ? allPokemons.length : 0;
          const isDifferent = currentLen > 0 ? isContentDifferent(freshData, allPokemons) : true;

          if (isDifferent || !currentLen) {
            console.log(`[Data Engine] 動態連線取得最新寶可夢資料庫 (${freshData.length} 筆)，正在原地更新...`);
            allPokemons = freshData;
            window.allPokemons = freshData;

            if (PokemonApp && typeof PokemonApp.init === 'function') {
              PokemonApp.init(freshData);
            }
            if (typeof initFilters === 'function') {
              initFilters();
            }
            if (typeof renderUI === 'function') {
              renderUI();
            }
            if (window.initUserBox) {
              window.initUserBox(freshData);
            }
            window.dispatchEvent(new CustomEvent('pokemon-data-updated', { detail: freshData }));
          }
        } catch (err) {
          // 靜默處理網路連線異常
        } finally {
          isSyncing = false;
        }
      }

      // 網頁執行後透過輕量級 manifest.json 強制檢查雜湊是否變更
      setTimeout(() => runSyncCheck(true), 1500);
      // 每 30 分鐘定期背景檢查 manifest
      setInterval(() => runSyncCheck(false), 30 * 60 * 1000);
      // 使用者切回分頁時透過具備 10 分鐘冷卻節流的 manifest 檢查
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            runSyncCheck(false);
          }
        });
      }
    }

    fetchDataWithFallback(
      (typeof window !== 'undefined' && window.__DATA_BASE_PATH__ ? window.__DATA_BASE_PATH__ : '') + `data/data.json`,
      `data/data.json`,
      `../data/data.json`,
      `data.json`,
      `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/data.json`
    )
      .then(data => {
        allPokemons = data;
        window.allPokemons = data;
        PokemonApp.init(data);
        initFilters();
        renderUI();
        if (window.initUserBox) {
          window.initUserBox(data);
        }
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent('pokemon-data-updated', { detail: data }));
        }
        scheduleDynamicDataSync();
      })
      .catch(err => {
        console.error('Error loading data.json:', err);
        if (typeof window.__renderInPlaceError === 'function') {
          window.__renderInPlaceError('content-area', window.I18N?.t?.('dex.ui_db_load_failed') ?? 'dex.ui_db_load_failed', err);
        } else if (contentArea) {
          const safeMsg = (window.DOMUtils && typeof window.DOMUtils.escapeHtml === 'function')
            ? window.DOMUtils.escapeHtml(err.message)
            : String(err.message).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          contentArea.innerHTML = `<div style="text-align:center; padding: 40px; color: #ef4444;">${window.I18N?.t?.('dex.ui_data_json_load_err') ?? 'dex.ui_data_json_load_err'}${safeMsg}</div>`;
        }
      });
