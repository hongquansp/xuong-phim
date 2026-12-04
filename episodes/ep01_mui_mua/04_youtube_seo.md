---
ep_id: ep01_mui_mua
file: 04_youtube_seo
gate: G5
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-11-26
gate_notes: "Duyệt trước bản dựng (G4) theo xác nhận của chủ kênh"
produced_by: Antigravity (skill 06)
model: Gemini 4 Carbon (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-11-26
---

# Gói xuất bản YouTube — ep01_mui_mua

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` có `gate_status: approved` (G2) · `03_storyboard.json` có `gate.status: approved` (G3), `timing_source: measured`, định dạng `short` dọc 9:16 (`1080×1920`, `55,4` giây / `1.662` khung, `27` cảnh) · Shorts không áp dụng `CHAPTERS`.

## 1. Định vị
- **Từ khóa chính:** `mùi mưa`
- **Từ khóa phụ:** `mùi mưa là mùi gì`, `tại sao mưa có mùi thơm`, `mùi đất sau mưa`, `chất geosmin`, `vi khuẩn tạo mùi mưa`
- **Ý định tìm kiếm của người xem:** Tìm lời giải ngắn gọn, trực quan cho thắc mắc đời thường (*"Mùi dễ chịu mỗi khi trời mưa thật sự là chất gì, từ đâu ra và vì sao mũi mình nhận ra ngay?"*), đồng thời trên luồng lướt Shorts Feed là nhu cầu khám phá sự thật bất ngờ ẩn sau một hiện tượng ai cũng tưởng đã quá quen.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Giải mã bản chất thật của mùi mưa — không rơi xuống từ nước mưa mà là phân tử *geosmin* vi khuẩn đất tiết ra dụ bọ nhảy và mũi bạn nhạy với nó đến khó tin — để lần tới trời mưa bạn sẽ ngửi khác hẳn.
- **Cảm xúc kích hoạt chính:** **Tò mò pha ngỡ ngàng** (*tưởng quen hóa lạ*: hương mưa thơ mộng hóa ra là "lời mời ăn tối" của vi khuẩn dưới chân, cộng với sự thán phục trước siêu giác quan trong chính mũi người).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Mùi mưa thật ra đang gọi thứ gì dưới đất?
```
- Số ký tự: **41** · Từ khóa ở nửa đầu: **có** (ký tự 1–7) · Rủi ro: Dùng động từ nhân hóa *"đang gọi"* cho tín hiệu hóa học của vi khuẩn và phần giải đáp nằm ở nửa sau video (từ giây 25, khối `B07–B09`); tuy nhiên nửa đầu (0–24s) giải thích ngay cơ chế mùi bắn từ đất lên và chất *geosmin* nên mạch giữ chân vẫn liền lạc.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Mùi mưa là gì? 3 sự thật giải mã trong 55 giây
```
- Số ký tự: **46** · Từ khóa ở nửa đầu: **có** (ký tự 1–7) · Rủi ro: Cấu trúc thiên về bắt lưu lượng tìm kiếm chủ động (*YouTube Search*) nên độ "gây khựng ngón tay" trên luồng lướt Shorts Feed thấp hơn phương án 1 và 3; video dài 55,4 giây tập trung vào thành phần chủ đạo *geosmin* từ đất chứ chưa bao quát khí *ozone* trước cơn dông.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Mùi mưa không rơi từ trời mà bắn lên từ đất
```
- Số ký tự: **43** · Từ khóa ở nửa đầu: **có** (ký tự 1–7) · Rủi ro: Nếu người xem vuốt đi trước giây 13 có thể thắc mắc *"nếu mùi nằm sẵn ở đất thì sao ngày nắng không ngửi thấy?"* — video trả lời trọn vẹn ở giây 13–18 (`B05`: cần giọt mưa đập xuống đất khô bắn tung hạt sương li ti chở mùi lên).

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì trên YouTube Shorts phần lớn lượt xem đầu tiên đến từ luồng lướt *Shorts Feed*: câu hỏi nghịch lý mở khoảng trống tò mò mạnh nhất theo đúng DNA *"tưởng quen hóa lạ"*, không làm lộ sớm cú lật lớn nhất của kịch bản (`B08–B12`) và hiển thị trọn vẹn không bị cắt chữ trên mọi màn hình điện thoại (41 ký tự). · **Kế hoạch thử A/B:** Trong 24–48 giờ đầu (qua *Thử nghiệm & so sánh* nếu kênh được bật, hoặc theo dõi tỉ lệ *Chọn xem so với Vuốt bỏ qua — Viewed vs. Swiped away* và *Tỉ lệ xem trung bình — APV*), so sánh **Cặp A (Tiêu đề 1 + Thumbnail 1 — tò mò sinh thái)** với **Cặp B (Tiêu đề 3 + Thumbnail 3 — phản trực giác vật lý)**. Sau 7–14 ngày khi đà đẩy Feed giảm và lưu lượng tìm kiếm tăng, có thể chuyển sang **Phương án 2** để thu hút lượt xem tìm kiếm dài hạn (*evergreen*).

## 3. Ba ý tưởng thumbnail

> **Lưu ý riêng cho YouTube Shorts:** Khi đăng Shorts trên ứng dụng di động, chủ kênh ưu tiên **chọn khung hình đẹp nhất ngay trong video 9:16** (hoặc thêm dòng chữ ≤ 5 từ ở 1/3 trên bằng công cụ chỉnh sửa để tránh bị tiêu đề/lượt xem ở đáy và nhãn thời lượng ở góc dưới phải che khuất). Nếu tạo ảnh bìa riêng (9:16 `1080×1920` cho kệ Shorts hoặc 16:9 `1280×720` khi dùng trình quản lý trên máy tính), dùng prompt Nano Banana 2 không chữ bên dưới rồi chèn chữ tiếng Việt bằng phần mềm thiết kế.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
LỜI MỜI ĂN TỐI
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Chọn trực tiếp từ video Shorts:* ưu tiên **cảnh `S019` (~giây `34,0`)** — cận vi mô chú bọ nhảy trắng ngà phủ đầy bụi bào tử trắng bước trên đất ẩm, hoặc **cảnh cao trào `S026` (~giây `49,5`)** — lát cắt dưới lòng đất ấm vàng nơi đàn bọ nhảy quây quanh khuẩn lạc trắng dưới màn mưa. Cả `S019` và `S026` đều **không có chữ dựng sẵn của Remotion**, nên thêm dòng `LỜI MỜI ĂN TỐI` ở 1/3 trên rất sạch. *(Tránh chọn `S018` nếu thêm chữ mới vì `S018` đã có phụ đề `"Dụ bọ nhảy tới ăn"` ở 1/3 dưới).*
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để phóng đại 1 chủ thể bọ nhảy đối diện chùm bào tử phát sáng rõ nét hơn nữa.
- **Chủ thể & cảm xúc:** Một chủ thể trung tâm duy nhất chiếm ~50% khung hình — chú bọ nhảy đất tí hon (*Collembola*) màu trắng kem lạ mắt đang vươn đôi râu chạm vào chùm bào tử trắng phát sáng dịu như "bàn tiệc" dưới lòng đất, kích hoạt phản xạ *"Con gì lạ thế này?!"*.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `LỜI MỜI ĂN TỐI` (4 từ, 0 từ trùng tiêu đề 1) đặt gọn ở **1/3 trên lệch trái**, chừa lề an toàn hai bên ≥ 8%. Chủ thể bọ nhảy và chùm bào tử nằm ở giao điểm **1/3 giữa – phải** hướng chéo lên. Toàn bộ 1/4 đáy và **góc dưới phải** là nền đất tối mờ hoàn toàn trống trải.
- **Màu & tương phản:** Tối đa 3 màu chính: **nâu đất đen ẩm** (nền tối sâu) – **trắng ngà / hổ phách ấm** (chủ thể sáng nổi bật) – **vàng kem viền đen dày** (chữ nổi rõ cả ở cỡ thu nhỏ `168×94 px`).
- **Phác thảo:**
  ```
  +------------------------------+
  | [LỜI MỜI ĂN TỐI]             |
  |                              |
  |        (Chùm bào tử)         |
  |          *  <-- [Bọ nhảy     |
  |                 trắng 50%]   |
  |                              |
  |  (Đất tối mờ)     [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Extreme macro nature photograph of a single tiny pale-ivory wingless soil springtail (Collembola, accurate six legs and two forward antennae) occupying 50 percent of the center-right frame on dark rain-damp brown earth, reaching toward a glowing chalky-white branching Streptomyces spore cluster with warm amber rim light, deep uncluttered dark slate-brown bokeh in the upper-left and entire bottom-right corner for clean negative space, shot on a 5x super-macro lens, high contrast dark background and bright subject, earthy brown, warm ivory-amber and slate-blue palette, shallow depth of field, vertical 9:16 composition (or 16:9 1280x720 for desktop cover), no text, no letters, no numbers, no watermark, no logo, no people
  ```

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
200 BỂ VẪN NGỬI
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Chọn trực tiếp từ video Shorts:* chọn **cảnh `S024` (~giây `44,5`, không có chữ dựng sẵn)** — đầu chiếc thìa bạc nghiêng nhỏ một giọt chất lỏng trong vắt xuống mặt nước xanh đen gợn sóng, rồi chèn chữ `200 BỂ VẪN NGỬI` ở 1/3 trên; **hoặc** nếu không chèn chữ ngoài, chọn thẳng **cảnh `S025` (~giây `46,8`)** khi đồ họa `stat_callout` số `200` bể bơi Olympic đã hiện rõ trên màn hình.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 ghép trực quan chiếc thìa bạc cận cảnh phía trên mặt lưới bể bơi xanh thẳm phía dưới trong cùng một khung hình.
- **Chủ thể & cảm xúc:** Đầu thìa cà phê bạc ánh kim đang nhỏ đúng 1 giọt sáng lấp lánh lơ lửng trên nền mặt nước bể bơi xanh lam thẫm (chiếm ~45–50% khung) — tạo sự choáng ngợp tức thì về tỉ lệ pha loãng không tưởng mà mũi người vẫn bắt được.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `200 BỂ VẪN NGỬI` (4 từ, 0 từ trùng tiêu đề 2) đặt ở **1/3 trên chính giữa – trái**. Đầu thìa bạc vươn chéo từ cạnh phải vào tâm khung, giọt nước sáng nằm đúng điểm mạnh trung tâm. Vùng **1/3 dưới và góc dưới phải** chỉ để các gợn nước tối mờ, không đặt chi tiết quan trọng.
- **Màu & tương phản:** Tối đa 3 màu chính: **xanh lam đá phiến tối** (nền nước sâu) – **bạc sáng trắng** (thìa & giọt chất lỏng bắt sáng) – **vàng chanh/trắng in đậm có bóng đổ đen** (chữ).
- **Phác thảo:**
  ```
  +------------------------------+
  | [200 BỂ VẪN NGỬI]            |
  |                  ====(Thìa)  |
  |                (o) Giọt sáng |
  |         ~~~ gợn sóng ~~~     |
  |    [Lưới bể bơi xanh tối]    |
  |                   [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Dramatic conceptual macro-to-aerial perspective photograph with no human hands visible: in the center-right foreground occupying 45 percent of the frame, the sleek unbranded brushed-silver bowl of a teaspoon tilts to release a single luminous crystal-clear droplet suspended above a vast deep slate-blue geometric grid of calm Olympic swimming pools far below, dark moody overcast shadow across the upper-left and bottom-right corners for clean negative space, crisp rim lighting on the silver spoon and glowing drop, slate-blue, bright silver and muted teal palette, cinematic high contrast, vertical 9:16 composition (or 16:9 1280x720 for desktop cover), no text, no letters, no numbers, no lane numbers, no watermark, no logo, no swimmers, no people
  ```

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
HƯƠNG VI KHUẨN
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Chọn trực tiếp từ video Shorts:* chọn **cảnh `S011` (~giây `17,0`, không có chữ dựng sẵn)** — cực cận hàng trăm hạt sương vi mô lấp lánh bay ngược từ nền đất ướt lên ống kính, hoặc **cảnh `S002` (~giây `2,1`, không có chữ dựng sẵn)** — hố va chạm đầu tiên của giọt mưa trên đất sét khô nứt, rồi thêm dòng `HƯƠNG VI KHUẨN` ở 1/3 trên. *(Nếu chủ kênh chọn khung **`S001` ở ~giây `0,8`** lúc giọt mưa khổng lồ chạm đất, khung đó đã có sẵn tiêu đề dựng `MÙI MƯA ≠ NƯỚC MƯA` nên không cần chèn thêm chữ và nên ghép với Tiêu đề 1 hoặc 2).*
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để bắt trọn khoảnh khắc giọt mưa vỡ vương miện nước và phóng màn sương sáng từ đất nứt mà không dính chữ dựng sẵn.
- **Chủ thể & cảm xúc:** Khoảnh khắc đóng băng siêu chậm một giọt mưa lớn vừa đập trúng mô đất khô nứt nẻ, bung vương miện nước và phóng hàng trăm hạt sương lấp lánh ngược lên không trung (chiếm ~55% khung) — gây bất ngờ thị giác vì phơi bày cú "bắn ngược từ đất lên" mắt thường không kịp thấy.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `HƯƠNG VI KHUẨN` (3 từ ngắn gọn, 0 từ trùng tiêu đề 3) đặt ở **1/3 trên lệch trái** trên nền mây dông xám xanh tối. Vương miện giọt mưa va chạm mặt đất đặt tại **tâm – 1/3 dưới trái**, chừa **góc dưới phải** là mảng đất nâu sẫm mờ nét để tránh nhãn thời lượng và giao diện Shorts.
- **Màu & tương phản:** Tối đa 3 màu chính: **nâu đất sẫm & xanh xám dông** (nền tối) – **bạc trắng lấp lánh** (giọt mưa & sương bắn ngược sáng) – **trắng viền xanh đen đậm** (chữ).
- **Phác thảo:**
  ```
  +------------------------------+
  | [HƯƠNG VI KHUẨN]             |
  |         .  *  .  *           |
  |       \  \ (O) /  /          |
  |     ===Vương miện mưa===     |
  |   //// Đất khô nứt ////      |
  |                   [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  High-speed ultra-macro photograph at ground level: a single large crystal-clear raindrop slams onto sun-cracked dark earthy-brown clay soil in the center-left frame (occupying 55 percent of the composition), bursting into a backlit silver crown splash and launching tiny glittering aerosol mist droplets upward against a moody dark slate-blue storm backdrop, uncluttered dark shadow in the upper-left and bottom-right corners for safe margins, shot on a 100mm f/2.8 macro lens, cinematic overcast rim lighting, earthy brown, glowing silver-white and deep slate-blue palette, shallow depth of field, vertical 9:16 composition (or 16:9 1280x720 for desktop cover), no text, no letters, no numbers, no watermark, no logo, no people
  ```

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Mùi mưa không đến từ nước mưa đâu — biết nó thật sự là gì,
lần tới trời mưa bạn sẽ ngửi khác hẳn.

Hương thơm dễ chịu của mùi đất sau mưa phần lớn là chất geosmin — hợp chất do vi khuẩn Streptomyces dưới đất tiết ra lúc tạo bào tử để dụ bọ nhảy tí hon tới ăn và chở bào tử đi xa. Mũi bạn còn có hẳn một thụ thể (OR11A1) nhận ra geosmin, và nhạy đến mức chỉ 1 thìa cà phê geosmin pha vào 200 bể bơi Olympic vẫn ngửi ra được.

📚 Nguồn tham khảo
- Becher et al. (2020), Nature Microbiology — https://europepmc.org/article/MED/32251369
- Ball et al. (2024), J. Agric. Food Chem. — https://europepmc.org/article/MED/38955350
- Joung & Buie (2015), Nature Communications — https://europepmc.org/article/MED/25586153
- Polak & Provasi (1992), Chemical Senses — https://academic.oup.com/chemse/article-abstract/17/1/23/325000
- Gerber & Lechevalier (1965), "Geosmin, an Earthy-Smelling Substance Isolated from Actinomycetes", Applied Microbiology, 13(6), 935–938.

🎬 Hình ảnh & âm thanh
- Hình ảnh & chuyển động minh họa: tạo mới bằng AI (Nano Banana 2, Veo); giọng đọc AI (ElevenLabs). Không sử dụng tư liệu bên thứ ba bắt buộc ghi công.

Theo dõi mình, tập sau còn lạ hơn!

#muimua #khoahoc #shorts #geosmin #khampha
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
mùi mưa, mui mua, mui mua la mui gi, mui dat sau mua, tai sao mua co mui thom, geomin, petricho, mùi mưa là gì, mùi mưa là mùi gì, mùi đất sau mưa, geosmin, chất geosmin, petrichor, petrichor là gì, vi khuẩn tạo mùi mưa, vi khuẩn streptomyces, tại sao mưa có mùi thơm, tại sao trời mưa có mùi đất, mùi mưa từ đâu ra, vì sao thích mùi mưa, bọ nhảy đất, khoa học đời thường, khoa học thú vị, sự thật thú vị, kiến thức khoa học, khám phá tự nhiên
```

## 6. Bình luận ghim (tùy chọn)

> Biết đây thực chất là "lời mời ăn tối" vi khuẩn gửi bọ nhảy dưới đất rồi, lần tới trời mưa bạn vẫn hít một hơi thật sâu hay khựng lại một nhịp? :)) Chỗ bạn hay ngửi thấy mùi mưa rõ nhất là ở đâu — mặt sân gạch nóng sau nắng chiều hay ngoài vườn cây? Kể dưới bình luận cho mình nghe với nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **CÓ** — lý do: toàn bộ 23 asset B-roll trong `03_storyboard.json` (21 ảnh Nano Banana 2, 2 video Veo) đều mô phỏng cảnh quay cận cảnh chân thực như thật (có ghi chú `"AI realistic — cần khai báo nội dung tổng hợp"`). Giọng đọc sử dụng giọng AI ElevenLabs (`Tony Hoang`, model `eleven_v4` — giọng thư viện hợp pháp, không nhân bản hay giả mạo người thật cụ thể; cần gói ElevenLabs có quyền thương mại nếu bật kiếm tiền).
- [ ] "Dành cho trẻ em": **chủ kênh xác nhận** khi upload (`00_input_brief.md` chưa khai báo; với tệp khán giả mục tiêu đề xuất 16–35 tuổi thì thường chọn *"Không, đây không phải nội dung dành cho trẻ em"*).
- [ ] Quảng cáo trả phí / tài trợ: **chủ kênh xác nhận** khi upload (`00_input_brief.md` không đề cập nội dung tài trợ hay quảng cáo trả phí).
- [x] Tiêu đề & thumbnail đúng với nội dung video (cả 3 phương án tiêu đề và 3 phương án thumbnail đều phản ánh đúng các dữ kiện khoa học có trong kịch bản 55,4 giây đã duyệt G2, không lặp chữ giữa tiêu đề – thumbnail đi cặp và không hứa điều ngoài video).
- [x] Đã ghi nguồn mọi số liệu kịch bản thực sự sử dụng (`F2`, `F3`, `F5`, `F6`, `F7` theo đúng đối chiếu độc lập ở mục B11 của `01_research_or_dna.md`) và kiểm tra giấy phép mọi asset (`asset.source_license: null`, `music_file: null` trong `03_storyboard.json`; nếu chủ kênh bổ sung nhạc nền/SFX ở bước dựng cuối thì cập nhật thêm nguồn giấy phép tương ứng).
