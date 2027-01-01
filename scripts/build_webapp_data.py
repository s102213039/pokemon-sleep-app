import urllib.request
import sys
import csv
import io
import json
import os
import re

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

import pokemon_sleep_sync as sync
import form_ids
import coverage_manifest
import compact_display_names

REFERENCE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1JkV2QxGGFDBzUfDxfOhTD3hrJJzu9qCS4A6c_HicIDc/export?format=csv&gid=87785598'


def fetch_reference_rows(url=REFERENCE_SHEET_URL):
    req = urllib.request.urlopen(url, timeout=30)
    content = req.read().decode('utf-8')
    return list(csv.reader(io.StringIO(content)))

# Chinese ingredient name -> Serebii icon filename
INGREDIENT_ICON_MAP = {
    # Exact names verified from the Google Sheet missing list
    "粗枝大蔥": "largeleek",
    "品鮮蘑菇": "tastymushroom",
    "特選蛋": "fancyegg",
    "窩心洋芋": "softpotato",
    "特選蘋果": "fancyapple",
    "火辣香草": "fieryherb",
    "豆製肉": "beansausage",
    "哞哞鮮奶": "moomoomilk",
    "甜甜蜜": "honey",
    "純粹油": "pureoil",
    "溫暖生薑": "warmingginger",
    "好眠番茄": "snoozytomato",
    "放鬆可可": "soothingcacao",
    "美味尾巴": "slowpoketail",
    "萌綠大豆": "greengrasssoybeans",
    "萌綠玉米": "greengrasscorn",
    "醒腦咖啡豆": "rousingcoffee",
    "沉甸甸南瓜": "plumppumpkin",
    "嫩亮酪梨": "glossyavocado",
    "一口堅果": "snackablenuts",
    # Alternate / legacy translations
    "大蔥大人": "largeleek",
    "美夢蘑菇": "tastymushroom",
    "高級蛋": "fancyegg",
    "穩心洋芋": "softpotato",
    "高級蘋果": "fancyapple",
    "辛辣香草": "fieryherb",
    "豆腸": "beansausage",
    "哞哞牛奶": "moomoomilk",
    "醇香牛奶": "moomoomilk",
    "蜂蜜": "honey",
    "香醇橄欖油": "pureoil",
    "暖暖薑": "warmingginger",
    "甜甜可可": "soothingcacao",
    "呆呆獸尾巴": "slowpoketail",
    "青草大豆": "greengrasssoybeans",
    "青草嫩玉米": "greengrasscorn",
    "提神咖啡": "rousingcoffee",
    "豐滿南瓜": "plumppumpkin",
    "潤澤酪梨": "glossyavocado",
}

def get_ing_icon(name):
    key = INGREDIENT_ICON_MAP.get(name, '')
    if key:
        return f"https://www.serebii.net/pokemonsleep/ingredients/{key}.png"
    return ""

SPECIAL_SKILL_PREFIXES = (
    '魔法火焰', '健美', '怪力鉗', '超幸運', '新月祈禱', '月光', '樹果汁',
    '正電', '負電', '禮物', '治癒波動', '蹭蹭臉頰', '蓄力', '夢魘',
    '精神擊破', '流星群', '畫皮', '波導彈', '十項全能', '模仿', '變身'
)

def is_unconfirmed_skill(skill_str):
    if not skill_str:
        return False
    s = str(skill_str).strip()
    return (s.startswith('(') and s.endswith(')')) or (s.startswith('（') and s.endswith('）'))

def normalize_main_skill(skill_str):
    if not skill_str:
        return ""
    s = str(skill_str).strip()
    if (s.startswith('(') and s.endswith(')')) or (s.startswith('（') and s.endswith('）')):
        s = s[1:-1].strip()
    s = s.replace('怪力钳', '怪力鉗')
    for prefix in SPECIAL_SKILL_PREFIXES:
        if s.startswith(prefix):
            return prefix
    return s

def format_pct_fixed(val):
    if val is None or val == "":
        return ""
    val_raw_str = str(val).strip()
    val_str = val_raw_str.replace('%', '').strip()
    if val_str == '--' or not val_str:
        return ""
    try:
        float_val = float(val_str)
        if '%' not in val_raw_str and float_val <= 1.0:
            float_val = float_val * 100.0
        return f"{float_val:.2f}%"
    except ValueError:
        return val

def main():
    rows_ref = fetch_reference_rows()
    pokemons = []
    special_icons_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'special_icons.json')
    special_map = {}
    if os.path.exists(special_icons_file):
        try:
            with open(special_icons_file, 'r', encoding='utf-8') as sf:
                special_map = json.load(sf)
        except Exception:
            pass

    for idx, r in enumerate(rows_ref):
        if idx < 3 or not r or len(r) < 8:
            continue
        no_val = r[sync.REF_MAPPING['No.']]
        name_cn = r[sync.REF_MAPPING['寶可夢']].strip() if len(r) > sync.REF_MAPPING['寶可夢'] else ""
        if not name_cn:
            continue
        no = sync.clean_no(no_val)

        name_jp = r[3].strip() if len(r) > 3 else ""
        name_en = r[4].strip() if len(r) > 4 else ""

        # Fix known typos from reference sheet
        if no == 9 or name_en == 'Blastoise':
            name_cn = '水箭龜'
        if no == 9003 and name_en == 'Pikachu (Captin)':
            name_en = 'Pikachu (Captain)'
        if no == 7054 or name_en == 'Wooper (Paldea Form)':
            name_cn = '烏波（帕底亞的樣子）'
        if no == 429 or name_cn == '夢妖魔' or name_en == 'Mismagius':
            name_cn = '夢妖魔'
            is_final = '〇'

        sleep_type = r[6].strip() if len(r) > 6 else ""
        type_attr = r[7].strip() if len(r) > 7 else ""
        specialty = sync.clean_val(r[sync.REF_MAPPING['得意']])
        carry = sync.clean_val(r[sync.REF_MAPPING['持有']])

        ing1 = sync.clean_val(r[sync.REF_MAPPING['食材1']])
        ing1_c1 = sync.clean_val(r[sync.REF_MAPPING['1']])
        ing1_c30 = sync.clean_val(r[sync.REF_MAPPING['30_1']])
        ing1_c60 = sync.clean_val(r[sync.REF_MAPPING['60_1']])

        ing2 = sync.clean_val(r[sync.REF_MAPPING['食材2']])
        ing2_c30 = sync.clean_val(r[sync.REF_MAPPING['30_2']])
        ing2_c60 = sync.clean_val(r[sync.REF_MAPPING['60_2']])

        ing3 = sync.clean_val(r[sync.REF_MAPPING['食材3']])
        ing3_c60 = sync.clean_val(r[sync.REF_MAPPING['60_3']])

        ing_rate = format_pct_fixed(r[sync.REF_MAPPING['食材率']])
        skill_rate = format_pct_fixed(r[sync.REF_MAPPING['技能率']])

        seconds_val = r[sync.REF_MAPPING['間隔'] - 1] if len(r) > (sync.REF_MAPPING['間隔'] - 1) else ""
        interval = sync.format_interval_str(seconds_val)

        raw_main_skill = sync.clean_val(r[sync.REF_MAPPING['主技能']])
        main_skill_unconfirmed = is_unconfirmed_skill(raw_main_skill)
        main_skill = normalize_main_skill(raw_main_skill)
        evo_req = sync.clean_val(r[sync.REF_MAPPING['進化需求']])
        is_final = sync.clean_val(r[sync.REF_MAPPING['最終']])
        if no == 429 or name_cn == '夢妖魔' or name_en == 'Mismagius':
            name_cn = '夢妖魔'
            is_final = '〇'
            main_skill = '魔法火焰'
        if no == 94 or name_cn == '耿鬼':
            ing_rate = '16.60%'
        if str(no) in ('329', '330') or name_cn in ('超音波幼蟲', '沙漠蜻蜓'):
            sleep_type = '深深入眠'
        # Official debut notes and island spawn buckets list Snom/Frosmoth as 淺淺入夢.
        # The reference sheet currently stores 深深入眠, which would reintroduce islands drift.
        if str(no) in ('872', '873') or name_cn in ('雪吞蟲', '雪绒蛾', '雪絨蛾'):
            sleep_type = '淺淺入夢'

        icon_no = sync.format_no(no)
        release_date = r[50].strip() if len(r) > 50 else ""

        pid_str = str(no)
        if pid_str in special_map:
            icon_url = special_map[pid_str]
        elif name_cn in special_map:
            icon_url = special_map[name_cn]
        elif name_en in special_map:
            icon_url = special_map[name_en]
        else:
            if str(no).isdigit() and int(no) > 1025:
                print(f"[build_webapp_data] WARN: Regional/special Pokemon #{no} ({name_cn} / {name_en}) missing from data/special_icons.json")
            icon_url = f"https://www.serebii.net/pokemonsleep/pokemon/icon/{icon_no}.png"

        # Build ingredients list - only include non-empty ones
        ingredients = []
        if ing1:
            ingredients.append({"name": ing1, "icon": get_ing_icon(ing1), "l1": ing1_c1, "l30": ing1_c30, "l60": ing1_c60})
        if ing2:
            ingredients.append({"name": ing2, "icon": get_ing_icon(ing2), "l30": ing2_c30, "l60": ing2_c60})
        if ing3:
            ingredients.append({"name": ing3, "icon": get_ing_icon(ing3), "l60": ing3_c60})

        stats_pending = (not interval or interval == '--' or not carry or carry == '--')
        entry = {
            "id": no,
            "formatted_no": sync.format_no(no),
            "name_cn": name_cn,
            "name_en": name_en,
            "name_jp": name_jp,
            "type": type_attr,
            "specialty": specialty,
            "sleep_type": sleep_type,
            "carry": carry,
            "ingredient_rate": ing_rate,
            "skill_rate": skill_rate,
            "interval": interval,
            "main_skill": main_skill,
            "evo_req": evo_req,
            "is_final": is_final,
            "release_date": release_date,
            "icon_url": icon_url,
            "ingredients": ingredients
        }
        if main_skill_unconfirmed:
            entry["main_skill_unconfirmed"] = True
        if stats_pending:
            entry["stats_pending"] = True
        pokemons.append(entry)

    try:
        form_ids.resolve_colliding_form_ids(pokemons)
    except ValueError as exc:
        raise SystemExit(f"[build_webapp_data] {exc}")

    target_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")
    out_file = os.path.join(target_dir, "data.json")
    repo_root = os.path.dirname(target_dir)

    # Non-destructive merge with existing data.json, keyed by id AND name.
    # A shared display id must not copy one species' stats onto another.
    # 1. Preserve complete fields if the same Pokemon's sheet row is incomplete
    # 2. Preserve newly added / pre-release Pokemon (e.g. #546 Cottonee) not yet in the sheet
    existing_by_key = {}
    if os.path.exists(out_file):
        try:
            with open(out_file, "r", encoding="utf-8") as ef:
                for ep in json.load(ef):
                    if ep and "id" in ep:
                        existing_by_key[(str(ep["id"]), (ep.get("name_cn") or "").strip())] = ep
        except Exception:
            pass


    def _is_placeholder_icon_url(url):
        u = str(url or "").strip()
        if not u:
            return True
        if "raw.githubusercontent.com/PokeAPI/" in u:
            return True
        if re.search(r"/pokemon/icon/\d{4,}\.png$", u, re.I):
            return True
        return False

    def _strip_form_suffix(name):
        if not name:
            return ""
        return re.sub(r"\s*[\(（][^)）]*[\)）]\s*$", "", str(name).strip()).strip()

    def _derive_serebii_icon_candidates(base_dex, name_en):
        if not base_dex or base_dex <= 0 or base_dex > 1025:
            return []
        dex_str = f"{int(base_dex):03d}"
        en = str(name_en or "").strip()
        m = re.match(r"^(.+?)\s*\(([^)]+)\)\s*$", en)
        if not m:
            return [f"https://www.serebii.net/pokemonsleep/pokemon/icon/{dex_str}.png"]
        base_slug = re.sub(r"[^a-z0-9]", "", m.group(1).lower())
        form_raw = m.group(2).strip().lower()
        form_slug = re.sub(r"[^a-z0-9]", "", form_raw)
        region_map = {
            "alola": "alolan", "alolan": "alolan", "alolaform": "alolan", "alolanform": "alolan",
            "galar": "galarian", "galarian": "galarian", "galarform": "galarian", "galarianform": "galarian",
            "hisui": "hisuian", "hisuian": "hisuian", "hisuiform": "hisuian", "hisuianform": "hisuian",
            "paldea": "paldean", "paldean": "paldean", "paldeaform": "paldean", "paldeanform": "paldean",
        }
        candidates = []
        region = region_map.get(form_slug)
        if region and base_slug:
            candidates.append(f"https://www.serebii.net/pokemonsleep/pokemon/icon/{dex_str}-{region}{base_slug}.png")
        if base_slug and form_slug:
            candidates.append(f"https://www.serebii.net/pokemonsleep/pokemon/icon/{dex_str}-{base_slug}{form_slug}.png")
        if form_slug:
            candidates.append(f"https://www.serebii.net/pokemonsleep/pokemon/icon/{dex_str}-{form_slug}.png")
        return candidates

    def _probe_serebii_icon(candidates):
        for url in candidates:
            try:
                req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=4) as resp:
                    if getattr(resp, "status", 200) == 200:
                        return url
            except Exception:
                continue
        return None

    seen_ids = set()
    seen_names = set()
    for idx_p, p in enumerate(pokemons):
        pid_s = str(p.get("id"))
        seen_ids.add(pid_s)
        cn_k = (p.get("name_cn") or "").strip()
        en_k = (p.get("name_en") or "").strip().lower()
        if cn_k or en_k:
            seen_names.add((cn_k, en_k))
        old_p = existing_by_key.get((pid_s, cn_k))
        if old_p and not p.get("stats_pending"):
            if not p.get("ingredients") and old_p.get("ingredients"):
                p["ingredients"] = old_p["ingredients"]
            if not p.get("is_final") and old_p.get("is_final"):
                p["is_final"] = old_p["is_final"]
            for k in ("specialty", "sleep_type", "type", "carry", "ingredient_rate", "skill_rate", "interval", "main_skill", "evo_req"):
                if (not p.get(k) or p.get(k) == "--") and old_p.get(k):
                    p[k] = old_p[k]
            p["main_skill"] = normalize_main_skill(p.get("main_skill", ""))
            if str(old_p.get("icon_url", "")).startswith("assets/"):
                p["icon_url"] = old_p["icon_url"]

    for (pid_s, _cn_k), old_p in existing_by_key.items():
        if pid_s not in seen_ids:
            cn_k = (old_p.get("name_cn") or "").strip()
            en_k = (old_p.get("name_en") or "").strip().lower()
            if (cn_k, en_k) in seen_names:
                continue
            old_p["main_skill"] = normalize_main_skill(old_p.get("main_skill", ""))
            pokemons.append(old_p)

    # Dynamic base-species lookup (id <= 1025) for official icon auto-upgrade & canonical dex sorting
    base_en_to_dex = {}
    base_cn_to_dex = {}
    for p in pokemons:
        pid_s = str(p.get("id") or "")
        if pid_s.isdigit() and 1 <= int(pid_s) <= 1025:
            dex_num = int(pid_s)
            en_base = _strip_form_suffix(p.get("name_en")).lower()
            cn_base = _strip_form_suffix(p.get("name_cn"))
            if en_base and en_base not in base_en_to_dex:
                base_en_to_dex[en_base] = dex_num
            if cn_base and cn_base not in base_cn_to_dex:
                base_cn_to_dex[cn_base] = dex_num

    # A collided sheet id stamps the other species' icon during parse. Drop it
    # unless this row's own id or name owns that URL.
    icon_owners = {}
    for map_key, map_url in special_map.items():
        if str(map_key).isdigit() and map_url:
            icon_owners.setdefault(map_url, set()).add(str(map_key))
    for p in pokemons:
        pid_s = str(p.get("id") or "")
        if not (pid_s.isdigit() and int(pid_s) > 1025):
            continue
        mapped = (
            special_map.get((p.get("name_cn") or "").strip())
            or special_map.get((p.get("name_en") or "").strip())
            or special_map.get(pid_s)
        )
        if mapped and not _is_placeholder_icon_url(mapped):
            p["icon_url"] = mapped
            continue
        owners = icon_owners.get(p.get("icon_url") or "", set())
        if owners and pid_s not in owners:
            p["icon_url"] = ""

    def _base_species_icon(base_dex):
        return f"https://www.serebii.net/pokemonsleep/pokemon/icon/{int(base_dex):03d}.png"

    special_map_dirty = False
    for p in pokemons:
        pid_s = str(p.get("id") or "")
        base_dex = None
        if pid_s.isdigit() and 1 <= int(pid_s) <= 1025:
            base_dex = int(pid_s)
        else:
            en_base = _strip_form_suffix(p.get("name_en")).lower()
            cn_base = _strip_form_suffix(p.get("name_cn"))
            base_dex = base_en_to_dex.get(en_base) or base_cn_to_dex.get(cn_base)
        icon_now = p.get("icon_url") or ""
        # ponytail: a costume still showing the plain base-species icon is retried
        # for "{dex}-{form}.png" on each sync. Upgrade path is that HEAD succeeding.
        needs_icon = _is_placeholder_icon_url(icon_now) or (
            base_dex and pid_s.isdigit() and int(pid_s) > 1025 and icon_now == _base_species_icon(base_dex)
        )
        if needs_icon and base_dex:
            official_url = _probe_serebii_icon(_derive_serebii_icon_candidates(base_dex, p.get("name_en")))
            if official_url:
                p["icon_url"] = official_url
                special_map[pid_s] = official_url
                if p.get("name_cn"):
                    special_map[p["name_cn"]] = official_url
                if p.get("name_en"):
                    special_map[p["name_en"]] = official_url
                special_map_dirty = True
                print(f"[build_webapp_data] Auto-upgraded official Serebii icon for #{pid_s} ({p.get('name_cn')}): {official_url}")
            elif _is_placeholder_icon_url(p.get("icon_url")) and int(pid_s) > 1025:
                p["icon_url"] = _base_species_icon(base_dex)
                print(f"[build_webapp_data] Costume #{pid_s} ({p.get('name_cn')}) uses base icon until Serebii publishes a form file")

    if special_map_dirty:
        with open(special_icons_file, "w", encoding="utf-8") as sf:
            json.dump(special_map, sf, ensure_ascii=False, separators=(",", ":"))

    # Sort exported data.json in dynamic official National Dex order (regional/costume forms beside base species)
    _FORM_SUB_ORDER = {
        9001: 1, 9002: 2, 9003: 3, 9007: 3, 9008: 1,
        9004: 1, 9005: 2, 9006: 1,
        7006: 1, 7007: 1, 7045: 1, 7046: 1, 7054: 1, 8001: 1
    }

    def _official_dex_sort_key(p):
        pid_s = str(p.get("id") or "")
        pid_num = int(pid_s) if pid_s.isdigit() else 99999
        if 1 <= pid_num <= 1025:
            sub = 0
            if pid_num in (710, 711):
                cn = str(p.get("name_cn") or "")
                en = str(p.get("name_en") or "")
                if "中顆" in cn or "Medium" in en:
                    sub = 1
                elif "大顆" in cn or "Large" in en:
                    sub = 2
                elif "巨顆" in cn or "Jumbo" in en:
                    sub = 3
            return (pid_num * 100 + sub, pid_num)
        base_dex = None
        m_icon = re.search(r"/icon/(\d+)-", str(p.get("icon_url") or ""))
        if m_icon:
            val = int(m_icon.group(1))
            if 1 <= val <= 1025:
                base_dex = val
        if not base_dex:
            en_base = _strip_form_suffix(p.get("name_en")).lower()
            cn_base = _strip_form_suffix(p.get("name_cn"))
            base_dex = base_en_to_dex.get(en_base) or base_cn_to_dex.get(cn_base)
        if base_dex:
            sub = _FORM_SUB_ORDER.get(pid_num, 10 + (pid_num % 80))
            return (base_dex * 100 + sub, pid_num)
        return (pid_num * 100, pid_num)

    pokemons.sort(key=_official_dex_sort_key)
    for pokemon in pokemons:
        compact_display_names.compact_pokemon_record(pokemon)

    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(pokemons, f, ensure_ascii=False, separators=(",", ":"))

    print(f"Successfully exported {len(pokemons)} pokemons to {out_file}")
    coverage_manifest.update_coverage_manifest(repo_root, allow_drop="--allow-drop" in sys.argv)

    # Report icon coverage
    with_icon = sum(1 for p in pokemons for ing in p['ingredients'] if ing['icon'])
    total = sum(len(p['ingredients']) for p in pokemons)
    missing = set(ing['name'] for p in pokemons for ing in p['ingredients'] if not ing['icon'])
    print(f"Ingredient icon coverage: {with_icon}/{total}")
    if missing:
        print(f"Still missing icons for: {missing}")


if __name__ == '__main__':
    main()
