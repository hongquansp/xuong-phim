---
ep_id: ep15_bep_hoang_cam
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-07
---

# Ảnh tách lớp — ep15_bep_hoang_cam

> Vẽ bằng **Codex** (chủ kênh đồng ý vẽ trước G3 — trả lời "duyệt" cho báo cáo G2, trong đó nêu bước "vẽ nhân vật và nền"). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`; ảnh tham chiếu `-i`: tờ nhân vật ep13 (`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` — ảnh tham chiếu của kênh); C2, C3 kèm thêm tờ C1 của tập này. Tách bằng `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.

> **Kết quả (2026-12-07):** C1, C2, C3 mỗi tờ vẽ 1 lượt, đạt; tách lớp ám magenta 0,00%. `bd_nhan_com.png` đã xóa 5 vụn đất của tư thế bên cạnh dính vào khi tách. Máy bay ra dáng một cánh trên có thanh chống (đúng ý), thân xám thép, cánh tím than — màu phe địch theo kinh thánh mục 5.
>
> **Lớp chữ trên bảng gỗ** `assets/cast/bang_bep_hoang_cam.png` (không phải ảnh AI): chữ "BẾP / HOÀNG CẦM" màu nâu sẫm, dựng bằng máy (Pillow, phông Arial Bold), đặt lên tấm bảng gỗ trống của nền E10 ở cảnh đặt tên bếp và hai cảnh kết — AI không vẽ chữ tiếng Việt (`STUDIO_RULES.md` mục 5).

## C1 — Anh Hoàng Cầm (anh nuôi, 1951) · `assets/cast/_goc/C1.png` · `--parts 3`

Người thật thế kỷ 20 → khuôn chibi chung, **không giống ảnh chân dung** (`rules.md` mục 1); nhận ra bằng vai anh nuôi: khăn trắng vắt vai, muôi gỗ, nồi, xẻng. Luôn điềm tĩnh, ấm áp — không biểu cảm meme.

| # | File | Dùng ở |
|---|---|---|
| 1 | `hc_dung.png` — đứng cầm muôi gỗ, ngước nhìn trời, điềm tĩnh | B01, B04 |
| 2 | `hc_ngoi_dun.png` — quỳ một gối, đẩy thanh củi vào cửa bếp (quay phải) | B06, B10 |
| 3 | `hc_y_tuong.png` — tay chạm cằm, mắt sáng, mỉm cười nhẹ (nảy ý) | B05 |

```
Create one image: a pose sheet of an original 2D cartoon character for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: a Vietnamese army cook of 1951 in his mid-thirties — warm medium-brown skin, short black hair, a small neat black mustache, kind calm eyes; a round woven rattan helmet with a few green camouflage leaves; a faded olive-khaki army shirt with the sleeves rolled up to the elbows, matching trousers, a cloth belt, black rubber sandals; a small white cloth towel draped over his left shoulder. Generic face (no likeness of any real person or of any portrait photo). Calm, warm and dignified in every pose — no comic or meme expressions.
Pose 1: standing straight, holding a long wooden ladle upright in one hand, looking up at the sky with a calm, thoughtful expression. Pose 2: crouching low on one knee, facing right, pushing a stick of firewood forward with both hands (as if feeding a fire to his right), focused and gentle. Pose 3: standing, one hand raised to his chin, eyes bright with a small gentle smile — the moment he gets an idea — the wooden ladle in his other hand.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Anh Hoàng Cầm (2 tư thế), anh nuôi phụ, chiến sĩ · `assets/cast/_goc/C2.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `hc_dao.png` — anh Hoàng Cầm cầm xẻng đào đất | B05 |
| 2 | `hc_bung_noi.png` — anh Hoàng Cầm bưng nồi cơm bốc hơi, mỉm cười hiền | B08, B09 |
| 3 | `nuoi_phu_dap_lua.png` — anh nuôi phụ (hư cấu, trẻ hơn, không ria, không khăn) hốt đất dập lửa, hoảng hốt kiểu meme | B03 |
| 4 | `bd_nhan_com.png` — chiến sĩ 1954 cầm cặp lồng cơm nóng, vui | B09 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the army cook — keep his face, small mustache, rattan helmet with leaves, rolled-up sleeves and white shoulder towel exactly the same.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: the same army cook from the attached sheet, bent forward digging with a short shovel, a small pile of dark earth beside him, calm and determined. Pose 2: the same army cook standing, holding a big round army cooking pot with both hands in front of him, a few soft wisps of steam rising from the pot, a warm gentle smile. Pose 3: a DIFFERENT, younger army cook (fictional supporting character: lighter brown skin, round face, no mustache, no towel, rattan helmet with leaves, olive-khaki uniform, black rubber sandals) in a funny panic, leaning forward and throwing a handful of earth with both hands toward his right (as if smothering a cooking fire), eyebrows raised high, mouth open, one big light-blue sweat drop flying from his head. Pose 4: a Vietnamese soldier of 1954 (medium-dark brown skin, oval face, short black hair, round rattan helmet covered with green camouflage leaves, faded olive-khaki uniform, black rubber sandals) holding a small metal mess tin full of steaming white rice in both hands, a happy grateful smile.
Draw the 4 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Máy bay trinh sát Pháp (2 tư thế phi công), huy hiệu Anh hùng · `assets/cast/_goc/C3.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `may_bay_tim.png` — máy bay trinh sát cánh trên một động cơ, phi công chibi Pháp (nhân vật chung) nhoài nhìn xuống, vẻ tự tin dò tìm | B01, B02, B04 |
| 2 | `may_bay_ngo.png` — cùng máy bay, phi công gãi đầu, ngơ ngác (meme cho phe địch) | B07 |
| 3 | `huy_hieu.png` — ngôi sao vàng năm cánh treo dưới dải ruy băng đỏ (biểu tượng danh hiệu Anh hùng) | B10 |

```
Create one image: a sheet of 3 original 2D cartoon items for a respectful vertical Vietnamese history video, in exactly the same flat 2D style as the attached reference sheets (thick uniform dark-brown outlines, flat solid colors, no shading, very few details).
Item 1: a small 1950s single-propeller high-wing light reconnaissance airplane seen from the side, flying toward the right — rounded, simple, toy-like shapes; steel-grey body with dark purple-navy trim; NO insignia, no roundels, no numbers, no markings at all. In its open side window sits a chibi French pilot (same chibi style as the reference: big round head, small vermilion-red blush marks, light peach skin, generic face — no likeness of any real person) wearing a brown leather flight cap with goggles pushed up, leaning out and peering down with a smug, searching look.
Item 2: the exact same airplane and pilot, but now the pilot is confused — scratching his head with one hand, eyebrows raised, eyes wide, one big light-blue sweat drop.
Item 3: a medal: a shiny gold five-pointed star hanging below a small rectangular plain red ribbon bar, front view, simple and dignified.
Draw the 3 items side by side, evenly spaced, each LARGE (each airplane about 38% of the image width, the medal about 70% of the image height), both airplanes the same size. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between items, 16:9 horizontal.
Avoid: realistic photo style, 3D rendering, insignia, roundels, flags with symbols, text, letters, numbers, watermark, logo, magenta or pink on the items, realistic humans, likeness of a real person, extra fingers, blood.
```
