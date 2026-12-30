# /// script
# requires-python = "==3.12.*"
# dependencies = ["qwen-tts==0.1.1", "soundfile==0.14.0"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The same narrator on a computer with an NVIDIA card (or, slowly, on any other).
import json, os, sys, time
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

S = json.load(open('data/script.json')); OUT = S['takes']; gpu = torch.cuda.is_available()
model = Qwen3TTSModel.from_pretrained(os.environ['LAUNCH_MODELS'] + '/qwen-torch', device_map='cuda:0' if gpu else 'cpu', dtype=(torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16) if gpu else torch.float32)
for seed in map(int, sys.argv[1:]):
    out = f'{OUT}/{seed}.wav'
    if os.path.exists(out): continue
    torch.manual_seed(seed); t = time.time(); w, sr = model.generate_voice_design(text='\n'.join(S['lines']), language='English', instruct=S['style'], temperature=0.8, max_new_tokens=S['tokens'])
    y = w[0]; sf.write(out + '.part.wav', y, sr); os.replace(out + '.part.wav', out); print(f'  take {seed}: {len(y) / sr:.0f} seconds of speech, made in {time.time() - t:.0f}', flush=True)
