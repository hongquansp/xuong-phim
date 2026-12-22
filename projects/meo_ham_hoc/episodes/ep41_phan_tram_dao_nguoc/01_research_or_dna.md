---
ep_id: ep41_phan_tram_dao_nguoc
file: 01_research_or_dna
gate: G1
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"OK\" — trả lời câu hỏi \"Anh/chị có duyệt G1 hồ sơ nghiên cứu ep41 (9 dữ kiện, đổi ví dụ sang \"giảm 12% món 50 nghìn\") để tôi viết kịch bản không?\""
produced_by: Claude (skill 02, vai trò nghien_cuu → claude_code; không dùng Gemini theo yêu cầu 2026-12-11)
model: claude-opus-5-5
dna_file: null
confidence: high            # mẹo là toán, máy kiểm được; nguồn gốc lan truyền có 2 bài báo
updated: 2026-12-17
---

# Hồ sơ nghiên cứu — ep41_phan_tram_dao_nguoc

> Chủ kênh duyệt bằng `/approve ep41_phan_tram_dao_nguoc G1` (hoặc trả lời "duyệt G1" trong hội thoại).

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành

1. **Mẹo đúng với mọi số:** x% của y = (x × y) ÷ 100 = y% của x, vì phép nhân đổi chỗ không đổi kết quả [F1]. Máy kiểm 7 ví dụ: khớp cả 7 [F2].
2. **Sửa lại brief:** video "Tính phần trăm của phần trăm" (Toán Cô Hiền, 801 nghìn lượt) **không** dạy mẹo đảo số — nó dạy "25% của 80%" bằng nhân phân số. Ba video phần trăm nhiều lượt khác cũng dạy cách khác [F8]. Trong các video tiếng Việt nhiều lượt nhất đã xem, **chưa thấy video nào dạy mẹo đảo số**.
3. **Nguồn gốc lan truyền:** tháng 3/2019, một người viết quảng cáo người Anh, Ben Stephens, đăng lên Twitter: "4% của 75, cứ đảo thành 75% của 4". Bài được hơn 21.000 lượt thích; ScienceAlert và báo Việt Nam đưa tin [F3].
4. **Phát hiện bất ngờ nhất:** một người có bằng Toán ứng dụng viết dưới bài đó rằng mình **chưa từng biết** điều này [F4].
5. **Giới hạn:** mẹo chỉ giúp khi đảo xong ra phần trăm "đẹp" (10%, 20%, 25%, 50%, 75%). Gặp 37% của 41 thì đảo cũng không dễ hơn [F6].

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** Gặp phần trăm khó, làm sao nhẩm ra trong vài giây, và vì sao cách đó luôn đúng?
- **Câu hỏi phụ:**
  1. Đảo hai số có đúng với mọi số không? Vì sao?
  2. Khi nào đảo thì dễ hơn, khi nào không giúp gì?
  3. Dùng ở đâu trong đời thường (giảm giá, tiền lãi)?
  4. Các video tiếng Việt về phần trăm đang dạy gì?

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | x% của y = (x ÷ 100) × y; y% của x = (y ÷ 100) × x. Cả hai đều bằng (x × y) ÷ 100 vì phép nhân có tính giao hoán và kết hợp | — | Jeremy Kun, "Computing Percentages Easier" https://jeremykun.com/2023/09/05/computing-percentages-easier/ ; phép tính sách giáo khoa | 2023-09-05 | Gốc (chứng minh toán) | Cao |
| F2 | Máy kiểm 7 ví dụ: 8% của 25 = 25% của 8 = 2; 18% của 50 = 9; 6% của 50 = 3; 4% của 75 = 3; 16% của 25 = 4; 12% của 50 = 6; 36% của 25 = 9 | khớp 7/7 | Claude tính (node) | 2026-12-17 | Gốc (tính toán) | Cao |
| F3 | Tháng 3/2019, Ben Stephens (người viết quảng cáo ở Anh) đăng trên Twitter mẹo "4% của 75 → đảo thành 75% của 4"; ví dụ khác của anh: "18% của 50 khó, 50% của 18 thì dễ". Bài được **hơn 21.000 lượt thích**; anh nói mình "không phải giáo viên hay nhà toán học" và đây là tweet nổi tiếng nhất của anh | 21.000+ thích | ScienceAlert, "This Incredibly Simple Math Trick Is Blowing People's Minds on Twitter" (Peter Dockrill) https://www.sciencealert.com/this-incredibly-simple-math-trick-is-blowing-people-s-minds-on-twitter ; Báo Nghệ An (dẫn VietNamNet), "Thủ thuật tính tỷ lệ phần trăm cực bất ngờ vì quá nhanh" https://baonghean.vn/en/thu-thuat-tinh-ty-le-phan-tram-cuc-bat-ngo-vi-qua-nhanh-10194328.html | 11/3/2019; 16/3/2019 | Thứ cấp, 2 nguồn độc lập | Cao |
| F4 | Dưới bài đó, một người có bằng Toán ứng dụng viết "chưa từng biết điều này"; người khác bực vì "không bao giờ được dạy ở lớp toán" | trích tweet | ScienceAlert (như trên, nhúng tweet ngày 7–8/3/2019) | 3/2019 | Thứ cấp (trích nguyên văn) | Cao (là lời người dùng mạng — chỉ làm "tiếng nói người dùng", không phải số liệu) |
| F5 | Đây **không phải mẹo mới**: ScienceAlert ghi "It's not a new technique", nhiều người đã biết; cái mới là rất nhiều người chưa từng được chỉ | — | ScienceAlert (như trên) | 11/3/2019 | Thứ cấp | Cao |
| F6 | Mẹo **không giúp mọi phép tính**: chỉ dễ hơn khi sau khi đảo, phần trăm là số "đẹp" (10%, 20%, 25%, 50%, 75%…) | — | Jeremy Kun (như trên): "this doesn't work for every problem"; ví dụ 37% của 41 do Claude nêu | 2023-09-05 | Thứ cấp + suy luận | Cao |
| F7 | 10% = 1/10; 20% = 1/5; 25% = 1/4; 50% = 1/2; 75% = 3/4 | — | Định nghĩa phần trăm (Toán lớp 5) | — | Gốc | Cao |
| F8 | Video tiếng Việt về phần trăm nhiều lượt nhất đã xem **dạy cách khác**, không dạy đảo số: "Cách tính nhanh tỷ lệ phần trăm mà không cần dùng máy tính" (Nuôi Dạy Con Thông Minh, 9 phút 42 giây, 2020) **2.913.310 lượt, 2.200 bình luận** — tính qua các mốc 100%, 10%, 1%, 50%, 5%; "Tính phần trăm của phần trăm" (Toán Cô Hiền, 53 giây, 2023) **801.278 lượt** — 25% của 80% bằng nhân phân số; "Mẹo tính nhanh tỉ số phần trăm" (Cô Hảo, 20 giây) 98.557 lượt — 70% của 50 = 7 × 5 | — | YouTube RZsHCeiwwWA (phụ đề), QHJ0JGKf0CY, _rp71BRh9Vs (xem khung hình, không có phụ đề) | đo 2026-12-17 | Gốc | Cao |
| F9 | Video tiếng Anh cùng kiểu Short: Outschool "Easy percentages trick" (30 giây) 240.378 lượt — cũng dạy nhân chữ số (20% của 40 = 2 × 4 = 8), không đảo số | — | YouTube fEVGJkrpi5I (xem khung hình) | đo 2026-12-17 | Gốc | Cao |

## B3. Dẫn chứng đắt giá

| D# | Câu chuyện | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | Một người viết quảng cáo, không phải giáo viên, đăng một dòng "4% của 75 = 75% của 4" — hơn 21.000 người bấm thích, báo khắp nơi đưa tin | Chuyện nhỏ thành lan truyền; cho thấy người lớn cũng chưa biết | Một dòng chữ "4% của 75 = 75% của 4" và bộ đếm lượt thích chạy lên (không dựng giao diện Twitter, không vẽ mặt người thật) | F3 |
| D2 | Người có bằng Toán ứng dụng thừa nhận chưa từng biết mẹo này | Trái kỳ vọng mạnh: "dân toán cũng không biết" | Chữ trích dẫn trên giấy | F4 |
| D3 | Giảm 12% cho món 50 nghìn: đảo thành 50% của 12 = 6 nghìn. Lãi 6% một năm của 50 triệu: 50% của 6 = 3 triệu | Dùng ngay khi đi mua sắm, gửi tiết kiệm | Thẻ giá "−12%" trên món đồ, hai thẻ số đổi chỗ | F1, F2 (chỉ là phép tính, không nêu cửa hàng hay lãi suất ngân hàng thật) |

## B4. Góc nhìn phản biện

1. **"Đây là số học cơ bản, có gì mà mẹo"** — đúng: không phải mẹo mới [F5]. Video phải nói rõ **vì sao đúng** (8 × 25 hay 25 × 8 đều như nhau) để người xem thấy được tôn trọng, không bị "lừa là phép màu".
2. **Không phải lúc nào cũng dễ hơn** [F6]. Chọn ví dụ đúng loại (một số là 25, 50, 75 hoặc tròn chục) và nói "phần trăm khó thì **thử** đảo", không nói "mọi phần trăm đều nhẩm được".
3. **Dễ lẫn với bài toán giảm giá còn lại bao nhiêu** (giảm 12% thì trả 88%). Ví dụ chỉ hỏi "giảm bao nhiêu tiền", không hỏi "còn phải trả bao nhiêu".

## B5. Hiểu lầm phổ biến & sự thật bất ngờ

| Nhiều người nghĩ… | Thực tế… | F# |
|---|---|---|
| 8% của 25 phải bấm máy tính | Đảo thành 25% của 8: một phần tư của 8, bằng 2 | F1, F2, F7 |
| x% của y và y% của x là hai thứ khác nhau | Luôn bằng nhau, với mọi số | F1 |
| Người học toán giỏi ai cũng biết mẹo này | Có người có bằng Toán ứng dụng nói chưa từng biết | F4 |
| Video phần trăm nhiều lượt đều dạy mẹo này | Các video tiếng Việt nhiều lượt nhất đã xem đều dạy cách khác | F8 |

## B6. Khoảng trống nội dung (video khác chưa nói)

Đã đọc lời hoặc xem khung hình của 5 video nhiều lượt cùng đề tài (`rules.md` 7.1). 3 video Short không có phụ đề → Claude trích 24 khung hình mỗi video để xem nội dung (`raw_ref/doi_thu/_khung/`); video 9 phút đọc phụ đề tự động (`raw_ref/doi_thu/RZsHCeiwwWA.vi.txt`). Không có công cụ nghe lời thoại (đây là các video chỉ có nhạc hoặc lời ngắn).

| Video | Lượt | Mở bằng gì | Dạy gì | Ta khác ở đâu |
|---|---|---|---|---|
| Nuôi Dạy Con Thông Minh, 9 phút 42 giây | 2.913.310 | Lời chào, xin đăng ký kênh | Các mốc 100% → 10% → 1% → 50% → 5% | Ta: một bước, 25 giây |
| Toán Cô Hiền, 53 giây | 801.278 | Cô giáo đứng nói, chữ "Bạn biết chưa?", bảng "25% của 80%" | Nhân hai phân số 25/100 × 80/100 = 1/5 | Mẹo khác hẳn |
| Cô Hảo, 20 giây | 98.557 | Vở ô ly, "Mẹo tính nhanh tỉ số phần trăm", "Thử sức nào" | 70% của 50 = 7 × 5 = 35 (bỏ số 0) | Mẹo khác; chỉ dùng cho số tròn chục |
| Outschool, 30 giây (tiếng Anh) | 240.378 | Bảng 8 phép tính sẵn | 20% của 40 = 2 × 4 = 8 | Mẹo khác |

- **Khoảng trống:** chưa thấy video tiếng Việt nhiều lượt dạy mẹo đảo số, dù báo Việt Nam đã đưa tin năm 2019 [F3].
- **Hai ví dụ của Ben Stephens** (4% của 75, 18% của 50) nên **không dùng làm ví dụ chính** — chọn ví dụ của mình (8% của 25; giảm 12% món 50 nghìn) để khỏi giống bài gốc. Brief đang có ví dụ 18% của 50 → G2 thay.
- **Hình:** cả 4 video là cảnh quay tay viết hoặc người đứng giảng; ta dựng bằng chữ số động (thẻ số bay đổi chỗ) — khác về hình.

## B7. Từ khóa

- **Chính:** mẹo tính phần trăm nhanh
- **Phụ:** tính nhẩm phần trăm, mẹo tính nhẩm, tính giảm giá nhanh, cách tính phần trăm không cần máy tính, phần trăm đảo ngược, mẹo toán
- **Câu hỏi người xem hay tìm:** 8% của 25 bằng bao nhiêu; cách tính phần trăm nhanh nhất; tính giảm giá bao nhiêu tiền; tính phần trăm không dùng máy tính
- **Biến thể không dấu / chính tả:** meo tinh phan tram, tinh nham phan tram, phần trăm (%) / phan tram, tính % nhanh

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

| Góc | Câu mở gợi ý | Chủ lực | Cảm xúc |
|---|---|---|---|
| 1. **Câu đố** (như brief) | "8% của 25 là bao nhiêu? Đừng tính, đảo hai số lại." | F1, F2, F7 | Tự thử, "ồ" khi ra 2 |
| 2. **Dân toán cũng không biết** | "Có người có bằng Toán còn không biết mẹo phần trăm này." | F4, rồi F1 | Tò mò, hơi khoe |
| 3. **Đi mua sắm** | "Giảm 12% cho món 50 nghìn: giảm bao nhiêu tiền? Đảo số là ra." | D3 | Dùng ngay |

Đề xuất của người nghiên cứu: góc 1 làm khung (một câu đố người xem tự làm được), lấy D3 làm ví dụ thứ hai thay cho "18% của 50"; câu "vì sao đúng" giữ một câu ngắn [F1].

## B9. Nguồn tham khảo đầy đủ

- ScienceAlert — Peter Dockrill, "This Incredibly Simple Math Trick Is Blowing People's Minds on Twitter", 11/3/2019
- Báo Nghệ An (dẫn VietNamNet) — Hà Thanh, "Thủ thuật tính tỷ lệ phần trăm cực bất ngờ vì quá nhanh", 16/3/2019
- Jeremy Kun — "Computing Percentages Easier", 5/9/2023
- YouTube (đo bằng yt-dlp 2026-12-17): RZsHCeiwwWA, QHJ0JGKf0CY, _rp71BRh9Vs, fEVGJkrpi5I; tư liệu ở `raw_ref/doi_thu/` (video bản nhỏ chỉ để phân tích, không commit, xóa khi tập đã đăng)

## B10. Giả định & giới hạn của hồ sơ

- Có truy cập web: đọc trực tiếp 3 bài viết (curl); news24.com trả về trang rỗng — không dùng.
- Phần chính (F1, F2, F7) là toán, máy kiểm được.
- "Chưa thấy video tiếng Việt dạy mẹo đảo số" dựa trên ~14 từ khóa tìm kiếm YouTube và 5 video đã xem — **không khẳng định là chưa ai làm**.
- 3 video Short không có phụ đề: Claude chỉ xem khung hình, không nghe được lời đọc (nếu có).
- Video tiếng Anh tecmath "How to work out percentages INSTANTLY" (1,53 triệu lượt) chưa xem được nội dung — không biết có dạy mẹo này không.
