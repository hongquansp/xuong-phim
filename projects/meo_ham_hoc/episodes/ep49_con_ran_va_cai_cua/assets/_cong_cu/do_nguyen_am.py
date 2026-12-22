# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
"""Đo cộng hưởng (F1, F2) của nguyên âm trong chữ 'Nhưng' ở các lượt đọc, so với chữ có vần 'ưng' và vần 'ên' của cùng giọng."""
import json, subprocess, sys, numpy as np
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
T = Path("projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/voice/_takes")
FS = 10000
def load(p): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",str(p),"-ac","1","-ar",str(FS),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).astype(float)
def chars(p):
    d = json.loads(Path(p).read_text(encoding="utf-8"))
    d = d.get("alignment", d)
    c = d.get("characters"); s = d.get("character_start_times_seconds"); e = d.get("character_end_times_seconds")
    return c, s, e
def tim(p, tu, lan=0):
    c, s, e = chars(p); t = "".join(c).lower(); i = -1
    for _ in range(lan+1): i = t.find(tu.lower(), i+1)
    if i < 0: return None
    return s[i], e[i+len(tu)-1]
def fm(x, order=12):
    x = np.append(x[0], x[1:]-0.97*x[:-1])*np.hamming(len(x))
    r = np.correlate(x, x, "full")[len(x)-1:len(x)+order]
    if r[0] <= 0: return []
    R = np.array([[r[abs(i-j)] for j in range(order)] for i in range(order)]) + np.eye(order)*r[0]*1e-6
    a = np.linalg.solve(R, r[1:order+1]); rt = np.roots(np.concatenate([[1], -a])); rt = rt[np.imag(rt) > 0.01]
    f = np.angle(rt)*FS/(2*np.pi); b = -FS/np.pi*np.log(np.abs(rt)); k = np.argsort(f)
    return [f[i] for i in k if b[i] < 500 and f[i] > 180]
def do(ten, p, tu, lan=0):
    m = Path(p); al = m.with_suffix(".align.json")
    if not m.exists() or not al.exists(): print(f"{ten:26} thiếu file"); return
    w = tim(al, tu, lan)
    if not w: print(f"{ten:26} không thấy '{tu}'"); return
    x = load(m); t0, t1 = w; out = []
    n = int(0.03*FS); L = max(6, int((t1-t0)/0.012))
    for k in range(L):
        t = t0 + (t1-t0)*k/(L-1); i = int(t*FS)-n//2
        if i < 0 or i+n > len(x): continue
        seg = x[i:i+n]; rms = 20*np.log10(np.sqrt((seg**2).mean())+1e-9); f = fm(seg)
        out.append((t-t0, rms, f[:3]))
    top = max(o[1] for o in out)
    giua = [o for o in out if o[1] > top-8]
    f2 = [f[1] for _,_,f in giua if len(f) > 1]; f1 = [f[0] for _,_,f in giua if f]
    duong = " ".join(f"{f[1]:.0f}" if len(f) > 1 else "—" for _,_,f in out)
    print(f"{ten:26} {t0:5.2f}–{t1:5.2f}s F1 {np.median(f1):4.0f} F2 {np.median(f2):4.0f} | F2 theo thời gian: {duong}")
for l in ("c11","c7","c104","s11","s7","s104"): do(f"Nhưng · lượt {l}", T/l/"B03.mp3", "nhưng")
print("— chữ đối chiếu, cùng giọng —")
for l in ("s104","s11","s7"):
    do(f"chừng (ưng) · {l}", T/l/"B09.mp3", "chừng"); do(f"lên (ên) · {l}", T/l/"B02.mp3", "lên")
do("đừng (ưng) · s7", T/"s7"/"B13.mp3", "đừng"); do("đến (ên) · s11", T/"s11"/"B14.mp3", "đến")
