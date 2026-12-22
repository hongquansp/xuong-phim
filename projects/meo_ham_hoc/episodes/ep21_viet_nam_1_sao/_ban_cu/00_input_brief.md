---
ep_id: ep21_viet_nam_1_sao
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"         # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-10
gate_notes: "Chủ kênh gõ /approve ep21_viet_nam_1_sao G0 (2026-12-10): \"ngoài ra xem cách vẽ bây giờ OK chưa. Hãy tự sáng tạo ra cách vẽ để cuốn hút người xem hơn nữa nhé\". Duyệt G0 gồm ba ngoại lệ riêng tập này: bỏ khung 5 đoạn, bỏ thẻ nhớ nhanh, 45–50 giây. Sau duyệt, chủ kênh đổi giọng đọc bằng lời (2026-12-11): \"Chọn Anh Duy dẫn, thêm giọng vị khách cho ep21 đi\" — Claude chỉ sửa các dòng tts_*."
created: 2026-12-10
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 48     # 45–50 giây — NGOẠI LỆ riêng tập này, chủ kênh đồng ý 2026-12-10 (rules.md mục 3: 63–65 giây)
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn nhịp cắt cảnh — KHÔNG theo khung kể 5 đoạn (ngoại lệ riêng tập này, mục 6)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Những đánh giá 1 sao của các đội quân từng xâm lược Việt Nam (938, 1288, 1789, 1954) và đánh giá 5 sao của một người lính Mỹ quay lại năm 1995" # chủ đề tập này
main_keyword: "lịch sử Việt Nam" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: 3IFH0asSGeaS6l7GSPkp
tts_voice_name: "Anh Duy"  # riêng tập này, chủ kênh chọn 2026-12-11 (giọng của kênh vẫn là Tony Hoang)
tts_voices: "Người dẫn=3IFH0asSGeaS6l7GSPkp; Vị khách=imB6RuS55RmshZs8gk0O@1.12" # Vị khách = giọng Long nâng cao 12%
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep21_viet_nam_1_sao

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep21_viet_nam_1_sao G0`. Các bước sau không chạy khi G0 chưa duyệt.
>
> *Claude điền theo ý tưởng A trong `research/2026-12-10_y-tuong-cach-ke-moi.md` mà chủ kênh đã chọn. Chỗ ghi "(đề xuất)" chủ kênh sửa thẳng hoặc nói lại. Dữ kiện chờ kiểm ở G1.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** nếu những đội quân từng xâm lược Việt Nam được để lại đánh giá như khách du lịch, họ sẽ viết gì? Và ai là người cho 5 sao?
- **Hình thức kể:** mượn kiểu đánh giá trên ứng dụng bản đồ. Bốn lượt 1 sao buồn cười, lượt thứ năm đổi hẳn sang xúc động.
- **Câu mở:** *"Việt Nam bị chấm một sao. Suốt một nghìn năm."*
  - **Điểm neo:** kiểu đánh giá 1 sao ai cũng gặp trên điện thoại + trận Bạch Đằng trong sách giáo khoa.
  - **Hình khung 0 (đề xuất):** một viên tướng chibi ướt sũng ngồi trên mảnh thuyền vỡ giữa bãi cọc, hậm hực bấm điện thoại; **một ngôi sao** bật lên. Tắt tiếng vẫn hiểu.
- **Mạch kể (bản viết thử, G2 viết lại):**

  | Giây | Nội dung | Vai trò |
  |---|---|---|
  | 0–4 | Việt Nam bị chấm một sao. Suốt một nghìn năm. | Câu mở |
  | 4–12 | **938, sông Bạch Đằng:** "Nước rút không báo trước. Dưới đáy toàn cọc." ★ | Dạy luật chơi |
  | 12–17 | **1288, vẫn sông Bạch Đằng:** "Vẫn còn cọc." ★ | Cười to nhất: ngắn, lặp lại |
  | 17–25 | **1789, Thăng Long:** "Đang ăn Tết thì chủ nhà về. Ngựa chưa kịp đóng yên." ★ | Đổi kiểu đùa |
  | 25–32 | **1954, Điện Biên Phủ:** "Phòng view núi. Trên núi có pháo." ★ | Lần đùa cuối |
  | 32–44 | *(nhạc dừng)* **1995, Hà Tĩnh:** một người lính Mỹ từng bị bắt ở đây quay lại. Cô gái từng áp giải ông, nay đã là bà. Ông ôm bà. ★★★★★ | **Khoảnh khắc mạnh nhất** |
  | 44–48 | Việt Nam vẫn vậy. Chỉ khác cách khách đến. | Câu chốt |

- **Âm thanh:** mỗi lần chấm sao cùng một tiếng "ting"; tới 1995 nhạc vui tắt hẳn, năm tiếng "ting" vang chậm từng tiếng.
- **Góc tiếp cận riêng:** sử Việt kể bằng đánh giá của "khách không mời". Một lượt tìm kiếm chưa thấy ai làm; chưa chắc là chưa có.
- **Tài liệu sẵn có:** hồ sơ ep02 (938, 1288), ep04 (1789), ep14 (1954), `research/2026-12-10_o-du-kich-nho.md` (1995).
- **G1 phải kiểm:**
  | Điểm | Cần làm rõ |
  |---|---|
  | 938 | Cọc và nước triều theo sử cũ; chưa tìm được cọc khảo cổ thế kỷ 10 |
  | 1288 | Cùng con sông, cách 350 năm |
  | 1789 | "Ngựa không kịp đóng yên" đến từ *Hoàng Lê nhất thống chí* (tiểu thuyết lịch sử) |
  | 1954 | Pháo của ta nằm trong sườn núi quanh lòng chảo |
  | 1995 | Cái ôm hiện mới thấy ở một bài báo; cần nguồn thứ hai. Có nguồn Mỹ nói bức ảnh năm 1965 được dàn dựng → chỉ nói "từng áp giải" |

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi xem Shorts trên điện thoại; (đề xuất) rộng hơn mọi tập trước vì không cần thuộc sử vẫn cười được
- **Họ đã biết gì / chưa biết gì:** đã học Bạch Đằng, Quang Trung, Điện Biên Phủ; ít người biết cuộc gặp lại năm 1995
- **Sau khi xem, họ sẽ:** cười, tự hào, rồi lặng đi; gửi cho bạn bè; tự viết một "đánh giá 1 sao" ở bình luận

## 4. Thông điệp cốt lõi (1 câu)

> Việt Nam vẫn vậy, chỉ khác cách khách đến: mang gươm súng thì một sao, đến làm bạn thì năm sao.

## 5. Phong cách

- **Giọng điệu tập này:** bốn lượt đầu đọc **tỉnh bơ** (càng nghiêm càng buồn cười); từ 1995 chậm, ấm, thật lòng
- **Phong cách hình ảnh** (`style_anchor`): theo `characters/char_chibi_2d_trong_3d.md` — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy
  - Khung đánh giá (tên nơi, năm, ngôi sao, một câu ngắn) do máy dựng; **tự thiết kế, không giống ứng dụng hay logo có thật**
  - Phân biệt các đội quân chỉ bằng trang phục đúng thời đại
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Ba ngoại lệ riêng tập này** (chủ kênh đồng ý 2026-12-10, luật kênh không đổi): bỏ khung kể 5 đoạn · bỏ thẻ "nhớ nhanh" (tập thử 3/3 chuyển sang Short khác) · dài 45–50 giây.
- **Đánh giá là hư cấu, phải nói rõ:** hiện chữ "Đánh giá hư cấu · sự kiện có thật" và ghi lại trong mô tả. Người viết đánh giá **không nêu tên**, không gán lời cho nhân vật có thật.
- **Đùa đúng chỗ:** chỉ cười sự chủ quan của bên xâm lược. Không cười người chết, không chê dân tộc nào, không giả giọng nước ngoài. Anh hùng Việt luôn điềm tĩnh.
- **Không dùng B-52 năm 1972** vì nhiều dân thường thiệt mạng.
- **Người thật năm 1995** (bà Kim Lai, ông Robinson; có thể đều còn sống): vẽ khuôn chung, không giống mặt, không thêm lời, không vẽ lại bố cục bức ảnh gốc (có bản quyền). Đánh giá 5 sao là của người kể, **không** nói ông Robinson viết.
- Không máu, không xác, không cảnh trói.
- **Ngân sách lời:** khoảng 135–140 âm tiết (~39 giây theo 3,58 âm tiết/giây), còn lại dành cho khoảng lặng.
- Không cần bản đồ tiến quân: tập này không kể diễn biến trận đánh.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video:** — ; (đề xuất) bình luận ghim: "Nếu là quân Nguyên năm 1288, bạn sẽ viết đánh giá gì?"

## 8. Câu hỏi mở / điều đang phân vân

- **Đoạn 1995 có lạc giọng sau bốn câu đùa không?** Đây là chỗ quyết định tập hay hay dở. G2 sẽ viết ít nhất hai cách chuyển để so.
- **Tiêu đề** "Việt Nam bị chấm 1 sao" dễ gây tò mò nhưng có người hiểu nhầm là chê; câu mở và ảnh bìa phải cho thấy ngay là quân xâm lược chấm.
- **Ngày đăng:** chốt sau khi có bản dựng.
