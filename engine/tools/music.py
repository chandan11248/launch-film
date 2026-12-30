# /// script
# requires-python = "==3.12.*"
# dependencies = ["numpy==2.5.5", "scipy==1.18.1", "soundfile==0.14.0", "pyloudnorm==0.2.0"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# Finds in a piece of music what the film needs: tempo, the first bar with the full beat, a calm opening, the place where
# everything plays, the last chords, and the key. Prints it as JSON. Run by: npm run music -- add NAME FILE
import json, subprocess, sys
import numpy as np, scipy.signal as ss, pyloudnorm as pyln

stop = lambda what, do: (print(json.dumps({'stop': what, 'do': do})), sys.exit(0))
SR, HOP = 22050, 128
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], capture_output=True)
if raw.returncode or len(raw.stdout) < SR * 4: stop('this file cannot be read as music', 'use an MP3, WAV, M4A or OGG file that plays in a normal player')
x = np.frombuffer(raw.stdout, np.float32).astype(float); LONG = len(x) / SR
if LONG < 70: stop(f'the music is only {LONG:.0f} seconds long', 'use a track of at least 70 seconds, better two minutes or more')

# where notes and drums begin: the rise of the spectrum, 172 values a second
F, T, Z = ss.stft(x, SR, nperseg=1024, noverlap=1024 - HOP, boundary='zeros'); M = np.log1p(1000 * np.abs(Z) / np.abs(Z).max()); RATE = SR / HOP
rise = np.maximum(0, M[:, 2:] - M[:, :-2]).sum(0); rise = np.concatenate([[0, 0], rise])[: M.shape[1]]; rise = np.maximum(0, rise - ss.medfilt(rise, 87)); rise /= rise.std()
def comb(bpm):  # how well a steady beat of this tempo fits the whole track, for the best start; and that start in seconds
    p = 60 / bpm * RATE; n = int(len(rise) / p) - 1; at = np.arange(n) * p; o = np.arange(0, p, 1.0); v = np.array([np.interp(at + k, np.arange(len(rise)), rise).mean() for k in o]); return v.max(), o[v.argmax()] / RATE
ac = ss.correlate(rise - rise.mean(), rise - rise.mean(), 'full')[len(rise) - 1:]; lags = np.arange(len(ac)); bpms = np.arange(84, 168, 0.25); power = np.array([sum(np.interp(60 / b * RATE * k, lags, ac) for k in (1, 2, 4, 8)) for b in bpms])
best = bpms[power.argmax()]; fine = np.arange(best - 0.6, best + 0.6, 0.01); fit = np.array([comb(b)[0] for b in fine]); bpm = float(fine[fit.argmax()])
for whole in (round(bpm), round(bpm * 2) / 2): 
    if abs(whole - bpm) < 0.12 and comb(whole)[0] > 0.93 * fit.max(): bpm = float(whole); break
if bpm > 136: bpm /= 2  # counted twice as fast
if bpm < 92 or bpm > 136: stop(f'its tempo is about {bpm:.0f} beats a minute', 'the film is cut for 95 to 130 beats a minute; use another track')
strong, start = comb(bpm); beat = 60 / bpm
def off(a, b):  # how far the beat of one part is from the grid
    i, j = int(a * RATE), int(b * RATE); g = np.arange(np.ceil((a - start) / beat), (b - start) / beat - 1) * beat + start; o = np.arange(-0.06, 0.0601, 0.004); v = [np.interp((g + k) * RATE, np.arange(len(rise)), rise).mean() for k in o]; return o[int(np.argmax(v))], max(v)
drift = [q for q, s in (off(a, a + 16) for a in np.arange(8, LONG - 24, 16)) if s > 0.35 * strong]
if len(drift) < 3 or np.percentile(np.abs(np.array(drift) - np.median(drift)), 80) > 0.028: stop('its beat is not steady enough to cut a film on it', 'use music that was made on a computer, with a clear, steady beat')
start += float(np.median(drift)); start %= beat

# one row for each beat: loudness, bass, and which notes sound
n = int((LONG - start) / beat) - 1; edge = lambda i: int((start + i * beat) * SR); low = ss.sosfiltfilt(ss.butter(4, 130, 'low', fs=SR, output='sos'), x); rms = lambda y, i: np.sqrt(np.mean(y[edge(i): edge(i + 1)] ** 2) + 1e-12)
loud, bass = np.array([rms(x, i) for i in range(n)]), np.array([rms(low, i) for i in range(n)])
F2, T2, Z2 = ss.stft(x, SR, nperseg=8192, noverlap=8192 - 2048); use = (F2 > 55) & (F2 < 2000); pc = np.round(12 * np.log2(F2[use] / 440) + 69).astype(int) % 12; P = np.abs(Z2[use]); chroma = np.array([P[pc == k].sum(0) for k in range(12)]); bt = np.clip(((start + (np.arange(n) + 0.5) * beat) * SR / 2048).astype(int), 0, chroma.shape[1] - 1); C = chroma[:, bt]; C = C / (np.linalg.norm(C, axis=0) + 1e-9)
turn = np.array([0] + [1 - float(C[:, i - 1] @ C[:, i]) for i in range(1, n)]);  # chords change on beat one
step = np.array([abs(np.log(loud[i: i + 4].mean() / loud[max(0, i - 4): i].mean())) + abs(np.log(bass[i: i + 4].mean() / bass[max(0, i - 4): i].mean())) * 0.5 if 4 <= i < n - 4 else 0 for i in range(n)])
one = max(range(4), key=lambda k: turn[k::4].mean() / (turn.mean() + 1e-9) + step[k::4].mean() / (step.mean() + 1e-9) + np.sort(step[k::4])[-4:].mean() / (np.sort(step)[-8:].mean() + 1e-9))
bars = np.arange(one, n - 4, 4); L = np.array([np.sqrt((loud[b: b + 4] ** 2).mean()) for b in bars]); B = np.array([np.sqrt((bass[b: b + 4] ** 2).mean()) for b in bars]); on = B > 0.5 * np.percentile(B, 80)
k = x
for f in pyln.Meter(SR)._filters.values(): k = f.apply_filter(k)
sofar = np.concatenate([[0], np.cumsum(k ** 2)]); sec = lambda b: start + b * beat
def lufs(a, z): i, j = int(max(0, a) * SR), min(len(x), int(z * SR)); return -0.691 + 10 * np.log10((sofar[j] - sofar[i]) / max(1, j - i) + 1e-9)  # level with the ear's weighting
need, rest = 14, 13  # bars the beat has to last, bars the rich part lasts
go = next((i for i in range(2, len(bars) - need) if on[i: i + need].mean() > 0.9 and on[i] and L[i] > 0.6 * np.percentile(L, 70)), None)
if go is None: stop('there is no long part with a steady beat', 'use a track with a clear beat that plays for at least 30 seconds')
full = max(range(go, len(bars) - rest), key=lambda i: L[i: i + rest].min() * 0.5 + L[i: i + rest].mean() + (0.02 * L.mean() if (i - go) % 4 == 0 else 0))
CALM = 16.5  # the hook is this long at most. Quiet and without much bass is calm; the way the piece begins is best; a fade-out is not calm, it is an end
def calm(t): v = [lufs(t + k * CALM / 3, t + (k + 1) * CALM / 3) for k in range(3)]; return lufs(t, t + CALM) - A + 26 * np.mean(np.interp(np.arange(t, t + CALM, beat), sec(np.arange(n)), bass)) / np.percentile(bass, 80) + max(0, v[0] - v[2] - 3) * 3 + max(0, A - 22 - min(v)) * 3 - (8 if t < 1 else 0)
A = lufs(sec(bars[full]), sec(bars[full]) + 24); starts = [0.0] + [sec(b) for b in range(n) if sec(b) < LONG - CALM - 25]; open_ = float(min(starts, key=calm))
quiet = [b for b in bars if open_ - 0.1 <= sec(b) <= open_ + CALM - 8.2] or [bars[int(np.argmin(np.abs(sec(bars) - open_)))]]; close = max(quiet, key=lambda b: turn[b] + 0.4 * step[b])
gain = lambda a, z, under: round(float(np.clip(A - under - lufs(a, z), -9, 9)), 1)
major, minor = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88]), np.array([6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17]); all_ = chroma.sum(1); key = max(((np.corrcoef(all_, np.roll(m, k))[0, 1], k, name) for k in range(12) for m, name in ((major, 'major'), (minor, 'minor'))))
root = 440 * 2 ** ((key[1] - 9) / 12); 
while root > 58.3: root /= 2
print(json.dumps({'bpm': round(bpm, 2), 'bar': round(float(sec(bars[go])), 3), 'root': round(float(root), 2), 'open': round(open_, 3), 'openGain': gain(open_ + 0.35, open_ + 15, 3.4), 'full': int(bars[full] - bars[go]), 'close': int(close - bars[go]), 'closeGain': gain(sec(close), sec(close) + 7, 1.7), 'key': f"{'C C# D Eb E F F# G Ab A Bb B'.split()[key[1]]} {key[2]}", 'seconds': round(LONG, 1), 'levels': [round(A, 1), round(lufs(open_ + 0.35, open_ + 15), 1), round(lufs(sec(close), sec(close) + 7), 1)]}))
