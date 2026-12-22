---
ep_id: ep42_meo_nho_cung_dien
file: 02_script_voice
gate: G2
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-18
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-18): \"Duyệt G2, làm tiếp đi\" — trả lời câu hỏi \"Anh/chị có duyệt G2 kịch bản ep42 (8 câu ở trên, khoảng 32 giây) để tôi tạo giọng đọc và làm storyboard không?\""
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json
target_duration_sec: 30
estimated_duration_sec: 32.0   # node _workflows/bin/studio.mjs estimate-timing <ep_id> --dry
syllables: 149
updated: 2026-12-17
---

# Kịch bản thu âm — ep42_meo_nho_cung_dien

> **Chủ kênh đọc cột "Thoại đọc" từ trên xuống.** Đồng ý thì gõ `/approve ep42_meo_nho_cung_dien G2` (hoặc trả lời duyệt trong hội thoại).
> Một người kể: Tony Hoang, đọc **nhanh** (máy đọc 1,2 lần + ghép tăng tốc 1,25 lần ≈ 5,6 âm tiết/giây, đã chốt ở G0). Cột `Diễn` (tiếng Anh, chỉ tính từ ngắn) gửi cho máy đọc, không thành lời.
> Ngoại lệ đã duyệt ở G0: mẹo học tập ngoài ngách lịch sử; tình huống gia đình cậu bé là minh họa hư cấu; khung của video mẫu (đặt cược → thua → được chỉ mẹo → thắng); giọng đọc nhanh; câu 1 là phần thưởng.

## Lời hứa & thông điệp
- **Lời hứa của video:** xem xong biết cậu bé dùng mẹo gì để nhắc đúng thứ tự 10 món sau một lần nghe — và tự dùng được mẹo ấy.
- **Thông điệp cốt lõi (1 câu):** cung điện trí nhớ — đặt từng món dọc đường quen trong nhà bằng một hình thật kỳ quặc, rồi đi lại đường ấy trong đầu.
- **Hành trình cảm xúc:** thèm phần thưởng → tiếc (thua) → "à, mẹo hay" (ba hình kỳ quặc buồn cười) → hồi hộp (lần 2) → sướng (thắng) → muốn thử ngay.
- **Tiêu đề làm việc** (chưa phải gói đăng): *"Cậu bé có nhớ đúng 10 món sau một lần nghe để được xe đạp?"* — đúng câu hỏi của câu mở (AI soát lượt 3). Chủ kênh dặn câu mở nói phần thưởng (G0), nên tiêu đề theo câu mở, không đổi câu mở theo tiêu đề (AI soát lượt 2). Tiêu đề cũ "Nhớ 10 món sau một lần nghe nhờ mẹo này" bỏ ở lượt 1 vì dễ hiểu thành người xem làm được ngay.
- **Khung cấu trúc:** DNA `dna_kechuyen_phanthuong_cuolat_nhanh_short` (G1): đặt cược → thất bại → được chỉ cách → thử lại → kết quả → câu đáng kể lại; lời liền mạch, nhịp cắt tăng dần ở nửa sau.
- **Ý mang về:** cung điện trí nhớ — tưởng tượng đặt từng thứ cần nhớ vào một chỗ quen theo thứ tự đường đi, mỗi chỗ một hình thật kỳ quặc (hình sống động, kỳ quặc thì nổi bật trong trí nhớ); lúc nhớ lại, đi lại đường ấy trong đầu [F1][F2].
- **Vì sao:** dùng được ngay với danh sách của chính mình (đồ đi chợ, ý chính khi ôn bài); một thử thách có thưởng ai cũng hiểu, ai cũng muốn thử.
- **So sánh đời thường:** không dùng (chuyện đã là ví dụ đời thường; thêm so sánh làm quá 30 giây).

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** cậu bé có giành được xe đạp bằng cách nhắc đúng thứ tự 10 món không — và bằng cách nào.
- **Điểm neo:** bố đố con, treo thưởng; chiếc xe đạp mới.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** "Bố hứa thưởng xe đạp nếu cậu bé nhắc đúng thứ tự mười món nghe một lần." *(Ngoại lệ đã duyệt ở G0: câu 1 là phần thưởng và thử thách, không có "chuyện hỏng".)* Câu chủ động, khác cấu trúc câu của video mẫu (AI soát lượt 1).
- **Câu 2 — sự việc đi tiếp:** "Lần đầu, bố đọc: trứng, nước mắm, chuối…" Hành động ngay, không mở bằng năm, nơi chốn hay bối cảnh.
- **Câu đáng kể lại:** "Cung điện trí nhớ: tưởng tượng đặt từng món dọc đường quen, rồi đi lại đường ấy trong đầu." Có đủ ba ý (tên mẹo, đặt dọc đường quen, đi lại để nhớ) nên đứng một mình vẫn hiểu (AI soát lượt 1); nằm trong 5 giây cuối.
- **Cụm gây tò mò cần nghe trọn:** "Bố hứa thưởng xe đạp nếu cậu bé nhắc đúng thứ tự mười món" (14 âm tiết).
- **Mốc kết thúc cụm — ước lượng:** khoảng 2,5 giây ở 5,6 âm tiết/giây; cả câu 1 (17 âm tiết, có điều kiện "nghe một lần" — AI soát lượt 4) khoảng 3,0 giây. Chưa phải timing đo.
- **Cách hiện chữ:** không headline; chữ nhỏ cố định ở góc trên **"Chuyện minh họa"** suốt video (để không ai hiểu là chuyện thật — AI soát lượt 1); phụ đề từng cụm theo chuẩn kênh (chữ trắng viền đen, ~76% chiều cao — `rules.md` mục 1). DNA của video mẫu dùng phụ đề 1 từ đổi màu; kênh giữ chuẩn trắng vì luật kênh không tô màu từ khóa.

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "Bố hứa thưởng xe đạp" | Khung 0: trong cùng một khung — bố chibi giơ tờ giấy chi chít hình món đồ trước cậu bé trên sofa, chiếc xe đạp đỏ thắt nơ dựng cạnh | Chuyện minh họa (nhỏ, góc trên) |
| 1–2 s | "nếu cậu bé nhắc đúng" | Máy đẩy vào chiếc xe đạp lấp lánh | — |
| 2–3 s | "thứ tự mười món…" | Cận mặt cậu bé mắt sáng rỡ; số 10 nhảy trên tờ giấy | — |

## Kịch bản

| ID | Chương | Diễn | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | Thử thách | excited, fast | Bố hứa thưởng xe đạp nếu cậu bé nhắc đúng thứ tự mười món nghe một lần. | Khung 0: phòng khách (nền ep33); trong cùng một khung bố chibi giơ tờ giấy có hình 10 món đồ, cậu bé ngồi sofa, chiếc xe đạp đỏ thắt nơ dựng cạnh → đẩy vào chiếc xe → cận mặt cậu bé mắt sáng; chữ nhỏ cố định góc trên "Chuyện minh họa" | — | Đọc liền, hào hứng · tình huống minh họa hư cấu |
| B02 | Lần một | quick, rhythmic | Lần đầu, bố đọc: trứng, nước mắm, chuối, bánh mì, xà phòng, bút, kéo, sữa, chổi, đèn pin. | 10 hình món đồ bay ra từ tờ giấy của bố, mỗi món đúng lúc đọc tên, xoáy quanh đầu cậu bé ngày càng nhanh | — | Đọc dồn, mỗi món một nhịp · đổi "pin" thành "bút" để khỏi lẫn với "đèn pin" (AI soát lượt 1) |
| B03 | Lần một | disappointed, clear | Cậu chỉ nhớ được bốn món. Thua. | 10 món rơi xuống; chỉ 4 món còn sáng trên tay cậu bé, 6 món mờ đi; con dấu đỏ THUA đập xuống | THUA | Dừng ngắn trước "Thua." |
| B04 | Mẹo của anh | confident, quick | Tối đó, anh trai chỉ mẹo. Từ cửa vào, tưởng tượng mỗi món ở một chỗ quen, theo cách thật kỳ quặc. | Anh trai chibi ngồi xuống cạnh, búng tay → sơ đồ căn nhà dựng bằng mã hiện ra, đường đi từ cửa sáng dần; **chai nước mắm ló ra trước ti vi ngay từ đầu khối** để người xem có cái cụ thể để bám (chỗ dễ lướt giây 8–10 — AI soát lượt 1) | — | Đọc nhanh, gọn (chủ kênh dặn ở G0) · tách hai nhịp, nói rõ "tưởng tượng" để khỏi hiểu là đặt đồ thật; "hình thật kỳ quặc", không nói "càng lạ càng dễ nhớ" (AI soát lượt 1–2) · [F1][F2] |
| B05 | Mẹo của anh | playful, fast | Trứng vỡ ngay tay nắm cửa. Chai nước mắm ngồi xem ti vi. Quả chuối đắp chăn trên giường. | Ba hình kỳ quặc bật lần lượt đúng chỗ trên sơ đồ: quả trứng vỡ tung trên tay nắm cửa; chai nước mắm ngồi khoanh chân xem ti vi; quả chuối đắp chăn ngủ trên giường | — | Đọc tếu, ba câu ba nhịp · [F2] |
| B06 | Lần hai | tense, fast | Lần hai, bố đọc mười món mới, đúng một lượt. Nghe đến món nào, cậu tưởng tượng đặt ngay món đó vào chỗ kế tiếp. Rồi nhắm mắt, đi lại đường ấy trong đầu, cậu đọc đúng thứ tự cả mười. | Bố đọc tờ giấy mới (10 món khác lần một); mỗi món mới bay vào chỗ kế tiếp trên đúng đường cửa → ti vi → giường → … → cậu bé nhắm mắt, chấm sáng chạy lại đường đi, mỗi chỗ bật đúng món → 10 dấu ✓ xanh hiện liên tiếp (cắt nhanh ~1 giây một cảnh) | 10/10 | Có cả bước đặt món mới vào đường đi và bước đi lại để nhớ (F1 — AI soát lượt 1) · nhịp nhanh dần (DNA) · [F1] |
| B07 | Thắng | triumphant | Chiếc xe đạp là của cậu. | Cậu bé reo, đạp chiếc xe đạp đỏ quanh phòng khách | — | Dừng ngắn sau câu |
| B08 | Kết | warm, clear | Cung điện trí nhớ: tưởng tượng đặt từng món dọc đường quen, rồi đi lại đường ấy trong đầu. | Sơ đồ căn nhà đủ món ở từng chỗ; đường đi sáng lại theo thứ tự đúng lúc đọc "đi lại đường ấy"; chữ lớn CUNG ĐIỆN TRÍ NHỚ | CUNG ĐIỆN TRÍ NHỚ | **Câu đáng kể lại** · [F1] |

Không có lời kêu gọi trong lời đọc (DNA: video mẫu có câu kêu gọi bấm thích — không chép; kênh dùng câu đáng kể lại). Bình luận ghim (G5) đã định ở brief.

**Mô tả video (G5) phải nói rõ:** chuyện cậu bé là minh họa; mẹo cần tập — nghiên cứu *Neuron* 2017: người thường tập 6 tuần nhớ gần bằng vận động viên trí nhớ, giữ được 4 tháng [F4][F5].

## Video cùng đề tài đã đọc lời (`rules.md` 7.1 — bù ở G2, G1 bỏ sót)

Chọn theo lượt xem cao nhất trong kết quả tra YouTube 2026-12-17 (từ khóa mẹo ghi nhớ, cung điện trí nhớ, học thuộc) **có phụ đề**; video tiếng Anh nhiều lượt nhất ("Memorize Anything So Fast It's Almost Unfair", 2,7 triệu) không tải được phụ đề nên không đọc. Phụ đề lưu ở `raw_ref/doi_thu/`:

| Video | Lượt | Mở bằng | Nội dung | Ta khác ở đâu |
|---|---|---|---|---|
| "Cách học thuộc bài nhanh trong 5 phút" (Short tiếng Việt, bg2gVN0D0d0) | 231 nghìn | Lời hứa "học thuộc nhanh trong 5 phút", xin xem hết | Lời khuyên chung: chọn chỗ yên tĩnh, chia nhỏ… | Ta có một mẹo cụ thể, kể thành chuyện thua (B03) rồi thắng (B06–B07) |
| "Cách ghi nhớ mọi thứ nhanh đến mức không công bằng" (ljF3Ypx8mrc) | 30 nghìn | So sánh bạn học 3 tiếng với bạn học 40 phút | "Phương pháp 3-2-1" đọc có chủ đích | Mẹo khác; ta cho thấy mẹo bằng hình đồ vật kỳ quặc (B05: chai nước mắm xem ti vi) |
| "The Memory Palace: Can You Do It?" (Sprouts, tiếng Anh, p9IOqd1LpkA) | 732 nghìn | Định nghĩa cung điện trí nhớ, kỷ lục nhà vô địch | Giảng cách làm | Cùng mẹo; ta không giảng mà kể chuyện thử thách có thưởng (B01, B07), hình gần gũi Việt Nam (B05) |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Cậu bé có nhớ nổi 10 món không? | B01 | B03 (thua) |
| L2 (lớn nhất) | Có lấy được chiếc xe đạp không? | B01 | B07 (khoảng 80% thời lượng) |
| L3 | Anh trai chỉ mẹo gì? | B04 | B05 |
| L4 | Lần hai có nhớ đủ không? | B06 | B06–B07 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B04, B06, B08 | "Từ cửa vào, tưởng tượng mỗi món ở một chỗ quen"; "bố đọc mười món mới, đúng một lượt. Nghe đến món nào, cậu tưởng tượng đặt ngay món đó vào chỗ kế tiếp… đi lại đường ấy trong đầu"; "Cung điện trí nhớ: tưởng tượng đặt từng món dọc đường quen, rồi đi lại đường ấy trong đầu" |
| F2 | B04, B05 | "theo cách thật kỳ quặc"; ba hình kỳ quặc |
| F4, F5 | mô tả video (G5) | không đọc trong 30 giây |

Câu chuyện (bố, anh trai, xe đạp, 10 món, kết quả 4/10 rồi 10/10) là **minh họa hư cấu**, không phải dữ kiện.

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(phần thưởng + con số)** "Xe đạp mới, nếu nhắc đúng thứ tự mười món bố chỉ đọc một lượt." Vẫn mở bằng phần thưởng của bố, đủ hai điều kiện; mất chữ "cậu bé" ở câu đầu.
2. **(phần thưởng + nỗi lo)** "Bố treo thưởng xe đạp: nghe một lần, nhắc đúng thứ tự mười món, sai một món là mất." Thêm cược thua, nhưng dài hơn (20 âm tiết).

## Tự chấm như người lướt điện thoại

- **3 giây đầu:** tờ giấy chi chít món đồ + chiếc xe đạp thắt nơ + lời đặt cược rõ ràng — người xem muốn biết cậu bé có làm được không.
- **Giây 3–10:** dồn 10 tên món thật nhanh (người xem tự thử nhớ theo), rồi "Thua." — cú hụt giữ người xem.
- **Khoảnh khắc mạnh nhất:** B05 (ba hình kỳ quặc, buồn cười) và B06 (10 dấu ✓ liên tiếp).
- **Chỗ dễ lướt:** khoảng giây 8–10, đầu B04 (lời chỉ mẹo) — chai nước mắm ló ra ngay đầu khối, sơ đồ nhà sáng dần theo lời.
- **Chỗ đáng gửi bạn bè:** "Chai nước mắm ngồi xem ti vi"; câu kết.

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; Shorts mới có kế hoạch 0–3 s; ý gây tò mò nghe trọn ước lượng 2,5 s (cả câu 1 khoảng 3,0 s)
- [x] Shorts mới: một lời hứa thống nhất với tiêu đề làm việc; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 ghi là ước lượng
- [x] Đủ các dòng bắt buộc của `rules.md` mục 5, 6, 7: Điểm neo · Câu 1 · Câu 2 · Câu đáng kể lại · Ý mang về · Vì sao · So sánh đời thường
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01 (câu chuyện ghi rõ là hư cấu)
- [x] Thời lượng ước lượng trong ±10% mục tiêu: 32,0 s so với 30 s (+6,7%) ở 5,6 âm tiết/giây — gồm 26,6 s lời và các chỗ ngắt giữa khối, sau "Thua." và sau câu thắng (công cụ estimate-timing)
- [x] Chế độ A: `studio.mjs overlap` với lời video mẫu (`raw_ref/transcript.txt`) và 3 video cùng đề tài (`raw_ref/doi_thu/`) — 0 chuỗi ≥ 8 âm tiết
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
