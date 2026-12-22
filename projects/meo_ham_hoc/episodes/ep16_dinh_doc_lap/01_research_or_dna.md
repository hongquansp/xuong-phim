---
ep_id: ep16_dinh_doc_lap
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep16_dinh_doc_lap G1 (2026-12-07) — hồ sơ nghiên cứu agy (claude-opus-5-5-high) + bảng kiểm chéo B11 của Claude; kịch bản theo cột \"Dùng thế nào\" của B11."
produced_by: Antigravity (skill 02)
model: Claude Opus 5.5 (High)
dna_file: null              # chế độ B, tham chiếu DNA: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json
confidence: medium          # low | medium | high
updated: 2026-12-07
---

# Hồ sơ nghiên cứu / DNA — ep16_dinh_doc_lap

> Hồ sơ nghiên cứu chuyên sâu (chế độ B, skill 02). Đã xóa PHẦN A đúng quy trình.
> Xong: `gate_status: review`. Chủ kênh duyệt bằng `/approve ep16_dinh_doc_lap G1`.
>
> **Bước 0 — kiểm đầu vào:** 0.1 brief tồn tại, frontmatter `gate_status: approved` (Chủ kênh, 2026-12-07) — ĐẠT (đọc frontmatter, không chạy `studio.mjs`) · 0.2 có `topic` + mục "Ý tưởng / câu hỏi trung tâm" — ĐẠT · 0.3 có công cụ tìm web nhưng **chỉ đọc được bản tóm tắt kết quả tìm kiếm, không mở trực tiếp được trang gốc** (link trả về là link chuyển hướng) → làm đủ quy trình, mọi nguồn ghi tên báo/cơ quan + tên miền kèm *(chưa mở được link gốc)*, không ghi URL · 0.4 đã đọc `dna_ref` — khung 5 đoạn cần: 1 việc lạ + con số mở đầu, 1 lập trường đối lập có nguồn, 1 "cách chuẩn" thất bại, chuỗi 2–3 mốc giờ leo thang, 1 cú lật có sự thật kiểm được.

---

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành (≤ 7 dòng)
- **Trưa 30/4/1975, hai xe tăng cùng Đại đội 4, Lữ đoàn xe tăng 203 (Quân đoàn 2)** tới Dinh Độc Lập: **xe 843 (T-54B)** đi đầu, lao vào **cổng phụ** và bị kẹt; **xe 390 (Type 59)** lao lên **húc đổ cổng chính**.
- **Người cắm cờ lại ngồi trên chiếc xe bị kẹt:** Trung úy **Bùi Quang Thận**, trưởng xe 843, mang cờ Mặt trận Dân tộc Giải phóng miền Nam chạy lên nóc dinh — mốc chính thống **11 giờ 30 phút** (giờ Sài Gòn lúc đó, GMT+8 = **10 giờ 30 theo giờ Hà Nội**).
- **Mốc sách giáo khoa:** 10h45 xe tăng và bộ binh vào dinh · 11h30 cờ trên nóc dinh. Sáng cùng ngày (~9h30) ông Dương Văn Minh lên đài kêu gọi ngừng bắn, chờ "bàn giao"; phía Quân giải phóng bác "bàn giao", yêu cầu **đầu hàng không điều kiện**; lời đầu hàng phát trên Đài phát thanh Sài Gòn **đầu giờ chiều** (⚠ giờ chính xác lệch giữa các nguồn).
- **Kết luận 974-KL/QUTW (14/3/2022)** có thật nhưng **chỉ xác định ai soạn lời tuyên bố đầu hàng** (Trung đoàn 66 bắt đầu soạn, Chính ủy Bùi Văn Tùng cùng hoàn chỉnh; ông Tùng soạn và đọc lời chấp nhận đầu hàng) — **không phân xử chuyện xe tăng hay người cắm cờ**.
- **Hai xe gốc là Bảo vật quốc gia (QĐ 1426/QĐ-TTg, 1/10/2012):** 843 ở Bảo tàng Lịch sử Quân sự Việt Nam, 390 ở Bảo tàng Tăng – Thiết giáp (đều ở Hà Nội). Hai xe đặt ở sân Dinh hôm nay chỉ là **xe cùng loại**. Cánh cổng hôm nay được nhiều bài nói là làm lại — **chưa xác minh được năm, nguồn gốc** (⚠, không nên khẳng định).

## B1. Câu hỏi nghiên cứu
- **Câu hỏi chính:** Trong khoảng một giờ trưa 30/4/1975, chuyện gì đã xảy ra ở cánh cổng Dinh Độc Lập — chiếc xe tăng nào vào cổng nào, ai cắm cờ lúc mấy giờ, và vì sao cuộc chiến khép lại bằng một lời "đầu hàng" chứ không phải "bàn giao"?
- **Câu hỏi phụ:**
  1. Các cánh quân tiến vào Sài Gòn từ những hướng nào, đơn vị nào nhắm Dinh Độc Lập? (cho cảnh bản đồ)
  2. Xe 843 và xe 390: loại xe, đơn vị, kíp xe; xe nào kẹt ở cổng phụ, xe nào húc đổ cổng chính?
  3. Lá cờ trên nóc dinh: ai cắm, lúc mấy giờ, giờ đó là giờ Sài Gòn hay giờ Hà Nội?
  4. Từ lời kêu gọi "bàn giao" buổi sáng đến lời đầu hàng không điều kiện trên đài: diễn biến, giờ phát, ai soạn (Kết luận 974)?
  5. Hai xe tăng hôm nay ở đâu, công nhận Bảo vật quốc gia năm nào; hai xe ở sân Dinh và cánh cổng hôm nay có phải đồ gốc không?
  6. Những chỗ các nguồn kể khác nhau — kịch bản phải nói theo bản nào?

## B2. Bảng số liệu đã kiểm chứng
> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.
> **Lưu ý độ tin cậy:** phiên headless chỉ đọc được bản tóm tắt của công cụ tìm kiếm (link nguồn là link chuyển hướng, không mở được). Theo luật *không bịa URL*, cột Nguồn chỉ ghi tên báo/cơ quan + tên miền mà kết quả tìm kiếm dẫn, kèm *(chưa mở được link gốc)*. Không dòng nào đạt "cao" theo Bước 4 (chưa truy được bản gốc), nên mức cao nhất là **Trung bình**; dòng có chênh lệch hoặc chỉ dựa trên kiến thức sẵn có được gắn `⚠`.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | ⚠ Chiến dịch Hồ Chí Minh nổ súng chiều 26/4/1975 và toàn thắng trưa 30/4/1975. *(Mốc 30/4 khớp mọi nguồn; giờ nổ súng "17h ngày 26/4" theo SGK Lịch sử 12 — kiến thức sẵn có, chưa kiểm lại trong phiên này.)* | 26/4 → 30/4/1975 | SGK Lịch sử 12 (kiến thức sẵn có); Báo QĐND (`qdnd.vn`) — *(chưa mở được link gốc)* | Sự kiện 1975 | Thứ cấp | Trung bình — ⚠ (chỉ nên nói "30/4/1975"; muốn nói giờ nổ súng thì Claude kiểm thêm) |
| F2 | ⚠ **5 cánh quân** cùng tiến vào Sài Gòn: Quân đoàn 1 (hướng Bắc), Quân đoàn 3 (hướng Tây Bắc), Quân đoàn 4 (hướng Đông), Quân đoàn 2 (hướng Đông Nam), Đoàn 232 (hướng Tây – Tây Nam). Mục tiêu chính: QĐ2 → **Dinh Độc Lập**; QĐ3 → sân bay Tân Sơn Nhất; QĐ1 → Bộ Tổng tham mưu; QĐ4 → Bộ Quốc phòng; Đoàn 232 → Biệt khu Thủ đô, Tổng nha Cảnh sát; Đoàn 232 cắt quốc lộ 4. *(⚠ Chênh lệch: một bản tóm tắt ghi QĐ2 "hướng Đông", QĐ4 "hướng Đông Nam"; bản khác (giaoduc.net.vn, vietnamdefence.com) ghi QĐ2 Đông Nam, QĐ4 Đông — chọn bản sau. Mục tiêu của QĐ1, QĐ4, Đoàn 232 theo kiến thức sẵn có, chưa kiểm từng dòng.)* | 5 cánh quân (4 quân đoàn + Đoàn 232) | Báo QĐND (`qdnd.vn`), Giáo dục Việt Nam (`giaoduc.net.vn`), `vietnamdefence.com`, Báo Nhân Dân (`nhandan.vn`), Bảo tàng Lịch sử Quốc gia (`baotanglichsu.vn`) — *(chưa mở được link gốc)* | Tư liệu chiến dịch 1975 | Thứ cấp chính thống | Trung bình — ⚠ (đủ để vẽ sơ đồ minh họa 5 mũi tên đỏ hội tụ; chỉ đặt tên mục tiêu của QĐ2 = Dinh Độc Lập là chắc nhất) |
| F3 | ⚠ **Mũi thọc sâu của Quân đoàn 2** nhắm Dinh Độc Lập gồm **Lữ đoàn xe tăng 203** và **Trung đoàn 66 (Sư đoàn 304)**; sáng 30/4 vượt **cầu Rạch Chiếc → xa lộ Biên Hòa → cầu Sài Gòn → Thị Nghè**, vào trung tâm theo **đại lộ Thống Nhất (nay đường Lê Duẩn)** tới cổng Dinh. *(Lộ trình ghép từ nhiều bản tóm tắt, chưa đối chiếu được bản đồ gốc.)* | 1 lữ đoàn xe tăng + 1 trung đoàn bộ binh | Báo QĐND (`qdnd.vn`), TTXVN (`vnanet.vn`), `vietnamplus.vn`, Hội trường Thống Nhất (`dinhdoclap.gov.vn`) — *(chưa mở được link gốc)* | Sáng 30/4/1975 | Thứ cấp chính thống | Trung bình — ⚠ (dùng được cho mũi tên QĐ2 trên sơ đồ minh họa; không đọc tên từng cây cầu nếu Claude chưa kiểm) |
| F4 | ⚠ **Khoảng 9h30 sáng 30/4/1975** (giờ Sài Gòn), ông Dương Văn Minh lên Đài phát thanh Sài Gòn kêu gọi binh sĩ hai bên ngừng nổ súng, "ở đâu ở đó", và nói đang **chờ gặp Chính phủ Cách mạng lâm thời để "bàn giao chính quyền"**. *(⚠ Một số tài liệu nước ngoài ghi giờ phát lời này khoảng 10h24 — kiến thức sẵn có, chưa kiểm.)* | ~9h30 (giờ SG) | VnExpress (`vnexpress.net`), Báo Thanh Hóa (`baothanhhoa.vn`), Hội trường Thống Nhất (`dinhdoclap.gov.vn`) — *(chưa mở được link gốc)* | 30/4/1975 | Thứ cấp | Trung bình — ⚠ (nói "sáng 30/4" là an toàn) |
| F5 | **Mốc sách giáo khoa:** **10 giờ 45 phút** ngày 30/4/1975 xe tăng và bộ binh tiến vào Dinh Độc Lập, bắt toàn bộ nội các Sài Gòn; **11 giờ 30 phút** lá cờ cách mạng tung bay trên nóc dinh. | 10h45 · 11h30 | SGK Lịch sử 12 (dẫn qua `24h.com.vn`, `tuyensinh247.com`, `vietjack.com`); Báo QĐND (`qdnd.vn`), Hà Nội Mới (`hanoimoi.vn`) — *(chưa mở được link gốc)* | 30/4/1975 | Thứ cấp (sách giáo khoa) | Trung bình (khớp nhiều nguồn) |
| F6 | **Xe tăng 843** — loại **T-54B** (Liên Xô), thuộc **Đại đội 4, Tiểu đoàn 1, Lữ đoàn xe tăng 203, Quân đoàn 2**. Kíp xe: Trung úy **Bùi Quang Thận** (Đại đội trưởng, trưởng xe), Hạ sĩ **Lữ Văn Hỏa** (lái xe), Trung sĩ **Thái Bá Minh** (pháo thủ số 1), Hạ sĩ **Nguyễn Văn Kỷ** (pháo thủ số 2). Xe đi đầu, **húc vào cổng phụ và bị kẹt** (một số bài ghi "chết máy"). | 1 xe, kíp 4 người | Báo QĐND (`qdnd.vn`), Dân trí (`dantri.com.vn`), Báo Nhân Dân (`nhandan.vn`), Cổng TTĐT Chính phủ (`chinhphu.vn`) — *(chưa mở được link gốc)* | 30/4/1975; bài 2015–2025 | Thứ cấp chính thống | Trung bình (đa nguồn khớp; "kẹt" khớp mọi nguồn, "chết máy" chỉ vài nguồn) |
| F7 | **Xe tăng 390** — loại **Type 59 / T-59** (Trung Quốc sản xuất), cùng **Đại đội 4, Lữ đoàn 203**. Kíp xe: Trung úy **Vũ Đăng Toàn** (Chính trị viên đại đội, trưởng xe), Trung sĩ **Nguyễn Văn Tập** (lái xe), Trung sĩ **Ngô Sỹ Nguyên** (pháo thủ số 1), Thiếu úy **Lê Văn Phượng** (pháo thủ số 2, thay người bị thương ở tuyến sau). Xe lao lên **húc đổ cổng chính**, vào sân dinh. | 1 xe, kíp 4 người | Báo Nhân Dân (`nhandan.vn`), Báo QĐND (`qdnd.vn`), Tuổi Trẻ (`tuoitre.vn`), Báo Vĩnh Long (`baovinhlong.vn`) — *(chưa mở được link gốc)* | 30/4/1975; bài 2015–2025 | Thứ cấp chính thống | Trung bình (đa nguồn khớp) |
| F8 | **Người cắm cờ:** Trung úy **Bùi Quang Thận** (trưởng xe 843) rời xe, mang **cờ Mặt trận Dân tộc Giải phóng miền Nam Việt Nam** chạy lên nóc dinh, hạ cờ cũ, kéo cờ lên lúc **11 giờ 30 phút** ngày 30/4/1975. | 11h30 (giờ SG) | Báo QĐND (`qdnd.vn`), Dân trí (`dantri.com.vn`), Hội trường Thống Nhất (`dinhdoclap.gov.vn`), Cổng TTĐT Hưng Yên (`hungyen.gov.vn`) — *(chưa mở được link gốc)* | 30/4/1975 | Thứ cấp chính thống | Trung bình (đa nguồn khớp; đây là bản chính thống) |
| F9 | ⚠ **Chênh múi giờ:** năm 1975 Sài Gòn dùng **GMT+8**, Hà Nội **GMT+7** → **11h30 ở Sài Gòn = 10h30 ở Hà Nội**. Các mốc 10h45 / 11h30 trong tư liệu là **giờ Sài Gòn lúc đó**. Sau đó miền Nam vặn chậm 1 giờ, thống nhất GMT+7 (ngày **13/6/1975** theo bài báo — ⚠ chưa kiểm văn bản gốc). | +1 giờ | Tiền Phong (`tienphong.vn`), Báo Pháp luật (`baophapluat.vn`), Báo Mới (`baomoi.com`) — *(chưa mở được link gốc)* | 1975; bài 2020s | Thứ cấp | Trung bình — ⚠ (chênh 1 giờ chắc; ngày 13/6/1975 chưa thấy văn bản gốc) |
| F10 | **Đại úy Phạm Xuân Thệ** (Phó Trung đoàn trưởng **Trung đoàn 66, Sư đoàn 304, Quân đoàn 2**) chỉ huy áp giải ông Dương Văn Minh và Thủ tướng Vũ Văn Mẫu từ Dinh Độc Lập sang **Đài phát thanh Sài Gòn**. | — | Báo QĐND (`qdnd.vn`), VOV (`vov.vn`), Cổng TTĐT Quảng Trị (`quangtri.gov.vn`) dẫn Kết luận 974 — *(chưa mở được link gốc)* | 30/4/1975; KL 2022 | Thứ cấp dẫn văn bản chính thức | Trung bình |
| F11 | **Kết luận số 974-KL/QUTW ngày 14/3/2022 của Thường vụ Quân ủy Trung ương** xác định: tại đài, Đại úy Phạm Xuân Thệ cùng cán bộ chiến sĩ Trung đoàn 66 **bắt đầu soạn** lời tuyên bố đầu hàng; đang soạn thì Trung tá **Bùi Văn Tùng** (Chính ủy Lữ đoàn 203) tới, **cùng Trung đoàn 66 hoàn chỉnh** để ông Dương Văn Minh đọc ghi âm; riêng **lời tuyên bố chấp nhận đầu hàng** do ông **Bùi Văn Tùng soạn và đọc**. **Kết luận không nói tới chuyện xe tăng nào vào cổng nào hay ai cắm cờ.** | 1 văn bản, 14/3/2022 | Cổng TTĐT Quảng Trị (`quangtri.gov.vn`), Đảng bộ Đà Nẵng (`dangbodanang.vn`), Báo Mới (`baomoi.com`) — *(chưa mở được link gốc; chưa đọc được nguyên văn Kết luận)* | 14/3/2022 | Thứ cấp dẫn văn bản chính thức | Trung bình (2 cổng TTĐT Đảng/chính quyền khớp nhau) |
| F12 | ⚠ **Giờ phát lời đầu hàng không điều kiện** trên Đài phát thanh Sài Gòn: **đầu giờ chiều 30/4/1975** — bài báo ghi khoảng **13h20–13h30**, có bài ghi "khoảng 13 giờ"; một bản tóm tắt lại ghi "11h30" (nhầm với mốc cắm cờ). Nội dung: ông Dương Văn Minh kêu gọi hạ vũ khí đầu hàng không điều kiện, chính quyền Sài Gòn giải thể; tiếp theo ông Bùi Văn Tùng đọc lời chấp nhận đầu hàng, tuyên bố Sài Gòn giải phóng hoàn toàn. | ~13h–13h30 (giờ SG, ⚠) | VnExpress (`vnexpress.net`), Báo Thanh Hóa (`baothanhhoa.vn`), Báo Bình Phước (`baobinhphuoc.com.vn`) — *(chưa mở được link gốc)* | 30/4/1975 | Thứ cấp | Trung bình — ⚠ (nói "đầu giờ chiều" thay vì giờ phút cụ thể) |
| F13 | **Bảo vật quốc gia:** "Xe tăng T-54B số hiệu 843" và "Xe tăng T-59 số hiệu 390" được công nhận trong **đợt 1** theo **Quyết định 1426/QĐ-TTg ngày 1/10/2012** của Thủ tướng. | Năm 2012 (đợt 1) | Cổng TTĐT Chính phủ (`chinhphu.vn`), Thư viện Pháp luật (`thuvienphapluat.vn`), Báo Nhân Dân (`nhandan.vn`) — *(chưa mở được link gốc)* | 1/10/2012 | Thứ cấp dẫn văn bản pháp luật | Trung bình (văn bản pháp luật, đa nguồn khớp) |
| F14 | ⚠ **Nơi lưu giữ xe gốc:** **843** ở **Bảo tàng Lịch sử Quân sự Việt Nam** (cơ sở mới Km6+500 Đại lộ Thăng Long, Hà Nội — mở cửa đón khách từ **1/11/2024** theo bài báo); **390** ở **Bảo tàng Tăng – Thiết giáp** (Hà Nội). *(⚠ Một bản tóm tắt ghi ngược lại hai bảo tàng; 4 bản khác — trong đó tóm tắt dẫn `chinhphu.vn` và `laodong.vn` — đều ghi như trên. Ngày mở cửa 1/11/2024 chỉ từ bài du lịch/tổng hợp.)* | 2 xe — 2 bảo tàng ở Hà Nội | Cổng TTĐT Chính phủ (`chinhphu.vn`), Lao Động (`laodong.vn`), VietNamNet (`vietnamnet.vn`), VnExpress (`vnexpress.net`), Báo Mới (`baomoi.com`) — *(chưa mở được link gốc)* | 2012–2025 | Thứ cấp | Trung bình — ⚠ (đọc "đang ở Hà Nội" là chắc; tên bảo tàng từng xe nên Claude kiểm thêm 1 nguồn gốc) |
| F15 | **Hai xe tăng trưng bày ở sân Dinh Độc Lập hôm nay không phải xe gốc 390 và 843** — là xe **cùng loại, cùng thời** (theo Ban quản lý di tích, dẫn qua báo). | — | Báo Cần Thơ (`baocantho.com.vn`), VnExpress (`vnexpress.net`) — *(chưa mở được link gốc)* | Bài 2020s | Thứ cấp | Trung bình (2 nguồn khớp; một bản tóm tắt khác nói nhầm "390 trưng bày ở sân Dinh") |
| F16 | ⚠ **Cánh cổng hôm nay:** các bản tóm tắt đều nói cổng bị húc đổ năm 1975 **đã được sửa/làm lại theo mẫu cũ**, nhưng **không nguồn nào nêu năm làm lại, ai làm, cổng cũ còn hay không**; vị trí "cổng chính" cũng lệch (bản ghi phía đường Nam Kỳ Khởi Nghĩa, bản ghi phía đại lộ Thống Nhất – nay Lê Duẩn). | — | Báo Mới (`baomoi.com`), Hội trường Thống Nhất (`dinhdoclap.gov.vn`), Báo Xây dựng (`baoxaydung.vn`) — *(chưa mở được link gốc)* | — | Thứ cấp, mô tả chung | **Thấp** — ⚠ chưa kiểm chứng (không dùng thành lời khẳng định trong kịch bản) |
| F17 | **Dinh Độc Lập (nay là Hội trường Thống Nhất):** do KTS **Ngô Viết Thụ** thiết kế, **khởi công 1/7/1962** (sau khi dinh cũ bị ném bom 2/1962), **khánh thành 31/10/1966**; xếp hạng **di tích quốc gia đặc biệt** đợt 1 theo **Quyết định 1272/QĐ-TTg ngày 12/8/2009**. | 1962 · 1966 · 2009 | Hội trường Thống Nhất (`dinhdoclap.gov.vn`), Cổng TTĐT Chính phủ (`chinhphu.vn`), VnExpress (`vnexpress.net`) — *(chưa mở được link gốc)* | 1962–2009 | Thứ cấp dẫn cơ quan quản lý | Trung bình |
| F18 | ⚠ **Nhầm lẫn kéo dài rồi được đính chính:** nhiều năm sau 1975, sách báo thường ghi **xe 843 húc đổ cổng chính**; ảnh của nữ phóng viên Pháp **Françoise Demulder** chụp trưa 30/4 (được biết tới rộng rãi khoảng **năm 1995**) cho thấy **xe 390 húc cổng chính**, xe 843 kẹt bên cạnh — góp phần xác định lại. | ~20 năm (1975 → ~1995) | Dân trí (`dantri.com.vn`), VietNamNet (`vietnamnet.vn`), Báo QĐND (`qdnd.vn`), Tuổi Trẻ (`tuoitre.vn`) — *(chưa mở được link gốc)* | Ảnh 1975; đính chính ~1995 | Thứ cấp | Trung bình — ⚠ (chuyện có nhầm lẫn rồi đính chính khớp nhiều nguồn; mốc "1995" và vai trò riêng của bức ảnh chưa kiểm bản gốc) |

### B2.1. Dòng thời gian trưa 30/4/1975 (giờ Sài Gòn GMT+8 · giờ Hà Nội GMT+7)

| Giờ SG | Giờ HN | Việc | Mã | Ghi chú |
|---|---|---|---|---|
| Sáng sớm → trước 10h | — | Mũi thọc sâu QĐ2 (Lữ đoàn 203 + Trung đoàn 66) vượt Rạch Chiếc, xa lộ Biên Hòa, cầu Sài Gòn, Thị Nghè | F3 | ⚠ lộ trình |
| ~9h30 | ~8h30 | Ông Dương Văn Minh lên đài kêu gọi ngừng bắn, chờ "bàn giao" | F4 | ⚠ có nguồn ghi 10h24 |
| 10h45 | 9h45 | Xe tăng và bộ binh vào dinh (mốc SGK) — xe 843 kẹt cổng phụ, xe 390 húc đổ cổng chính | F5, F6, F7 | có bài ghi "khoảng 10h45–11h00" |
| 11h30 | 10h30 | Bùi Quang Thận kéo cờ Mặt trận trên nóc dinh | F8, F9 | mốc chính thống |
| Sau 11h30 | — | Ông Dương Văn Minh, Vũ Văn Mẫu được áp giải sang Đài phát thanh Sài Gòn; soạn lời đầu hàng | F10, F11 | |
| ~13h–13h30 | ~12h–12h30 | Lời đầu hàng không điều kiện + lời chấp nhận đầu hàng phát trên đài | F11, F12 | ⚠ giờ lệch |

> **Khuyên dùng:** kịch bản đọc "11 giờ 30" (mốc chính thống, giờ Sài Gòn lúc đó) và nếu muốn tạo bất ngờ thì thêm "ở Hà Nội đồng hồ mới chỉ 10 giờ 30" (F9). Các mốc khác nói tròn ("sáng 30/4", "đầu giờ chiều").

### B2.2. Chỗ các nguồn kể khác nhau & bản nên theo

| Điểm | Các bản kể | Nên theo (kịch bản) |
|---|---|---|
| Xe nào húc đổ cổng chính | Bản cũ (trước ~1995): 843 · Bản hiện nay (QĐND, Nhân Dân, hồ sơ Bảo vật quốc gia): **843 kẹt cổng phụ, 390 húc đổ cổng chính** | Bản hiện nay (F6, F7, F18) |
| Xe nào vào trước | 843 đi đầu, tới cổng trước nhưng kẹt; 390 vào sân trước bằng cổng chính → "xe nào vào dinh đầu tiên" tùy cách hiểu | Nói rõ: 843 **tới** trước, 390 **húc đổ cổng chính** — không dùng chữ "đầu tiên" |
| Giờ xe tăng vào dinh | 10h45 (SGK) · "khoảng 10h45–11h00" · một số bài gộp "11h30 xe tăng húc cổng" | 10h45 (SGK) hoặc "gần trưa"; 11h30 chỉ dùng cho lá cờ |
| Giờ cắm cờ | 11h30 (chính thống) | 11h30 giờ Sài Gòn = 10h30 giờ Hà Nội (F9) |
| Ai cắm cờ | Bùi Quang Thận (chính thống, mọi nguồn chính thống) | Bùi Quang Thận (F8). Hồi ức về người dẫn đường lên nóc dinh lệch nhau → **không kể chi tiết đường lên nóc** |
| Câu bác "bàn giao" trong dinh | Có bài gán cho Trung tá **Bùi Văn Tùng** ("Các ông chẳng còn gì để bàn giao…"), có bài gán cho Đại úy **Phạm Xuân Thệ** (lời tương tự) | **Không trích nguyên văn, không gán cho người cụ thể.** Diễn ý: "phía Quân giải phóng bác chuyện bàn giao, yêu cầu đầu hàng không điều kiện" |
| Lệnh của trưởng xe 390 | "Cứ tông thẳng vào!" / "Lập tức đâm thẳng vào" (hồi ức, dẫn qua báo) | Nếu dùng: "theo hồi ức của kíp xe 390" và chỉ diễn ý "lệnh húc thẳng vào cổng" |
| Ai soạn lời đầu hàng | Tranh luận nhiều năm giữa phía Trung đoàn 66 và phía Lữ đoàn 203 | **Kết luận 974-KL/QUTW** (F11) — nếu kịch bản cần nói, nói "lời đầu hàng được soạn ngay tại đài" là đủ |
| Giờ phát lời đầu hàng | 13h20–13h30 · ~13h · (nhầm) 11h30 | "Đầu giờ chiều" (F12) |
| Bảo tàng giữ từng xe | Đa số: 843 → BT Lịch sử Quân sự VN, 390 → BT Tăng – Thiết giáp · 1 bản ghi ngược | Đa số (F14); Claude kiểm thêm trước khi đọc tên bảo tàng |
| Cổng hôm nay | "Làm lại theo mẫu cũ" — không năm, không nguồn gốc | **Không khẳng định** (F16). Câu kết an toàn: nói về hai xe tăng Bảo vật quốc gia, không nói cổng cũ/mới |

## B3. Dẫn chứng đắt giá (câu chuyện / ca cụ thể)

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **Chiếc xe đi đầu bị kẹt:** Trưa 30/4/1975, xe 843 của Trung úy Bùi Quang Thận dẫn đầu Đại đội 4 tới Dinh Độc Lập, lao vào cổng phụ — và mắc kẹt ngay trước đích. | Đúng nhịp "cách chuẩn tưởng thắng → hỏng" của DNA: đi đầu cả chặng đường dài mà kẹt ở mét cuối cùng — bất ngờ, căng thẳng, có thật. | Góc thấp sát mặt đường: xe tăng xanh ô liu phủ cành lá, số "843" trắng trên tháp pháo, mũi xe chúi vào cánh cổng phụ cong vênh, xích xe quay tại chỗ, khói xả đen (không người bị thương). | F6, F18 (`qdnd.vn`, `dantri.com.vn`, `chinhphu.vn`) |
| D2 | **Chiếc thứ hai húc đổ cổng chính:** Xe 390 (trưởng xe Vũ Đăng Toàn, lái xe Nguyễn Văn Tập) đi sau, thấy 843 kẹt liền lao thẳng vào cổng chính; cánh cổng sắt đổ, xe vào sân dinh. | Cú leo thang theo phút; cánh cổng là biểu tượng thị giác mạnh nhất của cả sự kiện (khán giả đã quen ảnh này). Kíp xe là người bình thường, không phải tướng lĩnh. | Cận vật thể: hai cánh cổng sắt bật tung, bản lề gãy, cận số "390"; cắt sang góc cao từ nóc dinh nhìn xuống xe tiến qua bãi cỏ tròn. Chữ số hiệu ghép bằng máy (không để AI vẽ chữ). | F7 (`nhandan.vn`, `qdnd.vn`, `tuoitre.vn`) |
| D3 | **Lá cờ của người trên chiếc xe bị kẹt:** Bùi Quang Thận rời xe 843, ôm cờ Mặt trận chạy vào dinh, lên nóc, kéo cờ lúc 11h30 — khi ấy đồng hồ Hà Nội mới chỉ 10h30. | Cú lật kép: người cắm cờ đến từ chính chiếc xe "thất bại"; và chi tiết hai chiếc đồng hồ lệch nhau một giờ hầu như chưa ai kể. Trang trọng, có cảm xúc. | Góc thấp từ sân thượng: cột cờ giữa nóc dinh, lá cờ nửa đỏ nửa xanh, sao vàng giữa, bung trong gió trưa; chia đôi khung (split) hai mặt đồng hồ "11:30 Sài Gòn" | "10:30 Hà Nội" (chữ do máy ghép). Nhân vật chibi vẽ theo khuôn chung, không giống mặt thật. | F8, F9 (`qdnd.vn`, `dinhdoclap.gov.vn`, `tienphong.vn`) |
| D4 | **Từ "bàn giao" đến "đầu hàng không điều kiện":** Sáng 30/4, ông Dương Văn Minh lên đài nói chờ để "bàn giao chính quyền". Trưa, Quân giải phóng vào dinh, bác chữ "bàn giao". Đầu giờ chiều, tại Đài phát thanh Sài Gòn, lời đầu hàng không điều kiện được phát đi, tiếp theo là lời chấp nhận đầu hàng — cuộc chiến khép lại. | Một chữ thay đổi ý nghĩa cả một kết cục; cho đoạn 2 của khung kể một "lập trường đối lập" **có nguồn** mà không cần chế giễu ai. | Phòng thu đài phát thanh cách điệu (micro kiểu cũ, máy ghi âm cuộn băng, đèn "ON AIR" — không chữ tiếng Anh, có thể dùng đèn đỏ trơn); sóng radio lan ra trên sa bàn thành phố. Nhân vật phía Sài Gòn vẽ trung tính, đứng/ngồi nghiêm, không biểu cảm hài. | F4, F11, F12 (`vnexpress.net`, `quangtri.gov.vn`) |
| D5 | ⚠ **Hai mươi năm nhầm số xe:** Suốt nhiều năm, sách báo ghi xe 843 húc đổ cổng chính; tới khoảng 1995, ảnh của nữ phóng viên Pháp Françoise Demulder giúp xác định chính xe 390 mới húc cổng chính. | Bất ngờ "sự thật bị đảo"; giải thích vì sao các nguồn kể khác nhau. | Bức ảnh cách điệu tay cầm (không chép ảnh tư liệu): khung ảnh đen trắng hai xe tăng ở cổng, kính lúp soi số hiệu. | F18 (`dantri.com.vn`, `vietnamnet.vn`) — ⚠ |

### B3.1. Nguyên liệu hình: tờ nhân vật, xe tăng, nền, bản đồ
> Phần lớn mô tả dưới đây từ kiến thức sẵn có và ảnh tư liệu nổi tiếng mà các bài báo mô tả; **chưa đối chiếu ảnh gốc** → ⚠. Dùng để viết prompt, Claude/chủ kênh soát bằng ảnh tư liệu trước khi vẽ (không chép ảnh tư liệu).

**Bộ đội năm 1975 (tờ nhân vật mới, khác trang phục 1954 của ep13–ep14):**
- Bộ binh chủ lực: **mũ cối** (mũ cứng bọc vải xanh, quân hiệu sao vàng nền đỏ ở trước), quân phục **xanh lá/ô liu** dài tay, túi ngực; **dép cao su** (dép lốp, quai chéo); súng **AK** đeo vai; ba lô con cóc, bi đông. Quân giải phóng miền Nam thường đội **mũ tai bèo** vải mềm xanh. Băng đỏ ở tay áo/ cánh tay khi vào thành phố — ⚠ có trong nhiều ảnh nhưng chưa kiểm, không bắt buộc.
- Lính xe tăng: **mũ lính tăng** bằng da/vải dày có đệm, vành ôm tai (kiểu Liên Xô), quân phục xanh; thường đứng ở cửa tháp pháo.
- Nhân vật có thật (Bùi Quang Thận, Vũ Đăng Toàn, Nguyễn Văn Tập, Bùi Văn Tùng, Phạm Xuân Thệ): vẽ theo khuôn chung, phân biệt bằng vai trò (cầm cờ / đứng tháp pháo / ngồi ghế lái / cầm giấy ở đài), **không dựng hình giống mặt** (rules.md mục 1).
- Phía chính quyền Sài Gòn (ông Dương Văn Minh, nội các, lính gác): vẽ **trung tính**, comple/quân phục màu xám nhạt hoặc kaki, không biểu cảm hài, không màu "quân xâm lược" (brief mục 6).

**Xe tăng:**
- **T-54B (843)** và **Type 59 (390)** gần như cùng dáng (Type 59 là bản Trung Quốc của T-54): tháp pháo tròn như nửa quả trứng úp, nòng pháo dài (100 mm), thân thấp, mỗi bên **5 bánh chịu lực lớn**, thùng nhiên liệu tròn ở chắn bùn sau. Màu **xanh ô liu**. Số hiệu sơn **trắng** trên hông tháp pháo. Trong ảnh trưa 30/4, xe **phủ cành lá ngụy trang**, có bộ đội ngồi trên xe — ⚠ theo mô tả ảnh tư liệu, chưa đối chiếu.
- Gợi ý vẽ: một khuôn xe dùng chung, chỉ đổi số hiệu (ghép chữ bằng máy).

**Dinh Độc Lập (nền 3D, không người):**
- Tòa nhà **trắng**, kiến trúc hiện đại: mặt tiền dài, **rèm hoa đá** dạng đốt trúc chạy ngang các tầng, mái bằng chìa rộng, **sân thượng có cột cờ ở giữa** (KTS Ngô Viết Thụ, F17). Trước dinh là **bãi cỏ hình tròn lớn** và đường xe vòng, hàng cây cao hai bên.
- **Cổng:** hàng rào và **cổng sắt** hai cánh mở giữa ở cổng chính, cổng phụ nhỏ hơn bên cạnh; ⚠ phía cổng phụ (trái/phải) và hướng cổng chính (nhìn ra đại lộ Thống Nhất – nay Lê Duẩn, hướng Nhà thờ Đức Bà) chưa đối chiếu ảnh gốc. Đừng vẽ chi tiết cổng như bản sao ảnh tư liệu.
- **Không đưa vào cảnh 1975** các thứ chỉ có hôm nay: trực thăng trưng bày trên nóc, hai xe tăng trưng bày trong sân (F15), biển du lịch.
- Lá cờ Bùi Quang Thận kéo: **cờ Mặt trận Dân tộc Giải phóng miền Nam** — nửa trên đỏ, nửa dưới xanh dương, sao vàng năm cánh ở giữa. Lá cờ cũ bị hạ: khuyên **không vẽ chi tiết** (chỉ thấy dây cờ hạ xuống, cờ mới bay lên) — giữ trung tính.

**Bản đồ tiến quân (1 cảnh `battle_map`, nhãn "Sơ đồ minh họa, không theo tỉ lệ", quân ta đỏ):**
- Sa bàn cách điệu Sài Gòn – Gia Định nhìn từ trên cao; điểm giữa = **Dinh Độc Lập**; mốc phụ: sân bay Tân Sơn Nhất (tây bắc trung tâm), sông Sài Gòn (phía đông), cầu Sài Gòn/xa lộ Biên Hòa (đông bắc).
- 5 mũi tên đỏ hội tụ (F2): Bắc (QĐ1), Tây Bắc (QĐ3 → Tân Sơn Nhất), Đông (QĐ4), Đông Nam (QĐ2 → **Dinh Độc Lập**, mũi tên nổi bật nhất, đi qua cầu Sài Gòn – F3), Tây – Tây Nam (Đoàn 232). Chỉ vẽ đúng 5 hướng này; không vẽ quân phía Sài Gòn thành khối "địch" lớn (brief: phía bên kia là người Việt — nếu cần thì vài chấm xanh nhỏ, trung tính).

## B4. Góc nhìn phản biện
- **Quan điểm 1 — Lệnh ngừng bắn buổi sáng góp phần giữ Sài Gòn ít đổ máu (góc nhìn được nhiều nhà nghiên cứu, cả trong và ngoài nước, nêu):** Lời kêu gọi "ở đâu ở đó, không nổ súng" của ông Dương Văn Minh sáng 30/4 (F4) khiến nhiều đơn vị phía Sài Gòn buông súng, nên trận đánh vào trung tâm diễn ra nhanh, thành phố gần như còn nguyên. → *Công bằng:* điều này **không mâu thuẫn** với bản chính thống — Quân giải phóng không chấp nhận "bàn giao" mà yêu cầu đầu hàng không điều kiện (F11, F12). Kịch bản có thể nói trung tính "Sài Gòn được giữ gần như nguyên vẹn" chỉ khi Claude tìm được nguồn; hồ sơ này **chưa có số liệu** về thiệt hại trong thành phố → không dùng.
- **Quan điểm 2 — "Ai đầu tiên" là câu hỏi sai (chiến công tập thể):** Nhiều năm có tranh luận giữa phía Lữ đoàn 203 và Trung đoàn 66, giữa xe 843 và xe 390, giữa ông Bùi Văn Tùng và ông Phạm Xuân Thệ (F11, F18). Lập luận mạnh nhất: xe tăng, bộ binh, biệt động, người dân dẫn đường cùng tạo ra khoảnh khắc ấy; việc Thường vụ Quân ủy Trung ương phải ra Kết luận 974 cho một chi tiết cho thấy hồi ức cá nhân dễ lệch. → *Hàm ý cho kịch bản:* kể hai xe như **một đại đội phối hợp** (843 kẹt → 390 mở cổng → người của 843 cắm cờ) thay vì "xe này thắng xe kia".
- **Quan điểm 3 — Giới hạn của mốc giờ:** Các mốc 10h45, 11h30 đến từ báo cáo và hồi ức; không có đồng hồ ghi hình chính xác; lại thêm chênh múi giờ (F9) và việc một số bài gộp "11h30 xe tăng húc cổng". → Chỉ đọc giờ phút cho mốc cắm cờ (11h30), các mốc khác nói tròn.
- **Giới hạn dữ liệu & điều chưa biết chắc:**
  - Chưa mở được trang gốc nào; chưa đọc nguyên văn Kết luận 974 và Quyết định 1426.
  - **Cánh cổng hôm nay** cũ hay mới, làm lại năm nào: **chưa biết** (F16).
  - Giờ phát chính xác lời đầu hàng; giờ phát lời ngừng bắn buổi sáng (9h30 hay 10h24) — chưa thống nhất.
  - Nguyên văn các câu đối đáp trong dinh — chỉ có qua hồi ức, gán cho những người khác nhau.
- **Góc Việt Nam (khán giả kênh):** Học sinh THCS–THPT thuộc mốc "11 giờ 30 ngày 30/4/1975" và hình ảnh xe tăng húc cổng (SGK, F5), nhưng hầu như không biết: (1) xe húc cổng chính và xe của người cắm cờ là **hai xe khác nhau**; (2) 11h30 là **giờ Sài Gòn lúc đó** — theo đồng hồ bây giờ là 10h30; (3) hai xe tăng đứng ở sân Dinh khi đi tham quan **không phải xe gốc**, xe gốc ở Hà Nội. Ngày 30/4 là ngày lễ lớn, đề tài nhạy cảm → giọng trang trọng, không chế giễu bên nào (brief mục 5–6).

## B5. Hiểu lầm phổ biến & sự thật bất ngờ (nguyên liệu cho hook)
1. **Nhiều người nghĩ:** xe 843 húc đổ cổng chính Dinh Độc Lập. → **Thực tế:** 843 đi đầu nhưng kẹt ở cổng phụ; **xe 390 húc đổ cổng chính** (F6, F7, F18).
2. **Nhiều người nghĩ:** người cắm cờ ngồi trên chiếc xe húc đổ cổng. → **Thực tế:** Bùi Quang Thận là trưởng **xe 843 — chiếc bị kẹt** (F6, F8).
3. **Nhiều người nghĩ:** "11 giờ 30" là giờ như đồng hồ hôm nay. → **Thực tế:** đó là giờ Sài Gòn (GMT+8); cùng lúc ấy Hà Nội là **10 giờ 30** (F9).
4. **Nhiều người nghĩ:** hai chiếc xe tăng trong sân Dinh Độc Lập là xe thật năm 1975. → **Thực tế:** đó là xe cùng loại; **xe gốc là Bảo vật quốc gia (2012), đang ở hai bảo tàng ở Hà Nội** (F13, F14, F15).
5. **Nhiều người nghĩ:** Kết luận 974-KL/QUTW phân xử chuyện xe tăng/cắm cờ. → **Thực tế:** kết luận này về **ai soạn lời tuyên bố đầu hàng** (F11).
6. **Nhiều người nghĩ:** chiến tranh kết thúc ngay lúc xe tăng húc cổng. → **Thực tế:** lá cờ lên lúc 11h30; lời đầu hàng không điều kiện chỉ được phát trên đài **đầu giờ chiều** (F8, F12).

## B6. Khoảng trống nội dung (video khác chưa nói)
> Không xem được YouTube trong phiên này; nhận định dựa trên các bài báo/kết quả tìm kiếm đã đọc và kiến thức chung — ⚠ chưa kiểm bằng cách xem video.
- Phần lớn nội dung 30/4 dạng ngắn dừng ở "xe tăng húc cổng, 11h30 cắm cờ", hay dùng lại ảnh/phim tư liệu, ít khi tách **hai xe – hai cổng – một người cắm cờ** thành một chuỗi nhân quả dễ nhớ.
- Hầu như không thấy ai kể **chênh múi giờ 11h30 / 10h30** — chi tiết lạ, dễ chia sẻ, kiểm chứng được.
- Hay nhầm số xe húc cổng chính (bản cũ), hay nói hai xe ở sân Dinh là xe gốc.
- Ít video nói rõ **Kết luận 974** thực ra phân xử chuyện gì.
- Lợi thế của kênh: kể bằng nhân vật chibi + sa bàn 3D, không phụ thuộc ảnh tư liệu có bản quyền.

## B7. Từ khóa
- **Chính:** Dinh Độc Lập (khớp brief `main_keyword`)
- **Phụ:** 30/4/1975 · xe tăng 390 · xe tăng 843 · xe tăng húc cổng Dinh Độc Lập · Bùi Quang Thận · cắm cờ Dinh Độc Lập · giải phóng miền Nam · Hội trường Thống Nhất · Chiến dịch Hồ Chí Minh · Bảo vật quốc gia xe tăng
- **Câu hỏi người xem hay tìm:** xe tăng nào húc đổ cổng Dinh Độc Lập? · ai cắm cờ trên nóc Dinh Độc Lập? · 11 giờ 30 ngày 30/4/1975 chuyện gì xảy ra? · xe tăng 390 bây giờ ở đâu? · xe tăng ở Dinh Độc Lập có phải xe thật không? · vì sao xe 843 bị kẹt?
- **Biến thể không dấu / chính tả:** dinh doc lap · xe tang 390 · xe tang 843 · 30 4 1975 · 30-4-1975 · bui quang than · hoi truong thong nhat · "Dinh Độc Lập" viết thường "dinh độc lập"

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)
> Hồ sơ không viết kịch bản. Câu hook chỉ là gợi ý ý tưởng, mọi chi tiết truy về `F#`.

**Góc 1 — "Cánh cổng thứ hai" (khuyên dùng — khớp nhất khung 5 đoạn của DNA)**
- *Hook gợi ý:* "Chiếc xe tăng đi đầu lao vào cổng Dinh Độc Lập — và kẹt cứng." (F6)
- *Khung:* (1) xe đi đầu kẹt ở cổng phụ, gần trưa 30/4 · (2) lập trường đối lập có nguồn: sáng hôm ấy ông Dương Văn Minh chờ "bàn giao" (F4) · (3) "cách chuẩn": xe đi đầu, cổng phụ — kẹt (F6) · (4) leo thang theo mốc: 10h45 xe 390 húc đổ cổng chính (F5, F7) → 11h30 người của chiếc xe bị kẹt kéo cờ trên nóc (F8, F9) · (5) cú lật + sự thật: không có "bàn giao" — đầu giờ chiều lời đầu hàng không điều kiện phát trên đài (F11, F12); kết bằng hai xe tăng nay là Bảo vật quốc gia (F13), không nhắc cánh cổng hôm nay (F16).
- *Số liệu/dẫn chứng chủ lực:* D1, D2, D3 · F5–F8, F13.
- *Cảm xúc chủ đạo:* hồi hộp → vỡ òa → trang trọng.

**Góc 2 — "Hai chiếc đồng hồ"**
- *Hook gợi ý:* "Lá cờ lên nóc Dinh Độc Lập lúc 11 giờ 30. Cùng lúc ấy, đồng hồ Hà Nội chỉ 10 giờ 30." (F8, F9)
- *Khung:* đất nước chia hai đến cả giờ đồng hồ → chuỗi mốc giờ trưa 30/4 (B2.1) → lá cờ → vài tuần sau hai miền chung một múi giờ (F9 ⚠ ngày 13/6/1975 — nếu dùng ngày cụ thể, Claude kiểm thêm).
- *Số liệu chủ lực:* F5, F8, F9 · D3.
- *Cảm xúc:* tò mò → xúc động "liền một dải" (khớp thông điệp brief mục 4).

**Góc 3 — "Một chữ: bàn giao hay đầu hàng"**
- *Hook gợi ý:* "Sáng 30/4/1975, Sài Gòn nói 'bàn giao'. Đến trưa, chữ ấy không còn." (F4, F11)
- *Khung:* lời phát thanh buổi sáng → xe tăng vào dinh → bác "bàn giao" (diễn ý, không trích, không gán người — B2.2) → lời đầu hàng soạn ngay tại đài (F11) → phát đầu giờ chiều (F12).
- *Số liệu chủ lực:* F4, F10, F11, F12 · D4.
- *Cảm xúc:* căng thẳng chính trị → khép lại. *Rủi ro:* nhiều lời nói của người thật → dễ phạm luật "không gán lời"; khó hình ảnh hóa hơn góc 1.

## B9. Nguồn tham khảo đầy đủ
> Tất cả đọc **qua bản tóm tắt của công cụ tìm kiếm**, **chưa mở được link gốc** — vì vậy không ghi URL.

**Bậc 1–2 (cơ quan nhà nước, báo chính thống):**
- Cổng TTĐT Chính phủ — `chinhphu.vn` (QĐ 1426/QĐ-TTg 2012; QĐ 1272/QĐ-TTg 2009)
- Thư viện Pháp luật — `thuvienphapluat.vn` (văn bản QĐ 1426, tổng hợp sự kiện)
- Cổng TTĐT tỉnh Quảng Trị — `quangtri.gov.vn` (nội dung Kết luận 974-KL/QUTW)
- Đảng bộ TP Đà Nẵng — `dangbodanang.vn` (Kết luận 974)
- Hội trường Thống Nhất (Dinh Độc Lập) — `dinhdoclap.gov.vn` (kiến trúc, diễn biến 30/4)
- Cục Di sản văn hóa — `dsvh.gov.vn` (vị trí di tích)
- Báo Quân đội nhân dân — `qdnd.vn`; Báo Nhân Dân — `nhandan.vn`; TTXVN — `vnanet.vn`, `vietnamplus.vn`; VOV — `vov.vn`; Báo Đại biểu Nhân dân — `daibieunhandan.vn`; Cổng TTĐT Hưng Yên — `hungyen.gov.vn`; Bảo tàng Lịch sử Quốc gia — `baotanglichsu.vn`
- Báo lớn: VnExpress — `vnexpress.net`; Tuổi Trẻ — `tuoitre.vn`; Tiền Phong — `tienphong.vn`; Dân trí — `dantri.com.vn`; Lao Động — `laodong.vn`; VietNamNet — `vietnamnet.vn`; Hà Nội Mới — `hanoimoi.vn`; Báo Pháp luật — `baophapluat.vn`; Báo Cần Thơ — `baocantho.com.vn`; Báo Vĩnh Long — `baovinhlong.vn`; Báo Thanh Hóa — `baothanhhoa.vn`; Báo Bình Phước — `baobinhphuoc.com.vn`; Báo Xây dựng — `baoxaydung.vn`; Giáo dục Việt Nam — `giaoduc.net.vn`
- Sách giáo khoa Lịch sử 12 (mốc 10h45 / 11h30) — dẫn qua trang học tập (`24h.com.vn`, `tuyensinh247.com`, `vietjack.com`)

**Bậc 3–4 (chỉ để đối chiếu, không làm nguồn số liệu):** `cauchuyenlichsu.vn`, `baomoi.com` (trang tổng hợp), `vietnamdefence.com`, Wikipedia tiếng Việt, blog, `hdvlocal.com`, `reddit.com`, YouTube.

**Chưa tiếp cận được (nên có nếu Claude kiểm thêm):** nguyên văn Kết luận 974-KL/QUTW; hồ sơ Bảo vật quốc gia của Cục Di sản văn hóa; trang hiện vật của Bảo tàng Lịch sử Quân sự Việt Nam và Bảo tàng Tăng – Thiết giáp; sách *Lữ đoàn xe tăng 203* hoặc lịch sử Quân đoàn 2 (NXB QĐND); thông tin của Hội trường Thống Nhất về cánh cổng.

## B10. Giả định & giới hạn của hồ sơ
- **Truy cập web:** có công cụ tìm kiếm nhưng chỉ đọc được bản tóm tắt; **không mở được trang gốc nào** → không ghi URL, mọi dòng tối đa "Trung bình", `confidence: medium`. Có 3 lần bản tóm tắt tự mâu thuẫn (bảo tàng giữ từng xe; "390 trưng bày ở sân Dinh"; "9h30 xe tăng vào dinh") — đã ghi rõ và theo bản đa số.
- **Giả định:** (1) Sự kiện là trưa 30/4/1975 (theo brief, G0 đã duyệt). (2) Các mốc giờ trong tư liệu tiếng Việt là giờ Sài Gòn lúc đó (GMT+8) — theo bài Tiền Phong/Pháp luật. (3) Phía chính quyền Sài Gòn gọi trung tính là "chính quyền Sài Gòn". (4) Hướng của 5 cánh quân theo bản QĐ2 = Đông Nam, QĐ4 = Đông. (5) Tên model ghi theo phiên chạy: Claude Opus 5.5 (High).
- **Chỗ cần Claude kiểm trước khi viết** (rủi ro cao): F14 (bảo tàng nào giữ xe nào), F16 (cánh cổng hôm nay — khuyên không nói), F12 (giờ phát lời đầu hàng), F9 (ngày thống nhất múi giờ nếu đọc ngày), F2 (mục tiêu từng cánh quân nếu đọc tên).
- **Không gán lời cho người thật:** hồ sơ **không xác nhận được nguyên văn** câu đối đáp nào trong dinh (bản kể gán cho hai người khác nhau). Chỉ hai câu có cơ sở văn bản: lời phát thanh buổi sáng và lời đầu hàng/chấp nhận đầu hàng trên đài (F4, F12) — nếu trích, chỉ trích ý.
- **Luật dự án mục 5 đoạn (2) "sự coi thường":** tập này **không có câu coi thường nào có nguồn**; đề xuất thay bằng lập trường "bàn giao" buổi sáng (F4) — trung tính, không chế giễu (brief mục 6).
- **Không chạy lệnh shell** trong phiên (theo lời giao việc): chưa chạy `studio.mjs validate`/`gate` — Claude kiểm.
- **Tự kiểm Bước 12 (đếm tay):**
  - [x] Câu hỏi chính rõ; 6 câu hỏi phụ bao đủ 5 đoạn + phần "chỗ nguồn khác nhau"
  - [x] B2: **18 số liệu** F1–F18 liên tục (Short ≤ 3 phút cần ≥ 4)
  - [x] Mọi dòng B2 có nguồn + ngày; **10 dòng gắn ⚠** (F1, F2, F3, F4, F9, F12, F14, F16, F18 và lưu ý trong F6 không gắn ⚠ — đếm lại: F1, F2, F3, F4, F9, F12, F14, F16, F18 = **9 dòng ⚠**; F16 là "Thấp")
  - [x] Không có URL nào (chỉ tên miền)
  - [x] 5 dẫn chứng (D1–D4 đủ 4 yếu tố; D5 gắn ⚠)
  - [x] 3 quan điểm phản biện + giới hạn dữ liệu
  - [x] Có góc Việt Nam (B4)
  - [x] B10 ghi giả định, giới hạn, mức truy cập web
  - [x] `gate_status: review`; chỉ sửa file này

## B11. Claude kiểm chéo (2026-12-07)

> Antigravity không mở được trang gốc nào (B10), nên Claude tra web lại các điểm then chốt trước khi trình G1. Kết quả dưới đây là bổ sung của Claude, không sửa bảng B2; kịch bản theo cột "Dùng thế nào".

| Mã | Kết quả kiểm | Nguồn Claude đã thấy | Dùng thế nào |
|---|---|---|---|
| F13 | ✓ Quyết định **1426/QĐ-TTg ngày 1/10/2012** công nhận Bảo vật quốc gia (đợt 1) | [LuatVietnam — Decision 1426/QD-TTg](https://english.luatvietnam.vn/decision-no-1426-qd-ttg-dated-october-01-2012-of-the-prime-minister-on-recognization-of-national-precious-objects-73819-doc1.html) · [Tiền Phong — Hành trình trở thành bảo vật quốc gia của xe tăng 390](https://tienphong.vn/hanh-trang-nguoi-linh/603959/Hanh-trinh-tro-thanh-bao-vat-quoc-gia-cua-xe-tang-390-tpp.html) | Dùng: "năm 2012, hai xe được công nhận Bảo vật quốc gia" |
| F14 | ✓ Xe **843** ở Bảo tàng Lịch sử Quân sự Việt Nam; xe **390** ở Bảo tàng Tăng – Thiết giáp (đều ở Hà Nội) — nhiều nguồn khớp | [Lao Động — xe tăng 843](https://news.laodong.vn/du-lich/tin-tuc/muc-so-thi-xe-tang-843-huc-do-cong-phu-dinh-doc-lap-ngay-3041975-1499562.html) · [Thư viện Pháp luật — xe tăng 390 trưng bày ở đâu](https://thuvienphapluat.vn/hoi-dap-phap-luat/chiec-xe-tang-huc-do-cong-chinh-dinh-doc-lap-mang-so-hieu-bao-nhieu-xe-tang-390-trung-bay-o-dau-138048807.html) | Dùng được; câu kết nói "xe gốc nay ở Hà Nội" là đủ |
| F6 · F7 · F8 | ✓ 843 (Bùi Quang Thận) kẹt ở cổng phụ; 390 (Vũ Đăng Toàn, lái Nguyễn Văn Tập) húc đổ cổng chính; Bùi Quang Thận cắm cờ trên nóc dinh lúc 11h30. **Biến thể:** có bài nói 843 húc cổng phụ nhiều lần trước khi kẹt, có bài ghi 843 tới cửa dinh khoảng 10h15; lệnh "Cứ tông thẳng vào" là hồi ức kíp 390 | [Nhân Dân — Chuyện về kíp xe tăng 390](https://special.nhandan.vn/chuyen-ve-kip-xe-tang-390/index.html) · [VietNamNet — trưởng xe tăng đầu tiên](https://vietnamnet.vn/truong-xe-tang-dau-tien-huc-do-cong-dinh-doc-lap-la-nguoi-tinh-nao-2275856.html) · [VOV — người cắm cờ trên Dinh Độc Lập](https://vov.vn/blog/tran-dang-khoa-vinh-biet-nguoi-cam-co-tren-dinh-doc-lap-214699.vov) · [Đại biểu Nhân dân — thời khắc xe tăng húc đổ cổng](https://daibieunhandan.vn/thoi-khac-lich-su-xe-tang-huc-do-cong-dinh-doc-lap-post411060.html) | Dùng trình tự 843 kẹt → 390 húc cổng chính → người của 843 cắm cờ. Không nói số lần húc |
| F5 | ⚠ Giờ xe tăng vào cổng **không thống nhất**: SGK 10h45; một trang Nhân Dân ghi "11 giờ 30 phút xe tăng băng qua cánh cổng sắt" | [Nhân Dân — Chiến dịch Hồ Chí Minh](https://special.nhandan.vn/chiendichHoChiMinh_doclapdantoc/index.html) | Xe tăng: nói "gần trưa 30/4". Chỉ đọc "11 giờ 30" cho lá cờ |
| F9 | ✓ Miền Nam dùng GMT+8, nhanh hơn Hà Nội 1 giờ, tới **13/6/1975** cả nước thống nhất GMT+7. ⚠ **Chưa thấy nguồn nào nói thẳng** mốc "11 giờ 30" trong sách báo là giờ Sài Gòn — "10 giờ 30 ở Hà Nội" mới là suy ra | [Tiền Phong — Trước năm 1975, Việt Nam sử dụng 2 múi giờ](https://tienphong.vn/xa-hoi/8102/Truoc-nam-1975-Viet-Nam-su-dung-2-mui-gio.html) · [Báo Văn hóa — cả nước thống nhất múi giờ GMT+7](https://baovanhoa.vn/doi-song/ca-nuoc-thong-nhat-su-dung-mui-gio-gmt7-236411.html) | **Không dùng** câu "Hà Nội mới 10 giờ 30" (góc B8-2) khi chưa có nguồn nói rõ 11h30 là giờ Sài Gòn |
| F11 | ⚠ Chỉ thấy một tài liệu nhắc Kết luận 974-KL/QUTW, không thấy nguyên văn hay bài báo chính thống trong lần tra này | — | Không nhắc Kết luận 974; nếu cần chỉ nói "lời đầu hàng được soạn ngay tại đài" |
| F12 | Một bài phân tích nhắc lời đầu hàng phát lúc **13h30** — khớp khoảng 13h–13h30 của F12 | (kết quả tìm kiếm, chưa mở bài) | Giữ "đầu giờ chiều" |

**Kết luận của Claude:** đủ chắc để viết kịch bản theo **góc 1 "Cánh cổng thứ hai"** (B8) — mọi chi tiết chính (hai xe, hai cổng, người cắm cờ, 11h30, Bảo vật quốc gia 2012, xe gốc ở Hà Nội) đã có nguồn báo chính thống. Không dùng: "10 giờ 30 Hà Nội", Kết luận 974, cánh cổng hôm nay cũ hay mới, nguyên văn đối đáp trong dinh.
