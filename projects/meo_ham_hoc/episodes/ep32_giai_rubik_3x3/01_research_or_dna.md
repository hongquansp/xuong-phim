---
ep_id: ep32_giai_rubik_3x3
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-15
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 15/12/2026, nguyên văn: \"duyệt G1, viết kịch bản đi\". Câu hỏi duyệt Claude đã nêu: chọn chuỗi xáo X1 (20 nước) và dạy đủ các trường hợp cho mọi người, chuỗi xáo chỉ là đường đi mẫu (B4.1)."
produced_by: Claude (skill 02) # vai trò nghien_cuu đang gán agy — chủ kênh đã ngừng dùng Gemini (11/12/2026) nên Claude tự làm
model: claude-opus-5-5
dna_file: null
confidence: medium          # cao với phương pháp/công thức (máy kiểm); trung bình với vài mốc lịch sử (nguồn lệch nhau)
updated: 2026-12-15
---

# Hồ sơ nghiên cứu — ep32_giai_rubik_3x3

> Duyệt: `/approve ep32_giai_rubik_3x3 G1` (hoặc trả lời bằng lời).
> Công cụ của tập (đứng ở thư mục tập): `node assets/_cong_cu/kiem_rubik.js assets/_nguon/huong_dan_rubik_3x3.html` (24 điểm của file hướng dẫn) · `node assets/_cong_cu/giai_rubik.js giai "<chuỗi xáo>"` (bộ giải người mới) · `node assets/_cong_cu/kiem_loi_giai.js "<chuỗi xáo>"` (kiểm độc lập).

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành

1. **Chuỗi xáo đã chọn (X1):** `R2 U F' R2 F2 L2 D R2 L U L' R2 U' L F2 R' F' U D' R2` — 20 nước, không dùng mặt sau. Giải theo đúng 7 bước của file hướng dẫn hết **148 nước xoay mặt + 13 lần xoay cả khối**. Trên đường giải gặp gần đủ mọi trường hợp; chỉ thiếu ca "góc trắng 5 lần", ca này dạy bằng hình phụ. Máy kiểm hai cách độc lập: khối về đúng như mới.
2. **Cả chuỗi xáo lẫn lời giải không dùng mặt sau B lần nào.** Phần ký hiệu chỉ cần dạy 5 mặt: R, L, U, D, F. Học ít hơn một mặt, người mới bớt rối.
3. **Đối thủ (đọc phụ đề 3 video nhiều lượt xem nhất):** cả ba đều giải khối *của họ*, người xem phải tự đoán khối mình đang ở trường hợp nào. Video mới nhất (animvn, đăng 11/10/2026, 1,57 triệu lượt trong 2 tháng) đã có mũi tên 3D và gọi nước bằng tiếng Việt, nên **mô phỏng 3D không còn là điểm khác**. Chưa video nào cho người xem xáo khối giống hệt rồi giải cùng, và chưa video nào có hình kiểm tra ở cuối mọi bước.
4. **Rủi ro lớn nhất của "điều mới" (B4.1):** chỉ ai cầm khối **còn nguyên màu** mới xáo theo được. Người đang cầm khối đã rối, có lẽ là phần đông người tìm video, thì không xáo theo được. Đề xuất: video vẫn dạy theo trường hợp cho mọi người; chuỗi xáo là "đường đi mẫu" và là bài luyện lần hai. Lời mở đầu không hứa "khối của bạn sẽ giống hệt" với mọi người.
5. **Nguyên liệu cho hook:** người làm ra khối Rubik mất ít nhất một tháng mới giải được khối của chính mình (F2, nguồn lệch: một tháng hay ba tháng). Máy tính chứng minh mọi khối giải được trong 20 nước (F5); người mới cần khoảng 150 nước nhưng chỉ nhớ 6 công thức (F9). Đối thủ gần nhất đã mở bằng con số 43 tỉ tỉ trạng thái, nên **không mở bằng số đó**.

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** Làm sao để một người chưa từng giải Rubik, xem hết một video và làm theo từng nước, tự giải xong khối 3x3 lần đầu, rồi giải lại được khi khối xáo kiểu khác?
- **Câu hỏi phụ** (mỗi câu ≈ một chương):
  1. Cần biết gì trước khi xoay: 3 loại viên, cách cầm, 5 mặt và cách đọc nước xoay?
  2. Xáo thế nào để khối của người xem giống hệt khối trên màn hình? Nếu khối đã rối sẵn thì sao?
  3. Bước 1–3 (tầng 1, tầng 2): mỗi bước gặp những trường hợp nào, nhận ra bằng mắt ra sao, kẹt thì gỡ thế nào?
  4. Bước 4–7 (tầng 3): vì sao chỉ cần 4 công thức ngắn, và vì sao bước 7 làm hai tầng dưới rối tung rồi tự lành?
  5. Làm sao biết mình đang đúng? Hình kiểm tra cuối mỗi bước, và "lạc đường thì quay về đâu".
  6. Khi nào khối **không thể** giải, dù làm đúng hết?

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.
> Cột "Gốc / Thứ cấp": **Máy** = Claude tính hoặc chạy bằng bộ mô phỏng của file hướng dẫn; kết quả lặp lại được bằng lệnh ghi trong ô.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | Ernő Rubik, giáo sư kiến trúc ở Budapest (Hungary), làm ra khối Rubik năm 1974 | 1974 | Guinness World Records — https://www.guinnessworldrecords.com/world-records/463090-first-rubiks-cube · Wikipedia "Rubik's Cube" — https://en.wikipedia.org/wiki/Rubik%27s_Cube | trang mở 15/12/2026 | Thứ cấp, 2 nguồn khớp | Cao |
| F2 | Lần đầu tự xoay rối khối của mình, ông mất **ít nhất một tháng** mới giải lại được. Wikipedia: "khoảng một tháng thử và sai" (theo lời ông kể lại sau này). Guinness: "ba tháng" | 1 tháng / 3 tháng | Wikipedia (như F1) · Guinness (như F1) | trang mở 15/12/2026 | Thứ cấp, **hai nguồn lệch nhau** | Trung bình — kịch bản chỉ nói "ít nhất một tháng" (đúng với cả hai nguồn) |
| F3 | Tên đầu tiên là "Khối lập phương ma thuật" (Bűvös kocka). Bán thử ở Budapest cuối 1977, ra thế giới năm 1980 | 1977 · 1980 | Wikipedia (như F1) | trang mở 15/12/2026 | Thứ cấp | Cao |
| F4 | Khối Rubik có **43.252.003.274.489.856.000** trạng thái (khoảng 43 tỉ tỉ) | 4,3 × 10¹⁹ | cube20.org (trang của nhóm chứng minh) — https://cube20.org/ · Wikipedia "Rubik's Cube group" — https://en.wikipedia.org/wiki/Rubik%27s_Cube_group | trang mở 15/12/2026 | Gốc + thứ cấp khớp | Cao |
| F5 | **Mọi** khối Rubik đều giải được trong **20 nước hoặc ít hơn** ("số của Chúa" = 20). Rokicki, Kociemba, Davidson, Dethridge chứng minh tháng 7/2010, dùng khoảng **35 năm-CPU** máy tính do Google tặng | 20 nước · 7/2010 · 35 năm-CPU | cube20.org — https://cube20.org/ | trang mở 15/12/2026 | Gốc (trang của chính nhóm) | Cao |
| F6 | Khoảng **500 triệu** khối đã bán ra (tính tới 1/2024). Guinness ghi "khoảng 400 triệu từ 1980" | 400–500 triệu | Wikipedia (như F1) · Guinness (như F1) | 1/2024 (Wikipedia) · không ghi ngày (Guinness) | Thứ cấp, **lệch nhau**, đều là ước tính | Trung bình — nếu dùng thì nói "hàng trăm triệu khối" |
| F7 | Kỷ lục thế giới 3x3 (một lần giải): **2,51 giây**, Xuanyi Geng, giải Guangzhou Grand Open 10/2026. Trung bình 5 lần: 3,51 giây, Yiheng Wang, 6/2026 | 2,51 s · 3,51 s | Wikipedia "List of world records in speedcubing" (ghi "theo WCA, tính tới 11/12/2026") — https://en.wikipedia.org/wiki/List_of_world_records_in_speedcubing · trang kỷ lục WCA từ chối truy cập (403), chưa đối chiếu được | 11/12/2026 | Thứ cấp, ⚠ chưa đối chiếu nguồn gốc. Kỷ lục đổi liên tục (đầu 2025 còn là 3,05 giây) | Trung bình — nếu dùng thì nói "chưa tới 3 giây" |
| F8 | Tháo khối ra rồi lắp bừa: chỉ **1 trong 12** cách lắp giải được. Khối lật đúng một cạnh, hoặc vặn đúng một góc, thì không cách xoay nào sửa được | 1/12 | **Máy:** 8!·3⁸·12!·2¹² = 519.024.039.293.878.272.000 cách lắp, chia cho số trạng thái ở F4 = đúng 12 (không dư). Bất biến lật cạnh kiểm trên 3.000 khối xáo ngẫu nhiên: không khối nào vi phạm; khối lật 1 cạnh cho bất biến = 1 | 15/12/2026 | Máy (tính từ F4) | Cao |
| F9 | Phương pháp 7 bước của file hướng dẫn dùng **6 công thức** dài 4–8 nước. Giải chuỗi xáo X1 hết **148 nước** xoay mặt + 13 lần xoay cả khối. So với F5: dài gấp hơn 7 lần cách giải ngắn nhất, đổi lại chỉ phải nhớ 6 công thức | 6 công thức · 148 nước | **Máy:** `giai_rubik.js giai "<X1>"`, kiểm độc lập bằng `kiem_loi_giai.js` | 15/12/2026 | Máy | Cao |
| F10 | Mọi công thức và trường hợp trong file hướng dẫn đều đúng trên bộ mô phỏng của chính file | 24/24 điểm | **Máy:** `kiem_rubik.js` | 15/12/2026 | Máy | Cao |
| F11 | (R U R' U') lặp 6 lần thì khối về như cũ | 6 lần | **Máy:** `kiem_rubik.js` điểm 1 | 15/12/2026 | Máy | Cao |
| F12 | Bộ giải theo đúng quy tắc của file chạy trên 80.300 chuỗi xáo ngẫu nhiên, **không chuỗi nào kẹt**, chuỗi nào cũng giải xong. Nghĩa là: làm đúng quy tắc thì không có khối nào (lắp đúng) mà phương pháp này bó tay | 80.300 / 80.300 | **Máy:** `giai_rubik.js tim` (300 + 20.000 + 60.000 chuỗi; lỗi trường hợp C ở bản đầu đã sửa trước 2 lượt sau) | 15/12/2026 | Máy | Cao |
| F13 | Thời gian: lần đầu khoảng 30–60 phút; sau 1–2 tuần tập dưới 2 phút | 30–60 phút · < 2 phút | Chỉ có trong file hướng dẫn chủ kênh gửi; video đối thủ animvn nói "lần đầu có thể mất nửa tiếng, sau vài ngày hai, ba phút" | — | ⚠ chưa kiểm chứng — ước lượng kinh nghiệm, không có khảo sát | Thấp — nói là "thường" hoặc "nhiều người", không nói như số đo |
| F14 | Chữ cái R, L, U, D, F, B cho các mặt là cách ghi của nhà toán học David Singmaster, có từ khoảng 1978–1979 | 1978–1979 | ⚠ chưa mở được trang gốc. Kết quả tìm kiếm dẫn speedsolving.com (wiki) và cubinghistory.com; trang speedsolving từ chối truy cập (403) | — | ⚠ chưa kiểm chứng | Thấp — chỉ dùng nếu G2 cần, nói "cách ghi quốc tế" là đủ |

## B3. Dẫn chứng đắt giá

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **Người làm ra khối Rubik cũng bí.** Budapest, 1974: Ernő Rubik, giáo sư kiến trúc, làm khối gỗ để dạy sinh viên về không gian. Xoay vài vòng thì không đưa về được nữa, mất ít nhất một tháng mới giải lại. | Bất ngờ: chính người làm ra nó cũng bí. Gỡ được nỗi sợ "mình không đủ giỏi". Hợp chất lịch sử của kênh. | Phòng làm việc thập niên 1970 với khối gỗ sơn tay. Không vẽ mặt ông Rubik: ông là người thật còn sống (luật xưởng mục 7), chỉ vẽ bàn tay và khối, hoặc dùng nhân vật chibi. | F1, F2 |
| D2 | **20 nước và 35 năm máy tính.** 2010: bốn nhà nghiên cứu dùng máy tính Google tặng, khoảng 35 năm-CPU, chứng minh mọi khối giải được trong ≤ 20 nước. | Con số dễ nhớ, mang cảm giác "chạm tới đáy". Tạo đối lập: máy cần 20 nước, bạn cần khoảng 150 nước nhưng chỉ nhớ 6 công thức. | Bộ đếm nước chạy lên 20 ↔ bộ đếm 148 của khối X1. | F5, F9 |
| D3 | **Khối "không thể giải".** Người mới làm đúng hết mà còn đúng 1 cạnh lật: khối từng bị tháo ra lắp sai. Lắp bừa thì 11/12 số lần rơi vào cảnh này. | Có được mất thật: nhiều người bỏ cuộc vì tưởng mình sai. Giải tỏa ("không phải lỗi của bạn"). | Khối 3D gần xong, một cạnh lật sáng đỏ; hình tháo viên ra lắp lại. | F8 |
| D4 | **6 lần là về nhà.** (R U R' U') lặp đúng 6 lần, khối rối rồi tự về như cũ. | Người xem làm được ngay trong 30 giây đầu, vừa tập tay, vừa tin vào công thức. | Khối 3D làm 6 lượt, bộ đếm 1→6, khối sáng lên khi về như cũ. | F11 |
| D5 | **Bước 7 "phá" rồi "lành".** Ở bước cuối, hai tầng dưới trông như bị phá nát sau vài lượt R' D' R D, rồi tự lành khi góc cuối cùng xong. | Có cảm xúc: lúc hoảng nhất lại là lúc sắp xong. Đúng chỗ người mới hay bỏ dở. | Chạy thật trên khối X1 (bước 7 = 26 nước): khung "đừng sửa!" lúc rối nhất. | F10, lời giải X1 |

## B4. Góc nhìn phản biện

**B4.1. "Khối của bạn giống hệt khối trên màn hình" chỉ hợp với một phần người xem.** *(rủi ro lớn nhất của điều mới đã duyệt ở G0)*
- **Lý lẽ mạnh nhất:** muốn khối giống hệt thì người xem phải bắt đầu từ khối **còn nguyên màu**. Người gõ "cách giải rubik" thường đang cầm khối đã rối và không tự đưa về được. Họ không xáo theo được, và lời hứa ở đầu video thành sai với chính họ.
- **Cách giữ "điều mới" mà không bỏ rơi ai:**
  1. Ngay sau hook, chia hai đường bằng một câu: *"Khối còn nguyên màu? Xáo cùng mình 20 nước. Khối đã rối sẵn? Cứ giữ nguyên, mỗi bước mình dạy đủ các trường hợp."*
  2. Mỗi bước dạy **quy tắc nhận trường hợp trước**, rồi mới làm mẫu trên khối X1.
  3. Hình kiểm tra cuối mỗi bước **tô xám các viên chưa liên quan**, để khối nào cũng so được, không chỉ khối X1.
  4. Lời cuối video: "giải xong lần đầu thì xáo theo 20 nước này, làm lại cùng mình cho chắc tay". Chuỗi xáo thành bài luyện lần hai, giúp người xem quay lại video.
- **Chưa biết:** tỉ lệ người xem còn khối nguyên màu. Không có số liệu, chỉ đo được sau khi đăng (bình luận, đường giữ chân ở đoạn xáo).

**B4.2. "Nhìn tay thật dễ học hơn mô phỏng."**
- Video 18,4 triệu lượt (Rubik Cube) quay tay thật, nói chuyện tự nhiên. Người mới thấy được cách đặt ngón tay.
- Video của mình không quay tay thật. Bù bằng ba cách:
  - Mũi tên to trên khối 3D.
  - Câu mẹo tay ngắn của file hướng dẫn: "lật cổ tay đẩy cột phải lên, ngón trỏ phải gạt hàng trên sang trái".
  - Nhịp chậm.
- Vẫn là điểm yếu thật so với video quay tay.

**B4.3. "Ký hiệu chữ cái làm người mới sợ."**
- Video 18,4 triệu lượt hứa ngay câu đầu: "không cần công thức R U R'". Nỗi sợ ký hiệu là có thật.
- Đề xuất:
  - Giọng đọc gọi nước bằng **lời** ("phải lên, trên sang trái").
  - Chữ cái chỉ hiện nhỏ trên màn hình để người xem làm quen dần.
  - Bảng 6 công thức cuối video có cả chữ cái lẫn lời.
- Cách gọi bằng lời là mô tả thông thường, không phải lời riêng của kênh nào. Vẫn không chép câu chữ của đối thủ (luật xưởng mục 2).

**B4.4. "Đề tài đã bão hòa."**
- Video đầu bảng 24,3 triệu lượt, đăng từ 2019.
- Phản bác: animvn đăng 11/10/2026, đã 1,57 triệu lượt sau 2 tháng. Nhu cầu vẫn sống, và người mới vào vẫn thắng được nếu rõ hơn.
- Nhưng animvn chính là đối thủ gần nhất: cùng 7 bước, cùng mô phỏng 3D, cùng "bông hoa". Tiêu đề và ảnh bìa phải nói được điểm khác ("xáo giống hệt, giải cùng từng nước"), nếu không người xem chọn video đã quen.

**B4.5. Lệch chủ đề kênh** (đã nêu ở brief, chủ kênh đã chọn). Hook D1 nối được với chất lịch sử, nhưng phần thân là hướng dẫn kỹ năng. Theo dõi sau đăng.

**B4.6. Khối màu khác.** Một số khối rẻ xếp màu khác cách phổ biến (vàng trên, đỏ trước, xanh lá phải). Thứ tự nước vẫn đúng, nhưng màu trên màn hình sẽ không khớp. Lời đọc dặn: "lấy màu viên tâm làm chuẩn".

## B5. Hiểu lầm phổ biến & sự thật bất ngờ

| Nhiều người nghĩ… | Thực tế… | Mã |
|---|---|---|
| Giải Rubik cần thông minh, giỏi toán | Người làm ra nó còn bí cả tháng. Người mới chỉ cần 6 công thức 4–8 nước, lặp đúng chỗ | F2, F9 |
| Giải từng **mặt** một: xếp xong mặt trắng là xong tầng 1 | Giải từng **tầng**. Mặt trắng đủ 9 ô mà hàng bên lệch màu tâm là chưa xong. Hình kiểm tra: "chữ T lộn ngược" ở mỗi mặt bên | F10 |
| Khối rối tung ở bước cuối là mình làm sai | Bình thường. Hai tầng dưới tự lành khi góc cuối cùng xong; làm trọn 4 nước mỗi lượt, đừng sửa | F10 (bước 7) |
| Khối nào cũng giải được nếu làm đúng | Khối từng bị tháo lắp bừa thì 11/12 khả năng là không giải được; phải tháo viên đó lắp lại | F8 |
| Giải được thì phải biết "đường ngắn nhất" | Máy cần ≤ 20 nước; người mới dùng khoảng 150 nước và thế là đủ | F5, F9 |

## B6. Khoảng trống nội dung (video khác chưa nói)

Đã đọc phụ đề tự động của 3 video nhiều lượt xem nhất có phụ đề, và danh sách chương của video đầu bảng (luật kênh mục 7.1). Video đầu bảng (Soi Sáng) không có phụ đề; video của Mind Factory tải không được.

| Video (kênh) | Lượt xem · dài · năm | Mở đầu bằng gì | Dạy thế nào | Điểm yếu với người mới |
|---|---|---|---|---|
| Soi Sáng | 24,3 tr · 11:47 · 2019 | Mô tả: "Rubik là hình ảnh của từ thất vọng… nhưng ai cũng giải được" | 7 chương, đúng 7 bước | Không có phụ đề, không đọc được lời |
| Rubik Cube | 18,4 tr · 18:08 · 2021 | "Không cần công thức R U R'", dành cho người mới | Quay tay thật, tự xáo khối của mình, nói chuyện tự nhiên | Không có chương. Nhiều đoạn "các bạn phải tự nghiệm ra". Người xem không biết khối mình khác khối trên màn hình ở đâu |
| MangoVid | 3,2 tr · 11:46 · 2022 | Tình huống: giờ ra chơi bạn cùng lớp nhờ giải giúp | Đọc nhanh, đều. Gọi theo "nút" | Gần như không có chương. Tốc độ đọc nhanh, khó làm theo |
| animvn | 1,57 tr · 9:36 · **10/2026** | "43 tỉ tỉ trạng thái, chỉ cần nhận ra 15 tình huống, 5 công thức" | 11 chương, mũi tên 3D, gọi nước bằng lời tiếng Việt. Có "kiểm tra nhanh" ở bước 1. Có ca khối lắp sai | Nhanh: mỗi công thức đọc 1 lần, bảo người xem tự tạm dừng. Hình kiểm tra chỉ có ở bước 1. Chỉ giải khối của họ |

**Chưa video nào làm:**
1. Cho người xem **xáo giống hệt** rồi giải cùng từng nước.
2. **Hình kiểm tra cuối mọi bước**, kèm câu "khối bạn không giống hình này → quay lại chương X". Trong file hướng dẫn có ý này ("lạc đường thì quay lại bước gần nhất còn đúng"), nhưng chưa video nào đưa lên hình.
3. Mở bằng chuyện **chính người làm ra khối cũng bí** (D1).
4. Cho tập công thức ngay từ đầu bằng phép thử "6 lần về nhà" (D4). File hướng dẫn có, các video không làm.

**Không lấy:** câu mở "43 tỉ tỉ" của animvn, tình huống "giờ ra chơi" của MangoVid, câu "từ thất vọng" của Soi Sáng, lời hứa "không cần công thức" của Rubik Cube.

## B7. Từ khóa

- **Chính:** cách giải rubik 3x3
- **Phụ:** cách giải rubik 3x3 cho người mới bắt đầu · hướng dẫn giải rubik 3x3 · giải rubik 7 bước · công thức rubik 3x3 · cách xoay rubik 3x3 · giải rubik tầng 1 / tầng 2 / tầng 3 · cách giải rubik dễ nhất · bông hoa rubik
- **Câu hỏi người xem hay tìm:** cách giải rubik 3x3 nhanh nhất? · công thức rubik tầng 3? · ký hiệu R U F trong rubik là gì? · vì sao rubik không giải được (bị lắp sai)? · giải rubik mất bao lâu?
- **Biến thể không dấu / chính tả:** cach giai rubik 3x3 · huong dan giai rubik · rubic 3x3 · giải rubic · rubik 3x3 cho nguoi moi
- ⚠ Chưa đo lượng tìm kiếm của từng từ. Danh sách dựa trên tiêu đề và chương của các video đứng đầu kết quả tìm kiếm ngày 15/12/2026.

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

**Góc 1 — "Giải cùng nhau" (khuyên dùng: đúng điều mới đã duyệt).**
- **Hook gợi ý:** "Năm 1974, người làm ra khối Rubik xoay rối nó và mất ít nhất một tháng mới xếp lại được. Hôm nay bạn có thứ ông ấy không có: từng nước, ngay trên màn hình."
- **Chủ lực:** chuỗi X1, hình kiểm tra cuối mỗi bước, D4 "6 lần về nhà" làm bài khởi động.
- **Cảm xúc:** đồng hành, "mình làm cùng bạn".

**Góc 2 — "20 nước của máy, 148 nước của bạn".**
- **Hook gợi ý:** "Máy tính cần 35 năm làm việc để chứng minh: khối Rubik nào cũng giải được trong 20 nước. Bạn sẽ cần khoảng 150 nước, nhưng chỉ phải nhớ 6 công thức."
- **Chủ lực:** D2, F9, bộ đếm nước chạy suốt video.
- **Cảm xúc:** tò mò rồi tự tin, "đường dài mà dễ".

**Góc 3 — "7 cửa, mỗi cửa một phép thử".**
- **Hook gợi ý:** "Bảy bước, mỗi bước kết thúc bằng một hình. Khối của bạn giống hình thì qua cửa, không giống thì mình chỉ bạn quay lại đâu."
- **Chủ lực:** hình kiểm tra, câu "lạc đường", D3, D5.
- **Cảm xúc:** chinh phục từng chặng.

**Nguyên liệu cho luật kênh mục 7 (dùng ở G2 / G5):**
- **Ý mang về:** giải Rubik là giải từng tầng; nhìn từng viên, không nhìn từng ô.
- **So sánh đời thường:**
  - Xây nhà từ móng lên: không lợp mái khi tường còn lệch.
  - Công thức như một vòng đi dạo quanh khu phố, đi đủ vòng là về đúng nhà (D4).
- **Câu hỏi ghim gợi ý (hai phe đều có lý):** "Học Rubik nên thuộc công thức cho nhanh, hay tự mày mò như ông Rubik cho hiểu?"

**Khung chương gợi ý** (ước lượng, chốt ở G2):

| Phần | Thời điểm |
|---|---|
| Hook | 0:00 |
| Làm quen: viên, cách cầm, 5 mặt, "6 lần về nhà" | ~0:45 |
| Xáo cùng nhau | ~2:30 |
| Bước 1 | ~3:30 |
| Bước 2 (+ nhắc lưu video) | ~5:30 |
| Bước 3 | ~7:30 |
| Bước 4 | ~9:30 |
| Bước 5 | ~10:45 |
| Bước 6 | ~11:45 |
| Bước 7 | ~12:45 |
| Khối lắp sai + bảng 6 công thức | ~14:15 |

Tổng khoảng 15 phút, hợp `target_duration_sec: 900`.

### Lời giải X1 (nguồn sự thật cho storyboard)

Lưu đầy đủ ở `assets/_cong_cu/loi_giai_x1.json`; tạo lại bằng `giai_rubik.js giai "<X1>" --json …`. Cầm vàng trên, đỏ trước. `y` = xoay **cả khối** như chiều U, mặt phải ra trước.

| Bước | Trường hợp gặp trên đường giải | Nước (thiết lập + công thức) | Số nước |
|---|---|---|---|
| 1a Bông hoa | A tầng giữa · D tầng trên, trắng nhìn ra · B tầng dưới, trắng úp · C tầng dưới, trắng nhìn ra | `y R` · `y' F R` · `y' F2` · `y' U2 F U L'` | 8 + 4 xoay khối |
| 1b Dấu cộng trắng | hạ 4 cánh | `y F2` · `U' y' F2` · `y' F2` · `U' y' F2` | 6 + 4 |
| 2 Góc trắng | 1 lần · 3 lần · 1 lần (góc thứ tư tự vào chỗ sau dấu cộng) | `R U R' U'` · `y2 (R U R' U')×3` · `U y' R U R' U'` | 21 + 2 |
| 3 Tầng giữa | sang phải · sang trái · **kẹt** (cạnh sai ở tầng giữa) · sang phải | xem file JSON | 34 + 1 |
| 4 Dấu cộng vàng | **chấm → chữ L → đường thẳng** (đủ cả 3) | `F R U R' U' F'` · `U2 F R U R' U' F'` · `F R U R' U' F'` | 19 |
| 5 Cạnh vàng | **đối diện → kề nhau** (đủ cả 2) | `U` + công thức · `U y` + công thức | 18 + 1 |
| 6 Góc vàng đúng chỗ | **không góc nào đúng → một góc đúng** (đủ cả 2) | `U R U' L' U R' U' L` · `y'` + công thức | 16 + 1 |
| 7 Xoay góc vàng | vàng nhìn ra trước: **4 lần** · vàng nhìn sang phải: **2 lần** · khớp tầng trên | `(R' D' R D)×4` · `U' (R' D' R D)×2` · `U` | 26 |
| **Tổng** | | | **148 + 13** |

- **Chuỗi dự phòng X2:** `L2 D' L R' F L2 R2 U R U2 R2 D2 F D L2 R D2 L' D2 L'`. Có đủ cả ca "5 lần", nhưng thiếu ca bông hoa B, và dài **188 nước** (thêm khoảng 1 phút). Không khuyên dùng.
- **Lưu ý cho kịch bản:** ở bước 3 có hai chỗ nước thiết lập triệt nhau với nước đầu công thức (`U` rồi `U' L' …`, `U2` rồi `U R …`). Lý do: thiết lập là "xoay cho khớp màu", còn công thức đọc nguyên khối như người mới học. Giữ nguyên cho dễ hiểu, hay gộp cho gọn, là chuyện chọn ở G2.

## B9. Nguồn tham khảo đầy đủ

**Đã mở được (15/12/2026):**
- cube20.org — "God's Number is 20" (Rokicki, Kociemba, Davidson, Dethridge): https://cube20.org/
- Guinness World Records — First Rubik's cube: https://www.guinnessworldrecords.com/world-records/463090-first-rubiks-cube
- Wikipedia — Rubik's Cube: https://en.wikipedia.org/wiki/Rubik%27s_Cube (đọc được khoảng 40.000 ký tự đầu)
- Wikipedia — Rubik's Cube group: https://en.wikipedia.org/wiki/Rubik%27s_Cube_group
- Wikipedia — List of world records in speedcubing: https://en.wikipedia.org/wiki/List_of_world_records_in_speedcubing

**Bị từ chối truy cập (403), không dùng làm nguồn:** qz.com (bài "a month to solve his own puzzle"), smithsonianmag.com, speedsolving.com, trang kỷ lục worldcubeassociation.org.

**Video đối thủ** (tải phụ đề và thông tin bằng yt-dlp; lưu ở `raw_ref/doi_thu/`, không commit, xóa khi tập đã đăng):
- Soi Sáng `1KuHxRGILO8`
- Rubik Cube `q_ZAmUVX8vM`
- MangoVid `f5sq2JLW9VA`
- animvn `VXI6mL60Oew`

**Tài liệu chủ kênh gửi:** `assets/_nguon/huong_dan_rubik_3x3.html`

## B10. Giả định & giới hạn của hồ sơ

- **Truy cập web:** có, tìm qua công cụ tìm kiếm và mở trang trực tiếp. 4 trang bị chặn (B9); không ghi URL nào chưa mở được.
- **Không dùng Gemini.** Vai trò `nghien_cuu` đang gán agy, nhưng chủ kênh đã ngừng dùng Gemini (11/12/2026), nên Claude tự làm. Chưa có AI thứ hai soát hồ sơ này.
- **Phương pháp lấy nguyên từ file hướng dẫn.** Bộ giải làm đúng quy tắc của file. Chỗ nào file để ngỏ, bộ giải tự chọn, và Claude ghi lại:
  - Khi có nhiều viên để xử lý, chọn viên ít nước chuẩn bị nhất.
  - Luôn xoay cả khối để thao tác ở mặt trước/phải, không dùng mặt sau.
  - Trường hợp C của bông hoa: dọn chỗ phía trên–trước trước khi xoay F. File không nói bước này; thiếu nó thì F làm rơi cánh hoa đã xếp. **Kịch bản cần nói câu này.**
- **Ước lượng chưa kiểm chứng:**
  - Thời gian học (F13).
  - Tỉ lệ người xem còn khối nguyên màu (B4.1).
  - Lượng tìm kiếm của từ khóa (B7).
- **Góc Việt Nam:** không có số liệu Việt Nam đáng tin để đưa vào kịch bản. Bảng xếp hạng của WCA bị chặn; một trang không chính thức ghi kỷ lục quốc gia 3x3 là 4,81 giây (2023) nhưng chưa đối chiếu được, nên không dùng. Góc Việt Nam của tập là cách gọi nước bằng tiếng Việt và khoảng trống trong các video tiếng Việt (B6).
- **Người thật:** Ernő Rubik và những người trong F5, F7 là người thật. Không vẽ mặt, không dựng giọng, không gắn lời họ chưa nói. Khi nhắc ông Rubik, dùng "theo lời ông kể lại" và giữ đúng mức "ít nhất một tháng".
