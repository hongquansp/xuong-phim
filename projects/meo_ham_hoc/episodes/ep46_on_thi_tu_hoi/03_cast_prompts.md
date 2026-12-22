---
ep_id: ep46_on_thi_tu_hoi
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-21
---

# Ảnh tách lớp — ep46_on_thi_tu_hoi

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Tham chiếu: `ref` = `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` (tờ nhân vật chuẩn của kênh), `ref42 C1` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C1.png` (bố của ep42 — giữ cùng khuôn mặt, cùng áo), `ref42 C2` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C2.png` (cậu bé của ep42), `ref42 C3` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C3.png` (hình 3: anh trai đeo kính, áo hoodie xanh lá), `ref42 O1` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/O1.png` (tờ đồ vật). Tách: `uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>`.
>
> - **Bố, anh trai, cậu em** là nhân vật hư cấu (chuyện minh họa), không giống người thật — cùng gia đình với ep42, ep45.
> - **Bao lì xì** để trơn, không chữ; dấu "?" trên bao do máy dựng. Sách, giấy để trống.
> - **Dùng lại, không vẽ:** `bo_vui.png` (ep42_meo_nho_cung_dien/assets/cast/bo_vui.png) · `giay_trang.png` (ep45_so_1089/assets/cast/giay_trang.png) · `the_ngo_quyen.png` (cắt vuông từ ep21_viet_nam_1_sao/assets/broll/P10_chien_thang.png) · `the_coc.png` (cắt vuông từ ep21_viet_nam_1_sao/assets/broll/N01_long_song.png) · nền P03 (ep33/ep42).
> - **Máy tự dựng, không cần vẽ:** bộ đếm "1 … 14 lần đọc", nhãn "gấp sách", ba vạch, thẻ 938, nhãn NGÔ QUYỀN / NĂM 938 / CỌC / sông Bạch Đằng, dấu ✓ ✗, con dấu NHỚ 3 Ý / THUA / 1 TUẦN SAU / EM THẮNG / TỚI BẠN! / SAU 1 TUẦN / TỰ KIỂM TRA / NHỚ ĐƯỢC MẤY Ý?, thẻ "?", lịch bảy ô, thẻ ý trên đầu, bảng nghiên cứu, thước đo tự tin, hai cột 61% / 40%, chữ nhỏ "Chuyện minh họa".

## C1 — Bố (giơ bao lì xì · giật lại · trao lì xì) (3 hình) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref, ref42 C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `bo_gio_li_xi.png` — đứng, giơ cao bao lì xì đỏ, cười trêu | S001, S003, S007, S020 |
| 2 | `bo_giat.png` — đứng, ôm chặt bao lì xì vào ngực, ngón trỏ lắc "chưa đâu" | S007, S008 |
| 3 | `bo_trao.png` — đứng, hai tay chìa bao lì xì ra phía trước, cười tự hào | S011 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all three poses — THE FATHER: the SAME friendly Vietnamese dad as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person.
Pose 1: STANDING, front view, one arm raised high holding a big plain red envelope (a Vietnamese lucky-money envelope) with a thin gold border and NO writing, NO characters, NO pattern above his head, the other hand on his hip, a playful teasing grin, one eyebrow raised. Pose 2: STANDING, front view, hugging the SAME red envelope tightly against his chest with one arm, the other hand raised with the index finger up wagging "not yet", a comic fake-stern face (eyebrows pulled down, lips pursed). Pose 3: STANDING, front three-quarter view facing RIGHT, holding the SAME red envelope out in front of him with both hands as if giving it to someone, a warm proud smile.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Anh trai (lật sách · với tay · vồ hụt · ôm đầu) (4 hình) · `assets/cast/_goc/C2.png` · `--parts 4` · tham chiếu: ref, ref42 C3

| # | File | Dùng ở |
|---|---|---|
| 1 | `anh_lat_sach.png` — đứng, hai tay giơ quyển sách mở sát mặt, đọc chăm chú, trang sách lật vù vù | S001, S003, S020 |
| 2 | `anh_voi.png` — chồm tới, một tay vươn dài sang phải, cười hí hửng | S007 |
| 3 | `anh_hut.png` — tay nắm vào khoảng không, mặt ngơ ngác | S007, S010 |
| 4 | `anh_om_dau.png` — hai tay ôm đầu, mắt nhắm tịt, miệng há kêu trời | S011 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all four poses — THE BIG BROTHER: the SAME Vietnamese teenage boy as pose 3 of attached reference sheet 2 (same face, same short black hair neatly swept to one side, same thin round glasses, same warm tan skin, same plain green hoodie with no logo and grey shorts), about 16, taller than his little brother. Generic face, no likeness of any real person.
Pose 1: STANDING, front three-quarter view facing RIGHT, holding a WIDE-OPEN book with a plain blue cover up in both hands close to his face, eyes wide and focused on the pages, a few short motion lines at the page edges as if he is flipping pages very fast, a small sweat drop; the pages are blank (no writing). Pose 2: STANDING and leaning forward, front three-quarter view facing RIGHT, one arm stretched far out to the right with the mitten hand open (reaching for a prize), a smug greedy grin, the closed blue book tucked under his other arm. Pose 3: the same lean facing RIGHT, the outstretched hand now closed into a fist around NOTHING (he grabbed empty air), frozen, dazed face: small dot eyes, mouth a small round o, one sweat drop. Pose 4: STANDING, front view, both mitten hands clutching the sides of his head, eyes squeezed shut, mouth wide open wailing in comic despair.
Draw the 4 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Cậu em (sách gập làm bảng kê · sách úp trên đầu · giơ lì xì · chìa giấy bút) (4 hình) · `assets/cast/_goc/C3.png` · `--parts 4` · tham chiếu: ref, ref42 C2

| # | File | Dùng ở |
|---|---|---|
| 1 | `em_gap_sach.png` — đứng, ôm quyển sách đã gập làm bảng kê, tờ giấy trắng trên bìa, tay kia cầm bút, cười tự tin | S001, S010, S011 |
| 2 | `em_sach_dau.png` — quyển sách úp trên đầu như mái nhà, cau mày viết lên tờ giấy trắng | S002, S003 |
| 3 | `em_gio_li_xi.png` — giơ cao bao lì xì đỏ bằng hai tay, reo to | S011 |
| 4 | `em_chia_giay.png` — nhìn thẳng người xem, chìa tờ giấy trắng và cây bút về phía máy | S020 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all four poses — THE LITTLE BROTHER: the SAME cheerful boy as in attached reference sheet 2 (same face, same short messy black hair with a small cowlick, same light-tan skin, same plain orange T-shirt and navy-blue shorts, bare feet), about 10 years old.
Pose 1: STANDING, front three-quarter view facing LEFT, holding a CLOSED book with a plain blue cover flat against his chest like a clipboard, with a blank white sheet of paper lying on top of the closed book, the other hand holding a blue ballpoint pen up like a pointer, a calm confident little smile; the paper is completely blank. Pose 2: STANDING, front view, the SAME blue book opened and placed FACE-DOWN on top of his head like a little tent roof (pages hidden), holding a blank white sheet of paper at chest height in one hand and writing on it with a blue pen in the other hand, frowning hard in concentration, the tip of his tongue out; the paper is completely blank. Pose 3: STANDING on tiptoe, front view, raising a big plain red envelope (a Vietnamese lucky-money envelope) with a thin gold border and NO writing, NO characters, NO pattern high above his head with both hands, mouth wide open cheering, eyes happy curves. Pose 4: STANDING, front view facing the viewer directly, both arms stretched toward the viewer, one mitten hand holding out a blank white sheet of paper and the other holding out a blue pen, a warm slightly smug little smile, eyebrows raised as if asking a question; the paper is completely blank.
Draw the 4 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## O1 — Đồ vật (sách mở · sách gập có bút · ngón cái) (3 hình) · `assets/cast/_goc/O1.png` · `--parts 3` · tham chiếu: ref42 O1

| # | File | Dùng ở |
|---|---|---|
| 1 | `sach_mo.png` — quyển sách mở đứng, trang trắng | S014, S015, S016, S017, S018 |
| 2 | `sach_gap_but.png` — quyển sách gập, cây bút nằm trên bìa | S014, S015, S016, S017, S018 |
| 3 | `ngon_cai.png` — bàn tay tròn giơ ngón cái | S015 |

```
Create one image: a sticker sheet of objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, arranged in one row of 3 with wide clear gaps.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between objects, 16:9 horizontal.
Avoid: text, letters, numbers or writing on any object (pages and covers are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.
Left to right: a WIDE-OPEN book standing upright facing the viewer, plain blue cover, both pages completely blank; the SAME blue book CLOSED, lying flat seen from a slight high angle, with a blue ballpoint pen lying diagonally on top of its cover; a single round cartoon mitten hand (warm medium-tan skin, dark-brown outline) giving a thumbs-up, with a short light-blue sleeve cuff.
```

## Dùng lại (không vẽ)

| File | Lấy từ | Dùng ở |
|---|---|---|
| `bo_vui.png` | ep42_meo_nho_cung_dien/assets/cast/bo_vui.png | S011 |
| `giay_trang.png` | ep45_so_1089/assets/cast/giay_trang.png | S006 |
| `the_ngo_quyen.png` | cắt vuông từ ep21_viet_nam_1_sao/assets/broll/P10_chien_thang.png | S004, S005, S019 |
| `the_coc.png` | cắt vuông từ ep21_viet_nam_1_sao/assets/broll/N01_long_song.png | S005, S019 |
