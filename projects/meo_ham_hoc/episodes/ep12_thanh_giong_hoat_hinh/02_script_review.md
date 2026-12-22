---
file: 02_script_review
ep_id: ep12_thanh_giong_hoat_hinh
role: soat_kich_ban
reviewed_by: agy (gemini-4-hydrogen-high), chỉ đọc
date: 2026-12-06
note: "AI soát — không phải chốt duyệt"
---

# AI soát kịch bản ep12_thanh_giong_hoat_hinh trước G2

> Nguyên văn câu trả lời của vai trò `soat_kich_ban` (bỏ 3 dòng nhật ký của role_run/agy_run). Cách Claude xử lý từng điểm ở cuối file.

Đã soát kịch bản thoại [02_script_voice.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep12_thanh_giong_hoat_hinh/02_script_voice.md) đối chiếu với [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep12_thanh_giong_hoat_hinh/01_research_or_dna.md), [00_input_brief.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep12_thanh_giong_hoat_hinh/00_input_brief.md), [formats/phim_hoat_hinh/rules.md](file:///C:/Users/Public/Project/YouTube_Project/formats/phim_hoat_hinh/rules.md), [projects/meo_ham_hoc/rules.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/rules.md) và [STUDIO_RULES.md](file:///C:/Users/Public/Project/YouTube_Project/STUDIO_RULES.md).

### Danh sách vấn đề (xếp nặng trước)

**Nặng**
1. **B05 (và B01–B04)** · Lời hứa chính tại B05 (*"Câu chuyện về người anh hùng do cả làng nuôi lớn..."*) kết thúc ở **~21 giây**, vượt mốc **15 giây** bắt buộc của video dài; ngay cả phần tiền đề ở B04 (tổng B01–B04 = 51 âm tiết ≈ 13,3 giây chưa tính khoảng nghỉ chuyển vai giữa 4 nhân vật) cũng chạm sát mép 15 giây · **Đề xuất sửa:** Rút gọn B01–B03 và gộp thẳng lời hứa *"người anh hùng do cả làng nuôi lớn"* vào cuối B04 (giữ tổng B01–B04 ≤ ~45–47 âm tiết để kết thúc khoảng 12–13,5 giây), rồi cho B05 đi thẳng vào mở truyện nối với B06.
2. **B11** · Mở chương mới (*Tiếng nói đầu tiên*) bằng câu khẳng định *"Năm ấy, giặc Ân kéo đến xâm phạm bờ cõi. Thế giặc rất mạnh, vua Hùng thứ sáu lòng như lửa đốt."* mà **thiếu cụm rào truyền thuyết**, dễ gây hiểu nhầm truyền thuyết là sử thật (luật kiểu phim mục 2; hồ sơ gốc ep11 mục F7/B4 ghi rõ *"đời Hùng Vương thứ sáu"* và *"giặc Ân"* là lớp truyền thuyết) · **Đề xuất sửa:** Thêm cụm rào đầu câu, ví dụ: *"Truyền thuyết kể, năm ấy giặc Ân kéo đến xâm phạm bờ cõi..."*

**Vừa**
3. **B28** · Cụm *"người mang vải may áo"* là chi tiết truyện cụ thể nhưng **không có trong bảng B2 (`F2`–`F11`) hay mạch `B3` của [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep12_thanh_giong_hoat_hinh/01_research_or_dna.md)** (hồ sơ G1 của tập chỉ có góp gạo, *"bảy nong cơm, ba nong cà"*; phần `B4` cũng chỉ ghi Già làng và em bé góp quả cà) · **Đề xuất sửa:** Đổi thành chi tiết có trong G1 (vd: *"Người góp gạo, người góp cà, người nhóm bếp thổi cơm"*) hoặc bổ sung nguồn F5 từ SGK vào `01_research_or_dna.md` trước khi dùng.
4. **B53** · Câu *"Có một chi tiết trong phim mà hai bộ sách cổ hơn năm trăm năm tuổi không hề chép"* dễ gây hiểu lệch với `F2` (trong [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep12_thanh_giong_hoat_hinh/01_research_or_dna.md), *Đại Việt sử ký toàn thư* 1479 không chép nhiều chi tiết đã xuất hiện trong phim như vết chân lạ, bảy nong cơm, roi sắt gãy, nhổ tre — không chỉ một chi tiết). Ngoài ra từ tiếng Anh `"Video"` trong `Thoại đọc` dễ bị ElevenLabs đọc lệch tông cổ tích · **Đề xuất sửa:** Sửa thành *"Có những chi tiết quen thuộc trong phim mà hai bộ sách cổ hơn năm trăm năm tuổi không hề chép. Đó là chi tiết nào? Tập phim ngay trên màn hình sẽ trả lời bạn."* (vừa chính xác với F2/F3, vừa giữ được câu đố sang ep11, vừa thuần Việt cho TTS).
5. **B48** · Gắn nguồn `[F2]` cho câu Vua Hùng *"Truyền phong Gióng là Phù Đổng Thiên Vương"*, nhưng trong `01_research_or_dna.md` của tập, dòng `F2` không chép việc vua Hùng phong tước (chi tiết *"Hùng Vương tôn là Phù Đổng Thiên Vương"* nằm ở mạch `B3.9` dẫn `F4` của hồ sơ gốc ep11). Ngoài ra `"Truyền phong"` nghe hơi văn viết · **Đề xuất sửa:** Đổi mã nguồn thành `[B3.9]` (hoặc bổ sung `F4` vào bảng B2 của tập); cân nhắc đổi thoại thành *"Ta phong Gióng là Phù Đổng Thiên Vương!"* để hợp lời nói trực tiếp của vua.
6. **B50** · Chữ viết tắt `"UNESCO"` nằm nguyên trong cột `Thoại đọc` dễ bị ElevenLabs `eleven_v4` đọc sai/cứng (tập ep11 từng phải chuyển sang phiên âm khi tạo TTS); đồng thời nói *"Hội Gióng"* ngay sau B49 (vừa nói hội ở Phù Đổng) dễ khiến người nghe hiểu nhầm chỉ có Hội Gióng Phù Đổng được ghi danh, thiếu đền Sóc như `F10` · **Đề xuất sửa:** Tách rõ bản đọc TTS dùng phiên âm (*"U-nét-xcô"*) khi chạy lồng tiếng, còn phụ đề giữ `"UNESCO"`; có thể thêm *"ở đền Phù Đổng và đền Sóc"* nếu muốn khớp trọn `F10`.
7. **B22** · Mở chương 3 (*Cả làng nuôi Gióng*) bằng chi tiết kỳ ảo (*"Từ hôm ấy, Gióng lớn nhanh như thổi..."*) mà chưa nhắc lại rào truyền thuyết ở đầu chương · **Đề xuất sửa:** Thêm rào nhẹ: *"Người xưa kể, từ hôm ấy, Gióng lớn nhanh như thổi."*

**Nhẹ**
8. **B15 · B24 · B27** · Thoại nhân vật hơi vượt mức khuyến nghị `≤ 20 âm tiết/khối` trong [formats/phim_hoat_hinh/rules.md](file:///C:/Users/Public/Project/YouTube_Project/formats/phim_hoat_hinh/rules.md): B15 dài 21 âm tiết, B24 dài 22 âm tiết (ghép 2 ý), B27 dài 22 âm tiết (mục *Tự kiểm* cuối file 02 mới nêu B24, chưa nêu B15 và B27) · **Đề xuất sửa:** Giữ nếu chấp nhận ngoại lệ nhỏ, hoặc rút B24 còn ~15 âm tiết (*"Ăn đi con! Ơ kìa, áo mẹ mới may hôm qua đã bung chỉ rồi!"*).
9. **B23 · B29** · Gợi ý hình ảnh vẽ `Gióng thiếu niên`, trong khi cột `Vai` gán `Gióng bé` (giọng Yuna nâng cao độ ×1,22 cho bé 3 tuổi — có thể hơi non nếu vẽ vóc dáng thiếu niên quá lớn) · **Đề xuất sửa:** Giữ nguyên phân vai để thống nhất 2 giọng theo brief, nhưng ghi chú ở G3 vẽ dáng cậu bé lớn (~7–9 tuổi, bụ bẫm) thay vì thanh niên.
10. **B23 · B24 · B25** · Thoại phim viết thêm (*"nồi thứ ba"*, *"may hôm qua"*, *"hết sạch gạo"*) chỉ gắn mã `[F5]` thay vì kèm `[B4]` · **Đề xuất sửa:** Ghi `[B4] [F5]` ở cột Ghi chú và bảng Bản đồ số liệu.
11. **B14** · Sứ giả hỏi *"Ai gọi ta đấy?"*, hơi lệch nhẹ vì ở B02 Gióng bảo mẹ ra mời sứ giả chứ không gọi thẳng sứ giả · **Đề xuất sửa:** Đổi thành *"Tiếng chú bé nào vừa nói thế? [ngừng] Cháu nói được như người lớn sao?"* (vẫn giữ ≤ 20 âm tiết nếu rút gọn: *"Ai vừa nói thế? [ngừng] Chú bé này nói được như người lớn sao?"* — 14 âm tiết).
12. **B52** · Dấu hai chấm `:` trong `Thoại đọc` (*"Bạn thích cảnh nào nhất: lúc Gióng..."*) cần kiểm tra ngắt nhịp khi chạy TTS ElevenLabs; không ảnh hưởng nội dung · **Đề xuất sửa:** Có thể đổi `:` thành `,` hoặc `—` nếu bản thử giọng bị khựng.

---

### Các hạng mục đạt chuẩn đã đối chiếu
- **Câu đầu & không chào hỏi:** B01 mở bằng *"Loa loa!"* (2 âm tiết; câu đầy đủ *"Loa loa! Giặc Ân đến rồi!"* 6 âm tiết ≤ 12 âm tiết), không chào hỏi.
- **Một lời hứa:** Hook (B05), câu thông điệp ở Già làng (B27), câu chuyển ý tre làng (B41) và đoạn kết (B51–B52) bám sát một trọng tâm *"Người anh hùng lớn lên từ tình thương và cơm áo của cả làng"*.
- **Vai, tỷ lệ người dẫn & cặp giọng dùng chung:** 53/53 khối mỗi khối 1 vai, khớp đúng 8 tên trong `tts_voices` của [00_input_brief.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep12_thanh_giong_hoat_hinh/00_input_brief.md); người dẫn chiếm ~57,8% tổng âm tiết (≤ 60%); `Cha Gióng` (B10, B25) và `Già làng` (B27, B33) **không nói liền nhau** (có B26 `Người dẫn` xen giữa).
- **An toàn gia đình & câu dài:** Không máu, không thi thể, không cảnh giết chóc chi tiết; không câu nào vượt 30 âm tiết.

---

### Tóm tắt tác vụ
- **Đã làm:** Đọc đối chiếu toàn bộ luật xưởng, luật kiểu phim `phim_hoat_hinh`, luật/hồ sơ dự án `meo_ham_hoc`, brief `G0`, hồ sơ `G1` và kịch bản thoại `02_script_voice.md` của tập `ep12_thanh_giong_hoat_hinh`.
- **File:** Không tạo/sửa file nào (tác vụ chỉ đọc).
- **Giả định & còn dang dở:** Thời lượng mở đầu ước lượng theo `speech_rate_sps: 3.84` kèm khoảng nghỉ chuyển vai (~0,25–0,4 giây/lượt); chưa chạy lệnh shell (`studio.mjs validate` hay tạo/nghe thử TTS thật cho `"UNESCO"`, `"đằng ngà"`).

KẾT LUẬN: CẦN SỬA — 2 lỗi nặng

---

## Claude xử lý (2026-12-06)

| # | Điểm soát | Xử lý |
|---|---|---|
| 1 | Lời hứa quá giây 15 | **Đã sửa.** B01 rút còn 11 âm tiết; lời hứa gộp vào B04: "Lên ba chưa từng nói. Vậy mà cậu bé xin đi đánh giặc, và cả làng đã nuôi cậu thành người anh hùng."; B05 vào thẳng truyện. B01–B04 = 51 âm tiết, ước lượng kết thúc ~14–15 s; skill 04 đo lại bằng giọng thật. |
| 2 | B11 thiếu rào truyền thuyết | **Đã sửa:** "Theo truyền thuyết, năm ấy giặc Ân kéo đến…" |
| 3 | B28 "người mang vải may áo" không có trong G1 | **Đã sửa:** "người nhóm bếp thổi cơm" (nối với cơm/cà của F5–F6), ghi [B4] cho phần dựng thêm. |
| 4 | B53 "một chi tiết" lệch F2; chữ "Video" | **Đã sửa:** "Có những chi tiết quen thuộc trong phim mà hai bộ sách cổ hơn năm trăm năm tuổi không hề chép. Đó là những chi tiết nào? Câu trả lời đang chờ bạn ngay trên màn hình." |
| 5 | B48 nguồn F2 không chép việc phong; "Truyền phong" văn viết | **Đã sửa:** "Ta phong Gióng là Phù Đổng Thiên Vương…"; ghi chú: việc phong theo mạch B3.9, tên hiệu [F2]. |
| 6 | B50 chữ UNESCO dễ đọc sai; thiếu đền Sóc | **Sửa một phần:** đã nêu đủ "đền Phù Đổng và đền Sóc" (đúng F10). Giữ chữ UNESCO trong kịch bản. *Đính chính (Claude, 2026-12-06, sau khi lồng tiếng):* lúc soát Claude ghi "ep11 để nguyên chữ UNESCO và đọc tự nhiên" là **sai** — nhật ký dự án ghi ep11 đã thay UNESCO bằng phiên âm khi đọc (`synth --replace`), đúng như AI soát nói. Với ep12, giọng đã tạo để nguyên chữ và agy nghe kiểm xác nhận đọc đúng, nên không cần đọc lại; phụ đề hiện đúng chữ UNESCO. |
| 7 | B22 thiếu rào | **Đã sửa:** "Người xưa kể, từ hôm ấy, Gióng lớn nhanh như thổi." |
| 8 | B15, B24, B27 hơi dài | B24 **đã rút** còn 15 âm tiết. **Giữ** B15 (21 — lời xin ngựa sắt, roi sắt, áo giáp sắt quen thuộc của truyện) và B27 (22 — câu thông điệp của già làng); luật kiểu phim ghi "thường ≤ 20". |
| 9 | Gióng lớn mà dùng giọng Gióng bé | **Đã sửa gợi ý hình:** chương "Cả làng nuôi Gióng" vẽ Gióng lớn là cậu bé ~8 tuổi bụ bẫm (không phải thanh niên), thêm vào bảng vai R3_cast_ep12. |
| 10 | B23–B25 thiếu nhãn [B4] | **Đã sửa:** ghi "lời thoại [B4]" kèm mã chi tiết [F5]. |
| 11 | B14 "Ai gọi ta đấy?" lệch | **Đã sửa:** "Ai vừa nói thế? [ngừng] Chú bé này nói được như người lớn sao?" |
| 12 | B52 dấu hai chấm | **Đã sửa:** tách thành hai câu hỏi. |

Sau khi sửa: 53 khối · 944 âm tiết · ước lượng 284 s (+5,2%) · người dẫn 59,2% · câu dài nhất 22 âm tiết.
