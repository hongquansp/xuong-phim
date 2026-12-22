---
ep_id: ep10_vi_sao_ly_thuong_kiet_lai
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-05
gate_notes: "Chủ kênh chọn tiêu đề 1 + ảnh bìa 1 và chốt gói đăng trên ứng dụng Xưởng Phim (chế độ đơn giản)."
produced_by: Antigravity (skill 06)
model: Gemini 4 Hydrogen (High)
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-05
---

# Gói xuất bản YouTube — ep10_vi_sao_ly_thuong_kiet_lai

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> **Kiểm tra đầu vào (Bước 0 skill 06):** `02_script_voice.md` có `gate_status: approved` (Chủ kênh, 2026-12-05); `03_storyboard.json` có `gate.status: approved` (Chủ kênh, 2026-12-05), `timing_source: measured` (`2019` khung = `67,3 s` ≈ `01:07`: `2001` khung giọng + `18` khung đứng hình cuối, `format: short` 9:16 1080×1920); `CHAPTERS`: không áp dụng (Shorts).
> **Giả định từ khóa chính:** `main_keyword` trong `00_input_brief.md` đang để trống (`""`), gói SEO dùng từ khóa chính `Lý Thường Kiệt` theo đề xuất ở mục B7 của `01_research_or_dna.md`.

## 1. Định vị
- **Từ khóa chính:** `Lý Thường Kiệt`
- **Từ khóa phụ:** `Lý Thường Kiệt top 10 thế giới`, `tài cầm quân Lý Thường Kiệt`, `tiên phát chế nhân`, `trận Như Nguyệt`, `Lý Thường Kiệt đánh Chiêm Thành`, `lịch sử Việt Nam`
- **Ý định tìm kiếm của người xem:** Tìm hiểu thực hư lời đồn *"Lý Thường Kiệt nằm trong top 10 vị tướng xuất sắc nhất thế giới"*, xem bảng xếp hạng đó có văn bản gốc xác nhận không, và tài cầm quân thực sự của ông từ năm 50 tuổi đến ngoài 80 tuổi thể hiện qua những chiến dịch nào.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): Kiểm chứng bảng tin đồn "top 10 tướng thế giới" không có tên Lý Thường Kiệt, rồi chứng minh tài cầm quân của ông qua ba cuộc chiến từ tuổi 50 tới ngoài 80 và chính sử của cả hai phía.
- **Cảm xúc kích hoạt chính:** Bất ngờ và tò mò ngay 3 giây đầu ("bảng top 10 không có tên ông?") → hào hứng theo ba cuộc chiến từ tuổi 50 → nể phục bản lĩnh ngoài 80 tuổi và sự ghi nhận từ sử sách đối phương.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Lý Thường Kiệt có trong top 10 thế giới? Sử chép gì
```
- Số ký tự: 51 · Từ khóa ở nửa đầu: có (`Lý Thường Kiệt` ở ký tự 1–14) · Rủi ro: Thấp — đặt thẳng câu hỏi từ ý định tìm kiếm phổ biến và thống nhất một lời hứa với 3 giây đầu của video (`TOP 10 TƯỚNG THẾ GIỚI?` → `Bảng ấy không có Lý Thường Kiệt`). Video trả lời trực tiếp: bảng tin đồn không có văn bản gốc xác nhận và không có tên ông, nhưng tài cầm quân của ông được chứng minh qua ba cuộc chiến và sử sách hai phía. Không khẳng định ông nằm trong top 10 thế giới.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Lý Thường Kiệt: 1 phút giải tin đồn & 3 cuộc chiến lớn
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có (`Lý Thường Kiệt` ở ký tự 1–14) · Rủi ro: Thấp — nêu rõ thời lượng ~1 phút (67,3 s thực tế) cùng hai giá trị cụ thể người xem nhận được là giải ảo tin đồn và theo dõi ba cuộc chiến lớn (tuổi 50 đánh Chiêm, tuổi 56–58 phá Tống – giữ sông Như Nguyệt, ngoài 80 tuổi giành lại ba châu). Ít kịch tính hơn phương án 1 và 3 trên luồng lướt Shorts.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Lý Thường Kiệt: Bảng tin đồn vắng tên, sử địch vẫn chép
```
- Số ký tự: 55 · Từ khóa ở nửa đầu: có (`Lý Thường Kiệt` ở ký tự 1–14) · Rủi ro: Thấp — giữ đúng mức kiểm chứng B11 (nói rõ **"bảng tin đồn"** vắng tên ông, không khẳng định tuyệt đối không có bất kỳ danh sách tự phát nào), đồng thời tạo tương phản mạnh với vế kết *"sử sách của cả kẻ thù vẫn phải chép về ông"* (B09, B14). Lưu ý nhỏ: hé lộ sớm kết luận về bảng tin đồn ngay trên tiêu đề.

**Đề xuất:** **Phương án 1** đi cặp với **Thumbnail 1** (`KHÔNG CÓ TÊN ÔNG!`), vì hai vế ghép lại tạo đúng trọn vẹn hook mở đầu của video mà **không lặp chữ** của nhau: tiêu đề đặt câu hỏi người xem hay tìm (`Lý Thường Kiệt có trong top 10 thế giới? Sử chép gì`), còn thumbnail tung ngay cú lật gây tò mò (`KHÔNG CÓ TÊN ÔNG!`) khiến người xem bấm vào để xem lời giải từ sử sách. · **Kế hoạch thử A/B:** Nếu kênh có tính năng *Thử nghiệm & so sánh*, đem thử **Phương án 1 + Thumbnail 1** (đòn bẩy tò mò câu hỏi + cú lật) với **Phương án 3 + Thumbnail 3** (đòn bẩy tương phản giữa bảng tin đồn và bằng chứng từ sử đối phương) sau 48 giờ để đo tỷ lệ bấm xem và tỷ lệ ở lại xem.

## 3. Ba ý tưởng thumbnail

> **Gợi ý thực tế cho YouTube Shorts (9:16):** Khung 0 của video (`S001`, ảnh `assets/broll/K01.png`) đang hiển thị sẵn dòng hook `TOP 10 TƯỚNG / THẾ GIỚI?` + kicker `Lý Thường Kiệt`. Để **tránh lặp chữ `top 10`** với Tiêu đề 1 khi xuất gói ảnh bìa riêng (dựng bằng Remotion `Thumbnail.tsx` hoặc phần mềm thiết kế), nên dùng ảnh `K01.png` / phác thảo **Thumbnail 1** với chữ **`KHÔNG CÓ TÊN ÔNG!`**; hoặc nếu chủ kênh chọn trực tiếp khung 0 trên điện thoại thì giữ nguyên bộ khung 0 đã duyệt ở G4. Dưới đây là 3 bố cục 16:9 chuẩn `1280×720` (chữ tiếng Việt thêm bằng phần mềm thiết kế, không để AI vẽ chữ).

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
KHÔNG CÓ TÊN ÔNG!
```
- **Chủ thể & cảm xúc:** Lý Thường Kiệt ở tuổi 50 (mũ trụ chóp nhọn **lục sẫm** có tua **đỏ son**, giáp vảy lục sẫm viền **vàng hòe**, áo choàng **nâu đất**, mặt nhẵn không râu) đứng khoanh tay, nhướng một bên lông mày điềm tĩnh (biểu cảm E2) ở 1/3 trái (~45% khung), đứng tách hẳn ra ngoài hai hàng gồm 10 khung chân dung gỗ tối chỉ chứa bóng đen tướng lĩnh chung chung không rõ mặt ở nửa phải-dưới (dựa theo cảnh `S001` / `assets/broll/K01.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Lý Thường Kiệt chiếm 1/3 trái; hàng 10 khung bóng đen nằm gọn ở vùng trung tâm – phải giữa (chiều cao 35–65%); chữ 2 dòng `KHÔNG CÓ / TÊN ÔNG!` đặt lớn ở 1/3 trên bên phải trên mảng tường giấy điệp thoáng; góc dưới phải chỉ là ván sàn gỗ nâu trơn, sạch sẽ để tránh nhãn thời lượng che.
- **Màu & tương phản:** 3 mảng màu chính tương phản rõ trên nền giấy điệp ngà (`#EFE4CC`): giáp **lục sẫm** (`#2D5A3C`) viền **vàng hòe** (`#E0A82E`), các khung bóng tối **nâu đất đậm** (`#2B1D14` / `#8A5A3B`), điểm nhấn tua mũ và chữ **đỏ son** (`#B83A2E`) viền trắng ngà / bóng đen than dày đọc rõ ở cỡ 168×94 px.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | [Tường giấy điệp      KHÔNG CÓ           |
  |  thoáng]              TÊN ÔNG!           |
  | [Lý Thường Kiệt                          |
  |  khoanh tay nhướng    [10 khung bóng đen |
  |  mày — 45% trái]       tướng chung chung]|
  |                       [Sàn gỗ — an toàn] |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Medium-wide layered stage shot inside a dim evening hall with a long warm shell-white rice-paper wall and simple dark-brown wood floor planks, horizontal 16:9 composition: on the left third (occupying 45% of the frame), Ly Thuong Kiet — a dignified calm Dai Viet general in his fifties with a clean-shaven face (no beard, no moustache), wearing a pointed dark leaf-green helmet with a short vermilion plume, dark leaf-green lamellar armor with pagoda-tree-yellow trim, an earth-brown cape and a sheathed sword at his waist — stands outside the lineup with arms crossed and one calligraphy-brush eyebrow raised calmly; across the right-middle wall (between 40% and 75% of the frame height) hang ten identical small rectangular dark-wood portrait plaques in two neat horizontal rows of five, each plaque holding only a flat featureless dark-brown silhouette of a generic helmeted general's head and shoulders (no faces, no features, nobody identifiable) glowing softly with flat pagoda-tree-yellow halos; upper-right third is open plain calm rice-paper wall for clean negative space; bottom-right corner is plain uncluttered dark wood floor planks only. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, layered stage-like composition, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No text, no letters, no numbers, no watermark, no logo, no inner border, no real person likeness, no recognizable faces inside the plaques, no statue likeness.`

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
NGOÀI 80 VẪN RA TRẬN
```
- **Chủ thể & cảm xúc:** Lý Thường Kiệt ở tuổi ngoài 80 (mũ trụ chóp nhọn **lục sẫm** tua đỏ son, giáp vảy lục sẫm viền **vàng hòe**, áo choàng **nâu đất**, mặt nhẵn không râu nhưng có vài nét nếp nhăn mực mảnh và **lông mày bạc trắng**, lưng thẳng tắp, ánh mắt kiên nghị) ngồi vững vàng trên lưng chiến mã nâu đất trước cổng ải đá gỗ vùng núi, phía sau là hàng giáo và cờ trơn trắng viền lục (dựa theo cảnh `S032` / `assets/broll/K18.png`).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Lý Thường Kiệt và ngựa chiến đặt ở 1/3 phải – giữa (~50% khung); chữ 2 dòng `NGOÀI 80 / VẪN RA TRẬN` cỡ lớn đặt gọn ở 1/3 trên bên trái trên nền trời giấy điệp thoáng có mây xoắn nhẹ; góc dưới phải là đường đất nâu phẳng, không đặt chi tiết quan trọng.
- **Màu & tương phản:** 3 mảng màu chính trên nền giấy điệp sáng (`#EFE4CC`): bộ giáp **lục sẫm** (`#2D5A3C`) viền **vàng hòe** (`#E0A82E`), chiến mã & cổng ải **nâu đất** (`#8A5A3B`), nền núi **xanh lục** dịu; chữ **đỏ son** (`#B83A2E`) và **vàng hòe** viền **đen than** (`#2B1D14`) dày tương phản mạnh ở kích thước nhỏ.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | NGOÀI 80           [Trời giấy điệp &     |
  | VẪN RA TRẬN         mây xoắn nhẹ]        |
  |                    [Lý Thường Kiệt >80   |
  | [Cổng ải đá gỗ &    lông mày bạc, cưỡi   |
  |  núi xanh lục]      ngựa nâu — 50% phải] |
  |                    [Đường đất — an toàn] |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Heroic layered stage shot before a mountain pass stone-and-timber gate, horizontal 16:9 composition: on the right-center (occupying 50% of the frame), Ly Thuong Kiet — now over eighty years old, wearing a pointed dark leaf-green helmet with a short vermilion plume, dark leaf-green lamellar armor with pagoda-tree-yellow trim, an earth-brown cape and a sword at his waist, with a clean-shaven face (no beard, no moustache) marked by a few simple dark ink wrinkle lines and white calligraphy-brush eyebrows, his back perfectly straight and gaze steady — sits upright atop a sturdy earth-brown war horse leading a small row of Dai Viet soldiers in ivory-white headbands carrying spears and plain ivory-white banners with dark-green borders (zero writing); leaf-green mountain ridges sit in the background, upper-left third is open warm shell-white sky with tiny spiral clouds for clean negative space; bottom-right corner is plain flat earth-brown trail surface only. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, clouds as small spiral scrolls, layered stage-like composition, full-bleed edge to edge, no gradients. Characters: chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs. No text, no letters, no numbers, no watermark, no logo, no inner border, no real person likeness, no statue likeness.`

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
BẰNG CHỨNG TỪ ĐỐI THỦ
```
- **Chủ thể & cảm xúc:** Cận cảnh một bộ sử cổ đóng chỉ của nhà Tống bìa **xám thép** mở phẳng trên bàn gỗ nâu tối dưới ánh đèn dầu đất nung phát quầng sáng **vàng hòe** ấm giữa căn phòng đêm **xanh chàm** trầm lắng, bên mép trang giấy trắng ngà có một bàn tay áo tím than đặt ngón tay dừng lại trên trang sách — trang sách chỉ có vài vệt mực xám trừu tượng, tuyệt đối không có chữ đọc được (dựa theo cảnh `S025` / `assets/broll/K14.png`, giữ một chủ thể trung tâm rõ ràng).
- **Bố cục** (vị trí chữ, chủ thể; tránh góc dưới phải — nơi hiện thời lượng): Cuốn sử mở và ngọn đèn dầu chiếm ~50% khung bên phải – trung tâm; chữ 2 dòng `BẰNG CHỨNG / TỪ ĐỐI THỦ` đặt ở 1/3 trên bên trái trên vùng nền đêm xanh chàm tối thoáng; góc dưới phải là mặt bàn gỗ nâu tối trơn, sạch sẽ.
- **Màu & tương phản:** Nền đêm **xanh chàm** (`#2F4A78`) và bàn **nâu đất đậm** làm bật trang sử **trắng ngà** (`#EFE4CC`), quầng đèn **vàng hòe** (`#E0A82E`) và gáy sách **xám thép** (`#6B6F7A`); chữ **vàng hòe** và trắng ngà viền **đen than** dày nổi bật ở cỡ thu nhỏ.
- **Phác thảo:**
  ```
  +------------------------------------------+
  | BẰNG CHỨNG         [Đèn dầu vàng hòe     |
  | TỪ ĐỐI THỦ          nền đêm xanh chàm]   |
  |                    [Bộ sử bìa xám thép   |
  | [Chồng sách cổ      mở phẳng + ngón tay  |
  |  nền tối bên trái]  chỉ trang — 50%]     |
  |                    [Mặt bàn — an toàn]   |
  +------------------------------------------+
  ```
- **Prompt nền/chủ thể (Nano Banana 2 — không có chữ):**
  `Tight high-angle still-life close-up on a dark earth-brown wooden desk inside a quiet deep-indigo night room, horizontal 16:9 composition: centered on the right half (occupying 50% of the frame), an ancient hand-stitched Song chronicle book bound in steel-grey cloth lies open flat, illuminated by a small clay oil lamp glowing warm flat pagoda-tree yellow behind it; the open warm shell-white pages carry only faint abstract grey ink brush smudges with zero legible characters, while a cartoon historian's simple chubby four-finger hand in a dark-purple sleeve rests one fingertip cleanly on the blank page edge; upper-left third is calm uncluttered deep-indigo shadow space for clean negative space; bottom-right corner is plain dark wooden desk surface only. Style: flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, layered stage-like composition, full-bleed edge to edge, no gradients. No people faces, no heads, no text, no letters, no numbers, no calligraphy, no watermark, no logo, no inner border.`

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Lý Thường Kiệt có nằm trong top 10 tướng thế giới không?
Kiểm chứng tin đồn và nhìn tài cầm quân của ông qua sử sách hai phía.

Trên mạng thường lan truyền danh sách "top 10 tướng thế giới" gắn với mốc năm 1984. Thực tế, danh sách người ta hay kể chỉ nhắc hai người Việt là Trần Hưng Đạo và Võ Nguyên Giáp — không có Lý Thường Kiệt, và tin đồn ấy cũng không có văn bản gốc nào xác nhận.

Vậy tài cầm quân của Lý Thường Kiệt (1019–1105) thể hiện ở đâu? Năm mươi tuổi, ông làm tiên phong đánh Chiêm Thành, bắt được vua Chiêm và mở thêm ba châu. Năm mươi sáu tuổi, khi nhà Tống gom quân sát biên giới, ông chủ động đánh sang trước phá kho lương trên đất Tống (Khâm Châu, Liêm Châu, Ung Châu). Một năm sau, mười vạn quân chiến đấu nhà Tống kéo sang liền bị chặn đứng trên sông Như Nguyệt (sông Cầu); chính Tống sử tự chép binh lính và dân phu sang đánh chết quá nửa, rồi đang thắng thế ông lại mở lời giảng hòa để chiến tranh sớm kết thúc. Đến khi đã ngoài tám mươi tuổi, ông vẫn cầm quân giành lại đủ ba châu trước khi qua đời.

📚 Nguồn tham khảo
- [F1] Kiểm chứng tin đồn "Top 10 vị tướng thế giới 1984": đối chiếu qua Encyclopædia Britannica (britannica.com), Wikipedia tiếng Việt (vi.wikipedia.org) và báo chí trong nước (tra cứu 2026-12-05, chưa mở link gốc)
- [F2, F4, F5, F6, F7, F9] Đại Việt sử ký toàn thư (Bản kỷ, Quyển III), Việt sử lược (Quyển trung, vi.wikisource.org), Tống sử & Tục tư trị thông giám trường biên — đối chiếu qua Wikipedia tiếng Việt ("Lý Thường Kiệt", "Trận Như Nguyệt", vi.wikipedia.org) trong hồ sơ đã nghiệm thu của kênh
- [F3, F10, F11] Đại Việt sử ký toàn thư, Việt sử lược & Mộng khê bút đàm (Thẩm Quát) — dẫn qua vi.wikipedia.org, vi.wikisource.org, baotanglichsu.vn (trình bày ở mức an toàn theo đối chiếu sử liệu của kênh)

🎵 Nhạc & hình ảnh
- Minh họa 2D phong cách tranh Đông Hồ: tự tạo bằng AI (Gemini / Nano Banana 2 và ChatGPT image qua Codex) — kênh sở hữu.
- Giọng đọc (TTS Tony Hoang) và nhạc nền: tạo bằng AI (ElevenLabs); hiệu ứng âm thanh theo thư viện sản xuất của kênh.

Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo trong chuỗi lịch sử Việt Nam!

#LyThuongKiet #LichSuVietNam #TranNhuNguyet #GiaiAoLichSu #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Lý Thường Kiệt, ly thuong kiet, Lý Thường Kiệt top 10 thế giới, ly thuong kiet top 10 the gioi, top 10 vị tướng xuất sắc nhất thế giới, top 10 vi tuong gioi nhat the gioi, tài cầm quân Lý Thường Kiệt, tiên phát chế nhân, tien phat che nhan, trận Như Nguyệt, tran nhu nguyet, Lý Thường Kiệt đánh Chiêm Thành, kháng chiến chống Tống 1075 1077, Lý Thường Kiệt có trong top 10 không, lịch sử Việt Nam, lich su viet nam, tóm tắt lịch sử, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Trong ba cuộc chiến từ năm 50 tuổi đến ngoài 80 tuổi của Lý Thường Kiệt — vượt biển đánh Chiêm mở thêm ba châu, đánh sang đất Tống trước rồi chặn sông Như Nguyệt, hay ngoài 80 tuổi vẫn ra trận giữ bờ cõi — quyết định nào khiến bạn nể phục nhất?

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: Video sử dụng giọng đọc AI giả người thật (TTS ElevenLabs — Tony Hoang, `voice: tts` trong `00_input_brief.md`), minh họa 2D phong cách tranh Đông Hồ tự tạo bằng AI (Gemini / Nano Banana 2 và ChatGPT image qua Codex) và nhạc nền tạo bằng AI (ElevenLabs). Bắt buộc bật khai báo nội dung tổng hợp khi upload theo `STUDIO_RULES.md` mục 7 và `projects/meo_ham_hoc/rules.md` mục 4.
- [ ] "Dành cho trẻ em": **Không** (chủ đề lịch sử – đối chiếu sử liệu, khán giả mục tiêu của kênh; **chủ kênh xác nhận** khi upload).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (không có tài trợ theo brief; **chủ kênh xác nhận** nếu thay đổi).
- [x] Danh mục & ngôn ngữ: Danh mục **Giáo dục**, ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video (không khẳng định Lý Thường Kiệt nằm trong "top 10 thế giới", trình bày đúng hướng giải ảo tin đồn và mức kiểm chứng B11 trong `01_research_or_dna.md` cùng `02_script_voice.md` — không nhắc quân số 30 vạn, 5 vạn hay câu diễn ý "ngồi yên đợi giặc…").
- [x] Đã ghi nguồn mọi số liệu (`[F1]`–`[F7]`, `[F9]`–`[F11]`) khớp kịch bản và ghi thông tin giấy phép mọi asset trong `03_storyboard.json` (`source_license: null`, tự tạo bằng AI).
