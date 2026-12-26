  /* ─── 批次上傳總覽確認清單彈窗 (Staged Batch Summary & Final Commit) ─── */
  function _ensureBatchSummaryModalEl() {
    if (typeof document === 'undefined') return null;
    let modal = document.getElementById('box-batch-summary-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'box-batch-summary-modal';
      modal.className = 'box-modal-backdrop modal-overlay';
      if (modal.style) modal.style.display = 'none';
      if (document.body && typeof document.body.appendChild === 'function') document.body.appendChild(modal);
    }
    return modal;
  }

  function _getBatchSummaryCounts(session) {
    const counts = { add: 0, overwrite: 0, autoPass: 0, skipped: 0, failed: 0 };
    if (!session || !Array.isArray(session.stagedItems)) return counts;
    session.stagedItems.forEach((entry) => {
      if (entry.action === 'add') counts.add++;
      else if (entry.action === 'overwrite') counts.overwrite++;
      else if (entry.action === 'auto_pass') counts.autoPass++;
      else if (entry.action === 'failed') counts.failed++;
      else counts.skipped++;
    });
    return counts;
  }

  function _buildSummaryDiffHint(entry) {
    if (!entry || entry.action !== 'overwrite' || !entry.existingSnapshot || !entry.draftData) return '';
    const comps = (typeof comparePokemonDetails === 'function')
      ? comparePokemonDetails(entry.existingSnapshot, entry.draftData)
      : [];
    const diffs = comps.filter(c => !c.isSame);
    if (diffs.length === 0) return '';
    const lvDiff = diffs.find(d => d.field === 'level');
    if (lvDiff && diffs.length === 1) {
      return `Lv.${Number(entry.existingSnapshot.level) || 1} -> Lv.${Number(entry.draftData.level) || 1}`;
    }
    if (lvDiff) {
      const moreTxt = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_more_diffs', { count: diffs.length - 1 }) : undefined)
        ?? `＋${diffs.length - 1} 項變更`;
      return `Lv.${Number(entry.existingSnapshot.level) || 1} -> Lv.${Number(entry.draftData.level) || 1} · ${moreTxt}`;
    }
    return (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_diff_count', { count: diffs.length }) : undefined)
      ?? `${diffs.length} 項變更`;
  }

  function _renderSummaryIngIcons(draft) {
    if (!draft) return '';
    const ings = [draft.ing1, draft.ing2, draft.ing3];
    const lv = Number(draft.level) || 1;
    const unlockLvs = [1, 30, 60];
    return `<span class="box-summary-ings">${ings.map((ing, i) => {
      if (!ing) return '';
      const iconUrl = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientIcon === 'function')
        ? window.I18N.getIngredientIcon(ing)
        : '';
      const name = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getIngredientName === 'function')
        ? window.I18N.getIngredientName(ing)
        : ing;
      if (!iconUrl) return '';
      const lockedCls = lv < unlockLvs[i] ? ' is-locked' : '';
      return `<img src="${iconUrl}" class="box-summary-ing-icon${lockedCls}" width="18" height="18" alt="${escapeHtml(name)}" title="${escapeHtml(name)}" loading="lazy" decoding="async">`;
    }).join('')}</span>`;
  }

  function _renderBatchSummaryRowHtml(entry, idx) {
    const draft = entry.draftData;
    const base = draft && typeof findPokemonBase === 'function'
      ? findPokemonBase(draft.pokemonId || draft.name)
      : null;
    const pkmId = (base && base.id) || (draft && draft.pokemonId) || '';
    const avatarUrl = (typeof getPokemonImage === 'function' && base)
      ? getPokemonImage(base)
      : (pkmId ? ((typeof window !== 'undefined' && window.location && window.location.pathname && window.location.pathname.includes('/app/')) ? `../assets/pokemon/${pkmId}.png` : `assets/pokemon/${pkmId}.png`) : '');
    const pkmName = draft
      ? ((typeof window !== 'undefined' && window.I18N && typeof window.I18N.getPokemonName === 'function')
        ? (base ? window.I18N.getPokemonName(base) : window.I18N.getPokemonName(draft.name || ''))
        : (draft.name || ''))
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_unrecognized') : undefined) ?? '無法辨識截圖');
    const nickHtml = (draft && draft.nickname)
      ? `<span class="box-summary-nick">(${escapeHtml(draft.nickname)})</span>`
      : '';
    const lvText = (draft && draft.level) ? `Lv.${Number(draft.level)}` : '--';

    const natName = (draft && draft.nature)
      ? ((typeof window !== 'undefined' && window.I18N && typeof window.I18N.getNatureName === 'function')
        ? window.I18N.getNatureName(draft.nature)
        : draft.nature)
      : '';

    const statusMetaMap = {
      add: {
        cls: 'is-add',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_add') : undefined) ?? '新增'
      },
      overwrite: {
        cls: 'is-overwrite',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_overwrite') : undefined) ?? '覆蓋更新'
      },
      auto_pass: {
        cls: 'is-autopass',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_autopass') : undefined) ?? '100% 相同（略過）'
      },
      skipped: {
        cls: 'is-skipped',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_skipped') : undefined) ?? '已略過'
      },
      failed: {
        cls: 'is-failed',
        label: (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_status_failed') : undefined) ?? '辨識失敗'
      }
    };
    const meta = statusMetaMap[entry.action] || statusMetaMap.skipped;
    const diffHint = _buildSummaryDiffHint(entry);
    const editLabel = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_edit_btn') : undefined) ?? '編輯';
    const canToggle = !!(draft && (entry.action === 'add' || entry.action === 'overwrite' || entry.action === 'skipped'));
    const toggleLabel = (entry.action === 'skipped')
      ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_restore_btn') : undefined) ?? '恢復')
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_skip_btn') : undefined) ?? '略過');
    const rowMutedCls = (entry.action === 'auto_pass' || entry.action === 'skipped') ? ' is-muted' : '';

    return `
      <div class="box-summary-row${rowMutedCls}" data-summary-idx="${idx}">
        <div class="box-summary-row-main" data-summary-edit="${idx}" role="button" tabindex="0">
          <div class="box-summary-avatar-wrap">
            ${avatarUrl
              ? `<img src="${avatarUrl}" class="box-summary-avatar" width="40" height="40" alt="${escapeHtml(pkmName)}" loading="lazy" decoding="async">`
              : `<span class="box-summary-avatar-fallback">?</span>`}
            <span class="box-summary-lv">${escapeHtml(lvText)}</span>
          </div>
          <div class="box-summary-info">
            <div class="box-summary-top-line">
              <span class="box-summary-name">${escapeHtml(pkmName)}</span>
              ${nickHtml}
              <span class="box-summary-status-badge ${meta.cls}">${escapeHtml(meta.label)}</span>
            </div>
            <div class="box-summary-meta-line">
              ${_renderSummaryIngIcons(draft)}
              ${natName ? `<span class="box-summary-nature">${escapeHtml(natName)}</span>` : ''}
              ${diffHint ? `<span class="box-summary-diff-hint">${escapeHtml(diffHint)}</span>` : ''}
              ${(!draft && entry.fileName) ? `<span class="box-summary-fname">${escapeHtml(entry.fileName)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="box-summary-row-actions">
          <button type="button" class="box-summary-row-btn is-edit" data-summary-edit="${idx}">${escapeHtml(editLabel)}</button>
          ${canToggle ? `<button type="button" class="box-summary-row-btn is-toggle" data-summary-toggle="${idx}">${escapeHtml(toggleLabel)}</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderBatchSummaryModal() {
    const session = _activeBatchSession;
    const modal = _ensureBatchSummaryModalEl();
    if (!session || !modal) return;

    const counts = _getBatchSummaryCounts(session);
    const pendingWrites = counts.add + counts.overwrite;
    const totalCount = session.stagedItems.length;

    const titleText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_title') : undefined) ?? '上傳結果總覽與最終確認';
    const descText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_desc') : undefined)
      ?? '目前僅暫存於本機尚未寫入倉庫；點選任一寶可夢可編輯修正，確認後按送出才會正式寫入。';
    const discardText = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_discard') : undefined) ?? '放棄本次上傳';
    const commitText = pendingWrites > 0
      ? ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_commit', { count: pendingWrites }) : undefined) ?? `確認送出寫入倉庫 (${pendingWrites} 筆)`)
      : ((typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_close_no_change') : undefined) ?? '完成關閉（無需寫入）');

    const statChips = [];
    const totalLbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_total', { count: totalCount }) : undefined) ?? `共 ${totalCount} 張`;
    statChips.push(`<span class="box-summary-stat-chip is-total">${escapeHtml(totalLbl)}</span>`);
    if (counts.add > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_add', { count: counts.add }) : undefined) ?? `新增 ${counts.add}`;
      statChips.push(`<span class="box-summary-stat-chip is-add">${escapeHtml(lbl)}</span>`);
    }
    if (counts.overwrite > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_overwrite', { count: counts.overwrite }) : undefined) ?? `更新 ${counts.overwrite}`;
      statChips.push(`<span class="box-summary-stat-chip is-overwrite">${escapeHtml(lbl)}</span>`);
    }
    if (counts.autoPass > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_autopass', { count: counts.autoPass }) : undefined) ?? `100% 相同 ${counts.autoPass}`;
      statChips.push(`<span class="box-summary-stat-chip is-autopass">${escapeHtml(lbl)}</span>`);
    }
    if (counts.skipped > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_skipped', { count: counts.skipped }) : undefined) ?? `已略過 ${counts.skipped}`;
      statChips.push(`<span class="box-summary-stat-chip is-skipped">${escapeHtml(lbl)}</span>`);
    }
    if (counts.failed > 0) {
      const lbl = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_stat_failed', { count: counts.failed }) : undefined) ?? `失敗 ${counts.failed}`;
      statChips.push(`<span class="box-summary-stat-chip is-failed">${escapeHtml(lbl)}</span>`);
    }

    const rowsHtml = session.stagedItems.map((entry, idx) => _renderBatchSummaryRowHtml(entry, idx)).join('');

    modal.innerHTML = `
      <div class="box-modal-dialog box-summary-dialog">
        <div class="box-summary-header">
          <div class="box-summary-header-text">
            <h3 class="box-summary-title">${escapeHtml(titleText)}</h3>
            <p class="box-summary-desc">${escapeHtml(descText)}</p>
          </div>
          <div class="box-summary-stats">${statChips.join('')}</div>
        </div>
        <div class="box-summary-body">
          <div class="box-batch-summary-list" id="box-batch-summary-list">${rowsHtml}</div>
        </div>
        <div class="box-summary-footer">
          <button type="button" id="box-summary-discard-btn" class="conflict-btn conflict-btn-cancel box-summary-discard-btn">${escapeHtml(discardText)}</button>
          <button type="button" id="box-summary-commit-btn" class="conflict-btn conflict-btn-primary box-summary-commit-btn">${escapeHtml(commitText)}</button>
        </div>
      </div>
    `;

    // Bind row edit & skip/restore buttons
    if (typeof modal.querySelectorAll === 'function') {
      modal.querySelectorAll('[data-summary-edit]').forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(el.getAttribute('data-summary-edit'), 10);
          if (!isNaN(idx)) editBatchSummaryItem(idx);
        };
        if (el.getAttribute('role') === 'button') {
          el.onkeydown = (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const idx = parseInt(el.getAttribute('data-summary-edit'), 10);
              if (!isNaN(idx)) editBatchSummaryItem(idx);
            }
          };
        }
      });

      modal.querySelectorAll('[data-summary-toggle]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-summary-toggle'), 10);
          if (!isNaN(idx)) toggleBatchSummaryItem(idx);
        };
      });
    }

    const discardBtn = typeof modal.querySelector === 'function' ? modal.querySelector('#box-summary-discard-btn') : null;
    if (discardBtn) {
      discardBtn.onclick = () => discardBatchSession();
    }

    const commitBtn = typeof modal.querySelector === 'function' ? modal.querySelector('#box-summary-commit-btn') : null;
    if (commitBtn) {
      commitBtn.onclick = () => {
        if (pendingWrites > 0) {
          commitBatchSession();
        } else {
          discardBatchSession(true);
        }
      };
    }

    modal.onclick = (e) => {
      if (e.target === modal && pendingWrites === 0) {
        discardBatchSession(true);
      }
    };
  }

  function openBatchSummaryModal() {
    const session = _activeBatchSession;
    const modal = _ensureBatchSummaryModalEl();
    if (!session || !modal) return;
    session.phase = 'summary';
    session.editingSummaryIndex = -1;
    renderBatchSummaryModal();
    if (typeof window.prepareOverlayOpen === 'function') window.prepareOverlayOpen(modal);
    if (modal.style) modal.style.display = 'flex';
    if (document.body && document.body.classList && typeof document.body.classList.add === 'function') {
      document.body.classList.add('modal-open');
    }
    if (typeof window.portalMobileOverlays === 'function') window.portalMobileOverlays(modal);
  }

  function closeBatchSummaryModal(keepBackdropState) {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('box-batch-summary-modal');
    if (!modal) return;
    if (keepBackdropState) {
      if (modal.style) modal.style.display = 'none';
      return;
    }
    const done = () => {
      if (document.body && document.body.classList && typeof document.body.classList.remove === 'function') {
        document.body.classList.remove('modal-open');
      }
      if (typeof window.syncOverlayOpenState === 'function') window.syncOverlayOpenState();
    };
    if (typeof window.animateOverlayClose === 'function') {
      window.animateOverlayClose(modal, done);
    } else {
      if (modal.style) modal.style.display = 'none';
      done();
    }
  }

  function toggleBatchSummaryItem(idx) {
    const session = _activeBatchSession;
    if (!session || !session.stagedItems || !session.stagedItems[idx]) return;
    const entry = session.stagedItems[idx];
    if (!entry.draftData) return;
    if (entry.action === 'skipped') {
      entry.action = entry.targetUid ? 'overwrite' : 'add';
    } else if (entry.action === 'add' || entry.action === 'overwrite') {
      entry.action = 'skipped';
    }
    renderBatchSummaryModal();
  }

  function editBatchSummaryItem(idx) {
    const session = _activeBatchSession;
    if (!session || !session.stagedItems || !session.stagedItems[idx]) return;
    const entry = session.stagedItems[idx];
    session.editingSummaryIndex = idx;
    session.awaitingEditClose = true;
    session.savedCurrentEdit = false;
    session.currentEditIsOverwrite = !!entry.targetUid;
    session.currentTargetUid = entry.targetUid || '';
    session.currentExistingSnapshot = entry.existingSnapshot || null;

    closeBatchSummaryModal(true);

    const editPayload = entry.draftData
      ? Object.assign({}, entry.draftData, {
          uid: entry.targetUid || '',
          _isConflictEditOverwrite: !!entry.targetUid
        })
      : null;
    openBoxEditModal(editPayload, entry.imgSrc || null);
  }

  function commitBatchSession() {
    const session = _activeBatchSession;
    if (!session || session.finished) return { added: 0, upgraded: 0, skipped: 0 };

    let addedCount = 0;
    let upgradedCount = 0;
    let skippedCount = 0;
    const toAdd = [];

    session.stagedItems.forEach((entry) => {
      if (entry.action === 'overwrite' && entry.draftData) {
        const targetUid = entry.targetUid || entry.draftData.uid;
        const idx = targetUid ? userBox.findIndex(p => p.uid === targetUid) : -1;
        const now = Date.now();
        if (idx !== -1) {
          const prev = userBox[idx];
          userBox[idx] = Object.assign({}, entry.draftData, {
            uid: prev.uid,
            createdAt: prev.createdAt || now,
            updatedAt: now
          });
        } else {
          const fresh = Object.assign({}, entry.draftData, {
            uid: targetUid || ('pkm_' + now + '_' + Math.random().toString(36).substr(2, 6)),
            createdAt: now,
            updatedAt: now
          });
          userBox.unshift(fresh);
        }
        upgradedCount++;
      } else if (entry.action === 'add' && entry.draftData) {
        toAdd.push(entry.draftData);
        addedCount++;
      } else {
        skippedCount++;
      }
    });

    // 保留上傳順序寫入最前方
    const baseNow = Date.now();
    for (let i = toAdd.length - 1; i >= 0; i--) {
      const draft = toAdd[i];
      const fresh = Object.assign({}, draft, {
        uid: 'pkm_' + (baseNow + i) + '_' + Math.random().toString(36).substr(2, 6),
        createdAt: baseNow + i,
        updatedAt: baseNow + i
      });
      userBox.unshift(fresh);
    }

    session.finished = true;
    _activeBatchSession = null;
    _clearEditModalBatchBar();
    closeBatchSummaryModal();

    if (typeof _scheduleOcrWorkerRelease === 'function') {
      _scheduleOcrWorkerRelease();
    }

    if (addedCount > 0 || upgradedCount > 0) {
      if (typeof saveUserBox === 'function') saveUserBox();
      if (typeof renderBox === 'function') renderBox();
    }

    if (typeof showBoxToast === 'function') {
      const summary = (typeof window !== 'undefined' ? window.I18N?.t?.('box.ocr_batch_summary', {
        added: addedCount,
        upgraded: upgradedCount,
        skipped: skippedCount
      }) : undefined) ?? `成功入庫 ${addedCount} 隻，升級更新 ${upgradedCount} 隻，略過 ${skippedCount} 隻。`;
      showBoxToast(
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_committed_title') : undefined) ?? '倉庫寫入完成！',
        summary,
        (addedCount > 0 || upgradedCount > 0) ? 'success' : 'info'
      );
    }

    return { added: addedCount, upgraded: upgradedCount, skipped: skippedCount };
  }

  function discardBatchSession(silentNoChange) {
    const session = _activeBatchSession;
    _activeBatchSession = null;
    _clearEditModalBatchBar();
    if (session) session.finished = true;
    closeBatchSummaryModal();
    if (typeof _scheduleOcrWorkerRelease === 'function') {
      _scheduleOcrWorkerRelease();
    }
    if (!silentNoChange && typeof showBoxToast === 'function') {
      showBoxToast(
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_discarded_title') : undefined) ?? '已取消本次上傳',
        (typeof window !== 'undefined' ? window.I18N?.t?.('box.ui_summary_discarded_desc') : undefined) ?? '未對寶可夢倉庫與雲端資料庫進行任何變更。',
        'info'
      );
    }
  }
