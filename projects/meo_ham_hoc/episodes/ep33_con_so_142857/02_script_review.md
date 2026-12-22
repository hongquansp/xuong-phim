---
file: 02_script_review
ep_id: ep33_con_so_142857
role: soat_kich_ban
reviewed_by: "codex (ChatGPT), gpt-6.2-sol — chỉ đọc"
date: 2026-12-16
note: "AI soát — không phải chốt duyệt"
---

# AI soát kịch bản ep33_con_so_142857 trước G2

> Nguyên văn các lượt trả lời của ChatGPT (vai trò `soat_kich_ban`, chạy qua `role_run.mjs`, chỉ đọc). Sau mỗi lượt: Claude đã sửa gì, giữ gì và vì sao.

## Lượt 1 — nguyên văn

### Soát kịch bản ep33_con_so_142857 trước G2

## 5 lỗi nặng

- **B08 · Giải thích sai phạm vi và thiếu bước nối với phép nhân [F4], luật dự án mục 7.2.** “Chia cho bảy, số dư chỉ từ một đến sáu” bỏ sót số dư 0. Có sáu số dư khác 0 cũng chưa đủ để kết luận sẽ đi qua cả sáu. Thoại hiện giải thích sự lặp của \(1/7\) nhưng chưa giải thích vì sao nhân với 2–6 chỉ đổi điểm bắt đầu. · Sửa thành “Chia một cho bảy, số dư đi hết vòng này rồi về một. Chia hai cho bảy thì vào cùng vòng ở chỗ số hai.” Dùng hình cho thấy mỗi số dư sinh một chữ số, rồi nối khối lặp của \(2/7\) với tích \(142857 \times 2\). Sửa dòng `Ý mang về` theo cùng lập luận.
- **B07 · “Chưa ai chỉ ra nó nằm ở vách nào” vượt quá phạm vi nguồn [F9][F11].** Hồ sơ cho thấy các nguồn đã rà chưa đưa ra chứng cứ đáng tin. Cảnh đuốc quét qua các vách trống dễ khiến người xem hiểu rằng đã kiểm tra thực địa. · Đọc “Chưa thấy nguồn khảo cổ đáng tin nào ghi dãy số này trong kim tự tháp.” Nếu giữ ví dụ phân số, nêu rõ giấy cói Rhind ghi phép tính [F14] và mở cảnh bánh bằng “Hình dung chia đều hai cái bánh cho bảy người.” Cách này giữ ranh giới giữa tư liệu và minh họa.
- **B01 · Câu 1 thiếu chi tiết trái khoáy và khung 0 chậm vào hành động, luật dự án mục 5, 6.4.1, 6.4.4 và luật Short mục 1.2–1.3.** “Mật mã kim tự tháp?” gọi được điểm neo quen thuộc nhưng chỉ nêu đề tài. Phép bấm nằm ở câu sau, còn hình chờ đến giây 2 mới bắt đầu bấm. · Gộp thành “Bấm một chia bảy, ra ‘mật mã’ kim tự tháp.” Cho điện thoại và thao tác bấm xuất hiện từ khung 0, cạnh **142857** và nhãn nhỏ **LỜI ĐỒN**. Câu đề xuất có 10 âm tiết, khoảng 2,6 giây theo tốc độ brief trước ngắt tự nhiên. Đồng bộ bảng ba nhịp và dòng `Câu 1 — ai/cái gì + chuyện gì hỏng` theo mục 6.4.4.
- **B02 · Đánh đồng thương với khối chữ số lặp, khiến “nó” ở B03 dễ trỏ nhầm [F1][F2], luật dự án mục 7.2.** “Đúng con số trong lời đồn” và dòng `Ý mang về` viết “142857 chỉ là 1 chia 7”, trong khi 142857 là **khối sáu chữ số lặp** sau dấu phẩy. Nếu lấy cả thương nhân hai, kết quả là \(0,(285714)\). · B02 đọc “Sau dấu phẩy, một bốn hai tám năm bảy cứ lặp lại.” B03 mở “Lấy riêng sáu chữ số ấy, nhân hai.” Sửa `Ý mang về` theo cách gọi này.
- **B10 · Câu đáng kể lại thiếu thông tin để đứng một mình, luật dự án mục 6.5 và luật Short mục 1.1.** “Nó nằm sẵn trong máy tính trên điện thoại của bạn” bỏ mất thao tác làm nên lời hứa của hook và tiêu đề. Nghe riêng, người xem cũng có thể hiểu rằng máy đã lưu sẵn một mật mã. · Dùng “Bấm một chia bảy là thấy dãy ‘mật mã kim tự tháp’ lặp lại.” Hiện **142857** cùng phép bấm, cập nhật dòng `Câu đáng kể lại` và đặt câu trong 10 giây cuối theo timing.

## Các điểm cần sửa thêm

- **B09 · Phép tính đúng [F5], nhưng lời giải hiện tại chỉ đọc phép tính ngược.** “Vì 142857 chính là 999999 chia bảy” xác nhận kết quả mà chưa cho thấy sáu số chín đến từ đâu. · Giữ phép chia đã chốt ở G1. Trên hình, dời dấu phẩy của \(1/7\) sang phải sáu chỗ rồi trừ số ban đầu. Phần lặp triệt tiêu, còn \(999999 \times \frac17 = 142857\). Lời đọc có thể nói “Dời dấu phẩy sáu chỗ rồi trừ số ban đầu, phần lặp biến mất.” Cách này cũng bớt phải đọc ba dãy sáu chữ số liên tiếp.
- **B06 · “Thế là” gợi nguyên nhân tin đồn lan ra mà [F9] chưa xác lập.** Câu 28 âm tiết cũng dồn cả chuyện phát hiện, tuần bảy ngày và nghỉ Chủ nhật vào một nhịp. · Tách thành “Trên mạng có lời đồn dãy số này được tìm thấy trong kim tự tháp. Tin đồn còn bảo nó chứng minh tuần có bảy ngày, nên mới có ngày nghỉ Chủ nhật.”
- **B04 · Hình “mỗi lần đèn quay một nấc” lệch kết quả [F2].** Theo thứ tự gốc, chữ số đầu qua các tích ×2 đến ×6 là 2, 4, 5, 7, 8. Chúng không lần lượt đứng cạnh nhau theo một chiều quay. · Cho đèn quay tới đúng thẻ dẫn đầu của mỗi tích. Giữ lời so sánh, vì sáu hình nhân vẫn giữ đúng thứ tự vòng.
- **B05 · Sáu tiếng “chín” liền dễ bị TTS nuốt hoặc gộp.** · Giữ cách đọc từng chữ số, thử ngắt rất nhẹ theo cụm ba và nghe đếm đủ sáu. Áp dụng cùng cách kiểm cho các dãy còn giữ ở B02, B03 và B09. Duy trì khoảng lặng đã ghi trước cú lật ở B05.
- **B02 · Hình máy tính lẫn với đồ họa minh họa số thập phân vô hạn.** Brief G0 yêu cầu kết quả trên máy giống thứ người xem thấy khi tự bấm. · Cho máy hiện phần kết quả vừa màn hình, rồi kéo các khối **142857** ra ngoài giao diện để minh họa sự lặp. Giữ lời rủ bấm thử ngay ở nhịp B01–B02.
- **B01 · Số âm tiết và mốc phân cảnh chưa khớp.** Bản hiện tại có **9** âm tiết, bản G0 dự phòng có **14**. Riêng “Bấm một chia bảy” mất khoảng 1,04 giây ở tốc độ brief, nên nếu đợi đúng giây 2 mới nói, cụm này đã qua giây 3 trước khi tính ngắt. · Sửa số đếm, cho lời và thao tác bấm bắt đầu sớm hơn. Ước lượng 2,7 giây hiện tại vẫn có thể đạt nếu lời chạy liền theo nhịp tự nhiên.
- **B10 · Chưa có timing đủ để xác nhận bản 64 giây và vị trí câu kết.** Bản hiện có **213 âm tiết**, khoảng **57,5 giây** ở 3,84 âm tiết/giây, tính cả 2 giây lặng ghi rõ và chưa tính ngắt câu tự nhiên. · Sau khi sửa thoại, ước lượng lại toàn bài và ghi mốc B07, B09, B10. Nếu bản dài 64 giây, đặt câu đáng kể lại từ giây 54 trở đi.

## Đối chiếu phép tính, lời hứa và các dòng bắt buộc

Phép chia cho chu kỳ **142857**, với vòng số dư **1 → 3 → 2 → 6 → 4 → 5 → 1**. Các tích ×2 đến ×7 lần lượt là **285714, 428571, 571428, 714285, 857142, 999999**. Phép chia ngược \(999999 \div 7 = 142857\) và phép cộng \(1/4 + 1/28 = 8/28 = 2/7\) đều đúng. B06 có [F9] cho cả ba chi tiết khi chúng được kể dưới dạng lời đồn. Cột thoại không có tuyên bố “duy nhất”, kỷ lục hay niên đại.

**Một lời hứa.** Hook, tiêu đề làm việc và hình kết cùng xoay quanh việc tự bấm để thấy dãy số. Giữ trọng tâm ấy, cho B08–B09 giải thích kết quả vừa thấy, và đưa lại phép chia vào lời kết B10.

**Các dòng bắt buộc.** Đủ `Điểm neo`, `Câu 1`, `Câu 2`, `Câu đáng kể lại`, `Ý mang về`, `Vì sao` và `So sánh đời thường`. `Điểm neo` gọi được vật quen là kim tự tháp. `Câu 2` đi thẳng vào kết quả, đúng mục 6.4.3. `Vì sao` nêu được lý do người xem quan tâm. So sánh đèn kéo quân đúng bản chất khi sửa chuyển động B04. `Câu 1`, `Ý mang về` và `Câu đáng kể lại` cần sửa nội dung như trên.

## Phản biện theo mục 7.3

- **Khác biệt.** B02 nói thẳng “Ra không phẩy, một bốn hai tám năm bảy, rồi lặp lại mãi”, B07 đưa câu chuyện về chứng cứ, còn B08 hỏi “Vậy sao nó xoay vòng?”. Toán Thầy Kiên đã cho xem các tích xoay vòng và đố nhân 7. Sự Thật Kỳ Bí đã cho xem cả phép chia cho 7 và các thương tuần hoàn. Thế Giới Cổ Đại cũng kể quy luật nhân và gắn nó với bí ẩn Giza. Lý do để người đã xem cả ba ở lại là **thấy vòng số dư giải thích các tích**, rồi thấy vì sao ×7 ra sáu số chín. B08–B09 cần trả đủ hai ý đó.
- **Sức nặng.** Nhà toán học sẽ bắt bẻ trước ở B08, “Chia cho bảy, số dư chỉ từ một đến sáu.” [F4] đỡ được vòng dư cụ thể của \(1/7\), còn phát biểu tổng quát sai vì có thể dư 0. Nhà Ai Cập học sẽ hỏi B07 dựa vào đâu để nói “chưa ai”. [F11] đỡ được kết luận trong phạm vi nguồn đã rà. [F14] đỡ được phép phân số trong giấy cói Rhind.
- **Đáng gửi.** Một bạn 16 tuổi có thể kể lại ngay câu B05, “Còn nhân bảy? Chín chín chín chín chín chín”, kèm số **142857** trên hình. Điểm dễ lướt là khoảng **giây 33–43 theo kế hoạch nháp**, khi B07 chuyển sang “hai phần bảy là một phần tư cộng một phần hai mươi tám”. Nếu cần rút, giữ câu về chứng cứ khảo cổ và cắt ví dụ phân số trước.

**Kết luận mục 7.3 — Làm lại.** Chỉnh các khối trên trong bản hiện tại, giữ góc tự bấm đã duyệt ở G0. Bản soát dùng nội dung người dùng cung cấp và timing ước lượng, chưa nghe TTS thực tế.

KẾT LUẬN: CẦN SỬA — 5 lỗi nặng

## Lượt 1 — Claude xử lý

**Đã sửa (cả 5 lỗi nặng):**
- **B08:** bỏ câu chung "chia cho bảy, số dư chỉ từ một đến sáu" (bỏ sót số dư 0). Lời mới chỉ nói vòng số dư của riêng 1 chia 7, rồi nối sang phép nhân: "Hai chia bảy đi đúng vòng ấy, chỉ bắt đầu ở chỗ khác, nên ra hai tám năm bảy một bốn." Hình đặt 2 : 7 = 0,285714… cạnh 142857 × 2 = 285714. Sửa dòng `Ý mang về` theo cùng lập luận.
- **B07:** "chưa ai chỉ ra nó nằm ở vách nào" → "chưa thấy tài liệu khảo cổ nào ghi dãy số này trong kim tự tháp" (đúng phạm vi nguồn đã rà). Bỏ cảnh đuốc quét vách; thay bằng bong bóng chat hỏi "Phòng nào? Vách nào?" không có trả lời.
- **B01:** đổi câu mở thành "Bấm một chia bảy, ra luôn mật mã kim tự tháp." Hành động đứng đầu, điện thoại và ngón tay bấm có từ khung 0. Sửa bảng 0–3 giây và dòng `Câu 1`.
- **B02/B03:** gọi đúng "sau dấu phẩy" và "lấy riêng dãy này nhân hai"; sửa `Ý mang về`, `Thông điệp`.
- **B10:** câu đáng kể lại thành "Mật mã kim tự tháp ư? Bấm một chia bảy trên điện thoại là thấy." Đứng một mình vẫn hiểu, vòng về câu mở.

**Đã sửa (điểm phụ):**
- **B06:** bỏ "Thế là" (gợi quan hệ nhân quả chưa có nguồn), tách thành hai câu.
- **B04:** hình đèn quay tới đúng hình nhân cầm chữ số đầu của mỗi kết quả, không quay đều một nấc.
- **B05, B09:** viết "chín chín chín, chín chín chín" (ngắt nhẹ giữa hai cụm) để máy đọc đủ sáu tiếng; ghi chú đếm lại khi lồng giọng.
- **B02:** hình máy tính chỉ hiện phần vừa màn hình như máy thật; phần lặp vẽ bên ngoài.
- **Cắt đoạn phân số Ai Cập (2/7 = 1/4 + 1/28, chia bánh)** như AI soát đề xuất; brief G0 đã cho phép cắt đoạn này trước. Chỗ trống dùng cho B08.

**Giữ nguyên, có lý do:**
- **B09 (giải thích ×7 bằng "142857 chính là 999999 chia 7"):** chủ kênh đã đồng ý cách này ở G1; cách "dời dấu phẩy sáu chỗ rồi trừ" đúng nhưng thêm một bước đại số khó theo kịp trong Short. Hình vẫn có phép tính 999999 : 7 = 142857.
- **Thời lượng:** AI soát tính 57,5 giây vì chưa tính ngắt câu; công cụ của xưởng (`estimate-timing`, đã khớp giọng thật ở ep30, ep31 trong khoảng ±1 giây) ước 63,2 giây cho bản sửa. Đo lại sau khi lồng giọng.


---

# Lượt 2 — codex (ChatGPT), gpt-6.2-sol, chỉ đọc · 2026-12-16

## Lỗi nặng cần sửa trước G2

1. **B01 · Câu mở biến lời đồn thành lời khẳng định ·** “Bấm một chia bảy, ra luôn mật mã kim tự tháp” khiến người chỉ nghe có thể hiểu rằng mật mã có thật. Nhãn nhỏ “LỜI ĐỒN” chỉ có trên hình, còn [F9] chỉ xác nhận có lời đồn. Đổi thành “Một chia bảy ra mật mã kim tự tháp ư?” Câu này có 10 âm tiết, khoảng 2,6 giây ở nhịp brief trước ngắt tự nhiên. Giữ thao tác bấm từ khung 0 và cập nhật bảng 0–3 giây theo lời mới. Luật Short mục 1.2–1.3, 1.7 và luật dự án mục 5.
2. **B01 · Nhãn dòng `Câu 1` vẫn sai mẫu bắt buộc ·** Bản sửa ghi `Câu 1 — ai/cái gì + chuyện gì trái khoáy`. Đổi thành `Câu 1 — ai/cái gì + chuyện gì hỏng` theo đúng mục 6.4.4. Nội dung sau nhãn vẫn là chi tiết trái khoáy của tập.
3. **B01/B02/B10 · Kết quả trong màn hình máy tính thiếu nhất quán ·** Ghi chú B02 đã tách phần máy hiển thị khỏi đồ họa minh họa chu kỳ. Bảng 0–3 giây và B10 vẫn yêu cầu chính màn hình điện thoại hiện `0,142857…`, trái với yêu cầu G0 là hiện kết quả người xem có thể thấy khi tự bấm. Thống nhất cả ba khối theo một giao diện đã kiểm, dùng số hữu hạn trong màn hình và đưa dấu ba chấm hoặc các khối lặp ra ngoài.
4. **B08 · Lời đọc vẫn dễ đánh đồng thương với khối lặp ·** Vòng số dư đã sửa đúng, nhưng “Hai chia bảy […] nên ra hai tám năm bảy một bốn” nghe như \(2\div7=285714\). Đọc “Hai chia bảy bắt đầu ở số dư hai. Vẫn vòng ấy, nên sau dấu phẩy cứ lặp hai tám năm, bảy một bốn.” Giữ hình đặt \(0,(285714)\) cạnh \(142857\times2=285714\) và làm nổi **khối lặp** ở vế phép chia. [F2][F4], luật dự án mục 7.2.
5. **B10 · Câu đáng kể lại vẫn cần câu hỏi đứng trước để rõ nghĩa ·** “Bấm một chia bảy trên điện thoại là thấy” chưa nói người xem sẽ thấy gì. Gộp thành một câu đứng riêng được, chẳng hạn “Dãy số bị đồn là mật mã kim tự tháp cứ lặp mãi khi chia một cho bảy.” Cho **142857** hiện rõ cạnh **1 ÷ 7** và giữ câu trong 10 giây cuối theo timing sau khi sửa. Luật dự án mục 6.5.

## Kết quả đối chiếu lượt 2

- **Năm lỗi nặng lượt 1.** B07 đã thu hẹp kết luận về chứng cứ và bỏ hình gợi kiểm tra thực địa. B02/B03 đã phân biệt thương với sáu chữ số đem nhân. B01 đã vào hành động từ khung 0, B08 đã sửa phạm vi số dư và B10 đã đưa phép chia trở lại. Ba khối sau còn các lỗi cụ thể ở trên.
- **Phép tính và [F#].** Tôi tính lại vòng \(1\to3\to2\to6\to4\to5\to1\). Bắt đầu ở số dư 2 cho vòng \(2\to6\to4\to5\to1\to3\to2\) và khối lặp **285714**. Các tích ×2 đến ×7 đều đúng, kể cả thứ tự thẻ ở B04. B06 kể đúng các chi tiết dưới dạng lời đồn [F9]. Chữ “TOÁN LỚP 7” ở B08 nằm trong phần đã kiểm của [F20].
- **Một lời hứa và các dòng bắt buộc.** Hook, tiêu đề, hình mở và đoạn kết cùng hứa cho người xem tự bấm để thấy dãy số. B08 giải thích chính kết quả ấy. Đủ `Điểm neo`, `Câu 2`, `Ý mang về`, `Vì sao` và `So sánh đời thường`. Câu 2 đi thẳng vào kết quả. Hình đèn kéo quân giữ đúng thứ tự vòng và lời đọc kết không có CTA.
- **B03/B08 · TTS dễ dính sáu chữ số ·** Dùng cùng cách ngắt nhẹ **“hai tám năm, bảy một bốn”** ở cả hai khối để người nghe nhận ra ngay kết quả lặp lại. Bản hiện tại có **211 âm tiết**, câu dài nhất **21 âm tiết**. Mốc **63,2 giây** là ước lượng đã ghi ở lượt 1. Vị trí câu kết và cách máy đọc các dãy số vẫn cần kiểm trên audio.
- **B03–B06 · Đối chiếu lời đối thủ ·** Đọc trực tiếp ba bản phụ đề cho thấy phần trùng chủ yếu là phép tính, dãy số và nội dung tin đồn. Cách diễn đạt bằng đèn kéo quân và vòng số dư có nét riêng. Đây là đối chiếu thủ công, chưa có kết quả từ `studio.mjs overlap`.

## Phản biện mục 7.3

- **Khác biệt.** B08 có câu “Hai chia bảy đi đúng vòng ấy, chỉ bắt đầu ở chỗ khác”. Toán Thầy Kiên đã cho xem các tích xoay vòng, Sự Thật Kỳ Bí đã cho xem các thương tuần hoàn, còn Thế Giới Cổ Đại gắn các tích với bí ẩn Giza. Lý do xem tiếp là cảnh B08 cho thấy **vì sao** cùng sáu chữ số lại bắt đầu ở vị trí khác, rồi nối về tích đã thấy ở B03.
- **Sức nặng.** Nhà toán học sẽ bắt bẻ trước ở “Hai chia bảy […] nên ra hai tám năm bảy một bốn”. [F4] đỡ được vòng số dư và **khối lặp sau dấu phẩy**. Thêm đúng cụm đó vào lời đọc là đủ để câu đứng vững.
- **Đáng gửi.** Một bạn 16 tuổi có thể nhắc lại B05, “Còn nhân bảy? Chín chín chín, chín chín chín”, cùng số **142857** trên hình. Chỗ dễ lướt là đầu B08, khoảng **giây 40–52 theo kế hoạch**, khi nghe “số dư đi hết một vòng sáu số” mà chưa thấy số dư sinh ra chữ số nào. Cho bước đầu tiên hiện ngay theo lời để người xem theo được vòng.

**Kết luận mục 7.3 — Sửa nhỏ.** Góc tự bấm và hình vòng số dư đủ khác biệt. Các lỗi trên có thể sửa trong các khối hiện tại.

KẾT LUẬN: CẦN SỬA — 5 lỗi nặng

## Lượt 2 — Claude xử lý

**Đã sửa (cả 5 lỗi nặng):**
- **B01:** câu mở thành câu hỏi nghi ngờ: "Một chia bảy mà ra mật mã kim tự tháp ư?" (11 âm tiết, nghe trọn khoảng 2,9 giây). Thêm chữ "mà" để câu nói tự nhiên hơn bản đề xuất 10 âm tiết. Hình bấm 1 ÷ 7 vẫn có từ khung 0. Sửa bảng 0–3 giây theo lời mới.
- **Nhãn Câu 1:** sửa đúng mẫu `Câu 1 — ai/cái gì + chuyện gì hỏng` (luật dự án mục 6.4).
- **Màn hình máy tính:** thêm một dòng mô tả giao diện chung cho B01, B02 và B10 (kết quả hữu hạn 0,142857142857, chữ số cuối mờ ở mép, không dấu ba chấm; phần lặp vẽ ngoài màn hình). Bảng 0–3 giây và B10 dẫn về giao diện chung này.
- **B08:** lời mới "Hai chia bảy đi vòng ấy từ số dư hai, nên lặp hai tám năm, bảy một bốn." Nói rõ điểm bắt đầu là số dư 2 và chữ "lặp", không còn nghe như 2 ÷ 7 = 285714. Hình làm nổi khối lặp 285714. Bản đề xuất có thêm "sau dấu phẩy", nhưng thêm vào thì bản đọc vượt 65 giây (luật dự án mục 3); chữ "lặp" và hình 0,285714 tô khối lặp đã đủ phân biệt.
- **B10:** câu đáng kể lại thành "Mật mã kim tự tháp ư? [ngừng] Nó lặp mãi trong một chia bảy, bấm điện thoại là thấy." Câu nói rõ người xem sẽ thấy dãy số lặp mãi khi chia 1 cho 7. Câu hỏi đứng trước vẫn giữ để vòng về câu mở. Hình: **1 ÷ 7 = 142857**.

**Đã sửa (điểm phụ):**
- **B03 và B08:** dùng chung cách ngắt "hai tám năm, bảy một bốn".
- **B08:** bước đầu của phép chia ("10 : 7 = 1, dư 3") hiện ngay theo lời, để người xem thấy số dư sinh ra chữ số trước khi nghe về cả vòng.
- **B02:** thêm "Bấm thử đi." ở đầu khối (lời rủ bấm máy, ngoại lệ đã duyệt ở G0), vì câu mở đã thành câu hỏi.

**Kiểm máy sau khi sửa:**
- `estimate-timing --dry`: 214 âm tiết, khoảng 64,2 giây (mục tiêu 64 giây, lệch +0,4%).
- `overlap --n 8` với cả 3 bản phụ đề đối thủ: 0 chuỗi trùng (lượt soát ghi "chưa có kết quả overlap" — nay đã có).

---

# Lượt 3 — codex (ChatGPT), gpt-6.2-sol, chỉ đọc · 2026-12-16

## Lượt 3 — đối chiếu 5 lỗi nặng của lượt 2

1. **B01 · Đã sửa.** Chữ “ư” và giọng nghi vấn đặt “mật mã kim tự tháp” đúng vị trí của một lời đồn [F9]. Thêm “mà” giúp câu tự nhiên hơn và **đủ ở mức kế hoạch G2**. Câu có 11 âm tiết, khoảng 2,9 giây ở nhịp brief, sát trần 3 giây và dài hơn mục tiêu 2 giây của luật Short mục 1.2. Giữ phương án 10 âm tiết làm dự phòng nếu audio G3 vượt 3 giây ở nhịp tự nhiên.
2. **B01 · Đã sửa.** Nhãn `Câu 1 — ai/cái gì + chuyện gì hỏng` đúng mẫu mục 6.4.4. Câu mở gọi tên kim tự tháp và nêu ngay chi tiết trái khoáy là phép chia một cho bảy.
3. **B01/B02/B10 · Đã sửa.** Ba khối dùng chung giao diện máy tính hiển thị kết quả hữu hạn. Các khối minh họa phần lặp nằm ngoài màn hình. Dòng chữ riêng ở B10 vẫn có một lỗi toán mới, ghi bên dưới.
4. **B08 · Đã sửa.** Bỏ “sau dấu phẩy” **vẫn đủ**. “Đi vòng ấy từ số dư hai, nên lặp…” xác định điểm bắt đầu và nói rõ sáu chữ số là phần lặp [F4]. B02 đã đặt ngữ cảnh sau dấu phẩy, còn hình B08 tô đúng khối `285714` trong `0,285714`. Không cần thêm âm tiết.
5. **B10 · Chưa sửa.** “Nó lặp mãi trong một chia bảy…” vẫn cần câu hỏi trước để xác định “nó” là gì. Mục 6.5 yêu cầu **một câu** đứng riêng vẫn hiểu. Đề xuất thay cả hai câu bằng “Bấm một chia bảy, [ngừng] sẽ thấy dãy số bị đồn có trong kim tự tháp lặp mãi.” Câu này có 17 âm tiết, bớt một âm tiết và giữ nhịp ngừng. Đồng bộ dòng `Câu đáng kể lại` và giữ câu ở 10 giây cuối.

## Vấn đề mới

- **B10 · Nặng — chữ kết `1 ÷ 7 = 142857` sai [F1], trái yêu cầu chốt bằng dữ kiện ở luật dự án mục 5 ·** Đổi thành `1 ÷ 7 = 0,(142857)` và tô sáng `142857`. Giữ số hữu hạn trên màn hình điện thoại. Sửa cả cách ghi phương trình này trong phần Claude xử lý lượt 2 để tránh lấy nhầm khi dựng.
- **B07 · Nhỏ — phạm vi rà nguồn còn ngầm định ·** [F11] đỡ được kết luận trong các nguồn đã rà. Đọc “Các nguồn đã rà chưa cho thấy chứng cứ khảo cổ cho lời đồn này.” Câu ngắn hơn một âm tiết và nói rõ phạm vi ngay trong lời đọc.

Đối chiếu cột **Thoại đọc**, B01–B02 khớp [F1][F9], B03–B04 khớp [F2] và dùng đèn kéo quân làm hình dung [F10], B05 khớp [F3], B06 kể đúng các chi tiết dưới dạng lời đồn [F9], B07 có căn cứ trong phạm vi [F11], B08 khớp [F4] và nối đúng với tích ở [F2], B09 khớp [F5], B10 khớp [F1][F9]. Lỗi phương trình ở B10 nằm trên hình. Cách đọc từng chữ số và chia cụm ba phù hợp cho TTS. Riêng B09 nên nghe lại cụm “một bốn hai tám năm bảy” để đếm đủ sáu tiếng, vì khối này đọc ba dãy liên tiếp. Chưa có audio để xác nhận.

Kế hoạch mở có thao tác bấm từ khung 0, đủ ba nhịp giây ước lượng, chữ chính gọn và câu thứ hai đi thẳng vào hành động, phù hợp luật Short mục 1 và luật dự án mục 6.4.3. Hook, tiêu đề làm việc và phần kết cùng hứa cho người xem tự bấm một chia bảy để thấy dãy số. Các dòng bắt buộc ở mục 5, 6.4.4, 6.5 và 7.2 đều có mặt. Dòng `Câu đáng kể lại` còn vướng nội dung như trên. Lời rủ bấm máy và cách gọi “bạn” đã có ngoại lệ G0.

Hai đề xuất sửa thoại giảm tổng cộng hai âm tiết, giữ khoảng ngừng đã ghi. Từ mốc xưởng **214 âm tiết ≈ 64,2 giây**, bản sửa ước khoảng **63,7 giây** nếu giữ nhịp ngắt, trong khung **63–65 giây** của mục 3.

## Phản biện mục 7.3

- **Khác biệt.** Toán Thầy Kiên đã trình diễn các tích xoay vòng và đố nhân bảy. Sự Thật Kỳ Bí đã đưa cả các thương tuần hoàn và chuyện nghỉ Chủ nhật. Thế Giới Cổ Đại dùng các tích để dẫn sang bí ẩn Giza. Lý do xem tiếp tập này nằm ở B08, “Hai chia bảy đi vòng ấy từ số dư hai…”, khi hình chỉ ra điểm bắt đầu trên vòng số dư rồi đặt khối lặp cạnh tích ở B03. Đây là bước giải thích mà ba phụ đề đối thủ đều thiếu.
- **Sức nặng.** Nhà toán học sẽ bắt lỗi đầu tiên ở dấu bằng trên hình B10. [F1] cho cách viết đúng. B09 giữ cách giải thích đã chốt ở G1, có [F5] và đủ để kiểm phép tính. Câu “Vì… chính là… chia bảy” vẫn chỉ đọc phép tính ngược, nên sức giải thích của B09 dừng ở mức xác nhận kết quả.
- **Đáng gửi.** Một bạn 16 tuổi có thể kể lại B05 thành “Lấy 142857 nhân bảy, ra sáu số chín.” Chỗ dễ lướt vẫn là đầu B08, khoảng giây 40 theo kế hoạch, khi lời bắt đầu nói về số dư. Cho `10 : 7 = 1, dư 3` xuất hiện ngay theo lời và nối về kết quả ×2 giúp người xem theo được đoạn này.

**Kết luận mục 7.3 — Sửa nhỏ.** Sửa câu đáng kể lại và phương trình trên hình B10 trước khi trình.

KẾT LUẬN: CẦN SỬA — 2 lỗi nặng

## Lượt 3 — Claude xử lý

**Đã sửa (cả 2 lỗi nặng):**
- **B10 · câu đáng kể lại thành một câu:** "Mật mã kim tự tháp [ngừng] chỉ là dãy số lặp mãi khi chia một cho bảy." (16 âm tiết, giảm 2 so với bản trước). Không dùng bản đề xuất ("…sẽ thấy dãy số bị đồn có trong kim tự tháp lặp mãi") vì cụm "bị đồn có trong kim tự tháp lặp mãi" đọc lên dễ vấp. Bản mới vẫn đứng một mình được, trả lời đúng câu hỏi ở câu mở. Sửa dòng `Câu đáng kể lại` theo cùng câu.
- **B10 · chữ trên hình:** `1 ÷ 7 = 142857` (sai) → `1 ÷ 7 = 0,(142857)`, khối 142857 tô sáng; màn hình điện thoại vẫn hiện số hữu hạn. Dòng này đặt cạnh điện thoại, không nằm trong màn hình. (Lượt 2 — Claude xử lý ở trên có ghi "Hình: 1 ÷ 7 = 142857" — **đã bỏ, cách ghi đúng là dòng này**.)

**Đã sửa (điểm phụ):**
- **B09:** thêm ghi chú lồng giọng: nghe lại, đếm đủ sáu tiếng ở cả ba dãy số.

**Giữ nguyên, có lý do:**
- **B07 ("Nhưng chưa thấy tài liệu khảo cổ nào ghi dãy số này trong kim tự tháp."):** chữ "chưa thấy" đã giới hạn kết luận trong những gì đã rà [F11]; câu đề xuất ("Các nguồn đã rà chưa cho thấy chứng cứ khảo cổ…") giọng văn bản, khó nghe với khán giả học sinh.
- **B01 (11 âm tiết, khoảng 2,9 giây):** giữ, đúng trần 3 giây của luật Short mục 1. Nếu audio thật vượt 3 giây, dùng bản 10 âm tiết "Một chia bảy ra mật mã kim tự tháp ư?" (bỏ chữ "mà").

**Kiểm máy sau khi sửa:**
- `estimate-timing --dry`: 212 âm tiết, khoảng 63,5 giây (mục tiêu 64 giây, lệch −0,8%; khung kênh 63–65 giây).
- `overlap --n 8` với cả 3 bản phụ đề đối thủ: 0 chuỗi trùng.
- Không soát thêm lượt 4: kết luận mục 7.3 của lượt 3 là "Sửa nhỏ"; hai lỗi nặng còn lại đã sửa theo đúng hướng lượt 3 nêu.
