---
ep_id: ep20_vo_thi_sau
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-10
gate_notes: "Chủ kênh gõ /approve ep20_vo_thi_sau G5 tiêu đề 1, ảnh bìa 1 (2026-12-10)."
produced_by: Claude (skill 06 — dự phòng vai trò seo; agy hết hạn mức 429, mở lại sau ~93 giờ)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-10
---

# Gói xuất bản YouTube — ep20_vo_thi_sau

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 44,1 s (storyboard G3 đã duyệt, timing measured) — **không có chapters**. Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`. Theo bảng "Nói / Không nói" (hồ sơ B8): không viết "17 tuổi", năm của trận phá mít tinh, số thương vong, ngày xử án, tên tòa, câu nói cuối, tên bài hát; chuyện tấm bia luôn ghi là **lời kể của tù nhân**.

## 1. Định vị
- **Từ khóa chính:** Võ Thị Sáu
- **Từ khóa phụ:** chị Võ Thị Sáu · mộ Võ Thị Sáu · Côn Đảo · nghĩa trang Hàng Dương · Đất Đỏ Bà Rịa
- **Ý định tìm kiếm của người xem:** học sinh 13–24 tuổi quen cái tên qua đường phố, trường học và muốn biết nhanh chị là ai, đã làm gì, hy sinh khi nào — câu hỏi hay tìm (hồ sơ B7): "Võ Thị Sáu là ai?", "Võ Thị Sáu hy sinh năm bao nhiêu tuổi?", "Mộ Võ Thị Sáu ở đâu?".
- **Lời hứa một câu** (tiêu đề + thumbnail cùng hứa điều này, không lặp chữ của nhau): biết chuyện tấm bia mộ chị Võ Thị Sáu bị đập, người nằm đó là ai và điều gì không đập được. Trùng câu mở 0–3 s: *"Bia mộ chị Võ Thị Sáu từng bị đập nát."*
- **Cảm xúc kích hoạt chính:** sững lại, tò mò (sao lại đập bia mộ?), rồi nể phục và ấm lòng.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
Võ Thị Sáu: ai đập bia mộ chị, ai dựng lại?
```
- Số ký tự: 43 · Từ khóa ở nửa đầu: có (mở đầu tiêu đề) · Rủi ro: thấp — video trả lời cả hai vế (chúa đảo cho đập, tù nhân dựng lại [F13]); đây là lời kể của tù nhân, video và mô tả đều nói rõ. Không hứa "vì sao" vì không nguồn nào nêu lý do.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Võ Thị Sáu là ai? Chuyện cô gái Đất Đỏ trong 44 giây
```
- Số ký tự: 52 · Từ khóa ở nửa đầu: có · Rủi ro: thấp về dữ kiện; trùng đúng câu hay tìm nhưng không nhắc tấm bia, nên lệch một chút so với câu mở.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Võ Thị Sáu: bia mộ bị đập, cái tên còn mãi
```
- Số ký tự: 42 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — đúng thông điệp của phim và là tiêu đề dự kiến ở G2; nhưng nói trước đoạn kết nên bớt tò mò.

**Đề xuất:** phương án 1 — hỏi đúng điều câu mở vừa gợi, câu trả lời nằm ở cuối phim (luật Short mục 1: tiêu đề, hình mở, hook cùng một lời hứa). Muốn giọng trang trọng hơn thì chọn phương án 3. · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh*, thử tiêu đề 1 với tiêu đề 3, giữ nguyên ảnh bìa.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ tiếng Việt do máy dựng (`node scripts/render.mjs ep20_vo_thi_sau --thumbs --only N --bg assets/thumbnails/bg_N.png`). Nền ghép bằng máy từ ảnh đã có của tập, không vẽ thêm ảnh.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
CHƯA TỚI HAI MƯƠI
```
- **Chủ thể & cảm xúc:** chị Võ Thị Sáu (khuôn chibi chung) đứng nhìn thẳng trên con đường đất đỏ; điềm tĩnh. Tiêu đề hỏi về tấm bia, ảnh cho biết người nằm đó là ai [F3].
- **Bố cục:** chữ 2 dòng ở ~11–31% chiều cao; khuôn mặt ở ~37–70%, giữa khung; góc dưới phải trống.
- **Màu & tương phản:** nền vàng cam xóa mờ, tóc đen áo trắng ngà; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |    CHƯA TỚI      |
  |    HAI MƯƠI      |
  |    [khuôn mặt    |
  |     nhìn thẳng]  |
  |   [khăn rằn,     |
  |    áo bà ba]     |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** dùng nền P03 + tư thế `sau_dung.png` của tập → `assets/thumbnails/bg_1.png`.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
AI ĐẬP BIA?
```
- **Chủ thể & cảm xúc:** tấm bia có tên chị, bóng chiếc búa đang giáng xuống; căng, gây sững lại. Giống hình mở của phim.
- **Bố cục:** chữ 2 dòng ở ~11–31%; tấm bia ở ~33–82%, giữa khung; bóng búa từ bên phải.
- **Màu & tương phản:** xanh xám lạnh, bóng búa đen; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |     AI ĐẬP       |
  |      BIA?        |
  |   +--------+ [búa]
  |   | tên chị|  /  |
  |   |        | /   |
  |   +--------+     |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** dùng nền P01 + lớp chữ khắc + bóng búa của tập → `assets/thumbnails/bg_2.png`.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
CHỊ VẪN HÁT
```
- **Chủ thể & cảm xúc:** chị hát trước biển lúc bình minh, chim biển bay lên [F15]; lặng, đẹp, tự hào.
- **Bố cục:** chữ 2 dòng ở ~11–31%; chị ở nửa dưới lệch trái, mặt trời bên phải.
- **Màu & tương phản:** cam vàng rực, tóc đen áo trắng ngà; chữ trắng và vàng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |     CHỊ VẪN      |
  |       HÁT        |
  |  [mặt]    (chim) |
  |  [khăn    (mặt   |
  |   bay]     trời) |
  |  [tay trên ngực] |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** dùng nền P16 + `sau_hat.png` + `chim_bien.png` của tập → `assets/thumbnails/bg_3.png`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Võ Thị Sáu: bia mộ chị từng bị đập nát, người nằm đó chưa đầy 20 tuổi.
Tù nhân Côn Đảo kể lại: họ lén đúc bia, chúa đảo cho đập, họ lại dựng.

Chị Võ Thị Sáu quê Đất Đỏ, Bà Rịa, vào đội công an xung phong khi khoảng 14 tuổi. Đúng ngày Quốc khánh Pháp 14/7, chị phá cuộc mít tinh do tỉnh trưởng mở ở Đất Đỏ. Đầu năm 1950, chưa tròn 18 tuổi, chị bị bắt rồi bị kết án tử hình.

Ngày 21/1/1952 chị bị đưa ra Côn Đảo. Sáng 23/1/1952, bốn ngày trước Tết, chị hy sinh. Ngày giờ ấy còn ghi trong sổ tử vong tiếng Pháp của nhà tù. Năm 1993, chị được truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.

ℹ️ Các nguồn ghi khác nhau về năm sinh của chị (1933 hoặc 1935) và năm của trận phá mít tinh. Chuyện tấm bia và phút cuối là lời kể của những người từng ở tù Côn Đảo.

📚 Nguồn tham khảo
- [F8, F9, F10, F13, F17] Công an tỉnh Bà Rịa – Vũng Tàu (2012), trích "Sổ giám sát tử vong 1947–1954" của nhà tù Côn Đảo: ngày ra đảo, ngày hy sinh, chuyện tấm bia.
- [F2, F4, F6, F8, F9, F11, F13, F14, F15] Ban Tuyên giáo Tỉnh ủy Bà Rịa – Vũng Tàu (condao.com.vn, 2019).
- [F1, F2, F4, F5, F6, F9] Báo An ninh Thủ đô (anninhthudo.vn, 2008).
- [F1, F4, F8, F14, F17] Hội Liên hiệp Phụ nữ Việt Nam (hoilhpn.org.vn, 2008).
- [F14, F15] Báo Dân trí (dantri.com.vn, 2017): lời kể của người chôn cất chị.
- [F6, F7, F8, F17] Báo Pháp luật Việt Nam (baophapluat.vn, 2025).
- [F7] Trường Cao đẳng An ninh nhân dân I (2024).
- [F4, F5, F6] Znews (2016) và Đài Tiếng nói Nhân dân TP.HCM (voh.com.vn, 2021).
- [F16] Wikipedia tiếng Việt: đường phố, trường học mang tên Võ Thị Sáu.

🎵 Nhạc & hình ảnh
- Bối cảnh 3D và nhân vật chibi 2D: tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu. Nhân vật vẽ theo khuôn chung, không dựng giống ảnh chân dung.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký kênh Mèo Ham Học để xem tiếp chuyện lịch sử Việt Nam!

#VoThiSau #ConDao #LichSuVietNam #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
Võ Thị Sáu, vo thi sau, chị Võ Thị Sáu, chi vo thi sau, Võ Thị Sáu là ai, mộ Võ Thị Sáu, anh hùng Võ Thị Sáu, Võ Thị Sáu Côn Đảo, Côn Đảo, con dao, nhà tù Côn Đảo, nghĩa trang Hàng Dương, Đất Đỏ Bà Rịa, công an xung phong Đất Đỏ, đường Võ Thị Sáu, nữ anh hùng Việt Nam, kháng chiến chống Pháp, lịch sử Việt Nam, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Gần nhà bạn có con đường hay ngôi trường nào mang tên Võ Thị Sáu không? Ghi tên tỉnh, thành của bạn ở dưới nhé. Xem tiếp trên kênh: chuyện anh Tô Vĩnh Diện.

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI giả người thật (TTS ElevenLabs — Tony Hoang, `voice: tts` trong brief) và toàn bộ hình là ảnh AI (`ChatGPT image qua Codex` trong `03_storyboard.json`) — `STUDIO_RULES.md` mục 7, `rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Giáo dục**, **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s; không cảnh trói, còng, súng, xử bắn, máu; không vẽ lựu đạn; không vẽ tỉnh trưởng, chúa đảo (brief mục 6).
- [x] Đã ghi nguồn mọi số liệu thực sự dùng trong kịch bản (`[F1]`–`[F11]`, `[F13]`–`[F17]`) và giấy phép các asset AI.
- **Ngày đăng (brief mục 8, đề xuất):** quanh 22/12/2026. Ngày 23/1/2027 tròn 75 năm ngày chị hy sinh — hợp để đăng bài cộng đồng kèm video.
