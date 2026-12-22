---
ep_id: ep32_giai_rubik_3x3
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"duyệt G5, tiêu đề 2 ảnh bìa 1\" — tức tiêu đề 2 + ảnh bìa 1 (giữ nguyên chữ \"AI CŨNG GIẢI ĐƯỢC\")."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 2          # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1      # 1 | 2 | 3
updated: 2026-12-16
---

# Gói xuất bản YouTube — ep32_giai_rubik_3x3

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** G0–G4 chủ kênh đã duyệt (G4 = bản nháp v2, 2026-12-15); `03_storyboard.json` 117 cảnh, `timing_source: measured`, 30.908 khung = 17:10; CHAPTERS do máy tính (`studio.mjs chapters`) — 11 mốc, giữ nguyên giờ, chỉ viết lại tên chương cho dễ tìm. Từ khóa lấy từ hồ sơ G1 mục B7; số liệu chỉ dùng F1, F2, F4, F5, F8–F11.

## 1. Định vị
- **Từ khóa chính:** cách giải rubik 3x3 (brief `main_keyword`)
- **Từ khóa phụ:** cách giải rubik 3x3 cho người mới bắt đầu · hướng dẫn giải rubik 3x3 · giải rubik 7 bước · công thức rubik 3x3 · cách xoay rubik 3x3 · giải rubik tầng 1/2/3 · cách giải rubik dễ nhất · bông hoa rubik · biến thể không dấu và viết sai "rubic" (hồ sơ G1 mục B7)
- **Ý định tìm kiếm của người xem:** người đang cầm một khối Rubik (mới mua, hoặc xáo rối rồi không xếp lại được) gõ "cách giải rubik 3x3" để **làm theo ngay**; nhiều người đã xem hướng dẫn khác nhưng bỏ dở ở tầng 3, nhất là lúc hai tầng dưới bị rối lại.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): cầm khối của chính bạn, xáo cùng video rồi giải cùng từng nước — 7 bước, chỉ nhớ 6 công thức ngắn, cuối mỗi bước có hình để tự kiểm tra.
- **Điểm khác các video đã có** (animvn, Soi Sáng, Rubik Cube, MangoVid — hồ sơ G1): xáo khối giống hệt video rồi giải cùng từng nước; hình kiểm tra cuối mỗi bước; câu chuyện người làm ra khối cũng từng bí; thử "6 lần là về nhà". Không dùng "43 tỉ tỉ trạng thái" hay "không cần công thức" (đối thủ đã dùng / sai với video).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Cách giải Rubik 3x3: người làm ra nó cũng từng bí
```
- Số ký tự: 49 · Từ khóa ở nửa đầu: có (ký tự 1–19) · Rủi ro: thấp — đúng câu mở B01 và dữ kiện [F1][F2] ("ít nhất một tháng" đúng với cả hai nguồn). Người bấm vì tò mò về chuyện ông Rubik có thể muốn nghe kể nhiều hơn: video chỉ kể 2 lần, mỗi lần một câu.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Cách giải Rubik 3x3 cho người mới: 7 bước, 6 công thức
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có, kèm luôn từ khóa phụ "cho người mới" · Rủi ro: thấp — đúng cấu trúc video (7 chương bước, bảng 6 công thức ở cuối — [F9]). Ít gây tò mò hơn, nhưng khớp nhất với cách người ta gõ tìm.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Cách giải Rubik 3x3: tầng dưới rối tung mới là sắp xong
```
- Số ký tự: 55 · Từ khóa ở nửa đầu: có · Rủi ro: trung bình thấp — đúng khoảnh khắc mạnh nhất (B89, bước 7: hai tầng dưới rối rồi tự lành — [F10]); nhắm đúng người đã bỏ dở ở bước cuối. Người mới hoàn toàn có thể không hiểu "tầng dưới" là gì → hợp làm phương án thử hơn là tiêu đề chính.

**Đề xuất:** phương án 2 đi cặp với thumbnail 1 — video hướng dẫn sống nhờ tìm kiếm, tiêu đề 2 khớp nguyên cụm người ta gõ ("cách giải rubik 3x3 cho người mới") và nói rõ cái giá phải bỏ ra (7 bước, 6 công thức). · **Kế hoạch thử A/B** (nếu kênh có *Thử nghiệm & so sánh*): thử 3 ảnh bìa với tiêu đề 2; sau khoảng 500 lượt hiển thị mà tỉ lệ bấm dưới 2% thì đổi sang tiêu đề 1 + ảnh bìa 3 (luật kênh mục 6.6).

## 3. Ba ý tưởng thumbnail

> Cả 3 khối Rubik trong ảnh bìa **dựng bằng mã** (cùng khuôn `rubik_cube` của video, `assets/_cong_cu/nen_bia32.cjs` → `assets/thumbnails/nen_N.png`) — không để AI vẽ khối (AI hay vẽ sai số ô, sai màu đối diện). Chữ ghép bằng font thật (`render.mjs --thumbs`).

### Thumbnail 1 (đi cặp với tiêu đề 2)
```yt-thumb-text
AI CŨNG GIẢI ĐƯỢC
```
- **Chủ thể & cảm xúc:** khối Rubik đã giải xong, to, sáng, đúng màu chuẩn của video (vàng trên, đỏ trước, xanh lá phải) trên nền tối — cảm giác "mình cũng làm được".
- **Bố cục** (16:9, 1280×720): chữ 2 dòng ở nửa trái; khối chiếm nửa phải, tâm x ≈ 0,7; góc dưới phải để trống (nhãn thời lượng).
- **Màu & tương phản:** 4 màu khối rực trên nền xanh đen; chữ trắng + dòng cuối màu nhấn, viền đen dày.
- **Phác thảo:**
  ```
  +------------------------------+
  | AI CŨNG        ▦▦▦            |
  | GIẢI ĐƯỢC      ▦▦▦  (khối đã  |
  |                ▦▦▦   giải)    |
  |                       [trống] |
  +------------------------------+
  ```
- **Nền/chủ thể:** `assets/thumbnails/nen_1.png` (khối nguyên màu, dựng bằng mã) — không tốn hạn mức vẽ ảnh.

### Thumbnail 2 (đi cặp với tiêu đề 3)
```yt-thumb-text
ĐỪNG SỬA VỘI!
```
- **Chủ thể & cảm xúc:** khối ở đúng một trạng thái trong video (bước 7, sau 2 lượt vòng dưới): mặt trên gần hết màu vàng nhưng hai tầng dưới lộn xộn trắng, xanh, đỏ — người xem từng bỏ dở sẽ nhận ra ngay cảnh "tưởng hỏng hết".
- **Bố cục:** khối nửa trái (x ≈ 0,31), chữ bên phải; góc dưới phải chỉ có nền tối.
- **Màu & tương phản:** mặt vàng gần trọn đối lập với các ô lẫn màu bên dưới; chữ trắng/màu nhấn viền đen.
- **Phác thảo:**
  ```
  +------------------------------+
  |  ▦▦▦ (mặt vàng)   ĐỪNG SỬA    |
  |  ▦▧▦               VỘI!       |
  |  ▧▦▧ (tầng dưới rối)  [trống] |
  +------------------------------+
  ```
- **Nền/chủ thể:** `assets/thumbnails/nen_2.png` (chuỗi xáo X1 + lời giải tới bước 7 + 2 lượt `R' D' R D`, dựng bằng mã).

### Thumbnail 3 (đi cặp với tiêu đề 1)
```yt-thumb-text
BÍ CẢ THÁNG
```
- **Chủ thể & cảm xúc:** khối Rubik đang rối đặt trên bàn làm việc thập niên 1970 (đèn bàn đồng, giấy vẽ khối hộp) — gợi chuyện ông Rubik năm 1974; tò mò "ai bí cả tháng?".
- **Bố cục:** chữ bên trái (đè lên phần bàn được làm tối); khối nửa phải, tâm x ≈ 0,67, có bóng đổ; góc dưới phải là mép bàn và giấy, không có chi tiết quan trọng.
- **Màu & tương phản:** nền gỗ nâu cam ấm, khối nhiều màu rực; chữ trắng/màu nhấn viền đen.
- **Phác thảo:**
  ```
  +------------------------------+
  | BÍ CẢ   (đèn)    ▧▦▧          |
  | THÁNG            ▦▧▦ (khối    |
  |  [bàn 1974]      ▧▧▦  rối)    |
  |                       [trống] |
  +------------------------------+
  ```
- **Nền/chủ thể:** `assets/thumbnails/nen_3.png` = ảnh `P01_ban_1974.png` của video (ChatGPT vẽ, không người, không chữ) + khối X1 dựng bằng mã.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Cách giải Rubik 3x3 cho người mới: 7 bước, 6 công thức ngắn, xáo cùng video rồi giải cùng từng nước.
Cuối mỗi bước có hình để bạn tự kiểm tra.

Năm 1974, ông Ernő Rubik làm ra khối Rubik, và theo lời ông kể, ông mất khoảng một tháng mới xếp lại được khối đầu tiên. Video này giúp bạn tự giải xong khối của mình nhanh hơn thế nhiều.

Khối còn nguyên màu? Cầm vàng trên, đỏ trước, xanh lá bên phải, rồi xáo cùng video 20 nước (chương 02:41): khối trong tay bạn sẽ giống hệt khối trên màn hình, và cả 7 bước giải bạn làm theo đúng từng nước. Khối đã rối sẵn? Cứ giữ nguyên, bước nào cũng dạy đủ các trường hợp.

Ở bước 7, hai tầng dưới sẽ rối tung lên. Đừng sửa! Đó là lúc bạn sắp xong. Cuối video là bảng 6 công thức để chụp lại, và lý do có những khối không ai giải nổi.

🔀 Chuỗi xáo trong video (vàng trên, đỏ trước):
R2 U F' R2 F2 L2 D R2 L U L' R2 U' L F2 R' F' U D' R2
R = mặt phải, L = trái, U = trên, D = dưới, F = trước. Chữ cái đứng một mình: xoay mặt đó một phần tư vòng theo chiều kim đồng hồ khi nhìn thẳng vào mặt đó; có dấu ' : xoay ngược lại; số 2: xoay nửa vòng.

🧩 6 công thức
- Vòng nhỏ (bước 2): R U R' U'
- Sang phải / sang trái (bước 3): U R U' R' U' F' U F / U' L' U L U F U' F'
- Bánh mì kẹp (bước 4): F R U R' U' F'
- Khớp cạnh (bước 5): R U R' U R U2 R' U
- Đổi góc (bước 6): U R U' L' U R' U' L
- Vòng dưới (bước 7): R' D' R D

⏱️ CHAPTERS
00:00 Người làm ra Rubik cũng từng bí
00:36 Làm quen: viên tâm, cạnh, góc, cách cầm, nước xoay
02:41 Xáo khối giống hệt video (20 nước)
04:00 Bước 1: Bông hoa và dấu cộng trắng
06:24 Bước 2: Góc trắng, xong tầng 1
08:15 Bước 3: Tầng giữa
10:32 Bước 4: Dấu cộng vàng
11:38 Bước 5: Khớp cạnh vàng
12:50 Bước 6: Đưa góc vàng về đúng chỗ
14:02 Bước 7: Xoay góc vàng (đừng sửa vội!)
16:08 Khối không giải được và bảng 6 công thức

📚 Nguồn tham khảo
- Guinness World Records; Wikipedia "Rubik's Cube": Ernő Rubik làm ra khối năm 1974, lần đầu mất khoảng một tháng mới giải lại được
- cube20.org (T. Rokicki, H. Kociemba, M. Davidson, J. Dethridge, 2010): mọi khối Rubik đều giải được trong 20 nước hoặc ít hơn
- cube20.org; Wikipedia "Rubik's Cube group": số trạng thái của khối, từ đó tính ra chỉ 1 trong 12 cách lắp bừa là giải được
- Phương pháp 7 bước theo tầng cho người mới: mọi công thức, trường hợp và chuỗi giải trong video đã được kiểm lại bằng máy mô phỏng

🎵 Nhạc & hình ảnh
- Khối Rubik 3D và mọi nước xoay trong video dựng bằng mã theo đúng chuỗi xáo và lời giải ở trên.
- 2 ảnh bối cảnh (bàn làm việc, phòng máy) tự tạo bằng AI (ChatGPT image), không có người thật.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng AI (ElevenLabs).

Giải xong lần đầu? Viết vào bình luận bạn mất bao lâu, rồi xáo lại 20 nước ở trên và thử tự giải lần hai mà không cần nhìn video. Thấy dễ hiểu thì đăng ký kênh Mèo Ham Học nhé!

#CachGiaiRubik #Rubik3x3 #HuongDanGiaiRubik #MeoHamHoc
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
cách giải rubik 3x3, cach giai rubik 3x3, cách giải rubik 3x3 cho người mới bắt đầu, hướng dẫn giải rubik 3x3, huong dan giai rubik, giải rubik 7 bước, công thức rubik 3x3, cách xoay rubik 3x3, cách giải rubik dễ nhất, giải rubik tầng 1, giải rubik tầng 2, giải rubik tầng 3, bông hoa rubik, rubik 3x3, rubic 3x3, giải rubic, rubik cho người mới, Ernő Rubik
```

## 6. Bình luận ghim (tùy chọn)

> Lúc hai tầng dưới rối tung ở bước 7, bạn có lỡ tay sửa không, hay đủ bình tĩnh làm tiếp vòng dưới đến khi khối tự lành? Ghi kèm thời gian giải lần đầu của bạn nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **có** — giọng đọc TTS (brief `voice: tts`, ElevenLabs Tony Hoang), 2 ảnh bối cảnh, nhạc và hiệu ứng tạo bằng AI (giống cách khai báo của các tập trước).
- [x] "Dành cho trẻ em": **không** (brief: video dạy kỹ năng cho mọi lứa tuổi, không làm riêng cho trẻ em) — chủ kênh xác nhận lại khi upload.
- [ ] Quảng cáo trả phí / tài trợ: **không** (brief không có tài trợ) — chủ kênh xác nhận.
- [x] Tiêu đề & thumbnail đúng với nội dung video: "7 bước, 6 công thức" (7 chương bước + bảng B97), "người làm ra nó cũng từng bí" (B01, B94 — F1, F2), "tầng dưới rối tung mới là sắp xong" (B89), "bí cả tháng" (F2: ít nhất một tháng); khối trong ảnh bìa 2 là một trạng thái có thật trên đường giải của video.
- [x] Đã ghi nguồn mọi số liệu dùng trong kịch bản (F1, F2, F4, F5, F8; F9–F11 là số máy tính) và giấy phép mọi asset (storyboard `asset.source_license`).
- **Câu kêu gọi cuối mô tả** đổi riêng cho tập này (ngoại lệ ở G0, chốt ở G5): mời bình luận thời gian giải + xáo lại giải lần hai, thay cho câu mặc định về chuỗi lịch sử Việt Nam.
