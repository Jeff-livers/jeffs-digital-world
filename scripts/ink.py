# One-off helper (not part of the build). Needs Python with numpy, scipy and Pillow.
# Usage: python3 scripts/ink.py scan.jpg out.webp|out.png HEXCOLOR STRENGTH crop|no
# Used for: public/stars-light.webp (E9E6F5 1 no), public/stars-faint.webp (000000 0.13 no),
# src/assets/poke-around.png (E9E6F5 1 crop). The star tiles were then trimmed to 1896px tall so they repeat evenly.
import sys, numpy as np
from PIL import Image
from scipy import ndimage
src, out, color, strength, crop = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), sys.argv[5] == 'crop'
g = np.asarray(Image.open(src).convert('L')).astype(float)
ink = np.clip((200 - g) / 120, 0, 1)                  # paper -> 0, solid ink -> 1
lab, n = ndimage.label(ink > 0.3)
sizes = ndimage.sum(ink > 0.3, lab, range(1, n + 1))
keep = np.isin(lab, np.nonzero(sizes >= 25)[0] + 1)  # drop dust specks
keep = ndimage.binary_dilation(keep, iterations=2)
a = (ink * keep * strength * 255).astype('uint8')
rgb = tuple(int(color[i:i + 2], 16) for i in (0, 2, 4))
im = Image.new('RGBA', (g.shape[1], g.shape[0]), rgb + (0,)); im.putalpha(Image.fromarray(a))
if crop: im = im.crop(Image.fromarray(a).getbbox())
im.save(out, quality=90, method=6) if out.endswith('.webp') else im.save(out, optimize=True)
print(out, im.size)
