---
ep_id: ep39_meo_nho_45_54_75
file: 00_input_brief
gate: G0
gate_status: review         # draft | review | approved | changes_requested
approved_by: null           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: null
gate_notes: ""
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 30     # rules.md mục 3 (từ 2026-12-17: 20–65 giây): một mẹo nghe một lần là nhớ, dài hơn thì người xem lướt
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null                # khung mẹo nhớ riêng (mục 0), không mượn DNA kể chuyện
char_ref: null              # không chibi: chữ số dựng bằng mã + tranh nhỏ dùng lại (mục 0)
topic: "Mẹo nhớ ba mốc 1945 – 1954 – 1975: 45 đảo hai chữ số thành 54 (sau 9 năm kháng chiến chống Pháp), 54 cộng 21 năm kháng chiến chống Mỹ thành 75"
main_keyword: "mẹo nhớ năm 1945 1954 1975"   # phụ: mẹo học lịch sử, ôn thi lịch sử 12, Cách mạng tháng Tám, Điện Biên Phủ, 30/4/1975
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep39_meo_nho_45_54_75

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep39_meo_nho_45_54_75 G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-17: *"OK thử hướng mẹo nhớ trước, làm 2 tập. Sửa luật cho phép làm short từ 20 đến 65 giây đi."*

## 0. Cần biết trước khi duyệt

- **Tập 2/2 của bài thử "Mẹo nhớ năm"** (tập 1: ep38, ba lần thắng Nguyên Mông). Cùng khuôn, cùng độ dài, để so số.
- **Một mẹo:** ba mốc lớn nhất thế kỷ 20 của Việt Nam **1945 – 1954 – 1975**: **45 đảo số thành 54**; rồi **54 cộng 21 năm thành 75**. Kèm hai con số dễ nhớ: **9 năm** kháng chiến chống Pháp, **21 năm** kháng chiến chống Mỹ.
- **Dài khoảng 30 giây** (luật mới `rules.md` mục 3).
- **Đề tài thế kỷ 20** — nhóm giữ người xem tốt nhất của kênh (`rules.md` 6.1, 6.3).
- **Hình:** chữ số dựng bằng mã trên nền vở ô ly; tranh nhỏ dùng lại của ep13, ep14, ep16 (Tô Vĩnh Diện, Điện Biên Phủ, Dinh Độc Lập) — gần như không tốn lượt vẽ.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho hai tập mẹo nhớ):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 1: chibi 2D trong cảnh 3D | Chữ số dựng bằng mã trên nền vở; tranh minh họa nhỏ dùng lại của tập cũ |
| `rules.md` mục 5: khung kể 5 đoạn | Khung **mẹo nhớ**: câu mở → từng năm một → đọc lại cả chuỗi |
| `rules.md` mục 2: tập trận đánh có bản đồ | Không bản đồ |
| `rules.md` 6.4.1: câu 1 = ai/cái gì + chuyện hỏng hoặc trái khoáy | Câu 1 gọi tên cái cụ thể (hai năm 1945 và 1954) + điều trái khoáy (chỉ là đảo hai chữ số); không có "chuyện hỏng" vì là tập dạy mẹo |
| `rules.md` 6.4.3: câu 2 không mở bằng năm | Giữ đúng: câu 2 mở bằng hành động (đảo số); con số là chính nội dung mẹo, không phải bối cảnh — AI soát kiểm ở G2 |


## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Làm sao không bao giờ nhầm 1945, 1954 và 1975?
- **Góc tiếp cận riêng:** video cùng đề tài là bài tóm tắt dài (0,3–1,5 triệu lượt). Chưa thấy Short nào chỉ ra **45 và 54 là cùng hai chữ số đảo chỗ**.
- **Điểm neo:** Cách mạng tháng Tám, Điện Biên Phủ, 30/4 — ai cũng học, ai cũng nghe.
- **Câu 1 — cái gì + chuyện gì bất ngờ:** *"Năm 1945 và năm 1954 chỉ là đảo hai chữ số."*
- **Câu 2 — đi tiếp:** *"Đảo một cái, từ Cách mạng tháng Tám sang chiến thắng Điện Biên Phủ."* (hành động đảo số; không mở bằng năm — `rules.md` 6.4.3)
- **Câu đáng kể lại:** *"Bốn lăm, đảo thành năm tư, cộng hai mốt thành bảy lăm."*
- **Điều mới đem thử:** như ep38 — **dạng mẹo nhớ ~30 giây**.

### Bản kể thử (G2 viết lại cho đúng nhịp; 91 âm tiết, ước 24 giây; G2 thêm một nhịp cho đủ khoảng 30 giây)

> Năm 1945 và năm 1954 chỉ là đảo hai chữ số.
>
> Đảo một cái, từ Cách mạng tháng Tám sang chiến thắng Điện Biên Phủ.
>
> Bốn lăm: Cách mạng tháng Tám thành công.
>
> Chín năm kháng chiến chống Pháp, tới năm tư: chiến thắng Điện Biên Phủ.
>
> Năm tư cộng hai mốt năm kháng chiến chống Mỹ: bảy lăm. Ba mươi tháng Tư, đất nước thống nhất.
>
> Bốn lăm, đảo thành năm tư, cộng hai mốt thành bảy lăm.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | 1945 và 1954 chỉ là đảo hai chữ số | Nền vở; thẻ "19 45", hai chữ số 4 và 5 **đổi chỗ** thành "19 54"; chữ lớn **MẸO NHỚ NĂM** |
| Câu 2 (3–7 s) | Đảo một cái: tháng Tám → Điện Biên Phủ | Hai tranh nhỏ trượt vào hai bên thẻ "45" và "54" |
| 1 | 45: Cách mạng tháng Tám | Tranh nhỏ: Hà Nội tháng Tám 1945 (vẽ mới hoặc dùng lại) |
| 2 | 54: Điện Biên Phủ, 9 năm | Tranh nhỏ dùng lại ep14; con số "+9" |
| 3 | 54 + 21 = 75, 30/4 | Phép cộng hiện từng vế; tranh nhỏ dùng lại ep16 (xe tăng ở Dinh Độc Lập) |
| Kết | Câu đáng kể lại | Cả chuỗi 45 → 54 → 75 trên vở, vòng về câu mở |

## 3. Khán giả của tập này

- **Ai xem:** học sinh 13–18 tuổi (lịch sử lớp 9, 12), sinh viên ôn thi; người hay nhầm 1954 với 1945.
- **Sau khi xem, họ sẽ:** nhớ chuỗi 45 → 54 → 75, lưu video, gửi bạn.

## 4. Thông điệp cốt lõi (1 câu)

> Ba mốc lớn nhất thế kỷ 20 của Việt Nam chỉ cần một mẹo: 45 đảo thành 54, cộng 21 thành 75.

## 5. Phong cách

- Như ep38: giọng vui, nhanh, chậm lại đúng lúc đổi số; nền vở ô ly; chữ số dựng bằng mã; tranh nhỏ trong khung giấy; Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem; đo chia sẻ và lưu trên 1.000 lượt xem. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-17): "Kiến thức chống liệt môn Lịch sử 12" 451 nghìn lượt; tóm tắt kháng chiến chống Pháp 1945–1954 307 nghìn; video dạy ghi nhớ 0,4–1,4 triệu. Short mẹo nhớ năm: chưa thấy.
- **Đúng sử, G1 kiểm:** "chín năm" kháng chiến chống Pháp thường tính từ 1945/1946 tới 1954 — lời đọc nói "chín năm kháng chiến" đúng cách gọi trong sách giáo khoa; 21 năm = 1954 → 1975.
- **Lúc đăng:** theo `rules.md` mục 6.2; không đăng cùng ngày với ep38.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Cách mạng tháng Tám thành công năm 1945; 2/9/1945 Quốc khánh | Sách giáo khoa Lịch sử 9, 12 |
| Chiến thắng Điện Biên Phủ 7/5/1954; "kháng chiến chín năm" chống Pháp | Như trên; ep14 đã có hồ sơ |
| 30/4/1975 giải phóng miền Nam, thống nhất đất nước; "21 năm" kháng chiến chống Mỹ (1954–1975) | Như trên; ep16 đã có hồ sơ |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (hai cách đều có lý): "Nhớ \"45 – 54 – 75\" bằng mẹo đảo số, hay nhớ bằng ngày lễ 2/9, 7/5, 30/4: cách nào bạn thấy dễ hơn? 👇"
- **Video liên quan:** ep14 (Điện Biên Phủ).

## 8. Câu hỏi mở

- Như ep38: loạt tên **"Mẹo nhớ năm"**; chưa đưa nhân vật mèo vào (chỉ đổi một thứ mỗi lần).
