---
ep_id: ep45_so_1089
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-20
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-20): \"Duyệt G0, làm tiếp đi\" — trả lời câu hỏi \"Anh/chị có duyệt G0 cho brief tập ep45 (file 00_input_brief.md: chuyện cá cược rửa bát, mẹo 1089, khoảng 30 giây, không thêm cú lật) để tôi bắt đầu bước nghiên cứu G1 không?\"; gồm 1 điểm lệch luật kênh ở mục 0 (toán vui ngoài ngách lịch sử); không thêm cú lật (mục 8)."
created: 2026-12-20
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 30     # rules.md mục 3 (20–65 giây) + 8.1.5 (~30 giây): một trò, ba lần thử; dài hơn thì người xem lướt
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json # mượn nhịp kể nhanh của ep42 (rules.md mục 8)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Cậu bé cá với bố: đoán trúng số bố sắp tính thì bố rửa bát cả tuần. Mẹo 1089: số ba chữ số (đầu và cuối hơn kém nhau ít nhất 2), đảo ngược, lấy lớn trừ bé, đảo kết quả rồi cộng — luôn ra 1089"
main_keyword: "ảo thuật toán học"   # phụ: con số 1089, mẹo toán vui, trò đoán số, ảo thuật với con số
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 5.6        # đọc nhanh như ep42: tts_speed 1.2 + audio_sync --tempo 1.25 (đo ở ep42: 5,6 âm tiết/giây)
tts_speed: 1.2              # tốc độ máy đọc (tối đa 1,2); ghép thêm audio_sync --tempo 1.25
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep45_so_1089

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep45_so_1089 G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-20: *"Làm chủ đề số 1089 trước đi"*, chọn chủ đề #2 trong `research/2026-12-20_20-chu-de-moi-tu-kenh-nuoc-ngoai.md`.

## 0. Cần biết trước khi duyệt

- **Một trò, kể thành chuyện ~30 giây:** cậu bé cá với bố, bố làm một phép tính với số tự chọn, kết quả đúng con số cậu bé viết sẵn. Bố thử số khác, anh trai thử, vẫn ra số ấy. Bố rửa bát.
- **Trò 1089** (máy đã kiểm cả 900 số có ba chữ số):
  - Nghĩ một số ba chữ số, **chữ số đầu và cuối hơn kém nhau ít nhất 2** (vd 742).
  - Đảo ngược (247). Lấy số lớn trừ số bé (495). Đảo kết quả (594) rồi cộng hai số (495 + 594).
  - Luôn ra **1089**: đúng với cả 640 số thỏa điều kiện.
  - Phép trừ chỉ có thể ra 8 số (198, 297, 396, 495, 594, 693, 792, 891), và số nào đảo rồi cộng cũng bằng 1089.
  - Nếu đầu và cuối chỉ hơn kém nhau 1 thì hiệu là 99, phải viết thành 099 mới ra 1089. Vì vậy lời đọc nói "ít nhất hai" cho khỏi rắc rối. Đầu và cuối bằng nhau thì hiệu bằng 0, trò hỏng.
- **Theo `rules.md` mục 8** (bài học ep42):
  - Giữ: câu 1 có người trao, phần thưởng và thử thách; dồn số thật nhanh ở giây 3–8; bên thua lộ rõ trước giây 10; đọc nhanh; chữ "Chuyện minh họa".
  - **Điều mới đem thử** (8.2.5, `rules.md` 7.4): **người xem cùng chơi và cuối video được hỏi bằng một con số.** Số hiện to từng bước để người xem dừng hình làm theo. Câu cuối "ra số mấy?". Khung cuối giống khung đầu để xem lại.
  - Cú lật thêm (8.2.3): để tập sau thử, trừ khi anh/chị muốn thêm ngay (mục 8).
- **Hình:** dùng lại gia đình chibi của ep42 (bố, cậu bé, anh trai) và nền phòng khách. Chữ số trên tờ giấy dựng bằng mã như ep41. Vẽ mới bằng Codex sau G3: khoảng 1 tờ tư thế (cậu bé úp tờ giấy, bố cầm bút tính, bố há hốc, bố đeo tạp dề rửa bát) và 1 nền bồn rửa bát.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-20):
  - Mẹo 1089: Howcast 974 nghìn lượt; Clear Physics **481 nghìn lượt sau 20 ngày** (đăng 30/11/2026, đang lên); một Short 43 giây 55 nghìn.
  - Cùng loại "ảo thuật toán học đoán số": MindYourDecisions 10,3 triệu (trò khác, bảng 4×4), Helpful DIY 1,8 triệu; tiếng Việt 38–598 nghìn.
  - Bản tiếng Việt riêng về 1089: dưới 2 nghìn lượt, gần như còn trống.
- **Điểm yếu so với mục tiêu 100.000 lượt (nói thẳng):**
  1. Bằng chứng của riêng mẹo 1089 chỉ khoảng 1 triệu lượt, kém câu đố qua cầu (24,4 triệu). Hôm nay tôi đã đính chính lỗi ghi 10,3 triệu trong danh sách.
  2. Trừ nhẩm số ba chữ số hơi khó, nhiều người phải dừng hình hoặc lấy giấy.
  3. Một số người đã biết trò này từ lớp học.
  - Bù lại: tập này rẻ, chắc đúng, và đúng thứ ep42 thiếu: người xem tự làm được và bình luận bằng một con số.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Toán vui, như ep33, ep41, ep42 |

Các điểm khác đều theo luật kênh: câu 1 là lời cá cược (`rules.md` 8.1.1), câu cuối hỏi người xem (8.2.4), nhân vật chibi (mục 1), một giọng kể (mục 4).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Mượn nhịp kể nhanh của DNA ep42 (`dna_ref`).

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Sao ai nghĩ số nào cũng ra đúng một con số?
- **Góc tiếp cận riêng:** video nước ngoài dạy trò này bằng bảng và phấn. Tập này kể thành **một ván cá cược trong nhà**: thua thì rửa bát. Người xem chơi cùng bố.
- **Điểm neo:** ai cũng từng bị bạn bè đố "nghĩ một số đi".
- **Câu 1 — ai/cái gì + phần thưởng + thử thách** (8.1.1): *"Cậu bé cá với bố: đoán trúng số bố sắp tính thì bố rửa bát cả tuần."*
- **Câu 2 — sự việc đi tiếp:** *"Bố nghĩ một số ba chữ số, đầu với cuối cách nhau ít nhất hai."*
- **Câu đáng kể lại** (6.5): *"Đảo, trừ, đảo, cộng: số nào cũng ra một nghìn không trăm tám mươi chín."*
- **Ai gửi cho ai** (8.3.1): con đố bố mẹ (đúng vai trong video), học sinh đố bạn cùng lớp, bố mẹ gửi cho con làm trò ảo thuật.

### Bản kể thử

G2 viết lại cho đúng nhịp đọc. Bản này 106 âm tiết, khoảng 19 giây lời ở 5,6 âm tiết/giây. Cộng các chỗ giữ hình cho người xem nhìn số, tổng khoảng 28–32 giây.

> Cậu bé cá với bố: đoán trúng số bố sắp tính thì bố rửa bát cả tuần.
>
> Bố nghĩ một số ba chữ số, đầu với cuối cách nhau ít nhất hai.
>
> Đảo ngược. Lấy số lớn trừ số bé. Đảo kết quả rồi cộng lại.
>
> Một nghìn không trăm tám mươi chín. Cậu lật tờ giấy: đúng số ấy.
>
> Bố không tin, thử số khác: vẫn thế. Anh trai thử: vẫn thế.
>
> Bố đeo tạp dề rửa bát cả tuần.
>
> Đảo, trừ, đảo, cộng: số nào cũng ra một nghìn không trăm tám mươi chín.
>
> Còn bạn, thử số của bạn đi: ra số mấy?

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Lời cá cược | Khung 0: cậu bé **úp tờ giấy xuống bàn**, bố cầm bút nhíu mày; chữ nhỏ "Chuyện minh họa" |
| Làm theo (3–10 s) | 742 → 247 → 495 → 594 → 1089 | Từng số hiện to trên tờ giấy của bố, mỗi bước giữ đủ lâu để dừng hình làm theo |
| Bên thua lộ (~10 s) | Cậu lật tờ giấy: 1089 | Tờ giấy lật, số 1089 sáng lên; bố há hốc |
| Thử lại (10–18 s) | Bố thử 913, anh trai thử 581: vẫn 1089 | Cắt nhanh dần, mỗi lần chỉ hiện số đầu và 1089 |
| Bố thua (~18–21 s) | Bố rửa bát | Bố đeo tạp dề trước chồng bát, cậu bé cười (dài ≥ 2 giây, nổi nhất về hình và tiếng — `rules.md` mục 0) |
| Câu đáng kể lại (21–27 s) | Đảo, trừ, đảo, cộng | 8 hiệu có thể có (198…891) xếp hàng, dòng nào cũng thành 1089 — **cho thấy vì sao, không giảng** (8.2.2) |
| Câu cuối (27–30 s) | "Ra số mấy?" | Khung cuối quay về tờ giấy úp trên bàn, giống khung đầu để xem lại |

## 3. Khán giả của tập này

- **Ai xem:** học sinh 10–18 tuổi thích đố bạn; bố mẹ. ep42 cho thấy nhóm xem nhiều nhất là nam 35–44 tuổi (`research/2026-12-20_bai-hoc-ep42-meo-nho.md`).
- **Họ đã biết gì:** trừ, cộng số ba chữ số. Một số người đã biết trò 1089.
- **Sau khi xem, họ sẽ:** thử ngay với số của mình, ghi kết quả vào bình luận, rồi đố người khác.

## 4. Thông điệp cốt lõi (1 câu)

> Đảo, trừ, đảo, cộng: số ba chữ số nào cũng ra 1089.

## 5. Phong cách

- **Giọng điệu:** vui, nhanh, hơi tinh nghịch; ngừng một nhịp trước khi lật tờ giấy.
- **Hình:** chibi 2D trong cảnh 3D (`rules.md` mục 1), dùng lại tờ nhân vật ep42. Chữ số viết tay to trên tờ giấy, dựng bằng mã.
- **Giọng đọc:** Tony Hoang, đọc nhanh như ep42.
- **Âm thanh:** tiếng bút sột soạt khi tính, tiếng "ting" mỗi lần ra 1089, trống dồn trước khi lật giấy, tiếng bát đĩa ở cảnh rửa bát. Nhạc vui nhẹ, dùng lại nhạc của ep42.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Đo thêm thích, bình luận, chia sẻ trên 1.000 lượt xem ở mốc 48 giờ (`rules.md` 8.4); mốc so sánh là ep42: 3,2 · 0,03 · 0. Là mục tiêu để làm, không phải lời hứa.
- **Đúng sự thật:** gia đình cậu bé là chuyện minh họa hư cấu. Trò toán học đúng với mọi số thỏa điều kiện (máy đã kiểm).
- **Lúc đăng:** theo `rules.md` 6.2: kênh dưới ~50 lượt/giờ trong 3 giờ liền; không cùng ngày với Short khác.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Trò 1089: điều kiện, 8 hiệu có thể có, vì sao luôn ra 1089 | Máy đã kiểm 900 số; G1 viết lời chứng minh ngắn cho mô tả video |
| Nguồn gốc trò 1089 (sách toán vui nào ghi sớm nhất) | Chỉ dùng trong mô tả nếu có nguồn chắc |
| Lời thật của 3 video cùng trò (Howcast, Clear Physics, Short 43 giây) | `rules.md` 7.1 — đọc phụ đề, ghi họ mở bằng gì, ta khác ở đâu |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** câu hỏi "ra số mấy?" (8.2.4). Bình luận ghim (`rules.md` 7.5, hai cách đều có lý): ví dụ "Bố trong video thua vì không biết mẹo hay vì quá tin vào may mắn? 👇" (G5 chốt).
- **Video liên quan:** ep33 (con số 142857) khi đã đăng, hoặc ep41 (mẹo phần trăm).

## 8. Câu hỏi mở

- **Thêm cú lật ngay tập này không?** Ví dụ: hôm sau bố dùng chính trò này cá lại với anh trai và thắng. Mặc định không thêm, theo `rules.md` 8.2.5: mỗi tập chỉ thử một điều mới để biết điều gì có tác dụng.
- Số mẫu của bố (742) và hai số thử lại (913, 581): G2 có thể đổi cho dễ đọc. Mọi số đều phải có đầu và cuối hơn kém nhau ít nhất 2.
