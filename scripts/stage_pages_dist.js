#!/usr/bin/env node
/**
 * scripts/stage_pages_dist.js — Pure Node GitHub Pages Artifact Stager
 * =====================================================================
 * Copies ONLY production runtime files into a clean output directory
 * (default: `_site`), excluding *.map, unminified sources, tests/, docs/,
 * scripts/, and superseded PNG/JPGs that have .webp siblings (while
 * preserving any literal asset fallback still referenced by runtime code).
 *
 * Safety: ZERO recursive deletions. Refuses to write into a non-empty dir.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

const RUNTIME_ROOT_FILES = [
  'index.html',
  'app/index.html',
  'app/manifest.webmanifest',
  'manifest.webmanifest',
  'sw.js',
  'favicon.ico'
];

const RUNTIME_DATA_FILES = [
  'data/manifest.json',
  'data/data.json',
  'data/recipes.json',
  'data/news.json',
  'data/sleep_styles.json'
];

function parseOutArg(argv) {
  let outArg = '_site';
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out' && argv[i + 1]) {
      outArg = argv[i + 1];
      i++;
    } else if (a.startsWith('--out=')) {
      outArg = a.slice('--out='.length);
    }
  }
  return path.isAbsolute(outArg) ? path.resolve(outArg) : path.resolve(ROOT_DIR, outArg);
}

function collectFilesRecursive(dirAbs, filterFn) {
  const results = [];
  if (!fs.existsSync(dirAbs)) return results;
  for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
    const full = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full, filterFn));
    } else if (entry.isFile() && (!filterFn || filterFn(full))) {
      results.push(full);
    }
  }
  return results;
}

function collectReferencedAssetPaths(runtimeTextFiles) {
  const refs = new Set();
  const re = /assets\/[A-Za-z0-9_./'-]+\.(?:png|jpg|jpeg|webp|svg|gif|ico)/gi;
  for (const rel of runtimeTextFiles) {
    const abs = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    let m;
    while ((m = re.exec(text)) !== null) {
      const normalized = m[0].replace(/\\/g, '/');
      if (!normalized.includes('..')) refs.add(normalized);
    }
  }
  return refs;
}

function copyFilePreservingRel(relPath, outDir, seen) {
  const normRel = relPath.split(path.sep).join('/');
  if (seen.has(normRel)) return 0;
  const srcAbs = path.join(ROOT_DIR, normRel);
  if (!fs.existsSync(srcAbs) || !fs.statSync(srcAbs).isFile()) return 0;
  const destAbs = path.join(outDir, normRel);
  fs.mkdirSync(path.dirname(destAbs), { recursive: true });
  fs.copyFileSync(srcAbs, destAbs);
  seen.add(normRel);
  return fs.statSync(srcAbs).size;
}

const LEGACY_SKIP_BUNDLES = new Set([
  'css/styles.min.css',
  'js/core/i18n.min.js',
  'js/core/idbStorage.min.js',
  'js/core/gameConfig.min.js',
  'js/core/domUtils.min.js',
  'js/core/cloudSync.min.js',
  'js/core/i18n.core.min.js',
  'js/core/telemetry.min.js',
  'js/components/customSelect.min.js',
  'js/components/popoverCoordinator.min.js',
  'js/core/historyRouter.min.js'
]);

function stagePagesDist(outDir) {
  if (fs.existsSync(outDir)) {
    const existing = fs.readdirSync(outDir);
    if (existing.length > 0) {
      console.error(`[stage_pages_dist] Output directory is not empty: ${outDir}`);
      console.error('Please pass a fresh empty directory via --out <dir> (refusing recursive delete).');
      process.exit(1);
    }
  } else {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const seen = new Set();
  let totalBytes = 0;
  const textBundlesToScan = ['index.html', 'app/index.html', 'sw.js', ...RUNTIME_DATA_FILES];

  // 1. Entry HTML, manifests, SW, favicon
  for (const rel of RUNTIME_ROOT_FILES) {
    const srcAbs = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(srcAbs)) {
      throw new Error(`[stage_pages_dist] Missing required runtime file: ${rel}`);
    }
    totalBytes += copyFilePreservingRel(rel, outDir, seen);
  }

  // 2. Minified CSS only (no .map, no unminified CSS, skip unused legacy styles.min.css)
  const cssMinFiles = collectFilesRecursive(path.join(ROOT_DIR, 'css'), (f) => f.endsWith('.min.css'))
    .map((f) => path.relative(ROOT_DIR, f).split(path.sep).join('/'))
    .filter((rel) => !LEGACY_SKIP_BUNDLES.has(rel));
  for (const rel of cssMinFiles) {
    totalBytes += copyFilePreservingRel(rel, outDir, seen);
    textBundlesToScan.push(rel);
  }

  // 3. Minified JS only (no .map, no unminified JS, skip unused legacy i18n.min.js)
  const jsMinFiles = collectFilesRecursive(path.join(ROOT_DIR, 'js'), (f) => f.endsWith('.min.js'))
    .map((f) => path.relative(ROOT_DIR, f).split(path.sep).join('/'))
    .filter((rel) => !LEGACY_SKIP_BUNDLES.has(rel));
  for (const rel of jsMinFiles) {
    totalBytes += copyFilePreservingRel(rel, outDir, seen);
    textBundlesToScan.push(rel);
  }

  // 4. Runtime data JSONs only
  for (const rel of RUNTIME_DATA_FILES) {
    const srcAbs = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(srcAbs)) {
      throw new Error(`[stage_pages_dist] Missing required data file: ${rel}`);
    }
    totalBytes += copyFilePreservingRel(rel, outDir, seen);
  }

  // 5. Scan runtime files for literal asset fallback references (guarantees zero 404s)
  const literalRefs = collectReferencedAssetPaths(textBundlesToScan);

  // 6. Runtime assets:
  //    - EXCLUDE unused assets/islands/hd-snorlax/
  //    - ALWAYS include assets/icons/, assets/fonts/*.woff2, ALL .webp, .svg, .ico
  //    - Skip superseded .png/.jpg/.jpeg whenever a .webp sibling exists (including specialty/*@2x.png -> {key}.webp)
  //    - Include any literally referenced fallback file even if a .webp sibling exists
  const allAssetFiles = collectFilesRecursive(path.join(ROOT_DIR, 'assets'));
  let skippedSuperseded = 0;
  let keptLiteralFallbacks = 0;
  let skippedOriginalIslands = 0;
  let skippedUnusedDirs = 0;

  for (const abs of allAssetFiles) {
    const rel = path.relative(ROOT_DIR, abs).split(path.sep).join('/');
    if (rel.startsWith('assets/islands/hd-snorlax/')) {
      skippedUnusedDirs++;
      continue;
    }

    if (rel.startsWith('assets/islands/original/')) {
      if (rel.toLowerCase().endsWith('.webp') || literalRefs.has(rel)) {
        if (!rel.toLowerCase().endsWith('.webp')) keptLiteralFallbacks++;
        totalBytes += copyFilePreservingRel(rel, outDir, seen);
      } else {
        skippedOriginalIslands++;
      }
      continue;
    }

    const lower = rel.toLowerCase();
    const isAlwaysIncluded =
      rel.startsWith('assets/icons/') ||
      lower.endsWith('.webp') ||
      lower.endsWith('.woff2') ||
      lower.endsWith('.woff') ||
      lower.endsWith('.ttf') ||
      lower.endsWith('.svg') ||
      lower.endsWith('.ico');

    if (isAlwaysIncluded) {
      totalBytes += copyFilePreservingRel(rel, outDir, seen);
      continue;
    }

    if (/\.(png|jpg|jpeg)$/i.test(rel)) {
      const normalizedAbs = rel.startsWith('assets/specialty/')
        ? abs.replace(/@2x\.png$/i, '.png')
        : abs;
      const webpSiblingAbs = normalizedAbs.replace(/\.(png|jpg|jpeg)$/i, '.webp');
      const hasWebpSibling = fs.existsSync(webpSiblingAbs);
      if (!hasWebpSibling) {
        totalBytes += copyFilePreservingRel(rel, outDir, seen);
      } else if (literalRefs.has(rel)) {
        keptLiteralFallbacks++;
        totalBytes += copyFilePreservingRel(rel, outDir, seen);
      } else {
        skippedSuperseded++;
      }
    }
  }

  // Ensure every literal asset reference exists in output (zero broken local links)
  for (const ref of literalRefs) {
    if (!seen.has(ref) && fs.existsSync(path.join(ROOT_DIR, ref))) {
      keptLiteralFallbacks++;
      totalBytes += copyFilePreservingRel(ref, outDir, seen);
    }
  }

  const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(`[stage_pages_dist] Staged ${seen.size} runtime files (${totalMB} MB) -> ${outDir}`);
  console.log(`  - css/*.min.css: ${cssMinFiles.length} | js/**/*.min.js: ${jsMinFiles.length} | data/*.json: ${RUNTIME_DATA_FILES.length}`);
  console.log(`  - skipped superseded PNG/JPG (have .webp sibling): ${skippedSuperseded}`);
  console.log(`  - skipped assets/islands/original/ JPGs: ${skippedOriginalIslands} | skipped unused hd-snorlax/: ${skippedUnusedDirs}`);
  console.log(`  - kept literal PNG/JPG fallbacks referenced by runtime code: ${keptLiteralFallbacks}`);
  return { filesCount: seen.size, totalBytes, totalMB, skippedSuperseded, skippedOriginalIslands, skippedUnusedDirs, keptLiteralFallbacks };
}

if (require.main === module) {
  const outDir = parseOutArg(process.argv.slice(2));
  stagePagesDist(outDir);
}

module.exports = { stagePagesDist };
