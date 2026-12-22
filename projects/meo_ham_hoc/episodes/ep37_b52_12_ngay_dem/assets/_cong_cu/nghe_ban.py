# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Chép lời cả bản dựng (giọng + nhạc + tiếng động) bằng Whisper large-v3 để soát giọng có bị át không
import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")
raw=subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
a=np.frombuffer(raw,np.float32)
m=WhisperModel("large-v3",device="cpu",compute_type="int8",cpu_threads=8)
for s in m.transcribe(a,language="vi",beam_size=5,condition_on_previous_text=False)[0]: print(f"{s.start:5.1f}-{s.end:5.1f} {s.text.strip()}",flush=True)
