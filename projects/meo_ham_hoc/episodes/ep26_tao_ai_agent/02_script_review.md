---
file: 02_script_review
ep_id: ep26_tao_ai_agent
role: soat_kich_ban
reviewed_by: codex (ChatGPT, gpt-6.2-sol) — qua role_run.mjs, chỉ đọc
date: 2026-12-12
note: "AI soát — không phải chốt duyệt"
---

# Soát kịch bản ep26_tao_ai_agent trước G2

> Nguyên văn câu trả lời của ChatGPT (soát bản 213 âm tiết). Phần "Claude xử lý" ở cuối file.

## Lỗi nặng

- **B08 · Vụ năm 2025 bị kể rộng hơn [F17].** “Không đụng vào gì” làm mất bối cảnh lệnh tạm dừng thay đổi. “Xóa sạch dữ liệu thật của một công ty” dễ khiến người nghe hiểu là toàn bộ dữ liệu công ty đã mất, trong khi hồ sơ ghi dữ liệu bị xóa trên hệ thống thật và người dùng đã khôi phục được · Đề xuất sửa: “Năm hai nghìn hai mươi lăm, một trợ lý AI lập trình xóa dữ liệu trên hệ thống thật dù đang có lệnh tạm dừng thay đổi. Người dùng sau đó khôi phục được dữ liệu.” Sửa cả hook dự phòng số 1 theo cùng phạm vi.
- **B11 · “Giờ nó mới là AI agent” biến các rào chắn thành tiêu chí định nghĩa.** [F1][F3][F6][F7] nhấn vào việc AI tự chọn bước, dùng công cụ và dựa vào kết quả để đi tiếp. Bộ nhớ, cổng duyệt và hạn mức là các phần được lắp cho ví dụ này. [F5][F11] giải thích vì sao cần rào chắn, chưa chứng minh đây luôn là phần “khó nhất” · Đề xuất sửa: “Nó tự tìm chuyến và chọn bước tiếp theo. Đến lúc trả tiền, nó chờ bạn duyệt. Đó là một AI agent có rào chắn.”
- **B06 · Cảnh chèn lệnh bỏ qua điều kiện để tiền thực sự chuyển đi.** [F11][F16] hỗ trợ việc nội dung trang có thể khiến AI làm sai. Tình huống chuyển tiền còn phụ thuộc vào quyền dùng công cụ thanh toán. Lời đọc hiện phát nguyên câu lệnh, trong khi brief yêu cầu minh họa qua việc robot bị lừa · Đề xuất sửa: “Nhưng trang bán vé giả cài lời dụ chuyển tiền. Bạn đã cho nó quyền thanh toán. Thế là nó làm theo.” Giữ hình đồng xu và nhịp lặng để kể hậu quả.
- **B09 · Lời đọc chưa nói rõ cổng khóa thao tác cho đến khi có người duyệt.** “Phải hỏi bạn trước” mới nêu việc hỏi. Hình có con dấu mở cổng, nhưng lời đọc cần truyền đạt cơ chế đó theo [F9][F10][F11][F12]. “Việc tốn tiền” cũng dễ bị hiểu là cả phí chạy AI ở B10 · Đề xuất sửa: “Đến bước thanh toán hay làm việc khó hoàn tác, cổng khóa lại. Bạn duyệt thì nó mới được làm tiếp.”

## Các điểm cần chỉnh

- **B01 · Mở đầu có hành động ngay từ khung 0 và có bảng ước lượng đúng yêu cầu, nhưng lời còn chậm hơn mục tiêu 2 giây.** Câu hiện tại mất khoảng 2,3 giây, vẫn trong trần 3 giây. Chỉ còn khoảng 0,7 giây để bắt đầu B02, nên điểm neo “chatbot” chưa kịp nghe trọn trong bảng hiện tại. Brief cũng yêu cầu báo rõ đây là tình huống giả định · Đề xuất sửa: mở bằng “AI tự đặt vé?” rồi nối “Giả sử bạn giao việc đó cho một chatbot chỉ biết trả lời.” Cập nhật bảng 0–1 / 1–2 / 2–3 giây theo lời mới.
- **B11 · Hook và hướng tiêu đề cùng hứa giải thích cách AI đặt vé, nhưng phần kết mới trả lời bằng hình tấm vé.** “Tự đặt vé” cần được hiểu nhất quán với bước duyệt ở B09 · Đề xuất sửa: dùng tiêu đề dự kiến “AI tự đặt vé máy bay bằng cách nào?”, giữ câu kết phân biệt bước AI tự làm với bước người dùng duyệt, rồi cho dấu **DUYỆT** xuất hiện trước khi vé in ra.
- **B02 · “Một con chatbot” dễ bị nghe thành nhận xét về mọi chatbot.** [F6] nói cụ thể về chatbot hỏi–đáp đơn giản. Câu thoại nhân vật cũng thiếu ngoặc kép theo luật giọng đọc của kênh · Đề xuất sửa: “Bạn thử một chatbot chỉ biết trả lời. Nó bảo: ‘Bạn nên đặt vé nhé!’ Rồi thôi.”
- **B03 · “Trình duyệt, lịch, ví tiền” kể tên đạo cụ mà chưa nói rõ chúng giúp AI làm gì.** [F2][F7] hỗ trợ việc dùng công cụ để hành động. “Ví tiền” còn dễ lẫn với hạn mức phí ở B10 · Đề xuất sửa: “Bạn cho nó công cụ để mở trang bán vé, xem lịch và thanh toán.”
- **B04 · “Làm tiếp” dễ nghe thành bước mặc định sau mỗi lượt.** [F1][F3][F4][F8] hỗ trợ việc dùng kết quả để chọn bước sau hoặc dừng · Đề xuất sửa: “Nó tự chọn một bước, làm thử, xem kết quả rồi quyết định đi tiếp hay dừng.”
- **B05 · “Chạy lâu, nó quên” gán nguyên nhân cho thời gian chạy.** [F15] nói mô hình dễ bỏ sót thông tin nằm giữa một ngữ cảnh dài · Đề xuất sửa: “Thông tin dồn lên, nó bỏ sót ngày bay. Bạn cho nó một cuốn sổ để ghi lại.”
- **B07 · “Dặn thôi chưa đủ” đúng với [F11][F16], nhưng lời hiện tại chưa gọi tên việc đánh dấu nội dung từ trang.** Hình kính lọc đã có chỗ để thể hiện · Đề xuất sửa: “Bạn đánh dấu chữ lấy từ trang là nội dung chưa đáng tin. Nhưng nó vẫn có thể bị lừa.”
- **B10 · “Đốt sạch tiền” dễ bị hiểu là tiền trong ví mua vé.** [F13] nói về phí phát sinh theo lượt sử dụng. “Bao nhiêu bước, bao nhiêu tiền” cũng chưa nói rõ là mức tối đa · Đề xuất sửa: “Nó chạy tới sáng, phí cứ tăng. Bạn đặt trần số bước và tiền chạy AI.”
- **B08 · “Hai không hai lăm” nghe như đọc từng chữ số, còn câu chuyện thật dồn nhiều ý vào một hơi.** “AI”, “chatbot”, “agent” và “web” đã có ghi chú cách đọc, nhưng “web đọc web” chưa giúp xử lý phát âm · Đề xuất sửa: dùng cách đọc năm và hai câu ngắn ở B08 như trên, thay “web” bằng “trang bán vé” ở B06, thử riêng “ây-ai”, “chát-bót” và “ây-giần” bằng giọng Tony Hoang ở G3. Tính lại thời lượng sau khi chốt lời vì 63–65 giây hiện là ước lượng.

Đã áp dụng bốn ngoại lệ G0. Mục kiểm chế độ A không áp dụng cho tập này.

KẾT LUẬN: CẦN SỬA — 4 lỗi nặng

---

## Claude xử lý (2026-12-12)

Kịch bản sau khi sửa: 216 âm tiết, công thức 66,4 s (+3,8%), giọng thật ước 63–65 s.

**Đã sửa theo soát:**
- **B08 (lỗi nặng):** "được dặn không đụng vào gì, vẫn xóa sạch dữ liệu thật của một công ty" → "được dặn không sửa gì, vẫn xóa hồ sơ thật của hơn một nghìn công ty". Bám đúng F17: lệnh đóng băng, hồ sơ của hơn 1.190 công ty. Bỏ chữ "sạch". Việc khôi phục được hiện thành dòng nhỏ trên tivi ("sau đó khôi phục được") và ghi ở mô tả, không đọc thành lời để giữ nhịp. Hook dự phòng 1 sửa theo.
- **B11 (lỗi nặng):** "Giờ nó mới là AI agent" → "Giờ nó mới là AI agent **dùng được**". Vậy là không định nghĩa lại agent: từ B04 nó đã là agent. "Khó nhất không phải…" → "Cái khó không chỉ là…" để bỏ ý tuyệt đối. Hình kết: dấu DUYỆT đóng trước khi vé in ra, đúng góp ý về lời hứa "tự đặt vé".
- **B09 (lỗi nặng):** "việc tốn tiền… phải hỏi bạn trước" → "việc trả tiền… phải chờ bạn duyệt". Lời đã nói rõ cổng khóa tới khi người duyệt, và không lẫn với phí chạy AI ở B10.
- **B10:** "đốt sạch tiền" → "hóa đơn tăng vọt". Đây là phí chạy AI (F13), không phải ví mua vé. Ví nằm yên sau cổng; hình đổi từ đồng xu bay sang cuộn hóa đơn dài ra.
- **B06:** "trang web" → "trang bán vé" (rõ bối cảnh, bớt một từ tiếng Anh).
- **B02, B06, B07:** câu thoại và lời dặn đặt trong ngoặc kép, đúng luật một người kể (rules.md §4).
- **Điểm neo:** ghi lại là "AI + đặt vé máy bay", gọi tên ngay câu đầu. Cả hai đều quen với khán giả 13–24 tuổi, nên không cần "chatbot" lọt tai trước giây 3.

**Giữ nguyên, kèm lý do:**
- **B06, phần "quyền thanh toán":** cái ví đã được giao ở B03 ("trình duyệt, lịch, ví tiền"), nên người xem đã biết nó có quyền trả tiền. Thêm câu "bạn đã cho nó quyền thanh toán" sẽ làm chậm khoảnh khắc mạnh nhất. Câu lệnh giấu đọc thành lời vì đó là cú lừa người xem cần nghe. Brief không cấm đọc, chỉ cấm logo và trang thật.
- **B01:** giữ "Bạn muốn AI tự đặt vé máy bay." Cụm gây tò mò ước nghe trọn ở 2,3 s, dưới trần 3 s. Mở bằng câu hỏi "AI tự đặt vé?" làm mất chủ ngữ "bạn" của cả dạng phim. Chữ "Bạn muốn" đã cho biết đây là tình huống giả định. Đo lại khi lồng tiếng.
- **B03:** giữ ba danh từ "trình duyệt, lịch, ví tiền". Đồ vật cụ thể dễ vẽ, dễ nhớ hơn câu chức năng. B10 đã đổi sang "hóa đơn" nên không còn lẫn với ví.
- **B04:** giữ "nghĩ, làm, xem kết quả, làm tiếp" (nhịp ReAct, F3, F14). Phần dừng để dành cho B10, mỗi vòng một bộ phận.
- **B05:** giữ "chạy lâu, nó quên". Chạy lâu thì ngữ cảnh dài ra, dễ bỏ sót thông tin ở giữa (F15). "Thông tin dồn lên" trừu tượng hơn với người 13–24 tuổi. Đã rút "ghi việc quan trọng" thành "ghi nhớ" để bù thời lượng.
- **B07:** "Chữ trên mạng chỉ là thông tin, không phải mệnh lệnh" đã là cách đánh dấu nội dung chưa đáng tin (F11: tách nội dung không tin cậy). Hình kính lọc gắn nhãn "THÔNG TIN" thể hiện điều đó.
- **"Hai không hai lăm":** đây là cách đọc năm quen miệng của người Việt trẻ, không phải đọc từng chữ số. Sẽ nghe thử bằng giọng Tony Hoang khi lồng tiếng, cùng với "ây-ai", "chát-bót", "ây-giần".
