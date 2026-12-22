---
ep_id: ep37_b52_12_ngay_dem
file: 03_cast_prompts
gate: G3
note: "Nhân vật và thứ tự vẽ — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-17
---

# Nhân vật và thứ tự vẽ — ep37_b52_12_ngay_dem

Tập này vẽ tranh sử thi liền nhân vật (ngoại lệ của `rules.md` mục 1 đã duyệt ở G0), **không có tờ tư thế tách nền**. Không có nhân vật chính có thật được vẽ mặt.

| Nhân vật / vật | Mô tả | Tranh gốc |
|---|---|---|
| Chiếc B-52 | Máy bay ném bom phản lực dáng B-52D: thân dài mảnh, cánh cao xuôi, **8 động cơ trong 4 cụm đôi**, đuôi đứng rất cao, **bụng và hông đen bóng**, lưng rằn ri; **không phù hiệu, không số** | P03 → P04, P08, P09 |
| Cô dân quân | **Vẽ theo khuôn chung, không giống mặt bà Đoàn Thị Hiền** (luật kênh mục 1: người thật thời hiện đại không dựng hình giống mặt): cô gái khoảng 19, tóc tết, áo nâu nhạt, quần sẫm, mũ rơm phủ lá ngụy trang, súng khoác vai | P11 → P12, P13 |
| Bộ đội tên lửa | Quân phục xanh, mũ cối, chỉ thấy nhỏ, sau lưng hoặc nghiêng, mặt khuất bóng | P05, P06, P07 |
| Cái hồ | Cùng góc máy với ảnh thật P01; năm 1972 quanh hồ là mái ngói, mái lá thấp | P01 (ảnh) → P02 → P10, P12 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 3 tranh gốc: **P02** (hồ đêm 1972, kèm ảnh thật P01 để giữ góc), **P03** (chiếc B-52 — soi kỹ 8 động cơ 4 cụm, bụng đen, không phù hiệu), **P11** (cô dân quân). Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ 15 tranh còn lại, kèm tranh gốc đã đạt (cột tham chiếu trong `03_bang_hinh_tieng_viet.md`).
3. Chuyển động: `pipelines/depth_motion.py` (chạy trên máy, không tốn hạn mức) — cả ba khung ảnh thật cũng có chiều sâu nhẹ.

- K1 = `ep31_yet_kieu_xich_bich/assets/broll/P20_dong_loat_boc_lua.png` (chỉ lấy phong cách tranh sử thi đêm có lửa).
- Dễ vẽ sai: máy bay cánh quạt hay máy bay chở khách thay cho B-52 (phải 8 động cơ phản lực, 4 cụm đôi); vẽ sao, cờ, chữ trên máy bay; vẽ cả chiếc máy bay nguyên vẹn nằm trong hồ ở cảnh hôm nay (thật ra chỉ còn khúc thân và cặp bánh — tranh P20, P21 phải giống ảnh thật P18); nhà cao tầng hiện đại trong cảnh 1972; người bị thương, phi công nhảy dù.
