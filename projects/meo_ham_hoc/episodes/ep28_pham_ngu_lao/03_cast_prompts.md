---
ep_id: ep28_pham_ngu_lao
file: 03_cast_prompts
gate: G3
note: "Prompt tờ vật thể tách lớp (năm tấm phù) — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-14
---

# Ảnh tách lớp — ep28_pham_ngu_lao

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Tập này **không có tờ tư thế nhân vật**: nhân vật nằm sẵn trong 37 bức tranh, khi dựng máy tự tách mỗi bức thành 2–3 lớp theo độ sâu để có chuyển động (đã thử: `renders/thu_chuyen_dong_anh_mau.mp4`).
>
> **Chỉ có một tờ:** năm tấm phù đập xuống bàn ở cảnh S005.
>
> **Phỏng đoán, cần biết:** sử chỉ chép **tên** năm loại phù và năm được ban [F6][F7], không tả hình dáng. Hình dưới đây vẽ theo nghĩa của tên (mây, rùa, hổ, cá bay). Không ghi chữ lên phù.

## C1 — Năm tấm phù · `assets/cast/_goc/C1.png` · `--parts 5` · tham chiếu: `assets/broll/_mau/M1_tuong.png` (chất liệu, ánh sáng)

| # | File | Năm | Dùng ở |
|---|---|---|---|
| 1 | `phu_vang.png` — phù vàng trơn, viền chạm | 1294 | S005 |
| 2 | `phu_may.png` — phù mây | 1297 | S005 |
| 3 | `phu_rua.png` — phù hình rùa | 1301 | S005 |
| 4 | `phu_ho.png` — phù hình hổ | 1302 | S005 |
| 5 | `phu_ca_bay.png` — phù hình cá bay | 1318 | S005 |

```
Create one image: five separate medieval Vietnamese royal command tallies (small precious metal tokens given by a king to a general), lined up in ONE horizontal row from left to right, wide empty gaps between them, none touching, all the same height, each seen straight from above.
1. A plain GOLD tally: an upright rounded rectangle of solid gold with a finely chased border and a smooth empty centre.
2. A CLOUD tally: gilded bronze, upright, its outline and relief formed by curling auspicious clouds.
3. A TORTOISE tally: dark gilded bronze in the shape of a tortoise seen from above, patterned shell, head at the top.
4. A TIGER tally: gilded bronze in the shape of a crouching tiger seen from the side, strong stylised relief stripes.
5. A FLYING FISH tally: gilded bronze in the shape of a leaping fish with wide wing-like fins.
Each has a small hole at the top with a short crimson silk cord. Antique worn metal, deep relief, warm lamp light from the upper left, crisp edges, rich painterly realism matching the attached reference painting's bronze armour.
Background: one perfectly flat solid pure magenta #FF00FF, no shadow on the background, no gradient, no table, no magenta or pink on the objects.
Absolutely no text, letters, characters, numbers or seals anywhere on the objects. No hands, no people.
```

Tách: `uv run pipelines/cutout.py assets/cast/_goc/C1.png --out assets/cast/_tach --split --parts 5`
