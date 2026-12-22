---
ep_id: ep42_meo_nho_cung_dien
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-18
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-18): \"ok\" — trả lời câu hỏi \"Anh/chị có duyệt G5 gói đăng ep42 (file 04_youtube_seo.md) không, và chọn tiêu đề số mấy, ảnh bìa số mấy? Tôi đề xuất tiêu đề 1 và ảnh bìa 1.\" → ghi theo đề xuất: tiêu đề 1, ảnh bìa 1."
produced_by: Claude (skill 06, vai trò seo → claude_code; không dùng Gemini theo yêu cầu 2026-12-11)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-18
---

# Gói xuất bản YouTube — ep42_meo_nho_cung_dien

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> File tải lên: `renders/ep42_meo_nho_cung_dien_v3_master.mp4` (1080×1920, 31,9 s, −14,1 LUFS). Shorts: không có chapters.

## 1. Định vị
- **Từ khóa chính:** mẹo nhớ nhanh nhớ lâu (brief `main_keyword`)
- **Từ khóa phụ:** cung điện trí nhớ · cách học thuộc nhanh · mẹo ghi nhớ · cách nhớ lâu · phương pháp ghi nhớ (hồ sơ G1, B7)
- **Ý định tìm kiếm của người xem:** muốn nhớ nhanh một danh sách, học thuộc bài nhanh; tò mò "cung điện trí nhớ là gì".
- **Lời hứa một câu** (tiêu đề + ảnh bìa cùng hứa điều này, không lặp chữ của nhau): cậu bé có nhắc đúng thứ tự 10 món chỉ nghe một lần để giành chiếc xe đạp không — và mẹo nào giúp cậu thắng.
- **Shorts — khớp phần mở:** khung 0 là bố giơ tờ giấy, cậu bé ngồi sofa, chiếc xe đạp đỏ thắt nơ; câu mở "Bố hứa thưởng xe đạp nếu cậu bé nhắc đúng thứ tự mười món nghe một lần." Tiêu đề 1 hỏi đúng thử thách đó.
- **Cảm xúc kích hoạt chính:** tò mò (cậu có thắng không), muốn hơn người (tự thử nhớ 10 món).
- **Trung thực:** câu chuyện là **minh họa** (chữ nhỏ "Chuyện minh họa" trên hình suốt phần truyện); mô tả nói rõ và đưa số liệu nghiên cứu thật [F4][F5].

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Mẹo nhớ nhanh: nhớ 10 món nghe 1 lần để được xe đạp?
```
- Số ký tự: 52 · Từ khóa ở nửa đầu: có ("mẹo nhớ nhanh") · Rủi ro: thấp — đúng thử thách ở câu mở và khung 0; video trả lời ở giây 26 (thắng, 10/10) và giây 28 (tên mẹo). Chuyện hư cấu, đã ghi "Chuyện minh họa" trên hình và trong mô tả.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Mẹo nhớ nhanh nhớ lâu: nhớ đúng thứ tự cả danh sách
```
- Số ký tự: 51 · Từ khóa ở nửa đầu: có (đủ cụm từ khóa chính) · Rủi ro: vừa — "nhớ lâu" video không chứng minh (chỉ có trong mô tả: nghiên cứu thấy 4 tháng sau vẫn giữ được [F5]); lời hứa lệch khỏi câu mở (xe đạp) nên kém khớp luật Short mục 1.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Mẹo nhớ nhanh: đặt quả trứng lên tay nắm cửa
```
- Số ký tự: 44 · Từ khóa ở nửa đầu: có · Rủi ro: vừa — kỳ quặc gây tò mò, đúng hình trong video (giây 15) [F2], nhưng chi tiết trứng chỉ xuất hiện ở giữa video, không phải câu mở.

**Đề xuất:** phương án **1** đi cặp ảnh bìa **1** — khớp câu mở và khung 0 (luật Short mục 1.1), ảnh bìa gợi kết quả "từ 4/10 lên 10/10" mà không lặp chữ tiêu đề. · **Kế hoạch thử A/B** (nếu kênh có *Thử nghiệm & so sánh*): tiêu đề 1 + ảnh bìa 1 so với tiêu đề 3 + ảnh bìa 3 (thử thách có thưởng hay hình kỳ quặc kéo người bấm hơn).

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng, căn giữa phần trên. Nền là khung sạch của chính video (không phụ đề, không vẽ thêm, không tốn lượt): `assets/thumbnails/bg_choang.png`, `bg_so_do.png`, `bg_trung.png`. Dựng: `node scripts/render.mjs ep42_meo_nho_cung_dien --thumbs --only N --bg <nền>` → `renders/thumbs/thumb_N.jpg`.

### Thumbnail 1 (đi cặp với tiêu đề 1 — đề xuất chính)
```yt-thumb-text
TỪ 4/10
LÊN 10/10
```
- **Chủ thể & cảm xúc:** cậu bé mắt quay vòng chóng mặt, 10 món đồ xoay quanh đầu. Người xem: "mình nhớ nổi không?", và chữ hứa có cách lên 10/10.
- **Bố cục:** chữ 2 dòng căn giữa phần trên; cậu bé và các món đồ ở nửa dưới.
- **Màu & tương phản:** phòng khách vàng ấm nhòe; áo cam, đồ vật nhiều màu; chữ trắng/vàng viền đậm.
- **Phác thảo:**
  ```
  +--------------+
  |   TỪ 4/10    |
  |  LÊN 10/10   |
  |  🥚 🍌 🍞 ✂  |
  |    (@_@)     |
  |   cậu bé     |
  +--------------+
  ```
- **Nền:** `assets/thumbnails/bg_choang.png` (khung 240 của video, không cần prompt vẽ).

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
ĐI MỘT VÒNG
LÀ NHỚ
```
- **Chủ thể & cảm xúc:** sơ đồ căn nhà nhìn từ trên cao, 10 món nằm ở 10 chỗ, nét vàng nối theo số 1→10. "À, ra là thế."
- **Bố cục:** chữ phần trên; sơ đồ ở giữa.
- **Nền:** `assets/thumbnails/bg_so_do.png` (khung 711 — đủ 10 món mới trên đường đi) [F1]. Dựng với `--size 104` (cỡ tự tính làm chữ rớt 3 dòng).

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
VÌ SAO LẠI
LÀ TRỨNG?
```
- **Chủ thể & cảm xúc:** quả trứng mặt ngạc nhiên vỡ trên tay nắm cửa, lòng đỏ chảy — lạ, buồn cười, muốn biết vì sao.
- **Bố cục:** chữ phần trên; tay nắm cửa và quả trứng ở giữa – dưới.
- **Nền:** `assets/thumbnails/bg_trung.png` — ảnh P04 của video thu nhỏ, đặt thấp xuống trên nền chính nó làm nhòe, để quả trứng nằm dưới chữ (khung video có trứng ở đúng chỗ chữ) [F2]. Dựng với `--size 112`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Mẹo nhớ nhanh nhớ lâu: cung điện trí nhớ. Tưởng tượng đặt từng món dọc một đường quen trong nhà, rồi đi lại đường ấy trong đầu.

Chuyện cậu bé và chiếc xe đạp là chuyện minh họa, còn mẹo thì có thật. Hình kỳ quặc dễ nổi bật trong trí nhớ, như quả trứng vỡ trên tay nắm cửa, chai nước mắm ngồi xem ti vi.

Trong một nghiên cứu, người chưa tập nhớ trung bình khoảng 40 trên 72 từ, vận động viên trí nhớ khoảng 71. Người thường tập phương pháp này 6 tuần (khoảng 30 phút mỗi ngày) thì nhớ gần bằng vận động viên, và 4 tháng sau vẫn giữ được.

📚 Nguồn tham khảo
- Dresler và cộng sự, "Mnemonic training reshapes brain networks to support superior memory", Neuron (2017) — https://pmc.ncbi.nlm.nih.gov/articles/PMC5439266
- Stanford Medicine (8/3/2017) — https://med.stanford.edu/news/all-news/2017/03/memorization-tool-bulks-up-brains-internal-connections.html
- Wikipedia, "Method of loci" — https://en.wikipedia.org/wiki/Method_of_loci

🎵 Nhạc & hình ảnh
- Hình vẽ bằng AI (ChatGPT). Giọng đọc AI (ElevenLabs). Nhạc nền và tiếng động tạo bằng ElevenLabs.

Thử tối nay: đặt 10 món đồ quanh nhà mình trong đầu, sáng mai xem còn nhớ mấy món nhé.

#meonhonhanh #cungdientrinho #meohoctap #meohay
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
mẹo nhớ nhanh nhớ lâu, meo nho nhanh nho lau, mẹo nhớ nhanh, meo nho nhanh, cung điện trí nhớ, cung dien tri nho, cách học thuộc nhanh, cach hoc thuoc nhanh, mẹo ghi nhớ, cách nhớ lâu, phương pháp ghi nhớ, phương pháp vị trí, cách nhớ nhanh một danh sách, cách học thuộc bài nhanh, cung điện trí nhớ là gì, mẹo học tập, mẹo hay
```

## 6. Bình luận ghim (tùy chọn)

Đi chợ 10 món: bạn tin cung điện trí nhớ hay cứ ghi ra giấy cho chắc? 👇

*(Câu hỏi hai cách đều có lý, dựa vào thử thách 10 món trong video — `rules.md` 7.5.)*

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — giọng đọc AI (ElevenLabs, brief `voice: tts`) và toàn bộ hình là ảnh AI (Codex/ChatGPT, `03_storyboard.json` → `asset.source_license`) — `STUDIO_RULES.md` mục 7. Nhân vật hoạt hình hư cấu, không giống người thật.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**; ngôn ngữ **Tiếng Việt**.
- [x] **Video liên quan** (trường "Related video" của Shorts): ep41 (mẹo phần trăm) hoặc ep40 (can chi năm sinh) khi đã đăng — cùng dạng mẹo.
- [x] Tiêu đề & thumbnail đúng nội dung video — cùng lời hứa với câu mở; chuyện được ghi rõ là minh họa trên hình và trong mô tả; số liệu nghiên cứu chỉ nêu trong mô tả, đúng hồ sơ G1.
- [x] Chế độ A: không dùng lời, hình, nhạc, câu kêu gọi của video mẫu (DNA `do_not_copy`; kiểm trùng lời = 0 đoạn ở G2).
- [x] Ghi nguồn mọi dữ kiện: [F1], [F2] (mẹo, trong video); [F4], [F5] (số liệu, trong mô tả).

## 8. Điều kiện đăng (`rules.md` mục 6.2)

1. Tải lên ở chế độ **Riêng tư**, chờ xử lý xong bản HD.
2. Không gắn ngày lễ; hợp mùa ôn thi học kỳ (tháng 12–1). Bật Công khai khi kênh **dưới khoảng 50 lượt/giờ trong ít nhất 3 giờ liền**.
3. Không đăng hai Short trong một ngày; không đăng cùng ngày với một Short khác trong hàng chờ: ep37 (27/12), ep33, ep34, ep30, ep40 (tháng 1/2027, trước ~25/1), ep41.
4. Bật xong thì để yên, không đổi qua lại. Ghim bình luận ở mục 6 ngay sau khi bật.
