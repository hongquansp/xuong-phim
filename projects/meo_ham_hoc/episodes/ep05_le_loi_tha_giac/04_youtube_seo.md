---
ep_id: ep05_le_loi_tha_giac
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-11-29
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep05 bằng lời 2026-11-29 (Claude ghi): 'Làm tập tiếp theo về Lê Lợi tha giặc về nước, bạn vẫn được cấp full quyền cho đến khi xuất bản ra video nhé'. Claude chọn tiêu đề 1 + thumbnail 1 (đề xuất của Antigravity); đã sửa 1 câu mô tả gán nhầm 'cả nước nghỉ ngơi' cho vua Minh."
produced_by: Antigravity (skill 06)
model: Gemini 4 Carbon (High)
chosen_title: 1          # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1      # 1 | 2 | 3
updated: 2026-11-29
---

# Gói xuất bản YouTube — ep05_le_loi_tha_giac

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved`; `03_storyboard.json` có `gate.status: approved`, `timing_source: measured` (`1913` khung ≈ `63,8 s`, `format: short` 9:16 1080×1920); `CHAPTERS`: không áp dụng cho Shorts.

## 1. Định vị
- **Từ khóa chính:** `Lê Lợi tha quân Minh`
- **Từ khóa phụ:** `Hội thề Đông Quan`, `Bình Ngô đại cáo`, `khởi nghĩa Lam Sơn`, `Vương Thông đầu hàng`, `lịch sử Việt Nam`
- **Ý định tìm kiếm của người xem:** Tìm lời giải ngắn gọn, xác thực từ sử liệu cho nghịch lý lịch sử học ở lớp 10 (*Bình Ngô đại cáo*): vì sao sau mười năm khởi nghĩa Lam Sơn gian khổ mới thắng, Lê Lợi không tiêu diệt quân Minh trong thành Đông Quan mà lại lập hội thề, cấp năm trăm chiếc thuyền và vài nghìn cỗ ngựa cho về nước — đồng thời tò mò số phận thật của tướng Minh Vương Thông khi về đến kinh đô.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Giải mã lý do chiến lược khiến Lê Lợi tha quân Minh và cấp thuyền ngựa sau mười năm khởi nghĩa, cùng cái kết trái ngược chờ tướng Minh Vương Thông khi về kinh đô.
- **Cảm xúc kích hoạt chính:** Ngạc nhiên trước nghịch lý ngược đời → căng thẳng trước cơn phẫn nộ sau hai mươi năm đô hộ → vỡ lẽ trước tầm nhìn dập tắt chiến tranh và cú lật số phận của Vương Thông.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Lê Lợi tha quân Minh: Vì sao thắng rồi còn cấp thuyền ngựa?
```
- Số ký tự: 59 · Từ khóa ở nửa đầu: có (`Lê Lợi tha quân Minh` ở ký tự 1–20) · Rủi ro: Thấp — tiêu đề đặt đúng câu hỏi trung tâm mà video giải đáp trọn vẹn ở khối B08–B10; chỉ chạm vế nguyên nhân mà chưa hé lộ cú lật số phận Vương Thông ở cuối video.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Lê Lợi tha quân Minh: 1 phút hiểu nước cờ 500 chiếc thuyền
```
- Số ký tự: 58 · Từ khóa ở nửa đầu: có (`Lê Lợi tha quân Minh` ở ký tự 1–20) · Rủi ro: Thấp — con số `500 chiếc thuyền` khớp nguyên văn *Bình Ngô đại cáo* (khối B08) và thời lượng thực tế ~63,8 giây (~1 phút); nhịp trần thuật hiền hơn phương án 1 và 3 trên luồng Shorts.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Lê Lợi tha quân Minh, còn triều Minh lại giam Vương Thông
```
- Số ký tự: 57 · Từ khóa ở nửa đầu: có (`Lê Lợi tha quân Minh` ở ký tự 1–20) · Rủi ro: Trung bình thấp — đúng hoàn toàn theo *Minh sử* quyển 154 (khối B13–B14: chỉ nêu Vương Thông bị giam, không nói xử tử và không gộp các tướng khác), nhưng hé lộ sớm một phần cú lật cuối ở giây 57.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì đánh trúng nghịch lý ngay từ cái nhìn đầu tiên ("thắng rồi sao còn cấp thuyền ngựa?"), khớp hoàn toàn với câu mở đầu B01 của video nên giữ tỷ lệ ở lại xem giây đầu tốt nhất trên luồng Shorts. · **Kế hoạch thử A/B:** Nếu kênh mở tính năng thử nghiệm hoặc đăng chéo nền tảng, đem so **Phương án 1 + Thumbnail 1** (đòn bẩy tò mò về quyết định cấp thuyền ngựa) với **Phương án 3 + Thumbnail 3** (đòn bẩy tương phản số phận Vương Thông về kinh bị giam ngục) sau 48 giờ để đo tỷ lệ bấm xem và tỷ lệ xem hết video.

## 3. Ba ý tưởng thumbnail

> **Gợi ý thực tế cho YouTube Shorts (9:16):** Khi tải lên từ điện thoại, chủ kênh có thể chọn trực tiếp **khung đầu tiên (khung 0) của video** (đã dựng sẵn ảnh `assets/broll/L01.png` cùng nhãn `Lê Lợi` và dòng hook mở đầu ở 1/3 trên theo luật 1 giây đầu), hoặc dùng ảnh gốc `assets/broll/L01.png` chèn dòng chữ của **Thumbnail 1** bên dưới để không lặp chữ với tiêu đề. Nếu cần ảnh bìa ngang 1280×720 (16:9) cho danh sách phát/trang kênh, dùng phác thảo và prompt Nano Banana 2 dưới đây.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
KHÔNG GIẾT HÀNG BINH
```
- **Chủ thể & cảm xúc:** Lê Lợi (khăn chít đầu và áo bào đỏ mận viền vàng hòe, râu đen ngắn theo bảng vai `char_lichsu_dong_ho_2d`) đứng chắp tay sau lưng điềm tĩnh, uy nghiêm trên bờ cao bên trái (chiếm ~45% khung); hậu cảnh dưới bến sông là đoàn lính Minh giáp xám thép viền tím than cúi đầu bước xuống thuyền gỗ — dựa trực tiếp trên bố cục cảnh S001 (`assets/broll/L01.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Ở khổ dọc Shorts 9:16, đặt chữ ở 1/3 trên (như khung 0 của video), Lê Lợi ở trung cảnh trái – giữa, dòng thuyền rút về phương bắc ở nửa phải; ở khổ ngang 16:9, đặt Lê Lợi ở 1/3 trái, chữ 2 dòng cỡ lớn ở 1/3 trên bên phải, chừa trống hoàn toàn góc dưới phải.
- **Màu & tương phản:** 3 mảng màu chính độ tương phản cao trên nền giấy điệp ngà (`#EFE4CC`): áo bào **đỏ mận viền vàng hòe** nổi bật trước mặt sông **xanh chàm** (`#2F4A78`) và đoàn giáp **xám thép** (`#6B6F7A`); chữ trắng ngà hoặc vàng hòe viền nâu đen dày (`#2B1D14`) kèm dải tối nhẹ phía sau chữ.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | [Lê Lợi áo đỏ mận]   KHÔNG GIẾT          |
  |  đứng trên bờ cao     HÀNG BINH          |
  |  nhìn xuống bến      ~~~~~~~~~~~~~~~~    |
  |  (45% khung trái)    [Đoàn thuyền & lính |
  |                       Minh xám thép]     |
  |                                [an toàn] |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Riverbank outside an ancient walled citadel: on the elevated left foreground (occupying half the frame), a dignified middle-aged Vietnamese lord with a short black goatee, wearing a dark plum-red wrapped turban over a hair bun and a dark plum-red robe with pagoda-tree-yellow borders and a yellow sash stands calmly with hands behind his back looking toward the river; in the right midground below, Ming dynasty soldiers in steel-grey padded armor with dark-purple trim and rounded steel-grey helmets with a small top spike and a short red plume walk onto wooden boats along a deep indigo river; open warm shell-white sky in the upper area for clean negative space, bottom-right corner uncluttered. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No text, no letters, no numbers, no watermark, no logo, no inner border, no real person likeness, no statue likeness.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
DẬP TẮT BINH ĐAO
```
- **Chủ thể & cảm xúc:** Cận trung Lê Lợi (áo bào đỏ mận viền vàng hòe) giơ một bàn tay mở ra phía trước với ánh mắt ôn tồn nhưng kiên quyết (chiếm ~50% khung phải), đối lập với hàng mũi giáo của nghĩa quân ở tiền cảnh trái đang từ từ hạ xuống — dựa trên cảnh S012/S018 (`assets/broll/L09.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `DẬP TẮT BINH ĐAO` đặt gọn ở góc trên trái theo quy tắc 1/3; chủ thể Lê Lợi và bàn tay giơ lên nằm ở trung tâm lệch phải; tiền cảnh trái là mũi giáo hạ thấp; góc dưới phải để trống nền giấy điệp và tà áo trơn.
- **Màu & tương phản:** Áo **đỏ mận** và viền **vàng hòe** của chủ thể tách bạch khỏi nền trại **xanh chàm tối** phía sau; chữ **vàng hòe** (`#E0A82E`) viền **đen than** (`#2B1D14`) đọc rõ ngay ở kích thước thu nhỏ 168×94 px.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | DẬP TẮT              [Cận trung Lê Lợi   |
  | BINH ĐAO              áo đỏ mận giơ      |
  |                       bàn tay ngăn lại   |
  | \ \ \ [Mũi giáo       — 50% khung phải]  |
  |  hạ thấp bên trái]             [an toàn] |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Medium close-up dramatic folk-print scene: on the right side (occupying 50% of the frame), a dignified middle-aged Vietnamese lord with a short black goatee, wearing a dark plum-red wrapped turban over a hair bun and a dark plum-red robe with pagoda-tree-yellow borders raises one open palm gently with a calm firm expression against a deep indigo evening backdrop; in the lower-left foreground, several wooden spear tips held by unseen soldiers slowly lower downward; clean open space in the upper-left area, uncluttered bottom-right corner. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, clouds as small spiral scrolls, layered stage-like composition, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands. No text, no letters, no numbers, no watermark, no logo, no inner border, no blood, no real person likeness, no statue likeness.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
CHƯA THÔI TRỐNG NGỰC
```
- **Chủ thể & cảm xúc:** Một tướng Minh (giáp xám thép, áo choàng tím than, mũ trụ tròn có chóp và tua đỏ ngắn) ngồi trên mũi thuyền gỗ giữa sóng cuộn, hai tay ôm ngực, lông mày xếch sợ hãi kèm giọt mồ hôi lớn (biểu cảm E5, chiếm ~50% khung, trang trọng không phóng đại nét dân tộc) — dựa trên cảnh S024/S026 (`assets/broll/L12.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chủ thể tướng Minh trên mũi thuyền đặt ở 1/3 phải – giữa (ngoái nhìn về bên trái); chữ `CHƯA THÔI TRỐNG NGỰC` chia 2 dòng đặt ở 1/3 trên bên trái trên nền trời thoáng; góc dưới phải chỉ để lớp sóng chàm đơn giản, không có chi tiết quan trọng.
- **Màu & tương phản:** Nền trời **vàng ngà giấy điệp** sáng tương phản mạnh với mặt biển **xanh chàm đậm** và giáp **xám thép – tím than** của chủ thể; chữ **đỏ son** (`#B83A2E`) viền trắng ngà và bóng **đen than** dày.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | CHƯA THÔI            [Tướng Minh giáp    |
  | TRỐNG NGỰC            xám thép ôm ngực   |
  |                       đổ mồ hôi trên     |
  | ~~~~~~~~~~~~~~~~~~    mũi thuyền gỗ]     |
  | ~~~~ Sóng cuộn ~~~             [an toàn] |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Single-subject folk-print scene on the sea: on the right-center side (occupying 50% of the frame), one Ming general in steel-grey armor with a dark-purple cloak and a rounded steel-grey helmet with a small top spike and a short red plume sits on the bow of a wooden boat, clutching his chest with raised worried brush eyebrows and big sweat drops, looking back over his shoulder in fear (light comic expression via eyebrows and sweat drops only, dignified, no ethnic caricature); deep indigo sea with simple rows of curling folk-print waves below, open warm shell-white sky in the upper-left third, bottom-right corner simple dark waves with no details. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands. No text, no letters, no numbers, no watermark, no logo, no inner border, no Japanese wave, no queue braid hairstyle.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Vì sao Lê Lợi tha quân Minh sau 10 năm khởi nghĩa, còn cấp thuyền ngựa cho về?
Nước cờ Hội thề Đông Quan và cái kết chờ Vương Thông ở kinh đô.

Năm 1427, năm thứ mười của cuộc khởi nghĩa Lam Sơn, viện binh nhà Minh kéo sang thì tướng Liễu Thăng thua ở Chi Lăng rồi tử trận, còn Vương Thông bị vây chặt trong thành Đông Quan đành xin hàng. Sau hai mươi năm đô hộ — dân bị bắt "lên rừng đào mỏ, xuống bể mò châu" — tướng sĩ và người dân căm giận xin đem giết hết quân Minh.

Lê Lợi không giết mà lập Hội thề Đông Quan cho quân Minh rút về nước, không cướp phá dọc đường, lại theo Bình Ngô đại cáo: "cấp cho năm trăm chiếc thuyền", "phát cho vài nghìn cỗ ngựa". Sử chép ông đáp: "Trả thù báo oán là thường tình của mọi người, nhưng không thích giết người là bản tâm của bậc nhân đức." Ông cũng hiểu giết người đã hàng là kết thù với nước lớn khiến chiến tranh không dứt. Vua Minh bãi binh gọi quân về, Đại Việt được "cả nước nghỉ-ngơi"; các tướng Minh rút về, Bình Ngô đại cáo tả "ra đến bể chưa thôi trống ngực" — còn riêng Vương Thông về đến kinh thì bị luận tử, giam vào ngục, tịch biên nhà (năm 1439 được tha làm dân).

📚 Nguồn tham khảo
- Nguyễn Trãi, Bình Ngô đại cáo (bản dịch Bùi Kỷ trên Wikisource): https://vi.wikisource.org/wiki/B%C3%ACnh_Ng%C3%B4_%C4%91%E1%BA%A1i_c%C3%A1o_(B%C3%B9i_K%E1%BB%B7_d%E1%BB%8Bch)
- Hội thề Đông Quan (dẫn Đại Việt sử ký toàn thư, Quyển X & Đại Việt thông sử): https://vi.wikipedia.org/wiki/H%E1%BB%99i_th%E1%BB%81_%C4%90%C3%B4ng_Quan
- Vương Thông — 王通 (成山侯) (dẫn Minh sử, quyển 154): https://zh.wikipedia.org/wiki/%E7%8E%8B%E9%80%9A_(%E6%88%90%E5%B1%B1%E4%BE%AF)

🎵 Nhạc & hình ảnh
- Minh họa 2D phong cách tranh Đông Hồ: tự tạo bằng AI (Gemini / Nano Banana 2) — kênh sở hữu.
- Giọng đọc (TTS Tony Hoang), nhạc nền & hiệu ứng âm thanh: tạo bằng AI (ElevenLabs).

Đăng ký kênh để đón xem tập tiếp theo trong chuỗi giải mã lịch sử Việt Nam!

#LeLoi #BinhNgoDaiCao #LichSuVietNam #KhoiNghiaLamSon #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Lê Lợi tha quân Minh, le loi tha quan minh, hoi the dong quan, binh ngo dai cao, khoi nghia lam son, vuong thong, Hội thề Đông Quan, Bình Ngô đại cáo, khởi nghĩa Lam Sơn, Lê Lợi, Lê Thái Tổ, Nguyễn Trãi, Vương Thông, Vương Thông đầu hàng, Chi Lăng 1427, vì sao Lê Lợi tha quân Minh, cấp cho năm trăm chiếc thuyền, Hội thề Đông Quan 1427, Lê Lợi cấp thuyền ngựa, lịch sử Việt Nam, nhà Hậu Lê, lịch sử lớp 10, tóm tắt lịch sử
```

## 6. Bình luận ghim (tùy chọn)

> Nếu đứng trước thành Đông Quan năm 1427 sau hai mươi năm đô hộ, theo bạn điều khó hơn với Lê Lợi là đánh tan viện binh ở Chi Lăng hay thuyết phục chính tướng sĩ của mình hạ giáo tha hàng binh? Chia sẻ góc nhìn của bạn ở phần bình luận nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI (TTS ElevenLabs — Tony Hoang, `voice: tts` trong `00_input_brief.md`) cùng nhạc nền và hiệu ứng âm thanh tạo bằng AI; hình ảnh là hoạt hình 2D phẳng phong cách tranh Đông Hồ (không giả lập cảnh quay thật), nhưng cần bật khai báo nội dung tổng hợp khi upload do dùng giọng AI theo mục 7 `PROJECT_RULES.md`.
- [ ] "Dành cho trẻ em": **Không** (khán giả mục tiêu 16–35 tuổi, chủ đề lịch sử – quân sự; **chủ kênh xác nhận** khi upload)
- [x] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; chủ kênh xác nhận nếu thay đổi)
- [x] Tiêu đề & thumbnail đúng với nội dung video (khớp kịch bản `02_script_voice.md` và mức xác nhận ở mục B11 của `01_research_or_dna.md`)
- [x] Đã ghi nguồn mọi số liệu (`[F1]`, `[F2]`, `[F4]`, `[F7]`, `[F8]`, `[F9]`, `[F10]`, `[F13]`) theo đúng các link ở mục B11 và ghi giấy phép mọi asset trong `03_storyboard.json`
