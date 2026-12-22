---
ep_id: ep31_yet_kieu_xich_bich
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-14
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại: \"OK duyệt\" (2026-12-14), trả lời câu hỏi duyệt G0 tập Yết Kiêu – Xích Bích gồm ba điểm lệch luật kênh cho riêng tập này (chuyện giả sử đặt Yết Kiêu vào trận Xích Bích, tranh sử thi không chibi, không bản đồ và kể kiểu tua lại)."
created: 2026-12-14
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn câu mở nghịch lý và cú lật; thứ tự kể riêng (mục 0)
char_ref: null              # đề xuất tranh sử thi như ep28, không chibi (mục 0) — bảng vai riêng làm ở bước storyboard
topic: "Giả sử Tào Tháo có Yết Kiêu ở trận Xích Bích: đêm trước trận, ông lặn sang bờ Nam, khoan đáy hai mươi thuyền lửa của Hoàng Cái, nhét giẻ buộc chung một sợi dây; gió đông nổi, thuyền lửa lao tới, ông giật dây, tất cả chìm. Lật: Tào Tháo có mời cũng vô ích, vì Yết Kiêu là người giữ thuyền chờ Trần Hưng Đạo khi cả thủy quân đã tan"
main_keyword: "Tào Tháo Xích Bích"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO); phụ: Yết Kiêu
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep31_yet_kieu_xich_bich

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep31_yet_kieu_xich_bich G0`.
> Ý của chủ kênh 2026-12-14: *"Nếu Tào Tháo có Yết Kiêu, thì đã có thể dễ dàng thắng trong trận đại chiến Xích Bích. Phát triển câu chuyện từ ý trên. Tiêu đề thì sửa lại cho dễ nghe và dễ viral"*.

## 0. Cần biết trước khi duyệt

- **Đây là chuyện giả sử.** Tào Tháo (năm 208) và Yết Kiêu (thế kỷ 13) cách nhau hơn 1.000 năm. Trên hình hiện chữ **"GIẢ SỬ"** suốt đoạn tưởng tượng, kèm dòng nhỏ "Yết Kiêu sinh sau hơn 1.000 năm", để không ai bắt lỗi hay hiểu nhầm là sử.
- **Nhẹ bớt chữ "dễ dàng thắng".** Yết Kiêu phá được **trận lửa**. Quân Tào còn thua vì dịch bệnh, kiệt sức, không quen sông nước, nên video không khẳng định Tào Tháo chắc thắng. Câu đó để người xem cãi nhau ở phần bình luận.
- **Trận Xích Bích kể theo tiểu thuyết** *Tam Quốc diễn nghĩa* (bản ai cũng nhớ: Khổng Minh cầu gió, 83 vạn quân, 20 thuyền lửa). Chuyện đục thuyền của Yết Kiêu là **truyền thuyết**, lời đọc nói "tương truyền", "chuyện xưa kể". Chỉ đoạn Yết Kiêu giữ thuyền chờ Trần Hưng Đạo là có trong chính sử.
- **Để Yết Kiêu về phe Tào Tháo có bị phản cảm không?** Có thể có người khó chịu. Vì vậy cú lật cuối là câu trả lời: Tào Tháo mời cũng không được, ông chỉ theo Trần Hưng Đạo.

**Ba điểm lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 5: không hư cấu nhân vật có thật | Đặt Yết Kiêu vào tình huống giả sử. Chỉ dùng tài năng có trong truyền thuyết; **không đặt lời thoại cho ông** |
| `rules.md` mục 1: chibi 2D trong cảnh 3D | **Tranh sử thi chi tiết như ep28**: lửa, sông lớn, đoàn thuyền cần hoành tráng |
| `rules.md` mục 2 và 5: bản đồ trận đánh, khung kể 5 đoạn | Không có bản đồ (đường lặn là tưởng tượng). Kể theo kiểu **tua lại**: chuyện cũ → tua lại → giật dây → cú lật |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Đưa Yết Kiêu vào trận Xích Bích thì chuyện gì xảy ra?
- **Khoảnh khắc mạnh nhất:** hai mươi thuyền lửa rực trời lao tới. Dưới nước tối và lặng, một bàn tay **giật sợi dây**. Cả hàng lửa tắt ngấm, chìm giữa sông.
- **Vì sao chuyện này khớp:** Hoàng Cái có đúng **20** thuyền lửa. Truyền thuyết nói Yết Kiêu đục **30** thuyền một đêm, mỗi thuyền hơn 20 lỗ.
- **Điểm neo:** Tào Tháo, trận Xích Bích, Khổng Minh, Yết Kiêu (đều quen qua phim, truyện, sách tiểu học).
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Tào Tháo thua trận Xích Bích… vì thiếu đúng một người Việt: Yết Kiêu."* (14 âm tiết, khoảng 3,7 giây). Chữ lớn trên hình: **"THIẾU 1 NGƯỜI"**.
- **Câu 2 — sự việc đi tiếp:** *"Đêm ấy, hai mươi thuyền lửa của Hoàng Cái lao thẳng vào đoàn thuyền Tào."*
- **Câu đáng kể lại:** *"Tào Tháo có tám mươi ba vạn quân, mà không có Yết Kiêu. Đại Việt… thì có."*
- **Hình khung 0:** Tào Tháo đứng sững trên mũi thuyền, sau lưng cả đoàn thuyền bốc cháy đỏ trời; dưới mặt nước ngay trước ông, bóng một người lặn mờ mờ. Tắt tiếng vẫn hiểu.
- **Dự phòng câu mở:**
  - *"Khổng Minh gọi được gió. Nhưng nếu dưới sông có Yết Kiêu thì sao?"* Tò mò, nhưng chưa có chuyện hỏng.
  - *"Hai mươi thuyền lửa thiêu sạch quân Tào Tháo. Yết Kiêu mà ở đó… thì chìm hết."* Rõ, nhưng lộ kết quả.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–4 s) | Tào Tháo thua vì thiếu một người Việt | Tào Tháo trước biển lửa, bóng người lặn dưới nước |
| 1 | Hai mươi thuyền lửa lao vào, thuyền Tào xích vào nhau, chạy không kịp | Góc thấp sát mặt nước, mũi thuyền lửa đâm tới |
| 2 | **Tua lại.** Lần này Tào Tháo có Yết Kiêu | Lửa rút ngược về mũi tên, thuyền lùi lại; chữ "GIẢ SỬ" |
| 3 | Đi dưới nước như trên đất bằng; lặn sang bờ Nam, ngửi thấy mùi dầu | Dưới nước xanh thẳm, đáy thuyền khổng lồ phía trên, ánh trăng xuyên xuống |
| 4 | Khoan hai mươi lỗ, nhét giẻ, buộc chung một sợi dây | Cận tay khoan, vụn gỗ bay; máy lùi ra thấy dây nối khắp đáy đoàn thuyền |
| 5 | Gió đông nổi. Khổng Minh phẩy quạt. Hoàng Cái châm lửa | Cờ đổi chiều, áo choàng tung, lửa bùng cả hàng |
| **6** | **Lặng. Yết Kiêu giật dây. Xèo. Chìm sạch** | **Sợi dây căng, hàng loạt nút giẻ bật ra; trên mặt sông lửa tắt từng chiếc, khói trắng** |
| 7 | Hai mươi còn ít: có đêm ông đục ba mươi thuyền giặc Nguyên | Đoàn thuyền Nguyên nghiêng chìm trong đêm |
| 8 | Tào Tháo mời cũng vô ích: thủy quân tan cả, ông vẫn giữ thuyền chờ Trần Hưng Đạo | Một con thuyền, một bóng người, bến vắng; xa xa bóng một vị tướng đi tới |
| Kết | Tào Tháo không có Yết Kiêu. Đại Việt thì có | Yết Kiêu đứng mũi thuyền, sau lưng là thủy quân nhà Trần |

### Bản kể thử (chưa phải kịch bản: 196 âm tiết, ước 61–64 giây kể cả khoảng lặng)

> Tào Tháo thua trận Xích Bích… vì thiếu đúng một người Việt: Yết Kiêu.
>
> Đêm ấy, hai mươi thuyền lửa của Hoàng Cái lao thẳng vào đoàn thuyền Tào. Thuyền nào cũng xích vào nhau, chạy không kịp. Cháy sạch.
>
> Giờ, tua lại. Lần này, Tào Tháo có Yết Kiêu.
>
> Tương truyền, ông ở dưới nước như đi trên đất bằng. Đêm, ông lặn sang bờ Nam, ngửi thấy mùi dầu. Thuyền lửa! Ông chui xuống đáy, lấy dùi ra khoan. Mỗi thuyền hai mươi lỗ. Khoan lỗ nào, nhét giẻ lỗ nấy, rồi buộc tất cả vào một sợi dây.
>
> Gió đông nổi lên. Khổng Minh phe phẩy quạt. Hoàng Cái châm lửa. Hai mươi con thuyền rực cháy, ào ào lao tới…
>
> Dưới nước, Yết Kiêu… giật dây.
>
> *(lặng)* Xèo.
>
> Chìm sạch. Mà hai mươi chiếc còn ít. Chuyện xưa kể, có đêm ông đục ba mươi thuyền giặc Nguyên.
>
> Nhưng Tào Tháo có mời cũng vô ích. Năm quân ta thua trận, thủy quân tan cả, Yết Kiêu vẫn giữ thuyền, chờ bằng được Trần Hưng Đạo.
>
> Tào Tháo có tám mươi ba vạn quân, mà không có Yết Kiêu.
>
> Đại Việt… thì có.

### Tiêu đề (chốt ở G5, đây là hướng)

| # | Tiêu đề | Ký tự | Nhận xét |
|---|---|---|---|
| **1** | **Tào Tháo thua Xích Bích vì thiếu 1 người Việt?** | 46 | **Đề xuất.** Đọc là muốn biết ai; giữ dấu hỏi vì là chuyện giả sử |
| 2 | Khổng Minh gọi gió, Yết Kiêu đục thuyền: ai thắng? | 50 | Dễ đọc, kéo người xem vào bình luận |
| 3 | 83 vạn quân Tào Tháo chỉ thiếu đúng một người | 45 | Có con số, nhưng không thấy Việt Nam |
| 4 | Nếu Tào Tháo có Yết Kiêu, Xích Bích đã khác | 43 | Sát ý gốc nhất, nhưng hiền và lộ tên |

Chữ ảnh bìa: **"THIẾU MỖI YẾT KIÊU"**.

## 3. Khán giả của tập này

- **Ai xem:** người mê Tam Quốc (truyện, phim, game) và người trẻ 13–24 tuổi biết Yết Kiêu từ sách tiểu học, phim cổ tích.
- **Đã biết:** Tào Tháo thua vì lửa ở Xích Bích; Yết Kiêu bơi giỏi. **Chưa biết:** cách ông đục thuyền hàng loạt bằng một sợi dây; chuyện ông giữ thuyền chờ chủ tướng.
- **Sau khi xem, họ sẽ:** cãi nhau xem Tào Tháo có thắng không, và gửi cho bạn mê Tam Quốc.

## 4. Thông điệp cốt lõi (1 câu)

> Người tài có thể xoay chuyển cả trận đánh, nhưng người tài ấy chọn đứng về phía Đại Việt.

## 5. Phong cách

- **Giọng điệu:** hào hứng như kể phim; nín lại trước cú giật dây; câu kết chậm, tự hào.
- **Hình:** tranh sử thi vẽ số như ep28 (người đúng tỉ lệ, góc máy thấp, ánh lửa ngược sáng). Hai mảng màu đối nhau: **trên mặt nước đỏ cam, dưới nước xanh thẳm**.
- **Nhân vật Tam Quốc:** vẽ theo mô tả trong sách, không theo phim hay game nào; không vẽ xấu, không chế giễu.
- **Yết Kiêu:** người đàn ông rắn rỏi, đóng khố, tóc búi, dùi và cuộn dây; luôn điềm tĩnh.
- **Âm thanh:** trống trận và lửa gầm; xuống nước thì tắt hẳn, chỉ còn bọt nước; "xèo" là tiếng duy nhất sau cú giật dây.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 65% (tập phong kiến, `rules.md` mục 6.7). Là mục tiêu để làm, không phải lời hứa.
- **Vì sao vẫn làm chuyện phong kiến** (`rules.md` mục 6.3): cả hai nửa đều rất quen với người Việt, và có cú lật mà chuyện thế kỷ 20 không có. So kết quả với mức 61% của nhóm phong kiến.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-14):
  - Yết Kiêu: 5,2 triệu; 5,0 triệu; 4,3 triệu.
  - Tam Quốc: *Toàn bộ Tam Quốc Diễn Nghĩa trong 49 phút* 4,6 triệu; *Tóm tắt Tam Quốc* 3,6 triệu.
- **Điểm yếu, nói thẳng:** video **ghép** tướng Việt với Tam Quốc cao nhất chỉ thấy khoảng 16 nghìn lượt. Các video đó là bài so sánh "ai giỏi hơn"; chưa thấy video nào kể thành một câu chuyện như tập này. Vậy hai nửa đều hút, còn phép ghép thì chưa ai chứng minh được.
- **ep28 (Phạm Ngũ Lão – Quan Vũ)** cùng kiểu ghép: số 48 giờ của ep28 là tín hiệu sớm cho tập này. Không nên đăng hai tập liền nhau.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Loại | Nguồn |
|---|---|---|
| Hoàng Cái chuẩn bị 20 thuyền lửa, chất sậy khô, tưới dầu cá (火船二十隻… 灌以魚油) | Tiểu thuyết | *Tam Quốc diễn nghĩa*, hồi 49 (nguyên văn, Gutenberg 23950) |
| Thuyền Tào bị khóa bằng vòng sắt, không chỗ chạy (被鐵環銷住，無處逃避) | Tiểu thuyết | như trên |
| 83 vạn quân, phao lên 100 vạn | Tiểu thuyết | như trên |
| Sử: Tào xưng 80 vạn, Chu Du ước 22–24 vạn; thuyền nối đuôi nhau; số thuyền lửa là 10 hoặc "vài chục" | Chính sử | Wikipedia (Battle of Red Cliffs), dẫn de Crespigny |
| Quân Tào còn khổ vì dịch bệnh, say sóng, kiệt sức | Chính sử | như trên |
| Yết Kiêu đi dưới nước như trên đất bằng; mỗi thuyền hơn 20 lỗ, nhét giẻ, buộc một sợi dây; một đêm khoảng 30 thuyền | Truyền thuyết | Luật sư Việt Nam; Wikipedia tiếng Việt |
| Quân thua, thủy quân tan; Dã Tượng nói: "Yết Kiêu chưa thấy Đại Vương thì nhất định không dời thuyền" | Chính sử | *Đại Việt sử ký toàn thư* (trích lại ở Wikipedia tiếng Việt) |

- **G1 kiểm thêm:** nguyên văn *Toàn thư* và năm xảy ra chuyện Bãi Tân; nguồn cổ nhất của chuyện 30 thuyền, 20 lỗ; trong tiểu thuyết, sau 20 thuyền của Hoàng Cái còn các đội thuyền lửa khác tiến theo (người mê Tam Quốc có thể bắt lỗi; hiện nói đúng "hai mươi thuyền lửa **của Hoàng Cái**").

Đường dẫn: https://www.gutenberg.org/ebooks/23950 · https://en.wikipedia.org/wiki/Battle_of_Red_Cliffs · https://lsvn.vn/danh-tuong-yet-kieu-va-nhung-dieu-it-nguoi-biet-a3361.html · https://vi.wikipedia.org/wiki/Yết_Kiêu

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Phá được trận lửa rồi, theo bạn Tào Tháo có thắng không? 👇"
- **Video liên quan:** ep28 Phạm Ngũ Lão

## 8. Câu hỏi mở

- **Lúc đăng:** theo `rules.md` mục 6.2, khi kênh đã nguội; cách ep28 ít nhất một tập khác chủ đề.
- **Nếu tập này tốt:** làm loạt "Giả sử" (danh tướng Việt bước vào trận đánh nổi tiếng của thế giới), quyết sau khi có số liệu.
