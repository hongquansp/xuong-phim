---
ep_id: ep34_nguyen_dia_lo
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh        # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"duyệt G2, tạo giọng đọc đi\" — trả lời câu hỏi \"Anh/chị có duyệt G2 kịch bản tập Nguyễn Địa Lô (13 khối, khoảng 64 giây, giữ tên Hốt Tất Liệt và câu 'chỉ nhắc tên ông đúng một lần') để tôi tạo giọng đọc không?\""
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 64
estimated_duration_sec: 64.1   # estimate-timing --dry: 213 âm tiết, 3,84 âm tiết/giây; cộng ~0,6 s khi kéo lặng sau B08; ep33 212 âm tiết → giọng thật 63,3 s, nên tập này ước 63–65 s
syllables: 213
updated: 2026-12-16
---

# Kịch bản thu âm — ep34_nguyen_dia_lo

> **Chủ kênh đọc cột "Thoại đọc" từ trên xuống.** Đồng ý thì gõ `/approve ep34_nguyen_dia_lo G2` (hoặc trả lời duyệt trong hội thoại).
> Một người kể: Tony Hoang. `[ngừng]` = lặng khoảng 0,6 giây. Cột `Diễn` (tiếng Anh) chỉ gửi cho máy đọc, không thành lời.
> Ngoại lệ đã duyệt ở G0, chỉ cho tập này: **tranh sử thi** thay chibi; kể theo **nhịp cuộc giải người** thay khung 5 đoạn. Bản đồ vẫn giữ. Đã theo ba thay đổi duyệt ở G1: cảnh chính ban đêm, không nói "một phát tên", thêm nhịp bị tước họ Trần.

## Lời hứa & thông điệp
- **Lời hứa của video:** Trần Kiện, cháu vua Trần, theo giặc và đang bị đưa sang chầu Hốt Tất Liệt. Hắn có tới nơi không, và ai chặn hắn?
- **Thông điệp cốt lõi (1 câu):** kẻ theo giặc dù là cháu vua cũng không thoát, và người chặn được hắn có khi chỉ là một người hầu.
- **Hành trình cảm xúc:** giật mình (cháu vua theo giặc) → hồi hộp (biên giới gần dần) → nín thở (trong bóng tối, một cái tên) → hả hê (ông hoàng giỏi bắn cung chết vì cung tên) → lặng (cả bộ sử nhắc tên ông một lần) → tự hào (người hầu được sử ghi tên).
- **Tiêu đề làm việc** (chưa phải gói đăng): *"Cháu vua Trần theo giặc, bị một gia nô bắn hạ"* — cùng một chuyện với câu mở; phần kết trả lời ai bắn và sử nhớ hai người thế nào.
- **Khung cấu trúc:** mượn câu mở nghịch lý của DNA `dna_kechuyen_nghichly_nhanvat_short`; thứ tự kể theo **cuộc giải người** như đã duyệt ở G0: kẻ theo giặc bị đưa đi (B01–B04) → ải Chi Lăng trong đêm (B05–B10) → sử nhớ hai người thế nào (B11–B13).
- **Điều mới đem thử** (brief, `rules.md` mục 7.4): bản đồ làm đồng hồ đếm ngược, hiện 3 lần ở B02, B04, B10. Đồng hồ đếm bằng hình (chấm xanh tiến dần tới vạch biên giới nháy đỏ), không ghi số cây số: quãng đường đoàn còn phải đi năm 1285 không có nguồn.
- **Ý mang về:** năm 1285, Trần Kiện, cháu vua Trần, hàng giặc Nguyên và được giặc đưa lên phía bắc để vào chầu. Tới trại Chi Lăng, người Lạng Giang đánh đoàn; đoàn bị vây ngày đêm, quân Nguyên đánh đêm phá vây, và Kiện bị Nguyễn Địa Lô, gia nô của Hưng Đạo Vương, bắn chết trên lưng ngựa. Bốn năm sau, triều Trần đổi họ hắn từ Trần sang Mai [F1–F7, F13].
- **Vì sao:** vì sao Kiện không thoát? Đường lên biên giới đi qua Chi Lăng, một thung lũng hẹp giữa hai dãy núi [F19]. Ở đó, đoàn bị người Lạng Giang đánh và bị vây suốt ngày đêm, phải đánh đêm để phá vây [F3, F6]; Kiện bị bắn chết khi còn ngồi trên lưng ngựa [F4, F6]. Lời đọc nói ý này bằng sự việc (B04–B09), không nói thành bài học.
- **So sánh đời thường:** không dùng. Không có so sánh nào đúng bản chất chuyện phản quốc mà không làm nhẹ chuyện.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** cháu vua Trần theo giặc. Hắn có thoát được không, ai chặn hắn?
- **Điểm neo:** ở câu 1: nhà Trần, giặc Nguyên (sách giáo khoa lớp 7) · ở câu 2: Hốt Tất Liệt · sau đó: ải Chi Lăng (trận Chi Lăng – Xương Giang), Trần Hưng Đạo.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** "Trần Kiện, cháu vua Trần, theo giặc Nguyên." Người: Trần Kiện, nói kèm ngay vai "cháu vua Trần" để người xem có chỗ bám. Chuyện hỏng: người trong hoàng tộc theo giặc.
- **Câu 2 — sự việc đi tiếp:** "Quân Nguyên đưa hắn lên phía bắc để vào chầu Hốt Tất Liệt." Đoàn giải người lên đường, đích đến rõ, đồng hồ đếm ngược bắt đầu. Không mở bằng năm, nơi chốn hay quân số; năm 1285 chỉ hiện bằng chữ nhỏ ở B03.
- **Câu đáng kể lại:** "Ông hoàng theo giặc mất cả họ vua, còn người hầu bắn chết hắn được sử ghi tên: Nguyễn Địa Lô." Một câu, đứng riêng vẫn hiểu: ai theo giặc, ai bắn, mỗi người được sử nhớ thế nào. Nằm ở B13, trong 10 giây cuối, hình rõ nhất của tập.
- **Cụm gây tò mò cần nghe trọn:** "cháu vua Trần, theo giặc Nguyên".
- **Mốc kết thúc cụm — ước lượng:** "cháu vua Trần" khoảng 1,3 giây; cả câu 1 (8 âm tiết) khoảng 2,3 giây. Chưa phải timing đo.
- **Cách hiện chữ:** ba giây đầu chỉ một dòng chữ lớn **"CHÁU VUA THEO GIẶC"**, có ngay ở khung 0, không kèm phụ đề. Phụ đề từng cụm bắt đầu từ B02.
- **Đổi so với brief:** câu 1 có tên Trần Kiện theo `rules.md` mục 6.4.1, chỉ 8 âm tiết (brief: 14). "Sang chầu Hốt Tất Liệt" chuyển xuống câu 2, dùng chữ "vào chầu" của *Nguyên sử* [F2]. Bỏ "quân ta đã phục sẵn" vì không có nguồn (G1). Câu kết đổi từ "Một dòng sử. Một phát tên." sang cặp mất họ / được ghi tên, vì G1 đã bỏ chữ "một phát tên".

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "Trần Kiện, cháu" | Khung 0: đêm, hẻm núi; đoàn kỵ binh giặc giáp xám thép cầm đuốc đi thành hàng dài; giữa đoàn, một ông hoàng áo gấm đỏ thẫm cưỡi ngựa trắng, cúi mặt | CHÁU VUA THEO GIẶC |
| 1–2 s | "vua Trần, theo giặc" | Cận gương mặt ông hoàng hắt ánh đuốc, hai bên là giáo và cờ của giặc | CHÁU VUA THEO GIẶC |
| 2–3 s | "Nguyên. Quân Nguyên…" | Máy vút lên đỉnh vách đá: trên đó, ngược ánh trăng, bóng một người cầm cung nhìn xuống dòng đuốc. Tắt tiếng vẫn hiểu: có kẻ đang bị chờ | CHÁU VUA THEO GIẶC |

## Kịch bản

| ID | Chương | Diễn | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | Cuộc giải người | bold, grave, epic storyteller | Trần Kiện, cháu vua Trần, theo giặc Nguyên. | Khung 0 như kế hoạch 0–3 giây: đoàn đuốc giặc trong hẻm núi đêm, ông hoàng áo gấm giữa đoàn → bóng người cầm cung trên vách | CHÁU VUA THEO GIẶC | Phẳng, chắc; nhấn "cháu vua Trần" và "theo giặc" · Kiện là con Tĩnh Quốc đại vương Quốc Khang, cháu nội vua Thái Tông · [F1][F9] |
| B02 | Cuộc giải người | tense, driving, steady pace | Quân Nguyên đưa hắn lên phía bắc để vào chầu Hốt Tất Liệt. | Vó ngựa giặc nện trên đường đá → **bản đồ 1** (sa bàn đêm): chấm xanh của đoàn ở phía nam, đường nét đứt chạy lên phía bắc qua Chi Lăng tới vạch biên giới đỏ đang nháy | — | Nhịp đều như vó ngựa · bản đồ ghi nhãn "Sơ đồ minh họa, không theo tỉ lệ" (cả 3 lần hiện); chỉ ghi Chi Lăng và biên giới, không ghi điểm xuất phát, không ghi số km · tên Hốt Tất Liệt: *Nguyên sử* quyển 209 (nguồn của F2) chép việc đưa Chương Hiến hầu "vào chầu" trong mục năm Chí Nguyên 22 (1285), niên hiệu của Nguyên Thế Tổ Hốt Tất Liệt (Claude đọc lại nguyên văn 16/12); câu mở ở mục B8 hồ sơ G1 cũng đã dùng tên này · [F2][F6] |
| B03 | Cuộc giải người | measured, serious, slightly cold | Hắn giỏi cưỡi ngựa bắn cung. Khi giặc Nguyên tràn sang, hắn dẫn cả nhà ra hàng. | Hồi tưởng, ánh ngày: Kiện phi ngựa, giương cung chạm vàng bắn trúng hồng tâm → trại giặc: Kiện cúi đầu trước lều tướng Nguyên, sau lưng là xe và gia quyến | chữ nhỏ "1285" | Lạnh, không chê bai; không vẽ hắn xấu xí · "giỏi cưỡi ngựa bắn cung" là lời Lê Tắc, thuộc hạ biết rõ Kiện, chép; lời đọc không nêu tên Lê Tắc để khỏi thêm một cái tên lạ ở đoạn dễ lướt · cài cho B09 · [F1][F10] |
| B04 | Cuộc giải người | urgent, building tension, quicker | Qua được ải Chi Lăng là gần tới biên giới. | **Bản đồ 2:** chấm xanh trườn tới sát Chi Lăng; vạch biên giới đỏ nháy nhanh dần → cắt về đoàn đuốc vào lòng thung lũng hẹp | — | Nhanh dần; tiếng vó ngựa dồn dập (hiệu ứng) thay cho lời · Chi Lăng nằm trên đường từ Nam Quan qua Lạng Sơn về Thăng Long; không nói số cây số · [F6][F19] |
| B05 | Ải Chi Lăng | gripping, fast, intense | Tới trại Chi Lăng, giữa hai dãy núi, người Lạng Giang kéo ra đánh. Đoàn bị vây suốt ngày đêm. | Góc thấp giữa thung lũng: hai vách núi dựng đứng, đuốc bừng lên khắp sườn → đá lăn, cờ giặc đổ; người Lạng Giang áo nâu trong ánh lửa vàng đồng, giặc giáp xám lạnh | ẢI CHI LĂNG | Gấp, dồn · câu 1 theo *Toàn thư* (thổ hào Lạng Giang là Nguyễn Thế Lộc, Nguyễn Lĩnh đánh đoàn ở trại Ma Lục = Chi Lăng); câu 2 theo Lê Tắc ("người trong nước vây đánh ngày đêm" ở trại Chi Lăng) · sử không nói "phục sẵn" · [F3][F6][F7][F19] |
| B06 | Ải Chi Lăng | dark, tense, low voice | Giặc đánh trong đêm để phá vây. Gần một nửa số thuộc hạ của Kiện bị giết. Còn hắn ngồi trên lưng ngựa, ngay giữa trận. | Đêm đen, đuốc chao đảo, kỵ binh giặc dồn thành khối lao lên; cờ và đuốc của đoàn lần lượt đổ xuống (không thấy xác, không máu) → giữa khối giáp xám, ông hoàng áo gấm ghì cương, ngựa trắng chồm lên | — | Hạ giọng, chậm hơn B05; "Còn hắn" dừng một nhịp · Lê Tắc chép quân Nguyên đánh đêm phá vây, Kiện bị giết trên lưng ngựa giữa trận; Lê Tắc tự kể thuộc hạ bị giết gần nửa (屬吏被殺㡬半) · [F5][F6] |
| B07 | Ải Chi Lăng | hushed, mysterious, slow | Trong bóng tối, có một người hầu của Trần Hưng Đạo. | Máy rời trận, lướt lên vách đá tối → một người đàn ông rắn rỏi, áo nâu, đầu quấn khăn, cung gỗ lớn, ống tên sau lưng, nửa mặt trong bóng | NGƯỜI HẦU CỦA TRẦN HƯNG ĐẠO | Thì thầm · *Toàn thư* gọi ông là "gia nô" (người hầu trong nhà) của Hưng Đạo Vương; chữ "gia nô" để đến câu sử ở B11 · sử không nói ông đứng đâu, đi cùng ai: vách đá là hình minh họa · [F4] |
| B08 | Ải Chi Lăng | low, slow, intense whisper | Ông tên là Nguyễn Địa Lô. [ngừng] | Cận mắt ông, dòng đuốc dưới hẻm phản chiếu trong mắt → dây cung căng dần, mọi tiếng ồn tắt, chỉ còn gió | NGUYỄN ĐỊA LÔ | **Khoảnh khắc mạnh nhất.** Thấp, chậm, gần như thì thầm · lời chỉ nói tên; động tác kéo cung để hình kể · công thức tính [ngừng] là 0,6 giây; khi dựng kéo khoảng lặng thành khoảng 1,2 giây rồi mới có tiếng dây cung "phựt" (hiệu ứng, không đọc), tổng thời lượng cộng thêm khoảng 0,6 giây · [F4] |
| B09 | Ải Chi Lăng | firm, grave, deliberate | Ông hoàng giỏi bắn cung chết ngay trên lưng ngựa, vì cung tên của một người hầu. | Mũi tên bay chậm qua ánh đuốc (không thấy chỗ trúng) → ngựa trắng phi vụt qua khung, yên trống, dây cương bay → cây cung chạm vàng rơi xuống đất đá | — | Chắc, rành mạch, nhấn "giỏi bắn cung" và "người hầu" · không nói "một mũi", "một phát" · cái chết kể bằng hình biểu tượng, không máu, không cảnh trúng tên · [F4][F6][F10] |
| B10 | Ải Chi Lăng | cold, final, quiet certainty | Chuyến vào chầu Hốt Tất Liệt dừng lại ở Chi Lăng, khi còn chưa ra khỏi nước. | **Bản đồ 3:** chấm xanh dừng ở Chi Lăng rồi tắt; vạch biên giới vẫn nằm phía trên, ngừng nháy | — | Lạnh, dứt khoát · Lê Tắc: Kiện "chết giữa đường, không tới được triều đình"; sử nhà Nguyên: Chương Hiến hầu chết; Chi Lăng thuộc đất Đại Việt · [F6][F7][F8][F12] |
| B11 | Một câu sử | solemn, slow, reading an old record | Đại Việt sử ký toàn thư chép: Gia nô của Trần Hưng Đạo là Nguyễn Địa Lô bắn chết Kiện. Cả bộ sử chỉ nhắc tên ông đúng một lần. | Trang sách cổ dưới đèn dầu: dòng chữ Hán 興道家奴阮地爐射鍵殺之 sáng dần từng chữ (dựng bằng mã), câu dịch hiện bên dưới → cả chồng sách lật nhanh, không trang nào sáng thêm | CHỈ MỘT LẦN · chữ nhỏ "Đại Việt sử ký toàn thư" | Trang trọng; đọc câu sử chậm hơn, như đọc nguyên văn · câu dịch theo bản NXB Khoa học Xã hội 1985 · "đúng một lần": F15 rà Bản kỷ quyển 4–6; ngày 16/12 Claude rà thêm cả 30 quyển *Toàn thư* bản chữ Hán trên Wikisource (Quyển thủ, Ngoại kỷ 1–5, Bản kỷ 1–19, Tục biên 1–5): tên 阮地爐 chỉ có ở câu này. Cả 20 quyển *An Nam chí lược* và *Nguyên sử* quyển 209 không có tên ông · [F4][F15] |
| B12 | Một câu sử | steady, stern, matter-of-fact | Bốn năm sau khi Kiện chết, triều đình còn đổi họ hắn: Trần Kiện thành Mai Kiện. | Trang gia phả: chữ "Trần" mờ dần, chữ "Mai" hiện lên thay (dựng bằng mã) | TRẦN KIỆN → MAI KIỆN | Đều, nghiêm · năm 1289, sau khi thắng giặc, triều Trần bỏ họ vua của những kẻ hàng giặc; sử nêu đích danh Trần Kiện, đổi họ thành Mai · [F1][F6][F13] |
| B13 | Một câu sử | majestic, proud, slow and warm | Ông hoàng theo giặc mất cả họ vua, còn người hầu bắn chết hắn được sử ghi tên: [ngừng] Nguyễn Địa Lô. | Nửa trái: con ngựa trắng yên trống đứng giữa sương sớm ở Chi Lăng · nửa phải: Nguyễn Địa Lô đứng trên vách đá trong nắng vàng đồng, cung trên vai, nhìn về phía nam → máy hạ về hẻm núi, khớp lại khung 0 | NGUYỄN ĐỊA LÔ | **Câu đáng kể lại**, hình rõ nhất · vế đầu đều, vế sau ấm và tự hào, không gào; tên cuối đọc chậm · "mất cả họ vua" [F13]; "được sử ghi tên" [F4] · câu cuối nối vào câu mở khi video lặp lại · [F4][F13] |

Không có lời kêu gọi trong lời đọc, không có thẻ "nhớ nhanh" (ba tập thử thẻ đã xong: ep19, ep20, ep22).

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 (lớn nhất) | Kẻ theo giặc ấy rốt cuộc phải trả giá thế nào? | B01 | B09 (chết), trọn vẹn ở B12–B13 (chết rồi còn mất họ vua), khoảng 85–100% thời lượng |
| L2 | Hắn có tới được chỗ Hốt Tất Liệt không? | B02, mở lại ở B04 (gần tới biên giới) | B10 |
| L3 | Hắn giỏi cưỡi ngựa bắn cung, vậy ai hạ nổi hắn? | B03 | B09 |
| L4 | Người hầu trong bóng tối là ai? | B07 | B08 |
| L5 | Sử nhớ người bắn thế nào? | B10 | B11, B13 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B01, B03, B12 | Kiện con Tĩnh Quốc đại vương; "khi giặc Nguyên tràn sang, hắn dẫn cả nhà ra hàng"; chữ nhỏ "1285"; mốc để tính "bốn năm sau" |
| F2 | B02 | "Quân Nguyên đưa hắn lên phía bắc để vào chầu Hốt Tất Liệt" |
| F3 | B05 | "người Lạng Giang kéo ra đánh" |
| F4 | B07, B08, B09, B11, B13 | "một người hầu của Trần Hưng Đạo"; "Ông tên là Nguyễn Địa Lô"; câu sử nguyên văn bản dịch 1985; "được sử ghi tên" |
| F5 | B06 | "Gần một nửa số thuộc hạ của Kiện bị giết" |
| F6 | B02, B04, B05, B06, B09, B10 | đi lên phía bắc tới Chi Lăng; "Đoàn bị vây suốt ngày đêm"; "Giặc đánh trong đêm để phá vây"; "chết ngay trên lưng ngựa" |
| F7 | B05, B10 | "trại Chi Lăng" (sử ghi trại Ma Lục) |
| F8 | B10 | Chương Hiến hầu chết |
| F9 | B01 | "cháu vua Trần" |
| F10 | B03, B09 | "giỏi cưỡi ngựa bắn cung"; "Ông hoàng giỏi bắn cung" |
| F12 | B10 | "Chuyến vào chầu Hốt Tất Liệt dừng lại ở Chi Lăng" |
| F13 | B12, B13 | "Bốn năm sau khi Kiện chết, triều đình còn đổi họ hắn: Trần Kiện thành Mai Kiện"; "mất cả họ vua" |
| F15 | B11 | "Cả bộ sử chỉ nhắc tên ông đúng một lần" (đã rà thêm toàn bộ 30 quyển, xem ghi chú B11) |
| F19 | B04, B05 | "Qua được ải Chi Lăng là gần tới biên giới"; "giữa hai dãy núi" |

Không dùng: F11 (vài vạn quân, một nguồn), F16 (thần tiễn), F17 (năm thuộc hạ, "ngũ hổ tướng"), F18 (chừng 60 km, đường ngày nay), F22 (lời biện hộ của Kiện, để dành cho bình luận ghim).

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(điểm neo trước, bản trước của Claude)** "Cháu vua Trần theo giặc, sang chầu Hốt Tất Liệt." 10 âm tiết, khoảng 2,8 giây. Ba điểm neo trong một câu, nhưng câu 1 không có tên riêng (AI soát cho là trái `rules.md` mục 6.4.1).
2. **(lộ kết quả, đảo vị thế)** "Một gia nô bắn chết cháu vua Trần, và được sử ghi tên." 13 âm tiết. Rõ ngay ai hạ ai, nhưng mất hồi hộp của cuộc giải người, phải viết lại B02–B10.

## Tự chấm như người lướt điện thoại

- **3 giây đầu:** "cháu vua Trần, theo giặc Nguyên" là chuyện hỏng ai cũng hiểu. Tắt tiếng vẫn thấy dòng đuốc giặc, ông hoàng áo gấm và bóng người cầm cung đang chờ.
- **Giây 3–10, chỗ kênh hay mất người:** B02 cho đích đến (Hốt Tất Liệt) và bản đồ động với vạch biên giới nháy; B03 vào ngay chi tiết lạ: giỏi bắn cung mà ra hàng. Rủi ro: bản đồ ở giây 3 có thể trông như bài giảng. Cách giảm: bản đồ chỉ khoảng 2 giây, chấm xanh chạy, rồi cắt ngay sang hồi tưởng Kiện bắn cung.
- **Chỗ dễ lướt:** B03, khoảng giây 6–11. Đã bỏ "cháu nội vua Thái Tông", "đọc binh thư"; hai câu ngắn, kể việc không bình phẩm; "giỏi cưỡi ngựa bắn cung" là chỗ cài cho cú lật B09.
- **Khoảnh khắc mạnh nhất:** B06–B09, khoảng 18 giây. Ồn nhất (đánh đêm phá vây) → lặng hẳn → một cái tên → phựt → yên ngựa trống.
- **Chỗ đáng gửi bạn bè:** ông hoàng giỏi bắn cung chết vì cung tên của một người hầu; chết rồi còn bị đổi thành Mai Kiện; cả bộ sử nhắc tên người bắn đúng một lần.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi; câu 1 có tên + vai + chuyện hỏng, 8 âm tiết, nghe trọn khoảng 2,3 s (ước lượng) — đo lại khi lồng tiếng
- [x] Một lời hứa thống nhất với tiêu đề làm việc; hình mở có hành động rõ; ba giây đầu chỉ một dòng chữ lớn
- [x] Đủ các dòng bắt buộc của `rules.md` mục 5, 6, 7: Điểm neo · Câu 1 · Câu 2 · Câu đáng kể lại · Ý mang về · Vì sao · So sánh đời thường
- [x] 5 open loops; vòng lớn nhất (L1) đóng trọn ở B12–B13, sau 85% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi khẳng định có mã `[F#]`; riêng tên Hốt Tất Liệt (B02, B10) lấy từ niên hiệu trong chính đoạn *Nguyên sử* của F2 — xem ghi chú B02
- [x] Không lời thoại bịa cho Nguyễn Địa Lô hay Trần Kiện; không "phục sẵn", "quất ngựa chạy", "một phát tên", "thần tiễn", "ngũ hổ tướng"
- [x] Thời lượng công thức 64,1 s, lệch +0,1% so với mục tiêu 64 s (trong ±10%); khối dài nhất 30 âm tiết (B11, gồm câu sử trích nguyên văn); câu dài nhất 22 âm tiết (B11)
- [x] Chế độ B, không có video mẫu; lời đối thủ đã đọc ở G1 (`raw_ref/doi_thu/`); đã đổi các chỗ AI soát thấy na ná ("giương cung", "kéo căng dây cung", "đủ họ tên", "không bao giờ ra khỏi nước")
- [x] Mọi khối có Gợi ý hình ảnh; chữ lớn trên màn hình ≤ 7 từ (dòng ghi nguồn là chữ nhỏ)
