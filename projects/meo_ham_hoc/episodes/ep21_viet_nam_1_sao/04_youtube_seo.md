---
ep_id: ep21_viet_nam_1_sao
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-11
gate_notes: "Chủ kênh gõ /approve ep21_viet_nam_1_sao G5 tiêu đề 1, ảnh bìa 1 (2026-12-11)."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-11
---

# Gói xuất bản YouTube — ep21_viet_nam_1_sao

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 53,1 s (storyboard G3 đã duyệt, timing measured) — **không có chapters**. Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`. Theo bảng "Nói / Không nói" (hồ sơ B8): không viết tên viên tướng giặc, "cọc bịt sắt", "đúng chỗ cũ", số quân, số người chết; bài đánh giá luôn ghi là **hư cấu**.

## 1. Định vị
- **Từ khóa chính:** trận Bạch Đằng
- **Từ khóa phụ:** sông Bạch Đằng · Ngô Quyền · trận Bạch Đằng 938 · cọc Bạch Đằng · quân Nam Hán · Trần Hưng Đạo 1288
- **Ý định tìm kiếm của người xem:** học sinh 13–24 tuổi đã nghe tên trận, muốn hiểu nhanh kế cọc; phần lớn gặp video khi lướt Shorts nên tiêu đề và hình phải buồn cười ngay khi chưa tìm gì cả.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): biết vì sao kẻ đi xâm lược lại chấm sông Bạch Đằng một sao. Trùng câu mở 0–3 s: *"Sông Bạch Đằng. Một sao. Đừng ai đến!"*
- **Cảm xúc kích hoạt chính:** buồn cười và tò mò, rồi hả hê, tự hào.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Giặc chấm sông Bạch Đằng 1 sao: "Đừng ai đến!"
```
- Số ký tự: 46 · Từ khóa ở nửa đầu: có ("sông Bạch Đằng", biến thể của từ khóa chính) · Rủi ro: thấp — bài đánh giá là hư cấu, video có nhãn "Đánh giá hư cấu · sự kiện có thật" và mô tả nói rõ.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Trận Bạch Đằng 938: hiểu kế cọc Ngô Quyền trong 53 giây
```
- Số ký tự: 55 · Từ khóa ở nửa đầu: có · Rủi ro: thấp về dữ kiện; hợp người đang tìm để học bài, nhưng nghe như bài giảng nên kém buồn cười so với phim.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Trận Bạch Đằng, nhưng do kẻ thua kể lại
```
- Số ký tự: 39 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — đúng cách kể của phim (người dẫn vẫn giải thích phần kẻ thua không biết); chưa nhắc chuyện một sao.

**Đề xuất:** phương án 1 — trùng đúng câu mở của phim, đọc lên đã thấy buồn cười, và để lại câu hỏi "sao lại chấm 1 sao?" mà phim trả lời ở giây 26–37 (luật Short mục 1: tiêu đề, hình mở, hook cùng một lời hứa). · **Người xem thử:** ChatGPT (đóng vai học sinh 16 tuổi, không biết Claude đề xuất gì) cũng chọn cặp tiêu đề 1 + ảnh bìa 1; chấm tiêu đề 9 – 6 – 8 (phương án 1 – 2 – 3), ảnh bìa 9 – 6 – 8. Đây là máy chấm, không phải số liệu người xem thật. · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh*, thử tiêu đề 1 với tiêu đề 3, giữ nguyên ảnh bìa.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ và hàng sao do máy dựng. Nền ghép bằng máy từ hình đã có của tập, không vẽ thêm ảnh. Đã dựng: `renders/thumbs/thumb_1.jpg`, `thumb_2.jpg`, `thumb_3.jpg`.
> Dựng lại: `node scripts/render.mjs ep21_viet_nam_1_sao --thumbs --only N --bg assets/thumbnails/bg_N.png --shade 0.4` + ảnh 1: `--stars 1 --size 146` · ảnh 2: `--size 150` · ảnh 3: `--size 146`.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
QUÁ NHIỀU CỌC
```
- **Chủ thể & cảm xúc:** viên tướng rối ướt sũng, mặt hầm hầm, ngồi trên mảnh thuyền vỡ giữa mấy cây cọc. Hàng sao 1/5 và lời chê đọc như một bài đánh giá thật, buồn cười ngay.
- **Bố cục:** chữ 2 dòng ở ~11–31% chiều cao, hàng sao ngay dưới; khuôn mặt ở nửa dưới, giữa khung; màn hình điện thoại cũng hiện 1 sao như trong phim.
- **Màu & tương phản:** trời cam, giáp tím than, chùm lông đỏ; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    QUÁ NHIỀU     |
  |       CỌC        |
  |    ★ ☆ ☆ ☆ ☆     |
  |   [mặt hầm hầm]  |
  |   [tay gõ điện   |
  |     thoại]       |
  |  ^ [thuyền vỡ] ^ |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** dùng ảnh P01 của tập, hạ thấp và nối thêm trời → `assets/thumbnails/bg_1.png`.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
SẮP TOANG
```
- **Chủ thể & cảm xúc:** mặt cắt sông: viên tướng cười ha hả trên thuyền, ngay dưới đáy thuyền là cả rừng cọc. Người xem thấy bẫy trước nhân vật.
- **Bố cục:** chữ 2 dòng ở ~11–28%; thuyền ở giữa khung; rừng cọc phủ nửa dưới.
- **Màu & tương phản:** trời cam trên, nước xanh ngọc dưới, thuyền tím than; chữ vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |       SẮP        |
  |      TOANG       |
  |   [buồm, tướng   |
  |      cười]       |
  |~~~[ thuyền ]~~~~~|
  |  ^  ^  ^  ^  ^   |
  |  |  |  |  |  |   |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** dùng hình cảnh 6 của tập, bỏ phụ đề và nhãn → `assets/thumbnails/bg_2.png`.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
CỌC Ở ĐÂU RA?
```
- **Chủ thể & cảm xúc:** viên tướng ôm cột buồm, mắt tròn xoe nhìn thuyền mắc giữa bãi cọc. Lấy từ câu đùa của phim.
- **Bố cục:** chữ 2 dòng ở ~11–31%; thuyền và khuôn mặt ở nửa dưới; hàng cọc chắn trước mũi thuyền.
- **Màu & tương phản:** trời cam, buồm rách, cọc gỗ sáng trên nước xanh; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    CỌC Ở ĐÂU     |
  |       RA?        |
  |   [buồm rách]    |
  |    [mặt hoảng]   |
  |  [thuyền nghiêng]|
  |  ^ ^ ^ ^ ^ ^ ^   |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** dùng ảnh mắc cọc của tập, hạ thấp và nối thêm trời → `assets/thumbnails/bg_3.png`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Trận Bạch Đằng năm 938, kể bằng bài đánh giá 1 sao của kẻ thua trận.
Mấy chiếc thuyền con vừa gặp giặc đã bỏ chạy. Có thật là sợ không?

Năm 938, quân Nam Hán kéo chiến thuyền theo sông Bạch Đằng vào đánh nước ta. Ngô Quyền đã cho đóng ngầm cọc nhọn từ trước. Lúc nước triều lên, thuyền nhẹ của ta ra khiêu chiến rồi giả thua bỏ chạy để nhử giặc đuổi theo. Nước triều rút, cọc nhô lên, thuyền giặc mắc kẹt và quân ta quay lại đánh. Chiến thắng này chấm dứt hơn một nghìn năm Bắc thuộc.

Năm 1288, 350 năm sau, Trần Hưng Đạo lại cho đóng cọc trên sông Bạch Đằng và dùng đúng kế ấy với quân Nguyên.

ℹ️ Bài đánh giá và lời của các "vị khách" là hư cấu để kể chuyện. Trận đánh, kế cọc và kết quả là sự kiện có thật. Bản đồ trong video là sơ đồ minh họa, không theo tỉ lệ.

📚 Nguồn tham khảo
- [F1–F5, F7] Đại Việt sử ký toàn thư (bản dịch): năm Mậu Tuất 938 và năm Mậu Tý 1288.
- [F1, F5, F6] Wikipedia tiếng Việt: Trận Bạch Đằng (938).
- [F7] Wikipedia tiếng Việt: Trận Bạch Đằng (1288).

🎵 Nhạc & hình ảnh
- Hình ảnh lấy cảm hứng từ múa rối nước: tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu.
- Giọng đọc AI (Anh Duy và Long, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký kênh Mèo Ham Học để xem tiếp chuyện lịch sử Việt Nam!

#BachDang #NgoQuyen #LichSuVietNam #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
trận Bạch Đằng, tran bach dang, sông Bạch Đằng, song bach dang, trận Bạch Đằng 938, Ngô Quyền, ngo quyen, cọc Bạch Đằng, coc bach dang, bãi cọc Bạch Đằng, quân Nam Hán, Ngô Quyền đánh quân Nam Hán, Trần Hưng Đạo, trận Bạch Đằng 1288, kháng chiến chống quân Nguyên, múa rối nước, lịch sử Việt Nam, lich su viet nam, lịch sử hài hước, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Nếu là quân Nguyên năm 1288, bạn sẽ viết đánh giá gì cho sông Bạch Đằng? ⭐

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI (ElevenLabs, `voice: tts` trong brief) và toàn bộ hình là ảnh AI (`03_storyboard.json`) — `STUDIO_RULES.md` mục 7, `rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**, **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s; không máu, không xác, không nhắc người chết; không dùng giao diện hay logo của ứng dụng đánh giá nào.
- [x] Đã ghi nguồn mọi số liệu dùng trong kịch bản (`[F1]`–`[F7]`; `[F8]` tính từ F1 và F7) và giấy phép các asset AI.
