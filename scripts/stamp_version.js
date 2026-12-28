/**
 * stamp_version.js - Automatic cache-busting version stamper
 * ===========================================================
 * Computes a content hash over all production bundles (*.min.js / *.min.css).
 * When the content changed since the last stamp, a new version string
 * (YYYYMMDD_HHMM, UTC) is generated and written into:
 *   - index.html and app/index.html  (?v=... on every asset)
 *   - sw.js                          (STATIC_CACHE_NAME -> old static cache purged on activate)
 *   - js/core/domUtils.js            (CACHE_SCHEMA_VERSION is intentionally NOT touched: data cache is manifest-driven)
 * When content did not change, the existing version is kept (idempotent).
 *
 * State file: scripts/.build_stamp.json  { hash, version }
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT_DIR = path.resolve(__dirname, '..');
const STATE_FILE = path.join(__dirname, '.build_stamp.json');

function listBundles() {
  const { PROD_FILES } = require('./build_prod.js');
  return PROD_FILES.map(f => path.join(ROOT_DIR, f.dest));
}

function computeFileHashes(files) {
  const fileHashes = {};
  const combined = crypto.createHash('sha256');
  files.slice().sort().forEach(f => {
    const rel = path.relative(ROOT_DIR, f).split(path.sep).join('/');
    const buf = fs.readFileSync(f);
    fileHashes[rel] = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
    combined.update(rel);
    combined.update(buf);
  });
  return { hash: combined.digest('hex'), fileHashes };
}

function makeVersion() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}_${p(d.getUTCHours())}${p(d.getUTCMinutes())}`;
}

function replaceInFile(rel, regex, replacement) {
  const abs = path.join(ROOT_DIR, rel);
  if (!fs.existsSync(abs)) return false;
  const src = fs.readFileSync(abs, 'utf8');
  const out = src.replace(regex, replacement);
  if (out !== src) fs.writeFileSync(abs, out, 'utf8');
  return out !== src;
}

function applyPerFileVersions(rel, fallbackVersion, fileHashes) {
  const regex = /((?:\.\.\/|\.\/)?(?:css|js)\/[A-Za-z0-9_./-]+\.min\.(?:js|css))\?v=[0-9A-Za-z_]+/g;
  return replaceInFile(rel, regex, (full, assetPath) => {
    const norm = assetPath.replace(/^(?:\.\.\/|\.\/)/, '');
    const v = (fileHashes && fileHashes[norm]) ? fileHashes[norm] : fallbackVersion;
    return `${assetPath}?v=${v}`;
  });
}

function applyVersion(version, fileHashes) {
  applyPerFileVersions('index.html', version, fileHashes);
  applyPerFileVersions('app/index.html', version, fileHashes);
  applyPerFileVersions('sw.js', version, fileHashes);
  replaceInFile('sw.js', /pksleep-static-v[0-9A-Za-z_]+/g, `pksleep-static-v${version}`);
}

function listWebpAssets() {
  const assetsRoot = path.join(ROOT_DIR, 'assets');
  const results = [];
  if (!fs.existsSync(assetsRoot)) return results;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name.toLowerCase().endsWith('.webp')) results.push(full);
    }
  }
  walk(assetsRoot);
  return results.sort();
}

function computeWebpAssetsHash() {
  const webpFiles = listWebpAssets();
  const h = crypto.createHash('sha256');
  for (const f of webpFiles) {
    const rel = path.relative(ROOT_DIR, f).split(path.sep).join('/');
    h.update(rel);
    h.update('\0');
    h.update(fs.readFileSync(f));
  }
  return { webpHash: h.digest('hex'), webpCount: webpFiles.length };
}

function readCurrentImgCacheName() {
  const swPath = path.join(ROOT_DIR, 'sw.js');
  if (!fs.existsSync(swPath)) return 'pksleep-img-cache-v20261227_01';
  const src = fs.readFileSync(swPath, 'utf8');
  const m = src.match(/const\s+IMG_CACHE_NAME\s*=\s*['"](pksleep-img-cache-v(\d{8})_(\d{2}))['"]/);
  return m ? m[1] : 'pksleep-img-cache-v20261227_01';
}

function nextImgCacheName(currentName) {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  const today = `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}`;
  const m = String(currentName || '').match(/^pksleep-img-cache-v(\d{8})_(\d{2})$/);
  if (!m) return `pksleep-img-cache-v${today}_01`;
  const curDate = m[1];
  const curSeq = parseInt(m[2], 10) || 1;
  if (today > curDate) {
    return `pksleep-img-cache-v${today}_01`;
  }
  return `pksleep-img-cache-v${curDate}_${String(curSeq + 1).padStart(2, '0')}`;
}

function applyImgCacheVersion(imgCacheName) {
  replaceInFile(
    'sw.js',
    /const\s+IMG_CACHE_NAME\s*=\s*['"]pksleep-img-cache-v[0-9A-Za-z_]+['"]/,
    `const IMG_CACHE_NAME = '${imgCacheName}'`
  );
}

function stamp() {
  const files = listBundles();
  const { hash, fileHashes } = computeFileHashes(files);
  const { webpHash, webpCount } = computeWebpAssetsHash();
  let state = {};
  try { state = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); } catch (e) {}

  const bundlesUnchanged = (state.hash === hash && !!state.version);
  const currentImgCache = readCurrentImgCacheName();
  const webpUnchanged = (state.webpHash === webpHash && !!state.imgCacheVersion);

  const version = bundlesUnchanged ? state.version : makeVersion();
  const imgCacheVersion = webpUnchanged
    ? state.imgCacheVersion
    : nextImgCacheName(currentImgCache);

  applyVersion(version, fileHashes);
  if (!webpUnchanged || currentImgCache !== imgCacheVersion) {
    applyImgCacheVersion(imgCacheVersion);
  }

  const changed = !bundlesUnchanged || !webpUnchanged;
  if (changed || !state.fileHashes || !state.webpHash || state.imgCacheVersion !== imgCacheVersion) {
    fs.writeFileSync(
      STATE_FILE,
      JSON.stringify({ hash, version, fileHashes, webpHash, webpCount, imgCacheVersion }, null, 2) + '\n',
      'utf8'
    );
  }
  return { changed, version, fileHashes, webpHash, webpCount, imgCacheVersion, imgCacheChanged: !webpUnchanged };
}

if (require.main === module) {
  const r = stamp();
  console.log(`[stamp_version] ${r.changed ? 'New' : 'Unchanged'} version: ${r.version} | imgCache: ${r.imgCacheVersion} (${r.webpCount} WebPs${r.imgCacheChanged ? ', bumped' : ''})`);
}

module.exports = { stamp, computeWebpAssetsHash, nextImgCacheName };
