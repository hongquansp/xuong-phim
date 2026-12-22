---
ep_id: ep13_to_vinh_dien
file: 03_cast_prompts
gate: G3
note: "Prompt các tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-07
---

# Ảnh tách lớp — ep13_to_vinh_dien

> Vẽ bằng **Codex** (chủ kênh đồng ý vẽ trước G3 — trả lời "duyệt" cho báo cáo G2). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR, CUTOUT, NEGATIVE_CHARACTER). Vẽ trên nền magenta `#FF00FF`, tách bằng `uv run pipelines/cutout.py assets/cast/_goc/<tờ>.png --out assets/cast/_tach --split --parts 3` → đổi tên theo bảng (trái → phải; Codex có thể đổi thứ tự tư thế so với prompt — bảng ghi **thứ tự thật trên ảnh**).
> **Tô Vĩnh Diện** là người thật thế kỷ 20 → vẽ theo khuôn chibi chung, **không giống ảnh chân dung**; nhận ra bằng quân phục, mũ nan, vai trò và tên ở lời đọc (rules.md mục 1). Hai sĩ quan Pháp là **nhân vật chung**, không vẽ giống ai. Không máu, không vết thương.

## C1 — Khẩu đội trưởng Tô Vĩnh Diện (3 tư thế) · `assets/cast/_goc/C1.png` · `--parts 3`

Ảnh tham chiếu (`-i`): `projects/professor_oops/episodes/ep03_prehistoric_fire/assets/cast/_goc/T_C2_to_nhan_vat_thu.png` (tờ thử đạt của khuôn chibi — chỉ để giữ nét vẽ; má hồng đỏ son là dấu riêng của Mèo Ham Học)

| # | File | Dùng ở |
|---|---|---|
| 1 | `dien_dung.png` — đứng lặng nhìn xa, điềm tĩnh | B04, B08 |
| 2 | `dien_keo_day.png` — kéo dây thừng qua vai | B01, B02, B04, B05 |
| 3 | `dien_ghi_cang.png` — ghì càng pháo bằng cả hai tay | B06 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet (head size, outline, flat colors, noodle limbs) but draw NEW characters as described, and ADD the small soft vermilion-red blush marks on the cheeks.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The squad leader (hero of the story — always calm, brave and determined, never comical): a young Vietnamese soldier of 1954, warm medium-brown skin, short black hair, a round woven rattan helmet covered with fresh green camouflage leaves, a faded olive-khaki cotton uniform shirt and trousers, a canvas belt, black rubber sandals.
Pose 1: gripping a short thick dark-olive steel tow bar (the trail of a cannon carriage, the bar runs out of the picture toward the right edge) with BOTH hands, his whole body leaning hard into it, pushing with all his strength, teeth gritted, eyebrows set. Pose 2: hauling a thick hemp rope over his right shoulder, leaning forward, stepping uphill, focused. Pose 3: standing upright and still, looking far ahead into the distance, calm quiet confident expression, hands relaxed at his sides.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C2 — Đồng đội trong khẩu đội (3 tư thế) · `assets/cast/_goc/C2.png` · `--parts 3`

Ảnh tham chiếu (`-i`): `projects/professor_oops/episodes/ep03_prehistoric_fire/assets/cast/_goc/T_C2_to_nhan_vat_thu.png` (tờ thử đạt của khuôn chibi — chỉ để giữ nét vẽ; má hồng đỏ son là dấu riêng của Mèo Ham Học)

| # | File | Dùng ở |
|---|---|---|
| 1 | `bd_a_keo_lui.png` — chiến sĩ A ngả người ghì dây hãm pháo | B01, B04, B05 |
| 2 | `bd_b_keo_day.png` — chiến sĩ B kéo dây qua vai | B01, B02, B04 |
| 3 | `bd_a_quy.png` — chiến sĩ A quỳ, cúi đầu, tay đặt lên ngực | B07 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet (head size, outline, flat colors, noodle limbs) but draw NEW characters as described, and ADD the small soft vermilion-red blush marks on the cheeks.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Two fellow soldiers of the same unit (different faces): soldier A — light-brown skin, round face, short black hair; soldier B — darker brown skin, thin face, a tiny black moustache. Both wear a round woven rattan helmet covered with fresh green camouflage leaves, a faded olive-khaki cotton uniform shirt and trousers, a canvas belt, black rubber sandals.
Pose 1 (soldier A): pulling a thick hemp rope with both hands, leaning far backward, heels dug into the ground, straining to hold something heavy back. Pose 2 (soldier B): hauling a thick hemp rope over his shoulder, leaning forward, pulling hard. Pose 3 (soldier A): kneeling on one knee, head bowed, one hand pressed to his chest, quiet grief, eyes closed, a single small tear — dignified, not comical.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C3 — Phía Pháp — sĩ quan và chỉ huy pháo binh (nhân vật chung) · `assets/cast/_goc/C3.png` · `--parts 3`

Ảnh tham chiếu (`-i`): `projects/professor_oops/episodes/ep03_prehistoric_fire/assets/cast/_goc/T_C2_to_nhan_vat_thu.png` (tờ thử đạt của khuôn chibi — chỉ để giữ nét vẽ; má hồng đỏ son là dấu riêng của Mèo Ham Học)

| # | File | Dùng ở |
|---|---|---|
| 1 | `phap_khoanh_tay.png` — sĩ quan khoanh tay tự tin | B03 |
| 2 | `phap_cmd_chi.png` — chỉ huy pháo binh nhếch mép, chỉ que | B03 |
| 3 | `phap_cmd_soc.png` — chỉ huy pháo binh sững sờ, ôm mũ | B09 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet (head size, outline, flat colors, noodle limbs) but draw NEW characters as described, and ADD the small soft vermilion-red blush marks on the cheeks.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Two officers of the French colonial army in 1954 (generic faces, no likeness of any real person, no exaggerated ethnic features, light peach skin): the OFFICER — younger, clean-shaven; the ARTILLERY COMMANDER — older, short grey hair, small grey moustache. Both wear a steel-grey uniform with dark purple-navy trim, a matching steel-grey kepi cap with a dark purple-navy band, and black boots; no badges with symbols, no flags.
Pose 1 (the officer): arms crossed, chin up, very smug confident smile, looking down on someone. Pose 2 (the artillery commander): smirking, eyebrows raised, pointing a thin wooden pointer stick sideways, sure of himself. Pose 3 (the artillery commander): shocked and helpless — eyes wide, jaw dropped, both hands on his cap, big sweat drops.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## Ghi vào kinh thánh nhân vật

Bảng vai ep13 đã ghi ở `characters/char_chibi_2d_trong_3d.md` mục 7. Tờ C1 là **tờ thử phong cách đầu tiên của kênh** → `project.json → style.reference_images`.
