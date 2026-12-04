---
ep_id: ep09_5_tran_danh_phong_kien
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-01
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep09 2026-12-01 (Claude ghi): yêu cầu 'Làm tiếp 1 video dài nữa nhé. Video về 5 trận đánh hoành tráng nhất lịch sử Việt Nam thời phong kiến'; khi Claude hỏi, chủ kênh chọn 'Ủy quyền toàn bộ' và bộ '5 triều đại' (Bạch Đằng 938 · Như Nguyệt 1077 · Bạch Đằng 1288 · Chi Lăng – Xương Giang 1427 · Ngọc Hồi – Đống Đa 1789)."
created: 2026-12-01
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 450    # ~7,5 phút: mở 30 s + 5 trận × ~75 s + kết 45 s
sample_url: null
dna_ref: null               # chưa có DNA video dài — khung mặc định video dài của skill 03 (như ep06)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # dùng lại vai đã có: Ngô Quyền & Trần Hưng Đạo (ep02), Lý Thường Kiệt (ep08), Lê Lợi (ep05), Quang Trung (ep04)
topic: "5 trận đánh hoành tráng nhất thời phong kiến Việt Nam — 5 triều đại, 5 đội quân phương Bắc: Bạch Đằng 938 (Nam Hán), Như Nguyệt 1077 (Tống), Bạch Đằng 1288 (Nguyên), Chi Lăng – Xương Giang 1427 (Minh), Ngọc Hồi – Đống Đa 1789 (Thanh); mỗi trận thắng bằng một mưu kế khác nhau"
main_keyword: "trận đánh lịch sử Việt Nam"
voice: tts                  # giọng AI — phải khai báo nội dung tổng hợp
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 3.95       # đo thật ep05 (atempo 1.1)
publish_date: null          # quyết ở G5 — nên đăng trước ep06 (17/12) để kênh có video dài sớm
---

# Brief đầu vào — ep09_5_tran_danh_phong_kien · 5 trận đánh hoành tráng nhất thời phong kiến

> **Claude soạn** theo yêu cầu của chủ kênh ngày 2026-12-01: "Làm tiếp 1 video dài nữa nhé. Video về 5 trận đánh hoành tráng nhất lịch sử Việt Nam thời phong kiến". **Video dài 16:9 thứ hai** của kênh. Chủ kênh đã ủy quyền toàn bộ tập và chọn bộ 5 trận ở mục 2 (2026-12-01).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02, Antigravity) → kịch bản video dài (khung mặc định skill 03: hook ≤ 15 s → đặt cược → 5 chương → mạch nối → kết + CTA).

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Câu hỏi trung tâm:** Năm triều đại phương Bắc — Nam Hán, Tống, Nguyên, Minh, Thanh — lần lượt đem quân xuống phương Nam. Mỗi lần đều có một trận đánh khiến họ phải rút về. Một nước nhỏ hơn đã thắng năm lần bằng cách nào?
- **5 trận đề xuất (theo thời gian, mỗi trận một triều đại Việt, một đối thủ phương Bắc):**

| # | Trận | Năm | Bên ta | Đối thủ | Mưu kế chính (sơ bộ — skill 02 kiểm) | Short liên quan |
|---|---|---|---|---|---|---|
| 1 | Bạch Đằng | 938 | Ngô Quyền | Nam Hán (Lưu Hoằng Tháo) | Bãi cọc ngầm + con nước triều | ep02 |
| 2 | Như Nguyệt | 1077 | Lý Thường Kiệt (nhà Lý) | Tống (Quách Quỳ, Triệu Tiết) | Đánh trước để chặn + phòng tuyến sông Như Nguyệt + chủ động giảng hòa | ep08 |
| 3 | Bạch Đằng | 1288 | Trần Hưng Đạo (nhà Trần) | Nguyên (Ô Mã Nhi, Thoát Hoan) | Dùng lại bãi cọc trên cùng dòng sông sau ~350 năm, cắt đường lương | ep02 |
| 4 | Chi Lăng – Xương Giang | 1427 | Lê Lợi (khởi nghĩa Lam Sơn) | Minh (Liễu Thăng, viện binh) | Vây thành, diệt viện binh ở ải hẹp; dẫn tới Hội thề Đông Quan | ep05 |
| 5 | Ngọc Hồi – Đống Đa | 1789 | Quang Trung (Tây Sơn) | Thanh (Tôn Sĩ Nghị) | Hành quân thần tốc, đánh vào dịp Tết | ep04 |

- **Góc kể riêng:** không xếp hạng "trận nào lớn nhất" (số quân sử cũ chép thường bị thổi phồng và còn tranh cãi), mà kể **5 mưu kế khác nhau** để thắng một đối thủ đông hơn: con nước, chặn từ xa, dùng lại bài cũ, vây thành diệt viện, tốc độ. Sợi chỉ nối: mỗi thế hệ học từ trận trước (Trần Hưng Đạo dùng lại bài Bạch Đằng của Ngô Quyền).
- **Tài liệu sẵn có:** hồ sơ nghiên cứu đã đối chiếu của ep02 (Bạch Đằng 938 & 1288), ep08 (Như Nguyệt), ep05 (Lê Lợi, Chi Lăng, Hội thề Đông Quan), ep04 (Tây Sơn, Ngọc Hồi – Đống Đa) → skill 02 **dùng lại các dòng đã kiểm**, chỉ nghiên cứu mới phần còn thiếu (Chi Lăng – Xương Giang chi tiết; quy mô từng trận theo từng nguồn).

## 3. Khán giả của tập này

- **Ai xem:** theo số liệu ep02 — nam 74%, 25–44 tuổi 79%, Việt Nam 97%, **35% xem trên TV** (hợp video dài, xem thư giãn); người đã xem Shorts lịch sử của kênh; người tìm "trận đánh lịch sử Việt Nam", "5 trận đánh lớn".
- **Họ đã biết:** tên các trận từ sách giáo khoa. **Chưa biết:** vì sao từng mưu kế hiệu quả, các trận nối với nhau ra sao, chỗ nào là truyền thuyết, chỗ nào là sử chép.
- **Sau khi xem, họ sẽ:** nhớ 5 trận theo 5 mưu kế; muốn xem tiếp các Short chi tiết từng trận (chuỗi của kênh).

## 4. Thông điệp cốt lõi (1 câu)

> Năm lần đối đầu với phương Bắc, người Việt không thắng bằng quân đông, mà bằng một cách đánh đối phương không ngờ tới — và mỗi lần là một cách khác nhau.

**Các điểm skill 02 PHẢI kiểm chứng (mỗi điểm một dòng trong bảng số liệu, ghi rõ nguồn):**
1. Mỗi trận: thời điểm (năm, tháng âm/dương nếu có), địa điểm hiện nay, chỉ huy hai bên, kết cục (tướng địch tử trận/bị bắt — ai, theo sử nào).
2. Quy mô quân hai bên: con số theo **từng nguồn** (Toàn thư, Khâm định Việt sử thông giám cương mục, sử Trung Quốc: Tống sử, Nguyên sử, Minh sử, Thanh thực lục…) — con số còn tranh cãi thì ghi rõ "sử cũ chép… / nhà nghiên cứu ước…", **không tự chốt**.
3. Bạch Đằng 938 & 1288: cơ chế bãi cọc + thủy triều; dấu tích bãi cọc khảo cổ (Yên Giang, Đồng Má Ngựa, Đồng Vạn Muối — năm phát hiện, cơ quan khảo cổ); Hoằng Tháo tử trận; việc bắt Ô Mã Nhi và số thuyền bị bắt (nguồn).
4. Như Nguyệt: dùng lại các dòng đã kiểm ở ep08 (bài thơ Nam quốc sơn hà — tác giả chưa chắc; không dùng câu "ngồi yên đợi giặc…").
5. Chi Lăng – Xương Giang: Liễu Thăng tử trận ở đâu (gò Mã Yên / ải Chi Lăng), ngày; thành Xương Giang; Thôi Tụ, Hoàng Phúc bị bắt; tác động đến việc Vương Thông xin hòa (nối ep05).
6. Ngọc Hồi – Đống Đa: dùng lại dòng đã kiểm ở ep04 (mốc Tết Kỷ Dậu, đồn Ngọc Hồi, Sầm Nghi Đống, Tôn Sĩ Nghị bỏ chạy); số quân Thanh theo từng nguồn.
7. Mỗi trận một chi tiết "truyền thuyết – sự thật" hoặc "điều ít người biết" có nguồn.
8. Câu nối "Trần Hưng Đạo học lại cách đánh của Ngô Quyền": có sử liệu nói rõ không, hay chỉ là suy luận của nhà nghiên cứu.

## 5. Phong cách

- **Giọng điệu:** hùng tráng, nhịp nhanh, rõ ràng; giữ chất "vì sao" và chút dí dỏm của kênh ở phần mưu kế, **không** giễu cợt chết chóc; gọi đối phương trung tính ("quân Tống", "quân Nguyên"), không miệt thị.
- **Phong cách hình ảnh:** STYLE_ANCHOR tranh Đông Hồ 2D phẳng của kênh, khổ **16:9 (1920×1080)**; mỗi trận một tông màu chủ đạo để người xem nhận ra chương mới; bản đồ cách điệu (sông, ải, thành) vẽ không chữ, tên địa danh thêm bằng Remotion.
- **Bảng vai:** dùng lại nhân vật đã duyệt (Ngô Quyền, Trần Hưng Đạo — ep02; Lý Thường Kiệt — ep08; Lê Lợi — ep05; Quang Trung — ep04) → một bảng vai gộp `R3_cast_ep09`. Quân phương Bắc giữ quy ước kênh: **xám thép + tím than**, phân biệt triều đại bằng kiểu mũ.
- **Theme dựng:** default (như ep06); thẻ chương "Trận 1/5 … 5/5" có năm + đối thủ.

## 6. Yêu cầu riêng & ràng buộc

1. Số quân, số thương vong cổ: luôn nói nguồn hoặc "sử cũ chép"; không cộng gộp số của các nguồn khác nhau.
2. Không cảnh máu, không thi thể; chiến trận vẽ tượng trưng (thuyền vỡ, cờ đổ, khói).
3. Không vẽ cờ có hình cụ thể, không chữ trong ảnh AI.
4. Không gán lời thoại hư cấu cho nhân vật; trích dẫn phải có nguồn (Toàn thư, Bình Ngô đại cáo…).
5. Giọng AI + tranh AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp".
6. Mở đầu theo luật 1 giây đầu: chữ hook đọc được ngay khung 0.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** sau trận 3 — nhắc ngắn: mỗi trận có một Short "vì sao" riêng trên kênh.
- **Cuối video:** màn hình kết 10–15 s — mời xem Short của trận người xem thích nhất + đăng ký; câu hỏi bình luận: "Theo bạn, mưu kế nào khó nhất?".
- Gắn video này làm **"Video liên quan"** cho các Short ep02, ep04, ep05, ep08 (theo phân tích số liệu 2026-12-01).

## 8. Câu hỏi mở / điều đang phân vân

- Có nên thay Bạch Đằng 938 bằng **Rạch Gầm – Xoài Mút 1785** (Nguyễn Huệ đánh quân Xiêm) để không lặp sông Bạch Đằng hai lần? → Claude đề xuất **giữ 938**: giữ trọn ý "5 triều đại phương Bắc", và hai trận Bạch Đằng cách ~350 năm chính là sợi chỉ nối của video.
- Thời lượng ~7,5 phút; nếu nội dung có nguồn ít hơn thì hạ, không độn chữ (như ep06).
