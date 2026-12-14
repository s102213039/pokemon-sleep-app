"""Stable display IDs for event costumes and other synthetic forms.

The reference sheet is the upstream feed, but its No. column is not unique:
#9007 was reused for both 皮卡丘（船長） and 利歐路（佳節）. Costume forms in this
project use the 9xxx series in debut order. #9003 is not free: it is the
legacy alias of captain Pikachu (live id #9007) and still sorts and icons as
that Pokemon. The next unused costume id is therefore #9008.

Same-species size variants (Pumpkaboo / Gourgeist) may keep one National Dex
id. Two different form identities may not.
"""

import re

SIZE_VARIANT_RE = re.compile(
    r"\s*[\(（](?:小顆種|中顆種|大顆種|巨顆種|Small Variety|Medium Variety|Large Variety|Jumbo Variety)[\)）]\s*$",
    re.IGNORECASE,
)

# Name -> display id. Sheet typos cannot renumber a form that already shipped.
CANONICAL_FORM_IDS = {
    "皮卡丘（萬聖節）": "9001",
    "皮卡丘（佳節）": "9002",
    "皮卡丘（船長）": "9007",
    "伊布（佳節）": "9004",
    "伊布（萬聖節）": "9005",
    "海豹球（佳節）": "9006",
    "利歐路（佳節）": "9008",
}

# Shipped costume ids plus the captain legacy alias. The allocator will not
# hand these to a new form when that form's row is missing from one sync.
RESERVED_FORM_IDS = set(CANONICAL_FORM_IDS.values()) | {"9003"}


def format_no(val):
    try:
        number = int(str(val).strip())
    except (TypeError, ValueError):
        return "" if val is None else str(val)
    if number < 1000:
        return f"{number:03d}"
    return str(number)


def form_identity(entry):
    cn = SIZE_VARIANT_RE.sub("", str((entry or {}).get("name_cn") or "").strip())
    en = SIZE_VARIANT_RE.sub("", str((entry or {}).get("name_en") or "").strip()).lower()
    return cn or en


def is_costume_single_id(dex_id):
    text = str(dex_id or "").strip()
    return text.isdigit() and 9000 <= int(text) <= 9999


def _norm_cn(name):
    text = str(name or "").strip()
    text = text.replace(" (", "（").replace("(", "（").replace(")", "）")
    return text


def _apply_id(entry, new_id):
    entry["id"] = str(new_id)
    entry["formatted_no"] = format_no(new_id)


def _next_costume_id(used):
    number = 9001
    while str(number) in used or str(number) in RESERVED_FORM_IDS:
        number += 1
        if number > 9099:
            raise ValueError("costume id space 9001-9099 is exhausted")
    return str(number)


def resolve_colliding_form_ids(entries):
    """Pin known costumes, then split any remaining cross-species id collision.

    Mutates entries. Size variants of one species stay on their shared id.
    Raises ValueError if a collision cannot be removed.
    """
    if not isinstance(entries, list):
        raise ValueError("pokemon entries must be a list")

    for entry in entries:
        if not isinstance(entry, dict):
            continue
        pinned = CANONICAL_FORM_IDS.get(_norm_cn(entry.get("name_cn")))
        if pinned and str(entry.get("id")) != pinned:
            _apply_id(entry, pinned)

    while True:
        groups = {}
        for index, entry in enumerate(entries):
            if not isinstance(entry, dict):
                continue
            groups.setdefault(str(entry.get("id")), []).append(index)
        split = False
        for dex_id, indexes in groups.items():
            identities = {}
            for index in indexes:
                identities.setdefault(form_identity(entries[index]), []).append(index)
            if len(identities) < 2:
                continue
            owners = []
            for identity, members in identities.items():
                sample = entries[members[0]]
                if CANONICAL_FORM_IDS.get(_norm_cn(sample.get("name_cn"))) == dex_id:
                    owners.append(identity)
            if len(owners) > 1:
                raise ValueError(f"multiple canonical owners for #{dex_id}: {owners}")
            if len(owners) == 1:
                keep = owners[0]
            else:
                confirmed = [
                    identity for identity, members in identities.items()
                    if not entries[members[0]].get("stats_pending")
                ]
                keep = confirmed[0] if len(confirmed) == 1 else next(iter(identities))
            used = {str(item.get("id")) for item in entries if isinstance(item, dict)}
            for identity, members in identities.items():
                if identity == keep:
                    continue
                for index in members:
                    sample = entries[index]
                    pinned = CANONICAL_FORM_IDS.get(_norm_cn(sample.get("name_cn")))
                    new_id = pinned if pinned and pinned not in used else _next_costume_id(used)
                    _apply_id(sample, new_id)
                    used.add(new_id)
                    split = True
            break
        if not split:
            break

    collisions = {}
    for entry in entries:
        if not isinstance(entry, dict):
            continue
        collisions.setdefault(str(entry.get("id")), set()).add(form_identity(entry))
    bad = {dex_id: sorted(names) for dex_id, names in collisions.items() if len(names) > 1}
    if bad:
        raise ValueError(f"cross-species id collision remains: {bad}")
    return entries
