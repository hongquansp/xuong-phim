# Nhân vật và thứ tự vẽ — ep31_yet_kieu_xich_bich

Tập này vẽ tranh liền nhân vật (như ep28), **không có tờ tư thế tách nền**. Giữ một nhân vật giống nhau giữa các tranh bằng ảnh tham chiếu gửi kèm.

| Nhân vật | Mô tả | Tranh gốc để vẽ các tranh sau |
|---|---|---|
| Yết Kiêu | Dân chài khoảng ba mươi tuổi, rắn rỏi, da nâu, tóc búi buộc vải nâu, quần vải nâu quấn tới gối, cuộn dây gai đeo chéo, dùi sắt ở thắt lưng; luôn điềm tĩnh | P07 |
| Tào Tháo | Khoảng năm mươi ba tuổi, mắt dài hẹp, râu dài, áo bào đỏ thẫm, giáp đen (theo lời tả trong truyện); không vẽ xấu | P01 |
| Trần Hưng Đạo | Cùng một người với ep28: áo chàm đen viền đồng | `ep28 P37` |
| Khổng Minh | Áo đạo sĩ, tóc xõa, chân đất, tay không, **không quạt** (hồi 49) | P18 |
| Hoàng Cái | Lão tướng râu muối tiêu, giáp sắt, áo xanh thẫm, đao lớn | P19 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 4 tranh gốc: P01, P07, P17, P04. Soi mặt, trang phục, số thuyền, và xem tranh P17 có hiểu ngay mẹo sợi dây không. Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ 36 tranh còn lại, kèm tranh gốc đã đạt.
3. Chuyển động: `pipelines/depth_motion.py` (chạy trên máy, không tốn hạn mức).

- K1 = `ep28_pham_ngu_lao/assets/broll/P16_dem_danh_nguyen.png` · K2 = `ep28_pham_ngu_lao/assets/broll/P37_hai_tuong_dinh_nui.png` (chỉ lấy phong cách vẽ; riêng Trần Hưng Đạo lấy cả khuôn mặt).
- Dễ vẽ sai: đếm đúng hai mươi thuyền (P04), sợi dây chụm về một tay (P17), Khổng Minh bị thêm quạt (P18).
