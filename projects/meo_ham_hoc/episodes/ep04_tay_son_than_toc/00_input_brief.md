---
ep_id: ep04_tay_son_than_toc
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-11-28
gate_notes: "Chủ kênh ủy quyền toàn bộ tập ep04 bằng lời 2026-11-28 (Claude ghi): 'ủy quyền toàn bộ như ep03'. Claude quyết: đổi 'bất khả chiến bại' → 'vì sao thắng nhanh đến vậy' (Tây Sơn từng thua, mất năm 1802)."
created: 2026-11-28
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 60     # cùng khuôn ep02, ep03
sample_url: null
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json   # DNA đường ray (đã kiểm chứng ở ep02, ep03)
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # cần bảng vai thế kỷ 18 (mục 5 dưới)
topic: "Cuộc hành quân thần tốc của Quang Trung – Nguyễn Huệ ra Bắc (12/1788 – Tết Kỷ Dậu 1789) và vì sao quân Tây Sơn thắng quân Thanh chỉ trong 5 ngày đêm: ăn Tết sớm rồi đánh ngay giữa Tết, hẹn mùng 7 nhưng vào Thăng Long từ mùng 5, cùng những cách đánh tưởng ngược đời (vd ván ghép bọc rơm ướt — cần kiểm chứng)"
main_keyword: "Quang Trung đại phá quân Thanh"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang — giọng chung của kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 4.0        # đo thật: ep02 3,95 · ep03 4,18 (cùng giọng, atempo 1.1)
publish_date: null          # YYYY-MM-DD — gợi ý: trước Tết (phim về "ăn Tết sớm rồi đánh")
---

# Brief đầu vào — ep04_tay_son_than_toc · Hành quân thần tốc của Tây Sơn

> **Bản nháp do Claude điền sẵn** theo yêu cầu chủ kênh ngày 2026-11-28: "Hãy làm tiếp phần về cuộc hành quân thần tốc của nghĩa quân Tây Sơn và lý giải vì sao quân Tây Sơn lại bất khả chiến bại". Chỗ ghi *(đề xuất)* là Claude tự đề xuất. Xong thì gõ `/approve ep04_tay_son_than_toc G0`.
> Tập thứ ba của chuỗi lịch sử nhân vật (ep02 Bạch Đằng → ep03 Đinh Bộ Lĩnh → ep04 Tây Sơn).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu (skill 02) → kịch bản, mượn nhịp DNA `dna_kechuyen_nghichly_nhanvat_short`.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Câu hỏi trung tâm:** Vì sao quân Tây Sơn đi từ Phú Xuân ra Bắc rồi đánh tan quân Thanh chỉ trong 5 ngày đêm đầu Xuân Kỷ Dậu 1789?
- **Điều chỉnh để trung thực** *(Claude đề xuất — quan trọng)*: chủ kênh dùng chữ "bất khả chiến bại", nhưng **Tây Sơn không bất bại** (từng thua nhiều trận; triều Tây Sơn mất năm 1802). Đề xuất nói đúng: **"vì sao Tây Sơn thắng nhanh đến vậy"** — vẫn giữ sức hút, không sai sử. Có thể kết bằng một câu trung thực về cái giá/giới hạn nếu nghiên cứu cho phép.
- **Góc kể đề xuất (khung 5 chặng của DNA):**
  - Hành động tưởng sai (mở): *"Sắp đánh trận lớn nhất đời, ông lại cho quân… ăn Tết trước."* rồi hẹn mùng 7 ăn Tết ở Thăng Long.
  - Phe kia thắng thế tạm / chủ quan: quân Thanh đã chiếm Thăng Long, yên tâm ăn Tết (cần kiểm chứng chuyện Tôn Sĩ Nghị định ra Giêng mới tiến quân).
  - Dấu hiệu tăng dần: Hà Hồi → Ngọc Hồi → Đống Đa, từng đồn vỡ trong mấy ngày Tết.
  - Cơ chế (cảnh không người): tốc độ + đánh đúng lúc đối phương lơi lỏng + cách đánh lạ (vd ván ghép bọc rơm ướt đỡ đạn — **cần kiểm chứng nguồn**).
  - Cú lật cuối *(đề xuất)*: hẹn mùng 7, nhưng **mùng 5** đã vào Thăng Long — sớm hơn hẹn hai ngày.
- **Tài liệu sẵn có** (Claude tra sơ bộ 2026-11-28 — chưa phải nghiên cứu chính thức):
  - [Wikipedia — Battle of Ngọc Hồi-Đống Đa](https://en.wikipedia.org/wiki/Battle_of_Ng%E1%BB%8Dc_H%E1%BB%93i-%C4%90%E1%BB%91ng_%C4%90a), [Quang Trung](https://Www.Wikipedia.org/wiki/Quang_Trung), [Tây Sơn military tactics](https://en.wikipedia.com/wiki/T%C3%A2y_S%C6%A1n_military_tactics_and_organization)
  - [Giáo dục — Nhìn lại trận Ngọc Hồi - Đống Đa](https://giaoduc.net.vn/tieu-diem/nhin-lai-tran-ngoc-hoi-dong-da-nam-1789-post195246.gd), [Nhân Dân](https://nhandan.vn/post-796145.html), [Báo Đấu Thầu](https://baodauthau.vn/xuan-ve-nho-nguoi-anh-hung-ao-vai-nguyen-hue-post65601.html), [VnExpress — Lễ hội Gò Đống Đa](https://vnexpress.net/tung-bung-le-hoi-go-dong-da-2120151.html)
  - Về quân số: [Nghiên cứu của Nguyễn Duy Chính (VJOL)](https://vjol.info.vn/ncpt-hue/article/view/50360) — quân chính quy nhà Thanh ~2–3 vạn theo sử Thanh; "29 vạn" là con số truyền thống.

## 3. Khán giả của tập này

- **Ai xem** *(đề xuất)*: như ep02–ep03 — người xem Shorts Việt 16–35 tuổi; ai cũng biết "Quang Trung đại phá quân Thanh", gò Đống Đa, nhưng ít ai biết vì sao thắng nhanh.
- **Sau khi xem, họ sẽ:** hiểu chiến thắng là phép tính thời gian + cách đánh táo bạo, không phải "phép màu"; muốn xem tiếp chuỗi.

## 4. Thông điệp cốt lõi (1 câu)

> *(đề xuất)* Quang Trung thắng nhanh vì đánh đúng lúc đối phương nghĩ không ai đánh — giữa những ngày Tết.

**Các điểm skill 02 PHẢI kiểm chứng** *(Claude tra sơ bộ — nhiều chỗ lệch nguồn)*:
1. Mốc: lên ngôi & xuất quân Phú Xuân 25/11 Mậu Thân (22/12/1788); dừng Nghệ An bao lâu (4 ngày hay hơn 10 ngày — lệch nguồn); khao quân ở Tam Điệp 30 tháng Chạp; vào Thăng Long trưa/chiều mùng 5 Tết (30/1/1789); quãng đường Phú Xuân – Thăng Long.
2. Lời hẹn "mùng 7 ăn Tết ở Thăng Long": nguồn gốc (Hoàng Lê nhất thống chí?).
3. **"Ba người một tốp, hai người khiêng võng, một người nằm nghỉ"**: sử chép hay giai thoại? (Claude chưa tìm được nguồn sử.)
4. **"Ván ghép bọc rơm ướt" ở Ngọc Hồi**: nguồn nào chép, mô tả thế nào, vì sao có tác dụng (đỡ đạn, chống cháy)?
5. Quân số hai bên: con số "29 vạn" (truyền thống) vs sử nhà Thanh (~21.500 + 8.000 chính quy, chưa kể phụ trợ); quân Tây Sơn bao nhiêu.
6. Phía Thanh có chủ quan/định ra Giêng mới tiến quân không? Tôn Sĩ Nghị rút chạy ra sao?
7. Để trung thực: Tây Sơn từng thua những trận nào; triều đại mất năm 1802.

## 5. Phong cách

- **Giọng điệu** *(đề xuất)*: hào hứng, nhịp nhanh hơn ep03 (chuyện tốc độ); trang trọng với Quang Trung và nhân vật có thật; không gán lời thoại hư cấu cho nhân vật có thật (lời hẹn mùng 7 chỉ dùng nếu nguồn chép).
- **Phong cách hình ảnh:** STYLE_ANCHOR mục 7 `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`, khuôn "Người Hạt Gạo".
- **Bảng vai cần bổ sung** *(đề xuất — không trùng màu các tập trước)*:
  - Quang Trung – Nguyễn Huệ: áo bào **đen than viền vàng** ("áo bào xạm đen khói súng" theo nhiều bài viết), cưỡi voi; trang nghiêm, quyết đoán.
  - Quân Tây Sơn: khăn và áo **xanh lục** (khác khăn đỏ nhà Trần ở ep02, khăn vàng nhà Đinh ở ep03).
  - Quân Thanh: **xám thép + tím than** (đúng quy ước "quân xâm lược" của kinh thánh nhân vật), mặt dùng khuôn chung, **không phóng đại nét dân tộc**; gọi là "quân Thanh", tránh lời lẽ miệt thị.
- **Hình ảnh chủ đạo** *(đề xuất)*: bản đồ dọc từ Phú Xuân ra Thăng Long với một vệt quân xanh lục chạy dài; lịch Tết lật từ 30 → mùng 5; mặt cắt "ván ghép bọc rơm ướt" đỡ mũi tên/đạn (cảnh cơ chế không người).

## 6. Yêu cầu riêng & ràng buộc

- Không nói "bất khả chiến bại"; không nói chắc "29 vạn" nếu nghiên cứu không xác nhận — nếu dùng thì nói rõ "sử ta chép".
- Giai thoại phải gắn "tương truyền".
- Không vẽ giống tượng/tranh thờ Quang Trung (tượng Quang Trung ở Bảo tàng Quang Trung, gò Đống Đa…).
- Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp".

## 7. Lời kêu gọi (CTA) của tập

- Không CTA bằng lời; kết bằng hình ảnh đắt giá (như ep02, ep03).

## 8. Câu hỏi mở / điều đang phân vân

- Chủ kênh có đồng ý đổi "bất khả chiến bại" thành "vì sao thắng nhanh đến vậy" (để không sai sử)?
- Chủ kênh có muốn áp dụng **ủy quyền toàn bộ như ep03** cho tập này (Claude tự duyệt từng chốt, ghi nguyên văn lời ủy quyền)?
- Gợi ý lịch đăng: gần Tết Nguyên đán (chủ đề "ăn Tết sớm rồi đánh" rất hợp mùa).
