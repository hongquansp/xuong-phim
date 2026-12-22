---
ep_id: ep35_da_tuong
file: 00_input_brief
gate: G0
gate_status: approved         # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"ok\" — trả lời câu hỏi \"Anh/chị có duyệt G0 brief tập Dã Tượng (chuyện câu hỏi cướp ngôi, kèm 3 điểm lệch luật kênh ở trên) để tôi bắt đầu nghiên cứu không?\"; gồm 3 điểm lệch luật kênh cho riêng tập này (tranh sử thi thay chibi, cấu trúc gương thay khung 5 đoạn, không bản đồ) và giữ đoạn Quốc Tảng."
created: 2026-12-16
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn câu mở trái khoáy; thứ tự kể theo cấu trúc gương (mục 0)
char_ref: null              # tranh sử thi như ep28, ep31, ep34, không chibi (mục 0) — bảng vai riêng làm ở bước storyboard
topic: "Trần Hưng Đạo đem lời trăng trối của cha (phải lấy thiên hạ, tức cướp ngôi vua) hỏi hai gia nô Dã Tượng và Yết Kiêu, lúc cả đạo quân trong tay ông. Hai người can: giàu sang một thời, tiếng xấu nghìn năm; thề chết già làm gia nô chứ không làm quan bất trung bất hiếu. Ông cảm động khóc, khen hai người. Về sau ông giả vờ hỏi các con câu ấy: con thứ Quốc Tảng lấy vua Tống làm ví dụ, ông rút gươm định giết. Cùng một câu hỏi, người hầu can thì được khen, con trai xui thì suýt bị chém"
main_keyword: "Dã Tượng"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO); phụ: Trần Hưng Đạo cướp ngôi, Yết Kiêu, Trần Quốc Tảng, gia nô Hưng Đạo Vương
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep35_da_tuong

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep35_da_tuong G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-16: *"Làm tiếp tập tiếp theo nhé"*, rồi chọn **Dã Tượng** (nối loạt người của Trần Hưng Đạo: Phạm Ngũ Lão, Yết Kiêu, Nguyễn Địa Lô).

## 0. Cần biết trước khi duyệt

- **Đổi sự việc so với dự kiến.** Chuyện quen thuộc nhất về Dã Tượng là câu ông nói ở bến Bãi Tân ("Yết Kiêu chưa thấy Đại vương thì nhất định không dời thuyền"). Nhưng **ep31 đã kể chuyện này** (khối B12–B13: cả thủy quân tan, chỉ còn thuyền Yết Kiêu chờ). Tra *Đại Việt sử ký toàn thư* thì thấy Dã Tượng còn xuất hiện ở **một chuyện mạnh hơn, ep31 chưa kể**: Trần Hưng Đạo hỏi hai gia nô có nên cướp ngôi vua theo lời cha dặn. Brief này chọn chuyện đó. Chuyện Bãi Tân để vào mô tả.
- **Sử không chép ai trong hai người nói.** *Toàn thư* viết "hai người gia nô can" (二奴止之), ghi tên Dã Tượng trước (家奴野象、歇驕). Lời đọc luôn nói "hai người"; hình để Dã Tượng ở tiền cảnh, Yết Kiêu bên cạnh, cùng khuôn mặt Yết Kiêu của ep31.
- **"Giả vờ hỏi" chỉ chép với người con.** Với con, sử viết 陽問 (giả vờ hỏi). Với hai gia nô, sử chỉ viết "đem lời cha nói với họ". Lời đọc **không nói** ông thử lòng hai người hầu; để câu hỏi đó cho bình luận ghim.
- **Trần Hưng Đạo vốn không đồng ý với cha.** Sử chép ông "ghi lời ấy trong lòng, nhưng không cho là phải" (寘之于懷，而不以為然). Lời đọc phải nói câu này sớm, để không ai hiểu nhầm là ông định cướp ngôi. Cũng không nói ông bỏ ý cướp ngôi *nhờ* hai người hầu.
- **Không hư cấu.** Mọi lời trong ngoặc kép lấy từ *Toàn thư* (G1 đối chiếu bản dịch in). Hình có thể vẽ hai người quỳ, đèn dầu, nhưng lời đọc không tả những chi tiết sử không chép (nơi chốn, quỳ, đêm).
- **Cảnh rút gươm kể bằng hình biểu tượng** (luật kênh mục 1): lưỡi gươm rút khỏi vỏ, bóng gươm trên vách. Không chém, không máu. Quốc Tảng không vẽ xấu hay làm trò cười.

**Ba điểm lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 1: chibi 2D trong cảnh 3D | **Tranh sử thi chi tiết như ep28, ep31, ep34** (chủ kênh đã chọn cho cả loạt người của Trần Hưng Đạo) |
| `rules.md` mục 5: khung kể 5 đoạn | Kể theo **cấu trúc gương**: một câu hỏi, hỏi hai lần, hai câu trả lời ngược nhau, hai kết cục ngược nhau. Giữ câu mở trái khoáy của DNA |
| `rules.md` mục 2: tập trận đánh có bản đồ | **Không có bản đồ**: tập này không kể trận đánh |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Cha dặn Trần Hưng Đạo cướp ngôi vua. Lúc nắm cả đạo quân, ông đem câu ấy hỏi người hầu và con trai. Ai trả lời thế nào, và nhận lại gì?
- **Góc tiếp cận riêng:** các video về Dã Tượng kể tiểu sử ("người quản tượng", "mãnh tướng voi chiến", chủ yếu không có nguồn) hoặc kể chuyện Bãi Tân. Tập này kể **một câu hỏi đặt hai lần**: người hầu nói không thì được khen đến khóc, con ruột xui làm thì suýt bị chém. Người xem tự thấy hai người hầu đứng ở đâu.
- **Khoảnh khắc mạnh nhất:** đèn dầu lay, hai người hầu trước mặt chủ tướng. Lặng. Rồi câu: *"Chúng tôi thề chết già làm gia nô, chứ không làm quan mà bất trung bất hiếu."* Cận mặt Trần Hưng Đạo, mắt ướt.
- **Cú lật thứ hai:** cùng khung hình, cùng ngọn đèn, lần này là con trai. Câu trả lời ngược lại. Tiếng gươm rút khỏi vỏ.
- **Điểm neo:** Trần Hưng Đạo; Yết Kiêu (rất quen nhờ phim hoạt hình cổ tích, 0,96–1,2 triệu lượt); "cướp ngôi vua".
- **Câu 1 — ai/cái gì + chuyện gì trái khoáy:** *"Cha Trần Hưng Đạo trăng trối: con phải cướp ngôi vua."* (11 âm tiết, khoảng 3 giây). Chữ lớn trên hình: **"CƯỚP NGÔI VUA"**. G1 kiểm cách nói "cướp ngôi" so với nguyên văn "lấy thiên hạ" (得天下).
- **Câu 2 — sự việc đi tiếp:** *"Ông không cho là phải. Nhưng khi cả đạo quân nằm trong tay, ông đem lời ấy hỏi hai người hầu."*
- **Câu đáng kể lại:** *"Cùng một câu hỏi cướp ngôi: hai người hầu can, được khen đến khóc; con trai xui làm, suýt bị chém."* (G1 kiểm chữ "xui": Quốc Tảng chỉ dẫn chuyện vua Tống, không nói thẳng "nên làm".)
- **Hình khung 0:** giường bệnh trong phòng tối, một người cha già gầy (An Sinh Vương Trần Liễu) nắm chặt tay người con trai mặc giáp (Trần Hưng Đạo); sau lưng họ, bóng một ngai vàng in trên vách. Tắt tiếng vẫn hiểu: lời dặn về ngai vàng.
- **Điều mới đem thử** (`rules.md` mục 7.4): **cấu trúc gương**. Lần hỏi thứ hai dùng lại đúng bố cục, góc máy, ánh đèn của lần thứ nhất, chỉ đổi người trả lời. Để sau này biết lối kể "đặt cạnh nhau cho người xem tự so" có giữ người xem ở giây 40–55 và có làm tăng chia sẻ không.
- **Dự phòng câu mở:**
  - *"Trần Hưng Đạo hỏi hai người hầu: ta có nên cướp ngôi vua?"* Rõ, nhưng dễ hiểu nhầm là ông muốn cướp.
  - *"Trần Hưng Đạo rút gươm định giết con ruột mình."* Giật gân, nhưng lộ cú lật cuối và lệch khỏi Dã Tượng.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Cha Trần Hưng Đạo trăng trối: con phải cướp ngôi vua | Giường bệnh, cha nắm tay con, bóng ngai vàng trên vách |
| 1 | Ông không cho là phải. Khi cả đạo quân trong tay, ông đem lời ấy hỏi hai người hầu: Dã Tượng và Yết Kiêu | Trần Hưng Đạo trong giáp, sau lưng là doanh trại; hai gia nô áo nâu bước vào ánh đèn |
| 2 | Chủ làm vua thì người hầu thành quan lớn. Họ chỉ cần gật đầu | Bóng hai người hầu trên vách dài ra thành bóng hai vị quan đội mũ cánh chuồn (hình tưởng tượng) |
| **3** | **Hai người can: giàu sang được một thời, tiếng xấu để lại nghìn năm. Đại vương chẳng đủ giàu sang rồi sao? Chúng tôi thề chết già làm gia nô, chứ không làm quan mà bất trung bất hiếu** | **Lặng; bóng quan trên vách tan đi; cận mặt Dã Tượng, rồi Yết Kiêu, điềm tĩnh** |
| 4 | Trần Hưng Đạo cảm động đến khóc, khen ngợi hai người | Cận mắt ông trong ánh đèn |
| 5 | Về sau, ông giả vờ đem câu ấy hỏi các con. Con thứ Quốc Tảng bước lên: vua lập nhà Tống vốn là ông già làm ruộng, gặp thời mà có thiên hạ | **Gương:** cùng khung, cùng đèn; người đứng trước ông là chàng trai áo gấm |
| 6 | Ông rút gươm: kẻ loạn thần sinh ra từ đứa con bất hiếu. Ông định giết con | Lưỡi gươm rút khỏi vỏ, bóng gươm trên vách, đèn chao |
| 7 | Lúc sắp mất, ông dặn: đậy nắp quan tài xong mới cho Quốc Tảng vào viếng | Linh cữu, nắp đã đậy; một bóng người đứng ngoài cửa |
| Kết | Câu đáng kể lại | Màn hình chia đôi: hai người hầu trong ánh đèn ấm / người con trước lưỡi gươm lạnh |

### Bản kể thử (chưa phải kịch bản: 198 âm tiết, ước 55–58 giây; G2 thêm chi tiết từ G1 cho đủ 63–65 giây)

> Cha Trần Hưng Đạo trăng trối: con phải cướp ngôi vua.
>
> Ông không cho là phải. Nhưng khi cả đạo quân nằm trong tay, ông đem lời ấy hỏi hai người hầu: Dã Tượng và Yết Kiêu.
>
> Chủ làm vua thì người hầu thành quan lớn. Họ chỉ cần gật đầu.
>
> Hai người can: "Làm kế ấy, giàu sang được một thời, tiếng xấu để lại nghìn năm. Đại vương chẳng đủ giàu sang rồi sao?"
>
> "Chúng tôi thề chết già làm gia nô, chứ không làm quan mà bất trung bất hiếu."
>
> Trần Hưng Đạo cảm động đến khóc, khen ngợi hai người.
>
> Về sau, ông giả vờ đem câu ấy hỏi các con.
>
> Con thứ là Quốc Tảng bước lên: ông vua lập nhà Tống vốn là ông già làm ruộng, gặp thời mà có thiên hạ.
>
> Trần Hưng Đạo rút gươm: "Kẻ loạn thần sinh ra từ đứa con bất hiếu." Ông định giết con.
>
> Đến lúc sắp mất, ông còn dặn: đậy nắp quan tài xong, mới cho Quốc Tảng vào viếng.
>
> Cùng một câu hỏi cướp ngôi. Hai người hầu can, được khen đến khóc. Con trai xui làm, suýt bị chém.

Chỗ có thể thêm cho đủ thời lượng (G2 chọn, đều có trong *Toàn thư*): câu trả lời của người con kia, Hưng Vũ Vương (*"Họ khác còn không nên, huống chi cùng họ"*), làm nhịp đệm trước Quốc Tảng; hoặc một câu kết về hai người hầu: khi Trần Hưng Đạo mất, sử ghi Dã Tượng, Yết Kiêu là gia thần của ông, có dự công dẹp Toa Đô, Ô Mã Nhi.

### Tiêu đề (chốt ở G5, đây là hướng)

| # | Tiêu đề | Ký tự | Nhận xét |
|---|---|---|---|
| **1** | **Trần Hưng Đạo hỏi Dã Tượng: có nên cướp ngôi vua?** | 49 | **Đề xuất.** Neo vào tên ai cũng biết, câu hỏi gây tò mò; từ khóa chính nằm trong nửa đầu |
| 2 | Dã Tượng: gia nô thà chết già chứ không để chủ cướp ngôi | 55 | Có từ khóa ngay đầu, nói rõ giá trị; tên Dã Tượng ít người biết |
| 3 | Cùng câu hỏi cướp ngôi, gia nô được khen, con trai suýt chết | 59 | Lộ cấu trúc gương; dài, thiếu từ khóa chính |

Chữ ảnh bìa (hướng): **"CƯỚP NGÔI?"** hoặc **"THÀ LÀM GIA NÔ"**.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi biết Trần Hưng Đạo và ba lần thắng quân Nguyên; biết Yết Kiêu qua truyện cổ tích, phim hoạt hình; người đã xem ep28, ep31, ep34 của kênh.
- **Đã biết:** Trần Hưng Đạo là anh hùng, trung thành với vua. **Chưa biết:** cha ông từng dặn ông cướp ngôi; ông đem câu đó hỏi hai người hầu; người con trả lời sai suýt bị ông giết.
- **Sau khi xem, họ sẽ:** nhớ tên Dã Tượng đi cùng Yết Kiêu, kể lại câu "thà chết già làm gia nô", và tranh luận ở bình luận: Trần Hưng Đạo hỏi thật hay thử lòng.

## 4. Thông điệp cốt lõi (1 câu)

> Lòng trung không đo bằng chức tước: hai người hầu thà làm gia nô suốt đời còn hơn đổi tiếng xấu nghìn năm lấy giàu sang.

## 5. Phong cách

- **Giọng điệu:** trầm, kể nhỏ như chuyện kín trong nhà; chậm hẳn ở câu thề của hai người hầu; nhanh, sắc ở đoạn người con và tiếng gươm; câu kết đều, chắc.
- **Hình:** tranh sử thi vẽ số như ep28, ep31, ep34 (người đúng tỉ lệ, góc máy thấp, ánh đèn dầu, khói hương). Hai mảng ánh sáng đối nhau: **lần hỏi người hầu ánh đèn vàng ấm**, **lần hỏi người con ánh xanh lạnh**, cùng một bố cục.
  - `style_anchor` (theo ep28, đổi ánh sáng cho cảnh trong nhà): `epic historical digital painting, painterly realism, dramatic low angle, warm oil-lamp light, deep shadows, incense haze, crimson and bronze accents against deep teal shadows, 13th-century Dai Viet, vertical 9:16, no text`
- **Nhân vật:** Trần Hưng Đạo và Yết Kiêu dùng lại khuôn mặt, phục trang đã vẽ ở ep31 (luật kênh mục 1: nhân vật có thật giữ màu riêng giữa các tập). Dã Tượng chưa có chân dung: người đàn ông vạm vỡ, áo nâu gia binh, đầu quấn khăn, điềm tĩnh. Trần Liễu: người cha già gầy trên giường bệnh. Quốc Tảng: chàng trai áo gấm, không vẽ xấu. Bảng vai làm ở bước storyboard.
- **Âm thanh:** tiếng bấc đèn, gió lùa; mọi tiếng tắt trước câu thề; tiếng gươm rút khỏi vỏ là tiếng to nhất tập.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 65% (tập phong kiến, `rules.md` mục 6.7). Là mục tiêu để làm, không phải lời hứa.
- **Vì sao vẫn làm chuyện phong kiến** (`rules.md` mục 6.3): chủ kênh muốn làm tiếp loạt người của Trần Hưng Đạo. Chuyện này có một câu hỏi rõ (có cướp ngôi không), hai câu trả lời đối nhau và một câu nói đáng nhớ, hợp Short hơn một bài tiểu sử. So kết quả với mức 61% của nhóm phong kiến.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-16):
  - *Người hai lần cứu Trần Hưng Đạo, vì sao sử sách lại quên mất tên thật của ông?* 87.237 lượt (19 phút; mô tả gọi Dã Tượng là người "hai lần cứu mạng Trần Hưng Đạo bằng một câu nói").
  - *5 thuộc hạ của Trần Hưng Đạo còn mạnh hơn cả Quan Vũ Trương Phi* 61.314 lượt; phim hoạt hình *Yết Kiêu và Dã Tượng – mãnh tướng xả thân cứu chủ* 30.249 lượt; *Danh tướng Yết Kiêu* 959.288 lượt.
- **Điểm yếu, nói thẳng:** video chỉ về Dã Tượng đều ít lượt (5.960; 569; 61). Video 61 lượt (*Dã Tượng là ai?…*, 9 phút) đã kể cả chuyện Bãi Tân lẫn chuyện cướp ngôi. Tên Dã Tượng không tự kéo người xem; tập sống nhờ câu mở có Trần Hưng Đạo và chữ "cướp ngôi". Nếu câu mở yếu, tập sẽ đứng. Cấu trúc gương chưa ai làm trong các video đã thấy.
- **Lúc đăng:** theo `rules.md` mục 6.2, khi kênh đã nguội. Không đăng liền sau ep34 (cùng loạt): chen một Short khác đề tài vào giữa.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Loại | Nguồn |
|---|---|---|
| An Sinh (Trần Liễu) sắp mất, cầm tay Quốc Tuấn dặn: "Con không vì cha lấy được thiên hạ thì cha chết dưới đất không nhắm mắt" (汝不能為我得天下，我死地下不瞑目). Quốc Tuấn ghi trong lòng nhưng không cho là phải | Chính sử | *Đại Việt sử ký toàn thư*, Bản kỷ q.6, năm Canh Tý 1300 — https://zh.wikisource.org/wiki/大越史記全書/本紀卷之六 |
| Khi đất nước rối ren, quyền quân quốc trong tay mình, ông đem lời cha nói với hai gia nô Dã Tượng, Yết Kiêu (家奴野象、歇驕). Hai người can: làm kế ấy giàu sang một thời mà tiếng xấu nghìn năm; Đại vương chẳng đủ giàu sang sao; thề chết già làm nô, không muốn làm quan mà không trung hiếu, chỉ xin lấy Đồ Dương Thuyết làm thầy. Quốc Tuấn cảm động khóc, khen ngợi (感泣嘉歎之) | Chính sử | Như trên |
| Một hôm ông giả vờ hỏi (陽問) Hưng Vũ Vương; Hưng Vũ Vương đáp họ khác còn không nên, huống chi cùng họ. Hôm khác hỏi con thứ Hưng Nhượng Vương Quốc Tảng (國顙); Quốc Tảng bước tới nói Tống Thái Tổ là ông già làm ruộng, gặp thời mà có thiên hạ. Ông rút gươm kể tội: "loạn thần sinh từ con bất hiếu", định giết. Lúc sắp mất dặn Hưng Vũ Vương: đậy nắp quan tài xong mới cho Quốc Tảng vào viếng | Chính sử | Như trên |
| Khi ông mất (ngày 20 tháng 8 năm 1300), sử khen ông biết tiến cử người hiền: Dã Tượng, Yết Kiêu là gia thần, có dự công dẹp Ô Mã Nhi, Toa Đô | Chính sử | Như trên |
| Chuyện bến Bãi Tân: Dã Tượng nói "Yết Kiêu chưa thấy Đại vương thì nhất định không dời thuyền" (đã dùng ở ep31) | Chính sử | *Toàn thư*, Bản kỷ q.5, năm Giáp Thân 1284; ep31 `01_research_or_dna.md` F6 |
| "Dã Tượng" nghĩa là voi rừng; có tài thuần voi, chỉ huy tượng binh ở Vạn Kiếp | Thứ cấp, **không nguồn** | Wikipedia "Dã Tượng" (bài sơ khai, chỉ dẫn *Toàn thư* q.5) — không dùng trong lời đọc |

- **G1 kiểm thêm:** bản dịch in (NXB KHXH 1985/1993) của hai đoạn trên để lời đọc theo câu chữ đã xuất bản; cách đọc tên 國顙 (Tảng hay Sảng); Hưng Vũ Vương có phải con trưởng không; "quyền quân quốc trong tay" ứng với lúc nào (quanh 1284–1285?); chữ "cướp ngôi" và "xui làm" có đúng ý nguyên văn không; Đồ Dương Thuyết là ai (người bán thịt dê nước Sở giúp vua mà không nhận chức), có nên đưa vào lời đọc; đọc lời thật của ít nhất 3 video đối thủ, nhất là video 87.237 lượt và video 61 lượt (`rules.md` mục 7.1).

Đường dẫn: https://zh.wikisource.org/wiki/大越史記全書/本紀卷之六 · https://zh.wikisource.org/wiki/大越史記全書/本紀卷之五 · https://vi.wikipedia.org/wiki/Dã_Tượng · https://www.youtube.com/watch?v=PPYxy6x8zoY · https://www.youtube.com/watch?v=cigD32I1QIM · https://www.youtube.com/watch?v=S2DkqwIAwqI · https://www.youtube.com/watch?v=5jvdNKXb6NE · https://www.youtube.com/watch?v=b2PQ-gUGBQM

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất, chốt ở G5, theo `rules.md` mục 7.5): "Trần Hưng Đạo hỏi hai người hầu thật lòng, hay đang thử lòng họ như đã thử con trai? 👇"
- **Video liên quan:** ep31 Yết Kiêu (cùng khuôn mặt Yết Kiêu), ep34 Nguyễn Địa Lô, ep28 Phạm Ngũ Lão.

## 8. Câu hỏi mở

- **Tên loạt phim:** vẫn đề xuất gọi là **"Người của Hưng Đạo Vương"**, không dùng chữ "ngũ hổ tướng" (ep34 G1, F17: danh sách năm người không có nguồn).
- **Chuyện Bãi Tân:** không đưa vào lời đọc vì ep31 đã kể. Đưa vào mô tả: "Dã Tượng còn một câu nói khác cứu Trần Hưng Đạo ở bến Bãi Tân, xem tập Yết Kiêu".
- **Chuyện Quốc Tảng** chiếm khoảng một phần ba thời lượng. Nếu chủ kênh muốn tập chỉ xoay quanh hai người hầu, bỏ nhịp 5–7, kết bằng câu sử ghi công hai gia nô (đã có ở mục 2); khi đó mất cú lật gương và điều mới đem thử phải đổi.
