/**
 * DOMUtils & DataCacheManager — 專案共用安全 DOM 查詢、版本清單比對與本地快取管理器
 * =========================================================================
 * 1. DOMUtils: 提供跨環境安全元素查找、事件綁定與樣式操作
 * 2. DataCacheManager:
 *    - 透過輕量級 data/manifest.json (~700 Bytes) 比對各資料檔 SHA-256 雜湊值 (Hash)
 *    - 支援 Cache-First 本地快取優先秒開 (0ms 渲染)，背景僅在雜湊值變更時才下載對應 JSON
 *    - 內建請求合併 (In-Flight Deduplication) 與 10 分鐘檢查冷卻節流 (Cooldown Throttle)，
 *      徹底消除切分頁與定時器重複下載整份 data.json / recipes.json / news.json 的問題
 * 3. Service Worker 自動註冊: 啟用 sw.js 攔截並永久快取寶可夢/樹果/食材/料理圖片於 CacheStorage
 */
(function (global) {
  'use strict';

  const DOMUtils = {
    /**
     * 安全單一元素查詢
     * @param {Element|Document|null} parent - 查找容器，若為空則預設為 global.document
     * @param {string} selector - CSS 選擇器
     * @returns {Element|null}
     */
    find: function (parent, selector) {
      if (!selector) return null;
      const root = parent || (typeof global.document !== 'undefined' ? global.document : null);
      if (!root) return null;
      if (typeof root.querySelector === 'function') {
        try {
          return root.querySelector(selector);
        } catch (e) {
          return null;
        }
      }
      return null;
    },

    /**
     * 安全多元素查詢，保證回傳陣列
     * @param {Element|Document|null} parent - 查找容器，若為空則預設為 global.document
     * @param {string} selector - CSS 選擇器
     * @returns {Array<Element>}
     */
    findAll: function (parent, selector) {
      if (!selector) return [];
      const root = parent || (typeof global.document !== 'undefined' ? global.document : null);
      if (!root) return [];
      if (typeof root.querySelectorAll === 'function') {
        try {
          const res = root.querySelectorAll(selector);
          return res ? Array.from(res) : [];
        } catch (e) {
          return [];
        }
      }
      return [];
    },

    /**
     * 依據 ID 查找元素
     * @param {string} id - 元素 ID
     * @returns {Element|null}
     */
    byId: function (id) {
      if (!id || typeof global.document === 'undefined' || typeof global.document.getElementById !== 'function') {
        return null;
      }
      return global.document.getElementById(id);
    },

    /**
     * 安全切換 class
     * @param {Element|null} el
     * @param {string} className
     * @param {boolean} [force]
     */
    toggleClass: function (el, className, force) {
      if (!el || !el.classList || typeof el.classList.toggle !== 'function') return;
      el.classList.toggle(className, force);
    },

    /**
     * 批次設定樣式
     * @param {Element|null} el
     * @param {string} prop
     * @param {string} value
     */
    setStyle: function (el, prop, value) {
      if (!el || !el.style) return;
      el.style[prop] = value;
    },

    /**
     * HTML 特殊字元跳脫 (XSS 防護)
     * @param {string|any} str
     * @returns {string}
     */
    escapeHtml: function (str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    },

    _scriptPromises: Object.create(null),

    /**
     * 按需單次動態載入外部腳本 (On-Demand Single-Flight Script Loader)
     * @param {string} src - 外部 Script URL
     * @returns {Promise<boolean>}
     */
    loadScriptOnce: function (src) {
      if (!src) return Promise.resolve(false);
      if (this._scriptPromises[src]) {
        return this._scriptPromises[src];
      }
      if (typeof global.document === 'undefined' || typeof global.document.createElement !== 'function') {
        return Promise.resolve(false);
      }
      const existing = this.find(global.document, `script[src="${src}"]`);
      if (existing && existing.getAttribute('data-loaded') === '1') {
        return Promise.resolve(true);
      }
      this._scriptPromises[src] = new Promise((resolve) => {
        try {
          if (existing && existing.parentNode) {
            try { existing.parentNode.removeChild(existing); } catch (e) {}
          }
          const script = global.document.createElement('script');
          script.src = src;
          script.async = true;
          script.onload = () => {
            if (script.setAttribute) script.setAttribute('data-loaded', '1');
            resolve(true);
          };
          script.onerror = () => {
            delete DOMUtils._scriptPromises[src];
            if (script.parentNode) {
              try { script.parentNode.removeChild(script); } catch (e) {}
            }
            resolve(false);
          };
          const target = global.document.head || global.document.body || global.document.documentElement;
          if (target && typeof target.appendChild === 'function') {
            target.appendChild(script);
          } else {
            resolve(false);
          }
        } catch (e) {
          delete DOMUtils._scriptPromises[src];
          resolve(false);
        }
      });
      return this._scriptPromises[src];
    }
  };

  /* ─── 智慧型版本清單與本地快取管理器 (DataCacheManager) ─────────── */
  const MANIFEST_CACHE_KEY = 'pksleep_cache_manifest_v1';
  const MANIFEST_TIME_KEY = 'pksleep_cache_manifest_time';
  const FILE_HASH_PREFIX = 'pksleep_file_hash_';
  const CACHE_SCHEMA_KEY = 'pksleep_cache_schema_ver';
  const CACHE_SCHEMA_VERSION = '20261116_01';
  const CHECK_COOLDOWN_MS = 60 * 1000; // 60 秒內同分頁不重複發起網路檢查，確保刷新時能即刻檢測最新 manifest
  const FORCE_DEDUPE_MS = 2000; // 2 秒內多個啟動模組同時傳入 force=true 時共用單次 manifest 結果

  let _inFlightManifestPromise = null;
  let _memoryManifest = null;
  let _lastManifestFetchTs = 0;
  let _schemaMigrationPromise = null;

  function getStorage() {
    try {
      if (typeof global !== 'undefined' && global.localStorage) return global.localStorage;
      if (typeof localStorage !== 'undefined') return localStorage;
    } catch (e) {}
    return null;
  }

  function ensureCacheSchemaOnce() {
    const store = getStorage();
    if (!store) return;
    try {
      const currentSchema = store.getItem(CACHE_SCHEMA_KEY);
      if (currentSchema === CACHE_SCHEMA_VERSION) return;
      const keysToRemove = [
        'pksleep_cache_data_json',
        'pksleep_cache_data_json_time',
        'pksleep_cache_recipes_json',
        'pksleep_cache_recipes_json_time',
        MANIFEST_CACHE_KEY,
        MANIFEST_TIME_KEY,
        FILE_HASH_PREFIX + 'data.json',
        FILE_HASH_PREFIX + 'recipes.json',
        FILE_HASH_PREFIX + 'items.json',
        FILE_HASH_PREFIX + 'ladder_lv60.json'
      ];
      for (let i = 0; i < keysToRemove.length; i++) {
        try {
          store.removeItem(keysToRemove[i]);
        } catch (e) {}
      }
      store.setItem(CACHE_SCHEMA_KEY, CACHE_SCHEMA_VERSION);
      const idb = (typeof global !== 'undefined' && global.IDBStorage) || (typeof window !== 'undefined' && window.IDBStorage);
      if (idb && typeof idb.clear === 'function') {
        _schemaMigrationPromise = idb.clear('cache').catch(() => {});
      }
    } catch (e) {}
  }

  ensureCacheSchemaOnce();

  function getRecordCount(parsed) {
    if (!parsed) return 0;
    if (Array.isArray(parsed)) return parsed.length;
    if (typeof parsed === 'object') {
      if (parsed.byName && typeof parsed.byName === 'object') {
        return Object.keys(parsed.byName).length;
      }
      return Object.keys(parsed).length;
    }
    return 0;
  }

  const DataCacheManager = {
    MANIFEST_CACHE_KEY,
    MANIFEST_TIME_KEY,
    FILE_HASH_PREFIX,
    CACHE_SCHEMA_KEY,
    CACHE_SCHEMA_VERSION,
    CHECK_COOLDOWN_MS,

    getFileHash: function (fileName) {
      const store = getStorage();
      if (!store || !fileName) return '';
      try {
        return store.getItem(FILE_HASH_PREFIX + fileName) || '';
      } catch (e) {
        return '';
      }
    },

    setFileHash: function (fileName, hash) {
      const store = getStorage();
      if (!store || !fileName) return;
      try {
        if (!hash) {
          store.removeItem(FILE_HASH_PREFIX + fileName);
        } else {
          store.setItem(FILE_HASH_PREFIX + fileName, String(hash));
        }
      } catch (e) {}
    },

    invalidateCache: function (cacheKey, fileName) {
      const store = getStorage();
      if (store) {
        try {
          if (cacheKey) {
            store.removeItem(cacheKey);
            store.removeItem(cacheKey + '_time');
          }
          if (fileName) {
            store.removeItem(FILE_HASH_PREFIX + fileName);
          }
        } catch (e) {}
      }
      const idb = (typeof global !== 'undefined' && global.IDBStorage) || (typeof window !== 'undefined' && window.IDBStorage);
      if (idb && typeof idb.delete === 'function' && cacheKey) {
        try {
          idb.delete(cacheKey, 'cache').catch(() => {});
        } catch (e) {}
      }
    },

    markFileUpdated: function (fileName, hash) {
      this.setFileHash(fileName, hash);
    },

    getCachedJson: function (cacheKey) {
      const store = getStorage();
      if (!store || !cacheKey) return null;
      try {
        const raw = store.getItem(cacheKey);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    },

    getCachedJsonAsync: async function (cacheKey) {
      if (_schemaMigrationPromise) {
        try {
          await _schemaMigrationPromise;
        } catch (e) {}
        _schemaMigrationPromise = null;
      }
      const idb = (typeof global !== 'undefined' && global.IDBStorage) || (typeof window !== 'undefined' && window.IDBStorage);
      if (idb && typeof idb.get === 'function') {
        try {
          const val = await idb.get(cacheKey, 'cache');
          if (val) {
            return typeof val === 'string' ? JSON.parse(val) : val;
          }
        } catch (e) {}
      }
      return this.getCachedJson(cacheKey);
    },

    saveCachedJson: function (cacheKey, fileName, rawTextOrObj, explicitHash, preSerializedText) {
      const store = getStorage();
      if (!store || !cacheKey) return;
      try {
        const text = typeof preSerializedText === 'string'
          ? preSerializedText
          : (typeof rawTextOrObj === 'string' ? rawTextOrObj : JSON.stringify(rawTextOrObj));
        try {
          store.setItem(cacheKey, text);
        } catch (quotaErr) {
          // LocalStorage 5MB quota protection: when exceeded, safe ignore as IDBStorage takes over
        }
        try {
          store.setItem(cacheKey + '_time', String(Date.now()));
        } catch (e) {}
        let hashToSave = explicitHash ||
          (_memoryManifest && _memoryManifest.files && _memoryManifest.files[fileName] && _memoryManifest.files[fileName].hash) ||
          '';
        if (!hashToSave && store) {
          try {
            const cachedM = JSON.parse(store.getItem(MANIFEST_CACHE_KEY) || '{}');
            if (cachedM && cachedM.files && cachedM.files[fileName]) {
              hashToSave = cachedM.files[fileName].hash;
            }
          } catch (e) {}
        }
        if (fileName && hashToSave) {
          try {
            store.setItem(FILE_HASH_PREFIX + fileName, String(hashToSave));
          } catch (e) {}
        }

        const idb = (typeof global !== 'undefined' && global.IDBStorage) || (typeof window !== 'undefined' && window.IDBStorage);
        if (idb && typeof idb.set === 'function') {
          let objectToStore = rawTextOrObj;
          if (typeof rawTextOrObj === 'string') {
            try {
              objectToStore = JSON.parse(rawTextOrObj);
            } catch (e) {
              objectToStore = rawTextOrObj;
            }
          }
          idb.set(cacheKey, objectToStore, 'cache').catch(() => {});
        }
      } catch (e) {}
    },

    fetchManifest: async function (force) {
      if (typeof fetch === 'undefined') return null;
      if (_inFlightManifestPromise) {
        return _inFlightManifestPromise;
      }
      const now = Date.now();
      const store = getStorage();

      if (!force) {
        if (_memoryManifest && (now - _lastManifestFetchTs < CHECK_COOLDOWN_MS)) {
          return _memoryManifest;
        }
        if (store) {
          try {
            const lastTime = parseInt(store.getItem(MANIFEST_TIME_KEY) || '0', 10);
            const cachedRaw = store.getItem(MANIFEST_CACHE_KEY);
            if (cachedRaw && lastTime > 0 && (now - lastTime < CHECK_COOLDOWN_MS)) {
              _memoryManifest = JSON.parse(cachedRaw);
              _lastManifestFetchTs = lastTime;
              return _memoryManifest;
            }
          } catch (e) {}
        }
      } else if (force !== 'hard' && _memoryManifest && (now - _lastManifestFetchTs < FORCE_DEDUPE_MS)) {
        return _memoryManifest;
      }

      _inFlightManifestPromise = (async () => {
        const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ :
                     (typeof global !== 'undefined' && global.__DATA_BASE_PATH__) ? global.__DATA_BASE_PATH__ :
                     (typeof location !== 'undefined' && location.pathname && location.pathname.includes('/app/') ? '../' : '');
        const candidates = [
          `${base}data/manifest.json`,
          `data/manifest.json`,
          `../data/manifest.json`,
          `https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/data/manifest.json`
        ];
        const uniqueCandidates = Array.from(new Set(candidates));

        for (const url of uniqueCandidates) {
          try {
            const res = await fetch(url, { cache: 'no-cache' });
            if (res && res.ok) {
              const manifest = await res.json();
              if (manifest && manifest.files) {
                _memoryManifest = manifest;
                _lastManifestFetchTs = Date.now();
                if (store) {
                  try {
                    store.setItem(MANIFEST_CACHE_KEY, JSON.stringify(manifest));
                    store.setItem(MANIFEST_TIME_KEY, String(_lastManifestFetchTs));
                  } catch (e) {}
                }
                return manifest;
              }
            }
          } catch (e) {}
        }

        if (store) {
          try {
            const fallbackRaw = store.getItem(MANIFEST_CACHE_KEY);
            if (fallbackRaw) return JSON.parse(fallbackRaw);
          } catch (e) {}
        }
        return null;
      })();

      try {
        return await _inFlightManifestPromise;
      } finally {
        _inFlightManifestPromise = null;
      }
    },

    /**
     * 檢查指定資料檔是否需要從遠端更新
     * @param {string} fileName - 例如 'data.json', 'recipes.json', 'news.json', 'sleep_styles.json'
     * @param {string} cacheKey - LocalStorage 快取鍵名
     * @param {boolean} [force=false] - 是否強制忽略冷卻時間檢查 manifest
     * @param {boolean} [hasInMemoryData=false] - 呼叫端若已持有有效記憶體資料，可跳過同步 localStorage JSON 反序列化
     */
    checkFileNeedsUpdate: async function (fileName, cacheKey, force, hasInMemoryData) {
      let cachedData = null;
      let hasValidCache = !!hasInMemoryData;
      if (!hasValidCache) {
        cachedData = this.getCachedJson(cacheKey);
        if (!cachedData) {
          cachedData = await this.getCachedJsonAsync(cacheKey);
        }
        hasValidCache = !!(cachedData && getRecordCount(cachedData) > 0);
      }
      const localHash = this.getFileHash(fileName);

      const manifest = await this.fetchManifest(force === 'hard' ? 'hard' : !!force);
      const fileMeta = manifest && manifest.files ? manifest.files[fileName] : null;
      const remoteHash = fileMeta ? fileMeta.hash : '';

      if (!hasValidCache) {
        return { needsUpdate: true, remoteHash, cachedData: null };
      }

      if (!remoteHash) {
        // 無法取得遠端 manifest 時，直接沿用本地快取，不重抓大檔
        return { needsUpdate: false, remoteHash: localHash, cachedData };
      }

      if (localHash && localHash === remoteHash) {
        return { needsUpdate: false, remoteHash, cachedData };
      }

      // 雜湊不一致或本機無雜湊時，一律標記為需要更新，杜絕舊資料滯留
      return { needsUpdate: true, remoteHash, cachedData };
    },

    _swRegistered: false,
    registerServiceWorker: function () {
      if (this._swRegistered) return;
      if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
      if (typeof location === 'undefined' || (location.protocol !== 'http:' && location.protocol !== 'https:')) return;
      this._swRegistered = true;
      try {
        const isSubApp = location.pathname && location.pathname.includes('/app/');
        const swUrl = isSubApp ? '../sw.js' : 'sw.js';
        const hadController = !!navigator.serviceWorker.controller;
        let reloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          // 新版 Service Worker 接管後（舊快取已清除），自動重載一次以載入最新版本
          if (!hadController || reloaded) return;
          reloaded = true;
          try { location.reload(); } catch (e) {}
        });
        const safeUpdate = function (reg) {
          if (!reg || typeof reg.update !== 'function') return;
          if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
          try {
            const p = reg.update();
            if (p && typeof p.catch === 'function') {
              p.catch(function () {});
            }
          } catch (e) {}
        };
        navigator.serviceWorker.register(swUrl, { updateViaCache: 'none' }).then(function (reg) {
          safeUpdate(reg);
          if (typeof document !== 'undefined' && document.addEventListener) {
            document.addEventListener('visibilitychange', function () {
              if (document.visibilityState === 'visible') {
                safeUpdate(reg);
              }
            });
          }
          if (typeof global !== 'undefined' && global.addEventListener) {
            global.addEventListener('online', function () {
              safeUpdate(reg);
            });
          }
        }).catch(function () {});
      } catch (e) {}
    }
  };

  // 全域連線恢復監聽（弱網 -> 無網 -> 有網）：強制重驗 manifest 並觸發失敗圖片與延遲模組自動重載
  if (typeof global !== 'undefined' && typeof global.addEventListener === 'function' && !global.__PK_ONLINE_RECOVERY_BOUND__) {
    global.__PK_ONLINE_RECOVERY_BOUND__ = true;
    global.addEventListener('online', function () {
      DataCacheManager.fetchManifest('hard').catch(function () {});
      if (typeof global.recoverFailedAssets === 'function') {
        try { global.recoverFailedAssets('online'); } catch (e) {}
      }
      if (typeof global.retryPendingTabModules === 'function') {
        try { global.retryPendingTabModules(); } catch (e) {}
      }
    });
  }

  // 提前於 DOMContentLoaded / 即時階段啟動 Service Worker 圖片與靜態資源快取 (不等 window.load 阻塞)
  if (typeof global !== 'undefined') {
    if (typeof document !== 'undefined' && document.readyState !== 'loading') {
      DataCacheManager.registerServiceWorker();
    } else if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('DOMContentLoaded', function () {
        DataCacheManager.registerServiceWorker();
      }, { once: true });
    } else if (global.addEventListener) {
      global.addEventListener('load', function () {
        DataCacheManager.registerServiceWorker();
      }, { once: true });
    }
  }

  /* ─── 統一本地資產路徑與 WebP 解析器 (Local-First WebP Asset Resolver + Bidirectional Online Fallback) ─── */
  const _WEBP_CONVERTED_DIR_RE = /^(?:\.\.\/|\.\/|\/)?(assets\/(?:(?:pokemon\/icon|meals|items|ingredients|berries|islands\/hd|islands\/original|ribbons|specialty|flags|guide)\/.+?|star))\.(png|jpg|jpeg)(\?[^#]*)?(#.*)?$/i;
  const _GH_RAW_ASSETS_BASE = 'https://raw.githubusercontent.com/s102213039/pokemon-sleep-app/main/';
  const _ISLAND_HD_TO_SEREBII = {
    greengrass: 'greengrassisle',
    cyan: 'cyanbeach',
    taupe: 'taupehollow',
    snowdrop: 'snowdroptundra',
    lapis: 'lapislakeside',
    oldgold: 'oldgoldpowerplant',
    amber: 'ambercanyon'
  };
  const _ITEM_ONLINE_EXCEPTIONS = {
    sunstone: 'https://www.serebii.net/itemdex/sprites/sunstone.png',
    kingsrock: "https://www.serebii.net/pokemonsleep/items/king'srock.png"
  };
  const _MEAL_ONLINE_EXCEPTIONS = {
    jigglypuffsfruityflan: "https://www.serebii.net/pokemonsleep/meals/jigglypuff'sfruityflan.png",
    nerolisrestorativetea: "https://www.serebii.net/pokemonsleep/meals/neroli'srestorativetea.png"
  };

  function _sanitizeAssetFilename(raw) {
    if (!raw || typeof raw !== 'string') return '';
    if (raw.includes('..') || raw.includes('/') || raw.includes('\\') || raw.includes('%')) return '';
    const clean = raw.trim();
    if (!/^[a-zA-Z0-9_\-\.]+$/.test(clean)) return '';
    return clean;
  }

  function _getAssetBasePath() {
    if (typeof global !== 'undefined' && global.__DATA_BASE_PATH__) return global.__DATA_BASE_PATH__;
    if (typeof location !== 'undefined' && location.pathname && location.pathname.includes('/app/')) return '../';
    return '';
  }

  function _stripQuotesForLocalAsset(relPath) {
    if (/^assets\/(?:meals|items)\//i.test(relPath)) {
      return relPath.replace(/'/g, '');
    }
    return relPath;
  }

  function resolveLocalAssetUrl(rawUrl, preferWebp) {
    if (!rawUrl || typeof rawUrl !== 'string') return rawUrl || '';
    const trimmed = rawUrl.trim();
    if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return trimmed;
    const useWebp = preferWebp !== false;
    const base = _getAssetBasePath();

    // 1. Local relative assets/ path -> handle /app/ base path, apostrophes, @2x specialty, and .webp upgrade
    if (!/^https?:\/\//i.test(trimmed)) {
      const prefixMatch = trimmed.match(/^(\.\.\/|\.\/|\/)/);
      const explicitPrefix = prefixMatch ? prefixMatch[1] : '';
      let body = explicitPrefix ? trimmed.slice(explicitPrefix.length) : trimmed;
      if (body.startsWith('assets/')) {
        const finalPrefix = explicitPrefix || base;
        body = _stripQuotesForLocalAsset(body);
        if (useWebp) {
          const lm = body.match(_WEBP_CONVERTED_DIR_RE);
          if (lm) {
            let stem = lm[1];
            if (/^assets\/specialty\/[^/]+@2x$/i.test(stem)) {
              stem = stem.replace(/@2x$/i, '');
            }
            return `${finalPrefix}${stem}.webp${lm[3] || ''}${lm[4] || ''}`;
          }
        }
        return `${finalPrefix}${body}`;
      }
      return trimmed;
    }

    // 2. External FlagsAPI URL -> local assets/flags/{XX}.webp
    if (trimmed.includes('flagsapi.com')) {
      try {
        const fp = new URL(trimmed).pathname || '';
        const fm = fp.match(/^\/(TW|CN|US)\/flat\/64\.png$/i);
        if (fm) {
          const code = fm[1].toUpperCase();
          return `${base}assets/flags/${code}.${useWebp ? 'webp' : 'png'}`;
        }
      } catch (e) {}
      return trimmed;
    }

    // 3. External Serebii URL -> map directly to local assets/ mirror (preferring .webp)
    if (!trimmed.includes('serebii.net')) return trimmed;
    let pathname = '';
    try {
      pathname = decodeURIComponent(new URL(trimmed).pathname || '');
    } catch (e) {
      return trimmed;
    }
    if (pathname.includes('..')) return trimmed;

    let rel = '';
    if (pathname.includes('/pokemonsleep/pokemon/icon/')) {
      const fn = _sanitizeAssetFilename(pathname.split('/pokemonsleep/pokemon/icon/')[1]);
      if (fn) rel = 'assets/pokemon/icon/' + fn;
    } else if (pathname.includes('/pokemonsleep/items/')) {
      const fn = _sanitizeAssetFilename((pathname.split('/pokemonsleep/items/')[1] || '').replace(/'/g, ''));
      if (fn) rel = 'assets/items/' + fn;
    } else if (pathname.includes('/itemdex/sprites/')) {
      const fn = _sanitizeAssetFilename((pathname.split('/itemdex/sprites/')[1] || '').replace(/'/g, ''));
      if (fn) rel = 'assets/items/' + fn;
    } else if (pathname.includes('/pokemonsleep/berries/')) {
      const fn = _sanitizeAssetFilename(pathname.split('/pokemonsleep/berries/')[1]);
      if (fn) rel = 'assets/berries/' + fn;
    } else if (pathname.includes('/pokemonsleep/ingredients/')) {
      const fn = _sanitizeAssetFilename(pathname.split('/pokemonsleep/ingredients/')[1]);
      if (fn) rel = 'assets/ingredients/' + fn;
    } else if (pathname.includes('/pokemonsleep/meals/')) {
      const fn = _sanitizeAssetFilename((pathname.split('/pokemonsleep/meals/')[1] || '').replace(/'/g, ''));
      if (fn) rel = 'assets/meals/' + fn;
    } else if (pathname.includes('/pokemonsleep/locations/')) {
      const fn = _sanitizeAssetFilename(pathname.split('/pokemonsleep/locations/')[1]);
      if (fn) {
        const stem = fn.replace(/\.(jpg|jpeg|png|webp)$/i, '');
        rel = 'assets/islands/original/' + stem + '-location.jpg';
      }
    } else if (pathname.endsWith('/pokemonsleep/star.png')) {
      rel = useWebp ? 'assets/star.webp' : ('assets/star.' + 'png');
    }

    if (!rel) return trimmed;
    if (useWebp && _WEBP_CONVERTED_DIR_RE.test(rel)) {
      rel = rel.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    }
    return base + rel;
  }

  function resolveOnlineFallbackUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    let clean = rawUrl.trim().split('?')[0].split('#')[0];
    if (!clean || clean.startsWith('data:') || clean.startsWith('blob:')) return '';
    try { clean = decodeURIComponent(clean); } catch (e) {}

    let rel = '';
    if (/^https?:\/\//i.test(clean)) {
      const idx = clean.indexOf('/assets/');
      if (idx === -1) return '';
      rel = clean.slice(idx + 1);
    } else {
      rel = clean.replace(/^(?:\.\.\/|\.\/|\/)+/, '');
    }
    if (!rel.startsWith('assets/') || rel.includes('..')) return '';

    let m;
    if ((m = rel.match(/^assets\/pokemon\/icon\/([a-zA-Z0-9_\-]+)\.(?:webp|png)$/i))) {
      return `https://www.serebii.net/pokemonsleep/pokemon/icon/${m[1]}.png`;
    }
    if ((m = rel.match(/^assets\/berries\/([a-zA-Z0-9_\-]+)\.(?:webp|png)$/i))) {
      return `https://www.serebii.net/pokemonsleep/berries/${m[1]}.png`;
    }
    if ((m = rel.match(/^assets\/ingredients\/([a-zA-Z0-9_\-]+)\.(?:webp|png)$/i))) {
      return `https://www.serebii.net/pokemonsleep/ingredients/${m[1]}.png`;
    }
    if ((m = rel.match(/^assets\/meals\/([a-zA-Z0-9_\-']+)\.(?:webp|png)$/i))) {
      const key = m[1].toLowerCase().replace(/'/g, '');
      return _MEAL_ONLINE_EXCEPTIONS[key] || `https://www.serebii.net/pokemonsleep/meals/${m[1]}.png`;
    }
    if ((m = rel.match(/^assets\/items\/([a-zA-Z0-9_\-']+)\.(?:webp|png)$/i))) {
      const key = m[1].toLowerCase().replace(/'/g, '');
      return _ITEM_ONLINE_EXCEPTIONS[key] || `https://www.serebii.net/pokemonsleep/items/${m[1]}.png`;
    }
    if ((m = rel.match(/^assets\/islands\/hd\/([a-zA-Z0-9_\-]+)\.(?:webp|jpe?g)$/i))) {
      const full = _ISLAND_HD_TO_SEREBII[m[1].toLowerCase()];
      return full ? `https://www.serebii.net/pokemonsleep/locations/${full}.jpg` : `${_GH_RAW_ASSETS_BASE}assets/islands/hd/${m[1]}.jpg`;
    }
    if ((m = rel.match(/^assets\/islands\/original\/([a-zA-Z0-9_\-]+)-location\.(?:webp|jpe?g)$/i))) {
      return `https://www.serebii.net/pokemonsleep/locations/${m[1]}.jpg`;
    }
    if (/^assets\/star\.(?:webp|png)$/i.test(rel)) {
      return 'https://www.serebii.net/pokemonsleep/star.png';
    }
    if ((m = rel.match(/^assets\/flags\/(TW|CN|US)\.(?:webp|png)$/i))) {
      return `https://flagsapi.com/${m[1].toUpperCase()}/flat/64.png`;
    }
    if ((m = rel.match(/^assets\/(ribbons|specialty|guide)\/([a-zA-Z0-9_\-@]+)\.(?:webp|png)$/i))) {
      return `${_GH_RAW_ASSETS_BASE}assets/${m[1]}/${m[2]}.png`;
    }
    return '';
  }

  DOMUtils.resolveLocalAssetUrl = resolveLocalAssetUrl;
  DOMUtils.resolveOnlineFallbackUrl = resolveOnlineFallbackUrl;
  DOMUtils.DataCacheManager = DataCacheManager;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DOMUtils;
  }
  if (typeof global !== 'undefined') {
    global.DOMUtils = DOMUtils;
    global.DataCacheManager = DataCacheManager;
    global.resolveLocalAssetUrl = resolveLocalAssetUrl;
    global.resolveOnlineFallbackUrl = resolveOnlineFallbackUrl;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
