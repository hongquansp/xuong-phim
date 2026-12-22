---
ep_id: ep03_prehistoric_fire
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep03_prehistoric_fire G2"
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 60
estimated_duration_sec: 59.7   # node _workflows/bin/studio.mjs estimate-timing <ep_id> --dry (-0,4% so với 60; trong khoảng 45–65 s của rules.md)
syllables: 176
tts_voices: "Fire Keeper=pFZP5JQG7iQjIQuC4Bku"   # vai riêng của tập — kho guest_voices: "Phụ nữ, Anh" (giọng nữ người lớn, khác hẳn giọng Mia)
reviewed: 02_script_review.md   # AI soát (agy) — xem cuối file soát
updated: 2026-12-06
---

# Kịch bản thu âm — ep03_prehistoric_fire

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), một người nói. Cột **Thoại đọc** là tiếng Anh, đọc đúng từng chữ; cột **Dịch tiếng Việt** để chủ kênh duyệt (công cụ không đọc cột này). `[pause]` = ngừng ~0,6 giây.
> **Vai:** `Professor Oops`, `Mia`, `Leo` (giọng trong brief) · `Fire Keeper` — người giữ lửa thời đồ đá, **không tên**, thông minh và khéo tay (giọng ở frontmatter: giọng nữ người lớn, Anh). Không có Người dẫn riêng.

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** xem thầy Oops dập tắt ngọn lửa duy nhất của một nhóm người thời đồ đá, cố nhóm lại ba lần đều hỏng — rồi vô tình làm tóe đúng tia lửa; và biết người xưa thật sự tạo lửa thế nào (đá lửa + quặng pyrit + bùi nhùi), cùng dấu vết tạo lửa cổ nhất từng tìm thấy.
- **Thông điệp cốt lõi (1 câu):** không phải hai hòn đá nào đập vào nhau cũng ra lửa — đá lửa phải cạo vào quặng pyrit để bắn ra hạt cháy, rơi vào bùi nhùi khô; và con người đã giữ lửa trời rất lâu trước khi để lại dấu vết tự tạo lửa.
- **Khung cấu trúc:** khung 8 nhịp của `rules.md` mục 4, **đúng thứ tự**: hành động kỳ quặc (B01) → đặt cược (B02–B03) → kẻ chế giễu + Leo phụ họa (B04–B05) → bằng chứng giả (B06) → leo thang nhịp ba (B07–B10) → cú lật (B11) → giải thích + sự thật (B12–B14) → punchline (B15–B16). Nhịp theo DNA `dna_kechuyen_nghichly_nhanvat_short`: "chỗ trông như vô dụng (hòn "vàng giả" của Leo) hóa ra là chìa khóa", ba lần thử leo thang, kết đột ngột không CTA.
- **Hành trình cảm xúc:** sốc buồn cười (dập tắt lửa) → "toang" (đêm nay chết cóng) → cười vì ba lần sửa hỏng → bất ngờ (tia lửa từ hòn vàng giả) → "à ra thế" → cười ở câu chốt.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook, tiêu đề, hình mở và phần kết cùng một trọng tâm — người tiền sử tạo lửa bằng cách nào):** thầy dập tắt ngọn lửa duy nhất → nhóm lại bằng cách nào → hóa ra cần đúng hòn đá → người xưa thật sự làm vậy. Tiêu đề dự kiến cùng trọng tâm, vd "How Cavemen Made Fire (After I Put It Out)" *(Người tiền sử tạo ra lửa thế nào — sau khi tôi dập tắt nó)* — skill 06 chốt.
- **Cụm gây tò mò cần nghe trọn:** "I just put out their only fire." *(Tôi vừa dập tắt ngọn lửa duy nhất của họ.)* — 8 âm tiết, ngắn hơn hook ep01/ep02 (11 âm tiết, đo thật 2,7–3,0 s). Mốc kết thúc **ước lượng ~2,2–2,5 s**; skill 04 đo lại bằng timing thật.
- **Cách hiện chữ:** phụ đề karaoke + nhãn nhỏ "~400,000 YEARS AGO" góc trên (hộp chữ thường); không headline lớn.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "I just put out…" *(Tôi vừa dập tắt…)* | Khung 0: trong hang đá, thầy Oops cầm chai nước dốc ngược, nước xối thẳng xuống bếp lửa — khói trắng bốc lên | phụ đề karaoke · nhãn "~400,000 YEARS AGO" |
| 1–2 s | "…their only fire." *(…ngọn lửa duy nhất của họ.)* | Bếp chỉ còn than đen bốc khói; người giữ lửa đứng sững phía sau | phụ đề karaoke |
| 2–3 s | (sang B02) | Người giữ lửa trừng mắt nhìn thầy | — |

## Kịch bản

| ID | Chương | Vai | Thoại đọc | Dịch tiếng Việt | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| B01 | Hook | Professor Oops | I just put out their only fire. | Tôi vừa dập tắt ngọn lửa duy nhất của họ. · Chữ: KHOẢNG 400.000 NĂM TRƯỚC | Nền: trong hang đá thời đồ đá, ánh chiều ngoài cửa hang. Thầy (tư thế mới) dốc ngược chai nước xối xuống bếp lửa; khói trắng bốc lên; người giữ lửa đứng sững phía sau | ~400,000 YEARS AGO | Nhịp 1. Ngượng mà tỉnh bơ, nhanh. "Ngọn lửa duy nhất" là chuyện hư cấu của nhóm người trong truyện. Nhãn có con số cụ thể theo `rules.md` mục 4 nhịp 1: mốc của dấu vết tạo lửa cổ nhất từng tìm thấy [F5] — nối với B14; không gắn địa điểm (hộp chữ thường) |
| B02 | Đặt cược | Fire Keeper | That fire came from lightning! Tonight we freeze! | Ngọn lửa đó từ sét đánh mà có! Đêm nay chúng ta chết cóng! | Người giữ lửa (tư thế giận dữ) chỉ vào bếp than tắt; ngoài cửa hang tuyết bắt đầu rơi | — | Nhịp 2 (cái giá). Hoảng và giận. Chi tiết hư cấu của truyện, khớp hồ sơ: con người dùng và giữ lửa tự nhiên (sét, cháy rừng) rất lâu trước khi có dấu vết tự tạo lửa [F1, F2 — B5 hiểu lầm 2] |
| B03 | Đặt cược | Professor Oops | Relax. I brought a lighter. | Bình tĩnh. Tôi có mang bật lửa. | Thầy tự tin giơ cái bật lửa nhỏ (không logo) | — | Nhịp 2. Tự tin thái quá |
| B04 | Chế giễu | Mia | A lighter. In the Stone Age. | Bật lửa. Ở thời đồ đá. | Mia khoanh tay tỉnh bơ (`mia_to_bo`) | — | Nhịp 3 (kẻ chế giễu, 6 từ). Khô khốc, ngắt từng cụm |
| B05 | Chế giễu | Leo | And I found gold! | Còn con thì nhặt được vàng! | Leo giơ cao một hòn đá vàng óng lấp lánh (quặng pyrit — "vàng của kẻ ngốc"), mặt sung sướng | — | Nhịp 3 (Leo phụ họa). Cài sẵn hòn "vàng" cho cú lật B11. Hồn nhiên |
| B06 | Bằng chứng giả | Professor Oops | It's empty! My Clicker says fire is gone forever! | Hết ga rồi! Máy Clicker báo lửa mất vĩnh viễn rồi! · Chữ: LỬA: MẤT VĨNH VIỄN | Bật lửa bấm tách tách không ra lửa; cận máy Chrono-Clicker: đèn ăng-ten ĐỎ; thầy hoảng (`oops_hoang`, bản đèn đỏ) | FIRE: GONE FOREVER | Nhịp 4 (bằng chứng giả — tưởng phá hỏng lịch sử thật). Hoảng, nhanh dần. Chữ dạng **alert** (rules.md mục 1) |
| B07 | Ba lần sửa | Professor Oops | Fix one: I bang two flint rocks together. | Cách sửa thứ nhất: tôi đập hai hòn đá lửa vào nhau. · Chữ: CÁCH SỬA 1 | Thầy đập hai hòn đá lửa xám vào nhau — chỉ lóe một chớp sáng nhỏ, không tia lửa nào bay ra | FIX 1 | Nhịp 5, lần 1. Tự tin. Chữ dạng **sticker hồng** |
| B08 | Ba lần sửa | Mia | Flint on flint? Just a cold little flash. | Đá lửa đập đá lửa à? Chỉ lóe một chớp lạnh tí xíu thôi. | Phóng to chỗ hai hòn đá va nhau: chớp sáng xanh nhạt rồi tắt ngay | — | Nhịp 5. Đá lửa đập đá lửa chỉ phát chớp sáng lạnh (phát quang khi nứt tinh thể), không bắn hạt cháy [F8] |
| B09 | Ba lần sửa | Leo | I'll rub two sticks! | Để con cọ hai que củi! · Chữ: CÁCH SỬA 2 | Leo hì hục cọ hai que củi — que ướt nhỏ nước tong tong | FIX 2 | Nhịp 5, lần 2. Hăng hái (chữ FIX 2 dạng **sticker xanh dương**, Leo không đọc đề mục) |
| B10 | Ba lần sửa | Professor Oops | Those are wet! Fix three: I smash the flint on Leo's gold. | Que ướt mà! Cách sửa thứ ba: tôi đập hòn đá lửa vào cục vàng của Leo. · Chữ: CÁCH SỬA 3 | Thầy bực mình đập hòn đá lửa xuống hòn đá vàng óng trên tay Leo | FIX 3 | Nhịp 5, lần 3 — tệ nhất. Gỗ ướt không cọ ra lửa được [F10]. Chữ dạng **sticker xanh lá** |
| B11 | Cú lật | Fire Keeper | Sparks! Quick, the dry fungus! [pause] We can make fire! | Tia lửa! Nhanh, đưa miếng nấm khô đây! Chúng ta tự tạo được lửa rồi! · Chữ: LỬA! | Một chùm tia lửa vàng cam bắn ra, rơi vào miếng nấm khô trên tay người giữ lửa — đốm than hồng, rồi thổi bùng thành ngọn lửa nhỏ | FIRE! | Nhịp 6 (cú lật). Ngỡ ngàng rồi vỡ òa. Người giữ lửa là người hiểu ra ngay — người xưa khéo léo (brief mục 2). Tia lửa pyrit nhỏ, cần bùi nhùi như nấm khô để bắt [F7, F9]. Chữ "FIRE!" dạng **sticker cam** |
| B12 | Sự thật | Mia | That's not gold. It's pyrite. Flint shaves off tiny bits that burn in the air. The dry fungus catches the spark. | Đó không phải vàng. Đó là quặng pyrit. Đá lửa cạo ra những hạt cực nhỏ bốc cháy ngay trong không khí. Miếng nấm khô hứng lấy tia lửa. · Chữ: ĐÁ LỬA + PYRIT = TIA LỬA | Hình giải thích (không nhân vật): phóng to — mép đá lửa cạo vào pyrit, các hạt nhỏ bắn ra sáng rực; tia lửa rơi vào thớ nấm khô thành đốm than hồng | FLINT + PYRITE = SPARKS | Nhịp 7 (giải thích). Giọng giảng giải rõ ràng. "pyrite" đọc "PIE-rite". Đá lửa cạo ra hạt sắt sunfua, các hạt oxy hóa tỏa nhiệt thành tia lửa [F7]; bùi nhùi nấm giữ tia lửa thành than hồng [F9]. Không nói số độ (B11 hồ sơ). Nghe kiểm riêng chữ "pyrite" ngay sau khi tạo giọng. Hộp chữ thường |
| B13 | Sự thật | Mia | Humans kept fires from lightning long before our earliest evidence of making one. | Con người đã giữ những ngọn lửa do sét đánh từ rất lâu trước bằng chứng sớm nhất ta có về việc tự tạo lửa. | Đồng cỏ: sét đánh cháy một thân cây; bóng người cầm cành lửa đưa vào hang; dải thời gian kéo dài | — | Nhịp 7 (sự thật lịch sử). Dùng lửa có kiểm soát từ khoảng 1 triệu năm trước (hang Wonderwerk) [F1, F2]; nguồn lửa tự nhiên (sét, cháy rừng) theo B5 hiểu lầm 2; bằng chứng tự tạo lửa muộn hơn nhiều [F4, F5]. Nói "our earliest evidence" — không khẳng định lúc con người lần đầu biết tạo lửa (B11 hồ sơ) |
| B14 | Sự thật | Mia | The oldest evidence we've found: pyrite at a hearth in England, about four hundred thousand years ago. | Bằng chứng cổ nhất từng tìm thấy: quặng pyrit bên một bếp lửa ở nước Anh, khoảng bốn trăm nghìn năm trước. · Chữ: NƯỚC ANH, ~400.000 NĂM TRƯỚC | Hố khảo cổ: hai mảnh pyrit nhỏ nằm cạnh nền đất nung đỏ và rìu đá nứt vì lửa (không chữ, không biển hiệu) | ENGLAND, ~400,000 YEARS AGO | Nhịp 7. Barnham (Suffolk), Nature 12/2025: nền đất nung + 2 mảnh pyrit — nói "the oldest evidence we've found", không nói "lần đầu tiên con người tạo lửa" [F5, B11 hồ sơ]. Hộp chữ thường |
| B15 | Kết | Mia | You smashed rocks in a tantrum. | Thầy đập đá vì cáu thôi mà. | Thầy chống nạnh bên đống lửa vừa nhóm (`oops_tu_tin`), máy chuyển lại XANH; Mia ôm trán (`mia_om_dau`) | — | Nhịp 8. Khô khốc |
| B16 | Kết | Professor Oops | A historic tantrum. | Một cơn cáu đi vào lịch sử. | Thầy cười trừ (`oops_cuoi_tru`); người giữ lửa phía sau giơ hai hòn đá đánh lửa lia lịa, cả nhóm sưởi ấm — cắt ngay, không màn hình outro | — | Punchline, cắt ngay khi dứt câu (`rules.md` mục 4 nhịp 8) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Dập tắt lửa rồi — nhóm lại kiểu gì giữa thời đồ đá? | B01 | B11 |
| L2 | Máy báo đỏ — lửa mất vĩnh viễn thật à? (vòng lớn nhất — đặt cược của cả tập) | B06 | B15 (máy chuyển lại xanh) |
| L3 | Hòn "vàng" của Leo để làm gì? | B05 | B11–B12 |
| L4 | Người xưa thật sự tạo ra lửa từ bao giờ? | B13 | B14 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1, F2 (+ B5 hiểu lầm 2) | B02, B13 | "That fire came from lightning" (người trong truyện giữ lửa trời); "Humans kept fires from lightning long before our earliest evidence of making one" |
| F4, F5 (theo B11 hồ sơ) | B01 (chữ), B13, B14 | "our earliest evidence of making one"; "The oldest evidence we've found: pyrite at a hearth in England, about four hundred thousand years ago" · chữ "~400,000 YEARS AGO", "ENGLAND, ~400,000 YEARS AGO" |
| F7 | B11, B12 | "That's not gold. It's pyrite. Flint shaves off tiny bits that burn in the air" · chữ "FLINT + PYRITE = SPARKS" (không nói số độ) |
| F8 | B08 | "Flint on flint? Just a cold little flash." |
| F9 | B11, B12 | "Quick, the dry fungus!"; "The dry fungus catches the spark." |
| F10 | B10 | "Those are wet!" (gỗ ướt không cọ ra lửa) |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Phủ định niềm tin)** "Banging two rocks together doesn't make fire." *(Đập hai hòn đá vào nhau không ra lửa đâu.)* — đúng trọng tâm [F8] nhưng mất hành động hài ở khung 0.
2. **(Kết quả trước)** "I made the Stone Age's worst campfire." *(Tôi làm ra đống lửa trại tệ nhất thời đồ đá.)* — vui nhưng mơ hồ hơn, không có "cái giá" rõ như dập tắt lửa.

## Câu hỏi cho chủ kênh
- Không có câu hỏi chặn. Giả định: người giữ lửa là nữ (giọng "Phụ nữ, Anh" trong kho, khác giọng Mia); bối cảnh "thời đồ đá" chung chung. Áp kiểu chữ Shorts mới theo `rules.md` mục 1.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md), ý gây tò mò nghe trọn mục tiêu ≤ 2 s/chậm nhất 3 s ở nhịp đọc tự nhiên
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 được ghi là ước lượng
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu
- [x] Chế độ A: `studio.mjs overlap` không phát hiện chuỗi trùng — *không áp dụng (chế độ B); kiểm thêm với phụ đề 6 video kênh mẫu theo `rules.md` mục 4*
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
