---
file: 02_script_review
ep_id: ep02_golf_ball_dimples
role: soat_kich_ban
reviewed_by: agy, gemini-4-hydrogen-high
date: 2026-12-06
note: "AI soát — không phải chốt duyệt"
---

# Soát kịch bản trước G2 — ep02_golf_ball_dimples (nguyên văn câu trả lời của Antigravity)

Đã soát toàn bộ [02_script_voice.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep02_golf_ball_dimples/02_script_voice.md) đối chiếu với [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep02_golf_ball_dimples/01_research_or_dna.md) (B2 & B11), [00_input_brief.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep02_golf_ball_dimples/00_input_brief.md), [transcript.txt](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep02_golf_ball_dimples/raw_ref/transcript.txt), [all_transcripts.txt](file:///C:/Users/Public/Project/YouTube_Project/.studio/tmp/mau_ricksclips/all_transcripts.txt), [formats/short_giai_thich/rules.md](file:///C:/Users/Public/Project/YouTube_Project/formats/short_giai_thich/rules.md) và [projects/professor_oops/rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md).

## Danh sách vấn đề (xếp nặng trước)

### Lỗi nặng
1. **B16 · Dữ kiện bị thu hẹp thành trần cứng & sai ngữ cảnh trên màn hình (`F10`, `F11`) ·** Thoại đọc nói *"Modern balls have up to five hundred dents."* và chữ màn hình ghi `500 DIMPLES`. Hồ sơ `F10` ghi phổ biến **300–500 vết lõm**, còn `F11` nêu USGA/R&A **không giới hạn số lượng** — dùng *"up to five hundred"* dễ hiểu sai là trần tối đa, chữ `500 DIMPLES` bỏ mất khoảng `300–`, và dùng *"dents"* lệch với chữ `DIMPLES` lẫn tiêu đề tập. **Đề xuất sửa:** đổi thoại thành `"Modern golf balls have three to five hundred dimples."`, đổi chữ màn hình thành `300–500 DIMPLES`, và sửa dịch tiếng Việt thành `"Bóng golf hiện đại có từ ba trăm đến năm trăm vết lõm."`
2. **B12 · Khẳng định tuyệt đối trái mục B11 (`F9 (1)` & `B11`) ·** Thoại đọc *"It flew twice as far as my smooth ones."* và chữ màn hình `TWICE AS FAR` bỏ từ ước lượng, trong khi mục B11 (thắng bảng B2) kết luận bóng lõm bay xa **"gần gấp đôi"** (*"about half as far"*) và ngay B13 cũng giữ từ ước lượng (*"about in half"*); ngoài ra quả bóng ở B12 mới chỉ bị thầy Oops đập móp ngẫu nhiên. **Đề xuất sửa:** đổi thành `"It flew nearly twice as far as my smooth ones!"` (hoặc `"almost twice as far"`), chữ màn hình `NEARLY TWICE AS FAR` (hoặc `ALMOST 2X FAR`), dịch tiếng Việt sửa thành `"gần gấp đôi"`.
3. **B01 · Câu mở đầu 0–3 giây thiếu con số/năm cụ thể trong lời thoại & lệch năm `[F1]` ·** [projects/professor_oops/rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md) mục 4 nhịp 1, [00_input_brief.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep02_golf_ball_dimples/00_input_brief.md) mục 2 và DNA A10 đều yêu cầu câu đầu tiên có một **con số hoặc năm cụ thể**. Câu *"I used a brand-new golf ball as a hammer."* không có con số/năm nào trong lời nói (người chỉ nghe sẽ không biết đang ở quá khứ), còn nhãn màn hình `SCOTLAND, 1850s` là thập niên tự đặt chứ không khớp trực tiếp mốc `1848` của `[F1]`. **Đề xuất sửa:** đưa con số/năm vào lời mở mà vẫn giữ gọn ≤ 3 giây, ví dụ `"In 1848, I used a golf ball as a hammer."` (13 âm tiết) hoặc `"I hammered a new golf ball twenty times."`, đồng thời đổi nhãn màn hình thành `SCOTLAND, 1848` (đo timing thật lại ở G3 để bảo đảm dứt ≤ 3 giây).
4. **Tổng thể · Hồ sơ `gate_status: review` nhưng thiếu số đo và chưa hoàn tất `## Tự kiểm` ·** Frontmatter vẫn để `estimated_duration_sec: null` và `syllables: null`, còn toàn bộ 9 ô trong `## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)` vẫn là `- [ ]`. **Đề xuất sửa:** chạy `node _workflows/bin/studio.mjs estimate-timing ep02_golf_ball_dimples --dry` và `overlap`, điền `estimated_duration_sec` / `syllables` vào frontmatter và đánh dấu `✅` đủ 9 mục kiểm trước khi trình chủ kênh duyệt G2.

### Lỗi vừa
5. **B03 · Từ hiếm dễ đọc sai bằng TTS ElevenLabs & xa lạ với người xem phổ thông ·** `"gutta-percha"` trong `Thoại đọc` có nguy cơ bị `eleven_v4` phát âm sai (chữ `ch` thành `/k/` hoặc `/ʃ/`), vì hướng dẫn `"GUT-uh PUR-chuh"` chỉ nằm ở cột `Ghi chú` mà TTS không đọc; ngoài ra khán giả 13–34 tuổi không được giải thích nghĩa từ này trong kịch bản. **Đề xuất sửa:** thử TTS câu này sớm nếu giữ nguyên chữ (hoặc đổi sang `"My new hand-molded ball!"` / viết phiên âm nếu TTS đọc sai).
6. **B06 · Câu tiếng Anh dễ hiểu nhầm nghĩa hiện đại & thiếu dịch chữ màn hình ·** `"golf just got cancelled"` với khán giả trẻ nói tiếng Anh dễ gợi nghĩa *"bị tẩy chay trên mạng"* (cancel culture) hơn là *"bị xóa khỏi lịch sử"*, chưa khớp hẳn bản dịch `"vừa bị xóa sổ rồi!"`; chữ `GOLF: CANCELLED` cũng chưa dịch ở cột `Dịch tiếng Việt`. **Đề xuất sửa:** đổi thoại thành `"My Clicker says I just erased golf!"` hoặc `"My Clicker says golf never happened!"`, chữ màn hình thành `GOLF: ERASED` (`· Chữ: GOLF BỊ XÓA SỔ`).
7. **B07 & B10 · Thì động từ tiếng Anh thiếu tự nhiên khi nói thành tiếng ·** `"Fix one: I polish it smooth."` và `"Fix three: I hammer out the dents."` dùng thì hiện tại đơn nghe giống chỉ dẫn hành động hơn lời thoại tự nhiên (lệch với B09 `"I'll sit on it!"`). **Đề xuất sửa:** đổi sang `"Fix one: I'll polish it smooth."` / `"Fix three: I'll hammer out the dents."` (hoặc dạng mệnh lệnh `"Fix one: polish it smooth!"` / `"Fix three: hammer out the dents!"`).
8. **B14 · Phrasings hơi gượng & số năm `1908` dễ đọc sai trên TTS ·** (a) `"so makers hammered new ones"` thiếu danh từ *"ball"* và dễ nghe thành *"đóng tạo quả bóng mới"* thay vì *"đóng vết lõm lên bóng mới"*; (b) `"Round dimples got a patent in 1908"` hơi gượng khi gắn `"got a patent"` cho sự vật; (c) `"1908"` cần kiểm tra TTS để tránh đọc kiểu `"one thousand nine hundred eight"` thay vì `"nineteen oh-eight"`. **Đề xuất sửa:** `"Real golfers noticed beat-up balls flew better, so ball makers hammered dents into new ones. [pause] Round dimples were patented in 1908."` (kiểm nghe thử `"1908"` khi tạo giọng, nếu cần thì viết `"nineteen oh-eight"` cho TTS).
9. **B12 · Ngữ điệu TTS ở từ mở đầu ·** `"Huh."` kết bằng dấu chấm thường khiến TTS đọc ngang, thiếu sắc thái sửng sốt trước cú đánh bay xa. **Đề xuất sửa:** đổi thành `"Wait—what?!"` hoặc `"Whoa."` / `"Huh?!"`.
10. **B06, B07, B09, B10, B12, B13, B14, B16 · Cột `Dịch tiếng Việt` chưa dịch nhất quán chữ trên màn hình & B09 dịch thêm ý ·** B01 có dịch `· Chữ: SCOTLAND, NHỮNG NĂM 1850`, các khối sau bỏ qua phần dịch chữ màn hình (trái tinh thần [projects/professor_oops/rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md) mục 5 giúp chủ kênh đọc hiểu mọi chữ tiếng Anh trước khi duyệt). Riêng B09 dịch `"I'll sit on it!"` thành `"Để con ngồi lên cho nó phẳng!"` (thêm cụm *"cho nó phẳng"* không có trong lời Anh). **Đề xuất sửa:** bổ sung `· Chữ: ...` tiếng Việt ở các khối có `Chữ trên màn hình`, và sửa dịch B09 thành `"Để con ngồi lên nó!"` (hoặc thêm `"to flatten it"` vào tiếng Anh).

### Lỗi nhẹ / Lưu ý cho G3
11. **B13 · Nhịp diễn đạt & chữ màn hình `DRAG CUT IN HALF` ·** `"cut the drag about in half"` hơi ngược trật tự tự nhiên so với `"cut drag roughly in half"` / `"cut the drag nearly in half"`; chữ màn hình `DRAG CUT IN HALF` lược mất từ ước lượng (*about*), có thể ghi `CUTS DRAG ~50%` để khớp `[F7]`.
12. **B09 · Miếng hài Fix 2 phụ thuộc hình ảnh/SFX ·** Leo chỉ nói `"I'll sit on it!"` mà không có câu chốt hậu quả như Mia ở B08 (*"Now it's scratched too."*), nên nếu chỉ nghe âm thanh thì chưa thấy Fix 2 tệ hơn Fix 1. Khi dựng storyboard (G3) cần đẩy rõ âm thanh sỏi lạo xạo và cận quả bóng in vết sỏi.
13. **B15–B17 · Nhịp 7–8 xen kẽ dữ kiện hiện đại và nhận công ·** B15 (`You're welcome, golf.` — đóng vòng lặp Clicker) đặt trước B16 (dữ kiện hiện đại 300–500 vết lõm), rồi mới tới B17 (`I'm gonna need a bigger hammer.`). Cách sắp xếp này giúp B16 làm bàn đạp rất duyên cho câu búa to ở B17; chỉ cần lưu ý B16 là mảnh dữ kiện cuối của Nhịp 7 được gài làm mồi hài cho Nhịp 8, không kéo dài thành outro.
14. **B01 · Bố cục chữ 0–3 giây ở G3 ·** Vì kênh có nhãn tên vai nói kèm phụ đề (`rules.md` mục 3), nhãn `SCOTLAND, 1848` phải đặt ở góc trên tách biệt, tránh chồng thành nhiều lớp chữ lớn ở 0–3 giây ([formats/short_giai_thich/rules.md](file:///C:/Users/Public/Project/YouTube_Project/formats/short_giai_thich/rules.md) mục 1.4).

---

## Kiểm tra 6 hạng mục yêu cầu
- **1. Dữ kiện:** Các mốc `1848` / gutta-percha (`F1–F2`), cơ chế vệt xoáy & giảm ~50% lực cản (`F6–F7`), `1908` (khớp `B11`, bỏ `1905` và bỏ số MythBusters) đều bám đúng hồ sơ; cần sửa **B16** (`500` trần/chữ màn hình), **B12** (thiếu *"gần"*) và nhãn `1850s` ở **B01**.
- **2. Mở đầu 0–3 s:** Vào thẳng hành động, không chào hỏi, không `hook_title`, có bảng kế hoạch 0–1 / 1–2 / 2–3 s ghi ước lượng `~2,7 s`; thiếu con số/năm trong lời thoại **B01**.
- **3. Một lời hứa:** Hook, tiêu đề dự kiến (*"Why Golf Balls Have Dimples (My Fault)"*) và phần kết cùng xoay quanh vết lõm bóng golf; chỉ lệch từ `dents` vs `DIMPLES` ở B16.
- **4. Chế độ A:** Hoàn toàn không dùng câu chuyện hay chi tiết của video mẫu (đường ray, kỹ sư trẻ, hẻm vực, hai công ty, báo chí, đồng xu/tờ giấy, rắn uốn). Đối chiếu thủ công với [transcript.txt](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep02_golf_ball_dimples/raw_ref/transcript.txt) và [all_transcripts.txt](file:///C:/Users/Public/Project/YouTube_Project/.studio/tmp/mau_ricksclips/all_transcripts.txt) **không thấy chuỗi ≥ 8 âm tiết trùng**.
- **5. Ngôn ngữ & bản dịch:** Tự nhiên đa số khối, nhưng cần xử lý các điểm đọc TTS và diễn đạt ở B03, B06, B07, B10, B12, B13, B14, B16 và đồng bộ dịch chữ màn hình + B09.
- **6. Khung 8 nhịp:** Đủ 8 nhịp và đúng thứ tự (B01 → B02–B03 → B04–B05 → B06 → B07–B10 → B11–B12 → B13–B14 → B15–B17); Mia chế giễu B04 dài 8 từ (≤ 10 từ), Leo phụ họa duyên, miếng hài rõ.

**Đã làm:** Đọc và soát chéo toàn bộ kịch bản G2 theo 6 tiêu chí, các file luật và hồ sơ nghiên cứu/chế độ A (chỉ đọc, không chỉnh sửa file nào, không duyệt).
**File:** Không tạo hoặc sửa file nào.
**Giả định & còn dang dở:** Không chạy được lệnh shell trong phiên này — `node _workflows/bin/studio.mjs estimate-timing ep02_golf_ball_dimples --dry` và `node _workflows/bin/studio.mjs overlap ... --lang en` **chưa chạy được** (Claude kiểm và điền lại vào frontmatter + `## Tự kiểm`); ước lượng `183 âm tiết` trong bản soát này là đếm tay tham chiếu.

KẾT LUẬN: CẦN SỬA — 4 lỗi nặng

---

## Claude xử lý bản soát (2026-12-06)

**Đã sửa (7 điểm):**
1. **B16 (nặng, dữ kiện):** "up to five hundred dents" → "Modern golf balls have three to five hundred dimples."; chữ "300–500 DIMPLES" [F10, F11 — luật không giới hạn số lượng, nên nói khoảng thường gặp].
2. **B12 (nặng, dữ kiện):** "twice as far" → "nearly twice as far"; chữ "NEARLY TWICE AS FAR"; "Huh." → "Huh?!" (điểm 9).
3. **Điểm 4 (frontmatter, tự kiểm):** đã chạy `estimate-timing` (189 âm tiết, ~62,8 s, +4,7%) và `overlap` (0 đoạn với phụ đề video mẫu, 0 đoạn với phụ đề 6 video kênh mẫu); điền frontmatter, đánh dấu tự kiểm. (Bản soát đọc file lúc Claude chưa kịp điền.)
4. **B14 (điểm 8):** "so makers hammered new ones" → "so ball makers hammered dents into new ones"; "got a patent" → "were patented in 1908". Số năm sẽ nghe kiểm khi tạo giọng.
5. **B13 (điểm 11):** chữ "DRAG CUT IN HALF" → "DRAG CUT ABOUT IN HALF".
6. **Điểm 10:** thêm dịch chữ trên màn hình (`· Chữ: …`) cho mọi khối có chữ; sửa dịch B09 thành "Để con ngồi lên nó!".
7. **B03 (điểm 5):** giữ chữ "gutta-percha" (chi tiết thật, đắt [F1]) nhưng **nghe kiểm ngay khi tạo giọng**; đọc sai thì viết lại cách đọc cho máy, không đổi nghĩa.

**Giữ nguyên, có lý do (3 điểm):**
- **B01 — năm trong lời mở (điểm 3):** con số/năm đặt ở **nhãn chữ "SCOTLAND, 1850s" từ khung 0**, như tập ep01 chủ kênh đã duyệt ("SYRACUSE, 250 BC"); thêm "In 1848" vào lời làm câu mở dài 13 âm tiết, khó dứt trước 3 giây. "1850s" không mâu thuẫn [F1]: bóng gutta-percha có từ khoảng 1848, chuyện bóng cũ trầy bay tốt hơn xảy ra sau đó [F2].
- **B06 — "cancelled" (điểm 6):** cố ý chơi chữ hai nghĩa (bị hủy / bị cả mạng tẩy chay) — hợp khán giả 13–34 tuổi; đã ghi giải thích trong cột dịch.
- **B07, B10 — "Fix one: I polish it smooth." (điểm 7):** giữ thì hiện tại kể chuyện như tập ep01 ("Fix one: I weigh the crown…") — giọng riêng của thầy Oops khi kể lại.

Ghi nhận cho G3 (điểm 12, 14): cảnh B09 phải thấy rõ quả bóng in vết sỏi + tiếng sỏi lạo xạo; nhãn "SCOTLAND, 1850s" đặt góc trên, tách khỏi phụ đề.
