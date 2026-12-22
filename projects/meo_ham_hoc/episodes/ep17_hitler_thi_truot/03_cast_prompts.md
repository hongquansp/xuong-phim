---
ep_id: ep17_hitler_thi_truot
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-08
---

# Ảnh tách lớp — ep17_hitler_thi_truot

> Vẽ bằng **Codex** (cùng cách ep13–ep16: vẽ trước G3 theo lời duyệt G2; agy headless không lưu được ảnh). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Ảnh tham chiếu `-i`: tờ nhân vật ep13 (`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png`); C2–C5 kèm thêm tờ C1 của tập này. Tách bằng `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Hitler (người thật, phe phản diện):** chỉ vẽ **chàng trai trẻ thường phục 1905–1913** theo khuôn chibi chung, **không giống ảnh chân dung**, **không ria mép**, tóc chải ngược (không mái lệch đặc trưng), áo khoác dài màu xanh lá sẫm kiểu áo dạ Áo — nhận ra bằng lời đọc, không bằng nét mặt. Biểu cảm hài (tự đắc, đứng hình, buồn) chỉ ở phần thi trượt — đúng brief mục 5. **Không** quân phục, không băng tay, không biểu tượng, không vẽ Hitler thời cầm quyền.
>
> **Giám khảo:** hai giáo sư chung chung (không nêu tên, không giống ai), điềm tĩnh, nghiêm — không làm trò (brief mục 6). Vẽ nửa người trên để đặt sau mép bàn chấm thi.
>
> **Kết quả (2026-12-08):** C1–C5 mỗi tờ vẽ 1 lượt, đạt; tách lớp ám magenta 0,00%. C2 tách 4 mảnh (cặp sách của cậu học sinh rời ra → lớp `cap_sach.png`, cho bay riêng ở B04). 23 nền 3D mỗi nền 1 lượt; đã phóng to kiểm cảnh xe tăng/máy bay — không phù hiệu, không chữ thập.
>
> **Lớp dựng bằng máy (không phải ảnh AI):** `dau_truot_1.png`, `dau_truot_2.png` (dấu mực đỏ chữ "TRƯỢT" trong khung chữ nhật, xoay nghiêng — Pillow, Arial Bold), `chu_so_cham.png` (dòng viết tay "Wenig Köpfe." — nguyên văn lời phê trong sổ chấm thi 1907 [F3], phông Segoe Script).

## C1 — Chàng trai Hitler 1907 (4 tư thế) · `assets/cast/_goc/C1.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `ht_tu_tin.png` — đứng ưỡn ngực, cằm hếch, cười tự đắc, cặp tranh kẹp nách, tay chống hông | B01, B02 |
| 2 | `ht_dong_cung.png` — đứng hình: người cứng đơ, mắt tròn xoe, miệng méo, một giọt mồ hôi to, ôm cặp tranh trước ngực | B01, B03, B04 |
| 3 | `ht_chay.png` — chạy sang phải, cười toe, cặp tranh kẹp nách | B04 |
| 4 | `ht_buon.png` — đứng ủ rũ, vai xuôi, cúi đầu, một tay xách cặp tranh trả về | B05 |

```
Create one image: a pose sheet of an original 2D cartoon character for a light-hearted but respectful vertical history video. Match the drawing style of the attached reference sheet exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: a young Austrian art student of 1907, about eighteen years old — light warm peach skin, short dark-brown hair simply combed straight back (no fringe, no side part), CLEAN-SHAVEN with NO mustache and no facial hair at all; a long dark loden-green wool overcoat buttoned down the front, a white shirt collar with a small dark bow tie, dark trousers, small black shoes; he carries a flat brown cardboard artist's portfolio tied with a string. Generic face (no likeness of any real person or of any photograph). Comic, expressive acting.
Pose 1: full body, standing very proud, chest out and chin raised high, eyes half-closed with a smug self-satisfied grin, the portfolio tucked under one arm, the other mitten hand on his hip. Pose 2: full body, frozen in shock — body stiff and straight, eyes wide and round with tiny pupils, mouth a small wobbly line, ONE big light-blue sweat drop on the side of his head, the portfolio clutched flat against his chest with both hands. Pose 3: full body, running happily toward the right, leaning forward, a big open-mouthed smile, the portfolio under one arm, the other arm swinging. Pose 4: full body, standing dejected, shoulders slumped, head hanging down, droopy eyebrows, a small sad frown, one hand holding the portfolio hanging low by its string.
Draw the 4 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, mustache, facial hair, side-swept fringe, uniforms, armbands, badges, any symbols, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Chàng trai Hitler: bước lên thềm, ngồi chép tranh, cậu học sinh 16 tuổi (3 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `ht_buoc.png` — bước sang phải, cằm hếch, vênh váo, cặp tranh dày cộp kẹp nách | B02, B05 |
| 2 | `ht_ngoi_chep.png` — nửa người trên (cắt ngang hông) quay ba phần tư sang trái, cầm cây cọ nhỏ, nheo mắt, lè lưỡi tập trung | B06 |
| 3 | `ht_hoc_sinh.png` — cậu học sinh 16 tuổi (cùng gương mặt, trẻ hơn) hất cặp sách ra sau vai, dậm chân bỏ đi sang phải, mặt phụng phịu | B04 |

```
Create one image: a pose sheet of an original 2D cartoon character for a light-hearted but respectful vertical history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the young art student — keep his face, light warm peach skin, short dark-brown hair combed straight back, clean-shaven face, long dark loden-green overcoat with bow tie and brown portfolio exactly the same.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: the same young art student, full body, walking toward the right in mid-step, chin raised high, pompous and self-important, a very THICK bulging portfolio tucked under one arm. Pose 2: ONLY the upper half of his body, from the waist up (the bottom edge of the figure is a clean straight horizontal cut at the waist), turned three-quarters toward the LEFT, his overcoat off — a plain white shirt with rolled sleeves and the small bow tie — holding a tiny paintbrush up in one mitten hand, squinting with concentration, the tip of his tongue sticking out. Pose 3: the same character at sixteen as a schoolboy — a slightly smaller body and rounder younger face, same hair, a short dark-grey school jacket and short trousers, no portfolio: he flings a brown leather school satchel away behind his shoulder and stomps off toward the right with a sulky pouting face. Clean-shaven in every pose.
Draw the 3 poses side by side, evenly spaced, each LARGE (each full-body figure about 85% of the image height; the half-body figure about 60% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, mustache, facial hair, side-swept fringe, uniforms, armbands, badges, any symbols, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Hai giám khảo (nửa người), hai thí sinh nhìn từ sau (4 tư thế) · `assets/cast/_goc/C3.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `gk_rau.png` — giáo sư râu bạc, áo đuôi tôm đen, nửa người trên, hai tay chắp, nghiêm, điềm tĩnh | B03, B10 |
| 2 | `gk_kinh.png` — giáo sư hói đeo kính tròn, comple nâu, nửa người trên, cầm sổ và bút chấm mực, nghiêm | B03, B10 |
| 3 | `ts_1.png` — thí sinh nhìn từ sau, áo nâu, giơ cọ vẽ | B02 |
| 4 | `ts_2.png` — thí sinh nhìn từ sau, mũ lưỡi trai dẹt, áo vàng mù tạt, cầm bảng màu | B02 |

```
Create one image: a pose sheet of original 2D cartoon characters for a light-hearted but respectful vertical history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: an elderly art professor of 1907 (generic face, no likeness of any real person): light warm tan skin, neat short grey beard and grey hair, a black frock coat over a white shirt with a dark tie; ONLY the upper half of his body from the waist up (the bottom edge is a clean straight horizontal cut at the waist), facing the viewer, hands clasped in front, a calm, serious, dignified expression — not comic. Pose 2: another elderly art professor (generic face): warm light-olive skin, bald head with a ring of white hair, small round spectacles, a dark brown suit; ONLY the upper half from the waist up (clean straight horizontal cut at the waist), facing the viewer, holding an open ledger book in one hand and a dip pen in the other, calm and serious — not comic. Pose 3: a generic young art student seen from BEHIND (back view, no face visible): short black hair, a brown jacket, dark trousers, full body, one arm raised holding a paintbrush up as if painting on an easel. Pose 4: another generic young art student seen from BEHIND (back view, no face): a flat cap, a mustard-yellow jacket, dark trousers, full body, holding a round palette in one hand and a brush in the other.
Draw the 4 poses side by side, evenly spaced, each LARGE (the half-body professors about 60% of the image height, the full-body students about 85% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, badges, symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Người thất nghiệp xếp hàng, 1932 (3 tư thế) · `assets/cast/_goc/C4.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1–3 | `xh_1.png`, `xh_2.png`, `xh_3.png` — ba người đàn ông chung chung, áo khoác dài màu nâu xám, mũ dẹt, nhìn nghiêng sang phải, cúi đầu, tay đút túi | B07, B10 |

```
Create one image: a sheet of 3 original 2D cartoon characters for a respectful vertical history video about the Great Depression, in exactly the same flat 2D style as the attached reference sheets (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Three DIFFERENT generic unemployed workers of 1932 (generic faces, no likeness of any real person), each full body, seen in side view facing RIGHT as if standing in a queue, heads slightly bowed, sad and tired but dignified (not comic): Person 1: a tall thin man, long worn brown coat, flat cap, hands in his pockets. Person 2: a short round man, long beige-grey coat with a scarf, flat cap, hands in his pockets. Person 3: an older man, long dull olive-brown coat, a battered felt hat, arms folded. Muted brown, beige and dull olive colors.
Draw the 3 characters side by side, evenly spaced, each LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between characters, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, badges, symbols, uniforms, watermark, logo, extra fingers, blood, wounds.
```

## C5 — Đồ vật: con dấu, bướm (bay, đậu), bưu thiếp (4 món) · `assets/cast/_goc/C5.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `con_dau.png` — con dấu gỗ to, cán tròn, đế cao su đỏ, nhìn nghiêng, không chữ | B01 |
| 2 | `buom_bay.png` — bướm vàng cam xòe cánh, nhìn từ trên | B01, B10 |
| 3 | `buom_dau.png` — cùng con bướm khép cánh, nhìn nghiêng, đang đậu | B10 |
| 4 | `buu_thiep.png` — tấm bưu thiếp cổ in hình nhà thờ mái vòm, viền trắng, không chữ | B08 |

```
Create one image: a sheet of 4 original 2D cartoon items for a vertical history video, in exactly the same flat 2D style as the attached reference sheets (thick uniform dark-brown outlines, flat solid colors, no shading, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
Item 1: a big old-fashioned office rubber stamp seen from the side: a round polished wooden knob handle on a short wooden neck, a rectangular wooden block and a dark-red rubber base underneath, tilted slightly; no letters on it. Item 2: an orange-and-golden-yellow butterfly with its wings fully OPEN, seen from directly above, simple black wing edges and a few round spots, thin black body and two little antennae, cute and simple. Item 3: the same butterfly with its wings CLOSED upright together, seen from the side as if perched, little legs visible. Item 4: a small vintage picture postcard, slightly tilted, with a white border, showing a simple flat picture of a grand domed church on a city street under a blue sky; no text, no letters, no stamp.
Draw the 4 items side by side, evenly spaced, each LARGE (the stamp about 70% of the image height, each butterfly about 30% of the image width, the postcard about 25% of the image width). Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between items, 16:9 horizontal.
Avoid: 3D rendering, realistic photo style, magenta or pink on the items, text, letters, numbers, symbols, watermark, logo.
```
