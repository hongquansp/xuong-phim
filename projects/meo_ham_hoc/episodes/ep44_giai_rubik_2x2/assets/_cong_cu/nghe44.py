# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Nghe lại giọng TTS bằng Whisper (chép lời tự do) rồi so với lời kịch bản theo từng âm tiết — ep44.
# Dùng: uv run nghe44.py <thư mục có B*.mp3> <02_script_voice.md> [B01,B02…] > nghe.txt
# Chỉ để khoanh vùng nghi đọc sai; kết luận phải qua chấm cưỡng bức (cham44.py) so với bản đọc sai có chủ đích.
import sys, subprocess, re, json, difflib, os, unicodedata
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")
V = Path(sys.argv[1]); script = sys.argv[2]
only = set(sys.argv[3].split(",")) if len(sys.argv) > 3 and sys.argv[3] else None
rows = {}
for ln in open(script, encoding="utf-8"):
    m = re.match(r"^\| (B\d\d) \| [^|]*\| ([^|]*)\|", ln)
    if m: rows[m.group(1)] = re.sub(r"\s+", " ", m.group(2).replace("[ngừng]", " ")).strip()
def syl(t):
    t = unicodedata.normalize("NFC", t.lower())
    return re.findall(r"[0-9a-zà-ỹđ]+", t)
m = WhisperModel(os.environ.get("WM", "medium"), device="cpu", compute_type="int8", cpu_threads=8)
out = {}
for f in sorted(V.glob("B*.mp3")):
    b = f.stem
    if only and b not in only: continue
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-af", "loudnorm=I=-18", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32)
    t = " ".join(s.text.strip() for s in m.transcribe(a, language="vi", beam_size=5, condition_on_previous_text=False)[0])
    want, got = syl(rows.get(b, "")), syl(t)
    sm = difflib.SequenceMatcher(a=want, b=got, autojunk=False)
    diffs = [(" ".join(want[i1:i2]), " ".join(got[j1:j2])) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal"]
    out[b] = {"sec": round(len(a) / 16000, 2), "heard": t, "ratio": round(sm.ratio(), 3), "diffs": diffs}
    print(f"{b} {len(a)/16000:6.2f}s khớp {sm.ratio():.3f}  " + " · ".join(f"[{w}→{g}]" for w, g in diffs), flush=True)
Path(V / "_nghe.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
