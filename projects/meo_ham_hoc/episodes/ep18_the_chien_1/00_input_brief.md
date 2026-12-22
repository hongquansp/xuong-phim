---
ep_id: ep18_the_chien_1
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-08
gate_notes: "Chủ kênh gõ /approve ep18_the_chien_1 G0 (2026-12-08) — duyệt nguyên brief Claude điền, gồm các đề xuất ở mục 8 (11 phút, phe Hiệp ước đỏ / phe Liên minh xanh, không vẽ lãnh đạo kể cả Nguyễn Ái Quốc)."
created: 2026-12-08
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: video_dai        # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 660    # thời lượng mục tiêu (giây) — 11 phút, giữa khoảng 10–12 phút chủ kênh chọn 2026-12-08
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null               # không mượn DNA: DNA mặc định của kênh là nhịp Shorts 60 giây — video dài chỉ mượn cách kể nghịch lý (mục 5), nhịp cảnh theo bảng video dài của skill 04
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Chiến tranh thế giới thứ nhất (1914–1918) kể theo chuỗi domino — từ chiếc xe rẽ nhầm đường ở Sarajevo đến Hòa ước Véc-xai, và cuộc chiến bên kia bán cầu đã chạm tới Việt Nam thế nào (tập 1/2)"
main_keyword: "Chiến tranh thế giới thứ nhất"  # tên gọi trong sách giáo khoa — cách học sinh tìm
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.68       # tốc độ đọc thật của Tony Hoang đo ở ep17 (audio_sync 2026-12-08)
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep18_the_chien_1

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep18_the_chien_1 G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.
>
> *Claude điền 2026-12-08 theo quyết định của chủ kênh sau khi xem phân tích chủ đề hai cuộc Thế chiến: *"Đồng ý cả 3, không vẽ lãnh đạo, làm tập 1 đi"* — (1) làm 2 tập riêng 10–12 phút, bản gộp ra sau; (2) kể qua lăng kính Việt Nam khoảng 20–25% thời lượng; (3) không vẽ các nhà lãnh đạo. Chỗ ghi "(đề xuất)" là Claude đề xuất — chủ kênh sửa thẳng vào file hoặc nói lại trước khi duyệt. Mọi ngày tháng, con số dưới đây là đầu vào để G1 kiểm, chưa phải số liệu đã xác nhận.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Vì sao hai phát súng ở Sarajevo ngày 28/6/1914 — sau khi xe của Thái tử Áo-Hung rẽ nhầm đường — chỉ trong khoảng 5 tuần đã kéo các cường quốc châu Âu vào một cuộc chiến 4 năm, và vì sao hòa ước khép lại cuộc chiến ấy lại gieo mầm cho cuộc chiến thứ hai?
- **Góc tiếp cận riêng** (chủ kênh đồng ý 2026-12-08): **chuỗi domino + nghịch lý, nhìn qua lăng kính Việt Nam** — không kể biên niên từng mặt trận. Mỗi chương là một quân domino, mở bằng một câu hỏi treo; khoảng 20–25% thời lượng cho chỗ cuộc chiến chạm tới Việt Nam (người Việt bị đưa sang Pháp, Hội nghị Véc-xai). Khung chương (đề xuất — G1 kiểm dữ kiện, skill 03 có thể gộp/tách):
  1. **Mở đầu (≤ 15 giây):** chiếc xe rẽ nhầm đường ở Sarajevo, 28/6/1914 — một sai lầm vặt mở ra cuộc chiến của cả thế giới.
  2. **Thùng thuốc súng:** hai khối liên minh (phe Liên minh: Đức, Áo-Hung… · phe Hiệp ước: Anh, Pháp, Nga — theo cách gọi sách giáo khoa), chạy đua vũ trang, tranh giành thuộc địa.
  3. **Domino tháng 7/1914:** tối hậu thư, tổng động viên, các lời tuyên chiến nối nhau trong vài ngày đầu tháng 8.
  4. **"Về nhà trước Giáng sinh":** kế hoạch đánh nhanh đổ vỡ (trận Marne), mặt trận phía Tây đông cứng thành chiến hào — nghịch lý chiến tranh hiện đại đánh bằng chiến hào.
  5. **Bế tắc:** vũ khí mới, những trận đánh dài hàng tháng chỉ nhích vài cây số; người Việt bị đưa sang châu Âu làm lính và lính thợ.
  6. **Domino cuối:** Mỹ tham chiến, Nga rút khỏi chiến tranh, đình chiến 11/11/1918.
  7. **Véc-xai 1919:** hòa ước trừng phạt nước Đức; bản yêu sách của người Việt gửi hội nghị bị phớt lờ; kết bằng câu hỏi treo sang tập 2 (hòa bình chỉ kéo dài 20 năm).
- **Chuỗi phát hành** (chủ kênh đồng ý 2026-12-08): tập 1 (bài này) → tập 2 Thế chiến 2 (tập riêng, tạo sau) → bản gộp 20–25 phút ghép 2 tập, ra sau 1–2 tuần. Short ep17 (Hitler thi trượt) đã có dòng chờ link "video dài về Thế chiến 1 & Hòa ước Véc-xai" trong mô tả → gắn link tập này khi đăng.
- **Tài liệu sẵn có:** phân tích chủ đề chủ kênh dán vào (2026-12-08). G1 ưu tiên: sách giáo khoa Lịch sử Việt Nam (bài Chiến tranh thế giới thứ nhất; phong trào yêu nước đầu thế kỷ 20), Encyclopaedia Britannica, Bảo tàng Chiến tranh Hoàng gia Anh (IWM), Bảo tàng Chiến tranh Thế giới thứ nhất (National WWI Museum, Mỹ), các nghiên cứu về lính thợ Đông Dương ở Pháp, tư liệu của Bảo tàng Hồ Chí Minh / Bảo tàng Lịch sử Quốc gia về Bản yêu sách của nhân dân An Nam (1919).

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — học sinh THCS–THPT và người trẻ Việt Nam khoảng 13–24 tuổi thích lịch sử; với video dài: người tìm bài "Chiến tranh thế giới thứ nhất" (học bài, ôn thi) và người xem Shorts của kênh bấm sang.
- **Họ đã biết gì / chưa biết gì:** (đề xuất) biết tên cuộc chiến, năm 1914–1918, có thể nhớ "vụ ám sát ở Sarajevo" trong sách giáo khoa; chưa biết chuỗi phản ứng dây chuyền diễn ra nhanh và phi lý thế nào, chưa biết gần 10 vạn người Việt bị đưa sang Pháp (G1 kiểm số), và bản yêu sách năm 1919 liên quan gì đến hòa ước.
- **Sau khi xem, họ sẽ:** (đề xuất) nhớ được nguyên nhân — diễn biến chính — kết cục theo một mạch dễ nhớ (chuỗi domino); hiểu vì sao hòa ước 1919 mở đường cho Thế chiến 2; muốn xem tập 2.

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Chiến tranh thế giới thứ nhất không bắt đầu chỉ vì một phát súng ở Sarajevo, mà vì cả châu Âu đã xếp sẵn những quân domino — và hòa ước khép lại nó, gạt đi tiếng nói của các dân tộc thuộc địa như Việt Nam, lại gieo mầm cho cuộc chiến thứ hai.

## 5. Phong cách

- **Giọng điệu tập này:** kể chuyện tò mò, nhịp nhanh như phim nhưng trang trọng hơn Shorts; chỉ hóm nhẹ ở những chi tiết phi lý có thật (chiếc xe rẽ nhầm, lời hứa "về nhà trước Giáng sinh"); **không đùa về chết chóc, thương vong**. Mỗi chương mở bằng một câu hỏi treo và chốt bằng một quân domino đổ — bài học từ ep09 (người xem ở lại trung bình 32%, rời đi sau khoảng 2 phút): không có đoạn kể lể dài.
- **Phong cách hình ảnh:** khổ ngang 16:9; theo kinh thánh `characters/char_chibi_2d_trong_3d.md` — chibi 2D trong cảnh 3D, mỗi cảnh một góc máy; **bản đồ chiến sự kiểu sách giáo khoa là xương sống** (rules.md mục 2). Nhân vật chỉ là người thường chung chung: lính các phe (phân biệt bằng màu quân phục, không phù hiệu), người lính thợ Việt Nam ở Pháp, dân thường. Bối cảnh (đề xuất): phố Sarajevo 1914 và chiếc xe mui trần, phòng điện tín, ga tàu tổng động viên, chiến hào cách điệu, nhà máy ở Pháp có lính thợ Việt, sảnh hội nghị Véc-xai, bản yêu sách trên bàn. Toàn bộ ảnh vẽ mới khổ ngang (ảnh của ep17 là khổ dọc — chỉ dùng làm tham chiếu phong cách).
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Không vẽ các nhà lãnh đạo** (chủ kênh 2026-12-08): không vẽ vua, hoàng đế, thái tử, nguyên thủ, tướng lĩnh, chính khách — kể cả Thái tử Franz Ferdinand, người ám sát, các nguyên thủ ở Véc-xai và Nguyễn Ái Quốc (đề xuất áp dụng cả với lãnh tụ Việt Nam để tôn trọng và đồng nhất). Họ chỉ xuất hiện bằng tên trong lời đọc/chữ trên hình và qua đồ vật, bối cảnh: chiếc xe, bức điện, tờ báo, bàn hội nghị, bản yêu sách.
- **Vụ ám sát không dựng cảnh bạo lực:** không súng chĩa vào người, không cảnh nạn nhân — kể bằng chiếc xe rẽ nhầm, tiếng nổ/chớp sáng cắt cảnh, tờ báo.
- **Không biểu tượng:** không cờ, phù hiệu, huy hiệu, quân kỳ của bất kỳ phe nào (không chữ thập sắt, không đại bàng); các phe nhận ra bằng màu trên bản đồ, màu quân phục và lời đọc.
- **Bản đồ** (rules.md mục 2, khuôn `battle_map`; đề xuất 4–5 cảnh): hai khối liên minh 1914; kế hoạch đánh nhanh và trận Marne; mặt trận phía Tây đông cứng; (tùy G1) mặt trận phía Đông; châu Âu sau hòa ước. Đề xuất màu: **phe Hiệp ước đỏ, phe Liên minh xanh** (đồng nhất với bản đồ ep17: phía Đức màu xanh), nhãn "Sơ đồ minh họa, không theo tỉ lệ", chỉ vẽ đường tiến quân có trong G1.
- **Không máu, không thi thể**, chiến hào chỉ cách điệu; lời đọc dùng từ trung tính (thiệt mạng, tổn thất, sụp đổ). Con số thương vong lấy từ G1, nói theo cách sách giáo khoa nếu các nguồn chênh nhau.
- **Lăng kính Việt Nam ~20–25% thời lượng:** số người Việt bị đưa sang Pháp, họ làm gì, ở đâu; Bản yêu sách của nhân dân An Nam (6/1919) — chỉ dùng dữ kiện có nguồn chính thống trong G1, không thêm lời cho nhân vật có thật.
- **Câu nói chưa chắc nguồn** (vd câu "đây không phải hòa bình, mà là cuộc đình chiến 20 năm" thường gán cho thống chế Foch) → nếu dùng thì rào "được cho là", hoặc để sang tập 2.
- **Video dài:** mở đầu trong 15 giây; ít nhất 3 chương, mỗi chương ≥ 10 giây; chapters trong mô tả lấy từ `studio.mjs chapters`. Khai báo "Dành cho trẻ em": Không.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video:** kết bằng câu hỏi treo sang Thế chiến 2 (lời kể, không kêu gọi bấm); mô tả + bình luận ghim gắn link Short ep17 và tập 2 khi có; màn hình kết thúc của YouTube trỏ sang tập 2 khi đã đăng. Câu cuối mô tả: *"Đăng ký kênh Mèo Ham Học để đón xem tập tiếp theo!"* (bỏ cụm "chuỗi lịch sử Việt Nam" như ep17).

## 8. Câu hỏi mở / điều đang phân vân

- **Thời lượng 11 phút** (660 giây) — đề xuất ở giữa khoảng 10–12 phút chủ kênh chọn; kịch bản có thể dao động ±10%.
- **Màu bản đồ** phe Hiệp ước đỏ / phe Liên minh xanh — đề xuất (mục 6).
- **Shorts cầu nối** (chủ kênh đồng ý ý tưởng 2026-12-08): làm sau khi có hồ sơ G1 — đề xuất 2 Short: "Chiếc xe rẽ nhầm đường ở Sarajevo", "Bản yêu sách gửi Hội nghị Véc-xai 1919"; đăng trước hoặc cùng ngày với tập này.
- **Hồ sơ kênh:** `project.json` vẫn ghi ngách "Lịch sử Việt Nam" — đề xuất cập nhật (cần chủ kênh duyệt lại P0) vẫn đang chờ.
