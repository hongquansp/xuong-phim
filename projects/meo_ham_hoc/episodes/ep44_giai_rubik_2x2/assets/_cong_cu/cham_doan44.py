# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Chấm cưỡng bức MỘT CÂU cắt riêng khỏi khối (bỏ ngữ cảnh câu trước dễ làm Whisper đoán lệch) — ep44.
# Dùng: uv run cham_doan44.py <thư_mục_voice> <khối> "<câu đúng>" "<câu sai>" [thư_mục_con,…]
#   Câu cắt theo mốc ký tự trong <khối>.align.json của từng bản (bản dùng --replace: tìm theo sent_text).
#   thư_mục_con: "." = bản chính; tên khác = assets/voice/_takes/<tên>/
import sys, subprocess, math, json
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import pad_or_trim
sys.stdout.reconfigure(encoding="utf-8")
V = Path(sys.argv[1]); b = sys.argv[2]; good = sys.argv[3]; bad = sys.argv[4]
dirs = sys.argv[5].split(",") if len(sys.argv) > 5 else ["."]
m = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=8)
tk = Tokenizer(m.hf_tokenizer, True, task="transcribe", language="vi")
first, last = good.split()[0], good.split()[-1]
for d in dirs:
    base = V if d == "." else V / "_takes" / d
    f, al = base / f"{b}.mp3", base / f"{b}.align.json"
    if not f.exists(): continue
    a = json.loads(al.read_text(encoding="utf-8"))
    txt = "".join(a["characters"])
    i = txt.find(first)
    j = txt.find(last, i) + len(last) - 1
    if i < 0 or j < i: print(b, d, "không thấy câu trong", txt); continue
    t0 = max(0.0, a["character_start_times_seconds"][i] - 0.15); t1 = a["character_end_times_seconds"][j] + 0.25
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t0:.3f}", "-to", f"{t1:.3f}", "-i", str(f), "-af", "loudnorm=I=-18", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    x = np.concatenate([np.zeros(4800, np.float32), np.frombuffer(raw, np.float32)])
    feat = m.feature_extractor(x); n = feat.shape[-1]
    enc = m.encode(pad_or_trim(feat)); res = []
    for c in (good, bad):
        r = m.model.align(enc, tk.sot_sequence, [tk.encode(" " + c)], min(n, 3000))[0]
        res.append(sum(math.log(max(p, 1e-9)) for p in r.text_token_probs))
    segs, _ = m.transcribe(x, language="vi", beam_size=5)
    free = " ".join(s.text.strip() for s in segs)
    print(b, d.ljust(5), f"{t0:6.2f}–{t1:6.2f}s", f"đúng:{res[0] - max(res):6.1f} sai:{res[1] - max(res):6.1f}", "| nghe:", free, flush=True)
