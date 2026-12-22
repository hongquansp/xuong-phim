# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy", "pillow", "scipy"]
# ///
# Đổi phong bao đỏ trên tay người đàn ông (ep46 bo_trao.png) thành điện thoại có nút phát video — tô lại màu bằng mã, không vẽ mới.
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/_cong_cu/dien_thoai.py
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
sys.stdout.reconfigure(encoding="utf-8")
E = Path("projects/meo_ham_hoc/episodes")
im = Image.open(E / "ep46_on_thi_tu_hoi/assets/cast/bo_trao.png").convert("RGBA")
a = np.array(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
H, W = r.shape
TL, TR, BR, BL = (381, 265), (498, 273), (484, 448), (366, 441)      # khung phong bao trong viền nâu (đo trên ảnh 504×778)
q = Image.new("L", (W, H), 0); ImageDraw.Draw(q).polygon([TL, TR, BR, BL], fill=255)
trong = np.array(q) > 0
yy = np.arange(H)[:, None] * np.ones((1, W))
nau = r + g + b < 260                                                   # nét viền nâu sẫm: giữ
da = (yy > 404) & (g > 120) & (r > 200)                                 # bàn tay (chỉ ở phần dưới): giữ
da = nd.binary_dilation(nd.binary_opening(da, iterations=2), iterations=3)
m = trong & ~nau & ~da
do = (r > 150) & (g < 110) & (b < 95) & (yy > 262) & (np.arange(W)[None, :] > 362)   # viền đỏ sót sát nét nâu
m |= do & (yy < 452)
out = np.array(im); out[m, :3] = (47, 52, 62)
Z = 4
ov = Image.new("RGBA", (W * Z, H * Z), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
def P(u, v):  # u, v 0–1 trong khung nghiêng
    x = (TL[0] * (1 - u) + TR[0] * u) * (1 - v) + (BL[0] * (1 - u) + BR[0] * u) * v
    y = (TL[1] * (1 - u) + TR[1] * u) * (1 - v) + (BL[1] * (1 - u) + BR[1] * u) * v
    return (x * Z, y * Z)
d.polygon([P(0.1, 0.08), P(0.9, 0.08), P(0.9, 0.84), P(0.1, 0.84)], fill=(246, 170, 62, 255))      # màn hình màu tường xưởng mộc
d.polygon([P(0.3, 0.26), P(0.78, 0.45), P(0.3, 0.64)], fill=(255, 255, 255, 255), outline=(43, 20, 8, 255), width=5 * Z)
ov = np.array(ov.resize((W, H), Image.LANCZOS)); ov[..., 3] = np.where(m, ov[..., 3], 0)              # không đè lên ngón tay, nét viền
res = Image.fromarray(out.astype(np.uint8), "RGBA"); res.alpha_composite(Image.fromarray(ov, "RGBA"))
dst = E / "ep49_con_ran_va_cai_cua/assets/cast/nguoi_dua_may.png"; res.save(dst)
print(f"{int(m.sum())} điểm ảnh đổi màu → {dst.name}")
