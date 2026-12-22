---
ep_id: ep15_bep_hoang_cam
file: 04_youtube_seo
gate: G5
gate_status: approved        # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep15_bep_hoang_cam G5 (2026-12-07), chọn tiêu đề 1 + ảnh bìa 1 (trả lời câu hỏi của Claude)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Carbon (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-07
---

# Gói xuất bản YouTube — ep15_bep_hoang_cam

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved` (Chủ kênh, 2026-12-07); `03_storyboard.json` tồn tại với `gate.status: draft` (bản nháp đang dựng, chờ chủ kênh duyệt G3 — Short nên không có chapters, gói đăng không phụ thuộc mốc giờ chương), `timing_source: measured` (`1989` khung = `66,3 s`: `1971` khung giọng `65,7 s` + `18` khung kết `0,6 s`, `format: short` 9:16 1080×1920); `CHAPTERS`: không áp dụng (Shorts).
> **Lưu ý kiểm tra tự động:** Phiên làm việc chạy headless không thực thi được lệnh shell nên chưa chạy được `node _workflows/bin/studio.mjs seo-check` — đã tự đếm từng ký tự và rà theo đúng công thức của `studio.mjs`; Claude sẽ kiểm lại bằng lệnh trước khi trình duyệt G5.

## 1. Định vị
- **Từ khóa chính:** `bếp Hoàng Cầm` (theo `main_keyword` trong `00_input_brief.md`)
- **Từ khóa phụ:** `anh nuôi Hoàng Cầm`, `bếp không khói kháng chiến`, `nguyên lý bếp Hoàng Cầm`, `cấu tạo bếp Hoàng Cầm`, `chiến dịch Hòa Bình 1951`, `Đại đoàn 308`, `chiến dịch Điện Biên Phủ`, `Hoàng Cầm truy tặng Anh hùng`
- **Ý định tìm kiếm của người xem:** Học sinh THCS–THPT và người trẻ Việt Nam (13–24 tuổi) từng nghe tên "bếp Hoàng Cầm" muốn hiểu nhanh trong khoảng 1 phút: làm sao bộ đội nấu cơm ngay dưới máy bay trinh sát Pháp mà không lộ khói, chiếc bếp "nuốt" khói dưới lòng đất bằng cơ chế nào (nhìn qua hình cắt ngang trực quan), ai là người nghĩ ra và ông được ghi nhận ra sao.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Giải thích làm sao anh nuôi Hoàng Cầm giấu làn khói bếp ngay dưới máy bay trinh sát Pháp chỉ bằng đất ẩm, cành lá và những đường rãnh ngầm — minh họa trực quan qua hình cắt ngang.
- **Cảm xúc kích hoạt chính:** Tò mò ngay 0–3 giây trước nghịch lý *nấu cơm không khói ngay dưới máy bay địch* → căng thẳng khi thấy một sợi khói bốc lên là gọi bom đạn → đồng cảm pha hóm nhẹ trước cảnh nấu đêm phải dập lửa, cơm lúc khê lúc sống → bừng hiểu ("à ra thế!") khi xem mặt cắt khói đi qua rãnh đất ẩm hóa thành sương sớm → hả hê nhẹ khi máy bay lượn trên đầu chẳng thấy gì → ấm áp, tự hào khi chiếc bếp mang tên Hoàng Cầm đi khắp Điện Biên Phủ và hơn bảy mươi năm sau ông được truy tặng danh hiệu Anh hùng.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Bếp Hoàng Cầm giấu khói dưới máy bay địch bằng cách nào?
```
- Số ký tự: 56 · Từ khóa ở nửa đầu: có (`Bếp Hoàng Cầm` ở ký tự 1–13) · Rủi ro: Thấp — khớp tuyệt đối với hook 0–3 giây của kịch bản (*"Nấu cơm không khói, ngay dưới máy bay địch"*), mở đúng khoảng trống thông tin lớn nhất của tập (`L1`: *bằng cách nào?*) và được video trả lời trọn vẹn bằng cảnh mặt cắt ở B06–B07.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Bếp Hoàng Cầm: 1 phút hiểu cách nấu cơm không lộ khói
```
- Số ký tự: 53 · Từ khóa ở nửa đầu: có (`Bếp Hoàng Cầm` ở ký tự 1–13) · Rủi ro: Thấp — con số thời lượng cụ thể (~1 phút cho bản dựng 66,3 giây) đi kèm lợi ích rõ ràng cho học sinh và người xem trẻ muốn nắm nhanh nguyên lý chiếc bếp không khói. Lực kéo tò mò ở cú lướt đầu nhẹ hơn một chút so với Phương án 1 và 3.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Bếp Hoàng Cầm: Lửa vẫn đỏ mà bầu trời không một làn khói
```
- Số ký tự: 56 · Từ khóa ở nửa đầu: có (`Bếp Hoàng Cầm` ở ký tự 1–13) · Rủi ro: Thấp — đi ngược trực giác vật lý thông thường (*"có lửa tất có khói"*), bám sát hình mở đầu S001 (lửa đỏ hắt từ cửa bếp đào chìm nhưng phía trên trong veo) và cơ chế ở B06–B07 (khói được làm nguội, thoát ra sát mặt đất như sương sớm nên từ trên cao không thấy cột khói nào).

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** (`HÓA THÀNH SƯƠNG!`), vì tiêu đề và chữ trên ảnh bìa không lặp bất kỳ từ nào của nhau, cùng khóa chặt lời hứa mở đầu 0–3 giây (*nấu cơm dưới máy bay địch mà không lộ khói*), đồng thời hình mặt cắt lòng đất rực lửa kết hợp 3 chữ `HÓA THÀNH SƯƠNG!` đánh trúng khoảng trống trực quan mà các video cũ chưa thể hiện rõ. · **Kế hoạch thử A/B:** Nếu kênh bật *Thử nghiệm & so sánh*, thử cặp **Phương án 1 + Thumbnail 1** (`HÓA THÀNH SƯƠNG!`) với **Phương án 3 + Thumbnail 3** (`SÁNG KIẾN ANH NUÔI`) sau 48 giờ để đối chiếu tỷ lệ bấm xem giữa góc tò mò cơ chế mặt cắt và góc tương phản gắn với chân dung người anh nuôi.

## 3. Ba ý tưởng thumbnail
> **Khổ ảnh bìa (Claude ghi 2026-12-07):** Short → ảnh bìa **dọc 1080×1920**, không phải 16:9 (kệ Shorts cắt ảnh ngang chỉ còn dải giữa — chủ kênh phát hiện ở ep10, ep13). Ba ảnh đã dựng ở `renders/thumbs/thumb_1..3.jpg`: chữ căn giữa phần trên, chủ thể nửa dưới — 1: hình cắt ngang bếp E08 + anh Hoàng Cầm đứng nhìn làn sương; 2: máy bay phi công ngơ ngác trên rừng sương E09; 3: anh Hoàng Cầm nảy ý trên nền bếp lán E03. Phác thảo ngang bên dưới chỉ còn để tham khảo ý tưởng.

> **Dựng bằng asset sẵn có (`render.mjs --thumbs`):** Không mặc định lấy khung 0 dọc nếu bố cục 16:9 ghép lớp rõ chủ thể hơn. Cả 3 phương án dưới đây đều có thể dựng trực tiếp từ bối cảnh 3D trong `assets/broll/` và nhân vật chibi 2D tách lớp trong `assets/cast/` của `03_storyboard.json` (khuôn chibi 2D má hồng đỏ son trong cảnh 3D cách điệu; nhân vật có thật vẽ theo khuôn chung, không giống ảnh chân dung, luôn điềm tĩnh; không máu). Chữ tiếng Việt do khuôn `Thumbnail.tsx` / phần mềm thiết kế chèn bằng font chuẩn — tuyệt đối không để AI vẽ chữ.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
HÓA THÀNH SƯƠNG!
```
- **Chủ thể & cảm xúc:** Anh nuôi Hoàng Cầm chibi (`assets/cast/hc_dung.png` — khuôn chibi 2D chung, không giống ảnh chân dung thật, má hồng đỏ son, mũ nan phủ vài lá ngụy trang, áo kaki ô liu bạc xắn tay, khăn trắng vắt vai, nét mặt điềm tĩnh ấm áp) đặt ở 1/3 trái (~45% khung) bên cạnh nền mặt cắt sa bàn 3D xuyên lòng đất (`assets/broll/E08_cat_ngang.png` — thấy rõ buồng đốt âm đỏ lửa dưới nồi cơm, đường rãnh ngầm phủ cành lá tươi và đất nâu ẩm dẫn luồng khói xám chuyển dần sang làn sương trắng mỏng là là trên mặt cỏ).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Nhân vật `hc_dung.png` chiếm 1/3 trái; chữ 2 dòng cỡ lớn `HÓA THÀNH / SƯƠNG!` đặt ở 1/3 trên bên phải trên mảng nền trời/tán rừng thoáng phía trên mặt đất; dải trung tâm–phải để lộ rõ đường rãnh ngầm và làn sương trắng thoát ra sát cỏ; góc dưới phải là lớp đất nâu cắt ngang đơn giản, không đặt chữ hay chi tiết then chốt.
- **Màu & tương phản:** Ba tông màu chủ đạo gồm **nâu đất – xanh lá rừng** của mặt cắt, ánh lửa **đỏ cam** trong buồng đốt và chữ **vàng sáng / trắng** viền **đen than** dày tạo độ tương phản cao, đọc rõ ở cỡ 168×94 px.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Mặt rừng & tán cây]    HÓA THÀNH         |
  |                         SƯƠNG!            |
  | [Anh nuôi Hoàng Cầm                       |
  |  điềm tĩnh — 45%]      [Mặt cắt bếp âm:   |
  |                         lửa → rãnh → sương|
  |                        [Lớp đất-an toàn]  |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/E08_cat_ngang.png` + `assets/cast/hc_dung.png`. Nếu cần render nền tổng hợp 16:9 bổ sung, dùng prompt sau)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited in the left foreground (horizontal 16:9 composition, main subject occupying 45% of the frame): on the left third, a calm, warm 1951 Vietnamese army field cook in chibi stick-figure proportions (round head half the body height, warm medium-brown skin, short neat mustache, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, round woven rattan helmet with a few green camouflage leaves, faded olive-khaki shirt with sleeves rolled to elbows, white cloth towel over left shoulder, holding a wooden ladle — generic chibi face, no real portrait likeness, no comical expression); on the right two-thirds, a clear educational 3D side cross-section cutaway of the forest ground showing a black pot over glowing orange fire in an underground earthen chamber, connected to gentle upward-sloping underground trenches roofed with fresh green leafy branches and moist brown soil where dark grey smoke gradually cools into thin white mist hugging the grass; upper-right third is open uncluttered daylight sky above the forest floor for negative space; bottom-right corner is plain dark brown earth only. No blood, no text, no letters, no numbers, no flags with symbols, no watermark, no logo.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
ĐỊCH CHẲNG THẤY!
```
- **Chủ thể & cảm xúc:** Máy bay trinh sát Pháp kèm phi công chibi ngơ ngác gãi đầu (`assets/cast/may_bay_ngo.png` — máy bay một cánh trên thân xám thép viền tím than không phù hiệu, phi công phe địch mũ da nâu kính bay đẩy lên trán với nét mặt ngơ ngác kiểu meme đúng quy tắc ứng xử cho phe địch) đặt lớn ở 1/3 trái–giữa (~45–50% khung) lượn trên nền góc cao nhìn xuống tán rừng xanh chỉ có vài dải sương mỏng sát đất, tuyệt nhiên không có cột khói nào (`assets/broll/E09_rung_suong.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chủ thể `may_bay_ngo.png` nổi bật ở 1/3 trái–giữa trên nền trời thoáng; chữ 2 dòng `ĐỊCH CHẲNG / THẤY!` đặt ở 1/3 trên bên phải; phần dưới–giữa là vòm rừng xanh phủ sương mỏng; góc dưới phải là tán rừng sẫm đồng nhất, tránh vùng nhãn thời lượng.
- **Màu & tương phản:** Khối máy bay **xám thép – tím than** và chữ **vàng hòe** viền **đen dày** bật mạnh trên nền trời sáng dịu và thảm rừng **xanh lục**, nhìn ra ngay tình huống trinh sát "mù mục tiêu" ở kích thước nhỏ.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Trời sáng mờ]          ĐỊCH CHẲNG        |
  | [Máy bay trinh sát &    THẤY!             |
  |  phi công ngơ ngác                        |
  |  chibi — 48%]          [Tán rừng xanh &   |
  |                         sương mỏng sát đất|
  |                        [Tán cây-an toàn]  |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/E09_rung_suong.png` + `assets/cast/may_bay_ngo.png`)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character and plane composited in the upper-left foreground (horizontal 16:9 composition, occupying 48% of the frame): on the left third, a toy-proportioned single-propeller high-wing 1950s reconnaissance airplane in slate-grey with dark purple-navy wing trim and no markings, piloted by a baffled chibi cartoon pilot in brown leather cap and pushed-up goggles scratching his head in confusion (warm skin tone, two small soft vermilion-red blush marks on cheeks, thick dark-brown outlines — generic cartoon character, no real person likeness); below and behind on the right, a high-angle view looking down onto a dense green mountain jungle canopy in northern Vietnam with only a few faint wisps of low morning mist hugging the ground and zero smoke columns; upper-right third is open pale sky for negative space; bottom-right corner is plain dark-green tree canopy only. No blood, no text, no letters, no numbers, no flags with symbols, no watermark, no logo.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
SÁNG KIẾN ANH NUÔI
```
- **Chủ thể & cảm xúc:** Anh nuôi Hoàng Cầm chibi cầm xẻng đào bếp (`assets/cast/hc_dao.png` — khuôn chibi 2D chung, má hồng đỏ son, mũ nan phủ lá, áo kaki ô liu bạc xắn tay, khăn trắng vắt vai, dáng vẻ điềm tĩnh, tập trung) đặt ở 1/3 trái (~45% khung) trên nền khu bếp lán ẩn dưới tán rừng ban ngày (`assets/broll/E03_bep_lan_rung.png` — hố bếp đào chìm có nồi cơm quân dụng đen đặt khít miệng bếp, lửa ấm bên dưới mà khoảng không phía trên trong veo không một sợi khói).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Nhân vật `hc_dao.png` ở 1/3 trái; chữ 2 dòng `SÁNG KIẾN / ANH NUÔI` đặt ở 1/3 trên bên phải trên khoảng vòm lá/bầu trời thoáng; hố bếp đất với nồi quân dụng nằm ở trung tâm–phải; góc dưới phải là nền đất nâu trống, không bị nhãn thời lượng che mất nồi cơm hay nhân vật.
- **Màu & tương phản:** Quân phục **xanh ô liu** + khăn trắng và ánh lửa **cam ấm** nơi cửa bếp nổi trên nền đất **nâu sẫm** – tán rừng **xanh mát**; chữ **trắng ngà / vàng sáng** viền **đen than** dày sắc nét trên điện thoại.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Tán rừng & khoảng trời] SÁNG KIẾN        |
  |                          ANH NUÔI         |
  | [Anh nuôi Hoàng Cầm                       |
  |  cầm xẻng — 45%]        [Hố bếp âm & nồi  |
  |                          quân dụng đỏ lửa]|
  |                         [Nền đất-an toàn] |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/E03_bep_lan_rung.png` + `assets/cast/hc_dao.png`)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): low wide-angle view in a hidden daytime jungle clearing in northern Vietnam, 1951; on the left third, a calm, dignified Vietnamese army cook in chibi stick-figure proportions (round head half the body height, warm medium-brown skin, short neat mustache, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, round woven rattan helmet with green leaves, faded olive-khaki shirt with rolled sleeves, white towel over left shoulder — generic chibi face, no real portrait likeness, no comical expression) holds a short shovel; in the center-right midground, a round black army cooking pot sits snugly over an underground earthen stove pit with warm orange fire glowing inside a small low arched fire door while the air above is crystal clear with zero smoke; upper-right third has dark green canopy shadow for clean negative space; bottom-right corner is plain bare brown earth only. No blood, no text, no letters, no numbers, no flags with symbols, no watermark, no logo.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Làm sao bếp Hoàng Cầm nấu cơm ngay dưới máy bay địch mà không lộ khói?
Trong 1 phút, bạn sẽ thấy mặt cắt chiếc bếp biến khói thành sương sớm.

Mùa đông năm 1951, trong Chiến dịch Hòa Bình, máy bay trinh sát Pháp săn từng làn khói bếp để gọi bom đạn dội xuống. Bộ đội chỉ dám nấu ban đêm, nghe tiếng máy bay là phải dập lửa khiến nồi cơm lúc khê, lúc sống. Khi cần nấu cả ngày lẫn đêm mà không lộ khói, bài toán ấy đặt lên vai anh nuôi Hoàng Cầm của Đại đoàn 308.

Để ý làn khói bếp nhà dân lượn quanh mái nhà thay vì vọt thẳng lên trời, anh nghĩ ra chiếc bếp đào chìm dưới đất, cửa bếp che kín ánh lửa. Khói bò qua những đường rãnh dài nhiều mét phủ cành lá tươi và đất ẩm, nguội dần, loãng dần rồi thoát ra sát mặt đất như sương sớm — máy bay lượn trên đầu cũng chẳng thấy gì.

Ngày 18/9/1952, Bác Hồ viết riêng một bài báo về người chiến sĩ nấu bếp này; tháng 10/1952, đơn vị lấy tên anh đặt cho chiếc bếp trước khi theo bộ đội ra khắp mặt trận Điện Biên Phủ năm 1954. Hơn bảy mươi năm sau, tháng 9/2026 (lễ tại Sư đoàn 308 ngày 17/9/2026), anh nuôi Hoàng Cầm được truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.

👉 Xem thêm các tập cùng mạch kháng chiến chống Pháp trên kênh: chuyện Anh hùng Tô Vĩnh Diện kéo pháo ra và chiến dịch Điện Biên Phủ 1954.

📚 Nguồn tham khảo
- [F1, F3, F12, F14, F15, B11] Báo Thanh Niên, Báo Tiền Phong, Báo Dân Việt & Báo Quân đội nhân dân (qdnd.vn) — Lễ truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân cho Đại úy Hoàng Cầm tại Sư đoàn 308 (17/9/2026), vai trò tiểu đội trưởng nuôi quân Đại đoàn 308, bài báo "Chiến sĩ nấu bếp Hoàng Cầm" (18/9/1952) và sự kiện đặt tên bếp (10/1952).
- [F6, F12, B11] Báo Nhân Dân (nhandan.vn — bài "Tìm lại người nhóm lửa") & Thông tấn xã Việt Nam / VietnamPlus (vietnamplus.vn — bài "Bếp Hoàng Cầm - ấm lòng người chiến sỹ tiền phương") — Sự ra đời của bếp trong Chiến dịch Hòa Bình mùa đông 1951 và việc ứng dụng khắp mặt trận Điện Biên Phủ.
- [F4, F5, F7, B11] Báo Người Quan Sát (nguoiquansat.vn) & Báo Quân đội nhân dân (qdnd.vn) — Yêu cầu giấu khói trước máy bay trinh sát Pháp, hạn chế của cách nấu ban đêm và ý tưởng từ làn khói lượn quanh mái bếp nhà dân.
- [F8, F9, F10, B11] Tài liệu huấn luyện hậu cần "Kỹ thuật đào và sử dụng bếp Hoàng Cầm" — Nguyên lý bếp đào chìm, cửa bếp che ánh lửa, các nhánh rãnh tản khói phủ cành lá tươi và đất ẩm (hình cắt ngang trong video là hình minh họa, không theo tỉ lệ).

🎵 Nhạc & hình ảnh
- Hình ảnh nhân vật chibi 2D tách lớp & bối cảnh 3D: tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (nhân vật lịch sử vẽ theo khuôn chibi chung, không giống ảnh chân dung; một số nền dùng lại từ ep13 và ep14).
- Giọng đọc AI (TTS Tony Hoang — ElevenLabs); nhạc nền và hiệu ứng âm thanh theo thư viện sản xuất của kênh.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#BepHoangCam #LichSuVietNam #DienBienPhu #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
bếp Hoàng Cầm, bep hoang cam, bếp không khói Hoàng Cầm, bep khong khoi hoang cam, anh nuôi Hoàng Cầm, anh nuoi hoang cam, cấu tạo bếp Hoàng Cầm, cau tao bep hoang cam, nguyên lý bếp Hoàng Cầm, bếp không khói kháng chiến, chiến dịch Hòa Bình 1951, Đại đoàn 308, bếp Hoàng Cầm Điện Biên Phủ, Hoàng Cầm Anh hùng lực lượng vũ trang, vì sao bếp Hoàng Cầm không có khói, ai sáng chế bếp Hoàng Cầm, lịch sử Việt Nam, lich su viet nam, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Trước khi xem hình cắt ngang trong video, bạn từng nghĩ bếp Hoàng Cầm làm cách nào để giấu khói — và ngoài chiếc bếp này, bạn muốn kênh kể tiếp về sáng chế nào của bộ đội thời kháng chiến?

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI giả người thật (TTS ElevenLabs — giọng Tony Hoang, `voice: tts` trong `00_input_brief.md`) và toàn bộ hình ảnh nhân vật chibi 2D tách lớp + bối cảnh 3D tự tạo bằng AI (`ChatGPT image qua Codex` trong `03_storyboard.json`). Bắt buộc bật khai báo nội dung tổng hợp khi upload theo `STUDIO_RULES.md` mục 7 và `projects/meo_ham_hoc/rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — chủ kênh xác nhận 2026-12-07: "Không dành cho trẻ em nhé" (chủ đề lịch sử kháng chiến, khán giả mục tiêu của kênh là học sinh THCS–THPT và người trẻ 13–24 tuổi theo `project.json`).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; **chủ kênh xác nhận** nếu thay đổi).
- [x] Danh mục & ngôn ngữ: Danh mục **Giáo dục**, ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video (cùng một lời hứa chính với hook 0–3 giây về cách bếp Hoàng Cầm giấu khói dưới máy bay trinh sát Pháp; nhân vật anh Hoàng Cầm vẽ theo khuôn chibi 2D chung của kênh, không giống ảnh chân dung thật, điềm tĩnh không làm trò cười; cảnh mặt cắt gắn nhãn *"Hình minh họa, không theo tỉ lệ"*; tuân thủ tuyệt đối kịch bản đã duyệt và mục "Dùng" của `B11`: không dùng chuyện nấu cám lợn/hun chuột, không dùng tên "Đầm già", không nêu số đo bếp, không trích câu trong bài báo hay tự thuật, không nêu "cách hào địch vài chục mét" hay "55.000 quân", ghi đúng thời điểm truy tặng Anh hùng tháng 9/2026 — lễ tại Sư đoàn 308 ngày 17/9/2026).
- [x] Đã ghi nguồn mọi số liệu thực sự dùng trong kịch bản (`[F1]`, `[F3]`, `[F4]`, `[F5]`, `[F6]`, `[F7]`, `[F8]`, `[F9]`, `[F10]`, `[F12]`, `[F14]`, `[F15]` cùng đối chiếu `B11`) và giấy phép các asset AI trong `03_storyboard.json`.
