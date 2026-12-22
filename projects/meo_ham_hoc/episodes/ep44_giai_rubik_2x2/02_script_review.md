---
file: 02_script_review
ep_id: ep44_giai_rubik_2x2
role: soat_kich_ban
reviewed_by: "codex (ChatGPT) — model gpt-6.2-sol, chỉ đọc"
date: 2026-12-18
round: 5
note: "AI soát — không phải chốt duyệt"
---

# Soát kịch bản ep44 — lượt 1 (nguyên văn câu trả lời của ChatGPT)

> Soát bản đầu (51 khối, ~9:02). Kết luận mục 7.3: **Làm lại** → Claude sửa, chưa trình chủ kênh. Cách xử lý từng điểm: cuối file.

Đã soát năm tệp, chạy cả hai công cụ Node và đối chiếu `loi_giai_x1.json`. Chuỗi X1 khớp **82 nước xoay mặt, ba lần xoay cả khối**. B33 có thêm bốn nước thử `U`, đưa tầng trên về nấc cũ. Các lỗi cần sửa trước G2 tập trung ở nhánh dành cho người có khối rối sẵn, lời giải thích cao trào và hướng dẫn tháo góc.

## Lỗi nặng

1. **B15–B18 · Người nhảy đến chương Góc mốc nghe màu của X1 trước khi biết chọn mốc cho khối mình ·** Tách hai nhánh ngay đầu B15. Với X1, chỉ góc trắng–cam–xanh dương ở dưới–sau–trái. Với khối rối sẵn, cho chọn **một** góc có ô trắng úp xuống, đọc hai màu bên của chính góc đó, rồi dùng hai cặp đối diện để xác định bốn mặt bên. Dặn giữ góc đã chọn làm mốc và so theo tầng dưới của khối đang cầm. B16 mới đọc các cặp màu chuẩn và để trường hợp khối khác sơ đồ màu trong ghi chú. Cần nói rõ phạm vi của hướng dẫn hoặc chỉ cách xác định các cặp màu trên khối đó, đúng hồ sơ B4.7 và mục 6 của brief.

2. **B18–B29 · Bước một thiếu vòng lặp cho khối rối sẵn ·** Sau B19, nói rõ khi nào lặp, khi nào gỡ và khi nào dừng. “Đặt xong một góc thì tìm góc trắng kế tiếp. Nếu tầng trên hết góc trắng mà tầng dưới chưa khớp, chọn một góc trắng sai chỗ hoặc sai chiều. Kéo nó lên bằng một vòng nhỏ, rồi tìm lại đúng chỗ và xem ô trắng đang quay hướng nào.” Sau khi kéo lên, việc góc đã ở đúng phía trên chỗ đích và trắng nhìn sang phải là diễn biến **riêng của X1** ở B28. Cho người xem dùng cả hai dấu hiệu ở B29 để biết bước một đã xong.

3. **B40–B47 · Bước ba thiếu nhánh tầng trên đã vàng hết ·** B40 ra lệnh tìm một góc chưa xong, trong khi có trạng thái đã ngửa cả bốn góc. Máy gặp **3.708/100.000** lượt không cần bước khớp cuối và có những khối không cần Vòng dưới. Thêm trước luật một câu chỉ đường trực tiếp: “Nếu cả bốn ô vàng đã ngửa, bỏ qua vòng dưới. Chỉ xoay tầng trên nếu cần để các mặt bên khớp màu.” Nếu còn góc vặn, nói rõ được xoay **cả khối sang ngang một lần để chọn góc đầu**, rồi giữ nguyên hướng cầm và chỉ xoay tầng trên để đổi góc.

4. **B44–B47 · Dòng “Vì sao” ở mục 7.2 suy từ sáu lượt của X1 thành lời giải thích chung ·** [F10] xác nhận lặp Vòng dưới sáu lượt liên tiếp thì khối trở về trạng thái cũ. X1 dùng bốn lượt, một nước `U`, rồi hai lượt. [F11] xác nhận tầng trắng hồi phục khi xử lý xong góc cuối. B46–B47 đọc đúng kết quả, nhưng dòng “Vì sao” nối hai điều bằng “Vì vậy” và bỏ mất vai trò của nước chuyển góc. Sửa bằng lời giải thích có phạm vi rõ: “Nước chuyển góc chỉ xoay tầng trên. Các lượt vòng dưới làm tầng trắng xáo trộn rồi khôi phục nó khi xử lý hết các góc vàng.” Giữ “bốn cộng hai” như chi tiết của khối mẫu. Cả ba nhãn mục 7.2 đều có. “Ý mang về” bám phương pháp, còn ví dụ bàn tròn ở B16 đặt sau phần mở và dùng được khi nói rõ người ngồi đầu tiên **làm mốc** để xếp các chỗ còn lại.

5. **B44–B47 · Cao trào có chỉ dẫn dựng nhưng chưa được dành nhiều thời gian nhất theo mục 0 của luật kênh ·** Bước một có khoảng **119 giây** thoại và nhịp nghỉ, bước ba khoảng **98 giây**, riêng đoạn mặt trắng rối rồi hồi phục khoảng **39 giây**. Bản tự chấm đã có đủ ba ý và kịch bản đã chọn đúng một cao trào, có hạ nhạc và khoảng lặng. Dồn thêm thời gian từ phần gọi tên nước hoặc các lượt lặp trước đó sang việc cho người xem thấy mặt trắng rối thật, giữ tay ở đúng hướng, rồi nhìn đáy khớp lại. Tận dụng thời gian cho thao tác và hình kiểm tra.

6. **B49–B50 · Lời đọc chưa đặt điều kiện chẩn đoán trước khi bảo tháo góc ·** [F13] đỡ được trường hợp đúng một góc bị vặn và tỷ lệ một phần ba khi lắp ngẫu nhiên. B50 lại chỉ nói “Gặp vậy”, còn điều kiện “đã chắc” nằm ngoài lời đọc. Nói rõ phải kiểm tra cả sáu mặt, xác nhận **bảy góc còn lại đều đúng và góc thứ tám đúng vị trí nhưng sai chiều**. Nếu nhiều góc hoặc hàng màu còn lệch, quay lại hình kiểm tra bước tương ứng. Hướng dẫn tháo lắp chỉ theo sau chẩn đoán đó.

## Các chỗ cần chỉnh thêm

- **B01–B04, B48–B51 · Lời hứa qua mốc 15 giây, điểm khác biệt xuất hiện muộn hơn ·** B01–B02 có **43 âm tiết**, tương đương **11,2 giây** đọc thuần, khoảng **12,2 giây** theo nhịp nghỉ của công cụ. Hook, từ khóa tiêu đề và B48 cùng dẫn đến việc tự giải 2x2. Đưa cụm “xáo cùng, giải cùng từng nước” lên ngay sau lời hứa, và báo sớm mốc “Góc mốc” cho người có khối rối sẵn. B12 hiện bắt đầu khoảng **1:55**. B51 nên gọi rõ đây là ba công thức còn lại **trong bài 3x3 của kênh**, đúng phạm vi [F14].
- **B04, B30, B34, B39 · Có câu nói quá phạm vi nguồn ·** B04 nên nói “trên khối mẫu” hoặc “nếu còn góc vàng cần xoay” trước lời báo mặt trắng sẽ rối. B30 đổi “khối của bạn sắp gặp nó” thành “khối mẫu sắp gặp nó”. B34 bỏ “người mới hay tưởng” hoặc viết “nhìn qua có thể tưởng khối hỏng”. [F12] đo trạng thái khối, còn B39 nên thay “hỏng luôn mặt trắng” bằng hậu quả cụ thể của việc đổi hướng cầm hoặc dừng giữa bốn nước.
- **B06–B09, B12–B14, B40 · Mốc nhìn và hướng xoay cần rõ hơn khi cầm khối thật ·** B06 nói “chọn mặt đáy trắng, mặt trên vàng theo hướng cầm” vì lúc này các mặt chưa liền màu. B08 nói chiều kim đồng hồ khi nhìn thẳng **mặt trước**, rồi dùng cùng một thứ tự hướng trong thoại, hình và chữ. B12 bổ sung “giữ nguyên hướng cầm suốt chín nước”. B14 để máy quay lượn quanh khối, hoặc dặn đưa khối về hướng cũ sau khi nghiêng. Ở B40, nhắc giữ nguyên hướng cầm trong mỗi lượt công thức.
- **B26, B34 · Hai tỷ lệ khớp số, lời đọc thiếu phạm vi mẫu ·** Chạy lại 100.000 lượt cho **32,7%** gặp kẹt và **16,9%** gặp ca không nấc nào có đúng một góc. “Khoảng một phần ba” và “khoảng một phần sáu” đều đúng với [F12]. Thêm “trong các lượt xáo ngẫu nhiên máy kiểm” nếu giữ hai tỷ lệ.
- **B30–B38 · “Hai màu bên” và cách đếm nấc dễ bị hiểu sai ·** Dùng “hai màu ngoài vàng” ở góc trên và “hai màu ngoài trắng” ở góc dưới. Một trong hai màu ngoài vàng có thể đang quay lên trên. B32 nên nói kiểm **cả bốn nấc, kể cả nấc đang cầm**, ưu tiên nấc đủ bốn góc. Sau B34, nói “kiểm lại cả bốn nấc theo luật vừa học”; “đếm lại” dễ khiến người mới chỉ đếm ở nấc hiện tại. Ở B31, giữ “ba góc đổi chỗ theo vòng”. Phần mở rộng của [F10] ghi “không vặn góc nào” cần đính chính trong hồ sơ vì mô phỏng cho thấy hướng ô màu trên các góc di chuyển có đổi.
- **B19, B21–B25, B42–B46 · Lệnh liên tiếp dễ nghe nhầm số lượt ·** B19 tách ba hướng trắng thành ba câu hoặc ba nhịp, và gọi rõ “một lượt Vòng nhỏ”. B21 và B42 báo “lượt một” trước khi đọc nước. B46 dùng “Lượt hai của góc cuối” để phân biệt với bộ đếm sáu lượt của cả bước. Thống nhất cách đọc “góc trên, trước, bên phải” ở mỗi lần hướng dẫn đặt góc.

## Đối chiếu X1 và thời lượng

- **B12–B14:** Đúng chín nước theo thứ tự, đúng lưới sau xáo và đúng góc mốc trắng–cam–xanh dương, trắng úp xuống.
- **B20–B28:** Đúng góc trắng–đỏ–xanh lá ở trên–trước–phải, trắng ngửa, ba lượt. Đúng góc trắng–đỏ–xanh dương ở trên–trước–trái rồi đưa sang trên–trước–phải bằng `y'`, trắng hướng ra trước, năm lượt. Đúng góc trắng–cam–xanh lá kẹt ở dưới–sau–trái, trắng nhìn trái, rồi `y2`, một lượt kéo lên và một lượt đặt xuống khi trắng nhìn phải.
- **B33–B37:** Đúng dãy `0 → 2 → 0 → 2 → 0`. Sau lượt Đổi góc đầu, góc vàng–đỏ–xanh lá là góc duy nhất đúng, ở trên–trước–trái. Đúng `y'` và lượt Đổi góc tiếp theo.
- **B42–B47:** Đúng mặt đỏ ở trước, hai góc trái đã ngửa vàng. Góc vàng–đỏ–xanh lá nhìn ra trước cần bốn lượt. Sau `U`, góc vàng–cam–xanh lá nhìn phải cần hai lượt. Nước cuối là `U'`.

`estimate-timing --dry` cho **1.864 âm tiết, 9:02,7**, lệch **+0,5%** so với mục tiêu 540 giây. Có tám chương, tất cả trên 10 giây. Vòng tò mò chính khép ở B46–B47, sau mốc 70%. Câu dài nhất 22 âm tiết. `overlap` không phát hiện chuỗi trùng từ tám âm tiết trở lên với cả ba phụ đề. Mục tiêu **5.000 lượt xem** được đặt trong brief. Ảnh bìa và bình luận ghim thuộc G5.

## Ba câu phản biện theo mục 7.3

- **Khác biệt ·** B03 nói “Xáo cùng video chín nước, khối trong tay sẽ giống hệt khối trên màn hình.” Đó là lý do thực tế để người đã xem animvn và Mind Factory ở lại làm hết bài, nếu họ bắt đầu với khối cùng sơ đồ màu. B14 thêm chi tiết có thể tự kiểm bằng mắt: “Vì cả ba mặt phải, trên, trước đều không chạm vào nó.” Với người đã có khối rối, lý do ở lại phụ thuộc vào việc sửa nhánh góc mốc và vòng lặp bước một.
- **Sức nặng ·** Câu dễ bị người giải lâu năm bắt bẻ đầu tiên là B30, “khối của bạn sắp gặp nó”. [F12] chỉ cho **16,9%** trong phép thử và X1 thực sự gặp ca đó. Đổi “khối của bạn” thành “khối mẫu” là đủ để nguồn đỡ được.
- **Đáng gửi ·** Câu dễ kể lại là B14, “Suốt chín nước vừa rồi, nó không hề nhúc nhích.” Điểm muốn lướt đầu tiên khoảng **giây 58**, khi B07 bắt đầu đọc tên nước, nhất là với bạn đã xem ep32. Điểm thứ hai khoảng **phút 4:01**, khi B23 bắt đầu đoạn năm lượt Vòng nhỏ. Các mốc lấy từ ước lượng lời đọc và nhịp nghỉ, trước phần lặng chèn khi dựng.

**Mục 7.3: Làm lại.** Sửa các đoạn chỉ đường và giải thích đã nêu để người cầm khối rối sẵn có thể đi hết bài.

KẾT LUẬN: CẦN SỬA — 6 lỗi nặng

---

## Claude xử lý lượt 1 (18/12/2026) — số khối theo bản mới (53 khối)

**Đồng ý và đã sửa cả 6 lỗi nặng:**
1. **Nhánh góc mốc** → B14 nói luật chung trước (góc có ô trắng úp xuống, hai màu ngoài trắng là màu hai mặt nó nằm, mặt đối diện mang màu đối diện). B15 mới là màu của khối mẫu. B16 có cặp màu chuẩn, kèm luật cho khối xếp màu khác: "hai màu không bao giờ nằm chung một viên là hai màu đối diện". B17 dành cho khối rối sẵn: chọn **một** góc, đọc hai màu ngoài trắng, giữ nó làm mốc.
2. **Vòng lặp bước 1** → B20 "xong một góc thì tìm góc trắng kế tiếp". B25–B26 tách thành luật kẹt chung: kéo lên bằng một lượt, rồi tìm lại chỗ, xem trắng quay hướng nào. B27–B28 là diễn biến riêng của khối mẫu ("Với khối mẫu…"). B29 giữ hai dấu hiệu xong bước.
3. **Bước 3 khi bốn ô vàng đã ngửa** → thêm vào B39. Luật một ở B40 nói rõ được xoay cả khối để đưa góc đầu tới trên–trước–phải, rồi cầm yên.
4. **Dòng "Vì sao" mục 7.2** → viết lại có phạm vi: lặp **liền** sáu lượt thì về như cũ [F10]; ở bước 3, nước chuyển góc chỉ xoay tầng trên, các lượt vòng dưới làm mặt trắng xáo trộn rồi trả về khi xong góc cuối [F11]; "bốn rồi hai" ghi là chi tiết của khối mẫu.
5. **Thời lượng cao trào** → tách thành B44–B49 (thêm B45 "tay vẫn giữ nguyên cách cầm…", máy quay xuống nhìn mặt dưới). Lời đọc khoảng một phút, cộng khoảng lặng khi dựng. Bớt thời gian ở phần tên nước (B07–B08 còn hai khối, bỏ "trước xuôi" vì video không dùng).
6. **Điều kiện chẩn đoán trước khi tháo góc** → B50: "nhìn đủ sáu mặt: bảy góc đã đúng, chỉ một góc đúng chỗ mà sai chiều". B51: "Lệch hơn một góc thì quay lại các hình kiểm tra".

**Các chỗ chỉnh thêm, đã làm:**
- "Xáo cùng, giải cùng từng nước" ngay sau lời hứa (B03).
- B04 viết "sẽ có lúc".
- B30 đổi thành "Khối mẫu sắp gặp…".
- B34 viết "Nhìn qua dễ tưởng khối hỏng", thêm "xáo ngẫu nhiên" ở hai tỷ lệ (B25, B34).
- B39 nói hậu quả cụ thể: "mặt trắng không tự lành được".
- B06 viết "màu trắng làm ở mặt dưới".
- B08: nhìn thẳng mặt trước, ngược chiều kim đồng hồ.
- B11: "giữ nguyên cách cầm suốt chín nước".
- B13: "rồi cầm lại như cũ".
- Dùng "hai màu ngoài vàng / ngoài trắng" (B30, B38).
- B32 nói "đủ bốn nấc, kể cả nấc đang cầm", ưu tiên nấc đủ bốn.
- B34 viết "kiểm lại cả bốn nấc".
- B19 tách ba câu; gọi thống nhất là "lượt".
- B21, B42 báo "Lượt một".
- B46–B47 viết "lượt … của góc cuối".
- B53 viết "bài khối ba nhân ba trên kênh".

**Về F10 "không vặn góc nào":**
- ChatGPT đúng. Claude chạy lại bộ mô phỏng: sau một lượt đổi góc, ba góc bị dời có ô vàng quay ra trước, ra sau, sang trái.
- Kịch bản không dùng vế này (B31 chỉ nói "đổi chỗ theo vòng tròn"). Đã ghi ở Bản đồ số liệu.
- Hồ sơ G1 đã duyệt nên Claude **không tự sửa**; báo chủ kênh để quyết có đính chính hồ sơ hay không.

**Không làm theo:** không có điểm nào Claude giữ nguyên.

---

# Soát kịch bản ep44 — lượt 2 (nguyên văn câu trả lời của ChatGPT, 18/12/2026)

> Kết nối: codex (ChatGPT) — model gpt-6.2-sol, chỉ đọc. Soát bản 2 (53 khối).

**Soát lượt 2: còn 4 lỗi nặng.** Chuỗi mẫu X1 khớp cả hai bộ mô phỏng. Ba lỗi nằm ở đường đi của người mới cầm khối rối sẵn. Lỗi còn lại là phân bổ thời gian cho cao trào theo luật kênh mục 0.

## 1. Đối chiếu từng điểm của lượt 1

| Điểm lượt 1 | Trạng thái | Khối mới và nhận xét |
|---|---|---|
| 1. Chọn góc mốc cho khối rối | **Sửa chưa đủ** | **B14–B17.** Luật chung đã lên trước màu mẫu, có cách lật tìm ô trắng và xác định cặp đối diện. Chỉ dẫn riêng cho người nhảy chương vẫn ở sau đoạn mẫu. B16 còn bỏ ngỏ trường hợp màu đối diện với trắng khác vàng. |
| 2. Vòng lặp bước 1 | **Sửa chưa đủ** | **B18–B29.** Đã có tìm góc tiếp, kéo góc kẹt, tìm lại chỗ đích và nói rõ diễn biến riêng của X1. Hai dấu hiệu hoàn thành đến tận B29, sau lúc người xem phải quyết định ở B18, B20 và B25. |
| 3. Nhánh đã ngửa đủ bốn ô vàng | **Đã sửa** | **B39–B41, B48.** Có nhánh bỏ qua Vòng dưới, chọn góc đầu bằng cách xoay cả khối, rồi chỉ xoay tầng trên. Thêm “nếu cần” ở B39 và B48 để người đã khớp màu dừng ngay. |
| 4. Giải thích mặt trắng tự lành | **Đã sửa** | **Mục 7.2, B46–B48.** Đã nêu vai trò của nước chuyển góc và giới hạn “bốn cộng hai” cho X1. Đủ ba dòng bắt buộc. Ví dụ bàn tròn ở **B15** nói rõ người đầu tiên làm mốc và nằm sau phần mở. |
| 5. Dành thời gian cho cao trào | **Sửa chưa đủ** | **B39–B49.** Đã có cảnh nhìn xuống đáy, hạ nhạc, khoảng lặng và cảnh khớp lại. Bước 3 vẫn ngắn hơn bước 1 theo ước lượng thoại. Chỉ dẫn dựng hiện tại chưa dành thêm đủ thời gian cho đoạn “rối rồi lành”. |
| 6. Chẩn đoán trước khi tháo góc | **Đã sửa** | **B50–B51.** Lời đọc yêu cầu nhìn cả sáu mặt, xác nhận bảy góc đúng và góc thứ tám đúng chỗ nhưng sai chiều. Tháo lắp chỉ xuất hiện sau điều kiện đó. |

| Chỗ cần chỉnh thêm ở lượt 1 | Trạng thái | Khối mới và nhận xét |
|---|---|---|
| Lời hứa, điểm khác biệt, mốc nhảy và phạm vi bài 3x3 | **Sửa chưa đủ** | **B01–B03, B11, B53.** Lời hứa xong khoảng **0:12**, B03 nói ngay cách xáo cùng. B53 đã giới hạn sáu công thức trong bài của kênh. B03 vẫn thiếu mốc cho khối rối và B11 chỉ mốc nhảy làm mất phần nhập môn. |
| Các câu nói quá phạm vi nguồn | **Sửa chưa đủ** | **B04, B30, B34, B39–B41.** B30 đã nói “khối mẫu”, B34 đã bỏ nhận định về người mới. B04 vẫn hứa mặt trắng sẽ rối với mọi người. B39 đã bớt tuyệt đối nhưng nên nói rõ đổi hướng cầm hoặc dừng giữa lượt làm sai chuỗi nước. |
| Mốc nhìn và hướng xoay | **Sửa chưa đủ** | **B06–B08, B11, B13, B40.** Đã có mốc nhìn mặt trước, giữ cách cầm khi xáo, trả khối về sau khi nghiêng và giữ hướng ở bước 3. B06 vẫn dễ khiến người mới tìm một mặt trắng và một mặt vàng đã liền màu, rồi hiểu lệnh cấm lật là có hiệu lực trước khi chọn mốc. |
| Phạm vi hai tỷ lệ | **Sửa chưa đủ** | **B25, B34.** Đã thêm “xáo ngẫu nhiên”. Nên nói rõ “trong các lượt xáo máy kiểm”. Lượt chạy này dùng 11 nước R/U/F và hướng cầm ngẫu nhiên, nên hai tỷ lệ mô tả phép thử đó. |
| Hai màu dùng để so, bốn nấc và đính chính F10 | **Sửa chưa đủ** | **B30–B38.** Đã phân biệt màu ngoài vàng và ngoài trắng, tính nấc đang cầm, ưu tiên nấc đủ bốn và dặn kiểm lại cả bốn nấc. B31 đã bỏ vế sai về hướng góc. **[F10] trong hồ sơ G1 vẫn còn vế sai**, dù kịch bản đã ghi chú đính chính. |
| Nhịp đọc và đếm lượt | **Đã sửa** | **B19–B24, B42–B47.** Ba hướng trắng có ba nhịp rõ, các chuỗi mở bằng “lượt một”, B47 phân biệt “lượt hai của góc cuối”. Cách gọi vị trí đã rõ ở các lệnh thao tác. |

| Phản biện lượt 1 | Trạng thái | Khối mới và nhận xét |
|---|---|---|
| Khác biệt | **Sửa chưa đủ** | **B03, B11, B13–B17.** Điểm khác của đường xáo cùng đã rõ. Đường khối rối vẫn bỏ qua kiến thức cần để tự làm. |
| Sức nặng | **Đã sửa** | **B30.** Lỗi cụ thể của lượt 1 đã hết. X1 thực sự gặp ca được giới thiệu bằng câu “Khối mẫu sắp gặp một chỗ nhìn qua dễ tưởng khối hỏng.” |
| Đáng gửi | **Sửa chưa đủ** | **B07–B08, B13, B22–B24, B52.** Câu về góc đứng yên vẫn đáng kể lại, có thêm bảng để chụp. Bộ đếm giúp theo kịp năm lượt, nhưng hai đoạn dễ lướt vẫn hiện diện. |

## 2. Lỗi còn lại và lỗi phát sinh, xếp nặng trước

### 4 lỗi nặng

1. **B03, B11, B14, B18–B21 · Đường tắt bỏ qua tên nước và Vòng nhỏ ·** Người mới nghe B11 rồi nhảy thẳng đến Góc mốc sẽ bỏ B07–B09. Đến B19 họ được giao làm một, ba hoặc năm lượt, nhưng phải đợi tới B21 mới nghe bốn nước trong công thức mẫu ba lượt. Cho người mới xem phần Làm quen rồi **chỉ bỏ đoạn Xáo khối**. Hiện lại bốn nước Vòng nhỏ ở B18–B19, trước khi giao số lượt.
2. **B16–B17, B30–B48 · Nhánh “khối xếp màu khác” vẫn mặc định vàng đối diện trắng ·** B16 dạy cách tìm cặp đối diện, nhưng bước 2 và 3 tiếp tục bảo tìm ô vàng. Nếu màu đối diện với trắng là màu khác, người xem sẽ tìm sai nhóm góc. Thêm một câu ở B16: “Từ đây, video gọi màu đối diện với trắng là vàng. Nếu khối bạn dùng màu khác ở mặt đối diện, hãy tìm màu đó mỗi khi nghe ‘vàng’.”
3. **B18–B20, B25–B29 · Kiểm tra xong bước 1 xuất hiện sau lệnh tìm và gỡ góc ·** Tôi đã chạy một ca **đủ bốn ô trắng ở đáy nhưng hàng bên lệch**, và bộ giải vẫn phải kéo góc lên. Ở ca tầng trắng **đã hoàn chỉnh**, người xem cần được chuyển thẳng sang bước 2 ngay từ B18. Đưa cả hai dấu hiệu của B29 lên đầu bước, rồi dùng lại sau mỗi lượt đặt góc. B25 nên gọi đích danh cả tình huống “đáy trắng hết nhưng hai ô dưới ở một mặt bên khác màu”.
4. **B44–B49 · Cao trào chưa được ưu tiên thời gian theo mục 0 ·** `estimate-timing --dry` cho bước 1 **124,6 giây**, bước 3 **108,7 giây**, riêng B44–B49 khoảng **53 giây** trước phần lặng dựng. Chuyển thời gian từ đoạn đọc lặp B22–B24 sang các nhịp nhìn đáy rối, giữ tay và nhìn đáy khớp lại. Ghi thời lượng cho từng nhịp. Toàn bài đã **9:29,7** trước phần lặng chèn, chỉ còn **24,3 giây** tới trần +10%. Nếu cộng riêng 12 giây ở B09 và 1,5 giây cho mỗi nước xáo ở B11–B12, đã vượt trần. Cần tính lại phần hình chạy cùng lời và phần thực sự chèn thêm.

### Các chỉnh sửa còn lại

- **B04 · Lời báo cao trào bao quát cả khối bỏ qua Vòng dưới ·** Đã kiểm được ca cần **0 lượt**. Đổi thành “Gần cuối, trên khối mẫu, mặt trắng vừa làm xong sẽ rối tung.” [F11]
- **B14, B17 · Điểm vào của người nhảy chương mở bằng “Góc đứng yên ấy” ·** Đặt lời chọn góc cho khối rối ngay đầu chương. Sau đó mới nối về góc đứng yên của X1. Sửa câu “Hai màu ngoài trắng của nó là màu hai mặt nó đang nằm” thành “Hai ô màu bên của góc mốc cho biết màu của hai mặt bên”.
- **B31 · [F10] của hồ sơ vẫn nói “không vặn góc nào” ·** Máy cho thấy ba góc chuyển chỗ đều đổi hướng ô vàng. Giữ lời đọc hiện tại. Ghi đính chính ở nguồn [F10]: Đổi góc giữ nguyên một góc, chuyển vòng ba góc còn lại và lặp ba lượt thì khối về như cũ.
- **B32, B34, B36 · Ranh giới giữa luật chung và diễn biến mẫu còn mờ ·** Ở B34 nói “Nếu cả bốn nấc đều thiếu nấc có một góc đúng **và** thiếu nấc có bốn góc đúng…”. Sau lượt thoát, chỉ người xem quay lại luật B32. Mở B36 bằng “Với khối mẫu, ngay nấc đang cầm chỉ có một góc đúng”.
- **B19, B34 · Hai câu dễ vấp khi thu ·** Tách câu 25 âm tiết ở B19 sau “chỗ của nó”. Ở B34, tách “Nhìn qua dễ tưởng khối hỏng” khỏi câu tỷ lệ. Giữ phạm vi thử máy ngay trong câu tỷ lệ ở B25 và B34. [F12]
- **B15, B29, B38, B49 · Hình kiểm tra và chữ cần dễ dùng trên điện thoại ·** Đổi chữ B15 thành “Góc mốc như ghế đầu tiên”. Ở B49, giữ một nhịp kiểm tra đủ sáu mặt trước khi khối xoay ăn mừng. Điều này giúp người giải khối rối tự đối chiếu kết quả.

**Đối chiếu máy.** Cả hai lệnh X1 và JSON khớp **82 nước xoay mặt, chia 40 / 16 / 26, cùng 3 lần xoay cả khối**. B33 thêm bốn nước `U` thử nấc rồi trở về trạng thái cũ. Lưới B12, góc mốc B13, các góc trắng B20–B28, dãy `0–2–0–2` ở B33, góc vàng đỏ–xanh lá ở B36 và hai góc bước 3 đều khớp. B46 là `U`, B48 là `U'`. Phép thử **20.000 lượt, hạt 3** có **0 lần lỗi**, **6.610 lượt kẹt bước 1 (33,0%)** và **3.392 lượt gặp ca không có nấc một góc đúng (17,0%)**. Kiểm trùng lời bản 53 khối với cả ba phụ đề cho **0 chuỗi trùng từ 8 âm tiết**. Bản soát này chỉ đọc, không thay đổi tệp hay trạng thái G2.

## 3. Ba câu phản biện mục 7.3

- **Khác biệt.** B03 nói “Xáo cùng video chín nước, khối trong tay sẽ giống hệt khối trên màn hình, rồi giải cùng từng nước.” Người đã xem đối thủ có thể dùng chính khối còn nguyên màu, cùng sơ đồ màu, để theo từng nước và tự kiểm ở cuối bước. B13 cho họ thấy vì sao góc mốc có sẵn. Với người đang cầm khối rối, lời “bước nào cũng dạy đủ các trường hợp” còn phụ thuộc vào ba chỗ chỉ đường cần sửa.
- **Sức nặng.** Câu dễ bị bắt bẻ nhất là B04: “Gần cuối, sẽ có lúc mặt trắng bạn vừa làm xong rối tung.” [F11] và X1 đỡ được cảnh này **khi có góc cần xoay**. B39 đã thừa nhận có khối ngửa đủ bốn ô vàng ngay từ đầu bước. Gắn lời báo ở B04 với X1 là đủ.
- **Đáng gửi.** Một bạn 16 tuổi có thể kể: “Xáo chín nước mà có một góc không hề nhúc nhích.” Câu đó có hình chứng minh ở B13 và lời giải thích ngay sau. Điểm dễ lướt đầu tiên khoảng **0:57**, khi B07 bắt đầu gọi tên nước. Điểm thứ hai khoảng **4:05**, khi B23 bắt đầu đọc chuỗi năm lượt. Đây là mốc ước lượng từ lời đọc, trước khoảng lặng dựng.

**Mục 7.3: Làm lại.** Cần sửa các điểm chỉ đường để người mới cầm khối rối có thể đi hết bài, rồi cân lại thời lượng theo mục 0.

KẾT LUẬN: CẦN SỬA — 4 lỗi nặng

## Claude xử lý lượt 2 (18/12/2026)

Bản 3 có 54 khối. Ước lượng 09:48, lệch +9,0% so với mục tiêu. Câu dài nhất 25 âm tiết. Kiểm trùng lời với 3 video đối thủ: 0 chuỗi.

**4 lỗi nặng — đã sửa cả 4:**
1. **Người cầm khối rối sẵn đi lạc.**
   - B03 bảo người có khối rối xem phần Làm quen, chỉ bỏ đoạn xáo.
   - B11 mở bằng câu "Khối đã rối thì nhảy tới chương góc mốc".
   - B20 đọc lại bốn nước vòng nhỏ trước khi giao số lượt 1 · 3 · 5.
2. **Khối xếp màu khác.** B17 thêm câu "Video nói vàng, bạn hiểu là màu đối diện trắng".
3. **Dấu hiệu xong bước 1.**
   - B18 nêu hai dấu hiệu ngay đầu bước, kèm câu "Khối đã như vậy thì sang thẳng bước hai".
   - B21 dặn xem lại hai dấu hiệu sau mỗi góc.
   - B26 gọi đích danh ca "đáy trắng hết mà một mặt bên có hai ô dưới khác màu".
4. **Thời lượng cao trào.**
   - B45–B50 ghi rõ từng khoảng lặng chèn khi dựng.
   - Thêm mục "Ngân sách thời lượng": lời đọc theo công cụ, khoảng lặng chèn, hiệu chỉnh theo số đo thật ep32 (giọng thật chậm hơn công thức ~9,5%).
   - Dự báo video thật khoảng 11 phút. Cao trào dài khoảng 1 phút, dài nhất trong các khoảnh khắc riêng lẻ.

**Điểm phụ — đã sửa:**
- B04: "Gần cuối, khối mẫu sẽ có lúc mặt trắng vừa làm xong rối tung."
- Chương Góc mốc:
  - mở bằng lời cho khối rối (B14), rồi mới nói góc mốc của khối mẫu (B15);
  - viết "Hai ô màu bên của nó cho biết màu hai mặt bên nó đang nằm".
- B06: "Chọn xong góc mốc thì chỉ xoay cả khối sang ngang, không lật ngược nữa."
- B09: đoạn sáu lượt chỉ để xem ("Muốn thử thì làm đủ sáu lượt, cho khối về nguyên màu trước khi xáo"), tua nhanh cùng lời, không chèn 12 giây.
- B16: chữ trên màn hình "Góc mốc như ghế đầu tiên".
- B19 và B26: tách các câu dài.
- B27, B35: "Máy xáo thử ngẫu nhiên thì cứ khoảng ba/sáu khối có một khối…".
- B35–B36:
  - "Không có nấc một góc, cũng không có nấc đủ bốn";
  - "… rồi quay lại luật trên".
- B37 mở bằng "Với khối mẫu, ngay nấc đang cầm chỉ có một góc đúng".
- B40 và B49:
  - thêm "nếu các mặt chưa khớp / chưa liền màu";
  - B40 nói hậu quả "chuỗi nước lệch đi, mặt trắng không tự lành được".
- B45: "chỉ còn một ô trắng". Máy kiểm: sau 4 lượt vòng dưới, mặt dưới còn đúng 1 ô trắng.
- B50: nhịp kiểm đủ 6 mặt (~3 giây) trước khi ăn mừng.

**Không làm theo:** không có điểm nào.

---

# Soát kịch bản ep44 — lượt 3 (nguyên văn câu trả lời của ChatGPT, 18/12/2026)

> Kết nối: codex (ChatGPT) — model gpt-6.2-sol, chỉ đọc. Soát bản 3 (54 khối).

Bản 3 đã sửa cả bốn điểm cụ thể của lượt 2. Hai bộ mô phỏng đều xác nhận lời giải mẫu X1. Còn **3 lỗi nặng** cần xử lý trước khi trình G2. Lượt soát chỉ đọc, không tạo hay sửa tệp và không duyệt G2.

## 1. Kiểm lại bốn lỗi của lượt 2

| Điểm | Kết quả | Đối chiếu |
|---|---|---|
| Đường đi của người cầm khối rối sẵn | **ĐÃ SỬA** | **B03** yêu cầu xem phần Làm quen rồi bỏ đoạn xáo. **B11** chỉ đúng chương Góc mốc. **B14** mở bằng cách chọn mốc cho khối rối. **B20** đọc đủ bốn nước Vòng nhỏ trước khi giao số lượt. |
| Khối xếp màu khác | **ĐÃ SỬA** | **B17** nói rõ “Video nói vàng, bạn hiểu là màu đối diện trắng.” |
| Dấu hiệu xong bước 1 | **ĐÃ SỬA** | **B18** nêu cả hai dấu hiệu và cho sang thẳng bước 2 nếu đã đủ. **B21** nhắc kiểm lại sau mỗi góc. **B26** gọi đúng ca đáy trắng hết mà hàng dưới của một mặt bên vẫn lệch. |
| Thời lượng cao trào | **ĐÃ SỬA** | **B45–B50** có khoảng 56 giây thoại và 10 giây nhìn khối hoặc nghỉ. Khoảng 66 giây này dài hơn các khoảnh khắc riêng lẻ khác được đối chiếu trong ngân sách. **Mục 0 đạt** về phân bổ cho cao trào. Tổng thời lượng vẫn lệch mục tiêu, như nêu dưới đây. |

## 2. Soát mới toàn bản

### Lỗi nặng

1. **B17, B41–B46 · Lệnh giữ góc mốc ở tầng dưới mâu thuẫn với Vòng dưới ·** Câu “Từ giờ giữ góc mốc ở tầng dưới” có hiệu lực suốt bài. Máy cho thấy ngay trên X1, nước “phải xuống” đầu lượt hai ở **B44** đưa góc mốc lên tầng trên. Người làm đúng có thể tưởng mình sai và dừng giữa lượt. Sửa **B17** thành “Dùng góc này làm mốc màu khi xếp tầng trắng. Từ đây chỉ xoay ngang cả khối.” Ở **B41**, nhắc các góc trắng có thể tạm rời tầng dưới và phải làm trọn bốn nước. [F11]

2. **B26–B27 · Đã gọi tên ca kẹt nhưng chưa chỉ cách chọn đúng góc để kéo lên ·** Khi đáy trắng hết mà hai ô bên lệch màu, câu “đưa góc kẹt về dưới, trước, bên phải” chưa cho người mới biết chọn ô nào trong hai ô. Nếu kéo nhầm góc đã đúng, người xem có thể đặt lại chính góc đó rồi trở về chỗ kẹt. Thêm “So hai màu bên với màu hai mặt đã xác định từ góc mốc. Chọn góc có ô trắng quay sai hướng hoặc có màu bên sai mặt.” Hình phụ nên chỉ rõ viên cần kéo trong ca đáy trắng hết. [Lời giải X1, luật bước 1]

3. **B11–B12, B45–B54 · Tổng thời lượng dựng vượt mục tiêu đang ghi ·** `estimate-timing --dry` cho **9:48,6**. Cộng khoảng **24 giây** chèn đã thành **10:13**, vượt mốc **9:54** tương ứng +10% trong bảng tự kiểm. Hiệu chỉnh theo ep32 cho khoảng **11:09**. Ngân sách cũng chưa nói rõ bảng **B53** giữ 8 giây và màn hình kết **B54** giữ khoảng 15 giây chồng lên lời đọc bao nhiêu. Mục 1 của luật video dài lấy thời lượng theo brief, còn brief cho chốt lại ở G2. Cần tính đủ phần hình giữ thêm, rồi rút phần lặp ngoài cao trào hoặc trình rõ thời lượng mục tiêu mới để chủ kênh quyết ở G2. [Luật video dài, mục 1](C:/Users/Public/Project/YouTube_Project/formats/video_dai/rules.md)

### Chỉnh nhỏ

- **B06–B07 · Mốc nhìn được nói sau khi đã gọi một số nước ·** Đưa “Mọi hướng đều tính từ mặt đang quay về phía bạn” lên đầu B07. Cho thấy cả mặt phải đang xoay khi đọc “phải lên”. Ở B06, dùng “Ta sẽ xếp trắng ở dưới” để người cầm khối rối khỏi đi tìm một mặt trắng đã hoàn chỉnh.
- **B09 · “Cho khối về nguyên màu” dễ bị hiểu là Vòng nhỏ giải được khối rối ·** Đọc “Sáu lượt đưa khối về đúng trạng thái lúc bắt đầu. Nếu đang chuẩn bị xáo cùng video, hãy thử từ khối nguyên màu.” [F10]
- **B12, B19–B20 · Cần khóa điểm nhìn và tách các nhịp thao tác ·** B12 thêm “đọc từ trái sang phải”. B19 nhắc so theo màu đã xác định từ góc mốc. B20 ngắt sau mỗi hướng và gọi đủ “ô trắng ngửa lên” ở nhịp thứ hai.
- **B31–B32, B39 · Cách so màu và câu “đứng yên” dễ bị hiểu theo từng ô hoặc từng nước ·** B31 và B39 nói “cùng một cặp màu, dù hai ô đang quay hướng nào”. B32 nói “Sau một lượt, góc trên, trước, bên phải trở về nguyên vị trí và hướng.” Máy xác nhận ba góc còn lại đổi cả vị trí lẫn hướng ô vàng. Vế “không vặn góc nào” trong **[F10] của hồ sơ G1** cần đính chính. Lời đọc hiện đã bỏ vế sai.
- **B33–B36 · Người xem có thể đếm nấc đang cầm rồi xoay thêm bốn lần để kiểm ·** Đọc “Kiểm nấc đang cầm trước, rồi xoay thêm ba lần, mỗi lần một nấc.” Sau lượt thoát ở B36, nói thẳng “Kiểm lại bốn nấc” thay cho “quay lại luật trên”. [Lời giải X1]
- **B40, B45, B49–B50 · Cần tách hình kiểm của X1 khỏi khối trên tay người xem ·** B40 gọi đích danh hai lỗi: đổi hướng cầm giữa các góc và dừng giữa bốn nước. B45 mở bằng “Nhìn đáy khối mẫu”. B49 nhắc người có khối khác tự xoay tầng trên đến khi hàng bên khớp. B50 chốt “Nếu cả sáu mặt đã liền màu, bạn giải xong rồi.” [F11, Lời giải X1]
- **B51–B52 · Câu chẩn đoán khẳng định quá chắc về lịch sử của một viên ·** [F13] xác nhận trạng thái chỉ một góc bị vặn không thể sửa bằng các nước xoay hợp lệ. Dùng “Khối đang ở trạng thái lệch một góc.” Với tỷ lệ một phần ba, nói rõ “nếu mọi cách lắp đều có cơ hội như nhau”.
- **B09, B32 · Chữ màn hình vượt giới hạn tự đặt là 7 từ ·** Rút thành “6 lượt về như cũ” và “3 góc đổi chỗ”.

### Dữ kiện, lời hứa và luật kênh

Tôi chạy `giai_2x2.js`, phát lại từng mốc bằng `rubik.cjs` và đối chiếu bộ kiểm độc lập với `loi_giai_x1.json`. Kết quả khớp **82 nước xoay mặt**, chia **40 / 16 / 26**, cùng **3 lần xoay cả khối**. B34 thêm bốn nước thử rồi trở về nấc cũ.

| Khối | Kết quả máy |
|---|---|
| **B12** | Mặt trước có hàng trên **đỏ, xanh lá** và hàng dưới **xanh lá, xanh dương**. |
| **B21–B29** | Đúng **3 lượt** khi trắng ngửa, **5 lượt** khi trắng nhìn ra trước, **1 lượt** kéo góc kẹt lên, rồi **1 lượt** đặt xuống khi trắng nhìn phải. |
| **B34, B37** | Đúng **0 · 2 · 0 · 2**. Sau lượt Đổi góc đầu tiên, chỉ góc vàng–đỏ–xanh lá ở trên, trước, bên trái đúng chỗ. |
| **B43–B49** | Hai góc trái đã ngửa vàng. Sau **4 lượt**, đáy còn **1 ô trắng**. Xoay trên sang trái, làm **2 lượt**, đáy đủ **4 ô trắng**. Nước cuối **trên sang phải** mới khớp đủ sáu mặt. |

Hai tỷ lệ đọc ở **B27** và **B35** khớp [F12]. Chạy lại 20.000 lần xáo cho **33,0%** gặp kẹt bước 1 và **17,0%** gặp ca không có nấc đúng một góc. Các tên và số công thức ở **B02, B10, B53–B54** khớp [F14] trong phạm vi bài 3x3 của kênh.

**Lời hứa trước giây 15 đạt.** B02 kết thúc khoảng **0:12** theo công cụ, khoảng **0:13** nếu áp hiệu chỉnh từ ep32. B02 hứa tự giải 2x2, B50 trả lời hứa bằng sáu mặt liền màu, B53 cho bảng công thức để làm lại. B54 nối sang bài 3x3 theo brief.

**Mục 7.2 đạt.** Có đủ **Ý mang về**, **Vì sao** và **So sánh đời thường**. B16 dùng bàn tròn để giải thích việc chọn mốc. Phần “Vì sao” giữ **4 + 2 lượt** trong phạm vi X1.

## 3. Ba câu phản biện theo mục 7.3

- **Khác biệt.** B03 nói “Xáo cùng video chín nước, khối trong tay sẽ giống hệt khối trên màn hình, rồi giải cùng từng nước.” Người đã xem đối thủ vẫn có lý do làm hết bài nếu khối nguyên màu cùng sơ đồ. Họ có thể theo từng nước và kiểm lại ở B30, B39, B50. B13 còn cho thấy vì sao góc mốc đứng yên.
- **Sức nặng.** Câu bị bắt bẻ đầu tiên là B17, “Từ giờ giữ góc mốc ở tầng dưới”. [F1] và [F8] đỡ được việc **chọn** góc làm mốc. [F11] và chính X1 cho thấy góc ấy có thể lên tầng trên giữa một lượt Vòng dưới. Câu hiện tại vượt quá phạm vi nguồn.
- **Đáng gửi.** Một bạn 16 tuổi có thể kể lại câu ở B13, “Suốt chín nước vừa rồi, nó không hề nhúc nhích.” Điểm dễ lướt đầu tiên vào khoảng **giây 57–62**, lúc B07 bắt đầu gọi tên nước. Điểm thứ hai khoảng **phút 4:16–4:40**, lúc B23 bắt đầu chuỗi năm lượt, tùy nhịp đọc và khoảng lặng khi xáo.

Mục 7.3: Làm lại

KẾT LUẬN: CẦN SỬA — 3 lỗi nặng

## Claude xử lý lượt 3 (18/12/2026)

Bản 4 vẫn 54 khối, 2.038 âm tiết. Ước lượng lời đọc 09:50 (+9,3%). Câu dài nhất 25 âm tiết. Trùng lời với 3 video đối thủ: 0 chuỗi.

**3 lỗi nặng:**
1. **Câu "giữ góc mốc ở tầng dưới" (B17) — đã sửa.**
   - Bỏ câu này. Lệnh "chỉ xoay ngang, không lật" đã có ở B06.
   - B41 thêm: "Giữa lượt, góc trắng tạm rời tầng dưới là bình thường." Hình cho thấy một góc nhấc lên rồi về chỗ.
2. **Chọn góc kẹt (B27) — đã sửa.**
   - Câu mới: "tìm góc dưới bị sai. Ô trắng không úp xuống, hoặc hai màu bên lệch màu hai mặt theo góc mốc."
   - Hình phụ có hai ô. Góc mốc viền vàng để so màu.
   - Kéo nhầm cũng không lặp mãi: góc đang chiếm chỗ bị đẩy lên tầng trên, rồi được đặt ở lượt sau.
3. **Tổng thời lượng — đã tính đủ, đưa chủ kênh quyết.**
   - Mục "Ngân sách thời lượng" giờ tính cả thời gian giữ hình: bảng ở B53, màn hình kết ở B54. Thời gian thêm khi dựng tổng ~31 giây.
   - Dự báo ~11 phút 15 giây.
   - Đề nghị chủ kênh chốt mục tiêu mới ~11 phút ở G2 (brief ghi "chốt thật ở G2").
   - Để bù cho chữ mới thêm, đã cắt các ý trùng: B05 không lặp "tám viên"; B03 gọn hơn; B23 gọn hơn; bỏ ý "một phần ba số cách lắp" ở B52.

**Điểm phụ — đã sửa:**
- B06: "Ta sẽ xếp trắng ở dưới, vàng ở trên."
- B07: "Tên các nước, luôn nhìn từ mặt trước:" đặt ở đầu.
- B09:
  - "khối về y như lúc bắt đầu. Muốn thử thì thử trên khối nguyên màu, trước khi xáo";
  - chữ trên màn hình "6 lượt về như cũ".
- B12: "đọc từ trái sang phải".
- B20: gọi đủ "Ô trắng nhìn sang phải / Ô trắng ngửa lên / Ô trắng nhìn về phía bạn".
- B31: "trùng cặp màu ngoài trắng của góc bên dưới".
- B32:
  - "Sau một lượt, góc trên, trước, bên phải vẫn nằm nguyên chỗ cũ";
  - chữ trên màn hình "3 góc đổi chỗ".
- B33: "Đếm góc đúng ở nấc đang cầm, rồi xoay tầng trên từng nấc, đếm thêm ba lần."
- B36: "rồi kiểm lại bốn nấc".
- B45: "Giờ nhìn đáy khối mẫu mà xem".
- B50: "Khối của bạn cũng thế?"
- B51: "Không cách xoay nào sửa được: khối đang lệch đúng một góc."

**Không làm theo:**
- B19 (nhắc so màu theo góc mốc): không thêm. Câu đã dài. Cách dùng màu theo góc mốc đã dạy ở B14–B15 và nhắc lại ở B27.
- B40 (gọi đích danh hai lỗi): không thêm. B41 ngay sau đã nêu hai luật, và "quên một luật" ở B40 trỏ thẳng vào đó.

---

# Soát kịch bản ep44 — lượt 4 (nguyên văn câu trả lời của ChatGPT, 18/12/2026)

> Kết nối: codex (ChatGPT) — model gpt-6.2-sol, chỉ đọc. Soát bản 4 (54 khối).

Bản 4 còn **1 lỗi nặng ở B33**. Người xem có thể đếm đúng cả bốn nấc rồi làm Đổi góc ở sai nấc. Tôi soát 54 khối và chạy Node ở chế độ chỉ đọc. Trạng thái G2 vẫn là bản nháp.

## 1. Kiểm ba điểm của lượt 3

1. **CHƯA bỏ cả hai câu theo yêu cầu rà lại · B17, B41.** B17 đã bỏ lệnh giữ góc mốc ở tầng dưới. B41 vẫn đọc “Giữa lượt, góc trắng tạm rời tầng dưới là bình thường.” Câu này đúng. Trên X1, nước `R'` đầu lượt hai ở B44 đưa góc mốc lên tầng trên, rồi `R` đưa nó xuống. Ngoài Vòng dưới, các góc trắng khác cũng có lúc lên tầng trên trong B22, B24 và B36–B38. Góc mốc vẫn ở tầng dưới suốt các đoạn đó. Bản 4 không còn lệnh nào mâu thuẫn với những nước này. Có thể rút B41 thành “Đáy có thể rối giữa lượt. Cứ làm đủ bốn nước.”
2. **ĐÃ SỬA · B26–B27.** Tôi thử 20.000 khối xáo ngẫu nhiên, duyệt mọi lựa chọn góc mốc sẵn có sau khi đặt trắng xuống, mọi thứ tự đặt góc trắng và mọi cách chọn góc sai theo B27. Có **7.276 khối** gặp kẹt ở ít nhất một nhánh, gồm **303 khối** có ca đáy trắng hết nhưng hàng bên lệch. Cả **65.213 nhánh** hoàn tất bước 1. Luật dừng được vì kéo một góc sai không lấy mất góc đã đúng, còn mỗi lần đặt từ tầng trên làm tăng số góc đúng. Ghi chú của Claude rằng kéo nhầm cũng sẽ thoát cần sửa: kéo một góc đã đúng rồi đặt lại chính nó có thể đưa khối về nguyên chỗ kẹt.
3. **ĐÃ SỬA · B11–B12, B45–B54.** Ngân sách đã tính khoảng lặng, nhịp kiểm sáu mặt và phần giữ hình vượt lời đọc ở B53–B54. Các khoản liệt kê cộng khoảng **30 giây**. Hiệu chỉnh 590,4 giây theo ep32 rồi cộng phần dựng ra khoảng **676 giây, tức 11:16**. Mức công bố **11:15** khớp với độ chính xác của dự báo. Mục thời lượng đã trình rõ mức mới để chủ kênh quyết ở G2, đúng brief mục 8 và luật video dài mục 1.

## 2. Soát mới toàn bản

### Lỗi nặng

- **B33 · Thiếu lệnh xoay tầng trên trở lại nấc có đúng một góc ·** Máy tái hiện dãy **1 → 2 → 1 → 0** trên một khối đã xong tầng trắng. Nếu người xem đếm đủ rồi giữ tầng trên ở nấc cuối và làm Đổi góc, hai lượt cho **0 → 2 → 0 góc đúng**. Thêm lời đọc: “Nếu có nấc đúng một góc, xoay **tầng trên** trở lại nấc đó. Sau đó mới xoay **cả khối** để đưa góc đúng lên trên, trước, bên phải.” Thêm cùng chỉ dẫn vào sơ đồ B33. X1 ở B34–B38 đi đúng đường riêng nên không bộc lộ lỗi này.

### Chỉnh nhỏ

- **B07 · “Cột” có thể khiến người mới đẩy một dải ô thay vì xoay cả mặt bên ·** Đọc “xoay mặt phải sao cho hai ô phía trước đi lên”. Ghi rõ tám nhịp dừng một giây chạy trong lời đọc hay được chèn thêm. Ngân sách hiện tính chúng chạy trong lời.
- **B19 · Màu mặt đích dễ bị hiểu là màu đang thấy trên mặt còn rối ·** Thay “giữa hai mặt mang hai màu ấy” bằng “giữa hai mặt đã định màu theo góc mốc”. Claude từng bỏ lời nhắc này vì câu dài. Có thể thay cụm cũ ngay trong câu.
- **B20 · Một câu chứa cả đổi hướng cầm lẫn bốn nước ·** Tách sau “trên, trước, bên phải”. Bắt đầu nhịp kế bằng “Giờ làm Vòng nhỏ.”
- **B32 · “Vẫn nằm nguyên chỗ cũ” dễ gợi ý góc đứng yên ở từng nước ·** Đọc “Hết tám nước, góc trên, trước, bên phải trở về đúng chỗ và đúng chiều.” Máy xác nhận ba góc trên còn lại đổi cả vị trí lẫn hướng. Vế “không vặn góc nào” trong [F10] của hồ sơ G1 cần đính chính. Thoại bản 4 đã tránh vế sai.
- **B40–B41 · Hai lỗi thao tác nằm sau câu cảnh báo chung ·** Claude giữ “quên một luật” vì B41 đọc ngay hai luật. Cách đó dùng được. Có thể làm lời báo cụ thể hơn bằng câu “Giữ nguyên hướng cầm và làm đủ bốn nước mỗi lượt.”
- **B51–B52 · Dấu hiệu một góc sai chiều chỉ có ích khi nhìn thấy đúng trạng thái đó ·** Thử vặn riêng một góc trên khối đã giải rồi làm Vòng dưới theo hướng dẫn. Máy cho bốn ô vàng ngửa nhưng đáy chỉ còn một ô trắng. Mở B51 bằng “Nếu bạn thấy bảy góc đều đúng…” để người xem hiểu đây là dấu hiệu xác nhận, không phải hình cuối mà mọi khối lắp sai đều hiện ra.

**Dữ kiện và luật kênh.** Node xác nhận X1 khớp JSON: **82 nước xoay mặt** chia **40 / 16 / 26**, cộng **3 lần xoay cả khối**. B34 thêm bốn nước thử `U` và trở về đúng nấc cũ. Lưới B12, góc mốc B13, các lượt ở B21–B29, dãy **0–2–0–2** và đoạn **4 lượt → `U` → 2 lượt → `U'`** đều khớp. Hai tỷ lệ đọc ở B27 và B35 lần lượt là **32,9%** và **17,0%** khi chạy lại bộ giải, phù hợp [F12]. Các câu về cấu tạo, ba công thức và trường hợp một góc bị vặn khớp [F1], [F8], [F13] và [F14] trong phạm vi bài của kênh.

**Lời hứa và trọng tâm.** B01–B02 có 43 âm tiết. Lời hứa kết thúc khoảng **0:12–0:13** theo nhịp dự kiến. B01–B02 mở bằng ba công thức xếp góc để tự giải 2x2. B50 trả lời bằng sáu mặt liền màu. B53 gom đúng ba công thức, rồi B54 nối sang bài 3x3.

**Luật kênh mục 0 và 7.2 đều đạt.** B45–B50 là một cao trào liền mạch khoảng **66 giây**, dài nhất trong các khoảnh khắc riêng lẻ. Bản tự chấm có đủ phần ba giây đầu, đoạn muốn lướt và chi tiết đáng gửi. Mục 7.2 có đủ **Ý mang về**, **Vì sao** và **So sánh đời thường**. Ví dụ bàn tròn ở B16 làm rõ vai trò của góc mốc. Phần “Vì sao” giới hạn **4 + 2 lượt** ở khối mẫu.

## 3. Ba câu phản biện mục 7.3

- **Khác biệt.** B03 nói “Xáo cùng video chín nước cho khối giống hệt trên màn hình, rồi giải cùng từng nước.” Với khối nguyên màu cùng sơ đồ, người đã xem đối thủ có lý do xem hết để làm cùng và đối chiếu ở B30, B39, B50.
- **Sức nặng.** Câu dễ bị bắt bẻ nhất là B33: “Nấc nào đúng một góc thì xoay cả khối đưa nó về trên, trước, bên phải, rồi làm đổi góc.” Lời giải X1 và bộ giải chỉ đỡ được lệnh này **sau khi tầng trên đã trở lại nấc có đúng một góc**.
- **Đáng gửi.** B13 có câu “Suốt chín nước vừa rồi, nó không hề nhúc nhích.” Một bạn 16 tuổi có thể kể lại ngay vì hình cho thấy góc nào đứng yên và vì sao. Điểm dễ lướt đầu tiên khoảng **0:55–1:00**, khi B07 bắt đầu gọi tên nước. Điểm kế tiếp khoảng **4:20–4:45**, khi B23 mở chuỗi năm lượt Vòng nhỏ. Đây là mốc ước lượng theo nhịp đọc và dựng.

Mục 7.3: Làm lại

KẾT LUẬN: CẦN SỬA — 1 lỗi nặng

## Claude xử lý lượt 4 (18/12/2026)

Bản 5: 54 khối, 2.042 âm tiết. Ước lượng lời đọc 09:52 (+9,7%). Câu dài nhất 22 âm tiết. Trùng lời với 3 video đối thủ: 0 chuỗi.

**Lỗi nặng B33 — đã sửa.**
- Câu mới: "Gặp nấc đủ bốn góc thì dừng, xong bước. Gặp nấc đúng một góc thì dừng xoay tầng trên ngay ở nấc đó. Rồi xoay cả khối đưa góc đúng về trên, trước, bên phải, và làm đổi góc."
- Sơ đồ có biển dừng.
- Luật này khớp bộ giải (`giai_2x2.js` dòng 138–154): bộ giải đứng ở nấc có đúng một góc rồi mới xoay cả khối. Nấc nào có đúng một góc cũng dùng được: ba góc còn lại khi ấy luôn lệch theo một vòng ba, nên đổi góc một hoặc hai lượt là xong.

**Đính chính ghi chú của Claude ở lượt 3:**
- ChatGPT đúng. Kéo nhầm một góc **đã đúng** lên rồi đặt lại có thể đưa khối về chỗ kẹt cũ.
- Lời đọc B27 chỉ bảo kéo góc **bị sai**, nên không dính lỗi này. Câu "kéo nhầm cũng không lặp mãi" trong phần xử lý lượt 3 là sai.

**Điểm phụ — đã sửa:**
- B07:
  - "nửa bên phải / nửa bên trái" thay cho "cột";
  - ghi chú: mỗi nước chạy trong lúc đọc tên nó, không chèn thêm lặng (khớp ngân sách).
- B19: "giữa hai mặt mang hai màu ấy theo góc mốc".
- B20: tách câu, "Giờ làm vòng nhỏ: …".
- B32: "Hết tám nước, góc trên, trước, bên phải về đúng chỗ cũ, đúng chiều."
- B51: mở bằng "Nếu bạn thấy bảy góc đều đúng, …".

**Giữ nguyên:**
- B41: câu "Giữa lượt, góc trắng tạm rời tầng dưới là bình thường." ChatGPT xác nhận câu này đúng. Rút thành "Đáy có thể rối giữa lượt" sẽ báo trước cao trào B45.
- B40: ChatGPT xác nhận cách hiện tại dùng được.

Để bù chữ mới thêm, đã rút: B10 "Đã xem bài ba nhân ba của kênh?", B14 "lật khối cho ô trắng xuống dưới", B19 và B42 bỏ chữ thừa.

---

# Soát kịch bản ep44 — lượt 5 (nguyên văn câu trả lời của ChatGPT, 18/12/2026)

> Kết nối: codex (ChatGPT) — model gpt-6.2-sol, chỉ đọc. Soát bản 5 (54 khối).

## Lượt 5 — B33 ĐÃ SỬA

Tôi chạy Node theo đúng lời đọc B33 và B36 trên **20.000 khối xáo ngẫu nhiên đã xong tầng trắng**. Cả 20.000 khối đều xong bước 2. Trong đó, **3.388 khối** phải dùng lượt Đổi góc ở nấc không có góc nào đúng rồi kiểm lại.

Tôi kiểm thêm **đủ 24 hoán vị góc tầng trên**, theo cả hai chiều xoay và cả hai cách chọn nấc 0. Tất cả đều xong. Khi gặp đúng một góc, dừng ngay ở nấc đó rồi xoay cả khối là đủ. Tối đa hai lượt Đổi góc kể từ nấc một góc.

## Soát toàn bản

**0 lỗi nặng.** Chuỗi X1 khớp JSON: 82 nước xoay mặt và 3 lần xoay cả khối. B34 thêm bốn nước thử rồi về nấc đầu. Máy cũng xác nhận đáy còn một ô trắng ở B45, hồi phục ở B48 và đủ sáu mặt liền màu sau nước cuối ở B49.

Dự báo từ số liệu đã ghi ra khoảng **11 phút 18 giây**, khớp mức làm tròn **11 phút 20 giây** để chủ kênh chốt ở G2. Cao trào B45–B50 được dành khoảng 66 giây, phù hợp mục 0 của luật kênh. Bản có đủ ba dòng theo mục 7.2.

### Chỉnh nhỏ

- **B07.** Nói rõ “trái lên, trái xuống” và “dưới sang trái, dưới sang phải” ngay lúc chiếu mũi tên. Người mới sẽ nghe được đủ tên nước trước khi dùng ở B32 và B41.
- **B39.** Nhắc lại “cùng một cặp màu với góc trắng bên dưới, dù các ô quay hướng nào”. Câu này giúp người xem kiểm đúng vị trí trước khi sang bước 3.
- **B51.** Thêm “nhìn đủ sáu mặt” trước khi đếm bảy góc đúng. Người xem có thể xác nhận điều kiện trước khi làm theo B52.

## Mục 7.3

- **Khác biệt.** B03 nói “Xáo cùng video chín nước cho khối giống hệt trên màn hình, rồi giải cùng từng nước.” Người đã xem animvn hoặc Mind Factory vẫn có lý do xem hết. Họ có thể cầm khối cùng trạng thái với mẫu và tự đối chiếu ở cuối mỗi bước.
- **Sức nặng.** Câu cần kiểm đầu tiên là B35, “Máy xáo thử ngẫu nhiên thì cứ khoảng sáu khối có một khối như vậy.” F12 và lượt chạy này đều đỡ được câu đó. Máy gặp **16,94%** khối thiếu cả nấc một góc lẫn nấc đủ bốn. Lời đọc đã giới hạn tỷ lệ trong phép thử của máy.
- **Đáng gửi.** B13 có câu “Suốt chín nước vừa rồi, nó không hề nhúc nhích.” Một bạn 16 tuổi có thể kể lại rằng xáo chín nước mà vẫn có một góc đứng yên. Hai chỗ dễ lướt là khoảng **1:00** khi B07 gọi tên nước và **4:40** khi B23 bắt đầu đoạn năm lượt Vòng nhỏ. Đây là mốc ước lượng theo nhịp đọc và dựng.

Mục 7.3: Sửa nhỏ

KẾT LUẬN: ĐẠT để trình G2

## Claude xử lý lượt 5 (18/12/2026) — bản trình G2 (bản 6)

Kết luận lượt 5: **ĐẠT để trình G2**. Mục 7.3: **Sửa nhỏ**. Đã làm cả 3 điểm chỉnh nhỏ:
- **B07** đọc đủ tên: "Nửa bên trái gọi trái xuống, trái lên; tầng dưới gọi dưới sang trái, dưới sang phải."
- **B39**: "trùng cặp màu ngoài trắng của góc bên dưới".
- **B51**: "Nhìn đủ sáu mặt mà thấy bảy góc đều đúng, chỉ một góc đúng chỗ mà sai chiều? Không cách xoay nào sửa được."

Để giữ lời đọc trong +10%, đã rút: B11 "giữ cách cầm", B21 "nằm ngay phía trên… trắng ngửa lên", B23 bỏ "Đếm bằng ngón tay" (bộ đếm chấm vẫn còn trên màn hình), B47 bỏ "còn lại".

Bản 6: 54 khối, 2.045 âm tiết. Lời đọc 09:53 (+9,8%). Dự báo video thật ~11 phút 20 giây. Câu dài nhất 22 âm tiết. Trùng lời với 3 video đối thủ: 0 chuỗi.

**Tóm tắt 5 lượt:**

| Lượt | Lỗi nặng | Mục 7.3 |
|---|---|---|
| 1 | 6 | Làm lại |
| 2 | 4 | Làm lại |
| 3 | 3 | Làm lại |
| 4 | 1 | Làm lại |
| 5 | 0 | Sửa nhỏ, đã sửa |
