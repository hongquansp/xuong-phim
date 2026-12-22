# Thời lượng từng chữ theo mốc của máy đọc: tu.py <takes> B06:ấy B06:kế
import sys, json
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
V = Path(sys.argv[1])
for q in sys.argv[2:]:
    b, w = q.split(":")
    for f in sorted(V.glob(f"*/{b}.align.json")):
        al = json.loads(f.read_text(encoding="utf-8")); t = "".join(al["characters"]); k = t.find(w)
        if k < 0: continue
        a, z = al["character_start_times_seconds"][k], al["character_end_times_seconds"][k + len(w) - 1]
        print(b, w, f.parent.name.ljust(5), f"{a:5.2f}–{z:5.2f}  dài {z-a:4.2f}s")
