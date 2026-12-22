---
ep_id: ep16_dinh_doc_lap
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-08
---

# Ảnh tách lớp — ep16_dinh_doc_lap

> Vẽ bằng **Codex** (cùng cách ep15: bước "vẽ nhân vật và nền" nằm trong kế hoạch báo cáo G2 chủ kênh đã duyệt; agy đang hết hạn mức). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Ảnh tham chiếu `-i`: tờ nhân vật ep13 (`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` — ảnh tham chiếu của kênh); C2, C3 kèm thêm tờ C1 của tập này. Tách bằng `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N`.
>
> **Người thật** (trung úy Bùi Quang Thận, ông Dương Văn Minh): khuôn chibi chung, **không giống ảnh chân dung** (`rules.md` mục 1); nhận ra bằng vai trò + trang phục, tên chỉ ở lời đọc/chữ. Phía chính quyền Sài Gòn vẽ **trung tính** — comple xám nhạt, không biểu cảm hài, không màu xám thép/tím than (màu đó chỉ dành cho quân xâm lược — kinh thánh mục 6). Không ai chĩa súng, không trói, không máu.
>
> **Xe tăng không tách lớp:** vẽ thẳng trong nền 3D (như khẩu pháo ep13), một khuôn xe dùng chung — T-54/Type 59 xanh ô liu, tháp pháo tròn, nòng dài, 5 bánh lớn mỗi bên, phủ cành lá ngụy trang (hồ sơ G1 mục B3.1). **Số hiệu 843 / 390** là lớp chữ trắng dựng bằng máy (Pillow, Arial Bold) đặt lên hông tháp pháo — AI không vẽ số (`STUDIO_RULES.md` mục 5).
>
> **Kết quả (2026-12-08):** C1, C2, C3 mỗi tờ vẽ 1 lượt, đạt; tách lớp ám magenta 0,00%, không vụn. Chiến sĩ ở C3 ra mũ cối (thay mũ tai bèo) — vẫn đúng hồ sơ G1 mục B3.1 (bộ binh chủ lực đội mũ cối), giữ nguyên. Ông Dương Văn Minh ra nét mày nghiêm, không biểu cảm hài.
>
> **Lớp dựng bằng máy (không phải ảnh AI):** `so_843.png`, `so_390.png` (số hiệu trắng), `song_radio.png` (vòng sóng phát thanh lan ra trên sa bàn), `den_do.png` (đèn đỏ "đang phát sóng" sáng lên trong phòng thu).

## C1 — Trung úy Bùi Quang Thận, trưởng xe 843 (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3`

Mũ lính tăng có đệm (kiểu Liên Xô, màu nâu sẫm, vành ôm tai), quân phục xanh ô liu, dép cao su — khác trang phục 1954 của ep13–ep15. Luôn điềm tĩnh, quyết tâm — không biểu cảm meme.

| # | File | Dùng ở |
|---|---|---|
| 1 | `than_thap_phao.png` — nửa người trên (cắt ngang hông) như đang nhô lên khỏi nắp tháp pháo, một tay vịn, nhìn về phía trước, mặt căng mà điềm tĩnh | B04 |
| 2 | `than_nhay.png` — nhảy xuống, hai chân co, ôm lá cờ cuộn tròn trên cán ngắn trước ngực | B06 |
| 3 | `than_chay.png` — chạy sang phải, kẹp lá cờ cuộn tròn dưới nách, người đổ về trước | B06 |

```
Create one image: a pose sheet of an original 2D cartoon character for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: a Vietnamese tank commander of 1975 in his late twenties — warm medium-brown skin, short black hair, a determined calm face; a padded soft tank-crew helmet in dark brown leather with raised padded ribs on top and ear flaps (Soviet style, no badge); a plain olive-green long-sleeved army uniform with two chest pockets and a cloth belt; black rubber sandals. Generic face (no likeness of any real person or of any portrait photo). Calm, brave and dignified in every pose — no comic or meme expressions.
Pose 1: ONLY the upper half of his body, from the waist up, as if rising out of a tank's round turret hatch: the bottom edge of the figure is a clean straight horizontal cut at the waist; one mitten hand resting forward on an invisible hatch rim, looking straight ahead with a tense but calm, focused expression. Pose 2: full body, jumping down — both knees bent up in mid-air, hugging to his chest a rolled-up flag: a short wooden pole with the cloth rolled tightly around it, the visible cloth plain red and blue (no symbols visible). Pose 3: full body, running fast toward the right, leaning forward, the same rolled-up flag on its short pole tucked under one arm, the other arm swinging, determined.
Draw the 3 poses side by side, evenly spaced, each LARGE (each full-body figure about 85% of the image height; the half-body figure about 60% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, badges, watermark, logo, extra fingers, guns pointed at anyone, blood, wounds.
```

## C2 — Trung úy Thận chào cờ, ông Dương Văn Minh (2 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `than_chao.png` — trung úy Thận đứng nghiêm, tay phải chào, mắt nhìn lên lá cờ | B07 |
| 2 | `dvm_doc.png` — ông Dương Văn Minh (khuôn chung, trung tính) đứng, hai tay cầm tờ giấy đọc, quay về bên phải (phía micro trong nền) | B02, B08 |
| 3 | `dvm_dung.png` — ông Dương Văn Minh đứng thẳng, hai tay buông, mặt nghiêm, trung tính | B02, B08 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the tank commander — keep his face, padded dark-brown tank helmet with ear flaps and olive-green uniform exactly the same.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: the same tank commander from the attached sheet, full body, standing straight at attention and giving a military salute with his right hand, looking slightly upward, calm, proud and solemn.
Pose 2: a DIFFERENT character — a Vietnamese civilian statesman of 1975, about sixty years old (generic face, no likeness of any real person or of any portrait photo): light tan warm skin, short neat grey-and-black hair, a light grey suit with a white shirt and a plain dark tie, black shoes; standing and reading from a single sheet of paper held in both hands in front of him, body turned three-quarters toward the right, a serious, neutral, composed expression. Pose 3: the same statesman standing straight, arms down at his sides, facing the viewer, a serious, neutral, composed expression. Dignified and neutral in both poses — not comic, not mocked, no exaggerated expression.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, badges, watermark, logo, extra fingers, guns, blood, wounds.
```

## C3 — Chiến sĩ giải phóng 1975, lá cờ Mặt trận (bay, gấp) · `assets/cast/_goc/C3.png` · `--parts 3`

Cờ Mặt trận Dân tộc Giải phóng miền Nam: **nửa trên đỏ, nửa dưới xanh dương, sao vàng năm cánh ở giữa** (hồ sơ G1 mục B3.1). Chiến sĩ: mũ tai bèo xanh, quân phục xanh ô liu, dép cao su, súng AK đeo sau lưng nòng chỉ lên trời — không chĩa vào ai.

| # | File | Dùng ở |
|---|---|---|
| 1 | `bd75_dung.png` — chiến sĩ giải phóng đứng nghiêm, súng đeo sau lưng, điềm tĩnh | B08 |
| 2 | `co_bay.png` — lá cờ Mặt trận bay phần phật (chỉ phần vải, mép trái thẳng để gắn vào cột) | B07, B08 |
| 3 | `co_gap.png` — lá cờ Mặt trận gấp vuông gọn, thấy góc đỏ, xanh và một phần sao vàng | B09 |

```
Create one image: a sheet of 3 original 2D cartoon items for a respectful vertical Vietnamese history video, in exactly the same flat 2D style as the attached reference sheets (thick uniform dark-brown outlines, flat solid colors, no shading, very few details).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY (for the soldier): chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Item 1: a Vietnamese liberation soldier of 1975 (generic face, no likeness of any real person): medium-dark warm brown skin, oval face, a soft green floppy jungle hat with a round brim, a plain olive-green long-sleeved uniform, black rubber sandals; a simple rifle slung on his BACK with the barrel pointing straight up behind his shoulder (not held, not aimed); standing at attention, hands at his sides, calm and dignified.
Item 2: a flag waving strongly in the wind, seen from the front, only the cloth (no pole): the straight left edge of the cloth is vertical (where it would be tied to a pole), the rest ripples in soft waves to the right. The flag is divided horizontally into two equal halves: the UPPER half bright red, the LOWER half medium blue, with ONE large yellow five-pointed star in the exact center overlapping both halves.
Item 3: the same flag folded neatly into a flat square bundle, seen from slightly above: the visible top fold shows the red half and the blue half and part of the yellow star; neat, dignified.
Draw the 3 items side by side, evenly spaced, each LARGE (the soldier about 85% of the image height, the waving flag about 35% of the image width, the folded flag about 25% of the image width). Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between items, 16:9 horizontal.
Avoid: realistic or normal human proportions, muscles, pure white faces, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters or items, text, letters, numbers, badges, any other symbols on the flag, watermark, logo, extra fingers, guns pointed at anyone, blood, wounds.
```
