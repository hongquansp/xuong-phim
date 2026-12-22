---
file: research
project_id: professor_oops
topic: Phân tích hình ảnh kênh mẫu @RicksClips3000
updated: 2026-12-06
produced_by: Antigravity (gemini-4-hydrogen-high, chế độ chỉ đọc) — Claude lưu và kiểm
status: tham khảo — chưa phải DNA chính thức (chưa qua G1)
---

> **Claude kiểm (2026-12-06):** đã đối chiếu các điểm về kênh mình với `characters/char_oops_trio_2d.md`, `project.json` và khuôn dựng của xưởng (AnimScene, BrollFullscreen, KineticText, `pipelines/cutout.py`, `sfx_cue`) — đúng. Trích dẫn đều ≤ 10 từ. **Một điểm cần đọc kỹ:** mục 11.2 cấm "nền 3D" — thực ra *phong cách nền 3D có ánh sáng* là kiểu phổ biến, không phải dấu nhận diện riêng của kênh mẫu; dấu nhận diện của họ là **khuôn nhân vật mặt trắng, thân viên nang, tay chân que** (mục 11.1). Có dùng kiểu nền này hay không là quyết định phong cách của chủ kênh — xem phương án ở file khảo sát chính [`2026-12-06_khao-sat-kenh-mau-ricksclips3000.md`](2026-12-06_khao-sat-kenh-mau-ricksclips3000.md) mục 5.
# Phân tích hình ảnh — kênh mẫu @RicksClips3000

> Khảo sát phong cách hình ảnh và nhịp dựng từ 3 video YouTube Shorts triệu view của kênh `@RicksClips3000`, làm tư liệu tham khảo trực quan cho dự án tiếng Anh [`professor_oops`](../project.json) (giữ nguyên bộ ba nhân vật và phong cách 2D phẳng nét đậm trong [`char_oops_trio_2d.md`](../characters/char_oops_trio_2d.md)).
>
> **3 video đã xem trực tiếp (`source.mp4`):**
> 1. `VS1Z_Q-Klt8` — *"The Ancient Jar That Warned an Empire"* (64,83 giây `(đo)`, 36.097.988 lượt xem `(đo)`)
> 2. `7xS87iActkU` — *"Why Perfect Railroads Don't Work"* (65,17 giây `(đo)`, 32.992.830 lượt xem `(đo)`)
> 3. `hdhggSABEws` — *"The Scientist's Insane Time Test"* (40,00 giây `(đo)`, 6.898.128 lượt xem `(đo)`)

---

## 1. Kiểu hình & ước lượng quy trình sản xuất

- **Kết hợp 2D + 3D (Hybrid 2D-in-3D):**
  - **Nhân vật:** Hoạt hình **2D phẳng** (dạng stickman/pill-body), đặt như các mặt phẳng/sprite trong không gian 3D (thỉnh thoảng có bóng đổ nhẹ tiếp xúc xuống sàn 3D).
  - **Bối cảnh & đạo cụ:** **Môi trường 3D hoàn toàn** (cung điện, hũ đồng 8 đầu rồng vàng, cầu thép, tàu hỏa, tháp rơi tự do, bãi đỗ xe, phòng điều khiển bên trong não), kết hợp một số cảnh đồ họa 2D phẳng cho sơ đồ kỹ thuật (bảng blueprint ở `hdhggSABEws` 20–23s `(ước lượng)`).
- **Đổ bóng & ánh sáng:**
  - Nhân vật 2D **phẳng hoàn toàn**, hầu như không đổ khối, chỉ đổi màu sắc toàn mảng khi biểu cảm đặc biệt (vd: mặt chuyển tím khi tức giận).
  - Nền 3D có **ánh sáng định hướng rõ** (nắng chiều cam vàng, ánh lửa bập bùng, phản chiếu kim loại trên thanh ray và đồng thau), hiệu ứng **phát sáng (glow)** khi thanh ray nóng rực hoặc màn hình LED nhấp nháy, và **xóa phông theo chiều sâu (Depth of Field — DOF)** rất mạnh ở các cú cận cảnh.
- **Độ dày nét viền & chất liệu:**
  - Nhân vật có viền đen đều ở phần đầu tròn và thân (độ dày trung bình `(ước lượng)`), tay chân là nét que đen mảnh hơn viền đầu.
  - Bối cảnh 3D ở Video 1 và 2 gần như **không viền** với texture vật liệu rõ (gạch đá, sỏi đường ray, sọc địa tầng vách núi, gỗ, kim loại). Riêng Video 3 (`hdhggSABEws`) dùng shader viền đen kiểu truyện tranh (cel-outline) cho tháp cam, xe hơi, đồ vật 3D.
- **Mức chi tiết nền:** Trung bình đến cao (có kiến trúc, biển hiệu, quân lính lặp lại, xe cộ ở bãi đỗ), nhưng không gây rối mắt vì nhân vật đầu trắng luôn nổi bật nhờ xóa phông và tương phản sáng–tối.
- **Hoạt hình thật hay ảnh AI tĩnh + pan/zoom?**
  - **Không phải ảnh AI tĩnh + pan/zoom.** Đây là **hoạt hình dàn dựng trong không gian 3D thực thụ** (camera bay lượn tự do 3 chiều: chui vào bên trong hũ đồng, lao từ đỉnh tháp xuống, lướt dọc cầu đường sắt) kết hợp hoạt họa nhân vật 2D kiểu **pose-to-pose / limited animation** (đổi biểu cảm mắt/miệng, gật đầu, rung người, cưa ray, lật tập giấy). Nhân vật **không có khẩu hình (lip-sync) chi tiết theo từng âm tiết**, chỉ mở/đóng hoặc nhăn miệng theo biểu cảm tổng thể.
- **Ước lượng cách sản xuất:** Nhiều khả năng dựng bằng **Blender (kết hợp Grease Pencil / sprite 2D trong cảnh 3D)** hoặc **game engine / After Effects 3D**, dùng thư viện asset 3D dựng sẵn kết hợp shader cách điệu, sau đó cắt dựng nhanh và thêm hiệu ứng chuyển cảnh + phụ đề.

---

## 2. Nhân vật

- **Tỉ lệ cơ thể:** Đầu tròn màu trắng chiếm tỉ lệ lớn, tổng chiều cao nhân vật khoảng **2–2,5 đầu `(ước lượng)`**; thân hình viên nang/hình trụ đơn giản (không cổ); tay chân là **nét que đen mảnh (noodle limbs)** không vẽ khớp hay ngón tay rõ (bàn tay chỉ là chấm tròn nhỏ).
- **Khuôn mặt:** Toàn bộ nhân vật thuộc mọi thời đại và chủng tộc đều có khuôn mặt **trắng trơn (`#FFFFFF`)**, **không mũi**, **không tai** (chỉ phân biệt qua tóc, ria mép, mũ và trang phục). Mắt là 2 hình tròn/bầu dục trắng–đen, lông mày 2 vạch đen ngắn rất linh hoạt. Miệng bình thường là 1 nét gạch ngắn; khi hoảng hốt hoặc la hét thì mở to hình bầu dục/chữ nhật kèm hàm răng trắng chia ô.
- **Biểu cảm:** Cực kỳ phóng đại kiểu meme để tạo hài ngay lập tức dù không có lip-sync — mắt trợn tròn đồng tử thu nhỏ, mặt tím ngắt kèm 2 cụm khói bốc ra từ tai (`7xS87iActkU`), giọt mồ hôi vector văng ra khi rơi (`hdhggSABEws`), mắt xoắn ốc khi chóng mặt, ngã ngửa ghế cười phá lên (`VS1Z_Q-Klt8`). Kênh còn nhân cách hóa cả cơ quan nội tạng (bộ não hồng đội mũ ngồi bàn làm việc, nhân vật tế bào bấm nút khẩn cấp).
- **Lặp lại giữa các video & linh vật nhận diện:**
  - Nhân vật **không lặp lại theo tên hay vai cố định** giữa các tập (mỗi video là một bộ nhân vật mới theo câu chuyện).
  - **Không có linh vật riêng** dẫn chuyện. Chính **khuôn mặt trắng tròn + thân viên nang + tay chân que** là "bộ đồng phục nhận diện" (signature rig) của cả kênh.

---

## 3. Bảng màu

- **Màu chủ đạo & tương phản:** Độ bão hòa cao, màu tươi và tách lớp rõ. Mặt nhân vật **trắng tinh** kết hợp trang phục đơn sắc (xanh coban, xanh ngọc, vàng mù tạt, cam sáng, áo blouse trắng) luôn bật lên trước nền 3D.
- **Màu theo cảm xúc & diễn biến:**
  - **Tự phụ / chế giễu / giàu sang:** Tông ấm, vàng kim rực rỡ (ngai vàng, túi tiền `$`, tiệc tùng cung đình).
  - **Tức giận / báo động:** Mặt ông chủ chuyển **tím sẫm** bốc khói trắng (`7xS87iActkU`), nút **đỏ rực** ghi chữ `"PANIC"` (trích để phân tích — không dùng lại), đèn LED đỏ nhấp nháy.
  - **Bị ruồng bỏ / nguy cơ rình rập:** Tông **xanh lam tối lạnh** ban đêm dưới ánh trăng tròn (`VS1Z_Q-Klt8`).
  - **Biến đổi vật lý / thảm họa:** Thanh ray đổi từ **tím lạnh → hồng → cam → vàng trắng chói lòa** để người xem nhìn thấy sức nóng (`7xS87iActkU`); cảnh sụp đổ và cháy nổ dùng cam cháy, nâu khói và tia nứt phát sáng dưới lòng đất (`VS1Z_Q-Klt8`, `7xS87iActkU`).

---

## 4. Khung hình & chuyển động máy

- **Cỡ cảnh hay dùng:**
  - **Cận / Trung cận:** Chiếm đa số ở 3 giây đầu và các điểm nhấn cơ chế (đầu rồng ngậm bi, đồng hồ LED trên cổ tay, mặt kỹ sư cưa ray).
  - **Trung cảnh:** Cho cảnh đối thoại, tranh cãi và thao tác (2 người đứng đối diện, nhóm 5 người tham gia thí nghiệm).
  - **Viễn cảnh / Góc cao (High-angle / Bird's-eye):** Tạo choáng ngợp quy mô (hàng nghìn quân lính trước cung điện ở `VS1Z_Q-Klt8`, hẻm núi sâu không thấy đáy ở `7xS87iActkU`, góc nhìn từ đỉnh tháp lao xuống bãi đỗ xe ở `hdhggSABEws`).
- **Pan / Zoom / Chuyển động máy:** Camera di chuyển **gần như liên tục 100% thời lượng `(ước lượng)`**. Dùng mạnh kỹ thuật camera 3D bay lượn (fly-through), quay vòng quanh chủ thể (orbit), đẩy máy nhanh (dolly-in) và quét ngang tốc độ cao kèm nhòe chuyển động (**whip-pan + motion blur**) để nối cảnh mượt.
- **Mức chuyển động trong cảnh:** Cao. Ngay cả trong các cú máy dài (5–13 giây `(đo)`), bên trong khung hình luôn có **ít nhất 2 lớp chuyển động đồng thời `(ước lượng)`**: camera di chuyển + vật thể chuyển động (khói tàu, chim bay cạnh người rơi, quả bi rơi, xấp giấy lật phạch phạch).
- **Cách dẫn mắt:** Chủ thể luôn đặt trong vùng **giữa đến 1/3 trên** của khung dọc 9:16 (tránh dải 20% đáy bị phụ đề và nút YouTube che). Tận dụng **đường dẫn phối cảnh** (đường ray chạy thẳng tới chân trời, thảm đỏ giữa hàng quân, đường nứt dọc chính giữa khung) và **DOF xóa phông** để ép mắt nhìn đúng điểm cần xem.

---

## 5. Minh họa phần giải thích

Kênh `@RicksClips3000` **không dùng cảnh nhân vật đứng giảng suông**; mọi cơ chế khoa học đều được chuyển thành vật thể/thí nghiệm nhìn thấy được:
- **Cắt lớp X-ray (Cutaway):** Bóc vỏ ngoài chiếc bình đồng (`VS1Z_Q-Klt8`, ~48–56s `(ước lượng)`), cho camera bay vào bên trong để lộ quả lắc nặng và 8 thanh truyền lực nối tới đầu rồng — giải thích ngay nguyên lý địa chấn kế mà không cần sơ đồ chữ. Tương tự ở ~62–64s `(ước lượng)`, cắt dọc lớp địa chất dưới thành phố để chỉ rõ tâm chấn nằm ngay bên dưới.
- **Mã hóa màu cho đại lượng vô hình:** Sự giãn nở nhiệt của thép (`7xS87iActkU`, ~38–57s `(ước lượng)`) được tô bằng **dải màu nhiệt (tím → hồng → cam → vàng rực)** trực tiếp trên thanh ray, đi kèm **thước cặp (caliper)** kẹp đồng xu rồi đến tờ giấy, đặt cạnh hộp **nhiệt kế + lịch lật tháng**.
- **Bản vẽ kỹ thuật (Blueprint) + vòng phóng đại:** Chuyển hẳn sang nền xanh dương bản vẽ kỹ thuật ở `hdhggSABEws` (~20–23s `(ước lượng)`) với vòng tròn phóng đại `DETAIL A` soi thẳng vào màn hình số nhấp nháy.
- **Ẩn dụ vật lý hài hước:** Cơ chế não ghi nhớ nhiều chi tiết hơn khi sợ hãi (`hdhggSABEws`, ~7–10s và 32–38s `(ước lượng)`) được biến thành **bộ não bấm nút khẩn cấp**, máy in phun ra chồng giấy dày cộp so với 1 tờ ngày thường, rồi nhân vật lật xấp giấy như **sách lật (flipbook)** để giải thích hiệu ứng quay chậm trong ký ức.

---

## 6. Chữ trên màn hình & phụ đề

- **Phụ đề:** Có phụ đề **liên tục suốt video**.
- **Vị trí:** Vùng **1/3 dưới khung hình** (khoảng 70–75% từ đỉnh xuống `(ước lượng)`), nằm gọn trên vùng giao diện YouTube Shorts.
- **Phong cách chữ:** Font sans-serif **siêu đậm (ExtraBold/Black)**, viết chữ thường theo ngữ pháp (mixed case), màu **trắng tinh + viền đen dày + bóng đổ nhẹ**.
- **Số từ mỗi cụm:** **1–3 từ/nhịp `(ước lượng)`**, bật nhảy đồng bộ rất sát tốc độ giọng nói (dạng kinetic word-by-word/short-phrase).
- **Tô màu từ khóa:** **Không tô màu từ khóa** trong phụ đề; toàn bộ phụ đề giữ một màu trắng viền đen đồng nhất (dùng nhịp nhảy nhanh của từng cụm 1–2 chữ để tạo nhấn mạnh thay cho đổi màu).
- **Thẻ tiêu đề đầu video:** **Không có** thẻ tiêu đề (`hook_title`) ở khung 0. Video vào thẳng cảnh hành động cùng phụ đề nhỏ.
- **Chữ nội tại trong cảnh (Diegetic text):** Rất chuộng đặt chữ tiếng Anh ngắn ngay trên đạo cụ/bảng hiệu (tên báo `"The Clickety Clack Line"` (trích để phân tích — không dùng lại), lịch tháng, tháp `"FREEFALL"`, bảng `"CRASH SURVIVORS"`, thiết bị `"CHRONO-2"`, nút `"PANIC"`, tờ giấy `"NORMAL TUESDAY"` (trích để phân tích — không dùng lại)) để thay thế lời dẫn giải dài.

---

## 7. Âm thanh & giọng đọc

- **Nhạc nền:** Có nhạc nền nhẹ chạy xuyên suốt ở mức âm lượng nền (không át giọng), đổi sắc thái theo không khí từng câu chuyện (huyền bí/kịch tính nhẹ ở Video 1; nhịp phiêu lưu rộn ràng ở Video 2; nhịp điện tử/hồi hộp nhẹ ở Video 3).
- **SFX (Hiệu ứng âm thanh):** Mật độ **trung bình–cao `(ước lượng)`**, bám sát mọi chuyển động quan trọng: tiếng gió `whoosh` khi chuyển cảnh/whip-pan, tiếng lạch cạch cơ khí, tiếng cưa kim loại, tiếng còi tàu và tiếng `clack-clack` trên khe ray, tiếng kim loại rên dưới nắng, tiếng nổ lớn, tiếng lật giấy xoành xoạch, tiếng đám đông cười ồ.
- **Khoảng lặng:** Cả 3 video đều có `silence_ratio: 0.0` `(đo)` trong `mechanical_summary.json` — giọng nói nối rất khít, chỉ chừa khe cực ngắn (< 0,2 giây `(ước lượng)`) cho SFX hoặc câu thoại cao trào.
- **Hồ sơ giọng đọc (`voice_profile`):**
  - **Cấu trúc vai:** **1 người dẫn nam duy nhất** kể chuyện ngôi thứ ba, kiêm luôn **giả giọng nhẹ** cho các câu thoại ngắn của nhân vật (như câu quát `"You're wrecking my railroad."` hoặc câu trêu `"Hey, it's the toy guy."` — *trích để phân tích, không dùng lại*), không dùng diễn viên lồng tiếng riêng cho từng nhân vật.
  - **Đặc điểm:** **Nam giới**, khoảng **25–35 tuổi `(ước lượng)`**, giọng **tiếng Anh Mỹ (en-US)**, âm vực **trung–ấm, rõ chữ**, tốc độ **nhanh đều và dứt khoát**: đo theo phụ đề tự động là **3,61 đơn vị/giây `(đo)`** (`7xS87iActkU`) và **3,60 đơn vị/giây `(đo)`** (`hdhggSABEws`).
  - **Năng lượng & cảm xúc:** Năng lượng **cao, hào hứng, giàu tính kể chuyện**, nhấn rõ động từ hành động và chi tiết bất ngờ. Nghe như **giọng người thật thu âm chuyên nghiệp** (biến thiên ngữ điệu tự nhiên khi chuyển giữa lời kể và lời thoại nhân vật). *(Không đề xuất nhân bản giọng của kênh mẫu.)*

---

## 8. Phân tích 3 giây đầu & khung hình cuối

### 3 giây đầu của từng video

| Video | Beat (giây) | Hình ảnh & chuyển động | Chức năng & lý do giữ mắt |
|---|---|---|---|
| **1. `VS1Z_Q-Klt8`** *(Ancient Jar)* | **0,0–0,8s** *(cắt tại 0,77s `(đo)`)* | Trung cảnh: nhà phát minh đặt quả cầu đồng vào miệng rồng vàng trên chiếc bình xám lớn, con cóc há miệng bên dưới; camera đẩy nhẹ. | Hành động tay đưa vật lạ vào miệng rồng ngay khung 0 tạo câu hỏi tức thì: *"Anh ta bỏ bi vào con rồng này để làm gì?"* |
| | **0,8–2,2s** *(cắt tại 2,20s `(đo)`)* | **Cận cảnh** đầu rồng vàng 3D ngậm chặt quả bi đồng, ánh lửa bập bùng phía sau. | Đổi cỡ cảnh đột ngột sang cận chi tiết kim loại + ánh lửa giúp tăng tò mò về cơ chế vật lý. |
| | **2,2–3,1s** *(cắt tại 3,07s `(đo)`)* | Góc qua vai chiếc bình nhìn thẳng vào Hoàng đế ngồi ngai vàng và 2 lính gác mặt nghi ngờ. | Thiết lập mâu thuẫn quyền lực ngay trong 3 giây đầu (*nhà phát minh vs hoàng đế*). |
| **2. `7xS87iActkU`** *(Railroads)* | **0,0–1,8s** *(cắt tại 1,83s `(đo)`)* | Trung cảnh nghiêng: kỹ sư trẻ đang **cưa khe hở thanh ray**, phía sau có **đầu máy xe lửa bật đèn pha lao thẳng tới**. | Nghịch lý & nguy hiểm tức thì (*tại sao lại tự phá đường ray khi tàu đang chạy tới?*). |
| | **1,8–2,6s** *(cắt tại 2,63s `(đo)`)* | Whip-pan cực nhanh sang góc cận người kỹ sư đứng bên khe hở ray. | Tạo nhịp gấp gáp bằng nhòe chuyển động, khóa sự chú ý vào chi tiết "khe hở". |
| | **2,6–3,6s** *(cắt tại 3,57s `(đo)`)* | Góc rộng dọc đường ray cạnh vách núi đỏ rực, camera lướt nhanh về phía trước. | Mở rộng quy mô câu chuyện ("cứ mỗi 39 feet lại cắt một khe"). |
| **3. `hdhggSABEws`** *(Time Test)* | **0,0–0,6s** *(cắt tại 0,60s `(đo)`)* | Góc cao trên đỉnh tháp: nhà khoa học áo blouse **đẩy thẳng người tình nguyện rơi khỏi mép tháp**, mặt nạn nhân hét hoảng loạn. | Cú sốc hành động trực diện ngay 0,6 giây đầu — không thể không dừng mắt khi thấy người bị đẩy khỏi tháp cao. |
| | **0,6–1,2s** *(cắt tại 1,17s `(đo)`)* | Cắt góc nghiêng kịch tính ngay lúc nạn nhân tuột khỏi sàn tháp, mũ đỏ rơi ra, bãi xe phía dưới sâu hun hút. | Tăng cảm giác rơi tự do (chóng mặt) bằng phối cảnh độ cao. |
| | **1,2–6,7s** *(cắt tại 6,70s `(đo)`)* | Camera lao rơi cùng nạn nhân suốt 5,5s `(đo)`, có chim bồ câu bay ngang qua và 4 giọt mồ hôi văng ra. | Duy trì chuyển động liên tục trong khi giọng đọc đặt xong câu hỏi khoa học cốt lõi. |

### Khung hình cuối & vòng lặp

- **`VS1Z_Q-Klt8` (64,83s `(đo)`):** Kết thúc ở cảnh **cắt lớp địa chất nứt đôi phát sáng dưới thành phố sụp đổ** (từ 54,97s `(đo)` tới hết). Không có thẻ outro, không có câu kêu gọi Subscribe/Follow, không tạo vòng lặp về khung 0 — kết dứt khoát ngay khi giải thích xong câu trả lời.
- **`7xS87iActkU` (65,17s `(đo)`):** Sau cảnh cầu sập và vụ nổ lớn, ở giây `64,23s` `(đo)` cắt sang **1 beat phản ứng cuối (~0,9s `(đo)`)**: cận mặt anh kỹ sư trẻ trợn tròn mắt há hốc mồm trước đám khói nổ cam. Kết cực gọn bằng reaction shot hài/sốc, không outro thừa, không vòng lặp thoại.
- **`hdhggSABEws` (40,00s `(đo)`):** Ở giây `39,30s` `(đo)` cắt thẳng về **cảnh nhà khoa học đẩy người đội mũ đỏ trên đỉnh tháp** (vẽ theo nét 2D phẳng hơn cảnh mở đầu). Tạo **vòng lặp hình ảnh (visual callback/loop)** quay lại đúng tình huống mở bài.

---

## 9. Nhịp độ (từ `mechanical_summary.json`)

| Chỉ số *(từ `mechanical_summary.json`)* | `VS1Z_Q-Klt8` *(64,83s)* | `7xS87iActkU` *(65,17s)* | `hdhggSABEws` *(40,00s)* |
|---|---|---|---|
| **Số cảnh `(đo)`** | 13 | 27 | 11 |
| **Độ dài cảnh TB / Trung vị `(đo)`** | 4,99s / 1,73s | 2,41s / 1,57s | 3,64s / 3,40s |
| **Tốc độ cắt toàn bài `(đo)`** | 11,1 lần/phút | 23,9 lần/phút | 15,0 lần/phút |
| **Hook 15s đầu `(đo)`** | 24,0 lần/phút | 20,0 lần/phút | 20,0 lần/phút |
| **0–5% `(đo)`** | 55,5 lần/phút | 36,8 lần/phút | 60,0 lần/phút |
| **5–25% `(đo)`** | 13,9 lần/phút | 13,8 lần/phút | 15,0 lần/phút |
| **25–50% `(đo)`** | 11,1 lần/phút | **36,8 lần/phút** | **6,0 lần/phút** |
| **50–75% `(đo)`** | 7,4 lần/phút | 22,1 lần/phút | 12,0 lần/phút |
| **75–95% `(đo)`** | 4,6 lần/phút | 18,4 lần/phút | 15,0 lần/phút |
| **95–100% `(đo)`** | 0,0 lần/phút | 18,4 lần/phút | 30,0 lần/phút |
| **Loudness `(đo)`** | -14,0 LUFS | -14,0 LUFS | -15,1 LUFS |

**Nhận xét nhịp nhanh/chậm & chu kỳ re-hook:**
1. **3 giây đầu luôn là đỉnh tốc độ cắt cứng:** Đoạn 0–5% đạt **36,8–60,0 lần cắt/phút `(đo)`** — tức **2–3 lần đổi khung hình trong ~3,5 giây đầu tiên**.
2. **Cách giữ nhịp ở phần thân (25–75%):**
   - `7xS87iActkU` đẩy đỉnh cắt thứ hai ở **25–50% (36,8 lần/phút `(đo)`)** khi kể cuộc đua giữa 2 công ty và báo chí chế giễu — dùng hàng loạt shot < 1,5 giây `(đo)` để tạo cảm giác dồn dập.
   - Ngược lại, `VS1Z_Q-Klt8` và `hdhggSABEws` chủ động **giảm cắt cứng** ở giữa bài (7,4 và 6,0 lần/phút `(đo)`) khi cần giải thích sơ đồ blueprint hoặc cho camera 3D bay một mạch 13 giây quanh bình rồng, nhưng **thay thế bằng chuyển động camera/vật thể liên tục** nên không bị chững.
3. **Chu kỳ re-hook:** Cứ mỗi **3–6 giây `(ước lượng)`**, nếu không có một cú cắt sang bối cảnh mới, video luôn tạo một biến đổi thị giác rõ (đổi màu thanh ray, xoay góc vào bên trong chiếc bình, mặt nhân vật đổi tím bốc khói, trang báo hiện ra).

---

## 10. Áp dụng cho kênh Professor Oops (quy tắc hành động & cách làm bằng công cụ xưởng)

Dựa trên hồ sơ [`project.json`](../project.json), [`rules.md`](../rules.md), kinh thánh nhân vật [`char_oops_trio_2d.md`](../characters/char_oops_trio_2d.md) và luật kiểu phim [`formats/short_giai_thich/rules.md`](../../../formats/short_giai_thich/rules.md), dưới đây là **10 quy tắc cụ thể, đo được** để tái tạo sức hút của `@RicksClips3000` **bằng phong cách 2D phẳng nét đậm và công cụ sẵn có của xưởng**:

1. **Khung 0 vào thẳng hành động gây tò mò — bỏ thẻ tiêu đề đầu (`hook_title`):**
   - *Đo:* `0,0 giây` là cảnh sự cố/hành động đang diễn ra (vd: Thầy Oops lỡ chạm tay vào thí nghiệm/bấm máy Chrono-Clicker), **0 dùng** hộp chữ headline che hình ở 0–3 giây đầu.
   - *Cách làm:* Dùng khuôn `anim_scene` (hoặc `broll_fullscreen`) kèm phụ đề `KineticText` bật từ âm tiết đầu tiên.
2. **Trong 3,0 giây đầu phải có tối thiểu 2–3 beat hình ảnh (đổi góc/cảnh mỗi ≤ 1,5 giây `(ước lượng)`):**
   - *Đo:* Beat 1 (0–1,0s `(ước lượng)`) hành động gây họa; Beat 2 (1,0–2,0s) cận cảnh vật thể/mặt hoảng; Beat 3 (2,0–3,0s) phản ứng của Mia/Leo hoặc nhân vật lịch sử.
   - *Cách làm:* Kết hợp 1 ảnh nền Nano Banana 2 + thay đổi tư thế/biểu cảm tách lớp `R2_expressions` bằng `enter/exit: none` trong `anim_scene` (đỡ tốn credit vẽ nhiều ảnh nền mà vẫn đổi hình giật gân trong 0–3s).
3. **Trọn ý gây tò mò bằng giọng nói trong ≤ 2,5 giây `(ước lượng)` (chậm nhất 3,0s theo luật xưởng):**
   - *Đo:* Câu mở đầu của Professor Oops nêu thẳng hành động/hệ quả kỳ lạ, không chào hỏi, không giới thiệu tên mình ở 0–3s; kiểm bằng `audio_timing.json` tại chốt G3.
4. **Duy trì nhịp cắt/chuyển động tương đương 18–24 lần/phút `(ước lượng)` ở phần thân (trung vị ~1,5–2,5s):**
   - *Đo:* Không để bất kỳ cảnh tĩnh nào đứng yên quá **2,5–3,0 giây `(ước lượng)`**. Nếu một câu thoại giải thích dài 4–5 giây, phải chèn ít nhất **1 lần đổi góc zoom/pan ≥ 10% khung `(ước lượng)`** hoặc **đổi tư thế/hiệu ứng** ở giữa câu.
   - *Cách làm:* `anim_scene` dùng hiệu ứng `nhún khi nói`, đường di chuyển nhân vật, rung/chớp sáng/vệt tốc độ sẵn có trong Remotion, hoặc `broll_fullscreen` kết hợp `slow_zoom_in`/`pan`.
5. **Mỗi tập bắt buộc có ít nhất 1 cảnh "Cắt lớp 2D / Sơ đồ nguyên lý" (3–5 giây `(ước lượng)`):**
   - *Đo:* ≥ 1 cảnh trực quan hóa cơ chế khoa học (cắt lớp thiết bị, sơ đồ mũi tên chỉ lực/nhiệt, vòng tròn phóng đại chi tiết, dải màu nóng–lạnh) thay cho cảnh nhân vật đứng nói miệng.
   - *Cách làm:* Vẽ ảnh cắt lớp hoặc bảng blueprint 2D phẳng nét đậm bằng **Nano Banana 2** (chú thích chữ do Remotion vẽ đè để không sai chữ tiếng Anh).
6. **Dùng "chữ nội tại" (Diegetic Text ≤ 4 từ `(ước lượng)`) trên đạo cụ để thay câu dẫn giải:**
   - *Đo:* Các mốc thời gian (lịch tháng, đồng hồ), mức độ (bảng tên, biển báo, nút bấm) đưa thẳng lên đồ vật trong khung thay vì thêm câu thuyết minh phụ; tối đa **≤ 4 từ mỗi nhãn**.
   - *Cách làm:* Vẽ bảng/biển trống bằng Nano Banana 2, dùng Remotion gắn text font đậm chuẩn xác lên vị trí biển.
7. **Phụ đề 1–3 từ/nhịp ở vùng 1/3 dưới, font siêu đậm dễ đọc, không lạm dụng tô màu lòe loẹt:**
   - *Đo:* `KineticText` hiển thị **1–3 từ mỗi cụm `(ước lượng)`**, đặt phía trên vùng an toàn **20% đáy** (theo luật Shorts), font sans-serif dày có viền đen đậm; giữ màu trắng đồng nhất cho phần dẫn chuyện của Thầy Oops và chỉ gắn nhãn/màu nhẹ phân biệt khi Mia hoặc Leo chen lời (theo `rules.md` mục 3).
8. **Tăng tốc cắt đối đáp / phản ứng lên 25–35 lần/phút `(ước lượng)` ở đoạn xung đột hoặc trước thảm họa:**
   - *Đo:* Xen kẽ các shot phản ứng ngắn **0,8–1,5 giây `(ước lượng)`** (Thầy cười trừ → Mia ôm mặt/cầm sổ kiểm chứng → Leo tò mò sờ đồ vật → Vật thí nghiệm bốc khói).
   - *Cách làm:* Tận dụng triệt để bộ biểu cảm `R2_expressions` tách nền magenta bằng `pipelines/cutout.py` trên nhiều nền cảnh khác nhau trong `anim_scene`.
9. **Dùng có chọn lọc 1–2 clip ngắn Veo/Flow (2–4 giây `(ước lượng)`) cho các cảnh hiệu ứng vật lý quy mô lớn:**
   - *Đo:* Tối đa **1–2 clip/Short** cho cảnh máy móc vận hành phức tạp, sập đổ, cháy nổ, khói cuộn hoặc cổng thời gian (những cảnh không cần cận mặt chi tiết nhân vật để tránh biến dạng nét bộ ba Oops–Mia–Leo).
   - *Cách làm:* Tạo ảnh khung đầu bằng Nano Banana 2 (`STYLE_ANCHOR`) rồi đưa vào **Veo/Flow** làm `image-to-video`, chèn qua `broll_fullscreen` trong Remotion.
10. **Giữ `silence_ratio ≈ 0` và chèn SFX ở ≥ 60% điểm cắt/đổi biểu cảm `(ước lượng)`:**
    - *Đo:* Ghép các khối thoại của Thầy – Mia – Leo sát nhau với khoảng hở **0,10–0,20 giây `(ước lượng)`** khi chạy `audio_sync.py`; gắn **1 SFX** (pop, whoosh, boing, tiếng nút bấm Chrono-Clicker, tiếng kính vỡ/khói xì) tại mỗi cú cắt nhanh hoặc đổi tư thế. Điều này bù đắp trực tiếp cho hạn chế không có camera 3D bay lượn liên tục như kênh mẫu.
11. **Kết thúc ở mốc ~58–65 giây `(ước lượng)` ngay tại punchline / visual callback, bỏ outro kéo dài:**
    - *Đo:* Kết trong **≤ 2,0 giây cuối `(ước lượng)`** bằng một câu chọc cười/kiểm chứng sự thật của Mia hoặc cảnh hậu quả quay về tình huống đầu, gắn câu CTA của kênh gọn ở 1–1,5s cuối hoặc trong caption — **không** giữ màn hình outro tĩnh > 2 giây.

---

## 11. Danh sách KHÔNG được sao chép (`do_not_copy`)

1. **Tạo hình stickman mặt trắng giấy – tay chân que:** Tuyệt đối không sao chép khuôn đầu tròn trắng trơn `#FFFFFF`, không mũi, thân viên nang và tay chân nét que đen mảnh của `@RicksClips3000` (giữ đúng thiết kế da có màu, mũi nút tròn, tay chân ống tròn 4 ngón trong [`char_oops_trio_2d.md`](../characters/char_oops_trio_2d.md)).
2. **Nền 3D Blender/Unreal tả chất liệu & ánh sáng chân thực:** Không làm bối cảnh 3D có texture gạch đá, sỏi đất, kim loại bóng hay cel-3D giống kênh mẫu; phải giữ phong cách **2D phẳng nét đậm, 1 lớp bóng nhẹ, nền nhạt hơn nhân vật 1 bậc**.
3. **Cấu trúc "1 người dẫn vô hình đóng mọi vai" & bỏ nhân vật cố định:** Kênh mẫu dùng nhân vật thay mới 100% mỗi tập và một narrator kể ngôi thứ ba. `professor_oops` phải giữ bộ ba xuyên suốt (Thầy Oops, Mia, Leo) và mô hình **nhiều vai — mỗi vai một giọng riêng** như [`rules.md`](../rules.md) đã chốt.
4. **Giọng đọc / bản sắc âm thanh của người dẫn `@RicksClips3000`:** Không tìm cách bắt chước hay nhân bản chất giọng cụ thể của kênh mẫu; chọn cấu hình giọng ElevenLabs riêng cho từng vai trong bộ ba.
5. **Kịch bản, phép ẩn dụ và đạo cụ đặc trưng của 3 video mẫu:** Không sao chép câu chuyện bình rồng–cóc của Trương Hành, câu chuyện `"The Clickety Clack Line"` (trích để phân tích — không dùng lại), hay thí nghiệm rơi tự do từ tháp `"FREEFALL"` với máy `"CHRONO-2"` và bộ não bấm nút `"PANIC"` (trích để phân tích — không dùng lại).
6. **Kiểu phụ đề đơn sắc hoàn toàn không phân biệt người nói:** Dù học cách ngắt cụm 1–3 từ/nhịp ở 1/3 dưới, `professor_oops` cần giữ cách phân biệt vai nói (Thầy, Mia, Leo) cho phù hợp phim hoạt hình đối đáp nhiều nhân vật.

---

## Thông tin phân tích & Giới hạn

- **Model thực hiện:** Gemini 4 Hydrogen (High)
- **Dữ liệu đầu vào đã sử dụng:**
  - Đã **xem và nghe trực tiếp cả 3 file video `source.mp4`** (`VS1Z_Q-Klt8`, `7xS87iActkU`, `hdhggSABEws`).
  - Đã đối chiếu **12 ảnh keyframes** (3 khung đầu + khung cuối của từng video) để kiểm tra chi tiết nét vẽ, phụ đề, đổ bóng và khung kết.
  - Đã đọc **3 file `mechanical_summary.json`** (nguồn ưu tiên cho mọi số đo gắn nhãn `(đo)`) và **2 file `transcript.txt`** (`7xS87iActkU`, `hdhggSABEws`).
- **Giới hạn của phân tích:**
  - Video `VS1Z_Q-Klt8` không có file `transcript.txt` (`transcript_file: null`) và `speech.units_per_sec` là `null` trong `mechanical_summary.json`; nhận xét về giọng và tốc độ nói của video này dựa trên việc nghe trực tiếp file `source.mp4`.
  - Chỉ số `speech.units_per_sec` trong `mechanical_summary.json` của 2 video còn lại đếm theo khoảng trắng từ phụ đề tự động của YouTube, không phải âm tiết chuẩn tiếng Anh; đã giữ nguyên nhãn `(đo)` đúng theo file cơ học.
  - Chưa mở toàn bộ keyframes giữa bài của cả 3 video vì đã xem trực tiếp toàn bộ video `source.mp4`; một số mốc giây minh họa ở phần thân ghi `(ước lượng)` theo dấu thời gian xem video.
  - Không chạy lệnh shell (`studio.mjs`) trong phiên chỉ đọc này.

---

## Tóm tắt bàn giao

- **Đã làm:** Đọc [`STUDIO_RULES.md`](../../../STUDIO_RULES.md), [`formats/short_giai_thich/rules.md`](../../../formats/short_giai_thich/rules.md), [`_workflows/skills/01_clone_dna_extractor.md`](../../../_workflows/skills/01_clone_dna_extractor.md), [`STATUS.md`](../../../STATUS.md), hồ sơ dự án [`professor_oops`](../project.json), [`rules.md`](../rules.md), [`char_oops_trio_2d.md`](../characters/char_oops_trio_2d.md) và [`projects/professor_oops/STATUS.md`](../STATUS.md); xem trực tiếp 3 video `source.mp4`, kiểm 12 keyframes, đọc 3 `mechanical_summary.json` và 2 `transcript.txt`; hoàn thiện bài khảo sát hình ảnh theo đúng 11 mục yêu cầu và ranh giới đạo đức.
- **File:** Không tạo hay chỉnh sửa bất kỳ file nào (chế độ chỉ đọc — toàn bộ bài Markdown trả trực tiếp để Claude lưu thành `projects/professor_oops/research/2026-12-06_ricksclips3000_phan-tich-hinh.md`).
- **Giả định & còn dang dở:**
  - Giả định nhóm quy tắc áp dụng cho `professor_oops` ưu tiên quy trình dựng 2D tách lớp + Remotion (`anim_scene`, `broll_fullscreen`, `KineticText`, `cutout.py`) kết hợp ảnh tĩnh Nano Banana 2 và tối đa 1–2 clip Veo/Flow chọn lọc, thay vì dựng 3D như kênh mẫu.
  - Bước lưu file đích và kiểm tra lại đường dẫn/STATUS thuộc về Claude Code theo `[ĐIỀU PHỐI]`; chưa chạy lệnh shell trong phiên này.
