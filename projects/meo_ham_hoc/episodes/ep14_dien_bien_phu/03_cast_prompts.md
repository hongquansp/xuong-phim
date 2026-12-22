---
ep_id: ep14_dien_bien_phu
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-07
---

# Ảnh tách lớp — ep14_dien_bien_phu

> Vẽ bằng **Codex** (chủ kênh đồng ý vẽ trước G3 — trả lời "duyệt" cho báo cáo G2). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`; ảnh tham chiếu `-i`: tờ nhân vật ep13 (`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` — ảnh tham chiếu của kênh). Tách bằng `uv run pipelines/cutout.py assets/cast/_goc/C1.png --out assets/cast/_tach --split --parts 3`.

## Dùng lại từ ep13 (chép từ `episodes/ep13_to_vinh_dien/assets/cast/`, không vẽ lại)

| File | Dùng ở |
|---|---|
| `bd_b_keo_day.png`, `bd_a_keo_lui.png` | B04 (kéo pháo lên núi) |
| `phap_khoanh_tay.png` | B01 |
| `phap_cmd_chi.png` | B03 |
| `phap_cmd_soc.png` | B09 |

## C1 — Lính dù Pháp, bộ đội đào hào, chiến sĩ cầm cờ · `assets/cast/_goc/C1.png` · `--parts 3`

| # | File | Dùng ở |
|---|---|---|
| 1 | `phap_nhay_du.png` — lính dù Pháp treo dù (nhân vật chung) | B01 |
| 2 | `bd_dao_hao.png` — bộ đội cầm xẻng đào hào | B06 |
| 3 | `bd_cam_co.png` — chiến sĩ đứng nghiêm cầm cờ đỏ sao vàng | B09, B10 |

```
Create one image: a pose sheet of original 2D cartoon characters for a respectful vertical Vietnamese history video. Match the drawing style of the attached reference sheet exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw these NEW characters.
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: a French colonial paratrooper of 1953 hanging in his parachute harness, a small white parachute canopy above him with thin lines, steel-grey uniform with dark purple-navy trim, a round steel helmet, generic face (no likeness of any real person, no exaggerated ethnic features), light peach skin, confident smirk, legs dangling. Pose 2: a Vietnamese soldier of 1954 (warm medium-brown skin, short black hair, a round woven rattan helmet covered with green camouflage leaves, faded olive-khaki uniform, black rubber sandals) bent forward digging hard with a short shovel, a small pile of earth beside him, determined. Pose 3: the same kind of Vietnamese soldier (different face: lighter brown skin, round face) standing proudly at attention holding upright a pole with a red flag with one yellow five-pointed star, calm and proud.
Draw the 3 poses side by side, evenly spaced, each full body and LARGE (each figure about 85% of the image height), same scale. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, watermark, logo, extra fingers, blood, wounds.
```
