---
ep_id: ep31_yet_kieu_xich_bich
file: 04_youtube_seo
gate: G5
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-14
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-14): \"duyệt G5 với tiêu đề và ảnh bìa đề xuất\" — tức tiêu đề 1 + ảnh bìa 1."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 1          # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1      # 1 | 2 | 3
updated: 2026-12-14
---

# Gói xuất bản YouTube — ep31_yet_kieu_xich_bich

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 65,0 s (storyboard G3 đã duyệt, timing measured; bản nháp v2 đã duyệt G4) — **không có chapters**. Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`.
> **File để tải lên:** `renders/ep31_yet_kieu_xich_bich_v3_master.mp4`.

## 1. Định vị
- **Từ khóa chính:** Tào Tháo Xích Bích
- **Từ khóa phụ:** Yết Kiêu · trận Xích Bích · Hoàng Cái thuyền lửa · Khổng Minh cầu gió · Yết Kiêu đục thuyền · Trần Hưng Đạo
- **Ý định tìm kiếm của người xem:** mê Tam Quốc qua phim, truyện, game; biết Yết Kiêu từ phim cổ tích và sách lớp 4; tò mò hai thế giới đó gặp nhau thì sao.
- **Lời hứa một câu** (trùng câu mở và câu kết của kịch bản): Tào Tháo thua trận lửa Xích Bích vì thiếu một người Việt, và đây là cách người đó phá trận.
- **Cảm xúc kích hoạt chính:** nghe vô lý nên tò mò → hả hê khi giật dây → tự hào.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Tào Tháo thua Xích Bích vì thiếu 1 người Việt?
```
- Số ký tự: 46 · Từ khóa ở nửa đầu: có · Rủi ro: thấp–trung bình — là chuyện giả sử nên giữ dấu hỏi; trong video chữ "GIẢ SỬ" hiện suốt đoạn tưởng tượng. Trùng câu mở gần như từng chữ, người bấm vào nghe đúng điều mình chờ. Không lộ tên Yết Kiêu.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Nếu Tào Tháo có Yết Kiêu: 20 thuyền lửa chìm sạch
```
- Số ký tự: 49 · Từ khóa ở nửa đầu: có tên Tào Tháo, không có chữ "Xích Bích" · Rủi ro: thấp — sát ý gốc của chủ kênh nhất, chữ "Nếu" nói rõ giả sử ([F1][F5]). Nhược điểm: kể luôn kết quả, mất hồi hộp ở cú giật dây.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Tào Tháo có 83 vạn quân, vẫn thiếu đúng một Yết Kiêu
```
- Số ký tự: 52 · Từ khóa ở nửa đầu: có tên Tào Tháo, không có chữ "Xích Bích" · Rủi ro: thấp — 83 vạn là số của *Tam Quốc diễn nghĩa* ([F2]); Chu Du tính thật khoảng 22–24 vạn ([F11]), mô tả có nói số này là của truyện. Nhược điểm: lộ tên, và nói trước câu kết của video.

**Đề xuất:** phương án **1**, đi cặp ảnh bìa 1 — tiêu đề hỏi "ai?", ảnh bìa hỏi "một sợi dây làm được gì?": hai câu hỏi khác nhau, video trả lời cả hai. ChatGPT đóng vai người xem 17 tuổi, không biết đề xuất, chấm ảnh 1/2/3 là 9/6/7 và tiêu đề 1/2/3 là 9/8/7, cũng chọn cặp 1 (một lượt chấm của AI, không phải khán giả thật). Nó nhắc hai điểm: tiêu đề 1 dễ khiến người xem tưởng là nguyên nhân thật tới khi nghe "giả sử" ở giây 9; ở ảnh 2 chiếc dùi nhỏ, lướt nhanh dễ tưởng là dao. Ảnh 3 lúc chấm ghi "KHÔNG VỀ", đã đổi thành "KHÔNG THEO" vì bị chê khó hiểu. · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh* cho Shorts: thử tiêu đề 1 với tiêu đề 2; xem "Ở lại xem" và đường giữ chân ở mốc 48 giờ, không chỉ lượt xem.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng. Ba nền vẽ riêng bằng Codex (ChatGPT) theo tranh của tập, chừa trời phía trên cho chữ: `assets/thumbnails/bg_1.png` … `bg_3.png` (prompt: `assets/_cong_cu/bia31.sh`). Dựng: `node scripts/render.mjs ep31_yet_kieu_xich_bich --thumbs --only N --bg assets/thumbnails/bg_N.png --shade 0.2 --size <166 | 118 | 126>` → `renders/thumbs/thumb_N.jpg`.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
CHỈ BẰNG
1 SỢI DÂY
```
- **Chủ thể & cảm xúc:** nửa trên mặt nước là cả đoàn thuyền bốc cháy; nửa dưới, Yết Kiêu hai tay kéo căng sợi dây nối lên đáy thuyền. Nín thở: kéo một cái thì sao?
- **Bố cục:** chữ 2 dòng ở phần trên; dải lửa ngay dưới chữ; Yết Kiêu và sợi dây chiếm nửa dưới, dây chạy chéo dẫn mắt lên thuyền.
- **Màu & tương phản:** cam lửa trên xanh thẳm; chữ trắng và vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    CHỈ BẰNG      |
  |    1 SỢI DÂY     |
  | ^^^^^^^^^^^^^^^^ |
  |~~~~~~~~~~~\___/~|
  |   (ô_ô)     /    |
  |   /|##\    /     |
  |  o-+--o---/      |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** trong `assets/_cong_cu/bia31.sh`, mục 1.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
CHỈ CẦN
CHIẾC DÙI NÀY
```
- **Chủ thể & cảm xúc:** Yết Kiêu nhô lên giữa sông đêm, nhìn thẳng người xem, giơ chiếc dùi sắt nhỏ xíu; phía sau thuyền địch nghiêng chìm. Bình thản mà đáng gờm.
- **Bố cục:** chữ 2 dòng ở phần trên; gương mặt giữa khung; mũi dùi lóe sáng bên trái.
- **Màu & tương phản:** nền xanh đen, mặt và dùi vàng ấm; chữ trắng và vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |     CHỈ CẦN      |
  |  CHIẾC DÙI NÀY   |
  |                  |
  |      (ô_ô)~~~    |
  |   *   |  |       |
  |  [|] /####\      |
  | ~~~~~~~~~~~~~~~~ |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** trong `assets/_cong_cu/bia31.sh`, mục 2.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
MỜI CŨNG
KHÔNG THEO
```
- **Chủ thể & cảm xúc:** Yết Kiêu khoanh tay, quay lưng, nhếch cười; sau vai, Tào Tháo hốt hoảng chìa tay van nài. Hả hê, tự hào.
- **Bố cục:** chữ 2 dòng ở phần trên; Yết Kiêu bên phải, lớn và sáng; Tào Tháo bên trái, nhỏ và lạnh hơn.
- **Màu & tương phản:** người vàng ấm trên nền xanh đen; áo đỏ thẫm của Tào Tháo; chữ trắng và vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    MỜI CŨNG      |
  |   KHÔNG THEO     |
  |                  |
  |  (O_O)   (ô_ô)   |
  |  /|#|\_o  /##\   |
  |   |#|    [=X=]   |
  |   |#|    |###|   |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** trong `assets/_cong_cu/bia31.sh`, mục 3.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Tào Tháo thua trận Xích Bích trong biển lửa của Hoàng Cái.
Giả sử hôm ấy, dưới đáy sông có Yết Kiêu với một chiếc dùi sắt thì sao?

Hai mươi thuyền lửa lao tới, thuyền Tào khóa chặt vào nhau, hết đường chạy. Tua lại: nửa đêm, một người Việt lặn qua sông, đục đáy từng chiếc, nhét giẻ, rồi buộc mọi nút giẻ vào một sợi dây. Nhưng Tào Tháo có mời cũng vô ích, vì đây là người giữ con thuyền cuối cùng ở bến để chờ Trần Hưng Đạo.

ℹ️ Đâu là sử, đâu là truyện, đâu là giả sử?
- Giả sử: Yết Kiêu có mặt ở Xích Bích. Trận này năm 208, còn ông sống ở thế kỷ 13, cách nhau hơn 1.000 năm.
- Theo Tam Quốc diễn nghĩa (tiểu thuyết): 20 thuyền lửa, thuyền Tào bị khóa vào nhau, Khổng Minh cầu gió, 83 vạn quân.
- Truyện dân gian: Yết Kiêu đi dưới nước như trên đất bằng; đục thuyền, nhét giẻ, buộc dây; một đêm ba mươi thuyền.
- Chính sử chép: thủy quân tản hết, chỉ còn thuyền Yết Kiêu đợi Hưng Đạo Vương; thuyền vừa đi, kỵ binh giặc đuổi tới không kịp.
- Hình là tranh minh họa tạo bằng AI, không phải chân dung thật.

📚 Nguồn tham khảo
- [F1, F2, F3] Tam Quốc diễn nghĩa (La Quán Trung), hồi 47–49.
- [F6] Đại Việt sử ký toàn thư, Bản kỷ quyển 5.
- [F4] Công dư tiệp ký (Vũ Phương Đề), trích dịch trên báo Đại Đoàn Kết.
- [F5] Truyện dân gian kể lại trên báo Pháp luật Việt Nam và Luật sư Việt Nam.
- [F7] Kịch Yết Kiêu (Lê Thi), sách Tiếng Việt 4.

🎵 Nhạc & hình ảnh
- Hình ảnh tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#YetKieu #TamQuoc #LichSuVietNam #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Tào Tháo Xích Bích, tao thao xich bich, trận Xích Bích, Yết Kiêu, yet kieu, Tào Tháo, Tam Quốc, Tam Quốc diễn nghĩa, Yết Kiêu đục thuyền, Yết Kiêu Dã Tượng, Hoàng Cái, Khổng Minh cầu gió, Trần Hưng Đạo, nhà Trần, vì sao Tào Tháo thua Xích Bích, nếu Tào Tháo thắng Xích Bích, danh tướng Việt Nam, lịch sử Việt Nam, lich su viet nam, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Phá được trận lửa rồi, theo bạn Tào Tháo có thắng không? Nhớ là sử còn chép quân Tào chết quá nửa vì dịch bệnh và đói nữa đấy. 👇

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI (ElevenLabs, `voice: tts` trong brief) và toàn bộ hình là tranh AI tả thực (`03_storyboard.json`) — `STUDIO_RULES.md` mục 7.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**; ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s; đoạn giả sử có chữ "GIẢ SỬ" trên hình; không máu, không người bị cháy, không người thật.
- [x] Đã ghi nguồn mọi dữ kiện dùng trong kịch bản và giấy phép các asset AI.

## 8. Điều kiện đăng (`rules.md` mục 6.2)

1. Tải lên ở chế độ **Riêng tư**, chờ xử lý xong bản HD.
2. Chỉ bật **Công khai** khi lượt xem toàn kênh dưới khoảng **50 lượt/giờ trong ít nhất 3 giờ liền**; không bật hai Short trong một ngày.
3. **Không đăng liền ngay sau ep28 (Phạm Ngũ Lão)** vì cùng kiểu ghép với Tam Quốc: chen ít nhất một Short khác vào giữa, và xem số 48 giờ của ep28 trước.
4. Bật xong thì để yên, không đổi qua lại. Ghim bình luận ở mục 6 ngay sau khi bật.
