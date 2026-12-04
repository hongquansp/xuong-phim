---
ep_id: ep08_nhu_nguyet_nam_quoc_son_ha
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-01
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep08 bằng lời 2026-12-01 (Claude ghi): 'Làm về trận Như Nguyệt đi, nó gắn liền với bài thơ nam quốc sơn hà. Uỷ quyền toàn bộ nhé'."
created: 2026-12-01
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 65     # như ep05/ep07 (qua mốc 1 phút cho TikTok)
sample_url: null
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json   # DNA "đường ray" — nghịch lý một nhân vật (ep02–ep05)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # cần bảng vai thời Lý (mục 5 dưới)
topic: "Năm 1075–1077, Lý Thường Kiệt đem quân đánh sang đất Tống trước để phá thế chuẩn bị xâm lược, rồi chặn đại quân Tống ở phòng tuyến sông Như Nguyệt; tục truyền giữa trận, bài thơ 'Nam quốc sơn hà' vang lên trong đền thờ thần sông — bài thơ ấy do ai viết, vang lên thật hay là truyền thuyết, và cuộc chiến kết thúc ra sao"
main_keyword: "Nam quốc sơn hà"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 3.84       # đo thật ep07 (atempo 1.1)
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep08_nhu_nguyet_nam_quoc_son_ha · Trận Như Nguyệt & bài thơ Nam quốc sơn hà

> **Claude điền** theo yêu cầu và **ủy quyền toàn bộ tập** của chủ kênh ngày 2026-12-01 (nguyên văn ở `gate_notes`).
> Tập lịch sử tiếp theo của chuỗi (thời Lý, thế kỷ 11 — nằm giữa ep07 Âu Lạc và ep02 Bạch Đằng 1288).
> Áp dụng bài học ep02–ep07: **luật 1 giây đầu** (chữ hook đọc được ngay khung 0, **tối đa 2 dòng**, không đè mặt nhân vật, `kicker` tên nhân vật); chú thích dài ngắt dòng chủ động theo cụm; ảnh do `agy` vẽ, **hết hạn mức thì dùng Codex** (mục 3 `PROJECT_RULES.md`).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02, Antigravity — model mạnh nhất đang có) → kịch bản, mượn nhịp DNA `dna_kechuyen_nghichly_nhanvat_short` (đã chạy tốt ở ep02, ep04).

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Câu hỏi trung tâm:** Lý Thường Kiệt giữ nước bằng cách nào — đánh sang đất địch trước, chặn giặc ở một con sông, và (tục truyền) một bài thơ đọc trong đền lúc nửa đêm?
- **Góc kể đề xuất (khung 5 chặng của DNA — chốt sau nghiên cứu):**
  - *Hành động tưởng sai (mở):* "Để giữ nước, Lý Thường Kiệt lại đem quân đánh sang nước Tống trước." (nếu sử liệu xác nhận đúng mức).
  - *Bối cảnh / phe kia:* nhà Tống đang tích trữ binh lương sát biên giới để đánh Đại Việt; Lý Thường Kiệt đánh Khâm, Liêm, Ung châu để phá thế chuẩn bị đó.
  - *Căng thẳng:* năm 1077 đại quân Tống kéo sang báo thù, dồn tới bờ bắc sông Như Nguyệt.
  - *Cơ chế:* phòng tuyến sông Như Nguyệt + (nhãn **TỤC TRUYỀN**) đêm khuya trong đền thờ thần sông vang lên bài thơ "Nam quốc sơn hà" — quân ta phấn chấn (cách hiểu "chiến tranh tâm lý" chỉ dùng nếu có nhà nghiên cứu nói vậy).
  - *Cú lật cuối (chọn sau nghiên cứu):* (a) đang thắng thế, chính Lý Thường Kiệt chủ động đề nghị giảng hòa để quân Tống rút về; hoặc (b) bài thơ được gọi là "bản tuyên ngôn độc lập đầu tiên", nhưng đến nay vẫn chưa chắc ai là tác giả.
- **Hook đề xuất:** "Để giữ nước, Lý Thường Kiệt đánh sang nước Tống trước."
- **Tài liệu sẵn có** (gợi ý nguồn cho skill 02, chưa kiểm): *Đại Việt sử ký toàn thư* (Bản kỷ, kỷ nhà Lý — Thánh Tông/Nhân Tông, năm Ất Mão 1075 → Đinh Tỵ 1077); *Việt sử lược*; *Việt điện u linh* (thần Trương Hống, Trương Hát); *Tống sử* (Quách Quỳ, Triệu Tiết); bài "Phạt Tống lộ bố văn"; nghiên cứu về tác giả và văn bản "Nam quốc sơn hà" (các dị bản, tranh luận Lý Thường Kiệt / khuyết danh / gắn với năm 981).

## 3. Khán giả của tập này

- **Ai xem:** như ep02–ep07 (dữ liệu ep02: nam, 35–44 tuổi, Việt Nam). Ai cũng thuộc "Nam quốc sơn hà Nam đế cư" từ lớp 7, nhưng ít người biết bài thơ gắn với trận nào, ai viết, và Lý Thường Kiệt từng đánh sang đất Tống trước.
- **Sau khi xem, họ sẽ:** hiểu chiến lược "đánh trước để giữ" và phòng tuyến Như Nguyệt; phân biệt được phần sử chép với phần "tục truyền" quanh bài thơ; muốn xem tiếp chuỗi.

## 4. Thông điệp cốt lõi (1 câu)

> Lý Thường Kiệt giữ nước bằng cả gươm lẫn chữ: đánh trước khi giặc kịp đánh, và giữ sông bằng một bài thơ.

**Các điểm skill 02 PHẢI kiểm chứng:**
1. **Tiên phát chế nhân 1075–1076:** Lý Thường Kiệt đánh những châu nào của Tống (Khâm, Liêm, Ung), khi nào, mục đích (phá kho lương, căn cứ chuẩn bị xâm lược); câu "ngồi yên đợi giặc không bằng đem quân ra trước chặn mũi nhọn của giặc" (hay tương tự) do sách nào chép, nguyên văn bản dịch; "Phạt Tống lộ bố văn" nói gì.
2. **Cuộc kháng chiến 1077:** chỉ huy phía Tống (Quách Quỳ, Triệu Tiết…), thời điểm quân Tống tới sông Như Nguyệt; quân số các nguồn chép (nếu lệch → ghi đủ, kịch bản không nêu số); các trận chính (quân Tống vượt sông, bị đánh bật; trận Phú Lương / thủy quân) — chỉ khẳng định điều có nguồn.
3. **Phòng tuyến sông Như Nguyệt:** sông nào ngày nay (sông Cầu), đoạn nào, kè/lũy/cọc ra sao; chiều dài phòng tuyến nếu có nguồn.
4. **Bài thơ — nguồn và tác giả:** nguyên văn Hán Việt (4 câu) và các dị bản; nguồn chép sớm nhất (*Việt điện u linh*? gắn với năm 981 thời Lê Hoàn hay 1077?); *Toàn thư* chép thế nào (có chữ "tục truyền" không), đền nào (thần Trương Hống, Trương Hát?); các giả thuyết tác giả (Lý Thường Kiệt / khuyết danh / sư Pháp Thuận…) và ai là người đề xuất; cách gọi "bản tuyên ngôn độc lập đầu tiên" xuất phát từ đâu.
5. **Bản dịch thơ:** bản dịch phổ biến trong sách giáo khoa là của ai, còn bản quyền không. Kịch bản ưu tiên đọc **nguyên văn Hán Việt** (văn bản cổ, tự do sử dụng) và tự diễn nghĩa bằng lời của kênh.
6. **Kết cục:** ai đề nghị giảng hòa, quân Tống rút khi nào; số phận vùng đất Quảng Nguyên/Tống chiếm (sau đó trả lại năm nào) — chỉ nêu điều có nguồn.
7. **Lý Thường Kiệt:** năm sinh–mất, chức vụ năm 1075–1077 (Thái úy?), tuổi lúc đó; các chi tiết tiểu sử khác chỉ ghi nếu có nguồn chắc.
8. **Phục trang:** quân Đại Việt thời Lý và quân Tống thế kỷ 11 (mũ trụ, giáp, cờ) ở mức ước lệ — góp ý bảng vai mục 5.

## 5. Phong cách

- **Giọng điệu:** nhanh, hào hùng ở chặng đánh sang Tống; căng ở chặng quân Tống áp sát; chậm, huyền bí ở cảnh đền đêm và bài thơ; đọc nguyên văn bài thơ chậm, trang trọng. **Không gán lời thoại hư cấu cho nhân vật có thật** (chỉ dẫn câu sử chép); chi tiết "thần đọc thơ" luôn kèm "tục truyền" trong lời và nhãn **TỤC TRUYỀN** trên hình.
- **Phong cách hình ảnh:** STYLE_ANCHOR mục 7 `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn "Người Hạt Gạo".
- **Bảng vai thời Lý** *(Claude đề xuất — không trùng màu các tập trước; skill 02 kiểm độ hợp thời đại)*:
  - **Lý Thường Kiệt** (1075–1077, Thái úy, ngoài 50 tuổi): mũ trụ chóp nhọn **xanh lục sẫm** có tua đỏ son, giáp vảy **lục sẫm viền vàng hòe**, áo choàng nâu đất, kiếm; mặt nhẵn, điềm tĩnh, ánh mắt sắc. Khác Ngô Quyền (chàm), Trần Hưng Đạo (đỏ son), Đinh Bộ Lĩnh (vàng hòe), Quang Trung (đen than), Lê Lợi (khăn đỏ mận), An Dương Vương (đồng thau).
  - **Quân nhà Lý:** **khăn trắng ngà**, áo nẹp ngắn nâu đất viền lục sẫm, giáo, khiên mây; thủy quân trên thuyền chiến có mái chèo.
  - **Quân Tống:** quy ước xâm lược **xám thép + tím than**; **mũ trụ có hai tấm che tai xòe** (khác mũ tròn có chóp của quân Minh ep05, nón chóp quân Thanh ep04, mũ vuông quân Triệu ep07); tướng Tống: áo choàng tím than. Không phóng đại nét dân tộc; gọi "quân Tống", "tướng Tống".
  - **Đền thờ thần sông:** chỉ vẽ ngôi đền ven sông lúc nửa đêm, ánh đèn dầu, khói hương, bóng cây — **không nhân hóa thần thánh**, không vẽ mặt thần; "giọng đọc" thể hiện bằng ánh sáng/sóng âm cách điệu.
- **Chữ bài thơ:** hiện bằng Remotion (template `quote_card` hoặc chú thích), chữ quốc ngữ Hán Việt — **không** để AI vẽ chữ Hán hay chữ Việt vào ảnh.

## 6. Yêu cầu riêng & ràng buộc

- Không cảnh máu me: trận đánh chỉ thể hiện bằng cờ đổ, thuyền lật, quân tháo chạy, mưa tên; không xác người.
- Phân biệt rõ **sử chép** với **tục truyền** (lời đọc + nhãn `badge` TỤC TRUYỀN của `BrollFullscreen`).
- Không gọi chắc chắn Lý Thường Kiệt là tác giả bài thơ nếu nghiên cứu cho thấy còn tranh luận.
- Không dùng bản dịch thơ còn bản quyền; không chép nguyên văn sách giáo khoa hiện hành.
- Không vẽ giống tượng/tranh thờ Lý Thường Kiệt có thật; không dùng chữ "Tàu" hay lời lẽ miệt thị.
- Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp".
- Mở đầu: chữ hook đọc được ngay khung 0, tối đa 2 dòng + `kicker` "LÝ THƯỜNG KIỆT".

## 7. Lời kêu gọi (CTA) của tập

- Không CTA bằng lời; kết bằng hình ảnh đắt giá (như ep02–ep07).
- Sau khi đăng: gắn "Video liên quan" sang tập trước trong chuỗi.

## 8. Câu hỏi mở / điều đang phân vân

- Cú lật cuối: "giảng hòa khi đang thắng" (gần với ep05 Lê Lợi tha giặc — tránh lặp ý) hay "chưa chắc ai viết bài thơ" — nghiêng về phương án (b) nếu nguồn đủ chắc.
- Có nên dùng nhãn TRUYỀN THUYẾT/SỰ THẬT như ep07 cho riêng đoạn bài thơ (nhãn TỤC TRUYỀN) — đề xuất: có, chỉ ở 1–2 cảnh.
