---
ep_id: ep26_tao_ai_agent
file: 03_cast_prompts
gate: G3
note: "Nộp cùng 03_storyboard.json — vẽ SAU KHI chủ kênh duyệt G3"
---

# Prompt các tờ tư thế — ep26_tao_ai_agent

> 8 tờ tách lớp (nền magenta → `uv run pipelines/cutout.py --split --parts N`) + 2 ảnh nền trong `03_broll_prompts.md` = **10 ảnh** vẽ bằng Codex (ChatGPT Plus).
> Thứ tự vẽ: **T1 trước** (khuôn con robot), các tờ sau luôn kèm `-i` T1 và tờ gần nhất để giữ mặt, màu, tỉ lệ.
> Mỗi prompt = STYLE_ANCHOR + khuôn ROBOT (hoặc khuôn TAY / ĐẠO CỤ) + tư thế + CUTOUT + NEGATIVE — các khối chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md` mục 2.
> Robot là nhân vật **tự thiết kế**, không giống robot, linh vật hay đồ chơi của hãng nào. AI không vẽ chữ: mọi chữ (giấy nhớ, bong bóng, nhãn, màn hình, dấu DUYỆT) do Remotion dựng.

## Khối dùng chung

**STYLE_ANCHOR** (nguyên văn kinh thánh):

```
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
```

**ROBOT** (khuôn con robot của tập):

```
THE CHARACTER is a small friendly chibi ROBOT ASSISTANT, an original design for this channel that must NOT resemble any existing robot, mascot, toy or brand. Draw it in exactly the style above. HEAD: a big round head as big as the whole body below it, smooth mint-teal (#3CC8B4) with the thick dark-brown outline; on the front a large cream (#FFF2D6) rounded-square face plate carrying the channel face: two round white eyes with small black dot pupils, short thick dark eyebrows, a tiny curved nose line, a simple line mouth, and two small soft vermilion-red blush marks. Two small round sunflower-yellow (#FFC83D) ear-bolts on the sides of the head. The top of the head is plain and round (nothing on top). BODY: a small rounded box in the same mint-teal with one round tangerine-orange (#FF8A3D) button in the middle. LEGS: thin dark single-line noodle legs ending in tiny oval dark-brown feet. It always faces three-quarters toward the viewer's LEFT. Same colors and shapes in every pose.
```

**BỘ ĐỒ NGHỀ** (từ T2 trở đi):

```
ARMS: thin dark single-line noodle arms ending in small round cream mitten hands with a tiny thumb. TOOL KIT, always the same: in its LEFT hand a small browser-window card (a light-blue rounded rectangle with a darker blue top bar and three tiny dots; the card face is blank); a thin brown belt with, on its left side, a small tear-off calendar block (blank white pages, red top binding, no numbers) and, on its right side, a small brown leather wallet.
```

**SỔ** (từ T3): `a small red notebook with a blank cover hanging at the right hip on a thin strap worn across the body.`
**KÍNH** (từ T4): `round thin dark-brown glasses with pale-blue lenses; the eyes stay clearly visible through the lenses.`

**CUTOUT** (nguyên văn): `Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.`

**NEGATIVE** (nguyên văn + phần riêng của tập): `Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.` + `Also avoid: any resemblance to famous movie or toy robots, antennas, screens showing text, brand marks.`

## Các tờ

| Tờ | Ảnh gốc | Tư thế (trái → phải) | `--parts` | Kèm `-i` | Dùng ở cảnh |
|---|---|---|---|---|---|
| T1 | `assets/cast/_goc/to_T1.png` | `rb_tron.png` · `rb_nhun_vai.png` | 2 | — | S001–S006 |
| T2 | `to_T2.png` | `rb_tay_vui.png` · `rb_tay_boi_roi.png` | 2 | T1 | S006–S012 |
| T3 | `to_T3.png` | `rb_so_vui.png` · `rb_so_tra_tien.png` | 2 | T1, T2 | S012–S016, S020–S021 (đổi màu) |
| T4 | `to_T4.png` | `rb_kinh.png` · `rb_kinh_giat_minh.png` | 2 | T1, T3 | S016–S019, S022–S028 |
| T5 | `to_T5.png` | `rb_kinh_met.png` · `rb_kinh_ve.png` | 2 | T1, T4 | S026–S030 |
| T6 | `to_T6.png` | `tay_dap.png` · `tay_tua_vit.png` · `tay_dau_duyet.png` | 3 | T1, tay ep25 (`ep25…/assets/cast/tay_dong_dau.png`, chỉ lấy nét vẽ) | S001, S006–S030 |
| T7 | `to_T7.png` | `banh_rang.png` · `dong_xu.png` · `may_bay.png` · `mat_trang.png` | 4 | T1, T2 | S002, S009–S030 |
| T8 | `to_T8.png` | `cong_dong.png` · `cong_mo.png` · `dong_ho.png` · `kim.png` · `ve.png` | 5 | T1, T7 | S022–S030 |

### T1 — robot trơn (vẽ đầu tiên, khuôn cho cả tập)

STYLE_ANCHOR + ROBOT +
```
Two poses side by side, full body, same size. Pose 1 (rb_tron): the robot WITHOUT ANY ARMS (smooth body sides, no arms at all), standing straight, a happy polite smile. Pose 2 (rb_nhun_vai): the same armless robot shrugging — its body and head pushed up high as if raising shoulders, head tilted, eyebrows raised, a flat awkward smile (it has no arms, it can only shrug its body).
```
+ CUTOUT + NEGATIVE

### T2 — có tay và đồ nghề

STYLE_ANCHOR + ROBOT + BỘ ĐỒ NGHỀ +
```
Two poses side by side, full body, same size and the exact same robot as in the attached reference. Pose 1 (rb_tay_vui): proud and happy, holding the browser-window card up in the left hand, the right arm raised in a cheerful wave. Pose 2 (rb_tay_boi_roi): frozen and confused — standing stiff, eyes wide, eyebrows tilted up in the middle, mouth a small wavy line, the right hand scratching the side of its head.
```
+ CUTOUT + NEGATIVE

### T3 — thêm cuốn sổ

STYLE_ANCHOR + ROBOT + BỘ ĐỒ NGHỀ + SỔ +
```
Two poses side by side, full body, same size, the exact same robot as in the attached references. Pose 1 (rb_so_vui): happy, writing in the small red notebook with a tiny pencil held in the right hand, the notebook held open at chest height (pages blank). Pose 2 (rb_so_tra_tien): innocently obedient — leaning forward a little toward the LEFT, holding the open brown wallet out toward the left with the right hand and one gold coin between its fingers, a big naive smile, eyes as happy arcs.
```
+ CUTOUT + NEGATIVE

### T4 — thêm kính

STYLE_ANCHOR + ROBOT + BỘ ĐỒ NGHỀ + SỔ + KÍNH +
```
Two poses side by side, full body, same size, the exact same robot as in the attached references. Pose 1 (rb_kinh): calm and focused, standing straight, looking toward the left, a slight confident smile. Pose 2 (rb_kinh_giat_minh): startled — looking UP and to the right as if at a TV high on the wall, eyes wide, eyebrows high, mouth a small round "o", both hands raised a little.
```
+ CUTOUT + NEGATIVE

### T5 — mệt sau một đêm, cầm vé

STYLE_ANCHOR + ROBOT + BỘ ĐỒ NGHỀ + SỔ + KÍNH +
```
Two poses side by side, full body, same size, the exact same robot as in the attached references. Pose 1 (rb_kinh_met): exhausted after working all night — droopy slumped posture, half-closed eyes with dark grey circles under them, eyebrows drooping, a small tired mouth, arms hanging down. Pose 2 (rb_kinh_ve): proud and delighted — holding up ONE small pale-yellow plane ticket with a tear-off stub (blank, no text) high in the right hand, the left hand still holding the browser card, a big happy smile, eyes as happy arcs.
```
+ CUTOUT + NEGATIVE

### T6 — đôi tay của "bạn"

STYLE_ANCHOR +
```
Draw only HANDS of the viewer ("you"), in exactly the style above and matching the line style of the attached hand reference: a single cartoon forearm and hand entering from the TOP edge and pointing DOWN, warm tan skin, a round mitten hand with a tiny thumb, the forearm in a mustard-yellow knitted sweater sleeve (no watch, no ring, no nail details, no face, no body). Three arms side by side, each vertical and the same size. 1 (tay_dap): an open flat palm pressing down, fingers together, as if slapping a note onto something. 2 (tay_tua_vit): gripping a small screwdriver with a tangerine-orange handle, the metal tip pointing down. 3 (tay_dau_duyet): gripping a red wooden rubber stamp, the stamp face pointing down and blank (no text).
```
+ CUTOUT + NEGATIVE

### T7 — đạo cụ nhỏ (1)

STYLE_ANCHOR (bỏ phần PROPORTIONS/FACE, chỉ giữ câu đầu về nét vẽ) +
```
Draw four small separate props in the same flat 2D style with thick uniform dark-brown outlines and flat colors, side by side, same visual weight. 1 (banh_rang): one cartoon gear wheel seen straight on, sunflower-yellow (#FFC83D), 8 rounded teeth, a round hole in the middle, perfectly symmetric. 2 (dong_xu): one shiny gold coin seen straight on, blank face with no symbol. 3 (may_bay): a small cute cartoon passenger airplane flying to the right, white body with a sky-blue stripe and round windows, no markings, no logo. 4 (mat_trang): a pale-yellow crescent moon with a sleepy closed-eye face and the channel's two small vermilion blush marks.
```
+ CUTOUT + `Avoid: text, letters, numbers, symbols, logo, airline markings, watermark, 3D rendering, magenta or pink on the props.`

### T8 — đạo cụ nhỏ (2)

STYLE_ANCHOR (câu đầu) +
```
Draw five small separate props in the same flat 2D style with thick uniform dark-brown outlines and flat colors, side by side. 1 (cong_dong): a small toll-style barrier gate seen from the front: a short mint-teal (#3CC8B4) post with a sunflower-yellow cap and a red-and-white striped barrier arm lowered HORIZONTAL to the left. 2 (cong_mo): the exact same gate with the barrier arm raised straight UP. 3 (dong_ho): a round gauge dial alone: cream face with a thick coloured arc going green → yellow → red from left to right, NO needle, no numbers, a mint-teal bezel and a small clip at the bottom. 4 (kim): the gauge needle alone: a thin dark-red needle pointing straight up with a round dark hub at its bottom end. 5 (ve): one small pale-yellow plane ticket with a tear-off stub on the right, blank, no text.
```
+ CUTOUT + `Avoid: text, letters, numbers, symbols, logo, watermark, 3D rendering, magenta or pink on the props.`

## Sau khi vẽ

- Tách: `uv run pipelines/cutout.py assets/cast/_goc/to_T1.png --split --parts 2 --out assets/cast/` (tên file theo cột "Tư thế"); xem từng ảnh tách nền bằng mắt.
- Đo lại mọi tọa độ dự kiến trong storyboard (chân robot, đỉnh đầu cho bánh răng, vị trí 3 món đồ nghề, sổ, kính, đồng hồ; khung màn hình, tivi, cửa sổ, máy in trên ảnh nền) bằng lưới 0,05.
- Robot khác màu ở chuyện thật 2025 (S020–S021): dùng `rb_so_tra_tien.png` đổi màu bằng máy (`hue`), không vẽ thêm.
