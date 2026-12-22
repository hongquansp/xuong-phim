---
ep_id: ep01_archimedes_eureka
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep01_archimedes_eureka G0 · 2026-12-06: đổi giọng Leo sang phương án B (Liam, cao độ ×1,25) theo lời chủ kênh \"Đổi giọng Leo sang phương án B đi\" — chỉ đổi dòng tts_voices; bản master mới chờ chủ kênh duyệt lại G4"
created: 2026-12-06
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: en                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 55     # thời lượng mục tiêu (giây) — rules.md mục 2: Short 45–65 giây; chọn 55 để còn chỗ cho 8 nhịp mà không vượt 65
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/professor_oops/characters/char_oops_trio_2d.md
topic: "Archimedes và tiếng hét Eureka — thầy Oops lỡ làm tràn bồn tắm của Archimedes, đúng lúc vua Hiero nghi vương miện vàng bị trộn bạc" # chủ đề tập này
main_keyword: "Archimedes Eureka" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: N2lVS1w4EtoT3dr4eOWO
tts_voice_name: "Callum — Husky Trickster (giọng thầy Oops)"
tts_model: eleven_v4
tts_voices: "Professor Oops=N2lVS1w4EtoT3dr4eOWO; Mia=FGY2WhTYpPnrIDTdsKH5@1.06; Leo=TX3LPaxmHKxFdv7VOQHJ@1.25"
speech_rate_sps: 3.6        # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep01_archimedes_eureka

> **Claude điền theo ý tưởng đã đề xuất** (chủ kênh: "Làm thử 1 video về chủ đề phát hiện ra định luật Ác-si-mét (Archimedes) đi" · "Hãy tự làm theo đề xuất nhé", 2026-12-06). Tập thử đầu tiên của kênh, nhân vật Kiểu 2 (khối đồ chơi 3D).
> Duyệt bằng `/approve ep01_archimedes_eureka G0`. Các bước sau không chạy khi G0 chưa duyệt.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Cách kể theo **khung 8 nhịp** của `rules.md` mục 4 (đúc kết từ khảo sát kênh mẫu T-032, không chép câu chuyện hay lời của họ).

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- —

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Professor Oops lỡ tay đưa hai học trò về thành Syracuse thế kỷ 3 trước Công nguyên, đúng lúc vua Hiero nghi thợ kim hoàn trộn bạc vào vương miện vàng và giao Archimedes tìm cách kiểm mà không được làm hỏng vương miện. Thầy lỡ làm tràn nước bồn tắm của Archimedes — và chính lúc đó Archimedes hét "Eureka!". Câu hỏi trung tâm: *làm sao biết một vương miện có bị pha bạc mà không cần đập vỡ nó?*
- **Góc tiếp cận riêng:**
  - Hài kịch "thầy lỡ tay gây ra phát minh": cái hỏng của thầy chính là cú lật (nhịp 6).
  - **Nói thật phần giai thoại** ở nhịp 7: chuyện bồn tắm và tiếng "Eureka" chỉ được kể lại rất lâu sau thời Archimedes; điều Archimedes thật sự để lại là nguyên lý lực đẩy trong sách *Về các vật nổi*. Nhiều video khác kể chuyện bồn tắm như sự thật — kênh mình kể vui nhưng nói rõ đâu là thật.
  - Giải thích bằng hình (luật dự án mục 1): vương miện và một khối vàng cùng nặng nhưng làm tràn lượng nước khác nhau.
- **Tài liệu sẵn có:** — (nghiên cứu ở bước G1). Các ý cần kiểm chứng, **chưa được dùng như sự thật** trước khi có nguồn:
  - người kể chuyện bồn tắm là Vitruvius (sách *De Architectura*, quyển 9), khoảng 200 năm sau khi Archimedes mất;
  - Galileo (bài *La Bilancetta*, 1586) cho rằng cách đo nước tràn quá thiếu chính xác và đề xuất cách dùng cân thủy tĩnh;
  - nguyên lý trong *Về các vật nổi*: vật nhúng trong chất lỏng bị đẩy lên bằng trọng lượng phần chất lỏng nó chiếm chỗ.

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — người nói tiếng Anh 13–34 tuổi, thích hoạt hình hài và "fun facts"; video **không dành cho trẻ em**.
- **Họ đã biết gì / chưa biết gì:** nhiều người đã nghe "Eureka" và chuyện bồn tắm; ít người biết đó có thể là giai thoại kể lại sau gần hai thế kỷ, và ít người nói được nguyên lý lực đẩy bằng một câu.
- **Sau khi xem, họ sẽ:** nhớ được nguyên lý bằng một hình ảnh (cùng cân nặng, khác lượng nước tràn), cười vì thầy Oops, và muốn xem tập sau.

## 4. Thông điệp cốt lõi (1 câu)

> Vương miện pha bạc cùng cân nặng nhưng to hơn vàng thật nên làm tràn nhiều nước hơn — còn tiếng "Eureka!" trong bồn tắm nhiều khả năng chỉ là chuyện kể lại rất lâu sau. *(Câu tiếng Anh do skill 03 viết; mọi con số phải truy về bảng số liệu G1.)*

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh — hài lỡ tay, nhịp nhanh; thầy tự tin mà hậu đậu, Mia tỉnh bơ vặn lại, Leo ham ăn phụ họa.
- **Phong cách hình ảnh:** theo kinh thánh nhân vật `characters/char_oops_trio_2d.md` bản 3 — dùng nguyên văn các khối mục 7 (STYLE_ANCHOR, CHARACTER_*, CHARACTER_HISTORICAL, NEGATIVE, CUTOUT, BACKGROUND_ANCHOR, BACKGROUND_NEGATIVE). Bộ ba lấy từ **thư viện tư thế** (kinh thánh mục 9), cảnh có nhân vật dựng bằng `anim_scene` trên nền 3D cách điệu vẽ riêng.
- **Theme dựng (màu, font):** `keo_ngot` (theo hồ sơ kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Vai của tập:** `Professor Oops`, `Mia`, `Leo` (giọng đã có trong `tts_voices` ở trên) + nhân vật lịch sử `Archimedes` và (nếu cần) `King Hiero` — chọn giọng trong `project.json → voice.guest_voices`, ghi ở frontmatter kịch bản (skill 03). Thầy vừa kể vừa diễn, không có Người dẫn riêng (`rules.md` mục 3).
- **Nhân vật lịch sử** vẽ theo khối CHARACTER_HISTORICAL: khối đầu khác bộ ba; Archimedes **luôn quấn khăn tắm hoặc mặc áo choàng** (không khỏa thân, kể cả cảnh chạy ra phố); vua Hiero đội vương miện vàng. Không chép chân dung, tượng hay tranh cụ thể nào.
- Không nói "Archimedes chạy trần truồng" như sự thật; nếu nhắc thì nói là theo lời kể của Vitruvius.
- Chữ trên hình (vd "EUREKA!", tên thành Syracuse) do khuôn dựng gắn, AI không vẽ chữ.
- Kiểm trùng lời với phụ đề kênh mẫu (`rules.md` mục 4) trước khi bàn giao kịch bản.
- Khai báo khi đăng: nội dung tạo bằng AI (giọng AI, nhân vật hoạt hình — không giả người thật) theo luật lõi mục 7; **không dành cho trẻ em**.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có (Short — kết ngay ở punchline, `rules.md` mục 4 nhịp 8).
- **Cuối video:** theo kênh, thầy nói nhanh trong một câu nếu còn chỗ: "Follow so you don't miss the next time I break history." *(Dịch: Theo dõi kênh để không bỏ lỡ lần tới tôi làm hỏng lịch sử.)* Chưa có tập sau để dẫn sang.

## 8. Câu hỏi mở / điều đang phân vân

- **Giả định của Claude** (chủ kênh sửa nếu khác): thời lượng 55 giây; giọng Leo dùng phương án A (Jessica); DNA nhịp độ mượn theo hồ sơ kênh (`dna_kechuyen_nghichly_nhanvat_short.json`) — DNA chính thức của kênh chưa có.
- Nếu nghiên cứu cho thấy chi tiết vua Hiero/vương miện cũng chỉ có trong lời kể của Vitruvius → giữ trong truyện nhưng nhịp 7 nói rõ.
