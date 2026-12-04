---
ep_id: ep04_tay_son_than_toc
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-11-28
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep04 bằng lời 2026-11-28 (Claude ghi): 'ủy quyền toàn bộ như ep03'. Claude chọn tiêu đề 1 + thumbnail 1 (đề xuất của Antigravity); đã sửa 2 câu mô tả cho khớp kịch bản (ván ghép; cầu gãy do quân Thanh chen nhau chạy theo)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1           # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1       # 1 | 2 | 3
updated: 2026-11-28
---

# Gói xuất bản YouTube — ep04_tay_son_than_toc

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` đã `gate_status: approved` (`G2`, chủ kênh ủy quyền toàn bộ tập tại `STATUS.md` T-014) · `03_storyboard.json` tồn tại với `gate.status: draft` (đang tạo ảnh), `timing_source: measured`, định dạng `short` dọc 9:16 (`1080×1920`, `61,333` giây / `1.840` khung, `26` cảnh) · Shorts không áp dụng `CHAPTERS`.

## 1. Định vị
- **Từ khóa chính:** `Quang Trung đại phá quân Thanh`
- **Từ khóa phụ:** `hành quân thần tốc`, `Tây Sơn`, `trận Ngọc Hồi Đống Đa`, `Ngọc Hồi Đống Đa 1789`, `Quang Trung Nguyễn Huệ`, `Tết Kỷ Dậu 1789`, `ăn Tết trước`, `ván ghép bọc rơm ướt`, `Tôn Sĩ Nghị`, `phòng tuyến Tam Điệp`
- **Ý định tìm kiếm của người xem:**
  - Trên *YouTube Search*: tìm lời giải ngắn gọn vì sao cuộc hành quân và tiến công Tết Kỷ Dậu 1789 của Quang Trung lại diễn ra nhanh đến vậy, chiến thuật ván ghép bọc rơm ướt ở đồn Ngọc Hồi hoạt động thế nào, và mốc vào Thăng Long mùng 5 Tết.
  - Trên *Shorts Feed* (khán giả 16–35 tuổi): bị kéo vào bởi nghịch lý chiến lược ngay giây đầu — sắp đánh trận lớn nhất đời lại cho quân ăn Tết trước, hẹn mồng 7 nhưng mồng 5 đã vào Thăng Long.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Biết vì sao quân Tây Sơn đánh tan quân Thanh chỉ trong mấy ngày Tết Kỷ Dậu — và vì sao lời hẹn "mồng bảy" lại thành "mồng năm".
- **Cảm xúc kích hoạt chính:** **Tò mò trước hành động ngược đời → Căng thẳng trước sự chủ quan của đối phương → Thán phục cơ chế thực chiến → Hả hê, đắc ý ở cú lật mùng 5** (khớp nhịp 5 chặng `dna_kechuyen_nghichly_nhanvat_short`).
- **Gợi ý lịch đăng:** Đăng vào dịp **gần Tết Nguyên đán** (tối ưu mức độ liên quan theo mùa cho chủ đề *"ăn Tết trước rồi đánh"* và Tết Kỷ Dậu).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Quang Trung đại phá quân Thanh: Sao lại ăn Tết trước?
```
- Số ký tự: **53** · Từ khóa ở nửa đầu: **có** (ký tự 1–30) · Rủi ro: Câu hỏi mở thẳng vào hook `B01` (*"Sắp vào trận lớn nhất đời. Ông lại cho quân ăn Tết trước."*), giấu kết quả mồng 5 và mẹo ván rơm ướt; đòi hỏi người xem nán lại qua 2 cảnh thiết lập bối cảnh `B03–B05` để nhận câu trả lời trọn vẹn ở `B06–B12`. Độ dài 53 ký tự hiển thị trọn vẹn trên di động.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Quang Trung đại phá quân Thanh: Vào Thăng Long sớm 2 ngày
```
- Số ký tự: **57** · Từ khóa ở nửa đầu: **có** (ký tự 1–30) · Rủi ro: Tiết lộ trước kết quả *"sớm 2 ngày"* (`B12–B13`), giảm bớt độ bất ngờ ở cú lật cuối, nhưng vẫn giữ câu hỏi *"sớm hơn so với lời hẹn nào và làm bằng cách nào?"* để kéo lượt xem, đồng thời ăn rất khớp với cụm tìm kiếm phổ biến trên YouTube Search.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Quang Trung đại phá quân Thanh: Lấy rơm ướt chắn đạn?
```
- Số ký tự: **53** · Từ khóa ở nửa đầu: **có** (ký tự 1–30) · Rủi ro: Nhấn mạnh chi tiết *"rơm ướt chắn đạn"* nghe rất phản trực giác; trong thực tế kịch bản (`B07–B08`) là *"sách xưa kể"* về **ván gỗ ghép 3 lớp bọc rơm ướt** phối hợp nhau (ván dày đỡ đạn, rơm ướt khó bắt lửa) và chỉ là một phần của lý do thắng nhanh bên cạnh yếu tố tốc độ – bất ngờ ngày Tết. Đi cặp với Thumbnail 3 (`VÁN GHÉP CHỐNG LỬA`) sẽ bổ sung đúng ngữ cảnh hai lớp vật liệu.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì trên *Shorts Feed* câu hỏi *"Sao lại ăn Tết trước?"* đánh trúng giây 0 của kịch bản (`B01`), kích thích tò mò ngay lập tức mà không làm lộ cú lật *"hẹn mồng 7 → vào mồng 5"* hay cơ chế ván rơm ướt. Độ dài 53 ký tự gọn đẹp trên mọi màn hình di động. · **Kế hoạch thử A/B:** Trong 24–48 giờ đầu (qua *Thử nghiệm & so sánh* nếu kênh bật tính năng, hoặc theo dõi tỉ lệ *Chọn xem so với Vuốt bỏ qua* và *Tỉ lệ giữ chân*), thử **Cặp A (Tiêu đề 1 + Thumbnail 1 — nghịch lý ăn Tết trước)** đối đầu **Cặp C (Tiêu đề 3 + Thumbnail 3 — phản trực giác ván rơm ướt)**; khi video chuyển sang giai đoạn tích lũy tìm kiếm (*evergreen*) quanh dịp Tết, đối chiếu thêm **Phương án 2**.

## 3. Ba ý tưởng thumbnail

> **Lưu ý riêng cho YouTube Shorts & phong cách kênh:** Toàn bộ hình ảnh bám sát phong cách **tranh dân gian Đông Hồ 2D phẳng** (`projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn **Người Hạt Gạo**; bảng màu tập `ep04`: Quang Trung áo bào **đen than viền vàng hòe**, quân Tây Sơn khăn áo **xanh lục**, quân Thanh **xám thép – tím than**; tuyệt đối không phóng đại nét dân tộc, không vẽ giống chân dung người thật hay tượng/tranh thờ, không vẽ chữ trong ảnh). Khi xuất bản Shorts, chủ kênh có thể lấy ảnh gốc sạch chữ trong `assets/broll/` (sau khi hoàn tất tạo ảnh G3/G4) hoặc tạo ảnh bìa riêng theo prompt Nano Banana 2 không chữ bên dưới rồi thêm chữ bằng phần mềm thiết kế.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
LỆNH LẠ ĐÊM 30
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Lấy từ storyboard:* dùng ảnh gốc **`assets/broll/J01.png`** (cảnh `S001`/`S002`, bản sạch trước khi Remotion chèn chữ `hook_title`) rồi thêm chữ `LỆNH LẠ ĐÊM 30` ở 1/3 trên.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để phóng cận biểu cảm bình thản, tự tin của vị hoàng đế nâng chén bên mâm bánh chưng giữa hàng quân khăn xanh lục.
- **Chủ thể & cảm xúc:** Vị hoàng đế khuôn **Người Hạt Gạo** (mũ đen viền vàng hòe, áo bào **đen than viền vàng hòe**, đai vàng) chiếm ~50% vùng giữa khung, điềm tĩnh nâng chén nhỏ (E2) bên mâm bánh chưng xanh và đèn lồng đỏ, xung quanh là lính Tây Sơn khăn **xanh lục** — đối lập hoàn toàn với bầu không khí sắp xuất trận đêm cuối năm.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `LỆNH LẠ ĐÊM 30` (4 từ, 0 từ trùng Tiêu đề 1) đặt ở **1/3 trên chính giữa – lệch trái** trên nền trời đêm xanh chàm thoáng; vị hoàng đế và mâm bánh chưng đặt ở **1/3 giữa**; **1/4 dưới và góc dưới phải** là nền đất nâu phẳng và bóng trại, tránh nhãn thời lượng.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **đen than & vàng hòe** (hoàng đế), **xanh lục** (khăn áo lính Tây Sơn & lá bánh chưng) nổi trên nền **xanh chàm đêm** và ánh giấy điệp ngà; chữ vàng hòe `#E0A82E` hoặc trắng ngà `#EFE4CC` viền đen than `#2B1D14` dày.
- **Phác thảo:**
  ```
  +------------------------------+
  | [LỆNH LẠ ĐÊM 30]             |
  |   (Đèn lồng đỏ)              |
  |      /Quang Trung\           |
  |     | Đen viền vàng|  (Lính  |
  |     |  nâng chén E2|  xanh   |
  |   [Mâm bánh chưng]    lục)   |
  |  (Nền đất nâu)    [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): centered midground occupying 50 percent of the frame showing a Vietnamese emperor-general wearing a black helmet with pagoda-tree-yellow trim and crest, a charcoal-black robe with pagoda-tree-yellow borders and a yellow sash calmly raising a small cup with one eyebrow raised and a faint knowing smile; beside him a low wooden table with square leaf-green sticky-rice cakes and smiling soldiers in leaf-green headbands and leaf-green tunics around a night mountain camp with warm vermilion lanterns; clean uncluttered deep-indigo night sky with tiny spiral clouds in the upper third for title space and calm flat earth-brown ground across the bottom-right corner for negative space. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No photorealistic face, no real-person likeness, no statue likeness, no temple painting likeness, no ethnic caricature, no text, no letters, no numbers, no calendar numbers, no watermark, no logo
  ```

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
MỒNG 7 THÀNH MỒNG 5
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Lấy từ storyboard:* dùng ảnh gốc **`assets/broll/J14.png`** (`S026`, khung tĩnh hoàng đế đứng trên lưng voi trước cổng thành mùa xuân) hoặc **`assets/broll/J13.png`** (`S025`), rồi thêm chữ `MỒNG 7 THÀNH MỒNG 5` ở 1/3 trên.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để lấy cận cảnh oai nghiêm trên lưng voi chiến trước cổng thành Thăng Long rực hoa đào.
- **Chủ thể & cảm xúc:** Vị hoàng đế khuôn **Người Hạt Gạo** (áo bào **đen than viền vàng hòe** lấm nhẹ khói bụi, mũ đen viền vàng) đứng vững chãi trên lưng voi chiến xám trước cổng thành rộng mở, theo sau là cờ đuôi nheo **xanh lục** và cành hoa đào đỏ son nở rộ — biểu thị trực diện khoảnh khắc tiến vào thành sớm hơn hẹn.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `MỒNG 7 THÀNH MỒNG 5` (5 từ, 0 từ trùng Tiêu đề 2) đặt ở **1/3 trên lệch trái** trên nền trời giấy điệp ngà – vàng nhạt; voi chiến và vị hoàng đế chiếm **50% vùng tâm khung**; **góc dưới phải** chỉ là mặt đường đất nâu phẳng, né nhãn thời lượng.
- **Màu & tương phản:** 3 màu chính — **đen than & vàng hòe** (hoàng đế), **xanh lục** (cờ quân Tây Sơn) và **đỏ son nhạt** (hoa đào mùa xuân) trên nền giấy điệp ngà `#EFE4CC`; chữ đỏ son `#B83A2E` hoặc trắng ngà viền đen than `#2B1D14` đậm.
- **Phác thảo:**
  ```
  +------------------------------+
  | [MỒNG 7 THÀNH MỒNG 5]        |
  |              (Hoa đào đỏ)    |
  |    /Quang Trung\             |
  |   | Đen viền vàng|  /Cổng\   |
  |    \__Voi chiến_/  | thành|  |
  |   (Cờ xanh lục)    |______|  |
  |  (Đường đất nâu)  [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): centered midground occupying 55 percent of the frame showing a dignified Vietnamese emperor-general wearing a black helmet with pagoda-tree-yellow trim and crest, a charcoal-black robe smudged lightly with dark smoke and bordered in pagoda-tree yellow standing tall on a wooden howdah atop a grey war elephant before an open wooden-and-brick city gate; leaf-green swallow-tail banners of Tây Sơn soldiers rise behind him, pink-vermilion peach blossoms frame the gate, and a plain round sun disc sits low in a clean warm shell-white paper sky across the upper third for title space; flat calm earth-brown road across the bottom-right corner for negative space. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No photorealistic face, no real-person likeness, no statue likeness, no temple painting likeness, no sun rays, no ethnic caricature, no text, no letters, no numbers, no calendar numbers, no watermark, no logo
  ```

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
VÁN GHÉP CHỐNG LỬA
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Lấy từ storyboard:* dùng ảnh gốc **`assets/broll/J08.png`** (`S014`, cảnh cơ chế mặt cắt ván gỗ 3 lớp bọc rơm ướt chặn đạn chì và tia lửa) rồi thêm chữ `VÁN GHÉP CHỐNG LỬA` ở 1/3 trên.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để phóng cận mặt cắt tấm ván rơm ướt chặn làn đạn và tia lửa giữa chiến trường.
- **Chủ thể & cảm xúc:** Cận cảnh mặt cắt **tấm khiên ghép 3 lớp ván gỗ bọc rơm vàng thấm nước** chiếm ~55% vùng tâm khung (cảnh vật/cơ chế không người): phía ngoài các viên đạn chì tròn cắm lún vào lớp rơm ẩm, tia lửa đỏ son bốc khói hơi nước trắng tắt ngấm trước lớp gỗ nâu — trực quan, gây tò mò tức thì.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `VÁN GHÉP CHỐNG LỬA` (4 từ, 0 từ trùng Tiêu đề 3) đặt ở **1/3 trên chính giữa** trên nền giấy điệp ngà thoáng; mặt cắt tấm ván rơm ướt nghiêng nhẹ ở **1/3 giữa**; **góc dưới phải** để nền giấy điệp ngà hoặc mặt đất phẳng không chi tiết, tránh nhãn thời lượng.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **vàng hòe / nâu đất** (ván gỗ và rơm ướt), **đỏ son** (tia lửa đang tắt) và **xanh chàm / trắng ngà** (giọt nước & hơi nước) trên nền giấy điệp `#EFE4CC`; chữ trắng ngà viền đen than `#2B1D14` dày (hoặc chữ đỏ son viền đen).
- **Phác thảo:**
  ```
  +------------------------------+
  | [VÁN GHÉP CHỐNG LỬA]         |
  |                              |
  |   (Đạn chì) \  |===|         |
  |  (Tia lửa)  -> |Rơm| [Ván 3  |
  |   (Hơi nước)   |ướt|  lớp]   |
  |                |===|         |
  |  (Nền giấy ngà)   [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): close-up symbolic side cutaway in the middle frame occupying 55 percent of the canvas showing a thick heavy shield made of three earth-brown wooden planks bound tightly with thick golden straw soaked in water, blue water droplets dripping; several small dark round lead musket balls are lodged stopped inside the wet straw layer and vermilion fire sparks fizzle out into small white-indigo puffs of steam on contact; clean uncluttered warm shell-white speckled paper background across the upper third for title space and calm flat shell-white paper across the bottom-right corner for negative space. No people, no real-person likeness, no arrows, no text, no letters, no numbers, no watermark, no logo
  ```

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Vì sao Quang Trung đại phá quân Thanh chỉ trong mấy ngày Tết Kỷ Dậu 1789?
Trước trận quyết định, ông lại cho toàn quân… ăn Tết trước.

Tiếp nối chuỗi lịch sử Việt Nam sau Trận Bạch Đằng và Đinh Bộ Lĩnh dẹp 12 sứ quân: vừa lên ngôi ở Phú Xuân, vua Quang Trung kéo quân ra Bắc, dừng ở Nghệ An tuyển thêm quân rồi hội binh tại Tam Điệp. Trong khi đó ở Thăng Long, quân Thanh đang nghỉ Tết và tướng Thanh định đợi sang năm mới tiến quân.

Đêm ba mươi, khi nhà nhà đón giao thừa, quân Tây Sơn lặng lẽ lên đường, giữ lời hẹn mồng 7 ăn Tết ở Thăng Long. Mồng 3 Tết, đồn Hà Hồi bị vây và quân trong đồn xin hàng. Trước đồn Ngọc Hồi, sách xưa kể ông cho ghép ba tấm ván làm một, bọc rơm ướt, mười người khiêng một tấm, sau mỗi tấm có hai chục người cầm gươm giáo — ván dày đỡ đạn, rơm ướt khó bắt lửa. Sáng mồng 5, Quang Trung cưỡi voi xông lên, đồn Ngọc Hồi vỡ trong một ngày; tướng Thanh không kịp đóng yên ngựa, chạy qua cầu phao, quân Thanh chen nhau chạy theo làm cầu gãy. Chiều mồng 5, đại quân đã vào Thăng Long — sớm hơn lời hẹn đúng hai ngày vì đi nhanh hơn tin tức và đánh đúng lúc đối phương tin rằng không ai đánh.

📚 Nguồn tham khảo
- Hoàng Lê nhất thống chí (tiểu thuyết lịch sử của Ngô gia văn phái, bản dịch Ngô Tất Tố — các chi tiết lời hẹn mồng 7, quân Thanh nghỉ Tết, ván ghép bọc rơm ướt ở Ngọc Hồi và cuộc rút chạy qua cầu phao):
  · Chương XIX: https://vi.wikisource.org/wiki/Ho%C3%A0ng_L%C3%AA_nh%E1%BA%A5t_th%E1%BB%91ng_ch%C3%AD/XIX
  · Chương XX: https://vi.wikisource.org/wiki/Ho%C3%A0ng_L%C3%AA_nh%E1%BA%A5t_th%E1%BB%91ng_ch%C3%AD/XX
- Diễn biến trận Ngọc Hồi – Đống Đa (mồng 3 Hà Hồi, sáng mồng 5 Ngọc Hồi, chiều mồng 5 vào Thăng Long): https://vi.wikipedia.org/wiki/Tr%E1%BA%ADn_Ng%E1%BB%8Dc_H%E1%BB%93i_%E2%80%93_%C4%90%E1%BB%91ng_%C4%90a

🎵 Nhạc & hình ảnh
- Hình ảnh minh họa 2D (phong cách tranh Đông Hồ): tự tạo bằng AI (Gemini / Nano Banana 2), kênh sở hữu.
- Giọng đọc, nhạc nền & hiệu ứng âm thanh (SFX): tạo bằng ElevenLabs (gói trả phí Starter).

Theo dõi kênh để xem thêm những câu chuyện "vì sao" của lịch sử Việt Nam!

#quangtrung #tayson #lichsuvietnam #shorts #tranhdongho
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Quang Trung đại phá quân Thanh, quang trung dai pha quan thanh, hành quân thần tốc, hanh quan than toc, Tây Sơn, tay son, Ngọc Hồi Đống Đa, ngoc hoi dong da, Quang Trung, Nguyễn Huệ, Tết Kỷ Dậu 1789, tet ky dau 1789, Tôn Sĩ Nghị, phòng tuyến Tam Điệp, ăn Tết trước rồi đánh, ván ghép bọc rơm ướt, vì sao Tây Sơn thắng nhanh, trận Ngọc Hồi Đống Đa 1789, lịch sử Việt Nam, lich su viet nam, tranh Đông Hồ, shorts lịch sử, kể chuyện lịch sử
```

## 6. Bình luận ghim (tùy chọn)

> Nếu quân Thanh không nghỉ Tết và không chờ sang năm mới đánh, theo bạn yếu tố nào của quân Tây Sơn vẫn tạo ra bước ngoặt lớn nhất trong chiến dịch Kỷ Dậu 1789? Bình luận góc nhìn của bạn bên dưới nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **CÓ** — lý do: video sử dụng giọng đọc AI tự nhiên giống người thật (`voice: tts` — ElevenLabs `Tony Hoang`, model `eleven_v4`, gói trả phí Starter). Về hình ảnh, toàn bộ 16 ảnh minh họa (`MAP1`, `J01`–`J15`) trong `03_storyboard.json` là **tranh dân gian Đông Hồ 2D phẳng cách điệu** (tự tạo bằng AI Gemini/Nano Banana 2, kênh sở hữu), **không** có cảnh `"AI realistic"`, không mô phỏng người thật hay ảnh chụp thật.
- [ ] "Dành cho trẻ em": **chủ kênh xác nhận** khi upload (tệp khán giả trong `00_input_brief.md` là người xem Shorts 16–35 tuổi, nội dung lịch sử phổ thông không có cảnh đẫm máu — chủ kênh kiểm tra và xác nhận thiết lập phù hợp khi đăng).
- [ ] Quảng cáo trả phí / tài trợ: **chủ kênh xác nhận** khi upload (`00_input_brief.md` không có nội dung tài trợ hay quảng cáo trả phí).
- [x] Tiêu đề & thumbnail đúng với nội dung video (bám sát kịch bản `61,333` giây / `26` cảnh: dùng góc *"vì sao thắng nhanh đến vậy"*, giữ nguyên *"sách xưa kể"* cho chi tiết ván ghép bọc rơm ướt ở Ngọc Hồi; không nói *"bất khả chiến bại"*, không nêu quân số như *"29 vạn"*, không nhắc chuyện *"khiêng cáng/võng"* hay *"ấn tín"*; gọi trung lập *"quân Thanh"* / *"tướng Thanh"*; không lặp chữ giữa tiêu đề và thumbnail đi cặp).
- [x] Đã ghi nguồn mọi số liệu kịch bản dùng (`F1, F2, F4, F5, F7, F8, F12, F13` theo đúng mức đã xác nhận tại mục B11 của `01_research_or_dna.md` — chỉ gắn 3 link đã mở được là Wikisource *Hoàng Lê nhất thống chí* chương XIX, XX và Wikipedia tiếng Việt *"Trận Ngọc Hồi – Đống Đa"*, ghi rõ *Hoàng Lê nhất thống chí* là tiểu thuyết lịch sử của Ngô gia văn phái) và nguồn asset (ảnh 2D AI Gemini/Nano Banana 2 kênh sở hữu; giọng đọc, nhạc nền và SFX từ ElevenLabs gói trả phí Starter).
