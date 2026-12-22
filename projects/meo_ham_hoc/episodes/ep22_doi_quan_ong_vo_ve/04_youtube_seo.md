---
ep_id: ep22_doi_quan_ong_vo_ve
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-11
gate_notes: "Chủ kênh gõ /approve ep22_doi_quan_ong_vo_ve G5 tiêu đề 1, ảnh bìa 1 (2026-12-11)."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-11
---

# Gói xuất bản YouTube — ep22_doi_quan_ong_vo_ve

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 64,9 s (storyboard G3 và bản nháp G4 đã duyệt, timing measured) — **không có chapters**. Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`. Không viết: số địch chết hay bị thương, "lính Mỹ", "đầu tiên", "duy nhất", "khoa học chứng minh"; không nói anh Tư chỉ huy trận An Định (sách không ghi).

## 1. Định vị
- **Từ khóa chính:** ong vò vẽ đánh giặc
- **Từ khóa phụ:** đội quân ong vò vẽ · ong vò vẽ · du kích Bến Tre · Nguyễn Văn Tư Bến Tre · kháng chiến chống Mỹ · Mỏ Cày
- **Ý định tìm kiếm của người xem:** gần như không ai chủ động tìm chuyện này; người xem 13–24 tuổi gặp khi lướt Shorts. Vì vậy tiêu đề và ảnh bìa phải bám vào thứ ai cũng biết và sợ: ong vò vẽ.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): có lần ong vò vẽ rượt cả trung đội lính, và đây là cách du kích dạy ong. Trùng câu mở 0–3 s: *"Ong vò vẽ rượt cả trung đội lính."*
- **Cảm xúc kích hoạt chính:** buồn cười và không tin nổi, rồi lặng lại ở đoạn kết.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Ong vò vẽ rượt cả trung đội lính: chuyện thật ở Bến Tre
```
- Số ký tự: 55 · Từ khóa ở nửa đầu: có ("ong vò vẽ") · Rủi ro: thấp — trận đồn An Định có trong sách lịch sử kháng chiến của Bến Tre [F3], nhưng mới một nguồn.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Ong vò vẽ đánh giặc: hơn 4.000 tổ canh làng Bến Tre
```
- Số ký tự: 51 · Từ khóa ở nửa đầu: có (đúng nguyên từ khóa chính) · Rủi ro: thấp về dữ kiện [F4]; nhưng con số 4.000 chỉ xuất hiện ở giây 50, không phải trọng tâm câu mở.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Ong vò vẽ đi học, thầy giáo là hình nộm
```
- Số ký tự: 39 · Từ khóa ở nửa đầu: có ("ong vò vẽ") · Rủi ro: thấp — "đi học" là cách nói vui của phim; nghe giống phim hoạt hình cho trẻ nhỏ, người lướt có thể không biết là chuyện thật.

**Đề xuất:** phương án 1 — trùng đúng câu mở và hình mở của phim (luật Short mục 1), có việc lạ ngay trong bốn chữ đầu, và "chuyện thật" trả lời luôn câu người xem sẽ nghi. · **Người xem thử:** ChatGPT (đóng vai học sinh 16 tuổi, ảnh và tiêu đề xáo thứ tự, không biết Claude đề xuất gì) cũng chọn cặp tiêu đề 1 + ảnh bìa 1; chấm tiêu đề 9 – 7 – 5 (phương án 1 – 2 – 3), ảnh bìa 9 – 6 – 5; chê tiêu đề 3 + ảnh bìa 3 trông như phim cho trẻ nhỏ. Đây là máy chấm, không phải số liệu người xem thật · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh*, thử tiêu đề 1 với tiêu đề 3, giữ nguyên ảnh bìa.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng. Nền ghép bằng máy từ hình đã có của tập, không vẽ thêm ảnh. Đã dựng: `renders/thumbs/thumb_1.jpg`, `thumb_2.jpg`, `thumb_3.jpg`.
> Dựng lại: `node scripts/render.mjs ep22_doi_quan_ong_vo_ve --thumbs --only N --bg assets/thumbnails/bg_N.png --shade 0.4` (ảnh 1 thêm `--size 132`).

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
ĐỪNG
NHÚC NHÍCH
```
- **Chủ thể & cảm xúc:** khuôn mặt quận trưởng choán khung, mắt lé nhìn con ong đậu ngay chóp mũi. Đây là khoảnh khắc mạnh nhất của phim (giây 44).
- **Bố cục:** chữ 2 dòng ở phần trên; mặt ở nửa dưới, giữa khung; vài con ong lượn quanh mũ.
- **Màu & tương phản:** trời xanh xóa phông, mũ kaki vàng đất, đất đỏ; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |      ĐỪNG        |
  |   NHÚC NHÍCH     |
  | ong [ mũ  ] ong  |
  |    [  o ong o ]  |
  |    [   ria    ]  |
  |    [  miệng   ]  |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** ghép từ nền P01 xóa phông + `qt_mat_lac` + `ong_hoc_tro` → `assets/thumbnails/bg_1.png`.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
LÍNH NÀY BIẾT BAY
```
- **Chủ thể & cảm xúc:** con ong vò vẽ đứng nghiêm chào kiểu lính, mặt rất nghiêm trọng; sau lưng là xứ dừa treo đầy tổ ong.
- **Bố cục:** chữ 2 dòng trên nền trời; con ong ở giữa, từ 40% tới 90% chiều cao.
- **Màu & tương phản:** nền xanh lá, ong cam đen vàng; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    LÍNH NÀY      |
  |    BIẾT BAY      |
  |  tổ  \ /   tổ    |
  |  tổ [ong chào] tổ|
  |  tổ  [thân]  tổ  |
  |      [chân]      |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** ghép từ nền P16 + nhiều `to_ong` + `ong_gac` → `assets/thumbnails/bg_2.png`.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
HÔM NAY KIỂM TRA
```
- **Chủ thể & cảm xúc:** thầy giáo hình nộm đứng giữa, hai học trò ong cau mày hai bên. Câu ai đi học cũng thấm.
- **Bố cục:** chữ 2 dòng ở phần trên; hình nộm giữa khung, hai con ong ở hai góc dưới.
- **Màu & tương phản:** trời cam chiều, đồ rằn ri xanh nâu, ong cam đen; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    HÔM NAY       |
  |    KIỂM TRA      |
  |    [hình nộm]    |
  |  ---[ thân ]---  |
  | [ong]  |  [ong]  |
  | [cau]  |  [cau]  |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** ghép từ nền P10 + `hinh_nom` + `ong_gian` → `assets/thumbnails/bg_3.png`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Du kích Bến Tre từng dùng ong vò vẽ đánh giặc, có lần cả trung đội lính phải bỏ chạy.
Nhưng ong vò vẽ gặp ai cũng đốt, vậy họ dạy ong kiểu gì?

Đầu những năm 1960, anh Nguyễn Văn Tư, du kích ở Mỏ Cày, Bến Tre, treo áo, khăn rằn, nón lá của mình quanh tổ cho ong quen mùi. Sau đó anh dựng hình nộm mặc đồ rằn ri, giật dây cho tổ rung lên để cả đàn lao vào đốt. Khi du kích dùng ong đánh đồn An Định, quận trưởng dẫn một trung đội lính bảo an tới ứng cứu cũng bị ong rượt, phải tháo chạy. Năm 1961, cả tỉnh Bến Tre có hơn 4.000 tổ ong canh làng.

Anh Tư hy sinh tháng 10 năm 1964, mới 29 tuổi, và được truy tặng danh hiệu Anh hùng.

⚠️ Đừng thử với tổ ong thật. Ong vò vẽ đốt có thể nguy hiểm tính mạng, thấy tổ ong thì tránh xa.

ℹ️ Chuyện ong quen mùi người nhà là theo lời kể của em trai anh Tư và bài báo về Bảo tàng Quân khu 9; chi tiết nước hoa mới thấy trong một bài báo năm 2024. Kênh chưa tìm thấy nghiên cứu nào chứng minh ong vò vẽ phân biệt được từng người. Sách không ghi ai chỉ huy trận An Định. Các nhân vật được vẽ theo kiểu hoạt hình, không mô phỏng gương mặt thật.

📚 Nguồn tham khảo
- [F1, F2] Tiền Phong, "Vũ khí có một không hai", 2009.
- [F3, F4] Sách Cuộc kháng chiến chống Mỹ cứu nước của nhân dân Bến Tre (bản chép trên quansuvn.net).
- [F5] Người Đưa Tin, phỏng vấn em trai anh Tư, 2013.
- [F6] An ninh Thủ đô, "Dùng ong vò vẽ để diệt giặc", 2015.
- [F5–F8, F13] Báo Quân đội nhân dân, "Chiến binh ong vò vẽ", 2024.
- [F11] Đại học Tulane, hướng dẫn an toàn về ong, 2023.

🎵 Nhạc & hình ảnh
- Hình ảnh tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký kênh Mèo Ham Học để xem tiếp chuyện lịch sử Việt Nam!

#OngVoVe #BenTre #LichSuVietNam #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
ong vò vẽ đánh giặc, ong vo ve danh giac, ong vò vẽ, ong vo ve, ong bò vẽ, ong vò vẻ, đội quân ong vò vẽ, du kích Bến Tre, du kich ben tre, Nguyễn Văn Tư Bến Tre, Mỏ Cày Bến Tre, đồn An Định, du kích Việt Nam, kháng chiến chống Mỹ, vũ khí lạ của Việt Nam, lịch sử Việt Nam, lich su viet nam, lịch sử hài hước, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Hồi nhỏ bạn từng bị ong vò vẽ đuổi chưa? Chạy được mấy mét? 🐝

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI (ElevenLabs, `voice: tts` trong brief) và toàn bộ hình là ảnh AI (`03_storyboard.json`) — `STUDIO_RULES.md` mục 7, `rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**, **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s; không máu, không cảnh chết, không cờ, không phù hiệu; có lời cảnh báo đừng thử với tổ ong thật.
- [x] Đã ghi nguồn mọi số liệu dùng trong kịch bản (`[F1]`–`[F8]`, `[F11]`, `[F13]`) và giấy phép các asset AI.
