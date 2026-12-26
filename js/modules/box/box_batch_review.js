  /* ─── 批次截圖辨識與本地暫存確認佇列 (Staged Local Batch OCR Review Queue) ─── */
  let _activeBatchSession = null;

  function isBatchReviewActive() {
    return !!(_activeBatchSession && !_activeBatchSession.finished);
  }

  function isBatchStagingEditActive() {
    return !!(_activeBatchSession && !_activeBatchSession.finished && _activeBatchSession.awaitingEditClose);
  }

  function _clearEditModalBatchBar() {
    if (typeof document === 'undefined') return;
    const bar = document.getElementById('box-batch-review-bar');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  }

  function _normalizeStagedDraft(parsed, existingSnapshot, targetUid) {
    if (existingSnapshot && typeof buildMergedOverwriteDraft === 'function') {
      const merged = buildMergedOverwriteDraft(parsed, existingSnapshot);
      if (targetUid) merged.uid = targetUid;
      return merged;
    }
    if (!parsed) return null;
    const base = (typeof findPokemonBase === 'function')
      ? findPokemonBase(parsed.pokemonId || parsed.pkmId || parsed.name)
      : null;
    const resolvedName = parsed.name || (base ? (base.name_cn || base.name_en) : '') || '';
    const resolvedId = (base && base.id) || parsed.pokemonId || parsed.pkmId || '';
    return {
      uid: targetUid || '',
      pokemonId: resolvedId,
      name: resolvedName,
      type: base ? base.type : (parsed.type || '一般'),
      specialty: base ? base.specialty : (parsed.specialty || '樹果'),
      level: Number(parsed.level) || 1,
      skillLevel: Number(parsed.skillLevel || parsed.mainSkillLevel) || 1,
      nickname: parsed.nickname ? String(parsed.nickname).trim() : '',
      nature: parsed.nature || '坦率',
      cleanseMint: !!(parsed.cleanseMint || parsed.useMint),
      ribbon: parsed.ribbon != null ? (Number(parsed.ribbon) || 0) : 0,
      ing1: parsed.ing1 || (parsed.ingredients && parsed.ingredients[0]) || '',
      ing2: parsed.ing2 || (parsed.ingredients && parsed.ingredients[1]) || '',
      ing3: parsed.ing3 || (parsed.ingredients && parsed.ingredients[2]) || '',
      subskills: Array.isArray(parsed.subskills) ? parsed.subskills.slice(0, 5) : []
    };
  }

  function _buildVirtualBoxSnapshot(session) {
    const baseList = Array.isArray(userBox) ? userBox.map(p => Object.assign({}, p)) : [];
    if (!session || !Array.isArray(session.stagedItems)) return baseList;

    session.stagedItems.forEach((entry) => {
      if (!entry || !entry.draftData) return;
      if (entry.action === 'overwrite' && entry.targetUid) {
        const idx = baseList.findIndex(p => p.uid === entry.targetUid);
        if (idx !== -1) {
          baseList[idx] = Object.assign({}, baseList[idx], entry.draftData, { uid: baseList[idx].uid });
        }
      } else if (entry.action === 'add') {
        baseList.unshift(Object.assign({}, entry.draftData, { uid: entry.draftData.uid || ('stage_' + entry.index) }));
      }
    });
    return baseList;
  }

  function _mountEditModalBatchBar(session, fileName) {
    if (typeof document === 'undefined') return;
    _clearEditModalBatchBar();
    if (!session || session.queue.length <= 1) return;
    const body = document.querySelector('#box-edit-modal .box-modal-body');
    if (!body) return;

    const current = session.index + 1;
    const total = session.queue.length;
    const progressText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_progress', { current, total }) : undefined)
      ?? `批次確認 ${current} / ${total}`;
    const skipLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_skip') : undefined) ?? '略過此張';
    const abortLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_batch_to_summary') : undefined) ?? '跳至總覽';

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

  function abortBatchReview() {
    if (!_activeBatchSession || _activeBatchSession.finished) return;
    const session = _activeBatchSession;
    session.awaitingEditClose = false;
    session.savedCurrentEdit = false;

    // 將尚未逐張審閱之剩餘項目標記為「已略過」並直接前往最終總覽清單（絕不寫入資料庫）
    while (session.index < session.queue.length) {
      const rem = session.queue[session.index];
      const alreadyStaged = session.stagedItems.some(s => s.index === session.index);
      if (!alreadyStaged) {
        const hasParsed = !!(rem && rem.parsed && (rem.parsed.name || rem.parsed.pokemonId || rem.parsed.pkmId));
        session.stagedItems.push({
          index: session.index,
          fileName: rem ? rem.fileName : '',
          imgSrc: rem ? rem.imgSrc : null,
          parsed: rem ? rem.parsed : null,
          action: hasParsed ? 'skipped' : 'failed',
          targetUid: '',
          existingSnapshot: null,
          draftData: hasParsed ? _normalizeStagedDraft(rem.parsed, null, '') : null,
          diffCount: 0
        });
      }
      session.index++;
    }

    if (typeof closePokemonConflictModal === 'function') {
      const cm = document.getElementById('box-conflict-modal');
      if (cm && cm.style.display !== 'none') closePokemonConflictModal();
    }
    if (typeof closeBoxEditModal === 'function') {
      const em = document.getElementById('box-edit-modal');
      if (em && em.style.display !== 'none') closeBoxEditModal();
    }
    _clearEditModalBatchBar();
    if (typeof openBatchSummaryModal === 'function') {
      setTimeout(() => {
        if (_activeBatchSession === session && !session.finished) {
          openBatchSummaryModal();
        }
      }, 80);
    }
  }

  function _advanceBatchStep() {
    const session = _activeBatchSession;
    if (!session || session.finished) return;
    session.index++;
    if (session.index >= session.queue.length) {
      if (typeof openBatchSummaryModal === 'function') {
        setTimeout(() => {
          if (_activeBatchSession === session && !session.finished) {
            openBatchSummaryModal();
          }
        }, 80);
      }
      return;
    }
    setTimeout(() => {
      if (_activeBatchSession === session && !session.finished) {
        _presentCurrentBatchItem();
      }
    }, 80);
  }

  function _receiveStagedEditSave(itemData) {
    const session = _activeBatchSession;
    if (!session || session.finished) return;
    session.savedCurrentEdit = true;

    // 1. 從總覽清單點入編輯單一寶可夢
    if (session.phase === 'summary' && session.editingSummaryIndex >= 0 && session.stagedItems[session.editingSummaryIndex]) {
      const entry = session.stagedItems[session.editingSummaryIndex];
      const cleanDraft = Object.assign({}, itemData);
      delete cleanDraft._isConflictEditOverwrite;
      entry.draftData = cleanDraft;
      if (entry.targetUid && entry.existingSnapshot) {
        const stillExact = (typeof isExactPokemonMatch === 'function')
          ? isExactPokemonMatch(entry.existingSnapshot, cleanDraft)
          : false;
        entry.action = stillExact ? 'auto_pass' : 'overwrite';
        entry.draftData.uid = entry.targetUid;
      } else {
        entry.action = 'add';
      }
      return;
    }

    // 2. 逐張審閱期間的暫存確認（不寫入 userBox，先寫入本地 stagedItems）
    const item = session.queue[session.index];
    const cleanDraft = Object.assign({}, itemData);
    delete cleanDraft._isConflictEditOverwrite;
    const isOverwrite = !!(session.currentEditIsOverwrite && session.currentTargetUid);
    if (isOverwrite) {
      cleanDraft.uid = session.currentTargetUid;
    }
    session.stagedItems.push({
      index: session.index,
      fileName: item ? item.fileName : '',
      imgSrc: item ? item.imgSrc : null,
      parsed: item ? item.parsed : null,
      action: isOverwrite ? 'overwrite' : 'add',
      targetUid: isOverwrite ? session.currentTargetUid : '',
      existingSnapshot: isOverwrite ? session.currentExistingSnapshot : null,
      draftData: cleanDraft,
      diffCount: isOverwrite && session.currentExistingSnapshot && typeof comparePokemonDetails === 'function'
        ? comparePokemonDetails(session.currentExistingSnapshot, cleanDraft).filter(c => !c.isSame).length
        : 0
    });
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

    // 回到總覽清單
    if (session.phase === 'summary' && session.editingSummaryIndex >= 0) {
      session.editingSummaryIndex = -1;
      session.savedCurrentEdit = false;
      session.currentEditIsOverwrite = false;
      session.currentTargetUid = '';
      session.currentExistingSnapshot = null;
      if (typeof openBatchSummaryModal === 'function') {
        setTimeout(() => {
          if (_activeBatchSession === session && !session.finished) {
            openBatchSummaryModal();
          }
        }, 80);
      }
      return;
    }

    // 逐張審閱中被取消／略過
    if (!session.savedCurrentEdit) {
      const item = session.queue[session.index];
      const hasParsed = !!(item && item.parsed && (item.parsed.name || item.parsed.pokemonId || item.parsed.pkmId));
      session.stagedItems.push({
        index: session.index,
        fileName: item ? item.fileName : '',
        imgSrc: item ? item.imgSrc : null,
        parsed: item ? item.parsed : null,
        action: hasParsed ? 'skipped' : 'failed',
        targetUid: session.currentTargetUid || '',
        existingSnapshot: session.currentExistingSnapshot || null,
        draftData: hasParsed ? _normalizeStagedDraft(item.parsed, session.currentExistingSnapshot, session.currentTargetUid) : null,
        diffCount: 0
      });
    }

    session.savedCurrentEdit = false;
    session.currentEditIsOverwrite = false;
    session.currentTargetUid = '';
    session.currentExistingSnapshot = null;
    _advanceBatchStep();
  }

  function _presentCurrentBatchItem() {
    const session = _activeBatchSession;
    if (!session || session.finished) return;

    while (session.index < session.queue.length) {
      const item = session.queue[session.index];
      const hasValidParsed = !!(item && item.parsed && (item.parsed.name || item.parsed.pokemonId || item.parsed.pkmId));
      if (!hasValidParsed) {
        session.stagedItems.push({
          index: session.index,
          fileName: item ? item.fileName : '',
          imgSrc: item ? item.imgSrc : null,
          parsed: null,
          action: 'failed',
          targetUid: '',
          existingSnapshot: null,
          draftData: null,
          diffCount: 0
        });
        session.index++;
        continue;
      }

      // 每次比對皆以「真實倉庫 + 本地已暫存變更」快照為準，避免同批重複且絕不提前寫庫
      const virtualBox = _buildVirtualBoxSnapshot(session);
      const similarExisting = (typeof findSimilarPokemonInBox === 'function')
        ? findSimilarPokemonInBox(item.parsed, virtualBox)
        : null;

      // 若 100% 與資料庫（或同批已暫存項目）完全一致：直接自動 pass，不彈出干擾視窗，並記錄於最終總覽清單
      if (similarExisting && typeof isExactPokemonMatch === 'function' && isExactPokemonMatch(similarExisting, item.parsed)) {
        const realExisting = (Array.isArray(userBox) && similarExisting.uid)
          ? (userBox.find(p => p.uid === similarExisting.uid) || similarExisting)
          : similarExisting;
        const targetUid = (Array.isArray(userBox) && userBox.some(p => p.uid === similarExisting.uid))
          ? similarExisting.uid
          : '';
        session.stagedItems.push({
          index: session.index,
          fileName: item.fileName,
          imgSrc: item.imgSrc,
          parsed: item.parsed,
          action: 'auto_pass',
          targetUid,
          existingSnapshot: Object.assign({}, realExisting),
          draftData: _normalizeStagedDraft(item.parsed, realExisting, targetUid),
          diffCount: 0
        });
        session.index++;
        continue;
      }

      if (similarExisting) {
        let handled = false;
        const realExisting = (Array.isArray(userBox) && similarExisting.uid)
          ? (userBox.find(p => p.uid === similarExisting.uid) || similarExisting)
          : similarExisting;
        const targetUid = (Array.isArray(userBox) && userBox.some(p => p.uid === similarExisting.uid))
          ? similarExisting.uid
          : '';
        const batchOpts = {
          current: session.index + 1,
          total: session.queue.length,
          fileName: item.fileName,
          onStageOverwrite: (mergedDraft) => {
            if (handled) return;
            handled = true;
            const cleanDraft = Object.assign({}, mergedDraft);
            delete cleanDraft._isConflictEditOverwrite;
            if (targetUid) cleanDraft.uid = targetUid;
            const diffs = (typeof comparePokemonDetails === 'function')
              ? comparePokemonDetails(realExisting, cleanDraft).filter(c => !c.isSame).length
              : 1;
            session.stagedItems.push({
              index: session.index,
              fileName: item.fileName,
              imgSrc: item.imgSrc,
              parsed: item.parsed,
              action: targetUid ? 'overwrite' : 'add',
              targetUid,
              existingSnapshot: targetUid ? Object.assign({}, realExisting) : null,
              draftData: cleanDraft,
              diffCount: diffs
            });
            _advanceBatchStep();
          },
          onEditOverwrite: (mergedDraft) => {
            if (handled) return;
            handled = true;
            session.awaitingEditClose = true;
            session.savedCurrentEdit = false;
            session.currentEditIsOverwrite = !!targetUid;
            session.currentTargetUid = targetUid;
            session.currentExistingSnapshot = targetUid ? Object.assign({}, realExisting) : null;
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
            session.currentTargetUid = '';
            session.currentExistingSnapshot = null;
            setTimeout(() => {
              if (_activeBatchSession !== session || session.finished) return;
              openBoxEditModal(item.parsed, item.imgSrc);
              _mountEditModalBatchBar(session, item.fileName);
            }, 80);
          },
          onSkip: () => {
            if (handled) return;
            handled = true;
            session.stagedItems.push({
              index: session.index,
              fileName: item.fileName,
              imgSrc: item.imgSrc,
              parsed: item.parsed,
              action: 'skipped',
              targetUid,
              existingSnapshot: targetUid ? Object.assign({}, realExisting) : null,
              draftData: _normalizeStagedDraft(item.parsed, realExisting, targetUid),
              diffCount: 0
            });
            _advanceBatchStep();
          },
          onAbort: () => {
            if (handled) return;
            handled = true;
            abortBatchReview();
          }
        };
        openPokemonConflictModal(item.parsed, similarExisting, item.imgSrc, batchOpts);
        return;
      }

      // 全新寶可夢：進入編輯確認視窗（確認後先暫存本地，不寫入資料庫）
      session.awaitingEditClose = true;
      session.savedCurrentEdit = false;
      session.currentEditIsOverwrite = false;
      session.currentTargetUid = '';
      session.currentExistingSnapshot = null;
      openBoxEditModal(item.parsed, item.imgSrc);
      _mountEditModalBatchBar(session, item.fileName);
      return;
    }

    // 全部截圖處理完畢（含全部 100% 相同自動 pass 的情況）-> 顯示最終上傳總覽清單
    if (typeof openBatchSummaryModal === 'function') {
      openBatchSummaryModal();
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
      stagedItems: [],
      index: 0,
      failedFiles: failedFiles || [],
      phase: 'reviewing',
      awaitingEditClose: false,
      savedCurrentEdit: false,
      currentEditIsOverwrite: false,
      currentTargetUid: '',
      currentExistingSnapshot: null,
      editingSummaryIndex: -1,
      finished: false
    };
    _presentCurrentBatchItem();
  }

  /* ─── 截圖上傳總入口 (單張與多張皆採 100% 相同自動略過 + 本地暫存 + 總覽送出寫入) ────────── */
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

    // 1. 單張截圖流程 (含即時進度、逾時保護，辨識成功後統一進入本地暫存確認與總覽送出流程)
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
          startBatchReviewQueue([{ fileName: file.name, imgSrc, parsed: parsedData }], []);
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

    // 2. 多圖批次辨識：全部解析後進入本地暫存確認佇列（100% 相同自動略過，最後總覽確認後才寫入資料庫）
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

      let imgSrc = null;
      try {
        imgSrc = await readFileAsDataURL(file);
        const parsed = await parsePokemonScreenshotWithWorker(imgSrc, sharedWorker);

        if (!parsed || (!parsed.name && !parsed.pokemonId && !parsed.pkmId)) {
          failedFiles.push(file.name);
          scannedItems.push({ fileName: file.name, imgSrc, parsed: null });
          continue;
        }

        scannedItems.push({ fileName: file.name, imgSrc, parsed });
      } catch (err) {
        console.error(`Error parsing file ${file.name}:`, err);
        failedFiles.push(file.name);
        if (imgSrc) {
          scannedItems.push({ fileName: file.name, imgSrc, parsed: null });
        }
      }
    }

    if (scannerStatus) {
      scannerStatus.style.display = 'none';
    }

    startBatchReviewQueue(scannedItems, failedFiles);
  }
