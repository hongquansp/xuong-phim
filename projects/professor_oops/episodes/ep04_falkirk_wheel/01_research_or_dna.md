---
ep_id: ep04_falkirk_wheel
file: 01_research_or_dna
gate: G1
gate_status: approved
approved_by: "Chủ kênh"
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep04_falkirk_wheel G1"
produced_by: Antigravity (skill 02)
model: Gemini 4 Hydrogen (High)
dna_file: null
confidence: medium
updated: 2026-12-07
---

# Hồ sơ nghiên cứu — ep04_falkirk_wheel

> Tài liệu này thuộc **chế độ B** (sản xuất từ chủ đề gốc, mượn khung kể 5 đoạn của `templates_dna/dna_kechuyen_nghichly_nhanvat_short.json`).
> Hồ sơ viết bằng **tiếng Việt** để chủ kênh duyệt G1 (`projects/professor_oops/rules.md` mục 5); trích dẫn, từ khóa và câu hook gợi ý giữ **tiếng Anh** kèm nghĩa tiếng Việt.
> Xong: `gate_status: review`. Chủ kênh duyệt bằng `/approve ep04_falkirk_wheel G1`.

---

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành

- **Bánh xe Falkirk** (*The Falkirk Wheel*, Scotland) là bánh xe nâng thuyền kiểu quay đầu tiên và duy nhất trên thế giới, khánh thành ngày **24/5/2002** bởi Nữ hoàng Elizabeth II để nối lại kênh **Forth & Clyde** và kênh **Union** sau gần 70 năm bị cắt đứt (từ 1933).
- Toàn hệ thống bánh xe cao **35 m**, sử dụng **~1.200 tấn thép**, nhưng chỉ trực tiếp nâng thuyền lên độ cao **24 m**; phần chênh **11 m** còn lại (trong tổng chênh lệch ~35 m giữa hai kênh) do **2 âu tàu** và **đường hầm Rough Castle** (dài ~180 m, chạy dưới bức tường La Mã cổ Antonine Wall) đảm nhận.
- Nhờ **định luật Archimedes**, thuyền nổi đẩy ra lượng nước nặng đúng bằng chính nó nên hai bồn đối xứng (dù một bên có thuyền, một bên trống) luôn nặng bằng nhau — bánh xe chỉ cần **10 động cơ thủy lực (tổng 22,5 kW)** quay 180° trong **~4–5 phút**, tiêu thụ **~1,5 kWh** điện (thường ví bằng đun **8 ấm nước gia đình** chuẩn Anh).
- **Cảnh báo chống nói quá cho kịch bản:** Bánh xe **không** "chạy miễn phí" hay "tự quay không tốn điện" — ngoài 1,5 kWh thắng ma sát và quán tính, hệ thống còn dùng điện cho cảm biến mực nước, cửa kín nước và bơm giữ khô hố máy phía dưới (*dry well*). Câu chuyện kỹ sư trẻ bị chế giễu trong brief là **hư cấu** để kể theo khung kênh mẫu; phần cuối phải tách rõ sự thật công trình.

---

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** *Làm thế nào một bánh xe thép khổng lồ cao 35 m ở Scotland có thể nhấc cả những chiếc thuyền nặng hàng chục tấn lên cao 24 m chỉ bằng lượng điện tương đương đun 8 ấm nước?*
- **Câu hỏi phụ (tương ứng các nhịp nội dung của video ~60 giây):**
  1. **Bối cảnh & đặt cược:** Hai con kênh ở Scotland từng bị ngăn cách bởi độ cao 35 m ra sao, và "cầu thang" 11 âu tàu cũ chậm chạp đến mức nào trước khi bị dỡ bỏ?
  2. **Nghịch lý kỹ thuật:** Tại sao ý tưởng "vòng đu quay cho thuyền" lại nghe phi lý về mặt tải trọng nếu chỉ nhìn vào khối lượng thép và thuyền?
  3. **Cơ chế vật lý (giải thích bằng hình):** Định luật Archimedes giải quyết bài toán cân bằng hai bồn nước như thế nào?
  4. **Giới hạn thực tế & thông số thật:** Bánh xe thực sự tốn bao nhiêu điện, quay mất bao lâu, và phần độ cao còn lại được xử lý thế nào?
  5. **Kết quả lịch sử:** Công trình thật ra đời khi nào, giá trị thực tế ra sao, và kỷ lục thế giới của nó có chính xác không?

---

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`.
> **Lưu ý truy cập:** Toàn bộ nguồn dưới đây được tra cứu qua `search_web` ngày 2026-12-07 (chưa mở trực tiếp file HTML/PDF gốc nên các URL cụ thể không được điền để tránh suy đoán link; mức tin cậy toàn hồ sơ đặt `medium`).

| F# | Phát biểu | Số liệu | Nguồn (tên + tình trạng link) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | Điện năng tiêu thụ cho mỗi nửa vòng quay 180° (nâng/hạ thuyền) và phép ví "đun 8 ấm nước" (do British Waterways / Scottish Canals đưa ra; hợp lý vật lý vì ấm Anh 2,5–3 kW đun ~1,5–1,7 L tốn ~0,18–0,19 kWh/ấm × 8 ≈ 1,5 kWh) | **1,5 kWh** (~5,4 MJ) / nửa vòng 180° ≈ đun **8 ấm nước** *(một số bài thứ cấp ghi nhầm là "một vòng" hoặc ~1,2 kWh)* | Scottish Canals (`scottishcanals.co.uk`), ICE (`ice.org.uk`), Wikipedia (`wikipedia.org`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 (tài liệu công bố từ 2002–2025) | Bậc 1 & 2 (khớp nhiều nguồn độc lập) | Cao |
| F2 | Hệ thống truyền động chính của bánh xe Falkirk | **10 động cơ thủy lực**, tổng công suất **22,5 kW**, kéo trục chính đường kính **3,8 m** | Wikipedia (`wikipedia.org`), EPFL (`epfl.ch`), tài liệu kỹ thuật tổng hợp *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 2 & 3 (khớp phép tính `22,5 kW × 4/60 h = 1,5 kWh`) | Trung bình–Cao |
| F3 | Thời gian quay một nửa vòng (180°) | **~4 phút** (phần quay cơ học với tốc độ ~1/8 vòng/phút) đến **5–5,5 phút** (gồm đóng/mở cổng & cập bến; cả hành trình qua khu vực bánh xe ~15 phút) | Scottish Canals (`scottishcanals.co.uk`), Wikipedia (`wikipedia.org`), Tony Gee (`tonygee.com`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |
| F4 | ⚠ Dung sai chênh lệch mực nước tối đa giữa hai bồn do hệ thống cảm biến & van điều khiển duy trì trước khi quay | **37 mm** (~1,5 inch) *(⚠ con số này mới thấy ở tài liệu mô tả thứ cấp/Scribd/IELTS, chưa mở được hồ sơ điều khiển gốc của Butterley)* | Tài liệu mô tả kỹ thuật thứ cấp (`scribd.com`, `ieltsetc.com`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 3 (chưa đối chiếu được nguồn bậc 1) | Thấp (`⚠ chưa kiểm chứng`) |
| F5 | Chiều cao (đường kính) bánh xe, độ cao bánh xe trực tiếp nâng thuyền, và tổng chênh lệch hai kênh | Đường kính bánh xe **35 m** (115 ft); bánh xe nâng **24 m** (79 ft); tổng chênh giữa hai kênh **35 m** (115 ft) | ICE (`ice.org.uk`), Scottish Canals (`scottishcanals.co.uk`), Tony Gee (`tonygee.com`), Wikipedia *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |
| F6 | Bộ phận đảm nhận **11 m** chênh lệch độ cao còn lại giữa cầu máng trên cao của bánh xe và kênh Union | **2 âu tàu** (double lock) + **đường hầm Rough Castle** dài **~180 m** (hoặc 334 m nếu tính cả phần dẫn/cổng hầm), đi dưới tường La Mã cổ Antonine Wall | ICE (`ice.org.uk`), Scottish Canals, GSG (`gsg.org.uk`), Waterway Routes *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |
| F7 | Khối lượng thép của bánh xe Falkirk | **~1.200 tấn** thép kết cấu *(Tony Gee nêu ~1.300 tấn tính thêm chi tiết phụ; một số nguồn du lịch ghi ~1.800 tấn khi gộp nước/cấu kiện)* | ICE (`ice.org.uk`), Scottish Canals (`scottishcanals.co.uk`), Tony Gee (`tonygee.com`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |
| F8 | Kích thước mỗi bồn (gondola/caisson), lượng nước và khối lượng cân bằng *(có độ lệch giữa các nguồn)* | Dài **~25 m**, rộng **~6,5 m**; xác bồn rỗng ~50 tấn; mỗi bồn chứa **~250.000 lít** (250 tấn nước vận hành; cả hai bồn cân bằng **~500 tấn**) hoặc ghi **80.000 gallon** (**~302 tấn / 302.000 lít** nếu tính US gallon, hoặc **~360.000 lít** nếu tính Imperial gallon; tổng hai bồn ~600 tấn) | Tony Gee (`tonygee.com`), ICE (`ice.org.uk`), Wikipedia (`wikipedia.org`), EPFL (`epfl.ch`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 (ghi nhận rõ chênh lệch do quy đổi gallon & mực nước vận hành) | Trung bình–Cao |
| F9 | Sức chở mỗi bồn nước | Chở thuyền dài tới **~20 m**; mỗi bồn chứa **tối đa 4 thuyền kênh tiêu chuẩn** (tối đa **8 thuyền** cả hai bồn trong một lượt đổi chiều, tùy kích thước) | Marine Cruises (`marinecruises.co.uk`), Odyssey Traveller (`odysseytraveller.com`), tài liệu kỹ thuật tổng hợp *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 2 & 3 | Trung bình–Cao |
| F10 | Dãy âu tàu lịch sử tại Falkirk nối kênh Union (xây xong 1822) với kênh Forth & Clyde | **11 âu tàu** (staircase flight of 11 locks) dài ~1,5 km gồm **44 cánh cửa âu tàu**; đi qua mất **nhiều giờ đến gần trọn một ngày** (thường dẫn 6–8 giờ) | Scottish Canals (`scottishcanals.co.uk`), ICE (`ice.org.uk`), British Heritage (`britishheritage.com`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |
| F11 | Thời điểm hai kênh bị cắt đứt và đóng cửa hoàn toàn | Dãy 11 âu tàu ngừng hoạt động và **bị tháo dỡ / san lấp năm 1933** (hai kênh mất kết nối từ **1933**); kênh Forth & Clyde đóng giao thông năm **1963**, kênh Union đóng chính thức năm **1965** | ICE (`ice.org.uk`), Scottish Canals (`scottishcanals.co.uk`), Wikipedia (`wikipedia.org`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |
| F12 | Mốc dự án Millennium Link: phân biệt 2001 vs 2002 và ngày khánh thành | Kênh Forth & Clyde mở lại toàn tuyến **tháng 5/2001**, các mảng bánh xe lắp thử tại Derbyshire rồi chở 35 xe tải tới Falkirk lắp xong **cuối 2001**; bánh xe được **Nữ hoàng Elizabeth II khánh thành chính thức ngày 24/5/2002** | Scottish Canals (`scottishcanals.co.uk`), Wikipedia (`wikipedia.org`), Gentles (`gentles.info`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 (sự kiện 2001–2002) | Bậc 1 & 2 | Cao |
| F13 | Chi phí dự án Millennium Link và riêng Bánh xe Falkirk | Toàn dự án Millennium Link: **~78 triệu bảng Anh** (Wikipedia/Millennium Commission) đến **~84,5 triệu bảng Anh** (ICE/Scottish Canals, tính tổng chương trình); riêng Bánh xe Falkirk: **~17–17,5 triệu bảng Anh** | ICE (`ice.org.uk`), Wikipedia (`wikipedia.org`), Millennium Link (`millenniumlink.org.uk`), Undiscovered Scotland *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 (số liệu 2002) | Bậc 1 & 2 | Cao |
| F14 | Tính độc nhất trên thế giới và dung sai lắp ghép thử tại xưởng | Là **bánh xe nâng thuyền kiểu quay đầu tiên và duy nhất trên thế giới** (Guinness World Records; các công trình như Tam Hiệp, Goupitan, Strépy-Thieu, Anderton là thang nâng thẳng đứng hoặc mặt phẳng nghiêng). Lắp thử ở Derbyshire với dung sai **10 mm** | Guinness World Records (`guinnessworldrecords.com`), ICE (`ice.org.uk`), Wikipedia (`wikipedia.org`) *(tra cứu qua search_web, chưa mở trực tiếp link)* | Tra cứu 2026-12-07 | Bậc 1 & 2 | Cao |

### Góc khán giả kênh (Mỹ, Anh, Canada, Úc — 13–34 tuổi)
*(Thay cho "Góc Việt Nam" theo hướng dẫn của Skill 02 cho kênh `language: en`)*

- **Khác biệt văn hóa về "ấm đun nước" (kettle):** Khán giả Anh/Úc quen với ấm siêu tốc 230 V công suất ~3.000 W (đun sôi nước rất nhanh, phép ví "boil 8 kettles" của Scottish Canals cực kỳ gần gũi). Ngược lại, phần lớn khán giả Mỹ (chiếm tỷ lệ lớn người xem YouTube tiếng Anh) dùng điện 120 V nên ấm điện chỉ ~1.500 W và ít dùng ấm điện hơn — khi viết kịch bản tiếng Anh, cụm *"eight kettles"* vẫn rất ấn tượng về mặt hình ảnh, hoặc có thể giữ *"boiling eight household kettles"* (như cách các video triệu view tiếng Anh vẫn dùng) vì con số 1,5 kWh không đổi.
- **Đơn vị đo lường:** Khán giả Bắc Mỹ (Mỹ) quen dùng **feet** và **tons** hơn **metres** và **tonnes**. Kịch bản có thể dùng **feet** (115 ft tall, 79 ft lift — tương đương tòa nhà 8 tầng) hoặc ghi rõ **metres** kèm quy đổi trực giác (8-story building / 8 double-decker buses) để khán giả Mỹ–Anh đều hình dung ngay trong 1 giây.

---

## B3. Dẫn chứng đắt giá (câu chuyện / ca cụ thể)

| D# | Câu chuyện (ai, ở đâu, khi nào, kết quả) | Vì sao "đắt" | Hình ảnh hóa được bằng gì | Nguồn |
|---|---|---|---|---|
| D1 | **Chiếc Lego của con gái 8 tuổi:** Khi kiến trúc sư trưởng **Tony Kettle** (hãng RMJM) cần thuyết phục các kỹ sư và nhà đầu tư về cơ chế quay của hai cánh tay thép, ông đã dùng **bộ xếp hình Lego của cô con gái 8 tuổi** để lắp mô hình quay thử nghiệm, kết hợp hình ảnh xương sườn cá voi, chân vịt tàu thủy và rìu hai lưỡi Celtic. | Cụ thể (Tony Kettle, RMJM), bất ngờ (công trình 17,5 triệu bảng bắt đầu từ đồ chơi trẻ em), giàu cảm xúc (tình cha con + sáng tạo vượt lối mòn), dễ hình dung. | Bàn tay đặt hai mảnh Lego xoay trên bàn thiết kế, chuyển cảnh match-cut sang bánh xe thép 3D khổng lồ. *(Lưu ý: nếu dùng trong phim, không vẽ chân dung giống người thật Tony Kettle).* | `rmjm.com`, `kettle.co`, `kiddle.co` *(tra cứu qua search_web)* |
| D2 | **Cuộc hành xác qua 11 âu tàu (1822–1933):** Trước khi bị tháo dỡ năm 1933, người lái thuyền đi từ kênh Forth & Clyde lên kênh Union tại Falkirk phải tự đóng/mở **44 cánh cửa gỗ nặng trịch qua 11 âu tàu** nối tiếp nhau suốt 1,5 km — mất **6–8 tiếng tới gần trọn một ngày**. Hiện nay, bánh xe Falkirk xoay nửa vòng chỉ mất ~4–5 phút. | Tương phản cực mạnh ("gần cả ngày vs 4 phút"), thể hiện công sức con người trong lịch sử công nghiệp. | Cảnh nhân vật 2D đẩy cánh cửa gỗ khổng lồ mồ hôi nhễ nhại dưới đồng hồ chạy vèo từ sáng tới tối, cắt sang cảnh bánh xe xoay êm ru. | `scottishcanals.co.uk`, `ice.org.uk`, `britishheritage.com` *(tra cứu qua search_web)* |
| D3 | **Vụ phá hoại làm ngập hố máy ngay trước lễ khánh thành (4/2002):** Tháng 4/2002, vài tuần trước ngày mở cửa dự kiến 1/5/2002, kẻ gian đã cạy khóa cửa xả ở kênh Union làm **hàng triệu gallon nước** tràn qua đập vào **hố khô (*dry well*)** dưới chân bánh xe, phá hỏng hệ thống điện–thủy lực (thiệt hại hàng trăm nghìn bảng). Đội kỹ sư làm việc ngày đêm sửa kịp để **Nữ hoàng Elizabeth II khánh thành đúng ngày 24/5/2002**. | Kịch tính thật ngoài đời (suýt vỡ kế hoạch trước giờ G), chứng minh bánh xe phụ thuộc chặt chẽ vào hố khô & hệ thống bơm bảo vệ. | Cảnh nước xanh tràn vào khoang máy dưới lòng đất, đèn báo động nhấp nháy, rồi thợ sửa chữa bơm cạn nước trước ngày mở cửa. | `scotsman.com`, `independent.co.uk`, `gentles.info` *(tra cứu qua search_web)* |
| D4 | **"Bộ xếp hình thép" chở bằng 35 xe tải (2001):** Hãng **Butterley Engineering** chế tạo và lắp thử toàn bộ bánh xe 1.200 tấn ngay tại nhà máy ở Derbyshire (Anh) với sai số chỉ **10 mm**, rồi tháo tung từng mảnh chất lên **35 xe tải** chở lên Falkirk (Scotland) để lắp lại lần cuối trong tháng 8/2001. | Con số cực kỳ trực quan (1.200 tấn, 10 mm, 35 xe tải), minh họa quy mô cơ khí chính xác. | Đoàn 35 xe tải nối đuôi nhau trên đường đồi Scotland chở các cánh tay thép khổng lồ, ghép khít vào trục trung tâm. | `ice.org.uk`, `gentles.info`, `mini-ielts.com` *(tra cứu qua search_web)* |

---

## B4. Góc nhìn phản biện

### 1. Steelman 2 quan điểm phản biện / hoài nghi công trình

- **Quan điểm phản biện 1 — Tại sao không làm lại âu tàu truyền thống cho bền vững và đơn giản?**
  - *Lập luận mạnh nhất:* Âu tàu truyền thống chạy hoàn toàn bằng trọng lực và nước kênh tự nhiên, không cần động cơ thủy lực 22,5 kW, không cần cảm biến mực nước 37 mm, không sợ ngập hố máy làm hỏng bảng mạch điện (như sự cố phá hoại tháng 4/2002 từng khiến bánh xe tê liệt). Thực tế, ngay cả khi có Bánh xe Falkirk, các kỹ sư **vẫn phải xây thêm 2 âu tàu** ở Rough Castle để xử lý 11 m cuối cùng — nghĩa là bánh xe không thay thế hoàn toàn được âu tàu.
  - *Phản hồi cân bằng:* Dãy 11 âu tàu cũ đòi hỏi hàng nghìn khối nước chảy xuôi mỗi lượt đi qua (lãng phí nước nguồn kênh trên cao) và mất gần cả ngày vận hành; đường nối cũ cũng đã bị đô thị hóa và vướng di tích tường La Mã Antonine Wall. Bánh xe giải quyết được cả hai bài toán tốc độ (~4–5 phút quay) và tiết kiệm nước, chỉ tiêu tốn 1,5 kWh mỗi lượt.

- **Quan điểm phản biện 2 — Chi phí công 78–84,5 triệu bảng Anh cho một tuyến kênh giải trí có đáng không?**
  - *Lập luận mạnh nhất:* Khi Millennium Link hoàn thành năm 2002, giao thông đường thủy nội địa ở Scotland không còn là tuyến vận tải hàng hóa công nghiệp chủ lực (vốn đã thua đường sắt và đường bộ từ thập niên 1930–1960). Chi ~84,5 triệu bảng tiền công quỹ (trong đó riêng bánh xe ~17,5 triệu bảng) chỉ để phục vụ thuyền du lịch giải trí là khoản đầu tư rất đắt đỏ.
  - *Phản hồi cân bằng:* Ngoài giá trị kết nối lại tuyến thủy 109 km từ bờ Tây sang bờ Đông Scotland, công trình biến một vùng hậu công nghiệp bị bỏ hoang thành điểm nhấn du lịch thu hút khoảng **300.000–500.000 lượt khách/năm** (`scottishcanals.co.uk`), tạo tác động tái thiết đô thị và thương hiệu kỹ thuật cho Scotland.

### 2. Giới hạn của dữ liệu & những điều chưa biết chắc

- **Chênh lệch dung tích bồn nước giữa các nguồn:** Các tài liệu đều thống nhất phần cân bằng Archimedes, nhưng số liệu tuyệt đối về thể tích nước mỗi bồn dao động từ **250.000 lít** (~250 tấn nước, tổng hai bồn 500 tấn) đến **302.000 lít** (80.000 US gallons) và **360.000 lít** (80.000 Imperial gallons). Kịch bản **không nên** đọc một con số dung tích bồn quá tuyệt đối nếu không cần thiết; thay vào đó tập trung vào các con số chắc chắn bậc 1 là **chiều cao 35 m (115 ft)**, **độ nâng 24 m (79 ft)**, **1.200 tấn thép**, **1,5 kWh / ~8 ấm nước**.
- **Con số dung sai 37 mm:** Chưa mở được tài liệu kỹ thuật gốc của Butterley Engineering để kiểm chứng trực tiếp con số "37 mm" (F4 đánh dấu `⚠ chưa kiểm chứng`). Kịch bản nên mô tả bằng hình ảnh *"cảm biến giữ hai bồn bằng mực nhau"* thay vì khẳng định cứng "37 mm".
- **Tốc độ quay & lượng điện tổng của cả trạm:** Con số **1,5 kWh** là điện năng quay bánh xe một nửa vòng (180°); tổng điện năng vận hành cả khu phức hợp (gồm bơm hố khô, cổng kín nước, chiếu sáng, khóa âu tàu phụ) cao hơn nhưng không có số liệu tách bạch công khai từng hạng mục qua `search_web`.

---

## B5. Hiểu lầm phổ biến & sự thật bất ngờ (nguyên liệu cho hook)

1. **Nhiều người nghĩ:** Bánh xe Falkirk tự quay hoặc "chạy không tốn điện" vì hai đầu luôn cân bằng nhau (động cơ vĩnh cửu).
   **Thực tế (`F1`, `F2`, D3):** Nó **không** tự quay. Bánh xe vẫn tiêu thụ **1,5 kWh** cho mỗi nửa vòng quay nhờ 10 động cơ thủy lực (22,5 kW) để thắng ma sát trục/bánh răng và quán tính khối thép 1.200 tấn. Ngoài ra, nó còn cần bơm chạy liên tục giữ khô cái **hố khô (*dry well*)** dưới chân bánh xe — nếu hố bị ngập nước, bồn dưới sẽ nổi lên do lực đẩy Archimedes và phá hỏng cân bằng!

2. **Nhiều người nghĩ:** Khi một chiếc thuyền nặng chui vào bồn bên trái còn bồn bên phải trống không, bồn bên trái sẽ nặng trĩu xuống.
   **Thực tế (`F1`, `F8`):** Nhờ **định luật Archimedes**, thuyền nổi đẩy ra ngoài lượng nước nặng **đúng bằng trọng lượng chính chiếc thuyền đó** (miễn là mực nước bồn giữ bằng kênh trước khi đóng cổng). Vì thế bồn có thuyền và bồn trống nặng **y hệt nhau**.

3. **Nhiều người nghĩ:** Bánh xe Falkirk nâng thuyền trọn vẹn từ mặt kênh dưới lên mặt kênh trên trong một cú xoay.
   **Thực tế (`F5`, `F6`):** Hai kênh chênh nhau **35 m**, nhưng bánh xe chỉ nâng **24 m**. **11 m** còn lại thuyền vẫn phải đi qua **đường hầm Rough Castle** (chui bên dưới bức tường La Mã cổ Antonine Wall) và **2 âu tàu truyền thống** mới lên tới kênh Union.

4. **Nhiều người nghĩ:** Bánh xe Falkirk là một phần của dãy công trình cổ từ thế kỷ 19 hoặc mở cửa năm 2001.
   **Thực tế (`F11`, `F12`, `F14`):** Dãy **11 âu tàu** cũ (1822) đã bị **tháo dỡ từ năm 1933**. Năm **2001** mới chỉ mở lại kênh Forth & Clyde và lắp xong phần lớn kết cấu bánh xe; lễ khánh thành chính thức của **Bánh xe Falkirk** là ngày **24/5/2002** (bởi Nữ hoàng Elizabeth II). Và đến năm 2026, nó vẫn là **bánh xe nâng thuyền kiểu quay duy nhất trên thế giới**.

5. **Tách rõ HƯ CẤU vs SỰ THẬT cho kịch bản (`00_input_brief.md`):**
   - **Phần hư cấu (theo khung kể kênh mẫu):** Câu chuyện một kỹ sư trẻ đề xuất ý tưởng "vòng đu quay cho thuyền", bị một quan chức/kỹ sư lão làng chế giễu, rồi phe làm "âu tàu truyền thống" thua cuộc trước biến số thời gian/lưu lượng để bánh xe thắng ở cuối — **đây là kịch bản nhân vật hư cấu** (ngoài đời thực, Falkirk Wheel được đội ngũ liên ngành RMJM + Butterley Engineering + Arup + Tony Gee & Partners thiết kế theo đặt hàng của dự án Millennium Link, không có màn cá cược hay chế giễu cá nhân nào được ghi nhận trong sử liệu).
   - **Phần sự thật:** Mọi thông số kỹ thuật (`F1–F3`, `F5–F14`), cơ chế Archimedes, lịch sử 11 âu tàu bị dỡ năm 1933 và khánh thành năm 2002 là **sự thật đã kiểm chứng**. Kịch bản cần nói rõ sự thật này ở đoạn kết (theo `rules.md` mục 4).

---

## B6. Khoảng trống nội dung (trên YouTube tiếng Anh)

Qua rà soát các video và Shorts tiếng Anh phổ biến về *Falkirk Wheel* (như video mô phỏng 3D của Jared Owen, các Shorts "How the Falkirk Wheel lifts boats on the energy of a few kettles", và video giải thích cơ chế):

- **Các video hiện có đang nói gì:** Hầu hết lặp lại cùng một công thức: giới thiệu bánh xe ở Scotland, nêu con số "8 kettles / 1.5 kWh", vẽ sơ đồ thuyền đẩy nước tràn ra theo định luật Archimedes, và khoe bánh răng hành tinh giữ bồn thăng bằng.
- **Các video hiện có CHƯA nói / nói chưa rõ:**
  1. **Cái bẫy "hố khô" (*dry well*) dưới chân bánh xe:** Ít Short nào giải thích rằng nếu hố dưới chân bánh xe bị ngập nước (như sự cố tháng 4/2002), bồn hạ xuống sẽ chạm nước, chịu lực đẩy nổi và làm hỏng toàn bộ cân bằng Archimedes!
  2. **24 m vs 35 m (bí mật 11 m cuối cùng):** Hầu hết Shorts nói như thể bánh xe nâng một mạch từ kênh này sang kênh kia, bỏ qua chi tiết **2 âu tàu + đường hầm chui dưới tường La Mã cổ Antonine Wall**.
  3. **Khung kể chuyện nghịch lý + giải thích bằng hình tối giản:** Các video dài giải thích kỹ nhưng chậm; còn các Shorts hiện tại chủ yếu dùng cảnh quay flycam thực tế hoặc timelapse, chưa có video hoạt hình 2D/3D nhịp nhanh đối lập giữa "cầu thang 11 âu tàu mất cả ngày" và "chiếc bánh xe dùng điện bằng 8 ấm nước".

---

## B7. Từ khóa (tiếng Anh — theo `channel.language: en`)

- **Từ khóa chính:** `falkirk wheel` *(khớp `main_keyword` trong `00_input_brief.md`)*
- **Từ khóa phụ (5–10 từ khóa):**
  1. `how the falkirk wheel works`
  2. `falkirk wheel archimedes principle`
  3. `rotating boat lift scotland`
  4. `falkirk wheel 8 kettles`
  5. `falkirk wheel physics explained`
  6. `world's only rotating boat lift`
  7. `falkirk wheel energy consumption`
  8. `forth and clyde union canal lift`
- **Câu hỏi người xem hay tìm:**
  - *How does the Falkirk Wheel actually work?*
  - *Why does the Falkirk Wheel use so little energy?*
  - *How many kettles does it take to turn the Falkirk Wheel?*
  - *How much does a boat weigh on the Falkirk Wheel?*
  - *Is the Falkirk Wheel the only rotating boat lift in the world?*
- **Biến thể chính tả / số nhiều / cách gọi khác:** `the falkirk wheel`, `falkirk boat lift`, `falkirk canal wheel`, `scotland boat wheel`, `falkirk wheel locks`, `falkirk wheel archimedes`, `falkirk wheal` *(lỗi gõ phổ biến)*

---

## B8. Gợi ý 3 góc kể chuyện (Claude chọn khi viết kịch bản)

*(Khớp khung 5 đoạn của `templates_dna/dna_kechuyen_nghichly_nhanvat_short.json` và `rules.md` mục 4; câu hook tiếng Anh ≤ 3 giây, vào thẳng hành động + con số cụ thể, không chào hỏi.)*

### Góc 1 — "Bánh xe 1.200 tấn chạy bằng điện đun ấm nước" *(Đề xuất chính — bám sát brief G0)*
- **Câu hook gợi ý (EN):** *"He plugged a 1,200-ton boat wheel into the wall—using just eight kettles of power."*
  *(Nghĩa TV: "Anh ta cắm phích cho bánh xe nâng thuyền 1.200 tấn chạy bằng lượng điện chỉ bằng 8 ấm nước.")*
- **Số liệu / dẫn chứng chủ lực:** `F7` (1.200 tấn thép), `F1` (1,5 kWh ≈ 8 ấm nước), `F10` (11 âu tàu cũ / 44 cửa mất cả ngày), `F5` (nâng 24 m trong tổng 35 m), `F12` + `F14` (sự thật: khánh thành 2002, bánh xe quay duy nhất thế giới).
- **Cảm xúc chủ đạo:** Tò mò nghịch lý → hả hê khi "ý tưởng điên rồ" dùng định luật Archimedes đánh bại sức người truyền thống.

### Góc 2 — "Đua thời gian: 11 âu tàu vs 1 vòng quay 4 phút" *(Đối đầu tốc độ & công sức)*
- **Câu hook gợi ý (EN):** *"It used to take 44 heavy lock gates and an entire day to cross this hill."*
  *(Nghĩa TV: "Trước đây người ta mất 44 cánh cửa âu tàu nặng trịch và trọn một ngày trời mới vượt qua nổi con dốc này.")*
- **Số liệu / dẫn chứng chủ lực:** `F10` (11 âu tàu, 44 cửa, mất cả ngày), `F11` (bị dỡ năm 1933), `F3` (quay nửa vòng ~4 phút), `F1` (1,5 kWh), `F6` (11 m cuối qua 2 âu tàu + hầm dưới tường La Mã).
- **Cảm xúc chủ đạo:** Ngột ngạt vì lao động thủ công chậm chạp → bùng nổ nhẹ nhõm nhờ tư duy vật lý thông minh.

### Góc 3 — "Trò đùa ghép Lego trên bản vẽ" *(Góc cảm hứng sáng tạo — lấy cảm hứng từ D1)*
- **Câu hook gợi ý (EN):** *"The engineer pitched a 115-foot boat lift using his kid's plastic bricks."*
  *(Nghĩa TV: "Người kỹ sư thuyết trình dự án thang nâng thuyền cao 35 m bằng mấy mảnh ghép đồ chơi của con mình.")*
- **Số liệu / dẫn chứng chủ lực:** D1 (ý tưởng dùng mô hình Lego ngoài đời thật — kể thành nhân vật hư cấu để không dựng người thật), `F5` (35 m / 115 ft), `F8` (hai bồn cân bằng), `F1` (1,5 kWh ≈ 8 ấm nước), `F14` (duy nhất thế giới).
- **Cảm xúc chủ đạo:** Bất ngờ hài hước ("đồ chơi mà thành kiệt tác thật") → thán phục nguyên lý Archimedes đơn giản đến khó tin.

---

## B9. Nguồn tham khảo đầy đủ

*(Ghi rõ bậc nguồn theo Bước 3 Skill 02. Do chạy qua công cụ `search_web` không mở trực tiếp từng trang HTML gốc, hồ sơ chỉ ghi tên tổ chức/tên miền đã được trích dẫn trong kết quả tìm kiếm, tuyệt đối không tự suy đoán hay bịa URL chi tiết.)*

| Bậc | Tên nguồn / Tổ chức | Tên miền | Nội dung đã đối chiếu | Tình trạng truy cập |
|---|---|---|---|---|
| **Bậc 1** | **Scottish Canals** (đơn vị quản lý & vận hành Bánh xe Falkirk) | `scottishcanals.co.uk` | 1,5 kWh / 8 ấm nước, 11 âu tàu cũ & 44 cửa âu tàu, thời gian 5 phút / 15 phút, khách tham quan 300k–500k/năm, lịch sử đóng 1933 & mở lại 2001–2002 | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 1** | **Institution of Civil Engineers (ICE)** | `ice.org.uk` | Chiều cao 35 m, nâng 24 m, 2 âu tàu (11 m cuối), 1.200 tấn thép, 11 âu tàu dỡ năm 1933, tổng chi phí Millennium Link 84,5 triệu bảng, RMJM / Butterley / Arup / Tony Gee | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 1** | **Guinness World Records** | `guinnessworldrecords.com` | Xác nhận kỷ lục bánh xe nâng thuyền kiểu quay đầu tiên / lớn nhất & duy nhất thế giới | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 1** | **RMJM / Kettle Collective / Tony Gee & Partners** (đơn vị kiến trúc & thiết kế kết cấu) | `rmjm.com`, `kettle.co`, `tonygee.com` | Kích thước bồn ~25 m, lượng thép ~1.300 tấn, độ nâng 24 m, câu chuyện thiết kế Lego & nguồn cảm hứng của Tony Kettle | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 2** | **Wikipedia** (*Falkirk Wheel*, *Union Canal*, *Forth and Clyde Canal*, *Goupitan*, *Strépy-Thieu*) | `wikipedia.org` | 22,5 kW động cơ, 1,5 kWh, < 4 phút quay 180°, 80.000 gallons (~302 tấn), đóng cửa kênh 1963/1965, khánh thành 24/5/2002 bởi Nữ hoàng Elizabeth II, chi phí 78 triệu bảng, so sánh thang nâng Trung Quốc & châu Âu | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 2** | **The Scotsman / The Independent / British Heritage** | `scotsman.com`, `independent.co.uk`, `britishheritage.com` | Sự cố phá hoại làm ngập hố khô (*dry well*) tháng 4/2002, thời gian đi qua 11 âu tàu mất gần trọn một ngày (6–8 giờ) | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 2** | **EPFL / Millennium Link / Gentles.info** | `epfl.ch`, `millenniumlink.org.uk`, `gentles.info` | Cẩu lắp tháng 8/2001, hố khô chống lực đẩy nổi, quy đổi 250–302 tấn mỗi bồn | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |
| **Bậc 3 & 4** | **YouTube / Reddit / Tài liệu mô tả thứ cấp** | `youtube.com`, `reddit.com`, `scribd.com`, `ieltsetc.com` | Phân tích khoảng trống nội dung tiếng Anh, phản hồi khách du lịch (chậm, xếp hàng, mùi hầm), con số dung sai 37 mm *(đánh dấu ⚠ trong B2)* | Tra cứu qua `search_web` 2026-12-07 *(chưa mở trực tiếp link)* |

---

## B10. Giả định & giới hạn của hồ sơ

1. **Mức truy cập web & cách ghi nguồn:** Đã sử dụng công cụ `search_web` ngày **2026-12-07** với hơn 15 lượt truy vấn đối chiếu giữa các nguồn Bậc 1 (`scottishcanals.co.uk`, `ice.org.uk`, `guinnessworldrecords.com`, `rmjm.com`, `tonygee.com`) và Bậc 2 (`wikipedia.org`, `scotsman.com`, `independent.co.uk`). Tuy nhiên, môi trường headless này **không có công cụ mở trực tiếp trang web (`fetch_url`)** và kết quả `search_web` trả về link chuyển hướng Google Grounding nên **không ghi URL thô chưa mở được** (tuân thủ `STUDIO_RULES.md` / Skill 02 "tuyệt đối không bịa URL"). Vì vậy đặt `confidence: medium`.
2. **Giả định khi chạy headless (không hỏi lại được):**
   - Giữ định hướng từ `00_input_brief.md` (đã duyệt G0): thời lượng mục tiêu 60 giây, giọng kể duy nhất (ngôi thứ ba, tiếng Anh Mỹ), nhân vật hư cấu chỉ thuộc tập này, giải thích bằng hình lát cắt hai bồn nước & ấm đun nước.
   - Do khán giả kênh là người nói tiếng Anh (Mỹ, Anh, Canada, Úc), khi giải thích hình ảnh "8 ấm nước" (*8 kettles*), giả định kịch bản dùng nguyên phép ví nổi tiếng của Scottish Canals (chuẩn ấm Anh ~3 kW = ~1,5 kWh), không quy đổi sang thiết bị khác của Mỹ để giữ nguyên "fun fact" đặc trưng của công trình, nhưng khuyến cáo biên kịch tránh nói "chạy miễn phí" hoặc nhấn mạnh dung tích bồn nước không chắc chắn (250k vs 302k vs 360k lít).
3. **Các số liệu lệch nhau đã xử lý:**
   - **2001 vs 2002:** Đã tách rõ — kênh Forth & Clyde mở lại tháng 5/2001 và lắp xong kết cấu cuối 2001; khánh thành chính thức Bánh xe Falkirk ngày 24/5/2002.
   - **78 triệu vs 84,5 triệu vs 17,5 triệu bảng:** Đã tách rõ — 78–84,5 triệu là toàn dự án Millennium Link; 17–17,5 triệu là riêng Bánh xe Falkirk.
   - **250.000 L vs 302.000 L vs 360.000 L:** Đã ghi cả hai cách tính (mực vận hành ~250 tấn vs quy đổi 80.000 US/Imperial gallon).
   - **37 mm:** Đã gắn cờ `⚠ chưa kiểm chứng` vì mới thấy ở nguồn thứ cấp (`F4`).
4. **Kiểm tra bằng lệnh shell (`studio.mjs validate`):** **Chưa chạy được** trong phiên này theo ràng buộc môi trường headless của tác vụ — Claude sẽ kiểm tra sau khi nhận file.

## B11. Claude kiểm nguồn (2026-12-07) — áp dụng khi viết kịch bản

> Claude tra lại các mốc kịch bản sẽ dựa vào nhiều nhất (WebSearch, xem tiêu đề/tóm tắt kết quả). Bảng B2 giữ nguyên; các điểm dưới đây **thắng** bảng khi viết kịch bản.

- **F1 — 1,5 kWh mỗi nửa vòng: xác nhận** (Google Arts & Culture, Hackaday, Linda Hall Library). Phép ví "8 ấm nước" là **cách nói phổ biến**, Linda Hall Library còn hỏi "ai nghĩ ra" → kịch bản nói "about the energy to boil eight kettles" như một phép so sánh, không như số đo.
- **Cơ chế Archimedes + giữ mực nước hai bồn bằng nhau: xác nhận** (Hackaday, Interesting Engineering). Con số dung sai 37 mm (F4) chỉ có nguồn thứ cấp → **không đọc con số này**.
- **F10, F11 — dãy 11 âu tàu, cắt đứt năm 1933: xác nhận** (Canmore: dãy 11 âu tàu lên cao khoảng 100 ft trong hơn nửa dặm; các nguồn ghi bỏ/lấp năm 1933, Wikipedia ghi lấp hẳn vào thập niên 1960). → Nói "the old staircase of eleven locks", "cut off in 1933"/"since the 1930s".
- **"Đi qua dãy âu tàu mất gần một ngày": CHƯA kiểm được** (không thấy nguồn gốc nào trong kết quả tìm) → **không dùng con số thời gian** cho dãy âu cũ; nói "slow" chung chung, hoặc chỉ so "eleven locks" với "one turn".
- **F12 — khánh thành chính thức 24/5/2002 (Nữ hoàng): khớp** với tìm trước (2026-12-06; có nguồn ghi 2001 là năm kênh mở lại) → nói "opened in 2002".
- **F14 — bánh xe nâng thuyền kiểu quay duy nhất: khớp** (Wikipedia, Atlas Obscura).
- Không dựng người thật (Nữ hoàng, kiến trúc sư Tony Kettle…) theo brief mục 6.
