---
ep_id: ep24_xe_tang_bon_nuoc
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-12
gate_notes: "Chủ kênh gõ /approve ep24_xe_tang_bon_nuoc G5 tiêu đề 1, ảnh bìa 1 (2026-12-12)."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-12
---

# Gói xuất bản YouTube — ep24_xe_tang_bon_nuoc

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 63,9 s (storyboard G3 và bản nháp G4 đã duyệt, timing measured) — **không có chapters**. Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`. Không viết: ai là người đầu tiên nghĩ ra chữ *tank*, số xe thật sự vào trận, chuyện xe đóng trong thùng gỗ, "xe tăng thay đổi cuộc chiến", "quỷ đến".

## 1. Định vị
- **Từ khóa chính:** xe tăng đầu tiên
- **Từ khóa phụ:** vì sao gọi là xe tăng · nguồn gốc xe tăng · tank nghĩa là gì · xe tăng Thế chiến 1 · Thế chiến thứ nhất · Mark I
- **Ý định tìm kiếm của người xem:** phần lớn gặp phim khi lướt Shorts, một phần nhỏ tìm "tại sao gọi là xe tăng". Vì vậy tiêu đề bám vào chữ "xe tăng" ai cũng nói từ nhỏ, rồi lật bằng "bồn nước". Chưa có số liệu tìm kiếm.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): xe tăng mang tên một cái bồn nước, vì người ta từng giấu nó bằng đúng lời nói dối ấy. Trùng câu mở 0–3 s: *"Xe tăng. Tên gốc nghĩa là: bồn nước. Đó là một cú lừa."*
- **Cảm xúc kích hoạt chính:** "ủa, thật hả?" rồi buồn cười.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Vì sao xe tăng lại mang tên một cái bồn nước?
```
- Số ký tự: 45 · Từ khóa ở nửa đầu: có ("xe tăng") · Rủi ro: thấp — nghĩa gốc và lý do đặt tên có nguồn bảo tàng [F1, F2]. Lộ trước ý "bồn nước", nhưng câu mở của phim cũng nói ngay ý này; điều giữ lại là "vì sao".

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Xe tăng đầu tiên: cỗ máy 28 tấn mang tên giả bồn nước
```
- Số ký tự: 53 · Từ khóa ở nửa đầu: có (đúng nguyên từ khóa chính) · Rủi ro: thấp — 28 tấn [F6], bồn nước cho quân Nga [F3]. "Xe tăng đầu tiên" hiểu là đời xe đầu tiên ra trận, không phải chiếc mẫu chạy thử.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Xe tăng to lù lù mà lính Anh gọi là bồn nước
```
- Số ký tự: 44 · Từ khóa ở nửa đầu: có ("xe tăng") · Rủi ro: thấp về dữ kiện [F3]; vui nhất nhưng chưa hứa rõ người xem sẽ biết được gì.

**Đề xuất:** phương án 1 + ảnh bìa 1 — đọc một lượt là hiểu, trùng câu mở và hình mở của phim (luật Short mục 1), và chữ "xe tăng" ai cũng biết nằm ngay đầu. · **Người xem thử:** ChatGPT (đóng vai học sinh 16 tuổi, ảnh và tiêu đề xáo thứ tự, không biết Claude đề xuất gì) cũng chọn cặp tiêu đề 1 + ảnh bìa 1; chấm ảnh bìa 9 – 5 – 7 (ảnh 1 – 2 – 3), tiêu đề 8 – 8 – 7 (phương án 1 – 2 – 3). Sau khi chấm, đã sửa lời tiêu đề 2 (bản cũ "giả làm bồn nước" dễ hiểu nhầm là cải trang cả chiếc xe) và tiêu đề 3 (đọc gượng); hai bản mới chưa chấm lại. Đây là máy chấm, không phải số liệu người xem thật · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh*, thử tiêu đề 1 với tiêu đề 2, giữ nguyên ảnh bìa 1.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng. Nền ghép bằng máy từ hình đã có của tập, không vẽ thêm ảnh. Đã dựng: `renders/thumbs/thumb_1.jpg`, `thumb_2.jpg`, `thumb_3.jpg`.
> Dựng lại: `node scripts/render.mjs ep24_xe_tang_bon_nuoc --thumbs --only N --bg assets/thumbnails/bg_N.png --shade 0.4`.
> Chữ "BỒN NƯỚC" trên ảnh 1 và 3 là cái nhãn dán trên xe (một phần của hình), không phải chữ thumbnail.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
NƯỚC ĐÂU?
```
- **Chủ thể & cảm xúc:** anh lính dốc ngược cái cốc rỗng, ngơ ngác nhìn lên chiếc xe tăng dán nhãn BỒN NƯỚC. Đúng trò đùa của khung mở đầu.
- **Bố cục:** chữ 2 dòng ở phần trên; nhãn ở giữa khung; anh lính ở nửa dưới, lệch phải.
- **Màu & tương phản:** trời xanh, thép nâu đỏ, nhãn giấy vàng kem chữ đỏ; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |      NƯỚC        |
  |      ĐÂU?        |
  |   ___nóc xe___   |
  |  [ BỒN NƯỚC  ]\  |
  |  [xe]==nòng      |
  |        (mặt lính)|
  |      cốc [thân]  |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** ghép từ nền P01 + `anh_ngo` + nhãn dựng bằng máy → `assets/thumbnails/bg_1.png`.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
HÀNG TỚI RỒI!
```
- **Chủ thể & cảm xúc:** chiếc xe tăng sừng sững ngay trước mặt ba người lính Đức nhìn từ sau lưng. Đây là khoảnh khắc mạnh nhất của phim (giây 47).
- **Bố cục:** chữ 2 dòng trên nền trời sương; xe ở giữa khung; ba cái đầu ở nửa dưới.
- **Màu & tương phản:** trời xám nhạt, thép nâu, mũ xanh xám; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    HÀNG TỚI      |
  |      RỒI!        |
  |   [nhãn TANK]\   |
  |  [== xe tăng ==] |
  |  (đầu)(đầu)(đầu) |
  |  [vai][vai][vai] |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** ghép từ nền P13 + `tank_truoc` + `duc_nhom_lung` → `assets/thumbnails/bg_2.png`.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
TIN NỔI KHÔNG?
```
- **Chủ thể & cảm xúc:** bà cụ cau mày nheo mắt, không tin chút nào vào cái nhãn BỒN NƯỚC ngay sau lưng. Khuôn mặt lớn nhất trong ba ảnh.
- **Bố cục:** chữ 2 dòng ở phần trên; nhãn bên phải; mặt bà cụ ở nửa dưới, lệch trái.
- **Màu & tương phản:** trời xanh, thép nâu đỏ xóa phông nhẹ; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    TIN NỔI       |
  |     KHÔNG?       |
  |      [BỒN NƯỚC]  |
  |  (mũ hoa) [xe]   |
  | ( mặt cau có )   |
  |  [giỏ] [khăn]    |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** ghép từ nền P06 + `ba_cu_nghi` + nhãn dựng bằng máy → `assets/thumbnails/bg_3.png`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Chiếc xe tăng đầu tiên ra trận từng được giấu dưới một cái tên giả: bồn nước.
Một cỗ máy 28 tấn thì giấu kiểu gì, và sao cái tên ấy còn mãi tới giờ?

Năm 1916, giữa Thế chiến thứ nhất, người Anh chế cỗ máy để vượt chiến hào và phá dây thép gai. Dân hỏi, lính bảo đang làm bồn nước cho quân Nga, trên xe còn sơn chữ Nga: "Cẩn thận, gửi đi Petrograd". Ngày 15 tháng 9 năm 1916, 49 xe được đưa ra trận, 17 chiếc hỏng hoặc sa lầy trước khi tới vạch xuất phát. Trận đầu xe tăng chưa đem về chiến thắng, nhưng chữ "tank" đã đi từ tiếng Anh qua tiếng Pháp rồi vào tiếng Việt thành "tăng".

ℹ️ Mức 50 độ là con số cao nhất ghi cho dòng xe tăng hạng nặng của Anh thời đó, không riêng ngày ra trận. Các nguồn không thống nhất ai là người đầu tiên gọi cỗ máy này là "tank". Nhãn giấy, bà cụ cầm ấm trà, chiếc mũ lông và làn sương là hình minh họa; các nhân vật không mô phỏng người thật.

📚 Nguồn tham khảo
- [F1] Wiktionary, mục từ "tăng".
- [F2, F3, F5] Bảo tàng Lục quân Quốc gia Anh (National Army Museum).
- [F3, F4] Patrick Wright, sách Tank, 2002.
- [F4, F6, F7, F9, F11] Bảo tàng Xe tăng Bovington (The Tank Museum).
- [F8, F9] Wikipedia, British heavy tanks of the First World War.
- [F10] Nhà sử học Robin Schäfer dẫn thư của một lính pháo binh Đức, History Hit, 2018.

🎵 Nhạc & hình ảnh
- Hình ảnh tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký kênh Mèo Ham Học để xem tiếp những chuyện lịch sử lạ mà thật!

#XeTang #TheChien #LichSu #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
xe tăng đầu tiên, xe tang dau tien, vì sao gọi là xe tăng, vi sao goi la xe tang, nguồn gốc xe tăng, tank nghĩa là gì, xe tăng, xe tang, xe tăng Thế chiến 1, xe tăng Mark I, xe tăng mark 1, xe tăng bồn nước, Thế chiến thứ nhất, chien tranh the gioi 1, vũ khí Thế chiến, lịch sử thế giới, nguồn gốc từ tiếng Việt, lịch sử hài hước, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> "Tăng" hóa ra là bồn nước. Bạn còn biết từ nào trong tiếng Việt có gốc gác bất ngờ như vậy không? 👇

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI (ElevenLabs, `voice: tts` trong brief) và toàn bộ hình là ảnh AI (`03_storyboard.json`) — `STUDIO_RULES.md` mục 7, `rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**, **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s; không máu, không cảnh chết, không cờ, không phù hiệu.
- [x] Đã ghi nguồn mọi số liệu dùng trong kịch bản (`[F1]`–`[F11]`) và giấy phép các asset AI.
