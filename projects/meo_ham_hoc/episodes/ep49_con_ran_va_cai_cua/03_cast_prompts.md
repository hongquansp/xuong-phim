---
ep_id: ep49_con_ran_va_cai_cua
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-22
---

# Ảnh tách lớp — ep49_con_ran_va_cai_cua

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ `characters/char_chibi_2d_trong_3d.md`. Ảnh tham chiếu (`-i`, theo thứ tự ghi ở từng tờ): `ref` = `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` (tờ nhân vật chuẩn của kênh), `ref40 Z2` = `episodes/ep40_can_chi_nam_sinh/assets/cast/_goc/Z2.png` (con ngựa của ep40, hình đầu tiên bên trái), `ref42 C1` = `episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C1.png` (người đàn ông áo xanh của ep42, ep45, ep46), `C1`, `C4` = tờ vừa vẽ của tập này. Tách: `uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>`. Thứ tự vẽ: C1 → C2, C3 · C4 → O1 · C5, C6.
>
> - **Người đàn ông** là nhân vật hư cấu, không giống người thật.
> - **Không máu, không vết thương, không xác:** con dơi chỉ bám vào chân, cái thìa sạch và trống, con ngựa nằm như ngủ.
> - **Khung thoại răng cưa** thay cho "một câu nói khó nghe": bằng thép, mép dưới là răng cưa, không có chữ. Ở cảnh đêm anh ôm siết nó như con rắn siết cái cưa; ở B13 anh buông nó ra.
> - **Dùng lại, không vẽ:** `be_buon.png` (ep42_meo_nho_cung_dien/assets/cast/be_buon.png) · `anh_hut.png` (ep46_on_thi_tu_hoi/assets/cast/anh_hut.png) · `be_cuoi.png` (ep45_so_1089/assets/cast/be_cuoi.png) · `anh_cuoi.png` (ep46_on_thi_tu_hoi/assets/cast/anh_hut.png, ghép nét cười của anh_voi.png bằng mã: _cong_cu/anh_cuoi.py) · `nguoi_dua_may.png` (ep46_on_thi_tu_hoi/assets/cast/bo_trao.png, đổi phong bao đỏ thành điện thoại bằng mã: _cong_cu/dien_thoai.py).
> - **Máy tự dựng, không cần vẽ:** con rắn (mọi dáng, mọi nét mặt), cái cưa và khúc gỗ kê, mọi cái bóng trên tường, đèn dầu, thước gỗ, vảy rơi, miếng băng, vệt sáng tới cửa, chữ "2 cm", "1 thìa", "HIỆU ỨNG NGỰA HOANG", "ĐỪNG SIẾT CÁI CƯA", dấu ✗, chữ nhỏ "Chuyện ngụ ngôn", "Chuyện kể trên mạng".

## C1 — Ngựa hoang (đứng yên · giật mình) (2 hình) · `assets/cast/_goc/C1.png` · `--parts 2` · tham chiếu: ref, ref40 Z2

| # | File | Dùng ở |
|---|---|---|
| 1 | `ngua_dung.png` — đứng gặm cỏ, mắt lim dim, bình yên | S022 |
| 2 | `ngua_giat.png` — giật mình, co một chân trước, cúi nhìn chân mình | S025 |

```
Create one image: a pose sheet of ONE original 2D cartoon animal for a vertical Vietnamese educational video, in the same outline, flat colors and blush style as the attached reference sheets: thick uniform dark-brown outlines, flat solid colors, no shading, very few details, a big round head and a small body, round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheek (the channel's signature).
THE WILD HORSE, the same in every pose: the chestnut-brown horse of attached reference sheet 2 (the first animal on the left of that sheet), redrawn as a WILD horse with longer strong legs, a long messy dark-brown mane and a long flowing tail, a pale yellow muzzle and dark hooves; no saddle, no bridle, no rope.
Pose 1: standing calmly, side view facing RIGHT, head a little lowered, eyes half closed, peaceful. Pose 2: startled and angry, side view facing RIGHT, one front leg lifted, head turned down to look at that leg, eyes wide open, eyebrows pulled down hard, mane bristling.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic animals, 3D rendering, saddle, bridle, rope, rider, text, letters, numbers, watermark, logo, magenta or pink on the animal (except the small vermilion blush), blood, wounds, bones, scary or gory details.
```

## C2 — Ngựa hoang phi nước đại (hai nhịp chân) (2 hình) · `assets/cast/_goc/C2.png` · `--parts 2` · tham chiếu: ref, C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `ngua_phi_a.png` — chân duỗi hết cỡ | S026, S029 |
| 2 | `ngua_phi_b.png` — chân thu dưới bụng | S026, S029 |

```
Create one image: a pose sheet of ONE original 2D cartoon animal for a vertical Vietnamese educational video, in the same outline, flat colors and blush style as the attached reference sheets: thick uniform dark-brown outlines, flat solid colors, no shading, very few details, a big round head and a small body, round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheek (the channel's signature).
THE WILD HORSE, the same in every pose: EXACTLY the horse of attached reference sheet 2 with longer strong legs, a long messy dark-brown mane and a long flowing tail, a pale yellow muzzle and dark hooves; no saddle, no bridle, no rope.
The horse gallops at full speed, side view facing RIGHT, the head at the same place and the same size in both poses, eyes wide and furious, eyebrows pulled down, teeth clenched, a few sweat drops, mane and tail streaming to the left. Pose 1: legs stretched wide apart, front legs reaching forward, back legs pushed far back. Pose 2: all four legs gathered under the belly.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic animals, 3D rendering, saddle, bridle, rope, rider, text, letters, numbers, watermark, logo, magenta or pink on the animal (except the small vermilion blush), blood, wounds, bones, scary or gory details.
```

## C3 — Ngựa hoang kiệt sức (lảo đảo · nằm xuống) (2 hình) · `assets/cast/_goc/C3.png` · `--parts 2` · tham chiếu: ref, C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `ngua_kiet.png` — đứng run chân, đầu gục, thở dốc | S027 |
| 2 | `ngua_nam.png` — nằm nghiêng trên cỏ, mắt nhắm | S027, S028 |

```
Create one image: a pose sheet of ONE original 2D cartoon animal for a vertical Vietnamese educational video, in the same outline, flat colors and blush style as the attached reference sheets: thick uniform dark-brown outlines, flat solid colors, no shading, very few details, a big round head and a small body, round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheek (the channel's signature).
THE WILD HORSE, the same in every pose: EXACTLY the horse of attached reference sheet 2 with longer strong legs, a long messy dark-brown mane and a long flowing tail, a pale yellow muzzle and dark hooves; no saddle, no bridle, no rope.
Pose 1: exhausted, side view facing RIGHT, all four legs bent and trembling, head hanging low, eyes half closed, mouth open, several sweat drops. Pose 2: lying down on its side as if asleep, side view, legs folded, head resting flat, eyes closed as two gentle curved lines, calm; no wounds.
Draw the 2 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic animals, 3D rendering, saddle, bridle, rope, rider, text, letters, numbers, watermark, logo, magenta or pink on the animal (except the small vermilion blush), blood, wounds, bones, scary or gory details.
```

## C4 — Con dơi nhỏ (vỗ cánh lên · xuống · ngủ treo ngược) (3 hình) · `assets/cast/_goc/C4.png` · `--parts 3` · tham chiếu: ref, ref40 Z2

| # | File | Dùng ở |
|---|---|---|
| 1 | `doi_len.png` — bay, cánh giơ lên | S025 |
| 2 | `doi_xuong.png` — bay, cánh cụp xuống | S025 |
| 3 | `doi_ngu.png` — treo ngược, cánh quấn quanh người, ngủ ngon | S028 |

```
Create one image: a pose sheet of ONE original 2D cartoon animal for a vertical Vietnamese educational video, in the same outline, flat colors and blush style as the attached reference sheets: thick uniform dark-brown outlines, flat solid colors, no shading, very few details, a big round head and a small body, round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheek (the channel's signature).
THE LITTLE BAT, the same in every pose: a very small round chocolate-brown bat with big ears, thin dark-brown wings and two tiny white fangs, looking harmless.
Pose 1: flying to the LEFT, wings raised high. Pose 2: flying to the LEFT, wings pushed down, the same size as pose 1. Pose 3: hanging upside down by its feet, fast asleep, wings wrapped around its body like a blanket, eyes closed, a tiny satisfied smile (draw only the bat, no branch).
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic animals, 3D rendering, saddle, bridle, rope, rider, text, letters, numbers, watermark, logo, magenta or pink on the animal (except the small vermilion blush), blood, wounds, bones, scary or gory details.
```

## C5 — Người đàn ông (cầm điện thoại · ngồi ôm chặt · đi tiếp) (3 hình) · `assets/cast/_goc/C5.png` · `--parts 3` · tham chiếu: ref, ref42 C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `nguoi_dien_thoai.png` — cầm điện thoại, tay kia đặt lên ngực, mặt đau | S031 |
| 2 | `nguoi_om_cua.png` — ngồi, hai tay ôm siết khung thoại có răng cưa vào ngực, mặt bực | S034 |
| 3 | `nguoi_di.png` — bước đi thong thả, mỉm cười, tay có miếng băng nhỏ | S030, S037 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
The character, the same in all three poses — THE MAN: the SAME friendly Vietnamese man as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person.
Pose 1: STANDING, front three-quarter view facing LEFT, holding a plain dark smartphone (blank screen, no logo) in one hand at chest height, the other mitten hand pressed on his chest as if something has just grazed him, a hurt face: eyebrows tilted up, small wavy mouth. Pose 2: SITTING (do not draw the seat), front view, both arms squeezing a speech bubble made of steel-grey metal: a rounded rectangle whose bottom edge is a row of sharp saw teeth like a saw blade, with two short plain darker-grey lines inside instead of writing (no letters) tightly against his chest, a stubborn angry face: eyebrows pulled down hard, eyes glaring to the side, a clenched zigzag mouth. Pose 3: WALKING, side view facing RIGHT, relaxed, arms swinging, chin up, a light smile, one small beige adhesive bandage on his upper arm, empty hands.
Draw the 3 poses side by side, evenly spaced, each complete and LARGE.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## C6 — Hai xe máy (bị tạt đầu · đứng lại bực · xe kia phóng đi) (3 hình) · `assets/cast/_goc/C6.png` · `--parts 3` · tham chiếu: ref, ref42 C1

| # | File | Dùng ở |
|---|---|---|
| 1 | `xe_minh.png` — người đàn ông phanh gấp, giật mình | S032 |
| 2 | `xe_minh_gian.png` — xe dừng, chống chân, giơ nắm tay | S033 |
| 3 | `xe_kia.png` — người áo đỏ chồm trên xe, phóng đi | S032, S033 |

```
Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
Pose 1: THE MAN: the SAME friendly Vietnamese man as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person. He rides a small simple teal motorbike and wears a plain white half helmet, side view facing RIGHT, braking hard, leaning back, eyes wide, startled. Pose 2: the SAME man on the SAME teal motorbike, stopped, one foot on the ground, one arm raised shaking a fist, eyebrows pulled down hard, angry. Pose 3: ANOTHER RIDER, a generic young man in a plain red jacket and a plain dark full helmet that hides his face, bending forward on a simple dark-red motorbike, side view facing RIGHT, speeding away. No brand names, no number plates, no writing on the motorbikes.
Draw the 3 pictures side by side, evenly spaced, each complete and LARGE, all motorbikes the same size.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

## O1 — Đồ vật (chân ngựa có con dơi bám · thìa sạch · khung thoại răng cưa) (3 hình) · `assets/cast/_goc/O1.png` · `--parts 3` · tham chiếu: ref40 Z2, C4

| # | File | Dùng ở |
|---|---|---|
| 1 | `chan_ngua_doi.png` — cẳng chân ngựa, con dơi bé tí bám gần móng | S023 |
| 2 | `cai_thia.png` — cái thìa kim loại sạch, trống | S024 |
| 3 | `khung_thoai_cua.png` — khung thoại bằng thép, mép dưới là răng cưa, không chữ | S031, S037 |

```
Create one image: a sticker sheet of three pictures for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheets: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, instantly recognizable at a small size.
Left to right: (1) the lower part of ONE chestnut-brown horse leg, from the knee down to the dark hoof, standing straight, with the very small round chocolate-brown bat of attached reference sheet 2 clinging to it just above the hoof, its mouth touching the leg; no blood, no wound; (2) one shiny metal tablespoon, clean and EMPTY, lying horizontally, handle to the right; (3) a speech bubble made of steel-grey metal: a rounded rectangle whose bottom edge is a row of sharp saw teeth like a saw blade, with two short plain darker-grey lines inside instead of writing (no letters), with a small tail at the lower left.
Each picture LARGE, complete and separate, wide clear gaps between them.
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between objects, 16:9 horizontal.
Avoid: text, letters, numbers, logos, magenta or pink on the objects, 3D rendering, photorealism, shadows, blood, wounds.
```

## Nền mới (prompt đầy đủ ở `03_broll_prompts.md`) — ảnh tham chiếu khi vẽ

| File | Tham chiếu |
|---|---|
| `N01_xuong_moc_dem.png` — Xưởng mộc nhỏ ban đêm: bức tường trống lớn, sàn gỗ | ref |
| `N02_cua_mo_ra_vuon.png` — Cũng xưởng mộc đó, bên phải là cửa mở ra vườn trăng | N01, ref |
| `N03_xuong_moc_sang.png` — Cũng xưởng mộc đó, sáng hôm sau | N01, ref |
| `N04_dong_co_chieu.png` — Đồng cỏ lúc hoàng hôn, trời cam rộng | ref |
| `N05_dong_co_dem.png` — Đồng cỏ ban đêm có trăng (nền cuộn ngang khi ngựa chạy) | N04, ref |
| `N06_binh_minh_canh_cay.png` — Đồng cỏ lúc bình minh nhìn từ trên cây xuống | N04, ref |
| `N07_phong_ngu_tuong_trong.png` — Phòng ngủ ban đêm, bức tường trống sau giường | ref, ref42 P07 |

`ref42 P07` = `episodes/ep42_meo_nho_cung_dien/assets/broll/P07_phong_ngu_toi.png` (phòng ngủ ban đêm của ep42 — chỉ để giữ tông màu). N07: mép trước của giường ở khoảng 74% chiều cao, đo lại chỗ ngồi của người đàn ông sau khi vẽ.

Vạch chân tường của N01, N02, N03 phải nằm ngang ở 58% chiều cao (cái cưa và bóng dựng bằng mã khớp theo vạch này) — vẽ xong đo lại, lệch thì cắt/phóng cho khớp hoặc sửa `FLOOR` trong `hinh49.mjs`.

## Dùng lại (không vẽ)

| File | Lấy từ | Dùng ở |
|---|---|---|
| `be_buon.png` | ep42_meo_nho_cung_dien/assets/cast/be_buon.png | S030, S039 |
| `anh_hut.png` | ep46_on_thi_tu_hoi/assets/cast/anh_hut.png | S030, S039 |
| `be_cuoi.png` | ep45_so_1089/assets/cast/be_cuoi.png | S039 |
| `anh_cuoi.png` | ep46_on_thi_tu_hoi/assets/cast/anh_hut.png, ghép nét cười của anh_voi.png bằng mã: _cong_cu/anh_cuoi.py | S039 |
| `nguoi_dua_may.png` | ep46_on_thi_tu_hoi/assets/cast/bo_trao.png, đổi phong bao đỏ thành điện thoại bằng mã: _cong_cu/dien_thoai.py | S039 |
