# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "pillow", "scipy"]
# ///
# Ghép nét cười của anh sinh viên (ep46 anh_voi.png) lên dáng mắt mở to, mày nhướng (ep46 anh_hut.png), bỏ giọt mồ hôi:
# ra nét mặt vui, thân thiện cho cảnh "chia sẻ đến bạn bè" — hai ảnh cùng nhân vật, cùng dáng; ghép bằng mã, không vẽ mới.
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/_cong_cu/anh_cuoi.py
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.stdout.reconfigure(encoding="utf-8")
C = Path("projects/meo_ham_hoc/episodes/ep46_on_thi_tu_hoi/assets/cast")
hut = np.array(Image.open(C / "anh_hut.png").convert("RGBA")).astype(float)
voi = Image.open(C / "anh_voi.png").convert("RGBA")
da = np.median(hut[300:312, 255:300, :3].reshape(-1, 3), 0)                       # màu da quanh miệng của ảnh gốc
hut[272:308, 304:338, :3] = da                                                    # xóa miệng chữ "o"
# giọt mồ hôi: phần trắng + viền nâu quanh nó (không đụng tóc, tai)
lab, n = nd.label(hut[..., :3].min(-1) > 225)
k = lab[253, 192]; giot = nd.binary_dilation(lab == k, iterations=13)
hh, ww = np.mgrid[0:hut.shape[0], 0:hut.shape[1]]
ma = (hut[..., 0] > 200) & (hut[..., 1] < 120)                                   # má hồng: giữ
giot &= (ww > 172) & (hh > 239) & ~nd.binary_dilation(ma, iterations=1)
giot |= (ww >= 184) & (ww <= 204) & (hh >= 230) & (hh <= 240)                        # chóp giọt chạm chân tóc
hut[giot, :3] = da
# miệng cười: cắt quanh miệng, thu 0,955 lần, chỉ lấy điểm khác màu da
m = voi.crop((272, 262, 354, 322)); m = m.resize((round(m.width * 0.955), round(m.height * 0.955)), Image.LANCZOS)
q = np.array(m).astype(float); dav = np.median(q[2:6, 2:-2, :3].reshape(-1, 3), 0)
khac = np.abs(q[..., :3] - dav).max(-1); a = np.clip((khac - 14) / 30, 0, 1)
a = np.maximum(a, nd.binary_fill_holes(a > 0.5).astype(float)); a[:2] = a[-2:] = 0; a[:, :2] = a[:, -2:] = 0
lm, nm = nd.label(a > 0.05); a[lm != 1 + int(np.argmax(nd.sum(a > 0.05, lm, range(1, nm + 1))))] = 0      # chỉ giữ cái miệng, bỏ mép mũi lọt vào
x0, y0 = round(304 - (312.5 - 272) * 0.955), round(294 - (293.5 - 262) * 0.955)
r = hut[y0:y0 + q.shape[0], x0:x0 + q.shape[1], :3]
r[:] = r * (1 - a[..., None]) + q[..., :3] * a[..., None]
dst = Path("projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/cast/anh_cuoi.png")
Image.fromarray(np.clip(hut, 0, 255).astype(np.uint8), "RGBA").save(dst)
print("da", da, dav, "→", dst.name, hut.shape[:2])
