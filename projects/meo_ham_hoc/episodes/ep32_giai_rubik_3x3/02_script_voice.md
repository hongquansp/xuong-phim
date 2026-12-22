---
ep_id: ep32_giai_rubik_3x3
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-15
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 15/12/2026, nguyên văn: \"duyệt G2, tạo giọng đọc đi\". Câu hỏi duyệt Claude đã nêu: duyệt G2 kịch bản tập Rubik (98 khối, ~15,5 phút; ChatGPT soát 4 lượt, mục 7.3: Sửa nhỏ; đã bỏ đề xuất F15) để chuyển sang tạo giọng đọc."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: null
target_duration_sec: 900
estimated_duration_sec: 927    # estimate-timing = 3.185 âm tiết ÷ 3,84 (829 s) + ngừng cuối câu 0,25 s, [ngừng] 0,6 s, nghỉ giữa khối 0,2 s → 927,0 s (lệch +3,0%). CHƯA tính chỗ lặng cho người xem làm theo (xáo 20 nước × 1,5 s ≈ 30 s, các nước làm mẫu); giọng Tony Hoang thật thường nhanh hơn công thức 5–9% → hai phần gần bù nhau, video dự kiến ~15–16 phút
syllables: 3185
updated: 2026-12-15
---

# Kịch bản thu âm — ep32_giai_rubik_3x3

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), đọc liền trong 1–3 hơi.
> - **Thoại đọc:** đúng từng chữ sẽ đọc. `[ngừng]` = ngừng ~0,6 giây. Không dùng ký tự `|` và không xuống dòng trong ô.
> - **Gợi ý hình ảnh:** người xem THẤY gì (Claude dùng để làm storyboard). Khối Rubik **luôn dựng bằng mã** từ bộ mô phỏng của file hướng dẫn, đúng trạng thái của chuỗi X1 (`assets/_cong_cu/loi_giai_x1.json`), không vẽ bằng AI.
> - **Chữ trên màn hình:** ≤ 7 từ, chỉ từ khóa; `—` nếu không có. Dải công thức (chữ cái R U F…) ở góc trên phải là lớp đồ họa riêng, không tính vào cột này.
> - **Ghi chú:** nhịp đọc · mã số liệu `[F#]` · nước của lời giải X1 để dựng.
> - **Chương:** nhãn chương YouTube.

## Lời hứa & thông điệp
- **Lời hứa của video:** xem hết và làm theo từng nước, người chưa từng giải sẽ tự giải xong khối Rubik 3x3 của mình. Ai có khối còn nguyên màu thì xáo giống hệt khối trên màn hình rồi giải cùng; ai có khối đã rối thì làm theo các trường hợp được dạy đủ ở mỗi bước.
- **Thông điệp cốt lõi:** Giải Rubik không cần thiên tài: giải từng tầng từ dưới lên, nhớ 6 công thức ngắn là ai cũng làm được.
- **Khung cấu trúc:** khung mặc định skill 03 (không DNA), chỉnh cho video hướng dẫn:
  - Hook (B01–B03) → đặt cược, mở vòng lớn (B04).
  - Làm quen (B05–B15) → xáo cùng (B16–B20); người có khối rối hoặc xếp màu khác nhảy thẳng tới chương Bước 1 (B21).
  - 7 chương bước (B21–B94; B21 là cách dùng hình kiểm tra, mở chương Bước 1 để người nhảy chương vẫn nghe). Mỗi chương theo khuôn: quy tắc nhận trường hợp → công thức → làm mẫu trên khối X1 → hình kiểm tra → câu bắc cầu.
  - Đảo chiều: khối không thể giải (B95–B96) → kết: bảng 6 công thức + bài luyện lần hai (B97–B98).
- **Hành trình cảm xúc:**
  1. Tò mò: người làm ra khối cũng bí.
  2. Tự tin: vòng nhỏ 6 lần về nhà.
  3. Tập trung: tầng 1, tầng 2.
  4. Lo: bước 7 hai tầng dưới rối tung.
  5. Vỡ òa: khối xong.
  6. Muốn làm lại.
- **Khoảnh khắc mạnh nhất** (luật kênh mục 0): B89–B93, bước 7.
  - Hai tầng dưới rối tung → "đừng" → khối mẫu đi bốn lượt cộng hai lượt, tròn sáu (nối với B14) → khối tự lành và xong.
  - Dành khoảng lặng, nhạc hạ, hình rõ nhất ở đây.
- **Cách gọi nước bằng lời** (giữ nhất quán cả bài, chữ cái chỉ hiện trên màn hình — hồ sơ B4.3). Video không dùng mặt sau lần nào (hồ sơ B0.2).

  | Mặt | Nước | Lời gọi |
  |---|---|---|
  | Phải | R · R' · R2 | phải lên · phải xuống · phải hai lần |
  | Trái | L · L' · L2 | trái xuống · trái lên · trái hai lần |
  | Trên | U · U' · U2 | trên sang trái · trên sang phải · trên hai lần |
  | Dưới | D · D' | dưới sang phải · dưới sang trái |
  | Trước | F · F' · F2 | trước xuôi · trước ngược · trước hai lần |
  | Cả khối | y · y' · y2 | luôn nói rõ "mặt <màu> ra trước" |

- **Tên 6 công thức:**
  1. **Vòng nhỏ** `R U R' U'`
  2. **Sang phải** `U R U' R' U' F' U F`, cùng bản soi gương **sang trái** `U' L' U L U F U' F'`
  3. **Bánh mì kẹp** `F R U R' U' F'`
  4. **Khớp cạnh** `R U R' U R U2 R' U`
  5. **Đổi góc** `U R U' L' U R' U' L`
  6. **Vòng dưới** `R' D' R D`

### Ba dòng bắt buộc (luật kênh mục 7.2)
- **Ý mang về:** Giải Rubik là giải từng tầng, nhìn từng viên chứ không nhìn từng ô. Mỗi bước chỉ cần nhận ra trường hợp rồi làm đúng một công thức.
- **Vì sao:**
  - Xoay mặt nào, viên tâm cũng chỉ quay tại chỗ, nên viên nào cũng có một "nhà" cố định.
  - Công thức là một đường đi vòng, đi đủ vòng thì mọi thứ khác về như cũ: vòng nhỏ 6 lần [F11]. Ở bước 7, khối mẫu đi tròn 6 lượt vòng dưới (4 + 2) thì hai tầng dưới khớp lại (Lời giải X1); file hướng dẫn: "cứ tiếp tục, cuối cùng mọi thứ sẽ về chỗ" [F10].
  - Vì vậy công thức đưa được vài viên về nhà mà không phá phần đã xong. Bước 7 cho thấy rõ nhất.
- **So sánh đời thường:**
  - Đi một vòng quanh khu phố, đi đủ vòng là về tới nhà (B14, B90).
  - Bánh mì kẹp: trước xuôi, nhân là vòng nhỏ, trước ngược (B63).

## Kịch bản

| ID | Chương | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|
| B01 | Mở đầu | Người làm ra khối Rubik cũng từng bí. [ngừng] Theo lời ông kể, ông mất khoảng một tháng mới xếp lại được khối đầu tiên. | 0–3 giây: khối X1 đang rối tua nhanh cả 148 nước, về nguyên màu, lóe sáng. Rồi bàn làm việc thập niên 1970 (nền vẽ AI, không có người, không chữ): giấy kẻ ô, bút chì, khối dựng bằng mã nằm giữa bàn. | Khoảng 1 tháng | Kể chuyện, chậm vừa · [F2] theo lời ông kể lại (Wikipedia) · "Rubik" đọc "Ru-bích" · không vẽ mặt ông Rubik · năm 1974 dời xuống B94 để lời hứa xong trước giây 15 |
| B02 | Mở đầu | Bạn không cần lâu thế. Xem hết video này, bạn sẽ tự giải xong khối Rubik của mình. Bảy bước, sáu công thức ngắn. | Khối 3D xoay chậm; thanh 7 ô bước ở cạnh dưới; dải 6 công thức mờ ở góc trên phải. | 7 bước · 6 công thức | Lời hứa nói xong ở khoảng giây 12–14 (công thức estimate-timing / cách tính của ChatGPT) · [F9] |
| B03 | Mở đầu | Khối của bạn còn nguyên màu, xếp màu giống hình? Hãy xáo cùng video hai mươi nước, khối trong tay sẽ giống hệt khối trên màn hình. Khối đã rối sẵn? Cứ giữ nguyên, bước nào cũng dạy đủ các trường hợp. | Chia đôi màn hình: trái khối nguyên màu kèm số 20; phải khối rối kèm 7 ô bước. | Xáo cùng hoặc giữ nguyên | Hai đường đi (hồ sơ B4.1) · không hứa "giống hệt" với người có khối rối |
| B04 | Mở đầu | Gần cuối, sẽ có lúc hai tầng dưới rối tung, tưởng công sức đổ sông đổ biển. [ngừng] Đó lại là lúc bạn sắp xong. Còn có một kiểu khối không ai giải nổi, cuối video sẽ chỉ bạn cách nhận ra. | Lướt nhanh: khối X1 lúc giữa bước 7 (sau 4 lượt vòng dưới, hai tầng dưới lộn xộn thật) kèm dấu hỏi lớn; rồi khối gần xong có một cạnh lật, viền đỏ. | — | Mở vòng L1, L2 · [F8] |
| B05 | Làm quen: viên, cách cầm, nước xoay | Trước hết, đừng nhìn từng ô màu, hãy nhìn từng viên. Sáu viên nằm giữa sáu mặt là viên tâm. Xoay mặt nào, viên tâm cũng chỉ quay tại chỗ, nên màu của nó là màu cả mặt khi giải xong. | Khối nguyên màu tách nhẹ thành từng viên (sơ đồ nổ), 6 viên tâm sáng lên, các viên khác mờ. | Viên tâm quay tại chỗ | Chậm, rõ · [F10] |
| B06 | Làm quen: viên, cách cầm, nước xoay | Viên mang hai màu gọi là viên cạnh, cả khối có mười hai viên như thế. Viên mang ba màu nằm ở góc, có tám viên. Mỗi viên có một chỗ riêng, như cạnh trắng đỏ phải về giữa tâm trắng và tâm đỏ. | 12 viên cạnh sáng, rồi 8 viên góc; viên cạnh trắng–đỏ bay về giữa tâm trắng và tâm đỏ. | 12 cạnh · 8 góc | [F10] |
| B07 | Làm quen: viên, cách cầm, nước xoay | Suốt video, mặt vàng luôn ở trên, mặt trắng luôn ở dưới. Lúc bắt đầu, mặt đỏ hướng về phía bạn. Bạn được xoay cả khối sang ngang, nhưng không bao giờ lật ngược. | Khối 3D vàng trên, đỏ trước, xanh lá phải; mũi tên xoay ngang (dấu tích xanh), mũi tên lật ngược (dấu gạch đỏ). | Vàng trên · trắng dưới |  |
| B08 | Làm quen: viên, cách cầm, nước xoay | Khối của bạn xếp màu khác hình? Cách giải vẫn y nguyên, chỉ là không xáo theo được. Lấy tâm trắng làm đáy, tâm đối diện nó làm đỉnh. Video nói vàng thì bạn hiểu là màu đỉnh của khối mình. | Hai khối đặt cạnh nhau, bên phải xếp màu khác (tâm đối diện tâm trắng là xanh dương); vòng tròn quanh tâm trắng và tâm đỉnh, nhãn "đỉnh". | Lấy viên tâm làm chuẩn | Hồ sơ B4.6 |
| B09 | Làm quen: viên, cách cầm, nước xoay | Giờ đến cách xoay. Luôn nhìn thẳng vào mặt đang hướng về phía bạn. Mỗi nước xoay một mặt. Mỗi nấc là một phần tư vòng. Cột bên phải đẩy lên là phải lên, kéo xuống là phải xuống. | Khối 3D, mặt phải xoay lên rồi xuống, mũi tên trắng to trên mặt trước; chữ R, R phẩy nhỏ ở góc. | Phải lên · phải xuống | Chậm, mỗi nước dừng 1 giây |
| B10 | Làm quen: viên, cách cầm, nước xoay | Cột bên trái gọi theo hướng nó đi: trái xuống, trái lên. Tầng trên gạt sang trái là trên sang trái, gạt sang phải là trên sang phải. | L, L', U, U' lần lượt, mũi tên to. | Trái xuống · trên sang trái | Chậm |
| B11 | Làm quen: viên, cách cầm, nước xoay | Tầng dưới gọi theo hàng dưới cùng của mặt trước: dưới sang phải, dưới sang trái. Mặt trước quay như kim đồng hồ là trước xuôi, quay ngược lại là trước ngược. Thêm chữ hai lần nghĩa là xoay hai nấc, tức nửa vòng. | D, D' với mũi tên bám hàng dưới của mặt trước; F, F', F2; một mặt đồng hồ nhỏ cạnh mặt trước. | Trước xuôi · hai lần là nửa vòng | Chậm |
| B12 | Làm quen: viên, cách cầm, nước xoay | Cả video không cần xoay mặt sau lần nào. Chữ cái nhỏ trên màn hình là ký hiệu của mỗi nước, bạn chưa cần nhớ. Khi phải xoay cả khối, video sẽ nói rõ mặt màu nào ra trước. | Bảng 5 mặt: lời gọi, chữ cái; ô mặt sau gạch mờ. Hoạt ảnh xoay cả khối, mặt xanh lá ra trước. | Không dùng mặt sau | Hồ sơ B0.2 ("20 nước, không dùng mặt sau") |
| B13 | Làm quen: viên, cách cầm, nước xoay | Thử ngay bốn nước: phải lên, trên sang trái, phải xuống, trên sang phải. Đây là vòng nhỏ, công thức để đưa góc trắng về chỗ. | Khối 3D làm 4 nước chậm; dải công thức sáng từng chữ R U R' U'. | Vòng nhỏ | Chậm, dừng 1 giây sau mỗi nước |
| B14 | Làm quen: viên, cách cầm, nước xoay | Tính cả lần vừa làm, làm vòng nhỏ cho đủ sáu lần. Khối rối lên một chút, rồi về y như lúc đầu. Giống đi một vòng quanh khu phố, đi đủ vòng là về tới nhà. | Khối nguyên màu làm 6 lượt, bộ đếm 1 tới 6, lượt 6 khối sáng lên; bản đồ khu phố nhỏ, chấm đi một vòng về nhà. | 6 lần · về như cũ | [F11] · mở vòng L4 · so sánh đời thường |
| B15 | Làm quen: viên, cách cầm, nước xoay | Mẹo tay cho vòng nhỏ, giờ chỉ cần xem. Lật cổ tay phải là phải lên. Ngón trỏ phải gạt là trên sang trái. Lật cổ tay về là phải xuống. Ngón trỏ trái gạt là trên sang phải. | Bốn ô minh họa, mỗi câu một ô: khối 3D và mũi tên cổ tay, ngón tay vẽ nét đơn giản (không quay tay thật). | — | Mẹo tay theo file hướng dẫn · chỉ xem, không làm (khối phải giữ nguyên màu sau sáu lần ở B14) |
| B16 | Xáo khối giống hệt video | Khối đã rối, hoặc xếp màu khác hình, thì nhảy tới chương bước một. Khối nguyên màu, xếp màu giống hình, thì xáo cùng video: vàng trên, đỏ trước, xanh lá bên phải. Năm nước đầu: phải hai lần, trên sang trái, trước ngược, phải hai lần, trước hai lần. | Mốc chương "Bước 1" nháy ở thanh tiến độ khi nói câu đầu. Rồi khối nguyên màu; mỗi nước hiện mũi tên và chữ cái lớn giữa màn hình; thanh đếm 1–20. | Nước 1–5 | Rất chậm: dựng chèn lặng ~1,5 giây sau mỗi nước · X1: R2 U F' R2 F2 |
| B17 | Xáo khối giống hệt video | Năm nước tiếp theo: trái hai lần, dưới sang phải, phải hai lần, trái xuống, trên sang trái. | Như B16. | Nước 6–10 | X1: L2 D R2 L U |
| B18 | Xáo khối giống hệt video | Thêm năm nước: trái lên, phải hai lần, trên sang phải, trái xuống, trước hai lần. | Như B16. | Nước 11–15 | X1: L' R2 U' L F2 |
| B19 | Xáo khối giống hệt video | Năm nước cuối cùng: phải xuống, trước ngược, trên sang trái, dưới sang trái, phải hai lần. | Như B16. | Nước 16–20 | X1: R' F' U D' R2 |
| B20 | Xáo khối giống hệt video | Xong. Hàng trên cùng của mặt trước, từ trái sang, là xanh lá, trắng, xanh dương. Khối không giống hình? Đừng lo, cứ giữ khối đó và theo các trường hợp, như người có khối rối sẵn. | Hình kiểm tra: 3 mặt trên, trước, phải của khối X1 sau xáo, khung chữ "Khối của bạn trông thế này". | Giống hình này chưa? | Lưới máy in (`kiem_loi_giai.js`): mặt trước xanh lá trắng xanh dương / đỏ đỏ vàng / trắng xanh lá vàng |
| B21 | Bước 1: Bông hoa, dấu cộng trắng | Cuối mỗi bước có một hình kiểm tra: so các viên được tô sáng với tâm của khối bạn, đúng chỗ và đúng hướng. Lệch thì so lại từ hình bước một, làm lại từ bước đầu tiên bị lệch. Bước nào khối đã khớp sẵn, cùng mọi bước trước nó, thì bỏ qua. | Thanh 7 bước, mỗi ô có một hình kiểm tra thu nhỏ; mũi tên so lần lượt từ ô 1, dừng ở ô đầu tiên bị lệch (viền đỏ). | Lạc đường: so lại từ bước 1 | Mở đầu chương Bước 1 để người nhảy chương ở B16 vẫn nghe · theo lời khuyên "lạc đường" của file hướng dẫn · hồ sơ B6 khoảng trống 2 · hình kiểm tra của bước 4–6 chỉ xét tầng trên, nên dò lỗi phải so từ bước 1 |
| B22 | Bước 1: Bông hoa, dấu cộng trắng | Bước một: dấu cộng trắng ở mặt dưới. Cách dễ nhất là làm một bông hoa trước: nhụy vàng ở giữa, bốn cánh trắng quanh nó. | Hình đích: mặt trên tâm vàng và 4 cạnh trắng ngửa lên, phần còn lại tô xám; thanh 7 bước sáng ô 1. | Bước 1: bông hoa | |
| B23 | Bước 1: Bông hoa, dấu cộng trắng | Cánh hoa là bốn viên cạnh có màu trắng, đưa lên mặt trên với màu trắng ngửa lên. Viên cạnh trắng nằm đâu cũng thuộc một trong bốn kiểu. Khối trong video gặp đủ cả bốn. | 4 ô nhỏ: 4 kiểu chỗ nằm, tô xám phần khác. | 4 kiểu chỗ nằm | [F10] |
| B24 | Bước 1: Bông hoa, dấu cộng trắng | Luật cần nhớ: trước mỗi lần vặn một mặt bên, nhìn ô cạnh trên đỉnh của chính mặt đó. Có cánh rồi thì xoay tầng trên cho ô ấy trống đã. | Mặt sắp vặn viền sáng, mũi tên chỉ ô cạnh trên đỉnh của nó; có cánh thì đèn đỏ, xoay tầng trên, đèn xanh. | Ô trên mặt sắp vặn: trống |  |
| B25 | Bước 1: Bông hoa, dấu cộng trắng | Kiểu một: cạnh trắng đang ở tầng giữa. Chỉ cần vặn một mặt kề bên nó một nấc, theo chiều đưa màu trắng lên đỉnh. Trong video: xoay cả khối, mặt xanh lá ra trước. | Khối X1 xoay cả khối, mặt xanh lá ra trước; viên cạnh trắng–xanh dương viền sáng. | Kiểu 1: tầng giữa | X1: y |
| B26 | Bước 1: Bông hoa, dấu cộng trắng | Cạnh trắng xanh dương ở bên phải, màu trắng nhìn về phía bạn. Chưa có cánh nào, cứ phải lên. [ngừng] Cánh thứ nhất. | Mũi tên phải lên; cánh trắng lên mặt trên. | — | X1: R |
| B27 | Bước 1: Bông hoa, dấu cộng trắng | Kiểu hai: cạnh trắng ở tầng trên mà màu trắng nhìn ra ngoài. Đưa nó xuống tầng giữa, rồi đưa lên như kiểu một. Xoay cả khối, mặt đỏ ra trước. Trước xuôi. Ô trên đỉnh mặt phải còn trống, phải lên. | Mặt đỏ ra trước; cạnh trắng–đỏ ở trên–trước, trắng nhìn ra; trước xuôi đưa nó xuống bên phải; ô trên đỉnh mặt phải viền xanh (trống); phải lên đưa lên. | Kiểu 2: trên, trắng nhìn ra | X1: y' F R · máy kiểm: sau F, ô trên đỉnh mặt phải trống |
| B28 | Bước 1: Bông hoa, dấu cộng trắng | Kiểu ba: cạnh trắng ở tầng dưới, màu trắng úp xuống. Xoay tầng trên cho ô phía trên nó trống, rồi xoay mặt đó hai lần. Trong video: mặt xanh dương ra trước, ô trên đã trống, trước hai lần. | Mặt xanh dương ra trước; cạnh trắng–xanh lá ở dưới–trước, trắng úp xuống; trước hai lần đưa nó lên. | Kiểu 3: dưới, trắng úp | X1: y' F2 |
| B29 | Bước 1: Bông hoa, dấu cộng trắng | Kiểu bốn: cạnh trắng ở tầng dưới, màu trắng nhìn ra ngoài. Vặn mặt chứa nó một nấc, nó lên tầng giữa, rồi làm như kiểu một. Trong video: mặt cam ra trước. Ô trên đỉnh mặt trước đang có cánh, nên trên hai lần cho nó trống. | Mặt cam ra trước; cạnh trắng–cam ở dưới–trước, trắng nhìn ra; cánh ở trên–trước viền đỏ, trên hai lần dời nó đi. | Kiểu 4: dưới, trắng nhìn ra | X1: y' U2 · trên hai lần là bước file hướng dẫn chưa nói (hồ sơ B10) |
| B30 | Bước 1: Bông hoa, dấu cộng trắng | Trước xuôi: cạnh trắng lên tầng giữa, bên trái. Sắp vặn mặt trái, mà ô trên đỉnh mặt trái có cánh. Trên sang trái để dọn chỗ. Rồi trái lên. [ngừng] Đủ bốn cánh, bông hoa nở rồi. | Ba nước có mũi tên; bông hoa hoàn chỉnh xoay một vòng khoe. | Bông hoa xong | X1: F U L' · máy kiểm: sau F, ô trên đỉnh mặt trái có cánh |
| B31 | Bước 1: Bông hoa, dấu cộng trắng | Giờ hạ từng cánh xuống đáy. Nhìn màu bên hông của một cánh, xoay tầng trên cho cánh ấy đứng ngay trên tâm cùng màu, rồi xoay mặt đó hai lần. | Sơ đồ: cánh xanh dương đứng trên tâm xanh dương thành cột 2 ô, rồi lật xuống đáy. | Đứng trên tâm cùng màu | |
| B32 | Bước 1: Bông hoa, dấu cộng trắng | Cánh xanh dương đã đứng đúng chỗ: mặt xanh dương ra trước, trước hai lần. Cánh cam: trên sang phải cho khớp, mặt cam ra trước, trước hai lần. | Khối X1 làm đúng các nước; mỗi lần khớp hiện cột 2 ô cùng màu. | — | X1: y F2 · U' y' F2 |
| B33 | Bước 1: Bông hoa, dấu cộng trắng | Cánh xanh lá đã khớp sẵn: mặt xanh lá ra trước, trước hai lần. Cánh đỏ: trên sang phải, mặt đỏ ra trước, trước hai lần. | Như B32. | — | X1: y' F2 · U' y' F2 |
| B34 | Bước 1: Bông hoa, dấu cộng trắng | Hình kiểm tra: nghiêng khối nhìn mặt đáy. Phải có dấu cộng trắng, và màu bên hông mỗi cạnh trắng trùng tâm phía trên nó. Lệch một cạnh là quay lại đầu bước một. Xem xong thì cầm lại, vàng trên. | Góc máy nhìn từ dưới lên: dấu cộng trắng, 4 cột 2 ô ở mặt bên; viên chưa liên quan tô xám. | Kiểm tra bước 1 | Hình kiểm tra dùng được cho mọi khối (tô xám) |
| B35 | Bước 2: Góc trắng, xong tầng 1 | Bước hai: bốn góc trắng, xong cả tầng một. Chỉ cần đúng một công thức, chính là vòng nhỏ. Tìm một góc có màu trắng ở tầng trên, xem ngoài màu trắng nó còn mang hai màu gì. | Thanh 7 bước sáng ô 2; khối X1 cầm đỏ trước, góc trắng–đỏ–xanh lá ở trên–trước–phải viền sáng. | Bước 2: góc trắng | |
| B36 | Bước 2: Góc trắng, xong tầng 1 | Xoay tầng trên cho góc ấy đứng ngay trên chỗ của nó, giữa hai tâm mang hai màu ấy. Xoay cả khối để nó ở trên, trước, bên phải. Rồi làm vòng nhỏ đến khi nó chui xuống, màu trắng úp đáy. | Sơ đồ: góc trên chỗ của nó, mũi tên chui xuống. | Trên, trước, phải → vòng nhỏ | |
| B37 | Bước 2: Góc trắng, xong tầng 1 | Đếm trước cũng được. Màu trắng nhìn sang phải: một lần. Nhìn lên trên: ba lần. Nhìn về phía bạn: năm lần. | 3 ô nhỏ: trắng nhìn phải (1), nhìn lên (3), nhìn ra trước (5). | 1 · 3 · 5 lần | [F10] · ca 5 lần chỉ dạy bằng hình (khối X1 không gặp) |
| B38 | Bước 2: Góc trắng, xong tầng 1 | Khối trong video có góc trắng đỏ xanh dương đã tự nằm đúng, bỏ qua. Góc trắng đỏ xanh lá đang ở ngay trên chỗ của nó, màu trắng nhìn sang phải. Một vòng nhỏ. | Góc trắng–đỏ–xanh dương ở dưới–trước–trái có dấu tích; góc trắng–đỏ–xanh lá viền sáng. | Trắng nhìn phải: 1 lần | Máy kiểm: sau dấu cộng có đúng 1 góc trắng đã nằm đúng |
| B39 | Bước 2: Góc trắng, xong tầng 1 | Phải lên, trên sang trái, phải xuống, trên sang phải. [ngừng] Thêm một góc. | Vòng nhỏ chậm, mũi tên từng nước. | — | X1: R U R' U' |
| B40 | Bước 2: Góc trắng, xong tầng 1 | Góc trắng cam xanh dương: xoay cả khối nửa vòng, mặt cam ra trước. Màu trắng ngửa lên trời, vậy là ba vòng nhỏ. | Xoay cả khối nửa vòng; góc trắng–cam–xanh dương ở trên–trước–phải, trắng ngửa lên. | Trắng nhìn lên: 3 lần | X1: y2 |
| B41 | Bước 2: Góc trắng, xong tầng 1 | Phải lên, trên sang trái, phải xuống, trên sang phải. Lần hai: phải lên, trên sang trái, phải xuống, trên sang phải. Lần ba: phải lên, trên sang trái, phải xuống, trên sang phải. | Bộ đếm 1, 2, 3 cạnh khối. | Lần 1 · 2 · 3 | X1: (R U R' U')×3 |
| B42 | Bước 2: Góc trắng, xong tầng 1 | Thấy không? Góc sai đang nằm ở chỗ này bị đẩy lên tầng trên, còn góc đúng chui vào. Góc bị đẩy lên là trắng cam xanh lá. | Tua chậm lại khoảnh khắc góc sai bật lên, viền đỏ; góc đúng chui vào, viền xanh. | Góc sai tự bật ra | |
| B43 | Bước 2: Góc trắng, xong tầng 1 | Trên sang trái cho nó đứng trên chỗ của nó. Xoay cả khối, mặt xanh lá ra trước. Trắng nhìn sang phải: phải lên, trên sang trái, phải xuống, trên sang phải. | Khối X1 làm đúng các nước. | Trắng nhìn phải: 1 lần | X1: U y' R U R' U' |
| B44 | Bước 2: Góc trắng, xong tầng 1 | Góc trắng kẹt ở tầng dưới mà sai? Đưa nó về dưới, trước, bên phải. Sai chiều thì cứ làm vòng nhỏ tiếp. Sai chỗ thì một vòng nhỏ đẩy nó lên, rồi làm như thường. | 2 ô nhỏ minh họa: góc kẹt sai chiều, góc kẹt sai chỗ (hình FIGS của file hướng dẫn). | Góc kẹt: vòng nhỏ đẩy lên | [F10] |
| B45 | Bước 2: Góc trắng, xong tầng 1 | Hình kiểm tra: mặt đáy trắng hết, hàng dưới mỗi mặt bên trùng màu tâm, như chữ T lộn ngược. [ngừng] Lưu video này lại, lần sau quên công thức thì mở đúng bước đang cần. | Hình kiểm tra tầng 1, chữ T lộn ngược viền sáng trên mỗi mặt bên; biểu tượng lưu video nhỏ. | Xong tầng 1 | Lời nhắc giữa video, đúng một lần (brief mục 7) |
| B46 | Bước 2: Góc trắng, xong tầng 1 | Nhớ kỹ vòng nhỏ. Lên tầng ba, nó sẽ quay lại, kẹp giữa hai lát bánh mì. | Dải chữ R U R' U' trượt vào giữa hai lát bánh mì vẽ phẳng. | — | Mở vòng L3 |
| B47 | Bước 3: Tầng giữa | Bước ba: bốn cạnh ở tầng giữa. Chọn một viên cạnh trên đỉnh mà không dính màu vàng. Vặn tầng trên tới khi màu bên hông của nó đứng ngay trên tâm cùng màu, thành cột hai ô. Xoay cả khối cho cột ấy ra trước. | Thanh 7 bước sáng ô 3; sơ đồ cột 2 ô cùng màu; xoay cả khối cho cột ra trước. | Bước 3: tầng giữa |  |
| B48 | Bước 3: Tầng giữa | Rồi nhìn màu trên đỉnh viên ấy. Trùng tâm bên phải thì làm công thức sang phải. Trùng tâm bên trái thì làm sang trái. | Hai ô: đỉnh trùng tâm phải, mũi tên sang phải; đỉnh trùng tâm trái, mũi tên sang trái. | Đỉnh chỉ hướng | |
| B49 | Bước 3: Tầng giữa | Sang phải gồm hai nửa. Nửa đầu: trên sang trái, phải lên, trên sang phải, phải xuống. Nửa sau: trên sang phải, trước ngược, trên sang trái, trước xuôi. | Dải công thức tách hai nửa, hai màu khác nhau. | Sang phải: hai nửa | Mẹo hai nửa theo file hướng dẫn |
| B50 | Bước 3: Tầng giữa | Sang trái là bản soi gương: trên sang phải, trái lên, trên sang trái, trái xuống. Rồi trên sang trái, trước xuôi, trên sang phải, trước ngược. | Dải công thức lật gương thành bản sang trái. | Sang trái: soi gương | |
| B51 | Bước 3: Tầng giữa | Khối trong video có cạnh đỏ xanh dương đã nằm sẵn đúng chỗ. Mặt xanh lá đang ở trước, cột xanh lá đã thành, đỉnh màu cam, trùng tâm bên phải. Sang phải. | Cạnh đỏ–xanh dương có dấu tích; cột xanh lá viền sáng, đỉnh cam với mũi tên chỉ tâm cam bên phải. | Đỉnh cam: sang phải | Máy kiểm: sau bước 2, cạnh đỏ–xanh dương đã đúng |
| B52 | Bước 3: Tầng giữa | Trên sang trái, phải lên, trên sang phải, phải xuống. Trên sang phải, trước ngược, trên sang trái, trước xuôi. | Khối X1 làm 8 nước chậm. | — | X1: U R U' R' U' F' U F |
| B53 | Bước 3: Tầng giữa | Cạnh kế tiếp: trên sang trái cho khớp. Cột xanh lá, đỉnh màu đỏ, trùng tâm bên trái. Sang trái. | Trên sang trái; cột xanh lá, đỉnh đỏ, mũi tên chỉ tâm đỏ bên trái. | Đỉnh đỏ: sang trái | X1: U (chuẩn bị) |
| B54 | Bước 3: Tầng giữa | Trên sang phải, trái lên, trên sang trái, trái xuống. Trên sang trái, trước xuôi, trên sang phải, trước ngược. | Khối X1 làm 8 nước chậm. | — | X1: U' L' U L U F U' F' |
| B55 | Bước 3: Tầng giữa | Giờ tầng trên chỉ còn cạnh dính màu vàng, mà tầng giữa chưa xong. Vậy là có cạnh đang kẹt: sai chỗ, hoặc đúng chỗ mà lật ngược. Xoay cả khối cho cạnh kẹt về giữa, trước, bên phải. Ở đây là mặt cam ra trước, cạnh cam xanh dương bị lật. | Xoay cả khối, mặt cam ra trước; cạnh cam–xanh dương ở giữa–trước–phải viền đỏ, hai màu ngược chỗ. | Cạnh kẹt: bị lật | X1: y |
| B56 | Bước 3: Tầng giữa | Làm sang phải một lần để đẩy nó lên. Trên sang trái, phải lên, trên sang phải, phải xuống. Trên sang phải, trước ngược, trên sang trái, trước xuôi. | Khối X1 làm 8 nước; cạnh kẹt bật lên tầng trên. | Sang phải để đẩy lên | X1: U R U' R' U' F' U F |
| B57 | Bước 3: Tầng giữa | Nó lên rồi. Trên hai lần cho khớp: cột cam, đỉnh xanh dương, trùng tâm bên phải. Sang phải lần nữa. | Trên hai lần; cột cam, đỉnh xanh dương. | Đỉnh xanh dương: sang phải | X1: U2 (chuẩn bị) |
| B58 | Bước 3: Tầng giữa | Trên sang trái, phải lên, trên sang phải, phải xuống. Trên sang phải, trước ngược, trên sang trái, trước xuôi. | Khối X1 làm 8 nước chậm. | — | X1: U R U' R' U' F' U F |
| B59 | Bước 3: Tầng giữa | Hình kiểm tra: hai hàng dưới của mỗi mặt bên trùng màu tâm. Hàng trên cùng chưa cần đúng. | Hình kiểm tra 2 tầng, hàng trên cùng tô xám. | Xong 2 tầng |  |
| B60 | Bước 3: Tầng giữa | Năm 2010, bốn nhà nghiên cứu nhờ máy tính của Google chạy giúp. Họ chứng minh: xáo kiểu gì thì khối cũng giải lại được trong hai mươi nước trở xuống. | Bộ đếm lớn chạy lên 20 dừng lại; nền phòng máy chủ cách điệu (vẽ AI, không người, không logo). | 20 nước · 2010 | [F5] · "xáo kiểu gì" = mọi trạng thái tạo ra bằng nước xoay (khối lắp sai ở B95 không thuộc) · nửa vòng tính một nước, cùng cách đếm 148 của X1 · không hiện logo Google |
| B61 | Bước 3: Tầng giữa | Nửa vòng cũng tính là một nước. Giải khối mẫu theo cách này mất gần một trăm năm mươi nước. Đổi lại, cả tầng ba chỉ cần bốn công thức, và nhân của công thức đầu tiên bạn đã thuộc rồi. | Bộ đếm thứ hai của khối X1 chạy tới 148; bên cạnh hiện 4 thẻ công thức tầng 3. | 20 với gần 150 | [F9] · nối vòng L3 |
| B62 | Bước 4: Dấu cộng vàng | Bước bốn: dấu cộng vàng trên đỉnh. Có sẵn rồi thì bỏ qua. Từ giờ chỉ nhìn mặt trên, và chỉ nhìn bốn viên cạnh, các góc để sau. | Thanh 7 bước sáng ô 4; chuyển sang sơ đồ mặt trên 2D cạnh khối 3D. | Bước 4: dấu cộng vàng | |
| B63 | Bước 4: Dấu cộng vàng | Công thức là bánh mì kẹp. Lát bánh đầu: trước xuôi. Nhân là vòng nhỏ. Lát bánh cuối: trước ngược. | Hai lát bánh mì vẽ phẳng kẹp dải R U R' U', chữ F và F phẩy ở hai lát. | Bánh mì kẹp | Đóng vòng L3 · so sánh đời thường |
| B64 | Bước 4: Dấu cộng vàng | Mặt trên có thể là một chấm, chữ L, đường thẳng, hoặc dấu cộng. Chấm thì làm một lần. Chữ L thì xoay cho nó nằm phía sau bên trái. Đường thẳng thì cho nằm ngang, nằm dọc mà làm là quay về chấm. | 4 sơ đồ mặt trên 2D: chấm, chữ L ở sau–trái, đường ngang, dấu cộng. | Chấm · chữ L · đường ngang | [F10] |
| B65 | Bước 4: Dấu cộng vàng | Khối trong video là một chấm, mặt cam ở trước. Trước xuôi, phải lên, trên sang trái, phải xuống, trên sang phải, trước ngược. | Sơ đồ mặt trên hiện chấm; khối X1 làm 6 nước. | Chấm | X1: F R U R' U' F' |
| B66 | Bước 4: Dấu cộng vàng | Ra chữ L. Trên hai lần cho nó nằm phía sau bên trái. Lại bánh mì kẹp: trước xuôi, phải lên, trên sang trái, phải xuống, trên sang phải, trước ngược. | Sơ đồ chữ L xoay về sau–trái; khối X1 làm 6 nước. | Chữ L | X1: U2 F R U R' U' F' |
| B67 | Bước 4: Dấu cộng vàng | Ra đường thẳng nằm ngang. Lần cuối: trước xuôi, phải lên, trên sang trái, phải xuống, trên sang phải, trước ngược. [ngừng] Dấu cộng vàng. | Đường ngang; khối X1 làm 6 nước; dấu cộng vàng hiện, sáng lên. | Đường ngang | X1: F R U R' U' F' |
| B68 | Bước 4: Dấu cộng vàng | Hình kiểm tra: dấu cộng vàng trên đỉnh, góc màu gì cũng được. Bước sau khớp nốt màu bên hông. | Hình kiểm tra: dấu cộng vàng, các góc tô xám. | Kiểm tra bước 4 | |
| B69 | Bước 5: Khớp cạnh vàng | Bước năm: dấu cộng có rồi, nhưng màu bên hông các cạnh vàng chưa chắc trùng tâm. Xoay tầng trên đến khi có ít nhất hai cạnh trùng màu. Cả bốn đã khớp thì sang thẳng bước sáu. | Thanh 7 bước sáng ô 5; sơ đồ mặt trên có chấm màu tâm ở 4 phía để so. | Bước 5: khớp cạnh | |
| B70 | Bước 5: Khớp cạnh vàng | Công thức khớp cạnh: phải lên, trên sang trái, phải xuống, trên sang trái. Nửa sau: phải lên, trên hai lần, phải xuống, trên sang trái. | Dải công thức tám chữ; khối nguyên màu minh họa. | Khớp cạnh | |
| B71 | Bước 5: Khớp cạnh vàng | Hai cạnh đúng đứng cạnh nhau: quay cả khối cho chúng ở phía sau và bên phải, một lần công thức là đủ. Đối diện nhau: làm một lần với mặt nào ra trước cũng được, rồi tìm lại. | Hai sơ đồ: kề nhau ở sau–phải; đối diện. | Kề: sau và phải | [F10] |
| B72 | Bước 5: Khớp cạnh vàng | Khối trong video: trên sang trái, hai cạnh trùng màu nằm đối diện, bên trái và bên phải. Làm khớp cạnh một lần. | Sơ đồ: cạnh trái và phải có dấu tích. | Đối diện | X1: U (chuẩn bị) |
| B73 | Bước 5: Khớp cạnh vàng | Phải lên, trên sang trái, phải xuống, trên sang trái. Nửa sau: phải lên, trên hai lần, phải xuống, trên sang trái. | Khối X1 làm 8 nước chậm. | — | X1: R U R' U R U2 R' U |
| B74 | Bước 5: Khớp cạnh vàng | Trên sang trái lần nữa. Giờ hai cạnh đúng đứng cạnh nhau. Mặt xanh dương ra trước, để chúng ở sau và bên phải. | Sơ đồ: cạnh sau và trái có dấu tích; xoay cả khối thành sau và phải. | Kề nhau: sau và phải | X1: U y |
| B75 | Bước 5: Khớp cạnh vàng | Phải lên, trên sang trái, phải xuống, trên sang trái. Nửa sau: phải lên, trên hai lần, phải xuống, trên sang trái. [ngừng] Cả bốn cạnh đã khớp. | Khối X1 làm 8 nước; 4 dấu tích. | 4 cạnh khớp | X1: R U R' U R U2 R' U |
| B76 | Bước 5: Khớp cạnh vàng | Hình kiểm tra: bốn cạnh vàng trùng màu bốn tâm bên. Các góc vàng có lộn xộn hơn cũng kệ, hai bước cuối lo phần đó. | Hình kiểm tra bước 5: 4 cạnh vàng có dấu tích, các góc tô xám nhấp nháy nhẹ. | Kiểm tra bước 5 | Hình kiểm tra + câu bắc cầu |
| B77 | Bước 6: Góc vàng về đúng chỗ | Bước sáu: đặt bốn góc vàng vào đúng nhà của chúng, màu vàng quay hướng nào chưa quan trọng. Đúng nhà nghĩa là ba màu của góc trùng ba tâm quanh nó. Đúng cả bốn thì bỏ qua. | Thanh 7 bước sáng ô 6; một góc với ba mũi tên nối ba tâm. | Bước 6: góc về chỗ | |
| B78 | Bước 6: Góc vàng về đúng chỗ | Công thức đổi góc: trên sang trái, phải lên, trên sang phải, trái lên. Trên sang trái, phải xuống, trên sang phải, trái xuống. | Dải công thức tám chữ. | Đổi góc | |
| B79 | Bước 6: Góc vàng về đúng chỗ | Tìm một góc đã đúng chỗ, xoay cả khối cho nó ở trên, trước, bên phải, rồi làm đổi góc. Góc đó đứng yên, ba góc kia đổi chỗ theo vòng tròn. Chưa đủ thì giữ nguyên cách cầm, làm thêm lần nữa. | Sơ đồ mặt trên: góc trước–phải đứng yên, 3 góc kia có mũi tên vòng tròn. | 1 góc đứng · 3 góc xoay vòng | [F10] |
| B80 | Bước 6: Góc vàng về đúng chỗ | Khối trong video không có góc nào đúng chỗ. Gặp vậy thì cứ làm đổi góc một lần, vàng vẫn ở trên, mặt nào ra trước cũng được. Trên sang trái, phải lên, trên sang phải, trái lên. Trên sang trái, phải xuống, trên sang phải, trái xuống. | Bốn góc viền đỏ; khối X1 làm 8 nước. | Không góc nào đúng | X1: U R U' L' U R' U' L |
| B81 | Bước 6: Góc vàng về đúng chỗ | Giờ góc vàng cam xanh dương đã đúng chỗ, dù màu vàng chưa ngửa lên. Xoay cả khối, mặt cam ra trước, để nó ở trên, trước, bên phải. | Góc vàng–cam–xanh dương viền xanh; xoay cả khối. | Góc đúng: trên, trước, phải | X1: y' |
| B82 | Bước 6: Góc vàng về đúng chỗ | Đổi góc lần nữa: trên sang trái, phải lên, trên sang phải, trái lên. Trên sang trái, phải xuống, trên sang phải, trái xuống. [ngừng] Hình kiểm tra: mỗi góc vàng mang đúng ba màu của ba tâm quanh nó, màu vàng quay đâu cũng được. | Khối X1 làm 8 nước; hình kiểm tra bước 6: 4 góc viền xanh, mỗi góc có ba mũi tên nhỏ nối ba tâm; các cạnh tô xám. | Kiểm tra bước 6 | X1: U R U' L' U R' U' L |
| B83 | Bước 7: Xoay góc vàng | Bước bảy, bước cuối: xoay từng góc vàng cho màu vàng ngửa lên. Bước này có hai luật, quên một luật là hỏng hai tầng dưới. | Thanh 7 bước sáng ô 7; nhạc hạ thấp. | Bước 7: bước cuối | Chậm, nghiêm hơn |
| B84 | Bước 7: Xoay góc vàng | Luật một: đặt một góc chưa xong ở trên, trước, bên phải, rồi từ đó không xoay cả khối nữa. Luật hai: mỗi lượt làm trọn bốn nước vòng dưới: phải xuống, dưới sang trái, phải lên, dưới sang phải. | Hai thẻ luật lớn; dải R' D' R D. | Không xoay cả khối · trọn 4 nước | Theo "3 lỗi hay gặp" của file hướng dẫn |
| B85 | Bước 7: Xoay góc vàng | Lặp vòng dưới đến khi màu vàng của góc đó ngửa lên: nhìn sang phải thì hai lượt, nhìn về phía bạn thì bốn lượt. Xong một góc, chỉ xoay tầng trên để đưa góc chưa xong kế tiếp vào chỗ ấy. Hết góc thì vặn tầng trên cho các mặt liền màu. | 2 ô: vàng nhìn phải (2 lượt), vàng nhìn ra trước (4 lượt); rồi sơ đồ vòng lặp: xong góc → xoay tầng trên → góc kế tiếp. | 2 lượt · 4 lượt | [F10] |
| B86 | Bước 7: Xoay góc vàng | Khối trong video, mặt cam ở trước. Hai góc đã ngửa vàng sẵn, còn hai góc chưa xong. Góc trên, trước, bên phải có màu vàng nhìn về phía bạn: bốn lượt. | Hai góc đã ngửa vàng có dấu tích; góc vàng–cam–xanh dương viền sáng, mũi tên chỉ ô vàng nhìn ra. | Vàng nhìn ra: 4 lượt | Máy kiểm: trước bước 7 có đúng 2 góc đã ngửa vàng |
| B87 | Bước 7: Xoay góc vàng | Phải xuống, dưới sang trái, phải lên, dưới sang phải. Lượt hai: phải xuống, dưới sang trái, phải lên, dưới sang phải. | Khối X1 làm 8 nước, bộ đếm lượt 1, 2. | Lượt 1 · 2 | X1: (R' D' R D)×2 |
| B88 | Bước 7: Xoay góc vàng | Lượt ba: phải xuống, dưới sang trái, phải lên, dưới sang phải. Lượt bốn: phải xuống, dưới sang trái, phải lên, dưới sang phải. | Bộ đếm lượt 3, 4; màu vàng của góc ngửa lên. | Lượt 3 · 4 | X1: (R' D' R D)×2 |
| B89 | Bước 7: Xoay góc vàng | [ngừng] Nhìn hai tầng dưới đi. Rối tung cả lên. Bạn sẽ muốn sửa ngay. [ngừng] Đừng. Góc này đã ngửa vàng, cứ để tầng dưới rối như thế. | KHOẢNH KHẮC MẠNH NHẤT: máy quay lượn quanh khối, hai tầng dưới lộn xộn thật; khung chữ đỏ lớn "Đừng sửa!" hiện đúng chữ "Đừng"; nhạc gần như tắt. | Đừng sửa! | Đóng vòng L1 · chậm, nhỏ giọng, để lặng ~1 giây trước câu cuối · [F10] file hướng dẫn: "Đừng hoảng! … Cứ tiếp tục, cuối cùng mọi thứ sẽ về chỗ" |
| B90 | Bước 7: Xoay góc vàng | Nhớ vòng nhỏ sáu lần là về nhà chứ? Khối mẫu đi tròn sáu lượt vòng dưới: bốn lượt ở góc này, hai lượt ở góc kế tiếp. Khối khác có thể cần số lượt khác, cứ làm tiếp, hai tầng dưới sẽ về chỗ. | Bản đồ khu phố ở B14 quay lại: chấm đã đi 4 nấc, còn 2 nấc về nhà. Phép cộng lớn 4 + 2 = 6, nhãn nhỏ "khối mẫu". | Khối mẫu: 4 + 2 = 6 | Đóng vòng L4 · [F11] vòng nhỏ 6 lần · Lời giải X1: 4 + 2 lượt rồi hai tầng dưới khớp lại · [F10] "cứ tiếp tục, cuối cùng mọi thứ sẽ về chỗ" · không khẳng định quy luật chung về số lượt |
| B91 | Bước 7: Xoay góc vàng | Với khối mẫu: chỉ xoay tầng trên, trên sang phải, đưa góc chưa xong còn lại tới trên, trước, bên phải. Màu vàng nhìn sang phải: hai lượt. | Trên sang phải; góc vàng–cam–xanh lá viền sáng, vàng nhìn sang phải. | Vàng nhìn phải: 2 lượt | X1: U' |
| B92 | Bước 7: Xoay góc vàng | Phải xuống, dưới sang trái, phải lên, dưới sang phải. Lượt hai: phải xuống, dưới sang trái, phải lên, dưới sang phải. | Khối X1 làm 8 nước; ở nước cuối, hai tầng dưới khớp lại trước mắt. | Lượt 5 · 6 | X1: (R' D' R D)×2 |
| B93 | Bước 7: Xoay góc vàng | Hai tầng dưới đã lành, cả bốn góc ngửa vàng. Giờ vặn tầng trên cho các mặt liền màu, khối mẫu là trên sang trái. [ngừng] Sáu mặt liền màu. Khối Rubik của bạn đã xong. | Nước cuối; khối nguyên màu xoay một vòng khoe 6 mặt, pháo hoa giấy nhẹ, thanh 7 bước sáng đủ. | Xong! | X1: U · lặng 1,5 giây trước "Sáu mặt liền màu" |
| B94 | Bước 7: Xoay góc vàng | Năm 1974, ông Rubik làm ra khối này. Theo lời ông kể, ông mất khoảng một tháng mới giải lại được. Bạn thì vừa tự tay giải xong khối của mình, từng nước một. | Bàn làm việc năm 1974 ở B01 quay lại, bên cạnh khối của bạn đã xong. Nhân vật chibi học sinh giơ khối nguyên màu (khối dựng bằng mã) nếu dùng. | — | [F1][F2] · ấm, tự hào vừa phải |
| B95 | Khối không giải được và 6 công thức | Còn lời hứa ở đầu video. Có người đi hết bảy bước mà khối vẫn còn đúng một cạnh lật ngược, hoặc một góc vặn lệch. Hay ở bước bốn, hai tầng dưới đã xong mà có một hoặc ba cạnh vàng ngửa lên. Những khối như vậy không thể giải chỉ bằng nước xoay. | Khối gần xong với một cạnh lật viền đỏ; sơ đồ mặt trên có 1 hoặc 3 cạnh vàng. | 1 cạnh lật · 1 góc vặn | Đóng vòng L2 · [F8] |
| B96 | Khối không giải được và 6 công thức | Tháo ra rồi lắp bừa, chỉ một phần mười hai số cách lắp là giải được. Nếu mọi viên khác đã đúng chỗ, đúng chiều, chỉ trừ một cạnh lật hay một góc vặn, thì đó là viên lỗi. Tháo viên ấy ra, lắp lại cho đúng chiều. | 12 khối nhỏ xếp hàng, chỉ 1 khối sáng xanh; khối gần xong, mọi viên có dấu tích trừ một cạnh lật viền đỏ; hoạt ảnh cạy viên cạnh ấy ra, lật lại, lắp vào. | Lắp bừa: 1/12 giải được | [F8] · chỉ dạy tháo lắp khi đã xác định đúng một viên lỗi; ca bước 4 (một hoặc ba cạnh vàng) chỉ để nhận diện ở B95 |
| B97 | Khối không giải được và 6 công thức | Đây là cả sáu công thức trên một màn hình, chụp lại để dành. Vòng nhỏ. Sang phải và sang trái, hai bản soi gương tính là một. Bánh mì kẹp. Khớp cạnh. Đổi góc. Vòng dưới. | Bảng tóm tắt 7 bước và 6 công thức (sang phải, sang trái chung một ô): tên, chữ cái, lời gọi. Giữ đứng yên ít nhất 8 giây. | 6 công thức | [F9] · bảng để chụp màn hình (brief mục 7) |
| B98 | Khối không giải được và 6 công thức | Giải xong lần đầu rồi thì xáo lại theo hai mươi nước ở đầu video, làm thêm một lần. Lần này, thử tự nhận ra trường hợp trước khi video kịp nói. | Chuỗi 20 nước hiện lại; màn hình kết thúc ~15 giây (khung video đề xuất, nút đăng ký của YouTube). | Xáo lại · làm lần hai | Không kêu gọi đăng ký trong lời đọc (hồ sơ kênh) · hồ sơ B4.1 |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Lúc hai tầng dưới "rối tung, tưởng công sức đổ sông đổ biển" là lúc nào, và vì sao đó lại là lúc sắp xong? (vòng lớn nhất) | B04 | B89–B93 (88–93%) |
| L2 | Kiểu khối "không ai giải nổi" là thế nào, nhận ra ra sao? | B04 | B95–B96 (94–98%) |
| L3 | Vòng nhỏ "kẹp giữa hai lát bánh mì" ở tầng ba là gì? | B46 | B63 |
| L4 | Vòng nhỏ 6 lần về nhà: con số 6 còn quay lại ở đâu? | B14 | B90 |
| L5 | Máy chỉ cần 20 nước, vậy cách của mình dài bao nhiêu và đổi lại được gì? | B60 | B61 |

Re-hook theo từng chương (khoảng 45–90 giây một lần):
- Mỗi chương mở bằng một mục tiêu nhìn thấy được và đóng bằng hình kiểm tra.
- Các câu bắc cầu: B46 (bánh mì), B60–B61 (20 nước), B68 ("khớp nốt"), B76 ("hai bước cuối lo phần đó"), B83 (hai luật).
- Hình kiểm tra cuối cả 7 bước: B34, B45, B59, B68, B76, B82, B93 (khối liền màu).

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B94 | "Năm 1974, ông Rubik làm ra khối này" |
| F2 | B01, B94 | "Theo lời ông kể, ông mất khoảng một tháng" (lời ông kể lại, theo Wikipedia; Guinness ghi ba tháng, không dùng) |
| F5 | B60 | "Năm 2010, bốn nhà nghiên cứu nhờ máy tính của Google chạy giúp… xáo kiểu gì thì khối cũng giải lại được trong hai mươi nước trở xuống" (mọi trạng thái tạo ra bằng nước xoay; nửa vòng tính một nước, cùng cách đếm 148 của X1) |
| F8 | B04, B95, B96 | "không ai giải nổi"; "còn đúng một cạnh lật ngược, hoặc một góc vặn lệch"; "chỉ một phần mười hai số cách lắp là giải được"; lật một cạnh bất kỳ ở bước 4 đổi được tính chẵn lẻ lật cạnh (bất biến F8) |
| F9 | B02, B61, B97 | "bảy bước, sáu công thức ngắn" (sang phải và sang trái là một cặp soi gương, tính là một); "gần một trăm năm mươi nước" (X1: 148); "cả tầng ba chỉ cần bốn công thức" (bước 4–7: bánh mì kẹp, khớp cạnh, đổi góc, vòng dưới) |
| Hồ sơ B0.2 + mục "Lời giải X1" (`loi_giai_x1.json`, `vet_x1.txt`) | B03, B12, B16–B20, B23, B38, B51, B86, B90, B91, B93, B98 | "hai mươi nước" xáo; "không cần xoay mặt sau"; khối X1 gặp đủ bốn kiểu cánh hoa; một góc trắng đã nằm đúng sẵn; cạnh đỏ xanh dương đã đúng sẵn sau bước 2; hai góc đã ngửa vàng sẵn trước bước 7; bước 7 đi 4 + 2 lượt vòng dưới rồi trên sang trái. Mọi chi tiết về khối X1 máy kiểm 15/12/2026 |
| F10 | B05–B06, B23, B37, B44, B64, B71, B79, B85 | Quy tắc và trường hợp lấy đúng từ file hướng dẫn (24/24 điểm máy kiểm); "mười hai viên cạnh", "tám viên góc" có nguyên văn trong file hướng dẫn. B64 "nằm dọc mà làm là quay về chấm": máy kiểm lại 15/12/2026. B89–B90 "hai tầng dưới sẽ về chỗ": file hướng dẫn ghi "Đừng hoảng! … Cứ tiếp tục, cuối cùng mọi thứ sẽ về chỗ" |
| F11 | B14, B90 | "vòng nhỏ sáu lần, về y như lúc đầu" |

Không dùng: F4 (43 tỉ tỉ trạng thái, video đối thủ đã mở bằng số này), F6, F7, F13 (⚠ chưa kiểm chứng), F14.

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Đối lập con số)** "Xáo kiểu gì, máy tính cũng giải lại được trong hai mươi nước. Bạn sẽ cần gần một trăm năm mươi nước, nhưng chỉ phải nhớ sáu công thức." [F5][F9]
2. **(Hành động trước, cold open)** "Hai mươi nước này biến khối của bạn thành đúng khối trên màn hình. Rồi cả hai cùng giải, từng nước một." Yếu với người có khối đã rối (hồ sơ B4.1), nên không chọn làm hook chính.

## Tự chấm như người lướt điện thoại (luật kênh mục 0)
- **3 giây đầu:**
  - Hình khối tua nhanh tự giải.
  - Câu "người làm ra khối Rubik cũng từng bí" (9 âm tiết) nghe trọn trong khoảng 2,5 giây.
  - Giữ được người tò mò. Người đang cần cách giải ở lại vì lời hứa ở B02.
- **Đoạn muốn lướt:** phần làm quen B09–B12 (bốn khối liên tiếp dạy tên nước).
  - Đã ép mỗi khối ≤ 3 câu và có hình động.
  - Người đã biết ký hiệu sẽ tua. Chương "Làm quen" có mốc riêng để họ nhảy qua.
- **Đáng gửi cho bạn bè:**
  - "Tháo ra lắp bừa, chỉ một phần mười hai số cách lắp là giải được" (B96).
  - "Bốn lượt cộng hai lượt, tròn sáu, tầng dưới tự lành" (B90, khối mẫu).
  - Bảng 6 công thức (B97) để chụp màn hình.
- **Điểm yếu còn lại:**
  - Video dài, nhiều đoạn đọc nước liên tiếp. Giữ chân phụ thuộc lớn vào hình: mũi tên rõ, khối to, nhịp đều.
  - Người xem không làm theo cùng lúc sẽ thấy chậm. Đây là đánh đổi có chủ ý của video hướng dẫn.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15 (câu hứa ở B02 xong ở khoảng giây 13 theo công thức của estimate-timing, 14 theo cách tính của ChatGPT; năm 1974 đã dời xuống B94)
- [x] Shorts mới: không áp dụng (video dài)
- [x] ≥ 3 open loops (5), vòng lớn nhất L1 đóng ở B89–B93 (88–93% thời lượng)
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết (dài nhất 25, B31); không khối nào > 60 âm tiết (dài nhất 55, B95 và B96)
- [x] Không còn từ/cụm trong danh sách cấm của skill 03 (máy dò 15/12/2026)
- [x] Mọi số liệu có mã `[F#]` hoặc dẫn mục "Lời giải X1" của file 01. Đã bỏ đề xuất F15: B90 chỉ nói về khối mẫu
- [x] Thời lượng ước lượng trong ±10% mục tiêu (927,0 s so với 900 s: +3,0%)
- [x] Chế độ A: không áp dụng (chế độ B). Đã kiểm thêm với lời 3 video đối thủ (`studio.mjs overlap --n 8`): 0 đoạn trùng, sau khi viết lại B04, B25, B35, B47, B70–B75, B77, B85, B89
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
