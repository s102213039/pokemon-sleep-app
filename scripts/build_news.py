#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pokemon Sleep Deep News Fetcher & AI Comprehensive Summarizer
爬取官方繁體中文網站最新公告，並深度提煉：
- 舉辦時間 / 銷售時間 / 維護時間
- 料理倍率 (1.25x/1.5x/2.5x/3.75x)、睡意之力、睡眠EXP等全方位倍率
- 機率提升寶可夢（大幅 / 中幅 / 小幅）
- 各島嶼/營地專屬出現寶可夢列表
- 商城禮包與道具點數包完整內容、售價與限購
- 版本更新、新功能與寶可夢主技能平衡調整
"""

import urllib.request
import urllib.parse
import re
import json
import os
import sys
from datetime import datetime
import compact_display_names
import news_en_helper

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_URL = "https://www.pokemonsleep.net"
NEWS_LIST_URL = f"{BASE_URL}/zh/news/page/"
OUTPUT_FILE = os.path.join(ROOT_DIR, "data", "news.json")
MAX_STORED_NEWS = 30

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.8"
}

def fetch_url(url, timeout=12):
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=timeout) as response:
            return response.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"  [ERROR] Failed to fetch {url}: {e}", file=sys.stderr)
        return None

def clean_html_text(html_content):
    if not html_content:
        return ""
    # Strip <script> and <style> tags completely
    html_content = re.sub(r'<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>', '', html_content, flags=re.IGNORECASE)
    html_content = re.sub(r'<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>', '', html_content, flags=re.IGNORECASE)
    text = re.sub(r'<br\s*/?>', '\n', html_content, flags=re.IGNORECASE)
    text = re.sub(r'</p>', '\n\n', text, flags=re.IGNORECASE)
    text = re.sub(r'</li>', '\n', text, flags=re.IGNORECASE)
    text = re.sub(r'</h1>|</h2>|</h3>|</h4>', '\n\n', text, flags=re.IGNORECASE)
    text = re.sub(r'<[^>]+>', ' ', text)
    text = text.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"').replace('&#39;', "'").replace('&#8211;', '-')
    lines = [re.sub(r'[ \t]+', ' ', line).strip() for line in text.split('\n')]
    result = []
    prev_empty = False
    for line in lines:
        if line:
            result.append(line)
            prev_empty = False
        elif not prev_empty:
            result.append('')
            prev_empty = True
    return '\n'.join(result).strip()

def extract_news_links(max_pages=5):
    news_urls = []
    print(f"Fetching news list (up to {max_pages} pages)...")
    for page in range(1, max_pages + 1):
        url = f"{NEWS_LIST_URL}{page}/" if page > 1 else f"{BASE_URL}/zh/news/"
        html = fetch_url(url)
        if not html:
            continue
        links = re.findall(r'href=\"(https://www.pokemonsleep.net/zh/news/[a-zA-Z0-9]+/)\"', html)
        for link in links:
            if link not in news_urls and link != f"{BASE_URL}/zh/news/":
                news_urls.append(link)
    print(f"  Found {len(news_urls)} unique news articles.")
    return news_urls

def deep_ai_extract_sections(category, title, clean_text, clean_text_en=None):
    """
    深度 AI 結構化萃取引擎：
    從官方文章解析各個專業維度
    """
    sections = []
    text_blocks = clean_text.split('\n')

    # 1. ⏰ 時間期程與營地 (Schedule & Camps)
    schedule_items = []
    # 舉辦期間 / 任務期間 / 銷售期間 / 發放期間 / 兌換期間 / 維護期間 / 實施時間 / 測量時間 / 開始出現的時間
    periods = re.findall(r'((?:舉辦期間|任務期間|銷售期間|發放期間|兌換期間|維護期間|實施時間|測量時間|開始出現的時間)[：:\s]*[^\n]*(?:\n[・\-\s]*(?:第\d+週[：:\s]*)?(?:兌換期間[：:\s]*)?\d{1,2}/\d{1,2}[^\n]+)*)', clean_text)
    for p in periods:
        p_clean = ' '.join(p.split())
        p_clean = re.sub(r'^[【\s]*', '', p_clean)
        p_clean = re.sub(r'[】\s]*・\s*', '：', p_clean)
        if len(p_clean) > 5 and not any(p_clean in s for s in schedule_items):
            schedule_items.append(p_clean)

    # 補充：逐行尋找任何包含日期區間的行（例如：第1週：9/14 (週一) 4:00 ～ 9/21 (週一) 3:59）
    for line in text_blocks:
        if re.search(r'\d{1,2}/\d{1,2}.*?[～~-].*?\d{1,2}/\d{1,2}', line):
            clean_l = re.sub(r'^[【・\-\*\s]*', '', line).strip()
            clean_l = re.sub(r'^[】\s]*', '', clean_l)
            if len(clean_l) > 6 and not any(clean_l in s for s in schedule_items):
                schedule_items.append(clean_l)

    camps_match = re.search(r'【?\s*活動營地\s*】?[：:\s]*([^\n]+)', clean_text) or re.search(r'出現的營地\s*([^\n]+)', clean_text)
    if camps_match:
        camps_str = camps_match.group(1).strip()
        if not any(camps_str in s for s in schedule_items):
            schedule_items.append(f"【適用營地】{camps_str}")

    if schedule_items:
        sections.append({
            "key": "schedule",
            "title": "活動時間與營地",
            "icon": "[Time]",
            "items": schedule_items[:4]
        })

    # 1.5 新登場寶可夢專屬資訊 (New Debut Pokemon)
    debut_match = re.search(r'能新遇見的寶可夢\s*(.*?)(?:敬請期待|注意事項|$)', clean_text, re.DOTALL)
    if debut_match:
        debut_block = debut_match.group(1)
        debut_pokes = [re.sub(r'^[・\-\*]\s*', '', l).strip() for l in debut_block.split('\n') if l.strip() and not l.strip().startswith('※') and not l.strip().startswith('能新遇見')]
        sleep_types = re.findall(r'([^：:\n]+[：:](?:安然入睡|深灰入睡|半夢半醒|淺灰入睡)[^\n]*)', clean_text)
        debut_items = []
        if debut_pokes:
            debut_items.append(f"登場寶可夢：{'、'.join(debut_pokes[:6])}")
        if sleep_types:
            debut_items.append(f"睡眠類型：{' · '.join(sleep_types[:4])}")
        if debut_items:
            sections.append({
                "key": "debut",
                "title": "新登場寶可夢情報",
                "icon": "[Pokemon]",
                "items": debut_items
            })

    # 2. 核心獎勵與倍率加成 (Bonus & Multipliers)
    bonus_items = []
    # 料理倍率
    food_matches = re.findall(r'([^\n]*料理[^\n]*倍[^\n]*)', clean_text)
    for m in food_matches:
        m_clean = re.sub(r'^[・\-\*]\s*', '', m).strip()
        if len(m_clean) > 5 and m_clean not in bonus_items:
            bonus_items.append(m_clean)

    # 睡意之力
    drowsy_matches = re.findall(r'([^\n]*睡意之[力量][^\n]*倍[^\n]*)', clean_text)
    for m in drowsy_matches:
        m_clean = re.sub(r'^[・\-\*]\s*', '', m).strip()
        if len(m_clean) > 4 and m_clean not in bonus_items:
            bonus_items.append(m_clean)

    # 貪吃 / 睡眠EXP / 糖果 / 睡眠點數
    for keyword, prefix in [
        ('貪吃', '點心時間：'),
        ('睡眠EXP', '經驗提升：'),
        ('糖果', '糖果加成：'),
        ('紅利睡眠點數', '睡眠點數：')
    ]:
        for line in text_blocks:
            if keyword in line and len(line.strip()) < 80 and '本商品' not in line and '歡迎選購' not in line and not line.strip().startswith('※'):
                line_clean = re.sub(r'^[・\-\*]\s*', '', line).strip()
                item_str = line_clean
                if item_str not in bonus_items and not any(line_clean in b for b in bonus_items):
                    bonus_items.append(item_str)
                    break

    if bonus_items:
        sections.append({
            "key": "bonus",
            "title": "核心獎勵與倍率加成",
            "icon": "[Bonus]",
            "items": bonus_items[:6]
        })

    # 3. 機率提升寶可夢 (Rate-up Pokemon Breakdown)
    rateup_items = []
    rateup_match = re.search(r'機率提升\s*(.*?)(?:各營地能遇見的寶可夢|各項目詳情|注意事項|$)', clean_text, re.DOTALL)
    if rateup_match:
        rateup_block = rateup_match.group(1)
        rates = re.findall(r'【\s*([^】]+機率[^】]*|機率[^】]+)\s*】\s*([^\n【]+)', rateup_block)
        for r_title, r_pokes in rates:
            pokes_clean = '、'.join([p.strip() for p in re.split(r'[,、\s]+', r_pokes.strip()) if p.strip()])
            if pokes_clean:
                rateup_items.append(f"【{r_title.strip()}】{pokes_clean}")

    if rateup_items:
        sections.append({
            "key": "rateup",
            "title": "機率提升寶可夢",
            "icon": "[RateUp]",
            "items": rateup_items
        })

    # 4. 各島嶼/營地專屬出現寶可夢 (Island Breakdown)
    island_items = []
    islands_match = re.search(r'各營地能遇見的寶可夢\s*(.*?)(?:各項目詳情|注意事項|商品詳情|$)', clean_text, re.DOTALL)
    if islands_match:
        island_block = islands_match.group(1)
        islands = re.findall(r'【\s*([^】]+(?:島|灘|窟|原|畔|廠|谷|EX)[^】]*)\s*】\s*([^\n【]+)', island_block)
        for island_name, pokes in islands:
            pokes_clean = '、'.join([p.strip() for p in re.split(r'[,、\s]+', pokes.strip()) if p.strip()])
            if pokes_clean and len(pokes_clean) > 2:
                island_items.append(f"{island_name.strip()}：{pokes_clean}")

    if island_items:
        sections.append({
            "key": "islands",
            "title": "各營地出現寶可夢一覽",
            "icon": "[Camp]",
            "items": island_items[:8]
        })

    # 5. 商城禮包與道具包詳情 (Shop Packs & Bundles)
    pack_items = []
    pack_matches = re.findall(r'(「[^」]+包[^」]*」[^\n]*)\s*(.*?)(?=(?:「[^」]+包|※僅限|注意事項|$))', clean_text, re.DOTALL)
    for p_name, p_content in pack_matches:
        p_name_clean = p_name.strip()
        # 智能標準化鑽石金額 (例如 1，200鑽石 -> 1,200鑽石, 1 200鑽石 -> 1,200鑽石)
        p_name_clean = re.sub(r'(\d+)[，\s]+(\d{3})\s*鑽石', r'\1,\2鑽石', p_name_clean)
        p_name_clean = re.sub(r'(\d+)[，,](\d{3})\s*鑽石', r'\1,\2鑽石', p_name_clean)
        # 只提取具備數量的具體道具項目 (例如 寶可沙布蕾×3)
        item_lines = [re.sub(r'^[・\-\*]\s*', '', l).strip() for l in p_content.strip().split('\n') if ('×' in l or 'x' in l.lower()) and not l.strip().startswith('※')]
        if not item_lines and '鑽石' in p_name_clean:
            item_lines = [re.sub(r'^[・\-\*]\s*', '', l).strip() for l in p_content.strip().split('\n') if l.strip() and not l.strip().startswith('※') and not l.strip().startswith('商品') and not any(k in l for k in ['本商品', '歡迎', '此外', '使用這個', '誠摯'])]
        # 提取限購
        limit_match = re.search(r'※僅限購買\s*(\d+次)', p_content)
        limit_str = f"（限購 {limit_match.group(1)}）" if limit_match else ""
        if item_lines and ('鑽石' in p_name_clean or 'vol' in p_name_clean.lower() or any('×' in l for l in item_lines)):
            details_str = '、'.join(item_lines[:6])
            pack_items.append(f"{p_name_clean} {limit_str}：{details_str}")

    if pack_items:
        sections.append({
            "key": "shop",
            "title": "禮包與商城道具包一覽",
            "icon": "[Shop]",
            "items": pack_items[:6]
        })

    # 6. 版本更新與技能調整 (Version Updates & Adjustments)
    update_items = []
    for section_kw, s_title, s_icon in [
        ('新功能', '新增功能', '[New]'),
        ('平衡調整', '平衡調整與技能變更', '[Balance]'),
        ('問題修正', '異常問題修復', '[Fix]')
    ]:
        match = re.search(rf'{section_kw}\s*(.*?)(?=(?:平衡調整|新功能|其他|問題修正|異常|$))', clean_text, re.DOTALL)
        if match:
            u_lines = [re.sub(r'^[・\-\*]\s*', '', l).strip() for l in match.group(1).split('\n') if len(l.strip()) > 3 and not l.strip().startswith('※')]
            if u_lines:
                update_items.append(f"{s_title}：{'；'.join(u_lines[:4])}")

    if update_items:
        sections.append({
            "key": "updates",
            "title": "更新與平衡調整內容",
            "icon": "[Update]",
            "items": update_items
        })

    # 6.5 異常問題修復通知萃取
    if not sections and (category == '異常問題' or '問題內容' in clean_text or '修復進度' in clean_text):
        bug_items = []
        m_issue = re.search(r'問題內容\s*(.*?)(?=(?:修復進度|造成各位玩家|今後也請|$))', clean_text, re.DOTALL)
        if m_issue:
            issue_lines = [re.sub(r'^[・\-\*]\s*', '', l).strip() for l in m_issue.group(1).split('\n') if l.strip()]
            if issue_lines:
                bug_items.append(f"問題內容：{' '.join(issue_lines)}")
        m_status = re.search(r'修復進度\s*(.*?)(?=(?:造成各位玩家|今後也請|$))', clean_text, re.DOTALL)
        if m_status:
            status_lines = [re.sub(r'^[・\-\*]\s*', '', l).strip() for l in m_status.group(1).split('\n') if l.strip()]
            if status_lines:
                bug_items.append(f"修復進度：{' '.join(status_lines)}")
        if bug_items:
            sections.append({
                "key": "general",
                "title": "核心重點摘要",
                "icon": "[Info]",
                "items": bug_items
            })

    # 7. 如果沒有萃取到任何特定區塊，生成通用亮點
    if not sections:
        general_highlights = []
        for line in text_blocks:
            if len(line) > 10 and (any(k in line for k in ['登場', '提升', '獲得', '效果', '新增', '特別']) or line.startswith('・')):
                clean_l = re.sub(r'^[・\-\*]\s*', '', line).strip()
                if clean_l not in general_highlights:
                    general_highlights.append(clean_l)
            if len(general_highlights) >= 4:
                break
        if general_highlights:
            sections.append({
                "key": "general",
                "title": "核心重點摘要",
                "icon": "[Info]",
                "items": general_highlights
            })

    # 精準 Overview 提煉
    overview = ""
    meaningful_lines = [
        l.strip() for l in text_blocks
        if len(l.strip()) > 15
        and not l.strip().startswith('【')
        and not l.strip().startswith('・')
        and not l.strip().startswith('http')
        and 'Pokémon Sleep' not in l[:20]
        and '感謝各位玩家' not in l
        and '誠摯感謝' not in l
        and not l.strip().startswith('NEW')
        and not l.strip().startswith('通知')
        and not l.strip().startswith('更新內容')
    ]
    if meaningful_lines:
        overview = meaningful_lines[0]
        if len(overview) > 130:
            overview = overview[:125] + "..."
    else:
        overview = f"《Pokémon Sleep》官方最新發布「{title}」，包含最新活動、倍率加成與豐富內容。"

    # 扁平化 highlights 以相容現有精簡清單
    flat_highlights = []
    for s in sections:
        for it in s['items'][:2]:
            if len(flat_highlights) < 5 and it not in flat_highlights:
                flat_highlights.append(it)

    if not flat_highlights:
        fallback_item = f"{title}"
        flat_highlights = [fallback_item, "詳情請參閱官方公告內容與說明"]
        if not sections:
            sections.append({
                "key": "general",
                "title": "核心重點摘要",
                "icon": "[Info]",
                "items": flat_highlights
            })

    SECTION_TITLE_EN = {
        "schedule": "Event Schedule & Areas",
        "debut": "New Pokemon Debut",
        "bonus": "Core Bonuses & Multipliers",
        "rateup": "Featured Rate-Up Pokemon",
        "islands": "Applicable Research Areas",
        "shop": "Bundles & Shop Items",
        "update": "Version Highlights",
        "updates": "Updates & Balancing",
        "features": "New Features & Details",
        "adjustments": "Game Balance Adjustments",
        "general": "Core Highlights & Overview"
    }

    for s in sections:
        s["title_en"] = SECTION_TITLE_EN.get(s["key"], "Event Details")
        s["items_en"] = [
            translate_item_to_en(
                it,
                section_key=s["key"],
                clean_text_en=clean_text_en,
                item_index=idx
            )
            for idx, it in enumerate(s.get("items", []))
        ]

    return {
        "overview": overview,
        "highlights": flat_highlights,
        "sections": sections
    }

def _english_ordinal(number):
    n = int(number)
    if 10 <= (n % 100) <= 20:
        suffix = 'th'
    else:
        suffix = {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')
    return f'{n}{suffix}'

def _ordinal_event_title(tail):
    def repl(match):
        return _english_ordinal(match.group(1)) + tail
    return repl

TITLE_TRANSLATIONS = [
    (r"第(\d+)次「新月日」", _ordinal_event_title(' New Moon Day')),
    (r"新月日限定包vol\.(\d+)", r"New Moon Day Bundle Vol. \1"),
    (r"iOS也能和Fitbit裝置連結了！", r"iOS Fitbit Device Link Support"),
    (r"「來什麼都吃光光！大餐週vol\.(\d+)」", r'"Eat Everything in Sight! Feast Week Vol. \1"'),
    (r"來什麼都吃光光！大餐週vol\.(\d+)", r"Eat Everything in Sight! Feast Week Vol. \1"),
    (r"「夢之碎片增量週vol\.(\d+)」", r'"Dream Shard Boost Week Vol. \1"'),
    (r"夢之碎片增量週vol\.(\d+)", r"Dream Shard Boost Week Vol. \1"),
    (r"【把握機會獲得夢之碎片！】", r"[Special Pack] "),
    (r"夢之碎片增量週同樂包vol\.(\d+)", r"Dream Shard Week Bundle Vol. \1"),
    (r"大餐週滿足包vol\.(\d+)", r"Feast Week Bundles Vol. \1"),
    (r"「備料週vol\.(\d+)」", r'"Preparation Week Vol. \1"'),
    (r"備料週vol\.(\d+)", r"Preparation Week Vol. \1"),
    (r"備料週滿足包vol\.(\d+)", r"Preparation Week Bundles Vol. \1"),
    (r"木棉球、\s*風妖精", r"Cottonee & Whimsicott"),
    (r"木棉球", r"Cottonee"),
    (r"風妖精", r"Whimsicott"),
    (r"「秘境研究！追尋超夢吧」", r"Uncharted Research: Seeking Mewtwo!"),
    (r"秘境研究！追尋超夢吧", r"Uncharted Research: Seeking Mewtwo!"),
    (r"寶可夢30週年紀念包", r"Pokemon 30th Anniversary Pack"),
    (r"奇跡快照（迷你）同樂包", r"Miracle Snapshot (Mini) Bundle"),
    (r"「奇跡快照任務（迷你）」", r"Miracle Snapshot Mission (Mini)"),
    (r"奇跡快照任務（迷你）", r"Miracle Snapshot Mission (Mini)"),
    (r"異常問題修復通知", r"Bug Fixes Notification"),
    (r"異常問題通知", r"Known Issues Notification"),
    (r"慶祝寶可夢動畫合作週登場", r"Pokemon Anime Collab Celebration"),
    (r"第(\d+)次「好眠日」", _ordinal_event_title(' Good Sleep Day')),
    (r"「好眠日限定包vol\.(\d+)」介紹", r"Good Sleep Day Bundle Vol. \1"),
    (r"「好眠日限定包vol\.(\d+)」", r"Good Sleep Day Bundle Vol. \1"),
    (r"好眠日限定包vol\.(\d+)", r"Good Sleep Day Bundle Vol. \1"),
    (r"合作紀念包", r"Collaboration Commemorative Bundle"),
    (r"「分量加大！料理週vol\.(\d+)」", r"Extra-Helpful Cooking Week Vol. \1"),
    (r"分量加大！料理週vol\.(\d+)", r"Extra-Helpful Cooking Week Vol. \1"),
    (r"寶可夢快快長大週vol\.(\d+)", r"Pokemon Growth Week Vol. \1"),
    (r"料理週滿足包vol\.(\d+)", r"Cooking Week Satisfaction Bundle Vol. \1"),
    (r"寶可夢茁壯包vol\.(\d+)", r"Pokemon Growth Bundle Vol. \1"),
    (r"寶可夢茁壯包", r"Pokemon Growth Bundle"),
    (r"「超夢研究包vol\.(\d+)」＆「超夢衝刺包vol\.(\d+)」", r"Mewtwo Research Bundle Vol. \1 & Mewtwo Rush Bundle Vol. \2"),
    (r"「超夢研究包vol\.(\d+)」", r"Mewtwo Research Bundle Vol. \1"),
    (r"「超夢衝刺包vol\.(\d+)」", r"Mewtwo Rush Bundle Vol. \1"),
    (r"寶可夢培育包（哎呀球菇）vol\.(\d+)", r"Pokemon Growth Pack (Foongus) Vol. \1"),
    (r"寶可夢培育包（超夢）vol\.(\d+)", r"Pokemon Growth Pack (Mewtwo) Vol. \1"),
    (r"寶可夢培育包（([^）]+)）vol\.(\d+)", r"Pokemon Growth Pack (\1) Vol. \2"),
    (r"寶可夢培育包", r"Pokemon Growth Pack"),
    (r"「寶可夢動畫合作週」", r"Pokemon Anime Collaboration Week"),
    (r"哎呀球菇、\s*敗露球菇", r"Foongus & Amoonguss"),
    (r"夢妖、\s*夢妖魔", r"Misdreavus, Mismagius"),
    (r"夢妖魔", r"Mismagius"),
    (r"夢妖", r"Misdreavus"),
    (r"萬聖節(\d{4})[：:]\s*糖果倍增研究", r"Halloween \1: Double Candy Research"),
    (r"萬聖節(\d{4})歡慶包", r"Halloween \1 Celebration Bundles"),
    (r"佳節(\d{4})[：:]\s*夢之碎片倍增研究", r"Holiday \1: Double Dream Shard Research"),
    (r"佳節(\d{4})歡慶包", r"Holiday \1 Celebration Bundle"),
    (r"「新年(\d{4})」", r'"New Year \1"'),
    (r"新年(\d{4})", r"New Year \1"),
    (r"歡慶包", r"Celebration Bundle"),
    (r"萬聖節", r"Halloween"),
    (r"糖果倍增研究", r"Double Candy Research"),
    (r"小鍛匠、\s*巧鍛匠、\s*巨鍛匠", r"Tinkatink, Tinkatuff, Tinkaton"),
    (r"【預告】新食材[、,]\s*新食譜[、,]\s*睡姿圖鑑目標和新企[畫劃]確定登場！?", r"[Notice] New Ingredients, New Recipes, Sleep Style Dex Goals, and New Events Coming Soon!"),
    (r"新食材[、,]\s*新食譜[、,]\s*睡姿圖鑑目標和新企[畫劃]確定登場！?", r"New Ingredients, Recipes, Dex Goals & New Events!"),
    (r"【預告】", r"[Upcoming] "),
    (r"關於緊急維護作業", r"Notice Regarding Emergency Maintenance"),
    (r"關於緊急維護", r"Regarding Emergency Maintenance"),
    (r"關於Ver\.(\d+\.\d+\.\d+)維護作業期間的睡眠測量", r"Regarding Sleep Tracking During Ver. \1 Maintenance"),
    (r"維護作業[＆&]Ver\.(\d+\.\d+\.\d+)更新預告", r"Maintenance & Ver. \1 Update Notice"),
    (r"維護作業期間的睡眠測量", r"Sleep Tracking During Maintenance"),
    (r"維護作業", r"Maintenance"),
    (r"更新預告", r"Update Notice"),
    (r"關於Ver\.(\d+\.\d+\.\d+)的更新內容", r"Ver. \1 Update Details"),
    (r"關於EX模式", r"About EX Mode"),
    (r"有關「主技能種子」的通知", r"Main Skill Seeds Notification"),
    (r"夏日嘉年華2026同樂包", r"Summer Festival 2026 Bundle"),
    (r"技能週同樂包\s*vol\.(\d+)", r"Skill Week Bundle Vol. \1"),
    (r"技能週同樂包\s*([SML])\s*vol\.(\d+)", r"Skill Week Bundle \1 Vol. \2"),
    (r"關於向特定研究者開放社群研究功能", r"Community Research Rollout for Selected Researchers"),
    (r"關於取得監護人同意", r"Regarding Parental Consent Requirements"),
    (r"【活動】", r"[Event] "),
    (r"【活動預告】", r"[Upcoming] "),
    (r"【企畫】", r"[Campaign] "),
    (r"【企劃】", r"[Campaign] "),
    (r"【通知】", r"[Notice] "),
    (r"【新登場】", r"[New Debut] "),
    (r"【特別禮物！】", r"[Special Gift] "),
    (r"【特別禮物】", r"[Special Gift] "),
    (r"橙夢博士的新年賀禮", r"Professor Neroli's New Year's Gift"),
    (r"【來獲得午睡放鬆券吧！】", r"[Special Pack] Get Nap Relaxation Ticket! "),
    (r"【來獲得寶可夢的薰香[＆&]沙布蕾吧！】", r"[Special Pack] Get Pokemon Incense & Biscuits! "),
    (r"【來獲得寶可夢的薰香[＆&]食材券吧！】", r"[Special Pack] Get Pokemon Incense & Ingredient Tickets! "),
    (r"【來獲得哎呀球菇的薰香吧！】", r"[Special Pack] Get Foongus Incense! "),
    (r"【來獲得卡蒂狗（洗翠的樣子）的薰香吧！】", r"[Special Pack] Get Growlithe (Hisuian Form) Incense! "),
    (r"【來獲得主技能種子（哎呀球菇）吧！】", r"[Special Pack] Get Main Skill Seed (Foongus)! "),
    (r"【來獲得主技能種子（超夢）吧！】", r"[Special Pack] Get Main Skill Seed (Mewtwo)! "),
    (r"【來獲得沙布蕾＆超夢的基因吧！】", r"[Special Pack] Get Biscuits & Mewtwo Gene! "),
    (r"【來獲得沙布蕾吧！】", r"[Special Pack] Get Biscuits! "),
    (r"【來獲得([^】]+)吧！】", r"[Special Pack] Get \1! ")
]

OVERVIEW_TRANSLATIONS = {
    "新月日": "Sleep soundly during the New Moon Day event to research dark and psychic Pokemon.",
    "好眠日": "Enjoy a restful night's sleep during the Good Sleep Day with multiplied Drowsy Power.",
    "超夢": "Team up with researchers worldwide to explore the uncharted areas of Greengrass Isle and discover Mewtwo!",
    "夢幻": "Witness the rare appearances of the Mythical Pokemon Mew in your sleep research!",
    "料理週": "Cook delicious meals with extra pot capacity and earn bonus energy during Cooking Week!",
    "長大週": "Earn extra Sleep EXP and research candies during Pokemon Growth Week to quickly raise your helpers!",
    "茁壯包": "Special growth bundles with incenses, handy candies, and nap tickets available in shop.",
    "哎呀球菇": "Foongus and Amoonguss make their debut appearance in sleep research!",
    "快照": "Take miracle snapshots of Mythical Pokemon during your sleep research to complete missions.",
    "Fitbit": "Fitbit devices are now supported on iOS for seamless sleep tracking.",
    "動畫": "Special collaboration campaign celebrating Pokemon Anime with bonus rewards.",
    "小鍛匠": "New Pokemon Tinkatink, Tinkatuff, and Tinkaton have arrived on Greengrass Isle and Cyan Beach!",
    "摔角鷹人": "Special Hawlucha bundles and summer celebration events are here.",
    "紀念包": "Special commemorative celebration bundles are available in the in-game shop.",
    "同樂包": "Special event bundles with valuable Biscuits and Candies are now in the shop.",
    "培育包": "Helpful growth bundles to raise and strengthen your partner Pokemon.",
    "更新": "New game version update with quality-of-life enhancements and bug fixes.",
    "異常": "Notification regarding known issues and recent bug fixes in the app."
}

ITEM_DICT_EN = {
    "寶可沙布蕾": "Poké Biscuit",
    "超級沙布蕾": "Great Biscuit",
    "高級沙布蕾": "Ultra Biscuit",
    "大師沙布蕾": "Master Biscuit",
    "成長薰香": "Growth Incense",
    "幸運薰香": "Luck Incense",
    "專注薰香": "Focus Incense",
    "友好薰香": "Friend Incense",
    "通透薰香": "Pure Incense",
    "恢復薰香": "Recovery Incense",
    "夢之塊L": "Dream Cluster L",
    "夢之塊S": "Dream Cluster S",
    "夢之塊M": "Dream Cluster M",
    "夢之塊": "Dream Cluster",
    "美夢幣": "Dream Coin",
    "萬能糖果S": "Handy Candy S",
    "萬能糖果M": "Handy Candy M",
    "萬能糖果L": "Handy Candy L",
    "萬能糖果": "Handy Candy",
    "主技能種子": "Main Skill Seed",
    "副技能種子": "Sub Skill Seed",
    "午睡放鬆券": "Nap Relaxation Ticket",
    "超夢的基因": "Mewtwo Gene",
    "卡蒂狗（洗翠的樣子）的薰香": "Growlithe (Hisuian Form) Incense",
    "哎呀球菇的薰香": "Foongus Incense",
    "超夢的薰香": "Mewtwo Incense",
    "夢幻的薰香": "Mew Incense",
    "雷公的薰香": "Raikou Incense",
    "炎帝的薰香": "Entei Incense",
    "水君的薰香": "Suicune Incense",
    "的薰香": " Incense",
    "的糖果": " Candy",
    "火之石": "Fire Stone",
    "技能週同樂包": "Skill Week Bundle ",
    "鑽石": "Diamonds",
    "僅限購買": "Limit: ",
    "限購": "Limit: ",
    "次": " time(s)",
    "寶可夢茁壯包": "Pokemon Growth Bundle",
    "寶可夢培育包": "Pokemon Growth Pack",
    "料理週滿足包": "Cooking Week Satisfaction Bundle",
    "新月日限定包": "New Moon Day Bundle",
    "好眠日限定包": "Good Sleep Day Bundle",
    "超夢研究包": "Mewtwo Research Bundle",
    "超夢衝刺包": "Mewtwo Rush Bundle",
    "舉辦期間：": "Event Period: ",
    "銷售期間：": "Sales Period: ",
    "任務期間：": "Mission Period: ",
    "兌換期間：": "Exchange Period: ",
    "維護期間：": "Maintenance Period: ",
    "實施時間：": "Implementation Time: ",
    "開始出現的時間：": "Debut Time: ",
    "【適用營地】": "[Areas] ",
    "【機率小幅提升】": "[Minor Rate Up] ",
    "【機率中幅提升】": "[Medium Rate Up] ",
    "【機率大幅提升】": "[Major Rate Up] ",
    "所有營地": "All Areas",
    "萌綠之島EX": "Greengrass Isle EX",
    "天青沙灘EX": "Cyan Beach EX",
    "萌綠之島": "Greengrass Isle",
    "天青沙灘": "Cyan Beach",
    "灰褐洞窟": "Taupe Hollow",
    "灰褐峽谷": "Taupe Hollow",
    "琥褐溪谷": "Amber Canyon",
    "白花雪原": "Snowdrop Tundra",
    "雪原": "Snowdrop Tundra",
    "寶藍湖畔": "Lapis Lakeside",
    "拉碧絲湖畔": "Lapis Lakeside",
    "拉碧斯拉祖利湖畔": "Lapis Lakeside",
    "湖畔": "Lapis Lakeside",
    "黃金舊發電廠": "Old Gold Power Plant",
    "發電廠": "Old Gold Power Plant",
    "哎呀球菇": "Foongus",
    "敗露球菇": "Amoonguss",
    "超夢": "Mewtwo",
    "夢幻": "Mew",
    "皮卡丘": "Pikachu",
    "雷丘": "Raichu",
    "【特別禮物！】": "[Special Gift] ",
    "【新功能】": "[New Feature] ",
    "友好哩程": "Friendship Mileage",
    "伊布日": "Eevee Day",
    "紀念禮物": " Commemorative Gift",
    "睡眠點數": "Sleep Points",
    "伊布": "Eevee",
    "小鍛匠": "Tinkatink",
    "巧鍛匠": "Tinkatuff",
    "巨鍛匠": "Tinkaton",
    "走鯨": "Cetoddle",
    "浩大鯨": "Cetitan",
    "雪吞蟲": "Snom",
    "雪絨蛾": "Frosmoth",
    "利歐路（佳節）": "Riolu(Holiday)",
    "利歐路": "Riolu",
    "佳節2026：夢之碎片倍增研究": "Holiday 2026: Double Dream Shard Research",
    "皮皮": "Clefairy",
    "皮可西": "Clefable",
    "皮寶寶": "Cleffa",
    "強化發動！技能週": "Skill Trigger Boost! Skill Week ",
    "（洗翠的樣子）": " (Hisuian Form)",
    "（阿羅拉的樣子）": " (Alolan Form)",
    "（帕底亞的樣子）": " (Paldean Form)",
    "卡蒂狗": "Growlithe",
    "風速狗": "Arcanine",
    "本商品裡裝有": "Contains ",
    "歡迎選購": "available in shop"
}

def translate_title_en(title_zh, title_en_from_web):
    if title_en_from_web and not re.search(r'[\u4e00-\u9fa5]', title_en_from_web) and len(title_en_from_web.strip()) > 3:
        return title_en_from_web.strip()
    res = title_zh
    for pattern, repl in TITLE_TRANSLATIONS:
        res = re.sub(pattern, repl, res)
    # 針對殘留的通用詞彙進行英譯轉換，避免直接暴力刪除
    for zh, en in ITEM_DICT_EN.items():
        if zh in res:
            res = res.replace(zh, en)
    res = res.replace("「", '"').replace("」", '"').replace("＆", " & ").replace("、", ", ")
    res = re.sub(r'\s+', ' ', res).strip()
    if not res or res in ['[Campaign]', '[Special Pack]', '[Notice]', '[Event]', '[New Debut]']:
        res = "Pokemon Sleep Official Update"
    return res

def translate_overview_en(title_zh, overview_zh, preview_en, clean_text_en=None, title_en=""):
    extracted = news_en_helper.extract_en_overview(clean_text_en, title_en)
    if extracted and not news_en_helper.contains_cjk(extracted):
        return extracted
    if preview_en and not news_en_helper.contains_cjk(preview_en) and len(preview_en) > 20:
        first_sentence = preview_en.split('\n')[0].strip()
        if len(first_sentence) > 15:
            return first_sentence[:250]
    for key, en_text in OVERVIEW_TRANSLATIONS.items():
        if key in title_zh or key in overview_zh:
            return en_text
    return "Official announcement and news update for Pokemon Sleep."

def translate_item_to_en(item_zh, section_key=None, clean_text_en=None, item_index=0):
    return news_en_helper.translate_item_en_full(
        item_zh,
        ITEM_DICT_EN,
        ROOT_DIR,
        section_key=section_key,
        clean_text_en=clean_text_en,
        item_index=item_index,
    )

def determine_badge_type(category, title):
    cat_str = f"{category} {title}".lower()
    if '活動' in cat_str or '企畫' in cat_str or '企劃' in cat_str or '好眠日' in cat_str or 'event' in cat_str:
        return 'event', '活動企劃', '#f59e0b'
    elif '更新' in cat_str or 'version' in cat_str or 'ver.' in cat_str:
        return 'update', '版本更新', '#3b82f6'
    elif '維護' in cat_str or 'maintenance' in cat_str:
        return 'maintenance', '維護公告', '#ef4444'
    else:
        return 'notice', '重要通知', '#8b5cf6'

_NON_POKEMON_DEBUT_STOPWORDS = (
    '活動', '企畫', '企劃', '通知', '資訊', '禮包', '同樂包', '限定包', '包', 'NEW',
    '能新遇見', '特別', '食材', '食譜', '料理', '功能', '系統', '道具', '獎勵', '任務',
    '寶可夢', '島嶼', '營地', '技能', '和', '與', '等', '可以', '將會', '進行', '登場',
    '機率', '提升', '大幅', '中幅', '小幅', '期間', '時間', '薰香', '糖果', '碎片',
    '好禮', '禮物', '帽子', '造型', '外觀', '以上', '以下', '之後', '之前', '開始', '結束'
)

def _clean_debut_candidate(raw):
    if not raw:
        return ''
    s = re.sub(r'^[・\-\*•\s]+', '', str(raw)).strip()
    s = re.sub(r'[\s。！!？?：:；;「」『』]+$', '', s).strip()
    s = re.sub(r'^[「『]+', '', s).strip()
    # Strip trailing sleep-type, element-type, or note parentheses while preserving form parentheses (e.g. 洗翠的樣子 / 佳節 / 萬聖節)
    s = re.sub(r'\s*[\(（](?:安然入睡|深深入眠|淺淺入夢|浅浅入梦|NEW|新登場|[^)）]*屬性|[^)）]*属性)[^)）]*[\)）]\s*$', '', s).strip()
    if not s or len(s) < 2 or len(s) > 14:
        return ''
    # 「關於「利歐路（佳節）」」是區塊標題，名字由後方引號規則提取，不能整行當寶可夢。
    if s.startswith('關於') or '「' in s or '『' in s:
        return ''
    if any(k in s for k in _NON_POKEMON_DEBUT_STOPWORDS):
        return ''
    if re.search(r'[0-9/：:～~]', s):
        return ''
    return s

def extract_pokemon_highlights(title, clean_text):
    debut_pokes = []
    featured_pokes = []
    mid_rateup_pokes = []

    # 1. 機率中幅提升（多為復刻或次要焦點寶可夢，不應自動誤判為「新登場」）
    mid_match = re.search(r'【\s*機率中幅提升\s*】\s*([^\n【]+)', clean_text)
    if mid_match:
        for p in re.split(r'[,、\s]+', mid_match.group(1)):
            p = p.strip()
            if len(p) >= 2:
                mid_rateup_pokes.append(p)
                featured_pokes.append(p)

    # 2. 機率大幅提升（主要活動焦點寶可夢）
    large_match = re.search(r'【\s*機率大幅提升\s*】\s*([^\n【]+)', clean_text)
    if large_match:
        for p in re.split(r'[,、\s]+', large_match.group(1)):
            p = p.strip()
            if len(p) >= 2:
                featured_pokes.append(p)

    # 3A. 標題明確標註【新登場】
    title_debut = re.search(r'【\s*新登場\s*】\s*([^\n【]+)', title)
    if title_debut:
        for raw_p in re.split(r'[,、\s]+', title_debut.group(1)):
            cleaned = _clean_debut_candidate(raw_p)
            if cleaned:
                debut_pokes.append(cleaned)

    # 3B. 官方專屬「能新遇見的寶可夢」區塊（保留地區／節慶型態括號，僅移除睡眠類型括號）
    debut_match = re.search(r'能新遇見的寶可夢\s*(.*?)(?:敬請期待|注意事項|$)', clean_text, re.DOTALL)
    if debut_match:
        for line in debut_match.group(1).split('\n'):
            line_s = line.strip()
            if not line_s or line_s.startswith('※') or '睡眠類型' in line_s or '營地' in line_s:
                continue
            cleaned = _clean_debut_candidate(line_s)
            if cleaned:
                debut_pokes.append(cleaned)

    # 3C. 官方專屬新造型／新寶可夢 debut 區塊：「關於「XXX」」緊接「開始出現的時間」
    for m_about in re.finditer(r'關於\s*[「『]([^」』\n]{2,14})[」』]\s*(?:\n+\s*)*開始出現的時間', clean_text):
        cleaned = _clean_debut_candidate(m_about.group(1))
        if cleaned:
            debut_pokes.append(cleaned)

    # 3D. 內文「新登場的 XXX」精準提取（僅抓緊跟在「新登場的」後的純寶可夢列舉，排除食材/食譜/功能等非寶可夢片語）
    for m_inline in re.finditer(r'新登場的\s*([^\n，,。！!；;]+)', clean_text):
        segment = re.split(r'(?:或|以及|並|將|等)', m_inline.group(1))[0]
        for raw_p in re.split(r'[,、\s]+', segment):
            cleaned = _clean_debut_candidate(raw_p)
            if cleaned:
                debut_pokes.append(cleaned)

    # 4. 常見傳說/焦點名單
    for key_p in ['皮卡丘（船長）', '小鍛匠', '巧鍛匠', '巨鍛匠', '摔角鷹人', '超夢', '夢幻', '炎帝', '雷公', '水君', '皮皮', '皮可西', '皮寶寶']:
        if (key_p in title or key_p in clean_text) and key_p not in featured_pokes and key_p not in debut_pokes:
            featured_pokes.append(key_p)

    # 去重並移除已被完整型態名覆蓋的基礎名（例如同時出現「卡蒂狗（洗翠的樣子）」與「卡蒂狗」）
    debut_raw = []
    for p in debut_pokes:
        if p and p not in debut_raw and len(p) <= 14:
            debut_raw.append(p)
    debut_clean = [
        p for p in debut_raw
        if not any(other != p and other.startswith(p + '（') for other in debut_raw)
    ]

    featured_clean = []
    for p in featured_pokes:
        if p and p not in featured_clean and p not in debut_clean and len(p) <= 14:
            featured_clean.append(p)

    return debut_clean, featured_clean, mid_rateup_pokes

def parse_article(url, en_url=None, en_index=None, used_en_urls=None):
    html = fetch_url(url)
    if not html:
        return None

    title_match = re.search(r'<h1[^>]*class=\"[^\"]*header_4__h1[^\"]*\"[^>]*>(.*?)</h1>', html, re.DOTALL) or \
                  re.search(r'<title>(.*?)(?:&#8211;|-|《|\s*Pokémon)', html, re.DOTALL) or \
                  re.search(r'<h1[^>]*>(.*?)</h1>', html, re.DOTALL)
    title = title_match.group(1).strip() if title_match else ""
    title = re.sub(r'<[^>]+>', '', title).strip().replace('&#8211;', '-')

    cat_match = re.search(r'<div class=\"header_4__category\"[^>]*>.*?<a[^>]*>(.*?)</a>', html, re.DOTALL) or \
                re.search(r'class=\"[^\"]*category[^\"]*\"[^>]*>(.*?)<', html)
    category = cat_match.group(1).strip() if cat_match else "通知"
    category = re.sub(r'<[^>]+>', '', category).strip()

    date_match = re.search(r'<time[^>]*>(\d{4}[./]\d{1,2}[./]\d{1,2})</time>', html) or \
                 re.search(r'class=\"header_4__date\"[^>]*>.*?(\d{4}[./]\d{1,2}[./]\d{1,2})', html, re.DOTALL)
    if date_match:
        raw_date = date_match.group(1).replace('.', '/').replace('-', '/')
        try:
            parts = [int(p) for p in raw_date.split('/')]
            formatted_date = f"{parts[0]:04d}-{parts[1]:02d}-{parts[2]:02d}"
        except Exception:
            formatted_date = raw_date
    else:
        formatted_date = datetime.now().strftime("%Y-%m-%d")

    article_match = re.search(r'<article[^>]*>(.*?)</article>', html, re.DOTALL) or \
                    re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
    raw_html = article_match.group(1) if article_match else html
    clean_text = clean_html_text(raw_html)

    if title and clean_text.startswith(title):
        clean_text = clean_text[len(title):].strip()

    # 同步爬取對應之官方英文公告 (/en/news/)
    target_en_url = en_url
    if not target_en_url and en_index is not None:
        target_en_url = news_en_helper.resolve_en_news_url(url, formatted_date, category, en_index, used_en_urls)
    en_data = fetch_english_counterpart(url, en_url=target_en_url) if (en_index is None or target_en_url) else None
    clean_text_en = en_data.get('clean_text_en', '') if en_data else ""

    # 深度 AI 結構化總結
    ai_result = deep_ai_extract_sections(category, title, clean_text, clean_text_en=clean_text_en)
    badge_key, badge_label, badge_color = determine_badge_type(category, title)
    debut_pokes, featured_pokes, mid_rateup_pokes = extract_pokemon_highlights(title, clean_text)

    # 擷取文章預覽（前 360 字）
    preview = clean_text[:360].strip() + ("..." if len(clean_text) > 360 else "")

    title_en = translate_title_en(title, en_data.get('title_en') if en_data else None)
    overview_en = translate_overview_en(
        title,
        ai_result["overview"],
        en_data.get('preview_en') if en_data else None,
        clean_text_en=clean_text_en,
        title_en=title_en,
    )

    return {
        "id": re.sub(r'[^a-zA-Z0-9]', '', url.split('/')[-2] or 'news'),
        "url": url,
        "date": formatted_date,
        "category": category,
        "badge_key": badge_key,
        "badge_label": badge_label,
        "badge_color": badge_color,
        "title": title,
        "title_en": title_en,
        "overview_en": overview_en,
        "debut_pokemon": debut_pokes,
        "mid_rateup_pokemon": mid_rateup_pokes,
        "featured_pokemon": featured_pokes,
        "overview": ai_result["overview"],
        "highlights": ai_result["highlights"],
        "sections": ai_result["sections"],
        "content_preview": preview,
        "full_content": clean_text,
        "full_content_en": clean_text_en
    }

def fetch_english_counterpart(zh_url, en_url=None):
    try:
        target_url = en_url or zh_url.replace('/zh/news/', '/en/news/')
        html = fetch_url(target_url, timeout=8)
        if not html:
            return None
        title_match = re.search(r'<h1[^>]*class=\"[^\"]*header_4__h1[^\"]*\"[^>]*>(.*?)</h1>', html, re.DOTALL) or \
                      re.search(r'<title>(.*?)(?:&#8211;|-|《|\s*Pokémon)', html, re.DOTALL) or \
                      re.search(r'<h1[^>]*>(.*?)</h1>', html, re.DOTALL)
        title_en = title_match.group(1).strip() if title_match else ""
        title_en = re.sub(r'<[^>]+>', '', title_en).strip().replace('&#8211;', '-')
        article_match = re.search(r'<article[^>]*>(.*?)</article>', html, re.DOTALL) or \
                        re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
        raw_html = article_match.group(1) if article_match else html
        clean_text_en = clean_html_text(raw_html)
        if news_en_helper.contains_cjk(clean_text_en) or news_en_helper.contains_cjk(title_en):
            return None
        clean_text_en = news_en_helper.clean_en_article_text(clean_text_en, title_en)
        preview_en = clean_text_en[:360].strip() + ("..." if len(clean_text_en) > 360 else "")
        return {
            "title_en": title_en,
            "clean_text_en": clean_text_en,
            "preview_en": preview_en
        }
    except Exception as e:
        print(f"  [WARN] Failed to fetch English counterpart for {zh_url}: {e}", file=sys.stderr)
        return None

MIN_NEWS_COUNT = 20


def news_payload_is_safe(articles, failed_count=0):
    """Refuse to overwrite news.json after a partial fetch or a truncated catalog."""
    if failed_count:
        return False
    return isinstance(articles, list) and len(articles) >= MIN_NEWS_COUNT


def main():
    print("=" * 60)
    print("  Starting Pokemon Sleep News & Deep AI Summarizer")
    print("=" * 60)

    urls = extract_news_links(max_pages=5)
    if not urls:
        print("  [!] No news URLs found.")
        return

    if os.path.exists(OUTPUT_FILE):
        try:
            with open(OUTPUT_FILE, 'r', encoding='utf-8') as f:
                existing_news = json.load(f)
            if isinstance(existing_news, list):
                for item in existing_news:
                    existing_url = item.get('url') if isinstance(item, dict) else None
                    if existing_url and existing_url not in urls and len(urls) < MAX_STORED_NEWS:
                        urls.append(existing_url)
        except Exception as e:
            print(f"  [WARN] Failed to load existing news URLs: {e}", file=sys.stderr)

    print("Fetching English news index (up to 6 pages)...")
    en_index = news_en_helper.extract_en_news_index(fetch_url, max_pages=6)
    print(f"  Found {len(en_index)} unique English news articles.")
    used_en_urls = set()

    articles = []
    failed_count = 0
    for idx, u in enumerate(urls, 1):
        print(f"  [{idx}/{len(urls)}] Parsing & AI Deep Extraction: {u}")
        data = parse_article(u, en_index=en_index, used_en_urls=used_en_urls)
        if data and data.get('title'):
            articles.append(data)
        else:
            failed_count += 1
            print(f"  [ERROR] Failed to parse article: {u}", file=sys.stderr)

    articles.sort(key=lambda x: x.get('date', ''), reverse=True)

    print(f"\nSuccessfully parsed and generated deep summaries for {len(articles)} news items.")

    if not news_payload_is_safe(articles, failed_count):
        raise SystemExit(
            f'[build_news] refusing to overwrite data/news.json '
            f'(count={len(articles)}, failed={failed_count}, min={MIN_NEWS_COUNT})'
        )

    articles = compact_display_names.compact_news_payload(articles)

    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)

    print(f"Written to {OUTPUT_FILE} ({os.path.getsize(OUTPUT_FILE)} bytes)")
    print("=" * 60)

if __name__ == '__main__':
    main()
