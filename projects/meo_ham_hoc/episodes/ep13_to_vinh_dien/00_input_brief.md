---
ep_id: ep13_to_vinh_dien
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-07
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-07): \"duyệt\" — sau khi Claude báo brief ep13 (Claude điền theo lời chủ kênh, các mục đề xuất giữ nguyên)."
created: 2026-12-07
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # thời lượng mục tiêu (giây) — rules.md mục 3: Shorts của kênh 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md # phong cách mới từ ep13 (chờ P0)
topic: "Anh hùng Tô Vĩnh Diện lấy thân mình chèn pháo" # chủ đề tập này
main_keyword: "Tô Vĩnh Diện" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep13_to_vinh_dien

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep13_to_vinh_dien G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Anh hùng Tô Vĩnh Diện lấy thân mình chèn pháo (chủ kênh, 2026-12-07). Câu hỏi giữ người xem: vì sao một người lại lao vào trước bánh một khẩu pháo đang lao xuống dốc — và khẩu pháo ấy quan trọng đến mức nào?
- **Góc tiếp cận riêng** (đề xuất — mọi chi tiết chờ kiểm ở G1): kể theo khung 5 đoạn của kênh (rules.md mục 5). Việc tưởng như không thể: kéo pháo nặng bằng sức người qua núi rừng vào Điện Biên Phủ, nơi phía Pháp tin là pháo lớn không thể vào được; rồi lệnh **kéo pháo ra** khi đổi cách đánh — trên đường kéo ra, dây tời đứt, khẩu pháo lao xuống dốc và Tô Vĩnh Diện lấy thân mình chèn bánh. Kết: những khẩu pháo được giữ lại góp phần vào trận Điện Biên Phủ.
- **Tài liệu sẵn có** (link, file, trải nghiệm cá nhân): — (nghiên cứu ở skill 02; ưu tiên nguồn chính thống: báo Quân đội nhân dân, Bảo tàng Lịch sử Quân sự Việt Nam, Bảo tàng Chiến thắng Điện Biên Phủ, sách sử của Nhà xuất bản Quân đội nhân dân)

## 3. Khán giả của tập này

- **Ai xem:** (đề xuất — hồ sơ kênh còn trống, việc T-001) học sinh THCS–THPT và người trẻ Việt Nam thích lịch sử, xem Shorts trên điện thoại
- **Họ đã biết gì / chưa biết gì:** (đề xuất) nhiều người biết tên Tô Vĩnh Diện qua sách giáo khoa, tên đường, tên trường; ít người biết khẩu pháo ấy đang được kéo đi đâu, vì sao phải kéo ra, và nó quan trọng thế nào với trận Điện Biên Phủ
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): (đề xuất) hiểu chiến thắng Điện Biên Phủ được làm nên từ sức người và sự hy sinh cụ thể; nhớ tên anh khi đi qua con đường mang tên anh

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Có những khẩu pháo được giữ lại bằng cả một mạng người — và chính những khẩu pháo ấy góp phần làm nên Điện Biên Phủ.

## 5. Phong cách

- **Giọng điệu tập này:** (đề xuất) nhịp nhanh, căng như phim hành động ở đoạn kéo pháo; trầm, trang trọng ở khoảnh khắc hy sinh; không đùa cợt quanh anh hùng (kinh thánh mục 6)
- **Phong cách hình ảnh** (`style_anchor` — một chuỗi tiếng Anh gắn vào mọi prompt B-roll để đồng bộ):
  Theo kinh thánh mới `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR + BACKGROUND_ANCHOR) — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Tôn trọng anh hùng:** không máu, không vết thương, không cảnh thân thể bị đè — kể khoảnh khắc hy sinh bằng hình biểu tượng (sợi dây đứt, bánh xe dừng, chiếc mũ trên đất), nhạc lắng.
- **Không vẽ giống ảnh chân dung** của Tô Vĩnh Diện hay người thật thế kỷ 20 nào (rules.md mục 1): khuôn chibi chung, nhận ra bằng vai trò, quân phục, đạo cụ, tên ở lời đọc.
- **Chỉ dùng chi tiết có nguồn chính thống**; chỗ các nguồn kể khác nhau (loại pháo, ngày, nơi hy sinh, lời nói cuối) thì theo nguồn chính thống và không thêm chi tiết; không bịa lời cho người thật.
- Phía Pháp: quân phục màu xám thép/tím than theo quy ước kênh, không phóng đại nét chủng tộc; câu nói của phía Pháp (nếu dùng) phải có nguồn trong hồ sơ G1.
- Có thể có 1 cảnh bản đồ (rules.md mục 2) cho đường kéo pháo nếu hồ sơ G1 có đường đi rõ.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (không CTA trong lời đọc — rules.md mục 5)
- **Cuối video** (dẫn sang video nào?): — (khung kết ngắn rồi cắt; gợi ý video tiếp để ở mô tả/bình luận ghim khi đóng gói SEO)

## 8. Câu hỏi mở / điều đang phân vân

- Tập đầu tiên của Mèo Ham Học theo **phong cách mới** (chibi 2D trong cảnh 3D, một người kể, phụ đề 1–3 âm tiết). Hồ sơ kênh (P0) đang chờ chủ kênh duyệt lại cùng brief này.
- Ảnh thử phong cách của kênh (tờ tư thế đầu tiên) sẽ làm sau G2, trước khi vẽ nền — chủ kênh xem trong bản nháp.
