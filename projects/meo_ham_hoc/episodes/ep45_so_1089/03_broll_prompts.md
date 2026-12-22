# Prompt B-roll — ep45_so_1089

> **File xuất tự động** từ `03_storyboard.json` bằng `studio.mjs export-prompts` — không sửa tay. Muốn đổi prompt: sửa storyboard rồi xuất lại.
> Storyboard: gate **review** · timing measured · 1080×1920

Tổng 2 asset cần chuẩn bị: ai_image ×2

> ⚠ **Chưa qua chốt G3** — chưa tạo ảnh/video (tốn credit) cho tới khi chủ kênh duyệt storyboard.

## S001 + S002 + S003 + S008 + S009 + S010 + S011 + S012 + S025 · ai_image · other · 9:16

- **Cảnh:** S001 (00:00, 1.067s), S002 (00:01, 1.067s), S003 (00:02, 1.167s), S008 (00:08, 0.7s), S009 (00:08, 0.8s), S010 (00:09, 1.1s), S011 (00:10, 0.733s), S012 (00:11, 0.933s), S025 (00:29, 1.933s)
- **File đích:** `assets/broll/P03_phong_khach_chu_nhat.png` · **Trạng thái:** todo
- **Chuyển động trong dựng:** static · **Chữ trên hình (thêm trong Remotion):** —
- **Lời đọc lúc này:** Cậu bé cá với bố:
- **Giấy phép:** Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (dùng lại nền ep33)

```text
[Dùng lại ảnh đã vẽ của ep33 — không vẽ lại] Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference images. Camera: medium shot, slightly high angle. A cozy modern Vietnamese apartment living room on a sunny lazy Sunday morning: a big soft mustard-yellow sofa in the center with two plump cushions, completely empty and ready for a character to lie on it later; a small round wooden coffee table with a glass of iced tea, a potted monstera plant, warm golden sunlight streaming through a window with light curtains, a few soft toys. Cheerful and relaxed. No calendar, no screens with content, no posters, no writing anywhere. Keep the important content inside the central 80% of the width; keep the lowest 20% of the frame calm and simple. No people, no characters, no animals, no text, no letters, no numbers, no hieroglyphs, no symbols, no flags with symbols, no watermark, no logo, no blood.
```

Negative: `people, human characters, animals, text, letters, numbers, digits, labels with writing, screen content, logos, watermark, photorealistic, blood`

## S016 + S017 · ai_image · other · 9:16

- **Cảnh:** S016 (00:15, 1.867s), S017 (00:17, 1.533s)
- **File đích:** `assets/broll/P08_bon_rua_bat.png` · **Trạng thái:** todo
- **Chuyển động trong dựng:** slow_zoom_in · **Chữ trên hình (thêm trong Remotion):** —
- **Lời đọc lúc này:** Bố đeo tạp dề rửa bát cả tuần,
- **Giấy phép:** Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu

```text
Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference images. Camera: medium shot at eye level. A cozy Vietnamese apartment kitchen in the evening, the SAME warm cozy home as the attached living-room reference: a wide stainless-steel double sink set into a light wooden counter along the back wall, the counter top at about 55% of the frame height; a curved faucet with a thin gentle stream of water, soap foam in one basin, a green sponge and an empty dish rack on the left; soft mint-green tiled backsplash, a window above the sink showing a deep-blue evening sky with a few warm city lights, a warm ceiling lamp. The counter to the RIGHT of the sink is clear and empty (a tall stack of dishes will be placed there later). The floor in front of the counter is open and empty, ready for a character to stand there later. Warm cozy light, clean and cheerful. Keep the important content inside the central 80% of the width; keep the lowest 20% of the frame calm and simple. No people, no human characters, no animals, no text, no letters, no numbers, no symbols, no screen content, no watermark, no logo, no blood.
```

Negative: `people, human characters, animals, text, letters, numbers, digits, labels with writing, screen content, logos, watermark, photorealistic, blood`

## Nhân vật & đồ vật tách lớp (anim_scene) — 13 ảnh

> Prompt các tờ tư thế (vẽ trên nền một màu rồi tách bằng `pipelines/cutout.py`): xem `03_cast_prompts.md`.

| Ảnh | Dùng ở cảnh |
|---|---|
| `assets/cast/bat.png` | S010 |
| `assets/cast/be_cuoi.png` | S017 |
| `assets/cast/be_dap_giay.png` | S001, S002, S025 |
| `assets/cast/be_gio_giay.png` | S008, S011 |
| `assets/cast/bo_ha_hoc.png` | S011 |
| `assets/cast/bo_ngoi_but.png` | S001, S002, S025 |
| `assets/cast/bo_tap_de.png` | S003, S016, S017 |
| `assets/cast/bo_viet.png` | S012 |
| `assets/cast/bong_bong.png` | S001, S002, S003, S017 |
| `assets/cast/but.png` | S001, S002, S004, S025 |
| `assets/cast/chong_bat.png` | S001, S003, S016 |
| `assets/cast/giay_trang.png` | S001, S002, S012, S025 |
| `assets/cast/giay_up.png` | S001, S002, S025 |
