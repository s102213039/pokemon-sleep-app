"""Write the checked-in dex coverage snapshot the tests assert against.

The daily sync is expected to update this file in the same change as data.json.
A drop of a previously snapshotted Pokemon is refused so a bad sync cannot
quietly lower the baseline. Raising stats_pending_max or recent_window_days
is left to a human edit of the snapshot; this writer never loosens them.
"""

import json
import os
import subprocess
import sys

POLICY_DEFAULTS = {
    "stats_pending_max": 6,
    "recent_window_days": 120,
}


def manifest_path(root):
    return os.path.join(root, "tests", "fixtures", "dex_coverage_manifest.json")


def update_coverage_manifest(root, allow_drop=False):
    script = os.path.join(root, "scripts", "coverage_counts.js")
    proc = subprocess.run(
        ["node", script],
        cwd=root,
        capture_output=True,
        text=True,
        timeout=30,
    )
    if proc.returncode != 0:
        raise SystemExit(proc.stderr or proc.stdout or "coverage_counts.js failed")
    fresh = json.loads(proc.stdout)
    path = manifest_path(root)
    old = None
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as handle:
            old = json.load(handle)

    policy = dict(POLICY_DEFAULTS)
    if isinstance(old, dict) and isinstance(old.get("policy"), dict):
        for key in POLICY_DEFAULTS:
            if key in old["policy"]:
                policy[key] = old["policy"][key]

    if old and not allow_drop:
        old_keys = set(old.get("keys") or [])
        dropped = sorted(old_keys - set(fresh["keys"]))
        if dropped:
            preview = ", ".join(dropped[:12])
            raise SystemExit(
                f"[coverage] unexpected drop of {len(dropped)} dex rows ({preview}). "
                "Pass --allow-drop to accept a deliberate removal."
            )
        for field, label in (
            ("covered", "skill-ladder covered"),
            ("placements", "skill-ladder placements"),
        ):
            previous = (old.get("skill_ladder") or {}).get(field)
            current = fresh["skill_ladder"][field]
            if isinstance(previous, int) and current < previous:
                raise SystemExit(
                    f"[coverage] unexpected drop of {label}: {previous} -> {current}. "
                    "Pass --allow-drop to accept it."
                )
        previous_pairs = (old.get("ingredient_ladder") or {}).get("final_ingredient_pairs")
        current_pairs = fresh["ingredient_ladder"]["final_ingredient_pairs"]
        if isinstance(previous_pairs, int) and current_pairs < previous_pairs:
            raise SystemExit(
                f"[coverage] unexpected drop of ingredient-ladder pairs: "
                f"{previous_pairs} -> {current_pairs}. Pass --allow-drop to accept it."
            )

    payload = {
        "version": 1,
        "policy": policy,
        "pokemon_count": fresh["pokemon_count"],
        "keys": fresh["keys"],
        "stats_pending": fresh["stats_pending"],
        "skill_ladder": fresh["skill_ladder"],
        "ingredient_ladder": fresh["ingredient_ladder"],
    }
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, indent=2)
        handle.write("\n")
    print(f"[coverage] wrote {path} ({payload['pokemon_count']} pokemon, "
          f"{len(payload['stats_pending'])} stats_pending)")
    return payload


if __name__ == "__main__":
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    update_coverage_manifest(root, allow_drop="--allow-drop" in sys.argv)
