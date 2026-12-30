# /// script
# requires-python = "==3.12.*"
# dependencies = ["numpy==2.5.5"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The measurements behind `npm run verify`: looks at every frame of the finished film. Prints JSON.  verify.py FILM FRAMES WORDS.json
import json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np

F, W, H, B = sys.argv[1], 480, 270, 40
def read(vf, first=None, count=None, size=(W, H)):  # frames as grey pictures, one after the other
    a = ['ffmpeg', '-v', 'error', '-threads', '2'] + (['-ss', f'{max(0, (first + 0.25) / 60 - 1 / 120):.5f}'] if first else []) + ['-i', F] + (['-frames:v', str(count)] if count else []) + (['-vf', vf] if vf else []) + ['-pix_fmt', 'gray', '-f', 'rawvideo', '-']; p = subprocess.Popen(a, stdout=subprocess.PIPE); n = size[0] * size[1]
    while len(b := p.stdout.read(n)) == n: yield np.frombuffer(b, np.uint8).reshape(size[1], size[0]).astype(np.int16)
    p.wait()
def whole(_):  # empty pictures, how much changes from frame to frame
    flat, core, d, prev, i = [], [], [], None, 0
    for x in read(f'scale={W}:{H}'):
        if x.std() < 1.2: flat.append([i, round(float(x.mean()), 1)])
        c = x[H // 3: H * 2 // 3, W // 3: W * 2 // 3]
        if c.std() < 1.5: core.append([i, round(float(c.mean()), 1)])  # one colour in the middle
        if prev is not None: d.append(float(np.abs(x - prev).mean()))
        prev = x; i += 1
    return dict(frames=i, flat=flat, core=core, change=d)
def flicker(ab):  # words that jump to and fro on every other frame: two browser tabs drawing the same thing differently
    words = json.load(open(sys.argv[3])); a, z = ab; prev = prev2 = None; run = np.zeros((1080 // B, 1920 // B), int); out = []; m = lambda q: np.abs(q).reshape(1080 // B, B, 1920 // B, B).mean((1, 3))
    for n, x in zip(range(a, z + 1), read(None, a, z - a + 1, (1920, 1080))):
        if prev2 is not None:
            d1, d2 = m(x - prev), m(x - prev2); run = np.where((d1 > 0.5) & (d2 < 0.35 * d1), run + 1, 0)
            at = np.zeros(run.shape, bool)
            for w in words:
                if w['from'] * 60 <= n <= w['to'] * 60: x0, y0, x1, y1 = w['box']; at[int(y0) // B: int(y1) // B + 1, int(x0) // B: int(x1) // B + 1] = True
            if ((run >= 5) & at).any(): out.append(n)
        prev2, prev = prev, x
    return out
def card(n):  # the closing picture: is every row centred?
    x = next(read(None, n, 1, (1920, 1080))); ink = np.abs(x - np.median(x)) > 25; rows = ink.any(1); e = np.flatnonzero(np.diff(np.r_[0, rows, 0])); out = []
    for y0, y1 in zip(e[::2], e[1::2]):
        if y1 - y0 > 6: c = np.flatnonzero(ink[y0:y1].any(0)); out.append([int(y0), int(y1), round((int(c[0]) - (1919 - int(c[-1]))) / 2, 1)])
    return out
if __name__ == '__main__':
    n = int(sys.argv[2]); k = max(2, min(6, (os.cpu_count() or 4) // 2)); e = np.linspace(0, n, k + 1).astype(int); parts = [(max(0, int(e[i]) - 6), int(e[i + 1]) - 1) for i in range(k)]
    with ProcessPoolExecutor(k + 2) as ex: w, c, f = ex.submit(whole, 0), ex.submit(card, n - 12), list(ex.map(flicker, parts)); print(json.dumps(dict(**w.result(), card=c.result(), flicker=sorted({i for p in f for i in p}))))
