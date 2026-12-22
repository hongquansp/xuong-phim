---
ep_id: ep19_le_chi_vien
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-10
---

# Ảnh tách lớp — ep19_le_chi_vien

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex như ep15–ep17 (hoặc agy nếu còn hạn mức ảnh). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Ảnh tham chiếu `-i`: tờ nhân vật ep13 (`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` — ảnh tham chiếu của kênh); C2–C5 kèm thêm tờ C1 của tập này. Tách bằng `uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts 3`.
>
> **Nhân vật có thật thế kỷ 15** (Nguyễn Trãi, bà Nguyễn Thị Lộ, vua Lê Thái Tông, vua Lê Thánh Tông, Nguyễn Anh Vũ): không có chân dung thật — vẽ theo khuôn chibi chung, nhận ra bằng trang phục + màu + đạo cụ, tên chỉ ở lời đọc. **Nguyễn Trãi giữ màu riêng từ ep05:** khăn xếp đen, áo thụng xanh chàm, cuộn giấy, bút lông.
>
> **Ứng xử (kinh thánh mục 6, brief mục 6):** mọi nhân vật điềm tĩnh, trang nghiêm — không biểu cảm hài, kể cả các quan thì thầm (mặt trung tính, không vẽ thành phản diện). Bà Nguyễn Thị Lộ trang nghiêm, không quyến rũ, không phản diện. Các quan áo thụng **nâu sẫm / xanh rêu trầm** — không xám thép, tím than (màu riêng của quân xâm lược). Không trẻ em gắn với vụ án; người phụ nữ lánh nạn không gọi tên. Không máu, không trói, không vũ khí chĩa vào ai.

## C1 — Nguyễn Trãi (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `trai_viet.png` — ngồi xếp bằng, tay phải cầm bút lông đưa trên cuộn giấy dài trải ngang đùi, cúi nhìn, điềm tĩnh | S001, S009, S010 |
| 2 | `trai_dung.png` — đứng thẳng, hai tay cầm cuộn giấy trước ngực, mặt điềm tĩnh, nghiêm | S002, S006, S007, S008 |
| 3 | `trai_chao.png` — đứng chắp hai tay trước ngực, hơi cúi đầu chào đón, quay ba phần tư sang trái | S013 |

```
Create one image: a pose sheet of an original 2D cartoon character for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character: a wise Vietnamese scholar-official of the 15th century, about sixty years old — warm light-brown skin, a short neat dark-grey beard and thin moustache, calm gentle eyes; a black pleated turban-style headwrap (khăn xếp); a long loose-sleeved robe in deep indigo blue with a slightly lighter collar band; black cloth shoes. Generic face (no likeness of any real person or of any portrait). Calm, wise and dignified in every pose — no comic or meme expressions.
Pose 1: sitting cross-legged on the ground, a long pale paper scroll lying open across his lap, his right mitten hand holding a thin calligraphy brush touching the paper, head slightly bowed, focused and calm. Pose 2: standing straight, facing the viewer, both mitten hands holding a rolled paper scroll in front of his chest, serious and calm. Pose 3: standing, body turned three-quarters toward the LEFT, both hands clasped together in front of his chest in a polite greeting, head slightly bowed, warm and respectful.
Draw the 3 poses side by side, evenly spaced, each LARGE (each standing figure about 85% of the image height; the seated figure about 60% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Vua Lê Thái Tông, vua Lê Thánh Tông (3 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3`

Hai vua cùng mũ cánh chuồn vàng đứng + long bào vàng hòe (bảng vai "Vua", kinh thánh mục 5); phân biệt: **Lê Thái Tông** rất trẻ (khoảng 19–20), mặt tròn không râu · **Lê Thánh Tông** trưởng thành hơn, ria mép mảnh, đai lưng đỏ son.

| # | File | Dùng ở |
|---|---|---|
| 1 | `ltt_dung.png` — Lê Thái Tông đứng thẳng nhìn về phía trước, hai tay chắp trong ống tay áo, mặt trẻ điềm tĩnh | S012 |
| 2 | `ltt_buoc.png` — Lê Thái Tông bước đi lên (quay lưng ba phần tư, đi về phía xa bên phải), tay vung nhẹ | S013 |
| 3 | `lthanh_dung.png` — Lê Thánh Tông đứng, tay phải giơ ra phía trước như ban lệnh, mặt nghiêm, công minh | S030 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the old scholar — keep the same style and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1 and Pose 2 are the SAME character: a very young Vietnamese king of the 15th century, about nineteen years old — warm light-tan skin, a round youthful face with no beard; a golden-yellow royal hat with two small upright wing flaps at the back; a long plain golden-yellow royal robe with wide sleeves and a gold belt (no dragon pattern, no symbols); black boots. Pose 1: standing straight, facing the viewer, hands joined inside his wide sleeves, calm and composed. Pose 2: walking up and away from the viewer, seen from behind at three-quarters, moving toward the upper right, one arm swinging gently.
Pose 3 is a DIFFERENT king: a Vietnamese king of the 15th century in his early twenties, a little older — warm medium-tan skin, a thin neat moustache, firm wise eyes; the same kind of golden-yellow royal hat with small upright wing flaps; a golden-yellow royal robe with wide sleeves and a vermilion-red belt (no dragon pattern, no symbols). Standing, his right hand extended forward and slightly up as if giving a just decree, serious, fair and dignified.
Generic faces (no likeness of any real person or of any portrait). Dignified in every pose — no comic or meme expressions.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, dragons, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Các quan trong triều (3 tư thế, nhân vật chung) · `assets/cast/_goc/C3.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `quan_doc_chieu.png` — quan đứng, hai tay mở cuộn chiếu vàng (không chữ) trước mặt, quay ba phần tư sang trái | S010 (sứ giả), S030, S031 |
| 2 | `quan_thi_tham.png` — quan nghiêng người sang phải, một tay che miệng ghé tai, mặt trung tính (không độc ác, không hài) | S007, S021, S024 |
| 3 | `quan_quay_lung.png` — quan đứng quay lưng hẳn về phía người xem, hai tay chắp sau lưng | S002 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the old scholar — keep the same style and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Three generic Vietnamese court officials of the 15th century, each with a different warm skin tone; each wears a black official's hat with two flat horizontal side wings and a long loose-sleeved official robe in dark earthy brown or muted moss green with a black belt; black shoes. Generic faces (no likeness of any real person).
Pose 1: an official in a dark brown robe standing, body turned three-quarters toward the LEFT, holding open in both hands in front of him a long plain golden-yellow decree scroll with nothing written on it, reading it in a clear, formal manner. Pose 2: an official in a muted moss-green robe leaning sideways toward the RIGHT, one mitten hand raised beside his mouth as if whispering a secret, eyes glancing sideways, a NEUTRAL, serious expression (not evil, not comic). Pose 3: an official in a dark brown robe standing with his back fully turned to the viewer, hands clasped behind his back, the hat wings visible from behind.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, steel-grey or dark purple clothing, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C4 — Bà Nguyễn Thị Lộ, người phụ nữ lánh nạn, lính canh (3 tư thế) · `assets/cast/_goc/C4.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `lo_ngoi.png` — bà Nguyễn Thị Lộ (nữ quan) ngồi quỳ gối, hai tay đặt trên đùi, nhìn xuống, trang nghiêm, điềm tĩnh | S019, S020 |
| 2 | `phu_nu_om_boc.png` — người phụ nữ áo nâu giản dị ngồi bó gối ôm một bọc vải trước ngực, mặt buồn mà điềm tĩnh (không gọi tên) | S032 |
| 3 | `linh_canh.png` — lính canh đứng nghiêm, tay phải cầm cây giáo dựng nghiêng (mũi giáo chếch lên trời, không chĩa vào ai), quay ba phần tư sang phải | S002, S012 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the old scholar — keep the same style and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: a learned Vietnamese court lady of the 15th century, a palace teacher and scholar, about thirty-five years old — warm light-brown skin, black hair in a neat high bun with a simple wooden hairpin; a long cross-collared robe in deep jade green with an ochre-yellow collar band and a dark sash; generic face (no likeness of any real person). Kneeling upright on the floor, both mitten hands resting on her lap, eyes lowered, calm, serious and dignified — not seductive, not villainous.
Pose 2: a different Vietnamese woman of the 15th century, a commoner, about twenty-five — warm medium-brown skin, a plain brown headscarf, a simple plain brown four-panel tunic; sitting on the ground with knees drawn up, hugging a small wrapped cloth bundle to her chest, a sad but calm, brave expression. Generic face.
Pose 3: a Vietnamese palace guard soldier of the 15th century — warm tan skin, a pointed conical bamboo hat, a short earth-brown tunic with red trim, cloth leg wraps; standing at attention, body turned three-quarters toward the RIGHT, his right hand holding a tall plain wooden spear upright and slightly tilted, the spear tip pointing up at the sky (not at anyone), stern but calm.
Draw the 3 poses side by side, evenly spaced, each LARGE (standing figure about 85% of the image height; the kneeling and sitting figures about 60% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, revealing or seductive clothing, steel-grey or dark purple clothing, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C5 — Nguyễn Anh Vũ, học sinh hôm nay (3 tư thế) · `assets/cast/_goc/C5.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `anh_vu_quy.png` — người đàn ông trưởng thành quỳ một gối, hai tay nâng cuộn chiếu vàng lên ngang trán, mặt xúc động mà điềm tĩnh | S033 |
| 2 | `hs_nam_doc.png` — nam sinh lớp 10 ngồi cầm sách mở, cúi đọc chăm chú | S035 |
| 3 | `hs_nu_doc.png` — nữ sinh lớp 10 ngồi cầm sách mở, cúi đọc chăm chú, mỉm nhẹ | S035, S036 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks). The first attached image is this episode's sheet of the old scholar — keep the same style and scale.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: a Vietnamese man of the 15th century in his early twenties — warm light-brown skin, a black pleated turban-style headwrap, a long loose-sleeved robe in dark teal with a black belt; generic face (no likeness of any real person). Kneeling on one knee, both mitten hands raising a rolled golden-yellow decree scroll up to forehead height, head slightly bowed, moved but calm and dignified.
Pose 2: a Vietnamese high-school boy of today, about sixteen — warm medium-brown skin, short black hair; a plain white short-sleeved school shirt and navy-blue trousers, no badge; sitting and holding an open book in both hands, looking down at it, focused. Pose 3: a Vietnamese high-school girl of today, about sixteen — warm light-tan skin, black hair in a low ponytail; a plain white short-sleeved school shirt and a navy-blue skirt, no badge; sitting and holding an open book in both hands, looking down at it with a small gentle smile. The books have plain covers with nothing written on them.
Draw the 3 poses side by side, evenly spaced, each LARGE (each figure about 60–70% of the image height), same scale of head. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, school logos, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## Nền 3D

19 nền (`assets/broll/P01…P24`) — prompt từng nền trong `03_broll_prompts.md`. Vẽ kèm `-i` tờ C1 của tập + 1–2 nền đã đạt của kênh (vd `episodes/ep17_hitler_thi_truot/assets/broll/P11_hanh_lang.png`, `episodes/ep16_dinh_doc_lap/assets/broll/P17_bao_tang.png`) để giữ cùng lớp hình. Vị trí lớp nhân vật trong storyboard (`at`, `h`) là **dự kiến** — đo lại trên ảnh nền sau khi vẽ (như ep16–ep17).
