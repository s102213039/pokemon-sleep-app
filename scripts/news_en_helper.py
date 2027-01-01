#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Helper utilities for matching, cleaning, and translating Pokemon Sleep news
English fields so no Chinese characters leak into *_en outputs.
"""

import html as html_lib
import json
import os
import re

import compact_display_names

EN_NEWS_BASE_URL = "https://www.pokemonsleep.net/en/news/"
CJK_RE = re.compile(r'[\u4e00-\u9fff]')

ZH_TO_EN_CATEGORY = {
    "異常問題": "Performance Issues",
    "通知": "Information",
    "活動": "Events",
    "企劃": "Special Campaigns",
    "企畫": "Special Campaigns",
    "更新通知": "Updates",
    "維護": "Maintenance",
}

EN_HEADER_BOILERPLATE = {
    "new",
    "performance issues",
    "information",
    "events",
    "special campaigns",
    "updates",
    "maintenance",
    "notice",
    "-->",
}

ELEMENT_TYPE_EN = {
    "一般": "Normal",
    "火": "Fire",
    "水": "Water",
    "草": "Grass",
    "電": "Electric",
    "冰": "Ice",
    "格鬥": "Fighting",
    "毒": "Poison",
    "地面": "Ground",
    "飛行": "Flying",
    "超能力": "Psychic",
    "蟲": "Bug",
    "岩石": "Rock",
    "幽靈": "Ghost",
    "龍": "Dragon",
    "惡": "Dark",
    "鋼": "Steel",
    "妖精": "Fairy",
}

EXTRA_DICT_EN = {
    "萌綠之島EX": "Greengrass Isle EX",
    "天青沙灘EX": "Cyan Beach EX",
    "灰褐洞窟": "Taupe Hollow",
    "琥褐溪谷": "Amber Canyon",
    "寶藍湖畔": "Lapis Lakeside",
    "拉碧絲湖畔": "Lapis Lakeside",
    "友好薰香": "Friend Incense",
    "夢之塊L": "Dream Cluster L",
    "美夢幣": "Dream Coin",
    "迷你糖果增強": "Mini Candy Boost",
    "糖果增強": "Candy Boost",
    "安然入睡": "Snoozing",
    "淺淺入夢": "Dozing",
    "深深入眠": "Slumbering",
    "（佳節）": "(Holiday)",
    "（萬聖節）": "(Halloween)",
    "（船長）": "(Captain)",
    "(佳節)": "(Holiday)",
    "(萬聖節)": "(Halloween)",
    "(船長)": "(Captain)",
    "海豹球（佳節）": "Spheal(Holiday)",
    "皮卡丘（佳節）": "Pikachu(Holiday)",
    "伊布（佳節）": "Eevee(Holiday)",
}

SECTION_FALLBACK_EN = {
    "schedule": "See the official announcement for event dates and details.",
    "debut": "See the official announcement for newly debuting Pokemon details.",
    "bonus": "See the official announcement for event bonuses and multipliers.",
    "rateup": "See the official announcement for featured rate-up Pokemon.",
    "islands": "See the official announcement for applicable research areas.",
    "shop": "See the official announcement for shop bundle details.",
    "updates": "See the official announcement for update and balance adjustment details.",
    "update": "See the official announcement for version update details.",
    "features": "See the official announcement for new feature details.",
    "adjustments": "See the official announcement for balance adjustment details.",
    "general": "See the official announcement for full details.",
}

_POKEMON_EN_CACHE = {}
_MERGED_DICT_CACHE = {}

SENTENCE_PATTERNS_EN = [
    (r"異常問題修復通知", "Bug Fix Notice"),
    (r"詳情請參閱官方公告內容與說明", "See the official announcement for full details."),
    (r"問題內容[：:\s]*", "Bug Contents: "),
    (r"修復進度[：:\s]*", "Status: "),
    (r"發放報酬時有異常問題。?", "Reward distribution bug. "),
    (r"[（(]於特定條件下發生[）)]", "(Occurs under certain conditions.)"),
    (r"已於更新伺服器時修復完畢。?", "Resolved along with the server update. "),
    (
        r"我們日後將發放道具給受到本異常問題影響的玩家。?\s*屆時請至禮物盒確認。?",
        "Items will be distributed to affected players via the Gift Box at a later date.",
    ),
    (
        r"發放期間登入遊戲的玩家。?",
        "Eligible players who log in during the distribution period.",
    ),
    (
        r"此外[，,]在\s*([^\n]+?)\s*卡比獸的睡意之力似乎增強了。?",
        r"Snorlax's Drowsy Power will also be boosted from \1.",
    ),
    (
        r"兌換期間[，,]就能將「美夢幣」兌換成道具。?\s*兌換期間結束後[，,]「美夢幣」就會消失。?",
        "Exchange Dream Coins for items during the exchange period before they expire.",
    ),
    (r"第(\d+)週[：:\s]*", r"Week \1: "),
    (r"開始出現的時間[：:\s]*", "Debut Time: "),
    (
        r"料理的最終能量為\s*([\d.]+)倍\s*[（(]\s*漂亮成功時為([\d.]+)倍[，,]在週日漂亮成功時為([\d.]+)倍\s*[）)]。?",
        r"Final Strength gains from dishes: \1x (\2x for Extra Tasty, \3x on Sunday).",
    ),
    (
        r"透過料理可獲得的\s*能量會變成\s*([\d.]+)倍。?",
        r"Final Strength gains from dishes will be multiplied by \1.",
    ),
    (r"睡意之力[：:\s]*([\d.]+)倍", r"Drowsy Power: \1x"),
    (r"幫手寶可夢的睡眠EXP[：:\s]*([\d.]+)倍", r"Helper Pokemon Sleep EXP: \1x"),
    (
        r"第1次睡眠研究後的\s*糖果獲得量變成\s*([\d.]+)倍。?",
        r"Candies gained from the first sleep research of the day: \1x.",
    ),
    (
        r"歡迎使用夢之碎片[，,]體驗\s*活動限定功能\s*「\s*糖果增強\s*」[！!]?",
        "Use Dream Shards to try the event-exclusive Candy Boost feature!",
    ),
    (
        r"(?:不僅如此[，,]還)?可以使用期間限定的「\s*迷你糖果增強\s*」。?",
        "You can also use the limited-time Mini Candy Boost feature.",
    ),
    (
        r"屆時[，,]睡眠研究後\s*可獲得的夢之碎片會是平時的([\d.]+)倍以上\s*[，,]「\s*糖果增強\s*」等各種獎勵也會生效。?",
        r"Earn at least \1x the usual Dream Shards from sleep research, plus Candy Boost and other bonuses.",
    ),
    (
        r"※不論滿月前後的日子是週幾[，,]「睡意之力的倍率」皆為([\d.]+)倍。?",
        r"Note: Regardless of the day of the week, the Drowsy Power multiplier on the nights before and after the full moon is \1x.",
    ),
    (
        r"在好眠日的「滿月之日」生效的「睡意之力的倍率」[，,]將會根據\s*滿月之日是週幾而有所變化\s*。?",
        "The Drowsy Power multiplier on the night of the full moon varies depending on the day of the week.",
    ),
    (r"■?「滿月之日」的「睡意之力」倍率", "Full Moon Day Drowsy Power Multiplier"),
    (r"睡意之力的倍率", "Drowsy Power Multiplier"),
    (
        r"商品裡裝有「\s*([^」]+?)\s*」[、,]\s*「\s*([^」]+?)\s*」[，,]?以及「\s*([^」]+?)\s*」等\s*能夠培育([^的]+?)的道具\s*。?",
        r"Contains \1, \2, and \3 to help raise \4.",
    ),
    (
        r"修改點心時間時貪吃狀態的顯示方式",
        "Updated how the Hungry state is displayed during Snack Time.",
    ),
    (r"達成(\d+)哩程[：:\s]*", r"Reach \1 Miles: "),
    (r"新年(\d{4})歡慶包\s*([SML])?", lambda m: f"New Year {m.group(1)} Celebration Bundle{(' ' + m.group(2)) if m.group(2) else ''}"),
    (r"佳節(\d{4})歡慶包\s*([SML])?", lambda m: f"Holiday {m.group(1)} Celebration Bundle{(' ' + m.group(2)) if m.group(2) else ''}"),
    (r"夢之碎片增量週同樂包\s*([SML])?", lambda m: f"Dream Shard Week Bundle{(' ' + m.group(1)) if m.group(1) else ''}"),
    (r"新月日限定包\s*vol\.(\d+)", r"New Moon Day Bundle Vol. \1"),
    (r"好眠日限定包\s*vol\.(\d+)", r"Good Sleep Day Bundle Vol. \1"),
    (r"登場寶可夢[：:\s]*", "Debut Pokemon: "),
    (r"睡眠類型[：:\s]*", "Sleep Type: "),
    (
        r"[（(](一般|火|水|草|電|冰|格鬥|毒|地面|飛行|超能力|蟲|岩石|幽靈|龍|惡|鋼|妖精)屬性[）)]",
        lambda m: f"({ELEMENT_TYPE_EN[m.group(1)]}-type)",
    ),
]


def contains_cjk(text):
    return bool(text and CJK_RE.search(str(text)))


def decode_news_id(url_or_id):
    if not url_or_id:
        return None
    raw = str(url_or_id).strip().rstrip('/')
    slug = raw.split('/')[-1]
    if not slug:
        return None
    if len(slug) % 2 == 0 and re.fullmatch(r'[0-9a-fA-F]+', slug):
        try:
            decoded = bytes.fromhex(slug).decode('ascii')
            if decoded.isdigit():
                return int(decoded)
        except Exception:
            pass
    if slug.isdigit():
        return int(slug)
    return None


def _normalize_date(raw_date):
    if not raw_date:
        return ""
    s = raw_date.strip()
    m_iso = re.search(r'(\d{4})[./-](\d{1,2})[./-](\d{1,2})', s)
    if m_iso:
        y, mo, d = int(m_iso.group(1)), int(m_iso.group(2)), int(m_iso.group(3))
        return f"{y:04d}-{mo:02d}-{d:02d}"
    m_us = re.search(r'(\d{1,2})/(\d{1,2})/(\d{4})', s)
    if m_us:
        mo, d, y = int(m_us.group(1)), int(m_us.group(2)), int(m_us.group(3))
        return f"{y:04d}-{mo:02d}-{d:02d}"
    return ""


def extract_en_news_index(fetch_url_fn, max_pages=6):
    index = []
    seen = set()
    card_re = re.compile(
        r'<a[^>]*href="(https://www\.pokemonsleep\.net/en/news/[0-9]+/)"[^>]*>(.*?)</a>',
        re.DOTALL,
    )
    for page in range(1, max_pages + 1):
        url = f"{EN_NEWS_BASE_URL}page/{page}/" if page > 1 else EN_NEWS_BASE_URL
        page_html = fetch_url_fn(url)
        if not page_html:
            continue
        for match in card_re.finditer(page_html):
            article_url, inner = match.group(1), match.group(2)
            if article_url in seen:
                continue
            seen.add(article_url)
            cat_match = re.search(
                r'class="banner_2__category"[^>]*>.*?<span[^>]*>(.*?)</span>',
                inner,
                re.DOTALL,
            )
            category = html_lib.unescape(re.sub(r'<[^>]+>', '', cat_match.group(1))).strip() if cat_match else ""
            dt_match = re.search(r'datetime="(\d{4}[./-]\d{1,2}[./-]\d{1,2})"', inner)
            if not dt_match:
                dt_match = re.search(r'<time[^>]*>([^<]+)</time>', inner)
            norm_date = _normalize_date(dt_match.group(1) if dt_match else "")
            no_comments = re.sub(r'<!--.*?-->', '', inner, flags=re.DOTALL)
            title_match = re.search(r'class="banner_2__title"[^>]*>(.*?)</', no_comments, re.DOTALL)
            if title_match:
                title = html_lib.unescape(re.sub(r'<[^>]+>', ' ', title_match.group(1))).strip()
            else:
                cleaned_inner = re.sub(
                    r'<p[^>]*class="banner_2__(?:new|category|date)"[^>]*>.*?</p>',
                    '',
                    no_comments,
                    flags=re.DOTALL,
                )
                title = ' '.join(html_lib.unescape(re.sub(r'<[^>]+>', ' ', cleaned_inner)).split())
            index.append({
                "url": article_url,
                "dec_id": decode_news_id(article_url),
                "date": norm_date,
                "category": category,
                "title": title,
            })
    return index


def resolve_en_news_url(zh_url, date, category, en_index, used_en_urls):
    if not en_index or not date:
        return None
    used = used_en_urls if used_en_urls is not None else set()
    same_date = [
        entry for entry in en_index
        if entry.get("url") not in used and entry.get("date") == date
    ]
    if not same_date:
        return None
    expected_cat = ZH_TO_EN_CATEGORY.get(str(category or "").strip(), "").lower()
    cat_matches = [
        entry for entry in same_date
        if expected_cat and str(entry.get("category") or "").strip().lower() == expected_cat
    ]
    candidates = cat_matches if cat_matches else same_date
    zh_dec = decode_news_id(zh_url)
    chosen = None
    if zh_dec is not None:
        with_ids = [entry for entry in candidates if entry.get("dec_id") is not None]
        if with_ids:
            best = min(with_ids, key=lambda e: abs(zh_dec - e["dec_id"]))
            diff = abs(zh_dec - best["dec_id"])
            if diff < 5 * (10 ** 13) or (cat_matches and len(cat_matches) == 1):
                chosen = best
    elif cat_matches and len(cat_matches) == 1:
        chosen = cat_matches[0]
    elif len(candidates) == 1:
        chosen = candidates[0]
    if not chosen:
        return None
    used.add(chosen["url"])
    return chosen["url"]


def clean_en_article_text(clean_text_en, title_en=""):
    if not clean_text_en:
        return ""
    lines = [line.strip() for line in str(clean_text_en).split('\n')]
    title_norm = str(title_en or "").strip().lower()
    idx = 0
    while idx < len(lines):
        cur = lines[idx]
        low = cur.lower()
        if not cur:
            idx += 1
            continue
        if low in EN_HEADER_BOILERPLATE:
            idx += 1
            continue
        if re.fullmatch(r'\d{1,2}/\d{1,2}/\d{4}', cur) or re.fullmatch(r'\d{4}/\d{1,2}/\d{1,2}(?:\s*-->)?', cur):
            idx += 1
            continue
        if title_norm and low == title_norm:
            idx += 1
            continue
        break
    remaining = lines[idx:]
    collapsed = []
    prev_empty = False
    for line in remaining:
        if line:
            collapsed.append(line)
            prev_empty = False
        elif not prev_empty:
            collapsed.append('')
            prev_empty = True
    return '\n'.join(collapsed).strip()


def extract_en_overview(clean_text_en, title_en=""):
    if not clean_text_en or contains_cjk(clean_text_en):
        return ""
    cleaned = clean_en_article_text(clean_text_en, title_en)
    for raw_line in cleaned.split('\n'):
        line = raw_line.strip()
        if len(line) < 15:
            continue
        low = line.lower()
        if low.startswith("thank you for playing"):
            continue
        if low.startswith("we hope you continue"):
            continue
        if low.startswith("http"):
            continue
        return line[:250]
    return ""


def load_pokemon_en_map(root_dir):
    cache_key = os.path.abspath(root_dir)
    if cache_key in _POKEMON_EN_CACHE:
        return _POKEMON_EN_CACHE[cache_key]
    mapping = {}
    data_path = os.path.join(root_dir, 'data', 'data.json')
    try:
        with open(data_path, 'r', encoding='utf-8') as f:
            records = json.load(f)
        for rec in records:
            cn = str(rec.get('name_cn') or '').strip()
            en_raw = str(rec.get('name_en') or '').strip()
            if not cn or not en_raw or contains_cjk(en_raw):
                continue
            en_compact = compact_display_names.compact_en_name(en_raw)
            mapping[cn] = en_compact
            cn_half = cn.replace('（', '(').replace('）', ')')
            cn_full = cn.replace('(', '（').replace(')', '）')
            mapping.setdefault(cn_half, en_compact)
            mapping.setdefault(cn_full, en_compact)
            base_cn = re.split(r'[（(]', cn, maxsplit=1)[0].strip()
            base_en = re.split(r'\s*[\(（]', en_compact, maxsplit=1)[0].strip()
            if base_cn and base_en and base_cn not in mapping:
                mapping[base_cn] = base_en
    except Exception:
        pass
    _POKEMON_EN_CACHE[cache_key] = mapping
    return mapping


def _get_merged_regex(item_dict_en, root_dir):
    cache_key = (os.path.abspath(root_dir), len(item_dict_en))
    if cache_key in _MERGED_DICT_CACHE:
        return _MERGED_DICT_CACHE[cache_key]
    merged = {}
    pkm_map = load_pokemon_en_map(root_dir)
    for k, v in pkm_map.items():
        merged[k] = v
    for k, v in EXTRA_DICT_EN.items():
        merged[k] = v
    for k, v in item_dict_en.items():
        merged[k] = v
    keys = sorted((k for k in merged if k), key=len, reverse=True)
    pattern = re.compile('|'.join(re.escape(k) for k in keys)) if keys else None
    result = (pattern, merged)
    _MERGED_DICT_CACHE[cache_key] = result
    return result


def extract_en_section_lines(section_key, clean_text_en):
    if not clean_text_en or contains_cjk(clean_text_en):
        return []
    cleaned = clean_en_article_text(clean_text_en)
    lines = [l.strip() for l in cleaned.split('\n') if l.strip()]
    out = []
    if section_key == "general":
        m_bug = re.search(
            r'Bug Contents\s*(.*?)(?=(?:Status|We apologize|We hope|$))',
            cleaned,
            re.DOTALL | re.IGNORECASE,
        )
        if m_bug:
            parts = [l.strip(' -•·') for l in m_bug.group(1).split('\n') if l.strip()]
            if parts:
                out.append("Bug Contents: " + " ".join(parts))
        m_status = re.search(
            r'Status\s*(.*?)(?=(?:We apologize|We hope|$))',
            cleaned,
            re.DOTALL | re.IGNORECASE,
        )
        if m_status:
            parts = [l.strip(' -•·') for l in m_status.group(1).split('\n') if l.strip()]
            if parts:
                out.append("Status: " + " ".join(parts))
    elif section_key == "updates":
        for header in ("New Features", "Balance Adjustments", "Game Contents", "Bug Fixes"):
            m = re.search(
                rf'{header}\s*(.*?)(?=(?:New Features|Balance Adjustments|Game Contents|Bug Fixes|Other|$))',
                cleaned,
                re.DOTALL | re.IGNORECASE,
            )
            if m:
                parts = [l.strip(' -•·') for l in m.group(1).split('\n') if l.strip() and not l.strip().startswith('*')]
                if parts:
                    out.append(f"{header}: " + "; ".join(parts[:4]))
    elif section_key == "schedule":
        for l in lines:
            if re.search(r'(?:Period|Time|Date|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2}/\d{1,2})', l, re.I):
                if len(l) <= 180 and not l.lower().startswith("thank you"):
                    out.append(l)
    elif section_key == "bonus":
        for l in lines:
            if re.search(r'(?:×|x\b|multiplier|bonus|boost|EXP|candy|shard|drowsy|strength)', l, re.I):
                if len(l) <= 180 and not l.lower().startswith("thank you"):
                    out.append(l)
    if not out:
        for l in lines:
            low = l.lower()
            if len(l) >= 12 and not low.startswith("thank you") and not low.startswith("we hope"):
                out.append(l[:200])
            if len(out) >= 4:
                break
    return [item for item in out if not contains_cjk(item)]


def _normalize_en_punctuation(text):
    text = re.sub(r'[（\(](\d[\d,，\s]*)\s*(?:鑽石|Diamonds)[）\)]', lambda m: f" ({m.group(1).replace('，', ',').replace(' ', '')} Diamonds)", text)
    text = re.sub(r'（限購\s*(\d+)次）', r'(Limit: \1)', text)
    text = re.sub(r'\(週一\)', '(Mon)', text)
    text = re.sub(r'\(週二\)', '(Tue)', text)
    text = re.sub(r'\(週三\)', '(Wed)', text)
    text = re.sub(r'\(週四\)', '(Thu)', text)
    text = re.sub(r'\(週五\)', '(Fri)', text)
    text = re.sub(r'\(週六\)', '(Sat)', text)
    text = re.sub(r'\(週日\)', '(Sun)', text)
    replacements = [
        ("：", ": "),
        ("；", "; "),
        ("（", "("),
        ("）", ")"),
        ("「", '"'),
        ("」", '"'),
        ("、", ", "),
        ("，", ", "),
        ("。", "."),
        ("～", " - "),
        ("・", "- "),
        ("■", ""),
        ("※", "Note: "),
    ]
    for old, new in replacements:
        text = text.replace(old, new)
    text = re.sub(r'\s+([,.;:)])', r'\1', text)
    text = re.sub(r'(\()\s+', r'\1', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text


def translate_item_en_full(item_zh, item_dict_en, root_dir, section_key=None, clean_text_en=None, item_index=0):
    clean = re.sub(r'[\U00010000-\U0010ffff]', '', str(item_zh or '')).strip()
    if not clean:
        return ""
    for pattern, repl in SENTENCE_PATTERNS_EN:
        clean = re.sub(pattern, repl, clean)
    regex, merged = _get_merged_regex(item_dict_en, root_dir)
    if regex is not None:
        clean = regex.sub(lambda m: merged[m.group(0)], clean)
    clean = _normalize_en_punctuation(clean)
    if contains_cjk(clean):
        en_lines = extract_en_section_lines(section_key, clean_text_en) if clean_text_en else []
        if en_lines:
            chosen = en_lines[item_index] if item_index < len(en_lines) else en_lines[0]
            if not contains_cjk(chosen):
                return chosen
        return SECTION_FALLBACK_EN.get(section_key, SECTION_FALLBACK_EN["general"])
    return clean
