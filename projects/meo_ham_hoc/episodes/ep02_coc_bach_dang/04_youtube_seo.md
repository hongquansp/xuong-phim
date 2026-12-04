---
ep_id: ep02_coc_bach_dang
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-11-28
gate_notes: "Chủ kênh duyệt bằng lời 2026-11-28 (Claude ghi): 'Làm hết 1 lượt luôn nhé, không cần tôi duyệt. Coi như tôi auto duyệt lần này' · Ngoại lệ Bước 0.1 theo ủy quyền chủ kênh (STATUS.md T-011): 02_script_voice.md đang review, 03_storyboard.json đang draft (measured, 29 cảnh, 58,8s, Short 9:16); chủ kênh duyệt gộp khi xem thành phẩm."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1          # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1      # 1 | 2 | 3
updated: 2026-11-27
---

# Gói xuất bản YouTube — ep02_coc_bach_dang

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0):** `02_script_voice.md` đang `review` (ngoại lệ Bước 0.1 theo ủy quyền làm liền tới thành phẩm của chủ kênh ở `STATUS.md` T-011) · `03_storyboard.json` tồn tại với `gate.status: draft`, `timing_source: measured`, định dạng `short` dọc 9:16 (`1080×1920`, `58,8` giây / `1.763` khung, `29` cảnh) · Shorts không áp dụng `CHAPTERS`.

## 1. Định vị
- **Từ khóa chính:** `trận Bạch Đằng`
- **Từ khóa phụ:** `cọc Bạch Đằng`, `thủy triều Bạch Đằng`, `Ngô Quyền 938`, `Trần Hưng Đạo 1288`, `nhật triều vịnh Bắc Bộ`
- **Ý định tìm kiếm của người xem:**
  - Trên *YouTube Search*: tìm lời giải ngắn gọn, dễ hiểu vì sao chiến thuật cắm cọc rồi rút quân ở trận Bạch Đằng lại thắng được hạm đội lớn và quy luật con nước đằng sau hai chiến thắng năm 938 và 1288.
  - Trên *Shorts Feed* (khán giả 16–35 tuổi đã học qua ở trường): nhu cầu khám phá cú lật bất ngờ đằng sau bài học quen thuộc — thấy bài toán thủy triều chính xác thay vì chỉ nhớ câu chuyện "cắm cọc".
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Hiểu vì sao cắm cọc dưới lòng sông rồi rút quân lại thắng trận Bạch Đằng — nhờ đọc đúng giờ con nước mỗi ngày chỉ rút một lần, và mẹo đó lặp lại tới hai lần cách nhau 350 năm.
- **Cảm xúc kích hoạt chính:** **Tò mò nghịch lý → "À ra thế" vỡ òa → Tự hào lặng lẽ** (từ câu hỏi tưởng vô lý *"cắm cọc rồi rút quân?"* đến phép tính con nước đánh bại hạm đội lớn).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Trận Bạch Đằng: Cắm cọc rồi rút quân để làm gì?
```
- Số ký tự: **47** · Từ khóa ở nửa đầu: **có** (ký tự 1–14) · Rủi ro: Câu hỏi mở đòi hỏi người xem ở lại qua đoạn nghi ngờ (`B03–B06`) để nhận lời giải ở `B10–B11`; tuy nhiên khối mở đầu `B01` đặt ngay nghịch lý này ở 3,5 giây đầu nên giữ mạch tò mò rất sát kịch bản.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Trận Bạch Đằng: 1 mẹo thắng 2 lần cách nhau 350 năm
```
- Số ký tự: **51** · Từ khóa ở nửa đầu: **có** (ký tự 1–14) · Rủi ro: Hơi hé lộ sớm cú lật ở khối kết `B13` (nhắc lại chuyện Ngô Quyền năm 938 dùng cùng mẹo trước Trần Hưng Đạo 350 năm), có thể làm giảm độ bất ngờ ở 5 giây cuối; bù lại rất mạnh về số liệu cụ thể và giữ đúng phạm vi video (chỉ tính 938 và 1288).

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Trận Bạch Đằng thắng nhờ con nước, không chỉ cọc
```
- Số ký tự: **48** · Từ khóa ở nửa đầu: **có** (ký tự 1–14) · Rủi ro: Tiết lộ sớm yếu tố *"con nước"* ngay trên tiêu đề nên bí mật ở `B10–B11` bớt bất ngờ; nhưng đánh trúng định kiến quen thuộc của người xem trẻ (chỉ nhớ cắm cọc) mà không phủ nhận vai trò của bãi cọc.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** vì trên *Shorts Feed* câu hỏi nghịch lý *"Cắm cọc rồi rút quân để làm gì?"* tạo khoảng trống tò mò mạnh nhất, khớp nguyên văn hành động mở đầu của video (`B01`), đồng thời giữ kín hoàn toàn hai cú lật lớn (cơ chế nhật triều và sự lặp lại sau 350 năm) cho người xem tự khám phá. Độ dài 47 ký tự hiển thị trọn vẹn không bị cắt trên di động. · **Kế hoạch thử A/B:** Trong 24–48 giờ đầu (qua *Thử nghiệm & so sánh* nếu kênh được bật, hoặc theo dõi tỉ lệ *Chọn xem so với Vuốt bỏ qua* và *Tỉ lệ xem trung bình*), so sánh **Cặp A (Tiêu đề 1 + Thumbnail 1 — nghịch lý hành động)** với **Cặp B (Tiêu đề 3 + Thumbnail 3 — phản trực giác con nước)**. Khi chuyển sang pha tìm kiếm dài hạn (*evergreen*), có thể thử **Phương án 2** để bắt nhóm khán giả tò mò về dữ kiện lịch sử 350 năm.

## 3. Ba ý tưởng thumbnail

> **Lưu ý riêng cho YouTube Shorts & phong cách kênh:** Toàn bộ hình ảnh bám sát phong cách **tranh dân gian Đông Hồ 2D phẳng** (`projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn **Người Hạt Gạo**, không vẽ chữ trong ảnh, không vẽ đầu bịt sắt trên cọc, không chân dung người thật). Khi đăng Shorts trên điện thoại, chủ kênh có thể chọn thẳng khung hình gợi ý trong storyboard rồi chèn chữ ở 1/3 trên, hoặc dùng prompt Nano Banana 2 không chữ bên dưới để dựng ảnh bìa riêng (9:16 cho kệ Shorts hoặc 16:9 `1280×720` trên máy tính) rồi thêm chữ bằng phần mềm thiết kế.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
BẪY CON NƯỚC
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Chọn trong storyboard:* khung **`S017` (~giây `30,5`)** hoặc **`S025` (~giây `47,0`)** — đều không có chữ dựng sẵn của Remotion, lộ rõ hàng cọc gỗ trơn trồi lên khóa thân chiến thuyền khi nước rút.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để phóng to 1 chiến thuyền nghiêng kẹt trên hàng cọc gỗ nổi bật ở cỡ `168×94 px`.
- **Chủ thể & cảm xúc:** Một chiến thuyền giặc lớn bằng gỗ sẫm, buồm xám thép (chiếm ~50% khung) bị nghiêng hẳn khi hàng đầu cọc gỗ vạt nhọn (không bịt sắt) trồi lên khỏi mặt sông xanh chàm đang rút dưới ánh chiều đỏ son — tạo cảm giác kịch tính "bị khóa cứng giữa bẫy" ngay lập tức.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `BẪY CON NƯỚC` (3 từ, 0 từ trùng tiêu đề 1) đặt ở **1/3 trên lệch trái** trên nền trời vàng hòe sáng thoáng; thuyền giặc nghiêng trên hàng cọc đặt ở **tâm – 1/3 giữa phải**; toàn bộ 1/4 đáy và **góc dưới phải** là mặt nước xanh chàm và bùn nâu phẳng, chừa lề an toàn.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **nền trời đỏ son / vàng hòe sáng**, **thuyền gỗ nâu sẫm & nước xanh chàm đậm** (tương phản sắc nét), **chữ trắng ngà có viền nâu đen dày**.
- **Phác thảo:**
  ```
  +------------------------------+
  | [BẪY CON NƯỚC]               |
  |                              |
  |        /|  (Buồm xám)        |
  |       /_|___                 |
  |      \__Thuyền nghiêng__/    |
  |        ^  ^  ^ (Cọc gỗ)      |
  |  (Nước chàm)      [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain: dramatic centered close-up occupying 50 percent of the frame showing a single large dark-brown wooden invading warship with billowing steel-grey square sails and a plain blank dark-purple flag tilting sharply sideways as rows of plain sharpened bare wooden stakes (no iron tips or metal caps) emerge from low deep-indigo river water to jam underneath its hull; clean uncluttered pale pagoda-tree-yellow and vermilion dusk sky in the upper-left third and calm flat earth-brown mud bank and dark indigo water across the bottom-right corner for negative space; water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover), no people, no text, no letters, no numbers, no watermark, no logo, no real-person likeness, no iron-tipped stakes
  ```

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
KHÓA CHẶT ~400 THUYỀN
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Chọn trong storyboard:* khung **`S019` (~giây `33,5`, không có chữ dựng sẵn)** — toàn cảnh góc cao nhìn xuống chiến thuyền giặc nghiêng ngả mắc kẹt giữa rừng cọc gỗ trên sông cạn. *(Tránh `S026` nếu tự thêm chữ mới vì `S026` đã có đồ họa `~400 chiến thuyền`)*.
  - *Hoặc tạo ảnh riêng:* dùng prompt Nano Banana 2 bên dưới để cô đọng cụm thuyền kẹt giữa vòng vây cọc thật rõ nét trên điện thoại.
- **Chủ thể & cảm xúc:** Góc nhìn từ trên cao chếch xuống (chiếm ~55% khung) thấy một cụm chiến thuyền lớn buồm xám thép cờ tím than (không chữ) nghiêng ngả nằm kẹt cứng giữa vòng vây cọc gỗ trơn dày đặc trên lòng sông cạn trơ bùn — tạo ấn tượng quy mô áp đảo về kết cục trận đánh.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `KHÓA CHẶT ~400 THUYỀN` (4 từ, 0 từ trùng tiêu đề 2) đặt gọn ở **1/3 trên chính giữa – trái**; cụm thuyền kẹt giữa hàng cọc chiếm trọn vùng **tâm – 1/3 giữa**; vùng **1/4 dưới và góc dưới phải** chỉ để dải bùn nâu đất và mặt nước cạn phẳng.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **bùn nâu đất & nước xanh chàm** (nền trầm làm nổi chủ thể), **buồm xám thép & ánh chiều đỏ son** (chiến thuyền tương phản), **chữ vàng hòe viền đen than đậm**.
- **Phác thảo:**
  ```
  +------------------------------+
  | [KHÓA CHẶT ~400 THUYỀN]      |
  |                              |
  |    ^ ^  /Thuyền kẹt\  ^ ^    |
  |   ^ ^  /  nghiêng   \  ^ ^   |
  |     ^ ^ \__vòng cọc_/ ^ ^    |
  |                              |
  |  (Bãi bùn phẳng)  [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain: high-angle birds-eye view occupying 55 percent of the center frame showing a cluster of large dark-brown wooden invading warships with steel-grey sails and plain blank dark-purple flags tilted and trapped tightly inside a dense ring of plain sharpened bare wooden stakes (no iron tips or metal caps) on a low-tide riverbed; uncluttered warm shell-white and soft vermilion dusk paper sky in the upper third and flat calm earth-brown mud flats across the bottom-right corner for negative space; water drawn as simple rows of small curling folk-print ripples, layered stage-like composition, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover), no close-up people, no text, no letters, no numbers, no watermark, no logo, no real-person likeness, no iron-tipped stakes
  ```

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
NHÌN TRỜI TÍNH GIỜ
```
- **Chọn khung trong storyboard hoặc ảnh riêng:**
  - *Chọn trong storyboard:* khung **`S024` (~giây `44,0`, cần tránh phần chữ giữa nếu dùng template `talking_point`)** — nên ưu tiên dùng **ảnh gốc `assets/broll/S024.png`** hoặc tạo ảnh riêng theo prompt bên dưới để sạch chữ dựng và chèn dòng `NHÌN TRỜI TÍNH GIỜ` ở 1/3 trên.
- **Chủ thể & cảm xúc:** Cận cảnh nhân vật vị tướng khuôn **Người Hạt Gạo** (chiếm ~50% khung) đội mũ trụ sơn đỏ son viền vàng hòe, mặc giáp vảy đỏ son, gương mặt điềm tĩnh tự tin với hai vệt má hồng Đông Hồ; **trong hai mắt vẽ rõ ký hiệu sóng nước cuộn màu xanh chàm** (biểu cảm E9), phía sau là vầng trăng khuyết vàng hòe giữa trời xanh chàm — gợi thẳng phép tính con nước ẩn sau vẻ bình thản.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chữ `NHÌN TRỜI TÍNH GIỜ` (4 từ, 0 từ trùng tiêu đề 3) đặt ở **1/3 trên lệch trái** trên nền trời đêm xanh chàm thoáng; gương mặt Người Hạt Gạo đặt ở **1/3 giữa – phải** nhìn hướng lên; phần áo choàng đỏ son phẳng phủ **1/3 dưới**, giữ **góc dưới phải** hoàn toàn trống chi tiết.
- **Màu & tương phản:** 3 màu Đông Hồ chính — **xanh chàm thẫm** (nền trời tối), **da ấm `#E9C49A` + đỏ son + vàng hòe** (nhân vật nổi bật), **chữ trắng ngà viền đen than dày**.
- **Phác thảo:**
  ```
  +------------------------------+
  | [NHÌN TRỜI TÍNH GIỜ]         |
  |                      (Trăng) |
  |         /Mũ trụ đỏ\          |
  |        | (o)   (o) | <--Sóng |
  |        |   \___/   |   trong |
  |         \Giáp đỏ__/    mắt   |
  |  (Áo choàng đỏ)   [né nhãn]  |
  +------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  ```text
  Flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16 composition (or 16:9 1280x720 for desktop cover): close-up portrait occupying 50 percent of the center-right frame of a stylized chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small calm closed mouth, no nose, ears hidden, wearing a vermilion-lacquered pointed helmet with pagoda-tree-yellow trim, vermilion scale armor and a flat red cape; instead of plain pupils, both eyes are clearly drawn as crisp small curling deep-indigo folk-print water-wave symbols; deep uncluttered indigo night sky with a small pagoda-tree-yellow half-moon and spiral clouds in the upper-left third, and broad flat red cape across the bottom-right corner for negative space; no photorealistic face, no real-person likeness, no statue or temple painting likeness, no steel-grey armor, no text, no letters, no numbers, no watermark, no logo
  ```

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Trận Bạch Đằng: vì sao cắm cọc rồi rút quân lại thắng?
Hóa ra bí quyết nằm ở giờ nước rút — và mẹo này thắng tới hai lần, cách nhau 350 năm.

Năm 1288, quân nhà Trần cắm hàng cọc gỗ dưới lòng sông Bạch Đằng rồi dùng thuyền nhẹ ra nhử và vờ rút chạy. Hạm đội giặc hả hê đuổi theo khi nước triều dâng cao che ngập bãi cọc, tưởng rằng những cây cọc đó chẳng cản được đáy thuyền.

Mấu chốt nằm ở quy luật thủy triều vịnh Bắc Bộ: vùng biển này thuộc chế độ nhật triều, mỗi ngày chỉ có một lần nước lên và một lần nước rút. Khi mặt sông tụt xuống vài mét, hàng cọc trồi lên khóa cứng đoàn chiến thuyền, giúp quân ta phản công bắt hoặc phá khoảng 400 chiến thuyền giặc. Và 350 năm trước đó, năm 938, Ngô Quyền cũng từng chiến thắng trên chính dòng sông ấy bằng đúng chiến thuật này.

📚 Nguồn tham khảo
- Sử liệu trận Bạch Đằng năm 938 (Ngô Quyền): https://en.wikipedia.org/wiki/Battle_of_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_(938)
- Sử liệu trận Bạch Đằng năm 1288 (Trần Hưng Đạo, ~400 chiến thuyền): https://en.wikipedia.org/wiki/Battle_of_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_(1288)
- Chế độ nhật triều vịnh Bắc Bộ & trạm Hòn Dấu (VJS): https://vjs.ac.vn/index.php/vjmech/article/view/9937
- Mô hình thủy triều vịnh Bắc Bộ (GMD 13/1583/2020): https://www.geosci-model-dev.net/13/1583/2020/

🎵 Nhạc & hình ảnh
- Hình ảnh minh họa 2D (phong cách tranh Đông Hồ): tự tạo bằng AI (Gemini).
- Giọng đọc, nhạc nền & hiệu ứng âm thanh (SFX): tạo bằng ElevenLabs (gói trả phí Starter). Không sử dụng tư liệu bên thứ ba bắt buộc ghi công.

Theo dõi kênh để xem thêm những câu chuyện "vì sao" của lịch sử Việt Nam!

#tranbachdang #lichsuvietnam #shorts #cocbachdang #tranhdongho
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
trận Bạch Đằng, tran bach dang, cọc Bạch Đằng, coc bach dang, thủy triều Bạch Đằng, thuy trieu bach dang, Ngô Quyền 938, ngo quyen 938, Trần Hưng Đạo 1288, tran hung dao 1288, nhật triều vịnh Bắc Bộ, chiến thắng Bạch Đằng, chien thang bach dang, vì sao trận Bạch Đằng thắng, cơ chế cọc Bạch Đằng, sự thật trận Bạch Đằng, chiến thuật Bạch Đằng, lịch sử Việt Nam, lich su viet nam, lịch sử 2D, tranh Đông Hồ, shorts lịch sử, kể chuyện lịch sử
```

## 6. Bình luận ghim (tùy chọn)

> Bạn từng nghĩ cọc Bạch Đằng thắng hoàn toàn nhờ mũi nhọn chặn ngang dòng, hay đã nghe tới phép tính nhật triều mỗi ngày chỉ một lần nước rút? Theo bạn, điều gì khiến cùng một chiến thuật dùng lại sau tới 350 năm mà đối thủ vẫn sa bẫy? Chia sẻ góc nhìn bên dưới nhé!

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **CÓ** — lý do: video sử dụng giọng đọc AI tự nhiên giống người thật (`voice: tts` — ElevenLabs `Tony Hoang`, model `eleven_v4`, gói Starter; cần kiểm tra quyền thương mại khi bật kiếm tiền). Về phần hình ảnh, toàn bộ 27 ảnh B-roll trong `03_storyboard.json` được tạo bằng AI (Gemini/Nano Banana) theo phong cách **tranh dân gian Đông Hồ 2D phẳng cách điệu**, **không** có cảnh `"AI realistic"` hay mô phỏng người thật/sự kiện quay thật.
- [ ] "Dành cho trẻ em": **chủ kênh xác nhận** khi upload (tệp khán giả mục tiêu trong brief là 16–35 tuổi, nội dung giải thích lịch sử phổ thông — thường chọn *"Không, đây không phải nội dung dành cho trẻ em"*).
- [ ] Quảng cáo trả phí / tài trợ: **chủ kênh xác nhận** khi upload (`00_input_brief.md` không có nội dung tài trợ hay quảng cáo trả phí).
- [x] Tiêu đề & thumbnail đúng với nội dung video (cả 3 phương án tiêu đề và 3 ý tưởng thumbnail đều bám sát kịch bản 58,8 giây; không hứa khảo cổ học, đầu bịt sắt, giờ Mão–Dậu, trận 981 hay chiều dài cọc; không lặp chữ giữa tiêu đề và thumbnail đi cặp).
- [x] Đã ghi nguồn mọi số liệu kịch bản dùng (`F1`, `F3`, `F4`, `F6`, `F12` theo đúng mức đã đối chiếu độc lập ở mục B11 của `01_research_or_dna.md`) và nguồn asset (hình ảnh tạo bằng Gemini AI; giọng đọc, nhạc nền và SFX tạo bằng ElevenLabs gói trả phí Starter).
