# /// script
# requires-python = "==3.12.*"
# dependencies = ["faster-whisper==1.2.1", "ctranslate2==4.9.5", "onnxruntime==1.32.0", "soundfile==0.14.0", "numpy==2.5.5", "scipy==1.18.1"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# Listens to takes and compares them with the script. For every take: was each line read right, where does each word start,
# where can the lines be cut apart, how does the voice sound. Writes TAKE.json next to each TAKE.wav.
import json, logging, os, re, sys, unicodedata
import ctranslate2, numpy as np, onnxruntime as ort, scipy.signal as ss, soundfile as sf
from faster_whisper import WhisperModel

ctranslate2.set_log_level(logging.ERROR); MODELS = os.environ['LAUNCH_MODELS']; S = json.load(open('data/script.json')) if os.path.exists('data/script.json') else {}; LINES = S.get('lines', [])
plain = lambda s: re.sub(r'[^a-z]', '', unicodedata.normalize('NFKD', s.lower())); NAME = {plain(w) for w in S.get('name', '').split()}
wm = WhisperModel(f'{MODELS}/whisper', device='cpu', compute_type='int8', cpu_threads=max(2, min(6, (os.cpu_count() or 4) // 2)))
DIGIT = [-1] + [i for i in range(wm.hf_tokenizer.get_vocab_size()) if re.search(r'[0-9%$£€&@]', wm.hf_tokenizer.decode([i]))]  # numbers come back as words, as in the script
judge = ort.InferenceSession(f'{MODELS}/dnsmos/sig_bak_ovr.onnx')

def hear(y):  # every letter that is heard, with its time
    segs, _ = wm.transcribe(y, word_timestamps=True, beam_size=5, language='en', suppress_tokens=DIGIT, condition_on_previous_text=False); W = [w for s in segs for w in s.words]; out = []
    for w in W: p = plain(w.word); d = (w.end - w.start) / max(1, len(p)); out += [(ch, w.start + d * i, w.start + d * (i + 1)) for i, ch in enumerate(p)]
    return out, ' '.join(w.word.strip() for w in W)
def pair(a, b):  # the best match of two strings of letters: for each letter of a its place in b, or -1
    n, m = len(a), len(b); D = np.zeros((n + 1, m + 1), np.int32); D[:, 0] = np.arange(n + 1); D[0] = np.arange(m + 1); bb = np.array([ord(c) for c in b], np.int32)
    for i in range(1, n + 1):
        row = np.minimum(D[i - 1, 1:] + 1, D[i - 1, :-1] + (bb != ord(a[i - 1])) * 2); prev = i
        for j in range(1, m + 1): prev = min(prev + 1, int(row[j - 1])); D[i, j] = prev
    o = [-1] * n; i, j = n, m
    while i and j:
        if a[i - 1] == b[j - 1] and D[i, j] == D[i - 1, j - 1]: o[i - 1] = j - 1; i -= 1; j -= 1
        elif D[i, j] == D[i - 1, j] + 1: i -= 1
        else: j -= 1
    return o
def align(words, H):  # for each word: letters recognised, start, end, and where its letters were found
    ok, a, b, at = [0] * len(words), [None] * len(words), [None] * len(words), [[] for _ in words]
    for (n, k), j in zip([(n, k) for n, w in enumerate(words) for k in range(len(w))], pair(''.join(words), ''.join(h[0] for h in H))):
        if j < 0: continue
        d = H[j][2] - H[j][1]; ok[n] += 1; at[n].append(j)
        if a[n] is None: a[n] = max(0, H[j][1] - k * d)  # the first letters may have been heard differently
        b[n] = H[j][2] + (len(words[n]) - 1 - k) * d
    return ok, a, b, at
def error(words, ok, heard):  # share of a line that was read differently; the product's name is left out, listeners rarely know it
    k = [n for n, w in enumerate(words) if w not in NAME]; size = sum(len(words[n]) for n in k); name = sum(len(w) for w in words) - size
    return 0 if not size else max(1 - sum(ok[n] for n in k) / size, (heard - size - name - 2) / (size + name))
def mos(y):  # Microsoft's DNSMOS: how clean and natural speech sounds, 1 to 5
    n = int(9.01 * 16000); y = np.tile(y, int(np.ceil(n / len(y))) + 1) if len(y) < n else y; r = [judge.run(None, {judge.get_inputs()[0].name: y[a: a + n][None].astype(np.float32)})[0][0][2] for a in range(0, len(y) - n + 1, 16000)]; return float(np.polyval([-0.06766283, 1.11546468, 0.04602535], np.mean(r)))
def pitch(y):  # the usual pitch of a stretch of speech, in Hz
    y = ss.resample_poly(y, 1, 2); w, f = 400, []
    for i in range(0, len(y) - w, 160):
        q = y[i: i + w] * np.hanning(w)
        if np.sqrt(np.mean(q ** 2)) < 0.01: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(q, 1024)) ** 2)[:w]; k = 23 + int(np.argmax(c[23:133]))
        if c[k] > 0.45 * c[0]: f.append(8000 / k)
    return float(np.median(f)) if len(f) > 8 else None

def study(f):
    x, sr = sf.read(f); x = x if x.ndim == 1 else x.mean(1); g = int(np.gcd(sr, 16000)); y = (ss.resample_poly(x, 16000 // g, sr // g) if sr != 16000 else x).astype(np.float32); T = len(x) / sr
    said = [[(w, plain(w)) for w in l.split() if plain(w)] for l in LINES]; W = [p for l in said for _, p in l]; H, text = hear(y); ok, a, b, at = align(W, H); rows, n = [], 0
    for l in said: rows.append(list(range(n, n + len(l)))); n += len(l)
    for n in range(len(W)):  # a word that was not heard at all lies between its neighbours
        if a[n] is None: lo = next((b[k] for k in range(n - 1, -1, -1) if b[k] is not None), 0); a[n], b[n] = lo, max(lo, next((a[k] for k in range(n + 1, len(W)) if a[k] is not None), T))
    h = int(0.005 * sr); e = np.sqrt(np.convolve(x ** 2, np.ones(2 * h) / (2 * h), 'same')[::h] + 1e-12); db = 20 * np.log10(e / np.percentile(e, 99)); hush = db < min(-20, max(-36, np.percentile(db, 4) + 7)); still = []; k = 0
    while k < len(hush):  # silences
        j = k
        while j < len(hush) and hush[j] == hush[k]: j += 1
        if hush[k] and (j - k) * 0.005 >= 0.07: still.append((k * 0.005, j * 0.005))
        k = j
    low = ss.sosfiltfilt(ss.butter(4, [110, 900], 'bandpass', fs=sr, output='sos'), x)
    def voiced(s, z): q = low[int(s * sr): int(z * sr)]; w = int(0.004 * sr); v = np.array([np.sqrt(np.mean(q[i: i + 2 * w] ** 2)) for i in range(0, max(1, len(q) - 2 * w), w)]); return s + int(np.argmax(v > v.max() * 0.09)) * 0.004  # skips a breath
    cuts, together = [(0, next((q for p, q in still if p < 0.02), 0))], []
    for i in range(1, len(LINES)):  # lines are cut apart in the longest silence between them, or else at the quietest moment
        p, q = b[rows[i - 1][-1]], a[rows[i][0]]; lo, hi = min(p, q) - 0.25, max(p, q) + 0.3; best = max(((min(z, hi) - max(s, lo), s, z) for s, z in still if z > lo and s < hi), default=None)
        if best and best[0] >= 0.07: cuts.append(best[1:])
        else: k = int(max(0, lo + 0.1) / 0.005); k += int(np.argmin(db[k: max(k + 1, int((hi - 0.1) / 0.005))])); cuts.append((k * 0.005, k * 0.005)); together.append(LINES[i])
    end = max(b[-1] + 0.1, next((p for p, q in still if q >= T - 0.02), T)); cuts.append((min(T, end), T)); out, wrong, pauses, tone = [], [], [], []
    for i, l in enumerate(LINES):
        R = rows[i]; words = [W[n] for n in R]; s, z = max(0, cuts[i][1] - 0.02), cuts[i + 1][0] + min(0.06, (cuts[i + 1][1] - cuts[i + 1][0]) / 2); hits = [j for n in R for j in at[n]]; bad = error(words, [ok[n] for n in R], hits[-1] - hits[0] + 1 if hits else 0); heard = ''
        if bad > 0.08:  # listen to this line once more, by itself
            H2, heard = hear(np.concatenate([np.zeros(4800), y[int(s * 16000): int(z * 16000)], np.zeros(8000)]).astype(np.float32)); o2, a2, b2, _ = align(words, H2); bad2 = error(words, o2, len(H2))
            if bad2 < bad:
                bad = bad2
                for n, p, q in zip(R, a2, b2):
                    if p is not None: a[n], b[n] = p + s - 0.3, q + s - 0.3
        if bad > 0.16: wrong.append(dict(line=l, heard=heard))
        on = max(s, voiced(s, min(z, s + 1.2)) - (0.07 if words[0][0] in 'fsth' else 0.02)); w = [[said[i][0][0], 0.0]]
        for k, n in enumerate(R[1:], 1):  # after a pause a word starts where the sound starts again
            comma = said[i][k - 1][0][-1] in ',.:;!?…–—'; gap = max(((q - p, q) for p, q in still if q - p >= 0.1 and p > a[n - 1] + 0.05 and q < b[n] + 0.02 and (p - (0.4 if comma else 0.06) <= a[n] <= q + 0.12)), default=None); w.append([said[i][k][0], round(float(min(max(gap[1] if gap else a[n], on + w[-1][1] + 0.06), z) - on), 3)])
        hole = max((q - p for p, q in still if p > on and q < z - 0.1), default=0)
        if hole > (1.1 if re.search(r'\.\.\.|…', l) else 0.8): pauses.append(l)
        if z - on > 0.7: tone.append(pitch(y[int(on * 16000): int(z * 16000)]))
        out.append(dict(say=l, take=[round(float(s), 3), round(float(z), 3)], on=round(float(on), 3), words=w))
    tone = np.array([t for t in tone if t]); drift = float(np.std(12 * np.log2(tone / np.median(tone)))) if len(tone) > 2 else 0; pace = len(W) / sum(o['take'][1] - o['on'] for o in out) * 60; m = mos(y); err = 1 - sum(ok) / sum(map(len, W))
    lo, hi = S.get('pitch') or (0, 1e4); mid = float(np.median(tone)) if len(tone) else lo; off = max(0, lo - mid, mid - hi)  # a deep man must not sound like a boy
    score = 100 - 120 * err - 25 * len(wrong) - 6 * len(together) - 8 * len(pauses) - 0.6 * max(0, abs(pace - 156) - 16) - 5 * max(0, drift - 1.5) + 18 * (m - 3.3) - min(30, 0.5 * off)
    json.dump(dict(score=round(float(score), 1), wrong=wrong, together=together, pauses=pauses, pace=round(float(pace)), quality=round(m, 2), pitch=round(float(np.median(tone))) if len(tone) else None, drift=round(drift, 1), seconds=round(T, 1), heard=text, lines=out), open(re.sub(r'\.wav$', '.json', f), 'w'), indent=1)
    print(f"  {os.path.basename(f)}: score {score:.0f}; {'every line read right' if not wrong else str(len(wrong)) + ' lines read wrong'}, {pace:.0f} words a minute, sound {m:.2f} of 5, pitch {np.median(tone) if len(tone) else 0:.0f} Hz" + (f', {len(together)} lines run together' if together else '') + (f', {len(pauses)} strange pauses' if pauses else ''), flush=True)
def finished(f, phrases):  # the finished film: can every line be understood through music and effects?
    x, _ = sf.read(f, dtype='float32'); bad = []; said = [[q for q in map(plain, p['say'].split()) if q] for p in phrases]; H, _ = hear(x); ok, _, _, _ = align([w for l in said for w in l], H); n = 0
    for p, w in zip(phrases, said):
        e = error(w, ok[n: n + len(w)], 0); n += len(w)
        for before, behind in ((0.12, 0.15), (0.6, 0.4), (0.3, 0.05)):  # a doubtful line is listened to again by itself
            if e <= 0.3: break
            H, text = hear(np.concatenate([np.zeros(3200), x[max(0, int((p['from'] - before) * 16000)): int((p['to'] + behind) * 16000)], np.zeros(8000)]).astype(np.float32)); e = min(e, error(w, align(w, H)[0], 0))
        if e > 0.3: bad.append(dict(at=p['from'], line=p['say'], heard=text))
    print(json.dumps(bad))
if sys.argv[1] == '--film': finished(sys.argv[2], json.load(open(sys.argv[3])))
else:
    for f in sys.argv[1:]: study(f)
