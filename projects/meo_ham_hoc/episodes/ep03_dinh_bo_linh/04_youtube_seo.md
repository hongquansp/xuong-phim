---
ep_id: ep03_dinh_bo_linh
file: 04_youtube_seo
gate: G5
gate_status: review         # draft | review | approved | changes_requested — v4 sửa 1 câu mô tả → chờ chủ kênh duyệt lại
approved_by: null
approved_at: null
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep03 bằng lời 2026-11-28 (Claude ghi): 'Bạn có toàn quyền quyết định trong video này, không cần chờ tôi duyệt cái gì cả'. Claude chọn tiêu đề 1 + thumbnail 1 theo đề xuất của gói SEO; Claude sửa 1 câu mô tả ('thu phục nhiều sứ quân' → 'thu phục một số người như Phạm Bạch Hổ và các hậu duệ nhà Ngô') cho đúng mục B11. · v4 2026-11-30: mô tả 'treo con trai lên ngọn sào bắt hàng' → 'bắt con trai làm con tin để ép hàng' (khớp lời B04 mới, bỏ tả cảnh trẻ em bị treo) — chờ chủ kênh duyệt lại G5."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-11-28
---

# Gói xuất bản YouTube — ep03_dinh_bo_linh

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` đã `gate_status: approved` (`G2`, chủ kênh ủy quyền toàn bộ tập tại `STATUS.md` T-013) · `03_storyboard.json` tồn tại với `gate.status: draft` (đang tạo ảnh), `timing_source: measured`, định dạng `short` dọc 9:16 (`1080×1920`, `60,3` giây / `1.808` khung, `28` cảnh) · Shorts không áp dụng `CHAPTERS`.

## 1. Định vị
- **Từ khóa chính:** `Đinh Bộ Lĩnh`
- **Từ khóa phụ:** `12 sứ quân`, `Đinh Tiên Hoàng`, `Trần Lãm`, `Đại Cồ Việt`, `cờ lau tập trận`, `Bố Hải Khẩu`, `Hoa Lư`
- **Ý định tìm kiếm của người xem:**
  - Trên *YouTube Search*: tìm lời giải ngắn gọn về cách Đinh Bộ Lĩnh thống nhất 12 sứ quân, vai trò của Trần Lãm ở Bố Hải Khẩu, sự thật về tích tương truyền cờ lau tập trận và mốc lập nước Đại Cồ Việt năm 968.
  - Trên *Shorts Feed* (khán giả 16–35 tuổi đã học qua ở trường): bị thu hút bởi nghịch lý chiến lược đằng sau bài học quen thuộc — muốn làm chủ cả nước lại mở đầu bằng việc đi làm con nuôi của một sứ quân khác, rồi vừa đánh vừa thu phục để thống nhất trong khoảng hai năm.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Biết vì sao một cậu bé chăn trâu thống nhất được đất nước đang chia làm 12 — và vì sao bước đầu tiên của ông lại là đi làm con nuôi người khác.
- **Cảm xúc kích hoạt chính:** **Tò mò vì nghịch lý → Căng thẳng trước áp lực → Thán phục & ấm áp ở cú lật cuối** (từ câu hỏi *"muốn làm vua lại đi làm con nuôi?"* đến cảnh bị ép hàng ở Hoa Lư, chiến lược vừa đánh vừa thu phục và bất ngờ về người cha nuôi trong 12 sứ quân).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Đinh Bộ Lĩnh: Muốn làm vua lại đi làm con nuôi?
```
- Số ký tự: **47** · Từ khóa ở nửa đầu: **có** (ký tự 1–12) · Rủi ro: Kịch bản `B01` mở bằng lời đọc *"Muốn làm chủ cả nước, ông lại đi làm con nuôi"* và chữ trên màn hình *"LÀM VUA… LẠI ĐI LÀM CON NUÔI?"*, kết ở `B12` bằng mốc lập nước Đại Cồ Việt (Đinh Tiên Hoàng); tuy nhiên câu hỏi mở đòi hỏi người xem ở lại qua phần bối cảnh `B02–B05` để hiểu động lực xuống Bố Hải Khẩu. Bù lại, đánh thẳng vào hook giây 0 nên giữ nhịp rất sát video.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Đinh Bộ Lĩnh thống nhất 12 sứ quân trong khoảng 2 năm
```
- Số ký tự: **53** · Từ khóa ở nửa đầu: **có** (ký tự 1–12) · Rủi ro: Nêu trực tiếp kết quả thống nhất trong khoảng 2 năm nên bớt yếu tố bất ngờ về tiến độ, nhưng khớp chuẩn xác dữ kiện lệch nguồn về năm kết thúc chiến sự (nói *"khoảng 2 năm"*), đánh đúng nhóm người xem tìm kiếm thông tin lịch sử ngắn gọn trên Search.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Đinh Bộ Lĩnh thắng không nhờ đánh hết 12 sứ quân
```
- Số ký tự: **48** · Từ khóa ở nửa đầu: **có** (ký tự 1–12) · Rủi ro: Có thể khiến người xem hiểu nhầm là ông ít giao tranh; kịch bản xử lý rõ ở `B11` là **"vừa đánh vừa thu phục"** (đánh bại các thế lực ngoan cố và thu phục một số sứ quân như Trần Lãm, con cháu nhà Ngô) chứ không nói "chủ yếu thu phục" hay "không cần đánh". Rất hợp để phá định kiến quen thuộc của khán giả trẻ.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì trên *Shorts Feed* câu hỏi *"Muốn làm vua lại đi làm con nuôi?"* tạo khoảng trống tò mò ngay lập tức, khớp đúng câu hook 11 âm tiết đầu tiên của `B01`, đồng thời giữ kín hoàn toàn hai cú lật (chiến lược vừa đánh vừa thu phục và người sứ quân không phải đánh chính là cha nuôi). Độ dài 47 ký tự hiển thị trọn vẹn trên di động. · **Kế hoạch thử A/B:** Trong 24–48 giờ đầu (qua *Thử nghiệm & so sánh* nếu kênh bật tính năng, hoặc theo dõi tỉ lệ *Chọn xem so với Vuốt bỏ qua* và *Tỉ lệ giữ chân*), so sánh **Cặp A (Tiêu đề 1 + Thumbnail 1 — nghịch lý hành động)** với **Cặp B (Tiêu đề 3 + Thumbnail 3 — phản trực giác vừa đánh vừa thu phục)**. Về dài hạn khi tích lũy lượt tìm kiếm (*evergreen*), có thể đối chiếu thêm **Phương án 2**.

## 3. Ba ý tưởng thumbnail

> **Lưu ý riêng cho YouTube Shorts & phong cách kênh:** Toàn bộ hình ảnh bám sát phong cách **tranh dân gian Đông Hồ 2D phẳng** (`projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn **Người Hạt Gạo**; bảng màu riêng của tập: Đinh Bộ Lĩnh **vàng hòe**, Trần Lãm **đỏ son nhạt**, các sứ quân khác dùng **cờ trơn nhiều màu**, tuyệt đối không dùng xám thép/tím than của quân xâm lược; không vẽ chữ trong ảnh, không chân dung người thật hay giống tượng/tranh thờ). Khi đăng Shorts, chủ kênh có thể lấy ảnh gốc sạch chữ tương ứng trong `assets/broll/` (chờ hoàn tất G3/G4) hoặc tạo ảnh bìa riêng theo prompt Nano Banana 2 không chữ bên dưới rồi thêm chữ bằng phần mềm thiết kế.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
NƯỚC CỜ NGƯỢC ĐỜI
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Lấy từ storyboard:* dùng ảnh gốc **`assets/broll/I01.png`** (cảnh `S001`/`S002`, bản sạch trước khi Remotion chèn chữ `hook_title`) rồi thêm chữ `NƯỚC CỜ NGƯỢC ĐỜI` ở 1/3 trên.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để phóng cận hơn dáng cúi chào của Đinh Bộ Lĩnh trước Trần Lãm bên cửa biển.
- **Chủ thể & cảm xúc:** Hai nhân vật khuôn **Người Hạt Gạo** ở trung cảnh chiếm ~50% khung: Đinh Bộ Lĩnh trưởng thành (mũ trụ và giáp vảy **vàng hòe** + nâu đất) chắp tay cúi chào điềm tĩnh trước lão tướng **Trần Lãm** (râu bạc, mũ quan tròn đen, áo thụng **đỏ son nhạt**, cầm gậy) mỉm cười hiền hậu (E2) trước cửa biển Bố Hải Khẩu nhiều thuyền buồm — thể hiện rõ ngay cú rẽ chiến lược tưởng ngược đời.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `NƯỚC CỜ NGƯỢC ĐỜI` (4 từ, 0 từ trùng tiêu đề 1) đặt ở **1/3 trên chính giữa – lệch trái** trên nền trời giấy điệp ngà thoáng; cặp nhân vật đặt ở **1/3 giữa**; **1/4 dưới và góc dưới phải** là mặt sân đất nâu phẳng và gợn nước xanh chàm, tránh nhãn thời lượng.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **vàng hòe** (giáp Đinh Bộ Lĩnh) và **đỏ son nhạt** (áo Trần Lãm) nổi trên nền **xanh chàm** của cửa biển và giấy điệp ngà `#EFE4CC`; chữ trắng ngà hoặc vàng hòe viền đen than `#2B1D14` dày.
- **Phác thảo:**
  ```
  +------------------------------+
  | [NƯỚC CỜ NGƯỢC ĐỜI]          |
  |                (Thuyền buồm) |
  |   /Đinh Bộ Lĩnh\   /Trần Lãm\|
  |  |  (Giáp vàng) | | (Đỏ son) |
  |  |   cúi chào   | |  mỉm cười|
  |   \____________/   \________/|
  |  (Sân nâu & nước) [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): centered midground occupying 50 percent of the frame showing a 10th-century Vietnamese leader wearing a pagoda-tree-yellow helmet with black trim, pagoda-tree-yellow and earth-brown scale armor and an earth-brown cape bowing respectfully with clasped hands before a kindly elderly warlord with a long white beard, a round black official hat and a pale vermilion robe holding a walking stick and smiling warmly; behind them a river-mouth harbor in deep indigo water with wooden sailboats and a plain pale vermilion swallow-tail flag; clean uncluttered shell-white sky in the upper third for title space and calm flat earth-brown courtyard across the bottom-right corner for negative space. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No photorealistic face, no real-person likeness, no statue likeness, no temple painting likeness, no steel-grey armor, no dark purple, no text, no letters, no numbers, no watermark, no logo
  ```

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
12 MẢNH THÀNH MỘT
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Lấy từ storyboard:* dùng ảnh gốc **`assets/broll/M2.png`** (`S022`) hoặc **`assets/broll/M3.png`** (`S025` — bản sạch trước khi Remotion chèn chữ) thể hiện bản đồ các lá cờ sứ quân chuyển sang vàng hòe.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để phóng to cảnh bản đồ 12 lá cờ đang nhập về một lá cờ vàng hòe nổi bật giữa vùng núi đá vôi.
- **Chủ thể & cảm xúc:** Bản đồ châu thổ sông Hồng vẽ theo lối tranh khắc gỗ Đông Hồ (chiếm ~55% vùng tâm khung, không người): phía trên – xung quanh là các lá cờ đuôi nheo trơn nhiều màu đang nghiêng ngả hoặc chuyển màu, nổi bật nhất ở trung tâm và vùng núi đá vôi là **một lá cờ vàng hòe cỡ lớn** tung bay trên tòa thành nhỏ — truyền tải trực diện hình ảnh 12 mảnh thu về một mối.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `12 MẢNH THÀNH MỘT` (4 từ, 0 từ trùng tiêu đề 2) đặt ở **1/3 trên chính giữa – trái** trên nền mây xoắn giấy điệp thoáng; cụm thành Hoa Lư và lá cờ vàng hòe chủ đạo đặt ở **vùng tâm – 1/3 giữa**; **góc dưới phải** là dải biển xanh chàm phẳng với gợn sóng nhỏ, tránh nhãn thời lượng.
- **Màu & tương phản:** 3 màu chính — **giấy điệp ngà & xanh lục** (đồng bằng), **vàng hòe `#E0A82E`** (lá cờ thống nhất nổi bật), **xanh chàm `#2F4A78`** (sông biển); chữ đỏ son `#B83A2E` hoặc trắng ngà viền đen than đậm.
- **Phác thảo:**
  ```
  +------------------------------+
  | [12 MẢNH THÀNH MỘT]          |
  |                              |
  |    (Cờ màu ngả)  (Cờ vàng)   |
  |        \    |      /         |
  |      [Cờ vàng hòe lớn]       |
  |     /Núi đá Hoa Lư___\       |
  |  (Biển xanh chàm) [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): elevated folk-print map of the northern Vietnamese river delta occupying 55 percent of the middle frame, indigo river branches and leaf-green fields; in the center-left among limestone karst peaks rises a small earthen walled capital flying one large prominent pagoda-tree-yellow swallow-tail banner, while across the delta several smaller plain colored flags (green, light blue, orange, pale vermilion, brown) tilt down or turn into pagoda-tree-yellow flags; clean uncluttered warm shell-white paper sky with tiny spiral clouds in the upper third and calm flat deep-indigo sea water across the bottom-right corner for negative space. No people, no real-person likeness, no text, no letters, no labels, no numbers, no watermark, no logo
  ```

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
LẤY LÒNG THIÊN HẠ
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Lấy từ storyboard:* dùng ảnh gốc **`assets/broll/I18.png`** (cảnh `S024`, bản sạch trước khi Remotion chèn chữ) hoặc tạo ảnh riêng theo prompt bên dưới.
- **Chủ thể & cảm xúc:** Trung cảnh nhân vật khuôn **Người Hạt Gạo** chiếm ~50% khung: Đinh Bộ Lĩnh (mũ trụ và giáp vảy **vàng hòe** + nâu đất, nét mặt điềm tĩnh nhân hậu) đang cúi xuống nhẹ nhàng đỡ tay nâng một thủ lĩnh trẻ áo **xanh chàm** (đại diện hậu duệ nhà Ngô quy phục) đứng dậy trong sân thành yên bình, không gươm giáo tuốt trần — làm rõ ý *"không đánh hết"* mà là thu phục để lấy lòng người.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `LẤY LÒNG THIÊN HẠ` (4 từ, 0 từ trùng tiêu đề 3) đặt ở **1/3 trên lệch trái** trên nền trời vàng nhạt/giấy điệp thoáng; hai nhân vật ở **vùng tâm – 1/3 giữa** tạo thế đối xứng ấm áp; **1/4 dưới và góc dưới phải** chỉ để mặt sân nâu đất phẳng, chừa lề an toàn khỏi nhãn thời lượng.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **vàng hòe `#E0A82E`** (Đinh Bộ Lĩnh), **xanh chàm `#2F4A78`** (áo nhân vật quy phục) và **nâu đất `#8A5A3B`** (tường lũy & sân) trên nền giấy điệp ngà; chữ trắng ngà viền đen than dày.
- **Phác thảo:**
  ```
  +------------------------------+
  | [LẤY LÒNG THIÊN HẠ]          |
  |                              |
  |   /Đinh Bộ Lĩnh\             |
  |  | (Giáp vàng)  |--nâng tay  |
  |  |  ấm áp, vững |  /Áo chàm\ |
  |   \____________/  | quỳ hàng||
  |  (Sân nâu phẳng)  [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): centered midground occupying 50 percent of the frame showing a 10th-century Vietnamese leader wearing a pagoda-tree-yellow helmet with black trim, pagoda-tree-yellow and earth-brown scale armor and an earth-brown cape gently lifting a kneeling young nobleman in a deep-indigo robe up by the hands with a calm generous expression, peaceful earth-brown courtyard with a plain pagoda-tree-yellow swallow-tail flag in the background, no weapons drawn; clean uncluttered warm shell-white sky in the upper third and flat calm earth-brown courtyard across the bottom-right corner for negative space. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No photorealistic face, no real-person likeness, no statue likeness, no temple painting likeness, no steel-grey armor, no dark purple, no text, no letters, no numbers, no watermark, no logo
  ```

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Đinh Bộ Lĩnh thống nhất 12 sứ quân thế nào?
Bước đầu tiên của ông lại là đi làm con nuôi của một sứ quân khác.

Tiếp nối câu chuyện sau chiến thắng Bạch Đằng của Ngô Quyền, khi triều Ngô suy yếu và sụp đổ vào năm 965, đất nước rơi vào cục diện 12 sứ quân chia cắt. Tương truyền thuở nhỏ Đinh Bộ Lĩnh chăn trâu, cầm bông lau làm cờ tập trận ở Hoa Lư; lớn lên giữ một vùng núi hẹp, thậm chí từng bị quân nhà Ngô bắt con trai làm con tin để ép hàng nhưng ông vẫn không khuất phục.

Thay vì một mình đánh tất cả ngay từ đầu, ông dắt con xuống vùng cửa biển giàu có Bố Hải Khẩu xin nương nhờ sứ quân Trần Lãm — được Trần Minh Công nhận làm con nuôi, giao cho cầm quân và lập công nên gọi là Vạn Thắng Vương. Sau khi Trần Lãm mất, tiếp nhận đạo quân và nguồn lực cửa biển, Đinh Bộ Lĩnh vừa đánh vừa thu phục: đánh bại những thế lực ngoan cố, đồng thời thu phục một số người như Phạm Bạch Hổ và các hậu duệ nhà Ngô để lấy lòng thiên hạ. Chỉ trong khoảng hai năm, 12 mảnh thu về một mối; năm 968 ông lên ngôi Hoàng đế (Đinh Tiên Hoàng), lập nước Đại Cồ Việt tại Hoa Lư.

📚 Nguồn tham khảo
- Sử liệu chính về Đinh Tiên Hoàng, 12 sứ quân, Trần Lãm và nước Đại Cồ Việt (trích Đại Việt sử ký toàn thư, Việt sử tiêu án, Việt Nam sử lược): https://vi.wikipedia.org/wiki/%C4%90inh_Ti%C3%AAn_Ho%C3%A0ng
- Các tích tương truyền tuổi thơ (cờ lau tập trận) và tư liệu địa phương về Bố Hải Khẩu: ghi nhận theo Đại Việt sử ký toàn thư (Bản kỷ I, Ngoại kỷ V), Việt Nam sử lược và Nam Hải dị nhân liệt truyện.

🎵 Nhạc & hình ảnh
- Hình ảnh minh họa 2D (phong cách tranh Đông Hồ): tự tạo bằng AI (Gemini), có dùng lại 1 ảnh nhân vật Ngô Quyền từ tập trước (Trận Bạch Đằng) của kênh.
- Giọng đọc, nhạc nền & hiệu ứng âm thanh (SFX): tạo bằng ElevenLabs (gói trả phí Starter).

Theo dõi kênh để xem thêm những câu chuyện "vì sao" của lịch sử Việt Nam!

#dinhbolinh #12suquan #lichsuvietnam #shorts #tranhdongho
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Đinh Bộ Lĩnh, dinh bo linh, 12 sứ quân, 12 su quan, Đinh Tiên Hoàng, dinh tien hoang, Trần Lãm, tran lam, Đại Cồ Việt, dai co viet, cờ lau tập trận, co lau tap tran, Bố Hải Khẩu, Hoa Lư, cục diện 12 sứ quân, Đinh Bộ Lĩnh dẹp 12 sứ quân, Đinh Bộ Lĩnh thống nhất 12 sứ quân, Đinh Bộ Lĩnh Trần Lãm, Vạn Thắng Vương, Ngô Quyền, lịch sử Việt Nam, lich su viet nam, lịch sử 2D, tranh Đông Hồ, shorts lịch sử, kể chuyện lịch sử
```

## 6. Bình luận ghim (tùy chọn)

> Theo bạn, nếu Đinh Bộ Lĩnh không xuống Bố Hải Khẩu nương nhờ Trần Lãm trước mà giữ vùng núi Hoa Lư đánh thẳng từ đầu, cục diện 12 sứ quân có thể khép lại chỉ trong khoảng hai năm không? Chia sẻ góc nhìn của bạn bên dưới nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **CÓ** — lý do: video sử dụng giọng đọc AI tự nhiên giống người thật (`voice: tts` — ElevenLabs `Tony Hoang`, model `eleven_v4`, gói trả phí Starter). Về phần hình ảnh, toàn bộ hình minh họa trong `03_storyboard.json` là **tranh dân gian Đông Hồ 2D phẳng cách điệu** (tự tạo bằng AI Gemini/Nano Banana, kèm 1 ảnh nhân vật Ngô Quyền dùng lại từ tập `ep02_coc_bach_dang` của kênh), **không** có cảnh `"AI realistic"` hay mô phỏng người thật/ảnh chụp thật.
- [ ] "Dành cho trẻ em": **chủ kênh xác nhận** khi upload (tệp khán giả mục tiêu trong `00_input_brief.md` là 16–35 tuổi, nội dung giải thích lịch sử phổ thông — chủ kênh kiểm tra và xác nhận thiết lập phù hợp khi đăng).
- [ ] Quảng cáo trả phí / tài trợ: **chủ kênh xác nhận** khi upload (`00_input_brief.md` không có nội dung tài trợ hay quảng cáo trả phí).
- [x] Tiêu đề & thumbnail đúng với nội dung video (bám sát kịch bản `60,3` giây / `28` cảnh: dùng *"vừa đánh vừa thu phục"*, *"tương truyền"* cho tích cờ lau, *"khoảng hai năm"*, *"cục diện 12 sứ quân"*, không nêu năm Trần Lãm mất, không hứa các chi tiết ngoài kịch bản như vạc dầu/hổ báo hay Hoa Lư 10 đoạn tường; không lặp chữ giữa tiêu đề và thumbnail đi cặp).
- [x] Đã ghi nguồn mọi số liệu kịch bản dùng (`F1, F2, F3, F4, F5, F6, F7, F8, F12` theo đúng mức đã xác nhận tại mục B11 của `01_research_or_dna.md` — chỉ gắn URL Wikipedia tiếng Việt *"Đinh Tiên Hoàng"* đã mở trực tiếp, nêu tên sách gốc không bịa URL) và nguồn asset (ảnh Gemini AI + 1 ảnh dùng lại từ tập trước của kênh; giọng, nhạc nền và SFX từ ElevenLabs gói trả phí Starter).
