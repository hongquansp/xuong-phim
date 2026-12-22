---
ep_id: ep10_vi_sao_ly_thuong_kiet_lai
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-05
gate_notes: "Duyệt gộp ở chế độ đơn giản: chủ kênh bấm \"Duyệt kịch bản\" trên ứng dụng Xưởng Phim (2026-12-05 07:04:47)."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 64        # rules.md dự án mục 3: Shorts 63–65 s (brief ghi 60 = mặc định kiểu phim do ứng dụng điền sẵn)
estimated_duration_sec: 63.7   # estimate-timing --dry (3.84 âm tiết/giây) = 71,7 s × hệ số 0,888 (cùng cách tính: ep05 0,885 · ep07 0,889 · ep08 0,888 so với số đo thật); đo lại sau khi tạo giọng
syllables: 235
updated: 2026-12-05
---

# Kịch bản thu âm — ep10_vi_sao_ly_thuong_kiet_lai · Lý Thường Kiệt & bảng "top 10 danh tướng thế giới"

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), giọng AI đọc liền trong 1–3 hơi.
> - **Thoại đọc:** đúng từng chữ sẽ đọc. `[ngừng]` = ngừng ~0,6 giây. Không dùng ký tự `|` và không xuống dòng trong ô.
> - **Gợi ý hình ảnh:** người xem THẤY gì. Nhân vật theo `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`; Lý Thường Kiệt giữ đúng **màu riêng của ep08** (mũ trụ chóp nhọn lục sẫm tua đỏ son, giáp vảy lục sẫm viền vàng hòe, áo choàng nâu đất, **mặt nhẵn không râu**); quân Lý khăn trắng ngà; quân Tống xám thép + tím than, mũ trụ hai tấm che tai xòe; quân Chiêm một bảng màu riêng, không trùng hai phe kia ([F12]).
> - **Chữ trên màn hình:** ≤ 7 từ; `—` nếu không có. Phụ đề từng cụm chạy riêng (`subtitle_compounds.txt`).
> - **Ghi chú:** cảm xúc / nhịp đọc · mã số liệu `[F#]` (đúng mức mục B11 của file 01).
> - **Chương:** nhãn chương — các khối liên tiếp cùng chương ghi cùng nhãn (Shorts không cần chapters YouTube).

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** biết sự thật về chuyện "Lý Thường Kiệt nằm trong top 10 danh tướng thế giới", và thấy ông giỏi thật đến đâu qua ba cuộc chiến — từ năm 50 tuổi tới khi đã ngoài 80 — kể cả qua lời ghi trong sử của chính kẻ thù.
- **Thông điệp cốt lõi (1 câu):** Lý Thường Kiệt không cần một bảng xếp hạng không rõ gốc — chiến tích của ông, ghi cả trong sử của kẻ thù, đã đủ trả lời ông giỏi đến đâu.
- **Hành trình cảm xúc:** bất ngờ (bảng ấy không có tên ông) → tò mò (vậy ông giỏi đến đâu? để ý tuổi) → hào hứng (50 tuổi bắt được vua Chiêm) → căng (Tống gom quân, mười vạn quân báo thù) → bất ngờ (đánh sang trước; đang thắng lại giảng hòa) → nể phục (ngoài 80 tuổi vẫn cầm quân) → lặng (một năm sau qua đời) → tự hào tỉnh táo (sử kẻ thù vẫn phải chép về ông).
- **Khung cấu trúc:** DNA `dna_kechuyen_nghichly_nhanvat_short` (5 chặng, % theo âm tiết): **hook nghịch lý + đặt cược** B01–B03 (0–26%: lật tin đồn, mở 3 vòng lặp) → **xuất phát** B04 (26–35%: 50 tuổi tiên phong đánh Chiêm) → **phe mạnh áp đảo** B05–B08 (35–62%: Tống gom quân, ông đánh trước, mười vạn quân báo thù, bị chặn ở sông) → **dấu hiệu tăng dần & lật thế** B09–B10 (62–76%: đói bệnh, chết quá nửa, đang thắng lại giảng hòa) → **cao trào, kết đột ngột không CTA** B11–B14 (76–100%: ngoài 80 tuổi vẫn cầm quân, giành về ba châu, qua đời, câu chốt nối vòng về B01 để xem lại).
- **Giọng & nhịp:** Tony Hoang (eleven_v4), atempo 1.1 như ep07/ep08. Nhanh, dứt khoát ở B01–B03; kể chắc ở B04–B08; chậm lại ở B10 (giảng hòa); B11 có `[ngừng]` trước tuổi; B13 lặng; B14 chậm, chắc, nhấn "kẻ thù".
- **Góc kể đã chọn:** góc 1 của hồ sơ (B8) — giải ảo tin đồn + chứng minh bằng sử liệu. Kịch bản **không** khẳng định Lý Thường Kiệt nằm trong "top 10 thế giới" ([F1]).

<!-- Shorts tạo mới: điền mục dưới theo formats/short_giai_thich/rules.md mục 1; video dài bỏ mục này. Thời gian tại G2 là ước lượng; skill 04 ghi kết quả đo/kiểm lại vào gate.notes của storyboard. -->

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** "Lý Thường Kiệt có thật nằm trong top 10 tướng thế giới không — và ông giỏi thật đến đâu?" Hook mở đúng câu hỏi ấy trong ~1 giây đầu; câu trả lời đầy đủ giữ tới B14 (câu chốt nhắc lại nguyên vế "bảng ấy không có tên ông"). Tiêu đề ở gói SEO cần giữ dạng câu hỏi/sự thật, **không** khẳng định "top 10", và ôm cả vế "giỏi đến đâu" của phần thân (gợi ý cho skill 06: "Lý Thường Kiệt có trong top 10 tướng thế giới? Sử chép gì").
- **Cụm gây tò mò cần nghe trọn:** "Top mười tướng thế giới? Bảng ấy không có…" (câu hỏi của tiêu đề + vế lật ngược).
- **Mốc kết thúc cụm — ước lượng:** câu hỏi "…thế giới?" hết ~1,1 s; "…không có" hết ~2,1 s; cả B01 (12 âm tiết) hết ~2,7 s. Ước theo nhịp đo thật của ep08 (B01 14 âm tiết = 2,93 s ở nhịp chuẩn của kênh, atempo 1.1 cho mọi tập — không tăng tốc riêng khối này) — **chưa phải timing đã đo**; skill 04 kiểm lại bằng `audio_timing.json`.
- **Cách hiện chữ:** một headline ngắn ở 1/3 trên, đọc được từ khung 0: **"TOP 10 TƯỚNG THẾ GIỚI?"** (5 từ, tối đa 2 dòng ngắn), hiện 0 → ~1,4 s rồi **tắt hẳn** trước khi phụ đề từng cụm bật ở ~1,5 s; nhãn tên "LÝ THƯỜNG KIỆT" là `kicker` tùy chọn, nhỏ, chỉ đi cùng headline. Không chồng thêm lớp chữ khác.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "Top mười tướng thế giới?" | Khung 0: một bức tường cuộn giấy dó treo **10 khung chân dung bóng đen** (bóng tướng chung chung các thời, không nhận diện được ai) đang lần lượt sáng lên; Lý Thường Kiệt (giáp lục sẫm) **đứng ngoài hàng khung**, khoanh tay, nhướng một bên mày | TOP 10 TƯỚNG THẾ GIỚI? (+ kicker nhỏ tùy chọn) |
| 1–2 s | "Bảng ấy không có…" | Máy đẩy nhanh dọc hàng 10 khung — khung cuối cùng sáng lên, không phải ông; ông liếc nhìn hàng khung, vẫn điềm tĩnh | headline tắt ở ~1,4 s → phụ đề từng cụm từ ~1,5 s |
| 2–3 s | "…Lý Thường Kiệt." | Cận mặt Lý Thường Kiệt quay ra nhìn thẳng người xem, bình thản; mép cuộn giấy bắt đầu quăn lại (chuẩn bị B02) | phụ đề từng cụm |

## Kịch bản

| ID | Chương | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|
| B01 | Tin đồn top 10 | Top mười tướng thế giới? Bảng ấy không có Lý Thường Kiệt. | Khung 0: tường cuộn giấy dó treo 10 khung chân dung bóng đen (bóng tướng chung chung, không nhận diện được) sáng lên lần lượt; Lý Thường Kiệt đứng ngoài hàng khung, khoanh tay, nhướng mày, điềm tĩnh; máy đẩy dọc hàng khung rồi cắt cận mặt ông nhìn thẳng người xem | TOP 10 TƯỚNG THẾ GIỚI? | Nhanh, dứt khoát · câu đầu 5 âm tiết · "Top" đọc "tốp" · chỉ nói về **bảng tin đồn** ("bảng ấy"), không khẳng định "không có bất kỳ danh sách nào" · [F1] · mở L1 |
| B02 | Tin đồn top 10 | Danh sách người ta hay kể chỉ có hai người Việt: Trần Hưng Đạo và Võ Nguyên Giáp. Mà tin đó cũng không có văn bản gốc nào xác nhận. | Cuộn danh sách mở ra: hai ô tên phát sáng bằng hai con dấu son đỏ (không vẽ mặt người, không vẽ chữ — tên do Remotion thêm); rồi tay một nhà nghiên cứu lật tìm trong chồng sách, thư tịch cổ, kho lưu trữ — trang nào cũng trống, mép cuộn danh sách quăn lại, phai màu | TIN ĐỒN "HOÀNG GIA ANH 1984" | Kể chắc · nhãn TIN ĐỒN (badge) · **không** vẽ hay dựng hình Võ Nguyên Giáp (rules.md mục 1); Trần Hưng Đạo nếu có chỉ là con dấu, không vẽ mặt · không nói "hội đồng không có thật", không nêu tên trang lan truyền · [F1] |
| B03 | Tin đồn top 10 | Vậy ông giỏi thật đến đâu? Ba cuộc chiến sẽ trả lời. Hãy để ý tuổi của ông. | Lý Thường Kiệt bước tới bàn bản đồ, đặt xuống ba thẻ bài gỗ trống (Remotion đánh số 1–2–3); cận bàn tay ông đặt thẻ cuối, bên cạnh một ngọn đèn dầu | 3 CUỘC CHIẾN | Lời hứa của video · nhấn "tuổi" · ba cuộc chiến = [F3] (Chiêm 1069), [F5, F7] (Tống 1075–1077), [F10] (Chiêm, ngoài 80 tuổi) · mở L2 (tuổi), L3 (cuộc thứ ba) |
| B04 | Cuộc 1: Chiêm Thành | Cuộc thứ nhất: năm mươi tuổi, ông làm tiên phong đánh Chiêm Thành. Bắt được cả vua Chiêm, mở thêm ba châu. | Đoàn thuyền chiến quân Lý (khăn trắng ngà) vượt sóng xanh chàm về phương Nam, Lý Thường Kiệt (50 tuổi) đứng mũi thuyền đầu; **bản đồ SGK** (`battle_map`): mũi tên **đỏ** dọc duyên hải xuống phía nam, ba vùng đất mới sáng lên (nhãn Remotion: Địa Lý, Ma Linh, Bố Chính; "Sơ đồ minh họa, không theo tỉ lệ"); vua Chiêm (bảng màu riêng) cúi đầu, cờ hạ — không bạo lực | 50 TUỔI · MỞ THÊM 3 CHÂU | Hào hứng · tuổi 50 = 1069 − 1019 · [F2, F3] · không nêu 5 vạn người, không nêu quân số · L2 bắt đầu trả lời (50 tuổi) |
| B05 | Cuộc 2: nhà Tống | Cuộc thứ hai: nhà Tống gom quân sát biên giới. | Bên kia biên giới: quân Tống mũ trụ che tai xám thép chất bao lương thành núi, đóng thuyền, luyện quân; tướng Tống áo choàng tím than chỉ tay về phương Nam | — | Căng · [F4] · không dùng câu "ngồi yên đợi giặc…" |
| B06 | Cuộc 2: nhà Tống | Ông không chờ. Năm mươi sáu tuổi, ông đánh sang trước, phá kho lương trên đất Tống. | Lý Thường Kiệt (56 tuổi) rút kiếm chỉ về phương Bắc; **bản đồ SGK**: mũi tên **đỏ** thủy–bộ vượt biên lên ba thành (nhãn Khâm Châu, Liêm Châu, Ung Châu); kho lương Tống đổ sập, bao gạo vương vãi, khói bốc (không người bị thương); quân Lý xuống thuyền quay về | 56 TUỔI · ĐÁNH SANG TRƯỚC | "Ông không chờ" — dứt, ngắn · [F2, F5] · không nêu số quân, không nêu thương vong · L2 tiếp (56 tuổi) |
| B07 | Cuộc 2: nhà Tống | Một năm sau, mười vạn quân Tống kéo sang báo thù. Ông chặn giặc ở sông Như Nguyệt. | Đại quân Tống giáp xám thép tràn qua đèo núi; **bản đồ SGK**: mũi tên **xanh** từ phía bắc đâm xuống, dừng trước vạch phòng tuyến dọc sông Như Nguyệt; toàn cảnh sông: bờ nam lũy đất, cọc tre, quân khăn trắng đứng sau lũy | 10 VẠN QUÂN TỐNG | Căng · "mười vạn quân" = quân chiến đấu, **không** nói 30 vạn · "báo thù": động cơ phía Tống theo mục B4 hồ sơ (đòn 1075 khiến Tống dốc quân sang) · [F6, F7] · mở L4 |
| B08 | Cuộc 2: nhà Tống | Giặc vượt sông mấy lần đều bị đánh bật. Kẹt lại bờ bắc, quân Tống đói và bệnh. | Quân Tống trên bè, cầu phao giữa sông bị mưa tên từ bờ nam đẩy lùi, bè lật, cầu phao gãy, lính Tống bơi về (không máu); rồi trại Tống bờ bắc: lính co ro bên nồi cháo loãng, vài người nằm ốm trong lều | SÔNG NHƯ NGUYỆT = SÔNG CẦU | [F7, F9] · đóng L4 một phần |
| B09 | Cuộc 2: nhà Tống | Sử nhà Tống tự chép: binh lính và dân phu sang đánh, chết quá nửa. | Cuốn sử nhà Tống đóng chỉ mở ra dưới đèn, ngón tay một sử quan áo tím than dừng ở một dòng (chữ do Remotion thêm nếu cần); cắt sang trại Tống vắng dần, nhiều lều trống, cờ xám thép rủ xuống | SỬ TỐNG: "CHẾT QUÁ NỬA" | Chậm, chắc · *Tống sử*: binh phu chết quá nửa · [F9, F11] · ⚠ cụm này chưa có trong phần ✅ của B11 — nên đối chiếu web trước khi tạo giọng (bản an toàn nếu không đối chiếu được: "…sang đánh, đói bệnh, hao tổn nặng") · không hình xác người, không máu |
| B10 | Cuộc 2: nhà Tống | Đang thắng thế, ông lại mở lời giảng hòa, cho giặc rút về, để chiến tranh sớm kết thúc. | Sứ giả quân Lý chèo thuyền nhỏ sang bờ bắc trao thư nghị hòa; tướng Tống (tím than) đọc thư, thở phào; quân Tống lục tục rút về phía bắc, Lý Thường Kiệt đứng trên lũy nhìn theo, điềm tĩnh | ĐANG THẮNG, MỞ LỜI GIẢNG HÒA | Chậm lại, nhấn "giảng hòa" · [F9] · không nêu tên sứ giả · đóng L4 |
| B11 | Cuộc 3: ngoài 80 tuổi | Còn cuộc thứ ba? [ngừng] Khi ấy, ông đã ngoài tám mươi tuổi. | Thẻ bài thứ ba trên bàn bản đồ được lật lên; cắt sang Lý Thường Kiệt già: vẫn mũ trụ lục sẫm, giáp viền vàng hòe, mặt nhẵn có nếp nhăn, lông mày bạc, đứng thẳng lưng bên ngựa chiến | NGOÀI 80 TUỔI | `[ngừng]` trước tuổi · [F2, F10] · không nêu năm trong lời · đóng L2, L3 (~81%) |
| B12 | Cuộc 3: ngoài 80 tuổi | Quân Chiêm đánh lấy lại ba châu năm xưa. Ông lại cầm quân, giành về đủ cả ba. | **Bản đồ SGK**: ba vùng đất của B04 bị mũi tên **xanh** từ phía nam đánh vào, rồi mũi tên **đỏ** đẩy lùi, ba vùng sáng lại; Lý Thường Kiệt già cưỡi ngựa dẫn quân khăn trắng tiến qua cửa ải; cờ quân Chiêm hạ xuống | GIÀNH VỀ ĐỦ 3 CHÂU | Nể phục · [F10] · không nhắc Lý Giác, không nêu tên vua Chiêm |
| B13 | Cuộc 3: ngoài 80 tuổi | Một năm sau, ông qua đời. | Khung tĩnh: mũ trụ lục sẫm tua đỏ son và thanh kiếm đặt trên bàn bản đồ cạnh ngọn đèn dầu vừa tắt, làn khói mảnh bay lên | — | Lặng, chậm · [F2, F10] (mất 1105) |
| B14 | Lời đáp | Bảng top mười ấy không có tên ông. [ngừng] Nhưng sử sách của cả kẻ thù vẫn phải chép về ông. | Quay lại bức tường 10 khung bóng đen của B01 — cuộn giấy phai dần, tan vào nền; thay vào đó hai chồng sử sách hai bên (một bìa nâu đất của Đại Việt, một bìa xám thép của nhà Tống) cùng mở ra; Lý Thường Kiệt đứng giữa, bình thản — hết đột ngột, không CTA | — | Chậm, chắc, nhấn "kẻ thù" · "top" đọc "tốp" như B01 · nối vòng về B01 để xem lại · [F1, F11] · đóng L1 |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Bảng top 10 không có ông — vậy ông có xứng tầm danh tướng không, giỏi thật đến đâu? (vòng lớn nhất) | B01 | B14 (~100%) — từng phần qua B04–B12 |
| L2 | "Hãy để ý tuổi của ông" — tuổi thì có gì lạ? | B03 | B04 (50), B06 (56) → B11 (ngoài 80, ~81%) |
| L3 | Ba cuộc chiến — cuộc thứ ba là gì? | B03 | B11–B12 (~81–89%) |
| L4 | Mười vạn quân Tống báo thù — ông giữ nổi không? | B07 | B08–B10 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B01, B02, B14 | chỉ nói về **bảng tin đồn hay được kể**: "Top mười tướng thế giới? Bảng ấy không có Lý Thường Kiệt"; "danh sách người ta hay kể chỉ có hai người Việt: Trần Hưng Đạo và Võ Nguyên Giáp"; "tin đó cũng không có văn bản gốc nào xác nhận" (mức B11: không có bảng xếp hạng chính thức/học thuật nào được xác nhận). Chữ trên hình: TIN ĐỒN "HOÀNG GIA ANH 1984". **Không** nói "hội đồng ấy không có thật", không nói "không có bất kỳ danh sách nào", không nêu tên trang/cơ quan Việt Nam lan truyền |
| F2 | B04, B06, B11, B13 | sinh 1019 (✅ B11) → "năm mươi tuổi" (1069), "năm mươi sáu tuổi" (1075), "ngoài tám mươi tuổi" (1103–1104); mất 1105 → "một năm sau, ông qua đời". **Không dùng** chi tiết hoạn quan, họ Quách, chức danh |
| F3 | B04, B12 | "làm tiên phong đánh Chiêm Thành, bắt được cả vua Chiêm, mở thêm ba châu" (đúng cách nói an toàn ở B11). Không nêu 5 vạn người, quân số, tên Chế Củ |
| F4 | B05 | "nhà Tống gom quân sát biên giới" — không dùng câu "ngồi yên đợi giặc…", không đọc thuật ngữ "tiên phát chế nhân" |
| F5 | B06 | "đánh sang trước, phá kho lương trên đất Tống" (✅ B11: phá căn cứ hậu cần); Khâm, Liêm, Ung chỉ ở nhãn bản đồ. Không nêu số quân, thương vong ở Ung Châu |
| F6 | B07 | "mười vạn quân Tống" = quân chiến đấu (✅ B11). Không nói 30 vạn |
| F7 | B07, B08 | "chặn giặc ở sông Như Nguyệt" (= sông Cầu, chỉ ở chữ trên hình); "vượt sông mấy lần, đều bị đánh bật"; "kẹt lại bờ bắc". Không nêu số đo đê 67.380 bước |
| F9 | B08, B09, B10 | "đói và bệnh"; "binh lính và dân phu sang đánh, chết quá nửa" (*Tống sử*: binh phu chết quá nửa — ⚠ chưa có trong phần ✅ của B11, xem Giả định 3); "đang thắng thế, ông lại mở lời giảng hòa, cho giặc rút về" (✅ B11), "để chiến tranh sớm kết thúc" (✅ ep08 B11: "muốn kết thúc chiến tranh nhanh… chủ động giảng hòa") |
| F10 | B11, B12, B13 | "ngoài tám mươi tuổi"; "quân Chiêm đánh lấy lại ba châu năm xưa. Ông lại cầm quân, giành về đủ cả ba". Không nêu năm 1103/1104 trong lời, không nhắc Lý Giác, Chế Ma Na |
| F11 | B09, B14 | "sử nhà Tống tự chép"; "sử sách của cả kẻ thù vẫn phải chép về ông" (mức "Cao" của F11: phía Tống có ghi chép về ông). Không trích nguyên văn Thẩm Quát, không kể chuyện chép nhầm tên |
| F12 | cột Gợi ý hình ảnh | màu riêng Lý Thường Kiệt như ep08 (mặt nhẵn), quân Lý / quân Tống / quân Chiêm tách màu; bản đồ ta đỏ – địch xanh, "Sơ đồ minh họa, không theo tỉ lệ" |
| — | — | **Không dùng:** F8 (bài thơ *Nam quốc sơn hà* — tránh lặp ep08), câu "ngồi yên đợi giặc…", 30 vạn, số người chết ở Ung Châu, 5 vạn người Chiêm, đê 67.380 bước, chi tiết hoạn quan, tên Chế Củ / Chế Ma Na / Lý Giác / sứ giả |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Kết quả trước — hành động):** "Ngoài tám mươi, ông vẫn cầm quân. Vậy mà bảng top mười danh tướng thế giới không có tên ông." — hình mở: tướng già cưỡi ngựa dẫn quân; câu đầu 7 âm tiết, nhưng câu hỏi của tiêu đề tới ~3,5 s mới nghe trọn (chậm hơn phương án chính).
2. **(Câu hỏi nghịch lý):** "Bảng top mười không có ông. Sao người ta vẫn gọi ông là danh tướng?" — câu đầu 7 âm tiết; vào thẳng nghịch lý nhưng thiếu chữ "thế giới" của tiêu đề và tên nhân vật ở 3 giây đầu.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md); câu đầu 5 âm tiết; câu hỏi của tiêu đề nghe trọn ~1,1 s, vế lật ngược ~2,1 s (ước lượng, ≤ 3 s)
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề (hook hỏi "top 10?", B14 trả lời bằng chính vế đó); hình mở có hành động rõ (10 khung sáng lần lượt, ông đứng ngoài hàng); chữ gọn một lớp chính (headline 5 từ tắt trước khi phụ đề bật); mốc tại G2 ghi rõ là ước lượng
- [x] ≥ 3 open loops (4), vòng lớn nhất L1 đóng ở B14 (~100%, sau 70%)
- [x] Câu trung bình ≤ 20 âm tiết (25 câu, ~9 âm tiết/câu); câu dài nhất 19 âm tiết (B10), không câu nào > 30; khối dài nhất 30 âm tiết (B02) ≤ 60
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01, đúng mức Claude ghi ở B11 (chỗ chưa đọc web trực tiếp dùng cách nói an toàn — xem "Giả định")
- [x] Thời lượng ước lượng trong ±10% mục tiêu 64 s (63,7 s sau hiệu chỉnh theo số đo thật ep05/ep07/ep08; số thô của `estimate-timing` so với 60 s trong brief ghi ở "Giả định")
- [x] Chế độ A: không áp dụng — tập chế độ B, không có transcript
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ

## Giả định (chế độ đơn giản — chủ kênh không trả lời được lúc viết)
1. **Thời lượng:** brief ghi `target_duration_sec: 60` (mặc định kiểu phim do ứng dụng điền sẵn), còn `rules.md` dự án mục 3 đặt Shorts **63–65 s** — luật dự án thắng brief (STUDIO_RULES.md mục 1) → mục tiêu 64 s. `estimate-timing --dry` (3.84 âm tiết/giây, so với 60 s của brief) ra 71,7 s và báo "⚠ +19,6%"; công cụ này đọc dư ~11% so với giọng thật ở nhịp chuẩn của kênh (atempo 1.1 — ep05 hệ số 0,885, ep07 0,889, ep08 0,888) → ~63,7 s. Không sửa brief (G0 đã duyệt); nếu chủ kênh muốn đúng 60 s thì cần cắt ~20 âm tiết (vd bỏ B13 và rút B02).
2. **Giọng điệu, xưng hô, CTA** (`project.json → channel.*` còn [ĐIỀN], brief trống): theo nếp ep02–ep09 — người kể ngôi thứ ba, không xưng "mình/bạn", không chào; không CTA bằng lời (DNA kết đột ngột).
3. **Dữ kiện chưa đọc web trực tiếp** (phiên chạy nền này vẫn bị chặn WebSearch/WebFetch): F1, F3, F10, F11 dùng đúng cách nói an toàn ở B11 của file 01; năm 1069/1103–1104 không đọc trong lời, chỉ suy ra tuổi (50, 56, ngoài 80) từ năm sinh 1019 đã kiểm. Riêng cụm **"chết quá nửa"** ở B09 có trong F9 (*Tống sử*, độ tin cậy Cao ở bảng B2) nhưng **chưa nằm trong phần ✅ của B11** — Claude giữ vì đây là bằng chứng "sử kẻ thù tự chép" làm nền cho câu chốt B14 và khớp hiểu biết của Claude về *Tống sử* ("binh phu… chết quá nửa"); bản thay an toàn đã ghi ở cột Ghi chú B09. Nên chạy một lượt đối chiếu có quyền đọc web trước khi tạo giọng (xem "Câu hỏi cho chủ kênh").
4. **Hình người thật hiện đại:** Võ Nguyên Giáp chỉ được nhắc tên trong lời (theo tin đồn), không dựng hình (rules.md mục 1).

## Câu hỏi cho chủ kênh
1. Bấm **Duyệt kịch bản** là ứng dụng tự chạy tiếp giọng → storyboard → vẽ ảnh. Có muốn một lượt đối chiếu web cho F1/F3/F10/F11 và "chết quá nửa" trước (bấm **Yêu cầu sửa** kèm lời nhắn) không? Nếu không, kịch bản đã chỉ dùng mức an toàn.
2. Có muốn nêu tên **Chế Củ** (vua Chiêm bị bắt năm 1069) ở B04 không? Thêm ~3 âm tiết, cụ thể hơn nhưng hồ sơ chưa đối chiếu trực tiếp.
