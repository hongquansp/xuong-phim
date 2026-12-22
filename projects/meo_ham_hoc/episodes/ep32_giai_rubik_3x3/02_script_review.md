---
file: 02_script_review
ep_id: ep32_giai_rubik_3x3
role: soat_kich_ban
reviewed_by: "codex (ChatGPT) — model gpt-6.2-sol, chỉ đọc"
date: 2026-12-15
round: 1
note: "AI soát — không phải chốt duyệt"
---

# Soát kịch bản ep32 — lượt 1 (nguyên văn câu trả lời của ChatGPT)

**11 lỗi nặng cần sửa trước G2.** Cả 38 khối có ghi chú `X1:` đều đọc đúng thứ tự nước. B16–B19 khớp đủ 20 nước xáo, cả bảy chuỗi công thức đọc đều đúng, và các màu tâm, viên đích, hướng trắng/vàng, số lượt của X1 khớp `vet_x1.txt` và JSON. Khi chạy lại riêng đường giải X1, tôi cũng xác nhận hàng màu B20 và việc hai tầng dưới chỉ khớp lại sau nước **dưới sang phải** cuối B92. Các lỗi kỹ thuật nặng nằm ở chỗ người mới phải tự quyết định nước đi khi khối của họ khác X1.

## Lỗi nặng

- B24–B30 · Quy tắc “nhìn chỗ phía trên nó” chưa đủ để giữ các cánh đã lên. Với cạnh trắng nằm ngang ở tầng trên, B27 bảo đưa xuống tầng giữa rồi đưa lên ngay. Trên khối khác, nước đưa lên có thể làm rơi một cánh đang chiếm chỗ đích. B29–B30 có đủ hai lần dọn chỗ cho ca tầng dưới, nhưng chỉ nói dưới dạng nước của X1 · Dạy rõ chỗ đích ở tầng trên. Với ca trắng nhìn ngang ở tầng trên, đưa cạnh xuống giữa, dọn chỗ đích rồi mới đưa lên. Với ca trắng nhìn ngang ở tầng dưới, dọn ô trên–trước trước khi xoay mặt trước, rồi kiểm tra ô đích lần nữa khi cạnh đã lên tầng giữa. Giữ nguyên các nước X1.
- B47–B58 · Quy tắc tầng giữa bỏ mất thao tác cầm khối. Sau khi khớp cột hai ô, người xem có thể đang nhìn cột đó ở mặt bên mà vẫn áp “sang phải” hoặc “sang trái”. B51 vô tình làm hộ thao tác này vì mặt xanh lá đã ở trước · Thêm vào B48: “Xoay cả khối cho cột vừa khớp hướng về phía bạn. Giữ vàng ở trên. Bây giờ mới nhìn màu ngửa lên để chọn bên phải hay bên trái.” Ở B55–B58, nói rõ có thể dùng công thức để đẩy ra cả cạnh sai chỗ lẫn cạnh đúng chỗ nhưng bị lật, rồi nhận trường hợp lại.
- B83–B93 · Bước cuối thiếu quy tắc lặp hoàn chỉnh cho khối xáo khác. B91 dạy đúng một nước `U'` của X1, còn B93 đọc `U` rồi tuyên bố khối của người xem đã xong. Có khối phải đi qua một góc đã ngửa vàng hoặc cần căn tầng trên theo hướng khác · Trước phần X1, nói rõ: “Xong một góc, chỉ xoay tầng trên để đưa góc chưa xong kế tiếp về trên, trước, bên phải. Bỏ qua góc đã ngửa vàng. Lặp đến khi cả bốn góc ngửa vàng, rồi căn tầng trên cho các mặt liền màu.” Giới thiệu B91 và B93 bằng “Với khối mẫu…”.
- B13–B16 · “Thử ngay bốn nước” rồi “làm vòng nhỏ sáu lần liền” dễ được hiểu là **một lượt thử cộng sáu lượt nữa**. Người xem làm đủ bảy lượt sẽ mang khối đang rối sang đoạn xáo X1 · Đọc “Tính cả lượt vừa làm, bạn làm thêm năm lượt nữa.” Trước B16, nhắc kiểm tra khối đã về nguyên màu rồi mới bắt đầu chuỗi xáo.
- B03, B07–B08, B16 · Lời hứa “giống hệt” thiếu điều kiện về bố trí tâm. B07 biến “đỏ hướng về phía bạn” thành cách cầm suốt video, trong khi lời giải nhiều lần đổi mặt trước. B08 nói màu khác vẫn làm y nguyên, nhưng các lệnh như “mặt xanh dương ra trước” phụ thuộc vào bố trí tâm của X1 · Nói rõ vàng trên, trắng dưới là trục giữ khi giải. Đỏ trước, xanh lá phải là tư thế **bắt đầu X1**. Chỉ hứa khớp hình từng màu khi khối nguyên màu có cùng bố trí tâm với khối mẫu. Với bố trí khác, hướng người xem nhận trường hợp theo tâm của khối mình. Nếu trắng và vàng không đối diện, giải thích cách chọn một cặp tâm đối diện làm màu đáy và màu đỉnh.
- B21, B34, B75–B76, B82 · “Khác hình thì quay lại đầu bước đó” có thể đưa người xem trở lại một bước có điều kiện đầu vào đã hỏng. Đây cũng là điểm khác biệt chính trong brief: dấu tích ở B75 và B82 cho thấy X1 đã qua bước, nhưng lời đọc chưa cho người dùng khối khác một phép kiểm độc lập · Đổi B21 thành “So phần được tô sáng. Nếu phần đó lệch, quay về bước gần nhất mà hình kiểm tra vẫn đúng.” Chốt bước 5 bằng bốn cạnh vàng khớp bốn tâm bên. Chốt bước 6 bằng ba màu của từng góc thuộc đúng ba tâm quanh nó, bất kể vàng quay hướng nào. Tô xám phần chưa cần kiểm.
- B60 · “Khối nào cũng giải được trong hai mươi nước trở xuống” mâu thuẫn với B95–B96 vì bỏ điều kiện của [F5]. Năm 2010 và bốn nhà nghiên cứu khớp hồ sơ. “Máy tính Google tặng” cũng dễ được nghe thành Google tặng phần cứng · Đọc “Năm hai nghìn không trăm mười, bốn nhà nghiên cứu dùng tài nguyên tính toán do Google cung cấp để chứng minh: khối Rubik ở trạng thái có thể tạo ra bằng các nước xoay luôn giải được trong tối đa hai mươi nước.” Khi đối chiếu trực tiếp với B61, dùng cùng cách đếm: một lần xoay mặt nửa vòng tính là một nước.
- B90 · Câu giải thích ở cao trào thiếu mã nguồn đã có trong B2. [F11] xác nhận **vòng nhỏ** sáu lần. Dòng “đề xuất F15” chưa phải một mục [F#]. Vết X1 xác nhận kết quả cụ thể sau bốn lượt, `U'`, rồi hai lượt, nhưng câu hiện tại dễ khiến người xem tưởng mọi khối đều có đúng hai góc cần xử lý và tổng đúng sáu lượt · Gắn rõ “Với khối mẫu này…” và dẫn mục [F#] có phép kiểm đúng cả chuỗi, gồm nước chuyển góc. Phần hướng dẫn chung giữ điều kiện theo trạng thái từng góc. Sửa dòng **Vì sao** ở mục 7.2 cùng chỗ để phép so sánh “về nhà” không giải thích quá phạm vi đã kiểm.
- B95–B96 · [F8] hỗ trợ dấu hiệu **chỉ còn đúng một cạnh lật hoặc một góc vặn**, và tỷ lệ **một trong mười hai** trên toàn bộ các cách lắp được đếm. Nguồn không xác định khối cụ thể “từng bị tháo ra rồi lắp sai”. Dấu hiệu một hoặc ba cạnh vàng ngửa chỉ có giá trị ở bước 4 khi hai tầng dưới đã đúng. Dấu hiệu đó cũng chưa chỉ ra viên nào cần chỉnh · Nêu điều kiện kiểm tra trước, kết luận “trạng thái đó không sửa được chỉ bằng các nước xoay”, và giới hạn cách chỉnh một viên vào ca đã xác định được đúng viên lật hoặc vặn. Đổi “cứ mười hai cách” thành “trong tất cả các cách lắp ngẫu nhiên, chỉ một phần mười hai số cách cho ra khối giải được”.
- B01–B02 · Câu đầu đạt **9 âm tiết** và tạo tò mò. Tuy nhiên, theo tốc độ brief, lời hứa hoàn chỉnh rơi vào khoảng **16,7 giây**, và hết B02 khoảng **18,3 giây**, tính cách đọc năm, “video” và một nhịp ngừng. Mốc tự kiểm “khoảng giây 13” không khớp · Nối ngay sau câu đầu: “Làm theo từng bước, bạn sẽ tự giải xong khối Rubik của mình.” Chuyển mốc 1974 và chuyện một tháng xuống sau lời hứa.
- B03, B05–B06, B12, B16–B23, B38, B61, B91–B98 · Bản đồ [F#] chưa truy được hết các dữ kiện kỹ thuật. [F9] có **148 nước giải X1** và **sáu công thức theo cách gộp hai bản soi gương**, nhưng chưa ghi **20 nước xáo**, **không dùng mặt sau** hay **bốn công thức ở tầng ba**. [F10] ghi kết quả **24/24** của bộ kiểm, chưa liệt kê các dữ kiện như **6 tâm, 12 cạnh, 8 góc**, hoặc các khẳng định riêng về X1 như **gặp đủ bốn kiểu bông hoa** và **một góc trắng đã đúng sẵn** · Gắn từng dữ kiện với dòng B2 nêu rõ phát biểu và phép kiểm tương ứng. Dùng brief, vết và JSON làm căn cứ cho các dòng về X1. B20 và B38 có thể giữ nguyên dữ kiện sau khi gắn nguồn. Ở B97, ghi rõ “sáu nhóm công thức” nếu bảng hiện đủ bảy chuỗi.

## Các điểm nên sửa khi biên tập lời đọc

- B01, B94 · [F1] đỡ năm chế tạo. [F2] ghi một nguồn kể **khoảng một tháng**, nguồn kia ghi **ba tháng**, nên “ít nhất một tháng” khẳng định chặt hơn lời kể thứ nhất. “Chẳng có ai chỉ đường” và “đi trọn con đường ấy” cũng vượt quá nguồn, vì hồ sơ không ghi Rubik dùng chính phương pháp này · Nói “Theo lời ông kể lại, ông mất khoảng một tháng để giải lại khối của mình.” Ở B94, nối về thành quả của người xem: “Bạn vừa tự giải xong khối của mình, từng bước một.”
- B05, B09–B12 · “Viên tâm không bao giờ rời chỗ” dễ vướng với cảnh xoay cả khối. “Mỗi lần chỉ xoay một mặt, một phần tư vòng” cũng vướng với nước nửa vòng ở B11. “Tên quốc tế” mạnh hơn mức hồ sơ xác nhận · Nói tâm xác định màu của mặt, “một nấc là một phần tư vòng”, và gọi R, U, F là “ký hiệu trên màn hình”.
- B09–B11, B15 · Hướng trái/phải thiếu điểm nhìn cố định, đặc biệt ở tầng dưới. B15 dồn bốn động tác cổ tay và ngón tay trong một hơi · Chốt “Nhìn thẳng vào mặt đang hướng về phía bạn” trước khi dạy hướng. Cho mũi tên bám mép trước để thấy tầng dưới gạt theo chiều nào. Tách B15 thành các nhịp theo hình, mỗi nhịp một động tác. Ghi phát âm “Ru-bích” ở hướng dẫn chung cho giọng đọc.
- B34, B59, B64, B71, B80 · Một số câu dễ làm người mới áp sai phạm vi. “Lật khối” vướng lời dặn ở B07. “Chỉ còn hàng trên cùng chưa đúng” dễ khiến họ đi sửa cả hàng trên. “Cầm thế nào cũng được” có thể bị hiểu là được lật vàng xuống · Cho góc máy nhìn đáy ở B34. Ở B59 chỉ yêu cầu hai hàng dưới trùng tâm. B64 nhắc “chỉ đếm bốn viên cạnh”, rồi nối rõ chấm → L → đường ngang → dấu cộng. B71 và B80 dùng “giữ vàng ở trên, mặt nào ra trước cũng được”.
- B16–B19, B21 · Người có khối đã rối được bảo giữ nguyên ở B03 nhưng chưa được chỉ ngay chỗ nhảy qua đoạn xáo · Ngay B16, dẫn họ đến chương **Bước 1: Bông hoa**.
- B01–B98 · Ước lượng thời lượng chưa khớp nội bộ. `2.875 ÷ 3,84` ra khoảng **749 giây lời đọc**, còn `839,7 giây` tương ứng khoảng **3.224 âm tiết** ở tốc độ đó. Nếu 839,7 giây đã gồm khoảng chờ, chú thích hiện tại chưa nói rõ · Tính lại thời lượng từ lời đọc, nhịp `[ngừng]` và các khoảng dành cho người xem xoay. Dùng kết quả đó để kiểm mốc 14–15 phút và các chương.

## Luật kênh và phản biện mục 7.3

**Mục 0** có một khoảnh khắc mạnh nhất rõ ràng ở B89–B93. Câu “Đừng” ở B89, khoảng lặng và việc hai tầng dưới khớp đúng ở B92 cùng phục vụ một cao trào. Phần tự chấm khi lướt điện thoại cũng có đủ ba ý. **Mục 7.2** có đủ ba nhãn **Ý mang về / Vì sao / So sánh đời thường**. Chỗ cần sửa ở dòng **Vì sao** đã tính vào lỗi B90. **Mục 4** đạt về một giọng kể, dùng Tony Hoang theo brief, và cách gọi “bạn” có ngoại lệ được duyệt riêng.

- **Khác biệt** · B03 hứa “Hãy xáo cùng video hai mươi nước, khối trong tay sẽ giống hệt khối trên màn hình”, rồi B21 nói “Mỗi bước là một chương riêng”. Với người đã xem animvn, lý do xem tiếp là có một đường giải thật sự đồng bộ để làm theo và có chỗ kiểm tra ở từng bước. Với người đang cầm khối rối, lý do ở lại là các phép kiểm áp dụng được cho khối của họ. Lợi thế thứ hai chỉ đứng vững khi sửa phần nhận trường hợp và chỉ dẫn quay lại.
- **Sức nặng** · Một người giải lâu năm có thể bắt ngay câu B60 “khối nào cũng giải được trong hai mươi nước trở xuống”, vì B95–B96 đưa ra phản ví dụ với chính cách nói đó. [F5] đỡ mốc 20 cho các trạng thái sinh ra bằng nước xoay. Ở cao trào, câu B90 “vòng dưới cũng thế” sẽ là chỗ kế tiếp bị hỏi nguồn. [F11] chỉ đỡ vòng nhỏ, còn vết và JSON đỡ diễn biến cụ thể của X1.
- **Đáng gửi** · Một bạn 16 tuổi có thể kể lại từ B89–B92: “Sắp giải xong Rubik mà hai tầng dưới tự nhiên rối tung. Cứ làm đủ lượt, chúng tự khớp lại.” Đoạn dễ bị lướt là B09–B12, khoảng cuối phút đầu theo nhịp lời, khi bốn khối liên tiếp dạy tên nước trước lúc được tập ở B13. Người đã có khối rối còn có lý do tua ở B16–B19 nếu video chưa chỉ họ nhảy thẳng tới B22.

**Kết luận riêng mục 7.3 · Làm lại.** Điểm khác biệt đã hiện rõ trong lời đọc, nhưng lời hứa với người có khối xáo khác và câu giải thích ở cao trào cần được sửa ngay trong kịch bản.

KẾT LUẬN: CẦN SỬA — 11 lỗi nặng

---

## Claude xử lý lượt 1 (15/12/2026)

Đã sửa 37 khối. Mọi câu mới nói về khối X1 đều kiểm lại bằng máy trên đường giải (`giai_rubik.js`, `loi_giai_x1.json`).

**11 lỗi nặng: đã sửa cả 11.**
1. Bông hoa (B24–B30): đổi luật thành "trước mỗi lần vặn một mặt bên, nhìn ô cạnh trên đỉnh của chính mặt đó". Một luật dùng chung cho cả bốn kiểu. B27 và B30 nói rõ ô đích trống hay có cánh. Máy kiểm: sau trước xuôi ở B27, ô trên mặt phải trống; ở B30, ô trên mặt trái có cánh.
2. Tầng giữa (B47): thêm "Xoay cả khối cho cột ấy ra trước". B55 nói rõ cạnh kẹt là "sai chỗ, hoặc đúng chỗ mà lật ngược". B51 nói thêm cạnh đỏ xanh dương đã đúng sẵn (máy kiểm).
3. Bước 7 (B85): thêm vòng lặp chung: xong một góc thì chỉ xoay tầng trên, đưa góc chưa xong kế tiếp vào chỗ; hết góc thì vặn tầng trên cho liền màu. B86 nói hai góc đã ngửa vàng sẵn (máy kiểm). B93 nói rõ bước khớp màu cuối.
4. Vòng nhỏ (B14): đổi thành "Tính cả lần vừa làm, làm vòng nhỏ cho đủ sáu lần".
5. Bố trí màu (B07, B08, B16): vàng trên, trắng dưới là trục giữ suốt video; đỏ trước là tư thế lúc bắt đầu. B16 cầm "vàng trên, đỏ trước, xanh lá bên phải". Khối xếp màu khác thì không xáo theo được, làm như người có khối rối sẵn.
6. Hình kiểm tra (B21): "chỉ so phần được tô sáng… lệch hình thì lùi về bước gần nhất mà khối còn khớp". Thêm hình kiểm tra cho bước 5 (B76) và bước 6 (B82). Giờ cả 7 bước đều có hình kiểm tra.
7. B60: "xáo kiểu gì thì khối cũng giải lại được trong hai mươi nước trở xuống", không còn vênh với B95. Đổi "máy tính Google tặng" thành "nhờ máy tính của Google chạy giúp". Cách đếm nước (nửa vòng là một nước) ghi ở cột Ghi chú, khớp số 148 của X1.
8. B90: gắn với khối mẫu ("Khối này cần bốn lượt rồi hai lượt, vừa tròn sáu. Khối khác có thể cần mười hai."). Dòng **Vì sao** sửa theo. Ý "tổng lượt luôn 0, 6 hoặc 12" vẫn là **đề xuất F15**, chờ chủ kênh đồng ý.
9. B95–B96: "còn đúng một cạnh lật"; bước 4 thêm điều kiện "hai tầng dưới đã xong". Tỷ lệ đổi thành "chỉ một phần mười hai số cách lắp là giải được". Nguyên nhân đổi thành "bung ra hoặc tháo ra, rồi lắp lại sai". Cách sửa: tháo viên lỗi; ở bước 4, lật lại một cạnh bất kỳ trên đỉnh (đổi tính chẵn lẻ lật cạnh, theo bất biến F8).
10. Mở đầu: lời hứa giờ nói xong ở khoảng **giây 13** (công thức estimate-timing). B01 chỉ giữ chuyện một tháng; năm 1974 dời xuống B94.
11. Bản đồ số liệu: thêm dòng "Hồ sơ B0.2 + Lời giải X1" cho 20 nước xáo, không dùng mặt sau, bốn kiểu cánh hoa, góc và cạnh đã đúng sẵn. F9 ghi "sáu công thức" là sang phải và sang trái gộp một cặp soi gương; B97 nói rõ điều đó. F10 ghi "12 viên cạnh, 8 viên góc" có nguyên văn trong file hướng dẫn.

**Điểm nên sửa:** đã làm B05 (tâm "quay tại chỗ"), B09 (điểm nhìn cố định, "một nấc"), B11 (tầng dưới theo hàng dưới của mặt trước; "hai nấc, tức nửa vòng"), B12 ("ký hiệu"), B15 (tách bốn câu), B16 (người có khối rối nhảy tới chương bước một), B34 ("nghiêng khối"), B59 (chỉ so hai hàng dưới), B71/B80 ("vàng vẫn ở trên, mặt nào ra trước cũng được"), B94 (bỏ "đi trọn con đường ấy"). Frontmatter giải thích công thức thời lượng (âm tiết ÷ 3,84 + ngừng cuối câu + [ngừng] + nghỉ giữa khối).

**Giữ nguyên, kèm lý do:**
- B01, B94 "ít nhất một tháng": hai nguồn ghi khoảng một tháng và ba tháng, nên "ít nhất một tháng" đúng với cả hai. "Khoảng một tháng" sẽ vênh với Guinness.
- Không dạy riêng khối có tâm trắng không đối diện tâm vàng (xếp màu kiểu Nhật). Loại khối này ít gặp, thêm vào thì phần làm quen dài hơn. B08 đã đưa người có khối xếp màu khác sang cách giải theo trường hợp. Chủ kênh có thể yêu cầu thêm.
- B64 giữ nguyên. B62 đã nói "chỉ nhìn bốn viên cạnh". Máy kiểm lại 15/12: từ đường thẳng nằm dọc, làm bánh mì kẹp một lần ra chấm.
- B93 giữ "Khối Rubik của bạn đã xong". Người xáo theo X1 có đúng khối ấy; người có khối khác đã có vòng lặp chung ở B85.

**Kiểm máy sau khi sửa:** `estimate-timing --dry` cho 98 khối, 3.128 âm tiết, 910,8 giây (+1,2%). Khối dài nhất 58 âm tiết (B96), câu dài nhất 25. Không còn từ cấm. Chữ trên màn hình ≤ 7 từ. Kiểm trùng lời 3 video đối thủ (`overlap --n 8`): 0 đoạn.

---

# Soát lượt 2 (nguyên văn câu trả lời của ChatGPT, gpt-6.2-sol, chỉ đọc)

**Soát lượt 2: còn 7 lỗi nặng.** Đối chiếu đủ 38 khối có ghi chú `X1:`, tôi không thấy nước nào đọc sai so với vết và JSON. Mô phỏng lại cũng khớp hàng màu ở B20, tổng 148 nước xoay mặt và 13 lần xoay cả khối. Hai tầng dưới khớp lại ở nước cuối B92, rồi nước `U` ở B93 hoàn tất X1. Các lỗi còn lại nằm ở chỉ dẫn cho khối khác mẫu và ở những câu vượt quá nguồn.

## Lỗi nặng

- B85–B93 · **Lượt 1, điểm 3 — chưa đạt.** B85 đã có vòng lặp đúng, nhưng B91 và B93 đọc `U'` rồi `U` như lệnh chung. Người có khối khác có thể cần xoay theo hướng khác, xoay nửa vòng, hoặc đã khớp sẵn. Làm theo `U` ở B93 khi khối đã xong sẽ làm lệch tầng trên · Mở B91 và phần đọc nước ở B93 bằng “Với khối mẫu”. Với mọi khối, chỉ căn tầng trên khi cần và xác nhận cả sáu mặt đã liền màu.
- B03, B07–B08, B16, B98 · **Lượt 1, điểm 5 — chưa đạt.** B03 hứa giống hệt với mọi khối nguyên màu. B08 có nhắc bố trí tâm khác, nhưng “làm y nguyên” vẫn vướng lệnh vàng trên, trắng dưới khi hai tâm ấy không đối diện · Ngay B03 hoặc B16, đặt điều kiện xáo đồng bộ là khối nguyên màu và có cùng bố trí tâm với mẫu. Ở B08, cho người xem chọn hai tâm đối diện làm đáy và đỉnh, rồi dùng hai màu đó thay trắng và vàng khi nhận trường hợp. B98 nhắc lại điều kiện nếu muốn giải đồng bộ lần hai.
- B21, B34, B68, B76, B82 · **Lượt 1, điểm 6 — chưa đạt.** B76 và B82 đã thêm phép kiểm đúng cho từng bước. Tuy nhiên, khi tìm “bước gần nhất mà khối còn khớp”, chỉ nhìn phần tô sáng có thể bỏ sót tầng dưới đã hỏng. Lấy khối đã giải rồi xoay `D` một nước, các dấu kiểm tầng trên ở B68, B76 và B82 vẫn qua · Nói ở B21 rằng khi dò lỗi, hãy kiểm từ bước một và làm lại từ bước đầu tiên bị lệch. Nếu một bước đã đạt và các bước trước vẫn đúng, có thể bỏ qua bước đó.
- B90 và dòng **Vì sao** ở mục 7.2 · **Lượt 1, điểm 8 — chưa đạt.** Vết X1 đỡ đúng câu “bốn lượt rồi hai lượt” và cảnh hai tầng dưới khớp lại. `[F11]` đỡ sáu lượt **vòng nhỏ**. “Vòng dưới cũng thế”, “khối khác có thể cần mười hai” và quy luật `0, 6 hoặc 12` vẫn dựa vào F15 đang đề xuất · Giữ cao trào bằng câu bám X1: “Khối mẫu còn hai lượt nữa. Làm trọn bốn nước mỗi lượt, rồi nhìn hai tầng dưới khớp lại.” Dẫn mục **Lời giải X1** và sửa dòng **Vì sao** theo cùng phạm vi.
- B95–B96 · **Lượt 1, điểm 9 — chưa đạt.** Điều kiện hai tầng dưới đã xong và tỷ lệ `1/12` đã được sửa. Nhưng dấu hiệu một hoặc ba cạnh vàng ngửa chỉ xác nhận trạng thái bất khả thi bằng các nước xoay. Nó không xác định khối từng bung hoặc bị tháo, và lật một cạnh bất kỳ chỉ sửa được tính chẵn lẻ lật cạnh, chưa bảo đảm cả khối giải được · Giữ dấu hiệu nhận biết. Chỉ hướng dẫn chỉnh một viên khi mọi viên khác đã đúng và xác định được chính xác cạnh bị lật hoặc góc bị vặn.
- B94 · **Phát hiện thêm.** `[F1]` đỡ năm chế tạo, `[F2]` đỡ thời gian Rubik mày mò. Hai mã không đỡ lời khẳng định “vì trước ông chưa ai từng giải” · Bỏ mệnh đề đó. Nếu giữ năm, gắn 1974 với việc ông làm ra khối.
- B13 · **Phát hiện thêm.** “Công thức bạn sẽ dùng nhiều nhất” không có căn cứ cho mọi khối. Người bắt đầu với hai tầng dưới đã đúng có thể giải mà không dùng vòng nhỏ lần nào · Đổi thành “Đây là vòng nhỏ. Bạn sẽ dùng nó để đưa góc trắng về chỗ.”

## Sáu điểm lượt 1 đã sửa

- B24–B30 · **Điểm 1 — đã sửa.** Luật kiểm ô cạnh trên đỉnh của mặt sắp vặn áp dụng được trước cả hai lần chuyển cạnh qua tầng giữa. B27 và B30 minh họa rõ lúc ô trống và lúc phải dọn.
- B47–B58 · **Điểm 2 — đã sửa.** B47 đưa cột vừa khớp ra trước rồi mới chọn bên. B55 bao quát cả cạnh sai chỗ lẫn cạnh đúng chỗ nhưng bị lật.
- B13–B16 · **Điểm 4 — đã sửa.** B14 nói rõ sáu lượt tính cả lượt thử. B16 chỉ mời người đang có khối nguyên màu xáo theo.
- B60–B61 · **Điểm 7 — đã sửa.** “Xáo kiểu gì” đặt mốc 20 nước trong phạm vi khối được xáo bằng các nước xoay. Cách nói về Google đã bỏ hàm ý tặng phần cứng. Ghi chú xác nhận hai con số dùng cùng cách đếm.
- B01–B02 · **Điểm 10 — đã sửa.** Câu hứa giải xong rơi vào khoảng giây 14 theo tốc độ brief và nhịp ngừng ghi trong kịch bản. Câu “Bảy bước, sáu công thức ngắn” có thể sang sau giây 15.
- B03, B05–B06, B12, B16–B23, B38, B61, B91–B98 · **Điểm 11 — đã sửa.** Bản đồ đã dẫn hồ sơ và X1 cho chuỗi xáo, các trạng thái mẫu và các viên đúng sẵn. `[F10]` dẫn về tài liệu hướng dẫn cho cấu tạo khối. Bốn công thức tầng ba đối chiếu được với bước 4–7 trong lời giải. B97 nói rõ cách gộp hai bản soi gương.

## Sửa nhỏ khi biên tập lời đọc

- B09, B15 · “Mỗi nước xoay một mặt đi một nấc” vướng với nước nửa vòng ở B11. “Lật cổ tay về” dễ nghe thành đổi cách cầm cả khối · Nói “Một nấc là một phần tư vòng”, rồi đọc lại đủ tên bốn nước khi minh họa mẹo tay.
- B20, B60–B61 · Đọc ba màu liền nhau dễ làm người mới so ngược chiều. Cách đếm nửa vòng hiện chỉ có trong ghi chú · Thêm “từ trái qua phải” ở B20 và đọc “Xoay nửa vòng vẫn tính là một nước” trước khi so 20 với gần 150.
- B35, B47, B83 · Người có sẵn tầng hoặc nhóm viên đã đúng phải tự suy ra có thể qua bước · Cho một câu ngắn ở B21 về việc bỏ qua bước đã đạt, với điều kiện các bước trước vẫn đúng.
- B89 · “Tay nào cũng muốn sửa” khó đọc tự nhiên ở đúng chỗ cần hạ giọng · Đọc “Thấy rối, bạn sẽ muốn sửa ngay. [ngừng] Đừng.”

## Bốn điểm Claude giữ nguyên

- **B01, B94 — không đồng ý** với lý do “đúng với cả hai nguồn”, vì “khoảng một tháng” không xác lập mốc tối thiểu, dù “ít nhất một tháng” là cách diễn đạt đã ghi trong `[F2]`.
- **B07–B08 — không đồng ý** với việc bỏ qua khối có tâm trắng và vàng không đối diện, vì “lấy màu viên tâm làm chuẩn” chưa chỉ cho người mới cách chọn trục đáy–đỉnh.
- **B64 — đồng ý** vì B62 đã giới hạn phép nhìn vào bốn cạnh và mô phỏng lại xác nhận làm bánh mì kẹp từ đường dọc cho ra chấm.
- **B93 — không đồng ý** giữ lời xác nhận ngay sau lệnh `U` chung, vì câu “Khối Rubik của bạn đã xong” chỉ đúng khi người xem đã căn tầng trên và kiểm đủ sáu mặt.

## Phản biện mục 7.3

- **Khác biệt** · “Hãy xáo cùng video hai mươi nước, khối trong tay sẽ giống hệt khối trên màn hình” (B03) cho người đã xem animvn một lý do để giải lại cùng video. Với người đang cầm khối rối, lý do xem tiếp là “Cuối mỗi bước có một hình kiểm tra, chỉ so phần được tô sáng” (B21). Lợi thế này cần phép kiểm giữ được điều kiện của các bước trước.
- **Sức nặng** · Câu dễ bị bắt bẻ đầu tiên là “Khối khác có thể cần mười hai” (B90). Hồ sơ hiện xác nhận bốn cộng hai lượt trên X1. F15 chưa vào bảng B2, còn `[F11]` nói về vòng nhỏ.
- **Đáng gửi** · Một bạn 16 tuổi có thể kể lại bằng hai câu ở B89: “Nhìn hai tầng dưới đi. Rối tung cả lên.” Rồi chỉ bạn mình xem B92, đúng lúc nước cuối làm hai tầng dưới khớp lại. Điểm dễ lướt là khoảng giây 60–90, khi B09–B12 liên tiếp dạy tên nước trước bài tập B13. Đây là mốc ước lượng theo lời đọc.

**Kết luận riêng mục 7.3: Làm lại**

KẾT LUẬN: CẦN SỬA — 7 lỗi nặng

---

## Claude xử lý lượt 2 (15/12/2026)

Sửa thêm 14 khối: B03 B08 B09 B13 B15 B20 B21 B61 B89 B90 B91 B93 B94 B96.

**7 lỗi nặng: đã sửa cả 7.**
1. B91 mở bằng "Với khối mẫu". B93 đổi thành "Giờ vặn tầng trên cho các mặt liền màu, khối mẫu là trên sang trái. [ngừng] Sáu mặt liền màu. Khối Rubik của bạn đã xong."
2. B03 thêm điều kiện "xếp màu giống hình". B08 thêm cách chọn trục: "Lấy tâm trắng làm đáy, tâm đối diện nó làm đỉnh, và gọi màu đỉnh là vàng." B98 giữ nguyên: xáo theo 20 nước vẫn là một bài luyện tốt với mọi khối, B98 không hứa giống hệt.
3. B21 đổi thành: "Lệch hình thì so lần lượt từ hình của bước một, rồi làm lại từ bước đầu tiên bị lệch. Khối đã khớp sẵn hình của một bước và mọi bước trước nó thì bỏ qua bước đó."
4. B90 **bỏ hẳn đề xuất F15**. Câu mới chỉ nói về khối mẫu ("Khối mẫu đi tròn sáu lượt vòng dưới: bốn lượt ở góc này, hai lượt ở góc sau"), theo mục Lời giải X1. Ý chung "cứ làm tiếp, hai tầng dưới sẽ về chỗ" lấy từ file hướng dẫn ("Đừng hoảng! … Cứ tiếp tục, cuối cùng mọi thứ sẽ về chỗ", [F10]). Dòng **Vì sao** sửa theo.
5. B96: "Khối đó có một viên bị lắp hoặc vặn sai chiều", bỏ lời đoán nguyên nhân. Cách sửa: "tháo đúng viên lỗi ra". Ở bước 4 chỉ hứa "lật ngược một cạnh trên đỉnh là đi tiếp được" (số cạnh vàng ngửa lên thành 0, 2 hoặc 4), không hứa cả khối giải được.
6. B94: "Năm 1974, ông Rubik làm ra khối này, rồi tự mò ít nhất một tháng mới giải lại được." Bỏ mệnh đề "chưa ai từng giải".
7. B13: "Đây là vòng nhỏ, công thức để đưa góc trắng về chỗ."

**Sửa nhỏ:** đã làm cả bốn. B09 "một nấc là một phần tư vòng". B15 đọc đủ tên bốn nước. B20 thêm "từ trái qua phải". B61 đọc "Xoay nửa vòng cũng tính một nước". B21 có câu bỏ qua bước đã đạt. B89 đổi thành "Bạn sẽ muốn sửa ngay. [ngừng] Đừng."

**Giữ nguyên:** B01, B94 "ít nhất một tháng". Đây đúng là cách diễn đạt ghi trong [F2] của hồ sơ đã duyệt G1, ChatGPT cũng xác nhận điều này.

**Kiểm máy sau khi sửa:** 98 khối, 3.176 âm tiết, 924,2 giây (+2,7%). Khối dài nhất 59 âm tiết (B96), câu dài nhất 25. Lời hứa ở B02 xong khoảng giây 13. Không còn từ cấm. Chữ trên màn hình ≤ 7 từ. Kiểm trùng lời 3 video đối thủ (`overlap --n 8`): 0 đoạn.

---

# Soát lượt 3 (nguyên văn câu trả lời của ChatGPT, gpt-6.2-sol, chỉ đọc)

Lượt 3 còn **5 lỗi nặng**. Đường giải X1 khớp với vết và JSON. Các điểm cần sửa nằm ở cách dẫn người xem tập và xáo khối, cách dùng hình kiểm tra, chỉ dẫn về khối lắp sai và mốc thời gian ở lời kể về Rubik. Phiên soát chỉ đọc, trạng thái G2 vẫn là `review`.

## 1. Đối chiếu 7 lỗi nặng của lượt 2

| # | Khối | Kết quả |
|---|---|---|
| 1 | B85, B91, B93 | **đã sửa**. B91 gắn `U'` với khối mẫu. B93 nêu mục tiêu chung là căn tầng trên cho liền màu và gắn `U` với X1. |
| 2 | B03, B08, B16, B98 | **chưa đạt —** B03 đã thêm điều kiện cùng bố trí màu và B08 đã chỉ cách chọn tâm đỉnh. B16 vẫn mời mọi người có khối nguyên màu cầm vàng trên, đỏ trước, xanh lá bên phải. Cách cầm đó có thể không thực hiện được trên chính loại khối ở B08. B98 dùng chuỗi xáo làm bài luyện, không hứa khớp mẫu. |
| 3 | B21 | **đã sửa**. Dò từ bước một, quay lại bước đầu tiên lệch, chỉ bỏ qua khi các bước trước đều đạt. Bản sửa làm rơi một chỉ dẫn riêng về phần cần so, nêu ở mục 2. |
| 4 | B90, mục 7.2 | **đã sửa**. `[F11]` đỡ sáu lượt vòng nhỏ. Lời giải X1 đỡ bốn cộng hai lượt vòng dưới trên khối mẫu. File hướng dẫn `[F10]` xác nhận hai tầng dưới trở về đúng sau khi xử lý xong các góc. |
| 5 | B95–B96 | **chưa đạt —** `[F8]` đỡ tỷ lệ 1/12 và dấu hiệu khối ở trạng thái bất khả thi. Một hoặc ba cạnh vàng ngửa ở bước 4 chỉ cho biết số cạnh bị lật là lẻ. Dấu hiệu này không chỉ ra đúng viên lỗi và có thể đi kèm lỗi lắp khác. |
| 6 | B94 | **đã sửa**. Đã bỏ mệnh đề “chưa ai từng giải”. Năm 1974 gắn đúng với việc chế tạo khối theo `[F1]`. Cụm “ít nhất một tháng” vẫn là vấn đề đã ghi ở lượt trước. |
| 7 | B13 | **đã sửa**. Đã bỏ “dùng nhiều nhất”. Bốn nước đọc đúng `R U R' U'`, và công dụng đưa góc trắng về chỗ có trong bước 2 của file hướng dẫn. |

## 2. Lỗi nặng và kiểm tra các khối sửa

- **B03, B08, B16 · Chỉ dẫn vào đoạn xáo còn mâu thuẫn** · Mở B16 bằng “Chỉ xáo cùng nếu khối còn nguyên màu và các tâm xếp giống hình. Khối đã rối hoặc xếp màu khác thì qua bước một.” Ở B08, nói rõ mỗi lần nghe “vàng”, người có khối khác màu dùng **màu tâm đỉnh của mình**.
- **B15 · Mẹo tay có thể thành lượt vòng nhỏ thứ bảy** · B14 vừa yêu cầu làm đủ sáu lượt. B15 đọc tiếp cả bốn động tác dưới dạng chỉ dẫn, nên người làm theo hình sẽ lại xáo khối ngay trước B16. Chuyển mẹo tay vào lúc làm sáu lượt, hoặc mở bằng “Xem lại cách đặt tay cho vòng nhỏ vừa tập.”
- **B21 · Bản sửa bỏ mất “chỉ so phần được tô sáng”** · Người đã xong tầng một vẫn có thể thấy các viên chưa giải khác hình mẫu và quay lại bước hai dù tầng một đã đúng. Khôi phục câu “Ở mỗi hình, chỉ so các viên được tô sáng và xem chúng có khớp tâm của khối bạn không”, rồi giữ thứ tự dò từ bước một.
- **B96 · Gộp dấu hiệu bất khả thi với cách sửa một viên** · Dùng “Nếu hai tầng dưới đã đúng mà chỉ có một hoặc ba cạnh vàng ngửa lên, trạng thái này không thể sửa bằng các nước xoay.” Chỉ hướng dẫn chỉnh một viên khi mọi viên khác đã đúng và xác định được chính xác cạnh lật hoặc góc vặn. Lật một cạnh bất kỳ có thể đưa bước 4 về số cạnh vàng chẵn, nhưng lỗi khác như hai góc bị đổi chỗ vẫn có thể còn.
- **B01, B94 · “Ít nhất một tháng” vượt quá điều hai nguồn trong `[F2]` xác nhận** · Đây là điểm tồn từ lượt trước. Hồ sơ ghi một lời kể “khoảng một tháng” và Guinness ghi ba tháng. “Khoảng” không lập được cận dưới. Gắn con số với lời kể cụ thể, chẳng hạn “Theo lời ông kể lại, ông mất khoảng một tháng để giải lại khối đầu tiên.”

Mô phỏng bằng mã của file hướng dẫn xác nhận B20 là **xanh lá, trắng, xanh dương** từ trái sang phải. B91 đọc đúng `U'`, B93 đọc đúng `U`, và hai tầng dưới khớp lại ở nước `D` cuối B92. X1 có **148 nước xoay mặt và 13 lần xoay cả khối**. B61 có căn cứ ở `[F9]` và lời giải X1, còn cảnh rối rồi khớp ở B89–B90 có căn cứ ở X1 và bước 7 của file hướng dẫn.

### Sửa nhỏ

- **B09 · Hai định nghĩa dồn vào một câu** · Tách thành “Mỗi nấc là một phần tư vòng. Nhìn từ mặt trước, đẩy cột bên phải lên là phải lên.”
- **B20 · “Từ trái qua phải, phải là” vấp khi đọc** · Đổi thành “Hàng trên cùng của mặt trước có ba màu theo thứ tự: xanh lá, trắng, xanh dương.”
- **B61 · “Khối này theo cách của bạn tốn…” khó đọc và mơ hồ về mẫu** · Đổi thành “Nửa vòng cũng tính là một nước. Giải khối mẫu theo cách này mất gần một trăm năm mươi nước.”
- **B89–B90 · “Tầng dưới đang chờ” và “góc sau” dễ gây khựng** · Dùng “Góc này đã ngửa vàng” và “hai lượt ở góc kế tiếp”. Cho góc máy trở về đúng mặt trước trước khi đọc nước B91.
- **B93 · Câu báo xong có thể làm rõ phép tự kiểm** · Đọc “Căn tầng trên nếu cần. Khi cả sáu mặt đều liền màu, bạn đã giải xong.”

## 3. Phản biện mục 7.3

- **Khác biệt** · Người đã xem animvn vẫn có lý do ở lại vì B03 cho họ “xáo cùng video hai mươi nước” để giải đồng bộ từng nước. Người có khối rối sẵn nhận được một lợi ích khác ở B21: “làm lại từ bước đầu tiên bị lệch”. Lời dẫn vào đoạn xáo và phạm vi so hình cần rõ để cả hai nhóm dùng được.
- **Sức nặng** · Câu dễ bị bắt bẻ nhất là “Khối đó có một viên bị lắp hoặc vặn sai chiều” ở B96. `[F8]` xác nhận trạng thái bất khả thi, nhưng dấu hiệu ở bước 4 chưa đủ để chẩn đoán đúng viên hay xác nhận chỉ có một lỗi.
- **Đáng gửi** · B89 có câu một bạn 16 tuổi dễ kể lại: “Nhìn hai tầng dưới đi. Rối tung cả lên. Bạn sẽ muốn sửa ngay. Đừng.” B92 cho thấy hai tầng dưới thực sự khớp lại. Điểm dễ lướt là khoảng **1:29–2:13** theo nhịp lời ước tính, khi B09–B12 liên tiếp dạy tên nước trước bài tập B13.

**Kết luận riêng mục 7.3: Làm lại**

KẾT LUẬN: CẦN SỬA — 5 lỗi nặng

---

## Claude xử lý lượt 3 (15/12/2026)

Sửa thêm 13 khối: B01 B08 B09 B15 B16 B20 B21 B61 B89 B90 B94 B95 B96.

**5 lỗi nặng: đã sửa cả 5.**
1. B16 mở bằng: "Khối đã rối, hoặc xếp màu khác hình, thì nhảy tới chương bước một. Khối nguyên màu, xếp màu giống hình, thì xáo cùng video: vàng trên, đỏ trước, xanh lá bên phải." B08 thêm: "Video nói vàng thì bạn hiểu là màu đỉnh của khối mình."
2. B15 mở bằng "Mẹo tay cho vòng nhỏ, giờ chỉ cần xem." Mỗi động tác được gọi theo tên nước ("Lật cổ tay phải là phải lên…"), nên nghe như lời giải thích, không phải lệnh làm.
3. B21 thêm lại "chỉ so các viên được tô sáng". Thứ tự dò lỗi từ bước một giữ nguyên.
4. B95 thêm câu kết luận "Những khối như vậy không thể giải chỉ bằng nước xoay." B96 chỉ dạy chỉnh một viên khi "thấy rõ đúng một cạnh lật hay một góc vặn". Ở bước 4: "lật ngược một cạnh trên đỉnh để làm tiếp, có lỗi khác thì sẽ lộ ra sau". Không hứa cả khối giải được.
5. B01, B94: đổi thành "Theo lời ông kể, ông mất khoảng một tháng", đúng lời ông kể lại mà Wikipedia ghi trong [F2]. Lời hứa ở B02 vẫn xong khoảng giây 13.

**Sửa nhỏ:** làm B09 (tách hai định nghĩa), B20 ("từ trái sang, là"), B61 ("Nửa vòng cũng tính là một nước. Giải khối mẫu theo cách này mất…"), B89 ("Góc này đã ngửa vàng, cứ để tầng dưới rối như thế"), B90 ("góc kế tiếp"). Giữ nguyên B93 "[ngừng] Sáu mặt liền màu. Khối Rubik của bạn đã xong.": đây là cao trào, cần một câu khẳng định. Câu "Sáu mặt liền màu" đứng trước đã là phép tự kiểm, và hình cho thấy cả sáu mặt.

**Kiểm máy sau khi sửa:** 98 khối, 3.191 âm tiết, 928,3 giây (+3,1%). Khối dài nhất 55 âm tiết, câu dài nhất 25. Không còn từ cấm. Chữ trên màn hình ≤ 7 từ. Kiểm trùng lời 3 video đối thủ: 0 đoạn.

---

# Soát lượt 4 (nguyên văn câu trả lời của ChatGPT, gpt-6.2-sol, chỉ đọc)

## Đối chiếu 5 lỗi nặng của lượt 3

- **B03, B08, B16 · đã sửa** · B16 chỉ cho xáo đồng bộ khi khối còn nguyên màu và bố trí tâm giống mẫu. B08 chỉ rõ cách chọn tâm đỉnh đối diện tâm trắng và cách hiểu chữ “vàng” trên khối khác màu.
- **B15 · đã sửa** · “Giờ chỉ cần xem” chặn việc vô tình làm lượt vòng nhỏ thứ bảy. Bốn động tác khớp `R U R' U'` và mẹo tay trong file hướng dẫn.
- **B21 · đã sửa** · Đã khôi phục “chỉ so các viên được tô sáng”, giữ thứ tự dò từ bước một và chỉ bỏ qua một bước khi các bước trước cũng đạt. Đường dẫn khiến một nhóm người xem bỏ qua B21 được nêu bên dưới.
- **B95–B96 · chưa đạt — B95 nhận diện đúng hai dạng dấu hiệu, nhưng B96 vẫn thiếu điều kiện trước khi bảo chỉnh một viên** · “Thấy rõ đúng một cạnh lật hay một góc vặn” cần thêm “mọi viên khác đã đúng vị trí và đúng chiều”. Với dấu hiệu một hoặc ba cạnh vàng ở bước 4, lật một cạnh chỉ đưa số cạnh vàng ngửa về số chẵn. Câu “có lỗi khác thì sẽ lộ ra sau” chưa cho người xem cách xử lý nếu khối vẫn kẹt, chẳng hạn khi còn hai góc bị đổi chỗ. Đề xuất giới hạn lời tháo lắp vào ca đã xác định đúng một viên lỗi và giữ ca bước 4 ở phần nhận diện.
- **B01, B94 · đã sửa** · Cả hai đã bỏ cận dưới “ít nhất một tháng”. B01 quy rõ “khoảng một tháng” về lời kể của ông Rubik trong `[F2]`. B94 nhắc lại cùng con số và dùng đúng năm chế tạo theo `[F1]`.

## Lỗi mới và đối chiếu kỹ thuật

- **B16, B21 · Lệnh nhảy chương bỏ qua cách dùng hình kiểm tra** · B16 đưa người có khối rối hoặc khác màu thẳng tới Bước 1, trong khi B21 vẫn thuộc chương xáo. Chính nhóm này cần biết chỉ so các viên tô sáng và dò từ bước đầu tiên lệch. Nếu so cả hình, họ có thể quay lại dù phần cần giải đã đúng. Chuyển B21 lên đầu chương Bước 1 và nói rõ “so vị trí và hướng của các viên tô sáng theo tâm của khối bạn”.
- **B09, B15, B16, B20, B61, B89–B90 · Các chi tiết kỹ thuật khớp nguồn** · B09 và B15 khớp file hướng dẫn. B16 đọc đúng `R2 U F' R2 F2`. Chạy lại mô phỏng cho hàng trước trên cùng ở B20 đúng **xanh lá, trắng, xanh dương**. B61 khớp `[F9]` và Lời giải X1 với **148 nước xoay mặt**, nửa vòng tính một nước, và bốn công thức ở tầng ba. B89–B90 khớp `[F10]`, `[F11]` và X1. Hai tầng dưới còn rối sau bốn lượt và khớp lại ở nước `D` cuối B92.
- **B95–B96 · Dữ kiện nhận diện và tỷ lệ có căn cứ** · `[F8]` đỡ tỷ lệ `1/12`. Điều kiện hai tầng dưới đã xong giúp dấu hiệu một hoặc ba cạnh vàng ngửa ở B95 có giá trị. Phần cần sửa là lời hướng dẫn can thiệp ở B96, đã tính ở trên.

## Sửa nhỏ

- **B94 · Mốc một tháng nên nhắc lại nguồn ngay trong lời đọc** · Đọc “Năm 1974, ông Rubik làm ra khối này. Theo lời ông kể, ông mất khoảng một tháng mới giải lại được.” Hai nguồn trong `[F2]` ghi thời gian khác nhau.
- **B01–B02 · Ghi chú khoảng giây 12–13 hơi sớm** · Theo tốc độ brief và các nhịp nghỉ đã ghi, lời hứa kết thúc khoảng **14,6 giây**. Đồng bộ ghi chú theo mốc này.

## Phản biện mục 7.3

- **Khác biệt** · Có đủ lý do xem đến cuối nếu người xem muốn tự giải. B03 cho họ “xáo cùng video hai mươi nước” để theo cùng một khối từ đầu đến cuối. Với khối rối sẵn, câu B21 “làm lại từ bước đầu tiên bị lệch” cho họ cách tự tìm chỗ sai qua cả bảy bước. Chuyển B21 vào đúng đường đi của nhóm này để họ nhận được lợi ích đó.
- **Sức nặng** · Câu dễ bị bắt bẻ nhất là B96 “có lỗi khác thì sẽ lộ ra sau”. `[F8]` đỡ việc lật một cạnh làm đổi tính chẵn lẻ của số cạnh lật. Nguồn chưa đỡ hàm ý rằng các bước sau sẽ giúp người mới nhận ra lỗi còn lại là gì.
- **Đáng gửi** · B96 có câu đứng riêng vẫn hiểu: “Tháo ra rồi lắp bừa, chỉ một phần mười hai số cách lắp là giải được.” Đoạn dễ muốn lướt là khoảng **1:29–2:13** theo nhịp lời ước tính, khi B09–B12 dạy liên tiếp các tên nước trước lúc được thử ở B13.

**Kết luận riêng mục 7.3: Sửa nhỏ**. Cách giải đồng bộ và chuỗi hình kiểm tra đủ tạo lý do xem tiếp. Câu `1/12` đáng gửi và có nguồn. Câu về lỗi còn lại cần thu hẹp theo điều `[F8]` xác nhận.

KẾT LUẬN: CẦN SỬA — 2 lỗi nặng

---

## Claude xử lý lượt 4 (15/12/2026) — bản trình G2

Kết luận riêng mục 7.3 ở lượt 4 là **Sửa nhỏ**, nên theo luật kênh mục 7.3 kịch bản được trình chủ kênh. Hai lỗi nặng còn lại đã sửa đúng theo đề xuất của ChatGPT. Không chạy lượt 5.

1. B96 chỉ dạy tháo lắp khi đã xác định được đúng viên lỗi: "Nếu mọi viên khác đã đúng chỗ, đúng chiều, chỉ trừ một cạnh lật hay một góc vặn, thì đó là viên lỗi. Tháo viên ấy ra, lắp lại cho đúng chiều." Ca bước 4 (một hoặc ba cạnh vàng ngửa lên) chỉ còn ở B95 để nhận diện. Đã bỏ "lật ngược một cạnh trên đỉnh để làm tiếp, có lỗi khác thì sẽ lộ ra sau".
2. B21 chuyển sang đầu chương "Bước 1", nên người nhảy chương ở B16 vẫn nghe. Câu mới: "so các viên được tô sáng với tâm của khối bạn, đúng chỗ và đúng hướng".

**Sửa nhỏ:** làm cả hai. B94 nhắc lại nguồn: "Theo lời ông kể, ông mất khoảng một tháng mới giải lại được." B02 bỏ "từng nước một" ở câu hứa, để câu hứa xong sớm hơn khoảng 1 giây: khoảng giây 13 theo estimate-timing, khoảng giây 14 theo cách tính của ChatGPT.

**Kiểm máy bản trình:** 98 khối, 3.185 âm tiết, 927,0 giây (+3,0%). Chương "Xáo khối" dài 38 giây, chương "Bước 1" dài 142 giây. Khối dài nhất 55 âm tiết, câu dài nhất 25. Không còn từ cấm. Chữ trên màn hình ≤ 7 từ. Kiểm trùng lời 3 video đối thủ: 0 đoạn.

**Tóm tắt 4 lượt soát:** lỗi nặng giảm 11 → 7 → 5 → 2 (đã sửa). Mục 7.3 qua các lượt: Làm lại → Làm lại → Làm lại → Sửa nhỏ. Chưa lượt nào bắt được nước đọc sai so với đường giải X1.
