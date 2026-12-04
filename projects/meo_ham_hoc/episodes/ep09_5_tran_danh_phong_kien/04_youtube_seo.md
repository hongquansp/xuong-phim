---
ep_id: ep09_5_tran_danh_phong_kien
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-01
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep09 2026-12-01 (Claude ghi): 'Làm tiếp 1 video dài nữa nhé. Video về 5 trận đánh hoành tráng nhất lịch sử Việt Nam thời phong kiến' + chọn 'Ủy quyền toàn bộ'. Claude chọn tiêu đề 1 + chữ thumbnail 1 ('MƯU KẾ KHÔNG NGỜ'); ảnh bìa Claude dựng trên nền T59 (5 vị tướng) thay cho prompt gợi ý — renders/ep09_5_tran_danh_phong_kien_thumb.jpg 1280×720, 397 KB. Sửa: tên Short ep05 (không phải 'Trận Chi Lăng – Đông Quan'), điền link thật ep02/ep04/ep05; chapters cập nhật theo bản cuối (03:56, 05:10, 06:39). Link ep08 để [LINK] — điền sau khi ep08 lên sóng."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-01
---

# Gói xuất bản YouTube — ep09_5_tran_danh_phong_kien

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` có `gate_status: approved`; `03_storyboard.json` có `gate.status: approved`, `timing_source: measured`, định dạng `long` 16:9 (`12801` khung = `426,7` giây / 7 phút 7 giây — cập nhật sau nháp v2); đã nhận đủ 8 mốc `CHAPTERS (máy tính)`.

## 1. Định vị
- **Từ khóa chính:** `trận đánh lịch sử Việt Nam`
- **Từ khóa phụ:** `5 trận đánh thời phong kiến`, `trận Bạch Đằng 938 1288`, `trận Như Nguyệt 1077`, `trận Chi Lăng Xương Giang 1427`, `trận Ngọc Hồi Đống Đa 1789`
- **Ý định tìm kiếm của người xem:** Khán giả Việt Nam (theo số liệu kênh ep02: nam 74%, 25–44 tuổi 79%, Việt Nam 97%, 35% xem trên TV; cùng người xem chuỗi Shorts lịch sử của Mèo Ham Học) muốn xem một video dài mạch lạc, giàu hình ảnh về các trận đánh lớn thời phong kiến Việt Nam: hiểu cách 5 triều đại đánh bại 5 đội quân phương Bắc bằng 5 mưu kế khác nhau, đối chiếu số liệu sử hai phía và tách rõ chỗ nào sử chép, chỗ nào chỉ là tương truyền.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Biết 5 trận đánh lớn thời phong kiến thắng 5 triều đại phương Bắc bằng 5 mưu kế nào, chi tiết nào sử chép hay tương truyền, và điểm chung của cả 5 cách đánh.
- **Cảm xúc kích hoạt chính:** Tò mò chiến lược (làm sao thắng 5 triều đại lớn hơn bằng 5 cái bẫy khác nhau), bất ngờ trước những chi tiết ít biết có kiểm chứng (bẫy sông Bạch Đằng lặp lại sau 350 năm, thành Xương Giang đã mất trước khi viện binh tới), và tự hào chừng mực.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
5 trận đánh lịch sử Việt Nam: 5 triều đại thua vì đâu?
```
- Số ký tự: **54** · Từ khóa ở nửa đầu: **có** (ký tự 2–28/54) · Rủi ro: Thấp — video mở đầu bằng đúng 5 triều đại phương Bắc đều gặp một trận thua buộc phải rút quân (`B01–B02`) và giải thích nguyên nhân qua 5 mưu kế; không hứa "xếp hạng" hay "lớn nhất".

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
5 trận đánh lịch sử Việt Nam: 7 phút hiểu rõ 5 mưu kế
```
- Số ký tự: **53** · Từ khóa ở nửa đầu: **có** (ký tự 2–28/53) · Rủi ro: Thấp — video dài thực tế 7 phút 7 giây và đi trọn 5 mưu kế cùng phần tổng kết; rủi ro nhẹ là cảm giác hơi giống video tóm tắt bài học nếu không đi kèm thumbnail gợi tính đối chiếu sử liệu.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Trận đánh lịch sử Việt Nam: Đánh vào chỗ địch thấy an toàn
```
- Số ký tự: **58** · Từ khóa ở nửa đầu: **có** (ký tự 0–26/58) · Rủi ro: Thấp — trái với suy nghĩ thông thường là đánh vào điểm yếu, tiêu đề bám đúng điểm chung kết luận của kịch bản (`B67`: đánh vào đúng thứ đối phương tin là an toàn nhất); lưu ý `B67` ghi rõ đây là nhận định tổng hợp của kênh chứ không phải câu trích sử liệu.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì tạo khoảng trống thông tin ngay lập tức cho khán giả trang chủ và TV (35% tệp kênh), giữ từ khóa chính ở ngay đầu câu, không lặp chữ với thumbnail (`MƯU KẾ KHÔNG NGỜ`), và dẫn tự nhiên sang chuỗi Shorts từng trận. · **Kế hoạch thử A/B:** Nếu kênh bật tính năng *Thử nghiệm & so sánh*, chạy thử **Cặp A (Tiêu đề 1 + Thumbnail 1)** đối đầu **Cặp B (Tiêu đề 3 + Thumbnail 3)** trong 48–72 giờ đầu để đo xem khán giả phản hồi mạnh hơn với câu hỏi "5 triều đại thua vì đâu?" hay góc nhìn phản trực giác "đánh vào chỗ địch thấy an toàn".

## 3. Ba ý tưởng thumbnail

### Thumbnail 1 (đi cặp với tiêu đề 1 — Đề xuất chính)
```yt-thumb-text
MƯU KẾ KHÔNG NGỜ
```
- **Chủ thể & cảm xúc:** Một vị tướng Việt chibi phong cách tranh dân gian Đông Hồ 2D (áo giáp đỏ son viền vàng hòe, thần thái điềm tĩnh, tự tin) đứng trên mũi thuyền gỗ nhìn ra cửa sông nơi hàng cọc gỗ nhọn nhô lên từ dòng nước rút, khóa chặt những chiến thuyền xám thép – tím than nghiêng ngả phía xa (không cờ có hình, không máu me) — chiếm ~45–50% khung bên phải.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Khổ 16:9 (`1280×720`). Chữ `MƯU KẾ` / `KHÔNG NGỜ` (4 từ, 2 dòng) đặt ở vùng 1/3 trên bên trái trên nền trời xanh chàm thoáng; chủ thể tướng Việt trên mũi thuyền chiếm vùng 1/3 phải – giữa; góc dưới phải để mặt nước chàm tối, trống chi tiết cho nhãn thời lượng `07:07`.
- **Màu & tương phản:** Ba màu chính tương phản mạnh ở cỡ nhỏ `168×94 px`: nền trời & mặt nước **xanh chàm thẫm**, áo giáp chủ thể **đỏ son** viền **vàng hòe**, chữ **vàng hòe / trắng ngà** có viền nâu đen dày và bóng đổ cứng.
- **Phác thảo:**
  ```
  +--------------------------------------------------+
  |  [ MƯU KẾ    ]               _                   |
  |  [ KHÔNG NGỜ ]             (o_o)  Tướng Việt     |
  |                           /|===|\ trên mũi thuyền|
  |      thuyền địch xám     /=======\               |
  |     nghiêng giữa cọc    ~~~~~~~~~~~              |
  |     ~~~~~~~~~~~ mặt nước chàm tối       [07:07]  |
  +--------------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Wide 16:9 composition in Vietnamese Dong Ho woodblock folk print style: on the right third, a calm dignified chibi Vietnamese historical general (2.5 heads tall, rice-grain shaped head, matte warm tan skin, small black oval eyes, soft vermilion cheek blush, no nose) wearing a black helmet with gold trim and vermilion scale armor with pagoda-yellow borders stands on a wooden boat prow; in the midground left, receding indigo river tide reveals rows of plain wooden stakes trapping tilted steel-grey enemy warships with dark-purple trim (no emblems, no flags with symbols); keep the upper-left dark indigo sky clean and open for text placement, and keep the bottom-right water corner dark and uncluttered. Flat 2D vector illustration, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, speckled shell-white paper grain, no gradients, no text, no letters, no numbers, no watermark, no logo, no realistic people.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
SỬ CHÉP HAY TRUYỀN?
```
- **Chủ thể & cảm xúc:** Cận cảnh một chiếc bàn cân gỗ cổ (chiếm ~50% khung ở vùng giữa – phải): một đĩa cân chất đầy tượng lính đất sét xám thép nhỏ, đĩa còn lại đặt một cuộn sử mở (không chữ) cùng mô hình cọc gỗ và thành đất nhỏ tỏa ánh vàng hòe khiến cán cân nghiêng hẳn về phía mưu kế — gợi không khí đối chiếu sử liệu khách quan (tương ứng cảnh `B07`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Khổ 16:9 (`1280×720`). Chữ `SỬ CHÉP` / `HAY TRUYỀN?` (4 từ, 2 dòng) đặt ở 1/3 trên bên trái; bàn cân gỗ nằm ở trung tâm lệch phải; góc dưới phải chừa mặt bàn tối, trống cho nhãn `07:07`.
- **Màu & tương phản:** Nền **xanh chàm thẫm**, cuộn sử **trắng ngà**, ánh nổi **vàng hòe** và **đỏ son trầm**; chữ **trắng ngà / vàng hòe** viền nâu đen dày.
- **Phác thảo:**
  ```
  +--------------------------------------------------+
  |  [ SỬ CHÉP     ]            |                    |
  |  [ HAY TRUYỀN? ]       .----+----.               |
  |                       /           \              |
  |                  [tượng lính]   [cọc & thành]    |
  |                                   (nghiêng xuống)|
  |  mặt bàn gỗ tối                         [07:07]  |
  +--------------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Wide 16:9 flat 2D folk-art still life on the center-right: a traditional wooden balance scale resting on a dark-indigo table; the left raised pan is piled high with tiny steel-grey clay soldier figurines, while the right lowered pan holds a blank ivory scroll topped with miniature wooden river stakes and a small earthen fortress glowing warmly in pagoda-yellow; keep the upper-left third clean dark-indigo negative space for text and keep the bottom-right corner dark and empty. Flat 2D vector art inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with one cel-shade layer, warm speckled paper grain, no text, no writing, no Chinese characters, no people, no watermark, no logo.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
5 ĐÒN BẤT NGỜ
```
- **Chủ thể & cảm xúc:** Một chiếc mũ trụ sắt xám thép viền tím than cỡ lớn nằm nghiêng sắp đổ trên chiếu cói (chiếm ~45% khung bên phải), phía sau là vòng cung gồm 5 biểu tượng dân gian tối giản (sóng nước, mũi tên, cọc gỗ, tường thành, bánh chưng) phát sáng vàng hòe trên nền chàm tối — biểu tượng hóa sự sụp đổ bất ngờ của 5 đạo quân xâm lược.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Khổ 16:9 (`1280×720`). Chữ `5 ĐÒN` / `BẤT NGỜ` (4 từ, 2 dòng) ở 1/3 trên trái; chiếc mũ trụ nghiêng và vòng cung 5 biểu tượng ở 1/3 phải – giữa; góc dưới phải tối và trống cho nhãn `07:07`.
- **Màu & tương phản:** Nền **xanh chàm tối**, mũ trụ **xám thép sáng**, biểu tượng **vàng hòe** điểm **đỏ son**; chữ **vàng hòe** viền nâu đen dày.
- **Phác thảo:**
  ```
  +--------------------------------------------------+
  |  [ 5 ĐÒN   ]             ( ) ( ) ( )             |
  |  [ BẤT NGỜ ]           (   biểu tượng  )         |
  |                           _.-"""-._              |
  |                          /  MŨ TRỤ \ (nghiêng)   |
  |                          \___xám___/             |
  |  chiếu cói & nền tối                    [07:07]  |
  +--------------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Wide 16:9 dramatic folk-art still life on the right half: one large empty steel-grey historical helmet with dark-purple trim tipping sideways on a woven bamboo mat, framed behind by an arc of five simple glowing pagoda-yellow folk-art icons (a curling wave, an arrow, a wooden stake, a small citadel wall, a square rice cake) against a deep dark-indigo background; leave clean dark-indigo space in the upper-left third for title placement and keep the bottom-right corner dark and uncluttered. Flat 2D vector illustration inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with one cel-shade layer, speckled paper grain, no text, no letters, no numbers, no people, no flags, no watermark, no logo.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
5 trận đánh lịch sử Việt Nam thời phong kiến: người Việt thắng 5 triều đại
phương Bắc bằng 5 mưu kế nào, đâu là sử chép hay tương truyền?

Từ Nam Hán (938), Tống (1077), Nguyên (1288), Minh (1427) đến Thanh (1789), năm triều đại phương Bắc đều gặp một trận đánh quyết định buộc họ phải rút quân về nước. Vì quân số sử cũ hai bên chép rất khác nhau (như 15 vạn theo Đại Việt sử ký toàn thư vs 12 vạn theo Minh sử năm 1427; hay 29 vạn theo văn bản Tây Sơn tính cả phu phen vs gần 3 vạn quân chính quy theo hồ sơ nhà Thanh năm 1789), video này không xếp hạng theo số quân mà kể lại 5 mưu kế khác nhau — mỗi lần đều đánh vào đúng chỗ đối phương tin là an toàn nhất.

Trong hơn 7 phút, bạn sẽ cùng bóc tách từng chiến thuật và đối chiếu ranh giới giữa chính sử với tương truyền: cơ chế nhật triều ở cửa sông Bạch Đằng (938 & 1288) cùng dấu tích cọc khảo cổ thế kỷ XIII; bài thơ Nam quốc sơn hà (tương truyền) ở phòng tuyến sông Như Nguyệt 1077; nước cờ hạ trước thành Xương Giang trước khi viện binh Liễu Thăng vào ải Chi Lăng 1427; và cuộc hành quân ăn Tết sớm đánh đồn Ngọc Hồi – Đống Đa năm 1789.

📺 Xem kỹ từng trận trong chuỗi video ngắn của Mèo Ham Học:
- Trận Bạch Đằng: Cắm cọc rồi rút quân để làm gì? — https://youtube.com/shorts/z6UMKRwAvXA
- Nam quốc sơn hà & Trận Như Nguyệt (1077) — [LINK]
- Lê Lợi tha quân Minh: Vì sao thắng rồi còn cấp thuyền ngựa? — https://youtube.com/shorts/xY5Z5GCqPo0
- Quang Trung đại phá quân Thanh: Sao lại ăn Tết trước? — https://youtube.com/shorts/tFbIzf2BrgY

⏱️ CHAPTERS
00:00 Năm triều đại, năm mưu kế bất ngờ
00:45 Bạch Đằng 938: Con nước thành vũ khí
01:39 Như Nguyệt 1077: Đánh trước, giữ sông
02:48 Bạch Đằng 1288: Bẫy cũ sau 350 năm
03:56 Chi Lăng – Xương Giang 1427: Diệt viện
05:10 Ngọc Hồi – Đống Đa 1789: Đánh dịp Tết
06:09 Điểm chung 5 mưu kế & đối chiếu sử
06:39 Tổng kết 5 trận & câu hỏi cho bạn

📚 Nguồn tham khảo
- [F1, F2, F14] Đại Việt sử ký toàn thư (Ngoại kỷ Q.V), Wikipedia "Trận Bạch Đằng (938)"; số liệu nhật triều trạm Hòn Dấu (VJS, GMD) & khảo cổ bãi cọc thế kỷ XIII (Yên Giang, Cao Quỳ — Báo Tiền Phong, VTC News).
- [F3, F4, F16] Việt sử lược, Đại Việt sử ký toàn thư (Bản kỷ Q.III), Tống sử; Wikipedia "Trận Như Nguyệt", "Lý Thường Kiệt", "Nam quốc sơn hà" & Lịch sử Việt Nam Tập I (1971).
- [F5, F17, F20] Đại Việt sử ký toàn thư (Bản kỷ Q.V), Nguyên sử, Bạch Đằng giang phú (Trương Hán Siêu), Wikipedia "Trận Bạch Đằng (1288)".
- [F6, F7, F8, F9, F10, F11, F18] Bình Ngô đại cáo (bản Bùi Kỷ trên Wikisource), Đại Việt sử ký toàn thư (Bản kỷ Q.X), Minh sử; Wikipedia "Trận Chi Lăng – Xương Giang", "Hội thề Đông Quan".
- [F12, F13, F19] Hoàng Lê nhất thống chí (ch. XIX–XX bản Ngô Tất Tố trên Wikisource), Chiếu phát phối hàng binh, Thanh thực lục (khảo cứu Nguyễn Duy Chính, Tạp chí Nghiên cứu và Phát triển), Wikipedia "Trận Ngọc Hồi – Đống Đa".

🎵 Nhạc & hình ảnh
- Hình ảnh minh họa: Tự tạo bằng AI (ChatGPT image qua Codex — kênh sở hữu) theo phong cách tranh dân gian Đông Hồ 2D phẳng, cùng 1 ảnh ghép từ 4 ảnh bìa các tập Short trước của kênh (tự sản xuất — kênh sở hữu).
- Giọng đọc & âm thanh: Giọng đọc tổng hợp bằng AI (ElevenLabs — Tony Hoang); nhạc nền ghép từ nhạc các tập Short cùng chuỗi của kênh và hiệu ứng âm thanh có giấy phép thương mại (ElevenLabs).

Theo bạn, mưu kế nào khó nhất? Hãy bình luận bên dưới và đăng ký Mèo Ham Học để xem thêm các tập lịch sử Việt Nam nhé!

#LichSuVietNam #TranDanhLichSuVietNam #MeoHamHoc #BachDang #NgocHoiDongDa
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
trận đánh lịch sử Việt Nam, tran danh lich su viet nam, 5 trận đánh thời phong kiến, 5 tran danh thoi phong kien, lịch sử Việt Nam phong kiến, lich su viet nam, trận Bạch Đằng 938, trận Bạch Đằng 1288, trận Như Nguyệt 1077, trận Chi Lăng Xương Giang 1427, trận Ngọc Hồi Đống Đa 1789, chiến thuật quân sự Việt Nam, mưu kế đánh giặc phương Bắc, Ngô Quyền Lý Thường Kiệt, Trần Hưng Đạo Lê Lợi Quang Trung, lịch sử Việt Nam, kể chuyện lịch sử, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Theo bạn, trong 5 mưu kế ở video — dùng con nước (938), đánh trước giữ sông (1077), lặp lại bẫy cũ sau khi cắt lương (1288), hạ thành trước khi viện binh tới (1427), hay đánh thần tốc dịp Tết (1789) — mưu kế nào khó thực hiện nhất nếu chỉ cần sai một nhịp?
>
> Xem thêm các tập ngắn kể sâu từng trận của Mèo Ham Học:
> - Cọc Bạch Đằng: https://youtube.com/shorts/z6UMKRwAvXA
> - Nam quốc sơn hà & Trận Như Nguyệt: [LINK]
> - Lê Lợi tha quân Minh: https://youtube.com/shorts/xY5Z5GCqPo0
> - Quang Trung ăn Tết trước: https://youtube.com/shorts/tFbIzf2BrgY

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **có** — lý do: Video sử dụng giọng đọc tổng hợp bằng AI (`voice: tts` — ElevenLabs Tony Hoang) và tranh minh họa 2D phong cách dân gian Đông Hồ tạo bằng AI; dù hình ảnh mang tính cách điệu dân gian (không giả lập ảnh thật), theo quy chuẩn mục 7 `PROJECT_RULES.md`, mục 6 `00_input_brief.md` và thông lệ kênh cho các tập dùng giọng AI + tranh AI, cần bật khai báo nội dung tổng hợp khi upload.
- [x] "Dành cho trẻ em": **Không** (chủ kênh xác nhận — khán giả chính nam 74%, 25–44 tuổi 79%; nội dung giáo dục lịch sử không máu me, không thi thể).
- [x] Quảng cáo trả phí / tài trợ: **không** (chủ kênh xác nhận khi upload).
- [x] Tiêu đề & thumbnail đúng với nội dung video (không hứa xếp hạng/"top 1"/"lớn nhất", không lặp chữ giữa tiêu đề và thumbnail, không vẽ cờ có biểu tượng hay người thật).
- [x] Đã ghi nguồn mọi số liệu (đúng mức mục B11 `01_research_or_dna.md`: không nêu quân số 938, số quân luôn kèm nguồn, bài thơ *Nam quốc sơn hà* ghi rõ *tương truyền*, không dùng các cụm bị đính chính) và giấy phép mọi asset bắt buộc ghi nguồn.
