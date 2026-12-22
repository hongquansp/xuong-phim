---
ep_id: ep21_viet_nam_1_sao
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-11
gate_notes: "Chủ kênh gõ /approve ep21_viet_nam_1_sao G0 (2026-12-11): \"không cần dùng gemini nữa, dùng luôn chat gpt hoặc claude đi\". Đổi hướng kể theo lời chủ kênh 2026-12-11: \"OK làm theo hướng này đi\" (sau khi xem bản phác 5 sự kiện và thấy không hiểu gì). Bản brief cũ đã duyệt: _ban_cu/00_input_brief.md."
created: 2026-12-10
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 53     # ngoại lệ riêng tập này (rules.md mục 3: 63–65 giây); chủ kênh đồng ý hướng ~53 giây 2026-12-11
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # chỉ mượn nhịp cắt cảnh — KHÔNG theo khung kể 5 đoạn (ngoại lệ riêng tập này, mục 6)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Trận Bạch Đằng năm 938, kể bằng đánh giá 1 sao của viên tướng giặc mắc bẫy cọc; năm 1288 kế ấy lặp lại"
main_keyword: "trận Bạch Đằng" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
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

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep21_viet_nam_1_sao G0`.
>
> *Viết lại 2026-12-11. Bản trước kể 5 sự kiện trong 49 giây; chủ kênh xem bản phác và nói: "chả hiểu cái gì… mọi thứ trôi qua quá nhanh… chả biết sự kiện đấy là gì luôn". Bản cũ cất ở `_ban_cu/`. Phân tích lỗi: `research/2026-12-11_ep21-ke-lai.md`.*

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** vì sao một viên tướng giặc lại chấm sông Bạch Đằng một sao?
- **Hình thức kể:** chính kẻ thua kể lại trận đánh, giọng một vị khách du lịch đang bực. Người dẫn giải thích những gì vị khách không biết.
- **Một trận, một con sông, một cái bẫy.** Năm 1288 chỉ là câu đùa kết.
- **Câu mở:** *"Sông Bạch Đằng. Một sao. Đừng ai đến!"*
  - **Điểm neo:** trận Bạch Đằng, ai cũng học; và kiểu đánh giá một sao ai cũng gặp trên điện thoại.
  - **Hình khung 0:** viên tướng rối ướt sũng ngồi trên mảnh thuyền vỡ giữa bãi cọc, hậm hực gõ điện thoại. Tắt tiếng vẫn hiểu.

| Đoạn | Người xem biết thêm điều gì |
|---|---|
| Mở | Có kẻ chấm sông Bạch Đằng một sao |
| Giới thiệu | Năm 938, quân Nam Hán sang đánh nước ta |
| Nhử | Thuyền nhỏ của ta bỏ chạy, giặc hí hửng đuổi theo |
| **Lộ bẫy** | **Dưới đáy thuyền giặc là cả rừng cọc của Ngô Quyền** |
| Nước rút | Cọc nhô lên, thuyền mắc kẹt |
| Phản công | Thuyền nhỏ quay lại |
| Kết quả | Giặc thua, chấm dứt hơn một nghìn năm Bắc thuộc |
| Câu đùa kết | 1288, quân Nguyên mắc đúng kế ấy: "Vẫn còn cọc." |

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi xem Shorts trên điện thoại.
- **Phải hiểu được khi chưa nhớ gì về trận này.** Mỗi lúc chỉ một điều mới.
- **Sau khi xem, họ sẽ:** kể lại được kế cọc và nước triều, cười, gửi cho bạn.

## 4. Thông điệp cốt lõi (1 câu)

> Giặc thua vì không biết con nước; người Việt thắng vì hiểu con sông của mình.

## 5. Phong cách

- **Phim rối nước** (riêng tập này, chủ kênh chọn 2026-12-10), nhưng **sáng, ít chi tiết, dễ đọc trên điện thoại**. Giặc tím than, ta thuyền gỗ nâu cờ đỏ.
- **Hình chủ chốt:** mặt cắt con sông, nhìn thấy cả trên và dưới mặt nước.
- **Nhịp:** 12–14 cảnh, mỗi cảnh 3–5 giây.
- **Hai giọng:** Anh Duy dẫn, vị khách là giọng Long nâng cao 12%.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Ngoại lệ riêng tập này, giữ từ bản trước:** không có thẻ "nhớ nhanh"; thời lượng khoảng 53 giây; hai giọng.
- **Có bản đồ tiến quân** một cảnh ở đoạn giới thiệu (`rules.md` mục 2).
- **Đánh giá là hư cấu, phải nói rõ:** hiện chữ "Đánh giá hư cấu · sự kiện có thật".
- Không gọi tên viên tướng rối, không gán lời cho nhân vật có thật. Ngô Quyền, Trần Hưng Đạo điềm tĩnh, không làm trò cười.
- Không máu, không xác, không nhắc số người chết.
- Không vẽ, không nói cọc bịt sắt; không nói "đúng chỗ cũ".

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Nếu là quân Nguyên năm 1288, bạn sẽ viết đánh giá gì?"

## 8. Câu hỏi mở

- **Trùng đề tài với ep02** (Bạch Đằng 1288, khoảng 5.000 lượt xem). Lần này đổi người kể, đổi hình, kể trận 938. So hai tập ở mốc 48 giờ sẽ biết cách kể mới có hơn không.
- **Chuyện năm 1995** (O du kích nhỏ) tách thành Short riêng, việc T-053.
