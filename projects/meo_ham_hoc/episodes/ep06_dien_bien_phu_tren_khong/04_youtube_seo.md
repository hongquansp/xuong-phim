---
ep_id: ep06_dien_bien_phu_tren_khong
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"Duyệt G5, chọn ảnh 1\" — trả lời câu hỏi \"Anh/chị có duyệt G5 ảnh bìa mới của ep06 (file 04_youtube_seo.md, 3 ảnh thumb_1–3) không, và chọn ảnh nào làm ảnh chính (tôi đề xuất ảnh 1, hoặc đưa cả 3 vào Thử nghiệm và so sánh)?\" → ảnh bìa chính: renders/thumbs/thumb_1.jpg (HẠ GỤC / PHÁO ĐÀI BAY). Trả về review 2026-12-17: làm lại 3 ảnh bìa theo rules.md 6.6 (ảnh cũ 1,3% bấm trên 2.001 lần hiện), theo yêu cầu chủ kênh 17/12: \"Làm ảnh bìa ep06 và Short 12 ngày đêm trước\". Tiêu đề, mô tả, tags không đổi. Lần duyệt trước (2026-11-29): Duyệt theo ủy quyền toàn tập của chủ kênh (2026-11-29): \"Làm video dài 12 ngày đêm 1972, ủy quyền toàn bộ (do tôi nhầm lẫn, ý tôii chính là trận Điện biên phủ trên không đó)\" — Claude ghi. Chọn tiêu đề 1 + thumbnail 1 theo đề xuất; Claude đã sửa câu dẫn lời Hồ Chí Minh (ghi rõ nguồn hồi ức Phùng Thế Tài) và cụm 'nhiều sử gia nhận xét'. Chapters khớp bản cuối v2."
produced_by: Antigravity (skill 06)
model: Gemini 4 Carbon (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3 — chủ kênh chọn 2026-12-17
updated: 2026-12-17
---

# Gói xuất bản YouTube — ep06_dien_bien_phu_tren_khong

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` có `gate_status: approved`; `03_storyboard.json` có `gate.status: approved`, `timing_source: measured`, định dạng `long` 16:9 (`11281` khung ≈ `376,033` giây / 6 phút 16 giây); đã nhận đủ 10 mốc `CHAPTERS (máy tính)`.

## 1. Định vị
- **Từ khóa chính:** `Điện Biên Phủ trên không`
- **Từ khóa phụ:** `12 ngày đêm 1972`, `B-52 Hà Nội`, `Chiến dịch Linebacker II`, `cách bắn rơi B-52`, `Hiệp định Paris 1973`
- **Ý định tìm kiếm của người xem:** Khán giả Việt Nam 18–45 tuổi (đặc biệt dịp kỷ niệm 18–29/12 và người xem từ chuỗi Shorts lịch sử của kênh) tìm một video giải thích mạch lạc, trang nghiêm, có đối chiếu nguồn hai phía: vì sao Mỹ đưa máy bay B-52 đánh Hà Nội tháng 12/1972, bộ đội phòng không Việt Nam đã chuẩn bị nhiều năm để bắt B-52 trong nhiễu ra sao, cái giá Hà Nội phải trả, và vì sao một tháng sau Mỹ ký Hiệp định Paris rút quân.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Giải mã 12 ngày đêm "Điện Biên Phủ trên không" tháng 12/1972 — vì sao sức mạnh của máy bay B-52 không khuất phục được một Hà Nội đã chuẩn bị suốt 6 năm và chịu đựng đến cùng, với số liệu ghi rõ từ cả hai phía Việt Nam và Mỹ.
- **Cảm xúc kích hoạt chính:** Tò mò trước nghịch lý lịch sử (đưa vũ khí chiến lược đi ép trên bàn đàm phán nhưng một tháng sau ký hiệp định rút quân), nể phục sự chuẩn bị bền bỉ nhiều năm, và lắng đọng trước mất mát của người dân Hà Nội.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Điện Biên Phủ trên không: Đưa B-52 đi ép, sao Mỹ rút quân?
```
- Số ký tự: **58** · Từ khóa ở nửa đầu: **có** (ký tự 1–24/58) · Rủi ro: Thấp — đặt câu hỏi đúng nghịch lý mở đầu kịch bản (`B01–B02`); trong chương 7 (`B44–B46`), video trình bày sòng phẳng cả lập luận phía Mỹ lẫn nhận định của nhiều sử gia và John Negroponte thay vì kết luận một chiều.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Điện Biên Phủ trên không: 6 phút hiểu rõ 12 ngày đêm 1972
```
- Số ký tự: **57** · Từ khóa ở nửa đầu: **có** (ký tự 1–24/57) · Rủi ro: Thấp — thời lượng thực tế 6 phút 16 giây khớp mức "6 phút"; cần kết hợp chữ thumbnail nhấn mạnh "số liệu hai phía" để tăng độ tò mò trên trang chủ (tránh cảm giác giống bài giảng sách giáo khoa).

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Điện Biên Phủ trên không: Khi màn nhiễu tự tố cáo B-52
```
- Số ký tự: **54** · Từ khóa ở nửa đầu: **có** (ký tự 1–24/54) · Rủi ro: Trung bình nhẹ — cực kỳ hút nhóm khán giả tò mò kỹ thuật quân sự và đúng nguyên văn kịch bản (`B24`: vệt nhiễu dày đặc tố cáo vị trí B-52), nhưng phạm vi tiêu đề hẹp hơn toàn bộ câu chuyện ngoại giao Paris và mất mát của Hà Nội.

**Đề xuất:** **Phương án 1** (đã đăng, giữ nguyên; ảnh bìa làm lại ngày 17/12, xem mục 3). Lý do chọn lúc đầu: đây là video dài 16:9 đầu tiên của kênh, đăng trước dịp kỷ niệm 18–29/12: tiêu đề đánh trúng nghịch lý chiến lược lớn nhất của toàn tập (vừa chứa từ khóa chính `Điện Biên Phủ trên không` ở đầu câu, vừa có `B-52`), còn Thumbnail 1 trả lời nửa câu hỏi bằng góc nhìn "6 NĂM CHUẨN BỊ" mà không lặp bất kỳ từ nào. · **Kế hoạch thử A/B:** Nếu kênh bật tính năng *Thử nghiệm & so sánh*, chạy thử **Cặp A (Tiêu đề 1 + Thumbnail 1)** đối đầu **Cặp B (Tiêu đề 3 + Thumbnail 3)** trong 48–72 giờ đầu để đo xem khán giả trang chủ phản hồi mạnh hơn với nghịch lý chiến lược hay nghịch lý kỹ thuật radar; nếu lưu lượng tìm kiếm dịp 18–29/12 chiếm ưu thế, có thể thử thêm **Tiêu đề 2 + Thumbnail 2**.

## 3. Ba ý tưởng thumbnail (làm lại 2026-12-17)

> **Vì sao làm lại:** ảnh bìa cũ ("6 NĂM CHUẨN BỊ" trên nền đêm xanh đậm, nhiều máy bay nhỏ, chữ giữa khung) được YouTube đưa ra 2.001 lần mà chỉ 1,3% bấm (báo cáo 14/12). Ba ảnh mới theo `rules.md` mục 6.6: **một chủ thể lớn, sáng**, chữ to ≤ 5 từ đặt một bên, không lặp chữ của tiêu đề. Đúng dịp 18–29/12 (54 năm 12 ngày đêm) YouTube sẽ đưa video ra nhiều hơn. Nền vẽ mới bằng Codex (ChatGPT), cùng phong cách tranh Đông Hồ của video, máy bay không phù hiệu, không cờ, không người thật. Ảnh dựng: `renders/thumbs/thumb_1.jpg` … `thumb_3.jpg` (1280×720).
>
> **Cách dùng đề xuất:** đưa cả 3 ảnh vào *Thử nghiệm & so sánh* của YouTube Studio (video → Ảnh thu nhỏ → Thử nghiệm), để YouTube tự chọn ảnh được bấm nhiều nhất. Không dùng được thì chọn ảnh 1.

### Thumbnail 1 (đề xuất chính)
```yt-thumb-text
HẠ GỤC
PHÁO ĐÀI BAY
```
- **Chủ thể & cảm xúc:** một chiếc B-52 tám động cơ khổng lồ (không phù hiệu) vỡ đôi trong quả cầu lửa vàng cam, vệt tên lửa trắng từ dưới bắn lên trúng cánh; cả bầu trời cam rực, dải mái ngói Hà Nội ở mép dưới. Cảm xúc: choáng, hả hê.
- **Khớp với video:** chương "Pháo đài bay" (B11–B13) và các cảnh bắn rơi B-52 (B22, B29). Tiêu đề hỏi "đưa B-52 đi ép, sao Mỹ rút quân?"; ảnh trả lời một nửa: B-52 bị hạ.
- **Bố cục:** chữ bên trái, máy bay chiếm 60% bên phải; góc dưới phải là mái nhà thấp, nhãn thời lượng không che gì.
- **Nền:** `assets/thumbnails/bg_b52_chay.png`.

### Thumbnail 2
```yt-thumb-text
VẠCH NHIỄU
TÌM THÙ
```
- **Chủ thể & cảm xúc:** quả tên lửa trắng lớn rời bệ, lửa vàng trắng và khói cuộn chiếm nửa trái; phía xa, chiếc B-52 bị hai luồng đèn pha bắt giữa các vệt nhiễu. Cảm xúc: hồi hộp, tò mò "làm sao bắn trúng trong nhiễu?".
- **Khớp với video:** B24 "chính vệt nhiễu dày đặc ấy lại tố cáo vị trí B-52 … vạch nhiễu tìm thù".
- **Bố cục:** chữ bên phải, dưới chiếc B-52; tên lửa bên trái.
- **Nền:** `assets/thumbnails/bg_ten_lua.png`.

### Thumbnail 3
```yt-thumb-text
VẪN NẰM
GIỮA PHỐ
```
- **Chủ thể & cảm xúc:** cụm khung và bánh đáp gỉ sét của chiếc B-52 nhô lên giữa một cái hồ nhỏ, quanh là nhà ống, cây hoa, trời xanh, giữa ban ngày. Cảm xúc: lạ, "cái này có thật à?".
- **Khớp với video:** B29 "một chiếc B-52 bị bắn rơi giữa nội thành, xuống hồ Hữu Tiệp … Xác nó vẫn nằm đó đến hôm nay"; B48. Vẽ đúng thứ còn trong hồ (khung, bánh đáp), không vẽ cả chiếc máy bay nguyên vẹn.
- **Bố cục:** chữ bên trái trên nền trời và nước; xác máy bay chiếm 55% bên phải.
- **Nền:** `assets/thumbnails/bg_xac_ho.png`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Điện Biên Phủ trên không tháng 12/1972: vì sao Mỹ đưa B-52 đánh Hà Nội,
Hà Nội chuẩn bị hạ B-52 từ trước ra sao và đã trả cái giá nào?

Cuối năm 1972, sau khi dự thảo Hiệp định Paris tháng 10 lâm vào bế tắc và tối hậu thư 72 giờ trôi qua, không quân Mỹ mở Chiến dịch Linebacker II suốt 12 ngày đêm (18–29/12/1972, tạm ngừng ngày Giáng sinh), huy động khoảng 200 máy bay B-52 với hơn 700 lượt xuất kích (theo sử Mỹ) đánh vào Hà Nội, Hải Phòng. Nhưng Hà Nội đã chuẩn bị từ trước nhiều năm: theo hồi ức của Thượng tướng Phùng Thế Tài (sách Lịch sử bộ đội tên lửa phòng không 1965–2005, NXB QĐND, 2005), từ năm 1967 Chủ tịch Hồ Chí Minh đã dặn: "Sớm muộn đế quốc Mỹ cũng sẽ đưa B-52 ra ném bom Hà Nội, rồi có thua mới chịu thua." Từ tuyến lửa Vĩnh Linh năm 1966 đến cuốn "cẩm nang bìa đỏ", bộ đội tên lửa đã đúc kết cách "vạch nhiễu tìm thù" để bắt mục tiêu ngay giữa màn nhiễu trắng xóa.

Mười hai ngày đêm ấy cũng để lại mất mát nặng nề cho thành phố: rạng sáng 22/12 bom trúng Bệnh viện Bạch Mai làm khoảng 30 người thiệt mạng; đêm 26/12 bom B-52 rải dọc phố Khâm Thiên làm gần 300 người thiệt mạng và 534 ngôi nhà bị phá hủy hoàn toàn; tính chung cả đợt có hơn 1.300 người dân Hà Nội thiệt mạng (số liệu phía Việt Nam). Về kết quả quân sự, đến nay hai bên vẫn công bố những con số khác nhau: phía Việt Nam công bố bắn rơi 81 máy bay, trong đó có 34 B-52; phía Mỹ thừa nhận mất 15 B-52 (một số tài liệu Mỹ ghi 16–17 chiếc). Về lượng bom, sử Mỹ ghi hơn 20.000 tấn, còn tài liệu Việt Nam ghi hơn 36.000 tấn.

Sáng 30/12/1972, Mỹ ngừng ném bom từ vĩ tuyến 20 trở ra; ngày 27/1/1973, Hiệp định Paris được ký kết, Mỹ cam kết rút hết quân khỏi miền Nam Việt Nam trong 60 ngày — bản hiệp định mà nhiều sử gia nhận xét về cơ bản giống bản dự thảo tháng 10. Dù giới sử học vẫn tranh luận về tác động của đợt ném bom, chính John Negroponte — trợ lý của Henry Kissinger năm 1972 — đã nhận xét trong phim tài liệu The Vietnam War (PBS, 2017) rằng phía Mỹ ném bom để đối phương chấp nhận những nhượng bộ của chính Mỹ.

⏱️ CHAPTERS
00:00 Nghịch lý 12 ngày đêm B-52 trên Hà Nội
00:26 Hòa bình trong tầm tay sao lại đổ vỡ?
01:00 Pháo đài bay B-52 và màn nhiễu điện tử
01:24 Sáu năm chuẩn bị và cẩm nang bìa đỏ
02:02 Đêm đầu 18/12 và chiếc B-52 ở Phù Lỗ
02:37 Vạch nhiễu tìm thù bắt B-52 trong đêm
03:36 Mất mát của Hà Nội: Bạch Mai, Khâm Thiên
04:20 Đối chiếu con số công bố của hai phía
04:48 Hiệp định Paris 1973: B-52 ép được ai?
05:35 Vì sao gọi là Điện Biên Phủ trên không

📚 Nguồn tham khảo
- Sách: Nguyễn Minh Tâm (chủ biên), "Hà Nội – Điện Biên Phủ trên không", NXB Quân đội nhân dân, 2008.
- Sách: "Lịch sử bộ đội tên lửa phòng không 1965–2005", NXB Quân đội nhân dân, 2005 (hồi ức Thượng tướng Phùng Thế Tài thuật lại lời dặn năm 1967 của Chủ tịch Hồ Chí Minh; sử Quân chủng Phòng không – Không quân).
- Phim tài liệu: "The Vietnam War" (PBS, 2017 — nhận xét của John Negroponte).
- Sử liệu Không quân Mỹ & chuyên khảo dẫn trong bài: Earl H. Tilford Jr. (1991), James R. McCarthy & George B. Allison (1979), Dorr & Peacock, Marshall L. Michel III, George C. Herring.
- Wikipedia tiếng Việt: "Chiến dịch Linebacker II", "Phố Khâm Thiên"; Wikipedia tiếng Anh: "Operation Linebacker II".

🎵 Nhạc & hình ảnh
- Hình ảnh minh họa: Tự tạo bằng AI (Gemini / Nano Banana 2 qua Antigravity) theo phong cách tranh dân gian Đông Hồ 2D phẳng — kênh sở hữu (nhân vật ẩn danh, hình ảnh tượng trưng, không dựng chân dung người thật).
- Giọng đọc & âm thanh: Giọng đọc tổng hợp bằng AI (ElevenLabs — Tony Hoang); nhạc nền và hiệu ứng âm thanh có giấy phép thương mại (ElevenLabs).

Nếu bạn muốn xem tiếp những trận đánh bên yếu thắng bằng sự chuẩn bị trong lịch sử Việt Nam, các tập về Bạch Đằng, Quang Trung và Lê Lợi đang chờ bạn trên kênh.

#DienBienPhuTrenKhong #12NgayDem #LichSuVietNam #HaNoi1972 #B52
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Điện Biên Phủ trên không, dien bien phu tren khong, Điện Biên Phủ trên không 1972, 12 ngay dem 1972, b52 ha noi, chien dich linebacker 2, 12 ngày đêm 1972, B-52 Hà Nội, Chiến dịch Linebacker II, Hà Nội 12 ngày đêm, Hiệp định Paris 1973, hồ Hữu Tiệp B-52, phố Khâm Thiên 1972, cách bắn rơi B-52, vạch nhiễu tìm thù, tên lửa SAM-2 đánh B-52, vì sao gọi là Điện Biên Phủ trên không, lịch sử Việt Nam, chiến tranh Việt Nam, kể chuyện lịch sử
```

## 6. Bình luận ghim (tùy chọn)

> Trong 12 ngày đêm tháng 12/1972, điều gì để lại cho bạn nhiều suy nghĩ nhất: 6 năm chuẩn bị cuốn "cẩm nang bìa đỏ" trước khi bom rơi, cách bộ đội bắt mục tiêu giữa màn nhiễu trắng xóa, hay sự chịu đựng của người dân Hà Nội ở Bạch Mai, Khâm Thiên? Bạn hãy chia sẻ góc nhìn hoặc ký ức gia đình mình ở phần bình luận nhé.

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **có** — lý do: Video sử dụng giọng đọc tổng hợp bằng AI (`voice: tts` — ElevenLabs Tony Hoang) và tranh minh họa 2D tạo bằng AI để kể lại sự kiện lịch sử hiện đại có thật; bật khai báo nội dung tổng hợp theo quy chuẩn mục 7 `PROJECT_RULES.md` và mục 6 `00_input_brief.md`.
- [x] "Dành cho trẻ em": **Không** (chủ kênh xác nhận). Nội dung chiến tranh hiện đại trình bày ở mức giáo dục, trang nghiêm, không máu me, không giật gân.
- [x] Quảng cáo trả phí / tài trợ: **không** (chủ kênh xác nhận khi upload).
- [x] Tiêu đề & thumbnail đúng với nội dung video (không clickbait sai sự thật, không lặp chữ giữa tiêu đề và thumbnail, không vẽ cờ hay người thật).
- [x] Đã ghi nguồn mọi số liệu (tách bạch rõ số liệu phía Việt Nam và phía Mỹ theo mục B11 `01_research_or_dna.md`) và giấy phép mọi asset bắt buộc ghi nguồn.
