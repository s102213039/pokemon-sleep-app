# Pokemon Icon WebP AI-Enhancement Report

## 1. Executive Summary

All 252 Pokemon icon WebP siblings under `assets/pokemon/icon/*.webp` were regenerated locally using `scripts/convert_assets_webp.py --only pokemon/icon --force --ai-mode realesrgan` with `RealESRGAN_x4plus_anime_6B.pth` running on Apple M4 MPS GPU acceleration.

Key outcomes:
- Source preservation: All 252 source PNG files (`assets/pokemon/icon/*.png`) remain byte-for-byte unchanged (`git diff -- assets/pokemon/icon/*.png` is empty, 0 `.webp.tmp` files remain).
- Visual clarity and Retina coverage: Output dimensions increased from `128px` to `160px` (`251` icons at `160x160` and `736.webp` at `160x146`) via 4x neural super-resolution, 12-iteration RGB edge-bleeding (`alpha <= 8`), independent Lanczos alpha upscaling, and Lanczos supersampled downsampling. This covers `2.5x` DPR for `64px` Pokedex header avatars and `4.0x` DPR for `40px` Box and Batch Summary avatars.
- Controlled file size: Total WebP size grew from `1,201.53 KB` (`1,230,366` bytes) to `1,610.25 KB` (`1,648,894` bytes), a controlled `+34.02%` (`+408.72 KB`) increase, while still saving `67.04%` (`3,275.25 KB`) compared to the `4,885.50 KB` (`5,002,748` bytes) source PNGs.
- Size ceiling compliance: Total size (`1,610.25 KB <= 1,792.00 KB`), mean size (`6.39 KB <= 7.20 KB`), and max single-file size (`11.17 KB <= 16.00 KB`) all passed on the first run at `quality=80`.

---

## 2. Before-and-After Summary Metrics

| Metric | Source PNGs (Read-Only) | Baseline WebP (Before) | AI-Enhanced WebP (After) | Delta (After vs. Baseline) |
| :--- | :--- | :--- | :--- | :--- |
| File count | 252 | 252 | 252 | 0 |
| Color mode | RGBA (252) | RGBA (252) | RGBA (252) | Unchanged |
| Dimensions | 150x150 (240), 256x256 (11), 150x137 (1) | 128x128 (251), 128x117 (1) | 160x160 (251), 160x146 (1) | +25% linear (+56% pixels) |
| Total size (bytes) | 5,002,748 | 1,230,366 | 1,648,894 | +418,528 (+34.02%) |
| Total size (KB) | 4,885.50 KB | 1,201.53 KB | 1,610.25 KB | +408.72 KB (+34.02%) |
| Savings vs. source PNGs | - | -75.41% (-3,684.0 KB) | -67.04% (-3,275.25 KB) | - |
| Mean size per file | 19.39 KB | 4.77 KB (4,882.4 B) | 6.39 KB (6,543.2 B) | +1.62 KB (+34.02%) |
| Median size per file | 18.10 KB | 4.70 KB (4,813.0 B) | 6.34 KB (6,489.0 B) | +1.64 KB (+34.82%) |
| Min file size | 9.24 KB (`132.png`) | 2.09 KB (`038-alolanninetales.webp`) | 2.79 KB (`038-alolanninetales.webp`) | +0.70 KB (+33.61%) |
| Max file size | 46.14 KB (`027.png`) | 8.22 KB (`085.webp`) | 11.17 KB (`085.webp`) | +2.94 KB (+35.76%) |

Note: `1 KB = 1,024 bytes`. All 252 `.png` files and 252 `.webp` files maintain 1:1 filename parity, with `736.png` (`150x137`) mapping to `736.webp` (`160x146`).

---

## 3. Pipeline Configuration and Compression Parameters

| Parameter | Baseline Pipeline | AI-Enhanced Pipeline (`pokemon/icon` only) |
| :--- | :--- | :--- |
| Resampling / Enhancement | Lanczos downsample only | 12-iter RGB edge-bleed (`alpha <= 8`) + `RealESRGAN_x4plus_anime_6B` 4x SR + Lanczos alpha 4x + Lanczos downsample |
| Inference device | CPU (Pillow only) | Local PyTorch MPS (`RealESRGAN_x4plus_anime_6B.pth`, SHA-256 `f872d837d3c90ed2e05227bed711af5671a6fd1c9f7d7e91c911a61f155e99da`) |
| Max dimension | 128 px | 160 px |
| WebP quality (`q`) | 82 | 80 |
| WebP method (`m`) | 4 | 6 |
| WebP alpha quality (`aq`) | Default (100) | 90 |
| Scope isolation | All asset folders | AI applied strictly to `pokemon/icon` (`meals`, `items`, `ingredients`, `berries`, `islands/*`, `guide/` unchanged) |
| Network calls at runtime | None | None (local model weights only; non-zero exit under `--ai-mode realesrgan` if missing) |

---

## 4. Representative Per-Icon Comparison

Measured across 10 representative icons (covering min/max PNG, min/max WebP, regional forms, costume variants, and non-square aspect ratios):

| Icon | Source PNG | Baseline WebP (128px, q82, m4) | AI-Enhanced WebP (160px, q80, m6, aq90) | Size Delta vs. Baseline | Savings vs. PNG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `001` (Bulbasaur) | 15.20 KB | 4.15 KB | 5.67 KB | +36.58% | -62.73% |
| `025` (Pikachu) | 14.41 KB | 5.16 KB | 6.96 KB | +34.84% | -51.73% |
| `027` (Sandshrew, max PNG) | 46.14 KB | 4.86 KB | 6.15 KB | +26.71% | -86.67% |
| `085` (Dodrio, max WebP) | 23.57 KB | 8.22 KB | 11.17 KB | +35.76% | -52.62% |
| `132` (Ditto, min PNG) | 9.24 KB | 3.51 KB | 4.69 KB | +33.76% | -49.27% |
| `038-alolanninetales` (min WebP) | 26.98 KB | 2.09 KB | 2.79 KB | +33.61% | -89.67% |
| `025-halloween` | 18.77 KB | 5.37 KB | 7.16 KB | +33.27% | -61.87% |
| `058-hisuiangrowlithe` | 24.31 KB | 4.26 KB | 5.71 KB | +34.04% | -76.53% |
| `059-hisuianarcanine` | 25.50 KB | 4.16 KB | 5.75 KB | +38.35% | -77.45% |
| `547` (Whimsicott) | 15.79 KB | 4.49 KB | 5.62 KB | +25.29% | -64.41% |

---

## 5. Quality and Fidelity Observations

1. Clean anime linework without dark fringe halos: Applying 12 iterations of foreground RGB dilation (`alpha <= 8`) prior to `RealESRGAN_x4plus_anime_6B` inference prevents black background RGB values (`0,0,0`) from bleeding into anti-aliased sprite edges during 4x convolution.
2. Crisp alpha silhouettes: Upscaling the alpha channel independently via Lanczos and downsampling the recombined 4x RGBA result to `160x160` (`160x146` for `736.webp`) eliminates ringing along sprite silhouettes while keeping `alpha_quality=90` compression artifacts invisible.
3. Improved Retina rendering headroom: Most source PNGs (`240 / 252`) are `150x150`. Previously, downscaling `150 -> 128` discarded fine contour detail and forced browsers to upscale `128px` assets on `2x`/`3x` DPR `64px` Pokedex headers (`128px` - `192px` physical pixels). The 4x SR + `160px` supersampled target reconstructs sharp cel-shaded edges at `160x160` (`+1.97 dB` PSNR@192 in pre-run calibration) with WebP `method=6` keeping average icon size at `6.39 KB`.
4. Reproduction command:
   ```bash
   "$HOME/Documents/ComfyUI/.venv/bin/python" scripts/convert_assets_webp.py --only pokemon/icon --force --ai-mode realesrgan
   ```
