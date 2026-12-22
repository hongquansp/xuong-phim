---
ep_id: ep04_falkirk_wheel
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep04_falkirk_wheel G0"
created: 2026-12-07
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: en                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 60     # thời lượng mục tiêu (giây) — rules.md mục 2: Short 45–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # DNA kênh mẫu — khung kể 5 đoạn và nhịp cắt (rules.md mục 4)
char_ref: projects/professor_oops/characters/char_2d_trong_3d.md
topic: "Bánh xe Falkirk (Scotland) — bánh xe khổng lồ nâng thuyền lên cao mà chỉ tốn lượng điện đun vài ấm nước, nhờ định luật Archimedes" # chủ đề tập này
main_keyword: "falkirk wheel" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: TX3LPaxmHKxFdv7VOQHJ
tts_voice_name: "Liam — người kể chuyện duy nhất (Claude đề xuất 2026-12-06; đổi theo lựa chọn giọng của chủ kênh ở ep03 nếu khác)"
tts_model: eleven_v4
speech_rate_sps: 4          # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng — đo trên câu nghe thử Liam (ep03); hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep04_falkirk_wheel

> **Claude điền theo lời chủ kênh** "Làm về Bánh xe Falkirk (Scotland) đi" (2026-12-07), chọn từ danh sách "10 công trình cực thông minh". Hướng kể và chi tiết là **đề xuất của Claude** — chủ kênh sửa được trước khi duyệt.
> Duyệt bằng `/approve ep04_falkirk_wheel G0`. Các bước sau không chạy khi G0 chưa duyệt.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Cách kể, góc máy, cách dựng hình theo kênh mẫu (DNA `dna_kechuyen_nghichly_nhanvat_short`, `rules.md` mục 1, 4).

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- —

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** *Làm sao nâng hai chiếc thuyền lên cao hàng chục mét mà chỉ tốn lượng điện đun vài ấm nước?* Bánh xe Falkirk nối hai con kênh chênh nhau rất cao ở Scotland bằng một bánh xe quay, hai đầu là hai bồn nước. Nhờ định luật Archimedes — thuyền nổi đẩy ra đúng lượng nước nặng bằng chính nó — hai bồn luôn nặng bằng nhau, nên bánh xe gần như tự cân bằng.
- **Góc tiếp cận riêng:**
  - **Khung kênh mẫu:** ý tưởng trông như điên rồ ("vòng đu quay cho thuyền") + con số ở câu mở → đặt cược (hai con kênh bị cắt đứt nhiều chục năm; cách cũ là cả "cầu thang" âu tàu chậm chạp) → kẻ chế giễu ("thuyền nặng thế lấy gì mà quay?") → cách "chuẩn" (xây lại dãy âu tàu) tưởng thắng → cú lật bằng định luật Archimedes → sự thật + khung phản ứng ngắn rồi cắt.
  - **Giải thích bằng hình:** lát cắt hai bồn nước — bồn có thuyền và bồn không thuyền có mực nước bằng nhau, đặt lên cân thì cân thăng bằng; so sánh với ấm nước.
  - Nhân vật **hư cấu, chỉ thuộc tập này** (một kỹ sư trẻ có ý tưởng, một ông quan chức/kỹ sư lão làng chế giễu) — không dựng người thật có thể nhận diện; phần cuối nói rõ công trình thật.
- **Tài liệu sẵn có** (Claude tra sơ bộ 2026-12-06/07, chờ nghiên cứu G1 kiểm lại): mỗi nửa vòng quay tốn khoảng 1,5 kWh (thường ví bằng đun 8 ấm nước); bánh xe nâng thuyền kiểu quay duy nhất thế giới; nối kênh Forth & Clyde với kênh Union — lần đầu từ những năm 1930; khánh thành 2002 (có nguồn ghi 2001); hai kênh chênh khoảng 35 m. **Chưa kiểm:** dãy âu tàu cũ dỡ năm nào, đi qua mất bao lâu; mỗi bồn chở bao nhiêu nước/nặng bao nhiêu; độ cao bánh xe nâng (24 m?) so với phần còn lại do âu tàu và đường hầm đảm nhận.

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — người nói tiếng Anh 13–34 tuổi, thích hoạt hình hài và "fun facts"; video **không dành cho trẻ em**.
- **Họ đã biết gì / chưa biết gì:** nhiều người từng thấy ảnh bánh xe Falkirk hoặc nghe tên định luật Archimedes, nhưng ít ai biết vì sao bánh xe nặng hàng nghìn tấn lại quay được bằng chút điện như vậy.
- **Sau khi xem, họ sẽ:** nhớ một hình ảnh (thuyền nổi = nước tràn ra nặng bằng thuyền → hai bên luôn cân), thấy "à ra thế", muốn xem tập sau.

## 4. Thông điệp cốt lõi (1 câu)

> Thuyền nổi đẩy ra đúng lượng nước nặng bằng chính nó, nên bồn có thuyền và bồn không thuyền luôn nặng bằng nhau — vì thế bánh xe khổng lồ chỉ cần chút điện là quay được. *(Câu tiếng Anh do skill 03 viết; mọi con số truy về bảng số liệu G1.)*

## 5. Phong cách

- **Giọng kể:** một người kể chuyện duy nhất (ngôi thứ ba, giọng nam Mỹ trẻ, nhanh, nhiều năng lượng) như kênh mẫu; câu thoại ngắn của nhân vật do người kể đọc.
- **Hình ảnh:** theo kinh thánh `characters/char_2d_trong_3d.md` — nhân vật 2D phẳng tỉ lệ chibi người que, khác dấu hiệu nhận diện kênh mẫu; bối cảnh 3D cách điệu rực màu (đồi Scotland, kênh đào, cầu máng, bánh xe thép); **mỗi cảnh một góc máy** (góc thấp nhìn bánh xe sừng sững, toàn cảnh từ trên cao, cận lát cắt bồn nước, nhìn qua vai), máy quay luôn chuyển động.
- **Phụ đề:** kiểu kênh mẫu — 1–3 từ mỗi nhịp, chữ trắng viền đen, ~70% chiều cao khung.
- **Theme dựng (màu, font):** `keo_ngot` (theo hồ sơ kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Không vẽ công trình thật giống ảnh chụp, không logo:** bánh xe vẽ theo phong cách 3D cách điệu; không dùng ảnh/footage của Bánh xe Falkirk, không logo Scottish Canals hay đơn vị vận hành.
- Không dựng người thật có thể nhận diện (kiến trúc sư, kỹ sư, Nữ hoàng khánh thành…) — nhân vật kỹ sư là hư cấu; phần cuối nói rõ đâu là chuyện thật.
- Chữ trên hình do khuôn dựng gắn, AI không vẽ chữ.
- Khai báo khi đăng: nội dung tạo bằng AI (giọng AI, nhân vật hoạt hình — không giả người thật) theo luật lõi mục 7; **không dành cho trẻ em**.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có.
- **Cuối video:** không có — cắt ngay sau khung phản ứng như kênh mẫu.

## 8. Câu hỏi mở / điều đang phân vân

- **Giả định của Claude** (chủ kênh sửa nếu khác): thời lượng 60 giây; giọng kể Liam như ep03 (đổi theo lựa chọn của chủ kênh ở ep03 nếu khác); câu chuyện kỹ sư bị chế giễu là hư cấu để kể theo khung kênh mẫu, phần sự thật ở cuối.
- Thứ tự làm: ep03 (người tiền sử tạo lửa) vẫn chờ duyệt G0, G1, G2 — hai tập chạy song song được.
