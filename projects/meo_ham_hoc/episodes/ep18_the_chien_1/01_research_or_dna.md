---
ep_id: ep18_the_chien_1
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"
approved_at: 2026-12-08
gate_notes: "Chủ kênh gõ /approve ep18_the_chien_1 G1 (2026-12-08) — hồ sơ nghiên cứu agy (Claude Opus 5.5), 39 số liệu F1–F39 (12 ⚠), Claude kiểm chéo F1, F29, F31, F36 bằng tìm kiếm web."
produced_by: Antigravity (skill 02)
model: "Claude Opus 5.5 (High) — claude-opus-5-5-high, chạy trong agy"
dna_file: null              # chế độ B, không mượn DNA (brief: dna_ref null)
confidence: medium          # low | medium | high
updated: 2026-12-08
---

# Hồ sơ nghiên cứu / DNA — ep18_the_chien_1

> Hồ sơ nghiên cứu chuyên sâu (chế độ B, skill 02). Đã xóa PHẦN A đúng quy trình.
> Xong: `gate_status: review`. Chủ kênh duyệt bằng `/approve ep18_the_chien_1 G1`.
>
> **Bước 0 — Kiểm tra đầu vào:**
> - **0.1** `00_input_brief.md` tồn tại, `gate_status: approved` (chủ kênh duyệt 2026-12-08) — **ĐẠT** *(kiểm bằng đọc trực tiếp frontmatter; không chạy được `studio.mjs gate` trong phiên headless này — Claude sẽ kiểm)*.
> - **0.2** Brief có `topic` và mục *"Ý tưởng / câu hỏi trung tâm"* rõ ràng, kèm khung 7 chương — **ĐẠT**.
> - **0.3** Truy cập web: có công cụ `search_web`, nhưng **chỉ đọc được bản tóm tắt kết quả tìm kiếm, không mở trực tiếp được trang gốc** (link trả về là link chuyển hướng). → Làm đủ 12 bước; **không ghi URL nào**, chỉ ghi tên tổ chức / tác giả / công trình + tên miền xuất hiện trong kết quả, kèm *(chưa mở trực tiếp link gốc)*; `confidence: medium`; độ tin cậy từng dòng tối đa **Trung bình**; dòng có chênh lệch giữa các nguồn hoặc chỉ có một nguồn thứ cấp gắn `⚠`.
> - **0.4** `dna_ref: null` — không có DNA. Đã đọc `formats/video_dai/rules.md` (hook ≤ 15 giây, ≥ 3 chương ≥ 10 giây), `projects/meo_ham_hoc/rules.md` (bản đồ kiểu SGK, chỉ vẽ đường tiến quân có trong G1; người thật thời cận – hiện đại không dựng giống mặt; không máu) và brief mục 2, 5, 6, 8. Cấu trúc 7 chương "domino" cần: mỗi chương 1 câu hỏi treo + 1 sự kiện "domino đổ" có ngày tháng; 4–5 cảnh bản đồ có dữ liệu địa danh; khoảng 130–165 giây (20–25% của 660 giây) nguyên liệu Việt Nam có nguồn.

---

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành (≤ 7 dòng)

1. **Ngòi nổ:** Sáng 28/6/1914 ở Sarajevo, quả bom đầu tiên ném trượt; đoàn xe đổi lộ trình để vào bệnh viện thăm người bị thương nhưng **không ai báo cho tài xế** → xe của Thái tử Áo-Hung rẽ nhầm vào phố Franz Joseph, dừng lại để lùi, đúng chỗ Gavrilo Princip (19 tuổi) đang đứng (F1–F2).
2. **37 ngày domino:** Đức "khống chỉ" ủng hộ Áo-Hung (5–6/7) → tối hậu thư 48 giờ (23/7) → Áo-Hung tuyên chiến với Xéc-bi (28/7, đúng 1 tháng sau vụ ám sát) → Nga tổng động viên (30/7) → Đức tuyên chiến với Nga (1/8), Pháp (3/8), tràn vào Bỉ → Anh tuyên chiến (4/8). Từ phát súng tới khi 5 cường quốc vào cuộc: **37 ngày** (F10–F12).
3. **Nghịch lý đánh nhanh:** Kế hoạch Đức định hạ Pháp trong ~6 tuần; bị chặn ở sông Marne (5–12/9/1914), mặt trận phía Tây đông cứng thành chiến hào dài ~700 km; trận Somme 141 ngày chỉ tiến tối đa ~10 km. Cuộc chiến "sẽ sớm xong" kéo dài **1.567 ngày** (F13–F20, F23).
4. **Lăng kính Việt Nam:** Khoảng **93.000 người Đông Dương** (SGK: "gần 10 vạn"), phần lớn là người Việt, bị đưa sang Pháp — hơn một nửa là **lính thợ** trong nhà máy vũ khí, xưởng thuốc súng; khoảng 1.500–2.900 người không trở về (số liệu chênh, F29–F31). Thế chiến còn là bối cảnh cuộc vận động khởi nghĩa của vua Duy Tân (5/1916) (F34).
5. **Kết cục:** Đình chiến 11 giờ ngày 11/11/1918; Hòa ước Véc-xai ký **28/6/1919 — tròn 5 năm sau vụ Sarajevo**, trong chính Phòng Gương nơi Đế quốc Đức được tuyên bố năm 1871; Đức mất ~13% lãnh thổ châu Âu, mọi thuộc địa, quân đội ≤ 100.000 người, nhận Điều 231 (F23, F26–F27).
6. **Tiếng nói bị gạt đi:** Ngày 18/6/1919, *Bản yêu sách của nhân dân An Nam* (8 điểm, ký tên Nguyễn Ái Quốc thay mặt nhóm người An Nam yêu nước) gửi tới Hội nghị — **không đòi độc lập ngay, chỉ đòi quyền tự do, bình đẳng** — và không được xem xét (F35–F37).
7. **Rủi ro chính:** con số thương vong (SGK "10 triệu chết" vs nghiên cứu hiện đại 15–22 triệu), số người Việt tử vong ở Pháp, câu "đình chiến 20 năm" của Foch (gần như chắc là giai thoại) — xem B4, B5.

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** Vì sao hai phát súng ở Sarajevo ngày 28/6/1914 — sau khi xe của Thái tử Áo-Hung rẽ nhầm đường — chỉ trong 37 ngày đã kéo năm cường quốc châu Âu vào một cuộc chiến kéo dài hơn 4 năm; cuộc chiến bên kia bán cầu ấy chạm tới Việt Nam ra sao; và vì sao hòa ước khép lại nó lại gieo mầm cho Thế chiến 2?
- **Câu hỏi phụ** (khớp khung 7 chương của brief):
  1. *(Ch.1 — Mở đầu)* Chuỗi sai sót nào trong buổi sáng 28/6/1914 đặt chiếc xe trước mặt Princip? Chi tiết nào có thật, chi tiết nào là giai thoại (bánh mì kẹp, biển số xe)?
  2. *(Ch.2 — Thùng thuốc súng)* Hai khối liên minh hình thành thế nào (1882, 1907), cuộc chạy đua vũ trang và chênh lệch thuộc địa giữa các cường quốc lớn tới đâu? Việt Nam đứng ở đâu trong bức tranh thuộc địa ấy?
  3. *(Ch.3 — Domino tháng 7)* Các mốc tối hậu thư, tổng động viên, tuyên chiến từ 5/7 đến 4/8/1914 diễn ra theo thứ tự nào?
  4. *(Ch.4 — "Về nhà trước Giáng sinh")* Kế hoạch đánh nhanh của Đức là gì, vì sao vỡ ở sông Marne, chuyện taxi Paris thật đến đâu, và vì sao mặt trận đông cứng thành chiến hào?
  5. *(Ch.5 — Bế tắc + người Việt)* Vũ khí mới (hơi độc, xe tăng) và các trận đánh dài hàng tháng (Véc-đoong, Xôm) đổi được bao nhiêu đất? Bao nhiêu người Việt bị đưa sang Pháp, họ làm gì, ở đâu, bao nhiêu người không trở về?
  6. *(Ch.6 — Domino cuối)* Vì sao Mỹ tham chiến (1917), Nga rút lui (1918), và đình chiến 11/11/1918 diễn ra thế nào? Cái giá cuối cùng (thương vong, 4 đế quốc sụp đổ)?
  7. *(Ch.7 — Véc-xai 1919)* Hòa ước áp những điều khoản gì lên Đức, vì sao bị coi là gieo mầm chiến tranh mới, và Bản yêu sách của nhân dân An Nam đòi gì, số phận ra sao?

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.
> **Lưu ý độ tin cậy:** phiên headless chỉ đọc được bản tóm tắt của công cụ tìm kiếm, không mở trực tiếp trang gốc. Theo luật *không bịa URL*, cột Nguồn ghi tên tổ chức / tác giả / công trình + tên miền xuất hiện trong kết quả, kèm *(chưa mở trực tiếp link gốc)*. Độ tin cậy tối đa: **Trung bình** (đa nguồn khớp). Dòng `⚠` = các nguồn chênh nhau, hoặc chỉ có nguồn thứ cấp đơn lẻ → dùng cách nói đề xuất ở cột cuối.
> **"Thương vong" ≠ "chết":** số *thương vong* (casualties) gồm chết + bị thương + mất tích + bị bắt. Kịch bản không được đọc số thương vong thành số người chết.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | **Chiếc xe rẽ nhầm ở Sarajevo:** Sáng 28/6/1914, Thái tử Áo-Hung Franz Ferdinand và vợ là bà Sophie thăm Sarajevo (Bô-xni-a, khi đó thuộc Áo-Hung). Một quả bom ném vào đoàn xe bị trượt, làm bị thương người trong đoàn tùy tùng. Đoàn đổi lộ trình để vào bệnh viện thăm người bị thương, nhưng **tài xế (Leopold Lojka, người Séc) không được báo** nên vẫn rẽ phải từ kè Appel vào **phố Franz Joseph** theo lộ trình cũ; khi được quát là đi sai, xe **dừng lại để lùi** — đúng chỗ Gavrilo Princip đứng (gần cửa hàng thực phẩm Schiller) — và Princip bắn hai phát, cả hai vợ chồng thiệt mạng. *(⚠ Chi tiết "xe chết máy khi lùi" có nguồn ghi, có nguồn chỉ ghi "dừng lại"; giờ nổ súng ~10 giờ 50 – 11 giờ.)* | 28/6/1914; 2 người thiệt mạng; 2 lần tấn công (bom, rồi súng) | Encyclopaedia Britannica (`britannica.com`); Wikipedia (*Assassination of Archduke Franz Ferdinand*); `museoliber.org`; `historycollection.com` — *(chưa mở trực tiếp link gốc)* | 28/6/1914 | Thứ cấp (bách khoa thư, bảo tàng, tổng hợp) | Trung bình (đa nguồn khớp phần chính) |
| F2 | **Nhóm ám sát & Princip:** Có **7 người** bố trí dọc lộ trình; người ném bom là **Nedeljko Čabrinović**. **Gavrilo Princip 19 tuổi** — luật Áo-Hung chỉ xử tử người từ 20 tuổi, nên ông bị án tối đa **20 năm tù**; chết vì lao xương trong nhà tù pháo đài Theresienstadt (Terezín) ngày **28/4/1918**, vài tháng trước khi chiến tranh kết thúc. | 7 người; Princip 19 tuổi; án 20 năm; chết 28/4/1918 | Encyclopaedia Britannica (`britannica.com`); `aspeninstitutece.org`; `historycrunch.com`; Wikipedia — *(chưa mở trực tiếp link gốc)* | 1914–1918 | Thứ cấp | Trung bình |
| F3 | **"Princip đang ăn bánh mì kẹp" là giai thoại không có thật:** Nhà sử học – nhà báo **Mike Dash** (tạp chí *Smithsonian*, 2011) chỉ ra hồ sơ phiên tòa, báo cáo cảnh sát và hồi ký của nhóm ám sát **không hề nhắc** chuyện Princip ăn gì; chuyện bánh mì kẹp lan rộng từ các chương trình truyền hình/sách phổ thông những năm 2000. | 0 tư liệu gốc nhắc tới bánh mì kẹp | Mike Dash, *Smithsonian Magazine* (`smithsonianmag.com`, 2011); `warandsandwiches.com` — *(chưa mở trực tiếp link gốc)* | 2011 (phân tích) | Thứ cấp phân tích | Trung bình (dùng để **bác** giai thoại, không kể như thật) |
| F4 | ⚠ **Biển số xe "A III 118":** Biển số chiếc xe Gräf & Stift chở Thái tử được ghi là **AIII-118**; người đời sau đọc thành "Armistice 11-11-18" (ngày đình chiến). Đây là **trùng hợp ngẫu nhiên** — biển số cấp theo thứ tự hành chính, không "tiên tri" gì. | AIII-118 | `sarajevotimes.com`; Wikipedia — *(chưa mở trực tiếp link gốc)* | 1914 (biển số); giai thoại về sau | Thứ cấp | Thấp–Trung bình ⚠ (chỉ dùng như "trùng hợp kỳ lạ", có rào; không bắt buộc dùng) |
| F5 | **Hai khối liên minh:** **Liên minh Tay ba (1882):** Đức, Áo-Hung, Ý. **Khối Hiệp ước (1907):** Anh, Pháp, Nga — hoàn tất bằng Hiệp ước Anh–Nga 1907, nối tiếp liên minh Pháp–Nga (1894) và Hiệp ước thân thiện Anh–Pháp (1904). SGK Việt Nam gọi là **phe Liên minh** và **phe Hiệp ước**. | 1882; 1894; 1904; 1907 | `lumenlearning.com`; Wikipedia; `historycrunch.com`; SGK Lịch sử (qua `studocu.vn`, `loigiaihay.com`) — *(chưa mở trực tiếp link gốc)* | 1882–1907 | Thứ cấp / SGK | Trung bình |
| F6 | **Phe không cố định:** **Ý** thuộc Liên minh Tay ba nhưng **trung lập năm 1914**, ký mật ước London với phe Hiệp ước (4/1915) rồi tham chiến bên Hiệp ước (5/1915). **Đế quốc Ottoman** vào phe Liên minh cuối 10/1914; **Bulgaria** vào phe Liên minh 10/1915. | Ý: trung lập 1914 → Hiệp ước 5/1915; Ottoman 10/1914; Bulgaria 10/1915 | `1914-1918-online.net`; Wikipedia; `lumenlearning.com` — *(chưa mở trực tiếp link gốc)* | 1914–1915 | Thứ cấp học thuật | Trung bình (**quan trọng cho bản đồ 1914:** Ý không tô xanh) |
| F7 | ⚠ **Chênh lệch thuộc địa năm 1914 (bảng SGK):** Anh ~**33,5** triệu km² thuộc địa; Pháp ~**10,6–11,1** triệu km²; Đức ~**2,9–3,4** triệu km² ("đế quốc trẻ" đến muộn). Việt Nam (trong Đông Dương thuộc Pháp) nằm trong phần thuộc địa của Pháp. | Anh ~33,5 · Pháp ~10,6–11,1 · Đức ~2,9–3,4 (triệu km²) | Bảng SGK Lịch sử (qua `gauthmath.com`, `loigiaihay.com`, `hoidap247.com`, `studocu.vn`) — *(chưa mở trực tiếp link gốc)* | 1914 | Thứ cấp (trang giải bài trích SGK) | Thấp–Trung bình ⚠ (các bản SGK ghi khác nhau → nói "Anh có thuộc địa rộng gấp khoảng 10 lần Đức", không đọc số lẻ) |
| F8 | ⚠ **Chạy đua hải quân Anh – Đức:** Năm **1906** Anh hạ thủy **HMS Dreadnought**, khiến mọi thiết giáp hạm cũ lỗi thời, mở ra cuộc đua mới với Đức. Tới 8/1914, Anh có khoảng **29** tàu chiến lớn kiểu dreadnought, Đức khoảng **17**. | 1906; ~29 vs ~17 (1914) | `worldhistory.org`; `gcsehistory.com`; `1914-1918-online.net`; Wikipedia — *(chưa mở trực tiếp link gốc)* | 1906–1914 | Thứ cấp | Trung bình ⚠ (số tàu chênh 29–32 tùy cách đếm → nói "gần gấp đôi") |
| F9 | ⚠ **Chi tiêu quân sự tăng vọt:** Tổng chi quân sự của các cường quốc châu Âu tăng **hơn 50% (giá thực)** trong giai đoạn **1908–1913**. | > 50% (1908–1913) | Wikipedia (*Arms race / Causes of WWI*); `navalism.org` — *(chưa mở trực tiếp link gốc)* | 1908–1913 | Thứ cấp | Thấp–Trung bình ⚠ (chưa truy được nguồn gốc; nói "tăng mạnh" nếu không muốn đọc số) |
| F10 | **"Tấm séc khống":** Ngày **5–6/7/1914**, Đức cam kết ủng hộ **vô điều kiện** mọi biện pháp Áo-Hung chọn để trừng phạt Xéc-bi. | 5–6/7/1914 | `history.com`; `historycrunch.com`; `worldhistory.org` — *(chưa mở trực tiếp link gốc)* | 7/1914 | Thứ cấp | Trung bình |
| F11 | **Tối hậu thư & tuyên chiến đầu tiên:** **23/7/1914** Áo-Hung gửi Xéc-bi tối hậu thư, hạn **48 giờ**, với những yêu sách được soạn để khó chấp nhận. Xéc-bi trả lời nhận gần hết nhưng bị bác; **28/7/1914** — đúng 1 tháng sau vụ ám sát — Áo-Hung tuyên chiến với Xéc-bi. | 23/7; 48 giờ; 28/7/1914 | The Open University (`open.edu`); `openedition.org`; Wikipedia (*July Crisis*) — *(chưa mở trực tiếp link gốc)* | 7/1914 | Thứ cấp học thuật | Trung bình |
| F12 | **Domino đầu tháng 8:** **30/7** Nga tổng động viên; **1/8** Đức tuyên chiến với Nga; **3/8** Đức tuyên chiến với Pháp; **4/8** quân Đức vào Bỉ trung lập và **Anh tuyên chiến với Đức**. Từ 28/6 đến 4/8/1914 là **37 ngày** (tính lịch); đến 4/8 đã có **5 cường quốc** (Áo-Hung, Đức, Nga, Pháp, Anh) trong chiến tranh. | 30/7 · 1/8 · 3/8 · 4/8/1914; 37 ngày; 5 cường quốc | The Open University (`open.edu`); Wikipedia (*July Crisis*); Britannica — *(chưa mở trực tiếp link gốc)*; "37 ngày" do hồ sơ tự tính | 7–8/1914 | Thứ cấp + tính toán | Trung bình |
| F13 | **Kế hoạch đánh nhanh (kế hoạch Schlieffen):** Đức tính Nga cần khoảng **6 tuần (~42 ngày)** để động viên xong, nên định vòng qua Bỉ, Luxembourg, bao vây Paris và hạ Pháp trong khoảng thời gian đó rồi mới quay sang đánh Nga. | ~6 tuần (~42 ngày) | `history.com`; `historycrunch.com`; `germanhistorydocs.org` — *(chưa mở trực tiếp link gốc)* | Kế hoạch trước 1914 | Thứ cấp | Trung bình (xem B4: có sử gia tranh luận về bản chất "kế hoạch") |
| F14 | **Trận Marne lần 1 (5–12/9/1914):** Quân Pháp – Anh phản công ở sông Mác-nơ, phía đông Paris; quân Đức phải lui về sông Aisne. Kế hoạch đánh nhanh đổ vỡ, Paris được giữ, hai bên chuyển sang chiến tranh chiến hào. *(⚠ Quân số khoảng 1 triệu quân Pháp – Anh và ~750.000 quân Đức — chỉ có từ nguồn tổng hợp.)* | 5–12/9/1914 | Bảo tàng Quân đội Pháp (`musee-armee.fr`); Wikipedia; Google Arts & Culture — *(chưa mở trực tiếp link gốc)* | 9/1914 | Thứ cấp / bảo tàng | Trung bình (quân số: ⚠ — nói "khoảng hai triệu người" hoặc không đọc) |
| F15 | **Taxi sông Marne — sự thật và huyền thoại:** Đêm **6–7/9/1914**, chính quyền quân sự Paris trưng dụng khoảng **600 xe taxi** (có nguồn nói tới ~1.300 ⚠) chở khoảng **3.000–6.000 lính** ra mặt trận. Giữa gần một triệu quân tham chiến, số lính này **không quyết định trận đánh** — nhưng hình ảnh taxi thành biểu tượng đoàn kết của nước Pháp. | ~600 taxi; ~3.000–6.000 lính | Bảo tàng Quân đội Pháp (`musee-armee.fr`); *Smithsonian* (`smithsonianmag.com`); Wikipedia — *(chưa mở trực tiếp link gốc)* | 9/1914 | Thứ cấp / bảo tàng | Trung bình (nói "khoảng 600 chiếc taxi", "vài nghìn lính") |
| F16 | **"Về nhà trước Giáng sinh" & Hưu chiến Giáng sinh 1914:** Năm 1914 nhiều người ở các nước tin chiến tranh sẽ ngắn (nhớ các cuộc chiến chớp nhoáng thế kỷ 19); nghiên cứu gần đây cho rằng **câu "xong trước Giáng sinh" phổ biến tới đâu thì bị hồi ký sau chiến tranh phóng đại**. Đêm Giáng sinh 1914, ở một số đoạn mặt trận phía Tây (chủ yếu lính Anh – Đức) đã có **hưu chiến tự phát**: hát mừng, đổi quà nhỏ, chôn cất đồng đội, có nơi đá bóng; bộ chỉ huy hai bên cấm, không lặp lại ở quy mô lớn. | 1914; Giáng sinh 1914 | Bảo tàng Chiến tranh Hoàng gia Anh (IWM, dẫn qua các trang tổng hợp); Bảo tàng – Đài tưởng niệm Thế chiến 1 Quốc gia Mỹ (`theworldwar.org`); bài báo trên `tandfonline.com` — *(chưa mở trực tiếp link gốc)* | 1914 | Thứ cấp | Trung bình (lời đọc rào: "nhiều người tin…", không khẳng định "ai cũng nói") |
| F17 | **Mặt trận phía Tây đông cứng:** Sau "cuộc chạy ra biển" cuối 1914, chiến tuyến chạy từ **bờ biển Bỉ (gần Nieuport) tới biên giới Thụy Sĩ**, dài khoảng **700 km (~440 dặm)** — thực ra là mạng lưới nhiều lớp chiến hào. | ~700 km | Encyclopaedia Britannica (`britannica.com`); `echoesofww1.com`; `teara.govt.nz` — *(chưa mở trực tiếp link gốc)* | 1914–1918 | Thứ cấp | Trung bình |
| F18 | **Vũ khí mới:** **22/4/1915**, tại Ypres (Bỉ), quân Đức xả **hơn 150 tấn khí clo** — vụ dùng hơi độc quy mô lớn đầu tiên ở mặt trận phía Tây. **15/9/1916**, tại Flers-Courcelette (trận Somme), quân Anh lần đầu đưa **xe tăng** (Mark I) vào trận. | 22/4/1915; >150 tấn clo · 15/9/1916 | Encyclopaedia Britannica (`britannica.com`); tổng hợp tìm kiếm — *(chưa mở trực tiếp link gốc)* | 1915–1916 | Thứ cấp | Trung bình (hình ảnh: chỉ mặt nạ phòng độc / làn khói vàng xa, không cảnh nạn nhân) |
| F19 | ⚠ **Trận Véc-đoong (Verdun):** **21/2 – 18/12/1916**, kéo dài **303 ngày** — trận dài nhất Thế chiến 1, chủ yếu giữa Pháp và Đức; **khoảng 700.000 thương vong** (khoảng 300.000 người chết), chiến tuyến gần như không đổi. | 303 ngày; ~700.000 thương vong; ~300.000 chết | Wikipedia; `civiledge.app`; `michaelmajor.com.au` — *(chưa mở trực tiếp link gốc)* | 1916 | Thứ cấp tổng hợp | Trung bình ⚠ (số thương vong ước tính khác nhau 700.000–750.000+; nói "khoảng 300 ngày", "hàng trăm nghìn người thiệt mạng") |
| F20 | **Trận Xôm (Somme):** **1/7 – 18/11/1916 (141 ngày)**. Riêng **ngày đầu tiên**, quân Anh có **57.470 thương vong, trong đó 19.240 người chết** — ngày đẫm máu nhất lịch sử quân đội Anh. Cả trận khoảng **1,3 triệu thương vong** (Anh, Pháp, Đức); phe Hiệp ước tiến sâu **tối đa khoảng 10 km**. | 141 ngày; 57.470 thương vong (19.240 chết) ngày 1/7; ~1,3 triệu thương vong; ~10 km | Wikipedia (*First day on the Somme*); `express.co.uk`; nhiều trang tổng hợp — *(chưa mở trực tiếp link gốc)* | 1916 | Thứ cấp (số ngày đầu xuất phát từ thống kê chính thức của Anh) | Trung bình (đọc đúng chữ "thương vong" cho 57.470 và 1,3 triệu) |
| F21 | **Mỹ tham chiến:** Ngày **6/4/1917**, Mỹ tuyên chiến với Đức, sau khi Đức nối lại **chiến tranh tàu ngầm không hạn chế** và Anh giải mã được **bức điện Zimmermann** (Đức rủ Mexico liên minh chống Mỹ). | 6/4/1917 | Lưu trữ Quốc gia Mỹ (`archives.gov`); Bộ Ngoại giao Mỹ – Văn phòng Sử học (`state.gov`); Thư viện Quốc hội Mỹ (`loc.gov`) — *(chưa mở trực tiếp link gốc)* | 1917 | Thứ cấp chính thức | Trung bình |
| F22 | **Nga rút khỏi chiến tranh:** Sau Cách mạng năm 1917, chính quyền mới ở Nga ký **Hòa ước Brest-Litovsk ngày 3/3/1918** với phe Liên minh, nhường nhiều vùng lãnh thổ rộng lớn; Đức chuyển quân sang mặt trận phía Tây cho đợt tấn công mùa xuân 1918. | 3/3/1918 | Wikipedia; tổng hợp tìm kiếm — *(chưa mở trực tiếp link gốc)* | 1918 | Thứ cấp | Trung bình |
| F23 | **Đình chiến 11/11/1918:** Hiệp định đình chiến ký **khoảng 5 giờ sáng** trong một **toa tàu ở rừng Compiègne** (Pháp), có hiệu lực **11 giờ** cùng ngày ("giờ thứ 11, ngày 11, tháng 11"). Tính từ khi Áo-Hung tuyên chiến (28/7/1914), chiến tranh kéo dài **1.567 ngày**. *(SGK VN ghi "Đức đầu hàng không điều kiện"; về hình thức đây là **hiệp định đình chiến** — xem B5.)* | ~5 giờ sáng ký → 11 giờ hiệu lực, 11/11/1918; 1.567 ngày | Encyclopaedia Britannica (`britannica.com`); tổng hợp tìm kiếm; "1.567 ngày" do hồ sơ tự tính | 11/1918 | Thứ cấp + tính toán | Trung bình |
| F24 | ⚠ **Cái giá của chiến tranh — hai cách tính:** **(a) SGK Lịch sử VN:** khoảng **1,5 tỉ người** bị lôi cuốn, **10 triệu người chết**, **hơn 20 triệu người bị thương**, chi phí khoảng **85 tỉ đô la**. **(b) Ước tính hiện đại:** khoảng **8,5–10 triệu quân nhân** chết, thêm khoảng **6–13 triệu thường dân**; **tổng khoảng 15–22 triệu người chết**; khoảng **65 triệu người** bị động viên. *(Số "10 triệu" của SGK gần với số **quân nhân** chết.)* | SGK: 1,5 tỉ · 10 triệu chết · >20 triệu bị thương · 85 tỉ USD — Hiện đại: 8,5–10 triệu lính + 6–13 triệu dân thường; tổng 15–22 triệu; ~65 triệu bị động viên | SGK Lịch sử 8 / 11 (qua `loigiaihay.com`, `olm.vn`, `vietjack.com`); Encyclopaedia Britannica (`britannica.com`); IWM; Wikipedia; `history.com` — *(chưa mở trực tiếp link gốc)* | 1918; thống kê thế kỷ 20–21 | Thứ cấp / SGK | Trung bình ⚠ (**đề xuất lời đọc:** "khoảng 10 triệu người lính thiệt mạng — tính cả dân thường, có thể tới 15 đến 20 triệu người") |
| F25 | **Bốn đế quốc sụp đổ:** Đế quốc Đức, Đế quốc Áo-Hung, Đế quốc Nga, Đế quốc Ottoman đều sụp đổ do chiến tranh và cách mạng. | 4 đế quốc | Encyclopaedia Britannica (`britannica.com`) — *(chưa mở trực tiếp link gốc)* | 1917–1922 | Thứ cấp | Trung bình |
| F26 | **Véc-xai — vòng tròn khép lại:** **Hòa ước Véc-xai ký ngày 28/6/1919 tại Phòng Gương**, cung điện Véc-xai — **tròn 5 năm sau vụ Sarajevo**. Đây cũng là căn phòng nơi **Đế quốc Đức được tuyên bố ngày 18/1/1871** sau khi Pháp thua trận; phía Pháp chọn nơi này có chủ ý. Hội nghị hòa bình Paris khai mạc **18/1/1919**. | 28/6/1919; 18/1/1871; 18/1/1919 | Encyclopaedia Britannica (`britannica.com`); Lưu trữ Quốc gia Anh (`nationalarchives.gov.uk`); Wikipedia; `versaillespalace-tour.com` — *(chưa mở trực tiếp link gốc)* | 1871; 1919 | Thứ cấp chính thức / bách khoa thư | Trung bình |
| F27 | **Điều khoản với Đức:** Mất khoảng **13% lãnh thổ ở châu Âu** và khoảng **10% dân số**; mất **toàn bộ thuộc địa**; trả **Alsace-Lorraine cho Pháp**; hành lang Ba Lan; quân đội tối đa **100.000 người**, cấm không quân, tàu ngầm, pháo hạng nặng; **Điều 231** buộc Đức nhận trách nhiệm gây ra mọi tổn thất của chiến tranh; tổng bồi thường được ấn định năm **1921: 132 tỉ mác vàng**. | ~13% lãnh thổ · ~10% dân · 100.000 quân · Điều 231 · 132 tỉ mác vàng (1921) | Encyclopaedia Britannica (`britannica.com`); Quốc hội Anh (`parliament.uk`); `legion.org`; Wikipedia; khớp hồ sơ G1 ep17 (F13) — *(chưa mở trực tiếp link gốc)* | 1919; 1921 | Thứ cấp | Trung bình |
| F28 | ⚠ **Câu "Đây không phải hòa bình, mà là cuộc đình chiến 20 năm" (gán cho thống chế Foch) gần như chắc là giai thoại:** Không có ghi chép nào năm 1919; dạng sớm nhất là một mẩu chuyện kể lại trên báo *Leeds Mercury* tháng 10/1939 (sau khi Thế chiến 2 nổ ra); **Churchill** phổ biến câu này năm **1948** mà không dẫn nguồn; hồi ký Paul Reynaud nhắc lại về sau. Điều có thật: Foch phản đối hòa ước vì cho là **chưa đủ chặt** với Đức (muốn tách vùng Rhineland). | Lần đầu xuất hiện dạng gần giống: 10/1939; Churchill 1948 | Oxford Reference (`oxfordreference.com`); `strangehistory.net`; History Stack Exchange; Wikiquote — *(chưa mở trực tiếp link gốc)* | 1939–1963 | Thứ cấp phân tích | Thấp ⚠ (**nếu dùng: "được cho là"**, hoặc để sang tập 2; không trích như lời nói chắc chắn) |
| F29 | **Người Đông Dương bị đưa sang Pháp:** Giai đoạn **1915–1919**, khoảng **93.000 người** Đông Dương, phần lớn là người Việt (một phần nhỏ người Campuchia, Lào), được đưa sang Pháp: khoảng **43.000 lính** (lính chiến, chủ yếu trong các tiểu đoàn hậu cần) và khoảng **49.000 lính thợ**. Nhiều tài liệu Việt Nam ghi "**gần 10 vạn**" hoặc 93.000–97.000. | ~93.000 (≈43.000 lính + ≈49.000 lính thợ); SGK/tài liệu VN: "gần 10 vạn" | Kimloan Vu-Hill, *Coolies into Rebels* (2011, dẫn qua `1914-1918-online.net`); Mireille Le Van Ho, *Des Vietnamiens dans la Grande Guerre* (dẫn qua `hypotheses.org`, `openedition.org`); `apjjf.org`; `cvdvn.net`; Wikipedia — *(chưa mở trực tiếp link gốc)* | 1915–1919 | Thứ cấp học thuật (dựa lưu trữ Pháp) | Trung bình (lời đọc: "gần 10 vạn người, phần lớn là người Việt") |
| F30 | **Họ làm gì, ở đâu:** **Lính thợ** làm trong **nhà máy vũ khí, xưởng thuốc súng**, bãi tàu bay, công trường, vận tải — thay chỗ công nhân Pháp đã ra mặt trận; tuyển nhiều từ nông dân nghèo **đồng bằng sông Hồng và Bắc Trung Kỳ**. **Lính chiến** phần lớn ở các tiểu đoàn hậu cần (làm đường, lái xe, y tá…); một số tiểu đoàn trực tiếp chiến đấu: tiểu đoàn 7 và 21 ở mặt trận Pháp (**Chemin des Dames 1917**, vùng Vosges), tiểu đoàn 1 và 2 ở **mặt trận Balkan (Macedonia)**. | Lính thợ: nhà máy vũ khí, thuốc súng · Lính chiến: hậu cần; 4 tiểu đoàn chiến đấu | Mireille Le Van Ho (qua `openedition.org`, `gis-reseau-asie.org`); `foyer-vietnam.org`; Wikipedia (*Tirailleurs indochinois*); Bảo tàng Lịch sử Nhập cư Pháp (`histoire-immigration.fr`) — *(chưa mở trực tiếp link gốc)* | 1915–1919 | Thứ cấp học thuật | Trung bình |
| F31 | ⚠ **Bao nhiêu người không trở về — số liệu chênh:** **(a)** theo số liệu lưu trữ hành chính Pháp được dẫn lại: khoảng **1.797 lính thợ** chết trong thời gian làm việc (rét, kiệt sức, tai nạn với chất nổ, dịch bệnh — có cúm 1918) và khoảng **1.123 lính** chết vì chiến trận/vết thương → **khoảng 2.900 người**; **(b)** `1914-1918-online.net`: khoảng **4%, hơn 1.500 người**. Ngoài ra có người chết trên đường biển (dịch bệnh, tàu bị đánh chìm — F32). | (a) ~1.797 + ~1.123 ≈ 2.900 · (b) >1.500 (~4%) | Wikipedia (dẫn tư liệu Pháp, Le Van Ho); `1914-1918-online.net`; `histoire-image.org` — *(chưa mở trực tiếp link gốc)* | 1915–1919 | Thứ cấp | Thấp–Trung bình ⚠ (**lời đọc an toàn:** "hàng nghìn người đã không trở về"; **không nói "hàng vạn người chết"** — một số trang Việt viết vậy nhưng trái số liệu lưu trữ) |
| F32 | ⚠ **Tàu Athos bị đánh chìm (17/2/1917):** Tàu chở quân *Athos* bị tàu ngầm Đức U-65 phóng ngư lôi ở Địa Trung Hải (đông nam Malta), chìm trong khoảng 14 phút; khoảng **754 người chết** trong khoảng 1.950 người trên tàu — gồm thủy thủ Pháp, lính Senegal, **hàng trăm lao công Trung Quốc** (hơn 540 người) và **lính, thợ Đông Dương** (số người Việt tử nạn chưa rõ). | 17/2/1917; ~754 chết / ~1.950 người | Wikipedia (*SS Athos*); `ensuringweremember.org.uk`; `1914-1918-online.net` — *(chưa mở trực tiếp link gốc)* | 1917 | Thứ cấp | Trung bình ⚠ (dùng để nói "đường sang Pháp cũng nguy hiểm"; không gán con số 754 cho người Việt) |
| F33 | ⚠ **Đông Dương góp tiền cho chiến tranh:** Trong 4 năm chiến tranh, chính quyền thuộc địa thu từ Đông Dương **hơn 184 triệu phrăng tiền công trái** và **14 triệu phrăng tiền quyên góp**, cùng lương thực, khoáng sản chở sang Pháp. | >184 triệu + 14 triệu phrăng | SGK Lịch sử (qua `loigiaihay.com`, `vietjack.com`) — *(chưa mở trực tiếp link gốc)* | 1914–1918 | Thứ cấp (trích SGK) | Thấp–Trung bình ⚠ (chưa đối chiếu nguồn Pháp; dùng được với cách nói "theo sách giáo khoa", hoặc chỉ nói "hàng trăm triệu phrăng") |
| F34 | **Khởi nghĩa Duy Tân (5/1916):** Nhân lúc Pháp sa lầy ở châu Âu và đang mộ lính người Việt đưa sang Pháp, **Việt Nam Quang phục hội** (Thái Phiên, Trần Cao Vân) vận động binh lính người Việt ở Trung Kỳ và đưa **vua Duy Tân (16 tuổi)** ra lãnh đạo; dự định khởi sự **đêm 3/5/1916** (có nguồn ghi 3–4/5). Kế hoạch bị lộ; Thái Phiên, Trần Cao Vân bị xử tử; vua Duy Tân bị phế, **đày sang đảo Réunion**. | 3/5/1916; Duy Tân 16 tuổi | Báo Đà Nẵng (`baodanang.vn`); Sài Gòn Giải Phóng (`sggp.org.vn`); Báo Pháp luật (`baophapluat.vn`); `hcm.edu.vn` — *(chưa mở trực tiếp link gốc)* | 1916 | Thứ cấp (báo chí VN) | Trung bình (không vẽ vua và các lãnh tụ — chỉ dùng đồ vật/bối cảnh) |
| F35 | **"Khoảnh khắc Wilson":** Ngày **8/1/1918**, Tổng thống Mỹ Wilson nêu **Chương trình 14 điểm**, trong đó có tinh thần **quyền tự quyết dân tộc** — thực ra nhắm tới các dân tộc trong đế quốc châu Âu, nhưng làm dấy lên hy vọng ở các dân tộc thuộc địa châu Á, châu Phi. Các cường quốc thắng trận **không áp dụng nguyên tắc này cho thuộc địa của họ** (sử gia Erez Manela gọi là *"Wilsonian Moment"*). | 8/1/1918 | Quỹ Quốc gia về Nhân văn Mỹ (`neh.gov`); Wilson Center (`wilsoncenter.org`); Erez Manela, *The Wilsonian Moment* (2007); Wikipedia — *(chưa mở trực tiếp link gốc)* | 1918–1919 | Thứ cấp học thuật | Trung bình |
| F36 | **Bản yêu sách của nhân dân An Nam (18/6/1919):** Viết bằng tiếng Pháp (*Revendications du peuple annamite*), gửi tới Hội nghị hòa bình, ký tên **Nguyễn Ái Quốc** thay mặt **nhóm những người An Nam yêu nước** tại Pháp (nhóm có Phan Châu Trinh, Phan Văn Trường, Nguyễn Thế Truyền, Nguyễn Tất Thành). **8 điểm:** (1) ân xá tù chính trị; (2) cải cách tư pháp, người bản xứ được bảo đảm pháp lý như người châu Âu, bỏ tòa án đặc biệt; (3) tự do báo chí, ngôn luận; (4) tự do lập hội, hội họp; (5) tự do cư trú, xuất dương; (6) tự do học tập, mở trường kỹ thuật ở các tỉnh; (7) thay chế độ sắc lệnh bằng chế độ luật pháp; (8) có đại biểu người bản xứ thường trực ở Nghị viện Pháp. **Không đòi độc lập ngay**; Hội nghị **không xem xét**. | 18/6/1919; 8 điểm | Bảo tàng Lịch sử Quốc gia (`baotanglichsu.vn`); Báo Nhân Dân (`nhandan.vn`); Báo Lao Động (`laodong.vn`); `hcmct.edu.vn`; `udn.vn`; Wikipedia — *(chưa mở trực tiếp link gốc)* | 18/6/1919 | Thứ cấp (bảo tàng, báo chính thống) | Trung bình (đa nguồn khớp) |
| F37 | ⚠ **Bản yêu sách được lan truyền:** Ngoài gửi các phái đoàn, bản yêu sách được **in thành truyền đơn** phát ở Paris, đăng trên báo ***L'Humanité***, và được chuyển thành bài thơ chữ Quốc ngữ ***Việt Nam yêu cầu ca*** (kể 8 điểm theo lối "Một xin… Hai xin…") để đồng bào dễ nhớ. *(⚠ Ngày đăng L'Humanité, số bản in và địa chỉ nhà in có nguồn ghi khác nhau — không đọc chi tiết này.)* | 1919 | Cục Văn thư và Lưu trữ Nhà nước (`archives.org.vn`); Báo Điện tử Đảng Cộng sản (`dangcongsan.vn`); Báo Hà Nội Mới (`hanoimoi.vn`); Báo Quân đội Nhân dân (`qdnd.vn`); Wikisource — *(chưa mở trực tiếp link gốc)* | 1919 | Thứ cấp (báo, lưu trữ chính thống) | Trung bình ⚠ (dùng ý chung "in truyền đơn, chuyển thành thơ quốc ngữ") |
| F38 | ⚠ **Nguyễn Tất Thành ở Pháp:** Sử học chính thống Việt Nam ghi Nguyễn Tất Thành từ Anh **trở lại Pháp cuối năm 1917**; năm 1919 hoạt động công khai (vào Đảng Xã hội Pháp, gửi bản yêu sách). Một số nhà nghiên cứu quốc tế bàn về mốc đến Paris chính xác do tư liệu thời kỳ đầu ít. | Cuối 1917; 1919 | Tài liệu SGK / thư viện VN (`vietjack.com`, `thuviendongnai.gov.vn`); `nghiencuulichsu.com` — *(chưa mở trực tiếp link gốc)* | 1917–1919 | Thứ cấp | Trung bình ⚠ (kịch bản chỉ cần nói "năm 1919, ở Paris" — tránh mốc 1917) |
| F39 | **Hòa bình ngắn ngủi:** Từ ngày ký Hòa ước Véc-xai (28/6/1919) đến ngày Đức tấn công Ba Lan mở màn Thế chiến 2 (1/9/1939) là **20 năm 2 tháng**. | 20 năm 2 tháng | Tính từ F26 + hồ sơ G1 ep17 (F16, đã duyệt) | 1919–1939 | Tính toán | Trung bình (câu hỏi treo sang tập 2) |

### B2.1. Dòng thời gian chuẩn 1871–1939 (tránh đảo mốc)

| Mốc | Sự kiện | Mã | Chương |
|---|---|---|---|
| 18/1/1871 | Đế quốc Đức được tuyên bố tại Phòng Gương, Véc-xai | F26 | 7 |
| 1882 · 1907 | Liên minh Tay ba · Khối Hiệp ước hoàn tất | F5 | 2 |
| 1906 | HMS Dreadnought — chạy đua hải quân Anh – Đức | F8 | 2 |
| **28/6/1914** | Sarajevo: bom trượt → xe rẽ nhầm → Princip bắn | F1–F2 | 1 |
| 5–6/7/1914 | Đức ủng hộ vô điều kiện Áo-Hung | F10 | 3 |
| 23/7 → 28/7/1914 | Tối hậu thư 48 giờ → Áo-Hung tuyên chiến với Xéc-bi | F11 | 3 |
| 30/7 · 1/8 · 3/8 · **4/8/1914** | Nga tổng động viên · Đức tuyên chiến Nga · Pháp · Đức vào Bỉ, Anh tuyên chiến (ngày thứ 37) | F12 | 3 |
| 5–12/9/1914 | Trận Marne — kế hoạch đánh nhanh vỡ; đêm 6–7/9 taxi Paris | F13–F15 | 4 |
| Cuối 1914 · 24–25/12/1914 | Chiến tuyến ~700 km đông cứng · Hưu chiến Giáng sinh | F16–F17 | 4 |
| 22/4/1915 | Hơi độc clo ở Ypres | F18 | 5 |
| 1915–1919 | ~93.000 người Đông Dương sang Pháp (lính + lính thợ) | F29–F31 | 5 |
| 3/5/1916 | Khởi nghĩa Duy Tân (dự định) — bị lộ | F34 | 5 hoặc 6 |
| 21/2 – 18/12/1916 | Véc-đoong, 303 ngày | F19 | 5 |
| 1/7 – 18/11/1916 | Xôm, 141 ngày, tiến tối đa ~10 km; 15/9 xe tăng lần đầu | F18, F20 | 5 |
| 17/2/1917 | Tàu Athos bị đánh chìm | F32 | 5 |
| 6/4/1917 | Mỹ tuyên chiến với Đức | F21 | 6 |
| 8/1/1918 | Chương trình 14 điểm của Wilson | F35 | 6 hoặc 7 |
| 3/3/1918 | Nga ký Brest-Litovsk, rút khỏi chiến tranh | F22 | 6 |
| **11/11/1918, 11 giờ** | Đình chiến (ký ~5 giờ sáng, toa tàu rừng Compiègne) — ngày thứ 1.567 | F23 | 6 |
| 18/1/1919 | Hội nghị hòa bình Paris khai mạc | F26 | 7 |
| **18/6/1919** | Bản yêu sách của nhân dân An Nam | F36–F37 | 7 |
| **28/6/1919** | Hòa ước Véc-xai, Phòng Gương — tròn 5 năm sau Sarajevo | F26–F27 | 7 |
| 1/9/1939 | Thế chiến 2 mở màn — 20 năm 2 tháng sau Véc-xai | F39 | 7 (câu treo) |

### B2.2. Dữ liệu bản đồ (`battle_map`, rules.md mục 2) — chỉ vẽ những gì có trong bảng

> Màu theo brief (đã duyệt G0): **phe Hiệp ước đỏ, phe Liên minh xanh**. Nhãn "Sơ đồ minh họa, không theo tỉ lệ". Không cờ, không phù hiệu.
> **Bẫy dịch thuật:** tiếng Anh *"the Allies"* = **phe Hiệp ước**; *"Central Powers"* = **phe Liên minh**. Đừng dịch *Allies* thành "Liên minh".

| Bản đồ | Nội dung được vẽ | Mã | Lưu ý |
|---|---|---|---|
| M1 — Hai khối 1914 | **Đỏ:** Anh, Pháp, Nga (+ Xéc-bi, Bỉ là nạn nhân đầu tiên). **Xanh:** Đức, Áo-Hung (Ottoman tô xanh từ cuối 10/1914 nếu cảnh nói tới). **Ý: xám/gạch chéo** — trên giấy thuộc Liên minh Tay ba, nhưng trung lập 1914, sang phe Hiệp ước 5/1915. Chấm Sarajevo. | F5, F6 | Không tô Ý màu xanh ở mốc 8/1914 |
| M2 — Kế hoạch đánh nhanh & Marne | Mũi tên xanh từ Đức **qua Bỉ, Luxembourg** vòng xuống Paris; điểm dừng ở **sông Marne, phía đông Paris** (5–12/9/1914); mũi tên đỏ phản công; mũi tên xanh lùi về **sông Aisne**. Tùy chọn: biểu tượng taxi từ Paris ra mặt trận (đêm 6–7/9). | F13–F15 | Nhãn "~6 tuần" cho kế hoạch |
| M3 — Mặt trận phía Tây đông cứng | Đường chiến tuyến từ **bờ biển Bỉ (Nieuport)** tới **biên giới Thụy Sĩ**, nhãn "~700 km". Ghim: **Ypres** (hơi độc 22/4/1915), **Véc-đoong** (1916, 303 ngày), **Xôm** (1916, tiến tối đa ~10 km). | F17–F20 | Không mũi tên tiến quân lớn — nhấn "đứng yên" |
| M4 — Mặt trận phía Đông (tùy chọn) | ⚠ Hồ sơ **chưa kiểm** hướng tiến quân ở phía Đông → **không vẽ mũi tên**; chỉ được tô vùng Nga và ghi "3/3/1918 — Nga rút khỏi chiến tranh". | F22 | Đề xuất bỏ cảnh này nếu thiếu thời lượng |
| M5 — Châu Âu sau hòa ước | Đức thu nhỏ (nhãn "mất ~13% lãnh thổ châu Âu, ~10% dân số"); mũi tên **Alsace-Lorraine → Pháp**; **hành lang Ba Lan**; nhãn "4 đế quốc sụp đổ: Đức, Áo-Hung, Nga, Ottoman". | F25, F27 | ⚠ Đường biên các nước mới (Tiệp Khắc, Nam Tư…) **chưa kiểm** trong hồ sơ → nếu vẽ chỉ nên vẽ mờ, không ghi tên |
| (Cảnh phụ) Đường sang Pháp | Tuyến biển từ Đông Dương qua **Địa Trung Hải** tới Pháp (Athos chìm ở đông nam Malta). | F29, F32 | ⚠ Cảng đi/cảng đến cụ thể chưa kiểm — không ghi tên cảng |

### B2.3. Lăng kính Việt Nam — phân bổ gợi ý (mục tiêu 130–165 giây = 20–25% của 660 giây)

| Chương | Nguyên liệu Việt Nam | Mã | Ước lượng |
|---|---|---|---|
| 2 — Thùng thuốc súng | Việt Nam là một phần thuộc địa của Pháp — "miếng bánh" mà các cường quốc tranh nhau | F7 | ~10 giây |
| 5 — Bế tắc | Gần 10 vạn người sang Pháp; hơn một nửa là lính thợ trong xưởng thuốc súng; đường biển nguy hiểm; hàng nghìn người không trở về | F29–F32 | ~50–60 giây |
| 5 hoặc 6 | Ở trong nước: Pháp vét tiền công trái; vua Duy Tân tính dựa vào chính những người lính bị mộ để khởi nghĩa (1916) | F33–F34 | ~20–25 giây |
| 7 — Véc-xai | Lời hứa tự quyết của Wilson → Bản yêu sách 8 điểm, truyền đơn, *Việt Nam yêu cầu ca* → bị gạt đi | F35–F37 | ~45–55 giây |
| **Tổng** | | | **~125–150 giây (19–23%)** — có thể thêm 10–15 giây ở mở đầu để chạm 25% |

## B3. Dẫn chứng đắt giá (câu chuyện / ca cụ thể)

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **Chiếc xe rẽ nhầm (Sarajevo, 28/6/1914):** Quả bom buổi sáng ném trượt. Đoàn xe đổi lộ trình vào bệnh viện thăm người bị thương, nhưng không ai báo cho tài xế. Xe rẽ vào phố Franz Joseph như lộ trình cũ, bị quát là sai đường, dừng lại để lùi — ngay trước mặt chàng trai 19 tuổi tưởng nhiệm vụ đã thất bại. | Cụ thể đến từng con phố; bất ngờ (một lỗi báo tin vặt); có cảm xúc (một cặp vợ chồng, một nhóm thanh niên); là câu hỏi treo hoàn hảo cho cả video. | Phố Sarajevo 1914 cách điệu 3D, chiếc xe mui trần đen đi từ bờ sông rẽ phải vào phố nhỏ; cận bánh xe dừng, cần số; góc cao thấy bóng một thanh niên ở góc phố (khuôn chung, quay lưng/xa); **chớp sáng cắt cảnh**, không súng chĩa vào người; tờ báo bay. Không vẽ Thái tử, không vẽ Princip rõ mặt. | F1, F2 |
| D2 | **Taxi sông Marne (Paris, đêm 6–7/9/1914):** Quân Đức chỉ còn cách Paris vài chục km. Chính quyền quân sự Paris trưng dụng khoảng 600 xe taxi, tắt đèn chạy suốt đêm chở vài nghìn lính ra mặt trận. Về quân sự, số lính đó nhỏ bé giữa gần một triệu quân; về tinh thần, nó thành huyền thoại của nước Pháp. | Bất ngờ kép: chuyện "taxi đi đánh trận" có thật, nhưng chuyện "taxi cứu nước Pháp" bị thổi phồng → đúng chất nghịch lý của kênh, có chút hóm nhẹ mà không đùa về chết chóc. | Hàng dài taxi đỏ – đen cách điệu tắt đèn trên đường quê ban đêm; đồng hồ tính tiền trong taxi chạy số; cắt sang bản đồ M2 với biểu tượng taxi nhỏ xíu cạnh khối quân lớn. | F14, F15 |
| D3 | **Lính thợ Việt Nam trong xưởng thuốc súng Pháp (1916–1919):** Khoảng 49.000 nông dân, nhiều người từ đồng bằng sông Hồng và Bắc Trung Kỳ, được đưa nửa vòng Trái Đất sang Pháp để làm việc trong nhà máy vũ khí, xưởng thuốc súng, thay công nhân Pháp đã ra trận — làm đạn cho một cuộc chiến bắt đầu từ một con phố họ chưa từng nghe tên. Hàng nghìn người không trở về vì rét, bệnh, tai nạn. Nhiều người về nước mang theo cách nhìn mới về thế giới. | Chạm thẳng khán giả Việt; bất ngờ (đa số không biết Việt Nam "có mặt" trong Thế chiến 1, càng không biết phần lớn là lính thợ chứ không phải lính chiến); cảm xúc mạnh (xa quê, rét châu Âu); hình ảnh hóa rất dễ. | Ruộng lúa đồng bằng → boong tàu đông người → nhà máy châu Âu tuyết rơi, hàng dài vỏ đạn trên băng chuyền, người thợ chibi Việt (áo nâu/đồng phục lao công, không phù hiệu) thở ra hơi lạnh; lá thư gửi về quê (không chữ đọc được). | F29, F30, F31 |
| D4 | **Bản yêu sách bị gạt đi (Paris, 18/6/1919):** Giữa lúc các cường quốc thắng trận chia lại thế giới ở Véc-xai, nhóm người An Nam yêu nước gửi tới hội nghị một văn bản 8 điểm, ký tên Nguyễn Ái Quốc — không đòi độc lập, chỉ xin những quyền tối thiểu: ân xá, tự do báo chí, tự do đi lại, học hành, có đại biểu… Hội nghị không xem xét. Bản yêu sách được in thành truyền đơn và chuyển thành thơ quốc ngữ *Việt Nam yêu cầu ca*. | Đối lập cực mạnh: "quyền tự quyết" được hô vang vs. 8 yêu cầu khiêm tốn bị lờ đi; cùng một tháng 6/1919 với hòa ước — cảnh song song rất điện ảnh. | Bàn hội nghị dài trong Phòng Gương (không người hoặc bóng người xa, không mặt); một phong bì nhỏ đặt ở mép bàn, bị chồng hồ sơ khác che lấp; cắt sang truyền đơn bay trên phố Paris; tờ giấy có 8 dòng gạch đầu dòng (chữ do máy ghép, không để AI vẽ chữ). | F35, F36, F37 |
| D5 | **Vòng tròn Phòng Gương (1871 – 1914 – 1919):** Năm 1871, Đế quốc Đức được tuyên bố trong Phòng Gương sau khi Pháp thua trận. Ngày 28/6/1919 — đúng ngày tròn 5 năm vụ Sarajevo — người Đức bị gọi trở lại chính căn phòng ấy để ký hòa ước nhận mất đất, mất thuộc địa, nhận lỗi gây chiến. Hai mươi năm hai tháng sau, Thế chiến 2 nổ ra. | Trùng hợp có thật, dễ nhớ; cho thấy hòa ước mang tinh thần trả đũa → nối thẳng sang tập 2 mà không cần câu nói Foch chưa chắc nguồn. | Phòng Gương 3D lộng lẫy, máy lia dọc dãy gương; lịch xé "28/6" hai lần (1914 → 1919); cây bút trên văn kiện; ánh sáng chuyển lạnh khi hiện "1939?". | F26, F27, F39 |
| D6 | **Hưu chiến Giáng sinh (mặt trận phía Tây, 24–25/12/1914):** Năm tháng sau khi chiến tranh nổ ra, ở một số đoạn chiến hào, lính hai bên tự ngừng bắn, hát mừng, đổi thuốc lá, đồ hộp, có nơi đá bóng — rồi trở lại chiến hào. Bộ chỉ huy hai bên cấm, không lặp lại ở quy mô lớn. | Khoảnh khắc nhân văn duy nhất giữa bế tắc; đối lập với lời hứa "xong trước Giáng sinh". | Chiến hào cách điệu phủ tuyết, cây thông nhỏ trên bờ hào, quả bóng lăn giữa vùng đất trống; không vũ khí chĩa vào người. | F16 |
| D7 | **Vua 16 tuổi và những người lính bị mộ (Huế, 5/1916):** Khi Pháp ráo riết mộ lính người Việt đưa sang châu Âu, Việt Nam Quang phục hội tính dùng chính những người lính ấy làm lực lượng khởi nghĩa, với vua Duy Tân làm ngọn cờ. Kế hoạch lộ vào giờ chót; các lãnh tụ bị xử tử, nhà vua bị đày ra đảo Réunion. | Cho thấy Thế chiến "chạm" Việt Nam cả ở trong nước; người xem ít nối hai sự kiện này với nhau. | Cổng thành Huế ban đêm, đèn lồng; bàn có tấm bản đồ và chiếc mũ cánh chuồn đặt ngay ngắn (đồ vật thay cho nhân vật); đèn lồng tắt. Không vẽ nhà vua và các lãnh tụ. | F34 |

## B4. Góc nhìn phản biện

**1. Ai gây ra chiến tranh? — hai trường phái (steelman cả hai):**
- **Trường phái Fischer (Fritz Fischer, *Griff nach der Weltmacht*, 1961):** Đức chịu **trách nhiệm chính**. Lập luận mạnh nhất: "tấm séc khống" 5–6/7 (F10) đẩy Áo-Hung hành động cứng rắn; giới lãnh đạo Đức chấp nhận rủi ro chiến tranh lớn; kế hoạch tấn công qua Bỉ (F13) buộc chiến tranh lan sang phía Tây; mục tiêu chiến tranh của Đức (*Septemberprogramm*, 9/1914) cho thấy tham vọng bá chủ.
- **Trường phái "kẻ mộng du" (Christopher Clark, *The Sleepwalkers*, 2012):** **Trách nhiệm chung**. Lập luận mạnh nhất: chủ nghĩa dân tộc Xéc-bi và sự dính líu của một số người trong bộ máy Xéc-bi tới vụ ám sát; Nga tổng động viên sớm (F12) với sự hậu thuẫn của Pháp; mỗi nước đều hành động "tỉnh táo nhưng mù quáng" trong một hệ thống liên minh dễ đổ vỡ.
- **Hệ quả cho kịch bản:** khung "domino" của brief **khớp với cách nhìn hệ thống** — nên nói "cả châu Âu đã xếp sẵn domino", tránh đổ hết lỗi cho một nước hay một phát súng. Có thể nói Đức là nước "đẩy mạnh nhất" vì có F10 làm chứng.
- Nguồn: The Open University (`open.edu`), `explaininghistory.org`, Wikipedia *(chưa mở trực tiếp link gốc)*.

**2. Hòa ước Véc-xai: quá nặng hay chưa đủ chặt?**
- **"Quá nặng, gieo mầm thù hận":** mất đất, mất thuộc địa, Điều 231, bồi thường khổng lồ (F27) — bị người Đức coi là "hòa ước áp đặt", thành công cụ tuyên truyền của phe cực hữu (khớp ep17 F13). *(Nhà kinh tế J. M. Keynes phê phán gay gắt các điều khoản bồi thường trong sách năm 1919 — ⚠ theo hiểu biết chung, chưa tra lại trong phiên này.)*
- **"Chưa đủ chặt":** chính thống chế Foch phản đối vì cho rằng hòa ước để Đức còn quá mạnh, đòi tách vùng Rhineland (F28 — phần có thật).
- **Ý kiến sử học hiện đại (⚠ chưa tra lại trong phiên):** nhiều sử gia cho rằng Véc-xai **không tự động** dẫn tới Thế chiến 2 — Đại suy thoái 1929 và lựa chọn chính trị những năm 1930 mới quyết định (khớp ep17 F14, F15). → Kịch bản nên nói "**gieo mầm**" (như brief) chứ không nói "gây ra" Thế chiến 2. Số 132 tỉ mác vàng là con số trên giấy; số Đức thực trả thấp hơn nhiều (⚠ chưa kiểm số cụ thể — không đọc).

**3. Câu chuyện Việt Nam — các lớp diễn giải:**
- **Tài liệu chính thống Việt Nam** nhấn mạnh Bản yêu sách là bước ngoặt trên hành trình tìm đường cứu nước của Nguyễn Ái Quốc. **Một số nghiên cứu quốc tế** coi văn bản là sản phẩm chung của nhóm người An Nam yêu nước (Phan Châu Trinh, Phan Văn Trường — luật sư — đóng vai trò lớn trong soạn thảo), và "Nguyễn Ái Quốc" ban đầu có thể là tên ký chung. → **Lời đọc an toàn, đúng mọi nguồn:** "bản yêu sách ký tên Nguyễn Ái Quốc, thay mặt nhóm những người An Nam yêu nước". Không khẳng định ai chấp bút.
- Người Việt sang Pháp: "bị bắt đi" (cách nói tài liệu VN) vs "tuyển mộ, có người tình nguyện vì nghèo" (một số nghiên cứu Pháp ghi cả cưỡng bức lẫn tự nguyện). → Lời đọc: "bị đưa sang Pháp", "mộ, bắt đi" đều được, nhưng không nói "tất cả đều tình nguyện".

**4. Giới hạn dữ liệu & điều chưa ai biết chắc:**
- Tổng số người chết trong Thế chiến 1 chỉ là **ước tính** (15–22 triệu) do thống kê dân thường, dịch cúm 1918, các vụ thảm sát chồng lấn (F24).
- Số người Việt tử vong ở Pháp chênh gần gấp đôi giữa các nguồn (F31); số người Việt chết trên tàu Athos chưa rõ (F32).
- Một số sử gia (vd Terence Zuber, ⚠ chưa tra lại trong phiên) cho rằng "kế hoạch Schlieffen" như một kế hoạch cố định là cách gọi về sau; đa số vẫn dùng khái niệm này → lời đọc nên nói "kế hoạch đánh nhanh của Đức".
- Xe "chết máy" hay chỉ "dừng lại" ở Sarajevo: nguồn chênh (F1) → nói "dừng lại".

## B5. Hiểu lầm phổ biến & sự thật bất ngờ (nguyên liệu cho hook)

| # | Nhiều người nghĩ… | Thực tế… | Mã | Cách dùng |
|---|---|---|---|---|
| 1 | Một phát súng ở Sarajevo gây ra cả cuộc chiến. | Phát súng chỉ là quân domino đầu; phải thêm **37 ngày** quyết định của các chính phủ (séc khống, tối hậu thư, tổng động viên, tuyên chiến) cùng hệ thống liên minh, chạy đua vũ trang, tranh thuộc địa. | F5–F12 | Thông điệp lõi của video |
| 2 | Princip đang ăn bánh mì kẹp thì xe dừng trước mặt. | **Không có tư liệu gốc nào** nhắc tới bánh mì; giai thoại lan ra từ truyền hình, sách phổ thông những năm 2000. | F3 | Câu "bóc phốt" vui ở chương 1 (rào: "chuyện hay được kể là…") |
| 3 | Taxi Paris đã cứu nước Pháp ở sông Marne. | Khoảng 600 taxi chở vài nghìn lính giữa gần một triệu quân — **ý nghĩa tinh thần lớn hơn quân sự**. | F15 | Chi tiết hóm nhẹ, có thật ở chương 4 |
| 4 | Người Việt sang Pháp đều là lính cầm súng. | **Hơn một nửa là lính thợ** trong nhà máy vũ khí, xưởng thuốc súng; lính chiến phần lớn cũng làm hậu cần. | F29–F30 | Hook phụ chương 5 |
| 5 | "Hàng vạn người Việt chết ở Pháp" (một số trang mạng). | Số liệu lưu trữ: khoảng **1.500–2.900 người** — vẫn là hàng nghìn người không trở về. | F31 | Tránh phóng đại; nói "hàng nghìn" |
| 6 | Bản yêu sách 1919 đòi độc lập cho Việt Nam. | **Không đòi độc lập ngay** — 8 điểm chỉ xin quyền tự do, bình đẳng tối thiểu — **vậy mà vẫn bị gạt đi**. | F36 | Cú lật cảm xúc chương 7 |
| 7 | Ngày 11/11/1918 Đức "đầu hàng không điều kiện" (cách viết SGK). | Đó là **hiệp định đình chiến** ký trong một toa tàu; quân Đức khi ấy chưa bị đánh bật khỏi đất Pháp – Bỉ → mở đường cho huyền thoại "bị đâm sau lưng" ở Đức (ep17 F12). | F23 | Lời đọc: "Đức ký đình chiến — thực chất là thừa nhận thua trận" (không mâu thuẫn SGK) |
| 8 | Thống chế Foch đã tiên đoán "đình chiến 20 năm". | Câu này **không có ghi chép năm 1919**; xuất hiện sau khi Thế chiến 2 nổ ra (1939), Churchill phổ biến năm 1948. | F28 | Không dùng, hoặc "được cho là", hoặc để tập 2 |
| 9 | Ai cũng hồ hởi tin "về nhà trước Giáng sinh". | Niềm tin chiến tranh ngắn có thật, nhưng **câu nói đó phổ biến tới đâu thì bị phóng đại** về sau. | F16 | Rào: "nhiều người tin…" |
| 10 | Ý đánh nhau bên phe Đức. | Ý **trung lập năm 1914** rồi **đổi phe** sang Hiệp ước năm 1915. | F6 | Chi tiết bất ngờ nhỏ ở chương 2 / bản đồ M1 |
| 11 | Biển số xe Thái tử "tiên tri" ngày đình chiến. | Biển số AIII-118 có thật nhưng chỉ là **trùng hợp**. | F4 | Tùy chọn, có rào |

## B6. Khoảng trống nội dung (video khác chưa nói)

> Dựa trên tóm tắt kết quả tìm kiếm (không xem trực tiếp video nào) → nhận định ở mức **giả thuyết**, Claude/chủ kênh nên lướt lại YouTube trước khi chốt.

- **Đang có nhiều:** bài giảng SGK Lịch sử 8/11 (nguyên nhân – diễn biến – kết quả theo dàn ý sách), video dịch/làm lại phong cách hoạt hình tóm tắt kiểu nước ngoài, video tổng hợp chiến trận.
- **Ít ai nói (cơ hội của tập này):**
  1. **Nối Thế chiến 1 với Việt Nam trong cùng một mạch**: lính thợ trong xưởng thuốc súng (F30) → khởi nghĩa Duy Tân dựa vào lính mộ (F34) → bản yêu sách ở chính hội nghị Véc-xai (F36). Bài giảng SGK để các ý này ở **bài khác, môn khác** (lịch sử thế giới vs lịch sử Việt Nam).
  2. **Đếm ngược 37 ngày** cụ thể từng ngày (F10–F12) thay vì chỉ nói "châm ngòi".
  3. **Bóc giai thoại** (bánh mì kẹp, taxi cứu nước Pháp, câu nói Foch) — hợp nhận diện "nghịch lý có thật" của kênh.
  4. **Phân biệt "thương vong" và "chết"**, và giải thích vì sao SGK ghi 10 triệu còn sách khác ghi 15–20 triệu (F24).
  5. **Vòng tròn 28/6** và Phòng Gương 1871/1919 (F26) làm cầu nối sang tập 2.
- **Lỗi thường gặp nên tránh:** gọi Allies là "phe Liên minh"; tô Ý vào phe Đức năm 1914; đọc số thương vong thành số chết; nói "hàng vạn người Việt chết"; nói bản yêu sách "đòi độc lập".

## B7. Từ khóa

- **Chính:** Chiến tranh thế giới thứ nhất
- **Phụ:** thế chiến 1 · chiến tranh thế giới lần thứ nhất · nguyên nhân chiến tranh thế giới thứ nhất · vụ ám sát Sarajevo · hòa ước Véc-xai · phe Hiệp ước và phe Liên minh · lính thợ Việt Nam ở Pháp · bản yêu sách của nhân dân An Nam · trận Véc-đoong · chiến tranh chiến hào · thế chiến 1 tóm tắt
- **Câu hỏi người xem hay tìm:** Chiến tranh thế giới thứ nhất bắt đầu như thế nào? · Vì sao Chiến tranh thế giới thứ nhất bùng nổ? · Nguyên nhân trực tiếp của Chiến tranh thế giới thứ nhất là gì? · Ai thắng Thế chiến 1? · Chiến tranh thế giới thứ nhất có bao nhiêu người chết? · Việt Nam có tham gia Thế chiến 1 không? · Hòa ước Véc-xai là gì? · Vì sao Thế chiến 1 dẫn tới Thế chiến 2?
- **Biến thể không dấu / chính tả:** chien tranh the gioi thu nhat · the chien 1 · the chien thu nhat · chien tranh the gioi lan 1 · WW1 / World War 1 · Versailles / Véc-xai / Vécxai / Véc-xây / Versai · Sarajevo / Xa-ra-e-vô · Verdun / Véc-đoong / Vecdong · Somme / Xôm · Marne / Mác-nơ · Áo-Hung / Áo Hung · Xéc-bi / Serbia
  *(Phiên âm theo lối SGK — ⚠ mỗi bộ sách có thể viết khác; Claude nên chọn một cách và giữ nhất quán với chữ trên hình.)*

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

| Góc | Câu hook gợi ý (1 câu) | Số liệu / dẫn chứng chủ lực | Cảm xúc chủ đạo |
|---|---|---|---|
| **1. Điều tra "37 ngày domino"** (khớp nhất với brief) | "Một tài xế không được báo đổi đường — và 37 ngày sau, năm cường quốc châu Âu đã lao vào chiến tranh." | D1; F1, F10–F12 (đếm ngày); F13–F15 (kế hoạch 6 tuần vỡ); F23 (1.567 ngày); kết bằng D5 | Tò mò, hồi hộp, rồi nặng dần |
| **2. Hành trình "từ con phố lạ đến xưởng thuốc súng"** (lăng kính Việt Nam làm sợi chỉ đỏ) | "Năm 1914, ở một con phố mà không người nông dân Việt nào từng nghe tên, một chiếc xe rẽ nhầm — và vài năm sau, gần 10 vạn người Việt bị đưa sang Pháp vì nó." | D1 → D3 → D7 → D4; F29–F31, F34, F36 | Đồng cảm, tự hỏi "chuyện bên kia bán cầu liên quan gì tới mình" |
| **3. Nghịch lý "vòng tròn 28/6"** (kết cấu đối xứng) | "Cuộc chiến bắt đầu ngày 28/6/1914 và được khép lại bằng một hòa ước ký đúng ngày 28/6 năm năm sau — chỉ để mở đường cho một cuộc chiến còn lớn hơn." | D5 (Phòng Gương 1871/1919); F12, F16 (lời hứa về sớm vs 1.567 ngày), F20 (141 ngày – 10 km), F24, F39 | Châm biếm nhẹ về sự phi lý → trầm lắng |

*Gợi ý chung:* hook góc 1 hoặc 3 để mở (≤ 15 giây), đan sợi chỉ góc 2 vào chương 5 và 7 để đạt 20–25% Việt Nam. Hóm nhẹ chỉ ở F3, F15, F4 (giai thoại, taxi, biển số) — **tắt chất hài từ chương 5 trở đi** (theo brief mục 5).

## B9. Nguồn tham khảo đầy đủ

> Không ghi URL vì phiên này **không mở trực tiếp được trang gốc** — chỉ đọc tóm tắt từ công cụ tìm kiếm. Tên miền là nơi kết quả tìm kiếm trích dẫn; Claude hoặc chủ kênh có thể tự mở để đối chiếu.

**Bậc 1–2 (học thuật, bảo tàng, cơ quan chính thức, bách khoa thư):**
- Encyclopaedia Britannica — `britannica.com` (vụ ám sát, mặt trận phía Tây, đình chiến, thương vong, 4 đế quốc, Véc-xai)
- Bảo tàng Chiến tranh Hoàng gia Anh (IWM) — `iwm.org.uk` (dẫn qua các trang tổng hợp; hưu chiến Giáng sinh, thương vong)
- National WWI Museum and Memorial (Mỹ) — `theworldwar.org`
- Musée de l'Armée (Pháp) — `musee-armee.fr` (trận Marne, taxi)
- 1914-1918-online: International Encyclopedia of the First World War — `1914-1918-online.net` (người Đông Dương, Ý, Athos, chạy đua hải quân)
- Kimloan Vu-Hill, *Coolies into Rebels: The Impact of World War I on French Indochina* (Les Indes Savantes, 2011)
- Mireille Le Van Ho, *Des Vietnamiens dans la Grande Guerre: 50 000 recrues dans les usines françaises* (dẫn qua `hypotheses.org`, `openedition.org`, `gis-reseau-asie.org`)
- Asia-Pacific Journal: Japan Focus — `apjjf.org`
- Musée national de l'histoire de l'immigration — `histoire-immigration.fr`
- The Open University — `open.edu` (khủng hoảng tháng 7, tranh luận Fischer – Clark)
- Lưu trữ Quốc gia Anh — `nationalarchives.gov.uk`; Quốc hội Anh — `parliament.uk`
- Lưu trữ Quốc gia Mỹ — `archives.gov`; Bộ Ngoại giao Mỹ, Văn phòng Sử học — `state.gov`; Thư viện Quốc hội Mỹ — `loc.gov`
- Quỹ Quốc gia về Nhân văn Mỹ — `neh.gov`; Wilson Center — `wilsoncenter.org`; Erez Manela, *The Wilsonian Moment* (2007)
- Oxford Reference — `oxfordreference.com` (câu nói gán cho Foch)
- Mike Dash, *Smithsonian Magazine* — `smithsonianmag.com` (giai thoại bánh mì kẹp, 2011; taxi Marne)
- Fritz Fischer, *Griff nach der Weltmacht* (1961); Christopher Clark, *The Sleepwalkers* (2012)
- Bảo tàng Lịch sử Quốc gia — `baotanglichsu.vn`; Cục Văn thư và Lưu trữ Nhà nước — `archives.org.vn`
- Báo Nhân Dân — `nhandan.vn`; Báo Điện tử Đảng Cộng sản Việt Nam — `dangcongsan.vn`; Báo Quân đội Nhân dân — `qdnd.vn`; Báo Lao Động — `laodong.vn`; Báo Hà Nội Mới — `hanoimoi.vn`; Sài Gòn Giải Phóng — `sggp.org.vn`; Báo Đà Nẵng — `baodanang.vn`; Báo Pháp luật — `baophapluat.vn`
- Sách giáo khoa Lịch sử 8, Lịch sử 11 (dẫn qua `loigiaihay.com`, `vietjack.com`, `olm.vn`, `hcm.edu.vn`)

**Bậc 3–4 (chỉ dùng để đối chiếu / minh họa, không làm nguồn số chính):**
- Wikipedia (nhiều mục), `historycrunch.com`, `history.com`, `worldhistory.org`, `historycollection.com`, `museoliber.org`, `sarajevotimes.com`, `strangehistory.net`, History Stack Exchange, `cvdvn.net`, `foyer-vietnam.org`, `navalism.org`, `gcsehistory.com`, `studocu.vn`, `gauthmath.com`, `hoidap247.com`, `warandsandwiches.com`, `express.co.uk`, `civiledge.app`

## B10. Giả định & giới hạn của hồ sơ

**Mức truy cập web:** dùng được `search_web` (khoảng 30 truy vấn tiếng Việt, Anh, Pháp) nhưng **chỉ đọc được bản tóm tắt** kèm link chuyển hướng — **không mở trực tiếp được trang nào**. Vì vậy: không ghi URL; độ tin cậy tối đa từng dòng là *Trung bình*; `confidence: medium` (như hồ sơ ep17).

**Thống kê:** 39 dòng số liệu (F1–F39) — **27 dòng Trung bình (khớp đa nguồn)**, **12 dòng gắn ⚠** (F4, F7, F8, F9, F19, F24, F28, F31, F32, F33, F37, F38 — trong đó F28, F31, F33 là rủi ro nhất). *(F14 có phần quân số gắn ⚠ riêng.)*

**Giả định đã chọn (không hỏi lại được):**
1. Giữ đúng khung 7 chương của brief; câu hỏi phụ B1 đánh số theo chương.
2. Dùng cách gọi SGK: "phe Liên minh" (Đức, Áo-Hung…), "phe Hiệp ước" (Anh, Pháp, Nga); "Thái tử Áo-Hung" cho Franz Ferdinand; phiên âm Véc-xai, Véc-đoong, Xôm, Mác-nơ (Claude chốt lại cách viết).
3. "Gần 10 vạn" (SGK, brief) và "khoảng 93.000" (học thuật) được coi là **khớp nhau**; con số tử vong của người Việt chênh nên đề xuất nói "hàng nghìn".
4. Mọi nhân vật lãnh đạo/người thật (Franz Ferdinand, Sophie, Princip, vua Duy Tân, Thái Phiên, Trần Cao Vân, Nguyễn Ái Quốc, Phan Châu Trinh, Wilson, Foch…) chỉ xuất hiện bằng tên trong lời đọc/chữ và qua đồ vật — gợi ý hình ở B3 đã tuân theo brief mục 6. Tài xế Lojka là người thật nhưng không phải lãnh đạo → gợi ý vẽ khuôn chung, quay lưng/xa (rules.md mục 1).
5. Không đưa vào hồ sơ những chi tiết **chưa tìm được nguồn trong phiên** dù có thể đúng (đường tiến quân mặt trận phía Đông, biên giới các nước mới sau 1919, tên cảng tàu chở người Việt, số tiền Đức thực trả bồi thường) — bản đồ M4/M5 ghi rõ phần không được vẽ.
6. Ba nhận định ghi "⚠ theo hiểu biết chung, chưa tra lại trong phiên" ở B4 (Keynes 1919, ý kiến sử học hiện đại về Véc-xai, Terence Zuber) chỉ là bối cảnh phản biện — **không phải số liệu, không dùng làm dữ kiện trong lời đọc**.

**Việc chưa làm được (cần Claude kiểm):**
- Bước kiểm bằng lệnh (`studio.mjs gate`, `studio.mjs validate`): **chưa chạy được** — phiên headless cấm lệnh shell; Claude sẽ kiểm.
- Đề xuất Claude kiểm chéo bằng tìm kiếm/mở trang trước G2: **F31** (số người Việt tử vong), **F33** (184 triệu phrăng), **F24** (cách nói thương vong), **F1** (chi tiết xe dừng/chết máy), **F37** (ngày đăng L'Humanité nếu muốn dùng).

**Tự kiểm đầu ra (Bước 12):**
- [x] Câu hỏi chính rõ ràng; 7 câu hỏi phụ bao trọn 7 chương của brief
- [x] Bảng B2: 39 số liệu (≥ 8), mã F1–F39 liên tục
- [x] Mọi dòng B2 có nguồn + ngày; dòng thiếu kiểm chứng có `⚠`
- [x] Không có URL nào chưa mở (không ghi URL nào)
- [x] 7 dẫn chứng đắt giá (≥ 3) đủ 4 yếu tố: cụ thể – bất ngờ – cảm xúc – hình ảnh hóa
- [x] ≥ 2 quan điểm phản biện trình bày công bằng (Fischer vs Clark; Véc-xai quá nặng vs chưa đủ chặt; các lớp diễn giải câu chuyện Việt Nam)
- [x] Có mục góc Việt Nam (B2.3, D3, D4, D7, F29–F38)
- [x] B10 ghi rõ giả định, giới hạn, mức truy cập web
- [x] `gate_status: review`; chỉ sửa đúng file này (không sửa STATUS.md hay file nào khác)

---

## Claude kiểm chéo (2026-12-08, sau khi nhận bàn giao)

Agy chạy bằng model Claude Opus 5.5 (Gemini hết hạn mức 5 giờ) và chỉ đọc được tóm tắt kết quả tìm kiếm. Claude tra lại bằng tìm kiếm web các dòng agy đề nghị kiểm (đọc kết quả tìm kiếm, chưa đọc toàn văn từng trang):

| Mã | Kết quả | Nguồn tra được |
|---|---|---|
| F29 | **Khớp:** khoảng 93.000 người Đông Dương (phần lớn người Việt) sang Pháp và mặt trận Balkan; khoảng một nửa là lính thợ (khoảng 49.000) | [1914-1918-online — Indochinese Workers in France](https://encyclopedia.1914-1918-online.net/article/indochinese_workers_in_france_indochina), [1914-1918-online — Indochina](https://encyclopedia.1914-1918-online.net/article/indochina/), [Asia-Pacific Journal — Coercion and Co-optation of Indochinese Worker-Soldiers](https://apjjf.org/?p=16864) |
| F31 | **Chênh rộng hơn hồ sơ ghi:** ngoài 1.500–2.900, Wikipedia (*Vietnam during World War I*) dẫn một sổ tay thống kê tổn thất của Nga ghi **hơn 12.000** quân nhân Việt Nam chết — nguồn này chưa đối chiếu được với tư liệu Pháp. → Lời đọc **"hàng nghìn người đã không trở về"** vẫn đúng với mọi nguồn; không đọc con số cụ thể, không nói "hàng vạn" | [Wikipedia — Vietnam during World War I](https://en.wikipedia.org/wiki/Vietnam_during_World_War_I), [Wikipedia — Tirailleurs indochinois](https://en.wikipedia.org/wiki/Tirailleurs_indochinois) |
| F36 | **Khớp:** gửi Hội nghị ngày 18/6/1919, 8 điểm ôn hòa (ân xá, tự do báo chí, lập hội, đi lại… điểm 8 đòi đại biểu người bản xứ bên cạnh Nghị viện Pháp), không đòi độc lập ngay; một nghiên cứu ghi Phan Châu Trinh, Phan Văn Trường cùng Nguyễn Ái Quốc soạn, Phan Văn Trường viết bản tiếng Pháp, ký tên "Nguyễn Ái Quấc" → đúng cách nói an toàn ở B4 | [Bản dịch tiếng Anh — marxists.org](https://www.marxists.org/reference/archive/ho-chi-minh/works/1919/0001.htm), [Tạp chí Giáo chức — vjol.info.vn](https://vjol.info.vn/giaochuc/article/view/102449), [Cổng thông tin Hà Tĩnh](https://hatinh.gov.vn/vi/bai-viet/ho-chi-minh-bieu-tuong-tuyet-voi-cua-khat-vong-tu-do) |
| F1 | **Khớp phần chính:** tài xế Lojka rẽ vào phố Franz Joseph do không được báo (hoặc quên) đổi lộ trình, được lệnh dừng và quay lại, xe đứng yên vài giây khi lùi — đa số nguồn nói xe chết máy/kẹt số; vị trí đứng của Princip mỗi nguồn kể khác → lời đọc "xe dừng lại ngay trước mặt…" là an toàn | [History.com — How a Wrong Turn Started World War I](https://www.history.com/news/how-a-wrong-turn-started-world-war-i), [Wikipedia — Leopold Lojka](https://en.wikipedia.org/wiki/Leopold_Lojka), [Smithsonian — the death car](https://www.smithsonianmag.com/legacy_blog/curses-archduke-franz-ferdinand-and-his-astounding-death-car/) |

Kết luận: các dữ kiện chủ lực của mở đầu (F1) và lăng kính Việt Nam (F29, F36) có nguồn độc lập khớp; F31 phải giữ cách nói "hàng nghìn"; F33 (184 triệu phrăng) chưa tra được trong lượt này — chỉ nói "hàng trăm triệu phrăng" hoặc "theo sách giáo khoa".
