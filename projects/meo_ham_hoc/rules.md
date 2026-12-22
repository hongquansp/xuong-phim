---
file: rules
project_id: meo_ham_hoc
updated: 2026-12-20
---

# Luật riêng — Mèo Ham Học

> Luật của **dự án này**, đọc sau `STUDIO_RULES.md` (luật lõi) và luật của kiểu phim. Luật ở đây **chỉ thêm hoặc siết**, không nới luật chung.
> Chỉ ghi những gì chủ kênh đã quyết hoặc đã thành nếp qua các tập ep02–ep09. Muốn đổi → đề xuất trong *Nhật ký* `STATUS.md` của dự án để chủ kênh duyệt.
> Hồ sơ kênh (giọng đọc, phong cách, DNA mặc định, kết nối YouTube): `project.json`.

## 0. Mục tiêu lượt xem & tiêu chuẩn làm việc

Chủ kênh yêu cầu 2026-12-10: *"Với mọi bước đều cần tư duy, thao tác của 1 chuyên gia làm youtube và cần đặt mục tiêu video làm ra phải có mục tiêu viral ít nhất 100000 view với short và từ 5000 view trở lên đối với mỗi long"*.

| Loại video | Mục tiêu mỗi video |
|---|---|
| Short | **≥ 100.000 lượt xem** |
| Video dài | **≥ 5.000 lượt xem** |

**Áp dụng cho mọi bước, mọi agent** (chi tiết do Claude cụ thể hóa từ yêu cầu trên, chủ kênh sửa được):

- **Chọn đề tài (G0, G1):** nêu bằng chứng đề tài có người xem và lý do người xem sẽ gửi cho người khác. Có video mẫu nhiều lượt xem thì phải xem cách kể, không chỉ nhìn tiêu đề và lượt xem; chưa xem được thì ghi rõ. Đề tài yếu so với mục tiêu → nói thẳng và đề xuất đề tài khác.
- **Kịch bản (G2):** xoay quanh **một khoảnh khắc hoặc một câu hỏi mạnh nhất**, dành nhiều thời gian nhất cho nó; không kể lướt tiểu sử hay liệt kê mốc sự kiện. Trước khi trình, tự chấm như người lướt điện thoại: 3 giây đầu có giữ lại không, đoạn nào muốn lướt, có gì đáng gửi cho bạn bè.
- **Hình, giọng, nhạc, dựng (G3, G4):** khoảnh khắc mạnh nhất phải nổi bật nhất về hình, âm thanh và khoảng lặng.
- **Tiêu đề, ảnh bìa (G5):** chọn phương án khiến người ta muốn bấm nhất mà vẫn đúng nội dung.
- **Sau đăng:** so lượt xem với mục tiêu, ghi bài học cho tập sau (`STUDIO_RULES.md` mục 6.2).
- **Chưa đủ mạnh thì không trình duyệt cho có:** nói rõ điểm yếu và cách sửa.

Đây là **mục tiêu để làm việc, không phải lời hứa kết quả**: không báo với chủ kênh là video "sẽ đạt" con số này. Mục tiêu không nới luật nào về sự thật, an toàn hình ảnh, bản quyền hay chốt duyệt.

## 1. Hình ảnh & nhân vật

> **Đổi phong cách từ ep13** (chủ kênh 2026-12-07: *"Áp dụng phong cách này cho Mèo Ham Học"* — phong cách Professor Oops làm từ ep03 theo kênh mẫu). ep02–ep12 làm theo phong cách Đông Hồ cũ và giữ nguyên; kinh thánh cũ `characters/char_lichsu_dong_ho_2d.md` chỉ còn để tra cứu (bảng phục trang, màu riêng nhân vật có thật).

- **Nhân vật chibi 2D trong cảnh 3D:** nhân vật 2D phẳng nét đậm, rất đơn giản, đầu to bằng nửa người, tay chân nét que, **má hồng đỏ son** (dấu riêng của kênh); vẽ trên nền magenta rồi tách lớp để cử động trong Remotion; đặt vào **bối cảnh 3D cách điệu rực màu kiểu game, vẽ riêng, không có người**. Mọi prompt ảnh dùng nguyên văn các khối trong [`characters/char_chibi_2d_trong_3d.md`](characters/char_chibi_2d_trong_3d.md).
- **Mỗi cảnh một góc máy** (góc thấp, cận xóa phông, toàn cảnh, góc cao, cận vật thể, qua vai…); máy quay luôn chuyển động; lia nhanh nối hai ý. Không đặt nhân vật đứng hàng ngang kiểu sân khấu trên cùng một nền suốt nhiều cảnh.
- **Không chép nhận diện của kênh mẫu** (luật lõi mục 2): không đầu trắng tròn không mũi + thân viên nang. Nhân vật mỗi người một màu da ấm, có nét mũi, má hồng, thân là bộ trang phục đúng thời đại.
- **Phụ đề 1–3 âm tiết mỗi nhịp**, chữ trắng viền đen dày, ~76% chiều cao khung (`subtitle_y: 0.76`), không tô màu từ khóa, không nhãn tên người nói; nhân vật đặt sao cho **mặt nằm trên dải phụ đề** (kể cả nhân vật nhỏ trong cảnh toàn — lỗi đã gặp ở ep03 Professor Oops). Chữ khác (năm, nơi chốn, số liệu) ngắn, ít, hộp chữ thường.
- **Quy tắc ứng xử** (kinh thánh mục 6): quân xâm lược chỉ phân biệt bằng phục trang + màu xám thép/tím than; **anh hùng dân tộc luôn điềm tĩnh, không làm trò cười**; hy sinh, cái chết kể bằng hình biểu tượng — không máu, không vết thương.
- **Bảng vai từng tập:** trước khi vẽ nền có tờ tư thế nhân vật của tập (`03_cast_prompts.md`); ảnh nền và tờ tư thế luôn kèm `-i` tờ đã đạt của tập (cả khi vẽ bằng Codex — `STUDIO_RULES.md` mục 3). Nhân vật có thật đã xuất hiện giữ **màu riêng cố định** giữa các tập.
- **Người thật thời cận – hiện đại** có ảnh chân dung (vd tướng lĩnh, chiến sĩ thế kỷ 20) → vẽ theo khuôn chung, **không dựng hình giống mặt**; nhận ra bằng vai trò, trang phục, đạo cụ, tên chỉ ở lời đọc/chữ (siết thêm `STUDIO_RULES.md` mục 7).

## 2. Tập kể trận đánh — bản đồ kiểu sách giáo khoa

Chủ kênh yêu cầu 2026-12-01: tập nào kể trận đánh thì có **bản đồ tiến quân động** như sách giáo khoa lịch sử THCS — nền địa hình, mũi tên có hoạt ảnh, **ta màu đỏ, địch màu xanh**.

- Khuôn `battle_map` (skill 05); nền bản đồ vẽ bằng công cụ tạo ảnh (từ ep13: sa bàn địa hình 3D cách điệu nhìn từ trên cao — kinh thánh `char_chibi_2d_trong_3d.md` mục 3), **không mũi tên, không chữ**, đặt các mốc địa danh ở vị trí % đã ghi; đo tọa độ trên ảnh rồi khớp mũi tên với từ trong lời đọc.
- Mọi bản đồ ghi nhãn "Sơ đồ minh họa, không theo tỉ lệ"; chỉ vẽ đường tiến quân có trong hồ sơ nghiên cứu.
- Lên 1–3 cảnh bản đồ cho mỗi trận ngay khi dựng storyboard.

## 3. Thời lượng Shorts

- **Từ 2026-12-17** (chủ kênh: *"Sửa luật cho phép làm short từ 20 đến 65 giây đi"*, khi quyết định thử hướng mẹo nhớ): Shorts của kênh dài **20–65 giây**. Chọn `target_duration_sec` theo nội dung ở G0 và ghi lý do trong brief: ý ngắn (mẹo nhớ, một sự thật) thì ngắn; chuyện có diễn biến thì dài. Không kéo dài bằng câu độn, không cắt mất bối cảnh làm sai nghĩa — chỉ giữ nội dung đã đối chiếu.
- Muốn bản đăng lại TikTok được tính thưởng video trên 1 phút thì chọn 61–65 giây (lý do cũ của mốc 63–65 giây, áp từ ep05 đến ep37).
- Các tập đã viết kịch bản trước ngày này giữ nguyên thời lượng đã duyệt.

## 4. Giọng đọc

- **Một người kể chuyện duy nhất** (từ ep13, cùng phong cách mới): ngôi thứ ba, người kể đọc luôn câu thoại ngắn của nhân vật (trong ngoặc kép); kịch bản Short không có cột Vai. Phim hoạt hình nhiều vai (`phim_hoat_hinh`) giữ luật của kiểu phim đó.
- Giọng chung của kênh: ElevenLabs **Tony Hoang**, model `eleven_v4` (chủ kênh chọn, việc T-007) — chi tiết trong `project.json → voice`. Brief chỉ ghi đè khi chủ kênh yêu cầu. Giọng AI → bật khai báo nội dung tổng hợp khi upload.

## 5. Cách kể Short

- **Khung kể 5 đoạn** của DNA mặc định (`dna_kechuyen_nghichly_nhanvat_short`, từ ep13 áp theo phong cách mới — chủ kênh 2026-12-07: *"Áp dụng phong cách này cho Mèo Ham Học"*), chuyển sang chuyện lịch sử thật: (1) **việc tưởng như không thể / vô lý + một con số cụ thể** ở câu đầu (≤ 3 giây), rồi đặt cược; (2) **sự coi thường** — thường là phe địch chủ quan, câu nói phải có nguồn trong hồ sơ G1; (3) **cách "chuẩn" tưởng thắng**; (4) **khó khăn leo thang theo mốc thời gian**; (5) **cú lật + giải thích bằng hình + sự thật** truy về hồ sơ G1, khung kết ngắn rồi cắt, không CTA trong lời đọc.
- **Chuyện có thật, không hư cấu nhân vật có thật:** lời, việc, con số của nhân vật có thật chỉ lấy từ hồ sơ G1; chỗ các nguồn kể khác nhau thì nói theo nguồn chính thống và không thêm chi tiết. Nhân vật phụ hư cấu (nếu có) chỉ làm nền, không gán lời cho người thật.
- **Câu mở neo vào điều khán giả đã biết** (chủ kênh 2026-12-09: *"OK làm như bạn đề xuất nhé"*, sau khi xem phân tích case study "OH Ternyata" đối chiếu số liệu ep02–ep15): áp cho Short bắt đầu viết kịch bản từ 2026-12-09, không sửa tập đã làm. Nhịp lời đầu gọi tên một điều khán giả 13–24 tuổi **đã học, đã thuộc hoặc đã nghe** (trận đánh, nhân vật, câu thơ, đồ vật, câu nói quen trong sách giáo khoa hay đời sống) rồi lật bằng chi tiết bất ngờ; đoạn (1) của khung kể ở trên giữ nguyên. Chi tiết chỉ người nghiên cứu mới quan tâm (khảo cổ, văn bản học, niên đại, tiểu sử ít người biết) đặt vào thân video, không làm câu mở khi khán giả chưa có chỗ bám.
  - Ở G2, kế hoạch 0–3 giây (luật kiểu phim `short_giai_thich` mục 1.6) ghi thêm một dòng **`Điểm neo: <điều khán giả đã biết>`**.
  - Có điểm neo: ep08 *"…một bài thơ cả nước đều thuộc"*, ep02 cắm cọc sông Bạch Đằng, ep04 cho quân ăn Tết trước. Thiếu điểm neo: ep07 mở bằng mũi tên đồng khảo cổ ở Cổ Loa, ep03 mở bằng chuyện Đinh Bộ Lĩnh làm con nuôi (điều khán giả nhớ về ông là cờ lau tập trận).
  - **Đối chiếu 2026-12-14:** số "Ở lại xem" không ủng hộ các ví dụ trên: ep04 56%, ep02 61%, ep08 63%, trong khi ep07 74% và ep03 71% (hai tập sau chỉ có 9–34 lượt). Vẫn giữ điểm neo, nhưng phải **gọi tên ngay ở câu 1** theo mục 6.4.
  - Đây là **giả thuyết đang thử**, không phải quy luật (`STUDIO_RULES.md` mục 6.2): đối chiếu bằng lượt xem ở mốc 48 giờ và tỷ lệ "Ở lại xem" (Studio, ghi tay bằng `uv run pipelines/yt_analytics.py stayed <ep_id> <số>`).
- **Khung "nhớ nhanh" cuối video — thử 3 tập** (cùng quyết định trên): 3 Short tiếp theo bắt đầu viết kịch bản từ 2026-12-09 kết bằng một thẻ chữ `list_reveal` gồm **3 ý ngắn: năm · tên/nơi · vì sao** (mỗi ý ≤ 6 từ), dài ~2–3 giây, đặt trên ảnh cảnh cuối làm tối. Mục đích: cho khán giả lý do lưu lại để ôn và gửi bạn cùng lớp.
  - Thẻ là một phần của khung kết, **không phải lời kêu gọi**: lời đọc không nói "lưu lại", "chia sẻ", "đăng ký". Giữ thời lượng đã chọn ở G0 (mục 3): cắt bớt chỗ khác, không độn thêm. Mọi ý trên thẻ truy về hồ sơ G1.
  - Đánh giá khi tập thứ 3 đủ 7 ngày: so chia sẻ và like trên 1.000 lượt xem với ep02–ep15 (lúc quyết định: chia sẻ ~0,4/1.000). Chủ kênh quyết giữ thành nếp hay bỏ. Claude ghi tên 3 tập thử vào *Nhật ký* `STATUS.md` của dự án.

## 6. Bài học từ số liệu — bắt buộc tuân thủ

Chủ kênh yêu cầu 2026-12-14, sau khi xem báo cáo 16 Short và 3 video dài: *"đưa ra kết luận chính xác, từ đó ghi vào để các lần làm video sau cần tuân thủ để không bị lặp lại sai lầm đó nữa"*. Áp cho mọi video **bắt đầu viết kịch bản từ 2026-12-14**; riêng mục 6.2 (lúc đăng) và 6.6 (ảnh bìa video dài) áp cho mọi video chưa công khai, kể cả tập đã làm xong. Số liệu đầy đủ: `research/2026-12-14_short-khong-duoc-de-xuat.md`, `research/2026-12-14_nhan-xet-bao-cao-studio.md`.

### 6.1. Kết luận và mức chắc chắn

| Kết luận | Mức chắc | Căn cứ |
|---|---|---|
| Short bị đứng là do YouTube gần như không đưa ra trang Shorts, chưa có dấu hiệu người xem chê (trừ ep21) | Khá chắc | Chỉ 3–15 lượt từ trang Shorts ở 5 tập đã có số; ở lại xem 71–75% (mẫu nhỏ) so với 56–73% của nhóm đã lên |
| Short của kênh yếu nhất ở giây 3–10, sau giây 20 thì rất tốt | Chắc (đo trực tiếp 9 tập) | Thứ hạng so với video cùng độ dài: 67 ở giây 1, 61 ở giây 5–8, 89 ở giây 45 |
| Gần như không ai chia sẻ | Chắc | 11 lượt trên 32.744 lượt xem |
| Đăng Short mới khi Short cũ còn đang được đẩy thì dễ đứng | Dấu hiệu rõ, chưa chứng minh | Short cũ kéo trên 90 lượt/giờ: 5/7 tập đứng; dưới 90: 1/8. YouTube nói khoảng cách đăng không ảnh hưởng |
| Càng nhiều người ở lại, càng nhiều lượt xem | Dấu hiệu rõ, 10 tập | Tương quan hạng 0,68; có ngoại lệ (ep02) |
| Chuyện thế kỷ 20 giữ người tốt hơn chuyện phong kiến | Dấu hiệu, lẫn với đổi phong cách vẽ | Ở lại xem trung bình 70% so với 61% |
| Ảnh bìa ep06 không khiến người ta bấm | Khá chắc | 2.001 lần hiện, 1,3% bấm |
| Vì sao YouTube ngừng đưa ra | **Chưa biết** | Nhiều kênh cùng tả từ 2/12/2026, YouTube chưa thừa nhận |

Không viết dòng "dấu hiệu" thành quy luật khi báo cáo hay giải thích cho chủ kênh (`STUDIO_RULES.md` mục 6.2).

### 6.2. Lúc đăng Short

Thay cho nhịp "mỗi ngày 1 Short" ở ô `channel.schedule` của `project.json` khi hai chỗ khác nhau.

1. **Chờ Short cũ nguội:** chỉ bật công khai Short mới khi lượt xem toàn kênh dưới khoảng **50 lượt/giờ trong ít nhất 3 giờ liền** (Studio → Thông tin chi tiết → Tổng quan → 48 giờ qua). Thường là 2–3 ngày sau một Short lên.
2. **Không bao giờ đăng hai Short trong một ngày.**
3. **Không hẹn lịch Short**, vì phải kiểm điều 1 ngay trước khi bật. Tải lên ở chế độ **Riêng tư**, chờ xử lý xong, kiểm điều 1 rồi tự bật Công khai. Sau đó để yên, không bật tắt lại.
4. Tập gắn ngày lễ mà kênh chưa nguội: nêu rủi ro, chủ kênh quyết.
5. Gói đăng G5 ghi điều kiện đăng theo mục này, không ghi ngày giờ cứng (trừ tập gắn ngày lễ).

### 6.3. Đề tài (G0)

Hai ý ngang nhau thì chọn **chuyện thế kỷ 20**. Tập phong kiến vẫn làm được, nhưng brief ghi một dòng vì sao đáng làm và so kết quả với mức 61%, không so với 70%.

### 6.4. Mười giây đầu của Short (G2, G3)

1. **Câu 1 gọi tên cụ thể người hoặc vật, kèm chuyện vừa hỏng hoặc trái khoáy.** Mẫu tốt: *"Hitler thi trượt mỹ thuật, những hai lần"* (73%), *"Xe tăng đi đầu kẹt cứng ở cổng Dinh Độc Lập"* (69%).
2. **Cấm ở câu 1:** "Ông…/Bà…/Anh…" khi chưa nói là ai (ep04: 56%, ep02: 61%); bảng xếp hạng, danh sách (ep10: 59%); trò đùa hay hình thức phải giải mã mới hiểu (ep21: 40%). Hình thức kể lạ đặt từ câu 2 trở đi.
3. **Câu 2 (khoảng giây 3–10) đi tiếp sự việc:** hành động, hậu quả hoặc câu hỏi kế tiếp. **Không mở câu 2 bằng năm, địa danh, quân số hay bối cảnh**; các chi tiết đó lùi xuống sau giây 10 hoặc hiện bằng chữ nhỏ trên hình.
4. Trong file kịch bản, dưới `Điểm neo`, ghi thêm hai dòng: **`Câu 1 — ai/cái gì + chuyện gì hỏng: …`** và **`Câu 2 — sự việc đi tiếp: …`**. Thiếu hoặc sai thì AI soát ghi lỗi nặng, sửa xong mới trình G2.

### 6.5. Câu đáng kể lại (G2, G4)

Mỗi Short có **một câu** người xem muốn kể cho bạn bè: ngắn, đứng một mình vẫn hiểu, đúng hồ sơ G1. Đặt ở 10 giây cuối, hình phải rõ nhất ở câu đó. Ghi trong kịch bản: **`Câu đáng kể lại: …`**. Không thay bằng lời xin chia sẻ, đăng ký.

### 6.6. Ảnh bìa video dài (G5)

1. Một chủ thể lớn, sáng, nhận ra ngay; chữ to tối đa 5 từ. Không dùng cảnh tối toàn khung, chữ nhỏ giữa khung, nhiều vật bé.
2. Trước khi trình: thu ảnh còn 320×180 và xem lại; không đọc được chữ hoặc không nhận ra chủ thể thì làm lại.
3. Sau khi đăng, đủ khoảng 500 lần hiện mà tỷ lệ bấm dưới 2% thì đề xuất đổi ảnh bìa.

### 6.7. Sau đăng: đọc số trước khi kết luận

1. Xem theo thứ tự: **lượt từ trang Shorts → Ở lại xem → đường giữ chân → chia sẻ**. Dưới 100 lượt từ trang Shorts thì **không kết luận nội dung dở** và không viết lại kịch bản vì lý do đó.
2. Mục tiêu để cải thiện, không phải ngưỡng của YouTube: ở lại xem **≥ 70%** (tập phong kiến ≥ 65%); thứ hạng giữ chân giây 5–8 **≥ 70**.
3. Không dùng tỷ lệ bấm ảnh bìa hay thời gian xem trung bình để chấm Short: số đầu không tính trang Shorts, số sau giảm tự nhiên khi video được đẩy rộng.
4. Video đứng: để yên, không xóa, không đăng lại đúng file cũ.
5. Mỗi Short mới: ghi vào *Nhật ký* tốc độ của kênh lúc đăng, kết quả sau 24 giờ và Ở lại xem. **Sau 5 Short mới, Claude tính lại mục 6.1 và mốc 50 lượt/giờ** rồi đề xuất giữ, sửa hay bỏ; chủ kênh quyết.

## 7. Chiều sâu và khác biệt

Chủ kênh đồng ý 2026-12-15: *"đồng ý, ghi 6 điều mới vào luật kênh đi"*, sau khi xem bản chẩn đoán `research/2026-12-15_chan-doan-va-de-xuat-luat.md`. Áp cho tập **bắt đầu viết kịch bản sau 2026-12-15**; không áp ngược cho ep30 và các tập đã có kịch bản. Đây là cách làm để thử, đánh giá ở điều 6.

1. **G1 — đọc đối thủ:** đọc lời thật (phụ đề) của ít nhất 3 video nhiều lượt nhất cùng đề tài; ghi họ mở bằng gì, đã kể gì, ta khác ở cảnh nào. Không có phụ đề thì ghi rõ "chưa đọc được".
2. **G2 — ba dòng trong kịch bản:** `Ý mang về: …` · `Vì sao: …` · `So sánh đời thường: …`. Không có so sánh đúng bản chất thì ghi "không dùng", không nặn ra. So sánh phải nghĩ mới hiểu thì không đặt ở câu 1 (mục 6.4).
3. **G2 — ba câu phản biện:** AI khác, không phải AI viết kịch bản, trả lời bằng câu cụ thể trong kịch bản. Kết luận Đạt / Sửa nhỏ / Làm lại; "Làm lại" thì chưa trình chủ kênh.
   - **Khác biệt:** người đã xem video của đối thủ còn lý do gì xem hết video này?
   - **Sức nặng:** một nhà nghiên cứu sẽ bắt bẻ câu nào đầu tiên, và nguồn có đỡ được không?
   - **Đáng gửi:** một bạn 16 tuổi sẽ kể lại bằng câu nào, và giây nào bạn ấy muốn lướt?
4. **G0 — một điều mới mỗi tập:** brief ghi `Điều mới đem thử: …` (cách mở, hình thức kể hoặc phong cách vẽ), chỉ một điều, để sau này biết cái gì có tác dụng.
5. **G5 — bình luận ghim:** một câu hỏi hai phe đều có lý, dựa vào chi tiết trong video. Không chia phe trên sự hy sinh, dân tộc, chính trị hiện nay.
6. **Đánh giá:** sau 5 Short áp mục này, so chia sẻ và bình luận trên 1.000 lượt xem với mức lúc quyết định (0,29 và 1,35) rồi đề xuất giữ, sửa hoặc bỏ; chủ kênh quyết.

## 8. Short mẹo kể chuyện — bài học ep42 (đang thử)

Chủ kênh yêu cầu 2026-12-20, sau khi ep42 (mẹo nhớ 10 món) lên 31,8 nghìn lượt rồi dừng: *"giữ lại những điểm tốt, lọc ra xem video gặp vấn đề ở đâu mà chưa thể bùng nổ tiếp từ đó ghi vào để làm các short khác tương tự"*. Áp cho **Short kể chuyện có mẹo** (khung đặt cược → thua → được chỉ mẹo → thắng, DNA `dna_kechuyen_phanthuong_cuolat_nhanh_short` hoặc tương tự), bắt đầu viết kịch bản từ 2026-12-20. Số liệu và lý do: `research/2026-12-20_bai-hoc-ep42-meo-nho.md`. Mới rút từ **một** video, nên đây là cách làm để thử, không phải quy luật (`STUDIO_RULES.md` 6.2).

**Điều đã biết:** ep42 giữ người xem tốt (Ở lại xem 71,6%, hạng giữ chân ≥ 71 suốt video). Nhưng người xem gần như không thích, không bình luận, không chia sẻ: 3,2 thích / 1.000 lượt (các Short trước: trung vị 9,3), 1 bình luận trên 31 nghìn lượt.

### 8.1. Giữ (G2, G3)

1. Câu 1 = **người trao + phần thưởng cụ thể + thử thách đo được**, hiểu được trong 3 giây ("Bố hứa thưởng xe đạp nếu… mười món… nghe một lần"). Khung 0 có đủ ba thứ đó.
2. Dồn một loạt tên/số thật nhanh ở giây 3–8 để người xem tự thử theo (ep42: hạng 72–75).
3. Thua sớm, trước giây 10, có chữ chốt (4/10, THUA).
4. Mẹo thể hiện bằng **hình đồ vật kỳ quặc, gần gũi** (chai nước mắm xem ti vi). Ở ep42, đoạn này kéo hạng giữ chân từ 73 lên 78.
5. Đọc nhanh ~5,5–6 âm tiết/giây, dài ~30 giây, cắt ~35–40 lần/phút.
6. Chữ "Chuyện minh họa" trên hình suốt phần truyện; số liệu nghiên cứu để ở mô tả.

### 8.2. Sửa (G2, G3)

1. **Người xem cùng chơi và tự thắng:** danh sách dùng để thắng phải là danh sách người xem đã nghe hoặc đã thấy đủ. Đặt đủ các món lên đường đi bằng hình, để cuối video người xem tự nhớ lại được. Không kể "bố đọc mười món mới" khi người xem không được nghe mười món đó.
2. **Làm trước, giảng sau:** ngay sau chữ thua là hình kỳ quặc đầu tiên. Tên mẹo và cách làm gói trong ≤ 1 câu ngắn. Không để lời giảng trừu tượng dài quá ~2 giây (ep42 giây 10–15: hạng tụt xuống 71, thấp nhất video).
3. **Cú lật ở 20% cuối**, ngoài chuyện thắng (vd nhân vật đố ngược người ra đề, người lớn thua). Khoảnh khắc thắng/lật dài ≥ 2 giây, nổi nhất về hình và tiếng (mục 0).
4. **Câu cuối mời người xem tự thử**, ≤ 2 giây, trả lời được bằng **một con số** (vd "Còn bạn, nhớ được mấy món?"). Khung cuối nối được về khung đầu để người xem xem lại và tự kiểm. Đây không phải lời xin thích, chia sẻ hay đăng ký; những lời đó vẫn cấm. Câu đáng kể lại (6.5) vẫn nằm trong 10 giây cuối, đứng trước câu mời.
5. **Một điều mới mỗi tập (7.4):** tập đầu áp mục này thử điều 1 + 4 (người xem cùng chơi). Cú lật (điều 3) thử ở tập sau, trừ khi chủ kênh chọn khác ở G0. Điều 2 là sửa chỗ yếu đã đo, áp luôn.

### 8.3. Đề tài và gói đăng (G0, G5)

1. G0 ghi một dòng **`Ai gửi cho ai: …`**. Ở ep42, nhóm xem nhiều nhất là nam 35–44 tuổi (vai người bố). Chọn mẹo mà bố mẹ muốn đố con, hoặc học sinh muốn đố bạn/bố mẹ.
2. Ưu tiên mẹo **người xem tự kiểm được ngay trong đầu** (ep41 mẹo phần trăm: 7,9 thích / 1.000, ep42: 3,2).
3. Bình luận ghim giữ đúng 7.5. Câu hỏi bằng con số nằm trong video (8.2.4), không thay bình luận ghim.

### 8.4. Đo và đánh giá

1. Đăng đúng 6.2. ep41 lên công khai lúc ep42 vẫn kéo hàng trăm lượt/giờ, trái 6.2. Không biết điều đó có ảnh hưởng tới đợt đẩy của ep42 không.
2. Ở mốc 48 giờ, ghi thêm **thích, bình luận, chia sẻ trên 1.000 lượt xem** vào *Nhật ký*. Mốc so sánh của ep42: 3,2 · 0,03 · 0. Trung vị các Short trước: thích 9,3 · bình luận 1,28.
3. Sau 3 Short áp mục này, Claude so lại rồi đề xuất giữ, sửa hoặc bỏ; chủ kênh quyết.
