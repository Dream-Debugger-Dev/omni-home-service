"""Builds the web-sized copies of the Omni brand assets used by the site.

The originals in public/assets/branding/ are multi-megabyte 4K PNGs and are never
edited. This script reads them and writes:

  public/assets/branding/web/   resized WebP / PNG copies the pages actually load
                                (generated output: the folder is emptied on each run)
  public/                       favicons and the Apple touch icon, copied from
                                omni-favicon-png-pack.zip, plus a favicon.ico

Only needed when a source file changes. Requires Python 3 and Pillow:
    python scripts/optimize-brand-assets.py

After a run, check that the width/height values in src/config/brand.ts still match
the sizes printed here.
"""
import io
import os
import zipfile
from collections import deque

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BRANDING = os.path.join(ROOT, 'public', 'assets', 'branding')
WEB = os.path.join(BRANDING, 'web')
PUBLIC = os.path.join(ROOT, 'public')

# Transparent logos: trimmed to the visible artwork, then resized.  (source, output, width)
LOGOS = [
    ('omni-horizontal-logo-transparent.png', 'omni-horizontal-logo-480w.webp', 480),
    ('omni-primary-logo-transparent-4x.png', 'omni-primary-logo-480w.webp', 480),
    ('omni-full-logo-white-transparent.png', 'omni-full-logo-white-360w.webp', 360),
    ('omni-brand-mark-red-transparent-4k.png', 'omni-brand-mark-red-320w.webp', 320),
    ('omni-watermark-red-10pct-transparent.png', 'omni-watermark-red-400w.webp', 400),
]
# Opaque artwork: resized only.  (source, output, width)
PICTURES = [
    ('omni-business-card-front.png', 'omni-business-card-front-840w.webp', 840),
    ('omni-whatsapp-business-profile-logo.png', 'omni-whatsapp-profile-192w.webp', 192),
]
# Square logo on white for structured data (search engines want a crawlable PNG/JPG/WebP).
SQUARE_LOGO = ('omni-social-profile-logo-white-3072.png', 'omni-logo-512.png', 512)
# Link previews use a 1.91:1 frame. The 1640x624 cover would be cropped at both ends,
# so fit the whole cover into 1200x630 and extend its top and bottom edge colours.
SOCIAL = ('omni-social-media-cover-banner.png', 'omni-social-preview-1200x630.png', (1200, 630))

FAVICONS = {
    'omni-favicon-16x16.png': 'favicon-16x16.png',
    'omni-favicon-32x32.png': 'favicon-32x32.png',
    'omni-favicon-48x48.png': 'favicon-48x48.png',
    'omni-favicon-96x96.png': 'favicon-96x96.png',
    'omni-favicon-180x180.png': 'apple-touch-icon.png',
    'omni-favicon-192x192.png': 'icon-192.png',
    'omni-favicon-512x512.png': 'icon-512.png',
}
ICO_SOURCE = 'omni-favicon-256x256.png'
ICO_SIZES = [(16, 16), (32, 32), (48, 48)]


def main_artwork_bottom(alpha: Image.Image, scale: int = 8, min_share: float = 0.01) -> int:
    """Lowest row of any connected shape holding at least min_share of the opaque area."""
    small = alpha.resize((alpha.width // scale, alpha.height // scale), Image.BOX).point(lambda v: 255 if v > 64 else 0)
    w, h = small.size
    px = small.load()
    seen = bytearray(w * h)
    shapes = []  # (area, lowest row)
    for y0 in range(h):
        for x0 in range(w):
            if px[x0, y0] == 0 or seen[y0 * w + x0]:
                continue
            seen[y0 * w + x0] = 1
            queue = deque([(x0, y0)])
            area, lowest = 0, y0
            while queue:
                x, y = queue.popleft()
                area += 1
                lowest = max(lowest, y)
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < w and 0 <= ny < h and px[nx, ny] and not seen[ny * w + nx]:
                        seen[ny * w + nx] = 1
                        queue.append((nx, ny))
            shapes.append((area, lowest))
    total = sum(area for area, _ in shapes)
    return (max(lowest for area, lowest in shapes if area >= min_share * total) + 1) * scale


def trim(im: Image.Image, name: str) -> Image.Image:
    """Crops to the visible artwork, keeping a small margin."""
    # Ignore near-invisible pixels (alpha <= 24) left over from the export.
    alpha = im.getchannel('A').point(lambda v: 255 if v > 24 else 0)
    if name == 'omni-watermark-red-10pct-transparent.png':
        alpha = im.getchannel('A')  # the whole watermark is faint by design
    left, top, right, bottom = alpha.getbbox()
    if name == 'omni-horizontal-logo-transparent.png':
        # This export has clipped fragments (a strip of dashes and a small corner)
        # below the artwork. Keep only the rows down to the lowest large shape.
        bottom = main_artwork_bottom(alpha)
        im = im.copy()
        im.paste((0, 0, 0, 0), (0, bottom, im.width, im.height))  # clear the fragments
        alpha.paste(0, (0, bottom, im.width, im.height))
        left, top, right, bottom = alpha.getbbox()
    margin = round(0.02 * max(right - left, bottom - top))
    box = (max(0, left - margin), max(0, top - margin), min(im.width, right + margin), min(im.height, bottom + margin))
    return im.crop(box)


def resize(im: Image.Image, width: int) -> Image.Image:
    height = round(im.height * width / im.width)
    return im.resize((width, height), Image.LANCZOS)


def report(path: str, im: Image.Image) -> None:
    print(f'{os.path.relpath(path, ROOT)}: {im.width}x{im.height} {os.path.getsize(path) / 1024:.0f} KB')


def main() -> None:
    # Empty the output folder without removing it (a synced folder can refuse removal).
    os.makedirs(WEB, exist_ok=True)
    for stale in os.listdir(WEB):
        stale_path = os.path.join(WEB, stale)
        if os.path.isfile(stale_path):
            os.chmod(stale_path, 0o666)
            os.remove(stale_path)

    for source, output, width in LOGOS:
        im = trim(Image.open(os.path.join(BRANDING, source)).convert('RGBA'), source)
        out = resize(im, width)
        path = os.path.join(WEB, output)
        out.save(path, 'WEBP', quality=88, alpha_quality=95, method=6)
        report(path, out)

    for source, output, width in PICTURES:
        out = resize(Image.open(os.path.join(BRANDING, source)).convert('RGB'), width)
        path = os.path.join(WEB, output)
        out.save(path, 'WEBP', quality=88, method=6)
        report(path, out)

    source, output, width = SQUARE_LOGO
    out = resize(Image.open(os.path.join(BRANDING, source)).convert('RGB'), width)
    path = os.path.join(WEB, output)
    out.save(path, 'PNG', optimize=True)
    report(path, out)

    source, output, (frame_w, frame_h) = SOCIAL
    cover = resize(Image.open(os.path.join(BRANDING, source)).convert('RGB'), frame_w)
    top = (frame_h - cover.height) // 2
    bottom = frame_h - cover.height - top
    frame = Image.new('RGB', (frame_w, frame_h))
    frame.paste(cover.crop((0, 0, frame_w, 1)).resize((frame_w, top)), (0, 0))
    frame.paste(cover, (0, top))
    frame.paste(cover.crop((0, cover.height - 1, frame_w, cover.height)).resize((frame_w, bottom)), (0, top + cover.height))
    path = os.path.join(WEB, output)
    frame.save(path, 'PNG', optimize=True)
    report(path, frame)

    with zipfile.ZipFile(os.path.join(BRANDING, 'omni-favicon-png-pack.zip')) as pack:
        for member, target in FAVICONS.items():
            data = pack.read(member)
            Image.open(io.BytesIO(data)).verify()
            with open(os.path.join(PUBLIC, target), 'wb') as fh:
                fh.write(data)
            print(f'public/{target}: from {member}')
        ico_path = os.path.join(PUBLIC, 'favicon.ico')
        Image.open(io.BytesIO(pack.read(ICO_SOURCE))).convert('RGBA').save(ico_path, format='ICO', sizes=ICO_SIZES)
        print(f'public/favicon.ico: {", ".join(f"{w}x{h}" for w, h in ICO_SIZES)} from {ICO_SOURCE}')


if __name__ == '__main__':
    main()
