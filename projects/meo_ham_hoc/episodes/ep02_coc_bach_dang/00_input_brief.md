---
ep_id: ep02_coc_bach_dang
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-11-27
gate_notes: ""
created: 2026-11-27
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: A                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 60     # video mẫu dài 65 giây; tiếng Việt cần ít chữ hơn để giữ nhịp
sample_url: "https://www.youtube.com/shorts/7xS87iActkU"
dna_ref: null               # sẽ có sau khi bóc DNA video mẫu
char_ref: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md   # kinh thánh nhân vật — bản nháp, chờ chủ kênh duyệt
topic: "Cọc Bạch Đằng — vì sao cắm cọc dưới lòng sông rồi rút quân lại thắng: con nước lên che cọc, con nước rút làm thuyền giặc mắc cạn; mẹo này thắng ít nhất hai lần cách nhau hơn 300 năm"
main_keyword: "trận Bạch Đằng"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # (đề xuất) dùng lại Tony Hoang như ep01 — giữ một giọng cho kênh
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be
tts_model: eleven_v4
speech_rate_sps: 3.7        # theo giọng Tony Hoang ở ep01; đo lại sau khi tạo giọng thật
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep02_coc_bach_dang · Cọc Bạch Đằng

> **Bản nháp do Claude điền sẵn** theo lựa chọn của chủ kênh ngày 2026-11-27: 2D phẳng, lịch sử Việt Nam, video mẫu đường ray, chủ đề Cọc Bạch Đằng. Chỗ ghi *(đề xuất)* là Claude tự đề xuất — sửa nếu khác ý. Xong thì gõ `/approve ep02_coc_bach_dang G0`.
> Đây là **tập đầu của định dạng kênh nhân vật**. Tập này đặt nền cho các tập sau: khuôn nhân vật, giọng, nhịp.

## 1. Chế độ sản xuất

- [x] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [ ] **B — Từ chủ đề gốc**

Ghi chú: vẫn cần **nghiên cứu bổ sung** (skill 02) để kiểm chứng mọi dữ kiện lịch sử và thủy triều trước khi viết kịch bản. Các điểm ở mục 2 và 4 đều **chưa kiểm chứng**.

## 2. Đầu vào chính

### Chế độ A — Video mẫu
- **Link:** https://www.youtube.com/shorts/7xS87iActkU — "Why Perfect Railroads Don't Work" (kênh Ricks Clips)
- **Vì sao chọn video này:** Short 65 giây, 31,8 triệu lượt xem, 592 nghìn lượt thích (số liệu 2026-11-27). Đây là video có nhịp cắt rõ nhất trong giai đoạn hoạt hình của kênh (27 cảnh, 23,9 lần cắt/phút — đo). Kênh có 214 nghìn người theo dõi, nên định dạng này tự bùng nổ. Khảo sát kênh: `projects/meo_ham_hoc/research/2026-11-27_khao-sat-ricks-clips.md`.
- **Muốn học điều gì nhất:**
  - Cấu trúc "làm điều tưởng sai → bị chê cười → dấu hiệu tăng dần → quy luật tự nhiên lật ngược → gọi tên cơ chế".
  - Cách nhân vật không tên được nhận ra qua phục trang.
  - Nhịp đổi hình mỗi 2–3 giây.
  - Phụ đề hiện từng từ.
- **Chủ đề của MÌNH sẽ kể bằng cấu trúc đó:** lịch sử Việt Nam — trận Bạch Đằng. Chủ đề khác hẳn video mẫu (đường ray, giãn nở nhiệt). Cơ chế của mình là thủy triều.
- **Tuyệt đối không lấy:**
  - Lời thoại, cốt truyện, nhân vật phụ hay tình huống hài của video mẫu.
  - Câu nối đặc trưng ở giây thứ 3 của kênh mẫu.
  - Ngoại hình nhân vật của kênh mẫu: đầu cầu trắng, thân ống, chân que. Dùng khuôn riêng `char_lichsu_dong_ho_2d`.
  - Nhạc, thumbnail, tên kênh.
  - (Cùng các điều cấm chung ở mục 2 `PROJECT_RULES.md`.)

### Chế độ B — Ý tưởng gốc
- —

## 3. Khán giả của tập này

- **Ai xem** *(đề xuất)*: người xem Shorts Việt 16–35 tuổi. Đã học trận Bạch Đằng ở trường nhưng chỉ nhớ "cắm cọc".
- **Họ đã biết / chưa biết:** biết có cọc; **chưa biết** vì sao phải tính đúng giờ con nước, vì sao vùng biển này dễ đoán con nước, và chuyện mẹo này được dùng lại hơn 300 năm sau mà giặc vẫn mắc.
- **Sau khi xem, họ sẽ:** thấy bài học lịch sử quen thuộc hóa ra là một phép tính thủy triều chính xác, đủ ngạc nhiên để kể lại, và muốn xem tập "vì sao" lịch sử tiếp theo.

## 4. Thông điệp cốt lõi (1 câu)

> *(đề xuất)* Cọc Bạch Đằng không thắng nhờ cọc, mà nhờ biết chính xác giờ con nước rút.

**Các điểm cần skill 02 kiểm chứng** *(đề xuất, chưa xác minh)*:
1. Năm 938 (Ngô Quyền – quân Nam Hán) và năm 1288 (Trần Hưng Đạo – quân Nguyên). Có tài liệu nói cả năm 981 (Lê Hoàn) → đếm đúng số lần.
2. Chế độ thủy triều vùng cửa sông Bạch Đằng: mỗi ngày chủ yếu một lần lên, một lần xuống (nhật triều)? Biên độ bao nhiêu mét?
3. Cọc: vật liệu, độ dài, có bịt sắt không. Bằng chứng khảo cổ các bãi cọc (Yên Giang, Đồng Má Ngựa, Đồng Vạn Muối…).
4. Chiến thuật nhử địch: đánh vờ thua, rút lui khi nước lên.

## 5. Phong cách

- **Giọng điệu tập này** *(đề xuất)*: kể chuyện tò mò, hơi hóm ở nhân vật phụ, **trang trọng với nhân vật lịch sử có thật** (xem mục 5 kinh thánh nhân vật).
- **Phong cách hình ảnh** (`style_anchor`): dùng **khối STYLE_ANCHOR ở mục 7** của `projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d.md`. Cảnh có người thêm CHARACTER_BLOCK và ảnh tham chiếu.
- **Theme dựng (màu, font):** *(đề xuất)* bảng màu Đông Hồ của kinh thánh nhân vật. Phụ đề hiện **từng từ một**, chữ trắng viền đen, ở khoảng 70% chiều cao khung.

## 6. Yêu cầu riêng & ràng buộc

- Nhân vật có thật (Ngô Quyền, Trần Hưng Đạo) vẽ theo khuôn chung, **không** vẽ giống chân dung, đền thờ hay tượng nào. Gọi theo vai nếu kịch bản cho phép.
- Quân xâm lược **chỉ phân biệt bằng phục trang và màu**, không phóng đại nét dân tộc.
- Không nhắc hay ám chỉ kênh Ricks Clips.
- Giọng AI → bật khai báo "nội dung bị thay đổi hoặc tổng hợp" khi upload nếu cần (mục 7 `PROJECT_RULES.md`).

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không có (kênh mẫu không dùng CTA và vẫn giữ chân tốt).
- **Cuối video** *(đề xuất)*: kết bằng hình ảnh đắt giá, không CTA bằng lời. Nếu muốn có, chỉ một câu ≤ 2 giây.

## 8. Câu hỏi mở / điều đang phân vân

- Kinh thánh nhân vật còn là **bản nháp**: ảnh thử đang tạo (T-010). Nên duyệt khuôn nhân vật trước G3 (storyboard), vì G3 là lúc bắt đầu tốn credit tạo ảnh.
- Giọng: dùng lại Tony Hoang hay chọn giọng trầm, đậm chất kể chuyện hơn cho kênh lịch sử?
