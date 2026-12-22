---
ep_id: ep41_phan_tram_dao_nguoc
file: 00_input_brief
gate: G0
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"ok\" — trả lời câu hỏi \"Anh/chị có duyệt G0 bản ý tưởng ep41 (mẹo phần trăm đảo ngược, khoảng 25 giây, với 5 điểm khác luật kênh ở trên) để tôi bắt đầu nghiên cứu không?\"; gồm 5 điểm lệch luật kênh cho riêng tập này (ngoài ngách lịch sử, không chibi, gọi người xem là \"bạn\", khung mẹo thay khung 5 đoạn, câu 1 là câu đố thay chuyện hỏng)."
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 25     # rules.md mục 3 (20–65 giây): một mẹo, hai ví dụ; dài hơn thì người xem lướt
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null                # khung mẹo riêng (mục 0), không mượn DNA kể chuyện
char_ref: null              # không chibi: chữ số dựng bằng mã (mục 0)
topic: "Mẹo tính phần trăm đảo ngược: x% của y bằng y% của x (8% của 25 = 25% của 8 = 2), vì cả hai đều là x nhân y chia 100"
main_keyword: "mẹo tính phần trăm nhanh"   # phụ: tính nhẩm phần trăm, mẹo tính nhẩm, tính giảm giá nhanh, mẹo toán
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep41_phan_tram_dao_nguoc

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep41_phan_tram_dao_nguoc G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-17: *"OK làm can chi năm sinh và phần trăm đảo ngược"* — chọn chủ đề #2 trong `research/2026-12-17_20-chu-de-meo-30-giay.md`.

## 0. Cần biết trước khi duyệt

- **Một mẹo:** **x% của y bằng y% của x.** Phần trăm khó thì đảo hai số: 8% của 25 → 25% của 8 = một phần tư của 8 = **2**.
  - Vì sao đúng: cả hai đều là x nhân y rồi chia 100; nhân đổi chỗ vẫn bằng nhau.
  - Máy đã kiểm 7 ví dụ (8% của 25, 18% của 50, 6% của 50, 4% của 75, 16% của 25, 12% của 50, 36% của 25): khớp cả 7.
- **Dài khoảng 25 giây** (`rules.md` mục 3: 20–65 giây). Lý do: một mẹo, hai ví dụ; dài hơn thì người xem lướt.
- **Hình:** chỉ chữ số dựng bằng mã (như tập 142857): hai thẻ số **đổi chỗ** ngay trên màn hình. Không vẽ tranh, không tốn lượt vẽ.
- **Điểm yếu so với mục tiêu 100.000 lượt:** đã có một Short tiếng Việt có thể cùng mẹo đạt 801 nghìn lượt (Toán Cô Hiền, 2023; G1 đọc phụ đề để chắc). Người đã xem video đó sẽ thấy quen. Khác biệt của tập này: ví dụ đời thường (giảm giá, lãi tiết kiệm) và một câu giải thích vì sao đúng.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Mẹo tính nhẩm, như ep33 |
| `rules.md` mục 1: chibi 2D trong cảnh 3D | Chỉ chữ số dựng bằng mã |
| `rules.md` mục 4: người kể ngôi thứ ba, không gọi người xem | Gọi người xem là **"bạn"**, đố người xem tính trước (như ep33) |
| `rules.md` mục 5: khung kể 5 đoạn | Khung mẹo: câu đố → đảo số → vì sao → ví dụ đời thường → câu đáng kể lại |
| `rules.md` 6.4.1: câu 1 = ai/cái gì + chuyện hỏng hoặc trái khoáy | Câu 1 là một phép tính cụ thể + điều trái khoáy (đừng tính, đảo lại); không có "chuyện hỏng" vì là tập dạy mẹo |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Gặp phần trăm khó (8%, 18%, 6%), làm sao tính nhẩm trong 2 giây?
- **Góc tiếp cận riêng:** video cùng mẹo chủ yếu là đố số khô. Tập này đặt mẹo vào **chỗ dùng thật**: giảm giá khi mua sắm cuối năm, lãi tiết kiệm.
- **Điểm neo:** ai cũng từng nhẩm "giảm bao nhiêu phần trăm, còn bao nhiêu tiền".
- **Câu 1 — cái gì + chuyện gì bất ngờ:** *"8% của 25 là bao nhiêu? Đừng tính, đảo hai số lại."*
- **Câu 2 — đi tiếp:** *"25% của 8, tức một phần tư của 8: bằng 2."*
- **Câu đáng kể lại:** *"x% của y bằng y% của x: phần trăm khó thì đảo lại."*
- **Điều mới đem thử** (`rules.md` 7.4): **đố trước** — ngừng khoảng 1 giây cho người xem tự nghĩ rồi mới giải.

### Bản kể thử (G2 viết lại cho đúng nhịp đọc; 73 âm tiết, ước 19 giây, cộng chỗ ngừng ≈ 22–25 giây)

> 8% của 25 là bao nhiêu? Đừng tính, đảo hai số lại.
>
> 25% của 8, tức một phần tư của 8: bằng 2.
>
> Đảo được vì 8 nhân 25 hay 25 nhân 8 đều như nhau.
>
> Thử nữa: 18% của 50, đảo thành 50% của 18, tức một nửa: 9.
>
> Phần trăm khó thì cứ đảo lại.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | 8% của 25? Đảo lại | "8% × 25" to giữa màn hình; ngừng 1 giây có đồng hồ nhỏ |
| Đảo | 25% của 8 = 2 | Hai thẻ "8" và "25" **bay đổi chỗ** (cảnh đáng nhớ nhất); "25%" → "¼" |
| Vì sao | 8 × 25 = 25 × 8 | Phép nhân hai chiều, chia 100 |
| Ví dụ | 18% của 50 → 50% của 18 = 9 | Thẻ giá "giảm 18%" trên món đồ 50 nghìn (vẽ bằng mã) |
| Kết | Câu đáng kể lại | Công thức x% của y = y% của x, đứng yên |

## 3. Khán giả của tập này

- **Ai xem:** học sinh, sinh viên, người đi làm — ai hay nhẩm giảm giá, tiền lãi.
- **Sau khi xem, họ sẽ:** thử ngay vài phép, đố bạn bè.

## 4. Thông điệp cốt lõi (1 câu)

> Phần trăm khó thì đảo hai số: x% của y bằng y% của x.

## 5. Phong cách

- **Giọng điệu:** vui, nhanh; ngừng đúng một nhịp sau câu đố.
- **Hình:** nền giấy sáng, chữ số to, thẻ số đổi chỗ có quỹ đạo rõ.
- **Giọng đọc:** Tony Hoang (giọng kênh).
- **Âm thanh:** tiếng tích tắc lúc ngừng, tiếng "vút" khi đổi chỗ, tiếng "ting" khi ra đáp số; nhạc vui nhẹ.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); đo thêm chia sẻ và lưu trên 1.000 lượt xem. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-17): "Tính phần trăm của phần trăm – CRAZY MATH TRICKS" (Toán Cô Hiền, 53 giây) **801 nghìn lượt, 9,5 nghìn thích**; "CRAZY math hack… Easy percentages trick" (Outschool, 30 giây, tiếng Anh) 240 nghìn.
- **Ví dụ đời thường phải đúng:** chỉ dùng phép tính, không nêu lãi suất ngân hàng hay chương trình giảm giá thật.
- **Lúc đăng:** theo `rules.md` mục 6.2; không đăng cùng ngày với ep40.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| x% của y = x·y/100 = y% của x | Tính chất giao hoán của phép nhân; máy đã kiểm 7 ví dụ |
| Lời thật của 3 video nhiều lượt nhất cùng mẹo | `rules.md` 7.1 — đọc phụ đề, ghi họ mở bằng gì, ta khác ở đâu |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (`rules.md` 7.5, hai cách đều có lý): "Gặp 8% của 25: bạn đảo số hay bấm máy tính cho chắc? 👇"
- **Video liên quan:** ep33 (con số 142857), khi đã đăng.

## 8. Câu hỏi mở

- Thêm ví dụ thứ ba (6% lãi của 50 triệu = 3 triệu) hay giữ hai ví dụ cho gọn — G2 quyết theo thời lượng.
