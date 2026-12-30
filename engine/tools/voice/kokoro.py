# /// script
# requires-python = "==3.12.*"
# dependencies = ["kokoro-onnx==0.7.0", "onnxruntime==1.32.0", "soundfile==0.14.0", "numpy==2.5.5"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# A small narrator that runs on any computer: Kokoro. Its "seeds" are its voices; which ones, stands in lib/voices.mjs.
import json, os, sys, time
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

S = json.load(open('data/script.json')); OUT, M = S['takes'], os.environ['LAUNCH_MODELS'] + '/kokoro'; k = Kokoro(f'{M}/kokoro-v1.0.fp16.onnx', f'{M}/voices-v1.0.bin'); VOICES = S['small']
for n in map(int, sys.argv[1:]):
    out = f'{OUT}/{n}.wav'
    if os.path.exists(out): continue
    v = VOICES[n % len(VOICES)]; t = time.time(); parts = []
    for line in S['lines']: y, sr = k.create(line.replace('...', ','), voice=v, speed=0.88, lang='en-gb' if v[0] == 'b' else 'en-us'); parts += [y, np.zeros(int(0.42 * sr), np.float32)]
    y = np.concatenate(parts); sf.write(out + '.part.wav', y, sr); os.replace(out + '.part.wav', out); print(f'  take {n} ({v}): {len(y) / sr:.0f} seconds of speech, made in {time.time() - t:.0f}', flush=True)
