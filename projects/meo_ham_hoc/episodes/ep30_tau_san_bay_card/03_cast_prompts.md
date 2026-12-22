---
ep_id: ep30_tau_san_bay_card
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-15
---

# Ảnh tách lớp — ep30_tau_san_bay_card

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Tham chiếu `ref` = `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`. Tách: `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> - **Anh Náo** (người thật): khuôn chibi chung, không dựng giống mặt; nhận ra bằng **áo thợ xanh bạc + khăn vàng vắt cổ**. Luôn điềm tĩnh.
> - **Anh Hùng** (người thật): áo bà ba nâu đất, da sẫm hơn. Luôn điềm tĩnh.
> - **Đồng đội lần đầu (1963)** là nhân vật chung, đội mũ vải xanh rêu: các nguồn lệch nhau về việc ai đi cùng, nên không gọi tên.
> - **Viên cảnh sát** là nhân vật hư cấu, áo trắng, mũ trắng, không phù hiệu. Là người Việt nên không dùng màu xám thép, tím than (kinh thánh mục 6). Tiếng cười rơi vào nhân vật này.
> - **An toàn:** khối thuốc nổ chỉ là bọc vải dầu buộc dây, không dây điện, không đồng hồ, không cấu tạo. Không vẽ người bị nạn. Tàu không số hiệu, không cờ.
> - **Máy tự dựng, không cần vẽ:** `kim_gio.png`, `kim_phut.png` (kim đồng hồ).
> - Hai hình một nhịp `xuong_cheo_a` ↔ `xuong_cheo_b` phải trùng khung, trùng cỡ, trùng vị trí.

## C1 — Anh Náo ban ngày (3 hình) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `nao_dung.png` — đứng nghiêng sang phải, túi đồ nghề vải trên vai, điềm tĩnh | S004, S015 |
| 2 | `nao_di.png` — đi thẳng về phía người xem, túi đồ nghề, mặt bình thản | S042, S043, S044 |
| 3 | `nao_lung.png` — nhìn từ sau lưng, ngước đầu lên cao | S010 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw these NEW characters.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses — THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions. He carries a small brown canvas tool bag with a shoulder strap.
Pose 1: standing, three-quarter view facing RIGHT, one hand on the strap of the tool bag, looking to the right, calm. Pose 2: walking straight TOWARD the viewer, front view, one foot ahead, the tool bag on his shoulder, relaxed and ordinary, mouth closed, like any morning at work. Pose 3: seen from BEHIND, standing still, head tilted back, looking up at something enormous.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Anh Náo quay lại gỡ mìn (3 hình) · `assets/cast/_goc/C2.png` · `--parts 3` · tham chiếu: ref, C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `nao_bo.png` — bò trong cống, quay phải | S005, S027 |
| 2 | `nao_go.png` — quỳ trong nước, hai tay ôm bọc vải dầu kéo ra, quay phải, mặt căng | S006 |
| 3 | `nao_vac.png` — còng lưng vác bọc nặng, đi sang trái | S007 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character — THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions. His clothes are wet and have a few mud smudges.
Also used: the bundle: a plain rounded parcel wrapped in dark-olive oilcloth and tied with rope (nothing else on it).
Pose 1: crawling on hands and knees, side view facing RIGHT, head up, focused. Pose 2: kneeling, side view facing RIGHT, both arms around the bundle, slowly pulling it toward his chest, lips pressed, eyebrows tense, two small sweat drops on the temple. Pose 3: side view facing LEFT, bent forward under the heavy bundle tied on his back, taking a careful step.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Hai người trong miệng cống (lần đầu) (2 hình) · `assets/cast/_goc/C3.png` · `--parts 2` · tham chiếu: ref, C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `hai_nin_tho.png` — hai cái đầu nhô lên, mím môi nín thở, nhìn sang phải | S001, S002 |
| 2 | `hai_nhin_nhau.png` — y hệt, quay sang nhìn nhau | S002 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions.
THE COMRADE OF 1963: another young Vietnamese dock worker, light-brown skin, round face, a flat olive-green cloth cap and a cream undershirt. Generic face, composed.
Pose 1: BUSTS ONLY (from the chest up, cut off by a flat straight horizontal line at the bottom as if behind a rim), the two men shoulder to shoulder, the young worker on the right and the comrade on the left, both hands of each man resting on the rim, both staring hard to the RIGHT, lips pressed, holding their breath, eyebrows tense, waiting. Pose 2: EXACTLY the same two busts, same size and position, a moment later: they have turned their heads to look at each other, eyebrows raised, silent, puzzled.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Anh Hùng bò trong cống; hai người gắn mìn (2 hình) · `assets/cast/_goc/C4.png` · `--parts 2` · tham chiếu: ref, C1, C2

| # | File | Dùng ở |
|---|---|---|
| 1 | `hung_bo.png` — Hùng bò trong cống, quay phải | S027 |
| 2 | `hai_gan.png` — nhìn từ sau lưng: hai người đứng trong nước ngang hông, cùng nâng bọc vải dầu lên quá đầu | S028 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions.
THE FRIEND: the young worker’s friend, a sturdy Vietnamese man in his thirties, darker tan skin, slightly wavy black hair, a plain EARTH-BROWN southern "áo bà ba" shirt with rolled sleeves, black trousers rolled to the knees, barefoot. Generic face. Always composed and dignified.
Also used: the bundle: a plain rounded parcel wrapped in dark-olive oilcloth and tied with rope (nothing else on it).
Pose 1: the friend alone, crawling on hands and knees, side view facing RIGHT, focused. Pose 2: the young worker (left) and the friend (right) together, seen from BEHIND, cut off at the hips by a flat straight horizontal line (they stand in water; do not draw the water), both lifting the bundle above their heads with both arms.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C5 — Xuồng chèo qua sông (hai hình một nhịp) (2 hình) · `assets/cast/_goc/C5.png` · `--parts 2` · tham chiếu: ref, C1, C4

| # | File | Dùng ở |
|---|---|---|
| 1 | `xuong_cheo_a.png` — xuồng quay phải: Hùng chèo phía sau, Náo ngồi mũi, giữa là tấm bạt phủ; mái chèo đưa ra trước | S016, S017, S019, S026, S030 |
| 2 | `xuong_cheo_b.png` — y hệt, mái chèo kéo ra sau | S016, S017, S019, S026, S030 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions.
THE FRIEND: the young worker’s friend, a sturdy Vietnamese man in his thirties, darker tan skin, slightly wavy black hair, a plain EARTH-BROWN southern "áo bà ba" shirt with rolled sleeves, black trousers rolled to the knees, barefoot. Generic face. Always composed and dignified.
THE BOAT: a small narrow brown wooden sampan with low sides, side view, bow pointing RIGHT, a big lump under a dull green tarpaulin in the middle.
Pose 1: the whole boat with the friend standing at the stern (left end) pushing one long wooden oar forward, and the young worker sitting at the bow (right end) looking ahead, the tarpaulin lump between them. Pose 2: EXACTLY the same boat, people, size and position a split second later: the oar pulled back and the friend leaning back a little. Cut the bottom of the boat with a flat straight horizontal line (the water line; do not draw the water).
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C6 — Anh Náo trả lời cảnh sát (2 hình) · `assets/cast/_goc/C6.png` · `--parts 2` · tham chiếu: ref, C1, C5

| # | File | Dùng ở |
|---|---|---|
| 1 | `xuong_noi.png` — cùng chiếc xuồng: Náo đứng, ngửa một bàn tay, nói bình thản; Hùng ngồi đè lên tấm bạt | S021 |
| 2 | `nao_can.png` — cận nửa người Náo, mặt sáng rực vì đèn pha, bình tĩnh, hơi nheo mắt | S020 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions.
THE FRIEND: the young worker’s friend, a sturdy Vietnamese man in his thirties, darker tan skin, slightly wavy black hair, a plain EARTH-BROWN southern "áo bà ba" shirt with rolled sleeves, black trousers rolled to the knees, barefoot. Generic face. Always composed and dignified.
THE BOAT: the same small narrow brown wooden sampan, side view, bow pointing RIGHT, the lump under a dull green tarpaulin.
Pose 1: the whole boat; the young worker stands near the bow, facing RIGHT and looking slightly up, one open palm turned up as if explaining something simple, mouth open a little, perfectly calm; behind him the friend sits squarely ON TOP of the tarpaulin lump with his hands on his knees, steady. Cut the bottom of the boat with a flat straight horizontal line. Pose 2: a large BUST of the young worker alone (from the chest up, flat cut at the bottom), three-quarter view facing RIGHT, lit by a strong white light from the right, eyes slightly narrowed, one eyebrow a little higher, a thin calm closed mouth: a man who has just had an idea.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C7 — Viên cảnh sát: xoa cằm, phẩy tay, chìa tay (3 hình) · `assets/cast/_goc/C7.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `cs_xoa_cam.png` — nửa người, xoa cằm, mắt sáng lên, nhìn sang trái | S022 |
| 2 | `cs_phay_tay.png` — nửa người, phẩy tay cho đi, cười | S024 |
| 3 | `cs_chia_tay.png` — nhoài người ra, chìa bàn tay chờ, cười toe | S031 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw these NEW characters.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses — THE POLICE CHIEF: a fictional middle-aged Vietnamese river policeman of 1964 Saigon, light tan skin, round cheeks, a small black moustache, a plain WHITE short-sleeved uniform shirt, light khaki trousers, a white peaked cap with a black visor, no badge, no insignia. He is vain, lazy and greedy in a light, good-natured comic way.
Pose 1: upper body (flat cut at the waist), three-quarter view facing LEFT, one mitten hand rubbing his chin, eyes wide and sparkling with interest, eyebrows up, a small greedy smile. Pose 2: upper body (flat cut at the waist), facing LEFT, waving one hand lazily as if saying "go on, go on", eyes half closed, a pleased grin. Pose 3: upper body (flat cut at the waist), leaning forward facing LEFT, one arm stretched out with the open palm up, waiting for his share, big hopeful grin, eyebrows high.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C8 — Viên cảnh sát gác chân; tàu cảnh sát (2 hình) · `assets/cast/_goc/C8.png` · `--parts 2` · tham chiếu: ref, C7

| # | File | Dùng ở |
|---|---|---|
| 1 | `cs_gac_chan.png` — ngồi ghế xếp, quay lưng ba phần tư, hai chân gác lan can, mũ sụp | S026 |
| 2 | `tau_cs.png` — tàu tuần tra nhỏ màu trắng nhìn ngang, mũi quay trái, viên cảnh sát ngồi gác chân trên boong | S019, S025, S030 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE POLICE CHIEF: a fictional middle-aged Vietnamese river policeman of 1964 Saigon, light tan skin, round cheeks, a small black moustache, a plain WHITE short-sleeved uniform shirt, light khaki trousers, a white peaked cap with a black visor, no badge, no insignia. He is vain, lazy and greedy in a light, good-natured comic way.
THE PATROL LAUNCH: a small white 1960s river patrol boat with a low cabin, a round searchlight on the roof and a thin railing; no markings, no flags.
Pose 1: the chief sits in a small wooden folding chair, seen from BEHIND in three-quarter view, both feet up on a piece of white railing, hands behind his head, cap tilted forward, completely relaxed. Pose 2: the whole patrol launch in side view, bow pointing LEFT, the chief small on its deck in the same chair with his feet up on the railing; cut the bottom of the boat with a flat straight horizontal line (the water line; do not draw the water).
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C9 — Hai người lấm bùn chờ nổ (2 hình) · `assets/cast/_goc/C9.png` · `--parts 2` · tham chiếu: ref, C1, C4

| # | File | Dùng ở |
|---|---|---|
| 1 | `hai_ngoi.png` — ngồi dựa nhau trên chiếu, người lấm bùn, nhìn sang phải | S032 |
| 2 | `hai_nam.png` — nhìn thẳng từ trên xuống: nằm ngửa cạnh nhau, mắt mở to nhìn lên | S033, S037 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE YOUNG WORKER: a calm young Vietnamese dock worker of 1964 in his late twenties, warm medium-brown skin, short neat black hair, a faded SKY-BLUE short-sleeved work shirt, khaki-brown trousers rolled to the shins, simple rubber sandals, and a MUSTARD-YELLOW cotton towel around his neck (his fixed sign in every scene). Generic face, no likeness of any real person or portrait photo. Always composed, steady and dignified: never comic, never crying, no meme expressions.
THE FRIEND: the young worker’s friend, a sturdy Vietnamese man in his thirties, darker tan skin, slightly wavy black hair, a plain EARTH-BROWN southern "áo bà ba" shirt with rolled sleeves, black trousers rolled to the knees, barefoot. Generic face. Always composed and dignified.
Both are covered in dry brown river mud: smudges and splashes on the clothes, arms, legs and cheeks (mud only, no wounds).
Pose 1: the two men sit side by side on the floor, front three-quarter view, knees up, tired and silent, both looking to the RIGHT at something on the wall. Pose 2: seen from DIRECTLY ABOVE: the two men lie on their backs next to each other, heads at the top, arms along the body, eyes wide open looking straight up at the viewer, mouths closed, tense and still.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C10 — Người cha và thợ cảng (3 hình) · `assets/cast/_goc/C10.png` · `--parts 3` · tham chiếu: ref, C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `cha_chi.png` — người cha thợ hồ đội nón lá, cầm bay, chỉ xuống đất | S015 |
| 2 | `tho_a.png` — thợ cảng đội nón lá đi về phía người xem | S043, S044 |
| 3 | `tho_b.png` — thợ cảng đội mũ vải đi về phía người xem | S043, S044 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images include this episode's earlier sheets: keep exactly the same faces, hair, clothes, colors, outline and scale for the same persons.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
THE FATHER: a Vietnamese bricklayer of about fifty, tan skin with two small wrinkles, gray hair, a conical palm-leaf hat, an off-white collarless work shirt with lime stains, gray-brown trousers rolled up, a small trowel in one hand. Gentle and wise. Generic face.
WORKER A: a Vietnamese dock worker with a conical palm-leaf hat and a moss-green shirt. WORKER B: a Vietnamese dock worker with a brown cloth cap, a white undershirt and a checkered scarf on one shoulder. Generic faces.
Pose 1: the father, full body, three-quarter view facing RIGHT, pointing DOWN at the ground in front of him with the trowel, smiling slightly. Pose 2: worker A, full body, walking toward the viewer. Pose 3: worker B, full body, walking toward the viewer.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C11 — Biểu tượng pin và bong bóng radio (3 hình) · `assets/cast/_goc/C11.png` · `--parts 3` · tham chiếu: —

| # | File | Dùng ở |
|---|---|---|
| 1 | `pin_do.png` — biểu tượng pin đỏ, chỉ còn một vạch | S001, S003, S006, S008, S035 |
| 2 | `pin_xanh.png` — biểu tượng pin xanh đầy vạch | S029 |
| 3 | `bong_radio.png` — bong bóng suy nghĩ có chiếc radio nhỏ | S022, S031 |

```
Create one image: a sheet of 3 separate objects for a vertical Vietnamese history video. Object 1: a big simple BATTERY ICON lying horizontally, thick white outline with a dark-brown edge, empty inside except ONE short glowing RED bar at the left end. Object 2: EXACTLY the same battery icon, filled with FOUR glowing GREEN bars. Object 3: a white comic thought bubble with a dark-brown outline and two small circles trailing to the lower right, containing a cute small 1960s portable transistor radio with an antenna (blank dial). Flat 2D cartoon icons, flat solid colors, thick uniform outlines.
Draw the 3 objects side by side, evenly spaced, each complete and LARGE. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: full people, text, letters, numbers, flags, logos, watermark, magenta or pink on the objects.
```

## C12 — Bọc vải dầu và bàn tay (2 hình) · `assets/cast/_goc/C12.png` · `--parts 2` · tham chiếu: C2

| # | File | Dùng ở |
|---|---|---|
| 1 | `khoi_min.png` — bọc vải dầu buộc dây (không thấy gì bên trong) | S001, S003, S008, S029, S035 |
| 2 | `tay_run.png` — cánh tay áo xanh bạc, bàn tay thò từ trái sang | S008 |

```
Create one image: a sheet of 2 separate objects for a vertical Vietnamese history video. Object 1: a plain rounded parcel wrapped in dark-olive oilcloth and tied crosswise with rope, front view, nothing else on it. Object 2: one cartoon arm of the same young worker as in the attached sheet, coming in horizontally from the LEFT and cut off flat at the left end, a faded sky-blue short sleeve, warm medium-brown forearm, one mitten hand with a tiny thumb reaching carefully to the RIGHT, two small sweat drops on the back of the hand. Flat 2D cartoon style with flat solid colors and thick uniform dark-brown outlines.
Draw the 2 objects side by side, evenly spaced, each complete and LARGE. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: full people, text, letters, numbers, flags, logos, watermark, magenta or pink on the objects.
```

