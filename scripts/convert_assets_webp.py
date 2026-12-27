#!/usr/bin/env python3
"""
scripts/convert_assets_webp.py - Reproducible WebP sibling asset generator
==========================================================================
Converts PNG/JPG assets into resized WebP siblings while KEEPING all original
source PNG/JPG files intact for sync_local_assets.js and existing test suites.
Never touches assets/icons/ or favicon.ico.

Applies local 4x super-resolution via RealESRGAN_x4plus_anime_6B (with 12-iter
RGB edge-bleeding and independent Lanczos alpha upscaling) to low-resolution
source icon tiers (< 256px) before Lanczos supersampled downsampling:
  - assets/pokemon/icon/*.png   -> .webp (max 160px, q80, m6, aq90, AI SR <256px)
  - assets/berries/*.png        -> .webp (max 160px, q80, m6, aq90, AI SR <256px)
  - assets/ingredients/*.png    -> .webp (max 160px, q80, m6, aq90, AI SR <256px)
  - assets/ribbons/*.png        -> .webp (max 160px, q82, m6, aq90, AI SR <256px)
  - assets/specialty/*@2x.png   -> {key}.webp (max 128px, q84, m6, aq90, AI SR)
  - assets/star.png             -> star.webp (max 64px, q85, m6, aq90, AI SR)

Clean Lanczos / m6 WebP encoding (no AI SR needed):
  - assets/meals/*.png          -> .webp (max 160px, q80, m6, aq90)
  - assets/items/*.png          -> .webp (max 160px, q80, m6, aq90)
  - assets/islands/hd/*.jpg     -> .webp (max 1280px width, q80, m6)
  - assets/islands/original/*.jpg -> .webp (max 256px, q82, m6)
  - assets/flags/*.png          -> .webp (max 64px, q85, m6, aq90)
  - assets/guide/standard_screenshot_guide.png -> .webp (q82, m6)
"""

import argparse
import os
import sys
from pathlib import Path

from PIL import Image

ROOT_DIR = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT_DIR / "assets"
MODEL_FILENAME = "RealESRGAN_x4plus_anime_6B.pth"
AI_MIN_SKIP_DIM = 256

# Tuple fields:
#   (rel_dir, exts, max_dim, max_width, quality, method, alpha_quality, allow_ai)
DIR_SPECS = [
    ("pokemon/icon", (".png",), 160, None, 80, 6, 90, True),
    ("berries", (".png",), 160, None, 80, 6, 90, True),
    ("ingredients", (".png",), 160, None, 80, 6, 90, True),
    ("ribbons", (".png",), 160, None, 82, 6, 90, True),
    ("specialty", (".png",), 128, None, 84, 6, 90, True),
    ("meals", (".png",), 160, None, 80, 6, 90, False),
    ("items", (".png",), 160, None, 80, 6, 90, False),
    ("islands/hd", (".jpg", ".jpeg"), None, 1280, 80, 6, None, False),
    ("islands/original", (".jpg", ".jpeg"), 256, None, 82, 6, None, False),
    ("flags", (".png",), 64, None, 85, 6, 90, False),
]

# Tuple fields:
#   (rel_file, max_dim, max_width, quality, method, alpha_quality, allow_ai)
SINGLE_FILES = [
    ("star.png", 64, None, 85, 6, 90, True),
    ("guide/standard_screenshot_guide.png", None, None, 82, 6, None, False),
]


def default_model_candidates(explicit_path: str | None) -> list[Path]:
    candidates: list[Path] = []
    if explicit_path:
        candidates.append(Path(explicit_path).expanduser())
    env_path = os.environ.get("AI_UPSCALE_MODEL")
    if env_path:
        candidates.append(Path(env_path).expanduser())
    home = Path.home()
    candidates.append(home / "Documents" / "ComfyUI" / "models" / "upscale_models" / MODEL_FILENAME)
    candidates.append(home / ".cache" / "pokemon-sleep-app" / "models" / MODEL_FILENAME)
    return candidates


def resolve_model_path(explicit_path: str | None) -> Path | None:
    if explicit_path:
        p = Path(explicit_path).expanduser()
        return p if p.is_file() else None
    for candidate in default_model_candidates(None):
        if candidate.is_file():
            return candidate
    return None


def bleed_rgb_edges(rgba: Image.Image, iterations: int = 12, alpha_threshold: int = 8) -> Image.Image:
    import numpy as np

    arr = np.asarray(rgba, dtype=np.uint8)
    rgb = arr[..., :3].astype(np.float32)
    fg = arr[..., 3] > alpha_threshold
    if not fg.any() or fg.all():
        return rgba.convert("RGB")

    offsets = [
        (-1, -1), (-1, 0), (-1, 1),
        (0, -1),           (0, 1),
        (1, -1),  (1, 0),  (1, 1),
    ]
    h, w = fg.shape
    for _ in range(iterations):
        if fg.all():
            break
        fg_pad = np.pad(fg, ((1, 1), (1, 1)), mode="constant", constant_values=False)
        rgb_pad = np.pad(rgb, ((1, 1), (1, 1), (0, 0)), mode="constant", constant_values=0.0)
        acc = np.zeros_like(rgb)
        cnt = np.zeros((h, w), dtype=np.float32)
        for dy, dx in offsets:
            ys = slice(1 + dy, 1 + dy + h)
            xs = slice(1 + dx, 1 + dx + w)
            n_fg = fg_pad[ys, xs]
            acc += rgb_pad[ys, xs] * n_fg[..., None]
            cnt += n_fg
        fill = (~fg) & (cnt > 0)
        if not fill.any():
            break
        rgb[fill] = acc[fill] / cnt[fill, None]
        fg |= fill

    return Image.fromarray(np.clip(np.rint(rgb), 0, 255).astype(np.uint8), mode="RGB")


class LocalRealESRGANUpscaler:
    def __init__(self, model_path: Path, device_pref: str = "auto"):
        import numpy as np
        import spandrel
        import torch

        self.np = np
        self.torch = torch

        if device_pref == "auto":
            if torch.backends.mps.is_available():
                chosen = "mps"
            elif torch.cuda.is_available():
                chosen = "cuda"
            else:
                chosen = "cpu"
        else:
            chosen = device_pref

        self.device = torch.device(chosen)
        self.model_path = model_path
        descriptor = spandrel.ModelLoader().load_from_file(model_path)
        self.model = descriptor.eval().to(self.device)

    def upscale_rgba(self, rgba: Image.Image) -> Image.Image:
        bled_rgb = bleed_rgb_edges(rgba, iterations=12, alpha_threshold=8)
        rgb_arr = self.np.asarray(bled_rgb, dtype=self.np.float32) / 255.0
        tensor = (
            self.torch.from_numpy(rgb_arr)
            .permute(2, 0, 1)
            .unsqueeze(0)
            .to(self.device)
        )
        with self.torch.inference_mode():
            out = self.model(tensor).clamp(0.0, 1.0)
        out_rgb = (
            out.squeeze(0)
            .permute(1, 2, 0)
            .mul(255.0)
            .round()
            .to(self.torch.uint8)
            .cpu()
            .numpy()
        )
        sr_rgb = Image.fromarray(out_rgb, mode="RGB")
        alpha_ch = rgba.getchannel("A")
        sr_alpha = alpha_ch.resize(sr_rgb.size, Image.Resampling.LANCZOS)
        sr_rgba = sr_rgb.convert("RGBA")
        sr_rgba.putalpha(sr_alpha)
        return sr_rgba


def init_upscaler(ai_mode: str, model_path_arg: str | None, device_pref: str):
    if ai_mode == "off":
        return None

    try:
        import numpy  # noqa: F401
        import spandrel  # noqa: F401
        import torch  # noqa: F401
    except ImportError as exc:
        msg = f"AI dependencies unavailable ({exc})"
        if ai_mode == "realesrgan":
            print(f"[error] {msg}; cannot run with --ai-mode realesrgan", file=sys.stderr)
            sys.exit(1)
        print(f"[warn] {msg}; falling back to Lanczos resampling", file=sys.stderr)
        return None

    resolved_model = resolve_model_path(model_path_arg)
    if resolved_model is None:
        searched = ", ".join(str(p) for p in default_model_candidates(model_path_arg))
        msg = f"Model weights {MODEL_FILENAME} not found (checked: {searched})"
        if ai_mode == "realesrgan":
            print(f"[error] {msg}; cannot run with --ai-mode realesrgan", file=sys.stderr)
            sys.exit(1)
        print(f"[warn] {msg}; falling back to Lanczos resampling", file=sys.stderr)
        return None

    try:
        upscaler = LocalRealESRGANUpscaler(resolved_model, device_pref=device_pref)
    except Exception as exc:
        msg = f"Failed to initialize RealESRGAN model ({exc})"
        if ai_mode == "realesrgan":
            print(f"[error] {msg}", file=sys.stderr)
            sys.exit(1)
        print(f"[warn] {msg}; falling back to Lanczos resampling", file=sys.stderr)
        return None

    print(
        f"[ai] RealESRGAN active: model={resolved_model.name} device={upscaler.device}"
    )
    return upscaler


def convert_image(
    src_path: Path,
    max_dim,
    max_width,
    quality: int,
    method: int,
    alpha_quality,
    force: bool,
    upscaler=None,
    dest_path: Path | None = None,
):
    dest_path = dest_path or src_path.with_suffix(".webp")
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

        if upscaler is not None and max(im.size) < AI_MIN_SKIP_DIM:
            if im.mode != "RGBA":
                im = im.convert("RGBA")
            im = upscaler.upscale_rgba(im)

        w, h = im.size
        if max_dim is not None and max(w, h) > max_dim:
            im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        elif max_width is not None and w > max_width:
            new_h = max(1, int(round(h * (max_width / w))))
            im = im.resize((max_width, new_h), Image.Resampling.LANCZOS)

        tmp_path = dest_path.with_suffix(".webp.tmp")
        save_kwargs = {"format": "WEBP", "quality": quality, "method": method}
        if alpha_quality is not None:
            save_kwargs["alpha_quality"] = alpha_quality

        try:
            im.save(tmp_path, **save_kwargs)
            os.replace(tmp_path, dest_path)
        except Exception:
            try:
                tmp_path.unlink(missing_ok=True)
            except OSError:
                pass
            raise
        finally:
            if tmp_path.exists():
                try:
                    tmp_path.unlink(missing_ok=True)
                except OSError:
                    pass

    return "converted", src_bytes, dest_path.stat().st_size


def parse_only_targets(only_values: list[str] | None) -> set[str] | None:
    if not only_values:
        return None
    known = {spec[0] for spec in DIR_SPECS} | {sf[0] for sf in SINGLE_FILES}
    selected: set[str] = set()
    for raw in only_values:
        for part in raw.split(","):
            norm = part.strip().strip("/")
            if not norm:
                continue
            if norm not in known:
                raise ValueError(
                    f"Unknown --only target '{norm}'. Valid targets: {', '.join(sorted(known))}"
                )
            selected.add(norm)
    return selected or None


def main():
    parser = argparse.ArgumentParser(description="Generate resized WebP siblings under assets/")
    parser.add_argument("--force", action="store_true", help="Re-encode even if .webp is up to date")
    parser.add_argument(
        "--only",
        action="append",
        help="Restrict conversion to specific target(s), e.g. pokemon/icon or meals",
    )
    parser.add_argument(
        "--ai-mode",
        choices=("auto", "realesrgan", "off"),
        default="auto",
        help="Local AI enhancement mode for pokemon/icon (default: auto)",
    )
    parser.add_argument(
        "--model-path",
        default=None,
        help=f"Optional path to {MODEL_FILENAME} weights",
    )
    parser.add_argument(
        "--device",
        choices=("auto", "mps", "cuda", "cpu"),
        default="auto",
        help="PyTorch inference device when AI enhancement is active (default: auto)",
    )
    args = parser.parse_args()

    try:
        only_targets = parse_only_targets(args.only)
    except ValueError as exc:
        print(f"[error] {exc}", file=sys.stderr)
        sys.exit(2)

    active_dirs = [s for s in DIR_SPECS if only_targets is None or s[0] in only_targets]
    active_singles = [s for s in SINGLE_FILES if only_targets is None or s[0] in only_targets]

    needs_ai_target = any(s[7] for s in active_dirs) or any(s[6] for s in active_singles)
    upscaler = init_upscaler(args.ai_mode, args.model_path, args.device) if needs_ai_target else None

    converted = 0
    skipped = 0
    total_src = 0
    total_webp = 0

    for rel_dir, exts, max_dim, max_width, quality, method, alpha_quality, allow_ai in active_dirs:
        target_dir = ASSETS_DIR / rel_dir
        if not target_dir.is_dir():
            print(f"[warn] Missing directory: {rel_dir}", file=sys.stderr)
            continue
        dir_src = 0
        dir_webp = 0
        dir_count = 0
        dir_upscaler = upscaler if allow_ai else None
        for entry in sorted(target_dir.iterdir()):
            if not entry.is_file() or entry.suffix.lower() not in exts:
                continue
            if rel_dir == "specialty" and entry.stem.endswith("@2x"):
                continue
            actual_src = entry
            dest_override = None
            if rel_dir == "specialty":
                hi_res = target_dir / f"{entry.stem}@2x{entry.suffix}"
                if hi_res.is_file():
                    actual_src = hi_res
                    dest_override = entry.with_suffix(".webp")
            status, sb, wb = convert_image(
                actual_src,
                max_dim,
                max_width,
                quality,
                method,
                alpha_quality,
                args.force,
                upscaler=dir_upscaler,
                dest_path=dest_override,
            )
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

    for rel_file, max_dim, max_width, quality, method, alpha_quality, allow_ai in active_singles:
        src_path = ASSETS_DIR / rel_file
        if not src_path.is_file():
            print(f"[warn] Missing file: {rel_file}", file=sys.stderr)
            continue
        file_upscaler = upscaler if allow_ai else None
        status, sb, wb = convert_image(
            src_path,
            max_dim,
            max_width,
            quality,
            method,
            alpha_quality,
            args.force,
            upscaler=file_upscaler,
        )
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
