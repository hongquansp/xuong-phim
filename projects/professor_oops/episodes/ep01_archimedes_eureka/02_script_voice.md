---
ep_id: ep01_archimedes_eureka
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep01_archimedes_eureka G2, kèm lời: \"uỷ quyền bạn tự duyệt luôn G3 4 5 đến khi ra bản master nhé\""
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 55
estimated_duration_sec: 59.7   # node _workflows/bin/studio.mjs estimate-timing <ep_id> --dry (+8,5% so với 55; trong khoảng 45–65 s của rules.md)
syllables: 176
tts_voices: "Archimedes=JBFqnCBsd6RMkjVDRZzb"   # vai riêng của tập — kho guest_voices: "Người kể chuyện lớn tuổi, Anh" (George)
reviewed: 02_script_review.md   # AI soát (agy) — đã sửa theo soát, xem cuối file soát
updated: 2026-12-06
---

# Kịch bản thu âm — ep01_archimedes_eureka

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), một người nói. Cột **Thoại đọc** là tiếng Anh, đọc đúng từng chữ; cột **Dịch tiếng Việt** để chủ kênh duyệt (công cụ không đọc cột này). `[pause]` = ngừng ~0,6 giây.
> **Vai:** `Professor Oops`, `Mia`, `Leo` (giọng trong brief) · `Archimedes` (giọng ở frontmatter: George — giọng Anh trung niên, đã nghe thử ở `characters/char_oops_trio_2d/giong_thu/5_khach_archimedes_george.mp3`). Vua Hiero không nói thoại.

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** xem thầy Oops lỡ tay phá hỏng khoảnh khắc "Eureka!" của Archimedes rồi lại vô tình gây ra nó — và biết chuyện Eureka trong bồn tắm thật đến đâu (vì sao nước tràn bắt được vương miện pha bạc, ai kể chuyện này, Galileo chê gì).
- **Thông điệp cốt lõi (1 câu):** cùng cân nặng, bạc chiếm nhiều chỗ hơn vàng nên vương miện pha bạc làm tràn nhiều nước hơn; còn chuyện bồn tắm do một người La Mã viết ra gần 200 năm sau khi Archimedes mất.
- **Khung cấu trúc:** khung 8 nhịp của `rules.md` mục 4, **đúng thứ tự**: hành động kỳ quặc (B01) → đặt cược (B02–B03) → kẻ chế giễu + Leo phụ họa (B04–B05) → bằng chứng giả (B06) → leo thang nhịp ba (B07–B11) → cú lật (B12) → giải thích + sự thật (B13–B14) → punchline (B15–B17). Nhịp cắt theo DNA `dna_kechuyen_nghichly_nhanvat_short` (mở cực nhanh, kết ngay ở đỉnh, không màn hình outro).
- **Hành trình cảm xúc:** sốc buồn cười → "toang rồi" → cười vì ba lần sửa càng tệ → bất ngờ (chính cú ngã gây ra Eureka) → "à ra thế" → cười ở câu chốt.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook, tiêu đề, hình mở và phần kết cùng một trọng tâm — tiếng Eureka):** thầy Oops phá hỏng tiếng "Eureka!" của Archimedes → liệu có cứu được không → hóa ra chính thầy gây ra nó → nhưng chuyện Eureka thật đến đâu. Tiêu đề dự kiến cùng trọng tâm, vd "I Ruined Archimedes' Eureka" *(Tôi phá hỏng tiếng Eureka của Archimedes)* — skill 06 chốt.
- **Cụm gây tò mò cần nghe trọn:** "I just cannonballed into Archimedes' bath." *(Tôi vừa nhảy ôm gối kiểu bom nước vào bồn tắm của Archimedes.)* — năm 250 TCN hiện ở nhãn chữ từ khung 0.
- **Mốc kết thúc cụm — đã đo (2026-12-06, sau G2):** hook chính "Two-fifty BC. I just ruined Eureka." lồng tiếng thật kết thúc ở **3,8 s** ("Two-fifty / BC." đọc chậm + ngừng 0,6 s) → vượt trần 3 s, nên dùng **hook dự phòng 1** như đã ghi trong bản duyệt G2. Hook dự phòng 1 đo bằng cùng giọng, cùng model: lời kết thúc ở ~2,7 s. Skill 04 ghi mốc đo thật vào `gate.notes` của storyboard.
- **Cách hiện chữ:** phụ đề từng cụm khớp giọng + nhãn nhỏ "SYRACUSE, 250 BC" góc trên; không headline lớn.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "I just cannonballed…" *(Tôi vừa nhảy bom…)* | Khung 0: thầy Oops đang lơ lửng giữa không trung, ôm gối kiểu nhảy bom nước, ngay trên bồn tắm đá; máy Chrono-Clicker bốc khói trên tay | phụ đề theo cụm · nhãn "SYRACUSE, 250 BC" |
| 1–2 s | "…into Archimedes'…" *(…vào bồn tắm của Archimedes…)* | Thầy rơi tõm, nước bắn tung | phụ đề theo cụm |
| 2–3 s | "…bath." *(…bồn tắm.)* | Sóng nước hắt thẳng vào Archimedes (quấn khăn tắm) đứng cạnh bồn, mặt sững sờ | phụ đề theo cụm |

## Kịch bản

| ID | Chương | Vai | Thoại đọc | Dịch tiếng Việt | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| B01 | Hook | Professor Oops | I just cannonballed into Archimedes' bath. | Tôi vừa nhảy ôm gối kiểu bom nước vào bồn tắm của Archimedes. · Chữ: SYRACUSE, NĂM 250 TCN | Nền: nhà tắm đá kiểu Hy Lạp, cột tròn, nắng ấm. Thầy lơ lửng tư thế nhảy bom nước (tư thế mới) rồi rơi tõm vào bồn; Archimedes quấn khăn tắm đứng cạnh bồn bị nước hắt vào mặt | SYRACUSE, 250 BC | Nhịp 1. Tự tin lẫn hoảng, nhanh. Archimedes đọc "ar-kuh-MEE-deez". **Hook dự phòng 1** — thay câu "Two-fifty BC. I just ruined Eureka." vì câu đó đo thật kết thúc ở 3,8 s (> 3 s); theo điều kiện ghi sẵn trong bản G2 đã duyệt. Năm 250 TCN hiện ở nhãn chữ từ khung 0: năm thầy "hạ cánh" (khung hư cấu), giả định của hồ sơ mục B10 — trong thời vua Hiero II [F2], cùng thời *On Floating Bodies* [F5]; Syracuse [F1] |
| B02 | Đặt cược | Archimedes | The king thinks his gold crown has silver in it. And I can't damage it! | Nhà vua nghĩ vương miện vàng của ngài bị pha bạc. Mà ta lại không được làm hỏng nó! | Archimedes (quấn khăn, ướt sũng) giơ vương miện vàng lấp lánh; bên cạnh là khối vàng thỏi; ảnh nhỏ vua Hiero cau mày | PURE GOLD? | Nhịp 2 (bài toán). Bực bội. Theo lời kể của Vitruvius: vua nghi thợ kim hoàn rút vàng, trộn bạc; không được làm hỏng vương miện [F3] |
| B03 | Đặt cược | Professor Oops | He needed this bath to solve it. | Ông ấy cần đúng cái bồn tắm này để giải ra. | Thầy ngồi trong bồn ướt sũng, tóc lọn lò xo rũ xuống, cười trừ (`oops_cuoi_tru`) | — | Nhịp 2 (đặt cược): không có bồn tắm → không có lời giải → không có Eureka. Theo lời kể của Vitruvius, ý tưởng đến khi đang tắm [F3] |
| B04 | Chế giễu | Mia | Great. You sank ancient science. | Hay lắm. Thầy nhấn chìm cả nền khoa học cổ đại rồi. | Mia đứng ngoài cửa nhà tắm, tỉnh bơ ôm sổ (`mia_to_bo`) | — | Nhịp 3 (kẻ chế giễu, 5 từ). Tỉnh bơ, khô khốc |
| B05 | Chế giễu | Leo | Totally sunk! | Chìm nghỉm luôn! | Leo cạnh Mia, vừa nhai chuối vừa gật gù (`leo_nhai`); vỏ chuối rơi xuống sàn đá (để dành cho B11) | — | Nhịp 3 (Leo phụ họa). Vui vẻ, miệng còn nhai |
| B06 | Bằng chứng giả | Professor Oops | My Clicker's red. I'm breaking history! | Máy Clicker của tôi chuyển đỏ rồi. Tôi đang làm hỏng lịch sử! | Cận máy Chrono-Clicker: đèn ăng-ten chuyển xanh sang đỏ, bốc khói; thầy hoảng (`oops_hoang`) | HISTORY BREAKING | Nhịp 4 (bằng chứng giả). Hoảng, nhanh dần |
| B07 | Ba lần sửa | Professor Oops | Fix one: I weigh the crown against pure gold. | Cách sửa thứ nhất: tôi đem vương miện cân với vàng ròng. | Cân đĩa cổ: vương miện một bên, khối vàng một bên — cân thăng bằng tuyệt đối | FIX 1 | Nhịp 5, lần 1. Tự tin. Cùng cân nặng theo lời kể của Vitruvius [F3] |
| B08 | Ba lần sửa | Mia | Same weight. Useless. | Nặng y như nhau. Vô ích. | Mia giơ tay chỉ cái cân, mặt chán (`mia_giang_giai`) | — | Nhịp 5. Khô khốc |
| B09 | Ba lần sửa | Leo | Wait, let me bite it! | Khoan, để con cắn thử! | Leo há miệng định cắn vương miện (`leo_hao_hec`) | FIX 2 | Nhịp 5, lần 2. Háo hức (chữ FIX 2 giữ nhịp ba, Leo không đọc đề mục) |
| B10 | Ba lần sửa | Archimedes | Don't bite the crown! | Không được cắn vương miện! | Archimedes giật vội vương miện lại, Leo giật mình (`leo_giat_minh`) | — | Hét lên. Không làm hỏng vương miện [F3] |
| B11 | Ba lần sửa | Professor Oops | Fix three: I slip on a banana and drop both. | Cách sửa thứ ba: tôi trượt vỏ chuối và đánh rơi cả hai. | Thầy ôm vương miện và khối vàng trèo ra khỏi bồn, trượt vỏ chuối của Leo; vương miện bay vào **một chậu nước đầy**, khối vàng bay vào **một chậu nước đầy khác** đặt cạnh bồn — cả hai chậu tràn nước ra sàn | FIX 3 | Nhịp 5, lần 3 — tệ nhất. Nói nhanh dần. Hai chậu riêng để B12 so được hai lượng nước tràn |
| B12 | Cú lật | Archimedes | Wait. The crown spilled more water than the gold. Eureka! | Khoan. Vương miện làm tràn nhiều nước hơn khối vàng. Eureka! | Archimedes chỉ vào hai vũng nước dưới hai chậu, vũng của vương miện to hơn; mắt sáng rực, giơ hai tay (quấn khăn tắm) | EUREKA! | Nhịp 6 (cú lật). Ngỡ ngàng rồi vỡ òa. Theo lời kể của Vitruvius [F3]; vật lý ở B13 [F10]. Chênh lệch trên hình được phóng đại để dễ thấy — thật ra rất nhỏ [F11], chính là điều Galileo chê ở B16 |
| B13 | Sự thật | Mia | Pound for pound, silver takes more space than gold. Thirty percent silver means a quarter more water. | Cùng cân nặng, bạc chiếm nhiều chỗ hơn vàng. Pha ba mươi phần trăm bạc là tràn thêm một phần tư lượng nước. | Hình giải thích (không nhân vật): hai cốc nước chia vạch; khối vàng 1 kg đẩy nước lên 51,8 ml, vương miện 1 kg pha 30% bạc đẩy lên 64,8 ml; mũi tên chênh lệch | +25% WATER | Nhịp 7 (giải thích). Giọng giảng giải rõ ràng. "Pound for pound" = so cùng cân nặng (thành ngữ, nghĩa đen "cân đối cân"). Vàng 19,3 / bạc 10,5 g/cm³ [F8]; 1 kg pha 30% bạc (theo khối lượng) tràn 64,8 ml so với 51,8 ml = +25% [F10] |
| B14 | Sự thật | Mia | But Archimedes never wrote it down. [pause] A Roman did, almost two hundred years after he died. | Nhưng Archimedes chưa từng ghi lại chuyện này. Một người La Mã ghi, gần hai trăm năm sau khi ông mất. | Cuộn giấy da cổ mở ra, chữ Latin mờ (không đọc được), bóng dáng một người La Mã cầm bút lông; Mia nhướng mày | ~200 YEARS AFTER HIS DEATH | Nhịp 7 (sự thật lịch sử). Không tác phẩm nào còn lại của Archimedes nhắc chuyện này [F4]; Vitruvius, *De Architectura*, khoảng 25–15 TCN, cách lúc Archimedes mất khoảng 187–197 năm [F3]. Nói "sau khi ông mất" (không nói "sau đó") vì tính từ năm 250 TCN của B01 thì đã hơn 200 năm |
| B15 | Kết | Professor Oops | So technically, that Eureka was mine. | Vậy tính ra thì, tiếng Eureka đó là của tôi. | Thầy đứng giữa vũng nước, chống nạnh giơ máy (`oops_tu_tin`), máy chuyển lại xanh; phía xa Archimedes quấn khăn chạy ra phố | — | Nhịp 8. Tự hào, nhận công |
| B16 | Kết | Mia | Galileo called that method crude. | Galileo từng chê cách đo đó là thô sơ. | Mia ôm trán (`mia_om_dau`); cạnh đó cây thước nhỏ đặt sát mép chậu cho thấy chênh lệch chỉ một vạch mỏng | GALILEO, 1586 | Galileo, *La Bilancetta* (1586): "a crude thing, far from scientific precision" [F6]; chênh lệch thật chỉ ~0,41 mm trong chậu 20 cm [F11] (chỉ hiện bằng hình, không đọc số) |
| B17 | Kết | Professor Oops | Galileo wasn't there! | Galileo có ở đó đâu! | Thầy cười trừ gãi đầu (`oops_cuoi_tru`), cắt ngay — không màn hình outro | — | Punchline, cắt ngay khi dứt câu (`rules.md` mục 4 nhịp 8) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Thầy phá đúng bồn tắm "Eureka" rồi — có cứu được không? | B01 | B12 |
| L2 | Làm sao biết vương miện bị pha bạc mà không làm hỏng nó? | B02 | B13 |
| L3 | Máy đỏ — lịch sử vỡ thật à, sửa được không? (vòng lớn nhất — đặt cược của cả tập) | B06 | B15 (máy chuyển lại xanh) |
| L4 | Thầy có được nhận công không? | B15 | B17 (câu chốt) |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1, F2, F5 | B01 (chữ trên hình) | "SYRACUSE, 250 BC" — Syracuse là nơi Archimedes sống [F1]; năm 250 TCN là năm thầy hạ cánh, nằm trong thời Hiero II [F2], cùng thời *On Floating Bodies* [F5] (giả định của hồ sơ mục B10) |
| F3 | B02, B03, B07, B10, B12, B14 | Vương miện nghi pha bạc, không được làm hỏng, cùng cân nặng, ý tưởng đến khi tắm, nước tràn, Eureka đều theo lời kể của Vitruvius; B14: "A Roman did, almost two hundred years after he died" |
| F4 | B14 | "But Archimedes never wrote it down" |
| F6 | B16 | "Galileo called that method crude" · chữ "GALILEO, 1586" |
| F8 | B13 | "Pound for pound, silver takes more space than gold" |
| F10 | B13 | "Thirty percent silver means a quarter more water" · chữ "+25% WATER" |
| F11 | B12, B16 (chỉ hình) | Hình B16: thước cho thấy chênh lệch thật rất nhỏ — không đọc số |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Hook chính cũ — đã thay bằng B01 hiện tại ngày 2026-12-06)** "Two-fifty BC. I just ruined Eureka." *(Năm 250 TCN. Tôi vừa phá hỏng tiếng Eureka.)* — có năm trong lời nhưng đo thật 3,8 s, vượt trần 3 s.
2. **(Phủ định niềm tin)** "The Eureka bath? Archimedes never wrote it down." *(Chuyện bồn tắm Eureka à? Archimedes chưa từng ghi lại.)* — mạnh về sự thật [F4] nhưng mất hành động ở khung 0, và lộ cú lật nhịp 7 quá sớm.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md), ý gây tò mò nghe trọn mục tiêu ≤ 2 s/chậm nhất 3 s ở nhịp đọc tự nhiên
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 được ghi là ước lượng
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu
- [x] Chế độ A: `studio.mjs overlap` không phát hiện chuỗi trùng — *không áp dụng (chế độ B); đã kiểm với phụ đề 6 video kênh mẫu theo `rules.md` mục 4*
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
