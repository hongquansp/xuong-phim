---
ep_id: ep12_thanh_giong_hoat_hinh
file: 04_youtube_seo
gate: G5
gate_status: approved          # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-06
gate_notes: ""
produced_by: Antigravity (skill 06)
model: gemini-4-hydrogen-high
chosen_title: 2          # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 2      # 1 | 2 | 3
updated: 2026-12-06
---

# Gói xuất bản YouTube — ep12_thanh_giong_hoat_hinh

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` có `gate_status: approved`; `03_storyboard.json` có `gate.status: approved`, `timing_source: measured`, định dạng `long` 16:9 (`8304` khung = `276,8` giây / ~4 phút 36 giây, gồm `8004` khung giọng đọc 8 vai + `300` khung màn hình kết); đã nhận đủ 8 mốc `CHAPTERS (máy tính)`.
> **Ghi chú tự kiểm:** chưa chạy được `node _workflows/bin/studio.mjs seo-check` trong phiên này (không có quyền chạy shell) — đã tự đếm ký tự, từ, tags và đối chiếu toàn bộ mốc/nguồn; Claude kiểm lại bằng lệnh trước khi bàn giao G5.

## 1. Định vị
- **Từ khóa chính:** `Thánh Gióng`
- **Từ khóa phụ:** `phim hoạt hình Thánh Gióng`, `hoạt hình lịch sử Việt Nam`, `truyền thuyết Thánh Gióng`, `câu chuyện Thánh Gióng cho cả gia đình`, `Phù Đổng Thiên Vương`
- **Ý định tìm kiếm của người xem:** Gia đình, phụ huynh xem cùng con nhỏ và khán giả yêu văn hóa – lịch sử Việt Nam (gồm tệp xem trên TV lẫn di động) muốn tìm một **bộ phim hoạt hình Thánh Gióng** kể trọn vẹn truyền thuyết dân gian bằng hình ảnh thuần Việt (phong cách tranh Đông Hồ) và lồng tiếng nhiều vai sinh động, ấm áp, an toàn cho mọi lứa tuổi.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Xem trọn truyền thuyết Thánh Gióng trong bộ phim hoạt hình lồng tiếng 8 nhân vật theo nét tranh Đông Hồ — từ cậu bé ba năm không nói bất ngờ cất tiếng gọi mẹ đến khi được cả làng nuôi lớn, vươn vai đánh tan giặc Ân.
- **Cảm xúc kích hoạt chính:** Ấm áp và tò mò (khoảnh khắc cậu bé 3 tuổi cất tiếng đầu tiên sau 3 năm im lặng), choáng ngợp và tự hào (vươn vai hóa tráng sĩ, nhổ tre làng đánh tan giặc), xúc động (tình làng nghĩa xóm và giây phút bay về trời).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Phim hoạt hình Thánh Gióng: Điều bất ngờ sau 3 năm im lặng
```
- Số ký tự: **58** (`<= 60`) · Từ khóa ở nửa đầu: **có** (ký tự 15–26/58) · Rủi ro: Thấp — nhấn rõ "Phim hoạt hình", mở đúng câu hỏi tò mò ở `B01–B04` (cậu bé 3 năm không nói bất ngờ gọi mẹ ra mời sứ giả và xin đi đánh giặc) mà không bịa thêm chi tiết ngoài truyền thuyết dân gian; khác hoàn toàn `ep11_thanh_giong`.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Phim hoạt hình Thánh Gióng lồng tiếng 8 vai cho cả gia đình
```
- Số ký tự: **59** (`<= 60`) · Từ khóa ở nửa đầu: **có** (ký tự 15–26/59) · Rủi ro: Thấp — nêu thẳng 3 giá trị riêng của tập phim này (*phim hoạt hình*, *lồng tiếng 8 vai*, *cho cả gia đình*); đúng 100% với 8 vai trong `02_script_voice.md` và `00_input_brief.md` (Người dẫn, Gióng bé, Gióng tráng sĩ, Mẹ Gióng, Cha Gióng, Già làng, Sứ giả, Vua Hùng); rủi ro nhẹ là ít gợi kịch tính hơn phương án 1 nếu thumbnail đi kèm không đủ hoành tráng.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Phim hoạt hình Thánh Gióng: Anh hùng không lớn lên một mình
```
- Số ký tự: **59** (`<= 60`) · Từ khóa ở nửa đầu: **có** (ký tự 15–26/59) · Rủi ro: Thấp — đi ngược hình dung quen thuộc về một vị anh hùng đơn độc cưỡi ngựa sắt, bám sát thông điệp cốt lõi của kịch bản (`B04, B27, B51`: "Người anh hùng lớn lên từ tình thương và cơm áo của cả làng"); khác hẳn cách đặt vấn đề của `ep11` ("Đâu phải chỉ nhờ phép tiên?").

**Đề xuất:** **Phương án 2** đi cặp với **Thumbnail 2** (`VƯƠN VAI HÓA TRÁNG SĨ`) vì tiêu đề đánh trúng điểm khác biệt lớn nhất so với tập `ep11` (nhấn rõ *phim hoạt hình lồng tiếng 8 vai cho cả gia đình*), còn ảnh bìa bù trọn phần hình ảnh sử thi rực rỡ và hoàn toàn không lặp bất kỳ chữ nào của tiêu đề (cũng khác hẳn 3 ảnh bìa của `ep11`). · **Kế hoạch thử A/B:** Nếu kênh dùng *Thử nghiệm & so sánh*, chạy thử **Cặp A (Tiêu đề 2 + Thumbnail 2)** đối đầu **Cặp B (Tiêu đề 1 + Thumbnail 1 `CON NÓI ĐƯỢC RỒI!`)** và **Cặp C (Tiêu đề 3 + Thumbnail 3 `GÓP TỪNG BÁT CƠM`)** trong 48–72 giờ đầu để xem tệp khán giả gia đình và người xem TV bấm mạnh hơn vào góc phim lồng tiếng sử thi hay khoảnh khắc mở đầu giàu cảm xúc.

## 3. Ba ý tưởng thumbnail

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
CON NÓI ĐƯỢC RỒI!
```
- **Chủ thể & cảm xúc:** Bên trong ngôi nhà tranh ấm áp, cậu bé Gióng 3 tuổi chibi phong cách tranh Đông Hồ 2D (đầu hạt gạo, tóc trái đào, áo cộc đỏ son nhạt) ngồi bật dậy trên chõng tre, mắt sáng long lanh chỉ tay ra cửa, đối diện là người mẹ (khăn mỏ quạ đen, áo tứ thân nâu đất) mừng rỡ ôm ngực, chiếc nia sàng gạo rơi nghiêng cạnh chân (chiếm ~50% khung bên phải – giữa) — bắt trọn khoảnh khắc vỡ òa ở `B02–B03`.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Khổ ngang 16:9 (`1280×720`). Chữ `CON NÓI` / `ĐƯỢC RỒI!` (4 từ, 2 dòng) đặt ở vùng 1/3 trên bên trái trên nền vách nứa – khoảng tối dịu bên trái; chủ thể cậu bé và mẹ ở vùng 1/3 giữa – phải; góc dưới phải giữ nền đất nện sẫm, trống chi tiết cho nhãn thời lượng `04:36`.
- **Màu & tương phản:** Nền nhà tranh **nâu đất – xanh chàm dịu** ở khung cửa, áo Gióng **đỏ son nhạt** và ánh sáng vàng hòe rọi từ cửa tạo độ bật rõ ở cỡ `168×94 px`; chữ **vàng hòe / trắng ngà** có viền nâu đen dày và bóng đổ cứng.
- **Phác thảo:**
  ```
  +--------------------------------------------------+
  |  [ CON NÓI   ]               | cửa sáng (sứ giả) |
  |  [ ĐƯỢC RỒI! ]     (o_o)     |   (mẹ mừng rỡ)    |
  |                   /|===|\    |  /   \            |
  |   vách nứa tối   [chõng tre]   [nia gạo rơi]     |
  |                                                  |
  |  nền đất tối                            [04:36]  |
  +--------------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Wide 16:9 warm animated folk-tale scene in Vietnamese Dong Ho woodblock print style: inside a cozy thatched peasant house, on the center-right a chubby 3-year-old chibi toddler boy (2.5 heads tall, vertical rice-grain shaped head, matte warm tan skin, small black oval eyes with tiny highlight, calligraphy-brush eyebrows, soft vermilion cheek blush, no nose, peach-shaped hair tuft on forehead, light-vermilion short tunic) suddenly sits upright on a low bamboo cot with bright excited eyes pointing toward the open doorway, while beside him his peasant mother (crow's-beak black headscarf, earth-brown four-panel dress) gasps in joyful shock as a round woven bamboo rice winnowing basket drops beside her feet; warm sunlight beams through the open door on the upper right, deep calm dark-brown woven bamboo wall on the upper-left third for title placement, and keep the bottom-right floor dark and empty. Flat 2D vector cartoon, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, warm speckled shell-white paper grain, no gradients, no text, no letters, no numbers, no watermark, no logo.`

### Thumbnail 2 (đi cặp với tiêu đề 2 — Đề xuất chính)
```yt-thumb-text
VƯƠN VAI HÓA TRÁNG SĨ
```
- **Chủ thể & cảm xúc:** Khoảnh khắc kỳ vĩ ở `B32`: giữa sân làng rực ánh sáng vàng hòe, Thánh Gióng vừa vươn vai biến thành người tráng sĩ khổng lồ cao vượt mái nhà tranh (phong cách Đông Hồ 2D: giáp sắt đen ánh thép viền vàng hòe, đai và áo choàng đỏ son tung bay, mũ sắt chóp nhọn tua đỏ, vẻ mặt điềm tĩnh oai phong), phía dưới bên cạnh là chú ngựa sắt đen đinh vàng đứng sừng sững và vài dân làng ngước nhìn thán phục (chiếm ~55% khung ở vùng giữa – phải).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Khổ ngang 16:9 (`1280×720`). Chữ `VƯƠN VAI` / `HÓA TRÁNG SĨ` (5 từ, 2 dòng) đặt ở vùng 1/3 trên bên trái trên nền trời xanh chàm thẫm thoáng; nhân vật Gióng khổng lồ đứng sừng sững ở vùng 1/3 phải – giữa tạo chiều cao choáng ngợp; góc dưới phải giữ mặt sân đất sẫm, trống chi tiết cho nhãn `04:36`.
- **Màu & tương phản:** Nền trời **xanh chàm thẫm** tương phản mạnh với hào quang **vàng hòe**, áo choàng **đỏ son** và bộ giáp **đen ánh thép** — cực kỳ nổi bật trên TV lẫn màn hình điện thoại nhỏ; chữ **vàng hòe / trắng ngà** viền nâu đen dày.
- **Phác thảo:**
  ```
  +--------------------------------------------------+
  |  [ VƯƠN VAI     ]             /\   (nón sắt)     |
  |  [ HÓA TRÁNG SĨ ]           (o_o)  TRÁNG SĨ      |
  |    bầu trời chàm           /|===|\ (áo choàng    |
  |     & mây xoắn       mái  / |   | \  đỏ tung)    |
  |                    tranh  [ngựa sắt]             |
  |  sân đất nâu tối                        [04:36]  |
  +--------------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Wide 16:9 epic folk-tale animation frame in Vietnamese Dong Ho woodblock print style: on the right half of a village courtyard, a heroic giant chibi warrior (2.5 heads tall, vertical rice-grain shaped head, matte warm tan skin, small black oval eyes, calligraphy-brush eyebrows, soft vermilion cheek blush, no nose) wearing a dark iron-black conical helmet with a vermilion tassel, dark iron-black scale armor with pagoda-yellow trim, and a billowing vermilion cape stretches his arms upward in a glowing golden-yellow aura, towering higher than the thatched roofs while a huge black iron horse with pagoda-yellow rivets stands beside him and tiny villagers gaze up in awe from the lower left; deep dark-indigo sky with small spiral clouds leaving clean open space in the upper-left third for title placement, and keep the bottom-right ground dark and uncluttered; no weapons pointing at anyone, no blood. Flat 2D vector cartoon, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, speckled shell-white paper grain, no gradients, no text, no letters, no numbers, no watermark, no logo.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
GÓP TỪNG BÁT CƠM
```
- **Chủ thể & cảm xúc:** Cảnh ấm áp ở `B28`: Gióng lớn (~8 tuổi, bụ bẫm, tóc trái đào, áo đỏ son nhạt) cúi người mỉm cười hiền hậu đón một quả cà nhỏ màu xanh ngà từ tay em bé nghèo nhất xóm đi chân đất; phía sau là già làng râu tóc bạc cùng bà con tay bưng thúng gạo, bát cơm nghi ngút khói dưới ánh nắng ấm (chiếm ~50% khung bên phải – giữa) — khác góc cận và bố cục với ảnh bìa 3 của `ep11`.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Khổ ngang 16:9 (`1280×720`). Chữ `GÓP TỪNG` / `BÁT CƠM` (4 từ, 2 dòng) đặt ở vùng 1/3 trên bên trái trên nền mái tranh – tán tre xanh sẫm thoáng; Gióng 8 tuổi cúi đón quả cà từ em bé nằm ở giao điểm 1/3 giữa – phải; góc dưới phải là khoảng sân đất tối, trống chi tiết cho nhãn `04:36`.
- **Màu & tương phản:** Nền tán tre **xanh lục sẫm** – **xanh chàm dịu**, trang phục **đỏ son nhạt – nâu đất** và ánh nắng **vàng hòe** tạo cảm giác gia đình ấm cúng; chữ **vàng hòe / trắng ngà** viền nâu đen dày.
- **Phác thảo:**
  ```
  +--------------------------------------------------+
  |  [ GÓP TỪNG ]          lũy tre xanh & khói bếp   |
  |  [ BÁT CƠM  ]               (o_o)  Gióng 8 tuổi  |
  |                            /|===|\  cúi đón      |
  |    già làng & bà con      (o_o)   (quả cà nhỏ)   |
  |     bưng thúng gạo        em bé                  |
  |  sân đất nâu tối                        [04:36]  |
  +--------------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Wide 16:9 heartwarming animated village scene in Vietnamese Dong Ho woodblock print style: on the center-right of a sunlit courtyard, a sturdy chubby 8-year-old chibi boy (2.5 heads tall, vertical rice-grain shaped head, matte warm tan skin, small black oval eyes, calligraphy-brush eyebrows, soft vermilion cheek blush, no nose, peach-shaped hair tuft, light-vermilion tunic) bends down with a gentle grateful smile to receive a single small pale green-white eggplant offered shyly by a tiny barefoot village child in brown rags; behind them a white-bearded village elder and smiling villagers carry bamboo rice baskets and steaming bowls; dark leaf-green bamboo hedges and shaded thatched roof form a clean calm dark area in the upper-left third for title placement, and keep the bottom-right courtyard corner dark and empty. Flat 2D vector cartoon, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, warm speckled shell-white paper grain, no gradients, no text, no letters, no numbers, no watermark, no logo.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Phim hoạt hình Thánh Gióng lồng tiếng 8 nhân vật theo nét tranh Đông Hồ:
cùng cả nhà sống lại từ tiếng gọi mẹ đầu tiên đến trận núi Trâu hào hùng!

Lần đầu tiên trên Mèo Ham Học, truyền thuyết Thánh Gióng được dựng thành một bộ phim hoạt hình trọn vẹn với 8 vai lồng tiếng (Người dẫn, Gióng bé, Gióng tráng sĩ, Mẹ Gióng, Cha Gióng, Già làng, Sứ giả, Vua Hùng) và nét vẽ 2D lấy cảm hứng từ tranh dân gian Đông Hồ. Nếu tập trước đối chiếu các dị bản sách cổ, thì bộ phim lần này kể trọn mạch truyện dân gian quen thuộc để ông bà, cha mẹ và các bạn nhỏ cùng ngồi xem và trò chuyện với nhau.

Câu chuyện bắt đầu từ vết chân lạ ngoài đồng làng Phù Đổng, ba năm chờ mong một tiếng gọi mẹ, rồi khoảnh khắc cậu bé cất tiếng xin ngựa sắt, roi sắt, áo giáp sắt đi cứu nước. Nhờ từng nong cơm, quả cà cả xóm góp lại, Gióng vươn vai hóa thành tráng sĩ, gãy roi sắt liền nhổ bụi tre làng đánh tan giặc Ân dưới chân núi Trâu, bay về trời ở Sóc Sơn và để lại Hội Gióng được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.

📺 Xem tiếp tập giải thích Thánh Gióng của kênh (những chi tiết sách cổ không chép) ngay trên màn hình kết cuối phim.

⏱️ CHAPTERS
00:00 Tiếng gọi mẹ của cậu bé Thánh Gióng
00:19 Vết chân lạ & 3 năm không nói cười
00:48 Sứ giả cầu hiền & tiếng nói đầu tiên
01:35 Bảy nong cơm, ba nong cà của cả làng
02:29 Vươn vai hóa tráng sĩ & ngựa sắt
02:54 Trận núi Trâu: Roi gãy, nhổ tre làng
03:27 Sóc Sơn bay về trời & Hội Gióng
04:04 Thông điệp & phần sách cổ chưa chép

📚 Nguồn tham khảo
- [F2, F3] Thư tịch cổ (đối chiếu qua bản dịch & tổng hợp học thuật): Đại Việt sử ký toàn thư (Ngô Sĩ Liên, 1479 — Ngoại kỷ Q.I) và Lĩnh Nam chích quái (Trần Thế Pháp; Vũ Quỳnh – Kiều Phú hiệu đính, 1492 — truyện Đổng Thiên Vương).
- [F5, F6] Truyền thuyết dân gian & văn vần: Nguyễn Đổng Chi (Kho tàng truyện cổ tích Việt Nam), SGK Ngữ văn 6 và diễn ca Thiên Nam ngữ lục (cuối thế kỷ XVII).
- [F9, F10, F11] Dấu tích dân gian & Di sản Hội Gióng: tre đằng ngà, hồ sơ UNESCO ghi danh Hội Gióng đền Phù Đổng và đền Sóc ngày 16/11/2010 (Bảo tàng Lịch sử Quốc gia, TTXVN, Báo Chính phủ, Ủy ban Nhà nước về người Việt Nam ở nước ngoài).

🎵 Nhạc & hình ảnh
- Hình ảnh minh họa & nhân vật tách lớp: Tự tạo bằng AI (ChatGPT image qua Codex) theo phong cách tranh dân gian Đông Hồ 2D phẳng — kênh sở hữu.
- Cảnh chuyển động then chốt: Tự tạo bằng AI (ảnh ChatGPT image qua Codex, dựng chuyển động máy quay bằng Remotion) — kênh sở hữu.
- Giọng lồng tiếng 8 vai & âm thanh: Giọng đọc tổng hợp bằng AI cho 8 vai (ElevenLabs, model eleven_v4); nhạc nền và hiệu ứng âm thanh tạo bằng AI (ElevenLabs) — kênh sở hữu.

Bạn thích cảnh nào nhất trong phim — lúc Gióng gọi mẹ, cả làng góp gạo hay lúc tre làng quật giặc? Bình luận bên dưới và đăng ký Mèo Ham Học để cùng cả nhà xem thêm phim hoạt hình lịch sử Việt Nam nhé!

#ThanhGiong #PhimHoatHinh #MeoHamHoc #TruyenThuyetVietNam #LichSuVietNam
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Thánh Gióng, thanh giong, phim hoạt hình Thánh Gióng, phim hoat hinh thanh giong, truyền thuyết Thánh Gióng, truyen thuyet thanh giong, hoạt hình lịch sử Việt Nam, Phù Đổng Thiên Vương, Thánh Gióng đánh giặc Ân, phim hoạt hình Thánh Gióng cho bé, câu chuyện Thánh Gióng, hoạt hình dân gian Việt Nam, bảy nong cơm ba nong cà, Hội Gióng UNESCO, truyền thuyết Việt Nam, cổ tích Việt Nam, lịch sử Việt Nam, phim hoạt hình thiếu nhi, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Nếu cùng cả nhà xem xong bộ phim hoạt hình Thánh Gióng này, bạn thích nhất khoảnh khắc nào: tiếng gọi mẹ đầu tiên sau ba năm im lặng, cả xóm Phù Đổng góp gạo thổi "bảy nong cơm, ba nong cà", hay lúc Gióng nhổ tre làng đánh tan giặc? Hãy kể ở phần bình luận nhé!
>
> Bật mí thêm: có những chi tiết rất quen thuộc trong phim nhưng hai bộ sách cổ hơn 500 năm tuổi lại không hề chép — bạn bấm vào video gợi ý trên màn hình kết cuối phim để xem bản giải thích nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **có** — lý do: Video dùng giọng lồng tiếng tổng hợp bằng AI cho 8 vai (ElevenLabs `eleven_v4`), toàn bộ ảnh nền/nhân vật tách lớp/ảnh liền tạo bằng AI (ChatGPT image qua Codex), nhạc nền + hiệu ứng âm thanh tạo bằng AI (ElevenLabs) và các cảnh chuyển động then chốt dựng từ ảnh AI (bản đăng không dùng clip Veo); theo `STUDIO_RULES.md` mục 7, `projects/meo_ham_hoc/rules.md` mục 4 và `formats/phim_hoat_hinh/rules.md` mục 4, bắt buộc bật khai báo nội dung tổng hợp khi upload.
- [ ] "Dành cho trẻ em": **chủ kênh xác nhận khi upload** — nội dung và hình ảnh được tiết chế hoàn toàn an toàn cho cả gia đình (không máu, không thi thể, giặc ngã và bỏ chạy), nhưng theo `00_input_brief.md` tập này hướng tới đối tượng cả gia đình (người lớn xem cùng con nhỏ) và có CTA bình luận ở `B52` (bật "Dành cho trẻ em" trên YouTube Studio sẽ tự động khóa phần bình luận).
- [x] Quảng cáo trả phí / tài trợ: **không** (chủ kênh xác nhận khi upload).
- [x] Tiêu đề & thumbnail đúng với nội dung video (nhấn rõ là phim hoạt hình kể bản truyền thuyết dân gian, không trình bày truyền thuyết như sử thật, không lặp chữ giữa tiêu đề và thumbnail, không dùng người thật nhận diện được hay logo/thương hiệu).
- [x] Đã ghi nguồn mọi số liệu và giấy phép mọi asset (khớp các mã `[F2, F3, F5, F6, F9, F10, F11]` thật sự dùng trong `01_research_or_dna.md` và `02_script_voice.md`; ghi rõ `source_license` của hình ảnh, clip Veo, giọng lồng tiếng và nhạc/SFX theo `03_storyboard.json`).
