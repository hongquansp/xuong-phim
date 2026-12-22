---
ep_id: ep14_dien_bien_phu
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-07
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-07): \"duyệt\" — brief Claude điền theo lời chủ kênh, góc đề xuất \"cái bẫy đổi chiều\"."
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
topic: "Trận Điện Biên Phủ 1954" # chủ đề tập này
main_keyword: "Điện Biên Phủ" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep14_dien_bien_phu

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep14_dien_bien_phu G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Trận Điện Biên Phủ (chủ kênh, 2026-12-07: "Làm short tiếp theo về trận Điện Biên Phủ đi"). Câu hỏi giữ người xem: vì sao một tập đoàn cứ điểm mà phía Pháp tin là không thể bị đánh bại lại thất thủ?
- **Góc tiếp cận riêng** (đề xuất — mọi chi tiết chờ kiểm ở G1): kể theo khung 5 đoạn (rules.md mục 5) quanh **"cái bẫy đổi chiều"**: phía Pháp chủ động chọn đóng quân giữa lòng chảo, tin rằng đó là cái bẫy để nghiền nát đối phương (sân bay tiếp tế, pháo binh mạnh, đối phương không thể đưa pháo và lương thực vào); rồi chính lòng chảo ấy thành nơi họ bị vây: pháo ta trên các điểm cao (nối tiếp ep13 Tô Vĩnh Diện), hào giao thông siết dần, sân bay bị cắt → kết thúc ngày 7/5/1954. Tránh trùng ep13 (chỉ nhắc chuyện kéo pháo một câu) và ep06 (Điện Biên Phủ trên không 1972 — khác trận).
- **Tài liệu sẵn có** (link, file, trải nghiệm cá nhân): hồ sơ nghiên cứu ep13 (`episodes/ep13_to_vinh_dien/01_research_or_dna.md` — F6 đổi phương châm 26/1, F12–F16 nhận định phía Pháp, trận mở màn 13/3) dùng làm điểm xuất phát; nghiên cứu mới ưu tiên nguồn chính thống (báo Quân đội nhân dân, Bảo tàng Chiến thắng lịch sử Điện Biên Phủ, Bảo tàng Lịch sử Quân sự Việt Nam, sách Nhà xuất bản Quân đội nhân dân)

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — học sinh THCS–THPT và người trẻ Việt Nam khoảng 13–24 tuổi thích lịch sử, xem Shorts trên điện thoại
- **Họ đã biết gì / chưa biết gì:** (đề xuất) biết "Chiến thắng Điện Biên Phủ 7/5/1954" và câu "lừng lẫy năm châu, chấn động địa cầu" từ sách giáo khoa; ít người biết vì sao phía Pháp lại tự chọn lòng chảo, và cái bẫy ấy đổi chiều thế nào
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): (đề xuất) hiểu chiến thắng đến từ cách đánh và sức người, không phải may mắn; muốn xem tiếp chuỗi tập Điện Biên Phủ của kênh

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Phía Pháp tự dựng một cái bẫy giữa lòng chảo — và chính họ bị nhốt trong đó.

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh — kể chuyện tò mò, nhịp nhanh như phim; hóm nhẹ ở phe địch chủ quan; trang trọng với các chiến sĩ
- **Phong cách hình ảnh** (`style_anchor` — một chuỗi tiếng Anh gắn vào mọi prompt B-roll để đồng bộ):
  Theo kinh thánh `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR + BACKGROUND_ANCHOR) và ảnh tham chiếu kênh (tờ nhân vật ep13) — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Tập kể trận đánh → 1–3 cảnh bản đồ kiểu sách giáo khoa** (rules.md mục 2): ta đỏ, địch xanh, chỉ vẽ diễn biến có trong hồ sơ G1, nhãn "Sơ đồ minh họa, không theo tỉ lệ".
- **Người thật thế kỷ 20** (Đại tướng Võ Nguyên Giáp, tướng Navarre, tướng De Castries…): không dựng hình giống mặt; kể bằng bản đồ, đồ vật, nhân vật chung, tên chỉ ở lời đọc/chữ (rules.md mục 1). Phía Pháp quân phục xám thép/tím than, không phóng đại nét chủng tộc.
- **Không máu, không cảnh thương vong rùng rợn**; chiến sĩ hy sinh kể bằng hình biểu tượng (kinh thánh mục 6).
- **Số liệu** (quân số, số cứ điểm, số ngày đêm, thương vong, tù binh…) chỉ dùng con số có nguồn chính thống trong hồ sơ G1; chỗ các nguồn khác nhau thì theo nguồn chính thống hoặc nói tròn có chữ "khoảng".
- Câu nói của phía Pháp (nếu dùng) phải có nguồn trong hồ sơ G1.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video** (dẫn sang video nào?): — (theo kênh: câu đăng ký ở cuối mô tả; gợi ý xem ep13 Tô Vĩnh Diện ở mô tả/bình luận ghim)

## 8. Câu hỏi mở / điều đang phân vân

- Tập thứ hai theo phong cách mới, nối tiếp ep13 (Tô Vĩnh Diện) — có thể làm thành chuỗi Điện Biên Phủ.
- Góc "cái bẫy đổi chiều" là đề xuất; nếu hồ sơ G1 cho thấy góc khác mạnh hơn (vd đánh lấn bằng hào giao thông, đồi A1, ngày 7/5), Claude sẽ nêu ở báo cáo G1 để chủ kênh chọn.
