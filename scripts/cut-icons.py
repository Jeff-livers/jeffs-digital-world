# One-off helper (not part of the build): cuts Jeff's sheet of Home icons into one PNG per icon,
# with a thin margin of the real paper left around it, like cutting it out with scissors (Jeff's pick,
# 2026-12-17). It also writes an icon-<name>-clean.png cut right on the drawing; delete those.
# Needs numpy, scipy and Pillow.
# Usage: python3 scripts/cut-icons.py scan.jpg out-folder
import sys, os, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert('RGB')
A = np.asarray(im).astype(float)

# name: (box on the sheet, points inside holes that stay see-through)
ICONS = {
    'friends':              ((50, 0, 310, 290), []),
    'videos':               ((495, 20, 765, 235), []),
    'professional-website': ((805, 140, 1180, 515), [(1005, 205)]),
    'web-art':              ((10, 300, 265, 705), []),
    'paper':                ((370, 320, 785, 700), [(450, 590), (690, 590)]),
    'slackline':            ((460, 690, 970, 1100), []),
    'fishbowl':             ((0, 815, 295, 1150), []),
    'music':                ((40, 1210, 365, 1445), []),
    'writing':              ((500, 1115, 900, 1690), []),
}
MARGIN = 9  # px of paper left around the drawing in the "edge" version


def disk(r):
    y, x = np.ogrid[-r:r + 1, -r:r + 1]
    return x * x + y * y <= r * r


def soft(mask, sigma=1.0):
    return np.asarray(Image.fromarray((mask * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(sigma)))


def save(rgb, alpha, path):
    rgba = Image.fromarray(np.dstack([rgb, alpha]).astype('uint8'))
    rgba = rgba.crop(rgba.getbbox())
    rgba.save(path, optimize=True)
    return rgba.size


for name, ((x0, y0, x1, y1), holes) in ICONS.items():
    a = A[y0:y1, x0:x1]
    mx, mn = a.max(2), a.min(2)
    sat = (mx - mn) / np.maximum(mx, 1)
    ink = (mn < 205) | (sat > 0.12)
    lab, n = ndimage.label(ink)
    sizes = ndimage.sum(ink, lab, range(1, n + 1))
    ink = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= 25])  # drop specks of dust
    ink = ndimage.binary_closing(ink, disk(2))
    filled = ndimage.binary_fill_holes(ink)
    # Holes that should stay open (scissor rings, briefcase handle).
    punch = np.zeros_like(ink)
    holelab, _ = ndimage.label(filled & ~ink)
    for hx, hy in holes:
        v = holelab[hy - y0, hx - x0]
        if v: punch |= holelab == v

    clean = filled & ~punch
    # Join the pieces into one cut-out, except the cursor's sparkle lines, which get their own edge.
    edge = ndimage.binary_closing(np.pad(filled, 40), disk(3 if name == 'web-art' else 22))[40:-40, 40:-40]
    edge = ndimage.binary_dilation(edge, disk(MARGIN))
    edge = ndimage.binary_fill_holes(edge) & ~ndimage.binary_erosion(punch, disk(MARGIN))
    edge = soft(edge, 1.5) > 127  # smooth the scissor line a little

    rgb = a.copy()
    # Paper inside the drawing (bowl, scroll, the margin) reads as clean white paper.
    paper = mn > 225
    rgb[paper] = np.maximum(rgb[paper], 246)
    s1 = save(rgb, soft(clean, 0.8), f'{out}/icon-{name}-clean.png')
    s2 = save(rgb, soft(edge, 0.8), f'{out}/icon-{name}.png')
    print(name, s1, s2)
