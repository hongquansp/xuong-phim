---
ep_id: ep19_le_chi_vien
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-09
gate_notes: "Chủ kênh gõ /approve ep19_le_chi_vien G0 (2026-12-09) — brief Claude điền theo lời chủ kênh 2026-12-09: \"OK áp dụng luật mới, làm về Lệ Chi Viên - Nguyễn Trãi đi\" — tập Short đầu tiên áp hai luật mới của rules.md mục 5 (câu mở neo vào điều khán giả đã biết; thử khung \"nhớ nhanh\", tập thử 1/3)."
created: 2026-12-09
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # thời lượng mục tiêu (giây) — rules.md mục 3: Shorts của kênh 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Vụ án Lệ Chi Viên năm 1442 — Nguyễn Trãi, người viết Bình Ngô đại cáo, bị khép tội giết vua Lê Thái Tông và chịu án tru di ba họ; 22 năm sau vua Lê Thánh Tông minh oan" # chủ đề tập này
main_keyword: "vụ án Lệ Chi Viên" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep19_le_chi_vien

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep19_le_chi_vien G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.
>
> *Claude điền theo lời chủ kênh 2026-12-09: "OK áp dụng luật mới, làm về Lệ Chi Viên - Nguyễn Trãi đi". Chỗ ghi "(đề xuất)" là Claude đề xuất — chủ kênh sửa thẳng vào file hoặc nói lại trước khi duyệt. Mọi chi tiết lịch sử dưới đây chờ kiểm ở G1.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Vụ án Lệ Chi Viên (chủ kênh, 2026-12-09). Câu hỏi giữ người xem: **vì sao người viết Bình Ngô đại cáo — áng văn cả nước học — lại bị khép tội giết vua, và sự thật được trả lại ra sao?**
- **Câu mở theo luật mới** (`rules.md` mục 5 — câu mở neo vào điều khán giả đã biết):
  - **Điểm neo (đề xuất):** *Bình Ngô đại cáo* — bài học sinh học trong chương trình Ngữ văn, nhiều người thuộc câu "Việc nhân nghĩa cốt ở yên dân". Dự phòng: tên Nguyễn Trãi trên đường phố, trường học khắp cả nước.
  - **Hướng câu mở (đề xuất, G2 viết lại cho gọn ≤ 3 giây):** người viết Bình Ngô đại cáo → bị xử tội giết vua → cả ba họ. Câu mở không bắt đầu bằng chi tiết ít người biết (Lệ Chi Viên ở đâu, Nguyễn Thị Lộ là ai) — các chi tiết đó vào thân video.
- **Góc tiếp cận riêng** (đề xuất — mọi chi tiết chờ kiểm ở G1): kể theo khung 5 đoạn (`rules.md` mục 5):
  1. **Nghịch lý + con số:** công thần khai quốc, người viết Bình Ngô đại cáo, bị tru di ba họ năm 1442.
  2. **Bị nghi kỵ:** sau chiến thắng, triều đình nhiều phe cánh, ông bị gièm pha, có lúc bị bắt giam rồi được tha (G1 xác nhận mốc và nguồn).
  3. **Cách "an toàn" tưởng thoát:** ông lui về ở ẩn ở Côn Sơn, xa triều chính.
  4. **Leo thang theo mốc thời gian:** vua Lê Thái Tông đi duyệt quân, ghé thăm Côn Sơn; bà Nguyễn Thị Lộ theo hầu vua; đến Lệ Chi Viên vua đột ngột qua đời; chỉ ít ngày sau, án tru di ba họ.
  5. **Cú lật + sự thật:** 22 năm sau (1464), vua Lê Thánh Tông minh oan, ca ngợi "Ức Trai tâm thượng quang Khuê tảo" (lòng Ức Trai sáng như sao Khuê), cho tìm con cháu còn sót lại. Sự thật: đến nay sử không có bằng chứng ông giết vua; nguyên nhân vua mất vẫn chưa có kết luận. Khung kết: **thẻ "nhớ nhanh"** (mục 6).
- **Tài liệu sẵn có:** chưa có; nghiên cứu G1 ưu tiên nguồn chính thống — *Đại Việt sử ký toàn thư* (bản dịch Viện Sử học/NXB Khoa học xã hội), *Khâm định Việt sử thông giám cương mục*, *Ức Trai tập* / *Nguyễn Trãi toàn tập* (Viện Sử học, Viện Văn học), Viện Sử học, Bảo tàng Lịch sử quốc gia, khu di tích Côn Sơn – Kiếp Bạc, sách giáo khoa Ngữ văn/Lịch sử hiện hành (để xác nhận điểm neo "học sinh học Bình Ngô đại cáo"), báo Nhân Dân, Quân đội nhân dân.

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — học sinh THCS–THPT và người trẻ Việt Nam khoảng 13–24 tuổi thích lịch sử, xem Shorts trên điện thoại
- **Họ đã biết gì / chưa biết gì:** (đề xuất) ai cũng biết Nguyễn Trãi viết Bình Ngô đại cáo, giúp Lê Lợi đánh thắng quân Minh; nhiều người từng nghe hai chữ "Lệ Chi Viên" nhưng không rõ chuyện gì đã xảy ra, không biết ông bị tru di ba họ và được minh oan 22 năm sau
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): (đề xuất) nhớ được ba mốc của vụ án (1442 · Lệ Chi Viên · 1464 minh oan); thấy rõ hơn số phận của người viết áng văn mình đã học; lưu video để ôn hoặc gửi bạn cùng lớp

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Người viết Bình Ngô đại cáo chết oan trong vụ án Lệ Chi Viên năm 1442 — 22 năm sau lịch sử mới trả lại cho ông tấm lòng "sáng như sao Khuê".

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh nhưng **trang trọng suốt tập** — đây là bi kịch của một anh hùng dân tộc, không có phe địch chủ quan, **không có chỗ hóm hỉnh**. Nhịp vẫn nhanh như phim ở đoạn leo thang.
- **Phong cách hình ảnh** (`style_anchor`): theo kinh thánh `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR + BACKGROUND_ANCHOR) và ảnh tham chiếu kênh — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy.
  - **Nguyễn Trãi giữ màu riêng từ ep05:** khăn xếp đen, áo thụng xanh chàm (quan văn), cuộn giấy, bút lông — vẽ lại theo khuôn mới; tuổi ngoài 60 năm 1442 (G1 xác nhận năm sinh).
  - Nhân vật mới cần tờ tư thế: vua **Lê Thái Tông** (khoảng 20 tuổi năm 1442 — G1 xác nhận), bà **Nguyễn Thị Lộ** (nữ quan trong cung — G1 xác nhận chức danh), vua **Lê Thánh Tông**, quan lại trong triều. Phục trang đầu thời Lê sơ theo nguồn G1.
  - Bối cảnh: Côn Sơn (núi, rừng thông, suối), vườn vải Lệ Chi Viên ban đêm, cung điện Đông Kinh, sân triều khi đọc chiếu minh oan.
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Thẻ "nhớ nhanh" cuối video — tập thử 1/3** (`rules.md` mục 5): thẻ `list_reveal` 3 ý ngắn, ~2–3 giây, trên ảnh cảnh cuối làm tối. Đề xuất: **1442 · Lệ Chi Viên** / **Bị khép tội giết vua** / **1464 · Lê Thánh Tông minh oan** — G2 chốt lời theo hồ sơ G1. Lời đọc không nói "lưu lại", "chia sẻ", "đăng ký"; vẫn giữ 63–65 giây.
- **Không kết luận ai giết vua:** nguyên nhân vua Lê Thái Tông mất chưa được sử kết luận. Không nói vua bị đầu độc, không đổ tội cho bất kỳ người hay phe nào; giả thuyết của nhà nghiên cứu (nếu nhắc) phải nói rõ là giả thuyết, kèm nguồn G1.
- **Bà Nguyễn Thị Lộ:** vẽ trung tính, trang nghiêm; không vẽ thành người quyến rũ hay phản diện; không gán lời nếu G1 không có nguồn.
- **Án tru di ba họ:** kể bằng hình biểu tượng (`rules.md` mục 1) — ví dụ ngọn đèn tắt, lá vải rơi, cuộn giấy khép lại; **không cảnh hành hình, không máu, không trẻ em trong cảnh án**.
- **Truyền thuyết dân gian** (chuyện rắn báo oán gắn với Nguyễn Trãi và Nguyễn Thị Lộ): đề xuất **không đưa vào** — không có trong chính sử, dễ khiến người xem lẫn huyền thoại với sự thật, và ngốn thời lượng.
- **Câu chữ Hán "Ức Trai tâm thượng quang Khuê tảo"**: chỉ dùng đúng nguyên văn và bản dịch có trong hồ sơ G1; trên hình chỉ hiện bản dịch tiếng Việt ngắn.
- Không có trận đánh → không cần bản đồ tiến quân (`rules.md` mục 2).

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video** (dẫn sang video nào?): — (theo kênh: câu đăng ký ở cuối mô tả; gợi ý xem ep05 Lê Lợi tha quân Minh ở mô tả hoặc bình luận ghim — tập có Nguyễn Trãi)

## 8. Câu hỏi mở / điều đang phân vân

- **Short hay video dài?** Claude chọn **Short ~64 giây** (dạng hằng ngày của kênh, và là dạng áp hai luật mới). Vụ án đủ chất liệu cho một video dài 5–7 phút sau này nếu chủ kênh muốn.
- **Truyền thuyết rắn báo oán:** đề xuất bỏ (mục 6). Chủ kênh muốn nhắc một câu như "dân gian còn kể…" thì nói lại trước khi duyệt G0.
- **Thời điểm đăng:** đề tài không gắn ngày kỷ niệm gần; đăng theo lịch thường (18:30–19:00). Lưu ý ep06 nên lên sóng 15–16/12.
