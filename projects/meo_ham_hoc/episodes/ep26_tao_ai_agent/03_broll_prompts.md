# Prompt B-roll — ep26_tao_ai_agent

> **File xuất tự động** từ `03_storyboard.json` bằng `studio.mjs export-prompts` — không sửa tay. Muốn đổi prompt: sửa storyboard rồi xuất lại.
> Storyboard: gate **review** · timing measured · 1080×1920

Tổng 2 asset cần chuẩn bị: ai_image ×2

> ⚠ **Chưa qua chốt G3** — chưa tạo ảnh/video (tốn credit) cho tới khi chủ kênh duyệt storyboard.

## S001 + S002 + S003 + S004 + S005 + S006 + S007 + S008 + S009 + S010 + S011 + S012 + S013 + S014 + S015 + S016 + S017 + S018 + S019 + S022 + S023 + S024 + S025 + S026 + S027 + S028 + S029 + S030 · ai_image · other · 9:16

- **Cảnh:** S001 (00:00, 1.333s), S002 (00:01, 1.233s), S003 (00:02, 1.6s), S004 (00:04, 3.1s), S005 (00:07, 0.767s), S006 (00:08, 1.733s), S007 (00:09, 2.1s), S008 (00:11, 2.7s), S009 (00:14, 1.6s), S010 (00:16, 2.9s), S011 (00:19, 3.033s), S012 (00:22, 2.233s), S013 (00:24, 2.233s), S014 (00:26, 2.333s), S015 (00:28, 1.667s), S016 (00:30, 1.433s), S017 (00:32, 3.2s), S018 (00:35, 1.967s), S019 (00:37, 1.433s), S022 (00:43, 1.567s), S023 (00:45, 2.3s), S024 (00:47, 1s), S025 (00:48, 2.133s), S026 (00:50, 1.3s), S027 (00:51, 3.067s), S028 (00:55, 2.767s), S029 (00:57, 3.367s), S030 (01:01, 3.867s)
- **File đích:** `assets/broll/nen_phong.png` · **Trạng thái:** todo
- **Chuyển động trong dựng:** slow_zoom_in · **Chữ trên hình (thêm trong Remotion):** —
- **Lời đọc lúc này:** Bạn muốn AI tự
- **Giấy phép:** tự tạo bằng AI (Codex/ChatGPT)

```text
Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination). Eye-level, straight-on medium-wide view of a cozy small modern home office, framed like a fixed cutaway stage set. Back wall in warm cream with a big window in the upper-left (bright blue daytime sky with a few soft white clouds) and a small flat TV mounted on the wall in the upper-right, switched off (plain black screen). LEFT HALF: a light wooden desk; on it a LARGE computer monitor turned three-quarters toward the viewer so its screen is clearly visible and plain dark grey, empty (the screen spans roughly from 8% to 48% of the width and from 34% to 55% of the height), a keyboard, a small desk lamp, and a small white receipt printer at the front-right corner of the desk with an empty paper slot. RIGHT HALF: an open patch of warm wooden floor beside the desk with a soft round teal rug, completely empty, ready for a small character to be added later (it will stand on the rug, about one third of the frame tall, feet at about 74% of the frame height). Keep every important object inside the central 80% of the width and between 12% and 76% of the height; the lowest 20% is plain floor. Warm cheerful morning light. No people, no characters, no animals, no text, no letters, no numbers, no flags with symbols, no watermark, no logo, no blood. No robots, no brand marks on any device.
```

Negative: `people, characters, animals, robots, text, letters, numbers, flags, watermark, logo, brand marks, blood`

## S020 + S021 · ai_image · other · 9:16

- **Cảnh:** S020 (00:38, 2.533s), S021 (00:41, 2.5s)
- **File đích:** `assets/broll/nen_tin.png` · **Trạng thái:** todo
- **Chuyển động trong dựng:** slow_zoom_in · **Chữ trên hình (thêm trong Remotion):** CHUYỆN THẬT · 2025
- **Lời đọc lúc này:** một AI agent được dặn không sửa gì,
- **Giấy phép:** tự tạo bằng AI (Codex/ChatGPT)

```text
Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference image. Eye-level medium-wide view of a cold blue-lit records room in an office: on the LEFT a tall row of grey metal filing cabinets with EVERY drawer pulled open and completely EMPTY, a few blank white sheets of paper drifting in the air; in the CENTER a small waist-high control console with one BIG round glossy red push button on top (plain, no symbol), the console front is a plain flat panel; on the back wall, high up, two hanging square signboards each showing only a simple white snowflake icon on a pale-blue background; cold blue light with a red warning glow around the button. RIGHT of the console: empty floor, ready for a small character to be added later (feet at about 74% of the frame height). Keep important objects between 12% and 76% of the height. No people, no characters, no animals, no text, no letters, no numbers, no flags with symbols, no watermark, no logo, no blood. No robots.
```

Negative: `people, characters, animals, robots, text, letters, numbers, flags, watermark, logo, brand marks, blood`

## Nhân vật & đồ vật tách lớp (anim_scene) — 22 ảnh

> Prompt các tờ tư thế (vẽ trên nền một màu rồi tách bằng `pipelines/cutout.py`): xem `03_cast_prompts.md`.

| Ảnh | Dùng ở cảnh |
|---|---|
| `assets/cast/banh_rang.png` | S009, S010, S011, S012, S013, S015, S016, S017, S018, S019, S022, S023, S024, S025, S026, S027, S028, S029, S030 |
| `assets/cast/cong_dong.png` | S022, S023, S024, S028 |
| `assets/cast/cong_mo.png` | S024, S025, S026, S028, S029, S030 |
| `assets/cast/dong_ho.png` | S027, S028, S029, S030 |
| `assets/cast/dong_xu.png` | S015 |
| `assets/cast/kim.png` | S027, S028, S029, S030 |
| `assets/cast/mat_trang.png` | S025 |
| `assets/cast/may_bay.png` | S002 |
| `assets/cast/rb_kinh_giat_minh.png` | S019 |
| `assets/cast/rb_kinh_met.png` | S026, S027 |
| `assets/cast/rb_kinh_ve.png` | S028, S029, S030 |
| `assets/cast/rb_kinh.png` | S016, S017, S018, S022, S023, S024, S025, S027, S028 |
| `assets/cast/rb_nhun_vai.png` | S005 |
| `assets/cast/rb_so_tra_tien.png` | S015, S020, S021 |
| `assets/cast/rb_so_vui.png` | S012, S013, S016 |
| `assets/cast/rb_tay_boi_roi.png` | S008, S009, S011, S012 |
| `assets/cast/rb_tay_vui.png` | S006, S007, S008, S009, S010, S011 |
| `assets/cast/rb_tron.png` | S001, S002, S003, S004, S005, S006 |
| `assets/cast/tay_dap.png` | S001 |
| `assets/cast/tay_dau_duyet.png` | S024, S028, S030 |
| `assets/cast/tay_tua_vit.png` | S006, S009, S012, S016, S022, S027 |
| `assets/cast/ve.png` | S028 |
