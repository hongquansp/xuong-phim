---
ep_id: ep07_co_loa_my_chau
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-11-30
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep07 bằng lời 2026-11-30 (Claude ghi): 'Ủy quyền toàn bộ tập ep07 như ep05 nhé, ngoài ra gemini của tôi bị về lại pro rồi nên nếu cần tự điều chỉnh luôn nhé'. Đề tài theo yêu cầu: 'Hãy làm về thành Cổ Loa và trận chiến thời Mỵ Châu Trọng Thuỷ đi. Làm theo kiểu truyền thuyết - sự thật.'"
created: 2026-11-30
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 65     # 3 cặp truyền thuyết–sự thật cần hơi dài hơn ep05 (64,8 s); ep04 61,3 s vẫn được đẩy
sample_url: null
dna_ref: templates_dna/dna_khampha_doi_goc_nhin_short.json   # DNA "đổi góc nhìn": các vòng lặp đối lập — khớp khung truyền thuyết ↔ sự thật (lần đầu dùng trên kênh)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # cần bảng vai thời Âu Lạc (mục 5 dưới)
topic: "Thành Cổ Loa và cuộc chiến An Dương Vương – Triệu Đà qua chuyện Mỵ Châu – Trọng Thủy: tách từng chi tiết truyền thuyết (Rùa Vàng giúp xây thành, nỏ thần móng rùa, Trọng Thủy tráo lẫy) khỏi điều khảo cổ và sử sách xác nhận (ba vòng lũy Cổ Loa, kho mũi tên đồng, ghi chép cổ về cuộc hôn nhân và chiếc nỏ)"
main_keyword: "Mỵ Châu Trọng Thủy"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 4.0        # đo thật: ep02 3,95 · ep03 4,18 · ep04 ~3,9 (cùng giọng, atempo 1.1)
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep07_co_loa_my_chau · Cổ Loa & Mỵ Châu – Trọng Thủy: truyền thuyết và sự thật

> **Claude điền** theo yêu cầu của chủ kênh ngày 2026-11-30; chủ kênh **ủy quyền toàn bộ tập** cùng ngày (lời ủy quyền ghi nguyên văn ở `gate_notes`).
> Tập thứ sáu của chuỗi lịch sử (ep02 Bạch Đằng → ep03 Đinh Bộ Lĩnh → ep04 Tây Sơn → ep05 Lê Lợi → ep06 Điện Biên Phủ trên không). Đây là tập **sớm nhất về niên đại** trong chuỗi (Âu Lạc, khoảng thế kỷ 3 TCN).
> Áp dụng **luật 1 giây đầu** của skill 05: chữ hook đọc được ngay khung 0, có nhãn tên, chữ không đè mặt nhân vật.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02, Antigravity — Hydrogen high, gói Pro) → kịch bản, mượn nhịp DNA `dna_khampha_doi_goc_nhin_short`.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Câu hỏi trung tâm:** Trong chuyện nỏ thần và Mỵ Châu – Trọng Thủy, chi tiết nào là truyền thuyết, chi tiết nào khảo cổ và sử sách đã xác nhận?
- **Khung kể "TRUYỀN THUYẾT ↔ SỰ THẬT"** (mỗi cặp có nhãn chữ cố định trên màn hình để người xem nhận ra luật chơi từ cặp đầu, rồi tự đoán ở các cặp sau):
  - **Cặp 1 — Tòa thành.** *Truyền thuyết:* thành xây ngày nào đổ ngày ấy, Rùa Vàng hiện lên giúp mới xong. *Sự thật:* Cổ Loa có thật, là các vòng lũy đất còn dấu đến hôm nay (số vòng, chiều dài, niên đại theo khai quật: chờ kiểm chứng).
  - **Cặp 2 — Nỏ thần.** *Truyền thuyết:* móng Rùa Vàng làm lẫy, một phát bắn chết hàng trăm quân. *Sự thật:* người ta đào được rất nhiều mũi tên đồng ở Cổ Loa (số lượng, năm, nơi: chờ kiểm chứng). Có thể "phép màu" thật sự là khả năng làm vũ khí hàng loạt.
  - **Cặp 3 — Lẫy thần bị đánh tráo.** *Truyền thuyết:* Trọng Thủy lấy cắp móng rùa, Triệu Đà đánh lại thì Âu Lạc thua. *Sự thật:* cần kiểm xem sách cổ (kể cả sách Trung Quốc) có chép chuyện con trai Triệu Đà lấy con gái An Dương Vương rồi phá nỏ hay không. Nếu có, chuyện "gián điệp hôn nhân" đã được ghi lại từ rất sớm, không phải do đời sau bịa ra.
  - **Cú lật cuối (đề xuất, chọn sau nghiên cứu):** điều thật nhất còn lại ở Cổ Loa hôm nay. Ví dụ Am Bà Chúa thờ Mỵ Châu ngay trong thành (nếu xác nhận), tức người dân vẫn thờ cô gái mà truyền thuyết đổ lỗi. Hoặc kết bằng bài học của chính truyền thuyết ("giặc ở ngay sau lưng").
- **Hook đề xuất** (chỉ dùng khi nghiên cứu xác nhận con số): *"Nỏ thần bắn một phát chết trăm quân là truyền thuyết. Nhưng dưới đất Cổ Loa, người ta đào được [số] mũi tên đồng."*
- **Tài liệu sẵn có:** chưa tra. Gợi ý nguồn cho skill 02: *Đại Việt sử ký toàn thư* (Ngoại kỷ, kỷ nhà Thục, kèm lời bàn của Ngô Sĩ Liên); *Lĩnh Nam chích quái*, "Truyện Rùa Vàng"; *Thủy kinh chú* dẫn *Giao Châu ngoại vực ký*; *Sử ký* (Tư Mã Thiên), Nam Việt liệt truyện; công bố của Viện Khảo cổ học về khai quật Cổ Loa; trang của Ban quản lý di tích Cổ Loa.

## 3. Khán giả của tập này

- **Ai xem:** như ep02–ep05. Dữ liệu ep02: nam nhiều nhất, 35–44 tuổi, Việt Nam. Ai cũng đã học truyện "An Dương Vương và Mỵ Châu – Trọng Thủy" ở trường, nhưng ít người biết Cổ Loa còn lũy thật và đã có mũi tên đồng được đào lên.
- **Sau khi xem, họ sẽ:** tách được phần truyền thuyết khỏi phần lịch sử; thấy Âu Lạc là một nhà nước có thật, mạnh thật; muốn xem tiếp chuỗi và muốn ghé Cổ Loa.

## 4. Thông điệp cốt lõi (1 câu)

> Nỏ thần là truyền thuyết, nhưng tòa thành và kho mũi tên của Âu Lạc là có thật.

**Các điểm skill 02 PHẢI kiểm chứng:**
1. **Niên đại:** An Dương Vương / nước Âu Lạc, và năm Triệu Đà chiếm Âu Lạc. Các nguồn lệch nhau (Toàn thư so với nhà nghiên cứu hiện đại) → ghi rõ từng nguồn; kịch bản chỉ dùng mốc có đồng thuận hoặc nói "hơn hai nghìn năm trước".
2. **Thành Cổ Loa:** có mấy vòng lũy; chiều dài, chiều cao, bề rộng mỗi vòng; diện tích. Hình dạng thật có phải "xoắn ốc" như hay nói, và chữ "Loa" nghĩa là gì. Niên đại đắp thành theo các đợt khai quật (giai đoạn, năm khai quật, cơ quan công bố). Danh hiệu di tích quốc gia đặc biệt (năm).
3. **Mũi tên đồng:** phát hiện ở Cầu Vực (năm, số lượng chính xác theo công bố khảo cổ); khuôn đúc mũi tên (nếu có: năm, nơi); lẫy nỏ đồng. Trống đồng Cổ Loa (năm, nơi tìm thấy) nếu dùng.
4. **Nguồn sớm nhất của truyền thuyết:** *Giao Châu ngoại vực ký* (qua *Thủy kinh chú*) chép gì về An Dương Vương, cây nỏ, người làm nỏ (Cao Thông/Cao Lỗ), cuộc hôn nhân và việc phá nỏ. *Lĩnh Nam chích quái* và *Toàn thư* kể khác thế nào. Ngô Sĩ Liên bàn gì.
5. **Cao Lỗ:** có trong sử nào, hay chỉ có trong truyền thuyết và tục thờ.
6. **Chi tiết truyền thuyết** (áo lông ngỗng, Rùa Vàng nói "giặc ngồi sau lưng", ngọc trai và giếng Trọng Thủy, An Dương Vương đi xuống biển ở Mộ Dạ, Nghệ An): chỉ ghi lại theo bản kể nào. Kịch bản **không** trình bày chúng như sử.
7. **Di tích hôm nay:** Đền Thượng, Am Bà Chúa (tượng Mỵ Châu ra sao: kiểm câu "tượng không đầu"), Giếng Ngọc, ngày lễ hội Cổ Loa.
8. **Cuộc chiến An Dương Vương – Triệu Đà:** sử chép mấy lần đánh, kết quả lần đầu, lý do thua lần sau. Chỉ khẳng định điều có nguồn.

## 5. Phong cách

- **Giọng điệu:** tò mò, kiểu "bóc tách" nhưng tôn trọng; không chế giễu truyền thuyết hay tín ngưỡng thờ An Dương Vương, Mỵ Châu. Truyền thuyết đọc chậm, có chất kể chuyện; sự thật đọc gọn, chắc. **Không gán lời thoại hư cấu cho nhân vật có thật** (chỉ dẫn câu trong bản kể và ghi rõ đó là truyền thuyết).
- **Phong cách hình ảnh:** STYLE_ANCHOR mục 7 `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn "Người Hạt Gạo".
- **Hai lớp hình để phân biệt** *(đề xuất)*:
  - **TRUYỀN THUYẾT:** tranh Đông Hồ đầy đủ màu, có khói mây cách điệu, ánh vàng của Rùa Vàng.
  - **SỰ THẬT:** cùng nét vẽ nhưng gam đất, nền giấy dó; cảnh không người: lũy đất phủ cỏ nhìn từ trên cao, mũi tên đồng xếp lớp, bản đồ ba vòng thành. **Vẽ lại hiện vật theo phong cách kênh, không dùng ảnh chụp bảo tàng hay báo chí** (bản quyền).
- **Bảng vai thời Âu Lạc** *(Claude đề xuất, không trùng màu các tập trước; trang phục ở mức ước lệ, skill 02 kiểm độ hợp thời đại)*:
  - **An Dương Vương (Thục Phán):** búi tó, mũ đồng thấp cắm lông chim trắng (gợi hình người trên trống đồng Đông Sơn), áo choàng **màu đồng thau** có hoa văn vòng tròn tiếp tuyến, kiếm đồng. Màu chủ đồng thau + nâu sẫm, khác vàng hòe của vua phong kiến.
  - **Mỵ Châu:** thiếu nữ trưởng thành (không vẽ như trẻ em), tóc dài búi, váy và yếm ước lệ thời Đông Sơn; **áo choàng lông ngỗng trắng** là đạo cụ nhận diện. Màu trắng ngà + đỏ son nhạt.
  - **Trọng Thủy:** người phe Triệu, áo dài **tím than** viền xám thép, mũ vải tròn. Không vẽ giáp: anh ta đến như một chàng rể.
  - **Triệu Đà và quân Triệu:** quy ước xâm lược xám thép + tím than; **mũ giáp vuông thấp** (khác mũ tròn có chóp của quân Minh ở ep05, nón chóp quân Thanh ở ep04). Không phóng đại nét dân tộc; gọi "quân Triệu", "Triệu Đà".
  - **Cao Lỗ:** người thợ – tướng làm nỏ, áo nâu đất, tạp dề da, ôm cây nỏ lớn.
  - **Lính Âu Lạc:** búi tó, áo cộc nâu đất viền màu đồng, mang nỏ. Khác khăn của các tập trước (đỏ, vàng, lục, chàm).
  - **Rùa Vàng (Kim Quy):** rùa lớn mai vàng óng, mắt hiền, phong cách Đông Hồ.
- **Hình ảnh chủ đạo (đề xuất):** cảnh nhìn từ trên cao ba vòng lũy Cổ Loa (lớp TRUYỀN THUYẾT có Rùa Vàng nổi trên hào nước, lớp SỰ THẬT là lũy đất phủ cỏ); cây nỏ với chiếc lẫy phát sáng; những sợi lông ngỗng trắng rơi trên đường chạy.

## 6. Yêu cầu riêng & ràng buộc

- **Không vẽ cái chết:** không vẽ cảnh An Dương Vương chém Mỵ Châu, Trọng Thủy nhảy giếng hay An Dương Vương đi xuống biển. Chỉ dùng biểu tượng (lông ngỗng trên cát, thanh gươm hạ xuống, viên ngọc trai, mặt nước giếng). Lời đọc nói giảm, không tả chi tiết. Lý do: ep03 nghi bị bộ lọc chặn phân phối vì một cảnh bạo lực; YouTube còn hạn chế nội dung có yếu tố tự hại.
- Không cảnh máu me trong trận đánh: chỉ thể hiện bằng cờ đổ, quân tháo chạy, mưa tên.
- Mỗi chi tiết truyền thuyết phải có nhãn **TRUYỀN THUYẾT** trên màn hình; không để người xem hiểu nhầm là sử.
- Không trộn với truyền thuyết **trả gươm ở Hồ Gươm** (cũng có Rùa Vàng nhưng là chuyện Lê Lợi, ep05).
- Không vẽ giống tượng An Dương Vương ở Đền Thượng hay tượng Mỵ Châu ở Am Bà Chúa.
- Không chép nguyên văn thơ hay văn bản còn bản quyền (vd bài thơ "Tâm sự" của Tố Hữu).
- Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp".
- Mở đầu: chữ hook đọc được ngay khung 0 + `kicker` "CỔ LOA" (luật 1 giây đầu, skill 05).

## 7. Lời kêu gọi (CTA) của tập

- Không CTA bằng lời; kết bằng hình ảnh đắt giá (như ep02–ep05).
- Sau khi đăng: gắn "Video liên quan" sang tập trước trong chuỗi.

## 8. Câu hỏi mở / điều đang phân vân

- **Đổi DNA nhịp:** ep02–ep05 dùng DNA "đường ray" (nghịch lý một nhân vật). Tập này đề xuất DNA "đổi góc nhìn" (các vòng lặp đối lập), khớp với khung truyền thuyết ↔ sự thật hơn. Đây là một biến thử nghiệm mới. Nếu chủ kênh muốn giữ nhịp cũ, sửa `dna_ref`.
- **65 giây cho 3 cặp** khá chặt. Nếu nghiên cứu cho nhiều tư liệu hay, có thể rút còn 2 cặp + cú lật, hoặc sau này làm thêm bản dài 16:9.
- **Cú kết:** Am Bà Chúa (người dân vẫn thờ Mỵ Châu) hay bài học "giặc ở ngay sau lưng". Chọn sau khi có nghiên cứu, ưu tiên điều có nguồn chắc hơn.
