---
ep_id: ep25_meo_diep_vien_cia
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-12
gate_notes: ""
created: 2026-12-12
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "CIA dạy mèo làm gián điệp thời Chiến tranh Lạnh (dự án mèo nghe lén, hủy năm 1967), kể bằng một quyển học bạ"
main_keyword: "mèo gián điệp CIA" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: 2026-12-26    # đề xuất: thứ Bảy (xem mục 8)
---

# Brief đầu vào — ep25_meo_diep_vien_cia

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep25_meo_diep_vien_cia G0`.
> Claude viết brief theo lời chủ kênh 2026-12-12: *"Tư duy sáng tạo, ý tưởng và phong cách viral. Bạn suy nghĩ kỹ trước khi chọn 1 chủ đề tiếp theo giúp tôi"*, rồi *"Bạn tự chấm đi, k chờ GPT nữa"*. Sáu ý tưởng đã cân nhắc, cách chấm và nguồn: `research/2026-12-12_chu-de-ep25.md`.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** CIA đã dạy một con mèo làm gián điệp như thế nào, và kết quả ra sao?
- **Một sự kiện:** dự án nghe lén bằng mèo của CIA thời Chiến tranh Lạnh (thập niên 1960, hủy năm 1967), từ ca mổ gắn máy tới lần thử thật ở một công viên tại Washington.
- **Hình thức kể: học bạ.** Cả video là quyển học bạ của một "học viên" đặc biệt. Một góc màn hình là tờ học bạ, mỗi đoạn đóng dấu thêm một dòng: *Học phí · Môn nghe · Môn đi đúng đường · Kỷ luật · Thi tốt nghiệp · Nhận xét của nhà trường*. Ô nhận xét dùng **chính các câu trong bản ghi nhớ đã giải mật của CIA năm 1967**. Tắt học bạ đi thì lời kể vẫn hiểu được.
- **Câu mở:** *"CIA từng dạy một con mèo đi làm gián điệp. Học phí: cả chục triệu đô."*
  - **Điểm neo:** điệp viên CIA trong phim, và câu đùa ai nuôi mèo cũng biết: mèo là "hoàng thượng", người nuôi là "con sen".
  - **Hình khung 0:** một con mèo chibi nghiêm mặt, đeo tai nghe điệp viên, ngồi trên một quyển học bạ to có dấu "TUYỆT MẬT".
- **Kết quay vòng:** con mèo ngáp rồi bỏ đi giữa lúc đang được giao nhiệm vụ, nối về hình mở đầu.
- **Vì sao người xem sẽ gửi đi:** người nuôi mèo gửi cho nhau, kèm câu kiểu *"giống y con mèo nhà mày"*. Đây là thứ các Short trước của kênh còn thiếu: khoảng 8 lượt chia sẻ trên gần 25.000 lượt xem.

| Đoạn | Dòng trên học bạ | Người xem biết thêm điều gì |
|---|---|---|
| Mở | Học phí: cả chục triệu đô | CIA từng dạy mèo làm gián điệp |
| Vì sao là mèo | — | Chiến tranh Lạnh; mèo đi đâu cũng không ai để ý |
| Ca mổ (mặt cắt kiểu sơ đồ sinh học) | Môn nghe: Giỏi | Micro trong tai, máy phát sau gáy, ăng-ten luồn trong lông |
| Huấn luyện | Môn đi đúng đường: Yếu · Kỷ luật: đói, chán là bỏ việc | Phải gắn thêm dây để nó quên đói |
| **Thi tốt nghiệp** | **Đề bài: nghe lén hai người trên ghế đá** | **Thả mèo ra. Lặng.** |
| Hai bản kể | — | Taxi (lời một cựu nhân viên) · CIA bác · tháo máy, sống tới già |
| Nhận xét | "Thành tựu khoa học đáng nể" → "Không thực tế" | Câu thật trong bản ghi nhớ năm 1967 |
| Kết | — | Điều con sen nào cũng biết |

### Bản kể thử (chưa phải kịch bản, khoảng 215 âm tiết, ước 60–63 giây kể cả khoảng lặng; độ dài chốt ở G2)

> CIA từng dạy một con mèo đi làm gián điệp. Học phí: cả chục triệu đô.
>
> Thời Chiến tranh Lạnh, Mỹ muốn nghe lén người Liên Xô. Mà mèo thì lảng vảng ở đâu, cũng chẳng ai để ý.
>
> Họ mổ, gắn micro vào tai mèo, máy phát sau gáy, dây ăng-ten luồn trong bộ lông. Môn nghe: giỏi.
>
> Môn đi đúng đường: yếu. Đói là bỏ việc. Chán cũng bỏ việc. Thấy gì lạ là đi theo. Kỹ thuật viên phải gắn thêm một sợi dây, để nó quên cơn đói.
>
> Ngày thi tốt nghiệp. Đề bài: lại gần hai người đàn ông trên ghế đá công viên ở Washington, nghe xem họ nói gì. Thả mèo ra. Và… *(lặng)*
>
> Một cựu nhân viên CIA kể: chưa tới nơi, con mèo đã bị taxi tông. CIA thì nói: không phải vậy. Một người khác kể: máy được tháo ra, con mèo sống vui tới già.
>
> Năm 1967, nhà trường ghi nhận xét: "Một thành tựu khoa học đáng nể. Những người làm dự án đáng làm gương cho các nhà khoa học tiên phong." Kết luận: "Không thực tế."
>
> Cả chục triệu đô, để biết điều mà con sen nào cũng biết: hoàng thượng… không nhận lệnh của ai.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi lướt Shorts, nhất là người nuôi mèo hoặc mê mèo, kể cả người không mê sử.
- **Đã biết:** CIA là tình báo Mỹ, mèo không bao giờ nghe lời. **Chưa biết:** CIA từng thật sự bỏ cả chục triệu đô để thử.
- **Sau khi xem, họ sẽ:** gửi cho bạn nuôi mèo; bình luận kể chuyện "hoàng thượng" nhà mình.

## 4. Thông điệp cốt lõi (1 câu)

> Cơ quan tình báo mạnh nhất thế giới cũng không bắt được một con mèo nghe lời.

## 5. Phong cách

- **Giọng điệu:** tỉnh bơ như cô giáo đọc học bạ cuối kỳ; lặng hẳn lúc thả mèo; câu cuối nói chậm.
- **Hình:** phong cách chung của kênh (chibi 2D trong cảnh 3D). Nhân vật chính là một con mèo chibi, giữ một màu lông suốt tập. Người của CIA chỉ là nhân viên mặc vest không rõ mặt.
- **Hình giải thích chính:** mặt cắt con mèo kiểu sơ đồ sách sinh học: micro, máy phát, dây ăng-ten. Sạch sẽ, không máu, không dao kéo.
- **Học bạ:** tự thiết kế, giống sổ học bạ của học sinh Việt Nam; điểm và nhận xét đóng dấu đỏ.
- **Nhịp:** mỗi cảnh 3–5 giây khi có điều cần hiểu; cảnh thả mèo là cảnh dài nhất.
- **Âm thanh:** tiếng đóng dấu, tiếng bút; nhạc kiểu phim điệp viên nhưng nhỏ và vui; tắt hẳn khi thả mèo; còi xe ở xa, không có tiếng va chạm.
- **Giọng đọc:** một người kể, Tony Hoang (giọng của kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Không phải sử Việt Nam** (giống ep17, ep24): neo vào tiếng lóng "con sen – hoàng thượng" của người Việt nuôi mèo.
- **Con vật:** không máu, không cảnh mổ thật, không cảnh tai nạn. Chuyện taxi chỉ kể bằng lời, hình là chiếc ghế đá trống. Cười cái kế hoạch của CIA, không cười con mèo bị đau.
- **Không logo, không cờ, không phù hiệu:** không vẽ huy hiệu CIA, cờ Mỹ hay cờ Liên Xô. Chữ "CIA" chỉ có trong lời đọc và chữ do máy dựng.
- **Người thật:** cựu nhân viên CIA và người phát ngôn chỉ là hình bóng, không vẽ giống mặt; lời của họ lấy từ nguồn, không thêm.
- **Số tiền:** các nguồn lệch nhau (10–20 triệu đô) → chỉ nói "cả chục triệu đô".
- **Không có thẻ "nhớ nhanh"**: đợt thử 3 tập đã đủ, đang chờ số liệu.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Hoàng thượng nhà bạn có chịu nghe lệnh ai không? 👇"
- **Video liên quan:** —

## 8. Câu hỏi mở

- **Ngày đăng:** đề xuất thứ Bảy 26/12/2026. Nếu bỏ tập Noel (ep23) thì xe tăng (ep24) đăng 24/12, tập này 26/12.
- **Phải kiểm ở G1:** nguyên văn câu người phát ngôn CIA bác chuyện taxi; nơi và năm thử thật (Washington, 1966 mới có một nguồn); dự án kéo dài bao lâu; chuyện gắn thêm dây để mèo quên đói.
- **Làm thành loạt "Mèo trong lịch sử"?** Tùy số liệu tập này: còn có con mèo đầu tiên bay vào vũ trụ (Pháp, 1963), con mèo trên tàu chiến được tặng huân chương (1949). Chưa tra kỹ.
