# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "faster-whisper"]
# ///
# Chấm cưỡng bức: xác suất Whisper nghe ra lời đúng so với các bản viết sai cho từng khối giọng (0 = cao nhất) — ep50 (bảng có cột Diễn: ID | Chương | Diễn | Thoại).
# Dùng: uv run cham49.py <thư_mục_voice> <02_script_voice.md> [thư_mục_con,…] [B01,B02…] ["B07:Tầng trên=Từng trên|…" thay bảng SUBS]
#   thư_mục_con: "." = bản chính; tên khác = assets/voice/_takes/<tên>/ (lượt đọc lại, bản đối chứng cố tình đọc sai)
import sys, subprocess, math, re
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import pad_or_trim
sys.stdout.reconfigure(encoding="utf-8")
V = Path(sys.argv[1]); script = sys.argv[2]; dirs = sys.argv[3].split(",") if len(sys.argv) > 3 and sys.argv[3] else ["."]
rows = {}
for ln in open(script, encoding="utf-8"):
    m = re.match(r"^\| (B\d\d) \| [^|]*\| [^|]*\| ([^|]*)\|", ln)
    if m: rows[m.group(1)] = re.sub(r"\s+", " ", m.group(2).replace("[ngừng]", " ")).strip()
SUBS = {
 "B02": [("xếp góc", "xem góc")],
 "B03": [("Xáo cùng", "Sáu cùng")],
 "B04": [("nước xáo ấy", "nước sáu ấy")],
 "B05": [("cho một mặt", "cho một mắt"), ("Vậy mặt đỏ", "Vậy mắt đỏ")],
 "B09": [("Lặp đủ", "Lắp đủ")],
 "B10": [("xếp viên", "xét viên")],
 "B11": [("góc mốc", "góc móc")],
 "B14": [("góc mốc", "góc móc")],
 "B15": [("góc mốc", "góc móc"), ("có sẵn", "có sạn")],
 "B16": [("làm mốc", "làm móc")],
 "B17": [("xếp màu", "xét màu")],
 "B27": [("Máy xáo", "Máy sáu"), ("góc mốc", "góc móc")],
 "B30": [("bước cần", "bước cẩn")],
 "B33": [("nấc đang", "nấc đăng")],
 "B35": [("Máy xáo", "Máy sáu")],
 "B37": [("nấc đang", "nước đang")],
 "B40": [("tầng trên", "từng trên")],
 "B44": [("Lượt hai", "Luật hai"), ("Lượt ba", "Luật ba"), ("Lượt bốn", "Luật bốn")],
 "B45": [("nhìn đáy", "nhìn đấy")],
 "B46": [("Tay vẫn", "Tây vẫn")],
 "B50": [("từng nước một", "từng ngước một")],
 "B51": [("sai chiều?", "sai chiêu?")],
 "B52": [("đúng ca đó", "đúng ta đó")],
}
def rep(t, a, w):
    i = t.find(a)
    if i < 0: raise SystemExit(f"không thấy '{a}' trong: {t}")
    return t[:i] + w + t[i + len(a):]
if len(sys.argv) > 5:  # thay bảng SUBS: "B07:Tầng trên=Từng trên|B19:tầng trên=từng trên"
    SUBS = {}
    for it in sys.argv[5].split("|"):
        b, rest = it.split(":", 1); a_, w_ = rest.split("=", 1); SUBS.setdefault(b, []).append((a_, w_))
ONLY = set(sys.argv[4].split(",")) if len(sys.argv) > 4 else set(SUBS)
m = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=8)
tk = Tokenizer(m.hf_tokenizer, True, task="transcribe", language="vi")
for b, subs in SUBS.items():
    if b not in ONLY: continue
    good = rows[b]; cands = [("đúng", good)] + [(w, rep(good, a, w)) for a, w in subs]
    for d in dirs:
        f = V / d / f"{b}.mp3" if d == "." else V / "_takes" / d / f"{b}.mp3"
        if not f.exists(): continue
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-af", "loudnorm=I=-18", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
        x = np.concatenate([np.zeros(4800, np.float32), np.frombuffer(raw, np.float32)])
        feat = m.feature_extractor(x); n = feat.shape[-1]
        enc = m.encode(pad_or_trim(feat)); res = []
        for _, c in cands:
            t = tk.encode(" " + c); r = m.model.align(enc, tk.sot_sequence, [t], min(n, 3000))[0]
            res.append(sum(math.log(max(p, 1e-9)) for p in r.text_token_probs))
        top = max(res)
        print(b, d.ljust(8), " ".join(f"{l}:{s - top:6.1f}" for s, (l, _) in zip(res, cands)), flush=True)
