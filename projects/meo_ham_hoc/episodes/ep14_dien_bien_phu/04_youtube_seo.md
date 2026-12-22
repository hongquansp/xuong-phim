---
ep_id: ep14_dien_bien_phu
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-07
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-07): \"duyệt\" + chọn tiêu đề 1, ảnh bìa 1 (trả lời câu hỏi của Claude)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-07
---

# Gói xuất bản YouTube — ep14_dien_bien_phu

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved` (Chủ kênh, 2026-12-07); `03_storyboard.json` có `gate.status: draft` (chưa duyệt G3 — Short nên không có chapters, gói đăng không phụ thuộc mốc giờ), `timing_source: measured` (`1928` khung = `64,267 s` ≈ `64,27 s`: `1910` khung giọng + `18` khung cuối, `format: short` 9:16 1080×1920); `CHAPTERS`: không áp dụng (Shorts).
> **Lưu ý kiểm tra tự động:** Phiên làm việc chạy headless không thực thi được lệnh shell nên chưa chạy `node _workflows/bin/studio.mjs seo-check` — đã tự đếm từng ký tự và rà theo chuẩn của `studio.mjs`; Claude/chủ kênh kiểm lại bằng lệnh trước khi duyệt G5.

## 1. Định vị
- **Từ khóa chính:** `Điện Biên Phủ` (theo `main_keyword` trong `00_input_brief.md`)
- **Từ khóa phụ:** `chiến dịch Điện Biên Phủ 1954`, `trận Điện Biên Phủ 56 ngày đêm`, `tập đoàn cứ điểm Điện Biên Phủ`, `giao thông hào Điện Biên Phủ`, `đồi A1`, `sân bay Mường Thanh`, `bắt sống tướng Đờ Cát`, `Hiệp định Giơ-ne-vơ 1954`
- **Ý định tìm kiếm của người xem:** Học sinh THCS–THPT và người trẻ Việt Nam tìm hiểu nhanh cơ chế chiến thắng của Chiến dịch Điện Biên Phủ 1954 — vì sao quân Pháp tự chọn đóng quân giữa lòng chảo Mường Thanh để giăng bẫy đối phương, rồi cuối cùng chính cái bẫy đó lại đảo chiều nhốt ngược họ qua 3 bước: pháo trên núi, hào siết sân bay và trận đồi A1.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Giải thích vì sao quân Pháp tự giăng bẫy dưới đáy lòng chảo Điện Biên Phủ — rồi chính họ bị nhốt trong đó qua pháo trên núi, hào siết sân bay và tiếng nổ đồi A1.
- **Cảm xúc kích hoạt chính:** Tò mò trước nghịch lý chiến lược ngay 0–3 giây (tự nhảy xuống đáy lòng chảo để giăng bẫy?) → thấy sự chủ quan của phe địch → bất ngờ khi cái bẫy đổi chiều → nghẹt thở theo vòng hào siết chặt sân bay → bùng nổ ở khối bộc phá đồi A1 → trang nghiêm, tự hào khi lá cờ tung bay ngày 7/5/1954.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Điện Biên Phủ: Vì sao cái bẫy Pháp dựng lại tự sập?
```
- Số ký tự: 51 · Từ khóa ở nửa đầu: có (`Điện Biên Phủ` ở ký tự 1–13) · Rủi ro: Thấp — khớp tuyệt đối với hook 0–3 giây của kịch bản (*"Quân Pháp tự giăng bẫy dưới đáy lòng chảo Điện Biên Phủ"*), nêu kết quả bất ngờ (*cái bẫy tự sập*) và giữ câu hỏi *vì sao?* để video trả lời lần lượt qua 3 bước (pháo trên núi, hào siết sân bay, đồi A1) ở B04–B11.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Điện Biên Phủ: 1 phút hiểu 3 bước bóp nghẹt 49 cứ điểm
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có (`Điện Biên Phủ` ở ký tự 1–13) · Rủi ro: Thấp — con số cụ thể đúng theo kịch bản và hồ sơ `B11` (*1 phút* cho thời lượng 64,27 giây; *3 bước*: pháo trên núi → hào cắt sân bay → đồi A1; *49 cứ điểm* ở B02). Ít chất tò mò nghịch lý ở cú lướt đầu hơn Phương án 1 và 3.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Điện Biên Phủ: Tưởng bẫy đối phương, Pháp tự nhốt mình
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có (`Điện Biên Phủ` ở ký tự 1–13) · Rủi ro: Thấp — đánh thẳng vào hiểu lầm phổ biến (nhiều người tưởng Pháp bị dồn ép xuống lòng chảo) bằng sự tương phản giữa ý đồ ban đầu và kết cục tự nhốt mình, đúng tinh thần `F6` + `B11` (không trích câu nói của tướng Cogny). Lưu ý nhỏ: tiêu đề đã tóm trọn vế kết cục nên cần ảnh bìa nhấn mạnh quy mô chiến dịch hoặc khoảnh khắc đảo chiều.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** (`NHỐT CHÍNH MÌNH!`), vì tiêu đề và chữ ảnh bìa không lặp bất kỳ từ nào của nhau, cùng khóa chặt trọng tâm hook 0–3 giây (*cái bẫy lòng chảo đổi chiều*), và ở kích thước nhỏ trên điện thoại cụm 3 chữ `NHỐT CHÍNH MÌNH!` cùng biểu cảm sững sờ của chỉ huy Pháp trên nền lòng chảo vây núi tạo lực hút bấm xem mạnh nhất. · **Kế hoạch thử A/B:** Nếu kênh bật *Thử nghiệm & so sánh*, thử cặp **Phương án 1 + Thumbnail 1** với **Phương án 3 + Thumbnail 3** (`56 NGÀY ĐẢO CHIỀU!`) sau 48 giờ để so sánh tỷ lệ bấm xem và tỷ lệ ở lại xem.

## 3. Ba ý tưởng thumbnail

> **Dựng bằng asset sẵn có (`render.mjs --thumbs`):** Các phương án dưới đây dựng trực tiếp từ file nền trong `assets/broll/` và nhân vật tách lớp trong `assets/cast/` đã có trong `03_storyboard.json` (nhân vật chibi 2D má hồng đỏ son trong bối cảnh 3D cách điệu; không máu, không vẽ giống chân dung người thật thế kỷ 20). Chữ tiếng Việt do khuôn `Thumbnail.tsx` / phần mềm thiết kế chèn bằng font chuẩn — không để AI vẽ chữ.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
NHỐT CHÍNH MÌNH!
```
- **Chủ thể & cảm xúc:** Chỉ huy Pháp chibi nhân vật chung (`assets/cast/phap_cmd_soc.png` — quân phục xám thép viền tím than, mũ kê-pi, má hồng đỏ son, nét mặt hoảng hốt/sững sờ phóng đại đúng quy tắc ứng xử cho phe địch) đặt ở 1/3 trái–giữa (~45% khung) trên nền toàn cảnh lòng chảo Mường Thanh nhìn từ đỉnh núi cao (`assets/broll/D02_long_chao_xa.png` — thung lũng phẳng dài hình lòng chảo nằm lọt thỏm giữa vòng núi xanh bao kín bốn bề, đường băng và các cụm công sự nhỏ bên dưới).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Nhân vật `phap_cmd_soc.png` chiếm 1/3 trái–giữa; chữ 2 dòng cỡ lớn `NHỐT CHÍNH / MÌNH!` đặt ở 1/3 trên bên phải trên nền trời/sườn núi thoáng; trung tâm–phải để lộ rõ sân bay và vòng núi khép kín của lòng chảo; góc dưới phải là khoảng sườn núi tối giản, không đặt chữ hay chi tiết quan trọng.
- **Màu & tương phản:** Nền xanh lục – lam dịu của thung lũng và mây núi tương phản với quân phục **xám thép / tím than** của chỉ huy Pháp và chữ **vàng hòe** / **trắng** viền **đen than** dày, đọc rõ ở cỡ 168×94 px.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Đỉnh núi & mây]        NHỐT CHÍNH        |
  |                         MÌNH!             |
  | [Chỉ huy Pháp sững sờ                     |
  |  chibi — 45%]          [Lòng chảo &       |
  |                         sân bay vây kín]  |
  |                        [Sườn đồi-an toàn] |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/D02_long_chao_xa.png` + `assets/cast/phap_cmd_soc.png`. Nếu cần render nền tổng hợp 16:9 bổ sung, dùng prompt sau)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): on the left third, a panicked 1950s French military officer in chibi stick-figure proportions (round head half the body height, warm light skin, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, slate-grey uniform with dark-navy trim and matching kepi cap, no insignia, exaggerated shocked eyes and dropped jaw — generic cartoon face, no real portrait likeness) looks out in disbelief; behind on the right, a wide establishing shot from a high mountain showing the flat oval Dien Bien valley basin far below shaped like a giant bowl with a military airstrip and tiny sandbagged outposts completely ringed by steep green mountains; upper-right third is open pale sky for negative space; bottom-right corner is plain dark forested slope only. No blood, no wounds, no text, no letters, no numbers, no watermark, no logo.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
VÒNG HÀO SIẾT CHẶT
```
- **Chủ thể & cảm xúc:** Chiến sĩ bộ đội Việt Nam chibi (`assets/cast/bd_dao_hao.png` — mũ nan tròn phủ lá ngụy trang xanh, quân phục kaki ô liu bạc, má hồng đỏ son, nét mặt điềm tĩnh quyết tâm, hai tay cầm xẻng đào hào) đặt ở 1/3 trái–giữa (~45% khung) trên nền cánh đồng Mường Thanh ban đêm nhìn từ góc cao (`assets/broll/D05_hao_dem.png` — những đường hào tối ngoằn ngoèo bò từ rìa khung tiến thẳng về phía đường băng sân bay dưới ánh trăng và pháo sáng).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chiến sĩ `bd_dao_hao.png` ở 1/3 trái–giữa; chữ 2 dòng `VÒNG HÀO / SIẾT CHẶT` đặt ở 1/3 trên bên phải trên mảng trời đêm thoáng; trung tâm–phải thấy rõ mạng giao thông hào đâm hướng về đường băng sáng mờ; góc dưới phải là khoảng đất tối, tránh nhãn thời lượng.
- **Màu & tương phản:** Nền đêm **xanh chàm thẫm** làm bật ánh sáng vàng lạnh trên đường băng, quân phục **xanh ô liu** và chữ **đỏ cam** / **trắng ngà** viền **đen than** dày.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Trời đêm & pháo sáng]  VÒNG HÀO          |
  |                         SIẾT CHẶT         |
  | [Chiến sĩ cầm xẻng                        |
  |  điềm tĩnh — 45%]      [Hào ngoằn ngoèo   |
  |                         hướng sân bay]    |
  |                        [Đất tối-an toàn]  |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/D05_hao_dem.png` + `assets/cast/bd_dao_hao.png`)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): on the left third, a calm, determined 1954 Vietnamese soldier in chibi stick-figure proportions (round head half the body height, warm medium-brown skin, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, woven rattan helmet covered with green camouflage leaves, faded olive-khaki uniform, black sandals — generic chibi face, no real portrait likeness, no comical expression) holds a trench shovel upright; behind on the right, high-angle night view over a flat valley field where dark zig-zag trenches creep steadily toward a lit military airstrip under moonlight and distant parachute flares; upper-right third is open dark-blue night sky for negative space; bottom-right corner is plain shadowed earth only. No blood, no wounds, no text, no letters, no numbers, no watermark, no logo.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
56 NGÀY ĐẢO CHIỀU!
```
- **Chủ thể & cảm xúc:** Chiến sĩ bộ đội Việt Nam chibi (`assets/cast/bd_cam_co.png` — mũ nan phủ lá ngụy trang, quân phục ô liu bạc, má hồng đỏ son, đứng thẳng điềm tĩnh, trang nghiêm tay cầm cán cờ) đặt ở 1/3 trái (~45% khung) trên nền nóc hầm chỉ huy vòm thép phủ bao cát lúc chiều tà (`assets/broll/D09_noc_ham.png` — lá cờ đỏ sao vàng tung bay trên nóc hầm giữa ánh hoàng hôn vàng rực).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chiến sĩ `bd_cam_co.png` đứng ở 1/3 trái; chữ 2 dòng `56 NGÀY / ĐẢO CHIỀU!` đặt ở 1/3 trên bên phải trên khoảng trời hoàng hôn thoáng; nóc hầm vòm thép và lá cờ đỏ sao vàng nổi bật ở trung tâm–phải; góc dưới phải là nền đất/bao cát tối giản.
- **Màu & tương phản:** Bầu trời chiều **vàng cam ấm** kết hợp sắc **đỏ son** của lá cờ và quân phục **xanh ô liu**; chữ **trắng** / **vàng sáng** viền **đen than** dày tạo tương phản sắc nét.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Trời chiều vàng cam]   56 NGÀY           |
  |                         ĐẢO CHIỀU!        |
  | [Chiến sĩ đứng nghiêm                     |
  |  cầm cờ — 45%]         [Nóc hầm vòm thép  |
  |                         & cờ đỏ sao vàng] |
  |                        [Nền đất-an toàn]  |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/D09_noc_ham.png` + `assets/cast/bd_cam_co.png`)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): on the left third, a calm, dignified 1954 Vietnamese soldier in chibi stick-figure proportions (round head half the body height, warm medium-brown skin, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, woven rattan helmet covered with green camouflage leaves, faded olive-khaki uniform, black sandals — generic chibi face, no real portrait likeness, no comical expression) stands proudly holding a wooden flagpole; behind on the right, low-angle golden late-afternoon view of a curved corrugated-steel 1950s bunker roof covered with sandbags, topped by a red flag with one yellow five-pointed star waving against a warm sunset sky; upper-right third is open golden sky for negative space; bottom-right corner is plain shadowed sandbag ground only. No blood, no wounds, no text, no letters, no numbers, no watermark, no logo.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Vì sao quân Pháp tự giăng bẫy ở Điện Biên Phủ rồi bị nhốt ngược trong đó?
Trong 1 phút, bạn sẽ thấy thế trận đảo chiều qua pháo, hào và đồi A1.

Cuối năm 1953, quân Pháp nhảy dù xuống lòng chảo Điện Biên Phủ, dựng 49 cứ điểm, 3 phân khu và 2 sân bay với 16.200 quân — tin rằng pháo binh và cầu hàng không sẽ nghiền nát đối phương. Nhưng bộ đội ta đã kéo pháo lên các sườn núi, giấu trong hầm, rồi ngày 13/3/1954 khai hỏa mở màn chiến dịch và tiêu diệt cứ điểm Him Lam.

Từ đó, quân ta đào hào siết dần qua cánh đồng, đến tháng 4/1954 cắt ngang sân bay Mường Thanh khiến máy bay không còn hạ cánh được. Sau hơn một tháng giằng co trên đồi A1, tối 6/5/1954 khối bộc phá gần một tấn phát nổ làm hiệu lệnh tổng công kích; chiều 7/5/1954, tướng De Castries cùng toàn bộ bộ chỉ huy bị bắt sống. Sau 56 ngày đêm, 16.200 quân địch bị tiêu diệt và bắt sống, mở đường cho Hội nghị Giơ-ne-vơ bàn về hòa bình Đông Dương ngày 8/5/1954.

👉 Xem tập trước cùng chuỗi Điện Biên Phủ: "Tô Vĩnh Diện hy sinh khi kéo pháo ra — vì sao?" (ep13 trên kênh).

📚 Nguồn tham khảo
- [F3, F4, F12, B11] Báo VnExpress — Chiến địa Điện Biên Phủ sau 70 năm: https://vnexpress.net/chien-dia-dien-bien-phu-sau-70-nam-4736615.html
- [F1, F3, F5, F10, F11, F13, B11] Báo Nhân Dân — Bài học xây dựng trận địa tiến công, điểm hỏa khối bộc phá gần 1 tấn trên đồi A1 & tổng kết 16.200 quân địch bị tiêu diệt và bắt sống: https://special.nhandan.vn/bai-hoc-ve-xay-dung-tran-dia-tien-cong-trong-chien-dich-Dien-Bien-Phu/index.html · https://nhandan.vn/anh-hung-nao-duoi-day-diem-hoa-khoi-boc-pha-gan-1-tan-thuoc-no-danh-vao-doi-a1-post807700.html · https://special.nhandan.vn/ngay-6/5/1954-quan-ta-lam-chu-cac-cu-diem-A1-C2/index.html
- [F11, B11] Thông tấn xã Việt Nam (VietnamPlus) — Hoàn thành đường hầm đặt bộc phá trên đồi A1: https://www.vietnamplus.vn/ngay-5-5-1954-quan-ta-hoan-thanh-duong-ham-ngam-de-dat-boc-pha-tren-doi-a1-post943531.vnp
- [F2, F6, F7, F8, F9, F14, F15] Tư liệu Chiến dịch Điện Biên Phủ 1954 & Hiệp định Giơ-ne-vơ 8/5/1954 qua Báo Quân đội nhân dân (qdnd.vn), Cổng TTĐT Điện Biên (dienbien.gov.vn), Bảo tàng Lịch sử Quốc gia (baotanglichsu.vn) và Cổng TTĐT Chính phủ (baochinhphu.vn)

🎵 Nhạc & hình ảnh
- Hình ảnh nhân vật chibi 2D tách lớp & bối cảnh 3D: tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (một số cảnh dùng lại từ ep13).
- Giọng đọc AI (TTS Tony Hoang — ElevenLabs); nhạc nền và hiệu ứng âm thanh theo thư viện sản xuất của kênh.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#DienBienPhu #ChienDichDienBienPhu #LichSuVietNam #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Điện Biên Phủ, dien bien phu, chiến dịch Điện Biên Phủ 1954, chien dich dien bien phu 1954, trận Điện Biên Phủ, 56 ngày đêm Điện Biên Phủ, tập đoàn cứ điểm Điện Biên Phủ, đồi A1 Điện Biên Phủ, sân bay Mường Thanh, giao thông hào Điện Biên Phủ, bắt sống tướng Đờ Cát, hiệp định Giơ-ne-vơ 1954, vì sao Pháp chọn Điện Biên Phủ, tóm tắt chiến dịch Điện Biên Phủ, lịch sử Việt Nam, lich su viet nam, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Theo bạn, giữa việc đưa pháo lên sườn núi, đào hào cắt ngang sân bay Mường Thanh và khối bộc phá trên đồi A1, bước ngoặt nào khiến thế trận Điện Biên Phủ đảo chiều nhanh nhất?

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI giả người thật (TTS ElevenLabs — Tony Hoang, `voice: tts` trong `00_input_brief.md`) và toàn bộ hình ảnh nhân vật chibi 2D + bối cảnh 3D tự tạo bằng AI (`ChatGPT image qua Codex` trong `03_storyboard.json`). Bắt buộc bật khai báo nội dung tổng hợp khi upload theo `STUDIO_RULES.md` mục 7 và `projects/meo_ham_hoc/rules.md` mục 4.
- [ ] "Dành cho trẻ em": **Không** (chủ đề lịch sử chiến dịch, khán giả mục tiêu của kênh là học sinh THCS–THPT và người trẻ 13–24 tuổi, như các tập trước của kênh; **chủ kênh xác nhận** khi upload).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; **chủ kênh xác nhận** nếu thay đổi).
- [x] Danh mục & ngôn ngữ: Danh mục **Giáo dục**, ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video (cùng trọng tâm hook 0–3 giây về cái bẫy lòng chảo đổi chiều; tuân thủ tuyệt đối mục `B11`: không nêu số km giao thông hào, khối bộc phá ghi "gần một tấn", De Castries bị bắt "chiều 7/5/1954" không nêu giờ, 16.200 ghi là quân số và số quân địch bị tiêu diệt và bắt sống — không nói là tù binh, không trích câu nói của tướng Cogny, không nhắc chuyện chỉ huy pháo binh Pháp tự sát).
- [x] Đã ghi nguồn mọi số liệu thực sự dùng trong kịch bản (`[F1]`–`[F15]` và `B11`) và giấy phép các asset AI trong `03_storyboard.json`.
