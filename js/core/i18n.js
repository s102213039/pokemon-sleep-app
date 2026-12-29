/**
 * Pokémon Sleep SPA - Bilingual Internationalization (i18n) Engine
 * Supports Traditional Chinese (zh-TW) & English (en-US)
 */

(function () {
  'use strict';

  const STORAGE_KEY_LANG = 'user_lang';
  const DEFAULT_LANG = 'zh-TW';

  const DICTIONARY = {
    'zh-TW': {
      // App Branding & Navigation
      'brand.title': 'Pokémon Sleep 資料庫',
      'brand.app_title': '寶可夢資料庫',
      'brand.subtitle': '機率、食材與屬性完整線上檢索',
      'nav.pokemon': '寶可夢圖鑑',
      'nav.recipes': '料理食譜',
      'nav.wiki': '數據百科',
      'nav.box': '寶可夢倉庫',
      'nav.news': '最新公告',
      'nav.sync': '同步資料',
      'nav.settings': '設定',
      'dock.pokemon': '圖鑑',
      'dock.recipes': '料理',
      'dock.wiki': '百科',
      'dock.box': '盒子',
      'dock.news': '最新',
      'nav.switch_desktop': '切換至桌面完整版',
      'nav.desktop_label': '桌面版',
      'nav.switch_to_mobile': '行動版',
      'nav.switch_to_desktop': '桌面版',
      'common.back_to_top': '回到頂部',
      'common.close': '關閉',
      'common.back_exit_toast': '再按一次返回鍵退出',
      'page.title': 'Pokémon Sleep 全圖鑑與食譜計算機',
      'header.mobile_switch_title': '切換至手機專屬 App 版',
      'header.settings_title': '系統設定與主題切換',
      'header.invert_title': '反色模式',

      // Settings Modal
      'settings.title': '系統設定',
      'settings.theme_section': '外觀主題',
      'settings.theme_desc': '提供 2 組深色與 2 組明亮主題，適配各種光線環境。',
      'settings.theme_midnight': '深邃夜空',
      'settings.theme_midnight_sub': '科技深藍黑 · 霓虹青紫點綴',
      'settings.theme_onyx': '曜石暗影',
      'settings.theme_onyx_sub': 'OLED 純粹黑 · 鈦金冷灰點綴',
      'settings.theme_dawn': '晨曦暖陽',
      'settings.theme_dawn_sub': '溫潤奶油白 · 蔚藍暖陽點綴',
      'settings.theme_emerald': '雅緻灰石',
      'settings.theme_emerald_sub': '極簡淺灰底 · 冷鈦深灰點綴',
      'settings.theme_active': '✓ 使用中',
      'settings.theme_invert': '反色模式',
      'settings.theme_invert_desc': '反轉當前主題的深淺底色，拓展出 4 款高反差風格。',
      'settings.lang_section': '介面語言',
      'settings.lang_desc': '切換全站介面文字與寶可夢資料顯示語系。',
      'settings.lang_zh': '繁體中文',
      'settings.lang_zh_cn': '简体中文',
      'settings.lang_en': 'English',
      'settings.box_backup_section': '倉庫備份與還原',
      'settings.box_backup_desc': '將個人倉庫寶可夢匯出為 JSON 備份檔，或從本機檔案匯入還原。',
      'settings.box_export_btn': '匯出備份 JSON',
      'settings.box_import_btn': '匯入還原 JSON',
      'settings.cloud_sync_title': '雲端即時同步',
      'settings.cloud_sync_desc': '跨裝置自動同步倉庫資料',
      'settings.cloud_sync_btn': '登入 / 註冊',
      'settings.telemetry_section': '系統健康與診斷',
      'settings.telemetry_desc': '監控首屏載入耗時、Web Vitals 與本地快取健康狀態。若遇到功能異常，可一鍵複製診斷報告排查問題。',
      'settings.copy_diag_btn': '複製系統診斷日誌報告',
      'settings.credits_btn': '資料來源與授權說明',
      'settings.credits_title': '資料來源與授權說明',
      'settings.credits_sources_heading': '參考網站與資料來源',
      'settings.credits_src_official': '官方公告、活動排程與版本更新資訊',
      'settings.credits_src_serebii': '遊戲資料參考與圖示素材來源（已轉存本機最佳化 WebP，避免熱連結消耗頻寬）',
      'settings.credits_src_raenonx': '寶可夢產量與技能機制數值交叉參考',
      'settings.credits_src_sheet': '社群整理之寶可夢基礎參數與食材／技能機率表',
      'settings.credits_src_flags': '語系國旗圖示（已快取於本機 WebP）',
      'settings.credits_oss_heading': '開源套件與字型授權',
      'settings.credits_disclaimer_heading': '商標與免責聲明',
      'settings.credits_disclaimer_text': '本網站為玩家社群製作之非營利、非官方攻略輔助工具，與官方無任何隸屬關係。Pokémon、Pokémon Sleep 及相關遊戲名稱、圖像與商標均歸 Nintendo、Creatures Inc.、GAME FREAK inc. 及 SELECT BUTTON inc. 所有。本專案原始碼以 MIT License 開源釋出。',
      'settings.save': '儲存設定',
      'settings.close': '關閉',

      // Search & Filters (Pokedex)
      'pokedex.search_placeholder': '搜尋寶可夢名稱 (中/英/日) 或 No. 編號...',
      'pokedex.filter_bookmark': '篩選',
      'pokedex.filter_sidebar_title': '篩選器',
      'pokedex.reset_all': '重設',
      'pokedex.only_final': '最終進化',
      'pokedex.only_initial_ing': '初始食材',
      'pokedex.show_no': '編號',
      'pokedex.specialty_title': '專長類型',
      'pokedex.berry_title': '樹果類型',
      'pokedex.ingredient_title': '出產食材',
      'pokedex.skill_title': '主技能',
      'pokedex.clear': '清空',
      'pokedex.view_cards': '卡片',
      'pokedex.view_table': '表格',
      'pokedex.sort_id_asc': '全國圖鑑編號 (正序)',
      'pokedex.sort_id_desc': '全國圖鑑編號 (倒序)',
      'pokedex.sort_id_newest': '新增寶可夢 (新到舊)',
      'pokedex.sort_carry_desc': '攜帶上限 (高到低)',
      'pokedex.sort_ingredient_desc': '食材機率 (高到低)',
      'pokedex.sort_skill_desc': '技能發動率 (高到低)',
      'pokedex.sort_interval_asc': '幫忙間隔 (快到慢)',
      'pokedex.loading': '資料載入中，請稍候...',
      'pokedex.no_results': '沒有符合篩選條件的寶可夢',
      'pokedex.no_results_desc': '找不到符合條件的寶可夢，請調整篩選條件或重置搜尋。',
      'pokedex.count_label': '隻寶可夢',
      'pokedex.unreleased': '尚未開放',
      'pokedex.level_cap': '目前上限',
      'pokedex.ref_data': '參考資料來源',
      'pokedex.target_sheet': '目標試算表',

      // Table Headers & Card Labels
      'th.icon': '圖示',
      'th.name': '寶可夢',
      'th.type': '屬性',
      'th.specialty': '得意',
      'th.interval': '幫忙間隔',
      'th.carry': '持有',
      'th.friendship': '友情點數',
      'th.ingredient_rate': '食材率',
      'th.skill_rate': '技能率',
      'th.berry': '樹果',
      'th.main_skill': '主技能',
      'th.ing1': '食材1',
      'th.ing2': '食材2',
      'th.ing3': '食材3',
      'th.ing1_mobile': '食1',
      'th.ing2_mobile': '食2',
      'th.ing3_mobile': '食3',
      'th.ingredients': '食材',
      'th.ribbon': '獎章',
      'th.level': '等級',
      'th.actions': '操作',

      'card.type': '屬性',
      'card.specialty': '得意',
      'card.carry': '持有',
      'card.ing_rate': '食材率',
      'card.skill_rate': '技能率',
      'card.interval': '幫忙',
      'card.skill': '主技能',

      // Specialties
      'spec.berry': '樹果',
      'spec.ingredient': '食材',
      'spec.skill': '技能',
      'spec.all': '全能',

      // Recipes Panel
      'recipe.search_placeholder': '搜尋食譜名稱 (中/英) 或食材關鍵字...',
      'recipe.view_cards': '卡片',
      'recipe.view_table': '表格',
      'recipe.sort_energy_desc': '食譜能量 ↓（高→低）',
      'recipe.sort_energy_asc': '食譜能量 ↑（低→高）',
      'recipe.sort_pot_asc': '鍋子容量 ↑（小→大）',
      'recipe.sort_pot_desc': '鍋子容量 ↓（大→小）',
      'recipe.sort_bonus_desc': '食材加成 ↓（高→低）',
      'recipe.sort_name_asc': '名稱排序',
      'recipe.sort_missing_asc': '缺件最少（優先可煮）',
      'recipe.filter_cookable': '可立即烹飪 (100%)',
      'recipe.pantry_title': '食材庫存',
      'recipe.pantry_clear': '清空庫存',
      'recipe.pantry_badge_ready': '可烹飪',
      'recipe.pantry_badge_missing': '缺',
      'recipe.pot_filler_btn': '填鍋最佳化',
      'recipe.pot_capacity_title': '鍋子容量與填鍋最佳化',
      'recipe.filter_bookmark': '篩選',
      'recipe.filter_sidebar_title': '篩選器',
      'recipe.calc_settings': '能量試算設定',
      'recipe.all_categories': '全部',
      'recipe.category_label': '料理種類',
      'recipe.bonus_label': '最低食譜加成',
      'recipe.pot_label': '最低鍋子容量',
      'recipe.all': '全部',
      'recipe.pot_35': '≥ 35（中階料理）',
      'recipe.pot_55': '≥ 55（中高階料理）',
      'recipe.pot_67': '≥ 67（高階大料理）',
      'recipe.pot_87': '≥ 87（特階大料理）',
      'recipe.pot_100': '≥ 100（頂級究極）',
      'recipe.cat_curry': '咖哩/濃湯',
      'recipe.cat_salad': '沙拉',
      'recipe.cat_dessert': '點心/飲料',
      'recipe.slider_level': '食譜等級',
      'recipe.slider_level_desc': '等級加成非線性，Lv.{maxRecipeLv} 最高可達 +{maxRecipeBonus}%',
      'recipe.slider_island': '島嶼能量加成',
      'recipe.slider_island_desc': '0%→{maxIslandPct}%，每格 +{islandStep}%（×1.00 ～ ×{maxIslandMult}）',
      'recipe.slider_event': '活動能量加成',
      'recipe.slider_event_desc': '1.00x→1.50x，每格 +0.25x（活動限定倍率）',
      'recipe.slider_pot_expansion': '擴鍋預測',
      'recipe.slider_pot_expansion_desc': '0~{potExpCap}個多餘食材，預設每個以100基礎能量計',
      'recipe.slider_pot_expansion_help_title': '擴鍋預測說明',
      'recipe.slider_pot_expansion_help_body': '預設每個追加食材以 <span class="text-accent font-bold">100 基礎能量</span> 計算（常用溢出填鍋食材如蘋果90、牛奶98、大豆100、蜂蜜101、香腸103之平均基準）。<br>鍋子容量機制說明：常規擴鍋上限最新為 {maxPotCap} 格；好露營券加成×1.5倍（平日 {maxPotCampWeekday} 格，週日 {maxPotCampSunday} 格）；週日料理×2倍（{maxPotCap}×2 = {maxPotSunday} 格）。在「料理週」活動時週日更享有4倍鍋加成，搭配露營券鍋子容量高達 {maxPotCap}×4×1.5 = {maxPotCookingWeek}格！若再加上自爆磁怪等寶可夢的「料理強化S」技能（最高堆疊+200個食材），單次極限鍋子容量可達 {maxPotCookingWeek} + 200 = {maxPotExtreme} 格（一般常用滑桿上限為 {potExpCap} 格）。<br>計算公式：(食譜等級能量 + 追加食材數 × 100) × (1 + 島嶼加成) × 活動加成。<br>追加食材不享有食譜等級加成，但全額享有島嶼加成、活動加成與大成功倍率。',
      'recipe.tasty_toggle': '漂亮成功分數',
      'recipe.filter_included': '包含食材篩選',
      'recipe.filter_excluded': '排除食材篩選',
      'recipe.match_any': '含任一',
      'recipe.match_all': '全部符合',
      'recipe.clear_all': '全部清除',
      'recipe.clear_excluded': '清除排除',
      'recipe.included_hint': '點擊食材圖示，只顯示<strong>包含</strong>該食材的食譜',
      'recipe.excluded_hint': '點擊食材圖示，<strong>隱藏</strong>包含該食材的食譜（與「包含食材」互斥）',
      'recipe.excluded_warn': '點選食材後，含該食材的食譜將被隱藏',
      'recipe.count_badge': '道食譜',
      'recipe.th_icon': '圖示',
      'recipe.th_name': '料理名稱',
      'recipe.th_dish': '料理名稱',
      'recipe.th_type': '分類',
      'recipe.th_category': '種類',
      'recipe.th_pot': '鍋子容量',
      'recipe.th_ingredients': '食材需求',
      'recipe.th_base_energy': '基礎能量',
      'recipe.th_bonus': '加成',
      'recipe.th_final_energy': '預估能量',
      'recipes.filter_title': '篩選器',
      'recipes.reset_all': '重設',
      'recipes.search_placeholder': '搜尋食譜名稱 (中/英) 或食材關鍵字...',
      'recipes.loading': '載入食譜中...',
      'recipes.pot_no_expansion': '+0 (無追加)',

      // Wiki Panel
      'wiki.title': '數據百科與攻略知識庫',
      'wiki.subtab_skills': '主技能數值庫',
      'wiki.subtab_subskills': '副技能與性格指南',
      'wiki.subtab_ratings': '培育與評級指南',
      'wiki.subtab_ingredients': '食材產量天梯榜',
      'wiki.subtab_skills_ladder': '主技能天梯榜',
      'wiki.subtab_values': '樹果與食材能量',
      'wiki.tab_skills': '主技能數值庫',
      'wiki.tab_subskills': '副技能與性格指南',
      'wiki.tab_ratings': '培育與評級指南',
      'wiki.tab_ladder': '食材產量天梯榜',
      'wiki.tab_skills_ladder': '主技能天梯榜',
      'wiki.tab_values': '樹果與食材能量',
      'wiki.subtab_islands': '研究營地與島嶼',
      'wiki.tab_islands': '研究營地與島嶼',
      'wiki.subtab_items': '道具百科',
      'wiki.tab_items': '道具百科',
      'wiki.items_title': '全道具與進化石百科',
      'wiki.items_search_placeholder': '搜尋道具名稱、效果或對應寶可夢...',
      'wiki.item_cat_all': '全部道具',
      'wiki.item_cat_evolution': '進化道具',
      'wiki.item_cat_training': '培育與種子',
      'wiki.item_cat_biscuit': '捕捉沙布蕾',
      'wiki.item_cat_supply': '探索與補給',
      'wiki.item_sleep_points': '睡眠點數',
      'wiki.item_reg_shop': '一般交換所',
      'wiki.item_prem_shop': '高級交換所',
      'wiki.item_diamonds': '鑽石購買',
      'wiki.item_acquisition': '取得途徑',
      'wiki.item_associated_pkm': '對應寶可夢',
      'wiki.item_no_pkm': '目前圖鑑尚無需要此道具的寶可夢',
      'wiki.item_close': '關閉',
      'wiki.item_effect_title': '效果與說明',
      'wiki.item_acquisition_title': '獲取管道與睡點兌換',
      'wiki.item_related_pokemon': '對應寶可夢',
      'wiki.islands_title': '7大研究營地與EX專家模式全覽',
      'wiki.islands_select_label': '選擇研究營地：',
      'wiki.islands_unlock_goal': '解鎖門檻',
      'wiki.islands_snorlax_mult': '卡比獸難度倍率',
      'wiki.islands_fav_berries': '喜好樹果',
      'wiki.islands_expert_btn': '切換 EX 專家模式',
      'wiki.islands_normal_btn': '返回一般營地',
      'wiki.islands_ranks_title': '卡比獸評級門檻與睡意之力級距',
      'wiki.islands_spawns_title': '各睡眠類型寶可夢與睡姿星級門檻',
      'wiki.islands_legendary_toggle': '神獸寶可夢',
      'wiki.islands_legendary_empty': '目前選取條件下無棲息之神獸寶可夢',
      'wiki.islands_guide_title': '睡意之力與睡姿解鎖核心規則',
      'wiki.skill_type_label': '技能類型：',
      'wiki.skill_all': '全部技能 (22)',
      'wiki.skill_energy': '能量系',
      'wiki.skill_energy_heal': '活力系',
      'wiki.skill_ingredient': '食材與料理',
      'wiki.skill_special': '神獸與特殊專屬',
      'wiki.skill_shards': '夢之碎片',
      'ladder.search_placeholder': '跨軌道搜尋寶可夢...',
      'ladder.filter_all': '全部',
      'ladder.filter_aaa': '僅看 AAA',
      'ladder.filter_top': '僅看 TOP 1-2',
      'ladder.ing_m_toggle': '食材機率M (+36%)',
      'ladder.speed_m_toggle': '幫速M (+16.3%)',

      // Box & Appraisal
      'box.filter_sidebar_title': '篩選器',
      'box.filter_bookmark': '篩選',
      'box.sort_title': '排序方式',
      'box.edit_stats': '修改數值',
      'box.save_changes': '保存修改',
      'box.cancel_edit': '取消修改',
      'box.edit_success': '已成功保存修改！',
      'box.title': '我的寶可夢倉庫與截圖智能辨識',
      'box.desc': '支援上傳遊戲截圖自動辨識等級、食材組合、副技能與性格，亦可隨時手動錄入與編輯。',
      'box.banner_title': '我的寶可夢倉庫與截圖智能辨識',
      'box.banner_desc': '支援上傳遊戲截圖自動辨識等級、食材組合、副技能與性格，亦可隨時手動錄入與編輯。',
      'box.tab_list': '寶可夢倉庫',
      'box.tab_lab': '深度研究室',
      'box.fab_scan': '截圖辨識',
      'box.fab_add': '手動新增',
      'box.appraisal_lab_btn': '深度研究室',
      'box.appraisal_lab': '深度研究室',
      'lab.tab_team': '幫手組隊',
      'lab.tab_compare': '寶可夢對比',
      'lab.tab_single': '單體評測',
      'lab.team_title': '幫手隊伍效益模擬',
      'lab.compare_title': '寶可夢對比分析',
      'box.manual_add': '手動新增寶可夢',
      'box.add_pokemon': '手動新增寶可夢',
      'box.add_pokemon_short': '手動新增',
      'box.add_pokemon_sub': '自訂數值錄入',
      'box.export': '匯出備份',
      'box.export_backup': '匯出備份',
      'box.import': '匯入還原',
      'box.import_backup': '匯入還原',
      'box.dropzone_title': '點擊或多選/批次拖曳「寶可夢資料截圖」至此，或直接按 Ctrl+V / Cmd+V 貼上',
      'box.dropzone_sub': '自動批次辨識：寶可夢名稱 · 等級 · Lv.1/30/60 食材組合 · 5 格副技能 · 性格加成 · 智能防重保護',
      'box.dropzone_btn': '截圖智能辨識',
      'box.dropzone_sub_short': '支援單張 / 批次多選',
      'box.search_placeholder': '搜尋倉庫寶可夢名稱、暱稱、性格、副技能...',
      'box.sort_pr_desc': 'PR 評分由高到低',
      'box.sort_created_desc': '最近加入',
      'box.sort_recent': '最近加入',
      'box.sort_level_desc': '等級由高到低',
      'box.sort_level_asc': '等級由低到高',
      'box.sort_pr_asc': 'PR 評分由低到高',
      'box.sort_id_asc': '編號由低到高',
      'box.sort_dex_asc': '編號由低到高',
      'box.sort_id_desc': '編號由高到低',
      'box.sort_dex_desc': '編號由高到低',
      'box.view_cards': '卡片',
      'box.view_table': '表格',
      'box.empty_title': '目前尚未登錄任何寶可夢',
      'box.empty_desc': '請點擊右下角按鈕開始截圖辨識或手動新增！',
      'box.empty_hint': '請點擊右下角的「截圖辨識」或「手動新增」按鈕開始建立你的幫手隊伍！',
      'box.modal_title': '截圖辨識確認入庫',
      'box.modal_poke_name': '寶可夢名稱',
      'box.modal_poke_level': '等級',
      'box.modal_poke_nickname': '自訂暱稱',
      'box.modal_nickname_placeholder': '例如：首隻樹果S神坦...',
      'box.modal_search_placeholder': '中文 / 英文 / 編號',
      'box.modal_clear_all_subskills': '清空全部',
      'box.modal_clear_active_subskill': '清空全部',
      'box.modal_ing_lv1': 'Lv.1',
      'box.modal_ing_lv30': 'Lv.30',
      'box.modal_ing_lv60': 'Lv.60',
      'box.modal_gold_skills': '金色頂級技能',
      'box.modal_blue_skills': '藍色高階技能',
      'box.modal_white_skills': '白色基礎技能',
      'box.modal_poke_ing': '食材組合',
      'box.modal_poke_nature': '性格',
      'box.modal_cleanse_mint_desc': '使用淨白薄荷消除個性效果',
      'box.modal_poke_subskills': '副技能組合',
      'box.modal_poke_ribbon': '睡飽飽獎章',
      'box.modal_main_skill': '主技能資訊',
      'box.modal_main_skill_short': '主技能',
      'box.modal_skill_level': '技能等級',
      'box.conflict_title': '檢測到倉庫已有相似寶可夢',
      'box.conflict_desc': '比對倉庫中已有的寶可夢，請選擇要覆蓋更新現有資料，或另存為新寶可夢。',
      'box.conflict_btn_overwrite': '覆蓋更新現有寶可夢',
      'box.conflict_btn_edit_overwrite': '修正錯誤並覆蓋',
      'box.conflict_btn_save_new': '另存為新寶可夢',
      'box.conflict_btn_cancel': '取消',
      'box.conflict_tag_same': '相同',
      'box.conflict_tag_diff': '已更新',
      'box.conflict_curr': '倉庫現有',
      'box.conflict_new': '截圖新值',
      'box.ribbon_none': '未佩戴 (0h)',
      'box.ribbon_lv1': '200 小時 (+1 持有上限)',
      'box.ribbon_lv2': '500 小時 (+3 持有上限 · 幫速加成)',
      'box.ribbon_lv3': '1000 小時 (+6 持有上限)',
      'box.ribbon_lv4': '2000 小時 (+8 持有上限 · 幫速最大加成)',
      'appraisal.ribbon_label': '睡飽飽獎章：',
      'wiki.ribbon_title': '睡飽飽獎章與幫忙速度加成指南',
      'box.modal_cancel': '取消',
      'box.modal_save': '確定',
      'box.subskill_locked': '-- 未解鎖 --',
      'box.auth_guest_title': '目前為本機訪客模式',
      'box.auth_guest_desc': '寶可夢倉庫資料目前僅儲存於此瀏覽器。登入帳號即可啟用跨裝置安全雲端備份！',
      'box.auth_guest_login_btn': '登入 / 註冊雲端同步',
      'pokedex.appraisal_modal_title': '寶可夢能力評測與客製化試算',
      'pokedex.base_stats': '基礎數值',
      'pokedex.custom_controls': '客製化模擬設定',
      'pokedex.formula_title': '產能算法精算拆解',
      'pokedex.final_ing_rate': '最終食材發動率',
      'pokedex.daily_helps': '預估每日幫忙次數',
      'pokedex.daily_ing_yield': '預估單日食材產量',
      'pokedex.preset_god': '畢業神配置',
      'pokedex.preset_reset': '重置',
      'pokedex.click_appraise': '點擊查看詳細資訊與強度評測',
      'pokedex.stats_pending': '待公布',
      'pokedex.stats_pending_tip': '官方尚未公布完整數值',
      'pokedex.level_slider': '等級設定',
      'pokedex.subskills_title': '副技能自訂 (5個槽位)',
      'pokedex.ingredients_title': '食材組合 (Lv.1 / 30 / 60)',
      'pokedex.main_skill_level': '主技能等級',
      'pokedex.extra_skill_ing': '主技能期望附加食材',
      'pokedex.evo_req': '進化條件',
      'pokedex.evo_guard_below': '進化門檻 Lv.',
      'pokedex.evo_guard_met': '已達門檻 Lv.',
      'pokedex.evo_guard_tip_below': '此形態最低進化等級為 Lv.{0}，點擊可快速調整至門檻等級',
      'pokedex.evo_guard_tip_met': '已達此形態最低進化門檻 (Lv.{0}+)',
      'box.guide_title': '標準截圖示範例與必備資訊',
      'box.guide_collapse': '收合說明',
      'box.guide_expand': '展開說明',
      'box.guide_click_zoom': '點擊放大檢視',
      'box.guide_sample_label': '官方遊戲詳細資訊全幅示範',
      'box.guide_info_heading': '標準截圖必備 5 大核心資訊 (確保 100% 辨識率)：',
      'box.guide_item1_title': '頂部資訊 (名稱與等級)',
      'box.guide_item1_desc': '包含完整的寶可夢名稱 (如 赫拉克羅斯) 與等級 (如 Lv. 52), 文字清晰無遮蔽。',
      'box.guide_item2_title': '食材組合 (Lv.1 / 30 / 60)',
      'box.guide_item2_desc': '清晰顯示三個等級之解鎖食材圖示與獲得數量 (如 甜甜蜜x1, 品鮮蘑菇x1, 甜甜蜜x4)。',
      'box.guide_item3_title': '主技能資訊',
      'box.guide_item3_desc': '顯示完整主技能名稱 (如 健美、料理成功S) 與目前技能等級 (如 Lv.7)。',
      'box.guide_item4_title': '副技能欄位 (全部 5 格)',
      'box.guide_item4_desc': '完整露出 Lv.10 至 Lv.80 共 5 個副技能方塊按鈕, 無選單或彈窗覆蓋遮擋。',
      'box.upload_screenshots': '上傳截圖辨識',
      'box.toggle_guide': '截圖指引',
      'box.guide_item5_title': '性格與能力修正',
      'box.guide_item5_desc': '底部性格名稱 (如 慎重) 及對應的主技能發動率 / 食材發現率加減成箭頭 (▲▲ / ▼▼)。',
      'box.guide_tip_badge': '提示',
      'box.guide_tip_text': '請截取遊戲中「詳細資訊」完整畫面, 避開半透明浮動選單覆蓋, 即可實現高精準度秒速辨識！',
      'appraisal.title': '寶可夢生涯診斷評測報告書',
      'appraisal.radar_berry': '樹果產能',
      'appraisal.radar_ing': '食材產能',
      'appraisal.radar_skill': '技能強度',
      'appraisal.radar_speed': '幫忙速度',
      'appraisal.radar_growth': '後期成長',
      'appraisal.radar_roi': '資源效益',
      'appraisal.select_from_box': '從我的倉庫選取：',
      'appraisal.custom_simulation': '自訂模擬 (自由挑選物種)',
      'appraisal.box_empty_tip': '提示：在【寶可夢倉庫】登錄寶可夢後，即可在此直接選取並診斷你的專屬寶可夢！',
      'appraisal.in_box_badge': '倉庫實體',
      'appraisal.simulated_badge': '模擬調校中',
      'appraisal.reset_box_btn': '重置為倉庫原始數值',
      'appraisal.quick_pick': '快速切換倉庫寶可夢：',

      // Footer
      'footer.copyright': 'Pokémon Sleep 寶可夢資料庫 &copy; 2026 · <a href="https://github.com/s102213039/pokemon-sleep-app" target="_blank" rel="noopener noreferrer">GitHub 原始碼</a> · Powered by <a href="https://www.serebii.net/" target="_blank" rel="noopener noreferrer">Serebii.net</a>',
      'footer.sync_note': '同步功能透過 GitHub Actions 執行，點擊「同步資料」後約需 60-120 秒生效。需先在「設定」中填入 GitHub PAT Token。',

      // News & Timeline
      'news.title': '最新活動與官方更新公告',
      'news.timeline_title': '官方活動日程時間軸',
      'news.search_placeholder': '搜尋公告標題、關鍵字、寶可夢...',
      'news.cat_all': '全部',
      'news.cat_event': '活動',
      'news.cat_maintenance': '維護',
      'news.cat_update': '更新',
      'news.cat_bundle': '禮包資訊',
      'news.loading': '最新消息載入中，請稍候...',
      'news.source_hint': '由 AI 自動提煉核心亮點 · 來源：',
      'news.source_full_hint': '由 AI 自動提煉核心亮點 · 來源：<a href="https://www.pokemonsleep.net/zh/news/" target="_blank" rel="noopener noreferrer">Pokémon Sleep 繁體中文官方網站</a>',
      'pokedex.evo_family_title': '進化家族與條件',
      'pokedex.evo_single_stage': '無進化形態 (單一階段)',
      'pokedex.evo_branch_stage': '分支進化鏈',
      'wiki.island_uncollected_only': '僅未收集',
      'wiki.island_collected_progress': '睡姿收集進度:',
      'wiki.island_rec_sleep_type': '今晚推薦睡眠類型:'
    },

    'zh-CN': {
      // App Branding & Navigation
      'brand.title': 'Pokémon Sleep 资料库',
      'brand.app_title': '宝可梦资料库',
      'brand.subtitle': '几率、食材与属性完整线上检索',
      'nav.pokemon': '宝可梦图鉴',
      'nav.recipes': '料理食谱',
      'nav.wiki': '数据百科',
      'nav.box': '宝可梦仓库',
      'nav.news': '最新公告',
      'nav.sync': '同步资料',
      'nav.settings': '设定',
      'dock.pokemon': '图鉴',
      'dock.recipes': '料理',
      'dock.wiki': '百科',
      'dock.box': '盒子',
      'dock.news': '最新',
      'nav.switch_desktop': '切换至桌面完整版',
      'nav.desktop_label': '桌面版',
      'nav.switch_to_mobile': '行动版',
      'nav.switch_to_desktop': '桌面版',
      'common.back_to_top': '回到顶部',
      'common.close': '关闭',
      'common.back_exit_toast': '再按一次返回键退出',
      'page.title': 'Pokémon Sleep 全图鉴与食谱计算器',
      'header.mobile_switch_title': '切换至手机专属 App 版',
      'header.settings_title': '系统设置与主题切换',
      'header.invert_title': '反色模式',

      // Settings Modal
      'settings.title': '系统设定',
      'settings.theme_section': '外观主题',
      'settings.theme_desc': '提供 2 组深色与 2 组明亮主题，适配各种光线环境。',
      'settings.theme_midnight': '深邃夜空',
      'settings.theme_midnight_sub': '科技深蓝黑 · 霓虹青紫点缀',
      'settings.theme_onyx': '曜石暗影',
      'settings.theme_onyx_sub': 'OLED 纯粹黑 · 钛金冷灰点缀',
      'settings.theme_dawn': '晨曦暖阳',
      'settings.theme_dawn_sub': '温润奶油白 · 蔚蓝暖阳点缀',
      'settings.theme_emerald': '雅致灰石',
      'settings.theme_emerald_sub': '极简浅灰底 · 冷钛深灰点缀',
      'settings.theme_active': '使用中',
      'settings.theme_invert': '反色模式',
      'settings.theme_invert_desc': '反转当前主题的深浅底色，拓展出 4 款高反差风格。',
      'settings.lang_section': '界面语言',
      'settings.lang_desc': '切换全站界面文字与宝可梦资料显示语系。',
      'settings.lang_zh': '繁體中文',
      'settings.lang_zh_cn': '简体中文',
      'settings.lang_en': 'English',
      'settings.box_backup_section': '仓库备份与还原',
      'settings.box_backup_desc': '将个人仓库宝可梦导出为 JSON 备份文件，或从本机文件导入还原。',
      'settings.box_export_btn': '导出备份 JSON',
      'settings.box_import_btn': '导入还原 JSON',
      'settings.cloud_sync_title': '云端即时同步',
      'settings.cloud_sync_desc': '跨设备自动同步仓库数据',
      'settings.cloud_sync_btn': '登录 / 注册',
      'settings.telemetry_section': '系统健康与诊断',
      'settings.telemetry_desc': '监控首屏加载耗时、Web Vitals 与本地缓存健康状态。若遇到功能异常，可一键复制诊断报告排查问题。',
      'settings.copy_diag_btn': '复制系统诊断日志报告',
      'settings.credits_btn': '数据来源与授权说明',
      'settings.credits_title': '数据来源与授权说明',
      'settings.credits_sources_heading': '参考网站与数据来源',
      'settings.credits_src_official': '官方公告、活动排程与版本更新信息',
      'settings.credits_src_serebii': '游戏资料参考与图标素材来源（已转存本地优化 WebP，避免热链接消耗带宽）',
      'settings.credits_src_raenonx': '宝可梦产量与技能机制数值交叉参考',
      'settings.credits_src_sheet': '社区整理之宝可梦基础参数与食材／技能概率表',
      'settings.credits_src_flags': '语言国旗图标（已缓存于本地 WebP）',
      'settings.credits_oss_heading': '开源套件与字体许可',
      'settings.credits_disclaimer_heading': '商标与免责声明',
      'settings.credits_disclaimer_text': '本网站为玩家社区制作之非营利、非官方攻略辅助工具，与官方无任何隶属关系。Pokémon、Pokémon Sleep 及相关游戏名称、图像与商标均归 Nintendo、Creatures Inc.、GAME FREAK inc. 及 SELECT BUTTON inc. 所有。本项目源代码以 MIT License 开源释放。',
      'settings.save': '保存设置',
      'settings.close': '关闭',

      // Search & Filters (Pokedex)
      'pokedex.search_placeholder': '搜索宝可梦名称 (中/英/日) 或 No. 编号...',
      'pokedex.filter_bookmark': '筛选',
      'pokedex.filter_sidebar_title': '筛选器',
      'pokedex.reset_all': '重设',
      'pokedex.only_final': '最终进化',
      'pokedex.only_initial_ing': '初始食材',
      'pokedex.show_no': '编号',
      'pokedex.specialty_title': '专长类型',
      'pokedex.berry_title': '树果类型',
      'pokedex.ingredient_title': '出产食材',
      'pokedex.skill_title': '主技能',
      'pokedex.clear': '清空',
      'pokedex.view_cards': '卡片',
      'pokedex.view_table': '表格',
      'pokedex.sort_id_asc': '全国图鉴编号 (正序)',
      'pokedex.sort_id_desc': '全国图鉴编号 (倒序)',
      'pokedex.sort_id_newest': '新增宝可梦 (新到旧)',
      'pokedex.sort_carry_desc': '携带上限 (高到低)',
      'pokedex.sort_ingredient_desc': '食材几率 (高到低)',
      'pokedex.sort_skill_desc': '技能发动率 (高到低)',
      'pokedex.sort_interval_asc': '帮忙间隔 (快到慢)',
      'pokedex.loading': '资料载入中，请稍候...',
      'pokedex.no_results': '没有符合筛选条件的宝可梦',
      'pokedex.no_results_desc': '找不到符合条件的宝可梦，请调整筛选条件或重置搜索。',
      'pokedex.count_label': '只宝可梦',
      'pokedex.unreleased': '尚未开放',
      'pokedex.level_cap': '目前上限',
      'pokedex.ref_data': '参考资料来源',
      'pokedex.target_sheet': '目标试算表',

      // Table Headers & Card Labels
      'th.icon': '图示',
      'th.name': '宝可梦',
      'th.type': '属性',
      'th.specialty': '得意',
      'th.interval': '帮忙间隔',
      'th.carry': '持有',
      'th.friendship': '友情点数',
      'th.ingredient_rate': '食材率',
      'th.skill_rate': '技能率',
      'th.berry': '树果',
      'th.main_skill': '主技能',
      'th.ing1': '食材1',
      'th.ing2': '食材2',
      'th.ing3': '食材3',
      'th.ing1_mobile': '食1',
      'th.ing2_mobile': '食2',
      'th.ing3_mobile': '食3',
      'th.ingredients': '食材',
      'th.ribbon': '奖章',
      'th.level': '等级',
      'th.actions': '操作',

      'card.type': '属性',
      'card.specialty': '得意',
      'card.carry': '持有',
      'card.ing_rate': '食材率',
      'card.skill_rate': '技能率',
      'card.interval': '帮忙',
      'card.skill': '主技能',

      // Specialties
      'spec.berry': '树果',
      'spec.ingredient': '食材',
      'spec.skill': '技能',
      'spec.all': '全能',

      // Recipes Panel
      'recipe.search_placeholder': '搜索食谱名称 (中/英) 或食材关键字...',
      'recipe.view_cards': '卡片',
      'recipe.view_table': '表格',
      'recipe.sort_energy_desc': '食谱能量 ↓（高→低）',
      'recipe.sort_energy_asc': '食谱能量 ↑（低→高）',
      'recipe.sort_pot_asc': '锅子容量 ↑（小→大）',
      'recipe.sort_pot_desc': '锅子容量 ↓（大→小）',
      'recipe.sort_bonus_desc': '食材加成 ↓（高→低）',
      'recipe.sort_name_asc': '名称排序',
      'recipe.sort_missing_asc': '缺件最少（优先可煮）',
      'recipe.filter_cookable': '可立即烹饪 (100%)',
      'recipe.pantry_title': '食材库存',
      'recipe.pantry_clear': '清空库存',
      'recipe.pantry_badge_ready': '可烹饪',
      'recipe.pantry_badge_missing': '缺',
      'recipe.pot_filler_btn': '填锅最佳化',
      'recipe.pot_capacity_title': '锅子容量与填锅最佳化',
      'recipe.filter_bookmark': '筛选',
      'recipe.filter_sidebar_title': '筛选器',
      'recipe.calc_settings': '能量试算设定',
      'recipe.all_categories': '全部',
      'recipe.category_label': '料理种类',
      'recipe.bonus_label': '最低食谱加成',
      'recipe.pot_label': '最低锅子容量',
      'recipe.all': '全部',
      'recipe.pot_35': '≥ 35（中阶料理）',
      'recipe.pot_55': '≥ 55（中高阶料理）',
      'recipe.pot_67': '≥ 67（高阶大料理）',
      'recipe.pot_87': '≥ 87（特阶大料理）',
      'recipe.pot_100': '≥ 100（顶级究极）',
      'recipe.cat_curry': '咖喱/浓汤',
      'recipe.cat_salad': '沙拉',
      'recipe.cat_dessert': '点心/饮料',
      'recipe.slider_level': '食谱等级',
      'recipe.slider_level_desc': '等级加成非线性，Lv.{maxRecipeLv} 最高可达 +{maxRecipeBonus}%',
      'recipe.slider_island': '岛屿能量加成',
      'recipe.slider_island_desc': '0%→{maxIslandPct}%，每格 +{islandStep}%（×1.00 ～ ×{maxIslandMult}）',
      'recipe.slider_event': '活动能量加成',
      'recipe.slider_event_desc': '1.00x→1.50x，每格 +0.25x（活动限定倍率）',
      'recipe.slider_pot_expansion': '扩锅预测',
      'recipe.slider_pot_expansion_desc': '0~{potExpCap}个多余食材，默认每个以100基础能量计',
      'recipe.slider_pot_expansion_help_title': '扩锅预测说明',
      'recipe.slider_pot_expansion_help_body': '默认每个追加食材以 <span class="text-accent font-bold">100 基础能量</span> 计算（常用溢出填锅食材如苹果90、牛奶98、大豆100、蜂蜜101、香肠103之平均基准）。<br>锅子容量机制说明：常规扩锅上限最新为 {maxPotCap} 格；好露营券加成×1.5倍（平日 {maxPotCampWeekday} 格，周日 {maxPotCampSunday} 格）；周日料理×2倍（{maxPotCap}×2 = {maxPotSunday} 格）。在“料理周”活动时周日更享有4倍锅加成，搭配露营券锅子容量高达 {maxPotCap}×4×1.5 = {maxPotCookingWeek}格！若再加上自爆磁怪等宝可梦的“料理强化S”技能（最高堆叠+200个食材），单次极限锅子容量可达 {maxPotCookingWeek} + 200 = {maxPotExtreme} 格（一般常用滑块上限为 {potExpCap} 格）。<br>计算公式：(食谱等级能量 + 追加食材数 × 100) × (1 + 岛屿加成) × 活动加成。<br>追加食材不享有食谱等级加成，但全额享有岛屿加成、活动加成与大成功倍率。',
      'recipe.tasty_toggle': '漂亮成功分数',
      'recipe.filter_included': '包含食材筛选',
      'recipe.filter_excluded': '排除食材筛选',
      'recipe.match_any': '含任一',
      'recipe.match_all': '全部符合',
      'recipe.clear_all': '全部清除',
      'recipe.clear_excluded': '清除排除',
      'recipe.included_hint': '点击食材图示，只显示<strong>包含</strong>该食材的食谱',
      'recipe.excluded_hint': '点击食材图示，<strong>隐藏</strong>包含该食材的食谱（与「包含食材」互斥）',
      'recipe.excluded_warn': '点击食材后，含该食材的食谱将被隐藏',
      'recipe.count_badge': '道食谱',
      'recipe.th_icon': '图示',
      'recipe.th_name': '料理名称',
      'recipe.th_dish': '料理名称',
      'recipe.th_type': '分类',
      'recipe.th_category': '种类',
      'recipe.th_pot': '锅子容量',
      'recipe.th_ingredients': '食材需求',
      'recipe.th_base_energy': '基础能量',
      'recipe.th_bonus': '加成',
      'recipe.th_final_energy': '预估能量',
      'recipes.filter_title': '筛选器',
      'recipes.reset_all': '重设',
      'recipes.search_placeholder': '搜索食谱名称 (中/英) 或食材关键字...',
      'recipes.loading': '载入食谱中...',
      'recipes.pot_no_expansion': '+0 (无追加)',

      // Wiki Panel
      'wiki.title': '数据百科与攻略知识库',
      'wiki.subtab_skills': '主技能数值库',
      'wiki.subtab_subskills': '副技能与性格指南',
      'wiki.subtab_ratings': '培育与评级指南',
      'wiki.subtab_ingredients': '食材产量天梯榜',
      'wiki.subtab_skills_ladder': '主技能天梯榜',
      'wiki.subtab_values': '树果与食材能量',
      'wiki.tab_skills': '主技能数值库',
      'wiki.tab_subskills': '副技能与性格指南',
      'wiki.tab_ratings': '培育与评级指南',
      'wiki.tab_ladder': '食材产量天梯榜',
      'wiki.tab_skills_ladder': '主技能天梯榜',
      'wiki.tab_values': '树果与食材能量',
      'wiki.subtab_islands': '研究营地与岛屿',
      'wiki.tab_islands': '研究营地与岛屿',
      'wiki.subtab_items': '道具百科',
      'wiki.tab_items': '道具百科',
      'wiki.items_title': '全道具与进化石百科',
      'wiki.items_search_placeholder': '搜索道具名称、效果或对应宝可梦...',
      'wiki.item_cat_all': '全部道具',
      'wiki.item_cat_evolution': '进化道具',
      'wiki.item_cat_training': '培育与种子',
      'wiki.item_cat_biscuit': '捕捉沙布蕾',
      'wiki.item_cat_supply': '探索与补给',
      'wiki.item_sleep_points': '睡眠点数',
      'wiki.item_reg_shop': '一般交换所',
      'wiki.item_prem_shop': '高级交换所',
      'wiki.item_diamonds': '钻石购买',
      'wiki.item_acquisition': '取得途径',
      'wiki.item_associated_pkm': '对应宝可梦',
      'wiki.item_no_pkm': '目前图鉴尚无需要此道具的宝可梦',
      'wiki.item_close': '关闭',
      'wiki.item_effect_title': '效果与说明',
      'wiki.item_acquisition_title': '获取途径与睡点兑换',
      'wiki.item_related_pokemon': '对应宝可梦',
      'wiki.islands_title': '7大研究营地与EX专家模式全览',
      'wiki.islands_select_label': '选择研究营地：',
      'wiki.islands_unlock_goal': '解锁门槛',
      'wiki.islands_snorlax_mult': '卡比兽难度倍率',
      'wiki.islands_fav_berries': '喜好树果',
      'wiki.islands_expert_btn': '切换 EX 专家模式',
      'wiki.islands_normal_btn': '返回一般营地',
      'wiki.islands_ranks_title': '卡比兽评级门槛与睡意之力级距',
      'wiki.islands_spawns_title': '各睡眠类型宝可梦与睡姿星级门槛',
      'wiki.islands_legendary_toggle': '神兽宝可梦',
      'wiki.islands_legendary_empty': '目前选取条件下无栖息之神兽宝可梦',
      'wiki.islands_guide_title': '睡意之力与睡姿解锁核心规则',
      'wiki.skill_type_label': '技能类型：',
      'wiki.skill_all': '全部技能 (22)',
      'wiki.skill_energy': '能量系',
      'wiki.skill_energy_heal': '活力系',
      'wiki.skill_ingredient': '食材与料理',
      'wiki.skill_special': '神兽与特殊专属',
      'wiki.skill_shards': '梦之碎片',
      'ladder.search_placeholder': '跨轨道搜索宝可梦...',
      'ladder.filter_all': '全部',
      'ladder.filter_aaa': '仅看 AAA',
      'ladder.filter_top': '仅看 TOP 1-2',
      'ladder.ing_m_toggle': '食材几率M (+36%)',
      'ladder.speed_m_toggle': '帮速M (+16.3%)',

      // Box & Appraisal
      'box.filter_sidebar_title': '筛选器',
      'box.filter_bookmark': '筛选',
      'box.sort_title': '排序方式',
      'box.edit_stats': '修改数值',
      'box.save_changes': '保存修改',
      'box.cancel_edit': '取消修改',
      'box.edit_success': '已成功保存修改！',
      'box.title': '我的宝可梦仓库与截图智能辨识',
      'box.desc': '支援上传游戏截图自动辨识等级、食材组合、副技能与性格，亦可随时手动录入与编辑。',
      'box.banner_title': '我的宝可梦仓库与截图智能辨识',
      'box.banner_desc': '支援上传游戏截图自动辨识等级、食材组合、副技能与性格，亦可随时手动录入与编辑。',
      'box.tab_list': '宝可梦仓库',
      'box.tab_lab': '深度研究室',
      'box.fab_scan': '截图辨识',
      'box.fab_add': '手动新增',
      'box.appraisal_lab_btn': '深度研究室',
      'box.appraisal_lab': '深度研究室',
      'lab.tab_team': '帮手组队',
      'lab.tab_compare': '宝可梦对比',
      'lab.tab_single': '单体评测',
      'lab.team_title': '帮手队伍效益模拟',
      'lab.compare_title': '宝可梦对比分析',
      'box.manual_add': '手动新增宝可梦',
      'box.add_pokemon': '手动新增宝可梦',
      'box.add_pokemon_short': '手动新增',
      'box.add_pokemon_sub': '自订数值录入',
      'box.export': '导出备份',
      'box.export_backup': '导出备份',
      'box.import': '导入还原',
      'box.import_backup': '导入还原',
      'box.dropzone_title': '点击或多选/批次拖曳「宝可梦资料截图」至此，或直接按 Ctrl+V / Cmd+V 贴上',
      'box.dropzone_sub': '自动批次辨识：宝可梦名称 · 等级 · Lv.1/30/60 食材组合 · 5 格副技能 · 性格加成 · 智能防重保护',
      'box.dropzone_btn': '截图智能辨识',
      'box.dropzone_sub_short': '支援单张 / 批次多选',
      'box.search_placeholder': '搜索仓库宝可梦名称、昵称、性格、副技能...',
      'box.sort_pr_desc': 'PR 评分由高到低',
      'box.sort_created_desc': '最近加入',
      'box.sort_recent': '最近加入',
      'box.sort_level_desc': '等级由高到低',
      'box.sort_level_asc': '等级由低到高',
      'box.sort_pr_asc': 'PR 评分由低到高',
      'box.sort_id_asc': '编号由低到高',
      'box.sort_dex_asc': '编号由低到高',
      'box.sort_id_desc': '编号由高到低',
      'box.sort_dex_desc': '编号由高到低',
      'box.view_cards': '卡片',
      'box.view_table': '表格',
      'box.empty_title': '目前尚未登录任何宝可梦',
      'box.empty_desc': '请点击右下角按钮开始截图辨识或手动新增！',
      'box.empty_hint': '请点击右下角的「截图辨识」或「手动新增」按钮开始建立你的帮手队伍！',
      'box.modal_title': '截图辨识确认入库',
      'box.modal_poke_name': '宝可梦名称',
      'box.modal_poke_level': '等级',
      'box.modal_poke_nickname': '自定义昵称',
      'box.modal_nickname_placeholder': '例如：首只树果S神坦...',
      'box.modal_search_placeholder': '中文 / 英文 / 编号',
      'box.modal_clear_all_subskills': '清空全部',
      'box.modal_clear_active_subskill': '清空全部',
      'box.modal_ing_lv1': 'Lv.1',
      'box.modal_ing_lv30': 'Lv.30',
      'box.modal_ing_lv60': 'Lv.60',
      'box.modal_gold_skills': '金色顶级技能',
      'box.modal_blue_skills': '蓝色高阶技能',
      'box.modal_white_skills': '白色基础技能',
      'box.modal_poke_ing': '食材组合',
      'box.modal_poke_nature': '性格',
      'box.modal_cleanse_mint_desc': '使用净白薄荷消除个性效果',
      'box.modal_poke_subskills': '副技能组合',
      'box.modal_poke_ribbon': '睡饱饱奖章',
      'box.modal_main_skill': '主技能信息',
      'box.modal_main_skill_short': '主技能',
      'box.modal_skill_level': '技能等级',
      'box.conflict_title': '检测到仓库已有相似宝可梦',
      'box.conflict_desc': '比对仓库中已有的宝可梦，请选择要覆盖更新现有数据，或另存为新宝可梦。',
      'box.conflict_btn_overwrite': '覆盖更新现有宝可梦',
      'box.conflict_btn_edit_overwrite': '修正错误并覆盖',
      'box.conflict_btn_save_new': '另存为新宝可梦',
      'box.conflict_btn_cancel': '取消',
      'box.conflict_tag_same': '相同',
      'box.conflict_tag_diff': '已更新',
      'box.conflict_curr': '仓库现有',
      'box.conflict_new': '截图新值',
      'box.ribbon_none': '未佩戴 (0h)',
      'box.ribbon_lv1': '200 小时 (+1 持有上限)',
      'box.ribbon_lv2': '500 小时 (+3 持有上限 · 帮速加成)',
      'box.ribbon_lv3': '1000 小时 (+6 持有上限)',
      'box.ribbon_lv4': '2000 小时 (+8 持有上限 · 帮速最大加成)',
      'appraisal.ribbon_label': '睡饱饱奖章：',
      'wiki.ribbon_title': '睡饱饱奖章与帮忙速度加成指南',
      'box.modal_cancel': '取消',
      'box.modal_save': '确定',
      'box.subskill_locked': '-- 未解锁 --',
      'box.auth_guest_title': '当前为本地访客模式',
      'box.auth_guest_desc': '宝可梦仓库资料当前仅保存于此浏览器。登录账号即可启用跨设备安全云端备份！',
      'box.auth_guest_login_btn': '登录 / 注册云端同步',
      'pokedex.appraisal_modal_title': '宝可梦能力评测与客制化试算',
      'pokedex.base_stats': '基础数值',
      'pokedex.custom_controls': '客制化模拟设定',
      'pokedex.formula_title': '产能算法精算拆解',
      'pokedex.final_ing_rate': '最终食材发动率',
      'pokedex.daily_helps': '预估每日帮忙次数',
      'pokedex.daily_ing_yield': '预估单日食材产量',
      'pokedex.preset_god': '毕业神配置',
      'pokedex.preset_reset': '重置',
      'pokedex.click_appraise': '点击查看详细信息与强度评测',
      'pokedex.stats_pending': '待公布',
      'pokedex.stats_pending_tip': '官方尚未公布完整数值',
      'pokedex.level_slider': '等级设定',
      'pokedex.subskills_title': '副技能自订 (5个槽位)',
      'pokedex.ingredients_title': '食材组合 (Lv.1 / 30 / 60)',
      'pokedex.main_skill_level': '主技能等级',
      'pokedex.extra_skill_ing': '主技能期望附加食材',
      'pokedex.evo_req': '进化条件',
      'pokedex.evo_guard_below': '进化门槛 Lv.',
      'pokedex.evo_guard_met': '已达门槛 Lv.',
      'pokedex.evo_guard_tip_below': '此形态最低进化等级为 Lv.{0}，点击可快速调整至门槛等级',
      'pokedex.evo_guard_tip_met': '已达此形态最低进化门槛 (Lv.{0}+)',
      'box.guide_title': '标准截图示范例与必备信息',
      'box.guide_collapse': '收合说明',
      'box.guide_expand': '展开说明',
      'box.guide_click_zoom': '点击放大检视',
      'box.guide_sample_label': '官方游戏详细信息全幅示范',
      'box.guide_info_heading': '标准截图必备 5 大核心信息 (确保 100% 辨识率)：',
      'box.guide_item1_title': '顶部信息 (名称与等级)',
      'box.guide_item1_desc': '包含完整的宝可梦名称 (如 赫拉克罗斯) 与等级 (如 Lv. 52), 文字清晰无遮蔽。',
      'box.guide_item2_title': '食材组合 (Lv.1 / 30 / 60)',
      'box.guide_item2_desc': '清晰显示三个等级之解锁食材图示与获得数量 (如 甜甜蜜x1, 品鲜蘑菇x1, 甜甜蜜x4)。',
      'box.guide_item3_title': '主技能信息',
      'box.guide_item3_desc': '显示完整主技能名称 (如 健美、料理成功S) 与目前技能等级 (如 Lv.7)。',
      'box.guide_item4_title': '副技能栏位 (全部 5 格)',
      'box.guide_item4_desc': '完整露出 Lv.10 至 Lv.80 共 5 个副技能方块按钮, 无选单或弹窗覆盖遮挡。',
      'box.upload_screenshots': '上传截图辨识',
      'box.toggle_guide': '截图指引',
      'box.guide_item5_title': '性格与能力修正',
      'box.guide_item5_desc': '底部性格名称 (如 慎重) 及对应的主技能发动率 / 食材发现率加减成箭头 (▲▲ / ▼▼)。',
      'box.guide_tip_badge': '提示',
      'box.guide_tip_text': '请截取游戏中「详细信息」完整画面, 避开半透明浮动选单覆盖, 即可实现高精准度秒速辨识！',
      'appraisal.title': '宝可梦生涯诊断评测报告书',
      'appraisal.radar_berry': '树果产能',
      'appraisal.radar_ing': '食材产能',
      'appraisal.radar_skill': '技能强度',
      'appraisal.radar_speed': '帮忙速度',
      'appraisal.radar_growth': '后期成长',
      'appraisal.radar_roi': '资源效益',
      'appraisal.select_from_box': '从我的仓库选取：',
      'appraisal.custom_simulation': '自订模拟 (自由挑选物种)',
      'appraisal.box_empty_tip': '提示：在【宝可梦仓库】登录宝可梦后，即可在此直接选取并诊断你的专属宝可梦！',
      'appraisal.in_box_badge': '仓库实体',
      'appraisal.simulated_badge': '模拟调校中',
      'appraisal.reset_box_btn': '重置为仓库原始数值',
      'appraisal.quick_pick': '快速切换仓库宝可梦：',

      // Footer
      'footer.copyright': 'Pokémon Sleep 宝可梦资料库 &copy; 2026 · <a href="https://github.com/s102213039/pokemon-sleep-app" target="_blank" rel="noopener noreferrer">GitHub 源代码</a> · Powered by <a href="https://www.serebii.net/" target="_blank" rel="noopener noreferrer">Serebii.net</a>',
      'footer.sync_note': '同步功能透过 GitHub Actions 执行，点击「同步资料」后约需 60-120 秒生效。需先在「设定」中填入 GitHub PAT Token。',

      // News & Timeline
      'news.title': '最新活动与官方更新公告',
      'news.timeline_title': '官方活动日程时间轴',
      'news.search_placeholder': '搜索公告标题、关键字、宝可梦...',
      'news.cat_all': '全部',
      'news.cat_event': '活动',
      'news.cat_maintenance': '维护',
      'news.cat_update': '更新',
      'news.cat_bundle': '礼包信息',
      'news.loading': '最新消息载入中，请稍候...',
      'news.source_hint': '由 AI 自动提炼核心亮点 · 来源：',
      'news.source_full_hint': '由 AI 自动提炼核心亮点 · 来源：<a href="https://www.pokemonsleep.net/zh/news/" target="_blank" rel="noopener noreferrer">Pokémon Sleep 官方网站</a>',
      'pokedex.evo_family_title': '进化家族与条件',
      'pokedex.evo_single_stage': '无进化形态 (单一阶段)',
      'pokedex.evo_branch_stage': '分支进化链',
      'wiki.island_uncollected_only': '仅未收集',
      'wiki.island_collected_progress': '睡姿收集进度:',
      'wiki.island_rec_sleep_type': '今晚推荐睡眠类型:'
    },

    'en-US': {
      // App Branding & Navigation
      'brand.title': 'Pokémon Sleep Database',
      'brand.app_title': 'Pokémon Database',
      'brand.subtitle': 'Stats, Rates, Ingredients & Pokedex',
      'nav.pokemon': 'Dex',
      'nav.recipes': 'Dishes',
      'nav.wiki': 'Wiki',
      'nav.box': 'Box',
      'nav.news': 'News',
      'nav.sync': 'Sync',
      'nav.settings': 'Settings',
      'dock.pokemon': 'Dex',
      'dock.recipes': 'Cook',
      'dock.wiki': 'Wiki',
      'dock.box': 'Box',
      'dock.news': 'News',
      'nav.switch_desktop': 'Desktop',
      'nav.desktop_label': 'Desktop',
      'nav.switch_to_mobile': 'Mobile',
      'nav.switch_to_desktop': 'Desktop',
      'common.back_to_top': 'Back to Top',
      'common.close': 'Close',
      'common.back_exit_toast': 'Press back again to exit',
      'page.title': 'Pokémon Sleep Pokédex & Recipe Calculator',
      'header.mobile_switch_title': 'Switch to Mobile App View',
      'header.settings_title': 'Settings & Theme',
      'header.invert_title': 'Invert Theme',

      // Settings Modal
      'settings.title': 'Settings',
      'settings.theme_section': 'Theme',
      'settings.theme_desc': 'Select from 2 Dark and 2 Light themes tailored for any lighting condition.',
      'settings.theme_midnight': 'Midnight Navy',
      'settings.theme_midnight_sub': 'Deep Navy & Cyan · Neon Accents',
      'settings.theme_onyx': 'Onyx Black',
      'settings.theme_onyx_sub': 'Pure OLED Black · Slate Titanium Accents',
      'settings.theme_dawn': 'Dawn Amber',
      'settings.theme_dawn_sub': 'Warm Cream White · Cyan Sun Accents',
      'settings.theme_emerald': 'Light Slate',
      'settings.theme_emerald_sub': 'Clean Light Slate · Titanium Slate Accents',
      'settings.theme_active': '✓ Active',
      'settings.theme_invert': 'Invert Colors',
      'settings.theme_invert_desc': 'Invert base lightness for 4 additional high-contrast variations.',
      'settings.lang_section': 'Language',
      'settings.lang_desc': 'Switch interface display language.',
      'settings.lang_zh': '繁體中文',
      'settings.lang_zh_cn': '简体中文',
      'settings.lang_en': 'English',
      'settings.box_backup_section': 'Box Backup',
      'settings.box_backup_desc': 'Export your Pokémon box to JSON backup or import from file.',
      'settings.box_export_btn': 'Export JSON',
      'settings.box_import_btn': 'Import JSON',
      'settings.cloud_sync_title': 'Cloud Sync',
      'settings.cloud_sync_desc': 'Auto-sync box across devices',
      'settings.cloud_sync_btn': 'Sign In',
      'settings.telemetry_section': 'System Diagnostics',
      'settings.telemetry_desc': 'Monitor Web Vitals and local cache health. Copy diagnostic logs with one click for support.',
      'settings.copy_diag_btn': 'Copy Diagnostics',
      'settings.credits_btn': 'Data Sources & Licenses',
      'settings.credits_title': 'Data Sources & Licenses',
      'settings.credits_sources_heading': 'Reference Websites & Data Sources',
      'settings.credits_src_official': 'Official announcements, event schedules & patch notes',
      'settings.credits_src_serebii': 'Game data reference & icon source (self-hosted as optimized WebP to avoid hotlinking)',
      'settings.credits_src_raenonx': 'Community production & skill mechanics cross-reference',
      'settings.credits_src_sheet': 'Community Pokémon base stats & ingredient/skill probability sheet',
      'settings.credits_src_flags': 'Language selector flag icons (cached locally as WebP)',
      'settings.credits_oss_heading': 'Open-Source Libraries & Fonts',
      'settings.credits_disclaimer_heading': 'Trademark & Disclaimer',
      'settings.credits_disclaimer_text': 'This site is a non-commercial, unofficial fan-made companion tool with no affiliation to the official franchise. Pokémon, Pokémon Sleep, and all related names, assets, and trademarks belong to Nintendo, Creatures Inc., GAME FREAK inc., and SELECT BUTTON inc. Project source code is released under the MIT License.',
      'settings.save': 'Save',
      'settings.close': 'Close',

      // Search & Filters (Pokedex)
      'pokedex.search_placeholder': 'Search by name, No., type...',
      'pokedex.filter_bookmark': 'Filter',
      'pokedex.filter_sidebar_title': 'Filter',
      'pokedex.reset_all': 'Reset',
      'pokedex.only_final': 'Final Evo',
      'pokedex.only_initial_ing': 'Ing.1 only',
      'pokedex.show_no': 'No.',
      'pokedex.specialty_title': 'Specialty',
      'pokedex.berry_title': 'Berries',
      'pokedex.ingredient_title': 'Ingredients',
      'pokedex.skill_title': 'Main Skills',
      'pokedex.clear': 'Clear',
      'pokedex.view_cards': 'Cards',
      'pokedex.view_table': 'Table',
      'pokedex.sort_id_asc': 'No. (Asc)',
      'pokedex.sort_id_desc': 'No. (Desc)',
      'pokedex.sort_id_newest': 'Newest Additions',
      'pokedex.sort_carry_desc': 'Carry (Desc)',
      'pokedex.sort_ingredient_desc': 'Ing % (Desc)',
      'pokedex.sort_skill_desc': 'Skill % (Desc)',
      'pokedex.sort_interval_asc': 'Freq (Fast)',
      'pokedex.loading': 'Loading...',
      'pokedex.no_results': 'No Pokémon Found',
      'pokedex.no_results_desc': 'Please adjust your search criteria or reset filters.',
      'pokedex.count_label': 'Pokémon',
      'pokedex.unreleased': 'Unreleased',
      'pokedex.level_cap': 'Level Cap',
      'pokedex.ref_data': 'Sources',
      'pokedex.target_sheet': 'Sheets',

      // Table Headers & Card Labels
      'th.icon': 'Icon',
      'th.name': 'Name',
      'th.type': 'Type',
      'th.specialty': 'Spec',
      'th.interval': 'Freq',
      'th.carry': 'Carry',
      'th.friendship': 'FP',
      'th.ingredient_rate': 'Ing %',
      'th.skill_rate': 'Skill %',
      'th.berry': 'Berry',
      'th.main_skill': 'Skill',
      'th.ing1': 'Ing1',
      'th.ing2': 'Ing2',
      'th.ing3': 'Ing3',
      'th.ing1_mobile': 'Ing1',
      'th.ing2_mobile': 'Ing2',
      'th.ing3_mobile': 'Ing3',
      'th.ingredients': 'Ings',
      'th.ribbon': 'Ribbon',
      'th.level': 'Level',
      'th.actions': 'Action',

      'card.type': 'Type',
      'card.specialty': 'Spec',
      'card.carry': 'Carry',
      'card.ing_rate': 'Ing %',
      'card.skill_rate': 'Skill %',
      'card.interval': 'Freq',
      'card.skill': 'Skill',

      // Specialties
      'spec.berry': 'Berries',
      'spec.ingredient': 'Ingredients',
      'spec.skill': 'Skills',
      'spec.all': 'All-Rounder',

      // Recipes Panel
      'recipe.search_placeholder': 'Search dish or ingredient...',
      'recipe.view_cards': 'Cards',
      'recipe.view_table': 'Table',
      'recipe.sort_energy_desc': 'Energy (Desc)',
      'recipe.sort_energy_asc': 'Energy (Asc)',
      'recipe.sort_pot_asc': 'Pot (Asc)',
      'recipe.sort_pot_desc': 'Pot (Desc)',
      'recipe.sort_bonus_desc': 'Bonus (Desc)',
      'recipe.sort_name_asc': 'Name',
      'recipe.sort_missing_asc': 'Fewest Missing',
      'recipe.filter_cookable': 'Cookable (100%)',
      'recipe.pantry_title': 'Pantry Inventory',
      'recipe.pantry_clear': 'Clear Pantry',
      'recipe.pantry_badge_ready': 'Ready',
      'recipe.pantry_badge_missing': 'Missing',
      'recipe.pot_filler_btn': 'Pot Optimizer',
      'recipe.pot_capacity_title': 'Pot Capacity & Filler Optimizer',
      'recipe.filter_bookmark': 'Filter',
      'recipe.filter_sidebar_title': 'Filter',
      'recipes.filter_title': 'Filter',
      'recipes.reset_all': 'Reset',
      'recipes.search_placeholder': 'Search dish or ingredient...',
      'recipes.loading': 'Loading recipes...',
      'recipes.pot_no_expansion': '+0 (None)',
      'recipe.calc_settings': 'Simulation',
      'recipe.all_categories': 'All',
      'recipe.category_label': 'Category',
      'recipe.bonus_label': 'Min Bonus',
      'recipe.pot_label': 'Min Pot Size',
      'recipe.all': 'All',
      'recipe.pot_35': '≥ 35 (Mid)',
      'recipe.pot_55': '≥ 55 (Adv)',
      'recipe.pot_67': '≥ 67 (High)',
      'recipe.pot_87': '≥ 87 (Master)',
      'recipe.pot_100': '≥ 100 (Grand)',
      'recipe.cat_curry': 'Curry',
      'recipe.cat_salad': 'Salad',
      'recipe.cat_dessert': 'Dessert',
      'recipe.slider_level': 'Recipe Level',
      'recipe.slider_level_desc': 'Non-linear bonus, up to +{maxRecipeBonus}% at Lv.{maxRecipeLv}',
      'recipe.slider_island': 'Island Bonus',
      'recipe.slider_island_desc': '0% to {maxIslandPct}% (+{islandStep}% step, ×1.00 ~ ×{maxIslandMult})',
      'recipe.slider_event': 'Event Bonus',
      'recipe.slider_event_desc': '1.00x to 1.50x (+0.25x step)',
      'recipe.slider_pot_expansion': 'Pot Expansion',
      'recipe.slider_pot_expansion_desc': '0-{potExpCap} extra ingredients (100 base energy each)',
      'recipe.slider_pot_expansion_help_title': 'Pot Expansion Forecast',
      'recipe.slider_pot_expansion_help_body': 'Extra ingredients default to <span class="text-accent font-bold">100 base energy</span> each (standard average baseline for common fillers like Apple 90, Milk 98, Soybean 100, Honey 101, Sausage 103).<br>Pot Capacity Mechanics: Base pot maxes out at {maxPotCap} slots in latest version; Good Camp Ticket multiplies base capacity by 1.5x ({maxPotCampWeekday} slots on weekdays, {maxPotCampSunday} on Sundays); Sunday cooking doubles base pot (2x; {maxPotCap}×2 = {maxPotSunday} slots). During "Cooking Week" events, Sunday pot capacity quadruples (4x), reaching {maxPotCap}×4×1.5 = {maxPotCookingWeek} slots with Camp Ticket. Coupled with Cooking Power-Up S skill stacking (up to +200 ingredients), theoretical single-cook limit reaches {maxPotCookingWeek} + 200 = {maxPotExtreme} slots (slider caps at {potExpCap} for practical use).<br>Formula: (Recipe Lv. Energy + Extra Ingredients × 100) × Island Bonus × Event Bonus.<br>Extra ingredients do not receive recipe level bonus, but fully benefit from island bonus, event bonus, and extra tasty multipliers.',
      'recipe.tasty_toggle': 'Extra Tasty',
      'recipe.filter_included': 'Include',
      'recipe.filter_excluded': 'Exclude',
      'recipe.match_any': 'Any',
      'recipe.match_all': 'All',
      'recipe.clear_all': 'Clear',
      'recipe.clear_excluded': 'Clear',
      'recipe.included_hint': 'Click ingredient to show dishes containing it',
      'recipe.excluded_hint': 'Click ingredient to hide dishes containing it',
      'recipe.excluded_warn': 'Dishes with selected ingredients will be hidden',
      'recipe.count_badge': 'Dishes',
      'recipe.th_icon': 'Icon',
      'recipe.th_name': 'Dish',
      'recipe.th_dish': 'Dish',
      'recipe.th_type': 'Category',
      'recipe.th_category': 'Category',
      'recipe.th_pot': 'Pot',
      'recipe.th_ingredients': 'Ingredients',
      'recipe.th_base_energy': 'Base',
      'recipe.th_bonus': 'Bonus',
      'recipe.th_final_energy': 'Energy',

      // Wiki Panel
      'wiki.title': 'Strategy & Data Wiki',
      'wiki.subtab_skills': 'Main Skills',
      'wiki.subtab_subskills': 'Sub-Skills',
      'wiki.subtab_ratings': 'Guide',
      'wiki.subtab_ingredients': 'Ing. Ladder',
      'wiki.subtab_skills_ladder': 'Skill Ladder',
      'wiki.subtab_values': 'Berry & Ings',
      'wiki.tab_skills': 'Main Skills',
      'wiki.tab_subskills': 'Sub-Skills',
      'wiki.tab_ratings': 'Guide',
      'wiki.tab_ladder': 'Ing. Ladder',
      'wiki.tab_skills_ladder': 'Skill Ladder',
      'wiki.tab_values': 'Berry & Ings',
      'wiki.subtab_islands': 'Camps & EX',
      'wiki.tab_islands': 'Camps & EX',
      'wiki.subtab_items': 'Items',
      'wiki.tab_items': 'Items',
      'wiki.items_title': 'Items & Evolution Stones Encyclopedia',
      'wiki.items_search_placeholder': 'Search items, effects, or Pokémon...',
      'wiki.item_cat_all': 'All Items',
      'wiki.item_cat_evolution': 'Evolution',
      'wiki.item_cat_training': 'Training & Seeds',
      'wiki.item_cat_biscuit': 'Biscuits',
      'wiki.item_cat_supply': 'Supplies',
      'wiki.item_sleep_points': 'Sleep Points',
      'wiki.item_reg_shop': 'Regular Exchange',
      'wiki.item_prem_shop': 'Premium Exchange',
      'wiki.item_diamonds': 'Diamonds',
      'wiki.item_acquisition': 'Acquisition',
      'wiki.item_associated_pkm': 'Associated Pokémon',
      'wiki.item_no_pkm': 'No Pokémon in the current dex requires this item',
      'wiki.item_close': 'Close',
      'wiki.item_effect_title': 'Effects & Description',
      'wiki.item_acquisition_title': 'Acquisition & Sleep Points',
      'wiki.item_related_pokemon': 'Related Pokémon',
      'wiki.islands_title': 'Research Camps & EX Mode',
      'wiki.islands_select_label': 'Select Camp:',
      'wiki.islands_unlock_goal': 'Unlock Goal',
      'wiki.islands_snorlax_mult': 'Snorlax Multiplier',
      'wiki.islands_fav_berries': 'Favored Berries',
      'wiki.islands_expert_btn': 'Toggle EX Mode',
      'wiki.islands_normal_btn': 'Normal Camp',
      'wiki.islands_ranks_title': 'Snorlax Ranks & Energy',
      'wiki.islands_spawns_title': 'Habitats & Sleep Styles',
      'wiki.islands_legendary_toggle': 'Legendary',
      'wiki.islands_legendary_empty': 'No legendary Pokémon found for current selection',
      'wiki.islands_guide_title': 'Drowsy Power Guide',
      'wiki.skill_type_label': 'Category:',
      'wiki.skill_all': 'All Skills (22)',
      'wiki.skill_energy': 'Strength',
      'wiki.skill_energy_heal': 'Recovery',
      'wiki.skill_ingredient': 'Ingredients',
      'wiki.skill_special': 'Special',
      'wiki.skill_shards': 'Shards',
      'ladder.search_placeholder': 'Search tracks...',
      'ladder.filter_all': 'All',
      'ladder.filter_aaa': 'AAA',
      'ladder.filter_top': 'Top 1-2',
      'ladder.ing_m_toggle': 'Ing. Finder M (+36%)',
      'ladder.speed_m_toggle': 'Speed M (+16.3%)',

      // Box & Appraisal
      'box.filter_sidebar_title': 'Filter',
      'box.filter_bookmark': 'Filter',
      'box.sort_title': 'Sort By',
      'box.edit_stats': 'Edit Stats',
      'box.save_changes': 'Save Changes',
      'box.cancel_edit': 'Cancel',
      'box.edit_success': 'Changes saved successfully!',
      'box.title': 'Pokémon Box & OCR',
      'box.desc': 'Batch auto-recognize Level, Ingredients, Sub-skills, and Nature from screenshots or manual entry.',
      'box.banner_title': 'Pokémon Box & OCR',
      'box.banner_desc': 'Batch auto-recognize Level, Ingredients, Sub-skills, and Nature from screenshots or manual entry.',
      'box.tab_list': 'Pokémon Box',
      'box.tab_lab': 'Research Lab',
      'box.fab_scan': 'Scan OCR',
      'box.fab_add': 'Add Pokémon',
      'box.appraisal_lab_btn': 'Research Lab',
      'box.appraisal_lab': 'Research Lab',
      'lab.tab_team': 'Team',
      'lab.tab_compare': 'Comparison',
      'lab.tab_single': 'Appraisal',
      'lab.team_title': 'Team Synergy Simulator',
      'lab.compare_title': 'Pokemon Comparison',
      'box.manual_add': 'Add Pokémon',
      'box.add_pokemon': 'Add Pokémon',
      'box.add_pokemon_short': 'Add',
      'box.add_pokemon_sub': 'Custom entry',
      'box.export': 'Export',
      'box.export_backup': 'Export JSON',
      'box.import': 'Import',
      'box.import_backup': 'Import JSON',
      'box.dropzone_title': 'Click or drop screenshots here, or paste with Ctrl+V / Cmd+V',
      'box.dropzone_sub': 'Auto-detect: Name · Level · Lv.1/30/60 Ings · 5 Sub-skills · Nature · Deduplication',
      'box.dropzone_btn': 'OCR Scan',
      'box.dropzone_sub_short': 'OCR Scan',
      'box.search_placeholder': 'Search box Pokémon by name, nature, sub-skill...',
      'box.sort_pr_desc': 'PR (Desc)',
      'box.sort_created_desc': 'Recent',
      'box.sort_recent': 'Recent',
      'box.sort_level_desc': 'Level (Desc)',
      'box.sort_level_asc': 'Level (Asc)',
      'box.sort_pr_asc': 'PR (Asc)',
      'box.sort_id_asc': 'Dex No. (Low to High)',
      'box.sort_dex_asc': 'Dex No. (Low to High)',
      'box.sort_id_desc': 'Dex No. (High to Low)',
      'box.sort_dex_desc': 'Dex No. (High to Low)',
      'box.view_cards': 'Cards',
      'box.view_table': 'Table',
      'box.empty_title': 'No Pokémon in your box yet',
      'box.empty_desc': 'Tap the bottom-right button to scan screenshots or add manually.',
      'box.empty_hint': 'Tap the "Scan OCR" or "Add Pokémon" button at the bottom right to start building your helper team!',
      'box.modal_title': 'Confirm Entry',
      'box.modal_poke_name': 'Pokémon',
      'box.modal_poke_level': 'Level',
      'box.modal_poke_nickname': 'Nickname',
      'box.modal_nickname_placeholder': 'e.g., BFS God Tank...',
      'box.modal_search_placeholder': 'Name / No.',
      'box.modal_clear_all_subskills': 'Clear',
      'box.modal_clear_active_subskill': 'Clear',
      'box.modal_ing_lv1': 'Lv.1',
      'box.modal_ing_lv30': 'Lv.30',
      'box.modal_ing_lv60': 'Lv.60',
      'box.modal_gold_skills': 'Gold Sub-Skills',
      'box.modal_blue_skills': 'Blue Sub-Skills',
      'box.modal_white_skills': 'White Sub-Skills',
      'box.modal_poke_ing': 'Ingredients',
      'box.modal_poke_nature': 'Nature',
      'box.modal_cleanse_mint_desc': 'Use Cleanse Mint (neutralize nature)',
      'box.modal_poke_subskills': 'Sub-Skills',
      'box.modal_poke_ribbon': 'Good-Night Ribbon',
      'box.modal_main_skill': 'Main Skill',
      'box.modal_main_skill_short': 'Main Skill',
      'box.modal_skill_level': 'Skill Level',
      'box.conflict_title': 'Similar Pokémon Found in Box',
      'box.conflict_desc': 'Found matching Pokémon in your box. Choose to overwrite or save as new.',
      'box.conflict_btn_overwrite': 'Overwrite Existing',
      'box.conflict_btn_edit_overwrite': 'Edit & Overwrite',
      'box.conflict_btn_save_new': 'Save as New',
      'box.conflict_btn_cancel': 'Cancel',
      'box.conflict_tag_same': 'Same',
      'box.conflict_tag_diff': 'Updated',
      'box.conflict_curr': 'In Box',
      'box.conflict_new': 'New Screenshot',
      'box.ribbon_none': 'None (0h)',
      'box.ribbon_lv1': '200h (+1 Carry)',
      'box.ribbon_lv2': '500h (+3 Carry · Speed)',
      'box.ribbon_lv3': '1000h (+6 Carry)',
      'box.ribbon_lv4': '2000h (+8 Carry · Max Speed)',
      'appraisal.ribbon_label': 'Ribbon:',
      'wiki.ribbon_title': 'Good-Night Ribbon Guide',
      'box.modal_cancel': 'Cancel',
      'box.modal_save': 'Save',
      'box.subskill_locked': '-- Locked --',
      'box.auth_guest_title': 'Local Guest Mode',
      'box.auth_guest_desc': 'Your Box data is currently stored only in this browser. Sign in to enable cross-device cloud backup!',
      'box.auth_guest_login_btn': 'Sign In / Sign Up for Cloud Sync',
      'pokedex.appraisal_modal_title': 'Pokémon Appraisal',
      'pokedex.base_stats': 'Base Stats',
      'pokedex.custom_controls': 'Custom Config',
      'pokedex.formula_title': 'Formula Breakdown',
      'pokedex.final_ing_rate': 'Final Ing. Rate',
      'pokedex.daily_helps': 'Est. Helps',
      'pokedex.daily_ing_yield': 'Est. Ing. Yield',
      'pokedex.preset_god': 'God Tier',
      'pokedex.preset_reset': 'Reset',
      'pokedex.click_appraise': 'Click for details & appraisal',
      'pokedex.stats_pending': 'TBD',
      'pokedex.stats_pending_tip': 'Official base stats not yet announced',
      'pokedex.level_slider': 'Level',
      'pokedex.subskills_title': 'Sub-Skills (5 Slots)',
      'pokedex.ingredients_title': 'Ingredients (Lv.1 / 30 / 60)',
      'pokedex.main_skill_level': 'Skill Level',
      'pokedex.extra_skill_ing': 'Skill Yield Boost',
      'pokedex.evo_req': 'Evo Req',
      'pokedex.evo_guard_below': 'Min Evo Lv.',
      'pokedex.evo_guard_met': 'Evo Lv.',
      'pokedex.evo_guard_tip_below': 'Min evo level is Lv.{0}. Click to jump to Lv.{0}.',
      'pokedex.evo_guard_tip_met': 'Evolution requirement (Lv.{0}+) met.',
      'box.guide_title': 'Screenshot Guide',
      'box.guide_collapse': 'Collapse',
      'box.guide_expand': 'Guide',
      'box.guide_click_zoom': 'Enlarge',
      'box.guide_sample_label': 'Sample',
      'box.guide_info_heading': '5 Elements for OCR:',
      'box.guide_item1_title': 'Header (Name & Level)',
      'box.guide_item1_desc': 'Clear Pokémon name (e.g. Heracross) and level (e.g. Lv. 52).',
      'box.guide_item2_title': 'Ingredients (Lv.1 / 30 / 60)',
      'box.guide_item2_desc': 'Visible ingredient icons and quantities (e.g. Honey x1, Mushroom x1).',
      'box.guide_item3_title': 'Main Skill',
      'box.guide_item3_desc': 'Full main skill title (e.g. Cooking Power-Up S) and level.',
      'box.guide_item4_title': 'Sub-Skills (5 Slots)',
      'box.guide_item4_desc': 'All 5 slots fully visible without obstruction (Lv.10 to Lv.80).',
      'box.upload_screenshots': 'Upload Screenshots',
      'box.toggle_guide': 'Screenshot Guide',
      'box.guide_item5_title': 'Nature & Modifiers',
      'box.guide_item5_desc': 'Nature name with buff/debuff arrows (▲▲ / ▼▼).',
      'box.guide_tip_badge': 'Tip',
      'box.guide_tip_text': 'Capture full "Details" screen without dark menus for instant recognition.',
      'appraisal.title': 'Career Appraisal',
      'appraisal.radar_berry': 'Berry',
      'appraisal.radar_ing': 'Ingredient',
      'appraisal.radar_skill': 'Skill',
      'appraisal.radar_speed': 'Speed',
      'appraisal.radar_growth': 'Growth',
      'appraisal.radar_roi': 'ROI',
      'appraisal.select_from_box': 'Select from Box:',
      'appraisal.custom_simulation': 'Custom Sim',
      'appraisal.box_empty_tip': 'Tip: Register Pokémon in Box tab to evaluate here.',
      'appraisal.in_box_badge': 'In Box',
      'appraisal.simulated_badge': 'Simulation',
      'appraisal.reset_box_btn': 'Reset Stats',
      'appraisal.quick_pick': 'Quick Pick:',

      // Footer
      'footer.copyright': 'Pokémon Sleep Database &copy; 2026 · <a href="https://github.com/s102213039/pokemon-sleep-app" target="_blank" rel="noopener noreferrer">GitHub Source</a> · Powered by <a href="https://www.serebii.net/" target="_blank" rel="noopener noreferrer">Serebii.net</a>',
      'footer.sync_note': 'Sync is executed via GitHub Actions. Takes 60-120s after clicking. Requires GitHub PAT Token in Settings.',

      // News & Timeline
      'news.title': 'Latest Events & News',
      'news.timeline_title': 'Event Timeline',
      'news.search_placeholder': 'Search news, Pokémon...',
      'news.cat_all': 'All',
      'news.cat_event': 'Events',
      'news.cat_maintenance': 'Maint.',
      'news.cat_update': 'Updates',
      'news.cat_bundle': 'Bundles',
      'news.loading': 'Loading news...',
      'news.source_hint': 'AI Summary · Source: ',
      'news.source_full_hint': 'AI Summary · Source: <a href="https://www.pokemonsleep.net/en/news/" target="_blank" rel="noopener noreferrer">Pokémon Sleep Official Website</a>',
      'pokedex.evo_family_title': 'Evolution Family & Conditions',
      'pokedex.evo_single_stage': 'Single Stage (No Evolution)',
      'pokedex.evo_branch_stage': 'Branching Evolution Chain',
      'wiki.island_uncollected_only': 'Uncollected Only',
      'wiki.island_collected_progress': 'Collected Styles:',
      'wiki.island_rec_sleep_type': "Tonight's Recommended Sleep Type:"
    }
  };

  // 道具名稱官方英中對照
  const ITEM_NAMES = {
    'ingredient_ticket_s': { 'zh-TW': '食材券S', 'zh-CN': '食材券S', 'en-US': 'Ingredient Ticket S' },
    'ingredient_ticket_m': { 'zh-TW': '食材券M', 'zh-CN': '食材券M', 'en-US': 'Ingredient Ticket M' },
    'e_zzz_travel_ticket': { 'zh-TW': '午睡放鬆券', 'zh-CN': '午睡放松券', 'en-US': 'E-Zzz Travel Ticket' },
    'incense_charmander': { 'zh-TW': '小火龍薰香', 'zh-CN': '小火龙熏香', 'en-US': 'Charmander Incense' },
    'incense_jigglypuff': { 'zh-TW': '胖丁薰香', 'zh-CN': '胖丁熏香', 'en-US': 'Jigglypuff Incense' },
    'incense_togedemaru': { 'zh-TW': '托戈德瑪爾薰香', 'zh-CN': '托戈德玛尔熏香', 'en-US': 'Togedemaru Incense' },
    'incense_sprigatito': { 'zh-TW': '新葉喵薰香', 'zh-CN': '新叶喵熏香', 'en-US': 'Sprigatito Incense' },
    'incense_bulbasaur': { 'zh-TW': '妙蛙種子薰香', 'zh-CN': '妙蛙种子熏香', 'en-US': 'Bulbasaur Incense' },
    'incense_sandshrew': { 'zh-TW': '穿山鼠薰香', 'zh-CN': '穿山鼠熏香', 'en-US': 'Sandshrew Incense' },
    'incense_growlithe': { 'zh-TW': '卡蒂狗薰香', 'zh-CN': '卡蒂狗熏香', 'en-US': 'Growlithe Incense' },
    'incense_chikorita': { 'zh-TW': '菊草葉薰香', 'zh-CN': '菊草叶熏香', 'en-US': 'Chikorita Incense' },
    'incense_cyndaquil': { 'zh-TW': '火球鼠薰香', 'zh-CN': '火球鼠熏香', 'en-US': 'Cyndaquil Incense' },
    'incense_heracross': { 'zh-TW': '赫拉克羅斯薰香', 'zh-CN': '赫拉克罗斯熏香', 'en-US': 'Heracross Incense' },
    'incense_spiritomb': { 'zh-TW': '花岩怪薰香', 'zh-CN': '花岩怪熏香', 'en-US': 'Spiritomb Incense' },
    'incense_cresselia': { 'zh-TW': '克雷色利亞薰香', 'zh-CN': '克雷色利亚熏香', 'en-US': 'Cresselia Incense' },
    'incense_cramorant': { 'zh-TW': '古月鳥薰香', 'zh-CN': '古月鸟熏香', 'en-US': 'Cramorant Incense' },
    'incense_tinkatink': { 'zh-TW': '小鍛匠薰香', 'zh-CN': '小锻匠熏香', 'en-US': 'Tinkatink Incense' },
    'recovery_incense': { 'zh-TW': '回復薰香', 'zh-CN': '回复熏香', 'en-US': 'Recovery Incense' },
    'good_camp_ticket': { 'zh-TW': '好露營券', 'zh-CN': '好露营券', 'en-US': 'Good Camp Ticket' },
    'incense_squirtle': { 'zh-TW': '傑尼龜薰香', 'zh-CN': '杰尼龟熏香', 'en-US': 'Squirtle Incense' },
    'incense_slowpoke': { 'zh-TW': '呆呆獸薰香', 'zh-CN': '呆呆兽熏香', 'en-US': 'Slowpoke Incense' },
    'incense_totodile': { 'zh-TW': '小鋸鱷薰香', 'zh-CN': '小锯鳄熏香', 'en-US': 'Totodile Incense' },
    'incense_trapinch': { 'zh-TW': '大顎蟻薰香', 'zh-CN': '大颚蚁熏香', 'en-US': 'Trapinch Incense' },
    'incense_chimchar': { 'zh-TW': '小火焰猴薰香', 'zh-CN': '小火焰猴熏香', 'en-US': 'Chimchar Incense' },
    'incense_drifloon': { 'zh-TW': '飄飄球薰香', 'zh-CN': '飘飘球熏香', 'en-US': 'Drifloon Incense' },
    'incense_hawlucha': { 'zh-TW': '摔角鷹人薰香', 'zh-CN': '摔角鹰人熏香', 'en-US': 'Hawlucha Incense' },
    'incense_cutiefly': { 'zh-TW': '萌虻薰香', 'zh-CN': '萌虻熏香', 'en-US': 'Cutiefly Incense' },
    'incense_cetoddle': { 'zh-TW': '走鯨薰香', 'zh-CN': '走鲸熏香', 'en-US': 'Cetoddle Incense' },
    'dream_cluster_s': { 'zh-TW': '夢之塊S', 'zh-CN': '梦之块S', 'en-US': 'Dream Cluster S' },
    'dream_cluster_m': { 'zh-TW': '夢之塊M', 'zh-CN': '梦之块M', 'en-US': 'Dream Cluster M' },
    'dream_cluster_l': { 'zh-TW': '夢之塊L', 'zh-CN': '梦之块L', 'en-US': 'Dream Cluster L' },
    'main_skill_seed': { 'zh-TW': '主技能種子', 'zh-CN': '主技能种子', 'en-US': 'Main Skill Seed' },
    'incense_happiny': { 'zh-TW': '小福蛋薰香', 'zh-CN': '小福蛋熏香', 'en-US': 'Happiny Incense' },
    'incense_chansey': { 'zh-TW': '吉利蛋薰香', 'zh-CN': '吉利蛋熏香', 'en-US': 'Chansey Incense' },
    'incense_sylveon': { 'zh-TW': '仙子伊布薰香', 'zh-CN': '仙子伊布熏香', 'en-US': 'Sylveon Incense' },
    'incense_dratini': { 'zh-TW': '迷你龍薰香', 'zh-CN': '迷你龙熏香', 'en-US': 'Dratini Incense' },
    'incense_murkrow': { 'zh-TW': '黑暗鴉薰香', 'zh-CN': '黑暗鸦熏香', 'en-US': 'Murkrow Incense' },
    'incense_shuckle': { 'zh-TW': '壺壺薰香', 'zh-CN': '壶壶熏香', 'en-US': 'Shuckle Incense' },
    'incense_suicune': { 'zh-TW': '水君薰香', 'zh-CN': '水君熏香', 'en-US': 'Suicune Incense' },
    'incense_treecko': { 'zh-TW': '木守宮薰香', 'zh-CN': '木守宫熏香', 'en-US': 'Treecko Incense' },
    'incense_torchic': { 'zh-TW': '火稚雞薰香', 'zh-CN': '火稚鸡熏香', 'en-US': 'Torchic Incense' },
    'incense_shuppet': { 'zh-TW': '怨影娃娃薰香', 'zh-CN': '怨影娃娃熏香', 'en-US': 'Shuppet Incense' },
    'incense_turtwig': { 'zh-TW': '草苗龜薰香', 'zh-CN': '草苗龟熏香', 'en-US': 'Turtwig Incense' },
    'incense_dwebble': { 'zh-TW': '石居蟹薰香', 'zh-CN': '石居蟹熏香', 'en-US': 'Dwebble Incense' },
    'incense_foongus': { 'zh-TW': '哎呀球菇薰香', 'zh-CN': '哎呀球菇熏香', 'en-US': 'Foongus Incense' },
    'incense_rufflet': { 'zh-TW': '毛頭小鷹薰香', 'zh-CN': '毛头小鹰熏香', 'en-US': 'Rufflet Incense' },
    'incense_dedenne': { 'zh-TW': '咚咚鼠薰香', 'zh-CN': '咚咚鼠熏香', 'en-US': 'Dedenne Incense' },
    'incense_grubbin': { 'zh-TW': '強顎雞母蟲薰香', 'zh-CN': '强颚鸡母虫熏香', 'en-US': 'Grubbin Incense' },
    'incense_stufful': { 'zh-TW': '童偶熊薰香', 'zh-CN': '童偶熊熏香', 'en-US': 'Stufful Incense' },
    'incense_mimikyu': { 'zh-TW': '謎擬Q薰香', 'zh-CN': '谜拟Q熏香', 'en-US': 'Mimikyu Incense' },
    'incense_fuecoco': { 'zh-TW': '呆火鱷薰香', 'zh-CN': '呆火鳄熏香', 'en-US': 'Fuecoco Incense' },
    'growth_incense': { 'zh-TW': '成長薰香', 'zh-CN': '成长熏香', 'en-US': 'Growth Incense' },
    'friend_incense': { 'zh-TW': '友好薰香', 'zh-CN': '友好熏香', 'en-US': 'Friend Incense' },
    'sub_skill_seed': { 'zh-TW': '副技能種子', 'zh-CN': '副技能种子', 'en-US': 'Sub Skill Seed' },
    'master_biscuit': { 'zh-TW': '大師沙布蕾', 'zh-CN': '大师沙布蕾', 'en-US': 'Master Biscuit' },
    'helper_whistle': { 'zh-TW': '幫手哨子', 'zh-CN': '帮手哨子', 'en-US': 'Helper Whistle' },
    'incense_vulpix': { 'zh-TW': '六尾薰香', 'zh-CN': '六尾熏香', 'en-US': 'Vulpix Incense' },
    'incense_gastly': { 'zh-TW': '鬼斯薰香', 'zh-CN': '鬼斯熏香', 'en-US': 'Gastly Incense' },
    'incense_mimejr': { 'zh-TW': '魔尼尼薰香', 'zh-CN': '魔尼尼熏香', 'en-US': 'Mime Jr. Incense' },
    'incense_pinsir': { 'zh-TW': '凱羅斯薰香', 'zh-CN': '凯罗斯熏香', 'en-US': 'Pinsir Incense' },
    'incense_mewtwo': { 'zh-TW': '超夢薰香', 'zh-CN': '超梦熏香', 'en-US': 'Mewtwo Incense' },
    'incense_mareep': { 'zh-TW': '咩利羊薰香', 'zh-CN': '咩利羊熏香', 'en-US': 'Mareep Incense' },
    'incense_wooper': { 'zh-TW': '烏波薰香', 'zh-CN': '乌波熏香', 'en-US': 'Wooper Incense' },
    'incense_wynaut': { 'zh-TW': '小果然薰香', 'zh-CN': '小果然熏香', 'en-US': 'Wynaut Incense' },
    'incense_raikou': { 'zh-TW': '雷公薰香', 'zh-CN': '雷公熏香', 'en-US': 'Raikou Incense' },
    'incense_mudkip': { 'zh-TW': '水躍魚薰香', 'zh-CN': '水跃鱼熏香', 'en-US': 'Mudkip Incense' },
    'incense_mawile': { 'zh-TW': '大嘴娃薰香', 'zh-CN': '大嘴娃熏香', 'en-US': 'Mawile Incense' },
    'incense_plusle': { 'zh-TW': '正電拍拍薰香', 'zh-CN': '正电拍拍熏香', 'en-US': 'Plusle Incense' },
    'incense_latias': { 'zh-TW': '拉帝亞斯薰香', 'zh-CN': '拉帝亚斯熏香', 'en-US': 'Latias Incense' },
    'incense_latios': { 'zh-TW': '拉帝歐斯薰香', 'zh-CN': '拉帝欧斯熏香', 'en-US': 'Latios Incense' },
    'incense_piplup': { 'zh-TW': '波加曼薰香', 'zh-CN': '波加曼熏香', 'en-US': 'Piplup Incense' },
    'incense_tyrunt': { 'zh-TW': '寶寶暴龍薰香', 'zh-CN': '宝宝暴龙熏香', 'en-US': 'Tyrunt Incense' },
    'incense_noibat': { 'zh-TW': '嗡蝠薰香', 'zh-CN': '嗡蝠熏香', 'en-US': 'Noibat Incense' },
    'incense_comfey': { 'zh-TW': '花療環環薰香', 'zh-CN': '花疗环环熏香', 'en-US': 'Comfey Incense' },
    'incense_drampa': { 'zh-TW': '老翁龍薰香', 'zh-CN': '老翁龙熏香', 'en-US': 'Drampa Incense' },
    'incense_quaxly': { 'zh-TW': '潤水鴨薰香', 'zh-CN': '润水鸭熏香', 'en-US': 'Quaxly Incense' },
    'thunder_stone': { 'zh-TW': '雷之石', 'zh-CN': '雷之石', 'en-US': 'Thunder Stone' },
    'focus_incense': { 'zh-TW': '專注薰香', 'zh-CN': '专注熏香', 'en-US': 'Focus Incense' },
    'handy_candy_s': { 'zh-TW': '萬能糖果S', 'zh-CN': '万能糖果S', 'en-US': 'Handy Candy S' },
    'handy_candy_m': { 'zh-TW': '萬能糖果M', 'zh-CN': '万能糖果M', 'en-US': 'Handy Candy M' },
    'handy_candy_l': { 'zh-TW': '萬能糖果L', 'zh-CN': '万能糖果L', 'en-US': 'Handy Candy L' },
    'great_biscuit': { 'zh-TW': '超級沙布蕾', 'zh-CN': '超级沙布蕾', 'en-US': 'Great Biscuit' },
    'ultra_biscuit': { 'zh-TW': '高級沙布蕾', 'zh-CN': '高级沙布蕾', 'en-US': 'Ultra Biscuit' },
    'energy_pillow': { 'zh-TW': '活力枕頭', 'zh-CN': '活力枕头', 'en-US': 'Energy Pillow' },
    'incense_pichu': { 'zh-TW': '皮丘薰香', 'zh-CN': '皮丘熏香', 'en-US': 'Pichu Incense' },
    'incense_ditto': { 'zh-TW': '百變怪薰香', 'zh-CN': '百变怪熏香', 'en-US': 'Ditto Incense' },
    'incense_eevee': { 'zh-TW': '伊布薰香', 'zh-CN': '伊布熏香', 'en-US': 'Eevee Incense' },
    'incense_entei': { 'zh-TW': '炎帝薰香', 'zh-CN': '炎帝熏香', 'en-US': 'Entei Incense' },
    'incense_ralts': { 'zh-TW': '拉魯拉絲薰香', 'zh-CN': '拉鲁拉丝熏香', 'en-US': 'Ralts Incense' },
    'incense_minun': { 'zh-TW': '負電拍拍薰香', 'zh-CN': '负电拍拍熏香', 'en-US': 'Minun Incense' },
    'incense_absol': { 'zh-TW': '阿勃梭魯薰香', 'zh-CN': '阿勃梭鲁熏香', 'en-US': 'Absol Incense' },
    'incense_bagon': { 'zh-TW': '寶貝龍薰香', 'zh-CN': '宝贝龙熏香', 'en-US': 'Bagon Incense' },
    'incense_shinx': { 'zh-TW': '小貓怪薰香', 'zh-CN': '小猫怪熏香', 'en-US': 'Shinx Incense' },
    'incense_munna': { 'zh-TW': '食夢夢薰香', 'zh-CN': '食梦梦熏香', 'en-US': 'Munna Incense' },
    'incense_toxel': { 'zh-TW': '毒電嬰薰香', 'zh-CN': '毒电婴熏香', 'en-US': 'Toxel Incense' },
    'incense_pawmi': { 'zh-TW': '布撥薰香', 'zh-CN': '布拨熏香', 'en-US': 'Pawmi Incense' },
    'linking_cord': { 'zh-TW': '聯繫繩', 'zh-CN': '联系绳', 'en-US': 'Linking Cord' },
    'luck_incense': { 'zh-TW': '幸運薰香', 'zh-CN': '幸运熏香', 'en-US': 'Luck Incense' },
    'pure_incense': { 'zh-TW': '通透薰香', 'zh-CN': '通透熏香', 'en-US': 'Pure Incense' },
    'cleanse_mint': { 'zh-TW': '淨白薄荷', 'zh-CN': '净白薄荷', 'en-US': 'Cleanse Mint' },
    'poke_biscuit': { 'zh-TW': '寶可沙布蕾', 'zh-CN': '宝可沙布蕾', 'en-US': 'Poké Biscuit' },
    'incense_natu': { 'zh-TW': '天然雀薰香', 'zh-CN': '天然雀熏香', 'en-US': 'Natu Incense' },
    'incense_aron': { 'zh-TW': '可可多拉薰香', 'zh-CN': '可可多拉熏香', 'en-US': 'Aron Incense' },
    'water_stone': { 'zh-TW': '水之石', 'zh-CN': '水之石', 'en-US': 'Water Stone' },
    'shiny_stone': { 'zh-TW': '光之石', 'zh-CN': '光之石', 'en-US': 'Shiny Stone' },
    'fire_stone': { 'zh-TW': '火之石', 'zh-CN': '火之石', 'en-US': 'Fire Stone' },
    'leaf_stone': { 'zh-TW': '葉之石', 'zh-CN': '叶之石', 'en-US': 'Leaf Stone' },
    'moon_stone': { 'zh-TW': '月之石', 'zh-CN': '月之石', 'en-US': 'Moon Stone' },
    'dusk_stone': { 'zh-TW': '暗之石', 'zh-CN': '暗之石', 'en-US': 'Dusk Stone' },
    'dawn_stone': { 'zh-TW': '覺醒之石', 'zh-CN': '觉醒之石', 'en-US': 'Dawn Stone' },
    'oval_stone': { 'zh-TW': '渾圓之石', 'zh-CN': '浑圆之石', 'en-US': 'Oval Stone' },
    'metal_coat': { 'zh-TW': '金屬膜', 'zh-CN': '金属膜', 'en-US': 'Metal Coat' },
    'kings_rock': { 'zh-TW': '王者之證', 'zh-CN': '王者之证', 'en-US': 'King\'s Rock' },
    'razor_claw': { 'zh-TW': '銳利之爪', 'zh-CN': '锐利之爪', 'en-US': 'Razor Claw' },
    'sun_stone': { 'zh-TW': '太陽之石', 'zh-CN': '太阳之石', 'en-US': 'Sun Stone' },
    'ice_stone': { 'zh-TW': '冰之石', 'zh-CN': '冰之石', 'en-US': 'Ice Stone' },
    '赫拉克羅斯薰香': { 'zh-TW': '赫拉克羅斯薰香', 'zh-CN': '赫拉克罗斯熏香', 'en-US': 'Heracross Incense' },
    '赫拉克罗斯熏香': { 'zh-TW': '赫拉克羅斯薰香', 'zh-CN': '赫拉克罗斯熏香', 'en-US': 'Heracross Incense' },
    '克雷色利亞薰香': { 'zh-TW': '克雷色利亞薰香', 'zh-CN': '克雷色利亚熏香', 'en-US': 'Cresselia Incense' },
    '克雷色利亚熏香': { 'zh-TW': '克雷色利亞薰香', 'zh-CN': '克雷色利亚熏香', 'en-US': 'Cresselia Incense' },
    '強顎雞母蟲薰香': { 'zh-TW': '強顎雞母蟲薰香', 'zh-CN': '强颚鸡母虫熏香', 'en-US': 'Grubbin Incense' },
    '强颚鸡母虫熏香': { 'zh-TW': '強顎雞母蟲薰香', 'zh-CN': '强颚鸡母虫熏香', 'en-US': 'Grubbin Incense' },
    '托戈德瑪爾薰香': { 'zh-TW': '托戈德瑪爾薰香', 'zh-CN': '托戈德玛尔熏香', 'en-US': 'Togedemaru Incense' },
    '托戈德玛尔熏香': { 'zh-TW': '托戈德瑪爾薰香', 'zh-CN': '托戈德玛尔熏香', 'en-US': 'Togedemaru Incense' },
    '好的營地套票': { 'zh-TW': '好的營地套票', 'zh-CN': '好的营地套票', 'en-US': 'Good Camp Ticket' },
    '寶可夢的糖果': { 'zh-TW': '寶可夢的糖果', 'zh-CN': '宝可梦的糖果', 'en-US': 'Pokémon Candy' },
    '妙蛙種子薰香': { 'zh-TW': '妙蛙種子薰香', 'zh-CN': '妙蛙种子熏香', 'en-US': 'Bulbasaur Incense' },
    '妙蛙种子熏香': { 'zh-TW': '妙蛙種子薰香', 'zh-CN': '妙蛙种子熏香', 'en-US': 'Bulbasaur Incense' },
    '仙子伊布薰香': { 'zh-TW': '仙子伊布薰香', 'zh-CN': '仙子伊布熏香', 'en-US': 'Sylveon Incense' },
    '仙子伊布熏香': { 'zh-TW': '仙子伊布薰香', 'zh-CN': '仙子伊布熏香', 'en-US': 'Sylveon Incense' },
    '拉魯拉絲薰香': { 'zh-TW': '拉魯拉絲薰香', 'zh-CN': '拉鲁拉丝熏香', 'en-US': 'Ralts Incense' },
    '拉鲁拉丝熏香': { 'zh-TW': '拉魯拉絲薰香', 'zh-CN': '拉鲁拉丝熏香', 'en-US': 'Ralts Incense' },
    '可可多拉薰香': { 'zh-TW': '可可多拉薰香', 'zh-CN': '可可多拉熏香', 'en-US': 'Aron Incense' },
    '可可多拉熏香': { 'zh-TW': '可可多拉薰香', 'zh-CN': '可可多拉熏香', 'en-US': 'Aron Incense' },
    '正電拍拍薰香': { 'zh-TW': '正電拍拍薰香', 'zh-CN': '正电拍拍熏香', 'en-US': 'Plusle Incense' },
    '正电拍拍熏香': { 'zh-TW': '正電拍拍薰香', 'zh-CN': '正电拍拍熏香', 'en-US': 'Plusle Incense' },
    '負電拍拍薰香': { 'zh-TW': '負電拍拍薰香', 'zh-CN': '负电拍拍熏香', 'en-US': 'Minun Incense' },
    '负电拍拍熏香': { 'zh-TW': '負電拍拍薰香', 'zh-CN': '负电拍拍熏香', 'en-US': 'Minun Incense' },
    '怨影娃娃薰香': { 'zh-TW': '怨影娃娃薰香', 'zh-CN': '怨影娃娃熏香', 'en-US': 'Shuppet Incense' },
    '怨影娃娃熏香': { 'zh-TW': '怨影娃娃薰香', 'zh-CN': '怨影娃娃熏香', 'en-US': 'Shuppet Incense' },
    '阿勃梭魯薰香': { 'zh-TW': '阿勃梭魯薰香', 'zh-CN': '阿勃梭鲁熏香', 'en-US': 'Absol Incense' },
    '阿勃梭鲁熏香': { 'zh-TW': '阿勃梭魯薰香', 'zh-CN': '阿勃梭鲁熏香', 'en-US': 'Absol Incense' },
    '拉帝亞斯薰香': { 'zh-TW': '拉帝亞斯薰香', 'zh-CN': '拉帝亚斯熏香', 'en-US': 'Latias Incense' },
    '拉帝亚斯熏香': { 'zh-TW': '拉帝亞斯薰香', 'zh-CN': '拉帝亚斯熏香', 'en-US': 'Latias Incense' },
    '拉帝歐斯薰香': { 'zh-TW': '拉帝歐斯薰香', 'zh-CN': '拉帝欧斯熏香', 'en-US': 'Latios Incense' },
    '拉帝欧斯熏香': { 'zh-TW': '拉帝歐斯薰香', 'zh-CN': '拉帝欧斯熏香', 'en-US': 'Latios Incense' },
    '小火焰猴薰香': { 'zh-TW': '小火焰猴薰香', 'zh-CN': '小火焰猴熏香', 'en-US': 'Chimchar Incense' },
    '小火焰猴熏香': { 'zh-TW': '小火焰猴薰香', 'zh-CN': '小火焰猴熏香', 'en-US': 'Chimchar Incense' },
    '哎呀球菇薰香': { 'zh-TW': '哎呀球菇薰香', 'zh-CN': '哎呀球菇熏香', 'en-US': 'Foongus Incense' },
    '哎呀球菇熏香': { 'zh-TW': '哎呀球菇薰香', 'zh-CN': '哎呀球菇熏香', 'en-US': 'Foongus Incense' },
    '毛頭小鷹薰香': { 'zh-TW': '毛頭小鷹薰香', 'zh-CN': '毛头小鹰熏香', 'en-US': 'Rufflet Incense' },
    '毛头小鹰熏香': { 'zh-TW': '毛頭小鷹薰香', 'zh-CN': '毛头小鹰熏香', 'en-US': 'Rufflet Incense' },
    '寶寶暴龍薰香': { 'zh-TW': '寶寶暴龍薰香', 'zh-CN': '宝宝暴龙熏香', 'en-US': 'Tyrunt Incense' },
    '宝宝暴龙熏香': { 'zh-TW': '寶寶暴龍薰香', 'zh-CN': '宝宝暴龙熏香', 'en-US': 'Tyrunt Incense' },
    '摔角鷹人薰香': { 'zh-TW': '摔角鷹人薰香', 'zh-CN': '摔角鹰人熏香', 'en-US': 'Hawlucha Incense' },
    '摔角鹰人熏香': { 'zh-TW': '摔角鷹人薰香', 'zh-CN': '摔角鹰人熏香', 'en-US': 'Hawlucha Incense' },
    '花療環環薰香': { 'zh-TW': '花療環環薰香', 'zh-CN': '花疗环环熏香', 'en-US': 'Comfey Incense' },
    '花疗环环熏香': { 'zh-TW': '花療環環薰香', 'zh-CN': '花疗环环熏香', 'en-US': 'Comfey Incense' },
    '寶可沙布蕾': { 'zh-TW': '寶可沙布蕾', 'zh-CN': '宝可沙布蕾', 'en-US': 'Poké Biscuit' },
    '超級沙布蕾': { 'zh-TW': '超級沙布蕾', 'zh-CN': '超级沙布蕾', 'en-US': 'Great Biscuit' },
    '高級沙布蕾': { 'zh-TW': '高級沙布蕾', 'zh-CN': '高级沙布蕾', 'en-US': 'Ultra Biscuit' },
    '大師沙布蕾': { 'zh-TW': '大師沙布蕾', 'zh-CN': '大师沙布蕾', 'en-US': 'Master Biscuit' },
    '主技能種子': { 'zh-TW': '主技能種子', 'zh-CN': '主技能种子', 'en-US': 'Main Skill Seed' },
    '副技能種子': { 'zh-TW': '副技能種子', 'zh-CN': '副技能种子', 'en-US': 'Sub Skill Seed' },
    '萬能糖果S': { 'zh-TW': '萬能糖果S', 'zh-CN': '万能糖果S', 'en-US': 'Handy Candy S' },
    '萬能糖果M': { 'zh-TW': '萬能糖果M', 'zh-CN': '万能糖果M', 'en-US': 'Handy Candy M' },
    '萬能糖果L': { 'zh-TW': '萬能糖果L', 'zh-CN': '万能糖果L', 'en-US': 'Handy Candy L' },
    '午睡放鬆券': { 'zh-TW': '午睡放鬆券', 'zh-CN': '午睡放松券', 'en-US': 'E-Zzz Travel Ticket' },
    '寶可夢糖果': { 'zh-TW': '寶可夢糖果', 'zh-CN': '宝可梦糖果', 'en-US': 'Pokémon Candy' },
    '万能糖果S': { 'zh-TW': '萬能糖果S', 'zh-CN': '万能糖果S', 'en-US': 'Handy Candy S' },
    '万能糖果M': { 'zh-TW': '萬能糖果M', 'zh-CN': '万能糖果M', 'en-US': 'Handy Candy M' },
    '万能糖果L': { 'zh-TW': '萬能糖果L', 'zh-CN': '万能糖果L', 'en-US': 'Handy Candy L' },
    '主技能种子': { 'zh-TW': '主技能種子', 'zh-CN': '主技能种子', 'en-US': 'Main Skill Seed' },
    '副技能种子': { 'zh-TW': '副技能種子', 'zh-CN': '副技能种子', 'en-US': 'Sub Skill Seed' },
    '宝可沙布蕾': { 'zh-TW': '寶可沙布蕾', 'zh-CN': '宝可沙布蕾', 'en-US': 'Poké Biscuit' },
    '超级沙布蕾': { 'zh-TW': '超級沙布蕾', 'zh-CN': '超级沙布蕾', 'en-US': 'Great Biscuit' },
    '高级沙布蕾': { 'zh-TW': '高級沙布蕾', 'zh-CN': '高级沙布蕾', 'en-US': 'Ultra Biscuit' },
    '大师沙布蕾': { 'zh-TW': '大師沙布蕾', 'zh-CN': '大师沙布蕾', 'en-US': 'Master Biscuit' },
    '午睡放松券': { 'zh-TW': '午睡放鬆券', 'zh-CN': '午睡放松券', 'en-US': 'E-Zzz Travel Ticket' },
    '小火龍薰香': { 'zh-TW': '小火龍薰香', 'zh-CN': '小火龙熏香', 'en-US': 'Charmander Incense' },
    '小火龙熏香': { 'zh-TW': '小火龍薰香', 'zh-CN': '小火龙熏香', 'en-US': 'Charmander Incense' },
    '傑尼龜薰香': { 'zh-TW': '傑尼龜薰香', 'zh-CN': '杰尼龟熏香', 'en-US': 'Squirtle Incense' },
    '杰尼龟熏香': { 'zh-TW': '傑尼龜薰香', 'zh-CN': '杰尼龟熏香', 'en-US': 'Squirtle Incense' },
    '穿山鼠薰香': { 'zh-TW': '穿山鼠薰香', 'zh-CN': '穿山鼠熏香', 'en-US': 'Sandshrew Incense' },
    '穿山鼠熏香': { 'zh-TW': '穿山鼠薰香', 'zh-CN': '穿山鼠熏香', 'en-US': 'Sandshrew Incense' },
    '卡蒂狗薰香': { 'zh-TW': '卡蒂狗薰香', 'zh-CN': '卡蒂狗熏香', 'en-US': 'Growlithe Incense' },
    '卡蒂狗熏香': { 'zh-TW': '卡蒂狗薰香', 'zh-CN': '卡蒂狗熏香', 'en-US': 'Growlithe Incense' },
    '呆呆獸薰香': { 'zh-TW': '呆呆獸薰香', 'zh-CN': '呆呆兽熏香', 'en-US': 'Slowpoke Incense' },
    '呆呆兽熏香': { 'zh-TW': '呆呆獸薰香', 'zh-CN': '呆呆兽熏香', 'en-US': 'Slowpoke Incense' },
    '小福蛋薰香': { 'zh-TW': '小福蛋薰香', 'zh-CN': '小福蛋熏香', 'en-US': 'Happiny Incense' },
    '小福蛋熏香': { 'zh-TW': '小福蛋薰香', 'zh-CN': '小福蛋熏香', 'en-US': 'Happiny Incense' },
    '吉利蛋薰香': { 'zh-TW': '吉利蛋薰香', 'zh-CN': '吉利蛋熏香', 'en-US': 'Chansey Incense' },
    '吉利蛋熏香': { 'zh-TW': '吉利蛋薰香', 'zh-CN': '吉利蛋熏香', 'en-US': 'Chansey Incense' },
    '魔尼尼薰香': { 'zh-TW': '魔尼尼薰香', 'zh-CN': '魔尼尼熏香', 'en-US': 'Mime Jr. Incense' },
    '魔尼尼熏香': { 'zh-TW': '魔尼尼薰香', 'zh-CN': '魔尼尼熏香', 'en-US': 'Mime Jr. Incense' },
    '凱羅斯薰香': { 'zh-TW': '凱羅斯薰香', 'zh-CN': '凯罗斯熏香', 'en-US': 'Pinsir Incense' },
    '凯罗斯熏香': { 'zh-TW': '凱羅斯薰香', 'zh-CN': '凯罗斯熏香', 'en-US': 'Pinsir Incense' },
    '百變怪薰香': { 'zh-TW': '百變怪薰香', 'zh-CN': '百变怪熏香', 'en-US': 'Ditto Incense' },
    '百变怪熏香': { 'zh-TW': '百變怪薰香', 'zh-CN': '百变怪熏香', 'en-US': 'Ditto Incense' },
    '迷你龍薰香': { 'zh-TW': '迷你龍薰香', 'zh-CN': '迷你龙熏香', 'en-US': 'Dratini Incense' },
    '迷你龙熏香': { 'zh-TW': '迷你龍薰香', 'zh-CN': '迷你龙熏香', 'en-US': 'Dratini Incense' },
    '菊草葉薰香': { 'zh-TW': '菊草葉薰香', 'zh-CN': '菊草叶熏香', 'en-US': 'Chikorita Incense' },
    '菊草叶熏香': { 'zh-TW': '菊草葉薰香', 'zh-CN': '菊草叶熏香', 'en-US': 'Chikorita Incense' },
    '火球鼠薰香': { 'zh-TW': '火球鼠薰香', 'zh-CN': '火球鼠熏香', 'en-US': 'Cyndaquil Incense' },
    '火球鼠熏香': { 'zh-TW': '火球鼠薰香', 'zh-CN': '火球鼠熏香', 'en-US': 'Cyndaquil Incense' },
    '小鋸鱷薰香': { 'zh-TW': '小鋸鱷薰香', 'zh-CN': '小锯鳄熏香', 'en-US': 'Totodile Incense' },
    '小锯鳄熏香': { 'zh-TW': '小鋸鱷薰香', 'zh-CN': '小锯鳄熏香', 'en-US': 'Totodile Incense' },
    '天然雀薰香': { 'zh-TW': '天然雀薰香', 'zh-CN': '天然雀熏香', 'en-US': 'Natu Incense' },
    '天然雀熏香': { 'zh-TW': '天然雀薰香', 'zh-CN': '天然雀熏香', 'en-US': 'Natu Incense' },
    '咩利羊薰香': { 'zh-TW': '咩利羊薰香', 'zh-CN': '咩利羊熏香', 'en-US': 'Mareep Incense' },
    '咩利羊熏香': { 'zh-TW': '咩利羊薰香', 'zh-CN': '咩利羊熏香', 'en-US': 'Mareep Incense' },
    '黑暗鴉薰香': { 'zh-TW': '黑暗鴉薰香', 'zh-CN': '黑暗鸦熏香', 'en-US': 'Murkrow Incense' },
    '黑暗鸦熏香': { 'zh-TW': '黑暗鴉薰香', 'zh-CN': '黑暗鸦熏香', 'en-US': 'Murkrow Incense' },
    '小果然薰香': { 'zh-TW': '小果然薰香', 'zh-CN': '小果然熏香', 'en-US': 'Wynaut Incense' },
    '小果然熏香': { 'zh-TW': '小果然薰香', 'zh-CN': '小果然熏香', 'en-US': 'Wynaut Incense' },
    '木守宮薰香': { 'zh-TW': '木守宮薰香', 'zh-CN': '木守宫熏香', 'en-US': 'Treecko Incense' },
    '木守宫熏香': { 'zh-TW': '木守宮薰香', 'zh-CN': '木守宫熏香', 'en-US': 'Treecko Incense' },
    '火稚雞薰香': { 'zh-TW': '火稚雞薰香', 'zh-CN': '火稚鸡熏香', 'en-US': 'Torchic Incense' },
    '火稚鸡熏香': { 'zh-TW': '火稚雞薰香', 'zh-CN': '火稚鸡熏香', 'en-US': 'Torchic Incense' },
    '水躍魚薰香': { 'zh-TW': '水躍魚薰香', 'zh-CN': '水跃鱼熏香', 'en-US': 'Mudkip Incense' },
    '水跃鱼熏香': { 'zh-TW': '水躍魚薰香', 'zh-CN': '水跃鱼熏香', 'en-US': 'Mudkip Incense' },
    '大嘴娃薰香': { 'zh-TW': '大嘴娃薰香', 'zh-CN': '大嘴娃熏香', 'en-US': 'Mawile Incense' },
    '大嘴娃熏香': { 'zh-TW': '大嘴娃薰香', 'zh-CN': '大嘴娃熏香', 'en-US': 'Mawile Incense' },
    '大顎蟻薰香': { 'zh-TW': '大顎蟻薰香', 'zh-CN': '大颚蚁熏香', 'en-US': 'Trapinch Incense' },
    '大颚蚁熏香': { 'zh-TW': '大顎蟻薰香', 'zh-CN': '大颚蚁熏香', 'en-US': 'Trapinch Incense' },
    '寶貝龍薰香': { 'zh-TW': '寶貝龍薰香', 'zh-CN': '宝贝龙熏香', 'en-US': 'Bagon Incense' },
    '宝贝龙熏香': { 'zh-TW': '寶貝龍薰香', 'zh-CN': '宝贝龙熏香', 'en-US': 'Bagon Incense' },
    '草苗龜薰香': { 'zh-TW': '草苗龜薰香', 'zh-CN': '草苗龟熏香', 'en-US': 'Turtwig Incense' },
    '草苗龟熏香': { 'zh-TW': '草苗龜薰香', 'zh-CN': '草苗龟熏香', 'en-US': 'Turtwig Incense' },
    '波加曼薰香': { 'zh-TW': '波加曼薰香', 'zh-CN': '波加曼熏香', 'en-US': 'Piplup Incense' },
    '波加曼熏香': { 'zh-TW': '波加曼薰香', 'zh-CN': '波加曼熏香', 'en-US': 'Piplup Incense' },
    '小貓怪薰香': { 'zh-TW': '小貓怪薰香', 'zh-CN': '小猫怪熏香', 'en-US': 'Shinx Incense' },
    '小猫怪熏香': { 'zh-TW': '小貓怪薰香', 'zh-CN': '小猫怪熏香', 'en-US': 'Shinx Incense' },
    '飄飄球薰香': { 'zh-TW': '飄飄球薰香', 'zh-CN': '飘飘球熏香', 'en-US': 'Drifloon Incense' },
    '飘飘球熏香': { 'zh-TW': '飄飄球薰香', 'zh-CN': '飘飘球熏香', 'en-US': 'Drifloon Incense' },
    '花岩怪薰香': { 'zh-TW': '花岩怪薰香', 'zh-CN': '花岩怪熏香', 'en-US': 'Spiritomb Incense' },
    '花岩怪熏香': { 'zh-TW': '花岩怪薰香', 'zh-CN': '花岩怪熏香', 'en-US': 'Spiritomb Incense' },
    '食夢夢薰香': { 'zh-TW': '食夢夢薰香', 'zh-CN': '食梦梦熏香', 'en-US': 'Munna Incense' },
    '食梦梦熏香': { 'zh-TW': '食夢夢薰香', 'zh-CN': '食梦梦熏香', 'en-US': 'Munna Incense' },
    '石居蟹薰香': { 'zh-TW': '石居蟹薰香', 'zh-CN': '石居蟹熏香', 'en-US': 'Dwebble Incense' },
    '石居蟹熏香': { 'zh-TW': '石居蟹薰香', 'zh-CN': '石居蟹熏香', 'en-US': 'Dwebble Incense' },
    '咚咚鼠薰香': { 'zh-TW': '咚咚鼠薰香', 'zh-CN': '咚咚鼠熏香', 'en-US': 'Dedenne Incense' },
    '咚咚鼠熏香': { 'zh-TW': '咚咚鼠薰香', 'zh-CN': '咚咚鼠熏香', 'en-US': 'Dedenne Incense' },
    '童偶熊薰香': { 'zh-TW': '童偶熊薰香', 'zh-CN': '童偶熊熏香', 'en-US': 'Stufful Incense' },
    '童偶熊熏香': { 'zh-TW': '童偶熊薰香', 'zh-CN': '童偶熊熏香', 'en-US': 'Stufful Incense' },
    '謎擬Q薰香': { 'zh-TW': '謎擬Q薰香', 'zh-CN': '谜拟Q熏香', 'en-US': 'Mimikyu Incense' },
    '谜拟Q熏香': { 'zh-TW': '謎擬Q薰香', 'zh-CN': '谜拟Q熏香', 'en-US': 'Mimikyu Incense' },
    '老翁龍薰香': { 'zh-TW': '老翁龍薰香', 'zh-CN': '老翁龙熏香', 'en-US': 'Drampa Incense' },
    '老翁龙熏香': { 'zh-TW': '老翁龍薰香', 'zh-CN': '老翁龙熏香', 'en-US': 'Drampa Incense' },
    '古月鳥薰香': { 'zh-TW': '古月鳥薰香', 'zh-CN': '古月鸟熏香', 'en-US': 'Cramorant Incense' },
    '古月鸟熏香': { 'zh-TW': '古月鳥薰香', 'zh-CN': '古月鸟熏香', 'en-US': 'Cramorant Incense' },
    '毒電嬰薰香': { 'zh-TW': '毒電嬰薰香', 'zh-CN': '毒电婴熏香', 'en-US': 'Toxel Incense' },
    '毒电婴熏香': { 'zh-TW': '毒電嬰薰香', 'zh-CN': '毒电婴熏香', 'en-US': 'Toxel Incense' },
    '新葉喵薰香': { 'zh-TW': '新葉喵薰香', 'zh-CN': '新叶喵熏香', 'en-US': 'Sprigatito Incense' },
    '新叶喵熏香': { 'zh-TW': '新葉喵薰香', 'zh-CN': '新叶喵熏香', 'en-US': 'Sprigatito Incense' },
    '呆火鱷薰香': { 'zh-TW': '呆火鱷薰香', 'zh-CN': '呆火鳄熏香', 'en-US': 'Fuecoco Incense' },
    '呆火鳄熏香': { 'zh-TW': '呆火鱷薰香', 'zh-CN': '呆火鳄熏香', 'en-US': 'Fuecoco Incense' },
    '潤水鴨薰香': { 'zh-TW': '潤水鴨薰香', 'zh-CN': '润水鸭熏香', 'en-US': 'Quaxly Incense' },
    '润水鸭熏香': { 'zh-TW': '潤水鴨薰香', 'zh-CN': '润水鸭熏香', 'en-US': 'Quaxly Incense' },
    '小鍛匠薰香': { 'zh-TW': '小鍛匠薰香', 'zh-CN': '小锻匠熏香', 'en-US': 'Tinkatink Incense' },
    '小锻匠熏香': { 'zh-TW': '小鍛匠薰香', 'zh-CN': '小锻匠熏香', 'en-US': 'Tinkatink Incense' },
    '萬能糖果': { 'zh-TW': '萬能糖果', 'zh-CN': '万能糖果', 'en-US': 'Handy Candy' },
    '夢之塊S': { 'zh-TW': '夢之塊S', 'zh-CN': '梦之块S', 'en-US': 'Dream Cluster S' },
    '夢之塊M': { 'zh-TW': '夢之塊M', 'zh-CN': '梦之块M', 'en-US': 'Dream Cluster M' },
    '夢之塊L': { 'zh-TW': '夢之塊L', 'zh-CN': '梦之块L', 'en-US': 'Dream Cluster L' },
    '夢之碎片': { 'zh-TW': '夢之碎片', 'zh-CN': '梦之碎片', 'en-US': 'Dream Shards' },
    '友好薰香': { 'zh-TW': '友好薰香', 'zh-CN': '友好熏香', 'en-US': 'Friend Incense' },
    '成長薰香': { 'zh-TW': '成長薰香', 'zh-CN': '成长熏香', 'en-US': 'Growth Incense' },
    '幸運薰香': { 'zh-TW': '幸運薰香', 'zh-CN': '幸运熏香', 'en-US': 'Luck Incense' },
    '專注薰香': { 'zh-TW': '專注薰香', 'zh-CN': '专注熏香', 'en-US': 'Focus Incense' },
    '通透薰香': { 'zh-TW': '通透薰香', 'zh-CN': '通透熏香', 'en-US': 'Pure Incense' },
    '回復薰香': { 'zh-TW': '回復薰香', 'zh-CN': '回复熏香', 'en-US': 'Recovery Incense' },
    '專用薰香': { 'zh-TW': '專用薰香', 'zh-CN': '专用熏香', 'en-US': 'Specific Incense' },
    '睡眠點數': { 'zh-TW': '睡眠點數', 'zh-CN': '睡眠点数', 'en-US': 'Sleep Points' },
    '幫手哨子': { 'zh-TW': '幫手哨子', 'zh-CN': '帮手哨子', 'en-US': 'Helper Whistle' },
    '好露營券': { 'zh-TW': '好露營券', 'zh-CN': '好露营券', 'en-US': 'Good Camp Ticket' },
    '能量枕頭': { 'zh-TW': '能量枕頭', 'zh-CN': '活力枕头', 'en-US': 'Energy Pillow' },
    '活力枕頭': { 'zh-TW': '活力枕頭', 'zh-CN': '活力枕头', 'en-US': 'Energy Pillow' },
    '食材券S': { 'zh-TW': '食材券S', 'zh-CN': '食材券S', 'en-US': 'Ingredient Ticket S' },
    '食材券M': { 'zh-TW': '食材券M', 'zh-CN': '食材券M', 'en-US': 'Ingredient Ticket M' },
    '淨白薄荷': { 'zh-TW': '淨白薄荷', 'zh-CN': '净白薄荷', 'en-US': 'Cleanse Mint' },
    '太陽之石': { 'zh-TW': '太陽之石', 'zh-CN': '太阳之石', 'en-US': 'Sun Stone' },
    '太阳之石': { 'zh-TW': '太陽之石', 'zh-CN': '太阳之石', 'en-US': 'Sun Stone' },
    '覺醒之石': { 'zh-TW': '覺醒之石', 'zh-CN': '觉醒之石', 'en-US': 'Dawn Stone' },
    '觉醒之石': { 'zh-TW': '覺醒之石', 'zh-CN': '觉醒之石', 'en-US': 'Dawn Stone' },
    '渾圓之石': { 'zh-TW': '渾圓之石', 'zh-CN': '浑圆之石', 'en-US': 'Oval Stone' },
    '浑圆之石': { 'zh-TW': '渾圓之石', 'zh-CN': '浑圆之石', 'en-US': 'Oval Stone' },
    '王者之證': { 'zh-TW': '王者之證', 'zh-CN': '王者之证', 'en-US': 'King\'s Rock' },
    '王者之证': { 'zh-TW': '王者之證', 'zh-CN': '王者之证', 'en-US': 'King\'s Rock' },
    '銳利之爪': { 'zh-TW': '銳利之爪', 'zh-CN': '锐利之爪', 'en-US': 'Razor Claw' },
    '锐利之爪': { 'zh-TW': '銳利之爪', 'zh-CN': '锐利之爪', 'en-US': 'Razor Claw' },
    '成长熏香': { 'zh-TW': '成長薰香', 'zh-CN': '成长熏香', 'en-US': 'Growth Incense' },
    '幸运熏香': { 'zh-TW': '幸運薰香', 'zh-CN': '幸运熏香', 'en-US': 'Luck Incense' },
    '专注熏香': { 'zh-TW': '專注薰香', 'zh-CN': '专注熏香', 'en-US': 'Focus Incense' },
    '友好熏香': { 'zh-TW': '友好薰香', 'zh-CN': '友好熏香', 'en-US': 'Friend Incense' },
    '回复熏香': { 'zh-TW': '回復薰香', 'zh-CN': '回复熏香', 'en-US': 'Recovery Incense' },
    '通透熏香': { 'zh-TW': '通透薰香', 'zh-CN': '通透熏香', 'en-US': 'Pure Incense' },
    '梦之块S': { 'zh-TW': '夢之塊S', 'zh-CN': '梦之块S', 'en-US': 'Dream Cluster S' },
    '梦之块M': { 'zh-TW': '夢之塊M', 'zh-CN': '梦之块M', 'en-US': 'Dream Cluster M' },
    '梦之块L': { 'zh-TW': '夢之塊L', 'zh-CN': '梦之块L', 'en-US': 'Dream Cluster L' },
    '净白薄荷': { 'zh-TW': '淨白薄荷', 'zh-CN': '净白薄荷', 'en-US': 'Cleanse Mint' },
    '活力枕头': { 'zh-TW': '活力枕頭', 'zh-CN': '活力枕头', 'en-US': 'Energy Pillow' },
    '帮手哨子': { 'zh-TW': '幫手哨子', 'zh-CN': '帮手哨子', 'en-US': 'Helper Whistle' },
    '好露营券': { 'zh-TW': '好露營券', 'zh-CN': '好露营券', 'en-US': 'Good Camp Ticket' },
    '皮丘薰香': { 'zh-TW': '皮丘薰香', 'zh-CN': '皮丘熏香', 'en-US': 'Pichu Incense' },
    '皮丘熏香': { 'zh-TW': '皮丘薰香', 'zh-CN': '皮丘熏香', 'en-US': 'Pichu Incense' },
    '六尾薰香': { 'zh-TW': '六尾薰香', 'zh-CN': '六尾熏香', 'en-US': 'Vulpix Incense' },
    '六尾熏香': { 'zh-TW': '六尾薰香', 'zh-CN': '六尾熏香', 'en-US': 'Vulpix Incense' },
    '胖丁薰香': { 'zh-TW': '胖丁薰香', 'zh-CN': '胖丁熏香', 'en-US': 'Jigglypuff Incense' },
    '胖丁熏香': { 'zh-TW': '胖丁薰香', 'zh-CN': '胖丁熏香', 'en-US': 'Jigglypuff Incense' },
    '鬼斯薰香': { 'zh-TW': '鬼斯薰香', 'zh-CN': '鬼斯熏香', 'en-US': 'Gastly Incense' },
    '鬼斯熏香': { 'zh-TW': '鬼斯薰香', 'zh-CN': '鬼斯熏香', 'en-US': 'Gastly Incense' },
    '伊布薰香': { 'zh-TW': '伊布薰香', 'zh-CN': '伊布熏香', 'en-US': 'Eevee Incense' },
    '伊布熏香': { 'zh-TW': '伊布薰香', 'zh-CN': '伊布熏香', 'en-US': 'Eevee Incense' },
    '超夢薰香': { 'zh-TW': '超夢薰香', 'zh-CN': '超梦熏香', 'en-US': 'Mewtwo Incense' },
    '超梦熏香': { 'zh-TW': '超夢薰香', 'zh-CN': '超梦熏香', 'en-US': 'Mewtwo Incense' },
    '烏波薰香': { 'zh-TW': '烏波薰香', 'zh-CN': '乌波熏香', 'en-US': 'Wooper Incense' },
    '乌波熏香': { 'zh-TW': '烏波薰香', 'zh-CN': '乌波熏香', 'en-US': 'Wooper Incense' },
    '壺壺薰香': { 'zh-TW': '壺壺薰香', 'zh-CN': '壶壶熏香', 'en-US': 'Shuckle Incense' },
    '壶壶熏香': { 'zh-TW': '壺壺薰香', 'zh-CN': '壶壶熏香', 'en-US': 'Shuckle Incense' },
    '雷公薰香': { 'zh-TW': '雷公薰香', 'zh-CN': '雷公熏香', 'en-US': 'Raikou Incense' },
    '雷公熏香': { 'zh-TW': '雷公薰香', 'zh-CN': '雷公熏香', 'en-US': 'Raikou Incense' },
    '炎帝薰香': { 'zh-TW': '炎帝薰香', 'zh-CN': '炎帝熏香', 'en-US': 'Entei Incense' },
    '炎帝熏香': { 'zh-TW': '炎帝薰香', 'zh-CN': '炎帝熏香', 'en-US': 'Entei Incense' },
    '水君薰香': { 'zh-TW': '水君薰香', 'zh-CN': '水君熏香', 'en-US': 'Suicune Incense' },
    '水君熏香': { 'zh-TW': '水君薰香', 'zh-CN': '水君熏香', 'en-US': 'Suicune Incense' },
    '嗡蝠薰香': { 'zh-TW': '嗡蝠薰香', 'zh-CN': '嗡蝠熏香', 'en-US': 'Noibat Incense' },
    '嗡蝠熏香': { 'zh-TW': '嗡蝠薰香', 'zh-CN': '嗡蝠熏香', 'en-US': 'Noibat Incense' },
    '萌虻薰香': { 'zh-TW': '萌虻薰香', 'zh-CN': '萌虻熏香', 'en-US': 'Cutiefly Incense' },
    '萌虻熏香': { 'zh-TW': '萌虻薰香', 'zh-CN': '萌虻熏香', 'en-US': 'Cutiefly Incense' },
    '布撥薰香': { 'zh-TW': '布撥薰香', 'zh-CN': '布拨熏香', 'en-US': 'Pawmi Incense' },
    '布拨熏香': { 'zh-TW': '布撥薰香', 'zh-CN': '布拨熏香', 'en-US': 'Pawmi Incense' },
    '走鯨薰香': { 'zh-TW': '走鯨薰香', 'zh-CN': '走鲸熏香', 'en-US': 'Cetoddle Incense' },
    '走鲸熏香': { 'zh-TW': '走鯨薰香', 'zh-CN': '走鲸熏香', 'en-US': 'Cetoddle Incense' },
    '夢之塊': { 'zh-TW': '夢之塊', 'zh-CN': '梦之块', 'en-US': 'Dream Cluster' },
    '露營券': { 'zh-TW': '露營券', 'zh-CN': '露营券', 'en-US': 'Good Camp Ticket' },
    '食材券': { 'zh-TW': '食材券', 'zh-CN': '食材券', 'en-US': 'Ingredient Ticket' },
    '雷之石': { 'zh-TW': '雷之石', 'zh-CN': '雷之石', 'en-US': 'Thunder Stone' },
    '火之石': { 'zh-TW': '火之石', 'zh-CN': '火之石', 'en-US': 'Fire Stone' },
    '水之石': { 'zh-TW': '水之石', 'zh-CN': '水之石', 'en-US': 'Water Stone' },
    '葉之石': { 'zh-TW': '葉之石', 'zh-CN': '叶之石', 'en-US': 'Leaf Stone' },
    '叶之石': { 'zh-TW': '葉之石', 'zh-CN': '叶之石', 'en-US': 'Leaf Stone' },
    '月之石': { 'zh-TW': '月之石', 'zh-CN': '月之石', 'en-US': 'Moon Stone' },
    '冰之石': { 'zh-TW': '冰之石', 'zh-CN': '冰之石', 'en-US': 'Ice Stone' },
    '光之石': { 'zh-TW': '光之石', 'zh-CN': '光之石', 'en-US': 'Shiny Stone' },
    '暗之石': { 'zh-TW': '暗之石', 'zh-CN': '暗之石', 'en-US': 'Dusk Stone' },
    '日之石': { 'zh-TW': '日之石', 'zh-CN': '日之石', 'en-US': 'Sun Stone' },
    '聯繫繩': { 'zh-TW': '聯繫繩', 'zh-CN': '联系绳', 'en-US': 'Linking Cord' },
    '联系绳': { 'zh-TW': '聯繫繩', 'zh-CN': '联系绳', 'en-US': 'Linking Cord' },
    '金屬膜': { 'zh-TW': '金屬膜', 'zh-CN': '金属膜', 'en-US': 'Metal Coat' },
    '金属膜': { 'zh-TW': '金屬膜', 'zh-CN': '金属膜', 'en-US': 'Metal Coat' },
    '薰香': { 'zh-TW': '薰香', 'zh-CN': '熏香', 'en-US': 'Incense' },
    '糖果': { 'zh-TW': '糖果', 'zh-CN': '糖果', 'en-US': 'Candy' },
    '鑽石': { 'zh-TW': '鑽石', 'zh-CN': '钻石', 'en-US': 'Diamonds' }
  };
  // 屬性名稱官方英中對照
  const TYPE_NAMES = {
    '一般': { 'zh-TW': '一般', 'en-US': 'Normal' },
    '火': { 'zh-TW': '火', 'en-US': 'Fire' },
    '水': { 'zh-TW': '水', 'en-US': 'Water' },
    '電': { 'zh-TW': '電', 'en-US': 'Electric' },
    '草': { 'zh-TW': '草', 'en-US': 'Grass' },
    '冰': { 'zh-TW': '冰', 'en-US': 'Ice' },
    '格鬥': { 'zh-TW': '格鬥', 'en-US': 'Fighting' },
    '毒': { 'zh-TW': '毒', 'en-US': 'Poison' },
    '地面': { 'zh-TW': '地面', 'en-US': 'Ground' },
    '飛行': { 'zh-TW': '飛行', 'en-US': 'Flying' },
    '超能力': { 'zh-TW': '超能力', 'en-US': 'Psychic' },
    '超能': { 'zh-TW': '超能', 'en-US': 'Psychic' },
    '蟲': { 'zh-TW': '蟲', 'en-US': 'Bug' },
    '岩石': { 'zh-TW': '岩石', 'en-US': 'Rock' },
    '幽靈': { 'zh-TW': '幽靈', 'en-US': 'Ghost' },
    '龍': { 'zh-TW': '龍', 'en-US': 'Dragon' },
    '惡': { 'zh-TW': '惡', 'en-US': 'Dark' },
    '鋼': { 'zh-TW': '鋼', 'en-US': 'Steel' },
    '妖精': { 'zh-TW': '妖精', 'en-US': 'Fairy' }
  };

  // 專長類型官方英中對照
  const SPECIALTY_NAMES = {
    '樹果': { 'zh-TW': '樹果', 'en-US': 'Berries' },
    '樹果型': { 'zh-TW': '樹果型', 'en-US': 'Berries' },
    '食材': { 'zh-TW': '食材', 'en-US': 'Ingredients' },
    '食材型': { 'zh-TW': '食材型', 'en-US': 'Ingredients' },
    '技能': { 'zh-TW': '技能', 'en-US': 'Skills' },
    '技能型': { 'zh-TW': '技能型', 'en-US': 'Skills' },
    '全能': { 'zh-TW': '全能', 'en-US': 'All-Rounder' },
    '全能型': { 'zh-TW': '全能型', 'en-US': 'All-Rounder' },
    '全部': { 'zh-TW': '全能', 'en-US': 'All-Rounder' }
  };

  // 食材名稱官方英中對照 (19種食材全收錄)
  const INGREDIENT_NAMES = {
    '特選蘋果': { 'zh-TW': '特選蘋果', 'en-US': 'Fancy Apple' },
    '哞哞鮮奶': { 'zh-TW': '哞哞鮮奶', 'en-US': 'Moomoo Milk' },
    '純粹鮮奶': { 'zh-TW': '純粹鮮奶', 'en-US': 'Moomoo Milk' },
    '萌綠大豆': { 'zh-TW': '萌綠大豆', 'en-US': 'Greengrass Soybeans' },
    '甜甜蜜': { 'zh-TW': '甜甜蜜', 'en-US': 'Honey' },
    '豆製肉': { 'zh-TW': '豆製肉', 'en-US': 'Bean Sausage' },
    '暖暖薑': { 'zh-TW': '暖暖薑', 'en-US': 'Warming Ginger' },
    '好眠番茄': { 'zh-TW': '好眠番茄', 'en-US': 'Snoozy Tomato' },
    '特選蛋': { 'zh-TW': '特選蛋', 'en-US': 'Fancy Egg' },
    '純粹油': { 'zh-TW': '純粹油', 'en-US': 'Pure Oil' },
    '窩心洋芋': { 'zh-TW': '窩心洋芋', 'en-US': 'Soft Potato' },
    '火辣香草': { 'zh-TW': '火辣香草', 'en-US': 'Fiery Herb' },
    '萌綠玉米': { 'zh-TW': '萌綠玉米', 'en-US': 'Greengrass Corn' },
    '放鬆可可': { 'zh-TW': '放鬆可可', 'en-US': 'Soothing Cacao' },
    '醒腦咖啡豆': { 'zh-TW': '醒腦咖啡豆', 'en-US': 'Rousing Coffee' },
    '嫩亮酪梨': { 'zh-TW': '嫩亮酪梨', 'en-US': 'Glossy Avocado' },
    '品鮮蘑菇': { 'zh-TW': '品鮮蘑菇', 'en-US': 'Tasty Mushroom' },
    '粗枝大蔥': { 'zh-TW': '粗枝大蔥', 'en-US': 'Large Leek' },
    '沉甸甸南瓜': { 'zh-TW': '沉甸甸南瓜', 'en-US': 'Plump Pumpkin' },
    '美味尾巴': { 'zh-TW': '美味尾巴', 'en-US': 'Slowpoke Tail' },
    '一口堅果': { 'zh-TW': '一口堅果', 'zh-CN': '一口坚果', 'en-US': 'Snackable Nuts' }
  };

  // 樹果名稱官方英中對照 (18種屬性樹果全收錄)
  const BERRY_NAMES = {
    '藍異果': { 'zh-TW': '藍異果', 'en-US': 'Pamtre Berry' },
    '木子果': { 'zh-TW': '木子果', 'en-US': 'Lum Berry' },
    '芭亞果': { 'zh-TW': '芭亞果', 'en-US': 'Lum Berry' },
    '椰木果': { 'zh-TW': '椰木果', 'en-US': 'Pamtre Berry' },
    '異奇果': { 'zh-TW': '異奇果', 'en-US': 'Grepa Berry' },
    '檬果': { 'zh-TW': '檬果', 'en-US': 'Bluk Berry' },
    '桃桃果': { 'zh-TW': '桃桃果', 'en-US': 'Pecha Berry' },
    '芒念果': { 'zh-TW': '芒念果', 'en-US': 'Mago Berry' },
    '芒芒果': { 'zh-TW': '芒芒果', 'en-US': 'Mago Berry' },
    '蘋野果': { 'zh-TW': '蘋野果', 'en-US': 'Leppa Berry' },
    '櫻子果': { 'zh-TW': '櫻子果', 'en-US': 'Cheri Berry' },
    '柿仔果': { 'zh-TW': '柿仔果', 'en-US': 'Persim Berry' },
    '勿花果': { 'zh-TW': '勿花果', 'en-US': 'Figy Berry' },
    '文柚果': { 'zh-TW': '文柚果', 'en-US': 'Sitrus Berry' },
    '榴石果': { 'zh-TW': '榴石果', 'en-US': 'Durin Berry' },
    '墨莓果': { 'zh-TW': '墨莓果', 'en-US': 'Durin Berry' },
    '橙橙果': { 'zh-TW': '橙橙果', 'en-US': 'Oran Berry' },
    '芭拉果': { 'zh-TW': '芭拉果', 'en-US': 'Wiki Berry' },
    '零餘果': { 'zh-TW': '零餘果', 'en-US': 'Chesto Berry' },
    '生薑果': { 'zh-TW': '生薑果', 'en-US': 'Rawst Berry' },
    '靛莓果': { 'zh-TW': '靛莓果', 'en-US': 'Belue Berry' },
    '巧可果': { 'zh-TW': '巧可果', 'en-US': 'Yache Berry' },
    '番荔果': { 'zh-TW': '番荔果', 'en-US': 'Magost Berry' }
  };

  // 性格名稱官方英中對照 (25種全收錄)
  const NATURE_NAMES = {
    '固執': { 'zh-TW': '固執', 'en-US': 'Adamant' },
    '勇敢': { 'zh-TW': '勇敢', 'en-US': 'Brave' },
    '怕寂寞': { 'zh-TW': '怕寂寞', 'en-US': 'Lonely' },
    '頑皮': { 'zh-TW': '頑皮', 'en-US': 'Naughty' },
    '大膽': { 'zh-TW': '大膽', 'en-US': 'Bold' },
    '淘氣': { 'zh-TW': '淘氣', 'en-US': 'Impish' },
    '悠閒': { 'zh-TW': '悠閒', 'en-US': 'Relaxed' },
    '樂天': { 'zh-TW': '樂天', 'en-US': 'Lax' },
    '內斂': { 'zh-TW': '內斂', 'en-US': 'Modest' },
    '慢吞吞': { 'zh-TW': '慢吞吞', 'en-US': 'Mild' },
    '冷靜': { 'zh-TW': '冷靜', 'en-US': 'Quiet' },
    '馬虎': { 'zh-TW': '馬虎', 'en-US': 'Rash' },
    '溫和': { 'zh-TW': '溫和', 'en-US': 'Calm' },
    '溫順': { 'zh-TW': '溫順', 'en-US': 'Gentle' },
    '慎重': { 'zh-TW': '慎重', 'en-US': 'Careful' },
    '自大': { 'zh-TW': '自大', 'en-US': 'Sassy' },
    '膽小': { 'zh-TW': '膽小', 'en-US': 'Timid' },
    '急躁': { 'zh-TW': '急躁', 'en-US': 'Hasty' },
    '爽朗': { 'zh-TW': '爽朗', 'en-US': 'Jolly' },
    '天真': { 'zh-TW': '天真', 'en-US': 'Naive' },
    '坦率': { 'zh-TW': '坦率', 'en-US': 'Hardy' },
    '認真': { 'zh-TW': '認真', 'en-US': 'Docile' },
    '害羞': { 'zh-TW': '害羞', 'en-US': 'Bashful' },
    '浮躁': { 'zh-TW': '浮躁', 'en-US': 'Quirky' },
    '勤奮': { 'zh-TW': '勤奮', 'en-US': 'Serious' }
  };

  // 主技能官方英中對照 (包含基礎名稱、變體招式與神獸專屬 - 嚴格遵照官方 Sleep 英文命名)
  const MAIN_SKILL_NAMES = {
    // 基礎主技能系列
    '能量填充S': { 'zh-TW': '能量填充S', 'en-US': 'Charge Strength S' },
    '能量填充S (固定)': { 'zh-TW': '能量填充S (固定)', 'en-US': 'Charge Strength S (Fixed)' },
    '能量填充S（固定）': { 'zh-TW': '能量填充S（固定）', 'en-US': 'Charge Strength S (Fixed)' },
    '能量填充S (固定值)': { 'zh-TW': '能量填充S (固定值)', 'en-US': 'Charge Strength S (Fixed)' },
    '能量填充S (隨機/變動值)': { 'zh-TW': '能量填充S (隨機/變動值)', 'en-US': 'Charge Strength S (Random)' },
    '能量填充S (隨機)': { 'zh-TW': '能量填充S (隨機)', 'en-US': 'Charge Strength S (Random)' },
    '能量填充S（隨機）': { 'zh-TW': '能量填充S（隨機）', 'en-US': 'Charge Strength S (Random)' },
    '能量填充M': { 'zh-TW': '能量填充M', 'en-US': 'Charge Strength M' },
    '能量填充M (固定)': { 'zh-TW': '能量填充M (固定)', 'en-US': 'Charge Strength M (Fixed)' },
    '能量填充M（固定）': { 'zh-TW': '能量填充M（固定）', 'en-US': 'Charge Strength M (Fixed)' },
    '能量填充M (固定值)': { 'zh-TW': '能量填充M (固定值)', 'en-US': 'Charge Strength M (Fixed)' },
    
    '食材獲取S': { 'zh-TW': '食材獲取S', 'en-US': 'Ingredient Magnet S' },
    '食材獲取M': { 'zh-TW': '食材獲取M', 'en-US': 'Ingredient Magnet M' },
    '食材精選S': { 'zh-TW': '食材精選S', 'en-US': 'Ingredient Selection S' },
    '食材精選': { 'zh-TW': '食材精選', 'en-US': 'Ingr. Selection' },
    '食材隨機S': { 'zh-TW': '食材隨機S', 'en-US': 'Random Ingredients S' },
    
    '料理強化S': { 'zh-TW': '料理強化S', 'en-US': 'Cooking Power-Up S' },
    '料理強化S (擴充鍋子容量)': { 'zh-TW': '料理強化S (擴充鍋子容量)', 'en-US': 'Cooking Power-Up S' },
    '料理擴大S': { 'zh-TW': '料理擴大S', 'en-US': 'Cooking Power-Up S' },
    '料理成功S': { 'zh-TW': '料理成功S', 'en-US': 'Tasty Chance S' },
    '料理成功S (漂亮成功率提升)': { 'zh-TW': '料理成功S (漂亮成功率提升)', 'en-US': 'Tasty Chance S' },
    '料理成功率提升S': { 'zh-TW': '料理成功率提升S', 'en-US': 'Tasty Chance S' },
    
    '活力填充S': { 'zh-TW': '活力填充S', 'en-US': 'Charge Energy S' },
    '活力充填S': { 'zh-TW': '活力充填S', 'en-US': 'Charge Energy S' },
    '自體活力回復S': { 'zh-TW': '自體活力回復S', 'en-US': 'Charge Energy S' },
    '活力療癒S': { 'zh-TW': '活力療癒S', 'en-US': 'Energizing Cheer S' },
    '活力充沛S': { 'zh-TW': '活力充沛S', 'en-US': 'Energizing Cheer S' },
    '活力全體療癒S': { 'zh-TW': '活力全體療癒S', 'en-US': 'Energy for Everyone S' },
    '全體療癒S': { 'zh-TW': '全體療癒S', 'en-US': 'Energy for Everyone S' },
    '全體能量回復S': { 'zh-TW': '全體能量回復S', 'en-US': 'Energy for Everyone S' },
    
    '幫手支援S': { 'zh-TW': '幫手支援S', 'en-US': 'Extra Helpful S' },
    '幫手照應S': { 'zh-TW': '幫手照應S', 'zh-CN': '帮手照应S', 'en-US': 'Skillful Help S' },
    '幫手加速': { 'zh-TW': '幫手加速', 'en-US': 'Helper Boost' },
    '幫手加速 (屬性) (神獸專屬)': { 'zh-TW': '幫手加速 (屬性) (神獸專屬)', 'en-US': 'Helper Boost' },
    '幫手加速（屬性）（神獸專屬）': { 'zh-TW': '幫手加速（屬性）（神獸專屬）', 'en-US': 'Helper Boost' },
    '幫手加速（電）': { 'zh-TW': '幫手加速（電）', 'en-US': 'Helper Boost (Electric)' },
    '幫手加速 (電)': { 'zh-TW': '幫手加速 (電)', 'en-US': 'Helper Boost (Electric)' },
    '幫手加速（火）': { 'zh-TW': '幫手加速（火）', 'en-US': 'Helper Boost (Fire)' },
    '幫手加速 (火)': { 'zh-TW': '幫手加速 (火)', 'en-US': 'Helper Boost (Fire)' },
    '幫手加速（水）': { 'zh-TW': '幫手加速（水）', 'en-US': 'Helper Boost (Water)' },
    '幫手加速 (水)': { 'zh-TW': '幫手加速 (水)', 'en-US': 'Helper Boost (Water)' },
    '雷公幫手支援': { 'zh-TW': '雷公幫手支援', 'en-US': 'Raikou Helper Boost' },
    '炎帝幫手支援': { 'zh-TW': '炎帝幫手支援', 'en-US': 'Entei Helper Boost' },
    '水君幫手支援': { 'zh-TW': '水君幫手支援', 'en-US': 'Suicune Helper Boost' },
    '傳說降臨（雷公）': { 'zh-TW': '傳說降臨（雷公）', 'en-US': 'Raikou Helper Boost' },
    '傳說降臨（炎帝）': { 'zh-TW': '傳說降臨（炎帝）', 'en-US': 'Entei Helper Boost' },
    '傳說降臨（水君）': { 'zh-TW': '傳說降臨（水君）', 'en-US': 'Suicune Helper Boost' },
    
    '樹果遽增': { 'zh-TW': '樹果遽增', 'en-US': 'Berry Burst' },
    '樹果擴增': { 'zh-TW': '樹果擴增', 'en-US': 'Berry Burst' },
    '樹果領域': { 'zh-TW': '樹果領域', 'en-US': 'Berry Field' },
    '精神擊破': { 'zh-TW': '精神擊破', 'en-US': 'Psystrike' },
    '精神擊破（樹果領域）': { 'zh-TW': '精神擊破', 'en-US': 'Psystrike' },
    '精神擊破 (樹果領域)': { 'zh-TW': '精神擊破', 'en-US': 'Psystrike' },
    '流星群': { 'zh-TW': '流星群', 'en-US': 'Draco Meteor' },
    '流星群（樹果遽增）': { 'zh-TW': '流星群', 'en-US': 'Draco Meteor' },
    '流星群 (樹果遽增)': { 'zh-TW': '流星群', 'en-US': 'Draco Meteor' },
    '畫皮': { 'zh-TW': '畫皮', 'en-US': 'Disguise' },
    '畫皮（樹果遽增）': { 'zh-TW': '畫皮', 'en-US': 'Disguise' },
    '畫皮 (樹果遽增)': { 'zh-TW': '畫皮', 'en-US': 'Disguise' },
    
    '夢之碎片獲取S': { 'zh-TW': '夢之碎片獲取S', 'en-US': 'Dream Shard Magnet S' },
    '碎片獲取S': { 'zh-TW': '碎片獲取S', 'en-US': 'Dream Shard Magnet S' },
    '夢之碎片獲取S (固定)': { 'zh-TW': '夢之碎片獲取S (固定)', 'en-US': 'Dream Shard Magnet S (Fixed)' },
    '夢之碎片獲取S（固定）': { 'zh-TW': '夢之碎片獲取S（固定）', 'en-US': 'Dream Shard Magnet S (Fixed)' },
    '夢之碎片獲取S (固定值)': { 'zh-TW': '夢之碎片獲取S (固定值)', 'en-US': 'Dream Shard Magnet S (Fixed)' },
    '夢之碎片獲取S (隨機)': { 'zh-TW': '夢之碎片獲取S (隨機)', 'en-US': 'Dream Shard Magnet S (Random)' },
    '夢之碎片獲取S（隨機）': { 'zh-TW': '夢之碎片獲取S（隨機）', 'en-US': 'Dream Shard Magnet S (Random)' },
    '夢之碎片獲取S (隨機/變動值)': { 'zh-TW': '夢之碎片獲取S (隨機/變動值)', 'en-US': 'Dream Shard Magnet S (Random)' },
    '波導彈': { 'zh-TW': '波導彈', 'en-US': 'Aura Sphere' },
    '波導彈（夢之碎片獲取S）': { 'zh-TW': '波導彈', 'en-US': 'Aura Sphere' },
    '波導彈 (夢之碎片獲取S)': { 'zh-TW': '波導彈', 'en-US': 'Aura Sphere' },
    
    '揮指': { 'zh-TW': '揮指', 'en-US': 'Metronome' },
    '揮指（隨機技能）': { 'zh-TW': '揮指（隨機技能）', 'en-US': 'Metronome (Random)' },
    '揮指 (隨機技能)': { 'zh-TW': '揮指 (隨機技能)', 'en-US': 'Metronome (Random)' },
    '十項全能': { 'zh-TW': '十項全能', 'en-US': 'All-Rounder' },
    '十項全能（揮指）[可替換]': { 'zh-TW': '十項全能', 'en-US': 'All-Rounder' },
    '十項全能 (揮指) [可替換]': { 'zh-TW': '十項全能', 'en-US': 'All-Rounder' },
    
    '變身': { 'zh-TW': '變身', 'en-US': 'Transform' },
    '技能複製': { 'zh-TW': '技能複製', 'en-US': 'Skill Copy' },
    '變身（技能複製）': { 'zh-TW': '變身', 'en-US': 'Transform' },
    '變身 (技能複製)': { 'zh-TW': '變身', 'en-US': 'Transform' },
    '模仿': { 'zh-TW': '模仿', 'en-US': 'Mimic' },
    '模仿（技能複製）': { 'zh-TW': '模仿', 'en-US': 'Mimic' },
    '模仿 (技能複製)': { 'zh-TW': '模仿', 'en-US': 'Mimic' },
    
    '月光': { 'zh-TW': '月光', 'en-US': 'Moonlight' },
    '月光（活力填充S）': { 'zh-TW': '月光', 'en-US': 'Moonlight' },
    '月光 (活力填充S)': { 'zh-TW': '月光', 'en-US': 'Moonlight' },
    '月光（活力充填S）': { 'zh-TW': '月光', 'en-US': 'Moonlight' },
    '新月祈禱': { 'zh-TW': '新月祈禱', 'en-US': 'Lunar Prayer' },
    '新月祈禱（活力全體療癒S）': { 'zh-TW': '新月祈禱', 'en-US': 'Lunar Prayer' },
    '新月祈禱 (活力全體療癒S)': { 'zh-TW': '新月祈禱', 'en-US': 'Lunar Prayer' },
    
    '蓄力': { 'zh-TW': '蓄力', 'en-US': 'Stockpile' },
    '蓄力（能量填充S）': { 'zh-TW': '蓄力', 'en-US': 'Stockpile' },
    '蓄力 (能量填充S)': { 'zh-TW': '蓄力', 'en-US': 'Stockpile' },
    
    '夢魘': { 'zh-TW': '夢魘', 'en-US': 'Bad Dreams' },
    '夢魘（能量填充M）': { 'zh-TW': '夢魘', 'en-US': 'Bad Dreams' },
    '夢魘 (能量填充M)': { 'zh-TW': '夢魘', 'en-US': 'Bad Dreams' },
    '達克萊伊專屬': { 'zh-TW': '達克萊伊專屬', 'en-US': 'Darkrai Nightmare' },
    
    '健美': { 'zh-TW': '健美', 'en-US': 'Bulk Up' },
    '健美（料理輔助S）': { 'zh-TW': '健美', 'en-US': 'Bulk Up' },
    '健美 (料理輔助S)': { 'zh-TW': '健美', 'en-US': 'Bulk Up' },
    '魔法火焰': { 'zh-TW': '魔法火焰', 'en-US': 'Mystical Fire' },
    '魔法火焰（料理躍進S）': { 'zh-TW': '魔法火焰', 'en-US': 'Mystical Fire' },
    '魔法火焰 (料理躍進S)': { 'zh-TW': '魔法火焰', 'en-US': 'Mystical Fire' },
    '樹果汁': { 'zh-TW': '樹果汁', 'en-US': 'Berry Juice' },
    '樹果汁（活力全體療癒S）': { 'zh-TW': '樹果汁', 'en-US': 'Berry Juice' },
    '樹果汁 (活力全體療癒S)': { 'zh-TW': '樹果汁', 'en-US': 'Berry Juice' },
    '禮物': { 'zh-TW': '禮物', 'en-US': 'Present' },
    '禮物（食材獲取S）': { 'zh-TW': '禮物', 'en-US': 'Present' },
    '禮物 (食材獲取S)': { 'zh-TW': '禮物', 'en-US': 'Present' },
    '怪力鉗': { 'zh-TW': '怪力鉗', 'en-US': 'Hyper Cutter' },
    '怪力钳': { 'zh-TW': '怪力鉗', 'en-US': 'Hyper Cutter' },
    '怪力鉗（食材精選S）': { 'zh-TW': '怪力鉗', 'en-US': 'Hyper Cutter' },
    '怪力鉗 (食材精選S)': { 'zh-TW': '怪力鉗', 'en-US': 'Hyper Cutter' },
    '怪力钳（食材精選S）': { 'zh-TW': '怪力鉗', 'en-US': 'Hyper Cutter' },
    '怪力钳 (食材精選S)': { 'zh-TW': '怪力鉗', 'en-US': 'Hyper Cutter' },
    '超幸運': { 'zh-TW': '超幸運', 'en-US': 'Super Luck' },
    '超幸運（食材精選S）': { 'zh-TW': '超幸運', 'en-US': 'Super Luck' },
    '超幸運 (食材精選S)': { 'zh-TW': '超幸運', 'en-US': 'Super Luck' },
    '正電': { 'zh-TW': '正電', 'en-US': 'Plus' },
    '正電（食材獲取S）': { 'zh-TW': '正電', 'en-US': 'Plus' },
    '正電 (食材獲取S)': { 'zh-TW': '正電', 'en-US': 'Plus' },
    '負電': { 'zh-TW': '負電', 'en-US': 'Minus' },
    '負電（料理強化S）': { 'zh-TW': '負電', 'en-US': 'Minus' },
    '負電 (料理強化S)': { 'zh-TW': '負電', 'en-US': 'Minus' },
    '治癒波動': { 'zh-TW': '治癒波動', 'en-US': 'Heal Pulse' },
    '治癒波動（活力療癒S）': { 'zh-TW': '治癒波動', 'en-US': 'Heal Pulse' },
    '治癒波動 (活力療癒S)': { 'zh-TW': '治癒波動', 'en-US': 'Heal Pulse' },
    '蹭蹭臉頰': { 'zh-TW': '蹭蹭臉頰', 'en-US': 'Nuzzle' },
    '蹭蹭臉頰（活力療癒S）': { 'zh-TW': '蹭蹭臉頰', 'en-US': 'Nuzzle' },
    '蹭蹭臉頰 (活力療癒S)': { 'zh-TW': '蹭蹭臉頰', 'en-US': 'Nuzzle' },
    
    '電光一閃': { 'zh-TW': '電光一閃', 'en-US': 'Quick Attack' },
    '精神強念': { 'zh-TW': '精神強念', 'en-US': 'Psychic' },
    '晨光': { 'zh-TW': '晨光', 'en-US': 'Morning Sun' }
  };

  // 副技能官方英中對照
  const SUBSKILL_NAMES = {
    '樹果數量S': { 'zh-TW': '樹果數量S', 'en-US': 'Berry Finding S' },
    '幫手獎勵': { 'zh-TW': '幫手獎勵', 'en-US': 'Helping Bonus' },
    '睡眠EXP提升': { 'zh-TW': '睡眠EXP提升', 'en-US': 'Sleep EXP Bonus' },
    '睡眠EXP獎勵': { 'zh-TW': '睡眠EXP獎勵', 'en-US': 'Sleep EXP Bonus' },
    '研究EXP提升': { 'zh-TW': '研究EXP提升', 'en-US': 'Research EXP Bonus' },
    '研究EXP獎勵': { 'zh-TW': '研究EXP獎勵', 'en-US': 'Research EXP Bonus' },
    '夢之碎片獎勵': { 'zh-TW': '夢之碎片獎勵', 'en-US': 'Dream Shard Bonus' },
    '活力回復獎勵': { 'zh-TW': '活力回復獎勵', 'en-US': 'Energy Recovery Bonus' },
    '幫手速度M': { 'zh-TW': '幫手速度M', 'en-US': 'Helping Speed M' },
    '幫忙速度M': { 'zh-TW': '幫忙速度M', 'en-US': 'Helping Speed M' },
    '幫手速度S': { 'zh-TW': '幫手速度S', 'en-US': 'Helping Speed S' },
    '幫忙速度S': { 'zh-TW': '幫忙速度S', 'en-US': 'Helping Speed S' },
    '食材機率提升M': { 'zh-TW': '食材機率提升M', 'en-US': 'Ingredient Finder M' },
    '食材機率提升S': { 'zh-TW': '食材機率提升S', 'en-US': 'Ingredient Finder S' },
    '食材機率M': { 'zh-TW': '食材機率M', 'en-US': 'Ingredient Finder M' },
    '食材機率S': { 'zh-TW': '食材機率S', 'en-US': 'Ingredient Finder S' },
    '技能發動率提升M': { 'zh-TW': '技能發動率提升M', 'en-US': 'Skill Trigger M' },
    '技能發動率提升S': { 'zh-TW': '技能發動率提升S', 'en-US': 'Skill Trigger S' },
    '技能機率提升M': { 'zh-TW': '技能機率提升M', 'en-US': 'Skill Trigger M' },
    '技能機率提升S': { 'zh-TW': '技能機率提升S', 'en-US': 'Skill Trigger S' },
    '技能機率M': { 'zh-TW': '技能機率M', 'en-US': 'Skill Trigger M' },
    '技能機率S': { 'zh-TW': '技能機率S', 'en-US': 'Skill Trigger S' },
    '技能等級提升M': { 'zh-TW': '技能等級提升M', 'en-US': 'Skill Level Up M' },
    '技能等級提升S': { 'zh-TW': '技能等級提升S', 'en-US': 'Skill Level Up S' },
    '技能等級M': { 'zh-TW': '技能等級M', 'en-US': 'Skill Level Up M' },
    '技能等級S': { 'zh-TW': '技能等級S', 'en-US': 'Skill Level Up S' },
    '持有上限提升L': { 'zh-TW': '持有上限提升L', 'en-US': 'Inventory Up L' },
    '持有上限提升M': { 'zh-TW': '持有上限提升M', 'en-US': 'Inventory Up M' },
    '持有上限提升S': { 'zh-TW': '持有上限提升S', 'en-US': 'Inventory Up S' },
    '持有上限提升 L': { 'zh-TW': '持有上限提升 L', 'en-US': 'Inventory Up L' },
    '持有上限提升 M': { 'zh-TW': '持有上限提升 M', 'en-US': 'Inventory Up M' },
    '持有上限提升 S': { 'zh-TW': '持有上限提升 S', 'en-US': 'Inventory Up S' },
    '持有上限L': { 'zh-TW': '持有上限L', 'en-US': 'Inventory Up L' },
    '持有上限M': { 'zh-TW': '持有上限M', 'en-US': 'Inventory Up M' },
    '持有上限S': { 'zh-TW': '持有上限S', 'en-US': 'Inventory Up S' },
    '持有上限 L': { 'zh-TW': '持有上限 L', 'en-US': 'Inventory Up L' },
    '持有上限 M': { 'zh-TW': '持有上限 M', 'en-US': 'Inventory Up M' },
    '持有上限 S': { 'zh-TW': '持有上限 S', 'en-US': 'Inventory Up S' },
    '最大持有上限提升L': { 'zh-TW': '最大持有上限提升L', 'en-US': 'Inventory Up L' },
    '最大持有上限提升M': { 'zh-TW': '最大持有上限提升M', 'en-US': 'Inventory Up M' },
    '最大持有上限提升S': { 'zh-TW': '最大持有上限提升S', 'en-US': 'Inventory Up S' },
    '活力回復提升S': { 'zh-TW': '活力回復提升S', 'en-US': 'Energy Recovery Up S' }
  };

  // 島嶼與營地名稱官方英中對照
  const ISLAND_NAMES = {
    '萌綠之島': { 'zh-TW': '萌綠之島', 'en-US': 'Greengrass Isle' },
    '萌綠之島EX': { 'zh-TW': '萌綠之島EX', 'en-US': 'Greengrass Isle EX' },
    '萌綠之島 EX': { 'zh-TW': '萌綠之島 EX', 'en-US': 'Greengrass Isle EX' },
    '萌綠之島 EX模式': { 'zh-TW': '萌綠之島 EX模式', 'en-US': 'Greengrass Isle EX' },
    '天青沙灘': { 'zh-TW': '天青沙灘', 'en-US': 'Cyan Beach' },
    '天青沙灘EX': { 'zh-TW': '天青沙灘EX', 'en-US': 'Cyan Beach EX' },
    '天青沙灘 EX': { 'zh-TW': '天青沙灘 EX', 'en-US': 'Cyan Beach EX' },
    '天青沙灘 EX模式': { 'zh-TW': '天青沙灘 EX模式', 'en-US': 'Cyan Beach EX' },
    '灰褐洞窟': { 'zh-TW': '灰褐洞窟', 'en-US': 'Taupe Hollow' },
    '白花雪原': { 'zh-TW': '白花雪原', 'en-US': 'Snowdrop Tundra' },
    '白林原野': { 'zh-TW': '白花雪原', 'en-US': 'Snowdrop Tundra' },
    '寶藍湖畔': { 'zh-TW': '寶藍湖畔', 'en-US': 'Lapis Lakeside' },
    '拉碧絲湖畔': { 'zh-TW': '寶藍湖畔', 'en-US': 'Lapis Lakeside' },
    '黃金舊發電廠': { 'zh-TW': '黃金舊發電廠', 'en-US': 'Old Gold Power Plant' },
    '發電廠': { 'zh-TW': '黃金舊發電廠', 'en-US': 'Old Gold Power Plant' },
    '琥褐溪谷': { 'zh-TW': '琥褐溪谷', 'en-US': 'Amber Canyon' }
  };

  // 當前語言狀態
  let currentLang = DEFAULT_LANG;


  // ─── 簡體中文高精度轉換引擎 (Traditional to Simplified Chinese Engine) ───
  const T2S_TRAD = "並乾亂亞佇佈佔併來係俠倉個們倫偉側偵偽傑傘備傳債傷傾僅僑僕價儀儂億償優儲兇兌兒內兩冊冪凍凱別刪則剛劃劇劍勁動務勝勞勢勵勸勻匯匱區協卻厭參叢員問啞啟喚喪單喲嗇嗎嘔嘖嘗嘯噴噸嚀嚇嚥嚴囂圇國圍園圓圖團執堅報場塊塗墊墜墮壇壓壞壯壺壽夠夢夥夾奧奪奮妝娛婦媧媽嬌嬰孫學宮寢實寧審寫寬寵寶將專尋對導屆屜屢層屬岡島峽崗崙嶼帥師帳帶幣幫幹幾庫廈廚廠廢廣廳張強彈彌彎後徑從復徵徹悅悶惡惱愛態慣慮慶憐憑憤憫憲憶應懲懶懸懺懼戰戲戶捨捫捲掃掙掛採揀揚換揮損搖搶摟摯撈撐撥撫撲撿擁擇擊擋擔據擠擬擰擲擴擺擾攔攜攝攤攪攬敗敘敵數斂斬斷於昇時晉晝暈暢暫曆曉曠書會東桿條梟棗棟棲楊業極榮構槍樂樑樓標樞樣樹橋機橫檔檢檸檻櫃櫻欄權欽歐歡歲歷歸歿殭殺殼毀氈氣決沒沖況洩涼淚淨淵淺減渦測渾湊湧湯準溝溫滯滲滾滿漢漸漿潔潛潤澀澆澤濁濃濕濛濟濤濱濾瀏瀧灑灘災為烏無煉煙煥煩熒熱燈燒燙營燭爍爐爛爭爺爾牆牽狀獄獅獎獨獲獵獸獺現瑣瑪環瓏甕產畢畫異當疊瘋療癒癱發皺盜盞監盤盧盪眾睜瞞矯碩確碼磚礎礙礦祕禦禪禮禱稅種稱積穎穩穫窩窪窯競筆筍節範築篩簍簡簽籃籌籠籤糞糧糰糾紀約紅紋納紐純紗紙級紛細紹終絃組結絕絡給絨統絲絹綁經綜綠綢維綱網綴綿緊緋緒線緝緞緣編緩緬緯練緻縣縮縱總繃織繞繩繪繫繳繹繼繽續纍纏纖纜罰罵罷羅義習翹聖聞聯聰聲聳聶職聽聾肅脈脫脹腎腦腫腳腸膠膩膽膾臉臘臥臨臺與興舉舊艱艷荊莊莖華萊萬葉葷蓋蓮蔥蔦蔭蕩蕭薑薔薦薩藍藝藥蘆蘇蘋蘭處虛號虧蝕蝦螢蟲蟻蠑蠟蠻術衛衝補裝裡製複襖襪襬見規視親覺覽觀觸訂計訊討訓訕託記訝訣訪設許訴診註証詐評詛詞詠詢試詩詭話該詳誇誌認誕誘語誠誤誦說課調談請論諜諧諮諱諸諾謀謄謊謎講謝謠證識譜譯議護讀變讓讚豐豬貓貝負財貢貧貨販貪貫責貳貴買貸費貼賀賂資賊賓賚賜賞賠賢賣質賴賺購賽贅贈贊贏贖趕趙趨跡蹤躋躍軀軌軍軟軸較載輔輕輛輝輩輪輯輸轄轉轟辦辭辯農迴這連週進遊運過達違遙遞遠適遲遷選遺邁還邊邏郵鄉鄧鄰醜醫醬釁釋釘針釣鈉鈍鈕鈞鈣鈦鈴鉗鉛鉤銀銅銘銜銳銷鋁鋒鋪鋸鋼錄錐錘錢錦錨錯鍊鍋鍛鍬鍵鎖鎧鎮鎳鏈鏘鏡鏢鏽鐘鐮鐵鑑鑰鑲鑽長門閃閉開閏閑閒間閘閣閥閱閹闊關陣陰陳陸陽隊階際隨險隱隴隻雖雙雜雞離難雲電霧靂靈靜靦韌韓韻響頁頂頃項順須頌預頑頓頗領頭頰頻顆題額顎顏願顛類顧顫顯風颼飄飆飛飢飪飲飼飽飾餅養餌餒餓餘餡館餾饅饋饒馬駁駐駒駕駝駿騎騰驅驗驚驟髒體髮鬆鬥鬧鬱魘魚魯鮮鯊鯨鰍鰭鱉鱗鱷鳥鳳鳴鴉鴕鴨鴻鵝鵲鶴鷗鷹鹽麗麥麵麼黃點黨齊齋齡龍龐龜蘊棄茲彙窮盡砲藉瞭餵驕牠瑩暱縫";
  const T2S_SIMP = "并干乱亚伫布占并来系侠仓个们伦伟侧侦伪杰伞备传债伤倾仅侨仆价仪侬亿偿优储凶兑儿内两册幂冻凯别删则刚划剧剑劲动务胜劳势励劝匀汇匮区协却厌参丛员问哑启唤丧单哟啬吗呕啧尝啸喷吨咛吓咽严嚣囵国围园圆图团执坚报场块涂垫坠堕坛压坏壮壶寿够梦伙夹奥夺奋妆娱妇娲妈娇婴孙学宫寝实宁审写宽宠宝将专寻对导届屉屡层属冈岛峡岗仑屿帅师帐带币帮干几库厦厨厂废广厅张强弹弥弯后径从复征彻悦闷恶恼爱态惯虑庆怜凭愤悯宪忆应惩懒悬忏惧战戏户舍扪卷扫挣挂采拣扬换挥损摇抢搂挚捞撑拨抚扑捡拥择击挡担据挤拟拧掷扩摆扰拦携摄摊搅揽败叙敌数敛斩断于升时晋昼晕畅暂历晓旷书会东杆条枭枣栋栖杨业极荣构枪乐梁楼标枢样树桥机横档检柠槛柜樱栏权钦欧欢岁历归殁僵杀壳毁毡气决没冲况泄凉泪净渊浅减涡测浑凑涌汤准沟温滞渗滚满汉渐浆洁潜润涩浇泽浊浓湿蒙济涛滨滤浏泷洒滩灾为乌无炼烟焕烦荧热灯烧烫营烛烁炉烂争爷尔墙牵状狱狮奖独获猎兽獭现琐玛环珑瓮产毕画异当叠疯疗愈瘫发皱盗盏监盘卢荡众睁瞒矫硕确码砖础碍矿秘御禅礼祷税种称积颖稳获窝洼窑竞笔笋节范筑筛篓简签篮筹笼签粪粮团纠纪约红纹纳纽纯纱纸级纷细绍终弦组结绝络给绒统丝绢绑经综绿绸维纲网缀绵紧绯绪线缉缎缘编缓缅纬练致县缩纵总绷织绕绳绘系缴绎继缤续累缠纤缆罚骂罢罗义习翘圣闻联聪声耸聂职听聋肃脉脱胀肾脑肿脚肠胶腻胆脍脸腊卧临台与兴举旧艰艳荆庄茎华莱万叶荤盖莲葱茑荫荡萧姜蔷荐萨蓝艺药芦苏苹兰处虚号亏蚀虾萤虫蚁蝾蜡蛮术卫冲补装里制复袄袜摆见规视亲觉览观触订计讯讨训讪托记讶诀访设许诉诊注证诈评诅词咏询试诗诡话该详夸志认诞诱语诚误诵说课调谈请论谍谐咨讳诸诺谋誊谎谜讲谢谣证识谱译议护读变让赞丰猪猫贝负财贡贫货贩贪贯责贰贵买贷费贴贺赂资贼宾赉赐赏赔贤卖质赖赚购赛赘赠赞赢赎赶赵趋迹踪跻跃躯轨军软轴较载辅轻辆辉辈轮辑输辖转轰办辞辩农回这连周进游运过达违遥递远适迟迁选遗迈还边逻邮乡邓邻丑医酱衅释钉针钓钠钝钮钧钙钛铃钳铅钩银铜铭衔锐销铝锋铺锯钢录锥锤钱锦锚错炼锅锻锹键锁铠镇镍链锵镜镖锈钟镰铁鉴钥镶钻长门闪闭开闰闲闲间闸阁阀阅阉阔关阵阴陈陆阳队阶际随险隐陇只虽双杂鸡离难云电雾雳灵静腼韧韩韵响页顶顷项顺须颂预顽顿颇领头颊频颗题额颚颜愿颠类顾颤显风飕飘飙飞饥饪饮饲饱饰饼养饵馁饿余馅馆馏馒馈饶马驳驻驹驾驼骏骑腾驱验惊骤脏体发松斗闹郁魇鱼鲁鲜鲨鲸鳅鳍鳖鳞鳄鸟凤鸣鸦鸵鸭鸿鹅鹊鹤鸥鹰盐丽麦面么黄点党齐斋龄龙庞龟蕴弃兹汇穷尽炮借了喂骄它莹昵缝";
  const T2S_INDEX = {};
  for (let i = 0; i < T2S_TRAD.length; i++) {
    T2S_INDEX[T2S_TRAD[i]] = T2S_SIMP[i];
  }

  const T2S_PHRASES = [
    ['寶可夢', '宝可梦'],
    ['樹果', '树果'],
    ['幫手', '帮手'],
    ['幫忙', '帮忙'],
    ['咖哩', '咖喱'],
    ['濃湯', '浓汤'],
    ['點心', '点心'],
    ['飲料', '饮料'],
    ['隨機', '随机'],
    ['倉庫', '仓库'],
    ['截圖', '截图'],
    ['辨識', '辨识'],
    ['評級', '评级'],
    ['獎章', '奖章'],
    ['睡飽飽', '睡饱饱'],
    ['夢之碎片', '梦之碎片'],
    ['沙布蕾', '沙布蕾'],
    ['薫香', '熏香'],
    ['薰香', '熏香'],
    ['擴鍋預測', '扩锅预测'],
    ['擴鍋', '扩锅'],
    ['多餘食材', '多余食材'],
    ['追加食材', '追加食材'],
    ['活動能量加成', '活动能量加成'],
    ['活動加成', '活动加成'],
    ['漂亮成功', '漂亮成功'],
    ['介面語言', '界面语言'],
    ['介面文字', '界面文字'],
    ['介面', '界面'],
    ['備份檔', '备份文件'],
    ['檔案', '文件'],
    ['匯出備份', '导出备份'],
    ['匯出', '导出'],
    ['匯入還原', '导入还原'],
    ['匯入', '导入'],
    ['儲存設定', '保存设置'],
    ['儲存修改', '保存修改'],
    ['儲存', '保存'],
    ['搜尋', '搜索'],
    ['資訊', '信息'],
    ['預設', '默认'],
    ['機率', '几率'],
    ['點選', '点击'],
    ['點擊', '点击'],
    ['彷彿', '仿佛'],
    ['穿著', '穿着'],
    ['顯著', '显著'],
    ['有著', '有着'],
    ['跟著', '跟着'],
    ['坐著', '坐着'],
    ['抱著', '抱着'],
    ['黏著', '黏着'],
    ['沉著', '沉着'],
    ['閃爍著', '闪烁着'],
    ['映照著', '映照着'],
    ['散發著', '散发着'],
    ['蘊藏著', '蕴藏着'],
    ['試著', '试着'],
    ['帶著', '带着'],
    ['隨著', '随着'],
    ['看著', '看着'],
    ['等著', '等着'],
    ['沿著', '沿着'],
    ['按著', '按着'],
    ['藉著', '借着'],
    ['憑藉', '凭借'],
    ['藉此', '借此'],
    ['藉由', '借由'],
    ['了解', '了解'],
    ['明瞭', '明了'],
    ['資料夾', '文件夹'],
    ['資料', '数据'],
    ['設定', '设置'],
    ['快取', '缓存'],
    ['支援', '支持'],
    ['原始碼', '源代码'],
    ['帳號', '账号'],
    ['登入', '登录'],
    ['登出', '退出登录'],
    ['註冊', '注册'],
    ['網路', '网络'],
    ['標籤', '标签'],
    ['視窗', '窗口'],
    ['滑鼠', '鼠标'],
    ['螢幕', '屏幕'],
    ['軟體', '软件'],
    ['硬體', '硬件'],
    ['「', '“'],
    ['」', '”'],
    ['『', '‘'],
    ['』', '’']
  ];

  const _t2sCache = Object.create(null);
  let _t2sCacheCount = 0;

  function toSimplifiedChinese(str) {
    if (!str || typeof str !== 'string') return str;
    if (str.length <= 400 && _t2sCache[str] !== undefined) {
      return _t2sCache[str];
    }
    let res = str;
    for (let i = 0; i < T2S_PHRASES.length; i++) {
      const pair = T2S_PHRASES[i];
      if (res.includes(pair[0])) {
        res = res.replaceAll(pair[0], pair[1]);
      }
    }
    let out = '';
    for (let i = 0; i < res.length; i++) {
      const ch = res[i];
      out += T2S_INDEX[ch] || ch;
    }
    if (str.length <= 400) {
      if (_t2sCacheCount > 4000) {
        for (const k in _t2sCache) delete _t2sCache[k];
        _t2sCacheCount = 0;
      }
      _t2sCache[str] = out;
      _t2sCacheCount++;
    }
    return out;
  }

  // ─── 預解析統一字串資源引擎 (Pre-Resolved Unified String Resource Engine) ───
  // 在初始化與切換語言時預先鎖定語系資源包與策略物件，業務與 UI 層無需重複判斷語言。

  const RESOLVED_BUNDLES = {
    'zh-TW': Object.create(null),
    'zh-CN': Object.create(null),
    'en-US': Object.create(null)
  };

  const LANG_ALIAS_MAP = {
    'zh-TW': 'zh-TW', 'zh-Hant': 'zh-TW', 'tw': 'zh-TW',
    'zh-CN': 'zh-CN', 'zh-Hans': 'zh-CN', 'cn': 'zh-CN',
    'en-US': 'en-US', 'en': 'en-US'
  };

  function _bootstrapResolvedBundles() {
    const tw = DICTIONARY['zh-TW'] || {};
    const cn = DICTIONARY['zh-CN'] || {};
    const en = DICTIONARY['en-US'] || {};
    const keys = Object.keys(tw);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      RESOLVED_BUNDLES['zh-TW'][k] = tw[k];
      RESOLVED_BUNDLES['zh-CN'][k] = cn[k] !== undefined ? cn[k] : toSimplifiedChinese(tw[k]);
      RESOLVED_BUNDLES['en-US'][k] = en[k] !== undefined ? en[k] : tw[k];
    }
    for (const k in cn) {
      if (Object.prototype.hasOwnProperty.call(cn, k) && RESOLVED_BUNDLES['zh-CN'][k] === undefined) {
        RESOLVED_BUNDLES['zh-CN'][k] = cn[k];
      }
    }
    for (const k in en) {
      if (Object.prototype.hasOwnProperty.call(en, k) && RESOLVED_BUNDLES['en-US'][k] === undefined) {
        RESOLVED_BUNDLES['en-US'][k] = en[k];
      }
    }
  }
  _bootstrapResolvedBundles();

  function registerResources(entries) {
    if (!entries || typeof entries !== 'object') return;
    const twDict = DICTIONARY['zh-TW'];
    const cnDict = DICTIONARY['zh-CN'];
    const enDict = DICTIONARY['en-US'];
    const twRes = RESOLVED_BUNDLES['zh-TW'];
    const cnRes = RESOLVED_BUNDLES['zh-CN'];
    const enRes = RESOLVED_BUNDLES['en-US'];

    const keys = Object.keys(entries);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const entry = entries[k];
      if (!entry) continue;
      let tw, en, cn;
      if (Array.isArray(entry)) {
        tw = entry[0];
        en = entry[1];
        cn = entry[2];
      } else if (typeof entry === 'object') {
        tw = entry['zh-TW'] !== undefined ? entry['zh-TW'] : entry.tw;
        en = entry['en-US'] !== undefined ? entry['en-US'] : entry.en;
        cn = entry['zh-CN'] !== undefined ? entry['zh-CN'] : entry.cn;
      } else {
        continue;
      }
      const resolvedTw = tw !== undefined ? String(tw) : '';
      const resolvedCn = cn !== undefined ? String(cn) : toSimplifiedChinese(resolvedTw);
      const resolvedEn = en !== undefined ? String(en) : resolvedTw;
      twDict[k] = resolvedTw;
      cnDict[k] = resolvedCn;
      enDict[k] = resolvedEn;
      twRes[k] = resolvedTw;
      cnRes[k] = resolvedCn;
      enRes[k] = resolvedEn;
    }
  }

  function _transformFieldVal(val, fn) {
    if (val === undefined || val === null) return '';
    if (Array.isArray(val)) return fn ? val.map(v => (typeof v === 'string' ? fn(v) : v)) : val;
    if (typeof val === 'string') return fn ? fn(val) : val;
    return val;
  }

  const LOCALE_STRATEGIES = {
    'zh-TW': {
      lang: 'zh-TW',
      docLang: 'zh-Hant',
      dataLang: 'zh-TW',
      dateLocale: 'zh-TW',
      dict: RESOLVED_BUNDLES['zh-TW'],
      pick(map) {
        if (map == null) return '';
        if (typeof map !== 'object') return String(map);
        if (map['zh-TW'] !== undefined) return map['zh-TW'];
        if (map.tw !== undefined) return map.tw;
        if (map['zh-CN'] !== undefined) return map['zh-CN'];
        if (map.cn !== undefined) return map.cn;
        if (map['en-US'] !== undefined) return map['en-US'];
        if (map.en !== undefined) return map.en;
        return '';
      },
      field(obj, baseKey) {
        if (!obj || typeof obj !== 'object') return '';
        const direct = obj[baseKey];
        if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
          return this.pick(direct);
        }
        const twVal = obj[baseKey + '_tw'];
        if (twVal !== undefined && twVal !== null && twVal !== '') return twVal;
        if (direct !== undefined && direct !== null && direct !== '') return direct;
        const cnVal = obj[baseKey + '_cn'];
        if (cnVal !== undefined && cnVal !== null && cnVal !== '') return cnVal;
        return obj[baseKey + '_en'] ?? '';
      },
      text(str) {
        return str == null ? '' : String(str);
      },
      shortenSkill(name) {
        return name || '';
      },
      resolveLookupVal(val, rawStr) {
        if (typeof val === 'object') return val['zh-TW'] || val['en-US'] || rawStr;
        return val;
      },
      fallbackLookup() {
        return null;
      },
      pokemonFromObj(obj) {
        return obj.name_cn || obj.name_en || obj.name || '';
      },
      pokemonFromStr(str) {
        return str;
      },
      recipeFromNames(nameCn, nameEn) {
        return nameCn || nameEn || '';
      }
    },
    'zh-CN': {
      lang: 'zh-CN',
      docLang: 'zh-Hans',
      dataLang: 'zh-CN',
      dateLocale: 'zh-CN',
      dict: RESOLVED_BUNDLES['zh-CN'],
      pick(map) {
        if (map == null) return '';
        if (typeof map !== 'object') return toSimplifiedChinese(String(map));
        if (map['zh-CN'] !== undefined) return typeof map['zh-CN'] === 'string' ? toSimplifiedChinese(map['zh-CN']) : map['zh-CN'];
        if (map.cn !== undefined) return typeof map.cn === 'string' ? toSimplifiedChinese(map.cn) : map.cn;
        const tw = map['zh-TW'] !== undefined ? map['zh-TW'] : map.tw;
        if (tw !== undefined) return typeof tw === 'string' ? toSimplifiedChinese(tw) : tw;
        return map['en-US'] ?? map.en ?? '';
      },
      field(obj, baseKey) {
        if (!obj || typeof obj !== 'object') return '';
        const direct = obj[baseKey];
        if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
          return this.pick(direct);
        }
        const cnVal = obj[baseKey + '_cn'];
        if (cnVal !== undefined && cnVal !== null && cnVal !== '') {
          return _transformFieldVal(cnVal, toSimplifiedChinese);
        }
        const twVal = obj[baseKey + '_tw'];
        if (twVal !== undefined && twVal !== null && twVal !== '') {
          return _transformFieldVal(twVal, toSimplifiedChinese);
        }
        if (direct !== undefined && direct !== null && direct !== '') {
          return _transformFieldVal(direct, toSimplifiedChinese);
        }
        return obj[baseKey + '_en'] ?? '';
      },
      text(str) {
        return str == null ? '' : toSimplifiedChinese(String(str));
      },
      shortenSkill(name) {
        return name || '';
      },
      resolveLookupVal(val, rawStr) {
        if (typeof val === 'object') {
          return val['zh-CN'] || toSimplifiedChinese(val['zh-TW'] || val['en-US'] || rawStr);
        }
        return toSimplifiedChinese(val);
      },
      fallbackLookup(rawStr) {
        return toSimplifiedChinese(rawStr);
      },
      pokemonFromObj(obj) {
        return toSimplifiedChinese(obj.name_cn || obj.name_en || obj.name || '');
      },
      pokemonFromStr(str) {
        return toSimplifiedChinese(str);
      },
      recipeFromNames(nameCn, nameEn) {
        return toSimplifiedChinese(nameCn || nameEn || '');
      }
    },
    'en-US': {
      lang: 'en-US',
      docLang: 'en',
      dataLang: 'en',
      dateLocale: 'en-US',
      dict: RESOLVED_BUNDLES['en-US'],
      pick(map) {
        if (map == null) return '';
        if (typeof map !== 'object') return _translateDynamicToEn(String(map));
        if (map['en-US'] !== undefined) return map['en-US'];
        if (map.en !== undefined) return map.en;
        const tw = map['zh-TW'] !== undefined ? map['zh-TW'] : map.tw;
        if (tw !== undefined) return typeof tw === 'string' ? _translateDynamicToEn(tw) : tw;
        return '';
      },
      field(obj, baseKey) {
        if (!obj || typeof obj !== 'object') return '';
        const direct = obj[baseKey];
        if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
          return this.pick(direct);
        }
        const enVal = obj[baseKey + '_en'];
        if (enVal !== undefined && enVal !== null && enVal !== '') return enVal;
        const raw = (direct !== undefined && direct !== null && direct !== '')
          ? direct
          : (obj[baseKey + '_tw'] ?? obj[baseKey + '_cn'] ?? '');
        return _transformFieldVal(raw, _translateDynamicToEn);
      },
      text(str) {
        return str == null ? '' : _translateDynamicToEn(String(str));
      },
      shortenSkill(name) {
        return shortenSkillName(name || '');
      },
      resolveLookupVal(val, rawStr) {
        if (typeof val === 'object') return val['en-US'] || val['zh-TW'] || rawStr;
        return val;
      },
      fallbackLookup() {
        return null;
      },
      pokemonFromObj(obj) {
        return obj.name_en || obj.name_cn || obj.name || '';
      },
      pokemonFromStr(str) {
        return _resolvePokemonNameEn(str);
      },
      recipeFromNames(nameCn, nameEn) {
        return nameEn || nameCn || '';
      }
    }
  };

  let activeStrategy = LOCALE_STRATEGIES[DEFAULT_LANG];
  let activeDict = activeStrategy.dict;

  function syncActiveLocale(lang) {
    const canonical = (typeof lang === 'string' && LANG_ALIAS_MAP[lang.trim()]) || DEFAULT_LANG;
    const strat = LOCALE_STRATEGIES[canonical] || LOCALE_STRATEGIES[DEFAULT_LANG];
    currentLang = strat.lang;
    activeStrategy = strat;
    activeDict = strat.dict;
  }

  function _ensureActiveLocale() {
    if (typeof I18NExport !== 'undefined' && I18NExport.getLanguage !== getLanguage && typeof I18NExport.getLanguage === 'function') {
      const patched = I18NExport.getLanguage();
      if (patched && patched !== activeStrategy.lang) {
        const canonical = LANG_ALIAS_MAP[String(patched).trim()];
        if (canonical && LOCALE_STRATEGIES[canonical]) {
          syncActiveLocale(canonical);
        }
      }
    }
  }

  function _getStrategy(lang) {
    _ensureActiveLocale();
    if (!lang || lang === activeStrategy.lang) return activeStrategy;
    const canonical = typeof lang === 'string' ? LANG_ALIAS_MAP[lang.trim()] : null;
    return (canonical && LOCALE_STRATEGIES[canonical]) || activeStrategy;
  }

  function _interpolateParams(str, params) {
    if (!params || typeof params !== 'object' || typeof str !== 'string' || !str.includes('{')) {
      return str;
    }
    return str.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, token) => {
      return Object.prototype.hasOwnProperty.call(params, token) && params[token] !== undefined && params[token] !== null
        ? String(params[token])
        : match;
    });
  }

  function field(obj, baseKey) {
    _ensureActiveLocale();
    return activeStrategy.field(obj, baseKey);
  }

  function pick(map) {
    _ensureActiveLocale();
    return activeStrategy.pick(map);
  }

  function text(str) {
    _ensureActiveLocale();
    return activeStrategy.text(str);
  }

  function getDateLocale() {
    _ensureActiveLocale();
    return activeStrategy.dateLocale;
  }

  const STR = (typeof Proxy === 'function')
    ? new Proxy(Object.create(null), {
        get(_target, prop) {
          if (typeof prop !== 'string') return undefined;
          _ensureActiveLocale();
          const val = activeDict[prop];
          return val !== undefined ? _resolveDynamicCaps(val) : prop;
        },
        has(_target, prop) {
          _ensureActiveLocale();
          return typeof prop === 'string' && prop in activeDict;
        },
        ownKeys() {
          _ensureActiveLocale();
          return Object.keys(activeDict);
        },
        getOwnPropertyDescriptor(_target, prop) {
          _ensureActiveLocale();
          if (typeof prop === 'string' && prop in activeDict) {
            return { enumerable: true, configurable: true, value: _resolveDynamicCaps(activeDict[prop]) };
          }
          return undefined;
        }
      })
    : activeDict;

  // 核心共用資源（供 i18n_core 本身與全站共用，消除內聯語系判斷）
  registerResources({
    'common.filtered': ['條件篩選中', 'Filtered', '条件筛选中']
  });
  // ─── CloudSync 與 Box 模組共用字串資源 (CloudSync & Box i18n Resources) ───
  registerResources({
    // CloudSync: Validation & Error Messages
    'cloud.err_init_failed': ['初始化失敗', 'Initialization failed', '初始化失败'],
    'cloud.err_username_required': ['請輸入使用者帳號！', 'Please enter a username!', '请输入用户账号！'],
    'cloud.err_custom_username_required': ['請輸入自訂帳號！', 'Please enter a username!', '请输入自定义账号！'],
    'cloud.err_email_invalid': ['電子郵件格式不正確！', 'Invalid email format!', '电子邮件格式不正确！'],
    'cloud.err_username_length': ['帳號長度需介於 3 到 20 個字元之間！', 'Username must be between 3 and 20 characters!', '账号长度需介于 3 到 20 个字符之间！'],
    'cloud.err_username_chars': ['帳號僅允許英文字母、數字與底線 (_)，不可包含空格或特殊符號！', 'Username may only contain letters, numbers, and underscores (_), with no spaces or special symbols!', '账号仅允许英文字母、数字与下划线 (_)，不可包含空格或特殊符号！'],
    'cloud.err_password_required': ['請輸入密碼！', 'Please enter a password!', '请输入密码！'],
    'cloud.err_custom_pwd_required': ['請輸入自訂密碼！', 'Please enter a password!', '请输入自定义密码！'],
    'cloud.err_password_length': ['密碼長度需介於 6 到 32 個字元之間！', 'Password must be between 6 and 32 characters!', '密码长度需介于 6 到 32 个字符之间！'],
    'cloud.err_password_whitespace': ['密碼不可包含空白字元！', 'Password cannot contain whitespace!', '密码不可包含空白字符！'],
    'cloud.err_password_repeated': ['密碼過於簡單，請勿使用連續單一相同字元！', 'Password is too simple; do not use a single repeated character!', '密码过于简单，请勿使用连续单一相同字符！'],
    'cloud.err_password_weak': ['密碼過於簡單，請更換較安全的組合！', 'Password is too weak; please choose a stronger combination!', '密码过于简单，请更换较安全的组合！'],
    'cloud.err_pwd_mismatch': ['兩次輸入的密碼不一致，請重新檢查！', 'Passwords do not match; please check again!', '两次输入的密码不一致，请重新检查！'],
    'cloud.err_not_initialized': ['雲端同步服務未初始化，請稍後再試！', 'Cloud sync service is not initialized; please try again later!', '云端同步服务未初始化，请稍后再试！'],
    'cloud.err_register_failed': ['註冊失敗', 'Registration failed', '注册失败'],
    'cloud.err_user_exists': ['此帳號已被註冊，請直接點擊「登入帳號」！', 'This username is already registered; please click "Sign In" directly!', '此账号已被注册，请直接点击“登录账号”！'],
    'cloud.err_password_min6': ['密碼長度至少需為 6 個字元！', 'Password must be at least 6 characters!', '密码长度至少需为 6 个字符！'],
    'cloud.msg_register_ok': ['註冊成功！', 'Registration successful!', '注册成功！'],
    'cloud.err_register_unknown': ['註冊時發生未知錯誤', 'An unknown error occurred during registration', '注册时发生未知错误'],
    'cloud.err_signup_later': ['註冊失敗，請稍後再試！', 'Registration failed; please try again later!', '注册失败，请稍后再试！'],
    'cloud.err_signin_failed': ['登入失敗', 'Sign in failed', '登录失败'],
    'cloud.err_invalid_credentials': ['帳號或密碼錯誤，請檢查後重新輸入！', 'Incorrect username or password; please check and try again!', '账号或密码错误，请检查后重新输入！'],
    'cloud.err_email_not_confirmed': ['登入失敗：請管理員於 Supabase 後台關閉「Confirm email」驗證設定。', 'Sign in failed: please have the administrator disable "Confirm email" verification in the Supabase dashboard.', '登录失败：请管理员于 Supabase 后台关闭“Confirm email”验证设置。'],
    'cloud.err_user_not_found': ['登入失敗，查無使用者資訊', 'Sign in failed: user information not found', '登录失败，查无用户信息'],
    'cloud.err_signin_exception': ['登入時發生錯誤', 'An error occurred during sign in', '登录时发生错误'],
    'cloud.err_signin_check': ['登入失敗，請檢查帳號密碼！', 'Sign in failed; please check your username and password!', '登录失败，请检查账号密码！'],
    'cloud.err_sync_push_failed': ['同步推送失敗', 'Sync push failed', '同步推送失败'],
    'cloud.err_initial_sync_failed': ['首次同步失敗', 'Initial sync failed', '首次同步失败'],

    // CloudSync: UI & Modals & Toasts
    'cloud.ui_close': ['關閉', 'Close', '关闭'],
    'cloud.ui_logged_in_title': ['已登入：{user}。點擊管理雲端同步。', 'Logged in: {user}. Click to manage sync.', '已登录：{user}。点击管理云端同步。'],
    'cloud.ui_auth_btn': ['登入 / 註冊', 'Sign In / Register', '登录 / 注册'],
    'cloud.ui_auth_btn_title': ['登入或註冊帳號以啟用手機/電腦即時同步。', 'Sign in or register to enable cloud sync.', '登录或注册账号以启用手机/电脑实时同步。'],
    'cloud.ui_mobile_logged_in': ['已登入：{user}', 'Logged in: {user}', '已登录：{user}'],
    'cloud.ui_mobile_guest': ['雲端帳號 登入 / 註冊', 'Sign In / Register', '云端账号 登录 / 注册'],
    'cloud.ui_sync_active': ['雲端即時同步中', 'Cloud Sync Active', '云端实时同步中'],
    'cloud.ui_account_label': ['登入帳號：', 'Account: ', '登录账号：'],
    'cloud.ui_sync_active_hint': ['倉庫資料已自動與雲端連動，手機與電腦雙向秒級同步。', 'Data is synced in real-time across your PC and mobile devices.', '仓库数据已自动与云端联动，手机与电脑双向秒级同步。'],
    'cloud.ui_guest_mode': ['本機訪客模式 (未登入)', 'Local Guest Mode (Not Logged In)', '本地访客模式 (未登录)'],
    'cloud.ui_guest_hint': ['輸入帳號與密碼登入或註冊，即可自動在手機與電腦間同步寶可夢倉庫。', 'Enter username and password below to automatically sync your Pokémon box between phone and PC.', '输入账号与密码登录或注册，即可自动在手机与电脑间同步宝可梦仓库。'],
    'cloud.ui_title_manage': ['雲端帳號與同步管理', 'Cloud Account Management', '云端账号与同步管理'],
    'cloud.ui_title_signup': ['註冊寶可夢雲端帳號', 'Register Pokémon Sleep Cloud Account', '注册宝可梦云端账号'],
    'cloud.ui_title_signin': ['登入寶可夢雲端帳號', 'Sign In to Pokémon Sleep Cloud', '登录宝可梦云端账号'],
    'cloud.ui_prompt_title': ['登入啟用寶可夢雲端倉庫', 'Sign In to Pokémon Sleep Cloud Box', '登录启用宝可梦云端仓库'],
    'cloud.ui_prompt_desc': ['登入或自訂帳號註冊，即可享有電腦與手機跨裝置秒級雙向同步、即時雲端備份與完整寶可夢管理功能。', 'Sign in or register an account to enable real-time cross-device sync, cloud backup, and Pokémon box management.', '登录或自定义账号注册，即可享有电脑与手机跨设备秒级双向同步、即时云端备份与完整宝可梦管理功能。'],
    'cloud.ui_prompt_btn': ['立即登入 / 註冊帳號', 'Sign In / Register', '立即登录 / 注册账号'],
    'cloud.ui_prompt_guest': ['以本機訪客模式暫時使用 (離線模式)', 'Continue as local guest (offline mode)', '以本地访客模式暂时使用 (离线模式)'],
    'cloud.ui_label_account': ['帳號', 'Account / Username', '账号'],
    'cloud.ui_ph_account': ['請輸入自訂帳號', 'Enter username', '请输入自定义账号'],
    'cloud.ui_label_password': ['密碼', 'Password', '密码'],
    'cloud.ui_ph_password': ['請輸入密碼', 'Enter password', '请输入密码'],
    'cloud.ui_toggle_pwd': ['顯示或隱藏密碼', 'Toggle password visibility', '显示或隐藏密码'],
    'cloud.ui_remember': ['記住帳號與密碼', 'Remember account & password', '记住账号与密码'],
    'cloud.ui_btn_signin': ['登入帳號', 'Sign In', '登录账号'],
    'cloud.ui_signing_in': ['登入中...', 'Signing in...', '登录中...'],
    'cloud.ui_no_account': ['還沒有雲端帳號？', "Don't have an account yet?", '还没有云端账号？'],
    'cloud.ui_switch_signup': ['一鍵註冊', 'Register Now', '一键注册'],
    'cloud.ui_label_signup_user': ['自訂帳號', 'Set Username', '自定义账号'],
    'cloud.ui_ph_signup_user': ['3 ~ 20 位英文、數字或底線', '3-20 characters (letters, numbers, _)', '3 ~ 20 位英文、数字或下划线'],
    'cloud.ui_label_signup_pwd': ['自訂密碼', 'Set Password', '自定义密码'],
    'cloud.ui_ph_signup_pwd': ['6 ~ 32 位密碼', '6-32 characters', '6 ~ 32 位密码'],
    'cloud.ui_label_confirm_pwd': ['確認密碼', 'Confirm Password', '确认密码'],
    'cloud.ui_ph_confirm_pwd': ['請再次輸入密碼', 'Repeat password', '请再次输入密码'],
    'cloud.ui_btn_create_account': ['立即建立帳號', 'Create Account', '立即创建账号'],
    'cloud.ui_creating': ['建立中...', 'Creating...', '创建中...'],
    'cloud.ui_has_account': ['已經有雲端帳號？', 'Already have an account?', '已经有云端账号？'],
    'cloud.ui_switch_signin': ['返回登入', 'Back to Sign In', '返回登录'],
    'cloud.ui_btn_manual_sync': ['立即手動同步', 'Sync Now', '立即手动同步'],
    'cloud.ui_syncing': ['同步中...', 'Syncing...', '同步中...'],
    'cloud.ui_btn_signout': ['登出帳號', 'Sign Out', '退出登录'],
    'cloud.toast_signin_title': ['登入成功', 'Signed In', '登录成功'],
    'cloud.toast_signin_msg': ['歡迎回來，{account}！已連線雲端即時同步。', 'Welcome back, {account}! Cloud real-time sync is active.', '欢迎回来，{account}！已连接云端实时同步。'],
    'cloud.toast_signup_title': ['註冊成功', 'Account Created', '注册成功'],
    'cloud.toast_signup_msg': ['歡迎使用，{account}！已自動登入並建立雲端倉庫。', 'Welcome, {account}! Signed in and cloud box created.', '欢迎使用，{account}！已自动登录并创建云端仓库。'],
    'cloud.toast_signout_title': ['已登出', 'Signed Out', '已退出登录'],
    'cloud.toast_signout_msg': ['目前已切換為本機訪客模式。', 'Switched to local guest mode.', '当前已切换为本地访客模式。'],
    'cloud.toast_sync_title': ['手動同步完成', 'Sync Complete', '手动同步完成'],
    'cloud.toast_sync_msg': ['寶可夢倉庫已與雲端完成最新同步。', 'Your Pokémon Box is now synced with the cloud.', '宝可梦仓库已与云端完成最新同步。'],

    // Box: Filter & Sidebar & Guide
    'box.ui_expand_sidebar': ['展開篩選側邊欄', 'Expand Filter Sidebar'],
    'box.ui_collapse_sidebar': ['收合篩選側邊欄', 'Collapse Filter Sidebar'],
    'box.ui_hide_guide': ['收合指引', 'Hide Guide'],
    'box.ui_show_guide': ['截圖拖曳與指引', 'Screenshot Guide'],
    'box.ui_guide_collapse': ['收合說明', 'Collapse'],
    'box.ui_guide_expand': ['展開說明', 'Expand Guide'],

    // Box: Main, Confirm, Export/Import & Cloud Sync Toasts
    'box.ui_confirm_action': ['確認操作', 'Confirm Action'],
    'box.ui_confirm': ['確認', 'Confirm'],
    'box.ui_cancel': ['取消', 'Cancel'],
    'box.ui_pokemon': ['寶可夢', 'Pokémon'],
    'box.ui_unknown': ['未知', 'Unknown'],
    'box.ui_notice': ['提示', 'Notice'],
    'box.ui_delete': ['刪除', 'Delete'],
    'box.ui_edit': ['編輯', 'Edit'],
    'box.ui_confirm_delete_title': ['確認刪除', 'Confirm Deletion'],
    'box.msg_confirm_delete_one': ['確定要從倉庫刪除「{name}」嗎？', 'Are you sure you want to delete "{name}" from your Box?'],
    'box.msg_delete_success_title': ['刪除成功', 'Deleted Successfully'],
    'box.msg_deleted_one': ['已刪除「{name}」', '"{name}" has been removed from Box'],
    'box.msg_export_notice': ['匯出提醒', 'Export Notice'],
    'box.msg_export_empty': ['倉庫內目前沒有任何寶可夢可匯出！', 'Your Box is currently empty, nothing to export!'],
    'box.msg_import_limit_title': ['匯入超限', 'Import Limit Exceeded'],
    'box.msg_import_limit_desc': ['單次匯入不可超過 {max} 隻寶可夢！', 'Cannot import more than {max} Pokémon at once!'],
    'box.msg_import_failed_title': ['匯入失敗', 'Import Failed'],
    'box.msg_import_empty': ['無有效的寶可夢資料可匯入！', 'No valid Pokémon data to import!'],
    'box.msg_confirm_import': ['確定要匯入 {count} 隻寶可夢嗎？（將合併至現有倉庫）', 'Import {count} Pokémon? (They will be merged into your Box)'],
    'box.ui_confirm_import_title': ['確認匯入', 'Confirm Import'],
    'box.msg_import_summary': ['匯入完成！新增 {added} 隻，升級更新 {upgraded} 隻，略過重複 {skipped} 隻。', 'Import complete! {added} added, {upgraded} upgraded, {skipped} duplicates skipped.'],
    'box.msg_import_success_title': ['匯入成功', 'Import Successful'],
    'box.msg_import_invalid_format': ['匯入檔案格式錯誤，請確認為正確的 JSON 備份檔！', 'Invalid import file format. Please ensure it is a valid JSON backup file!'],
    'box.msg_parse_failed_title': ['解析失敗', 'Parse Failed'],
    'box.msg_parse_failed_error': ['解析 JSON 備份檔案失敗：{error}', 'Failed to parse JSON backup file: {error}'],
    'box.msg_cloud_sync_title': ['雲端同步成功', 'Cloud Sync Successful'],
    'box.msg_cloud_sync_desc': ['已從其他裝置即時同步最新寶可夢倉庫資料！', 'Latest Pokémon Box data synchronized from other devices!'],

    // Box: Render (Cards, Table, Empty State, Delete Modal)
    'box.ui_empty_title': ['目前尚未登錄任何寶可夢', 'No Pokémon recorded yet'],
    'box.ui_empty_hint': ['請點擊右下角的「截圖辨識」或「手動新增」按鈕開始建立你的幫手隊伍！', 'Tap the "Scan OCR" or "Add Pokémon" button at the bottom right to start building your team!'],
    'box.ui_no_match_title': ['查無符合條件的寶可夢', 'No Pokémon matched the filter'],
    'box.ui_no_match_hint': ['請嘗試更換搜尋關鍵字或清空篩選條件。', 'Try searching different keywords or clearing filters.'],
    'box.ui_render_error': ['寶可夢倉庫渲染異常', 'Failed to render Pokémon Box'],
    'box.ui_ing_locked_suffix': [' (未開放)', ' (Locked)'],
    'box.ui_pr_score_title': ['PR 潛力評分: {score}%', 'PR Potential Score: {score}%'],
    'box.ui_appraisal_report_long': ['深度診斷報告書與六維雷達圖', 'Appraisal Report'],
    'box.ui_appraisal_report': ['深度診斷報告', 'Appraisal Report'],
    'box.ui_edit_pokemon': ['編輯寶可夢', 'Edit'],
    'box.ui_delete_pokemon': ['刪除寶可夢', 'Delete'],
    'box.ui_shiny_pokemon': ['異色寶可夢', 'Shiny Pokémon'],
    'box.ui_shiny_tag': ['異色', 'Shiny'],
    'box.ui_ribbon_tier_title': ['睡飽飽獎章', 'Good-Night Ribbon Tier {tier}'],
    'box.ui_card_ingredients': ['食材：', 'Ingredients:'],
    'box.ui_subskills': ['副技能組合', 'Sub-Skills'],
    'box.ui_subskill_locked_suffix': ['未解鎖', ' - Locked'],
    'box.ui_subskill_slot_title': ['第 {slot} 欄位 (Lv.{lv})', 'Slot {slot} (Lv.{lv})'],
    'box.ui_card_nature': ['性格：', 'Nature:'],
    'box.ui_default_nature_hardy': ['坦率', 'Hardy'],
    'box.ui_cleanse_mint_title': ['使用淨白薄荷消除個性效果', 'Cleanse Mint used: eliminated nature traits'],
    'box.ui_cleanse_mint_tag': ['使用淨白薄荷消除個性效果', 'Cleanse Mint (Neutralized)'],
    'box.ui_nature_neutral': ['無修正', 'Neutral'],
    'box.ui_card_appraisal_note': ['智能簡評：', 'Appraisal Note:'],
    'box.ui_th_name_nickname': ['寶可夢 / 暱稱', 'Name / Nickname'],
    'box.ui_th_ing1': ['食1', 'Ing 1'],
    'box.ui_th_ing2': ['食2', 'Ing 2'],
    'box.ui_th_ing3': ['食3', 'Ing 3'],
    'box.ui_delete_modal_title': ['確認刪除寶可夢？', 'Delete Pokémon?'],
    'box.ui_delete_modal_desc': ['確定要將此隻寶可夢從倉庫中永久刪除嗎？刪除後將無法還原。', 'Are you sure you want to delete this Pokémon from your Box? This action cannot be undone.'],
    'box.ui_confirm_delete_btn': ['確認刪除', 'Confirm Delete'],
    'box.ui_deleted_toast': ['已刪除「{name}」', 'Deleted {name}'],

    // Box: Form & Modal & Conflict & OCR
    'box.ui_edit_modal_title': ['編輯寶可夢', 'Edit Pokémon'],
    'box.ui_edit_overwrite_title': ['修正並覆蓋更新', 'Edit & Overwrite'],
    'box.ui_confirm_ocr_entry': ['截圖辨識確認入庫', 'Confirm OCR Entry'],
    'box.ui_add_pokemon': ['手動新增寶可夢', 'Add Pokémon'],
    'box.ui_original_screenshot': ['原始截圖對照', 'Original Screenshot'],
    'box.msg_select_pokemon': ['請選擇寶可夢！', 'Please select a Pokémon.'],
    'box.msg_invalid_level': ['請輸入有效的等級 (1 ~ 100)！', 'Please enter a valid level (1 ~ 100).'],
    'box.ui_level': ['等級', 'Level'],
    'box.ui_nickname': ['自訂暱稱', 'Nickname'],
    'box.ui_none_unset': ['未設定', 'None'],
    'box.ui_retain_nickname': ['(維持原暱稱：{nickname})', '(Retain: {nickname})'],
    'box.ui_main_skill_level': ['主技能等級', 'Main Skill Level'],
    'box.ui_nature': ['性格', 'Nature'],
    'box.ui_cleanse_mint': ['淨白薄荷', 'Cleanse Mint'],
    'box.ui_mint_used': ['已消除效果', 'Used'],
    'box.ui_mint_none': ['未消除', 'None'],
    'box.ui_conflict_ribbon_0': ['未佩戴 (0h)', 'None (0h)'],
    'box.ui_conflict_ribbon_1': ['200 小時 (+1 上限)', '200h (+1 Carry)'],
    'box.ui_conflict_ribbon_2': ['500 小時 (+3 上限 · 幫速)', '500h (+3 Carry · Speed)'],
    'box.ui_conflict_ribbon_3': ['1000 小時 (+6 上限)', '1000h (+6 Carry)'],
    'box.ui_conflict_ribbon_4': ['2000 小時 (+8 上限 · 最大幫速)', '2000h (+8 Carry · Max)'],
    'box.ui_ribbon': ['睡飽飽獎章', 'Good-Night Ribbon'],
    'box.ui_ingredients_combo': ['食材組合 (Lv1/30/60)', 'Ingredients (Lv1/30/60)'],
    'box.ui_none': ['無', 'None'],
    'box.ui_list_sep': ['、', ', '],
    'box.ui_existing_lv': ['現有 Lv.{level}', 'Lv.{level}'],
    'box.ui_conflict_updates': ['項更新', 'Updates'],
    'box.ui_conflict_same': ['項相同', 'Same'],
    'box.ui_tag_same': ['相同', 'Same'],
    'box.ui_tag_updated': ['已更新', 'Updated'],
    'box.ui_conflict_all_same': ['資料完全相同', 'No changes'],
    'box.ui_species_evolved': ['進化形態', 'Evolution'],
    'box.ui_batch_progress': ['批次確認 {current} / {total}', 'Batch Review {current} / {total}'],
    'box.ui_batch_skip': ['略過此張', 'Skip'],
    'box.ui_batch_abort': ['結束批次', 'Stop Batch'],
    'box.ui_batch_review_done_title': ['批次確認完成！', 'Batch Review Complete'],
    'box.ui_in_box': ['倉庫現有', 'In Box'],
    'box.ui_new_screenshot': ['截圖新值', 'New Screenshot'],
    'box.msg_overwrite_success_title': ['寶可夢覆蓋更新成功！', 'Pokémon Overwritten & Updated'],
    'box.msg_overwrite_success_desc': ['已成功將「{name}」覆蓋更新為最新截圖數據！', 'Successfully updated "{name}" with latest screenshot data.'],
    'box.msg_upload_valid_images': ['請上傳圖片檔案 (PNG, JPG, WebP)！', 'Please upload valid image files (PNG, JPG, WebP).'],
    'box.ocr_analyzing': ['正在智能解析截圖中，請稍候...', 'Analyzing screenshot with AI OCR, please wait...'],
    'box.ocr_batch_title': ['批次智能辨識入庫中...', 'Batch OCR Smart Ingestion...'],
    'box.ocr_initializing': ['初始化 OCR 引擎中...', 'Initializing OCR engine...'],
    'box.ocr_recognizing_file': ['正在辨識：{name} ({current}/{total})...', 'Recognizing: {name} ({current}/{total})...'],
    'box.ocr_batch_summary': ['成功入庫 {added} 隻，升級更新 {upgraded} 隻，略過重複 {skipped} 隻。', 'Successfully added {added}, upgraded {upgraded}, skipped {skipped} duplicates.'],
    'box.ocr_batch_failed_part': ['失敗 {count} 張（{files}）。', 'Failed {count} images ({files}).'],
    'box.ocr_batch_complete_title': ['批次辨識入庫完成！', 'Batch OCR Import Complete!'],
    'box.ui_batch_to_summary': ['跳至總覽', 'Summary'],
    'box.ui_summary_title': ['上傳結果總覽與最終確認', 'Upload Summary & Final Review'],
    'box.ui_summary_desc': ['目前僅暫存於本機尚未寫入倉庫；點選任一寶可夢可編輯修正，確認後按送出才會正式寫入。', 'Staged locally only — not saved to DB yet. Tap any row to edit before committing.'],
    'box.ui_summary_discard': ['放棄本次上傳', 'Discard Upload'],
    'box.ui_summary_commit': ['確認送出寫入倉庫 ({count} 筆)', 'Submit to Box ({count})'],
    'box.ui_summary_close_no_change': ['完成關閉（無需寫入）', 'Done (No Changes)'],
    'box.ui_summary_stat_total': ['共 {count} 張', 'Total {count}'],
    'box.ui_summary_stat_add': ['新增 {count}', 'Add {count}'],
    'box.ui_summary_stat_overwrite': ['更新 {count}', 'Update {count}'],
    'box.ui_summary_stat_autopass': ['100% 相同 {count}', 'Exact Match {count}'],
    'box.ui_summary_stat_skipped': ['已略過 {count}', 'Skipped {count}'],
    'box.ui_summary_stat_failed': ['失敗 {count}', 'Failed {count}'],
    'box.ui_summary_status_add': ['新增', 'New'],
    'box.ui_summary_status_overwrite': ['覆蓋更新', 'Update'],
    'box.ui_summary_status_autopass': ['100% 相同（略過）', '100% Same (Pass)'],
    'box.ui_summary_status_skipped': ['已略過', 'Skipped'],
    'box.ui_summary_status_failed': ['辨識失敗', 'Failed'],
    'box.ui_summary_unrecognized': ['無法辨識截圖', 'Unrecognized Screenshot'],
    'box.ui_summary_edit_btn': ['編輯', 'Edit'],
    'box.ui_summary_skip_btn': ['略過', 'Skip'],
    'box.ui_summary_restore_btn': ['恢復', 'Restore'],
    'box.ui_summary_diff_count': ['{count} 項變更', '{count} changes'],
    'box.ui_summary_more_diffs': ['＋{count} 項變更', '+{count} more'],
    'box.ui_summary_committed_title': ['倉庫寫入完成！', 'Saved to Box!'],
    'box.ui_summary_discarded_title': ['已取消本次上傳', 'Upload Discarded'],
    'box.ui_summary_discarded_desc': ['未對寶可夢倉庫與雲端資料庫進行任何變更。', 'No changes were written to your Box or Cloud database.'],
    'box.ui_form_ribbon_0': ['未佩戴 (0h)', 'None (0h)'],
    'box.ui_form_ribbon_1': ['200 小時 (+1 持有上限)', '200 hrs (+1 Carry Limit)'],
    'box.ui_form_ribbon_2_default': ['500 小時 (+3 持有上限 · 幫速加成)', '500 hrs (+3 Carry Limit · Speed Boost)'],
    'box.ui_form_ribbon_4_default': ['2000 小時 (+8 持有上限 · 幫速最大加成)', '2000 hrs (+8 Carry Limit · Max Speed Boost)'],
    'box.ui_form_ribbon_2_evo2': ['500 小時 (+3 持有上限 · 幫速加成 -11%)', '500 hrs (+3 Carry Limit · Speed -11%)'],
    'box.ui_form_ribbon_4_evo2': ['2000 小時 (+8 持有上限 · 幫速最大加成 -25%)', '2000 hrs (+8 Carry Limit · Speed -25%)'],
    'box.ui_form_ribbon_2_evo1': ['500 小時 (+3 持有上限 · 幫速加成 -5%)', '500 hrs (+3 Carry Limit · Speed -5%)'],
    'box.ui_form_ribbon_4_evo1': ['2000 小時 (+8 持有上限 · 幫速最大加成 -12%)', '2000 hrs (+8 Carry Limit · Speed -12%)'],
    'box.ui_form_ribbon_2_final': ['500 小時 (+3 持有上限)', '500 hrs (+3 Carry Limit)'],
    'box.ui_form_ribbon_4_final': ['2000 小時 (+8 持有上限)', '2000 hrs (+8 Carry Limit)'],
    'box.ui_form_ribbon_3': ['1000 小時 (+6 持有上限)', '1000 hrs (+6 Carry Limit)'],
    'box.ui_clear_selection': ['清除已選寶可夢', 'Clear selection'],
    'box.ui_expand_list': ['展開寶可夢列表', 'Expand list'],
    'box.ui_no_matching_pokemon': ['找不到符合之寶可夢', 'No matching Pokémon'],
    'box.ui_slot_empty': ['-- 未解鎖 --', '-- None --'],
    'box.ui_already_selected': ['（已選用）', ' (Already Selected)'],
    'box.ui_mythical_ing_pool': ['靈感種子自選池', 'Eureka Seed Pool'],
    'box.ui_mythical_ing_locked': ['未解鎖', 'Locked'],
    'box.ui_mythical_lock_slot': ['設為未解鎖', 'Set Locked'],
    'box.ui_mythical_lv60_only': ['Lv.60限定', 'Lv.60 Only'],
    'box.ui_mythical_mew_hint': ['美味尾巴僅限 Lv.60', 'Slowpoke Tail: Lv.60 only'],
    'box.ui_mythical_darkrai_hint': ['全 3 格皆可由靈感種子自選', 'All 3 slots rollable via Eureka Seed'],

    // Box: PR Appraisal Highlights & Baseline Messages
    'box.pr_fail_berry_speed_down': ['性格減慢幫忙速度，未達樹果手及格線（且前三格無樹果S/幫手獎勵補救）', 'Speed down nature without BFS / HB to compensate'],
    'box.pr_fail_berry_no_boost': ['前三格缺乏樹果S/速度加成，未達樹果手及格線', 'Lacks BFS or speed boost in first 3 slots'],
    'box.pr_fail_ing_down': ['性格減少食材機率，未達食材手及格線', 'Ingredient down nature without Ingredient Finder M'],
    'box.pr_fail_ing_no_boost': ['缺乏食材機率加成，未達食材手及格線', 'Lacks ingredient finder boost in first 3 slots'],
    'box.pr_fail_skill_down': ['性格減少主技能機率，未達技能手及格線', 'Skill down nature without Skill Trigger M'],
    'box.pr_fail_skill_no_boost': ['缺乏技能發動率加成，未達技能手及格線', 'Lacks skill trigger boost in first 3 slots'],
    'box.pr_hl_speed_up': ['幫忙速度▲', 'Speed ▲'],
    'box.pr_hl_ing_down_berry': ['食材▼ (樹果極限流)', 'Ing. ▼ (Pure Berry)'],
    'box.pr_hl_ing_up': ['食材機率▲', 'Ing. Rate ▲'],
    'box.pr_hl_skill_up': ['主技能機率▲', 'Skill Trigger ▲'],
    'box.pr_hl_bfs': ['Lv.{lv} 樹果S', 'Lv.{lv} BFS'],
    'box.pr_hl_hb': ['Lv.{lv} 幫手獎勵', 'Lv.{lv} Helping Bonus'],
    'box.pr_hl_ing_m': ['Lv.{lv} 食材機率M', 'Lv.{lv} Ing. Finder M'],
    'box.pr_hl_skill_m': ['Lv.{lv} 技能機率M', 'Lv.{lv} Skill Trigger M'],
    'box.pr_hl_skill_lvl_m': ['Lv.{lv} 技能等級M', 'Lv.{lv} Skill Level M'],
    'box.pr_hl_speed_m': ['Lv.{lv} 幫忙速度M', 'Lv.{lv} Speed M'],
    'box.pr_hl_ribbon_speed': ['獎章幫速 -{pct}%', 'Ribbon -{pct}% Speed'],
    'box.pr_hl_ribbon_carry': ['獎章持有 +{carry}', 'Ribbon +{carry} Carry'],
    'box.pr_hl_cleanse_mint': ['使用淨白薄荷消除個性效果', 'Cleanse Mint: Neutralized Nature Effects'],
    'box.pr_solid_starter': ['及格主力，基礎能力扎實', 'Solid baseline starter']
  });
  // ─── 食譜與最新消息模組 UI 字串資源 (Recipes & News UI Resources) ───
  registerResources({
    // Recipes UI
    'recipes.ui_cat_all': ['全部', 'All'],
    'recipes.ui_cat_curry': ['咖哩', 'Curry', '咖喱'],
    'recipes.ui_cat_salad': ['沙拉', 'Salad'],
    'recipes.ui_cat_dessert': ['甜點', 'Dessert', '甜点'],
    'recipes.ui_pot_expansion_none': ['+0 (無追加)', '+0 (None)', '+0 (无追加)'],
    'recipes.ui_err_load_db': ['料理食譜資料庫載入失敗 (recipes.json)', 'Failed to load recipe database (recipes.json)', '料理食谱数据库加载失败 (recipes.json)'],
    'recipes.ui_err_load_prefix': ['載入 recipes.json 失敗：', 'Failed to load recipes.json: ', '加载 recipes.json 失败：'],
    'recipes.ui_pantry_clear_btn': ['清空', 'Clear'],
    'recipes.ui_pantry_toggle': ['收合/展開', 'Collapse / Expand'],
    'recipes.ui_pantry_fill_demo': ['+10 全食材', '+10 All'],
    'recipes.ui_pantry_reset_zero': ['全設為 0', 'Zero All'],
    'recipes.ui_req_pot_slots': ['{count}料', '{count} slots'],
    'recipes.ui_close': ['關閉', 'Close'],
    'recipes.ui_filler_step1': ['1. 鍋子容量配置', '1. Pot Capacity Configuration'],
    'recipes.ui_base_pot_size': ['基礎鍋子容量', 'Base Pot Size'],
    'recipes.ui_good_camp_ticket': ['好露營券 (+50%)', 'Good Camp Ticket (+50%)'],
    'recipes.ui_sunday_cooking': ['週末料理加倍 (×2)', 'Sunday Cooking (2x)'],
    'recipes.ui_effective_pot': ['有效總容量', 'Effective Pot'],
    'recipes.ui_base_required': ['料理基礎需求', 'Base Required'],
    'recipes.ui_filler_slots': ['剩餘填鍋格數', 'Filler Slots'],
    'recipes.ui_filler_step2': ['2. 填鍋加料最佳推薦', '2. Optimal Filler Ingredients'],
    'recipes.ui_filler_mode_pantry': ['依庫存食材', 'From Pantry'],
    'recipes.ui_filler_mode_all': ['理論最高能量', 'Theoretical Best'],
    'recipes.ui_filler_zero_hint': ['有效鍋容量等於料理基礎需求，無需追加多餘食材。', 'Pot capacity matches recipe requirement (0 filler slots).'],
    'recipes.ui_filler_empty_pantry': ['目前食材庫存已無剩餘多餘食材可供加料。可切換為「理論最高能量」。', 'No available pantry ingredients for filling. Switch to Theoretical Best.'],
    'recipes.ui_filler_th_ing': ['推薦食材', 'Ingredient'],
    'recipes.ui_filler_th_unit': ['單個能量', 'Base'],
    'recipes.ui_filler_th_count': ['填入數量', 'Count'],
    'recipes.ui_filler_th_added': ['追加基礎分', 'Added Base'],
    'recipes.ui_filler_unfilled': ['庫存已耗盡之未填格數', 'Unfilled Slots (Exhausted)'],
    'recipes.ui_filler_total_energy': ['最終試算預估總能量', 'Total Projected Meal Energy'],
    'recipes.ui_filler_apply_btn': ['一鍵同步至主介面擴鍋滑桿', 'Apply to Pot Expansion Slider'],
    'recipes.ui_pantry_missing_count': ['缺 {count}', 'Missing {count}'],
    'recipes.ui_sidebar_expand': ['展開食譜篩選側邊欄', 'Expand Recipe Filter Sidebar'],
    'recipes.ui_sidebar_collapse': ['收合食譜篩選側邊欄', 'Collapse Recipe Filter Sidebar'],
    'recipes.ui_pot_extra': ['+{count}料', '+{count} extra'],
    'recipes.ui_dishes_count_mobile': ['食譜 <strong>{count}</strong> 道', 'Dishes <strong>{count}</strong>'],
    'recipes.ui_dishes_count_desktop': ['食譜 <strong>{count}</strong> 道（{breakdown}）', 'Dishes <strong>{count}</strong> ({breakdown})'],
    'recipes.ui_no_matching': ['未找到符合條件的料理食譜', 'No matching recipes found'],
    'recipes.ui_optimize_pot_title': ['填鍋與容量最佳化', 'Optimize Pot Fillers'],
    'recipes.ui_optimizer_btn': ['最佳加料', 'Optimizer'],
    'recipes.ui_optimizer_btn_short': ['加料', 'Opt'],

    // News UI
    'news.ui_err_load_db': ['最新新聞與公告載入失敗 (news.json)', 'Failed to load news and updates (news.json)'],
    'news.ui_err_load_prefix': ['新聞資料載入失敗：', 'Failed to load news data: ', '新闻数据加载失败：'],
    'news.ui_err_load_hint': ['請稍後重整頁面，或點擊頂部「同步資料」更新最新官方新聞。', 'Please refresh the page later, or click "Sync Data" at the top to fetch the latest official news.'],
    'news.ui_type_special_event': ['活動企劃', 'Special Event'],
    'news.ui_type_snapshot_pack': ['快照同樂包', 'Snapshot Pack'],
    'news.ui_type_miracle_snapshot': ['奇跡快照', 'Miracle Snapshot'],
    'news.ui_type_mewtwo_research': ['超夢秘境研究', 'Mewtwo Research'],
    'news.ui_type_good_sleep_pack': ['好眠限定包', 'Good Sleep Pack'],
    'news.ui_type_good_sleep_day': ['好眠日', 'Good Sleep Day'],
    'news.ui_type_new_moon_pack': ['新月限定包', 'New Moon Pack'],
    'news.ui_type_new_moon_day': ['新月日', 'New Moon Day'],
    'news.ui_type_30th_anniv_pack': ['30週年紀念包', '30th Anniv Pack'],
    'news.ui_type_collab_pack': ['合作紀念包', 'Collab Pack'],
    'news.ui_type_collab_event': ['合作特企', 'Collab Event'],
    'news.ui_type_tinkatink_pack': ['小鍛匠培育包', 'Tinkatink Pack'],
    'news.ui_type_hawlucha_pack': ['摔角鷹人培育包', 'Hawlucha Pack'],
    'news.ui_type_growth_pack': ['培育包', 'Growth Pack'],
    'news.ui_type_festival_bundle': ['同樂包', 'Festival Bundle'],
    'news.ui_type_event_bundle': ['活動禮包', 'Event Bundle'],
    'news.ui_type_summer_carnival': ['夏日嘉年華', 'Summer Carnival'],
    'news.ui_type_update': ['版本更新', 'Update'],
    'news.ui_month_1': ['1 月', 'January'],
    'news.ui_month_2': ['2 月', 'February'],
    'news.ui_month_3': ['3 月', 'March'],
    'news.ui_month_4': ['4 月', 'April'],
    'news.ui_month_5': ['5 月', 'May'],
    'news.ui_month_6': ['6 月', 'June'],
    'news.ui_month_7': ['7 月', 'July'],
    'news.ui_month_8': ['8 月', 'August'],
    'news.ui_month_9': ['9 月', 'September'],
    'news.ui_month_10': ['10 月', 'October'],
    'news.ui_month_11': ['11 月', 'November'],
    'news.ui_month_12': ['12 月', 'December'],
    'news.ui_cal_header': ['{year} 年 {monthName}', '{monthName} {year}'],
    'news.ui_weekday_0': ['日', 'Sun'],
    'news.ui_weekday_1': ['一', 'Mon'],
    'news.ui_weekday_2': ['二', 'Tue'],
    'news.ui_weekday_3': ['三', 'Wed'],
    'news.ui_weekday_4': ['四', 'Thu'],
    'news.ui_weekday_5': ['五', 'Fri'],
    'news.ui_weekday_6': ['六', 'Sat'],
    'news.ui_cal_status_ended': ['已結束', 'Ended'],
    'news.ui_cal_status_ongoing': ['進行中', 'Ongoing'],
    'news.ui_cal_status_upcoming': ['即將開始', 'Upcoming'],
    'news.ui_cal_click_search': ['點擊直接搜尋此活動', 'Click to search this event'],
    'news.ui_cal_no_events': ['當日暫無進行中的特殊活動或禮包', 'No active events or bundles on this date'],
    'news.ui_date_md': ['{month}月{day}日', '{monthName} {day}'],
    'news.ui_today_suffix': [' (今日)', ' (Today)'],
    'news.ui_cal_title': ['活動日曆', 'Event Calendar'],
    'news.ui_cal_prev': ['上個月', 'Previous Month'],
    'news.ui_cal_today': ['今日', 'Today'],
    'news.ui_cal_today_title': ['今日', 'Return to Today'],
    'news.ui_cal_next': ['下個月', 'Next Month'],
    'news.ui_cal_active_events': ['進行中的活動與禮包', 'Active Events', '进行中的活动与礼包'],
    'news.ui_cal_items_count': ['{count} 項', '{count} items', '{count} 项'],
    'news.ui_cal_filter_ongoing_title': ['在下方卡片列表展示所有正在進行的活動', 'Filter card list below to currently ongoing events', '在下方卡片列表展示所有正在进行的活动'],
    'news.ui_cal_reset_cards': ['× 還原全部卡片', '× Reset Cards', '× 还原全部卡片'],
    'news.ui_cal_show_in_cards': ['在下方展示進行中活動', 'Show in Cards', '在下方展示进行中活动'],
    'news.ui_empty_title': ['找不到符合的新聞或公告', 'No matching news or updates found', '找不到符合的新闻或公告'],
    'news.ui_empty_sub': ['請嘗試更換搜尋關鍵字，或切換至「全部」分類。', 'Try different keywords or switch to the "All" category.', '请尝试更换搜索关键字，或切换至“全部”分类。'],
    'news.ui_debut_label': ['新登場：', 'Debut: ', '新登场：'],
    'news.ui_featured_label': ['焦點：', 'Focus: ', '焦点：'],
    'news.ui_cat_label_event': ['活動企劃', 'Event', '活动企划'],
    'news.ui_cat_label_update': ['版本更新', 'Update', '版本更新'],
    'news.ui_cat_label_maintenance': ['維護公告', 'Maintenance', '维护公告'],
    'news.ui_cat_label_notice': ['重要通知', 'Notice', '重要通知'],
    'news.ui_badge_notice_default': ['公告', 'Notice'],
    'news.ui_status_expired': ['已結束', 'EXPIRED', '已结束'],
    'news.ui_status_ongoing': ['進行中', 'ONGOING', '进行中'],
    'news.ui_status_upcoming': ['即將開始', 'UPCOMING', '即将开始'],
    'news.ui_official_link': ['官方原文 ↗', 'Official ↗'],
    'news.ui_hl_rateup_mid': ['機率中幅提升', 'Greater Appearance Rate', '几率中幅提升'],
    'news.ui_hl_rateup_large': ['機率大幅提升 超絕UP', 'Significantly Greater Appearance Rate', '几率大幅提升 超绝UP'],
    'news.ui_hl_rateup_small': ['機率小幅提升', 'Slightly Greater Appearance Rate', '几率小幅提升'],
    'news.ui_hl_new_debut': ['新登場', 'New Debut', '新登场']
  });
// Pokedex UI String Resources (Pre-Resolved Unified String Resource Engine)
// Concatenated inside the i18n.js IIFE right after i18n_resources.js.

registerResources({
  'dex.ui_locale_tag': ['zh-TW', 'en-US', 'zh-CN'],
  'dex.ui_all_types': ['全部屬性', 'All Types', '全部属性'],
  'dex.ui_expand_filter_sidebar': ['展開篩選側邊欄', 'Expand Filter Sidebar', '展开筛选侧边栏'],
  'dex.ui_collapse_filter_sidebar': ['收合篩選側邊欄', 'Collapse Filter Sidebar', '收合筛选侧边栏'],

  // Sidebar / GitHub Sync & PAT
  'dex.ui_pat_saved': ['[✓] PAT Token 已儲存！現在可以點擊同步資料。', '[✓] PAT Token saved! You can now click Sync Data.', '[✓] PAT Token 已保存！现在可以点击同步数据。'],
  'dex.ui_pat_missing': ['[!] 尚未設定 GitHub PAT Token。', '[!] GitHub PAT Token is not configured.', '[!] 尚未设置 GitHub PAT Token。'],
  'dex.ui_pat_missing_hint': ['請先點擊 <strong>設定</strong> 並填入你的 GitHub PAT。', 'Please click <strong>Settings</strong> and enter your GitHub PAT first.', '请先点击 <strong>设置</strong> 并填入你的 GitHub PAT。'],
  'dex.ui_sync_triggering': ['觸發同步中...', 'Triggering sync...', '触发同步中...'],
  'dex.ui_sync_triggered': ['[v] GitHub Actions 同步已觸發！', '[v] GitHub Actions sync triggered!', '[v] GitHub Actions 同步已触发！'],
  'dex.ui_sync_eta': ['約 60-120 秒後資料更新至 GitHub Pages。', 'Data will update on GitHub Pages in ~60-120s.', '约 60-120 秒后数据更新至 GitHub Pages。'],
  'dex.ui_sync_view_progress': ['查看進度 ->', 'View Progress ->', '查看进度 ->'],
  'dex.ui_pat_invalid': ['[X] PAT Token 無效或權限不足，請重新設定。', '[X] Invalid PAT Token or insufficient permissions. Please reconfigure.', '[X] PAT Token 无效或权限不足，请重新设置。'],
  'dex.ui_sync_http_err': ['[!] 回應 {status}：{body}', '[!] Response {status}: {body}', '[!] 响应 {status}：{body}'],
  'dex.ui_sync_net_err': ['[X] 網路錯誤：{err}', '[X] Network error: {err}', '[X] 网络错误：{err}'],
  'dex.ui_sync_data': ['同步資料', 'Sync Data', '同步数据'],

  // Navigation / Loading Errors
  'dex.ui_db_load_failed': ['寶可夢資料庫載入失敗 (data.json)', 'Failed to load Pokédex database (data.json)', '宝可梦资料库载入失败 (data.json)'],
  'dex.ui_data_json_load_err': ['載入 data.json 失敗：', 'Failed to load data.json: ', '载入 data.json 失败：'],

  // List / Table / Grid UI
  'dex.ui_sort_new_tag': [' (新)', ' (New)', ' (新)'],
  'dex.ui_sort_tip_newest': ['排序：新增寶可夢（新到舊）', 'Sorted: Newest to Oldest', '排序：新增宝可梦（新到旧）'],
  'dex.ui_sort_tip_desc': ['排序：大到小', 'Sorted: Descending', '排序：大到小'],
  'dex.ui_sort_tip_asc': ['排序：小到大', 'Sorted: Ascending', '排序：小到大'],
  'dex.ui_count_fmt': ['共 {count} 隻寶可夢', '{count} Pokémon', '共 {count} 只宝可梦'],
  'dex.ui_render_error': ['圖鑑畫面渲染異常', 'Pokédex render error', '图鉴画面渲染异常'],

  // Help Tooltips
  'dex.ui_ladder_formula_help_title': ['天梯基準：Lv.60 滿活力', 'Baseline: Lv.60 Ideal Energy', '天梯基准：Lv.60 满活力'],
  'dex.ui_ladder_formula_help_body': [
    '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算單日產能。',
    'Calculated at Lv.60 under ideal energy (≥80%, 0.45x interval) for daily yield.',
    '以 Lv.60 满活力理想状态 (活力 ≥ 80%，间隔 0.45x) 试算单日产能。'
  ],
  'dex.ui_energy_help_btn_tip': [
    '滿活力 (活力≥80%) 幫忙間隔 0.45x 與 12 小時基準說明',
    'Ideal Energy (>=80%) & 12h Daytime Baseline',
    '满活力 (活力≥80%) 帮忙间隔 0.45x 与 12 小时基准说明'
  ],
  'dex.ui_energy_help_title': ['理想活力 0.45x 與 12 小時基準說明', 'Ideal Energy (0.45x) & 12h Daytime Baseline', '理想活力 0.45x 与 12 小时基准说明'],
  'dex.ui_energy_help_body': [
    '活力 ≥ 80% 理想狀態下，幫忙間隔縮短為 <span class="text-accent font-bold">0.45 倍</span>（產能約 <span class="text-accent font-bold">2.22 倍</span>）。<br>此處算法採用 <span class="text-accent font-bold">12 小時 (43200秒)</span> 日間活躍基準：一般用戶非睡眠時間約 12-16 小時，且寶可夢睡飽需 8.5 小時，扣除夜間睡眠，以 12 小時試算最符合日間實際產能期望。',
    'Under ideal energy (≥80%), helping interval is reduced to <span class="text-accent font-bold">0.45x</span> (~<span class="text-accent font-bold">2.22x yield</span>).<br>Calculation adopts a <span class="text-accent font-bold">12 hours (43200s)</span> daytime active baseline: general players have 12-16 hours waking time, and Pokémon sleep requires ~8.5h, so 12h represents realistic daytime active output without non-active sleep downtime.',
    '活力 ≥ 80% 理想状态下，帮忙间隔缩短为 <span class="text-accent font-bold">0.45 倍</span>（产能约 <span class="text-accent font-bold">2.22 倍</span>）。<br>此处算法采用 <span class="text-accent font-bold">12 小时 (43200秒)</span> 日间活跃基准：一般用户非睡眠时间约 12-16 小时，且宝可梦睡饱需 8.5 小时，扣除夜间睡眠，以 12 小时试算最符合日间实际产能期望。'
  ],
  'dex.ui_ladder_trigger_help_title': ['專長發動機率加成', 'Specialty Trigger Multipliers', '专长发动几率加成'],
  'dex.ui_ladder_trigger_help_body': [
    '所有專長皆以 1.0 倍發動機率為基準。<br>請用技能機率M/S與技能機率▲模擬補正。',
    'All specialties use a 1.0x trigger baseline.<br>Use Skill Trigger M/S and Skill Chance ▲ to simulate boosts.',
    '所有专长皆以 1.0 倍发动几率作为基准。<br>请用技能几率M/S与技能几率▲模拟补正。'
  ],

  // Skill Tooltip & Ingredient Draw
  'dex.ui_list_sep': ['、', ', ', '、'],
  'dex.ui_list_sep_html': ['<span class="skill-tooltip-sep">、</span>', '<span class="skill-tooltip-sep">, </span>', '<span class="skill-tooltip-sep">、</span>'],
  'dex.ui_draws_prefix': ['可精選食材: ', 'Draws: ', '可精选食材: '],
  'dex.ui_super_luck_crit': [
    '暴擊效果: 少數情況下暴擊獲得大量夢之碎片代替食材 (暴擊時最高達 20,000 碎片)!',
    'Crit effect: Rarely crits for massive Dream Shards instead of ingredients (up to 20,000 shards)!',
    '暴击效果: 少数情况下暴击获得大量梦之碎片代替食材 (暴击时最高达 20,000 碎片)!'
  ],
  'dex.ui_hyper_cutter_crit': [
    '暴擊效果: 漂亮成功 (大成功/暴擊) 時食材產出翻倍 (2 倍, 最高達 36 個)!',
    'Crit effect: Extra Tasty crits to grant 2x ingredients (up to 36 items)!',
    '暴击效果: 漂亮成功 (大成功/暴击) 时食材产出翻倍 (2 倍, 最高达 36 个)!'
  ],
  'dex.ui_draws_with_crit': ['可精選食材: {ings}. {crit}', 'Draws: {ings}. {crit}', '可精选食材: {ings}. {crit}'],
  'dex.ui_draws_plain': ['可精選食材: {ings}', 'Draws: {ings}', '可精选食材: {ings}'],

  // Modal Header & Controls
  'dex.ui_solid_pick': ['實用良品 (Solid Pick)', 'Solid Pick', '实用良品 (Solid Pick)'],
  'dex.ui_cur_rating_tip': ['當前實力評級 (Lv.{level})', 'Current Level Rating (Lv.{level})', '当前实力评级 (Lv.{level})'],
  'dex.ui_cur_lv_badge': ['當前 Lv.{level}', 'Lv.{level}', '当前 Lv.{level}'],
  'dex.ui_pot_rating_tip': ['畢業潛力評級 (Lv.100)', 'Max Potential Rating (Lv.100)', '毕业潜力评级 (Lv.100)'],
  'dex.ui_pot_badge': ['滿級潛力', 'Lv.100 Pot', '满级潜力'],
  'dex.ui_close': ['關閉', 'Close', '关闭'],
  'dex.ui_locked_evo_tip': ['不可滑動區間：低於最低進化等級 Lv.{level}', 'Locked: Below min evolution Lv.{level}', '不可滑动区间：低于最低进化等级 Lv.{level}'],
  'dex.ui_pin_sub1': ['解鎖第1副技能', '1st Sub-Skill', '解锁第1副技能'],
  'dex.ui_pin_sub2': ['解鎖第2副技能', '2nd Sub-Skill', '解锁第2副技能'],
  'dex.ui_pin_ing2': ['解鎖第2食材', '2nd Ingredient', '解锁第2食材'],
  'dex.ui_pin_sub3': ['解鎖第3副技能', '3rd Sub-Skill', '解锁第3副技能'],
  'dex.ui_pin_ing3': ['解鎖第3食材', '3rd Ingredient', '解锁第3食材'],
  'dex.ui_pin_sub4': ['解鎖第4副技能 / 模擬', '4th Sub-Skill / Sim', '解锁第4副技能 / 模拟'],
  'dex.ui_pin_max': ['五階滿等畢業 / 模擬', '5th Sub-Skill / Max', '五阶满等毕业 / 模拟'],
  'dex.ui_pin_cap': ['目前等級上限', 'Current Level Cap', '目前等级上限'],
  'dex.ui_pin_ing3_cap': ['解鎖第3食材 / 目前等級上限', '3rd Ingredient & Current Level Cap', '解锁第3食材 / 目前等级上限'],
  'dex.ui_pin_unreleased': ['遊戲尚未開放 / 模擬', 'Unreleased in game / Simulation only', '游戏尚未开放 / 模拟'],
  'dex.ui_collapse_subskills': ['副技能收合', 'Collapse Subskills', '副技能收合'],
  'dex.ui_expand_subskills': ['副技能展開', 'Expand Subskills', '副技能展开'],

  // Formula Breakdown Card
  'dex.ui_mint_mult': ['{val} (薄荷)', '{val} (Mint)', '{val} (薄荷)'],
  'dex.ui_step_helps_title': ['實質幫忙間隔與日間次數 (12h)', 'Helping Speed & Active Helps (12h)', '实质帮忙间隔与日间次数 (12h)'],
  'dex.ui_unit_helps': ['次', 'helps', '次'],
  'dex.ui_helps_formula_prefix': ['43200秒 (12h) ÷ (', '43200s (12h) ÷ (', '43200秒 (12h) ÷ ('],
  'dex.ui_step_berry_title': ['樹果產量與單日能量 (12h)', 'Berry Yield & Energy (12h)', '树果产量与单日能量 (12h)'],
  'dex.ui_unit_strength': ['能量', 'Strength', '能量'],
  'dex.ui_unit_helps_compact': ['次', ' helps', '次'],
  'dex.ui_unit_berries_compact': ['顆', ' berries', '颗'],
  'dex.ui_single_berry_tip': ['單顆能量', 'Single Berry Energy', '单颗能量'],
  'dex.ui_energy_per_berry': ['能量/顆', 'energy/ea', '能量/颗'],
  'dex.ui_fav_berry_tip': ['順果 (喜好樹果 2x 能量)', 'Favorite Berry (2x Energy)', '顺果 (喜好树果 2x 能量)'],
  'dex.ui_fav_berry_prefix': ['順果 ', 'Fav ', '顺果 '],
  'dex.ui_base_ing_rate_tip': ['基礎食材機率', 'Base Rate', '基础食材几率'],
  'dex.ui_subskill_mult_tip': ['副技能加成', 'Subskills', '副技能加成'],
  'dex.ui_nature_mint_tip': ['性格修正（使用淨白薄荷消除個性效果）', 'Nature (Cleanse Mint used)', '性格修正（使用净白薄荷消除个性效果）'],
  'dex.ui_nature_tip': ['性格修正', 'Nature', '性格修正'],
  'dex.ui_unit_drops': ['次掉落', 'drops', '次掉落'],
  'dex.ui_step_skill_title': ['最終技能發動率', 'Final Skill Trigger Rate', '最终技能发动率'],
  'dex.ui_base_skill_rate_tip': ['基礎技能機率', 'Base Skill Rate', '基础技能几率'],
  'dex.ui_unit_triggers': ['次', 'triggers', '次'],

  // Subskill Slots & Evolution Tree
  'dex.ui_slot_empty': ['-- 未配置 --', '-- Empty --', '-- 未配置 --'],
  'dex.ui_slot_locked': ['-- 未解鎖 --', '-- Locked --', '-- 未解锁 --'],
  'dex.ui_slot_inactive': ['效果尚未生效', 'Inactive', '效果尚未生效'],
  'dex.ui_slot_level_low': ['等級不足', 'Level Low', '等级不足'],
  'dex.ui_slot_requires_lv': ['等級不足：需達 Lv.{level} 方可生效', 'Requires Lv.{level}', '等级不足：需达 Lv.{level} 方可生效'],
  'dex.ui_slot_sim_lv': ['模擬等級', 'Simulation Level', '模拟等级'],
  'dex.ui_subskill_selected': ['（已選用）', ' (Selected)', '（已选用）'],
  'dex.ui_evo_item_tip': ['進化道具：{name}（點擊查看百科詳情）', 'Evolution Item: {name} (Click for encyclopedia details)', '进化道具：{name}（点击查看百科详情）'],
  'dex.ui_evo_branch_stage': ['{count} 階分支進化鏈', '{count}-Stage Branching Evolution', '{count} 阶分支进化链'],
  'dex.ui_evo_chain_stage': ['{count} 階進化鏈', '{count}-Stage Evolution Chain', '{count} 阶进化链'],
  'dex.ui_evo_current_tip': ['當前檢視：{name}', 'Current: {name}', '当前检视：{name}'],
  'dex.ui_evo_switch_tip': ['點擊切換至 {name}', 'Click to switch to {name}', '点击切换至 {name}'],

  // Good-Night Ribbon Options
  'dex.ui_ribbon_lv0': ['未佩戴', 'None', '未佩戴'],
  'dex.ui_ribbon_lv1': ['+1 持有上限', '+1 Carry Limit', '+1 持有上限'],
  'dex.ui_ribbon_lv2_generic': ['+3 持有上限 · 幫速加成', '+3 Carry Limit · Speed Boost', '+3 持有上限 · 帮速加成'],
  'dex.ui_ribbon_lv4_generic': ['+8 持有上限 · 幫速最大加成', '+8 Carry Limit · Max Speed Boost', '+8 持有上限 · 帮速最大加成'],
  'dex.ui_ribbon_lv2_evo2': ['+3 持有上限 · 幫速加成 -11%', '+3 Carry Limit · Speed -11%', '+3 持有上限 · 帮速加成 -11%'],
  'dex.ui_ribbon_lv4_evo2': ['+8 持有上限 · 幫速最大加成 -25%', '+8 Carry Limit · Speed -25%', '+8 持有上限 · 帮速最大加成 -25%'],
  'dex.ui_ribbon_lv2_evo1': ['+3 持有上限 · 幫速加成 -5%', '+3 Carry Limit · Speed -5%', '+3 持有上限 · 帮速加成 -5%'],
  'dex.ui_ribbon_lv4_evo1': ['+8 持有上限 · 幫速最大加成 -12%', '+8 Carry Limit · Speed -12%', '+8 持有上限 · 帮速最大加成 -12%'],
  'dex.ui_ribbon_lv2_evo0': ['+3 持有上限', '+3 Carry Limit', '+3 持有上限'],
  'dex.ui_ribbon_lv3': ['+6 持有上限', '+6 Carry Limit', '+6 持有上限'],
  'dex.ui_ribbon_lv4_evo0': ['+8 持有上限', '+8 Carry Limit', '+8 持有上限'],

  // Strategy Card
  'dex.ui_strat_berry_title': ['樹果高速量產定位', 'Berry Specialist', '树果高速量产定位'],
  'dex.ui_strat_berry_desc': ['主要戰力仰賴高頻樹果產出累積能量，樹果數量與速度為絕對核心。', 'Primary scoring relies on high-speed berry output into Snorlax.', '主要战力仰赖高频树果产出累积能量，树果数量与速度为绝对核心。'],
  'dex.ui_strat_berry_nature': ['幫忙速度提升 (固執 / 勇敢 / 頑皮 / 怕寂寞，固執降食材首選)', 'Speed UP (Adamant / Brave / Naughty / Lonely)', '帮忙速度提升 (固执 / 勇敢 / 顽皮 / 怕寂寞，固执降食材首选)'],
  'dex.ui_strat_ing_title': ['料理食材專精供貨', 'Ingredient Supplier', '料理食材专精供货'],
  'dex.ui_strat_ing_desc': ['專注於高階料理食譜所需食材之穩定產出，食材機率與背包上限至關重要。', 'Supplies vital recipe ingredients consistently to sustain high-pot dishes.', '专注于高阶料理食谱所需食材之稳定产出，食材几率与背包上限至关重要。'],
  'dex.ui_strat_ing_nature': ['食材發現率提升 (冷靜 / 內斂 / 慢吞吞 / 溫和)', 'Ingredient UP (Quiet / Modest / Mild / Rash)', '食材发现率提升 (冷静 / 内敛 / 慢吞吞 / 温和)'],
  'dex.ui_strat_burst_title': ['樹果遽增爆發定位', 'Berry Burst Hybrid Cannon', '树果遽增爆发定位'],
  'dex.ui_strat_burst_desc': ['專長雖為技能型，但主技能能直接引爆海量樹果（含隊友樹果與大成功翻倍）。樹果數量S與技能機率雙修能達成天花板級產能，樹果週活動享有 1.4 倍加成。', 'Main skill directly bursts berries for Snorlax. Synergizes exceptionally well with Berry Finding S for massive dual-yield berry output.', '专长虽为技能型，但主技能能直接引爆海量树果（含队友树果与大成功翻倍）。树果数量S与技能几率双修能达成天花板级产能，树果周活动享有 1.4 倍加成。'],
  'dex.ui_strat_burst_nature': ['主技能或幫速提升 (慎重 / 固執 / 勇敢 / 自大)', 'Skill UP or Speed UP (Careful / Adamant / Brave / Sassy)', '主技能或帮速提升 (慎重 / 固执 / 勇敢 / 自大)'],
  'dex.ui_strat_healer_title': ['全隊活力療癒核心定位', 'All-Day Team Healer Core', '全队活力疗愈核心定位'],
  'dex.ui_strat_healer_desc': ['維持全員高活力以常駐最高幫忙速。專精雙技能機率提升，避免「樹果數量S」加速滿包導致無法觸發療癒技能。', 'Maintains team energy >80% for maximum 2.2x speed. Focuses purely on skill procs; avoids Berry Finding S which causes early bag overflow and blocks healing procs.', '维持全员高活力以常驻最高帮忙速。专精双技能几率提升，避免“树果数量S”加速满包导致无法触发疗愈技能。'],
  'dex.ui_strat_healer_nature': ['主技能機率提升 (慎重 / 自大 / 溫和 / 浮躁，慎重降食材最優)', 'Main Skill UP (Careful / Sassy / Calm / Gentle)', '主技能几率提升 (慎重 / 自大 / 温和 / 浮躁，慎重降食材最优)'],
  'dex.ui_strat_helper_title': ['傳說幫手加速核心定位', 'Legendary Helper Boost Core', '传说帮手加速核心定位'],
  'dex.ui_strat_helper_desc': ['引爆全隊多次幫忙以收穫巨額能量。基礎技能率極低（約2%），首重雙技能機率與持有上限防溢滿，嚴格避免「樹果數量S」加速滿包阻斷技能發動。', 'Triggers multi-help procs across the entire team. Base skill rate is extremely low (~2%); strictly prioritizes skill triggers & inventory capacity, strictly avoiding BFS bag overflow.', '引爆全队多次帮忙以收获巨额能量。基础技能率极低（约2%），首重双技能几率与持有上限防溢满，严格避免“树果数量S”加速满包阻断技能发动。'],
  'dex.ui_strat_helper_nature': ['主技能機率提升 (慎重 / 自大 / 溫和 / 浮躁，慎重降食材最優)', 'Main Skill UP (Careful / Sassy / Calm / Gentle)', '主技能几率提升 (慎重 / 自大 / 温和 / 浮躁，慎重降食材最优)'],
  'dex.ui_strat_charge_title': ['高頻單體充能直傷定位', 'High-Frequency Direct Charge Power', '高频单体充能直伤定位'],
  'dex.ui_strat_charge_desc': ['依賴「能量填充M」單次提供極高直傷能量。標準神配首選雙技機極致發動；勤勞收包玩家亦可選擇樹果S雙修分支。', 'Delivers massive direct Snorlax Strength via Charge Strength M. Maximizing skill triggers is the undisputed standard; active players can also opt for BFS hybrid variant.', '依赖“能量填充M”单次提供极高直伤能量。标准神配首选双技机极致发动；勤劳收包玩家亦可选择树果S双修分支。'],
  'dex.ui_strat_charge_nature': ['主技能機率提升 (慎重 / 自大 / 溫和 / 浮躁，慎重降食材最優)', 'Main Skill UP (Careful / Sassy / Calm / Gentle)', '主技能几率提升 (慎重 / 自大 / 温和 / 浮躁，慎重降食材最优)'],
  'dex.ui_strat_tactical_title': ['高頻純戰術技能輔助定位', 'Pure Tactical Skill Specialist', '高频纯战术技能辅助定位'],
  'dex.ui_strat_tactical_desc': ['極度依賴高頻主技能發動，需避免背包過快塞滿（嚴格忌諱樹果S），優先追求技能機率與持有上限。', 'Relies on maximum skill activation frequency; strictly avoids Berry Finding S to prevent early bag overflow from blocking procs.', '极度依赖高频主技能发动，需避免背包过快塞满（严格忌讳树果S），优先追求技能几率与持有上限。'],
  'dex.ui_strat_tactical_nature': ['主技能機率提升 (自大 / 慎重 / 溫和 / 浮躁)', 'Main Skill UP (Sassy / Calm / Careful / Gentle)', '主技能几率提升 (自大 / 慎重 / 温和 / 浮躁)'],
  'dex.ui_strat_core_skill': ['核心神技', 'Core Skill', '核心神技'],
  'dex.ui_strat_recommended': ['推薦副技', 'Recommended', '推荐副技'],
  'dex.ui_strat_best_nature': ['契合性格', 'Best Nature', '契合性格'],

  // Main Skill Yield Calculator
  'dex.ui_main_skill_default': ['主技能', 'Main Skill', '主技能'],
  'dex.ui_sy_bulk_up_lbl': ['健美', 'Bulk Up'],
  'dex.ui_sy_bulk_up_val': ['+{ing} 顆食材 & +{tasty}% 大成功率', '+{ing} ings & +{tasty}% Tasty', '+{ing} 颗食材 & +{tasty}% 大成功率'],
  'dex.ui_sy_bulk_up_sgl': ['單次: {ing} 顆食材, +{tasty}% 大成功率', 'single: {ing} ings, +{tasty}% Tasty', '单次: {ing} 颗食材, +{tasty}% 大成功率'],
  'dex.ui_sy_mystical_fire_lbl': ['魔法火焰', 'Mystical Fire'],
  'dex.ui_sy_mystical_fire_val': ['+{pot} 鍋子容量 & +{tasty}% 大成功率', '+{pot} Pot & +{tasty}% Tasty', '+{pot} 锅子容量 & +{tasty}% 大成功率'],
  'dex.ui_sy_mystical_fire_sgl': ['單次: +{pot} 容量, +{tasty}% 大成功率', 'single: +{pot} Pot, +{tasty}% Tasty', '单次: +{pot} 容量, +{tasty}% 大成功率'],
  'dex.ui_sy_plus_lbl': ['正電', 'Plus', '正电'],
  'dex.ui_sy_present_lbl': ['禮物', 'Present', '礼物'],
  'dex.ui_sy_magnet_s_lbl': ['食材獲取S', 'Magnet S', '食材获取S'],
  'dex.ui_sy_extra_ings_val': ['+{val} 顆額外食材', '+{val} extra ings', '+{val} 颗额外食材'],
  'dex.ui_sy_plus_sgl': ['單次基準 {val} 顆 (+同伴加成)', 'base {val} ings (+teammate bonus)', '单次基准 {val} 颗 (+同伴加成)'],
  'dex.ui_sy_present_sgl': ['單次基準 {val} 顆 (+機率糖果)', 'base {val} ings (+candy chance)', '单次基准 {val} 颗 (+几率糖果)'],
  'dex.ui_sy_ings_sgl': ['單次 {val} 顆', 'yield {val} ings', '单次 {val} 颗'],
  'dex.ui_sy_hyper_cutter_lbl': ['怪力鉗', 'Hyper Cutter', '怪力钳'],
  'dex.ui_sy_super_luck_lbl': ['超幸運', 'Super Luck', '超幸运'],
  'dex.ui_sy_draw_s_lbl': ['食材精選S', 'Draw S', '食材精选S'],
  'dex.ui_sy_selected_ings_val': ['+{val} 顆專屬食材', '+{val} selected ings', '+{val} 颗专属食材'],
  'dex.ui_sy_hyper_cutter_sgl': ['單次基準 {val} 顆 (暴擊2倍)', 'base {val} ings (crit 2x)', '单次基准 {val} 颗 (暴击2倍)'],
  'dex.ui_sy_super_luck_sgl': ['單次基準 {val} 顆 (暴擊碎片)', 'base {val} ings (crit Shards)', '单次基准 {val} 颗 (暴击碎片)'],
  'dex.ui_sy_psystrike_lbl': ['精神擊破', 'Psystrike', '精神击破'],
  'dex.ui_sy_psystrike_val': ['+{val} 點能量 + 樹果領域', '+{val} Strength + Berry Field', '+{val} 点能量 + 树果领域'],
  'dex.ui_sy_psystrike_sgl': ['單次 {val} 能量 + 領域', 'base {val} Str + Field', '单次 {val} 能量 + 领域'],
  'dex.ui_sy_bad_dreams_lbl': ['夢魘', 'Bad Dreams', '梦魇'],
  'dex.ui_sy_charge_m_lbl': ['能量填充M', 'Charge Str. M'],
  'dex.ui_sy_str_val': ['+{val} 點能量', '+{val} Strength', '+{val} 点能量'],
  'dex.ui_sy_str_sgl': ['單次 {val} 能量', 'base {val} Str', '单次 {val} 能量'],
  'dex.ui_sy_charge_s_rand_lbl': ['能量填充S（隨機）', 'Charge Str. S (Random)', '能量填充S（随机）'],
  'dex.ui_sy_charge_s_rand_val': ['+{val} 點能量 (均值)', '+{val} Strength (Avg)', '+{val} 点能量 (均值)'],
  'dex.ui_sy_charge_s_rand_sgl': ['單次均值 {val} 能量', 'avg {val} Str', '单次均值 {val} 能量'],
  'dex.ui_sy_stockpile_lbl': ['蓄力', 'Stockpile'],
  'dex.ui_sy_stockpile_val': ['+{val} 點基準能量', '+{val} Base Strength', '+{val} 点基准能量'],
  'dex.ui_sy_stockpile_sgl': ['單次蓄力 {val} 能量', 'base {val} Str', '单次蓄力 {val} 能量'],
  'dex.ui_sy_charge_s_lbl': ['能量填充S', 'Charge Str. S'],
  'dex.ui_sy_lunar_prayer_lbl': ['新月祈禱', 'Lunar Prayer', '新月祈祷'],
  'dex.ui_sy_lunar_prayer_val': ['+{val} 點全員活力 + 樹果', '+{val} Team Energy + Berries', '+{val} 点全员活力 + 树果'],
  'dex.ui_sy_lunar_prayer_sgl': ['單次 {val} 點 (+超能力樹果)', 'single {val} pts (+Psychic team berries)', '单次 {val} 点 (+超能力树果)'],
  'dex.ui_sy_berry_juice_lbl': ['樹果汁', 'Berry Juice', '树果汁'],
  'dex.ui_sy_team_ene_val': ['+{val} 點全員活力', '+{val} Team Energy', '+{val} 点全员活力'],
  'dex.ui_sy_berry_juice_sgl': ['單次全員 {val} 點 (+機率產樹果汁)', 'single {val} pts (+item chance)', '单次全员 {val} 点 (+几率产树果汁)'],
  'dex.ui_sy_e4e_s_lbl': ['活力全體療癒S', 'E4E S', '活力全体疗愈S'],
  'dex.ui_sy_heal_pts_sgl': ['單次 {val} 點', 'heal {val} pts', '单次 {val} 点'],
  'dex.ui_sy_moonlight_lbl': ['月光', 'Moonlight'],
  'dex.ui_sy_self_ene_val': ['+{val} 點自身活力', '+{val} Self Energy', '+{val} 点自身活力'],
  'dex.ui_sy_moonlight_sgl': ['單次自身 {val} 點 (大成功額外補隊友)', 'single {val} pts (+ally on Tasty)', '单次自身 {val} 点 (大成功额外补队友)'],
  'dex.ui_sy_charge_ene_s_lbl': ['活力充填S', 'Charge Energy S'],
  'dex.ui_sy_heal_pulse_lbl': ['治癒波動', 'Heal Pulse', '治愈波动'],
  'dex.ui_sy_heal_pulse_val': ['+{val} 點隊友活力 (2隻)', '+{val} Energy (2 Allies)', '+{val} 点队友活力 (2只)'],
  'dex.ui_sy_heal_pulse_sgl': ['單次: 各 {val} 點 (共2隻)', 'single: {val} pts to 2 allies', '单次: 各 {val} 点 (共2只)'],
  'dex.ui_sy_nuzzle_lbl': ['蹭蹭臉頰', 'Nuzzle', '蹭蹭脸颊'],
  'dex.ui_sy_ally_ene_val': ['+{val} 點隊友活力', '+{val} Ally Energy', '+{val} 点队友活力'],
  'dex.ui_sy_nuzzle_sgl': ['單次 {val} 點 (+機率追加發動)', 'single {val} pts (+bonus proc chance)', '单次 {val} 点 (+几率追加发动)'],
  'dex.ui_sy_cheer_s_lbl': ['活力療癒S', 'Energizing Cheer S', '活力疗愈S'],
  'dex.ui_sy_helper_boost_val': ['+{val} 次全員幫忙', '+{val} Team Helps', '+{val} 次全员帮忙'],
  'dex.ui_sy_helper_boost_sgl': ['單次最高 {val} 次', 'max {val} helps', '单次最高 {val} 次'],
  'dex.ui_sy_extra_helpful_lbl': ['幫手支援S', 'Extra Helpful S', '帮手支援S'],
  'dex.ui_sy_extra_helpful_val': ['+{val} 次隊友幫忙', '+{val} Ally Helps', '+{val} 次队友帮忙'],
  'dex.ui_sy_helps_sgl': ['單次 {val} 次', 'yield {val} helps', '单次 {val} 次'],
  'dex.ui_sy_disguise_lbl': ['畫皮', 'Disguise', '画皮'],
  'dex.ui_sy_draco_meteor_lbl': ['流星群', 'Draco Meteor'],
  'dex.ui_sy_berry_burst_lbl': ['樹果遽增', 'Berry Burst', '树果遽增'],
  'dex.ui_sy_extra_berries_val': ['+{val} 顆額外樹果', '+{val} Extra Berries', '+{val} 颗额外树果'],
  'dex.ui_sy_approx_berries_sgl': ['單次約 {val} 顆', 'approx {val} berries', '单次约 {val} 颗'],
  'dex.ui_sy_aura_sphere_lbl': ['波導彈', 'Aura Sphere', '波导弹'],
  'dex.ui_sy_aura_sphere_val': ['+{shards} 碎片 & +{str} 能量', '+{shards} shards & +{str} Str'],
  'dex.ui_sy_aura_sphere_sgl': ['單次: {shards} 碎片, +{str} 能量', 'single: {shards} shards, +{str} Str', '单次: {shards} 碎片, +{str} 能量'],
  'dex.ui_sy_shards_rand_lbl': ['夢之碎片獲取S（隨機）', 'Dream Shards (Random)', '梦之碎片获取S（随机）'],
  'dex.ui_sy_shards_rand_val': ['+{val} 個夢之碎片 (均值)', '+{val} Shards (Avg)', '+{val} 个梦之碎片 (均值)'],
  'dex.ui_sy_shards_rand_sgl': ['單次均值 {val}', 'avg {val}', '单次均值 {val}'],
  'dex.ui_sy_shards_s_lbl': ['夢之碎片獲取S', 'Dream Shards S', '梦之碎片获取S'],
  'dex.ui_sy_shards_s_val': ['+{val} 個夢之碎片', '+{val} Dream Shards', '+{val} 个梦之碎片'],
  'dex.ui_sy_shards_s_sgl': ['單次 {val} 碎片', 'yield {val} shards', '单次 {val} 碎片'],
  'dex.ui_sy_minus_lbl': ['負電', 'Minus', '负电'],
  'dex.ui_sy_pot_val': ['+{val} 鍋子容量', '+{val} Pot Space', '+{val} 锅子容量'],
  'dex.ui_sy_minus_sgl': ['單次 +{val} 容量 (+同伴回復)', 'single +{val} cap (+energy heal)', '单次 +{val} 容量 (+同伴回复)'],
  'dex.ui_sy_cook_power_lbl': ['料理強化S', 'Cooking Power Up S', '料理强化S'],
  'dex.ui_sy_pot_sgl': ['單次 +{val} 容量', 'boost +{val} capacity', '单次 +{val} 容量'],
  'dex.ui_sy_tasty_chance_lbl': ['料理成功S', 'Tasty Chance S'],
  'dex.ui_sy_tasty_chance_val': ['+{val}% 大成功機率', '+{val}% Tasty Chance', '+{val}% 大成功几率'],
  'dex.ui_sy_tasty_chance_sgl': ['單次 +{val}%', 'boost +{val}%', '单次 +{val}%'],
  'dex.ui_sy_transform_lbl': ['變身', 'Transform', '变身'],
  'dex.ui_sy_mimic_lbl': ['模仿', 'Mimic'],
  'dex.ui_sy_all_rounder_lbl': ['十項全能', 'All-Rounder', '十项全能'],
  'dex.ui_sy_metronome_lbl': ['揮指', 'Metronome', '挥指'],
  'dex.ui_sy_metronome_val': ['隨機/複製發動各類主技能', 'Random / Mimic Skill Effect', '随机/复制发动各类主技能'],
  'dex.ui_sy_metronome_sgl': ['隨機觸發', 'variable', '随机触发'],
  'dex.ui_sy_generic_val': ['單日約 {val} 次發動', '~{val} triggers / day', '单日约 {val} 次发动'],
  'dex.ui_sy_generic_sgl': ['主技能發動', 'skill proc', '主技能发动']
});
  registerResources({
    'wiki.ui_locale_tag': ['tw', 'en', 'cn'],
    'wiki.ui_close': ['關閉', 'Close', '关闭'],
    'wiki.ui_all': ['全部', 'All', '全部'],
    'wiki.ui_clear': ['清空', 'Clear', '清空'],
    'wiki.ui_clear_btn': ['清除', 'Clear', '清除'],
    'wiki.ui_reset': ['重設', 'Reset', '重设'],
    'wiki.ui_per_day': ['顆/天', '/day', '颗/天'],
    'wiki.ui_space_per_day': [' 顆/天', ' /day', ' 颗/天'],
    'wiki.ui_energy_label': ['能量', 'Energy', '能量'],
    'wiki.ui_strength_unit': ['能量', 'Strength', '能量'],
    'wiki.ui_helps_unit': ['次幫忙', 'Helps', '次帮忙'],
    'wiki.ui_pkm_col': ['寶可夢', 'Pokemon', '宝可梦'],
    'wiki.ui_pkm_proper': ['寶可夢', 'Pokémon', '宝可梦'],

    // Sleep Styles & Rank Badges
    'wiki.ui_rank_unavailable': ['未出現', 'Unavailable', '未出现'],
    'wiki.ui_rank_basic': ['普通 (Basic) {num}', 'Basic {num}', '普通 (Basic) {num}'],
    'wiki.ui_rank_great': ['超級 (Great) {num}', 'Great {num}', '超级 (Great) {num}'],
    'wiki.ui_rank_ultra': ['高級 (Ultra) {num}', 'Ultra {num}', '高级 (Ultra) {num}'],
    'wiki.ui_rank_master': ['大師 (Master) {num}', 'Master {num}', '大师 (Master) {num}'],
    'wiki.ui_sleep_shards_lbl': ['夢之碎片: ', 'Dream Shards: ', '梦之碎片: '],
    'wiki.ui_sleep_exp_lbl': ['研究EXP: ', 'Research EXP: ', '研究EXP: '],
    'wiki.ui_sleep_candy_lbl': ['糖果數量: ', 'Candy: ', '糖果数量: '],

    // Ratings & Layout Init
    'wiki.ui_layout_error': ['數據百科佈局渲染異常', 'Wiki layout rendering error', '数据百科布局渲染异常'],
    'wiki.ui_unreleased': ['未開放', 'Unreleased', '未开放'],
    'wiki.ui_rating_subskill_priority': ['副技能推薦梯度', 'Sub-Skill Priority', '副技能推荐梯度'],
    'wiki.ui_rating_nature_priority': ['性格推薦梯度', 'Nature Priority', '性格推荐梯度'],

    // Values Board & Skills Rendering
    'wiki.ui_berry_power': ['樹果能量庫', 'Berry Power', '树果能量库'],
    'wiki.ui_level_colon': ['等級：', 'Level:', '等级：'],
    'wiki.ui_island_bonus_colon': ['島嶼加成：', 'Island Bonus:', '岛屿加成：'],
    'wiki.ui_island_bonus_inline': [' +{bonus}%島嶼', ' +{bonus}% Island', ' +{bonus}%岛屿'],
    'wiki.ui_base_label': ['基礎', 'Base', '基础'],
    'wiki.ui_fav_2x': ['順果 2x', 'Fav 2x', '顺果 2x'],
    'wiki.ui_base_energy_1x': ['基礎能量 (1x)', 'Base Energy (1x)', '基础能量 (1x)'],
    'wiki.ui_fav_energy_2x': ['順果 2x 能量', 'Favorite Berry (2x)', '顺果 2x 能量'],
    'wiki.ui_ing_base_values': ['食材基礎庫', 'Ingredient Base Values', '食材基础库'],
    'wiki.ui_base_energy': ['基礎能量', 'Base Energy', '基础能量'],
    'wiki.ui_max_daily_prefix': ['最高日產 ~ ', 'Max Daily ~ ', '最高日产 ~ '],
    'wiki.ui_no_match': ['無符合', 'No Match', '无符合'],
    'wiki.ui_no_matching_pkm': ['無符合篩選條件之寶可夢', 'No matching Pokémon', '无符合筛选条件之宝可梦'],
    'wiki.ui_cat_energy': ['能量系', 'Strength', '能量系'],
    'wiki.ui_cat_energy_heal': ['活力系', 'Energy Heal', '活力系'],
    'wiki.ui_cat_ingredient': ['食材與料理', 'Ingredients', '食材与料理'],
    'wiki.ui_cat_special': ['神獸與特殊專屬', 'Special/Legend', '神兽与特殊专属'],
    'wiki.ui_cat_shards': ['夢之碎片', 'Dream Shards', '梦之碎片'],
    'wiki.ui_type_paren': ['（屬性）', '(Type)', '（属性）'],
    'wiki.ui_unit_strength': [' 能量', ' Strength', ' 能量'],
    'wiki.ui_unit_ingredients': [' 個食材', ' Ingredients', ' 个食材'],
    'wiki.ui_unit_helps': [' 次幫忙', ' Helps', ' 次帮忙'],
    'wiki.ui_unit_energy': [' 點活力', ' Energy', ' 点活力'],
    'wiki.ui_unit_points': [' 點', ' Energy', ' 点'],
    'wiki.ui_stack_count_label': ['蓄力次數切換：', 'Stack Count:', '蓄力次数切换：'],
    'wiki.ui_times_suffix': ['次', 'x', '次'],
    'wiki.ui_toggle_stack_matrix': ['展開 / 收合完整 0~10 次蓄力數值表', 'Toggle 0~10 Stack Value Matrix', '展开 / 收合完整 0~10 次蓄力数值表'],
    'wiki.ui_stacks_th': ['蓄力', 'Stacks', '蓄力'],
    'wiki.ui_same_type_label': ['同屬性種類數：', 'Same-type Species:', '同属性种类数：'],
    'wiki.ui_types_unit': ['種類', 'Types', '种类'],
    'wiki.ui_toggle_boost_matrix': ['展開 / 收合完整 0~5 種類對照表', 'Toggle 0~5 Types Comparison Table', '展开 / 收合完整 0~5 种类对照表'],
    'wiki.ui_same_type_th': ['同屬種類', 'Same-Type', '同属种类'],
    'wiki.ui_helps_short': ['次', 'Helps', '次'],
    'wiki.ui_moonlight_fmt': ['自{self}+他{team}{unit}', 'Self {self}+Ally {team}{unit}', '自{self}+他{team}{unit}'],
    'wiki.ui_lunar_fmt': ['全隊{val}點+{formula}', 'All {val}+{formula}', '全队{val}点+{formula}'],
    'wiki.ui_toggle_lunar_table': ['展開 / 收合 1~5 種類隊友樹果表', 'Toggle 1~5 Species Berry Table', '展开 / 收合 1~5 种类队友树果表'],
    'wiki.ui_species_th': ['種類', 'Species', '种类'],
    'wiki.ui_toggle_ing_draw': ['展開 / 收合 各寶可夢「專屬食材池」對照表', 'Toggle Candidate Ingredient Pools per Pokémon', '展开 / 收合 各宝可梦「专属食材池」对照表'],
    'wiki.ui_skill_variant_th': ['主技能型態', 'Skill Variant', '主技能型态'],
    'wiki.ui_candidate_ings_th': ['專屬食材候選池 (3~4種)', 'Candidate Ingredients (3~4)', '专属食材候选池 (3~4种)'],
    'wiki.ui_max_lv_prefix': ['上限 Lv.', 'Max Lv.', '上限 Lv.'],

    // Calculators & Ingredient Ranking Modal
    'wiki.ui_key_dish': ['核心大菜', 'Key Dish', '核心大菜'],
    'wiki.ui_ladder_modal_empty': ['當前篩選條件下查無符合之寶可夢。', 'No Pokémon matched current ladder filter conditions.', '当前筛选条件下查无符合之宝可梦。'],
    'wiki.ui_ing_split_title': ['食材掉落: {drop} + 技能獲取: {skill}', 'Drop: {drop} + Skill: {skill}', '食材掉落: {drop} + 技能获取: {skill}'],
    'wiki.ui_key_dish_colon': ['核心大菜：', 'Key Dish:', '核心大菜：'],
    'wiki.ui_per_meal': ['顆/餐', '/meal', '颗/餐'],
    'wiki.ui_ideal_energy': ['滿活力 (0.45x)', 'Ideal Energy (0.45x)', '满活力 (0.45x)'],
    'wiki.ui_pkm_count_suffix': ['隻寶可夢', 'Pokémon', '只宝可梦'],
    'wiki.ui_mult_x': [' 倍', 'x', ' 倍'],
    'wiki.ui_grade_a_good': ['A (良好)', 'A (Good)', 'A (良好)'],
    'wiki.ui_grade_sss': ['SSS (頂級發動極限)', 'SSS (God Tier Max)', 'SSS (顶级发动极限)'],
    'wiki.ui_grade_ss': ['SS (優秀極限)', 'SS (Excellent Max)', 'SS (优秀极限)'],
    'wiki.ui_grade_s': ['S (雙副技極高)', 'S (Dual Sub-Skills Very High)', 'S (双副技极高)'],
    'wiki.ui_grade_a': ['A (單STM無性格)', 'A (Single STM Neutral Nature)', 'A (单STM无性格)'],
    'wiki.ui_grade_b': ['B (微幅加成)', 'B (Moderate Boost)', 'B (微幅加成)'],
    'wiki.ui_grade_c': ['C (基準線附近)', 'C (Baseline)', 'C (基准线附近)'],
    'wiki.ui_grade_d': ['D (受性格下修影響)', 'D (Impacted by Nature Down)', 'D (受性格下修影响)'],
    'wiki.ui_grade_e': ['E (嚴重受阻)', 'E (Severely Hindered)', 'E (严重受阻)'],
    'wiki.ui_sleep_0_days': ['0 天', '0 Days', '0 天'],
    'wiki.ui_sleep_reached': ['已達目標等級, 無需額外 EXP', 'Target Level Already Reached', '已达目标等级, 无需额外 EXP'],
    'wiki.ui_sleep_0_candies': ['無需額外糖果', '0 Candies Needed', '无需额外糖果'],
    'wiki.ui_space_days': [' 天', ' Days', ' 天'],
    'wiki.ui_sleep_approx_exp': ['約需 {exp} EXP', 'Approx. {exp} EXP', '约需 {exp} EXP'],
    'wiki.ui_sleep_approx_candies': ['約需 {candies} 顆糖果 (每顆 {per} EXP)', 'Approx. {candies} Candies ({per} EXP/ea)', '约需 {candies} 颗糖果 (每颗 {per} EXP)'],

    // Islands & Camps
    'wiki.ui_island_fav_berries': ['喜好樹果:', 'Favored:', '喜好树果:'],
    'wiki.ui_island_ex_berry_random': ['1種主樹果 + 2種副樹果 (每週隨機)', '1 Primary + 2 Random (Weekly)', '1种主树果 + 2种副树果 (每周随机)'],
    'wiki.ui_island_ex_berry_choice': ['3選1主果 + 2隨機', '1 of 3 Primary + 2 Random', '3选1主果 + 2随机'],
    'wiki.ui_sleep_collected_title': ['已收集 (點擊標記為未收集)', 'Collected (Click to mark uncollected)', '已收集 (点击标记为未收集)'],
    'wiki.ui_sleep_uncollected_title': ['未收集 (點擊標記為已收集)', 'Uncollected (Click to mark collected)', '未收集 (点击标记为已收集)'],
    'wiki.ui_pkm_count_unit': ['隻', 'Pokemon', '只'],
    'wiki.ui_sleep_dozing': ['淺淺入夢', 'Dozing', '浅浅入梦'],
    'wiki.ui_sleep_snoozing': ['安然入睡', 'Snoozing', '安然入睡'],
    'wiki.ui_sleep_slumbering': ['深深入眠', 'Slumbering', '深深入眠'],
    'wiki.ui_island_leg_empty': ['目前選取條件下無棲息之神獸寶可夢', 'No legendary Pokémon found for current selection', '目前选取条件下无栖息之神兽宝可梦'],
    'wiki.ui_island_empty': ['目前無符合條件之寶可夢', 'No Pokémon found', '目前无符合条件之宝可梦'],
    'wiki.ui_sort_desc': ['降冪', 'Descending', '降幂'],
    'wiki.ui_sort_asc': ['升冪', 'Ascending', '升幂'],
    'wiki.ui_island_ex_pass': ['需消耗 EX券 1張', 'Requires 1 EX Pass', '需消耗 EX券 1张'],
    'wiki.ui_island_ex_indep': ['獨立 EX 營地加成', 'Independent EX Bonus', '独立 EX 营地加成'],
    'wiki.ui_island_ex_mode': ['EX 專家模式', 'EX Expert Mode', 'EX 专家模式'],
    'wiki.ui_island_rank_energy': ['評級所需能量', 'Rank Energy', '评级所需能量'],
    'wiki.ui_island_rank_col': ['評級', 'Rank', '评级'],
    'wiki.ui_island_energy_col': ['所需能量', 'Energy', '所需能量'],
    'wiki.ui_island_spawn_thresholds': ['出現數門檻', 'Spawn Thresholds', '出现数门槛'],
    'wiki.ui_island_spawns_col': ['出現數', 'Spawns', '出现数'],
    'wiki.ui_island_min_power': ['最低門檻', 'Min Power', '最低门槛'],
    'wiki.ui_island_100pt_rank': ['分數100分', '100pt Rank', '分数100分'],
    'wiki.ui_island_habitats_title': ['棲息寶可夢與各星級睡姿解鎖門檻', 'Habitats & Sleep Styles', '栖息宝可梦与各星级睡姿解锁门槛'],
    'wiki.ui_island_leg_title': ['僅展示神獸寶可夢', 'Show Legendary Pokémon Only', '仅展示神兽宝可梦'],
    'wiki.ui_island_leg_label': ['神獸寶可夢', 'Legendary', '神兽宝可梦'],
    'wiki.ui_island_uncol_title': ['僅顯示尚有未收集睡姿之寶可夢', 'Show Pokémon with Uncollected Sleep Styles Only', '仅显示尚有未收集睡姿之宝可梦'],
    'wiki.ui_island_uncol_label': ['僅未收集', 'Uncollected Only', '仅未收集'],
    'wiki.ui_island_collected_lbl': ['睡姿收集進度:', 'Collected Styles:', '睡姿收集进度:'],
    'wiki.ui_island_rec_done': ['本島嶼睡姿已 100% 收集完成', 'Rec. Sleep: Any (100% Done)', '本岛屿睡姿已 100% 收集完成'],
    'wiki.ui_island_rec_left': ['今晚推薦睡眠類型: {recLabel} (尚有 {count} 種未收集)', 'Rec. Sleep: {recLabel} ({count} left)', '今晚推荐睡眠类型: {recLabel} (尚有 {count} 种未收集)'],
    'wiki.ui_island_rec_title': ['點擊篩選推薦睡眠類型', 'Click to filter by recommended sleep type', '点击筛选推荐睡眠类型'],
    'wiki.ui_island_sort_pkm_title': ['點選依寶可夢編號排序 (降冪 -> 升冪 -> 回復預設)', 'Sort by Pokemon Dex No. (Desc -> Asc -> Default)', '点选依宝可梦编号排序 (降幂 -> 升幂 -> 回复预设)'],
    'wiki.ui_island_sort_star_title': ['點選依 {star} 星睡姿門檻排序 (降冪 -> 升冪 -> 回復預設)', 'Sort by {star}-Star Unlock Rank (Desc -> Asc -> Default)', '点选依 {star} 星睡姿门槛排序 (降幂 -> 升幂 -> 回复预设)'],

    // Items Encyclopedia
    'wiki.ui_item_cat_all': ['全部道具', 'All Items', '全部道具'],
    'wiki.ui_item_cat_evolution': ['進化道具', 'Evolution', '进化道具'],
    'wiki.ui_item_cat_training': ['培育與種子', 'Training & Seeds', '培育与种子'],
    'wiki.ui_item_cat_biscuit': ['捕捉沙布蕾', 'Biscuits', '捕捉沙布蕾'],
    'wiki.ui_item_cat_supply': ['探索與補給', 'Supplies', '探索与补给'],
    'wiki.ui_item_cat_default': ['道具', 'Item', '道具'],
    'wiki.ui_unit_pt': ['格', 'pt', '格'],
    'wiki.ui_lbl_friendship': ['友好度', 'Friendship', '友好度'],
    'wiki.ui_lbl_max_catch': ['友好度滿格', 'Max Catch', '友好度满格'],
    'wiki.ui_lbl_main_skill': ['主技能提升', 'Main Skill', '主技能提升'],
    'wiki.ui_unit_tier': ['階', 'Tier', '阶'],
    'wiki.ui_lbl_sub_skill': ['副技能升級', 'Sub Skill', '副技能升级'],
    'wiki.ui_lbl_neutral_nature': ['性格中性化', 'Neutral Nature', '性格中性化'],
    'wiki.ui_unit_candies': ['顆', 'candies', '颗'],
    'wiki.ui_lbl_uni_candy': ['萬能糖果', 'Universal Candy', '万能糖果'],
    'wiki.ui_unit_cluster': ['塊', 'Cluster', '块'],
    'wiki.ui_lbl_dream_shards': ['夢之碎片', 'Dream Shards', '梦之碎片'],
    'wiki.ui_unit_energy_lbl': ['活力', 'Energy', '活力'],
    'wiki.ui_lbl_energy_restore': ['活力恢復', 'Energy Restore', '活力恢复'],
    'wiki.ui_lbl_help_yield': ['幫手即時產出', 'Help Yield', '帮手即时产出'],
    'wiki.ui_lbl_pot_speed': ['鍋容量與幫手速度', 'Pot & Help Speed', '锅容量与帮手速度'],
    'wiki.ui_unit_ings': ['個', 'Ings', '个'],
    'wiki.ui_lbl_random_ings': ['隨機食材', 'Random Ings', '随机食材'],
    'wiki.ui_val_move': ['轉移', 'MOVE', '转移'],
    'wiki.ui_lbl_relocate': ['重新選點', 'Relocate Camp', '重新选点'],
    'wiki.ui_items_search_ph': ['搜尋道具名稱、效果或對應寶可夢...', 'Search items, effects, or Pokemon...', '搜索道具名称、效果或对应宝可梦...'],
    'wiki.ui_items_empty': ['未找到符合條件的道具。', 'No matching items found.', '未找到符合条件的道具。'],
    'wiki.ui_item_monthly_limit': ['每月 {n} 個', '{n}/month', '每月 {n} 个'],
    'wiki.ui_item_prem_only': ['僅限高級交換所', 'Premium Only', '仅限高级交换所'],
    'wiki.ui_item_not_sold': ['非交換所販售', 'Not Sold', '非交换所贩售'],
    'wiki.ui_item_none': ['無', 'None', '无'],
    'wiki.ui_item_reg_exchange': ['一般睡眠點數', 'Regular Exchange', '一般睡眠点数'],
    'wiki.ui_item_prem_exchange': ['高級睡眠點數', 'Premium Exchange', '高级睡眠点数'],
    'wiki.ui_item_diamond_shop': ['鑽石商店', 'Diamond Shop', '钻石商店'],
    'wiki.ui_item_diamonds_unit': ['鑽石', 'Diamonds', '钻石'],
    'wiki.ui_item_direct_buy': ['直接購買', 'Direct Purchase', '直接购买'],
    'wiki.ui_item_no_channels': ['暫無常規獲取紀錄', 'No standard channels recorded', '暂无常规获取记录'],
    'wiki.ui_item_evo_pkm': ['對應可進化寶可夢', 'Evolvable Pokémon', '对应可进化宝可梦'],
    'wiki.ui_item_assoc_pkm': ['對應寶可夢', 'Associated Pokémon', '对应宝可梦'],
    'wiki.ui_item_pkm_empty': ['目前圖鑑中尚無需要此道具的寶可夢。', 'Currently no Pokémon in the Pokédex requires this item.', '当前图鉴中暂无需要此道具的宝可梦。'],
    'wiki.ui_item_view_pkm': ['查看 {name} 圖鑑評測', 'View {name} in Pokédex', '查看 {name} 图鉴评测'],

    // Wiki Main Layout & Subtabs
    'wiki.ui_highlight_recipe': ['選取料理高亮食材', 'Highlight by Top Recipe', '选取料理高亮食材'],
    'wiki.ui_highlight_recipe_modal': ['選取料理高亮食材', 'Highlight Ingredients by Recipe', '选取料理高亮食材'],
    'wiki.ui_multi_select': ['多選', 'Multi', '多选'],
    'wiki.ui_highlight_recipe_sub': ['各前10高分料理，標記所需食材', 'Top 10 High Score Recipes, Mark Ingredients', '各前10高分料理，标记所需食材'],
    'wiki.ui_clear_selection': ['清除選取', 'Clear Selection', '清除选取'],
    'wiki.ui_open_ladder_filter': ['展開天梯篩選器', 'Filter', '展开天梯筛选器'],
    'wiki.ui_filter_label': ['篩選器', 'Filter', '筛选器'],
    'wiki.ui_expand_ladder_sidebar': ['展開天梯篩選側邊欄', 'Expand Filter', '展开天梯筛选侧边栏'],
    'wiki.ui_filter_short': ['篩選', 'Filter', '筛选'],
    'wiki.ui_collapse_sidebar': ['收合側邊欄', 'Collapse Filter', '收合侧边栏'],
    'wiki.ui_ladder_baseline_title': ['基準：Lv.60 滿活力 (0.45x)', 'Baseline: Lv.60 Ideal Energy (0.45x)', '基准：Lv.60 满活力 (0.45x)'],
    'wiki.ui_reset_filters_title': ['重設所有條件', 'Reset Filters', '重设所有条件'],
    'wiki.ui_ladder_energy_help_title': ['天梯基準：Lv.60 滿活力', 'Baseline: Lv.60 Ideal Energy', '天梯基准：Lv.60 满活力'],
    'wiki.ui_ladder_energy_help_body': [
      '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算單日產能。<br>玫瑰紅光環與獎章標記代表 2000h 睡飽飽獎章 (幫速 -12% / -25%) 反超最終進化的特例寶可夢。',
      'Calculated at Lv.60 under ideal energy (≥80%, 0.45x interval) for daily yield.<br>Rose-highlighted nodes with the ribbon mark indicate pre-evolutions surpassing their final form via the 2000h Good-Night Ribbon (-12% / -25% help speed).',
      '以 Lv.60 满活力理想状态 (活力 ≥ 80%，间隔 0.45x) 试算单日产能。<br>玫瑰红光环与奖章标记代表 2000h 睡饱饱奖章 (帮速 -12% / -25%) 反超最终进化的特例宝可梦。'
    ],
    'wiki.ui_search_pkm': ['搜尋寶可夢', 'Search Pokémon', '搜索宝可梦'],
    'wiki.ui_search_pkm_ph': ['搜尋寶可夢名稱...', 'Search Pokémon...', '搜索宝可梦名称...'],
    'wiki.ui_track_sorting': ['天梯軌道排序', 'Track Sorting', '天梯轨道排序'],
    'wiki.ui_top15_title': ['預設開啟前15名排行', 'Show Top 15 Only', '默认开启前15名排行'],
    'wiki.ui_top15': ['前15名', 'Top 15', '前15名'],
    'wiki.ui_sort_energy_asc': ['能量：低到高', 'Energy: Asc', '能量：低到高'],
    'wiki.ui_sort_energy_desc': ['能量：高到低', 'Energy: Desc', '能量：高到低'],
    'wiki.ui_sort_yield_desc': ['產量：多到少', 'Yield: Desc', '产量：多到少'],
    'wiki.ui_sort_demand_desc': ['大菜需求：多到少', 'Demand: Desc', '大菜需求：多到少'],
    'wiki.ui_supply_tier': ['產量供餐梯隊', 'Supply Tier', '产量供餐梯队'],
    'wiki.ui_final_evo_title': [
      '僅顯示最終進化（含 2000h 睡飽飽獎章反超特例，稀有食材不足 2 種時自動補入未進化）',
      'Show Final Evolution Only (includes 2000h Good-Night Ribbon outperformers; rare ingredients <2 auto-include pre-evos)',
      '仅显示最终进化（含 2000h 睡饱饱奖章反超特例，稀有食材不足 2 种时自动补入未进化）'
    ],
    'wiki.ui_final_evo': ['最終進化', 'Final Evo', '最终进化'],
    'wiki.ui_top5': ['前五名', 'Top 5', '前五名'],
    'wiki.ui_meals_3': ['滿載 3 餐', '3 Meals', '满载 3 餐'],
    'wiki.ui_meals_2': ['充足 2 餐', '2 Meals', '充足 2 餐'],
    'wiki.ui_recipe_structure': ['食材組合型態', 'Recipe Structure', '食材组合型态'],
    'wiki.ui_recipe_aaa': ['純種 AAA', 'Pure AAA', '纯种 AAA'],
    'wiki.ui_recipe_abb': ['雙食材 ABB', 'Dual ABB', '双食材 ABB'],
    'wiki.ui_recipe_axx': ['混搭 AXX', 'Mix AXX', '混搭 AXX'],
    'wiki.ui_specialty_type': ['寶可夢專長', 'Specialty Type', '宝可梦专长'],
    'wiki.ui_ing_draw_tooltip': ['所有專長皆以 1.0 倍發動機率為基準\n請用技能機率M/S與技能機率▲模擬補正', 'All specialties use a 1.0x trigger baseline\nUse Skill Trigger M/S and Skill Chance ▲ to simulate boosts', '所有专长皆以 1.0 倍发动几率为基准\n请用技能几率M/S与技能几率▲模拟补正'],
    'wiki.ui_ing_draw': ['食材精選', 'Ingr. Draw', '食材精选'],
    'wiki.ui_skill_help': ['技能說明', 'Skill Help', '技能说明'],
    'wiki.ui_ing_draw_line1': ['所有專長皆以 1.0 倍發動機率為基準', 'All specialties use a 1.0x trigger baseline', '所有专长皆以 1.0 倍发动几率为基准'],
    'wiki.ui_ing_draw_line2': ['請用技能機率M/S與技能機率▲模擬補正', 'Use Skill Trigger M/S and Skill Chance ▲ to simulate boosts', '请用技能几率M/S与技能几率▲模拟补正'],
    'wiki.ui_spec_ing': ['食材型', 'Ingredient', '食材型'],
    'wiki.ui_spec_berry': ['樹果型', 'Berry', '树果型'],
    'wiki.ui_spec_skill': ['技能型', 'Skill', '技能型'],
    'wiki.ui_subskill_boost': ['副技能補正模擬', 'Sub-Skills', '副技能补正模拟'],
    'wiki.ui_sub_ing_m': ['食材機率M', 'Ing Finder M', '食材几率M'],
    'wiki.ui_sub_ing_s': ['食材機率S', 'Ing Finder S', '食材几率S'],
    'wiki.ui_sub_spd_m': ['幫忙速度M', 'Speed M', '帮忙速度M'],
    'wiki.ui_sub_spd_s': ['幫忙速度S', 'Speed S', '帮忙速度S'],
    'wiki.ui_sub_skl_m': ['技能機率M', 'Skill M', '技能几率M'],
    'wiki.ui_sub_skl_s': ['技能機率S', 'Skill S', '技能几率S'],
    'wiki.ui_nature_boost': ['性格補正模擬', 'Nature Boost', '性格补正模拟'],
    'wiki.ui_nat_ing': ['食材機率▲', 'Ing Rate ▲', '食材几率▲'],
    'wiki.ui_nat_spd': ['幫忙速度▲', 'Speed ▲', '帮忙速度▲'],
    'wiki.ui_nat_skl': ['技能機率▲', 'Skill ▲', '技能几率▲'],

    // Subtabs
    'wiki.ui_tab_skills_m': ['主技能', 'Skills', '主技能'],
    'wiki.ui_tab_skills': ['主技能數值庫', 'Main Skills', '主技能数值库'],
    'wiki.ui_tab_subskills_m': ['副技性格', 'Subskills', '副技性格'],
    'wiki.ui_tab_subskills': ['副技能與性格指南', 'Sub-Skills', '副技能与性格指南'],
    'wiki.ui_tab_ing_m': ['食材天梯', 'Ing. Ladder', '食材天梯'],
    'wiki.ui_tab_ing': ['食材產量天梯榜', 'Ing. Ladder', '食材产量天梯榜'],
    'wiki.ui_tab_skl_m': ['技能天梯', 'Skill Ladder', '技能天梯'],
    'wiki.ui_tab_skl': ['主技能天梯榜', 'Skill Ladder', '主技能天梯榜'],
    'wiki.ui_tab_values_m': ['能量速查', 'Values', '能量速查'],
    'wiki.ui_tab_values': ['樹果與食材能量', 'Berry & Ings', '树果与食材能量'],
    'wiki.ui_tab_ratings_m': ['培育指南', 'Guide', '培育指南'],
    'wiki.ui_tab_ratings': ['培育與評級指南', 'Guide', '培育与评级指南'],
    'wiki.ui_tab_islands_m': ['島嶼營地', 'Islands', '岛屿营地'],
    'wiki.ui_tab_islands': ['島嶼營地與EX模式', 'Camps & EX', '岛屿营地与EX模式'],
    'wiki.ui_tab_items': ['道具百科', 'Items', '道具百科'],

    // Skills Filter Bar
    'wiki.ui_skill_cat_label': ['技能類型：', 'Category:', '技能类型：'],
    'wiki.ui_all_skills': ['全部技能', 'All', '全部技能'],
    'wiki.ui_cat_energy_heal_btn': ['活力系', 'Recovery', '活力系'],
    'wiki.ui_cat_special_btn': ['神獸與特殊專屬', 'Special', '神兽与特殊专属'],
    'wiki.ui_cat_shards_btn': ['夢之碎片', 'Shards', '梦之碎片'],

    // Subskills & Speed & Ribbon & Nature Tables
    'wiki.ui_trigger_matrix_title': ['主技能發動機率矩陣', 'Trigger Chance Matrix', '主技能发动几率矩阵'],
    'wiki.ui_trigger_matrix_formula': ['<strong>公式</strong>: <code>(1 + 副技能提升%) × 性格倍率 = 最終發動總倍率</code>', '<strong>Formula</strong>: <code>(1 + Sub-Skill %) × Nature Multiplier = Final Multiplier</code>', '<strong>公式</strong>: <code>(1 + 副技能提升%) × 性格倍率 = 最终发动总倍率</code>'],
    'wiki.ui_subskills_col': ['副技能組合', 'Sub-Skills', '副技能组合'],
    'wiki.ui_nature_col': ['性格', 'Nature', '性格'],
    'wiki.ui_formula_mult_col': ['乘算計算式', 'Formula', '乘算计算式'],
    'wiki.ui_multiplier_col': ['總倍率', 'Multiplier', '总倍率'],
    'wiki.ui_trigger_tier_col': ['發動強度評級', 'Tier', '发动强度评级'],
    'wiki.ui_trigger_m_short': ['機率提升M', 'Trigger M', '几率提升M'],
    'wiki.ui_trigger_s_short': ['機率提升S', 'Trigger S', '几率提升S'],
    'wiki.ui_nature_up': ['▲ 上升', '▲ Up', '▲ 上升'],
    'wiki.ui_nature_down': ['▼ 下降', '▼ Down', '▼ 下降'],
    'wiki.ui_speed_guide_title': ['幫忙速度極限與計算機制指南', 'Helping Speed Limits & Calculation Mechanics Guide', '帮忙速度极限与计算机制指南'],
    'wiki.ui_speed_pt1_title': ['副技能上限35%:', 'Sub-Skills 35% Cap:', '副技能上限35%:'],
    'wiki.ui_speed_pt1_desc': ['副技能合計縮短上限為35%,溢出無效.', 'Combined reduction capped at 35%, excess is ignored.', '副技能合计缩短上限为35%,溢出无效.'],
    'wiki.ui_speed_pt2_title': ['性格獨立乘區:', 'Independent Nature:', '性格独立乘区:'],
    'wiki.ui_speed_pt2_desc': ['直接與副技能相乘,不受35%上限約束.', 'Multiplies after sub-skills, exempt from 35% cap.', '直接与副技能相乘,不受35%上限约束.'],
    'wiki.ui_speed_pt3_title': ['產能換算:', 'Output Conversion:', '产能换算:'],
    'wiki.ui_speed_pt3_desc': ['產能為時間倒數,間隔58.5%等同產能提升70.94%.', 'Output is inverse of time. 58.5% interval equals +70.94% output.', '产能为时间倒数,间隔58.5%等同产能提升70.94%.'],
    'wiki.ui_formula_col': ['計算式', 'Formula', '计算式'],
    'wiki.ui_interval_col': ['幫忙間隔', 'Interval Ratio', '帮忙间隔'],
    'wiki.ui_boost_col': ['產能提升', 'Output Boost', '产能提升'],
    'wiki.ui_speed_tier_col': ['強度評級', 'Tier', '强度评级'],
    'wiki.ui_ribbon_guide_title': ['睡飽飽獎章加成指南', 'Good-Night Ribbon Guide', '睡饱饱奖章加成指南'],
    'wiki.ui_ribbon_200h': ['+1 持有上限', '+1 Carry', '+1 持有上限'],
    'wiki.ui_ribbon_500h': ['+2 持有, 幫速 -5% / -11%', '+2 Carry, Speed -5% / -11%', '+2 持有, 帮速 -5% / -11%'],
    'wiki.ui_ribbon_1000h': ['+3 持有上限', '+3 Carry', '+3 持有上限'],
    'wiki.ui_ribbon_2000h': ['+2 持有, 幫速 -12% / -25%', '+2 Carry, Speed -12% / -25%', '+2 持有, 帮速 -12% / -25%'],
    'wiki.ui_ribbon_core_lbl': ['核心規則:', 'Core Rule:', '核心规则:'],
    'wiki.ui_ribbon_core_txt': ['僅未完全進化寶可夢享有幫速縮短(最高 -25%), 與性格/副技能獨立相乘, 不受 35% 上限限制.', 'Speed boost applies only to unevolved Pokemon (up to -25%), compounding independently with Nature & Subskills.', '仅未完全进化宝可梦享有帮速缩短(最高 -25%), 与性格/副技能独立相乘, 不受 35% 上限限制.'],
    'wiki.ui_ribbon_case_lbl': ['經典案例:', 'Classic Case:', '经典案例:'],
    'wiki.ui_ribbon_case_txt': ['吉利蛋 vs 幸福蛋: 吉利蛋(能再進化 1 次)滿 2000h 幫速縮短 12% 至 <strong>2904 秒</strong>, 反超幸福蛋(3100 秒).', 'Chansey vs Blissey: Chansey (1 evo left, base 3,300s) reaches <strong>2,904s</strong> (-12%) at 2,000h, surpassing Blissey (3,100s).', '吉利蛋 vs 幸福蛋: 吉利蛋(能再进化 1 次)满 2000h 帮速缩短 12% 至 <strong>2904 秒</strong>, 反超幸福蛋(3100 秒).'],
    'wiki.ui_subskills_overview': ['副技能階級與數值總覽', 'Sub-Skills Overview', '副技能阶级与数值总览'],
    'wiki.ui_skills_col': ['技能標籤', 'Skills', '技能标签'],
    'wiki.ui_effect_col': ['詳細效果說明', 'Effect', '详细效果说明'],
    'wiki.ui_nature_modifiers': ['性格五維屬性倍率表', 'Nature Modifiers', '性格五维属性倍率表'],
    'wiki.ui_stat_col': ['屬性項目', 'Stat', '属性项目'],
    'wiki.ui_nat_up_col': ['▲ 性格', '▲ Up', '▲ 性格'],
    'wiki.ui_nat_down_col': ['▼ 性格', '▼ Down', '▼ 性格'],

    // Ratings & Sleep EXP Calc
    'wiki.ui_growth_title': ['新手與進階養成核心週期指引', 'Growth & Investment Guide', '新手与进阶养成核心周期指引'],
    'wiki.ui_growth_sub': ['掌握前期突破門檻,活力常駐加成與種子珍稀資源的養成核心思維.', 'Key milestones, energy management, and seed mechanics for early to late-game development.', '掌握前期突破门槛,活力常驻加成与种子珍稀资源的养成核心思维.'],
    'wiki.ui_early_badge': ['前期目標', 'Early Goal', '前期目标'],
    'wiki.ui_early_title': ['優先放置在 <span class="text-accent font-bold">Lv.30</span>', 'Prioritize <span class="text-accent font-bold">Lv.30</span>', '优先放置在 <span class="text-accent font-bold">Lv.30</span>'],
    'wiki.ui_early_desc': ['先看性格與 <span class="text-success font-bold">Lv.10</span> &amp; <span class="text-success font-bold">Lv.25</span> 副技能,無課/微課約養成 <span class="text-warning font-bold">2~4個月</span>即可解鎖<span class="text-accent font-bold">第2種食材</span>,成為中流砥柱.', 'Focus on nature and <span class="text-success font-bold">Lv.10</span> &amp; <span class="text-success font-bold">Lv.25</span> sub-skills. Takes <span class="text-warning font-bold">~2-4 months</span> for free/light players to unlock <span class="text-accent font-bold">2nd ingredient slot</span>, becoming core pillars.', '先看性格与 <span class="text-success font-bold">Lv.10</span> &amp; <span class="text-success font-bold">Lv.25</span> 副技能,无课/微课约养成 <span class="text-warning font-bold">2~4个月</span>即可解锁<span class="text-accent font-bold">第2种食材</span>,成为中流砥柱.'],
    'wiki.ui_late_badge': ['後期投資', 'Late Game', '后期投资'],
    'wiki.ui_late_title': ['慎選投入 <span class="text-accent font-bold">Lv.50~60</span>', 'Carefully Invest in <span class="text-accent font-bold">Lv.50~60</span>', '慎选投入 <span class="text-accent font-bold">Lv.50~60</span>'],
    'wiki.ui_late_desc': ['確認副技能與性格皆達畢業級再投入大量糖果與<span class="text-warning font-bold">金種子</span>(約需 <span class="text-warning font-bold">5~10個月</span>養成時間).', 'Ensure sub-skills and nature reach graduation tier before heavily investing candies and <span class="text-warning font-bold">Main Skill Seeds</span> (<span class="text-warning font-bold">~5-10 months</span>).', '确认副技能与性格皆达毕业级再投入大量糖果与<span class="text-warning font-bold">金种子</span>(约需 <span class="text-warning font-bold">5~10个月</span>养成时间).'],
    'wiki.ui_energy_badge': ['活力核心', 'Energy Core', '活力核心'],
    'wiki.ui_energy_title': ['優先養成一隻主力補師', 'Raise One Dedicated Healer First', '优先养成一只主力补师'],
    'wiki.ui_energy_desc': ['全體活力維持在 <span class="text-success font-bold">80%以上</span>可享受 <span class="text-accent font-bold">約2.22倍 (間隔 0.45x)</span> 幫忙速度!建議先練:<span class="text-warning font-bold">胖可丁</span>,<span class="text-warning font-bold">仙子伊布</span>,<span class="text-warning font-bold">沙奈朵</span>,<span class="text-warning font-bold">巴布土撥</span>或<span class="text-warning font-bold">土台龜</span>.', 'Maintaining team energy <span class="text-success font-bold">&gt; 80%</span> grants <span class="text-accent font-bold">~2.22x speed (interval 0.45x)</span>! Recommended healers: <span class="text-warning font-bold">Wigglytuff</span>, <span class="text-warning font-bold">Sylveon</span>, <span class="text-warning font-bold">Gardevoir</span>, <span class="text-warning font-bold">Pawmot</span>, or <span class="text-warning font-bold">Torterra</span>.', '全体活力维持在 <span class="text-success font-bold">80%以上</span>可享受 <span class="text-accent font-bold">约2.22倍 (间隔 0.45x)</span> 帮忙速度!建议先练:<span class="text-warning font-bold">胖可丁</span>,<span class="text-warning font-bold">仙子伊布</span>,<span class="text-warning font-bold">沙奈朵</span>,<span class="text-warning font-bold">巴布土拨</span>或<span class="text-warning font-bold">土台龟</span>.'],
    'wiki.ui_seeds_badge': ['種子機制', 'Seed Rules', '种子机制'],
    'wiki.ui_seeds_title': ['主技能與副技能種子規則', 'Main &amp; Sub Skill Seed Rules', '主技能与副技能种子规则'],
    'wiki.ui_seeds_desc': ['每次進化<span class="text-success font-bold">主技能+1</span>.副技能不能同時存在相同名稱技能(如已有S與M,則S無法再升階為M).', 'Each evolution grants <span class="text-success font-bold">Main Skill Lv.+1</span>. Duplicate sub-skills cannot coexist (if S and M already exist, S cannot upgrade to M).', '每次进化<span class="text-success font-bold">主技能+1</span>.副技能不能同时存在相同名称技能(如已有S与M,则S无法再升阶为M).'],
    'wiki.ui_grad_title': ['三大專長畢業評級指南', 'Graduation Tier Guide', '三大专长毕业评级指南'],
    'wiki.ui_grad_sub': ['樹果,食材,技能三大專長的頂級副技能與黃金性格搭配方向.', 'Optimal sub-skill and nature combinations for Berry, Ingredient, and Skill specialists.', '树果,食材,技能三大专长的顶级副技能与黄金性格搭配方向.'],
    'wiki.ui_sleep_calc_title': ['寶可夢睡眠升級天數計算器', 'Sleep EXP Calculator', '宝可梦睡眠升级天数计算器'],
    'wiki.ui_sleep_calc_sub': ['依據每日睡滿100分(100 EXP基礎),計算從目前等級升至目標等級所需睡眠天數與經驗值.', 'Based on 100 daily sleep score (100 base EXP), calculates required sleep days and EXP from current to target level.', '依据每日睡满100分(100 EXP基础),计算从目前等级升至目标等级所需睡眠天数与经验值.'],
    'wiki.ui_cur_lv_lbl': ['目前等級:', 'Current:', '目前等级:'],
    'wiki.ui_target_lv_lbl': ['目標等級:', 'Target:', '目标等级:'],
    'wiki.ui_sleep_exp_sub': ['睡眠EXP獎勵 (+14%)', 'Sleep EXP (+14%)', '睡眠EXP奖励 (+14%)'],
    'wiki.ui_exp_neutral': ['性格無EXP修正', 'Neutral EXP', '性格无EXP修正'],
    'wiki.ui_exp_up': ['性格EXP▲ (+18%)', 'EXP Up ▲ (+18%)', '性格EXP▲ (+18%)'],
    'wiki.ui_exp_down': ['性格EXP▼ (-18%)', 'EXP Down ▼ (-18%)', '性格EXP▼ (-18%)'],
    'wiki.ui_exp_type_10': ['一般 (1.0倍)', 'Normal EXP (1.0x)', '一般 (1.0倍)'],
    'wiki.ui_exp_type_15': ['準神 (1.5倍)', 'Pseudo-Legendary (1.5x)', '准神 (1.5倍)'],
    'wiki.ui_exp_type_18': ['神獸 (1.8倍)', 'Legendary (1.8x)', '神兽 (1.8倍)'],
    'wiki.ui_exp_type_22': ['幻之寶可夢 (2.2倍)', 'Mythical (2.2x)', '幻之宝可梦 (2.2倍)'],
    'wiki.ui_est_days_lbl': ['預估所需睡眠天數', 'Estimated Days', '预估所需睡眠天数'],
    'wiki.ui_default_days': ['120 天', '120 Days', '120 天'],
    'wiki.ui_default_exp': ['約需 11,992 EXP', 'Approx. 11,992 EXP', '约需 11,992 EXP'],
    'wiki.ui_default_candies': ['約需 480 顆糖果 (每顆 25 EXP)', 'Approx. 480 Candies (25 EXP/ea)', '约需 480 颗糖果 (每颗 25 EXP)'],
    'wiki.ui_target_lv_th': ['目標', 'Target', '目标'],
    'wiki.ui_req_exp_th': ['EXP', 'EXP', 'EXP'],
    'wiki.ui_daily_sleep_th': ['天數', 'Days', '天数'],
    'wiki.ui_milestone_th': ['解鎖', 'Unlock', '解锁'],
    'wiki.ui_days_unit': ['天', 'Days', '天']
  });
  // ─── Wiki 天梯模組字串資源 (Wiki Ladder Module Resources) ───
  // 供 wiki_ladder_modal / wiki_ladder_recipes / wiki_render_ladder / wiki_skill_ladder* 使用

  registerResources({
    'wiki.ldr_locale': ['zh-TW', 'en-US', 'zh-CN'],

    // 共用控制與篩選標籤
    'wiki.ldr_clear': ['清除', 'Clear'],
    'wiki.ldr_close': ['關閉', 'Close'],
    'wiki.ldr_active': ['目前選取', 'Active'],
    'wiki.ldr_all': ['全部', 'All'],
    'wiki.ldr_filter_title': ['篩選器', 'Filter'],
    'wiki.ldr_filter_bookmark': ['篩選', 'Filter'],
    'wiki.ldr_collapse_sidebar': ['收合側邊欄', 'Collapse Filter'],
    'wiki.ldr_reset': ['重設', 'Reset'],
    'wiki.ldr_reset_all_title': ['重設所有條件', 'Reset Filters'],
    'wiki.ldr_clear_input': ['清空', 'Clear'],

    // 料理高亮彈窗與食材天梯
    'wiki.ldr_cat_curry': ['咖哩、濃湯', 'Curry & Stew'],
    'wiki.ldr_cat_salad': ['沙拉', 'Salad'],
    'wiki.ldr_cat_dessert': ['點心、飲料', 'Dessert & Drinks'],
    'wiki.ldr_badge_curry': ['咖哩', 'Curry'],
    'wiki.ldr_badge_salad': ['沙拉', 'Salad'],
    'wiki.ldr_badge_dessert': ['甜點', 'Dessert', '甜点'],
    'wiki.ldr_pot_size': ['鍋容量 {size}', 'Pot {size}', '锅容量 {size}'],
    'wiki.ldr_skill_draw_help_title': ['專長發動機率加成', 'Specialty Trigger Multipliers', '专长发动几率加成'],
    'wiki.ldr_skill_draw_help_body': [
      '所有專長皆以 1.0 倍發動機率為基準。<br>請用技能機率M/S與技能機率▲模擬補正。',
      'All specialties use a 1.0x trigger baseline.<br>Use Skill Trigger M/S and Skill Chance ▲ to simulate boosts.',
      '所有专长皆以 1.0 倍发动几率作为基准。<br>请用技能几率M/S与技能几率▲模拟补正。'
    ],
    'wiki.ldr_expand_ladder_sidebar': ['展開天梯篩選側邊欄', 'Expand Filter'],
    'wiki.ldr_collapse_ladder_sidebar': ['收合天梯篩選側邊欄', 'Collapse Filter'],
    'wiki.ldr_ing_help_title': ['天梯基準：Lv.60 滿活力', 'Baseline: Lv.60 Ideal Energy', '天梯基准：Lv.60 满活力'],
    'wiki.ldr_ing_help_body': [
      '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算單日產能。<br>玫瑰紅光環與獎章標記代表 2000h 睡飽飽獎章 (幫速 -12% / -25%) 反超最終進化的特例寶可夢。',
      'Calculated at Lv.60 under ideal energy (≥80%, 0.45x interval) for daily yield.<br>Rose-highlighted nodes with the ribbon mark indicate pre-evolutions surpassing their final form via the 2000h Good-Night Ribbon (-12% / -25% help speed).',
      '以 Lv.60 满活力理想状态 (活力 ≥ 80%，间隔 0.45x) 试算单日产能。<br>玫瑰红光环与奖章标记代表 2000h 睡饱饱奖章 (帮速 -12% / -25%) 反超最终进化的特例宝可梦。'
    ],
    'wiki.ldr_high_tier_dish': ['高階料理', 'High Tier Dish'],
    'wiki.ldr_dish': ['料理', 'Dish'],
    'wiki.ldr_recipes_count': ['{count} 道料理', '{count} recipes'],
    'wiki.ldr_clear_recipe_highlight': ['清除料理高亮', 'Clear recipe highlight'],
    'wiki.ldr_base_energy': ['基礎能量', 'Base Energy'],
    'wiki.ldr_selected_dish': ['選定料理: ', 'Selected Dish: '],
    'wiki.ldr_key_dish': ['核心大菜: ', 'Key Dish: '],
    'wiki.ldr_not_in_recipe': ['非此料理所需食材', 'Not in current recipe'],
    'wiki.ldr_not_required_for_recipe': ['非此料理所需食材', 'Not required for this recipe'],
    'wiki.ldr_click_view_yield_rank': ['點擊查看產量排名', 'Click to view rankings'],
    'wiki.ldr_per_meal': ['顆/餐', '/meal'],
    'wiki.ldr_per_day': ['顆/天', '/day'],
    'wiki.ldr_items_unit': ['顆', 'items'],
    'wiki.ldr_recipe_range': ['配方跨度: ', 'Range: '],
    'wiki.ldr_dish_full_3': ['滿載 3 餐大菜 ({meals} 餐/天)', 'Full 3 Meals ({meals} meals/day)'],
    'wiki.ldr_dish_solid_2': ['充足供應 2 餐大菜 ({meals} 餐/天)', 'Solid 2 Meals ({meals} meals/day)'],
    'wiki.ldr_dish_assist': ['輔助支援 ({meals} 餐/天)', 'Auxiliary Support ({meals} meals/day)'],
    'wiki.ldr_skill_draw_badge_title': [
      '常規食材掉落: {drop} + 食材精選S Lv.7: {bonus}',
      'Base Drop: {drop} + Ingr. Selection Lv.7: {bonus}',
      '常规食材掉落: {drop} + 食材精选S Lv.7: {bonus}'
    ],
    'wiki.ldr_ing_select_pkm_title': ['食材精選類技能寶可夢', 'Ingredient Selection Skill Pokemon'],
    'wiki.ldr_ribbon_2000h_tooltip': [
      '2000h 睡飽飽獎章 (幫速 -{pct}%)',
      '2000h Good-Night Ribbon (Speed -{pct}%)',
      '2000h 睡饱饱奖章 (帮速 -{pct}%)'
    ],
    'wiki.ldr_ribbon_2000h_badge_title': [
      '2000h 睡飽飽獎章特例 (幫速 -{pct}%)',
      '2000h Good-Night Ribbon Outperformer (Speed -{pct}%)',
      '2000h 睡饱饱奖章特例 (帮速 -{pct}%)'
    ],
    'wiki.ldr_ribbon_2000h_chip': [
      '2000h -{pct}%',
      '2000h -{pct}%',
      '2000h -{pct}%'
    ],
    'wiki.ldr_top1_yield': ['產量 TOP 1 ', 'Top 1 Yield '],
    'wiki.ldr_est_daily_total': ['預估總日產：', 'Est. Daily Output: '],
    'wiki.ldr_est_daily_output': ['預估日產：', 'Est. Daily Output: '],
    'wiki.ldr_ing_drop_label': ['常規食材掉落：', 'Ingredient Drop:'],
    'wiki.ldr_ing_select_gain_label': ['食材精選S 獲取 (Lv.7)：', 'Ingr. Selection S (Lv.7):'],
    'wiki.ldr_3meals_target': ['三餐及格線: ', '3 Meals Target: '],
    'wiki.ldr_slowpoke_tail': ['美味尾巴', 'Slowpoke Tail'],

    // 主技能天梯軌道定義
    'wiki.ldr_track_charge_energy_name': ['能量填充', 'Charge Strength'],
    'wiki.ldr_track_charge_energy_desc': ['增加卡比獸的能量', 'Increases Snorlax Strength'],
    'wiki.ldr_track_energy_all_name': ['全體療癒', 'Energy for Everyone'],
    'wiki.ldr_track_energy_all_desc': ['讓全體隊友回復活力', 'Restores Energy to all teammates'],
    'wiki.ldr_track_energy_single_name': ['單體療癒', 'Single/Random Heal'],
    'wiki.ldr_track_energy_single_desc': ['回復自身或隊友活力', 'Restores Energy to a specific or random ally'],
    'wiki.ldr_track_cooking_pot_name': ['料理強化', 'Cooking Power-up'],
    'wiki.ldr_track_cooking_pot_desc': ['擴大下一次料理的鍋子容量', 'Expands pot capacity for next cooking'],
    'wiki.ldr_track_cooking_chance_name': ['料理成功', 'Tasty Chance'],
    'wiki.ldr_track_cooking_chance_desc': ['提升下一次料理大成功的機率', 'Boosts extra tasty chance for next dish', '提升下一次料理大成功的几率'],
    'wiki.ldr_track_helper_boost_name': ['幫手支援', 'Helper Boost'],
    'wiki.ldr_track_helper_boost_desc': ['全隊或特定屬性立即完成幫忙', 'Instant helps for team or matching types'],
    'wiki.ldr_track_dream_shards_name': ['夢碎獲取', 'Dream Shards'],
    'wiki.ldr_track_dream_shards_desc': ['直接獲得夢之碎片', 'Obtains Dream Shards directly'],
    'wiki.ldr_track_ingredient_name': ['食材獲取', 'Ingredients'],
    'wiki.ldr_track_ingredient_desc': ['隨機或精選獲得多個食材', 'Gathers random or selected ingredients'],
    'wiki.ldr_track_berry_burst_name': ['樹果遽增', 'Berry Burst'],
    'wiki.ldr_track_berry_burst_desc': ['直接獲得大量樹果', 'Instantly obtains multiple berries'],

    // 主技能子分類與括號正規化
    'wiki.ldr_sub_self': ['自己', 'Self'],
    'wiki.ldr_sub_self_ally': ['自己 (+隨機他人)', 'Self (+Random Ally)'],
    'wiki.ldr_sub_ally': ['隨機他人', 'Random Ally'],
    'wiki.ldr_sub_ing_draw': ['食材精選', 'Ingredient Draw'],
    'wiki.ldr_sub_ing_magnet': ['食材獲取', 'Ingredient Magnet'],
    'wiki.ldr_sub_random': ['隨機', 'Random'],
    'wiki.ldr_sub_fixed_m': ['高倍固定', 'Fixed M'],
    'wiki.ldr_sub_stockpile': ['疊加爆發', 'Stockpile'],
    'wiki.ldr_sub_strength_shards': ['能量+夢碎', 'Strength+Shards'],
    'wiki.ldr_sub_strength_field': ['能量+樹果領域', 'Strength+Berry Field'],
    'wiki.ldr_sub_nightmare': ['高倍能量', 'High Strength'],
    'wiki.ldr_sub_fixed_s': ['固定', 'Fixed S'],
    'wiki.ldr_sub_berry_juice': ['全體+樹果汁', 'Team+Berry Juice'],
    'wiki.ldr_sub_lunar_prayer': ['全體+樹果遽增', 'Team+Berry Burst'],
    'wiki.ldr_sub_team_heal': ['全體回復', 'Team Heal'],
    'wiki.ldr_sub_pot_tasty': ['擴鍋+料理成功', 'Pot+Tasty'],
    'wiki.ldr_sub_pot_heal': ['擴鍋+隨機他人', 'Pot+Random Heal'],
    'wiki.ldr_sub_pot_expand': ['擴鍋', 'Pot Expand'],
    'wiki.ldr_sub_tasty_pot': ['大成功+擴鍋', 'Tasty+Pot'],
    'wiki.ldr_sub_tasty_magnet': ['大成功+食材獲取', 'Tasty+Ingr. Magnet'],
    'wiki.ldr_sub_tasty_draw': ['大成功+食材精選', 'Tasty+Ingr. Draw'],
    'wiki.ldr_sub_tasty_burst': ['大成功3倍樹果', '3x Berry Burst'],
    'wiki.ldr_sub_tasty_chance': ['大成功機率', 'Tasty Chance', '大成功几率'],
    'wiki.ldr_sub_team_boost': ['同屬全隊加速', 'Team Type Boost'],
    'wiki.ldr_sub_plus_synergy': ['連動食材獲取', 'Plus Synergy'],
    'wiki.ldr_sub_nuzzle_proc': ['隨機他人+額外發動', 'Random Heal+Extra Proc'],
    'wiki.ldr_sub_heal_help': ['隨機他人+立即幫忙', 'Random Heal+Instant Help'],
    'wiki.ldr_sub_single_boost': ['單體支援', 'Single Boost'],
    'wiki.ldr_sub_shards_strength': ['固定夢碎+能量', 'Shards+Strength'],
    'wiki.ldr_sub_draw_crit': ['食材精選+暴擊夢碎', 'Ingr. Draw+Crit Shards'],
    'wiki.ldr_sub_magnet_candy': ['食材獲取+隨機糖果', 'Ingr. Magnet+Candy'],
    'wiki.ldr_sub_fixed': ['固定', 'Fixed'],
    'wiki.ldr_sub_disguise_burst': ['大成功3倍樹果', 'Disguise 3x'],
    'wiki.ldr_sub_dragon_burst': ['龍屬樹果遽增', 'Dragon Burst'],
    'wiki.ldr_sub_psychic_burst': ['超能樹果遽增', 'Psychic Burst'],
    'wiki.ldr_sub_psychic_field': ['超能樹果領域', 'Psychic Field'],
    'wiki.ldr_sub_standard_burst': ['標準樹果遽增', 'Berry Burst'],
    'wiki.ldr_paren_open': ['（', '('],
    'wiki.ldr_paren_close': ['）', ')'],
    'wiki.ldr_paren_random': ['（隨機）', '(Random)', '（随机）'],
    'wiki.ldr_paren_fixed': ['（固定）', '(Fixed)'],

    // 主技能天梯渲染、排名彈窗與側邊欄
    'wiki.ldr_spec_berries': ['樹果型', 'Berries'],
    'wiki.ldr_spec_ingredients': ['食材型', 'Ingredients'],
    'wiki.ldr_spec_skills': ['技能型', 'Skills'],
    'wiki.ldr_spec_skill_short': ['技能型', 'Skill'],
    'wiki.ldr_spec_berry_short': ['樹果型', 'Berry'],
    'wiki.ldr_spec_ing_short': ['食材型', 'Ingredient'],
    'wiki.ldr_skill_rank_empty': ['當前篩選條件下查無符合之寶可夢。', 'No Pokémon matched current skill ladder filter conditions.'],
    'wiki.ldr_skill_procs_unit_short': [' 次/12h', ' /12h'],
    'wiki.ldr_skill_rate_helps_title': ['最終技能機率 / 日間 12h 幫忙次數', 'Final Skill Rate / 12h Helps', '最终技能几率 / 日间 12h 帮忙次数'],
    'wiki.ldr_skill_helps_short': ['次', 'h'],
    'wiki.ldr_skill_lv60_ideal': ['Lv.60 滿活力 (0.45x)', 'Lv.60 Ideal Energy (0.45x)'],
    'wiki.ldr_skill_pkm_unit': ['隻寶可夢', 'Pokémon', '只宝可梦'],
    'wiki.ldr_click_view_procs_rank': ['點擊查看發動次數排名', 'Click to view rankings'],
    'wiki.ldr_species_unit': ['種', 'species'],
    'wiki.ldr_12h_expected_triggers': ['日間 12h 預估發動次數：', '12h Expected Triggers: '],
    'wiki.ldr_main_skill_label': ['主技能：', 'Main Skill:'],
    'wiki.ldr_base_rate_label': ['基礎機率：', 'Base Rate:', '基础几率：'],
    'wiki.ldr_final_rate_label': ['最終機率：', 'Final Rate:', '最终几率：'],
    'wiki.ldr_ideal_interval_label': ['滿活力間隔 (0.45x)：', 'Ideal Interval (0.45x):'],
    'wiki.ldr_min_unit': ['分', 'm '],
    'wiki.ldr_sec_unit': ['秒', 's'],
    'wiki.ldr_est_helps_12h_label': ['日間 12h 總幫忙次數：', 'Est. Helps (12h):'],
    'wiki.ldr_helps_unit': ['次', 'helps'],
    'wiki.ldr_procs_12h_unit': ['次/12h', 'procs/12h'],
    'wiki.ldr_expand_skill_filter_fab': ['展開技能天梯篩選器', 'Filter'],
    'wiki.ldr_expand_skill_sidebar': ['展開技能天梯篩選側邊欄', 'Expand Filter'],
    'wiki.ldr_skill_baseline_tooltip': ['基準：Lv.60 滿活力 (0.45x) 12小時', 'Baseline: Lv.60 Ideal Energy (0.45x) 12h'],
    'wiki.ldr_skill_help_title': ['天梯基準：Lv.60 滿活力 (12h)', 'Baseline: Lv.60 Ideal Energy (12h)'],
    'wiki.ldr_skill_help_body': [
      '以 Lv.60 滿活力理想狀態 (活力 ≥ 80%，間隔 0.45x) 試算日間 12 小時主技能發動次數：43200 / (有效間隔 * 0.45) * 最終技能機率。',
      'Calculated at Lv.60 under ideal energy (≥80%, 0.45x interval) for daytime 12-hour procs: 43200 / (effectiveInterval * 0.45) * finalSkillRate.',
      '以 Lv.60 满活力理想状态 (活力 ≥ 80%，间隔 0.45x) 试算日间 12 小时主技能发动次数：43200 / (有效间隔 * 0.45) * 最终技能几率。'
    ],
    'wiki.ldr_search_pokemon': ['搜尋寶可夢', 'Search Pokémon'],
    'wiki.ldr_search_placeholder': ['搜尋寶可夢名稱...', 'Search Pokémon...'],
    'wiki.ldr_track_sorting': ['天梯軌道排序', 'Track Sorting'],
    'wiki.ldr_top10_tooltip': ['預設開啟前10名排行', 'Show Top 10 Only'],
    'wiki.ldr_top10': ['前10名', 'Top 10'],
    'wiki.ldr_sort_default': ['預設分類', 'Default'],
    'wiki.ldr_sort_procs_desc': ['次數：多到少', 'Procs: Desc'],
    'wiki.ldr_sort_count_desc': ['數量：多到少', 'Count: Desc'],
    'wiki.ldr_specialty_type': ['寶可夢專長', 'Specialty Type'],
    'wiki.ldr_final_evo_tooltip': ['僅保留最終進化寶可夢', 'Show Final Evolution Only'],
    'wiki.ldr_final_evo': ['最終進化', 'Final Evo'],
    'wiki.ldr_subskills_sim': ['副技能補正模擬', 'Sub-Skills'],
    'wiki.ldr_speed_m': ['幫忙速度M', 'Speed M'],
    'wiki.ldr_speed_s': ['幫忙速度S', 'Speed S'],
    'wiki.ldr_skill_m': ['技能機率M', 'Skill M', '技能几率M'],
    'wiki.ldr_skill_s': ['技能機率S', 'Skill S', '技能几率S'],
    'wiki.ldr_nature_sim': ['性格補正模擬', 'Nature Boost'],
    'wiki.ldr_nature_speed': ['幫忙速度▲', 'Speed ▲'],
    'wiki.ldr_nature_skill': ['技能機率▲', 'Skill ▲', '技能几率▲']
  });
  // ─── 深度研究室核心與對比/培育模組字串資源 (Lab Core, Compare & Growth) ───
  registerResources({
    // lab_main.js
    'lab.c_loading_pokedex': ['載入圖鑑資料中...', 'Loading Pokédex data...'],
    'lab.c_no_pokemon_box': ['倉庫中尚無寶可夢', 'No Pokémon in Box'],
    'lab.c_register_first_desc': ['請先在【寶可夢倉庫】新增登錄寶可夢後，再來進行深度評測！', 'Please register Pokémon in the Box tab first, then evaluate them here!'],
    'lab.c_go_to_box': ['前往寶可夢倉庫', 'Go to Box'],
    'lab.c_subtab_team': ['幫手組隊', 'Team'],
    'lab.c_subtab_compare': ['寶可夢對比', 'Compare'],
    'lab.c_subtab_growth': ['培育精算', 'Growth'],

    // lab_milestone.js
    'lab.c_slowpoke_tail': ['美味尾巴', 'Slowpoke Tail'],
    'lab.c_lv_unlock': ['Lv.{lv} 解鎖', 'Lv.{lv} Unlock'],
    'lab.c_milestone_grade_leap': [
      '建議優先升至 Lv.{lv} 解鎖「{skill}」，評級將由 {curGrade} 級（{curScore}分）跨階躍升至 {projGrade} 級（{projScore}分）！',
      "Recommended to prioritize Lv.{lv} to unlock '{skill}': rating leaps from {curGrade} ({curScore} pts) to {projGrade} ({projScore} pts)!"
    ],
    'lab.c_milestone_score_leap': [
      '建議培育至 Lv.{lv} 解鎖核心「{skill}」，綜合能力將由 {curScore} 分實質提升至 {projScore} 分。',
      "Recommended to train to Lv.{lv} to unlock core '{skill}': overall score increases from {curScore} pts to {projScore} pts."
    ],

    // lab_editor.js
    'lab.c_pkm_updated': ['寶可夢數值已成功更新！', 'Pokémon updated successfully!'],
    'lab.c_no_matching_pkm': ['找不到符合之寶可夢', 'No matching Pokémon'],
    'lab.c_pokemon_a': ['選手 A', 'Pokémon A'],
    'lab.c_pokemon_b': ['選手 B', 'Pokémon B'],

    // lab_engine.js
    'lab.c_grade_b_plain': ['實用良品 (Solid Choice)', 'Solid Choice'],
    'lab.c_grade_sss': ['神級天花板 (Apex God)', 'Apex God'],
    'lab.c_grade_ss': ['極品畢業 (Mythic Tier)', 'Mythic Tier'],
    'lab.c_grade_s': ['頂級戰力 (Top Tier)', 'Top Tier'],
    'lab.c_grade_a': ['強力主力 (Strong Pick)', 'Strong Pick'],
    'lab.c_grade_b': ['[✓] 實用良品 (Solid Choice)', '[✓] Solid Choice'],
    'lab.c_grade_c': ['[~] 過渡可用 (Usable)', '[~] Usable'],
    'lab.c_grade_d': ['[-] 換糖回收 (Recycle)', '[-] Recycle'],
    'lab.c_pro_bfs_berry_burst': [
      '完美契合「樹果遽增」機制！具備「樹果數量S」能在常態幫忙中額外產出樹果，同時透過主技能引爆全隊樹果能量，為島嶼衝分第一梯隊打手！（勤勞清包收益最大化）',
      'Perfectly synergizes with "Berry Burst"! "Berry Finding S" increases base helps by +1 berry while main skill unleashes massive team berry bursts, forming an elite island pusher (maximize yields via regular collection).'
    ],
    'lab.c_con_bfs_helper_boost': [
      '[!] 傳說神獸「幫手加速」基礎機率極低（約2%），持有「樹果數量S」會迅速塞滿背包並阻斷主技能判定，嚴重排擠關鍵技能機率與持有上限。',
      '[!] Helper Boost base proc rate is extremely low (~2%); "Berry Finding S" causes rapid bag overflow and blocks main skill checks, crowding out trigger subskills.'
    ],
    'lab.c_con_bfs_healer': [
      '[!] 活力療癒補師首重全隊活力維持，「樹果數量S」會大幅加速滿包並阻斷主技能判定（尤其睡眠過夜期間），需高頻清包。',
      '[!] Healer relies on all-day skill procs; "Berry Finding S" causes rapid bag overflow and blocks healing procs (especially overnight).'
    ],
    'lab.c_pro_bfs_charge_slaking': [
      '具備「樹果數量S」解鎖高額樹果副輸出，兼顧單兵直傷與產果（需留意及時清包避免阻斷主技能判定）。',
      'Equipped with "Berry Finding S" for high-strength hybrid berry output (ensure frequent collection to avoid bag overflow blocking skill procs).'
    ],
    'lab.c_con_bfs_tactical_skill': [
      '[!] 純戰術型技能寶可夢持有上限較低，擁有「樹果數量S」容易過早滿包限制主技能判定。',
      '[!] Tactical skill specialist; "Berry Finding S" causes early bag overflow and blocks main skill checks.'
    ],
    'lab.c_pro_bfs_ing_with_carry': [
      '具備「樹果數量S」並搭配「持有上限提升」，兼顧穩定副產能且不易過早滿包。',
      'Features "Berry Finding S" backed by Inventory Up, providing bonus berry value without hurting ingredient capacity.'
    ],
    'lab.c_con_bfs_ing_no_carry': [
      '[-] 食材型持有「樹果數量S」但缺乏「持有上限提升」，易在離線期間快速滿包並提前進入偷吃樹果狀態阻斷產料。',
      '[-] "Berry Finding S" on ingredient specialist without Inventory Up causes rapid overflow, blocking ingredient drops during sleep.'
    ],
    'lab.c_pro_bfs_generic': [
      '擁有已解鎖神技「樹果數量S」，樹果產能躍升 +1 個。',
      'Equipped with active God-tier sub-skill "Berry Finding S", +1 berry per help.'
    ],
    'lab.c_pro_berry_extreme_speed': [
      '具備「幫手獎勵 + 幫忙速度M + 加幫速性格」之極限幫速配置，成功特例躋身主力行列！',
      'Features extreme speed kit (Helping Bonus + Helping Speed M + Speed Up Nature), qualifying as a viable core support.'
    ],
    'lab.c_con_berry_no_bfs': [
      '[-] 樹果型專長未激活「樹果數量S」，核心產能與頂標差距明顯，上限封頂於過渡可用（最高B級）。',
      '[-] Berry specialist without active "Berry Finding S", production ceiling is capped below top tier.'
    ],
    'lab.c_pro_slowpoke_tail': [
      'Lv.30 解鎖遊戲最頂級食材「美味尾巴」，達成呆呆獸家族首要戰略解鎖使命！',
      'Lv.30 unlocks the most valuable ingredient "Slowpoke Tail", fulfilling primary strategic unlock mission!'
    ],
    'lab.c_con_slowpoke_no_tail': [
      '[-] 致命失職：Lv.30 未出「美味尾巴」，喪失呆呆獸家族核心戰略解鎖價值。',
      '[-] Lv.30 does NOT yield "Slowpoke Tail", failing its core strategic unlock role.'
    ],
    'lab.c_con_healer_skill_down': [
      '[-] 致命缺陷：補師性格為減主技能發動率（-20%），全天期望回能嚴重不足，無法勝任隊伍基石。',
      '[-] Critical flaw: Healer has Main Skill Trigger Down nature, failing to sustain team energy.'
    ],
    'lab.c_con_healer_no_trigger': [
      '[!] 缺乏任何主技能發動率副技能或性格加成，發動期望偏低，無法穩定維持全隊活力。',
      '[!] Lacks any active Skill Trigger subskills or nature boost; healing frequency is too low for reliable team recovery.'
    ],
    'lab.c_pro_ing_m': [
      '具備已解鎖「食材機率提升M」，大幅提升料理食材供貨穩定度。',
      'Features active "Ingredient Finder M", greatly stabilizing ingredient supply.'
    ],
    'lab.c_pro_skill_m_spec': [
      '擁有已解鎖「技能機率提升M」，主技能發動頻率顯著提高。',
      'Features active "Skill Trigger M", significantly raising main skill activation frequency.'
    ],
    'lab.c_pro_skill_m_ing': [
      '具備已解鎖「技能機率提升M」，輔助觸發食材獲取主技能，提供額外料理補給。',
      'Unlocked "Skill Trigger M" synergizes with ingredient-fetching main skill for bonus food supplies.'
    ],
    'lab.c_pro_helping_bonus': [
      '具備已解鎖全隊頂級光環「幫手獎勵」，全員幫忙時間縮短 5%（相當於全隊淨產能大幅提升）。',
      'Features active top-tier team aura "Helping Bonus", reducing team helping time by 5%.'
    ],
    'lab.c_pro_helping_speed_m': [
      '擁有已解鎖「幫忙速度M」，自身幫忙間隔縮短 14%。',
      'Features active "Helping Speed M", shortening self helping interval by 14%.'
    ],
    'lab.c_pro_high_skill_lv': [
      '主技能等級達到 Lv.{lv}，技能單次發動效益已達極限。',
      'High Main Skill Level (Lv.{lv}), maximizing main skill trigger output.'
    ],
    'lab.c_pro_adamant_berry': [
      '性格「固執」為樹果型第一神性格（幫忙速度▲ +10%，食材發現率▼ 進一步轉化樹果產量）。',
      'Nature "Adamant" is the #1 God nature for Berry specialists (Speed of Help ▲ +10%, Ingredient Finding ▼ converts help cycles directly into berry output).'
    ],
    'lab.c_pro_nature_speed_up': [
      '性格「{nature}」帶來幫忙速度▲ (+10%)，強化所有產出判定。',
      'Nature "{nature}" provides Speed of Help ▲ (+10%), boosting all production.'
    ],
    'lab.c_con_nature_speed_down': [
      '[-] 性格「{nature}」幫忙速度▼ (-7.5%)，對全方位產出有顯著負面影響。',
      '[-] Nature "{nature}" reduces Speed of Help ▼ (-7.5%), severely impacting output.'
    ],
    'lab.c_pro_nature_ing_up': [
      '性格「{nature}」完美契合食材型專長 (食材發現率▲ +20%)。',
      'Nature "{nature}" perfectly synergizes with Ingredient specialty (Ingredient Finder ▲ +20%).'
    ],
    'lab.c_con_nature_ing_down': [
      '[-] 致命缺陷：性格「{nature}」導致食材發現率▼ (-20%)，產料嚴重不足，建議換糖回收。',
      '[-] Nature "{nature}" reduces Ingredient Finding ▼ (-20%), severely weakening specialty advantage (disqualification flaw).'
    ],
    'lab.c_pro_nature_skill_up': [
      '性格「{nature}」完美契合技能型專長 (主技能發動率▲ +20%)。',
      'Nature "{nature}" perfectly matches Skill specialty (Main Skill Trigger ▲ +20%).'
    ],
    'lab.c_con_nature_skill_down': [
      '[-] 致命缺陷：性格「{nature}」導致主技能發動率▼ (-20%)，嚴重閹割核心發動頻率。',
      '[-] Nature "{nature}" reduces Main Skill Trigger ▼ (-20%), severely crippling skill output.'
    ],
    'lab.c_pro_cleanse_mint': [
      '已使用淨白薄荷：原性格「{nature}」個性效果已被中和消除。',
      'Cleanse Mint used: original nature "{nature}" neutralized to standard baseline.'
    ],
    'lab.c_pro_ribbon_speed': [
      '[睡飽飽獎章 Lv.{lv}] 幫忙間隔縮短 {pct}，持有上限增加 {carry}。',
      '[Ribbon Lv.{lv}] Helping interval shortened by {pct}, carry capacity increased by {carry}.'
    ],
    'lab.c_pro_ribbon_carry_final': [
      '[睡飽飽獎章 Lv.{lv}] 持有上限增加 {carry}（最終形態/無進化型態無速度縮短）。',
      '[Ribbon Lv.{lv}] Carry capacity increased by {carry} (fully evolved/single-stage, no speed reduction).'
    ],
    'lab.c_pro_ribbon_carry': [
      '[睡飽飽獎章 Lv.{lv}] 持有上限增加 {carry}。',
      '[Ribbon Lv.{lv}] Carry capacity increased by {carry}.'
    ],
    'lab.c_pro_ing_aaa': [
      '具備極品純色 AAA 食材配置，特定食材產量高度集中，為頂級食材專精配置。',
      'Pure mono-ingredient (AAA) configuration, maximizing targeted ingredient yield for top recipes.'
    ],
    'lab.c_pro_ing_abb': [
      '具備強勢 ABB 雙色食材配置，二階與三階食材量產能力卓越。',
      'Dual-ingredient (ABB) configuration, excellent mid-to-late game specialized output.'
    ],
    'lab.c_con_ing_abc': [
      '[-] 三格食材分散 (ABC 雜菜配置)，產出種類嚴重稀釋難以穩定供應主力食譜，評級上限受限於A級。',
      '[-] Split-ingredient (ABC) configuration, recipe ingredient dilution caps overall potential.'
    ],
    'lab.c_pro_inventory_up': [
      '具備已解鎖「持有上限提升」，大幅延長離線/睡眠產出時間，避免背包溢滿阻斷食材與技能。',
      'Active Inventory Up subskill prevents overnight inventory capping, sustaining ingredient and skill production.'
    ],
    'lab.c_pro_berry_burst_no_bfs': [
      '樹果遽增戰略型：主技能發動直接為卡比獸爆發樹果能量（並隨機獲取隊友樹果）；果實纍纍樹果週享有 1.4 倍加成！',
      'Berry Burst Specialist: Main skill detonates instant berry energy for Snorlax (and copies teammate berries); 1.4x boosted during Buncha Berries events.'
    ],
    'lab.c_pro_charge_no_bfs': [
      '高頻單兵充能直傷：正統純技能流派，全天穩定發動能量填充，無背包過早滿包阻斷技能之顧慮。',
      'High-Frequency Direct Charge: Pure skill build consistently fires Charge Strength throughout the day without inventory overflow risks.'
    ],
    'lab.c_pro_legendary': [
      '傳說/幻之寶可夢專屬機制：素質基礎高，在特定同屬性純色隊或領域戰術中具備無可替代的戰略地位。',
      'Legendary / Mythical Pokemon with signature mechanics, high base helping output and indispensable mono-type or domain tactical value.'
    ],
    'lab.c_pro_extra_tasty': [
      '料理大成功戰術手：疊加料理美味機率，專為週末大餐爆擊（數十萬能量突破）而生的高階戰術組件。',
      'Extra Tasty Specialist: Stacks dish critical success chance, tailor-made for exploding weekend master recipes.'
    ],
    'lab.c_pro_pot_expander': [
      '料理擴鍋戰術手：突破鍋子容量上限，烹調極限大菜（如彈跳咖哩烏龍麵、採蜜巧克力格子鬆餅等大型食譜）不可或缺的擴容手。',
      'Cooking Power Up Specialist: Expands pot capacity to cook limit-breaking high-tier recipes.'
    ],
    'lab.c_pro_dream_shard': [
      '夢之碎片收割手：高效獲取夢之碎片，為糖果強化週與後期高昂養成成本提供源源不絕的資金。',
      'Dream Shard Farmer: High shard acquisition yield, essential for Candy Boost weeks and late-game leveling.'
    ],
    'lab.c_pro_ing_skill': [
      '應急食材庫存手：能高頻補充隨機食材庫存，化解大菜料理缺料危機。',
      'Ingredient Stockpile Specialist: Rapidly restocks ingredient inventory to resolve cooking shortages.'
    ],
    'lab.c_pro_metronome': [
      '隨機揮指戰術手：能隨機發動全遊戲主技能，具備極高趣味性與驚喜爆發上限。',
      'Metronome Specialist: Triggers unpredictable random skills with unmatched fun and high lucky ceilings.'
    ],
    'lab.c_pro_basic_fallback': [
      '數值平庸，適合作為過渡期日常隊伍替補成員。',
      'Basic stats, suitable as a temporary placeholder.'
    ],

    // lab_compare.js
    'lab.c_fmt_min_sec': ['{m}分{s}秒', '{m}m {s}s'],
    'lab.c_fmt_min_only': ['{m}分', '{m}m'],
    'lab.c_cmp_register_first': ['請先在寶可夢倉庫新增寶可夢後再來對比！', 'Please register Pokémon in Box first'],
    'lab.c_cmp_player_label': ['選手 {letter}', 'Player {letter}'],
    'lab.c_cmp_unit_ing_day': ['顆/日', 'items/day'],
    'lab.c_cmp_pick_player': ['挑選選手 {letter}', 'Pick Player {letter}'],
    'lab.c_cmp_tap_pick': ['點選挑選', 'Tap to pick'],
    'lab.c_cmp_remove': ['移除', 'Remove'],
    'lab.c_cmp_tap_change': ['點選更換', 'Tap to change'],
    'lab.c_cmp_selected_hint': [
      '已選 {n}/{max} 位選手，點選卡片可更換寶可夢（最多3位，不可重複選擇同一隻）',
      'Selected {n}/{max}. Tap a slot to change Pokémon (max 3, no duplicates).'
    ],
    'lab.c_cmp_clear_all': ['清空對比', 'Clear All'],
    'lab.c_cmp_box_lv': ['各自等級', 'Box Lv'],
    'lab.c_cmp_box_lv_title': ['使用每隻寶可夢各自倉儲等級', "Use each Pokemon's box level"],
    'lab.c_cmp_desc_cap': ['目前遊戲等級上限', 'Current in-game maximum level cap'],
    'lab.c_cmp_desc_lv30': ['解鎖第2食材', 'Unlocks 2nd ingredient'],
    'lab.c_cmp_desc_lv50': ['解鎖第3副技能', 'Unlocks 3rd sub-skill'],
    'lab.c_cmp_desc_lv60_cap': ['解鎖第3食材 / 目前遊戲等級上限', 'Unlocks 3rd ingredient & Current in-game maximum level cap'],
    'lab.c_cmp_desc_lv60': ['解鎖第3食材', 'Unlocks 3rd ingredient'],
    'lab.c_cmp_desc_lv80': ['解鎖第4副技能 (模擬)', 'Unlocks 4th sub-skill (Sim)'],
    'lab.c_cmp_desc_max': ['五階滿等畢業 (全開模擬)', 'Max level graduation with all 5 sub-skills'],
    'lab.c_cmp_desc_sim': ['模擬等級', 'Simulation Level'],
    'lab.c_cmp_desc_milestone': ['里程碑等級', 'Milestone'],
    'lab.c_cmp_bench_title': ['Lv.{lv}：{desc}', 'Lv.{lv}: {desc}'],
    'lab.c_cmp_benchmark_label': ['基準等級:', 'Benchmark Level:'],
    'lab.c_cmp_energy_title': ['每日預估總能量比較', 'Daily Total Energy Output'],
    'lab.c_cmp_energy_empty': ['請在上方挑選至少 2 位選手進行每日預估總能量比較', 'Select at least 2 Pokémon above to compare estimated daily energy output.'],
    'lab.c_cmp_ing_title': ['每日食材產量比較', 'Daily Ingredient Yield Comparison'],
    'lab.c_cmp_ing_empty': ['請在上方挑選至少 2 位選手進行每日食材產量比較', 'Select at least 2 Pokémon above to compare ingredient yields.'],
    'lab.c_cmp_skills_title': ['技能發動與幫手效能對照', 'Skill Procs, Speed & Specs'],
    'lab.c_cmp_skills_empty': ['請在上方挑選至少 2 位選手進行技能發動與幫手效能對照', 'Select at least 2 Pokémon above to compare skill procs and helper speed.'],
    'lab.c_cmp_tie': ['持平', 'Tie'],
    'lab.c_cmp_leads': ['領先', 'Leads'],
    'lab.c_cmp_total_energy': ['每日總能量產出', 'Est. Total Energy'],
    'lab.c_cmp_berry_power': ['樹果強度能量', 'Berry Power'],
    'lab.c_cmp_ing_power': ['食材產出能量', 'Ingredient Power'],
    'lab.c_cmp_skill_procs_day': ['主技能期望次數', 'Skill Procs / Day'],
    'lab.c_cmp_val_per_day': ['{v} 次/日', '{v} /day'],
    'lab.c_cmp_val_helps_day': ['{v} 次', '{v} /day'],
    'lab.c_cmp_val_procs_day': ['~{v} 次', '~{v} /day'],
    'lab.c_cmp_help_interval': ['幫手週期間隔', 'Help Interval'],
    'lab.c_cmp_composite_tier': ['綜合戰力評價', 'Composite Tier'],
    'lab.c_cmp_pts_unit': ['分', ' pts'],
    'lab.c_cmp_sixdim_title': ['六維綜合戰力評定對照', '6-Dimension Evaluation Matrix'],
    'lab.c_cmp_berry_energy': ['樹果能量', 'Berry Energy'],
    'lab.c_cmp_ing_energy': ['食材能量', 'Ingredient Energy'],
    'lab.c_cmp_skill_energy': ['主技能能量', 'Skill Energy (Est)'],
    'lab.c_cmp_subskill_locked_title': ['當前等級未解鎖', 'Locked at this level'],
    'lab.c_cmp_subskill_locked_tag': [' [鎖]', ' [Locked]'],
    'lab.c_cmp_nature_build': ['性格配置', 'Nature'],
    'lab.c_cmp_minted': ['(薄荷中和)', '(Minted)'],
    'lab.c_cmp_build_title': ['副技能與性格配置橫向對照', 'Subskills & Nature Build Matchup'],
    'lab.c_cmp_no_ing_unlocked': ['目前均無解鎖之食材', 'No ingredients unlocked yet'],
    'lab.c_cmp_exclusive': ['獨佔', 'Exclusive'],
    'lab.c_cmp_per_ing_caption': ['各食材總和產量對照（不同食材獨立比較）：', 'Per-ingredient total yield (each ingredient compared separately):'],
    'lab.c_cmp_level': ['等級', 'Level'],
    'lab.c_cmp_help_period': ['幫手週期', 'Help Interval'],
    'lab.c_cmp_daily_helps': ['每日幫手次數', 'Daily Helps'],
    'lab.c_cmp_ing_rate': ['食材掉落率', 'Ingredient Rate'],
    'lab.c_cmp_berries_day': ['每日樹果數量', 'Berries / Day'],
    'lab.c_cmp_energy_berry': ['單顆樹果能量', 'Energy / Berry'],
    'lab.c_cmp_main_skill': ['主技能', 'Main Skill'],
    'lab.c_cmp_skill_proc_rate': ['技能發動率', 'Skill Proc Rate'],
    'lab.c_cmp_skill_procs_day_row': ['技能每日發動次數', 'Skill Procs / Day'],
    'lab.c_cmp_avg_proc_interval': ['技能平均發動間隔', 'Avg Proc Interval'],
    'lab.c_cmp_hours': ['{v} 小時', '{v} h'],
    'lab.c_cmp_skill_energy_day': ['主技能每日能量', 'Skill Energy / Day'],
    'lab.c_cmp_nature': ['性格', 'Nature'],
    'lab.c_cmp_mint_suffix': [' (薄荷)', ' (Mint)'],
    'lab.c_cmp_verdict_energy': ['【{player}】每日總能量最高 ({val})，適合衝島嶼分數。', '{player} has the highest daily energy ({val}).'],
    'lab.c_cmp_verdict_ing': ['【{player}】食材產量最高 ({val} {unit})，適合支撐大鍋料理。', '{player} yields the most ingredients ({val} {unit}).'],
    'lab.c_cmp_verdict_skill': ['【{player}】主技能發動最頻繁 (約 {val} 次/日)。', '{player} procs its main skill most often (~{val}/day).'],
    'lab.c_cmp_verdict_sep': ['', ' '],
    'lab.c_cmp_verdict_even': ['所選寶可夢各項表現旗鼓相當，可依營地喜愛樹果與預備料理自行調配。', 'All selected Pokémon are evenly matched.'],
    'lab.c_cmp_verdict_title': ['深度研究室對比結論與培育建議', 'Research Lab Comparative Verdict & Advice'],

    // lab_growth.js
    'lab.c_growth_none': ['無', 'None'],
    'lab.c_growth_no_skill_data': ['暫無主技能資訊。', 'No main skill data.'],
    'lab.c_growth_main_skill': ['主技能', 'Main Skill'],
    'lab.c_growth_roi_debuff': [
      '性格減主技能發動機率，嚴重壓低發動期望值，強烈不建議投資金種子。',
      'Skill Trigger Down nature severely cripples activation frequency. Gold seed investment is not recommended.'
    ],
    'lab.c_growth_roi_healer_s': [
      '極品高頻補師！滿級主技能單次回復全隊18點活力，全天維持極速產能，值得最高優先級投資金種子。',
      'Elite team healer with high proc frequency! Maxing main skill sustains full team energy throughout the day.'
    ],
    'lab.c_growth_roi_healer_a': [
      '隊伍核心補師，升滿主技能能大幅提升全隊續航力，投資性價比極高。',
      'Core team healer. High investment value to maintain team energy stability.'
    ],
    'lab.c_growth_roi_skill_s': [
      '極限發動率頂級技能手！副技能與性格高度契合，滿等主技能產能爆發極高，強烈推薦投資。',
      'Top-tier skill specialist with extreme trigger rates! Gold seeds unleash maximum potential.'
    ],
    'lab.c_growth_roi_skill_a': [
      '具備良好技能加成，作為主力隊員時投資金種子效益顯著。',
      'Solid skill specialist. Recommended investment if this Pokemon is a key roster member.'
    ],
    'lab.c_growth_roi_skill_b': [
      '發動頻率普通，建議優先將金種子保留給核心補師或頂級神獸。',
      'Moderate trigger rate. Consider investing only after core healers are maxed.'
    ],
    'lab.c_growth_roi_high_impact': [
      '實用戰術型技能，在主力隊伍成型後可酌量升級，優先級次於技能專長型。',
      'Support utility skill. Can be upgraded if resources permit, but lower priority than skill specialists.'
    ],
    'lab.c_growth_roi_other': [
      '非技能專長個體，主技能升級收益有限，建議保留金種子給專長寶可夢。',
      'Berry/Ingredient specialist. Skill leveling grants marginal returns; save seeds for dedicated specialists.'
    ],
    'lab.c_growth_curve_pseudo': ['準神 (1.5倍)', 'Pseudo-Legendary (1.5x)'],
    'lab.c_growth_curve_legendary': ['神獸 (1.8倍)', 'Legendary (1.8x)'],
    'lab.c_growth_curve_mythical': ['特殊神獸 (3.0倍)', 'Mythical/Special (3.0x)'],
    'lab.c_growth_curve_standard': ['一般 (1.0倍)', 'Standard (1.0x)'],
    'lab.c_growth_exp_up': ['經驗提升 (+18%)', 'EXP Up (+18%)'],
    'lab.c_growth_exp_down': ['經驗下降 (-18%)', 'EXP Down (-18%)'],
    'lab.c_growth_exp_neutral': ['無修正', 'Neutral'],
    'lab.c_growth_change_pkm': ['更換寶可夢', 'Change Pokémon'],
    'lab.c_growth_calc_title': ['培育升級消耗精算', 'Level & Resource Calculator'],
    'lab.c_growth_from_level': ['起始等級', 'Current Level'],
    'lab.c_growth_target_level': ['目標等級', 'Target Level'],
    'lab.c_growth_req_candies': ['所需寶可夢糖果', 'Required Candies'],
    'lab.c_growth_exp_per_candy': ['({exp} EXP/顆)', '({exp} EXP/ea)'],
    'lab.c_growth_req_shards': ['所需夢之碎片', 'Required Dream Shards'],
    'lab.c_growth_req_exp': ['所需經驗值累計 (EXP)', 'Cumulative Experience'],
    'lab.c_growth_handy_s': ['萬能糖果 S (+3)', 'Handy Candy S (+3)'],
    'lab.c_growth_handy_m': ['萬能糖果 M (+20)', 'Handy Candy M (+20)'],
    'lab.c_growth_handy_l': ['萬能糖果 L (+100)', 'Handy Candy L (+100)'],
    'lab.c_growth_pcs': ['{count} 顆', '{count} pcs'],
    'lab.c_growth_seed_roi_title': ['技能種子投資效益精算', 'Skill Seeds ROI & Upgrade Analysis'],
    'lab.c_growth_sub_seed': ['銀色技能種子', 'Sub Skill Seed'],
    'lab.c_growth_sub_seed_badge': ['副技能升階', 'Sub-Skills'],
    'lab.c_growth_no_sub_upgrades': [
      '無可使用銀色技能種子之副技能（已達上限或無階梯技能）',
      'No eligible sub-skills for Sub Skill Seed (already max tier or no ladder skills).'
    ],
    'lab.c_growth_main_seed': ['金色技能種子', 'Main Skill Seed'],
    'lab.c_growth_main_seed_badge': ['主技能突破', 'Main Skill'],
    'lab.c_growth_roi_rating': ['性價比評級：{grade}', 'ROI Rating: {grade}'],
    'lab.c_growth_cur_to_max': ['當前等級 -> 上限', 'Current Level -> Max'],
    'lab.c_growth_seeds_needed': ['升滿所需金種子', 'Seeds Needed to Max'],
    'lab.c_growth_seeds_unit': ['{count} 顆', '{count} Seeds']
  });
  registerResources({
    // ─── 六維雷達圖元資料 (lab_specialists.js) ───
    'lab.t_dim_berry_lbl': ['樹果產能', 'Berry Output'],
    'lab.t_dim_berry_desc': ['單日樹果總能量潛力 (含樹果S、專長與幫速)', 'Total daily berry energy potential (BFS, specialty & speed)'],
    'lab.t_dim_ing_lbl': ['食材產能', 'Ingredient Output'],
    'lab.t_dim_ing_desc': ['食材獲取期望與解鎖組合協同效應', 'Ingredient drop rate and recipe combo synergies'],
    'lab.t_dim_skill_lbl': ['技能強度', 'Skill Power'],
    'lab.t_dim_skill_desc': ['主技能觸發頻率、等級加成與爆發收益', 'Main skill trigger rate and value scaling'],
    'lab.t_dim_speed_lbl': ['幫忙速度', 'Helping Speed'],
    'lab.t_dim_speed_desc': ['整體幫忙頻率 (基礎間隔、幫速SM、幫獎與性格)', 'Overall helping frequency (base interval, sub-skills & nature)'],
    'lab.t_dim_growth_lbl': ['後期成長', 'Late Growth'],
    'lab.t_dim_growth_desc': ['Lv.50/70/80 後期技能與第三食材爆發潛能', 'Lv.50/70/80 late skill and ingredient scaling potential'],
    'lab.t_dim_roi_lbl': ['資源效益', 'Resource ROI'],
    'lab.t_dim_roi_desc': ['成型週期、前中期戰力解鎖速度與糖果回報率', 'Early/mid power unlock and candy investment efficiency'],

    // ─── 診斷報告彈窗 (lab_modal.js) ───
    'lab.t_nature_mint_neutral': ['沒有性格帶來的特色（使用淨白薄荷消除個性效果）', 'Has no distinctive personality traits (Cleanse Mint used)'],
    'lab.t_nature_neutral': ['沒有性格帶來的特色（無影響）', 'Has no distinctive personality traits'],
    'lab.t_spec_ing': ['食材型', 'Ingredient'],
    'lab.t_spec_berry': ['樹果型', 'Berries'],
    'lab.t_spec_skill': ['技能型', 'Skills'],
    'lab.t_spec_all': ['全能型', 'All-Rounder'],
    'lab.t_main_skill': ['主技能', 'Main Skill'],
    'lab.t_ing_locked': [' (未開放)', ' (Locked)'],
    'lab.t_close': ['關閉', 'Close'],
    'lab.t_track_current': ['當前', 'Current'],
    'lab.t_track_max_lv': ['滿級', 'Max Lv'],
    'lab.t_edit': ['編輯', 'Edit'],
    'lab.t_carry': ['持有', 'Carry'],
    'lab.t_ribbon_spd': ['幫速 -{pct}%', '-{pct}% Spd'],
    'lab.t_nature': ['性格', 'Nature'],
    'lab.t_frequency': ['幫忙間隔', 'Frequency'],
    'lab.t_ing_rate': ['食材率', 'Ing %'],
    'lab.t_skill_rate': ['技能率', 'Skill %'],
    'lab.t_subskill_title_unlocked': ['{name} (Lv.{lv})', '{name} (Lv.{lv})'],
    'lab.t_subskill_title_locked': ['{name} (Lv.{lv}未解鎖)', '{name} (Lv.{lv} - Locked)'],
    'lab.t_subskill_slot': ['Lv.{lv} 欄位', 'Lv.{lv} Slot'],
    'lab.t_synergy_heading_mobile': ['專長與性格副技能協同點評', 'Specialty, Nature & Sub-Skill Synergy Analysis'],
    'lab.t_synergy_heading': ['專長與性格副技能協同點評', 'Specialty & Synergy Analysis'],
    'lab.t_summary_label': ['智能簡評', 'Appraisal Note'],
    'lab.t_modal_badge': ['深度能力診斷報告', 'Diagnostic Report'],
    'lab.t_current_rating_title': ['當前實力評級 (Lv.{lv})', 'Current Level Rating (Lv.{lv})'],
    'lab.t_max_rating_title': ['畢業潛力評級 (Lv.100)', 'Max Potential Rating (Lv.100)'],
    'lab.t_edit_stats_title': ['編輯寶可夢數值', 'Edit Pokémon Stats'],
    'lab.t_edit_stats': ['編輯數值', 'Edit'],
    'lab.t_main_skill_colon': ['主技能：', 'Main Skill:'],
    'lab.t_ingredients_colon': ['食材：', 'Ingredients:'],

    // ─── 智能深度簡評與雷達圖 (lab_summary.js) ───
    'lab.t_recipe_quote': ['『{name}』', '"{name}"'],
    'lab.t_sig_recipes_two': ['直通頂尖料理 {chip1} 與 {chip2} 關鍵供料。', 'Target recipes: prime pipeline for {chip1} & {chip2}.'],
    'lab.t_sig_recipes_one': ['直通頂尖料理 {chip1} 關鍵供料。', 'Target recipe: prime pipeline for {chip1}.'],
    'lab.t_pts_unit': [' 分', ' pts'],
    'lab.t_sum_slowpoke_ok': [
      '戰略解鎖專門手：Lv.30 精準解鎖「美味尾巴」，圓滿達成全遊戲最高能量食材之戰略開圖使命！直通頂尖料理 {chip1} 與 {chip2} 關鍵供料，解鎖後可常駐作為後備庫存手。',
      'Strategic Unlock Specialist: Lv.30 unlocks "Slowpoke Tail", fulfilling the primary strategic mission of unlocking the highest-energy ingredient in Pokémon Sleep! Direct pipeline for {chip1} & {chip2}.'
    ],
    'lab.t_sum_slowpoke_fail': [
      '戰略定位失職：Lv.30 未能開出「美味尾巴」，喪失了呆呆獸家族核心戰略開圖價值，建議作為過渡替補或換糖。',
      'Fatal Strategic Flaw: Lv.30 fails to roll "Slowpoke Tail", missing the essential strategic unlock value of the Slowpoke family.'
    ],
    'lab.t_sum_berry_top': [
      '天花板級樹果砲台！解鎖第一神技「樹果數量S（樹果S）」配合極致幫忙速度加成，單次幫忙穩定產出 3 顆樹果，卡比獸能量滾雪球的最強主力。',
      'Top-Tier Berry Cannon! "Berry Finding S" combined with excellent Speed boosts produces 3 berries per help cycle, serving as the ultimate Snorlax energy engine.'
    ],
    'lab.t_sum_berry_bfs': [
      '畢業級樹果主力：已解鎖第一核心神技「樹果數量S（樹果S）」，單次產果直接 +1，具備極強的島嶼推分實力。',
      'Core Berry Anchor: Unlocked God-tier "Berry Finding S", providing +1 berry per cycle and delivering strong, reliable island pushing power.'
    ],
    'lab.t_sum_berry_future_bfs': [
      '未來潛力股：核心神技「樹果數量S（樹果S）」將於 Lv.{lv} 解鎖，建議作為重點種子培育，解鎖後產能將迎來決定性質變！',
      'High Potential Seed: "Berry Finding S" unlocks at Lv.{lv}. Recommended to prioritize training to unlock this game-changing leap in berry output!'
    ],
    'lab.t_sum_berry_speed': [
      '極限速攻流：雖缺乏「樹果數量S」，但憑藉「幫手獎勵 + 幫忙速度加成」大幅縮短全員幫忙間隔，適合作為優質團隊加速掛件與過渡主力。',
      'High-Speed Auxiliary: Lacks "Berry Finding S", but extreme speed kit (Helping Bonus + Speed buffs) makes it a valuable team accelerator and transitional anchor.'
    ],
    'lab.t_sum_berry_slow': [
      '致命減速：性格減幫忙速度（-7.5%）拖慢節奏，且未持有「樹果數量S」，產能難以支撐島嶼進度。',
      'Severely Handicapped: Speed Down nature directly cripples help cycles. Combined with no BFS, output is too low for competitive island production.'
    ],
    'lab.t_sum_berry_trans': [
      '過渡型樹果手：缺乏核心神技「樹果數量S」，單次僅能產出 2 顆樹果，產能上限受限，適合作為島嶼前期拓荒過渡。',
      'Transitional Berry Specialist: Lacks core "Berry Finding S", capping output at 2 berries per help. Suitable as an early island transitional placeholder.'
    ],
    'lab.t_sum_burst_top': [
      '天花板級樹果爆發砲台！「樹果遽增」主技能與「樹果數量S」完美結合，單次幫忙穩定產出加倍樹果，技能觸發更能引爆全隊巨額樹果能量（謎擬Q大成功翻倍爆發更強）！在喜愛樹果島嶼或樹果週（1.4倍加成）為頂尖衝分主力，勤勞收包可享極限產能。',
      'Top-Tier Berry Burst Cannon! "Berry Burst" combined with "Berry Finding S" yields double help berries and triggers explosive team berry surges (Mimikyu doubles on Great Success!). An apex island pusher for active collectors; 1.4x boosted during Buncha Berries events.'
    ],
    'lab.t_sum_burst_bfs': [
      '樹果遽增推進主力：具備「樹果數量S」大幅提升常態樹果產量，配合主技能隨機爆發隊友樹果，具備極佳的推分爆發力。建議勤勞收包並搭配主技能種子或技能機率副技能。',
      'Berry Burst Pusher: Equipped with "Berry Finding S" for high baseline berry generation, synergizing with Berry Burst procs for strong island push power. Regular collection recommended.'
    ],
    'lab.t_sum_burst_freq': [
      '高頻樹果遽增核心：主技能發動率卓越，能頻繁為卡比獸爆發樹果能量；若未來能解鎖樹果數量S或配合樹果週活動（1.4倍加成），將具備天花板級爆發上限！',
      'High-Frequency Berry Burst Core: Excellent main skill trigger rate triggers frequent berry surges directly into Snorlax. Unlocking BFS or leveling main skill offers enormous burst potential (1.4x during Berry Weeks).'
    ],
    'lab.t_sum_burst_base': [
      '樹果遽增技能型：主技能為「樹果遽增」，能瞬間爆發樹果能量，建議搭配主技能種子或技能機率副技能以提升發動次數。',
      'Berry Burst Specialist: Main skill "Berry Burst" provides instant team berry surges. Prioritize skill seeds and skill trigger subskills for maximum efficiency.'
    ],
    'lab.t_sum_healer_bad': [
      '致命硬傷：補師性格為減少主技能機率（-20%），全天期望回能次數嚴重不足，難以維持全隊 80% 以上極限活力運轉。',
      'Fatal Healer Flaw: Main Skill Trigger Down nature (-20%) cripples daily activation rate, failing to maintain team energy above the 80% speed threshold.'
    ],
    'lab.t_sum_healer_bfs_note': [
      '（注意：持有樹果S易過早滿包，睡前務必清空背包避免阻斷技能判定）。',
      ' (Note: BFS accelerates bag overflow; clear inventory before sleep to prevent blocked procs).'
    ],
    'lab.t_sum_healer_top': [
      '頂尖隊伍回能引擎！雙重技能發動機率加成，全天期望觸發 4~6 次以上，能牢牢鎖定全隊高活力上限，享受 2.2 倍極限幫忙速！{extraNote}',
      'Top-tier Team Healer Engine! High trigger rate guarantees 4-6 procs daily, locking the team at high energy for 2.2x maximum helping speed.{extraNote}'
    ],
    'lab.t_sum_healer_future': [
      '潛力補師：關鍵「技能機率提升M」將於 Lv.{lv} 解鎖，建議優先培育升級以構築全隊回能防線。',
      'Promising Healer: Core "Skill Trigger M" unlocks at Lv.{lv}. Prioritize leveling to establish reliable team energy coverage.'
    ],
    'lab.t_sum_healer_low': [
      '發動期望不足：缺乏主技能機率提升副技能或性格加成，發動頻率偏低，無法勝任穩定維持全隊活力的隊伍核心基石。',
      'Insufficient Trigger Rate: Lacks active Skill Trigger subskills or nature boost; healing frequency is too low to sustain all-day team vitality.'
    ],
    'lab.t_sum_healer_ok': [
      '及格團隊補師：具備穩健的發動頻率，能提供基礎活力續航，協助隊伍維持日間高水準工作效率。',
      'Qualified Team Healer: Decent trigger rate for stable energy support, helping the team maintain high daytime work efficiency.'
    ],
    'lab.t_sum_helper_top': [
      '同屬性純色隊終極放大器！主技能「幫手加速」單次發動可引爆全隊即時產出，隊伍中同屬性不同種類寶可夢越多倍率越高。神獸本體首重技能機率與持有上限防溢滿，而將樹果數量S交由「隊友」攜帶以最大化技能爆發收益！',
      'Mono-Type Team Amplifier: "Helper Boost" triggers instant team-wide production cycles, scaling higher with more unique same-type team members! Prioritizes Skill Triggers and Helping Bonus to avoid self-bag overflow, while teammates carry BFS to massively amplify output.'
    ],
    'lab.t_sum_helper_base': [
      '同屬性純色隊發動機：主技能「幫手加速」能帶動同屬性隊員進行多次額外幫忙。基礎發動率偏低（約2%），極度依賴技能機率副技能與主技能種子投入。',
      'Mono-Type Helper Specialist: "Helper Boost" triggers instant multi-helps for all same-type members. Skill trigger subskills and Main Skill Seeds are primary priorities.'
    ],
    'lab.t_sum_charge_hybrid_top': [
      '頂級雙修能量砲台！解鎖「能量填充 + 樹果數量S」雙修形態。在對應喜好樹果島嶼上（如電龍在發電廠、太陽伊布在湖畔、哥達鴨在海灘），為勤勞收包玩家提供極限級總能量期望（單次直傷數千 + 每次雙倍島嶼樹果）！放置時需注意及時清包以防滿包阻斷技能判定。',
      'Top-Tier Hybrid Charge Cannon! Unlocks the "Charge Strength + Berry Finding S" dual-track form. On favorite berry islands (e.g. Ampharos at Power Plant, Espeon at Lakeside, Golduck at Beach), active collectors achieve the ultimate theoretical energy ceiling (thousands in direct skill strength + double island berries)! Collect regularly to prevent bag overflow.'
    ],
    'lab.t_sum_charge_hybrid': [
      '雙修型單兵直傷手：持有「樹果數量S」提供可觀樹果副產能，配合主技能能量填充提供穩定分數進帳，建議高頻收包以防滿包偷吃阻斷技能。',
      'Hybrid Charge Producer: "Berry Finding S" provides high-value island berry yield alongside steady Charge Strength direct energy. High-frequency collection is recommended to prevent Sneaky Snacking from halting skill checks.'
    ],
    'lab.t_sum_charge_freq': [
      '強力單兵能量砲台：倚賴「能量填充」提供高額直傷分數，發動機率加成顯著，具備極佳的單兵獨立產分戰鬥力。',
      'High-Yield Energy Cannon: Leverages frequent "Charge Strength" activations for heavy single-target Snorlax point generation.'
    ],
    'lab.t_sum_charge_base': [
      '單兵能量手：主技能為直接提升卡比獸能量，依賴主技能等級與發動頻率支撐產能。',
      'Charge Strength Specialist: Provides steady direct Snorlax energy, depending primarily on skill trigger rate and main skill level.'
    ],
    'lab.t_sum_leg_psystrike': [
      '傳說樹果領域核心！專屬主技能「精神擊破」能展開樹果領域，全面提升特定屬性樹果能量，為全隊帶來跨維度的戰略爆發！',
      'Legendary Berry Field Engine! Signature move "Psystrike" deploys a Berry Field, massively multiplying specific berry yields for team-wide strategic breakthroughs.'
    ],
    'lab.t_sum_leg_decathlon': [
      '幻之十項全能戰術手！專屬主技能「十項全能」技能池深不可測，為全隊提供極具彈性的戰術補強與意外上限。',
      'Mythical All-Rounder! Signature move "Decathlon" draws from an unpredictable repertoire of master skills, serving as an adaptable wildcard.'
    ],
    'lab.t_sum_leg_dark': [
      '幻之惡系直傷爆發手！專屬主技能「夢魘」單次提供巨額卡比獸直傷能量，基礎速度快，為頂級獨立產分戰力。',
      'Mythical Dark Charge Burst! Signature move "Bad Dreams" unleashes massive direct energy points with outstanding base speed.'
    ],
    'lab.t_sum_tasty_top': [
      '料理大成功爆擊手：主技能「料理成功S」能不斷疊加下次料理的大成功機率，專為每週衝擊大師高階時引爆週末大餐（數十萬能量爆擊）的終極戰術組件！首重技能機率與持有上限，嚴禁樹果S阻斷判定。',
      'Premier Extra Tasty Specialist: High trigger rate stacks dish crit probability rapidly, tailor-made for exploding weekend master dishes with multi-hundred-thousand point bursts! Strictly avoid BFS to protect skill procs.'
    ],
    'lab.t_sum_tasty_base': [
      '料理大成功戰術手：疊加料理美味機率，專為週末大餐爆擊儲備機率，建議提高技能機率與持有上限。',
      'Tactical Extra Tasty Specialist: Stacks dish critical success chance to prepare for explosive cooking scores during event weeks.'
    ],
    'lab.t_sum_pot_top': [
      '極品戰術擴鍋手：具備優秀的主技能發動加成，能高頻擴充鍋子容量，專為週末衝擊頂級極限大菜（突破鍋子上限）而生！',
      'Premier Pot Expander: High main skill trigger rate expands pot size rapidly, tailor-made for breaking cooking limits on weekends!'
    ],
    'lab.t_sum_pot_base': [
      '戰術擴鍋專門：主技能「料理強化S」能擴充鍋容量，適合週末囤積鍋空間以衝擊極限大型食譜。',
      'Tactical Pot Specialist: Main skill "Cooking Power Up S" expands pot capacity for preparing high-tier recipes during event weeks.'
    ],
    'lab.t_sum_shard_top': [
      '夢之碎片頂級收割手：高頻發動夢之碎片主技能，在好眠日活動與糖果強化週是不可或缺的頂尖資金農夫！',
      'Premier Dream Shard Harvester: High trigger rate paired with Dream Shard subskills yields massive currency during Good Sleep Days and Candy Boost weeks!'
    ],
    'lab.t_sum_shard_base': [
      '夢之碎片專門手：主技能為直接獲取夢之碎片，為後期高昂的寶可夢升級糖果消耗提供資金支持。',
      'Dream Shard Specialist: Main skill provides direct Dream Shards, crucial for sustaining high late-game candy power-up costs.'
    ],
    'lab.t_sum_ingskill_top': [
      '應急食材爆發中樞：高額技能發動率能瞬間填補龐大食材庫存，化解高階料理缺料危機，是食材告急時的最佳急救隊員！',
      'Rapid Stockpile Emergency Support: High trigger rate pours abundant random ingredients into inventory, instantly curing recipe ingredient shortages!'
    ],
    'lab.t_sum_ingskill_base': [
      '應急食材補給手：主技能為獲取額外隨機食材，能輔助日常烹飪食材供給。',
      'Ingredient Draw Specialist: Main skill fetches bonus random ingredients to support daily kitchen consumption.'
    ],
    'lab.t_sum_metronome': [
      '隨機揮指戰術手：能隨機發動全遊戲主技能，具備極高趣味性與意外上限，在日常探索中常有驚喜表現。',
      'Wildcard Metronome Specialist: Triggers unpredictable random skills across the game, delivering high excitement and unexpected score leaps.'
    ],
    'lab.t_sum_skill_bad': [
      '致命缺陷：性格減少主技能發動機率（-20%），嚴重閹割核心發動頻率，不符技能型定位。',
      'Fatal Specialty Flaw: Nature reduces Main Skill Trigger (-20%), severely crippling core activation frequency.'
    ],
    'lab.t_sum_skill_anchor_future': [
      '專精技能主力：當前技能發動表現活躍，且後續 Lv.{lv} 仍有技能提升空間，戰術運轉流暢。',
      'Specialized Skill Anchor: Strong active skill trigger frequency, with further performance leaps upon reaching Lv.{lv}.'
    ],
    'lab.t_sum_skill_anchor': [
      '專精技能主力：優質的技能機率加成確保了穩定的觸發頻率，能充分發揮技能專長優勢。',
      'Specialized Skill Anchor: Excellent skill trigger bonuses ensure high activation frequency for stable specialty performance.'
    ],
    'lab.t_sum_skill_future': [
      '潛力技能手：關鍵「技能機率提升M」將於 Lv.{lv} 解鎖，建議優先培育升級以釋放核心潛力。',
      'Future Skill Prospect: Core "Skill Trigger M" unlocks at Lv.{lv}. Prioritize leveling to unleash true skill potential.'
    ],
    'lab.t_sum_skill_base': [
      '常規技能手：技能觸發率處於基準線，適合作為特定情境替補或過渡成員。',
      'Standard Skill Specialist: Baseline skill trigger rate; suitable as a situational support or transitional pick.'
    ],
    'lab.t_sum_ing_bad': [
      '致命短板：性格減少食材發現率（-20%），產出頻繁被樹果稀釋，極難穩定供應主力食譜所需食材，不建議投入過多資源。',
      'Fatal Specialty Flaw: Nature reduces Ingredient Finding (-20%), causing frequent berry dilution and unstable cooking supply. Not recommended for major investment.'
    ],
    'lab.t_sum_ing_aaa': [
      '搭配極品純色 AAA 食材配置，特定食材產量高度集中。',
      ' Features pure mono-ingredient (AAA) spread for maximum focused output.'
    ],
    'lab.t_sum_ing_abb': [
      '搭配強勢 ABB 雙色配置，二階與三階食材量產能力卓越。',
      ' Features strong ABB dual spread, excelling in mid-to-late advanced ingredient yield.'
    ],
    'lab.t_sum_ing_abc': [
      '三色 ABC 雜色配置略微稀釋單項食材產量。',
      ' Split ABC spread dilutes single ingredient yield.'
    ],
    'lab.t_sum_ing_hybrid_inv': [
      '極品雙修食材手！食材機率大幅提升搭配「樹果數量S」與「持有上限提升」，食材爆發力極強且兼顧頂級樹果副產能！{recipePhrase}',
      'Top Hybrid Specialist: Active "Ingredient Finder M" backed by BFS and Inventory Up provides exceptional food yields with massive bonus berries.{recipePhrase}'
    ],
    'lab.t_sum_ing_hybrid_noinv': [
      '高爆發雙修型：食材機率優異並持有「樹果數量S」，但缺乏持有上限容易在睡眠期間提早滿包阻斷產料，建議勤勞收成。{recipePhrase}',
      'High-Burst Hybrid: Excellent ingredient rate and BFS provide huge dual yield, but inventory caps fast overnight—collect regularly.{recipePhrase}'
    ],
    'lab.t_sum_ing_top': [
      '頂級食材供應中樞！高額食材發現率確保了穩定龐大的料理供應，做大菜的最佳後勤基石。{recipePhrase}{ingSpreadDesc}',
      'Premier Kitchen Anchor! High ingredient finding rate ensures abundant cooking supply for top recipes.{recipePhrase}{ingSpreadDesc}'
    ],
    'lab.t_sum_ing_future': [
      '潛力食材手：關鍵「食材機率提升M」將於 Lv.{lv} 解鎖，建議優先培育升級以構築主力供貨能力。{recipePhrase}',
      'Future Ingredient Prospect: Core "Ingredient Finder M" unlocks at Lv.{lv}. Prioritize leveling to establish reliable kitchen supply.{recipePhrase}'
    ],
    'lab.t_sum_ing_speed': [
      '幫速彌補型：雖缺乏直接食材機率提升，但憑藉優良的幫忙速度維持了合格的基礎供貨，適合作為實用過渡。{recipePhrase}',
      'Speed-Driven Producer: Lacks direct ingredient finder boost, but high helping speed compensates to provide acceptable general output.{recipePhrase}'
    ],
    'lab.t_sum_ing_low': [
      '缺乏食材爆發力：前中期未持有食材機率加成或顯著幫速，產量難以滿足高階大型料理（如彈跳咖哩烏龍麵、大塊滿滿熱水沙拉等頂級大菜）的消耗需求。{recipePhrase}',
      'Lacks Ingredient Output: Missing ingredient finder and speed boosts; yields are insufficient to sustain demanding high-tier dishes.{recipePhrase}'
    ],
    'lab.t_sum_ing_solid': [
      '穩健食材供應手：供貨節奏穩定，足以勝任日常食譜輪替與食材儲備。{recipePhrase}{ingSpreadDesc}',
      'Solid Ingredient Provider: Steady supply for regular meals, serving reliably in daily cooking rotations.{recipePhrase}{ingSpreadDesc}'
    ],
    'lab.t_sum_fallback': [
      '{grade} 級（{score}分）- 基礎素質均衡，適合作為隊伍實用成員。',
      '{grade} Grade ({score} pts) - Reliable team member with balanced baseline performance.'
    ],

    // ─── 隊伍模擬與最佳化 (lab_team_calc.js) ───
    'lab.t_rank_basic': ['普通 {n}', 'Basic {n}'],
    'lab.t_rank_great': ['進階 {n}', 'Great {n}'],
    'lab.t_rank_ultra': ['超級 {n}', 'Ultra {n}'],
    'lab.t_rank_master': ['大師 {n}', 'Master {n}'],
    'lab.t_toast_opt_recipe': [
      '已自動為【{islandName}】依目標料理【{recipeName}】配置單日覆蓋最佳食材陣容！',
      'Team optimized for target recipe: {recipeName} on {islandName} (Daily Coverage)!'
    ],
    'lab.t_toast_opt_strat': [
      '已自動為【{islandName}】推薦【{stratName}】（料理目標：{cookName}）！',
      'Team optimized: {stratName} on {islandName} ({cookName})!'
    ],
    'lab.t_strat_balanced': ['綜合隊', 'Balanced'],
    'lab.t_strat_berries': ['樹果隊', 'Berry-Focused'],
    'lab.t_strat_ingredients': ['食材隊', 'Ingredient-Focused'],
    'lab.t_strat_skills': ['技能隊', 'Skill-Focused'],
    'lab.t_cook_curry': ['咖哩/濃湯', 'Curry'],
    'lab.t_cook_salad': ['沙拉', 'Salad'],
    'lab.t_cook_dessert': ['點心/飲料', 'Dessert'],
    'lab.t_list_sep': ['、', ', '],
    'lab.t_toast_reroll_gg': [
      '萌綠之島喜愛樹果已隨機刷新：{berries}！',
      'Greengrass favored berries rerolled: {berries}'
    ],

    // ─── 挑選彈窗 (lab_team_picker.js) ───
    'lab.t_toast_dup_compare': ['該寶可夢已在對比選手名單中，無法重複選擇！', 'This Pokémon is already selected in comparison!'],
    'lab.t_picker_no_recipe': ['未找到符合條件的料理', 'No matching recipes found'],
    'lab.t_pots_unit': ['格', ' Pots'],
    'lab.t_current_badge': ['當前', 'Current'],
    'lab.t_all': ['全部', 'All'],
    'lab.t_all_ings': ['全部食材', 'All Ingredients'],
    'lab.t_all_berries': ['全部樹果', 'All Berries'],
    'lab.t_picker_recipe_title': ['挑選目標料理', 'Select Target Recipe'],
    'lab.t_dishes_unit': ['道料理', 'Dishes'],
    'lab.t_picker_recipe_search_ph': ['搜尋料理名稱或所需食材...', 'Search recipe name or ingredient...'],
    'lab.t_ingr_colon': ['食材:', 'Ingr:'],
    'lab.t_picker_title_team': ['挑選隊員 (隊員槽位 {slot})', 'Select Member for Slot {slot}'],
    'lab.t_picker_title_growth': ['挑選培育精算對象', 'Select Pokémon for Growth & Seeds Calculation'],
    'lab.t_picker_title_compare': ['挑選選手 {letter}', 'Select Pokémon for Player {letter}'],
    'lab.t_picker_no_pkm': ['倉庫中未找到符合條件的寶可夢', 'No matching Pokémon found in Box'],
    'lab.t_locked_paren': [' (未解鎖)', ' (Locked)'],
    'lab.t_already_compare_title': ['已在對比選手中', 'Already in comparison'],
    'lab.t_in_compare_badge': ['已在對比中', 'In Comparison'],
    'lab.t_picker_pkm_search_ph': ['搜尋寶可夢暱稱或編號...', 'Search nickname or Dex No...'],
    'lab.t_filter_fav': ['喜愛樹果', 'Favored'],
    'lab.t_filter_berries': ['樹果型', 'Berries'],
    'lab.t_filter_ings': ['食材型', 'Ingredients'],
    'lab.t_filter_skills': ['技能型', 'Skills'],
    'lab.t_berry_colon': ['樹果:', 'Berry:'],

    // ─── 幫手組隊 UI (lab_team_ui.js) ───
    'lab.t_gg_berries_title': ['萌綠之島本週喜愛樹果 (可自由自選):', 'Greengrass Favored Berries (Customizable):'],
    'lab.t_gg_berries_sub': ['自選本週 3 種喜愛樹果，產能與推薦即時享有 2x 能量加成', 'Select 3 favored berries for this week (2x energy boost)'],
    'lab.t_reroll_title': ['從 18 種樹果隨機刷新 3 種', 'Reroll 3 random berries from 18'],
    'lab.t_reroll_btn': ['隨機擲骰', 'Random Reroll'],
    'lab.t_roll_build_title': ['隨機抽出 3 種樹果並立即自動推薦最佳陣容', 'Reroll 3 random berries and immediately auto-optimize team'],
    'lab.t_roll_build_btn': ['擲骰並自動配隊', 'Roll & Build'],
    'lab.t_pot_ok': ['容量充裕', 'Capacity OK'],
    'lab.t_pot_short': ['鍋容量不足', 'Pot Short'],
    'lab.t_pot_size_label': ['鍋子容量:', 'Pot Size:'],
    'lab.t_pot_dec_title': ['鍋容量 -3', 'Decrease Pot Size by 3'],
    'lab.t_pot_base_title': ['基礎鍋容量: {size}', 'Base Pot Size: {size}'],
    'lab.t_pot_inc_title': ['鍋容量 +3', 'Increase Pot Size by 3'],
    'lab.t_pot_sunday_title': ['週日特別擴鍋：料理鍋容量 2 倍', 'Sunday Pot Expansion: 2x Pot Capacity'],
    'lab.t_pot_sunday_btn': ['週日2倍', 'Sunday 2x'],
    'lab.t_pot_camp_title': ['好露營券：料理鍋容量 +50%', 'Good Camp Ticket: +50% Pot Capacity'],
    'lab.t_pot_camp_btn': ['好露營券(+50%)', 'Camp +50%'],
    'lab.t_pot_effective_label': ['實際容納:', 'Effective:'],
    'lab.t_team_focus_label': ['隊伍類型:', 'Team Focus:'],
    'lab.t_pill_berries': ['樹果隊', 'Berries'],
    'lab.t_pill_ingredients': ['食材隊', 'Ingredients'],
    'lab.t_pill_skills': ['技能隊', 'Skills'],
    'lab.t_pill_recipe': ['目標料理', 'Target Recipe'],
    'lab.t_target_dish_label': ['目標料理:', 'Target Dish:'],
    'lab.t_click_to_change': ['點擊更換', 'Click to change'],
    'lab.t_change': ['更換', 'Change'],
    'lab.t_cooking_goal_label': ['料理種類:', 'Cooking Goal:'],
    'lab.t_aura_helping_title': ['全體幫手速度 +{pct}%', 'Team Helping Speed +{pct}%'],
    'lab.t_aura_helping': ['幫手獎勵', 'Helping Bonus'],
    'lab.t_aura_energy_title': ['全體睡眠活力回復 +{pct}%', 'Team Energy Recovery +{pct}%'],
    'lab.t_aura_energy': ['活力回復獎勵', 'Energy Recovery'],
    'lab.t_aura_sleepexp_title': ['全體睡眠EXP +{pct}%', 'Team Sleep EXP +{pct}%'],
    'lab.t_aura_sleepexp': ['睡眠EXP獎勵', 'Sleep EXP'],
    'lab.t_aura_researchexp_title': ['研究EXP +{pct}%', 'Research EXP +{pct}%'],
    'lab.t_aura_researchexp': ['研究EXP獎勵', 'Research EXP'],
    'lab.t_aura_dreamshard_title': ['夢之碎片 +{pct}%', 'Dream Shards +{pct}%'],
    'lab.t_aura_dreamshard': ['夢之碎片獎勵', 'Dream Shard'],
    'lab.t_auras_bar_label': ['隊伍全體光環彙總:', 'Team Shared Bonuses:'],
    'lab.t_auras_empty': ['目前隊內無全體加成光環 (個人特化陣容)', 'No team bonuses active (personal builds)'],
    'lab.t_slot_empty_title': ['點擊挑選隊員', 'Click to select team member'],
    'lab.t_slot_empty_text': ['點擊挑選隊員', 'Select Team Member'],
    'lab.t_skill_short': ['技能', 'Skill'],
    'lab.t_aura_team_shared': ['全體隊伍加成', 'Team Shared Bonus'],
    'lab.t_aura_locked_until': ['未解鎖 · Lv.{lv}', 'Locked until Lv.{lv}'],
    'lab.t_solo_spec_title': ['個人特化專精：副技能均為個人加成，無全隊光環', 'Individual Specialist: Subskills focus on personal performance rather than whole team'],
    'lab.t_solo_spec': ['個人專精', 'Solo Specialist'],
    'lab.t_mint_short': ['薄荷', 'Mint'],
    'lab.t_replace': ['更換', 'Replace'],
    'lab.t_daily_berry_energy_title': ['每日樹果能量', 'Daily berry energy'],
    'lab.t_energy_pts': ['能量', 'pts'],
    'lab.t_ing_surplus_paren': [' (三餐自給充裕)', ' (Daily Self-Sufficient)'],
    'lab.t_ing_synergy_paren': [' (料理契合)', ' (Recipe Synergy)'],
    'lab.t_supply_surplus': ['充裕', 'Surplus'],
    'lab.t_supply_deficit': ['缺口', 'Deficit'],
    'lab.t_supply_meal_title': ['單餐需求', 'Single meal requirement'],
    'lab.t_supply_meal_lbl': ['每餐:', 'Meal:'],
    'lab.t_supply_daily_title': ['每日 3 餐總需求', 'Daily 3-meal total demand'],
    'lab.t_supply_daily_lbl': ['日需:', 'Daily:'],
    'lab.t_supply_yield_title': ['隊伍每日預估產出', 'Team estimated daily harvest'],
    'lab.t_supply_yield_lbl': ['日產:', 'Yield:'],
    'lab.t_supply_satisfied': ['100% 達成 · 可完全自給自足', '100% Self-Sufficient'],
    'lab.t_supply_overall': ['全體達成率: {pct}%', 'Overall: {pct}%'],
    'lab.t_supply_pots_meta': ['格鍋容量', 'Pots'],
    'lab.t_supply_base_energy_meta': ['基礎能量', 'Base Energy'],
    'lab.t_supply_board_sub': ['目標料理食材供需看板 · 精算每日 3 餐食材缺口與隊伍自給自足率', 'Target Recipe Ingredient Supply vs Daily Demand Dashboard (3 Meals/Day)'],
    'lab.t_change_recipe_btn': ['更換目標料理', 'Change Recipe'],
    'lab.t_favored_berries_lbl': ['喜愛樹果 (2x 能量):', 'Favored Berries (2x Power):'],
    'lab.t_est_daily_total': ['預估每日能量總產出', 'Estimated Daily Total Energy'],
    'lab.t_projected_rank_title': ['依據每日產能 x7 預估週日卡比獸可達階級', 'Estimated Sunday Snorlax Rank at 7x Daily Energy'],
    'lab.t_projected_rank_lbl': ['預估週日卡比獸階級: ', 'Projected Sunday Snorlax Rank: '],
    'lab.t_pts_per_day': ['能量/日', 'pts/day'],
    'lab.t_chip_berry': ['樹果: ', 'Berry: '],
    'lab.t_chip_cooking': ['料理 (3餐): ', 'Cooking (3 meals): '],
    'lab.t_chip_skill': ['技能: ', 'Skill: '],
    'lab.t_metric_sub': [
      '依據【{islandName}】喜愛樹果加成、每日 3 餐料理產能與主技能發動綜合精算。',
      'Comprehensive simulation based on {islandName} 2x berry power, 3-meal cooking synergy, and direct skill triggers.'
    ],
    'lab.t_est_daily_ings': ['預估每日食材總產量', 'Daily Ingredients Harvest'],
    'lab.t_items_per_day': ['個/日', 'items/day'],
    'lab.t_no_ings_yet': ['尚無食材產出', 'No ingredients yet']
  });
  const TYPE_SVG_PATHS = {
    bug: '<path clip-rule="evenodd" d="m342.198.501279c.373-.5317158 1.105-.660937 1.637-.288625l36.354 25.455546c.532.3723.661 1.1051.289 1.6368l-50.599 72.2623c24.599 7.8587 41.358 16.3357 41.358 16.3357s-40.964 70.462-110.443 70.462-118.85-65.672-118.85-65.672 17.506-11.172 43.456-20.7539l-55.5-66.1415c-.417-.4973-.352-1.2386.145-1.6558l33.997-28.52715c.498-.41723 1.239-.35238 1.656.14487l70.272 83.74688c6.017-.6806 12.147-1.061 18.333-1.061 8.891 0 17.771.6759 26.44 1.8229zm13.746 189.200721c18.541-13.242 46.597-47.804 46.597-47.804s71.664 56.79 71.664 177.206c0 120.415-123.896 192.888-123.896 192.888s-59.195-59.781-73.727-135.562c-14.531-75.781 21.496-159.927 21.496-159.927s39.324-13.559 57.866-26.801zm-199.683 0c-18.541-13.242-46.597-47.804-46.597-47.804s-71.664 56.79-71.664 177.206c0 120.415 123.896 192.888 123.896 192.888s59.195-59.781 73.727-135.562c14.531-75.781-21.496-159.927-21.496-159.927s-39.324-13.559-57.866-26.801z" fill="currentColor" fill-rule="evenodd"/>',
    dark: '<path fill-rule="evenodd" clip-rule="evenodd" d="M229.379 452.85C239.106 454.339 249.068 455.111 259.212 455.111C367.214 455.111 454.767 367.558 454.767 259.556C454.767 151.553 367.214 64 259.212 64C251.966 64 244.811 64.3941 237.77 65.1621C291.345 105.751 326.767 176.062 326.767 256C326.767 340.04 287.616 413.44 229.379 452.85ZM255.656 512C397.041 512 511.656 397.385 511.656 256C511.656 114.615 397.041 0 255.656 0C114.271 0 -0.34375 114.615 -0.34375 256C-0.34375 397.385 114.271 512 255.656 512Z" fill="currentColor"/>',
    dragon: '<path fill-rule="evenodd" clip-rule="evenodd" d="M280.702 254.881C284.172 252.765 287.116 248.331 289.49 243.403C320.735 256.173 342.692 286.349 342.692 321.54C342.692 368.29 303.942 406.189 256.142 406.189C236.52 406.189 218.423 399.802 203.906 389.039C199.144 386.784 195.226 384.618 192.02 382.845C187.047 380.096 183.786 378.293 181.744 378.575C175.775 379.398 177.508 384.89 179.083 389.879C180.152 393.268 181.149 396.425 179.606 397.727C177.992 399.091 172.764 394.106 166.655 388.282C158.339 380.353 148.391 370.868 143.7 373.717C139.991 375.97 143.592 382.081 148 389.561L148.327 390.116C150.189 393.278 152.347 396.498 154.316 399.436C158.319 405.407 161.543 410.219 159.93 411.033C157.98 412.017 144.394 402.847 132.945 390.116C128.526 385.203 124.246 379.877 120.268 374.928L120.268 374.927C111.561 364.093 104.307 355.068 100.235 356.137C95.3365 357.423 99.0421 367.527 104.487 377.25C107.033 381.797 110.028 386.427 112.621 390.436L112.621 390.437C116.654 396.671 119.715 401.402 118.605 401.984C117.107 402.767 103.926 389.914 94.9734 373.717C89.6559 364.096 85.1909 353.464 81.5761 344.857C77.656 335.522 74.7359 328.569 72.8131 327.869C66.1325 325.438 66.1325 339.059 68.8119 358.718C69.1614 361.283 69.6819 363.973 70.3228 366.712C96.307 450.785 176.128 512 270.567 512C386.084 512 479.728 420.412 479.728 307.432C479.728 199.9 394.899 111.747 287.12 103.494C287.256 98.4284 289.9 88.383 289.9 88.383C289.9 88.383 308.927 42.3472 309.933 32.5099C309.999 31.857 310.078 31.1475 310.163 30.3919C311.348 19.7629 313.553 0 296.551 0C287.471 0 283.249 6.75464 278.42 14.4799L278.42 14.48C276.566 17.4457 274.622 20.5545 272.28 23.479C255.412 44.5436 227.048 70.8488 210.965 84.8631C176.971 114.484 143.619 138.828 124.167 153.026L124.167 153.026L124.166 153.027C115.319 159.484 109.348 163.843 107.5 165.644C93.574 179.22 43.6418 269.286 43.6418 269.286C43.6418 269.286 27.4943 298.182 33.2338 304.043C38.9733 309.903 52.8141 308.56 52.8141 308.56C52.8141 308.56 238.755 265.903 255.402 262.539C259.884 261.633 263.048 261.11 265.477 260.709C272.072 259.62 273.256 259.424 280.702 254.881ZM149.235 200.064C139.254 209.551 122.701 232.196 122.701 232.196C122.701 232.196 153.465 234.091 170.408 217.986C187.352 201.88 183.47 174.433 183.47 174.433C183.47 174.433 159.215 190.577 149.235 200.064Z" fill="currentColor"/>',
    electric: '<path fill-rule="evenodd" clip-rule="evenodd" d="M152.56 0.583659C152.461 0.29796 152.674 0 152.976 0H332.805C332.998 0 333.169 0.125587 333.226 0.309782L415.824 267.171C415.911 267.454 415.7 267.741 415.403 267.741H295.684C295.538 267.741 295.433 267.88 295.473 268.021L364.135 509.726C364.269 510.195 363.654 510.501 363.361 510.111L96.5295 155.267C96.3115 154.977 96.5184 154.563 96.881 154.563H205.536C205.687 154.563 205.793 154.414 205.743 154.271L152.56 0.583659Z" fill="currentColor"/>',
    fairy: '<path fill-rule="evenodd" clip-rule="evenodd" d="M102.726 405.978L184.848 382.166L255.778 511.857C255.871 512.025 256.112 512.025 256.204 511.857L327.134 382.166L409.257 405.978C409.441 406.031 409.612 405.86 409.557 405.676L385.741 325.179L511.856 256.204C512.025 256.112 512.025 255.871 511.857 255.779L384.702 186.235L409.557 102.225C409.612 102.041 409.441 101.87 409.257 101.923L325.208 126.294L256.204 0.126188C256.112 -0.0420597 255.871 -0.0420644 255.779 0.126184L186.775 126.294L102.726 101.923C102.542 101.87 102.371 102.041 102.426 102.225L127.281 186.235L0.126188 255.779C-0.0420597 255.871 -0.0420644 256.112 0.126184 256.204L126.241 325.179L102.426 405.676C102.371 405.86 102.542 406.031 102.726 405.978ZM166.452 256.876L224.631 288.695L256.45 346.873C256.542 347.042 256.784 347.042 256.876 346.873L288.695 288.695L346.873 256.876C347.041 256.784 347.041 256.542 346.873 256.45L288.695 224.631L256.876 166.453C256.784 166.284 256.542 166.284 256.45 166.453L224.631 224.631L166.452 256.45C166.284 256.542 166.284 256.784 166.452 256.876Z" fill="currentColor"/>',
    fighting: '<path fill-rule="evenodd" clip-rule="evenodd" d="M88.2336 42.5656C94.4299 18.1014 116.593 0 142.983 0C162.778 0 180.195 10.1847 190.279 25.6H206.792C217.051 15.0716 231.384 8.53333 247.245 8.53333C270.499 8.53333 290.471 22.5882 299.129 42.6667H312.954C321.617 37.2585 331.853 34.1333 342.818 34.1333C366.073 34.1333 386.044 48.1882 394.702 68.2667H432.297C432.618 68.2667 432.919 68.3532 433.178 68.5041C434.895 68.347 436.634 68.2667 438.391 68.2667C469.582 68.2667 494.866 93.5514 494.866 124.742V294.086L494.867 294.4L494.866 294.714V297.153C494.866 298.186 494.838 299.215 494.782 300.239C491.384 417.717 385.749 512 255.933 512C123.974 512 17 414.577 17 294.4C17 236.391 41.9249 183.683 82.5535 144.675C82.4522 201.228 83.4074 259.694 87.8107 258.691C99.6011 256.003 90.3891 80.8395 88.2336 42.5656Z" fill="currentColor"/>',
    fire: '<path fill-rule="evenodd" clip-rule="evenodd" d="M352.258 395.394C358.584 372.263 346.305 324.71 346.305 324.71C346.305 324.71 337.399 363.449 323.483 377.767C311.611 389.98 297.066 398.451 276.206 400.677C293.261 392.393 304.99 375.12 304.99 355.155C304.99 327.129 281.878 304.409 253.368 304.409C224.858 304.409 201.745 327.129 201.745 355.155C201.745 362.809 203.47 370.068 206.557 376.576C188.725 362.37 185.921 339.594 185.921 339.594C185.921 339.594 166.009 422.264 220.875 461.152C275.74 500.04 383.219 466.614 383.219 466.614C383.219 466.614 229.41 574.837 115.436 457.05C17.2568 355.584 89.8111 222.003 89.8111 222.003C89.8111 222.003 86.6777 234.395 86.6777 248.78C86.6777 263.165 94.477 274.11 94.477 274.11C94.477 274.11 117.742 225.071 135.848 205.128C152.984 186.254 174.465 170.946 193.019 157.724C207.301 147.546 219.849 138.604 227.343 130.223C268.62 84.0687 243.311 0 243.311 0C243.311 0 289.841 41.02 302.831 93.9978C307.783 114.192 304.597 137.169 301.749 157.716C297.125 191.072 293.388 218.025 326.793 216.276C380.775 213.449 333.866 130.223 333.866 130.223C333.866 130.223 456.318 194.583 447.17 307.145C438.021 419.707 313.324 445.297 313.324 445.297C313.324 445.297 345.931 418.525 352.258 395.394Z" fill="currentColor"/>',
    flying: '<path fill-rule="evenodd" clip-rule="evenodd" d="M178.712 477.733C253.715 477.733 317.927 436.048 344.436 376.956C344.76 376.235 238.007 404.699 241.411 394.637C242.931 390.144 308.371 366.238 356.048 338.354C383.451 322.327 396.07 288.4 396.07 288.4C396.07 288.4 349.903 310.815 326.564 316.501C279.532 327.961 238.131 326.727 238.131 325.533C238.131 322.951 306.876 309.889 402.424 251.664C447.367 224.277 459.574 177.103 459.574 177.103C459.574 177.103 410.163 206.535 380.293 216.252C309.457 239.295 244.815 246.239 244.815 243.121C244.815 236.445 301.702 220.802 362.016 191.577C393.376 176.382 420.535 156.53 452.008 134.453C503.506 98.332 511.999 34 511.999 34C511.999 34 461.207 66.7601 436.42 77.6394C334.141 122.531 243.829 146.079 178.712 151.177C80.416 158.873 0 227.456 0 316.501C0 405.547 80.0119 477.733 178.712 477.733Z" fill="currentColor"/>',
    ghost: '<path fill-rule="evenodd" clip-rule="evenodd" d="M368.952 510.227C322.769 512.591 269.896 512.591 251.928 510.227C111.77 491.788 0 389.313 0 250.8C0 112.287 114.615 0 256 0C397.385 0 512 112.287 512 250.8C512 315.221 487.207 373.969 446.46 418.387C435.395 430.448 450.577 438.908 466.002 447.504C481.13 455.935 496.492 464.496 487.564 476.712C477.726 490.173 424.392 507.389 368.952 510.227ZM220 219.45C220 241.092 202.091 258.637 180 258.637C157.909 258.637 140 241.092 140 219.45C140 204.935 148.055 192.264 160.024 185.491C160.713 204.362 176.229 219.449 195.269 219.449H220C220 219.449 220 219.45 220 219.45ZM343.976 185.491C343.287 204.362 327.771 219.449 308.731 219.449H284C284 219.449 284 219.45 284 219.45C284 241.092 301.909 258.637 324 258.637C346.091 258.637 364 241.092 364 219.45C364 204.935 355.945 192.264 343.976 185.491Z" fill="currentColor"/>',
    grass: '<path clip-rule="evenodd" d="m97.4121 440.649c-1.7574-1.653-3.4954-3.338-5.2132-5.056-90.68455-90.684-90.68453-237.713 0-328.397 90.6841-90.6849 379.6401-96.7516 379.6401-96.7516s39.442 334.4646-51.242 425.1486c-80.54 80.54-205.522 89.55-296.005 27.031l72.908-89.471 116.55-25.163-95.139-9.511 60.462-61.562 68.824-15.077-54.422-16.117 54.422-98.176-77.41 86.828-29.893-42.183 10.523 69.648-53.917 60.782-24.993-76.9v102.268z" fill="currentColor" fill-rule="evenodd"/>',
    ground: '<path fill-rule="evenodd" clip-rule="evenodd" d="M112.764 439.754C112.625 439.754 112.528 439.617 112.574 439.486L243.289 70.134C243.318 70.0537 243.394 70 243.479 70H383.021C383.106 70 383.183 70.0541 383.211 70.1349L511.987 439.487C512.032 439.618 511.935 439.754 511.797 439.754H116.692H112.764ZM0.201306 441.199C0.0609122 441.199 -0.0362852 441.059 0.0129607 440.928L97.3526 181.056C97.3821 180.977 97.4571 180.925 97.541 180.925H182.118C182.258 180.925 182.355 181.064 182.307 181.195L88.1823 441.067C88.1535 441.146 88.0779 441.199 87.9932 441.199H0.201306Z" fill="currentColor"/>',
    ice: '<path fill-rule="evenodd" clip-rule="evenodd" d="M384.304 39.0418L385.879 177.392L265.209 235.319L263.721 104.69L384.304 39.0418Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M505.269 257.047L385.814 325.374L266.288 256.939L385.752 194.187L505.269 257.047Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M245.04 257.047L125.585 325.374L6.05861 256.939L125.523 194.187L245.04 257.047Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M124.243 38.4753L248.229 99.881L245.059 233.697L127.993 175.719L124.243 38.4753Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M387.678 473.525L263.692 412.119L266.862 278.302L383.928 336.281L387.678 473.525Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M128.525 474.77L126.949 336.42L247.62 278.493L249.108 409.121L128.525 474.77Z" fill="currentColor"/>',
    normal: '<path fill-rule="evenodd" clip-rule="evenodd" d="M481 256C481 380.264 380.264 481 256 481C131.736 481 31 380.264 31 256C31 131.736 131.736 31 256 31C380.264 31 481 131.736 481 256ZM384.571 256C384.571 327.008 327.008 384.571 256 384.571C184.992 384.571 127.429 327.008 127.429 256C127.429 184.992 184.992 127.429 256 127.429C327.008 127.429 384.571 184.992 384.571 256Z" fill="currentColor"/>',
    poison: '<path fill-rule="evenodd" clip-rule="evenodd" d="M427.821 393.449C479.524 352.108 512 292.376 512 225.95C512 101.161 397.385 0 256 0C114.615 0 0 101.161 0 225.95C0 289.978 30.1737 347.786 78.6553 388.901C75.7171 399.046 74.1052 410.081 74.1052 421.62C74.1052 471.535 104.267 512 141.474 512C165.65 512 186.852 494.915 198.737 469.254C210.622 494.915 231.824 512 256 512C278.038 512 297.604 497.804 309.895 475.857C322.186 497.804 341.752 512 363.789 512C400.996 512 431.158 471.535 431.158 421.62C431.158 411.784 429.986 402.314 427.821 393.449ZM404.211 230.431C404.211 293.785 336.346 345.144 252.632 345.144C168.917 345.144 101.053 293.785 101.053 230.431C101.053 167.077 168.917 115.718 252.632 115.718C336.346 115.718 404.211 167.077 404.211 230.431Z" fill="currentColor"/>',
    psychic: '<path fill-rule="evenodd" clip-rule="evenodd" d="M455.925 425.184C455.925 425.184 391.365 476.963 262.893 455.536C165.423 439.279 113.437 331.833 113.437 274.079C113.437 137.149 214.783 105.988 283.3 105.988C351.816 105.988 396.513 172.788 396.513 224.508C396.513 276.228 359.933 321.466 303.006 321.466C246.08 321.466 229.22 281.501 229.22 244.758C229.22 208.016 258.947 195.071 286.058 195.071C313.169 195.071 322.452 218.217 322.452 238.11C322.452 258.004 307.017 265.128 294.143 265.128C281.269 265.128 279.996 258.633 275.069 251.807C270.141 244.982 281.353 219.146 262.893 219.146C244.433 219.146 240.992 248.847 240.992 248.847C240.992 248.847 247.722 306.18 303.006 305.191C358.291 304.201 384.518 261.461 376.896 219.146C369.274 176.83 328.207 131.865 256.133 140.951C184.059 150.037 154.632 222.861 167.603 300.685C180.574 378.51 273.807 423.602 347.112 407.379C420.418 391.156 493.429 338.086 493.429 203.533C493.429 68.9789 376.896 -11.9002 237.941 1.42913C98.9859 14.7584 12.729 136.242 18.2502 282.207C23.7714 428.172 162.275 507.669 279.394 511.766C396.513 515.864 468.312 448.067 468.312 448.067C468.312 448.067 484.459 433.668 478.128 422.424C471.798 411.18 455.925 425.184 455.925 425.184Z" fill="currentColor"/>',
    rock: '<path fill-rule="evenodd" clip-rule="evenodd" d="M395.138 244.757C395.109 244.717 395.097 244.667 395.105 244.618L427.769 54.1518C427.784 54.0641 427.861 54 427.949 54H438.287C438.367 54 438.437 54.0517 438.461 54.1277L512.051 287.131C512.074 287.203 512.049 287.283 511.989 287.33L457.73 329.693C457.649 329.756 457.532 329.74 457.471 329.657L395.138 244.757ZM-1 371.022C-1 371.101 -0.949204 371.171 -0.874109 371.196L110.975 407.767C111.029 407.785 111.089 407.776 111.136 407.744L361.145 235.144C361.187 235.115 361.215 235.07 361.222 235.02L388.032 55.1284C388.049 55.018 387.963 54.9188 387.852 54.9188H166.406C166.351 54.9188 166.3 54.943 166.265 54.9849L-0.957974 256.714C-0.98514 256.747 -1 256.788 -1 256.831V371.022ZM157.583 417.085L279.776 457.112C279.831 457.13 279.892 457.121 279.939 457.087L425.418 352.734C425.499 352.677 425.519 352.566 425.464 352.484L370.928 271.329C370.871 271.244 370.757 271.222 370.673 271.28L157.583 417.085Z" fill="currentColor"/>',
    steel: '<path fill-rule="evenodd" clip-rule="evenodd" d="M0.0511107 254.527C-0.0170046 254.411 -0.0170388 254.267 0.0510196 254.15L128.795 34.1843C128.862 34.0702 128.985 34 129.117 34H384.294C384.427 34 384.55 34.0708 384.617 34.1859L511.949 254.152C512.016 254.267 512.016 254.41 511.949 254.525L384.617 474.244C384.55 474.359 384.427 474.43 384.294 474.43H129.117C128.985 474.43 128.862 474.36 128.795 474.246L0.0511107 254.527ZM374.617 254.215C374.617 319.703 321.528 372.792 256.04 372.792C190.552 372.792 137.463 319.703 137.463 254.215C137.463 188.726 190.552 135.638 256.04 135.638C321.528 135.638 374.617 188.726 374.617 254.215Z" fill="currentColor"/>',
    water: '<path fill-rule="evenodd" clip-rule="evenodd" d="M422.172 346.515C422.172 437.897 347.813 511.977 256.086 511.977C164.359 511.977 90 437.897 90 346.515C90 257.639 247.102 13.5479 255.718 0.22781C255.915 -0.0759384 256.258 -0.0759358 256.454 0.227813C265.07 13.5479 422.172 257.639 422.172 346.515ZM228.4 458.931C144.12 440.49 158.542 347.13 158.542 347.13C158.542 347.13 181.556 403.488 237.405 421.744C293.253 439.999 360.745 413.225 360.745 413.225C360.745 413.225 312.68 477.371 228.4 458.931Z" fill="currentColor"/>'
  };

  const TYPE_CANONICAL_MAP = {
    '草': 'grass', 'grass': 'grass',
    '火': 'fire', 'fire': 'fire',
    '水': 'water', 'water': 'water',
    '電': 'electric', 'electric': 'electric',
    '冰': 'ice', 'ice': 'ice',
    '格鬥': 'fighting', '鬥': 'fighting', 'fighting': 'fighting',
    '毒': 'poison', 'poison': 'poison',
    '地面': 'ground', '地': 'ground', 'ground': 'ground',
    '飛行': 'flying', '飛': 'flying', 'flying': 'flying',
    '超能力': 'psychic', '超': 'psychic', '超能': 'psychic', 'psychic': 'psychic',
    '蟲': 'bug', 'bug': 'bug',
    '岩石': 'rock', '岩': 'rock', 'rock': 'rock',
    '幽靈': 'ghost', '鬼': 'ghost', 'ghost': 'ghost',
    '龍': 'dragon', 'dragon': 'dragon',
    '惡': 'dark', 'dark': 'dark',
    '鋼': 'steel', 'steel': 'steel',
    '妖精': 'fairy', '妖': 'fairy', 'fairy': 'fairy',
    '一般': 'normal', 'normal': 'normal'
  };

  function safeEscape(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const TYPE_COLOR_HEX = {
    grass: '#4ad071', fire: '#fb6c6c', water: '#76befe', electric: '#ffd833', bug: '#92dc3d', normal: '#a8a878',
    poison: '#aa45a0', fighting: '#c03028', ground: '#e0c068', rock: '#b8a038', psychic: '#f85888', ice: '#7cd8c1',
    dragon: '#7038f8', ghost: '#70559b', dark: '#705848', steel: '#b8b8d0', fairy: '#f49ba8', flying: '#a890f0'
  };

  function getTypeIconSvg(type, size = 16) {
    if (!type) return '';
    const rawType = String(type).trim();
    const key = TYPE_CANONICAL_MAP[rawType] || TYPE_CANONICAL_MAP[rawType.toLowerCase()] || 'normal';
    const pathContent = TYPE_SVG_PATHS[key] || TYPE_SVG_PATHS['normal'];
    const typeDisplayName = getTypeName(rawType);
    const colorHex = TYPE_COLOR_HEX[key] || '#a8a878';
    return `<svg class="pkm-type-icon type-${key}" viewBox="0 0 512 512" width="${size}" height="${size}" aria-label="${safeEscape(typeDisplayName)}" title="${safeEscape(typeDisplayName)}" style="fill: var(--type-${rawType}, ${colorHex}); color: var(--type-${rawType}, ${colorHex});">${pathContent}</svg>`;
  }

  function getSpecialtyName(spec, lang = currentLang) {
    if (!spec) return '';
    return lookupBilingualDict(SPECIALTY_NAMES, spec, lang) || spec;
  }

  function getSpecialtyKey(spec) {
    if (!spec) return 'berry';
    const str = String(spec).toLowerCase();
    if (str.includes('全能') || str.includes('全部') || str.includes('all') || str === 'all-rounder') return 'all';
    if (str.includes('樹果') || str.includes('berry') || str === 'berries') return 'berry';
    if (str.includes('食材') || str.includes('ingredient') || str === 'ingredients') return 'ingredient';
    if (str.includes('技能') || str.includes('skill') || str === 'skills') return 'skill';
    return 'berry';
  }

  function getSpecialtyIconHtml(spec, size = 20, extraClass = '') {
    const key = getSpecialtyKey(spec);
    const specClass = 'spec-' + key;
    const basePath = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : (typeof window !== 'undefined' && window.location && window.location.pathname.includes('/app/') ? '../' : '');
    const title = getSpecialtyName(spec) || spec || '';
    const s = size || 20;
    return `<span class="box-spec-tag ${specClass} specialty-icon-wrap ${extraClass}" title="${safeEscape(title)}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;padding:0;line-height:1;vertical-align:middle;"><img src="${basePath}assets/specialty/${key}.webp" class="specialty-icon spec-${key}" width="${s}" height="${s}" alt="${safeEscape(title)}" loading="lazy" decoding="async" style="width:${s}px;height:${s}px;object-fit:contain;vertical-align:middle;display:inline-block;pointer-events:none;" /></span>`;
  }

  const INGREDIENT_ICONS = {
    '特選蘋果': 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png', 'Fancy Apple': 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png', 'apple': 'https://www.serebii.net/pokemonsleep/ingredients/fancyapple.png',
    '哞哞鮮奶': 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png', '窩心牛奶': 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png', 'Moomoo Milk': 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png', 'milk': 'https://www.serebii.net/pokemonsleep/ingredients/moomoomilk.png',
    '萌綠大豆': 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png', 'Greengrass Soybeans': 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png', 'soybeans': 'https://www.serebii.net/pokemonsleep/ingredients/greengrasssoybeans.png',
    '甜甜蜜': 'https://www.serebii.net/pokemonsleep/ingredients/honey.png', 'Honey': 'https://www.serebii.net/pokemonsleep/ingredients/honey.png', 'honey': 'https://www.serebii.net/pokemonsleep/ingredients/honey.png',
    '豆製肉': 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png', 'Bean Sausage': 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png', 'sausage': 'https://www.serebii.net/pokemonsleep/ingredients/beansausage.png',
    '暖暖薑': 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png', 'Warming Ginger': 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png', 'ginger': 'https://www.serebii.net/pokemonsleep/ingredients/warmingginger.png',
    '好眠番茄': 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png', '熟透番茄': 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png', 'Snoozy Tomato': 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png', 'tomato': 'https://www.serebii.net/pokemonsleep/ingredients/snoozytomato.png',
    '特選蛋': 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png', 'Fancy Egg': 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png', 'egg': 'https://www.serebii.net/pokemonsleep/ingredients/fancyegg.png',
    '純粹油': 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png', 'Pure Oil': 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png', 'oil': 'https://www.serebii.net/pokemonsleep/ingredients/pureoil.png',
    '窩心洋芋': 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png', 'Soft Potato': 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png', 'potato': 'https://www.serebii.net/pokemonsleep/ingredients/softpotato.png',
    '火辣香草': 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png', 'Fiery Herb': 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png', 'herb': 'https://www.serebii.net/pokemonsleep/ingredients/fieryherb.png',
    '萌綠玉米': 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png', 'Greengrass Corn': 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png', 'corn': 'https://www.serebii.net/pokemonsleep/ingredients/greengrasscorn.png',
    '放鬆可可': 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png', 'Soothing Cacao': 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png', 'cacao': 'https://www.serebii.net/pokemonsleep/ingredients/soothingcacao.png',
    '醒腦咖啡豆': 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png', 'Rousing Coffee': 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png', 'coffee': 'https://www.serebii.net/pokemonsleep/ingredients/rousingcoffee.png',
    '嫩亮酪梨': 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png', 'Glossy Avocado': 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png', 'glossyavocado': 'https://www.serebii.net/pokemonsleep/ingredients/glossyavocado.png',
    '品鮮蘑菇': 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png', 'Tasty Mushroom': 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png', 'mushroom': 'https://www.serebii.net/pokemonsleep/ingredients/tastymushroom.png',
    '粗枝大蔥': 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png', 'Large Leek': 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png', 'leek': 'https://www.serebii.net/pokemonsleep/ingredients/largeleek.png',
    '沉甸甸南瓜': 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png', 'Plump Pumpkin': 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png', 'pumpkin': 'https://www.serebii.net/pokemonsleep/ingredients/plumppumpkin.png',
    '美味尾巴': 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png', 'Slowpoke Tail': 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png', 'tail': 'https://www.serebii.net/pokemonsleep/ingredients/slowpoketail.png',
    '一口堅果': 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png', 'Snackable Nuts': 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png', 'snackablenuts': 'https://www.serebii.net/pokemonsleep/ingredients/snackablenuts.png'
  };

  function getIngredientIcon(ing) {
    if (!ing) return '';
    const icon = INGREDIENT_ICONS[ing] || '';
    if (!icon) return '';
    if (typeof window !== 'undefined' && typeof window.resolveLocalAssetUrl === 'function') {
      return window.resolveLocalAssetUrl(icon);
    }
    if (icon.startsWith('assets/')) {
      const base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__)
        ? window.__DATA_BASE_PATH__
        : ((typeof window !== 'undefined' && window.location && window.location.pathname && window.location.pathname.includes('/app/')) ? '../' : '');
      return `${base}${icon}`;
    }
    return icon;
  }

  const POKEMON_NAMES = {
    "妙蛙種子": "Bulbasaur", "妙蛙草": "Ivysaur", "妙蛙花": "Venusaur",
    "小火龍": "Charmander", "火恐龍": "Charmeleon", "噴火龍": "Charizard",
    "傑尼龜": "Squirtle", "卡咪龜": "Wartortle", "水箭龜": "Blastoise",
    "綠毛蟲": "Caterpie", "鐵甲蛹": "Metapod", "巴大蝶": "Butterfree",
    "小拉達": "Rattata", "拉達": "Raticate", "阿柏蛇": "Ekans",
    "阿柏怪": "Arbok", "皮丘": "Pichu", "皮卡丘": "Pikachu",
    "皮卡丘（萬聖節）": "Pikachu (Halloween)", "皮卡丘（佳節）": "Pikachu (Holiday)", "皮卡丘（船長）": "Pikachu (Captain)",
    "雷丘": "Raichu", "穿山鼠": "Sandshrew", "穿山王": "Sandslash",
    "皮寶寶": "Cleffa", "皮皮": "Clefairy", "皮可西": "Clefable",
    "六尾": "Vulpix", "六尾（阿羅拉的樣子）": "Vulpix (Alolan Form)", "九尾": "Ninetales",
    "九尾（阿羅拉的樣子）": "Ninetales (Alolan Form)", "寶寶丁": "Igglybuff", "胖丁": "Jigglypuff",
    "胖可丁": "Wigglytuff", "地鼠": "Diglett", "三地鼠": "Dugtrio",
    "喵喵": "Meowth", "貓老大": "Persian", "可達鴨": "Psyduck",
    "哥達鴨": "Golduck", "猴怪": "Mankey", "火爆猴": "Primeape",
    "卡蒂狗": "Growlithe", "卡蒂狗（洗翠的樣子）": "Growlithe (Hisuian Form)", "風速狗": "Arcanine",
    "風速狗（洗翠的樣子）": "Arcanine (Hisuian Form)", "喇叭芽": "Bellsprout", "口呆花": "Weepinbell",
    "大食花": "Victreebel", "小拳石": "Geodude", "隆隆石": "Graveler",
    "隆隆岩": "Golem", "呆呆獸": "Slowpoke", "呆殼獸": "Slowbro",
    "呆呆王": "Slowking", "小磁怪": "Magnemite", "三合一磁怪": "Magneton",
    "自爆磁怪": "Magnezone", "大蔥鴨": "Farfetch'd", "嘟嘟": "Doduo",
    "嘟嘟利": "Dodrio", "鬼斯": "Gastly", "鬼斯通": "Haunter",
    "耿鬼": "Gengar", "大岩蛇": "Onix", "大鋼蛇": "Steelix",
    "大綱蛇": "Steelix", "卡拉卡拉": "Cubone", "嘎啦嘎啦": "Marowak",
    "小福蛋": "Happiny", "吉利蛋": "Chansey", "幸福蛋": "Blissey",
    "袋獸": "Kangaskhan", "魔尼尼": "Mime Jr.", "魔牆人偶": "Mr. Mime",
    "凱羅斯": "Pinsir", "百變怪": "Ditto", "伊布": "Eevee",
    "伊布（佳節）": "Eevee (Holiday)", "伊布（萬聖節）": "Eevee (Halloween)", "伊布家族（8種進化）": "Eevee Evolutions (8 Forms)",
    "伊布家族": "Eevee Evolutions", "水伊布": "Vaporeon", "雷伊布": "Jolteon",
    "火伊布": "Flareon", "太陽伊布": "Espeon", "月亮伊布": "Umbreon",
    "葉伊布": "Leafeon", "冰伊布": "Glaceon", "仙子伊布": "Sylveon",
    "迷你龍": "Dratini", "哈克龍": "Dragonair", "快龍": "Dragonite",
    "超夢": "Mewtwo", "夢幻": "Mew", "菊草葉": "Chikorita",
    "月桂葉": "Bayleef", "大竺葵": "Meganium", "火球鼠": "Cyndaquil",
    "火岩鼠": "Quilava", "火爆獸": "Typhlosion", "小鋸鱷": "Totodile",
    "藍鱷": "Croconaw", "大力鱷": "Feraligatr", "波克比": "Togepi",
    "波克基古": "Togetic", "波克基斯": "Togekiss", "天然雀": "Natu",
    "天然鳥": "Xatu", "咩利羊": "Mareep", "茸茸羊": "Flaaffy",
    "電龍": "Ampharos", "盆才怪": "Bonsly", "樹才怪": "Sudowoodo",
    "烏波": "Wooper", "烏波（阿羅拉的樣子）": "Wooper (Paldea Form)", "烏波（帕底亞的樣子）": "Wooper (Paldea Form)",
    "沼王": "Quagsire", "土王": "Clodsire", "黑暗鴉": "Murkrow",
    "烏鴉頭頭": "Honchkrow", "夢妖": "Misdreavus", "夢妖魔": "Mismagius",
    "小果然": "Wynaut", "果然翁": "Wobbuffet", "壺壺": "Shuckle",
    "赫拉克羅斯": "Heracross", "狃拉": "Sneasel", "瑪狃拉": "Weavile",
    "信使鳥": "Delibird", "戴魯比": "Houndour", "黑魯加": "Houndoom",
    "雷公": "Raikou", "炎帝": "Entei", "水君": "Suicune",
    "幼基拉斯": "Larvitar", "沙基拉斯": "Pupitar", "班基拉斯": "Tyranitar",
    "木守宮": "Treecko", "森林蜥蜴": "Grovyle", "蜥蜴王": "Sceptile",
    "火稚雞": "Torchic", "力壯雞": "Combusken", "火焰雞": "Blaziken",
    "水躍魚": "Mudkip", "沼躍魚": "Marshtomp", "巨沼怪": "Swampert",
    "拉魯拉絲": "Ralts", "奇鲁莉安": "Kirlia", "沙奈朵": "Gardevoir",
    "艾路雷朵": "Gallade", "懶人獺": "Slakoth", "過動猿": "Vigoroth",
    "請假王": "Slaking", "勾魂眼": "Sableye", "大嘴娃": "Mawile",
    "可可多拉": "Aron", "可多拉": "Lairon", "波士可多拉": "Aggron",
    "正電拍拍": "Plusle", "負電拍拍": "Minun", "溶食獸": "Gulpin",
    "吞食獸": "Swalot", "大顎蟻": "Trapinch", "超音波幼蟲": "Vibrava",
    "沙漠蜻蜓": "Flygon", "青綿鳥": "Swablu", "七夕青鳥": "Altaria",
    "怨影娃娃": "Shuppet", "詛咒娃娃": "Banette", "阿勃梭魯": "Absol",
    "海豹球": "Spheal", "海豹球（佳節）": "Spheal (Holiday)", "海魔獅": "Sealeo",
    "帝牙海獅": "Walrein", "寶貝龍": "Bagon", "甲殼龍": "Shelgon",
    "暴飛龍": "Salamence", "拉帝亞斯": "Latias", "拉帝歐斯": "Latios",
    "草苗龜": "Turtwig", "樹林龜": "Grotle", "土台龜": "Torterra",
    "小火焰猴": "Chimchar", "猛火猴": "Monferno", "烈焰猴": "Infernape",
    "波加曼": "Piplup", "波皇子": "Prinplup", "帝王拿波": "Empoleon",
    "小貓怪": "Shinx", "勒克貓": "Luxio", "倫琴貓": "Luxray",
    "飄飄球": "Drifloon", "隨風球": "Drifblim", "花岩怪": "Spiritomb",
    "利歐路（佳節）": "Riolu (Holiday)", "利歐路": "Riolu", "路卡利歐": "Lucario", "不良蛙": "Croagunk",
    "毒骷蛙": "Toxicroak", "雪笠怪": "Snover", "暴雪王": "Abomasnow",
    "克雷色利亞": "Cresselia", "達克萊伊": "Darkrai", "食夢夢": "Munna",
    "夢夢蝕": "Musharna", "石居蟹": "Dwebble", "岩殿居蟹": "Crustle",
    "毛頭小鷹": "Rufflet", "勇士雄鷹": "Braviary", "寶寶暴龍": "Tyrunt",
    "怪顎龍": "Tyrantrum", "摔角鷹人": "Hawlucha", "咚咚鼠": "Dedenne",
    "南瓜精": "Pumpkaboo", "南瓜怪人": "Gourgeist", "南瓜精 (小顆種)": "Pumpkaboo (Small Variety)",
    "南瓜精 (中顆種)": "Pumpkaboo (Medium Variety)", "南瓜精 (大顆種)": "Pumpkaboo (Large Variety)", "南瓜精 (巨顆種)": "Pumpkaboo (Jumbo Variety)",
    "南瓜怪人 (小顆種)": "Gourgeist (Small Variety)", "南瓜怪人 (中顆種)": "Gourgeist (Medium Variety)", "南瓜怪人 (大顆種)": "Gourgeist (Large Variety)",
    "南瓜怪人 (巨顆種)": "Gourgeist (Jumbo Variety)", "嗡蝠": "Noibat", "音波龍": "Noivern",
    "強顎雞母蟲": "Grubbin", "蟲電寶": "Charjabug", "鍬農炮蟲": "Vikavolt",
    "萌虻": "Cutiefly", "蝶結萌虻": "Ribombee", "童偶熊": "Stufful",
    "穿著熊": "Bewear", "花療環環": "Comfey", "托戈德瑪爾": "Togedemaru",
    "謎擬Q": "Mimikyu", "謎擬Ｑ": "Mimikyu", "谜拟Q": "Mimikyu",
    "谜拟Ｑ": "Mimikyu", "老翁龍": "Drampa", "古月鳥": "Cramorant",
    "毒電嬰": "Toxel", "顫弦蠑螈（高調的樣子）": "Toxtricity (Amped Form)", "顫弦蠑螈（低調的樣子）": "Toxtricity (Low Key Form)",
    "新葉喵": "Sprigatito", "蒂蕾喵": "Floragato", "魔幻假面喵": "Meowscarada",
    "呆火鱷": "Fuecoco", "炙燙鱷": "Crocalor", "骨紋巨聲鱷": "Skeledirge",
    "潤水鴨": "Quaxly", "湧躍鴨": "Quaxwell", "狂歡浪舞鴨": "Quaquaval",
    "布撥": "Pawmi", "布土撥": "Pawmo", "巴布土撥": "Pawmot",
    "小鍛匠": "Tinkatink", "巧鍛匠": "Tinkatuff", "巨鍛匠": "Tinkaton",
    "哎呀球菇":"Foongus", "敗露球菇":"Amoonguss", "走鯨": "Cetoddle",
    "浩大鯨": "Cetitan", "雪吞蟲": "Snom", "雪絨蛾": "Frosmoth", "雪绒蛾": "Frosmoth", "木棉球":"Cottonee", "風妖精":"Whimsicott"
  };

  // 預排序與預建立英文對照快取，避免於每次呼叫時重複排序與建構陣列
  const SORTED_POKEMON_NAMES_KEYS = Object.keys(POKEMON_NAMES).sort((a, b) => b.length - a.length);
  let ITEM_NAMES_EN_ENTRIES = Object.entries(ITEM_NAMES).filter(([, item]) => item && item['en-US']).sort((a, b) => b[0].length - a[0].length);
  const INGREDIENT_NAMES_EN_ENTRIES = Object.entries(INGREDIENT_NAMES).filter(([, item]) => item && item['en-US']).sort((a, b) => b[0].length - a[0].length);
  const ISLAND_NAMES_EN_ENTRIES = Object.entries(ISLAND_NAMES).filter(([, item]) => item && item['en-US']).sort((a, b) => b[0].length - a[0].length);
  const TYPE_NAMES_EN_ENTRIES = Object.entries(TYPE_NAMES).filter(([, item]) => item && item['en-US']).sort((a, b) => b[0].length - a[0].length);
  let _allPkmEnMapRef = null;
  let _allPkmEnMapLen = 0;
  let _allPkmEnMap = null;
  const _dynTextEnCache = Object.create(null);
  let _dynTextEnCacheCount = 0;

  function _translateDynamicToEn(text) {
    if (!text || typeof text !== 'string') return text;
    if (text.length <= 500 && _dynTextEnCache[text] !== undefined) {
      return _dynTextEnCache[text];
    }

    let res = text;

    // 1. 基礎標點符號與排程標頭
    res = res
      .replace(/：/g, ': ')
      .replace(/、/g, ', ')
      .replace(/～/g, ' ~ ')
      .replace(/〜/g, ' ~ ')
      .replace(/！\s*[:：]?/g, ': ')
      .replace(/\s+/g, ' ');

    // 2. 整段公告與活動機制 (最高優先級，避免子詞先被替換)
    res = res
      .replace(/準備新活動[,，\s]*新企畫；[「"]?([^；]+?)[」"]?；追加新的EX營地；EX模式將於\s*([\d/:\s]+)\s*新增[「"]?([^」]+)[」"]?\s*。?/g, 'Preparing new event: "$1", EX Mode will add "$3" starting $2.')
      .replace(/(?:的)?長期開發計畫.+?能獲得包含.+?各種道具\s*。?\s*；?/g, 'Long-term development plan allowing players to obtain various items including Main Skill Seeds.；')
      .replace(/本企畫為期一週[，,]\s*在這特別的期間[，,]\s*給卡比獸吃的料理必定會是[「"]?([^」"]+)[」"]?[,，]\s*且(?:料理的最終能量[為會變成]*|Final Cooking Energy:\s*)(\d+(\.\d+)?)倍?\s*[！:]?/g, 'During this 1-week event, Snorlax requested dishes are guaranteed to be $1, and final Cooking Energy will be boosted to $2x!')
      .replace(/給卡比獸吃的料理必定會是[「"]?([^」"]+)[」"]?[,，]\s*且料理的最終能量[為會變成]*\s*(\d+(\.\d+)?)倍\s*[！:]?/g, 'Snorlax requested dishes are guaranteed to be $1, with Cooking Energy boosted to $2x!')
      .replace(/(?:在活動期間|在Event Period:)\s*[,，]?\s*不只是\s*(.+?)\s*會有特別亮眼的表現[,，]\s*幻之寶可夢\s*(.+?)\s*似乎也對\s*(.+?)\s*很感興趣[！:]?/g, 'During the event period, $1 will shine, and Mythical Pokémon $2 seems interested in $3!')
      .replace(/藉由精神擊破（樹果領域）展開「樹果領域」的期間，透過芒芒果（超能力屬性）獲得的能量會提升。/g, 'While Berry Field is active via Psystrike (Berry Field), energy gained from Mago Berries (Psychic Type) will increase.')
      .replace(/※「樹果領域」一旦展開，就會在移動營地前持續發揮效果。即使將超夢從幫手隊伍移除，「樹果領域」的效果也不會消失。/g, '※Once active, Berry Field remains effective until moving to a new camp, even if Mewtwo is removed from the team.')
      .replace(/※每次主技能發動時，「樹果領域」的效果都會疊加，直到達到上限為止。/g, '※Each time the Main Skill triggers, Berry Field effect stacks until reaching the maximum cap.')
      .replace(/變更部分幫手寶可夢的主技能\s*。?；\s*([^；]+)；（變更前）([^；]+)；（變更後）\s*([^；]+)/g, 'Adjusted Main Skill for $1: (Before) $2 -> (After) $3')
      .replace(/變更部分(?:幫手寶可夢|Helper Pokémon)的主技能\s*。?/g, 'Adjusted Main Skills for select Helper Pokémon.')
      .replace(/（變更前）/g, '(Before) ')
      .replace(/（變更後）/g, '(After) ')
      .replace(/【歡慶[:！]?\s*3週年紀念資訊[①➀]】關於特別合作企畫/g, '【3rd Anniversary Celebration Info ①】Special Collaboration Event')
      .replace(/《Pokémon Sleep》將在\s*2026年8月\s*舉辦特別合作企畫\s*。?/g, 'Pokémon Sleep will hold a Special Collaboration Event in August 2026.')
      .replace(/「?新月日限定包\s*vol\.?(\d+)」?/gi, '"New Moon Day Limited Bundle Vol.$1" ')
      .replace(/「?新月日限定包」?正適合本次活動.+?歡迎選購\s*。?\s*[:：]?/g, '"New Moon Day Limited Bundle" is filled with items to befriend Pokémon: ')
      .replace(/在新月日期間.+?變得友好吧！?/g, 'During New Moon Day, give biscuits to hungry Pokémon to become friends!')
      .replace(/本商品裡裝有\s*專門迎接\s*(.+?)\s*成為夥伴並且培育牠的道具\s*，?\s*歡迎選購\s*。?/g, 'Contains items tailored for befriending and raising $1.')
      .replace(/商品裡裝有\s*「?\s*(.+?)\s*」?\s*等\s*能夠培育\s*(.+?)\s*的道具\s*。?/g, 'Contains $1 and other items to raise $2.')
      .replace(/(?:本?商品裡裝有|內含)\s*(.+?)\s*等?\s*(?:能夠|專門)?(?:迎接|培育|強化)?.*?(?:成為夥伴並且培育牠的道具|的道具)?\s*[,，。]?\s*歡迎選購。?/g, 'Contains $1 and other helpful items to raise your Pokémon.')
      .replace(/在\s*\u{2B50}?\s*(.+?)\s*會出現的營地使用薰香\s*，?\s*與牠相遇吧！?/gu, 'Use incenses at areas where $1 appears to encounter them!')
      .replace(/發放期間登入遊戲的玩家\s*。?/g, 'Applicable to all players who log in during the event period.')
      .replace(/(?:此外[,，]\s*在EX模式下[,，]\s*)?遇見寶可夢睡姿所需的(?:睡意之力|Drowsy Power)會大幅增加.+?(?:糖果|Candy)[」"]?\s*。?/g, 'In EX mode, required Drowsy Power increases significantly, but grants more Research EXP, Dream Shards, and Pokémon Candies.')
      .replace(/消耗[「"]?(?:夢之碎片|Dream Shards)[」"]?並放入\s*(\d+)個\s*持有的寶可夢的?(?:Candy|糖果)[,，]\s*就能隨機獲得\s*(\d+)種?[「"]?(?:屬性糖果|屬性Candy)M×1[」"]?\s*。?/g, 'Consume Dream Shards and $1 Pokémon Candies to randomly obtain $2x Type Candy M.')
      .replace(/※此道具與[「"]?(?:寶可夢的糖果|寶可夢 Candy)[」"]?相同.+?也可使用\s*。?/g, '※Similar to Pokémon Candy, this item can also be used on different forms and special costume Pokémon.')
      .replace(/各寶可夢專用的全新[「"]?(?:主技能種子|Main Skill Seed)[」"]?將自\s*([\d/:\s]+)\s*起登場\s*。?/g, 'New Pokémon-specific Main Skill Seeds will debut starting $1.')
      .replace(/各寶可夢專用的新[「"]?(?:主技能種子|Main Skill Seed)[」"]?/g, 'New Pokémon-specific Main Skill Seeds')
      .replace(/此外[，,]\s*自下週起全新的[「"]?(?:主技能種子|Main Skill Seed)[」"]?將會登場\s*。?/g, 'Brand new Main Skill Seeds will debut next week.');

    // 3. 排程與時間標籤
    res = res
      .replace(/舉辦期間\s*[:：]?\s*/gi, 'Event Period: ')
      .replace(/銷售期間\s*[:：]?\s*/gi, 'Sale Period: ')
      .replace(/活動期間\s*[:：]?\s*/gi, 'Event Period: ')
      .replace(/任務期間\s*[:：]?\s*/gi, 'Mission Period: ')
      .replace(/發放期間\s*[:：]?\s*/gi, 'Distribution Period: ')
      .replace(/維護期間\s*[:：]?\s*/gi, 'Maintenance Period: ')
      .replace(/實施時間\s*[:：]?\s*/gi, 'Implementation Time: ')
      .replace(/測量時間\s*[:：]?\s*/gi, 'Tracking Time: ')
      .replace(/開始出現的時間\s*[:：]?\s*/gi, 'Debut Time: ')
      .replace(/【適用營地】[・\s]*使用(?:薰香|Incense)[,，]\s*與牠相遇吧！?/gi, '【Applicable Areas】 Use incenses at applicable areas to encounter them!')
      .replace(/【適用營地】[・\s]*所有營地/gi, '【Applicable Areas】 All Areas')
      .replace(/【適用營地】[・\s]*/gi, '【Applicable Areas】 ')
      .replace(/【注意事項】[・\s]*/gi, '【Important Notes】 ')
      .replace(/\(週一\)/g, '(Mon)')
      .replace(/\(週二\)/g, '(Tue)')
      .replace(/\(週三\)/g, '(Wed)')
      .replace(/\(週四\)/g, '(Thu)')
      .replace(/\(週五\)/g, '(Fri)')
      .replace(/\(週六\)/g, '(Sat)')
      .replace(/\(週日\)/g, '(Sun)');

    // 4. 機率提升標籤與睡眠類型
    res = res
      .replace(/【機率大幅提升】/g, '【Major Rate-Up】 ')
      .replace(/【機率中幅提升】/g, '【Medium Rate-Up】 ')
      .replace(/【機率小幅提升】/g, '【Minor Rate-Up】 ')
      .replace(/登場寶可夢\s*[:：]?\s*/g, 'Debut Pokémon: ')
      .replace(/能新遇見的寶可夢\s*[:：]?\s*/g, 'New Debut Pokémon: ')
      .replace(/睡眠類型\s*[:：]?\s*/g, 'Sleep Type: ')
      .replace(/安然入睡/g, 'Dozing')
      .replace(/淺[淺灰]入睡/g, 'Snoozing')
      .replace(/深[深灰]入睡/g, 'Slumbering')
      .replace(/半夢半醒/g, 'Balanced');

    // 5. 好眠日、料理倍率、貪吃與活動機制
    res = res
      .replace(/睡意之力\s*[:：]?\s*(\d+(\.\d+)?)倍/gi, 'Drowsy Power: $1x')
      .replace(/睡意之力的倍率/g, 'Drowsy Power Multiplier')
      .replace(/睡意之力/g, 'Drowsy Power')
      .replace(/在好眠日的[「"]?[^」"]+[」"]?生效的[「"]?(?:Drowsy Power Multiplier|Drowsy Power的倍率|睡意之力的倍率)[」"]?[,，]?\s*將會根據\s*[^是]+是週幾而有所變化\s*。?/g, 'The Drowsy Power multiplier on Full Moon Day varies depending on the day of the week.')
      .replace(/■[「"]?[^」"]+[」"]?的[「"]?(?:Drowsy Power|睡意之力)[」"]?倍率/g, '■ Full Moon Day Drowsy Power Multiplier')
      .replace(/※不論.+?皆為\s*1\.5倍\s*。?/g, '※Regardless of the day of the week, the Drowsy Power multiplier on other event days is 1.5x.')
      .replace(/【\s*自第\s*(\d+)\s*(?:time\(s\)|次)\s*(?:好眠日|Good Sleep Day)\s*起\s*】/gi, '[From Good Sleep Day #$1]')
      .replace(/【\s*自第\s*(\d+)\s*(?:time\(s\)|次)\s*(?:新月日|New Moon Day)\s*起\s*】/gi, '[From New Moon Day #$1]')
      .replace(/滿月之日/g, 'Full Moon Day')
      .replace(/滿月/g, 'Full Moon')
      .replace(/好眠日/g, 'Good Sleep Day')
      .replace(/新月日/g, 'New Moon Day')
      .replace(/夏日嘉年華/g, 'Summer Festival')
      .replace(/（\s*漂亮成功時為\s*(\d+(\.\d+)?)倍[,，]\s*在週日漂亮成功時為\s*(\d+(\.\d+)?)倍\s*）/g, '($1x on Extra Tasty, $3x on Sunday Extra Tasty)')
      .replace(/漂亮成功時為\s*(\d+(\.\d+)?)倍/gi, '$1x on Extra Tasty')
      .replace(/在週日漂亮成功時為\s*(\d+(\.\d+)?)倍/gi, '$1x on Sunday Extra Tasty')
      .replace(/料理的最終能量[為會變成]*\s*(\d+(\.\d+)?)倍/gi, 'Final Cooking Energy: $1x')
      .replace(/透過料理可獲得的\s*能量會變成\s*(\d+(?:\.\d+)?)\s*倍\s*[。.]?/g, 'Dish energy gained will be multiplied by $1x.')
      .replace(/透過主技能獲得的食材數量變成\s*(\d+(?:\.\d+)?)\s*倍\s*[。.]?/g, 'Ingredients obtained via Main Skills will be multiplied by $1x.')
      .replace(/製作食譜裡含有\s*[「"]?(.+?)[」"]?\s*的料理時[,，]\s*從食譜指定的食材份量獲得的能量會變成\s*(\d+(?:\.\d+)?)\s*倍\s*[。.]?/g, 'Dishes using "$1" gain $2x energy from recipe-specified ingredient amounts.')
      .replace(/透過含有\s*[「"]?(.+?)[」"]?\s*的料理可獲得的能量倍率會根據\s*製作的料理和\s*[「"]?(.+?)[」"]?\s*的使用數量\s*而不同\s*[。.]?/g, 'The energy multiplier for dishes with "$1" varies by dish and quantity used.')
      .replace(/超過料理所需數量而額外加入的\s*[「"]?(.+?)[」"]?\s*能量變成\s*(\d+(?:\.\d+)?)\s*倍\s*[。.]?/g, 'Extra "$1" added beyond recipe requirements gain $2x energy.')
      .replace(/顯示於食譜一覽的料理能量變成\s*(\d+(?:\.\d+)?)\s*倍\s*[。.]?/g, 'Dish energy shown in the Recipe List becomes $1x.')
      .replace(/顯示於食譜一覽的料理能量倍率不變\s*[。.]?/g, 'Dish energy multipliers shown in the Recipe List remain unchanged.')
      .replace(/(?:不僅如此[,，]?\s*)?在當天第1次的點心時間[,，]?\s*必定有\s*(\d+)\s*隻寶可夢會處於貪吃狀態\s*。?/g, 'At least $1 Pokémon is guaranteed to be Hungry during the first snack time each day.')
      .replace(/必定有\s*(\d+)\s*隻寶可夢會處於貪吃狀態/g, '$1 Pokémon is guaranteed to be Hungry')
      .replace(/處於貪吃狀態/g, 'Hungry')
      .replace(/幫手寶可夢的(?:睡眠EXP|Sleep EXP)\s*[:：]?\s*(\d+(\.\d+)?)倍/gi, 'Helper Pokémon Sleep EXP: $1x')
      .replace(/幫手寶可夢/g, 'Helper Pokémon')
      .replace(/睡眠EXP/g, 'Sleep EXP')
      .replace(/研究EXP/g, 'Research EXP');

    // 6. 商城禮包與道具名稱
    res = res
      .replace(/「好眠日限定包\s*vol\.?(\d+)」/gi, '"Good Sleep Day Bundle Vol.$1" ')
      .replace(/「新月日限定包\s*vol\.?(\d+)」/gi, '"New Moon Day Limited Bundle Vol.$1" ')
      .replace(/「寶可夢培育包\s*[（\(](.+?)[）\)]\s*vol\.?(\d+)」/gi, '"Pokémon Growth Bundle ($1) Vol.$2" ')
      .replace(/「合作紀念包\s*([SML])」/gi, '"Collaboration Commemorative Bundle $1" ')
      .replace(/「合作紀念包」/gi, '"Collaboration Commemorative Bundle\" ')
      .replace(/「夏日嘉年華2026同樂包\s*([SML])」/gi, '"Summer Festival 2026 Celebration Bundle $1" ')
      .replace(/「夏日嘉年華2026同樂包」/gi, '"Summer Festival 2026 Celebration Bundle" ')
      .replace(/夢之碎片增量週同樂包\s*([SML])\s*vol\.?(\d+)/gi, 'Dream Shard Bonus Week Bundle $1 Vol.$2')
      .replace(/大餐週滿足包\s*([SML])\s*vol\.?(\d+)/gi, 'Feast Week Value Bundle $1 Vol.$2')
      .replace(/備料週滿足包\s*([SML])\s*vol\.?(\d+)/gi, 'Prep Week Value Bundle $1 Vol.$2')
      .replace(/萬聖節2026歡慶包\s*([SML])/gi, 'Halloween 2026 Celebration Bundle $1')
      .replace(/萬聖節(\d{4})歡慶包/gi, 'Halloween $1 Celebration Bundle')
      .replace(/萬聖節(\d{4})/gi, 'Halloween $1')
      .replace(/萬聖節/g, 'Halloween')
      .replace(/「(.+?)限定包\s*([SML])」/gi, '"$1 Limited Bundle $2" ')
      .replace(/「(.+?)限定包」/gi, '"$1 Limited Bundle" ')
      .replace(/「(.+?)同樂包\s*([SML])」/gi, '"$1 Celebration Bundle $2" ')
      .replace(/「(.+?)同樂包」/gi, '"$1 Celebration Bundle" ')
      .replace(/「(.+?)紀念包\s*([SML])」/gi, '"$1 Commemorative Bundle $2" ')
      .replace(/[（\(]\s*(\d[\d,，]*)\s*(?:鑽石|Diamonds)\s*[）\)]/gi, (match, p1) => ` (${p1.replace(/，/g, ',')} Diamonds)`)
      .replace(/（限購\s*(\d+)\s*次）/g, '(Limit: $1)')
      .replace(/介紹\s*[:：]\s*《Pokémon Sleep》將配合「好眠日」推出/g, 'Details: Special bundle available in Pokémon Sleep for Good Sleep Day')
      .replace(/介紹\s*[:：]/g, 'Details: ')
      .replace(/主技能種子\s*[（\(](.+?)[）\)]/g, 'Main Skill Seed ($1)');

    // 7. 官方公告、更新與異常通知
    res = res
      .replace(/《Pokémon Sleep》將配合\s*[「"]?(.+?)[」"]?\s*推出\s*[「"]?(.+?)[」"]?\s*[（\(]\s*S,\s*M,\s*L\s*[）\)]\s*[！:]?/g, 'Pokémon Sleep will release "$2" (S, M, L) for "$1"!')
      .replace(/【預告】新食材[,，]\s*新食譜[,，]\s*睡姿圖鑑目標和新企畫確定登場\s*[！:]?/g, '[Preview] New Ingredient, New Recipes, Sleep Style Dex Goal & New Event Confirmed!')
      .replace(/新的睡姿圖鑑目標\s*[（\(]\s*(\d+)\s*種\s*[）\)]/g, 'New Sleep Style Dex Goal ($1 styles)')
      .replace(/會用到\s*(.+?)\s*的\s*(\d+)\s*種食譜/g, '$2 new recipes using $1')
      .replace(/食材\s*[「"]\s*(.+?)\s*[」"]/g, 'Ingredient "$1"')
      .replace(/關於\s*Ver\.?\s*([\d\.]+)\s*的更新內容/gi, 'Ver.$1 Update Details')
      .replace(/詳情請參閱官方公告內容與說明/g, 'Please check the official announcement for full details.')
      .replace(/異常問題修復通知/g, 'Bug Fix Notice')
      .replace(/異常問題通知/g, 'Issue Notice')
      .replace(/錯誤代碼\s*[「"]?(\d+)[」"]?/g, 'Error Code "$1"')
      .replace(/[\u{2728}\s]*新增功能/gu, 'New Features')
      .replace(/[\u{2696}\u{FE0F}\s]*平衡調整與技能變更/gu, 'Balance Adjustments & Skill Changes')
      .replace(/[\u{1F41B}\s]*異常問題修復/gu, 'Bug Fixes')
      .replace(/調整與幻之寶可夢的相遇方式[；;]?\s*關於至今為止在(?:新月日|New Moon Day)出現的幻之寶可夢[,，]?\s*今後玩家將能在不同活動分別遇見特定的幻之寶可夢\s*[。.]?/g, 'Adjusted Mythical Pokémon encounters: Mythical Pokémon that previously appeared on New Moon Day will now appear in dedicated events.')
      .replace(/準備新活動[,，\s]*新企畫/g, 'Preparing new events and campaigns').replace(/食材和食譜/g, 'Ingredients & Recipes')
      .replace(/來什麼都吃光光[！:]?\s*大餐週\s*vol\.?(\d+)/gi, 'Eat Everything! Feast Week Vol.$1')
      .replace(/備料週\s*vol\.?(\d+)/gi, 'Prep Week Vol.$1')
      .replace(/(?:不僅如此[,，]\s*還)?可以使用期間限定的\s*[「"]?\s*迷你糖果增強\s*[」"]?\s*[。.]?/g, 'Limited-time "Mini Candy Boost" will be available.')
      .replace(/迷你糖果增強/g, 'Mini Candy Boost')
      .replace(/糖果倍增研究/g, 'Candy Boost Research')
      .replace(/有著特別裝扮的寶可夢/g, 'Special costume Pokémon')
      .replace(/寶藍Lapis Lakeside/g, 'Lapis Lakeside')
      .replace(/波導彈/g, 'Aura Sphere')
      .replace(/夢之碎片獲取\s*([SM])/g, 'Dream Shard Magnet $1')
      .replace(/夢之碎片獲取/g, 'Dream Shard Magnet');

    // 8. 替換道具名稱 (糖果, 薰香, 夢之塊, 沙布蕾)
    for (let i = 0; i < ITEM_NAMES_EN_ENTRIES.length; i++) {
      const [cn, item] = ITEM_NAMES_EN_ENTRIES[i];
      if (res.includes(cn)) {
        res = res.replaceAll(cn, item['en-US']);
      }
    }

    // 9. 替換食材與島嶼名稱
    for (let i = 0; i < INGREDIENT_NAMES_EN_ENTRIES.length; i++) {
      const [cn, item] = INGREDIENT_NAMES_EN_ENTRIES[i];
      if (res.includes(cn)) {
        res = res.replaceAll(cn, item['en-US']);
      }
    }
    for (let i = 0; i < ISLAND_NAMES_EN_ENTRIES.length; i++) {
      const [cn, item] = ISLAND_NAMES_EN_ENTRIES[i];
      if (res.includes(cn)) {
        res = res.replaceAll(cn, item['en-US']);
      }
    }

    // 10. 替換寶可夢名稱 (由長至短依序取代，避免前綴衝突)
    for (let i = 0; i < SORTED_POKEMON_NAMES_KEYS.length; i++) {
      const cn = SORTED_POKEMON_NAMES_KEYS[i];
      if (res.includes(cn)) {
        res = res.replaceAll(cn, POKEMON_NAMES[cn]);
      }
    }

    // 11. 消除 "Pokémon的Item" -> "Pokémon Item" 與屬性括號
    res = res
      .replace(/的\s*(Candy|Incense|Biscuit|Seed|Block|Shard|Cluster)/gi, ' $1')
      .replace(/（(.+?)屬性）/g, ' ($1 Type)')
      .replace(/\((.+?)屬性\)/g, ' ($1 Type)');

    for (let i = 0; i < TYPE_NAMES_EN_ENTRIES.length; i++) {
      const [cn, item] = TYPE_NAMES_EN_ENTRIES[i];
      if (res.includes(cn)) {
        res = res.replaceAll(cn + ' Type', item['en-US'] + ' Type');
        res = res.replaceAll(cn + '屬性的Candy', item['en-US'] + '-Type Candy ');
        res = res.replaceAll(cn + '屬性糖果', item['en-US'] + '-Type Candy ');
        res = res.replaceAll(cn + '屬性', item['en-US'] + ' Type');
        res = res.replaceAll(cn + '屬性的幫手寶可夢', item['en-US'] + '-type Helper Pokémon');
        res = res.replaceAll(cn + '屬性的寶可夢', item['en-US'] + '-type Pokémon');
      }
    }
    res = res
      .replace(/([A-Za-z]+)\s*Type\s*的\s*(?:幫手寶可夢|Helper Pokémon)/gi, '$1-type Helper Pokémon')
      .replace(/([A-Za-z]+)\s*Type\s*的\s*Pokémon/gi, '$1-type Pokémon')
      .replace(/([A-Za-z]+)-Type Candy\s*([SML])\b/g, '$1-Type Candy $2');

    // 12. 天梯點評與剩餘常用片語
    res = res
      .replace(/([\u{1F451}]?\s*)TOP 1 AAA\s*(.+?)\s*產量之王/gu, '$1TOP 1 AAA $2 Production King')
      .replace(/([\u{1F451}]?\s*)TOP 1\s*(.+?)\s*產量之王/gu, '$1TOP 1 $2 Production King')
      .replace(/AAA\s*(.+?)\s*專精產出/g, 'AAA $1 Specialized Output')
      .replace(/AAA\s*(.+?)\s*純種產出/g, 'AAA $1 Pure Output')
      .replace(/ABB\s*(.+?)\s*主力產出/g, 'ABB $1 Main Output')
      .replace(/AAA\s*(.+?)\s*兼顧/g, 'AAA $1 Flex Output')
      .replace(/AAC\s*雙(.+?)\s*二階解鎖/g, 'AAC Dual $1 Lv.30 Unlock')
      .replace(/AAC\s*(.+?)\s*解鎖/g, 'AAC $1 Lv.30 Unlock')
      .replace(/ABA\s*雙(.+?)\s*產出/g, 'ABA Dual $1 Output')
      .replace(/AAX\s*雙(.+?)\s*產出/g, 'AAX Dual $1 Output')
      .replace(/ABX\s*單(.+?)\s*混產/g, 'ABX Single $1 Mixed Output')
      .replace(/ABB\s*單(.+?)\s*混產/g, 'ABB Single $1 Mixed Output')
      .replace(/AAB\s*(.+?)\s*後期主力/g, 'AAB $1 Late-Game Main')
      .replace(/XXC\s*單(.+?)\s*補足/g, 'XXC Single $1 Supplement')
      .replace(/產量之王/g, 'Production King')
      .replace(/專精產出/g, 'Specialized Output')
      .replace(/純種產出/g, 'Pure Output')
      .replace(/主力產出/g, 'Main Output')
      .replace(/後期主力/g, 'Late-Game Main')
      .replace(/兼顧/g, 'Flex Output')
      .replace(/二階解鎖/g, 'Lv.30 Unlock')
      .replace(/解鎖/g, 'Unlock')
      .replace(/混產/g, 'Mixed Output')
      .replace(/補足/g, 'Supplement')
      .replace(/[（\(]體型日產\s*(\d+)~(\d+)\s*顆[）\)]/g, '(Sizes: $1~$2/day)')
      .replace(/[（\(]體型日產\s*(\d+)\s*顆[）\)]/g, '(Sizes: $1/day)')
      .replace(/[（\(]8種進化產量皆相同[）\)]/g, '(All 8 Evolutions Equal)')
      .replace(/顆\/天/g, '/day')
      .replace(/顆/g, 'items')
      .replace(/餐\/天/g, 'meals/day')
      .replace(/鑽石/g, 'Diamonds')
      .replace(/咖哩[,，\s]*濃湯/g, 'Curries/Stews')
      .replace(/沙拉/g, 'Salads')
      .replace(/甜點[,，\s]*飲料/g, 'Desserts/Drinks')
      .replace(/^(?:通知)$/g, 'Notice')
      .replace(/^(?:活動)$/g, 'Event')
      .replace(/^(?:企劃)$/g, 'Campaign')
      .replace(/^(?:更新通知)$/g, 'Update')
      .replace(/^(?:異常問題)$/g, 'Issue')
      .replace(/以及/g, 'and')
      .replace(/等\s*能夠培育/g, 'and other items to raise')
      .replace(/的道具\s*。?/g, 'items.')
      .replace(/「\s*/g, '"')
      .replace(/\s*」/g, '"');

    const out = res.trim();
    if (text.length <= 500) {
      if (_dynTextEnCacheCount > 3000) {
        for (const k in _dynTextEnCache) delete _dynTextEnCache[k];
        _dynTextEnCacheCount = 0;
      }
      _dynTextEnCache[text] = out;
      _dynTextEnCacheCount++;
    }
    return out;
  }
  // ─── 設定彈窗靜態模板建構器 (Settings Modal Shell Templates) ───
  function _getSettingsModalHtml(isMobileH5) {
    const flagBase = isMobileH5 ? '../assets/flags/' : 'assets/flags/';
    return isMobileH5 ? `<div class="settings-modal-container app-settings-dialog">
<div class="settings-modal-header">
<h3 class="settings-modal-title">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="3"></circle>
<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
</svg>
<span data-i18n="settings.title">系統設定</span>
</h3>
<button type="button" id="settings-modal-close-btn" class="settings-modal-close-btn" title="關閉" aria-label="關閉" data-i18n-title="common.close" data-i18n-aria="common.close">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<line x1="18" y1="6" x2="6" y2="18"></line>
<line x1="6" y1="6" x2="18" y2="18"></line>
</svg>
</button>
</div>
<div class="settings-modal-body app-settings-body">
<div class="app-settings-group">
<div class="app-group-header">
<span class="app-group-title">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
<circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
<circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
<circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2z"></path>
</svg>
<span data-i18n="settings.theme_section">外觀主題</span>
</span>
<div class="app-theme-invert-control-row">
<label class="app-theme-invert-title" for="app-theme-invert-switch" data-i18n="settings.theme_invert">反色模式</label>
<label class="switch switch-sm" for="app-theme-invert-switch" title="反色模式" data-i18n-title="header.invert_title">
<input type="checkbox" id="app-theme-invert-switch" class="switch-checkbox">
<span class="switch-slider"></span>
</label>
</div>
</div>
<div class="app-theme-grid">
<button type="button" class="theme-card-btn app-theme-chip active" data-theme-val="midnight">
<span class="theme-chip-dot theme-chip-dot--midnight"></span>
<span class="theme-chip-label" data-i18n="settings.theme_midnight">深邃夜空</span>
<span class="theme-chip-check">✓</span>
</button>
<button type="button" class="theme-card-btn app-theme-chip" data-theme-val="onyx">
<span class="theme-chip-dot theme-chip-dot--onyx"></span>
<span class="theme-chip-label" data-i18n="settings.theme_onyx">曜石暗影</span>
<span class="theme-chip-check">✓</span>
</button>
<button type="button" class="theme-card-btn app-theme-chip" data-theme-val="dawn">
<span class="theme-chip-dot theme-chip-dot--dawn"></span>
<span class="theme-chip-label" data-i18n="settings.theme_dawn">晨曦暖陽</span>
<span class="theme-chip-check">✓</span>
</button>
<button type="button" class="theme-card-btn app-theme-chip" data-theme-val="emerald">
<span class="theme-chip-dot theme-chip-dot--emerald"></span>
<span class="theme-chip-label" data-i18n="settings.theme_emerald">雅緻灰石</span>
<span class="theme-chip-check">✓</span>
</button>
</div>
</div>
<div class="app-settings-group">
<div class="app-group-header">
<span class="app-group-title">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"></circle>
<line x1="2" y1="12" x2="22" y2="12"></line>
<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
</svg>
<span data-i18n="settings.lang_section">介面語言</span>
</span>
</div>
<div class="app-segmented-lang">
<button type="button" id="lang-btn-zh" class="lang-btn app-segment-btn active" data-lang-val="zh-TW">
<img src="${flagBase}TW.webp" data-orig="https://flagsapi.com/TW/flat/64.png" alt="TW" class="lang-flag-icon" width="18" height="18" loading="lazy" decoding="async">
<span data-i18n="settings.lang_zh">繁體中文</span>
</button>
<button type="button" id="lang-btn-zh-cn" class="lang-btn app-segment-btn" data-lang-val="zh-CN">
<img src="${flagBase}CN.webp" data-orig="https://flagsapi.com/CN/flat/64.png" alt="CN" class="lang-flag-icon" width="18" height="18" loading="lazy" decoding="async">
<span data-i18n="settings.lang_zh_cn">简体中文</span>
</button>
<button type="button" id="lang-btn-en" class="lang-btn app-segment-btn" data-lang-val="en-US">
<img src="${flagBase}US.webp" data-orig="https://flagsapi.com/US/flat/64.png" alt="US" class="lang-flag-icon" width="18" height="18" loading="lazy" decoding="async">
<span data-i18n="settings.lang_en">English</span>
</button>
</div>
</div>
<div class="app-settings-group">
<div class="app-group-header">
<span class="app-group-title">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<polyline points="21 8 21 21 3 21 3 8"></polyline>
<rect x="1" y="3" width="22" height="5"></rect>
<line x1="10" y1="12" x2="14" y2="12"></line>
</svg>
<span data-i18n="settings.box_backup_section">倉庫備份與還原</span>
</span>
</div>
<div class="app-backup-card">
<div class="app-backup-btn-row">
<button type="button" id="settings-export-box-btn" class="app-backup-action-btn export-btn">
<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
<polyline points="7 10 12 15 17 10"></polyline>
<line x1="12" y1="15" x2="12" y2="3"></line>
</svg>
<span data-i18n="settings.box_export_btn">匯出備份 JSON</span>
</button>
<label class="app-backup-action-btn import-btn settings-import-label">
<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
<polyline points="17 8 12 3 7 8"></polyline>
<line x1="12" y1="3" x2="12" y2="15"></line>
</svg>
<span data-i18n="settings.box_import_btn">匯入還原 JSON</span>
<input type="file" id="settings-import-box-input" accept=".json" style="display:none;">
</label>
</div>
<div class="app-cloud-sync-card">
<div class="app-cloud-sync-info">
<strong class="app-cloud-sync-title" data-i18n="settings.cloud_sync_title">雲端即時同步</strong>
<span data-i18n="settings.cloud_sync_desc">跨裝置自動同步倉庫資料</span>
</div>
<button type="button" class="box-btn box-btn-cloud-sync is-guest app-cloud-sync-btn" onclick="window.CloudSync && window.CloudSync.openAuthModal()">
<span class="sync-dot dot-guest"></span>
<span class="sync-text" data-i18n="settings.cloud_sync_btn">登入 / 註冊</span>
</button>
</div>
</div>
</div>
<div class="app-settings-group">
<div class="app-group-header">
<span class="app-group-title">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
</svg>
<span data-i18n="settings.telemetry_section">系統健康與診斷</span>
</span>
</div>
<div class="app-backup-card">
<div class="settings-diag-desc">
<span data-i18n="settings.telemetry_desc">監控首屏載入耗時、Web Vitals 與本地快取健康狀態。若遇到功能異常，可一鍵複製診斷報告排查問題。</span>
</div>
<button type="button" id="settings-copy-diag-btn" class="app-backup-action-btn export-btn settings-copy-diag-btn" onclick="if(window.TelemetryManager){window.TelemetryManager.copyDiagnosticReport().then(function(ok){var l=(window.I18N&&window.I18N.getLanguage)?window.I18N.getLanguage():'zh-TW';alert(ok?(l==='en-US'?'Diagnostic report copied to clipboard!':(l==='zh-CN'?'诊断报告已复制至剪贴板！':'診斷報告已複製至剪貼簿！')):(l==='en-US'?'Copy failed':(l==='zh-CN'?'复制失败':'複製失敗')));});}">
<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
</svg>
<span data-i18n="settings.copy_diag_btn">複製系統診斷日誌報告</span>
</button>
</div>
</div>
<button type="button" id="settings-credits-btn" class="settings-credits-trigger-btn" onclick="window.openCreditsModal && window.openCreditsModal()">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"></circle>
<line x1="12" y1="16" x2="12" y2="12"></line>
<line x1="12" y1="8" x2="12.01" y2="8"></line>
</svg>
<span class="settings-credits-trigger-label" data-i18n="settings.credits_btn">資料來源與授權說明</span>
<svg class="settings-credits-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<polyline points="9 18 15 12 9 6"></polyline>
</svg>
</button>
</div>
</div>` : `<div class="settings-modal-container">
<div class="settings-modal-header">
<h3 class="settings-modal-title">
<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="3"></circle>
<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
</svg>
<span data-i18n="settings.title">系統設定</span>
</h3>
<button type="button" id="settings-modal-close-btn" class="settings-modal-close-btn" title="關閉" data-i18n-title="common.close" data-i18n-aria="common.close">✕</button>
</div>
<div class="settings-modal-body">
<div class="settings-section-card">
<div class="settings-section-header">
<div class="settings-section-title">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
<circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
<circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
<circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2z"></path>
</svg>
<span data-i18n="settings.theme_section">外觀主題風格</span>
</div>
<div class="theme-invert-control-row">
<label class="theme-invert-title" for="theme-invert-switch" data-i18n="settings.theme_invert">反色模式</label>
<label class="switch switch-sm" for="theme-invert-switch" title="反色模式" data-i18n-title="header.invert_title">
<input type="checkbox" id="theme-invert-switch" class="switch-checkbox">
<span class="switch-slider"></span>
</label>
</div>
</div>
<div class="theme-picker-grid">
<button type="button" class="theme-card-btn active" data-theme-val="midnight">
<div class="theme-card-header">
<div class="theme-card-palette">
<span class="theme-dot theme-dot--midnight-1"></span>
<span class="theme-dot theme-dot--midnight-2"></span>
<span class="theme-dot theme-dot--midnight-3"></span>
</div>
<span class="theme-card-badge" data-i18n="settings.theme_active">✓ 使用中</span>
</div>
<div class="theme-card-name" data-i18n="settings.theme_midnight">深邃夜空</div>
</button>
<button type="button" class="theme-card-btn" data-theme-val="onyx">
<div class="theme-card-header">
<div class="theme-card-palette">
<span class="theme-dot theme-dot--onyx-1"></span>
<span class="theme-dot theme-dot--onyx-2"></span>
<span class="theme-dot theme-dot--onyx-3"></span>
</div>
<span class="theme-card-badge" data-i18n="settings.theme_active">✓ 使用中</span>
</div>
<div class="theme-card-name" data-i18n="settings.theme_onyx">曜石暗影</div>
</button>
<button type="button" class="theme-card-btn" data-theme-val="dawn">
<div class="theme-card-header">
<div class="theme-card-palette">
<span class="theme-dot theme-dot--dawn-1"></span>
<span class="theme-dot theme-dot--dawn-2"></span>
<span class="theme-dot theme-dot--dawn-3"></span>
</div>
<span class="theme-card-badge" data-i18n="settings.theme_active">✓ 使用中</span>
</div>
<div class="theme-card-name" data-i18n="settings.theme_dawn">晨曦暖陽</div>
</button>
<button type="button" class="theme-card-btn" data-theme-val="emerald">
<div class="theme-card-header">
<div class="theme-card-palette">
<span class="theme-dot theme-dot--emerald-1"></span>
<span class="theme-dot theme-dot--emerald-2"></span>
<span class="theme-dot theme-dot--emerald-3"></span>
</div>
<span class="theme-card-badge" data-i18n="settings.theme_active">✓ 使用中</span>
</div>
<div class="theme-card-name" data-i18n="settings.theme_emerald">雅緻灰石</div>
</button>
</div>
</div>
<div class="settings-section-card">
<div class="settings-section-header">
<div class="settings-section-title">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"></circle>
<line x1="2" y1="12" x2="22" y2="12"></line>
<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
</svg>
<span data-i18n="settings.lang_section">介面語言</span>
</div>
</div>
<div class="lang-switcher-row">
<button type="button" id="lang-btn-zh" class="lang-btn active" data-lang-val="zh-TW">
<img src="${flagBase}TW.webp" data-orig="https://flagsapi.com/TW/flat/64.png" alt="TW" class="lang-flag-icon" width="22" height="22" loading="lazy" decoding="async">
<span data-i18n="settings.lang_zh">繁體中文</span>
</button>
<button type="button" id="lang-btn-zh-cn" class="lang-btn" data-lang-val="zh-CN">
<img src="${flagBase}CN.webp" data-orig="https://flagsapi.com/CN/flat/64.png" alt="CN" class="lang-flag-icon" width="22" height="22" loading="lazy" decoding="async">
<span data-i18n="settings.lang_zh_cn">简体中文</span>
</button>
<button type="button" id="lang-btn-en" class="lang-btn" data-lang-val="en-US">
<img src="${flagBase}US.webp" data-orig="https://flagsapi.com/US/flat/64.png" alt="US" class="lang-flag-icon" width="22" height="22" loading="lazy" decoding="async">
<span data-i18n="settings.lang_en">English</span>
</button>
</div>
</div>
<div class="settings-section-card">
<div class="settings-section-header">
<div class="settings-section-title">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<polyline points="21 8 21 21 3 21 3 8"></polyline>
<rect x="1" y="3" width="22" height="5"></rect>
<line x1="10" y1="12" x2="14" y2="12"></line>
</svg>
<span data-i18n="settings.box_backup_section">倉庫備份與還原</span>
</div>
</div>
<div class="settings-backup-row">
<button type="button" id="settings-export-box-btn" class="settings-backup-btn settings-export-btn">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
<polyline points="7 10 12 15 17 10"></polyline>
<line x1="12" y1="15" x2="12" y2="3"></line>
</svg>
<span data-i18n="settings.box_export_btn">匯出備份 JSON</span>
</button>
<label class="settings-backup-btn settings-import-btn settings-import-label">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
<polyline points="17 8 12 3 7 8"></polyline>
<line x1="12" y1="3" x2="12" y2="15"></line>
</svg>
<span data-i18n="settings.box_import_btn">匯入還原 JSON</span>
<input type="file" id="settings-import-box-input" accept=".json" style="display:none;">
</label>
</div>
<div class="app-cloud-sync-card app-cloud-sync-card--desktop">
<div class="app-cloud-sync-info">
<strong class="app-cloud-sync-title" data-i18n="settings.cloud_sync_title">雲端即時同步 (手機與電腦)</strong>
<span data-i18n="settings.cloud_sync_desc">登入帳號即可跨裝置秒級雙向同步個人倉庫</span>
</div>
<button type="button" class="box-btn box-btn-cloud-sync is-guest app-cloud-sync-btn app-cloud-sync-btn--desktop" onclick="window.CloudSync && window.CloudSync.openAuthModal()">
<span class="sync-dot dot-guest"></span>
<span class="sync-text" data-i18n="settings.cloud_sync_btn">登入 / 註冊</span>
</button>
</div>
</div>
<div class="settings-section-card">
<div class="settings-section-header">
<div class="settings-section-title">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
</svg>
<span data-i18n="settings.telemetry_section">系統健康與診斷</span>
</div>
</div>
<div class="settings-diag-desc settings-diag-desc--desktop">
<span data-i18n="settings.telemetry_desc">監控首屏載入耗時、Web Vitals 與本地快取健康狀態。若遇到功能異常，可一鍵複製診斷報告排查問題。</span>
</div>
<button type="button" id="settings-copy-diag-btn" class="settings-backup-btn settings-import-btn settings-copy-diag-btn" onclick="if(window.TelemetryManager){window.TelemetryManager.copyDiagnosticReport().then(function(ok){var l=(window.I18N&&window.I18N.getLanguage)?window.I18N.getLanguage():'zh-TW';alert(ok?(l==='en-US'?'Diagnostic report copied to clipboard!':(l==='zh-CN'?'诊断报告已复制至剪贴板！':'診斷報告已複製至剪貼簿！')):(l==='en-US'?'Copy failed':(l==='zh-CN'?'复制失败':'複製失敗')));});}">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
</svg>
<span data-i18n="settings.copy_diag_btn">複製系統診斷日誌報告</span>
</button>
</div>
<button type="button" id="settings-credits-btn" class="settings-credits-trigger-btn" onclick="window.openCreditsModal && window.openCreditsModal()">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"></circle>
<line x1="12" y1="16" x2="12" y2="12"></line>
<line x1="12" y1="8" x2="12.01" y2="8"></line>
</svg>
<span class="settings-credits-trigger-label" data-i18n="settings.credits_btn">資料來源與授權說明</span>
<svg class="settings-credits-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<polyline points="9 18 15 12 9 6"></polyline>
</svg>
</button>
</div>
</div>`;
  }

  function _getCreditsModalHtml() {
    return `<div class="settings-modal-container settings-credits-dialog">
<div class="settings-modal-header">
<h3 class="settings-modal-title">
<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"></circle>
<line x1="12" y1="16" x2="12" y2="12"></line>
<line x1="12" y1="8" x2="12.01" y2="8"></line>
</svg>
<span data-i18n="settings.credits_title">資料來源與授權說明</span>
</h3>
<button type="button" id="settings-credits-close-btn" class="settings-modal-close-btn" title="關閉" aria-label="關閉" data-i18n-title="common.close" data-i18n-aria="common.close">
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<line x1="18" y1="6" x2="6" y2="18"></line>
<line x1="6" y1="6" x2="18" y2="18"></line>
</svg>
</button>
</div>
<div class="settings-modal-body settings-credits-body">
<section class="settings-credits-section">
<h4 class="settings-credits-heading" data-i18n="settings.credits_sources_heading">參考網站與資料來源</h4>
<ul class="settings-credits-list">
<li>
<div class="settings-credits-row">
<a href="https://www.pokemonsleep.net/" target="_blank" rel="noopener noreferrer" class="settings-credits-link">Pokémon Sleep Official</a>
<span class="settings-credits-badge">Official</span>
</div>
<p class="settings-credits-desc" data-i18n="settings.credits_src_official">官方公告、活動排程與版本更新資訊</p>
</li>
<li>
<div class="settings-credits-row">
<a href="https://www.serebii.net/pokemonsleep/" target="_blank" rel="noopener noreferrer" class="settings-credits-link">Serebii.net</a>
<span class="settings-credits-badge">Fan Reference</span>
</div>
<p class="settings-credits-desc" data-i18n="settings.credits_src_serebii">遊戲資料參考與圖示素材來源（已轉存本機最佳化 WebP，避免熱連結消耗頻寬）</p>
</li>
<li>
<div class="settings-credits-row">
<a href="https://pks.raenonx.cc/" target="_blank" rel="noopener noreferrer" class="settings-credits-link">RaenonX Pokémon Sleep Wiki</a>
<span class="settings-credits-badge">Community</span>
</div>
<p class="settings-credits-desc" data-i18n="settings.credits_src_raenonx">寶可夢產量與技能機制數值交叉參考</p>
</li>
<li>
<div class="settings-credits-row">
<a href="https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/edit#gid=87785598" target="_blank" rel="noopener noreferrer" class="settings-credits-link">Community Data Sheet</a>
<span class="settings-credits-badge">Community</span>
</div>
<p class="settings-credits-desc" data-i18n="settings.credits_src_sheet">社群整理之寶可夢基礎參數與食材／技能機率表</p>
</li>
<li>
<div class="settings-credits-row">
<a href="https://flagsapi.com/" target="_blank" rel="noopener noreferrer" class="settings-credits-link">FlagsAPI</a>
<span class="settings-credits-badge">Public Utility</span>
</div>
<p class="settings-credits-desc" data-i18n="settings.credits_src_flags">語系國旗圖示（已快取於本機 WebP）</p>
</li>
</ul>
</section>
<section class="settings-credits-section">
<h4 class="settings-credits-heading" data-i18n="settings.credits_oss_heading">開源套件與字型授權</h4>
<ul class="settings-credits-list settings-credits-oss-list">
<li>
<div class="settings-credits-row">
<a href="https://github.com/remix-run/history" target="_blank" rel="noopener noreferrer" class="settings-credits-link">history (v5.3.0)</a>
<span class="settings-credits-badge">MIT</span>
</div>
</li>
<li>
<div class="settings-credits-row">
<a href="https://github.com/naptha/tesseract.js" target="_blank" rel="noopener noreferrer" class="settings-credits-link">Tesseract.js &amp; tessdata</a>
<span class="settings-credits-badge">Apache-2.0</span>
</div>
</li>
<li>
<div class="settings-credits-row">
<a href="https://github.com/supabase/supabase-js" target="_blank" rel="noopener noreferrer" class="settings-credits-link">@supabase/supabase-js</a>
<span class="settings-credits-badge">MIT</span>
</div>
</li>
<li>
<div class="settings-credits-row">
<a href="https://rsms.me/inter/" target="_blank" rel="noopener noreferrer" class="settings-credits-link">Inter Font (Rasmus Andersson)</a>
<span class="settings-credits-badge">SIL OFL-1.1</span>
</div>
</li>
<li>
<div class="settings-credits-row">
<a href="https://esbuild.github.io/" target="_blank" rel="noopener noreferrer" class="settings-credits-link">esbuild (Build Tool)</a>
<span class="settings-credits-badge">MIT</span>
</div>
</li>
</ul>
</section>
<section class="settings-credits-section settings-credits-section--last">
<h4 class="settings-credits-heading" data-i18n="settings.credits_disclaimer_heading">商標與免責聲明</h4>
<p class="settings-credits-disclaimer" data-i18n="settings.credits_disclaimer_text">本網站為玩家社群製作之非營利、非官方攻略輔助工具，與官方無任何隸屬關係。Pokémon、Pokémon Sleep 及相關遊戲名稱、圖像與商標均歸 Nintendo、Creatures Inc.、GAME FREAK inc. 及 SELECT BUTTON inc. 所有。本專案原始碼以 MIT License 開源釋出。</p>
</section>
</div>
</div>`;
  }

  function closeCreditsModal() {
    if (typeof document === "undefined") return;
    const modal = document.getElementById("settings-credits-modal");
    if (modal) modal.style.display = "none";
  }

  function openCreditsModal() {
    if (typeof document === "undefined") return;
    let modal = document.getElementById("settings-credits-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "settings-credits-modal";
      modal.className = "settings-modal-overlay settings-credits-overlay";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = _getCreditsModalHtml();
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeCreditsModal();
      });
      const closeBtn = modal.querySelector("#settings-credits-close-btn");
      if (closeBtn) closeBtn.addEventListener("click", closeCreditsModal);
      document.body.appendChild(modal);
    }
    if (typeof window !== "undefined" && window.I18N && typeof window.I18N.applyTranslations === "function") {
      window.I18N.applyTranslations();
    }
    modal.style.display = "flex";
  }

  if (typeof window !== "undefined") {
    window.openCreditsModal = openCreditsModal;
    window.closeCreditsModal = closeCreditsModal;
  }
  // ─── 靜態 Shell 動態掛載引擎 (Static HTML Shell Hydration Engine) ───
  let _shellsHydrated = false;
  function hydrateAppShells() {
    if (_shellsHydrated) return;
    if (typeof document === "undefined" || typeof document.getElementById !== "function") return;
    const isMobileH5 = !!(document.body && document.body.classList && typeof document.body.classList.contains === "function" && document.body.classList.contains("mobile-h5-app"));

    const settingsModal = document.getElementById("settings-modal");
    if (settingsModal && (!settingsModal.children || settingsModal.children.length === 0) && typeof _getSettingsModalHtml === "function") {
      settingsModal.innerHTML = _getSettingsModalHtml(isMobileH5);
    }

    const boxAuthOverlay = document.getElementById("box-auth-overlay");
    if (boxAuthOverlay && (!boxAuthOverlay.children || boxAuthOverlay.children.length === 0)) {
      boxAuthOverlay.innerHTML = `<div class="box-auth-prompt-card" onclick="window.CloudSync && window.CloudSync.openAuthModal('signin')">
<div class="box-auth-prompt-icon-wrap">
<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
</svg>
</div>
<h3 class="box-auth-prompt-title" data-i18n="box.auth_guest_title">登入啟用寶可夢雲端倉庫</h3>
<p class="box-auth-prompt-desc" data-i18n="box.auth_guest_desc">登入或自訂帳號註冊，即可享有電腦與手機跨裝置秒級雙向同步、即時雲端備份與完整寶可夢管理功能。</p>
<button type="button" class="box-auth-prompt-btn cloud-auth-btn btn-primary" onclick="event.stopPropagation(); window.CloudSync && window.CloudSync.openAuthModal('signin')">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
<polyline points="10 17 15 12 10 7"></polyline>
<line x1="15" y1="12" x2="3" y2="12"></line>
</svg>
<span data-i18n="box.auth_guest_login_btn">立即登入 / 註冊帳號</span>
</button>
<div class="box-auth-prompt-guest-row" onclick="event.stopPropagation()">
<button type="button" class="box-auth-guest-link" data-i18n="cloud.ui_prompt_guest" onclick="window.CloudSync && window.CloudSync.dismissBoxAuthOverlay()">以本機訪客模式暫時使用 (離線模式)</button>
</div>
</div>`;
    }

    const guideCard = document.getElementById("box-screenshot-guide-card");
    if (guideCard && (!guideCard.children || guideCard.children.length === 0)) {
      guideCard.innerHTML = isMobileH5 ? `<div class="box-guide-header">
<div class="box-guide-title">
<span data-i18n="box.guide_title">標準截圖示範例與必備資訊</span>
</div>
<button type="button" id="box-guide-toggle-btn" class="box-guide-toggle-btn" aria-expanded="false" data-i18n="box.guide_expand">展開說明</button>
</div>
<div id="box-guide-body" class="box-guide-body" style="display:none;">
<div class="box-guide-thumb-col">
<div class="box-guide-thumb-wrap" id="box-guide-thumb-wrap">
<img src="../assets/guide/standard_screenshot_guide.webp" alt="標準截圖示範例" class="box-guide-thumb-img" width="472" height="1024" loading="lazy" decoding="async">
</div>
</div>
</div>` : `<div class="box-guide-header">
<div class="box-guide-title">
<svg class="box-guide-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"></circle>
<line x1="12" y1="16" x2="12" y2="12"></line>
<line x1="12" y1="8" x2="12.01" y2="8"></line>
</svg>
<span data-i18n="box.guide_title">標準截圖示範例與必備資訊</span>
</div>
<button type="button" id="box-guide-toggle-btn" class="box-guide-toggle-btn" aria-expanded="true" data-i18n="box.guide_collapse">收合說明</button>
</div>
<div id="box-guide-body" class="box-guide-body">
<div class="box-guide-thumb-col">
<div class="box-guide-thumb-wrap" id="box-guide-thumb-wrap" title="點擊放大查看標準截圖範例" data-i18n-title="box.guide_click_zoom">
<img src="assets/guide/standard_screenshot_guide.webp" alt="標準截圖示範例" class="box-guide-thumb-img" width="472" height="1024" loading="lazy" decoding="async">
<div class="box-guide-thumb-overlay">
<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="11" cy="11" r="8"></circle>
<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
<line x1="11" y1="8" x2="11" y2="14"></line>
<line x1="8" y1="11" x2="14" y2="11"></line>
</svg>
<span data-i18n="box.guide_click_zoom">點擊放大檢視</span>
</div>
</div>
<span class="box-guide-thumb-caption" data-i18n="box.guide_sample_label">官方遊戲詳細資訊全幅示範</span>
</div>
<div class="box-guide-info-col">
<div class="box-guide-subtitle" data-i18n="box.guide_info_heading">標準截圖必備 5 大核心資訊 (確保 100% 辨識率)：</div>
<div class="box-guide-items-grid">
<div class="box-guide-item">
<span class="box-guide-num">[1]</span>
<div class="box-guide-item-content">
<strong data-i18n="box.guide_item1_title">頂部資訊 (名稱與等級)</strong>
<p data-i18n="box.guide_item1_desc">包含完整的寶可夢名稱 (如 赫拉克羅斯) 與等級 (如 Lv. 52), 文字清晰無遮蔽。</p>
</div>
</div>
<div class="box-guide-item">
<span class="box-guide-num">[2]</span>
<div class="box-guide-item-content">
<strong data-i18n="box.guide_item2_title">食材組合 (Lv.1 / 30 / 60)</strong>
<p data-i18n="box.guide_item2_desc">清晰顯示三個等級之解鎖食材圖示與獲得數量 (如 甜甜蜜x1, 品鮮蘑菇x1, 甜甜蜜x4)。</p>
</div>
</div>
<div class="box-guide-item">
<span class="box-guide-num">[3]</span>
<div class="box-guide-item-content">
<strong data-i18n="box.guide_item3_title">主技能資訊</strong>
<p data-i18n="box.guide_item3_desc">顯示完整主技能名稱 (如 健美 / 料理輔助S) 與目前技能等級 (如 Lv.7)。</p>
</div>
</div>
<div class="box-guide-item">
<span class="box-guide-num">[4]</span>
<div class="box-guide-item-content">
<strong data-i18n="box.guide_item4_title">副技能欄位 (全部 5 格)</strong>
<p data-i18n="box.guide_item4_desc">完整露出 Lv.10 至 Lv.80 共 5 個副技能方塊按鈕, 無選單或彈窗覆蓋遮擋。</p>
</div>
</div>
<div class="box-guide-item">
<span class="box-guide-num">[5]</span>
<div class="box-guide-item-content">
<strong data-i18n="box.guide_item5_title">性格與能力修正</strong>
<p data-i18n="box.guide_item5_desc">底部性格名稱 (如 慎重) 及對應的主技能發動率 / 食材發現率加減成箭頭 (▲▲ / ▼▼)。</p>
</div>
</div>
</div>
<div class="box-guide-tips">
<span class="box-guide-tip-badge" data-i18n="box.guide_tip_badge">提示</span>
<span data-i18n="box.guide_tip_text">請截取遊戲中「詳細資訊」完整畫面, 避開半透明浮動選單覆蓋, 即可實現高精準度秒速辨識！</span>
</div>
</div>
</div>`;
    }

    const guideLightbox = document.getElementById("box-guide-lightbox-modal");
    if (guideLightbox && (!guideLightbox.children || guideLightbox.children.length === 0)) {
      guideLightbox.innerHTML = isMobileH5 ? `<div class="box-guide-lightbox-dialog">
<button type="button" id="box-guide-lightbox-close" class="box-guide-lightbox-close" aria-label="關閉大圖" data-i18n-aria="common.close" data-i18n-title="common.close">✕</button>
<img src="../assets/guide/standard_screenshot_guide.webp" alt="標準截圖完整大圖" class="box-guide-lightbox-img" width="472" height="1024" loading="lazy" decoding="async">
</div>` : `<div class="box-guide-lightbox-dialog">
<button type="button" id="box-guide-lightbox-close" class="box-guide-lightbox-close" aria-label="關閉大圖" data-i18n-aria="common.close" data-i18n-title="common.close">✕</button>
<img src="assets/guide/standard_screenshot_guide.webp" alt="標準截圖完整大圖" class="box-guide-lightbox-img" width="472" height="1024" loading="lazy" decoding="async">
</div>`;
    }

    const newsPanel = document.getElementById("panel-news");
    if (newsPanel && (!newsPanel.children || newsPanel.children.length === 0)) {
      newsPanel.innerHTML = isMobileH5 ? `<section class="controls-container mobile-controls-container">
<div class="search-box news-search-box">
<span class="search-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
<circle cx="11" cy="11" r="7"></circle>
<line x1="21" y1="21" x2="16.5" y2="16.5"></line>
</svg>
</span>
<input type="text" id="news-search-input" class="search-input news-search-input"
placeholder="搜尋公告標題、關鍵字、寶可夢..."
data-i18n-placeholder="news.search_placeholder"
data-i18n-aria="news.search_placeholder"
aria-label="搜尋新聞公告">
<button type="button" id="news-search-clear" class="search-clear-btn" style="display:none;" title="清空搜尋" aria-label="清空搜尋" data-i18n-title="pokedex.clear" data-i18n-aria="pokedex.clear">✕</button>
</div>
<div id="news-category-tags" class="news-category-tags"></div>
<div id="news-event-timeline" class="news-timeline-container mobile-touch-scroll"></div>
<div class="news-info-bar">
<div id="news-count-badge" class="result-count" data-i18n="news.loading">載入最新公告中...</div>
</div>
</section>
<section class="news-content-container">
<div id="news-list-container" class="news-list-grid">
<div class="app-loading-view">
<div class="app-loading-spinner"></div>
<div class="app-loading-text" data-i18n="news.loading">載入最新公告中...</div>
</div>
</div>
<footer class="news-minimal-footer">
<p class="news-footer-source" data-i18n-html="news.source_full_hint">
由 AI 自動提煉核心亮點 · 來源：<a href="https://www.pokemonsleep.net/zh/news/" target="_blank" rel="noopener noreferrer">Pokémon Sleep 繁體中文官方網站</a>
</p>
</footer>
</section>` : `<section class="controls-container" aria-label="News Search and Category Controls">
<div id="news-event-timeline" class="news-timeline-container"></div>
<div class="news-filter-card">
<div class="news-top-bar">
<div id="news-category-tags" class="news-category-tags">
</div>
<div class="search-box news-search-box">
<span class="search-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
<circle cx="11" cy="11" r="7"></circle>
<line x1="21" y1="21" x2="16.5" y2="16.5"></line>
</svg>
</span>
<input type="text" id="news-search-input" class="search-input news-search-input"
placeholder="搜尋公告標題、關鍵字、寶可夢..."
data-i18n-placeholder="news.search_placeholder"
data-i18n-aria="news.search_placeholder"
aria-label="搜尋新聞公告">
<button type="button" id="news-search-clear" class="search-clear-btn" style="display:none;" title="清空搜尋" aria-label="清空搜尋" data-i18n-title="pokedex.clear" data-i18n-aria="pokedex.clear">✕</button>
</div>
</div>
<div class="news-info-bar">
<div id="news-count-badge" class="result-count" data-i18n="news.loading">
載入最新官方消息中...
</div>
</div>
</div>
</section>
<section class="news-content-container">
<div id="news-list-container" class="news-list-grid">
<div class="news-loading-placeholder" data-i18n="news.loading">
最新新聞與公告載入中...
</div>
</div>
<footer class="news-minimal-footer">
<p class="news-footer-source" data-i18n-html="news.source_full_hint">
由 AI 自動提煉核心亮點 · 來源：<a href="https://www.pokemonsleep.net/zh/news/" target="_blank" rel="noopener noreferrer">Pokémon Sleep 繁體中文官方網站</a>
</p>
</footer>
</section>`;
    }
    const subskillGroup = document.getElementById("box-subskill-group");
    if (subskillGroup && (!subskillGroup.children || subskillGroup.children.length === 0)) {
      subskillGroup.innerHTML = isMobileH5 ? `<div class="box-subskill-header-row">
<label class="box-form-label" data-i18n="box.modal_poke_subskills">副技能配置</label>
<button type="button" id="box-subskill-clear-all-btn" class="box-subskill-clear-btn" data-i18n="box.modal_clear_all_subskills">✕ 清空全部</button>
</div>
<input type="hidden" id="modal-subskill-1" value="">
<input type="hidden" id="modal-subskill-2" value="">
<input type="hidden" id="modal-subskill-3" value="">
<input type="hidden" id="modal-subskill-4" value="">
<input type="hidden" id="modal-subskill-5" value="">
<div class="box-subskill-slots-row" id="box-subskill-slots-row">
<button type="button" class="box-subskill-slot-btn active" data-slot="1">
<span class="slot-lvl-header">Lv.10</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="2">
<span class="slot-lvl-header">Lv.25</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="3">
<span class="slot-lvl-header">Lv.50</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="4">
<span class="slot-lvl-header">Lv.70</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="5">
<span class="slot-lvl-header">Lv.80</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
</div>
<div class="box-subskill-palette" id="box-subskill-palette">
<div class="subskill-tier-section">
<div class="subskill-tier-label gold-label" data-i18n="box.modal_gold_skills">金色頂級技能</div>
<div class="subskill-chips-row" id="subskill-chips-gold"></div>
</div>
<div class="subskill-tier-section">
<div class="subskill-tier-label blue-label" data-i18n="box.modal_blue_skills">藍色高階技能</div>
<div class="subskill-chips-row" id="subskill-chips-blue"></div>
</div>
<div class="subskill-tier-section">
<div class="subskill-tier-label white-label" data-i18n="box.modal_white_skills">白色基礎技能</div>
<div class="subskill-chips-row" id="subskill-chips-white"></div>
</div>
</div>
` : `<div class="box-subskill-header-row">
<label class="box-form-label" data-i18n="box.modal_poke_subskills">副技能配置</label>
<button type="button" id="box-subskill-clear-all-btn" class="box-subskill-clear-btn" data-i18n="box.modal_clear_all_subskills" data-i18n-title="box.modal_clear_all_subskills" title="清空全部副技能">✕ 清空全部</button>
</div>
<input type="hidden" id="modal-subskill-1" value="">
<input type="hidden" id="modal-subskill-2" value="">
<input type="hidden" id="modal-subskill-3" value="">
<input type="hidden" id="modal-subskill-4" value="">
<input type="hidden" id="modal-subskill-5" value="">
<div class="box-subskill-slots-row" id="box-subskill-slots-row">
<button type="button" class="box-subskill-slot-btn active" data-slot="1">
<span class="slot-lvl-header">Lv.10</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="2">
<span class="slot-lvl-header">Lv.25</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="3">
<span class="slot-lvl-header">Lv.50</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="4">
<span class="slot-lvl-header">Lv.70</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
<button type="button" class="box-subskill-slot-btn" data-slot="5">
<span class="slot-lvl-header">Lv.80</span>
<span class="slot-val-badge slot-val-empty" data-i18n="box.subskill_locked">-- 未解鎖 --</span>
</button>
</div>
<div class="box-subskill-palette" id="box-subskill-palette">
<div class="subskill-tier-section">
<div class="subskill-tier-label gold-label" data-i18n="box.modal_gold_skills">金色頂級技能</div>
<div class="subskill-chips-row" id="subskill-chips-gold"></div>
</div>
<div class="subskill-tier-section">
<div class="subskill-tier-label blue-label" data-i18n="box.modal_blue_skills">藍色高階技能</div>
<div class="subskill-chips-row" id="subskill-chips-blue"></div>
</div>
<div class="subskill-tier-section">
<div class="subskill-tier-label white-label" data-i18n="box.modal_white_skills">白色基礎技能</div>
<div class="subskill-chips-row" id="subskill-chips-white"></div>
</div>
</div>
`;
    }

    const ingStrip = document.getElementById("box-ing-strip-shell");
    if (ingStrip && (!ingStrip.children || ingStrip.children.length === 0)) {
      ingStrip.innerHTML = isMobileH5 ? `<div class="box-ing-slot-group">
<span class="box-ing-lvl-tag" data-i18n="box.modal_ing_lv1">Lv.1</span>
<div id="modal-ing-options-1" class="box-ing-options-list"></div>
</div>
<div class="box-ing-slot-group">
<span class="box-ing-lvl-tag" data-i18n="box.modal_ing_lv30">Lv.30</span>
<div id="modal-ing-options-2" class="box-ing-options-list"></div>
</div>
<div class="box-ing-slot-group">
<span class="box-ing-lvl-tag" data-i18n="box.modal_ing_lv60">Lv.60</span>
<div id="modal-ing-options-3" class="box-ing-options-list"></div>
</div>` : `<div class="box-ing-slot-group">
<span class="box-ing-lvl-tag" data-i18n="box.modal_ing_lv1">Lv.1</span>
<div id="modal-ing-options-1" class="box-ing-options-list"></div>
</div>
<span class="box-ing-slot-sep">|</span>
<div class="box-ing-slot-group">
<span class="box-ing-lvl-tag" data-i18n="box.modal_ing_lv30">Lv.30</span>
<div id="modal-ing-options-2" class="box-ing-options-list"></div>
</div>
<span class="box-ing-slot-sep">|</span>
<div class="box-ing-slot-group">
<span class="box-ing-lvl-tag" data-i18n="box.modal_ing_lv60">Lv.60</span>
<div id="modal-ing-options-3" class="box-ing-options-list"></div>
</div>`;
    }

    const potSel = document.getElementById("pot-filter-select");
    if (potSel && (!potSel.children || potSel.children.length === 0)) {
      potSel.innerHTML = `<option value="0" data-i18n="recipe.all">全部</option>
<option value="35" data-i18n="recipe.pot_35">≥ 35（中階料理）</option>
<option value="55" data-i18n="recipe.pot_55">≥ 55（中高階料理）</option>
<option value="67" data-i18n="recipe.pot_67">≥ 67（高階大料理）</option>
<option value="87" data-i18n="recipe.pot_87">≥ 87（特階大料理）</option>
<option value="100" data-i18n="recipe.pot_100">≥ 100（頂級究極）</option>`;
    }

    const recSortSel = document.getElementById("recipe-sort-select");
    if (recSortSel && (!recSortSel.children || recSortSel.children.length === 0)) {
      recSortSel.innerHTML = `<option value="energy-desc" data-i18n="recipe.sort_energy_desc">食譜能量 ↓（高→低）</option>
<option value="energy-asc" data-i18n="recipe.sort_energy_asc">食譜能量 ↑（低→高）</option>
<option value="pot-asc" data-i18n="recipe.sort_pot_asc">鍋子容量 ↑（小→大）</option>
<option value="pot-desc" data-i18n="recipe.sort_pot_desc">鍋子容量 ↓（大→小）</option>
<option value="name-asc" data-i18n="recipe.sort_name_asc">名稱排序</option>`;
    }

    const skillLvSel = document.getElementById("modal-poke-skill-level");
    if (skillLvSel && (!skillLvSel.children || skillLvSel.children.length === 0)) {
      skillLvSel.innerHTML = `<option value="1">Lv. 1</option>
<option value="2">Lv. 2</option>
<option value="3">Lv. 3</option>
<option value="4">Lv. 4</option>
<option value="5">Lv. 5</option>
<option value="6">Lv. 6</option>
<option value="7">Lv. 7</option>`;
    }

    const boxBanner = document.getElementById("box-top-banner-shell");
    if (boxBanner && (!boxBanner.children || boxBanner.children.length === 0)) {
      boxBanner.innerHTML = `<div class="box-banner-text">
<h2 class="box-banner-title" data-i18n="box.banner_title">我的寶可夢倉庫 & 截圖智能辨識</h2>
<p class="box-banner-desc" data-i18n="box.banner_desc">支援上傳遊戲截圖自動辨識等級、食材組合、副技能與性格，亦可隨時手動錄入與編輯。</p>
</div>
<div class="box-banner-actions">
<input type="file" id="box-file-input" accept="image/*" multiple style="display:none;">
<button type="button" id="box-upload-btn" class="box-btn box-upload-btn-primary" title="上傳遊戲截圖自動辨識" data-i18n-title="box.upload_screenshots" data-i18n="box.upload_screenshots">上傳截圖辨識</button>
<button type="button" id="box-toggle-guide-btn" class="box-btn box-btn-secondary" style="display:none;" title="展開/收合 截圖拖曳與示範指引" data-i18n-title="box.toggle_guide" data-i18n="box.toggle_guide">截圖指引</button>
<button type="button" id="box-manual-add-btn" class="box-btn box-btn-primary" data-i18n="box.add_pokemon">手動新增寶可夢</button>
</div>`;
    }

    const boxDrop = document.getElementById("box-dropzone");
    if (boxDrop && !isMobileH5 && (!boxDrop.children || boxDrop.children.length === 0)) {
      boxDrop.innerHTML = `<div class="box-dropzone-inner">
<span class="box-dropzone-icon">
<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
<circle cx="12" cy="13" r="4"></circle>
</svg>
</span>
<div class="box-dropzone-content">
<div class="box-dropzone-title" data-i18n="box.dropzone_title">點擊或多選/批次拖曳「寶可夢資料截圖」至此，或直接按 <kbd>Ctrl+V</kbd> / <kbd>Cmd+V</kbd> 貼上</div>
<div class="box-dropzone-sub" data-i18n="box.dropzone_sub">自動批次辨識：寶可夢名稱 · 等級 · Lv.1/30/60 食材組合 · 5 格副技能 · 性格加成 · 智能防重保護</div>
</div>
</div>
<div id="box-scanner-status" class="box-scanner-status" style="display:none;"></div>`;
    }

    const boxSearchRow = document.getElementById("box-search-filter-row");
    if (boxSearchRow && (!boxSearchRow.children || boxSearchRow.children.length === 0)) {
      boxSearchRow.innerHTML = `<div class="search-box">
<span class="search-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
<circle cx="11" cy="11" r="7"></circle>
<line x1="21" y1="21" x2="16.5" y2="16.5"></line>
</svg>
</span>
<input type="text" id="box-search-input" class="search-input"
placeholder="搜尋倉庫寶可夢名稱、暱稱、性格、副技能..."
data-i18n-placeholder="box.search_placeholder"
data-i18n-aria="box.search_placeholder"
aria-label="搜尋個人倉庫">
<button type="button" id="box-search-clear" class="search-clear-btn" style="display:none;" title="清空搜尋" aria-label="清空搜尋" data-i18n-title="pokedex.clear" data-i18n-aria="pokedex.clear">✕</button>
</div>
<div class="view-mode-toggle">
<button id="box-toggle-grid" class="toggle-btn active" data-i18n="pokedex.view_cards">卡片</button>
<button id="box-toggle-table" class="toggle-btn" data-i18n="pokedex.view_table">表格</button>
</div>`;
    }

    const hiddenFooter = document.getElementById("app-hidden-footer");
    if (hiddenFooter && (!hiddenFooter.children || hiddenFooter.children.length === 0)) {
      hiddenFooter.innerHTML = `<p data-i18n-html="footer.copyright">
Pokémon Sleep 寶可夢資料庫 &copy; 2026 ·
<a href="https://github.com/s102213039/pokemon-sleep-app" target="_blank" rel="noopener noreferrer">GitHub 原始碼</a> ·
Powered by <a href="https://www.serebii.net/" target="_blank" rel="noopener noreferrer">Serebii.net</a>
</p>
<p class="app-footer-sync-note" data-i18n="footer.sync_note">
同步功能透過 GitHub Actions 執行，點擊「同步資料」後約需 60-120 秒生效。
需先在「設定」中填入 GitHub PAT Token。
</p>`;
    }

    const appRecCtrl = document.getElementById("app-recipe-controls");
    if (appRecCtrl && (!appRecCtrl.children || appRecCtrl.children.length === 0)) {
      appRecCtrl.innerHTML = `<div class="search-filter-row">
<div class="search-box recipe-search-box-full">
<span class="search-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
<circle cx="11" cy="11" r="7"></circle>
<line x1="21" y1="21" x2="16.5" y2="16.5"></line>
</svg>
</span>
<input type="text" id="recipe-search-input" class="search-input"
placeholder="搜尋料理名稱、食材..."
data-i18n-placeholder="recipes.search_placeholder"
data-i18n-aria="recipes.search_placeholder"
aria-label="搜尋料理">
<button type="button" id="recipe-search-clear" class="search-clear-btn" style="display:none;" title="清空搜尋" aria-label="清空搜尋" data-i18n-title="pokedex.clear" data-i18n-aria="pokedex.clear">
<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
<line x1="18" y1="6" x2="6" y2="18"></line>
<line x1="6" y1="6" x2="18" y2="18"></line>
</svg>
</button>
</div>
</div>`;
    }

    const dockSvgs = {"pokemon":"<svg class=\"dock-svg\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"10\"></circle>\n<path d=\"M2 12h7\"></path>\n<path d=\"M15 12h7\"></path>\n<circle cx=\"12\" cy=\"12\" r=\"3\"></circle>\n</svg>","recipes":"<svg class=\"dock-svg\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M3 11h18a1 1 0 0 1 1 1v2a7 7 0 0 1-14 0v-2\"></path>\n<path d=\"M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5\"></path>\n<line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"4\"></line>\n</svg>","wiki":"<svg class=\"dock-svg\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"></path>\n<path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"></path>\n<line x1=\"8\" y1=\"6\" x2=\"16\" y2=\"6\"></line>\n<line x1=\"8\" y1=\"10\" x2=\"14\" y2=\"10\"></line>\n</svg>","box":"<svg class=\"dock-svg\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"></path>\n<polyline points=\"3.27 6.96 12 12.01 20.73 6.96\"></polyline>\n<line x1=\"12\" y1=\"22.08\" x2=\"12\" y2=\"12\"></line>\n</svg>","news":"<svg class=\"dock-svg\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1\"></path>\n<path d=\"M19 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-5v14z\"></path>\n<line x1=\"7\" y1=\"8\" x2=\"11\" y2=\"8\"></line>\n<line x1=\"7\" y1=\"12\" x2=\"11\" y2=\"12\"></line>\n<line x1=\"7\" y1=\"16\" x2=\"9\" y2=\"16\"></line>\n</svg>"};
    if (typeof document.querySelectorAll === "function") {
      document.querySelectorAll("[data-dock-svg]").forEach(el => {
        const key = el.getAttribute("data-dock-svg");
        if (dockSvgs[key] && (!el.children || el.children.length === 0)) el.innerHTML = dockSvgs[key];
      });
      const cSvgs = {"header":"<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<polyline points=\"23 4 23 10 17 10\"></polyline>\n<polyline points=\"1 20 1 14 7 14\"></polyline>\n<path d=\"M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15\"></path>\n</svg>","overwrite":"<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-1.19\"/>\n</svg>","edit":"<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"></path>\n<path d=\"M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z\"></path>\n</svg>","savenew":"<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"></line>\n<line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"></line>\n</svg>"};
      document.querySelectorAll("[data-conflict-svg]").forEach(el => {
        const key = el.getAttribute("data-conflict-svg");
        if (cSvgs[key] && (!el.children || el.children.length === 0)) el.innerHTML = cSvgs[key];
      });
    }
    if (settingsModal || boxAuthOverlay || guideCard || newsPanel) {
      _shellsHydrated = true;
    }
  }
  const SUPPORTED_LANGS = ['zh-TW', 'zh-CN', 'en-US'];

  function _getLocalePackUrl(lang) {
    let base = (typeof window !== 'undefined' && window.__DATA_BASE_PATH__) ? window.__DATA_BASE_PATH__ : '';
    let ver = '';
    if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
      const refScript =
        document.querySelector('script[src*="i18n.zh-TW.min.js"]') ||
        document.querySelector('script[src*="boot-core.min.js"]') ||
        document.querySelector('script[src*="i18n.core.min.js"]');
      if (refScript && refScript.src) {
        const vm = refScript.src.match(/\?v=([0-9A-Za-z_]+)/);
        if (vm) ver = `?v=${vm[1]}`;
      }
      if (!base && typeof location !== 'undefined' && location.pathname && location.pathname.includes('/app/')) {
        base = '../';
      }
    }
    return `${base}js/core/i18n.${lang}.min.js${ver}`;
  }

  function _hydrateLoadedLocalePack(lang) {
    if (typeof window === 'undefined' || !window.__I18N_PACKS__ || !window.__I18N_PACKS__[lang]) return false;
    const pack = window.__I18N_PACKS__[lang];
    if (pack.dict) {
      DICTIONARY[lang] = pack.dict;
      RESOLVED_BUNDLES[lang] = pack.dict;
      if (LOCALE_STRATEGIES[lang]) {
        LOCALE_STRATEGIES[lang].dict = pack.dict;
      }
    }
    return true;
  }

  function _ensureLocalePackLoaded(lang) {
    if (typeof window === 'undefined' || !window.__I18N_SPLIT__) return Promise.resolve(true);
    if (_hydrateLoadedLocalePack(lang)) return Promise.resolve(true);
    const url = _getLocalePackUrl(lang);
    const loader = (window.DOMUtils && typeof window.DOMUtils.loadScriptOnce === 'function')
      ? window.DOMUtils.loadScriptOnce(url)
      : Promise.resolve(false);
    return loader.then((ok) => ok ? _hydrateLoadedLocalePack(lang) : false);
  }

  function initLanguage() {
    let initialLang = DEFAULT_LANG;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        initialLang = saved;
      }
    } catch (e) {}

    let pendingLang = '';
    if (typeof window !== 'undefined' && window.__I18N_SPLIT__) {
      _hydrateLoadedLocalePack(DEFAULT_LANG);
      if (!_hydrateLoadedLocalePack(initialLang)) {
        pendingLang = initialLang;
        initialLang = DEFAULT_LANG;
      }
    }

    syncActiveLocale(initialLang);

    if (typeof hydrateAppShells === 'function') {
      hydrateAppShells();
    }

    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('lang', activeStrategy.docLang);
      document.documentElement.setAttribute('data-lang', activeStrategy.dataLang);
      const onReady = () => {
        if (typeof hydrateAppShells === 'function') {
          hydrateAppShells();
        }
        updatePageTranslations();
      };
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onReady);
      } else {
        onReady();
      }
    }

    if (pendingLang) {
      _ensureLocalePackLoaded(pendingLang).then((ok) => {
        if (ok) setLanguage(pendingLang);
      }).catch(() => {});
    }
  }

  function getLanguage() {
    return currentLang;
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    if (typeof window !== 'undefined' && window.__I18N_SPLIT__ && !_hydrateLoadedLocalePack(lang)) {
      _ensureLocalePackLoaded(lang).then((ok) => {
        if (ok) setLanguage(lang);
      }).catch(() => {});
      return;
    }
    syncActiveLocale(lang);
    try {
      localStorage.setItem(STORAGE_KEY_LANG, activeStrategy.lang);
    } catch (e) {}

    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('lang', activeStrategy.docLang);
      document.documentElement.setAttribute('data-lang', activeStrategy.dataLang);
      updatePageTranslations();
    }

    // 通知各模組刷新
    if (typeof window !== 'undefined') {
      if (window.PokemonApp && typeof window.PokemonApp.render === 'function') {
        window.PokemonApp.render(true);
      }
      if (window.RecipesApp && typeof window.RecipesApp.render === 'function') {
        window.RecipesApp.render(true);
      }
      if (window.WikiDB && typeof window.WikiDB.renderWikiLayout === 'function') {
        const wikiPanel = document.getElementById('panel-wiki');
        if (wikiPanel) {
          window.WikiDB.renderWikiLayout(wikiPanel);
          if (wikiPanel.style && wikiPanel.style.display !== 'none' && typeof window.WikiDB.switchSubTab === 'function' && typeof window.WikiDB.getCurrentSubTab === 'function') {
            try { window.WikiDB.switchSubTab(window.WikiDB.getCurrentSubTab()); } catch (e) {}
          }
          // 重新渲染後執行必要的計算（renderWikiLayout 已包含座標天梯渲染，無須重複 refreshCoordinateLadder）
          if (typeof window.WikiDB.recalcTriggerChance === 'function') window.WikiDB.recalcTriggerChance();
          if (typeof window.WikiDB.recalcSleepDays === 'function') window.WikiDB.recalcSleepDays();
        }
      } else if (window.WikiDB && typeof window.WikiDB.init === 'function') {
        window.WikiDB.init();
      }
      if (window.PokemonBoxApp && typeof window.PokemonBoxApp.renderBox === 'function') {
        window.PokemonBoxApp.renderBox();
      }
      if (window.NewsApp && typeof window.NewsApp.render === 'function') {
        window.NewsApp.render(true);
      }
      if (window.AppraisalLab && typeof window.AppraisalLab.renderLab === 'function') {
        const labCont = document.getElementById('appraisal-lab-container');
        if (labCont) window.AppraisalLab.renderLab(labCont);
      }
      if (window.CloudSync) {
        if (typeof window.CloudSync.updateSyncUI === 'function') {
          try { window.CloudSync.updateSyncUI(); } catch (e) {}
        }
        if (typeof window.CloudSync.updateBoxAuthOverlay === 'function') {
          try { window.CloudSync.updateBoxAuthOverlay(); } catch (e) {}
        }
      }
      if (window.SubtabPager && typeof window.SubtabPager.syncAll === 'function') {
        try {
          window.SubtabPager.syncAll(false);
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(() => { try { window.SubtabPager.syncAll(false); } catch (e) {} });
          }
        } catch (e) {}
      }
      if (typeof CustomEvent !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('appLanguageChanged', { detail: { lang: currentLang } }));
      }
    }
  }

  // ─── 全域正規化與多層級容錯查找引擎 (Universal Normalization Engine) ───
  function normalizeSearchKey(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .trim()
      .replace(/（/g, '(')
      .replace(/）/g, ')')
      .replace(/【/g, '[')
      .replace(/】/g, ']')
      .replace(/：/g, ':')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .replace(/\[\s+/g, '[')
      .replace(/\s+\]/g, ']')
      .replace(/恢復/g, '回復')
      .replace(/恢/g, '回')
      .replace(/\s+/g, ' ');
  }

  function compactSearchKey(str) {
    if (!str || typeof str !== 'string') return '';
    return str.replace(/\s+/g, '').replace(/（/g, '(').replace(/）/g, ')').replace(/恢/g, '回');
  }

  function ensureDictIndex(dict) {
    if (dict.__normIndex && dict.__compactIndex) return;
    const normIdx = Object.create(null);
    const compactIdx = Object.create(null);
    for (const key in dict) {
      if (!Object.prototype.hasOwnProperty.call(dict, key)) continue;
      const val = dict[key];
      const nKey = normalizeSearchKey(key);
      if (nKey && normIdx[nKey] === undefined) normIdx[nKey] = val;
      const cKey = compactSearchKey(key);
      if (cKey && compactIdx[cKey] === undefined) compactIdx[cKey] = val;
    }
    try {
      Object.defineProperty(dict, '__normIndex', { value: normIdx, enumerable: false, configurable: true });
      Object.defineProperty(dict, '__compactIndex', { value: compactIdx, enumerable: false, configurable: true });
    } catch (e) {}
  }

  function lookupBilingualDict(dict, query, lang) {
    if (!query || !dict) return null;
    const str = String(query).trim();
    if (!str) return '';
    const strategy = _getStrategy(lang);

    // Level 1: 直接精確命中 (Direct Fast Match)
    if (dict[str] !== undefined) {
      return strategy.resolveLookupVal(dict[str], str);
    }

    // 建立或讀取 O(1) 預索引表 (Pre-indexed O(1) Lookup Maps)
    ensureDictIndex(dict);

    // Level 2: 標點符號與括號正規化比對 (O(1) Normalized Match)
    const normTarget = normalizeSearchKey(str);
    if (dict.__normIndex && dict.__normIndex[normTarget] !== undefined) {
      return strategy.resolveLookupVal(dict.__normIndex[normTarget], str);
    }

    // Level 3: 緊湊無視空格比對 (O(1) Compact Match without Whitespace)
    const compactTarget = compactSearchKey(str);
    if (dict.__compactIndex && dict.__compactIndex[compactTarget] !== undefined) {
      return strategy.resolveLookupVal(dict.__compactIndex[compactTarget], str);
    }

    return strategy.fallbackLookup(str);
  }

  const _I18N_FALLBACK_CAPS = /* @GAME_CONFIG_FALLBACK_START */ {"POKEMON_LEVEL_CAP":70,"RECIPE_LEVEL_CAP":70,"THEORETICAL_MAX_LEVEL":100,"ISLAND_BONUS_CAP":95,"ISLAND_BONUS_STEP":5,"BASE_POT_CAPACITY_CAP":87,"POT_EXPANSION_CAP":300,"RECIPE_MAX_BONUS_PCT":258,"SUBSKILL_UNLOCK_LEVELS":[10,25,50,70,80]} /* @GAME_CONFIG_FALLBACK_END */;

  function _resolveDynamicCaps(str) {
    if (typeof str !== 'string') return str;
    if (!str.includes('{maxRecipe') && !str.includes('{maxIsland') && !str.includes('{islandStep}') && !str.includes('{maxPot') && !str.includes('{potExpCap}')) {
      return str;
    }
    const gc = (typeof globalThis !== 'undefined' && globalThis.GAME_CONFIG) ||
               (typeof window !== 'undefined' && window.GAME_CONFIG) || null;
    const maxRecipeLv = (gc && typeof gc.getRecipeLevelCap === 'function')
      ? gc.getRecipeLevelCap()
      : ((gc && gc.CAPS && gc.CAPS.RECIPE_LEVEL_CAP) || _I18N_FALLBACK_CAPS.RECIPE_LEVEL_CAP || 70);
    const maxRecipeBonus = (gc && typeof gc.getRecipeMaxBonusPct === 'function')
      ? gc.getRecipeMaxBonusPct()
      : ((gc && gc.CAPS && gc.CAPS.RECIPE_MAX_BONUS_PCT) || _I18N_FALLBACK_CAPS.RECIPE_MAX_BONUS_PCT || 258);
    const maxIslandPct = (gc && typeof gc.getIslandBonusCap === 'function')
      ? gc.getIslandBonusCap()
      : ((gc && gc.CAPS && gc.CAPS.ISLAND_BONUS_CAP !== undefined) ? gc.CAPS.ISLAND_BONUS_CAP : _I18N_FALLBACK_CAPS.ISLAND_BONUS_CAP);
    const islandStep = (gc && typeof gc.getIslandBonusStep === 'function')
      ? gc.getIslandBonusStep()
      : ((gc && gc.CAPS && gc.CAPS.ISLAND_BONUS_STEP !== undefined) ? gc.CAPS.ISLAND_BONUS_STEP : (_I18N_FALLBACK_CAPS.ISLAND_BONUS_STEP || 5));
    const maxIslandMult = (1 + Number(maxIslandPct) / 100).toFixed(2);
    const maxPotCap = (gc && typeof gc.getBasePotCapacityCap === 'function')
      ? gc.getBasePotCapacityCap()
      : ((gc && gc.CAPS && gc.CAPS.BASE_POT_CAPACITY_CAP) || _I18N_FALLBACK_CAPS.BASE_POT_CAPACITY_CAP || 87);
    const potExpCap = (gc && typeof gc.getPotExpansionCap === 'function')
      ? gc.getPotExpansionCap()
      : ((gc && gc.CAPS && gc.CAPS.POT_EXPANSION_CAP) || _I18N_FALLBACK_CAPS.POT_EXPANSION_CAP || 300);
    const maxPotCampWeekday = Math.ceil(maxPotCap * 1.5);
    const maxPotSunday = maxPotCap * 2;
    const maxPotCampSunday = Math.round(maxPotCap * 2 * 1.5);
    const maxPotCookingWeek = Math.round(maxPotCap * 4 * 1.5);
    const maxPotExtreme = maxPotCookingWeek + 200;

    return str
      .replace(/\{maxRecipeLv\}/g, String(maxRecipeLv))
      .replace(/\{maxRecipeBonus\}/g, String(maxRecipeBonus))
      .replace(/\{maxIslandPct\}/g, String(maxIslandPct))
      .replace(/\{islandStep\}/g, String(islandStep))
      .replace(/\{maxIslandMult\}/g, String(maxIslandMult))
      .replace(/\{maxPotCap\}/g, String(maxPotCap))
      .replace(/\{maxPotCampWeekday\}/g, String(maxPotCampWeekday))
      .replace(/\{maxPotSunday\}/g, String(maxPotSunday))
      .replace(/\{maxPotCampSunday\}/g, String(maxPotCampSunday))
      .replace(/\{maxPotCookingWeek\}/g, String(maxPotCookingWeek))
      .replace(/\{maxPotExtreme\}/g, String(maxPotExtreme))
      .replace(/\{potExpCap\}/g, String(potExpCap));
  }

  function t(key, paramsOrFallback, fallbackOrParams) {
    _ensureActiveLocale();
    let params = null;
    let fallback = '';
    if (paramsOrFallback && typeof paramsOrFallback === 'object') {
      params = paramsOrFallback;
      if (typeof fallbackOrParams === 'string') fallback = fallbackOrParams;
    } else {
      if (typeof paramsOrFallback === 'string') fallback = paramsOrFallback;
      if (fallbackOrParams && typeof fallbackOrParams === 'object') params = fallbackOrParams;
    }
    let res = activeDict[key];
    if (res === undefined) {
      res = fallback ? activeStrategy.text(fallback) : key;
    }
    if (params) res = _interpolateParams(res, params);
    return _resolveDynamicCaps(res);
  }

  function getTypeName(type, lang = currentLang) {
    if (!type) return '';
    return lookupBilingualDict(TYPE_NAMES, type, lang) || type;
  }


  function getIngredientName(ing, lang = currentLang) {
    if (!ing) return '';
    const raw = typeof ing === 'string' ? ing : (ing.name || ing.name_cn || ing.name_tw || ing.name_en || '');
    if (!raw) return '';
    return lookupBilingualDict(INGREDIENT_NAMES, raw, lang) || raw;
  }

  let _recipesCacheRef = null;
  let _recipesCacheIndex = null;

  function _ensureRecipesIndex() {
    const cache = (typeof window !== 'undefined' && Array.isArray(window.__RECIPES_CACHE__)) ? window.__RECIPES_CACHE__ : null;
    if (!cache) return null;
    if (_recipesCacheRef === cache && _recipesCacheIndex) return _recipesCacheIndex;
    _recipesCacheRef = cache;
    const idx = new Map();
    for (let i = 0; i < cache.length; i++) {
      const r = cache[i];
      if (!r) continue;
      if (r.name_cn && !idx.has(r.name_cn)) idx.set(r.name_cn, r);
      if (r.name_tw && !idx.has(r.name_tw)) idx.set(r.name_tw, r);
      if (r.name && !idx.has(r.name)) idx.set(r.name, r);
      if (r.name_en && !idx.has(r.name_en)) idx.set(r.name_en, r);
    }
    _recipesCacheIndex = idx;
    return idx;
  }

  function getRecipeName(rec, lang) {
    if (!rec) return '';
    const strategy = _getStrategy(lang);
    let name_cn = '';
    let name_en = '';
    if (typeof rec === 'object') {
      name_cn = rec.name_cn || rec.name_tw || rec.name || '';
      name_en = rec.name_en || '';
    } else if (typeof rec === 'string') {
      name_cn = rec;
    }
    if (!name_cn && !name_en) return '';

    const idx = _ensureRecipesIndex();
    if (idx) {
      const match = (name_cn && idx.get(name_cn)) || (name_en && idx.get(name_en));
      if (match) {
        name_cn = match.name_cn || match.name_tw || name_cn;
        name_en = match.name_en || name_en;
      }
    }

    return strategy.recipeFromNames(name_cn, name_en);
  }

  function getBerryName(berry, lang) {
    if (!berry) return '';
    return lookupBilingualDict(BERRY_NAMES, berry, lang) || berry;
  }

  function getNatureName(nat, lang) {
    if (!nat) return '';
    return lookupBilingualDict(NATURE_NAMES, nat, lang) || nat;
  }

  function getMainSkillName(skill, lang) {
    if (!skill) return '';
    const strategy = _getStrategy(lang);
    const res = lookupBilingualDict(MAIN_SKILL_NAMES, skill, strategy.lang);
    if (res) return res;

    // 支援整段括號包覆（如 "(幫手支援S)"）與複合型括號變體（如 "能量填充S (隨機)"）
    const trimmed = String(skill).trim();
    const outerParen = trimmed.match(/^([(\[（【])([^()\[\]（）【】]+)([)\]）】])$/);
    if (outerParen) {
      return `${outerParen[1]}${getMainSkillName(outerParen[2], strategy.lang)}${outerParen[3]}`;
    }
    const parenMatch = trimmed.match(/^(.+?)\s*([(\[（【].+[)\]）】])$/);
    if (parenMatch) {
      const baseSkill = getMainSkillName(parenMatch[1], strategy.lang);
      const suffix = strategy.text(parenMatch[2]);
      return `${baseSkill} ${suffix}`;
    }
    return strategy.fallbackLookup(trimmed) || trimmed;
  }


  function _resolvePokemonNameEn(str) {
    // Level 1 & 2 & 3 字典比對 (O(1))
    const direct = lookupBilingualDict(POKEMON_NAMES, str, 'en-US');
    if (direct) return direct;

    // Level 4: 支援括號後綴（如 毒骷蛙 (ABB)、皮卡丘（萬聖節）等）
    const parenMatch = str.match(/^(.+?)\s*([(\[（【].+[)\]）】])$/);
    if (parenMatch) {
      const baseName = _resolvePokemonNameEn(parenMatch[1]);
      const suffix = _translateDynamicToEn(parenMatch[2]);
      return `${baseName} ${suffix}`;
    }

    // Level 5: 搜尋全域陣列備援 (O(1) 預索引快取)
    if (typeof window !== 'undefined' && Array.isArray(window.allPokemons)) {
      if (_allPkmEnMapRef !== window.allPokemons || _allPkmEnMapLen !== window.allPokemons.length || !_allPkmEnMap) {
        _allPkmEnMapRef = window.allPokemons;
        _allPkmEnMapLen = window.allPokemons.length;
        _allPkmEnMap = Object.create(null);
        for (let i = 0; i < window.allPokemons.length; i++) {
          const p = window.allPokemons[i];
          if (!p || !p.name_en) continue;
          if (p.name_cn) {
            _allPkmEnMap[p.name_cn] = p.name_en;
            _allPkmEnMap[normalizeSearchKey(p.name_cn)] = p.name_en;
          }
          if (p.name && typeof p.name === 'string') {
            _allPkmEnMap[p.name] = p.name_en;
          }
        }
      }
      const mapped = _allPkmEnMap[str] || _allPkmEnMap[normalizeSearchKey(str)];
      if (mapped) return mapped;
    }

    return str;
  }

  function formatCompactRegionalName(displayName) {
    if (!displayName || typeof displayName !== 'string') return displayName || '';
    let out = displayName.replace(
      /([（(])\s*(阿羅拉|阿罗拉|伽勒爾|伽勒尔|洗翠|帕底亞|帕底亚)的(?:樣子|样子)\s*([）)])/g,
      '$1$2$3'
    );
    out = out.replace(
      /(\()\s*(Alola|Alolan|Galar|Galarian|Hisui|Hisuian|Paldea|Paldean)(?:\s+Form)?\s*(\))/gi,
      function (_m, open, region, close) {
        const lower = region.toLowerCase();
        if (lower.startsWith('alola')) return open + 'Alola' + close;
        if (lower.startsWith('galar')) return open + 'Galar' + close;
        if (lower.startsWith('hisui')) return open + 'Hisui' + close;
        if (lower.startsWith('paldea')) return open + 'Paldea' + close;
        return _m;
      }
    );
    return out;
  }

  function getPokemonName(name, lang) {
    if (!name) return '';
    const strategy = _getStrategy(lang);
    const resolved = (typeof name === 'object')
      ? strategy.pokemonFromObj(name)
      : strategy.pokemonFromStr(String(name).trim());
    return formatCompactRegionalName(resolved);
  }

  function getSubSkillName(subskill, lang) {
    if (!subskill) return '';
    const res = lookupBilingualDict(SUBSKILL_NAMES, subskill, lang);
    return res || String(subskill).trim();
  }


  function translateDynamicText(text) {
    if (!text || typeof text !== 'string') return text;
    _ensureActiveLocale();
    return activeStrategy.text(text);
  }


  function updatePageTranslations() {
    if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key, el.textContent);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) {
        el.innerHTML = t(key, el.innerHTML);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', t(key, el.getAttribute('placeholder')));
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.setAttribute('title', t(key, el.getAttribute('title')));
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) {
        el.setAttribute('aria-label', t(key, el.getAttribute('aria-label')));
      }
    });

    document.querySelectorAll('.search-filtering-badge').forEach(badge => {
      const labelSpan = badge.querySelector('span:last-child');
      if (labelSpan) {
        labelSpan.textContent = t('common.filtered');
      }
    });

    document.querySelectorAll('.lang-btn[data-lang-val]').forEach(btn => {
      const isMatch = btn.getAttribute('data-lang-val') === currentLang;
      if (btn.classList && typeof btn.classList.toggle === 'function') {
        btn.classList.toggle('active', isMatch);
      }
    });

    if (typeof Event !== 'undefined') {
      document.querySelectorAll('select').forEach(sel => {
        try { sel.dispatchEvent(new Event('sync-ui')); } catch (e) {}
      });
    }
  }

  function shortenSkillName(name) {
    if (!name) return '';
    return name
      .replace(/\bIngredient\b/g, 'Ingr.')
      .replace(/\bIngredients\b/g, 'Ingr.')
      .replace(/\bStrength\b/g, 'Str.')
      .replace(/\bEveryone\b/g, 'All')
      .replace(/\bElectric\b/g, 'Elec.')
      .replace(/\[Customizable\]/g, '[Custom]');
  }

  function getShortMainSkillName(skill) {
    _ensureActiveLocale();
    return activeStrategy.shortenSkill(getMainSkillName(skill));
  }

  let _itemsDataRef = null;
  let _itemsDataIndex = null;

  function getItemName(item, lang) {
    if (!item) return '';
    const strategy = _getStrategy(lang);
    if (typeof item === 'object' && item.name) {
      return strategy.pick(item.name);
    }
    if (typeof window !== 'undefined' && Array.isArray(window.ITEMS_DATA)) {
      if (_itemsDataRef !== window.ITEMS_DATA || !_itemsDataIndex) {
        _itemsDataRef = window.ITEMS_DATA;
        _itemsDataIndex = Object.create(null);
        for (let i = 0; i < window.ITEMS_DATA.length; i++) {
          const x = window.ITEMS_DATA[i];
          if (!x) continue;
          if (x.id) _itemsDataIndex[x.id] = x;
          if (x.name) {
            if (x.name['zh-TW']) _itemsDataIndex[x.name['zh-TW']] = x;
            if (x.name['zh-CN']) _itemsDataIndex[x.name['zh-CN']] = x;
            if (x.name['en-US']) _itemsDataIndex[x.name['en-US']] = x;
          }
        }
      }
      const match = _itemsDataIndex[item];
      if (match && match.name) {
        return strategy.pick(match.name);
      }
    }
    const res = lookupBilingualDict(ITEM_NAMES, item, strategy.lang);
    if (res) return res;
    return strategy.fallbackLookup(item) || item;
  }

  function getIslandName(island, lang) {
    if (!island) return '';
    const strategy = _getStrategy(lang);
    const res = lookupBilingualDict(ISLAND_NAMES, island, strategy.lang);
    if (res) return res;
    return strategy.fallbackLookup(island) || island;
  }

  /**
   * 全站搜尋框醒目提示與條件過濾標籤同步器
   * 當搜尋框內有輸入文字時，自動為 input 與外層 container 加上 .has-value，
   * 並動態注入 / 更新「條件篩選中 (Filtered)」醒目標籤與清空按鈕
   */
  function updateSearchInputHighlight(input, clearBtn) {
    if (!input) return;
    const hasVal = Boolean(input.value && input.value.trim().length > 0);
    if (clearBtn) {
      clearBtn.style.display = hasVal ? 'flex' : 'none';
    }
    input.classList.toggle('has-value', hasVal);
    const container = input.closest('.search-box, .news-search-box, .sidebar-search-box, .search-container, .box-pkm-search-box, .search-filter-row');
    if (container) {
      container.classList.toggle('has-value', hasVal);
      let badge = container.querySelector('.search-filtering-badge');
      if (hasVal) {
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'search-filtering-badge';
          if (clearBtn && clearBtn.parentNode === container) {
            container.insertBefore(badge, clearBtn);
          } else {
            container.appendChild(badge);
          }
        }
        badge.innerHTML = `<span class="search-pulse-dot"></span><span>${t('common.filtered')}</span>`;
      } else if (badge) {
        badge.remove();
      }
    }
  }

  // 全域監聽所有搜尋框輸入事件，確保 100% 即時呈現醒目外觀與標籤
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('input', (e) => {
      const target = e.target;
      if (target && target.tagName === 'INPUT' && (
        target.classList.contains('search-input') ||
        target.classList.contains('news-search-input') ||
        target.classList.contains('sidebar-search-input') ||
        target.classList.contains('box-pkm-search-input') ||
        (target.id && target.id.toLowerCase().includes('search'))
      )) {
        const clearBtn = target.parentElement ? target.parentElement.querySelector('.search-clear-btn, [id*="clear"]') : null;
        updateSearchInputHighlight(target, clearBtn);
      }
    });
  }

  function _registerItemNames(entries) {
    if (!entries || typeof entries !== 'object') return;
    Object.assign(ITEM_NAMES, entries);
    ITEM_NAMES_EN_ENTRIES = Object.entries(ITEM_NAMES)
      .filter(([, item]) => item && item['en-US'])
      .sort((a, b) => b[0].length - a[0].length);
    if (typeof _lazyTrEnFn !== 'undefined') {
      _lazyTrEnFn = null;
    }
  }

  const I18NExport = {
    t, STR, field, pick, text, getDateLocale, registerResources, _registerItemNames,
    getLanguage, getLang: getLanguage, get currentLang() { return currentLang; },
    setLanguage, toSimplified: toSimplifiedChinese, updateSearchInputHighlight,
    getTypeName, getTypeIconSvg, TYPE_SVG_PATHS, TYPE_CANONICAL_MAP,
    getSpecialtyName, getSpecialtyKey, getSpecialtyIconHtml,
    getIngredientName, getIngredientIcon, getRecipeName, getBerryName, getNatureName,
    getPokemonName, getMainSkillName, getShortMainSkillName, shortenSkillName, getSubSkillName,
    translateDynamicText, getItemName, getIslandName, updatePageTranslations,
    hydrateAppShells: typeof hydrateAppShells === 'function' ? hydrateAppShells : undefined,
    DICTIONARY, POKEMON_NAMES, TYPE_NAMES, SPECIALTY_NAMES, INGREDIENT_NAMES,
    INGREDIENT_ICONS, BERRY_NAMES, NATURE_NAMES, MAIN_SKILL_NAMES, SUBSKILL_NAMES, ITEM_NAMES, ISLAND_NAMES
  };

  if (typeof window !== 'undefined') {
    window.I18N = I18NExport;
    window.STR = STR;
    window.$t = t;
    window.getSpecialtyIconHtml = getSpecialtyIconHtml;
    window.getSpecialtyKey = getSpecialtyKey;
    window.updateSearchInputHighlight = updateSearchInputHighlight;
  }

  initLanguage();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = I18NExport;
  }
})();
