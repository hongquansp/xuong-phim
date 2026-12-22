# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy"]
# ///
# Đường cao độ (nửa cung, so với trung vị của cả khối) của một tiếng ở nhiều lượt đọc — phân biệt dấu huyền / dấu hỏi khi Whisper lưỡng lự.
# uv run dau_giong.py <thư mục _takes> "s11/B02:bò:0" "x_sai/B03:bỏ:0" …   (lượt/khối:tiếng:lần xuất hiện thứ mấy)
import sys, json, subprocess, re
from pathlib import Path
import numpy as np
sys.stdout.reconfigure(encoding="utf-8")
SR = 16000
def f0(x):
    n, hop, out = int(0.045 * SR), int(0.01 * SR), []
    lo, hi = SR // 320, SR // 60
    for i in range(0, len(x) - n, hop):
        w = x[i:i + n] * np.hanning(n); e = float(np.sqrt((w ** 2).mean()))
        r = np.correlate(w, w, "full")[n - 1:]
        if r[0] <= 0: out.append((np.nan, e, 0)); continue
        r = r / r[0]; k = lo + int(np.argmax(r[lo:hi])); out.append((SR / k, e, float(r[k])))
    return np.array(out)
for arg in sys.argv[2:]:
    ref, syl, nth = arg.split(":"); take, b = ref.split("/")
    d = Path(sys.argv[1]) / take
    al = json.loads((d / f"{b}.align.json").read_text(encoding="utf-8"))
    text = "".join(al["characters"]); hits = [m.start() for m in re.finditer(rf"(?<!\w){syl}(?!\w)", text, re.I)]
    i = hits[int(nth)]; t0 = al["character_start_times_seconds"][i]; t1 = al["character_end_times_seconds"][i + len(syl) - 1]
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(d / f"{b}.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32); F = f0(x); ok = (F[:, 2] > float(__import__("os").environ.get("TUAN", "0.55"))) & (F[:, 1] > float(__import__("os").environ.get("NL", "0.12")) * np.nanmax(F[:, 1]))
    med = np.median(F[ok, 0]); a, z = int(t0 * 100), int(t1 * 100) + 1
    pad = int(__import__("os").environ.get("PAD", "0"))  # số khung 10 ms xem thêm phía sau (mốc ký tự của máy đọc hay lệch sớm sau chỗ nghỉ)
    seg = [12 * np.log2(F[k, 0] / med) if ok[k] else None for k in range(max(0, a - 2), min(len(F), z + pad))]
    print(f"{ref:12} {syl:4} {t0:5.2f}-{t1:5.2f}s ", " ".join("  . " if s is None else f"{s:+4.0f}" for s in seg), f"| trung vị {med:.0f} Hz")
