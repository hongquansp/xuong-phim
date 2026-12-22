---
ep_id: ep21_viet_nam_1_sao
file: 03_cast_prompts
gate: G3
note: "Prompt tờ rối tách lớp cho cảnh anim_scene (nhánh rối nước) — nộp cùng 03_storyboard.json"
updated: 2026-12-11
---

# Rối và đồ vật tách lớp — ep21_viet_nam_1_sao

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (agy hết hạn mức tới khoảng tối 14/12). 11 tờ, mỗi tờ một lượt vẽ. Phong cách "phim rối nước" theo `research/2026-12-10_phong-cach-roi-nuoc.md` mục 4, **chỉ dùng ở tập này**.
>
> Tách nền: `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N --key <màu nền> --lo 0.04 --hi 0.3 --preview`. Tờ có màu xanh lá (bánh chưng, sườn núi, quân phục) vẽ trên nền **magenta**, còn lại nền **xanh lá**.
>
> **Đã có, không vẽ lại:** `tuong938_gian.png` (S001, S002, S003, S004) · `tuong938_soc.png` (S006, S007, S008) — lấy từ đoạn thử chuyển động.
>
> **Ứng xử:** chỉ bốn vị khách xâm lược bị trêu, và chỉ trêu sự chủ quan của họ. Không gọi tên, không vẽ theo chân dung ai, mọi con rối cùng một màu gỗ. Voi của nghĩa quân chỉ là bóng, không hiện mặt người. Năm 1995 và 1965 vẽ nghiêm, ấm; hai người năm 1995 ở tuổi **trung niên** (khoảng 52 và 47); hình năm 1965 **không trói, không đi thành hàng, không theo bố cục bức ảnh nổi tiếng**.

## C1 — Vị khách năm 1288 — nửa vui nửa nghi · `assets/cast/_goc/C1.png` · `--parts 2 --key green`

Ảnh tham chiếu `-i`: tuong938_gian.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `khach1288_vui.png` | trồi lên hớn hở, vẫy tay | S004, S009 |
| 2 | `khach1288_ngo.png` | liếc sang bên, bắt đầu nghi ngờ (máy lật gương để quay hai phía) | S010 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. ONE SAME character in 2 poses: an over-confident medieval steppe-empire commander of 1288: pointed steel helmet with thick brown fur trim and a small blue plume, steel-grey lamellar armour over a dark teal-grey coat, thin carved moustache. He must look clearly different from the general in the reference picture. Pose 1: beaming, chest out, one hand waving happily like a tourist who has just arrived. Pose 2: head turned to the LEFT, eyes glancing sideways with growing suspicion, smile fading, shoulders up. Cut each figure flat at the hips like a puppet that stands in water: no legs, no feet, flat bottom edge.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C2 — Vị khách năm 1288 — hết vui · `assets/cast/_goc/C2.png` · `--parts 2 --key green`

Ảnh tham chiếu `-i`: C1.png của tập

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `khach1288_ngao_ngan.png` | xìu xuống, tay cầm điện thoại, mắt lờ đờ chán nản | S010, S011 |
| 2 | `khach1288_giat_minh.png` | mắt trợn tròn, hai tay ôm má | S012 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. The SAME commander as in the first attached sheet (same fur-trimmed pointed helmet, same steel-grey armour, same moustache) in 2 new poses. Pose 1: completely deflated, shoulders dropped, eyelids half closed, flat tired mouth, holding a glowing blank smartphone low in one hand, thumb on it: pure deadpan disappointment. Pose 2: sudden realisation, looking slightly DOWN in front of him, eyes hugely wide, small round open mouth, both hands pressed on his cheeks. Cut each figure flat at the hips like a puppet that stands in water: no legs, no feet, flat bottom edge.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C3 — Vị khách năm 1789 — đang ăn cỗ · `assets/cast/_goc/C3.png` · `--parts 2 --key green`

Ảnh tham chiếu `-i`: tuong938_gian.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `khach1789_an.png` | ăn ngon lành, tay bưng bát, tay cầm đũa | S004, S013, S014 |
| 2 | `khach1789_hoang.png` | hoảng hốt, há miệng, đũa rơi | S015 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. ONE SAME character in 2 poses: a plump 18th-century invading officer of 1789: dark conical winter hat with a red tassel, plain steel-blue robe with a dark navy jacket (no embroidery, no badge, no symbols), a white napkin tucked under his chin. Pose 1: eating with delight, cheeks puffed full, eyes happily closed, a rice bowl in one hand and chopsticks in the other. Pose 2: the same man caught by surprise, eyes popping, mouth wide open, bowl tilting, chopsticks flying out of his hand. Cut each figure flat at the hips like a puppet that stands in water: no legs, no feet, flat bottom edge.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C4 — 1789 — ôm yên đuổi ngựa · `assets/cast/_goc/C4.png` · `--parts 2 --key green`

Ảnh tham chiếu `-i`: C3.png của tập

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `khach1789_yen.png` | ôm yên ngựa, lao sang phải | S016 |
| 2 | `ngua_go.png` | ngựa gỗ bơi sang phải, không yên | S016 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. Two separate items. Item 1: the SAME plump officer as in the first attached sheet, seen in three-quarter view moving to the RIGHT, leaning forward in panic, hat slipping, hugging a wooden horse saddle to his chest with both arms, napkin still flying from his collar. Item 2: a carved wooden horse puppet seen from the side facing RIGHT, swimming away, head high, mane flying, ears back, comic startled eyes, NO saddle and no rider, cut flat at the belly. Cut each figure flat at the hips like a puppet that stands in water: no legs, no feet, flat bottom edge.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C5 — Vị khách năm 1954 — khách nghỉ dưỡng · `assets/cast/_goc/C5.png` · `--parts 2 --key magenta`

Ảnh tham chiếu `-i`: rn_1954.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `khach1954_chup.png` | ngồi ghế xếp, giơ điện thoại chụp, mãn nguyện | S004, S017, S018 |
| 2 | `khach1954_chet_lang.png` | cùng tư thế, hạ điện thoại, mắt mở to | S019 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. ONE SAME character in 2 poses, based on the officer in the attached picture: grey round military cap, plain grey uniform without badges, thin carved moustache, sitting on a folding wooden chair with red frame. Pose 1: a relaxed smug tourist leaning back, legs crossed, holding a smartphone up high in front of him to take a landscape photo, satisfied closed-mouth smile, one eyebrow raised. Pose 2: the same chair and body position, but the phone has slowly dropped to his lap, back stiff, eyes very wide staring straight ahead, tiny frozen mouth, one drop of sweat. Full figure with the chair; chair legs cut flat at the bottom.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure magenta (#FF00FF) background: no water, no ground, no cast shadow, no reflection, no magenta glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C6 — Vị khách năm 938 — lúc mới đến · `assets/cast/_goc/C6.png` · `--parts 2 --key green`

Ảnh tham chiếu `-i`: tuong938_gian.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `tuong938_khoanh_tay.png` | khoanh tay, vênh mặt đắc ý | S005, S006 |
| 2 | `thuyen.png` | thuyền chiến gỗ, nhìn ngang, mũi hướng phải | S005, S006, S007 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. Two separate items. Item 1: the SAME general as in the attached reference (same helmet with red plume, same purple-steel armour) but completely DRY and proud: arms crossed on his chest, chin up, smug half smile, no phone. Cut each figure flat at the hips like a puppet that stands in water: no legs, no feet, flat bottom edge. Item 2: a long low carved wooden war boat seen exactly from the side, bow pointing RIGHT, red and gold painted hull with simple cloud carvings (no dragon, no letters), open deck where a figure can stand behind the side board, flat bottom edge.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C7 — Đồ vật trên sông Bạch Đằng · `assets/cast/_goc/C7.png` · `--parts 3 --key green`

Ảnh tham chiếu `-i`: tuong938_gian.png + mt_nen.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `coc_1.png` | cụm 3 cọc nhọn | S003, S006, S007, S008, S009, S010, S011, S012 |
| 2 | `coc_2.png` | cụm 3 cọc nhọn khác, cao hơn | S003, S006, S007, S008, S009, S010, S011, S012 |
| 3 | `mu_938.png` | chiếc mũ chùm lông đỏ, nằm nghiêng | S008, S011, S012 |

```
Hand-carved, hand-painted LACQUERED WOODEN stage prop for a Vietnamese water puppet show, same material, varnish, paint chips and lighting as the attached reference picture: visible wood grain, glossy wet highlights, warm key light from the front-left, cool rim light. Three separate items. Item 1: a tight cluster of three sharpened wooden river stakes of different heights, weathered dark brown wood, wet, pointing straight up, flat bottom edge. Item 2: another cluster of three sharpened stakes, taller and slightly leaning, different arrangement, flat bottom edge. Item 3: the empty war helmet with red horsehair plume from the attached reference, lying tilted on its side as if floating, nobody inside.
Draw the 3 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C8 — Đồ vật ngày Tết 1789 · `assets/cast/_goc/C8.png` · `--parts 2 --key magenta`

Ảnh tham chiếu `-i`: tuong938_gian.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `mam_co.png` | mâm cỗ: bánh chưng, gà, xôi, dưa hành | S013, S014, S015 |
| 2 | `voi.png` | voi gỗ nhìn ngang, hướng phải (máy tô đen thành bóng) | S015 |

```
Hand-carved, hand-painted LACQUERED WOODEN stage prop for a Vietnamese water puppet show, same material, varnish, paint chips and lighting as the attached reference picture: visible wood grain, glossy wet highlights, warm key light from the front-left, cool rim light. Two separate items. Item 1: a round vermilion wooden tray of Vietnamese Tet food seen slightly from above: square green banh chung tied with bamboo strings, one banh chung cut open, a boiled chicken, red sticky rice, small bowls and pickled onions, all carved and painted wood. Item 2: a carved wooden war elephant seen exactly from the side, facing RIGHT, trunk raised, big ears, a simple empty wooden howdah and one plain red banner without any symbol, nobody riding it, clean strong silhouette, all four legs visible.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure magenta (#FF00FF) background: no water, no ground, no cast shadow, no reflection, no magenta glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C9 — Hai người của năm 1995 · `assets/cast/_goc/C9.png` · `--parts 2 --key green`

Ảnh tham chiếu `-i`: rn_1995.png (chỉ lấy chất liệu, KHÔNG lấy tuổi)

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `ong1995.png` | người đàn ông Mỹ trung niên, hai tay không, nhìn xuống nhẹ | S023, S024, S030 |
| 2 | `ba1995.png` | người phụ nữ trung niên bế em bé, quay ba phần tư sang trái | S027, S028, S030 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. Tender and dignified, NOT comic. Two separate figures, both clearly MIDDLE-AGED and not elderly: no white hair, no beard, no deep wrinkles. Figure 1: a tall Western man about 52 years old, short sandy hair with a little grey at the temples, clean-shaven, plain light cream shirt with rolled sleeves, empty open hands hanging calmly at his sides, gentle nervous smile, eyes looking slightly down. Figure 2: a small Vietnamese woman about 47 years old, black hair in a low bun with just a few grey strands, plain brown blouse, turned three-quarters to the LEFT, holding a chubby one-year-old baby wrapped in a soft yellow cloth, warm surprised smile. Generic faces, not any real person. Cut each figure flat at the hips like a puppet that stands in water: no legs, no feet, flat bottom edge.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure green (#00FF00) background: no water, no ground, no cast shadow, no reflection, no green glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C10 — Hình trong nước — năm 1965 · `assets/cast/_goc/C10.png` · `--parts 2 --key magenta`

Ảnh tham chiếu `-i`: C9.png của tập

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `linh1965.png` | người lính trẻ cao lớn, đứng thẳng, nhìn thẳng | S025, S026 |
| 2 | `co_gai1965.png` | cô gái 17 tuổi nhỏ nhắn, đứng thẳng, nhìn thẳng | S026 |

```
Hand-carved, hand-painted LACQUERED WOODEN WATER PUPPET in the style of Vietnamese mua roi nuoc, exactly like the attached reference picture: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints, a few water drops running down. Cinematic macro photography look, warm key light from the front-left, cool blue-magenta rim light. Same wooden skin tone for every character. Serious and dignified, NOT comic. Two separate figures, both standing upright and facing the VIEWER straight on (front view). Figure 1: a very tall young Western soldier about 22 years old, short sandy hair, bareheaded, plain khaki fatigues without any badge, arms hanging free at his sides, calm tired face, head held up; he is NOT tied and NOT hurt. Figure 2: a small slim Vietnamese village militia girl, 17 years old, black hair in two short braids, dark brown blouse, a conical palm hat hanging on her back, a rifle slung behind her shoulder with the barrel pointing straight UP, steady bright eyes. Full figures down to the knees. Do NOT compose them as a scene, do NOT show them walking in a line, do NOT imitate any known photograph. Generic faces, not any real person.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure magenta (#FF00FF) background: no water, no ground, no cast shadow, no reflection, no magenta glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```

## C11 — Pháo giấu trong núi · `assets/cast/_goc/C11.png` · `--parts 2 --key magenta`

Ảnh tham chiếu `-i`: rn_1954.png

| # | File | Vẽ gì | Dùng ở |
|---|---|---|---|
| 1 | `phao_1.png` | ô cửa tròn viền đỏ trên sườn núi, nòng pháo chếch phải | S019 |
| 2 | `phao_2.png` | ô cửa tròn khác, nòng chếch trái | S019 |

```
Hand-carved, hand-painted LACQUERED WOODEN stage prop for a Vietnamese water puppet show, same material, varnish, paint chips and lighting as the attached reference picture: visible wood grain, glossy wet highlights, warm key light from the front-left, cool rim light. Two separate items. Item 1: a round wooden hatch with a red rim, opened in a small patch of carved green mountain slope with little carved leaves around it, one dark-green cannon barrel sticking out, pointing up and to the RIGHT. Item 2: a similar but different hatch, the barrel pointing up and to the LEFT. The edges of each green patch are irregular and leafy so it blends into a carved green mountain.
Draw the 2 items side by side, evenly spaced, each as LARGE as possible, not touching each other and not touching the image edges. Isolated on a solid flat pure magenta (#FF00FF) background: no water, no ground, no cast shadow, no reflection, no magenta glow or spill on the objects. 16:9 horizontal.
Avoid: text, letters, numbers, logo, watermark, stars, flags with symbols, strings from above, realistic human skin, likeness of any real person, exaggerated ethnic features, extra fingers, blood, wounds, ropes, chains, weapons pointed at anybody.
```
