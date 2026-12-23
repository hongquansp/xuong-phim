# Thử Blender: khủng long bạo chúa đấu voi ma mút (2026-12-23)

Cảnh 9 giây, 1080×1920, 30 fps, dựng hoàn toàn bằng mã trong Blender 4.5.10 LTS (EEVEE). Bản xem: `assets/tran_dau.mp4` (không commit).

- `build.py` dựng cảnh → `assets/tran_dau.blend`; `full.py` xuất khung hình vào `assets/fr/`; `snd.py <tệp.wav>` tổng hợp tiếng.
- Chạy: `blender -b -Y --factory-startup -P build.py`, rồi `blender -b -Y assets/tran_dau.blend -P full.py`; ghép bằng ffmpeg (tiếng hạ 3,2 dB → khoảng −14 LUFS).
- Thời gian xuất đo trên Quadro P620: 270 khung trong 459 giây, khoảng 1,7 giây mỗi khung.
- Mô hình (CC0, tải lại nếu `assets/` trống): khủng long https://quaternius.itch.io/animated-lowpoly-dinosaurs (giải nén vào `assets/dl_trex/`) · voi https://rkuhlf-assets.itch.io/ice-age (vào `assets/dl_mam/`). Lông, mắt, tai voi do mã thêm.
- Hai loài không sống cùng thời (cách nhau hơn 60 triệu năm): nếu đăng phải nói rõ là giả định.
