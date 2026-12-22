---
ep_id: ep40_can_chi_nam_sinh
file: 04_youtube_seo
gate: G5
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"Duyệt G5, tiêu đề 1 ảnh bìa 1\" — trả lời câu hỏi \"Anh/chị có duyệt G5 gói đăng ep40, và chọn tiêu đề số mấy, ảnh bìa số mấy (tôi đề xuất tiêu đề 1 và ảnh bìa 1)?\""
produced_by: Claude (skill 06, vai trò seo → claude_code; không dùng Gemini theo yêu cầu 2026-12-11)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-17
---

# Gói xuất bản YouTube — ep40_can_chi_nam_sinh

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
> File tải lên: `renders/ep40_can_chi_nam_sinh_v2_master.mp4` (1080×1920, 35,2 s, −14,2 LUFS). Shorts: không có chapters.

## 1. Định vị
- **Từ khóa chính:** cách tính can chi năm sinh (brief `main_keyword`)
- **Từ khóa phụ:** năm sinh tuổi con gì · tính tuổi âm lịch · 12 con giáp · thiên can địa chi · sinh trước Tết tính tuổi nào (hồ sơ G1, B7)
- **Ý định tìm kiếm của người xem:** muốn tự biết tuổi can chi của mình, người nhà (nhất là dịp Tết), và không chắc người sinh tháng 1, đầu tháng 2 tính theo năm nào.
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): tự tính được can chi năm sinh — số cuối là can, con giáp đếm từ năm Tý, sinh trước Tết thì lùi một năm.
- **Shorts — khớp phần mở:** khung 0 là nhãn CAN CHI NĂM SINH + số 2004 với chữ số 4 → GIÁP; câu mở "Năm tận cùng số bốn là năm Giáp". Ba tiêu đề đều mở bằng "can chi năm sinh", đúng vấn đề video gợi từ giây đầu.
- **Cảm xúc kích hoạt chính:** tò mò về chính mình ("mình tuổi gì?"), ngạc nhiên (sinh 2008 mà tuổi Hợi).

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Can chi năm sinh: số cuối là can, còn con giáp?
```
- Số ký tự: 47 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — video trả lời đúng câu hỏi "còn con giáp?" ở giây 9–19; không hứa "biết ngay" cả can lẫn chi bằng số cuối (AI soát G2 đã sửa lỗi này ở câu mở).

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Cách tính can chi năm sinh, đúng cả khi sinh trước Tết
```
- Số ký tự: 54 · Từ khóa ở nửa đầu: có (khớp nguyên văn `main_keyword`) · Rủi ro: thấp — đúng điều cả 4 video đối thủ bỏ sót [F9]; ít gây tò mò hơn phương án 1, 3.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Can chi năm sinh: sinh năm 2008 vẫn có thể tuổi Hợi
```
- Số ký tự: 51 · Từ khóa ở nửa đầu: có · Rủi ro: vừa — đúng với người sinh từ 1/1 đến 6/2/2008 (trước Tết Mậu Tý 7/2/2008) [F9][F11]; chữ "có thể" giữ đúng phạm vi. Cú lật này nằm ở giây 20–25, không phải ở câu mở → lời hứa của tiêu đề đến muộn hơn phương án 1.

**Đề xuất:** phương án **1** đi cặp ảnh bìa **1** — khớp nhất với câu mở và khung 0 (luật Short mục 1.1), câu hỏi treo được trả lời ngay trong video. · **Kế hoạch thử A/B** (nếu kênh có *Thử nghiệm & so sánh*): tiêu đề 1 + ảnh bìa 1 so với tiêu đề 3 + ảnh bìa 2 — đo xem cú lật "sinh 2008 mà tuổi Hợi" có kéo người bấm hơn câu hỏi trực tiếp không.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng, căn giữa phần trên. Nền ghép từ chính hình của video (khung sạch, không phụ đề; không vẽ thêm, không tốn lượt): `assets/thumbnails/bg_vong.png`, `bg_lich.png`, `bg_bang.png`. Dựng: `node scripts/render.mjs ep40_can_chi_nam_sinh --thumbs --only N --bg <nền>` → `renders/thumbs/thumb_N.jpg`.

### Thumbnail 1 (đi cặp với tiêu đề 1 — đề xuất chính)
```yt-thumb-text
BẠN TUỔI
CON GÌ?
```
- **Chủ thể & cảm xúc:** vòng 12 con giáp vẽ ngộ nghĩnh (con chuột Tý sáng, Mão là con mèo). Người xem muốn tìm con của mình.
- **Bố cục:** chữ 2 dòng căn giữa phần trên; vòng con giáp ở nửa dưới.
- **Màu & tương phản:** nền vở giấy sáng, dải trên tối cho chữ trắng; 12 con vật nhiều màu.
- **Phác thảo:**
  ```
  +--------------+
  |   BẠN TUỔI   |
  |   CON GÌ?    |
  |              |
  |  o  (Tý)  o  |
  | o          o |
  |  o   o   o   |
  +--------------+
  ```
- **Nền:** `assets/thumbnails/bg_vong.png` (khung 335 của video, không cần prompt vẽ).

### Thumbnail 2 (đi cặp với tiêu đề 3)
```yt-thumb-text
SINH 2008
MÀ TUỔI HỢI?
```
- **Chủ thể & cảm xúc:** tờ lịch tháng 2/2008 (dương lịch), ngày 1 khoanh đỏ, con dấu đỏ ĐINH HỢI. Ngạc nhiên.
- **Bố cục:** chữ 2 dòng phần trên; tờ lịch và con dấu ở nửa dưới.
- **Nền:** `assets/thumbnails/bg_lich.png` (khung 745) [F9][F11]. Dựng với `--size 104` (cỡ tự tính làm chữ rớt thành 3 dòng).

### Thumbnail 3 (đi cặp với tiêu đề 2)
```yt-thumb-text
SỐ CUỐI
LÀ CAN
```
- **Chủ thể & cảm xúc:** bảng 10 ô 4 GIÁP … 3 QUÝ đủ màu. "Dễ vậy sao?"
- **Bố cục:** chữ 2 dòng phần trên; bảng ở nửa dưới.
- **Nền:** `assets/thumbnails/bg_bang.png` (khung 285) [F5].

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Cách tính can chi năm sinh: số cuối của năm cho biết can, con giáp đếm từ năm Tý gần nhất. Sinh trước Tết thì lùi một năm.

Ví dụ: sinh ngày 1/2/2008 là Đinh Hợi, không phải Mậu Tý, vì Tết Mậu Tý năm ấy rơi vào ngày 7/2/2008 dương lịch. Năm Tý: 1984, 1996, 2008, 2020. Ở Việt Nam, năm Mão là năm con Mèo.

📚 Nguồn tham khảo
- Wikipedia tiếng Việt: Can Chi; Mười hai con giáp
- Wikipedia (tiếng Anh): Sexagenary cycle; Vietnamese calendar; Chinese New Year
- Ngày Tết 7/2/2008: lịch phát sóng VTV1 đăng trên báo Sài Gòn Giải Phóng; lịch âm Báo Hà Tĩnh; thuật toán âm lịch Việt Nam của Hồ Ngọc Đức

🎵 Nhạc & hình ảnh
- Hình dựng bằng máy; 12 hình con giáp tự tạo bằng AI (ChatGPT). Giọng đọc AI (ElevenLabs). Nhạc nền, tiếng động tự tạo (ElevenLabs).

Bạn sinh năm nào? Thử tính rồi kể ở bình luận nhé.

#canchi #12congiap #meohay #tetnguyendan
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
cách tính can chi năm sinh, cach tinh can chi nam sinh, can chi năm sinh, can chi, năm sinh tuổi con gì, tuổi con gì, tính tuổi âm lịch, 12 con giáp, mười hai con giáp, thiên can địa chi, cách tính con giáp, sinh trước tết tính tuổi nào, sinh năm 2008 tuổi gì, năm tý, tuổi mão con mèo, tết nguyên đán, mẹo hay, mẹo nhớ nhanh
```

## 6. Bình luận ghim (tùy chọn)

Đếm từ năm Tý gần nhất hay chia 12 lấy số dư: cách nào bạn tính nhanh hơn? 👇

*(Câu hỏi hai cách đều đúng — `rules.md` 7.5; đã định ở brief. Nếu có bạn hỏi Lập xuân: hồ sơ G1 F14 — tử vi có hệ lấy Lập xuân làm mốc; video nói theo cách người Việt gọi tuổi hằng ngày là Tết.)*

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — giọng đọc AI (ElevenLabs, brief `voice: tts`); 12 hình con giáp AI (hoạt hình, không tả thực) — `STUDIO_RULES.md` mục 7.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**; ngôn ngữ **Tiếng Việt**.
- [x] **Video liên quan** (trường "Related video" của Shorts): ep33 (con số 142857) khi đã đăng — cùng dạng mẹo dựng bằng chữ số.
- [x] Tiêu đề & thumbnail đúng nội dung video — cùng lời hứa với câu mở; không nói tử vi, mệnh, tuổi hợp; tiêu đề 3 có "có thể" vì chỉ đúng với người sinh trước Tết.
- [x] Ghi nguồn mọi dữ kiện dùng trong kịch bản ([F1], [F3], [F5]–[F7], [F9], [F11]); asset AI ghi trong storyboard.

## 8. Điều kiện đăng (`rules.md` mục 6.2)

1. Tải lên ở chế độ **Riêng tư**, chờ xử lý xong bản HD.
2. **Tập gắn dịp Tết** (Tết Đinh Mùi 6/2/2027): bật Công khai trong tháng 1/2027, nên trước khoảng 25/1 để còn 1–2 tuần mọi người hỏi "năm nay tuổi gì". Chọn ngày kênh **dưới khoảng 50 lượt/giờ trong ít nhất 3 giờ liền**; nếu tới gần Tết mà kênh chưa nguội, **chủ kênh quyết** (`rules.md` 6.2.4).
3. Không đăng hai Short trong một ngày; không đăng cùng ngày với ep41. Hàng chờ hiện có: ep37 (27/12), ep33, ep34, ep30.
4. Bật xong thì để yên, không đổi qua lại. Ghim bình luận ở mục 6 ngay sau khi bật.
