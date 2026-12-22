# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Mốc từng từ (Whisper) cho một khối ở nhiều lượt: uv run tu.py <thư mục _takes> B08 [số từ đầu]
import sys,subprocess,numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")
m=WhisperModel("large-v3",device="cpu",compute_type="int8",cpu_threads=8)
n=int(sys.argv[3]) if len(sys.argv)>3 else 8
for f in sorted(Path(sys.argv[1]).glob(f"*/{sys.argv[2]}.mp3")):
    raw=subprocess.run(["ffmpeg","-v","error","-i",str(f),"-af","loudnorm=I=-18","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32)
    segs,_=m.transcribe(a,language="vi",beam_size=5,word_timestamps=True,condition_on_previous_text=False)
    ws=[w for s in segs for w in s.words]
    print(f.parent.name, " ".join(f"{w.word.strip()}[{w.start:.2f}-{w.end:.2f}]" for w in ws[:n]), "|", "".join(w.word for w in ws).strip(), flush=True)
