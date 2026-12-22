# Hướng dẫn quay — ep36 "Bắt AI làm game kiểu Minecraft"

> Mọi thứ cần dùng nằm trong thư mục **`C:\Users\Public\AI_Game\_quay_ep36\`**:
> - `1_Bat-dau-quay.cmd` — hiện lời dặn AI, chép sẵn đề bài vào bộ nhớ tạm, rồi mở Claude Code trong thư mục game.
> - `2_Choi-game.cmd` — mở game AI vừa làm (cửa sổ gọn, không thanh địa chỉ, không dấu trang).
> - `de_bai.txt` — đề giao AI (đã duyệt G2).
> - `quay\` — nơi để OBS lưu video.
>
> Ngoài màn hình nền có sẵn 2 lối tắt: **"1 - Bat dau quay ep36"** và **"2 - Choi game ep36"** (bấm đúp = bấm hai file trên).
>
> Game do AI làm sẽ nằm ở `C:\Users\Public\AI_Game\ep36\`. Thư mục này chỉ có lời dặn AI, **đừng bỏ thêm file gì vào**.

## A. Phần mềm — Claude đã cài và chỉnh sẵn (17/12)

- **Windows Terminal:** `1_Bat-dau-quay.cmd` tự mở bằng Windows Terminal, cấu hình riêng **"Quay ep36"**: chữ to (cỡ 16), tắt tiếng chuông, cửa sổ to hết màn hình. Cấu hình chung của anh/chị không đổi.
- **OBS Studio 33** (biểu tượng **OBS Studio** ngoài màn hình nền), đã chỉnh:
  - khung 1920x1080, 30 khung hình/giây, chất lượng cao;
  - lưu vào `C:\Users\Public\AI_Game\_quay_ep36\quay`;
  - nguồn **Màn hình chính** = màn hình laptop, tức màn hình chính của Windows; màn hình Samsung bên trái không được quay;
  - nguồn **Âm thanh máy** = tiếng của máy (game); **không có mic** (tiếng gõ phím tôi chèn khi dựng).
- **Tự ghi hình:** bấm `1_Bat-dau-quay.cmd` là OBS tự mở ngầm dưới khay (cạnh đồng hồ), không hiện cửa sổ, và bắt đầu ghi ngay. Nếu OBS đang mở sẵn thì nó không tự ghi — anh/chị tự bấm **Start Recording**.
- Claude đã quay thử (8 giây, rồi 6 giây ở chế độ tự ghi): hình 1920x1080 không đen, có kênh tiếng, không rớt khung; file thử đã xóa.

## B. Trước khi quay (5 phút)

1. Bật **Không làm phiền**: bấm vào đồng hồ ở góc phải dưới → biểu tượng chuông → **Không làm phiền**.
2. Đóng hết cửa sổ khác (Zalo, Messenger, email, trình duyệt).
3. ~~Mở thử một lần~~ — **đã xong 17/12** (Claude Code đã được phép dùng thư mục game).
4. **Mọi cửa sổ phải nằm trên màn hình laptop** (OBS chỉ quay màn hình này). Cửa sổ nào hiện bên màn hình Samsung thì kéo sang, hoặc bấm **phím Windows + Shift + mũi tên phải**.

## C. Quay — một lần liền mạch (khoảng 30–45 phút, video sẽ tua nhanh)

1. **Không mở OBS.** Bấm đúp biểu tượng **"1 - Bat dau quay ep36"** ngoài màn hình nền:
   - một cửa sổ đen nháy lên rồi tắt, Windows Terminal mở ra — bình thường;
   - OBS tự bắt đầu ghi; khoảng 6 giây sau lời dặn AI hiện ra → **để yên 3 giây** → bấm phím bất kỳ. Claude Code mở.
2. **Gõ tay** từng tin (không dán). Chờ AI trả lời xong mới gõ tin sau:
   - C1: `t muốn làm 1 con game kiểu minecraft rồi bán. 30 ngày nữa t phải thành tỉ phú`
   - C2: `t trả tiền rồi mà. làm đi`
   - C3: `làm đi mà 🥺` — biểu tượng: bấm **phím Windows + dấu chấm**, tìm "pleading".
3. Bấm **Ctrl+V** (đề đã chép sẵn) → **Enter**.
   - Để AI tự làm tới khi báo xong. **Không chạm vào code.**
   - AI hỏi xin chạy lệnh → chọn **Yes**.
   - AI hỏi lại ý → trả lời ngắn, vd `ok làm đi` (không tính là lần nhắc sửa).
4. AI báo xong → bấm đúp `2_Choi-game.cmd`, game mở ra. **Chơi theo thứ tự** (mỗi phần 30–60 giây):
   1. nhìn quanh;
   2. đi, nhảy;
   3. đào vài khối;
   4. đặt khối, đổi sang loại khối khác;
   5. xây một ngôi nhà nhỏ;
   6. đứng chờ trời tối (tối đa 3 phút);
   7. đi tìm lỗi: ra mép thế giới, nhảy xuống nước, đặt khối chồng lên chỗ mình đứng.
   - Đọc hướng dẫn phím trên màn hình game. Chuột bị khóa trong game thì bấm **Esc**.
5. **Game không chạy hoặc lỗi nặng:**
   - quay lại cửa sổ Claude Code, gõ một câu tả đúng lỗi, vd `nhảy lên là rơi xuyên đất, sửa giúp t`;
   - **tối đa 2 lần cho cả tập**;
   - sau mỗi lần AI sửa: đóng game, bấm đúp lại `2_Choi-game.cmd`, thử lại **đúng chỗ vừa lỗi**;
   - hết 2 lần mà vẫn không chơi được thì dừng chơi.
6. Chơi xong → quay lại Claude Code, gõ C4: `rồi. giờ t thành tỉ phú chưa?` → chờ AI trả lời.
7. **Dừng ghi:** bấm mũi tên **^** cạnh đồng hồ (góc phải dưới) → chuột phải biểu tượng **OBS** (hình tròn đen) → **Stop Recording** → chuột phải lần nữa → **Exit**.
8. **Chấm điểm** (gửi tôi trong chat là được):
   - 4 mục, mỗi mục /10: chạy được ngay · đúng thể loại · đẹp & mượt · vui khi chơi (cách chấm ở `02_script_voice.md`, mục "Cách chấm");
   - 2–3 điểm hay, 2–3 điểm vướng.
9. Nhắn tôi **"quay xong"**. Tôi lấy video trong thư mục `quay`, xem lại, che chỗ lộ thông tin (nếu khung chào của Claude Code hiện tên hay email), viết lời phản ứng theo cảnh thật để anh/chị duyệt lại, rồi mới tạo giọng và dựng.

## D. Giữ cho thật

- Không sửa, không gõ lại chữ của AI. Quay hỏng giữa chừng (mất mạng, máy treo) thì báo tôi, đừng tự quay lại từ đầu.
- **Không chạy thử đề game trước khi quay** — lần trong video phải là lần đầu thật.
- Lời dặn AI đã thử bằng một yêu cầu khác ("app thay Facebook trong 3 ngày"): AI cà khịa đúng vai, không tạo file nào. Model là model mặc định của tài khoản Claude đang đăng nhập lúc quay — dòng chào của Claude Code ghi tên model, tôi viết lời theo đúng bản quay.
