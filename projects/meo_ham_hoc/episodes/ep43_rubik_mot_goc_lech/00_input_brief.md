---
ep_id: ep43_rubik_mot_goc_lech
file: 00_input_brief
gate: G0
gate_status: review         # draft | review | approved | changes_requested
approved_by: null           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: null
gate_notes: ""
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: A                     # remodel từ video mẫu (sample_url)
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 28     # rules.md mục 3 (20–65 giây): video mẫu 21 s đọc 6,7 âm tiết/giây (đo); giọng kênh 3,7 → cùng lượng ý cần ~28 s
sample_url: https://www.youtube.com/shorts/Fh61X4g-68A
dna_ref: null                # DNA mới bóc từ video mẫu ở G1
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Khối Rubik chỉ còn đúng một góc lệch màu mà xoay mãi không xong: góc đã bị vặn lệch — không cách xoay nào giải được, phải cạy góc ra vặn lại (học cấu trúc kể chuyện của video mẫu, kết bằng sự thật thay cho phép màu)"
main_keyword: "rubik không giải được"   # phụ: rubik còn 1 góc, rubik bị lệch góc, rubik bị lỗi, cách sửa rubik
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep43_rubik_mot_goc_lech

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep43_rubik_mot_goc_lech G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-17: *"https://www.youtube.com/shorts/Fh61X4g-68A — Xem thử video này và làm 1 video tương tự nhé"* — ngay sau khi video Rubik 3x3 (ep32) lên 2 nghìn lượt.

## 0. Cần biết trước khi duyệt

- **Video mẫu** ("Thật Bất Ngờ", kênh Thế Giới Có Gì Hay?, 1,55 triệu người đăng ký): 21 giây, **4,67 triệu lượt**, 47 nghìn thích, đăng 17/11/2026. Kể chuyện cậu bé được bố hứa thưởng nếu giải xong khối Rubik rất nhiều tầng; khối chỉ sai đúng một ô; cậu định tô màu che lỗi, hoảng sợ; cuối cùng "xoay nhanh 10–12 lần là khối tự giải như phép màu".
- **Hai điều không theo được:**
  1. Hình của video mẫu là **cảnh quay của người khác** (góc hình có chữ ký một kênh khác). Tập này **không dùng một khung hình nào** của video mẫu: khối dựng bằng mã như ep32, nhân vật chibi của kênh.
  2. **Cái kết của video mẫu không đúng sự thật**: khối chỉ sai một chỗ mà các chỗ khác đều đúng thì không cách xoay nào sửa được (hồ sơ ep32, dữ kiện F8 — máy đã tính).
- **Nên tập này học cách kể, kể một chuyện đúng:** cùng khung *phần thưởng → chỉ còn một lỗi → định gian lận → cú lật*, nhưng cú lật là **sự thật bất ngờ**: một góc đã bị ai đó vặn lệch, xoay cả đời cũng không xong; cách sửa duy nhất là cạy góc ra, vặn lại, lắp vào.
- **Chế độ A** (`STUDIO_RULES.md` mục 2): không chép lời video mẫu (máy kiểm trùng ≥ 8 âm tiết = 0), không dùng hình, nhạc, chữ ký, câu kêu gọi cuối của kênh gốc, không nhắc tên kênh gốc. Giá trị mới: lời giải thích đúng và cách sửa thật.
- **Dài khoảng 28 giây** (`rules.md` mục 3: 20–65 giây). Video mẫu 21 giây nhưng đọc rất nhanh (6,7 âm tiết/giây, đo); giọng kênh đọc 3,7 âm tiết/giây, cùng lượng ý cần khoảng 28 giây.
- **Hình:** khối Rubik dựng bằng mã (khuôn `rubik_cube` của ep32: có sẵn vặn lệch góc và cạy viên ra lắp lại); cậu bé chibi của kênh trên nền phòng khách đã vẽ ở ep33 → tốn ít nhất 1 tờ tư thế mới (cậu bé cầm khối, hoảng, vui).
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Rubik (nối tiếp ep32 đang lên) |
| `rules.md` mục 5: chuyện có thật về nhân vật lịch sử | **Tình huống minh họa hư cấu** (một cậu bé, không phải người thật); mọi điều nói về khối Rubik là thật |
| `rules.md` mục 5: khung kể 5 đoạn của DNA mặc định | Khung của video mẫu (DNA mới bóc ở G1): phần thưởng → một lỗi → định gian lận → cú lật |

## 1. Chế độ sản xuất

- [x] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [ ] **B — Từ chủ đề gốc**

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Vì sao có khối Rubik chỉ còn đúng một góc mà xoay mãi không xong?
- **Góc tiếp cận riêng:** video mẫu kết bằng "phép màu" sai sự thật; tập này kết bằng lý do thật và cách sửa thật — đúng thứ người chơi Rubik gặp và hay hỏi.
- **Điểm neo:** khối Rubik ai cũng từng xoay; "chỉ còn một góc nữa thôi".
- **Câu 1 — cái gì + chuyện gì hỏng:** *"Khối Rubik còn đúng một góc, xoay cả đời cũng không xong."*
- **Câu 2 — đi tiếp:** *"Cậu bé đã xoay cả buổi, phần thưởng của bố đang chờ."*
- **Câu đáng kể lại:** *"Chỉ một góc bị vặn lệch thì xoay cả đời cũng không giải được Rubik."*
- **Điều mới đem thử** (`rules.md` 7.4): **làm theo cấu trúc một Short triệu lượt** (chế độ A), giữ đúng sự thật.

### Bản kể thử (G2 viết lại cho đúng nhịp đọc; khoảng 100 âm tiết, ước 28 giây)

> Khối Rubik còn đúng một góc, xoay cả đời cũng không xong.
>
> Cậu bé đã xoay cả buổi. Bố hứa: giải xong thì có thưởng.
>
> Góc ấy cứ lệch màu. Xoay kiểu gì cũng lệch.
>
> Cậu định bóc miếng dán ra dán lại cho nhanh.
>
> Khoan. Lỗi không phải ở cậu: có ai đó đã vặn lệch góc này.
>
> Khối như vậy, không cách xoay nào giải được.
>
> Cách sửa: cạy góc ra, vặn lại cho đúng, lắp vào. Xong.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Còn một góc, xoay cả đời không xong | Khối 3x3 dựng bằng mã gần xong, **một góc lệch màu** sáng viền đỏ; xoay liên tục mà góc vẫn lệch |
| Phần thưởng | Bố hứa thưởng | Cậu bé chibi trên sofa (nền ep33), bóng nghĩ: phần quà |
| Một lỗi | Góc cứ lệch | Tua nhanh nhiều lượt xoay, góc vẫn lệch |
| Định gian lận | Bóc miếng dán | Ngón tay cậu bé chạm mép miếng dán, dấu "?" |
| Cú lật | Có người vặn lệch góc | Khối tách ra, góc lệch quay 1/3 vòng; chữ "KHÔNG THỂ GIẢI" |
| Cách sửa | Cạy, vặn, lắp | Góc bật ra, vặn lại, lắp vào, khối xong; cậu bé reo |

## 3. Khán giả của tập này

- **Ai xem:** người chơi Rubik (khán giả ep32 đang đến từ các video dạy Rubik), học sinh 10–18 tuổi.
- **Sau khi xem, họ sẽ:** biết vì sao khối mình kẹt, sửa được, gửi cho bạn đang "kẹt một góc".

## 4. Thông điệp cốt lõi (1 câu)

> Chỉ một góc bị vặn lệch thì xoay cả đời cũng không giải được Rubik — phải cạy ra vặn lại.

## 5. Phong cách

- **Giọng điệu:** kể nhanh, hồi hộp như video mẫu, rồi chậm lại ở cú lật.
- **Hình:** khối dựng bằng mã (như ep32), cậu bé chibi của kênh (tờ tư thế mới, Codex), nền phòng khách của ep33.
- **Giọng đọc:** Tony Hoang (giọng kênh).
- **Âm thanh:** tiếng lạch cạch khi xoay, tiếng "tách" khi cạy góc; nhạc hồi hộp → vui.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); đo thêm chia sẻ trên 1.000 lượt xem. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem:** video mẫu 4,67 triệu lượt trong 1 tháng; Short Rubik tiếng Việt khác 6,5 triệu (SpeedCube, 15 giây); video Rubik của kênh (ep32) 2.047 lượt trong 48 giờ, đang tăng.
- **Đúng sự thật:** dữ kiện chính lấy lại từ hồ sơ ep32 (F8: vặn đúng một góc hoặc lật đúng một cạnh thì không cách xoay nào sửa được; tháo lắp bừa chỉ 1/12 giải được). Tình huống cậu bé là minh họa, không nói là chuyện có thật.
- **Không chép:** lời, hình, nhạc, câu kêu gọi cuối, chữ ký của video mẫu; không bắt chước "tô màu che lỗi" y hệt (đổi thành bóc miếng dán — cách gian lận người chơi hay nghĩ tới).
- **Lúc đăng:** theo `rules.md` mục 6.2; "Video liên quan" = ep32.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Vặn đúng một góc (các viên khác đúng) → không chuỗi xoay nào giải được | ep32 F8 (máy tính), G1 dẫn lại + nguồn |
| Cách sửa: cạy viên góc ra, vặn lại, lắp vào (hoặc vặn tại chỗ với khối hiện đại) | Kiểm nguồn hướng dẫn |
| Vì sao có góc bị vặn: khối bung rồi lắp sai, hoặc có người cố ý vặn | Kiểm nguồn |
| Cấu trúc, nhịp, giọng của video mẫu | G1 = bóc DNA (skill 01) từ số đo cơ học, khung hình, phụ đề tự động |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (hai cách đều có lý): "Khối bạn kẹt một góc: cạy ra lắp lại, hay xáo lại từ đầu cho chắc? 👇"
- **Video liên quan:** ep32 (Cách giải Rubik 3x3 cho người mới).

## 8. Câu hỏi mở

- Phần thưởng của bố là gì (G2 chọn, không dùng "xe máy" như video mẫu).
- Tập mẹo nhớ (ep42) chủ kênh hỏi trước đó đang để tạm, chưa viết brief.
