---
file: 02_script_review
ep_id: ep10_vi_sao_ly_thuong_kiet_lai
role: soat_kich_ban
reviewed_by: "agy (Antigravity) — gemini-4-hydrogen-high"
date: 2026-12-05
note: "AI soát — không phải chốt duyệt"
---

# AI soát kịch bản trước G2 — ep10_vi_sao_ly_thuong_kiet_lai

> Giao qua `node _workflows/bin/role_run.mjs soat_kich_ban --read-only` (2026-12-05 13:51, mã thoát 0). Agy chỉ đọc, không tạo/sửa file. Phần dưới là **nguyên văn** câu trả lời; phần "Claude xử lý" ở cuối file.

---

Báo cáo soát kịch bản [02_script_voice.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep10_vi_sao_ly_thuong_kiet_lai/02_script_voice.md) dựa trên [01_research_or_dna.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep10_vi_sao_ly_thuong_kiet_lai/01_research_or_dna.md), [00_input_brief.md](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/episodes/ep10_vi_sao_ly_thuong_kiet_lai/00_input_brief.md), [rules.md (short_giai_thich)](file:///C:/Users/Public/Project/YouTube_Project/formats/short_giai_thich/rules.md) và [rules.md (meo_ham_hoc)](file:///C:/Users/Public/Project/YouTube_Project/projects/meo_ham_hoc/rules.md).

---

### Danh sách vấn đề (xếp từ nặng đến nhẹ)

1. **B01 (Vừa · Mở đầu 0–3 s) · Nguy cơ trễ mốc 3 giây ở tốc độ gốc & dựa vào `atempo 1.1` ·** `B01` dài 13 âm tiết (*"Top mười danh tướng thế giới? Bảng ấy không có Lý Thường Kiệt."*). Theo tốc độ gốc `3,84 âm tiết/giây` trong `00_input_brief.md`, 13 âm tiết tốn **~3,39 giây** (chưa kể khoảng ngắt tự nhiên của TTS sau dấu `?`), vượt ngưỡng chậm nhất `3 giây` để nghe trọn ý gây tò mò theo `formats/short_giai_thich/rules.md` mục 1.2 (vốn cũng lưu ý không tăng tốc giọng để chữa câu quá dài). Kịch bản ước `~3,0 s` nhờ `atempo 1.1`, vẫn sát trần và khiến nửa đầu (`0–1,4 s`) chỉ mới đặt câu hỏi chung chung trước khi vào vế nghịch lý (`2,4–3,0 s`). **Đề xuất sửa:** Rút `B01` còn **10–11 âm tiết** để nghe trọn ý lật ngược trong `≤ 2,5 s` ngay cả ở tốc độ thường, ví dụ: *"Top mười tướng thế giới? Bảng đó không có ông."* (10 âm tiết, tên *"Lý Thường Kiệt"* nối vào đầu `B02` hoặc hiện ở `kicker`) hoặc *"Bảng top mười thế giới không có Lý Thường Kiệt."* (11 âm tiết).

2. **B09 (Vừa · Dữ kiện vs B11) · Khẳng định *"lính và phu sang đánh, chết quá nửa"* theo *Tống sử* nhưng chưa nằm trong phần `✅` của mục B11 ·** Câu thoại khớp với bảng B2 (`F9`, `F11`) trong `01_research_or_dna.md`, tuy nhiên mục `B11` của hồ sơ nghiên cứu mới xác nhận `✅` (qua `ep08 B11`) cho ý *đói bệnh* và *chủ động giảng hòa*, chưa liệt kê `"chết quá nửa"` vào nhóm đã kiểm chứng trực tiếp và cũng chưa có hướng dẫn *"cách nói an toàn"* riêng cho cụm này (dù mục `Giả định #3` của `02_script_voice.md` ghi gộp chung với `F1/F3/F10/F11`). Các khối dựa vào `F1, F3, F10, F11` chưa đọc web trực tiếp khác (`B02`, `B04` tuổi `50` = 1069, `B12`, `B13` *"một năm sau"* = 1104 → 1105, `B14`) đã dùng đúng phạm vi an toàn mà `B11` cho phép. **Đề xuất sửa:** Nếu chưa chạy được lượt đối chiếu web trực tiếp cho *Tống sử* trước khi thu âm, đổi `B09` sang mức an toàn hơn: *"Sử nhà Tống tự chép: quân đi đánh lâm cảnh đói bệnh, hao tổn nặng."* (hoặc giữ nguyên và bắt buộc đối chiếu web trước khi tạo giọng như `Câu hỏi #1` trong `02_script_voice.md`).

3. **B01 – Kế hoạch 0–3 s (Vừa · Mở đầu 0–3 s) · Đếm sai số từ headline & mốc tắt headline chưa tường minh ·** Mục `Kế hoạch 0–3 giây` ghi headline `"TOP 10 DANH TƯỚNG THẾ GIỚI?"` là `(5 từ)`, thực tế đây là **6 từ/tiếng** (`TOP` / `10` / `DANH` / `TƯỚNG` / `THẾ` / `GIỚI`), vượt nhẹ mức ưu tiên `2–5 từ` ở `formats/short_giai_thich/rules.md` mục 1.4. Ngoài ra, dòng `1–2 s` ghi `(giữ headline, rồi phụ đề)` dễ gây chồng chữ nếu headline chưa tắt hẳn khi phụ đề bắt đầu ở `~1,5 s` và `kicker` xuất hiện ở `2–3 s`. **Đề xuất sửa:** Rút headline thành **`TOP 10 TƯỚNG THẾ GIỚI?`** (5 từ) và ghi rõ trong bảng: `0–1,4 s` hiện headline, tắt headline trước khi bật phụ đề từng cụm ở `1,5 s`.

4. **Tiêu đề dự kiến – B01 – B14 (Nhẹ · Một lời hứa) · Tiêu đề gợi ý thiên về hỏi có/không trong khi phần thân tập trung vào năng lực thật ·** Hook (`B01`) và phần kết (`B14`) gắn chặt một trục (*bảng top 10 không có tên ông — nhưng sử kẻ thù vẫn phải chép về ông*). Tuy nhiên, tiêu đề gợi ý cho skill 06 ở dòng 39 (`"Lý Thường Kiệt có thật trong top 10 danh tướng thế giới?"`) chỉ hỏi có/không — ý này đã được giải đáp xong ngay tại giây `2,4–8`, còn ~85% thời lượng sau (`B03–B14`) trả lời *"ông giỏi thật đến đâu?"*. **Đề xuất sửa:** Chỉnh tiêu đề gợi ý để ôm trọn trọng tâm kép, ví dụ: *"Lý Thường Kiệt không có trong top 10 thế giới — ông giỏi đến đâu?"* hoặc *"Lý Thường Kiệt có trong top 10 thế giới? Sự thật từ sử cổ"*.

5. **B01 → B02 (Nhẹ · Tiếng Việt) · Hai chữ *"Bảng"* và *"Bản"* đứng sát nhau, dễ nhầm khi nghe ·** Kết `B01` là *"Bảng ấy không có Lý Thường Kiệt."*, mở `B02` là *"Bản người ta hay kể chỉ có hai người Việt..."* — cặp *"Bảng / Bản"* phát âm gần giống nhau khi đọc nhanh (`atempo 1.1`), và *"Bản người ta hay kể"* hơi cụt vì danh từ *"danh sách"* tới câu sau mới xuất hiện. **Đề xuất sửa:** Đổi đầu `B02` thành *"Danh sách người ta hay kể chỉ có hai người Việt:..."*, câu sau rút thành *"Mà danh sách đó..."* → *"Mà tin đó..."* để tránh lặp từ.

6. **B01 & B14 (Nhẹ · Tiếng Việt) · Từ tiếng Anh *"Top"* trong câu đọc TTS ·** `B01` có ghi chú `"Top" đọc "tốp"`, nhưng `B14` (`"Bảng top mười ấy..."`) không có ghi chú tương ứng; TTS tiếng Việt (`eleven_v4`) có thể đọc *"top"* thành âm tiếng Anh lạc nhịp hoặc không đồng nhất giữa 2 khối. **Đề xuất sửa:** Thống nhất ghi chú đọc *"tốp"* cho cả `B01` và `B14` (hoặc kiểm riêng phát âm chữ *"top"* ngay khi sinh giọng mẫu).

7. **B07 (Nhẹ · Dữ kiện) · Dùng chữ *"báo thù"* không nằm trực tiếp trong `F6` ·** `B07` viết *"mười vạn quân Tống kéo sang báo thù."* (`[F6, F7]`). Trong `01_research_or_dna.md`, `F6` ghi nhà Tống `"sang xâm lược"`, còn chữ `"báo thù"` chỉ nêu ở mục `B4` như góc nhìn phía Tống. **Đề xuất sửa:** Đổi thành *"mười vạn quân Tống kéo sang đánh lớn."* hoặc *"kéo sang phản công."* để bám sát `F6`.

8. **B03, B08, B09, B10 (Nhẹ · Dữ kiện & Tiếng Việt) · Chi tiết biên tập nhỏ:**
   - **B03:** Câu *"Ba cuộc chiến sẽ trả lời."* chưa gắn mã `[F3, F5, F7, F10]` ở cột `Ghi chú`. **Đề xuất:** Bổ sung `[F2, F3, F5, F7, F10]`.
   - **B08:** Câu *"Giặc vượt sông mấy lần, đều bị đánh bật."* có dấu phẩy ngăn chủ–vị không cần thiết khiến TTS ngắt hơi gượng. **Đề xuất:** Bỏ dấu phẩy (*"Giặc vượt sông mấy lần đều bị đánh bật."*).
   - **B09:** Cụm *"lính và phu"* khi nghe thành tiếng hơi cộc. **Đề xuất:** Đổi thành *"binh lính và dân phu"* (nếu giữ ý này).
   - **B10:** Câu *"Ông muốn chiến tranh sớm kết thúc."* khẳng định tâm lý chủ quan, trong khi `F9` mô tả lựa chọn chiến lược (*tránh chiến tranh kéo dài*). **Đề xuất:** Gộp ý mượt hơn thành *"Đang thắng thế, ông lại mở lời giảng hòa, cho giặc rút về để chiến tranh sớm kết thúc."*

---

### Đối chiếu nhanh 5 hạng mục
1. **Dữ kiện:** Không phát hiện bịa số liệu, nói quá (*"duy nhất"*, kỷ lục…) hay dùng các chi tiết đã bị `F4/F6/F7/F8/B11` loại (*"Ngồi yên đợi giặc..."*, *"30 vạn"*, *"67.380 bước"*, *"Nam quốc sơn hà"*, *"hoạn quan"*, *"5 vạn"*, *"Chế Củ"*). Toàn bộ mốc tuổi (`50`, `56`, `ngoài 80`, mất sau 1 năm) khớp `F2, F3, F5, F10`; chỉ cần lưu ý **B09** (`"chết quá nửa"`) chưa nằm trong mục `✅` của `B11` và cần đối chiếu web `F1, F3, F10, F11` trước thu âm.
2. **Mở đầu (Shorts):** Có đầy đủ bảng `Kế hoạch 0–3 giây`, khung 0 có chủ thể và hành động rõ, không chào hỏi/logo, có ghi rõ thời gian là ước lượng. Điểm cần siết ở **B01** là câu mở 13 âm tiết chạm trần `~3,0 s` (phải nhờ `atempo 1.1`, vượt `3 s` ở tốc độ gốc `3,84 sps`) và headline thực tế 6 từ thay vì 5 từ.
3. **Một lời hứa:** `B01` (hook) và `B14` (kết) cùng một trọng tâm; nên tinh chỉnh tiêu đề dự kiến ở dòng 39 để phản ánh cả vế *"ông giỏi đến đâu"* của phần thân.
4. **Chế độ A:** Không áp dụng — tập chạy `mode: B`, không tồn tại file `projects/meo_ham_hoc/episodes/ep10_vi_sao_ly_thuong_kiet_lai/raw_ref/transcript.txt`.
5. **Tiếng Việt:** Số liệu đã viết thành chữ dễ đọc (`năm mươi`, `mười vạn`, `tám mươi`); có vài chỗ cần gọt nhẹ để thuận tai (`Bảng / Bản` ở `B01–B02`, phát âm `"top"`, dấu phẩy ở `B08`, `"lính và phu"` ở `B09`).

---

### Tóm tắt
- **Đã làm:** Đọc và đối chiếu toàn bộ `02_script_voice.md` (B01–B14, kế hoạch 0–3 s, vòng lặp, bản đồ số liệu, giả định) với `01_research_or_dna.md` (B2, B11), `00_input_brief.md`, `formats/short_giai_thich/rules.md` và `projects/meo_ham_hoc/rules.md`; kiểm tra sự tồn tại của `raw_ref/transcript.txt` (không có).
- **File:** Không tạo hoặc sửa file nào (chỉ đọc theo yêu cầu).
- **Giả định & còn dang dở:** Giả định không kiểm chứng web trực tiếp trong phiên chỉ đọc này (tương tự `B11` của `01_research_or_dna.md`, các dữ kiện `F1, F3, F10, F11` và cụm `"chết quá nửa"` ở `F9` vẫn chờ một lượt đối chiếu web trước khi thu âm); các lệnh shell (như `studio.mjs validate` / `estimate-timing`) chưa chạy được trong phiên này.

KẾT LUẬN: ĐẠT để trình G2

---

## Claude xử lý (2026-12-05)

Kết luận soát: **ĐẠT để trình G2** — 0 lỗi nặng, 3 vừa, 5 nhẹ. Sau khi sửa, chạy lại `estimate-timing --dry`: 14 khối, 235 âm tiết, 71,7 s thô → ~63,7 s sau hiệu chỉnh.

| # | Xử lý | Ghi chú |
|---|---|---|
| 1 | **Sửa một phần** — B01 thành "Top mười tướng thế giới? Bảng ấy không có Lý Thường Kiệt." (12 âm tiết; vế lật ngược ước ~2,1 s, cả khối ~2,7 s) | **Giữ tên "Lý Thường Kiệt" trong 3 giây đầu** vì đó là từ khóa chính và chủ thể của tiêu đề; bỏ tên thì "ông" chỉ dựa vào hình. Không đồng ý cách tính 3,84 âm tiết/giây cho riêng B01: đó là tốc độ trung bình cả bài (gồm nghỉ giữa câu, giữa khối); atempo 1.1 là nhịp chuẩn của **mọi** tập, không phải tăng tốc riêng để chữa câu dài. Số đo thật ep08: B01 14 âm tiết = 2,93 s. Skill 04 sẽ đo lại bằng timing thật |
| 2 | **Giữ** "chết quá nửa", đổi thành "binh lính và dân phu" (theo điểm 8) và **gắn cảnh báo** ở cột Ghi chú B09 + Giả định 3 + câu hỏi cho chủ kênh, kèm bản thay an toàn | Cụm có trong F9 (*Tống sử*, độ tin cậy Cao) và là bằng chứng "sử kẻ thù tự chép" làm nền cho câu chốt B14; khớp hiểu biết của Claude về *Tống sử* ("binh phu… chết quá nửa"). Phiên chạy nền không đọc được web nên chưa đối chiếu trực tiếp — chủ kênh quyết ở câu hỏi 1 |
| 3 | **Đã sửa** — headline "TOP 10 TƯỚNG THẾ GIỚI?" (5 từ), hiện 0 → ~1,4 s rồi tắt hẳn trước khi phụ đề bật ở ~1,5 s; kicker chỉ đi cùng headline | |
| 4 | **Đã sửa** gợi ý tiêu đề cho skill 06: "Lý Thường Kiệt có trong top 10 tướng thế giới? Sử chép gì" | |
| 5 | **Đã sửa** — B02 mở bằng "Danh sách người ta hay kể…", câu sau "Mà tin đó…" | |
| 6 | **Đã sửa** — thêm ghi chú "top" đọc "tốp" ở B14 | |
| 7 | **Giữ** "báo thù", ghi nguồn vào Ghi chú B07 | Đây là động cơ phía Tống, có trong mục B4 của hồ sơ ("khiến Tống Thần Tông dốc đại quân sang báo thù"); không phải số liệu. ep08 đã dùng cùng cách nói |
| 8 | **Đã sửa cả 4**: B03 thêm mã F; B08 bỏ dấu phẩy; B09 "binh lính và dân phu"; B10 gộp thành "…cho giặc rút về, để chiến tranh sớm kết thúc." | B10: ý "muốn kết thúc chiến tranh nhanh" có ở ep08 B11 (Wikipedia, đã đọc trực tiếp) — gộp câu vì nghe mượt hơn |
