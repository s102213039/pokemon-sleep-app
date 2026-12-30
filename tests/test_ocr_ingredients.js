'use strict';

/**
 * Comprehensive Ingredient Slot B (Lv.30) & Slot C (Lv.60) OCR Classification Test Suite
 * Covers:
 * 1. All 20 canonical ingredient templates & parity with data/data.json
 * 2. All 258 Pokemon candidate discrimination under unlocked, locked (35% opacity + lock badge),
 *    warm color shift, and +/-1 cell spatial shift conditions
 * 3. All 7 slot combinations (AAA, AAB, ABA, ABB, ABC, AA, AB) across unlocked & locked levels
 * 4. Hard confusable pairs (Tomato vs Apple, Soybeans vs Potato, Cacao vs Sausage, Ginger vs Honey,
 *    Oil vs Egg, Pumpkin vs Avocado vs Coffee vs Nuts)
 * 5. MiniCard top occlusion immunity (Slot 1 occluded 3-4 rows)
 * 6. Optional xN quantity badge tie-breaker (slot.qty and [ING_QTY] section)
 * 7. Legacy { r, g, b }-only backward compatibility including dimmed/locked slots
 * 8. Multi-resolution dynamic circular cream badge locator (473x1024, 1080x2400 w/ status bar, 1440x3200)
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT_DIR = path.resolve(__dirname, '..');
const pkmData = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'data.json'), 'utf8'));
const boxJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box.js'), 'utf8');
const appraisalJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'appraisal.js'), 'utf8');
const gameConfigJs = fs.readFileSync(path.join(ROOT_DIR, 'js', 'core', 'gameConfig.js'), 'utf8');

const CREAM = [254, 252, 229];
const LOCK_CREAM = [253, 254, 236];

function createBoxSandbox(customDoc) {
  const storage = {};
  const ctx = {
    console,
    Math,
    Date,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    Set,
    Map,
    Int32Array,
    Uint8Array,
    Float32Array,
    Promise,
    setTimeout,
    clearTimeout,
    localStorage: {
      getItem: (k) => (k in storage ? storage[k] : null),
      setItem: (k, v) => { storage[k] = String(v); },
      removeItem: (k) => { delete storage[k]; }
    },
    document: customDoc || {
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {}
    },
    window: null
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(gameConfigJs, ctx);
  vm.runInContext(appraisalJs, ctx);
  vm.runInContext(boxJs, ctx);
  ctx.PokemonBoxApp.setAllPokemons(pkmData);
  return ctx;
}

// Parse _ING_TEMPLATES_B64 directly from box_ocr_canvas.js to synthesize realistic 10x10 slot patches
function loadCanonicalTemplatesFromSource() {
  const src = fs.readFileSync(path.join(ROOT_DIR, 'js', 'modules', 'box', 'box_ocr_canvas.js'), 'utf8');
  const m = src.match(/const _ING_TEMPLATES_B64\s*=\s*(\{[\s\S]*?\});/);
  assert(m, '_ING_TEMPLATES_B64 must be defined in box_ocr_canvas.js');
  const rawMap = vm.runInNewContext('(' + m[1] + ')');
  const out = {};
  for (const [k, b64] of Object.entries(rawMap)) {
    const buf = Buffer.from(b64, 'base64');
    assert.strictEqual(buf.length, 192, `Template ${k} must be 192 bytes (8x8x3)`);
    out[k] = new Uint8Array(buf);
  }
  return out;
}

// Synthesize a 10x10 slot feature object from an 8x8 canonical template with configurable lock, shift, warm tint, occlusion, lock badge, xN badge
function synthesizeSlot(tpl8, opts) {
  const o = opts || {};
  const alphaLock = o.alphaLock != null ? o.alphaLock : 1.0;
  const dx = o.dx || 0; // -1, 0, +1
  const dy = o.dy || 0; // -1, 0, +1
  const warm = o.warm || [0, 0, 0];
  const addLockBadge = !!o.addLockBadge;
  const addQtyBadge = o.addQtyBadge !== false;
  const occludedRows = o.occludedRows || 0;

  const effBg = [
    Math.max(0, Math.min(255, Math.round((CREAM[0] * alphaLock + LOCK_CREAM[0] * (1 - alphaLock)) + warm[0]))),
    Math.max(0, Math.min(255, Math.round((CREAM[1] * alphaLock + LOCK_CREAM[1] * (1 - alphaLock)) + warm[1]))),
    Math.max(0, Math.min(255, Math.round((CREAM[2] * alphaLock + LOCK_CREAM[2] * (1 - alphaLock)) + warm[2])))
  ];

  const grid10 = new Array(300);
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const idx = (y * 10 + x) * 3;
      const ty = y - 1 - dy;
      const tx = x - 1 - dx;
      let r = effBg[0], g = effBg[1], b = effBg[2];
      if (ty >= 0 && ty < 8 && tx >= 0 && tx < 8) {
        const ti = (ty * 8 + tx) * 3;
        r = Math.round(tpl8[ti] * alphaLock + LOCK_CREAM[0] * (1 - alphaLock) + warm[0]);
        g = Math.round(tpl8[ti + 1] * alphaLock + LOCK_CREAM[1] * (1 - alphaLock) + warm[1]);
        b = Math.round(tpl8[ti + 2] * alphaLock + LOCK_CREAM[2] * (1 - alphaLock) + warm[2]);
      }
      // Optional golden/brown lock badge contamination on top border row (y === 0 of padded grid10)
      if (addLockBadge && y === 0 && x >= 1 && x <= 8) {
        r = 188; g = 152; b = 78;
      }
      // Optional xN badge contamination on bottom-right border corner
      if (addQtyBadge && y >= 8 && x >= 7) {
        r = 150; g = 148; b = 145;
      }
      // Optional miniCard white/coral occlusion on top rows
      if (occludedRows > 0 && y < occludedRows + 1) {
        r = 255; g = 255; b = 255;
      }
      grid10[idx] = Math.max(0, Math.min(255, r));
      grid10[idx + 1] = Math.max(0, Math.min(255, g));
      grid10[idx + 2] = Math.max(0, Math.min(255, b));
    }
  }

  // Compute legacy foreground mean RGB
  let sR = 0, sG = 0, sB = 0, cnt = 0;
  for (let y = 1; y < 9; y++) {
    for (let x = 1; x < 9; x++) {
      const idx = (y * 10 + x) * 3;
      const r = grid10[idx], g = grid10[idx + 1], b = grid10[idx + 2];
      if (Math.abs(r - effBg[0]) + Math.abs(g - effBg[1]) + Math.abs(b - effBg[2]) > 20) {
        sR += r; sG += g; sB += b; cnt++;
      }
    }
  }

  const slot = {
    r: cnt > 0 ? sR / cnt : 200,
    g: cnt > 0 ? sG / cnt : 200,
    b: cnt > 0 ? sB / cnt : 200,
    bg: effBg,
    grid10,
    hasLockBadge: addLockBadge,
    occludedRows
  };
  if (o.qty != null) slot.qty = o.qty;
  return slot;
}

// Build a synthetic screenshot pixel buffer at arbitrary resolution (w x h) with status bar, coral miniCard,
// white card, cream circular ingredient badges, lock badge, and real 8x8 icon templates drawn inside!
function renderSyntheticScreenshot(w, h, opts) {
  const buf = new Uint8ClampedArray(w * h * 4);
  const setPx = (x, y, r, g, b) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const i = (y * w + x) * 4;
    buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255;
  };
  const fillRect = (x0, y0, rw, rh, r, g, b) => {
    const x1 = Math.min(w, Math.round(x0 + rw));
    const y1 = Math.min(h, Math.round(y0 + rh));
    for (let y = Math.max(0, Math.round(y0)); y < y1; y++) {
      for (let x = Math.max(0, Math.round(x0)); x < x1; x++) setPx(x, y, r, g, b);
    }
  };

  // Pure white card background
  fillRect(0, 0, w, h, 255, 255, 255);
  // Optional black status bar at top
  const statusH = opts.statusH || 0;
  if (statusH > 0) fillRect(0, 0, w, statusH, 16, 16, 20);
  // Top green bar right under status bar
  const greenH = Math.round(w * 0.04);
  fillRect(0, statusH, w, greenH, 48, 206, 118);

  // Coral miniCard on left edge (x: 0..0.56w)
  const miniTop = statusH + Math.round(w * 0.135);
  const miniH = Math.round(w * 0.156);
  const miniBot = miniTop + miniH;
  fillRect(0, miniTop, Math.round(w * 0.03), miniH, 240, 105, 85);
  fillRect(Math.round(w * 0.03), miniTop, Math.round(w * 0.53), miniH, 255, 255, 255);

  // Ingredient circle row geometry
  const rad = Math.round(w * 0.074);
  const cy = opts.scrolledUp
    ? miniTop + Math.round(miniH * 1.02)
    : miniBot + Math.round(w * 0.068);
  const cxs = [Math.round(w * 0.495), Math.round(w * 0.659), Math.round(w * 0.824)];

  const drawSlotCircle = (cx, tpl8, isLocked) => {
    const bg = isLocked ? LOCK_CREAM : CREAM;
    const alpha = isLocked ? (opts.lockAlpha || 0.42) : 1.0;
    const r2 = rad * rad;
    for (let y = cy - rad; y <= cy + rad; y++) {
      for (let x = cx - rad; x <= cx + rad; x++) {
        const dx = x - cx, dy = y - cy;
        if (dx * dx + dy * dy <= r2) setPx(x, y, bg[0], bg[1], bg[2]);
      }
    }
    // Draw 8x8 icon template scaled onto inner box +/- 0.78*rad
    const hs = rad * 0.78;
    const x0 = Math.round(cx - hs), x1 = Math.round(cx + hs);
    const y0 = Math.round(cy - hs), y1 = Math.round(cy + hs);
    for (let y = y0; y < y1; y++) {
      const ty = Math.min(7, Math.max(0, Math.floor(((y - y0) / Math.max(1, y1 - y0)) * 8)));
      for (let x = x0; x < x1; x++) {
        const tx = Math.min(7, Math.max(0, Math.floor(((x - x0) / Math.max(1, x1 - x0)) * 8)));
        const ti = (ty * 8 + tx) * 3;
        const r = Math.round(tpl8[ti] * alpha + bg[0] * (1 - alpha));
        const g = Math.round(tpl8[ti + 1] * alpha + bg[1] * (1 - alpha));
        const b = Math.round(tpl8[ti + 2] * alpha + bg[2] * (1 - alpha));
        setPx(x, y, r, g, b);
      }
    }
    // Draw gold lock badge directly above circle if locked (with optional JPEG 4:2:0 cream halo)
    if (isLocked) {
      if (opts.jpegHalo) {
        fillRect(cx - rad * 0.82, cy - rad * 1.40, rad * 1.64, rad * 0.44, 250, 246, 224);
      }
      fillRect(cx - rad * 0.7, cy - rad * 1.28, rad * 1.4, rad * 0.32, 185, 145, 58);
    }
    // Draw xN white/grey pill at bottom-right
    fillRect(cx + rad * 0.25, cy + rad * 0.65, rad * 0.8, rad * 0.38, 255, 255, 255);
    fillRect(cx + rad * 0.45, cy + rad * 0.74, rad * 0.4, rad * 0.2, 110, 105, 100);
  };

  for (let i = 0; i < 3; i++) {
    drawSlotCircle(cxs[i], opts.slotTemplates[i], !!(opts.locked && opts.locked[i]));
  }
  // Re-draw coral miniCard overlay on top of Slot 1 if scrolledUp
  if (opts.scrolledUp) {
    fillRect(0, miniTop, Math.round(w * 0.03), miniH, 240, 105, 85);
    fillRect(Math.round(w * 0.03), miniTop, Math.round(w * 0.53), miniH, 255, 255, 255);
    fillRect(Math.round(w * 0.03), miniBot - 2, Math.round(w * 0.53), 3, 240, 105, 85);
  }
  // Yellow main skill border near 0.53h
  const botY = Math.round(h * 0.53);
  fillRect(Math.round(w * 0.1), botY, Math.round(w * 0.8), 4, 232, 182, 58);

  return { buf, width: w, height: h, expectedCy: cy, expectedR: rad, expectedCxs: cxs };
}

function makeMockDocumentForBuffer(imgObj) {
  function createCanvas() {
    let cw = 1, ch = 1;
    let pixels = new Uint8ClampedArray(4);
    const ctx2d = {
      fillStyle: '#ffffff',
      font: '',
      imageSmoothingEnabled: true,
      imageSmoothingQuality: 'high',
      fillRect: () => {},
      fillText: () => {},
      drawImage: (src) => {
        if (src && src._buf && src.width === cw && src.height === ch) {
          pixels = new Uint8ClampedArray(src._buf);
        }
      },
      getImageData: (sx, sy, sw, sh) => {
        const x0 = Math.max(0, Math.floor(sx));
        const y0 = Math.max(0, Math.floor(sy));
        const outW = Math.max(1, Math.floor(sw));
        const outH = Math.max(1, Math.floor(sh));
        const data = new Uint8ClampedArray(outW * outH * 4);
        for (let y = 0; y < outH; y++) {
          const srcY = y0 + y;
          if (srcY < 0 || srcY >= ch) continue;
          for (let x = 0; x < outW; x++) {
            const srcX = x0 + x;
            if (srcX < 0 || srcX >= cw) continue;
            const si = (srcY * cw + srcX) * 4;
            const di = (y * outW + x) * 4;
            data[di] = pixels[si];
            data[di + 1] = pixels[si + 1];
            data[di + 2] = pixels[si + 2];
            data[di + 3] = pixels[si + 3];
          }
        }
        return { data, width: outW, height: outH };
      },
      putImageData: () => {}
    };
    return {
      get width() { return cw; },
      set width(v) { cw = v; if (cw > 0 && ch > 0) pixels = new Uint8ClampedArray(cw * ch * 4); },
      get height() { return ch; },
      set height(v) { ch = v; if (cw > 0 && ch > 0) pixels = new Uint8ClampedArray(cw * ch * 4); },
      getContext: () => ctx2d
    };
  }
  return {
    createElement: (tag) => (tag === 'canvas' ? createCanvas() : {}),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {}
  };
}

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err && err.message ? err.message : err}`);
    failed++;
  }
}

console.log('\n=== OCR Ingredient Slot B/C Classification Test Suite ===\n');

const templates = loadCanonicalTemplatesFromSource();
const ctx = createBoxSandbox();
const parseOcr = ctx.PokemonBoxApp.parsePokemonFromOcr;

test('1. All 20 ingredients in data.json have valid 192-byte canonical templates', () => {
  const uniqueNames = new Set();
  for (const p of pkmData) {
    for (const ing of (p.ingredients || [])) uniqueNames.add(ing.name);
  }
  assert.strictEqual(uniqueNames.size, 20, 'Expected exactly 20 unique ingredients in data.json');
  for (const name of uniqueNames) {
    assert(templates[name] && templates[name].length === 192, `Missing canonical template for ${name}`);
  }
});

test('2. All 7 slot combinations (AAA/AAB/ABA/ABB/ABC + locked Lv.10/Lv.45/Lv.65) on Blastoise & Heracross', () => {
  const combos = [
    // Blastoise: [哞哞鮮奶, 放鬆可可, 豆製肉]
    { pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '哞哞鮮奶', '哞哞鮮奶'], l2: false, l3: false },
    { pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '哞哞鮮奶', '放鬆可可'], l2: false, l3: false },
    { pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '放鬆可可', '哞哞鮮奶'], l2: false, l3: false },
    { pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '放鬆可可', '放鬆可可'], l2: false, l3: false },
    { pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '放鬆可可', '豆製肉'], l2: false, l3: false },
    { pkm: '水箭龜', lvl: 45, exp: ['哞哞鮮奶', '放鬆可可', '放鬆可可'], l2: false, l3: true },
    { pkm: '水箭龜', lvl: 15, exp: ['哞哞鮮奶', '哞哞鮮奶', '哞哞鮮奶'], l2: true, l3: true },
    { pkm: '水箭龜', lvl: 15, exp: ['哞哞鮮奶', '放鬆可可', '豆製肉'], l2: true, l3: true },
    // Heracross: [甜甜蜜, 品鮮蘑菇, 豆製肉]
    { pkm: '赫拉克羅斯', lvl: 52, exp: ['甜甜蜜', '品鮮蘑菇', '甜甜蜜'], l2: false, l3: true },
    { pkm: '赫拉克羅斯', lvl: 52, exp: ['甜甜蜜', '品鮮蘑菇', '豆製肉'], l2: false, l3: true },
    { pkm: '赫拉克羅斯', lvl: 12, exp: ['甜甜蜜', '甜甜蜜', '品鮮蘑菇'], l2: true, l3: true },
    { pkm: '赫拉克羅斯', lvl: 60, exp: ['甜甜蜜', '甜甜蜜', '豆製肉'], l2: false, l3: false }
  ];

  for (const c of combos) {
    const slots = [
      synthesizeSlot(templates[c.exp[0]], { alphaLock: 1.0 }),
      synthesizeSlot(templates[c.exp[1]], { alphaLock: c.l2 ? 0.40 : 1.0, addLockBadge: c.l2 }),
      synthesizeSlot(templates[c.exp[2]], { alphaLock: c.l3 ? 0.40 : 1.0, addLockBadge: c.l3 })
    ];
    const res = parseOcr(`[NAME]\nLv. ${c.lvl} ${c.pkm}\n`, slots, pkmData);
    assert.deepStrictEqual(
      [res.ing1, res.ing2, res.ing3],
      c.exp,
      `${c.pkm} Lv.${c.lvl} failed: got ${res.ing1}/${res.ing2}/${res.ing3}, expected ${c.exp.join('/')}`
    );
  }
});

test('3. Hard confusable pairs (Tomato/Apple, Soybeans/Potato, Cacao/Sausage, Ginger/Honey, Oil/Egg, Pumpkin/Avocado/Coffee/Nuts)', () => {
  const cases = [
    { pkm: '請假王', lvl: 18, exp: ['好眠番茄', '甜甜蜜', '特選蘋果'], l2: true, l3: true },
    { pkm: '請假王', lvl: 50, exp: ['好眠番茄', '好眠番茄', '好眠番茄'], l2: false, l3: true },
    { pkm: '請假王', lvl: 60, exp: ['好眠番茄', '好眠番茄', '特選蘋果'], l2: false, l3: false },
    { pkm: '隆隆岩', lvl: 20, exp: ['萌綠大豆', '窩心洋芋', '萌綠大豆'], l2: true, l3: true },
    { pkm: '隆隆岩', lvl: 55, exp: ['萌綠大豆', '萌綠大豆', '窩心洋芋'], l2: false, l3: true },
    { pkm: '袋獸', lvl: 25, exp: ['暖暖薑', '窩心洋芋', '萌綠大豆'], l2: true, l3: true },
    { pkm: '雷伊布', lvl: 40, exp: ['哞哞鮮奶', '放鬆可可', '豆製肉'], l2: false, l3: true },
    { pkm: '阿勃梭魯', lvl: 50, exp: ['放鬆可可', '特選蘋果', '品鮮蘑菇'], l2: false, l3: true },
    { pkm: '大顎蟻', lvl: 15, exp: ['嫩亮酪梨', '嫩亮酪梨', '嫩亮酪梨'], l2: true, l3: true },
    { pkm: '南瓜精 (普通種)', lvl: 20, exp: ['沉甸甸南瓜', '萌綠大豆', '窩心洋芋'], l2: true, l3: true },
    { pkm: '蟲電寶', lvl: 22, exp: ['醒腦咖啡豆', '品鮮蘑菇', '純粹油'], l2: true, l3: true }
  ];

  for (const c of cases) {
    const p = pkmData.find(x => x.name_cn === c.pkm);
    if (!p) continue;
    const valid2 = p.ingredients[1] ? p.ingredients[1].name : p.ingredients[0].name;
    const valid3 = p.ingredients[2] ? p.ingredients[2].name : valid2;
    const target = [p.ingredients[0].name, c.exp[1] === p.ingredients[0].name ? p.ingredients[0].name : valid2, c.exp[2]];
    if (!p.ingredients.some(x => x.name === target[2])) target[2] = valid3;

    const slots = [
      synthesizeSlot(templates[target[0]], { alphaLock: 1.0, dx: 1, dy: 0 }),
      synthesizeSlot(templates[target[1]], { alphaLock: c.l2 ? 0.35 : 1.0, addLockBadge: c.l2, dx: -1, dy: 1, warm: [0, -5, -10] }),
      synthesizeSlot(templates[target[2]], { alphaLock: c.l3 ? 0.35 : 1.0, addLockBadge: c.l3, dx: 1, dy: -1, warm: [0, -5, -10] })
    ];
    const res = parseOcr(`[NAME]\nLv. ${c.lvl} ${p.name_cn}\n`, slots, pkmData);
    assert.deepStrictEqual(
      [res.ing1, res.ing2, res.ing3],
      target,
      `Confusable pair failed on ${p.name_cn}: got ${res.ing1}/${res.ing2}/${res.ing3}, expected ${target.join('/')}`
    );
  }
});

test('4. Exhaustive 258-Pokemon stress test (both unlocked and locked 35% + lock badge + warm tint + shift)', () => {
  let ok2 = 0, tot2 = 0, ok3 = 0, tot3 = 0;
  const failures = [];

  for (const mode of [
    { name: 'unlocked', alpha: 1.0, lock: false, lvl: 65, dx: 0, dy: 0, warm: [0, 0, 0] },
    { name: 'locked35', alpha: 0.35, lock: true, lvl: 15, dx: 1, dy: -1, warm: [2, -5, -10] }
  ]) {
    const slotCache = {};
    for (const [ingName, tpl] of Object.entries(templates)) {
      slotCache[ingName] = synthesizeSlot(tpl, {
        alphaLock: mode.alpha,
        addLockBadge: mode.lock,
        dx: mode.dx,
        dy: mode.dy,
        warm: mode.warm
      });
    }
    const unlockedCache = {};
    for (const [ingName, tpl] of Object.entries(templates)) {
      unlockedCache[ingName] = synthesizeSlot(tpl, { alphaLock: 1.0 });
    }

    for (const p of pkmData) {
      const ings = (p.ingredients || []).map(x => x.name);
      if (ings.length < 2) continue;
      const cands2 = Array.from(new Set(ings.slice(0, 2)));
      const cands3 = Array.from(new Set(ings.slice(0, 3)));
      const text = `[NAME]\nLv. ${mode.lvl} ${p.name_cn}\n`;

      for (const t2 of cands2) {
        const res = parseOcr(text, [unlockedCache[ings[0]], slotCache[t2], slotCache[ings[0]]], pkmData);
        tot2++;
        if (res.ing2 === t2) ok2++;
        else failures.push(`${mode.name} ${p.name_cn} L30: exp ${t2}, got ${res.ing2}`);
      }
      for (const t3 of cands3) {
        const res = parseOcr(text, [unlockedCache[ings[0]], slotCache[ings[0]], slotCache[t3]], pkmData);
        tot3++;
        if (res.ing3 === t3) ok3++;
        else failures.push(`${mode.name} ${p.name_cn} L60: exp ${t3}, got ${res.ing3}`);
      }
    }
  }

  assert.strictEqual(failures.length, 0, `Exhaustive failures (${failures.length}): ${failures.slice(0, 5).join('; ')}`);
  assert(ok2 === tot2 && ok3 === tot3 && tot2 >= 1000 && tot3 >= 1400, `Expected 100% accuracy, got L30=${ok2}/${tot2}, L60=${ok3}/${tot3}`);
});

test('5. MiniCard top occlusion on Slot 1 (scrolled-up Heracross ABA & ABB)', () => {
  const slotsAba = [
    synthesizeSlot(templates['甜甜蜜'], { alphaLock: 1.0, occludedRows: 4 }),
    synthesizeSlot(templates['品鮮蘑菇'], { alphaLock: 1.0 }),
    synthesizeSlot(templates['甜甜蜜'], { alphaLock: 0.42, addLockBadge: true })
  ];
  const r1 = parseOcr('[NAME]\nLv. 52 赫拉克羅斯\n', slotsAba, pkmData);
  assert.deepStrictEqual([r1.ing1, r1.ing2, r1.ing3], ['甜甜蜜', '品鮮蘑菇', '甜甜蜜']);

  const slotsAbc = [
    synthesizeSlot(templates['甜甜蜜'], { alphaLock: 1.0, occludedRows: 4 }),
    synthesizeSlot(templates['品鮮蘑菇'], { alphaLock: 1.0 }),
    synthesizeSlot(templates['豆製肉'], { alphaLock: 0.42, addLockBadge: true })
  ];
  const r2 = parseOcr('[NAME]\nLv. 52 赫拉克羅斯\n', slotsAbc, pkmData);
  assert.deepStrictEqual([r2.ing1, r2.ing2, r2.ing3], ['甜甜蜜', '品鮮蘑菇', '豆製肉']);
});

test('6. Optional xN quantity badge tie-breaker via slot.qty and [ING_QTY]', () => {
  // Construct an intentionally ambiguous blend between Milk and Cacao for Blastoise Slot 2 (l30: Milk=5, Cacao=3)
  const blend = new Uint8Array(192);
  const tMilk = templates['哞哞鮮奶'];
  const tCacao = templates['放鬆可可'];
  for (let i = 0; i < 192; i++) blend[i] = Math.round(0.5 * tMilk[i] + 0.5 * tCacao[i]);
  // Give a slight milk-ish blend, then let qty=3 (Cacao) vs qty=5 (Milk) break ties cleanly
  const s1 = synthesizeSlot(tMilk, { alphaLock: 1.0, occludedRows: 5 });
  const s2QtyMilk = synthesizeSlot(blend, { alphaLock: 1.0, qty: 5 });
  const s2QtyCacao = synthesizeSlot(blend, { alphaLock: 1.0, qty: 3 });
  const s3 = synthesizeSlot(tCacao, { alphaLock: 1.0 });

  const resCacao = parseOcr('[NAME]\nLv. 65 水箭龜\n', [s1, s2QtyCacao, s3], pkmData);
  assert.strictEqual(resCacao.ing2, '放鬆可可', 'qty=3 should favor Cacao on Blastoise Slot 2');

  const resFromText = parseOcr('[NAME]\nLv. 65 水箭龜\n[ING_QTY]\n2 3 5\n', [s1, synthesizeSlot(tCacao), s3], pkmData);
  assert.deepStrictEqual([resFromText.ing1, resFromText.ing2, resFromText.ing3], ['哞哞鮮奶', '放鬆可可', '放鬆可可']);
});

test('7. Legacy { r, g, b }-only backward compatibility (including locked dimmed AA)', () => {
  // Existing Heracross ABA ground truth
  const legacyHeracross = [
    { r: 244.2, g: 202.3, b: 140.1 },
    { r: 182.5, g: 104.6, b: 47.6 },
    { r: 251.2, g: 219.5, b: 158.6 }
  ];
  const r1 = parseOcr('[NAME]\nLv. 52 赫拉克羅斯\n', legacyHeracross, pkmData);
  assert.deepStrictEqual([r1.ing1, r1.ing2, r1.ing3], ['甜甜蜜', '品鮮蘑菇', '甜甜蜜']);

  // Locked Lv.15 Blastoise AAA where Slot 2 & 3 are dimmed 45% toward cream [254, 252, 229]
  const cMilk = { r: 182, g: 162, b: 154 };
  const cMilkLocked = {
    r: 182 * 0.45 + 254 * 0.55,
    g: 162 * 0.45 + 252 * 0.55,
    b: 154 * 0.45 + 229 * 0.55
  };
  const r2 = parseOcr('[NAME]\nLv. 15 水箭龜\n', [cMilk, cMilkLocked, cMilkLocked], pkmData);
  assert.deepStrictEqual([r2.ing1, r2.ing2, r2.ing3], ['哞哞鮮奶', '哞哞鮮奶', '哞哞鮮奶'], 'Locked dimmed AA must not false-trigger AB in legacy RGB mode');
});

test('8. Multi-resolution dynamic cream badge locator + end-to-end buildOcrCompositeCanvas -> parsePokemonFromOcr', () => {
  const resolutions = [
    { label: '473x1024 Blastoise ABB', w: 473, h: 1024, statusH: 0, scrolledUp: false, pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '放鬆可可', '放鬆可可'], locked: [false, false, false] },
    { label: '1080x2400 w/ status bar Blastoise ABB', w: 1080, h: 2400, statusH: 96, scrolledUp: false, pkm: '水箭龜', lvl: 65, exp: ['哞哞鮮奶', '放鬆可可', '放鬆可可'], locked: [false, false, false] },
    { label: '1440x3200 w/ status bar Blastoise ABC locked', w: 1440, h: 3200, statusH: 128, scrolledUp: false, pkm: '水箭龜', lvl: 15, exp: ['哞哞鮮奶', '放鬆可可', '豆製肉'], locked: [false, true, true] },
    { label: '472x1024 scrolled-up Heracross ABA locked L60', w: 472, h: 1024, statusH: 0, scrolledUp: true, pkm: '赫拉克羅斯', lvl: 52, exp: ['甜甜蜜', '品鮮蘑菇', '甜甜蜜'], locked: [false, false, true] },
    { label: '1080x2400 w/ status bar scrolled-up Heracross ABC locked L60', w: 1080, h: 2400, statusH: 96, scrolledUp: true, pkm: '赫拉克羅斯', lvl: 52, exp: ['甜甜蜜', '品鮮蘑菇', '豆製肉'], locked: [false, false, true] }
  ];

  for (const r of resolutions) {
    const synth = renderSyntheticScreenshot(r.w, r.h, {
      statusH: r.statusH,
      scrolledUp: r.scrolledUp,
      slotTemplates: r.exp.map(n => templates[n]),
      locked: r.locked
    });
    const fakeImg = { width: r.w, height: r.h, naturalWidth: r.w, naturalHeight: r.h, _buf: synth.buf };
    const doc = makeMockDocumentForBuffer(fakeImg);
    const localCtx = createBoxSandbox(doc);
    const prep = localCtx.PokemonBoxApp.buildOcrCompositeCanvas(fakeImg, { partsOnly: true });

    assert(prep.meta && prep.meta.ingSlotsGeom && prep.meta.ingSlotsGeom.detected, `${r.label}: cream circular badges must be dynamically detected`);
    assert(Math.abs(prep.meta.ingSlotsGeom.cy - synth.expectedCy) <= Math.max(4, r.w * 0.015), `${r.label}: cy drift too high (${prep.meta.ingSlotsGeom.cy} vs ${synth.expectedCy})`);
    assert.strictEqual(prep.rgbSlots[0].hasLockBadge, false, `${r.label}: Slot 1 must never report hasLockBadge=true`);
    assert.strictEqual(prep.rgbSlots[1].hasLockBadge, r.locked[1], `${r.label}: Slot 2 lock badge mismatch`);
    assert.strictEqual(prep.rgbSlots[2].hasLockBadge, r.locked[2], `${r.label}: Slot 3 lock badge mismatch`);
    if (r.scrolledUp) {
      assert(prep.rgbSlots[0].occludedRows >= 2, `${r.label}: scrolled-up Slot 1 occlusion must be detected`);
    }

    const parsed = localCtx.PokemonBoxApp.parsePokemonFromOcr(`[NAME]\nLv. ${r.lvl} ${r.pkm}\n`, prep.rgbSlots, pkmData, prep.meta);
    assert.deepStrictEqual([parsed.ing1, parsed.ing2, parsed.ing3], r.exp, `${r.label}: got ${parsed.ing1}/${parsed.ing2}/${parsed.ing3}, expected ${r.exp.join('/')}`);
  }
});

test('9. Dual-locked Slot 2 & Slot 3 JPEG chroma-halo immunity (Sandshrew & Holiday Riolu Lv.15)', () => {
  const haloCases = [
    { label: 'Sandshrew Lv.15 alpha=0.35 halo', pkm: '穿山鼠', lvl: 15, exp: ['沉甸甸南瓜', '萌綠玉米', '窩心洋芋'], lockAlpha: 0.35 },
    { label: 'Sandshrew Lv.15 alpha=0.45 halo', pkm: '穿山鼠', lvl: 15, exp: ['沉甸甸南瓜', '萌綠玉米', '窩心洋芋'], lockAlpha: 0.45 },
    { label: 'Holiday Riolu Lv.15 alpha=0.35 halo', pkm: '利歐路（佳節）', lvl: 15, exp: ['一口堅果', '窩心洋芋', '特選蛋'], lockAlpha: 0.35 },
    { label: 'Holiday Riolu Lv.15 alpha=0.45 halo', pkm: '利歐路（佳節）', lvl: 15, exp: ['一口堅果', '窩心洋芋', '特選蛋'], lockAlpha: 0.45 }
  ];
  for (const hc of haloCases) {
    const synth = renderSyntheticScreenshot(473, 1024, {
      statusH: 0,
      scrolledUp: false,
      slotTemplates: hc.exp.map(n => templates[n]),
      locked: [false, true, true],
      jpegHalo: true,
      lockAlpha: hc.lockAlpha
    });
    const fakeImg = { width: 473, height: 1024, naturalWidth: 473, naturalHeight: 1024, _buf: synth.buf };
    const doc = makeMockDocumentForBuffer(fakeImg);
    const localCtx = createBoxSandbox(doc);
    const prep = localCtx.PokemonBoxApp.buildOcrCompositeCanvas(fakeImg, { partsOnly: true });
    const g = prep.meta.ingSlotsGeom;

    assert(g && g.detected, `${hc.label}: badges must be detected`);
    assert(Math.abs(g.cy - synth.expectedCy) <= 2, `${hc.label}: JPEG halo drifted cy (${g.cy} vs ${synth.expectedCy})`);
    assert(Math.abs(g.r - synth.expectedR) <= 2, `${hc.label}: JPEG halo bloated r (${g.r} vs ${synth.expectedR})`);
    assert.strictEqual(prep.rgbSlots[0].hasLockBadge, false, `${hc.label}: Slot 1 must never be locked`);
    assert.strictEqual(prep.rgbSlots[1].hasLockBadge, true, `${hc.label}: Slot 2 must detect lock badge`);
    assert.strictEqual(prep.rgbSlots[2].hasLockBadge, true, `${hc.label}: Slot 3 must detect lock badge`);

    const parsed = localCtx.PokemonBoxApp.parsePokemonFromOcr(`[NAME]\nLv. ${hc.lvl} ${hc.pkm}\n`, prep.rgbSlots, pkmData, prep.meta);
    assert.deepStrictEqual([parsed.ing1, parsed.ing2, parsed.ing3], hc.exp, `${hc.label}: got ${parsed.ing1}/${parsed.ing2}/${parsed.ing3}`);
  }
});

test('10. Lv.50/60/65 truncation immunity, Egg vs Potato + [ING_QTY_2/3], and [CARRY_NUM]/[NATURE] isolation', () => {
  const lvCases = [
    ['[BIN_LV]\nLv. 5 O\n[NAME]\nLv. 5 雷丘\n', 50],
    ['[BIN_LV]\nLv. 6。\n[NAME]\nLv. 6 雷丘\n', 60],
    ['[BIN_LV]\nLv. 6 5\n[NAME]\nL.v. 6 5 雷丘\n', 65],
    ['[BIN_LV]\nLv. 5\n[NAME]\nLv. 50 雷丘\n', 50],
    ['[NAME]\nL.v. 65 雷丘\n[MAINSKILL]\n能量填充S Lv. 2\n', 65]
  ];
  for (const [txt, expLv] of lvCases) {
    const r = parseOcr(txt, null, pkmData);
    assert.strictEqual(r.level, expLv, `Level parse failed for "${txt.replace(/\n/g, ' ')}": got ${r.level}, expected ${expLv}`);
  }

  // [CARRY_NUM] and [NATURE] must not leak from [MAINSKILL]
  const scoped = parseOcr(
    '[BIN_LV]\nLv. 50\n[NAME]\nLv. 50 雷丘\n[CARRY_NUM]\n持有上限 39個\n[MAINSKILL]\n食材獲取S Lv. 6\n隨機獲得 11 個食材\n[NATURE]\n膽小\n',
    null, pkmData
  );
  assert.strictEqual(scoped.level, 50);
  assert.strictEqual(scoped.skillLevel, 6);
  assert.strictEqual(scoped.nature, '膽小');
  assert(scoped.ribbon >= 3, `Expected ribbon >= 3 from carry 39 (ignoring 11 in MAINSKILL), got ${scoped.ribbon}`);

  // Blissey Egg vs Potato with [ING_QTY_2] / [ING_QTY_3]
  const sEgg = synthesizeSlot(templates['特選蛋']);
  const sPot = synthesizeSlot(templates['窩心洋芋']);
  const sEggLocked = synthesizeSlot(templates['特選蛋'], { alphaLock: 0.42, addLockBadge: true });
  const sPotLocked = synthesizeSlot(templates['窩心洋芋'], { alphaLock: 0.42, addLockBadge: true });
  const rBliss1 = parseOcr('[BIN_LV]\nLv. 50\n[NAME]\nLv. 50 幸福蛋\n[ING_QTY_2]\nx4\n[ING_QTY_3]\nx7\n', [sEgg, sPot, sEggLocked], pkmData);
  assert.deepStrictEqual([rBliss1.ing1, rBliss1.ing2, rBliss1.ing3], ['特選蛋', '窩心洋芋', '特選蛋']);
  const rBliss2 = parseOcr('[BIN_LV]\nLv. 50\n[NAME]\nLv. 50 幸福蛋\n[ING_QTY_2]\nx5\n[ING_QTY_3]\nx6\n', [sEgg, sEgg, sPotLocked], pkmData);
  assert.deepStrictEqual([rBliss2.ing1, rBliss2.ing2, rBliss2.ing3], ['特選蛋', '特選蛋', '窩心洋芋']);
});

console.log(`\nOCR Ingredient Suite Summary: ${passed} Passed, ${failed} Failed (Total ${passed + failed})\n`);
if (failed > 0) process.exit(1);
