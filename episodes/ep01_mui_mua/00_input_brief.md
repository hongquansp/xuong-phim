---
ep_id: ep01_mui_mua
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve ep01_mui_mua G0
approved_at: 2026-11-26
gate_notes: ""
created: 2026-11-26
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: A                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
target_duration_sec: 55     # video mẫu dài 54 giây
sample_url: "https://www.youtube.com/shorts/_nM_kaAX28Q"
dna_ref: null               # sẽ có sau khi bóc DNA video mẫu
topic: "Mùi mưa thật ra là mùi gì — chất geosmin do vi khuẩn trong đất tạo ra, mưa làm nó bay lên, và mũi người nhạy với nó đến khó tin"
main_keyword: "mùi mưa"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0   # Tony Hoang (nam trẻ, tự tin, giáo dục) — chủ kênh chọn 2026-11-26 sau khi nghe thử
tts_voice_name: "Tony Hoang"
tts_voice_owner: 410e196cbfd1a59952907cb0e85eb9ed17c114b5195bfa47b006e0ac8de5a3be   # public_owner_id trong thư viện ElevenLabs
tts_model: eleven_v4
speech_rate_sps: 3.7        # ước lượng từ file thử của giọng này (~33 âm tiết / 9,9 s gồm cả chỗ ngắt); đo lại sau khi tạo giọng thật
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep01_mui_mua · Mùi mưa thật ra là mùi gì?

> **Bản nháp do Claude điền sẵn** theo lựa chọn của chủ kênh (ý tưởng số 1, ngày 2026-11-26). Chỗ ghi *(đề xuất)* là Claude tự đề xuất — sửa nếu khác ý. Xong thì gõ `/approve ep01_mui_mua G0`.

## 1. Chế độ sản xuất

- [x] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [ ] **B — Từ chủ đề gốc**

Ghi chú: vẫn cần **nghiên cứu bổ sung** (skill 02) để kiểm chứng dữ kiện khoa học về mùi mưa trước khi viết kịch bản.

## 2. Đầu vào chính

### Chế độ A — Video mẫu
- **Link:** https://www.youtube.com/shorts/_nM_kaAX28Q — "Hóa ra chỉ cần đổi góc nhìn về động vật là sẽ thấy con nào cũng kỳ lạ" (kênh Hà Mã Nũng Nịu)
- **Vì sao chọn video này:** Short 54 giây, 19,8 triệu lượt xem, 138 nghìn lượt thích, trên một kênh khoảng 41 nghìn người đăng ký (số liệu ngày 2026-11-26) → định dạng tự bùng nổ, không nhờ quy mô kênh.
- **Muốn học điều gì nhất:** cách hook giữ người xem trong 1–3 giây đầu, đòn bẩy "đổi góc nhìn khiến điều quen thuộc hóa lạ", nhịp cắt cảnh, cách đặt chữ trên màn hình khổ dọc.
- **Chủ đề của MÌNH sẽ kể bằng cấu trúc đó:** hiện tượng tự nhiên ai cũng quen — mùi mưa — khác hẳn chủ đề động vật của video mẫu.
- **Tuyệt đối không lấy:** lời thoại, hình ảnh, nhạc, tên kênh, câu cửa miệng, linh vật/nhân vật hay phong cách nhận diện của kênh Hà Mã Nũng Nịu (ngoài các điều cấm chung ở mục 2 `PROJECT_RULES.md`).

### Chế độ B — Ý tưởng gốc
- —

## 3. Khán giả của tập này

- **Ai xem** *(đề xuất)*: người xem Shorts phổ thông 16–35 tuổi, thích khoa học đời thường, không cần kiến thức nền.
- **Họ đã biết / chưa biết:** ai cũng từng ngửi "mùi mưa"; gần như không ai biết nó đến từ đâu.
- **Sau khi xem, họ sẽ:** nhớ được "mùi mưa là mùi do vi khuẩn trong đất tạo ra", thấy ngạc nhiên đủ để kể lại cho người khác, và muốn xem tập "đổi góc nhìn" tiếp theo.

## 4. Thông điệp cốt lõi (1 câu)

> *(đề xuất)* Cái mùi dễ chịu mỗi khi trời mưa thật ra do vi khuẩn trong đất tạo ra — và mũi người nhạy với nó đến mức khó tin.

## 5. Phong cách

- **Giọng điệu tập này** (chủ kênh chốt 2026-11-26): **ngữ điệu như video mẫu**; xưng hô **"mình – bạn"**.
- **Giọng đọc** (chủ kênh chốt): giọng AI **ElevenLabs — Tony Hoang** (nam trẻ, tự tin), model **Eleven v4**, chọn qua nghe thử ngày 2026-11-26 (file `assets/voice/_audition/06_tony_hoang__v4.mp3`). Có thể tinh chỉnh tốc độ/cảm xúc sau khi phân tích giọng của video mẫu. **Không nhân bản (clone) giọng của video mẫu** — đó là giọng của người khác.
- **Phong cách hình ảnh** (`style_anchor`, *đề xuất*):
  `macro nature photography, cinematic, soft overcast light, rain droplets on soil and leaves, earthy brown, moss green and slate-blue palette, shallow depth of field, vertical 9:16 composition`
- **Theme dựng (màu, font):** default

## 6. Yêu cầu riêng & ràng buộc

- Khổ dọc 9:16, ≤ 60 giây.
- Mọi dữ kiện khoa học (tên chất, vi khuẩn, độ nhạy của mũi người…) phải có nguồn kiểm chứng.
- Không dùng hình người thật nhận diện được.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không (Short quá ngắn).
- **Cuối video** *(đề xuất)*: một câu ngắn mời theo dõi để xem tiếp hiện tượng tự nhiên "đổi góc nhìn" lần sau — chủ kênh chốt câu CTA chuẩn của kênh.

## 8. Câu hỏi mở / điều đang phân vân

- ~~Giọng đọc~~ → ElevenLabs (đã chốt). ~~Xưng hô~~ → "mình – bạn" (đã chốt).
- **Gói ElevenLabs:** gói Free không có giấy phép thương mại — cần gói trả phí nếu kênh bật kiếm tiền.
- **Tên kênh & CTA chuẩn:** chưa có (mục 1 `PROJECT_RULES.md`) — có thể chốt sau, trước bước viết kịch bản.
