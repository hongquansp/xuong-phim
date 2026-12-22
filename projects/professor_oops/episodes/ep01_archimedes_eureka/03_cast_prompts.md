---
ep_id: ep01_archimedes_eureka
file: 03_cast_prompts
gate: G3
note: "Prompt các tờ tư thế / đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-06
---

# Ảnh tách lớp — ep01_archimedes_eureka

Khối prompt chép nguyên văn từ `characters/char_oops_trio_2d.md` mục 7 (STYLE_ANCHOR, CHARACTER_*, NEGATIVE, CUTOUT). Vẽ trên nền magenta `#FF00FF`, rồi tách:
`uv run pipelines/cutout.py assets/cast/_goc/<tờ>.png --out assets/cast/_tach --split --parts <N> --preview` → đổi tên theo bảng (trái → phải).

**Ảnh tham chiếu bắt buộc** (`project.json → style.reference_images`): `characters/char_oops_trio_2d/tu_the/_goc/to_tu_the_oops_codex.png` + `characters/char_oops_trio_2d/_thu_v2/_goc/bien_the_2_khoi_do_choi_3d.jpg` (và tờ P01 khi vẽ C01, để vương miện trong tay Archimedes giống đồ vật).

## Lấy từ thư viện tư thế (không vẽ — chép từ `characters/char_oops_trio_2d/tu_the/`, giữ tên file)

`oops_tu_tin.png` · `oops_hoang.png` · `oops_bam_nut.png` · `oops_cuoi_tru.png` · `mia_to_bo.png` · `mia_om_dau.png` · `mia_giang_giai.png` · `leo_nhai.png` · `leo_hao_hec.png` · `leo_giat_minh.png`

## P01 — Đồ vật (6 món) · `assets/cast/_goc/P01_do_vat.png` · `--parts 6`

| # (trái → phải) | File | Dùng ở |
|---|---|---|
| 1 | `vuong_mien.png` — vương miện vàng lá nguyệt quế | B11 (bay, rơi vào chậu) |
| 2 | `thoi_vang.png` — thỏi vàng | B11 |
| 3 | `vo_chuoi.png` — vỏ chuối | B05, B11 |
| 4 | `nuoc_ban.png` — nước bắn tung | B01, B11 |
| 5 | `vung_nuoc.png` — vũng nước | B12, B15 |
| 6 | `can_dia.png` — cân đĩa cổ, vương miện + thỏi vàng thăng bằng | B07, B08 |

```
Six separate toy-like 3D props evenly spaced in one horizontal row, left to right: (1) a shiny golden crown shaped like a circlet of raised golden laurel leaves with five leaf points on top, chunky and toy-like; (2) a shiny gold ingot bar shaped like a trapezoid block, plain with no markings; (3) a yellow banana peel lying open with three floppy flaps; (4) a big cartoon water splash burst of glossy light-blue water with white droplets flying up, shaped like a crown splash; (5) a flat glossy light-blue water puddle seen at a slight angle; (6) an ancient bronze balance scale: a central pillar with a horizontal beam and two round pans hanging on chains, the beam perfectly level, the same golden laurel crown sitting on the left pan and the same gold ingot bar sitting on the right pan. Small toy-like 3D objects, glossy painted wood and metal, soft studio lighting, subtle reflections, playful premium handcrafted look. Each prop isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, no background objects, wide clear magenta gaps between the props, 16:9 horizontal. No pink or purple on the props, no text, no letters, no numbers, no watermark, no logo.
```

## C01 — Archimedes (3 tư thế) + vua Hiero (chân dung) · `assets/cast/_goc/C01_archimedes.png` · `--parts 4`

| # | File | Dùng ở |
|---|---|---|
| 1 | `archi_sung_so.png` — đứng sững, ướt sũng | B01, B12 |
| 2 | `archi_cam_vuong_mien.png` — giơ vương miện, cau mày | B02, B03, B09, B10 |
| 3 | `archi_eureka.png` — giơ hai tay vỡ òa | B12, B15 |
| 4 | `hiero_chan_dung.png` — chân dung vua Hiero (khung tranh `card`) | B02 |

```
[STYLE_ANCHOR], the same character drawn 3 times side by side in 3 different poses, identical design, size and colors in every pose, plus one separate bust of a second character at the far right.
Archimedes: 60-year-old man from Syracuse, ancient Greece, tall rounded CYLINDER head block (flat top with rounded edges, like a wooden peg) in olive-tan skin, bald on top with a ring of curly grey felt hair around the sides, a big curly grey felt beard, bushy grey felt eyebrows, a cream felt bath towel with one terracotta-orange stripe wrapped around his body from chest to knees, thin stick arms and legs, bare stick feet; a simple cartoon toy character, not a portrait of any real artwork or person.
Pose 1: standing stiff, arms straight down, eyes wide open, mouth a small round "o", water droplets dripping from his beard and towel. Pose 2: holding the golden laurel-leaf crown from the reference image up in one raised mitten hand, frowning, the other hand pointing at the crown. Pose 3: both arms flung straight up in joy, huge open-mouth grin, happy squeezed eyes.
Far right, separate: a head-and-shoulders bust of King Hiero II: HEXAGON head block in light olive skin, short curly black felt beard, a thin plain golden headband, deep blue felt robe with a gold border, arms crossed, suspicious frowning eyebrows; a simple cartoon toy character, not a portrait of any real person.
[CUTOUT] + poses evenly spaced with clear magenta gaps between them, 16:9 horizontal.
Negative: [NEGATIVE]
```

## C02 — Professor Oops (2 tư thế mới) · `assets/cast/_goc/C02_oops_moi.png` · `--parts 2`

| # | File | Dùng ở |
|---|---|---|
| 1 | `oops_nhay_bom.png` — nhảy ôm gối kiểu bom nước | B01 |
| 2 | `oops_truot.png` — trượt ngửa, hai tay vung lên | B11 |

```
[STYLE_ANCHOR], the same character drawn 2 times side by side in 2 different poses, identical design, size and colors in every pose.
[CHARACTER_PROFESSOR] — exactly the same design as the professor in the reference sheet.
Pose 1: mid-air cannonball jump, body tucked into a tight ball with both arms hugging his knees to his chest, eyes squeezed shut, mouth wide open yelling, teal coat tails and red scarf flapping upward, the silver toy remote in one mitten hand puffing a small grey smoke cloud. Pose 2: slipping backwards, one stick leg kicked high into the air, the other foot sliding forward, body tilted back, both arms flung up with open empty mitten hands, eyes wide, shocked open mouth, the springy curl bouncing.
[CUTOUT] + poses evenly spaced with clear magenta gaps between them, 16:9 horizontal.
Negative: [NEGATIVE]
```

## Bản đèn đỏ (không vẽ — Claude đổi sắc từ ảnh thư viện, 2026-12-06)

`oops_bam_nut_do.png` · `oops_hoang_do.png` · `oops_tu_tin_do.png`: cùng ảnh thư viện, chỉ đổi đèn ăng-ten máy Chrono-Clicker từ xanh lá sang đỏ (đổi sắc độ ~550 điểm ảnh quanh bóng đèn, giữ độ sáng). Dùng từ B06 "My Clicker's red" đến khi máy sửa xong ở B15 (S008 từ khung 20 → S015; S023 đỏ 8 khung đầu rồi xanh).

*Sau khi vẽ:* bổ sung `oops_nhay_bom.png`, `oops_truot.png` vào thư viện tư thế (kinh thánh mục 6 — "vẽ xong thì bổ sung vào thư viện"). Archimedes và vua Hiero chỉ thuộc tập này.
