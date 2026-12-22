---
ep_id: ep43_rubik_mot_goc_lech
file: 00_input_brief
gate: G0
gate_status: review         # draft | review | approved | changes_requested
approved_by: null           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: null
gate_notes: ""
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc (bản 1 là A; bản 2 viết cốt truyện riêng)
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 26     # rules.md mục 3 (20–65 giây): bản kể thử 103 âm tiết; các Short 25–32 giây của kênh đang khá nhất
sample_url: null            # video mẫu chủ kênh gửi 17/12 (Fh61X4g-68A) chỉ mượn nhịp kể, qua dna_ref
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json # nhịp kể bóc từ chính video mẫu đó khi làm ep42
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Khối Rubik còn đúng một góc lệch, cậu bé xoay ba tiếng vẫn không xong. Xoay kiểu gì Rubik cũng không bao giờ lệch đúng một góc, nên góc ấy có người động vào. Kể kiểu điều tra: ai? Bố làm rơi, lắp vội, lệch một góc rồi huýt sáo. Cậu bé vặn lại một giây là xong, rồi vặn lệch y như cũ đố bố; nửa đêm bố vẫn đang xoay"
main_keyword: "rubik bị bẻ góc"   # phụ: rubik bị lệch 1 góc, rubik bị lật góc, rubik không giải được, cách sửa rubik — G1 kiểm lại cách người Việt tìm
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 5.6        # đọc nhanh như ep42, ep45, ep46: tts_speed 1.2 + audio_sync --tempo 1.25
tts_speed: 1.2              # tốc độ máy đọc (tối đa 1,2); ghép thêm audio_sync --tempo 1.25
publish_date: null          # YYYY-MM-DD — đăng sớm trong lúc Rubik còn nóng (mục 6)
---

# Brief đầu vào — ep43_rubik_mot_goc_lech

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep43_rubik_mot_goc_lech G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> **Bản 2 (2026-12-23)**, viết lại sau khi chủ kênh nói: *"Tôi tải lên rồi, nghiên cứu chủ đề tiếp theo đi"*. Lý do chọn, số liệu và hai phương án khác: `research/2026-12-23_chu-de-tiep-theo.md`.
> Bản 1 (17/12) theo ý: *"https://www.youtube.com/shorts/Fh61X4g-68A — Xem thử video này và làm 1 video tương tự nhé"*, rồi tạm dừng vì *"làm ep42 mẹo nhớ trước đi"*. Khung "bố hứa thưởng" của video mẫu đó đã dùng ở ep42, nên bản 2 kể bằng cốt truyện khác.

## 0. Cần biết trước khi duyệt

- **Câu chuyện trong ~26 giây:** khối Rubik còn đúng một góc lệch, cậu bé xoay ba tiếng không xong, anh trai chê quên công thức. Thật ra không phải tại cậu: xoay kiểu gì Rubik cũng không bao giờ lệch đúng một góc, nên góc ấy có người động vào. Thủ phạm là bố: làm rơi, lắp vội, rồi huýt sáo như không có gì. Cậu bé vặn lại một giây là xong, rồi vặn lệch y như cũ và đố bố. Nửa đêm bố vẫn đang xoay.
- **Vì sao đáng làm:**
  - Trong các đề tài đã so, kênh dưới 1.000 người đăng ký làm Rubik dễ lên nhất: 28% Short đạt từ 10 nghìn lượt (cờ ca-rô 10%, Củ Chi 8%, con voi và sợi dây 0%).
  - Ba video "bẻ góc" nhiều lượt nhất bốn tháng qua: 8,78 · 8,70 · 5,85 triệu.
  - Đăng xong thì gắn về video dài "Giải Rubik 3x3" (ep32), video mạnh nhất của kênh: 23.082 lượt, 754 giờ xem sau 6,5 ngày.
- **Khác ba video triệu lượt kia ở đâu** (đã đọc lời thật của cả ba): họ kể **màn gài bẫy**, từ phía người bẻ góc, không ai nói vì sao không giải được. Tập này kể từ phía **người đang kẹt**, theo kiểu điều tra, có lý do rõ ràng.
- **Điều đúng sự thật, đã kiểm:**
  - Máy xoay ngẫu nhiên 5 triệu lượt: 0 lần ra trạng thái đúng một góc lệch (khớp hồ sơ ep32, dữ kiện F8).
  - Lệch 2 góc thì chỉ một nửa số trường hợp xoay được; 3 góc thì một phần tư. Dùng để trả lời bình luận.
  - Khối rơi bung ra rồi lắp sai là một nguyên nhân có thật; cách sửa là vặn góc ấy về, khối cứng thì cạy ra lắp lại (SpeedCubing.org, Ruwix).
- **Bố không phải kẻ trêu ác:** nếu bố cố ý bẻ góc thì bố phải biết mẹo, không thể xoay tới nửa đêm. Bố lỡ tay, lắp vội nên không biết. Nhiều bố mẹ sẽ thấy mình trong đó.
- **Điểm yếu so với mục tiêu 100.000 lượt (nói thẳng):**
  1. Trong 53 Short Rubik của kênh dưới 1.000 người đăng ký, chỉ 2 video qua 100 nghìn; mức ở giữa khoảng 3 nghìn. Riêng góc "bẻ góc" mới có 5 video: cao nhất 37.831 lượt, ba video chỉ khoảng 1 nghìn.
  2. Các video triệu lượt đều quay tay người thật; mình vẽ.
  3. Rubik đang đông và có thể nguội; video 2x2 (ep44) của kênh mới 618 lượt.
  4. Đây là Short thứ tư có gia đình chibi (sau ep42, ep45, ep46).
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Rubik, như ep32, ep44 |
| `rules.md` 8.1.1: câu 1 có người trao, phần thưởng, thử thách | Không có phần thưởng hay cá cược. Câu 1 là chuyện vừa hỏng, theo 6.4.1. Lý do: ep42, ep45, ep46 đều đã dùng khung thưởng, cá cược |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** cốt truyện, lời, hình của mình. Mượn nhịp kể nhanh của DNA (`dna_ref`); không dùng lời, hình, nhạc của video nào.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Vì sao có khối Rubik chỉ còn đúng một góc mà xoay mãi không xong?
- **Góc tiếp cận riêng:** một vụ điều tra trong nhà. Người xem tưởng cậu bé kém, hóa ra khối bị lỗi; người xem được đoán thủ phạm trước khi lộ mặt.
- **Điểm neo:** ai chơi Rubik cũng từng gặp cảnh "chỉ còn một góc nữa thôi"; nhà nào cũng có người làm hỏng đồ rồi im lặng.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Khối Rubik còn đúng một góc, cậu bé xoay ba tiếng vẫn không xong."*
- **Câu 2 — sự việc đi tiếp:** *"Làm lại từ đầu. Vẫn lệch đúng một góc."*
- **Câu đáng kể lại** (6.5): *"Rubik lệch đúng một góc, xoay cả đời cũng không xong."*
- **Ai gửi cho ai** (8.3.1): con gửi bố; bố mẹ gửi đứa con đang kẹt Rubik; bạn gửi đứa bạn hay bẻ góc trêu mình.
- **Điều mới đem thử** (7.4): kể kiểu điều tra, người xem đoán thủ phạm.

### Bản kể thử

103 âm tiết (máy đếm): khoảng 18–19 giây lời ở 5,6 âm tiết/giây, cộng chỗ ngừng khoảng 24–26 giây. G2 viết lại cho đúng nhịp đọc.

| Thời gian | Lời kể | Hình ảnh |
|---|---|---|
| 0–3 s | Khối Rubik còn đúng một góc, cậu bé xoay ba tiếng vẫn không xong. | Khung 0: khối Rubik to giữa màn hình, đúng một góc lệch màu, viền sáng đỏ; cậu bé phờ phạc phía sau; chữ nhỏ "Chuyện minh họa" |
| 3–5 s | Làm lại từ đầu. Vẫn lệch đúng một góc. | Tua nhanh: xáo tung, giải lại, góc ấy vẫn lệch; dấu đóng "VẪN LỆCH" |
| 5–7 s | Anh trai cười: quên công thức rồi chứ gì. | Anh trai khoanh tay cười |
| 7–10 s | Không. Xoay kiểu gì, Rubik cũng không bao giờ lệch đúng một góc. | Khối xoay vù vù, bộ đếm chạy: "5.000.000 lượt xoay thử · lệch đúng một góc: 0 lần" (số máy đếm thật) |
| 10–12 s | Góc này có người bẻ. Ai? | Cậu bé soi kính lúp; ba nghi phạm đứng một hàng: anh trai, bố, con mèo. Ngừng một nhịp cho người xem đoán |
| 12–15 s | Bố huýt sáo. Sáng nay bố làm rơi, lắp vội. | Bố huýt sáo nhìn lên trần; hồi tưởng: khối rơi, một góc bật ra, bố nhét đại vào rồi rón rén đi |
| 15–17 s | Cậu vặn góc ấy về. Một giây, xong. | Cận cảnh góc quay một phần ba vòng, cả khối sáng lên; chữ nhỏ "Khối cứng: cạy góc ra, lắp lại" |
| 17–20 s | Rồi vặn lệch lại y như cũ: Đố bố giải được! | Cậu bé cười tinh quái, chìa khối cho bố |
| 20–22 s | Nửa đêm, bố vẫn đang xoay. | Đồng hồ chỉ nửa đêm, bố quầng mắt, mèo ngủ (giữ ≥ 2 giây, nổi nhất về hình và tiếng) |
| 22–24,5 s | Rubik lệch đúng một góc, xoay cả đời cũng không xong. | Cận khối trong tay bố, góc lệch viền sáng đỏ |
| 24,5–26 s | Khối của bạn kẹt mấy góc? | Khối to giữa màn hình y như khung 0 (nối vòng về đầu) |

## 3. Khán giả của tập này

- **Ai xem:** người đang tập chơi Rubik (khán giả ep32 tìm "cách giải rubik 3x3"), và bố mẹ 25–44 tuổi có con chơi Rubik (nhóm xem Short của kênh nhiều nhất).
- **Họ đã biết gì:** biết khối Rubik, có thể nghe "bẻ góc là không giải được", nhưng ít người biết vì sao hay cách nhận ra.
- **Sau khi xem, họ sẽ:** lấy khối ở nhà ra kiểm, biết cách sửa trong một giây, gửi cho người trong nhà.

## 4. Thông điệp cốt lõi (1 câu)

> Rubik lệch đúng một góc thì không phải tại bạn: góc ấy bị bẻ hoặc lắp sai, vặn lại là xong.

## 5. Phong cách

- **Giọng điệu:** nhanh, hồi hộp như điều tra; ngừng một nhịp ở "Ai?"; tỉnh bơ ở "Bố huýt sáo".
- **Hình:** khối Rubik dựng bằng mã (khuôn của ep32, đã có vặn lệch góc và cạy góc ra lắp lại); gia đình chibi và phòng khách dùng lại từ ep42, ep45, ep46.
- **Cần vẽ mới bằng Codex sau G3:** cậu bé cầm khối phờ phạc, soi kính lúp, cười tinh quái; bố huýt sáo, nhét góc vội, quầng mắt lúc nửa đêm; con mèo (hai tư thế). Con mèo là ý thêm của Claude cho vui và hợp tên kênh, bỏ được.
- **Giọng đọc:** Tony Hoang, đọc nhanh như ep42, ep45, ep46.
- **Âm thanh:** tiếng xoay lạch cạch, dấu đóng "cộp", tiếng huýt sáo của bố, tiếng "tách" khi góc về chỗ, đồng hồ tích tắc lúc nửa đêm; nhạc rón rén kiểu thám tử.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa. Đo thêm thích, bình luận, chia sẻ trên 1.000 lượt xem ở mốc 48 giờ, và số lượt chuyển sang ep32.
- **Đúng sự thật:** chuyện gia đình là minh họa hư cấu; mọi điều nói về khối Rubik là thật.
- **Không chép:** lời, hình, nhạc, câu cửa miệng của các video đã đọc (máy dò trùng từ 8 âm tiết).
- **Lúc đăng:** nên đăng sớm, chen trước các Short đang chờ mà không gắn ngày, vì Rubik đang nóng. Không cùng ngày với Short khác (ep37 đã hẹn 27/12).

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Lệch đúng một góc thì không chuỗi xoay nào giải được | ep32 F8 + máy đếm 5 triệu lượt; dẫn thêm nguồn ngoài |
| Khối rơi có bật góc ra không, lắp vội có dễ lệch không; vặn tại chỗ được với loại khối nào | Hướng dẫn của hãng hoặc trang chuyên Rubik |
| Lệch 2 góc: một nửa; 3 góc: một phần tư | Máy đếm; dùng ở bình luận và mô tả |
| Luật thi đấu WCA cho vặn lại một góc (5b3c) | Bản 1/4/2026, đọc lại nguyên văn |
| Lời của 2–3 video cùng góc còn lại (rB0dmT5CM-Y, dp8y16r3MOQ, CcDCFaSEVTw) | YouTube tạm chặn khi tra ở G0, G1 đọc tiếp |
| Người Việt tìm bằng chữ gì: "bẻ góc", "lật góc", "lệch góc" | Cho tiêu đề và từ khóa G5 |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** "Khối của bạn kẹt mấy góc?" (8.2.4, trả lời bằng một con số). Bình luận ghim (7.5, hai phe đều có lý): "Rubik bị bẻ góc: vặn lại bằng tay là sửa lỗi hay ăn gian? 👇"
- **Video liên quan:** ep32 (Cách giải Rubik 3x3 cho người mới).

## 8. Câu hỏi mở

- Con mèo trong hàng nghi phạm: giữ hay bỏ (mặc định giữ).
- Số "5 triệu lượt xoay thử" hiện bằng chữ trên hình, không đọc thành lời (mặc định).
