# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Mốc từng từ do Whisper nghe (để đối chiếu mốc của ElevenLabs): uv run tu.py <file.mp3>...
import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")
m=WhisperModel("medium",device="cpu",compute_type="int8",cpu_threads=8)
for f in sys.argv[1:]:
    raw=subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32)
    segs=m.transcribe(a,language="vi",beam_size=5,word_timestamps=True)[0]
    print(f.split("/")[-1], " ".join(f"{w.word.strip()}@{w.start:.2f}" for s in segs for w in s.words))
