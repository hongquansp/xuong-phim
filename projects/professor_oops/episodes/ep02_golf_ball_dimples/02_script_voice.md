---
ep_id: ep02_golf_ball_dimples
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep02_golf_ball_dimples G2 (duyệt lại bản đã sửa sau AI soát). Trước đó: Chủ kênh đã gõ /approve ep02_golf_ball_dimples G2 lúc AI soát chưa xong. Sau soát, Claude sửa 2 lỗi dữ kiện (B12 thêm nearly — bóng lõm bay xa GẦN gấp đôi; B16 nói khoảng 300–500 vết lõm thay cho up to five hundred, vì luật không giới hạn số lượng) + câu B14 rõ hơn, bổ sung dịch chữ trên màn hình → theo luật 4 STUDIO_RULES trả G2 về review, chờ chủ kênh duyệt lại."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 60
estimated_duration_sec: 62.8   # node _workflows/bin/studio.mjs estimate-timing <ep_id> --dry (+4,7% so với 60; trong khoảng 45–65 s của rules.md)
syllables: 189
tts_voices: "Ball Maker=onwK4e9ZLuTAKqWW03F9"   # vai riêng của tập — kho guest_voices: "Vua hay quan uy nghiêm, Anh" (giọng Anh nghiêm, hợp ông thợ làm bóng khó tính; kho không có giọng Scotland)
reviewed: 02_script_review.md   # AI soát (agy) — xem cuối file soát
updated: 2026-12-06
---

# Kịch bản thu âm — ep02_golf_ball_dimples

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), một người nói. Cột **Thoại đọc** là tiếng Anh, đọc đúng từng chữ; cột **Dịch tiếng Việt** để chủ kênh duyệt (công cụ không đọc cột này). `[pause]` = ngừng ~0,6 giây.
> **Vai:** `Professor Oops`, `Mia`, `Leo` (giọng trong brief) · `Ball Maker` — ông thợ làm bóng golf Scotland khó tính, **không tên** (giọng ở frontmatter: Daniel — giọng Anh nghiêm). Không có Người dẫn riêng.

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** xem thầy Oops lỡ tay làm móp quả bóng golf mới tinh của một ông thợ làm bóng Scotland, càng sửa càng móp — rồi chính quả bóng móp bay xa gấp đôi; và hiểu vì sao bóng golf ngày nay đầy vết lõm.
- **Thông điệp cốt lõi (1 câu):** bóng nhẵn kéo theo một vùng không khí xoáy lớn phía sau, vết lõm làm vùng đó nhỏ lại nên lực cản giảm khoảng một nửa — và người chơi golf thật sự đã nhận ra bóng cũ trầy móp bay tốt hơn, nên thợ làm bóng tự đóng vết lên bóng mới.
- **Khung cấu trúc:** khung 8 nhịp của `rules.md` mục 4, **đúng thứ tự**: hành động kỳ quặc (B01) → đặt cược (B02–B03) → kẻ chế giễu + Leo phụ họa (B04–B05) → bằng chứng giả (B06) → leo thang nhịp ba (B07–B10) → cú lật (B11–B12) → giải thích + sự thật (B13–B14) → hình ảnh trả giá + punchline (B15–B17). Học từ DNA `dna_kechuyen_nghichly_nhanvat_short` (video mẫu chế độ A): **"chỗ trông như lỗi bị chê cười → chính chỗ đó thắng"**, câu chế giễu ngắn, ba lần leo thang, đối chiếu song song hai quả bóng ở cú lật, kết đột ngột không CTA. Không lấy câu chuyện, bối cảnh hay lời nào của video mẫu (brief mục 2).
- **Hành trình cảm xúc:** buồn cười vì hành động vô lý → "toang rồi" (bóng của ông thợ khó tính) → cười vì càng sửa càng móp → bất ngờ (quả móp bay gấp đôi) → "à ra thế" → cười ở câu chốt.

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook, tiêu đề, hình mở và phần kết cùng một trọng tâm — vết lõm trên bóng golf):** thầy Oops làm móp một quả bóng golf mới tinh → bị chê là phá hỏng → quả móp hóa ra bay xa gấp đôi → vì sao. Tiêu đề dự kiến cùng trọng tâm, vd "Why Golf Balls Have Dimples (My Fault)" *(Vì sao bóng golf có vết lõm — tại tôi)* — skill 06 chốt.
- **Cụm gây tò mò cần nghe trọn:** "I used a brand-new golf ball as a hammer." *(Tôi lấy một quả bóng golf mới tinh làm búa.)* — 11 âm tiết, cùng độ dài hook ep01 (đo thật 2,73 s). Mốc kết thúc **ước lượng ~2,7 s**; skill 04 đo lại bằng timing thật.
- **Cách hiện chữ:** phụ đề từng cụm khớp giọng + nhãn nhỏ "SCOTLAND, 1850s" góc trên; không headline lớn.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "I used a brand-new…" *(Tôi lấy một quả… mới tinh…)* | Khung 0: thầy Oops ngồi bệt trên sân golf ven biển, cầm quả bóng trắng nhẵn bóng **nện cốp cốp** vào máy Chrono-Clicker đang bốc khói | phụ đề theo cụm · nhãn "SCOTLAND, 1850s" |
| 1–2 s | "…golf ball…" *(…bóng golf…)* | Cận quả bóng: mỗi cú nện để lại một vết móp | phụ đề theo cụm |
| 2–3 s | "…as a hammer." *(…làm búa.)* | Thầy giơ quả bóng móp lỗ chỗ lên, cười hài lòng; sau lưng ông thợ làm bóng đứng sững | phụ đề theo cụm |

## Kịch bản

| ID | Chương | Vai | Thoại đọc | Dịch tiếng Việt | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| B01 | Hook | Professor Oops | I used a brand-new golf ball as a hammer. | Tôi lấy một quả bóng golf mới tinh làm búa. · Chữ: SCOTLAND, NHỮNG NĂM 1850 | Nền: sân golf ven biển Scotland, cỏ xanh, cờ lỗ golf, biển xám xa xa. Thầy ngồi bệt, cầm quả bóng trắng nhẵn nện vào máy Chrono-Clicker bốc khói (tư thế mới); quả bóng móp dần | SCOTLAND, 1850s | Nhịp 1. Tỉnh bơ như chuyện bình thường, nhanh. Thập niên 1850: bóng nhựa gutta-percha mới có từ khoảng 1848 [F1]; mốc "1850s" là lúc thầy hạ cánh (khung hư cấu, không nói năm cụ thể trong lời) |
| B02 | Đặt cược | Professor Oops | My Clicker jammed, and his ball was right there. | Máy Clicker của tôi bị kẹt, mà quả bóng của ông ấy nằm ngay đó. | Thầy chỉ ngón cái ra sau lưng: ông thợ làm bóng (tạp dề da, mũ nồi) mặt đỏ gay, tay cầm khay bóng trắng nhẵn | — | Nhịp 2. Hơi chột dạ, hạ giọng ở "his ball" |
| B03 | Đặt cược | Ball Maker | My new gutta-percha ball! Smooth as glass, for tomorrow's match! | Quả bóng gutta-percha mới của ta! Nhẵn như kính, để mai thi đấu! | Ông thợ giật lại quả bóng, giơ lên trước mặt: móp lỗ chỗ; khay bóng nhẵn bóng loáng phía sau | — | Nhịp 2 (cái giá: trận đấu ngày mai — hư cấu). Gào lên, giọng Anh nghiêm. "gutta-percha" đọc "GUT-uh PUR-chuh". Bóng gutta-percha đúc nhẵn, mới có từ khoảng 1848 [F1, F2] |
| B04 | Chế giễu | Mia | Great. You turned his ball into a raisin. | Hay lắm. Thầy biến quả bóng của ông ấy thành quả nho khô rồi. | Mia khoanh tay tỉnh bơ (`mia_to_bo`), cạnh đó quả bóng móp phóng to như quả nho khô | — | Nhịp 3 (kẻ chế giễu, 8 từ). Khô khốc |
| B05 | Chế giễu | Leo | Can I eat it? | Con ăn được không? | Leo sáng mắt, há miệng (`leo_hao_hec`) | — | Nhịp 3 (Leo phụ họa). Háo hức thật lòng |
| B06 | Bằng chứng giả | Professor Oops | My Clicker says golf just got cancelled! | Máy Clicker báo golf vừa bị xóa sổ rồi! (chơi chữ: "cancelled" vừa là bị hủy, vừa là bị cả mạng tẩy chay) · Chữ: GOLF: BỊ XÓA SỔ | Cận máy Chrono-Clicker: đèn ăng-ten đỏ, màn hình nhỏ chớp; thầy hoảng (`oops_hoang`, bản đèn đỏ) | GOLF: CANCELLED | Nhịp 4 (bằng chứng giả — tưởng phá hỏng lịch sử thật). Hoảng, nhanh dần |
| B07 | Ba lần sửa | Professor Oops | Fix one: I polish it smooth. | Cách sửa thứ nhất: tôi đánh cho nó nhẵn lại. · Chữ: CÁCH SỬA 1 | Thầy chà quả bóng bằng khăn quàng đỏ — chà xong còn trầy thêm | FIX 1 | Nhịp 5, lần 1. Tự tin |
| B08 | Ba lần sửa | Mia | Now it's scratched too. | Giờ còn trầy thêm nữa. | Mia nhìn quả bóng, mặt chán (`mia_giang_giai`) | — | Nhịp 5. Khô khốc |
| B09 | Ba lần sửa | Leo | I'll sit on it! | Để con ngồi lên nó! · Chữ: CÁCH SỬA 2 | Leo ngồi phịch lên quả bóng trên sỏi; nhấc lên thì in thêm vết sỏi | FIX 2 | Nhịp 5, lần 2. Hăng hái (chữ FIX 2 giữ nhịp ba, Leo không đọc đề mục) |
| B10 | Ba lần sửa | Professor Oops | Fix three: I hammer out the dents. | Cách sửa thứ ba: tôi gõ cho hết vết móp. · Chữ: CÁCH SỬA 3 | Thầy cầm búa thật gõ lia lịa — quả bóng giờ **đầy vết lõm đều khắp mặt** | FIX 3 | Nhịp 5, lần 3 — tệ nhất. Nói nhanh dần |
| B11 | Cú lật | Ball Maker | Ruined! I'll smack it into the sea. | Hỏng rồi! Ta phang nó xuống biển cho xong. | Ông thợ đặt quả bóng móp lên ụ đất, vung gậy gỗ hết sức về phía biển; cột cờ nhỏ "SMOOTH BALLS" cắm giữa sân (chỗ bóng nhẵn của ông thường rơi) | — | Nhịp 6 (mở cú lật). Giận dữ. Bẫy thắng giả theo DNA: phe "nhẵn hoàn hảo" tưởng đúng đến phút cuối |
| B12 | Cú lật | Ball Maker | Huh?! It flew nearly twice as far as my smooth ones. Get me a hammer! | Hả?! Nó bay xa gần gấp đôi mấy quả nhẵn của ta. Đưa ta cái búa! · Chữ: XA GẦN GẤP ĐÔI | Đối chiếu song song: một quả bóng nhẵn lạng rồi rơi ở cột cờ giữa sân; quả bóng móp bay thẳng, vượt xa gần gấp đôi. Ông thợ há hốc, rồi chìa tay đòi búa | NEARLY TWICE AS FAR | Nhịp 6 (cú lật). Ngỡ ngàng rồi hăm hở. Bóng có vết lõm bay xa **gần** gấp đôi bóng nhẵn — Scientific American, Penn State [F9 (1), xem B11 của hồ sơ]; không nói số yard |
| B13 | Sự thật | Mia | A smooth ball drags a big swirl of air behind it. Dents shrink that swirl and cut the drag about in half. | Bóng nhẵn kéo theo sau một vùng không khí xoáy lớn. Vết lõm làm vùng xoáy đó nhỏ lại và giảm lực cản khoảng một nửa. · Chữ: LỰC CẢN GIẢM KHOẢNG MỘT NỬA | Hình giải thích (không nhân vật): hai quả bóng bay cạnh nhau, dòng khí vẽ bằng vệt khói — bóng nhẵn kéo vệt xoáy to như chiếc dù kéo ngược, bóng lõm vệt xoáy nhỏ; mũi tên lực cản to vs nhỏ | DRAG CUT ABOUT IN HALF | Nhịp 7 (giải thích). Giọng giảng giải rõ ràng. Hệ số cản bóng nhẵn ~0,47–0,50, bóng lõm ~0,20–0,25 — giảm khoảng một nửa [F6, F7]; dòng khí bám bóng lâu hơn → vệt xoáy phía sau nhỏ lại [F6, F7, B11 của hồ sơ] |
| B14 | Sự thật | Mia | Real golfers noticed beat-up balls flew better, so ball makers hammered dents into new ones. [pause] Round dimples were patented in 1908. | Người chơi golf thật sự đã nhận ra bóng cũ trầy móp bay tốt hơn, nên thợ làm bóng đóng búa tạo vết lõm lên bóng mới. Vết lõm tròn được cấp bằng sáng chế năm 1908. · Chữ: BẰNG SÁNG CHẾ VẾT LÕM, 1908 | Quả bóng cũ đóng búa thủ công trong tủ kính bảo tàng (không ghi tên bảo tàng); rồi bản vẽ bằng sáng chế cũ với các vòng tròn lõm (không chữ đọc được) | DIMPLE PATENT, 1908 | Nhịp 7 (sự thật lịch sử). Bóng cũ trầy bay tốt hơn → thợ đóng búa bóng mới (*hand-hammered gutties*) [F2]; chuyện thầy làm móp là hư cấu, ai phát hiện đầu tiên không có sử liệu [B4 hồ sơ]. Bằng sáng chế vết lõm của William Taylor: dùng **1908** (bằng Mỹ US 878,254), không dùng 1905 [F3, B11 hồ sơ] |
| B15 | Kết | Professor Oops | You're welcome, golf. | Không có gì đâu, làng golf. | Thầy chống nạnh giơ máy (`oops_tu_tin`), đèn máy chuyển lại xanh | — | Nhịp 8. Tự hào, nhận công |
| B16 | Kết | Mia | Modern golf balls have three to five hundred dimples. | Bóng golf bây giờ thường có từ ba trăm đến năm trăm vết lõm. · Chữ: 300–500 VẾT LÕM | Mia giơ một quả bóng golf hiện đại trắng tinh đầy vết lõm (không logo) | 300–500 DIMPLES | Phổ biến 300–500 vết lõm [F10]; luật không giới hạn số lượng [F11] — vì vậy nói khoảng thường gặp, không nói "tối đa" |
| B17 | Kết | Professor Oops | I'm gonna need a bigger hammer. | Tôi sẽ cần một cái búa to hơn. | Thầy vác một cái búa khổng lồ, cười trừ; phía sau ông thợ đang hì hục đóng búa cả núi bóng — cắt ngay, không màn hình outro | — | Punchline, cắt ngay khi dứt câu (`rules.md` mục 4 nhịp 8) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Sao lại lấy bóng golf làm búa — và quả bóng móp rồi sẽ ra sao? | B01 | B12 |
| L2 | Golf bị "xóa sổ" thật à, sửa được không? (vòng lớn nhất — đặt cược của cả tập) | B06 | B15 (máy chuyển lại xanh) |
| L3 | Ba lần sửa liệu có cứu được quả bóng? | B07 | B10 → B12 |
| L4 | Vì sao quả móp lại bay xa hơn? | B12 | B13 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B01 (chữ), B03 | "SCOTLAND, 1850s" (thầy hạ cánh sau khi bóng gutta-percha ra đời khoảng 1848); "My new gutta-percha ball! Smooth as glass" |
| F2 | B03, B14 | Bóng gutta-percha đúc nhẵn; "Real golfers noticed beat-up balls flew better, so ball makers hammered dents into new ones" |
| F3 (theo B11 hồ sơ) | B14 | "Round dimples were patented in 1908" · chữ "DIMPLE PATENT, 1908" |
| F6, F7 | B13 | "A smooth ball drags a big swirl of air behind it. Dents shrink that swirl and cut the drag about in half" · chữ "DRAG CUT ABOUT IN HALF" |
| F9 (1) (theo B11 hồ sơ) | B12 | "It flew nearly twice as far as my smooth ones" · chữ "NEARLY TWICE AS FAR" |
| F10, F11 | B16 | "Modern golf balls have three to five hundred dimples" · chữ "300–500 DIMPLES" (khoảng thường gặp — luật không giới hạn số lượng [F11]) |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(Kết quả trước)** "I just dented Scotland's smoothest golf ball." *(Tôi vừa làm móp quả bóng golf nhẵn nhất Scotland.)* — 10 âm tiết, vào thẳng chủ đề nhẵn/móp nhưng hành động ở khung 0 kém lạ hơn.
2. **(Phủ định niềm tin)** "A perfectly smooth golf ball flies half as far." *(Một quả bóng golf nhẵn hoàn hảo chỉ bay được nửa quãng đường.)* — mạnh về sự thật [F9 (1)] nhưng lộ cú lật nhịp 6 ngay từ đầu, mất phần hài.

## Câu hỏi cho chủ kênh
- Không có câu hỏi chặn. Giả định: giọng ông thợ làm bóng là Daniel (giọng Anh nghiêm) vì kho giọng không có giọng Scotland; giọng Leo vẫn phương án A (Jessica ×1,15) cho tới khi chủ kênh quyết ở ep01.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md), ý gây tò mò nghe trọn mục tiêu ≤ 2 s/chậm nhất 3 s ở nhịp đọc tự nhiên
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 được ghi là ước lượng
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu
- [x] Chế độ A: `studio.mjs overlap` không phát hiện chuỗi trùng — 0 đoạn với `raw_ref/transcript.txt` (phụ đề gốc video mẫu) và 0 đoạn với phụ đề 6 video kênh mẫu (`rules.md` mục 4)
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
