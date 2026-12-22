---
ep_id: ep41_phan_tram_dao_nguoc
file: 04_youtube_seo
gate: G5
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"Duyệt G5, tiêu đề 1 ảnh bìa 1\" — trả lời câu hỏi \"Anh/chị có duyệt G5 gói đăng ep41, và chọn tiêu đề số mấy, ảnh bìa số mấy (tôi đề xuất tiêu đề 1 và ảnh bìa 1)?\""
produced_by: Claude (skill 06, vai trò seo → claude_code; không dùng Gemini theo yêu cầu 2026-12-11)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-17
---

# Gói xuất bản YouTube — ep41_phan_tram_dao_nguoc

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> File tải lên: `renders/ep41_phan_tram_dao_nguoc_v3_master.mp4` (1080×1920, 24,2 s, −14,2 LUFS). Shorts: không có chapters.

## 1. Định vị
- **Từ khóa chính:** mẹo tính phần trăm nhanh (brief `main_keyword`)
- **Từ khóa phụ:** tính nhẩm phần trăm · cách tính phần trăm không cần máy tính · tính giảm giá nhanh · mẹo tính nhẩm (hồ sơ G1, B7)
- **Ý định tìm kiếm của người xem:** muốn nhẩm nhanh phép phần trăm (giảm giá, tiền lãi, bài tập) mà không bấm máy.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): phép phần trăm "khó" như 8% của 25 nhẩm ra ngay bằng cách đảo hai số.
- **Shorts — khớp phần mở:** khung 0 là cả phép tính 8% của 25 = ?, câu mở "Tám phần trăm của hai mươi lăm là bao nhiêu?". Tiêu đề 1 hỏi đúng câu đó.
- **Cảm xúc kích hoạt chính:** tò mò (tự nhẩm thử), muốn hơn người (đố bạn).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Mẹo tính phần trăm nhanh: 8% của 25 là bao nhiêu?
```
- Số ký tự: 49 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — trùng đúng câu đố ở khung 0, video trả lời ở giây 6–10.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Mẹo tính phần trăm nhanh: đảo hai số là ra
```
- Số ký tự: 42 · Từ khóa ở nửa đầu: có · Rủi ro: vừa — "là ra" có thể hiểu là phép nào cũng dễ; video nói rõ chỉ cần kết quả không đổi, chọn phía dễ tính [F6].

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Mẹo tính phần trăm nhanh: 8% của 25 bằng 25% của 8
```
- Số ký tự: 50 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — đúng với mọi số [F1]; lộ luôn mẹo trong tiêu đề nên ít tò mò hơn phương án 1.

**Đề xuất:** phương án **1** đi cặp ảnh bìa **1** — khớp câu mở và khung 0 (luật Short mục 1.1); ảnh bìa gợi cách giải ("ĐẢO SỐ LÀ RA") mà không lặp chữ tiêu đề. · **Kế hoạch thử A/B** (nếu kênh có *Thử nghiệm & so sánh*): tiêu đề 1 + ảnh bìa 1 so với tiêu đề 2 + ảnh bìa 2 (câu đố số học hay chuyện giảm giá kéo người bấm hơn).

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng, căn giữa phần trên. Nền ghép từ khung sạch của chính video (không phụ đề, không vẽ thêm, không tốn lượt): `assets/thumbnails/bg_phep_tinh.png`, `bg_giam_gia.png`, `bg_cong_thuc.png`. Dựng: `node scripts/render.mjs ep41_phan_tram_dao_nguoc --thumbs --only N --bg <nền>` → `renders/thumbs/thumb_N.jpg`.

### Thumbnail 1 (đi cặp với tiêu đề 1 — đề xuất chính)
```yt-thumb-text
ĐẢO SỐ
LÀ RA
```
- **Chủ thể & cảm xúc:** phép tính 8% của 25 = ? với dấu hỏi đỏ. Người xem tự nhẩm thử.
- **Bố cục:** chữ 2 dòng căn giữa phần trên; phép tính ở nửa dưới.
- **Màu & tương phản:** nền vở sáng, dải trên tối cho chữ trắng/vàng; thẻ số viền nâu, dấu hỏi đỏ.
- **Phác thảo:**
  ```
  +--------------+
  |   ĐẢO SỐ     |
  |   LÀ RA      |
  |              |
  | [8]% của[25] |
  |     = ?      |
  +--------------+
  ```
- **Nền:** `assets/thumbnails/bg_phep_tinh.png` (khung 60 của video, không cần prompt vẽ).

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
GIẢM 12%
LÀ BAO NHIÊU?
```
- **Chủ thể & cảm xúc:** thẻ giá 50.000đ, dấu −12%, dòng 50% của 12 nghìn và con dấu GIẢM 6.000đ. Dùng ngay khi đi mua sắm.
- **Bố cục:** chữ 2 dòng phần trên; thẻ giá ở nửa dưới.
- **Nền:** `assets/thumbnails/bg_giam_gia.png` (khung 480) [F2]. Dựng với `--size 100` (cỡ tự tính làm chữ rớt dòng).

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
PHẦN TRĂM
ĐẢO NGƯỢC
```
- **Chủ thể & cảm xúc:** công thức a% của b = b% của a và dòng 8% của 25 = 25% của 8 = 2. "À, ra thế."
- **Bố cục:** chữ 2 dòng phần trên; công thức ở nửa dưới.
- **Nền:** `assets/thumbnails/bg_cong_thuc.png` (khung 725) [F1]. Dựng với `--size 124`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Mẹo tính phần trăm nhanh: 8% của 25 khó nhẩm? Đảo hai số thành 25% của 8, tức một phần tư của 8: bằng 2.

Đi mua đồ cũng vậy: món 50 nghìn giảm 12% → đảo thành 50% của 12 nghìn → giảm 6 nghìn. Đảo được vì 8 × 25 cũng như 25 × 8, rồi cùng chia 100. Không phải phép nào đảo xong cũng dễ hơn: hãy chọn phía có 10%, 25%, 50%…

📚 Nguồn tham khảo
- Jeremy Kun, "Computing Percentages Easier" (2023) — x% của y = y% của x
- Định nghĩa phần trăm, Toán lớp 5 (25% = ¼, 50% = ½)

🎵 Nhạc & hình ảnh
- Hình dựng bằng máy. Giọng đọc AI (ElevenLabs). Nhạc nền, tiếng động tự tạo (ElevenLabs).

Thử đố bạn bè 8% của 25 xem ai nhẩm nhanh hơn nhé.

#meotoan #phantram #meohay #tinhnham
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
mẹo tính phần trăm nhanh, meo tinh phan tram nhanh, mẹo tính phần trăm, tính nhẩm phần trăm, cách tính phần trăm nhanh, cách tính phần trăm không cần máy tính, tính phần trăm, phần trăm đảo ngược, tính giảm giá nhanh, mẹo tính nhẩm, tính nhẩm nhanh, mẹo toán, toán lớp 5 phần trăm, 8% của 25, mẹo hay, mẹo học toán
```

## 6. Bình luận ghim (tùy chọn)

Gặp 8% của 25: bạn đảo số hay bấm máy tính cho chắc? 👇

*(Câu hỏi hai cách đều có lý — `rules.md` 7.5; đã định ở brief.)*

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — giọng đọc AI (ElevenLabs, brief `voice: tts`) — `STUDIO_RULES.md` mục 7. Không có ảnh AI.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**; ngôn ngữ **Tiếng Việt**.
- [x] **Video liên quan** (trường "Related video" của Shorts): ep33 (con số 142857) khi đã đăng — cùng dạng mẹo số học.
- [x] Tiêu đề & thumbnail đúng nội dung video — cùng lời hứa với câu mở; ví dụ giảm giá chỉ là phép tính, không nêu cửa hàng hay chương trình giảm giá thật.
- [x] Ghi nguồn mọi dữ kiện dùng trong kịch bản ([F1], [F2], [F6], [F7]).

## 8. Điều kiện đăng (`rules.md` mục 6.2)

1. Tải lên ở chế độ **Riêng tư**, chờ xử lý xong bản HD.
2. Không gắn ngày lễ; hợp mùa mua sắm cuối năm và Tết. Bật Công khai khi kênh **dưới khoảng 50 lượt/giờ trong ít nhất 3 giờ liền**.
3. Không đăng hai Short trong một ngày; **không đăng cùng ngày với ep40** (ep40 nên lên trong tháng 1/2027, trước ~25/1). Hàng chờ hiện có: ep37 (27/12), ep33, ep34, ep30, ep40.
4. Bật xong thì để yên, không đổi qua lại. Ghim bình luận ở mục 6 ngay sau khi bật.
