"""Cut the product out of each photo and put it on a white background with a soft shadow.

Usage (needs the rembg environment, see below):
    C:/Users/PC/AppData/Local/rembg-venv/Scripts/python.exe scripts/white-bg.py public/produits/isolants/isolant-teflon-non-adhesive

Photos that are already on white (all four corners white) are not cut out again, only framed:
rembg is then not needed at all.

For each photo in the folder that is not already a numbered result (1.jpg, 2.jpg...):
  - the original is moved to photos-originales/<same path>/ (outside public/, so it is not served),
  - the cut-out is saved as the next number: 1.jpg, 2.jpg... (4:3, white, product centred).
Add --flat for photos taken from above (part lying on a table): shadow follows the outline instead of
an oval under the base, which made those look like they were floating.
Transparent PNGs (already cut out by hand or another tool) are only framed, using their own outline.
Hard case (2026-12-09, thermocouples on a dark bench): the AI also keeps loose cables lying on the
bench; those were erased by hand before framing. Shooting on a white sheet avoids this.
A preview of the cut-out mask is not kept: check the results by eye.

rembg environment (installed 2026-12-09, Python 3.12):
    py -3.12 -m venv C:/Users/PC/AppData/Local/rembg-venv
    C:/Users/PC/AppData/Local/rembg-venv/Scripts/python.exe -m pip install --only-binary=:all: "rembg[cpu]" pillow
"""

import re
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
EXTS = {'.jpg', '.jpeg', '.png', '.webp'}
FILL = 0.78  # share of the canvas the product takes (largest side)
# BiRefNet handles thin cables, springs and coils far better than isnet (tested 2026-12-09).
MODEL = 'birefnet-general-lite'
MIN_W, MAX_W = 1200, 2400  # output width: never smaller than this, never upscaled more than needed


def on_white(img: Image.Image) -> bool:
    w, h = img.size
    return all(min(img.getpixel(p)) >= 245 for p in [(2, 2), (w - 3, 2), (2, h - 3), (w - 3, h - 3)])


def white_mask(img: Image.Image) -> Image.Image:
    # Product = whatever is clearly darker than the white background.
    diff = ImageChops.difference(img, Image.new('RGB', img.size, 'white')).convert('L')
    return diff.point(lambda d: 255 if d > 12 else 0).filter(ImageFilter.MaxFilter(5))


FLAT = '--flat' in sys.argv


def drop_specks(alpha: Image.Image) -> Image.Image:
    """Remove small pieces lying apart from the product (dirt or bits of the bench kept by the AI)."""
    import numpy as np
    from scipy import ndimage as ndi

    a = np.asarray(alpha).copy()
    lab, n = ndi.label(ndi.binary_dilation(a > 60, iterations=3))
    if n < 2:
        return alpha
    sizes = ndi.sum(a > 60, lab, range(1, n + 1))
    a[np.isin(lab, np.flatnonzero(sizes < sizes.max() * 0.01) + 1)] = 0
    return Image.fromarray(a)


def white_bg(img: Image.Image, session) -> Image.Image:
    if session == 'alpha':
        cut = img
    elif session is None:
        cut = img.convert('RGBA')
        cut.putalpha(white_mask(img))
    else:
        from rembg import remove
        cut = remove(img, session=session, post_process_mask=True)
        cut.putalpha(drop_specks(cut.getchannel('A')))
    # Frame on the solid product only: faint or hair-thin leftovers (a bench edge the AI half kept)
    # are invisible on white but used to push the product off-centre and shrink it.
    a = cut.getchannel('A')
    cut.putalpha(a.point(lambda v: 0 if v < 60 else v))
    solid = a.point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.MinFilter(7))
    box = solid.getbbox()
    if not box:
        raise ValueError('no product found')
    m = 6
    box = (max(0, box[0] - m), max(0, box[1] - m), min(a.width, box[2] + m), min(a.height, box[3] + m))
    cut = cut.crop(box)
    pw, ph = cut.size

    # 4:3 canvas sized so the product fills FILL of it.
    w = max(pw / FILL, ph / FILL * 4 / 3)
    scale = 1.0
    if w < MIN_W:
        scale = MIN_W / w
    elif w > MAX_W:
        scale = MAX_W / w
    if scale != 1.0:
        cut = cut.resize((round(pw * scale), round(ph * scale)), Image.LANCZOS)
        pw, ph = cut.size
        w = max(pw / FILL, ph / FILL * 4 / 3)
    W, H = round(w), round(w * 3 / 4)
    canvas = Image.new('RGB', (W, H), 'white')
    x, y = (W - pw) // 2, (H - ph) // 2

    alpha = cut.getchannel('A')
    if FLAT:
        # Photo taken from above (part lying on a table): soft shadow of the whole outline, slightly below.
        shadow = Image.new('L', (W, H), 0)
        shadow.paste(alpha.point(lambda v: v * 0.22), (x, y + max(4, H // 120)))
        shadow = shadow.filter(ImageFilter.GaussianBlur(max(6, H // 90)))
        canvas.paste(Image.new('RGB', (W, H), (60, 60, 60)), (0, 0), shadow)
        canvas.paste(cut, (x, y), alpha)
        return canvas

    # Soft contact shadow: a light blurred oval under the product's base (its lowest 6 %).
    base = alpha.crop((0, round(ph * 0.94), pw, ph)).getbbox()
    bx0, bx1 = (base[0], base[2]) if base else (0, pw)
    bw = max(bx1 - bx0, pw // 4)
    cx = x + (bx0 + bx1) / 2
    eh = max(10, bw // 10)
    shadow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(shadow).ellipse((cx - bw * 0.55, y + ph - eh * 0.6, cx + bw * 0.55, y + ph + eh * 0.6), fill=70)
    shadow = shadow.filter(ImageFilter.GaussianBlur(max(6, eh // 1.5)))
    canvas.paste(Image.new('RGB', (W, H), (90, 90, 90)), (0, 0), shadow)

    canvas.paste(cut, (x, y), alpha)
    return canvas


def main(folder: str) -> None:
    src = (ROOT / folder).resolve() if not Path(folder).is_absolute() else Path(folder)
    rel = src.relative_to(ROOT / 'public')
    keep = ROOT / 'photos-originales' / rel
    done = re.compile(r'^\d+\.jpg$', re.I)
    todo = sorted(p for p in src.iterdir() if p.is_file() and p.suffix.lower() in EXTS and not done.match(p.name))
    skipped = [p.name for p in src.iterdir() if p.is_file() and p.suffix.lower() in {'.heic', '.heif'}]
    if skipped:
        print('HEIC not supported, export as JPG first:', ', '.join(skipped))
    if not todo:
        print('Nothing to process in', src)
        return
    n = max([int(p.stem) for p in src.iterdir() if done.match(p.name)] + [0])
    sessions = {}
    keep.mkdir(parents=True, exist_ok=True)
    for p in todo:
        try:
            raw = ImageOps.exif_transpose(Image.open(p))
            img = raw.convert('RGB')
            if raw.mode == 'RGBA' and raw.getchannel('A').getextrema()[0] < 255:
                session = 'alpha'  # already cut out (transparent PNG): use its own outline
            elif on_white(img):
                session = None
            else:
                if 'rembg' not in sessions:
                    from rembg import new_session
                    sessions['rembg'] = new_session(MODEL)
                session = sessions['rembg']
            out = white_bg(raw.convert('RGBA') if session == 'alpha' else img, session)
        except Exception as e:  # keep going with the others
            print(f'FAILED {p.name}: {e}')
            continue
        n += 1
        out.save(src / f'{n}.jpg', quality=90, optimize=True)
        shutil.move(str(p), keep / p.name)
        how = 'cut out' if session not in (None, 'alpha') else 'framed only'
        print(f'{p.name} -> {n}.jpg, {how} ({out.width}x{out.height}, original {img.width}x{img.height})')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1:
        sys.exit(__doc__)
    main(args[0])
