---
ep_id: ep35_da_tuong
file: 03_cast_prompts
gate: G3
note: "Nhân vật và thứ tự vẽ — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-16
---

# Nhân vật và thứ tự vẽ — ep35_da_tuong

Tập này vẽ tranh sử thi liền nhân vật (như ep28, ep31, ep34 — ngoại lệ của `rules.md` mục 1 đã duyệt ở G0), **không có tờ tư thế tách nền**. Giữ một nhân vật giống nhau giữa các tranh bằng ảnh tham chiếu gửi kèm (`-i`).

| Nhân vật | Mô tả | Tranh gốc để vẽ các tranh sau |
|---|---|---|
| Trần Hưng Đạo (trung niên) | **Cùng khuôn mặt ep28, ep31** (K1, K3): ngoài năm mươi, vai rộng, râu ngắn điểm bạc, búi tóc buộc vải sẫm, **áo chàm đen viền đồng** khoác ngoài giáp; luôn điềm tĩnh | `ep28 P37`, `ep31 P35` → P10, P14 |
| Trần Quốc Tuấn (lúc trẻ) | Cùng nét mặt nhưng khoảng hai mươi tuổi, chỉ có ria mờ, áo lụa chàm giản dị | P01 |
| Trần Hưng Đạo (lúc già) | Cùng nét mặt, khoảng bảy mươi, tóc râu bạc, gầy | P28 |
| Trần Liễu (người cha) | Ông hoàng chừng bốn mươi tuổi **bệnh nặng**: má hóp, mắt sốt, tóc rối, áo lót trắng ngà — không vẽ thành cụ già, không vẽ ác | P01 |
| Dã Tượng | **Mới**: gia nô chừng bốn mươi, **to lớn vạm vỡ**, mặt vuông tròn, **râu ngắn rậm**, **khăn nâu sẫm quấn đầu**, áo vải gai nâu dài tới gối; điềm tĩnh, trung thành. Khác Nguyễn Địa Lô (ep34: gầy, cầm cung) | P11 |
| Yết Kiêu | **Cùng khuôn mặt ep31** (K2): khoảng ba mươi, rắn rỏi, không râu, tóc búi buộc vải nâu; ở tập này mặc áo vải gai nâu của gia binh | `ep31 P07` → P11 |
| Người con cả | Vương tử chừng ba mươi lăm, **áo gấm xanh xám**, trâm bạc; chỉ thấy nghiêng/sau lưng, mặt chìm trong bóng (sử chép là Hưng Vũ vương, lời đọc chỉ nói "một người con") | P19 |
| Quốc Tảng | Vương tử chừng ba mươi, điển trai, tự tin, ria mỏng, **trâm vàng**, **áo gấm xanh lục** hoa văn mây vàng (không chữ); không vẽ xấu, không biếm họa | P22 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 5 tranh gốc: **P01** (khung 0: người cha + Quốc Tuấn trẻ + bóng ngai), **P11** (mặt Dã Tượng, Yết Kiêu), **P10** (gương A, kèm K3 + P11), **P22** (mặt Quốc Tảng), **P28** (Trần Hưng Đạo già). Soi mặt, trang phục, màu áo; xem khung 0 tắt tiếng có hiểu ngay không (bóng ngai phải rõ). Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ **P19** (gương B) kèm P10 để giữ đúng bố cục; rồi 22 tranh còn lại, kèm tranh gốc đã đạt (cột tham chiếu trong `03_bang_hinh_tieng_viet.md`).
3. Ghép **P30** bằng máy: nửa trái P18 | nửa phải P27.
4. Chuyển động: `pipelines/depth_motion.py` (chạy trên máy, không tốn hạn mức).

- K1 = `ep28_pham_ngu_lao/assets/broll/P37_hai_tuong_dinh_nui.png` · K2 = `ep31_yet_kieu_xich_bich/assets/broll/P07_yet_kieu.png` · K3 = `ep31_yet_kieu_xich_bich/assets/broll/P35_hung_dao_len_thuyen.png` · K4 = `ep34_nguyen_dia_lo/assets/broll/P26_ban_sach_den_dau.png` (chỉ lấy ánh đèn dầu trong nhà).
- Dễ vẽ sai: AI vẽ một chiếc ngai thật trong phòng (chỉ được có **bóng** ngai trên vách); vẽ chữ Hán lên vách/bình phong; lưỡi gươm chạm người hoặc giơ cao chực chém (P27: gươm hạ thấp, giữa hai người còn khoảng cách); nước mắt chảy ròng, mặt mếu (P17: một giọt); Dã Tượng giống Nguyễn Địa Lô (phải to lớn, râu rậm, không cung); đầu bịt sắt vẽ thành mũi giáo (chỉ là chóp sắt nhỏ ở đầu gậy chống); hai lần "gương" lệch bố cục (P19, P21 phải gửi kèm P10).
