"""Keep official compact display names after Google Sheet / news auto-sync."""
from __future__ import annotations

import json
import os
import re

CN_CANONICAL = {
    "大綱蛇": "大鋼蛇",
    "奇鲁莉安": "奇魯莉安",
    "雪绒蛾": "雪絨蛾",
    "謎擬Q": "謎擬Ｑ",
}

FORM_INNER = {
    "alolan form": "Alolan",
    "alola form": "Alolan",
    "alolan": "Alolan",
    "hisuian form": "Hisuian",
    "hisui form": "Hisuian",
    "hisuian": "Hisuian",
    "paldea form": "Paldean",
    "paldean form": "Paldean",
    "paldean": "Paldean",
    "galarian form": "Galarian",
    "galar form": "Galarian",
    "galarian": "Galarian",
    "small variety": "Small",
    "medium variety": "Medium",
    "large variety": "Large",
    "jumbo variety": "Jumbo",
    "amped form": "Amped",
    "low key form": "Low Key",
    "halloween": "Halloween",
    "holiday": "Holiday",
    "captain": "Captain",
}

PAREN_RE = re.compile(r"^(.*?)\s*[\(（]([^)）]+)[\)）]\s*$")
NEWS_FORM_RE = re.compile(
    r"\s*\((Alolan|Hisuian|Paldean|Galarian) Form\)",
    re.I,
)
NEWS_VARIETY_RE = re.compile(
    r"\s*\((Small|Medium|Large|Jumbo) Variety\)",
    re.I,
)
NEWS_TOXTRICITY_RE = re.compile(
    r"\s*\((Amped|Low Key) Form\)",
    re.I,
)
NEWS_COSTUME_RE = re.compile(
    r"\s*\((Halloween|Holiday|Captain)\)",
)


def compact_cn_name(name):
    text = str(name or "").strip()
    return CN_CANONICAL.get(text, text)


def compact_en_name(name):
    text = str(name or "").strip()
    match = PAREN_RE.match(text)
    if not match:
        return text
    base = match.group(1).strip()
    inner = match.group(2).strip()
    mapped = FORM_INNER.get(inner.lower())
    if not mapped:
        return text
    return f"{base}({mapped})"


def compact_news_en_text(text):
    value = str(text or "")
    value = NEWS_FORM_RE.sub(lambda m: f"({m.group(1).title()})", value)
    value = NEWS_VARIETY_RE.sub(lambda m: f"({m.group(1).title()})", value)
    value = NEWS_TOXTRICITY_RE.sub(
        lambda m: "(Low Key)" if m.group(1).lower() == "low key" else "(Amped)",
        value,
    )
    value = NEWS_COSTUME_RE.sub(lambda m: f"({m.group(1)})", value)
    return value


def compact_pokemon_record(record):
    if not isinstance(record, dict):
        return record
    if record.get("name_cn"):
        record["name_cn"] = compact_cn_name(record["name_cn"])
    if record.get("name"):
        record["name"] = compact_cn_name(record["name"])
    if record.get("name_en"):
        record["name_en"] = compact_en_name(record["name_en"])
    return record


def compact_news_payload(payload):
    if isinstance(payload, dict):
        return {key: compact_news_payload(value) for key, value in payload.items()}
    if isinstance(payload, list):
        return [compact_news_payload(item) for item in payload]
    if isinstance(payload, str):
        return compact_news_en_text(payload)
    return payload


def _write_min_json(path, payload):
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, separators=(",", ":"))


def apply_compact_display_names(repo_root):
    data_path = os.path.join(repo_root, "data", "data.json")
    news_path = os.path.join(repo_root, "data", "news.json")
    if os.path.exists(data_path):
        with open(data_path, "r", encoding="utf-8") as handle:
            pokemons = json.load(handle)
        for pokemon in pokemons:
            compact_pokemon_record(pokemon)
        _write_min_json(data_path, pokemons)
    if os.path.exists(news_path):
        with open(news_path, "r", encoding="utf-8") as handle:
            news = json.load(handle)
        _write_min_json(news_path, compact_news_payload(news))
    return True


if __name__ == "__main__":
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    apply_compact_display_names(root)
    print("[compact_display_names] compacted data.json and news.json")
