---
ep_id: ep51_san_gach_binh_phuong
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Claude (chủ kênh ủy quyền)"
approved_at: 2026-12-23
gate_notes: "Kiểm: mọi phép tính máy tính hết 801 trường hợp, đúng; nguồn Arthur Benjamin (2012) có đúng ví dụ 48; đã đọc lời ba video đối thủ."
produced_by: Claude (skill 02; vai trò nghien_cuu → claude_code)
model: claude-opus-5-6
dna_file: null
confidence: high            # mẹo là hằng đẳng thức, máy kiểm hết + bài báo toán học có đúng ví dụ 48
updated: 2026-12-23
---

# Hồ sơ nghiên cứu — ep51_san_gach_binh_phuong

> Kịch bản chỉ được dùng dữ kiện có mã `[F#]`. Hai bố con, cái sân, bác hàng xóm là **chuyện minh họa hư cấu**.

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành
1. Mẹo: bớt d, thêm d cho tròn, nhân hai số ấy, rồi **cộng d × d** [F1]. 47 × 47 = 44 × 50 + 9 = 2.209 [F2].
2. Nhà toán học biểu diễn tính nhẩm Arthur Benjamin (Mỹ) viết đúng mẹo này trên tạp chí toán, có đúng ví dụ 48 × 48 = 50 × 46 + 4 = 2.304 [F1][F3].
3. Mẹo **nhìn thấy được** bằng gạch: sân 47 × 47 thủng góc 3 × 3 thì ba cột cạnh lỗ chỉ còn 44 viên mỗi cột; gỡ ra trải xuống dưới là **vừa khít** 44 × 50 [F4].
4. Chỗ người ta hay quên là phần cộng d × d. Bỏ quên nó ở sân 47 × 47 thì thiếu **đúng chín viên** [F4]: ra câu chuyện.
5. Câu cuối 97 × 97: vẫn bớt ba, thêm ba, lại thừa chín: 94 × 100 + 9 = 9.409 [F5]. Trông khó mà nhẩm được ngay.
6. Ba video tiếng Việt nhiều lượt nhất đều giảng công thức; chưa video nào kể chuyện hoặc cho thấy vì sao (B6).

## B1. Câu hỏi nghiên cứu
- **Câu hỏi chính:** làm sao nhẩm bình phương một số có hai chữ số, và vì sao cách ấy đúng?
- **Câu hỏi phụ:** mẹo có đúng với mọi số không? Có cách nào nhìn bằng hình? Khi nào mẹo kém tiện? Người ta hay sai ở bước nào? Các video khác đã nói gì?

## B2. Bảng số liệu đã kiểm chứng

"Máy tính" = `assets/_cong_cu/tinh_bp.mjs`.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | Bớt d ở một thừa số, thêm d ở thừa số kia, nhân lại rồi cộng d × d thì ra đúng bình phương | A² = (A − d)(A + d) + d², "works for any value of d" | Arthur T. Benjamin, "Squaring, Cubing, and Cube Rooting", *The College Mathematics Journal* 43(1), 1/2012, tr. 58 https://math.hmc.edu/benjamin/wp-content/uploads/sites/5/2019/06/Squaring-Cubing-and-Cube-Rooting.pdf · Máy tính: 801 trường hợp đúng hết | 2012 · 2026-12-23 | Gốc + tự tính | Cao |
| F2 | 47 × 47 = 44 × 50 + 9 | 2.200 + 9 = **2.209** | Máy tính | 2026-12-23 | Gốc | Cao |
| F3 | 48 × 48 = 46 × 50 + 4 | 2.300 + 4 = **2.304** | Cùng bài F1: "48² = 50 × 46 + 2² = 2300 + 4 = 2304" · Máy tính | 2012 | Gốc | Cao |
| F4 | Sân 47 × 47 thủng một góc 3 × 3: ba cột cạnh lỗ còn 44 viên mỗi cột, trải thành ba hàng ở dưới thì vừa khít hình 44 × 50. Tức là 44 × 50 hụt so với sân vuông đúng 9 viên | 2.209 − 9 = 2.200 = 44 × 50 | Máy tính (đếm viên) | 2026-12-23 | Gốc | Cao |
| F5 | 97 × 97 = 94 × 100 + 9 | 9.400 + 9 = **9.409** | Máy tính | 2026-12-23 | Gốc | Cao |
| F6 | Nhà toán học A. C. Aitken dùng công thức này để nhẩm bình phương các số lớn | — | Cùng bài F1: "It was used by the mathematician A. C. Aitken to square large numbers mentally" | 2012 | Thứ cấp | Cao (chỉ dùng ở mô tả) |
| F7 | Sách Toán 8 (Chân trời sáng tạo, tập 1) cho học sinh cắt ghép hình để thấy a² − b² = (a + b)(a − b) | Mục 2 trang 20 | Loigiaihay https://loigiaihay.com/giai-muc-2-trang-20-sgk-toan-8-tap-1-chan-troi-sang-tao-a135787.html | mở 2026-12-23 | Thứ cấp (trang giải bài, chưa xem sách gốc) | Trung bình → chỉ dùng ở mô tả |
| F8 | Đề tài có người xem, nhưng kênh nhỏ ít khi nổi | 30 Short tiếng Việt từ 2025: kênh dưới 1.000 người đăng ký ở giữa 777 lượt, cao nhất 8.041; kênh 1.000–10.000 ở giữa 14.199; cao nhất chung 297.033 | YouTube, đo bằng `research/_cong_cu/do_chu_de.py` | 2026-12-23 | Gốc | Cao (mẫu theo kết quả tìm kiếm) |

## B3. Dẫn chứng đắt giá
| D# | Câu chuyện | Vì sao "đắt" | Hình | Nguồn |
|---|---|---|---|---|
| D1 | Cái sân thiếu đúng chín viên: bố nhớ nửa cái mẹo, quên nửa kia | Lỗi sai tự nó là lời giải; ai cũng muốn biết sao lại đúng chín | Sân kín gạch, thủng góc 3 × 3 | F4 (chuyện minh họa) |
| D2 | Aitken nhẩm bình phương số lớn; Benjamin hồi trung học tưởng mình tự nghĩ ra công thức, rồi đọc thấy nó trong sách của Martin Gardner | Người giỏi cũng mừng hụt | Cho mô tả | F1, F6 |
| D3 | 97 × 97 nhìn ngán, mà cũng "bớt ba, thêm ba" y như 47 | Người xem tự thắng | Sân nhà bác hàng xóm rộng mênh mông | F5 |

## B4. Góc nhìn phản biện
1. **"Có điện thoại rồi, nhẩm làm gì?"** Đúng, tính tiền thật thì bấm máy. Phim bán niềm vui tự nhẩm ra và thấy vì sao, không bán sự tiện.
2. **"Mua gạch ai mua đúng từng viên?"** Đúng: ngoài đời luôn mua dư. Trong chuyện, bố tính quá sát mới lộ lỗi. Mô tả ghi một dòng cho rõ.
3. **"Mẹo chỉ tiện khi gần số tròn."** Đúng một phần: 47, 48, 97 rất tiện; 44 (38 × 50 + 36) hay 65 vẫn đúng nhưng nhẩm lâu hơn. Không nói "số nào cũng ba giây".
4. **Chưa biết chắc:** bao nhiêu người quên bước cộng. Không nói thành số.

## B5. Hiểu lầm & bất ngờ
| Nhiều người nghĩ | Thực tế | Mã |
|---|---|---|
| Bớt ba thêm ba thì tích giữ nguyên | Tích hụt đi đúng ba nhân ba | F1, F4 |
| 97 × 97 khó hơn 47 × 47 | Cùng một phép: bớt ba, thêm ba, cộng chín | F5 |
| Hằng đẳng thức chỉ để làm bài | Nó là cách nhẩm nhanh | F1, F7 |

## B6. Khoảng trống nội dung (đọc lời thật, `rules.md` 7.1)
| Video | Lượt | Mở bằng gì | Dạy gì | Ta khác ở đâu |
|---|---|---|---|---|
| Mr Ất (rjXoT8aH48A) | 297.033 | Đố tính 78 bình phương trong 5 giây, "99% không làm được" | Chia ba phần, nhớ số, nhiều ví dụ | Chuyện hỏng trước, một phép tính, thấy vì sao |
| Thật thú zị! (PMdXxkrGWkQ) | 26.519 | Đưa đáp án 96 bình phương | Bốn nhóm số, bốn quy tắc; cuối phim giao ba phép tính | Một quy tắc cho mọi số; một câu hỏi cuối nằm trong truyện |
| Tech Hôm Nay (KallJuKYypQ) | 8.554 | Gần giống video đầu | Như video đầu | Như trên |

Video Toán Tư Duy – CodeMath (Y-eWE9wGZ5g, 14.199 lượt) không có phụ đề: chưa đọc được. **Không dùng 96 cho câu hỏi cuối** vì video thứ hai đã đưa sẵn đáp án.

## B7. Từ khóa
- **Chính:** tính nhẩm bình phương. **Phụ:** bình phương số có 2 chữ số · mẹo tính nhẩm nhanh · hằng đẳng thức lớp 8 · mẹo toán.
- **Không dấu:** tinh nham binh phuong · meo tinh nham.

## B8. Ba góc kể chuyện
1. **Cái sân thiếu chín viên (đề nghị).** "Bố lát sân, thiếu đúng chín viên gạch." Tò mò → tự đoán → "à".
2. **Thi với máy tính.** "Bố chưa kịp mở máy tính, con đã nói xong đáp án." Dễ hiểu, nhưng giống nhiều video.
3. **Đố thẳng.** "Bốn mươi bảy nhân bốn mươi bảy, không máy tính." Đối thủ đều mở thế này.

## B9. Nguồn
1. `assets/_cong_cu/tinh_bp.mjs` (tự tính).
2. Arthur T. Benjamin, *The College Mathematics Journal* 43(1), 2012 (link ở F1).
3. Loigiaihay, giải mục 2 trang 20 Toán 8 tập 1 Chân trời sáng tạo (link ở F7).
4. YouTube: rjXoT8aH48A · PMdXxkrGWkQ · KallJuKYypQ.

## B10. Giả định & giới hạn
- "Bình phương của 2 số" hiểu là số có hai chữ số.
- Phụ đề đối thủ là phụ đề tự động; chưa xem hình của họ.
- Góc Việt Nam: sân gạch vuông trước nhà, Toán 8.
