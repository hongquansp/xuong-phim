---
ep_id: ep28_pham_ngu_lao
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-14
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại: \"duyệt G0, vẽ 3 ảnh mẫu đi\" (2026-12-14) — theo mục 0 của brief, gồm 4 điểm lệch luật kênh cho riêng tập này (bỏ chibi, không bản đồ trận đánh, kể theo mạch cây tre, vẽ trước 3 ảnh mẫu trước G3)."
created: 2026-12-14
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B — không remodel video nào
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn câu mở nghịch lý và cú lật; thứ tự kể riêng (mục 0)
char_ref: null              # tập này không dùng nhân vật chibi của kênh (mục 0) — bảng vai riêng làm ở bước storyboard
topic: "Phạm Ngũ Lão: Quan Vũ và Triệu Vân đều từng thua trận, còn ông thì chính sử chép 'mỗi trận đánh đều thắng'; chàng trai vót tre đan sọt bị giáo đâm vào đùi không nhúc nhích, sau thành tướng phá vây cứu một vị vương (1294), tương truyền tay không vớ tre đánh voi trận"
main_keyword: "Phạm Ngũ Lão"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD — xem mục 8
---

# Brief đầu vào — ep28_pham_ngu_lao

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep28_pham_ngu_lao G0`.
> Claude viết brief theo lời chủ kênh 2026-12-14: *"Tôi đang muốn làm 1 tập về Phạm Ngũ Lão. Giật tít kiểu mạnh hơn Quan Vũ/Triệu Vân.... Tập này cần làm video với hình ảnh phải thật đẹp, oai phong chứ không làm kiểu hoạt hình chibi người que nữa."*

## 0. Cần biết trước khi duyệt

### Tít "mạnh hơn Quan Vũ, Triệu Vân" có đứng vững không?

Có, nếu so bằng **chuyện thắng thua đã chép trong sử**, không so ai khỏe hơn. Ba người sống cách nhau khoảng 1.000 năm nên không ai chứng minh được ai đánh thắng ai.

| | Chính sử chép | Nguồn (đã mở nguyên văn 2026-12-14) |
|---|---|---|
| Quan Vũ | Thua quân Tôn Quyền, bị chém ở Lâm Thư | *Tam quốc chí*, quyển 36 |
| Triệu Vân | Thua ở Cơ Cốc năm 228, bị giáng chức | *Tam quốc chí*, quyển 36 |
| **Phạm Ngũ Lão** | **"Mỗi trận đánh đều thắng"** (每戰必勝) | *Đại Việt sử ký toàn thư*, Bản kỷ quyển 6, năm 1320 |

Sử gia Ngô Sĩ Liên còn viết về các danh tướng nhà Trần như Hưng Đạo Vương và Phạm Ngũ Lão: dùng binh tinh, đánh là thắng, **"người xưa không ai hơn được"** (古人無出其右, cùng quyển). Đây là câu kết của video.

Hai điều phải giữ để không thành tít sai sự thật:

- Trong video phải có câu "**sử chép**: ông đánh trận nào, thắng trận đó", để người xem biết căn cứ của câu mở. Đây là lời khen của sử nước mình, không phải bảng thống kê từng trận.
- G1 phải tìm cả **bằng chứng ngược**: có sách nào (kể cả sử nhà Nguyên) chép ông thua trận nào không, nhất là đầu năm 1285 khi quân Trần phải lui. Tìm thấy thì đổi câu mở và báo chủ kênh.

### Chuyện nào là sử, chuyện nào là truyền thuyết

| Chi tiết | Loại | Cách nói trong lời đọc |
|---|---|---|
| Phá vây cứu Trung Thành vương, đánh Ai Lao, năm 1294 | Chính sử | Kể thẳng |
| Vua ban năm tấm binh phù: vàng (1294), mây (1297), rùa (1301), hổ (1302), phi ngư, tức cá bay (1318) | Chính sử | Hiện bằng hình |
| Ngồi đan sọt, bị giáo đâm vào đùi không nhúc nhích | Truyện trong *Nam Hải dị nhân* (Phan Kế Bính), có trong sách tiểu học | "Chuyện kể rằng" |
| Tay không vớ tre đánh voi, "hơn một vạn voi" | Truyện trong *Nam Hải dị nhân* | "Tương truyền" |
| Thơ "thẹn" khi nghe chuyện Vũ Hầu (Gia Cát Lượng) | Thơ của ông, chép trong *Toàn thư*; bài *Tỏ lòng* ở sách Ngữ văn | Kể thẳng |

### Bốn điểm lệch luật kênh: duyệt G0 là chấp nhận (chỉ cho tập này)

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 1: nhân vật chibi 2D trong cảnh 3D, có má hồng | **Bỏ chibi.** Tranh sử thi chi tiết, người đúng tỉ lệ, oai phong (mục 5) |
| `rules.md` mục 2: tập kể trận đánh phải có bản đồ tiến quân | **Không có bản đồ.** Tập này kể về một con người, và nguồn không ghi đường tiến quân để vẽ cho đúng |
| `rules.md` mục 5: khung kể 5 đoạn | Giữ câu mở nghịch lý và cú lật, còn lại theo mạch **cây tre** (mục 2) |
| Vẽ ảnh chỉ sau khi duyệt G3 (`STUDIO_RULES.md` mục 4) | **Vẽ trước 3 ảnh mẫu** ngay sau G0 để chủ kênh chốt phong cách, vì hình đẹp là yêu cầu chính. Toàn bộ ảnh còn lại vẫn chờ G3 |

Những điều **không** đổi: giọng Tony Hoang, lời đọc ngôi thứ ba, dài 63–65 giây, phụ đề từng cụm, mọi chốt duyệt, mọi dữ kiện có nguồn, không máu, không lời kêu gọi trong lời đọc.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Quan Vũ, Triệu Vân ai cũng biết. Vì sao một chàng trai đan sọt người Việt lại có thành tích mà cả hai không có?
- **Góc riêng:**
  - **Mạch cây tre.** Đầu video ông ngồi vót tre đan sọt; đến cao trào, ông vớ tre đánh voi. Cùng một thứ tre. Chưa thấy video nào trong các kết quả tìm kiếm đặt tên theo góc này.
  - **Mở bằng Tam Quốc, kết bằng Tam Quốc.** Mở: Quan Vũ, Triệu Vân từng thua. Kết: chính ông lại thấy thẹn trước Gia Cát Lượng, còn sử gia thì viết người xưa không ai hơn.
- **Khoảnh khắc mạnh nhất:** bầy voi trận lao tới, ông **tay không chạy thẳng vào**, vớ lấy đoạn tre. Đoạn này dài nhất, hình đẹp nhất, có một nhịp lặng ngay trước khi ông lao lên.
- **Câu mở (đề xuất):** *"Quan Vũ từng thua. Triệu Vân từng thua. Phạm Ngũ Lão… thì chưa."*
  - 13 âm tiết, khoảng 3,4 giây. Điều gây tò mò nghe được từ 2 chữ đầu; G2 cân nhắc rút gọn thành *"Quan Vũ từng thua. Phạm Ngũ Lão thì chưa."* (9 âm tiết, khoảng 2,4 giây).
  - **Điểm neo:** Quan Vũ, Triệu Vân quen từ phim và game; Phạm Ngũ Lão quen từ truyện tiểu học và bài *Tỏ lòng*.
  - **Hình khung 0:** Quan Vũ râu dài, áo xanh, đại đao cắm xuống đất, khuỵu gối giữa khói. Cắt sang Triệu Vân trên ngựa trắng lui quân. Cắt sang Phạm Ngũ Lão bước qua khói, ngẩng mặt. Tắt tiếng vẫn hiểu: hai người lùi, một người tiến.
- **Vì sao người xem sẽ gửi đi và bình luận:** so danh tướng Việt với Tam Quốc là chuyện dễ cãi nhau, và cái kết có câu nói thật của sử gia để "chốt".

| Nhịp | Lời | Hình |
|---|---|---|
| Mở (0–3 s) | Quan Vũ, Triệu Vân từng thua, ông thì chưa | Ba danh tướng, ba cú cắt |
| 1 | Chàng trai ngồi vệ đường vót tre đan sọt | Ven đường làng sáng sớm, nắng xiên, đôi tay vót tre |
| 2 | Giáo đâm vào đùi, không nhúc nhích | Ngọn giáo lao tới, cắt sang gương mặt điềm tĩnh. Không thấy vết thương |
| 3 | Hưng Đạo Vương đưa về kinh | Bóng vị vương trên ngựa; chàng trai đứng dậy, nắng sau lưng |
| 4 | 1294: phá vây cứu một vị vương | Kỵ binh Trần tràn xuống sườn núi trong sương |
| **5** | **Voi trận lao lên; ông tay không lao vào, vớ tre** | **Góc máy sát đất: bầy voi khổng lồ trong bụi đỏ, một người chạy ngược về phía chúng** |
| 6 | Voi quay đầu. Vẫn là tre, thứ tre ông từng vót | Bàn tay tướng nắm đoạn tre ↔ bàn tay chàng trai vót tre |
| 7 | Đánh trận nào, thắng trận đó | Năm tấm binh phù lần lượt đặt xuống: 1294 · 1297 · 1301 · 1302 · 1318 |
| Kết | Ông còn thẹn trước Gia Cát Lượng; sử gia viết: người xưa không ai hơn | Ông đứng trên đỉnh núi, giáo cắm cạnh người, ba quân phía dưới |

### Bản kể thử (chưa phải kịch bản: 212 âm tiết, ước khoảng 63 giây kể cả nghỉ)

> Quan Vũ từng thua. Triệu Vân từng thua. Phạm Ngũ Lão… thì chưa.
>
> Chuyện kể rằng, ông vốn là chàng trai làng Phù Ủng, ngồi vệ đường, vót tre đan sọt.
>
> Quân Trần Hưng Đạo kéo qua, quát tránh đường. Ông không nghe. Một ngọn giáo đâm vào đùi. Ông vẫn ngồi yên, không nhúc nhích.
>
> Hỏi ra mới biết: ông đang mải nghĩ, nên không hay.
>
> Hưng Đạo Vương đưa ông về kinh. Chàng đan sọt thành tướng nhà Trần.
>
> Năm 1294, một vị vương bị quân Ai Lao vây chặt. Quân Phạm Ngũ Lão ập tới, phá tan vòng vây.
>
> Rồi đến voi trận. Tương truyền, hơn một vạn con, rầm rập lao lên.
>
> Ông sai chặt tre, chất sẵn ven đường. Rồi tay không… ông lao thẳng vào bầy voi. Vớ lấy đoạn tre, đập vào chân voi.
>
> Voi đau, gầm rống, quay đầu, giẫm ngược vào đội quân phía sau.
>
> Vẫn là tre. Thứ tre ông từng ngồi vót.
>
> Sử chép: ông đánh trận nào, thắng trận đó.
>
> Vậy mà ông làm thơ, nói mình còn thẹn khi nghe chuyện Gia Cát Lượng.
>
> Còn sử gia Ngô Sĩ Liên viết về ông và Trần Hưng Đạo: người xưa… không ai hơn nổi.

### Tiêu đề (đề xuất, chốt ở G5)

1. *Phạm Ngũ Lão mạnh hơn Quan Vũ? Sử chép: trận nào cũng thắng* (59 ký tự)
2. *Quan Vũ, Triệu Vân từng thua. Phạm Ngũ Lão thì chưa!* (52 ký tự)

Chữ ảnh bìa: "CHƯA TỪNG THUA".

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi theo hồ sơ kênh, thêm người mê Tam Quốc qua phim và game.
- **Đã biết:** Quan Vũ, Triệu Vân; truyện đan sọt; hai câu thơ *Tỏ lòng*. **Chưa biết:** chính sử ghi ông đánh đâu thắng đó, chuyện tay không đánh voi, năm tấm binh phù.
- **Sau khi xem, họ sẽ:** thấy tướng Việt không kém nhân vật Tam Quốc nào, và vào bình luận cãi nhau.

## 4. Thông điệp cốt lõi (1 câu)

> Quan Vũ, Triệu Vân đều từng thua; còn chàng trai đan sọt Phạm Ngũ Lão, sử chép đánh trận nào thắng trận đó.

## 5. Phong cách

- **Hình: tranh sử thi vẽ số** (giống tranh quảng bá phim cổ trang lớn). Lấy độ chi tiết của bộ A và ánh sáng vàng của bộ B trong khảo sát `research/2026-12-09_phong-cach-so-sanh-luc-luong/` (tướng nhà Trần áo giáp đỏ ở hai bộ đó là mốc tham khảo).
  - Người đúng tỉ lệ, gương mặt cương nghị, giáp và vải có chất liệu thật. Góc máy thấp, ngược sáng, khói bụi, tàn lửa.
  - Màu: quân Trần đỏ sẫm và vàng đồng; quân Ai Lao xanh chàm và xám; nền xanh lạnh để chủ thể nổi.
  - `style_anchor`: `epic historical digital painting, painterly realism, heroic proportions, dramatic low angle, golden rim light, volumetric haze, floating embers and dust, crimson and bronze accents against deep teal shadows, 13th-century Dai Viet, vertical 9:16, no text`
- **Chuyển động:** mỗi ảnh tách người và nền thành nhiều lớp, máy lia và đẩy có chiều sâu; thêm khói, bụi, tàn lửa, cờ và áo choàng lay, rung máy khi voi chạy. Không để ảnh đứng yên.
- **Quan Vũ, Triệu Vân:** vẽ theo mô tả trong sách cổ (râu dài, đại đao; ngựa trắng, giáo), không theo tạo hình của phim hay game nào. Cho họ thua trong tư thế đẹp, không chế giễu.
- **Quân Ai Lao:** vẽ đàng hoàng, không làm xấu, không gọi tên nước ngày nay.
- **Âm thanh:** trống trận, tiếng voi gầm, vó ngựa. Trước lúc ông lao vào bầy voi thì lặng hẳn một nhịp. Nhạc nền hùng tráng tự tạo.
- **Giọng đọc:** Tony Hoang, trầm và chắc, câu kết chậm lại.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Đây là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, xem 2026-12-14):

| Video | Dài | Lượt xem |
|---|---|---|
| Phim hoạt hình Phạm Ngũ Lão, "võ tướng bách chiến bách thắng" | 10 phút | 600 nghìn |
| *Quan Vũ Có Tuổi Gì So Với Trần Hưng Đạo?* (kênh Dòng Máu Việt) | 3 phút 37 | **287 nghìn** |
| Cuộc đời Phạm Ngũ Lão (SAY SỬ) | 31 phút | 125 nghìn |
| Phạm Ngũ Lão và Triệu Vân, ai bất bại (Ngẫm Lại Sử) | 60 phút | 24 nghìn |
| Các video dưới 4 phút về Phạm Ngũ Lão tìm thấy | | cao nhất 30 nghìn |

  - Tít so với Tam Quốc kéo được người xem, và video ngắn về Phạm Ngũ Lão theo hướng này gần như còn trống.
  - Điểm yếu: cũng kiểu tít đó, một video khác của Dòng Máu Việt chỉ được 9.600 lượt. Tít không tự đủ, 3 giây đầu và hình phải giữ được người.
- **G1 phải kiểm:**
  1. Bằng chứng ngược về trận thua (mục 0).
  2. Vai trò của ông trong hai lần đánh quân Nguyên. *Toàn thư* phần 1285–1288 hầu như không nhắc tên ông, nhiều trang mạng thì kể chi tiết. Chưa rõ nguồn nên bản kể thử **chưa đưa vào**; người xem sẽ chờ chi tiết này, có nguồn chắc thì thêm một câu.
  3. Trang phục, giáp trụ, binh phù thời Trần để vẽ cho đúng; chỗ nào sử không rõ thì ghi là phỏng đoán.
  4. Nghĩa chính xác của từng loại binh phù.
- **Giáo đâm vào đùi:** không máu, không cận vết thương.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Phạm Ngũ Lão hay Triệu Vân? Bạn chọn ai? 👇"
- **Video liên quan:** ep02 (Cọc Bạch Đằng)

## 8. Câu hỏi mở

- **Có làm vài đoạn video AI thật không?** Đề xuất: chưa. Cảnh voi và kỵ binh sẽ sống động hơn nếu có 3–5 clip AI ngắn, nhưng xưởng đang không dùng Gemini/Veo theo lời chủ kênh 11/12. Làm bản ảnh tách lớp trước; xem bản nháp thấy chưa đủ "động" thì chủ kênh quyết có tạo clip hay không.
- **Ngày đăng:** chưa đặt. Tuần 22–26/12 đã kín (ep20, ep24, ep25). Đề xuất sau 26/12.
- **Nếu tập này tốt:** làm thành loạt "Danh tướng Việt và Tam Quốc" với cùng phong cách hình, khi đó mới đề xuất sửa luật kênh.
