---
ep_id: ep24_xe_tang_bon_nuoc
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-12
---

# Ảnh tách lớp — ep24_xe_tang_bon_nuoc

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. "Tham chiếu" trong từng tờ: `ref` = ảnh tham chiếu của kênh `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`; mọi tờ nhân vật đều kèm ảnh này, cộng thêm tờ ghi tên. Tờ xe tăng (C12, C13) kèm nền `P01` đã đạt. Tách: `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Ai là ai, nhìn màu là biết** (giữ như ep18): lính Anh mặc kaki nâu, lính Đức mặc xám xanh lá nhạt, mũ vải tròn. Không phù hiệu, không cờ, không mũ chóp nhọn. Đều là nhân vật chung, không giống ai có thật.
>
> **Một người xuyên suốt:** anh lính Anh "giao hàng" cầm cái cốc, mở đầu và khép lại phim.
>
> **An toàn (brief):** không máu, không người ngã gục, không chĩa súng vào người xem; lính Đức là người thường đang sợ, không phải kẻ xấu. Không vẽ chữ Nga, không để AI vẽ bất cứ chữ nào.
>
> **Chép từ ep18, không vẽ lại:** `linh_hiep_uoc_buoc.png` (lính đi phía xa, S036) ← `episodes/ep18_the_chien_1/assets/cast/`.
>
> **Xe tăng** vẽ kiểu 3D (cùng chất với nền), đúng dáng xe Anh đời đầu năm 1916: thân hình thoi, xích chạy vòng quanh thân, không tháp pháo. Cỗ xe chữ X trong lá thư vẽ 2D phẳng như giấy cắt để phân biệt với xe thật.

## C1 — Anh lính Anh "giao hàng" (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `anh_co.png` — đứng nghiêng quay trái, hai tay giơ cốc lên cao chờ nước, mặt háo hức | S001, S039 |
| 2 | `anh_lac_coc.png` — cùng chỗ, lắc cốc, ngửa cổ nheo một mắt nhìn lên | S001 |
| 3 | `anh_ngo.png` — cầm cốc không, ngước nhìn lên bên trái, ngơ ngác | S002, S019 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a cheerful, deadpan young British soldier of 1916 who behaves like a delivery man: light peach-tan skin, round face, short ginger-brown hair, a soft khaki-brown peaked cloth cap, plain khaki-brown wool tunic with two pockets, brown belt, khaki trousers, cloth leg wraps, brown boots; NO badges, NO insignia, NO flags, NO weapons. Generic face. Comic character.
Pose 1: standing, side three-quarter view facing LEFT, both arms stretched up high holding a small tin cup up to the upper left as if waiting for water to pour into it, hopeful happy face, tongue slightly out. Pose 2: the same place and body, one hand shaking the empty tin cup, head tilted back, one eye squeezed shut and the other looking up to the upper left, puzzled. Pose 3: standing, three-quarter view facing LEFT, holding the empty tin cup turned upside down at his chest, looking up to the upper left, eyebrows up, small open mouth, completely confused.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Anh lính Anh (3 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `anh_dan.png` — hai tay ép mạnh về phía trái như dán lại cái gì, mắt liếc người xem, lấm lét | S003 |
| 2 | `anh_tinh_bo.png` — tựa lưng, huýt sáo, một tay chỉ lên trên, tỉnh bơ | S011, S012 |
| 3 | `anh_mu_long.png` — y tư thế trên nhưng đội mũ lông dày, mặt nghiêm như không | S012 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same man: keep exactly the same face, cap, clothes, colors and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: a cheerful, deadpan young British soldier of 1916 who behaves like a delivery man: light peach-tan skin, round face, short ginger-brown hair, a soft khaki-brown peaked cloth cap, plain khaki-brown wool tunic with two pockets, brown belt, khaki trousers, cloth leg wraps, brown boots; NO badges, NO insignia, NO flags, NO weapons. Generic face. Comic character.
Pose 1: leaning hard toward the LEFT with both mitten hands flat and pressed forward at head height as if pushing a paper label back onto a wall (do not draw the wall or the label), eyes looking sideways at the viewer, caught in the act, one sweat drop, nervous smile. Pose 2: standing relaxed with the back leaning to the RIGHT (do not draw a wall), legs crossed, lips whistling, eyes half closed and innocent, one arm raised and pointing straight UP with the thumb. Pose 3: EXACTLY the same body as pose 2, but instead of the cloth cap he wears a big round fluffy grey fur hat with ear flaps, totally serious deadpan face.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Anh lính Anh (2 tư thế) và lính dưới hào · `assets/cast/_goc/C3.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `anh_di_bo.png` — đi bộ thong thả sang phải, huýt sáo, tay đút túi | S025 |
| 2 | `anh_ngoi_met.png` — ngồi bệt, hai tay ôm cốc nhấp nước, mệt, cười nhẹ | S036 |
| 3 | `binh_anh_ngoi.png` — lính khác, mũ sắt vành rộng, ngồi bó gối, chán | S005 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same man: keep exactly the same face, cap, clothes, colors and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figures 1 and 2 show this man: a cheerful, deadpan young British soldier of 1916 who behaves like a delivery man: light peach-tan skin, round face, short ginger-brown hair, a soft khaki-brown peaked cloth cap, plain khaki-brown wool tunic with two pockets, brown belt, khaki trousers, cloth leg wraps, brown boots; NO badges, NO insignia, NO flags, NO weapons. Generic face. Comic character.
Figure 3 shows an ordinary British trench soldier of 1916 (a different man): light-brown skin, dark short hair, plain khaki-brown wool tunic and trousers, cloth leg wraps, brown boots, a flat wide-brimmed steel helmet; NO badges, NO insignia, NO weapons. Generic face.
Figure 1: strolling toward the RIGHT in side view, both hands in his pockets, whistling, eyes closed, very relaxed. Figure 2: sitting on the ground, three-quarter view facing LEFT, knees up, holding the tin cup with both hands close to his mouth, tired eyes, mud spots on his trousers, a small peaceful smile. Figure 3: the trench soldier sitting on the ground, side view facing RIGHT, hugging his knees, bored, the helmet low over his forehead but both eyes visible.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Lính Anh trèo thang, mũ sắt · `assets/cast/_goc/C4.png` · `--parts 3` · tham chiếu: C3

| # | File | Dùng ở |
|---|---|---|
| 1 | `binh_anh_treo.png` — đang trèo lên, hai tay bám, ngó lên trên, đội mũ sắt | S006 |
| 2 | `binh_anh_hup.png` — ngồi thụp, hai tay ôm đầu, KHÔNG mũ, mắt tròn xoe | S006 |
| 3 | `mu_sat.png` — chiếc mũ sắt vành rộng riêng | S006 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The third figure in the first attached image is the same trench soldier: keep his face, clothes and colors.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: an ordinary British trench soldier of 1916 (a different man): light-brown skin, dark short hair, plain khaki-brown wool tunic and trousers, cloth leg wraps, brown boots, a flat wide-brimmed steel helmet; NO badges, NO insignia, NO weapons. Generic face.
Figure 1: climbing up, side three-quarter view facing RIGHT, one leg lifted, both hands gripping (do not draw the ladder), chin up, peeking upward carefully, helmet on. Figure 2: crouching down low, facing the viewer, both hands on top of his head, NO helmet, messy hair, huge round eyes, mouth a tight wavy line, one blue sweat drop; not hurt. Figure 3: only the flat wide-brimmed steel helmet, side view, plain khaki-brown, no head.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C5 — Bà cụ ở làng (3 tư thế) · `assets/cast/_goc/C5.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `ba_cu_nghi.png` — xách giỏ, nheo mắt nghi ngờ, nhìn sang phải | S010 |
| 2 | `ba_cu_hung.png` — quay phải, giơ cao ấm trà như hứng nước, mặt tinh quái | S011 |
| 3 | `ba_cu_ngac.png` — há miệng ngạc nhiên, tay chỉ sang phải | S012 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a clever old English village lady of 1916: light rosy-beige skin, grey hair in a bun, small round glasses, a small dark straw hat with one flower, a long plum-colored dress with a cream shawl. Generic face. Comic character.
Pose 1: standing, three-quarter view facing RIGHT, a wicker basket on her arm, leaning forward, one eye narrowed, one eyebrow high, lips pressed, not believing a word. Pose 2: standing in side three-quarter view facing RIGHT, both arms stretched up holding a round white teapot with the lid open high above her head as if catching water from something above, looking up, sly curious smile. Pose 3: facing RIGHT, mouth wide open in surprise, one arm stretched out pointing to the right, glasses sliding down, the basket on the other arm.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C6 — Thợ xưởng (2 tư thế) và bàn tay cầm cọ · `assets/cast/_goc/C6.png` · `--parts 3` · tham chiếu: C5

| # | File | Dùng ở |
|---|---|---|
| 1 | `tho_tan_dinh.png` — thợ đứng trên thang ngắn, giơ búa, quay phải | S007 |
| 2 | `tho_nhun_vai.png` — cùng người thợ, hai tay xòe nhún vai | S007, S009 |
| 3 | `tay_co_son.png` — cận bàn tay áo kaki cầm cọ sơn trắng, vươn từ trái | S013 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figures 1 and 2 show the same workshop worker of 1916: light-brown skin, flat grey cap, big walrus moustache, rolled-up sleeves, brown leather apron, generic face.
Figure 1: standing on a short wooden ladder, side view facing RIGHT, swinging a hammer, focused. Figure 2: facing the viewer, both arms spread in a big helpless shrug, eyebrows up, the hammer in his belt. Figure 3: a big close-up of only ONE simple mitten hand with a short piece of plain khaki-brown sleeve, reaching in from the LEFT, holding a wide paint brush with white paint on it; no body, no head.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C7 — Ba lính Đức nhìn từ sau và chính diện (3 nhóm) · `assets/cast/_goc/C7.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `duc_nhom_lung.png` — ba người thấy từ sau lưng, từ ngực trở lên, đứng sát nhau | S027, S028, S030 |
| 2 | `duc_nhom_mat.png` — ba gương mặt chính diện, đứng hình, mắt mở to | S029 |
| 3 | `duc_nhom_chop.png` — y hệt hình 2, CHỈ người ở giữa nhắm mắt | S029 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The same three men in all three groups, always in the same order. Left: an ordinary German soldier of 1916, tan skin, oval face, short dark-blond hair; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain. Middle: an ordinary German soldier of 1916, light-tan skin, round face, small brown moustache; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain. Right: an ordinary German soldier of 1916, warm beige skin, long thin face, freckles; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain.
Group 1: the three men seen strictly FROM BEHIND, from the chest up, standing shoulder to shoulder, only caps, hair, ears and backs visible. Group 2: the three men seen from the FRONT, from the chest up, shoulder to shoulder, completely frozen: all eyes wide open looking slightly UP above the viewer, eyebrows raised, lips pressed tight, caps slightly crooked. Group 3: EXACTLY the same drawing as group 2 (same size, same outline, same mouths); the ONLY change: the man in the MIDDLE has both eyes closed in a blink.
Draw the 3 groups side by side, evenly spaced, each group complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C8 — Lính Đức (3 tư thế) · `assets/cast/_goc/C8.png` · `--parts 3` · tham chiếu: C7

| # | File | Dùng ở |
|---|---|---|
| 1 | `duc_ngoi.png` — người thứ nhất ngồi bó gối dưới hào, chán | S005 |
| 2 | `duc_ban.png` — người có ria, tì súng ngắm sang trái, căng thẳng | S031 |
| 3 | `duc_chay.png` — người tàn nhang chạy thẳng về phía máy, mũ đã bay, hoảng | S032 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same three men: keep exactly the same faces, uniforms and colors.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figure 1: an ordinary German soldier of 1916, tan skin, oval face, short dark-blond hair; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain. He sits on the ground, side view facing LEFT, hugging his knees, bored, chin on the knees. Figure 2: an ordinary German soldier of 1916, light-tan skin, round face, small brown moustache; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain. He stands leaning forward in side view facing LEFT, holding a simple old plain wooden rifle horizontally pointed to the LEFT, one eye closed, sweating, nervous. Figure 3: an ordinary German soldier of 1916, warm beige skin, long thin face, freckles; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain. He runs at full speed straight TOWARD the viewer, NO cap, hair flying, arms in the air, huge round eyes, wide open mouth, big blue sweat drops; no rifle.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C9 — Anh viết thư, mũ, cốc thiếc · `assets/cast/_goc/C9.png` · `--parts 3` · tham chiếu: C7

| # | File | Dùng ở |
|---|---|---|
| 1 | `duc_viet_thu.png` — người thứ nhất ngồi sau bàn, viết thư bằng bút chì, mắt còn sốc | S033 |
| 2 | `mu_duc.png` — chiếc mũ vải tròn xám xanh riêng | S032 |
| 3 | `coc_thiec.png` — cốc thiếc đầy nước, nhìn hơi từ trên | S026 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same three men: keep the face, uniform and colors of the LEFT man.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figure 1: an ordinary German soldier of 1916, tan skin, oval face, short dark-blond hair; plain pale GREY-GREEN wool tunic and trousers, a soft round grey-green cloth cap WITHOUT any badge or stripe, brown belt, dark boots; NO insignia, NO emblems, NO flags, NO spiked helmet. Generic friendly face, an ordinary frightened young man, not a villain. Upper body only, sitting and bending over a sheet of blank paper, facing the viewer, writing with a short pencil in one hand, the other hand holding his own cheek, eyes still wide with shock, hair messy, cap pushed back (do not draw a table). Figure 2: only the soft round grey-green cloth cap without any badge, three-quarter view. Figure 3: only a big simple tin cup with a handle, filled with water up to the brim, seen slightly from above so that the round water surface is clearly visible, calm water.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C10 — Tổ lái trong xe (3 tư thế) · `assets/cast/_goc/C10.png` · `--parts 3` · tham chiếu: C3

| # | File | Dùng ở |
|---|---|---|
| 1 | `lai_chen_a.png` — người lái đầu trần, co vai chen chúc, lau mồ hôi, quay phải | S021 |
| 2 | `lai_chen_b.png` — người đội mũ da, ép sát, hai tay bám, quay phải | S021 |
| 3 | `lai_mo_hoi.png` — cận nửa người, mặt đỏ gay, mồ hôi như tắm, mũ bốc hơi | S022 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The characters: crew members of an early tank in 1916: khaki-brown shirts with rolled-up sleeves, brown leather soft helmets or bare heads with messy hair, oil smudges on faces and hands; NO badges, NO weapons. Generic faces. Comic characters.
Figure 1: a man with dark-tan skin, bare head, curly black hair, squeezed into a narrow space, standing with shoulders pulled up and elbows tight, three-quarter view facing RIGHT, wiping his forehead with one hand, tired. Figure 2: a man with light skin, red moustache and a brown leather soft helmet, squeezed, standing, three-quarter view facing RIGHT, both hands holding an imaginary rail above his head, cheeks puffed. Figure 3: VERY LARGE bust (head and shoulders) of the man of figure 1, facing the viewer, face bright red from heat, eyes half closed, tongue out, streams of blue sweat drops, hair wet, two small white steam puffs above the head.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C11 — Tổ lái (2 tư thế) · `assets/cast/_goc/C11.png` · `--parts 2` · tham chiếu: C10

| # | File | Dùng ở |
|---|---|---|
| 1 | `lai_go_co_le.png` — người lái có ria đỏ, vung cờ lê to sang phải, há miệng hét | S023 |
| 2 | `lai_gio_tay.png` — người đầu trần, quay phải, giơ một tay ra hiệu "đã hiểu" | S024 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same two men: keep exactly the same faces, clothes and colors.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The characters: crew members of an early tank in 1916: khaki-brown shirts with rolled-up sleeves, brown leather soft helmets or bare heads with messy hair, oil smudges on faces and hands; NO badges, NO weapons. Generic faces. Comic characters.
Pose 1: the man with the red moustache and leather helmet, three-quarter view facing RIGHT, swinging a big simple steel spanner with one hand toward the right, mouth wide open shouting, the other hand cupped next to the mouth. Pose 2: the bare-headed man with curly black hair, three-quarter view facing RIGHT, one arm raised high with an open mitten hand as a signal, big eyes, quick nod, small confident smile.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C12 — Xe tăng 3D: ngang, trước, sau (3 hình) · `assets/cast/_goc/C12.png` · `--parts 3` · tham chiếu: P01

| # | File | Dùng ở |
|---|---|---|
| 1 | `tank_ngang.png` — nhìn ngang, mũi quay phải | S008, S016, S025 |
| 2 | `tank_truoc.png` — nhìn từ thấp, chếch trước, sừng sững, vẫn rõ dáng hình thoi | S028, S030 |
| 3 | `tank_sau.png` — nhìn từ sau | S017 |

```
Create one image: a sheet of separate 3D-rendered game objects for a vertical Vietnamese history video, rendered in exactly the same stylized 3D video-game look as the first attached picture (clean smooth simplified surfaces, vivid solid colors, soft light; NOT flat 2D). The object is the same early British World War I tank as in that picture: a huge RHOMBOID (diamond-shaped) riveted steel hull, caterpillar tracks running all the way around the outside of the hull on both sides, NO turret, one gun sponson box on each side with one short gun barrel, plain mud-brown and olive-grey steel, completely unmarked, no people.
Figure 1: exact SIDE view, nose pointing to the RIGHT, the diamond-shaped outline fully visible, the side sponson with its gun barrel pointing right, the upper front part of the flank flat and blank. Figure 2: seen from a LOW angle from the front and a little from the left side, towering and heavy, both track frames and the diamond-shaped side clearly visible, the front plate between the tracks flat and blank, gun barrels pointing slightly outward (not at the viewer). Figure 3: seen straight from BEHIND, both track frames left and right, the flat blank steel back plate in the middle.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: turret, modern tank, text, letters, numbers, flags, emblems, people, watermark, logo, magenta or pink on the objects, ground, cast shadow, smoke, fire.
```

## C13 — Xe tăng 3D: từ trên, chúi mũi (2 hình) và bồn nước thật · `assets/cast/_goc/C13.png` · `--parts 3` · tham chiếu: P01

| # | File | Dùng ở |
|---|---|---|
| 1 | `tank_tren.png` — nhìn gần thẳng từ trên xuống, mũi hướng lên | S018, S020 |
| 2 | `tank_chui.png` — nhìn ngang, mũi chúi xuống 35 độ, bám bùn | S019 |
| 3 | `bon_nuoc_that.png` — bồn nước tròn bằng sắt trên chân gỗ, có vòi nhỏ giọt | S016 |

```
Create one image: a sheet of separate 3D-rendered game objects for a vertical Vietnamese history video, rendered in exactly the same stylized 3D video-game look as the first attached picture (clean smooth simplified surfaces, vivid solid colors, soft light; NOT flat 2D). The object is the same early British World War I tank as in that picture: a huge RHOMBOID (diamond-shaped) riveted steel hull, caterpillar tracks running all the way around the outside of the hull on both sides, NO turret, one gun sponson box on each side with one short gun barrel, plain mud-brown and olive-grey steel, completely unmarked, no people.
Figure 1: the tank seen almost straight from ABOVE, its nose pointing UP to the top of the picture, simple and readable at a very small size. Figure 2: exact SIDE view, nose pointing to the RIGHT and tilted steeply DOWN by about 35 degrees as if it had dived into a hole, brown mud on the tracks and the nose. Figure 3 is NOT a tank: a simple big round household WATER TANK of riveted grey-blue iron standing on four short wooden legs, with one brass tap at the lower front and one single water drop falling from it, its front completely blank.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: turret, modern tank, text, letters, numbers, flags, emblems, people, watermark, logo, magenta or pink on the objects, ground, cast shadow, smoke, fire.
```

## C14 — Cỗ xe trong lá thư (2 hình) · `assets/cast/_goc/C14.png` · `--parts 2` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `xe_x.png` — cái hộp thép tán đinh hình chữ X, có mắt cửa sổ nhỏ | S034, S035 |
| 2 | `xeng.png` — một cái xẻng khổng lồ, dựng thẳng, lưỡi ở dưới | S035 |

```
Create one image: a sheet of separate objects for a vertical Vietnamese history video. Match the drawing style of the attached reference sheet (thick uniform dark-brown outlines, flat solid colors, very few details).
FLAT 2D cartoon objects with thick uniform dark-brown outlines, like cut-out paper models in a pop-up book.
Figure 1: a funny imaginary armored machine whose whole body is a big fat riveted steel box in the shape of a capital letter X, grey steel, two tiny square windows in the middle like surprised eyes, a little smoke pipe on top, no wheels, no tracks, no people. Figure 2: ONE giant old-fashioned digging shovel standing upright, long wooden handle with a T-shaped grip at the top, wide steel blade at the bottom.
Draw the 2 objects side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C15 — Tấm bạt, cuộn dây thép gai, khe nhìn (3 hình) · `assets/cast/_goc/C15.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `tam_bat.png` — tấm bạt vải nhỏ, phủ như đang đậy trên nóc một vật to, mép rủ xuống | S009 |
| 2 | `day_thep_gai.png` — cọc gỗ và cuộn dây thép gai, nhìn ngang | S008 |
| 3 | `khe_mat.png` — khe nhìn hình chữ nhật trên thép, một đôi mắt ngó ra | S003 |

```
Create one image: a sheet of separate objects for a vertical Vietnamese history video. Match the drawing style of the attached reference sheet (thick uniform dark-brown outlines, flat solid colors, very few details).
FLAT 2D cartoon objects with thick uniform dark-brown outlines.
Figure 1: one too small olive-green canvas tarpaulin, hanging as if it covered only the top of a big box (do not draw the box), short wavy hanging edges, two loose ropes at the corners. Figure 2: two short crossed wooden posts with a round coil of simple barbed wire between them, side view. Figure 3: a horizontal rectangular vision slit in a small dark-grey riveted steel plate; inside the dark slit two big round white eyes with small black pupils peek out, worried and curious, looking at the viewer; only the eyes, no face.
Draw the 3 objects side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## Hiệu ứng dựng bằng mã (không vẽ ảnh, làm ở bước dựng sau G3)

| Tên trong `template_props` | Là gì | Cảnh |
|---|---|---|
| `labels` | nhãn dán trên thân xe theo 4 góc: đóng dấu, bong góc, lật mặt, bay theo gió, xoay tít | S001, S002, S003, S011, S015, S016, S017, S030, S036, S037, S038, S039 |
| `order` | thanh đơn hàng ba chấm (đóng gói · vận chuyển · đã giao), thiết kế riêng của tập | S017, S020, S030 |
| `phieu` | tờ phiếu gửi hàng hiện từng dòng theo lời, có dấu đỏ | S014 |
| `fleet` | bảng 49 xe tí hon bảy hàng bảy cột; 17 xe xám đi, 32 xe sáng | S018, S020 |
| `tracers` | vệt đạn quét ngang mặt đất | S006 |
| `paint` | vệt sơn trắng hiện theo cọ (không phải chữ) | S013, S014 |
| `mist` | sương trắng có độ dày thay đổi | S026, S027, S028, S030 |
| `ripple` | gợn nước trong cốc | S026 |
| `shadow_wipe` | bóng xe phủ xuống | S029 |
| `snow` | tuyết rơi quanh một người | S012 |
| `smoke` | khói mỏng | S019, S036 |
| `heat` | hơi nóng rung | S022 |
| `scribble` | nét bút chì nguệch ngoạc trên trang thư (không thành chữ) | S034, S035 |
| `cam` | máy quay bay theo mốc | S038 |
| `places` | tên chặng ANH, PHÁP, VIỆT | S038 |
| `route` | đường bay chấm chấm | S038 |
| `source_note` | dòng nguồn nhỏ (đã có từ ep22) | S033, S034, S035 |

Khuôn chung `anim_scene` chỉ được **thêm** các phần này; cảnh của tập cũ không có các mục trên nên dựng lại vẫn như trước.
