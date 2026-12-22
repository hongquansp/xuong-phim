---
ep_id: ep29_son_doong
file: 00_input_brief
gate: G0
gate_status: review          # draft | review | approved | changes_requested
approved_by: null           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: null
gate_notes: ""
created: 2026-12-14
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Hang Sơn Đoòng, hang lớn nhất thế giới: ông Hồ Khanh trú mưa ngay cửa hang cuối năm 1990 mà sợ không dám vào, rồi quên đường; đoàn thám hiểm Anh tìm bao năm không ra; 2008 ông một mình tìm lại được, và giờ đưa khách vào chính cái hang ấy"
main_keyword: "hang Sơn Đoòng"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep29_son_doong

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep29_son_doong G0`.
> Claude viết brief theo lời chủ kênh 2026-12-14: *"Làm tập mới đi. Tìm 1 chủ đề nào đó kiểu ... của Việt Nam là số 1 Thế Giới hoặc giỏi nhất thế giới"*.

## 0. Cần biết trước khi duyệt

- **"Số 1 thế giới" có thật không?** Có. Guinness ghi Sơn Đoòng là **lối hang đơn lớn nhất thế giới** tính theo kích thước. Không phải hang **dài** nhất (kỷ lục đó của hang Mammoth ở Mỹ). Lời đọc và tiêu đề chỉ nói "lớn nhất", không nói "dài nhất".
- **Ông Hồ Khanh là người thật, đang sống.** Chỉ kể điều ông và trưởng đoàn Howard Limbert đã nói trên báo. Vẽ theo khuôn chibi của kênh, không dựng giống mặt. Giọng kể tôn trọng: ông sợ là chuyện thường tình, không đem ra chế giễu.
- **Hai điểm lệch luật riêng, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 5: khung 5 đoạn có đoạn "sự coi thường" của phe địch | Không có phe địch. Thay bằng **sự tình cờ bỏ lỡ**: đứng ngay cửa mà không biết |
| `rules.md` mục 5: con số cụ thể ngay câu đầu | Con số (2008, bốn mươi tầng) đến sau; câu đầu dành cho tên hang và chuyện trái khoáy theo mục 6.4 |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Hang lớn nhất thế giới nằm ở Việt Nam. Vì sao người tìm ra nó lại để lạc mất gần hai mươi năm?
- **Khoảnh khắc mạnh nhất:** lần đầu đặt chân vào trong. Đèn rọi lên không thấy trần, tối và lặng. Rồi ánh sáng từ lỗ thủng trên trần đổ xuống, và giữa lòng hang là **một khu rừng thật, có cả mây**. Máy lùi ra liên tục, người nhỏ dần thành một chấm. Dành nhiều thời gian, khoảng lặng và hình đẹp nhất cho đoạn này.
- **Điểm neo:** hang Sơn Đoòng (gần như ai cũng từng nghe tên).
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Người tìm ra hang Sơn Đoòng… quên mất đường vào."* (10 âm tiết, khoảng 2,6 giây). Chữ lớn trên hình: **"LỚN NHẤT THẾ GIỚI"**.
- **Câu 2 — sự việc đi tiếp:** *"Lần đầu, ông Hồ Khanh chỉ định trú mưa."*
- **Câu đáng kể lại:** ông từng trú mưa ngay cửa hang lớn nhất thế giới mà sợ, không dám vào. Giờ ông đưa khách vào chính cái hang đó.
- **Hình khung 0:** một người đi rừng bé xíu, áo mưa, đứng trước miệng hang đen khổng lồ; gió thổi lá bay ngược ra ngoài. Tắt tiếng vẫn hiểu: có gì đó rất lớn trong kia.
- **Dự phòng câu mở:**
  - *"Hang lớn nhất thế giới. Có người đứng ngay cửa… mà không dám vào."* Mạnh về cảm xúc, nhưng thiếu tên Sơn Đoòng.
  - *"Hang Sơn Đoòng suýt không ai biết, vì một người quên đường."* Rõ, nhưng dài hơn và kém bất ngờ.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Người tìm ra Sơn Đoòng quên mất đường vào | Người bé xíu trước miệng hang đen |
| 1 | Trú mưa, gió rít ra lạnh buốt, sợ, tạnh mưa thì đi | Góc thấp trong cơn mưa rừng; lá bị thổi ngược ra |
| 2 | Không biết mình vừa đứng trước hang lớn nhất thế giới | Mặt cắt quả núi: người nhỏ như kiến, khoảng rỗng khổng lồ bên trong |
| 3 | Đoàn Anh tìm bao năm: hai con sông biến mất dưới đống đá | Sa bàn 3D, hai dòng sông chập làm một rồi mất hút |
| 4 | Nghe kể về luồng gió. "Đường vào ở đâu?" "Quên rồi." | Bên bếp lửa, nhịp hài nhẹ |
| 5 | 2008 vào rừng một mình. Ngày đầu lạc, ngày hai thấy | Bóng lưng trong rừng sương, rồi miệng hang năm xưa |
| **6** | **Thả dây, đèn không tới trần, lặng, ánh sáng, rừng trong hang, mây** | **Máy lùi mãi không hết hang** |
| 7 | Xếp vừa cả dãy nhà bốn mươi tầng | Dãy nhà mờ hiện ra trong lòng hang, vẫn còn thừa chỗ |
| Kết | Giờ ông đưa khách vào đúng cái hang ngày xưa ông sợ | Cùng miệng hang ở khung 0, lần này ông bước vào, đoàn khách theo sau |

### Bản kể thử (chưa phải kịch bản: khoảng 214 âm tiết, ước 63 giây kể cả khoảng lặng)

> Người tìm ra hang Sơn Đoòng… quên mất đường vào.
>
> Lần đầu, ông Hồ Khanh chỉ định trú mưa. Dưới vách đá có một cửa hang. Gió từ trong rít ra, lạnh buốt. Ông sợ, không dám vào. Tạnh mưa thì đi.
>
> Ông đâu biết, mình vừa đứng trước hang động lớn nhất thế giới.
>
> Mấy năm sau, một đoàn thám hiểm Anh đi tìm đúng nó. Họ thấy hai con sông nhập làm một, rồi biến mất dưới đống đá. Dưới đó phải có một cái hang khổng lồ. Mà tìm bao năm không ra.
>
> Rồi họ nghe ông Khanh kể về luồng gió. Đường vào ở đâu? Ông… quên mất rồi. Đi tìm mấy chuyến, vẫn trắng tay.
>
> Năm 2008, ông vào rừng một mình. Ngày đầu, lạc. Ngày thứ hai, ông gặp lại cửa hang năm xưa.
>
> Năm sau, cả đoàn thả dây xuống. Đèn rọi lên, không thấy trần. Đi mãi… *(lặng)* …thì thấy ánh sáng. Và một khu rừng. Rừng thật, mọc giữa lòng hang. Có cả mây.
>
> Trong ấy xếp vừa cả một dãy nhà bốn mươi tầng.
>
> Còn ông Khanh, giờ ông dẫn đội khuân đồ, đưa khách vào đúng cái hang… ngày xưa ông sợ, không dám bước vào.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi; thêm người Việt thích chuyện tự hào và thiên nhiên.
- **Đã biết:** Sơn Đoòng là hang lớn nhất thế giới. **Chưa biết:** người đầu tiên thấy nó đã bỏ đi vì sợ, rồi quên đường; trong hang có rừng và mây.
- **Sau khi xem, họ sẽ:** kể lại được chuyện trú mưa, và gửi cho bạn bè vì tự hào.

## 4. Thông điệp cốt lõi (1 câu)

> Hang lớn nhất thế giới ở Việt Nam được tìm ra nhờ một cơn mưa, bị lạc gần hai mươi năm, và tìm lại nhờ chính người từng không dám bước vào.

## 5. Phong cách

- **Giọng điệu:** tò mò, hóm nhẹ ở đoạn "quên mất rồi"; chậm và nhỏ lại khi vào hang; câu cuối ấm.
- **Hình:** phong cách chung của kênh, chibi 2D trong cảnh 3D. Riêng cảnh trong hang làm **hoành tráng nhất có thể**: người rất nhỏ, hang rất lớn, cột nắng, sương.
- **Chữ:** số và tên do máy dựng; AI không vẽ chữ.
- **Âm thanh:** mưa rừng, gió rít từ hang; lặng hẳn trước lúc thấy ánh sáng; nhạc mở rộng khi hiện khu rừng.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 70%. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-14):
  - Ruhi Cenet, *Hang Động Lớn Nhất Thế Giới* (bản tiếng Việt): khoảng 85 triệu lượt;
  - *Local Farmer Wanders Through Jungle and Discovers The World's Largest Cave*: khoảng 1,04 triệu, cùng góc "người dân tình cờ tìm ra";
  - VTV24, *Phát hiện hang ngầm bí ẩn tại hang Sơn Đoòng* (110 giây): khoảng 511 nghìn.
- **Khoảng trống:** các tìm kiếm hôm nay chưa thấy Short tiếng Việt nào kể góc "quên đường". Công cụ tra không liệt kê hết Shorts, nên chưa chắc là chưa ai làm.
- **Điểm yếu:** không có địch, không có mất mát như các tập mạnh nhất của kênh, nên sức hút phải đến từ chuyện trái khoáy và hình ảnh. Cảnh trong hang không đẹp thì tập này yếu hẳn.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Nguồn |
|---|---|
| Lối hang đơn lớn nhất thế giới: cao khoảng 200 m, rộng 150 m, dài ít nhất 6,5 km | Guinness World Records |
| Cuối 1990 đi rừng, gặp mưa lớn, tới vòm đá; gió mạnh thổi ra khiến ông sợ, không vào | Dân trí 2023 (lời ông Khanh); Limbert 2016 |
| Hai sông từ hang Én và Khe Ry nhập lại rồi chui xuống đống đá; đoàn Anh tìm hơn 6 năm | Limbert 2016 (*Boletín Geológico y Minero*) |
| Nghe kể về gió, Limbert biết ngay là hang mình tìm | VnExpress 2015 |
| Không nhớ vị trí; đi tìm vài lần không ra | Dân trí 2023; VietNamNet; Limbert 2016 |
| 2008 đi một mình, ngày đầu lạc, ngày thứ hai thấy | VietNamNet |
| Tháng 4/2009 vào hang; dốc xuống cửa hang khoảng 50 m | Dân trí 2023 |
| Đèn không rọi tới trần; mây; đoạn hang vừa một dãy nhà 40 tầng | National Geographic, 1/2011 |
| Ông Khanh làm đội trưởng đội khuân vác đưa khách vào hang | Dân trí 2023 |

- **Chỗ các nguồn lệch nhau:** năm thấy lần đầu là 1990 (ông Khanh, Limbert) hay 1991 (Guinness); năm đoàn Anh nghe chuyện là 2007, 2008 hay 2009; đi một ngày một đêm hay hai ngày. Lời đọc tránh các mốc này, hoặc G1 chốt theo nguồn gốc.
- **G1 kiểm thêm:** hiện nay ông Khanh còn làm việc đó không; có công bố nào mới hơn về hang lớn hơn Sơn Đoòng không.

Đường dẫn: https://www.guinnessworldrecords.com/world-records/66739-largest-cave · https://dantri.com.vn/thoi-su/nguoi-tho-rung-va-hanh-trinh-ly-ky-tim-ra-hang-dong-lon-nhat-the-gioi-20230713180534562.htm · https://info.igme.es/media/boletin/2016/127_1/BG_127-1_Art-11.pdf · https://vnexpress.net/mat-13-nam-de-tim-ra-hang-son-doong-3218992.html · https://vietnamnet.vn/en/the-journey-to-find-the-worlds-largest-cave-in-vietnam-E130487.html · https://www.nationalgeographic.com/magazine/article/vietnam-cave

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Nếu là bạn, đứng trước cửa hang gió rít như thế, bạn có dám vào không? 👇"
- **Video liên quan:** ep27 Địa đạo Củ Chi

## 8. Câu hỏi mở

- **Lúc đăng:** theo `rules.md` mục 6.2, sau ep28, khi kênh đã nguội. Không gắn ngày lễ nào.
- **Đề tài dự phòng cùng kiểu "số 1 thế giới"** (chưa kiểm kỹ):
  - **Đặng Thái Sơn, quán quân Chopin 1980:** cậu bé học đàn thời sơ tán rồi thắng cuộc thi piano danh giá. Cảm xúc mạnh, nhưng ít người trẻ biết tên.
  - **Đá cầu:** môn chơi giờ ra chơi mà Việt Nam nhất toàn đoàn giải đồng đội thế giới 2025. Gần gũi; hai video ngắn về đá cầu có khoảng 892 nghìn và 376 nghìn lượt. Nhưng chưa thấy một câu chuyện đủ kịch tính.
- **Nếu tập này tốt:** làm tiếp loạt "Việt Nam số 1", quyết sau khi có số liệu.
