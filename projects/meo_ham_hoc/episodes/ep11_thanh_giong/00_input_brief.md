---
ep_id: ep11_thanh_giong
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-05
gate_notes: "Chủ kênh duyệt bằng /approve ep11_thanh_giong G0 (2026-12-05)."
created: 2026-12-05
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: video_dai        # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
target_duration_sec: 300    # ~5 phút — chủ kênh chọn 2026-12-05 ("Khoảng 5 phút")
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null               # chưa có DNA video dài — khung mặc định video dài của skill 03 (như ep06, ep09); cấu trúc mở đầu do chủ kênh chỉ định (mục 6)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md
topic: "Kể lại truyền thuyết Thánh Gióng — mở đầu giữa trận đánh giặc Ân, tới lúc gậy sắt gãy thì quay ngược về nhiều năm trước"
main_keyword: "Thánh Gióng"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep11_thanh_giong

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep11_thanh_giong G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Chủ kênh (2026-12-05, nguyên văn): "Làm tiếp 1 video dài, kể lại câu chuyện Thánh Gióng. Hãy mở đầu bằng cảnh kinh điển nhất trong trận chiến mà Thánh Gióng đánh giặc Ân. Đến khúc cao trào nhất (gậy sắt gãy) thì dòng thời gian quay lại ở mốc nhiều năm trước bắt đầu câu chuyện."
- **Góc tiếp cận riêng** (điều mình biết/nghĩ mà video khác chưa nói): kể phi tuyến kiểu phim — mở giữa trận (in medias res), dừng hình đúng khoảnh khắc gậy sắt gãy, tua ngược về làng Phù Đổng nhiều năm trước (cậu bé ba tuổi không nói không cười), kể lại tới lúc quay về đúng khoảnh khắc ấy rồi đi tiếp (nhổ tre đánh giặc → bay về trời). Kể như truyền thuyết (ghi rõ "truyền thuyết kể rằng"), có thể thêm chi tiết dấu tích/lễ hội Gióng đã kiểm chứng.
- **Tài liệu sẵn có** (link, file, trải nghiệm cá nhân): — (nghiên cứu ở bước 1B: các bản kể của truyền thuyết, dị bản, dấu tích, lễ hội Gióng)

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh (`project.json → channel`).
- **Họ đã biết gì / chưa biết gì:** hầu như ai cũng biết truyện Thánh Gióng từ sách giáo khoa; ít người biết dị bản, chi tiết dấu tích (ao, tre đằng ngà, làng Cháy) và ý nghĩa lễ hội Gióng.
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): sống lại câu chuyện quen thuộc như xem một bộ phim, hiểu vì sao truyện được kể theo cách ấy (sức mạnh của cả làng nuôi Gióng).

## 4. Thông điệp cốt lõi (1 câu)

> [Để Claude đề xuất ở kịch bản — gợi ý: người anh hùng lớn lên từ cơm áo của cả làng]

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh, nhịp phim hành động ở đoạn mở, chậm lại ấm áp ở đoạn quá khứ.
- **Phong cách hình ảnh** (`style_anchor` — một chuỗi tiếng Anh gắn vào mọi prompt B-roll để đồng bộ):
  theo kinh thánh nhân vật của kênh (`char_ref`) — 2D tranh Đông Hồ.
- **Theme dựng (màu, font):** theo dự án.

## 6. Yêu cầu riêng & ràng buộc

- Cấu trúc bắt buộc (chủ kênh chỉ định): mở bằng cảnh trận đánh giặc Ân kinh điển nhất → cao trào gậy sắt gãy → dòng thời gian quay về nhiều năm trước, kể lại từ đầu. Là truyền thuyết: không trình bày như sử thật; không có máu/bạo lực rõ (luật kênh).
- Chủ kênh chọn duyệt: dừng ở kịch bản — Claude tìm hiểu + viết kịch bản rồi gửi chủ kênh đọc; duyệt xong mới lồng tiếng, vẽ ảnh, dựng.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** theo kênh.
- **Cuối video** (dẫn sang video nào?): theo kênh (gợi ý dẫn sang một Short truyền thuyết/lịch sử của kênh).

## 8. Câu hỏi mở / điều đang phân vân

- —
