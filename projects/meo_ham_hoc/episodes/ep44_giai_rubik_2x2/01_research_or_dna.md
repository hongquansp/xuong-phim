---
ep_id: ep44_giai_rubik_2x2
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-18
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 18/12/2026, nguyên văn: \"ok\" — trả lời câu hỏi \"Anh/chị có duyệt chốt G1 cho hồ sơ nghiên cứu tập Rubik 2x2 (file 01_research_or_dna.md), dùng chuỗi xáo X1 (82 nước, đủ mọi trường hợp), để tôi viết kịch bản không? Nếu anh/chị muốn dùng X2 (70 nước, ngắn hơn) thì xin nói rõ.\" → dùng X1 R U' F2 R2 F2 U2 F' R2 F'."
produced_by: Claude (skill 02) # vai trò nghien_cuu của dự án gán claude_code
model: claude-opus-5-5
dna_file: null
confidence: medium          # cao với phương pháp, công thức, lời giải (máy kiểm hai cách); trung bình với lịch sử và kỷ lục (một phần chỉ có nguồn thứ cấp)
updated: 2026-12-18
---

# Hồ sơ nghiên cứu — ep44_giai_rubik_2x2

> Duyệt: `/approve ep44_giai_rubik_2x2 G1` (hoặc trả lời bằng lời).
> Công cụ của tập (đứng ở thư mục tập):
> - `node assets/_cong_cu/giai_2x2.js giai "<chuỗi xáo>"` — bộ giải người mới, chỉ dùng 3 công thức của ep32.
> - `node assets/_cong_cu/kiem_loi_giai_2x2.js "<chuỗi xáo>"` — kiểm độc lập bằng bộ mô phỏng thứ hai.
> - `node assets/_cong_cu/kiem_so_lieu_2x2.js` — tính lại mọi số liệu "Máy" ở B2.

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành

1. **Chuỗi xáo đã chọn (X1): `R U' F2 R2 F2 U2 F' R2 F'`** — 9 nước, chỉ dùng mặt phải, trên, trước.
   - Giải hết **82 nước xoay mặt + 3 lần xoay cả khối**.
   - Trên đường giải gặp **đủ mọi trường hợp** của 3 bước, kể cả hai ca người mới hay vấp: góc trắng kẹt ở tầng dưới, và hai góc vàng chéo nhau.
   - Hai bộ mô phỏng độc lập đều cho kết quả khối về đúng như mới.
   - Dự phòng X2 ngắn hơn (70 nước) nhưng thiếu hai ca vấp (B8).
2. **Góc mốc có sẵn, không phải tìm.**
   - Xáo bằng ba mặt phải, trên, trước thì góc **trắng–cam–xanh dương** (sau–trái–dưới) không bao giờ rời chỗ (F9). Người xem xáo theo X1 có sẵn mốc, màu trắng úp xuống.
   - Người cầm khối đã rối thì dùng một luật: *lật khối cho một ô trắng nằm ở mặt dưới, góc đó là mốc*. Máy chạy luật này trên 200.000 khối, không khối nào kẹt (F8).
3. **Đối thủ gần nhất trùng gần hết phương pháp** (đọc phụ đề, B6).
   - Mind Factory (10/2026) và animvn (11/2026) dùng cùng 3 công thức, cùng thứ tự bước, cùng ca "hai góc chéo".
   - Mind Factory còn nói "máy giải 5.000 khối, mỗi khối khoảng 91 nước, ngắn nhất 11 nước". Câu "máy đã kiểm" vì vậy **không còn là điểm khác**.
   - Chưa video nào cho người xem xáo giống hệt **ngay từ đầu** (animvn chỉ đưa dãy xáo ở cuối, làm thử thách). Theo lời đọc, chưa video nào có hình kiểm tra cuối mỗi bước, và chưa video nào nói vì sao góc mốc tự có.
4. **Rủi ro lớn nhất:**
   - Người xem đã thấy video y hệt về phương pháp. Tiêu đề và ảnh bìa phải nói được cái khác: "xáo cùng, giải cùng từng nước" (B4.2).
   - Lời giải có đoạn Vòng nhỏ 5 lần liền (20 nước), dễ nhàm (B4.4).
5. **Nguyên liệu cho hook:**
   - Khối 3x3 rụng viên thành 2x2 — điều mới đã duyệt ở G0 (D1).
   - Góc mốc tự đứng yên khi xáo (D2).
   - "Học xong 2x2 là thuộc một nửa số công thức của 3x3" (F14).
   - **Không mở bằng** số 3.674.160 trạng thái, "11 nước", chuyện người làm ra khối 2x2, hay "91 nước so với 11": đối thủ đã dùng.

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** Làm sao để một người chưa từng giải khối 2x2 (hoặc vừa giải được 3x3 nhờ ep32), xem và làm theo từng nước, tự giải xong khối 2x2, rồi giải lại được khi khối xáo kiểu khác?
- **Câu hỏi phụ** (mỗi câu ≈ một chương):
  1. Khối 2x2 khác khối 3x3 ở đâu? Vì sao công thức xếp góc của khối lớn dùng nguyên được?
  2. Không có viên tâm thì lấy gì làm chuẩn màu? Góc mốc là gì, tìm ở đâu?
  3. Xáo thế nào để khối của người xem giống hệt khối trên màn hình?
  4. Bước 1 (mặt trắng): những trường hợp nào, nhận ra bằng mắt ra sao, kẹt thì gỡ thế nào?
  5. Bước 2 (góc vàng về đúng chỗ): thế nào là "đúng chỗ" khi không có viên tâm? Xoay mãi chỉ thấy 0 hoặc 2 góc đúng thì làm gì?
  6. Bước 3 (xoay góc vàng): vì sao tầng trắng vỡ giữa chừng rồi tự lành?
  7. Khi nào khối **không thể** giải? Học thêm gì để giải được khối 3x3?

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.
> Cột "Gốc / Thứ cấp": **Máy** = Claude tính hoặc chạy bằng bộ mô phỏng. Kết quả lặp lại được bằng lệnh ghi trong ô.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | Khối 2x2 có 8 viên, viên nào cũng là viên góc 3 màu. Không có viên tâm, nên không viên nào cố định màu của một mặt. Khối không có "mặt trên" riêng: cầm theo 24 hướng đều được | 8 viên · 24 hướng cầm | Wikipedia "Pocket Cube" — https://en.wikipedia.org/wiki/Pocket_Cube (mục toán học: "eight permutation objects (corner pieces) … 24 possible rotations of the cube, as there is no unique top side") · **Máy:** bộ mô phỏng khuôn dựng, khối 2x2 = 8 viên góc của khối 3x3 | trang mở 18/12/2026 | Thứ cấp + Máy | Cao |
| F2 | Khối 2x2 có **3.674.160** trạng thái | 3.674.160 | Jaap's Puzzle Page — https://www.jaapsch.net/puzzles/cube2.htm ("7!·3⁶ = 3,674,160") · Wikipedia (như F1) · **Máy:** 8!·3⁷/24 (`kiem_so_lieu_2x2.js` M1) | trang mở 18/12/2026 | Gốc + thứ cấp + Máy, khớp | Cao — **không dùng ở câu mở** (animvn đã mở bằng số này) |
| F3 | Mọi khối 2x2 giải được trong **11 nước** hoặc ít hơn, tính cả nửa vòng (trung bình 8,76). Nếu chỉ tính một phần tư vòng: **14 nước** | 11 · 14 | Jaap's Puzzle Page (như F2) · Wikipedia (như F1) | trang mở 18/12/2026 | Gốc + thứ cấp, khớp | Cao — không đặt ở câu mở (animvn, Mind Factory đã dùng) |
| F4 | Khối 2x2 có **trước** khối 3x3. Larry D. Nichols (Mỹ) làm khối 2x2 giữ bằng **nam châm**. Đơn bằng sáng chế Mỹ nộp 04/3/1970 (Wikipedia: trước đó nộp đơn ở Canada tháng 2/1970). Bằng US 3.655.201 cấp ngày 11/4/1972, hai năm trước khi ông Rubik làm khối 3x3 (1974, ep32 F1) | 1970 · 1972 · US 3.655.201 | Google Patents — https://patents.google.com/patent/US3655201A/en (ngày nộp, ngày cấp, người sáng chế) · Wikipedia "Pocket Cube" + "Larry D. Nichols" — https://en.wikipedia.org/wiki/Larry_D._Nichols (nam châm, đơn Canada) | trang mở 18/12/2026 | Gốc + thứ cấp | Cao — nhưng animvn đã kể chuyện này ở giây 33 (B6) |
| F5 | Công ty giữ bằng của Nichols kiện; năm 1986 tòa phúc thẩm Mỹ xác nhận khối 2x2 "Pocket Cube" của Rubik vi phạm bằng sáng chế, còn khối 3x3 thì không | 1986 | Wikipedia "Pocket Cube" (dẫn bản án Moleculon Research Corp. v. CBS, Inc.) — bản án gốc chưa mở | trang mở 18/12/2026 | Thứ cấp · ⚠ chưa kiểm chứng ở nguồn gốc | Trung bình |
| F6 | Kỷ lục thế giới 2x2, một lần giải: **0,39 giây**, Ziyu Ye (Trung Quốc), giải Hefei Open ngày 25/10/2025 | 0,39 s | Wikipedia "List of world records in speedcubing" ("theo WCA, tính tới 11/12/2026") — https://en.wikipedia.org/wiki/List_of_world_records_in_speedcubing · Wikipedia "Pocket Cube" ghi cùng số. Trang WCA chưa mở | 11/12/2026 | Thứ cấp · ⚠ chưa đối chiếu WCA | Trung bình — nếu dùng, nói "chưa tới nửa giây". animvn đã dùng ý này nên khuyên không dùng |
| F7 | Giải X1 theo phương pháp người mới: **82 nước** xoay mặt + 3 lần xoay cả khối. Bước 1 / 2 / 3: 40 / 16 / 26 nước. Không dùng mặt trước, mặt sau lúc giải | 82 + 3 | **Máy:** `giai_2x2.js giai "<X1>"` · kiểm độc lập `kiem_loi_giai_2x2.js "<X1>"` (bộ mô phỏng của file hướng dẫn 3x3) | 18/12/2026 | Máy, hai bộ mô phỏng khớp | Cao |
| F8 | **Ba công thức đủ cho mọi khối.** Bộ giải chỉ dùng Vòng nhỏ, Đổi góc, Vòng dưới, cộng xoay tầng trên và xoay cả khối. Chạy 200.000 khối (2 hạt × 100.000, hướng cầm ngẫu nhiên): giải xong cả 200.000. Kiểm độc lập thêm 30.000 khối xáo R U F: 30.000 đúng. Trung vị 83 nước | 200.000/200.000 · 30.000/30.000 · 83 | **Máy:** `giai_2x2.js kiem 100000 1` (và hạt 7) · `kiem_loi_giai_2x2.js --loat 30000 5` | 18/12/2026 | Máy | Cao — không nói như điểm khác (Mind Factory đã nói "máy giải 5.000 khối") |
| F9 | **Xáo bằng R, U, F thì góc trắng–cam–xanh dương (sau–trái–dưới) không bao giờ rời chỗ.** Lý do: cả ba mặt đều không chạm góc đó. Wikipedia: trên khối 2x2 chỉ cần ba chữ cái, vì xoay một mặt cũng như xoay mặt đối diện ngược chiều rồi xoay cả khối | 20.000/20.000 | **Máy:** `kiem_so_lieu_2x2.js` M4 (20.000 chuỗi 25 nước) · Wikipedia "Pocket Cube", mục Notation | 18/12/2026 | Máy + thứ cấp | Cao |
| F10 | Vòng nhỏ `R U R' U'` lặp **6 lần** thì khối về như cũ. Vòng dưới `R' D' R D` lặp **6 lần** cũng về như cũ. Đổi góc `U R U' L' U R' U' L` lặp **3 lần** về như cũ: nó chỉ xoay vòng 3 góc, không vặn góc nào | 6 · 6 · 3 | **Máy:** `kiem_so_lieu_2x2.js` M3 · ep32 F11 (Vòng nhỏ × 6 trên khối 3x3) | 18/12/2026 | Máy | Cao |
| F11 | Ở bước 3, mỗi góc vàng chưa ngửa cần **đúng 2 hoặc 4** lần Vòng dưới: vàng nhìn sang phải thì 2 lần, nhìn ra trước thì 4 lần. Giữa chừng tầng trắng rối; xong góc cuối thì tầng trắng tự lành | 2 hoặc 4 | **Máy:** `giai_2x2.js kiem` — trên 100.000 khối chỉ gặp hai ca này | 18/12/2026 | Máy | Cao |
| F12 | Tỉ lệ trường hợp trên 100.000 khối xáo ngẫu nhiên (hướng cầm bất kỳ). **Góc mốc:** có sẵn góc trắng úp xuống 54%, phải lật khối 46%. **Bước 1:** góc trắng kẹt ở tầng dưới 33%. **Bước 2:** chỉ xoay tầng trên là xong 12,5%; có đúng một góc đúng chỗ 83%; hai góc chéo (nấc nào cũng 0 hoặc 2 góc đúng) 17% | xem cột phát biểu | **Máy:** `giai_2x2.js kiem 100000 1` | 18/12/2026 | Máy | Cao — nếu dùng thì nói "khoảng một phần ba", "khoảng một phần sáu" |
| F13 | Tháo khối ra rồi lắp bừa: chỉ **1 trong 3** cách lắp giải được. Khối bị vặn đúng một góc thì không cách xoay nào sửa được | 1/3 | **Máy:** 8!·3⁸ = 264.539.520 cách lắp, chia cho 8!·3⁷ = 88.179.840 trạng thái (tính cả hướng cầm) = 3. Tổng độ vặn giữ nguyên trên 20.000 khối xoay bình thường; khối vặn một góc thì bộ giải không xong (M2, M5) | 18/12/2026 | Máy | Cao |
| F14 | Ep32 dạy **6 công thức**: Vòng nhỏ, Sang phải/trái (hai bản soi gương tính là một), Bánh mì kẹp, Khớp cạnh, Đổi góc, Vòng dưới. Khối 2x2 chỉ dùng 3: Vòng nhỏ, Đổi góc, Vòng dưới. **Học thêm 3 công thức là giải được khối 3x3** | 6 · 3 · 3 | Nội bộ: `../ep32_giai_rubik_3x3/02_script_voice.md` (mục "Tên 6 công thức", G2 đã duyệt) | 15/12/2026 | Gốc (kịch bản của kênh) | Cao |
| F15 | Thời gian: lần đầu có thể mất vài phút tới mười phút; tập vài hôm thì khoảng một phút | — | Chỉ có trong lời đối thủ (animvn: "lần đầu có thể mất 10 phút, vài hôm sau 1 phút") | — | ⚠ chưa kiểm chứng — ước lượng kinh nghiệm, không có khảo sát | Thấp — không dùng như số đo |

## B3. Dẫn chứng đắt giá

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **Khối nhỏ nằm sẵn trong khối lớn.** Gỡ hết viên cạnh, viên tâm khỏi khối 3x3, tám viên góc khép lại thành khối 2x2. Nên công thức xếp góc của khối lớn dùng nguyên được | Bất ngờ mà hiểu ngay bằng mắt. Người xem ep32 thấy mình đã biết sẵn; người mới thấy bài học không khó | Khối 3x3 dựng bằng mã: viên cạnh, viên tâm bay ra, tám góc trượt vào giữa → khối 2x2 (điều mới đã duyệt ở G0) | F1, F14 |
| D2 | **Góc tự đứng yên.** Xáo khối bằng ba mặt phải, trên, trước, bao nhiêu nước cũng vậy: góc trắng–cam–xanh dương không nhúc nhích. Đó là góc mốc của bạn | Bất ngờ, có lý do rõ (ba mặt không chạm góc đó). Gỡ nỗi lo "bắt đầu từ đâu". Theo phụ đề, chưa đối thủ nào nói | Viền sáng quanh góc đó suốt 9 nước xáo X1; ba mặt R, U, F lần lượt sáng khi xoay, góc vẫn yên | F9 |
| D3 | **Bước 3 "vỡ" rồi "lành".** Mỗi góc cần 2 hoặc 4 lần Vòng dưới. Giữa chừng tầng trắng xáo trộn như vừa làm hỏng, rồi tự lành khi góc cuối xong | Đúng chỗ người mới hoảng rồi sửa bậy. Có cảm xúc: lúc tưởng hỏng là lúc sắp xong | Chạy thật trên khối X1 (bước 3 = 26 nước); khung "đừng sửa" lúc tầng trắng rối nhất | F10, F11 |
| D4 | **Hai góc chéo.** Khoảng 1/6 số khối: xoay tầng trên mãi chỉ thấy 0 hoặc 2 góc đúng, tưởng khối hỏng. Làm Đổi góc một lần là thoát. Khối X1 gặp đúng ca này | Có được mất: chỗ người mới bỏ cuộc. Khối của người xem gặp thật, không phải ví dụ | Đếm góc đúng ở 4 nấc (0 · 2 · 0 · 2), rồi một lần Đổi góc → còn đúng một góc đúng | F12, lời giải X1 |
| D5 | **Khối không thể giải.** Khối từng bị cạy ra, lắp lại vặn một góc: làm đúng hết mà còn một góc lệch. Lắp bừa thì 2/3 số lần rơi vào cảnh này | Giải tỏa ("không phải lỗi của bạn"), dùng lại cách kết của ep32 | Khối gần xong, một góc viền đỏ; 3 khối nhỏ, chỉ 1 khối sáng xanh | F13 |
| D6 | (khuyên **không** dùng) **Khối 2x2 có trước khối 3x3**, giữ bằng nam châm, tòa xử 1986 | Đắt, nhưng animvn đã kể ở giây 33 | Bản vẽ bằng sáng chế (hình phẳng, không vẽ mặt người thật) | F4, F5 |

## B4. Góc nhìn phản biện

**B4.1. "Khối của bạn giống hệt khối trên màn hình" chỉ hợp với người còn khối nguyên màu** (rủi ro đã có từ ep32).
- **Lý lẽ mạnh nhất:** người gõ "cách giải rubik 2x2" thường đang cầm khối đã rối và không tự đưa về được, nên không xáo theo được.
- **Cách giữ mà không bỏ rơi ai** (như ep32 B4.1):
  - Ngay sau câu mở, chia hai đường.
  - Mỗi bước dạy quy tắc nhận trường hợp trước, rồi mới làm mẫu trên khối X1.
  - Hình kiểm tra tô xám viên chưa liên quan, để khối nào cũng so được.
  - Cuối video mời "xáo theo 9 nước, làm lại lần hai".
- **Riêng khối 2x2:** người có khối rối vẫn có góc mốc nhờ luật "lật cho một ô trắng nằm dưới" (F8). Phần "góc mốc" phải nói rõ cả hai đường: xáo theo X1 thì mốc có sẵn ở sau–trái–dưới; khối rối sẵn thì lật tìm.

**B4.2. "Đã có video y hệt."**
- **Lý lẽ mạnh nhất:** Mind Factory và animvn dùng cùng 3 công thức, cùng thứ tự, cùng ca khó, cùng ý "nếu đã giải 3x3 thì đã biết công thức". Mind Factory còn có "máy giải 5.000 khối". Người đã xem họ không có lý do xem lại phần dạy.
- **Phản bác một phần:**
  - Hai video đó mới 1,5–2 tháng tuổi mà được 53–195 nghìn lượt: đề tài còn chỗ.
  - Khán giả chính của tập là người đến từ ep32 (đề xuất, danh sách phát, màn hình kết thúc). Họ cần cùng giọng, cùng cách gọi tên công thức, cùng khối trên màn hình.
- **Hệ quả cho G2/G5:**
  - Không bán bằng "3 công thức" hay "máy đã kiểm".
  - Bán bằng **"xáo cùng 9 nước, giải cùng từng nước, mỗi bước có hình kiểm tra"**.
  - Kiểm trùng lời với phụ đề cả 3 đối thủ.

**B4.3. "Nhìn tay thật dễ học hơn mô phỏng."** Video lớn nhất có phụ đề (Rubik Cube, 3,38 triệu) quay tay thật. Bù như ep32: mũi tên to, câu mẹo tay ngắn, nhịp chậm. Vẫn là điểm yếu thật.

**B4.4. "82 nước là dài, có đoạn nhàm."**
- Bước 1 có đoạn Vòng nhỏ 5 lần liền (20 nước), bước 3 có 4 lần Vòng dưới liền.
- **Đề xuất cho G2/G3:**
  - Lần lặp đầu đọc từng nước.
  - Các lần sau đọc gọn ("lần hai… lần ba…"), có vòng đếm.
  - Có hình "khối phải trông thế này" sau đoạn lặp để người tụt lại bắt kịp.
- **Hoặc dùng X2 (70 nước),** đổi lại mất hai ca vấp trên khối thật (B8).
- Gợi ý tìm kiếm của YouTube có "giải rubik 2x2 **chậm**" (B7): có người muốn đúng nhịp chậm, nên không cần tua quá nhanh.

**B4.5. "Một công thức là đủ."** H2 Rubik Shop (0,61 triệu) hứa "giải 2x2 bằng 1 công thức". Ít công thức hơn nghe dễ hơn. Chưa đọc lời video đó nên không đánh giá phương pháp của họ. Ta giữ 3 công thức để nối thẳng với ep32 và mở đường sang 3x3 (F14). Đây là lựa chọn, không phải cái đúng duy nhất.

**B4.6. Lệch chủ đề kênh** (đã nêu ở brief, chủ kênh đã chọn). Theo dõi sau đăng.

**B4.7. Khối màu khác.** Một số khối rẻ xếp màu khác. Thứ tự nước vẫn đúng, nhưng màu trên màn hình sẽ không khớp. Lời đọc dặn: so màu theo góc mốc và tầng dưới, không so theo màu trên màn hình.

## B5. Hiểu lầm phổ biến & sự thật bất ngờ

| Nhiều người nghĩ… | Thực tế… | Mã |
|---|---|---|
| Khối 2x2 phải học cách giải riêng | Nó là 8 viên góc của khối 3x3. Ba công thức xếp góc của khối lớn dùng nguyên được | F1, F8, F14 |
| Mặt trắng đủ 4 ô là xong bước 1 | Hai ô dưới cùng của mỗi mặt bên phải cùng màu. Màu mỗi mặt do góc mốc quyết định, không có viên tâm để so | F1 |
| Phải tìm khắp khối để chọn góc bắt đầu | Xáo bằng phải–trên–trước thì góc mốc đứng yên tại chỗ. Khối rối sẵn: lật cho một ô trắng nằm dưới là có | F9, F8 |
| Xoay mãi không thấy đúng một góc là khối hỏng | Đó là ca hai góc chéo, khoảng 1/6 số khối. Làm Đổi góc một lần là thoát | F12 |
| Tầng trắng rối ở bước 3 là mình làm sai | Bình thường; xong góc cuối thì tự lành. Làm trọn 4 nước mỗi lần, đừng sửa | F10, F11 |
| Khối nào cũng giải được nếu làm đúng | Khối từng bị lắp vặn một góc thì không; lắp bừa thì 2/3 số lần như vậy | F13 |

## B6. Khoảng trống nội dung (video khác chưa nói)

Đã đọc phụ đề tự động của 3 video (luật kênh mục 7.1), lưu ở `assets/_nguon/doi_thu/`. Video đứng đầu (Soi Sáng) không tải được phụ đề. **Chỉ đọc lời, chưa xem hình.** Mọi nhận xét về hình của đối thủ là suy từ lời đọc.

| Video (kênh) | Lượt xem · dài · đăng | Mở đầu bằng gì | Dạy thế nào | Điểm yếu với người mới |
|---|---|---|---|---|
| Soi Sáng `qqKo0Un5ecM` | 3,42 tr · 12:20 · 02/2020 | (không có phụ đề) — tiêu đề "trong vòng 1 phút, hướng dẫn siêu nhanh" | — | Chưa đọc được lời |
| Rubik Cube `FLui5PbooRw` | 3,38 tr · 9:54 · 04/2021 | Chào hỏi, "hướng dẫn cơ bản, ít công thức" | Quay tay thật, nói tự nhiên; tầng 1 phần lớn để người xem tự mày mò | Có đoạn "các bạn tự nghiệm ra"; khối người xem khác khối trên màn hình |
| animvn `qLmUdWkyHZo` | 195 nghìn · 8:20 · 02/11/2026 | 3.674.160 trạng thái → 11 nước → "3 bước, 3 công thức; đã xem video 3x3 trên kênh thì biết cả 3" | Chuyện Nichols (0:33); góc mốc; 8 kiểu xoay; dạy trên một khối mẫu; ca hai góc chéo; ba lỗi hay gặp; cuối: phát lại cả lần giải + thử thách "xáo theo dãy trên màn hình" | Khối người xem khác khối mẫu suốt phần dạy; dãy xáo chỉ có ở cuối |
| Mind Factory `wnaPb0R-hrU` | 53 nghìn · 6:26 · 21/10/2026 | "Đã giải được 3x3 thì không phải học thêm công thức nào"; 2x2 là 8 góc của 3x3 | Trộn khối của mình rồi giải cùng; góc mốc thay viên tâm; "phải 1, lên 3, ra trước 5 lần"; hai góc chéo; máy giải 5.000 khối (~91 nước, ngắn nhất 11) | Không đọc dãy xáo cho người xem; theo lời đọc, không có hình kiểm tra cuối bước |

**Chưa video nào làm** (theo lời đọc):
1. Cho người xem **xáo giống hệt ngay từ đầu** rồi giải cùng từng nước. animvn chỉ đưa dãy xáo ở cuối, làm thử thách.
2. **Hình kiểm tra cuối mỗi bước**, kèm câu "khối bạn không giống hình này → quay lại chương X".
3. Nói **vì sao góc mốc tự có** khi xáo bằng phải–trên–trước (D2).
4. Nối thẳng sang khối 3x3: "học thêm đúng 3 công thức này" kèm tên ba công thức (F14). animvn chỉ nói đã biết 3 công thức, không chỉ phần còn thiếu.

**Không lấy:**
- Câu mở bằng số trạng thái và "11 nước" (animvn).
- Chuyện Nichols ở mở đầu (animvn).
- "Máy giải 5.000 khối", "91 nước so với 11" (Mind Factory).
- Thử thách "xáo theo rồi bình luận thời gian" (animvn).
- Câu "nếu đã xem video 3x3 trên kênh thì đã biết cả 3 công thức" — ý thì ta dùng được (là sự thật về kênh mình), nhưng **lời phải khác**; G2 kiểm trùng.

## B7. Từ khóa

- **Chính:** cách giải rubik 2x2
- **Phụ:** hướng dẫn giải rubik 2x2 · giải rubik 2x2 cho người mới · công thức rubik 2x2 · giải rubik 2x2 dễ nhất · giải rubik 2x2 3 bước · rubik 2x2x2 · **giải rubik 2x2 chậm** (gợi ý tìm kiếm của YouTube — khớp nhịp làm cùng chậm của tập)
- **Câu hỏi người xem hay tìm** (gợi ý tìm kiếm YouTube ngày 18/12/2026): cach giai rubik 2x2 tang 2 · giải rubik 2x2 nhanh / nhanh nhất · cách giải rubik 2x2 nâng cao · rubik 2x2 world record
- **Biến thể không dấu / chính tả:** cach giai rubik 2x2 · rubik 2×2 cách giải · rubic 2x2 · giai rubik 2x2
- ⚠ Chưa đo lượng tìm kiếm của từng từ. Danh sách dựa trên gợi ý tìm kiếm YouTube và tiêu đề các video đứng đầu ngày 18/12/2026.

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

**Góc 1 — "Khối nhỏ trong khối lớn" (khuyên dùng: đúng điều mới đã duyệt).**
- **Hook gợi ý:** "Gỡ hết viên cạnh và viên tâm khỏi khối 3x3. Tám viên góc còn lại khép vào nhau: đó là khối 2x2. Vì thế giải nó chỉ cần ba công thức xếp góc của khối lớn."
- **Chủ lực:** D1 (hình), rồi chia hai đường (xáo cùng 9 nước / khối đã rối), X1 với hình kiểm tra mỗi bước.
- **Cảm xúc:** "mình biết sẵn rồi" → đồng hành.

**Góc 2 — "Góc tự đứng yên".**
- **Hook gợi ý:** "Xáo khối 2x2 bằng ba mặt phải, trên, trước, xáo bao lâu cũng vậy: có một góc không hề nhúc nhích. Bạn sẽ bắt đầu từ chính góc đó."
- **Chủ lực:** D2, F9, rồi D4 (hai góc chéo) làm cao trào giữa video.
- **Cảm xúc:** tò mò → tự tin.

**Góc 3 — "Nửa đường tới khối 3x3"** (cho người bắt đầu bằng khối 2x2).
- **Hook gợi ý:** "Học xong khối 2x2 trong video này, bạn đã thuộc một nửa số công thức để giải khối 3x3."
- **Chủ lực:** F14, bảng 3 công thức đã học + 3 công thức còn thiếu ở cuối video.
- **Cảm xúc:** bước đầu của một hành trình.

**Nguyên liệu cho luật kênh mục 7 (dùng ở G2 / G5):**
- **Ý mang về:** khối 2x2 là bài xếp góc. Chọn một góc làm mốc, mọi màu khác so theo nó.
- **So sánh đời thường:** bàn tròn không có ghế chủ tọa. Người ngồi xuống đầu tiên quyết định chỗ của mọi người còn lại (góc mốc thay viên tâm).
- **Câu hỏi ghim gợi ý (hai phe đều có lý):** "Người mới nên học khối 2x2 trước hay khối 3x3 trước?"

**Khung chương gợi ý** (ước lượng, chốt ở G2):

| Phần | Thời điểm |
|---|---|
| Hook: khối nhỏ trong khối lớn | 0:00 |
| Làm quen: 8 viên góc, cách cầm, 5 mặt + xoay cả khối, Vòng nhỏ 6 lần về như cũ | ~0:35 |
| Xáo cùng nhau + góc mốc | ~1:50 |
| Bước 1: mặt trắng (Vòng nhỏ) | ~2:40 |
| Bước 2: góc vàng về đúng chỗ (Đổi góc) | ~5:00 |
| Bước 3: xoay góc vàng (Vòng dưới) | ~6:20 |
| Khối không giải được + bảng 3 công thức + sang khối 3x3 | ~7:40 |

Tổng khoảng 8 phút 30 – 9 phút, hợp `target_duration_sec: 540`.

### Lời giải X1 (nguồn sự thật cho storyboard)

Lưu đầy đủ ở `assets/_cong_cu/loi_giai_x1.json`. Tạo lại bằng `giai_2x2.js giai "<X1>" --json …`.
- Cầm vàng trên, đỏ trước, xanh lá phải (như ep32), rồi xáo `R U' F2 R2 F2 U2 F' R2 F'`.
- `y` = xoay **cả khối** như chiều tầng trên, mặt phải ra trước.
- **Ba mặt nhìn thấy sau khi xáo** (V vàng · T trắng · Đ đỏ · C cam · X xanh lá · D xanh dương; mỗi mặt hai hàng, trên → dưới, trái → phải):
  - Trên: V X | D T
  - Trước: Đ X | X D
  - Phải: Đ C | C C

| Bước | Trường hợp gặp trên đường giải | Nước (thiết lập + công thức) | Số nước |
|---|---|---|---|
| Góc mốc | Có sẵn: trắng–cam–xanh dương ở sau–trái–dưới, trắng úp xuống (đứng yên khi xáo) | — | 0 |
| 1. Mặt trắng | Trắng ngửa lên: **3 lần** · trắng nhìn ra trước: **5 lần** · **kẹt** (góc trắng ở tầng dưới sai): kéo lên **1 lần** · trắng nhìn sang phải: **1 lần** | `(R U R' U')×3` · `y' (R U R' U')×5` · `y2 R U R' U'` · `R U R' U'` | 40 + 2 lần xoay khối |
| 2. Góc vàng đúng chỗ | **Hai góc chéo** (bốn nấc: 0 · 2 · 0 · 2 góc đúng) → Đổi góc 1 lần · **một góc đúng** → xoay khối đưa nó ra trước–phải, Đổi góc 1 lần | `U R U' L' U R' U' L` · `y' U R U' L' U R' U' L` | 16 + 1 |
| 3. Xoay góc vàng | Vàng nhìn ra trước: **4 lần** · xoay tầng trên · vàng nhìn sang phải: **2 lần** · khớp tầng trên | `(R' D' R D)×4` · `U (R' D' R D)×2` · `U'` | 26 |
| **Tổng** | | | **82 + 3** |

- **Dự phòng X2:** `R U2 F2 R U2 F R' U2 R2` — 70 nước + 3 lần xoay khối, đủ 6 trường hợp chính nhưng **không** có ca kẹt và ca hai góc chéo (hai ca này dạy bằng hình phụ). Ngắn hơn khoảng 30–40 giây. Không khuyên dùng.
- **Luật dạy rút ra từ bộ giải** (kịch bản nói đúng các câu này):
  - **Góc mốc:** lật khối cho một ô trắng nằm ở mặt dưới; có sẵn góc trắng úp xuống thì dùng luôn.
  - **Bước 1:** góc trắng ở tầng trên → xoay tầng trên đưa nó tới ngay trên chỗ của nó, xoay cả khối cho chỗ đó ra trước–phải, rồi Vòng nhỏ. Trắng nhìn sang phải 1 lần, ngửa lên 3 lần, nhìn ra trước 5 lần. Không còn góc trắng nào ở tầng trên mà mặt trắng chưa xong → đưa góc sai ra trước–phải, Vòng nhỏ một lần để kéo nó lên.
  - **Bước 2:** góc vàng đúng chỗ khi hai màu bên của nó giống màu tầng dưới ngay bên dưới (không cần ngửa vàng). Xoay tầng trên tới nấc có **đúng một** góc đúng → xoay cả khối đưa góc đó ra trước–phải → Đổi góc 1–2 lần. Nấc nào cũng 0 hoặc 2 → đứng ở nấc 0 góc đúng, Đổi góc một lần, rồi làm lại.
  - **Bước 3:** góc chưa ngửa vàng ra trước–phải, Vòng dưới tới khi vàng ngửa lên; sang góc kế tiếp **chỉ xoay tầng trên**, không xoay cả khối. Cuối cùng xoay tầng trên cho khớp.

## B9. Nguồn tham khảo đầy đủ

**Đã mở được (18/12/2026):**
- Wikipedia — Pocket Cube: https://en.wikipedia.org/wiki/Pocket_Cube (đọc bản mã nguồn của trang)
- Wikipedia — Larry D. Nichols: https://en.wikipedia.org/wiki/Larry_D._Nichols
- Wikipedia — List of world records in speedcubing: https://en.wikipedia.org/wiki/List_of_world_records_in_speedcubing
- Google Patents — US3655201A: https://patents.google.com/patent/US3655201A/en
- Jaap's Puzzle Page — The Pocket Cube: https://www.jaapsch.net/puzzles/cube2.htm
- Gợi ý tìm kiếm YouTube (máy gợi ý của Google, `ds=yt`, `hl=vi`) cho 4 cụm từ ở B7

**Chưa mở, không dùng làm nguồn gốc:** bản án Moleculon Research Corp. v. CBS (digital-law-online.info), bảng kỷ lục worldcubeassociation.org (ep32 từng bị chặn 403).

**Video đối thủ** (tải phụ đề và thông tin bằng yt-dlp; lưu ở `assets/_nguon/doi_thu/`, không commit, xóa khi tập đã đăng):
- animvn `qLmUdWkyHZo`
- Mind Factory `wnaPb0R-hrU`
- Rubik Cube `FLui5PbooRw`
- Soi Sáng `qqKo0Un5ecM` (không có phụ đề)

**Tài liệu nội bộ:**
- Bộ mô phỏng khuôn dựng (`studio_remotion/src/lib/rubik.ts`, bản dịch `assets/_cong_cu/rubik.cjs`).
- File hướng dẫn 3x3 chủ kênh gửi cho ep32 (chép sang `assets/_nguon/huong_dan_rubik_3x3.html` để kiểm độc lập).
- Kịch bản ep32.

## B10. Giả định & giới hạn của hồ sơ

- **Truy cập web:** có. Mở trang trực tiếp; không ghi URL nào chưa mở được.
- **Không dùng Gemini.** Vai trò `nghien_cuu` của dự án gán claude_code. Chưa có AI thứ hai soát hồ sơ này.
- **Phương pháp do Claude dựng**, dựa trên 3 công thức và cách nhận trường hợp của ep32. Chỗ ep32 không có (vì khối 3x3 có viên tâm), bộ giải tự chọn, Claude ghi lại:
  - Luật góc mốc: lật cho ô trắng nằm dưới, ưu tiên góc đã úp sẵn.
  - Bước 2 trên khối 2x2 phải chọn nấc xoay tầng trên trước, vì không có cạnh vàng cố định như khối 3x3.
  - Khi có nhiều góc để xử lý, chọn góc ít nước chuẩn bị nhất.
- **Hình của đối thủ chưa xem**, chỉ đọc lời. Hai điểm khác "hình kiểm tra cuối mỗi bước", "hình 3x3 → 2x2" cần coi là "theo lời đọc".
- **Khuôn dựng chưa có khối 2x2.** `RubikCube.tsx` cần chế độ 2x2 (8 viên co về giữa) và cảnh 3x3 → 2x2. Đây là việc của G3; brief đã ghi đổi chung khuôn và dựng lại ảnh kiểm ep32.
- **Ước lượng chưa kiểm chứng:** thời gian học (F15); tỉ lệ người xem còn khối nguyên màu (B4.1); lượng tìm kiếm từng từ khóa (B7).
- **Góc Việt Nam:** không có số liệu Việt Nam đáng tin cho đề tài này. Góc Việt Nam của tập là cách gọi nước bằng tiếng Việt, các gợi ý tìm kiếm tiếng Việt (B7), và khoảng trống trong các video tiếng Việt (B6).
- **Người thật:** Larry D. Nichols, Ziyu Ye. Nếu nhắc thì không vẽ mặt, không gán lời; khuyên không dùng (D6).
