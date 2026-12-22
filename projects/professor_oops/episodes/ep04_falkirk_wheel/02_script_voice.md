---
ep_id: ep04_falkirk_wheel
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep04_falkirk_wheel G2"
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 60
estimated_duration_sec: 61   # ước theo nhịp ĐO THẬT của ep03 (cùng giọng Liam, eleven_v4: 189 âm tiết → 62,1 s, khe 0,15 s); bài này ít dấu chấm hơn ep03 — không dùng estimate-timing vì speech_rate_sps 4,0 trong brief nhanh hơn thực tế (~3,1)
syllables: 187
reviewed: 02_script_review.md   # AI soát (agy) — xem cuối file soát
updated: 2026-12-07
---

# Kịch bản thu âm — ep04_falkirk_wheel

> **Cách đọc bảng:** mỗi dòng là một **khối lời kể** (`B01`, `B02`…). **Một người kể duy nhất** (giọng trong brief) đọc cả bài, kể cả câu thoại ngắn của nhân vật (trong ngoặc kép). Cột **Thoại đọc** là tiếng Anh, đọc đúng từng chữ; cột **Dịch tiếng Việt** để chủ kênh duyệt (công cụ không đọc cột này).
> **Nhân vật của tập** (hư cấu, không tên, chỉ thuộc tập này — `characters/char_2d_trong_3d.md`): **cô kỹ sư** (she) · **ông chủ kênh đào** (the canal boss) · vài người trong hội đồng. Ngoài đời, Bánh xe Falkirk do cả một nhóm kiến trúc sư – kỹ sư thiết kế (hồ sơ B5 mục 5) — B10 nói rõ "câu chuyện là bịa, bánh xe là thật".

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** xem một "vòng đu quay cho thuyền" bị chê là cần cả nhà máy điện — rồi biết vì sao nó nâng thuyền lên cao gần 80 feet mà mỗi nửa vòng chỉ tốn lượng điện cỡ đun 8 ấm nước, và đó là công trình có thật ở Scotland.
- **Thông điệp cốt lõi (1 câu):** thuyền nổi đẩy ra đúng lượng nước nặng bằng chính nó, nên hai đầu bánh xe luôn nặng bằng nhau — vì thế bánh xe khổng lồ chỉ cần chút điện là quay được.
- **Khung cấu trúc:** DNA `dna_kechuyen_nghichly_nhanvat_short` (kênh mẫu), 5 đoạn theo `rules.md` mục 4: ý tưởng trông như điên rồ + con số & đặt cược (B01–B02) → kẻ chế giễu (B03) → cách "chuẩn" thắng trước: hội đồng chọn 11 âu tàu (B04) → leo thang ba mốc: 1, 2, 4 thuyền, ông chủ chờ bánh xe đổ (B05–B06) → cú lật bằng định luật Archimedes + con số + sự thật + khung phản ứng ngắn rồi cắt (B07–B12). Không CTA.
- **Hành trình cảm xúc:** tò mò (đu quay cho thuyền?) → buồn cười (cần nhà máy điện) → bị bỏ rơi (hội đồng chọn cách cũ) → hồi hộp (chất thêm thuyền) → bất ngờ (không nghiêng) → "à ra thế" (Archimedes) → ngạc nhiên (8 ấm nước, công trình có thật) → cười ở câu chốt.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook, tiêu đề, hình mở và phần kết cùng một trọng tâm — bánh xe nâng thuyền khổng lồ mà gần như không tốn điện):** đu quay nâng thuyền 80 feet → bị chê cần nhà máy điện → hóa ra cân bằng nhờ Archimedes, chỉ tốn điện cỡ 8 ấm nước → công trình thật. Tiêu đề dự kiến cùng trọng tâm, vd "Why This Giant Boat Wheel Barely Needs Power" *(Vì sao bánh xe nâng thuyền khổng lồ này gần như không cần điện)* — skill 06 chốt.
- **Cụm gây tò mò cần nghe trọn:** "A Ferris wheel that lifts boats eighty feet." *(Một vòng đu quay nâng thuyền lên cao tám mươi feet.)* — 11 âm tiết, có con số; mốc kết thúc **ước lượng ~2,8–3,0 s** theo nhịp ep03; skill 04 đo lại bằng timing thật.
- **Cách hiện chữ:** chỉ phụ đề 1–3 từ mỗi nhịp kiểu kênh mẫu (trắng viền đen, ~70% chiều cao khung); không headline.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "A Ferris wheel…" *(Một vòng đu quay…)* | Khung 0: **góc thấp, cận** — cô kỹ sư bên chiếc **mô hình** bánh xe trên bàn, hai đầu là hai bồn nước có thuyền đồ chơi, tay cô quay nhẹ | phụ đề theo cụm |
| 1–2 s | "…that lifts boats…" | Cận mô hình: thuyền đồ chơi trong bồn được nhấc lên | phụ đề theo cụm |
| 2–3 s | "…eighty feet." | Lia nhanh: bản vẽ bánh xe khổng lồ trên đồi xanh, thước đo "80 FT" vẽ bằng hình (không chữ AI) | phụ đề theo cụm |

## Kịch bản

| ID | Chương | Thoại đọc | Dịch tiếng Việt | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | The Plan | A Ferris wheel that lifts boats eighty feet. That's her plan. | Một vòng đu quay nâng thuyền lên cao tám mươi feet (chừng 24 mét). Đó là kế hoạch của cô. | (1) Góc thấp, cận: cô kỹ sư quay nhẹ mô hình bánh xe trên bàn, hai bồn nước có thuyền đồ chơi. (2) Cận mô hình: thuyền được nhấc lên. (3) Lia nhanh: bản vẽ bánh xe khổng lồ giữa đồi xanh | — | Hook: ý tưởng trông như điên rồ + con số (DNA quy tắc 1). Bánh xe nâng 24 m ≈ 79 ft [F5] → "eighty feet". Khung 0 là **mô hình** — bánh xe thật chỉ xuất hiện ở B10 (AI soát) |
| B02 | The Plan | Two Scottish canals lost their link in 1933. Her wheel could join them. | Hai con kênh ở Scotland mất kết nối từ năm 1933. Bánh xe của cô có thể nối chúng lại. | (1) Bản đồ cách điệu: hai con kênh ở hai độ cao, khúc nối bị lấp. (2) Cô kỹ sư chỉ tay vào chỗ đứt | SCOTLAND, 1933 | Đặt cược. Kênh Forth & Clyde và kênh Union mất kết nối từ năm 1933 khi dãy 11 âu tàu bị bỏ/lấp [F11, B11 hồ sơ]. "Her wheel" là chi tiết hư cấu |
| B03 | The Plan | The canal boss laughs: "Boats weigh tons. That thing'll need its own power plant." | Ông chủ kênh đào phá lên cười: "Thuyền nặng hàng tấn. Cái thứ đó sẽ cần hẳn một nhà máy điện riêng." | (1) Góc thấp: ông chủ mũ cao, áo gilê, cười ngửa cổ. (2) Cận cô kỹ sư bình thản | — | Kẻ chế giễu, câu thoại ≤ 10 từ (DNA quy tắc 3). Người kể đọc, ngắt rõ sau "laughs:" |
| B04 | The Old Way | So the council picks the old way: eleven locks, no power needed. | Thế là hội đồng chọn cách cũ: mười một âu tàu, chẳng cần điện. | Góc cao: hội đồng vỗ tay trước mô hình dãy âu tàu bậc thang, ông chủ đắc thắng; cô kỹ sư đứng một mình | 11 LOCKS | Cách "chuẩn" thắng trước mắt mọi người (DNA đoạn 34–54%). Dãy 11 âu tàu cũ ở Falkirk [F10, B11 hồ sơ]; âu tàu chạy bằng trọng lực của nước. Không nói thời gian đi qua — chưa kiểm được (B11 hồ sơ) |
| B05 | The Test | Still, she tests her model: one boat, then two, then four. The boss waits for it to tip. | Cô vẫn thử mô hình của mình: một chiếc thuyền, rồi hai, rồi bốn. Ông chủ chờ nó lật nghiêng. | (1) Cận bồn mô hình: một thuyền trôi vào. (2) Hai thuyền. (3) Bốn thuyền chật bồn. (4) Ông chủ khoanh tay chờ, nhếch mép | 1 · 2 · 4 BOATS | Leo thang ba mốc (DNA đoạn 54–74%). Mỗi bồn thật chở tối đa khoảng 4 thuyền kênh tiêu chuẩn [F9]. Chuyện thử mô hình là hư cấu |
| B06 | The Test | It never tips. The empty end weighs exactly the same. | Nó không hề nghiêng. Đầu bên kia không có thuyền mà nặng y hệt. | (1) Bánh xe mô hình thăng bằng hoàn hảo. (2) Ông chủ há hốc | — | Mực nước hai bồn được giữ bằng nhau trước khi quay [F1, F8, B5 hiểu lầm 2] |
| B07 | The Secret | A floating boat pushes out exactly its own weight in water. | Một chiếc thuyền nổi đẩy ra đúng lượng nước nặng bằng chính nó. | Hình giải thích, không nhân vật: lát cắt bồn nước — thuyền hạ xuống, một khối nước đúng bằng sức nặng của thuyền tràn ra khỏi bồn về lại kênh; đặt lên cân thì cân thăng bằng | — | Định luật Archimedes [B0, B5 hiểu lầm 2, B11 hồ sơ; F8] |
| B08 | The Secret | So both ends always balance, and the wheel barely needs a push. | Nên hai đầu lúc nào cũng cân bằng, và bánh xe gần như chẳng cần đẩy mấy. | Hai bồn trên cân đĩa thăng bằng; bánh xe quay nhẹ nhàng | — | Không nói "tự quay" hay "không tốn điện": vẫn có 10 động cơ thủy lực, mỗi nửa vòng ~1,5 kWh [F1, F2, B5 hiểu lầm 1] |
| B09 | The Secret | One half-turn uses about as much power as boiling eight kettles. | Mỗi nửa vòng quay tốn khoảng chừng ấy điện như đun sôi tám ấm nước. · Chữ: NỬA VÒNG ≈ 8 ẤM NƯỚC | Tám ấm nước xếp hàng, hơi bốc lên cùng lúc; bánh xe quay nửa vòng | HALF-TURN ≈ 8 KETTLES | ~1,5 kWh mỗi nửa vòng [F1]; "8 ấm nước" là phép so sánh phổ biến, không phải số đo (B11 hồ sơ) → "about" |
| B10 | Real Life | Her story is made up, but the wheel is real: Scotland's Falkirk Wheel, opened in 2002. | Câu chuyện của cô là bịa, nhưng bánh xe là thật: Bánh xe Falkirk ở Scotland, khánh thành năm 2002. · Chữ: BÁNH XE FALKIRK, SCOTLAND · 2002 | Toàn cảnh bánh xe thép cách điệu giữa đồi xanh, hai bồn đổi chỗ | FALKIRK WHEEL, SCOTLAND · 2002 | Tách rõ hư cấu và sự thật (AI soát, rules.md mục 4). Khánh thành chính thức 24/5/2002 [F12]. Không vẽ người thật, không logo đơn vị vận hành (brief mục 6). Nghe kiểm "Falkirk" (FAWL-kirk) sau khi tạo giọng |
| B11 | Real Life | It's still the only rotating boat lift on Earth. | Đến giờ nó vẫn là thang nâng thuyền kiểu quay duy nhất trên Trái Đất. | Góc thấp: bánh xe sừng sững, thuyền ra kênh trên cao | — | [F14] |
| B12 | Real Life | The boss drops his tea. | Ông chủ đánh rơi tách trà. | Cận ông chủ há hốc, tách trà rơi — cắt ngay khi dứt câu | — | Khung phản ứng ngắn (5 âm tiết) rồi cắt, không outro (DNA quy tắc 8) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Bánh xe nâng thuyền nặng hàng tấn kiểu gì mà không cần nhà máy điện? (vòng lớn nhất) | B01–B03 | B07–B09 (~60–75% thời lượng) |
| L2 | Chất thêm thuyền thì bánh xe có lật không? | B05 | B06 |
| L3 | Chuyện này có thật không? | B01 | B10–B11 (~85–95%) |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F5 | B01 | "A Ferris wheel that lifts boats eighty feet" (nâng 24 m ≈ 79 ft) |
| F11 (+ B11 hồ sơ) | B02 | "Two Scottish canals lost their link in 1933" · chữ "SCOTLAND, 1933" |
| F10 (+ B11 hồ sơ) | B04 | "eleven locks, no power needed" · chữ "11 LOCKS" — không nói thời gian đi qua |
| F9 | B05 | "one boat, then two, then four" · chữ "1 · 2 · 4 BOATS" |
| B0, B5 hiểu lầm 2, B11 (+ F8) | B06, B07, B08 | "It never tips. The empty end weighs exactly the same."; "A floating boat pushes out exactly its own weight in water"; "both ends always balance" |
| F1, F2 | B08, B09 | "the wheel barely needs a push"; "One half-turn uses about as much power as boiling eight kettles" · chữ "HALF-TURN ≈ 8 KETTLES" |
| F12, F14 | B10, B11 | "Scotland's Falkirk Wheel, opened in 2002"; "the only rotating boat lift on Earth" |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Đặt cược)** "Two canals, cut off for seventy years. One wild idea to join them." *(Hai con kênh mất kết nối bảy mươi năm. Một ý tưởng điên rồ để nối lại.)* — đúng lịch sử [F11] nhưng hình khung 0 kém lạ.
2. **(Phủ định niềm tin)** "This 1,200-ton wheel runs on kettle power." *(Bánh xe 1.200 tấn này chạy bằng lượng điện của ấm nước.)* — rất gây tò mò [F7, F1] nhưng lộ đáp án sớm, dễ hiểu nhầm là "chạy bằng ấm nước".

## Câu hỏi cho chủ kênh
- Không có câu hỏi chặn. Giả định: nhân vật chính là một cô kỹ sư hư cấu, kẻ chế giễu là ông chủ kênh đào hư cấu; giọng kể Liam như ep03. Ước lượng thời lượng theo nhịp đo thật của ep03 (giọng này đọc khoảng 3,1 âm tiết/giây) để khỏi vượt 65 giây như lần trước.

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
