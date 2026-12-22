---
file: rules
project_id: professor_oops
updated: 2026-12-06
---

# Luật riêng — Professor Oops

> Luật của **dự án này**, đọc sau `STUDIO_RULES.md` (luật lõi) và luật của kiểu phim (`formats/<id>/rules.md`). Luật ở đây **chỉ thêm hoặc siết**, không nới luật chung (vd không tắt được chốt duyệt hay luật chống chép lời video mẫu).
> Chỉ ghi những gì chủ kênh đã quyết hoặc đã thành nếp qua vài tập. Muốn đổi → đề xuất trong *Nhật ký* `STATUS.md` của dự án để chủ kênh duyệt.
> Hồ sơ kênh (giọng đọc, phong cách, DNA mặc định, kết nối YouTube): `project.json`.

<!--
HƯỚNG DẪN: mỗi mục dưới là một nhóm luật thường gặp. Mục nào chưa có luật thì để nguyên dòng "(chưa có)" — agent hiểu là theo luật chung.
GỢI Ý: viết luật thành câu làm được và kiểm được ("Shorts 63–65 giây", "ta màu đỏ, địch màu xanh"), kèm ngày và lý do chủ kênh quyết.
VÍ DỤ (một kênh lịch sử): "Tập kể trận đánh có 1–3 cảnh bản đồ tiến quân động, ta đỏ địch xanh, ghi nhãn 'Sơ đồ minh họa, không theo tỉ lệ'".
Xóa khối chú thích này khi đã điền xong.
-->

## 1. Hình ảnh & nhân vật

> **Đổi phong cách từ ep03** (chủ kênh 2026-12-06: *"Video làm kiểu này hơi chán. Bây giờ làm đúng theo phong cách kênh mẫu tôi gửi, từ góc máy, cách tạo hình ảnh, nhân vật.... Không giữ nhân vật như hiện tại nữa, cũng bỏ qua vấn đề xuyên không hay 3 nhân vật."*). ep01, ep02 làm theo luật cũ (bộ ba thầy Oops – Mia – Leo, đầu khối đồ chơi, xuyên không) và giữ nguyên; kinh thánh cũ `characters/char_oops_trio_2d.md` chỉ còn để tra cứu.

- **Nhân vật 2D trong cảnh 3D — theo phong cách kênh mẫu**: nhân vật **2D phẳng nét đậm, rất đơn giản**, nhận ra bằng **trang phục + đạo cụ**; vẽ trên nền magenta rồi tách lớp để cử động trong Remotion; đặt vào **bối cảnh 3D cách điệu rực màu kiểu game, vẽ riêng, không có nhân vật**. Mọi prompt ảnh dùng nguyên văn các khối trong `characters/char_2d_trong_3d.md`.
- **Nhân vật chỉ thuộc từng tập**: không còn dàn nhân vật cố định, không xuyên không. Mỗi tập tự chọn nhân vật theo câu chuyện (thường 1 nhân vật chính + 1 kẻ chế giễu + vài người phụ).
- **Không chép nhận diện của kênh mẫu** (luật lõi mục 2): không vẽ kiểu đầu **trắng tinh, tròn, không mũi + thân viên nang** của kênh mẫu. Nhân vật của kênh mỗi người một màu da riêng, có nét mũi, bàn tay bao tay có ngón cái, thân là hình bộ quần áo (kinh thánh mục 2).
- **Mỗi cảnh một góc máy**: góc thấp phối cảnh sâu, cận cảnh xóa phông, toàn cảnh choáng ngợp, góc cao, cận vật thể, nhìn qua vai… Không đặt nhân vật đứng hàng ngang kiểu sân khấu trên cùng một nền suốt nhiều cảnh. Máy quay luôn chuyển động (đẩy máy, lia, các lớp trượt lệch nhau); lia nhanh để nối hai ý.
- Phần giải thích cơ chế khoa học/phát minh **bằng hình** (cắt lớp, phóng to vật thể, đổi màu theo đại lượng), không để nhân vật đứng nói suông. Hướng dẫn: `research/2026-12-06_ricksclips3000_phan-tich-hinh.md` mục 4–6, 10 (tham khảo, không bắt buộc từng con số).
- **Chữ trên màn hình theo kênh mẫu** (thay luật "kiểu chữ Shorts" karaoke / sticker FIX / alert áp cho ep03 cũ): phụ đề **1–3 từ mỗi nhịp**, chữ trắng viền đen dày, đặt ở khoảng **70% chiều cao khung**, không tô màu từ khóa, không nhãn tên người nói. Chữ khác (mốc ngày, nơi chốn, số liệu) ngắn, ít, hộp chữ thường.

## 2. Thời lượng & nhịp

<!-- GỢI Ý: khoảng thời lượng hẹp hơn kiểu phim cho phép, nhịp cắt cảnh. VÍ DỤ: "Shorts đặt target_duration_sec 63–65 giây để bản đăng lại TikTok qua mốc 1 phút". -->

- **Short 45–65 giây** — `target_duration_sec` trong brief nằm trong khoảng này (chủ kênh đồng ý đề xuất T-032, 2026-12-06).
- **Tốc độ đọc mục tiêu ~4,5 âm tiết/giây** (`project.json → voice.speech_rate_sps`; chủ kênh đồng ý đề xuất T-032, 2026-12-06): đạt bằng lời viết gọn và giọng đọc nhanh tự nhiên — **không tăng tốc giọng** để chữa câu dài (luật kiểu phim Short mục 1.2). Đo lại sau lần lồng tiếng đầu.
  - *(Số đo, không đổi luật — Claude ghi 2026-12-06, T-035)*: thử 4 câu thoại ngắn bằng giọng thật của kênh: thầy ~4,6 âm tiết/giây, cả 4 câu tính chỗ ngắt ~3,6. `speech_rate_sps` để **3,6** cho ước lượng thời lượng khỏi vượt 65 giây; mục tiêu 4,5 ở trên chờ chủ kênh xem lại sau tập thử.
  - *(Số đo, không đổi luật — Claude ghi 2026-12-06, ep03 làm lại)*: giọng kể duy nhất Liam (eleven_v4), câu nghe thử 38 âm tiết / 3 câu, cắt lặng đầu-cuối 10,08 s → ~4,07 theo công thức ước lượng; `speech_rate_sps` để **4,0**. Đo lại sau lần lồng tiếng đầu.

## 3. Giọng đọc & âm thanh

- **Một người kể chuyện duy nhất** (theo kênh mẫu — chủ kênh 2026-12-06: *"Video làm kiểu này hơi chán. Bây giờ làm đúng theo phong cách kênh mẫu tôi gửi, từ góc máy, cách tạo hình ảnh, nhân vật.... Không giữ nhân vật như hiện tại nữa, cũng bỏ qua vấn đề xuyên không hay 3 nhân vật."*): ngôi thứ ba, giọng nam Mỹ trẻ, nhanh, nhiều năng lượng; người kể đọc luôn các câu thoại ngắn của nhân vật (trong ngoặc kép). Kịch bản **không có cột Vai**; giọng ở `project.json → voice` (`/new-ep` chép vào brief). Thay luật cũ "thoại nhiều vai, thầy vừa kể vừa diễn".
- Nhạc nền không lời chạy liền dưới giọng; SFX dày, bám từng cú cắt và biểu cảm (DNA `audio`).

## 4. Nội dung riêng của kênh

- **Khung kể 5 đoạn của kênh mẫu** (DNA `dna_kechuyen_nghichly_nhanvat_short`, thay khung 8 nhịp của thầy Oops — chủ kênh 2026-12-06: *"Video làm kiểu này hơi chán. Bây giờ làm đúng theo phong cách kênh mẫu tôi gửi, từ góc máy, cách tạo hình ảnh, nhân vật.... Không giữ nhân vật như hiện tại nữa, cũng bỏ qua vấn đề xuyên không hay 3 nhân vật."*). Mỗi Short đi đủ 5 đoạn theo thứ tự:
  1. **Hành động trông như sai/vô ích + một con số cụ thể** (câu đầu, ≤ 3 giây) rồi **đặt cược** (0–17%). Không chào hỏi.
  2. **Kẻ chế giễu**: một câu mỉa ≤ 10 từ; nhân vật chính bình thản (17–34%).
  3. **Cách "chuẩn" thắng trước mắt** mọi người (34–54%).
  4. **Biến số tự nhiên, leo thang ba mốc thời gian** (54–74%).
  5. **Cú lật + giải thích bằng hình + sự thật** (truy về hồ sơ G1, nói rõ phần nào hư cấu) + **khung phản ứng ≤ 1,5 giây rồi cắt**, không CTA (74–100%).
- **Không chép kênh mẫu:** không kể lại câu chuyện cụ thể của `@RicksClips3000`, không dùng câu nối đặc trưng của họ làm câu cửa miệng. Kịch bản kiểm thêm `node _workflows/bin/studio.mjs overlap <kịch bản> .studio/tmp/mau_ricksclips/all_transcripts.txt --lang en` (≥ 8 âm tiết trùng → viết lại).

## 5. Ngôn ngữ & bản duyệt

- **Duyệt bằng tiếng Việt** (chủ kênh chọn khi tạo dự án, 2026-12-06): video làm bằng tiếng Anh (`project.json → channel.language: en`). Mọi file chủ kênh cần duyệt — brief, kịch bản, gói đăng — có **bản dịch tiếng Việt đặt cạnh từng câu tiếng Anh**, để chủ kênh hiểu hết trước khi duyệt.
