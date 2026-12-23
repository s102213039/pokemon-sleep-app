#!/usr/bin/env python3
"""
scripts/convert_assets_webp.py — Reproducible WebP sibling asset generator
=========================================================================
Converts heavy PNG/JPG assets into resized WebP siblings while KEEPING
all original source PNG/JPG files intact for sync_local_assets.js and
existing test suites. Never touches assets/icons/ or favicon.ico.

Targets:
  - assets/pokemon/icon/*.png   -> .webp (max 128px, q82)
  - assets/meals/*.png          -> .webp (max 128px, q82)
  - assets/items/*.png          -> .webp (max 128px, q82)
  - assets/ingredients/*.png    -> .webp (max 128px, q82)
  - assets/berries/*.png        -> .webp (max 128px, q82)
  - assets/islands/hd/*.jpg     -> .webp (max 1280px width, q80)
  - assets/guide/standard_screenshot_guide.png -> .webp (q82)
"""

import argparse
import os
import sys
from pathlib import Path

from PIL import Image

ROOT_DIR = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT_DIR / "assets"

DIR_SPECS = [
    ("pokemon/icon", (".png",), 128, None, 82),
    ("meals", (".png",), 128, None, 82),
    ("items", (".png",), 128, None, 82),
    ("ingredients", (".png",), 128, None, 82),
    ("berries", (".png",), 128, None, 82),
    ("islands/hd", (".jpg", ".jpeg"), None, 1280, 80),
    ("islands/original", (".jpg", ".jpeg"), 256, None, 82),
]

SINGLE_FILES = [
    ("guide/standard_screenshot_guide.png", None, None, 82),
]


def convert_image(src_path: Path, max_dim, max_width, quality: int, force: bool):
    dest_path = src_path.with_suffix(".webp")
    src_bytes = src_path.stat().st_size

    if not force and dest_path.exists():
        if dest_path.stat().st_mtime >= src_path.stat().st_mtime and dest_path.stat().st_size > 0:
            return "skipped", src_bytes, dest_path.stat().st_size

    with Image.open(src_path) as im:
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        if has_alpha:
            im = im.convert("RGBA")
        elif im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        elif im.mode == "L":
            im = im.convert("RGB")

        w, h = im.size
        if max_dim is not None and max(w, h) > max_dim:
            im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        elif max_width is not None and w > max_width:
            new_h = max(1, int(round(h * (max_width / w))))
            im = im.resize((max_width, new_h), Image.Resampling.LANCZOS)

        tmp_path = dest_path.with_suffix(".webp.tmp")
        im.save(tmp_path, format="WEBP", quality=quality, method=4)
        os.replace(tmp_path, dest_path)

    return "converted", src_bytes, dest_path.stat().st_size


def main():
    parser = argparse.ArgumentParser(description="Generate resized WebP siblings under assets/")
    parser.add_argument("--force", action="store_true", help="Re-encode even if .webp is up to date")
    args = parser.parse_args()

    converted = 0
    skipped = 0
    total_src = 0
    total_webp = 0

    for rel_dir, exts, max_dim, max_width, quality in DIR_SPECS:
        target_dir = ASSETS_DIR / rel_dir
        if not target_dir.is_dir():
            print(f"[warn] Missing directory: {rel_dir}", file=sys.stderr)
            continue
        dir_src = 0
        dir_webp = 0
        dir_count = 0
        for entry in sorted(target_dir.iterdir()):
            if not entry.is_file() or entry.suffix.lower() not in exts:
                continue
            status, sb, wb = convert_image(entry, max_dim, max_width, quality, args.force)
            if status == "converted":
                converted += 1
            else:
                skipped += 1
            dir_count += 1
            dir_src += sb
            dir_webp += wb
        total_src += dir_src
        total_webp += dir_webp
        pct = (1 - dir_webp / dir_src) * 100 if dir_src else 0.0
        print(
            f"  {rel_dir:<16} {dir_count:4d} files | "
            f"{dir_src / 1024:7.1f} KB -> {dir_webp / 1024:7.1f} KB (-{pct:4.1f}%)"
        )

    for rel_file, max_dim, max_width, quality in SINGLE_FILES:
        src_path = ASSETS_DIR / rel_file
        if not src_path.is_file():
            print(f"[warn] Missing file: {rel_file}", file=sys.stderr)
            continue
        status, sb, wb = convert_image(src_path, max_dim, max_width, quality, args.force)
        if status == "converted":
            converted += 1
        else:
            skipped += 1
        total_src += sb
        total_webp += wb
        pct = (1 - wb / sb) * 100 if sb else 0.0
        print(
            f"  {rel_file:<16}    1 file  | "
            f"{sb / 1024:7.1f} KB -> {wb / 1024:7.1f} KB (-{pct:4.1f}%)"
        )

    total_pct = (1 - total_webp / total_src) * 100 if total_src else 0.0
    print(
        f"[convert_assets_webp] converted={converted} skipped={skipped} | "
        f"total {total_src / 1024:.1f} KB -> {total_webp / 1024:.1f} KB "
        f"(saved {(total_src - total_webp) / 1024:.1f} KB, -{total_pct:.1f}%)"
    )


if __name__ == "__main__":
    main()
