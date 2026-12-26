  /* ─── 批次截圖辨識與逐張人工確認佇列 (Interactive Batch OCR Review Queue) ─── */
  let _activeBatchSession = null;

  function isBatchReviewActive() {
    return !!(_activeBatchSession && !_activeBatchSession.finished);
  }

  function _clearEditModalBatchBar() {
    if (typeof document === 'undefined') return;
    const bar = document.getElementById('box-batch-review-bar');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  }

  function _mountEditModalBatchBar(session, fileName) {
    if (typeof document === 'undefined') return;
    _clearEditModalBatchBar();
    const body = document.querySelector('#box-edit-modal .box-modal-body');
    if (!body) return;

    const current = session.index + 1;
    const total = session.queue.length;
    const progressText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_progress', { current, total }) : undefined)
      ?? `批次確認 ${current} / ${total}`;
    const skipLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_skip') : undefined) ?? '略過此張';
    const abortLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_abort') : undefined) ?? '結束批次';

    const bar = document.createElement('div');
    bar.id = 'box-batch-review-bar';
    bar.className = 'box-batch-review-bar';
    bar.innerHTML = `
      <div class="box-batch-review-info">
        <span class="conflict-batch-pill">${escapeHtml(progressText)}</span>
        ${fileName ? `<span class="box-batch-review-fname">${escapeHtml(fileName)}</span>` : ''}
      </div>
      <div class="box-batch-review-btns">
        <button type="button" id="box-batch-edit-skip-btn" class="box-batch-mini-btn">${escapeHtml(skipLabel)}</button>
        <button type="button" id="box-batch-edit-abort-btn" class="box-batch-mini-btn is-abort">${escapeHtml(abortLabel)}</button>
      </div>
    `;
    body.insertBefore(bar, body.firstChild);

    const skipBtn = document.getElementById('box-batch-edit-skip-btn');
    if (skipBtn) {
      skipBtn.onclick = () => {
        if (typeof closeBoxEditModal === 'function') closeBoxEditModal();
      };
    }
    const abortBtn = document.getElementById('box-batch-edit-abort-btn');
    if (abortBtn) {
      abortBtn.onclick = () => {
        abortBatchReview();
      };
    }
  }

  function _finishBatchReview(aborted) {
    const session = _activeBatchSession;
    _activeBatchSession = null;
    _clearEditModalBatchBar();
    if (!session || session.finished) return;
    session.finished = true;

    if (typeof _scheduleOcrWorkerRelease === 'function') {
      _scheduleOcrWorkerRelease();
    }

    if (session.addedCount > 0 || session.upgradedCount > 0) {
      if (typeof saveUserBox === 'function') saveUserBox();
      if (typeof renderBox === 'function') renderBox();
    }

    const remaining = aborted ? Math.max(0, session.queue.length - session.index) : 0;
    const totalSkipped = session.skippedCount + remaining;
    let summary = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_batch_summary', {
      added: session.addedCount,
      upgraded: session.upgradedCount,
      skipped: totalSkipped
    }) : undefined) ?? `成功入庫 ${session.addedCount} 隻，升級更新 ${session.upgradedCount} 隻，略過重複 ${totalSkipped} 隻。`;

    if (session.failedFiles && session.failedFiles.length > 0) {
      const filesStr = session.failedFiles.join(', ');
      summary += ' ' + ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_batch_failed_part', {
        count: session.failedFiles.length,
        files: filesStr
      }) : undefined) ?? `失敗 ${session.failedFiles.length} 張（${filesStr}）。`);
    }

    if (typeof showBoxToast === 'function') {
      showBoxToast(
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_review_done_title') : undefined) ?? '批次確認完成！',
        summary,
        (session.addedCount > 0 || session.upgradedCount > 0) ? 'success' : (session.failedFiles.length > 0 ? 'warning' : 'info')
      );
    }
  }

  function abortBatchReview() {
    if (!_activeBatchSession || _activeBatchSession.finished) return;
    const session = _activeBatchSession;
    session.awaitingEditClose = false;
    _finishBatchReview(true);
    if (typeof closePokemonConflictModal === 'function') {
      const cm = document.getElementById('box-conflict-modal');
      if (cm && cm.style.display !== 'none') closePokemonConflictModal();
    }
    if (typeof closeBoxEditModal === 'function') {
      const em = document.getElementById('box-edit-modal');
      if (em && em.style.display !== 'none') closeBoxEditModal();
    }
  }

  function _advanceBatchStep() {
    const session = _activeBatchSession;
    if (!session || session.finished) return;
    session.index++;
    if (session.index >= session.queue.length) {
      _finishBatchReview(false);
      return;
    }
    setTimeout(() => {
      if (_activeBatchSession === session && !session.finished) {
        _presentCurrentBatchItem();
      }
    }, 80);
  }

  function _notifyBatchEditSaved() {
    if (!_activeBatchSession || _activeBatchSession.finished) return;
    _activeBatchSession.savedCurrentEdit = true;
  }

  function _notifyBatchEditClosed() {
    const session = _activeBatchSession;
    _clearEditModalBatchBar();
    if (!session || session.finished || !session.awaitingEditClose) return;
    session.awaitingEditClose = false;
    if (session.savedCurrentEdit) {
      session.savedCurrentEdit = false;
      if (session.currentEditIsOverwrite) {
        session.upgradedCount++;
      } else {
        session.addedCount++;
      }
    } else {
      session.skippedCount++;
    }
    session.currentEditIsOverwrite = false;
    _advanceBatchStep();
  }

  function _presentCurrentBatchItem() {
    const session = _activeBatchSession;
    if (!session || session.finished) return;
    if (session.index >= session.queue.length) {
      _finishBatchReview(false);
      return;
    }

    const item = session.queue[session.index];
    // 每次呈現前即時對最新 userBox 重新比對，同步防堵同一批次內上傳重複截圖
    const similarExisting = (typeof findSimilarPokemonInBox === 'function')
      ? findSimilarPokemonInBox(item.parsed, userBox)
      : null;

    if (similarExisting) {
      let handled = false;
      const batchOpts = {
        current: session.index + 1,
        total: session.queue.length,
        fileName: item.fileName,
        onOverwrite: () => {
          if (handled) return;
          handled = true;
          session.upgradedCount++;
          _advanceBatchStep();
        },
        onEditOverwrite: (mergedDraft) => {
          if (handled) return;
          handled = true;
          session.awaitingEditClose = true;
          session.savedCurrentEdit = false;
          session.currentEditIsOverwrite = true;
          setTimeout(() => {
            if (_activeBatchSession !== session || session.finished) return;
            openBoxEditModal(mergedDraft, item.imgSrc);
            _mountEditModalBatchBar(session, item.fileName);
          }, 80);
        },
        onSaveNew: () => {
          if (handled) return;
          handled = true;
          session.awaitingEditClose = true;
          session.savedCurrentEdit = false;
          session.currentEditIsOverwrite = false;
          setTimeout(() => {
            if (_activeBatchSession !== session || session.finished) return;
            openBoxEditModal(item.parsed, item.imgSrc);
            _mountEditModalBatchBar(session, item.fileName);
          }, 80);
        },
        onSkip: () => {
          if (handled) return;
          handled = true;
          session.skippedCount++;
          _advanceBatchStep();
        },
        onAbort: () => {
          if (handled) return;
          handled = true;
          abortBatchReview();
        }
      };
      openPokemonConflictModal(item.parsed, similarExisting, item.imgSrc, batchOpts);
    } else {
      session.awaitingEditClose = true;
      session.savedCurrentEdit = false;
      session.currentEditIsOverwrite = false;
      openBoxEditModal(item.parsed, item.imgSrc);
      _mountEditModalBatchBar(session, item.fileName);
    }
  }

  function startBatchReviewQueue(scannedItems, failedFiles) {
    if (!Array.isArray(scannedItems) || scannedItems.length === 0) {
      if (typeof _scheduleOcrWorkerRelease === 'function') _scheduleOcrWorkerRelease();
      if (typeof showBoxToast === 'function') {
        const filesStr = (failedFiles || []).join(', ');
        showBoxToast(
          (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示',
          filesStr ? `截圖辨識失敗（${filesStr}），請確認截圖格式。` : '未辨識出任何有效寶可夢截圖。',
          'warning'
        );
      }
      return;
    }

    _activeBatchSession = {
      queue: scannedItems,
      index: 0,
      addedCount: 0,
      upgradedCount: 0,
      skippedCount: 0,
      failedFiles: failedFiles || [],
      awaitingEditClose: false,
      savedCurrentEdit: false,
      currentEditIsOverwrite: false,
      finished: false
    };
    _presentCurrentBatchItem();
  }

  /* ─── 截圖上傳總入口 (單張與多張批次皆經相似比對與人工確認) ────────── */
  async function handleScreenshotFiles(files) {
    if (!files || files.length === 0) return;

    const imageFiles = Array.from(files).filter(f => f && f.type && f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      if (typeof showBoxToast === 'function') {
        showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示', (typeof window !== 'undefined' ? window.I18N?.t?.('box.msg_upload_valid_images') : undefined) ?? '請上傳圖片檔案 (PNG, JPG, WebP)！', 'warning');
      }
      return;
    }

    const scannerStatus = document.getElementById('box-scanner-status');

    // 1. 單張截圖流程 (含即時進度、逾時保護與相似寶可夢比對)
    if (imageFiles.length === 1) {
      const file = imageFiles[0];
      if (scannerStatus) {
        scannerStatus.style.display = 'flex';
        scannerStatus.innerHTML = `
          <div class="batch-ocr-progress-card">
            <div class="batch-ocr-header">
              <span class="batch-ocr-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_analyzing') : undefined) ?? '正在智能解析截圖中...'}</span>
              <span id="single-ocr-pct" class="batch-ocr-counter">0%</span>
            </div>
            <div class="batch-ocr-bar-bg">
              <div id="single-ocr-bar-fill" class="batch-ocr-bar-fill" style="width: 4%;"></div>
            </div>
            <div id="single-ocr-status-text" class="batch-ocr-status-text">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_initializing') : undefined) ?? '初始化 OCR 引擎中...'}</div>
          </div>
        `;
      }

      const updateSingleProgress = (info) => {
        if (!info) return;
        const pctEl = document.getElementById('single-ocr-pct');
        const fillEl = document.getElementById('single-ocr-bar-fill');
        const textEl = document.getElementById('single-ocr-status-text');
        if (pctEl && typeof info.pct === 'number') pctEl.textContent = `${info.pct}%`;
        if (fillEl && typeof info.pct === 'number') fillEl.style.width = `${info.pct}%`;
        if (textEl && info.text) textEl.textContent = info.text;
      };

      const reader = new FileReader();
      reader.onerror = reader.onabort = () => {
        if (scannerStatus) scannerStatus.style.display = 'none';
        if (typeof showBoxToast === 'function') {
          showBoxToast((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示', '讀取圖片失敗，請重試。', 'warning');
        }
      };
      reader.onload = async (e) => {
        const imgSrc = e.target.result;
        try {
          const parsedData = await parsePokemonScreenshot(imgSrc, updateSingleProgress);
          if (scannerStatus) scannerStatus.style.display = 'none';

          const similarExisting = findSimilarPokemonInBox(parsedData);
          if (similarExisting) {
            openPokemonConflictModal(parsedData, similarExisting, imgSrc);
          } else {
            openBoxEditModal(parsedData, imgSrc);
          }
        } catch (err) {
          console.error('Screenshot parse failed:', err);
          if (scannerStatus) scannerStatus.style.display = 'none';
          if (typeof showBoxToast === 'function') {
            const isTimeout = err && /timeout/i.test(String(err.message || err));
            showBoxToast(
              (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_notice') : undefined) ?? '提示',
              isTimeout ? 'OCR 辨識逾時（可能為網路較慢），已開啟手動編輯表單。' : 'OCR 辨識失敗，已開啟手動編輯表單。',
              'warning'
            );
          }
          openBoxEditModal(null, imgSrc);
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    // 2. 多圖批次辨識：全部解析後進入逐張確認佇列，絕不未經確認直接寫入重複資料
    const total = imageFiles.length;
    const scannedItems = [];
    const failedFiles = [];

    if (scannerStatus) {
      scannerStatus.style.display = 'flex';
      scannerStatus.innerHTML = `
        <div class="batch-ocr-progress-card">
          <div class="batch-ocr-header">
            <span class="batch-ocr-title">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_batch_title') : undefined) ?? '批次智能辨識入庫中...'}</span>
            <span id="batch-ocr-counter" class="batch-ocr-counter">0 / ${total}</span>
          </div>
          <div class="batch-ocr-bar-bg">
            <div id="batch-ocr-bar-fill" class="batch-ocr-bar-fill" style="width: 0%;"></div>
          </div>
          <div id="batch-ocr-status-text" class="batch-ocr-status-text">${(typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_initializing') : undefined) ?? '初始化 OCR 引擎中...'}</div>
        </div>
      `;
    }

    let sharedWorker = null;
    try {
      sharedWorker = await getOrCreateOcrWorker((info) => {
        const initText = document.getElementById('batch-ocr-status-text');
        if (initText && info && info.text) initText.textContent = info.text;
      });
    } catch (e) {
      console.warn('Could not initialize shared Tesseract worker:', e);
    }

    for (let i = 0; i < total; i++) {
      const file = imageFiles[i];
      const statusText = document.getElementById('batch-ocr-status-text');
      const counterEl = document.getElementById('batch-ocr-counter');
      const barFill = document.getElementById('batch-ocr-bar-fill');

      if (statusText) statusText.textContent = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_recognizing_file', { name: file.name, current: i + 1, total }) : undefined) ?? `正在辨識：${file.name} (${i + 1}/${total})...`;
      if (counterEl) counterEl.textContent = `${i + 1} / ${total}`;
      if (barFill) barFill.style.width = `${Math.round(((i + 1) / total) * 100)}%`;

      try {
        const imgSrc = await readFileAsDataURL(file);
        const parsed = await parsePokemonScreenshotWithWorker(imgSrc, sharedWorker);

        if (!parsed || (!parsed.name && !parsed.pokemonId && !parsed.pkmId)) {
          failedFiles.push(file.name);
          continue;
        }

        scannedItems.push({ fileName: file.name, imgSrc, parsed });
      } catch (err) {
        console.error(`Error parsing file ${file.name}:`, err);
        failedFiles.push(file.name);
      }
    }

    if (scannerStatus) {
      scannerStatus.style.display = 'none';
    }

    startBatchReviewQueue(scannedItems, failedFiles);
  }
