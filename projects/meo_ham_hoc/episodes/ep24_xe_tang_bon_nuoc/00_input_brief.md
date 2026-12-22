---
ep_id: ep24_xe_tang_bon_nuoc
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-11
gate_notes: ""
created: 2026-12-11
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Vì sao xe tăng mang tên cái bồn nước: chiếc xe tăng đầu tiên năm 1916 được ngụy trang thành kiện hàng gửi sang Nga"
main_keyword: "xe tăng đầu tiên" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: 2026-12-26    # đề xuất: thứ Bảy (24/12 nếu không làm ep23)
---

# Brief đầu vào — ep24_xe_tang_bon_nuoc

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep24_xe_tang_bon_nuoc G0`.
> Claude viết brief theo lời chủ kênh 2026-12-11: *"Thử làm 1 tập về các vũ khí được phát triển trong các cuộc chiến tranh thế giới. Ví dụ xe tăng"*. Vì sao chọn một vũ khí thay vì liệt kê nhiều thứ, và nguồn: `research/2026-12-11_chu-de-vu-khi-the-chien.md`.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** vì sao cỗ máy chiến tranh này lại mang tên một cái bồn nước?
- **Một đồ vật, một chuyến đi:** chiếc xe tăng đầu tiên, từ xưởng ở Anh tới chiến hào trên đất Pháp, năm 1916.
- **Hình thức kể: theo dõi đơn hàng.** Cả video là hành trình của một kiện hàng ghi nhãn "BỒN NƯỚC". Phía trên màn hình có thanh trạng thái giống lúc chờ hàng mua trên mạng: *đã đóng gói → đang vận chuyển → đang giao → ĐÃ GIAO*. Thanh này chỉ phụ họa; tắt nó đi thì lời kể vẫn hiểu được.
- **Câu mở:** *"Xe tăng. Chữ "tăng" ấy, nghĩa gốc là cái bồn nước."*
  - **Điểm neo:** chữ "xe tăng" ai cũng nói từ nhỏ.
  - **Hình khung 0:** chiếc xe tăng hình thoi cổ chiếm gần hết khung, bị dán một nhãn hàng to tướng ghi "BỒN NƯỚC"; một người lính đứng cạnh gãi đầu.
- **Kết quay vòng:** câu cuối dừng ở *"…thành chữ tăng trong"* rồi nối thẳng vào hai tiếng đầu video *"Xe tăng"*.

| Đoạn | Thanh đơn hàng | Người xem biết thêm điều gì |
|---|---|---|
| Mở | Nhãn: BỒN NƯỚC | Chữ "tăng" nghĩa gốc là bồn nước |
| Vì sao cần | — | Hai bên kẹt trong chiến hào, ai trèo lên là gặp súng máy |
| Giấu kiểu gì | Đã đóng gói | Nói là bồn nước cho nước Nga, sơn cả chữ Nga lên xe |
| Lên đường | Đang vận chuyển | 49 xe thì 17 xe hỏng hoặc sa lầy |
| Trong xe | Đang giao | Tám người, 50 độ, ồn, chậm như đi bộ |
| **Tới nơi** | **ĐÃ GIAO** | **Xe bò ra trước mặt lính Đức. Lặng. Người bắn, người chạy** |
| Kết | — | Tên giả ở lại tới giờ, thành chữ "tăng" |

### Bản kể thử (chưa phải kịch bản, 221 âm tiết, ước khoảng 63 giây kể cả khoảng lặng)

> Xe tăng. Chữ "tăng" ấy, nghĩa gốc là cái bồn nước.
>
> Năm 1916, giữa Thế chiến thứ nhất. Hai bên nấp dưới chiến hào, ai trèo lên là gặp súng máy. Người Anh bèn chế một cỗ máy bọc thép, nặng hai mươi tám tấn, bò được qua cả hào lẫn dây thép gai. Nhưng to thế này thì giấu kiểu gì?
>
> Họ nói với mọi người: đây là bồn chở nước, làm cho nước Nga. Rồi sơn hẳn chữ Nga lên thân xe: "Cẩn thận, gửi đi Petrograd". Còn tên bí mật là *tank*, tức là bồn nước.
>
> Ngày 15 tháng 9, hàng lên đường ra trận. Bốn mươi chín xe, thì mười bảy xe hỏng hoặc sa lầy, chưa tới nổi vạch xuất phát.
>
> Trong xe, tám người lính ngồi sát động cơ. Có lúc nóng tới năm mươi độ. Ồn đến mức phải gõ cờ lê để gọi nhau. Mà chạy hết ga, cũng chỉ ngang người đi bộ nhanh.
>
> Vậy mà sáng hôm đó, lính Đức nhìn thấy một thứ chưa ai từng thấy. *(lặng)* Người thì bắn. Người thì bỏ chạy.
>
> Chiến tranh còn kéo dài hơn hai năm nữa. Còn cái tên giả thì ở lại, từ tiếng Anh, sang tiếng Pháp, rồi sang tiếng Việt, thành chữ "tăng" trong… *(quay lại đầu video)*

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi lướt Shorts, kể cả người không mê sử.
- **Đã biết:** xe tăng trông thế nào, có hai cuộc Thế chiến. **Chưa biết:** tên gọi là một cú đánh lừa.
- **Sau khi xem, họ sẽ:** khoe với bạn rằng "xe tăng" nghĩa gốc là cái bồn nước.

## 4. Thông điệp cốt lõi (1 câu)

> Chữ "tăng" ta nói hằng ngày là dấu vết còn lại của một lời nói dối thời chiến.

## 5. Phong cách

- **Giọng điệu:** tưng tửng, tỉnh bơ như nhân viên giao hàng; lặng hẳn lúc xe bò ra trước chiến hào.
- **Hình:** phong cách chung của kênh (chibi 2D trong cảnh 3D). Dùng lại xe tăng, chiến hào và màu quân phục của ep18 cho liền mạch.
- **Hình giải thích chính:** mặt cắt bên trong xe, thấy tám người ngồi quanh động cơ.
- **Nhịp:** mỗi cảnh 3–5 giây khi có điều cần hiểu; cảnh xe hiện ra là cảnh dài nhất.
- **Âm thanh:** tiếng "ting" báo đơn hàng, tiếng xích nghiến lớn dần, rồi tắt hẳn ở khoảng lặng.
- **Giọng đọc:** một người kể, Tony Hoang (giọng của kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Không phải sử Việt Nam**, nhưng câu mở và câu kết neo vào chữ tiếng Việt.
- **Không phải tập kể trận đánh** nên không có bản đồ tiến quân; có thể có một bản đồ nhỏ đường đi của "đơn hàng" nếu G1 xác nhận được lộ trình.
- **Không có thẻ "nhớ nhanh"**: đợt thử 3 tập đã đủ, chờ số liệu.
- **Chiến tranh:** không máu, không xác, không cảnh bắn trúng người. Không quốc kỳ, không phù hiệu.
- **Không quảng cáo:** thanh đơn hàng tự thiết kế, không giống giao diện hay logo của sàn bán hàng nào.
- **Không nói quá:** không nói xe tăng làm thay đổi cục diện trận đánh; không dùng số xe "vào trận" vì các nguồn lệch nhau; không dùng câu "quỷ đến" vì chưa có nguồn.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Tập sau muốn xem vũ khí nào: bom buộc vào dơi, hay chim bồ câu lái bom?"
- **Video liên quan:** gắn sang ep18 (Thế chiến 1).

## 8. Câu hỏi mở

- **Ngày đăng:** đề xuất thứ Bảy 26/12/2026 nếu vẫn làm ep23 cho đêm Noel; không làm ep23 thì tập này đăng 24/12.
- **Phải kiểm ở G1:** dòng chữ Nga, câu chuyện "bồn nước cho nước Nga", thời tiết sáng 15/9, con số 50 độ thuộc đời xe nào.
- **Làm thành loạt?** Tùy số liệu tập này, xem danh sách ở file nghiên cứu.
