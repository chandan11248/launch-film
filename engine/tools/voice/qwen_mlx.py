# /// script
# requires-python = "==3.12.*"
# dependencies = ["mlx-audio==0.6.13", "mlx==0.33.0", "transformers==5.27.1", "soundfile==0.14.0", "numpy==2.5.5"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The narrator on a Mac with an Apple chip: Qwen3-TTS VoiceDesign, which speaks in the voice it is described. One take per seed.
import json, os, sys, time
import mlx.core as mx, numpy as np, soundfile as sf
from mlx_audio.tts.utils import load_model

S = json.load(open('data/script.json')); OUT = S['takes']; model = load_model(os.environ['LAUNCH_MODELS'] + '/qwen-mlx')
mx.set_cache_limit(int(1e9)); mx.set_memory_limit(int(4e9)); T = model.speech_tokenizer  # the sound is made in pieces of 24 seconds, each one finished before the next begins: 7 GB for a moment instead of 13, and exactly the same sound
T.decode = lambda codes: (mx.concatenate(list(T.streaming_decode(codes, chunk_tokens=300)), axis=-1), (codes[..., 0] > 0).sum(axis=1) * T.decode_upsample_rate)
for seed in map(int, sys.argv[1:]):
    out = f'{OUT}/{seed}.wav'
    if os.path.exists(out): continue
    mx.random.seed(seed); t = time.time(); a = [np.array(r.audio) for r in model.generate_voice_design(text='\n'.join(S['lines']), instruct=S['style'], language='English', temperature=0.8, max_tokens=S['tokens'])]
    y = np.concatenate(a); sr = getattr(model, 'sample_rate', 24000); sf.write(out + '.part.wav', y, sr); os.replace(out + '.part.wav', out); print(f'  take {seed}: {len(y) / sr:.0f} seconds of speech, made in {time.time() - t:.0f}', flush=True)
