/**
 * sw.js — Pokemon Sleep App Service Worker
 * ========================================
 * 1. 圖片資源本地優先與持久化快取 (Local-First + Cache-First):
 *    攔截所有寶可夢頭像、樹果、食材、食譜、道具與島嶼圖示 (含本地 assets/ 與 serebii.net 圖床)，
 *    自動將外部圖床網址映射至同源本地 assets/ 鏡像，徹底消除第三方圖床 DNS/限流/死圖與 Opaque 污染。
 * 2. OCR 語言模型與字型持久化快取 (Cache-First):
 *    針對 .traineddata 與 .woff2 字型檔提供本地持久化快取，避免重複下載數 MB 模型檔。
 * 3. API 與動態資料直通 (Network-Only / Manifest 控制):
 *    Supabase 雲端同步與 JSON 資料交由前端 DataCacheManager 透過 manifest.json 雜湊比對精準控制。
 */

// 歷史快取標記：用於 activate 事件自動清理歷史舊版快取 pksleep-img-cache-v1 與 pksleep-static-cache-v1
const IMG_CACHE_NAME = 'pksleep-img-cache-v20261228_01';
const STATIC_CACHE_NAME = 'pksleep-static-v20261231_0945';
const CDN_CACHE_NAME = 'pksleep-cdn-v1';
const VALID_CACHES = [IMG_CACHE_NAME, STATIC_CACHE_NAME, CDN_CACHE_NAME];
const TRUSTED_CDN_HOSTS = [
  'cdn.jsdelivr.net',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'tessdata.projectnaptha.com'
];

const FALLBACK_SVG_BODY = '<svg xmlns="http://www.w3.org/2000/svg" width="137" height="137" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#38bdf8"/></svg>';

const CORE_PRECACHE_URLS = [
  './index.html',
  './app/index.html',
  './manifest.webmanifest',
  './app/manifest.webmanifest',
  './assets/fonts/inter-latin-var.woff2',
  './css/core-desktop.min.css?v=91cc07be',
  './css/core-mobile.min.css?v=db66efbe',
  './js/core/i18n.zh-TW.min.js?v=b93fb682',
  './js/core/boot-core.min.js?v=340cdb7d',
  './js/modules/app.min.js?v=cd0eef71'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => Promise.all(CORE_PRECACHE_URLS.map((u) => cache.add(u).catch(() => {}))))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (!VALID_CACHES.includes(key)) {
            console.log('[SW] Purging outdated cache:', key);
            return caches.delete(key);
          }
          return null;
        })
      )
    ).then(() => self.clients.claim())
  );
});

function isImageRequest(request, url) {
  if (request.destination === 'image') return true;
  const pathname = url.pathname.toLowerCase();
  return (
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.jpeg') ||
    pathname.endsWith('.webp') ||
    pathname.endsWith('.gif') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.ico')
  );
}

function isTrustedCdnHost(hostname) {
  if (!hostname) return false;
  return TRUSTED_CDN_HOSTS.includes(hostname.toLowerCase());
}

function isStaticHeavyAsset(url) {
  if (!url || !url.pathname) return false;
  const isSameOrigin = (typeof self !== 'undefined' && self.location && url.origin === self.location.origin);
  const host = (url.hostname || '').toLowerCase();
  const isTrustedCdn = isTrustedCdnHost(host);
  if (!isSameOrigin && !isTrustedCdn) {
    return false;
  }

  // Google Fonts CSS endpoint (/css2?...) has no file extension
  if (host === 'fonts.googleapis.com') {
    return true;
  }

  const pathname = url.pathname.toLowerCase();
  if (
    pathname.endsWith('.traineddata') ||
    pathname.endsWith('.traineddata.gz') ||
    pathname.endsWith('.woff2') ||
    pathname.endsWith('.woff') ||
    pathname.endsWith('.ttf')
  ) {
    return true;
  }
  // 針對同源帶有明確版本號 (?v=...) 的大型 CSS / JS 靜態資源與 Web App Manifest 啟用持久化快取
  if (isSameOrigin && pathname.endsWith('.webmanifest')) {
    return true;
  }
  if (isSameOrigin && url.searchParams && url.searchParams.has('v') && (pathname.endsWith('.css') || pathname.endsWith('.js'))) {
    return true;
  }
  // 針對受信任 CDN 的 JS / WASM 函式庫 (含無副檔名的 @supabase/supabase-js 入口) 啟用持久化快取
  if (isTrustedCdn && (pathname.endsWith('.js') || pathname.endsWith('.wasm') || pathname.includes('/npm/@supabase/supabase-js'))) {
    return true;
  }
  return false;
}

/**
 * 嚴格路徑檔名無害化，杜絕目錄穿越攻擊 (Anti-Directory-Traversal)
 */
function sanitizePathFilename(raw) {
  if (!raw || typeof raw !== 'string') return '';
  if (raw.includes('..') || raw.includes('/') || raw.includes('\\') || raw.includes('%')) return '';
  const clean = raw.trim();
  if (!/^[a-zA-Z0-9_\-\.]+$/.test(clean)) return '';
  return clean;
}

/**
 * 將外部 Serebii 圖床網址轉換為同源本地 assets/ 相對路徑
 */
function mapSerebiiToLocalRelPath(url) {
  if (!url || !url.hostname || !url.hostname.includes('serebii.net')) return '';
  let pathname = '';
  try {
    pathname = decodeURIComponent(url.pathname || '');
  } catch (e) {
    pathname = url.pathname || '';
  }
  if (pathname.includes('..')) return '';

  if (pathname.includes('/pokemonsleep/pokemon/icon/')) {
    const fn = sanitizePathFilename(pathname.split('/pokemonsleep/pokemon/icon/')[1]);
    if (fn) return 'assets/pokemon/icon/' + fn;
  }
  if (pathname.includes('/pokemonsleep/items/')) {
    const fn = sanitizePathFilename((pathname.split('/pokemonsleep/items/')[1] || '').replace(/'/g, ''));
    if (fn) return 'assets/items/' + fn;
  }
  if (pathname.includes('/itemdex/sprites/')) {
    const fn = sanitizePathFilename((pathname.split('/itemdex/sprites/')[1] || '').replace(/'/g, ''));
    if (fn) return 'assets/items/' + fn;
  }
  if (pathname.includes('/pokemonsleep/locations/')) {
    const fn = sanitizePathFilename(pathname.split('/pokemonsleep/locations/')[1]);
    if (fn) {
      const stem = fn.replace(/\.(jpg|jpeg|png|webp)$/i, '');
      return 'assets/islands/original/' + stem + '-location.jpg';
    }
  }
  if (pathname.includes('/pokemonsleep/berries/')) {
    const fn = sanitizePathFilename(pathname.split('/pokemonsleep/berries/')[1]);
    if (fn) return 'assets/berries/' + fn;
  }
  if (pathname.includes('/pokemonsleep/ingredients/')) {
    const fn = sanitizePathFilename(pathname.split('/pokemonsleep/ingredients/')[1]);
    if (fn) return 'assets/ingredients/' + fn;
  }
  if (pathname.includes('/pokemonsleep/meals/')) {
    const fn = sanitizePathFilename((pathname.split('/pokemonsleep/meals/')[1] || '').replace(/'/g, ''));
    if (fn) return 'assets/meals/' + fn;
  }
  if (pathname.endsWith('/pokemonsleep/star.png')) {
    return 'assets/star.png';
  }
  return '';
}

function mapFlagsApiToLocalRelPath(url) {
  if (!url || !url.hostname || !url.hostname.includes('flagsapi.com')) return '';
  const m = String(url.pathname || '').match(/^\/(TW|CN|US)\/flat\/64\.png$/i);
  if (!m) return '';
  return 'assets/flags/' + m[1].toUpperCase() + '.png';
}

const WEBP_ELIGIBLE_REL_RE = /^assets\/(?:(?:pokemon\/icon|meals|items|ingredients|berries|islands\/hd|islands\/original|ribbons|specialty|flags|guide)\/.+|star)\.(png|jpg|jpeg)$/i;

function getLocalWebpRelPath(localRelPath) {
  if (!localRelPath || !WEBP_ELIGIBLE_REL_RE.test(localRelPath)) return '';
  if (/^assets\/specialty\/[^/]+@2x\.png$/i.test(localRelPath)) {
    return localRelPath.replace(/@2x\.png$/i, '.webp');
  }
  return localRelPath.replace(/\.(png|jpg|jpeg)$/i, '.webp');
}

function getSameOriginWebpCandidate(url, scopeBase) {
  if (!url || !scopeBase || url.origin !== self.location.origin) return '';
  if (!url.pathname) return '';
  const idx = url.pathname.indexOf('/assets/');
  if (idx === -1) return '';
  const rel = url.pathname.slice(idx + 1);
  const webpRel = getLocalWebpRelPath(rel);
  if (!webpRel) return '';
  return new URL(webpRel, scopeBase).href;
}

function isValidCacheableImageResponse(resp) {
  return !!(resp && resp.ok && resp.status === 200 && resp.type !== 'opaque');
}

function createFallbackSvgResponse() {
  return new Response(FALLBACK_SVG_BODY, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-SW-Fallback': '1'
    }
  });
}

function stripRetryParam(urlObj) {
  try {
    const cloned = new URL(urlObj.href);
    if (cloned.searchParams.has('__retry')) {
      cloned.searchParams.delete('__retry');
      return cloned.href;
    }
    return urlObj.href;
  } catch (e) {
    return urlObj && urlObj.href ? urlObj.href : '';
  }
}

function notifyClientImageFallback(clientId, reqUrl, localUrl) {
  try {
    if (typeof self === 'undefined' || !self.clients) return;
    const payload = { type: 'SW_IMAGE_FALLBACK', url: reqUrl || '', localUrl: localUrl || '' };
    if (clientId && typeof self.clients.get === 'function') {
      self.clients.get(clientId).then((client) => {
        if (client && typeof client.postMessage === 'function') client.postMessage(payload);
      }).catch(() => {});
      return;
    }
    if (typeof self.clients.matchAll === 'function') {
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        (list || []).forEach((c) => {
          if (c && typeof c.postMessage === 'function') c.postMessage(payload);
        });
      }).catch(() => {});
    }
  } catch (e) {}
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (!request || request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // 略過 Supabase 與 GitHub API 請求
  if (
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('api.github.com')
  ) {
    return;
  }

  // 0. 頁面導航 (HTML)：Network-First 確保推送新版本後立即取得最新入口頁，離線時回退至 CacheStorage
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      fetch(new Request(request, { cache: 'no-cache' }))
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type !== 'opaque') {
            const copy = networkResponse.clone();
            caches.open(STATIC_CACHE_NAME).then((cache) => {
              cache.put(request, copy).catch(() => {});
            }).catch(() => {});
          }
          return networkResponse;
        })
        .catch(async () => {
          const cache = await caches.open(STATIC_CACHE_NAME);
          const cached = await cache.match(request);
          if (cached) return cached;
          const isAppPath = !!(url.pathname && url.pathname.includes('/app/'));
          const scopeBase = (self.registration && self.registration.scope)
            ? self.registration.scope
            : (self.location.origin + '/');
          const fallbackUrl = new URL(isAppPath ? 'app/index.html' : 'index.html', scopeBase).href;
          const fallback = await cache.match(fallbackUrl);
          if (fallback) return fallback;
          return new Response('Offline — cached page unavailable.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        })
    );
    return;
  }

  // 1. 圖片資源：本地同源鏡像優先 + 嚴格狀態碼快取驗證 (杜絕 Opaque 403/429/503 快取污染)
  if (isImageRequest(request, url)) {
    const isRetryRequest = !!(url.searchParams && url.searchParams.has('__retry'));
    const cleanReqUrl = stripRetryParam(url);
    const localRelPath = mapSerebiiToLocalRelPath(url) || mapFlagsApiToLocalRelPath(url);
    const scopeBase = (self.registration && self.registration.scope)
      ? self.registration.scope
      : (self.location.origin + '/');
    const webpRelPath = getLocalWebpRelPath(localRelPath);
    const webpAssetUrl = webpRelPath
      ? new URL(webpRelPath, scopeBase).href
      : getSameOriginWebpCandidate(url, scopeBase);
    const localAssetUrl = localRelPath ? new URL(localRelPath, scopeBase).href : '';
    const clientId = event.clientId || '';

    event.respondWith(
      caches.open(IMG_CACHE_NAME).then(async (cache) => {
        // A0. 優先讀取已轉換的本地 resize .webp 資產 (含 Serebii 映射與同源 PNG/JPG 自動升級)
        if (webpAssetUrl) {
          const cachedWebp = await cache.match(webpAssetUrl);
          if (isValidCacheableImageResponse(cachedWebp)) {
            return cachedWebp;
          }
          try {
            const webpResp = await fetch(webpAssetUrl, { cache: 'no-cache' });
            if (isValidCacheableImageResponse(webpResp)) {
              cache.put(webpAssetUrl, webpResp.clone()).catch(() => {});
              return webpResp;
            }
          } catch (e) {
            // 若 .webp 尚未產生則平滑退回 .png/.jpg
          }
        }

        // A. 若可映射為本地同源圖檔，優先讀取本地快取或同源靜態檔案
        if (localAssetUrl) {
          const cachedLocal = await cache.match(localAssetUrl);
          if (isValidCacheableImageResponse(cachedLocal)) {
            return cachedLocal;
          }
          try {
            const localResp = await fetch(localAssetUrl, { cache: 'no-cache' });
            if (isValidCacheableImageResponse(localResp)) {
              cache.put(localAssetUrl, localResp.clone()).catch(() => {});
              return localResp;
            }
          } catch (e) {
            // 本地鏡像若未命中則繼續嘗試原始請求
          }
        }

        // B. 檢查原始請求快取（以移除 __retry 的乾淨網址比對，嚴格排除歷史 Opaque 錯誤回應）
        const cacheLookupKey = isRetryRequest ? cleanReqUrl : request;
        const cachedOrig = await cache.match(cacheLookupKey);
        if (isValidCacheableImageResponse(cachedOrig)) {
          return cachedOrig;
        }
        if (cachedOrig && cachedOrig.type === 'opaque') {
          cache.delete(cacheLookupKey).catch(() => {});
        }

        // C. 發起網路請求（僅在同源或 CORS 200 OK 時寫入快取，絕不快取 Opaque 回應）
        try {
          const fetchTarget = isRetryRequest
            ? new Request(cleanReqUrl, { cache: 'no-cache', mode: request.mode === 'navigate' ? 'cors' : request.mode })
            : request;
          const networkResponse = await fetch(fetchTarget);
          if (isValidCacheableImageResponse(networkResponse)) {
            cache.put(cleanReqUrl, networkResponse.clone()).catch(() => {});
          }
          if (networkResponse) {
            return networkResponse;
          }
        } catch (err) {
          // 網路或 DNS 失敗時回傳安全 SVG 佔位圖，避免 respondWith(undefined) 崩潰
        }

        notifyClientImageFallback(clientId, cleanReqUrl, localAssetUrl);
        return createFallbackSvgResponse();
      })
    );
    return;
  }

  // 2. OCR 模型、字型檔、版本化靜態程式碼 (?v=...) 與 CDN 函式庫快取 (Cache-First 0ms 秒開，第三方 CDN 獨立快取桶避免發版清空)
  if (isStaticHeavyAsset(url)) {
    const isSameOrigin = (typeof self !== 'undefined' && self.location && url.origin === self.location.origin);
    const targetCacheName = isSameOrigin ? STATIC_CACHE_NAME : CDN_CACHE_NAME;
    event.respondWith(
      caches.open(targetCacheName).then((cache) =>
        cache.match(request).then((cachedResponse) => {
          if (cachedResponse && cachedResponse.status === 200) {
            return cachedResponse;
          }
          return fetch(request).then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200 && networkResponse.type !== 'opaque') {
              cache.put(request, networkResponse.clone()).catch(() => {});
            }
            return networkResponse;
          }).catch(() => cachedResponse || new Response('', { status: 504 }));
        })
      )
    );
    return;
  }
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PURGE_IMAGE_CACHE') {
    caches.delete(IMG_CACHE_NAME).catch(() => {});
  }
});
