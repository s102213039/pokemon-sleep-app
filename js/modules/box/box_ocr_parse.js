    const _FALLBACK_BOX_OCR_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

    function _getBoxOcrCaps() {
      const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
                 (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
      return (gc && typeof gc.getCaps === 'function') ? gc.getCaps() : _FALLBACK_BOX_OCR_CAPS;
    }

    const clean = normalizeOcrText(text);

    // 1. 等級預先萃取 (優先從 [BIN_LV] 獨立數字切片與 [NAME] 讀取；嚴禁經 normalizeOcrText 避免 5->S 截斷)
    let level = 30;
    let foundLevel = false;
    const caps = _getBoxOcrCaps();
    const maxAllowedLvl = Math.min(caps.THEORETICAL_MAX_LEVEL || 100, (caps.POKEMON_LEVEL_CAP || 70) + 5);
    const fixLvTok = (tok) => tok.replace(/\s+/g, '').replace(/[〇。○oOQD]/g, '0').replace(/[Il|!]/g, '1').replace(/[Zz]/g, '2').replace(/[$Ss]/g, '5').replace(/b/g, '6').replace(/B/g, '8').replace(/[gq]/g, '9');
    const extractLvSeg = (rawSeg, allowBare) => {
      if (!rawSeg) return null;
      const fixed = rawSeg.replace(/((?:L\.?\s*v|LV|1v|iv|v)\.?\s*)([0-9$SsOoIl|!BQDZzgq〇。○\s]{1,5})/gi, (_, pfx, tok) => pfx + fixLvTok(tok));
      const mPfx = fixed.match(/(?:L\.?\s*v|LV|1v|iv|v)\.?\s*(\d{1,3})/i);
      if (mPfx) { const v = parseInt(mPfx[1], 10); if (v >= 1 && v <= maxAllowedLvl) return v; }
      if (allowBare) {
        const bare = fixLvTok(rawSeg).match(/(\d{1,2})/);
        if (bare) { const v = parseInt(bare[1], 10); if (v >= 1 && v <= maxAllowedLvl) return v; }
      } else {
        const mBare = fixed.replace(/(\d)\s+(?=\d)/g, '$1').match(/\b(\d{1,2})\b/);
        if (mBare) { const v = parseInt(mBare[1], 10); if (v >= 1 && v <= maxAllowedLvl) return v; }
      }
      return null;
    };
    const binLvMatch = text.match(/\[BIN_LV\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const nameSecMatch = text.match(/\[NAME\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const lvFromBin = binLvMatch ? extractLvSeg(binLvMatch[1], true) : null;
    const lvFromName = nameSecMatch ? extractLvSeg(nameSecMatch[1], false) : null;
    // 若 [BIN_LV] 與 [NAME] 同時有值且其中一方為 2 位數 (例如 50/60) 而另一方疑似截斷成 1 位數 (5/6)，優先取 2 位數
    if (lvFromBin != null && lvFromName != null && lvFromBin < 10 && lvFromName >= 10 && Math.floor(lvFromName / 10) === lvFromBin) {
      level = lvFromName; foundLevel = true;
    } else if (lvFromBin != null) {
      level = lvFromBin; foundLevel = true;
    } else if (lvFromName != null) {
      level = lvFromName; foundLevel = true;
    }
    if (!foundLevel) {
      const hasStructuredSections = /\[MAINSKILL\]/i.test(text);
      const mainSkillIdx = text.indexOf('[MAINSKILL]') !== -1 ? text.indexOf('[MAINSKILL]') : (text.indexOf('健美') !== -1 ? text.indexOf('健美') : (text.indexOf('料理') !== -1 ? text.indexOf('料理') : -1));
      const headerPart = mainSkillIdx > 0 ? text.substring(0, mainSkillIdx) : text;
      const lvFromHeader = extractLvSeg(headerPart, false);
      if (lvFromHeader != null) {
        level = lvFromHeader; foundLevel = true;
      } else if (!hasStructuredSections) {
        const lvAny = extractLvSeg(text, false);
        if (lvAny != null) { level = lvAny; foundLevel = true; }
      }
    }

    // 2. 寶可夢名稱智能交叉比對 (優先鎖定 [NAME] 獨立區塊，再以主技能唯一性＋進化階段加權)
    let bestPkm = null;
    let maxScore = -1;
    const cleanNameSec = nameSecMatch ? normalizeOcrText(nameSecMatch[1]) : '';

    // 階段 1：快速路徑 — 優先比對完整名稱符合項 (若 [NAME] 獨立區塊直接命中給予壓倒性權重)
    for (const p of allPokemons) {
      const cleanName = p._cleanName || (p._cleanName = normalizeOcrText(p.name_cn || ''));
      const inNameSec = !!(cleanName && cleanNameSec && cleanNameSec.includes(cleanName));
      if (cleanName && (inNameSec || clean.includes(cleanName))) {
        let score = (inNameSec ? 600 : 200) + cleanName.length * 20;
        const cleanMainSkill = p._cleanMainSkill || (p._cleanMainSkill = normalizeOcrText(p.main_skill || ''));
        if (cleanMainSkill) {
          const skillBase = p._skillBase || (p._skillBase = cleanMainSkill.split('(')[0]);
          const skillSub = p._skillSub || (p._skillSub = cleanMainSkill.includes('(') ? cleanMainSkill.split('(')[1].replace(')', '') : '');
          if (clean.includes(cleanMainSkill)) {
            score += 120;
          } else if (skillBase && skillBase.length >= 2 && clean.includes(skillBase)) {
            score += 70;
          }
          if (skillSub && clean.includes(skillSub)) {
            score += 50;
          }
        }
        if (p.specialty && clean.includes(p.specialty)) score += 25;
        if (level >= 25 && p.is_final === '〇') score += 15;

        if (score > maxScore) {
          maxScore = score;
          bestPkm = p;
        }
      }
    }

    // 階段 2：模糊路徑 — 若全文未完全命中任何寶可夢名稱，優先在 [NAME] 區塊做子字串對齊
    if (!bestPkm) {
      const fuzzyTarget = cleanNameSec.length >= 2 ? cleanNameSec : clean;
      for (const p of allPokemons) {
        let score = 0;
        const cleanName = p._cleanName || (p._cleanName = normalizeOcrText(p.name_cn || ''));
        const cleanMainSkill = p._cleanMainSkill || (p._cleanMainSkill = normalizeOcrText(p.main_skill || ''));

        for (let len = cleanName.length - 1; len >= 2; len--) {
          for (let i = 0; i <= cleanName.length - len; i++) {
            const sub = cleanName.substr(i, len);
            if (fuzzyTarget.includes(sub)) {
              score += len * 50;
              break;
            }
          }
        }
        let common = 0;
        for (const char of cleanName) {
          if (fuzzyTarget.includes(char)) common++;
        }
        if (common >= 1) score += common * 20;

        if (cleanMainSkill) {
          const skillBase = p._skillBase || (p._skillBase = cleanMainSkill.split('(')[0]);
          const skillSub = p._skillSub || (p._skillSub = cleanMainSkill.includes('(') ? cleanMainSkill.split('(')[1].replace(')', '') : '');
          if (clean.includes(cleanMainSkill)) {
            score += 120;
          } else if (skillBase && skillBase.length >= 2 && clean.includes(skillBase)) {
            score += 70;
          }
          if (skillSub && clean.includes(skillSub)) {
            score += 50;
          }
        }

        if (p.specialty && clean.includes(p.specialty)) score += 25;
        if (level >= 25 && p.is_final === '〇') score += 15;

        if (score > maxScore) {
          maxScore = score;
          bestPkm = p;
        }
      }
    }

    // 2.5 主技能等級萃取 (通用文字掃描引擎，支援全螢幕文字或 Composite 切片文字)
    let skillLevel = null;
    let foundSkillLevel = false;
    const maxAllowedSkillLvl = bestPkm && bestPkm.main_skill ? getMainSkillMaxLevel(bestPkm.main_skill) : 8;

    // 通用等級正則表達式與副技能/食材里程碑排除規則
    const msLevelRegex = /(?:Lv\.?|LV|tv\.?|1v\.?|lv\.?|iv\.?|v\.?|y\.?|等級|等|Level)\s*([1-8])\b/i;
    const milestoneLvRegex = /Lv\.?\s*(?:10|25|30|50|60|70|75|80|100)\b/i;

    // A. 優先檢查 [MAINSKILL_LV] 專屬等級標籤 (若有)
    const msLvSectionMatch = text.match(/\[MAINSKILL_LV\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i) || text.match(/\[MAINSKILL_LV\]([\s\S]*?)(?:\[|$)/i);
    if (msLvSectionMatch) {
      const msLvText = msLvSectionMatch[1];
      const mLvl = msLvText.match(msLevelRegex) || msLvText.match(/(?:^|\D)([1-8])(?:\D|$)/);
      if (mLvl) {
        const parsedLvl = parseInt(mLvl[1], 10);
        if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
          skillLevel = parsedLvl;
          foundSkillLevel = true;
        }
      }
    }

    // B. 檢查 [MAINSKILL] 切片標籤區塊 (支援水平切片文字)
    if (!foundSkillLevel) {
      const msSectionMatch = text.match(/\[MAINSKILL\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i) || text.match(/\[MAINSKILL\]([\s\S]*?)(?:\[|$)/i);
      if (msSectionMatch) {
        const msText = msSectionMatch[1];
        const msLines = msText.split('\n').map(l => l.trim()).filter(Boolean);
        for (let idx = 0; idx < msLines.length; idx++) {
          const line = msLines[idx];
          const normLine = normalizeOcrText(line);
          // 排除說明中的數量 (如 8個、5點、200能量)
          if (line.match(/\d+\s*(?:個|點|能量|點數)/) && !msLevelRegex.test(line)) continue;

          const mLvl = line.match(msLevelRegex) || normLine.match(/Lv\.?([1-8])$/i) || line.match(/(?:[SML\)\]]|\b)\s*([1-8])$/);
          if (mLvl) {
            const parsedLvl = parseInt(mLvl[1], 10);
            if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
              skillLevel = parsedLvl;
              foundSkillLevel = true;
              break;
            }
          }
        }
        // 切片區塊內換行兜底 (純數字 1-8 單獨一行)
        if (!foundSkillLevel) {
          for (const line of msLines) {
            const mNum = line.match(/^\s*([1-8])\s*$/);
            if (mNum) {
              const parsedLvl = parseInt(mNum[1], 10);
              if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
                skillLevel = parsedLvl;
                foundSkillLevel = true;
                break;
              }
            }
          }
        }
      }
    }

    // C. 通用全文本語意掃描引擎 (支援整張截圖 OCR 文字，無像素座標硬編碼)
    if (!foundSkillLevel) {
      const allOcrLines = text.split('\n');
      const mainSkillKeywords = ['料理', '食材', '能量', '活力', '幫手', '金幣', '碎片', '揮指', '健美', '填充', '怪力', '療癒', '磁鐵', '下一次', '卡比獸', '增加', '獲得', 'skill', 'Skill'];
      if (bestPkm && bestPkm.main_skill) {
        const ms = bestPkm.main_skill;
        mainSkillKeywords.push(ms);
        mainSkillKeywords.push(ms.replace(/[SML]$/i, ''));
        if (ms.includes('(')) mainSkillKeywords.push(ms.split('(')[0]);
        if (ms.includes('（')) mainSkillKeywords.push(ms.split('（')[0]);
      }

      // 階段 1：掃描包含主技能語意關鍵字之行，及其上下相鄰行 (處理 OCR 斷行或位移)
      for (let i = 0; i < allOcrLines.length; i++) {
        const line = allOcrLines[i];
        const normLine = normalizeOcrText(line);
        if (normLine.includes('SP') || (bestPkm && normLine.includes(bestPkm.name_cn))) continue;
        if (normLine.includes('持有上限') || normLine.includes('幫忙間隔') || normLine.includes('性格')) continue;
        if (milestoneLvRegex.test(normLine)) continue;

        const hasKeyword = mainSkillKeywords.some(kw => kw && (line.includes(kw) || normLine.includes(kw)));
        if (hasKeyword) {
          // 先查同本行 (排除技能說明內數量干擾)
          if (!line.match(/\d+\s*(?:個|點|能量|點數)/) || msLevelRegex.test(line)) {
            let mLvl = line.match(msLevelRegex) || normLine.match(/Lv\.?([1-8])$/i) || line.match(/(?:[SML\)\]]|\b)\s*([1-8])$/);
            if (mLvl) {
              const parsedLvl = parseInt(mLvl[1], 10);
              if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
                skillLevel = parsedLvl;
                foundSkillLevel = true;
                break;
              }
            }
          }

          // 同行若無等級，檢查前後相鄰窗口 [i-2 .. i+2] 行 (OCR 常常把技能名放一行、Lv. X 放下一行或隔行)
          for (const offset of [1, -1, 2, -2]) {
            const idx = i + offset;
            if (idx >= 0 && idx < allOcrLines.length) {
              const adjLine = allOcrLines[idx];
              const adjNorm = normalizeOcrText(adjLine);
              if (adjNorm.includes('SP') || milestoneLvRegex.test(adjNorm)) continue;
              if (bestPkm && adjNorm.includes(bestPkm.name_cn)) continue;
              if (adjNorm.includes('持有上限') || adjNorm.includes('幫忙間隔') || adjNorm.includes('性格')) continue;
              if (adjLine.match(/\d+\s*(?:個|點|能量|點數)/) && !msLevelRegex.test(adjLine)) continue;

              const mAdj = adjLine.match(msLevelRegex) || adjNorm.match(/Lv\.?([1-8])$/i) || adjLine.match(/^\s*([1-8])\s*$/);
              if (mAdj) {
                const parsedLvl = parseInt(mAdj[1], 10);
                if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
                  skillLevel = parsedLvl;
                  foundSkillLevel = true;
                  break;
                }
              }
            }
          }
          if (foundSkillLevel) break;
        }
      }

      // 階段 2：全文過濾兜底 (避開寶可夢自身等級、SP、持有上限、副技能/食材里程碑等級與說明數量)
      if (!foundSkillLevel) {
        for (const line of allOcrLines) {
          const normLine = normalizeOcrText(line);
          if (normLine.includes('SP') || (bestPkm && normLine.includes(bestPkm.name_cn))) continue;
          if (normLine.includes('持有上限') || normLine.includes('幫忙間隔') || normLine.includes('性格')) continue;
          if (milestoneLvRegex.test(normLine)) continue;
          if (level && line.includes(String(level))) continue;
          if (line.match(/\d+\s*(?:個|點|能量|點數)/) && !msLevelRegex.test(line)) continue;

          const mLvl = line.match(msLevelRegex) || normLine.match(/Lv\.?([1-8])$/i);
          if (mLvl) {
            const parsedLvl = parseInt(mLvl[1], 10);
            if (parsedLvl >= 1 && parsedLvl <= maxAllowedSkillLvl) {
              skillLevel = parsedLvl;
              foundSkillLevel = true;
              break;
            }
          }
        }
      }
    }

    // 2.6 持有上限萃取 (優先鎖定 [CARRY_NUM] 區塊，避免誤抓 [MAINSKILL] 說明裡的「X 個食材」)
    let ocrCarry = null;
    const carrySecMatch = text.match(/\[CARRY_NUM\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const carrySearchSrc = carrySecMatch ? carrySecMatch[1] : text.replace(/\[MAINSKILL\][\s\S]*?(?=\n\s*\[[A-Z0-9_:]+\]|$)/i, '');
    const mCarry = carrySearchSrc.match(/持有上限\s*(\d{1,2})\s*個?/) ||
                   carrySearchSrc.match(/(\d{1,2})\s*個/) ||
                   normalizeOcrText(carrySearchSrc).match(/持有上限(\d{1,2})/) ||
                   normalizeOcrText(carrySearchSrc).match(/(\d{1,2})個/) ||
                   (carrySecMatch ? carrySecMatch[1].match(/\b(\d{1,2})\b/) : null);
    if (mCarry) {
      const parsedCarry = parseInt(mCarry[1], 10);
      if (parsedCarry >= 5 && parsedCarry <= 120) {
        ocrCarry = parsedCarry;
      }
    }

    // 3. 性格辨識 (優先鎖定 [NATURE] 獨立切片，避免跨區誤抓寶可夢名或技能說明文字)
    const natureSecMatch = text.match(/\[NATURE\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
    const natureSecClean = natureSecMatch ? normalizeOcrText(natureSecMatch[1]) : '';
    const isMintOrNeutral = (natureSecClean || clean).includes('沒有性格') || (natureSecClean || clean).includes('没有性格') || (natureSecClean || clean).includes('特色') || (natureSecClean || clean).includes('带载') || (natureSecClean || clean).includes('帶來');
    let nature = '坦率';
    let nameMatched = false;
    let cleanseMint = false;

    const neutralNatures = ['害羞', '認真', '勤奮', '浮躁', '坦率'];
    const natureLine = text.split('\n').find(l => l.includes('性格')) || '';
    const natureSearchTarget = natureSecClean || (natureLine ? normalizeOcrText(natureLine) : clean);

    let matchedNatureObj = null;
    for (const n of NATURE_DATA) {
      if (natureSearchTarget.includes(n.name)) {
        matchedNatureObj = n;
        break;
      }
    }
    // 若在性格行未精確找到，再搜尋全文 (避開單字誤判)
    if (!matchedNatureObj) {
      for (const n of NATURE_DATA) {
        if (clean.includes(n.name)) {
          matchedNatureObj = n;
          break;
        }
      }
    }

    if (matchedNatureObj) {
      nature = matchedNatureObj.name;
      nameMatched = true;
      if (isMintOrNeutral) {
        if (neutralNatures.includes(matchedNatureObj.name)) {
          cleanseMint = false;
        } else {
          // 非中性性格（如「慎重」、「爽朗」）且文字顯示「沒有性格帶來的特色」：使用淨白薄荷消除個性效果，保留原性格名稱
          cleanseMint = true;
        }
      }
    } else if (isMintOrNeutral) {
      // 找不到明確性格名稱但有「沒有性格帶來的特色」：預設中性「坦率」
      nature = '坦率';
      cleanseMint = false;
      nameMatched = true;
    } else if (!nameMatched) {
      function getStatType(str) {
        if (str.includes('提升') || str.match(/[SML]$/i)) return null;
        if (str.includes('食材發現率') || str.includes('食材發現') || str.includes('僵材') || str.includes('僵堵')) return 'ingredient';
        if (str.includes('主技能發動機率') || str.includes('主技能發動') || str.includes('主技能')) return 'skill';
        if (str.includes('活力回復量') || str.includes('活力回復') || str.includes('活力') || str.includes('洗衣')) return 'energy';
        if (str.includes('EXP獲得量') || str.includes('EXP獲得') || str.includes('EXP') || str.includes('交得')) return 'exp';
        if (str.includes('幫忙速度') || str.includes('忙速度') || str.includes('幫速') || str.includes('圭尺')) return 'speed';
        return null;
      }

      const allLines = text.split('\n').map(normalizeOcrText).filter(Boolean);
      const natureLines = allLines.slice(-6); // 取底部性格卡相關行
      let buffStat = null;
      let debuffStat = null;

      for (const line of natureLines) {
        const st = getStatType(line);
        if (!st) continue;
        if (!buffStat) {
          buffStat = st;
        } else if (!debuffStat && st !== buffStat) {
          debuffStat = st;
        }
      }

      if (buffStat && debuffStat) {
        const match = NATURE_DATA.find(n => n.buffType === buffStat && n.debuffType === debuffStat);
        if (match) nature = match.name;
      }
    }

    // 4. 副技能 5 個插槽精準提取 (支援區塊分段與階層式色彩比對)
    const subskills = [];
    const used = new Set();

    const slotHeaderRegex = /(?:===|\[)S[L1I][O0]T([1-5])(?::([a-z]+))?(?:===|\])/i;
    if (slotHeaderRegex.test(text)) {
      const sections = text.split(/(?=(?:===|\[)S[L1I][O0]T[1-5])/i);
      for (const sec of sections) {
        const m = sec.match(slotHeaderRegex);
        if (m) {
          const slotIdx = parseInt(m[1], 10) - 1;
          const tier = m[2] ? m[2].toLowerCase() : (meta && meta.slotTiers ? meta.slotTiers[slotIdx] : null);
          const secText = sec.replace(slotHeaderRegex, '').trim();
          const matched = matchSubskillTextWithTier(normalizeOcrText(secText), tier);
          if (matched && !used.has(matched)) {
            subskills[slotIdx] = matched;
            used.add(matched);
          }
        }
      }
    }

    if (subskills.filter(Boolean).length < 5) {
      function matchLineToSubskill(line) {
        if (!line) return null;
        if (line.includes('回復量') || line.includes('發現率') || line.includes('獲得量') || line.includes('發動機率')) return null;
        if (line.includes('隨機') || line.includes('效果') || line.includes('移動') || line.includes('每29分') || line.includes('不僅如此')) return null;
        if (line.includes('能量') || line.includes('回復活力') || line.includes('點數') || line.includes('增加') || line.includes('成功')) return null;
        if (/^Lv\.?\s*\d+$/i.test(line) || /^LV\s*\d+$/i.test(line)) return null;

        const c = normalizeOcrText(line)
          .replace(/[5$]/g, 'S')
          .replace(/知$/g, 'M')
          .replace(/W$/g, 'M')
          .replace(/!/g, '');

        let best = null;
        let maxS = -1;

        for (const sk of SUBSKILLS_DATA) {
          let s = 0;
          const cleanSk = normalizeOcrText(sk.name);
          if (c.includes(cleanSk)) {
            s = 100;
          } else {
            const lastChar = cleanSk.slice(-1);
            const baseSk = cleanSk.slice(0, -1);
            if (c.includes(baseSk)) {
              s = 65;
              if (c.includes(lastChar)) s += 30;
            } else {
              let overlap = 0;
              for (const char of cleanSk) {
                if (c.includes(char)) overlap++;
              }
              if (overlap >= 3) {
                s = overlap * 15;
                if (c.includes(lastChar)) s += 15;
              }
            }
          }
          if (s > maxS) {
            maxS = s;
            best = sk.name;
          }
        }
        return maxS >= 50 ? best : null;
      }

      const rawLines = text.split('\n').map(l => l.trim()).filter(Boolean);
      const existing = new Set(subskills.filter(Boolean));
      const extractedList = [];

      for (const line of rawLines) {
        if (line.includes('健美') || line.includes('料理輔助') || line.includes('食材獲取') || line.includes('能量填充') || line.includes('活力療癒') || line.includes('活力填充') || line.includes('幫手支援') || line.includes('料理強化') || line.includes('夢之碎片獲取') || line.includes('揮指') || line.includes('技能複製')) continue;
        if ((line.includes('持有上限') && !line.includes('提升')) || line.includes('料理漂亮') || line.includes('持續到')) continue;
        if (line.includes('SP') || (line.includes('個') && !line.includes('提升'))) continue;

        const matched = matchLineToSubskill(line);
        if (matched && !existing.has(matched)) {
          extractedList.push(matched);
          existing.add(matched);
        }
      }

      let extractIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (!subskills[i] && extractIdx < extractedList.length) {
          subskills[i] = extractedList[extractIdx++];
        }
      }
    }

    const finalSubskills = subskills.filter(Boolean);

    // 依據持有上限反推睡飽飽獎章
    const deducedRibbon = deduceRibbonFromCarry(bestPkm, level, finalSubskills, ocrCarry);

    // 5. 解鎖食材組合 (結合合法食材庫、20 種標準食材多特徵空間比對、跨槽一致性與鎖定槽不變性)
    let ing1 = '';
    let ing2 = '';
    let ing3 = '';

    if (bestPkm && bestPkm.ingredients && bestPkm.ingredients.length > 0) {
      const classified = _classifyIngredientSlots(bestPkm, rgbSlots, level, foundLevel, text);
      ing1 = classified.ing1;
      ing2 = classified.ing2;
      ing3 = classified.ing3;
    }

    return {
      name: bestPkm ? bestPkm.name_cn : (allPokemons[0] ? allPokemons[0].name_cn : ''),
      pokemonId: bestPkm ? bestPkm.id : (allPokemons[0] ? allPokemons[0].id : ''),
      type: bestPkm ? bestPkm.type : (allPokemons[0] ? allPokemons[0].type : ''),
      specialty: bestPkm ? bestPkm.specialty : (allPokemons[0] ? allPokemons[0].specialty : ''),
      level,
      skillLevel: foundSkillLevel ? skillLevel : getEffectiveSkillLevel({ level, subskills: finalSubskills }, bestPkm),
      ribbon: deducedRibbon,
      nature,
      cleanseMint: !!cleanseMint,
      subskills: finalSubskills,
      ing1,
      ing2,
      ing3
    };
  }

  /* ─── 20 種標準食材候選評分器 (空間特徵 + 鎖定槽不變性 + 跨槽一致性 + 可選數量比對) ─── */
  function _scoreSlotVsTemplate(slot, ingName, isLocked, occludedRows) {
    const tpls = _getDecodedIngTemplates();
    const tpl = tpls[ingName];
    if (!tpl || !slot || !Array.isArray(slot.grid10) || slot.grid10.length < 300) return 0;
    const bg = (Array.isArray(slot.bg) && slot.bg.length === 3) ? slot.bg : _ING_CREAM_BG;
    const mask = _buildIngMask(isLocked, occludedRows);
    const fTpl = _computeIngGridFeatures(tpl, _ING_CREAM_BG, mask);
    let best = -999;
    for (let dy = 0; dy <= 2; dy++) {
      for (let dx = 0; dx <= 2; dx++) {
        const s = _simIngFeatures(_computeIngGridFeatures(_sliceGrid10To8(slot.grid10, dx, dy), bg, mask), fTpl, isLocked);
        if (s > best) best = s;
      }
    }
    return best;
  }

  function _compareSlotPair(slotA, slotB, isLocked, occludedRows) {
    if (!slotA || !slotB || !Array.isArray(slotA.grid10) || !Array.isArray(slotB.grid10)) return 0;
    const bgA = (Array.isArray(slotA.bg) && slotA.bg.length === 3) ? slotA.bg : _ING_CREAM_BG;
    const bgB = (Array.isArray(slotB.bg) && slotB.bg.length === 3) ? slotB.bg : _ING_CREAM_BG;
    const mask = _buildIngMask(isLocked, occludedRows);
    const fA = _computeIngGridFeatures(_sliceGrid10To8(slotA.grid10, 1, 1), bgA, mask);
    let best = -999;
    for (let dy = 0; dy <= 2; dy++) {
      for (let dx = 0; dx <= 2; dx++) {
        const s = _simIngFeatures(fA, _computeIngGridFeatures(_sliceGrid10To8(slotB.grid10, dx, dy), bgB, mask), isLocked);
        if (s > best) best = s;
      }
    }
    return best;
  }

  function _compareIngTemplates(nameA, nameB, isLocked, occludedRows) {
    if (nameA === nameB) return 1.0;
    const tpls = _getDecodedIngTemplates();
    const tA = tpls[nameA], tB = tpls[nameB];
    if (!tA || !tB) return 0.7;
    const mask = _buildIngMask(isLocked, occludedRows);
    return _simIngFeatures(_computeIngGridFeatures(tA, _ING_CREAM_BG, mask), _computeIngGridFeatures(tB, _ING_CREAM_BG, mask), isLocked);
  }

  function _parseOptionalIngQty(rgbSlots, text) {
    const out = [null, null, null];
    if (Array.isArray(rgbSlots)) {
      for (let i = 0; i < 3; i++) {
        const q = rgbSlots[i] && rgbSlots[i].qty;
        if (typeof q === 'number' && q >= 1 && q <= 25) out[i] = Math.round(q);
      }
    }
    if (text && /\[ING_QTY\]/i.test(text)) {
      const m = text.match(/\[ING_QTY\]([\s\S]*?)(?=\n\s*\[[A-Z0-9_:]+\]|$)/i);
      if (m) {
        const nums = (m[1].match(/\d{1,2}/g) || []).map(v => parseInt(v, 10)).filter(v => v >= 1 && v <= 25);
        for (let i = 0; i < Math.min(3, nums.length); i++) {
          if (out[i] == null) out[i] = nums[i];
        }
      }
    }
    if (text) {
      for (const sIdx of [1, 2]) {
        if (out[sIdx] != null) continue;
        const mS = text.match(new RegExp(`\\[ING_QTY_${sIdx + 1}\\]([\\s\\S]*?)(?=\\n\\s*\\[[A-Z0-9_:]+\\]|$)`, 'i'));
        if (mS) {
          const mNum = mS[1].match(/[xX×]?\s*(\d{1,2})/);
          if (mNum) { const v = parseInt(mNum[1], 10); if (v >= 1 && v <= 25) out[sIdx] = v; }
        }
      }
    }
    return out;
  }

  function _classifyIngredientSlots(bestPkm, rgbSlots, level, foundLevel, text) {
    const ings = bestPkm.ingredients;
    const ingA = ings[0].name;
    const ingB = ings[1] ? ings[1].name : ingA;
    const ingC = ings[2] ? ings[2].name : ingB;
    const ing1 = ingA;
    let ing2 = ingB, ing3 = ingA;

    if (!rgbSlots || rgbSlots.length < 3 || !rgbSlots[0] || !rgbSlots[1] || !rgbSlots[2]) {
      return { ing1, ing2, ing3 };
    }

    const c1 = rgbSlots[0], c2 = rgbSlots[1], c3 = rgbSlots[2];
    const hasRichGrid = Array.isArray(c1.grid10) && c1.grid10.length >= 300 &&
      Array.isArray(c2.grid10) && c2.grid10.length >= 300 &&
      Array.isArray(c3.grid10) && c3.grid10.length >= 300;
    const isLocked2 = (!!foundLevel && level < 30) || !!c2.hasLockBadge;
    const isLocked3 = (!!foundLevel && level < 60) || !!c3.hasLockBadge;

    if (hasRichGrid) {
      const qtys = _parseOptionalIngQty(rgbSlots, text);
      const occ1 = c1.occludedRows || 0;

      if (ingB === ingA) {
        ing2 = ingA;
      } else {
        let sA = _scoreSlotVsTemplate(c2, ingA, isLocked2, 0);
        let sB = _scoreSlotVsTemplate(c2, ingB, isLocked2, 0);
        if (occ1 <= 4) {
          const sim12 = _compareSlotPair(c1, c2, isLocked2, occ1);
          const mid12 = 0.5 * (0.97 + _compareIngTemplates(ingA, ingB, isLocked2, occ1));
          sA += ((!isLocked2 && occ1 <= 1) ? 0.22 : 0.10) * (sim12 - mid12);
        }
        const q2 = qtys[1];
        const l30A = ings[0] && ings[0].l30 ? parseInt(ings[0].l30, 10) : null;
        const l30B = ings[1] && ings[1].l30 ? parseInt(ings[1].l30, 10) : null;
        if (q2 != null && l30A != null && l30B != null && l30A !== l30B) {
          if (q2 === l30A) sA += 0.09;
          else if (q2 === l30B) sB += 0.09;
        }
        ing2 = sB > sA ? ingB : ingA;
      }

      const cands3 = [];
      for (const nm of [ingA, ingB, ingC]) if (nm && !cands3.includes(nm)) cands3.push(nm);
      if (cands3.length <= 1) {
        ing3 = cands3[0] || ingA;
      } else {
        const scores = {};
        for (const nm of cands3) scores[nm] = _scoreSlotVsTemplate(c3, nm, isLocked3, 0);
        let crossA = 0, cross2 = 0;
        if (occ1 <= 4) {
          const sim13 = _compareSlotPair(c1, c3, isLocked3, occ1);
          let maxOtherA = 0;
          for (const nm of cands3) if (nm !== ingA) maxOtherA = Math.max(maxOtherA, _compareIngTemplates(ingA, nm, isLocked3, occ1));
          crossA = ((!isLocked3 && occ1 <= 1) ? 0.18 : 0.08) * (sim13 - 0.5 * (0.97 + maxOtherA));
        }
        const sim23 = _compareSlotPair(c2, c3, isLocked2 || isLocked3, 0);
        let maxOther2 = 0;
        for (const nm of cands3) if (nm !== ing2) maxOther2 = Math.max(maxOther2, _compareIngTemplates(ing2, nm, isLocked2 || isLocked3, 0));
        cross2 = ((!isLocked2 && !isLocked3) ? 0.22 : ((isLocked2 && isLocked3) ? 0.14 : 0.08)) * (sim23 - 0.5 * (0.97 + maxOther2));
        if (ing2 === ingA) {
          scores[ingA] += 0.5 * (crossA + cross2);
        } else {
          scores[ingA] += crossA;
          scores[ing2] += cross2;
        }
        const q3 = qtys[2];
        if (q3 != null) {
          const l60Map = {}, l60Set = new Set();
          for (let k = 0; k < Math.min(3, ings.length); k++) {
            const v = ings[k] && ings[k].l60 ? parseInt(ings[k].l60, 10) : null;
            if (v != null) { l60Map[ings[k].name] = v; l60Set.add(v); }
          }
          if (l60Set.size >= 2) {
            for (const nm of cands3) if (l60Map[nm] === q3) scores[nm] += 0.09;
          }
        }
        let bestNm = cands3[0], bestSc = scores[bestNm];
        for (let k = 1; k < cands3.length; k++) {
          if (scores[cands3[k]] > bestSc) { bestSc = scores[cands3[k]]; bestNm = cands3[k]; }
        }
        ing3 = bestNm;
      }
      return { ing1, ing2, ing3 };
    }

    // Legacy RGB-only fallback (handles locked/dimmed slots via cream-relative vector direction cosine)
    const rgbDist = (a, b) => Math.sqrt(Math.pow(a.r - b.r, 2) + Math.pow(a.g - b.g, 2) + Math.pow(a.b - b.b, 2));
    const bgDirCos = (a, b) => {
      const a0 = 254 - a.r, a1 = 252 - a.g, a2 = 229 - a.b;
      const b0 = 254 - b.r, b1 = 252 - b.g, b2 = 229 - b.b;
      const na = Math.sqrt(a0 * a0 + a1 * a1 + a2 * a2), nb = Math.sqrt(b0 * b0 + b1 * b1 + b2 * b2);
      return (na > 1 && nb > 1) ? (a0 * b0 + a1 * b1 + a2 * b2) / (na * nb) : 0;
    };
    const isSameLegacy = (a, b, lockedDiff, distThresh) => rgbDist(a, b) < distThresh || (lockedDiff && bgDirCos(a, b) > 0.985);

    ing2 = (ingB !== ingA && !isSameLegacy(c1, c2, isLocked2, 25)) ? ingB : ingA;
    if (isSameLegacy(c1, c3, isLocked3, 30)) ing3 = ingA;
    else if (ing2 === ingB && isSameLegacy(c2, c3, isLocked2 !== isLocked3, 30)) ing3 = ingB;
    else ing3 = ings.length > 2 ? ingC : ingB;
    return { ing1, ing2, ing3 };
  }

  const TESSERACT_CDN_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  const TESSERACT_LANG_CODE = 'chi_tra';
  const TESSERACT_FAST_LANG_PATHS = [
    'https://cdn.jsdelivr.net/npm/@tesseract.js-data/chi_tra/4.0.0_best_int',
    'https://tessdata.projectnaptha.com/4.0.0_fast'
  ];
  const TESSERACT_DIGIT_LANG_PATHS = [
    'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_fast',
    'https://tessdata.projectnaptha.com/4.0.0_fast'
  ];
  const OCR_IDLE_RELEASE_MS = 60000;
  const OCR_SCRIPT_TIMEOUT_MS = 15000;
  const OCR_WORKER_TIMEOUT_MS = 20000;
  const OCR_RECOGNIZE_TIMEOUT_MS = 25000;

  let _sharedOcrWorker = null;
  let _sharedOcrWorkerPromise = null;
  let _sharedDigitWorker = null;
  let _sharedDigitWorkerPromise = null;
  let _sharedOcrIdleTimer = null;
  let _sharedOcrProgressCb = null;

  function _withOcrTimeout(promise, ms, label) {
    let timer = null;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timeout (${Math.round(ms / 1000)}s)`)), ms);
      })
    ]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  function _scheduleOcrWorkerRelease() {
    if (_sharedOcrIdleTimer) clearTimeout(_sharedOcrIdleTimer);
    _sharedOcrIdleTimer = setTimeout(() => {
      releaseOcrWorker();
    }, OCR_IDLE_RELEASE_MS);
    if (_sharedOcrIdleTimer && typeof _sharedOcrIdleTimer.unref === 'function') {
      _sharedOcrIdleTimer.unref();
    }
  }

  async function releaseOcrWorker() {
    if (_sharedOcrIdleTimer) {
      clearTimeout(_sharedOcrIdleTimer);
      _sharedOcrIdleTimer = null;
    }
    const w = _sharedOcrWorker;
    const dw = _sharedDigitWorker;
    _sharedOcrWorker = null;
    _sharedOcrWorkerPromise = null;
    _sharedDigitWorker = null;
    _sharedDigitWorkerPromise = null;
    if (w) { try { await w.terminate(); } catch (e) {} }
    if (dw) { try { await dw.terminate(); } catch (e) {} }
  }

  async function getOrCreateDigitOcrWorker() {
    if (_sharedDigitWorker) return _sharedDigitWorker;
    if (_sharedDigitWorkerPromise) return _sharedDigitWorkerPromise;
    _sharedDigitWorkerPromise = (async () => {
      const ok = await ensureTesseractLoaded();
      if (!ok || !window.Tesseract) return null;
      for (const langPath of TESSERACT_DIGIT_LANG_PATHS) {
        try {
          const dw = await _withOcrTimeout(
            window.Tesseract.createWorker('eng', 1, { langPath, cacheMethod: 'write' }),
            OCR_WORKER_TIMEOUT_MS, 'OCR digit worker init'
          );
          _sharedDigitWorker = dw;
          return dw;
        } catch (err) {
          console.warn('[OCR] digit langPath failed:', langPath, err);
        }
      }
      return null;
    })().catch(() => null);
    return _sharedDigitWorkerPromise;
  }

  function _formatOcrLoggerMsg(m) {
    if (!m || typeof m !== 'object') return null;
    const pct = typeof m.progress === 'number' ? Math.max(0, Math.min(100, Math.round(m.progress * 100))) : null;
    const st = String(m.status || '');
    if (st.includes('loading language traineddata')) {
      return { stage: 'model', pct: pct != null ? pct : 15, text: pct != null ? `下載語言模型 ${pct}%...` : '下載語言模型中...' };
    }
    if (st.includes('initializing tesseract') || st.includes('loading tesseract core')) {
      return { stage: 'core', pct: pct != null ? Math.max(5, Math.round(pct * 0.2)) : 8, text: '載入 OCR 核心中...' };
    }
    if (st.includes('initializing api')) {
      return { stage: 'api', pct: 60, text: '初始化辨識引擎中...' };
    }
    if (st.includes('recognizing text')) {
      return { stage: 'recognize', pct: pct != null ? Math.max(65, Math.round(65 + pct * 0.35)) : 75, text: pct != null ? `辨識截圖文字中 ${pct}%...` : '辨識截圖文字中...' };
    }
    return null;
  }

  async function ensureTesseractLoaded() {
    if (typeof window !== 'undefined' && window.Tesseract) {
      return true;
    }
    if (typeof window !== 'undefined' && window.DOMUtils && typeof window.DOMUtils.loadScriptOnce === 'function') {
      await _withOcrTimeout(window.DOMUtils.loadScriptOnce(TESSERACT_CDN_URL), OCR_SCRIPT_TIMEOUT_MS, 'OCR script load');
    }
    return !!(typeof window !== 'undefined' && window.Tesseract);
  }

  async function getOrCreateOcrWorker(onProgress) {
    if (typeof onProgress === 'function') _sharedOcrProgressCb = onProgress;
    if (_sharedOcrIdleTimer) {
      clearTimeout(_sharedOcrIdleTimer);
      _sharedOcrIdleTimer = null;
    }
    if (_sharedOcrWorker) {
      if (typeof onProgress === 'function') onProgress({ stage: 'ready', pct: 60, text: '重用已就緒 OCR 引擎...' });
      return _sharedOcrWorker;
    }
    if (_sharedOcrWorkerPromise) {
      return _sharedOcrWorkerPromise;
    }

    _sharedOcrWorkerPromise = (async () => {
      if (typeof onProgress === 'function') onProgress({ stage: 'script', pct: 5, text: '載入 OCR 引擎中...' });
      const ok = await ensureTesseractLoaded();
      if (!ok || !window.Tesseract) {
        throw new Error('OCR engine unavailable');
      }
      let lastErr = null;
      let worker = null;
      for (const langPath of TESSERACT_FAST_LANG_PATHS) {
        try {
          worker = await _withOcrTimeout(
            window.Tesseract.createWorker(TESSERACT_LANG_CODE, 1, {
              langPath,
              cacheMethod: 'write',
              logger: (m) => {
                if (typeof _sharedOcrProgressCb === 'function') {
                  const info = _formatOcrLoggerMsg(m);
                  if (info) _sharedOcrProgressCb(info);
                }
              }
            }),
            OCR_WORKER_TIMEOUT_MS,
            'OCR worker init'
          );
          break;
        } catch (err) {
          lastErr = err;
          console.warn('[OCR] langPath failed, trying fallback:', langPath, err);
        }
      }
      if (!worker) throw lastErr || new Error('OCR worker init failed');
      _sharedOcrWorker = worker;
      return worker;
    })();

    try {
      return await _sharedOcrWorkerPromise;
    } catch (e) {
      await releaseOcrWorker();
      throw e;
    }
  }

  async function parsePokemonScreenshot(imageSrc, onProgress) {
    try {
      const worker = await getOrCreateOcrWorker(onProgress);
      const res = await parsePokemonScreenshotWithWorker(imageSrc, worker, onProgress);
      _scheduleOcrWorkerRelease();
      return res;
    } catch (e) {
      await releaseOcrWorker();
      throw e;
    } finally {
      _sharedOcrProgressCb = null;
    }
  }

  async function parsePokemonScreenshotWithWorker(imageSrc, worker, onProgress) {
    if (typeof onProgress === 'function') _sharedOcrProgressCb = onProgress;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = async () => {
        let result = {
          name: '',
          level: 30,
          skillLevel: 1,
          ribbon: 0,
          nature: '固執',
          ing1: '',
          ing2: '',
          ing3: '',
          subskills: []
        };

        let compositeCanvas = null;
        let parts = null;
        try {
          if (!result.name && worker) {
            if (typeof onProgress === 'function') onProgress({ stage: 'preprocess', pct: 62, text: '影像裁切與增強中...' });
            let rgbSlots = [];
            let meta = null;
            if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
              try {
                const prep = buildOcrCompositeCanvas(img, { partsOnly: true });
                compositeCanvas = prep.compositeCanvas;
                parts = Array.isArray(prep.parts) && prep.parts.length > 0 ? prep.parts : null;
                rgbSlots = prep.rgbSlots;
                meta = prep.meta;
              } catch (prepErr) {
                console.warn('[OCR Preprocess Warning]:', prepErr);
              }
            }

            let text = '';
            if (parts) {
              const chunks = [];
              const prevCb = _sharedOcrProgressCb;
              _sharedOcrProgressCb = null;
              const needDigits = parts.some(p => p && p.digitsOnly);
              const digitWorker = needDigits ? await getOrCreateDigitOcrWorker() : null;
              try {
                for (let idx = 0; idx < parts.length; idx++) {
                  const part = parts[idx];
                  if (typeof onProgress === 'function') {
                    const pct = Math.min(98, 64 + Math.round(((idx + 1) / parts.length) * 34));
                    onProgress({ stage: 'recognize', pct, text: `辨識截圖區塊 (${idx + 1}/${parts.length})...` });
                  }
                  const activeWorker = (part.digitsOnly && digitWorker) ? digitWorker : worker;
                  if (typeof activeWorker.setParameters === 'function') {
                    const params = { tessedit_pageseg_mode: part.psm || '6' };
                    if (part.digitsOnly && digitWorker) params.tessedit_char_whitelist = part.whitelist || '0123456789Lv.x';
                    else if (activeWorker === worker) params.tessedit_char_whitelist = '';
                    try { await activeWorker.setParameters(params); } catch (e) {}
                  }
                  const ret = await _withOcrTimeout(activeWorker.recognize(part.canvas), OCR_RECOGNIZE_TIMEOUT_MS, `OCR recognize ${part.name}`);
                  const partTxt = ((ret && ret.data && ret.data.text) || '').trim();
                  if (part.name === 'NATURE_DESC' && chunks.length > 0 && chunks[chunks.length - 1].startsWith('[NATURE]')) {
                    if (partTxt) chunks[chunks.length - 1] += `\n${partTxt}`;
                  } else {
                    chunks.push(`[${part.name}]\n${partTxt}`);
                  }
                  part.canvas.width = 0;
                  part.canvas.height = 0;
                }
              } finally {
                _sharedOcrProgressCb = prevCb;
              }
              text = chunks.join('\n');
            } else {
              const targetSource = compositeCanvas || img;
              const ret = await _withOcrTimeout(worker.recognize(targetSource), OCR_RECOGNIZE_TIMEOUT_MS, 'OCR recognize');
              text = (ret && ret.data && ret.data.text) || '';
            }

            result = parsePokemonFromOcr(text, rgbSlots, allPokemonsRef, meta);
          }
        } catch (ocrErr) {
          console.warn('[OCR Engine Warning]:', ocrErr);
          if (ocrErr && /timeout/i.test(String(ocrErr.message || ocrErr))) {
            reject(ocrErr);
            return;
          }
        } finally {
          if (parts) {
            for (const p of parts) {
              if (p && p.canvas) { p.canvas.width = 0; p.canvas.height = 0; }
            }
            parts = null;
          }
          if (compositeCanvas) {
            compositeCanvas.width = 0;
            compositeCanvas.height = 0;
            compositeCanvas = null;
          }
        }

        // 預設填補
        if (!result.name && allPokemonsRef.length > 0) {
          result.name = allPokemonsRef[0].name_cn;
          result.pokemonId = allPokemonsRef[0].id;
          result.type = allPokemonsRef[0].type;
          result.specialty = allPokemonsRef[0].specialty;
        }

        resolve(result);
      };
      img.onerror = () => {
        resolve({
          name: allPokemonsRef[0] ? allPokemonsRef[0].name_cn : '',
          level: 30,
          skillLevel: 1,
          ribbon: 0,
          nature: '固執',
          subskills: [],
          ing1: '',
          ing2: '',
          ing3: ''
        });
      };
      img.src = imageSrc;
    });
  }

  /* ─── 浮動 Toast 系統 ─────────────────────────────────────── */