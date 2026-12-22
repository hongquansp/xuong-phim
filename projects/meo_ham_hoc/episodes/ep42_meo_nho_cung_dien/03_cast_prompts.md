---
ep_id: ep42_meo_nho_cung_dien
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-18
---

# Ảnh tách lớp — ep42_meo_nho_cung_dien

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Tham chiếu: `ref` = `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` (tờ nhân vật chuẩn của kênh), `ref33` = `episodes/ep33_con_so_142857/assets/cast/_goc/C1.png` (cậu bé của ep33 — giữ cùng khuôn mặt, đổi sang quần áo ở nhà). Tách: `uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>`.
>
> - **Bố, cậu bé, anh trai** là nhân vật hư cấu (chuyện minh họa), không giống người thật.
> - **Đồ vật** không có mặt, nhãn để trống (không chữ, không thương hiệu).
> - **Máy tự dựng, không cần vẽ:** đường đi và số thứ tự trên sơ đồ nhà, 10 ô "?", thẻ 4/10, con dấu THUA, dấu ✓, thẻ 10/10, chữ CUNG ĐIỆN TRÍ NHỚ, chữ nhỏ "Chuyện minh họa".

## C1 — Bố (đọc danh sách · vỗ tay) + xe đạp đỏ (3 hình) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `bo_doc.png` — bố đứng giơ tờ giấy đọc to | S001, S003, S014 |
| 2 | `bo_vui.png` — bố cười vỗ tay | S018 |
| 3 | `xe_dap.png` — xe đạp đỏ mới, nơ thắt trên tay lái | S001 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in both poses — THE FATHER: a friendly Vietnamese dad of about 40, warm medium-tan skin, short neat black hair, a small friendly smile, a plain light-blue short-sleeved polo shirt (no logo), grey trousers, dark slippers. Generic face, no likeness of any real person.
Pose 1: standing, front three-quarter view facing RIGHT, holding up a sheet of white paper in one hand at chest height and reading it aloud, the other hand raised with one finger up like counting, eyebrows raised, mouth open — lively. The paper is plain: no writing visible. Pose 2: standing, front view, clapping his mitten hands happily, big proud smile, eyes curved with joy.
Object 3: A shiny brand-new RED kids bicycle with a big red-and-white gift ribbon bow tied on the handlebar, black tires, a small basket in front, standing on its kickstand, side view facing right — same flat 2D style and thick dark-brown outline.
Draw the 2 poses and the bicycle side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Cậu bé ngồi (háo hức · chóng mặt · buồn) (3 hình) · `assets/cast/_goc/C2.png` · `--parts 3` · tham chiếu: ref33 C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `be_ngoi.png` — ngồi, mắt sáng háo hức | S001, S002, S004, S014 |
| 2 | `be_choang.png` — ngồi, chóng mặt, mắt quay vòng | S005 |
| 3 | `be_buon.png` — ngồi gục vai, buồn thiu | S006, S007, S008 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all three poses — THE BOY: the SAME cheerful boy as in attached reference sheet 1 (same face, same short messy black hair with a small cowlick, same light-tan skin), about 10 years old, now in home clothes: a plain orange T-shirt and navy-blue shorts, bare feet.
All three poses are SITTING as if on a sofa (do NOT draw the sofa): seen from the front, sitting with the knees bent and the feet hanging down. Pose 1: leaning forward eagerly, both mitten hands on the knees, eyes wide and sparkling, big excited open smile. Pose 2: dizzy and confused, head tilted, eyes drawn as two small spirals, wobbly wavy mouth, one hand on the head. Pose 3: sad and defeated, shoulders slumped, head down, eyebrows tilted sadly, small frown, hands limp on the lap.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Cậu bé (nhắm mắt nhớ · đạp xe) + anh trai búng tay (3 hình) · `assets/cast/_goc/C3.png` · `--parts 3` · tham chiếu: ref33 C1 C2

| # | File | Dùng ở |
|---|---|---|
| 1 | `be_nham_mat.png` — đứng nhắm mắt, ngón tay chạm thái dương, mỉm cười | S016 |
| 2 | `be_dap_xe.png` — đạp xe đạp đỏ, một tay giơ cao reo | S018 |
| 3 | `anh_bung_tay.png` — anh trai đứng búng tay, nháy mắt tự tin | S008 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1 — THE BOY: the SAME cheerful boy as in attached reference sheet 1 (same face, same short messy black hair with a small cowlick, same light-tan skin), about 10 years old, now in home clothes: a plain orange T-shirt and navy-blue shorts, bare feet. Standing, front view, eyes CLOSED (two calm curved lines), one mitten fingertip touching his temple, a small confident smile — remembering. Pose 2 — the SAME boy riding the red bicycle shown in attached reference sheet 2 (same red frame, same red-and-white bow on the handlebar), side view facing RIGHT, one hand on the handlebar and the other arm raised high in victory, mouth wide open cheering. Pose 3 — THE BIG BROTHER: a Vietnamese teenage boy of about 16, taller than the boy, warm tan skin, short black hair neatly swept to one side, thin round glasses, a plain green hoodie (no logo) and grey shorts. Generic face, no likeness of any real person. Standing, front three-quarter view facing LEFT, one hand raised snapping his fingers, winking one eye with a confident grin, the other hand in the hoodie pocket.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## O1 — 10 món lần một (10 hình) · `assets/cast/_goc/O1.png` · `--parts 10` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `trung.png` — quả trứng gà | S004, S005, S006, S010, S020 |
| 2 | `nuoc_mam.png` — chai nước mắm | S004, S005, S006, S009, S010, S020 |
| 3 | `chuoi.png` — quả chuối | S004, S005, S006, S010, S020 |
| 4 | `banh_mi.png` — ổ bánh mì | S004, S005, S006, S020 |
| 5 | `xa_phong.png` — bánh xà phòng | S004, S005, S006, S020 |
| 6 | `but.png` — cây bút bi | S004, S005, S006, S020 |
| 7 | `keo.png` — cái kéo | S004, S005, S006, S020 |
| 8 | `sua.png` — hộp sữa | S005, S006, S020 |
| 9 | `choi.png` — cái chổi | S005, S006, S020 |
| 10 | `den_pin.png` — đèn pin | S005, S006, S020 |

```
Create one image: a sticker sheet of household objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, about the same size as each other, arranged in 2 rows of 5 with wide clear gaps.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between objects, 16:9 horizontal.
Avoid: text, letters, numbers or writing on any object (labels are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.
Row 1, left to right: a white chicken egg; a tall glass bottle of amber-brown fish sauce with a red cap and a plain blank cream label; a bright yellow banana; a golden Vietnamese baguette (banh mi); a pale-green bar of soap with a few bubbles.
Row 2, left to right: a blue ballpoint pen; a pair of scissors with red handles; a small milk carton with a plain blank light-blue label; a Vietnamese soft grass broom with a bamboo handle; a yellow flashlight with a small light beam.
```

## O2 — 10 món mới của lần hai (10 hình) · `assets/cast/_goc/O2.png` · `--parts 10` · tham chiếu: O1

| # | File | Dùng ở |
|---|---|---|
| 1 | `dep.png` — dép tổ ong | S014, S015, S017 |
| 2 | `o.png` — cái ô | S014, S015, S017 |
| 3 | `goi.png` — cái gối | S014, S015, S017 |
| 4 | `tao.png` — quả táo | S014, S015, S017 |
| 5 | `noi_com.png` — nồi cơm điện | S014, S015, S017 |
| 6 | `bong.png` — quả bóng | S014, S015, S017 |
| 7 | `mu.png` — mũ bảo hiểm | S014, S015, S017 |
| 8 | `coc.png` — cái cốc | S014, S015, S017 |
| 9 | `dong_ho.png` — đồng hồ báo thức | S014, S015, S017 |
| 10 | `ban_chai.png` — bàn chải đánh răng | S014, S015, S017 |

```
Create one image: a sticker sheet of household objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, about the same size as each other, arranged in 2 rows of 5 with wide clear gaps.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between objects, 16:9 horizontal.
Avoid: text, letters, numbers or writing on any object (labels are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.
Row 1, left to right: a light-blue plastic sandal with a honeycomb pattern of holes; a closed red umbrella with a curved handle; a fluffy white pillow; a shiny red apple with a green leaf; a small white rice cooker with a lid.
Row 2, left to right: an orange-and-white ball; a yellow motorbike half-helmet; a green mug; a round red twin-bell alarm clock whose face shows only simple tick marks and two hands (no numbers); a toothbrush with a turquoise handle.
```

