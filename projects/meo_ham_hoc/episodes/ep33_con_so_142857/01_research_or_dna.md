---
ep_id: ep33_con_so_142857
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 16/12/2026, nguyên văn: \"duyệt G1, viết kịch bản đi\" — trả lời câu hỏi duyệt G1 hồ sơ nghiên cứu tập 142857 (kèm 2 đề xuất cho kịch bản: so sánh đèn kéo quân thay đu quay; giải thích ×7 bằng 142857 = 999999 chia 7)."
produced_by: Claude (skill 02 — vai trò nghien_cuu gán agy đã ngừng dùng, Claude tự làm)
model: claude-opus-5-5
dna_file: null              # chế độ A: templates_dna/dna_xxx.json
confidence: high            # các dữ kiện kịch bản sẽ dùng đều "cao"; chỗ chưa chắc đánh ⚠ (B10)
updated: 2026-12-16
---

# Hồ sơ nghiên cứu — ep33_con_so_142857

> Chủ kênh duyệt bằng `/approve ep33_con_so_142857 G1` (hoặc trả lời duyệt trong hội thoại).
> Kịch bản chỉ được dùng dữ kiện có mã `F#` trong bảng B2.

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành

1. **142857 là phần lặp lại của phép chia 1 cho 7** (1 ÷ 7 = 0,142857 142857…). Mọi "phép màu" của nó đều từ đây mà ra, và máy đã kiểm lại từng phép tính [F1–F6].
2. **Tin đồn kim tự tháp không có nguồn.** Bản tiếng Trung sớm nhất mở được (16/3/2019) chỉ ghi "nghe nói tìm thấy trong kim tự tháp, chứng minh một tuần có 7 ngày", không nêu phòng, vách, giấy cói, người hay năm phát hiện. Wikipedia và bài BBC (3/2026) không nhắc kim tự tháp [F9–F11].
3. **Phát hiện bất ngờ nhất:** sách bài tập **Toán 7** (Kết nối tri thức) có bài hỏi chữ số thứ 105 của 1/7, lời giải viết 1/7 = 0,(142857) [F20]. Tức là "mật mã kim tự tháp" là bài tập về nhà của học sinh lớp 7.
4. **Chi tiết Ai Cập thật, dựng hình được:** người Ai Cập viết 2/7 thành **1/4 + 1/28** (giấy cói Rhind). Muốn chia 2 cái bánh cho 7 người thì mỗi người được một phần tư cái và một mẩu nhỏ bằng 1/28 cái [F13–F14, D3].
5. **Khoảng trống:** 3 video tiếng Việt nhiều lượt nhất (336 nghìn, 182 nghìn, 40 nghìn lượt) đều kể chuyện kim tự tháp như có thật, ví 6 chữ số với "6 vệ binh", không video nào nói thẳng 142857 = 1 ÷ 7 hay giải thích vì sao nó xoay vòng [B6].
6. **Rủi ro lớn nhất:** chưa tìm ra ai tung tin đầu tiên. Lời đọc chỉ nói "chưa ai chỉ ra được nó nằm ở đâu", không nói tin đồn bắt nguồn từ nước nào.

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** Con số "bí ẩn của kim tự tháp" 142857 thật ra từ đâu ra, và vì sao nhân lên nó cứ xoay vòng?
- **Câu hỏi phụ:**
  1. Có nguồn nào cho thấy 142857 được tìm thấy trong kim tự tháp không? Tin đồn kể gì, có từ bao giờ? → F9–F11
  2. Các tính chất "thần kỳ" nào là thật, và đúng tới đâu? → F1–F8
  3. Vì sao chữ số xoay vòng, vì sao nhân 7 ra 999999? (giải thích được bằng hình) → F4, F5
  4. Người Ai Cập cổ viết số và phân số thế nào; họ có thể "giấu" con số này không? → F13–F18
  5. Học sinh Việt Nam đã gặp con số này ở đâu? → F20
  6. Video tiếng Việt khác đã kể gì, người xem tin gì? → F21, B6

## B2. Bảng số liệu đã kiểm chứng

> "Máy tính lại" = Claude tính bằng Node.js ngày 2026-12-16 (số nguyên lớn, không làm tròn).

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | 1 chia 7 ra số thập phân lặp mãi khối 6 chữ số 142857 | 1 ÷ 7 = 0,142857 142857 142857… | Máy tính lại; Wikipedia "142857" https://en.wikipedia.org/wiki/142857 ; BBC News Mundo (đăng lại) https://acento.com.do/bbc-news-mundo/por-que-el-142857-es-un-numero-magico-que-fascina-a-los-matematicos-desde-hace-siglos-9640687.html | 2026-12-16; BBC 14/03/2026 | Gốc (tính toán) + 2 nguồn | Cao |
| F2 | Nhân 142857 với 2–6: vẫn sáu chữ số ấy, cùng thứ tự vòng, chỉ đổi chỗ bắt đầu | ×2 = 285714 · ×3 = 428571 · ×4 = 571428 · ×5 = 714285 · ×6 = 857142 | Máy tính lại; Wikipedia "142857" | 2026-12-16 | Gốc + thứ cấp | Cao |
| F3 | Nhân 142857 với 7 ra toàn số 9 | 142857 × 7 = 999999 | Máy tính lại; Wikipedia "Cyclic number" https://en.wikipedia.org/wiki/Cyclic_number | 2026-12-16 | Gốc + thứ cấp | Cao |
| F4 | Vì sao xoay vòng: chia cho 7 thì số dư chỉ có thể là 1–6. Chia 1 cho 7, số dư đi lần lượt 1 → 3 → 2 → 6 → 4 → 5 rồi quay về 1. 2/7, 3/7… chỉ là bước vào vòng ấy ở chỗ khác (2/7 bắt đầu ở số dư 2 → 285714) | Vòng số dư: 1, 3, 2, 6, 4, 5 | Máy tính lại; BBC News Mundo: *"la secuencia 142857 reaparece siempre, pero comenzando en un punto distinto del ciclo"* (dãy luôn xuất hiện lại, nhưng bắt đầu ở một điểm khác của vòng) | 2026-12-16; 14/03/2026 | Gốc + thứ cấp | Cao |
| F5 | Vì sao nhân 7 ra 999999: 142857 chính là 999999 chia 7, nên 1/7 = 142857/999999. Cũng có thể nói: 7 lần 1/7 là 1 = 0,999… | 999999 ÷ 7 = 142857 | Máy tính lại | 2026-12-16 | Gốc | Cao |
| F6 | Cắt đôi rồi cộng: ra toàn số 9 | 142 + 857 = 999 · 14 + 28 + 57 = 99 | Máy tính lại; Wikipedia "Cyclic number" | 2026-12-16 | Gốc + thứ cấp | Cao |
| F7 | Nếu không cho số 0 đứng đầu, 142857 là **số xoay vòng duy nhất** trong hệ thập phân. Cho phép số 0 đứng đầu thì số kế tiếp dài 16 chữ số, từ 1/17 | 0588235294117647 | Wikipedia "Cyclic number": *"142857 is the only cyclic number in decimal"* (khi không cho số 0 đứng đầu); BBC News Mundo (cùng ý) | 14/03/2026 | Thứ cấp, 2 nguồn khớp | Cao |
| F8 | Không phải số nào cũng vậy: 1/13 cho 076923, nhưng 2/13 cho 153846, một vòng khác hẳn | 1/13 = 0,(076923) · 2/13 = 0,(153846) | Máy tính lại | 2026-12-16 | Gốc | Cao |
| F9 | Bản tin đồn tiếng Trung: *"据说，'142857'，发现于埃及金字塔内，证明一星期有7天"* (nghe nói 142857 được phát hiện trong kim tự tháp Ai Cập, chứng minh một tuần có 7 ngày) và *"据说，这就是星期天放假的原因！"* (nghe nói đây là lý do được nghỉ Chủ nhật). Không nêu phòng, vách, giấy cói, người hay năm phát hiện; không dẫn nguồn | — | secretchina.com, "世界上最神奇的数字：142857" https://www.secretchina.com/news/gb/2019/03/16/887578.html | 16/03/2019 | Gốc (của tin đồn) | Cao (về việc bài viết nói vậy) |
| F10 | Bách khoa Baidu gọi 142857 là **"số đèn kéo quân"** (走马灯数), phần lặp của 1/7, và ghi liên hệ kim tự tháp *"虽未获科学证实"* (chưa được khoa học xác nhận) | — | Baidu Baike "142857" https://baike.baidu.com/item/142857 | không ghi ngày (đọc 2026-12-16) | Thứ cấp (bách khoa mở) | Trung bình |
| F11 | Không nguồn đáng tin nào đặt 142857 trong kim tự tháp. Wikipedia "142857", trang thảo luận của nó và bài BBC đều **không nhắc** kim tự tháp hay Ai Cập. Bài tiếng Việt lan truyền chỉ nêu "giả thuyết", không chỉ ra chỗ nào | — | Wikipedia "142857", "Talk:142857" https://en.wikipedia.org/wiki/Talk:142857 ; BBC News Mundo; xaluannews "Chuỗi số bí ẩn trong kim tự tháp…" https://www.xaluannews.com/article/3693519/ (27/07/2024); F9, F10 | 2026-12-16 | Tổng hợp nhiều nguồn | Cao |
| F12 | Nơi con số thật sự bị "thần bí hóa": dãy 1-4-2-8-5-7 nằm trong hình **enneagram** của phái Gurdjieff (sách Ouspensky 1947); nhà huyền học Willis F. Whitehead gọi nó là *"biểu hiện số của sự sống, ánh sáng và tình yêu"*; Martin Gardner và Shakuntala Devi phổ biến nó; tiểu thuyết *Ratner's Star* (Don DeLillo, 1976) dùng nó | — | Wikipedia "142857"; BBC News Mundo | 14/03/2026 | Thứ cấp | Trung bình–cao |
| F13 | Người Ai Cập cổ viết phân số thành **tổng các phân số "một phần mấy" khác nhau** (riêng 2/3, đôi khi 3/4, có ký hiệu riêng), không viết số thập phân | — | Wikipedia "Egyptian numerals" https://en.wikipedia.org/wiki/Egyptian_numerals ; Clark University (D. Joyce) https://mathcs.clarku.edu/~djoyce/ma105/2byn.html | 2026-12-16 | Thứ cấp, 2 nguồn khớp | Cao |
| F14 | Bảng 2/n của giấy cói Rhind ghi **2/7 = 1/4 + 1/28** | 1/4 + 1/28 = 8/28 = 2/7 (máy kiểm) | Wikipedia "Rhind Mathematical Papyrus 2/n table" https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus_2/n_table ; Clark University (D. Joyce) | 2026-12-16 | Thứ cấp, 2 nguồn khớp | Cao |
| F15 | Giấy cói Rhind viết khoảng 1550 TCN (người chép: Ahmes), chép lại một văn bản đời vua Amenemhat III; giấy cói Lahun (~1850 TCN) có bảng 2/n giống hệt | ~1550 TCN · ~1850 TCN | Wikipedia "Rhind Mathematical Papyrus" https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus ; Wikipedia "RMP 2/n table" | 2026-12-16 | Thứ cấp | Cao |
| F16 | Kim tự tháp lớn Giza xây khoảng 2600 TCN, trong khoảng 26 năm → giấy cói Rhind muộn hơn khoảng 1.000 năm | ~2600 TCN | Wikipedia "Great Pyramid of Giza" https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza | 2026-12-16 | Thứ cấp | Cao |
| F17 | Bài 1–6 của giấy cói Rhind là **chia bánh mì cho 10 người**, ghi kết quả bằng phân số "một phần mấy" | — | Wikipedia "Rhind Mathematical Papyrus": *"Problems 1–6 compute divisions of a certain number of loaves of bread by 10 men"* | 2026-12-16 | Thứ cấp | Cao |
| F18 | Chữ số Ai Cập là hệ 10 nhưng không theo vị trí: 100.000 là hình con nòng nọc, 1.000.000 là thần Heh. Vì thế họ **viết được** số nguyên 142857 | — | Wikipedia "Egyptian numerals" | 2026-12-16 | Thứ cấp | Cao |
| F19 | Phân số thập phân xuất hiện muộn: Trung Quốc thế kỷ 3–5; al-Uqlidisi thế kỷ 10; al-Kashi thế kỷ 15; Simon Stevin phổ biến ở châu Âu với sách *De Thiende* (1585) | 1585 | Wikipedia "Decimal" https://en.wikipedia.org/wiki/Decimal (chỉ đọc được bản tóm tắt của công cụ) | 2026-12-16 | Thứ cấp | Trung bình ⚠ chưa kiểm chứng nguyên văn |
| F20 | Toán 7 (Kết nối tri thức) có **Bài 5. Làm quen với số thập phân vô hạn tuần hoàn**. Sách bài tập Toán 7 tập 1, bài 2.6 trang 25 hỏi: *"Chữ số thứ 105 sau dấu phẩy của phân số 1/7 … là chữ số nào?"*; lời giải: 1/7 = 0,(142857), chu kỳ 6 chữ số, đáp số 2 | Đáp số 2 (máy kiểm: 105 chia 6 dư 3 → chữ số thứ 3 của 142857) | loigiaihay https://loigiaihay.com/ly-thuyet-lam-quen-voi-so-thap-phan-vo-han-tuan-hoan-sgk-toan-7-ket-noi-tri-thuc-a107886.html ; vietjack (lời giải SBT) https://vietjack.com/sbt-toan-7-kn/giai-sbt-toan-7-tap-1-trang-25-ket-noi.jsp | 2026-12-16 | Thứ cấp (trang lời giải) | Bài 5: Cao · Bài 2.6: Trung bình ⚠ (công cụ đọc làm mất định dạng phân số; chưa xem sách gốc) |
| F21 | Video tiếng Việt về con số đều kể chuyện kim tự tháp như có thật | 336.253 · 182.036 · 39.712 lượt | YouTube (tra 2026-12-16): https://www.youtube.com/watch?v=ICWt9v0hW28 · https://www.youtube.com/watch?v=x4_OvSsi2R0 · https://www.youtube.com/watch?v=WfPSzwwIZ9Q | 2026-12-16 | Gốc (đọc phụ đề) | Cao |

**Thống kê:** 21 dữ kiện · 18 mức cao · 2 mức trung bình (F10, F12 một phần) · 2 dòng `⚠ chưa kiểm chứng` (F19, F20 phần sách bài tập).

## B3. Dẫn chứng đắt giá

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **"Mật mã kim tự tháp" là bài tập về nhà lớp 7.** Sách bài tập Toán 7 hỏi chữ số thứ 105 của 1/7; lời giải viết ra đúng 142857 | Cụ thể (sách, bài, trang); bất ngờ; cảm giác "mình từng làm bài này!"; học sinh 13–24 tuổi là khán giả chính | Trang vở ô ly với phép chia 1 : 7, đặt cạnh vách đá kim tự tháp có cùng dòng số | F20, F1 |
| D2 | **Tin đồn "lý do được nghỉ Chủ nhật".** Bài tiếng Trung 2019 viết: nghe nói con số tìm thấy trong kim tự tháp, chứng minh một tuần có 7 ngày, là lý do được nghỉ Chủ nhật. Không một chữ về chỗ tìm thấy | Buồn cười, dễ kể lại; cho thấy tin đồn chỉ dựa vào "nghe nói" | Màn hình tin nhắn chuyền tay dựng bằng mã, chữ "nghe nói" phóng to | F9, F11 |
| D3 | **Người Ai Cập chia 2 cái bánh cho 7 người.** Họ viết 2/7 = 1/4 + 1/28: cắt mỗi cái bánh làm 4 → 8 miếng; 7 người mỗi người 1 miếng; miếng thứ 8 cắt làm 7 mẩu, mỗi mẩu 1/28 cái. (Bảng 2/n không có bài bánh; bánh là hình giải thích, giống bài 1–6 của chính giấy cói này) | Chi tiết Ai Cập **thật**, thay cho chuyện người ngoài hành tinh; ai xem cũng hiểu ngay | Người thư lại chibi cắt bánh trên bàn đá, 7 người xếp hàng nhận | F13, F14, F17 |
| D4 | **"Số đèn kéo quân".** Bách khoa Baidu gọi 142857 là "số đèn kéo quân": các hình nhân giấy cứ quay vòng, vẫn là những hình ấy, chỉ đổi người đứng trước | So sánh có sẵn, gần văn hóa Việt (Trung thu); đúng bản chất phép nhân xoay vòng | Đèn kéo quân 6 hình nhân, mỗi hình cầm một chữ số; ×2, ×3… là đèn quay tới hình khác | F10, F2 |
| D5 | **Duy nhất.** Trong hệ thập phân, nếu không cho số 0 đứng đầu, chỉ có đúng một con số làm được trò này: 142857 | Cho người xem lý do tin rằng nó "đặc biệt thật", không cần thần bí | Hàng nghìn con số xám mờ, chỉ 142857 sáng lên | F7, F8 |

## B4. Góc nhìn phản biện

1. **"Lật tẩy làm mất phép màu."** Dạng mạnh nhất: người ta xem và chia sẻ video 142857 chính vì cảm giác huyền bí; video "bóc tin đồn" dễ thành bài giảng, kém hấp dẫn hơn. Trả lời: phép màu toán học vẫn còn nguyên, và mạnh hơn vì ai cũng tự làm được trên điện thoại (F1–F3). Nhưng rủi ro là có thật, nên kịch bản phải lật nhanh, dành nhiều thời gian nhất cho khoảnh khắc ×7, không giảng dài.
2. **"Người Ai Cập rất giỏi toán, biết đâu họ biết."** Dạng mạnh nhất: họ dùng hệ đếm cơ số 10, viết được số 142857 (F18), có bảng phân số công phu (F14). Trả lời: chưa văn bản nào cho thấy họ biết con số này; cách viết phân số của họ là tổng các phần "một phần mấy" (F13), còn số thập phân xuất hiện muộn hơn hàng nghìn năm (F19 ⚠). Lời đọc **không được** nói "người Ai Cập không viết được số này".
3. **"0,999… không bằng 1."** Nhiều người xem sẽ cãi nếu lời đọc nói "7 lần 1/7 là 0,999… tức là 1". Toán học chuẩn: bằng nhau. Cách tránh tranh cãi lạc đề: giải thích ×7 bằng F5 (142857 chính là 999999 chia 7).
4. **Giới hạn dữ liệu:** chưa tìm ra người tung tin đầu tiên. Video tiếng Việt 10/2019 kể giống bài tiếng Trung (6 vệ binh, nghỉ Chủ nhật), nên có thể đã dịch lại. Đó chỉ là suy luận, không đưa vào lời đọc.
5. **Chưa ai biết chắc:** tin đồn bắt đầu ở đâu, năm nào. Lời đọc chỉ nói điều đã kiểm được: chưa ai chỉ ra nó nằm ở đâu trong kim tự tháp.

**Tiếng nói người xem** (bình luận nhiều like nhất ở 3 video đối thủ; chỉ để hiểu khán giả, không làm bằng chứng):
- Video Short của Toán Thầy Kiên: bình luận đứng đầu (13 like) chính là người xem tự nhận ra *"1 chia 7 bằng 0,142857142857… lặp lại số 142857"*. Khán giả đã sẵn sàng cho cú lật.
- Video 182 nghìn lượt: *"Ai từ tiktok qua đây"* (175 like): đề tài lan từ TikTok. Người xem đùa đặt làm mật khẩu ATM, biển số xe, sim số đẹp ("toàn 15–20 triệu"). Một bình luận: *"Thằng kĩ sư kim tự tháp viết ngày sinh của nó và cái kết"*.
- Video 336 nghìn lượt: người xem nối với "3-6-9 của Tesla", "6 ngày sáng tạo trong Kinh Thánh", người ngoài hành tinh; một bình luận nhắc *"thông tin phải uy tín"*.

## B5. Hiểu lầm phổ biến & sự thật bất ngờ

| Nhiều người nghĩ… | Thực tế… | Mã |
|---|---|---|
| 142857 được tìm thấy trong kim tự tháp Ai Cập | Chưa nguồn nào chỉ ra phòng, vách hay giấy cói nào; bài lan truyền chỉ ghi "nghe nói" | F9, F11 |
| Con số "chứng minh một tuần có 7 ngày", là lý do nghỉ Chủ nhật | Cũng chỉ là "nghe nói" trong cùng bài 2019; con số đến từ 1 ÷ 7 | F9, F1 |
| Đây là bí ẩn khoa học chưa giải | Giải được bằng phép chia lớp 7: chỉ có 6 số dư nên phải quay vòng | F4, F20 |
| Số nào nhân lên cũng có thể làm trò này | Không cho số 0 đứng đầu thì chỉ có duy nhất 142857 | F7, F8 |
| (bẫy khi bác tin đồn) Người Ai Cập không viết nổi số lớn như vậy | Họ viết được, bằng chữ tượng hình hệ 10. Thứ họ không có là số thập phân | F18, F13 |

## B6. Khoảng trống nội dung

Đọc phụ đề thật của 3 video tiếng Việt nhiều lượt nhất (`rules.md` mục 7.1):

| Video | Mở bằng gì | Đã kể gì | Chưa kể / sai |
|---|---|---|---|
| *"Con số thần bí nhất vũ trụ"*, Toán Thầy Kiên (Short 1:38, 39.712 lượt, 12/2020) | "Nếu nhân con số này với 1, ta được chính nó" | Nhân 1–6, xoay vòng; *"Người ta tìm thấy con số này bên trong kim tự tháp Ai Cập"*; để người xem tự nhân 7; kết bằng xin đăng ký | Nói tin đồn như thật; không nói 1/7; không giải thích vì sao |
| *"142857 - Con số thần kỳ chi phối cả nền khoa học của thế giới"*, Sự Thật Kỳ Bí (4:34, 182.036 lượt, 10/2019) | "Con số thần kỳ nhất thế giới… Kim tự tháp cất giấu một con số thần kỳ" | 6 vệ binh canh gác; ×7 = 999999; 142 + 857 = 999; "được phát hiện bên trong kim tự tháp", lý do nghỉ Chủ nhật; có chia cho 7 nhưng vẫn gọi là thần kỳ; sang "trùng hợp" của kim tự tháp (số pi, khoảng cách Mặt Trời), "người thiết kế siêu trí tuệ" | Tin đồn kể như thật; không giải thích vì sao xoay vòng |
| *"Dãy Số Thần Kỳ Nhất Thế Giới Hé Lộ Chủ Nhân Của Kim Tự Tháp Giza"*, Thế Giới Cổ Đại (11:03, 336.253 lượt, 10/2022) | Kim tự tháp Giza bên sông Nin, "chưa có lời giải thích thuyết phục" | 6 vệ binh; 7 ngày; ×8 "tách" số 7; John Taylor và số pi; Smyth 1864; người ngoài hành tinh | Như trên; đi lạc sang nhiều "bí ẩn" khác |

**Ta khác ở đâu:**
1. Nói thẳng 142857 = 1 ÷ 7 và lật tin đồn bằng nguồn.
2. Giải thích **vì sao** bằng hình (vòng 6 số dư); chưa video tiếng Việt nào làm.
3. Người xem tự bấm máy tính (điều mới đem thử của G0).
4. Không dùng hình "6 vệ binh" của đối thủ; dùng đèn kéo quân hoặc đu quay.
5. Chi tiết Ai Cập thật (chia bánh 1/4 + 1/28) thay cho chuyện người ngoài hành tinh.
6. Bài tập Toán 7: neo vào điều học sinh đã làm.

G2 kiểm trùng lời với 3 bản phụ đề này bằng `studio.mjs overlap` (bản chữ ở `raw_ref/doi_thu/<mã video>.txt`, không commit).

## B7. Từ khóa

- **Chính:** con số 142857
- **Phụ:** 142857 kim tự tháp · con số bí ẩn 142857 · dãy số 142857 · 142857 nhân 7 · 1 chia 7 · số thập phân vô hạn tuần hoàn · con số thần kỳ nhất thế giới · bí ẩn kim tự tháp Ai Cập · số xoay vòng
- **Câu hỏi người xem hay tìm:** 142857 là gì? · 142857 có trong kim tự tháp thật không? · vì sao 142857 nhân 7 bằng 999999? · 1 chia 7 bằng bao nhiêu?
- **Biến thể không dấu / chính tả:** con so 142857 · day so 142857 · kim tu thap 142857 · con so bi an · 142.857

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

| Góc | Câu mở gợi ý | Dữ kiện chủ lực | Cảm xúc chủ đạo |
|---|---|---|---|
| **1. Lật tẩy bằng điện thoại** (góc đã duyệt ở G0) | *"Con số bí ẩn của kim tự tháp… bấm một chia bảy là ra."* | F1, F3, F4, F9–F11 | "À, hóa ra vậy" rồi muốn tự bấm thử |
| **2. Bài tập về nhà lớp 7** | *"Mật mã kim tự tháp 142857… có trong sách bài tập Toán 7."* | F20, F1, F4 | Bất ngờ, buồn cười: "mình từng làm bài này!" |
| **3. Tin đồn nghỉ Chủ nhật** | *"Có tin đồn: con số này… là lý do bạn được nghỉ Chủ nhật."* | F9, F2, F3 | Buồn cười, rồi tò mò |

**Đề xuất:** giữ góc 1 làm khung, mượn F20 làm một nhịp ở thân video ("bài này có trong sách bài tập Toán 7"). Đó là chi tiết đáng kể lại nhất cho học sinh. Nếu G2 kiểm được nguyên văn sách thì có thể đưa F20 lên câu mở (góc 2).

**So sánh đời thường:** đề xuất đổi "đu quay 6 cabin" (brief) sang **đèn kéo quân** (D4): đây là biệt danh có thật của con số ở Trung Quốc (F10), gần văn hóa Việt và rất đẹp khi dựng hình. Đu quay giữ làm dự phòng. Chọn ở G2.

**Giải thích ×7:** dùng F5 ("142857 chính là 999999 chia 7") làm lời đọc; câu "7 lần 1/7 là 0,999…" chỉ dùng nếu chấp nhận tranh cãi trong bình luận (B4.3).

## B9. Nguồn tham khảo đầy đủ

Đã mở được (trực tiếp hoặc qua công cụ đọc web của Claude):
- Wikipedia "142857" — https://en.wikipedia.org/wiki/142857
- Wikipedia "Talk:142857" — https://en.wikipedia.org/wiki/Talk:142857
- Wikipedia "Cyclic number" — https://en.wikipedia.org/wiki/Cyclic_number
- BBC News Mundo, *"Por qué el 142857 es un número mágico que fascina a los matemáticos desde hace siglos"*, 14/03/2026, bản đăng lại — https://acento.com.do/bbc-news-mundo/por-que-el-142857-es-un-numero-magico-que-fascina-a-los-matematicos-desde-hace-siglos-9640687.html
- secretchina.com, *"世界上最神奇的数字：142857"*, 16/03/2019 — https://www.secretchina.com/news/gb/2019/03/16/887578.html
- Baidu Baike "142857" — https://baike.baidu.com/item/142857
- xaluannews, *"Chuỗi số bí ẩn trong kim tự tháp, giới khoa học 'vắt óc' giải mã"*, 27/07/2024 — https://www.xaluannews.com/article/3693519/
- Wikipedia "Rhind Mathematical Papyrus" — https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus
- Wikipedia "Rhind Mathematical Papyrus 2/n table" — https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus_2/n_table
- D. Joyce (Clark University), *"The Egyptian 2/n table"* — https://mathcs.clarku.edu/~djoyce/ma105/2byn.html
- Wikipedia "Great Pyramid of Giza" — https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza
- Wikipedia "Egyptian numerals" — https://en.wikipedia.org/wiki/Egyptian_numerals
- Wikipedia "Decimal" (chỉ bản tóm tắt) — https://en.wikipedia.org/wiki/Decimal
- loigiaihay, lý thuyết Toán 7 KNTT Bài 5 — https://loigiaihay.com/ly-thuyet-lam-quen-voi-so-thap-phan-vo-han-tuan-hoan-sgk-toan-7-ket-noi-tri-thuc-a107886.html
- vietjack, giải SBT Toán 7 tập 1 trang 25 (KNTT) — https://vietjack.com/sbt-toan-7-kn/giai-sbt-toan-7-tap-1-trang-25-ket-noi.jsp
- YouTube (phụ đề + bình luận): https://www.youtube.com/watch?v=WfPSzwwIZ9Q · https://www.youtube.com/watch?v=x4_OvSsi2R0 · https://www.youtube.com/watch?v=ICWt9v0hW28

Không mở được: bản BBC trên elobservador.com.uy (lỗi 403; đã đọc bản đăng lại ở acento.com.do).

## B10. Giả định & giới hạn của hồ sơ

- **Người làm:** Claude (claude-opus-5-5) làm thay `agy`, vì chủ kênh đã dừng dùng Gemini (vai trò `nghien_cuu` vẫn gán agy trong cấu hình). Có truy cập web: tìm kiếm + công cụ đọc trang.
- **Đọc qua bản tóm tắt của công cụ, chưa thấy nguyên văn:** Wikipedia "Decimal" (F19), một phần "Great Pyramid" (khoảng 2700–2500 TCN), trang lời giải SBT (F20). Các dòng đó đã đánh dấu.
- **Bài BBC:** bản đăng lại ghi "Por BBC News Mundo", chưa xác nhận tên tác giả. Chưa đọc sách *Mathematical Circus* của Martin Gardner.
- **Gốc tin đồn:** chưa tìm ra. Bản sớm nhất mở được là bài tiếng Trung 16/3/2019; video tiếng Việt cùng nội dung có từ 10/2019.
- **YouTube:** công cụ tìm không liệt kê hết Shorts; lượt xem đo ngày 2026-12-16. Bình luận chỉ minh họa tâm lý người xem.
- **Toán học:** mọi phép tính do máy tính lại bằng số nguyên lớn, không làm tròn.
