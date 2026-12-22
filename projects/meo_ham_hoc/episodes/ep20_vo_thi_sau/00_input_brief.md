---
ep_id: ep20_vo_thi_sau
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-10
gate_notes: "Chủ kênh gõ /approve ep20_vo_thi_sau G0 (2026-12-10). Brief Claude điền theo lời chủ kênh 2026-12-10: \"OK l;àm về Võ Thị Sáu đi.  Có nên tối ưu để  video ngắn khoảng 40s thôi được k\". Duyệt G0 = đồng ý ngoại lệ thời lượng 40–45 giây cho riêng tập này (rules.md mục 3 quy định 63–65 giây; luật không đổi)."
created: 2026-12-10
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 42     # 40–45 giây — NGOẠI LỆ thử nghiệm cho riêng tập này, chờ chủ kênh duyệt ở G0 (rules.md mục 3: 63–65 giây)
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Võ Thị Sáu — nữ chiến sĩ công an xung phong Đất Đỏ, bị Pháp bắt khi còn tuổi thiếu niên và hy sinh tại Côn Đảo ngày 23/1/1952" # chủ đề tập này
main_keyword: "Võ Thị Sáu" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep20_vo_thi_sau

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep20_vo_thi_sau G0`. Các bước sau không chạy khi G0 chưa duyệt.
>
> *Claude điền theo lời chủ kênh 2026-12-10. Chỗ ghi "(đề xuất)" là Claude đề xuất — chủ kênh sửa thẳng vào file hoặc nói lại trước khi duyệt. Mọi chi tiết lịch sử dưới đây chờ kiểm ở G1.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** ai cũng biết tên chị Võ Thị Sáu qua tên đường, tên trường, bài hát — nhưng **chị đã làm gì ở tuổi học trò để Pháp phải đưa ra tận Côn Đảo, và vì sao cả nước nhớ chị?**
- **Câu mở** (`rules.md` mục 5 — neo vào điều khán giả đã biết):
  - **Điểm neo (đề xuất):** tên đường, tên trường Võ Thị Sáu. Dự phòng: bài hát *Biết ơn chị Võ Thị Sáu* (nhạc sĩ Nguyễn Đức Toàn) — chỉ nhắc tên, **không dùng giai điệu hay trích lời** (có bản quyền).
  - **Hướng câu mở (đề xuất, G2 viết lại ≤ 3 giây):** cái tên bạn đi ngang mỗi ngày → là một cô gái ở tuổi bạn.
- **Góc tiếp cận riêng** (đề xuất): khung 5 đoạn rút gọn cho ~42 giây, **một mạch, một lời hứa**:
  1. **0–5 giây — nghịch lý:** tên đường quen thuộc là của một cô gái tuổi học trò.
  2. **5–13 giây — bị coi thường:** con gái nhà nghèo ở Đất Đỏ, làm liên lạc từ khoảng 14 tuổi; không ai để ý.
  3. **13–22 giây — hành động:** phá cuộc mít tinh mừng Quốc khánh Pháp 14/7 ở Đất Đỏ.
  4. **22–34 giây — leo thang:** bị bắt, qua các nhà tù, bị kết án, đưa ra Côn Đảo.
  5. **34–42 giây — đoạn kết:** lời từ chối bịt mắt (nếu G1 có nguồn vững) → 23/1/1952 → thẻ "nhớ nhanh".
- **Nguồn đã xem sơ bộ:** [VOH](https://voh.com.vn/song-dep/vo-thi-sau-418348.html), [Wikipedia tiếng Việt](https://vi.wikipedia.org/wiki/V%C3%B5_Th%E1%BB%8B_S%C3%A1u). G1 ưu tiên nguồn chính thống: Bảo tàng / Khu di tích Côn Đảo, Báo Công an nhân dân, Nhân Dân, Ban Tuyên giáo và bảo tàng địa phương, quyết định truy tặng 1993.
- **Chỗ các nguồn lệch nhau — G1 phải kiểm:**
  | Điểm | Bản 1 | Bản 2 |
  |---|---|---|
  | Tuổi khi hy sinh | 17 tuổi (nhiều bài báo) | 18–19 tuổi (Wikipedia, tính từ năm sinh 1933) |
  | Trận phá mít tinh Quốc khánh Pháp | 14/7/1948 (VOH) | 14/7/1949 (Wikipedia) |
  | Thời điểm bị bắt | 12/1949 | 2/1950, phiên chợ Tết Canh Dần |
  | Các câu nói trước tòa và lúc hy sinh | nhiều dị bản | chỉ dùng câu có nguồn vững, ghi rõ ai kể lại |

## 3. Khán giả của tập này

- **Ai xem:** học sinh THCS–THPT và người trẻ khoảng 13–24 tuổi, xem Shorts trên điện thoại — **gần tuổi nhân vật**
- **Họ đã biết gì / chưa biết gì:** (đề xuất) biết tên qua đường phố, trường học, bài hát; ít người kể được chị đã làm gì, hy sinh ở đâu, năm nào
- **Sau khi xem, họ sẽ:** (đề xuất) nhìn bảng tên đường Võ Thị Sáu và nhớ ra câu chuyện; gửi cho bạn cùng lớp

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Cái tên trên bảng đường bạn đi qua mỗi ngày là của một cô gái ở tuổi bạn, đã không cúi đầu.

## 5. Phong cách

- **Giọng điệu tập này:** trang nghiêm, ấm, nhịp nhanh. Không hài hước, không bi lụy, không hô khẩu hiệu.
- **Phong cách hình ảnh** (`style_anchor`): theo `characters/char_chibi_2d_trong_3d.md` — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy.
  - **Võ Thị Sáu:** vẽ theo khuôn chung, **không dựng giống ảnh chân dung** (`rules.md` mục 1); nhận ra bằng áo bà ba, khăn, tóc dài. Vẽ dáng **thiếu nữ chững chạc**, không vẽ như em bé.
  - Bối cảnh: bảng tên đường ngày nay, chợ Đất Đỏ thập niên 1940, con đường đất đỏ, biển Côn Đảo lúc rạng sáng, hàng dương.
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **An toàn phân phối — quan trọng nhất của tập này.** ep03 gần như không được YouTube đề xuất (9 lượt xem); chẩn đoán lúc đó là có thể do cảnh hoạt hình vẽ trẻ em bị trói. Tập này rủi ro tương tự, nên:
  - **không** vẽ chị bị trói, bị còng, bị đánh, đứng trước họng súng, cảnh xử bắn, máu hay vết thương;
  - **không** vẽ cận cảnh chị cầm hay ném lựu đạn — trận phá mít tinh kể bằng hình gián tiếp (cờ đổ, khói, mũ lính lăn, đám đông tản ra);
  - nhà tù kể bằng ô cửa sổ, ánh sáng, tiếng sóng; sự hy sinh kể bằng **biển rạng sáng, bông hoa, ngọn nến, hàng dương**.
- **Thẻ "nhớ nhanh" — tập thử 2/3** (`rules.md` mục 5): 3 ý, ~2–2,5 giây. Đề xuất: **Đất Đỏ · Bà Rịa** / **Hy sinh 23/1/1952 · Côn Đảo** / **Anh hùng LLVTND 1993** — G2 chốt theo hồ sơ G1.
- **Ngân sách lời:** ~42 giây trừ thẻ ~2,5 giây → **khoảng 135–140 âm tiết** (giọng Tony Hoang đo được 3,58 âm tiết/giây ở ep19). Không nén bằng cách tăng tốc giọng.
- **Không nói quá:** không dùng "trẻ nhất", "đầu tiên", "duy nhất" nếu G1 không có nguồn vững.
- Không có trận đánh lớn → không cần bản đồ tiến quân.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video:** — (gợi ý xem ep13 Tô Vĩnh Diện ở bình luận ghim)

## 8. Câu hỏi mở / điều đang phân vân

- **Vì sao thử 40–45 giây:** ep13 (tập nhiều lượt xem nhất) còn 50% người xem ở giây 40 và 25% ở cuối. Đây là **phép thử một tập**; đề tài cũng đổi nên không kết luận chắc là do độ dài. So với ep13 ở mốc 48 giờ.
- **Đánh đổi:** bản dưới 1 phút không được tính thưởng video trên 1 phút của TikTok (lý do của luật 63–65 giây).
- **Ngày đăng (đề xuất):** đăng ngay khi xong, nhắm quanh **22/12** (ngày thành lập Quân đội). Ngày 23/1/2027 tròn 75 năm chị hy sinh — có thể đăng lại dạng bài cộng đồng hoặc làm thêm một bản khác.
