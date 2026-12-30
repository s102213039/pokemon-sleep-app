  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ─── 圖像預處理與多錨點 OCR 複合畫布建立 ─────────────────── */
  const GOLD_SKILLS = new Set(SUBSKILLS_DATA.filter(s => s.tier === 'gold').map(s => s.name));
  const BLUE_SKILLS = new Set(SUBSKILLS_DATA.filter(s => s.tier === 'blue').map(s => s.name));
  const WHITE_SKILLS = new Set(SUBSKILLS_DATA.filter(s => s.tier === 'white').map(s => s.name));

  const OCR_CONFUSION_MAP = [
    ['士王', '土王'],
    ['大和室英', '大竺葵'],
    ['大和室', '大竺葵'],
    ['和室英', '大竺葵'],
    ['大符英', '大竺葵'],
    ['!焰欽', '烈焰猴'],
    ['焰欽', '烈焰猴'],
    ['其拉克羅斯', '赫拉克羅斯'],
    ['其拉克', '赫拉克羅斯'],
    ['峽龍', '噴火龍'],
    ['峽', '噴'],
    ['!布土撥', '巴布土撥'],
    ['繞花', '妙蛙花'],
    ['箭傾', '水箭龜'],
    ['呆殼鄙', '呆殼獸'],
    ['殼鄙', '殼獸'],
    ['語14', '雷丘'],
    ['2大蝶', '巴大蝶'],
    ['虧龍', '快龍'],
    ['結萌蛇', '蝶結萌虻'],
    ['!炮猴', '投擲猴'],
    ['牙海猴', '帝牙海獅'],
    ['勃梭魯', '阿勃梭魯'],
    ['敗露菇', '敗露球菇'],
    ['哎呀菇', '哎呀球菇'],
    ['夢萝触', '夢夢蝕'],
    ['梦萝触', '夢夢蝕'],
    ['怪龍', '怪顎龍'],
    ['偏琴', '倫琴貓'],
    ['狂浪舞鸭', '狂歡浪舞鴨'],
    ['狂浪舞鴨', '狂歡浪舞鴨'],
    ['温和', '溫和'],
    ['顽皮', '頑皮'],
    ['温顺', '溫順'],
    ['内敛', '內斂'],
    ['认真', '認真'],
    ['冷静', '冷靜'],
    ['大胆', '大膽'],
    ['大瞻', '大膽'],
    ['悠间', '悠閒'],
    ['悠闲', '悠閒'],
    ['淘气', '淘氣'],
    ['乐天', '樂天'],
    ['马虎', '馬虎'],
    ['胆小', '膽小'],
    ['脍小', '膽小'],
    ['固执', '固執']
  ];

  function extractIngredientSlotFeatures(sCtx, w, h, cardTop, miniCardTop, miniCardBot) {
    const scanX0 = Math.max(0, Math.round(w * 0.38));
    const scanX1 = Math.min(w, Math.round(w * 0.96));
    const scanW = Math.max(1, scanX1 - scanX0);
    const scanY0 = Math.max(0, Math.min(miniCardTop, cardTop));
    const scanY1 = Math.min(h, Math.max(miniCardBot + Math.round(w * 0.45), cardTop + Math.round(w * 0.55)));
    const scanH = Math.max(1, scanY1 - scanY0);

    const bulk = sCtx.getImageData(scanX0, scanY0, scanW, scanH).data;
    const stride = scanW * 4;

    const s2x0 = Math.max(0, Math.round(w * 0.585) - scanX0);
    const s2x1 = Math.min(scanW, Math.round(w * 0.748) - scanX0);
    const s3x0 = Math.max(0, Math.round(w * 0.752) - scanX0);
    const s3x1 = Math.min(scanW, Math.round(w * 0.915) - scanX0);

    const isCreamAt = (r, g, b) => (
      r >= 226 && g >= 220 && b >= 170 && b <= 250 &&
      (r - b) >= 4 && (r - b) <= 68 && Math.abs(r - g) <= 18
    );
    const isGoldLockAt = (r, g, b) => (
      r > 135 && g > 85 && g < 205 && b < 115 && (r - b) > 55
    );

    const s2RowCnt = new Int32Array(scanH);
    const s3RowCnt = new Int32Array(scanH);
    const lockRowCnt = new Int32Array(scanH);
    const rowScore = new Float32Array(scanH);

    for (let y = 0; y < scanH; y++) {
      const ro = y * stride;
      let c2 = 0, c3 = 0, lg = 0;
      for (let x = s2x0; x < s2x1; x++) {
        const i = ro + (x << 2);
        const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
        if (isCreamAt(r, g, b)) c2++;
        else if (isGoldLockAt(r, g, b)) lg++;
      }
      for (let x = s3x0; x < s3x1; x++) {
        const i = ro + (x << 2);
        const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
        if (isCreamAt(r, g, b)) c3++;
        else if (isGoldLockAt(r, g, b)) lg++;
      }
      s2RowCnt[y] = c2;
      s3RowCnt[y] = c3;
      lockRowCnt[y] = lg;
      rowScore[y] = Math.min(c2, c3) * 2.0 + 0.25 * (c2 + c3);
    }

    const expD = Math.max(12, Math.round(w * 0.148));
    const lockRowThresh = Math.max(3, Math.floor(expD * 0.14));

    let bestTop = 0;
    let bestVal = 0;
    if (scanH >= expD) {
      let winSum = 0;
      for (let y = 0; y < expD; y++) winSum += rowScore[y];
      bestVal = winSum;
      for (let y = expD; y < scanH; y++) {
        winSum += rowScore[y] - rowScore[y - expD];
        if (winSum > bestVal) {
          bestVal = winSum;
          bestTop = y - expD + 1;
        }
      }
    }

    let rEst = Math.max(6, Math.round(w * 0.074));
    let cy = miniCardBot + Math.round(w * 0.068);
    let cx1 = Math.round(w * 0.495);
    let cx2 = Math.round(w * 0.659);
    let cx3 = Math.round(w * 0.824);
    let detected = false;

    const minCreamThresh = expD * Math.max(3.0, w * 0.015);
    if (bestVal > minCreamThresh) {
      detected = true;
      // Locate any gold lock-badge barrier strictly at/above the top rim of bestTop (never inside warm/brown icon bodies)
      const barrierStart = Math.max(0, bestTop - Math.round(expD * 0.45));
      const barrierEnd = Math.min(scanH, bestTop + Math.round(expD * 0.08));
      let lockBarrierY = -1;
      for (let y = barrierStart; y < barrierEnd; y++) {
        if (lockRowCnt[y] >= lockRowThresh) lockBarrierY = y;
      }

      const ry0 = lockBarrierY !== -1
        ? Math.min(scanH - 1, lockBarrierY + 1)
        : Math.max(0, bestTop - Math.round(expD * 0.12));
      const ry1 = Math.min(scanH, bestTop + Math.round(expD * 1.18));
      const minRowHit = Math.max(2, Math.floor(expD * 0.08));
      let firstRow = -1, lastRow = -1, hitRows = 0;
      for (let y = ry0; y < ry1; y++) {
        if (s2RowCnt[y] >= minRowHit && s3RowCnt[y] >= minRowHit) {
          if (firstRow === -1) firstRow = y;
          lastRow = y;
          hitRows++;
        }
      }

      const hasVertBand = firstRow !== -1 && hitRows >= Math.floor(expD * 0.45);
      let yTop = hasVertBand ? (scanY0 + firstRow) : (scanY0 + bestTop);
      let yBot = hasVertBand ? (scanY0 + lastRow) : (scanY0 + bestTop + expD);
      cy = Math.round((yTop + yBot) * 0.5);
      rEst = Math.min(Math.round(w * 0.079), Math.max(Math.round(w * 0.066), Math.round(expD * 0.5)));

      const bandY0 = Math.max(0, cy - Math.round(rEst * 0.70) - scanY0);
      const bandY1 = Math.min(scanH, cy + Math.round(rEst * 0.35) - scanY0);
      const minColHit = Math.max(2, Math.floor((bandY1 - bandY0) * 0.22));
      const refineCx = (zx0, zx1, fallbackCx) => {
        let fCol = -1, lCol = -1, colHits = 0;
        for (let x = zx0; x < zx1; x++) {
          let cnt = 0;
          for (let y = bandY0; y < bandY1; y++) {
            const i = y * stride + (x << 2);
            if (isCreamAt(bulk[i], bulk[i + 1], bulk[i + 2])) cnt++;
          }
          if (cnt >= minColHit) {
            if (fCol === -1) fCol = x;
            lCol = x;
            colHits++;
          }
        }
        return (fCol !== -1 && colHits >= Math.floor(rEst * 1.1))
          ? { cx: scanX0 + Math.round((fCol + lCol) * 0.5), width: lCol - fCol + 1 }
          : { cx: fallbackCx, width: 0 };
      };

      const r2 = refineCx(s2x0, s2x1, cx2);
      const r3 = refineCx(s3x0, s3x1, cx3);
      cx2 = r2.cx;
      cx3 = r3.cx;
      const validWidths = [r2.width, r3.width].filter(v => v >= Math.round(w * 0.125) && v <= Math.round(w * 0.165));
      const horizD = validWidths.length > 0 ? Math.round(validWidths.reduce((a, b) => a + b, 0) / validWidths.length) : expD;
      const refD = Math.round(0.5 * horizD + 0.5 * expD);

      if (hasVertBand) {
        const vertD = yBot - yTop;
        if (vertD > refD * 1.05) {
          yTop = yBot - refD;
        }
        cy = Math.round((yTop + yBot) * 0.5);
        rEst = Math.min(Math.round(w * 0.079), Math.max(Math.round(w * 0.066), Math.round((yBot - yTop) * 0.5)));
      }

      const step = cx3 - cx2;
      if (step >= Math.round(w * 0.13) && step <= Math.round(w * 0.21)) {
        cx1 = cx2 - step;
      } else {
        const s1x0 = Math.max(0, Math.round(w * 0.415) - scanX0);
        const s1x1 = Math.min(scanW, Math.round(w * 0.580) - scanX0);
        cx1 = refineCx(s1x0, s1x1, cx1).cx;
      }
    }

    const cxs = [cx1, cx2, cx3];
    const medianOf = (arr, fallback) => {
      if (!arr.length) return fallback;
      arr.sort((a, b) => a - b);
      return arr[arr.length >> 1];
    };

    const slots = cxs.map((cx, slotIdx) => {
      // 1. Local cream background estimate from circular ring (excluding bottom-right xN badge & top lock area)
      const bgRs = [], bgGs = [], bgBs = [];
      const rx0 = Math.max(scanX0, Math.floor(cx - rEst));
      const rx1 = Math.min(scanX1, Math.ceil(cx + rEst));
      const ry0 = Math.max(scanY0, Math.floor(cy - rEst));
      const ry1 = Math.min(scanY1, Math.ceil(cy + rEst));
      for (let y = ry0; y < ry1; y++) {
        const dy = (y - cy) / rEst;
        if (dy <= -0.78) continue;
        const ro = (y - scanY0) * stride;
        for (let x = rx0; x < rx1; x++) {
          const dx = (x - cx) / rEst;
          if (dx > 0.25 && dy > 0.25) continue;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 0.52 || dist2 > 0.89) continue;
          const i = ro + ((x - scanX0) << 2);
          const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
          if (r >= 226 && g >= 220 && b >= 170 && b <= 250 && (r - b) >= 4) {
            bgRs.push(r); bgGs.push(g); bgBs.push(b);
          }
        }
      }
      const bg = bgRs.length >= 6
        ? [medianOf(bgRs, 254), medianOf(bgGs, 252), medianOf(bgBs, 229)]
        : [254, 252, 229];

      // 2. Detect golden/brown [padlock] Lv.30/60 badge above the circle (Slot 1 is never locked in game)
      let hasLockBadge = false;
      if (slotIdx > 0) {
        const ly0 = Math.max(scanY0, Math.floor(cy - rEst * 1.48));
        const ly1 = Math.min(scanY1, Math.ceil(cy - rEst * 0.82));
        const lx0 = Math.max(scanX0, Math.floor(cx - rEst * 0.90));
        const lx1 = Math.min(scanX1, Math.ceil(cx + rEst * 0.90));
        let lockGoldPx = 0, lockTotalPx = 0;
        for (let y = ly0; y < ly1; y++) {
          const ro = (y - scanY0) * stride;
          for (let x = lx0; x < lx1; x++) {
            const i = ro + ((x - scanX0) << 2);
            lockTotalPx++;
            if (isGoldLockAt(bulk[i], bulk[i + 1], bulk[i + 2])) lockGoldPx++;
          }
        }
        hasLockBadge = lockTotalPx > 0 && (lockGoldPx / lockTotalPx) > 0.025;
      }

      // 3. Extract 10x10 area-averaged RGB grid covering +/- 0.975r (central 8x8 covers +/- 0.78r)
      const hs = rEst * 0.975;
      const grid10 = new Array(300);
      for (let gy = 0; gy < 10; gy++) {
        const gy0 = Math.max(scanY0, Math.min(scanY1 - 1, Math.round(cy - hs + (gy / 10) * 2 * hs)));
        const gy1 = Math.max(gy0 + 1, Math.min(scanY1, Math.round(cy - hs + ((gy + 1) / 10) * 2 * hs)));
        for (let gx = 0; gx < 10; gx++) {
          const gx0 = Math.max(scanX0, Math.min(scanX1 - 1, Math.round(cx - hs + (gx / 10) * 2 * hs)));
          const gx1 = Math.max(gx0 + 1, Math.min(scanX1, Math.round(cx - hs + ((gx + 1) / 10) * 2 * hs)));
          let sR = 0, sG = 0, sB = 0, cnt = 0;
          for (let y = gy0; y < gy1; y++) {
            const ro = (y - scanY0) * stride;
            for (let x = gx0; x < gx1; x++) {
              const i = ro + ((x - scanX0) << 2);
              sR += bulk[i]; sG += bulk[i + 1]; sB += bulk[i + 2]; cnt++;
            }
          }
          const idx3 = (gy * 10 + gx) * 3;
          grid10[idx3] = cnt > 0 ? Math.round(sR / cnt) : bg[0];
          grid10[idx3 + 1] = cnt > 0 ? Math.round(sG / cnt) : bg[1];
          grid10[idx3 + 2] = cnt > 0 ? Math.round(sB / cnt) : bg[2];
        }
      }

      // 4. Detect top-row miniCard occlusion on Slot 1 & compute legacy mean RGB
      let occludedRows = 0;
      if (slotIdx === 0) {
        const iconTop = cy - rEst * 0.78;
        const rowH = (rEst * 1.56) / 8;
        for (let rIdx = 0; rIdx < 6; rIdx++) {
          const rowMidY = iconTop + (rIdx + 0.5) * rowH;
          if (rowMidY <= miniCardBot + Math.round(rEst * 0.08)) {
            occludedRows = rIdx + 1;
            continue;
          }
          const y0 = Math.max(scanY0, Math.round(iconTop + rIdx * rowH));
          const y1 = Math.min(scanY1, Math.max(y0 + 1, Math.round(iconTop + (rIdx + 1) * rowH)));
          const x0 = Math.max(scanX0, Math.round(cx - rEst * 0.70));
          const x1 = Math.min(scanX1, Math.round(cx + rEst * 0.70));
          let occPx = 0, totPx = 0;
          for (let y = y0; y < y1; y++) {
            const ro = (y - scanY0) * stride;
            for (let x = x0; x < x1; x++) {
              const i = ro + ((x - scanX0) << 2);
              const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
              totPx++;
              if ((r > 250 && g > 250 && b > 250) || (r > 210 && g < 150 && b < 130 && (r - b) > 65)) occPx++;
            }
          }
          if (totPx > 0 && (occPx / totPx) > 0.55) occludedRows = rIdx + 1;
          else break;
        }
      }

      let sumR = 0, sumG = 0, sumB = 0, fgCnt = 0;
      const ir = rEst * 0.78;
      const fx0 = Math.max(scanX0, Math.floor(cx - ir));
      const fx1 = Math.min(scanX1, Math.ceil(cx + ir));
      const fy0 = Math.max(scanY0, Math.floor(cy - ir));
      const fy1 = Math.min(scanY1, Math.ceil(cy + ir));
      for (let y = fy0; y < fy1; y++) {
        const dy = (y - cy) / rEst;
        const ro = (y - scanY0) * stride;
        for (let x = fx0; x < fx1; x++) {
          const dx = (x - cx) / rEst;
          if (dx * dx + dy * dy > 0.61) continue;
          const i = ro + ((x - scanX0) << 2);
          const r = bulk[i], g = bulk[i + 1], b = bulk[i + 2];
          const dBg = Math.abs(r - bg[0]) + Math.abs(g - bg[1]) + Math.abs(b - bg[2]);
          const dW = Math.abs(r - 255) + Math.abs(g - 255) + Math.abs(b - 255);
          if (dBg > 28 && dW > 24) {
            sumR += r; sumG += g; sumB += b; fgCnt++;
          }
        }
      }

      return {
        r: fgCnt > 0 ? sumR / fgCnt : 200,
        g: fgCnt > 0 ? sumG / fgCnt : 200,
        b: fgCnt > 0 ? sumB / fgCnt : 200,
        bg,
        grid10,
        hasLockBadge,
        occludedRows
      };
    });

    return {
      slots,
      geom: { cy, r: rEst, cxs, detected }
    };
  }

  function buildOcrCompositeCanvas(img, options) {
    const w = img.naturalWidth || img.width || 591;
    const h = img.naturalHeight || img.height || 1280;
    const partsOnly = !!(options && options.partsOnly);
    const keepParts = !!(options && (options.keepParts || options.partsOnly));

    // 1. 採樣食材像素色彩 (Slot 1, Slot 2, Slot 3)
    let rgbSlots = [
      { r: 240, g: 200, b: 140 },
      { r: 180, g: 105, b: 48 },
      { r: 250, g: 220, b: 160 }
    ];
    let meta = {
      slotTiers: ['white', 'white', 'white', 'white', 'white'],
      cardBotY: Math.round(h * 0.5234)
    };

    if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
      return { compositeCanvas: null, rgbSlots, meta };
    }

    let sampleCanvas = null;
    let sCtx = null;
    try {
      sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = w;
      sampleCanvas.height = h;
      sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true }) || sampleCanvas.getContext('2d');
      sCtx.drawImage(img, 0, 0, w, h);

      // 動態偵測白色卡片頂部邊界 (cardTop) - 單次批次讀取像素區塊取代逐列 getImageData
      let cardTop = Math.round(h * 0.05);
      try {
        const topScanStartY = Math.round(h * 0.02);
        const topScanEndY = Math.round(h * 0.16);
        const topScanH = Math.max(1, topScanEndY - topScanStartY);
        const topScanX = Math.round(w * 0.3);
        const topScanW = Math.max(1, Math.round(w * 0.4));
        const topBulkData = sCtx.getImageData(topScanX, topScanStartY, topScanW, topScanH).data;
        const topRowStride = topScanW * 4;
        for (let row = 0; row < topScanH; row++) {
          const rowOffset = row * topRowStride;
          const rowEnd = Math.min(rowOffset + topRowStride, topBulkData.length);
          if (rowEnd <= rowOffset) break;
          let whiteCount = 0;
          const total = (rowEnd - rowOffset) >> 2;
          for (let i = rowOffset; i < rowEnd; i += 4) {
            if (topBulkData[i] > 230 && topBulkData[i + 1] > 230 && topBulkData[i + 2] > 220) whiteCount++;
          }
          if (total > 0 && whiteCount / total > 0.70) {
            cardTop = topScanStartY + row;
            break;
          }
        }
      } catch (e) {}
      meta.cardTop = cardTop;

      // 動態偵測左側珊瑚紅懸浮資訊卡 (SP + Lv. XX 名稱) 的精準上下邊界
      let miniCardTop = cardTop + Math.round(h * (44 / 1024));
      let miniCardBot = miniCardTop + Math.round(h * (74 / 1024));
      try {
        const cScanW = Math.max(4, Math.round(w * 0.04));
        const cScanH = Math.max(1, Math.min(h, Math.round(h * 0.30)));
        const cData = sCtx.getImageData(0, 0, cScanW, cScanH).data;
        const cStride = cScanW * 4;
        let firstY = -1;
        let lastY = -1;
        for (let row = 0; row < cScanH; row++) {
          const ro = row * cStride;
          let coralCnt = 0;
          for (let i = ro; i < ro + cStride; i += 4) {
            const r = cData[i], g = cData[i + 1], b = cData[i + 2];
            if (r > 200 && g < 145 && b < 125 && (r - b) > 75) coralCnt++;
          }
          if (coralCnt >= Math.max(2, Math.floor(cScanW * 0.2))) {
            if (firstY === -1) firstY = row;
            lastY = row;
          }
        }
        if (firstY !== -1 && lastY - firstY >= Math.round(h * 0.04)) {
          miniCardTop = firstY;
          miniCardBot = lastY;
        }
      } catch (e) {}
      meta.miniCardTop = miniCardTop;
      meta.miniCardBot = miniCardBot;

      // 動態定位 3 個圓形奶油底食材槽 (單次批次讀取像素區塊，相容 20:9 / 狀態列 / 捲動遮擋與鎖定槽)
      try {
        const ingRes = extractIngredientSlotFeatures(sCtx, w, h, cardTop, miniCardTop, miniCardBot);
        if (ingRes && Array.isArray(ingRes.slots) && ingRes.slots.length === 3) {
          rgbSlots = ingRes.slots;
          meta.ingSlotsGeom = ingRes.geom;
        }
      } catch (e) {}

      // 動態黃色邊界偵測 (放寬掃描區間至 0.42h..0.65h，相容 16:9 / 20:9 / 21:9 與微捲動截圖)
      const scanStartY = Math.round(h * 0.42);
      const scanEndY = Math.round(h * 0.65);
      const scanH = Math.max(1, scanEndY - scanStartY);
      const scanStartX = Math.round(w * 0.34);
      const scanEndX = Math.round(w * 0.51);
      const scanW = Math.max(1, scanEndX - scanStartX);

      const botBulkData = sCtx.getImageData(scanStartX, scanStartY, scanW, scanH).data;
      const botRowStride = scanW * 4;
      for (let row = 0; row < scanH; row++) {
        const rowOffset = row * botRowStride;
        const rowEnd = Math.min(rowOffset + botRowStride, botBulkData.length);
        if (rowEnd <= rowOffset) break;
        let yellowCount = 0;
        const total = (rowEnd - rowOffset) >> 2;
        for (let i = rowOffset; i < rowEnd; i += 4) {
          const r = botBulkData[i], g = botBulkData[i + 1], b = botBulkData[i + 2];
          if (r > 180 && g > 130 && g < 220 && b < 120 && (r - b > 70)) {
            yellowCount++;
          }
        }
        if (total > 0 && yellowCount / total > 0.50) {
          meta.cardBotY = scanStartY + row;
          break;
        }
      }
    } catch (e) {}

    // 副技能按鈕座標計算 (依遊戲寬度 w/591 等比縮放，消除 16:9 / 20:9 / 21:9 垂直偏移)
    const u = w / 591;
    const cardBotY = meta.cardBotY;
    const r1_y = cardBotY + Math.round(36 * u);
    const r2_y = cardBotY + Math.round(131 * u);
    const r3_y = cardBotY + Math.round(226 * u);
    const btn_h = Math.round(60 * u);
    const btn_w = Math.round(240 * u);
    const col1_x = Math.round(40 * u);
    const col2_x = Math.round(310 * u);

    const slotCoords = [
      { x: col1_x, y: r1_y, w: btn_w, h: btn_h },
      { x: col2_x, y: r1_y, w: btn_w, h: btn_h },
      { x: col1_x, y: r2_y, w: btn_w, h: btn_h },
      { x: col2_x, y: r2_y, w: btn_w, h: btn_h },
      { x: col1_x, y: r3_y, w: btn_w, h: btn_h }
    ];

    // 色階分區與按鈕階層辨別 (金色、藍色、白色)
    const slotTiers = [];
    if (sCtx) {
      for (const slot of slotCoords) {
        try {
          const sampleY0 = slot.y + Math.round(slot.h * 0.55);
          const sampleH = Math.round(slot.h * 0.30);
          const sampleX0 = slot.x + Math.round(slot.w * 0.10);
          const sampleW = Math.round(slot.w * 0.80);
          const patch = sCtx.getImageData(sampleX0, sampleY0, sampleW, sampleH).data;

          let sumR = 0, sumG = 0, sumB = 0, bgCount = 0;
          for (let i = 0; i < patch.length; i += 4) {
            const r = patch[i], g = patch[i + 1], b = patch[i + 2];
            const gray = r * 0.299 + g * 0.587 + b * 0.114;
            if (gray > 130) {
              sumR += r; sumG += g; sumB += b; bgCount++;
            }
          }
          if (bgCount > 0) {
            const meanR = sumR / bgCount;
            const meanB = sumB / bgCount;
            if (meanR - meanB > 22) slotTiers.push('gold');
            else if (meanB - meanR > 5) slotTiers.push('blue');
            else slotTiers.push('white');
          } else {
            slotTiers.push('white');
          }
        } catch (e) {
          slotTiers.push('white');
        }
      }
      meta.slotTiers = slotTiers;
    }

    function cropAndEnhance(sx, sy, sw, sh, scale = 2.5, mode = 'binarize', threshold = 135) {
      const pad = 16;
      const c = document.createElement('canvas');
      const dw = Math.max(10, Math.round(sw * scale));
      const dh = Math.max(10, Math.round(sh * scale));
      c.width = dw + pad * 2;
      c.height = dh + pad * 2;
      const ctx = c.getContext('2d', { willReadFrequently: true }) || c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, pad, pad, dw, dh);

      try {
        const imgData = ctx.getImageData(pad, pad, dw, dh);
        const d = imgData.data;

        if (mode === 'red_channel') {
          for (let i = 0; i < d.length; i += 4) {
            const v = d[i] < 180 ? 0 : 255;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        } else if (mode === 'blue_channel') {
          for (let i = 0; i < d.length; i += 4) {
            const v = d[i + 2] < 150 ? 0 : 255;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        } else if (mode === 'binarize') {
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const v = gray < threshold ? 0 : 255;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        } else if (mode === 'red_stretch') {
          // 以紅色通道拉伸：綠色 Lv. XX 與深色寶可夢名稱在紅通道皆呈深黑，而珊瑚紅卡片邊框 (R≈235) 自動融入純白背景
          const lo = Array.isArray(threshold) ? threshold[0] : 92;
          const hi = Array.isArray(threshold) ? threshold[1] : 234;
          const span = Math.max(1, hi - lo);
          for (let i = 0; i < d.length; i += 4) {
            const cVal = Math.min(255, Math.max(0, Math.round(((d[i] - lo) / span) * 255)));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        } else if (mode === 'auto_stretch' || mode === 'nature_pill') {
          const hist = new Int32Array(256);
          const totalPx = d.length >> 2;
          const eraseGreen = mode === 'nature_pill';
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            if (eraseGreen && g > r + 18 && g > b + 12) {
              d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
              hist[255]++;
            } else {
              const gray = Math.min(255, Math.max(0, Math.round(r * 0.299 + g * 0.587 + b * 0.114)));
              hist[gray]++;
            }
          }
          const targetP1 = Math.max(1, Math.floor(totalPx * 0.01));
          const targetP85 = Math.max(1, Math.floor(totalPx * 0.85));
          let acc = 0, p1 = 80, p85 = 240, gotP1 = false;
          for (let v = 0; v < 256; v++) {
            acc += hist[v];
            if (!gotP1 && acc >= targetP1) { p1 = v; gotP1 = true; }
            if (acc >= targetP85) { p85 = v; break; }
          }
          let lo = 85, hi = 235;
          if (p85 - p1 >= 22) {
            lo = Math.max(0, p1 - 4);
            hi = Math.min(255, p85 - Math.max(8, Math.round((p85 - p1) * 0.14)));
          }
          const span = Math.max(1, hi - lo);
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const cVal = Math.min(255, Math.max(0, Math.round(((gray - lo) / span) * 255)));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        } else if (mode === 'stretch') {
          const lo = Array.isArray(threshold) ? threshold[0] : 100;
          const hi = Array.isArray(threshold) ? threshold[1] : 240;
          const span = Math.max(1, hi - lo);
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const cVal = Math.min(255, Math.max(0, Math.round(((gray - lo) / span) * 255)));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        } else if (mode === 'contrast') {
          const factor = 2.5;
          for (let i = 0; i < d.length; i += 4) {
            const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            const cVal = Math.min(255, Math.max(0, factor * (gray - 128) + 128));
            d[i] = cVal; d[i + 1] = cVal; d[i + 2] = cVal;
          }
        }
        ctx.putImageData(imgData, pad, pad);
      } catch (e) {}

      return c;
    }

    // 依目標像素高度動態正規化縮放倍率，確保 473px 壓縮圖與 1440px 高解析截圖輸出一致字高
    function scaleForTargetH(sh, targetH, minScale = 0.8, maxScale = 3.0) {
      return Math.min(maxScale, Math.max(minScale, targetH / Math.max(1, sh)));
    }

    // 副技能裁切：精準取文字中段並以動態色階拉伸自動適配金／藍／白與鎖定淺灰字
    function cropSubskillSlotSafe(slot, tier) {
      const sx = slot.x + Math.round(slot.w * 0.08);
      const sy = slot.y + Math.round(slot.h * 0.22);
      const sw = Math.round(slot.w * 0.84);
      const sh = Math.round(slot.h * 0.58);
      return cropAndEnhance(sx, sy, sw, sh, scaleForTargetH(sh, 74, 0.9, 2.8), 'auto_stretch');
    }

    // 各個錨點視圖切片 (以珊瑚紅資訊卡 miniCardTop/Bot 與 cardBotY 為精準定位)
    const miniTop = meta.miniCardTop != null ? meta.miniCardTop : Math.round(h * 0.062);
    const miniBot = meta.miniCardBot != null ? meta.miniCardBot : Math.round(h * 0.135);
    const miniH = Math.max(30, miniBot - miniTop);
    const nameY = miniTop + Math.round(miniH * 0.45);
    const nameH = Math.max(20, Math.round(miniH * 0.52));

    // 獨立綠色 Lv. XX 切片 (專供 eng 數字白名單 PSM 7 辨識，徹底杜絕 Lv. 50/60 被截斷為 Lv. 5/6)
    const binLv = cropAndEnhance(Math.round(w * 0.192), nameY, Math.round(w * 0.165), nameH, scaleForTargetH(nameH, 96, 1.0, 3.0), 'red_stretch', [85, 226]);
    // 完整「Lv. XX 寶可夢名稱」整列 (供名稱辨識與雙重等級交叉驗證)
    const binNameLv = cropAndEnhance(Math.round(w * 0.195), nameY, Math.round(w * 0.43), nameH, scaleForTargetH(nameH, 82, 0.85, 2.6), 'red_stretch', [92, 234]);
    const carryH = Math.round(147 * u);
    const carryNum = cropAndEnhance(Math.round(w * 0.35), miniBot + Math.round(122 * u), Math.round(w * 0.35), carryH, scaleForTargetH(carryH, 210, 0.9, 2.2), 'stretch', [90, 235]);
    // 主技能區域精準貼齊 cardBotY 上方黃框內容區，避開持有上限與左側圓示
    const msH = Math.round(186 * u);
    const msY = Math.max(0, cardBotY - msH);
    const msX = Math.round(w * 0.18);
    const msW = Math.round(w * 0.78);
    const mainSkill = cropAndEnhance(msX, msY, msW, msH, scaleForTargetH(msH, 240, 0.85, 2.0), 'stretch', [85, 235]);

    // 食材 Slot 2 / Slot 3 右下角 xN 數量角標切片 (接通 [ING_QTY_2/3] 輔助區分相近色食材)
    const ingQtyParts = [];
    if (meta.ingSlotsGeom && meta.ingSlotsGeom.detected) {
      const { cy: iCy, r: iR, cxs: iCxs } = meta.ingSlotsGeom;
      for (const sIdx of [1, 2]) {
        const qx = Math.max(0, Math.round(iCxs[sIdx] + iR * 0.05));
        const qy = Math.max(0, Math.round(iCy + iR * 0.28));
        const qw = Math.min(w - qx, Math.max(12, Math.round(iR * 0.98)));
        const qh = Math.min(h - qy, Math.max(12, Math.round(iR * 0.74)));
        ingQtyParts.push({
          name: `ING_QTY_${sIdx + 1}`,
          canvas: cropAndEnhance(qx, qy, qw, qh, scaleForTargetH(qh, 64, 1.0, 3.0), 'auto_stretch'),
          psm: '7', digitsOnly: true, whitelist: '0123456789xX×'
        });
      }
    }

    const slotCanvases = slotCoords.map((coord, idx) => {
      const tier = meta.slotTiers[idx] || 'white';
      return { name: `SLOT${idx + 1}:${tier}`, canvas: cropSubskillSlotSafe(coord, tier), psm: '7' };
    });

    // 性格膠囊左半與右半 (以寬度 u 等比定位，消除 16:9 / 20:9 / 21:9 偏移)
    const natNameY = cardBotY + Math.round(425 * u);
    const natNameH = Math.round(78 * u);
    const safeNatNameY = Math.min(h - natNameH - 4, Math.max(0, natNameY));
    const natureName = cropAndEnhance(Math.round(w * 0.09), safeNatNameY, Math.round(w * 0.36), natNameH, scaleForTargetH(natNameH, 125, 0.9, 2.6), 'nature_pill');

    const natDescY = cardBotY + Math.round(410 * u);
    const natDescH = Math.round(112 * u);
    const safeNatDescY = Math.min(h - natDescH - 4, Math.max(0, natDescY));
    const natureDesc = cropAndEnhance(Math.round(w * 0.48), safeNatDescY, Math.round(w * 0.48), natDescH, scaleForTargetH(natDescH, 165, 0.85, 2.2), 'stretch', [85, 235]);

    const parts = [
      { name: 'BIN_LV', canvas: binLv, psm: '7', digitsOnly: true, whitelist: '0123456789Lv.' },
      { name: 'NAME', canvas: binNameLv, psm: '7' },
      ...ingQtyParts,
      { name: 'CARRY_NUM', canvas: carryNum, psm: '6' },
      { name: 'MAINSKILL', canvas: mainSkill, psm: '6' },
      ...slotCanvases,
      { name: 'NATURE', canvas: natureName, psm: '7' },
      { name: 'NATURE_DESC', canvas: natureDesc, psm: '6' }
    ].filter(p => !!p.canvas);

    if (sampleCanvas) {
      sampleCanvas.width = 0;
      sampleCanvas.height = 0;
    }

    if (partsOnly) {
      return { compositeCanvas: null, parts, rgbSlots, meta };
    }

    const padding = 18;
    const headerHeight = 20;
    const totalH = parts.reduce((acc, p) => acc + p.canvas.height + headerHeight + padding, padding);
    const maxW = Math.max(...parts.map(p => p.canvas.width), 500);

    const compCanvas = document.createElement('canvas');
    compCanvas.width = maxW + 40;
    compCanvas.height = totalH;
    const compCtx = compCanvas.getContext('2d');
    compCtx.fillStyle = '#ffffff';
    compCtx.fillRect(0, 0, compCanvas.width, compCanvas.height);
    compCtx.font = 'bold 16px monospace';
    compCtx.fillStyle = '#000000';

    let curY = padding;
    for (const part of parts) {
      compCtx.fillText(`[${part.name}]`, 20, curY + 16);
      curY += headerHeight;
      compCtx.drawImage(part.canvas, 20, curY);
      curY += part.canvas.height + padding;
      if (!keepParts) {
        part.canvas.width = 0;
        part.canvas.height = 0;
      }
    }

    return keepParts
      ? { compositeCanvas: compCanvas, parts, rgbSlots, meta }
      : { compositeCanvas: compCanvas, rgbSlots, meta };
  }

  /* ─── 依據持有上限反推睡飽飽獎章 (Carry to Good-Night Ribbon Deduction) ─── */
  function deduceRibbonFromCarry(pkm, currentLvl, subskillsList, carryVal) {
    if (!pkm || carryVal == null || isNaN(carryVal)) return 0;
    const baseCarry = parseInt(pkm.carry, 10) || 20;

    // 副技能解鎖等級門檻：Lv.10, Lv.25, Lv.50, Lv.70, Lv.80
    const unlockThresholds = [10, 25, 50, 70, 80];
    let subskillCarryBonus = 0;
    const actualLvl = parseInt(currentLvl, 10) || 1;

    for (let i = 0; i < (subskillsList || []).length; i++) {
      const reqLvl = unlockThresholds[i] || 80;
      if (actualLvl >= reqLvl) {
        const skName = subskillsList[i];
        if (skName === '持有上限提升S') subskillCarryBonus += 6;
        else if (skName === '持有上限提升M') subskillCarryBonus += 12;
        else if (skName === '持有上限提升L') subskillCarryBonus += 18;
      }
    }

    const diff = carryVal - baseCarry - subskillCarryBonus;
    if (diff >= 8) return 4;
    if (diff >= 6) return 3;
    if (diff >= 3) return 2;
    if (diff >= 1) return 1;
    return 0;
  }

  /* ─── 多錨點智能 OCR 解析核心 ─────────────────────────────── */
  function normalizeOcrText(txt) {
    if (!txt) return '';
    let str = txt
      .replace(/\s+/g, '')
      .replace(/[（(]/g, '(')
      .replace(/[）)]/g, ')')
      .replace(/提昇/g, '提升')
      .replace(/機傘/g, '機率')
      .replace(/革忙/g, '幫忙')
      .replace(/事忙/g, '幫忙')
      .replace(/紫忙/g, '幫忙')
      .replace(/类动/g, '獎勵')
      .replace(/奖励/g, '獎勵')
      .replace(/树果/g, '樹果')
      .replace(/数量/g, '數量')
      .replace(/等级/g, '等級')
      .replace(/[5$]/g, 'S')
      .replace(/知$/g, 'M')
      .replace(/W$/g, 'M');

    for (const [bad, good] of OCR_CONFUSION_MAP) {
      if (str.includes(bad)) {
        str = str.replaceAll(bad, good);
      }
    }
    return str;
  }

  function matchSubskillTextWithTier(clean, tier) {
    const candidates = tier === 'gold' ? GOLD_SKILLS : (tier === 'blue' ? BLUE_SKILLS : (tier === 'white' ? WHITE_SKILLS : null));
    const pool = candidates ? Array.from(candidates) : SUBSKILLS_DATA.map(s => s.name);

    for (const sk of pool) {
      if (clean.includes(sk)) return sk;
    }

    let bestSk = null;
    let bestScore = -1;
    for (const sk of pool) {
      let score = 0;
      if (clean.includes('樹果') && sk.includes('樹果')) score += 50;
      if (clean.includes('幫手') && sk.includes('幫手')) score += 50;
      if (clean.includes('睡眠') && sk.includes('睡眠')) score += 50;
      if (clean.includes('活力') && sk.includes('活力')) score += 50;
      if ((clean.includes('夢之') || clean.includes('碎片')) && sk.includes('夢之碎片')) score += 60;
      if (clean.includes('研究') && sk.includes('研究')) score += 50;
      if (clean.includes('技能等級') && sk.includes('技能等級')) score += 50;
      if (clean.includes('幫忙速度') && sk.includes('幫忙速度')) score += 50;
      if (clean.includes('食材機率') && sk.includes('食材機率')) score += 50;
      if (clean.includes('技能機率') && sk.includes('技能機率')) score += 50;
      if (clean.includes('持有上限') && sk.includes('持有上限')) score += 50;

      let common = 0;
      for (const c of sk) {
        if (clean.includes(c)) common++;
      }
      score += common * 10;
      if (score > bestScore) {
        bestScore = score;
        bestSk = sk;
      }
    }
    return bestScore >= 20 ? bestSk : pool[0];
  }

  const _ING_CREAM_BG = [254, 252, 229];
  const _ING_TEMPLATES_B64 = {
    '一口堅果': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl8N7A6s6n/vzl/vzl/vzl/vzl9uzT6Mqi57t66adG5sWa7dSw/vzl/vzl4aRw6I8755k32pRI/M955bBx/vzl/vzl26B343Qm5Z1O/M1z5pg77dSy/vzl/vzl9uvSz4NW56FH8KI65LuO/vzl/vzl/vzl/vzl/vzl8ODE7Ne5/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '品鮮蘑菇': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/fvk17yeyIley39a1a+S/vzl/vzl/vzl1LiauVYOyF8Py18XzVgr2Luh/vzl/vzl49G3olESqFACulUPvVcPvH9U/vzl/vzl/vzl1Lib4axusmQlpU0FtXlT/vzl/vzl/vzl1bKL7sKCzK6T0LKU8ObO/vzl/vzl/vzl2L2ezpNb4c+1/vzl/vzl/vzl/vzl/vzl/vzl+fTc/vzl/vzl/vzl/vzl',
    '哞哞鮮奶': '/vzl/vzl/frj5NO649O6/Pri/vzl/vzl/vzl/vzl2MGnjX+lhHKZ0bqk/vzl/vzl/vzl/vzl0rif28/IxMDKy7CX/vzl/vzl/vzl/vzl1Lyo///v///v1r2Y/vzl/vzl/vzl/vzls5+i69HQ7NHQtaCZ/vzl/vzl/vzl/vzlvqil6NHS6dDRwKqZ/vzl/vzl/vzl/vzlzK6X+/jg+/faza+M/vzl/vzl/vzl/vzl9/La2sSr2sSr+PPc/vzl/vzl',
    '好眠番茄': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl59jAyKmLtZJy5da9/vzl/vzl/vzl4MSsz1A9fG0ucHcuxlE42rSd/vzl/vzl1XFf/VJM3Ek91kw8/U5J0lVF/vzl/vzl1m9Y/1RJ/0tG/1dM/1VKz0o5/frj/vzl1aiQ7kU9+1lK+ktD70M8zYx1/vzl/vzl/vzl2LScz3Jhz21c1KeQ/Pni/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '嫩亮酪梨': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl8OXKysOT7eDE9uzT/vzl/vzl/vzl/PnhcIwvbIEbn6wr1LJw/vzl/vzl/vzl9+3Vp5A2yukyyewusL44/vzl/vzl/vzl/vzlt8JDy/BEsOErnbQz/vzl/vzl/vzl/vzlp7BYmNAyntRCtLZu/vzl/vzl/vzl/vzl+PHZycOMx8GI+vTc/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '放鬆可可': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl+PLb1LCMz5ptrHBQ/vvk/vzl/vzl9e7Wx4FD7pc164wrmWcbnIxf/vzl/vzl0ad96owt8JQw5oYrqGsfS2kV697G/vzlzItU7I4u3Xkp44AujGAaRlwP8ObO/vzlzI9f23Mp2nMpwGMq0LCVz7id/Pni/vzl2bufw4plyp+A6t7F/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '暖暖薑': '/vzl/vzl/vzl/vzl/fvk8efP/vzl/vzl/vzl+PLb1bWR5NO6yJBS3qNK17iV/vzl/vzl0q6C+L1Tu3Qx+L1U97lO0rCN/vzl/vzl2LuY87lW9LhU+bxT0Ic128Om/vzl/vzl2LuZ8LZW979b86pF9KtD0Jld/vzl/vzl06Zw+MBb97tX7bVSyZZn5ta8/vzl/vzl4s6y0I9Cy4E6zJZM9OzV/vzl/vzl/vzl/vzl9e7X+/jh9e7W/vzl/vzl/vzl',
    '沉甸甸南瓜': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl6tu78+nQ/vzl/vzl/vzl/vzl9uzS56JOx4gwyIMr5qFP+PHZ/vzl/vzl6Lhy/7Us+rg6+q4f/7Ac6Lx+/vzl/vzl6rls/6wV/7EZ/7EZ/6UT6bV0/vzl/vzl79277qos/b4s/LUl65kj8eHD/vzl/vzl/vzl9uzT6syn6s6p9+/W/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '火辣香草': '/vzl/vzl/vzl/vzl/vzl+/jh/fvk/vzl/vzl/vzl/vzl5tK7wVlWzztHrmVV/vzl/vzlyo98zaePymRh6kVZ1zA/xZmD/vzl/vzlz1tZzyk/zU9D2SY12Sg93sSt/vzl/vzlvU9Kvl1BxmBBwkNGxVRT1q2Y/vzl/vzl0KiR16da0G5P3TVDyi421qOR/vzl/vzl07aWyp1mzoZ4xnBm2Lah/vzl/vzl/vzl+vXe8ejR/vzl/vzl/vzl/vzl/vzl',
    '特選蘋果': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl9OzVt6t2oqNYtZZw7ODI/vzl/vzl/vzl5te+kkcgnDwUhjcfv2lR9O3V/vzl/vzl1KOK9D0p9jwo7S0b9DMhzoBo/vzl/vzl04Zu8SsZ8SsZ8SsZ7yoYyWBK/vzl/vzl2bee3iUT5iMT4y4T2R8OzpiA/vzl/vzl/fvkyIxrx00dylQiw3hS+fXd/vzl/vzl/vzl/vzl9/Ha9/La/vzl/vzl/vzl',
    '特選蛋': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl+PLb1Luh07qg9/La/vzl/vzl/vzl/vzl0LSb/v3q/v7n0rid/vzl/vzl/vzl+/jg18Cm///p//7m176g/Pni/vzl/vzl8ejQ4dC0//7j/vrd38Wi8+rT/vzl/vzl/fvkz6+O/O/L+ejAz6mB/frj/vzl/vzl/vzl6t3E0K2K0K2J59i//vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '甜甜蜜': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl2Miwubmkubml2cmx/vzl/vzl/vzl5da9eMXBzt6cz96bdsC759nA/vzl/vzl3ciurb18i8SSicOSqK1m3squ/vzl/vzl1r2d/8It/74j/78k/6sY1LeJ/vzl/vzl2cKn+bdB/68b/6wZ96Mo2cGi/vzl/vzl/frj0LGO1ZdL1ZNB0rCF/fvk/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '窩心洋芋': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl8OfP2MCk1LiZ7uTM/vzl/vzl/vzl3sis2qZm9cZ898l926Ri1rmZ/vzl+/jh0Zxj+cyC+Mp/+Mh89MBx0ppc+PPc+PPb0JNR9L9w9sN298Z59sR2zpBO+PLb/vzlz6qG4J1M77Jg6KRP2ZFD0a6L/vzl/vzl/vzl2sKmzZ90zqN74M2z/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '粗枝大蔥': '/vzl/vzl/vzl/vzl/vzl/vzl/fvk/vzl/vzl/vzl/vzlm5JqyLqbm590kH5X/vzl/vzl/vzl/vzlqa6ENIU1HYIweWM7+fTd/vzl/vzl/fvkoalpMKxEIJY6tqyK/vzl/vzl/vzlzbGV5uW8q6JphoVY28iu/vzl/vzlzrKX5dy5vZ56+PPc8+zU/frj/vzl/vzlonFPpHlU7+XN/vzl/vzl/vzl/vzl/vzl9OzV7uTM/vzl/vzl/vzl/vzl/vzl',
    '純粹油': '/vzl/vzl/PrjwrGUwK6S/frj/vzl/vzl/vzl/vzl9e7WaXpSXGtF9u/X/vzl/vzl/vzl/vzl3sqw3cqL08N6382y/vzl/vzl/vzl8+vTzbFY6ds/49c6u6A6+PPc/vzl/vzl6NnB4NOX6eSC5eF8yr1v8OfP/vzl/vzl6NnB593F5+vG4ue40ceR8OfP/vzl/vzl7uPLzbNQ49lZ3dVUvKM+9e7X/vzl/vzl/vzl4c+2z7WKzrWJ49K5/vzl/vzl',
    '美味尾巴': '/vzl/vzl/fvk/Pjh/vzl/vzl/vzl/vzl/vzl5dO81ZuX2Jyb3cKs/vzl/vzl/vzl/vzl1aOa/8XT/8XT05qU0LOc5NO7/vzl/vzl1pmY/8XT/cHP06GW1bql1rus9vDY/vzl05iU/8XT/sPS26Kg3MS06tvT4tG4/vzl2Lmk7qi1/b/O/cvV+PHrzK+h9/DZ/vzl/vzl1rahzoyJz4eIyqqZ5dW9/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '萌綠大豆': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl9e3W0auC06+J/vzl/vzl/vzl9e7W0KuEt4dk/d+j56lq17qe/vzl/fvkyZt5/Nme0qJk2aVm68luvZw58urS28Wr0MFP7cFw3tlx+t+b78ByyJBm/Pni8OfPzplnvJtUup097K1p/79506F6/vzl/vzl/vzl/vzl+PPc2sKm1KyI7N/H/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl',
    '萌綠玉米': '/vzl/vzl/vzl/vzl/frj9ezT/Pni/vzl/vzl/vzl/vzl/Pni3ruO3rZ42LOT/vzl/vzl7+LIrpxe3rNW++E85rI19erS/vzl/vzl0sqTkqsm+tkk/dsp5Kcu/frj/vzl/Pjhr55Sdrwg0NEd/csapaMYr5pW/Pni/vzlsrhpfcYk1cQUz6UU4NCp/vzl/vzl/vzl3M6qeZ8ga5QXw72G/vzl/vzl/vzl/vzl/vzl8+nQ9ezT/vzl/vzl/vzl/vzl',
    '豆製肉': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl28Cl1JBkw3lO6dvD/vzl/vzl/vzl3sar6KBs+aRo9pJWzZRx/vzl/vzl7eHI25tq+ruJ96Rv8YhPzZh4/vzl/vzl0512+6Rn96Bl9Jhez25B8ejR/vzl/vzlzX5T8olP84tR22073sSp/vzl/vzl/vzl0rCUuFUpx2c72bme/vzl/vzl/vzl/vzl/vzl/Prj/fvk/vzl/vzl/vzl/vzl',
    '醒腦咖啡豆': '/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl9/DZ0K6P2L6i/vzl/vzl/vzl/vzl/vzly6WF4a943Kdy3car/vzl/vzl/vzl1LWXr3RMzpFc1Z1pqmxEtoJf/Pri6tzEz5hl2qZwp2I3l1Mvv4RVsHNI7eHJ7OHJuX5Rt3NCmlgxpGZBw4tdqWlA5NS8/vzl8ejR6dvD9vDZ28SqvpV33Mas/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl/vzl'
  };
  let _decodedIngTemplates = null;
  const _B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  function _getDecodedIngTemplates() {
    if (_decodedIngTemplates) return _decodedIngTemplates;
    _decodedIngTemplates = {};
    for (const key in _ING_TEMPLATES_B64) {
      if (!Object.prototype.hasOwnProperty.call(_ING_TEMPLATES_B64, key)) continue;
      const b64 = _ING_TEMPLATES_B64[key];
      const out = new Uint8Array(192);
      for (let i = 0, oi = 0; i < b64.length; i += 4) {
        const n = (_B64_CHARS.indexOf(b64[i]) << 18) | (_B64_CHARS.indexOf(b64[i + 1]) << 12) | (_B64_CHARS.indexOf(b64[i + 2]) << 6) | _B64_CHARS.indexOf(b64[i + 3]);
        if (oi < 192) out[oi++] = (n >> 16) & 255;
        if (oi < 192) out[oi++] = (n >> 8) & 255;
        if (oi < 192) out[oi++] = n & 255;
      }
      _decodedIngTemplates[key] = out;
    }
    return _decodedIngTemplates;
  }

  function _buildIngMask(isLocked, occludedRows) {
    const mask = new Float32Array(64);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const dx = (x - 3.5) / 3.8, dy = (y - 3.5) / 3.8;
        let w = Math.sqrt(dx * dx + dy * dy) > 1.15 ? 0.20 : 1.0;
        if (y === 6 && x === 6) w = 0.25;
        else if (y === 7 && x === 5) w = 0.25;
        else if ((y === 6 && x === 7) || (y === 7 && x >= 6)) w = 0.0;
        if (isLocked) {
          if (y === 0) w = 0.0;
          else if (y === 1 && (x === 0 || x === 7)) w *= 0.35;
        }
        if (occludedRows > 0 && y < Math.min(6, occludedRows)) w = 0.0;
        mask[y * 8 + x] = w;
      }
    }
    return mask;
  }

  function _computeIngGridFeatures(g8, bg, mask) {
    const vRgb = new Float32Array(192), vOpp = new Float32Array(128), lum = new Float32Array(64), mag = new Float32Array(64);
    let lumSum = 0, wSum = 0, maxMag = 0, rgbSqSum = 0, brightWSum = 0;
    for (let i = 0; i < 64; i++) {
      const m = mask[i], i3 = i * 3;
      const dR = bg[0] - g8[i3], dG = bg[1] - g8[i3 + 1], dB = bg[2] - g8[i3 + 2];
      vRgb[i3] = dR * m; vRgb[i3 + 1] = dG * m; vRgb[i3 + 2] = dB * m;
      vOpp[i * 2] = (dR - dG) * m; vOpp[i * 2 + 1] = (0.5 * (dR + dG) - dB) * m;
      const l = (dR + dG + dB) / 3;
      lum[i] = l; lumSum += l * m; wSum += m;
      const sq = dR * dR + dG * dG + dB * dB;
      rgbSqSum += sq * m * m;
      const mg = Math.sqrt(sq);
      mag[i] = mg;
      if (m > 0.3 && mg > maxMag) maxMag = mg;
      if (m > 0.3 && dB < -4 && dR < 16 && dG < 16) brightWSum += m;
    }
    const lumMean = wSum > 1e-6 ? lumSum / wSum : 0;
    const vLum = new Float32Array(64), hist = new Float32Array(13);
    const thresh = maxMag * 0.18 + 2.0;
    let cSum = 0, lAbsSum = 0, fgWSum = 0, histSum = 0;
    for (let i = 0; i < 64; i++) {
      const m = mask[i];
      vLum[i] = (lum[i] - lumMean) * m;
      if (m > 0.3 && mag[i] > thresh) {
        const i3 = i * 3;
        const dR = bg[0] - g8[i3], dG = bg[1] - g8[i3 + 1], dB = bg[2] - g8[i3 + 2];
        const rg = dR - dG, yb = 0.5 * (dR + dG) - dB;
        const ch = Math.sqrt(rg * rg + yb * yb);
        let bIdx = Math.floor(((Math.atan2(yb, rg) + Math.PI) / (2 * Math.PI)) * 12) % 12;
        if (bIdx < 0) bIdx += 12;
        const cw = ch * m;
        hist[bIdx] += cw; histSum += cw; cSum += cw; lAbsSum += Math.abs(lum[i]) * m; fgWSum += m;
      }
    }
    if (fgWSum > 1e-6) {
      const meanC = cSum / fgWSum, meanL = lAbsSum / fgWSum;
      hist[12] = Math.max(0, (1 - meanC / (meanL + meanC + 1e-3)) * (histSum + 1e-3));
    }
    const normRgb = wSum > 1e-6 ? Math.sqrt(rgbSqSum / wSum) : 0;
    const cov = wSum > 1e-6 ? fgWSum / wSum : 0;
    const brightCore = wSum > 1e-6 ? brightWSum / wSum : 0;
    return { vRgb, vOpp, vLum, hist, normRgb, cov, brightCore };
  }

  function _cosSimVec(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    return (na > 1e-6 && nb > 1e-6) ? dot / Math.sqrt(na * nb) : 0;
  }

  function _simIngFeatures(f1, f2, isLocked) {
    const covSim = 1 - Math.min(1, Math.abs((f1.cov || 0) - (f2.cov || 0)) * 2.2);
    const bcSim = 1 - Math.min(1, Math.abs((f1.brightCore || 0) - (f2.brightCore || 0)) * 3.0);
    const base = 0.30 * _cosSimVec(f1.vRgb, f2.vRgb) + 0.30 * _cosSimVec(f1.vOpp, f2.vOpp) + 0.14 * _cosSimVec(f1.vLum, f2.vLum) + 0.12 * _cosSimVec(f1.hist, f2.hist) + 0.07 * covSim + 0.07 * bcSim;
    if (!isLocked && f1.normRgb > 1 && f2.normRgb > 1) {
      const magSim = Math.min(f1.normRgb, f2.normRgb) / Math.max(f1.normRgb, f2.normRgb);
      return 0.88 * base + 0.12 * magSim;
    }
    return base;
  }

  function _sliceGrid10To8(grid10, dx, dy) {
    const g8 = new Float32Array(192);
    for (let y = 0, oi = 0; y < 8; y++) {
      const rowOff = (y + dy) * 10;
      for (let x = 0; x < 8; x++) {
        const si = (rowOff + (x + dx)) * 3;
        g8[oi++] = grid10[si]; g8[oi++] = grid10[si + 1]; g8[oi++] = grid10[si + 2];
      }
    }
    return g8;
  }

  function parsePokemonFromOcr(text, rgbSlots, allPokemons, meta) {
