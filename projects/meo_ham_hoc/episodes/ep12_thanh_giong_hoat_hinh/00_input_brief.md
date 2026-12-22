---
ep_id: ep12_thanh_giong_hoat_hinh
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-05
gate_notes: "Chủ kênh gõ /approve ep12_thanh_giong_hoat_hinh G0 — duyệt brief, bảng giọng 8 vai và luật kiểu phim phim_hoat_hinh"
created: 2026-12-05
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: phim_hoat_hinh   # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
target_duration_sec: 270    # thời lượng mục tiêu (giây)
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null               # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md
topic: "Phim hoạt hình Thánh Gióng — kể trọn truyền thuyết: cậu bé ba năm không nói, tiếng nói đầu tiên, cả làng nuôi Gióng, vươn vai thành tráng sĩ, nhổ tre đánh tan giặc Ân, bay về trời" # chủ đề tập này
main_keyword: "Thánh Gióng" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
tts_voices: "Người dẫn=K7ewtjKRNtwwt3lKQ6M0; Gióng bé=aHC3XZOMg3HZuXVYK6hy@1.22; Gióng=gb30mYs9RQJGV3jqCOM2; Mẹ Gióng=LD1UihCXvSlUL4h8DOmk; Cha Gióng=qLk6yIwQI3GT5JfYLzBU; Già làng=qLk6yIwQI3GT5JfYLzBU; Sứ giả=e71pPu7iHH7VarkDhDNk; Vua Hùng=bgEAVlb0lL0mCSoVll8V" # Vai=voice_id[@hệ số cao độ] — mục 9
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep12_thanh_giong_hoat_hinh

> Claude điền theo 4 lựa chọn của chủ kênh (2026-12-05): **phim hoạt hình kiểu lai** (truyện tranh động tự động + 6–10 clip Veo do chủ kênh tạo) · **3–5 phút, ngang 16:9** · **người dẫn + nhân vật nói thoại** · **tập mới của Mèo Ham Học, xem cho cả gia đình**. Giữ nguyên bản ep11 (kể ngược, đối chiếu sách cổ).
> Duyệt bằng `/approve ep12_thanh_giong_hoat_hinh G0` — duyệt G0 cũng là duyệt luật kiểu phim mới [`formats/phim_hoat_hinh/rules.md`](../../../../formats/phim_hoat_hinh/rules.md) và dàn giọng ở mục 9.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** kể lại truyền thuyết theo bản dân gian phổ biến, kịch bản thoại mới hoàn toàn.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Kể trọn truyền thuyết Thánh Gióng thành một phim hoạt hình có lời thoại: một cậu bé ba năm không nói, không cười, vì sao tiếng nói đầu tiên lại là xin đi đánh giặc — và cả làng đã nuôi cậu thành người anh hùng ra sao.
- **Góc tiếp cận riêng:** Phim hoạt hình đầu tiên của kênh. Không giải thích sử liệu như ep11 mà để khán giả **sống cùng nhân vật**: nghe Gióng bé nói, thấy mẹ lo lắng, thấy cả làng góp gạo, nghe vua ban lệnh, xem trận núi Trâu. Nhấn chi tiết đời thường (nồi cơm, quả cà, cái áo chật) và tình làng nghĩa xóm.
- **Tài liệu sẵn có:** hồ sơ nghiên cứu ep11 đã duyệt G1 (`ep11_thanh_giong/01_research_or_dna.md` — bản kể dân gian F5, câu vè F6, dấu tích F9, Hội Gióng F10–F11); bảng vai nhân vật `characters/char_lichsu_dong_ho_2d/R3_cast_ep11.png` và kinh thánh nhân vật `char_lichsu_dong_ho_2d.md`.

## 3. Khán giả của tập này

- **Ai xem:** cả gia đình — người xem quen của kênh (người lớn quan tâm lịch sử, văn hóa Việt) xem cùng con nhỏ; ~35% xem trên TV.
- **Họ đã biết gì / chưa biết gì:** đã biết cốt truyện từ sách lớp 6 hoặc truyện kể; chưa từng nghe các nhân vật "nói" và chưa thấy những chi tiết đời thường của truyện được dựng thành phim.
- **Sau khi xem, họ sẽ:** thấy ấm áp và tự hào; muốn kể lại cho con; bình luận chi tiết mình thích nhất; xem tiếp bản ep11 để biết sách cổ chép gì.

## 4. Thông điệp cốt lõi (1 câu)

> Người anh hùng lớn lên từ tình thương và cơm áo của cả làng.

## 5. Phong cách

- **Giọng điệu tập này:** ấm áp, có chút hài nhẹ (cảnh ăn khỏe, áo chật), hồi hộp ở trận đánh, xúc động lúc Gióng bay về trời. Lời thoại tự nhiên, câu ngắn, trẻ em nghe hiểu được.
- **Phong cách hình ảnh:** tranh dân gian Đông Hồ 2D chibi của kênh — theo `char_lichsu_dong_ho_2d.md` và bảng vai `R3_cast_ep11.png` (Gióng bé tóc trái đào áo đỏ son nhạt; tráng sĩ giáp đen viền vàng, áo choàng đỏ, nón sắt tua đỏ; ngựa sắt đen đinh vàng phun lửa; quân Ân mũ chóp lưỡi liềm giáp xám thép viền tím; vua Hùng áo vàng). Cảnh hoạt hình: nền không nhân vật + nhân vật tách lớp cử động (luật kiểu phim mục 3).
- **Theme dựng:** default.

## 6. Yêu cầu riêng & ràng buộc

- Kể theo bản dân gian phổ biến (Nguyễn Đổng Chi, SGK Ngữ văn 6 — F5), người dẫn rào "truyền thuyết kể" ở chỗ kỳ ảo; không trình bày như sử thật.
- Xem cho cả gia đình: không máu, không thi thể; quân giặc ngã, bỏ chạy, vũ khí rơi.
- Roi sắt là thanh sắt cứng thẳng; sau khi gãy, tráng sĩ không còn cầm roi nguyên vẹn. Lên núi Sóc Sơn thì cởi giáp để lại rồi mới bay về trời.
- 6–10 clip Veo/Flow do chủ kênh tạo cho cảnh then chốt (dự kiến: ngựa sắt phun lửa lao ra trận, vươn vai thành tráng sĩ, roi gãy – nhổ tre quật giặc, bay về trời) — Claude soạn khung đầu + prompt sau G3.
- Không chèn lời kêu gọi đăng ký giữa phim (giữ mạch phim).

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có.
- **Cuối video:** hỏi khán giả thích chi tiết nào nhất; dẫn sang ep11 "Truyền thuyết Thánh Gióng — chi tiết sách cổ không chép" (nên đăng ep11 trước để gắn màn hình kết).

## 8. Câu hỏi mở / điều đang phân vân

- Giọng Gióng bé: thư viện ElevenLabs không có giọng bé trai tiếng Việt → dùng giọng nữ trẻ Yuna nâng cao độ ×1,22 (cách lồng tiếng hoạt hình phổ biến); agy nghe thử chấm 7,5/10, tự nhiên, không méo.
- Clip Veo: cần chủ kênh còn hạn mức Google Flow; clip nào lỗi mặt/nhân vật thì thay bằng cảnh dựng tách lớp.

## 9. Danh sách vai & giọng (khớp cột "Vai" của kịch bản và `tts_voices`)

| Vai | Nhân vật | Giọng ElevenLabs (voice_id) | Ghi chú |
|---|---|---|---|
| Người dẫn | người kể chuyện | Tony Hoang (K7ewtjKRNtwwt3lKQ6M0) | giọng quen của kênh |
| Gióng bé | Gióng lúc 3 tuổi | Yuna – Playful, Bright & Curious (aHC3XZOMg3HZuXVYK6hy) | nâng cao độ ×1,22 sau khi tạo (giữ formant) — agy chấm 7,5 |
| Gióng | Gióng tráng sĩ | Tuan Anh – Deep, Powerful (gb30mYs9RQJGV3jqCOM2) | agy chấm 9 |
| Mẹ Gióng | bà mẹ | Nguyen Nhung – Hanoi Female (LD1UihCXvSlUL4h8DOmk) | agy chấm 8 |
| Cha Gióng · Già làng | ông bố, già làng | Ngoc Ngan – Vietnamese Storyteller (qLk6yIwQI3GT5JfYLzBU) | giọng ông lão, khác hẳn vua Hùng |
| Sứ giả | sứ giả nhà vua | Minh Dang – Northern Vietnamese male (e71pPu7iHH7VarkDhDNk) | agy chấm 7,5 |
| Vua Hùng | vua Hùng thứ sáu | Bob – Deep & Calm Northern (bgEAVlb0lL0mCSoVll8V) | agy chấm 8,5 |

Mẫu thử: `assets/voice/_audition/` (16 file, ~810 ký tự). Nhận xét của agy: Nhật ký `STATUS.md` dự án.
