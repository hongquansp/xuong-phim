---
ep_id: ep32_giai_rubik_3x3
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-15
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 15/12/2026, nguyên văn: \"duyệt G0, nghiên cứu đi\". Duyệt kèm: Điều mới đem thử (khối của bạn giống hệt khối trên màn hình — chuỗi xáo cố định ~20 nước, cùng giải, hình kiểm tra cuối mỗi bước); hai ngoại lệ riêng của tập: lời đọc gọi người xem là \"bạn\", và câu kêu gọi cuối mô tả đổi cho hợp tập (câu cụ thể chốt ở G5)."
created: 2026-12-15
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: video_dai        # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 900    # 15 phút: ký hiệu + 7 bước, nhịp chậm để làm theo kịp; các video cùng đề tài nhiều lượt xem dài 10–25 phút
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null               # DNA mặc định của kênh là nhịp kể Short lịch sử, không hợp video hướng dẫn — không mượn
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md # chỉ dùng nếu có nhân vật dẫn ở mở đầu/kết (mục 5)
topic: "Hướng dẫn giải khối Rubik 3x3 cho người mới: phương pháp 7 bước giải từng tầng từ dưới lên, chỉ nhớ 6 công thức ngắn"
main_keyword: "cách giải rubik 3x3"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep32_giai_rubik_3x3

> Claude soạn từ yêu cầu của chủ kênh ngày 15/12/2026: *"Đây là file hướng dẫn xoay rubik 3x3. Tôi muốn làm 1 video hướng dẫn xoay rubik này. Hướng dẫn phải dễ hiểu để ai xem cũng có thể làm theo được"*, cùng hai lựa chọn chủ kênh trả lời: đăng trên **Mèo Ham Học**, làm **video dài có chương**.
> Duyệt: `/approve ep32_giai_rubik_3x3 G0` (hoặc trả lời bằng lời). Các bước sau không chạy khi G0 chưa duyệt.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nội dung lấy từ file hướng dẫn chủ kênh gửi → kịch bản mới.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Người chưa từng giải được một mặt Rubik, xem hết video và **làm theo từng nước**, sẽ tự giải xong khối Rubik 3x3 lần đầu tiên. Chỉ cần nhớ 6 công thức ngắn.
- **Góc tiếp cận riêng — `Điều mới đem thử`:** **Khối của bạn giống hệt khối trên màn hình.**
  - Mở đầu video đọc một chuỗi xáo cố định, chừng 20 nước. Người xem xáo khối của mình theo, nên khối trong tay họ giống hệt khối trong video.
  - Sau đó cả hai cùng giải, nước nào cũng có mũi tên và chữ công thức sáng lên đúng lúc giọng đọc. Cuối mỗi bước có **hình kiểm tra**: *"khối của bạn phải trông thế này"*.
  - Các trường hợp khác (khối xáo kiểu khác) vẫn dạy đủ, theo bảng trường hợp của file hướng dẫn. Xem xong, người ta giải được mọi khối, không chỉ khối trong video.
  - *Vì sao khác:* các video nhiều lượt xem đều dạy theo trường hợp. Người xem phải tự nhận ra khối mình đang ở trường hợp nào, và đó là chỗ người mới hay bỏ cuộc. Đã có video dùng mô phỏng 3D có mũi tên (animvn, Mind Factory), nên riêng mô phỏng 3D **không** còn là điểm khác.
  - Chuỗi xáo được Claude chọn và giải thử bằng chính bộ mô phỏng của file hướng dẫn, sao cho trên đường giải gặp đủ các trường hợp hay gặp nhất của 7 bước.
- **Hình:** khối Rubik dựng **bằng mã** trong Remotion, lấy từ bộ mô phỏng của file hướng dẫn: đúng màu, đúng vị trí, đúng từng nước. **Không vẽ khối Rubik bằng AI**, vì AI vẽ khối Rubik gần như luôn sai màu, sai vị trí.
- **Tài liệu sẵn có:** file `Huong-dan-giai-Rubik-3x3.html` chủ kênh gửi, lưu ở `assets/_nguon/huong_dan_rubik_3x3.html`.
  - Claude đã chạy chính bộ mô phỏng trong file để kiểm 24 điểm: 6 công thức, từng trường hợp của 7 bước, và câu "(R U R' U') × 6 trở về như cũ". **Đạt cả 24.**
  - Đã kiểm thêm chiều xoay của bộ mô phỏng: R đưa cột phải lên, U đưa hàng trên sang trái, F xoay theo chiều kim đồng hồ.
  - Công cụ kiểm: `assets/_cong_cu/kiem_rubik.js`.
- **Bằng chứng có người xem** (tìm "cách giải rubik 3x3 cho người mới bắt đầu" trên YouTube ngày 15/12/2026):

  | Kênh | Lượt xem | Dài | Ghi chú |
  |---|---|---|---|
  | Soi Sáng | 24,3 triệu | 11:47 | |
  | Rubik Cube | 18,4 triệu | 18:08 | |
  | MangoVid | 3,2 triệu | 11:46 | |
  | H2 Rubik Shop | 1,6 triệu | 24:41 | |
  | animvn | 1,6 triệu | 9:36 | "15 tình huống, 5 công thức, có mũi tên từng bước" |
  | Mind Factory | 0,77 triệu | 7:53 | "7 bước với mô phỏng 3D" |

  → Đề tài tìm kiếm quanh năm, nhu cầu lớn nhưng **rất đông**: các video đứng đầu đã có hàng chục triệu lượt xem và đăng từ nhiều năm trước.

## 3. Khán giả của tập này

- **Ai xem:** người mới hoàn toàn, chủ yếu học sinh 10–18 tuổi vừa có khối Rubik, và phụ huynh tìm để dạy con. Rộng hơn khán giả lịch sử của kênh.
- **Họ đã biết gì / chưa biết gì:** biết xoay khối, có thể đã ghép được một mặt. Chưa biết ký hiệu R, U, F…, chưa biết khái niệm "viên tâm, viên cạnh, viên góc".
- **Sau khi xem, họ sẽ:** tự giải xong khối lần đầu, rồi giải lại được khi khối xáo kiểu khác. Muốn lưu video để mở lại khi quên công thức.

## 4. Thông điệp cốt lõi (1 câu)

> Giải Rubik không cần thiên tài: giải từng tầng từ dưới lên, nhớ 6 công thức ngắn là ai cũng làm được.

## 5. Phong cách

- **Giọng điệu tập này:** thầy dạy kiên nhẫn, chậm và rõ, mỗi nước đọc to tên nước xoay. Khen ở mốc xong mỗi tầng, không đùa lan man.
- **Xưng hô — ngoại lệ riêng của tập, cần chủ kênh duyệt ở G0:** lời đọc gọi người xem là **"bạn"** ("bạn xoay mặt phải lên"). Hồ sơ kênh quy định lời đọc ngôi thứ ba, không gọi người xem, nhưng không thể hướng dẫn làm theo mà không gọi người làm. Luật kênh giữ nguyên cho các tập khác.
- **Phong cách hình:** chủ thể là khối Rubik 3D dựng bằng mã, theo màu của file hướng dẫn: vàng trên, trắng dưới, đỏ trước, xanh lá phải.
  - Nền sạch, một màu dịu; khối to, chiếm khoảng 60% khung.
  - Góc trên bên phải có dải chữ công thức, chữ đang làm sáng vàng.
  - Hình phụ: sơ đồ mặt trên 2D giống file hướng dẫn, chỉ dùng ở bước 4–6.
  - Nhân vật chibi của kênh chỉ dùng (nếu có) ở mở đầu và cảnh kết, ví dụ một bạn học sinh giơ khối đã giải xong. Khối Rubik trong tay nhân vật cũng dựng bằng mã, không vẽ AI.
- **Theme dựng:** theme của kênh, chữ Việt rõ, cỡ to để đọc được trên điện thoại.

## 6. Yêu cầu riêng & ràng buộc

- **Đúng tuyệt đối:** mọi công thức, mọi trạng thái khối trên hình đều sinh ra từ bộ mô phỏng và được kiểm bằng máy trước khi dựng. Không vẽ tay, không ước lượng.
- **Cách cầm khối nhắc nhiều lần:** vàng trên, trắng dưới, không lật ngược khối. Bước 7 nhắc rõ: chỉ xoay mặt U giữa các góc, không xoay cả khối.
- **Màu khối khác:** nói rõ khối của người xem có thể xếp màu hơi khác hình, và luôn lấy màu viên tâm làm chuẩn.
- **Không nhắc tên, không dùng hình hay lời** của các video, kênh khác.
- **Mỗi bước một chương** trong mô tả. Mốc lấy từ `studio.mjs chapters`.
- **Không áp cho tập này:**
  - Luật Short ở `rules.md` mục 3, 5, 6.2, 6.4, 6.5, vì đây là video dài.
  - Luật bản đồ trận đánh ở mục 2.
- **Vẫn áp:**
  - Mục 0: mục tiêu ≥ 5.000 lượt xem cho video dài.
  - Mục 6.6: ảnh bìa video dài.
  - Mục 7: đọc đối thủ ở G1, ba dòng ở G2, ba câu phản biện, bình luận ghim ở G5.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không kêu gọi đăng ký. Chỉ nhắc *"lưu video lại để mở đúng bước khi quên công thức"* đúng một lần, sau khi xong tầng 1. Lời nhắc này có ích thật cho người học, không phải xin chia sẻ.
- **Cuối video:** bảng tóm tắt 6 công thức để chụp màn hình. Cuối mô tả đổi câu kêu gọi của kênh cho hợp tập này. Câu đề xuất: *"Đăng ký kênh Mèo Ham Học để xem thêm những điều thú vị!"* (chủ kênh duyệt ở G5).

## 8. Câu hỏi mở / điều đang phân vân

- **Lệch chủ đề kênh:** chủ kênh đã chọn đăng trên Mèo Ham Học. Rủi ro đã nói: video lệch hẳn chủ đề lịch sử có thể khiến YouTube đẩy video này tới khán giả lịch sử (họ ít bấm), và ngược lại. Theo dõi sau khi đăng.
- **Thời lượng 15 phút** là ước lượng. Chốt thật ở G2 khi kịch bản xong.
- **Khai báo "Dành cho trẻ em": KHÔNG.** Lý do: video dạy kỹ năng cho mọi lứa tuổi, không phải nội dung làm riêng cho trẻ em. Chủ kênh xác nhận lại ở G5.
- **Giọng AI:** dùng giọng của kênh (Tony Hoang). Khi đăng, bật khai báo nội dung tổng hợp.
