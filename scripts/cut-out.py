# One-off helper (not part of the build): cuts a scan out of its white background.
# Needs Python with numpy, scipy and Pillow. Usage: python3 scripts/cut-out.py scan.jpg src/assets/out.png
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(float)
mx, mn = a.max(2), a.min(2)
sat = (mx - mn) / np.maximum(mx, 1)
mask = (sat > 0.25) & (mx > 60)
lab, n = ndimage.label(mask)
sizes = ndimage.sum(mask, lab, range(1, n + 1))
mask = lab == (np.argmax(sizes) + 1)
mask = ndimage.binary_fill_holes(mask)
mask = ndimage.binary_opening(mask, iterations=2)
alpha = Image.fromarray((mask * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
rgba = im.convert('RGBA'); rgba.putalpha(alpha)
rgba = rgba.crop(rgba.getbbox())
print(rgba.size)
rgba.save(out, optimize=True)
