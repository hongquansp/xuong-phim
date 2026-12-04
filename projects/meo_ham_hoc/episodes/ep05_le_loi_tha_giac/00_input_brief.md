---
ep_id: ep05_le_loi_tha_giac
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-11-29
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep05 bằng lời 2026-11-29 (Claude ghi): 'Làm tập tiếp theo về Lê Lợi tha giặc về nước, bạn vẫn được cấp full quyền cho đến khi xuất bản ra video nhé'. Đề tài = ý tưởng số 1 trong danh sách 10 ý tưởng 2026-11-28."
created: 2026-11-29
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 63     # hơi trên 60 s: TikTok chỉ tính thưởng video > 1 phút (ep03 60,3 s · ep04 61,4 s quá sát)
sample_url: null
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json   # DNA đường ray (đã dùng ep02–ep04)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # cần bảng vai thời Lê sơ (mục 5 dưới)
topic: "Năm 1427–1428, sau mười năm khởi nghĩa Lam Sơn và chiến thắng Chi Lăng – Xương Giang, Lê Lợi không giết quân Minh đầu hàng mà cho về nước, còn cấp thuyền, cấp ngựa (Bình Ngô đại cáo) — vì sao thắng rồi lại tha giặc, và cái tha đó đổi được gì"
main_keyword: "Lê Lợi tha quân Minh"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 4.0        # đo thật: ep02 3,95 · ep03 4,18 · ep04 ~3,9 (cùng giọng, atempo 1.1)
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep05_le_loi_tha_giac · Lê Lợi tha giặc về nước

> **Claude điền** theo ủy quyền toàn bộ của chủ kênh ngày 2026-11-29 (lời ủy quyền ghi nguyên văn ở `gate_notes`). Tập thứ tư của chuỗi lịch sử nhân vật (ep02 Bạch Đằng → ep03 Đinh Bộ Lĩnh → ep04 Tây Sơn → ep05 Lê Lợi).
> Áp dụng bài học số liệu ep02 (40,5% vuốt qua ở giây đầu): mở đầu theo **luật 1 giây đầu** của skill 05 — chữ hook đọc được ngay khung 0, nhãn tên "LÊ LỢI", chữ không đè mặt nhân vật.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02, Antigravity — Carbon high) → kịch bản, mượn nhịp DNA `dna_kechuyen_nghichly_nhanvat_short`.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Câu hỏi trung tâm:** Đánh mười năm mới thắng, vì sao Lê Lợi lại thả mấy vạn quân Minh về nước — còn cấp thuyền, cấp ngựa cho họ?
- **Góc kể (khung 5 chặng của DNA):**
  - *Hành động tưởng sai (mở):* "Thắng giặc rồi, Lê Lợi lại tặng giặc… thuyền và ngựa để về nhà."
  - *Bối cảnh / phe kia:* mười năm Lam Sơn; Chi Lăng – Xương Giang chặn đứng viện binh; Vương Thông bị vây ở thành Đông Quan, xin hàng.
  - *Căng thẳng:* nhiều người muốn trả thù cho những năm bị đô hộ (cần kiểm chứng ai nói gì) — Lê Lợi chọn tha.
  - *Cơ chế (cảnh không người):* giết hết thì nhà Minh có cớ đem quân báo thù → chiến tranh không dứt; tha và cho về → khép lại chiến tranh, "mở đường hiếu sinh", giữ sức dân.
  - *Cú lật cuối (đề xuất):* chính bài cáo khải hoàn kể lại — tướng giặc được tha "ra đến biển mà vẫn hồn bay phách lạc… về đến nước mà vẫn tim đập chân run" (dẫn nguyên văn bản dịch, nếu nghiên cứu xác nhận); hoặc kết bằng hệ quả hòa bình nếu sử liệu cho phép nói chắc.
- **Tài liệu sẵn có** (Claude tra sơ bộ 2026-11-28 — chưa phải nghiên cứu chính thức): *Bình Ngô đại cáo* (Nguyễn Trãi, 1428 — văn bản học ở lớp 10); Wikipedia "Lam Sơn uprising", "Bình Ngô đại cáo"; *Đại Việt sử ký toàn thư* (bản dịch trên Wikisource).

## 3. Khán giả của tập này

- **Ai xem:** như ep02–ep04 — người xem Shorts/TikTok Việt 16–35 tuổi (dữ liệu ep02: nam nhiều nhất, Việt Nam 99%); ai cũng đã học *Bình Ngô đại cáo* nhưng ít người để ý chi tiết "cấp thuyền, cấp ngựa cho giặc".
- **Sau khi xem, họ sẽ:** hiểu "tha giặc" là một nước cờ chiến lược để chấm dứt chiến tranh, không chỉ là lòng tốt; muốn xem tiếp chuỗi.

## 4. Thông điệp cốt lõi (1 câu)

> Lê Lợi tha giặc không phải vì mềm lòng, mà vì muốn chiến tranh kết thúc thật sự.

**Các điểm skill 02 PHẢI kiểm chứng:**
1. **Nguyên văn đoạn "thuyền – ngựa" trong *Bình Ngô đại cáo*** (bản dịch phổ biến trong sách giáo khoa — dịch giả là ai), kèm nguồn đọc được (Wikisource hoặc văn bản chính thức); Mã Kỳ, Phương Chính, Vương Thông, Mã Anh là ai.
2. **Chi Lăng – Xương Giang (cuối 1427):** Liễu Thăng tử trận ở đâu, khi nào; đạo Mộc Thạnh rút ra sao.
3. **Vương Thông xin hàng · Hội thề Đông Quan:** ngày (âm lịch + dương lịch), nội dung chính; quân Minh rút hết khỏi Đại Việt khi nào.
4. **Số quân Minh được cho về:** sử chép bao nhiêu (nếu các nguồn lệch → ghi rõ, kịch bản sẽ không nêu số).
5. **Có ai đòi giết/trả thù quân Minh không, và Lê Lợi đáp gì** — chỉ dùng nếu sử chép (ghi rõ sách, đoạn); không bịa lời thoại.
6. **Lý do tha:** sử liệu/nhà nghiên cứu giải thích thế nào (tránh báo thù, kết thúc chiến tranh, nhân nghĩa trong *Bình Ngô đại cáo*).
7. **Hệ quả:** sau 1428 nhà Minh có còn đem quân sang Đại Việt không (lưu ý sự kiện nhà Mạc năm 1540); Lê Lợi lên ngôi năm 1428 — chỉ khẳng định điều có nguồn.
8. **"Mười năm"** khởi nghĩa Lam Sơn: 1418 → 1427/1428.

## 5. Phong cách

- **Giọng điệu:** trầm hơn ep04 ở đoạn căng thẳng (nỗi đau mười năm), rồi lật ngược ở cơ chế; trang trọng với Lê Lợi và nhân vật có thật; **không gán lời thoại hư cấu cho nhân vật có thật** (chỉ dùng câu sử chép).
- **Phong cách hình ảnh:** STYLE_ANCHOR mục 7 `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn "Người Hạt Gạo".
- **Bảng vai thời Lê sơ** *(Claude quyết — không trùng màu các tập trước)*:
  - **Lê Lợi** (1427, Bình Định vương, trung niên): **khăn chít đầu và áo bào đỏ mận (đỏ son sẫm), viền vàng hòe, đai vàng**, râu đen ngắn; khác Trần Hưng Đạo (mũ trụ + giáp đỏ son tươi) ở khăn chít và tông sẫm; điềm tĩnh, nhân hậu mà uy nghiêm.
  - **Nghĩa quân Lam Sơn:** **khăn xanh chàm + áo nâu đất** (đội quân từ núi rừng) — khác khăn đỏ nhà Trần (ep02), khăn vàng nhà Đinh (ep03), khăn lục Tây Sơn (ep04).
  - **Nguyễn Trãi** (nếu xuất hiện — người viết *Bình Ngô đại cáo*): quan văn, khăn xếp đen, áo thụng xanh chàm, cuộn giấy và bút lông.
  - **Quân Minh:** **xám thép + tím than** (quy ước quân xâm lược); **mũ trụ tròn có chóp và tua đỏ ngắn** — khác nón chóp của quân Thanh (ep04); tướng Minh (Vương Thông): giáp xám thép, áo choàng tím than. **Không phóng đại nét dân tộc**; gọi "quân Minh", "tướng Minh", không dùng lời lẽ miệt thị.
- **Hình ảnh chủ đạo (đề xuất):** bến sông — quân Minh lục tục xuống thuyền, dắt ngựa về Bắc, Lê Lợi đứng trên bờ nhìn theo; tấm bản đồ đường rút về Bắc; cảnh cơ chế không người: cán cân "giết hết → chiến tranh nối dài" vs "cho về → hòa bình".

## 6. Yêu cầu riêng & ràng buộc

- Không cảnh máu me: Chi Lăng chỉ thể hiện bằng cờ giặc đổ, giặc tháo chạy; không vẽ cảnh xử tử.
- Không dùng truyền thuyết **trả gươm Hồ Gươm / Rùa vàng** (khác chủ đề, là truyền thuyết).
- Không vẽ giống tượng Lê Thái Tổ (Hồ Gươm, Lam Kinh) hay tranh thờ.
- Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp".
- Mở đầu: chữ hook đọc được ngay khung 0 + `kicker` "LÊ LỢI" (luật 1 giây đầu, skill 05).

## 7. Lời kêu gọi (CTA) của tập

- Không CTA bằng lời; kết bằng hình ảnh đắt giá (như ep02–ep04).

## 8. Câu hỏi mở / điều đang phân vân

- Kết bằng câu dẫn *Bình Ngô đại cáo* ("hồn bay phách lạc… tim đập chân run") hay bằng hệ quả hòa bình — chọn sau khi có nghiên cứu (ưu tiên điều có nguồn chắc chắn hơn).
