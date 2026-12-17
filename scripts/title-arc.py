# One-off helper (not part of the build): sets the title scan's letters along the Earth's top edge.
# Needs Python with numpy, scipy and Pillow.
# Usage: python3 scripts/title-arc.py src/assets/jeffs-digital-world-title.png src/assets/earth.png src/assets/title-arc.png 130 25
# (130 = degrees of arc the title covers, 25 = gap above the Earth, in Earth pixels). It prints where the Earth sits,
# for the numbers in src/pages/index.astro. Also writes a -check.jpg preview next to the output; delete it after.
# Cut the title scan into letters and set them along an arc over the Earth.
import sys, math, json, numpy as np
from PIL import Image
from scipy import ndimage
title_p, earth_p, out_p, span_deg, gap = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
T = Image.open(title_p).convert('RGBA'); A = np.asarray(T)[:, :, 3] > 60
lab, n = ndimage.label(A)
pieces = [(sl, i + 1) for i, sl in enumerate(ndimage.find_objects(lab)) if (lab[sl] == i + 1).sum() > 30]
# Group pieces whose x ranges overlap (i + its dot, s + apostrophe, ff), per line.
glyphs = []
area = lambda k: int((lab == k).sum())
big = [(sl, k) for sl, k in pieces if area(k) >= 6000]
small = [(sl, k) for sl, k in pieces if area(k) < 6000 and (sl[0].stop - sl[0].start) < 100]
rest = [(sl, k) for sl, k in pieces if (sl, k) not in big and (sl, k) not in small]
for sl, k in big + rest:
    glyphs.append(dict(line=1 if sl[0].start > 480 else 0, x0=sl[1].start, x1=sl[1].stop, y0=sl[0].start, y1=sl[0].stop, ids=[k]))
for sl, k in small:   # i-dots and the apostrophe join the letter they sit over
    x0, x1 = sl[1].start, sl[1].stop
    g = max((g for g in glyphs if g['line'] == (1 if sl[0].start > 480 else 0)), key=lambda g: min(x1, g['x1']) - max(x0, g['x0']))
    g['x0'], g['x1'], g['y0'], g['y1'] = min(g['x0'], x0), max(g['x1'], x1), min(g['y0'], sl[0].start), max(g['y1'], sl[0].stop); g['ids'].append(k)
base = [403, 904]                       # baselines of the two lines
line1_end = max(g['x1'] for g in glyphs if g['line'] == 0)
line2_start = min(g['x0'] for g in glyphs if g['line'] == 1)
shift = line1_end + 150 - line2_start   # "World" follows "Digital" with a word gap
for g in glyphs: g['pos'] = (g['x0'] + g['x1']) / 2 + (shift if g['line'] else 0)
start = min(g['x0'] for g in glyphs if g['line'] == 0); end = max(g['x1'] for g in glyphs if g['line'] == 1) + shift
mid = (start + end) / 2; L = end - start

E = Image.open(earth_p); ew, eh = E.size
rx, ry = ew / 2 + gap, eh / 2 + gap
phis = np.linspace(-math.pi / 2, math.pi / 2, 20001)
px, py = rx * np.sin(phis), -ry * np.cos(phis)
seg = np.hypot(np.diff(px), np.diff(py)); s_len = np.concatenate([[0], np.cumsum(seg)])
s0 = np.interp(0, phis, s_len)
half = math.radians(span_deg / 2)
arc = np.interp(half, phis, s_len) - np.interp(-half, phis, s_len)
scale = arc / L
m = int(scale * 420 + gap)  # room for letters outside the Earth
W, H = ew + 2 * m, eh + m
cx, cy = m + ew / 2, m + eh / 2
canvas = Image.new('RGBA', (W, H), (0, 0, 0, 0))
for g in glyphs:
    crop = T.crop((g['x0'], g['y0'], g['x1'], g['y1']))
    mask = np.isin(lab[g['y0']:g['y1'], g['x0']:g['x1']], g['ids'])
    arr = np.asarray(crop).copy(); arr[:, :, 3] = arr[:, :, 3] * mask; crop = Image.fromarray(arr)
    w, h = crop.size; ax, ay = w / 2, base[g['line']] - g['y0']   # anchor: baseline middle
    crop = crop.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)
    ax, ay = ax * scale, ay * scale
    R = int(math.hypot(max(ax, crop.width - ax), max(ay, crop.height - ay))) + 2
    pad = Image.new('RGBA', (2 * R, 2 * R), (0, 0, 0, 0)); pad.paste(crop, (round(R - ax), round(R - ay)))
    phi = float(np.interp(s0 + (g['pos'] - mid) * scale, s_len, phis))
    deg = math.degrees(math.atan2(ry * math.sin(phi), rx * math.cos(phi)))
    pad = pad.rotate(-deg, resample=Image.BICUBIC)
    x, y = cx + rx * math.sin(phi), cy - ry * math.cos(phi)
    canvas.alpha_composite(pad, (round(x - R), round(y - R)))
bb = canvas.getbbox(); canvas = canvas.crop(bb)
canvas.save(out_p, optimize=True)
# Where the Earth sits inside the title picture, as fractions (for the CSS).
print(json.dumps(dict(glyphs=len(glyphs), size=canvas.size, earth_left=(m - bb[0]) / canvas.width, earth_top=(m - bb[1]) / canvas.height, earth_width=ew / canvas.width, earth_height=eh / canvas.height)))
check = Image.new('RGBA', canvas.size, (14, 10, 31, 255)); check.alpha_composite(E, (m - bb[0], m - bb[1])) if bb[3] >= m + eh else None
e2 = Image.new('RGBA', (canvas.width, max(canvas.height, m - bb[1] + eh)), (14, 10, 31, 255)); e2.alpha_composite(E, (m - bb[0], m - bb[1]))
from PIL import ImageOps
inv = ImageOps.invert(canvas.convert('RGB')).convert('RGBA'); inv.putalpha(canvas.getchannel('A')); e2.alpha_composite(inv, (0, 0))
e2.convert('RGB').resize((600, round(600 * e2.height / e2.width))).save(out_p.replace('.png', '-check.jpg'))
