# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Chấm xác suất máy nghe ra cách viết đúng so với cách viết sai cho từng bản đọc (0 = cao nhất) — ep35 (chép từ cham34.py)
import sys, subprocess, math
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import pad_or_trim
sys.stdout.reconfigure(encoding="utf-8")
V = Path(sys.argv[1]); ONLY = set(sys.argv[2:])
import json
C = json.loads(Path(__file__).with_name("cham35.json").read_text(encoding="utf-8"))
m = WhisperModel(__import__("os").environ.get("WM","medium"), device="cpu", compute_type="int8", cpu_threads=8)
tk = Tokenizer(m.hf_tokenizer, True, task="transcribe", language="vi")
for b, cs in C.items():
    if ONLY and b not in ONLY: continue
    for f in sorted(V.glob(f"*/{b}.mp3")):
        raw = subprocess.run(["ffmpeg","-v","error","-i",str(f),"-af","loudnorm=I=-18","-ac","1","-ar","16000","-f","f32le","-"], capture_output=True).stdout
        x = np.concatenate([np.zeros(4800, np.float32), np.frombuffer(raw, np.float32)])
        feat = m.feature_extractor(x); n = feat.shape[-1]
        enc = m.encode(pad_or_trim(feat)); res = []
        for _, c in cs:
            t = tk.encode(" " + c); r = m.model.align(enc, tk.sot_sequence, [t], min(n, 3000))[0]
            res.append(sum(math.log(max(p, 1e-9)) for p in r.text_token_probs))
        top = max(res)
        print(b, f.parent.name.ljust(6), " ".join(f"{l}:{s-top:6.1f}" for s, (l, _) in zip(res, cs)), flush=True)
