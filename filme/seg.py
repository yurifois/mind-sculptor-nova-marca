import sys, json
sys.path.insert(0, 'E:/Claude/pylibs')
import numpy as np
from PIL import Image, ImageFilter
from collections import deque
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGBA')
S = 2
sm = im.resize((im.width // S, im.height // S), Image.LANCZOS)
a = np.array(sm).astype(np.float32)
A = a[..., 3] > 140
lum = (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11)
L = Image.fromarray(lum.astype(np.uint8))
blur = np.array(L.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)
hp = lum - blur
T = float(sys.argv[3]) if len(sys.argv) > 3 else -14
seam = hp < T
reg = A & ~seam
regI = Image.fromarray((reg * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5))
reg = np.array(regI) > 0
h, w = reg.shape
lab = np.zeros((h, w), np.int32); n = 0; sizes = {}
for y in range(h):
    row = reg[y]
    for x in np.nonzero(row & (lab[y] == 0))[0]:
        if lab[y, x]: continue
        n += 1; q = deque([(y, x)]); lab[y, x] = n; c = 0
        while q:
            cy, cx = q.popleft(); c += 1
            for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
                yy, xx = cy+dy, cx+dx
                if 0 <= yy < h and 0 <= xx < w and reg[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = n; q.append((yy, xx))
        sizes[n] = c
tot = A.sum()
keep = [k for k, c in sizes.items() if c > tot * .012]
print('componentes', n, 'grandes', len(keep), sorted([round(sizes[k] / tot * 100, 1) for k in keep], reverse=True))
lab2 = np.zeros_like(lab)
for i, k in enumerate(keep): lab2[lab == k] = i + 1
# crescer os rótulos até cobrir todo o logo (preenche as juntas)
for it in range(40):
    miss = A & (lab2 == 0)
    if not miss.any(): break
    img = Image.fromarray(lab2.astype(np.uint8))
    mx = np.array(img.filter(ImageFilter.MaxFilter(3))).astype(np.int32)
    lab2 = np.where(miss, mx, lab2)
lab2[~A] = 0
np.save(out + '/labels.npy', lab2)
rng = np.random.default_rng(3); pal = rng.integers(60, 255, (len(keep) + 1, 3)); pal[0] = 20
Image.fromarray(pal[lab2].astype(np.uint8)).save(out + '/labels.png')
Image.fromarray((seam * 255).astype(np.uint8)).save(out + '/seam.png')
print('pecas', len(keep))
