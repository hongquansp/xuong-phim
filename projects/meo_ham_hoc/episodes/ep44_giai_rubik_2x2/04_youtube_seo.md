---
ep_id: ep44_giai_rubik_2x2
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-19
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-19), nguyên văn: \"ok\" — trả lời câu hỏi: \"Anh/chị duyệt G5 cho gói đăng tập Rubik 2x2 với tiêu đề số mấy (1, 2 hay 3) và ảnh bìa số mấy (1, 2 hay 3), và xác nhận khai báo 'Dành cho trẻ em: không' không?\". Câu trả lời không ghi số → Claude hiểu là theo đề xuất trong báo cáo: tiêu đề 2 + ảnh bìa 1 (\"DỄ HƠN 3X3\"), Dành cho trẻ em: không. Chủ kênh nói số khác thì đổi chosen_title / chosen_thumbnail."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 2             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-19
---

# Gói xuất bản YouTube — ep44_giai_rubik_2x2

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** G0–G4 chủ kênh đã duyệt (G4 = bản nháp v2, 2026-12-19); `03_storyboard.json` 87 cảnh, `timing_source: measured`, 19.949 khung = 11:04; CHAPTERS do máy tính (`studio.mjs chapters`) — 8 mốc, giữ nguyên giờ, chỉ viết lại tên chương cho dễ tìm. Từ khóa lấy từ hồ sơ G1 mục B7; số liệu chỉ dùng F1, F8, F9, F13, F14 (F12 chỉ dùng để chọn trường hợp dạy, không nêu số trong mô tả).

## 1. Định vị
- **Từ khóa chính:** cách giải rubik 2x2 (brief `main_keyword`)
- **Từ khóa phụ:** hướng dẫn giải rubik 2x2 · giải rubik 2x2 cho người mới · công thức rubik 2x2 · giải rubik 2x2 dễ nhất · giải rubik 2x2 3 bước · rubik 2x2x2 · biến thể không dấu và viết sai "rubic 2x2" (hồ sơ G1 mục B7)
- **Ý định tìm kiếm của người xem:** người đang cầm khối 2x2 (mới mua, được tặng, hoặc lỡ xáo rối) gõ "cách giải rubik 2x2" để **làm theo ngay**; một nhóm khác đã giải được 3x3 (có thể từ video 3x3 của kênh) muốn biết 2x2 khác gì. Điểm vướng lớn nhất: khối 2x2 không có viên tâm nên không biết "mặt đỏ là mặt nào".
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): khối 2x2 chỉ là 8 viên góc của khối 3x3 — lấy một góc làm mốc, xáo cùng video rồi giải cùng từng nước, 3 bước, 3 công thức là xong.
- **Điểm khác các video đã có** (animvn, Mind Factory — hồ sơ G1, không nhắc tên, không chép câu): hình khối 3x3 rụng viên thành 2x2 ngay giây đầu; xáo khối giống hệt video (9 nước) rồi giải cùng từng nước; góc đứng yên suốt 9 nước xáo làm góc mốc; hình kiểm tra cuối mỗi bước; cách nhận ra khối không ai giải nổi. Tiêu đề kiểu "3 bước, 3 công thức" thì đối thủ đã dùng → phần khác biệt phải nằm ở ảnh bìa.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Cách giải Rubik 2x2: nó nằm sẵn trong khối 3x3
```
- Số ký tự: 46 · Từ khóa ở nửa đầu: có (ký tự 1–19) · Rủi ro: thấp — đúng câu mở B01–B02 và dữ kiện [F1][F14] (8 viên góc của khối 3x3, dùng lại 3 công thức xếp góc). Người chưa từng chơi 3x3 có thể thấy câu này không dành cho mình → hợp làm phương án thử.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Cách giải Rubik 2x2 cho người mới: 3 bước, 3 công thức
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có, kèm luôn từ khóa phụ "cho người mới" · Rủi ro: thấp về độ đúng (3 chương bước, bảng 3 công thức B53 — [F8]); rủi ro trung bình về độ nổi bật: hai video đối thủ cũng hứa "3 công thức". Bù lại, tiêu đề đi cùng một mẫu với video 3x3 của kênh ("…cho người mới: 7 bước, 6 công thức") — người đã xem tập đó nhận ra ngay là cùng loạt.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Cách giải Rubik 2x2: mặt trắng rối tung là sắp xong
```
- Số ký tự: 51 · Từ khóa ở nửa đầu: có · Rủi ro: trung bình thấp — đúng khoảnh khắc mạnh nhất (B04 hứa trước, B45 "Đừng sửa!", B48 mặt trắng lành lại); nhắm đúng người đã thử giải rồi bỏ dở ở bước cuối. Người mới hoàn toàn chưa biết "mặt trắng" là bước nào → không hợp làm tiêu đề chính.

**Đề xuất:** phương án 2 đi cặp với thumbnail 1 — video hướng dẫn sống nhờ tìm kiếm, tiêu đề 2 khớp nguyên cụm người ta gõ ("cách giải rubik 2x2 cho người mới"), nói rõ cái giá phải bỏ ra, và nối loạt với video 3x3 (khung đề xuất bên cạnh dễ đẩy hai video cho nhau). · **Kế hoạch thử A/B** (nếu kênh có *Thử nghiệm & so sánh*): thử 3 ảnh bìa với tiêu đề 2; sau khoảng 500 lượt hiển thị mà tỉ lệ bấm dưới 2% thì đổi sang tiêu đề 1 + ảnh bìa 3 (luật kênh mục 6.6).

## 3. Ba ý tưởng thumbnail

> Cả 3 khối Rubik trong ảnh bìa **dựng bằng mã** (cùng khuôn `rubik_cube` của video, `assets/_cong_cu/nen_bia44.cjs` → `assets/thumbnails/nen_N.png`) — không để AI vẽ khối (AI hay vẽ sai số ô, sai màu đối diện). Chữ ghép bằng font thật (`render.mjs --thumbs`). Không tốn hạn mức vẽ ảnh.

### Thumbnail 1 (đi cặp với tiêu đề 2)
```yt-thumb-text
DỄ HƠN
3X3
```
- **Chủ thể & cảm xúc:** khối 2x2 đã giải xong, to, sáng, đúng màu chuẩn của video (vàng trên, đỏ trước, xanh lá phải) trên nền tối — "khối nhỏ, dễ hơn, mình làm được"; người từng thấy 3x3 khó sẽ muốn bấm.
- **Bố cục** (16:9, 1280×720): chữ 2 dòng ở nửa trái; khối chiếm nửa phải, tâm x ≈ 0,72; góc dưới phải để trống (nhãn thời lượng).
- **Màu & tương phản:** 3 màu khối rực trên nền xanh đen; chữ trắng + dòng cuối màu nhấn, viền đen dày.
- **Phác thảo:**
  ```
  +------------------------------+
  | DỄ HƠN          ▦▦            |
  | 3X3             ▦▦ (khối 2x2  |
  |                     đã giải)  |
  |                       [trống] |
  +------------------------------+
  ```
- **Đúng với video:** 3 bước, 3 công thức so với 7 bước, 6 công thức của khối 3x3 (B10, B54 — [F14]).
- **Nền/chủ thể:** `assets/thumbnails/nen_1.png` (khối nguyên màu, dựng bằng mã).

### Thumbnail 2 (đi cặp với tiêu đề 3)
```yt-thumb-text
ĐỪNG SỬA!
```
- **Chủ thể & cảm xúc:** khối ở đúng lúc "Đừng sửa!" của video (bước 3, góc đầu tiên vừa xong 4 lượt vòng dưới — cảnh S073): mặt trên gần hết vàng nhưng tầng dưới lộ ô trắng lẫn đỏ, cam — người từng bỏ dở sẽ nhận ra ngay cảnh "tưởng hỏng hết".
- **Bố cục:** khối nửa trái (x ≈ 0,31), chữ bên phải; góc dưới phải chỉ có nền tối.
- **Màu & tương phản:** mặt vàng đối lập với các ô lẫn màu bên dưới; chữ trắng/màu nhấn viền đen.
- **Phác thảo:**
  ```
  +------------------------------+
  |  ▦▦ (mặt vàng)    ĐỪNG SỬA!   |
  |  ▧▦ (tầng dưới rối)           |
  |                       [trống] |
  +------------------------------+
  ```
- **Nền/chủ thể:** `assets/thumbnails/nen_2.png` (chuỗi xáo X1 + lời giải tới bước 3 + 4 lượt `R' D' R D`, dựng bằng mã).

### Thumbnail 3 (đi cặp với tiêu đề 1)
```yt-thumb-text
CHỈ 8
VIÊN GÓC
```
- **Chủ thể & cảm xúc:** khối 3x3 tách rời từng viên: 8 viên góc giữ màu, viền sáng; 12 viên cạnh và 6 viên tâm tô xám — "à, 2x2 là chừng này thôi"; tò mò cho người đã biết 3x3.
- **Bố cục:** chữ 2 dòng bên trái (cỡ chữ 128 — `--size 128` — để "VIÊN GÓC" nằm một dòng; cỡ tự tính làm rớt thành 3 dòng và dấu sắc chữ "GÓC" chạm đáy chữ "VIÊN" thành "VIỆN"); khối nửa phải, tâm x ≈ 0,78, thu nhỏ để không chạm chữ; góc dưới phải để trống.
- **Màu & tương phản:** 8 viên góc vàng/đỏ/xanh lá nổi trên đám viên xám; chữ trắng/màu nhấn viền đen.
- **Phác thảo:**
  ```
  +------------------------------+
  | CHỈ 8        ▣ ▫ ▣            |
  | VIÊN GÓC     ▫ ▫ ▫ (3x3 tách, |
  |              ▣ ▫ ▣  8 góc     |
  |                    sáng)      |
  +------------------------------+
  ```
- **Đúng với video:** cảnh mở B01 (tháo viên cạnh, viên tâm) và B05 (8 viên góc, không viên tâm — [F1]).
- **Nền/chủ thể:** `assets/thumbnails/nen_3.png` (khối 3x3 nguyên màu tách rời, tô xám viên cạnh + tâm, dựng bằng mã).

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Cách giải Rubik 2x2 cho người mới: 3 bước, 3 công thức, xáo cùng video rồi giải cùng từng nước.
Cuối mỗi bước có hình để tự kiểm tra.

Khối 2x2 chính là 8 viên góc của khối 3x3: tháo hết viên cạnh, viên tâm ra là thấy. Không có viên tâm giữ màu cho từng mặt, nên ta lấy một góc làm mốc, rồi giải trong 3 bước bằng đúng 3 công thức xếp góc của khối lớn.

Khối còn nguyên màu? Cầm vàng trên, đỏ trước, xanh lá bên phải, rồi xáo cùng video 9 nước (chương 01:41): khối trong tay bạn sẽ giống hệt khối trên màn hình, và cả 3 bước bạn làm theo đúng từng nước. Khối đã rối sẵn? Cứ giữ nguyên, nhảy tới chương góc mốc (02:42), bước nào cũng dạy đủ các trường hợp.

Ở bước 3, mặt trắng vừa làm xong sẽ rối tung lên. Đừng sửa! Đó là lúc bạn sắp xong. Cuối video là bảng 3 công thức để chụp lại, và cách nhận ra một khối không ai giải nổi.

🔀 Chuỗi xáo trong video (vàng trên, đỏ trước, xanh lá bên phải):
R U' F2 R2 F2 U2 F' R2 F'
R = mặt phải, L = trái, U = trên, D = dưới, F = trước. Chữ cái đứng một mình: xoay mặt đó một phần tư vòng theo chiều kim đồng hồ khi nhìn thẳng vào mặt đó; có dấu ' : xoay ngược lại; số 2: xoay nửa vòng.

🧩 3 công thức
- Vòng nhỏ (bước 1): R U R' U'
- Đổi góc (bước 2): U R U' L' U R' U' L
- Vòng dưới (bước 3): R' D' R D

⏱️ CHAPTERS
00:00 Khối 2x2 nằm sẵn trong khối 3x3
00:34 Làm quen: 8 viên góc, tên các nước
01:41 Xáo khối giống hệt video (9 nước)
02:42 Góc mốc thay cho viên tâm
03:25 Bước 1: Mặt trắng (vòng nhỏ)
06:04 Bước 2: Góc vàng về đúng chỗ
07:59 Bước 3: Xoay góc vàng (đừng sửa vội!)
10:15 Khối không giải được và 3 công thức

📚 Nguồn tham khảo
- Wikipedia "Pocket Cube": khối 2x2 có 8 viên, viên nào cũng là viên góc, không có viên tâm
- Phương pháp 3 bước theo tầng cho người mới: mọi công thức, trường hợp và chuỗi giải trong video đã được kiểm lại bằng máy mô phỏng (3 công thức giải xong toàn bộ 200.000 khối xáo ngẫu nhiên; xáo bằng ba mặt phải, trên, trước thì góc sau–trái–dưới không rời chỗ; khối bị vặn lệch đúng một góc thì không cách xoay nào sửa được)
- 3 công thức dùng chung với bài giải khối 3x3 của kênh: https://youtu.be/EfamrJ-6KHw

🎵 Nhạc & hình ảnh
- Khối Rubik 3D và mọi nước xoay trong video dựng bằng mã theo đúng chuỗi xáo và lời giải ở trên.
- 1 ảnh minh họa (bàn tròn nhìn từ trên) tự tạo bằng AI (ChatGPT image), không có người thật.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng AI (ElevenLabs).

Giải xong rồi? Viết vào bình luận bạn mất bao lâu. Bạn đã có 3 trong 6 công thức của khối 3x3: học thêm 3 nữa là giải được khối lớn 👉 https://youtu.be/EfamrJ-6KHw
Thấy dễ hiểu thì đăng ký kênh Mèo Ham Học nhé!

#CachGiaiRubik #Rubik2x2 #HuongDanGiaiRubik #MeoHamHoc
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
cách giải rubik 2x2, cach giai rubik 2x2, hướng dẫn giải rubik 2x2, giải rubik 2x2 cho người mới, công thức rubik 2x2, giải rubik 2x2 dễ nhất, giải rubik 2x2 3 bước, rubik 2x2, rubik 2x2x2, rubic 2x2, giai rubik 2x2, cách giải rubik 2x2 tầng 2, rubik cho người mới, pocket cube, cách giải rubik
```

## 6. Bình luận ghim (tùy chọn)

> Giải xong khối 2x2 là bạn đã có 3 trong 6 công thức của khối 3x3. Vậy người mới nên giải 2x2 trước rồi mới lên 3x3, hay vào thẳng 3x3 luôn cho nhanh? Bạn chọn đường nào — ghi kèm thời gian giải 2x2 lần đầu của bạn nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **có** — giọng đọc TTS (brief `voice: tts`, ElevenLabs Tony Hoang), 1 ảnh minh họa, nhạc và hiệu ứng tạo bằng AI (giống cách khai báo của các tập trước).
- [x] "Dành cho trẻ em": **không** (brief: video dạy kỹ năng cho mọi lứa tuổi, không làm riêng cho trẻ em) — chủ kênh xác nhận khi duyệt G5 (2026-12-19).
- [ ] Quảng cáo trả phí / tài trợ: **không** (brief không có tài trợ) — chủ kênh xác nhận.
- [x] Tiêu đề & thumbnail đúng với nội dung video: "3 bước, 3 công thức" (3 chương bước + bảng B53 — F8), "nằm sẵn trong khối 3x3" (B01, B10 — F1, F14), "mặt trắng rối tung là sắp xong" (B04, B45–B48), "dễ hơn 3x3" (3 bước/3 công thức so với 7 bước/6 công thức — B10, B54, F14), "chỉ 8 viên góc" (B01, B05 — F1); khối trong ảnh bìa 2 là một trạng thái có thật trên đường giải của video (cảnh S073).
- [x] Đã ghi nguồn mọi số liệu dùng trong kịch bản (F1, F9 — Wikipedia; F7–F13 — máy mô phỏng của kênh; F14 — bài 3x3 của kênh) và giấy phép mọi asset (storyboard `asset.source_license`).
- **Câu kêu gọi cuối mô tả** đổi riêng cho tập này (ngoại lệ ở G0, chốt ở G5): mời bình luận thời gian giải + trỏ sang video 3x3, thay cho câu mặc định của kênh. Màn hình kết thúc (~15 giây cuối) gắn video 3x3; sau khi đăng, gắn video này vào màn hình kết thúc của ep32 và danh sách phát "Rubik cho người mới" (brief mục 7).
