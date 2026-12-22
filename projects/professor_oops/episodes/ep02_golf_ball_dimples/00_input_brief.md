---
ep_id: ep02_golf_ball_dimples
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"    # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep02_golf_ball_dimples G0 · 2026-12-06: đổi giọng Leo sang phương án B (Liam, cao độ ×1,25) theo lời chủ kênh \"Đổi giọng Leo sang phương án B đi\" — chỉ đổi dòng tts_voices; bản master mới chờ chủ kênh duyệt lại G4"
created: 2026-12-06
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: A                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: en                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 60     # thời lượng mục tiêu (giây) — rules.md mục 2: Short 45–65 giây; video mẫu dài 65 giây, chọn 60 để dư chỗ sau khi đo giọng thật
sample_url: https://www.youtube.com/shorts/7xS87iActkU # video mẫu "Why Perfect Railroads Don't Work" (@RicksClips3000)
dna_ref: null               # chế độ A: DNA rút từ chính video mẫu ở bước G1 (/analyze-sample) — dự kiến thành DNA mặc định của kênh (khảo sát T-032 mục 7.3)
char_ref: projects/professor_oops/characters/char_oops_trio_2d.md
topic: "Vì sao bóng golf phải có vết lõm — thầy Oops lỡ làm móp quả bóng mới tinh của một thợ làm bóng ở Scotland thế kỷ 19, ai cũng chê hỏng, nhưng chính quả móp lại bay xa nhất" # chủ đề tập này
main_keyword: "golf ball dimples" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: N2lVS1w4EtoT3dr4eOWO
tts_voice_name: "Callum — Husky Trickster (giọng thầy Oops)"
tts_model: eleven_v4
tts_voices: "Professor Oops=N2lVS1w4EtoT3dr4eOWO; Mia=FGY2WhTYpPnrIDTdsKH5@1.06; Leo=TX3LPaxmHKxFdv7VOQHJ@1.25"
speech_rate_sps: 3.6        # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng — tập ep01: ước lượng 59,7 s, đo thật 59,2 s → giữ 3,6
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep02_golf_ball_dimples

> **Claude điền theo lời chủ kênh** "làm 1 video tương tự như này xem nào" (kèm link video mẫu, 2026-12-06). Chủ đề là **đề xuất của Claude** — chủ kênh đổi được trước khi duyệt.
> Duyệt bằng `/approve ep02_golf_ball_dimples G0`. Các bước sau không chạy khi G0 chưa duyệt.

## 1. Chế độ sản xuất

- [x] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [ ] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- **Link:** https://www.youtube.com/shorts/7xS87iActkU — *"Why Perfect Railroads Don't Work"*, kênh `@RicksClips3000` (kênh mẫu của dự án, khảo sát T-032).
- **Vì sao chọn video này:** khoảng 33 triệu lượt xem, 602 nghìn lượt thích (đo ngày 2026-12-06); video mạnh thứ hai của kênh mẫu. Dài 65 giây, kể liền một mạch, không chào hỏi, kết ngay ở cú lật.
- **Muốn học điều gì nhất:**
  - khung **"bị cười nhạo vì một chỗ trông như lỗi → chính chỗ đó cứu cả câu chuyện"**;
  - câu mở có một con số cụ thể;
  - câu chế giễu ngắn và buồn cười;
  - **dấu hiệu lạ lặp lại 3 lần có mốc thời gian** (kiểu "tháng 5… tháng 7…");
  - cú lật xảy ra đúng lúc kịch tính nhất, rồi cắt ngay.
  - Bóc DNA này để làm **DNA mặc định của kênh** (khảo sát T-032 mục 7.3).
- **Chủ đề của MÌNH sẽ kể bằng cấu trúc đó:** **vết lõm trên bóng golf.** Quả bóng nhẵn "hoàn hảo" lại bay ngắn; vết lõm trông như hỏng lại giúp bóng bay xa. Cùng kiểu bất ngờ "trông sai mà đúng" như khe hở trên đường ray, nhưng là **chủ đề, câu chuyện và lời hoàn toàn khác**. Ghép vào khung 8 nhịp của kênh (`rules.md` mục 4): thầy Oops lỡ làm móp quả bóng mới của một thợ làm bóng Scotland thế kỷ 19, bị cả sân golf chê cười, rồi quả móp bay xa nhất — thợ làm bóng nảy ra ý tưởng tự đóng vết lõm lên bóng.
- **Tuyệt đối không lấy gì:** chuyện đường ray, kỹ sư trẻ, hẻm núi, hai công ty đua nhau, tờ báo, đồng xu/tờ giấy trong khe, đường ray uốn như rắn; không dùng lại câu nào hay câu nối đặc trưng của video mẫu. Kiểm trùng lời: không có chuỗi ≥ 8 âm tiết trùng `raw_ref/transcript.txt` và `.studio/tmp/mau_ricksclips/all_transcripts.txt` (`studio.mjs overlap … --lang en`). Không dùng hình, nhạc, bố cục chữ đặc trưng của kênh mẫu.

### Nếu chế độ B — Ý tưởng gốc
- —

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — người nói tiếng Anh 13–34 tuổi, thích hoạt hình hài và "fun facts"; video **không dành cho trẻ em**.
- **Họ đã biết gì / chưa biết gì:** ai cũng thấy bóng golf có lỗ lõm; ít người biết bóng nhẵn bay ngắn hơn hẳn, và vết lõm từng bắt đầu từ những quả bóng **bị móp vì dùng lâu**.
- **Sau khi xem, họ sẽ:** nhớ một hình ảnh (bóng nhẵn kéo theo vệt xoáy lớn phía sau, bóng lõm thì vệt xoáy nhỏ), cười vì thầy Oops, và muốn xem tập sau.

## 4. Thông điệp cốt lõi (1 câu)

> Vết lõm làm không khí ôm sát quả bóng lâu hơn nên vệt xoáy phía sau nhỏ lại, lực cản giảm — vì vậy quả bóng "trông như hỏng" bay xa hơn hẳn quả nhẵn. *(Câu tiếng Anh do skill 03 viết; mọi con số phải truy về bảng số liệu G1.)*

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh — hài lỡ tay, nhịp nhanh; thầy tự tin mà hậu đậu, Mia tỉnh bơ vặn lại, Leo ham ăn phụ họa.
- **Phong cách hình ảnh:** theo kinh thánh nhân vật `characters/char_oops_trio_2d.md` bản 3 — dùng nguyên văn các khối mục 7. Bộ ba lấy từ **thư viện tư thế** (12 tư thế + `oops_nhay_bom`, `oops_truot` mới thêm ở ep01); cảnh có nhân vật dựng bằng `anim_scene` trên nền 3D cách điệu vẽ riêng (sân golf ven biển Scotland, xưởng làm bóng).
- **Giải thích bằng hình** (`rules.md` mục 1): hai quả bóng bay cạnh nhau — bóng nhẵn kéo vệt xoáy to, bóng lõm vệt xoáy nhỏ; phóng to bề mặt bóng.
- **Theme dựng (màu, font):** `keo_ngot` (theo hồ sơ kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Vai của tập:** `Professor Oops`, `Mia`, `Leo` + nhân vật lịch sử **không tên** (thợ làm bóng, một tay golf hay chế giễu) — chọn giọng trong `project.json → voice.guest_voices`, ghi ở frontmatter kịch bản (skill 03). Thầy vừa kể vừa diễn, không có Người dẫn riêng (`rules.md` mục 3).
- **Nhân vật lịch sử** vẽ theo khối CHARACTER_HISTORICAL. Không vẽ giống người thật hay danh thủ golf nào; không chép chân dung hay ảnh cụ thể.
- **Không thương hiệu:** không logo hay tên hãng bóng/gậy golf, không giải đấu có thật.
- Chuyện "thầy làm móp quả bóng" là **hư cấu hài**. Nhịp 7 nói rõ phần thật: người chơi thế kỷ 19 nhận thấy bóng cũ bị trầy bay tốt hơn, và thợ làm bóng bắt đầu tự đóng vết lên bóng. Chi tiết nào chưa chắc thì ghi là theo lời kể.
- Chữ trên hình do khuôn dựng gắn, AI không vẽ chữ.
- Khai báo khi đăng: nội dung tạo bằng AI (giọng AI, nhân vật hoạt hình — không giả người thật) theo luật lõi mục 7; **không dành cho trẻ em**.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có (Short — kết ngay ở punchline, `rules.md` mục 4 nhịp 8).
- **Cuối video:** không CTA riêng — cắt ngay ở punchline như video mẫu và tập ep01.

## 8. Câu hỏi mở / điều đang phân vân

- **Thứ tự các bước:** G0 → `/analyze-sample` (bóc DNA video mẫu: PHẦN A của `01_research_or_dna.md` + file `templates_dna/dna_…json`) → nghiên cứu chủ đề golf, ghi **PHẦN B vào cuối cùng file, giữ nguyên PHẦN A** → G1 → kịch bản → G2 …
- **Các ý cần kiểm chứng ở bước nghiên cứu** (chưa được dùng như sự thật):
  - bóng nhựa gutta-percha ("guttie") thay bóng lông vũ từ khoảng năm 1848;
  - người chơi nhận thấy bóng guttie cũ bị trầy, móp bay xa và ổn định hơn bóng mới nhẵn;
  - thợ làm bóng bắt đầu đóng búa tạo vết lên bóng, rồi đúc khuôn có hoa văn;
  - kiểu vết lõm tròn được cấp bằng sáng chế ở Anh năm 1905 (William Taylor);
  - cơ chế: vết lõm làm lớp không khí sát bề mặt chuyển sang rối, bám bóng lâu hơn, vệt xoáy phía sau nhỏ lại, lực cản giảm (có thể khoảng một nửa); kết hợp bóng xoáy ngược tạo lực nâng;
  - bóng nhẵn bay được khoảng bao xa so với bóng lõm;
  - một quả bóng hiện nay có khoảng 300–500 vết lõm.
- **Giả định của Claude** (chủ kênh sửa nếu khác): thời lượng 60 giây; giọng Leo vẫn dùng phương án A (Jessica ×1,15) cho tới khi chủ kênh quyết đổi ở ep01.
- **Chủ đề khác nếu chủ kênh không ưng** (cùng kiểu "trông sai mà đúng"): mũi tàu hình củ hành (mũi tàu phình tròn dưới nước giúp tàu chạy êm hơn mũi nhọn); cột thu lôi đầu nhọn và đầu tròn.
