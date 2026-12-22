---
ep_id: ep34_nguyen_dia_lo
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"duyệt G0, nghiên cứu đi\" — trả lời câu hỏi \"Anh/chị có duyệt G0 brief tập Nguyễn Địa Lô để tôi bắt đầu nghiên cứu không?\"; gồm 2 điểm lệch luật kênh cho riêng tập này (tranh sử thi thay chibi, kể theo nhịp rượt đuổi thay khung 5 đoạn) và chưa dùng chữ \"ngũ hổ tướng\" khi G1 chưa kiểm."
created: 2026-12-16
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn câu mở nghịch lý; thứ tự kể theo nhịp rượt đuổi (mục 0)
char_ref: null              # tranh sử thi như ep28, ep31, không chibi (mục 0) — bảng vai riêng làm ở bước storyboard
topic: "Nguyễn Địa Lô, gia nô của Trần Hưng Đạo, chặn kẻ phản quốc ở ải Chi Lăng năm 1285: Trần Kiện, cháu nội vua Trần, đầu hàng quân Nguyên cùng vài vạn người và đang được giặc đưa về kinh đô nhà Nguyên; tới ải Chi Lăng, dân binh Lạng Giang tập kích, Nguyễn Địa Lô bắn chết Kiện. Sử chép về ông đúng một dòng"
main_keyword: "Nguyễn Địa Lô"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO); phụ: Trần Kiện, ải Chi Lăng, tướng của Trần Hưng Đạo
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep34_nguyen_dia_lo

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep34_nguyen_dia_lo G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-16: *"Tôi có ý tưởng phát triển tiếp các short về ngũ hổ tưởng của Trần Hưng Đạo. Chúng ta đã có Phạm Ngũ Lão và Yết Kiêu rồi. Giờ hãy làm tiếp video về Nguyễn Địa Lô đi"*. Chủ kênh chọn (2026-12-16): cách kể **"Cuộc giải người"** và hình **tranh sử thi**.

## 0. Cần biết trước khi duyệt

- **Chữ "ngũ hổ tướng".** Theo Wikipedia tiếng Việt, năm thuộc hạ tài giỏi và trung thành của Trần Hưng Đạo là **Yết Kiêu, Dã Tượng, Cao Mang, Đại Hành, Nguyễn Địa Lô**, không có Phạm Ngũ Lão (ông là môn khách, sau thành con rể Hưng Đạo Vương). G1 kiểm danh sách này từ nguồn tốt hơn. Trong lúc chờ, tập này **không dùng chữ "ngũ hổ tướng"** trong lời đọc, tiêu đề, ảnh bìa, để không bị bắt lỗi; chỉ nói "gia nô của Hưng Đạo Vương", "tướng dưới trướng Trần Hưng Đạo".
- **Sử chép về ông rất ít.** *Đại Việt sử ký toàn thư* (bản dịch 1985, trích lại trên Wikipedia) có một câu: *"Gia nô của Trần Hưng Đạo là Nguyễn Địa Lô bắn chết Kiện."* Chưa rõ ông quê ở đâu, mất năm nào. Danh xưng "thần tiễn", "bách phát bách trúng" là của sách đời sau (Nguyễn Khắc Thuần, *Danh tướng Việt Nam*, 2007), nên lời đọc nói rõ là "sách sau này gọi ông…". G1 phải tìm xem *Toàn thư* và *An Nam chí lược* còn câu nào khác nhắc tên ông không; câu kết "sử chép đúng một dòng" chỉ giữ khi G1 xác nhận.
- **"Một phát tên" có thể là nói quá.** Sử chép "bắn chết", không nói mấy mũi. Nếu G1 không thấy nguồn nói một mũi, lời đọc dùng "giương cung bắn chết Kiện", tiêu đề bỏ chữ "một phát"; hình vẫn vẽ một mũi tên vì là tranh minh họa.
- **Không hư cấu nhân vật có thật.** Không đặt lời thoại cho Nguyễn Địa Lô hay Trần Kiện. Chi tiết nào trong bản kể thử mà G1 không đỡ được (Kiện quất ngựa chạy, quân ta phục sẵn, "sắp ra khỏi nước") thì bỏ.
- **Cái chết kể bằng hình biểu tượng** (luật kênh mục 1): mũi tên bay, con ngựa chạy tiếp với yên trống. Không máu, không cảnh trúng tên.

**Hai điểm lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 1: chibi 2D trong cảnh 3D | **Tranh sử thi chi tiết như ep28, ep31**: ải núi, đoàn kỵ binh, ánh chiều. Chủ kênh đã chọn 2026-12-16 |
| `rules.md` mục 5: khung kể 5 đoạn (việc vô lý → coi thường → cách chuẩn → khó khăn → cú lật) | Kể theo **nhịp rượt đuổi**: kẻ phản quốc đi dần lên biên giới → ải Chi Lăng → phát tên → một dòng sử. Giữ câu mở nghịch lý của DNA |

Bản đồ (`rules.md` mục 2) **vẫn giữ**: đường đoàn hộ tống đi lên phía bắc là xương sống của cách kể này.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Một ông hoàng nhà Trần theo giặc, đang được đưa sang nộp vua Nguyên. Ai chặn được hắn trước khi ra khỏi nước?
- **Góc tiếp cận riêng:** các video khác kể Nguyễn Địa Lô như một mục tiểu sử ("thần tiễn", "một trong năm tướng tài"). Tập này kể **một chuyến đi có đích đến**: người xem nhìn chấm xanh của đoàn hộ tống bò dần lên biên giới, và biết chỉ còn một cái ải.
- **Khoảnh khắc mạnh nhất:** ải Chi Lăng hẹp giữa hai vách đá, dân binh ập ra, đoàn giặc rối loạn. Lặng hẳn. Trên vách, một người giương cung. *Phựt.* Con ngựa của ông hoàng phi tiếp ra khỏi khung, trên yên không còn ai.
- **Điểm neo:** Trần Hưng Đạo, giặc Nguyên, ải Chi Lăng (người học sinh nào cũng biết ải này qua trận Chi Lăng – Xương Giang), Hốt Tất Liệt.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Cháu vua Trần theo giặc Nguyên, đang được đưa sang nộp Hốt Tất Liệt."* (14 âm tiết, khoảng 3,6 giây; G2 rút gọn thêm). Chữ lớn trên hình: **"CHÁU VUA THEO GIẶC"**.
- **Câu 2 — sự việc đi tiếp:** *"Qua ải Chi Lăng là sắp ra khỏi nước. Nhưng ở ải ấy, quân ta đã phục sẵn."* (G1 kiểm khoảng cách Chi Lăng – biên giới và việc "phục sẵn").
- **Câu đáng kể lại:** *"Sử chép về Nguyễn Địa Lô đúng một dòng: gia nô của Hưng Đạo Vương bắn chết kẻ phản quốc."* (giữ khi G1 xác nhận "một dòng").
- **Hình khung 0:** đoàn kỵ binh Nguyên áo giáp xám thép đi vào hẻm núi, giữa đoàn là một ông hoàng áo gấm nhà Trần cưỡi ngựa trắng, cúi mặt. Trên vách đá phía trước, ngược nắng chiều, bóng một người cầm cung. Tắt tiếng vẫn hiểu: có kẻ đang bị chờ.
- **Điều mới đem thử** (`rules.md` mục 7.4): **bản đồ làm đồng hồ đếm ngược** — bản đồ hiện lại 3 lần, mỗi lần chấm xanh của đoàn hộ tống gần biên giới hơn, vạch biên giới đỏ nháy dần. Để sau này biết kiểu "theo dõi một chuyến đi" có giữ người xem ở giây 3–20 không.
- **Dự phòng câu mở:**
  - *"Một gia nô bắn chết cháu vua Trần, và được sử ghi công."* Lạ, ngắn; nhưng lộ kết quả.
  - *"Hốt Tất Liệt đang chờ một món quà: cháu nội vua Trần."* Tò mò; nhưng câu đầu chưa nói chuyện gì hỏng.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–4 s) | Cháu vua Trần theo giặc, đang được đưa sang nộp Hốt Tất Liệt | Đoàn kỵ binh Nguyên vào hẻm núi, ông hoàng áo gấm giữa đoàn |
| 1 | Qua ải Chi Lăng là sắp ra khỏi nước | **Bản đồ 1:** chấm xanh ở Thanh Hóa, vạch biên giới phía bắc, ải Chi Lăng nằm giữa |
| 2 | Năm 1285: Hưng Đạo Vương giao quân cho Trần Kiện chặn giặc; Kiện đem vài vạn người ra hàng | Lều trại Nguyên, hàng người quỳ dâng binh khí; Kiện cúi đầu trước tướng Nguyên |
| 3 | Giặc mừng: một ông hoàng nhà Trần, phải đưa về tận kinh đô nhà Nguyên | Tướng Nguyên chỉ tay về phương bắc |
| 4 | Đoàn ngựa đi lên phía bắc. Qua sông, qua núi, biên giới mỗi lúc một gần | **Bản đồ 2 và 3:** chấm xanh trườn lên, biên giới nháy đỏ |
| 5 | Tới Chi Lăng: đường hẹp, vách đá; dân binh Lạng Giang ập ra | Góc thấp trong hẻm, đá lăn, dân binh từ hai bên vách lao xuống |
| **6** | **Trong đám dân binh có một gia nô của Hưng Đạo Vương: Nguyễn Địa Lô. Ông giương cung. Phựt.** | **Lặng; cận mắt người bắn, dây cung căng; mũi tên bay chậm qua ải; con ngựa phi tiếp, yên trống** |
| 7 | Kiện chết giữa ải, không bao giờ tới được biên giới | **Bản đồ cuối:** chấm xanh tắt ngay tại Chi Lăng |
| Kết | Sử chép về ông đúng một dòng. Một dòng sử, một phát tên | Trang sử cũ, dòng chữ sáng lên; Nguyễn Địa Lô đứng trên vách đá, quay lưng về phía nam |

### Bản kể thử (chưa phải kịch bản: 191 âm tiết, ước 55–60 giây; G2 thêm chi tiết từ G1 cho đủ 63–65 giây)

> Cháu vua Trần theo giặc Nguyên, đang được đưa sang nộp Hốt Tất Liệt.
>
> Qua ải Chi Lăng là sắp ra khỏi nước. Nhưng ở ải ấy, quân ta đã phục sẵn.
>
> Năm 1285, giặc Nguyên tràn sang. Hưng Đạo Vương giao quân cho Trần Kiện, cháu nội vua, chặn đường giặc. Kiện đem vài vạn người ra hàng.
>
> Giặc mừng lắm: một ông hoàng nhà Trần, phải đưa về tận kinh đô nhà Nguyên.
>
> Đoàn ngựa đi ngược lên phía bắc. Qua sông. Qua núi. Biên giới mỗi lúc một gần.
>
> Tới ải Chi Lăng, đường hẹp, hai bên vách đá. Dân binh Lạng Giang ập ra đánh. Đoàn giặc rối loạn.
>
> Trong đám dân binh có một gia nô của Hưng Đạo Vương, tên là Nguyễn Địa Lô. Ông giương cung…
>
> *(lặng)* Phựt.
>
> Kiện chết giữa ải Chi Lăng, không bao giờ tới được biên giới.
>
> Sử chép về Nguyễn Địa Lô đúng một dòng: "Gia nô của Hưng Đạo Vương là Nguyễn Địa Lô bắn chết Kiện."
>
> Một dòng sử. Một phát tên. Đủ để kẻ phản quốc không ra khỏi được nước.

### Tiêu đề (chốt ở G5, đây là hướng)

| # | Tiêu đề | Ký tự | Nhận xét |
|---|---|---|---|
| **1** | **Cháu vua Trần theo giặc, bị một gia nô bắn hạ** | 45 | **Đề xuất.** Đảo vị thế (gia nô hạ ông hoàng) và có kẻ phản quốc; chưa lộ tên, nhưng thiếu từ khóa chính ở nửa đầu |
| 2 | Nguyễn Địa Lô: gia nô bắn chết cháu vua phản quốc | 49 | Có từ khóa ngay đầu; tên ít người biết nên kéo người lướt kém hơn |
| 3 | Tướng của Trần Hưng Đạo bắn chết cả cháu vua | 44 | Neo vào Trần Hưng Đạo; chữ "tướng" hơi lệch so với sử ("gia nô") |

Chữ ảnh bìa: **"KHÔNG CHO QUA ẢI"**.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi biết Trần Hưng Đạo, ba lần thắng quân Nguyên và ải Chi Lăng từ sách giáo khoa; người đã xem hai tập Phạm Ngũ Lão, Yết Kiêu của kênh. Người lớn tuổi nhớ tên Nguyễn Địa Lô qua vở cải lương *Bức ngôn đồ Đại Việt* (vai của NSƯT Vũ Linh).
- **Đã biết:** nhà Trần thắng quân Nguyên; có Trần Ích Tắc theo giặc. **Chưa biết:** còn một ông hoàng nữa theo giặc và không thoát được khỏi nước; người chặn hắn chỉ là một gia nô.
- **Sau khi xem, họ sẽ:** nhớ tên Nguyễn Địa Lô, kể lại câu "sử chép ông đúng một dòng", và chờ tập về những người còn lại của Hưng Đạo Vương.

## 4. Thông điệp cốt lõi (1 câu)

> Kẻ phản quốc dù là cháu vua cũng không thoát, vì dưới trướng Trần Hưng Đạo, đến một gia nô cũng đứng về phía đất nước.

## 5. Phong cách

- **Giọng điệu:** hồi hộp như phim rượt đuổi, câu ngắn, nhịp nhanh dần khi tới gần ải; lặng hẳn trước tiếng dây cung; câu kết chậm, chắc.
- **Hình:** tranh sử thi vẽ số như ep28, ep31 (người đúng tỉ lệ, góc máy thấp, ánh chiều ngược sáng, bụi và khói núi). Hai mảng màu đối nhau: **đoàn giặc xám thép lạnh** (luật kênh mục 1), **dân binh và người bắn cung trong nắng vàng đồng**.
  - `style_anchor` (theo ep28): `epic historical digital painting, painterly realism, heroic proportions, dramatic low angle, golden rim light, volumetric haze, floating embers and dust, crimson and bronze accents against deep teal shadows, 13th-century Dai Viet, vertical 9:16, no text`
- **Nguyễn Địa Lô:** chưa có chân dung nào, vẽ theo mô tả chung: người đàn ông rắn rỏi, áo nâu của gia binh, đầu quấn khăn, cung gỗ lớn, ống tên sau lưng; luôn điềm tĩnh. Giữ một khuôn mặt suốt tập (bảng vai ở bước storyboard).
- **Trần Kiện:** ông hoàng áo gấm nhà Trần, không vẽ xấu hay làm trò cười; nhận ra bằng áo gấm giữa đoàn giáp xám.
- **Bản đồ:** sa bàn địa hình như các tập trận đánh (`rules.md` mục 2), địch màu xanh, ta màu đỏ, nhãn "Sơ đồ minh họa, không theo tỉ lệ".
- **Âm thanh:** vó ngựa đều suốt đường đi, nhanh dần; gió núi ở ải; mọi tiếng tắt trước phát tên, chỉ còn tiếng dây cung "phựt"; nhạc vào lại ở câu kết.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 65% (tập phong kiến, `rules.md` mục 6.7). Là mục tiêu để làm, không phải lời hứa.
- **Vì sao vẫn làm chuyện phong kiến** (`rules.md` mục 6.3): chủ kênh muốn làm tiếp loạt người của Trần Hưng Đạo; chuyện có kẻ phản quốc, có đích đến và một khoảnh khắc rất rõ, hợp Short hơn một bài tiểu sử. So kết quả với mức 61% của nhóm phong kiến.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-16):
  - Tên Nguyễn Địa Lô sống nhờ cải lương: *Bức ngôn đồ Đại Việt – Nguyễn Địa Lô vai diễn để đời NSƯT Vũ Linh* 132.902 lượt; hai trích đoạn khác 6.999 và 5.042 lượt.
  - So sánh thuộc hạ Trần Hưng Đạo với ngũ hổ tướng Tam Quốc: 16.326 lượt. Video về Trần Hưng Đạo: 293.877 và 336.205 lượt.
- **Điểm yếu, nói thẳng:** chính chuyện này gần như chưa ai kể hay: video "Nguyễn Địa Lô là ai? … mũi tên định đoạt Trần Kiện" 1.126 lượt; "Trần Kiện: vương hầu nhà Trần đầu hàng quân Nguyên, bị gia nô bắn chết" 70 lượt (cả hai dài 17–19 phút, giọng đọc tiểu sử). Người ta hầu như không **tìm** tên này, nên tập sống nhờ được đưa ra trang Shorts, tức là nhờ câu mở và khung 0. Nếu câu mở yếu, tập sẽ đứng.
- **Lúc đăng:** theo `rules.md` mục 6.2, khi kênh đã nguội. ep31 (Yết Kiêu) và ep33 (142857) đang chờ đăng: không bật hai Short trong một ngày; nên đăng ep31 trước tập này, vì người xem ep31 là khán giả sẵn cho tập này.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Loại | Nguồn |
|---|---|---|
| "Toa Đô sai đưa bọn Kiện về Yên kinh." · "Thổ hào Lạng Giang là bọn Nguyễn Thế Lộc, Nguyễn Lĩnh tập kích ở trại Ma Lục (Chi Lăng)." · "Gia nô của Trần Hưng Đạo là Nguyễn Địa Lô bắn chết Kiện." · "Trắc đưa xác Kiện lên ngựa, trốn đi đêm… tới Khâu Ôn chôn Kiện" | Chính sử | *Đại Việt sử ký toàn thư*, tập 2, bản dịch NXB KHXH 1985, tr. 51 (trích lại trên Wikipedia "Lê Tắc") |
| Trần Kiện là con Tĩnh Quốc vương Trần Quốc Khang, cháu nội vua Trần Thái Tông; tước Chương Hiến hầu | Chính sử / sử Lê Tắc | Wikipedia "Trần Kiện", dẫn *An Nam chí lược* quyển 13 |
| Hưng Đạo Vương sai Trần Kiện đem quân chống Toa Đô; Kiện đem Lê Tắc cùng vài vạn người đầu hàng (tháng Giêng hay tháng 2 năm 1285 — hai nguồn lệch nhau) | Chính sử | Wikipedia "Trần Kiện", "Lê Tắc" |
| Nguyễn Địa Lô bắn cung "bách phát bách trúng", "thần tiễn đương thời" | Sách đời sau | Wikipedia "Nguyễn Địa Lô" (không chú thích; mục xem thêm: Nguyễn Khắc Thuần, *Danh tướng Việt Nam* tập 1, 2007) |
| Lê Tắc, người vác xác Kiện, sau sống ở nhà Nguyên và viết *An Nam chí lược* (xong khoảng năm 1307) | Sử | Wikipedia "Lê Tắc" |

- **G1 kiểm thêm:** nguyên văn chữ Hán và bản dịch của đoạn *Toàn thư* (năm Ất Dậu 1285); *Toàn thư* và *An Nam chí lược* còn nhắc Nguyễn Địa Lô chỗ nào khác không (để giữ câu "đúng một dòng"); Kiện đầu hàng ở đâu (Thanh Hóa hay Nghệ An) và tháng nào; đoàn đi qua đâu trước khi tới Chi Lăng; khoảng cách Chi Lăng – biên giới; "tập kích" là phục sẵn hay đánh úp; có nguồn nào nói Kiện đang chạy, hay số mũi tên không; danh sách "năm thuộc hạ" của Trần Hưng Đạo lấy từ đâu; đọc lời thật của 3 video đối thủ (`rules.md` mục 7.1).

Đường dẫn: https://vi.wikipedia.org/wiki/Nguyễn_Địa_Lô · https://vi.wikipedia.org/wiki/Trần_Kiện · https://vi.wikipedia.org/wiki/Lê_Tắc · https://www.youtube.com/watch?v=ucFJiLkko-E · https://www.youtube.com/watch?v=oryGwku3PnM · https://www.youtube.com/watch?v=QjHRwKGP4Bk · https://www.youtube.com/watch?v=3O-LFNcao6k

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất, chốt ở G5, theo `rules.md` mục 7.5): "Nếu là Nguyễn Địa Lô, bạn bắn ngay hay cố bắt sống Trần Kiện về cho Hưng Đạo Vương xét tội? 👇"
- **Video liên quan:** ep28 Phạm Ngũ Lão, ep31 Yết Kiêu.

## 8. Câu hỏi mở

- **Tên loạt phim:** nếu G1 xác nhận Phạm Ngũ Lão không thuộc "năm người", đề xuất gọi loạt là **"Người của Hưng Đạo Vương"** thay cho "ngũ hổ tướng". Tập sau có thể là Dã Tượng (người cùng Yết Kiêu giữ thuyền chờ chủ tướng).
- **Lê Tắc:** chuyện người vác xác Kiện về sau viết sử nước Việt ở bên Tàu rất lạ, nhưng kéo khỏi một sự việc chính. Đề xuất để vào mô tả hoặc bình luận, không đưa vào lời đọc; nếu hay, có thể thành một tập riêng.
