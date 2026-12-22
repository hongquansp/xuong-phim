---
ep_id: ep03_prehistoric_fire
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep03_prehistoric_fire G2 (2026-12-07, bản rút gọn 12 khối). Trước đó: Đã duyệt 2026-12-07 (chủ kênh gõ /approve ep03_prehistoric_fire G2). Lồng tiếng thật ra ~71 s (giọng đọc 3,1 âm tiết/giây, ước lượng trước đó dùng 4,0) — vượt mức 65 s của rules.md; thử 4 giọng, 3 model, tạo lại theo seed: không dưới 69 s. Chủ kênh chọn \"Rút gọn còn ~62 giây\" (2026-12-07) → bỏ câu \"In real life, early humans kept natural fires…\" (gộp \"In real life\" vào câu bằng chứng ở Anh), bỏ vế \"All fall, the keeper's fire roars\", rút gọn câu đặt cược. Trả về review để chủ kênh duyệt lại (luật lõi mục 4, quy tắc 4)."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 60
estimated_duration_sec: 62.5   # tính từ thời lượng ĐO THẬT từng khối (giọng Liam, eleven_v4, lần lồng tiếng 2026-12-07) cho các khối giữ nguyên + ước các khối sửa theo cùng nhịp; khe giữa khối 0,15 s. Bản đủ 13 khối đo thật 70,8–72,7 s
syllables: 189
updated: 2026-12-06
reviewed: 02_script_review.md   # AI soát (agy) — xem cuối file soát
---

# Kịch bản thu âm — ep03_prehistoric_fire (bản làm lại theo phong cách kênh mẫu)

> **Cách đọc bảng:** mỗi dòng là một **khối lời kể** (`B01`, `B02`…). **Một người kể duy nhất** (giọng trong brief) đọc cả bài, kể cả hai câu thoại ngắn của nhân vật (trong ngoặc kép). Cột **Thoại đọc** là tiếng Anh, đọc đúng từng chữ; cột **Dịch tiếng Việt** để chủ kênh duyệt (công cụ không đọc cột này).
> **Nhân vật của tập** (không tên, chỉ thuộc tập này — `characters/char_2d_trong_3d.md`): **cậu bé** (the kid) · **người giữ lửa** (the fire keeper) · vài người trong bộ lạc.
> Bản trước (thầy Oops dập lửa, ba nhân vật, xuyên không) bỏ theo lời chủ kênh 2026-12-06 — lưu ở `_luu_tru_ban_oops/`.

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** xem một cậu bé tiền sử bị cả bộ lạc cười vì đêm nào cũng đập một hòn đá vàng vô dụng — cho tới khi ngọn lửa duy nhất tắt giữa bão tuyết; và biết người xưa thật sự tạo lửa thế nào (đá lửa + quặng pyrit + nấm khô), cùng bằng chứng tạo lửa cổ nhất từng tìm thấy.
- **Thông điệp cốt lõi (1 câu):** hòn đá bị chê là "vàng của kẻ ngốc" lại là chìa khóa — đá lửa cạo vào pyrit bắn ra hạt cháy, nấm khô bắt lấy; còn rất lâu trước đó, con người chỉ biết giữ lửa trời.
- **Khung cấu trúc:** DNA `dna_kechuyen_nghichly_nhanvat_short` (kênh mẫu), đúng thứ tự 5 đoạn: hành động trông như vô ích + con số & đặt cược (B01–B02, 0–17%) → kẻ chế giễu (B03) → cách "chuẩn" thắng trước (B04 + hình đống lửa của người giữ lửa ở B03–B04) → leo thang ba mốc thời gian, biến số tự nhiên (B05–B07) → cú lật + giải thích bằng hình + sự thật + khung phản ứng ≤ 1,5 s rồi cắt (B08–B12). Không CTA.
- **Hành trình cảm xúc:** tò mò (cậu đập đá làm gì?) → buồn cười (bị chê) → lo (mùa đông, lửa tắt) → bật cười (người giữ lửa nhìn trời — không có sét) → bất ngờ (tia lửa bén) → "à ra thế" → cười ở câu chốt.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook, tiêu đề, hình mở và phần kết cùng một trọng tâm — người tiền sử tạo lửa bằng cách nào):** cậu bé đập hòn đá vàng → vì sao → hóa ra đó là cách tạo lửa → người xưa thật sự làm vậy. Tiêu đề dự kiến cùng trọng tâm, vd "How Cavemen Actually Made Fire" *(Người tiền sử thật sự tạo ra lửa thế nào)* — skill 06 chốt.
- **Cụm gây tò mò cần nghe trọn:** "For thirty nights, he strikes this yellow rock." *(Suốt ba mươi đêm, cậu đập vào hòn đá vàng này.)* — 10 âm tiết; mốc kết thúc **ước lượng ~2,3–2,6 s**; skill 04 đo lại bằng timing thật.
- **Cách hiện chữ:** chỉ phụ đề 1–3 từ mỗi nhịp kiểu kênh mẫu (trắng viền đen, ~70% chiều cao khung); không headline, không nhãn tên.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "For thirty nights…" *(Suốt ba mươi đêm…)* | Khung 0: **góc thấp cận cảnh** — tay cậu bé đập hòn đá lửa xám vào hòn đá vàng óng sát ống kính, tia lửa tóe; hậu cảnh sâu: thung lũng tuyết chạng vạng, cửa hang có đốm lửa nhỏ xa xa | phụ đề "For thirty nights" |
| 1–2 s | "…he strikes this yellow…" | **Lia nhanh** sang trung cảnh: cậu bé quỳ trên mỏm đá, mặt bình thản, tay vẫn đập | phụ đề theo cụm |
| 2–3 s | "…rock, and every night…" | Cận vật thể: tia lửa rơi xuống đá lạnh và tắt | phụ đề theo cụm |

## Kịch bản

| ID | Chương | Thoại đọc | Dịch tiếng Việt | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | One Fire | For thirty nights, he strikes this yellow rock, and every night, the sparks die. | Suốt ba mươi đêm, cậu đập vào hòn đá vàng này, và đêm nào tia lửa cũng tắt. | (1) Góc thấp cận cảnh sát tay: đá lửa xám đập vào hòn đá vàng óng, tia lửa tóe; hậu cảnh sâu là thung lũng tuyết chạng vạng và cửa hang có đốm lửa xa. (2) Lia nhanh sang trung cảnh cậu bé quỳ trên mỏm đá, mặt bình thản. (3) Cận vật thể: tia lửa rơi xuống đá lạnh, lụi dần. (4) Toàn cảnh góc cao: đêm trăng, cậu bé nhỏ xíu trên mỏm đá giữa thung lũng tuyết | — | Hook: hành động trông như vô ích + con số (DNA quy tắc 1), thì hiện tại như kênh mẫu; cụm gây tò mò là 10 âm tiết đầu. "Thirty nights" là chi tiết hư cấu của truyện. Dùng "strikes" (không dùng "smashed" — tiếng lóng Mỹ còn nghĩa "say xỉn", AI soát). Tia lửa pyrit nhỏ, tắt nhanh nếu không có bùi nhùi [F9] |
| B02 | One Fire | His tribe's only fire came from lightning. If it goes out, it's gone. | Ngọn lửa duy nhất của bộ lạc cậu lấy từ sét đánh. Nếu nó tắt là mất luôn. | (1) Máy bay vòng quanh đống lửa lớn trong cửa hang, cả bộ lạc ngồi sưởi. (2) Chớp nhoáng: sét đánh cháy một cành cây. (3) Cận mặt người giữ lửa sáng ánh lửa | — | Đặt cược. Chi tiết hư cấu của bộ lạc trong truyện (họ không biết tự tạo lửa), khớp hồ sơ: con người dùng và giữ lửa tự nhiên rất lâu trước dấu vết tự tạo lửa [F1, F2 — B5 hiểu lầm 2] |
| B03 | One Fire | The fire keeper laughs: "Rocks don't make fire, kid. Lightning does." | Người giữ lửa bật cười: "Đá không tạo ra lửa đâu nhóc. Sét mới tạo ra lửa." | (1) Góc thấp: người giữ lửa cao lớn chống gậy đuốc, cười ngửa cổ. (2) Cận mặt cậu bé tỉnh bơ, vẫn cầm hòn đá vàng | — | Kẻ chế giễu, câu thoại ≤ 10 từ (DNA quy tắc 3) — người kể đọc, giọng hơi trêu chọc |
| B04 | Winter | Flint on flint makes a cold flash. Wet sticks, nothing. | Đá lửa đập đá lửa chỉ lóe một chớp sáng lạnh. Que ướt thì chẳng có gì xảy ra. | (1) Một người trong bộ lạc đập hai hòn đá lửa — lóe chớp xanh trắng lạnh, không bén. (2) Người khác cọ hai que ướt nhỏ nước — không có gì | — | Những cách khác của bộ lạc đều hỏng — củng cố lời người giữ lửa (mưa mùa thu làm que ướt). Đá lửa đập đá lửa chỉ lóe chớp lạnh [F8]; gỗ ướt không cọ ra than hồng [F10] |
| B05 | Winter | Then winter comes. Day one, snow. Day three, soaked wood. Day five, one ember. | Rồi mùa đông tới. Ngày một, tuyết rơi. Ngày ba, củi ướt sũng. Ngày năm, chỉ còn một cục than hồng. · Chữ: NGÀY 1 · NGÀY 3 · NGÀY 5 | (1) Tuyết đổ xuống cửa hang. (2) Đống củi ướt sũng nhỏ nước. (3) Cận vật thể: ngọn lửa co lại còn một cục than hồng | DAY 1 · DAY 3 · DAY 5 | Leo thang ba mốc thời gian (DNA đoạn 54–74%); cách "chuẩn" của người giữ lửa thắng thể hiện bằng hình ở B03–B04 (đống lửa cháy to, bộ lạc ấm áp). Mỗi mốc một nhãn ngắn |
| B06 | Winter | That night, a blizzard hits, and the fire goes out. | Đêm đó, bão tuyết ập tới, và ngọn lửa tắt. | (1) Toàn cảnh: bão tuyết quét vào cửa hang, vệt tuyết bay ngang. (2) Cục than tắt, sợi khói mảnh, cả hang chuyển tông xanh lạnh | — | Biến số tự nhiên lật thế cờ |
| B07 | Sparks | Everyone looks at the keeper, and he looks at the sky. No lightning. | Cả bộ lạc nhìn người giữ lửa, còn ông nhìn lên trời. Không có sét. | (1) Cả nhóm cùng quay đầu nhìn người giữ lửa. (2) Góc thấp: người giữ lửa ngước nhìn qua cửa hang. (3) Trời xám, tuyết rơi, không một tia sét | — | Nhịp hài, nối lại câu chế giễu ở B04 |
| B08 | Sparks | The kid grabs flint, the yellow rock, and dry fungus. | Cậu bé chộp lấy đá lửa, hòn đá vàng và nấm khô. | (1) Góc thấp: cậu bé bước ra giữa hang, một tay cầm đá lửa xám, một tay giơ hòn đá vàng. (2) Cận tay: rút mẩu nấm khô màu nâu từ túi da | — | Mảnh ghép còn thiếu: bùi nhùi nấm khô [F9] |
| B09 | Sparks | Strike, strike. A spark lands. He blows, and there's fire. | Đập, đập. Một tia lửa rơi xuống. Cậu thổi, và có lửa rồi. | (1) Cận vật thể: đá lửa đập vào pyrit hai lần, tia lửa rơi lên nấm khô, đốm than hồng. (2) Cậu bé chu miệng thổi. (3) Lửa bùng lên, ánh cam tràn khắp hang (đổi tông ấm) | — | Cú lật. Đập vài lần mới bén — không nói "một phát ăn ngay" [F7, F9] |
| B10 | Sparks | That yellow rock was pyrite, fool's gold. Flint scrapes off tiny flecks of it that burn in the air, and dry fungus catches them. | Hòn đá vàng đó là quặng pyrit, "vàng của kẻ ngốc". Đá lửa cạo ra những mẩu cực nhỏ từ hòn đá đó, chúng bốc cháy ngay trong không khí, và nấm khô bắt lấy chúng. · Chữ: PYRIT = VÀNG CỦA KẺ NGỐC | Hình giải thích, không nhân vật: (1) cận cảnh đá lửa cạo vào pyrit, những hạt nhỏ bắn ra cháy sáng. (2) Máy lia xuống: tia lửa rơi trên miếng nấm khô, đốm than hồng lan ra | PYRITE = FOOL'S GOLD | Cơ chế: đá lửa bào ra hạt pyrit, hạt cháy trong không khí [F7]; "vàng của kẻ ngốc" [D1 hồ sơ]; tia lửa pyrit nhỏ, cần bùi nhùi nấm [F9]. Không nói số độ (B11 hồ sơ). Đọc "pyrite" = PIE-rite — nghe kiểm sau khi tạo giọng |
| B11 | Sparks | In real life, the oldest evidence we've found: pyrite at a hearth in England, about four hundred thousand years ago. | Ngoài đời thật, bằng chứng cổ nhất từng tìm thấy: quặng pyrit bên một bếp lửa ở nước Anh, khoảng bốn trăm nghìn năm trước. · Chữ: NƯỚC ANH, ~400.000 NĂM TRƯỚC | Hố khảo cổ: nền đất nung đỏ, hai mảnh pyrit, rìu đá nứt vì lửa | ENGLAND, ~400,000 YEARS AGO | Chuyển từ truyện sang sự thật ("In real life"). Barnham (Suffolk), Nature 12/2025: nền đất nung + 2 mảnh pyrit — "the oldest evidence we've found", không nói "lần đầu tiên con người tạo lửa" [F5, B11 hồ sơ]. Nghe kiểm "hearth" (dễ nghe thành "heart") sau khi tạo giọng |
| B12 | Sparks | The keeper whispers: "Got another one?" | Người giữ lửa thì thầm: "Còn hòn nào nữa không?" | Cận mặt người giữ lửa há hốc nhìn hòn đá vàng, rồi chìa tay xin — cắt ngay khi dứt câu | — | Khung phản ứng ngắn rồi cắt, không outro (DNA quy tắc 8); câu thoại 6 âm tiết, có động từ dẫn để rõ là lời người giữ lửa (AI soát) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Người tiền sử thật sự tạo lửa bằng cách nào? (vòng lớn nhất — lời hứa của tiêu đề) | B01 | B10 (cơ chế) → B11 (bằng chứng thật, ~85–90% thời lượng) |
| L2 | Cậu bé đập hòn đá vàng đó để làm gì? | B01 | B09–B10 |
| L3 | Ngọn lửa duy nhất có qua nổi mùa đông không? | B02 | B06 |
| L4 | Không có sét thì lấy lửa đâu ra? | B07 | B09 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1, F2 (+ B5 hiểu lầm 2) | B02 | "His tribe's only fire came from lightning" (chi tiết hư cấu của bộ lạc, khớp hồ sơ: con người dùng và giữ lửa tự nhiên rất lâu trước dấu vết tự tạo lửa) |
| F5 (theo B11 hồ sơ) | B11 | "In real life, the oldest evidence we've found: pyrite at a hearth in England, about four hundred thousand years ago" · chữ "ENGLAND, ~400,000 YEARS AGO" |
| F7 (+ D1) | B08, B09, B10 | "The kid grabs flint, the yellow rock"; "That yellow rock was pyrite, fool's gold. Flint scrapes off tiny flecks of it that burn in the air" · chữ "PYRITE = FOOL'S GOLD" (không nói số độ) |
| F8 | B04 | "Flint on flint makes a cold flash" |
| F9 | B01, B08, B09, B10 | "and every night, the sparks die"; "and dry fungus"; "and dry fungus catches them" |
| F10 | B04 | "Wet sticks, nothing." |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Đặt cược)** "His tribe has one fire. Tonight, it dies." *(Bộ lạc của cậu chỉ có một ngọn lửa. Đêm nay, nó tắt.)* — mở bằng cái giá, nhưng hành động ở khung 0 kém lạ hơn.
2. **(Phủ định niềm tin)** "Two rocks won't make fire. Unless one is this." *(Hai hòn đá không ra lửa đâu. Trừ khi một hòn là thứ này.)* — đúng trọng tâm [F8, F7] nhưng lộ đáp án sớm.

## Câu hỏi cho chủ kênh
- **Giọng kể:** Claude đề xuất **Liam** (nam Mỹ trẻ, nhiều năng lượng — gần hồ sơ giọng kênh mẫu nhất). Nghe thử 3 giọng cùng một câu mẫu (không phải câu trong kịch bản) ở `assets/voice/_audition/`: `01_liam…__v4.mp3` · `02_will…__v4.mp3` · `03_brian…__v4.mp3`. Chọn giọng khác thì báo, Claude đổi trong brief trước khi lồng tiếng.
- Giả định: cậu bé là nam, người giữ lửa là ông già; câu chuyện hư cấu, bối cảnh "thời đồ đá" chung chung.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md), ý gây tò mò nghe trọn mục tiêu ≤ 2 s/chậm nhất 3 s ở nhịp đọc tự nhiên
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 được ghi là ước lượng
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu
- [x] Chế độ A: `studio.mjs overlap` không phát hiện chuỗi trùng — *không áp dụng (chế độ B); kiểm thêm với phụ đề video kênh mẫu theo `rules.md` mục 4*
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
