# /// script
# requires-python = "==3.12.*"
# dependencies = ["numpy==2.5.5", "scipy==1.18.1", "soundfile==0.14.0", "pyloudnorm==0.2.0"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The film's sound: voice, music and effects, placed from data/cues.json (written by `npm run plan`) and mixed here.
# Writes public/audio/{voice,music,effects}.wav and the finished public/audio/mix.wav. Same input, same output.
# Run it with: npm run sound
import json, os, subprocess, sys
import numpy as np, scipy.signal as ss, soundfile as sf, pyloudnorm as pyln

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(HERE)
C = json.load(open('data/cues.json')); ONE, TWO, THREE, BEAT, T2, T3, CARD, END = (C[k] for k in ('one', 'two', 'three', 'BEAT', 'T2', 'T3', 'card', 'END'))
TRACK = C['track']; KEY = TRACK.get('root', 41.2) / 41.2  # every tuned sound is in the music's key
VOICE = json.load(open('data/voice.json')).get('file') if os.path.exists('data/voice.json') else None
SR = 48000; N = int(round(END * SR)); rng = np.random.default_rng(542)
db = lambda g: 10 ** (g / 20); lev = lambda x: 20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-9)
def heard(x):  # level with the ear's weighting (ITU-R BS.1770)
    for f in pyln.Meter(SR)._filters.values(): x = f.apply_filter(x)
    return lev(x)

# ---- tools -------------------------------------------------------------------------------------------------------
def filt(x, kind, f, order=2): return ss.sosfilt(ss.butter(order, f, kind, fs=SR, output='sos'), x, axis=0)
def eq(x, kind, f, g, q=0.8):  # peaking and shelving filters (RBJ)
    A, w = 10 ** (g / 40), 2 * np.pi * f / SR; al, c, r = np.sin(w) / (2 * q), np.cos(w), 2 * np.sqrt(A)
    if kind == 'bell': b, a = [1 + al * A, -2 * c, 1 - al * A], [1 + al / A, -2 * c, 1 - al / A]
    elif kind == 'high': b, a = [A * ((A + 1) + (A - 1) * c + r * al), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - r * al)], [(A + 1) - (A - 1) * c + r * al, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - r * al]
    else: b, a = [A * ((A + 1) - (A - 1) * c + r * al), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - r * al)], [(A + 1) + (A - 1) * c + r * al, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - r * al]
    return ss.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0)
HOP = 48  # gains move at 1 kHz
def follow(x, attack, release):  # level in dB, one value per millisecond
    m = np.square(x if x.ndim == 1 else x.max(1)); e = 10 * np.log10(m[: len(m) // HOP * HOP].reshape(-1, HOP).mean(1) + 1e-10); a, r = np.exp(-1 / attack), np.exp(-1 / release); o = np.empty_like(e); y = -100.0
    for i, v in enumerate(e): k = a if v > y else r; y = v + (y - v) * k; o[i] = y
    return o
def ride(g, n): return np.interp(np.arange(n), np.arange(len(g)) * HOP + HOP / 2, g)
def squeeze(e, thr, ratio, knee=6): over = e - thr; return -(1 - 1 / ratio) * np.where(over < -knee / 2, 0, np.where(over > knee / 2, over, (over + knee / 2) ** 2 / (2 * knee)))
def noise(n, ch=1): return rng.standard_normal((n, ch)) if ch > 1 else rng.standard_normal(n)
def edges(x, a=0.004, z=0.02): x = x.copy(); i, j = max(1, int(a * SR)), max(1, int(z * SR)); s = (slice(None),) + (None,) * (x.ndim - 1); x[:i] *= np.linspace(0, 1, i)[s][: len(x)]; x[-j:] *= (np.cos(np.linspace(0, np.pi, j)) * 0.5 + 0.5)[s][-len(x):]; return x
def room(rt, pre, lo, hi):  # a small synthetic space: decaying noise, highs die first
    n = int(rt * 1.25 * SR); t = np.arange(n)[:, None] / SR; x = noise(n, 2); low = filt(x, 'low', 700); y = low * 10 ** (-3 * t / rt) + (x - low) * 10 ** (-3 * t / (rt * 0.6)); y = filt(filt(y, 'high', lo), 'low', hi); y[: int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))[:, None]
    return np.vstack([np.zeros((int(pre * SR), 2)), y / np.sqrt((y ** 2).sum(0))])
def wet(x, ir): x = x if x.ndim == 2 else np.repeat(x[:, None], 2, 1); return np.stack([ss.oaconvolve(x[:, k], ir[:, k]) for k in (0, 1)], 1)
def air(length, f, width, amp):  # moving air: noise in a band whose pitch and level follow curves (0..1 -> Hz, gain)
    n = int(length * SR); F, _, Z = ss.stft(noise(n), SR, nperseg=2048, noverlap=1536); u = np.linspace(0, 1, Z.shape[1]); lf = np.log2(np.maximum(F, 20))[:, None]
    Z = Z * np.exp(-0.5 * ((lf - np.log2(f(u))) / width) ** 2) * amp(u); y = ss.istft(Z, SR, nperseg=2048, noverlap=1536)[1][:n]; return edges(y / (np.abs(y).max() + 1e-9), 0.01, 0.03)
hump = lambda at, a=2.0, z=2.0: (lambda u: np.where(u < at, (u / at) ** a, np.maximum(0, (1 - u) / (1 - at)) ** z))
glide = lambda *p: (lambda u: np.exp(np.interp(u, np.linspace(0, 1, len(p)), np.log(p))))
def sub(f0, f1, length, drop=0.06): t = np.arange(int(length * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t / drop); return edges(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (length / 4.2)), 0.003, 0.05)
def mallet(f, length=1.6, soft=1.0): t = np.arange(int(length * SR)) / SR; f = f * KEY; return edges(sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in ((1, 1, 0.42), (2.003, 0.16 * soft, 0.3), (3.93, 0.13 * soft, 0.09), (9.1, 0.03 * soft, 0.03))), 0.0025, 0.1)

# Stand-ins for effects that could not be fetched, so a film never stops for a missing file.
ping = lambda f, d, l=0.3: np.sin(2 * np.pi * f * np.arange(int(l * SR)) / SR) * np.exp(-np.arange(int(l * SR)) / SR / d)
def hiss(lo, hi, l, d=None, shape=None): n = int(l * SR); y = filt(noise(n), 'band', [lo, hi]); return y * (np.exp(-np.arange(n) / SR / d) if d else shape(np.linspace(0, 1, n))) * 0.6
STAND = {
    'mixkit-1125': lambda: ping(190, 0.012) * 0.5 + hiss(1800, 6500, 0.3, 0.007), 'mixkit-2542': lambda: ping(140, 0.02) * 0.7 + hiss(900, 3600, 0.3, 0.012), 'mixkit-2533': lambda: ping(95, 0.045) + hiss(500, 2600, 0.3, 0.02) * 0.6,
    'mixkit-1530': lambda: hiss(320, 6000, 0.6, shape=hump(0.3, 1.4, 1.8)), 'mixkit-2070': lambda: ping(58, 0.14, 0.9) + hiss(60, 520, 0.9, 0.08), 'mixkit-2182': lambda: ping(410, 0.03) + ping(980, 0.018) * 0.5 + ping(1730, 0.01) * 0.3 + hiss(900, 5000, 0.3, 0.005),
    'mixkit-2384': lambda: hiss(1500, 9000, 0.34, shape=hump(0.25, 1.2, 1.6)), 'mixkit-2857': lambda: ping(92, 0.06) + ping(610, 0.02) * 0.4 + hiss(300, 3200, 0.3, 0.04), 'mixkit-2997': lambda: np.pad(hiss(1500, 7000, 0.3, 0.004), (0, 0)) + np.pad(hiss(1800, 8000, 0.3, 0.003), (int(0.085 * SR), 0))[: int(0.3 * SR)] * 0.7,
    'kenney-interface-click_001': lambda: ping(1250, 0.007, 0.1) * 0.5 + hiss(2000, 9000, 0.1, 0.004), 'kenney-interface-tick_001': lambda: ping(2100, 0.006, 0.06) + hiss(3000, 9000, 0.06, 0.003) * 0.4, 'kenney-interface-tick_002': lambda: ping(2600, 0.005, 0.05) + hiss(3000, 9000, 0.05, 0.003) * 0.4,
    'kenney-rpg-bookflip2': lambda: hiss(800, 9000, 0.42, shape=lambda u: hump(0.1)(u) + 0.7 * hump(0.45, 6, 3)(u) + 0.6 * hump(0.75, 9, 3)(u)), 'kenney-rpg-bookflip3': lambda: hiss(1200, 11000, 0.24, shape=lambda u: hump(0.12)(u) + 0.6 * hump(0.55, 6, 3)(u)), 'kenney-rpg-bookopen': lambda: hiss(500, 6000, 0.16, shape=hump(0.4)), 'kenney-rpg-cloth1': lambda: hiss(180, 2500, 0.55, shape=hump(0.22, 1.5, 2.2)),
}
BANK, FAKE = {}, []
def snd(name):  # a recorded sound, mono, cut to start at its onset
    if name not in BANK:
        f = next((p for p in (f'public/sfx/{name}.wav', f'public/sfx/{name}.ogg') if os.path.exists(p)), None)
        if f: x, r = sf.read(f)
        else: x, r = STAND[name](), SR; FAKE.append(name)
        x = x if x.ndim == 1 else x.mean(1); x = x if r == SR else ss.resample_poly(x, SR // np.gcd(SR, r), r // np.gcd(SR, r)); i = int(np.argmax(np.abs(x) > 0.12 * np.abs(x).max())); x = x[max(0, i - int(0.002 * SR)):]; e = np.where(np.abs(x) > 0.002 * np.abs(x).max())[0][-1]; BANK[name] = x[: e + 1] / np.abs(x).max()
    return BANK[name]
def pitch(x, r): return ss.resample(x, max(8, int(len(x) / r)))
def cut(x, a, z, fade=0.006): y = x[int(a * SR): int(z * SR)]; return edges(y, 0.0015, fade)

class Bus:
    def __init__(s): s.dry = np.zeros((N + SR * 6, 2)); s.send = np.zeros((N + SR * 6, 2))
    def add(s, x, t, g=0.0, pan=0.0, send=-14.0):  # g and send in dB; pan -1..1
        i = int(round(t * SR)); x = x if i >= 0 else x[-i:]; i = min(max(0, i), len(s.dry)); p = (np.clip(pan, -1, 1) * 0.8 + 1) * np.pi / 4
        y = x[:, None] * np.array([np.cos(p), np.sin(p)]) * db(g) * np.sqrt(2) if x.ndim == 1 else x * db(g); y = y[: len(s.dry) - i]; s.dry[i: i + len(y)] += y; s.send[i: i + len(y)] += y * db(send)
    def out(s, ir): return (s.dry + wet(s.send, ir)[: len(s.dry)])[:N]

# ---- voice: each phrase levelled, then warmth, clarity, softer s, even level, and a trace of room ---------------------
def voice():
    o = np.zeros(N)
    if not VOICE: return np.zeros((N, 2))
    x, r = sf.read(VOICE); x = x if x.ndim == 1 else x.mean(1); g = int(np.gcd(SR, r)); x = ss.resample_poly(x, SR // g, r // g, window=('kaiser', 10)) if r != SR else x
    for p in C['voice']:
        y = edges(x[int(p['from'] * SR): int(p['to'] * SR)], 0.006, 0.045)
        if len(y) < SR * 0.08: continue
        y = filt(y, 'high', 72, 3); f = int(0.03 * SR); q = np.array([lev(y[i: i + f]) for i in range(0, len(y) - f, f)]); act = np.concatenate([y[i * f: (i + 1) * f] for i in np.where(q > q.max() - 20)[0]])
        i = int(round((p['t'] - (p['on'] - p['from'])) * SR)); y = (y * db(-22 - heard(act) + p['gain']))[max(0, -i):]; i = max(0, i); y = y[: max(0, N - i)]; o[i: i + len(y)] += y
    o = eq(eq(eq(eq(o, 'low', 130, -1.5), 'bell', 360, -2.6, 0.9), 'bell', 3200, 3.2, 0.7), 'high', 9000, 2.0)
    s = ss.sosfiltfilt(ss.butter(3, [4800, 10500], 'bandpass', fs=SR, output='sos'), o); g = np.minimum(0, -(follow(s, 1.5, 45) - np.maximum(follow(o, 6, 140) - 13.5, -48)) * 0.75); o = o + s * (db(np.maximum(g, -10))[np.minimum(np.arange(N) // HOP, len(g) - 1)] - 1)
    o = o * db(ride(squeeze(follow(o, 9, 110), -25, 2.6), N)); o = o * db(ride(squeeze(follow(o, 1.5, 60), -15, 4), N)); o = limit(np.repeat(o[:, None], 2, 1), 20 * np.log10(np.sqrt(np.mean(o[np.abs(o) > 1e-3] ** 2))) + 11.5)[0][:, 0]
    w = wet(filt(o, 'high', 220), room(0.42, 0.012, 260, 6500))[:N]; return np.repeat(o[:, None], 2, 1) + w * db(-21)

# ---- music: one track, cut on its own beats. `bar`: its first full bar; `open`: chords for the hook; `full`: beats after ------
# the bar where the whole arrangement plays; `close`: beats after (or before) the bar where the last chords start ---------------
def music():
    src = TRACK.get('file') or f"public/music/{C['music']}.mp3"; o = np.zeros((N + SR * 6, 2))
    if 'bar' not in TRACK: return o[:N]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout; m = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float); BAR = TRACK['bar']
    def lay(a, z, track, fi, fo, g=0.0):
        i, j = int(round((a - fi / 2) * SR)), int(round((z + fo / 2) * SR)); k = int(round(track * SR)) + i - int(round(a * SR)); i0 = max(0, -i, -k); x = m[k + i0: k + j - i].copy(); n1, n2 = min(int(fi * SR), len(x)), min(int(fo * SR), len(x)); x[:n1] *= np.sin(np.linspace(0, np.pi / 2, n1))[:, None]; x[len(x) - n2:] *= np.cos(np.linspace(0, np.pi / 2, n2))[:, None]; o[i + i0: i + i0 + len(x)] += x * db(g)
    def ring(t, back, rt, lo, hi, g): i, k = int(t * SR), int(back * SR); tail = wet(o[max(0, i - k): i] * np.linspace(0, 1, min(i, k))[:, None] ** 2, room(rt, 0.0, lo, hi))[min(i, k):]; tail = tail[: len(o) - i]; o[i: i + len(tail)] += tail * db(g)  # the last chord rings on in a room
    if ONE:
        stop = ONE['strike'] or ONE['tip']; lay(0.35, stop, TRACK['open'] + 0.35, 0.7, 0.012, TRACK['openGain']); ring(stop, 1.2, 1.9, 160, 3800, -5)  # the opening chords, stopped dead by the strike
        lay(T2 - 2 * BEAT, T2, BAR - 2 * BEAT, 0.012, 0.0)  # two beats of pick-up, then the beat
    full = BAR + TRACK['full'] * BEAT
    if C.get('drop'):  # calm chords; the beat comes in with a scene; for the last third everything plays. The bars run through
        a, z = C['drop'], C.get('lift'); back = (BAR - TRACK['open'] - (a - T3)) / BEAT; lay(T3, a - 2 * BEAT, TRACK['open'] + (back % 4) * BEAT, 0.012, 0.05, TRACK['openGain']); lay(a - 2 * BEAT, a, BAR - 2 * BEAT, 0.05, 0.0)
        n = int(round((z - a) / BEAT)) if z else 0
        if n and TRACK['full'] > n: lay(a, z, BAR, 0.0, 0.012); lay(z, CARD, full + (n % 4) * BEAT, 0.012, 0.03)
        else: lay(a, CARD, BAR, 0.0, 0.03)
    elif TWO: lay(T2, T3, BAR, 0.0 if ONE else 0.012, 0.012); lay(T3, CARD, full, 0.012, 0.03)
    else: lay(T3, CARD, full, 0.0 if ONE else 0.012, 0.03)
    ring(CARD, 0.8, 1.6, 200, 5000, -9); lay(CARD, END, BAR + TRACK['close'] * BEAT, 0.02, 0.05, TRACK['closeGain'])  # the opening chords again, ringing out
    o = o[:N]; j = int(2.6 * SR); o[-j:] *= (np.cos(np.linspace(0, np.pi, j)) * 0.5 + 0.5)[:, None] ** 0.8; return o

# ---- effects --------------------------------------------------------------------------------------------------------------
def effects():
    B = Bus(); a = B.add; near = lambda d, r=3.0, k=0.8: -20 * k * np.log10(max(d, 1.2) / r)
    slide, slice_, flip = filt(snd('mixkit-1530'), 'high', 260), snd('mixkit-2384'), [snd('kenney-rpg-bookflip2'), snd('kenney-rpg-bookflip3')]
    ground, wood, cloth = snd('mixkit-2070'), snd('mixkit-2182'), snd('kenney-rpg-cloth1')
    thud = lambda t, g, pan=0.0, f=62: (a(sub(f * 1.7 * KEY, f * KEY, 0.42, 0.03), t, g - 3, pan * 0.4, -20), a(filt(ground, 'low', 420), t, g - 4, pan, -12))
    bits = [filt(cut(x, s, s + l), 'high', 1100) for x, s, l in ((flip[0], 0, 0.03), (flip[0], 0.17, 0.024), (flip[0], 0.3, 0.026), (flip[1], 0, 0.028), (flip[1], 0.1, 0.022), (slice_, 0.0, 0.02), (slice_, 0.2, 0.024), (snd('kenney-rpg-bookopen'), 0.02, 0.03))]; bits = [pitch(x / (np.sqrt(np.mean(x ** 2)) + 1e-9), r) * 0.1 for x in bits for r in (0.8, 0.95, 1.12, 1.3)]
    marker = lambda t, l, g, p0=-0.3, p1=0.3: [a(edges(filt(filt(slide[: int(0.44 * SR)], 'high', 1400), 'low', 7500)[: int(min(l, 0.44) * SR)], 0.02, 0.08), t, g, (p0 + p1) / 2, -16)] and a(air(l, glide(2600, 3400, 2900), 0.5, hump(0.4, 0.6, 0.8)), t, g - 7, p1 * 0.5, -16)
    if ONE:  # the page slides up; hundreds of papers riffle up; light sweeps by; the strike; the fall; one knock; the dive
        a(pitch(slide, 0.82), 0.0, -10, 0.45, -12); thud(0.46, -14, 0.4)
        T = np.array([r['t'] for r in ONE['rises']]); rate = np.array([np.sum(np.abs(T - t) < 0.05) / 0.1 for t in T])
        for r, q in zip(ONE['rises'], rate): a(bits[rng.integers(len(bits))], r['t'], -1.0 - 7.4 * np.log10(1 + q / 14) + near(r['d'], 6, 0.45) + rng.uniform(-3, 2), r['x'], -11)
        a(air(2.5, glide(260, 700, 2400), 0.75, hump(0.9, 2.2, 1.4)), ONE['rise'] - 0.05, -25, 0.1, -14); a(pitch(slide, 0.7), ONE['slab'], -17, -0.1, -10); thud(ONE['slab'] + 0.34, -11, -0.1, 55)
        if ONE['years'] is not None: a(air(1.75, glide(170, 520, 210), 0.8, hump(0.45)), ONE['years'] - 0.1, -18, 0.0, -10)
        for i, t in enumerate(ONE['strokes']): a(pitch(slice_, 0.92 + 0.07 * i), t - 0.045, -8 - i * 0.6, -0.25 + 0.12 * i, -13); a(cut(pitch(wood, 1.5), 0, 0.06), t, -17 - i, -0.2, -12)
        if ONE['strokes']: t = ONE['strokes'][0]; a(sub(96 * KEY, 41.2 * KEY, 1.25, 0.07), t, -9.5, 0, -24); a(filt(ground, 'low', 900), t, -14, 0, -9); a(cut(flip[1], 0, 0.16), t + 0.1, -20, 0.2, -12)
        a(pitch(cloth, 0.9), ONE['tip'] - 0.06, -16, 0, -12)
        card = [cut(pitch(wood, r), 0, 0.075, 0.03) for r in (1.35, 1.5, 1.66, 1.82, 2.0)]; card = [filt(x, 'high', 240) for x in card]; tick = [cut(pitch(snd('kenney-interface-click_001'), r), 0, 0.03, 0.012) for r in (0.62, 0.72, 0.84, 0.96)]
        H = ONE['hits']; T = np.array([h['t'] for h in H]); rate = np.array([np.sum(np.abs(T - t) < 0.06) / 0.12 for t in T])
        arc = lambda s: np.interp(s * 4.45 / ONE['wave'], (0, 0.5, 1.3, 2.2, 2.9, 3.6, 4.5), (-9, -7.5, -3, 1.5, -2, -5.5, -3))  # close taps, a rush, then knocks one can count
        for i, (h, q) in enumerate(zip(H, rate)):
            g = -3.5 + arc(h['t'] - ONE['tip']) - 7.2 * np.log10(1 + q / 12) + near(h['d'], 3, 0.42) + rng.uniform(-2.2, 1.4) + (3.2 * (i - len(H) + 11) / 10 if i > len(H) - 12 else 0)
            a(card[rng.integers(5)], h['t'], g, h['x'], -10 if q > 40 else -13); a(tick[rng.integers(4)], h['t'] + 0.002, g - 9, h['x'], -12); a(bits[rng.integers(len(bits))], h['t'] + 0.004, g + 1, h['x'], -12)
        k = ONE['knock']; a(cut(pitch(wood, 0.8), 0, 0.3, 0.12), k, -5, 0.15, -9); thud(k, -6.5, 0.12, 49); a(filt(ground, 'low', 1400), k, -9, 0.12, -8)
        n = int((k - ONE['tip']) * SR); t = np.arange(n) / SR; u = t / t[-1]; fc = 130 * (900 / 130) ** (u ** 1.6); low = np.zeros((n, 2))  # a low note in the music's key opens under the fall and stops with the knock
        for ch, det in ((0, 0.9975), (1, 1.0025)):
            for f0, g0 in ((41.2, 1), (61.74, 0.55), (82.41, 0.6), (123.47, 0.25)):
                f0 *= KEY
                for h in range(1, int(1100 / f0)): low[:, ch] += g0 / h / (1 + (h * f0 / fc) ** 4) * np.sin(2 * np.pi * h * f0 * det * t + h * 1.7)
        a(edges(low / np.abs(low).max() * (u ** 1.4)[:, None], 0.2, 0.012), ONE['tip'], -15.5, 0, -14)
        a(air(1.0, glide(180, 420, 1900), 0.9, hump(0.86, 2.4, 1.2)), ONE['dive'] - 0.02, -15, 0.1, -15)
    if TWO:  # keys, pasted text, Enter; soft moves; the machine at work; the block lands on what matters; the marker
        thud(T2, -13, 0, 52); soft, lap, deep = snd('mixkit-1125'), snd('mixkit-2542'), snd('mixkit-2533')
        for q in TWO['keys']:
            r, g, p = rng.uniform(0.94, 1.07), rng.uniform(-1.6, 1.2), rng.uniform(-0.16, 0.16)
            if q['k'] == 'enter': a(cut(pitch(deep, 0.86), 0, 0.2, 0.05), q['t'], -6, 0.12, -15); a(cut(pitch(lap, 0.8), 0, 0.14), q['t'] + 0.004, -10, 0.12, -15)
            elif q['k'] == 'paste': a(cut(pitch(lap, 0.92), 0, 0.14), q['t'], -9.5, -0.1, -15); a(air(0.34, glide(600, 2600, 1500), 0.8, hump(0.35)), q['t'] - 0.02, -17, 0.1, -14)
            else: a(cut(pitch(soft, r * (0.86 if q['k'] == 'space' else 1)), 0, 0.055), q['t'], -10.5 + g, p, -16); a(cut(pitch(lap, r * 1.06), 0, 0.11), q['t'] + 0.002, -13 + g, p, -16)
        for t, g in TWO['sweeps']: a(air(0.95, glide(210, 640, 260), 0.8, hump(0.42)), t + 0.08, g, 0, -12)
        last = 0
        for t in TWO['prints']:
            if t - last > 0.06: a(pitch(snd('kenney-interface-tick_002'), rng.uniform(0.5, 0.66)), t, -26, rng.uniform(-0.4, 0.4), -12); last = t
        for m in TWO['marks']:
            if m['cut']: marker(m['t'], m['len'], -14); continue
            v = m['t'] + 0.42; a(cut(snd('mixkit-2857'), 0, 0.2, 0.04), v - 0.012, -8, 0.05, -11); thud(v, -7, 0, 41.2); a(filt(ground, 'low', 1100), v, -12, 0, -8)
        a(air(T3 - TWO['dive'] + 0.05, glide(160, 380, 1700), 0.9, hump(0.88, 2.6, 1.2)), TWO['dive'] - 0.03, -15, 0, -15)
    # the room: screens rise and stand; a page scrolls; pictures; the marker; clicks; up and out; the logo is drawn
    thud(T3, -16, 0, 52)
    for i, t in enumerate(q for q in (C.get('drop'), C.get('lift')) if q):  # the air is drawn in, then the beat lands
        a(air(2 * BEAT, glide(240, 700, 2600), 0.75, hump(0.93, 2.6, 1.2)), t - 2 * BEAT, -19 + 2 * i, 0, -13); a(sub(96 * KEY, 41.2 * KEY, 1.25, 0.07), t, -11.5 + i, 0, -22); a(filt(ground, 'low', 900), t, -15, 0, -9)
    for s in THREE['screens']: a(pitch(slide, 0.62), s['t'] + 0.02, -17, s['x'], -10); thud(s['t'] + 0.36, -11, s['x'], 58)
    for t in THREE['moves']: a(air(1.05, glide(200, 700, 240), 0.8, hump(0.4)), t + 0.05, -21, 0, -12)
    for s in THREE['scrolls']:
        for i in range(9): u = i / 8; a(pitch(snd('kenney-interface-tick_001'), 0.55), s['t'] + s['len'] * (0.12 + 0.72 * (0.5 - 0.5 * np.cos(np.pi * u) if u else 0)), -24, 0.1, -16)
    pan = lambda x: np.clip(x * 0.55, -0.95, 0.95)
    if THREE['art']:
        n = len(THREE['art']['turns'])
        for i, s in enumerate(THREE['art']['ups']): a(cut(pitch(slide, 1.0 + 0.04 * i), 0, 0.3, 0.1), s['t'], -17, pan(s['x']), -11); a(cut(pitch(wood, 1.25), 0, 0.09, 0.04), s['t'] + 0.27, -16, pan(s['x']), -10)
        for i, s in enumerate(THREE['art']['turns']): a(pitch(flip[i % 2], 0.9 + 0.03 * i), s['t'] + 0.13, -7.5 - 0.8 * abs(i - (n - 1) / 2), pan(s['x']), -11); a(cut(pitch(wood, 1.4), 0, 0.08, 0.04), s['t'] + 0.42, -18, pan(s['x']), -10)
        a(pitch(cloth, 0.8), THREE['art']['down'], -20, 0, -12)
    for i, d in enumerate(THREE['drags']): marker(d['t'], d['len'], -12.5 - (i % 4) * 0.5)
    click = snd('mixkit-2997')
    for i, q in enumerate(THREE['clicks']):
        t = q['t']; done = i == len(THREE['clicks']) - 1 and q['how'] == 'cut'; a(cut(click, 0, 0.32 if done else 0.1), t, -9 if done else -9.5, 0, -16)
        if q['how'] == 'panel': a(air(0.45, glide(500, 1500, 700), 0.7, hump(0.35)), t + 0.04, -20, 0.4, -12)
        if done: a(mallet(493.88, 1.2), t + 0.2, -21, -0.08, -9); a(mallet(659.26, 1.5), t + 0.2 + BEAT / 4, -19, 0.08, -8)
    cr = THREE['crane']; a(air(cr['len'] + 0.5, glide(150, 760, 420, 230), 0.85, hump(0.42, 1.6, 1.8)), cr['t'] + 0.05, -16, 0, -9)
    ink = THREE['ink']
    def stroke(t, length, g, x0, x1): y = air(length, glide(1500, 2500, 1900), 0.75, hump(0.45, 0.7, 0.9)); w = np.interp(np.linspace(0, 1, len(y)), [0, 1], [x0, x1]); p = (w + 1) * np.pi / 4; a(np.stack([y * np.cos(p), y * np.sin(p)], 1) * 1.41, t, g, 0, -13); a(filt(ss.resample(slide[: int(0.44 * SR)], int(length * 0.8 * SR)), 'low', 3200), t + 0.05, g - 1, (x0 + x1) / 2, -13)
    for i, (t, p) in enumerate(zip(ink['at'], ink['paths'])): stroke(t + 0.05, ink['len'] * (0.86 if i else 1), -20 if i else -16, -0.3 if i else -0.45, 0.35 if i else 0.25)
    a(mallet(329.63, 2.2, 0.8), ink['dot'] + 0.05, -17, 0.25, -7); a(mallet(659.26, 1.6, 0.6), ink['dot'] + 0.05, -22, 0.25, -7); thud(ink['dot'] + 0.05, -16.5, 0.2, 41.2)
    # the scenes of the stage: every kind of thing has a sound of its own, heard from where it stands; notes are in the music's key
    if THREE.get('fx'):
        soft, lap, deep = snd('mixkit-1125'), snd('mixkit-2542'), snd('mixkit-2533'); tap = [cut(pitch(wood, r), 0, 0.075, 0.03) for r in (1.3, 1.45, 1.62, 1.8)]; NOTE = (329.63, 369.99, 493.88, 659.26, 739.99, 987.77); count = {}
        for x in THREE['fx']:
            t, k, p = x['t'], x['k'], pan(x['x']); n = count[k] = count.get(k, -1) + 1; g = x.get('g', 0) + max(-7, min(2, near(x['d'], 8, 0.5))); L = x.get('len', 1); some = lambda q: q[int(rng.integers(len(q)))]
            if k == 'rise': a(pitch(slide, rng.uniform(0.6, 0.68)), t + 0.02, -17 + g, p, -10); thud(t + 0.34, -13 + g, p, 58)
            elif k == 'stand': a(cut(pitch(slide, rng.uniform(0.8, 0.9)), 0, 0.3, 0.12), t, -17 + g, p, -11); a(some(tap), t + 0.25, -10 + g, p, -11); thud(t + 0.25, -17 + g, p, 72)
            elif k == 'flap': a(some(bits), t, -5 + g, p, -13); a(some(tap), t + 0.004, -17 + g, p, -13)
            elif k == 'land': a(cut(pitch(wood, 1.05), 0, 0.14, 0.06), t, -9 + g, p, -10); a(some(bits), t, -3 + g, p, -12); thud(t, -18 + g, p, 66)
            elif k == 'grow': a(air(0.95, glide(180, 900, 1500), 0.7, hump(0.75, 1.6, 1.2)), t, -19 + g, p, -11); a(pitch(slide, 0.58), t, -18 + g, p, -10); a(mallet(NOTE[3]), t + 0.62, -21 + g, p, -8); thud(t + 0.6, -13 + g, p, 49)
            elif k == 'deal': a(cut(flip[n % 2], 0, 0.3, 0.1), t, -10 + g, p, -12); a(some(tap), t + 0.42, -14 + g, p, -11)
            elif k == 'turn': a(pitch(flip[n % 2], 0.94 + 0.03 * (n % 5)), t + 0.1, -9 + g, p, -11); a(some(tap), t + 0.5, -16 + g, p, -11)
            elif k in ('key', 'space'): r = rng.uniform(0.94, 1.07); a(cut(pitch(soft, r * (0.86 if k == 'space' else 1)), 0, 0.055), t, -12 + g + rng.uniform(-1.6, 1.2), p, -14); a(cut(pitch(lap, r * 1.06), 0, 0.11), t + 0.002, -14.5 + g, p, -14)
            elif k == 'enter': a(cut(pitch(deep, 0.86), 0, 0.2, 0.05), t, -7 + g, p, -13); a(cut(pitch(lap, 0.8), 0, 0.14), t + 0.004, -11 + g, p, -13); a(air(0.6, glide(300, 1500, 700), 0.7, hump(0.4)), t + 0.02, -20 + g, p, -12)
            elif k == 'chime': a(mallet(NOTE[2]), t, -19 + g, p, -7); a(mallet(NOTE[4]), t + 0.11, -21 + g, p, -7)
            elif k == 'open':
                a(air(2.0, glide(140, 420, 900), 0.8, hump(0.5, 1.3, 1.2)), t, -16 + g, 0, -9); thud(t + 0.1, -11 + g, 0, 41.2)
                for i in range(13): a(some(tap), t + 0.3 + i * 0.075, -15 + g - i * 0.5, (-1) ** i * min(0.8, i * 0.07), -10)
            elif k == 'light': [a(mallet(f, 2.6, 0.5), t + 0.5 + i * 0.09, -22 + g - i, q, -5) for i, (f, q) in enumerate(((NOTE[0], -0.3), (NOTE[2], 0.1), (NOTE[4], 0.35)))]
            elif k == 'paper': a(cut(pitch(flip[n % 2], rng.uniform(0.95, 1.2)), 0, 0.24, 0.1), t, -14 + g + rng.uniform(-2, 1), p, -12)
            elif k == 'slide': a(air(L, glide(260, 760, 300), 0.75, hump(0.5)), t, -19 + g, p, -12); a(cut(pitch(slide, 0.5), 0, min(L, 0.8), 0.25), t + 0.05, -21 + g, p, -11)
            elif k == 'marker': a(air(L, glide(1900, 3000, 2300), 0.7, hump(0.4, 0.6, 0.9)), t, -21 + g, p, -14); a(filt(ss.resample(slide[: int(0.4 * SR)], int(max(0.3, L * 0.9) * SR)), 'low', 3400), t + 0.02, -15 + g, p, -13); a(some(tap), t, -19 + g, p, -12)  # a felt pen on paper
            elif k == 'march': [a(cut(pitch(wood, r), 0, 0.12, 0.05), t + 0.2 + d, -11 + g, q, -10) for r, d, q in ((0.95, 0, -0.35), (1.08, 0.018, 0.3), (1.2, 0.034, 0))]; a(filt(ground, 'low', 300), t + 0.2, -15 + g, 0, -11)
            elif k == 'hush': a(air(1.1, glide(240, 620, 180), 0.8, hump(0.4)), t, -17 + g, 0, -10); a(sub(82.4 * KEY, 41.2 * KEY, 1.3, 0.09), t + 0.35, -13, 0, -20); [a(some(bits), t + 0.1 + i * 0.045, -9 + g, rng.uniform(-0.6, 0.6), -11) for i in range(14)]
            elif k == 'tick': a(some(tap), t, -19 + g, p, -12)
            elif k == 'sink': a(filt(ground, 'low', 500), t, -12 + g, p, -10); a(cut(pitch(slide, 0.48), 0, 0.7, 0.3), t + 0.03, -17 + g, p, -10)
            elif k == 'split': [a(some(bits), t + 0.06 + 0.3 * i / (4 + 3 * n), -9 + g + rng.uniform(-3, 1), rng.uniform(-0.7, 0.7) * min(1, n / 4), -11) for i in range(4 + 3 * min(n, 7))]; a(cut(pitch(wood, 0.9 + 0.07 * n), 0, 0.12, 0.05), t + 0.2, -13 + g, 0, -11); a(mallet(NOTE[n % 6] * (1 if n < 6 else 2)), t + 0.2, -25 + g, 0, -8)
            elif k == 'sea': a(air(L, glide(170, 380, 240, 420, 200), 0.85, lambda u: np.sin(np.pi * u) ** 0.6 * (0.7 + 0.3 * np.sin(u * 14))), t, -20 + g, 0, -8)
            elif k == 'pins': [a(some(bits), t + L * (i / 60) ** 0.8, -11 + g + rng.uniform(-3, 2), -0.8 + 1.6 * i / 60, -11) for i in range(60)]; a(mallet(NOTE[2]), t + L * 0.8, -20 + g, 0, -6); thud(t + L * 0.8, -11 + g, 0, 41.2)
            elif k == 'plank': a(cut(pitch(wood, 0.84 + 0.05 * (n % 8)), 0, 0.16, 0.07), t, -9 + g, p, -11); thud(t, -19 + g, p, 70)
            elif k == 'step': a(mallet(NOTE[n % 6]), t, -18 + g, p, -8); a(some(tap), t, -11 + g, p, -11)
            elif k == 'clock': a(cut(pitch(wood, 1.9 if n % 2 else 1.6), 0, 0.05, 0.02), t, -14 + g, p, -12)
            else: raise SystemExit(f'sound.py knows no sound "{k}"')
    return B.out(room(1.05, 0.009, 170, 7800))

# ---- mix --------------------------------------------------------------------------------------------------------------------
def limit(x, ceiling=-1.2):  # look-ahead limiter on the true (4x oversampled) peak
    pk = np.abs(ss.resample_poly(x, 4, 1, axis=0)).max(1)[: len(x) * 4]; e = pk[: len(pk) // (HOP * 4) * HOP * 4].reshape(-1, HOP * 4).max(1); g = np.minimum(1, db(ceiling) / np.maximum(e, 1e-9)); w = 7
    g = np.array([g[max(0, i - w): i + w + 1].min() for i in range(len(g))]); k = np.hanning(2 * w + 1); g = np.convolve(np.pad(g, w, mode='edge'), k / k.sum(), 'valid'); return x * ride(g, len(x))[:, None], 20 * np.log10(g.min())
def packed(x):  # the highest true peak after the compression to AAC that the film gets: it can lie above that of the mix
    go = lambda i, *a: subprocess.run(['ffmpeg', '-v', 'error', *a, '-'], input=i, capture_output=True, check=True).stdout; raw = ['-f', 'f32le', '-ar', str(SR), '-ac', '2']
    y = np.frombuffer(go(go(x.astype(np.float32).tobytes(), *raw, '-i', '-', '-c:a', 'aac', '-b:a', '320k', '-f', 'adts'), '-f', 'aac', '-i', '-', *raw), np.float32).reshape(-1, 2); return 20 * np.log10(np.abs(ss.resample_poly(y, 4, 1, axis=0)).max() + 1e-9)
if __name__ == '__main__':
    lufs = pyln.Meter(SR).integrated_loudness; level = lambda x, want, part=None: x * db(want - lufs(x if part is None else part)) if np.abs(x).max() > 1e-5 else x
    v, m, f = voice(), music(), effects(); v = level(v, -16.5); m = level(m, -17.0, m[max(0, int(T3 * SR)): int(CARD * SR)])
    v, m, f = (x * db(C.get('mix', {}).get(k, 0)) for x, k in ((v, 'voice'), (m, 'music'), (f, 'effects')))
    # the music steps back for the voice: a little everywhere, more where speech lives; and dips under the big hits
    talk = np.clip((follow(v, 1, 1) + 46) / 14, 0, 1); w = np.hanning(261); lead = np.array([talk[i: i + 170].max() for i in range(len(talk))]); lead = np.convolve(np.pad(lead, 130, mode='edge'), w / w.sum(), 'valid')[: len(talk)]
    mid = ss.sosfiltfilt(ss.butter(1, [320, 5200], 'bandpass', fs=SR, output='sos'), m, axis=0); m = (m - mid) * db(ride(-5.0 * lead, N))[:, None] + mid * db(ride(-8.5 * lead, N))[:, None]
    f = f * db(ride(-2.0 * lead, N))[:, None]
    hum = filt(noise(N, 2), 'low', 900, 1); hum *= db(-64 - lev(hum)); mix = v + m + f + hum; mix = mix * db(ride(squeeze(follow(mix, 12, 180), -13, 1.8), N))[:, None]
    g = -14.2 - lufs(mix); out, red = limit(mix * db(g)); g2 = -14.2 - lufs(out); top = -1.2
    for _ in range(4):
        out, red = limit(mix * db(g + g2), top); out = edges(out, 0.002, 0.03); over = packed(out) + 1
        if over <= 0: break
        top -= over + 0.1
    os.makedirs('public/audio', exist_ok=True)
    for n, x in (('voice', v), ('music', m), ('effects', f)): sf.write(f'public/audio/{n}.wav', (x * db(g + g2)).astype(np.float32), SR, subtype='FLOAT')
    sf.write('public/audio/mix.wav', out, SR, subtype='PCM_24'); tp = 20 * np.log10(np.abs(ss.resample_poly(out, 4, 1, axis=0)).max()); part = lambda x: f'{lufs(x * db(g + g2)):.1f}' if np.abs(x).max() > 1e-5 else 'none'
    print(f'mix {lufs(out):.1f} LUFS, true peak {tp:.2f} dBTP, limiter at most {red:.1f} dB, {len(out) / SR:.2f} s | voice {part(v)}, music {part(m)}, effects {part(f)} LUFS')
    if FAKE: print(f"note: {len(FAKE)} effects could not be fetched and are played by stand-ins: {', '.join(FAKE)}. Run `npm run sound` again when the internet works.")
