---
file: 02_script_review
ep_id: ep11_thanh_giong
role: soat_kich_ban
reviewed_by: agy (gemini-4-hydrogen-high)
date: 2026-12-05
note: "AI soát — không phải chốt duyệt"
---

# AI soát kịch bản ep11_thanh_giong trước G2

> Nguyên văn câu trả lời của vai trò `soat_kich_ban` (agy, chỉ đọc). Phần **Claude xử lý** ở cuối.

Đã soát [02_script_voice.md](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep11_thanh_giong/02_script_voice.md) đối chiếu với [01_research_or_dna.md](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep11_thanh_giong/01_research_or_dna.md), [00_input_brief.md](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep11_thanh_giong/00_input_brief.md), [formats/video_dai/rules.md](file:///c:/Users/Public/Project/YouTube_Project/formats/video_dai/rules.md), [projects/meo_ham_hoc/rules.md](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/rules.md) và [project.json](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/project.json).

### Danh sách vấn đề (xếp nặng trước)

- **[NẶNG] B01–B04 · Mở đầu vượt mốc 15 giây và sai ước lượng thời điểm lời hứa** — Theo [formats/video_dai/rules.md](file:///c:/Users/Public/Project/YouTube_Project/formats/video_dai/rules.md#L20), hook/lời hứa phải nằm trong **15 giây đầu**. B04 ghi chú *"bắt đầu ~12 s"*, nhưng B01 (11 âm tiết) + B02 (32 âm tiết) + B03 (13 âm tiết + `[ngừng]` ~0,6 s + nhịp chậm trước "rắc" + khoảng ngắt giữa 3 khối) đã tốn **~15–16,5 giây** ở tốc độ `3,84 âm tiết/s` (kể cả nhân hệ số giọng thật 0,90 vẫn ~14–14,5 s trước khi B04 mở miệng); câu lời hứa thực chất ở cuối B04 (*"Nhưng chi tiết ấy, hai bộ sách cổ..."*) kết thúc ở **~22–24 giây**. · **Đề xuất sửa:** Rút gọn B02 còn ~15–18 âm tiết, gộp gọn B03–B04 (vd: bỏ `"Bạn chắc đã thuộc lòng."`) để tổng B01–B04 còn ~45–50 âm tiết, giúp lời hứa chốt trọn **trước giây 15** (cũng giúp `estimated_duration_sec` lùi xuống dưới trần 330 s).

- **[NẶNG] B11 · Thiếu rào truyền thuyết khi mở chương mới với mốc niên đại & chiến sự** — Hồ sơ [01_research_or_dna.md](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep11_thanh_giong/01_research_or_dna.md#L179) (B10 mục 2) yêu cầu các mốc như *"đời Hùng Vương thứ 6"* phải có cụm rào *"truyền thuyết kể… / theo bản kể dân gian…"*, không khẳng định như sử liệu thực chứng. B11 mở đầu chương mới (`Tiếng nói đầu tiên`) bằng câu khẳng định thẳng *"Đời Hùng Vương thứ sáu, giặc Ân kéo đến, thế mạnh như vũ bão..."* và chữ màn hình `ĐỜI HÙNG VƯƠNG THỨ SÁU` (lần rào gần nhất đã ở B06 của chương trước). · **Đề xuất sửa:** Thêm rào ngay đầu B11 (vd: *"Truyền thuyết kể, đời Hùng Vương thứ sáu, giặc Ân kéo đến..."*) và cân nhắc thêm chữ `TRUYỀN THUYẾT` vào thẻ chữ trên màn hình.

- **[VỪA] B15 & B28 · Sai tham chiếu sách cổ trong ghi chú và thiếu nối tên sách ở thoại đọc** — Ghi chú B15 viết *"nêu tên ở B33"*, nhưng B33 nêu *Đại Việt sử ký toàn thư*, còn *Lĩnh Nam chích quái* thực ra nằm ở **B35**. Ngoài ra, cả B15 (*"ngựa sắt ấy cao tới mười tám thước"*) và B28 (*"mồng chín tháng Tư âm lịch"*) chỉ nói chung *"Một bộ sách cổ"*, đến B35 cũng không nhắc lại hai chi tiết này nên người nghe không biết bộ sách nào trong hai bộ chép chúng. · **Đề xuất sửa:** Sửa ghi chú B15 thành `nêu tên ở B35`; ở B35 thêm một vế ngắn nối lại (vd: *"chính là bộ sách ghi ngựa sắt mười tám thước và ngày mồng chín tháng Tư vừa rồi"*).

- **[VỪA] B12, B18, B29, B33 · Sót mã `[F#]` hoặc chi tiết chưa khớp đúng ô trong bảng B2** — B12 và B18 bị sót mã `[F5]` ở cột `Ghi chú` lẫn bảng `Bản đồ số liệu`. B29 nói *"Gióng không về nhận thưởng"* nhưng không có dòng `[F#]` nào trong bảng B2 ghi chi tiết "không về nhận thưởng" (F4 chỉ chép bay lên trời và được tôn là Phù Đổng Thiên Vương; ý "không màng danh lợi" ở mục B4). B33 dẫn `[F2]` cho *"Gióng là con một nhà giàu"*, nhưng trong bảng B2 của file 01 chi tiết *con nhà phú ông (nhà giàu)* chỉ ghi ở dòng **F3** và mục **B5 #3** (`[F2, F3]`), không ghi trong dòng F2 (tương tự, một số chi tiết SGK ở B06, B11–B14, B22 nằm trong nguồn gốc của F5/D2/B5 nhưng ô tóm tắt F5 chưa ghi hết). · **Đề xuất sửa:** Bổ sung `[F5]` cho B12, B18 và `Bản đồ số liệu`; sửa B29 theo sát F4/F5 (*"Đánh tan giặc xong, Gióng bay về trời. Vua Hùng phong cho chàng danh hiệu Phù Đổng Thiên Vương."*); bổ sung ghi chú B33 dẫn thêm `B5 #3` của file 01.

- **[VỪA] B43 · Từ viết tắt tiếng Anh `"UNESCO"` và cách đọc năm trong cột `Thoại đọc`** — Quy ước đầu file nêu cột `Thoại đọc` đưa thẳng vào đọc và hiện phụ đề; dù ghi chú nhắc đọc `"u-nét-xcô"`, `eleven_v4` đọc trực tiếp `"UNESCO"` rất dễ phát âm tiếng Anh hoặc đánh vần sai, còn `"hai nghìn mười"` đọc nghe hơi gãy nhịp. · **Đề xuất sửa:** Đổi `"hai nghìn mười"` thành `"hai nghìn không trăm mười"` (hoặc `"hai nghìn linh mười"`); ở bước 3 cần truyền phiên âm `"u-nét-xcô"` cho ElevenLabs khi tạo âm thanh B43 rồi giữ `"UNESCO"` ở phụ đề (hoặc nghe kiểm riêng khối này).

- **[VỪA] B02 · Lặp từ khó đọc nhanh và nguy cơ hình ảnh ở chữ `"ngã nhào"`** — Trong một khối nhịp dồn dập, `"lửa"` lặp 2 lần trong 12 âm tiết (`khói lửa ... phun lửa`) và `"sắt"` lặp 3 lần (`ngựa sắt ... roi sắt nặng như cây gậy sắt`), dễ vấp khi đọc nhanh. Đồng thời câu *"quật giặc ngã nhào từng hàng"* cần tránh lọt sang prompt ảnh bước 4 thành lính nằm ngã giống xác chết (hiện ô hình ảnh đã rào `Hàng giáo giặc bật ngửa... Không máu`). · **Đề xuất sửa:** Viết gọn lại để giải quyết luôn lỗi quá 15 giây ở mục 1 (vd: *"Từ màn khói, ngựa sắt phun lửa lao ra. Tráng sĩ vung thanh roi sắt nặng như cây gậy, quật hàng giáo giặc bật ngửa."*).

- **[VỪA] B28, B27, B31, B43 · Nguy cơ AI tự sinh chữ trong ảnh** — B28 gợi ý `một tờ lịch giấy dó trơn hiện mờ`: từ khóa "tờ lịch" dễ kích hoạt AI vẽ chữ số/ngày tháng sai dấu tiếng Việt dù ghi "trơn". B27 và B31 gộp nhãn chữ Remotion (`"Sơ đồ minh họa..."`) chung vào ô `Gợi ý hình ảnh`, dễ gây nhầm khi viết prompt ảnh AI (trái [projects/meo_ham_hoc/rules.md](file:///c:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/rules.md#L23-L24) buộc nền bản đồ AI không chữ, không mũi tên). B43 ghi `cờ bay` nhưng thiếu chú thích `trơn (không chữ)` như B41. · **Đề xuất sửa:** Bỏ "tờ lịch" khỏi nền AI B28 (chỉ vẽ mây trời đỉnh Sóc Sơn, mốc ngày do Remotion phủ); tách rõ ở B27, B31 nền bản đồ AI `không chữ, không mũi tên` và phần nhãn/mũi tên do Remotion vẽ; thêm `(cờ trơn, không chữ)` ở B43.

- **[NHẸ] B03, B04, B19, B33, B35, B39, B48 · Phát âm TTS ElevenLabs & ngắt câu** — B03 để chữ `"rắc!"` đứng lẻ 1 âm tiết sau `[ngừng]` dễ bị TTS đọc hụt lực; B04 có câu dài 18 âm tiết liền không dấu phẩy (*"...từ hơn năm trăm năm trước lại không hề có"*); các từ cổ/Hán-Việt/tên riêng như `cạn đà` (B19), `Phù Đổng`, `Đại Việt sử ký toàn thư` (B33), `Lĩnh Nam chích quái` (B35), `đằng ngà` (B39), `Mỵ Châu, Trọng Thủy` (B48) dễ sai thanh điệu hoặc tách từ ở phụ đề. · **Đề xuất sửa:** Thêm dấu phẩy sau `"trước"` ở B04; đưa các tên riêng/từ ghép khó vào `subtitle_compounds.txt` và nghe kiểm kỹ B03, B19, B33, B35, B48 khi thu TTS.

- **[NHẸ] B05 & Tiêu đề · Lệch nhẹ từ khóa câu hỏi giữa B05 và B37–B38** — Khớp tốt trục *"một lời hứa"* giữa hook, tiêu đề làm việc (`Thánh Gióng: kể ngược từ khoảnh khắc roi sắt gãy` — có từ khóa chính `"Thánh Gióng"` ở đầu) và phần kết B44–B46 (`cơm áo cả làng` + `bụi tre`). Riêng B05 hứa *"Ta sẽ tìm ra vì sao"* (vì sao hai sách cổ không chép), trong khi B37–B38 giải đáp trọng tâm *"nó đến từ đâu"* (dân gian kể tiếp), và file chưa có ô `Tiêu đề dự kiến` chính thức (sẽ chốt ở skill 06). · **Đề xuất sửa:** Chỉnh B05 thành *"Ta sẽ tìm hiểu chi tiết ấy từ đâu ra"* (khớp vòng lặp L3) hoặc bổ sung 1 vế giải thích ngắn ở B37–B38; khi sang skill 06 giữ từ khóa `"Thánh Gióng"` ở nửa đầu tiêu đề.

- **[NHẸ] Chế độ A** — Không áp dụng (tập chạy chế độ B, `dna_ref: null`).

---

### Tóm tắt
- **Đã làm:** Đọc đối chiếu toàn bộ `02_script_voice.md` (B01–B48, L1–L5, bảng số liệu) với `01_research_or_dna.md`, `00_input_brief.md`, `formats/video_dai/rules.md`, `projects/meo_ham_hoc/rules.md`, `project.json` và `STUDIO_RULES.md` theo 6 tiêu chí soát trước G2.
- **File:** Không tạo hay sửa bất kỳ file nào (kể cả `STATUS.md`).
- **Giả định & còn dang dở:** Không chạy lệnh shell trong phiên này; ước lượng thời lượng mở đầu B01–B04 tính theo `speech_rate_sps: 3.84` trong brief (kèm tham chiếu tỷ lệ giọng thật 0,89–0,93x của ep09/ep10 ghi trong frontmatter `02_script_voice.md`). Thời lượng thực tế và phát âm `"UNESCO"`, `"rắc!"`, `"cạn đà"`, `"Lĩnh Nam chích quái"` cần kiểm lại sau khi tạo giọng ElevenLabs ở bước 3.

KẾT LUẬN: CẦN SỬA — 2 lỗi nặng

---

## Claude xử lý (2026-12-05)

- **[NẶNG] Lời hứa sau 15 s** → viết lại B01–B05: B01 cảnh trận + ngựa sắt lao ra; **B02 là lời hứa** ("Trận đánh này bạn đã nghe từ hồi lớp sáu. Nhưng có một chi tiết trong đó, hai bộ sách cổ hơn năm trăm năm tuổi lại không hề chép."), nói trọn ở âm tiết thứ 53 (~13 s ước lượng). B03 "Đó chính là khoảnh khắc này. Rắc!" rồi mới dừng hình, đúng cấu trúc chủ kênh chỉ định. B04 hứa quay lại khoảnh khắc này và tìm xem chi tiết ấy từ đâu ra. Như vậy mục [NHẸ] về B05 và việc lặp "lửa"/"sắt" ở B02 cũng được giải quyết.
- **[NẶNG] B11 thiếu rào** → "Truyền thuyết kể, đời Hùng Vương thứ sáu…"; chữ màn hình "TRUYỀN THUYẾT · ĐỜI HÙNG VƯƠNG THỨ SÁU".
- **[VỪA] B15/B28 tên sách** → B15 nêu thẳng "Sách Lĩnh Nam chích quái…"; B28 "Sách ấy còn ghi cả ngày Gióng về trời…".
- **[VỪA] [F#]** → thêm [F5] cho B12, B18; bỏ "Gióng không về nhận thưởng" ở B29; B33 dẫn thêm B5 #3 (con nhà giàu) + [F3]; bản đồ số liệu cập nhật.
- **[VỪA] UNESCO / năm** → "hai nghìn không trăm mười"; khi tạo giọng dùng `--replace "UNESCO=U nét xcô"`, phụ đề giữ "UNESCO".
- **[VỪA] Chữ trong ảnh AI** → B28 bỏ "tờ lịch"; B27, B31 ghi rõ nền bản đồ AI không chữ, không mũi tên, nhãn/mũi tên do Remotion vẽ; B43 "cờ trơn (không chữ)".
- **[NHẸ] Phát âm** → B04 đã viết lại (có dấu phẩy); "Rắc!" viết hoa thành câu riêng; tên riêng đã có trong `subtitle_compounds.txt`. Giữ nguyên "cạn đà" ở B19 vì là nguyên văn câu vè dân gian (F6); nghe kiểm B03, B19, B33, B35, B43, B48 ở bước kiểm bản dựng (`kiem_ban_dung`).
- Thời lượng sau sửa: 1.106 âm tiết, ước lượng 322 s (+7,4%), dự kiến bản thu thật ~287–300 s.
