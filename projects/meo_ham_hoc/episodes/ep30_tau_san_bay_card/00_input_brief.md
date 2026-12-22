---
ep_id: ep30_tau_san_bay_card
file: 00_input_brief
gate: G0
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-15
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại: \"ok\" (2026-12-15), trả lời câu hỏi duyệt G0 tập tàu sân bay Card: kể kiểu phi vụ, mở bằng 'hết pin', vẽ chibi theo phong cách chung của kênh."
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
topic: "Đêm 1 rạng 2/5/1964, hai chiến sĩ biệt động Sài Gòn chui đường cống vào cảng, đánh chìm tàu sân bay Card của Mỹ; bốn tháng trước họ đã thử một lần với tàu Core nhưng mìn không nổ vì pin yếu; cảnh sát đường sông nghe hứa chia hàng lậu thì đậu lại canh giúp; sáng hôm sau người chỉ huy vẫn vào cảng đi làm thợ điện"
main_keyword: "đánh chìm tàu sân bay Mỹ"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep30_tau_san_bay_card

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep30_tau_san_bay_card G0`.
> Claude viết brief theo lời chủ kênh 2026-12-14: *"làm tập đánh chìm tàu sân bay Card đi"* (ý số 1 trong `research/2026-12-14_10-y-tuong-viet-nam-so-1.md`).

## 0. Cần biết trước khi duyệt

- **Câu mở đổi so với danh sách 10 ý.** Đọc kỹ nguồn mới thấy: lần đầu họ gắn mìn vào tàu Core, và mìn **không nổ vì pin yếu**. Đề xuất mở bằng chi tiết này vì nó trái khoáy hơn và ít người biết. Câu mở cũ ("Tàu sân bay Card của Mỹ chìm ngay giữa cảng Sài Gòn…") giữ làm dự phòng.
- **Card là tàu sân bay thật, nhưng đời cũ:** tàu sân bay hộ tống thời Thế chiến 2, năm 1964 dùng để chở máy bay. Tàu chìm tại bến (chạm đáy, không mất hút dưới nước), hơn hai tuần sau được kéo lên và dùng tiếp tới 1970. Video nói rõ "chở máy bay" và "kéo lên được" để không bị bắt lỗi.
- **Có người chết:** 5 người Mỹ làm việc trên tàu. Đoạn lừa cảnh sát kể hóm hỉnh được, nhưng đoạn nổ **không đùa**, không vẽ người bị nạn; ghi con số này trong mô tả video.
- **Ông Lâm Sơn Náo là người thật** (sinh 1936; chưa xác định hiện còn sống hay không). Vẽ chibi theo khuôn kênh, không dựng giống mặt. Ông điềm tĩnh; tiếng cười rơi vào cục pin và đám cảnh sát.
- **"Giỏi nhất thế giới"** chỉ dùng dạng câu hỏi ở tiêu đề hoặc ảnh bìa, không đọc như kỷ lục.
- **Không hướng dẫn:** không nói loại thuốc nổ, cách ghép, cách hẹn giờ. Chỉ "mìn", "mấy chục ký", "hết pin".

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Hai người thợ làm sao đánh chìm được tàu sân bay Mỹ ngay giữa Sài Gòn?
- **Hình thức kể:** phim "phi vụ" — mỗi bước trong kế hoạch lại hỏng một kiểu, mỗi lần hỏng có một cách gỡ: hết pin → lính gác → cảnh sát đuổi.
- **Khoảnh khắc mạnh nhất:** hai người ngồi nhà chờ ba giờ sáng, mâm cơm trước mặt mà không ai dám ăn, vì lần trước mìn đã không nổ. Lặng. Rồi một tiếng nổ.
- **Điểm neo:** tàu sân bay Mỹ · cảng Sài Gòn · biệt động Sài Gòn.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Quả mìn gắn dưới tàu sân bay Mỹ… không nổ. Vì hết pin."* (13 âm tiết, khoảng 3,4 giây). Chữ lớn trên hình: **"HẾT PIN"**.
- **Câu 2 — sự việc đi tiếp:** *"Anh thợ điện Lâm Sơn Náo phải chui cống quay lại, tự tay gỡ mấy chục ký thuốc nổ mang về."*
- **Câu đáng kể lại:** người đánh chìm tàu sân bay Mỹ, sáng hôm sau vẫn xách đồ nghề vào đúng cái cảng ấy đi làm.
- **Hình khung 0:** vỏ tàu khổng lồ choán gần hết khung; sát mép nước, một quả mìn nhỏ xíu có biểu tượng pin đỏ nhấp nháy; hai cái đầu thò khỏi miệng cống, bịt tai, nhắm tịt mắt chờ nổ. Tắt tiếng vẫn hiểu.
- **Dự phòng câu mở:**
  - *"Tàu sân bay Card của Mỹ chìm ngay giữa cảng Sài Gòn. Người đánh chìm nó chui ra từ ống cống."* Rõ và lớn, nhưng nói luôn kết quả.
  - *"Cảnh sát Sài Gòn canh gác giúp… hai người đi đánh tàu sân bay Mỹ."* Buồn cười, nhưng hơi khó hiểu khi mới nghe.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–4 s) | Mìn dưới tàu sân bay Mỹ không nổ, vì hết pin | Vỏ tàu khổng lồ, quả mìn bé tí, hai cái đầu bịt tai |
| 1 | Chui cống quay lại gỡ mìn. Chạm nhầm là xong đời | Cận bàn tay run bên quả mìn, góc thấp trong cống |
| 2 | Bốn tháng sau, tàu Card chở máy bay vào. Lính gác khắp bến | Toàn cảnh tàu, boong đầy trực thăng, đèn pha quét |
| 3 | Cha chỉ lối không ai gác: đường cống | Mặt cắt 3D: mặt sông, bến cảng, đường cống chạy ngầm tới mạn tàu |
| 4 | Chèo xuồng chở mìn, tàu cảnh sát rọi đèn đuổi tới | Đuổi nhau trên sông đêm |
| **5** | **"Lấy được hàng, chia cho mấy anh" → cảnh sát canh giúp** | Viên cảnh sát gác chân, quay lưng nhìn sang hướng khác |
| 6 | Chui cống, gắn mìn. Lần này, pin mới | Cận cục pin mới, biểu tượng xanh |
| **7** | **Ngồi nhà chờ, không ai dám ăn cơm. Ba giờ sáng. Lặng. Nổ** | Mâm cơm, ngọn đèn dầu, kim đồng hồ; rồi cửa sổ lóe sáng |
| 8 | Tàu từng săn tàu ngầm Đức giờ ngồi bệt dưới đáy sông; Mỹ mất hơn hai tuần mới kéo lên | Bình minh, tàu nghiêng, đuôi chìm, boong vẫn nổi; **cảnh hoành tráng nhất tập** |
| Kết | Mười năm sau đồng đội mới biết. Sáng hôm sau anh vẫn đi làm | Dòng thợ vào cổng cảng, anh xách hộp đồ nghề đi ngang con tàu chìm, mặt tỉnh bơ |

### Bản kể thử (chưa phải kịch bản: 206 âm tiết, ước 62–65 giây kể cả khoảng lặng)

> Quả mìn gắn dưới tàu sân bay Mỹ… không nổ. Vì hết pin.
>
> Anh thợ điện Lâm Sơn Náo phải chui cống quay lại, tự tay gỡ mấy chục ký thuốc nổ mang về. Chạm nhầm một cái là xong đời.
>
> Bốn tháng sau, tới lượt tàu Card chở máy bay vào cảng Sài Gòn. Lính gác khắp bến. Nhưng cha anh, thợ hồ trong cảng, từng chỉ cho anh một lối không ai gác: đường cống.
>
> Đêm ấy, anh với anh Hùng chèo xuồng chở mìn qua sông. Được nửa đường, tàu cảnh sát rọi đèn, đuổi tới.
>
> Anh Náo tỉnh bơ: "Tụi tôi đi mua đài lậu. Lấy được hàng, chia cho mấy anh."
>
> Cảnh sát nghe xong… đậu luôn giữa sông, canh giúp.
>
> Hai người chui cống, lội ra sát thân tàu, gắn mìn. Lần này, pin mới.
>
> Về tới nhà, họ ngồi chờ, không ai dám ăn cơm. Ba giờ sáng… *(lặng)*
>
> Ầm!
>
> Con tàu từng săn tàu ngầm Đức, giờ ngồi bệt dưới đáy sông Sài Gòn. Mỹ mất hơn hai tuần mới kéo lên được.
>
> Ai làm? Mười năm sau, đồng đội mới biết. Vì sáng hôm sau, anh Náo vẫn xách đồ nghề, vào đúng cái cảng ấy… đi làm.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi; thêm người lớn thích chuyện biệt động Sài Gòn.
- **Đã biết:** biệt động Sài Gòn, tàu sân bay Mỹ. **Chưa biết:** từng có một tàu sân bay Mỹ bị đánh chìm ngay tại cảng Sài Gòn; lần đầu hỏng vì hết pin; cảnh sát vô tình canh giúp.
- **Sau khi xem, họ sẽ:** kể lại được chuyện "hết pin" và "sáng hôm sau vẫn đi làm".

## 4. Thông điệp cốt lõi (1 câu)

> Hai người thợ, một đường cống và sự bình tĩnh đã đánh chìm được con tàu Mỹ lớn nhất cảng Sài Gòn lúc ấy.

## 5. Phong cách

- **Giọng điệu:** tỉnh và hóm như phim phi vụ; nín thở khi chờ nổ; câu cuối nói nhẹ như không.
- **Hình:** phong cách chung của kênh, chibi 2D trong cảnh 3D, cảnh đêm trên sông nhiều ánh đèn. Con tàu luôn **rất lớn**, người rất nhỏ. Cảnh nổ và cảnh tàu chìm lúc bình minh làm hoành tráng.
- **Sơ đồ:** một cảnh mặt cắt đường cống (theo tinh thần `rules.md` mục 2), ghi "Sơ đồ minh họa, không theo tỉ lệ".
- **Âm thanh:** nước nhỏ giọt trong cống, mái chèo, máy tàu tuần tra; lặng hẳn trước tiếng nổ.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 70%. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-14, 5 từ khóa): cùng vụ này có video 1,14 triệu, 219 nghìn, 217 nghìn lượt (đều dài từ 10 phút); một video tiếng Bồ Đào Nha 180 nghìn.
- **Khoảng trống:** chưa thấy Short nào về vụ này nhiều lượt xem, và chưa thấy tiêu đề nào dùng chi tiết "hết pin". Công cụ tra không liệt kê hết Shorts.
- **Điểm yếu:** nhiều video dài đăng gần đây về vụ này chỉ có vài nghìn lượt, nên bản thân đề tài không tự kéo người xem. Cách mở bằng "hết pin" phải gánh phần đó.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Nguồn |
|---|---|
| 29/12/1963 gắn mìn vào tàu Core, không nổ vì pin yếu; ông Náo quay lại gỡ 84 kg thuốc nổ mang về | VietNamNet 2015 (lời ông Náo); Wikipedia dẫn sách của Hồ Sĩ Thành 2007 |
| Ông là thợ điện trong cảng; cha là thợ xây (thợ hồ) trong cảng, người gợi ý đi đường cống | Kinh tế & Đô thị 2019; VietNamNet 2015; VietTimes |
| Tàu Card tới Sài Gòn 1/5/1964, chở trực thăng và hàng | *Mud, Muscle, and Miracles* (lịch sử trục vớt của Hải quân Mỹ), tr. 247 |
| Tàu cảnh sát đuổi; nói đi mua radio lậu, hứa chia; cảnh sát rọi đèn cho qua và đậu giữa sông | VietTimes; VietNamNet (*"they had unwittingly guarded the area for us"*) |
| Nổ lúc 3 giờ sáng 2/5/1964; nghe nổ xong mới dám ăn cơm | Kinh tế & Đô thị 2019 (lời ông Náo) |
| Lỗ thủng dài 12 feet, cao 3 feet (khoảng 3,7 × 0,9 m) bên mạn phải | *Mud, Muscle, and Miracles*, tr. 248 |
| Chìm ở chỗ nước sâu khoảng 15 m; 5 người Mỹ chết; nổi lại sau 17 ngày | Wikipedia; 19FortyFive 2026 |
| Thời Thế chiến 2, nhóm tàu Card diệt 11 tàu ngầm Đức | Wikipedia (USS Card) |
| Sáng hôm sau vẫn đi làm như không có gì | VietNamNet 2015 (lời ông Náo) |
| Năm 1974 đồng đội mới biết ai đánh tàu Card | Kinh tế & Đô thị 2019 |

- **Chỗ các nguồn lệch nhau:**
  - **Lúc nổ họ ở đâu:** ông Náo kể đã về tới nhà; sách mà Wikipedia dẫn kể còn trên sông, gặp lại tàu cảnh sát. Theo lời ông Náo.
  - **Thiệt hại:** phía ta ghi 120 người chết và bị thương, 23–24 máy bay; phía Mỹ ghi 5 người chết, hàng đã dỡ xong trước đó. Lời đọc không nêu con số nào.
  - **Tiền đưa cảnh sát:** 500, 1.000 hoặc gần 2.000 đồng. Không nêu số.
  - **Lỗ thủng:** báo Việt Nam ghi 24 m, sách Hải quân Mỹ ghi 3,7 m. Không nêu số.
  - **Mỹ nói gì:** Lầu Năm Góc khi đó chỉ nhận tàu "bị hư hỏng". Không nói trong lời đọc.
- **G1 kiểm thêm:** câu hết pin ở nguồn tiếng Việt; ông Náo hiện nay ra sao; có thật "lớn nhất cảng lúc ấy"; lần đầu ông gỡ mìn một mình hay cùng ông Cậy.
- **Không dùng:** "tàu sân bay Mỹ cuối cùng bị đánh chìm" (báo có viết, chưa thấy nguồn gốc chắc).

Đường dẫn: https://vietnamnet.vn/en/commando-recalls-sinking-of-us-aircraft-carrier-E128755.html · https://kinhtedothi.vn/ong-ba-nao-voi-hoi-uc-danh-chim-tau-san-bay-my.html · https://viettimes.vn/biet-dong-sai-gon-xuat-quy-nhap-than-danh-chim-tau-san-bay-my-79902.html · https://en.wikipedia.org/wiki/Attack_on_USNS_Card · https://en.wikipedia.org/wiki/USS_Card · https://www.history.navy.mil/content/dam/nhhc/research/publications/Publication-PDF/Mud%20Muscle%20Miracles_NEW_Web%20Version.pdf · https://www.19fortyfive.com/2026/04/swam-through-the-sewer-with-tnt-how-vietcong-commandos-sank-an-aircraft-carrier/

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Sáng hôm sau mà gặp sếp ở cảng, anh Náo sẽ nói gì? 👇"
- **Video liên quan:** ep27 Địa đạo Củ Chi

## 8. Câu hỏi mở

- **Lúc đăng:** theo `rules.md` mục 6.2, khi kênh đã nguội và sau ep28. Không gắn ngày lễ nào.
- **ep29 Sơn Đoòng:** giữ nguyên, G0 vẫn chờ duyệt.
