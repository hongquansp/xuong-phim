---
ep_id: ep01_archimedes_eureka
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep01_archimedes_eureka G5 tiêu đề 1, ảnh bìa 1"
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-06
---

# Gói xuất bản YouTube — ep01_archimedes_eureka

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Lưu ý ngôn ngữ (`rules.md` mục 5):** Kênh làm bằng tiếng Anh (`en`). Mọi phần khán giả thấy nằm trong khối `yt-…` viết bằng tiếng Anh; bản dịch tiếng Việt nằm ngay dưới mỗi khối (ngoài khối) để chủ kênh duyệt.
> **Trạng thái đầu vào:** `02_script_voice.md` đã `approved` (G2) · `03_storyboard.json` đang `gate: review` (chủ kênh ủy quyền trước, sẽ duyệt gộp), `timing_source: measured` (59,17 giây, 1775 khung) · Shorts (`format: short`) không dùng chapters.

## 1. Định vị
- **Từ khóa chính:** `Archimedes Eureka`
- **Từ khóa phụ:** `Archimedes golden crown`, `Archimedes principle explained`, `Eureka story myth vs fact`, `Galileo La Bilancetta Archimedes`, `gold vs silver density displacement`
- **Ý định tìm kiếm của người xem:** Người xem tìm câu chuyện nổi tiếng "Eureka!" của Archimedes trong bồn tắm, muốn hiểu nhanh cách kiểm tra vương miện vàng pha bạc của vua Hiero mà không làm hỏng nó, và tò mò xem giai thoại này có thật hay không.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Thầy Professor Oops lỡ tay nhảy bom nước phá rồi vô tình gây ra tiếng "Eureka!" của Archimedes — đồng thời giải thích phép thử vương miện pha bạc và vạch trần sự thật chuyện bồn tắm (chỉ được một người La Mã viết gần 200 năm sau khi Archimedes mất, còn Galileo chê cách đo nước tràn là thô sơ).
- **Cảm xúc kích hoạt chính:** Tò mò pha hài hước (cú lỡ tay của thầy Oops) + ngạc nhiên/lật kèo (giai thoại bồn tắm quen thuộc không hoàn toàn như lời đồn).
- **Khớp 3 giây đầu (luật Short mục 1):** Hook đang dùng trong `02_script_voice.md` (B01) là hook dự phòng 1 `"I just cannonballed into Archimedes' bath."` (đo thật kết thúc ở 2,733 s ≤ 3 s, khung 0 mở bằng cảnh thầy lơ lửng ôm gối trên bồn tắm kèm nhãn `SYRACUSE, 250 BC`). Tiêu đề và thumbnail bám sát đúng hành động mở + tiếng "Eureka!" + sự thật đằng sau, không lấy chi tiết phụ ở cuối làm lời hứa sai lệch.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Archimedes Eureka: I Ruined His Bath
```
- Dịch: Tiếng "Eureka" của Archimedes: Tôi phá hỏng bồn tắm của ông ấy
- Số ký tự: 36/60 (giới hạn tối đa 100) · Từ khóa ở nửa đầu: có (vị trí 0) · Rủi ro: Người xem chưa thấy ngay góc "giải thích vật lý + bóc giai thoại" từ chữ tiêu đề, cần thumbnail và 3 giây đầu kéo giữ chân để xem hết cú lật ở giây 37–57.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Archimedes Eureka Explained: 25% Water & Truth
```
- Dịch: Giải thích tiếng "Eureka" của Archimedes: 25% lượng nước & sự thật
- Số ký tự: 46/60 (giới hạn tối đa 100) · Từ khóa ở nửa đầu: có (vị trí 0) · Rủi ro: Nghe hơi thiên về video giải thích nghiêm túc, giảm bớt màu hài kịch lỡ tay của nhân vật Professor Oops; cần thumbnail hài hước (cảnh nhảy bom nước) để giữ chất kênh.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Archimedes Eureka: He Never Wrote the Bath Story
```
- Dịch: Tiếng "Eureka" của Archimedes: Ông ấy chưa từng viết chuyện bồn tắm
- Số ký tự: 48/60 (giới hạn tối đa 100) · Từ khóa ở nửa đầu: có (vị trí 0) · Rủi ro: Tiết lộ sớm cú lật lịch sử ở B14 (cuối video) và có thể khiến người xem tìm lịch sử nghiêm túc bất ngờ vì nửa đầu video là hài kịch du hành thời gian.

**Đề xuất:** phương án **1** (`Archimedes Eureka: I Ruined His Bath`) vì khớp tuyệt đối với khung 0 và câu hook B01 (`I just cannonballed into Archimedes' bath.`), giữ trọn vẹn bản sắc hài lỡ tay (xưng `"I"`) của kênh Professor Oops, gọn 36 ký tự không bị cắt trên màn hình di động, và không trùng chữ với thumbnail đề xuất. · **Kế hoạch thử A/B:** Nếu kênh bật tính năng *Thử nghiệm & so sánh* (khi đăng bản phủ ngang hoặc khi YouTube hỗ trợ thử nghiệm cho tập này), chạy thử **Phương án 1** (cặp Thumbnail 1 — tò mò hài kịch) đấu với **Phương án 3** (cặp Thumbnail 3 — phản trực giác) theo tỉ lệ 50/50 trong 48–72 giờ đầu để đo xem khán giả 13–34 tuổi bấm nhiều hơn vào câu chuyện lỡ tay hay cú lật sự thật.

## 3. Ba ý tưởng thumbnail

> Lưu ý kỹ thuật chung: Nhân vật và đồ vật ghép từ thư viện tư thế của kênh (`projects/professor_oops/characters/char_oops_trio_2d/tu_the/`) và `assets/cast/` của tập lên nền nhà tắm (`assets/broll/N01_nha_tam.png`). **Chữ trên thumbnail do khuôn dựng Remotion vẽ bằng font chuẩn** — prompt dưới đây không yêu cầu AI vẽ chữ (`no text`).

### Thumbnail 1 (đi cặp với tiêu đề 1 — Đề xuất)
```yt-thumb-text
MY FAULT?
```
- Dịch: TẠI TÔI À?
- **Chủ thể & cảm xúc:** Thầy Professor Oops (`oops_nhay_bom.png`, chiếm ~45% chiều cao khung ở góc trên-trái/giữa) đang ôm gối bay xuống ngay trên bồn tắm đá, phía dưới là vệt nước bắn (`nuoc_ban.png`) và Archimedes (`archi_sung_so.png`) mặt sững sờ mắt chữ O, ướt sũng.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Tuân thủ quy tắc 1/3 — chữ `MY FAULT?` lớn đặt ở dải trên-phải (trên tường đá trống của `N01_nha_tam.png`), chủ thể thầy Oops bay từ trục trái-giữa xuống bồn tắm ở trung tâm; Archimedes đứng phía phải-giữa lùi lên trên vùng an toàn; **chừa trống hoàn toàn góc dưới phải** cho nhãn thời lượng.
- **Màu & tương phản:** 3 mảng màu chính — nền đá kem ấm dịu của nhà tắm (`N01_nha_tam.png`), áo xanh ngọc + khăn đỏ cà chua của thầy Oops tương phản mạnh với nước xanh ngọc lam; chữ trắng viền đen dày + bóng đổ cứng (do khuôn dựng vẽ).
- **Phác thảo:**
  ```
  +------------------------------+
  | [OOPS]          MY           |
  | (nhay bom)      FAULT?       |
  |     \                        |
  |   (nuoc ban)    [ARCHIMEDES] |
  |   [BON TAM]     (sung so)    |
  |                       [____] |  <- góc dưới phải trống
  +------------------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):**
  Composite layout built from existing channel cut-out assets on background `assets/broll/N01_nha_tam.png` (sunny stylized 3D ancient Greek bathhouse, warm cream stone walls, empty lower-right corner): place `assets/cast/oops_nhay_bom.png` (Professor Oops mid-air cannonball pose, 3D glossy wooden egg-shaped head, teal felt coat, red scarf, smoking silver remote) large at center-left (about 45% frame height) plunging toward the round turquoise stone bath tub; add `assets/cast/nuoc_ban.png` water splash burst at the tub rim; place `assets/cast/archi_sung_so.png` (Archimedes cut-out in cream bath towel, shocked wide-eyed expression) standing at mid-right looking up in disbelief. Keep the upper-right cream stone wall clean and uncluttered for overlay typography, and keep the bottom-right corner completely free of key faces or objects. Stylized 3D toy-block mixed-media cartoon aesthetic matching the channel character bible, warm directional lighting, soft ground shadows, no text, no letters, no numbers, no watermark, no logo, no real people.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
SPOT THE FAKE!
```
- Dịch: TÌM ĐỒ GIẢ!
- **Chủ thể & cảm xúc:** Archimedes (`archi_cam_vuong_mien.png`, chiếm ~50% chiều cao ở nửa phải) giơ cao chiếc vương miện vàng (`vuong_mien.png`) vẻ mặt cau mày nghi hoặc; đối diện ở phần trái-giữa là Mia (`mia_giang_giai.png`) chỉ tay về chiếc cân đĩa thăng bằng (`can_dia.png`) đặt trên sàn hoặc thỏi vàng (`thoi_vang.png`), gợi câu đố trực quan "làm sao phân biệt thật – giả".
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải): Chữ `SPOT THE FAKE!` đặt ở 1/3 trên-trái trên nền tường sáng dịu; Archimedes + vương miện vàng làm điểm nhấn chính bên phải-giữa (lùi trên vùng an toàn), Mia + cân đĩa ở 1/3 dưới-trái; góc dưới phải để trống.
- **Màu & tương phản:** Nền nhà tắm ấm sáng dịu + vàng kim rực của vương miện/áo hoodie Mia nổi bật trước mảng tường kem và nước xanh ngọc; chữ vàng sáng hoặc trắng viền đen đậm (do khuôn dựng vẽ).
- **Phác thảo:**
  ```
  +------------------------------+
  | SPOT THE                     |
  | FAKE!          [VUONG MIEN]  |
  |                    |         |
  | [MIA]         [ARCHIMEDES]   |
  | (chi tay) [CAN] (cau may)    |
  |                       [____] |  <- góc dưới phải trống
  +------------------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):**
  Composite layout built from existing channel cut-out assets on background `assets/broll/N01_nha_tam.png` (warm stylized 3D ancient Greek bathhouse): place `assets/cast/archi_cam_vuong_mien.png` (Archimedes cut-out holding up the shiny golden laurel crown, frowning suspiciously) prominently on the right-center (about 50% frame height, clear of the bottom-right edge); place `characters/char_oops_trio_2d/tu_the/mia_giang_giai.png` (Mia cut-out in mustard-yellow felt hoodie and round glasses, pointing toward the scale) on the lower-left third alongside `assets/cast/can_dia.png` (ancient bronze balance scale holding the golden crown and gold ingot bar level). Keep the upper-left wall calm and clear for overlay typography, and keep the bottom-right corner free of key subjects. Stylized 3D toy-block mixed-media cartoon look, high contrast between gold props and warm stone background, soft cast shadows, no text, no letters, no numbers, no watermark, no logo, no real people.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
REAL OR MYTH?
```
- Dịch: THẬT HAY GIAI THOẠI?
- **Chủ thể & cảm xúc:** Chia đôi cảm xúc hài kịch — ở trung tâm-phải là Archimedes (`archi_eureka.png`, chiếm ~50% khung) giơ hai tay hân hoan quá cỡ; ở 1/3 trái là Mia (`mia_om_dau.png`) ôm trán bất lực/nghi ngờ và thầy Oops (`oops_tu_tin.png`) đứng nép phía sau giơ máy Chrono-Clicker cười tự tin.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải): Chữ `REAL OR MYTH?` đặt lớn ở 1/3 trên-trái; Archimedes giơ tay hướng lên phía trên-giữa; Mia ôm trán đứng ở 1/3 dưới-trái; góc dưới phải trống.
- **Màu & tương phản:** Nền nhà tắm (`N01_nha_tam.png`) hơi làm dịu bão hòa phía sau, nổi bật áo vàng mù tạt của Mia, áo xanh ngọc + khăn đỏ của thầy Oops và khăn tắm kem sọc cam đất của Archimedes; chữ trắng/đỏ viền đen rõ nét ở cỡ nhỏ 168×94 px (do khuôn dựng vẽ).
- **Phác thảo:**
  ```
  +------------------------------+
  | REAL OR                      |
  | MYTH?           \ [ARCHI] /  |
  |                 (giơ tay vui)|
  | [MIA]    [OOPS]              |
  | (om dau) (tu tin)            |
  |                       [____] |  <- góc dưới phải trống
  +------------------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):**
  Composite layout built from existing channel cut-out assets on background `assets/broll/N01_nha_tam.png` (warm stylized 3D ancient Greek bathhouse): place `assets/cast/archi_eureka.png` (Archimedes cut-out with both arms flung high in an over-the-top triumphant grin) prominently at center-right (about 50% frame height, kept clear of the bottom-right corner); place `characters/char_oops_trio_2d/tu_the/mia_om_dau.png` (Mia cut-out facepalming in disbelief) on the lower-left foreground, and `characters/char_oops_trio_2d/tu_the/oops_tu_tin.png` (Professor Oops smirking with the silver Chrono-Clicker remote) slightly behind at center-left. Leave the upper-left stone wall open and clean for overlay typography, and keep the bottom-right corner uncluttered. Stylized 3D toy-block mixed-media cartoon look, warm studio-like directional lighting, soft ground shadows, no text, no letters, no numbers, no watermark, no logo, no real people.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Archimedes Eureka—did I just cause it by cannonballing into his bath?
Here's how the golden crown test works—and how true it really is.

In 250 BC Syracuse, Archimedes had to check if King Hiero's golden crown had silver mixed in without damaging it. Because silver is less dense than gold, a 30% silver crown displaces 25% more water than pure gold of the same weight.

But Archimedes never wrote down the bathtub "Eureka!" story. It first appeared nearly 200 years after his death in Vitruvius's De Architectura—and in 1586, Galileo Galilei called the overflow method "crude" in La Bilancetta.

Follow so you don't miss the next time I break history.

Sources:
- Vitruvius, De Architectura (Book IX, Preface 9–12, c. 25–15 BC)
- Archimedes, On Floating Bodies (Book I, Prop. 5 & 7, c. 250 BC)
- Galileo Galilei, La Bilancetta (1586)
- Dr. Chris Rorres, The Golden Crown (NYU)

Audio & Visuals:
- Visuals: Original 2.5D animated characters & scenes (AI-assisted, studio-owned)
- Voices: AI character voices (ElevenLabs)
- Music & SFX: AI-generated for the channel (ElevenLabs)

#Archimedes #Eureka #ScienceHistory #Shorts #ProfessorOops
```
- Dịch: Tiếng "Eureka" của Archimedes — có phải tôi vừa gây ra nó bằng cú nhảy bom nước vào bồn tắm của ông ấy không? Đây là cách phép thử vương miện vàng hoạt động — và mức độ thật của câu chuyện này. *(2 dòng đầu: 135/150 ký tự)*
- Dịch: Ở Syracuse năm 250 TCN, Archimedes phải kiểm tra xem vương miện vàng của vua Hiero có bị pha bạc mà không làm hỏng nó. Vì bạc nhẹ hơn vàng, một chiếc vương miện pha 30% bạc làm tràn nhiều hơn 25% lượng nước so với vàng ròng cùng cân nặng.
- Dịch: Nhưng Archimedes chưa từng viết lại chuyện "Eureka!" trong bồn tắm. Câu chuyện lần đầu xuất hiện gần 200 năm sau khi ông mất trong sách *De Architectura* của Vitruvius — và năm 1586, Galileo Galilei gọi cách đo nước tràn là "thô sơ" trong *La Bilancetta*.
- Dịch: Theo dõi kênh để không bỏ lỡ lần tới tôi làm hỏng lịch sử.
- Dịch: Nguồn tham khảo — Vitruvius, *De Architectura* (Quyển IX, Lời tựa 9–12, k. 25–15 TCN); Archimedes, *Về các vật nổi* (Quyển I, Định đề 5 & 7, k. 250 TCN); Galileo Galilei, *La Bilancetta* (1586); TS. Chris Rorres, *The Golden Crown* (NYU). *(Khớp `[F3]–[F6], [F8], [F10]–[F11]` trong kịch bản; không chèn URL chưa tự mở trực tiếp trong phiên này.)*
- Dịch: Âm thanh & Hình ảnh — Hình ảnh: Nhân vật & bối cảnh hoạt hình 2.5D gốc (tự tạo có hỗ trợ AI, kênh sở hữu); Giọng đọc: Giọng nhân vật AI (ElevenLabs); Nhạc nền & SFX: tạo riêng cho kênh bằng AI (ElevenLabs).
- Dịch: Hashtag — `#Archimedes #Eureka #ScienceHistory #Shorts #ProfessorOops` (5 hashtag; 3 cái đầu hiện cạnh tiêu đề).

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Archimedes Eureka, Archimedes' Eureka, Archimedes principle, Archimedes' principle, Archimedes law, Archimedes golden crown, King Hiero crown, Eureka myth vs fact, Galileo La Bilancetta, On Floating Bodies, gold vs silver density, water displacement, Archimedes bathtub story, did Archimedes shout Eureka, how Archimedes tested the crown, science history, ancient Syracuse, Professor Oops
```
- Dịch: Archimedes Eureka, tiếng Eureka của Archimedes, nguyên lý Archimedes, định luật Archimedes, vương miện vàng Archimedes, vương miện vua Hiero, giai thoại hay sự thật Eureka, Galileo La Bilancetta, sách Về các vật nổi, khối lượng riêng vàng và bạc, lực đẩy/chiếm chỗ nước, chuyện bồn tắm Archimedes, Archimedes có thật sự hét Eureka không, cách Archimedes thử vương miện, lịch sử khoa học, Syracuse cổ đại, Professor Oops. *(18 tag · ước tính ~407/500 ký tự theo cách đếm có khoảng trắng của `seo-check`.)*

## 6. Bình luận ghim (tùy chọn)
Wait—did you learn the bathtub "Eureka!" story in school as 100% fact, or had you heard Galileo called it crude? Drop your take below!

- Dịch: Khoan — hồi đi học bạn có được dạy chuyện bồn tắm "Eureka!" như sự thật 100%, hay bạn từng nghe Galileo chê cách đo đó thô sơ chưa? Bình luận bên dưới nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Không bắt buộc theo tiêu chí nội dung chân thực** *(chủ kênh có thể chọn bật để minh bạch)* — lý do: theo `03_storyboard.json` và dữ kiện sản xuất, **không có cảnh `AI realistic`** (nhân vật đầu khối gỗ 2.5D hoạt hình hư cấu, phong cách cách điệu) và **4 giọng ElevenLabs đều là giọng nhân vật hoạt hình hư cấu, không giả mạo người thật nào**. Tuy nhiên toàn bộ hình ảnh (ChatGPT image qua Codex), giọng đọc (ElevenLabs TTS) và nhạc nền (ElevenLabs) đều được tạo bằng AI, khớp lưu ý minh bạch trong `00_input_brief.md` mục 6.
- [x] "Dành cho trẻ em": **Không** — theo `project.json → channel.audience` và `00_input_brief.md` mục 3 & 6 (khán giả 13–34 tuổi, miếng hài viết cho tuổi teen và người lớn, đăng với khai báo KHÔNG dành cho trẻ em).
- [x] Quảng cáo trả phí / tài trợ: **Không** — không có nội dung tài trợ trong tập.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cả 3 phương án đều bám sát lời mở B01 (`I just cannonballed into Archimedes' bath.`), phép thử nước tràn B13 và sự thật lịch sử B14/B16.
- [x] Đã ghi nguồn mọi số liệu và giấy phép mọi asset bắt buộc ghi nguồn — nguồn tham khảo khớp `[F3]–[F6], [F8], [F10]–[F11]` thực sự dùng trong `02_script_voice.md`; asset khớp `source_license` trong `03_storyboard.json` (hình tự tạo bằng AI — kênh sở hữu; giọng và nhạc ElevenLabs; SFX tự tạo của xưởng).
