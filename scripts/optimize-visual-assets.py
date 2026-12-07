"""Builds the web-sized copies of the visual asset pack (11 service images and the hero model).

The originals in public/images/ (supplied 7 Dec 2026) are multi-megabyte PNGs. They are kept
as the source files and are never edited or loaded by a page. This script reads them and writes
resized WebP copies in a web/ folder next to each set:

  public/images/services/web/<service id>-480w.webp and -960w.webp   (4:3, for srcset)
  public/images/hero/web/omni-hero-model-540w.webp, -810w.webp, -1086w.webp   (portrait, transparent)

Generated output: each web/ folder is emptied file by file on every run (a synced folder can refuse
removal of the folder itself). Service ids come from the PNG file names, so a new service image
only needs its PNG in public/images/services/ and an entry in src/data/services.ts.

Only needed when an original changes. Requires Python 3 and Pillow:
    python scripts/optimize-visual-assets.py

Afterwards keep the widths in src/data/services.ts and src/config/visuals.ts in step with the sizes
printed here. The script exits with an error if a copy falls below the quality floor (PSNR, in dB,
against the same-size resize of its original; 30 dB and above is visually clean for photos).
"""
import math
import os
import sys

from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGES = os.path.join(ROOT, 'public', 'images')
SERVICES = os.path.join(IMAGES, 'services')
HERO = os.path.join(IMAGES, 'hero')

SERVICE_WIDTHS = (480, 960)
HERO_WIDTHS = (540, 810, 1086)
HERO_FILE = 'omni-hero-model.png'
SERVICE_QUALITY = 82  # about 32-37 dB on these photos; 90 gains about 1 dB for roughly 40% more bytes
HERO_QUALITY = 84
# Backgrounds the hero cutout is checked on: white, the soft blush of the hero disc, and Omni red.
CHECK_BACKGROUNDS = ((255, 255, 255), (255, 241, 241), (236, 8, 10))
MIN_PSNR = 30.0


def empty(folder: str) -> None:
    """Removes the files in a folder but keeps the folder."""
    os.makedirs(folder, exist_ok=True)
    for name in os.listdir(folder):
        path = os.path.join(folder, name)
        if os.path.isfile(path):
            os.chmod(path, 0o666)
            os.remove(path)


def resize(im: Image.Image, width: int) -> Image.Image:
    """LANCZOS resize. Pillow premultiplies alpha for RGBA, so transparent edges get no dark fringe."""
    if im.width == width:
        return im.copy()
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)


def psnr(a: Image.Image, b: Image.Image) -> float:
    diff = ImageChops.difference(a.convert('RGB'), b.convert('RGB'))
    mse = sum(ImageStat.Stat(diff.point(lambda v: v * v)).mean) / 3
    return 99.0 if mse == 0 else 10 * math.log10(255 * 255 / mse)


def over(im: Image.Image, colour: tuple) -> Image.Image:
    base = Image.new('RGBA', im.size, colour + (255,))
    base.alpha_composite(im.convert('RGBA'))
    return base.convert('RGB')


def report(path: str, im: Image.Image, quality: float) -> None:
    print(f'{os.path.relpath(path, ROOT)}: {im.width}x{im.height} {os.path.getsize(path) / 1024:.0f} KB, {quality:.1f} dB')


def main() -> None:
    lowest = 99.0
    web = os.path.join(SERVICES, 'web')
    empty(web)
    ids = sorted(f[:-4] for f in os.listdir(SERVICES) if f.lower().endswith('.png'))
    if len(ids) != 11:
        print(f'note: expected 11 service images, found {len(ids)}')
    for sid in ids:
        original = Image.open(os.path.join(SERVICES, sid + '.png')).convert('RGB')
        for width in SERVICE_WIDTHS:
            small = resize(original, width)
            path = os.path.join(web, f'{sid}-{width}w.webp')
            small.save(path, 'WEBP', quality=SERVICE_QUALITY, method=6)
            with Image.open(path) as saved:
                score = psnr(small, saved)
                lowest = min(lowest, score)
                report(path, saved, score)

    web = os.path.join(HERO, 'web')
    empty(web)
    original = Image.open(os.path.join(HERO, HERO_FILE)).convert('RGBA')
    stem = HERO_FILE[:-4]
    for width in HERO_WIDTHS:
        small = resize(original, width)
        path = os.path.join(web, f'{stem}-{width}w.webp')
        small.save(path, 'WEBP', quality=HERO_QUALITY, alpha_quality=100, method=6)
        with Image.open(path) as saved:
            saved = saved.convert('RGBA')
            score = min(psnr(over(small, c), over(saved, c)) for c in CHECK_BACKGROUNDS)
            alpha_error = ImageStat.Stat(ImageChops.difference(small.getchannel('A'), saved.getchannel('A'))).mean[0]
            lowest = min(lowest, score)
            report(path, saved, score)
            print(f'    alpha channel mean error {alpha_error:.2f}; fully transparent pixels kept: '
                  f'{saved.getchannel("A").histogram()[0] / (saved.width * saved.height):.0%}')

    print(f'lowest quality score: {lowest:.1f} dB (floor {MIN_PSNR:g})')
    if lowest < MIN_PSNR:
        print('A copy is below the quality floor: raise the WebP quality in this script.')
        sys.exit(1)


if __name__ == '__main__':
    main()
