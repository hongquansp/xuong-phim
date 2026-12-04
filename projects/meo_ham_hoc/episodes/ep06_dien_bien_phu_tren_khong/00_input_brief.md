---
ep_id: ep06_dien_bien_phu_tren_khong
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-11-29
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep06 bằng lời 2026-11-29 (Claude ghi): 'Làm video dài 12 ngày đêm 1972, ủy quyền toàn bộ (do tôi nhầm lẫn, ý tôii chính là trận Điện biên phủ trên không đó)'. Claude đã nêu trước rủi ro của đề tài hiện đại và đặt nguyên tắc ở mục 6. · 2026-11-29: hạ mục tiêu 480 s → 360 s (nội dung có nguồn chỉ đủ ~6 phút) — Claude quyết theo ủy quyền."
created: 2026-11-29
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 360    # ~6 phút — Claude hạ từ 480 (2026-11-29): chỉ giữ nội dung đã đối chiếu nguồn, không độn chữ
sample_url: null
dna_ref: null               # chưa có DNA video dài — dùng khung mặc định video dài của skill 03
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # cần bảng vai thời hiện đại 1972 (mục 5)
topic: "Hà Nội – Điện Biên Phủ trên không: 12 ngày đêm 18–29/12/1972 — Mỹ dùng B-52 ném bom Hà Nội, Hải Phòng để ép Việt Nam ở bàn đàm phán Paris; quân và dân miền Bắc chuẩn bị, tìm cách bắn hạ 'pháo đài bay' và chịu đựng mất mát; một tháng sau Hiệp định Paris được ký (27/1/1973)"
main_keyword: "Điện Biên Phủ trên không"
voice: tts                  # giọng AI — phải khai báo nội dung tổng hợp
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 3.95       # đo thật ep05 (atempo 1.1)
publish_date: 2026-12-17    # mục tiêu: trước kỷ niệm 18–29/12 (chủ kênh duyệt lịch khi upload)
---

# Brief đầu vào — ep06_dien_bien_phu_tren_khong · 12 ngày đêm "Điện Biên Phủ trên không"

> **Claude điền** theo ủy quyền toàn bộ của chủ kênh ngày 2026-11-29 (nguyên văn ở `gate_notes`). **Video dài 16:9 đầu tiên của kênh** (~8 phút) — đề tài chiến tranh hiện đại, nhạy cảm hơn các tập phong kiến: mục 6 là nguyên tắc bắt buộc cho mọi bước sau.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02, Antigravity — Carbon high) → kịch bản video dài (khung mặc định skill 03: hook ≤ 15 s → đặt cược → 4–6 chương → phản biện/độ phức tạp → kết + CTA).

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Câu hỏi trung tâm:** Mỹ đưa B-52 — máy bay ném bom chiến lược mạnh nhất của mình — đánh Hà Nội suốt 12 ngày đêm để ép Việt Nam nhượng bộ ở Paris. Vì sao kết cục lại ngược: một tháng sau, Mỹ ký hiệp định và rút quân?
- **Góc kể đề xuất:** không phải "kể lại diễn biến từng đêm", mà là **cuộc đối đầu giữa sức mạnh và sự chuẩn bị**: Mỹ tin B-52 bay cao, phủ nhiễu điện tử là không ai bắn được; phía Việt Nam đã nghiên cứu cách đánh B-52 từ nhiều năm trước, đến lúc bom rơi thì đánh bằng cách đã chuẩn bị — và Hà Nội trả giá rất đắt bằng mất mát dân thường.
- **Hook đề xuất (Claude chọn khi viết kịch bản):** nghịch lý kết cục ("Dùng vũ khí mạnh nhất để ép đối phương ký. Một tháng sau, người ký và rút quân lại là mình.") hoặc nghịch lý kỹ thuật ("Máy bay bay cao hơn 10 km, phủ kín màn hình radar bằng nhiễu. Vậy họ nhắm bắn bằng cách nào?").
- **Tài liệu sẵn có** (Claude biết sơ bộ — chưa phải nghiên cứu): Wikipedia tiếng Việt "Chiến dịch Linebacker II" / "Trận Điện Biên Phủ trên không"; Wikipedia tiếng Anh "Operation Linebacker II"; Bảo tàng Lịch sử Quân sự Việt Nam, Bảo tàng Phòng không – Không quân; báo Quân đội Nhân dân; sử chính thức Không quân Mỹ (USAF) về Linebacker II.

## 3. Khán giả của tập này

- **Ai xem:** người Việt 18–45 tuổi xem video dài trên YouTube, tìm "Điện Biên Phủ trên không", "12 ngày đêm", "B-52 Hà Nội" — đặc biệt dịp kỷ niệm 18–29/12; người đã xem Shorts lịch sử của kênh.
- **Sau khi xem, họ sẽ:** hiểu vì sao trận đánh được gọi là "Điện Biên Phủ trên không", B-52 bị bắn hạ bằng sự chuẩn bị ra sao, cái giá Hà Nội phải trả, và vì sao nó dẫn tới Hiệp định Paris — với số liệu có nguồn rõ ràng.

## 4. Thông điệp cốt lõi (1 câu)

> Sức mạnh không quyết định tất cả: một đội quân đã chuẩn bị nhiều năm, cùng một thành phố chịu đựng đến cùng, đã buộc vũ khí mạnh nhất phải dừng lại.

**Các điểm skill 02 PHẢI kiểm chứng (mỗi điểm một dòng trong bảng số liệu, ghi rõ nguồn PHÍA NÀO):**
1. Mốc thời gian: bắt đầu tối 18/12/1972, kết thúc 29/12 (thông báo ngừng ném bom từ vĩ tuyến 20 trở ra — ngày giờ theo giờ Hà Nội và giờ Washington); vì sao gọi "12 ngày đêm" và "Điện Biên Phủ trên không" (ai gọi, từ khi nào).
2. Bối cảnh Hội nghị Paris: dự thảo hiệp định tháng 10/1972, vì sao bế tắc, Mỹ nêu mục tiêu gì khi mở Linebacker II.
3. Quy mô phía Mỹ: số lần xuất kích B-52, máy bay chiến thuật, tổng lượng bom — **theo nguồn Mỹ và nguồn Việt Nam**, ghi rõ từng con số thuộc phía nào.
4. Kết quả máy bay bị bắn rơi: **số liệu Việt Nam** (vd 81 máy bay, 34 B-52) và **số liệu Mỹ thừa nhận** (vd 15 B-52) — đối chiếu, ghi nguồn chính thức mỗi bên; không tự "chốt" con số.
5. Cách đánh B-52: việc chuẩn bị trước 1972 (tài liệu/cẩm nang cách đánh B-52, nghiên cứu nhiễu điện tử, tên lửa SAM-2), cách bắt mục tiêu trong nhiễu, cơ động trận địa — chỉ những gì có nguồn đáng tin.
6. Những mốc cụ thể đáng kể: chiếc B-52 đầu tiên bị bắn rơi (đêm 18/12, rơi ở đâu); xác B-52 ở hồ Hữu Tiệp (ngày nào); phi công MiG-21 bắn B-52 (Phạm Tuân 27/12; các trường hợp khác) — **ghi rõ phía Mỹ xác nhận hay không**.
7. Thương vong và tổn thất dân thường: Hà Nội (tổng số người chết, bị thương — nguồn), phố Khâm Thiên (26/12), bệnh viện Bạch Mai (22/12) — số liệu và nguồn chính thức; cách nói trang trọng.
8. Kết cục: Mỹ ngừng ném bom, đàm phán nối lại, Hiệp định Paris ký 27/1/1973 — nội dung chính liên quan việc Mỹ rút quân; nhà nghiên cứu hai phía đánh giá tác động của 12 ngày đêm ra sao (kể cả quan điểm khác nhau).
9. Câu nói thường được trích của Chủ tịch Hồ Chí Minh dự báo Mỹ sẽ dùng B-52 đánh Hà Nội: nguyên văn, ai thuật lại, năm nào, nguồn — nếu không xác minh được nguồn gốc rõ ràng thì ghi "không dùng".
10. Câu "đưa Bắc Việt về thời kỳ đồ đá": ai nói, năm nào — **không gán cho chiến dịch 1972 nếu không đúng**.

## 5. Phong cách

- **Giọng điệu:** **trang nghiêm, chừng mực**, ấm áp với người lính và người dân; **không có tình tiết hài** (khác các Short trước), không hả hê khi kể máy bay rơi hay phi công Mỹ; không dùng từ ngữ miệt thị — gọi "không quân Mỹ", "máy bay B-52", "phi công Mỹ".
- **Phong cách hình ảnh:** vẫn STYLE_ANCHOR tranh Đông Hồ 2D phẳng của kênh (nhận diện kênh), nhưng **tông đêm xanh chàm – đỏ son trầm**, nhiều cảnh đêm, đường đạn và vệt tên lửa vẽ thành nét hoa văn dân gian; khổ **16:9 (1920×1080)**.
- **Bảng vai thời hiện đại 1972** *(Claude quyết — vẽ khuôn "Người Hạt Gạo", nhân vật ẩn danh)*:
  - **Bộ đội phòng không – tên lửa:** mũ cối và quân phục **xanh ô liu**; bên bàn radar, bệ phóng tên lửa.
  - **Phi công MiG-21 Việt Nam:** mũ bay, áo bay **xám nâu** — ẩn danh, không vẽ giống người thật.
  - **Dân quân, tự vệ Hà Nội:** mũ rơm (mũ bện rơm), áo sơ mi trắng hoặc áo nâu, súng trường; có nam và nữ.
  - **Người dân Hà Nội:** trang phục đời thường thập niên 70, xe đạp, hầm trú ẩn cá nhân có nắp.
  - **Phía Mỹ:** chỉ vẽ **máy bay** (B-52 thân **xám thép, bụng tím than** theo quy ước "phía xâm lược" của kênh); **không vẽ người Mỹ**, không vẽ phi công bị bắt.
- **Không vẽ nhân vật chính trị, lãnh tụ có thật** (Hồ Chí Minh, Võ Nguyên Giáp, Nixon, Kissinger, Lê Đức Thọ…) — nếu cần nói đến thì chỉ bằng lời và chữ; bàn đàm phán Paris vẽ dạng biểu tượng (ghế trống, bàn tròn), không có mặt người thật.
- **Không vẽ cờ** (tránh sai hình ngôi sao/cờ).

## 6. Yêu cầu riêng & ràng buộc (bắt buộc)

1. **Số liệu hai phía:** mọi con số tranh cãi (máy bay bị bắn rơi, bom, thương vong) phải nói rõ **"theo phía Việt Nam… / phía Mỹ thừa nhận…"**; không trộn số hai phía; không nêu số không có nguồn.
2. **Nhân vật có thật thời hiện đại:** chỉ nêu tên khi cần và đúng nguồn; không gán lời thoại hư cấu; không dựng hình giống người thật (nhiều người còn sống).
3. **Thương vong dân thường:** kể trang nghiêm, không cảnh máu me, không thi thể; hình ảnh tượng trưng (phố đổ nát, đài tưởng niệm, ngọn nến).
4. **Bám nguồn chính thống** (sử Việt Nam chính thức + sử chính thức Mỹ), phân biệt rõ sự kiện / số liệu / đánh giá của nhà nghiên cứu.
5. Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp"; nội dung mô tả bạo lực chiến tranh ở mức giáo dục, không giật gân.
6. Mở đầu theo luật 1 giây đầu: chữ hook đọc được ngay khung 0 (video dài: chữ giữa khung).

## 7. Lời kêu gọi (CTA) của tập

- Video dài: màn hình kết 10–15 s — mời xem các tập lịch sử khác của kênh (chuỗi Shorts "vì sao"); CTA có lý do, không đọc "like, share, subscribe" một hơi.

## 8. Câu hỏi mở / điều đang phân vân

- **Đã quyết (2026-11-29):** ~6 phút — lượng nội dung có nguồn đối chiếu được chỉ đủ ~6 phút; kéo dài sẽ phải dùng chi tiết chưa kiểm chứng (rủi ro lớn với đề tài hiện đại).
- Có tách 2–3 Short nhỏ từ video dài (vd "cách bắt B-52 trong nhiễu") để kéo người xem sang video dài không — quyết sau khi có kịch bản.
