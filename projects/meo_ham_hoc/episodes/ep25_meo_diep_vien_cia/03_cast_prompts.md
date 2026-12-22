---
ep_id: ep25_meo_diep_vien_cia
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-12
---

# Ảnh tách lớp — ep25_meo_diep_vien_cia

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. "Tham chiếu" trong từng tờ: `ref` = ảnh tham chiếu của kênh `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`; mọi tờ đều kèm ảnh này, cộng thêm tờ ghi tên. Tách nền: `uv run pipelines/cutout.py --split --parts N`.
>
> **Nhân vật chính là con mèo** — mèo nhà chung chung, lông dài xám vằn, ngực và bốn chân trắng (CIA kể ăng-ten luồn trong bộ lông dài của nó). Tai trong và mũi màu cam đào, **không hồng**, để không lẫn với nền magenta khi tách. Đeo tai nghe chỉ ở mấy cảnh "học viên" đầu phim (đồ hóa trang vui); thiết bị thật chỉ vẽ trong sơ đồ (C6) và sợi ăng-ten ở tư thế lắc mình.
>
> **An toàn:** không máu, không vết mổ, không băng, không dao kéo; con mèo luôn khỏe (luật kênh mục 1, kinh thánh mục 6). Không vẽ xe, không vẽ con mèo bị đau ở đoạn lời đồn. Nhân viên CIA, kỹ thuật viên, người đi đường, chủ mèo đều là **nhân vật chung**, không giống ai có thật, không phù hiệu, không cờ, không kính đen. Vest xanh than — không dùng xám thép + tím than (màu dành cho quân xâm lược). Không để AI vẽ chữ: mọi chữ (HỌC BẠ, TUYỆT MẬT, GIỎI, YẾU…) do máy dựng.

## C1 — Mèo — tư thế ngồi trên ghế (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `meo_ngoi_nghiem.png` — ngồi thẳng lưng nhìn thẳng, đeo tai nghe điệp viên, mặt nghiêm | S001 |
| 2 | `meo_giat_tai.png` — cùng chỗ, hai tai dựng đứng, lông xù nhẹ, mắt tròn xoe giật mình | S001 |
| 3 | `meo_nheo_mat.png` — cùng chỗ, nheo mắt nghi ngờ nhìn thẳng người xem (cũng làm ảnh thẻ trong học bạ) | S002, S002 (ảnh thẻ), S003 (ảnh thẻ) |

```
Create one image: a pose sheet of an original 2D cartoon ANIMAL character for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (thick uniform dark-brown outline, flat solid colors, no shading, the small soft vermilion-red blush marks on the cheeks) but draw this NEW animal character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
For this ANIMAL character apply the same rules as a cat: chibi proportions — the round HEAD is as big as the whole body below it; a small rounded body; short simple legs ending in tiny round paws; a big fluffy tail. Same face rules: two round white eyes with small black dot pupils, short thick dark floating eyebrows that carry the emotion, a tiny nose, a simple line mouth, short whisker lines and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks.
The cat, the same in all poses (keep exactly the cat of the attached C1 sheet when it is attached): a fluffy LONG-HAIRED grey tabby cat with a white chest, white muzzle and four white paws, a few simple darker grey stripe bands on the head, back and tail, a big fluffy tail, PEACH-ORANGE inner ears and a small PEACH-ORANGE nose (NOT pink), long fur drawn as a few simple soft tufts. A generic cute house cat, not any famous cartoon cat. Comic, a little proud and lazy.
In all three poses the cat wears small black 1960s headphones with a thin metal band over its head between the ears.
Pose 1: sitting upright facing the viewer, front paws neatly together, tail curled around its feet, chin up, very serious and proud, like a model student. Pose 2: exactly the same sitting position, both ears shot straight up, fur slightly puffed, eyes wide open, eyebrows raised, startled by a loud bang, headphones slightly crooked. Pose 3: exactly the same sitting position, eyes squinted into narrow suspicious slits looking straight at the viewer, one eyebrow lowered, mouth a flat line.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds. Also avoid: realistic cat, photo of a cat, 3D cat, famous cartoon cats, wounds, stitches, bandages, surgical tools.
```

## C2 — Mèo — liếm chân, tự hào (2 tư thế) · `assets/cast/_goc/C2.png` · `--parts 2` · tham chiếu: ref + C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `meo_liem_chan.png` — ngồi liếm một chân trước, nhắm mắt, mặc kệ, vẫn đeo tai nghe | S003, S028 |
| 2 | `meo_ngoi_tu_hao.png` — ngồi ưỡn ngực, hếch cằm, nhắm mắt tự mãn; không tai nghe | S023, S024 |

```
Create one image: a pose sheet of an original 2D cartoon ANIMAL character for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (thick uniform dark-brown outline, flat solid colors, no shading, the small soft vermilion-red blush marks on the cheeks) but draw this NEW animal character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
For this ANIMAL character apply the same rules as a cat: chibi proportions — the round HEAD is as big as the whole body below it; a small rounded body; short simple legs ending in tiny round paws; a big fluffy tail. Same face rules: two round white eyes with small black dot pupils, short thick dark floating eyebrows that carry the emotion, a tiny nose, a simple line mouth, short whisker lines and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks.
The cat, the same in all poses (keep exactly the cat of the attached C1 sheet when it is attached): a fluffy LONG-HAIRED grey tabby cat with a white chest, white muzzle and four white paws, a few simple darker grey stripe bands on the head, back and tail, a big fluffy tail, PEACH-ORANGE inner ears and a small PEACH-ORANGE nose (NOT pink), long fur drawn as a few simple soft tufts. A generic cute house cat, not any famous cartoon cat. Comic, a little proud and lazy.
Pose 1: sitting, licking one raised front paw, eyes closed, completely ignoring everything, still wearing small black 1960s headphones with a thin metal band over its head between the ears. Pose 2: sitting very proudly, chest puffed out, chin raised high, eyes closed, smug little smile; no headphones.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds. Also avoid: realistic cat, photo of a cat, 3D cat, famous cartoon cats, wounds, stitches, bandages, surgical tools.
```

## C3 — Mèo — đi ngang, nằm ngửa, quay lưng (3 tư thế) · `assets/cast/_goc/C3.png` · `--parts 3` · tham chiếu: ref + C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `meo_di_ngang.png` — đi nhanh sang PHẢI, nhìn nghiêng, đuôi dựng thẳng, mắt dán vào phía trước, liếm mép | S014, S015, S017, S023, S026, S027, S029, S030 |
| 2 | `meo_nam_ngua_ngap.png` — nằm ngửa, bốn chân chổng lên trời, ngáp to, nhắm mắt | S015 |
| 3 | `meo_quay_lung.png` — ngồi quay lưng về người xem, đầu hơi quay đi, mũi hếch lên trời, phớt lờ | S013 |

```
Create one image: a pose sheet of an original 2D cartoon ANIMAL character for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (thick uniform dark-brown outline, flat solid colors, no shading, the small soft vermilion-red blush marks on the cheeks) but draw this NEW animal character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
For this ANIMAL character apply the same rules as a cat: chibi proportions — the round HEAD is as big as the whole body below it; a small rounded body; short simple legs ending in tiny round paws; a big fluffy tail. Same face rules: two round white eyes with small black dot pupils, short thick dark floating eyebrows that carry the emotion, a tiny nose, a simple line mouth, short whisker lines and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks.
The cat, the same in all poses (keep exactly the cat of the attached C1 sheet when it is attached): a fluffy LONG-HAIRED grey tabby cat with a white chest, white muzzle and four white paws, a few simple darker grey stripe bands on the head, back and tail, a big fluffy tail, PEACH-ORANGE inner ears and a small PEACH-ORANGE nose (NOT pink), long fur drawn as a few simple soft tufts. A generic cute house cat, not any famous cartoon cat. Comic, a little proud and lazy.
No headphones in these poses.
Pose 1: walking briskly to the RIGHT in a clean side view, one front paw lifted, tail straight up, eyes fixed hungrily forward, tongue licking its lips. Pose 2: lying flat on its back, all four paws up in the air, a huge wide yawn, eyes closed, totally lazy. Pose 3: sitting seen from BEHIND (back and tail toward the viewer), head turned slightly to the side with the nose pointed up in the air, ignoring someone on purpose.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds. Also avoid: realistic cat, photo of a cat, 3D cat, famous cartoon cats, wounds, stitches, bandages, surgical tools.
```

## C4 — Mèo — phơi nắng, ngáp (2 tư thế) · `assets/cast/_goc/C4.png` · `--parts 2` · tham chiếu: ref + C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `meo_phoi_nang.png` — nằm nghiêng duỗi dài, nhắm mắt, cười mãn nguyện; không thiết bị nào | S021 |
| 2 | `meo_ngap.png` — ngồi nhìn thẳng, ngáp thật to, nhắm mắt | S031 |

```
Create one image: a pose sheet of an original 2D cartoon ANIMAL character for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (thick uniform dark-brown outline, flat solid colors, no shading, the small soft vermilion-red blush marks on the cheeks) but draw this NEW animal character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
For this ANIMAL character apply the same rules as a cat: chibi proportions — the round HEAD is as big as the whole body below it; a small rounded body; short simple legs ending in tiny round paws; a big fluffy tail. Same face rules: two round white eyes with small black dot pupils, short thick dark floating eyebrows that carry the emotion, a tiny nose, a simple line mouth, short whisker lines and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks.
The cat, the same in all poses (keep exactly the cat of the attached C1 sheet when it is attached): a fluffy LONG-HAIRED grey tabby cat with a white chest, white muzzle and four white paws, a few simple darker grey stripe bands on the head, back and tail, a big fluffy tail, PEACH-ORANGE inner ears and a small PEACH-ORANGE nose (NOT pink), long fur drawn as a few simple soft tufts. A generic cute house cat, not any famous cartoon cat. Comic, a little proud and lazy.
No headphones, no wires, no devices in these poses.
Pose 1: lying on its side stretched out long, eyes closed, a blissful smile, tail tip curled up, enjoying the sun. Pose 2: sitting facing the viewer, a giant yawn with the mouth wide open, eyes squeezed shut, ears tilted back.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds. Also avoid: realistic cat, photo of a cat, 3D cat, famous cartoon cats, wounds, stitches, bandages, surgical tools.
```

## C5 — Mèo — nhìn thẳng, cuộn tròn + vương miện (3 hình) · `assets/cast/_goc/C5.png` · `--parts 3` · tham chiếu: ref + C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `meo_nhin_thang.png` — ngồi nhìn thẳng, mắt lim dim kiêu kỳ như vua (để đội vương miện) | S032 |
| 2 | `meo_nam_cuon.png` — cuộn tròn ngủ, đuôi quấn quanh mũi | S033 |
| 3 | `vuong_mien.png` — vương miện vàng nhỏ ba chóp, hạt đỏ tròn, không biểu tượng | S032, S033 |

```
Create one image: a pose sheet of an original 2D cartoon ANIMAL character for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (thick uniform dark-brown outline, flat solid colors, no shading, the small soft vermilion-red blush marks on the cheeks) but draw this NEW animal character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
For this ANIMAL character apply the same rules as a cat: chibi proportions — the round HEAD is as big as the whole body below it; a small rounded body; short simple legs ending in tiny round paws; a big fluffy tail. Same face rules: two round white eyes with small black dot pupils, short thick dark floating eyebrows that carry the emotion, a tiny nose, a simple line mouth, short whisker lines and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks.
The cat, the same in all poses (keep exactly the cat of the attached C1 sheet when it is attached): a fluffy LONG-HAIRED grey tabby cat with a white chest, white muzzle and four white paws, a few simple darker grey stripe bands on the head, back and tail, a big fluffy tail, PEACH-ORANGE inner ears and a small PEACH-ORANGE nose (NOT pink), long fur drawn as a few simple soft tufts. A generic cute house cat, not any famous cartoon cat. Comic, a little proud and lazy.
No headphones, no devices.
Pose 1: sitting facing the viewer, eyes half-closed with a calm royal look straight at the viewer, chin slightly up, as if waiting for its crown (no crown drawn). Pose 2: curled up asleep in a round ball, tail wrapped around its nose, peaceful. Item 3: a small golden cartoon CROWN with three rounded points and three round red jewels, simple, no symbols, drawn alone.
Draw the 3 items side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds. Also avoid: realistic cat, photo of a cat, 3D cat, famous cartoon cats, wounds, stitches, bandages, surgical tools.
```

## C6 — Sơ đồ con mèo + bong bóng lời đồn (2 hình) · `assets/cast/_goc/C6.png` · `--parts 2` · tham chiếu: ref + C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `meo_so_do.png` — con mèo đứng nhìn nghiêng sang TRÁI kiểu sơ đồ sách sinh học: mi-crô nhỏ trong tai, hộp máy phát nhỏ dưới da, dây ăng-ten mảnh dọc lưng — vẽ nét đứt xanh nhạt như chụp X-quang; con mèo bình thản, không vết thương | S009, S010, S011 |
| 2 | `bong_bong_don.png` — bong bóng suy nghĩ trắng hình đám mây, bên trong có hình con mèo xám đơn giản và một dấu hỏi to (không chữ cái) | S019, S020 |

```
Create one image: a pose sheet of an original 2D cartoon ANIMAL character for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (thick uniform dark-brown outline, flat solid colors, no shading, the small soft vermilion-red blush marks on the cheeks) but draw this NEW animal character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
For this ANIMAL character apply the same rules as a cat: chibi proportions — the round HEAD is as big as the whole body below it; a small rounded body; short simple legs ending in tiny round paws; a big fluffy tail. Same face rules: two round white eyes with small black dot pupils, short thick dark floating eyebrows that carry the emotion, a tiny nose, a simple line mouth, short whisker lines and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks.
The cat, the same in all poses (keep exactly the cat of the attached C1 sheet when it is attached): a fluffy LONG-HAIRED grey tabby cat with a white chest, white muzzle and four white paws, a few simple darker grey stripe bands on the head, back and tail, a big fluffy tail, PEACH-ORANGE inner ears and a small PEACH-ORANGE nose (NOT pink), long fur drawn as a few simple soft tufts. A generic cute house cat, not any famous cartoon cat. Comic, a little proud and lazy.
Item 1 (the biggest, about half of the sheet): the same cat standing on four legs in a clean SIDE VIEW facing LEFT, calm and happy, drawn as a friendly educational diagram like a children's biology book: three small devices are shown INSIDE the cat as light-blue dashed "X-ray" outlines over its normal flat colors — a tiny round microphone inside one ear, a small rectangular transmitter box under the skin of its side, and one thin wire antenna running along its back inside the long fur toward the base of the tail. Absolutely no blood, no cuts, no stitches, no bandages, no tools, no labels. Item 2: a white comic THOUGHT BUBBLE shaped like a soft cloud with two small trailing circles at its lower left; inside it, a tiny simple grey cat silhouette and one big black question mark; no letters, no words.
Draw the 2 items side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds. Also avoid: realistic cat, photo of a cat, 3D cat, famous cartoon cats, wounds, stitches, bandages, surgical tools.
```

## C7 — Nhân viên tình báo (3 tư thế) · `assets/cast/_goc/C7.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `cia_nghe_ngong.png` — đứng nghiêng quay TRÁI, chồm người, khum tay sau tai, mắt nheo lắng nghe | S005 |
| 2 | `cia_suy_nghi.png` — đứng hơi quay phải, một tay cầm viên phấn trắng, tay kia xoa cằm, mắt nhìn lên | S007 |
| 3 | `cia_chi_tay.png` — đứng nghiêng quay TRÁI, một tay chỉ xuống phía trước bên trái, tay kia chống hông, tự tin | S013 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a generic 1960s American office agent: light tan skin, round face, neat short dark-brown hair, a plain dark NAVY-BLUE suit, white shirt, thin black tie, black shoes; NO badges, NO insignia, NO flags, NO sunglasses, NO weapons. Generic face, not like any real person. Comic character.
Pose 1: standing in three-quarter view facing LEFT, leaning forward, one mitten hand cupped behind his ear, eyes narrowed, listening very hard. Pose 2: standing, body turned slightly to the right, one hand holding a small piece of white chalk, the other hand rubbing his chin, eyes looking up, thinking of a clever idea. Pose 3: standing in three-quarter view facing LEFT, one arm stretched out pointing down to the lower left as if giving an order, the other hand on his hip, confident.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C8 — Kỹ thuật viên + hai bàn tay mặc vest (3 hình) · `assets/cast/_goc/C8.png` · `--parts 3` · tham chiếu: ref + C7

| # | File | Dùng ở |
|---|---|---|
| 1 | `kt_gat_gu.png` — kỹ thuật viên áo blu trắng đeo tai nghe to, nhắm mắt cười gật gù, giơ ngón cái, quay TRÁI | S012 |
| 2 | `tay_dong_dau.png` — một bàn tay phải trong tay áo vest xanh than (cổ tay áo sơ mi trắng) thò từ TRÊN xuống, cầm con dấu gỗ, mặt dấu cao su đỏ trơn hướng xuống, không chữ | S001 |
| 3 | `tay_mo_cua.png` — một bàn tay phải trong tay áo vest xanh than, vươn sang TRÁI, các ngón vừa buông ra | S017 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Item 1 — a NEW character: a generic 1960s lab technician: warm light-brown skin, round face, short curly black hair, round glasses, a white lab coat over a pale blue shirt and a thin dark tie, wearing big black studio headphones; NO badges, NO insignia. Generic face. Comic character. Pose: standing in three-quarter view facing LEFT, eyes closed, a big happy smile, nodding along to a sound, one hand giving a thumbs-up.
Item 2: ONLY one right hand and forearm (no body) in a dark NAVY-BLUE suit sleeve with a white shirt cuff, the same suit as the agent of the attached C7 sheet, coming DOWN from the top of the picture, the mitten hand gripping a wooden rubber stamp whose plain red rubber face points down (no letters on it). Item 3: ONLY one right hand and forearm in the same navy suit sleeve, horizontal, reaching to the LEFT, the mitten hand open with fingers spread as if it has just let go of something.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C9 — Ba người chuyền tin đồn (3 tư thế) · `assets/cast/_goc/C9.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `tt_a_thi_tham.png` — phụ nữ áo khoác cam, tóc nâu xoăn ngắn, quay PHẢI, khum tay che miệng thì thầm, mắt tinh quái | S018, S019, S020 |
| 2 | `tt_b_nghe.png` — đàn ông mũ dẹt, áo khoác xanh lá, quay TRÁI, chìa tai ra nghe, mắt tròn, miệng chữ O | S018, S019, S020 |
| 3 | `tt_c_thi_tham.png` — ông lớn tuổi ria bạc, áo len nâu, quay PHẢI, khum tay thì thầm | S018, S019, S020 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Three DIFFERENT generic townspeople of an American city in the early 1960s, gossiping. NO badges, NO insignia, NO flags. Generic faces, not like any real person. Comic characters.
Person 1: a woman with light brown skin and short wavy brown hair, an orange coat, standing facing RIGHT, one hand cupped beside her mouth whispering a secret, sly eyes. Person 2: a man with medium brown skin, a small grey flat cap and a green jacket, standing facing LEFT, leaning his ear forward to listen, eyes wide open, mouth a small round "o" of shock. Person 3: an older man with peach skin, a small grey mustache and a brown cardigan, standing facing RIGHT, one hand cupped beside his mouth whispering.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```
