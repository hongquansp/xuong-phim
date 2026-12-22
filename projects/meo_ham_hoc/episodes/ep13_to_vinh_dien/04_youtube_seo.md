---
ep_id: ep13_to_vinh_dien
file: 04_youtube_seo
gate: G5
gate_status: approved        # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-07
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-07): \"duyệt, tiêu đề 1, ảnh bìa 1\" — tiêu đề 1 + ảnh bìa 1."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-07
---

# Gói xuất bản YouTube — ep13_to_vinh_dien

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved` (Chủ kênh, 2026-12-07); `03_storyboard.json` có `gate.status: draft` (chưa duyệt G3 — Short nên không có chapters, gói đăng không phụ thuộc mốc giờ), `timing_source: measured` (`1949` khung = `64,967 s` ≈ `64,97 s`: `1931` khung giọng + `18` khung cuối, `format: short` 9:16 1080×1920); `CHAPTERS`: không áp dụng (Shorts).
> **Lưu ý kiểm tra tự động:** Phiên làm việc chạy headless không thực thi được lệnh shell nên chưa chạy `node _workflows/bin/studio.mjs seo-check` — đã tự đếm từng ký tự và rà theo chuẩn của `studio.mjs`; Claude/chủ kênh kiểm lại bằng lệnh trước khi duyệt G5.

## 1. Định vị
- **Từ khóa chính:** `Tô Vĩnh Diện` (theo `main_keyword` trong `00_input_brief.md`)
- **Từ khóa phụ:** `Tô Vĩnh Diện kéo pháo ra`, `Tô Vĩnh Diện lấy thân mình chèn pháo`, `kéo pháo Điện Biên Phủ`, `dốc Chuối Điện Biên Phủ`, `pháo cao xạ 37mm 510681`, `đánh chắc tiến chắc`
- **Ý định tìm kiếm của người xem:** Tìm hiểu câu chuyện thật đằng sau chiến công của Anh hùng Tô Vĩnh Diện — vì sao bộ đội phải kéo những khẩu pháo nặng hơn 2 tấn vào Điện Biên Phủ rồi lại kéo ra, chuyện gì đã xảy ra trên dốc Chuối đêm 28 Tết (1/2/1954), và hành động ghì càng lái pháo vào vách núi của anh đã diễn ra như thế nào.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Giải đáp vì sao bộ đội phải **kéo pháo ra** ở Điện Biên Phủ và chuyện gì đã xảy ra với Tô Vĩnh Diện trên dốc Chuối đêm 28 Tết.
- **Cảm xúc kích hoạt chính:** Bất ngờ ngay 3 giây đầu khi biết pháo đang được **kéo ra**, không phải kéo vào → căng thẳng ở lệnh lùi ngày 26/1/1954 và đêm dây tời đứt trên dốc Chuối → lắng lại, tri ân trước khoảnh khắc hy sinh → tự hào khi pháo ta khai hỏa từ trong lòng núi và khẩu pháo của khẩu đội anh nay là Bảo vật Quốc gia.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Tô Vĩnh Diện hy sinh khi kéo pháo ra — vì sao?
```
- Số ký tự: 46 · Từ khóa ở nửa đầu: có (`Tô Vĩnh Diện` ở ký tự 1–12) · Rủi ro: Thấp — khớp tuyệt đối với hook 0–3 giây của kịch bản (*"Kéo pháo hơn hai tấn lên núi, rồi lại kéo ra. Trên đường kéo ra, một khẩu đội trưởng đã không trở về."*), kích thích đúng câu hỏi người xem chưa biết (*vì sao phải kéo ra?*), và video trả lời trọn vẹn ở B04–B09.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Tô Vĩnh Diện: 1 phút hiểu vì sao kéo pháo ra dốc Chuối
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có (`Tô Vĩnh Diện` ở ký tự 1–12) · Rủi ro: Thấp — nêu rõ thời lượng ~1 phút (64,97 s thực tế) cùng nội dung giải thích lý do lệnh kéo pháo ra ngày 26/1/1954 và diễn biến trên dốc Chuối đêm 28 Tết. Ít tạo cảm giác bất ngờ ở cú lướt đầu hơn phương án 1 và 3.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Tô Vĩnh Diện hy sinh lúc kéo pháo ra, không phải vào
```
- Số ký tự: 52 · Từ khóa ở nửa đầu: có (`Tô Vĩnh Diện` ở ký tự 1–12) · Rủi ro: Thấp — đánh thẳng vào hiểu lầm phổ biến nhất (nhiều người nghĩ anh hy sinh lúc hừng hực kéo pháo vào trận địa), đúng sự thật lịch sử đã kiểm chứng ở B11. Lưu ý nhỏ: tiêu đề tự giải thích vế tương phản trước khi người xem bấm vào, nên cần chữ thumbnail bổ sung câu hỏi *"vì sao?"* để giữ độ hút.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** (`KHÔNG PHẢI KÉO VÀO!`), vì hai vế ghép lại không lặp một chữ nào của nhau mà đánh trúng hai điểm móc mạnh nhất: thumbnail phá ngay hiểu lầm quen thuộc (`KHÔNG PHẢI KÉO VÀO!`), còn tiêu đề đặt thẳng tên anh hùng và câu hỏi tò mò trung tâm (`Tô Vĩnh Diện hy sinh khi kéo pháo ra — vì sao?`), khớp nguyên trọng tâm hook 0–3 giây của Short. · **Kế hoạch thử A/B:** Nếu kênh bật *Thử nghiệm & so sánh*, thử cặp **Phương án 1 + Thumbnail 1** với **Phương án 3 + Thumbnail 3** sau 48 giờ để đo tỷ lệ bấm xem và tỷ lệ ở lại xem.

## 3. Ba ý tưởng thumbnail

> **Dựng bằng asset sẵn có (`render.mjs --thumbs`):** Các phương án dưới đây chỉ dùng đúng file nền trong `assets/broll/` và nhân vật tách lớp trong `assets/cast/` đã tạo cho tập (nhân vật chibi 2D má hồng đỏ son trong bối cảnh 3D cách điệu; không máu, không cảnh thân thể dưới bánh, anh hùng luôn điềm tĩnh). Chữ tiếng Việt do khuôn `Thumbnail.tsx` / phần mềm thiết kế chèn bằng font chuẩn — không để AI vẽ chữ.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
KHÔNG PHẢI KÉO VÀO!
```
- **Chủ thể & cảm xúc:** Tô Vĩnh Diện (`assets/cast/dien_ghi_cang.png` — khuôn chibi 2D phẳng nét đậm, mũ nan phủ lá ngụy trang xanh, quân phục kaki ô liu bạc, má hồng đỏ son, nét mặt điềm tĩnh, nghiến răng quyết tâm ghì chặt càng pháo, không hài hước) đặt ở 1/3 trái–giữa (~45–50% khung) trên nền dốc Chuối đêm trăng xanh lạnh (`assets/broll/N20_doc_chuoi.png` — con đường dốc hẹp cắt vào vách đá, khẩu pháo cao xạ 37mm nòng dài buộc dây tời sát mép vực, ánh pháo sáng trên trời đêm).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Nhân vật `dien_ghi_cang.png` chiếm nửa trái–giữa khung; chữ 2 dòng cỡ lớn `KHÔNG PHẢI / KÉO VÀO!` đặt ở 1/3 trên bên phải trên vùng trời đêm xanh thẫm thoáng; góc dưới phải là khoảng tối vực sâu/mặt đường dốc trống, không đặt chữ hay mặt nhân vật.
- **Màu & tương phản:** Nền đêm **xanh chàm lạnh** (`#1E2E4A`) làm bật chữ **vàng hòe** / **trắng ngà** viền **đen than** dày và điểm nhấn quân phục **xanh ô liu** + **má hồng đỏ son** của nhân vật, đọc rõ ở kích thước 168×94 px.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Vách đá & pháo sáng]   KHÔNG PHẢI        |
  |                         KÉO VÀO!          |
  | [Tô Vĩnh Diện                             |
  |  ghì càng pháo — 45%]  [Pháo 37mm dốc]    |
  |                        [Vực tối-an toàn]  |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/N20_doc_chuoi.png` + `assets/cast/dien_ghi_cang.png`. Nếu cần render nền tổng hợp 16:9 bổ sung, dùng prompt sau)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character composited in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): on the left third, a calm, brave, determined 1954 Vietnamese soldier in chibi stick-figure proportions (round head half the body height, warm medium-brown skin, small round white eyes with black dot pupils, thick determined eyebrows, tiny curved nose, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, round woven rattan helmet covered with green camouflage leaves, faded olive-khaki uniform, black sandals — generic chibi face, no real portrait likeness, no comical expression) leans forward gripping the tow bar of a dark olive-green 1950s 37mm single-barrel anti-aircraft gun on a steep narrow cliffside mountain path at night; behind on the right, the steep slope drops into a dark misty abyss under cold blue moonlight and distant parachute flares; upper-right third is open uncluttered dark-blue night sky for negative space; bottom-right corner is plain dark shadowed slope only. No blood, no wounds, no person under wheels, no text, no letters, no numbers, no watermark, no logo.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
DÂY ĐỨT ĐÊM 28 TẾT
```
- **Chủ thể & cảm xúc:** Chiến sĩ khẩu đội ngả người hết sức ghì dây hãm pháo (`assets/cast/bd_a_keo_lui.png`) ở 1/3 trái (~45% khung) trên nền góc thấp sát bánh lốp cao su của khẩu pháo cao xạ 37mm đang trượt nghiêng về mép vực đêm tối (`assets/broll/N11_banh_mep_vuc.png`), đá vụn rơi xuống vực — tạo kịch tính tức thì mà vẫn giữ đúng quy tắc không máu, không cảnh thân thể dưới bánh.
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Chiến sĩ ghì dây ở 1/3 trái, bánh pháo 37mm nghiêng sát mép vực ở vùng trung tâm–phải; chữ 2 dòng `DÂY ĐỨT / ĐÊM 28 TẾT` đặt ở 1/3 trên bên phải trên mảng nền đêm thoáng; góc dưới phải là khoảng tối mép vực trống, không chi tiết quan trọng.
- **Màu & tương phản:** Nền đêm **xanh lam đậm** tương phản với ánh trăng lạnh chiếu lên lốp pháo **ô liu tối** và quân phục chiến sĩ; chữ **đỏ son** / **vàng hòe** và **trắng** viền đen dày nổi bật rõ trên điện thoại.
- **Phác thảo:**
  ```
  +-------------------------------------------+
  | [Đêm trăng xanh]        DÂY ĐỨT           |
  |                         ĐÊM 28 TẾT        |
  | [Đồng đội A ngả người                     |
  |  ghì dây — 45%]        [Bánh pháo 37mm    |
  |                         trượt mép vực]    |
  |                        [Vực tối-an toàn]  |
  +-------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/N11_banh_mep_vuc.png` + `assets/cast/bd_a_keo_lui.png`)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): extreme low camera angle close to the rubber-tyred wheels of a dark olive-green 1950s 37mm anti-aircraft gun sliding toward a dark cliff edge at night with small rocks falling; on the left third, a determined 1954 Vietnamese soldier in chibi stick-figure proportions (round head half the body height, warm light-brown skin, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, rattan helmet with camouflage leaves, olive-khaki uniform) leans far backward straining on a hemp rope; cold blue moonlight, upper-right third open dark night sky for clean negative space; bottom-right corner plain dark shadow only. No blood, no wounds, no person under wheels, no text, no letters, no numbers, no watermark, no logo.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
VÌ SAO PHẢI LÙI?
```
- **Chủ thể & cảm xúc:** Tô Vĩnh Diện đứng thẳng điềm tĩnh nhìn xuống thung lũng (`assets/cast/dien_dung.png`) đặt ở 1/3 trái (~45% khung) trên nền đỉnh đồi lúc rạng sáng (`assets/broll/N02_dinh_doi.png` — khẩu pháo cao xạ 37mm ngụy trang lá đã kéo lên sát mép đồi nhìn thẳng xuống lòng chảo Điện Biên Phủ có đường băng và cứ điểm phía xa). Hình ảnh nhấn đúng câu hỏi nghịch lý của Tiêu đề 3: đã kéo lên tới đỉnh rồi, vì sao lại phải kéo lùi ra?
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Tô Vĩnh Diện ở 1/3 trái, khẩu pháo ngụy trang và lòng chảo Điện Biên Phủ ở trung tâm–phải; chữ 2 dòng `VÌ SAO / PHẢI LÙI?` đặt ở 1/3 trên bên phải trên nền trời bình minh thoáng; góc dưới phải là sườn đồi đất tối giản, không bị nhãn thời lượng che chi tiết chính.
- **Màu & tương phản:** Nền trời rạng sáng **hồng vàng dịu** đối lập với sắc **xanh lục sẫm** của núi rừng – khẩu pháo ngụy trang và quân phục **ô liu** của nhân vật; chữ **vàng hòe** / **trắng** viền **đen than** dày dễ đọc ở cỡ nhỏ.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | [Trời rạng sáng]        VÌ SAO           |
  |                         PHẢI LÙI?        |
  | [Tô Vĩnh Diện                            |
  |  đứng nhìn — 45%]      [Pháo 37mm trên   |
  |                         đỉnh nhìn xuống] |
  |                        [Sườn đồi-an toàn]|
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  *(Ưu tiên dựng trực tiếp bằng `render.mjs --thumbs` từ `assets/broll/N02_dinh_doi.png` + `assets/cast/dien_dung.png`)*: `Stylized 3D animated-film environment rendered like a modern colorful 3D video game with a simple flat 2D chibi cartoon character in the left foreground (horizontal 16:9 composition, occupying 45% of the frame): high angle from a mountain ridge at soft pink-gold dawn; on the left third, a calm, dignified 1954 Vietnamese squad leader in chibi stick-figure proportions (round head half the body height, warm medium-brown skin, two small soft vermilion-red blush marks on cheeks, thick uniform dark-brown outlines, rattan helmet with green camouflage leaves, faded olive-khaki uniform, black sandals — generic chibi face, no real portrait likeness, no comical expression) stands upright looking out over a wide misty valley basin far below with a small airstrip; beside the ridge edge on the right stands a camouflaged 1950s 37mm single-barrel anti-aircraft gun; upper-right third open pale dawn sky for clean negative space; bottom-right corner plain grassy ridge ground only. No blood, no text, no letters, no numbers, no watermark, no logo.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Tô Vĩnh Diện hy sinh khi bộ đội đang kéo pháo ra, không phải kéo vào.
Vì sao phải rút pháo và chuyện gì xảy ra trên dốc Chuối đêm 28 Tết?

Tại Điện Biên Phủ đầu năm 1954, gần một trăm chiến sĩ bám dây kéo tay từng khẩu pháo nặng hơn hai tấn qua gần mười lăm cây số đường núi. Sau gần mười ngày đêm đưa được pháo vào áp sát lòng chảo, ngày 26/1/1954 Đại tướng Võ Nguyên Giáp quyết định hoãn nổ súng và ra lệnh kéo pháo ra theo phương châm "Đánh chắc, tiến chắc".

Đêm 28 Tết Quý Tỵ (1/2/1954) tại dốc Chuối, dưới bom đạn không ngừng, dây tời bị đứt khiến khẩu pháo lao về phía vực. Khẩu đội trưởng Tô Vĩnh Diện ghì chặt càng pháo, dồn hết sức lái pháo lao vào vách núi để pháo dừng lại, chỉ kịp hỏi đồng đội: "Pháo có việc gì không?" rồi hy sinh ở tuổi 30. Ngày 13/3/1954, pháo ta khai hỏa từ trong lòng núi khiến pháo Pháp không dập tắt nổi; khẩu pháo cao xạ 37mm số hiệu 510681 của khẩu đội anh năm ấy nay là Bảo vật Quốc gia.

📚 Nguồn tham khảo
- [F4, F5, F9, F10, B11] Báo Nông nghiệp Môi trường (24/4/2014 — đối chiếu diễn biến kéo pháo ra, đêm 1/2/1954 tại dốc Chuối và lời cuối theo hồi ức đồng đội) & Báo Tiền Phong (29/3/2013 — tư liệu khẩu pháo cao xạ 37mm số hiệu 510681 thuộc khẩu đội 3, Đại đội 827)
- [F1, F2, F3, F6, F7, F8, F11, F15] Tư liệu Chiến dịch Điện Biên Phủ 1954 và Anh hùng Tô Vĩnh Diện qua Báo Quân đội nhân dân (qdnd.vn), Cục Di sản Văn hóa (dsvh.gov.vn), Cổng TTĐT Điện Biên (dienbien.gov.vn) & Cổng TTĐT Thanh Hóa (thanhhoa.gov.vn)
- [F12, F13] Nhận định của Bộ chỉ huy và pháo binh Pháp trước trận đánh — đối chiếu qua Bảo tàng Lịch sử Quốc gia (baotanglichsu.vn) và Cairn.info (cairn.info)

🎵 Nhạc & hình ảnh
- Hình ảnh nhân vật chibi 2D tách lớp & bối cảnh 3D: tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu.
- Giọng đọc AI (TTS Tony Hoang — ElevenLabs); nhạc nền và hiệu ứng âm thanh theo thư viện sản xuất của kênh.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#ToVinhDien #DienBienPhu #LichSuVietNam #KeoPhao #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Tô Vĩnh Diện, to vinh dien, Tô Vĩnh Diện kéo pháo ra, Tô Vĩnh Diện lấy thân mình chèn pháo, to vinh dien lay than minh chen phao, kéo pháo Điện Biên Phủ, keo phao dien bien phu, kéo pháo vào kéo pháo ra, dốc Chuối Điện Biên Phủ, doc chuoi dien bien phu, pháo cao xạ 37mm 510681, vì sao kéo pháo ra Điện Biên Phủ, chiến dịch Điện Biên Phủ 1954, đánh chắc tiến chắc, lịch sử Việt Nam, lich su viet nam, tóm tắt lịch sử, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Bạn có từng bất ngờ khi biết Anh hùng Tô Vĩnh Diện hy sinh trên đường **kéo pháo ra** chứ không phải kéo vào, sau quyết định chuyển sang "Đánh chắc, tiến chắc" ngày 26/1/1954 không?

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI giả người thật (TTS ElevenLabs — Tony Hoang, `voice: tts` trong `00_input_brief.md`) và toàn bộ hình ảnh nhân vật chibi 2D + bối cảnh 3D tự tạo bằng AI (`ChatGPT image qua Codex` trong `03_storyboard.json`). Bắt buộc bật khai báo nội dung tổng hợp khi upload theo `STUDIO_RULES.md` mục 7 và `projects/meo_ham_hoc/rules.md` mục 4.
- [ ] "Dành cho trẻ em": **Không** (chủ đề lịch sử chiến dịch – tư liệu, khán giả mục tiêu của kênh là học sinh THCS–THPT và người trẻ; **chủ kênh xác nhận** khi upload).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; **chủ kênh xác nhận** nếu thay đổi).
- [x] Danh mục & ngôn ngữ: Danh mục **Giáo dục**, ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video (cùng trọng tâm với lời hứa kéo pháo ra và hook 0–3 s; giữ đúng dữ kiện B11: không nói khẩu 510681 là "chính khẩu pháo anh cứu", không dùng câu "Thà hy sinh, quyết bảo vệ pháo!", tả ghì càng lái pháo vào vách núi, không cảnh thân thể dưới bánh, không nhắc chi tiết chỉ huy pháo binh Pháp tự sát).
- [x] Đã ghi nguồn mọi số liệu thực sự dùng trong kịch bản (`[F1]`–`[F10]`, `[F11]`, `[F12]`, `[F13]`, `[F15]`, cùng đối chiếu `B11`) và giấy phép các asset AI trong `03_storyboard.json`.
