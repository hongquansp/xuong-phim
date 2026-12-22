---
ep_id: ep22_doi_quan_ong_vo_ve
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-11
---

# Ảnh tách lớp — ep22_doi_quan_ong_vo_ve

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. "Tham chiếu" trong từng tờ: `ref` = ảnh tham chiếu của kênh `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`; mọi tờ đều kèm ảnh này, cộng thêm các tờ ghi tên. Tách: `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Anh Nguyễn Văn Tư là người thật** → khuôn chibi chung, **không dựng giống mặt** (`rules.md` mục 1). Nhận ra bằng nón lá đội ngửa, khăn rằn, áo bà ba đen than và tên ở lời đọc. Luôn điềm tĩnh; chuyện cười để ở đàn ong, hình nộm, quận trưởng.
>
> **Màu quân phục, khác cột gợi ý hình của kịch bản:** kịch bản ghi "áo trơn xám thép". Kinh thánh nhân vật của kênh dành xám thép cho quân xâm lược; quận trưởng và lính bảo an là người Việt phía chính quyền Sài Gòn nên mặc **kaki vàng đất trơn**, không phù hiệu. Hình nộm và người lính ở bài hai mặc rằn ri trơn.
>
> **An toàn (brief):** không cờ, không phù hiệu, không máu, không người ngã gục, không cảnh ong đốt người, không chĩa súng, không chỉ cách lấy hay buộc tổ ong.
>
> **Con ong** vẽ đúng ong vò vẽ: eo thon, không lông, bụng đen có một khoang vàng cam. Không vẽ thành ong mật.

## C1 — Học trò ong (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3` · tham chiếu: ref

> Đã vẽ lại thành `C1b.png` (bản đầu vẽ ong ngồi ghế gỗ): bản dựng dùng C1b, C1 chỉ giữ làm tham chiếu kiểu ong.

| # | File | Dùng ở |
|---|---|---|
| 1 | `ong_hoc_tro.png` — ong đứng thẳng, ưỡn ngực, quay trái, nghiêm như học trò | S003, S004, S006, S013, S019, S030 |
| 2 | `ong_gian.png` — khựng lại, râu dựng đứng, trừng mắt: ngửi thấy mùi giặc | S006, S026 |
| 3 | `ong_ngo.png` — nhìn thẳng, hai tay xòe nhún vai, không hiểu gì | S012 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
The character is ONE original cartoon HORNET (the Southeast Asian lesser banded hornet, NOT a honeybee: no fur, not chubby): slim black-brown body with a very thin waist, a pointed abdomen with exactly ONE broad bright orange-yellow band on its front part and a plain black tip, an orange-brown round head as big as the body, two short black antennae, two pairs of pale translucent light-grey wings; two thin dark noodle arms ending in tiny round mitten hands and short thin legs. FACE: two big round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks. Funny, proud and serious like a little pupil or soldier, never scary.
Pose 1: sitting upright on its legs like a perfect pupil on a school bench, side three-quarter view facing LEFT, wings folded neatly on the back, chest out, chin up, very proud. Pose 2: the same seat, suddenly alarmed: body stiff and leaning forward, both antennae standing straight up, eyes wide open and glaring at the viewer, angry V-shaped eyebrows, wings half raised, both fists closed. Pose 3: facing the viewer, hovering with open wings, both arms spread in a big confused shrug, eyebrows up, tiny open mouth.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Ong bay (3 hình) · `assets/cast/_goc/C2.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `ong_bay_a.png` — bay nghiêng quay trái, cánh giơ lên | S001, S002, S003, S010, S011, S015, S025, S028, S031, S032 |
| 2 | `ong_bay_b.png` — y hệt, cánh hạ xuống (hai hình đổi nhau thành vỗ cánh) | S001, S002, S010, S015, S025, S028, S031, S032 |
| 3 | `ong_lao.png` — lao như mũi tên sang phải, mặt quyết tâm | S025 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same hornet: keep exactly the same face, body, colors and outline.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
The character is ONE original cartoon HORNET (the Southeast Asian lesser banded hornet, NOT a honeybee: no fur, not chubby): slim black-brown body with a very thin waist, a pointed abdomen with exactly ONE broad bright orange-yellow band on its front part and a plain black tip, an orange-brown round head as big as the body, two short black antennae, two pairs of pale translucent light-grey wings; two thin dark noodle arms ending in tiny round mitten hands and short thin legs. FACE: two big round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks. Funny, proud and serious like a little pupil or soldier, never scary.
Figure 1: the hornet flying in pure side view facing LEFT, determined face, body slightly tilted, wings raised straight UP. Figure 2: EXACTLY the same drawing as figure 1 (same size, same position, same face, same body), only the wings point DOWN. Figure 3: the hornet diving at full speed toward the RIGHT like an arrow, body stretched horizontally, both fists forward, wings swept back, brave angry eyebrows.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Ong vai phụ (3 tư thế) · `assets/cast/_goc/C3.png` · `--parts 3` · tham chiếu: C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `ong_ngui.png` — nhắm mắt, ngửi, mặt dễ chịu | S017, S018, S036, S040 |
| 2 | `ong_gac.png` — đứng gác nghiêm, tay chào | S009, S024, S033 |
| 3 | `ong_lac_dau.png` — xua tay lắc đầu, nghiêm khắc | S027 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same hornet: keep exactly the same face, body, colors and outline.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
The character is ONE original cartoon HORNET (the Southeast Asian lesser banded hornet, NOT a honeybee: no fur, not chubby): slim black-brown body with a very thin waist, a pointed abdomen with exactly ONE broad bright orange-yellow band on its front part and a plain black tip, an orange-brown round head as big as the body, two short black antennae, two pairs of pale translucent light-grey wings; two thin dark noodle arms ending in tiny round mitten hands and short thin legs. FACE: two big round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks. Funny, proud and serious like a little pupil or soldier, never scary.
Pose 1: sitting relaxed, side three-quarter view facing RIGHT, eyes closed, nose lifted, sniffing happily, wings folded, peaceful little smile. Pose 2: standing guard straight as a soldier, three-quarter view facing LEFT, one mitten hand saluting at the forehead, very serious. Pose 3: hovering, three-quarter view facing LEFT, one arm stretched out with an open palm saying "no, no", head tilted, strict eyebrows, mouth a flat line.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Anh Tư (3 tư thế) · `assets/cast/_goc/C4.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `tu_di.png` — bước đi sang phải, ngước nhìn lên, điềm tĩnh | S007, S013, S018 |
| 2 | `tu_chuom_ma.png` — ngồi, chườm khăn lên má, bình thản nghĩ ngợi | S011 |
| 3 | `tu_treo_ao.png` — hai tay với lên cao như đang mắc áo | S014 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, kind and clever Vietnamese village guerrilla of the early 1960s, a young man in his mid twenties: warm medium-brown skin, short black hair, a cream palm-leaf conical hat ("nón lá") worn tilted back so that the whole face is clearly visible, a black-and-white checkered cotton scarf ("khăn rằn") around his neck, a plain soft charcoal-black southern Vietnamese "áo bà ba" shirt with long sleeves and small buttons, loose plain black trousers rolled up a little, simple dark sandals. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Pose 1: walking toward the RIGHT, seen three-quarters, arms relaxed, looking up ahead with attentive calm eyes and a faint smile. Pose 2: sitting on the edge of a low step (do not draw the step), three-quarter view facing RIGHT, one hand holding a folded white cloth against his cheek, that cheek only slightly puffed under the cloth, eyes open and thoughtful, peaceful mouth, not in pain. Pose 3: standing, three-quarter view from the side facing RIGHT, both arms raised up high as if hanging clothes on a pole above him (do not draw the pole or clothes), looking up, gentle smile.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (standing figures about 85% of the image height, the sitting figure about 60%), same scale of head.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C5 — Anh Tư (2 tư thế) và bàn tay · `assets/cast/_goc/C5.png` · `--parts 3` · tham chiếu: C4

| # | File | Dùng ở |
|---|---|---|
| 1 | `tu_nhin_len.png` — nửa người, cận, mặt ngước nhìn lên bên phải | S009 |
| 2 | `tu_giat_day.png` — ngồi thấp, quay phải, hai tay nắm dây, súng khoác lưng | S035 |
| 3 | `tay_giat_day.png` — cận bàn tay và cổ tay áo đen nắm chặt sợi dây | S023 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same man: keep exactly the same face, hat, scarf, clothes, colors and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all poses: a calm, kind and clever Vietnamese village guerrilla of the early 1960s, a young man in his mid twenties: warm medium-brown skin, short black hair, a cream palm-leaf conical hat ("nón lá") worn tilted back so that the whole face is clearly visible, a black-and-white checkered cotton scarf ("khăn rằn") around his neck, a plain soft charcoal-black southern Vietnamese "áo bà ba" shirt with long sleeves and small buttons, loose plain black trousers rolled up a little, simple dark sandals. Generic face (no likeness of any real person or portrait photo). Always composed and dignified: no comic, crying or meme expressions, no wounds.
Figure 1: LARGE bust (head and shoulders only), three-quarter view facing RIGHT, face lifted, eyes looking up to the upper right, curious and calm. Figure 2: crouching low on one knee, side three-quarter view facing RIGHT, both mitten hands together in front of his chest holding the short end of a thin brown rope, an old plain rifle slung across his BACK pointing up (not used, not aimed), quiet focused eyes, small calm smile. Figure 3: a big close-up of only ONE simple mitten fist with a short piece of charcoal-black sleeve, reaching in from the LEFT and gripping a short piece of thin brown rope; no body, no head.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C6 — Quận trưởng (2 tư thế) · `assets/cast/_goc/C6.png` · `--parts 2` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `qt_chay.png` — chạy thẳng về phía máy, hoảng hốt, KHÔNG mũ | S001, S002, S031 |
| 2 | `qt_oai.png` — đi oai vệ, ưỡn ngực, đội mũ | S029 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in both poses: a pompous fictional local district chief of the early 1960s, a man in his forties, light-tan skin, round face, short neat black hair, a small thin black moustache, a little round belly; plain loose khaki EARTH-YELLOW military uniform of the early 1960s, dark-brown belt and ankle boots, no insignia, no badges, no flags, no unit signs, NO weapons, and (only where mentioned) a plain round khaki peaked cap without any badge. Generic face, no likeness of any real person. He is a comic character, big expressions are welcome.
Pose 1: running at full speed straight TOWARD the viewer, seen from the front, NO cap on his head, hair flying, arms flailing in the air, eyes huge and round, mouth wide open in panic, big blue sweat drops. Pose 2: marching proudly toward the viewer, wearing the khaki peaked cap, chest and belly out, chin up, eyes half closed with self-importance, one hand on the belt.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C7 — Lính bảo an (3 tư thế) · `assets/cast/_goc/C7.png` · `--parts 3` · tham chiếu: C6

| # | File | Dùng ở |
|---|---|---|
| 1 | `linh_chay_a.png` — chạy về phía máy, hoảng, mũ lệch | S002 |
| 2 | `linh_chay_b.png` — chạy về phía máy, ôm đầu | S002 |
| 3 | `linh_di.png` — đi đều, mặt nghiêm | S029 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the officer: same drawing style, same uniform color, but these are his fictional young soldiers.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The characters: young local militia soldiers of the early 1960s, plain loose khaki EARTH-YELLOW military uniform of the early 1960s, dark-brown belt and ankle boots, no insignia, no badges, no flags, no unit signs, NO weapons, small plain round khaki bucket hats. Generic faces, warm medium-brown and light-brown skin. Comic characters.
Pose 1: soldier A running at full speed straight toward the viewer, hat tilted over one eye, arms pumping, mouth open, sweat drops. Pose 2: soldier B (rounder face, darker skin) running straight toward the viewer with both hands holding his hat down on his head, eyes squeezed, teeth clenched. Pose 3: soldier A marching in step toward the viewer, straight and serious, arms swinging.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C8 — Chạy quay lưng (3 tư thế) · `assets/cast/_goc/C8.png` · `--parts 3` · tham chiếu: C6 + C7

| # | File | Dùng ở |
|---|---|---|
| 1 | `qt_chay_lung.png` — quận trưởng chạy ra xa, thấy lưng, không mũ | S032 |
| 2 | `linh_lung_a.png` — lính A chạy ra xa, thấy lưng | S032 |
| 3 | `linh_lung_b.png` — lính B ôm mũ chạy ra xa, thấy lưng | S032 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The attached images are this episode's sheets of the officer and his soldiers: keep exactly the same clothes, colors and proportions.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The same fictional officer and two soldiers, plain loose khaki EARTH-YELLOW military uniform of the early 1960s, dark-brown belt and ankle boots, no insignia, no badges, no flags, no unit signs, NO weapons, all seen strictly FROM BEHIND (no faces visible), running AWAY from the viewer.
Pose 1: the round officer without a cap, hair flying, arms flailing. Pose 2: soldier A with a khaki bucket hat, long strides, arms pumping. Pose 3: soldier B holding his bucket hat on his head with both hands, one boot high in the air.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C9 — Người lính rằn ri và hình nộm bắt chước (3 tư thế) · `assets/cast/_goc/C9.png` · `--parts 3` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `linh_vuot_ao.png` — vuốt cổ áo, ngắm mình, rất ưng ý | S020 |
| 2 | `linh_xit.png` — một tay chống hông, một tay giơ lọ nước hoa xịt lên cổ | S021, S022 |
| 3 | `hinh_nom_dang.png` — hình nộm rơm mặc y hệt, đứng y hệt tư thế 2 | S022 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Character for poses 1 and 2: a vain fictional young soldier of the early 1960s, light-brown skin, shiny black combed hair, a camouflage jungle uniform with simple big green and brown blotches, dark belt and boots; no insignia, no badges, no flags, no weapons. Generic face. Comic character. Pose 1: three-quarter view facing RIGHT, smoothing his own collar with both hands, chin up, one eyebrow raised, very pleased with himself. Pose 2: facing the viewer, left hand on the hip, right hand holding a small round green glass perfume bottle next to his neck, eyes closed with delight.
Figure 3: a funny STRAW SCARECROW wearing exactly the same camouflage uniform but far too big and baggy, standing in EXACTLY the same pose as pose 2 (left arm on the hip, right arm raised to the neck, empty hand made of straw); its head is a plain round burlap sack with two black button eyes and a straight stitched mouth, straw sticks out of the sleeves and collar, one thin bamboo pole instead of legs.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C10 — Thầy giáo hình nộm (2 tư thế) · `assets/cast/_goc/C10.png` · `--parts 2` · tham chiếu: C9

| # | File | Dùng ở |
|---|---|---|
| 1 | `hinh_nom.png` — đứng nghiêm, hai tay dang ngang trên cọc tre | S004, S005, S019, S025 |
| 2 | `hinh_nom_toi.png` — sau trận: nghiêng, mũ lệch, rơm bung tứ phía | S025 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet with the same straw scarecrow: keep exactly the same head, clothes, colors and outline.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
The character: a funny STRAW SCARECROW in a far too big camouflage jungle uniform with simple big green and brown blotches (no insignia, no badges, no flags), a floppy camouflage bucket hat, a plain round burlap-sack head with two black button eyes and a straight stitched mouth, straw sticking out of sleeves and collar, standing on one thin bamboo pole.
Figure 1: straight front view, perfectly upright like a strict teacher, both arms stretched out horizontally on a bamboo crossbar. Figure 2: the same scarecrow a moment later, leaning to one side, hat slipped over one eye, one button eye hanging on a thread, straw bursting out everywhere, sleeves flapping, stitched mouth now a wavy line. It is only straw and cloth: no blood, no wounds.
Draw the 2 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C11 — Đồ treo quanh tổ (3 món) · `assets/cast/_goc/C11.png` · `--parts 3` · tham chiếu: C4

| # | File | Dùng ở |
|---|---|---|
| 1 | `ao_ba_ba.png` — áo bà ba đen than mắc trên sào, thấy rõ hai ống tay | S014, S015, S017 |
| 2 | `khan_ran.png` — khăn rằn đen trắng vắt rủ | S015 |
| 3 | `non_la.png` — nón lá treo bằng quai | S012, S015, S039, S040 |

```
Create one image: a sheet of three separate OBJECTS for a vertical Vietnamese history video. Match the drawing style of the attached reference sheet (thick uniform dark-brown outlines, flat solid colors, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Object 1: one plain soft charcoal-black southern Vietnamese "áo bà ba" shirt with long sleeves and small buttons, hanging from a short bamboo stick through both sleeves, seen from the front, nobody inside. Object 2: one long black-and-white checkered cotton scarf hanging down, folded over a short piece of bamboo. Object 3: one cream palm-leaf conical hat hanging by its simple brown chin strap from a small wooden hook, seen from the side, the point of the hat up.
Exactly the same shirt, scarf and hat colors as the man in the attached sheet wears. No person, no hands, no faces.
Draw the 3 objects side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C12 — Đồ vật (3 món) · `assets/cast/_goc/C12.png` · `--parts 3` · tham chiếu: C6 + C11

| # | File | Dùng ở |
|---|---|---|
| 1 | `to_ong.png` — tổ ong vò vẽ hình trái lê, có cuống bám cành | S007, S009, S010, S013, S015, S018, S024, S033, S034, S035 |
| 2 | `mu_qt.png` — mũ kết kaki trơn | S001, S012, S031, S032 |
| 3 | `tui_dan.png` — túi đạn vải cài kín | S036 |

```
Create one image: a sheet of three separate OBJECTS for a vertical Vietnamese history video. Match the drawing style of the attached reference sheet (thick uniform dark-brown outlines, flat solid colors, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Object 1: one big pear-shaped paper HORNET NEST, greyish-brown with wavy cream scalloped stripes, wider at the top and narrow at the bottom, one small round dark entrance hole on the side, a short bark-brown stem at the top center to hang from a branch; no insects. Object 2: one plain round khaki peaked cap, the same as in the attached sheet, slightly tilted, no badge. Object 3: one small old olive-brown canvas ammunition pouch with two flaps, both buttoned shut, completely plain; no bullets visible.
No person, no hands, no faces.
Draw the 3 objects side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C13 — Anh Tư từ sau lưng, người em trai khi đã già, bạn học sinh (3 hình) · `assets/cast/_goc/C13.png` · `--parts 3` · tham chiếu: C4

| # | File | Dùng ở |
|---|---|---|
| 1 | `tu_lung.png` — anh Tư đứng thấy từ sau lưng, nón lá, khăn rằn | S008 |
| 2 | `em_trai_ke.png` — người em trai nay đã già, tóc bạc, ngồi kể, một tay chỉ lên | S016 |
| 3 | `hoc_sinh_lung.png` — bạn học sinh thời nay, thấy từ sau lưng, đeo cặp | S038 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the hero.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figure 1: the SAME man as in the attached sheet (same hat, checkered scarf, charcoal-black shirt, black trousers, sandals) standing still, seen strictly FROM BEHIND, no face visible, one hand on the hip, looking into the distance. Figure 2: a NEW generic character: a friendly present-day old Vietnamese countryside man in his seventies, short white hair, kind wrinkles at the eyes, warm brown skin, plain light-beige short-sleeved shirt and dark trousers, sitting on a simple wooden stool, facing the viewer, telling a story with an open mouth, one hand raised and pointing up to the upper right; no likeness of any real person. Figure 3: a present-day Vietnamese teenage pupil seen strictly FROM BEHIND, standing still and looking slightly up, short black hair, plain white school shirt, dark-blue trousers, a plain red backpack without any logo.
Draw the 3 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C14 — Bạn trẻ thời nay (2 tư thế) · `assets/cast/_goc/C14.png` · `--parts 2` · tham chiếu: ref

| # | File | Dùng ở |
|---|---|---|
| 1 | `ban_tre_xit.png` — giơ lọ nước hoa lên, vui vẻ | S026 |
| 2 | `ban_tre_giau.png` — giấu lọ sau lưng, cười ngượng, nhìn sang phải | S027 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in both poses: a cheerful present-day Vietnamese teenager, light-brown skin, short black hair with a little fringe, plain mustard-yellow hoodie, blue jeans, white sneakers, no logos. Generic face. Comic character.
Pose 1: standing, three-quarter view facing RIGHT, holding up a small plain round glass perfume bottle in one hand, happy, about to spray. Pose 2: standing, body facing the viewer, eyes looking sideways to the RIGHT, both hands slowly hiding the bottle behind the back, the bottle just visible at the side, embarrassed wide smile, one sweat drop.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C15 — Cận mặt quận trưởng: khoảnh khắc mạnh nhất (2 hình) · `assets/cast/_goc/C15.png` · `--parts 2` · tham chiếu: C6

| # | File | Dùng ở |
|---|---|---|
| 1 | `qt_mat_thuong.png` — cận nửa người, đội mũ, đứng hình, mắt nhìn thẳng | S030 |
| 2 | `qt_mat_lac.png` — y hệt, chỉ khác hai mắt lác vào chóp mũi | S030 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese history video. The first attached image is this episode's sheet of the same man: keep exactly the same face, moustache, uniform and colors.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: a pompous fictional local district chief of the early 1960s, a man in his forties, light-tan skin, round face, short neat black hair, a small thin black moustache, a little round belly; plain loose khaki EARTH-YELLOW military uniform of the early 1960s, dark-brown belt and ankle boots, no insignia, no badges, no flags, no unit signs, NO weapons, and (only where mentioned) a plain round khaki peaked cap without any badge. Generic face, no likeness of any real person. He is a comic character, big expressions are welcome.
Figure 1: VERY LARGE bust (head and shoulders), straight symmetrical front view, wearing the cap, completely frozen: both round eyes wide open looking straight ahead, eyebrows slightly raised, lips pressed tight together; the nose tip is in the exact center of the face and is empty. Figure 2: EXACTLY the same drawing as figure 1 (same size, same outline, same cap, same mouth); the ONLY change: both eyes are crossed, looking down at the tip of his own nose, and the eyebrows are raised higher.
Draw the 2 figures side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## Hiệu ứng dựng bằng mã (không vẽ ảnh, làm ở bước dựng sau G3)

| Tên trong `template_props` | Là gì | Cảnh |
|---|---|---|
| `swarm` | đàn ong hàng chục con bay thành đám, hai hình vỗ cánh thay nhau | S001, S002, S010, S015, S025, S028, S031, S032 |
| `rope` | sợi dây từ tay anh Tư lên cành cây | S023, S024, S035 |
| `scent` | làn hương nước hoa màu hồng bay ngang | S006, S021, S026 |
| `multi` | nhiều tổ ong hiện lần lượt dọc hàng dừa | S034 |
| `source_note` | dòng nguồn nhỏ ở góc khung | S005, S006, S022, S026, S027 |

Khuôn chung `anim_scene` chỉ được **thêm** các phần này; cảnh của tập cũ không có các mục trên nên dựng lại vẫn như trước.
