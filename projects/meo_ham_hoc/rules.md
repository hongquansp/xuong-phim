---
file: rules
project_id: meo_ham_hoc
updated: 2026-12-05
---

# Luật riêng — Mèo Ham Học

> Luật của **dự án này**, đọc sau `STUDIO_RULES.md` (luật lõi) và luật của kiểu phim. Luật ở đây **chỉ thêm hoặc siết**, không nới luật chung.
> Chỉ ghi những gì chủ kênh đã quyết hoặc đã thành nếp qua các tập ep02–ep09. Muốn đổi → đề xuất trong *Nhật ký* `STATUS.md` của dự án để chủ kênh duyệt.
> Hồ sơ kênh (giọng đọc, phong cách, DNA mặc định, kết nối YouTube): `project.json`.

## 1. Hình ảnh & nhân vật

- **Phong cách:** 2D phẳng lấy cảm hứng tranh Đông Hồ (chủ kênh chọn 2026-11-27, việc T-009). Mọi prompt ảnh dùng `STYLE_ANCHOR` + `NEGATIVE` trong kinh thánh nhân vật [`characters/char_lichsu_dong_ho_2d.md`](characters/char_lichsu_dong_ho_2d.md) — kinh thánh v2 đang **chờ chủ kênh duyệt** (việc T-010), các tập đã dùng theo ủy quyền.
- **Bảng vai từng tập:** trước khi vẽ B-roll, có bảng vai `characters/char_lichsu_dong_ho_2d/R3_cast_<ep>.jpg` (hoặc `.png`) cho các nhân vật của tập; ảnh B-roll luôn kèm R3 của tập + R1/R2 làm tham chiếu (cả khi vẽ dự phòng bằng Codex — `STUDIO_RULES.md` mục 3). Nhân vật có thật đã xuất hiện giữ **màu riêng cố định** giữa các tập (mục "Màu riêng" của kinh thánh).
- **Người thật thời cận – hiện đại** có ảnh chân dung (vd tướng lĩnh thế kỷ 20) → không dựng hình giống mặt; kể bằng bản đồ, đồ vật, nhân vật chung, tên chỉ ở lời đọc/chữ (siết thêm `STUDIO_RULES.md` mục 7).

## 2. Tập kể trận đánh — bản đồ kiểu sách giáo khoa

Chủ kênh yêu cầu 2026-12-01: tập nào kể trận đánh thì có **bản đồ tiến quân động** như sách giáo khoa lịch sử THCS — nền địa hình, mũi tên có hoạt ảnh, **ta màu đỏ, địch màu xanh**.

- Khuôn `battle_map` (skill 05); nền bản đồ vẽ bằng công cụ tạo ảnh, **không mũi tên, không chữ**, đặt các mốc địa danh ở vị trí % đã ghi; đo tọa độ trên ảnh rồi khớp mũi tên với từ trong lời đọc.
- Mọi bản đồ ghi nhãn "Sơ đồ minh họa, không theo tỉ lệ"; chỉ vẽ đường tiến quân có trong hồ sơ nghiên cứu.
- Lên 1–3 cảnh bản đồ cho mỗi trận ngay khi dựng storyboard.

## 3. Thời lượng Shorts

- Shorts của kênh đặt `target_duration_sec` **63–65 giây** (từ ep05): hơi trên 1 phút để bản đăng lại TikTok được tính thưởng video > 1 phút. Không kéo dài bằng câu độn — chỉ giữ nội dung đã đối chiếu.

## 4. Giọng đọc

- Giọng chung của kênh: ElevenLabs **Tony Hoang**, model `eleven_v4` (chủ kênh chọn, việc T-007) — chi tiết trong `project.json → voice`. Brief chỉ ghi đè khi chủ kênh yêu cầu. Giọng AI → bật khai báo nội dung tổng hợp khi upload.
