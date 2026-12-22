---
ep_id: ep45_so_1089
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-20
---

# Ảnh tách lớp — ep45_so_1089

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Tham chiếu: `ref` = `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` (tờ nhân vật chuẩn của kênh), `ref42 C1` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C1.png` (bố của ep42 — giữ cùng khuôn mặt, cùng áo), `ref42 C2` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C2.png` (cậu bé của ep42), `ref42 O1` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/O1.png` (tờ đồ vật). Tách: `uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>`.
>
> - **Bố, cậu bé** là nhân vật hư cấu (chuyện minh họa), không giống người thật — cùng gia đình với ep42.
> - **Đồ vật** không có mặt; giấy và bát để trống (không chữ, không số).
> - **Máy tự dựng, không cần vẽ:** mọi chữ số và phép tính (742, 247, 495, 594, 1089, 913, 581…), dấu "= ?", lịch bảy ô, con dấu BỐ THUA, nhãn "đầu", "cuối", "cách ≥ 2", "đảo", "lớn trừ bé", "cộng", dấu ✓, vở ô ly, bảng phấn, chữ RA SỐ MẤY?, chữ nhỏ "Chuyện minh họa".

## C1 — Bố (cầm bút nghi ngờ · há hốc · cắm cúi viết · đeo tạp dề rửa bát) (4 hình) · `assets/cast/_goc/C1.png` · `--parts 4` · tham chiếu: ref, ref42 C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `bo_ngoi_but.png` — ngồi, giơ cây bút, nhướn mày nghi ngờ | S001, S002, S025 |
| 2 | `bo_ha_hoc.png` — ngồi, hai tay giơ cạnh má, miệng há chữ O | S011 |
| 3 | `bo_viet.png` — ngồi chồm tới, cau mày cắm cúi viết | S012 |
| 4 | `bo_tap_de.png` — đứng, tạp dề hồng chấm bi, găng vàng, cầm đĩa và miếng rửa, mặt chán đời | S003, S016, S017 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all four poses — THE FATHER: the SAME friendly Vietnamese dad as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person.
Pose 1: SITTING as if on a sofa (do NOT draw the sofa), front three-quarter view facing LEFT, knees bent, feet hanging down; one hand raised holding a blue ballpoint pen like a pointer, the other hand on his knee; one eyebrow raised, a small doubtful smile — "we will see". Pose 2: SITTING the same way, front view, completely shocked: both empty mitten hands raised beside his cheeks, eyes very wide, mouth a big round open O, eyebrows high. Pose 3: SITTING, leaning forward, front three-quarter view facing LEFT, determined frown, writing fast with a blue ballpoint pen held down in front of him at knee height as if on a low table (do NOT draw the table or any paper). Pose 4: STANDING, front view, now wearing a pink apron with small white polka dots over the same polo shirt and yellow rubber gloves, holding a wet white plate in one hand and a green sponge in the other, a few soap bubbles, deadpan bored face (half-closed eyes, flat line mouth).
Draw the 4 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Cậu bé (đập tờ giấy · giơ tờ giấy · cười khúc khích) (3 hình) · `assets/cast/_goc/C2.png` · `--parts 3` · tham chiếu: ref, ref42 C2

| # | File | Dùng ở |
|---|---|---|
| 1 | `be_dap_giay.png` — đứng chồm tới, đập lòng bàn tay xuống bàn, nháy mắt cười tự tin | S001, S002, S025 |
| 2 | `be_gio_giay.png` — đứng, hai tay giơ tờ giấy trắng cạnh mặt, cười toe | S008, S011 |
| 3 | `be_cuoi.png` — đứng, tay che miệng cười khúc khích | S017 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all three poses — THE BOY: the SAME cheerful boy as in attached reference sheet 3 (same face, same short messy black hair with a small cowlick, same light-tan skin, same plain orange T-shirt and navy-blue shorts, bare feet), about 10 years old.
Pose 1: STANDING, front three-quarter view facing RIGHT, leaning forward, one mitten hand slapping down flat (palm down) at hip height on an invisible table (do NOT draw the table or any paper), the other hand on his hip, a big confident cheeky grin, one eye winking. Pose 2: STANDING, front view, holding up a large sheet of white paper with both hands beside his face so the viewer sees its front; the paper is COMPLETELY BLANK (no writing, no marks); a huge proud grin. Pose 3: STANDING, front three-quarter view facing LEFT, giggling: one mitten hand over his mouth, eyes squeezed into happy curves, shoulders raised.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## O1 — Đồ vật (tờ giấy úp · tờ giấy trắng · bút · bát · chồng bát · bong bóng nghĩ) (6 hình) · `assets/cast/_goc/O1.png` · `--parts 6` · tham chiếu: ref42 O1

| # | File | Dùng ở |
|---|---|---|
| 1 | `giay_up.png` — tờ giấy vàng nhạt úp mặt, nhìn chéo từ trên | S001, S002, S025 |
| 2 | `giay_trang.png` — tờ giấy trắng nằm phẳng, nhìn chéo từ trên | S001, S002, S012, S025 |
| 3 | `but.png` — cây bút bi xanh | S002, S004 |
| 4 | `bat.png` — cái bát sứ trắng viền xanh, có dải trắng trơn để máy ghi số | S010 |
| 5 | `chong_bat.png` — chồng bát đĩa bẩn cao nghiêng ngả | S001, S003, S016 |
| 6 | `bong_bong.png` — bong bóng suy nghĩ trắng, trống | S001, S003, S017 |

```
Create one image: a sticker sheet of household objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, arranged in 2 rows of 3 with wide clear gaps.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between objects, 16:9 horizontal.
Avoid: text, letters, numbers or writing on any object (papers and labels are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.
Row 1, left to right: a sheet of pale-yellow paper lying FACE DOWN flat, seen from a high three-quarter angle (a slightly squashed rectangle), one corner slightly lifted, completely blank; a sheet of white paper lying flat, seen from the same high angle, completely blank; a blue ballpoint pen lying diagonally.
Row 2, left to right: an empty white ceramic rice bowl with a thin blue rim, side view, with a wide plain white band around its side (no writing, no pattern); a tall wobbly leaning stack of dirty plates and bowls with a few soap bubbles and small food smears; a big empty white thought-bubble cloud about 1.3 times as wide as it is tall, with two small trailing circles at its bottom-left, completely empty inside.
```

