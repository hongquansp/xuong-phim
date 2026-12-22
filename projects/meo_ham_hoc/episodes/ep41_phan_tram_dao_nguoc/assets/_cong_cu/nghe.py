# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
import sys,subprocess,numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")
m=WhisperModel(__import__("os").environ.get("WM","medium"),device="cpu",compute_type="int8",cpu_threads=8)
for f in sorted(Path(sys.argv[1]).glob("*/B*.mp3"),key=lambda p:(p.stem,p.parent.name)):
    if len(sys.argv)>2 and f.stem not in sys.argv[2].split(","): continue
    raw=subprocess.run(["ffmpeg","-v","error","-i",str(f),"-af","loudnorm=I=-18","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32)
    t=" ".join(s.text.strip() for s in m.transcribe(a,language="vi",beam_size=5,condition_on_previous_text=False)[0])
    print(f"{f.stem} {f.parent.name:6} {len(a)/16000:5.2f}s {t}",flush=True)
