---
ep_id: ep27_dia_dao_cu_chi
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-12
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại: \"ok\" (2026-12-12), trả lời yêu cầu duyệt G0 — theo mục 0 của brief, duyệt G0 là chấp nhận 2 điểm lệch rules.md (thứ tự kể theo các bước một ca đào; mặt cắt lòng đất quay lại nhiều lần) cho riêng tập này."
created: 2026-12-12
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B — video của kênh kia chỉ để đối chiếu, không remodel (mục 0)
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # khung 5 đoạn, áp theo thứ tự một ca đào (mục 0)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Quân dân Củ Chi đào địa đạo thế nào: một tổ năm người đào hai giếng, rồi hai người đào ngang về phía nhau trong bóng tối, nghe tiếng nhau mà gặp; lấp giếng, giấu đất (rải phủ lá, đổ hố bom B-52); mùa khô mỗi ngày chừng 6 mét mà đến 1968 đã khoảng 250 km"
main_keyword: "địa đạo Củ Chi"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD — xem mục 8
---

# Brief đầu vào — ep27_dia_dao_cu_chi

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep27_dia_dao_cu_chi G0`.
> Claude viết brief theo lời chủ kênh 2026-12-12: *"Làm 1 video cách quân ta tạo ra địa đạo củ chi, yêu cầu phải hay hơn, dễ viral hơn video của kênh kia"*.
> Kênh kia: **Em Yêu Lịch Sử**, Short *"Vì sao lính Mỹ bó tay trước địa đạo Củ Chi?"* (74 giây, 6,9 triệu lượt xem). Khảo sát dạng kể của kênh đó: `research/2026-12-12_dang-ban-tu-xay.md`.

## 0. Cần biết trước khi duyệt

### Rủi ro bị xem là làm lại, và cách tránh

Khảo sát hôm nay (mục 4) khuyên **chưa làm Củ Chi**, vì kênh kia vừa làm, mình làm theo đúng kiểu đó sẽ bị xem là chép. Chủ kênh đã yêu cầu làm, nên tập này **khác video kia ở cả câu hỏi, cách kể và dữ kiện**:

| | Video của kênh kia | Tập này |
|---|---|---|
| Câu hỏi | Vì sao lính Mỹ **không phá được** địa đạo? | Địa đạo **được đào thế nào**? |
| Cách kể | Gọi người xem là "bạn". Lặp 9 lần chuỗi "Nhưng địch làm X → Thế là bạn làm Y" | Ngôi thứ ba như mọi tập của kênh. Đi theo **một tổ đào năm người**, từ lúc đào giếng đến lúc hai đầu hầm gặp nhau |
| Khoảnh khắc chính | Không có, các mẹo dàn đều nhau | **Hai người đào về phía nhau trong bóng tối, chỉ nghe tiếng nhau**. Lặng một nhịp, rồi thông. Đây là đoạn dài nhất |
| Dữ kiện | Xà phòng của địch, bếp Hoàng Cầm, ống thông hơi trong ụ mối, hầm nước chặn khói độc, hầm hẹp lính Mỹ kẹt, gánh đất đổ sông | Cách đào hai giếng, tổ năm người, nghe tiếng nhau mà gặp, lấp giếng và vun đất lún, giấu đất trong hố bom B-52, mùa khô mỗi ngày chừng 6 mét, khoảng 250 km đến năm 1968 |
| Câu kết | "Chúc mừng, bạn vừa xây xong…", "thả tim nhé" | Lùi máy thấy cả mạng hầm, không lời kêu gọi |

- **Không dùng lại** mẹo nào ở cột trái, kể cả xà phòng, bếp Hoàng Cầm, ống thông hơi, hầm nước, lính Mỹ kẹt. Câu kết và câu cửa miệng của kênh kia cũng không dùng.
- **Lời không trùng:** lời của video kia đã chép vào `raw_ref/` (không commit). Bản kể thử ở mục 2 **không trùng chuỗi nào từ 5 âm tiết trở lên** (luật lõi cấm từ 8). Kịch bản ở G2 sẽ kiểm lại.

### Hai điểm lệch luật riêng: duyệt G0 là chấp nhận (chỉ cho tập này)

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 5: khung kể 5 đoạn, trong đó đoạn (2) là "sự coi thường" của phe địch | Giữ câu mở và cú lật, nhưng **thứ tự đi theo các bước của một ca đào**. Bỏ đoạn "coi thường" nếu G1 không tìm được câu nói có nguồn (giống ep22 đã được duyệt thứ tự kể riêng) |
| `rules.md` mục 1: mỗi cảnh một góc máy, không dùng một nền suốt nhiều cảnh | **Hình mặt cắt lòng đất** (hai giếng và đường hầm) quay lại nhiều lần để giải thích bằng hình. Máy vẫn đẩy và lia, xen cảnh cận: miệng giếng, đèn dầu, vách đất, hố bom |

Những điều **không** đổi: lời đọc ngôi thứ ba, giọng Tony Hoang, dài 63–65 giây, chốt duyệt, mọi dữ kiện phải có nguồn, không lời kêu gọi trong lời đọc.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Video của kênh kia chỉ dùng để đối chiếu cho khỏi trùng, không học lại cấu trúc.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Chỉ có cuốc và rổ tre, quân dân Củ Chi đào hầm dưới lòng đất thế nào để hai đầu gặp nhau, và giấu hàng đống đất đỏ ở đâu?
- **Khoảnh khắc mạnh nhất:** hai người ở đáy hai giếng đào ngang về phía nhau.
  - Họ không nhìn thấy nhau, vừa đào vừa lắng nghe tiếng người bên kia.
  - Tiếng đào gần dần. Nhạc tắt, chỉ còn tiếng gõ hai phía. Vách đất nứt, ánh đèn dầu bên kia lọt sang: **thông**.
  - Dành nhiều thời gian, âm thanh và khoảng lặng nhất cho đoạn này (`rules.md` mục 0).
- **Câu mở (đề xuất):** *"Địa đạo Củ Chi được đào từ… hai cái giếng."*
  - Dài 10 âm tiết, khoảng 2,6 giây; chữ "giếng" gây tò mò, nghe trọn trong 3 giây.
  - **Điểm neo:** địa đạo Củ Chi có trong sách giáo khoa, nhiều người đã chui thử khi đi tham quan. Ai cũng biết nó là đường hầm, ít ai biết nó bắt đầu bằng giếng.
  - **Hình khung 0:** mặt cắt lòng đất đỏ, hai giếng đứng song song, dưới đáy mỗi giếng một người cầm cuốc. Tắt tiếng vẫn thấy chuyện lạ: đào hầm mà lại đào hai cái giếng.
  - **Dự phòng:**
    - *"Hai người đào hầm về phía nhau, trong bóng tối, chỉ nghe tiếng nhau."* Mở bằng khoảnh khắc chính, nhưng câu đầu thiếu chữ Củ Chi.
    - *"Hai trăm năm mươi cây số địa đạo Củ Chi, đào bằng cuốc và rổ tre."* Có con số, nhưng nhiều người đã nghe.
- **Cú lật thứ hai:** đất đào lên được đổ xuống **chính những hố bom B-52**. Bom địch đào hố, quân ta lấy hố đó giấu đất.
- **Vì sao người xem sẽ gửi đi:**
  - Củ Chi là niềm tự hào, nhiều người từng đến.
  - Cảnh hai người đào gặp nhau trong bóng tối dễ nhớ, dễ kể lại.
  - Phép tính cuối khiến người ta muốn khoe: mỗi tổ một ngày chừng 6 mét, mà đã thành 250 km.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Địa đạo Củ Chi được đào từ hai cái giếng | Mặt cắt, hai giếng, hai người cầm cuốc |
| 1 | Tổ năm người. Giếng rộng chưa tới 1 m, sâu 3–4 m, cách nhau 6–15 m | Mặt cắt, thước đo do máy dựng |
| 2 | Giếng chỉ lọt một người. Người đào, người xúc, người kéo rổ, người mang đất đi | Cận miệng giếng, rổ tre lên xuống |
| 3 | Từ đáy hai giếng, đào ngang về phía nhau | Mặt cắt, hai nhánh hầm dài dần vào giữa |
| **4** | **Không thấy nhau, nghe tiếng nhau, gần dần, lặng, thông** | **Cận hai bên vách đất mỏng, đèn dầu; vách nứt, ánh sáng lọt qua** |
| 5 | Lấp giếng thứ nhất, chỗ lún thì vun thêm đất | Mặt cắt và mặt đất |
| 6 | "Quan trọng nhất là giấu đất": rải mỏng phủ lá, đổ xuống hố bom B-52 | Mặt đất lúc rạng sáng, hố bom tròn được lấp dần |
| 7 | Mùa khô đất cứng, cả tổ một ngày chừng 6 mét | Thước đo 6 m trên mặt cắt |
| Kết | Đến 1968 khoảng 250 km, vì cả vùng cùng đào, ngay dưới chân địch | Lùi máy: mạng hầm chằng chịt dưới ruộng, lính địch đi trên mặt đất (dáng chung, không phù hiệu) |

### Bản kể thử (chưa phải kịch bản: 212 âm tiết, ước 58 giây kể cả khoảng lặng; G2 thêm dữ kiện G1 cho đủ 63–65 giây, không độn câu)

> Địa đạo Củ Chi được đào từ… hai cái giếng.
>
> Một tổ năm người đào hai giếng khô. Mỗi giếng rộng chưa tới một mét, sâu ba bốn mét, cách nhau sáu đến mười lăm mét.
>
> Giếng hẹp, mỗi lần chỉ một người xuống đào. Một người xúc đất. Trên miệng giếng, người kéo rổ lên, người mang đất đi.
>
> Rồi từ đáy hai giếng, hai người bắt đầu đào ngang… về phía nhau.
>
> Trong lòng đất tối om, họ không nhìn thấy nhau. Chỉ vừa đào, vừa lắng nghe tiếng của người bên kia.
>
> Tiếng đào mỗi lúc một gần… gần hơn nữa… *(lặng)* …và thông.
>
> Giếng thứ nhất được lấp lại. Chỗ lấp lún xuống thì vun thêm đất cho bằng.
>
> Một cựu binh kể: việc quan trọng nhất không phải là đào, mà là giấu đất. Đất rải mỏng trên mặt đất rồi phủ lá. Hoặc đổ xuống chính những hố bom B-52.
>
> Mùa khô đất cứng, cả tổ đào một ngày chỉ được chừng sáu mét.
>
> Vậy mà đến năm 1968, địa đạo Củ Chi đã dài khoảng 250 cây số.
>
> Vì không phải một tổ. Trai gái, già trẻ, cả vùng cùng đào, ngay dưới chân địch.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi lướt Shorts, theo hồ sơ kênh. Thêm những ai đã xem video của kênh kia: họ đã biết các mẹo phòng thủ, nên tập này phải cho họ điều **chưa biết**.
- **Đã biết:** Củ Chi có đường hầm dài, hẹp, nhiều tầng, chống được Mỹ. **Chưa biết:** người ta bắt đầu đào từ đâu, làm sao hai đầu hầm gặp nhau trong bóng tối, đất đi đâu, một ngày đào được bao nhiêu.
- **Sau khi xem, họ sẽ:** kể lại được cách đào hai giếng và cảnh nghe tiếng nhau mà gặp; thấy rõ 250 km là công của cả vùng; gửi cho bạn từng đi Củ Chi.

## 4. Thông điệp cốt lõi (1 câu)

> 250 km địa đạo Củ Chi được đào từng đoạn: hai cái giếng, hai người đào về phía nhau trong bóng tối, nghe tiếng nhau mà gặp, và cả vùng cùng đào.

## 5. Phong cách

- **Giọng điệu:**
  - nhịp đầu nhanh, rõ như kể một cách làm;
  - đến đoạn đào trong bóng tối thì chậm và nhỏ lại, lặng hẳn trước chữ "thông";
  - câu cuối nói chắc, tự hào nhưng không hô khẩu hiệu.
- **Hình:** phong cách chung của kênh, chibi 2D đặt trong cảnh 3D cách điệu.
  - **Mặt cắt lòng đất đỏ** kiểu sa bàn 3D: lớp đất đỏ, rễ cây, ruộng và bụi tre trên mặt. Đây là hình giải thích chính.
  - **Tổ đào:** dân quân du kích Nam Bộ đầu thập niên 1960, áo bà ba đen, khăn rằn, có cả nữ, có người lớn tuổi, theo khuôn của ep22. Luôn điềm tĩnh, không làm trò cười.
  - **Đạo cụ:** cuốc, ki xúc đất bằng tre, rổ tre có dây kéo, đèn dầu.
  - **Phe địch:** chỉ là dáng lính và xe trên mặt đất, phục trang xám thép, không cờ, không phù hiệu. **B-52:** chỉ là bóng máy bay rất xa và các hố bom tròn. Không cảnh người chết hay bị thương.
- **Chữ:** thước đo, số mét, năm 1968, "250 km" do máy dựng. AI không vẽ chữ.
- **Âm thanh:**
  - tiếng cuốc vào đất, tiếng rổ đất kéo lên;
  - đoạn chính: hai phía gõ đất, xa rồi gần, nhạc tắt hẳn, vỡ vách rồi thở ra;
  - nhạc nền trầm, ấm, kiểu dân gian Nam Bộ nhẹ (tự tạo, không lấy nhạc của ai).
- **Giọng đọc:** một người kể, Tony Hoang (giọng của kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Đây là mục tiêu để làm, **không hứa** vượt 6,9 triệu của video kia. Video đó là trường hợp hiếm, cao hơn hẳn các video khác của chính kênh đó.
- **Bằng chứng có người xem:**
  - chủ đề Củ Chi kéo được 6,9 triệu lượt trên một kênh 7.460 người đăng ký;
  - các video cùng dạng của kênh đó về đề tài khác thấp hơn nhiều (Ngô Quyền 478 nghìn, Thành nhà Hồ 8.900).
  Sức hút nằm ở chính đề tài Củ Chi, nên một góc mới về cùng đề tài có cơ hội.
- **Dữ kiện G1 phải kiểm** (nguồn đã thấy khi viết brief: Báo Pháp Luật 27/12/2018 thuật lời cựu binh, VnExpress 30/4/2010, Nhân Dân 11/4/2025):
  1. **Cách đào hai giếng và nghe tiếng nhau mà gặp:** hiện mới thấy ở một bài thuật lời cựu binh. G1 phải tìm **ít nhất một nguồn độc lập nữa**, ví dụ Khu di tích địa đạo Củ Chi, sách về địa đạo, hoặc cuốn *The Tunnels of Cu Chi* của Mangold và Penycate.
     - Không xác nhận được thì báo chủ kênh trước khi viết kịch bản. Khoảnh khắc chính khi đó chuyển sang cảnh giấu đất trong hố bom B-52.
  2. Tổ năm người và việc của từng người; mỗi lần chỉ một người xuống giếng.
  3. Lấp giếng thứ nhất; mặt đất lún thì vun thêm.
  4. Cách giấu đất: rải phủ lá, lấp hố bom B-52, đắp ụ mối giả.
  5. Mùa khô một ngày đào xong một giếng hoặc chừng 6 m hầm; mùa mưa nhanh hơn.
  6. Tổng chiều dài và mốc năm. Các nguồn lệch nhau: "khoảng 250 km đến 1968" (VnExpress) và "hơn 250 km, tháng 1/1967" (Nhân Dân). Độ sâu các tầng cũng lệch: tầng cuối 8–10 m hay 12 m.
     - Lời đọc chỉ dùng con số G1 chốt; chỗ lệch thì nói tròn ("khoảng").
- **Không gán lời cho người thật:** câu "việc quan trọng nhất là giấu đất" chỉ nói "một cựu binh kể", không nêu tên, không vẽ giống ai.
- **Không có thẻ "nhớ nhanh":** đợt thử 3 tập đã đủ, đang chờ số liệu.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Bạn từng chui địa đạo Củ Chi chưa? Chật cỡ nào? 👇"
- **Video liên quan:** —

## 8. Câu hỏi mở

- **Ngày đăng:**
  - lịch đang có: ep18 (15/12, video dài), ep19, ep20, ep22, ep24 (24/12), ep25 (26/12), ep26 (chủ kênh đang đăng);
  - đề xuất: tránh đăng sát ep26 để hai tập không tranh khán giả của nhau; chủ kênh quyết.
- **Có dùng lời gọi "bạn" như video kia không?** Đề xuất: không. Gọi "bạn" cùng đề tài cùng mặt cắt là dễ bị xem là chép nhất. Ngôi thứ ba kể một tổ đào có thật thì mới, và hợp luật kênh.
- **Nếu tập này tốt:** làm tiếp loạt "Quân ta làm ra… thế nào", ví dụ cầu ngầm Trường Sơn, hầm Vịnh Mốc, hào Điện Biên. Quyết sau khi có số liệu 48 giờ.
