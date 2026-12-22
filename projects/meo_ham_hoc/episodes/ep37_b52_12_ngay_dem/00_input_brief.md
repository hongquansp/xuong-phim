---
ep_id: ep37_b52_12_ngay_dem
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"Duyệt G0, làm tiếp đi\" — trả lời câu hỏi \"Anh/chị có duyệt G0 bản ý tưởng Short ep37 (góc kể chiếc B-52 dưới hồ Hữu Tiệp, kèm 3 điểm khác luật kênh và ảnh chụp thật ở khung mở) để tôi bắt đầu nghiên cứu không?\"; gồm 3 điểm lệch luật kênh cho riêng tập này (tranh sử thi thay chibi, khung hiện tại → đêm ấy → hiện tại thay khung 5 đoạn, chỉ một bản đồ nhỏ 2 giây) và ảnh chụp thật có giấy phép ở khung mở."
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn câu mở trái khoáy; kể theo khung "hiện tại → đêm ấy → hiện tại" (mục 0) # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: null              # tranh sử thi như ep28, ep31, ep34, ep35, không chibi (mục 0) — tập không có nhân vật chính
topic: "Đêm 27/12/1972, chiếc B-52 cuối cùng bị bắn rơi ở Hà Nội trúng tên lửa của Tiểu đoàn 72 rồi rơi xuống hồ Hữu Tiệp, giữa làng Ngọc Hà — chiếc B-52 duy nhất rơi trong nội thành. Hai ngày sau, Mỹ tuyên bố ngừng ném bom. Đến nay một phần xác máy bay vẫn nằm trong hồ, giữa khu dân cư"
main_keyword: "B-52 hồ Hữu Tiệp"   # phụ: Điện Biên Phủ trên không, 12 ngày đêm 1972, xác B-52 Hà Nội, hồ B52 Ngọc Hà
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: 2026-12-27    # đúng ngày kỷ niệm đêm chiếc B-52 rơi xuống hồ (tập gắn ngày lễ — rules.md 6.2.4, chủ kênh quyết rủi ro)
---

# Brief đầu vào — ep37_b52_12_ngay_dem

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep37_b52_12_ngay_dem G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-17: *"Làm ảnh bìa ep06 và Short 12 ngày đêm trước"* — sau bản tư vấn kênh (`research/2026-12-17_tu-van-kenh.md`, mục 5.1): một Short một khoảnh khắc cho dịp 54 năm "Hà Nội – Điện Biên Phủ trên không" (18–29/12).

## 0. Cần biết trước khi duyệt

- **Chọn một khoảnh khắc, không kể cả 12 ngày đêm.** Video dài ep06 đã kể cả chiến dịch. Short này chỉ kể **một chiếc máy bay, một cái hồ**.
- **Vì sao chọn hồ Hữu Tiệp** (so với phương án dự phòng ở mục 8):
  - câu mở là một thứ có thật, đang nằm đó, ai đến Hà Nội cũng xem được: người xem dễ gửi cho bạn ("đi xem không?");
  - có hai chi tiết "nhất" đã có báo lớn ghi: chiếc B-52 **duy nhất rơi trong nội thành** và là **chiếc cuối cùng bị bắn rơi ở Hà Nội**;
  - không có tranh cãi hai phía như chuyện phi công Phạm Tuân (phía Mỹ không xác nhận B-52 nào bị MiG bắn rơi);
  - hình khung 0 rất rõ: xác máy bay giữa hồ, quanh là nhà dân.
- **Nói đúng là "một phần xác".** Theo Sở VHTT Hà Nội, mảnh vỡ văng khắp làng Ngọc Hà; thứ còn trong hồ là một phần (bánh đáp phía sau). Lời đọc không nói "cả chiếc máy bay nằm dưới hồ".
- **Không nói nhân quả quá tay.** "Hai ngày sau, Mỹ tuyên bố ngừng ném bom" là đúng mốc thời gian. Lời đọc không nói chiếc máy bay này *khiến* Mỹ dừng.

**Ba điểm lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `rules.md` mục 1: chibi 2D trong cảnh 3D | **Tranh sử thi chi tiết như ep28, ep31, ep34, ep35** (chủ kênh muốn tập trận đánh, anh hùng có hình hoành tráng — 2026-12-14) |
| `rules.md` mục 5: khung kể 5 đoạn | Khung **hiện tại → đêm ấy → hiện tại**: mở bằng cái hồ hôm nay, quay về đêm 1972, kết lại ở cái hồ |
| `rules.md` mục 2: tập trận đánh có bản đồ | **Một bản đồ nhỏ 2 giây** chỉ chỗ hồ giữa Hà Nội (không bản đồ hướng tấn công) |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Vì sao giữa một khu phố Hà Nội, trong một cái hồ, lại còn xác máy bay B-52?
- **Góc tiếp cận riêng:** các video về hồ Hữu Tiệp chủ yếu là phóng sự đi thăm hồ (2–9 phút) hoặc kể cả chiến dịch. Tập này kể **đêm cuối cùng của chiếc máy bay đó** gói trong 64 giây: hôm nay ta thấy gì → đêm ấy chuyện gì xảy ra → vì sao nó đặc biệt → hôm nay nó vẫn ở đó.
- **Khoảnh khắc mạnh nhất:** gần nửa đêm, trên trời làng Ngọc Hà, quả tên lửa chạm chiếc B-52; cả bầu trời đỏ rực; một khối thân máy bay cháy rơi thẳng xuống mặt hồ, nước bắn tung. Rồi lặng.
- **Điểm neo:** B-52 ("pháo đài bay"); Hà Nội; "12 ngày đêm".
- **Câu 1 — ai/cái gì + chuyện gì trái khoáy:** *"Giữa phố Hà Nội có một cái hồ, trong hồ vẫn còn xác máy bay B-52."* (16 âm tiết, khoảng 4 giây — G2 rút còn ≤ 3 giây nếu được). Chữ lớn trên hình: **"B-52 GIỮA PHỐ"**.
- **Câu 2 — sự việc đi tiếp:** *"Nó rơi xuống đây gần nửa đêm, sau khi trúng tên lửa ngay trên đầu thành phố."* (không mở bằng năm, địa danh, quân số — `rules.md` 6.4.3; ngày 27/12/1972 hiện bằng chữ nhỏ trên hình).
- **Câu đáng kể lại:** *"Chiếc B-52 cuối cùng bị bắn rơi ở Hà Nội, đến giờ vẫn nằm trong một cái hồ giữa phố."*
- **Hình khung 0:** ảnh chụp thật hồ Hữu Tiệp hôm nay: khối kim loại xám nhô giữa mặt nước, quanh là nhà ống, cây, người đi đường (xem "Điều mới đem thử"). Tắt tiếng vẫn hiểu: có xác máy bay giữa phố.
- **Điều mới đem thử** (`rules.md` mục 7.4): **mở bằng ảnh chụp thật của hôm nay** (ảnh có giấy phép tự do, ghi nguồn), rồi chuyển sang tranh sử thi cho đêm 1972. Để biết một "bằng chứng thật nhìn thấy được" ở giây 0–3 có giữ người xem tốt hơn tranh vẽ không (so với nhóm thế kỷ 20, mức ở lại xem 70%). Không tìm được ảnh có giấy phép thì khung 0 vẽ bằng tranh, ghi lại ở G1.
- **Dự phòng câu mở:**
  - *"Một chiếc B-52 rơi thẳng xuống hồ, ngay trước cổng một trường tiểu học ở Hà Nội."* Mạnh hơn nếu G1 xác nhận chi tiết trường học (mới có một nhân chứng kể).
  - *"Chiếc B-52 cuối cùng bị bắn rơi ở Hà Nội không rơi ngoài đồng, mà rơi giữa làng."*

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Giữa phố Hà Nội có một cái hồ, trong hồ vẫn còn xác B-52 | Ảnh thật hồ Hữu Tiệp hôm nay, đẩy chậm vào khối kim loại |
| 1 | Nó rơi xuống đây gần nửa đêm, sau khi trúng tên lửa ngay trên đầu thành phố | Chuyển sang tranh: hồ năm 1972 trong đêm, mái ngói làng Ngọc Hà, đèn pha quét trời. Chữ nhỏ "27/12/1972" |
| 2 | Đêm ấy là đêm thứ mười trong 12 ngày đêm B-52 ném bom Hà Nội | Đội hình B-52 lớn trên trời, bóng đổ xuống làng |
| 3 | Trận địa tên lửa của Tiểu đoàn 72 bắt được mục tiêu, phóng | Tên lửa rời bệ, lửa vàng rực (khung giống nền ảnh bìa ep06 số 2) |
| **4** | **Quả tên lửa chạm. Cả bầu trời đỏ rực. Một khối thân máy bay cháy rơi thẳng xuống mặt hồ** | **Khoảnh khắc mạnh nhất: lửa, nước bắn, rồi lặng** |
| 5 | Mảnh vỡ văng khắp làng; đó là chiếc B-52 duy nhất rơi trong nội thành | Mảnh kim loại trên mái nhà, ngõ nhỏ, người dân cầm đèn chạy ra (không máu) |
| 6 | Và là chiếc cuối cùng bị bắn rơi ở Hà Nội. Hai ngày sau, Mỹ tuyên bố ngừng ném bom | Bầu trời sáng dần, không còn máy bay |
| Kết | Câu đáng kể lại; hồ hôm nay | Quay lại đúng góc khung 0 (ảnh thật), trẻ con đi ngang bờ hồ |

### Bản kể thử (chưa phải kịch bản: khoảng 170 âm tiết, ước 45–50 giây; G2 thêm chi tiết từ G1 cho đủ 63–65 giây)

> Giữa phố Hà Nội có một cái hồ, trong hồ vẫn còn xác máy bay B-52.
>
> Nó rơi xuống đây gần nửa đêm, sau khi trúng tên lửa ngay trên đầu thành phố.
>
> Đêm ấy là đêm thứ mười trong mười hai ngày đêm máy bay B-52 ném bom Hà Nội.
>
> Trận địa tên lửa của Tiểu đoàn 72 bắt được mục tiêu. Phóng.
>
> Quả tên lửa chạm. Cả bầu trời đỏ rực. Một khối thân máy bay cháy, rơi thẳng xuống mặt hồ.
>
> Mảnh vỡ văng khắp làng. Đó là chiếc B-52 duy nhất rơi trong nội thành.
>
> Và là chiếc cuối cùng bị bắn rơi ở Hà Nội. Hai ngày sau, Mỹ tuyên bố ngừng ném bom.
>
> Năm mươi tư năm rồi. Chiếc B-52 cuối cùng bị bắn rơi ở Hà Nội, vẫn nằm trong một cái hồ giữa phố.

Chỗ có thể thêm cho đủ thời lượng (G2 chọn, G1 phải kiểm trước): giờ trúng đạn (23 giờ 03 hay 23 giờ 30 — hai nguồn ghi khác nhau); lời nhân chứng Tiểu đoàn trưởng Phạm Văn Chắt hoặc trắc thủ Trương Đăng Khoa; mảnh rơi trúng ngôi nhà ba tầng phố Hoàng Hoa Thám; khối lớn rơi trước cửa Trường tiểu học Ngọc Hà; số phận tổ lái (theo hồ sơ phía Mỹ).

### Tiêu đề (chốt ở G5, đây là hướng)

| # | Tiêu đề | Ký tự | Nhận xét |
|---|---|---|---|
| **1** | **Xác B-52 nằm giữa hồ Hà Nội: chiếc cuối cùng bị bắn rơi** | 54 | **Đề xuất.** Có vật thể lạ, có điều "cuối cùng" gây tò mò; từ khóa ở nửa đầu |
| 2 | B-52 hồ Hữu Tiệp: vì sao xác máy bay vẫn nằm giữa phố? | 54 | Trúng từ khóa tìm kiếm; câu hỏi rõ |
| 3 | 12 ngày đêm 1972: chiếc B-52 duy nhất rơi giữa nội thành | 55 | Ăn theo dịp kỷ niệm; "duy nhất" phải đúng nguồn |

Chữ ảnh bìa (hướng, khổ dọc): **"VẪN NẰM GIỮA PHỐ"**.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi; người Hà Nội và người từng đi qua phố Hoàng Hoa Thám; người đang xem nội dung dịp kỷ niệm 18–29/12; người đã xem các Short thế kỷ 20 của kênh (ep13, ep14, ep16).
- **Đã biết:** có "12 ngày đêm", có B-52, Hà Nội thắng. **Chưa biết:** giữa phố còn một xác B-52; đó là chiếc cuối cùng bị bắn rơi ở Hà Nội và chiếc duy nhất rơi trong nội thành.
- **Sau khi xem, họ sẽ:** muốn đến xem tận mắt, gửi cho bạn ở Hà Nội; tò mò xem tiếp video dài ep06.

## 4. Thông điệp cốt lõi (1 câu)

> Chiến tranh không chỉ nằm trong sách: chiếc B-52 cuối cùng bị bắn rơi ở Hà Nội vẫn nằm giữa một khu phố, ngay hôm nay.

## 5. Phong cách

- **Giọng điệu:** kể chậm, trầm ở phần hôm nay; nhanh, dồn ở đoạn tên lửa phóng; lặng hẳn sau khi máy bay rơi xuống hồ; câu kết đều, chắc.
- **Hình:** hai lớp. **Hôm nay:** ảnh chụp thật có giấy phép (nếu G1 tìm được). **Đêm 1972:** tranh sử thi vẽ số như ep28, ep31 (góc máy thấp, lửa và đèn pha, khói), không vẽ cờ hay phù hiệu trên máy bay, không vẽ người thật nhận ra được.
  - `style_anchor`: `epic historical digital painting, painterly realism, dramatic low angle, night sky lit by fire and searchlights, smoke, deep indigo and blazing orange, 1972 Hanoi village with tiled roofs and a small lake, vertical 9:16, no text`
- **Âm thanh:** tiếng còi báo động xa, tiếng phản lực trầm, tiếng tên lửa rời bệ là tiếng to nhất; sau cú rơi xuống hồ, mọi tiếng tắt hẳn 1 giây.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 70% (tập thế kỷ 20, `rules.md` mục 6.7). Là mục tiêu để làm, không phải lời hứa.
- **Đăng ngày 27/12/2026** (54 năm đêm chiếc B-52 rơi xuống hồ). Tập gắn ngày lễ: nếu hôm đó kênh chưa nguội (`rules.md` 6.2.1), Claude nêu rủi ro, chủ kênh quyết (`rules.md` 6.2.4). Video liên quan của Short: **ep06** (video dài 12 ngày đêm) để kéo người xem sang video dài đúng dịp.
- **Không đổi phần đã duyệt của ep06.** Tập này đứng riêng.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-17):
  - *The Truth Behind the B-52 Wreck Lying Still in the Middle of a Lake in Hanoi* 88.480 lượt (9 phút);
  - *Close-up of the Wreckage of the U.S. B-52 Bomber Shot Down — Huu Tiep Lake* 40.183 lượt (4 phút);
  - *Hồ Hữu Tiệp - Dấu tích còn sót lại của chiếc B52* (HTV) 12.339 lượt (2,5 phút);
  - đề tài lớn rất đông người xem: *Điện Biên Phủ trên không* nhiều video từ 0,7 đến 14,6 triệu lượt.
- **Điểm yếu, nói thẳng:** hồ Hữu Tiệp khá quen với người Hà Nội; chưa thấy Short nào về hồ vượt 20 nghìn lượt. Tập sống nhờ câu mở có vật thể lạ và hai chữ "cuối cùng", "duy nhất". Nếu G1 không xác nhận được hai chữ đó bằng nguồn tốt, câu đáng kể lại phải đổi và tập yếu đi rõ.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Loại | Nguồn |
|---|---|---|
| Lúc 23 giờ 30 ngày 27/12/1972, một máy bay B-52 trúng tên lửa của Tiểu đoàn 72, Trung đoàn 285, rơi xuống hồ Hữu Tiệp | Báo chí chính thống | Nhân Dân (giao lưu nhân chứng 2022) — https://nhandan.vn/giao-luu-nhan-chung-lich-su-ban-may-bay-b-52-roi-o-ho-huu-tiep-post731673.html |
| Là chiếc B-52 **duy nhất rơi tại nội thành** Hà Nội lúc bấy giờ, và là chiếc **cuối cùng bị bắn cháy tại Hà Nội**; hai ngày sau Mỹ tuyên bố chấm dứt ném bom | Báo chí chính thống | Như trên |
| Mảnh vỡ tản ra rộng khắp phường Ngọc Hà, tập trung ở hồ Hữu Tiệp; **phần bánh đáp phía sau** vẫn nằm trong hồ; hồ được tôn tạo dịp 50 năm | Cơ quan quản lý | Sở VHTT Hà Nội — https://sovhtt.hanoi.gov.vn/en/?p=31389 |
| Giờ trúng đạn ghi **23 giờ 03** ở một hồ sơ khác | Báo chí | Báo Văn Hóa, "Pháo đài bay rụng đỏ mặt hồ" — https://baovanhoa.vn/chinh-tri/phao-dai-bay-rung-do-mat-ho-6673.html |
| Nhân chứng (họa sĩ Nguyễn Hữu Thanh, hồi nhỏ ở gần hồ): một mảnh lớn rơi xuống hồ **trước cửa Trường tiểu học Ngọc Hà**, một mảnh rơi xuống ngôi nhà ba tầng đường Hoàng Hoa Thám | Hồi ức một người | Như trên |
| Tiểu đoàn trưởng Phạm Văn Chắt, trắc thủ phương vị Trương Đăng Khoa (Tiểu đoàn 72) | Báo chí | Nhân Dân 2022, như trên |
| Ngừng ném bom từ vĩ tuyến 20 trở ra sáng 30/12/1972 | Đã kiểm ở ep06 | ep06 `01_research_or_dna.md` |

- **G1 kiểm thêm:** giờ trúng đạn (23:03 hay 23:30); bản ghi phía Mỹ về chiếc B-52 mất đêm 27/12 trên Hà Nội (số hiệu, tổ lái, số phận tổ lái) để lời đọc không mâu thuẫn; chữ "duy nhất trong nội thành" và "cuối cùng ở Hà Nội" có nguồn thứ hai không; thứ trong hồ đúng là bánh đáp hay cả cụm khung; ảnh chụp hồ Hữu Tiệp có giấy phép tự do (Wikimedia Commons) cho khung 0; đọc lời thật của ít nhất 3 video đối thủ, nhất là video 88.480 lượt (`rules.md` mục 7.1).

Đường dẫn: https://nhandan.vn/giao-luu-nhan-chung-lich-su-ban-may-bay-b-52-roi-o-ho-huu-tiep-post731673.html · https://sovhtt.hanoi.gov.vn/en/?p=31389 · https://baovanhoa.vn/chinh-tri/phao-dai-bay-rung-do-mat-ho-6673.html · https://en.wikipedia.org/wiki/H%E1%BB%AFu_Ti%E1%BB%87p_Lake · https://vietnamnet.vn/en/travel/untold-stories-about-wreckage-of-a-b52-bomber-in-hanoi-s-lake-666190.html

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất, chốt ở G5, theo `rules.md` mục 7.5): "Nên giữ xác B-52 nằm nguyên trong hồ như bây giờ, hay vớt lên đưa vào bảo tàng? Bạn chọn bên nào? 👇"
- **Video liên quan:** ep06 (video dài "Điện Biên Phủ trên không").

## 8. Câu hỏi mở

- **Phương án dự phòng — phi công Phạm Tuân:** *"Người Việt đầu tiên bay vào vũ trụ, tám năm trước từng lái MiG-21 đi săn B-52 trong đêm."* Có người xem chắc (một Short 2 phút cùng ý đã 138.054 lượt; video dài về ông 1,8 triệu lượt), nhưng **cú lật B-52 → vũ trụ đã có người làm**, và phía Mỹ không xác nhận B-52 nào bị MiG bắn rơi, nên lời đọc phải nói "được ghi công". Chủ kênh muốn đổi sang phương án này thì nói, tôi viết lại brief.
- **Ảnh thật ở khung 0:** đây là lần đầu kênh dùng ảnh chụp. Nếu chủ kênh muốn giữ toàn bộ là tranh vẽ, khung 0 vẽ bằng tranh và "Điều mới đem thử" đổi thành khung "hiện tại → đêm ấy → hiện tại".
