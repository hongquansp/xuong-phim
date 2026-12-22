---
ep_id: ep03_prehistoric_fire
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep03_prehistoric_fire G0 (2026-12-07, bản làm lại theo phong cách kênh mẫu). Trước đó: Làm lại theo lời chủ kênh 2026-12-06: \"Video làm kiểu này hơi chán. Bây giờ làm đúng theo phong cách kênh mẫu tôi gửi, từ góc máy, cách tạo hình ảnh, nhân vật.... Không giữ nhân vật như hiện tại nữa, cũng bỏ qua vấn đề xuyên không hay 3 nhân vật.\" Bản trước (thầy Oops dập lửa, có bộ ba) đã được duyệt G0 ngày 2026-12-06 — sửa nên trả về review."
created: 2026-12-06
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: en                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 60     # thời lượng mục tiêu (giây) — rules.md mục 2: Short 45–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # DNA bóc từ video mẫu "Why Perfect Railroads Don't Work" (kênh mẫu), tin cậy high — khung kể và nhịp cắt
char_ref: projects/professor_oops/characters/char_2d_trong_3d.md
topic: "Người tiền sử tạo ra lửa bằng cách nào — kể kiểu kênh mẫu: một cậu bé tiền sử đêm nào cũng đập hòn đá vàng bị cả bộ lạc chê là vô dụng, cho tới khi ngọn lửa duy nhất (lấy từ sét) tắt giữa mùa đông" # chủ đề tập này
main_keyword: "how cavemen made fire" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: TX3LPaxmHKxFdv7VOQHJ
tts_voice_name: "Liam — người kể chuyện duy nhất (Claude đề xuất; nghe thử 3 giọng ở assets/voice/_audition/)"
tts_model: eleven_v4
speech_rate_sps: 4.0        # MỘT giọng kể liền mạch — nghe thử Liam (eleven_v4): 38 âm tiết, 3 câu, cắt lặng đầu/cuối 10,08 s → 4,07 theo công thức ước lượng (âm tiết/tốc độ + 0,25 s mỗi câu); đo lại sau khi lồng tiếng
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep03_prehistoric_fire

> **Bản làm lại** theo lời chủ kênh (2026-12-06): *"Video làm kiểu này hơi chán. Bây giờ làm đúng theo phong cách kênh mẫu tôi gửi, từ góc máy, cách tạo hình ảnh, nhân vật.... Không giữ nhân vật như hiện tại nữa, cũng bỏ qua vấn đề xuyên không hay 3 nhân vật."* Hướng kể và chi tiết là **đề xuất của Claude** — chủ kênh sửa được trước khi duyệt.
> Duyệt bằng `/approve ep03_prehistoric_fire G0`. Hồ sơ nghiên cứu (G1) giữ nguyên nội dung, chỉ cần duyệt lại vì brief đổi (luật lõi mục 4, quy tắc 4).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. **Cách kể, góc máy, cách dựng hình theo kênh mẫu** (DNA `dna_kechuyen_nghichly_nhanvat_short` + phân tích hình `research/2026-12-06_ricksclips3000_phan-tich-hinh.md`); câu chuyện, lời, nhân vật và hình là của mình.

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- —

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** *Trước khi có diêm, con người tạo ra lửa bằng cách nào?* Kể như một câu chuyện ngắn ngôi thứ ba, đúng khung của kênh mẫu: một **cậu bé tiền sử** đêm nào cũng đập hòn đá vàng óng (quặng pyrit — "vàng của kẻ ngốc"), tia lửa tóe ra rồi tắt. Bộ lạc chỉ có **một ngọn lửa lấy từ sét**; **người giữ lửa** cười nhạo cậu. Cách của người giữ lửa thắng suốt mùa thu — cho tới khi mùa đông và bão tuyết dập tắt ngọn lửa duy nhất, trời không có sét. Cậu bé đập đá lửa vào "vàng giả", tia lửa rơi vào nấm khô → lửa.
- **Góc tiếp cận riêng:**
  - **Khung kênh mẫu** (DNA): hành động trông như vô ích + con số ở câu đầu → đặt cược → kẻ chế giễu → cách "chuẩn" thắng trước → leo thang ba mốc thời gian → cú lật → giải thích bằng hình → khung phản ứng ngắn rồi cắt.
  - **Lật hiểu lầm:** không phải hai hòn đá bất kỳ, cũng không phải que ướt — cần đá lửa + quặng pyrit + nấm khô. Nhiều video khác chỉ nói "cọ hai que củi".
  - **Nói thật phần lịch sử** ở cuối: con người **giữ** lửa trời rất lâu trước bằng chứng sớm nhất về việc **tự tạo** lửa; bằng chứng cổ nhất từng tìm thấy ở nước Anh, khoảng 400.000 năm trước (theo B11 hồ sơ).
  - **Tôn trọng người tiền sử:** cậu bé kiên nhẫn và thông minh; người giữ lửa giỏi nghề giữ lửa — chỉ bảo thủ. Không vẽ "người rừng" ngốc nghếch, dơ dáy.
- **Tài liệu sẵn có:** hồ sơ nghiên cứu `01_research_or_dna.md` (đã duyệt G1 ngày 2026-12-06 — nội dung không đổi).

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — người nói tiếng Anh 13–34 tuổi, thích hoạt hình hài và "fun facts"; video **không dành cho trẻ em**.
- **Họ đã biết gì / chưa biết gì:** ai cũng nghe "người tiền sử cọ que hoặc đập đá ra lửa"; ít người biết phải đúng loại đá (pyrit) và cần bùi nhùi khô, và ít người biết con người dùng lửa có sẵn hàng trăm nghìn năm trước bằng chứng tự tạo lửa.
- **Sau khi xem, họ sẽ:** nhớ một hình ảnh (đá lửa + "vàng của kẻ ngốc" + nấm khô = lửa), cười ở câu chốt, muốn xem tập sau.

## 4. Thông điệp cốt lõi (1 câu)

> Hòn đá bị chê là "vàng của kẻ ngốc" lại là chìa khóa: đá lửa cạo vào pyrit bắn ra tia lửa, nấm khô bắt lấy — còn trước đó rất lâu, con người chỉ biết giữ những ngọn lửa trời ban. *(Câu tiếng Anh do skill 03 viết; mọi con số truy về bảng số liệu G1.)*

## 5. Phong cách

- **Giọng kể:** **một người kể chuyện duy nhất** (ngôi thứ ba, giọng nam Mỹ trẻ, nhanh, giàu năng lượng) như kênh mẫu; câu thoại ngắn của nhân vật do chính người kể đọc. Không còn dàn vai, không còn thầy Oops / Mia / Leo.
- **Hình ảnh:** theo kinh thánh mới `characters/char_2d_trong_3d.md` — **nhân vật 2D phẳng nét đậm, rất đơn giản, nhận ra bằng trang phục + đạo cụ**, đặt vào **bối cảnh 3D cách điệu rực màu**; **mỗi cảnh một góc máy riêng** (góc thấp phối cảnh sâu, cận cảnh xóa phông, toàn cảnh choáng ngợp, góc cao, cận vật thể), máy quay luôn chuyển động, có lia nhanh nối cảnh. Nhân vật **chỉ thuộc tập này**.
- **Không chép kênh mẫu:** nhân vật của mình **khác dấu hiệu nhận diện của kênh mẫu** (họ: đầu trắng tinh tròn không mũi + thân viên nang) — luật lõi mục 2 cấm dùng lại nhận diện thương hiệu của kênh gốc. Chi tiết ở kinh thánh mới.
- **Phụ đề:** kiểu kênh mẫu — 1–3 từ mỗi nhịp, chữ trắng viền đen dày, đặt ở khoảng 70% chiều cao khung, không nhãn tên người nói. Chữ khác (mốc ngày, nơi chốn, số liệu) ngắn, ít.
- **Theme dựng (màu, font):** `keo_ngot` (theo hồ sơ kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Nhân vật của tập** (không tên): **cậu bé** (thiếu niên tiền sử, áo da thú một màu, túi da đeo hông), **người giữ lửa** (ông già râu bạc, áo choàng lông lớn, vòng cổ xương, gậy đuốc), vài người trong bộ lạc (chỉ cần nhận ra bằng trang phục). Không mô phỏng một tộc người hiện đại nào.
- **An toàn:** không hướng dẫn chi tiết cách nhóm lửa đến mức người xem bắt chước nguy hiểm; không cảnh cháy lan, không người bị bỏng. Lửa trong video là lửa trại nhỏ trong bếp đá.
- Câu chuyện cậu bé là **hư cấu**; phần cuối nói rõ phần thật và mức chắc chắn ("about", "the oldest evidence we've found").
- Chữ trên hình do khuôn dựng gắn, AI không vẽ chữ. Không thương hiệu.
- Khai báo khi đăng: nội dung tạo bằng AI (giọng AI, nhân vật hoạt hình — không giả người thật) theo luật lõi mục 7; **không dành cho trẻ em**.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có.
- **Cuối video:** không có — cắt ngay sau khung phản ứng như kênh mẫu.

## 8. Câu hỏi mở / điều đang phân vân

- **Giả định của Claude** (chủ kênh sửa nếu khác): giọng kể **Liam** (nghe thử cùng Will, Brian ở `assets/voice/_audition/` — file `*__v4.mp3`); thời lượng 60 giây; bối cảnh "thời đồ đá" chung chung, không gắn một địa điểm/niên đại cụ thể cho câu chuyện hư cấu.
- **Tên kênh** vẫn là "Professor Oops" trong hồ sơ dù không còn thầy Oops — chủ kênh muốn giữ hay đổi tên (kênh YouTube chưa tạo)?
