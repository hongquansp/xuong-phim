---
ep_id: ep47_tai_sinh_bac_si_cap_cuu
file: 00_input_brief
gate: G0
gate_status: review         # draft | review | approved | changes_requested
approved_by: null           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: null
gate_notes: ""
created: 2026-12-20
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: tai_sinh_gia_dinh # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 600    # tập thử 10 phút (formats/tai_sinh_gia_dinh/rules.md mục 1: tập thử đầu 8–10 phút)
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: _workflows/plans/2026-12-20_kieu-phim-tai-sinh-gia-dinh/dna_kechuyen_taisinh_tuoitho_long.json # DNA nháp từ IMPOSIVERSO — vào templates_dna/ khi G1 tập này được duyệt
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Giả sử bạn là bác sĩ cấp cứu 30 tuổi, tỉnh dậy trong thân mình năm lớp 10 (2012), 30 ngày trước giờ kiểm tra chạy bền mà Tuấn — bạn thân — gục ngã vì ngừng tim và không qua khỏi. Không ai tin một đứa lớp 10: bạn lập đội 4 người tập ép tim bằng gối. Ngày định mệnh, cả đội ép tim thay phiên tới khi xe cấp cứu đến; Tuấn sống. Cuối video: dữ kiện thật về ép tim và dấu hiệu cần đi khám tim"
main_keyword: "nếu bạn quay lại lớp 10"   # phụ: ép tim ngoài lồng ngực, sơ cứu ngừng tim, trọng sinh — G1 kiểm cách người Việt tìm
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật) — chốt sau G2, xem mục 8
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 4.5        # kể chuyện liền mạch, nhanh hơn ep44 (3,84) nhưng chậm hơn Short (5,6); ~2.500 âm tiết cho 10 phút — hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD — không theo mùa; đăng khi bản dựng đạt, không trùng ngày một Short khác
---

# Brief đầu vào — ep47_tai_sinh_bac_si_cap_cuu

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep47_tai_sinh_bac_si_cap_cuu G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-20: *"Làm hướng bác sĩ cấp cứu lớp 1, nhận kiểu phim mới. Soạn kịch bản cho tôi trước nhé"*, rồi đổi: *"Học sinh lớp 1, bé quá. Làm học sinh cấp 3 đi. Gợi ý kịch bản trước"*.
> Tập thử đầu tiên của kiểu phim `tai_sinh_gia_dinh` (`formats/tai_sinh_gia_dinh/rules.md`). Nghiên cứu kênh mẫu: `_workflows/plans/2026-12-20_kieu-phim-tai-sinh-gia-dinh/README.md`.
> **Gợi ý kịch bản ở mục 2.** Kịch bản đầy đủ viết ở G2, sau khi G1 kiểm hết kiến thức y tế.

## 0. Cần biết trước khi duyệt

- **Một sự kiện, một câu hỏi:** bạn thân gục ngã giữa giờ chạy bền. Lần trước cả lớp đứng nhìn. Lần này bạn có bộ óc bác sĩ cấp cứu, nhưng chỉ là một đứa lớp 10 không ai tin. Bạn có cứu được cậu ấy không?
- **Vì sao cấp 3:**
  - Đúng tuổi khán giả của kênh (học sinh THCS–THPT, 13–24 tuổi), người xem tự đặt mình vào.
  - Một học sinh lớp 10 ép tim được thật. Đây là kiến thức người xem dùng được ngay.
  - Ít rủi ro bị YouTube xếp vào "dành cho trẻ em" hơn chuyện lớp 1.
- **Giá trị thật (chống "nội dung không chân thực"):** cả truyện xoay quanh kiến thức sơ cứu đúng hướng dẫn chính thức:
  - nhận ra ngừng tim (thở ngáp không phải là thở);
  - gọi đích danh từng người, giao từng việc;
  - ép tim đúng chỗ, đúng nhịp, đổi người;
  - dấu hiệu cần đi khám tim.
  - Kèm ba mẹo sơ cứu nhỏ ở các tình huống giữa video. Mọi chi tiết chờ G1 kiểm theo nguồn y tế (mục 6).
- **Lệch hồ sơ kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Hồ sơ / luật kênh | Tập này làm khác | Vì sao |
|---|---|---|
| `project.json` xưng hô: ngôi thứ ba, không xưng hô với người xem | Kể bằng **ngôi thứ hai "bạn"** từ đầu đến cuối | Luật kiểu phim mục 2, chủ kênh đã nhận kiểu phim |
| `project.json` CTA: không kêu gọi trong lời đọc | Câu cuối là **một câu hỏi** cho người xem bình luận; vẫn không xin đăng ký trong lời đọc | Luật kiểu phim nhịp 10; giống câu hỏi cuối của Short mẹo (`rules.md` 8.2.4) |
| `project.json` ngách: lịch sử Việt Nam | Kỹ năng sống có nghiên cứu, như ep42, ep45, ep46 | Hướng B chủ kênh chọn |

- **Điểm yếu so với mục tiêu ≥ 5.000 lượt cho video dài** (nói thẳng, `rules.md` mục 0):
  1. Video dài của kênh chưa có bằng chứng: ep44 mới đăng 19/12.
  2. Kênh sống chủ yếu bằng Short.
  3. Chuyện bạn thân không qua khỏi ở "lần trước" là chi tiết nặng. Lời kể phải nhẹ ("Tuấn không bao giờ quay lại lớp nữa"), không có hình về cái chết.
  - Bù lại: dạng truyện này đã có hàng triệu lượt xem ở nước ngoài và chưa ai làm bằng tiếng Việt. Thêm một Short 45–60 giây cắt từ đoạn mở để dẫn người xem sang video dài.
- **Điều mới đem thử** (`rules.md` 7.4): kiểu phim mới — truyện giả định ngôi thứ hai, video dài 10 phút có cốt truyện.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Mượn khung 10 nhịp và nhịp cắt của kênh IMPOSIVERSO (`dna_ref`, chỉ học cách làm, không chép truyện, lời, nhân vật).

## 2. Gợi ý kịch bản

**Tiêu đề dự kiến:** *Nếu bạn quay lại LỚP 10 với bộ óc của một BÁC SĨ cấp cứu?* (G5 chốt)

**Nhân vật (tên hư cấu):**
- **Bạn**: lúc lớn 30 tuổi, bác sĩ cấp cứu. Lúc 16 tuổi đeo ba lô xanh ngọc, cùng màu áo trực cấp cứu: một màu nhận diện cho cả hai thời.
- **Tuấn**: bạn thân, đội trưởng bóng đá của lớp, đeo băng đô đỏ.
- **Hùng, Lan, Minh**: ba người trong đội ép tim.
- **Cô Hạnh** (chủ nhiệm) · **thầy Bình** (thể dục) · **mẹ Tuấn**.

**Mười nhịp** (khoảng 10 phút, ~2.500 âm tiết):

| Nhịp | Mốc | Chuyện gì xảy ra | Kiến thức thật cài vào (G1 kiểm) |
|---|---|---|---|
| 1. Mở lạnh | 0:00–0:25 | Sân trường, giờ chạy bền. Tuấn nằm ngửa, không cử động. Cả lớp đứng vòng tròn, đứa bảo tạt nước, đứa kêu "còn thở kìa". Lần trước bạn chỉ biết nhìn. Lần này bạn đặt tay lên ngực Tuấn và gọi từng người. Dừng ở tiếng hét. | Thở ngáp không phải là thở; không tạt nước, không đỡ ngồi dậy |
| 2. Lời hứa | 0:25–0:35 | "Giả sử bạn được quay lại năm lớp 10 với bộ óc của một bác sĩ cấp cứu…" + hứa giải thích vì sao vài phút của một cậu học sinh quan trọng hơn cả chiếc xe cấp cứu. | — |
| 3. Hồ sơ người lớn | 0:35–1:20 | 2026, bạn 30 tuổi, 6 năm ở phòng cấp cứu. Ba kỹ năng gieo sẵn: nhận ra ngừng tim trong vài giây; chỉ đích danh từng người; ép tim đổi người. Đêm nay một chàng trai ngã trên sân bóng được cứu nhờ người đi đường ép tim. Bạn nhớ Tuấn: năm lớp 10, cậu ấy gục ở vòng chạy thứ ba, cả lớp đứng nhìn, và Tuấn không bao giờ quay lại lớp nữa. Đó là lý do bạn học y. Bạn thiếp đi trong phòng trực. | Đám đông dễ đứng nhìn, gọi đích danh thì người ta làm |
| 4. Tỉnh dậy | 1:20–1:50 | Tiếng trống trường. Bảng đen, áo trắng, chiếc điện thoại cũ trong cặp, tờ lịch tháng 9/2012. Tuấn ở bàn trên quay xuống trêu bạn. **Còn 30 ngày** đến giờ kiểm tra chạy bền. | Chi tiết đời sống năm 2012 đúng thời |
| 5. Luật chơi | 1:50–2:00 | Thân 16 tuổi, óc bác sĩ 30 tuổi, không bằng cấp, không ai tin. Luật lật cho vui: bộ óc bác sĩ nhưng quên sạch toán lớp 10. | — |
| 6a. Máu cam | 2:00–3:20 | **Còn 28 ngày.** Bạn cùng lớp chảy máu cam, cả lớp bảo ngửa cổ; bạn bảo cúi về trước, bóp cánh mũi. Thắng nhỏ: cả lớp gọi bạn là "Bác sĩ". Cô Hạnh gọi lên bảng giải phương trình — bạn đứng hình. "Lo học toán đi đã." | Chảy máu cam: cúi người về trước, bóp phần mềm của mũi, không ngửa cổ |
| 6b. Cảnh báo Tuấn | 3:20–4:40 | **Còn 21 ngày.** Bạn nhớ Tuấn từng choáng sau một trận bóng, và có người chú mất sớm. Bạn bảo Tuấn đi khám tim. Tuấn cười: "Tớ khỏe như trâu." Mẹ Tuấn: "Con lo học đi." Lần bị gạt đi đau nhất. | Ngất hoặc choáng khi gắng sức, đau ngực khi chạy, người nhà đột tử khi còn trẻ: cần khám tim |
| 6c. Căng tin | 4:40–6:00 | **Còn 14 ngày.** Một bạn nữ bị bỏng nước sôi; cô căng tin định bôi kem đánh răng; bạn giữ tay bạn ấy dưới vòi nước mát. Thầy Bình nhìn thấy. Bạn xin cho Tuấn miễn chạy: "Không có giấy bác sĩ thì chạy như mọi người." Bạn chính là bác sĩ, mà không viết được tờ giấy nào. | Bỏng: làm mát dưới vòi nước mát khoảng 20 phút; không bôi kem đánh răng, nước mắm, đá |
| 6d. Đội ép tim | 6:00–7:20 | **Còn 7 ngày.** Bạn lập đội Hùng, Lan, Minh, tập ép tim lên gối trong giờ ra chơi. Bản đồ sân trường: đường chạy, cổng, đường xe vào; ai gọi 115, ai ra cổng đón xe, ai đổi tay mỗi hai phút. **Còn 1 ngày:** bạn xin Tuấn đừng chạy. Tuấn: "Mai tớ phải thắng cậu." | Ép tim: giữa ngực, sâu khoảng 5–6 cm, 100–120 lần mỗi phút, đổi người khoảng hai phút một lần; gọi 115 |
| 7. Cao trào | 7:20–8:50 | Giờ chạy bền. Vòng thứ ba, Tuấn gục. **Lặp đúng cảnh mở đầu**, rồi đi tiếp: cả đội làm đúng kế hoạch, tổng đài 115 hướng dẫn qua loa ngoài, thầy Bình chạy tới thay tay. Xe cấp cứu đến, nhân viên y tế sốc điện, tim Tuấn đập lại. | Máy sốc tim, ép tim không ngừng tới khi đội cấp cứu tiếp quản |
| 8. Giải tỏa | 8:50–9:20 | Bệnh viện: Tuấn mở mắt, được chữa đúng bệnh tim (G1 chọn bệnh cho đúng). Mẹ Tuấn nắm tay bạn. Tuần sau, cả trường học ép tim. Tùy chọn kết: bạn tỉnh dậy ở phòng trực năm 2026, điện thoại có tin nhắn của Tuấn. | — |
| 9. Dữ kiện thật | 9:20–9:50 | "Ngoài đời thật…": 3–4 dữ kiện có mã `[F#]` (mục 6). | Số liệu chính thức |
| 10. Câu hỏi | 9:50–10:00 | *"Nếu được quay lại năm lớp 10 với bộ óc của nghề bạn đang học, bạn sẽ sửa chuyện gì?"* | — |

**Đoạn mở mẫu** (nhịp 1–2, 126 âm tiết, máy đếm; khoảng 30 giây):

> Bạn mười sáu tuổi, đang quỳ trên đường chạy của sân trường. Trước mặt bạn, Tuấn nằm ngửa, không cử động. Cả lớp đứng thành vòng tròn. Có đứa hét: "Tạt nước vào mặt nó!" Có đứa kêu: "Nó còn thở kìa!" Không. Đó không phải là thở. Lần trước, bạn cũng đứng trong vòng tròn này, và chỉ biết nhìn. Lần này, bạn đặt hai bàn tay lên giữa ngực Tuấn và hét: "Hùng, gọi 115! Lan, ra cổng đón xe!"
> Giả sử bạn được quay lại năm lớp mười với bộ óc của một bác sĩ cấp cứu. Đến cuối video, bạn sẽ hiểu vì sao vài phút của một cậu học sinh lại quan trọng hơn cả chiếc xe cấp cứu.

**Câu đáng kể lại** (`rules.md` 6.5): *"Thở ngáp không phải là thở. Thấy bạn gục mà thở kiểu đó: gọi 115 và ép tim ngay."* (G1 kiểm cách nói).

**Ai gửi cho ai** (`rules.md` 8.3.1): học sinh gửi nhóm lớp ("lớp mình ai biết ép tim?"); bố mẹ gửi con; giáo viên thể dục gửi đồng nghiệp.

## 3. Khán giả của tập này

- **Ai xem:** học sinh THCS–THPT và người trẻ 13–24 tuổi (hồ sơ kênh), người thích truyện "trọng sinh"; bố mẹ có con đi học.
- **Họ đã biết gì:** có nghe nói "hô hấp nhân tạo" nhưng không biết làm. Nhiều người tưởng người gục còn thở là ổn, hay nghĩ phải đợi xe cấp cứu.
- **Sau khi xem, họ sẽ:** nhận ra ngừng tim, dám gọi 115 và ép tim; rủ bạn đi học sơ cứu; gửi video cho nhóm lớp.

## 4. Thông điệp cốt lõi (1 câu)

> Thấy người gục mà không thở bình thường: gọi 115 và ép tim ngay. Vài phút đầu tiên nằm trong tay những người đứng gần nhất.

## 5. Phong cách

- **Giọng điệu:** hồi hộp ở mở lạnh và cao trào; hóm nhẹ ở luật lật (quên toán) và các tình huống giữa; lắng ở giải tỏa. Không bi lụy.
- **Hình:** chibi 2D trong cảnh 3D (`rules.md` mục 1), mỗi cảnh một góc máy.
  - Nền mới, khoảng 8 nơi: phòng cấp cứu 2026, phòng trực, lớp học 2012, sân trường + đường chạy, căng tin, cổng trường, nhà Tuấn, phòng bệnh. Mỗi nơi 2–3 góc, tổng khoảng 20–25 ảnh nền.
  - Khoảng 30–40 tư thế nhân vật, vẽ bằng Codex sau G3.
- **Dựng bằng mã:**
  - lịch đếm ngày ("Còn 30 ngày");
  - bản đồ kế hoạch sân trường (khuôn `battle_map`);
  - thẻ "BƯỚC 1–2–3";
  - đồng hồ nhịp ép tim;
  - thẻ dữ kiện thật (`stat_callout`).
- **Âm thanh:**
  - trống trường, tiếng còi thể dục;
  - nhịp đếm ép tim (khớp 100–120 lần/phút), còi xe cấp cứu;
  - tiếng máy theo dõi nhịp tim ở bệnh viện.
  - Nhạc đổi ở: tỉnh dậy, cao trào, dữ kiện thật.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 5.000 lượt xem (`rules.md` mục 0). Đo giữ chân ở phút 1 và phút 5, lượt từ đề xuất. Là mục tiêu để làm, không phải lời hứa.
- **Đúng sự thật:**
  - Truyện là giả định, nhân vật hư cấu; người dẫn nói rõ "giả sử".
  - Mọi thao tác sơ cứu trong truyện đúng hướng dẫn chính thức. Người xem có thể làm theo, nên sai một chi tiết là lỗi nặng.
  - Không nói "chắc chắn cứu được". Không nêu tên bệnh viện thật hay vụ việc có thật.
- **An toàn hình:**
  - "Lần trước" của Tuấn kể bằng lời và hình biểu tượng: chiếc ghế trống, băng đô đỏ trên bàn.
  - Không hình người chết, không máu.
  - Cảnh ép tim vẽ đúng tư thế (tay chồng, tay thẳng, giữa ngực).
- **Không chép kênh mẫu** (luật kiểu phim mục 6): không lũ lụt, không người bố, không cược bóng đá; không nhân vật đầu tròn đen áo cam; không dịch câu cửa miệng của họ.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Nguồn cần đọc |
|---|---|
| Thở ngáp sau ngừng tim không phải thở bình thường → bắt đầu ép tim | Hướng dẫn hồi sinh tim phổi của Hội Tim mạch Hoa Kỳ (AHA), Hội đồng Hồi sức châu Âu (ERC), Bộ Y tế Việt Nam |
| Ép tim: vị trí, độ sâu 5–6 cm, nhịp 100–120 lần/phút, đổi người mỗi ~2 phút, không dừng tới khi đội cấp cứu tiếp quản | AHA, ERC, Bộ Y tế / Hội Chữ thập đỏ Việt Nam |
| Người xung quanh ép tim ngay làm cơ hội sống tăng bao nhiêu lần; mỗi phút chậm thì giảm bao nhiêu | AHA, ERC (số cụ thể, năm) |
| Tổng đài 115 hướng dẫn ép tim qua điện thoại ở Việt Nam có không | Trung tâm Cấp cứu 115 |
| Ngừng tim đột ngột ở người trẻ khi gắng sức: nguyên nhân hay gặp, dấu hiệu cảnh báo (ngất khi gắng sức, đau ngực, người nhà đột tử trẻ) | AHA/ACC, tài liệu tim mạch Việt Nam |
| Máu cam: cúi về trước, bóp phần mềm của mũi bao lâu | NHS, Hội Chữ thập đỏ |
| Bỏng nước sôi: làm mát bao lâu, vì sao không bôi kem đánh răng, nước mắm, đá | NHS, Hội Chữ thập đỏ, Bộ Y tế |
| Gọi đích danh từng người khi cấp cứu (hiện tượng người ngoài cuộc) | Tài liệu tâm lý học / hướng dẫn sơ cứu |
| Máy sốc tim tự động (AED) ở trường học Việt Nam phổ biến tới đâu | Báo chí, Bộ Y tế |
| Giờ chạy bền ở môn Thể dục lớp 10: cự ly, cách kiểm tra (đúng năm 2012) | Chương trình Thể dục THPT |
| Chi tiết đời sống học sinh năm 2012 (điện thoại, đồ dùng, trường lớp) | Báo, ảnh tư liệu |
| Lời thật của ≥ 3 video cùng dạng: IMPOSIVERSO (MILITAR, video nổ đầu tiên — đã có phụ đề), một kênh tiếng Anh cùng dạng, 1–2 video sơ cứu tiếng Việt nhiều lượt xem | `rules.md` 7.1 — họ mở bằng gì, ta khác ở đâu |
| Người Việt tìm bằng chữ gì ("ép tim", "hô hấp nhân tạo", "trọng sinh") | Cho từ khóa và tiêu đề G5 |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** câu hỏi ở nhịp 10. Bình luận ghim (`rules.md` 7.5, hai phe đều có lý): ví dụ *"Có nên bắt buộc mọi học sinh cấp 3 học ép tim trước khi tốt nghiệp không? 👇"* (G5 chốt).
- **Video liên quan:** Short trích đoạn mở trỏ về video này; video này trỏ về ep46 (ôn thi) nếu đã đăng.

## 8. Câu hỏi mở (hỏi sau, không cần trả lời khi duyệt G0)

- **Giọng đọc:** 10 phút cần khoảng 10.800 ký tự ElevenLabs. Còn 8.254 ký tự tới 6/1/2027, nên không đủ cho cả tập. Hỏi chủ kênh sau G2. Các cách:
  - chủ kênh tự thu (Claude khuyên dùng cách này cho kiểu phim này);
  - đợi gia hạn ngày 6/1/2027;
  - mua thêm ký tự;
  - dùng ElevenCreative, nửa giá tới 31/12, cần đăng nhập lại qua `/mcp`.
- **Kết có quay về năm 2026 không** (tin nhắn của Tuấn): G2 viết cả hai bản để chủ kênh chọn.
