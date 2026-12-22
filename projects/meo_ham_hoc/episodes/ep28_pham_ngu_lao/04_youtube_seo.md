---
ep_id: ep28_pham_ngu_lao
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-14
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-14): \"duyệt G5 với tiêu đề và ảnh bìa đề xuất\" — tức tiêu đề 3 + ảnh bìa 3."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 3          # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 3      # 1 | 2 | 3
updated: 2026-12-14
---

# Gói xuất bản YouTube — ep28_pham_ngu_lao

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 64,8 s (storyboard G3 đã duyệt, timing measured; bản nháp v2 đã duyệt G4) — **không có chapters**. Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`.

## 1. Định vị
- **Từ khóa chính:** Phạm Ngũ Lão
- **Từ khóa phụ:** Phạm Ngũ Lão đan sọt · Phạm Ngũ Lão đánh voi · Phạm Ngũ Lão và Triệu Vân · danh tướng nhà Trần · Tỏ lòng Phạm Ngũ Lão
- **Ý định tìm kiếm của người xem:** biết Quan Vũ, Triệu Vân qua phim và game, biết Phạm Ngũ Lão qua chuyện đan sọt ở tiểu học; muốn biết tướng Việt so với họ thì thế nào.
- **Lời hứa một câu** (trùng câu mở và câu kết của kịch bản): Quan Vũ, Triệu Vân đều từng thua, còn Phạm Ngũ Lão thì sử chép trận nào cũng thắng.
- **Cảm xúc kích hoạt chính:** giật mình ("dám so với Quan Vũ?") → tự hào → muốn vào bình luận cãi nhau.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Phạm Ngũ Lão mạnh hơn cả Quan Vũ, Triệu Vân?
```
- Số ký tự: 44 · Từ khóa ở nửa đầu: có · Rủi ro: trung bình — không ai chứng minh được ai khỏe hơn vì hai bên cách nhau khoảng 1.000 năm, nên tiêu đề để dạng câu hỏi. Video trả lời bằng chuyện thắng thua chép trong sử ([F1][F8][F9]) và lời sử gia "người xưa không ai hơn" ([F12]). Người mê Tam Quốc sẽ phản đối; đã có nguồn để đáp.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Phạm Ngũ Lão: 3 sách cổ cùng chép trận nào cũng thắng
```
- Số ký tự: 53 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — đúng nguyên lời B02 ([F1]: *Nam Ông mộng lục*, *Đại Việt sử ký toàn thư*, *Cương mục*). Chắc chắn nhất nhưng không có Quan Vũ, Triệu Vân nên ít gây tranh cãi hơn.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Phạm Ngũ Lão chưa từng thua. Quan Vũ, Triệu Vân thì có
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có · Rủi ro: trung bình — khẳng định thẳng, căn cứ là lời sử chép "mỗi trận đánh đều thắng" ([F1]) và không tìm thấy sách nào ghi ông thua ([F14], mới tìm trong các bản số hóa). Sẽ có người hỏi "Triệu Vân thua trận nào?": mô tả nêu ngay ở dòng đầu (Cơ Cốc, năm 228) và bình luận ghim nhắc lại. Nhược điểm: gần như đọc trước câu mở của video.

**Đề xuất:** phương án **3**, đi cặp ảnh bìa 3 — trùng lời hứa với câu mở nên người bấm vào thấy đúng điều mình chờ; căn cứ là trận thua có chép trong sử, dễ bảo vệ hơn chữ "mạnh hơn" của phương án 1. Ảnh bìa đánh voi là khoảnh khắc mạnh nhất của video. ChatGPT đóng vai người xem 17 tuổi, không biết đề xuất, chấm ảnh 1/2/3 là 6/7/9 và tiêu đề 1/2/3 là 6/5/8, cũng chọn cặp 3 (một lượt chấm của AI, không phải khán giả thật). · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh* cho Shorts: thử cặp 3 với cặp 1; xem "Ở lại xem" và đường giữ chân ở mốc 48 giờ, không chỉ lượt xem.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng. Ba nền vẽ riêng bằng Codex (ChatGPT) theo tranh của tập, chừa trời phía trên cho chữ: `assets/thumbnails/bg_1.png` … `bg_3.png` (prompt: `assets/_cong_cu/bia28.sh`). Dựng: `node scripts/render.mjs ep28_pham_ngu_lao --thumbs --only N --bg assets/thumbnails/bg_N.png --shade 0.3 --size <144 | 220 | 154>` → `renders/thumbs/thumb_N.jpg`.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
CHƯA
TỪNG THUA
```
- **Chủ thể & cảm xúc:** Phạm Ngũ Lão nhìn thẳng người xem, sáng vàng ấm; phía sau, tối và lạnh hơn, Quan Vũ cúi đầu bên đại đao, Triệu Vân ngoái lại trên ngựa trắng. Tự tin, thách thức.
- **Bố cục:** chữ 2 dòng ở phần trên; ông ở giữa nửa dưới; hai tướng Tam Quốc hai bên vai.
- **Màu & tương phản:** trời xám xanh, giáp đồng và khăn đỏ sáng; chữ trắng và vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |      CHƯA        |
  |   TỪNG THUA      |
  |                  |
  |      (ô_ô)~~~    |
  | QV   /|##|\   TV |
  |     /#|##|#\     |
  |    giáp đồng     |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** trong `assets/_cong_cu/bia28.sh`, mục 1.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
BẤT BẠI
```
- **Chủ thể & cảm xúc:** cận mặt Phạm Ngũ Lão, nửa mặt sáng ánh lửa, nửa chìm trong tối. Lầm lì, đáng gờm.
- **Bố cục:** chữ 2 dòng lớn ở phần trên; gương mặt chiếm gần hết bề ngang nửa dưới.
- **Màu & tương phản:** nền xanh sẫm, mặt và giáp vàng cam; chữ vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |      BẤT         |
  |      BẠI         |
  |    ________      |
  |   |==khăn==|~~~  |
  |   | O    O |     |
  |   |   --   |     |
  |  ##\______/##    |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** trong `assets/_cong_cu/bia28.sh`, mục 2.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
MỘT MÌNH
ĐÁNH VOI
```
- **Chủ thể & cảm xúc:** voi trận khổng lồ lao thẳng tới; một người cầm đoạn tre chạy về phía nó. Choáng ngợp, nín thở.
- **Bố cục:** chữ 2 dòng ở phần trên; voi chiếm giữa khung; người ở giữa, dưới cặp ngà.
- **Màu & tương phản:** bụi vàng rực trên nền xanh sẫm; chữ trắng và vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    MỘT MÌNH      |
  |    ĐÁNH VOI      |
  |   ___(  )___     |
  |  (   o||o   )    |
  |   \_/ || \_/     |
  |      o||         |
  |     /|\ /        |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** trong `assets/_cong_cu/bia28.sh`, mục 3. Chuyện voi là truyện kể; video nói rõ "Tương truyền" ([F5]).

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Quan Vũ thua, mất Giang Lăng. Triệu Vân thua ở Cơ Cốc.
Còn Phạm Ngũ Lão, ba sách cổ cùng chép: đánh trận nào thắng trận đó.

Chàng trai nghèo ngồi bên đường chẻ tre đan sọt, bị giáo đâm vào đùi vẫn ngồi yên vì đang mải nghĩ binh thư. Sau này làm tướng nhà Trần, cũng với đoạn tre, ông một mình xông vào bầy voi trận. Vậy mà trong bài Tỏ lòng, ông vẫn thấy thẹn khi nghe chuyện Gia Cát Lượng.

ℹ️ Đâu là sử, đâu là truyện kể?
- Chính sử chép: trận nào cũng thắng; có công đánh quân Nguyên; cùng lính chịu ngọt bùi; năm lần được vua ban binh phù (1294, 1297, 1301, 1302, 1318).
- Truyện kể, không phải chính sử: ngồi đan sọt bị giáo đâm, một mình đánh voi.
- Hình là tranh minh họa tạo bằng AI, không phải chân dung thật; hình dáng năm tấm binh phù là phỏng đoán.

📚 Nguồn tham khảo
- [F1, F2, F6, F7, F11, F12] Đại Việt sử ký toàn thư, Bản kỷ quyển 6.
- [F1, F11] Nam Ông mộng lục (Hồ Nguyên Trừng).
- [F1, F2, F3, F6, F7] Khâm định Việt sử thông giám cương mục, Chính biên quyển 8 và 9.
- [F4, F5] Vũ trung tùy bút (Phạm Đình Hổ); Nam Hải dị nhân (Phan Kế Bính).
- [F8, F9] Tam quốc chí (Trần Thọ), quyển 36: Quan Vũ mất Giang Lăng, bị chém ở Lâm Thư; Triệu Vân thua ở Cơ Cốc.

🎵 Nhạc & hình ảnh
- Hình ảnh tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#PhamNguLao #LichSuVietNam #QuanVu #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Phạm Ngũ Lão, pham ngu lao, Phạm Ngũ Lão đan sọt, Phạm Ngũ Lão đánh voi, Phạm Ngũ Lão và Triệu Vân, Quan Vũ, Triệu Vân, Tam Quốc, danh tướng nhà Trần, tướng nhà Trần, Trần Hưng Đạo, nhà Trần, chàng trai làng Phù Ủng, Tỏ lòng Phạm Ngũ Lão, Thuật hoài, danh tướng Việt Nam, lịch sử Việt Nam, lich su viet nam, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Quan Vũ mất Giang Lăng (năm 219), Triệu Vân thua ở Cơ Cốc (năm 228), cả hai đều có trong Tam quốc chí. Vậy Phạm Ngũ Lão hay Triệu Vân, bạn chọn ai? 👇

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI (ElevenLabs, `voice: tts` trong brief) và toàn bộ hình là tranh AI tả thực (`03_storyboard.json`) — `STUDIO_RULES.md` mục 7.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**; ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s và câu kết; không máu, không vết thương, không người thật.
- [x] Đã ghi nguồn mọi dữ kiện dùng trong kịch bản và giấy phép các asset AI. Truyện kể được nói kèm "Chuyện kể rằng", "Tương truyền" trong lời đọc và tách riêng trong mô tả.
