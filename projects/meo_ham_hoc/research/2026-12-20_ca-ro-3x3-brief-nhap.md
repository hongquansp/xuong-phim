---
file: research
project_id: meo_ham_hoc
updated: 2026-12-20
author: Claude (claude-opus-5-5)
---

> **Bản nháp brief chưa duyệt**, lưu lại để dùng sau. Chủ kênh đổi tập ep46 sang chủ đề "ôn thi: tự hỏi mình" ngày 2026-12-20 trước khi duyệt G0. Mọi số liệu về ván cờ dưới đây do máy đếm (Node.js, 2026-12-20); khi làm lại phải qua G1 như tập mới.

# Brief đầu vào — ep46_co_ca_ro_khong_thua

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep46_co_ca_ro_khong_thua G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-20: *"Làm về chơi cờ không thể thua đi"*, ứng với chủ đề #9 trong `research/2026-12-20_20-chu-de-moi-tu-kenh-nuoc-ngoai.md` (cờ ca-rô 3 ô: không bao giờ thua).

## 0. Cần biết trước khi duyệt

- **Đây là ca-rô 3×3 (bàn 9 ô, ba quân thẳng hàng là thắng), không phải ca-rô bàn lớn năm quân** mà học sinh Việt Nam hay chơi trên giấy ô ly. Bàn lớn không có mẹo "không thể thua". Vì chữ "ca-rô" dễ hiểu nhầm, khung 0 phải thấy ngay bàn 9 ô và chữ nhỏ "ca-rô 3×3"; tiêu đề ở G5 cũng ghi "3x3".
- **Một trò, kể thành chuyện ~30 giây:** anh trai thắng mãi, cá với em: mười ván không thua thì anh nhường ti vi cả tuần. Bố chỉ mẹo, cậu bé hòa liền mười ván. Cuối cùng cậu dùng chính bẫy của anh để thắng bố.
- **Máy đã chơi thử cả 255.168 ván có thể có** (Claude tính bằng Node.js, 2026-12-20). G1 kiểm lại và tìm nguồn:
  - Hai người cùng chơi đúng thì **ván nào cũng hòa**.
  - Người đi trước đánh **góc**: người đi sau chỉ có **một** nước không thua là đánh **giữa**. Bảy nước còn lại (4 cạnh, 3 góc) đều thua chắc.
  - Đi trước góc, đi sau giữa, người đi trước đánh **góc đối diện**: người đi sau phải đánh **cạnh**; đánh góc là thua. Đánh cạnh rồi chỉ cần thắng được thì thắng, không thì chặn: thử hết 28 cách đi tiếp, không thua ván nào.
  - Đi trước góc mà người đi sau đánh cạnh thì người đi trước **thắng chắc** (dùng cho cú lật với bố).
  - Trong 255.168 ván: người đi trước thắng 131.184, người đi sau thắng 77.904, hòa 46.080.
- **Không nói quá:** hai nước trên chỉ là mẹo chống **kiểu mở góc** của anh trai. Muốn không bao giờ thua với **mọi** cách mở, cần thêm vài luật nữa (chặn ô "bẫy đôi"…). Máy thử bản 5 luật đầu tiên vẫn còn 1 ván thua trong 457 nên G1 sẽ tìm bộ luật ngắn nhất mà đúng tuyệt đối. Bộ luật đầy đủ để ở mô tả video. Lời đọc chỉ nói điều máy đã kiểm đúng.
- **Theo `rules.md` mục 8** (bài học ep42):
  - Giữ: câu 1 có người trao (anh trai), phần thưởng (nhường ti vi cả tuần), thử thách đo được (mười ván không thua); thua sớm trước giây 10, có chữ chốt; đọc nhanh; chữ "Chuyện minh họa".
  - Giữ điều đã thử ở ep45: người xem cùng chơi (bàn cờ to, từng nước hiện rõ để dừng hình đoán nước tiếp), câu cuối trả lời bằng một con số, khung cuối nối về khung đầu.
  - **Điều mới đem thử** (8.2.3, 8.2.5): **cú lật ở 20% cuối, người lớn thua.** Bố chê "trò trẻ con", vào chơi, bị cậu bé dùng ngược bẫy góc của anh, thua trong ba nước.
- **Hình:** dùng lại gia đình chibi của ep42, ep45 (bố, cậu bé, anh trai) và nền phòng khách P03. Bàn cờ, dấu X/O, vạch thắng, bảng đếm ván dựng bằng mã (khuôn dựng có thể cần thêm một mục "bàn ca-rô" vào `AnimMath`, skill 05). Vẽ mới bằng Codex sau G3: khoảng 1 tờ tư thế anh trai (đắc ý cầm điều khiển ti vi, cáu, nộp điều khiển) và vài tư thế cậu bé, bố còn thiếu.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-20, ghi trong danh sách 20 chủ đề):
  - Mẹo không thua ca-rô 3×3: Pink Pencil **37,3 triệu**, NVTHD **23,3 triệu**.
  - Tiếng Việt: chưa thấy video nào về mẹo này. G1 tra lại.
- **Điểm yếu so với mục tiêu 100.000 lượt (nói thẳng):**
  1. Nhiều người đã biết ca-rô 3×3 "đánh đúng thì hòa", dễ có bình luận "biết rồi". Bù lại, ít ai biết đúng nước "anh góc thì em giữa, anh góc đối thì em cạnh".
  2. Người Việt quen ca-rô bàn lớn hơn bàn 3×3. Một số người sẽ tưởng là bàn lớn rồi lướt đi.
  3. Mẹo đủ cho mọi cách mở dài hơn mẹo 1089. Video chỉ giữ hai nước chính, phần còn lại đưa vào mô tả.
  4. ep45 chưa đăng: hai Short liền nhau cùng khung "gia đình cá cược". Nếu người xem chán khung này thì sẽ khó tách nguyên nhân.
  - Bù lại: hai video nước ngoài cùng đề tài trên 20 triệu lượt (gấp nhiều lần 1089); người xem tự chơi được ngay với bạn; câu "ván nào cũng hòa" là câu đáng kể lại sẵn có.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Trò chơi trí tuệ, như ep41, ep42, ep45 |

Các điểm khác đều theo luật kênh: câu 1 là lời cá cược (`rules.md` 8.1.1), câu cuối hỏi người xem bằng một con số (8.2.4), nhân vật chibi (mục 1), một giọng kể (mục 4).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Mượn nhịp kể nhanh của DNA ep42 (`dna_ref`).

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Có cách nào chơi cờ ca-rô 3×3 mà không bao giờ thua không?
- **Góc tiếp cận riêng:** video nước ngoài vẽ bàn cờ rồi giảng. Tập này kể thành **một ván cá cược giữa hai anh em**, phần thưởng là cái điều khiển ti vi; người xem đoán nước trước khi cậu bé đi.
- **Điểm neo:** ai cũng từng bị đứa bạn giỏi hơn thắng mãi một trò quen.
- **Câu 1 — ai/cái gì + phần thưởng + thử thách** (8.1.1): *"Anh trai cá: mười ván ca-rô không thua ván nào thì anh nhường ti vi cả tuần."*
- **Câu 2 — sự việc đi tiếp:** *"Ván đầu, anh đánh góc, cậu đánh cạnh. Ba nước sau, thua."*
- **Câu đáng kể lại** (6.5): *"Cờ ca-rô ba ô, hai người cùng chơi đúng thì ván nào cũng hòa."*
- **Ai gửi cho ai** (8.3.1): học sinh đố bạn cùng lớp, em gửi anh chị (đúng vai trong video), bố mẹ chơi với con.

### Bản kể thử

G2 viết lại cho đúng nhịp đọc. Bản này 110 âm tiết (máy đếm), khoảng 20 giây lời ở 5,6 âm tiết/giây. Máy kiểm: sau "góc – cạnh", người đi trước cần đúng 3 nước nữa (kể cả nước thắng) nên "ba nước sau, thua" là đúng. Cộng các chỗ giữ hình cho người xem nhìn bàn cờ, tổng khoảng 30 giây.

> Anh trai cá: mười ván ca-rô không thua ván nào thì anh nhường ti vi cả tuần.
>
> Ván đầu: anh đánh góc, cậu đánh cạnh. Ba nước sau, thua.
>
> Bố ghé tai: anh đánh góc thì con đánh giữa.
>
> Anh đánh góc đối diện. Cậu đánh cạnh, không đánh góc, rồi cứ thế chặn.
>
> Hòa. Hòa. Hòa. Mười ván, không thua ván nào. Anh nộp điều khiển.
>
> Bố cười: trò trẻ con. Cậu đi trước, đánh góc. Bố đánh cạnh. Ba nước, bố thua.
>
> Cờ ca-rô ba ô, hai người cùng chơi đúng thì ván nào cũng hòa.
>
> Còn bạn, chơi mười ván với bạn: thua mấy ván?

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Lời cá cược | Khung 0: bàn ca-rô 9 ô trên bàn trà, ván vừa thua (vạch đỏ ba quân X của anh), bảng đếm "Anh 20 – Em 0"; anh trai đắc ý giơ điều khiển ti vi, cậu bé ôm đầu; chữ nhỏ "ca-rô 3×3", "Chuyện minh họa" |
| Thua ván đầu (3–8 s) | Anh góc, em cạnh → bẫy đôi → thua | Từng nước hiện to; hai đường thắng của anh sáng cùng lúc (bẫy đôi), cậu chỉ chặn được một; chữ THUA |
| Mẹo (8–14 s) | "Anh góc thì con giữa"; "anh góc đối thì con cạnh" | Ô giữa sáng lên khi bố ghé tai. **Hình kỳ quặc gần gũi** (8.1.4) do G2 chọn, ví dụ bố úp cái bát vào ô giữa như "chiếm nhà"; bảy ô còn lại đỏ lên chữ "thua chắc" |
| Hòa liền (14–19 s) | Hòa, hòa, hòa… mười ván | Mười bàn cờ nhỏ hòa xếp chồng, bảng đếm nhảy tới "10 ván: 0 thua"; anh trai cáu, nộp điều khiển (≥ 2 giây, nổi nhất về hình và tiếng — `rules.md` mục 0) |
| Cú lật (19–24 s) | Bố vào chơi, thua trong ba nước | Cậu đi trước, đánh góc; bố đánh cạnh; bẫy đôi sáng hai đường; bố há hốc (dùng lại tư thế bố của ep45) |
| Câu đáng kể lại (24–28 s) | Chơi đúng thì ván nào cũng hòa | Bàn cờ hòa lớn giữa khung, con số 255.168 ván nhỏ ở góc nếu G1 cho phép |
| Câu cuối (28–30 s) | "Thua mấy ván?" | Khung cuối quay về bàn 9 ô trống trên bàn trà, giống khung đầu để xem lại |

## 3. Khán giả của tập này

- **Ai xem:** học sinh 10–18 tuổi; bố mẹ chơi với con. Nhóm xem nhiều nhất của ep42 là nam 35–44 tuổi (`research/2026-12-20_bai-hoc-ep42-meo-nho.md`).
- **Họ đã biết gì:** luật ca-rô 3×3. Chưa biết nước nào là thua chắc.
- **Sau khi xem, họ sẽ:** chơi thử với bạn hoặc anh chị ngay, ghi số ván thua vào bình luận, gửi video cho người hay thắng mình.

## 4. Thông điệp cốt lõi (1 câu)

> Ca-rô 3×3: anh đánh góc thì em đánh giữa; hai người cùng chơi đúng thì ván nào cũng hòa.

## 5. Phong cách

- **Giọng điệu:** vui, nhanh, hơi tinh nghịch; ngừng một nhịp trước nước đi quyết định.
- **Hình:** chibi 2D trong cảnh 3D (`rules.md` mục 1), dùng lại tờ nhân vật ep42, ep45. Bàn cờ, X/O, vạch thắng, bảng đếm dựng bằng mã, không để AI vẽ bàn cờ.
- **Giọng đọc:** Tony Hoang, đọc nhanh như ep42, ep45.
- **Âm thanh:** tiếng bút gạch X/O mỗi nước, tiếng "tách" khi vạch thắng kẻ qua, "ting" mỗi ván hòa, tiếng anh trai càu nhàu, tiếng "hả?" của bố (dùng lại ep45). Nhạc vui nhẹ, dùng lại nhạc của ep42, ep45.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Đo thêm thích, bình luận, chia sẻ trên 1.000 lượt xem ở mốc 48 giờ (`rules.md` 8.4); so với ep42 (3,2 · 0,03 · 0) và ep45. Là mục tiêu để làm, không phải lời hứa.
- **Đúng sự thật:** gia đình là chuyện minh họa hư cấu. Mọi nước đi trên hình là nước máy đã kiểm (không vẽ ván "minh họa" sai luật).
- **Lúc đăng:** theo `rules.md` 6.2: kênh dưới ~50 lượt/giờ trong 3 giờ liền; không cùng ngày với Short khác, kể cả ep45.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Ca-rô 3×3 chơi đúng thì hòa; 255.168 ván (131.184 / 77.904 / 46.080) | Máy đã đếm; G1 tìm nguồn ghi cùng số |
| Anh góc → chỉ đánh giữa là không thua; anh góc đối → phải đánh cạnh | Máy đã kiểm; G1 tìm nguồn và vẽ đúng các ván mẫu |
| Bộ luật ngắn nhất để không bao giờ thua với mọi cách mở | Máy thử từng bộ luật cho tới khi thua 0 ván; ghi vào mô tả |
| Ván mẫu "đi trước góc, đối thủ cạnh → thắng trong ba nước" | Chọn chuỗi nước dễ nhìn nhất cho cú lật |
| Lời thật của 2 video nước ngoài (Pink Pencil, NVTHD) | `rules.md` 7.1 — họ mở bằng gì, ta khác ở đâu |
| Người Việt tìm mẹo này bằng chữ gì ("caro 3x3", "tic tac toe"…) | Cho từ khóa và tiêu đề G5 |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** câu hỏi "thua mấy ván?" (8.2.4). Bình luận ghim (`rules.md` 7.5, hai phe đều có lý): ví dụ "Biết mẹo rồi thì chơi ca-rô 3×3 còn vui nữa không? 👇" (G5 chốt).
- **Video liên quan:** ep45 (số 1089, cùng gia đình) khi đã đăng, hoặc ep42.

## 8. Câu hỏi mở

- **Phần thưởng:** "anh nhường ti vi cả tuần" (cái điều khiển dễ vẽ, dễ hiểu). Anh/chị muốn phần thưởng khác thì nói, G2 đổi.
- **Cú lật với bố:** mặc định làm, vì đây là điều mới của tập này theo `rules.md` 8.2.5. Muốn giữ đúng một trò, không có bố, thì G2 bỏ.
- **Hình kỳ quặc cho mẹo** (8.1.4): G2 chọn, ví dụ cái bát úp vào ô giữa. Nếu thấy rối, giữ bàn cờ sạch, chỉ cho ô giữa sáng lên.
