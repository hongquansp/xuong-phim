---
ep_id: ep16_dinh_doc_lap
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-08
gate_notes: "Chủ kênh chọn tiêu đề 1 + ảnh bìa 3 và chốt gói đăng trên ứng dụng Xưởng Phim (chế độ đơn giản)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Carbon (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 3         # 1 | 2 | 3
updated: 2026-12-08
---

# Gói xuất bản YouTube — ep16_dinh_doc_lap

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved` (Chủ kênh, 2026-12-08); `03_storyboard.json` tồn tại với `gate.status: draft` (bản nháp đã dựng, chờ chủ kênh duyệt G3 — Short nên không có chapters, gói đăng không phụ thuộc mốc giờ chương), `timing_source: measured` (`1911` khung = `63,7 s`: `1893` khung giọng `63,1 s` + `18` khung kết `0,6 s`, 32 cảnh, `format: short` 9:16 1080×1920; cụm gây tò mò *"Xe tăng đi đầu kẹt cứng"* kết thúc ở khung 43 = `1,43 s`, trọn câu mở kết thúc ở khung 73 = `2,43 s`); `CHAPTERS`: không áp dụng (Shorts).
> **Lưu ý kiểm tra tự động:** Phiên làm việc chạy headless không thực thi được lệnh shell nên chưa chạy được `node _workflows/bin/studio.mjs seo-check` — đã tự đếm từng ký tự và rà theo đúng công thức của `studio.mjs`; Claude sẽ kiểm lại bằng lệnh trước khi trình duyệt G5.

## 1. Định vị
- **Từ khóa chính:** `Dinh Độc Lập` (theo `main_keyword` trong `00_input_brief.md`)
- **Từ khóa phụ:** `trưa 30/4/1975`, `xe tăng 843`, `xe tăng 390`, `xe tăng húc cổng Dinh Độc Lập`, `Bùi Quang Thận`, `cắm cờ Dinh Độc Lập`, `Chiến dịch Hồ Chí Minh`, `Bảo vật quốc gia xe tăng`
- **Ý định tìm kiếm của người xem:** Học sinh THCS–THPT và người trẻ Việt Nam (13–24 tuổi) đã quen hình ảnh xe tăng húc cổng Dinh Độc Lập ngày 30/4/1975 trong sách giáo khoa, muốn hiểu nhanh trong khoảng 1 phút diễn biến thật sự trước cổng dinh trưa hôm ấy: chiếc xe đi đầu bị kẹt ở cổng nào, chiếc nào húc đổ cổng chính, ai là người cắm cờ trên nóc dinh lúc 11 giờ 30 và vì sao lời chờ "bàn giao" buổi sáng khép lại bằng lời đầu hàng không điều kiện đầu giờ chiều.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Kể rõ diễn biến trưa 30/4/1975 tại cổng Dinh Độc Lập — chiếc xe tăng 843 đi đầu kẹt cứng ở cổng phụ, xe 390 phía sau húc đổ cổng chính, và trưởng xe 843 là trung úy Bùi Quang Thận mang cờ cắm trên nóc dinh lúc 11 giờ 30.
- **Cảm xúc kích hoạt chính:** Tò mò ngay 0–2,5 giây trước chi tiết *xe tăng đi đầu lại kẹt cứng ở cổng Dinh Độc Lập* → hồi hộp, căng thẳng khi sáng hôm ấy đài phát thanh còn nói chờ "bàn giao", năm cánh quân tiến vào Sài Gòn và xe 843 kẹt ngay trước đích → vỡ òa khi xe 390 lao lên húc đổ cổng chính → bất ngờ pha xúc động khi người cắm cờ lúc 11 giờ 30 lại bước ra từ chính chiếc xe bị kẹt → trang trọng, tự hào khi cuộc chiến khép lại và hai chiếc xe tăng trở thành Bảo vật quốc gia.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Dinh Độc Lập: Xe tăng đi đầu kẹt cứng, chiếc nào mở cổng?
```
- Số ký tự: 57 · Từ khóa ở nửa đầu: có (`Dinh Độc Lập` ở ký tự 1–12) · Rủi ro: Thấp — khớp trực tiếp với câu mở 0–3 giây (*"Xe tăng đi đầu kẹt cứng ở cổng Dinh Độc Lập."*), mở đúng khoảng trống thông tin `L1` của kịch bản (*chiếc nào mở cổng?*) mà không chạm vào điểm các nguồn còn tranh luận ("ai vào dinh đầu tiên"), được giải đáp trọn vẹn ở B04–B07.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Dinh Độc Lập 30/4: 1 phút hiểu rõ 2 xe tăng và 2 cánh cổng
```
- Số ký tự: 58 · Từ khóa ở nửa đầu: có (`Dinh Độc Lập` ở ký tự 1–12) · Rủi ro: Thấp — nêu con số thời lượng thực tế (~1 phút cho bản dựng 63,7 giây) cùng lợi ích rõ ràng cho học sinh và người xem trẻ muốn phân biệt chính xác 2 chiếc xe tăng (843 ở cổng phụ, 390 ở cổng chính) trưa 30/4/1975. Lực kéo cảm xúc khi lướt Shorts nhẹ hơn một chút so với câu hỏi trực diện ở Phương án 1.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Dinh Độc Lập: Xe tăng đi đầu bị kẹt, nhưng chở theo lá cờ
```
- Số ký tự: 57 · Từ khóa ở nửa đầu: có (`Dinh Độc Lập` ở ký tự 1–12) · Rủi ro: Trung bình thấp — (Claude sửa câu chữ 2026-12-08 cho xuôi, theo câu kết của kịch bản "kẹt cứng, nhưng chở theo lá cờ") đi ngược suy nghĩ quen thuộc của nhiều người (tưởng người cắm cờ ngồi trên chiếc xe húc đổ cổng chính) và vẫn bám chặt câu mở về chiếc xe đi đầu bị kẹt, nhưng hé lộ sớm một phần cú lật ở B06–B09 (dù vẫn giữ kín việc xe kẹt ở cổng nào, chiếc nào húc cổng chính và ai là người cắm cờ).

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** (`MẮC NGAY TRƯỚC ĐÍCH!`), vì tiêu đề và chữ ảnh bìa không lặp một từ nào, cùng khóa chặt lời hứa của câu mở 0–3 giây và cảnh mở S001–S003 (*xe tăng 843 đi đầu kẹt cứng ở cổng phụ với mặt tiền Dinh Độc Lập ngay phía sau*), giữ trọn sự hồi hộp cho cú húc cổng chính của xe 390 và cú lật người cắm cờ lúc 11 giờ 30. · **Kế hoạch thử A/B:** Nếu kênh bật *Thử nghiệm & so sánh*, sau 48 giờ thử cặp **Phương án 1 + Thumbnail 1** (`MẮC NGAY TRƯỚC ĐÍCH!`) với cặp **Phương án 3 + Thumbnail 3** (`11 GIỜ 30 LỊCH SỬ`) để đối chiếu tỷ lệ bấm xem giữa đòn bẩy tò mò trước cổng phụ và đòn bẩy phản trực giác gắn với khoảnh khắc lá cờ trên nóc dinh.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts (`STUDIO_RULES.md` mục 5 & skill 06 Bước 3):** Khổ dọc **1080×1920 (9:16)** để kệ Shorts (~2:3, cắt giữa) hiển thị trọn chữ và chủ thể. Chữ tiếng Việt có dấu (≤ 5 từ) do Claude dựng bằng máy ở phần trên (khoảng 12–36% chiều cao, căn giữa trên dải nền tối/trời thoáng), chủ thể nằm ở nửa dưới (khoảng 38–88% chiều cao); chừa trống 10% đỉnh, 10% đáy và góc dưới phải. Ba phương án chữ dưới đây viết theo đúng thứ tự 3 nền ảnh bìa Claude đã dựng sẵn từ asset của `03_storyboard.json`.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
MẮC NGAY TRƯỚC ĐÍCH!
```
- **Chủ thể & cảm xúc:** Xe tăng 843 màu xanh ô liu phủ cành lá ngụy trang (nền `assets/broll/P02_cong_phu_ket.png` kèm lớp số hiệu `843` dựng bằng máy) chúi mũi kẹt cứng giữa hai cánh cổng phụ bằng sắt cong vênh, một chút bụi bốc lên dưới xích xe, ngay phía sau hàng rào và bãi cỏ xanh là mặt tiền trắng bề thế của Dinh Độc Lập — cảm giác căng thẳng, thót tim khi bị chặn lại chỉ cách đích vài bước.
- **Bố cục** (**Shorts: khung dọc 1080×1920**, chữ căn giữa ở phần trên, chủ thể nửa dưới, tránh góc dưới phải): Chừa trống 10% trên cùng; dòng chữ 2 hàng `MẮC NGAY / TRƯỚC ĐÍCH!` căn giữa ở khoảng 13–30% chiều cao trên dải tối phủ nhẹ phần trời trên nóc dinh; mặt tiền trắng của Dinh Độc Lập nằm ở dải giữa–trên (32–48% chiều cao); chiếc xe tăng 843 kẹt nghiêng ở cổng phụ chiếm ~50% khung ở nửa dưới (46–86% chiều cao, trọng tâm giữa–trái), để trống khoảng sân lát gạch góc dưới và góc dưới phải.
- **Màu & tương phản:** Ba tông màu chủ đạo gồm **xanh ô liu** của xe tăng + bãi cỏ, **trắng sáng** của mặt tiền Dinh Độc Lập và chữ **vàng rực / trắng** viền **đen dày** nổi bật trên dải tối phía trên, đọc rõ ngay trên ô kệ Shorts điện thoại.
- **Phác thảo:**
  ```
  +----------------------+
  |   [Lề an toàn 10%]   |
  |       MẮC NGAY       |
  |      TRƯỚC ĐÍCH!     |
  |                      |
  |  [Mặt tiền trắng     |
  |   Dinh Độc Lập]      |
  |                      |
  |   [Xe tăng 843 kẹt   |
  |    ở cổng phụ sắt    |
  |    cong vênh — 50%]  |
  |                      |
  | [Sân trống][An toàn] |
  +----------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Sử dụng nền số 1 Claude đã dựng sẵn từ `assets/broll/P02_cong_phu_ket.png` + lớp số hiệu `843` ghép bằng máy. Nếu cần sinh lại nền thô 9:16 không chữ bằng Nano Banana 2, dùng prompt sau)*: `Vertical 9:16 portrait composition, stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination): high three-quarter front view outside a palace fence at bright sunny noon in Saigon, 1975; in the lower half of the frame (occupying 50% of the frame), an olive-green 1950s medium battle tank with rounded dome turret, long gun barrel, five large road wheels, and leafy green camouflage branches has rammed into a small narrow iron side gate between two stone pillars and is wedged stuck at an angle with bent iron bars around its nose and light dust near the tracks, plain olive turret side with zero markings; behind the fence and green lawn in the middle-upper area rises a long white modern three-storey palace façade with vertical bamboo-segment stone-lattice screens and a wide flat roof; top 30% has clean blue sky for negative space; bottom 10% and bottom-right corner are plain empty paved ground. No people, no real human faces, no blood, no text, no letters, no numbers, no flags with symbols, no watermark, no logo.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
CHIẾC 390 LAO LÊN!
```
- **Chủ thể & cảm xúc:** Xe tăng 390 phủ cành lá ngụy trang nhìn từ góc thấp ngay sau đuôi xe (nền `assets/broll/P10_sau_xe_390.png` kèm lớp số hiệu `390` dựng bằng máy) đang rồ máy lao thẳng về cánh cổng sắt chính hai cánh đóng kín, bụi tung dưới xích, xa bên trái thấy chiếc xe đi đầu đang kẹt ở cổng phụ và phía trước là tòa Dinh Độc Lập trắng — khí thế dồn dập, quyết đoán mở đường.
- **Bố cục** (**Shorts: khung dọc 1080×1920**, chữ căn giữa ở phần trên, chủ thể nửa dưới, tránh góc dưới phải): Chừa trống 10% trên cùng; chữ 2 dòng `CHIẾC 390 / LAO LÊN!` căn giữa ở khoảng 13–30% chiều cao trên vùng trời xanh thoáng phía trên mái dinh; tòa dinh trắng và cánh cổng sắt chính hai cánh nằm ở khoảng 34–56% chiều cao đúng trục nhìn của xe; thân xe tăng 390 nhìn từ phía sau chiếm ~52% khung ở nửa dưới (50–88% chiều cao, lệch nhẹ sang giữa–trái), góc dưới phải chỉ là mặt đường nhựa đơn giản.
- **Màu & tương phản:** Khối xe tăng **xanh ô liu** đậm và mặt đường xám ấm dẫn mắt thẳng vào cổng sắt đen và mặt dinh **trắng nắng**; chữ **vàng cam sáng** viền **đen dày** trên nền trời **xanh lam** có phủ dải tối nhẹ ở đỉnh tạo độ tương phản rất mạnh.
- **Phác thảo:**
  ```
  +----------------------+
  |   [Lề an toàn 10%]   |
  |      CHIẾC 390       |
  |       LAO LÊN!       |
  |                      |
  |  [Dinh trắng phía xa]|
  | [Xe kẹt] [Cổng chính]|
  |                      |
  |   [Góc thấp sau đuôi |
  |    xe tăng 390 đang  |
  |    lao thẳng tới     |
  |    cổng chính — 52%] |
  | [Mặt đường][An toàn] |
  +----------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Sử dụng nền số 2 Claude đã dựng sẵn từ `assets/broll/P10_sau_xe_390.png` + lớp số hiệu `390` ghép bằng máy. Nếu cần sinh lại nền thô 9:16 không chữ bằng Nano Banana 2, dùng prompt sau)*: `Vertical 9:16 portrait composition, stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination): extreme low wide-angle camera right behind the left-rear of an olive-green 1950s medium tank covered with leafy camouflage branches (occupying 52% of the lower half of the frame, plain flat olive turret with zero markings), charging straight ahead toward a large closed double iron main gate between square stone pillars; beyond the gate rises a long white modern palace with bamboo-segment stone-lattice screens under bright noon sun; far on the left in the background a second tank is wedged at a small side gate; dust kicking up behind the tracks; top 30% is open bright blue sky for negative space; bottom 10% and bottom-right corner are plain empty asphalt road. No people, no real human faces, no blood, no text, no letters, no numbers, no flags with symbols, no watermark, no logo.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
11 GIỜ 30 LỊCH SỬ
```
- **Chủ thể & cảm xúc:** Trung úy Bùi Quang Thận vẽ theo khuôn nhân vật chibi 2D chung của kênh (nền sân thượng `assets/broll/P16_san_thuong.png` ghép nhân vật `assets/cast/than_chao.png` và lá cờ `assets/cast/co_bay.png`: mũ lính tăng, quân phục xanh, má hồng đỏ son, không dựng giống mặt người thật, nét mặt điềm tĩnh, trang trọng) đứng nghiêm chào bên chân cột cờ trên sân thượng Dinh Độc Lập, phía trên đỉnh cột cờ là lá cờ Mặt trận nửa đỏ nửa xanh sao vàng tung bay giữa bầu trời trưa xanh thẳm — cảm xúc trang trọng, tự hào.
- **Bố cục** (**Shorts: khung dọc 1080×1920**, chữ căn giữa ở phần trên, chủ thể nửa dưới, tránh góc dưới phải): Chừa trống 10% trên cùng; chữ 2 dòng `11 GIỜ 30 / LỊCH SỬ` căn giữa ở khoảng 12–28% chiều cao trên nền trời xanh rộng; lá cờ Mặt trận bung bay trên đỉnh cột cờ ở khoảng 30–42% chiều cao bên phải trục giữa; nhân vật trung úy Thận chibi đứng nghiêm chào chiếm ~45% khung ở nửa dưới bên trái–giữa (46–88% chiều cao); góc dưới phải là mặt sàn sân thượng trắng và lan can thấp trống trải.
- **Màu & tương phản:** Ba màu chính tương phản rực rỡ gồm nền trời **xanh lam** – sàn sân thượng **trắng**, sắc **đỏ – xanh – sao vàng** của lá cờ cùng quân phục **xanh lá**, và chữ **trắng / vàng sáng** viền **đen dày** trang trọng, không dùng dấu chấm than để giữ đúng sắc thái nghiêm trang của cảnh cắm cờ.
- **Phác thảo:**
  ```
  +----------------------+
  |   [Lề an toàn 10%]   |
  |      11 GIỜ 30       |
  |       LỊCH SỬ        |
  |            [Lá cờ    |
  |             tung bay]|
  |            |         |
  |  [Trung úy | Cột cờ  |
  |   Thận     | trắng   |
  |   đứng chào|         |
  |   — 45%]   |         |
  | [Sân thượng][An toàn]|
  +----------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Sử dụng nền số 3 Claude đã dựng sẵn từ `assets/broll/P16_san_thuong.png` + `assets/cast/than_chao.png` + `assets/cast/co_bay.png`. Nếu cần sinh lại nền thô 9:16 không chữ bằng Nano Banana 2, dùng prompt sau)*: `Vertical 9:16 portrait composition, stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited on the rooftop foreground: low angle on the flat white rooftop terrace of a modern white palace at bright sunny noon; on the lower-left (occupying 45% of the frame), a calm, dignified Vietnamese tank officer in simple 2D chibi proportions (round head half the body height, warm skin tone, two small soft vermilion-red blush marks on cheeks, thick dark-brown outlines, padded dark-olive tank crew helmet, green army uniform, standing at attention in a solemn salute — generic chibi cartoon face, zero real person portrait likeness, no comical expression); to the right of center rises a tall slender white flagpole flying a horizontal half-red-top half-sky-blue-bottom flag with a centered five-pointed golden-yellow star against a deep blue sky; top 28% is open uncluttered blue sky for negative space; bottom 10% and bottom-right corner are plain white terrace floor and low parapet only. No blood, no text, no letters, no numbers, no watermark, no logo.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Trưa 30/4/1975, xe tăng đi đầu kẹt cứng ở cổng Dinh Độc Lập.
Trong 1 phút, bạn sẽ thấy chiếc nào mở cổng chính và ai cắm cờ trên nóc dinh.

Sáng 30/4/1975, ông Dương Văn Minh lên Đài phát thanh Sài Gòn kêu gọi ngừng bắn và nói đang chờ để bàn giao chính quyền, trong khi năm cánh quân giải phóng đã tiến vào thành phố. Mũi xe tăng của Quân đoàn 2 lao thẳng về Dinh Độc Lập: xe tăng 843 đi đầu lao vào cổng phụ và kẹt cứng ngay trước đích; thấy vậy, xe tăng 390 phía sau lao thẳng lên húc đổ cánh cổng sắt chính.

Từ chính chiếc xe 843 bị kẹt ở cổng phụ, trưởng xe — trung úy Bùi Quang Thận — mang lá cờ rời xe, chạy thẳng lên nóc dinh. Lúc 11 giờ 30, lá cờ nửa đỏ nửa xanh, sao vàng ở giữa tung bay trên nóc Dinh Độc Lập; đầu giờ chiều cùng ngày, lời tuyên bố đầu hàng không điều kiện vang lên trên Đài phát thanh Sài Gòn, khép lại cuộc chiến. Năm 2012, cả hai chiếc xe tăng 843 và 390 đều được công nhận là Bảo vật quốc gia và hiện được lưu giữ tại Hà Nội.

👉 Xem thêm các tập lịch sử Việt Nam trên kênh: Chiến dịch Điện Biên Phủ 1954, Anh hùng Tô Vĩnh Diện kéo pháo ra và sáng kiến bếp Hoàng Cầm.

📚 Nguồn tham khảo
- [F1, F2, F3, F5, B11] Sách giáo khoa Lịch sử 12, Báo Quân đội nhân dân (qdnd.vn), Báo Nhân Dân (nhandan.vn) & Thông tấn xã Việt Nam (vnanet.vn) — Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975, 5 cánh quân tiến vào Sài Gòn, mũi thọc sâu Quân đoàn 2 hướng về Dinh Độc Lập và mốc 11 giờ 30 lá cờ tung bay trên nóc dinh (sơ đồ tiến quân trong video là sơ đồ minh họa, không theo tỉ lệ).
- [F6, F7, F8, B11] Báo Quân đội nhân dân (qdnd.vn), Báo Nhân Dân (nhandan.vn), Báo Đại biểu Nhân dân (daibieunhandan.vn), VOV (vov.vn) & Hội trường Thống Nhất (dinhdoclap.gov.vn) — Diễn biến tại cổng Dinh Độc Lập của Đại đội 4, Lữ đoàn xe tăng 203: xe tăng 843 đi đầu kẹt ở cổng phụ, xe tăng 390 húc đổ cổng chính và trưởng xe 843 — trung úy Bùi Quang Thận — cắm cờ trên nóc dinh lúc 11 giờ 30.
- [F4, F10, F11, F12] Báo Quân đội nhân dân (qdnd.vn), VOV (vov.vn) & VnExpress (vnexpress.net) — Lời kêu gọi ngừng bắn, chờ "bàn giao chính quyền" buổi sáng 30/4 và lời tuyên bố đầu hàng không điều kiện phát trên Đài phát thanh Sài Gòn đầu giờ chiều cùng ngày.
- [F13, F14, B11] Cổng Thông tin điện tử Chính phủ (chinhphu.vn), Thư viện Pháp luật (thuvienphapluat.vn), Báo Tiền Phong (tienphong.vn) & Báo Lao Động (laodong.vn) — Quyết định 1426/QĐ-TTg ngày 1/10/2012 công nhận Bảo vật quốc gia đợt 1 cho xe tăng T-54B số hiệu 843 và xe tăng T-59 số hiệu 390 (hai xe gốc hiện lưu giữ tại Hà Nội).

🎵 Nhạc & hình ảnh
- Hình ảnh bối cảnh 3D & nhân vật chibi 2D tách lớp: tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (nhân vật lịch sử vẽ theo khuôn chibi chung, không dựng giống ảnh chân dung; các lớp số hiệu xe tăng, lá cờ, sóng phát thanh do máy ghép).
- Giọng đọc AI (TTS Tony Hoang — ElevenLabs); nhạc nền và hiệu ứng âm thanh theo thư viện sản xuất của kênh.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#DinhDocLap #30Thang4 #LichSuVietNam #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Dinh Độc Lập, dinh doc lap, Dinh Độc Lập 30/4/1975, dinh doc lap 30 4 1975, xe tăng húc cổng Dinh Độc Lập, xe tang huc cong dinh doc lap, xe tăng 390, xe tang 390, xe tăng 843, xe tang 843, Bùi Quang Thận, bui quang than, cắm cờ Dinh Độc Lập, 30 tháng 4 năm 1975, Chiến dịch Hồ Chí Minh, xe tăng nào húc cổng Dinh Độc Lập, ai cắm cờ trên nóc Dinh Độc Lập, xe tăng 843 và 390, Bảo vật quốc gia xe tăng, lịch sử Việt Nam, lich su viet nam, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Trước khi xem video này, bạn có từng nghĩ chiếc xe tăng húc đổ cổng chính và chiếc xe chở người cắm cờ trên nóc Dinh Độc Lập là cùng một xe không — và bạn đã từng tận mắt thấy xe tăng 843 hay 390 ở bảo tàng tại Hà Nội chưa?

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI giả người thật (TTS ElevenLabs — giọng Tony Hoang, `voice: tts` trong `00_input_brief.md`) và toàn bộ hình ảnh bối cảnh 3D + nhân vật chibi 2D tách lớp tự tạo bằng AI (`ChatGPT image qua Codex` trong `03_storyboard.json`). Bắt buộc bật khai báo nội dung tổng hợp khi upload theo `STUDIO_RULES.md` mục 7 và `projects/meo_ham_hoc/rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — theo các tập lịch sử trước của kênh và tệp khán giả mục tiêu là học sinh THCS–THPT cùng người trẻ 13–24 tuổi trong `project.json` (**chủ kênh xác nhận lại khi duyệt / upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; **chủ kênh xác nhận** nếu thay đổi).
- [x] Danh mục & ngôn ngữ: Danh mục **Giáo dục**, ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video (cùng một lời hứa chính với câu mở 0–3 giây *"Xe tăng đi đầu kẹt cứng ở cổng Dinh Độc Lập."*; ảnh bìa Shorts khổ dọc `1080×1920`, chữ tiếng Việt có dấu ≤ 5 từ do máy dựng theo đúng thứ tự 3 nền đã chuẩn bị; tuân thủ đầy đủ ràng buộc mục 6 của brief và cột "Dùng thế nào" của `B11`: trung tính với phía chính quyền Sài Gòn là người Việt — không gọi "quân xâm lược", không chế giễu; không gán lời đối đáp hay khẩu lệnh cho người thật; không khẳng định thêm ở chỗ các nguồn còn tranh luận như giờ xe húc cổng hay ai vào trước; không dùng "10 giờ 30 Hà Nội", Kết luận 974 hay chuyện cổng hôm nay cũ/mới; nhân vật lịch sử vẽ theo khuôn chibi 2D chung không giống mặt thật; cảnh sơ đồ tiến quân gắn nhãn *"Sơ đồ minh họa, không theo tỉ lệ"*).
- [x] Đã ghi nguồn mọi số liệu thực sự dùng trong kịch bản (`[F1]`, `[F2]`, `[F3]`, `[F4]`, `[F5]`, `[F6]`, `[F7]`, `[F8]`, `[F10]`, `[F11]`, `[F12]`, `[F13]`, `[F14]` cùng kiểm chéo `B11`) và giấy phép các asset AI trong `03_storyboard.json`.
