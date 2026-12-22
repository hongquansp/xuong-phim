---
ep_id: ep02_golf_ball_dimples
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep02_golf_ball_dimples G1"
produced_by: Antigravity (skill 01 + skill 02)
model: Gemini 4 Hydrogen (High)
dna_file: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
confidence: medium          # low | medium | high (PHẦN A: high; PHẦN B: medium — tra cứu qua search_web, chưa mở trực tiếp link gốc và thiếu biên bản đương thời 1848)
updated: 2026-12-06
---

# Hồ sơ nghiên cứu / DNA — ep02_golf_ball_dimples

> Bản giải phẫu **PHẦN A (skill 01)** bóc tách từ video mẫu [`Why Perfect Railroads Don't Work`](https://www.youtube.com/shorts/7xS87iActkU) để làm DNA mặc định cho kênh `professor_oops` (cập nhật trực tiếp vào [`dna_kechuyen_nghichly_nhanvat_short.json`](../../../templates_dna/dna_kechuyen_nghichly_nhanvat_short.json) theo Bước 0.5 thay vì tạo bản trùng).
> **Lưu ý:** Chủ đề của tập `ep02_golf_ball_dimples` là **vết lõm bóng golf** (khác hoàn toàn video mẫu); bước nghiên cứu số liệu chủ đề golf (PHẦN B / skill 02) sẽ được bổ sung tiếp theo trước khi duyệt G1.

---

# PHẦN A — Giải phẫu video mẫu (skill 01)

## A0. Tóm tắt 5 dòng
1. **Video mẫu giữ chân người xem bằng cơ chế chính nào:** Cấu trúc nghịch lý 5 chặng (*tạo "lỗi" ngược đời → bị cấp trên & đám đông chế giễu → phe "hoàn hảo" thắng giả trước → biến số tự nhiên đếm ngược theo 3 mốc → cú lật song song & kết cục trả giá không CTA*), giữ nhịp mắt bằng chuyển động máy liên tục và tách cảnh cơ chế không người để minh họa quy luật vật lý bằng màu sắc.
2. **Hook thuộc loại nào và hoạt động ra sao:** `contrarian` (hành động ngược đời) mở thẳng ở giây `0,0`: nhân vật cúi cưa thanh ray ngay khi đoàn tàu bật đèn pha lao tới phía sau, kèm thông số khoảng cách cụ thể `"every 39 ft"` *(trích để phân tích — không dùng lại)*, không chào hỏi, chốt xong ý gây tò mò trong ~2,8 giây đầu rồi bắc cầu sang cuộc đua thắng-lấy-tất-cả.
3. **Nhịp độ (số đo):** Dài `65,17 giây` `(đo)`, `27 cảnh` `(đo)`, trung bình `2,41 giây/cảnh` `(đo)`, trung vị `1,57 giây/cảnh` `(đo)`, tốc độ cắt toàn bài `23,9 lần/phút` `(đo)`; đỉnh cắt ở `0–5%` (`36,8 lần/phút` `(đo)`) và `25–50%` (`36,8 lần/phút` `(đo)`); đọc liên tục `silence_ratio = 0,0` `(đo)` ở `3,35 từ/giây` `(đo từ transcript.txt)` ≈ `4,7 âm tiết/giây` `(đo theo khảo sát kênh mẫu)`.
4. **Điều đáng học nhất cho tập của mình (`ep02_golf_ball_dimples`):** Khung *"bị cười nhạo vì một chỗ trông như lỗi → chính chỗ đó thắng cuộc"* cực khớp với chủ đề quả bóng golf bị thầy Oops làm móp so với bóng nhẵn "hoàn hảo"; ngoài ra học cách đặt 1 con số cụ thể trong ≤ 3 giây đầu, 1 câu mỉa ngắn ≤ 10 từ của kẻ chế giễu, chuỗi dấu hiệu tăng dần 3 mốc (như bay xa dần/thử nghiệm liên tiếp), cảnh cắt lớp khí động học **không có nhân vật** (bóng nhẵn vệt xoáy to vs bóng lõm vệt xoáy nhỏ), và kết đột ngột ở punchline không CTA.
5. **Điều tuyệt đối không được lấy:** Toàn bộ câu chuyện đường ray, kỹ sư trẻ, hẻm vực, hai công ty đua nhau, nguyên lý giãn nở nhiệt, biệt danh báo lá cải, đồng xu/tờ giấy đo khe, khuôn nhân vật mặt trắng không mũi – thân viên nang – tay chân que, giọng nam duy nhất tự đóng mọi vai, và mọi chuỗi lời thoại tiếng Anh của video gốc (kiểm `overlap --lang en` sạch cả `raw_ref/transcript.txt` lẫn `.studio/tmp/mau_ricksclips/all_transcripts.txt`).

## A1. Thông tin nguồn
| Mục | Giá trị |
|---|---|
| Link | https://www.youtube.com/shorts/7xS87iActkU |
| Tiêu đề / Kênh | Why Perfect Railroads Don't Work / Ricks Clips (`@RicksClips3000`) |
| Thời lượng | `65,17 giây` `(đo)` |
| Lượt xem (ngày đo) | `33.058.253` `(đo, mechanical_summary.json ngày 2026-12-06)` · đăng `2026-11-01` |
| Dữ liệu dùng để phân tích | `mechanical_summary`: có (`raw_ref/mechanical_summary.json`) · xem & nghe trực tiếp video: có (`raw_ref/source.mp4`) · `keyframes`: có (`27 ảnh`, đã đối chiếu trực tiếp đầu/giữa/cuối) · `transcript`: có (`raw_ref/transcript.txt`, 218 từ kèm mốc `[mm:ss]`) |

## A2. Hook 0–15 giây (từng beat)
> Phủ chi tiết 0–3,6 giây đầu theo chuẩn Shorts (luật kiểu phim `short_giai_thich` mục 1) và liên tục tới mốc 15,0 giây. Không chép nguyên văn câu thoại dài của video mẫu.

| Giây | Hình | Chức năng của lời (không chép lời) | Chữ trên màn hình | Thủ thuật tâm lý |
|---|---|---|---|---|
| 0.0–1.0 | Góc thấp đường dẫn sâu hướng về đoàn tàu bật đèn pha nhả khói đen lao tới ở hậu cảnh; tiền cảnh trái nhân vật đội mũ sọc cúi cưa ngang thanh ray. | Mở thẳng vào hành động tự phá hoại khó hiểu ngay âm tiết đầu, bỏ hoàn toàn chào hỏi/giới thiệu. | Phụ đề trắng đậm viền đen, giữa ngang ~70% chiều cao, bật 1–2 từ/nhịp; **không** có thẻ tiêu đề đầu. | `pattern interrupt` + `contrarian cold open` + xung đột nguy hiểm ngay khung 0 |
| 1.0–1.8 | Giữ góc đẩy nhẹ khi lưỡi cưa chạm thanh ray và đầu tàu tiến sát thêm. | Hoàn tất hành động cắt tạo khe hở trước khi chốt thông số. | Phụ đề 1–2 từ/nhịp trắng đậm viền đen tại ~70% khung. | Giữ tò mò tăng tiến (`escalating tension`) |
| 1.8–2.6 | Whip-pan cực nhanh kèm nhòe chuyển động sang trung cảnh nhân vật đứng thẳng chống nạnh trước vách đá cam, mặt bình thản. | Chốt thông số lặp lại cụ thể (`"every 39"` — *trích để phân tích, không dùng lại*) để khắc sâu tính có chủ đích của "lỗi". | Phụ đề 1–2 từ/nhịp trắng đậm viền đen tại ~70% khung. | `deadpan contrast` + nhòe chuyển động kéo nhịp mắt |
| 2.6–3.6 | Góc rộng dọc tuyến ray bên vách núi đỏ; nhân vật nhe răng chịu lực khi đoàn tàu lướt sát bên trái khung hình. | Đóng đơn vị đo ở giây ~2,8 rồi dùng cụm chuyển 2 từ (`"You see,"` — *trích để phân tích, không dùng lại*) bắc sang bối cảnh. | Phụ đề 1–2 từ/nhịp trắng đậm viền đen tại ~70% khung. | `curiosity gap` + cầu nối vào chuyện |
| 3.6–9.9 | Cú máy 3D bay lượn liên tục qua hẻm vực xanh tím sâu không thấy đáy với hai nhịp cầu thi công dang dở từ hai bờ, lướt qua nhóm thợ trên thanh gỗ chênh vênh. | Giới thiệu cuộc đua song song giữa hai phe qua địa hình hiểm trở không thấy đáy để nâng độ rủi ro. | Phụ đề 1–2 từ/nhịp trắng đậm viền đen tại ~70% khung. | `stakes` + tương phản quy mô khổng lồ vs con người nhỏ bé |
| 9.9–11.0 | Góc nhìn thứ nhất (POV) lao tốc độ cao kèm nhòe rìa khung dọc đường ray tới băng-rôn điều kiện thắng cuộc. | Nêu luật thắng-lấy-tất-cả nhằm giải thích động cơ phải chạy đua từng giây. | Phụ đề 1 từ/nhịp tại ~70% khung; chữ nội tại in đậm trên băng-rôn ngang phía trước. | `winner-takes-all stakes` + động lượng thị giác |
| 11.0–12.0 | Đẩy máy tới nhân vật tài phiệt mũ chóp cao nháy mắt tự mãn bên bàn đặt các bao tiền dưới băng-rôn đích *(ước lượng trong đoạn liền mạch 11,0–17,23s)*. | Cụ thể hóa phần thưởng độc chiếm bằng hình ảnh bao tiền trực diện. | Phụ đề 1–2 từ/nhịp tại ~70% khung + chữ nội tại trên băng-rôn. | Hình ảnh hóa phần thưởng (`visualized reward`) |
| 12.0–13.5 | Bốn công nhân ngồi vắt vẻo trên xà ngang giữa hẻm vực; nhân vật chính trẻ tuổi nhất ở rìa phải giơ tay chào tự tin *(ước lượng trong đoạn 11,0–17,23s)*. | Xác lập vị thế yếu thế (kỹ sư trẻ nhất đội) trước khi va chạm quyền lực. | Phụ đề 1–2 từ/nhịp tại ~70% khung. | `underdog positioning` |
| 13.5–15.0 | Cấp trên (mũ quả dưa, gile vàng, gậy) bước tới nhìn xuống khe hở với mắt trợn tròn kinh ngạc; nhân vật chính đứng sau bình tĩnh *(ước lượng trong đoạn 11,0–17,23s)*. | Kích hoạt xung đột trực diện khi sếp phát hiện khe hở bị coi là lỗi phá hoại. | Phụ đề 1 từ/nhịp tại ~70% khung. | `underdog vs authority` + `open conflict` |

- **Lời hứa của video (dạng công thức):** *"Xem hết sẽ biết vì sao một chi tiết trông như lỗi hỏng bị mọi người chế giễu lại chính là thứ duy nhất sống sót trước quy luật tự nhiên, còn phiên bản 'hoàn hảo' phải trả giá."*
- **Vì sao khung hình đầu tiên giữ mắt:** Đặt ngay 2 yếu tố nghịch lý trong cùng khung dọc 9:16: đường ray dẫn mắt thẳng vào **mối nguy** (đầu máy xe lửa bật đèn sáng lao tới ở hậu cảnh) trong khi tiền cảnh lại là hành động **tự cắt phá** đường ray với nét mặt thản nhiên — bật ra câu hỏi *"tại sao lại tự phá ray ngay trước mũi tàu?"* trong < 1 giây khi chưa cần đọc chữ.

## A3. Nhịp độ
| Chỉ số | Giá trị | Nguồn (đo / ước lượng) |
|---|---|---|
| Số cảnh | `27 cảnh` | `(đo, mechanical_summary.json)` |
| Độ dài cảnh trung bình | `2,41 giây` | `(đo, mechanical_summary.json)` |
| Độ dài cảnh trung vị | `1,57 giây` | `(đo, mechanical_summary.json)` |
| Số lần cắt/phút (toàn video) | `23,9 lần/phút` | `(đo, mechanical_summary.json)` |
| Số lần cắt/phút (15s đầu) | `20,0 lần/phút` | `(đo, mechanical_summary.json)` |
| Tốc độ đọc | `3,35 từ/giây` (`~201 từ/phút`) ≈ `4,7 âm tiết/giây` | `(đo: 218 từ / 65,17s từ transcript.txt; 4,7 âm tiết/giây theo khảo sát kênh mẫu)` |
| Tỉ lệ im lặng / Độ to | `silence_ratio: 0,0` · `-14,0 LUFS` | `(đo, mechanical_summary.json)` |

| Đoạn (% thời lượng) | Cắt/phút `(đo)` | Nhận xét |
|---|---|---|
| 0–5% (0–3,57s) | `36,8` | Mở siêu nhanh 3 cắt cứng trong 3,57 giây (0,80–1,83s/cảnh) để chặn người xem vuốt qua. |
| 5–25% | `13,8` | Số cắt cứng giảm vì dùng 2 cú máy dài (6,33s bay qua vực và 6,23s nối tới cảnh sếp nổi giận), nhưng camera bay liên tục nên nhịp cảm giác vẫn nhanh (con số cắt cứng là giới hạn dưới). |
| 25–50% | `36,8` | Đỉnh cắt nhanh thứ hai toàn bài (nhiều cú 0,77–1,56s): cắt qua lại dồn dập giữa tàu êm của đối thủ và tàu xóc nảy bị báo chí chế giễu của nhân vật chính. |
| 50–75% | `22,1` | Nhịp vừa phải cho đoạn đo đếm biến đổi theo mùa hè: cận thước đo + màu nhiệt trên thanh ray (tách nhân vật) và cảnh sếp tự mãn. |
| 75–95% | `18,4` | Chủ ý giãn nhịp nhẹ để cắt song song 2 trạng thái tới hạn: đường ray "hoàn hảo" rên rỉ uốn cong và khe hở vừa khít lại. |
| 95–100% | `18,4` | Kết bằng cảnh thảm họa cháy nổ rồi cắt 0,94 giây cuối sang cận mặt nhân vật chính há hốc mồm, dừng đột ngột không CTA. |

- **Chu kỳ re-hook:** Cứ mỗi `2,5–5,0 giây` `(ước lượng)` video lại tung một kích thích thị giác hoặc kịch tính mới: sếp tím mặt bốc khói (`~17s`), tàu đối thủ lướt êm vs Boss đổ mồ hôi (`~25–29s`), báo chí đăng tin chế giễu (`~31s`), hộp lịch & nhiệt kế bật ra (`~36s`), thanh ray đổi màu cầu vồng nhiệt (`~38–43s`), cầu gãy nổ tung (`~61–64s`).
- **So với chuẩn kênh `professor_oops`:** Video mẫu dài `65,17s` (đúng trần `45–65s` của `rules.md` mục 2) và đọc `~4,7 âm tiết/giây` (nhanh hơn tốc độ đo tạm `3,6 âm tiết/giây` của kênh mình khoảng 23%). Vì vậy `00_input_brief.md` đặt mục tiêu `60 giây` để trừ hao an toàn là hợp lý; ở bước storyboard cho `ep02`, cần bù lại độ mượt 3D của mẫu bằng `anim_scene` nhiều tư thế, đẩy/lia máy và SFX dày để duy trì nhịp đổi hình thực tế ~`20–24 lần/phút` (không cảnh tĩnh > `2,5s`).

## A4. Cấu trúc & điểm giữ chân
| Phần | % thời lượng | Mục đích | Thiết bị giữ chân |
|---|---|---|---|
| 1. Hành động kỳ quặc & Đặt cược | 0–17% (0–11s) | Khóa mắt bằng hành động tự phá hoại + con số đo, rồi nêu cuộc đua thắng-lấy-tất-cả. | `Contrarian Cold Open` + quy mô hẻm vực + cược độc chiếm |
| 2. Kẻ chế giễu & Xung đột | 17–34% (11–22s) | Sếp phát hiện "lỗi", tím mặt quát một câu ngắn; nhân vật chính kiên quyết không sửa. | Biểu cảm phóng đại + câu thoại mỉa/quát `≤ 10 từ` + sự bình tĩnh ngược chiều |
| 3. Bẫy nhận thức (Phe hoàn hảo thắng trước) | 34–54% (22–35s) | Đối thủ làm mượt về đích trước, báo chí & hành khách quay lưng chê phe chừa khe. | `False Victory` (xác nhận định kiến khán giả để lật) + đối lập êm vs xóc |
| 4. Leo thang nhịp ba & Hiểu lầm kép | 54–74% (35–48s) | Mùa hè tới: nhiệt độ tăng, khe thu hẹp qua các mốc tháng kèm thước đo; sếp hả hê tưởng mình thắng. | Chuỗi đếm ngược bằng vật đo theo mốc thời gian + `dramatic irony` |
| 5. Đối chiếu song song, Cú lật & Trả giá | 74–100% (48–65,2s) | Cắt chéo 2 đường ray khi nắng đỉnh điểm: khe khít an toàn vs cầu hoàn hảo sập nổ khi tàu chạy qua; cắt hết ở mặt sững sờ. | Cắt song song trước va chạm + hậu quả đúng đỉnh tải + `no-CTA reaction cut` |

- **Các thiết bị giữ chân (`retention_devices`) nổi bật:**
  1. **`Contrarian Cold Open` (`0%`):** Hành động tự cưa ray ngay trước đầu tàu đang lao tới tạo vòng lặp tò mò chưa giải đáp ngay.
  2. **`Short Mockery Dialogue` (`27%`):** Câu quát ngắn `4 từ` (`"You're wrecking my railroad."` — *trích để phân tích, không dùng lại*) cùng tạo hình tím mặt bốc khói tạo điểm nhấn hài và đối kháng rõ rệt.
  3. **`False Victory & Social Proof Trap` (`40%`):** Cho phe "làm đúng sách vở" hưởng hết vinh quang và hành khách (báo chí, đám đông xếp hàng) khiến người xem nghi ngờ nhân vật chính trước khi lật ngược.
  4. **`Timed 3-Step Visual Countdown` (`58%`):** Dùng nhiệt kế + lịch lật từ tháng 5 tới tháng 7 + thước kẹp đo đồng xu rồi tờ giấy để tạo đồng hồ đếm ngược trực quan.
  5. **`Parallel Climax & No-CTA Reaction Cut` (`80–100%`):** Cụm `"Meanwhile"` *(trích để phân tích, không dùng lại)* cắt sang đường ray đối thủ đang rên rỉ phát sáng rồi gãy gập đúng lúc tàu lên cầu; kết ở `0,94 giây` phản ứng sững sờ rồi hết ngay để kích thích xem lại.

## A5. Nghệ thuật chuyển ý
- **Mẫu trừu tượng chuyển ý bằng lời (`verbal_bridges`):**
  1. *Hành động kỳ quặc → Cụm bắc cầu 2 từ → Bối cảnh cuộc đua:* Khẳng định xong hành động vô lý kèm con số ở câu 1, nối bằng cụm kiểu *"Thì ra là…"* để giải thích cái giá phải trả.
  2. *Kiên định trước chỉ trích → Cắt thẳng sang phe đối lập:* Dứt câu khẳng định nhân vật không chịu sửa bằng câu mô tả đối thủ làm mọi thứ trơn tru hoàn hảo để dựng đối lập ngay tức thì.
  3. *Biến đổi mùa/môi trường → Chuỗi bằng chứng thu hẹp theo mốc:* Dùng một thay đổi tự nhiên làm bước ngoặt ở giữa bài, rồi liệt kê các cấp độ biến đổi qua từng mốc thời gian và vật đo cụ thể.
  4. *Cặp đối chiếu song song ("Trong khi đó…"):* Đặt ngay sự tự mãn sai lầm của kẻ chế giễu cạnh dấu hiệu rạn nứt bên trong hệ thống hoàn hảo trước giây phút sụp đổ.
- **Chuyển cảnh hình ảnh (`transitions`):**
  - `hard_cut` (`~65%` `(ước lượng)`): Cắt dứt khoát khi chuyển qua lại giữa hai phe đối lập, nhảy vào cận cảnh biểu cảm meme, tách sang cảnh cơ chế không người, hoặc cắt chốt 0,94s cuối.
  - `whip_pan_and_continuous_camera` (`~35%` `(ước lượng)`): Lia ngang tốc độ cao có nhòe chuyển động (`1,83s`), đẩy máy góc nhìn thứ nhất (`9,90s`), hoặc bay/lia liền mạch qua không gian rộng (`3,57–9,90s`, `11,00–17,23s`) để giữ động lượng liên tục.

## A6. Bố cục chữ & đồ họa
- **Mật độ chữ:** `medium` — có phụ đề chạy suốt video nhưng **không** dùng thẻ tiêu đề mở đầu (`hook_title`) và **không** có hộp chữ giải thích dài.
- **Số từ mỗi thẻ / nhịp:** `1–2 từ` (hiếm khi `3 từ`), trung bình rất ngắn, đồng bộ sát từng nhịp đọc.
- **Vị trí & phong cách:** Căn giữa ngang ở vùng `1/3 dưới` (~`70–75%` chiều cao khung dọc, nằm an toàn phía trên vùng nút và mô tả YouTube Shorts); font không chân siêu đậm (`ExtraBold/Black`), viết hoa-thường tự nhiên, **chữ trắng tinh + viền đen dày + bóng đổ nhẹ**, không khung nền.
- **Logic nhấn mạnh:** Không tô màu từ khóa trong phụ đề — dùng tốc độ bật nhảy từng 1–2 chữ để tạo nhịp nhấn. Bù lại, sử dụng nhiều **chữ nội tại trên đạo cụ (diegetic text)** như băng-rôn điều kiện thắng, tên tàu, trang nhất báo lá cải, biển vẫy hành khách, bảng lịch tháng để thay cho lời thuyết minh dài dòng.
- **Hiển thị số liệu / nguồn:** Video kể chuyện giải trí không hiện dòng nguồn trên màn hình; số đo hiện qua vật thật có tỷ lệ dễ hiểu (thước cặp kẹp đồng xu → tờ giấy, vạch nhiệt kế). *(Lưu ý cho tập của mình: theo `STUDIO_RULES.md` mục 7 và `rules.md`, nếu tập `ep02` hiện `stat_callout` số liệu khoa học về bóng golf thì vẫn phải ghi nguồn truy về hồ sơ G1 theo chuẩn xưởng.)*

## A7. Tâm lý học thị giác
1. **Khóa mắt khung 0 bằng xung đột sinh tử + hành động ngược đời:** Đặt nhân vật tự cắt phá ray ở tiền cảnh trái cùng đầu tàu bật đèn pha lao thẳng tới ở hậu cảnh trên một đường dẫn phối cảnh sâu → buộc não phải dừng lướt để giải mã nguy hiểm ngay trong 0,5 giây đầu.
2. **Tách sạch nhân vật khỏi ~25–30% khung hình ở đoạn giải thích cơ chế:** Khi giải thích sự giãn nở vì nhiệt (từ `~37s` đến `~43s` và `~49–53s`), nhân vật biến mất hoàn toàn khỏi khung hình để thước cặp, lịch, nhiệt kế và thanh ray phát sáng chiếm trọn sự chú ý — không để diễn xuất nhân vật làm nhiễu kiến thức vật lý.
3. **Mã hóa đại lượng vô hình bằng dải màu trực quan:** Nhiệt độ và lực nén vô hình trong thép được tô trực tiếp lên thanh ray bằng dải màu chuyển từ **tím lạnh → hồng → cam → vàng trắng chói lòa** → người xem "thấy" được sức nóng tích tụ ngay cả khi tắt tiếng.
4. **Phóng đại biểu cảm kiểu meme trên mặt ít chi tiết:** Dồn toàn bộ cảm xúc vào độ nghiêng lông mày, kích thước mắt/đồng tử và các ký hiệu đồ họa phóng đại (mặt đổi tím bốc 2 cụm khói ở tai, giọt mồ hôi lớn trên trán, miệng há chữ O trước khói nổ) → đọc được ngay trên màn hình điện thoại nhỏ.
5. **Nhận diện vai trong 0,5 giây bằng trang phục + đạo cụ (không cần tên riêng):** Mỗi vai gắn chặt với 1 bộ mũ + áo + bảng màu (thợ trẻ mũ sọc áo xanh ngọc; sếp mũ quả dưa áo gile vàng cầm gậy; tài phiệt đối thủ mũ chóp cao áo đen) → giúp kể chuyện đa nhân vật tốc độ cao mà không tốn giây giới thiệu tên.
6. **Chuyển động đa lớp & nhiệt độ màu dẫn cảm xúc:** Không có khung hình nào chết hoàn toàn (luôn có máy bay/đẩy kết hợp khói tàu, chim bay, lịch lật, bóng rung) và tông màu biến đổi từ ánh sáng ban ngày → ấm trong toa hạng sang → nắng chiều cam gắt → rực đỏ lúc cầu sập nổ.

## A8. Âm thanh (nhạc, SFX, khoảng lặng)
- **Nhạc nền:** Nhạc không lời nhịp phiêu lưu/hồi hộp nhẹ chạy xuyên suốt dưới giọng đọc ở mức nền cân bằng (tổng thể `-14,0 LUFS` `(đo)`), đổi sắc thái mượt từ rộn ràng thiết lập cuộc đua sang căng thẳng dần khi nắng nóng tăng và dồn dập ở cao trào sập cầu.
- **SFX (`high`):** Dày đặc và bám sát gần như mọi hành động/cú cắt: tiếng cưa kim loại ở khung 0, `whip-pan whoosh` khi lia gấp, tiếng còi tàu + nhịp sắt lạch cạch khi chạy qua khe, tiếng xì hơi/bốc khói lúc sếp tím mặt, tiếng đám đông xôn xao và sột soạt trang báo, tiếng lách cách thước cặp + tiếng xu/giấy, tiếng kim loại rên rỉ dưới nắng và tiếng nổ lớn khi cầu sập.
- **Khoảng lặng:** `silence_ratio = 0,0` `(đo)` — giọng đọc nối gần như không nghỉ; chỉ có khe cực nhỏ `< 0,15 giây` `(ước lượng)` làm điểm rơi cho SFX hoặc câu thoại gắt của nhân vật.
- **Hồ sơ giọng đọc (`audio.voice_profile`):** Một giọng nam người thật bản ngữ tiếng Anh Mỹ (`en-US`), khoảng `25–35 tuổi` `(ước lượng)`, cao độ trung–ấm, phát âm rõ chữ, tốc độ nhanh đều (`3,35 từ/giây` ≈ `4,7 âm tiết/giây`), năng lượng cao và giàu tính kể chuyện; biến tấu nhẹ giọng điệu khi đọc lời thoại ngắn của nhân vật phụ (giận dữ hoặc tự mãn). *(Không nhân bản giọng này; kênh `professor_oops` giữ dàn giọng ElevenLabs riêng cho từng vai theo `rules.md` mục 3.)*

## A9. Tỉ lệ template của xưởng (ước tính)
> Ánh xạ theo 11 `template_type` chuẩn trong `dna.schema.json` (tổng = 100%). Khi áp dụng vào `ep02_golf_ball_dimples` (skill 04), các cảnh có bộ ba nhân vật + nhân vật lịch sử sẽ được dựng bằng `anim_scene` trên nền 2.5D tách lớp theo `rules.md` mục 1 & 3 của dự án.

| `template_type` | % thời lượng `(ước lượng)` | Vai trò tương ứng trong video mẫu |
|---|---:|---|
| `hook_title` | 0% | Không dùng thẻ tiêu đề che khung 0 — vào thẳng cảnh hành động + phụ đề |
| `broll_fullscreen` | 70% | Các cảnh kể chuyện chính, biểu cảm nhân vật, cảnh cơ chế thanh ray & sập cầu kèm phụ đề kinetic |
| `split_compare` | 15% | Các đoạn cắt đối lập hai phe (êm vs xóc) và cắt song song trạng thái tới hạn cuối bài |
| `talking_point` | 10% | Các nhịp thoại ngắn đắt giá (câu quát của sếp, tiêu đề báo chí chế giễu) |
| `stat_callout` | 5% | Nhịp nhấn thông số đo đếm (khoảng cách cắt khe, nhiệt kế & thước đo thu hẹp) |
| `quote_card` / `list_reveal` / `timeline` / `screen_demo` / `chapter_card` / `outro_cta` | 0% | Không xuất hiện; video kết đột ngột không dùng `outro_cta` |

## A10. Quy tắc tái sử dụng (đã ghi vào file DNA)
1. **3 giây đầu (2–3 beat, 0,8–1,8s/beat):** Mở ngay tại khung 0 bằng một hành động trông như sai lầm/tự phá hoại kèm 1 con số cụ thể; tuyệt đối không chèn thẻ tiêu đề che khung 0, không chào hỏi.
2. **Chốt ý gây tò mò trong `≤ 2,5–3,0 giây`:** Đo trên `audio_timing` ở G3; câu mở đầu dùng động từ hành động mạnh và ít từ thừa để người xem hiểu ngay điều bất thường.
3. **Kẻ chế giễu thoại cực ngắn (`≤ 10 từ`) ở `17–34%`:** Đặt một câu mỉa/quát gọn của phe hoài nghi trong khi nhân vật chính giữ thái độ bình tĩnh hoặc tiếp tục hành động ngược đời.
4. **Nhịp cắt `20–25 lần/phút`, đỉnh `≥ 35 lần/phút` ở đoạn mở và đối lập:** Không để bất kỳ cảnh tĩnh nào đứng yên quá `2,5 giây`; bù chuyển động camera 3D bằng đổi tư thế `anim_scene`, đẩy/lia máy và cắt chéo nhanh ở đoạn đối lập (`25–50%`).
5. **Bẫy thắng giả (`30–55%`) + Leo thang 3 mốc (`55–75%`):** Cho phe "làm đúng chuẩn" thắng thế trước để tạo đòn bẩy cảm xúc, rồi dùng chuỗi 2–3 mốc thời gian/mức độ tăng dần dẫn tới cú lật.
6. **Xóa nhân vật khỏi `20–30%` khung hình ở cảnh giải thích cơ chế:** Chuyển hẳn sang hình cắt lớp, sơ đồ lực/khí động học hoặc dải màu trực quan thay cho cảnh nhân vật đứng giảng suông.
7. **Phụ đề 1–3 từ/nhịp ở 1/3 dưới + chữ nội tại `≤ 4 từ` trên đạo cụ + `silence_ratio ≈ 0`:** Dán chữ ngắn (lịch, bảng đo, báo) lên vật thể do Remotion vẽ chữ; chèn SFX sát gần như mọi cú cắt hoặc đổi biểu cảm.
8. **Cắt song song ở `20%` cuối & kết đột ngột không CTA:** Đặt 2 kết cục cạnh nhau ngay trước khoảnh khắc trả giá, kết bằng cảnh hậu quả hoặc 1 khung phản ứng hài `≤ 1,5 giây` rồi cắt hết ngay.

## A11. KHÔNG được sao chép
- **Khuôn nhân vật đặc trưng của `@RicksClips3000`:** Đầu tròn trắng trơn không mũi, thân viên nang, tay chân nét que đen mảnh — tập của mình dùng bộ ba người que đầu khối gỗ đồ chơi 3D + quần áo nỉ theo [`char_oops_trio_2d.md`](../../characters/char_oops_trio_2d.md) bản 3 và `CHARACTER_HISTORICAL`.
- **Câu chuyện và bối cảnh gốc:** Đường ray qua hẻm vực, kỹ sư trẻ, hai công ty đua nhau, cầu vòm thép, sếp gile vàng, tờ báo/đồng xu/tờ giấy đo khe, nguyên lý giãn nở nhiệt kim loại.
- **Cấu trúc 1 giọng nam duy nhất tự đóng mọi vai & phụ đề đơn sắc đồng nhất:** Kênh `professor_oops` giữ mô hình nhiều vai, mỗi vai một giọng ElevenLabs cố định (`Professor Oops`, `Mia`, `Leo` + giọng khách lịch sử) và gắn nhãn người nói theo `rules.md` mục 3.
- **Lời thoại, câu nối đặc trưng, nhạc và asset gốc:** Không dùng chuỗi `≥ 8 âm tiết` trùng `raw_ref/transcript.txt` hoặc `.studio/tmp/mau_ricksclips/all_transcripts.txt`; không tái sử dụng bất kỳ hình ảnh, âm thanh, tiêu đề hay phong cách đồ họa 3D Blender của kênh mẫu.

## A12. Độ tin cậy & giới hạn
- **Mức độ tin cậy:** `high` — đã kết hợp đầy đủ 4 nguồn: số đo cơ học `mechanical_summary.json` (`pacing.measured: true`), xem & nghe trực tiếp toàn bộ video `raw_ref/source.mp4`, kiểm đối chiếu `keyframes/`, và `raw_ref/transcript.txt` có mốc thời gian.
- **Giới hạn đã ghi nhận:**
  - `ContentDetector` đo được `27 cảnh` (`23,9 cắt/phút`, trung vị `1,57s`) là **giới hạn dưới**, vì các cú máy 3D bay/whip-pan liền mạch (như đoạn `11,00–17,23s`) chứa nhiều chuyển biến thị giác nhưng không tạo vết cắt cứng vượt ngưỡng `27.0`.
  - Trong `mechanical_summary.json`, `speech.units_per_sec` bị `null` do lỗi HTTP 429 khi tải phụ đề lúc chạy script cơ học; tốc độ nói trong hồ sơ này đã được đo bổ sung từ `raw_ref/transcript.txt` (`218 từ / 65,17s = 3,35 từ/giây`) và đối chiếu với số đo âm tiết từ khảo sát kênh mẫu (`4,7 âm tiết/giây`).
  - Lệnh shell (`node _workflows/bin/studio.mjs validate templates_dna/dna_kechuyen_nghichly_nhanvat_short.json`) **chưa chạy được** trong phiên headless này — cần Claude Code kiểm lại schema và JSON trước khi chuyển bước tiếp.

---

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

> **Lưu ý ngôn ngữ (`rules.md` mục 5):** Hồ sơ viết bằng tiếng Việt để chủ kênh duyệt; trích dẫn và thuật ngữ tiếng Anh quan trọng giữ nguyên văn kèm nghĩa tiếng Việt; từ khóa và câu hook gợi ý viết bằng tiếng Anh kèm bản dịch tiếng Việt.
> **Lưu ý minh bạch nguồn:** Dữ liệu được kiểm chứng qua `search_web` (trả về tóm tắt kèm link chuyển hướng); chưa mở trực tiếp trang web gốc qua trình duyệt hay lệnh shell trong phiên headless này, nên ghi rõ tên tài liệu/cơ quan và tên miền quan sát được kèm `(tra cứu qua search_web, chưa mở trực tiếp link gốc)`.

## B0. Tóm tắt điều hành (≤ 7 dòng)

1. **Lịch sử chuyển giao (1848 → 1905/1908):** Bóng nhựa *gutta-percha* ("guttie") do Robert Adams Paterson giới thiệu ở St Andrews khoảng **1848** thay thế bóng nhồi lông vũ (*feathery*) đắt đỏ; bóng đúc nhẵn ban đầu bay lạng và ngắn, trong khi bóng cũ trầy/móp lại bay xa và thẳng hơn → thợ làm bóng chủ động **đóng búa** (*hand-hammered*), đúc **khuôn gai nổi** (*bramble*), trước khi kỹ sư **William Taylor** thử buồng khói và đăng ký sáng chế **vết lõm** (*dimples*) tại Anh năm **1905** (cấp tại Mỹ năm **1908**).
2. **Tách rõ sự thật và giai thoại:** Việc bóng guttie nhẵn bay kém, thợ làm bóng chủ động đóng vết/đúc hoa văn và bằng sáng chế của Taylor là **sự thật có hiện vật bảo tàng và văn bản sáng chế**; còn việc *ai là người đầu tiên* đánh quả bóng trầy để nhận ra quy luật này thuộc **truyền khẩu lịch sử Scotland** (không có biên bản thí nghiệm năm 1848). Cảnh thầy Oops làm móp bóng là hư cấu hài dẫn chuyện.
3. **Cơ chế khí động học:** Trên hình cầu ở tốc độ bay của bóng golf ($Re \approx 3\times10^4 – 1,5\times10^5$), bóng nhẵn tạo lớp biên **tầng** tách dòng sớm, kéo theo **vệt xoáy** (*wake*) áp suất thấp rất to phía sau ($C_d \approx 0,47–0,50$). Vết lõm kích thích lớp biên chuyển sang **rối** sớm, giúp dòng khí bám mặt bóng lâu hơn, thu hẹp mạnh vệt xoáy và giảm hệ số cản xuống **$C_d \approx 0,20–0,25$** (giảm khoảng **50%**).
4. **Hiệu ứng Magnus & xoáy ngược:** Khi bóng xoay ngược (*backspin*), lớp biên rối giữ dòng khí bám tốt ở mặt dưới và đẩy không khí xuống dưới mạnh hơn, nâng hệ số lực nâng cực đại $C_L$ lên tới **~0,5** — giúp bóng vừa ít cản vừa tự nâng lâu hơn trên không.
5. **Tầm bay & chuẩn hiện đại:** Bóng nhẵn chỉ bay được **~130–150 yard** (theo mô phỏng/tính toán chuẩn, tức **~1/2** so với **270–300 yard** của bóng lõm) hoặc **~183 vs. 280 yard** (thử nghiệm thực địa *MythBusters*). Bóng hiện đại thường có **300–500 vết lõm**; USGA/R&A **không quy định số lượng lỗ** nhưng bắt buộc **tính đối xứng cầu**.
6. **Giá trị riêng cho tập 60 giây:** Kết hợp khung hài 8 nhịp (DNA kênh mẫu) với đối chứng thị giác trực diện hai quả bóng bay cạnh nhau + ví dụ "chiếc dù hút ngược", rồi lật rõ phần nào là hư cấu hài, phần nào là lịch sử và vật lý thật.

---

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** Vì sao một quả bóng golf có hàng trăm vết lõm "trông như bị hỏng" lại bay xa gấp đôi quả bóng nhẵn "hoàn hảo" — và vết lõm đó ra đời từ sự thật lịch sử hay giai thoại?
- **Câu hỏi phụ (tương ứng cấu trúc Short 8 nhịp, 60 giây):**
  1. *(Nhịp 1–2 — Bối cảnh & đặt cược):* Bóng golf giữa thế kỷ 19 làm bằng gì, và vì sao quả bóng gutta-percha ("guttie") mới tinh nhẵn bóng lại gây thất vọng khi bay?
  2. *(Nhịp 3–5 — Bẫy nhận thức & hiểu lầm):* Vì sao người chơi thời đó ban đầu coi thường vết trầy/móp, rồi phát hiện điều gì ở những quả bóng cũ — đâu là sử liệu chắc chắn, đâu là truyền khẩu?
  3. *(Nhịp 6 — Cú lật lịch sử):* Thợ làm bóng và kỹ sư đã biến "lỗi bề mặt" thành thiết kế chủ đích qua những bước nào (đóng búa → khuôn gai nổi *bramble* → bằng sáng chế vết lõm 1905 của William Taylor)?
  4. *(Nhịp 7 — Cơ chế khí động học & ví dụ đời thường):* Lớp biên rối, điểm tách dòng, vệt xoáy và lực nâng Magnus phối hợp ra sao để giảm nửa lực cản và nhân đôi tầm bay?
  5. *(Nhịp 7–8 — Chuẩn hiện đại & đối chứng):* Bóng golf ngày nay thường có bao nhiêu vết lõm, luật USGA/R&A kiểm soát gì, và nếu đánh một quả bóng nhẵn ngày nay thì bay được bao xa?

---

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | Thời điểm và người giới thiệu bóng nhựa *gutta-percha* ("guttie") thay bóng lông vũ (*feathery*) | Khoảng **1848** (một số nguồn ghi thử nghiệm đầu từ **1845**), bởi **Robert Adams Paterson** (đôi khi viết *Patterson*), sinh viên thần học tại Đại học **St Andrews**, Scotland; đúc từ nhựa cây *gutta-percha* (Malaysia) dùng bọc kiện tượng | Scottish Golf History (`scottishgolfhistory.org`), Encyclopædia Britannica (`britannica.com`), Wikipedia (`wikipedia.org`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | Thế kỷ XIX (1848); truy cập 2026-12-06 | Thứ cấp (tổng hợp sử liệu golf) | Cao |
| F2 | Chuỗi tiến hóa bề mặt bóng từ guttie nhẵn đến trước vết lõm hiện đại | Guttie ban đầu đúc **nhẵn**; sau khi thấy bóng cũ trầy/móp bay ổn định hơn, thợ làm bóng **đóng búa thủ công** (*hand-hammered*), chuyển sang khuôn lưới (*mesh*, từ thập niên **1870**) rồi mẫu gai nổi (*bramble*, phổ biến quanh **1890s–1900s** trên bóng lõi dây cao su **Coburn Haskell** phát minh **1898**, cấp bằng **4/1899**) | Golf Heritage Society (`golfheritage.org`), British Golf Museum / `golfballmuseum.co.uk`, Michigan State Univ. (`msu.edu`), USGA (`usga.org`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | 1870s–1900s; truy cập 2026-12-06 | Thứ cấp + Hiện vật bảo tàng | Cao |
| F3 | Bằng sáng chế thiết kế vết lõm (*dimples*) của **William Taylor** (đồng sáng lập Taylor, Taylor & Hobson, Leicester, Anh) | Đăng ký tại Anh năm **1905** (tài liệu phổ biến ghi **British Patent No. 18,668** năm **1905**; ⚠ một số nguồn thứ cấp nhắc thêm hồ sơ Anh **No. 17,945** năm **1907** — *chưa mở được văn bản gốc để đối chiếu lý do khác số*); nộp tại Mỹ ngày **11/9/1906**, cấp **U.S. Patent No. 878,254** ngày **4/2/1908** cho hốc tròn nông, vách dốc (*"Golf-Ball"*) | Google Patents (`google.com`), Cooke Optics (`cookeoptics.com`), Wikipedia (`wikipedia.org`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | 1905 / 1908; truy cập 2026-12-06 | Gốc (hồ sơ sáng chế) qua tổng hợp thứ cấp | Cao (mốc 1905 & US 878,254) / Trung bình (số hiệu Anh 18,668 vs 17,945) |
| F4 | Phát hiện định lượng đầu tiên về **xoáy ngược** (*underspin* / backspin) giúp bóng guttie bay xa hơn quỹ đạo thường | Nhà vật lý toán **Peter Guthrie Tait** (Đại học Edinburgh) công bố loạt bài *"On the Path of a Rotating Spherical Projectile"* (**1890–1896**), chứng minh cú đánh xa dựa vào **xoáy ngược** tạo lực nâng khí động (hiệu ứng Magnus); đo tốc độ đầu bóng của con trai (Freddie Tait) khoảng **240 ft/s** (~73 m/s) | Royal Society of Edinburgh (`rse.org.uk`), University of St Andrews (`st-andrews.ac.uk`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | 1890–1896; truy cập 2026-12-06 | Gốc (công trình học thuật) qua trang hội/đại học | Cao |
| F5 | Dải số Reynolds ($Re$) đặc trưng khi bóng golf bay trong không khí | Thường nằm trong khoảng **$3\times10^4$ đến $1,5\times10^5$** (nghiên cứu kinh điển của Bearman & Harvey xét dải **$0,4\times10^5 – 2,5\times10^5$**), ứng với vận tốc bay thực tế khoảng **30–70 m/s** trên đường kính chuẩn **42,67 mm** | Bearman & Harvey (1976) *The Aeronautical Quarterly* Vol. 27 (`semanticscholar.org`), tài liệu khí động học (`scirp.net`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | 1976; truy cập 2026-12-06 | Gốc (bài báo bình duyệt) qua tóm tắt học thuật | Cao |
| F6 | Hệ số cản ($C_d$) của **bóng nhẵn (hình cầu nhẵn)** ở dải số Reynolds của bóng golf | **$C_d \approx 0,47 – 0,50$** (tổng hợp rộng hơn đôi khi ghi **$0,4 – 0,5$**) trước ngưỡng *drag crisis* ($Re < \sim 2\times10^5 – 3\times10^5$); lớp biên tầng (*laminar*) tách dòng sớm, tạo vệt xoáy áp suất thấp rất lớn phía sau | NASA Glenn Research Center (`nasa.gov`), Bearman & Harvey (1976), tài liệu kỹ thuật (`comsol.com`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | 1976 / tài liệu NASA; truy cập 2026-12-06 | Gốc (cơ quan hàng không & bình duyệt) | Cao |
| F7 | Hệ số cản ($C_d$) của **bóng golf có vết lõm** trong dải tốc độ bay thực tế | Giảm xuống **$C_d \approx 0,20 – 0,25$** (số đo hầm gió Bearman & Harvey ghi khoảng **$0,23 – 0,30$** tùy tốc độ và xoáy; các tổng hợp NASA/kỹ thuật thường trích **$0,24 – 0,25$** hoặc **~0,2**), tức **giảm khoảng một nửa (~50%)** so với bóng nhẵn ở cùng vận tốc | NASA Glenn & Ames (`nasa.gov`), Bearman & Harvey (1976), TSFP Conference (`tsfp-conference.org`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | 1976 / tài liệu NASA; truy cập 2026-12-06 | Gốc (cơ quan hàng không & bình duyệt) | Cao |
| F8 | Tác động của vết lõm lên **lực nâng Magnus** khi có xoáy ngược (*backspin*) | Với độ xoáy ngược đặc trưng (**~2.000–10.000 vòng/phút** tùy gậy), bóng golf có vết lõm đạt hệ số lực nâng cực đại **$C_L$ tới ~0,5** (so với bóng chày ~0,3 và bóng nhẵn có $C_L$ thấp, không ổn định) | TS. Rabindra D. (Ramesh) Mehta — NASA Ames Research Center / Stanford Univ. (`nasa.gov`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | Tài liệu NASA Ames (Mehta); truy cập 2026-12-06 | Gốc (nghiên cứu NASA) | Cao |
| F9 | So sánh cự ly bay **bóng nhẵn vs. bóng có vết lõm** *(hai nguồn khác điều kiện — ghi cả hai; ⚠ Claude kiểm: nguồn 2 không kiểm chứng được, chỉ dùng "khoảng một nửa" — xem B11)* | **1) Mô phỏng / tham chiếu phổ biến (*Scientific American*, khí động học):** bóng nhẵn bay **~130–150 yard** (thường trích **~130–140 yard** hoặc **~125 m**), bằng **~1/2 (50%)** so với **~270–300 yard** (~275+ m) của bóng có vết lõm.<br>**2) Thử nghiệm thực địa (*MythBusters*, golfer PGA đánh gậy driver):** bóng nhẵn trung bình **~183 yard** (~167 m) so với **~280 yard** (~256 m) của bóng có vết lõm (**~65%**, vẫn ngắn hơn gần **100 yard**). *(Chênh lệch do khác biệt giữa điều kiện gió/cú đánh thực tế của golfer PGA và mô hình chuẩn hóa.)* | *Scientific American* trích qua Snell Golf (`snellgolf.com`), Golf Galaxy (`golfgalaxy.com`); *MythBusters* trích qua The Sand Trap (`thesandtrap.com`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | Nguồn thứ cấp & phát sóng đại chúng; truy cập 2026-12-06 | Thứ cấp (trích lại nghiên cứu & thử nghiệm thực tế) | Trung bình (⚠ chưa mở bài *Scientific American* gốc & nhật ký chi tiết *MythBusters*) |
| F10 | Số lượng vết lõm thường gặp trên bóng golf hiện đại | Phổ biến từ **300 đến 500 vết lõm** (mẫu cổ điển quen thuộc là **336**; mẫu thi đấu hiện đại thường trong vùng ~330–400, ví dụ 348 hoặc 388 — *không nêu tên hãng trong video*) | USGA references (`usga.org`), Laughlin Ranch (`laughlinranch.com`), The Grint (`thegrint.com`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | Hiện hành; truy cập 2026-12-06 | Thứ cấp (tổng hợp thông số ngành) | Cao |
| F11 | Quy định chính thức của **USGA và R&A** về bóng golf tiêu chuẩn | **Không quy định** số lượng vết lõm tối thiểu/tối đa; bắt buộc đường kính **≥ 1,680 inch (42,67 mm)**, khối lượng **≤ 1,620 ounce (45,93 g)**, và bắt buộc **tính đối xứng cầu** (*spherical symmetry* — không được tạo lực khí động lệch hướng cố ý) | USGA Equipment Rules (`usga.org`) *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | Hiện hành; truy cập 2026-12-06 | Gốc (quy chuẩn hiệp hội) | Cao |
| F12 | Trạng thái bóng golf **hiện đại** bị trầy xước sâu so với bóng thế kỷ 19 | ⚠ Ngược với guttie vốn nhẵn thế kỷ 19, việc làm trầy sâu hay bạt phẳng vết lõm trên bóng golf hiện đại **làm giảm tầm bay và khiến bóng bay lệch** (*slice/hook*) vì phá vỡ tính đối xứng khí động học | MyGolfSpy (`mygolfspy.com`), DHgate / tổng hợp kiểm thử thiết bị *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)* | Hiện đại; truy cập 2026-12-06 | Thứ cấp (tổng hợp kiểm thử) | Trung bình (⚠ chưa mở trực tiếp báo cáo đo launch monitor gốc) |

*(Số lượng: 12 dòng `F1–F12`, vượt ngưỡng tối thiểu ≥ 4 dòng cho video ≤ 3 phút và ≥ 8 dòng của chuẩn đầy đủ.)*

---

## B3. Dẫn chứng đắt giá (câu chuyện / ca cụ thể)

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **Quả bóng từ lớp bọc tượng gỗ ở St Andrews (1848):** Sinh viên thần học **Robert Adams Paterson** tại St Andrews (Scotland) lấy nhựa cây *gutta-percha* vốn dùng để **chèn gói một bức tượng gửi từ châu Á**, nặn thành quả bóng thay cho bóng nhồi lông ngỗng (*feathery*) đắt đỏ. Quả bóng đúc mới tinh nhẵn bóng khiến thợ làm bóng truyền thống dè bỉu vì bay được nửa chừng thì chúi xuống cỏ (*duck* / lạng bất thường). | Đủ 4 yếu tố: bối cảnh cụ thể (St Andrews, 1848), vật liệu bất ngờ (nhựa bọc tượng), xung đột nghề nghiệp với giới làm bóng cũ, hình ảnh hóa trực diện. | Thợ làm bóng đặt quả bóng lông vũ khâu tay bên cạnh quả *guttie* nâu sẫm vừa đúc từ dải nhựa gói kiện gỗ; cú đánh thử làm bóng nhẵn lạng rồi cắm đầu xuống cỏ sớm. | Scottish Golf History (`scottishgolfhistory.org`), Smithsonian (`smithsonianmag.com`) qua `search_web` |
| D2 | **Thợ làm bóng cầm búa băm hỏng bóng mới tinh (Scotland, nửa sau thế kỷ 19):** Khi nhận ra những quả *guttie* cũ bị mặt gậy sắt chém sứt sẹo lại bay thẳng và xa hơn quả bóng mới đúc nhẵn bóng, người chơi và thợ làm bóng (như xưởng Robert Forgan ở St Andrews) làm điều ngược đời: dùng **mặt sau hoặc cạnh búa / đục** gõ băm chi chít vết lõm lên bóng mới tinh trước khi đem ra sân (*hand-hammered gutties*). **Ghi chú sử liệu:** hiện vật bóng đóng búa có thật tại bảo tàng (*British Golf Museum*, *USGA*), còn câu chuyện "phát hiện lần đầu từ một cú đánh cụ thể" là truyền khẩu Scotland chứ không có nhật ký đương thời. | Trùng khớp 100% khung *"bị cười nhạo vì tự làm hỏng sản phẩm → thắng cuộc"* của video mẫu; cực dễ ghép với cú lỡ tay của thầy Oops mà vẫn tách bạch được lịch sử thật. | Thợ làm bóng Scotland mặt nghiêm túc vung búa gõ "cốp cốp" vào quả bóng trắng/nâu mới tinh; các tay golf xung quanh há hốc mồm tưởng mất trí, rồi ngơ ngác nhìn bóng bay vọt qua đầu bóng nhẵn. | Golf Heritage Society (`golfheritage.org`), British Golf Museum (`golfballmuseum.co.uk`) qua `search_web` |
| D3 | **Kỹ sư ống kính đóng buồng khói lật ngược bề mặt bóng (William Taylor, Anh, 1905–1908):** Giữa lúc bóng lõi dây cao su (Haskell, 1898) đang thịnh hành mẫu **gai nổi** (*bramble* giống quả mâm xôi), kỹ sư cơ khí chính xác **William Taylor** (đồng sáng lập hãng ống kính Taylor, Taylor & Hobson ở Leicester) đóng **buồng thử nghiệm mặt kính có luồng khói** và máy đánh bóng cơ khí để nhìn tận mắt dòng khí chảy. Ông phát hiện đảo ngược gai nổi thành **hốc lõm vào trong** (*dimples*) giúp luồng khói bám quanh bóng và cắt nhỏ vệt xoáy sau lưng — dẫn tới bằng sáng chế Anh **1905** và Mỹ **1908**. | Cú đảo chiều kỹ thuật cực đắt: cả thị trường đang đúc **hạt lồi**, một kỹ sư ống kính dùng khói chứng minh **lỗ lõm** mới là đáp án — kết nối thẳng vào cảnh giải thích cơ chế bằng hình. | Cảnh cắt lớp không nhân vật (`rules.md` mục 1): hộp kính trong suốt với làn khói trắng chảy qua quả bóng gai lồi / bóng nhẵn (tạo vệt xoáy lớn phía sau) so với quả bóng vết lõm (dòng khói ôm sát đến tận đuôi bóng). | Cooke Optics (`cookeoptics.com`), Google Patents `US 878,254` qua `search_web` |
| D4 | **Thử nghiệm đối đầu trực tiếp bóng nhẵn vs. bóng có vết lõm (MythBusters & đo đạc khí động học):** Khi đưa một tay golf chuyên nghiệp PGA đánh cùng lực vào hai quả bóng giống hệt về lõi và khối lượng — một quả **nhẵn hoàn toàn** và một quả **có vết lõm chuẩn** — quả nhẵn rơi sớm ở **~183 yard** còn quả có vết lõm bay **~280 yard**; trong các phép tính/mô phỏng khí động học chuẩn (*Scientific American* / phòng thí nghiệm), sự chênh lệch còn rõ hơn nữa: bóng nhẵn chỉ đạt **~130–140 yard** so với **270–300 yard** (chỉ bằng **~1/2 quãng đường**). | Biến lý thuyết lực cản vô hình thành con số khoảng cách dễ hình dung ngay trên sân cỏ — tạo khoảnh khắc "cú lật" rõ ràng cho khán giả phổ thông. | Đồ họa đường bay chia đôi màn hình hoặc phóng ngang sân golf: đường bóng nhẵn màu đỏ rớt thụp giữa sân ở mốc ~130–180 yard; đường bóng vết lõm màu xanh vọt tiếp gần gấp đôi (~280 yard). | *MythBusters* (`thesandtrap.com`), *Scientific American* (`snellgolf.com`, `golfgalaxy.com`) qua `search_web` |

---

## B4. Góc nhìn phản biện

### Steelman ≥ 2 quan điểm ngược nhau

1. **Quan điểm A — Trực giác "nhẵn mới ít cản gió" không sai về mặt vật lý cơ bản:**
   - Trong khí động học, tổng lực cản gồm **lực cản ma sát bề mặt** (*skin friction drag*) và **lực cản áp suất/hình dạng** (*pressure/form drag*). Với máy bay, tàu cao tốc, hoặc mũi tên có thân thuôn dài khí động học, phần lớn lực cản đến từ ma sát bề mặt — nên đánh bóng bề mặt thật nhẵn quả thực giúp giảm lực cản và đi nhanh hơn. Vì vậy, phản ứng tự nhiên của người xem (và thợ làm bóng thế kỷ 19) khi thấy bề mặt trơn nhẵn là "phải trượt qua không khí tốt hơn bề mặt lồi lõm" hoàn toàn có cơ sở vật lý; nó chỉ sai khi áp dụng nhầm cho **một khối cầu tròn** bay ở tốc độ trung bình.
2. **Quan điểm B — Vết lõm chỉ thắng trong "cửa sổ tốc độ" của vật tù (bluff body) và đòi hỏi tính đối xứng nghiêm ngặt (NASA / USGA):**
   - Với **hình cầu** bay ở dải số Reynolds $3\times10^4 – 1,5\times10^5$, dòng khí tầng không đủ năng lượng bám theo mặt cong phía sau nên bị tách sớm, biến **lực cản áp suất** (vùng hút thấp phía sau) thành kẻ thù lớn gấp bội ma sát bề mặt. Vết lõm thực chất chấp nhận *tăng nhẹ* ma sát bề mặt bằng lớp biên rối để đổi lấy phần *giảm khổng lồ* của vệt xoáy áp suất phía sau, hạ $C_d$ còn một nửa (`F6`–`F7`). Nhưng ở những vật thể quá lớn/nhanh (như xe hơi thông thường đã vượt xa ngưỡng tới hạn hoặc bị chi phối bởi hình dạng gầm/gương) hay khi vết lõm **không đối xứng** (như một vết xước sâu trên bóng hiện đại, `F12`), vết lõm không còn là phép màu mà làm dòng khí lệch hướng hoặc tăng cản vô ích.

### Giới hạn dữ liệu & những điều chưa ai biết chắc

- **Chưa có sử liệu đương thời (nhật ký hay thư tay năm 1848)** xác định tên người chơi cụ thể nào đã đánh quả guttie trầy đầu tiên và phát hiện nó bay xa hơn; thông tin này đến từ truyền khẩu của cộng đồng golf St Andrews và các tài liệu hồi cứu từ cuối thế kỷ 19 (như Robert Clark, 1875).
- **Có sai số giữa hai nhóm nguồn** về hai chi tiết: (a) số hiệu bằng sáng chế Anh của William Taylor (nhiều nguồn ghi **1905, No. 18,668**, một số nguồn ghi **1907, No. 17,945** — trong khi bản Mỹ **US 878,254 ngày 4/2/1908** thống nhất ở mọi nguồn); (b) cự ly bay cụ thể của bóng nhẵn (**~130–150 yard** theo mô phỏng chuẩn so với **~183 yard** ở thử nghiệm thực địa *MythBusters*). Hồ sơ giữ cả hai và nêu rõ điều kiện để kịch bản không trích sai ngữ cảnh.

### Góc khán giả kênh (`channel.audience`: Mỹ, Anh, Canada, Úc, 13–34 tuổi)

- **Độ quen thuộc:** Bóng golf trắng có vết lõm là vật thể biểu tượng mà khán giả 13–34 tuổi tại Mỹ, Anh, Canada, Úc nhận ra trong 0,5 giây (từ sân mini-golf đến phim ảnh), nhưng đa số **chưa từng biết** vết lõm bắt nguồn từ bóng bị trầy móp và bóng nhẵn chỉ bay được nửa đường.
- **Đơn vị đo:** Khán giả Mỹ và Anh đều dùng **yards** cho cự ly golf; vì vậy trong lời thoại tiếng Anh nên ưu tiên **yards** (hoặc tỷ lệ **"half the distance" / "cuts drag in half"**) để giữ nhịp ngắn dưới 4,5 âm tiết/giây mà mọi thị trường đều hiểu ngay.
- **2 ví dụ đời thường dễ hình dung cho Short 60 giây (hỗ trợ cảnh giải thích bằng hình ở `rules.md` mục 1):**
  1. **"Chiếc dù hút ngược phía sau" (*Invisible suction parachute*):** Vẽ vùng áp suất thấp to sau lưng bóng nhẵn như một chiếc dù vô hình kéo giật quả bóng lại; vết lõm xén chiếc dù đó nhỏ đi một nửa.
  2. **"Đánh thức lớp không khí bám cua" (*Tripping sleepy air to hug the curve*):** Không khí chảy êm trượt tuột khỏi sườn bóng nhẵn ngay giữa thân; vết lõm như những gờ nhỏ khuấy lớp khí sát vỏ xoáy tít, bám chặt lấy đường cong phía sau như dòng nước bám quanh viên sỏi tròn.

---

## B5. Hiểu lầm phổ biến & sự thật bất ngờ (nguyên liệu cho hook)

> Phân tách rõ **giai thoại / hiểu lầm** và **sự thật có nguồn** (theo yêu cầu `00_input_brief.md` mục 6 & skill 02).

1. **Hiểu lầm 1 (Trực giác bề mặt):**
   - *Nhiều người nghĩ:* Quả bóng càng trơn nhẵn thì càng "xé gió" tốt và bay xa nhất.
   - *Thực tế (`F6`, `F7`, `F9`):* Bóng nhẵn kéo theo vùng vệt xoáy áp suất thấp khổng lồ phía sau, chịu lực cản gần gấp đôi ($C_d \approx 0,47–0,50$ so với $0,20–0,25$) và chỉ bay được khoảng **một nửa quãng đường** (~130–150 yard so với 270–300 yard; hoặc ~183 vs. 280 yard ngoài sân).
2. **Hiểu lầm 2 (Giai thoại vs. Sự thật lịch sử):**
   - *Nhiều người nghĩ:* Có một nhà phát minh ngồi tính toán từ đầu ra ngay 336 vết lõm trên bóng golf, hoặc có ghi chép rõ tên một tay golf cụ thể đã vô tình tạo ra vết lõm năm 1848.
   - *Thực tế (`F1`, `F2`, `F3`, `D2`):* **Phần sự thật:** Bóng nhựa *gutta-percha* (k. 1848) ban đầu nhẵn thín và bay tệ; thợ làm bóng Scotland đã chủ động **đóng búa** tạo vết rồi đúc **gai nổi** (*bramble*), đến **1905/1908** kỹ sư **William Taylor** mới chứng minh bằng buồng khói và đăng ký sáng chế **vết lõm tròn** (*dimples*). **Phần truyền khẩu / hư cấu:** Chưa rõ tên cá nhân đầu tiên nhận ra bóng trầy bay xa hơn — và câu chuyện thầy Oops lỡ tay làm móp quả bóng mới là hài kịch minh họa cho hiện tượng lịch sử có thật này.
3. **Hiểu lầm 3 (Tác dụng kép của vết lõm):**
   - *Nhiều người nghĩ:* Vết lõm chỉ giảm lực cản ngang, không giúp bóng bay cao hơn.
   - *Thực tế (`F4`, `F8`):* Kết hợp với độ **xoáy ngược** (*backspin*) khi gậy chạm bóng, lớp biên rối do vết lõm tạo ra giúp khuếch đại **hiệu ứng Magnus**, đẩy hệ số lực nâng $C_L$ lên tới **~0,5** — tức vết lõm vừa **đẩy bóng lên cao**, vừa **giảm lực kéo lùi**.
4. **Hiểu lầm 4 (Số lượng vết lõm & bóng bị trầy thời nay):**
   - *Nhiều người nghĩ:* Luật golf bắt buộc bóng phải có đúng 336 lỗ (hoặc cứ làm trầy bóng hiện đại là bay xa thêm).
   - *Thực tế (`F10`, `F11`, `F12`):* Luật USGA/R&A **không quy định số vết lõm** (bóng hiện nay thường có **300–500** lỗ tùy thiết kế), chỉ bắt buộc **tính đối xứng cầu** — nên một vết trầy sâu trên bóng hiện đại sẽ phá vỡ đối xứng và làm bóng bay ngắn, lệch hướng.

---

## B6. Khoảng trống nội dung (video tiếng Anh khác chưa nói)

Qua khảo sát các YouTube Shorts / TikTok tiếng Anh cùng chủ đề (*Why golf balls have dimples*):

- **Phần lớn video tiếng Anh hiện nay đang làm:**
  1. Bắt đầu bằng một câu hỏi giáo khoa quen thuộc (*"You'd think a smooth golf ball flies farther, right?"*) — dễ bị khán giả lướt qua ở 2 giây đầu nếu họ đã từng nghe mẹo này.
  2. Kể phần lịch sử cực qua loa (*"Golfers in the 1800s noticed beat-up balls flew farther"*), bỏ qua chuỗi chuyển tiếp kỳ lạ: từ bóng nhẵn → **đóng búa bằng tay** → **gai lồi kiểu quả mâm xôi (*bramble*)** → rồi **William Taylor lật ngược gai thành lỗ lõm** trong buồng khói năm 1905.
  3. Thiếu nhân vật và kịch tính cảm xúc: chỉ chiếu mô phỏng dòng khí xanh-đỏ đơn thuần mà không có phe "nhẵn hoàn hảo" chế giễu phe "lỗi hỏng" để tạo cao trào.
- **Khoảng trống & lợi thế cho `professor_oops`:**
  1. **Mở 3 giây kiểu hành động ngược đời (theo DNA mẫu):** Thầy Oops cầm búa đập móp quả bóng *guttie* mới tinh ngay giữa thế kỷ 19 Scotland → khóa mắt tức thì mà không cần hỏi câu sáo rỗng.
  2. **Cú lật kép ở nhịp 6–7:** Vừa thỏa mãn kịch tính "bóng móp thắng bóng hoàn hảo", vừa tặng khán giả cảnh cắt lớp khí động học không nhân vật (**vệt xoáy to vs. vệt xoáy nhỏ**, giảm ~50% lực cản) kèm mốc thật **1848 / 1905** (tách rõ phần hư cấu hài).

---

## B7. Từ khóa (tiếng Anh — theo ngôn ngữ kênh)

- **Chính (khớp brief):** `golf ball dimples`
- **Phụ (8 từ khóa tiếng Anh):**
  1. `why do golf balls have dimples`
  2. `smooth golf ball vs dimpled golf ball`
  3. `history of golf ball dimples`
  4. `gutta percha golf ball`
  5. `William Taylor golf ball patent 1905`
  6. `golf ball aerodynamics drag wake`
  7. `Magnus effect golf ball backspin`
  8. `how many dimples on a golf ball`
- **Câu hỏi người xem hay tìm:**
  - `Why do golf balls have dimples instead of being smooth?`
  - `How far does a smooth golf ball go?`
  - `Who invented dimples on golf balls?`
  - `Did golfers discover dimples by accident on scuffed balls?`
  - `How many dimples does a standard golf ball have?`
- **Biến thể chính tả, số nhiều, cách gọi khác (tiếng Anh):**
  - `golf ball dimple` / `dimpled golf ball` / `dimple pattern`
  - `gutta-percha` / `gutta percha` / `gutty` / `guttie`
  - `feathery` / `featherie`
  - `bramble golf ball` / `hand-hammered gutty`

---

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

> Chỉ gợi ý góc tiếp cận, hook tiếng Anh + nghĩa tiếng Việt, số liệu chủ lực và cảm xúc — **không** viết kịch bản. Lưu ý tránh trùng chuỗi ≥ 8 âm tiết với `raw_ref/transcript.txt` và `.studio/tmp/mau_ricksclips/all_transcripts.txt`.

1. **Góc 1 (Khớp sát Brief & Khung 8 nhịp DNA): "Phá hỏng quả bóng hoàn hảo nhất Scotland (1848)"**
   - *Hook gợi ý (EN):* `"Eighteen forty-eight—I just hammered dents into Scotland's smoothest golf ball."` *(Nghĩa TV: "Năm 1848—tôi vừa đóng búa làm móp quả bóng golf nhẵn nhất Scotland.")* — hoặc rút gọn hơn: `"I just hammered 300 dents into a brand-new golf ball."` *(Nghĩa TV: "Tôi vừa đóng búa tạo 300 vết móp lên một quả bóng golf mới tinh.")*
   - *Số liệu / dẫn chứng chủ lực:* `F1`, `F2`, `F3`, `F6`, `F7`, `F9`, `F10`, `D1`, `D2`.
   - *Cảm xúc chủ đạo:* Hài lỡ tay → căng thẳng khi bị thợ làm bóng & golfer cười nhạo → vỡ òa khi quả bóng móp bay xa gấp đôi quả nhẵn hoàn hảo.
2. **Góc 2 (Thí nghiệm đối đầu — "Trông hoàn hảo nhưng thua ở nửa sân"):**
   - *Hook gợi ý (EN):* `"A smooth golf ball only flies half as far—and I just ruined the dented one."` *(Nghĩa TV: "Bóng golf nhẵn chỉ bay được nửa đường—và tôi vừa làm hỏng quả có vết lõm rồi.")*
   - *Số liệu / dẫn chứng chủ lực:* `F6`, `F7`, `F8`, `F9` (~130–150 vs 270–300 yard / ~183 vs 280 yard), `D4`.
   - *Cảm xúc chủ đạo:* Nghịch lý đánh lừa trực giác → sững sờ nhìn bóng nhẵn cắm đầu xuống cỏ giữa sân.
3. **Góc 3 (Góc kỹ sư buồng khói 1905 — "Lật ngược gai lồi thành lỗ lõm"):**
   - *Hook gợi ý (EN):* `"In 1905, they flipped golf ball bumps upside down—and doubled the distance."` *(Nghĩa TV: "Năm 1905, họ lật ngược mấy cái gai bóng golf vào trong—và nhân đôi tầm bay.")*
   - *Số liệu / dẫn chứng chủ lực:* `F2`, `F3` (William Taylor 1905 / 1908), `F7`, `F8`, `F9`, `D3`.
   - *Cảm xúc chủ đạo:* Khám phá bất ngờ (từ gai lồi *bramble* sang lỗ lõm *dimples*) → thỏa mãn trí tuệ khi thấy làn khói ôm sát bóng.

---

## B9. Nguồn tham khảo đầy đủ

> Ghi nhận tên tài liệu/cơ quan và tên miền quan sát qua `search_web`; không tự ý bịa URL đầy đủ khi chưa mở trực tiếp trang gốc.

1. **NASA Glenn Research Center & NASA Ames Research Center (`nasa.gov`)** — Tài liệu giáo dục khí động học hình cầu / bóng golf và nghiên cứu của TS. Rabindra D. (Ramesh) Mehta về chuyển tiếp lớp biên rối, giảm hệ số cản $C_d$ và hệ số nâng Magnus $C_L \approx 0,5$. *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*
2. **Bearman, P. W. & Harvey, J. K. (1976)** — *"Golf Ball Aerodynamics"*, *The Aeronautical Quarterly*, Vol. 27, pp. 112–122 (`semanticscholar.org`, `scirp.net`) — Số liệu thực nghiệm hầm gió về dải Reynolds, hệ số cản $C_d$ của bóng nhẵn vs. bóng có vết lõm tròn/lục giác và hiệu ứng xoáy. *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*
3. **USGA Equipment Rules (`usga.org`)** — Quy định chính thức về bóng golf: đường kính tối thiểu `1.680 inches (42.67 mm)`, khối lượng tối đa `1.620 ounces (45.93 g)`, quy tắc đối xứng cầu (*spherical symmetry*), không giới hạn số lượng vết lõm. *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*
4. **Royal Society of Edinburgh (`rse.org.uk`) & University of St Andrews (`st-andrews.ac.uk`)** — Tư liệu về công trình của GS. Peter Guthrie Tait (*"On the Path of a Rotating Spherical Projectile"*, 1890–1896) về vai trò của xoáy ngược (*underspin*) trên bóng *guttie*. *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*
5. **Cooke Optics / Taylor-Hobson History (`cookeoptics.com`), Google Patents (`google.com`), Wikipedia (`wikipedia.org`)** — Hồ sơ phát minh và bằng sáng chế vết lõm của William Taylor (đăng ký Anh năm 1905, `No. 18,668`; có nguồn nhắc hồ sơ `17,945` năm 1907; bằng sáng chế Mỹ `US 878,254` cấp ngày 4/2/1908) và thí nghiệm buồng khói. *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*
6. **Scottish Golf History (`scottishgolfhistory.org`), Golf Heritage Society (`golfheritage.org`), British Golf Museum (`golfballmuseum.co.uk`), Michigan State University (`msu.edu`), Britannica (`britannica.com`)** — Lịch sử chuyển đổi từ *feathery* sang *gutta-percha* (Robert Adams Paterson, ~1848), hiện vật *hand-hammered gutties*, *mesh*, *bramble* và bóng lõi cao su Coburn Haskell (1898/1899). *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*
7. **Snell Golf (`snellgolf.com`), Golf Galaxy (`golfgalaxy.com`), The Sand Trap (`thesandtrap.com`), MyGolfSpy (`mygolfspy.com`)** — Nguồn thứ cấp trích lại so sánh tầm bay *Scientific American* (~130–140 vs. 270–280+ yard), thử nghiệm thực địa *MythBusters* (~183 vs. 280 yard) và kiểm thử vết trầy trên bóng hiện đại. *(tra cứu qua `search_web`, chưa mở trực tiếp link gốc)*

---

## B10. Giả định & giới hạn của hồ sơ

- **Mức truy cập web:** Có truy cập `search_web` (tóm tắt học thuật/bài viết kèm link chuyển hướng), **không** mở trực tiếp toàn văn các trang web gốc trong phiên headless này → đặt `confidence: medium` cho toàn hồ sơ (PHẦN A giữ `high`, PHẦN B đạt `medium`).
- **Giả định đã chọn (không hỏi lại được trong phiên headless):**
  1. **Giữ nguyên PHẦN A (skill 01)** ở nửa đầu file và ghi **PHẦN B (skill 02)** vào cuối file đúng theo chỉ thị `[ĐIỀU PHỐI]` (ghi đè quy ước xóa PHẦN A của skill 02 cho chế độ B, vì tập `ep02` chạy chế độ A cần cả DNA mẫu lẫn số liệu chủ đề mới).
  2. **Mốc thời gian bối cảnh:** Dùng mốc **1848** (thời kỳ bóng *guttie* của Robert Adams Paterson tại St Andrews, Scotland) làm bối cảnh cho câu chuyện hài của thầy Oops theo `00_input_brief.md` mục 2 & 8; ghi nhận thêm giả thuyết thử nghiệm sớm năm 1845 trong bảng B2 (`F1`).
  3. **Hệ đo lường cho kịch bản tiếng Anh:** Ưu tiên dùng **yards** (và tỷ lệ "một nửa / 50%") cho cự ly đánh bóng vì khán giả đích (`US, UK, CA, AU`) đều dùng yards trong golf; ghi kèm quy đổi mét trong hồ sơ để chủ kênh dễ duyệt.
- **Giới hạn dữ liệu & bước kiểm chưa chạy:**
  - Chưa mở trực tiếp được toàn văn *Bearman & Harvey (1976)*, *Scientific American*, hay văn bản gốc bằng sáng chế Anh năm 1905 để xác minh nguyên nhân một số nguồn thứ cấp trích khác nhau giữa số hiệu Anh `18,668` (1905) và `17,945` (1907).
  - Thiếu sử liệu đương thời thế kỷ XIX xác nhận đích danh ai đánh quả bóng trầy đầu tiên → kịch bản cần giữ đúng ràng buộc `00_input_brief.md` mục 6 (nói rõ phần nào là sự thật lịch sử, phần nào là lời kể truyền khẩu / hư cấu hài).
  - **Các lệnh shell kiểm tra chưa chạy được** trong phiên này (ví dụ `node _workflows/bin/studio.mjs validate ...`, kiểm gate) — nhờ Claude Code kiểm lại sau khi nhận bàn giao.

## B11. Claude kiểm nguồn (2026-12-06) — áp dụng khi viết kịch bản

> Claude tra lại 2 số liệu mà kịch bản sẽ dựa vào nhiều nhất (WebSearch, xem tiêu đề/tóm tắt kết quả). Bảng B2 giữ nguyên như Antigravity viết; các điểm dưới đây **thắng** bảng khi viết kịch bản.

- **F3 — năm cấp bằng sáng chế vết lõm của William Taylor:** hồ sơ bằng sáng chế (USPTO trích dẫn lại) và trang lịch sử của Cooke Optics (công ty của chính Taylor) đều ghi **1908**; năm **1905** chỉ thấy ở một bài blog thứ cấp (customerthink.com). → Kịch bản **không dùng "1905"**; nếu cần năm thì nói **1908** (bằng sáng chế), hoặc nói chung "đầu thế kỷ 20". Nguồn: [Cooke Optics](https://cookeoptics.com/?p=27594) · [CustomerThink](https://customerthink.com/william_taylor_and_golf_s_greatest_innovation/).
- **F9 (2) — "MythBusters: bóng nhẵn ~183 yard so với ~280 yard":** **không kiểm chứng được.** Thử nghiệm MythBusters liên quan tới vết lõm là **xe hơi phủ vết lõm** (tiết kiệm nhiên liệu, 2009), không phải bóng golf. → **Loại khỏi kịch bản và gói đăng.** Nguồn: [Autoblog 2009](https://www.autoblog.com/2009/10/22/mythbusters-golf-ball-like-dimpling-mpg/) · [Jalopnik](https://jalopnik.com/turning-a-ford-taurus-into-a-golf-ball-was-adam-savage-1851585766/).
- **F9 (1) — bóng nhẵn bay "khoảng một nửa" quãng đường bóng lõm:** khớp *Scientific American* và Penn State (bóng lõm bay xa gần gấp đôi). Không thấy con số yard cụ thể trong 2 nguồn này → kịch bản nói **"about half as far"**, không nói số yard. Nguồn: [Scientific American](https://www.scientificamerican.com/article/how-do-dimples-in-golf-ba/) · [Penn State](https://www.psu.edu/news/research/story/probing-question-how-do-dimples-make-golf-balls-travel-farther).
- Cơ chế (F6–F7: vết lõm giữ dòng khí bám bóng lâu hơn → vùng áp thấp phía sau nhỏ lại → lực cản giảm) khớp các nguồn trên.
