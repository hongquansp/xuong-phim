---
ep_id: ep03_prehistoric_fire
file: 03_cast_prompts
gate: G3
note: "Prompt các tờ tư thế / đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-06
---

# Ảnh tách lớp — ep03_prehistoric_fire

> Vẽ bằng **Codex** (công cụ dự phòng được chủ kênh đồng ý — phiên `agy` không chạy headless lưu được ảnh, mã 4), theo ủy quyền trước của chủ kênh. Khối mô tả nhân vật chép nguyên văn từ `characters/char_oops_trio_2d.md` mục 7. Vẽ trên nền magenta `#FF00FF`, rồi tách: `uv run pipelines/cutout.py assets/cast/_goc/<tờ>.png --out assets/cast/_tach --split --parts <N> --preview` → đổi tên theo bảng (trái → phải).

## Lấy từ thư viện tư thế (không vẽ — chép từ `characters/char_oops_trio_2d/tu_the/`, giữ tên file)

`oops_tu_tin.png` · `oops_hoang.png` · `oops_cuoi_tru.png` · `mia_to_bo.png` · `mia_om_dau.png` · `mia_giang_giai.png` · `mia_hot_hoang.png` · `leo_giat_minh.png` (+ bản đèn đỏ `oops_hoang_do.png`, `oops_tu_tin_do.png` đổi sắc từ thư viện như ep01, ep02)

## C01 — Người giữ lửa (4 tư thế) · `assets/cast/_goc/C01_nguoi_giu_lua.png` · `--parts 4`

Ảnh tham chiếu (`-i`): `tu_the/_goc/to_tu_the_oops_codex.png` · `_thu_v2/_goc/bien_the_2_khoi_do_choi_3d.jpg` · `ep02…/assets/cast/_goc/C01_tho_lam_bong.png`

| # | File | Dùng ở |
|---|---|---|
| 1 | `fk_gian_du.png` — giận dữ chỉ xuống bếp tắt | B02 |
| 2 | `fk_soc.png` — sững sờ, hai tay ôm má | B01 |
| 3 | `fk_thoi_lua.png` — quỳ một gối thổi miếng nấm khô | B11, B13 |
| 4 | `fk_chien_thang.png` — đứng hãnh diện giơ đá lửa + pyrit | B11, B16 |

```
Create one image. Use the attached reference images for the exact art style of the characters (glossy painted wooden toy-block head, flat painted face, near-black ink stick limbs, felt clothes). mixed-media cartoon character: the HEAD is a glossy 3D-rendered painted wooden toy block shape with soft studio lighting and subtle reflections (about one third of the total height); the face is simple flat black painted marks on the block (big white oval eyes with round black pupils and small white highlights, thick painted eyebrows, small simple nose, simple mouth); the body is thin hand-drawn near-black ink stick lines wherever limbs show, with solid near-black mitten hands and short flat stick feet; clothing is small stylized 3D felt pieces worn on the stick body; props are small toy-like 3D objects; playful, premium, handcrafted look, the same character drawn 4 times side by side in 4 different poses, identical design, size and colors in every pose.
Fire Keeper: clever, capable adult woman from the Stone Age, PENTAGON head block (flat bottom, rounded top point) in warm brown skin, long thick dark-brown felt hair in a single braid over one shoulder held by a small bone clip, a felt tunic that looks like spotted tan-and-grey animal hide with a fringed hem, a small leather-look felt pouch on a cord belt, bare stick feet; intelligent bright eyes; a simple cartoon toy character, dignified and skilled, not a "dumb caveman" stereotype, not a portrait of any real person or ethnic costume.
Pose 1: angry and alarmed, pointing straight down with one arm at the ground in front of her, mouth open shouting. Pose 2: shocked, both mitten hands on her cheeks, eyes wide. Pose 3: kneeling on one knee, holding a small piece of dry brown bracket fungus cupped in both hands close to her face, gently blowing on a tiny glowing orange ember in it, focused. Pose 4: standing triumphant with a big proud smile, holding up a grey flint stone in one hand and a shiny brassy-gold pyrite rock in the other.
full body, isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, no background objects, generous empty margin around the character, poses evenly spaced with clear magenta gaps between them, 16:9 horizontal.
Avoid: pink or purple or magenta on characters, identical white blank round heads, capsule or pill-shaped bodies, thick tube limbs, realistic human, likeness of a real person, photorealistic skin, anime style, flat 2D vector style, white lab coat, bow tie, tweed jacket, wild white hair, big plug-in ears, red bulbous nose, text, letters, numbers, labels, speech bubbles, watermark, logo, extra fingers, extra limbs, blood
```

## C02 — Professor Oops (4 tư thế mới) · `assets/cast/_goc/C02_oops_moi.png` · `--parts 4`

Ảnh tham chiếu (`-i`): `tu_the/_goc/to_tu_the_oops_codex.png` · `tu_the/_goc/to_tu_the_oops_3_codex.png`

| # | File | Dùng ở |
|---|---|---|
| 1 | `oops_do_nuoc.png` — ngượng ngùng dốc ngược chai nước | B01 |
| 2 | `oops_bat_lua.png` — tự đắc giơ bật lửa đỏ (không logo) | B03, B04, B06 |
| 3 | `oops_dap_da.png` — đập hai hòn đá lửa trước ngực | B07 |
| 4 | `oops_dap_manh.png` — nổi cáu, giơ đá lửa qua đầu đập xuống | B10 |

```
Create one image. Use the attached reference images: the professor must look exactly like the professor on the reference pose sheets. mixed-media cartoon character: the HEAD is a glossy 3D-rendered painted wooden toy block shape with soft studio lighting and subtle reflections (about one third of the total height); the face is simple flat black painted marks on the block (big white oval eyes with round black pupils and small white highlights, thick painted eyebrows, small simple nose, simple mouth); the body is thin hand-drawn near-black ink stick lines wherever limbs show, with solid near-black mitten hands and short flat stick feet; clothing is small stylized 3D felt pieces worn on the stick body; props are small toy-like 3D objects; playful, premium, handcrafted look, the same character drawn 4 times side by side in 4 different poses, identical design, size and colors in every pose.
Professor Oops: tall adult, large EGG-SHAPED head block (wider at the bottom) in warm light skin, messy dark-brown curly felt hair cap with one springy curl sticking straight up on top, bushy dark-brown felt broom mustache, long teal felt coat down to the knees with long sleeves, tomato-red felt scarf, thin stick legs below the coat — exactly the same design as the professor in the reference sheets.
Pose 1: sheepish, holding a clear plastic water bottle upside down with water pouring out downward in front of him, wincing smile. Pose 2: proud and smug, holding up a small plain red pocket lighter (no logo, no text) in one raised mitten hand. Pose 3: determined, banging two grey flint stones together in front of his chest, one in each hand. Pose 4: furious tantrum, both arms raised high above his head gripping one grey flint stone, about to smash it straight down, eyes squeezed, teeth gritted. No remote control visible in any pose.
full body, isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, no background objects, generous empty margin around the character, poses evenly spaced with clear magenta gaps between them, 16:9 horizontal.
Avoid: pink or purple or magenta on characters, identical white blank round heads, capsule or pill-shaped bodies, thick tube limbs, realistic human, likeness of a real person, photorealistic skin, anime style, flat 2D vector style, white lab coat, bow tie, tweed jacket, wild white hair, big plug-in ears, red bulbous nose, text, letters, numbers, labels, speech bubbles, watermark, logo, extra fingers, extra limbs, blood
```

## C03 — Leo (2 tư thế mới) · `assets/cast/_goc/C03_leo_moi.png` · `--parts 2`

Ảnh tham chiếu (`-i`): `tu_the/_goc/to_tu_the_leo.jpg`

| # | File | Dùng ở |
|---|---|---|
| 1 | `leo_vang.png` — mừng rỡ giơ cục "vàng" (pyrit) | B05, B10 |
| 2 | `leo_co_que.png` — quỳ cọ hai que củi ướt | B09, B10 |

```
Create one image. Use the attached reference images: the boy must look exactly like the boy on the reference pose sheet. mixed-media cartoon character: the HEAD is a glossy 3D-rendered painted wooden toy block shape with soft studio lighting and subtle reflections (about one third of the total height); the face is simple flat black painted marks on the block (big white oval eyes with round black pupils and small white highlights, thick painted eyebrows, small simple nose, simple mouth); the body is thin hand-drawn near-black ink stick lines wherever limbs show, with solid near-black mitten hands and short flat stick feet; clothing is small stylized 3D felt pieces worn on the stick body; props are small toy-like 3D objects; playful, premium, handcrafted look, the same character drawn 2 times side by side in 2 different poses, identical design, size and colors in every pose.
Leo: 11-year-old boy, the smallest, INVERTED TRIANGLE head block (wide at the top, pointed chin) in warm tan skin with freckles, spiky black hair along the top edge, green felt t-shirt, brown felt shorts, thin stick arms and legs — exactly the same design as the boy in the reference sheet.
Pose 1: overjoyed, holding up a shiny brassy-gold lumpy rock with cubic crystal faces high above his head in one mitten hand, sparkling happy eyes, big open grin. Pose 2: kneeling, rubbing two thin wet sticks together between his mitten hands, water droplets dripping from the sticks, tongue out in concentration.
full body, isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, no background objects, generous empty margin around the character, poses evenly spaced with clear magenta gaps between them, 16:9 horizontal.
Avoid: pink or purple or magenta on characters, identical white blank round heads, capsule or pill-shaped bodies, thick tube limbs, realistic human, likeness of a real person, photorealistic skin, anime style, flat 2D vector style, white lab coat, bow tie, tweed jacket, wild white hair, big plug-in ears, red bulbous nose, text, letters, numbers, labels, speech bubbles, watermark, logo, extra fingers, extra limbs, blood
```

## P01 — Đồ vật (6 món) · `assets/cast/_goc/P01_do_vat.png` · `--parts 6`

Ảnh tham chiếu (`-i`): `ep02…/assets/cast/_goc/P01_do_vat.png`

| # | File | Dùng ở |
|---|---|---|
| 1 | `lua_trai.png` — đống lửa trại nhỏ | B01, B11, B13, B15, B16 |
| 2 | `khoi.png` — cột khói | B01 |
| 3 | `pyrit.png` — cục pyrit | B12 |
| 4 | `da_lua.png` — hòn đá lửa | B08 |
| 5 | `nam_bui_nhui.png` — miếng nấm bùi nhùi có đốm than hồng | (dự phòng — B11 dùng tư thế `fk_thoi_lua` đã cầm sẵn) |
| 6 | `tia_lua.png` — chùm tia lửa | B10, B11 |

```
Create one image. Six separate toy-like 3D props evenly spaced in one horizontal row, each drawn LARGE: (1) a small cheerful campfire: bright orange-yellow stylized flames on three crossed sticks, about 40% of the image height, without any stone ring under it; (2) a soft puffy white-grey smoke cloud rising in a column, about 40% of the image height; (3) a shiny brassy-gold pyrite nugget made of chunky cubic crystals, about 20% of the image height; (4) a grey flint stone with a sharp chipped edge, about 18% of the image height; (5) a piece of dry brown bracket fungus with a small glowing orange ember in it, about 18% of the image height; (6) a burst of tiny bright orange-white sparks flying outward in a fan, about 30% of the image height. Small toy-like 3D objects, glossy painted wood, stone and felt, soft studio lighting, subtle reflections, playful premium handcrafted look. Each prop isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, no background objects, wide clear magenta gaps between the props, 16:9 horizontal. No pink or purple on the props, no text, no letters, no numbers, no logo, no watermark.
```

*Sau khi vẽ:* bổ sung 4 tư thế mới của thầy và 2 tư thế mới của Leo vào thư viện tư thế (kinh thánh mục 6 — "vẽ xong thì bổ sung vào thư viện"). Người giữ lửa chỉ thuộc tập này.
