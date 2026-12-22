---
ep_id: ep49_con_ran_va_cai_cua
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-22
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-22): \"Duyệt G0\" — trả lời câu hỏi \"Anh/chị có duyệt brief (G0) của Short chuyện đạo lý 'Con rắn và cái cưa' này không?\"; gồm 2 điểm lệch luật kênh ở mục 0 (ngoài ngách lịch sử; theo mạch truyện chủ kênh đặt thay khung kể 5 đoạn)."
created: 2026-12-22
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 55     # rules.md mục 3 (20–65 giây): hai chuyện có diễn biến cộng một bài học, kể chậm rãi
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null               # không mượn DNA: mạch truyện do chủ kênh đặt
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Chuyện đạo lý: một con rắn bò lên cái cưa, bị cứa một vết nhỏ. Nó tưởng cái cưa tấn công mình nên quay lại cắn, miệng càng đau. Nó nổi điên, lấy cả thân mình quấn siết cái cưa, tới khi đứt thành nhiều khúc và chết. Liên tưởng hiệu ứng ngựa hoang: con dơi cắn một vết nhỏ, ngựa nổi điên chạy tới kiệt sức. Bài học: một câu nói khó nghe, một cú tạt đầu xe chỉ là vết xước; xước rồi thì đi tiếp, đừng quay lại siết cái cưa"
main_keyword: "con rắn và cái cưa"   # phụ: hiệu ứng ngựa hoang, chuyện đạo lý, bài học cuộc sống, kiềm chế cơn giận
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 4.5        # kể chuyện trầm, chậm hơn Short nhanh (5,6), nhanh hơn mức thường (3,84) — hiệu chỉnh sau lần đọc đầu
tts_speed: 1.1              # tốc độ máy đọc; ghép thêm audio_sync --tempo 1.1
publish_date: null          # YYYY-MM-DD — không gắn mùa; chủ kênh xếp sau các tập đang chờ
---

# Brief đầu vào — ep49_con_ran_va_cai_cua

> **Chủ kênh xem file này.** Đồng ý thì trả lời "duyệt G0" trong hội thoại (hoặc gõ `/approve ep49_con_ran_va_cai_cua G0`).
> Yêu cầu của chủ kênh 2026-12-22: *"Tìm hiểu về hiệu ứng ngựa hoang. kể 1 câu chuyện về con rắn và cái cưa. Sau đó lênh kịch bản"*.
> Chủ kênh chỉnh cùng ngày, sau khi xem bản hài "cái cưa đang ngủ": *"Không phải thế. Ý là có 1 video kể chuyện đạo lý. Bắt đầu câu chuyện là1 con rắn bò lên 1 cái cưa. Lưỡi cưa cứa 1 vết nhỏ lên người nó. Mà nó lại tưởng cái cưa tấn công nó. Thế là nó cắn cái cưa. Rồi vì thế mà mồm bị cứa đau. => nó điên cuồng dùng thân mình quấn chặt cái cưa tấn công lại. Kết quả toàn thân bị cắt thành nhiều phần và con rắn chết. Sau đó liên tưởng đến hiệu ứng ngựa hoang rồi đưa ra bài học cuộc sống"*.
> Bản này viết lại từ đầu theo đúng mạch đó. Ba file (brief, nghiên cứu, kịch bản) đều **đang chờ duyệt**. Chưa tạo giọng, chưa vẽ ảnh.

## 0. Cần biết trước khi duyệt

- **Tập này kể gì:** một con rắn chỉ bị xước hai phân mà chết, vì nó quay lại ăn thua với cái cưa. Rồi chuyện con ngựa hoang bị dơi cắn, nổi điên chạy tới chết. Rồi bài học: xước rồi thì đi tiếp.
- **Điểm riêng của ta:** trong 532 kết quả đã tra có 49 video rắn và cưa, 21 video hiệu ứng ngựa hoang; chưa thấy tiêu đề hoặc mô tả ngắn nào nhắc cả hai chuyện.
- **"Hiệu ứng ngựa hoang" là chuyện kể trên mạng, chưa thấy nghiên cứu nào.** Lời đọc nói "Người ta kể", không nói "khoa học chứng minh". Chi tiết "một thìa máu" khớp lượng dơi hút mỗi lần ngoài đời. Chuyện dơi hút máu chỉ sống ở châu Mỹ thì để ở mô tả.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-22):
  - Bản tiếng Anh của chuyện rắn và cưa: **1,23 triệu** lượt, 50,6 nghìn thích.
  - Đề tài bớt nóng giận bằng tiếng Việt: 3 video dài có 1,18 đến 3,28 triệu lượt.
- **Điểm yếu so với mục tiêu 100.000 lượt (nói thẳng):**
  1. Bản tiếng Việt cao nhất của chuyện này chỉ 5.923 lượt. Một Short tiếng Anh cùng chuyện, dài 58 giây, chỉ khoảng 1.700 lượt. Tập này phải sống nhờ ba giây đầu và hình.
  2. Chuyện đạo lý là loại đông người làm. Nhiều người có thể đã biết trước kết cục.
  3. Giây 29, lúc sang chuyện con ngựa, là chỗ dễ bị lướt nhất.
- **Hợp với người xem thật của kênh:** 71% người xem Short là 25–44 tuổi, nhóm hay gửi nhau loại chuyện này.
- **Cảnh con rắn chết:** lời đọc nói rõ "đứt thành nhiều khúc". Hình chỉ cho thấy **bóng trên tường**, không máu, không vết cắt, theo `rules.md` mục 1.
- **Hình cần vẽ** (bằng Codex, sau G3): tờ con rắn (khoảng 7 tư thế), cái cưa và xưởng mộc (đêm, sáng), con ngựa và con dơi, đồng cỏ (chạng vạng, rạng sáng), người đàn ông với điện thoại và xe máy.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Chuyện đạo lý về cơn giận. Các tập ep42, ep45, ep46 cũng đã ra ngoài ngách |
| `rules.md` mục 5: khung kể 5 đoạn, viết cho chuyện lịch sử | Theo mạch chủ kênh đặt: chuyện con rắn → hiệu ứng ngựa hoang → bài học |

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Vì sao chỉ bị xước hai phân mà con rắn chết?
- **Điều mới đem thử:** kể chuyện đạo lý và **nói thẳng bài học** ở cuối. Kênh chưa làm bao giờ.
- **Điểm neo:** con rắn và cái cưa, hai thứ ai cũng biết.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** *"Con rắn này chỉ bị xước hai phân, vậy mà chết."*
- **Câu 2 — sự việc đi tiếp:** *"Nó bò lên một cái cưa."*
- **Câu đáng kể lại:** *"Con rắn không chết vì vết xước, nó chết vì chính cú siết của mình."*
- **Ai gửi cho ai:** bạn bè gửi cho người đang cay cú vì một câu nói; vợ chồng gửi nhau sau trận cãi; bố mẹ gửi cho con.

### Chuyện con rắn và cái cưa (bản kể của ta)

Đêm khuya, một con rắn bò vào xưởng mộc. Dưới sàn có cái cưa bác thợ để quên. Con rắn bò lên, lưỡi cưa cứa một vết nhỏ trên bụng nó, dài chừng hai phân.

Nó tưởng cái cưa tấn công mình. Nó quay lại, há miệng cắn thật mạnh. Răng cưa cứa vào miệng, còn đau hơn vết xước lúc nãy.

Giờ thì nó nổi điên. Nó lấy cả thân mình quấn quanh cái cưa, siết từng vòng, quyết giết kẻ thù cho bằng được. Càng đau nó càng siết. Càng siết, lưỡi cưa càng ngập sâu.

Sáng ra, bác thợ mở cửa. Con rắn đã đứt thành nhiều khúc. Cái cưa vẫn nằm đúng chỗ tối qua. Từ đầu tới cuối, nó chưa hề nhúc nhích.

*(Chuyện này lưu truyền trên mạng, không rõ tác giả. Họ hàng xa của nó là chuyện con rắn cắn cái giũa trong thơ ngụ ngôn của Phaedrus, La Mã, thế kỷ 1. Mạch truyện do chủ kênh kể, lời văn ở trên là của ta.)*

### Lời đọc của video (bản đầy đủ có hình và ghi chú: `02_script_voice.md`)

| Giây (ước lượng) | Phần | Lời đọc |
|---|---|---|
| 0–2 | Con rắn | Con rắn này chỉ bị xước hai phân, vậy mà chết. |
| 3–6 |  | Nó bò lên một cái cưa. Lưỡi cưa cứa một vết nhỏ trên bụng. |
| 6–10 |  | Hơi rát thôi, bò tiếp là xong. Nhưng nó tưởng cái cưa tấn công mình. |
| 10–14 |  | Nó quay lại cắn cái cưa. Miệng bị cứa, còn đau hơn lúc nãy. |
| 14–18 |  | Nó nổi điên, lấy cả thân mình quấn chặt cái cưa, dồn hết sức mà siết. |
| 18–24 |  | Càng đau càng siết. Càng siết, lưỡi cưa càng ngập sâu. Rồi thân nó đứt thành nhiều khúc. Nó chết. |
| 25–28 |  | Còn cái cưa, từ đầu tới cuối, vẫn nằm im. |
| 29–38 | Ngựa hoang | Người ta kể, có con ngựa hoang cũng vậy: bị dơi cắn vào chân, mất chừng một thìa máu. Con dơi bay mất rồi, con ngựa vẫn điên cuồng chạy mãi, tới khi kiệt sức mà chết. |
| 38–42 |  | Nổi giận vì chuyện nhỏ rồi tự hại mình, người ta gọi là hiệu ứng ngựa hoang. |
| 42–48 | Bài học | Ngoài đời, ai cũng có lúc bị xước: một câu nói khó nghe, một cú tạt đầu xe. Chuyện qua rồi, mà mình vẫn bực cả ngày. |
| 49–52 |  | Con rắn không chết vì vết xước, nó chết vì chính cú siết của mình. |
| 52–57 |  | Xước rồi thì đi tiếp. Đừng quay lại siết cái cưa. |

## 3. Khán giả của tập này

- **Ai xem:** người lớn 25–44 tuổi, nhóm xem Short nhiều nhất của kênh; và bất cứ ai đang tức một người.
- **Họ đã biết gì:** nhiều người từng nghe khuyên "đừng giận nữa". Một số đã biết chuyện con rắn và cái cưa.
- **Sau khi xem, họ sẽ:** thấy mình trong con rắn, và gửi cho người đang tức một ai đó.

## 4. Thông điệp cốt lõi (1 câu)

> Bị xước thì đi tiếp; quay lại ăn thua với vết xước, người đau nhất là mình.

## 5. Phong cách

- **Giọng điệu:** người kể chuyện trầm, chậm, nghiêm. Không pha trò, không quát, không lên lớp.
- **Hình:** nhân vật chibi 2D trong cảnh 3D (`rules.md` mục 1), ánh sáng tối và ấm. Cái cưa là đồ vật bình thường, không mắt, không miệng. Con quái vật mà con rắn thấy là cái bóng của chính nó trên tường.
- **Âm thanh:** nhạc trầm dồn dần tới lúc con rắn chết thì tắt hẳn; tiếng tim đập; tiếng vó ngựa; nhạc nhẹ ở phần bài học.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Đúng sự thật:** cả hai chuyện đều được gọi là chuyện kể. Không nói "khoa học chứng minh hiệu ứng ngựa hoang".
- **Không khuyên nhịn mọi chuyện.** Ví dụ trong video đều là va chạm nhỏ. Bình luận ghim mở chỗ cho ý ngược lại: có lúc phải nói lại cho rõ.
- **"Dành cho trẻ em":** nhắm người lớn. Chủ kênh khai báo khi tải lên, như các tập trước.
- **Lúc đăng:** không gắn mùa. Xếp sau ep45 và ep37 (27/12).

## 7. Lời kêu gọi (CTA) của tập

- **Trong lời đọc:** không có.
- **Bình luận ghim** (G5 chốt, hai phe đều có lý): *"Bị nói một câu khó nghe: im lặng đi tiếp, hay phải nói lại cho rõ? 👇"*
- **Video liên quan:** ep42 (mẹo nhớ 10 món).

## 8. Câu hỏi mở

- Không có. Các giả định của Claude: làm Short dọc khoảng 55 giây, một người kể, giọng Tony Hoang.
