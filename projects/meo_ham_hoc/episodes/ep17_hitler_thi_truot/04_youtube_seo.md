---
ep_id: ep17_hitler_thi_truot
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-10
gate_notes: "Chủ kênh chọn tiêu đề 1 + ảnh bìa 1 và chốt gói đăng trên ứng dụng Xưởng Phim (chế độ đơn giản)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Carbon (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-08
---

# Gói xuất bản YouTube — ep17_hitler_thi_truot

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved` (Chủ kênh, 2026-12-08); `03_storyboard.json` tồn tại với `gate.status: draft` (bản nháp `draft_v3` đã dựng, chờ chủ kênh duyệt G3 — là Short nên không có chapters, gói đăng không phụ thuộc mốc giờ chương), `timing_source: measured` (`1949` khung = `64,97 s`: `1934` khung giọng `64,47 s` + `15` khung giữ cuối `0,50 s`, 38 cảnh, `format: short` 9:16 1080×1920; theo `audio_timing.json`, cụm gây tò mò *"Hitler thi trượt mỹ thuật"* kết thúc ở khung 48 = `1,60 s`, trọn câu mở đầu kết thúc ở khung 70 = `2,33 s`); `CHAPTERS`: không áp dụng (Shorts).
> **Lưu ý kiểm tra tự động:** Phiên chạy headless không thực thi được lệnh shell nên **chưa chạy được** `node _workflows/bin/studio.mjs seo-check` — đã tự đếm từng ký tự và rà theo đúng công thức của `studio.mjs`; Claude sẽ kiểm lại bằng lệnh trước khi trình duyệt G5.

## 1. Định vị
- **Từ khóa chính:** `Hitler thi trượt` (theo `main_keyword` trong `00_input_brief.md`)
- **Từ khóa phụ:** `Hitler trượt mỹ thuật`, `Học viện Mỹ thuật Viên`, `nguyên nhân Thế chiến 2`, `Hòa ước Véc-xai` (`Hòa ước Versailles`), `Thế chiến 1`, `hiệu ứng cánh bướm lịch sử`, `lịch sử thế giới`
- **Ý định tìm kiếm của người xem:** Học sinh THCS–THPT và người trẻ Việt Nam (13–24 tuổi) từng nghe câu đùa trên mạng *"giá mà Hitler thi đỗ mỹ thuật thì đã chẳng có Thế chiến 2"* muốn hiểu nhanh trong khoảng 1 phút: chuyện Adolf Hitler thi trượt Học viện Mỹ thuật Viên năm 1907–1908 thật sự diễn ra thế nào (trượt mấy lần, vì sao trượt, vì sao không học được ngành kiến trúc) và theo sử học, bài thi trượt ấy có phải là nguyên nhân gây ra Thế chiến 2 hay không.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Trả lời câu đùa *"giá ông ta thi đỗ mỹ thuật thì đã chẳng có Thế chiến 2"* bằng câu chuyện thật của hai lần thi trượt tại Học viện Mỹ thuật Viên (1907, 1908) và những biến cố thật sự dẫn tới Thế chiến 2 (Thế chiến 1, Hòa ước Véc-xai và đại khủng hoảng).
- **Cảm xúc kích hoạt chính:** Tò mò pha buồn cười ngay 0–2,3 giây đầu trước chi tiết Hitler thi trượt mỹ thuật *những hai lần* kèm câu đùa quen thuộc trên mạng → khoái chí trước nghịch lý thi hội họa mà sổ chấm ghi *"quá ít đầu người"* và tự bỏ học từ năm 16 tuổi nên mất vé vào Trường Kiến trúc → bất ngờ khi lần thi thứ hai bị loại ngay vòng xét tranh rồi bị chính ông ta lờ đi trong hồi ký → chùng xuống, trang trọng khi mạch phim chuyển sang Thế chiến 1, Hòa ước Véc-xai, đại khủng hoảng 6 triệu người thất nghiệp và 6 năm Thế chiến 2 cướp đi hơn 60 triệu sinh mạng → tỉnh ngộ trước kết luận sử học rằng hội đồng năm ấy không sai, chiến tranh không đến từ một bài thi trượt.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Hitler thi trượt 2 lần: Nếu đỗ thì không có Thế chiến 2?
```
- Số ký tự: 56 · Từ khóa ở nửa đầu: có (`Hitler thi trượt` ở ký tự 1–16) · Rủi ro: Thấp — khớp trực tiếp với hai câu mở đầu của kịch bản B01 (*"Hitler thi trượt mỹ thuật, những hai lần. Người ta đùa: giá ông ta thi đỗ, đã chẳng có Thế chiến hai."*), gợi ngay chi tiết ít người biết (*trượt 2 lần*) và treo đúng câu hỏi lớn nhất `L1` đến câu kết B10 mà không đổ lỗi cho giám khảo hay dùng khung "sai lầm lớn nhất nhân loại".

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Hitler thi trượt: 1 phút hiểu rõ 2 lần rớt và Thế chiến 2
```
- Số ký tự: 57 · Từ khóa ở nửa đầu: có (`Hitler thi trượt` ở ký tự 1–16) · Rủi ro: Thấp — nêu rõ con số thời lượng thực tế (~1 phút cho bản dựng 64,97 giây) và hai nội dung người xem nhận được trọn vẹn (chuyện thật 2 lần rớt ở Viên 1907–1908 và mối liên hệ với Thế chiến 2). Lực kéo tò mò khi lướt Shorts nhẹ hơn một chút so với câu hỏi trực diện ở Phương án 1.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Hitler thi trượt mỹ thuật không phải lý do có Thế chiến 2
```
- Số ký tự: 57 · Từ khóa ở nửa đầu: có (`Hitler thi trượt` ở ký tự 1–16) · Rủi ro: Trung bình thấp — đi ngược câu đùa phổ biến trên mạng xã hội và chuẩn xác về mặt sử học (`[F15]`), kích thích người xem bấm vào để biết *vậy điều gì mới là nguyên nhân thật*; tuy nhiên phương án này hé lộ sớm đáp án có/không của vòng lặp `L1` ngay từ tiêu đề.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** (`BÀI VẼ BỊ LOẠI!`), vì tiêu đề và chữ ảnh bìa không lặp một từ nào của nhau, cùng khóa chặt lời hứa 0–3 giây của cảnh mở `S001–S002` (hai bài thi vẽ bị đánh trượt tại Học viện Mỹ thuật Viên và câu hỏi *"nếu đỗ thì không có Thế chiến 2?"*), giữ nguyên sức hút hài châm biếm ở đầu video lẫn cú bẻ lái sử học ở cuối video, đồng thời hoàn toàn trung lập và không chứa bất kỳ biểu tượng hay gợi ý Đức Quốc xã nào. · **Kế hoạch thử A/B:** Nếu kênh bật *Thử nghiệm & so sánh*, sau 48 giờ thử cặp **Phương án 1 + Thumbnail 1** (`BÀI VẼ BỊ LOẠI!`) với cặp **Phương án 3 + Thumbnail 3** (`NGÒI NỔ THẬT SỰ?`) để đối chiếu tỷ lệ bấm xem giữa đòn bẩy câu hỏi "hiệu ứng cánh bướm" và đòn bẩy phản bác trực diện góc nhìn phổ biến.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts (`STUDIO_RULES.md` mục 5 & skill 06 Bước 3):** Khổ dọc **1080×1920 (9:16)** để kệ Shorts (~2:3, cắt giữa) hiển thị trọn vẹn chữ và chủ thể. Chữ tiếng Việt có dấu (≤ 5 từ) do máy dựng bằng font chuẩn ở phần trên (khoảng 13–30% chiều cao, căn giữa), chủ thể duy nhất chiếm 45–55% khung ở nửa dưới (khoảng 38–88% chiều cao); chừa trống 10% đỉnh, 10% đáy và góc dưới phải. Tuyệt đối không có biểu tượng hay gợi ý Đức Quốc xã, không vẽ giống mặt người thật, không ria mép bàn chải, không đổ lỗi cho giám khảo.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
BÀI VẼ BỊ LOẠI!
```
- **Chủ thể & cảm xúc:** Chàng thanh niên dự thi năm 1907 vẽ theo khuôn nhân vật chibi 2D chung của kênh (ghép từ nền bàn chấm thi `assets/broll/P01_ban_cham.png` + nhân vật `assets/cast/ht_dong_cung.png`: đầu tròn to, má hồng đỏ son, tóc nâu sẫm chải gọn, **không ria mép**, áo khoác dạ dài màu xanh rêu sẫm, hai tay ôm chặt cặp tranh bìa cứng trước ngực, mắt mở tròn đứng hình với một giọt mồ hôi lớn) đứng sau bàn chấm thi phủ dạ xanh có đặt tờ bài vẽ tòa nhà cổ điển vắng bóng người — cảm xúc sững sờ, châm biếm nhẹ nhàng đúng tông mở đầu `S001`.
- **Bố cục** (**Shorts: khung dọc 1080×1920**, chữ căn giữa ở phần trên, chủ thể nửa dưới, tránh góc dưới phải): Chừa trống 10% trên cùng; chữ 2 dòng `BÀI VẼ / BỊ LOẠI!` căn giữa ở khoảng 13–29% chiều cao trên vùng tường và khung cửa vòm thoáng của sảnh Học viện; nhân vật chibi đứng hình ôm cặp tranh cùng tờ bài vẽ tòa nhà trên bàn ở tiền cảnh chiếm ~50% khung ở nửa dưới (38–87% chiều cao, căn trục giữa–trái); chừa trống 10% dưới cùng và góc dưới phải chỉ là mặt bàn dạ xanh trơn.
- **Màu & tương phản:** Ba tông màu chính gồm **vàng kem ấm** của sảnh Học viện, **xanh lục sẫm** của áo khoác và khăn trải bàn, đối lập mạnh với chữ **vàng tươi / trắng** viền **đen dày** trên dải tối nhẹ phía trên, đọc rõ ngay ở kích thước nhỏ trên điện thoại.
- **Phác thảo:**
  ```
  +----------------------+
  |   [Lề an toàn 10%]   |
  |        BÀI VẼ        |
  |       BỊ LOẠI!       |
  |                      |
  |  [Cửa vòm sáng của   |
  |   sảnh Học viện]     |
  |   [Thí sinh chibi    |
  |    ôm cặp tranh      |
  |    đứng hình — 50%]  |
  |  [Tờ vẽ tòa nhà]     |
  | [Bàn dạ xanh][Trống] |
  +----------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Có thể dựng trực tiếp bằng `node scripts/render.mjs ep17_hitler_thi_truot --thumbs --only 1 --bg assets/broll/P01_ban_cham.png` hoặc ghép lớp `ht_dong_cung.png`. Nếu sinh ảnh dọc 9:16 mới không chữ bằng Nano Banana 2, dùng prompt sau)*: `Vertical 9:16 portrait composition, stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination) with ONE simple flat 2D chibi cartoon character in the lower-center midground (occupying 50% of the frame): inside a grand classical art-academy hall in Vienna in autumn 1907, low angle from the edge of a dark-green felt examiners' table where one cream drawing sheet shows a neat watercolor architectural building with zero people drawn on it; just behind the table stands a generic 18-year-old Austrian art applicant in chibi stick-figure proportions (round head half the body height, warm peach skin, short dark-brown hair combed straight back, completely clean-shaven with NO mustache, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, plain dark loden-green wool overcoat with small bow tie, clutching a brown cardboard drawing portfolio tied with string, wide shocked round eyes and one comical blue sweat drop — generic cartoon face, zero likeness of any real person); top 30% has uncluttered warm arched windows and classical ceiling dimmed slightly for negative space; bottom 10% and bottom-right corner are plain dark-green table felt only. No text, no letters, no numbers, no stamps with words, no flags, no symbols, no insignia, no uniforms, no watermark, no logo, no blood.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
THIẾU BẰNG CẤP BA!
```
- **Chủ thể & cảm xúc:** Cánh cửa gỗ hai cánh khổng lồ của Trường Kiến trúc đóng sập lại (nền `assets/broll/P08_truong_kien_truc.png` có phù điêu thước ê-ke – com-pa bằng đá và tấm biển đồng chạm nổi hình cuộn bằng tốt nghiệp không chữ, ghép nhân vật `assets/cast/ht_dong_cung.png` đứng sững ngay trước bậc thềm) — khắc họa khoảnh khắc trớ trêu "gậy ông đập lưng ông" ở `B04` khi muốn rẽ sang ngành kiến trúc nhưng thiếu bằng tốt nghiệp trung học do chính mình bỏ học năm 16 tuổi, rất gần gũi với học sinh THCS–THPT.
- **Bố cục** (**Shorts: khung dọc 1080×1920**, chữ căn giữa ở phần trên, chủ thể nửa dưới, tránh góc dưới phải): Chừa trống 10% trên cùng; chữ 2 dòng `THIẾU BẰNG / CẤP BA!` căn giữa ở khoảng 13–29% chiều cao phía trên vòm đá cửa trường; tấm biển đồng hình cuộn bằng trên cánh cửa gỗ đóng kín và chàng thí sinh chibi ôm cặp tranh đứng khựng phía trước nằm gọn ở khoảng 35–87% chiều cao (chiếm ~52% khung); 10% dưới cùng và góc dưới phải là mặt sân lát đá cuội xám đơn giản.
- **Màu & tương phản:** Khối cửa gỗ **nâu sẫm** + tấm biển **đồng vàng** trên tường đá **xám sáng** tạo nền sạch để chữ **vàng cam sáng** viền **đen dày** ở phần trên và nhân vật áo **xanh rêu sẫm** ở tiền cảnh tách bạch rõ ràng.
- **Phác thảo:**
  ```
  +----------------------+
  |   [Lề an toàn 10%]   |
  |      THIẾU BẰNG      |
  |       CẤP BA!        |
  |   [Phù điêu ê-ke &   |
  |    com-pa bằng đá]   |
  |  [Cửa gỗ lớn đóng +  |
  |   biển đồng cuộn bằng|
  |   & thí sinh chibi   |
  |   đứng khựng — 52%]  |
  |                      |
  | [Sân đá xám][An toàn]|
  +----------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Có thể dựng trực tiếp bằng `node scripts/render.mjs ep17_hitler_thi_truot --thumbs --only 2 --bg assets/broll/P08_truong_kien_truc.png` hoặc ghép thêm `ht_dong_cung.png`. Nếu sinh ảnh dọc 9:16 mới không chữ bằng Nano Banana 2, dùng prompt sau)*: `Vertical 9:16 portrait composition, stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination) with ONE simple flat 2D chibi cartoon character in the lower foreground (subject group occupying 52% of the frame): low-angle front view of the massive closed double oak door of a classical architecture school in Vienna, 1907, framed by grey stone columns with a carved stone relief of a set square and compass above the door and a polished brass plaque in the center embossed only with a simple rolled diploma scroll icon tied with ribbon (zero text); on the stone steps in front of the shut door stands a shocked 18-year-old student in simple 2D chibi proportions (round head half the body height, warm peach skin, short dark-brown hair combed back, completely clean-shaven with NO mustache, two small soft vermilion-red blush marks on cheeks, thick dark-brown outlines, dark loden-green overcoat, clutching a brown cardboard drawing portfolio, frozen with a big sweat drop — generic cartoon face, no real person likeness); top 30% is clean shaded stone archway for negative space; bottom 10% and bottom-right corner are plain empty cobblestone pavement. No text, no letters, no numbers, no flags, no symbols, no insignia, no uniforms, no watermark, no logo, no blood.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
NGÒI NỔ THẬT SỰ?
```
- **Chủ thể & cảm xúc:** Tập văn kiện Hòa ước năm 1919 mở rộng với con dấu xi đỏ trầm nặng và cây bút máy đen đặt ở tiền cảnh bàn dài phủ nhung xanh trong khán phòng cổ điển (nền `assets/broll/P18_hoa_uoc.png`, có thể ghép thêm con bướm vàng cam khép cánh `assets/cast/buom_dau.png` đậu ở mép bàn) — không khí trang trọng, trầm lắng, gợi mở cú bẻ lái sử học ở `B07–B10` về những biến cố vĩ mô thật sự dẫn tới chiến tranh thay cho câu đùa về bài thi vẽ.
- **Bố cục** (**Shorts: khung dọc 1080×1920**, chữ căn giữa ở phần trên, chủ thể nửa dưới, tránh góc dưới phải): Chừa trống 10% trên cùng; chữ 2 dòng `NGÒI NỔ / THẬT SỰ?` căn giữa ở khoảng 13–29% chiều cao trên vùng không gian sảnh gương tối dịu phía trên; mặt bàn phủ nhung xanh cùng tập văn kiện mở có dấu xi đỏ và cây bút máy nằm nổi bật ở nửa dưới (khoảng 44–85% chiều cao, chiếm ~46% khung); 10% dưới cùng và góc dưới phải chỉ là mặt nhung xanh sẫm đồng nhất.
- **Màu & tương phản:** Ba màu chủ đạo gồm nền **xanh nhung sẫm**, trang giấy văn kiện **trắng kem** điểm dấu xi **đỏ sẫm**, và dòng chữ **trắng / vàng kim** viền **đen dày** phía trên tạo tương phản sáng – tối rất cao, nghiêm túc và sang trọng.
- **Phác thảo:**
  ```
  +----------------------+
  |   [Lề an toàn 10%]   |
  |       NGÒI NỔ        |
  |       THẬT SỰ?       |
  |                      |
  |  [Khán phòng cổ điển |
  |   ánh sáng trầm]     |
  |                      |
  |  [Tập văn kiện 1919  |
  |   dấu xi đỏ & bút ký |
  |   trên bàn nhung     |
  |   xanh — 46%]        |
  | [Nhung xanh][An toàn]|
  +----------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Có thể dựng trực tiếp bằng `node scripts/render.mjs ep17_hitler_thi_truot --thumbs --only 3 --bg assets/broll/P18_hoa_uoc.png`. Nếu sinh ảnh dọc 9:16 mới không chữ bằng Nano Banana 2, dùng prompt sau)*: `Vertical 9:16 portrait composition, stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination): dramatic close-up inside a solemn classical palace hall in 1919; in the lower half of the frame (main subject occupying 46% of the frame), a large open cream-paper peace treaty document with a plain round dark-red wax seal, a plain red ribbon, and a black fountain pen resting across the page lies centered on a long dark-green velvet table (only faint abstract wavy grey lines on the pages, zero readable letters or symbols), with a small golden-orange butterfly perched quietly at the edge of the paper; top 32% shows dimmed dark-gold classical arches and soft chandelier glow in deep shadow providing clean negative space; bottom 10% and bottom-right corner are plain dark-green velvet cloth only. No people, no characters, no text, no letters, no numbers, no flags, no national emblems, no swastika, no symbols, no insignia, no watermark, no logo, no blood.`

## 4. Mô tả (dán nguyên khối lên YouTube)

> **Lưu ý cho chủ kênh trước khi đăng:** Dòng dẫn sang video dài bên dưới đang để chỗ trống rõ ràng `<chủ kênh dán link video dài tại đây — hoặc xóa dòng này nếu chưa có>` theo brief mục 7–8 — chủ kênh dán link thật hoặc xóa hẳn dòng đó trước khi xuất bản.

```yt-description
Hitler thi trượt mỹ thuật 2 lần: nếu đỗ thì đã chẳng có Thế chiến 2?
Trong 1 phút, bạn sẽ biết chuyện thật ở Viên và ngòi nổ của cuộc chiến.

Tháng 10/1907, hơn 100 người dự thi vào Học viện Mỹ thuật Viên nhưng chỉ lấy 28 người; Adolf Hitler bị đánh trượt vì đề thi đòi vẽ người mà sổ chấm thi ghi "quá ít đầu người, bài vẽ thử không đạt". Theo lời ông ta tự kể lại sau này, ông ta được khuyên học kiến trúc, song trường ấy đòi bằng cấp ba mà ông ta đã bỏ học từ năm 16 tuổi. Năm 1908 thi lại, ông ta bị loại ngay từ vòng xét tranh — lần trượt mà về sau viết hồi ký ông ta lờ luôn — rồi sống ở ký túc xá người nghèo tại Viên, chép tranh bưu thiếp toàn nhà cửa vắng người đem bán và dần ngấm tư tưởng cực đoan.

Nhưng hội đồng năm ấy không sai: Thế chiến 2 không đến từ một bài thi trượt, mà từ chiến tranh, uất hận và khủng hoảng suốt hơn ba thập kỷ sau đó. Chính thất bại của nước Đức trong Thế chiến 1, sức ép nặng nề của Hòa ước Véc-xai (Versailles) năm 1919 và cuộc đại khủng hoảng khiến khoảng 6 triệu người Đức mất việc mới đưa kẻ chép bưu thiếp năm nào lên làm Thủ tướng Đức năm 1933 — dẫn tới 6 năm Thế chiến 2 (1939–1945) mở màn khi quân Đức tràn vào Ba Lan ngày 1/9/1939, cướp đi hơn 60 triệu sinh mạng.

👉 Xem thêm video dài về Thế chiến 1 & Hòa ước Véc-xai: <chủ kênh dán link video dài tại đây — hoặc xóa dòng này nếu chưa có>

📚 Nguồn tham khảo
- [F1, F2, F3, F4, F5, F7] Hồ sơ tuyển sinh Học viện Mỹ thuật Viên (Klassifikationsliste 1907/1908 & 1908/1909) dẫn qua Brigitte Hamann (Hitlers Wien), Ian Kershaw (Hitler 1889–1936: Hubris), Encyclopaedia Britannica (britannica.com), Deutsche Biographie (deutsche-biographie.de) & History.com — Kỳ thi tháng 10/1907 (hơn 100 thí sinh, 28 người đỗ, lời phê "Wenig Köpfe. Probezeichnung ungenügend."), kỳ thi tháng 10/1908 (bị loại ngay vòng xét tranh), quy chế bằng tốt nghiệp trung học (Matura) của Trường Kiến trúc, việc bỏ học năm 1905 và đối chiếu phản biện với hồi ký năm 1925.
- [F9, F10, F11] Bảo tàng Tưởng niệm Holocaust Hoa Kỳ (ushmm.org), Brigitte Hamann (Hitlers Wien) & Ian Kershaw (Hubris) — Những năm Hitler ở ký túc xá nam giới nghèo tại Viên (1910–1913), chép tranh màu nước nhà cửa từ bưu thiếp để bán và tiếp xúc các tư tưởng cực đoan.
- [F12, F13, F14, F15] Bảo tàng Tưởng niệm Holocaust Hoa Kỳ (ushmm.org), Encyclopaedia Britannica (britannica.com) & Ian Kershaw (Hubris) — Nước Đức thua Thế chiến 1, Hòa ước Véc-xai (28/6/1919), Đại khủng hoảng kinh tế (~6 triệu người Đức thất nghiệp năm 1932), sự kiện 30/1/1933 và kết luận sử học về nguyên nhân cấu trúc dẫn tới Thế chiến 2.
- [F16, F17, F18] Sách giáo khoa Lịch sử Việt Nam (Lịch sử 9, Lịch sử 11), Bảo tàng Tưởng niệm Holocaust Hoa Kỳ (ushmm.org), Encyclopaedia Britannica (britannica.com) & The National WWII Museum (nationalww2museum.org) — Sự kiện ngày 1/9/1939 quân Đức tấn công Ba Lan, các hướng tiến quân tại châu Âu giai đoạn 1939–1941 (sơ đồ trong video là sơ đồ minh họa, không theo tỉ lệ) và thống kê hơn 60 triệu người thiệt mạng trong 6 năm Thế chiến 2 (1939–1945).

🎵 Nhạc & hình ảnh
- Hình ảnh bối cảnh 3D & nhân vật chibi 2D tách lớp: tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (nhân vật lịch sử vẽ theo khuôn chibi chung, không dựng giống ảnh chân dung, không dùng biểu tượng Đức Quốc xã; các lớp dấu chữ, dòng sổ chấm thi và sơ đồ mũi tên do máy ghép).
- Giọng đọc AI (TTS Tony Hoang — ElevenLabs); nhạc nền và hiệu ứng âm thanh theo thư viện sản xuất của kênh.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo!

#HitlerThiTruot #TheChien2 #LichSuTheGioi #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Hitler thi trượt, hitler thi truot, Hít le thi trượt, hitle thi truot, Hitler trượt mỹ thuật, hitler truot my thuat, Học viện Mỹ thuật Viên, hoc vien my thuat vien, Thế chiến 2, the chien 2, nguyên nhân Thế chiến 2, Hòa ước Véc-xai, Hòa ước Versailles, Thế chiến 1, hiệu ứng cánh bướm lịch sử, Hitler thi trượt mấy lần, vì sao Hitler trượt mỹ thuật, nếu Hitler đỗ mỹ thuật, Chiến tranh thế giới thứ hai, lịch sử thế giới, lich su the gioi, Mèo Ham Học, meo ham hoc
```

## 6. Bình luận ghim (tùy chọn)

> Trước khi xem video này, bạn có biết Hitler từng thi trượt Học viện Mỹ thuật Viên tới hai lần (lần hai bị loại ngay từ vòng xét tranh) không — và trong loạt lịch sử thế giới mới của kênh, bạn muốn Mèo Ham Học kể tiếp về sự kiện nào?

*(Gợi ý cho chủ kênh: khi đã đăng video dài về Thế chiến 1 / Hòa ước Véc-xai, chủ kênh có thể dán thêm link video dài ngay dưới câu hỏi trong bình luận ghim).*

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI giả người thật (TTS ElevenLabs — giọng `Tony Hoang`, model `eleven_v4`, `voice: tts` trong `00_input_brief.md`) và toàn bộ hình ảnh bối cảnh 3D + nhân vật chibi 2D tách lớp tự tạo bằng AI (`ChatGPT image qua Codex` trong `03_storyboard.json` và `03_cast_prompts.md`). Bắt buộc bật khai báo nội dung tổng hợp khi upload theo `STUDIO_RULES.md` mục 7 và `projects/meo_ham_hoc/rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — theo `00_input_brief.md` mục 6 (*`Khai báo "Dành cho trẻ em": Không`*), phù hợp với chủ đề Thế chiến 1–2 và tệp khán giả mục tiêu 13–24 tuổi trong `project.json` (**chủ kênh xác nhận lại khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; **chủ kênh xác nhận** nếu thay đổi. Lưu ý thêm từ brief mục 6: chủ đề nhắc tên Hitler và Thế chiến 2 có thể được YouTube rà soát giới hạn quảng cáo tự động — toàn bộ tiêu đề, ảnh bìa, mô tả và tags giữ nghiêm khung giáo dục lịch sử trung lập để đáp ứng nguyên tắc thân thiện với nhà quảng cáo).
- [x] Danh mục & ngôn ngữ: Danh mục **Giáo dục**, ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video (cùng một lời hứa chính với câu mở 0–2,33 giây *"Hitler thi trượt mỹ thuật, những hai lần. Người ta đùa: giá ông ta thi đỗ, đã chẳng có Thế chiến hai."*; ảnh bìa Shorts khổ dọc `1080×1920`, chữ tiếng Việt có dấu ≤ 5 từ do máy dựng; tuân thủ trọn vẹn lưu ý riêng của tập ở brief mục 5–8: tập lịch sử thế giới đầu tiên của kênh nên câu CTA cuối mô tả bỏ cụm *"trong chuỗi lịch sử Việt Nam"*; không dùng khung *"sai lầm lớn nhất nhân loại"*, không nêu tên hay đổ lỗi cho giám khảo; không tôn vinh hay biện hộ cho Hitler; tiêu đề, chữ thumbnail và prompt ảnh hoàn toàn không chứa biểu tượng hay gợi ý Đức Quốc xã; nhân vật Hitler thời trẻ vẽ theo khuôn chibi 2D chung không giống mặt thật, không ria mép bàn chải; chi tiết khuyên học kiến trúc rào rõ *"theo lời ông ta tự kể lại sau này"* `[F4 ⚠]`; số thương vong Thế chiến 2 ghi đúng *"hơn 60 triệu sinh mạng"* như kịch bản `[F18 ⚠]`; sơ đồ châu Âu gắn nhãn *"Sơ đồ minh họa, không theo tỉ lệ"*; chỗ trống link video dài ghi rõ để chủ kênh điền hoặc xóa dòng đó, không bịa link).
- [x] Đã ghi nguồn mọi số liệu thực sự dùng trong kịch bản (`[F1]`, `[F2]`, `[F3]`, `[F4]`, `[F5]`, `[F7]`, `[F9]`, `[F10]`, `[F11]`, `[F12]`, `[F13]`, `[F14]`, `[F15]`, `[F16]`, `[F17]`, `[F18]`) và giấy phép các asset AI trong `03_storyboard.json`.
