---
ep_id: ep20_vo_thi_sau
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-10
gate_notes: "Chủ kênh gõ /approve ep20_vo_thi_sau G2 (2026-12-10)."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 42
estimated_duration_sec: 45.4   # công thức 3,84 âm tiết/giây; theo giọng Tony Hoang đo ở ep19 thì lời đọc ~40–42 s + thẻ "nhớ nhanh" ~2,3 s ≈ 43–45 s
syllables: 141
updated: 2026-12-10
---

# Kịch bản thu âm — ep20_vo_thi_sau · Võ Thị Sáu

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), đọc liền trong 1–3 hơi.
> - **Thoại đọc:** đúng từng chữ sẽ đọc. `[ngừng]` = ngừng ~0,6 giây. Không dùng ký tự `|` và không xuống dòng trong ô.
> - **Gợi ý hình ảnh:** người xem THẤY gì — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy (kinh thánh `characters/char_chibi_2d_trong_3d.md`). G-CAN cận · G-TOAN toàn · G-THAP góc thấp · G-CAO góc cao · G-VAT cận vật thể · G-VAI qua vai.
> - **Chữ trên màn hình:** ≤ 7 từ, chỉ từ khóa; `—` nếu không có. Phụ đề 1–3 âm tiết tự chạy theo giọng.
> - **Ghi chú:** cảm xúc / nhịp đọc · mã số liệu `[F#]` từ hồ sơ nghiên cứu.
> - Một người kể duy nhất (Tony Hoang), ngôi thứ ba, gọi nhân vật là "chị".

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** biết **chuyện tấm bia mộ chị Võ Thị Sáu bị đập**: ai đập, ai dựng lại, người nằm đó là ai, đã làm gì — và điều gì không đập được. Tiêu đề dự kiến cùng trọng tâm, vd "Võ Thị Sáu: bia mộ bị đập, cái tên còn mãi" (chốt ở G5).
- **Thông điệp cốt lõi (1 câu):** Bia thì đập được, cái tên thì không.
- **Hành trình cảm xúc:** sững lại (bia mộ bị đập?) → tò mò (cô gái chưa đầy hai mươi ấy là ai) → nể (nửa đêm ở góc chợ) → nặng dần (án tử hình, hai ngày trên đảo, sát Tết) → lặng (chị hát) → bất bình (dựng, đập, dựng, đập) → ấm, tự hào (tên đường hôm nay).
- **Khung cấu trúc:** DNA `dna_kechuyen_nghichly_nhanvat_short`, khung 5 đoạn rút gọn cho ~42 giây: (1) nghịch lý + con số — bia mộ bị đập, người nằm đó chưa đầy **hai mươi** tuổi B01 · (2) xuất phát nhỏ bé — khoảng 14 tuổi vào đội B02 (không có câu coi thường nào có nguồn nên không viết) · (3) trận đầu thắng — buổi lễ tan tác B03 · (4) leo thang theo mốc — bị bắt, án tử hình, gần hai năm, chưa đầy hai ngày, bốn ngày là Tết B04–B06 · (5) cú lật — bia đập được, cái tên thì không B07–B08, rồi thẻ "nhớ nhanh". Không CTA.
- **Giọng điệu:** trang nghiêm, ấm, gọn. Không hài, không bi lụy, không hô khẩu hiệu (brief mục 5).

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** chuyện tấm bia mộ chị Võ Thị Sáu bị đập mà cái tên vẫn còn.
- **Điểm neo:** cái tên **Võ Thị Sáu** — quen qua tên đường, tên trường, bài hát [F16] (`rules.md` mục 5).
- **Cụm gây tò mò cần nghe trọn:** "Bia mộ chị Võ Thị Sáu từng bị đập nát." (10 âm tiết; nghe ra tên ở âm tiết thứ 6).
- **Mốc kết thúc cụm — ước lượng:** "Võ Thị Sáu" xong ~1,6 s; "đập nát" xong ~2,7 s (ep15: 9 âm tiết xong ở 2,40 s). Skill 04 đo lại trên `audio_timing.json`; xong sau 3,0 s thì chọn bản đọc khác, không tăng tốc giọng.
- **Cách hiện chữ:** phụ đề từng cụm 1–3 âm tiết; không headline, không nhãn tên.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1,6 s | "Bia mộ chị Võ Thị Sáu…" | G-VAT góc thấp: tấm bia xi măng thô trên nền cát, biển và hàng dương mờ phía sau; bóng một chiếc búa lớn trượt dần lên mặt bia (chỉ thấy bóng, không thấy người) | phụ đề |
| 1,6–2,7 s | "…từng bị đập nát." | Cùng góc: vết nứt chạy ngang mặt bia, bụi xi măng bung ra, máy rung nhẹ đúng chữ "đập" | phụ đề |

## Kịch bản

| ID | Chương | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|
| B01 | Tấm bia bị đập | Bia mộ chị Võ Thị Sáu từng bị đập nát. [ngừng] Người nằm đó chưa đầy hai mươi tuổi. | Theo kế hoạch 0–3 s (bóng búa → vết nứt, bụi); rồi G-CAN: Võ Thị Sáu chibi (áo bà ba, khăn rằn, tóc dài, dáng thiếu nữ chững chạc, không dựng giống ảnh chân dung) đứng trên con đường đất đỏ, gió thổi tóc, nhìn thẳng, bình thản | CHƯA ĐẦY 20 TUỔI | Câu 1 chắc, dứt ở "đập nát"; ngừng; câu 2 hạ giọng, chậm (mở L1, L2) · bia bị đập [F13] · chưa đầy 20 tuổi, đúng với mọi dị bản năm sinh [F3] |
| B02 | Cô gái Đất Đỏ | Khoảng mười bốn tuổi, chị vào đội công an xung phong Đất Đỏ. | G-TOAN chợ quê Đất Đỏ buổi sớm, nhà lá, đường đất đỏ, xe ngựa; G-VAI: chị xách giỏ đi chợ, len qua các sạp hàng, mắt quan sát | ĐẤT ĐỎ · 1947 | Nhanh hơn, gọn · vào Đội Công an xung phong Đất Đỏ năm 1947, khoảng 14 tuổi [F2] |
| B03 | Cô gái Đất Đỏ | Ngày quốc khánh Pháp, tỉnh trưởng mở mít tinh. Chị giấu lựu đạn ở góc chợ từ nửa đêm. Sáng ra, buổi lễ tan tác. | G-TOAN khán đài gỗ treo cờ dây ở chợ, chưa có người; G-CAO góc chợ nửa đêm, trăng mờ, một chiếc giỏ tre phủ lá chuối nằm khuất dưới sạp (**không vẽ lựu đạn**); G-THAP sáng: khói trắng, cờ dây rơi, mũ lăn trên đất, bóng đám đông tản ra (không ai bị thương, không thấy chị ném) | 14/7 · QUỐC KHÁNH PHÁP | Câu 2 nhỏ giọng, hồi hộp; câu 3 bật nhanh, dứt · mít tinh 14/7 do tỉnh trưởng tổ chức, đám đông giải tán [F4] · giấu từ nửa đêm ở góc chợ [F5] · không đọc năm, không nói thương vong (F4, F5 ⚠) |
| B04 | Án tử hình | Chưa tròn mười tám, chị bị bắt. Rồi án tử hình. | G-CAO chợ Tết: sạp hoa đổ nghiêng, chiếc khăn rằn của chị nằm lại trên nền đất đỏ (không cảnh bắt, trói); G-VAT: ô cửa sổ nhỏ trên tường đá, một vệt nắng hẹp dần | BỊ BẮT ĐẦU NĂM 1950 | Chậm lại, nặng; "tử hình" dứt, không gào (mở L3) · bị bắt đầu 1950, chưa tròn 18 [F6] · kết án tử hình [F7] · không đọc ngày xử, tên tòa (F7 ⚠) |
| B05 | Án tử hình | Giam gần hai năm, Pháp đưa chị ra Côn Đảo. Chưa đầy hai ngày sau, chị ra pháp trường. Còn bốn ngày nữa là Tết. | G-TOAN con tàu nhỏ giữa biển xám, đảo Côn Sơn hiện trong sương; G-VAT tờ lịch bóc lật nhanh 21 → 23; G-CAN cành mai còn nguyên nụ trong nắng sớm, phía sau là biển | CÔN ĐẢO · 1/1952 | Đều, nén; "chưa đầy hai ngày" rõ từng chữ; câu cuối nhỏ, buồn (đóng L3) · sau gần hai năm giam, 21/1/1952 ra Côn Đảo, sáng 23/1 bị xử bắn [F8, F9] · 23/1/1952 là 27 tháng Chạp, bốn ngày trước mùng 1 [F11] |
| B06 | Án tử hình | Người chôn cất chị kể: chị không chịu bịt mắt. [ngừng] Chị hát. | G-CAN bình minh trên biển: chị đứng nhìn thẳng về phía mặt trời, ánh sáng phủ lên mặt, điềm tĩnh (không trói, không súng, không lính); một dải vải xanh thẫm bay theo gió qua khung; G-TOAN: đàn chim biển vút lên khỏi hàng dương đúng chữ "hát" | — | Chậm, lặng; ngừng dài; "Chị hát" nhẹ, trong, không kịch · lời người tù Tám Vàng kể lại, chị phản đối bịt mắt [F14] · chị hát [F15] — không nêu tên bài, không trích câu nói (F15 ⚠); không khẳng định chị không bị bịt mắt (F14 ⚠) |
| B07 | Cái tên ở lại | Tù nhân kể: họ lén đúc bia cho chị. Chúa đảo cho đập. Họ dựng lại. Lại bị đập. | Bốn cảnh nhanh, mỗi câu một cảnh: G-VAT đêm, đèn dầu, mấy bàn tay trát xi măng lên tấm bia; G-THAP bóng búa, bụi bung; G-TOAN rạng sáng, một tấm bia mới đứng đúng chỗ cũ; G-VAT bụi bung lần nữa, màn hình trắng bụi | LỜI KỂ CỦA TÙ NHÂN | Nhịp dồn, mỗi câu một nhát; "Lại bị đập" trầm xuống (mở L4) · tù nhân đúc bia xi măng, chúa đảo cho đập, dựng lại, lại bị đập — nói rõ là lời kể [F13] · không nói số lần, "xe cán", chuyện linh thiêng |
| B08 | Cái tên ở lại | Bia thì đập được. Cái tên thì không. [ngừng] Hôm nay, nhiều con đường mang tên Võ Thị Sáu. | G-VAT mảnh bia vỡ nằm yên trên cát, một bông hoa trắng bên cạnh; bụi tan dần, chuyển khớp hình sang G-THAP bảng tên đường xanh giữa phố nắng hôm nay (chữ "VÕ THỊ SÁU" dựng bằng Remotion), học sinh áo trắng đạp xe qua; máy đẩy chậm vào tấm bảng. **Sau lời đọc: thẻ "nhớ nhanh"** (`list_reveal`, ~2,3 s, trên ảnh phố làm tối, chỉ nhạc nền) rồi cắt | VÕ THỊ SÁU | Hai câu đầu ngắn, chắc, cân nhau; ngừng; sáng dần, ấm; tên chị đọc rõ, chậm — nối thẳng về câu mở để xem lại (đóng L1, L4) · tên chị đặt cho đường phố ở nhiều địa phương [F16] · **thẻ "nhớ nhanh" — tập thử 2/3** (`rules.md` mục 5): ① "Võ Thị Sáu · quê Đất Đỏ, Bà Rịa" [F1] ② "23/1/1952 · hy sinh ở Côn Đảo" [F9, F10] ③ "1993 · Anh hùng LLVTND" [F17] |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Ai đập bia mộ chị, rồi sao nữa? (vòng lớn nhất) | B01 | B07–B08 (từ ~73% lời) |
| L2 | Cô gái chưa đầy hai mươi ấy đã làm gì? | B01 | B03 |
| L3 | Bản án tử hình có được thi hành không? | B04 | B05 |
| L4 | Bia cứ dựng là bị đập — vậy còn lại gì? | B07 | B08 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F13 | B01, B07 | "Bia mộ … từng bị đập nát"; "Tù nhân kể: họ lén đúc bia cho chị · Chúa đảo cho đập · Họ dựng lại · Lại bị đập" |
| F3 | B01 | "chưa đầy hai mươi tuổi" |
| F2 | B02 | "Khoảng mười bốn tuổi, chị vào đội công an xung phong Đất Đỏ"; chữ "1947" |
| F4, F5 | B03 | "Ngày quốc khánh Pháp, tỉnh trưởng mở mít tinh · giấu lựu đạn ở góc chợ từ nửa đêm · buổi lễ tan tác" |
| F6, F7 | B04 | "Chưa tròn mười tám, chị bị bắt · Rồi án tử hình" |
| F8, F9, F11 | B05 | "Giam gần hai năm, Pháp đưa chị ra Côn Đảo · Chưa đầy hai ngày sau, chị ra pháp trường · Còn bốn ngày nữa là Tết" |
| F14, F15 | B06 | "Người chôn cất chị kể: chị không chịu bịt mắt · Chị hát" |
| F16 | B08 | "nhiều con đường mang tên Võ Thị Sáu" |
| F1, F10, F17 | thẻ "nhớ nhanh" | quê; ngày hy sinh; danh hiệu năm 1993 |
| F12, F18, F19 | — | Không dùng: chuyện chép sai ngày mất, đôi bông tai gáo dừa (⚠ 1 nguồn), phim "Đất đỏ" 2027 (để dành cho mô tả, bình luận ghim) |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(đố bằng hình — câu gợi ý trong hồ sơ G1)** "Cái tên này từng bị đập nát trên bia mộ." — 10 âm tiết; phải nhìn bảng tên đường mới hiểu "cái tên này" là ai, người chỉ nghe sẽ lỡ điểm neo.
2. **(phủ định điều tưởng đã biết)** "Chị Võ Thị Sáu chỉ ở Côn Đảo chưa đầy hai ngày." — 12 âm tiết, ~3,3 s; sửa một hiểu lầm, nhưng không nối được với câu kết về cái tên.

## Câu hỏi & giả định cho chủ kênh
- **Chưa có AI khác soát:** vai trò `soat_kich_ban` (Gemini) hết hạn mức ngày 2026-12-10, còn khoảng 94 giờ. Claude tự đọc lại và sửa 2 chỗ: "Gần hai năm sau" (nghe như tính từ bản án) → "Giam gần hai năm"; bỏ lời hứa "vì sao bia bị đập" vì không nguồn nào nêu lý do.
- **Đổi câu mở so với hồ sơ G1:** hồ sơ gợi ý "Cái tên này từng bị đập nát trên bia mộ". Claude đổi thành "Bia mộ chị Võ Thị Sáu từng bị đập nát" vì luật kênh muốn điểm neo được **nói ra** ngay nhịp đầu, và câu mới khớp đúng F13 (nguồn nói bia bị đập). Câu cũ giữ ở hook dự phòng 1.
- **Có nhắc "lựu đạn" một lần trong lời đọc (B03):** bỏ đi thì người xem không hiểu vì sao buổi lễ tan và vì sao chị bị bắt. Hình không vẽ lựu đạn. Muốn tránh hẳn, thay bằng "Chị phục sẵn ở góc chợ từ nửa đêm" (cùng độ dài, kém rõ hơn).
- **Câu "Người chôn cất chị kể":** đi qua ba tay (ông Tám Vàng → ông Lê Văn Thiện → sách và báo), nên dùng chữ "kể" thay vì khẳng định.
- **Không đọc năm nào trong lời:** năm chỉ hiện bằng chữ (1947, 1950, 1/1952) để tiết kiệm lời.
- **Nhân vật cần tờ tư thế ở G3:** Võ Thị Sáu (đứng bình thản, xách giỏ, nhìn bình minh). Tù nhân chỉ thấy bàn tay; chúa đảo chỉ thấy bóng búa; học sinh ngày nay là khuôn chung.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md), ý gây tò mò nghe trọn mục tiêu ≤ 2 s/chậm nhất 3 s ở nhịp đọc tự nhiên
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 được ghi là ước lượng
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu
- [x] Chế độ A: không áp dụng (tập chế độ B, không có transcript mẫu)
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
