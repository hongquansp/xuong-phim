# /// script
# requires-python = ">=3.12"
# dependencies = ["pillow"]
# ///
# Kim giờ, kim phút cho cảnh đồng hồ (ảnh trong suốt; cạnh dưới ở giữa = tâm quay, pivot [0.5, 1]; chốt giữa mặt đồng hồ che gốc kim)
from PIL import Image, ImageDraw
O = "projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card/assets/cast/"
def kim(name, w, h, base, tip):
    k = 4; W, H = w * k, h * k; im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    cx = W / 2
    # thân thon dần, đầu nhọn hình mũi giáo; gốc tròn ở đáy
    body = [(cx - base * k, H - 2 * k), (cx - base * 0.55 * k, tip * k), (cx - base * 1.9 * k, tip * k), (cx, 2 * k), (cx + base * 1.9 * k, tip * k), (cx + base * 0.55 * k, tip * k), (cx + base * k, H - 2 * k)]
    d.polygon(body, fill=(43, 28, 20, 255), outline=(43, 28, 20, 255))
    r = 0  # gốc kim = đúng tâm quay ở cạnh dưới; chốt đồng thau của mặt đồng hồ che gốc
    # vệt sáng mảnh giữa thân như sơn bóng
    d.line([(cx, H - 8 * k), (cx, tip * k + 6 * k)], fill=(120, 92, 70, 255), width=max(2, int(base * 0.35 * k)))
    im.resize((w, h), Image.LANCZOS).save(O + name + ".png"); print(name, w, h)
kim("kim_phut", 64, 620, 9, 150)
kim("kim_gio", 80, 430, 12, 120)
