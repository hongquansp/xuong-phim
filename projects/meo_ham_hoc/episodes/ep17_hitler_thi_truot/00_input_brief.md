---
ep_id: ep17_hitler_thi_truot
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-08
gate_notes: "Chủ kênh gõ /approve ep17_hitler_thi_truot G0 (2026-12-08) — brief Claude điền theo ghi chú chủ kênh dán vào + lời chủ kênh \"Mở rộng nhé. Và video này làm theo hướng hài hước một chút. Trong video sẽ nhắc đến thế chiến thứ 2 và sẽ có vài cảnh về cuộc chiến này.\""
created: 2026-12-08
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # thời lượng mục tiêu (giây) — rules.md mục 3: Shorts của kênh 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Hitler hai lần thi trượt Học viện Mỹ thuật Viên (1907, 1908) — và vì sao bài thi trượt ấy không phải nguyên nhân của Thế chiến 2" # chủ đề tập này
main_keyword: "Hitler thi trượt" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep17_hitler_thi_truot

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep17_hitler_thi_truot G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.
>
> *Claude điền 2026-12-08 theo lời chủ kênh "Làm 1 short về chủ đề này" kèm đoạn ghi chú chủ kênh dán vào (Hitler thi trượt Học viện Mỹ thuật Viên 1907–1908, mượn hiệu ứng cánh bướm làm mồi rồi bẻ lái sang Thế chiến 1). Chỗ ghi "(đề xuất)" là Claude đề xuất — chủ kênh sửa thẳng vào file hoặc nói lại trước khi duyệt. Mọi chi tiết lịch sử trong đoạn ghi chú là đầu vào để G1 kiểm, chưa phải số liệu đã xác nhận.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Adolf Hitler hai lần thi trượt Học viện Mỹ thuật Viên (Áo) năm 1907 và 1908. Câu hỏi giữ người xem: *"Nếu năm ấy Hitler thi đỗ, liệu Thế chiến 2 có xảy ra?"* — và câu trả lời của sử học: không phải bài thi trượt, mà Thế chiến 1 và Hòa ước Versailles mới biến một họa sĩ thất nghiệp thành kẻ cầm đầu phát xít.
- **Góc tiếp cận riêng** (theo ghi chú chủ kênh dán vào + lời chủ kênh 2026-12-08 *"video này làm theo hướng hài hước một chút. Trong video sẽ nhắc đến thế chiến thứ 2 và sẽ có vài cảnh về cuộc chiến này"*; đề xuất — mọi chi tiết chờ kiểm ở G1): **mượn "hiệu ứng cánh bướm" làm mồi, kể hài hước phần thi trượt, rồi bẻ lái sang cuộc chiến thật.** Khung 5 đoạn (rules.md mục 5):
  1. **Mồi (0–3 giây):** một bài thi vẽ bị chấm trượt ở Viên năm 1907 — người trượt là Hitler; câu đùa quen thuộc trên mạng "giá mà ông ấy thi đỗ…".
  2. **Lần 1 — tháng 10/1907, 18 tuổi (hài):** hơn 100 thí sinh, lấy 28 người (G1 kiểm số); vẽ nhà cửa, phong cảnh khá nhưng vẽ người thì yếu — hội đồng chê "quá ít đầu người" (cái hài nằm ở bức tranh và lời chê, đúng theo nguồn).
  3. **Cánh cửa phụ đóng sập (hài):** hội đồng khuyên thi Trường Kiến trúc — nhưng ông đã bỏ học, không có bằng tốt nghiệp phổ thông (Matura) nên không được thi.
  4. **Lần 2 — tháng 10/1908 → Viên → Thế chiến 1:** thi lại còn tệ hơn, bị loại ngay từ vòng xét tranh; sống lay lắt ở nhà trọ rẻ tiền, vẽ tranh bưu thiếp bán, hấp thụ tư tưởng cực đoan; rồi Thế chiến 1, nước Đức thua trận và Hòa ước Versailles — giọng chuyển dần sang nghiêm.
  5. **Thế chiến 2 & bẻ lái (nghiêm túc):** vài cảnh về cuộc chiến (mục 6) và cái giá của nó (một con số từ G1); câu kết: hội đồng chấm đúng năng lực, một bài thi trượt không gây ra chiến tranh — chiến tranh đến từ những con người và lựa chọn sau đó, không phải từ một khoảnh khắc "giá như".
- **Tài liệu sẵn có:** đoạn ghi chú chủ kênh dán vào (2026-12-08). G1 ưu tiên nguồn học thuật và bảo tàng: tiểu sử Hitler của Ian Kershaw, Brigitte Hamann (*Hitler's Vienna*); Học viện Mỹ thuật Viên (Akademie der bildenden Künste Wien) — hồ sơ tuyển sinh, sổ ghi kết quả 1907; Encyclopaedia Britannica; Bảo tàng Tưởng niệm Holocaust Hoa Kỳ (USHMM); Bảo tàng Lịch sử Đức (DHM, LeMO).

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — học sinh THCS–THPT và người trẻ Việt Nam khoảng 13–24 tuổi thích lịch sử, xem Shorts trên điện thoại
- **Họ đã biết gì / chưa biết gì:** (đề xuất) nhiều người đã nghe câu đùa "giá mà Hitler thi đỗ mỹ thuật"; ít người biết ông trượt **hai lần**, lần hai bị loại ngay từ vòng xét tranh, từng được khuyên thi kiến trúc nhưng thiếu bằng phổ thông — và các nhà sử học không coi bài thi trượt là nguyên nhân của chiến tranh
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): (đề xuất) nhớ đúng câu chuyện thật thay cho meme; hiểu rằng chiến tranh có nguyên nhân lớn (Thế chiến 1, Versailles, khủng hoảng) chứ không do một khoảnh khắc "giá như"; muốn xem tiếp phần kể về Thế chiến

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Hitler trượt mỹ thuật hai lần — nhưng không phải bài thi trượt, mà Thế chiến 1 và Hòa ước Versailles mới mở đường cho Thế chiến 2.

## 5. Phong cách

- **Giọng điệu tập này** (chủ kênh 2026-12-08: *"làm theo hướng hài hước một chút"*): **hài hước ở 2/3 đầu, nghiêm ở 1/3 cuối.**
  - Phần thi trượt (đoạn 1–3, đầu đoạn 4): hài nhẹ kiểu châm biếm — chế giễu Hitler trẻ được (bức tranh người vẽ dở, vẻ tự tin rồi ngã ngửa trước bảng kết quả, cánh cửa kiến trúc đóng sập trước mặt), theo nếp kênh "hóm nhẹ với phe địch chủ quan"; cái hài phải bám đúng chi tiết G1, không bịa tình tiết.
  - Không làm Hitler thành nhân vật đáng thương hay đáng ngưỡng mộ; không hài với hội đồng chấm thi theo kiểu "lỗi của giám khảo".
  - Từ Thế chiến 1 trở đi giọng chuyển nghiêm, nhịp chậm lại; **tuyệt đối không đùa về chiến tranh, nạn nhân hay cái chết** — các cảnh Thế chiến 2 trang trọng.
- **Phong cách hình ảnh** (`style_anchor`): theo kinh thánh `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR + BACKGROUND_ANCHOR) — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy. Cần **tờ nhân vật mới**: chàng trai trẻ thường phục ở Viên 1907–1908 (áo khoác tối màu, cặp tranh), giám khảo/hội đồng chấm thi (người chung chung, không phải chân dung ai). Bối cảnh (đề xuất): tòa Học viện Mỹ thuật Viên cách điệu, phòng thi vẽ, tờ kết quả, cửa Trường Kiến trúc đóng, phòng trọ rẻ tiền, tranh bưu thiếp, chiến hào Thế chiến 1 cách điệu, phòng ký hòa ước. Mô típ xuyên suốt (đề xuất): **một con bướm** bay qua các cảnh — hiệu ứng cánh bướm — rồi đậu lại khi bẻ lái.
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Vài cảnh về Thế chiến 2** (chủ kênh 2026-12-08: *"sẽ có vài cảnh về cuộc chiến này"*; đề xuất 3–5 cảnh ở đoạn 5): (a) **bản đồ châu Âu kiểu sách giáo khoa** (rules.md mục 2, khuôn `battle_map`): mũi tên quân Đức tràn sang Ba Lan 1/9/1939 rồi lan khắp châu Âu — đề xuất phe phát xít màu xanh, Đồng minh màu đỏ, nhãn "Sơ đồ minh họa, không theo tỉ lệ", chỉ vẽ hướng tiến có trong G1; (b) xe tăng, máy bay cách điệu vượt biên giới; (c) thành phố đổ nát cách điệu, vắng người; (d) cảnh kết thúc chiến tranh 1945. Chỉ vẽ khí tài và bối cảnh, **không cảnh bắn giết, không xác người, không máu**; không vẽ trại tập trung.
- **Không biểu tượng Đức Quốc xã:** không chữ vạn, không cờ, quân phục SS, băng tay hay kiểu chào phát xít — kể cả ở các cảnh Thế chiến 2 (xe tăng, máy bay không vẽ phù hiệu chữ thập hay chữ vạn; nhận ra phe bằng màu mũi tên trên bản đồ và lời đọc). Hitler chỉ xuất hiện ở hình dáng thời trẻ (1907–1908); thời cầm quyền nếu cần thì chỉ là bóng đen xa, không đồng phục, không ria mép.
- **Người thật vẽ theo khuôn chung, không dựng hình giống mặt** (rules.md mục 1): Hitler trẻ nhận ra bằng lời đọc, chữ và đạo cụ (cặp tranh, giấy báo kết quả) — **không vẽ bộ ria mép bàn chải** hay kiểu tóc đặc trưng. Không chép tranh thật của Hitler; tranh trong video là tranh cách điệu chung chung (nhà cửa, phong cảnh).
- **Không biện hộ, không tôn vinh:** không khung "lỗi của hội đồng chấm thi", không gọi bài thi trượt là "sai lầm lớn nhất của nhân loại" (chủ kênh lưu ý: khán giả am hiểu lịch sử sẽ bắt bẻ); không nêu tên, không bêu riếu giám khảo. Cái giá của Thế chiến 2 nói bằng một câu ngắn, trang trọng, có số liệu từ G1, không hình ảnh thương vong.
- **Không máu, không cảnh thương vong**; chiến hào Thế chiến 1 và các cảnh Thế chiến 2 chỉ cách điệu, không bạo lực.
- **Chỗ các nguồn kể khác nhau** (số thí sinh/số đỗ năm 1907, lời nhận xét của hội đồng, lý do lần 2 bị loại, Hitler có thật sự được khuyên thi kiến trúc hay chỉ kể lại trong *Mein Kampf*): nói theo nguồn học thuật trong hồ sơ G1, nói rõ "theo lời ông kể lại sau này" khi chi tiết chỉ có từ hồi ký của Hitler. Không trích dẫn *Mein Kampf* nguyên văn.
- **YouTube:** chủ đề Hitler có thể bị giới hạn quảng cáo; giữ đúng khung giáo dục lịch sử như trên. Khai báo "Dành cho trẻ em": Không.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video** (dẫn sang video nào?): (đề xuất) cuối mô tả dùng câu đăng ký chung *"Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo!"* (bỏ cụm "chuỗi lịch sử Việt Nam" vì tập này là lịch sử thế giới); gắn link video dài về Thế chiến 1 / Hòa ước Versailles ở mô tả và bình luận ghim khi chủ kênh có video đó (mục 8).

## 8. Câu hỏi mở / điều đang phân vân

- ~~**Kênh:**~~ **Đã chốt** — chủ kênh 2026-12-08: *"Mở rộng nhé"* → tập ở **Mèo Ham Học**, kênh mở rộng sang lịch sử thế giới (hồ sơ kênh `project.json` vẫn ghi ngách "Lịch sử Việt Nam" — Claude đề xuất cập nhật trong Nhật ký `STATUS.md`, việc sửa hồ sơ cần chủ kênh duyệt lại P0).
- ~~**Thế chiến 2:**~~ **Đã chốt** — chủ kênh 2026-12-08: nhắc đến Thế chiến 2 và có vài cảnh về cuộc chiến (mục 6).
- **"Video dài" để nối sang:** ghi chú nhắc "cầu nối sang video dài của bạn" — xưởng chưa có tập nào về Thế chiến 1/2. Chưa có thì đoạn kết đứng một mình, chưa gắn link; khi có video dài thì thêm vào mô tả / bình luận ghim.
