---
ep_id: ep38_meo_nho_nguyen_mong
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
topic: "Mẹo nhớ năm ba lần đánh thắng quân Nguyên Mông: 1258 – 1285 – 1288 đọc thành \"năm tám, tám năm, tám tám\" (lần hai là lần một đảo hai số cuối; lần ba là năm trận Bạch Đằng 1288)"
main_keyword: "mẹo nhớ năm Nguyên Mông"   # phụ: ba lần kháng chiến chống quân Mông Nguyên, 1258 1285 1288, mẹo học lịch sử, ôn thi lịch sử
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep38_meo_nho_nguyen_mong

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep38_meo_nho_nguyen_mong G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-17: *"OK thử hướng mẹo nhớ trước, làm 2 tập. Sửa luật cho phép làm short từ 20 đến 65 giây đi."* — sau bản tư vấn: loạt sử thi chững ở 2,5–3,5 nghìn lượt; cả kênh kẹt trần 3–7 nghìn; video Rubik (học được ngay) vẫn tăng đều.

## 0. Cần biết trước khi duyệt

- **Đây là tập 1/2 của bài thử hướng "Mẹo nhớ năm"** (tập 2: ep39, mốc 1945 – 1954 – 1975). Hai tập cùng khuôn để so số với nhau và với các Short kể chuyện.
- **Một mẹo, một việc:** nhớ ba năm đánh thắng quân Nguyên Mông **1258 – 1285 – 1288** bằng nhịp *"năm tám – tám năm – tám tám"*: lần hai là lần một **đảo hai số cuối** (58 → 85), lần ba là **tám tám**.
- **Dài khoảng 30 giây** (luật mới `rules.md` mục 3: 20–65 giây). Lý do: một mẹo nghe một lần là nhớ; dài hơn thì người xem lướt.
- **Hình:** chữ số dựng bằng mã (như tập 142857 — luôn đúng số, không để AI vẽ số), trên nền **vở ô ly**; mỗi năm kèm một tranh nhỏ dùng lại từ các tập trước (Trần Hưng Đạo, cọc Bạch Đằng) — gần như không tốn lượt vẽ.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho hai tập mẹo nhớ):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 1: chibi 2D trong cảnh 3D | Chữ số dựng bằng mã trên nền vở; tranh minh họa nhỏ dùng lại của tập cũ |
| `rules.md` mục 5: khung kể 5 đoạn | Khung **mẹo nhớ**: câu mở → từng năm một → đọc lại cả nhịp → vòng lại câu mở |
| `rules.md` mục 2: tập trận đánh có bản đồ | Không bản đồ: tập dạy nhớ năm, không kể diễn biến trận |
| `rules.md` 6.4.1: câu 1 = ai/cái gì + chuyện hỏng hoặc trái khoáy | Câu 1 gọi tên cái cụ thể (ba lần thắng Nguyên Mông) + điều trái khoáy (cả ba năm gói trong một mẹo đảo số); không có "chuyện hỏng" vì là tập dạy mẹo |
| `rules.md` 6.4.3: câu 2 không mở bằng năm | Giữ đúng: câu 2 mở bằng hành động (đảo số); con số là chính nội dung mẹo, không phải bối cảnh — AI soát kiểm ở G2 |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Làm sao nhớ ngay, nhớ lâu ba năm đánh thắng quân Nguyên Mông?
- **Góc tiếp cận riêng:** video cùng đề tài trên YouTube là bài tóm tắt 10–35 phút (0,2–3,4 triệu lượt). Chưa thấy Short nào dạy **nhớ năm** bằng một mẹo. Người xem nhận được một thứ dùng ngay trong giờ kiểm tra → lý do để **lưu lại và gửi bạn**.
- **Điểm neo:** "ba lần đánh thắng quân Nguyên Mông", "Trần Hưng Đạo", "Bạch Đằng" — học sinh nào cũng đã học (lớp 7, lớp 10).
- **Câu 1 — cái gì + chuyện gì bất ngờ:** *"Ba lần thắng quân Nguyên Mông, nhớ năm chỉ bằng một mẹo đảo số."*
- **Câu 2 — đi tiếp:** *"Bí quyết là ba tiếng: năm tám, tám năm, tám tám."* (đưa luôn mẹo ở giây 3–7, rồi mới giải từng năm — đúng `rules.md` 6.4.3, không mở bằng năm hay bối cảnh)
- **Câu đáng kể lại:** *"Năm tám, tám năm, tám tám: ba lần thắng Nguyên Mông."*
- **Điều mới đem thử** (`rules.md` mục 7.4): **dạng mẹo nhớ ~30 giây**. Để biết loại "học được ngay" có được lưu, chia sẻ và đẩy xa hơn loại kể chuyện không (so chia sẻ trên 1.000 lượt xem với mức 0,29 hiện nay).

### Bản kể thử (G2 viết lại cho đúng nhịp đọc; 87 âm tiết, ước 23 giây; G2 thêm một nhịp, vd đọc lại cả chuỗi kèm năm đầy đủ, cho đủ khoảng 30 giây)

> Ba lần thắng quân Nguyên Mông, nhớ năm chỉ bằng một mẹo đảo số.
>
> Bí quyết là ba tiếng: năm tám, tám năm, tám tám.
>
> Năm tám: năm 1258, lần thứ nhất.
>
> Đảo hai số cuối thành tám năm: năm 1285, lần thứ hai.
>
> Rồi tám tám: năm 1288, Trần Hưng Đạo thắng lớn trên sông Bạch Đằng.
>
> Năm tám, tám năm, tám tám: ba lần thắng Nguyên Mông.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Ba lần thắng Nguyên Mông, nhớ năm bằng một mẹo đảo số | Nền vở ô ly; ba thẻ số "12__" xếp hàng, ô trống nhấp nháy; chữ lớn **MẸO NHỚ NĂM** |
| Câu 2 (3–7 s) | Bí quyết: năm tám, tám năm, tám tám | Ba thẻ "58 · 85 · 88" bật vào ba ô theo nhịp đọc |
| 1 | 58 → 1258, lần thứ nhất | Thẻ "58" phóng to, thêm "12" phía trước; tranh nhỏ thời Trần |
| 2 | Đảo hai số cuối → 85 → 1285 | Hai chữ số 5 và 8 **đổi chỗ** ngay trên màn hình (cảnh đáng nhớ nhất) |
| 3 | Tám tám → 1288, Bạch Đằng | Thẻ "88"; tranh nhỏ: cọc Bạch Đằng (dùng lại ep02/ep34) |
| Kết | Câu đáng kể lại (đọc lại một hơi), vòng về câu mở | Ba thẻ sáng lần lượt theo nhịp đọc; ba năm đầy đủ trên vở; chữ "LƯU LẠI ÔN THI" (G2 cân nhắc — luật 6.5 không cho lời kêu gọi trong lời đọc, chữ trên hình thì được) |

## 3. Khán giả của tập này

- **Ai xem:** học sinh 13–18 tuổi đang học lịch sử lớp 7, 10, 12; sinh viên ôn thi; người hay quên năm.
- **Đã biết:** có ba lần đánh thắng Nguyên Mông, Trần Hưng Đạo, Bạch Đằng. **Hay nhầm:** năm của từng lần.
- **Sau khi xem, họ sẽ:** đọc thuộc "năm tám, tám năm, tám tám", lưu video, gửi bạn cùng lớp.

## 4. Thông điệp cốt lõi (1 câu)

> Ba năm đánh thắng Nguyên Mông chỉ là một mẹo đảo số: 58, 85, 88.

## 5. Phong cách

- **Giọng điệu:** vui, nhanh, như bạn cùng lớp chỉ mẹo; chậm lại đúng lúc đảo số.
- **Hình:** nền vở ô ly, chữ số dựng bằng mã (thẻ số, đổi chỗ, sáng theo nhịp); tranh nhỏ trong khung giấy, dùng lại tranh sử thi của ep28/ep31/ep34/ep35 (đúng thời Trần).
- **Giọng đọc:** Tony Hoang (giọng kênh).
- **Âm thanh:** tiếng bút gõ, tiếng "tách" khi thẻ số vào ô, tiếng "vút" khi đổi số; nhạc vui nhẹ.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); đo thêm **chia sẻ và lưu** trên 1.000 lượt xem. Là mục tiêu để làm, không phải lời hứa.
- **Thời lượng:** khoảng 30 giây (luật mới, ghi lý do ở mục 0).
- **Bằng chứng có người xem** (YouTube, tra 2026-12-17): tóm tắt ba lần thắng Nguyên Mông 3,4 triệu lượt (35 phút); video dạy cách ghi nhớ 0,4–1,4 triệu lượt; "Bí kíp học giỏi lịch sử của thí sinh Olympia" (VTV3) 36 nghìn. Short mẹo nhớ năm: chưa thấy.
- **Điểm yếu, nói thẳng:** mẹo nhớ là nội dung dễ bị chép lại; kênh nhỏ khó giữ "bản quyền" ý tưởng. Tiêu đề và câu mở phải nói rõ lợi ích trong 2 giây, không thì người lướt không dừng.
- **Đúng sử:** lần ba là kháng chiến **1287–1288**; mẹo dùng **1288** = năm trận Bạch Đằng quyết định — lời đọc nói rõ "năm 1288, trận Bạch Đằng", không nói "lần ba chỉ diễn ra năm 1288". G1 kiểm lại.
- **Lúc đăng:** theo `rules.md` mục 6.2. ep38 và ep39 không đăng cùng ngày; cách nhau ít nhất một Short khác hoặc 2 ngày.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Kháng chiến chống quân Mông Cổ lần 1: năm 1258 (quân Mông Cổ vào cuối 1257, thua và rút đầu 1258) | Sách giáo khoa Lịch sử 7; *Đại Việt sử ký toàn thư* |
| Lần 2: năm 1285 | Như trên |
| Lần 3: 1287–1288; trận Bạch Đằng tháng 4/1288 | Như trên; ep02, ep34 đã có hồ sơ |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — (chữ trên hình "LƯU LẠI ÔN THI" do G2 quyết); bình luận ghim (`rules.md` 7.5, hai cách đều có lý): "Nhớ \"58 – 85 – 88\" hay đọc thẳng cả \"1258 – 1285 – 1288\": cách nào bạn nhớ lâu hơn? 👇"
- **Video liên quan:** ep02 (cọc Bạch Đằng).

## 8. Câu hỏi mở

- **Tên loạt:** đề xuất **"Mẹo nhớ năm"** — chữ nhỏ cố định ở góc mọi tập, để người xem nhận ra loạt.
- **Mèo:** chưa đưa nhân vật mèo dẫn chuyện vào tập thử (chỉ đổi một thứ mỗi lần — luật 7.4); nếu loạt lên, thử thêm mèo ở tập sau.
