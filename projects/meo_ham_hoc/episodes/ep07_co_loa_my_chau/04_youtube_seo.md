---
ep_id: ep07_co_loa_my_chau
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-01
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep07 bằng lời 2026-11-30 (Claude ghi): 'Ủy quyền toàn bộ tập ep07 như ep05 nhé…'. Claude chọn tiêu đề 1 + thumbnail 1 (đề xuất của gói); chữ thumbnail 1 sửa thành 'NỎ THẦN CÓ THẬT?' cho khớp hook bản cuối; ảnh bìa = khung 0 bản master (renders/ep07_co_loa_my_chau_thumb.jpg)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1                      # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1              # 1 | 2 | 3
updated: 2026-11-30
---

# Gói xuất bản YouTube — ep07_co_loa_my_chau

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved`; `03_storyboard.json` có `gate.status: approved`, `timing_source: measured` (`1951` khung = `65,0 s`: `1921` khung giọng + `30` khung đứng hình cuối, `format: short` 9:16 1080×1920); `CHAPTERS`: không áp dụng cho Shorts.

## 1. Định vị
- **Từ khóa chính:** `Mỵ Châu Trọng Thủy`
- **Từ khóa phụ:** `Thành Cổ Loa`, `nỏ thần An Dương Vương`, `mũi tên đồng Cổ Loa`, `Am Bà Chúa Cổ Loa`, `Cổ Loa truyền thuyết và sự thật`, `lịch sử Việt Nam`
- **Ý định tìm kiếm của người xem:** Tìm lời giải ngắn gọn, kiểm chứng rõ ràng cho câu chuyện quen thuộc *An Dương Vương và Mỵ Châu – Trọng Thủy*: chi tiết nào là truyền thuyết bồi đắp về sau (Rùa Vàng, 9 vòng xoáy ốc, móng rùa, áo lông ngỗng), chi tiết nào đã được khảo cổ và sử liệu cổ xác nhận (3 vòng lũy đất ~16 km, gần một vạn mũi tên đồng 93 kg ở Cầu Vực 1959, khuôn đúc trong thành, sách cổ thế kỷ IV chép chuyện cưa nỏ không có Rùa Vàng, và Am Bà Chúa thờ pho tượng không đầu ở Cổ Loa hôm nay).
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Tách ba chi tiết nổi tiếng nhất của chuyện An Dương Vương – Mỵ Châu – Trọng Thủy (tòa thành, nỏ thần, chiếc lẫy bị tráo) thành phần truyền thuyết và phần khảo cổ, sử sách xác nhận.
- **Cảm xúc kích hoạt chính:** Tò mò, ngờ vực ngay giây đầu ("nỏ thần là truyền thuyết?") → bất ngờ trước bằng chứng khảo cổ (gần một vạn mũi tên đồng) → thích thú giải mã qua bản cổ thế kỷ IV → lắng đọng nhân văn ở Am Bà Chúa.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Mỵ Châu Trọng Thủy: Đất Cổ Loa đang giấu bằng chứng gì?
```
- Số ký tự: 55 · Từ khóa ở nửa đầu: có (`Mỵ Châu Trọng Thủy` ở ký tự 1–18) · Rủi ro: Thấp — tiêu đề mở đúng khoảng trống tò mò về bằng chứng nằm dưới đất Cổ Loa; video trả lời trực tiếp ngay từ giây 2 bằng hố gần một vạn mũi tên đồng (93 kg, Cầu Vực 1959), tiếp nối bằng 3 vòng lũy đất (~16 km), khuôn đúc trong thành và Am Bà Chúa. Không khẳng định "nỏ thần có thật".

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Mỵ Châu Trọng Thủy: 1 phút soi 3 vòng thành và kho mũi tên
```
- Số ký tự: 58 · Từ khóa ở nửa đầu: có (`Mỵ Châu Trọng Thủy` ở ký tự 1–18) · Rủi ro: Thấp — nêu rõ thời lượng ~1 phút (65,0 s thực tế) cùng hai kết quả khảo cổ cụ thể là 3 vòng thành và kho mũi tên đồng; giữ đúng ranh giới không nói nỏ liên châu hay nỏ thần là có thật. Nhịp thông tin tường minh hơn, ít kịch tính hơn phương án 1 và 3 trên luồng Shorts.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Mỵ Châu Trọng Thủy: Bản cổ thế kỷ IV không có Rùa Vàng
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có (`Mỵ Châu Trọng Thủy` ở ký tự 1–18) · Rủi ro: Thấp — đi ngược ký ức phổ biến của hầu hết khán giả (luôn gắn chuyện với Rùa Vàng), đúng hoàn toàn theo *Giao Châu ngoại vực ký* dẫn trong *Thủy kinh chú* (khối B09–B11, mục B11 file 01); hé lộ sớm một phần cú lật ở giây 44–54.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì tạo khoảng trống tò mò rộng ("đất Cổ Loa đang giấu bằng chứng gì?"), đồng thời bổ sung hoàn hảo cho khung 0 của Short (`Cổ Loa` + `NỎ THẦN CÓ THẬT?`) mà không lặp chữ, giúp tối ưu tỷ lệ ở lại xem trong 1–2 giây đầu. · **Kế hoạch thử A/B:** Nếu kênh có tính năng *Thử nghiệm & so sánh*, đem thử **Phương án 1 + Thumbnail 1** (đòn bẩy tò mò khảo cổ) với **Phương án 3 + Thumbnail 3** (đòn bẩy phản trực giác từ sách cổ thế kỷ IV không có Rùa Vàng) sau 48 giờ để đo tỷ lệ bấm xem và giữ chân người xem.

## 3. Ba ý tưởng thumbnail

> **Gợi ý thực tế cho YouTube Shorts (9:16):** Khi tải lên từ điện thoại, chủ kênh có thể chọn trực tiếp **khung đầu tiên (khung 0) của video** (đã dựng sẵn ảnh `assets/broll/L01.png` cùng nhãn `Cổ Loa` và dòng hook `NỎ THẦN CÓ THẬT?` ở 1/3 trên theo luật 1 giây đầu), hoặc dùng ảnh gốc `assets/broll/L01.png` chèn dòng chữ của **Thumbnail 1** bên dưới. Nếu cần ảnh bìa ngang 1280×720 (16:9) cho trang kênh/danh sách phát, dùng phác thảo và prompt Nano Banana 2 dưới đây.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
NỎ THẦN CÓ THẬT?
```
- **Chủ thể & cảm xúc:** An Dương Vương (búi tó, mũ đồng thấp cắm lông chim trắng, áo choàng màu đồng thau có hoa văn vòng tròn tiếp tuyến, hộ tâm phiến nhỏ, kiếm đồng) đứng uy nghiêm trên lũy thành đất bên trái, tay giương cây nỏ gỗ có lẫy vàng phát sáng; phía dưới hào nước có Rùa Vàng mai lục giác vàng óng ngước nhìn lên — dựa theo bố cục cảnh S001 (`assets/broll/L01.png`), không vẽ giống tượng Đền Thượng.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Trên khổ dọc Shorts 9:16, chữ đặt ở 1/3 trên cùng nhãn `Cổ Loa`, chủ thể ở trung tâm và nửa dưới; trên khổ ngang 16:9, An Dương Vương đứng ở 1/3 trái (chiếm ~45% khung), chữ 2 dòng `NỎ THẦN / CÓ THẬT?` đặt ở 1/3 trên bên phải trên nền trời giấy điệp thoáng, góc dưới phải chỉ là mặt nước chàm đơn giản (tránh bị nhãn thời lượng che).
- **Màu & tương phản:** 3 mảng màu chính tương phản rõ trên nền giấy điệp ngà (`#EFE4CC`): áo choàng **đồng thau** – **nâu đất** (`#8A5A3B`), lẫy nỏ & mai rùa **vàng hòe** (`#E0A82E`), hào nước **xanh chàm** (`#2F4A78`); chữ trắng ngà hoặc vàng hòe viền **đen than** (`#2B1D14`) dày kèm dải tối nhẹ phía sau chữ.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | [An Dương Vương    NỎ THẦN               |
  |  áo đồng thau      CÓ THẬT?        |
  |  giương nỏ sáng]                         |
  |  (45% khung trái)  ~~~~ [Rùa Vàng] ~~~~  |
  |                    ~~~~~~~~~~  [an toàn] |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `On top of a curving grassy earthen rampart of an ancient citadel on the left side (occupying 45% of the frame), the Au Lac king An Duong Vuong — a dignified calm middle-aged man with a short black goatee, hair in a topknot under a low bronze crown with tall white bird feathers (like the feathered figures on Dong Son bronze drums), a bronze-ochre cape with concentric-circle Dong Son patterns over a dark brown tunic, a small square bronze chest plate, and a bronze sword at his waist — raises a large wooden crossbow whose small trigger glows softly bright gold; below in a deep indigo moat on the right midground floats the Golden Turtle (Kim Quy), a huge gentle turtle with a golden shell drawn with folk-print hexagon patterns and kind round eyes looking up; open warm shell-white sky in the upper-right third for clean negative space, bottom-right corner calm simple indigo water ripples only. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No text, no letters, no numbers, no watermark, no logo, no inner border, no real person likeness, no statue likeness.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
ĐÀO ĐƯỢC 93 KG
```
- **Chủ thể & cảm xúc:** Cận cảnh lát cắt một hố vuông dưới nền đất nâu Cổ Loa (gam đất giấy dó — lớp SỰ THẬT, không có người) chứa đầy hàng lớp mũi tên đồng ba cạnh màu xanh rỉ đồng ken đặc, nổi bật vài mũi tên thô còn ba via sắc cạnh ở tiền cảnh (chiếm ~50% khung, dựa trên `assets/broll/L02.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Hố mũi tên đồng nằm ở trung tâm lệch phải – dưới trái; dòng chữ `ĐÀO ĐƯỢC / 93 KG` cỡ lớn đặt gọn ở góc 1/3 trên bên trái trên nền đất và khoảng trời giấy dó phẳng; góc dưới phải là lớp đất nâu trơn không có chi tiết quan trọng.
- **Màu & tương phản:** Mũi tên **xanh rỉ đồng** (`#4F7F4A` / xanh xám đồng cổ) nổi bật trên nền đất **nâu sẫm** (`#8A5A3B`) và giấy dó **ngà** (`#EFE4CC`); chữ **đỏ son** (`#B83A2E`) và **vàng hòe** (`#E0A82E`) viền đen than dày dễ đọc ở kích thước nhỏ 168×94 px.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | ĐÀO ĐƯỢC           [Mặt đất & cỏ nhẹ]    |
  | 93 KG                                    |
  |       [Hố vuông lát cắt đất nâu          |
  |        chất đầy mũi tên đồng ba cạnh     |
  |        xanh rỉ đồng — 50% khung] [an toàn]|
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Documentary still-life cross-section of brown earth: a large square pit cut into layered brown soil on the center-right (occupying 50% of the frame), packed densely with thousands of small three-bladed bronze arrowheads with green patina piled in neat layers, with a few larger rough cast arrowheads in the lower-left foreground; plain grassy ground surface and open pale warm rice-paper sky in the upper-left third for clean negative space; plain brown earth layer in the bottom-right corner uncluttered. Documentary restrained earthy palette of earth brown, ochre, faded leaf green and muted indigo on plain warm rice paper, calm and matter-of-fact, no glow, no magic. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, fine speckled paper grain, layered stage-like composition, full-bleed edge to edge, no gradients. No people, no human figures, no text, no letters, no numbers, no watermark, no logo, no inner border.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
CHỈ MỘT CHIẾC CƯA
```
- **Chủ thể & cảm xúc:** Trọng Thủy (áo giao lĩnh vạt chéo tím than viền xám thép, đai xám thép, búi tóc đội mũ vải tròn, không giáp — nét mặt lén lút, một bên lông mày nhướng kiểu E2) ngồi bên cuộn thẻ tre cổ, tay cầm chiếc cưa nhỏ cắt ngang thân cây nỏ gỗ — hoàn toàn không có Rùa Vàng, không có ánh sáng vàng (dựa trên `assets/broll/L15.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Trọng Thủy và cây nỏ đặt ở 1/3 phải – giữa (~50% khung); chữ 2 dòng `CHỈ MỘT / CHIẾC CƯA` đặt ở 1/3 trên bên trái trên nền thẻ tre và giấy dó thoáng; góc dưới phải là mép thẻ tre trơn, sạch sẽ.
- **Màu & tương phản:** Áo **tím than** (`#4A3B5C`) và viền **xám thép** (`#6B6F7A`) tách bạch khỏi nền thẻ tre **nâu vàng nhạt** và giấy dó ngà (`#EFE4CC`); chữ **đỏ son** (`#B83A2E`) viền trắng ngà, bóng đen than dày.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | CHỈ MỘT              [Trọng Thủy áo      |
  | CHIẾC CƯA             giao lĩnh tím than |
  |                       lén cầm cưa cắt    |
  | [Cuộn thẻ tre cổ      ngang cây nỏ gỗ    |
  |  màu nâu nhạt]        — 50% khung] [an toàn]|
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Historical documentary scene on warm rice paper with an unrolled bundle of ancient bamboo slips in the background: on the right-center side (occupying 50% of the frame), Trong Thuy — a young man in a long deep dark-purple cross-collar wrap robe (left-over-right, Qin-Han style) with steel-grey trim and a steel-grey sash, hair in a topknot under a small round cloth cap, no armor — crouches quietly with a sly expression (one eyebrow raised) sawing a wooden crossbow in half with a small hand saw; no turtle, no gold, no magic glow. Documentary restrained earthy palette of earth brown, ochre, dark purple, steel grey and muted indigo on plain warm rice paper; open clean space in the upper-left third; plain bamboo slip corner in the bottom-right uncluttered. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, fine speckled paper grain, layered stage-like composition, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No text, no letters, no numbers, no watermark, no logo, no inner border, no queue braid hairstyle, no real person likeness, no statue likeness.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Chuyện Mỵ Châu Trọng Thủy: đâu là truyền thuyết, đâu là sự thật khảo cổ?
Tách 3 chi tiết nổi tiếng ở Cổ Loa qua di tích, mũi tên đồng và sách cổ.

Truyền thuyết kể Rùa Vàng giúp An Dương Vương đắp thành chín vòng xoáy ốc và trao chiếc móng làm lẫy nỏ thần bắn một phát giết cả vạn quân. Khảo cổ thực tế ghi nhận thành Cổ Loa gồm ba vòng lũy đất khép kín dài khoảng 16 km. Chưa từng tìm thấy cây nỏ thần hoàn chỉnh nào, nhưng năm 1959 tại Cầu Vực ngay cạnh thành, người ta đào được hố mũi tên đồng nặng 93 kg — ước gần một vạn chiếc (ba phần tư còn mới ra khuôn), cùng dấu tích khuôn đúc mũi tên ngay trong thành.

Còn chuyện Trọng Thủy, sách cổ phương Bắc từ khoảng thế kỷ IV (Giao Châu ngoại vực ký dẫn trong Thủy kinh chú) đã chép con trai Triệu Đà qua lại với Mỵ Châu rồi lén dùng cưa cắt ngang cây nỏ, nhưng hoàn toàn không có Rùa Vàng hay áo lông ngỗng — những chi tiết này cả nghìn năm sau mới được chép vào sách Việt (Lĩnh Nam chích quái, Đại Việt sử ký toàn thư). Ngay tại Cổ Loa hôm nay, dù truyền thuyết kết tội nàng, người dân vẫn thờ Mỵ Châu trong Am Bà Chúa với một pho tượng không đầu.

📚 Nguồn tham khảo
- [F3, F7] Wikipedia tiếng Việt — "Thành Cổ Loa" (vi.wikipedia.org) & Ban Quản lý Khu di tích Cổ Loa (thanhcoloa.vn)
- [F6, F7, F8] TS. Lại Văn Tới (Viện Khảo cổ học), "Mũi tên đồng Cổ Loa: Từ huyền thoại đến lịch sử" — Báo Nhân Dân, 08/9/2010 (nhandan.vn)
- [F10, F11, F12, F15] Thủy kinh chú q.37 dẫn Giao Châu ngoại vực ký (thế kỷ IV–VI, qua Wikipedia tiếng Anh "An Dương Vương"); Lĩnh Nam chích quái & Đại Việt sử ký toàn thư (qua Wikipedia tiếng Việt "An Dương Vương")
- [F13] Trung tâm Bảo tồn Di sản Thăng Long – Hà Nội, "My Chau Temple", 11/8/2013 (hoangthanhthanglong.vn)

🎵 Nhạc & hình ảnh
- Minh họa 2D phong cách tranh Đông Hồ: tự tạo bằng AI (Gemini / Nano Banana 2) — kênh sở hữu.
- Giọng đọc (TTS Tony Hoang), nhạc nền & hiệu ứng âm thanh: tạo bằng AI (ElevenLabs).

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#MyChauTrongThuy #CoLoa #AnDuongVuong #LichSuVietNam #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Mỵ Châu Trọng Thủy, my chau trong thuy, mi chau trong thuy, Mị Châu Trọng Thủy, Thành Cổ Loa, thanh co loa, nỏ thần An Dương Vương, no than an duong vuong, mũi tên đồng Cổ Loa, mui ten dong co loa, Am Bà Chúa Cổ Loa, An Dương Vương, Thục Phán An Dương Vương, nước Âu Lạc, nỏ thần có thật không, Cổ Loa truyền thuyết và sự thật, Cầu Vực 1959, Rùa Vàng, Thủy kinh chú, lịch sử Việt Nam, tóm tắt lịch sử, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Trong ba sự thật ở Cổ Loa — ba vòng lũy đất dài khoảng 16 km, hố gần một vạn mũi tên đồng năm 1959, hay bản chép thế kỷ IV không có Rùa Vàng — chi tiết nào khiến bạn bất ngờ nhất? Và theo bạn, vì sao người dân Cổ Loa vẫn lập Am Bà Chúa thờ Mỵ Châu đến tận hôm nay?

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI (TTS ElevenLabs — Tony Hoang, `voice: tts` trong `00_input_brief.md`), minh họa 2D phong cách tranh Đông Hồ tự tạo bằng AI (Gemini / Nano Banana 2) cùng nhạc nền và hiệu ứng âm thanh AI (ElevenLabs). Cần bật khai báo nội dung tổng hợp khi upload theo mục 7 `PROJECT_RULES.md`.
- [ ] "Dành cho trẻ em": **Không** (chủ đề lịch sử – khảo cổ, khán giả mục tiêu của kênh; **chủ kênh xác nhận** khi upload)
- [x] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; chủ kênh xác nhận nếu thay đổi)
- [x] Tiêu đề & thumbnail đúng với nội dung video (khớp kịch bản `02_script_voice.md` và mức kiểm chứng ở mục B11 của `01_research_or_dna.md` — không nói nỏ thần có thật, không gọi tượng Am Bà Chúa là tượng đá)
- [x] Đã ghi nguồn mọi số liệu (`[F3]`, `[F6]`, `[F7]`, `[F8]`, `[F10]`, `[F11]`, `[F12]`, `[F13]`, `[F15]`) theo đúng các trang đã đối chiếu ở mục B11 và ghi giấy phép mọi asset trong `03_storyboard.json`
