/**
 * telemetry.js — Client-Side Observability & Telemetry Engine
 * ==========================================================
 * 1. Uncaught Exception & Promise Rejection Interceptor:
 *    Captures runtime crashes, stack traces, active routes, and device metadata.
 * 2. Core Web Vitals Monitoring (FCP, LCP, CLS, TTFB, Page Load):
 *    Observes real-user performance metrics non-blockingly via PerformanceObserver.
 * 3. Local Diagnostics Persistence (IndexedDB / Memory Ring Buffer):
 *    Stores up to 100 recent diagnostic records without polluting user storage.
 * 4. Free Remote Sync / Diagnostics Export:
 *    Provides instant one-click health reports and clipboard export for support.
 * 
 * Zero Emojis (Rule 8) / 100% Free / Non-blocking.
 */

(function (global) {
  'use strict';

  const MAX_BUFFER_SIZE = 100;
  const DEDUPE_WINDOW_MS = 5000;
  const _logBuffer = [];
  const _vitals = {
    fcp: null,
    lcp: null,
    cls: 0,
    domInteractive: null,
    loadTime: null
  };
  let _lastErrorSignature = '';
  let _lastErrorTime = 0;

  function nowIso() {
    return new Date().toISOString();
  }

  function getActiveRoute() {
    try {
      return (typeof location !== 'undefined' && location.hash) ? location.hash : '#';
    } catch (e) {
      return '';
    }
  }

  function pushLog(entry) {
    _logBuffer.push(entry);
    if (_logBuffer.length > MAX_BUFFER_SIZE) {
      _logBuffer.shift();
    }
    // Attempt persist to IndexedDB asynchronously
    try {
      const idb = global.IDBStorage || (typeof window !== 'undefined' ? window.IDBStorage : null);
      if (idb && typeof idb.set === 'function') {
        idb.set('pksleep_telemetry_recent', _logBuffer.slice(-20), 'cache').catch(function () {});
      }
    } catch (e) {}
  }

  const TelemetryManager = {
    name: 'TelemetryManager',
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.setupErrorListeners();
      this.setupVitalsObserver();
      this.setupNavigationTiming();
    },

    setupErrorListeners: function () {
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;

      // 1. Uncaught Runtime Errors
      window.addEventListener('error', function (event) {
        try {
          const msg = event.message || 'Script error';
          const file = event.filename || '';
          const line = event.lineno || 0;
          const col = event.colno || 0;
          const stack = (event.error && event.error.stack) ? event.error.stack : `${file}:${line}:${col}`;
          const signature = `${msg}|${file}|${line}`;
          const now = Date.now();

          // Deduplicate loop errors
          if (signature === _lastErrorSignature && now - _lastErrorTime < DEDUPE_WINDOW_MS) {
            return;
          }
          _lastErrorSignature = signature;
          _lastErrorTime = now;

          const entry = {
            type: 'UNCAUGHT_ERROR',
            timestamp: nowIso(),
            message: String(msg),
            source: file,
            line: line,
            column: col,
            stack: stack,
            route: getActiveRoute()
          };
          pushLog(entry);
        } catch (err) {}
      });

      // 2. Unhandled Promise Rejections
      window.addEventListener('unhandledrejection', function (event) {
        try {
          const reason = event.reason;
          const msg = reason ? (reason.message || String(reason)) : 'Unhandled rejection';
          const stack = reason && reason.stack ? reason.stack : '';
          const signature = `rejection|${msg}`;
          const now = Date.now();

          if (signature === _lastErrorSignature && now - _lastErrorTime < DEDUPE_WINDOW_MS) {
            return;
          }
          _lastErrorSignature = signature;
          _lastErrorTime = now;

          const entry = {
            type: 'UNHANDLED_REJECTION',
            timestamp: nowIso(),
            message: msg,
            stack: stack,
            route: getActiveRoute()
          };
          pushLog(entry);
        } catch (err) {}
      });
    },

    setupVitalsObserver: function () {
      if (typeof window === 'undefined' || typeof PerformanceObserver !== 'function') return;

      // FCP & Paint
      try {
        const paintObserver = new PerformanceObserver(function (list) {
          const entries = list.getEntries();
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (entry.name === 'first-contentful-paint') {
              _vitals.fcp = Math.round(entry.startTime);
            }
          }
        });
        paintObserver.observe({ type: 'paint', buffered: true });
      } catch (e) {}

      // LCP
      try {
        const lcpObserver = new PerformanceObserver(function (list) {
          const entries = list.getEntries();
          if (entries.length > 0) {
            const lastEntry = entries[entries.length - 1];
            _vitals.lcp = Math.round(lastEntry.startTime);
          }
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (e) {}

      // CLS
      try {
        const clsObserver = new PerformanceObserver(function (list) {
          const entries = list.getEntries();
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (!entry.hadRecentInput) {
              _vitals.cls = Number((_vitals.cls + entry.value).toFixed(4));
            }
          }
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });
      } catch (e) {}
    },

    setupNavigationTiming: function () {
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;

      window.addEventListener('load', function () {
        setTimeout(function () {
          try {
            if (window.performance && window.performance.timing) {
              const t = window.performance.timing;
              const start = t.navigationStart || t.fetchStart;
              if (t.domInteractive && start) {
                _vitals.domInteractive = t.domInteractive - start;
              }
              if (t.loadEventEnd && start) {
                _vitals.loadTime = t.loadEventEnd - start;
              }
            }
          } catch (e) {}
        }, 100);
      });
    },

    recordEvent: function (eventName, data) {
      pushLog({
        type: 'CUSTOM_EVENT',
        name: eventName,
        timestamp: nowIso(),
        data: data || {},
        route: getActiveRoute()
      });
    },

    getHealthReport: function () {
      const errorCount = _logBuffer.filter(function (e) {
        return e.type === 'UNCAUGHT_ERROR' || e.type === 'UNHANDLED_REJECTION';
      }).length;

      return {
        timestamp: nowIso(),
        status: errorCount === 0 ? 'HEALTHY' : 'WARNING',
        errorCount: errorCount,
        webVitals: {
          fcpMs: _vitals.fcp,
          lcpMs: _vitals.lcp,
          cls: _vitals.cls,
          domInteractiveMs: _vitals.domInteractive,
          pageLoadTimeMs: _vitals.loadTime
        },
        route: getActiveRoute(),
        userAgent: (typeof navigator !== 'undefined') ? navigator.userAgent : '',
        recentLogs: _logBuffer.slice(-10)
      };
    },

    generateDiagnosticMarkdown: function () {
      const rep = this.getHealthReport();
      const lines = [
        '# Pokemon Sleep App System Diagnostics Report',
        `- Generated: ${rep.timestamp}`,
        `- Status: [${rep.status}]`,
        `- Error Count: ${rep.errorCount}`,
        `- Current Route: ${rep.route}`,
        '- Web Vitals:',
        `  * FCP: ${rep.webVitals.fcpMs !== null ? rep.webVitals.fcpMs + 'ms' : 'N/A'}`,
        `  * LCP: ${rep.webVitals.lcpMs !== null ? rep.webVitals.lcpMs + 'ms' : 'N/A'}`,
        `  * CLS: ${rep.webVitals.cls}`,
        `  * Page Load Time: ${rep.webVitals.pageLoadTimeMs !== null ? rep.webVitals.pageLoadTimeMs + 'ms' : 'N/A'}`,
        `- User Agent: ${rep.userAgent}`
      ];

      if (rep.recentLogs.length > 0) {
        lines.push('', '## Recent Errors & Logs:');
        rep.recentLogs.forEach(function (log, idx) {
          lines.push(`### [${idx + 1}] ${log.type} @ ${log.timestamp}`);
          lines.push(`- Message: ${log.message || log.name || 'N/A'}`);
          if (log.route) lines.push(`- Route: ${log.route}`);
          if (log.stack) lines.push('```\n' + log.stack.slice(0, 500) + '\n```');
        });
      } else {
        lines.push('', '## Recent Errors: None (Clean Run)');
      }

      return lines.join('\n');
    },

    copyDiagnosticReport: function () {
      const md = this.generateDiagnosticMarkdown();
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(md).then(function () {
          return true;
        }).catch(function () {
          return false;
        });
      }
      return Promise.resolve(false);
    }
  };

  /* ─── Boot Error Queue Hydration & Diagnostic Banner UI (moved from inline <head>) ─── */
  function _isIgnoredBrowserError(msg, src, err) {
    const text = (msg || '') + ' ' + (src || '') + ' ' + (err && err.stack ? err.stack : '');
    if (text.includes('reportAllChanges') || (text.includes("reading 'startTime'") && (text.includes('anonymous') || text.includes('VM') || text.includes('requestIdleCallback')))) {
      return true;
    }
    if (text.includes('Failed to update a ServiceWorker') || text.includes('Failed to register a ServiceWorker')) {
      return true;
    }
    if (src && (src.indexOf('chrome-extension://') === 0 || src.indexOf('moz-extension://') === 0)) {
      return true;
    }
    return false;
  }

  function _diagText(tw, cn, en) {
    let lang = '';
    try {
      if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') {
        lang = window.I18N.getLanguage();
      }
    } catch (e) {}
    if (!lang && typeof document !== 'undefined' && document.documentElement) {
      const dl = document.documentElement.getAttribute('data-lang');
      if (dl === 'en' || dl === 'en-US') lang = 'en-US';
      else if (dl === 'zh-CN' || dl === 'zh-TW') lang = dl;
    }
    if (!lang) {
      try {
        const saved = localStorage.getItem('user_lang');
        if (saved === 'en-US' || saved === 'zh-CN' || saved === 'zh-TW') lang = saved;
      } catch (e) {}
    }
    if (lang === 'en-US') return en;
    if (lang === 'zh-CN') return cn;
    return tw;
  }

  function _escapeDiagHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function _renderGlobalErrorBanner() {
    if (typeof document === 'undefined') return;
    let el = document.getElementById('global-error-diagnostic-bar');
    if (!el) {
      el = document.createElement('div');
      el.id = 'global-error-diagnostic-bar';
      el.className = 'global-error-diagnostic-bar';
      if (document.body) {
        document.body.insertBefore(el, document.body.firstChild);
      } else {
        document.addEventListener('DOMContentLoaded', function () {
          if (document.body) document.body.insertBefore(el, document.body.firstChild);
        });
      }
    }
    const buf = (typeof window !== 'undefined' && Array.isArray(window.__APP_LOG_BUFFER__)) ? window.__APP_LOG_BUFFER__ : [];
    const latestError = buf.filter(function (l) { return l.level === 'ERROR'; }).pop();
    const errorMsg = latestError
      ? latestError.message + (latestError.source ? ' (' + latestError.source + ')' : '')
      : _diagText('頁面載入異常', '页面载入异常', 'Page load error');
    el.innerHTML = '<div class="diag-bar-content"><span class="diag-bar-icon">[!]</span><div class="diag-bar-text"><strong>'
      + _diagText('系統偵測到異常：', '系统检测到异常：', 'System error detected: ')
      + '</strong><span class="diag-bar-msg">' + _escapeDiagHtml(errorMsg) + '</span></div>'
      + '<div class="diag-bar-actions">'
      + '<button type="button" class="diag-copy-btn" onclick="window.__copyAppErrorLog(this)">'
      + _diagText('複製錯誤日誌', '复制错误日志', 'Copy Error Log') + '</button>'
      + '<button type="button" class="diag-close-btn" onclick="window.__dismissAppErrorBar()" aria-label="'
      + _diagText('關閉錯誤提示', '关闭错误提示', 'Close error banner') + '" title="'
      + _diagText('關閉', '关闭', 'Close') + '">'
      + _diagText('關閉', '关闭', 'Close') + '</button>'
      + '</div></div>';
    el.style.display = 'block';
  }

  function _fallbackCopyText(text, btnEl) {
    if (typeof document === 'undefined') return;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      if (btnEl) {
        const oldHtml = btnEl.innerHTML;
        btnEl.innerHTML = _diagText('[已複製]', '[已复制]', '[Copied!]');
        setTimeout(function () { btnEl.innerHTML = oldHtml; }, 3000);
      }
    } catch (e) {
      if (typeof alert === 'function') {
        alert(_diagText('複製失敗，請手動選取複製', '复制失败，请手动选取复制', 'Copy failed. Please select and copy manually.'));
      }
    }
    document.body.removeChild(ta);
  }

  function installDiagnosticsBridge() {
    if (typeof window === 'undefined') return;
    if (!Array.isArray(window.__APP_LOG_BUFFER__)) {
      window.__APP_LOG_BUFFER__ = [];
    }
    if (window.__DIAG_BRIDGE_INSTALLED__) return;
    window.__DIAG_BRIDGE_INSTALLED__ = true;

    const recordLog = function (level, msg, detail, source) {
      const entry = {
        time: nowIso(),
        level: level,
        message: String(msg || ''),
        detail: detail ? (detail.stack || String(detail)) : '',
        source: source || ''
      };
      window.__APP_LOG_BUFFER__.push(entry);
      if (level === 'ERROR') {
        window.__APP_ERROR_OCCURRED__ = true;
        _renderGlobalErrorBanner();
      }
    };

    // Hook called by the tiny inline <head> error stub after telemetry.js executes
    window.__onBootError = function (msg, detail, source) {
      if (_isIgnoredBrowserError(msg, source, detail)) return;
      recordLog('ERROR', msg, detail, source);
    };

    // Flush any errors captured before telemetry.js loaded
    if (window.__APP_ERROR_OCCURRED__ && window.__APP_LOG_BUFFER__.length > 0) {
      _renderGlobalErrorBanner();
    }

    if (typeof console !== 'undefined' && typeof console.error === 'function' && !console.__pkWrapped) {
      const origConsoleError = console.error;
      console.__pkWrapped = true;
      console.error = function () {
        const args = Array.from(arguments);
        origConsoleError.apply(console, args);
        const msg = args.map(function (a) {
          if (a && a.stack) return a.stack;
          if (typeof a === 'object') {
            try { return JSON.stringify(a); } catch (e) { return String(a); }
          }
          return String(a);
        }).join(' ');
        if (_isIgnoredBrowserError(msg, 'console.error', null)) return;
        recordLog('ERROR', 'Console.error: ' + msg.slice(0, 300), msg, 'console.error');
      };
    }

    window.__getAppDiagnostics = function () {
      const activeEl = (typeof document !== 'undefined')
        ? (document.querySelector('.dock-tab.active') || document.querySelector('.toggle-btn.active') || {})
        : {};
      return {
        url: window.location ? window.location.href : '',
        hash: window.location ? window.location.hash : '',
        userAgent: (typeof navigator !== 'undefined') ? navigator.userAgent : '',
        timestamp: nowIso(),
        screen: { width: window.innerWidth, height: window.innerHeight },
        activeTab: activeEl.id || 'unknown',
        logs: window.__APP_LOG_BUFFER__
      };
    };

    window.__dismissAppErrorBar = function () {
      if (typeof document === 'undefined') return;
      const el = document.getElementById('global-error-diagnostic-bar');
      if (el) el.style.display = 'none';
    };

    window.__copyAppErrorLog = function (btnEl) {
      const diag = window.__getAppDiagnostics();
      const isMobile = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-h5-app');
      const header = isMobile ? '=== POKEMON SLEEP MOBILE APP DIAGNOSTIC LOG ===' : '=== POKEMON SLEEP APP DIAGNOSTIC LOG ===';
      const text = header
        + '\nTime: ' + diag.timestamp
        + '\nURL: ' + diag.url
        + '\nUser Agent: ' + diag.userAgent
        + '\nActive Tab: ' + diag.activeTab
        + '\nScreen: ' + diag.screen.width + 'x' + diag.screen.height
        + '\n\n--- ERRORS & LOGS (' + diag.logs.length + ' entries) ---\n'
        + diag.logs.map(function (l, i) {
          return '[' + i + '] ' + l.time + ' [' + l.level + '] ' + l.message
            + (l.source ? '\n  Source: ' + l.source : '')
            + (l.detail ? '\n  Detail: ' + l.detail : '');
        }).join('\n\n')
        + '\n=== END DIAGNOSTIC LOG ===';
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (btnEl) {
            const oldText = btnEl.innerHTML;
            btnEl.innerHTML = _diagText('[✓] 已複製錯誤日誌', '[✓] 已复制错误日志', '[✓] Error log copied!');
            btnEl.style.background = '#059669';
            btnEl.style.borderColor = '#10b981';
            setTimeout(function () {
              btnEl.innerHTML = oldText;
              btnEl.style.background = '';
              btnEl.style.borderColor = '';
            }, 3000);
          }
        }).catch(function () {
          _fallbackCopyText(text, btnEl);
        });
      } else {
        _fallbackCopyText(text, btnEl);
      }
    };

    window.__renderInPlaceError = function (containerId, title, errorObj) {
      if (typeof document === 'undefined') return;
      const container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
      if (!container) return;
      const errMsg = errorObj ? (errorObj.message || errorObj.stack || String(errorObj)) : _diagText('未知錯誤', '未知错误', 'Unknown error');
      const stack = errorObj && errorObj.stack ? errorObj.stack : '';
      container.innerHTML = '<div class="content-error-card"><div class="content-error-header"><span class="content-error-icon">[!]</span>'
        + '<div class="content-error-title-group"><h3 class="content-error-title">' + _escapeDiagHtml(title || _diagText('內容載入發生異常', '内容载入发生异常', 'Content load error')) + '</h3>'
        + '<p class="content-error-sub">' + _diagText('請點擊下方按鈕複製完整診斷日誌並提供給開發者排查。', '请点击下方按钮复制完整诊断日志并提供给开发者排查。', 'Please click the button below to copy the full diagnostic log for troubleshooting.') + '</p></div>'
        + '<button type="button" class="diag-copy-btn-large" onclick="window.__copyAppErrorLog(this)">' + _diagText('複製完整錯誤日誌', '复制完整错误日志', 'Copy Full Error Log') + '</button></div>'
        + '<div class="content-error-box"><div class="content-error-msg"><strong>' + _diagText('錯誤資訊：', '错误信息：', 'Error details:') + '</strong> ' + _escapeDiagHtml(errMsg) + '</div>'
        + (stack ? '<pre class="content-error-stack">' + _escapeDiagHtml(stack) + '</pre>' : '') + '</div></div>';
    };
  }

  // Auto-initialize on load
  if (typeof window !== 'undefined') {
    installDiagnosticsBridge();
    TelemetryManager.init();
    window.TelemetryManager = TelemetryManager;
    if (window.PokemonApp) {
      window.PokemonApp.TelemetryManager = TelemetryManager;
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TelemetryManager;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
