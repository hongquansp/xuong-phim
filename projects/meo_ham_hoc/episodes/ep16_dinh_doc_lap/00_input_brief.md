---
ep_id: ep16_dinh_doc_lap
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep16_dinh_doc_lap G0 (2026-12-07) — brief Claude điền theo lời chủ kênh \"Làm video về sự kiện tại Dinh Độc Lập\": trưa 30/4/1975, góc đề xuất \"cánh cổng cuối cùng\"."
created: 2026-12-07
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # thời lượng mục tiêu (giây) — rules.md mục 3: Shorts của kênh 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Trưa 30/4/1975 tại Dinh Độc Lập — xe tăng húc đổ cổng, lá cờ trên nóc dinh và khoảnh khắc khép lại cuộc chiến" # chủ đề tập này
main_keyword: "Dinh Độc Lập" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep16_dinh_doc_lap

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep16_dinh_doc_lap G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.
>
> *Claude điền theo lời chủ kênh 2026-12-07: "Làm video về sự kiện tại Dinh Độc Lập". Chỗ ghi "(đề xuất)" là Claude đề xuất — chủ kênh sửa thẳng vào file hoặc nói lại trước khi duyệt.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Sự kiện tại Dinh Độc Lập (chủ kênh, 2026-12-07: *"Làm video về sự kiện tại Dinh Độc Lập"*). Claude hiểu là **trưa 30/4/1975** — sự kiện nổi tiếng nhất gắn với Dinh Độc Lập (các sự kiện khác ở mục 8 để chủ kênh chọn lại nếu muốn). Câu hỏi giữ người xem: chuyện gì đã xảy ra trong khoảng một giờ trưa hôm ấy ở cánh cổng sắt Dinh Độc Lập?
- **Góc tiếp cận riêng** (đề xuất — mọi chi tiết chờ kiểm ở G1): kể theo khung 5 đoạn (rules.md mục 5) quanh **"cánh cổng cuối cùng"**: (1) một cánh cổng sắt khép lại cả một cuộc chiến nhiều năm — câu mở có một con số/mốc giờ cụ thể; (2) bối cảnh: các cánh quân tiến vào Sài Gòn từ nhiều hướng, cùng nhắm Dinh Độc Lập; (3) "cách thông thường" — xe tăng đi đầu lao vào cổng phụ thì bị kẹt; (4) leo thang theo phút: xe tăng khác húc đổ cổng chính, chiến sĩ chạy lên nóc dinh cắm cờ; (5) cú khép lại: lời tuyên bố đầu hàng phát trên đài, chiến tranh kết thúc, đất nước thống nhất — kết bằng hình ảnh hai chiếc xe tăng nay là Bảo vật quốc gia và cánh cổng hôm nay. Chỉ dùng chi tiết G1 xác nhận được (số hiệu xe tăng, giờ cắm cờ, ai cắm cờ, lời đối đáp trong dinh — nhiều chỗ các nguồn kể khác nhau).
- **Tài liệu sẵn có:** chưa có; nghiên cứu G1 ưu tiên nguồn chính thống (báo Quân đội nhân dân, Bảo tàng Lịch sử Quân sự Việt Nam, Bảo tàng Xe tăng – Thiết giáp, Hội trường Thống Nhất (Dinh Độc Lập), Cục Di sản văn hóa — hồ sơ Bảo vật quốc gia, sách NXB Quân đội nhân dân, Thông tấn xã Việt Nam).

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — học sinh THCS–THPT và người trẻ Việt Nam khoảng 13–24 tuổi thích lịch sử, xem Shorts trên điện thoại
- **Họ đã biết gì / chưa biết gì:** (đề xuất) ai cũng biết ảnh xe tăng húc cổng Dinh Độc Lập ngày 30/4, nhưng ít người biết diễn biến từng phút: chiếc xe đi đầu bị kẹt ở cổng phụ, chiếc nào húc đổ cổng chính, lá cờ được cắm lúc mấy giờ, và vì sao cổng hôm nay không còn là cổng cũ
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): (đề xuất) nhớ được trình tự trưa 30/4/1975 như một câu chuyện; thấy gần gũi hơn khi đứng trước cổng Dinh Độc Lập hay hai chiếc xe tăng ở bảo tàng; muốn xem tiếp loạt lịch sử của kênh

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Trưa 30/4/1975, cánh cổng sắt Dinh Độc Lập đổ xuống — và cuộc chiến dài khép lại, đất nước liền một dải.

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh — kể chuyện tò mò, nhịp nhanh như phim; **trang trọng hơn** ở đoạn cắm cờ và lời tuyên bố; không chế giễu bên nào
- **Phong cách hình ảnh** (`style_anchor`): theo kinh thánh `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR + BACKGROUND_ANCHOR) và ảnh tham chiếu kênh — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy. Bộ đội năm 1975 cần **tờ nhân vật mới** (mũ cối/mũ tai bèo, quân phục xanh, dép cao su — G1 xác nhận), không dùng lại trang phục 1954 của ep13–ep14; dùng lại được cách vẽ nền và SFX của ep13–ep15.
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Bản đồ tiến quân** (rules.md mục 2, đề xuất 1 cảnh): sơ đồ các cánh quân tiến vào Sài Gòn cùng nhắm Dinh Độc Lập — chỉ vẽ hướng tiến có trong hồ sơ G1, nhãn "Sơ đồ minh họa, không theo tỉ lệ", quân ta màu đỏ.
- **Xe tăng và Dinh Độc Lập:** vẽ cách điệu theo phong cách kênh; số hiệu xe tăng và hình dáng tòa nhà, cánh cổng đúng theo nguồn/ảnh tư liệu G1 (không chép ảnh tư liệu).
- **Người thật thế kỷ 20** (chiến sĩ cắm cờ, kíp xe tăng, chỉ huy, ông Dương Văn Minh và nội các): vẽ theo khuôn chung, **không dựng hình giống mặt**; nhận ra bằng vai trò, trang phục, tên chỉ ở lời đọc/chữ (rules.md mục 1). Không gán lời cho người thật nếu G1 không có nguồn; các câu đối đáp nổi tiếng trong dinh chỉ dùng khi G1 xác nhận và nói rõ "theo hồi ức của …".
- **Phía bên kia là người Việt:** không dùng khuôn "quân xâm lược", không chế giễu, không làm trò cười; quân lính và nội các Sài Gòn vẽ trung tính.
- **Không máu, không cảnh thương vong**; không cảnh bắn giết trong sân dinh.
- **Chỗ các nguồn còn tranh luận** (chiếc xe nào vào trước, giờ cắm cờ chính xác, ai cắm cờ đầu tiên): nói theo nguồn chính thống và kết luận của cơ quan có thẩm quyền trong hồ sơ G1, không thêm chi tiết.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video** (dẫn sang video nào?): — (theo kênh: câu đăng ký ở cuối mô tả; gợi ý xem ep14 Điện Biên Phủ ở mô tả hoặc bình luận ghim)

## 8. Câu hỏi mở / điều đang phân vân

- **Đúng sự kiện chưa?** "Sự kiện tại Dinh Độc Lập" có thể là: **(a) trưa 30/4/1975** — xe tăng húc cổng, cắm cờ, tuyên bố đầu hàng (Claude đang chọn); (b) **8/4/1975** — phi công Nguyễn Thành Trung lái máy bay ném bom Dinh Độc Lập; (c) **27/2/1962** — hai phi công ném bom dinh cũ, dẫn tới việc xây lại tòa nhà ngày nay. Chủ kênh muốn (b) hoặc (c) thì nói lại trước khi duyệt G0.
- **Thời điểm đăng:** đề tài 30/4 hợp đăng gần dịp kỷ niệm (30/4/2027), nhưng đăng ngay vẫn được; nếu muốn để dành thì ghi `publish_date`.
- Tập nối mạch lịch sử kháng chiến của kênh (ep13 Tô Vĩnh Diện, ep14 Điện Biên Phủ 1954, ep15 bếp Hoàng Cầm) sang mốc 1975.
