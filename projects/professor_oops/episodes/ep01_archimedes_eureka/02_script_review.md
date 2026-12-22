---
file: 02_script_review
ep_id: ep01_archimedes_eureka
role: soat_kich_ban
reviewed_by: agy, gemini-4-hydrogen-high
date: 2026-12-06
note: "AI soát — không phải chốt duyệt"
reviewed_version: "bản nháp 16 khối, 174 âm tiết, ~58,4 s (trước khi sửa)"
---

### Kết quả soát kịch bản [02_script_voice.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/02_script_voice.md) (trước G2)

#### Danh sách vấn đề (xếp nặng trước)

**Lỗi nặng (cần sửa trước khi trình G2)**

1. **B01–B02 (và mục Lời hứa / Kế hoạch 0–3 giây) · Lệch "Một lời hứa", quá 3 giây ở tốc độ kênh và thiếu chi tiết số/năm trong câu đầu** ([formats/short_giai_thich/rules.md](file:///C:/Users/Public/Project/YouTube_Project/formats/short_giai_thich/rules.md#L19-L25); [rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md#L48)) ·
   - *Vấn đề:* (a) Nội bộ file đang tự mâu thuẫn lời hứa: dòng 25 hứa *cách bắt vương miện giả + chuyện Eureka thật đến đâu*, trong khi dòng 32 và tiêu đề dự kiến `"I Caused Archimedes' Eureka"` lại hứa *thầy Oops gây ra tiếng Eureka*, còn B15–B16 kết bằng Galileo. (b) Câu `B01` (`I just cannonballed into Archimedes' bath.`) dài **12 âm tiết** — ở `speech_rate_sps: 3.6` của kênh mất **~3,33 giây** (vượt trần 3 giây), còn kể cả ở `4,6` âm tiết/giây của riêng giọng thầy cũng ~2,61 giây (chứ không phải `~2,4 giây` với 11 âm tiết như dòng 34 ghi) và vẫn chậm hơn mục tiêu ≤ 2 giây. (c) Hết `B01` người xem mới nghe nhảy vào bồn, chưa thấy ý gây tò mò chính (`Eureka` hay bài toán vương miện mãi tới `B02`/`B04`). (d) Vi phạm nhịp 1 (`rules.md` mục 4): câu đầu Thoại đọc **không có con số hay năm** (`250 BC` chỉ đặt ở chữ góc màn hình).
   - *Đề xuất sửa:* Thống nhất một lời hứa xuyên suốt giữa dòng 25, dòng 32, hook `B01`, tiêu đề và kết (vd trọng tâm: *thầy Oops lỡ tay gây ra "Eureka!" — và sự thật đằng sau tiếng hét đó*). Rút gọn `B01` xuống ~7–9 âm tiết có năm/số và dính thẳng vào `Eureka` trong ≤ 2–2,5 giây, vd: `"In 250 BC, I ruined Archimedes' Eureka bath."` *(hoặc hành động trực tiếp kèm năm/số: `"250 BC—I just cannonballed Archimedes' Eureka bath!"`)*.

2. **B02–B04 · Sai thứ tự Khung 8 nhịp, thiếu Leo phụ họa ở Nhịp 3 và mâu thuẫn tình huống** ([rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md#L47-L55)) ·
   - *Vấn đề:* `rules.md` mục 4 yêu cầu đi *đủ 8 nhịp theo đúng thứ tự*. Hiện kịch bản xếp `B02` (Nhịp 2) → `B03` (Nhịp 3: Mia chế giễu) → `B04` (`"Nhịp 2 bổ sung (bài toán)"`), làm đảo thứ tự `2 → 3 → 2`. Đồng thời, Nhịp 3 bắt buộc *"Leo phụ họa"* nhưng `B03` hoàn toàn vắng bóng Leo (cả thoại lẫn hình). Ngoài ra, Mia nói `"No bath, no Eureka"` ở `B03` trong khi ở `B02` thầy Oops đang ngồi chễm chệ trong bồn tắm (có bồn tắm, chỉ là bị thầy phá).
   - *Đề xuất sửa:* Đặt phần bài toán của Archimedes (`B04`) **trước** lời mỉa của Mia để hoàn chỉnh Nhịp 2 (đặt cược: không giải được bài toán vương miện thì lịch sử gãy), rồi mới vào Nhịp 3 (Mia buông câu mỉa ≤ 10 từ + thêm động tác/câu phụ họa ngắn của Leo). Sửa câu của Mia thành `"You ruined his bath. No Eureka."` (6 từ) cho khớp cảnh.

3. **B10–B11 · Đứt gãy logic vật lý/hình ảnh và mâu thuẫn dữ kiện giữa hai khối** ([01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/01_research_or_dna.md#L62-L63)) ·
   - *Vấn đề:* Ở `B10`, thầy Oops ôm cả vương miện lẫn khối vàng rơi chung xuống **một bồn tắm** cùng toàn thân thầy (`nước tràn ồ ạt qua thành bồn`). Nhưng sang `B11`, Archimedes lại chỉ vào **hai vũng nước tràn to nhỏ khác nhau** và kết luận `"The crown spilled more water than the gold"`. Một bồn tắm cùng lúc 3 vật rơi vào không thể tạo ra 2 vũng nước tách biệt để so sánh vương miện với khối vàng; đồng thời trong bồn tắm rộng, chênh lệch 1 kg vàng/bạc pha 30% chỉ là 13 ml (`F10`, dâng ~0,41 mm trong chậu 20 cm theo `F11`).
   - *Đề xuất sửa:* Chỉnh lại tình huống `B10–B11` cho khớp logic: hoặc hai món rơi vào **hai chậu/bình nước đầy bên cạnh bồn** (hoặc thầy giật tay làm rơi lần lượt vào hai bình nước rửa cạnh bồn), để `B11` có hai lượng nước tràn riêng biệt cho thấy vương miện làm tràn nhiều hơn rõ rệt (trước khi `B15` chốt cú lật của Galileo).

4. **B12 · Bỏ điều kiện "cùng khối lượng" trong `Thoại đọc` và `Dịch tiếng Việt` tự chèn ý không có trong tiếng Anh** ([01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/01_research_or_dna.md#L60-L62); [rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md#L60)) ·
   - *Vấn đề:* Câu tiếng Anh `"Silver is bulkier than gold."` bỏ mất bối cảnh **cùng cân nặng** (`F9`/`F10`), khiến câu nói đứng riêng bị sai về vật lý (bạc không mặc nhiên "to hơn" vàng nếu khác khối lượng). Câu sau `"Swap in thirty percent..."` cũng thiếu danh từ `"silver"`. Trong khi đó, cột `Dịch tiếng Việt` lại tự thêm `(vẫn cùng cân nặng)` dù bản tiếng Anh không nói cụm này — làm chủ kênh duyệt bản dịch có thể tưởng tiếng Anh đã giải thích đủ.
   - *Đề xuất sửa:* Sửa `Thoại đọc` thành: `"Pound for pound, silver's bulkier than gold. Mix in thirty percent silver, and that same-weight crown spills a quarter more water."` *(hoặc rút gọn cho kịp nhịp: `"Pound for pound, silver takes more space than gold. Swap in thirty percent, and an equal-weight crown spills a quarter more water."`)* và dịch sát đúng chữ tiếng Anh sang cột tiếng Việt.

5. **B04 & B06 · Chi tiết `"fake"` và `"can't scratch it"` chưa khớp hoàn toàn hồ sơ `[F#]`** ([01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/01_research_or_dna.md#L55)) ·
   - *Vấn đề:* Trong `01_research_or_dna.md` (`F3`, `D1`), vương miện là **vàng bị pha bạc**, không phải đồ giả hoàn toàn (`fake gold` ở `B04` dễ hiểu nhầm là kim loại khác mạ vàng), và `B2` cũng không có dòng `[F#]` nào nói cụ thể việc *"không được làm xước"* (`can't scratch it`) mà chỉ có ý không được làm hỏng/đập vỡ vật mẫu (nêu trong brief `00_input_brief.md` mục 2). Tương tự ở `B06`, `"real gold"` nên là `"pure gold"` cho khớp `F9`/`F10` (*vàng ròng*).
   - *Đề xuất sửa:* Đổi `B04` thành `"The king thinks his gold crown has silver mixed in—and I can't damage it to check."` (hoặc `"The king thinks someone cheated on his gold crown—and I can't break it to check."`), đổi `FAKE GOLD?` thành `PURE GOLD?`, và đổi `"real gold"` ở `B06` thành `"pure gold"`.

---

**Lỗi vừa & nhẹ (nên chỉnh cho tự nhiên và chặt chẽ hơn)**

6. **B01 · Dễ đọc vấp với TTS ở sở hữu cách `"Archimedes'"` và dịch `"nhảy bom"` tối nghĩa** ·
   - *Vấn đề:* Từ kết thúc bằng `-es'` (`Archimedes'`) dễ làm TTS (ElevenLabs) đọc vấp hoặc nuốt âm sở hữu; cụm `"nhảy bom"` trong cột tiếng Việt là dịch sát chữ (`cannonballed`), người Việt không quen tiếng Anh dễ không hình dung ra động tác nhảy ôm gối bắn nước.
   - *Đề xuất sửa:* Nếu bỏ sở hữu cách (vd `"Archimedes's"` hoặc đổi cấu trúc không cần `'`, như `"into the bath with Archimedes"` / nghe thử trước khi khóa), và dịch `"nhảy bom"` thành `"nhảy ôm gối (kiểu bom nước)"`.

7. **B05 · Câu tiếng Anh chưa tự nhiên (`"History's breaking!"`) và dịch sượng** ·
   - *Vấn đề:* Người Mỹ bản xứ ít nói `"History's breaking!"` (nghe giống đồ vật bị gãy/vỡ); họ thường nói `"I'm breaking history!"` (khớp luôn cách dùng ở CTA kênh `project.json`: `"I break history"`) hoặc `"History's unraveling!"`. Dịch `"Lịch sử đang vỡ!"` cũng hơi gượng.
   - *Đề xuất sửa:* Đổi thành `"My Clicker just turned red. I'm breaking history!"` — dịch: `"Máy Clicker vừa chuyển đỏ. Tôi đang làm hỏng lịch sử rồi!"`.

8. **B08 · Nhân vật Leo nói `"Fix two:"` bị lệch mạch kể** ·
   - *Vấn đề:* Chuỗi `"Fix one / Fix two / Fix three"` là lời dẫn của thầy Oops ở Nhịp 5, việc cho Leo nói `"Fix two: I bite it!"` nghe như cậu bé đang đọc đề mục thay thầy.
   - *Đề xuất sửa:* Để thầy hoặc ngữ cảnh dẫn, hoặc Leo nói tự nhiên đúng tính cách ham ăn: `"Wait—let me bite it!"` *(thêm chữ màn hình `FIX 2` vẫn giữ được nhịp ba)*, hoặc thầy nói `"Fix two—"` rồi Leo chen vào `"I bite it!"`.

9. **B13 & B15 · `F4` mới nói ngầm, `F5` (nguyên lý lực đẩy) bị lược hẳn, và `B15` nhắc Galileo chưa rõ lý do** ·
   - *Vấn đề:* `Bản đồ số liệu` ghi `F4` (chính Archimedes không hề viết chuyện này) nằm ngầm trong `B13`, nhưng `"Written down almost two hundred years later, by a Roman"` chưa nói rõ *Archimedes không ghi lại*. Ngoài ra `F5` (lực đẩy trong *On Floating Bodies* — ý chính trong brief mục 2 và hồ sơ B0 #5) không có trong thoại; `B15` buông câu `"Galileo called that method crude"` hơi đột ngột với người xem phổ thông vì chưa nêu lý do (`0,41 mm` ở `F11`).
   - *Đề xuất sửa:* Ở `B13` chỉnh nhẹ thành `"Except Archimedes never wrote this down. [pause] A Roman did, almost two hundred years later."` (truy thẳng `F3` + `F4`). Giữ `B15–B16` làm punchline hài, hoặc nếu còn dư âm tiết trong giới hạn 65 giây thì thêm 1 cụm ngắn ở `B15` (vd `"Galileo proved that bath trick was way too crude"`).

10. **B14 · Tiếng Anh hơi sượng (`"the Eureka was mine"`) và dịch sai sắc thái `"technically"`** ·
    - *Vấn đề:* Cụm `"the Eureka was mine"` nghe hơi cứng trong tiếng Anh Mỹ tự nhiên; còn dịch `"technically"` thành `"về lý thuyết"` là sai nghĩa (`theoretically`), đúng sắc thái hài là `"tính ra thì"` / `"xét đúng ra thì"`.
    - *Đề xuất sửa:* Đổi thành `"So technically, I get the credit for Eureka."` hoặc `"So technically, that 'Eureka' was mine."` — dịch: `"Nên tính ra thì, tiếng Eureka đó là của tôi."`.

11. **B01 (Ghi chú) & Bản đồ số liệu · Lỗi dẫn chiếu nội bộ** ·
    - *Vấn đề:* Ghi chú `B01` viết `hồ sơ (B09)` trong khi giả định năm `250 TCN` nằm ở mục **B10** của [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/01_research_or_dna.md#L201-L206). `Bản đồ số liệu` dòng `SYRACUSE, 250 BC` chỉ ghi `F2, F5`, thiếu `F1` (dòng chứng minh địa danh Syracuse).
    - *Đề xuất sửa:* Sửa `(B09)` → `(B10)` và bổ sung `F1` vào dòng `SYRACUSE, 250 BC` trong `Bản đồ số liệu`.

---

#### Kiểm tra riêng Chế độ B & kênh mẫu `@RicksClips3000` (`rules.md` mục 4)
- Tập chạy **chế độ B** (chủ đề gốc). Đối chiếu trực tiếp với [.studio/tmp/mau_ricksclips/all_transcripts.txt](file:///C:/Users/Public/Project/YouTube_Project/.studio/tmp/mau_ricksclips/all_transcripts.txt) và [2026-12-06_khao-sat-kenh-mau-ricksclips3000.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/research/2026-12-06_khao-sat-kenh-mau-ricksclips3000.md): kịch bản **không** kể lại câu chuyện nào của `@RicksClips3000`, không mượn câu cửa miệng đặc trưng của họ, và qua đọc kiểm không thấy chuỗi ≥ 8 âm tiết trùng. *(Lệnh `node _workflows/bin/studio.mjs overlap ...` chưa chạy được trong phiên chỉ đọc này — Claude kiểm lại bằng CLI sau khi sửa.)*

---

### Tóm tắt bàn giao
- **Đã làm:** Đọc đối chiếu toàn bộ [STUDIO_RULES.md](file:///C:/Users/Public/Project/YouTube_Project/STUDIO_RULES.md), [formats/short_giai_thich/rules.md](file:///C:/Users/Public/Project/YouTube_Project/formats/short_giai_thich/rules.md), [projects/professor_oops/rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/rules.md), [project.json](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/project.json), [00_input_brief.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/00_input_brief.md), [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/01_research_or_dna.md), [02_script_voice.md](file:///C:/Users/Public/Project/YouTube_Project/projects/professor_oops/episodes/ep01_archimedes_eureka/02_script_voice.md) và phụ đề kênh mẫu tại [all_transcripts.txt](file:///C:/Users/Public/Project/YouTube_Project/.studio/tmp/mau_ricksclips/all_transcripts.txt); kiểm đủ 5 nhóm tiêu chí (dữ kiện `[F#]`, mở đầu 0–3 giây, một lời hứa, ranh giới kênh mẫu, ngôn ngữ/TTS/bản dịch & thứ tự khung 8 nhịp).
- **File:** Không tạo hoặc sửa file nào (đúng yêu cầu chỉ đọc).
- **Giả định & còn dang dở:** Không chạy được lệnh shell (`studio.mjs estimate-timing`, `studio.mjs overlap`) trong phiên này nên các ước lượng giây ở `B01` tính thủ công theo `speech_rate_sps: 3.6` (và `4.6` sps nêu trong dòng 34 kịch bản); Claude cần chạy lại `estimate-timing` và `overlap` sau khi sửa kịch bản.

KẾT LUẬN: CẦN SỬA — 5 lỗi nặng

---

## Claude xử lý bản soát (2026-12-06)

Kịch bản sau khi sửa: 17 khối · 176 âm tiết · ước lượng 59,7 s (+8,5% so với 55 s) · `overlap` với phụ đề kênh mẫu: không có chuỗi ≥ 8 âm tiết trùng.

**Đã sửa theo bản soát (11/11 điểm, có điều chỉnh ở điểm 1, 9):**

| # | Đã sửa thế nào |
|---|---|
| 1 | Thống nhất một lời hứa quanh **tiếng Eureka** (mục Lời hứa, kế hoạch 0–3 giây, tiêu đề dự kiến "I Ruined Archimedes' Eureka", hook, kết). Hook mới có năm trong lời: "Two-fifty BC. I just ruined Eureka." — ~12 âm tiết đọc thành tiếng, ~2,6 s ở giọng thầy. Không dùng câu gợi ý "In 250 BC, I ruined Archimedes' Eureka bath." vì dài hơn (~16 âm tiết). |
| 2 | Thứ tự 8 nhịp: bài toán vương miện (B02) + đặt cược "He needed this bath to solve it." (B03) đứng trước câu mỉa của Mia (B04 "Great. You sank ancient science.") + Leo phụ họa (B05 "Totally sunk!"). Bỏ câu "No bath, no Eureka" mâu thuẫn cảnh. Không dùng "You ruined his bath. No Eureka." vì trùng ý câu hook. |
| 3 | B11: vương miện và khối vàng rơi vào **hai chậu nước đầy riêng** cạnh bồn; B12 so hai vũng nước. Ghi chú: chênh lệch trên hình được phóng đại, thật ra rất nhỏ (F11) — nối sang lời chê của Galileo ở B16. |
| 4 | B13: "Pound for pound, silver takes more space than gold. Thirty percent silver means a quarter more water." — có điều kiện cùng cân nặng và chữ "silver"; bản dịch sát câu tiếng Anh. |
| 5 | B02: "has silver in it" / "can't damage it"; chữ màn hình PURE GOLD?; B07: "pure gold"; B10: "Don't bite the crown!" |
| 6 | Hook mới không còn "Archimedes'" (sở hữu cách) ở câu đầu; hook dự phòng 1 dịch "nhảy ôm gối kiểu bom nước". |
| 7 | B06: "My Clicker's red. I'm breaking history!" |
| 8 | B09: Leo nói "Wait, let me bite it!"; chữ FIX 2 giữ nhịp ba. |
| 9 | B14 nói rõ F4: "But Archimedes never wrote it down. [pause] A Roman did, almost two hundred years after he died." — Claude đổi "years later" thành "after he died" vì tính từ năm 250 TCN của hook thì Vitruvius viết sau hơn 200 năm; F3 tính 187–197 năm **từ lúc Archimedes mất**. |
| 10 | B15: "So technically, that Eureka was mine." — dịch "tính ra thì". |
| 11 | Ghi chú B01 dẫn đúng mục B10 của hồ sơ; bản đồ số liệu thêm F1 (và F11 cho phần hình). |

**Claude giữ nguyên (chủ kênh xem):**
- **Điểm 1(b) — tốc độ 3,6 âm tiết/giây:** 3,6 là tốc độ chung của cả 4 câu thử *có tính chỗ ngắt*; riêng giọng thầy đo được ~4,6. Ước lượng mốc 0–3 s dùng tốc độ của chính người nói câu hook; mốc thật đo ở G3 bằng `audio_timing.json` (luật Short mục 1.6). Nếu đo ra > 3 s → đổi sang hook dự phòng 1.
- **Điểm 9 — F5 (On Floating Bodies) không có trong lời và B16 giữ ngắn:** thêm nguyên lý lực đẩy hoặc lý do Galileo chê sẽ đẩy thời lượng quá +10% (đã ở +8,5%). Lý do Galileo chê được kể bằng **hình** (thước cho thấy chênh lệch chỉ một vạch mỏng, F11), lời giữ ngắn để câu chốt B17 bật nhanh. F5 vẫn là căn cứ cho năm 250 TCN.
- **Galileo ở phần kết không lệch lời hứa:** lời hứa gồm cả "chuyện Eureka thật đến đâu" — B14 (ai kể) và B16 (cách đo bị chê thô sơ) đều trả lời phần đó; B16–B17 là punchline hạ việc thầy nhận công.
