---
ep_id: ep18_the_chien_1
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-09
---

# Ảnh tách lớp — ep18_the_chien_1

> Vẽ bằng **Codex** (cùng cách ep13–ep17: vẽ trước G3 theo lời duyệt G2). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Ảnh tham chiếu `-i`: tờ nhân vật ep13 (`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`) và tờ C1 của ep17. Tách bằng `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Không vẽ lãnh đạo** (brief mục 6): mọi nhân vật là người thường chung chung — lính hai phe phân biệt bằng màu quân phục, **không phù hiệu, không cờ, không mũ có chóp nhọn hay huy hiệu**; người Việt (lính thợ, lính, nông dân) mặc theo tư liệu (áo lao công, áo lính kaki, áo nâu, nón lá). Không súng chĩa vào ai.
>
> **Lớp dựng bằng máy:** chữ trên tờ lịch, tấm séc, bức điện, biển số "A III 118", dấu "GIAI THOẠI", danh sách 8 điểm — Pillow/Remotion, không để AI vẽ chữ.

## C1 — Lính hai phe năm 1914–1918 (4 tư thế) · `assets/cast/_goc/C1.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `linh_hiep_uoc_vay.png` — lính phe Hiệp ước (áo kaki nâu vàng, mũ vải mềm), đứng vẫy tay, cười | ga tàu 1914 |
| 2 | `linh_lien_minh_vay.png` — lính phe Liên minh (áo xám xanh lá nhạt, mũ vải tròn không huy hiệu), đứng vẫy tay, cười | ga tàu 1914 |
| 3 | `linh_hiep_uoc_buoc.png` — lính phe Hiệp ước bước sang phải, ba lô sau lưng, súng đeo vai nòng chỉ lên trời | ga tàu, đường hào |
| 4 | `linh_lien_minh_buoc.png` — lính phe Liên minh bước sang trái, ba lô sau lưng, súng đeo vai nòng chỉ lên trời | ga tàu |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful horizontal history video about the First World War. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Generic young soldiers of 1914 (generic faces, no likeness of any real person), plain uniforms with NO badges, NO emblems, NO insignia, NO spikes on helmets. Pose 1: a soldier in a khaki-brown tunic and trousers with a soft khaki peaked cap, standing and waving one hand happily, big hopeful smile. Pose 2: a different soldier in a pale grey-green tunic and trousers with a round soft grey-green cap (no badge), standing and waving one hand happily, big hopeful smile. Pose 3: the khaki soldier from pose 1, full body, walking toward the right, a backpack on his back and a rifle slung on his shoulder with the barrel pointing straight up (not aimed), determined face. Pose 4: the grey-green soldier from pose 2, full body, walking toward the LEFT, a backpack on his back and a rifle slung on his shoulder with the barrel pointing straight up (not aimed), determined face.
Draw the 4 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, badges, emblems, flags, crosses, eagles, spiked helmets, guns pointed at anyone, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Người Việt sang Pháp 1915–1919 (4 tư thế) · `assets/cast/_goc/C2.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `nong_dan_xep_hang.png` — nông dân Việt áo nâu, nón lá, tay nải, đứng nghiêng sang phải như đang xếp hàng | bến cảng |
| 2 | `linh_tho_vac_dan.png` — lính thợ Việt áo lao công xám nâu, mũ vải, ôm một vỏ đạn đồng, thở ra hơi lạnh | xưởng thuốc súng |
| 3 | `linh_tho_day_xe.png` — lính thợ Việt đẩy xe cút kít chở hàng sang phải | bãi tàu bay, công trường |
| 4 | `linh_viet_kaki.png` — lính Việt áo kaki, xà cạp, mũ vải kiểu thuộc địa không huy hiệu, đứng nghiêm, cầm xẻng | đường sá, hậu cần |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful horizontal Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Generic Vietnamese men of 1915–1918 (generic faces, no likeness of any real person), warm brown skin, short black hair, quiet, tired but dignified expressions — not comic. Pose 1: a young Vietnamese farmer in a plain brown peasant shirt and loose trousers, barefoot, a conical palm-leaf hat on his head and a small cloth bundle in one hand, standing in side view facing RIGHT as if waiting in a queue, worried face. Pose 2: a Vietnamese wartime worker in a plain grey-brown work jacket and trousers with a soft cloth cap, holding a large brass artillery shell casing in both arms, a small puff of cold breath in front of his mouth. Pose 3: the same kind of worker pushing a wooden wheelbarrow loaded with crates toward the right. Pose 4: a Vietnamese colonial soldier in a plain khaki tunic with cloth leg wraps and a plain soft khaki cap (no badge), standing straight and holding a shovel upright beside him.
Draw the 4 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, badges, emblems, flags, guns, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Đồ vật (5 món) · `assets/cast/_goc/C3.png` · `--parts 5`

| # | File | Dùng ở |
|---|---|---|
| 1 | `domino.png` — quân domino gỗ đen đứng thẳng, chấm trắng | sa bàn châu Âu (đổ bằng xoay lớp) |
| 2 | `dong_ho_cat.png` — đồng hồ cát khung gỗ | tối hậu thư 48 giờ |
| 3 | `phong_bi.png` — phong bì niêm phong sáp đỏ, không chữ | tối hậu thư, bản yêu sách |
| 4 | `bong_da.png` — quả bóng da cổ | hưu chiến Giáng sinh |
| 5 | `banh_mi_kep.png` — chiếc bánh mì kẹp hoạt hình | giai thoại bánh mì kẹp |

```
Create one image: a sheet of 5 original 2D cartoon items for a history video, in exactly the same flat 2D style as the attached reference sheets (thick uniform dark-brown outlines, flat solid colors, no shading, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Item 1: one tall black wooden domino tile standing upright, seen from the front, with white round dots (3 dots on the top half, 4 dots on the bottom half). Item 2: an old hourglass with a wooden frame, sand flowing from the top bulb to the bottom. Item 3: a plain cream envelope closed with a round red wax seal (no letters, no emblem on the seal). Item 4: an old brown leather football with laces. Item 5: a cartoon sandwich made of a crusty bread roll with lettuce, ham and cheese.
Draw the 5 items side by side, evenly spaced, each LARGE (the domino about 70% of the image height, the other items about 30–40% of the image height). Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between items, 16:9 horizontal.
Avoid: 3D rendering, realistic photo style, magenta or pink on the items, text, letters, numbers, symbols, emblems, watermark, logo.
```
