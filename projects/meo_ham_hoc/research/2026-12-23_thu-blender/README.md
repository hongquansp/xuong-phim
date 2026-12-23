# Thử Blender: khủng long bạo chúa đấu voi ma mút (2026-12-23)

Cảnh 9 giây, 1080×1920, 30 fps, dựng hoàn toàn bằng mã trong Blender 4.5.10 LTS (EEVEE). Bản xem: `assets/tran_dau.mp4` (không commit).

- `build.py` dựng cảnh → `assets/tran_dau.blend`; `full.py` xuất khung hình vào `assets/fr/`; `snd.py <tệp.wav>` tổng hợp tiếng.
- Chạy: `blender -b -Y --factory-startup -P build.py`, rồi `blender -b -Y assets/tran_dau.blend -P full.py`; ghép bằng ffmpeg (tiếng hạ 3,2 dB → khoảng −14 LUFS).
- Thời gian xuất đo trên Quadro P620: 270 khung trong 459 giây, khoảng 1,7 giây mỗi khung.
- Mô hình (CC0, tải lại nếu `assets/` trống): khủng long https://quaternius.itch.io/animated-lowpoly-dinosaurs (giải nén vào `assets/dl_trex/`) · voi https://rkuhlf-assets.itch.io/ice-age (vào `assets/dl_mam/`). Lông, mắt, tai voi do mã thêm.
- Hai loài không sống cùng thời (cách nhau hơn 60 triệu năm): nếu đăng phải nói rõ là giả định.

## Bản 2 (2026-12-23): hoàn thiện vật lý, hiệu ứng, hình, tiếng

Bản xem: `assets/tran_dau_v2.mp4` (14,3 giây, 430 khung; xuất 1.501 giây trên Quadro P620, khoảng 3,5 giây mỗi khung). Chỉ là mẫu thử kỹ thuật, chủ kênh không định đăng.

- `ghep.py` ghép phần bối cảnh của `build.py` với `v2_sau.py` → `build2.py` (tệp sinh ra) → `assets/tran_dau_v2.blend`; `kiem.py` xuất khung kiểm 40%; `full.py` xuất vào `assets/fr2/`; `snd2.py` phối tiếng theo `assets/moc.json`.
- Dùng lại được: đồng hồ `SIM` (quay chậm thì trọng lực cũng chậm theo), quỹ đạo ném xiên 9,8 m/s² + nảy + trượt ma sát, đo lưới từng khung để bàn chân chạm đất, bụi tuyết mềm, dấu chân, rung máy theo cú va.
- Tiếng: khủng long từ gói CC0 https://opengameart.org/content/t-rex-calls (`t-rex_calls_0.mp3`); còn lại lấy từ kho hiệu ứng, nhạc ElevenLabs của các tập ep02, ep22, ep25, ep28, ep30, ep31, ep37.
