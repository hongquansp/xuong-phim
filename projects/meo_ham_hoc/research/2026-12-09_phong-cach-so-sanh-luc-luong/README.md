# Khảo sát phong cách hình — video so sánh lực lượng (T-048)

> Chủ kênh yêu cầu (2026-12-09): *"làm 1 video kiểu so sánh… so sánh lực lượng của quân Nguyên Mông với quân đội nhà Trần trong từng cuộc kháng chiến… sẽ không chọn chủ đề hình ảnh chibi hài hước hay người que nữa, mà những hình ảnh đưa lên cần phải là những hình ảnh hoàn chỉnh, chi tiết… gen ra 5 bộ ảnh (mỗi bộ sẽ có 5 ảnh gồm tướng, bộ binh, kỵ binh, thuyền chiến, bản đồ) để tôi duyệt trước"*.
> Claude vẽ 25 ảnh bằng Codex (ChatGPT Plus) ngày 2026-12-09, không lượt nào phải vẽ lại. Ảnh gốc: `assets/<bộ>/`, tờ xem nhanh: `to_xem/`.

## Cách dựng bộ ảnh

- **Ảnh 1–4 chia đôi khung:** trái = quân Nguyên Mông, phải = quân Đại Việt thời Trần, hai bên quay vào giữa, **chừa khoảng trống ở giữa** — đúng chỗ đặt thanh số liệu so sánh (số quân, số thuyền…) khi dựng.
- **Ảnh 5 (bản đồ) không có chữ, không mũi tên:** địa danh, mũi tên hành quân do khuôn dựng `battle_map` vẽ (chữ tiếng Việt đúng dấu, động theo lời đọc) như các tập trước.
- Mỗi bộ: ảnh tướng vẽ trước, 4 ảnh sau dùng ảnh tướng làm tham chiếu → cả bộ cùng một nét vẽ, bảng màu.
- Không chữ, không máu, không cờ/phù hiệu; tướng là hình dung chung, không phải chân dung một người cụ thể.
- Khổ ảnh Codex trả về: 1672×941 (gần 16:9) — khi dùng thật phóng lên 1920×1080.

## Năm phương án

| Bộ | Phong cách | Tờ xem | Hợp với video so sánh vì | Điểm cần cân nhắc |
|---|---|---|---|---|
| **A** | Điện ảnh hiện thực (như phim sử thi) | `to_xem/bo_A_dien_anh_hien_thuc.jpg` | Gây ấn tượng mạnh nhất, hợp ảnh bìa và 15 giây đầu | Nền nhiều chi tiết → chữ, thanh số liệu phải có nền tối; người trông như thật → bắt buộc khai báo nội dung tổng hợp; khó giữ nhất quán khi cần nhiều cảnh |
| **B** | Tranh sơn dầu cổ điển | `to_xem/bo_B_tranh_son_dau.jpg` | Sang, "bảo tàng", hợp giọng kể nghiêm của chuyện chiến tranh | Màu vàng nâu ấm khá giống nhau giữa hai phe → phải dựa vào màu áo (xanh lam / đỏ) để phân biệt |
| **C** | Minh họa quân phục kiểu sách bách khoa | `to_xem/bo_C_minh_hoa_bach_khoa.jpg` | **Rõ nhất để so sánh:** nền giấy trơn, thấy trọn người, giáp, vũ khí; đặt số liệu, nhãn lên rất dễ; dễ giữ nhất quán qua nhiều ảnh | Ít "điện ảnh", cảnh trận đánh kém kịch tính hơn A, B |
| **D** | Tranh lụa cổ Á Đông | `to_xem/bo_D_tranh_lua_co.jpg` | Mang hồn cổ, gần thời đại câu chuyện; bản đồ lụa rất đẹp | Nền vàng lụa đồng màu → độ tương phản thấp trên điện thoại; dễ bị coi là phong cách Trung Hoa |
| **E** | Sa bàn mô hình thu nhỏ | `to_xem/bo_E_sa_ban_mo_hinh.jpg` | Lạ mắt, hợp "đếm quân" (xếp hàng tượng nhỏ), bản đồ sa bàn hợp mũi tên hành quân | Cảnh cận mặt tướng kém biểu cảm; cảm giác "đồ chơi" có thể làm nhẹ đi sự nghiêm của chiến tranh |

## Đề xuất của Claude

- **Chọn C làm phong cách chính** cho video so sánh: số liệu là trọng tâm, và C cho người xem nhìn rõ từng loại quân, giáp, vũ khí, thuyền trên nền trơn để đặt thanh so sánh mà không rối. Giữ nhất quán dễ nhất khi một video cần 30–60 ảnh.
- **Có thể mượn A cho ảnh bìa** và vài cảnh mở đầu cần kịch tính (nếu chủ kênh muốn), vì A bắt mắt nhất ở kích thước nhỏ.
- Nếu chủ kênh thích một phong cách "có không khí" hơn mà vẫn đọc rõ: B là phương án thứ hai.

## Lưu ý sử liệu (kiểm ở bước nghiên cứu G1 trước khi vẽ thật)

- Trang phục quân Trần trong ảnh (nón lá, giáp đan mây, chân trần, búi tó) là **hình dung phổ biến**, chưa đối chiếu sử liệu. Chi tiết như chữ "Sát Thát" thích trên tay (1285) cố ý không vẽ vì là chữ.
- Voi chiến trong ảnh kỵ binh của nhà Trần cần nguồn xác nhận trước khi đưa vào phim.
- Thuyền Nguyên vẽ theo kiểu thuyền buồm lớn nhà Nguyên/Tống; thuyền Đại Việt theo kiểu thuyền chiến nhiều mái chèo — cần kiểm lại theo nguồn khi làm thật.

## Bước tiếp theo (chủ kênh quyết)

1. Chọn một bộ (hoặc ghép: vd C cho phim + A cho ảnh bìa), hay yêu cầu chỉnh (vd "C nhưng nền tối hơn").
2. Phong cách này khác luật hiện hành của Mèo Ham Học (`rules.md` mục 1–2: chibi 2D trong cảnh 3D từ ep13). Claude sẽ đề xuất ghi thêm luật cho loại video so sánh (hoặc một kiểu phim mới `so_sanh_luc_luong` ở `formats/`), chủ kênh duyệt.
3. Tạo tập đầu (vd *So sánh lực lượng: kháng chiến chống Mông Cổ lần 1, 1258*) → nghiên cứu số liệu từng loại quân (G1) — nhiều con số thời này chỉ là ước tính, sẽ ghi rõ nguồn và mức tin cậy.
