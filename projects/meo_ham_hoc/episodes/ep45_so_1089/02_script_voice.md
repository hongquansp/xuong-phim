---
ep_id: ep45_so_1089
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-20
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-20): \"Duyệt G2, làm tiếp đi\" — trả lời câu hỏi \"Anh/chị có duyệt G2 cho kịch bản ep45 (9 câu ở trên, khoảng 30 giây) để tôi tạo giọng đọc và làm storyboard không?\"; bản sau 5 lượt AI soát (02_script_review.md)."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json
target_duration_sec: 30
estimated_duration_sec: 30.0   # node _workflows/bin/studio.mjs estimate-timing <ep_id> --dry
syllables: 141
updated: 2026-12-20
---

# Kịch bản thu âm — ep45_so_1089

> **Chủ kênh đọc cột "Thoại đọc" từ trên xuống.** Đồng ý thì gõ `/approve ep45_so_1089 G2` (hoặc trả lời duyệt trong hội thoại).
> Một người kể: Tony Hoang, đọc **nhanh** như ep42 (máy đọc 1,2 lần + ghép tăng tốc 1,25 lần ≈ 5,6 âm tiết/giây, đã chốt ở G0). Cột `Diễn` (tiếng Anh, tính từ ngắn) gửi cho máy đọc, không thành lời.
> Ngoại lệ đã duyệt ở G0: toán vui ngoài ngách lịch sử; gia đình cậu bé là **chuyện minh họa hư cấu**; câu cuối hỏi thẳng người xem ("Còn bạn…", `rules.md` 8.2.4), còn lại kể ngôi thứ ba.
> Khác bản kể thử ở brief: bỏ lượt anh trai thử (bố tự thử hai số), để đoạn thử lại ngắn hơn và đỡ một nhân vật phải vẽ.

## Lời hứa & thông điệp
- **Lời hứa của video:** xem xong biết vì sao cậu bé đoán trúng con số bố còn chưa tính, và tự làm được trò ấy với số của mình.
- **Thông điệp cốt lõi (1 câu):** số ba chữ số có đầu với cuối cách nhau ít nhất hai: đảo, lấy lớn trừ bé, đảo kết quả rồi cộng, luôn ra 1089 [F1][F4].
- **Hành trình cảm xúc:** tò mò (tờ giấy úp ghi gì?) → nhẩm theo → "ủa, trúng thật" (lật giấy) → nghi ngờ (thử số khác, vẫn thế) → buồn cười (bố rửa bát, vẫn lẩm nhẩm) → "à, ra thế" (tám kết quả cùng thành 1089) → muốn thử ngay với số của mình.
- **Tiêu đề làm việc** (chưa phải gói đăng): *"Đoán trúng số bố sắp tính, bố phải rửa bát cả tuần"*. Cùng câu hỏi với câu mở: làm sao cậu bé đoán trước được.
- **Khung cấu trúc:** DNA `dna_kechuyen_phanthuong_cuolat_nhanh_short` theo `rules.md` mục 8: đặt cược (B01) → làm theo, số dồn nhanh (B02–B03) → bên thua lộ trước giây 10, lật giấy (B03–B04) → thử lại, nhịp cắt nhanh nhất (B05) → bố trả cược, khoảnh khắc nổi nhất (B06) → vì sao bằng hình (B07) → câu đáng kể lại (B08) → câu mời người xem (B09), khung cuối nối về khung đầu. Không có cú lật thêm (8.2.5, đã chốt ở G0).
- **Ý mang về:** trò 1089 mang đi đố người khác được ngay: nghĩ số ba chữ số, đầu với cuối cách nhau ít nhất hai; đảo; lấy lớn trừ bé; đảo kết quả rồi cộng: luôn 1089 [F1][F4].
- **Vì sao:** với số như thế, phép trừ chỉ có tám kết quả: 198, 297, 396, 495, 594, 693, 792, 891 [F2]; số nào cũng có 9 ở giữa, hai đầu cộng lại bằng 9, nên đảo rồi cộng đều thành 1089 [F3]. Video cho thấy bằng hình (B07), không giảng.
- **So sánh đời thường:** không dùng. Hình tám phép cộng cùng ra 1089 đã đủ rõ; thêm so sánh thì quá 30 giây.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** cậu bé đoán trúng con số bố còn chưa tính, bằng cách nào.
- **Điểm neo:** ván cá trong nhà, thua thì rửa bát (câu 1); trò "nghĩ một số đi" ai cũng từng bị đố (B02).
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** "Cậu bé cá với bố: đoán trúng số bố sắp tính thì bố rửa bát cả tuần." Theo `rules.md` 8.1.1 (đúng câu đã duyệt ở G0; giữ chữ "thì" để nghe rõ điều kiện: trúng thì bố mới rửa bát — AI soát lượt 3): người trao là bố, phần thưởng là bố rửa bát cả tuần, thử thách là đoán trúng số bố sắp tính. Chỗ trái khoáy: con đoán trước một con số bố còn chưa tính ra.
- **Câu 2 — sự việc đi tiếp:** "Bố chọn bảy trăm bốn mươi hai, đầu cuối cách nhau ít nhất hai." Vào hành động ngay, không mở bằng năm, nơi chốn hay bối cảnh. Người xem biết luật chọn số trước khi nhẩm theo (8.2.1).
- **Câu đáng kể lại:** "Số ba chữ số, đầu cuối cách nhau ít nhất hai: đảo, lớn trừ bé, đảo kết quả cộng vào, luôn ra một nghìn không trăm tám mươi chín." Có đủ điều kiện, chiều trừ và hai số hạng nên đứng một mình vẫn làm đúng [F1][F4]; nằm trong 10 giây cuối, ngay trước câu mời (8.2.4).
- **Cụm gây tò mò cần nghe trọn:** "Cậu bé cá với bố: đoán trúng số bố sắp tính" (11 âm tiết).
- **Mốc kết thúc cụm — ước lượng:** khoảng 2,0 giây ở 5,6 âm tiết/giây; "Cậu bé cá với bố" hết khoảng 0,9 giây; cả câu 1 (17 âm tiết, vượt mốc 12 âm tiết của skill 03 như ep42, vì phải đủ ba thứ của 8.1.1) hết lời khoảng 3,0 giây, hết khối khoảng 3,3 giây. Hình cho thấy cả ba thứ ngay từ khung 0, không chờ lời. Chưa phải timing đo.
- **Cách hiện chữ:** không headline. Chữ nhỏ cố định góc trên **"Chuyện minh họa"** suốt phần truyện B01–B06 (8.1.6); phụ đề từng cụm theo chuẩn kênh (chữ trắng viền đen, ~76% chiều cao — `rules.md` mục 1). Chữ số viết tay to trên tờ giấy của bố là một phần của hình (dựng bằng mã như ep41), đặt ở nửa trên khung, không chồng dải phụ đề.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "Cậu bé cá với bố" | Khung 0, một khung đủ ba thứ: cậu bé đập tờ giấy úp xuống bàn, cười tự tin; cạnh đó tờ giấy trắng và cây bút của bố đang nhíu mày, giữa hai tờ là dấu "= ?" vẽ tay (số viết sẵn phải trùng số bố sắp tính); bong bóng trên đầu bố đã có chồng bát cao ngất và dải lịch bảy ô (cả tuần) | Chuyện minh họa (nhỏ, góc trên) |
| 1–2 s | "đoán trúng số bố sắp tính" | Đẩy máy vào hai tờ giấy: tờ úp của cậu bé (không lộ số) và tờ trắng của bố, ngòi bút lơ lửng | — |
| 2–3 s | "thì bố rửa bát cả tuần" | Bong bóng phóng to: bố đeo tạp dề trước chồng bát; dải lịch bảy ô lật nhanh từng ngày, mỗi ngày bát chồng thêm | — |

## Kịch bản

| ID | Chương | Diễn | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | Ván cá | playful, confident, fast | Cậu bé cá với bố: đoán trúng số bố sắp tính thì bố rửa bát cả tuần. | Phòng khách (nền P03 của ep42). Khung 0 đủ ba thứ: cậu bé đập tờ giấy úp xuống bàn; tờ giấy trắng và cây bút của bố, giữa hai tờ là dấu "= ?" vẽ tay (luật thắng: hai số trùng nhau — AI soát lượt 5); bong bóng trên đầu bố có chồng bát và dải lịch bảy ô → đẩy vào hai tờ giấy → bong bóng phóng to, lịch lật bảy ngày, bát chồng thêm; chữ nhỏ cố định góc trên "Chuyện minh họa" | — | Đọc liền một hơi, tinh nghịch · chuyện minh họa hư cấu |
| B02 | Bố tính | quick, rhythmic | Bố chọn bảy trăm bốn mươi hai, đầu cuối cách nhau ít nhất hai. | Tờ giấy của bố, chữ viết tay to dựng bằng mã: "742" hiện đúng lúc đọc → khoanh tròn chữ số 7 và 2, mũi tên nhỏ nối hai số | 742 · 3 chữ số · đầu, cuối cách ≥ 2 | Đọc rõ con số · luật chọn số nói ngay, trước khi người xem nhẩm theo (8.2.1) · [F1] |
| B03 | Bố tính | quick, building suspense | Đảo ngược, lớn trừ bé, đảo kết quả rồi cộng: một nghìn không trăm tám mươi chín. | Các số **dồn trên cùng một tờ, không biến mất**: chữ số 7 và 2 nhảy đổi chỗ thành 247 → 742 − 247 = 495 → 495 nhảy thành 594 → 495 + 594 hiện đúng lúc đọc "cộng" → bố viết 1089; **cùng lúc** cậu bé lật tờ giấy úp: 1089 viết sẵn; hai số 1089 đặt cạnh nhau, "ting"; con dấu đỏ BỐ THUA đập xuống khi đọc xong con số | BỐ THUA | Dồn nhanh, nhấn rõ cả con số cuối · cú lật giấy trùng tiếng "một nghìn…" (ước lượng giây 8,0), con dấu BỐ THUA khi đọc xong con số (ước lượng giây 9,5) — trước giây 10 (8.1.3), con dấu BỐ THUA là chữ chốt · các phép tính là chữ viết tay trên tờ giấy (thuộc hình), không phải chữ phủ · [F1] |
| B04 | Lật giấy | flat, clear enunciation | Đúng số cậu viết sẵn. Bố thua. | Cắt thẳng từ con dấu BỐ THUA sang **hình mẹo kỳ quặc** (8.1.4, 8.2.2): hai cái bát in số 495 và 594 tự xoay trên bàn rồi trượt vào hai bên dấu cộng, đập vào nhau ra 1089, kèm tiếng bút rơi và tiếng bố "hả?" → cận mặt bố há hốc, cậu bé giơ tờ giấy 1089 cạnh mặt | — | Hai câu ngắn, chữ cuối là ý chính nên đọc rõ từng chữ · bát là cái giá của ván cá, nên hình mẹo nối luôn vào chuyện (AI soát lượt 2) |
| B05 | Thử lại | incredulous, fast | Bố không tin, thử chín trăm mười ba, rồi năm trăm tám mươi mốt. Vẫn ra số ấy. | Bốn cảnh, mỗi cảnh ~0,9 giây, các bước giữa chạy bằng hoạt ảnh số trên cùng một tờ: (1) bố giành bút viết 913; (2) tờ 913: 913 − 319 = **594** (số giữa hiện lớn), 594 + 495 = 1089, "ting"; (3) tờ 581: 581 − 185 = **396** (hiện lớn), 396 + 693 = 1089, "ting"; (4) ba tờ giấy xếp cạnh nhau cùng 1089. Người xem dừng hình vẫn đọc đủ số | 913 → 1089 · 581 → 1089 | Nhịp cắt nhanh nhất video · hai số giữa khác nhau (594, 396) mà đích vẫn như nhau · [F1] |
| B06 | Bố thua | comic, deadpan | Bố đeo tạp dề rửa bát cả tuần, vừa rửa vừa nhẩm thử số khác. | Nền mới: bồn rửa bát; bố đeo tạp dề, chồng bát cao ngất, tiếng bát đĩa lách cách; bong bóng nghĩ trên đầu bố hiện vài số đủ luật (vd 853, 461) đang tính, số nào cũng ra 1089; cậu bé đứng sau cười khúc khích | — | **Khoảnh khắc nổi nhất** về hình và tiếng, giữ ≥ 2 giây (`rules.md` mục 0, 8.2.3) · số trong bong bóng phải đủ luật |
| B07 | Vì sao | curious, clear | Bố đâu biết: chọn số như thế, phép trừ chỉ có tám kết quả. | Nền tối nhẹ, dòng đầu ghi luật "3 chữ số · đầu, cuối cách ≥ 2". (1) Quy tắc chung, ngay trên 742 − 247: hai chữ số 4 ở giữa triệt nhau, hiện (7 − 2) × 99 = 495, rồi chốt dòng chữ "Hiệu = 99 × độ lệch hai đầu" (luôn lấy lớn trừ bé nên số nào cũng thế). (2) Cột tám dòng (dựng bằng mã): lệch 2 → 198, lệch 3 → 297, … lệch 9 → 891 — độ lệch chỉ từ 2 tới 9 nên chỉ có tám hiệu. (3) Dòng 495 + 594 sáng trước: hàng đơn vị 5 + 4 = 9, hàng chục 9 + 9 = 18 viết 8 nhớ 1, hàng trăm 4 + 5 + 1 = 10 → 1089; rồi bảy dòng còn lại bật số đảo cùng một lúc (một cụm, không lần lượt), sáng "= 1089"; trọn giây giữ hình dành cho bảng kết quả đã đủ. Giữ hình thêm ~1 giây sau lời (ghép giọng: `audio_sync --pause B08=1.0`) | lệch 2…9 → 8 hiệu | Cho thấy, không giảng (8.2.2): lời chỉ một câu ~2,5 giây, hình cho thấy vì sao đủ tám hiệu (AI soát lượt 3) · "như thế" nối về luật đã nói ở B02 và ghi trên hình · [F2][F3] |
| B08 | Mẹo 1089 | warm, clear, rhythmic | Số ba chữ số, đầu cuối cách nhau ít nhất hai: đảo, lớn trừ bé, đảo kết quả cộng vào, luôn ra một nghìn không trăm tám mươi chín. | Quay lại tờ giấy 742 đã đủ các dòng tính: khoanh 7 và 2; nhãn nhỏ viết tay "đảo", "lớn trừ bé", "đảo", "cộng" lần lượt sáng cạnh từng dòng đúng lúc đọc; khi đọc "đảo kết quả cộng vào" chỉ còn 495 + 594 sáng, các dòng khác mờ; cuối câu 1089 to giữa khung | 1089 | **Câu đáng kể lại** (6.5) · 29 âm tiết, dưới mức trần 30 của skill 03; có điều kiện, chiều trừ và hai số hạng ("đảo kết quả cộng vào") nên đứng một mình vẫn làm đúng được (AI soát lượt 1–2) · [F1][F4] |
| B09 | Mẹo 1089 | friendly, inviting | Còn bạn, chọn một số như thế: ra số mấy? | Khung cuối giống khung đầu: tờ giấy úp trên bàn, cây bút đặt cạnh, chĩa về phía người xem; xem lại thì nối thẳng vào khung 0 | RA SỐ MẤY? | Câu mời người xem, trả lời bằng một con số (8.2.4), ~2 giây · "như thế" nối về luật vừa nói ở B08 để không ai chọn số bất kỳ (AI soát lượt 1–2) · không xin thích, chia sẻ hay đăng ký |

Không có lời kêu gọi trong lời đọc (hồ sơ kênh: CTA chỉ ở mô tả). Bình luận ghim (`rules.md` 7.5) chốt ở G5; brief đã gợi ý một câu.

**Nhịp cắt (8.1.5):** dự tính 18–20 lần cắt trong 30 giây (~36–40 lần/phút): B01 hai lần, B02 một, B03 bốn, B04 hai, B05 bốn, B06 hai, B07 một, B08 hai, B09 một (~19 lần). Skill 04 chốt số thật theo timing đo.

**Mốc ước lượng từng khối** (cách tính của `estimate-timing`: 5,6 âm tiết/giây, 0,25 giây sau mỗi dấu chấm, 0,2 giây giữa hai khối; skill 04 đo lại bằng giọng thật):

| Khối | B01 | B02 | B03 | B04 | B05 | B06 | B07 | B08 | B09 |
|---|---|---|---|---|---|---|---|---|---|
| Giây | 0–3,3 | 3,5–6,2 | 6,4–9,7 | 9,9–11,7 | 11,9–15,6 | 15,8–18,7 | 18,9–21,7 (+1 giây giữ hình) | 22,9–28,3 | 28,5–30,5 |

Vòng lặp lớn nhất (vì sao) đóng ở cuối B07, khoảng giây 21,7 (72% thời lượng), và chốt bằng câu B08 tới giây 28,3 (91%); câu đáng kể lại B08 bắt đầu ở giây 22,9, trong 10 giây cuối (từ giây 21,0; tổng ước lượng ~31 giây kể cả 1 giây giữ hình sau B07, lệch +3% so với mục tiêu). "Một nghìn…" ở B03 bắt đầu khoảng giây 8,0, con dấu BỐ THUA khoảng giây 9,5. B06 dài ~2,9 giây lời nên đã đủ mốc ≥ 2 giây; nếu storyboard giữ hình thêm thì các mốc sau lùi theo.

**Mô tả video (G5) có thể dùng:** cách làm và lời giải ngắn [F1][F2][F3]; 1089 × 9 = 9801 [F6]; nhà toán học David Acheson gặp trò này năm 1956 lúc 10 tuổi và đặt tên sách theo nó [F7][F8]. Không nói trò ra đời năm nào [F9]. Thông điệp cốt lõi ở brief mục 4 viết "số ba chữ số nào cũng ra 1089": khi đưa sang mô tả, tiêu đề, gói đăng thì dùng bản có điều kiện của file này (777 ra 0; 102 ra 198) — AI soát lượt 2.

## Video cùng đề tài đã đọc lời (`rules.md` 7.1)

Đã đọc ở G1, bảng B6 của `01_research_or_dna.md`. Ta khác ở các cảnh:

| Video | Lượt | Họ làm | Ta khác ở cảnh |
|---|---|---|---|
| Howcast, "How to Do the 1089 Number Trick" | 974 nghìn | Hỏi người đối diện có tin ngoại cảm không, làm với 642, nói trò đúng "95–98%" | B01 kể thành ván cá rửa bát; B02 và B08 nói đúng điều kiện nên luôn đúng; B07 cho thấy vì sao |
| Clear Physics, "Pick Any 3-Digit Number…" | 481 nghìn | Đoạn truyền hình cũ, 4,7 phút, lật tẩy bằng chữ thứ 10 trang 89 | Ta 30 giây; B05 bố tự thử thêm hai số, đích giống nhau; B09 hỏi người xem |
| steveee, "simple math trick (the answer is always 1089)" | 55 nghìn | Short 43 giây, chỉ có nhạc | Ta có chuyện, có lời, có người thua (B04, B06) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Tờ giấy úp ghi gì, cậu bé có đoán trúng không? | B01 | B03 (lật giấy) |
| L2 | Có phải ăn may không? | B04 | B05 |
| L3 | Bố có phải rửa bát thật không? | B01 | B06 |
| L4 (lớn nhất) | Vì sao số nào đủ luật cũng ra 1089? | B05 | cuối B07 (~giây 21,7, 72% thời lượng), chốt ở B08 (~91%) |
| L5 | Số của mình có ra 1089 không? | B09 | trong đầu người xem, hoặc ở bình luận; khung cuối nối về khung đầu |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B02, B03, B05, B06 (bong bóng), B08 | "đầu cuối cách nhau ít nhất hai"; "Đảo ngược, lớn trừ bé, đảo kết quả rồi cộng: một nghìn không trăm tám mươi chín"; ba số 742, 913, 581 đều thỏa điều kiện; "đảo, lớn trừ bé, đảo kết quả cộng vào" |
| F2 | B07 | "chọn số như thế, phép trừ chỉ có tám kết quả" (giới hạn bằng luật đã nói ở B02) |
| F3 | B07 (hình) | chữ số 9 ở giữa, hai đầu cộng thành 9; tám dòng cùng sáng "= 1089" |
| F4 | B08 | "luôn ra" — máy kiểm đủ 640 số thỏa điều kiện |
| F6, F7, F8 | mô tả video (G5) | không đọc trong 30 giây |

Các phép tính trong video đã kiểm: 742 − 247 = 495, 495 + 594 = 1089; 913 − 319 = 594, 594 + 495 = 1089; 581 − 185 = 396, 396 + 693 = 1089. Số trong bong bóng B06 [F1]: 853 − 358 = 495, 495 + 594 = 1089; 461 − 164 = 297, 297 + 792 = 1089 — G3 có thể đổi, miễn đủ luật.
Câu chuyện (bố, cậu bé, ván cá rửa bát, tờ giấy viết sẵn) là **minh họa hư cấu**, không phải dữ kiện.

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(kết quả trước)** "Bố rửa bát cả tuần vì con đoán trước số bố sắp tính." 13 âm tiết; mở bằng cái giá của bố, buồn cười hơn, nhưng lộ trước kết cục bố thua.
2. **(câu hỏi nghịch lý)** "Làm sao đoán trúng một con số bố còn chưa tính ra?" 12 âm tiết; gợi tò mò mạnh nhưng mất ván cá cược, trái 8.1.1.

## Tự chấm như người lướt điện thoại
- **3 giây đầu:** tờ giấy úp, tờ giấy trắng của bố, bong bóng chồng bát, lời đặt cược: người xem muốn biết giấy ghi gì.
- **Giây 3–10:** số dồn nhanh trên một tờ giấy, người xem nhẩm theo; ra 1089 và lật giấy cùng lúc, ước lượng giây 8,0; con dấu BỐ THUA khoảng giây 9,5.
- **Khoảnh khắc mạnh nhất:** B06 (bố đeo tạp dề rửa bát, vẫn lẩm nhẩm tính) — nổi nhất về hình và tiếng. Thứ nhì: cú lật giấy ở B03.
- **Chỗ dễ lướt:** B05, vì người xem đoán được kết quả. Cách giữ: ngay trước đó là hình hai cái bát mang số xoay vào dấu cộng (B04); B05 chỉ ~3,7 giây, bốn cảnh, hai số giữa khác nhau (594, 396). B07 dễ thành giảng bài: chỉ một câu, hình tám dòng sáng dần làm phần còn lại.
- **Chỗ đáng gửi bạn bè:** câu B08 (công thức đố người khác được ngay) và câu hỏi B09: người xem bình luận bằng con số của mình.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; có kế hoạch 0–3 s; cụm gây tò mò 11 âm tiết nghe trọn ước lượng ~2,0 s; cả câu 1 hết lời ~3,0 s (ước lượng, G3 đo lại)
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề làm việc; khung 0 có hành động và đủ ba thứ của 8.1.1; chữ gọn một lớp chính; mốc tại G2 ghi là ước lượng
- [x] Đủ các dòng bắt buộc của `rules.md` mục 5, 6, 7, 8: Điểm neo · Câu 1 · Câu 2 · Câu đáng kể lại · Ý mang về · Vì sao · So sánh đời thường · câu mời bằng một con số
- [x] 5 open loops; vòng lớn nhất (L4) đóng cuối B07 (~72%), chốt ở B08 (~91%)
- [x] Câu trung bình ~10 âm tiết (14 câu, 141 âm tiết); câu dài nhất B08 29 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng B2 của file 01 (không dùng F9, F10 có ⚠); mọi phép tính đã kiểm bằng máy; câu chuyện ghi rõ là hư cấu
- [x] Thời lượng ước lượng 30,0 s lời (estimate-timing --dry, +0,1%); ~31 s kể cả 1 giây giữ hình sau B07 (+3%)
- [x] Chế độ A: không áp dụng (chế độ B). Đã kiểm thêm với lời video tiếng Việt cùng trò (Scratch2711): 0 chuỗi ≥ 8 âm tiết
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ (phép tính viết tay trên giấy thuộc hình, không tính là chữ phủ)
