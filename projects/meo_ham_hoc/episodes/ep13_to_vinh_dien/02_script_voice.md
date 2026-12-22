---
ep_id: ep13_to_vinh_dien
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-07
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-07): \"duyệt\" — trả lời báo cáo G2 của Claude (10 khối, ~63 s, đã xử lý AI soát), trong đó nêu rõ các bước tiếp: lồng tiếng → vẽ tờ nhân vật thử phong cách, nền 3D, bản đồ → phân cảnh + bản nháp để duyệt G3."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
target_duration_sec: 64
estimated_duration_sec: 69.1   # công thức 3,84 âm tiết/giây; với Tony Hoang công thức dư ~9% (ep07 69,6→64,0 · ep08 72,9→64,8 · ep10 71,7→66,7) → thật dự kiến ~63 s
syllables: 230
updated: 2026-12-07
---

# Kịch bản thu âm — ep13_to_vinh_dien · Tô Vĩnh Diện và khẩu pháo trên dốc Chuối

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…), đọc liền trong 1–3 hơi.
> - **Thoại đọc:** đúng từng chữ sẽ đọc. `[ngừng]` = ngừng ~0,6 giây. Không dùng ký tự `|` và không xuống dòng trong ô.
> - **Gợi ý hình ảnh:** người xem THẤY gì (Claude dùng để làm storyboard) — phong cách mới của kênh: nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy (kinh thánh `characters/char_chibi_2d_trong_3d.md`).
> - **Chữ trên màn hình:** ≤ 7 từ, chỉ từ khóa; `—` nếu không có. Phụ đề 1–3 âm tiết tự chạy theo giọng.
> - **Ghi chú:** cảm xúc / nhịp đọc · mã số liệu `[F#]` (và `B11` — mục Claude kiểm lại nguồn) từ hồ sơ nghiên cứu.
> - Một người kể duy nhất (giọng kênh Tony Hoang), ngôi thứ ba — không cột Vai (`rules.md` mục 4).

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** chuyện thật về Tô Vĩnh Diện — anh hy sinh khi bộ đội đang **kéo pháo ra**, không phải kéo vào; vì sao phải kéo ra, và điều gì đã xảy ra trên dốc Chuối đêm 28 Tết năm ấy. Tiêu đề dự kiến cùng trọng tâm, vd "Tô Vĩnh Diện hy sinh khi KÉO PHÁO RA — vì sao?" (gói SEO chốt ở G5).
- **Thông điệp cốt lõi (1 câu):** Có những khẩu pháo được giữ lại bằng cả một mạng người — và chính những khẩu pháo ấy góp phần làm nên Điện Biên Phủ.
- **Hành trình cảm xúc:** tò mò (kéo vào rồi kéo ra? ai không trở về?) → bực vì bị coi thường → khó hiểu (lệnh kéo ra) → căng thẳng (dây tời đứt) → lặng đi (hy sinh) → tự hào (pháo khai hỏa từ lòng núi) → nghẹn mà ấm (khẩu pháo nay là Bảo vật Quốc gia).
- **Khung cấu trúc:** DNA `dna_kechuyen_nghichly_nhanvat_short` (khung 5 đoạn, `rules.md` mục 5): (1) việc tưởng vô lý + con số B01–B02 · (2) sự coi thường B03 · (3) cách "chuẩn" tưởng thắng → lệnh lùi B04 · (4) khó khăn leo thang theo mốc thời gian B05 · (5) cú lật + sự thật B06–B10 (hy sinh B06–B08, pháo khai hỏa B09, khung kết B10), kết ngắn rồi cắt, không CTA.
- **Giọng điệu:** nhịp nhanh, căng như phim hành động ở đoạn kéo pháo; **chậm và trầm hẳn ở B06–B08** (khoảnh khắc hy sinh); dứt khoát, tự hào ở B09; lắng ở câu kết. Không đùa cợt quanh anh hùng (kinh thánh mục 6).

## Kế hoạch 0–3 giây (Shorts tạo mới)

- **Một lời hứa chính (hook và tiêu đề cùng hứa):** vì sao kéo pháo vào rồi lại kéo ra — và khẩu đội trưởng đã không trở về trên đường kéo ra (Tô Vĩnh Diện). Tiêu đề dự kiến: "Tô Vĩnh Diện hy sinh khi KÉO PHÁO RA — vì sao?".
- **Cụm gây tò mò cần nghe trọn:** "Kéo pháo hơn hai tấn lên núi, rồi lại kéo ra." (11 âm tiết)
- **Mốc kết thúc cụm — ước lượng:** ~2,6–2,9 s ở nhịp Tony Hoang (chưa phải timing đã đo; skill 04 đo lại và ghi vào `gate.notes` của storyboard).
- **Cách hiện chữ:** phụ đề từng cụm 1–3 âm tiết (không headline, không nhãn tên ở 0–3 s).

| Khoảng thời gian dự kiến | Thoại | Hình/hành động người xem thấy | Chữ chính |
|---|---|---|---|
| 0–1 s | "Kéo pháo hơn hai tấn…" | Góc thấp, ống kính rộng, sáng rõ (ánh trăng + đuốc tương phản cao): 3–5 chiến sĩ chibi to ở tiền cảnh ghì dây kéo một khẩu pháo cao xạ nòng dài lên dốc; dây căng | phụ đề |
| 1–2 s | "…lên núi, rồi lại…" | Lia nhanh lên đỉnh dốc: khẩu pháo vừa lên tới nơi | phụ đề |
| 2–3 s | "…kéo ra." | Đảo hướng: đoàn người quay đầu, dây kéo ngược về phía sau — khẩu pháo đi xuống | phụ đề |

## Kịch bản

| ID | Chương | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|
| B01 | Kéo vào, kéo ra | Kéo pháo hơn hai tấn lên núi, rồi lại kéo ra. [ngừng] Trên đường kéo ra, một khẩu đội trưởng đã không trở về. | G-THAP sáng rõ (ánh trăng + đuốc tương phản cao): 3–5 chiến sĩ chibi ở tiền cảnh ghì dây kéo khẩu pháo cao xạ nòng dài lên dốc → lia lên đỉnh → đoàn quay đầu kéo ngược; cảnh cuối: một chiếc mũ nan lẻ loi bên đường dốc (G-VAT, ánh trăng lạnh) | — | Nhanh, chắc ở câu 1; câu 2 hạ giọng · hơn hai tấn [F3] · kéo vào rồi kéo ra [F6, F8] · khẩu đội trưởng [F2] |
| B02 | Kéo vào, kéo ra | Tại Điện Biên Phủ, bộ đội kéo tay gần mười lăm cây số đường núi, mỗi khẩu gần một trăm người bám dây. | G-TOAN: núi rừng Tây Bắc trùng điệp, đường mòn mới mở ngoằn ngoèo, đoàn người tí hon bám dây; G-CAN: bàn tay chibi nắm chặt sợi dây thừng căng (không biểu cảm meme) | ĐIỆN BIÊN PHỦ, 1954 | Khẩn trương, dồn sức · ~15 km kéo tay, 80–100 người/khẩu [F7] · đầu năm 1954 [F8] (năm hiện bằng chữ, không đọc) |
| B03 | Kéo vào, kéo ra | Phía Pháp cho rằng không thể đưa pháo nặng lên núi. Chỉ huy pháo binh của họ còn tin: dù lên được, hễ bắn là bị dập tắt ngay. | G-THAP: sĩ quan Pháp chibi (quân phục xám thép viền tím than, mũ kê-pi) đứng giữa lòng chảo nhìn lên dãy núi, khoanh tay; G-CAN: viên chỉ huy pháo binh Pháp (nhân vật chung, không giống ảnh thật) nhếch mép bên các khẩu pháo lớn — biểu cảm chủ quan phóng đại (phe địch được phép) | — | Giọng hơi mỉa · nhận định của Pháp [F12] · nói theo cách hiểu, không trích nguyên văn "ba phát" [F13 ⚠, B11] |
| B04 | Lệnh kéo ra | Gần mười ngày đêm, pháo vào tới nơi, chỉ chờ nổ súng, thì Đại tướng Võ Nguyên Giáp ra lệnh: hoãn đánh, kéo pháo ra. [ngừng] Phương châm mới: đánh chắc, tiến chắc. | G-CAO: khẩu pháo ngụy trang lá sát mép đồi nhìn xuống lòng chảo, chiến sĩ mệt mà vững; bản đồ (`battle_map`, nhãn "Sơ đồ minh họa, không theo tỉ lệ"): mũi tên đỏ đi vào rồi đột ngột bẻ ngược ra; G-VAT: tờ lệnh dưới ngọn đèn dầu (không chữ đọc được) — không vẽ người thật | 26/1/1954 · ĐÁNH CHẮC, TIẾN CHẮC | Tự tin rồi khựng lại ở "thì" · 9–10 ngày đêm [F8] · giờ nổ súng dự kiến, 26/1, đổi phương châm, kéo pháo ra [F6] · không dựng hình giống Đại tướng (rules.md mục 1) |
| B05 | Dốc Chuối | Kéo ra còn khó hơn kéo vào: dốc đứng, đêm tối, bom đạn không ngừng. Đêm hai mươi tám Tết, ở dốc Chuối, dây tời đứt. Khẩu pháo lao về phía vực. | G-NGUOC: từ chân dốc nhìn lên, đoàn kéo pháo đi xuống trong đêm, pháo sáng và vệt máy bay; G-VAT: sợi dây tời căng rồi đứt phựt dưới ánh trăng xanh; G-THAP sát bánh: bánh pháo trượt về mép vực, đá vụn lăn xuống | 1/2/1954 · ĐÊM 28 TẾT | Căng dần rồi gấp · kéo ra dưới pháo kích, không kích liên tục [F8] · đêm 1/2/1954 = 28 tháng Chạp [F4, B11] · dốc Chuối [F5] · pháo 37mm [F3] |
| B06 | Dốc Chuối | Khẩu đội trưởng Tô Vĩnh Diện ghì chặt càng pháo, dồn hết sức lái pháo lao vào vách núi. [ngừng] Khẩu pháo dừng lại. | G-CAN: Tô Vĩnh Diện (khuôn chibi chung, quân phục bộ đội, mũ nan — không giống ảnh chân dung) nghiến răng ghì càng pháo, quyết tâm, điềm tĩnh; G-THAP: khẩu pháo đổi hướng, áp sát vách đá rồi đứng yên — không cảnh người dưới bánh | — | Chậm lại, trầm; nhạc tắt dần sau "dừng lại" · chức vụ [F2] · ghì càng, lái pháo vào vách núi [B11 — không tả nằm chặn bánh] |
| B07 | Dốc Chuối | Anh chỉ kịp hỏi đồng đội: Pháo có việc gì không? [ngừng] Rồi anh hy sinh, khi mới ba mươi tuổi. | G-CAN: đồng đội chibi quỳ, cúi đầu, nước mắt, bên chiếc mũ nan trên nền đất; G-TOAN: dốc núi đêm, ánh trăng phủ khẩu pháo đứng yên cạnh vách núi — không người nằm, không thân thể, không máu | — | Nhỏ giọng, run nhẹ ở câu hỏi; câu sau rất chậm · lời cuối theo hồi ức đồng đội [F10, B11] · hy sinh năm 30 tuổi (1924–1954) [F1] · khoảnh khắc biểu tượng (kinh thánh mục 6.4) |
| B08 | Dốc Chuối | Người Việt vẫn nhớ anh là người lấy thân mình chèn pháo. | G-VAT: ánh sáng ấm dần lên trên chiếc mũ nan và bánh pháo đứng yên; sương tan | — | Trầm, ấm · cách gọi quen thuộc [F9, B11] |
| B09 | Khai hỏa | Ngày mười ba tháng Ba, lần này pháo ta khai hỏa từ trong lòng núi. Pháo Pháp không dập tắt nổi. | G-NGUOC: nòng pháo nhô ra từ cửa hầm trên sườn núi, chớp lửa; G-TOAN từ trên cao: lòng chảo, máy bay trên sân bay bốc cháy (không người); G-CAN: viên chỉ huy pháo binh Pháp sững sờ (phe địch); nhạc dồn lên | 13/3/1954 | Dứt khoát, tự hào · 13/3/1954, trận địa pháo trong hầm núi, đốt cháy máy bay trên sân bay (hình), Pháp không phản pháo được [F15] · "lần này" đóng câu hỏi vì sao kéo ra |
| B10 | Khai hỏa | Còn khẩu pháo của khẩu đội anh năm ấy, nay là Bảo vật Quốc gia. | G-THAP: khẩu pháo cao xạ 37mm trong ánh đèn bảo tàng trang trọng (không biển chữ đọc được), từ từ đẩy máy lại gần; khung cuối giữ ~1 s rồi cắt | BẢO VẬT QUỐC GIA | Lắng, ấm · khẩu đội 3, Đại đội 827 — số 510681, Bảo vật QG 2012 [F11, B11: không nói "chính khẩu anh cứu"] |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Khẩu đội trưởng nào "không trở về", chuyện gì đã xảy ra? | B01 | B06–B07 |
| L2 | Đã kéo vào được rồi, sao lại kéo ra? Kéo ra có đáng không? | B01 (rõ ở B04) | B09 ("lần này" pháo khai hỏa từ hầm trong lòng núi, Pháp không dập tắt nổi) — sau 70% |
| L3 | Phía Pháp tin pháo không lên nổi núi, hễ bắn là bị dập — họ có đúng không? | B03 | B09 |
| L4 | Những khẩu pháo ấy về sau ra sao? | B07 | B09–B10 |

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F3 | B01, B05 | "pháo hơn hai tấn" (37mm, 2,1–2,4 tấn) |
| F2 | B01, B06 | "khẩu đội trưởng" |
| F6 | B01, B04 | "chỉ chờ nổ súng, thì … ra lệnh: hoãn đánh, kéo pháo ra · phương châm mới: đánh chắc, tiến chắc"; ngày 26/1/1954 hiện bằng chữ |
| F7 | B02 | "kéo tay gần mười lăm cây số đường núi, mỗi khẩu gần một trăm người bám dây" (80–100 người/khẩu) |
| F8 | B01, B02, B04, B05 | đầu năm 1954 (chữ); "gần mười ngày đêm" (kéo vào 9–10 ngày đêm); "kéo ra còn khó hơn kéo vào … bom đạn không ngừng" |
| F12 | B03 | "Phía Pháp cho rằng không thể đưa pháo nặng lên núi" |
| F13 ⚠ | B03 | "Chỉ huy pháo binh của họ còn tin: dù lên được, hễ bắn là bị dập tắt ngay" — nói theo cách hiểu, không trích nguyên văn (B11) |
| F4 + B11 | B05 | "Đêm hai mươi tám Tết" (1/2/1954 = 28 tháng Chạp Quý Tỵ; ngày dương hiện bằng chữ) |
| F5 | B05 | "dốc Chuối" |
| F9 + B11 | B06, B08 | "ghì chặt càng pháo, dồn hết sức lái pháo lao vào vách núi"; "người Việt vẫn nhớ anh là người lấy thân mình chèn pháo" (cách gọi quen thuộc, không tả nằm chặn bánh) |
| F10 + B11 | B07 | "Pháo có việc gì không?" (lời đồng đội thuật lại) — không dùng câu "Thà hy sinh…" |
| F1 | B07 | "khi mới ba mươi tuổi" (sinh 1924, hy sinh 1954) |
| F15 | B09 | "Ngày mười ba tháng Ba, lần này pháo ta khai hỏa từ trong lòng núi. Pháo Pháp không dập tắt nổi" (hình: máy bay trên sân bay Mường Thanh bốc cháy — F15) |
| F11 + B11 | B10 | "khẩu pháo của khẩu đội anh năm ấy, nay là Bảo vật Quốc gia" — không khẳng định là chính khẩu anh cứu |
| F16 | — | **Bỏ** câu viên chỉ huy pháo binh Pháp tự sát (AI soát: nhạy cảm với khán giả học sinh, đứt mạch tri ân) |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(câu hỏi nghịch lý)** "Vì sao bộ đội kéo pháo vào Điện Biên Phủ, rồi lại kéo ra?" — 15 âm tiết, tên trận đánh lên sớm nhưng câu dài hơn, nghe trọn ~3,5 s.
2. **(mở giữa khoảnh khắc)** "Dây tời đứt. Khẩu pháo hơn hai tấn trôi về phía vực." — hành động mạnh nhất lên ngay giây đầu; đổi lại đoạn kéo vào/kéo ra phải kể ngược (quay về sau B01).

## Câu hỏi & giả định cho chủ kênh
- **Giả định:** người kể không xưng hô với người xem (ngôi thứ ba suốt bài, đúng `rules.md` mục 4); không CTA trong lời đọc (brief mục 7).
- **Đã bỏ câu viên chỉ huy pháo binh Pháp tự sát (15/3/1954)** theo AI soát: dễ nhạy cảm với khán giả học sinh và làm đứt mạch tri ân ngay trước câu kết. Anh/chị muốn giữ thì Claude thêm lại một câu ngắn sau B09 (+3 giây).
- **Bản đồ:** B04 dùng 1–2 cảnh bản đồ kiểu sách giáo khoa (`rules.md` mục 2) cho đường kéo pháo vào rồi bẻ ngược ra.
- **Đã cắt để vừa 63–65 giây:** năm 1954, ngày 26/1/1954 và 1/2/1954 hiện bằng chữ thay vì đọc; gộp các nhịp cùng cảnh (bản đầu 14 khối ước 82 giây).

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
