---
ep_id: ep41_phan_tram_dao_nguoc
file: 02_script_voice
gate: G2
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"ok\" — trả lời câu hỏi \"Anh/chị có duyệt G2 kịch bản ep41 (phần trăm đảo ngược, 6 câu, câu chốt \"a phần trăm của b bằng b phần trăm của a\") để tôi tạo giọng đọc và làm storyboard không?\""
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: null
target_duration_sec: 25
estimated_duration_sec: 25.6   # node _workflows/bin/studio.mjs estimate-timing <ep_id> --dry
syllables: 86
updated: 2026-12-17
---

# Kịch bản thu âm — ep41_phan_tram_dao_nguoc

> **Chủ kênh đọc cột "Thoại đọc" từ trên xuống.** Đồng ý thì gõ `/approve ep41_phan_tram_dao_nguoc G2` (hoặc trả lời duyệt trong hội thoại).
> Một người kể: Tony Hoang. Cột `Diễn` (tiếng Anh) chỉ gửi cho máy đọc, không thành lời — chỉ dùng tính từ ngắn (ep40: chỉ dẫn "step by step" từng bị máy đọc thành tiếng).
> Ngoại lệ đã duyệt ở G0: mẹo tính nhẩm ngoài ngách lịch sử; không chibi; lời đọc gọi người xem là "bạn"; khung mẹo thay khung 5 đoạn; câu 1 là câu đố thay "chuyện hỏng".

## Lời hứa & thông điệp
- **Lời hứa của video:** xem xong, nhẩm được những phép phần trăm "khó" như 8% của 25 trong vài giây, và biết vì sao cách đó luôn đúng.
- **Thông điệp cốt lõi (1 câu):** đảo hai số trong phép phần trăm, kết quả không đổi; chọn phía dễ tính.
- **Hành trình cảm xúc:** bị đố (8% của 25?) → tự nghĩ 1 giây → "ồ" (đảo thành 25% của 8, ra 2) → dùng ngay (giảm giá) → "à, ra thế" (8 nhân 25 cũng như 25 nhân 8) → nhớ công thức, muốn đố bạn.
- **Tiêu đề làm việc** (chưa phải gói đăng): *"8% của 25 là bao nhiêu? Đảo số là ra"*.
- **Khung cấu trúc:** khung mẹo đã duyệt ở G0: câu đố → đảo số → ra đáp số → ví dụ đời thường → vì sao → câu đáng kể lại. Ví dụ đời thường đặt **trước** câu giải thích để câu hỏi lớn nhất ("đảo số mà vẫn đúng sao?") được giữ tới khoảng 80% video (AI soát lượt 2). Đổi so với brief (theo G1, chủ kênh đồng ý): ví dụ "18% của 50" (trùng ví dụ của bài gốc năm 2019) thay bằng "món 50 nghìn giảm 12%".
- **Ý mang về:** x% của y bằng y% của x, vì cả hai đều là x nhân y rồi chia 100; gặp phần trăm khó thì đảo sang phía có 25%, 50%… để nhẩm.
- **Vì sao:** về toán, hai phép đều là hai số nhân nhau rồi chia 100, nhân đổi chỗ không đổi kết quả [F1]; với người xem, dùng được ngay khi mua sắm cuối năm, và trong các video tiếng Việt đã khảo sát chưa thấy video nào dạy mẹo đảo số [F8].
- **So sánh đời thường:** không dùng trong lời đọc (không có so sánh ngắn đúng bản chất). Hình B05 cho thấy 8 × 25 và 25 × 8 là cùng một con số.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** một phép phần trăm "khó" nhẩm ra ngay bằng cách đảo số.
- **Điểm neo:** phép tính "phần trăm của" quen thuộc trong Toán lớp 5 [F7], gặp lại mỗi lần thấy biển giảm giá.
- **Câu 1 — cái gì + chuyện gì bất ngờ:** "Tám phần trăm của hai mươi lăm là bao nhiêu?" Cái cụ thể: một phép tính trông khó nhẩm. Điều bất ngờ đến ngay ở câu 2 (đừng tính). Ngoại lệ đã duyệt ở G0: câu đố thay "chuyện hỏng".
- **Câu 2 — sự việc đi tiếp:** "Khỏi tính, đảo hai số: hai mươi lăm phần trăm của tám." ("Khỏi tính" thay "Đừng tính" để khỏi nghe như bảo bỏ phép tính — AI soát lượt 1) Hành động ngay, không mở bằng năm, nơi chốn hay bối cảnh.
- **Câu đáng kể lại:** "a phần trăm của b bằng b phần trăm của a." Dạng công thức học sinh quen đọc trong giờ toán, nói rõ hai số nào đổi chỗ, kể lại một mình vẫn hiểu (AI soát lượt 1–2); chỉ khẳng định hai bên bằng nhau [F1], không hứa phép nào đảo xong cũng dễ hơn [F6]. Khi tạo giọng: thay chữ "b" bằng "bê" chỉ trong lần gửi máy đọc (`--replace b=bê`), phụ đề vẫn hiện "b".
- **Cụm gây tò mò cần nghe trọn:** "Tám phần trăm của hai mươi lăm" (7 âm tiết).
- **Mốc kết thúc cụm — ước lượng:** khoảng 1,8 giây ở 3,84 âm tiết/giây (cả câu hỏi 10 âm tiết khoảng 2,6 giây). Chưa phải timing đo.
- **Cách hiện chữ:** **cả phép tính 8% của 25 = ? có ngay từ khung 0** (dựng bằng mã), hai thẻ 8% và 25 nảy nhẹ theo lời đọc; phụ đề từng cụm từ B01 (chốt một cách dựng — AI soát lượt 1).
- **Đố trước (Điều mới đem thử, brief mục 2):** sau B01 lặng khoảng 0,8 giây, có đồng hồ nhỏ tích tắc trên hình, để người xem tự nghĩ (đặt bằng `--pause B01=0.8` khi ghép giọng).

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "Tám phần trăm" | Khung 0: trên trang vở ô ly, cả phép tính **8% của 25 = ?** (thẻ 8, dấu %, chữ "của", thẻ 25); thẻ 8 nảy nhẹ | 8% của 25 = ? |
| 1–2 s | "của hai mươi lăm" | Thẻ 25 nảy nhẹ | 8% của 25 = ? |
| 2–3 s | "là bao nhiêu?" | Dấu ? rung nhẹ; câu hỏi dứt khoảng 2,6 s, đồng hồ nhỏ tích tắc trong lúc lặng 0,8 s (kéo qua mốc 3 s) | 8% của 25 = ? |

## Kịch bản

| ID | Chương | Diễn | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | Câu đố | curious, playful | Tám phần trăm của hai mươi lăm là bao nhiêu? | Khung 0: trang vở ô ly, cả phép tính 8% của 25 = ? có sẵn; hai thẻ nảy nhẹ theo lời; sau câu hỏi, đồng hồ nhỏ tích tắc trong lúc lặng | 8% của 25 = ? | Lên giọng ở "bao nhiêu" · sau khối lặng ~0,8 s (đố trước) · mọi chữ số dựng bằng mã · [F2] |
| B02 | Đảo số | confident, quick | Khỏi tính, đảo hai số: hai mươi lăm phần trăm của tám. | Hai thẻ 8 và 25 **bay vòng đổi chỗ** cho nhau, dấu % đứng yên → thành 25% của 8 | 25% của 8 | **Khoảnh khắc mạnh nhất**: cú đổi chỗ đúng chữ "đảo" · [F1][F2] |
| B03 | Ra đáp số | satisfied, clear | Hai mươi lăm phần trăm là một phần tư. Một phần tư của tám: hai. | 25% hóa thành ¼; tám chấm tròn chia làm bốn nhóm, mỗi nhóm hai chấm → nhóm đầu sáng → dòng chốt **¼ của 8 = 2** | ¼ của 8 = 2 | Chữ chốt có đủ số 8 để tắt tiếng vẫn hiểu (AI soát lượt 2) · [F7][F2] |
| B04 | Đi mua đồ | friendly, quick | Món năm mươi nghìn giảm mười hai phần trăm: đảo thành năm mươi phần trăm của mười hai nghìn, tức giảm sáu nghìn. | Thẻ giá 50.000đ có nhãn −12% (dựng bằng mã, không tên cửa hàng) → dòng 12% của 50 nghìn → hai số đổi chỗ thành 50% của 12 nghìn → 50% hóa thành ½ → = 6.000đ, chữ GIẢM 6.000đ | GIẢM 6.000đ | Nói rõ "năm mươi phần trăm của mười hai nghìn" và "tức giảm sáu nghìn" để khỏi nghe thành giá phải trả (AI soát lượt 1); tính theo nghìn đồng: 12% × 50 = 50% × 12 = 6 · không nêu cửa hàng, chương trình giảm giá thật · [F1][F2][F7] |
| B05 | Vì sao | calm, clear | Đảo được, vì tám nhân hai mươi lăm cũng như hai mươi lăm nhân tám. | Hai dòng xếp chồng: 8% của 25 = 8 × 25 : 100 và 25% của 8 = 25 × 8 : 100; đúng chữ "tám nhân hai mươi lăm" hai tích sáng cùng lúc, cùng ra 200, rồi : 100 = 2 | 8 × 25 = 25 × 8 | Đóng câu hỏi lớn nhất "đảo số mà vẫn đúng sao?" ở khoảng 80% · phần ": 100" chỉ hiện trên hình · [F1] |
| B06 | Kết | warm, clear | a phần trăm của b bằng b phần trăm của a. | Công thức lớn trên vở: **a% của b = b% của a**, hai chữ a, b bay đổi chỗ một lần; góc dưới: 8% của 25 = 2 (vòng về khung 0) | a% của b = b% của a | **Câu đáng kể lại** · gửi máy đọc với `--replace b=bê` · [F1][F6] |

Không có lời kêu gọi trong lời đọc. Bình luận ghim (G5) đã định ở brief: "Gặp 8% của 25: bạn đảo số hay bấm máy tính cho chắc?"

**Không dùng:** hai ví dụ của bài gốc năm 2019 (4% của 75, 18% của 50) [F3]; tên người đăng bài gốc (không cần cho mẹo, giữ video ngắn).

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | 8% của 25 là bao nhiêu? | B01 | B03 |
| L2 (lớn nhất) | Đảo số mà vẫn đúng sao? | B02 | B05 (khoảng 80% thời lượng) |
| L3 | Dùng vào việc gì, với tiền thật thì sao? | B03 | B04 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B02, B04, B05, B06 | "đảo hai số"; "tám nhân hai mươi lăm cũng như hai mươi lăm nhân tám"; "a phần trăm của b bằng b phần trăm của a" |
| F2 | B01, B02, B03, B04 | 8% của 25 = 25% của 8 = 2; 12% của 50 nghìn = 50% của 12 nghìn = 6 nghìn (máy tính lại) |
| F6 | B06 | câu kết chỉ nói hai bên bằng nhau, không hứa phép nào đảo xong cũng dễ |
| F7 | B03, B04 | "hai mươi lăm phần trăm là một phần tư"; 50% là ½ (trên hình B04) |

Kiểm máy: 8 × 25 = 200, 200 : 100 = 2; 25% của 8 = 8 : 4 = 2; 12% của 50.000 = 6.000; 50% của 12.000 = 6.000.

## Phương án hook dự phòng (chủ kênh có thể đổi)
0. **(câu kết cũ, bỏ ở lượt soát 1–2)** "Phần trăm khó thì thử đảo hai số, kết quả không đổi." rồi "Đổi chỗ số phần trăm với số đứng sau, kết quả không đổi." Chưa đủ rõ hai số nào khi kể riêng.
1. **(câu mở của brief)** "Tám phần trăm của hai mươi lăm là bao nhiêu? Đừng tính, đảo hai số lại." Gộp đố và mẹo vào một khối, mất chỗ lặng để người xem tự nghĩ.
2. **(dân toán cũng không biết — G1 góc 2)** "Có người có bằng Toán còn không biết mẹo phần trăm này." Tò mò mạnh, nhưng 12 âm tiết và chưa cho thấy phép tính ở khung 0.

## Tự chấm như người lướt điện thoại

- **3 giây đầu:** cả phép tính 8% của 25 = ? có ngay khung 0, đọc to — người xem tự nhẩm thử.
- **Giây 3–10, chỗ kênh hay mất người:** lặng đố trước dứt khoảng 3,4 s, cú đổi chỗ hai thẻ số (B02) ở khoảng 3,5–6,5 s; đáp số 2 (cuối B03) khoảng 10,5 s (ước lượng).
- **Khoảnh khắc mạnh nhất:** B02, hai thẻ bay đổi chỗ.
- **Quanh giây 10–11 (chỗ AI soát thấy dễ lướt):** giờ là ví dụ giảm giá B04 — có tiền thật, thẻ giá, cú đổi chỗ thứ hai; câu giải thích B05 dời về gần cuối.
- **Chỗ dễ lướt:** B05 (giải thích). Giữ một câu; hai tích sáng ngay theo lời, cùng ra 200.
- **Chỗ đáng gửi bạn bè:** đố bạn "8% của 25"; mẹo giảm giá ở B04; công thức ở B06.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1, ý gây tò mò nghe trọn ước lượng 1,8 s (cả câu hỏi 2,6 s)
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề làm việc; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 ghi là ước lượng
- [x] Đủ các dòng bắt buộc của `rules.md` mục 5, 6, 7: Điểm neo · Câu 1 · Câu 2 · Câu đáng kể lại · Ý mang về · Vì sao · So sánh đời thường
- [x] ≥ 3 open loops, vòng lớn nhất (đảo số vẫn đúng sao?) đóng ở B05, khoảng 80% (đổi thứ tự B04/B05 sau AI soát lượt 2)
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu: 25,6 s so với 25 s (+2,5%); cộng 0,8 s lặng đố trước ≈ 26,4 s (+5,6%)
- [x] Trùng lời với video đối thủ: `studio.mjs overlap` với phụ đề video 2,9 triệu lượt (`raw_ref/doi_thu/RZsHCeiwwWA.vi.txt`) — 0 chuỗi ≥ 8 âm tiết; 3 video Short còn lại không có phụ đề — Claude chỉ xem khung hình (chữ viết tay), chưa nghe lời đọc nếu có
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
