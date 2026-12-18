import sys, json, os
sys.path.insert(0, 'E:/Claude/pylibs')
import numpy as np
from PIL import Image, ImageFilter
src, labf, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert('RGBA'); W, H = im.size
lab = Image.fromarray(np.load(labf).astype(np.uint8)).resize((W, H), Image.NEAREST)
L = np.array(lab); arr = np.array(im)
meta = {'w': W, 'h': H, 'pecas': []}
for k in range(1, L.max() + 1):
    m = (L == k)
    if m.sum() == 0: continue
    mi = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    mm = np.array(mi).astype(np.float32) / 255
    p = arr.copy(); p[..., 3] = (p[..., 3] * mm).astype(np.uint8)
    ys, xs = np.nonzero(p[..., 3] > 4); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    Image.fromarray(p[y0:y1, x0:x1]).save(f'{out}/p{k}.webp', quality=92)
    meta['pecas'].append({'f': f'p{k}.webp', 'x': int(x0), 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0)})
json.dump(meta, open(f'{out}/pecas.json', 'w'))
print(len(meta['pecas']), 'pecas')
