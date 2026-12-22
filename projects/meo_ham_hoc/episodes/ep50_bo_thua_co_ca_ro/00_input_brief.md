---
ep_id: ep50_bo_thua_co_ca_ro
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Claude (chủ kênh ủy quyền)" # STUDIO_RULES.md mục 4.2 — chủ kênh chọn đề tài và cốt truyện bằng lời, AI duyệt phần chi tiết
approved_at: 2026-12-23
gate_notes: "Chủ kênh chọn đề tài + cốt truyện (nguyên văn ở uy_quyen). AI tự duyệt phần chi tiết sau khi kiểm: đủ mode/format/topic/thời lượng, không còn ô trống; bốn điều nói về ván cờ đã cho máy tính hết mọi ván (assets/_cong_cu/tinh_co.mjs); câu 1 và câu 2 đúng rules.md 6.4; bản kể thử giữ nguyên cốt truyện chủ kênh nêu. AI tự quyết: bối cảnh tối mất điện, manh mối 'bảy ván đánh đủ bảy ô thua', câu hỏi cuối cho người xem, thời lượng ~28 giây. Sửa cùng ngày theo AI soát: mục 7.4 chỉ ghi một điều mới (duyệt lại, không đổi gì khác)."
uy_quyen: "G0–G5, riêng tập này. Chủ kênh 2026-12-23: \"Cờ ca-rô: bố thua con gái bảy ván liền. Hóa ra bố biết mẹo từ đầu, nhưng bố có thua thì con mới rủ chơi tiếp. Làm phần này nhé. Cấp quyền duyệt Full cho bạn. Không cần chờ tôi duyệt, cứ làm 1 mạch đến bản cuối cùng luôn. Nếu cần sửa luật trước khi làm. Cho phép AI tự duyệt khi tôi muốn\""
created: 2026-12-23
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 28     # rules.md mục 3 (20–65 giây): một chuyện nhỏ, một cú lật; các Short 25–32 giây của kênh đang khá nhất
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json # mượn nhịp kể nhanh của ep42 cho nửa đầu; nửa sau chậm lại
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Bố thua con gái bảy ván cờ ca-rô 3x3 liền: ván nào con bé cũng đi trước, đánh vào góc. Trong tám ô để đáp có bảy ô là thua, chỉ ô giữa cứu được. Bảy ván bố đánh đủ bảy ô thua; ván thứ tám, hết ô để thua, bố đành đánh vào giữa và hòa. Hóa ra bố biết mẹo từ ván đầu: bố có thua thì con mới rủ chơi tiếp"
main_keyword: "cờ caro 3x3"   # phụ: mẹo chơi cờ caro, cách đánh cờ caro không thua, cờ ca rô 9 ô, tic tac toe — G1 kiểm lại cách người Việt tìm
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 5.4        # nửa đầu đọc nhanh như ep42, ep45, ep46; ba câu cuối chậm lại cho ấm
tts_speed: 1.2              # tốc độ máy đọc (tối đa 1,2); ghép thêm audio_sync --tempo
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep50_bo_thua_co_ca_ro

> **Ý của chủ kênh 2026-12-23** (chọn phương án 2 trong `research/2026-12-23_chu-de-tiep-theo.md`): *"Cờ ca-rô: bố thua con gái bảy ván liền. Hóa ra bố biết mẹo từ đầu, nhưng bố có thua thì con mới rủ chơi tiếp. Làm phần này nhé."*
> **AI tự duyệt cả tập** theo ủy quyền của chủ kênh (`uy_quyen` ở trên, `STUDIO_RULES.md` mục 4.2). Chủ kênh trả về chốt nào thì làm lại từ chốt đó.

## 0. Tóm tắt

- **Câu chuyện:** bố thua con gái bảy ván cờ ca-rô 3x3 liền. Con bé luôn đi trước, đánh vào góc. Người xem được đố: tám ô để đáp, bảy ô là thua, ô nào cứu được bố? Ván thứ tám bố đánh vào giữa, hòa. Con bé tròn mắt: "Bố biết từ bao giờ?" "Từ ván đầu tiên. Bố có thua, thì con mới rủ bố chơi tiếp chứ."
- **Khoảnh khắc mạnh nhất:** câu trả lời của bố. Hình, nhạc, khoảng lặng dồn cho câu này.
- **Manh mối công bằng:** máy tính ra người đi trước mở góc thì có **đúng bảy** ô đáp là thua. Bố thua bảy ván vì đã lần lượt đánh đủ bảy ô thua, chừa đúng ô cứu được. Đi bừa thì hơn 400 lần mới gặp một lần như thế, nên người xem lại sẽ thấy: bố cố tình.
- **Vì sao người ta sẽ gửi:** người lớn xem xong chợt nhớ hồi bé mình cũng "thắng" bố suốt. Con gái gửi bố, bố gửi con, vợ gửi chồng.
- **Bằng chứng có người xem:** năm video tiếng Việt về mẹo cờ ca-rô đạt 1,5–3,6 triệu lượt trong nửa năm qua; một kênh 847 người đăng ký được 1,15 triệu.
- **Điểm yếu (nói thẳng):**
  1. Kênh nhỏ làm mẹo cờ ca-rô thường chỉ vài trăm lượt. Mình khác họ ở câu chuyện, không ở mẹo.
  2. Người Việt quen ca-rô bàn lớn năm quân. Khung đầu phải thấy ngay bàn 9 ô.
  3. Chuyện ấm, ít kịch tính; hai giây đầu phải có chữ số "7–0" thật to.
- **Lệch luật kênh** (chủ kênh chọn đề tài nên đã chấp nhận, chỉ cho tập này):

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Trò chơi và chuyện gia đình, như ep42, ep45, ep46 |
| `rules.md` 8.1.1: câu 1 có người trao, phần thưởng, thử thách | Không có phần thưởng. Câu 1 là người cụ thể và chuyện vừa hỏng (6.4.1) |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Mượn nhịp kể nhanh của DNA ep42 cho nửa đầu.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Đối thủ đánh trước vào góc, mình phải đáp ô nào để không thua? Và vì sao bố lại thua bảy ván liền?
- **Góc tiếp cận riêng:** các video khác dạy cách thắng. Tập này kể về một người **cố tình thua**.
- **Điểm neo:** ai cũng từng kẻ bàn cờ ca-rô lên giấy; ai cũng từng "thắng" bố mẹ hồi bé.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Bố thua con gái bảy ván cờ ca-rô liền."* (10 âm tiết)
- **Câu 2 — sự việc đi tiếp:** *"Ván nào con bé cũng đi trước, đánh vào góc."* (10 âm tiết)
- **Câu đáng kể lại** (6.5): *"Bố có thua, thì con mới rủ bố chơi tiếp chứ."*
- **Ai gửi cho ai** (8.3.1): con đã lớn gửi bố; bố gửi con gái; vợ gửi chồng.
- **Điều mới đem thử** (7.4): kết bằng tình cảm thay cho thắng thua.

### Bản kể thử (97 âm tiết; G2 viết lại cho đúng nhịp đọc)

| Thời gian | Lời kể | Hình ảnh |
|---|---|---|
| 0–2 s | Bố thua con gái bảy ván cờ ca-rô liền. | Khung 0: bàn cờ 9 ô to trên giấy, con bé giơ hai tay, bố ôm đầu; số "BỐ 0 – 7 CON" |
| 2–4 s | Ván nào con bé cũng đi trước, đánh vào góc. | Cận bàn cờ: dấu X vẽ vào góc |
| 4–6,5 s | Bố đáp ô này, thua. Ô này, lại thua. | Bảy ván lướt nhanh, mỗi ván một ô khác, đóng dấu ✗; ván nào bút của bố cũng lướt qua ô giữa rồi mới đánh ô khác |
| 6,5–8,5 s | Con bé cười khanh khách: Ván nữa đi bố! | Con bé cười, chìa bút cho bố |
| 8,5–10 s | Tám ô để đáp, bảy ô là thua. | Một bàn cờ: X ở góc, bảy ô có dấu ✗ đỏ |
| 10–12,5 s | Đố bạn: ô nào cứu được bố? | Ô giữa nhấp nháy dấu "?", ngừng hơn một giây |
| 12,5–16 s | Ván thứ tám, hết ô để thua, bố đành đánh vào giữa. Hòa. | Bố đánh O vào giữa; ván cờ kín bàn, chữ "HÒA" |
| 16–18 s | Con bé tròn mắt: Bố biết từ bao giờ? | Con bé tròn mắt nhìn tờ giấy rồi nhìn bố |
| 18–19,5 s | Từ ván đầu tiên. | Cận mặt bố cười hiền dưới ánh đèn; nhạc đổi |
| 19,5–23,5 s | Bố có thua, thì con mới rủ bố chơi tiếp chứ. | Con bé ôm bố (giữ ≥ 2 giây, đẹp nhất phim) |
| 23,5–26 s | Hồi bé, bạn thắng bố mấy ván? | Tờ giấy ngả vàng như giấy cũ, còn nguyên "CON 7 – 0 BỐ"; nối về khung đầu |

## 3. Khán giả của tập này

- **Ai xem:** bố mẹ và người đã đi làm 25–44 tuổi (nhóm xem Short của kênh nhiều nhất, 71%), học sinh thích mẹo chơi cờ.
- **Họ đã biết gì:** biết chơi, biết "đi trước dễ thắng"; ít người biết mở góc thì đối thủ chỉ có một ô đáp đúng.
- **Sau khi xem, họ sẽ:** gửi cho bố hoặc cho con, kể số ván hồi bé trong bình luận, rủ người nhà chơi thử.

## 4. Thông điệp cốt lõi (1 câu)

> Hồi bé mình thắng bố suốt, vì bố muốn được chơi với mình lâu hơn.

## 5. Phong cách

- **Giọng điệu:** nửa đầu nhanh, tinh nghịch; từ "Từ ván đầu tiên" chậm lại, ấm, không sướt mướt.
- **Hình:** chibi 2D trong cảnh 3D (`rules.md` mục 1). Bối cảnh: tối mất điện, bàn gỗ thấp, đèn dầu, tờ giấy kẻ bàn cờ. Bàn cờ, dấu X, O, ✗, tỉ số dựng bằng mã như nét bút trên giấy.
- **Giọng đọc:** Tony Hoang, một người kể (`rules.md` mục 4).
- **Âm thanh:** tiếng bút chì, tiếng dấu ✗, tiếng con bé cười, tiếng dế đêm; nhạc tinh nghịch rồi chuyển sang piano ấm.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa. Đo thêm chia sẻ và bình luận trên 1.000 lượt xem ở mốc 48 giờ.
- **Đúng sự thật:** hai bố con là chuyện minh họa hư cấu, hiện chữ "Chuyện minh họa". Mọi điều nói về ván cờ do máy tính hết mọi ván. Phải thấy rõ là bàn 3x3.
- **Không chép** lời của video cùng đề tài (máy dò trùng từ 8 âm tiết).
- **"Dành cho trẻ em": Không.** Viết cho người lớn và học sinh lớn; chủ kênh xác nhận khi tải lên.
- **Lúc đăng:** không cùng ngày với Short khác (ep37 đã hẹn 27/12); xếp vào hàng chờ sau ep45.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Mở góc: 8 ô đáp, 7 ô thua, chỉ ô giữa không thua | Máy tính + nguồn ngoài |
| Hai bên chơi đúng thì hòa | Máy tính + nguồn ngoài |
| Bảy ván mẫu trong phim đều là thắng cưỡng bức thật | Máy tính, vẽ đúng từng nước |
| Sau khi đáp giữa còn phải đi tiếp thế nào | Cho mô tả: góc đối diện thì đáp cạnh |
| Bố mẹ nhường con khi chơi: bao nhiêu người, chuyên gia nói gì | Cho mô tả và bình luận ghim |
| Lời thật của ít nhất 3 video cùng đề tài | `rules.md` 7.1 |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** "Hồi bé, bạn thắng bố mấy ván?" (8.2.4, trả lời bằng một con số). Bình luận ghim (7.5, hai phe đều có lý): "Chơi cờ với con: nhường cho con vui, hay thắng thật để con tập thua? 👇"
- **Video liên quan:** ep42 (mẹo nhớ 10 món, cùng chuyện gia đình).

## 8. Câu hỏi mở

- —
