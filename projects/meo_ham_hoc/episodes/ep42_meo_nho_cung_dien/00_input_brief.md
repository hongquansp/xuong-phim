---
ep_id: ep42_meo_nho_cung_dien
file: 00_input_brief
gate: G0
gate_status: approved        # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-17
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-17): \"Duyệt G0, chọn giọng Tony Hoang\" — trả lời câu hỏi \"Anh/chị có duyệt G0 bản ý tưởng ep42 (chuyện 30 giây: thưởng xe đạp, lần 1 thua, anh trai chỉ mẹo, lần 2 thắng), và chọn giọng số mấy (1 Tony Hoang, 2 Quang Tien, hay 3 Long)?\"; gồm 5 điểm lệch luật kênh ở mục 0; giọng: Tony Hoang (K7ewtjKRNtwwt3lKQ6M0), đọc nhanh tts_speed 1.2 + tempo 1.25."
created: 2026-12-17
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: A                     # học cách kể + nhịp của video mẫu (sample_url)
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 30     # chủ kênh: "Tập này làm 30s thôi" (rules.md mục 3: 20–65 giây)
sample_url: https://www.youtube.com/shorts/Fh61X4g-68A
dna_ref: null                # khung thử thách riêng (mục 0)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Chuyện 30 giây kể nhanh: bố thưởng xe đạp nếu cậu bé nhớ đủ 10 món đọc một lần; lần 1 thua, anh trai chỉ mẹo cung điện trí nhớ (đặt từng món vào một chỗ trong nhà, hình càng lạ càng nhớ), lần 2 thắng"
main_keyword: "mẹo nhớ nhanh nhớ lâu"   # phụ: cung điện trí nhớ, cách học thuộc nhanh, mẹo ghi nhớ, cách nhớ lâu
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 5.6         # đọc nhanh theo video mẫu: tts_speed 1.2 + audio_sync --tempo 1.25 (đo thử 5,6 âm tiết/giây với Tony Hoang)
tts_speed: 1.2              # tốc độ máy đọc (tối đa 1,2); ghép thêm audio_sync --tempo 1.25
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep42_meo_nho_cung_dien

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep42_meo_nho_cung_dien G0` (hoặc trả lời "duyệt G0" trong hội thoại) **và chọn giọng 1, 2 hoặc 3** (mục 5).
> Ý của chủ kênh 2026-12-17: *"Làm video short tiêu đề: Tôi có thể nhớ mọi thứ trong 1 giây nhờ mẹo này…"* → *"làm ep42 mẹo nhớ trước đi"* → *"Tập này làm 30s thôi được không. Dùng nhịp kể nhanh giống như video rubik tôi vừa gửi bạn. Đầu tiên sẽ nói phần thưởng bố cậu bé dành cho cậu nếu cậu có thể nhớ được .... (đề bài bạn hãy tự nghĩ). Và dùng luôn giọng như video đó nhé (tôi thấy giọng đó khá OK). lần 1 cậu bé thua. Lần 2 anh cậu bé dạy cậu cách nhớ nhanh (phần này nói nhanh cách nhớ nhanh là được, không cần phải diễn giải quá nhiều làm gì). Rồi cậu bé thử lại và thắng."*

## 0. Cần biết trước khi duyệt

- **Một câu chuyện 30 giây, kể nhanh như video mẫu** (Short Rubik 4,67 triệu lượt chủ kênh gửi): phần thưởng của bố → lần 1 thua → anh trai chỉ mẹo → lần 2 thắng → tên mẹo.
- **Đề bài:** bố đọc **10 món đồ một lần**; nhắc lại đủ thì được **một chiếc xe đạp mới** (không dùng "xe máy" của video mẫu).
- **Mẹo:** cung điện trí nhớ — đặt từng món vào một chỗ trong nhà, đi từ cửa vào, hình càng lạ càng dễ nhớ. Nói nhanh, chỉ 3 ví dụ hình, không giải thích dài.
- **Giọng:** luật xưởng **không cho nhái giọng của video mẫu** (giọng của người khác, nhận diện của kênh khác — `STUDIO_RULES.md` mục 2, 7). Xưởng đã đo giọng mẫu: nam, cao (giữa 186 Hz), nhiều năng lượng, đọc rất nhanh (6,7 âm tiết/giây). Đã cho **3 giọng nam năng lượng** trong thư viện đọc thử đoạn mở, tăng tốc gần bằng nhịp mẫu → chủ kênh nghe và chọn (mục 5).
- **Nhịp đọc:** chỉnh tốc độ máy đọc 1,2 lần và tăng tốc khi ghép 1,25 lần → khoảng **5,6 âm tiết/giây** (giọng kênh thường 3,7). Nhanh hơn nữa thì máy đọc bắt đầu nuốt chữ.
- **Dài 30 giây** (`rules.md` mục 3).
- **Chế độ A** (học cách kể và nhịp của video mẫu): không chép lời (máy kiểm trùng = 0), không dùng hình, nhạc, câu kêu gọi cuối của kênh gốc, không nhắc tên kênh gốc.
- **Hình:** cậu bé, bố, anh trai vẽ chibi theo nét kênh (1 tờ tư thế, Codex); nền phòng khách đã vẽ ở ep33; 10 món đồ và sơ đồ đi từ cửa vào dựng bằng mã + 1 tờ đồ vật (Codex). Chữ phụ đề từng cụm, to, như video mẫu.
- **Đúng sự thật:** cậu bé và gia đình là **tình huống minh họa hư cấu**. Mẹo có thật và có nghiên cứu (Neuron 2017: tập 6 tuần nhớ gần bằng vận động viên trí nhớ, giữ được 4 tháng) — để ở mô tả và bình luận, không cần đọc trong 30 giây.
- **Không dùng tiêu đề "nhớ mọi thứ trong 1 giây"** (sai sự thật — `STUDIO_RULES.md` mục 5). Tiêu đề chốt ở G5, ví dụ: *"Nhớ 10 món sau một lần nghe nhờ mẹo này"*, *"Thua bố lần 1, lần 2 cậu bé nhớ đủ 10 món"*.
- **Lệch luật kênh, duyệt G0 là chấp nhận (chỉ cho tập này):**

| Luật hiện có | Tập này làm khác |
|---|---|
| `project.json`: ngách "Lịch sử Việt Nam" | Mẹo học tập |
| `rules.md` mục 5: chuyện có thật về nhân vật lịch sử | **Tình huống minh họa hư cấu** (gia đình cậu bé); mẹo là thật |
| `rules.md` mục 5: khung kể 5 đoạn | Khung của video mẫu: phần thưởng → thua → được chỉ mẹo → thắng |
| `rules.md` mục 4: giọng Tony Hoang | Chủ kênh chọn giọng ở G0 (có thể là giọng khác); đọc nhanh ~5,6 âm tiết/giây |
| `rules.md` 6.4.1: câu 1 = ai/cái gì + chuyện hỏng | Câu 1 là phần thưởng và đề bài (như video mẫu) |

## 1. Chế độ sản xuất

- [x] **A — Remodel từ video mẫu:** học cách kể, nhịp, bố cục chữ của video mẫu; nội dung và lời hoàn toàn của mình.
- [ ] **B — Từ chủ đề gốc**

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Làm sao nhớ đủ 10 món chỉ sau một lần nghe?
- **Góc tiếp cận riêng:** video mẹo nhớ tiếng Việt phần lớn là lời khuyên chung; tập này kể thành một cuộc thi có thưởng, thua rồi thắng, mẹo nằm ngay trong chuyện.
- **Điểm neo:** bố mẹ đố, treo thưởng; quên đồ khi đi chợ.
- **Câu 1:** *"Nhớ đúng mười món đồ bố đọc một lần, cậu bé sẽ được thưởng một chiếc xe đạp mới."*
- **Câu 2 — đi tiếp:** *"Lần đầu, bố đọc: trứng, nước mắm, chuối…"*
- **Câu đáng kể lại:** *"Muốn nhớ một danh sách, hãy đặt từng thứ vào một chỗ quen trong nhà."*
- **Điều mới đem thử** (`rules.md` 7.4): **nhịp kể rất nhanh** theo video mẫu triệu lượt (~5,6 âm tiết/giây).

### Bản kể thử (G2 viết lại; 147 âm tiết, ước 27 giây ở 5,6 âm tiết/giây, cộng chỗ ngắt ≈ 30 giây)

> Nhớ đúng mười món đồ bố đọc một lần, cậu bé sẽ được thưởng một chiếc xe đạp mới.
>
> Lần đầu, bố đọc: trứng, nước mắm, chuối, bánh mì, xà phòng, pin, kéo, sữa, chổi, đèn pin. Cậu chỉ nhớ được bốn món. Thua.
>
> Tối đó, anh trai chỉ cho cậu một mẹo. Đặt từng món vào một chỗ trong nhà, đi từ cửa vào, hình càng lạ càng dễ nhớ. Trứng vỡ đầy tay nắm cửa. Chai nước mắm ngồi xem ti vi. Quả chuối đắp chăn trên giường.
>
> Lần thứ hai, bố đọc mười món mới. Cậu nhắm mắt, đi một vòng quanh nhà trong đầu, rồi đọc lại đủ cả mười, không sót món nào. Chiếc xe đạp là của cậu.
>
> Mẹo này tên là cung điện trí nhớ: muốn nhớ một danh sách, hãy đặt từng thứ vào một chỗ quen trong nhà.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–3 s) | Phần thưởng + đề bài | Chiếc xe đạp mới thắt nơ đỏ; số **10** lớn; cậu bé chibi mắt sáng |
| Lần 1 | Bố đọc 10 món, cậu nhớ 4 | 10 món bay qua thật nhanh; chỉ 4 món ở lại, 6 món mờ; chữ **THUA** |
| Mẹo | Anh trai chỉ | Anh trai chibi; sơ đồ nhà: cửa → ti vi → giường; 3 món bay vào đúng chỗ, hình kỳ quặc |
| Lần 2 | Nhớ đủ 10 | Cậu nhắm mắt; đường đi sáng qua 10 chỗ trong nhà; 10/10 ✓ |
| Kết | Câu đáng kể lại | Cậu bé đạp xe; chữ **CUNG ĐIỆN TRÍ NHỚ** |

## 3. Khán giả của tập này

- **Ai xem:** học sinh, sinh viên 13–24 tuổi; phụ huynh hay đố con.
- **Sau khi xem, họ sẽ:** thử ngay với danh sách của mình, đố bạn/em, bình luận số món nhớ được.

## 4. Thông điệp cốt lõi (1 câu)

> Muốn nhớ một danh sách, hãy đặt từng thứ vào một chỗ quen trong nhà, hình càng lạ càng dễ nhớ.

## 5. Phong cách & giọng (chủ kênh chọn)

- **Giọng điệu:** nhanh, hồi hộp như video mẫu; dừng ngắn ở "Thua." và "Chiếc xe đạp là của cậu."
- **Giọng — nghe thử:** `assets/voice/_audition/nghe_thu.html` (bấm đúp mở trình duyệt). Cả 3 là giọng nam nhiều năng lượng trong thư viện ElevenLabs, không phải giọng của video mẫu:

| Số | Giọng | Nhanh đo được | Máy nghe lại |
|---|---|---|---|
| 1 | **Tony Hoang** (giọng kênh) | 5,6 âm tiết/giây | đúng hết |
| 2 | **Quang Tien** (bình luận viên thể thao) | 5,1 âm tiết/giây | nhầm 2 chữ |
| 3 | **Long** (vui, năng lượng cao) | 5,1 âm tiết/giây (giọng gốc chậm, phải tăng tốc nhiều) | đúng hết |

- **Hình:** chibi 2D trong cảnh 3D (nét kênh), đồ vật ngộ nghĩnh, chữ phụ đề lớn từng cụm.
- **Âm thanh:** tiếng "vút" khi món đồ bay, "bụp" khi đặt vào chỗ, nhạc nhanh hồi hộp → vui.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); đo thêm bình luận, chia sẻ, lưu trên 1.000 lượt xem. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem:** video mẫu (cùng cách kể: thưởng của bố, cú lật) 4,67 triệu lượt; "Cách học thuộc bài nhanh trong 5 phút" (Short tiếng Việt) 231 nghìn; video tiếng Anh về mẹo này 0,7–2,7 triệu.
- **Đúng sự thật:** không hứa "nhớ mọi thứ", "trong 1 giây"; câu chuyện là minh họa; số liệu nghiên cứu chỉ đưa vào mô tả, đã ghi nguồn.
- **Không chép video mẫu:** lời, hình, nhạc, câu kêu gọi cuối ("nút like…"), không nhắc kênh gốc.
- **Lúc đăng:** theo `rules.md` mục 6.2.

### Dữ kiện cần G1 kiểm

| Dữ kiện | Ghi chú |
|---|---|
| Phương pháp vị trí (cung điện trí nhớ): cách làm đúng như lời kể | Nguồn tâm lý học / bài báo |
| Dresler và cộng sự, *Neuron* 2017 (cho mô tả): 72 từ — người chưa tập ~40, vận động viên ~71; tập 6 tuần gần bằng vận động viên, giữ được 4 tháng | Đã đọc sơ ở G0 (PMC5439266, Stanford 8/3/2017) |
| Cách kể, nhịp, bố cục chữ của video mẫu | G1 = bóc DNA (skill 01) từ số đo cơ học, khung hình, phụ đề tự động |

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (hai cách đều có lý): "Bạn thử với 10 món của mình chưa? Đặt đồ trong nhà dễ nhớ hơn, hay trên đường tới trường? 👇"
- **Video liên quan:** ep41 (mẹo phần trăm) khi đã đăng.

## 8. Câu hỏi mở

- Giọng 1, 2 hay 3 (mục 5).
- Nếu sau này muốn đúng giọng của video mẫu: chỉ dùng được khi có đồng ý của chính chủ giọng đó.
