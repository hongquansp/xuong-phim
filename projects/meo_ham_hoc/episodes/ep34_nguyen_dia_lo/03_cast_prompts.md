---
ep_id: ep34_nguyen_dia_lo
file: 03_cast_prompts
gate: G3
note: "Nhân vật và thứ tự vẽ — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-16
---

# Nhân vật và thứ tự vẽ — ep34_nguyen_dia_lo

Tập này vẽ tranh sử thi liền nhân vật (như ep28, ep31 — ngoại lệ của `rules.md` mục 1 đã duyệt ở G0), **không có tờ tư thế tách nền**. Giữ một nhân vật giống nhau giữa các tranh bằng ảnh tham chiếu gửi kèm (`-i`).

| Nhân vật | Mô tả | Tranh gốc để vẽ các tranh sau |
|---|---|---|
| Nguyễn Địa Lô | Gia nô khoảng ba mươi lăm tuổi, gầy rắn, da nâu sạm, râu ngắn tỉa gọn, **khăn nâu quấn đầu**, áo vải nâu dài tới gối, thắt lưng sẫm, **cung gỗ mộc lớn**, ống tên tre sau lưng; luôn điềm tĩnh. Không theo vai diễn cải lương hay phim nào | P17 |
| Trần Kiện | Ông hoàng nhà Trần khoảng hai mươi lăm tuổi, **áo gấm đỏ thẫm** hoa văn mây vàng (không chữ), búi tóc cài trâm vàng, **cung chạm vàng**, **ngựa trắng** đệm yên đỏ; vẻ căng thẳng, xấu hổ — không vẽ xấu xí, không làm trò cười | P02 |
| Kỵ binh Nguyên | Mũ lông, giáp vảy **xám thép**, cờ xám trơn — đối thủ đáng gờm, không biếm họa | `ep31 P37` |
| Người Lạng Giang | Áo nâu, chàm, khăn hoặc nón tre, nỏ, giáo, đuốc; ánh lửa vàng đồng | P10 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 4 tranh gốc: **P02** (mặt Trần Kiện), **P17** (mặt Nguyễn Địa Lô), **P01** (khung 0, kèm P02 + P17), **M01** (bản đồ). Soi mặt, trang phục, màu áo, và xem khung 0 tắt tiếng có hiểu ngay không; bản đồ có đúng thung lũng hẹp ở giữa, dãy núi biên giới ngang phía trên, không chữ, không mũi tên. Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ 27 tranh còn lại, kèm tranh gốc đã đạt (cột tham chiếu trong `03_bang_hinh_tieng_viet.md`).
3. Đo tọa độ trên bản đồ thật rồi khớp đường đi, chấm, vạch biên giới, vòng vây; đo trang sách (P27) và trang sổ (P29) rồi đặt chữ dựng bằng mã.
4. Chuyển động: `pipelines/depth_motion.py` (chạy trên máy, không tốn hạn mức).

- K1 = `ep28_pham_ngu_lao/assets/broll/P16_dem_danh_nguyen.png` · K2 = `ep31_yet_kieu_xich_bich/assets/broll/P37_ky_binh_toi_ben.png` · K3 = `ep28_pham_ngu_lao/assets/broll/P37_hai_tuong_dinh_nui.png` (chỉ lấy phong cách vẽ, không lấy mặt người).
- Dễ vẽ sai: AI tự vẽ chữ Hán lên trang sách/sổ (P26, P27, P29 phải để trống), mũi tên cắm vào người (cấm — B09 chỉ thấy mũi tên bay và yên ngựa trống), ông hoàng mặc màu khác đỏ, Nguyễn Địa Lô thiếu khăn nâu hoặc cầm cung chạm vàng (cung của ông là gỗ mộc).
