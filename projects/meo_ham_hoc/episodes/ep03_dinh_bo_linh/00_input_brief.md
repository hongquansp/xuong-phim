---
ep_id: ep03_dinh_bo_linh
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-11-28
gate_notes: "Chủ kênh ủy quyền toàn bộ bằng lời 2026-11-28 (Claude ghi): 'Hãy tự duyệt phương án nào bạn cho là dễ tiếp cận khán giả nhất nhé. Bạn có toàn quyền quyết định trong video này, không cần chờ tôi duyệt cái gì cả' — Claude chọn góc chính (dẹp 12 sứ quân), Hoa Lư 10 đoạn tường làm dự phòng."
created: 2026-11-28
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 60     # cùng khuôn ep02
sample_url: null            # chế độ B — không bóc video mẫu mới
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json   # DNA đường ray (đã duyệt G1 ở ep02) — mượn nhịp & cấu trúc 5 chặng
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # kinh thánh nhân vật — cần bổ sung bảng vai thế kỷ 10 (mục 5 dưới)
topic: "Đinh Bộ Lĩnh dẹp 12 sứ quân — muốn làm chủ cả nước, việc đầu tiên ông làm lại là đi theo phò một sứ quân khác (Trần Lãm); thống nhất trong khoảng 2 năm bằng vừa đánh vừa thu phục, rồi lập Đại Cồ Việt năm 968"
main_keyword: "Đinh Bộ Lĩnh"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh (ep01, ep02)
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 3.95       # đo thật ở ep02 (cùng giọng, atempo 1.1)
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep03_dinh_bo_linh · Đinh Bộ Lĩnh dẹp 12 sứ quân

> **Bản nháp do Claude điền sẵn** theo yêu cầu chủ kênh ngày 2026-11-28 ("Thử làm về Đinh Bộ Lĩnh dẹp loạn 12 sứ quân"). Chỗ ghi *(đề xuất)* là Claude tự đề xuất — sửa nếu khác ý. Xong thì gõ `/approve ep03_dinh_bo_linh G0`.
> Tập thứ hai của định dạng kênh nhân vật — **nối tiếp ep02** (Ngô Quyền thắng Bạch Đằng 938 → mất 944 → đất nước rơi vào cục diện 12 sứ quân).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02) → kịch bản mới, mượn nhịp DNA `dna_kechuyen_nghichly_nhanvat_short` đã kiểm chứng ở ep02.

## 2. Đầu vào chính

### Chế độ A — Video mẫu
- —

### Chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Vì sao một người xuất thân "trẻ chăn trâu" lại thống nhất được đất nước đang chia cho 12 sứ quân — và vì sao bước đầu tiên của ông lại là **đi theo người khác** chứ không tự xưng hùng?
- **Góc tiếp cận riêng** *(đề xuất — Claude đã tra sơ bộ 2026-11-28)*:
  - Hành động tưởng sai (chặng mở DNA): muốn làm chủ cả nước mà lại đi phò sứ quân Trần Lãm ở Bố Hải Khẩu.
  - Bị coi thường (chặng nghi ngờ): đứa trẻ chăn trâu cầm cờ lau — **tương truyền**, phải nói rõ là truyền thuyết.
  - Dấu hiệu tăng dần (chặng 55–75%): nhận lại cả đạo quân + vùng ven biển giàu có khi Trần Lãm mất → các lá cờ sứ quân lần lượt đổi màu.
  - Hé lộ cơ chế (chặng cuối, cảnh không người): bản đồ 12 lá cờ — ông **vừa đánh vừa thu phục**, không phải tiêu diệt hết; thống nhất trong khoảng 2 năm; 968 lập Đại Cồ Việt, đóng đô Hoa Lư.
  - Nối ep02: mở hoặc kết bằng một câu về Ngô Quyền (cùng một dòng thời gian của kênh).
- **Tài liệu sẵn có** (Claude tra sơ bộ — chưa phải nghiên cứu chính thức):
  - [Wikipedia — Anarchy of the 12 Warlords](https://en.wikipedia.org/wiki/Anarchy_of_the_12_Warlords), [Đinh dynasty](https://www.wikipedia.org/wiki/%C4%90inh_dynasty)
  - [Znews — loạt bài Loạn 12 sứ quân](https://znews.vn/loan-12-su-quan-post1118539.html), [phần 2](https://znews.vn/loan-12-su-quan-post1119391.html), [phần 3](https://znews.vn/loan-12-su-quan-post1119931.html)
  - [SGGP — 1050 năm Nhà nước Đại Cồ Việt](https://www.sggp.org.vn/1050-nam-nha-nuoc-dai-co-viet-ket-qua-su-nghiep-tai-lap-quoc-vi-dai-cua-dan-toc-post475750.html) (GS Vũ Minh Giang: "cục diện" thay vì "loạn"; Đinh Bộ Lĩnh chủ yếu thu phục)
  - [Nhân Dân — Đinh Tiên Hoàng](https://nhandan.vn/dinh-tien-hoang-post464023.html)
- **Phương án dự phòng** *(nếu nghiên cứu cho thấy góc "thu phục" không đủ chắc)*: "Kinh đô chỉ cần 10 đoạn tường" — Hoa Lư lấy núi đá vôi làm tường thành, chỉ đắp các đoạn nối núi (cơ chế địa hình, giống ep02).

## 3. Khán giả của tập này

- **Ai xem** *(đề xuất)*: như ep02 — người xem Shorts Việt 16–35 tuổi, nhớ "Đinh Bộ Lĩnh cờ lau tập trận" từ sách giáo khoa nhưng không rõ ông thống nhất đất nước bằng cách nào.
- **Họ đã biết / chưa biết:** biết "dẹp loạn 12 sứ quân"; **chưa biết** bước đầu ông đi theo Trần Lãm, và việc thống nhất không chỉ bằng đánh.
- **Sau khi xem, họ sẽ:** thấy chiến thắng là một nước cờ liên minh – thu phục khôn ngoan, và muốn xem tiếp "chuỗi" lịch sử của kênh.

## 4. Thông điệp cốt lõi (1 câu)

> *(đề xuất)* Đinh Bộ Lĩnh thống nhất 12 sứ quân không phải nhờ đánh thắng tất cả, mà nhờ biết lúc nào nên đi theo, lúc nào nên thu phục.

**Các điểm skill 02 PHẢI kiểm chứng** *(Claude tra sơ bộ — chưa xác minh đầy đủ)*:
1. Mốc thời gian: Ngô Quyền mất 944; Ngô Xương Văn mất 965 hay 966; cục diện 12 sứ quân; thống nhất cuối 967; lên ngôi 968, đặt quốc hiệu Đại Cồ Việt, đóng đô Hoa Lư.
2. Quan hệ với Trần Lãm (Trần Minh Công) ở Bố Hải Khẩu: **liên minh hay được nhận làm con nuôi?** (chỉ nguồn tiếng Anh nói "con nuôi" — đối chiếu *Đại Việt sử ký toàn thư*).
3. Danh sách 12 sứ quân; sứ quân nào bị đánh, sứ quân nào quy phục (Ngô Nhật Khánh, Ngô Xương Xí, Phạm Bạch Hổ…); nhận định "chủ yếu thu phục" có bao nhiêu nguồn.
4. "Cờ lau tập trận" và chuyện bị chú đuổi đánh: truyền thuyết hay sử chép — ghi rõ mức.
5. Vai trò kinh tế – địa lý của Bố Hải Khẩu (cửa biển, giàu có) trong việc Đinh Bộ Lĩnh mạnh lên.

## 5. Phong cách

- **Giọng điệu tập này** *(đề xuất)*: kể chuyện tò mò như ep02; hóm ở nhân vật phụ hư cấu; **trang trọng với Đinh Bộ Lĩnh và các nhân vật có thật**; không gán lời thoại hư cấu cho nhân vật có thật.
- **Phong cách hình ảnh** (`style_anchor`): khối STYLE_ANCHOR mục 7 `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md` (tranh Đông Hồ 2D, khuôn "Người Hạt Gạo"), ảnh tham chiếu R1 + bảng vai mới.
- **Bảng vai cần bổ sung vào kinh thánh nhân vật** *(đề xuất)*:
  - Đinh Bộ Lĩnh lúc nhỏ: tóc trái đào, cưỡi trâu, cầm bông lau làm cờ.
  - Đinh Bộ Lĩnh trưởng thành: giáp và mũ trụ màu riêng (không trùng đỏ son nhà Trần, không trùng xanh chàm Ngô Quyền ở ep02) — vd vàng hòe + nâu đất.
  - Trần Lãm: sứ quân lớn tuổi, râu bạc, áo choàng đỏ son nhạt.
  - 12 sứ quân: **người Việt, không phải quân xâm lược** → KHÔNG dùng bảng màu xám thép + tím than; phân biệt bằng **12 lá cờ 12 màu** (hình ảnh chủ đạo: bản đồ 12 lá cờ lần lượt đổi màu).
- **Theme dựng:** như ep02 — phụ đề từng cụm (có `subtitle_compounds.txt`), bảng màu Đông Hồ.

## 6. Yêu cầu riêng & ràng buộc

- Chuyện có tính truyền thuyết (cờ lau, chú đuổi đánh) phải nói "tương truyền".
- Nhân vật có thật vẽ theo khuôn chung, **không** vẽ giống tượng hay tranh thờ nào (đền vua Đinh ở Hoa Lư).
- Không dùng chữ "loạn" một cách miệt thị các sứ quân; có thể dùng "cục diện 12 sứ quân" theo cách gọi của giới sử học hiện nay.
- Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp" khi upload.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có.
- **Cuối video** *(đề xuất)*: kết bằng hình ảnh đắt giá, không CTA bằng lời (như ep02).

## 8. Câu hỏi mở / điều đang phân vân

- Chủ kênh muốn tập này kể **trọn hành trình dẹp sứ quân** (góc chính) hay chuyển sang **kinh đô Hoa Lư 10 đoạn tường** (phương án dự phòng, cơ chế địa hình rõ hơn)?
- Có muốn gắn nhãn chuỗi (vd "Lịch sử Việt 60 giây — tập 2") để người xem tìm tập trước không?
