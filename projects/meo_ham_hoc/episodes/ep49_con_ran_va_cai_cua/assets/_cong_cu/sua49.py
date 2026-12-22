# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy", "pillow"]
# ///
# Sửa vết màu lỗi nhỏ trên tờ nhân vật do Codex vẽ (bản gốc còn ở assets/broll/_goc/<mã>_codex.png) — chạy trước khi tách lớp.
#   C6 hình 2: cẳng tay phải bị lẫn màu nền hồng → tô lại màu da · C5 hình 1: hai vệt xám nhòe trên áo → tô lại màu áo
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/_cong_cu/sua49.py
import numpy as np
from PIL import Image
G = "projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/cast/_goc/"
OUT = np.array([45, 14, 4], float)          # màu nét viền
def mau(a, x, y, r=3): return np.median(a[y - r:y + r + 1, x - r:x + r + 1].reshape(-1, 3), axis=0)
def lap(a, box, chon, moi, lo=60, hi=210):   # trong khung box, điểm nào khớp `chon` → trộn màu mới theo độ sáng của điểm (giữ nét viền mềm)
    x0, y0, x1, y1 = box; v = a[y0:y1, x0:x1]; m = chon(v)
    t = np.clip((v.max(-1) - lo) / (hi - lo), 0, 1)[..., None]
    v[m] = (OUT + (moi - OUT) * t)[m]; return int(m.sum())
c6 = np.array(Image.open(G + "C6.png").convert("RGB")).astype(float)
da = mau(c6, 770, 460)
# hồng nhạt của cẳng tay: xanh lục > 25 (nền hồng tươi có xanh lục gần 0) và xanh lam cao hơn màu da
n = lap(c6, (824, 520, 880, 558), lambda v: (v[..., 1] > 25) & (v[..., 2] > v[..., 1] + 25) & (v[..., 0] > 120), da)
Image.fromarray(c6.astype(np.uint8)).save(G + "C6.png"); print("C6: tô lại", n, "điểm · màu da", da)
c5 = np.array(Image.open(G + "C5.png").convert("RGB")).astype(float)
ao = mau(c5, 250, 620)
xam = lambda v: (np.abs(v - ao).max(-1) > 8) & (v.min(-1) > 62) & ~((v[..., 1] < 60) & (v[..., 0] > 200))
n1 = lap(c5, (200, 512, 222, 540), xam, ao, 60, 125); n2 = lap(c5, (308, 570, 328, 602), xam, ao, 60, 125)
Image.fromarray(c5.astype(np.uint8)).save(G + "C5.png"); print("C5: tô lại", n1, n2, "điểm · màu áo", ao)
# C5 hình 1: mép áo giữa tay áo và cẳng tay thiếu nét viền → kẻ thêm · C3 hình 2: con ngựa kiệt sức nằm xuống mà lại mỉm cười → xóa nụ cười, thay bằng một nét ngang hơi trễ
from PIL import ImageDraw
def ve(ten, viec, k=4):                     # vẽ ở cỡ gấp 4 rồi thu lại cho nét mềm
    im = Image.open(G + ten + ".png").convert("RGB"); to = im.resize((im.width * k, im.height * k), Image.LANCZOS); viec(ImageDraw.Draw(to), k)
    im.paste(to.resize(im.size, Image.LANCZOS)); im.save(G + ten + ".png")
NET = (45, 14, 4)
def net(d, k, pts, w):
    p = [(x * k, y * k) for x, y in pts]; d.line(p, fill=NET, width=int(w * k), joint="curve")
    for x, y in (p[0], p[-1]): r = w * k / 2; d.ellipse((x - r, y - r, x + r, y + r), fill=NET)
ve("C5", lambda d, k: net(d, k, [(323, 572), (325, 586), (328, 602)], 9))
if __import__("os").path.exists(G + "C3.png"):
    c3 = np.array(Image.open(G + "C3.png").convert("RGB")).astype(float); mom = mau(c3, 1490, 650)
    c3[664:708, 1498:1570] = mom; Image.fromarray(c3.astype(np.uint8)).save(G + "C3.png")
    ve("C3", lambda d, k: net(d, k, [(1514, 690), (1526, 685), (1540, 684), (1553, 688)], 7)); print("C3: bỏ nụ cười · màu mõm", mom)
# O1 hình 1: chỗ miệng dơi chạm chân ngựa có vệt đỏ hồng trông như máu → bỏ (luật kênh: không máu)
if __import__("os").path.exists(G + "O1.png"):
    o1 = np.array(Image.open(G + "O1.png").convert("RGB")).astype(float); chan = mau(o1, 185, 470)
    v = o1[480:504, 198:232]; do = (v[..., 0] - v[..., 1] > 78) & (v[..., 2] > v[..., 1] * 0.55) & (v[..., 0] > 95) | ((v[..., 0] > 200) & (v[..., 2] > 95) & (v[..., 1] < 215))
    xs = np.arange(198, 232)[None, :].repeat(v.shape[0], 0)
    v[do & (xs < 211)] = chan; v[do & (xs >= 211)] = NET
    Image.fromarray(o1.astype(np.uint8)).save(G + "O1.png"); print("O1: bỏ vệt đỏ", int(do.sum()), "điểm · màu chân", chan)
    o1 = np.array(Image.open(G + "O1.png").convert("RGB")).astype(float)
    v = o1[482:500, 201:213]; v[(v.max(-1) > 120) & (np.abs(v - chan).max(-1) > 6)] = chan
    v = o1[486:500, 213:233]; v[(v[..., 0] - v[..., 1] > 45) & (v[..., 1] < 62)] = NET
    Image.fromarray(o1.astype(np.uint8)).save(G + "O1.png")
