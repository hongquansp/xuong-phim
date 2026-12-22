---
ep_id: ep20_vo_thi_sau
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-10
---

# Ảnh tách lớp — ep20_vo_thi_sau

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (agy hết hạn mức). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Ảnh tham chiếu `-i`: `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` (ảnh tham chiếu của kênh); C2–C5 kèm thêm tờ C1 của tập này. Tách: `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Võ Thị Sáu là người thật thời cận đại, có ảnh chân dung** → vẽ theo khuôn chung, **không dựng giống mặt** (`rules.md` mục 1); nhận ra bằng áo bà ba trắng ngà, quần đen, khăn rằn, tóc dài buộc thấp và tên ở lời đọc/chữ. Dáng thiếu nữ chững chạc, không vẽ như em bé.
>
> **An toàn (brief mục 6):** không trói, còng, xiềng, đánh, họng súng, xử bắn, máu, vết thương; không vẽ lựu đạn; không vẽ tỉnh trưởng, chúa đảo (người thật) — chỉ bóng búa.

## C1 — Võ Thị Sáu (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `sau_dung.png` — đứng thẳng nhìn thẳng, hai tay buông nhẹ, điềm tĩnh | S003, S004, S006 |
| 2 | `sau_xach_gio.png` — bước đi sang phải, tay xách giỏ tre, mắt quan sát | S005 |
| 3 | `sau_quy.png` — quỳ thấp một gối, quay phải, một tay đưa ra phía trước đặt lên chiếc giỏ (giỏ nằm ở ảnh nền), tập trung | S009 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all 3 poses: a brave Vietnamese village girl of the late 1940s, a composed young woman in her late teens, NOT a small child — warm light-brown skin, long straight black hair tied low at the back and falling behind her shoulders; a plain cream-white southern Vietnamese "áo bà ba" blouse with long sleeves and small buttons, loose plain black trousers, a black-and-white checkered cotton scarf around her neck, simple dark sandals. Generic face (no likeness of any real person, portrait photo or statue). Calm, steady and dignified in every pose — no comic, sad or meme expressions, no wounds, no ropes, no weapons.
Pose 1: standing straight, facing the viewer, arms relaxed at her sides, calm steady look. Pose 2: walking toward the RIGHT, seen three-quarters, carrying a small plain woven bamboo basket with green vegetables on her arm, eyes attentive. Pose 3: kneeling low on one knee, body turned toward the RIGHT, one mitten hand reaching forward and down with an open palm, quiet and focused, looking ahead.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (standing figures about 85% of the image height, the kneeling figure about 60%), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Võ Thị Sáu (3 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `sau_ngoi.png` — ngồi thẳng lưng, hai tay đặt trên đầu gối, bình thản | S014 |
| 2 | `sau_nhin.png` — đứng quay ba phần tư sang phải, cằm hơi nâng, nhìn thẳng về phía ánh sáng | S020 |
| 3 | `sau_hat.png` — đứng quay ba phần tư sang phải, miệng mở nhẹ đang hát, một tay đặt lên ngực | S021, S022 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the same girl — keep exactly the same face, hair, clothes, colors and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all 3 poses: a brave Vietnamese village girl of the late 1940s, a composed young woman in her late teens, NOT a small child — warm light-brown skin, long straight black hair tied low at the back and falling behind her shoulders; a plain cream-white southern Vietnamese "áo bà ba" blouse with long sleeves and small buttons, loose plain black trousers, a black-and-white checkered cotton scarf around her neck, simple dark sandals. Generic face (no likeness of any real person, portrait photo or statue). Calm, steady and dignified in every pose — no comic, sad or meme expressions, no wounds, no ropes, no weapons.
Pose 1: sitting upright on the ground with legs folded, both hands resting open on her knees, facing the viewer, peaceful. Pose 2: standing, body turned three-quarters toward the RIGHT, chin slightly raised, eyes wide open looking straight ahead into the light, hair and scarf moving gently in the wind. Pose 3: standing, body turned three-quarters toward the RIGHT, singing softly with a small open mouth, one hand resting on her heart, serene and bright.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (standing figures about 85% of the image height, the sitting figure about 60%), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Hai đồng đội, người tù già (3 tư thế, nhân vật chung) · `assets/cast/_goc/C3.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `doi_nam.png` — nam thanh niên áo bà ba nâu, khăn rằn, đứng gật đầu, quay phải | S006 |
| 2 | `doi_nu.png` — nữ thanh niên áo bà ba đen, nón lá sau lưng, đứng, quay phải | S006 (lật) |
| 3 | `nguoi_tu_gia.png` — ông lão gầy tóc bạc ngồi khoanh chân kể chuyện, một tay đưa ra | S019 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the main girl — keep the same style and scale but draw three DIFFERENT people.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: a Vietnamese village young man of the late 1940s — warm tan skin, short black hair, a plain earth-brown "áo bà ba" shirt, black trousers, a checkered scarf over one shoulder; standing, turned three-quarters toward the RIGHT, giving a small trusting nod. Pose 2: a Vietnamese village young woman — warm medium-brown skin, black hair in a low bun, a plain black "áo bà ba" blouse and trousers, a conical palm-leaf hat hanging on her back; standing, turned three-quarters toward the RIGHT, friendly and serious. Pose 3: a thin old Vietnamese man about seventy — deep tan skin, short white hair, thin white beard, plain faded brown collarless shirt and trousers; sitting cross-legged on the ground, one mitten hand raised gently as he tells a memory, eyes kind and sad.
Generic faces (no likeness of any real person). Calm and dignified — no comic or meme expressions, no weapons, no shackles, no prison numbers.
Draw the 3 figures side by side, evenly spaced, each full body and LARGE (standing figures about 85% of the image height, the sitting figure about 60%), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Đồ vật (4 món) · `assets/cast/_goc/C4.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `bua_ta.png` — búa tạ cán gỗ dựng nghiêng — máy đổ đen thành lớp bóng `bong_bua.png` | S001, S024 (chỉ dùng bóng) |
| 2 | `tay_bay.png` — cẳng tay áo nâu, bàn tay bao tay cầm chiếc bay trát, hướng sang trái | S023 |
| 3 | `dai_vai.png` — dải vải xanh thẫm uốn lượn trong gió | S020 |
| 4 | `mu_coi.png` — chiếc mũ cối màu be nhìn nghiêng | S011 |

```
Create one image: a sheet of 4 separate simple objects for a respectful vertical Vietnamese history video, in exactly the same flat 2D drawing style as the attached reference sheets: flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Object 1: one sledgehammer with a long plain wooden handle and a heavy grey iron head at the TOP, standing diagonally. Object 2: one thin noodle forearm in a rolled plain brown sleeve coming from the RIGHT edge of its space, ending in a small round mitten hand with a tiny thumb that holds a mason's pointed trowel pointing LEFT, a little wet grey cement on the blade. Object 3: one narrow strip of dark navy-blue cloth, waving horizontally in the wind like a ribbon, plain, untied. Object 4: one plain beige pith helmet of the 1940s seen from the side, no badge.
Draw the 4 objects side by side, evenly spaced, each about 60% of the image height or as wide as its space allows. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between objects, 16:9 horizontal.
Avoid: people, faces, guns, grenades, 3D rendering, photorealism, magenta or pink on the objects, text, letters, numbers, symbols, badges, watermark, logo, blood.
```

## C5 — Học sinh hôm nay, chim biển (3 hình) · `assets/cast/_goc/C5.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `hs_nu_xe.png` — nữ sinh áo trắng đạp xe sang phải, mỉm cười nhẹ | S030 |
| 2 | `hs_nam_xe.png` — nam sinh áo trắng đạp xe sang phải | S030 |
| 3 | `chim_bien.png` — một con chim nhạn biển trắng dang cánh bay chếch lên bên phải | S021, S022 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the main girl — keep the same style but draw NEW present-day characters who do not look like her.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figure 1: a Vietnamese high-school girl of today, about sixteen — warm tan skin, short black bob hair with a small clip; plain white short-sleeved school shirt, navy-blue trousers, a plain backpack; riding a simple light-green bicycle toward the RIGHT, side view, gentle smile. Figure 2: a Vietnamese high-school boy of today, about sixteen — warm medium-brown skin, short black hair, glasses; plain white short-sleeved school shirt, navy-blue trousers, a plain backpack; riding a simple orange bicycle toward the RIGHT, side view, cheerful. Figure 3: one simple white sea tern with grey wing tips, wings spread, flying up toward the RIGHT.
No badges, no logos.
Draw the 3 figures side by side, evenly spaced, the two cyclists LARGE (about 75% of the image height), the bird about 35% of the image height. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C6 — Võ Thị Sáu, vẽ lại 2 tư thế của C2 · `assets/cast/_goc/C6.png` · `--parts 2`

> C2 vẽ ra tư thế 1 giống ngồi thiền, tư thế 3 nhắm mắt cười — sai giọng cảnh S014 và S021–S022 (lời đọc: "không chịu bịt mắt"). Hai tư thế này lấy từ C6; C2 chỉ dùng `sau_nhin.png`.

| # | File | Dùng ở |
|---|---|---|
| 1 | `sau_ngoi.png` — ngồi xếp chân một bên, lưng thẳng, mặt hướng lên ô sáng bên phải | S014 |
| 2 | `sau_hat.png` — đứng hát, mắt mở, một tay đặt lên ngực | S021, S022 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the same girl — keep exactly the same face, hair, clothes, colors and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in both poses: a brave Vietnamese village girl of the late 1940s, a composed young woman in her late teens, NOT a small child — warm light-brown skin, long straight black hair tied low at the back and falling behind her shoulders; a plain cream-white southern Vietnamese "áo bà ba" blouse with long sleeves and small buttons, loose plain black trousers, a black-and-white checkered cotton scarf around her neck, simple dark sandals. Generic face (no likeness of any real person, portrait photo or statue). Calm, steady and dignified in every pose — no comic, sad or meme expressions, no wounds, no ropes, no weapons.
Pose 1: sitting on the ground with both legs folded to one side the traditional Vietnamese way, back straight, both hands resting one over the other on her lap (NOT a meditation or yoga pose, palms not turned up), body turned three-quarters toward the RIGHT, face lifted slightly up to the right toward a light, both eyes open, mouth closed, quiet and steady. Pose 2: standing, body turned three-quarters toward the RIGHT, chin slightly raised, BOTH EYES WIDE OPEN looking straight ahead to the right, singing: a small round open mouth; one hand resting flat on her heart; level, resolute eyebrows; hair and scarf moving gently in the wind. She is solemn and brave, NOT laughing, NOT grinning, eyes NOT closed.
Draw the 2 poses side by side, evenly spaced, each full body and LARGE (standing figures about 85% of the image height, the sitting figure about 60%), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C7 — Hai lính gác chung (2 tư thế) · `assets/cast/_goc/C7.png` · `--parts 2`

> Thay `phap_khoanh_tay.png` (ep13): hình đó đội mũ chóp cao, đứng ở câu "tỉnh trưởng mở mít tinh" dễ bị hiểu là tỉnh trưởng — người thật, brief mục 6 không cho vẽ. Lính đội mũ cối cũng khớp chiếc mũ cối lăn ở S011.

| # | File | Dùng ở |
|---|---|---|
| 1 | `linh_gac_1.png` — lính gác mũ cối đứng nghiêm, tay không | S008 |
| 2 | `linh_gac_2.png` — lính gác thứ hai, hai tay sau lưng, quay phải | S008 (lật) |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the main girl — keep the same style and scale but draw two DIFFERENT people.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Figure 1: an ordinary French colonial guard of the late 1940s — light peach skin, short brown hair mostly hidden; plain beige pith helmet, plain beige short-sleeved uniform shirt, beige shorts, dark boots; standing stiffly at attention facing the viewer, both arms straight down at his sides, empty hands, bored neutral face. Figure 2: another ordinary French colonial guard — light tan skin, short blond hair, same plain beige pith helmet and uniform; standing at attention turned three-quarters toward the RIGHT, both hands behind his back, neutral face.
Generic faces (no likeness of any real person). Calm and dignified — no comic or meme expressions, no weapons, no rifles, no belts with guns, no badges, no insignia.
Draw the 2 figures side by side, evenly spaced, each full body and LARGE (standing figures about 85% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## Lớp dùng lại

| File | Nguồn | Dùng ở |
|---|---|---|
| — | Không dùng lớp nào của tập trước (`phap_khoanh_tay.png` đã thay bằng C7) | — |

## Lớp dựng bằng máy (không dùng AI vẽ chữ)

| File | Nội dung | Dùng ở |
|---|---|---|
| `ten_tren_bia.png` | "VÕ THỊ SÁU" màu xám đậm, như khắc tay | S001, S026 |
| `ten_sang.png` | "VÕ THỊ SÁU" màu vàng sáng | S029 |
| `ten_bang_duong.png` | "VÕ THỊ SÁU" chữ trắng của bảng tên đường | S030, S031 |
| `so_21.png`, `so_22.png`, `so_23.png` | số trên tờ lịch | S016 |
| `lich_thang_1.png` | "THÁNG 1 · 1952" trên nẹp đỏ của tờ lịch (thêm lúc dựng, khớp nhãn "CÔN ĐẢO · 1/1952" ở S015) | S016 |
| `bong_bua.png` | bóng đen của `bua_ta.png`, lật ngang để cán nằm bên phải khung | S001, S024 |

## Nền 3D

19 nền (`assets/broll/P01…P20`, không có P13) — prompt từng nền trong `03_broll_prompts.md`. Vẽ kèm `-i` tờ C1 của tập + 1–2 nền đã đạt của kênh. **P02 (bia vỡ) phải kèm ảnh P01 đã đạt** để hai cảnh cắt khớp hình. Vị trí lớp (`at`, `h`) là dự kiến — đo lại trên ảnh sau khi vẽ.
