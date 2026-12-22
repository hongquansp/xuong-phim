---
ep_id: ep27_dia_dao_cu_chi
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-13
---

# Ảnh tách lớp — ep27_dia_dao_cu_chi

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. "Tham chiếu" trong từng tờ: `ref` = ảnh tham chiếu của kênh `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`; mọi tờ đều kèm ảnh này, cộng thêm các tờ ghi tên. Tách: `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Tổ đào là nhân vật chung**, không phải người có thật nào: hai thanh niên A (khăn rằn quàng cổ) và B (khăn rằn buộc trán, da sẫm hơn), một chị, một bác đội nón lá, một cậu bé. Theo khuôn du kích Nam Bộ của ep22 (áo bà ba đen than, khăn rằn). Luôn điềm tĩnh, không làm trò cười.
>
> **Cụ cựu binh** ở cảnh S011 là hình minh họa "một cựu binh kể", không vẽ giống ai, không nêu tên.
>
> **Phe địch:** lính đi tuần mặc phục trang **xám thép viền tím than** theo kinh thánh nhân vật (mục 6, điều 1: màu này chỉ dành cho quân xâm lược), không phù hiệu, không cờ, súng khoác vai chĩa trời. Được phép uể oải, ngáp (phe địch chủ quan), không bôi nhọ, không phóng đại nét chủng tộc.
>
> **An toàn (brief):** không cờ, không phù hiệu, không máu, không vết thương, không người chết hay bị thương; máy bay B-52 chỉ là bóng rất nhỏ trên nền hố bom (vẽ trong nền P10).
>
> **Hai hình một nhịp:** các cặp `*_len` ↔ `*_xuong` / `*_dao_ngang_len` ↔ `*_dao_ngang` phải **trùng khung, trùng cỡ, trùng vị trí** — khi dựng, hai hình đổi nhau theo từng tiếng của lời đọc thành nhát cuốc.

## C1 — Du kích A — bổ cuốc, tụt xuống giếng (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `a_cuoc_len.png` — đứng quay phải, hai tay giơ cuốc cao quá đầu | S001, S003, S006, S037, S038 |
| 2 | `a_cuoc_xuong.png` — y hệt, cuốc đã bổ xuống ngang bàn chân (hai hình đổi nhau thành nhát bổ) | S001, S003, S006, S037, S038 |
| 3 | `a_xuong.png` — nhìn thẳng, tay chân dạng ra chống hai bên thành giếng, tụt xuống | S006 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, determined young Vietnamese village guerrilla of Cu Chi in the 1960s, a man in his early twenties: warm medium-brown skin, short black hair, a black-and-white checkered cotton scarf ("khăn rằn") knotted around his neck, a plain soft charcoal-black southern Vietnamese "áo bà ba" shirt with long sleeves rolled up to the elbows and small buttons, loose black trousers rolled up to the knees, barefoot. His tool is a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: standing, side three-quarter view facing RIGHT, both mitten hands holding the hoe raised high above his head, blade up, ready to strike down at the ground just in front of his feet; calm focused face. Pose 2: EXACTLY the same person, size and position a split second later: body bent forward, the hoe swung down so that its blade is at the level of his feet in front of him (do not draw the ground). Pose 3: seen from the front, climbing DOWN a narrow vertical shaft: both arms stretched out sideways with the mitten hands pressing on invisible walls, both legs spread with the feet pressing on invisible walls, looking down calmly (do not draw the walls).
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Du kích A — đào ngang trong hầm, lắng nghe (3 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `a_dao_ngang_len.png` — ngồi thụp quay phải, cuốc kéo ra sau vai | S004, S005, S017, S018, S021, S022, S023, S029, S030, S034, S035, S036 |
| 2 | `a_dao_ngang.png` — y hệt, cuốc vung ngang ra trước (hai hình đổi nhau thành nhát đào) | S005, S017, S018, S021, S022, S023, S029, S030, S033, S034, S035 |
| 3 | `a_nghe.png` — ngồi thụp quay phải, cuốc buông, nghiêng đầu lắng nghe | S019, S020 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same young man: keep exactly the same face, hair, scarf, clothes, colors, outline and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, determined young Vietnamese village guerrilla of Cu Chi in the 1960s, a man in his early twenties: warm medium-brown skin, short black hair, a black-and-white checkered cotton scarf ("khăn rằn") knotted around his neck, a plain soft charcoal-black southern Vietnamese "áo bà ba" shirt with long sleeves rolled up to the elbows and small buttons, loose black trousers rolled up to the knees, barefoot. His tool is a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: crouching very low on one knee in a cramped space, side view facing RIGHT, the hoe held in both hands and drawn back over his shoulder, ready to swing forward horizontally. Pose 2: EXACTLY the same crouch, size and position a split second later: the hoe swung forward horizontally, its blade pointing to the RIGHT at shoulder height as if biting into an earth wall in front of him (do not draw the wall). Pose 3: the same low crouch facing RIGHT, the hoe resting on the floor beside him, head tilted a little toward the right, eyes half closed, eyebrows concentrated, completely still, listening.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE, all with the same head size.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Du kích A — gom đất, mừng gặp nhau, ngước nhìn trần hầm (3 tư thế) · `assets/cast/_goc/C3.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `a_gom_dat.png` — ngồi xổm, dùng ki tre gom đất đỏ vào thúng | S007 |
| 2 | `a_vui.png` — ngồi thụp quay phải, vươn tay ra đón, cười nhẹ nhõm | S025, S026 |
| 3 | `a_nhin_len.png` — ngồi thụp quay phải, cầm cuốc, ngước nhìn lên trần | S036 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same young man: keep exactly the same face, hair, scarf, clothes, colors, outline and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, determined young Vietnamese village guerrilla of Cu Chi in the 1960s, a man in his early twenties: warm medium-brown skin, short black hair, a black-and-white checkered cotton scarf ("khăn rằn") knotted around his neck, a plain soft charcoal-black southern Vietnamese "áo bà ba" shirt with long sleeves rolled up to the elbows and small buttons, loose black trousers rolled up to the knees, barefoot. His tool is a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: squatting, three-quarter view facing RIGHT, scooping loose red soil with a small flat woven bamboo dustpan ("ki") into a round woven bamboo basket full of fresh red-orange soil standing on the floor in front of him (draw the dustpan, the basket and the soil). Pose 2: crouching low, side view facing RIGHT, one arm stretched straight forward with an open mitten hand reaching out to greet someone, a big warm relieved smile, bright eyes, a few small smudges of red soil on the cheeks and clothes (dirt only, no wounds). Pose 3: crouching low, side view facing RIGHT, holding the hoe in both hands, pausing and looking straight UP at the ceiling above him, eyebrows slightly raised, mouth closed, alert and calm.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Du kích B — bổ cuốc, mừng gặp nhau (3 tư thế) · `assets/cast/_goc/C4.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `b_cuoc_len.png` — đứng quay trái, giơ cuốc cao quá đầu | S001, S037, S038 |
| 2 | `b_cuoc_xuong.png` — y hệt, cuốc bổ xuống ngang bàn chân | S001, S037, S038 |
| 3 | `b_vui.png` — ngồi thụp quay trái, vươn tay ra đón, cười nhẹ nhõm | S025, S026 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character. The first attached image shows his teammate: same style and same clothes, but a different face, skin and hair as described.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: another young Vietnamese village guerrilla of Cu Chi in the 1960s, a man of about twenty: darker warm brown skin, a round face, short spiky black hair, a black-and-white checkered cotton scarf tied as a HEADBAND around his forehead, the same plain charcoal-black "áo bà ba" shirt with sleeves rolled up, loose black trousers rolled up to the knees, barefoot. His tool is a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: standing, side three-quarter view facing LEFT, both mitten hands holding the hoe raised high above his head, blade up, ready to strike down at the ground just in front of his feet. Pose 2: EXACTLY the same person, size and position a split second later: body bent forward, the hoe swung down so that its blade is at the level of his feet (do not draw the ground). Pose 3: crouching low, side view facing LEFT, one arm stretched straight forward with an open mitten hand reaching out to greet someone, a big warm relieved smile, a few small smudges of red soil on the cheeks (dirt only, no wounds).
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C5 — Du kích B — đào ngang trong hầm (2 tư thế) · `assets/cast/_goc/C5.png` · `--parts 2` · tham chiếu: C4 + C2

| # | File | Dùng ở |
|---|---|---|
| 1 | `b_dao_ngang_len.png` — ngồi thụp quay trái, cuốc kéo ra sau vai | S004, S005, S017, S020, S021, S022, S023, S035, S036 |
| 2 | `b_dao_ngang.png` — y hệt, cuốc vung ngang ra trước | S005, S017, S020, S021, S022, S023, S035 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of this man and the second one shows the crouching digging poses of his teammate: draw THIS man (round face, darker skin, checkered headband) in the same two crouching poses, but facing LEFT.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: another young Vietnamese village guerrilla of Cu Chi in the 1960s, a man of about twenty: darker warm brown skin, a round face, short spiky black hair, a black-and-white checkered cotton scarf tied as a HEADBAND around his forehead, the same plain charcoal-black "áo bà ba" shirt with sleeves rolled up, loose black trousers rolled up to the knees, barefoot. His tool is a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: crouching very low on one knee in a cramped space, side view facing LEFT, the hoe held in both hands and drawn back over his shoulder, ready to swing forward horizontally. Pose 2: EXACTLY the same crouch, size and position a split second later: the hoe swung forward horizontally, its blade pointing to the LEFT at shoulder height as if biting into an earth wall in front of him (do not draw the wall).
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C6 — Chị du kích (3 tư thế) · `assets/cast/_goc/C6.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `c_keo_thung.png` — đứng quay trái, ngả người kéo dây từng nắm | S008 |
| 2 | `c_do_dat.png` — đứng quay phải, nghiêng thúng đổ đất đỏ | S013, S016, S026 |
| 3 | `c_chuyen_thung.png` — ngồi thụp quay trái, chuyền thúng đất ra sau, ngoái nhìn | S034 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, strong young Vietnamese village woman guerrilla of Cu Chi in the 1960s, about twenty-five: light warm brown skin, long black hair tied in a low bun, a black-and-white checkered scarf over her shoulders, a plain charcoal-black "áo bà ba" shirt, loose black trousers, barefoot. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: standing, three-quarter view facing LEFT, leaning back, both mitten hands pulling a thin brown rope hand over hand; the rope goes down out of the drawing at the lower left (draw only a short piece of rope in her hands); determined calm face. Pose 2: standing, side view facing RIGHT, tipping a round woven bamboo basket full of fresh red-orange soil forward with both hands, a short stream of red soil pouring out of it. Pose 3: crouching low, three-quarter view facing LEFT, passing a round woven bamboo basket full of fresh red-orange soil backward to the right with both hands, looking back over her shoulder with a small encouraging smile.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C7 — Bác lớn tuổi (3 tư thế) · `assets/cast/_goc/C7.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `d_ganh_dat.png` — đi ra xa, thấy sau lưng, gánh hai thúng đất | S009 |
| 2 | `d_vun_dat.png` — ngồi xổm quay trái, vỗ đất cho bằng | S027 |
| 3 | `d_dao_ngang.png` — ngồi thụp quay trái, vung cuốc ngang | S034 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, kind older villager of Cu Chi in the 1960s, in his late fifties: tan skin, short grey hair, a thin grey moustache, a cream palm-leaf conical hat ("nón lá") worn tilted back so that the whole face is clearly visible, a faded dark-brown "áo bà ba" shirt, loose black trousers rolled up, barefoot. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: walking AWAY from the viewer toward the upper LEFT, seen three-quarters from behind, a long bamboo shoulder pole on his right shoulder with a round woven bamboo basket full of fresh red-orange soil hanging from each end by ropes. Pose 2: squatting, three-quarter view facing LEFT, both mitten hands patting loose brown soil flat on the ground in front of him (draw a small heap of soil under his hands), calm focused face. Pose 3: crouching low on one knee, side view facing LEFT, swinging a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it forward horizontally as if digging into an earth wall in front of him (do not draw the wall).
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C8 — Nông dân cày, cụ cựu binh thời nay, cậu bé (3 hình) · `assets/cast/_goc/C8.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `cay_trau.png` — bác nông dân theo con trâu kéo cày, đi sang phải | S014, S015 |
| 2 | `cuu_binh_ke.png` — cụ cựu binh thời nay ngồi kể, một tay giơ lên giải thích | S011 |
| 3 | `e_nhan_thung.png` — cậu bé ngồi quay phải, hai tay đón thúng đất | S034 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figure 1: a middle-aged farmer of the 1960s (tan skin, cream palm-leaf conical hat, plain brown shirt, black trousers rolled up, barefoot) walking toward the RIGHT behind a plump grey water buffalo with curved horns that pulls a simple wooden plough with one handle; the farmer holds the plough handle; the buffalo in the same flat cartoon style, friendly, no blush marks needed on the buffalo. Figure 2: a kind Vietnamese old man of TODAY, in his eighties: short white hair, white eyebrows, gentle wrinkles at the eyes, warm brown skin, a plain faded olive-green shirt with two chest pockets and NO badges, dark trousers, sitting on a simple low wooden stool facing the viewer, telling a story with an open mouth, one hand raised to explain. Figure 3: a cheerful village boy of about fourteen of the 1960s (light brown skin, short black hair with a fringe, a faded white short-sleeved shirt, black shorts, barefoot) crouching, three-quarter view facing RIGHT, both arms stretched forward to receive a round woven bamboo basket full of fresh red-orange soil, smiling. Generic faces, no likeness of any real person.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C9 — Lính địch đi tuần (2 tư thế) · `assets/cast/_goc/C9.png` · `--parts 2` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `linh_tuan_a.png` — đi sang phải, uể oải, súng khoác vai chĩa trời | S036 |
| 2 | `linh_tuan_b.png` — đi sang phải, ngáp, súng khoác vai chĩa trời | S036 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The characters: fictional foreign patrol soldiers of the 1960s war, following the channel's rule for the enemy side: plain round STEEL-GREY helmets, steel-grey uniforms with dark navy-purple collars and trims, dark belts and boots, a plain dark rifle slung on the shoulder with the barrel pointing UP (never aimed); NO insignia, NO badges, NO flags, NO name tags, NO unit signs. Generic faces with light tan skin, no exaggerated ethnic features. They walk casually, bored, completely unaware of anything under their feet.
Pose 1: soldier A walking toward the RIGHT in side view, relaxed, one thumb hooked in the rifle sling, half-closed bored eyes. Pose 2: soldier B, taller and rounder, walking toward the RIGHT in side view, yawning with a hand in front of his mouth, rifle slung on the other shoulder.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C10 — Đồ vật: thúng đất, ụ đất, vệt đất, nắm lá (4 món) · `assets/cast/_goc/C10.png` · `--parts 4` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `thung_dat.png` — thúng tre đầy đất đỏ, quai dây buộc ở trên | S008 |
| 2 | `ma_dat.png` — ụ đất đỏ tươi thấp | S016, S027 |
| 3 | `vet_dat_do.png` — vệt đất đỏ rải dài trên mặt ruộng | S013, S014, S015 |
| 4 | `la_phu.png` — nắm cành lá xanh và lá khô để phủ | S027 |

```
Create one image: a sheet of four separate OBJECTS for a vertical Vietnamese history video. Match the drawing style of the attached reference sheet (thick uniform dark-brown outlines, flat solid colors, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Object 1: a round woven bamboo basket full of fresh red-orange soil, with two short brown ropes tied to its rim and meeting in a loop above it, as if hanging. Object 2: one low rounded mound of fresh bright red-orange soil, wider than tall. Object 3: one long flat streak of fresh red-orange soil spread on the ground, seen from a low angle, like a flattened ribbon of loose soil, much wider than tall. Object 4: one small bundle of green leafy branches mixed with a few dry brown leaves, lying flat.
No person, no hands, no faces.
Draw the 4 objects side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C11 — Đồ vật: lưỡi cuốc, hai bàn tay (3 món) · `assets/cast/_goc/C11.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `luoi_cuoc.png` — cái cuốc nhìn nghiêng, lưỡi chúc xuống trái | S028 |
| 2 | `tay_voi.png` — bàn tay áo đen lấm đất vươn từ dưới trái lên | S024 |
| 3 | `tay_qua_lo.png` — bàn tay xòe nhìn thẳng, như thò qua lỗ vách | S024 |

```
Create one image: a sheet of three separate OBJECTS for a vertical Vietnamese history video. Match the drawing style of the attached reference sheet (thick uniform dark-brown outlines, flat solid colors, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Object 1: a simple Vietnamese hoe ("cuốc"): a short straight wooden handle and a wide flat dark iron blade set at a right angle to it, in side view, the blade at the lower LEFT pointing down, the handle going up to the right. Object 2: one simple mitten hand with a tiny thumb and a short piece of rolled-up charcoal-black sleeve, reaching from the lower LEFT toward the upper right, fingers open, a little dusty with red soil. Object 3: one simple mitten hand with fingers spread, seen straight from the FRONT, coming toward the viewer as if poking through a hole, a little red soil on it, a short piece of charcoal-black sleeve behind it.
Same skin tone as the young man in the attached sheet. No faces, no bodies.
Draw the 3 objects side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## Hiệu ứng dựng bằng mã (không vẽ ảnh)

| Tên trong `template_props` | Là gì | Cảnh | Tình trạng |
|---|---|---|---|
| `file_talk + talk_blocks` | nhát cuốc: hai tư thế đổi nhau theo từng tiếng của lời đọc | nhiều cảnh | có sẵn |
| `taps` | vòng tiếng gõ trắng lan ra từ chỗ lưỡi cuốc chạm đất, theo các khung trong beats | S020, S021, S022, S023 | **làm mới sau G3** (khuôn chung chỉ thêm) |
| `layers[].alt_at` | bổ thêm nhát cuốc ở các khung chỉ định khi lời đọc đang lặng (khoảng lặng 1,5 s sau "Gần hơn nữa") | S022, S023 | **làm mới sau G3** |
| `pointers[].color` | mũi tên chấm chấm màu đỏ (ta) thay màu xanh mặc định | S005 | **làm mới sau G3** |
| `pointers` | mũi tên/thước máy dựng: bề rộng, độ sâu giếng; 6 m hầm | S003, S005, S030 | có sẵn |
| `tags (stamp)` | dấu "1", "2" trên hai miệng giếng | S002 | có sẵn |
| `night` | trời sáng lên rồi tối lại (một ngày đào) | S030 | có sẵn |
| `cam` | máy đẩy/lùi theo điểm | S016, S031, S036 | có sẵn |
| `multi` | nhiều người đào hiện khắp các nhánh hầm | S033 | có sẵn |
| `rope` | dây kéo thúng | S008 | có sẵn |
| `source_note` | dòng nguồn nhỏ | S011, S029, S032, S035, S036 | có sẵn |
| `layers[].dark` | người tối dần thành bóng khi "tối om" | S018 | có sẵn |

Âm thanh: tiếng gõ của S020–S023 dựng bằng mã từ một mẫu "cốc" vào đất theo đúng các khung `taps` (tệp `taps_s0NN`), to dần; nhạc nền tắt hẳn từ S022 tới hết S023, vào lại ở S024 (chữ "thông").
