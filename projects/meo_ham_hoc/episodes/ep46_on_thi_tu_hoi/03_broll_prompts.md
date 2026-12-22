# Prompt B-roll — ep46_on_thi_tu_hoi

> **File xuất tự động** từ `03_storyboard.json` bằng `studio.mjs export-prompts` — không sửa tay. Muốn đổi prompt: sửa storyboard rồi xuất lại.
> Storyboard: gate **review** · timing measured · 1080×1920

Tổng 1 asset cần chuẩn bị: ai_image ×1

> ⚠ **Chưa qua chốt G3** — chưa tạo ảnh/video (tốn credit) cho tới khi chủ kênh duyệt storyboard.

## S001 + S002 + S003 + S006 + S007 + S008 + S010 + S011 + S020 · ai_image · other · 9:16

- **Cảnh:** S001 (00:00, 2s), S002 (00:02, 1.2s), S003 (00:03, 0.9s), S006 (00:07, 1.667s), S007 (00:09, 1.967s), S008 (00:11, 0.967s), S010 (00:13, 0.867s), S011 (00:14, 2.167s), S020 (00:30, 1.167s)
- **File đích:** `assets/broll/P03_phong_khach_chu_nhat.png` · **Trạng thái:** generated
- **Chuyển động trong dựng:** static · **Chữ trên hình (thêm trong Remotion):** 14 lần · gấp sách
- **Lời đọc lúc này:** Ôn thi, anh trai đọc bài mười bốn lần,
- **Giấy phép:** Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (dùng lại nền ep33/ep42)

```text
[Dùng lại ảnh đã vẽ của ep33 (bản chép ở ep42) — không vẽ lại] Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference images. Camera: medium shot, slightly high angle. A cozy modern Vietnamese apartment living room on a sunny lazy Sunday morning: a big soft mustard-yellow sofa in the center with two plump cushions, completely empty and ready for a character to lie on it later; a small round wooden coffee table with a glass of iced tea, a potted monstera plant, warm golden sunlight streaming through a window with light curtains, a few soft toys. Cheerful and relaxed. No calendar, no screens with content, no posters, no writing anywhere. Keep the important content inside the central 80% of the width; keep the lowest 20% of the frame calm and simple. No people, no characters, no animals, no text, no letters, no numbers, no hieroglyphs, no symbols, no flags with symbols, no watermark, no logo, no blood.
```

Negative: `people, human characters, animals, text, letters, numbers, digits, labels with writing, screen content, logos, watermark, photorealistic, blood`

## Nhân vật & đồ vật tách lớp (anim_scene) — 18 ảnh

> Prompt các tờ tư thế (vẽ trên nền một màu rồi tách bằng `pipelines/cutout.py`): xem `03_cast_prompts.md`.

| Ảnh | Dùng ở cảnh |
|---|---|
| `assets/cast/anh_hut.png` | S007, S010 |
| `assets/cast/anh_lat_sach.png` | S001, S003, S020 |
| `assets/cast/anh_om_dau.png` | S011 |
| `assets/cast/anh_voi.png` | S007 |
| `assets/cast/bo_giat.png` | S007, S008 |
| `assets/cast/bo_gio_li_xi.png` | S001, S003, S007, S020 |
| `assets/cast/bo_trao.png` | S011 |
| `assets/cast/bo_vui.png` | S011 |
| `assets/cast/em_chia_giay.png` | S020 |
| `assets/cast/em_gap_sach.png` | S001, S010, S011 |
| `assets/cast/em_gio_li_xi.png` | S011 |
| `assets/cast/em_sach_dau.png` | S002, S003 |
| `assets/cast/giay_trang.png` | S006 |
| `assets/cast/ngon_cai.png` | S015 |
| `assets/cast/sach_gap_but.png` | S014, S015, S016, S017, S018 |
| `assets/cast/sach_mo.png` | S014, S015, S016, S017, S018 |
| `assets/cast/the_coc.png` | S005, S019 |
| `assets/cast/the_ngo_quyen.png` | S004, S005, S019 |
