---
ep_id: ep40_can_chi_nam_sinh
file: 00_input_brief
gate: G0
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"ok\" — trả lời câu hỏi \"Anh/chị có duyệt G0 bản ý tưởng ep40 (mẹo tính can chi năm sinh, khoảng 33 giây, với 5 điểm khác luật kênh ở trên) để tôi bắt đầu nghiên cứu không?\"; gồm 5 điểm lệch luật kênh cho riêng tập này (ngoài ngách lịch sử, không chibi, gọi người xem là \"bạn\", khung mẹo thay khung 5 đoạn, câu 1 là điều bất ngờ thay chuyện hỏng)."
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 33     # rules.md mục 3 (20–65 giây): hai bảng (10 can, 12 con giáp) + một ví dụ cần 30–35 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null                # khung mẹo riêng (mục 0), không mượn DNA kể chuyện
char_ref: null              # không chibi: chữ số dựng bằng mã (mục 0)
topic: "Mẹo tính can chi năm sinh: can là chữ số cuối của năm (4 Giáp … 3 Quý), con giáp đếm từ năm Tý gần nhất (1996, 2008, 2020); sinh trước Tết tính theo năm trước"
main_keyword: "cách tính can chi năm sinh"   # phụ: năm sinh tuổi con gì, tính tuổi âm lịch, 12 con giáp, thiên can địa chi, Tết Đinh Mùi 2027
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep40_can_chi_nam_sinh

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep40_can_chi_nam_sinh G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-17: *"OK làm can chi năm sinh và phần trăm đảo ngược"* — chọn chủ đề #1 trong `research/2026-12-17_20-chu-de-meo-30-giay.md`.

## 0. Cần biết trước khi duyệt

- **Một mẹo, dùng ngay cho chính mình:** biết năm sinh là biết can chi.
  - **Can = chữ số cuối của năm sinh:** 4 Giáp, 5 Ất, 6 Bính, 7 Đinh, 8 Mậu, 9 Kỷ, 0 Canh, 1 Tân, 2 Nhâm, 3 Quý.
  - **Con giáp = đếm từ năm Tý gần nhất.** Năm Tý cứ 12 năm một lần: 1984, 1996, **2008**, **2020**. Ví dụ 2010: từ 2008 (Tý) đếm thêm hai → Sửu, Dần; số cuối 0 là Canh → **Canh Dần**.
  - Máy đã kiểm cách tính này với 14 năm có can chi đã biết (1984 Giáp Tý … 2027 Đinh Mùi): khớp cả 14.
- **Đúng dịp:** Tết Đinh Mùi là ngày 6/2/2027 (G1 kiểm). Dịp Tết ai cũng hỏi "năm nay tuổi gì, mình tuổi gì".
- **Dài khoảng 30–35 giây** (`rules.md` mục 3: 20–65 giây). Lý do: có hai bảng (10 can, 12 con giáp) và một ví dụ; ngắn hơn thì không kịp đọc ví dụ.
- **Hình:** chữ số và bảng dựng bằng mã (như tập 142857, luôn đúng chữ); 12 con giáp vẽ **một tờ** (1–2 lượt vẽ). Con Mão vẽ là **con mèo**, đúng 12 con giáp Việt Nam và hợp tên kênh.
- **Không nói tử vi:** không mệnh, không hợp màu, hợp tuổi, vận hạn. Chỉ tính lịch.
- **Điểm yếu so với mục tiêu 100.000 lượt:** video tiếng Việt cùng mẹo tính nhiều nhất là 157 nghìn (dài 66 giây, 2020); có video cùng ý chỉ được 50 lượt. Đề tài có người tìm, nhưng thắng hay thua là ở câu mở và cách trình bày.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Mẹo đời sống (lịch can chi), như ep26, ep32, ep33 |
| `rules.md` mục 1: chibi 2D trong cảnh 3D | Chữ số và bảng dựng bằng mã; một tờ 12 con giáp |
| `rules.md` mục 4: người kể ngôi thứ ba, không gọi người xem | Gọi người xem là **"bạn"**, rủ tự tính năm sinh của mình (như ep33) |
| `rules.md` mục 5: khung kể 5 đoạn | Khung mẹo: câu mở → can → con giáp → một ví dụ → câu đáng kể lại |
| `rules.md` 6.4.1: câu 1 = ai/cái gì + chuyện hỏng hoặc trái khoáy | Câu 1 nói cái cụ thể (số cuối năm sinh) + điều bất ngờ (đủ để biết tuổi Giáp hay Ất); không có "chuyện hỏng" vì là tập dạy mẹo |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Nhìn năm sinh, làm sao biết ngay can chi mà không cần tra?
- **Góc tiếp cận riêng:** video cùng đề tài phần lớn là tử vi (mệnh, màu hợp, tuổi hợp) hoặc bài giảng dài 1–2 phút. Tập này chỉ đưa **một cách tính**, có bảng để **dừng hình tra năm của mình**, và nói rõ chuyện sinh trước Tết.
- **Điểm neo:** "tuổi Tý, tuổi Mão", "năm Giáp Thìn", "Tết Đinh Mùi" — ai cũng nghe hằng năm.
- **Câu 1 — cái gì + chuyện gì bất ngờ:** *"Chỉ cần số cuối năm sinh, bạn biết ngay mình tuổi Giáp hay tuổi Ất."*
- **Câu 2 — đi tiếp:** *"Số cuối bốn là Giáp, năm là Ất…"* (vào mẹo ngay, không bối cảnh)
- **Câu đáng kể lại:** *"Số cuối năm sinh là can; con giáp thì đếm từ năm Tý gần nhất."*
- **Điều mới đem thử** (`rules.md` 7.4): **người xem tự tra năm sinh của chính mình** — bảng đứng đủ lâu để dừng hình. Đo bằng lượt xem lại và bình luận.

### Bản kể thử (G2 viết lại cho đúng nhịp đọc; 129 âm tiết, ước 34 giây)

> Chỉ cần số cuối năm sinh, bạn biết ngay mình tuổi Giáp hay tuổi Ất.
>
> Số cuối bốn là Giáp, năm là Ất, sáu Bính, bảy Đinh, tám Mậu, chín Kỷ, không Canh, một Tân, hai Nhâm, ba Quý.
>
> Còn con giáp: nhớ năm 2020 là năm Tý. Cứ mười hai năm lại về Tý: 2008, 1996.
>
> Sinh năm 2010? Từ năm Tý 2008 đếm thêm hai: Sửu, Dần. Số cuối không là Canh. Canh Dần.
>
> Sinh trước Tết thì tính theo năm trước.
>
> Số cuối năm sinh là can; con giáp thì đếm từ năm Tý gần nhất.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Số cuối năm sinh → tuổi Giáp hay Ất | Số "2004" lớn, chữ số **4** sáng lên, bay thành chữ **GIÁP** |
| Can | 10 chữ số cuối → 10 can | Dải 10 ô 0–9, mỗi ô sáng theo nhịp đọc; đứng lại cả bảng |
| Con giáp | Năm Tý: 2020, 2008, 1996 | Vòng 12 con giáp, Tý ở đỉnh; ba năm Tý xếp dọc |
| Ví dụ | 2010 → Canh Dần | Kim chỉ trên vòng chạy từ Tý hai nấc tới Dần; số 0 sáng → Canh |
| Lưu ý | Sinh trước Tết | Lịch tháng 1–2 với chữ "Tết" |
| Kết | Câu đáng kể lại | Cả hai bảng cùng hiện, đứng yên để chụp màn hình |

## 3. Khán giả của tập này

- **Ai xem:** người 13–24 tuổi và cả gia đình dịp Tết; ai từng phải hỏi "mình tuổi gì".
- **Sau khi xem, họ sẽ:** tự tính can chi của mình và người nhà, chụp bảng, gắn thẻ bạn bè.

## 4. Thông điệp cốt lõi (1 câu)

> Số cuối năm sinh là can; con giáp thì đếm từ năm Tý gần nhất.

## 5. Phong cách

- **Giọng điệu:** vui, nhanh, như bạn chỉ mẹo; chậm lại ở ví dụ.
- **Hình:** nền giấy sáng, chữ số to; tờ 12 con giáp vẽ cùng một nét (Codex, kèm ảnh tham chiếu của kênh), con Mão là con mèo.
- **Giọng đọc:** Tony Hoang (giọng kênh).
- **Âm thanh:** tiếng "tách" khi ô sáng, tiếng lăn của vòng con giáp; nhạc vui nhẹ.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); đo thêm bình luận, chia sẻ và lưu trên 1.000 lượt xem. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-17):
  - "Tính nhẩm tuổi của 1 người" (Toán Thầy Kiên, 66 giây) **157 nghìn lượt, 559 bình luận**; "Tính năm âm lịch" (111 giây) 72 nghìn, 238 bình luận. Tỷ lệ bình luận rất cao: người xem ghi năm sinh của mình.
  - Video tử vi "sinh năm 1988 tuổi gì, mệnh gì" mỗi video 220–240 nghìn lượt: nhu cầu "năm sinh tuổi gì" lớn (tập này không làm tử vi).
- **Đúng lịch:** năm can chi đổi vào Tết Nguyên đán, nên người sinh tháng 1–2 trước Tết tính theo năm trước — lời đọc bắt buộc có câu này.
- **Lúc đăng:** trước Tết Đinh Mùi, khoảng tháng 1/2027; theo `rules.md` mục 6.2 (chờ kênh nguội, không đăng hai Short một ngày). Không đăng cùng ngày với ep41.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| 10 thiên can, 12 địa chi, chu kỳ 60 năm | Từ điển, sách lịch |
| Can theo chữ số cuối: 0 Canh, 1 Tân, 2 Nhâm, 3 Quý, 4 Giáp, 5 Ất, 6 Bính, 7 Đinh, 8 Mậu, 9 Kỷ | Máy đã kiểm 14 năm; G1 lấy nguồn |
| Năm Tý: 1984, 1996, 2008, 2020 (2020 Canh Tý) | Như trên |
| Năm can chi tính từ Tết Nguyên đán | Lịch âm Việt Nam |
| 12 con giáp Việt Nam có Mão là Mèo (Trung Quốc là Thỏ) | Nguồn văn hóa |
| Tết Đinh Mùi: 6/2/2027 | Lịch vạn niên, Viện Hàn lâm/lịch chính thức |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (`rules.md` 7.5, hai cách đều đúng): "Đếm từ năm Tý gần nhất hay chia 12 lấy số dư: cách nào bạn tính nhanh hơn? 👇"
- **Video liên quan:** ep33 (con số 142857), khi đã đăng.

## 8. Câu hỏi mở

- Có nên thêm một câu "Ở Việt Nam, năm Mão là năm con Mèo" (gắn tên kênh) không — G2 thử, quá 35 giây thì bỏ.
- Lời đọc có đọc hết 10 can hay chỉ đọc 2–3 can rồi để bảng trên hình — G2 chọn theo nhịp đọc thử.
