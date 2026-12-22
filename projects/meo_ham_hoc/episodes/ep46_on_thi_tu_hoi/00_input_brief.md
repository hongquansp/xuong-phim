---
ep_id: ep46_on_thi_tu_hoi
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-20
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-20): \"Duyệt G0, làm tiếp đi\" — trả lời câu hỏi \"Anh/chị có duyệt G0 cho brief ep46 (file 00_input_brief.md bản 2, chuyện hai anh em ôn thi giành bao lì xì) không?\"; gồm 2 điểm lệch luật kênh ở mục 0 (ngách mẹo học; câu 1 không nói người trao + phần thưởng, có ở khung 0)."
created: 2026-12-20
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 30     # rules.md mục 3 (20–65 giây) + 8.1.5 (~30 giây): một thí nghiệm, kể nhanh như ep42, ep45
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json # mượn nhịp kể nhanh của ep42 (rules.md mục 8)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Anh ôn bốn lượt, em ôn một lượt, ai nhớ bài sử hơn thì được bao lì xì to nhất. Thi thử ngay thì anh thắng, bố giật lại phần thưởng: một tuần sau mới tính. Một tuần sau em thắng. Nghiên cứu Roediger và Karpicke (2006): sau một tuần, nhóm tự kiểm tra nhớ khoảng 61% số ý, nhóm chỉ đọc lại khoảng 40%. Cuối video người xem tự kiểm tra ba ý của bài"
main_keyword: "cách ôn thi hiệu quả"   # phụ: cách học thuộc nhanh nhớ lâu, mẹo ôn thi, tự kiểm tra, ôn thi học kỳ 1 — G1 kiểm lại cách người Việt tìm
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 5.6        # đọc nhanh như ep42, ep45: tts_speed 1.2 + audio_sync --tempo 1.25
tts_speed: 1.2              # tốc độ máy đọc (tối đa 1,2); ghép thêm audio_sync --tempo 1.25
publish_date: null          # YYYY-MM-DD — mục tiêu 21–23/12/2026 nếu bản dựng đạt (mục 6)
---

# Brief đầu vào — ep46_on_thi_tu_hoi

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep46_on_thi_tu_hoi G0` (hoặc trả lời "duyệt G0" trong hội thoại).
> Ý của chủ kênh 2026-12-20: *"Ôn thi: tự hỏi mình: đúng mùa thi học kỳ I. Cú lật có sẵn trong nghiên cứu: một tuần sau, người tự hỏi mình nhớ được khoảng 61%, người đọc lại 4 lần chỉ khoảng 40%. Bố mẹ dễ gửi cho con. Đổi chủ đề này xem"*. Ứng với chủ đề #4 trong `research/2026-12-20_20-chu-de-moi-tu-kenh-nuoc-ngoai.md`.
> **Bản 2 (2026-12-20):** sửa theo bản nhận xét chủ kênh dán vào: câu mở mới, cảnh bố giật lại phần thưởng, câu kết cho người xem tự kiểm tra, phần thưởng cụ thể (bao lì xì), diễn giải số nghiên cứu cho đúng ("số ý", "sau một tuần"), khán giả theo hồ sơ kênh, mục tiêu đăng 21–23/12.
> Tập này thay cho brief cờ ca-rô 3×3 (chưa duyệt). Bản nháp ca-rô giữ ở `research/2026-12-20_ca-ro-3x3-brief-nhap.md` để làm sau.

## 0. Cần biết trước khi duyệt

- **Một thí nghiệm, kể thành chuyện ~30 giây:** anh ôn bốn lượt, em ôn một lượt rồi gấp sách tự viết lại những gì nhớ, ba lần. Ai nhớ bài sử hơn được bao lì xì to nhất. Thi thử ngay thì anh thắng; anh vừa định lấy lì xì thì bố giật lại: "Một tuần sau mới tính!". Một tuần sau, em thắng.
- **Nghiên cứu thật** (Roediger và Karpicke, *Psychological Science*, 2006). Claude đã tra nhanh 2026-12-20, G1 đọc bài gốc:
  - Sinh viên học một đoạn văn theo hai cách: bốn lượt đọc, hoặc một lượt đọc rồi ba lượt tự viết lại những gì nhớ.
  - **Sau một tuần:** nhóm tự kiểm tra nhớ khoảng **61% số ý** của đoạn văn, nhóm chỉ đọc lại khoảng **40%** (thông cáo của Đại học Washington ở St. Louis, 2006).
  - **Kiểm tra ngay sau 5 phút** thì ngược lại: nhóm đọc lại nhớ hơn. Thông cáo ghi 81% so với 75%; bài báo có hai thí nghiệm nên G1 phải tách đúng số của thí nghiệm bốn lượt.
  - Bài báo ghi: đọc lại nhiều lần làm người học **tự tin hơn** là mình sẽ nhớ, dù thực tế nhớ kém hơn.
  - "Lượt" là một khoảng thời gian ôn, không phải đọc đúng một lần. G1 ghi rõ mỗi lượt bao lâu, nhóm đọc lại đọc được mấy lần trong đó, để lời đọc nói "bốn lượt" cho đúng.
- **Cú lật có sẵn trong nghiên cứu, không cần bịa:** người thắng lúc đầu thua lúc sau. Đây đúng là điều mới đem thử của tập này (`rules.md` 8.2.3, 8.2.5).
- **Hai lớp lật nữa trong 20% cuối:**
  1. Người xem bị hỏi lại ba ý của bài ("Ai chỉ huy? Năm nào? Dùng gì?").
  2. Câu cuối cho người xem biết mình vừa tự kiểm tra: *"Bạn vừa tự kiểm tra đấy. Nhớ được mấy ý?"*. Câu trả lời là một con số (8.2.4).
- **Người xem cùng chơi** (8.2.1, giữ điều đã thử ở ep45):
  - Ngay giây 0 người xem bị đố "ai thắng?".
  - Giây 3–7 người xem "thi luôn" với ba ý của bài sử, đọc rõ và hiện rõ.
- **Bài sử để ôn:** trận Bạch Đằng năm 938: Ngô Quyền cho đóng cọc gỗ dưới lòng sông. Bản nhận xét cho biết ba ý này khớp tư liệu của Bảo tàng Lịch sử Quốc gia (baotanglichsu.vn); G1 đọc lại nguồn và đối chiếu hồ sơ ep02.
- **Theo `rules.md` mục 8** (bài học ep42):
  - Giữ: thua sớm có chữ chốt. Ở đây là em thua bài thi thử, khoảng giây 10 (G2 giữ trước giây 11). Giữ cả đọc nhanh và chữ "Chuyện minh họa".
  - Số nghiên cứu hiện riêng, ghi rõ "nghiên cứu năm 2006, sau một tuần", không phải điểm của hai anh em.
- **Đúng mùa:** thi học kỳ I khoảng cuối tháng 12 đến giữa tháng 1. **Mục tiêu đăng 21–23/12/2026** nếu bản dựng đạt; ep46 đăng trước ep45 (không gắn mùa). Chuyện luật đăng: mục 6.
- **Khán giả và "Dành cho trẻ em":**
  - Viết cho khán giả của hồ sơ kênh: học sinh THCS–THPT và người trẻ 13–24 tuổi, cùng bố mẹ (`project.json`).
  - Không viết kiểu nhi đồng. Phần thưởng không phải đồ chơi. Nghiên cứu làm trên sinh viên.
  - Nhân vật chibi là phong cách vẽ của kênh. YouTube có thể coi video **vừa nhắm trẻ em vừa nhắm người lớn** là "dành cho trẻ em" (khi đó tắt bình luận, hạn chế quảng cáo cá nhân hóa). Vì vậy lời, hình và gói đăng đều nhắm đúng người ôn thi THCS trở lên.
  - Khai báo ở G5 theo đúng khán giả thật. Chủ kênh xác nhận khi tải lên, như các tập trước.
- **Hình:**
  - Dùng lại gia đình chibi của ep42, ep45 (bố, anh trai, cậu bé) và nền trong nhà đã có.
  - Dựng bằng mã: ba thẻ ý của bài sử, thanh 61% / 40%, chữ "THUA", tờ lịch "1 tuần sau", ba dấu hỏi.
  - Vẽ mới bằng Codex sau G3: vài tư thế (anh đọc sách, em gấp sách viết lại, anh hí hửng đưa tay, bố giật bao lì xì, anh ôm đầu, em nhận lì xì, cậu bé nhìn thẳng người xem), bao lì xì, có thể một nền bàn học.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-20, ghi trong danh sách 20 chủ đề):
  - AsapSCIENCE, 9 mẹo học có cơ sở khoa học: **13,9 triệu** lượt.
  - Tiếng Việt: gần như chưa có video kể nghiên cứu này. G1 tra lại.
- **Điểm yếu so với mục tiêu 100.000 lượt (nói thẳng):**
  1. "Mẹo học" là đề tài đông người làm. Cái riêng của tập này phải là con số 61 / 40 và hai lần lật (anh thắng rồi thua, người xem bị kiểm tra).
  2. Nghiên cứu làm trên sinh viên Mỹ học đoạn văn khoa học, không phải học sinh Việt học sử. Mô tả phải nói rõ.
  3. ep45 chưa đăng: hai Short liền nhau cùng khung "gia đình thi đố".
  - Bù lại: đúng mùa thi, bố mẹ có lý do gửi cho con, chủ đề nối được với lịch sử.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Mẹo học có nghiên cứu, như ep42 (mẹo nhớ). Bài được ôn là bài sử Bạch Đằng nên vẫn chạm ngách |
| `rules.md` 8.1.1: câu 1 nói đủ người trao + phần thưởng + thử thách | Câu 1 chỉ nói thử thách và đố người xem ("Anh ôn bốn lượt, em ôn một lượt. Đố bạn ai thắng?", 12 âm tiết, ~2 giây). Bố và bao lì xì có mặt ở **khung 0** bằng hình (8.1.1 vẫn đủ ba thứ trên khung 0) |

Các điểm khác đều theo luật kênh: câu cuối hỏi người xem bằng một con số (8.2.4), nhân vật chibi (mục 1), một giọng kể (mục 4).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới. Mượn nhịp kể nhanh của DNA ep42 (`dna_ref`).

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Ôn thi nên đọc lại nhiều lần hay gấp sách tự hỏi mình?
- **Góc tiếp cận riêng:**
  - Video nước ngoài liệt kê mẹo. Tập này dựng lại đúng thí nghiệm thành **một cuộc thi giữa hai anh em**: có phần thưởng, có người thắng trước thua sau.
  - Người xem cũng bị kiểm tra như người tham gia thí nghiệm.
- **Điểm neo:** ai cũng từng đọc bài năm lần, đêm trước thấy thuộc, vào phòng thi thì quên.
- **Câu 1 — ai/cái gì + thử thách, đố người xem:** *"Anh ôn bốn lượt, em ôn một lượt. Đố bạn ai thắng?"* (12 âm tiết, máy đếm; khung 0 có bố giơ bao lì xì — xem bảng lệch luật)
- **Câu 2 — sự việc đi tiếp:** *"Bạn thi luôn nhé: năm 938, Ngô Quyền cho đóng cọc gỗ dưới lòng sông Bạch Đằng."* (đưa người xem vào cuộc, nghe đủ ba ý)
- **Câu đáng kể lại** (6.5): *"Sau một tuần, nhóm tự kiểm tra nhớ 61% số ý, nhóm chỉ đọc lại nhớ 40%."*
- **Ai gửi cho ai** (8.3.1): bố mẹ gửi con trước kỳ thi; học sinh gửi nhóm lớp.

### Bản kể thử

Dựa trên bản 30 giây trong bản nhận xét chủ kênh dán vào. Claude sửa nhỏ: "trên sông" → "dưới lòng sông"; thêm "sau một tuần" vào câu nghiên cứu. Bản này **120 âm tiết** (máy đếm), khoảng 21–22 giây lời ở 5,6 âm tiết/giây. "Anh thắng" rơi vào khoảng giây 10. Cộng chỗ ngừng và giữ hình, tổng khoảng 30 giây. G2 viết lại cho đúng nhịp đọc.

| Thời gian | Lời kể | Hình ảnh |
|---|---|---|
| 0–3 s | Anh ôn bốn lượt, em ôn một lượt. Đố bạn ai thắng? | Khung 0: bố giơ bao lì xì to, hai anh em đối đầu, mỗi người cầm sách sử; chữ nhỏ "Chuyện minh họa" |
| 3–7 s | Bạn thi luôn nhé: năm 938, Ngô Quyền cho đóng cọc gỗ dưới lòng sông Bạch Đằng. | Ba thẻ ghi nhớ lần lượt xuất hiện: **938** · **Ngô Quyền** · **cọc gỗ** (dựng bằng mã, đủ to để nhớ) |
| 7–10 s | Anh đọc đi đọc lại. Em gấp sách, tự viết những gì nhớ được, ba lần. | Chia đôi màn hình: anh lật sách, đếm lượt 1-2-3-4; em gấp sách (hình kỳ quặc gần gũi 8.1.4, vd úp sách lên đầu — G2 chốt), viết ra giấy |
| 10–13 s | Thi thử: anh thắng! Vừa định lấy lì xì… | Hai tờ bài thi, anh nhiều dấu ✓ hơn, chữ THUA cạnh em; anh hí hửng đưa tay |
| 13–15 s | Bố giật lại: "Một tuần sau mới tính!" | Bố giật bao lì xì về (khoảnh khắc hài, `rules.md` mục 0) |
| 15–19 s | Một tuần sau, anh quên quá nửa. Em thắng. | Tờ lịch lật nhanh 7 ngày; thẻ chữ rơi khỏi đầu anh, đầu em còn đủ; em nhận lì xì (≥ 2 giây, nổi nhất về hình và tiếng) |
| 19–24 s | Trong một nghiên cứu, sau một tuần, nhóm tự kiểm tra nhớ 61% số ý, nhóm chỉ đọc lại nhớ 40%. | Hai thanh phần trăm, nhãn "Nghiên cứu năm 2006 · sau một tuần" |
| 24–28 s | Tới bạn: ai chỉ huy? Năm nào? Dùng gì? | Ba thẻ úp lại thành ba dấu "?", ngừng một nhịp sau mỗi câu |
| 28–30 s | Bạn vừa tự kiểm tra đấy. Nhớ được mấy ý? | Cậu bé quay nhìn thẳng người xem; khung cuối nối được về khung đầu |

## 3. Khán giả của tập này

- **Ai xem:** học sinh THCS–THPT và người trẻ 13–24 tuổi đang ôn thi (hồ sơ kênh), cùng bố mẹ có con đi học (nhóm xem nhiều nhất của ep42 là nam 35–44 tuổi).
- **Họ đã biết gì:** cách ôn quen thuộc là đọc lại, chép lại, tô màu. Ít người biết đọc lại làm mình tưởng đã nhớ.
- **Sau khi xem, họ sẽ:** tối nay ôn bằng cách gấp sách tự hỏi mình; bố mẹ gửi cho con; bình luận số ý mình còn nhớ.

## 4. Thông điệp cốt lõi (1 câu)

> Ôn thi: gấp sách lại, tự hỏi mình. Đọc lại nhiều lần chỉ làm mình tưởng đã nhớ.

## 5. Phong cách

- **Giọng điệu:** vui, nhanh; ngừng một nhịp trước "Một tuần sau" và sau mỗi câu hỏi cuối.
- **Hình:** chibi 2D trong cảnh 3D (`rules.md` mục 1), dùng lại tờ nhân vật ep42, ep45. Chữ, số, thanh phần trăm dựng bằng mã.
- **Giọng đọc:** Tony Hoang, đọc nhanh như ep42, ep45.
- **Âm thanh:**
  - Tiếng lật sách (anh), tiếng bút viết (em), "ting" mỗi dấu ✓.
  - Tiếng "vút" khi bố giật bao lì xì, tiếng lịch lật soạt soạt.
  - Tiếng "hả?" của anh khi thua (dùng lại tiếng của bố ep45 nếu hợp).
  - Nhạc vui nhẹ, dùng lại nhạc của ep42, ep45.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Đo thêm thích, bình luận, chia sẻ trên 1.000 lượt xem ở mốc 48 giờ (`rules.md` 8.4); so với ep42 (3,2 · 0,03 · 0) và ep45. Là mục tiêu để làm, không phải lời hứa.
- **Đúng sự thật:**
  - Hai anh em là chuyện minh họa hư cấu.
  - Số 61% / 40% là của nghiên cứu, hiện riêng và ghi nguồn. Không nói "nhớ gấp rưỡi" hay "nhớ mãi" nếu bài gốc không nói thế. Không nói nghiên cứu làm trên học sinh Việt Nam.
- **Lúc đăng:**
  - Mục tiêu 21–23/12/2026 nếu bản dựng đạt. Không cùng ngày với Short khác (ep37 đã hẹn 27/12).
  - Luật hiện hành `rules.md` 6.2.1 (chờ kênh dưới ~50 lượt/giờ trong 3 giờ liền) **vẫn áp dụng cho tới khi chủ kênh quyết sửa**.
  - Nếu tới ngày mà kênh chưa nguội, Claude nêu rủi ro, chủ kênh quyết đăng hay chờ (6.2.4, tập theo mùa).
  - Bản nhận xét đề nghị bỏ điều kiện cứng này. Đề xuất sửa luật của Claude ghi trong *Nhật ký* của `STATUS.md` để chủ kênh quyết riêng.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| 61% / 40% sau một tuần; số kiểm tra ngay sau 5 phút của đúng thí nghiệm bốn lượt | Đọc bài gốc Roediger và Karpicke (2006), tách thí nghiệm 1 và 2 |
| Người tham gia là ai, học gì, mỗi lượt bao lâu, nhóm đọc lại đọc mấy lần | Để lời đọc nói "lượt" cho đúng và mô tả nói đúng phạm vi |
| "Số ý" được chấm thế nào (đơn vị ý của đoạn văn) | Cho câu "61% số ý" |
| Đọc lại làm người học tự tin hơn (số đo cụ thể nếu có) | Mô tả |
| Các nghiên cứu sau có lặp lại kết quả không (tổng quan về "hiệu ứng kiểm tra") | Để không dựa vào một bài duy nhất |
| Ba ý của trận Bạch Đằng 938 | Bảo tàng Lịch sử Quốc gia + hồ sơ ep02; cách nói ngắn mà đúng |
| Lời thật của video AsapSCIENCE và 1–2 video tiếng Việt cùng đề tài | `rules.md` 7.1 — họ mở bằng gì, ta khác ở đâu |
| Người Việt tìm mẹo này bằng chữ gì | Cho từ khóa và tiêu đề G5 |
| Tiêu chí "Dành cho trẻ em" của YouTube | Để G5 khai báo đúng |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** "Bạn vừa tự kiểm tra đấy. Nhớ được mấy ý?" (8.2.4). Bình luận ghim (`rules.md` 7.5, hai phe đều có lý): ví dụ "Đêm trước ngày thi: đọc lại cho chắc hay gấp sách tự hỏi mình? 👇" (G5 chốt).
- **Video liên quan:** ep42 (mẹo nhớ 10 món, cùng gia đình, cùng chủ đề trí nhớ).

## 8. Câu hỏi mở

- **Phần thưởng:** "bao lì xì to nhất" (cụ thể, đúng mùa Tết, không phải đồ chơi). Muốn phần thưởng khác thì nói, G2 đổi.
- **Hình kỳ quặc cho mẹo** (8.1.4): em úp quyển sách lên đầu rồi viết lại. G2 chốt hoặc thay.
