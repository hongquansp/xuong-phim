---
ep_id: ep22_doi_quan_ong_vo_ve
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-11
gate_notes: "Chủ kênh gõ /approve ep22_doi_quan_ong_vo_ve G0 (2026-12-11), sau câu hỏi của Claude: duyệt brief với thứ tự kể mới — giây 0–4 lính bỏ chạy vì ong vò vẽ, đàn ong được huấn luyện; giây 4–10 thầy giáo là hình nộm mặc rằn ri, xịt nước hoa; sau đó mới kể Bến Tre, đầu những năm 1960, Nguyễn Văn Tư; câu cuối nối lại cảnh đầu. Bản kể thử trong brief là thứ tự cũ."
created: 2026-12-11
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Du kích Nguyễn Văn Tư ở Bến Tre dạy ong vò vẽ nhận ra người nhà và chỉ đốt giặc (đầu những năm 1960)"
main_keyword: "ong vò vẽ đánh giặc" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep22_doi_quan_ong_vo_ve

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep22_doi_quan_ong_vo_ve G0`.
> Claude viết brief theo lời chủ kênh 2026-12-11: *"Làm tập tiếp theo đi. Chủ đề tiếp theo là gì"*. Lý do chọn, số liệu và nguồn: `research/2026-12-11_chu-de-ep22.md`.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** ong vò vẽ gặp ai cũng đốt, vậy làm sao dạy nó chỉ đốt giặc?
- **Một người, một mẹo, một trận:** anh du kích Nguyễn Văn Tư ở Mỏ Cày, Bến Tre.
- **Hình thức kể: khóa huấn luyện tân binh**, mà tân binh là ong. Có "bài một", "bài hai", rồi "thi thật".
- **Câu mở:** *"Việt Nam từng có một đội quân ong vò vẽ. Chuyện thật."*
  - **Điểm neo:** ai cũng biết, cũng sợ tổ ong vò vẽ.
  - **Hình khung 0:** anh du kích chắp tay sau lưng đi duyệt một hàng ong vò vẽ đậu thẳng tắp trên cành như lính. Tắt tiếng vẫn hiểu và buồn cười.

| Đoạn | Người xem biết thêm điều gì |
|---|---|
| Mở | Có một đội quân mà lính là ong vò vẽ |
| Ai, ở đâu | Đầu những năm 1960, Bến Tre, giặc đi càn vào làng; anh Tư nảy ý dùng ong |
| Cái khó | Ong đốt tất cả mọi người, kể cả anh: sưng cả mặt |
| Bài một | Treo quần áo, khăn rằn, nón lá quanh tổ → ong quen người nhà |
| Bài hai | Hình nộm mặc đồ rằn ri, xịt **nước hoa**, giật dây chọc vào tổ → ong lao ra đốt |
| **Thi thật** | **Giặc tới: đồ rằn ri, thơm phức. Im lặng… rồi tiếng vo ve** |
| Kết quả | Giặc kêu trời mà chạy, không tốn một viên đạn |
| Khoa học | Vài chất trong mỹ phẩm có thể khiến ong bắp cày nổi điên |
| Lắng lại | Anh Tư hy sinh năm 1964, chưa tròn 30 tuổi; tổ ong vò vẽ nằm trong bảo tàng |

### Bản kể thử (chưa phải kịch bản, 192 âm tiết, ước khoảng 60 giây kể cả khoảng lặng)

> Việt Nam từng có một đội quân ong vò vẽ. Chuyện thật.
>
> Đầu những năm sáu mươi, ở Bến Tre, giặc liên tục đi càn vào làng. Anh du kích Nguyễn Văn Tư nhìn tổ ong vò vẽ, rồi nảy ra một ý.
>
> Khổ nỗi, ong vò vẽ gặp ai cũng đốt. Lần đầu thử, chính anh bị đốt sưng cả mặt. Làm sao dạy nó chỉ đốt giặc?
>
> Bài một: làm quen người nhà. Anh treo quần áo, khăn rằn, nón lá quanh tổ. Ngày nào cũng gặp, ong quen dần.
>
> Bài hai: nhận mặt giặc. Anh dựng hình nộm mặc đồ rằn ri, xịt thêm… nước hoa, rồi giật dây cho nó chọc vào tổ. Hình nộm lãnh đủ.
>
> Rồi một hôm, giặc tới thật. Đồ rằn ri. Thơm phức. *(lặng, tiếng vo ve)*
>
> Cả toán lính chỉ biết kêu trời mà chạy. Không tốn một viên đạn.
>
> Mãi sau này khoa học mới biết: vài chất trong mỹ phẩm có thể khiến ong bắp cày nổi điên.
>
> Anh Tư hy sinh năm một chín sáu tư, chưa tròn ba mươi tuổi. Còn trong bảo tàng hôm nay, có một tổ ong vò vẽ.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi xem Shorts trên điện thoại.
- **Đã biết:** ong vò vẽ đáng sợ. **Chưa biết:** từng có người dạy ong đánh giặc.
- **Sau khi xem, họ sẽ:** kể lại được hai "bài học", cười ở chỗ nước hoa, gửi cho bạn vì "không tin nổi là thật".

## 4. Thông điệp cốt lõi (1 câu)

> Thiếu súng thì người dân quê dùng thứ mình hiểu rõ nhất: tổ ong sau vườn.

## 5. Phong cách

- **Giọng điệu:** tưng tửng, nhanh ở phần huấn luyện; lặng hẳn trước lúc giặc tới; ấm và trang trọng ở đoạn kết.
- **Hình:** phong cách chung của kênh (chibi 2D trong cảnh 3D, `characters/char_chibi_2d_trong_3d.md`). Ong vẽ ngộ nghĩnh, xếp hàng như lính.
- **Hình giải thích chính:** hai cảnh đặt cạnh nhau, một bên quần áo bà con treo quanh tổ (ong hiền), một bên hình nộm rằn ri (ong lao ra).
- **Nhịp:** khoảng 14–16 cảnh, mỗi cảnh 3–5 giây, mỗi cảnh một ý.
- **Giọng đọc:** một người kể, Tony Hoang (giọng của kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Không xin ngoại lệ nào** của `rules.md`: một người kể ngôi thứ ba, 63–65 giây, có thẻ "nhớ nhanh" cuối phim (tập thử 3/3).
- **Anh Tư là người thật, liệt sĩ:** điềm tĩnh, thông minh, không làm trò cười. Cái hài nằm ở đàn ong và hình nộm. Vẽ theo khuôn chung, không dựng giống ảnh chân dung.
- **Giặc:** lính đi càn mặc đồ rằn ri, không cờ, không phù hiệu. Chỉ chạy toán loạn; không máu, không cảnh chết, không nêu số thương vong.
- **Không dạy cách làm:** không tả kỹ cách bắt, nuôi hay đặt tổ ong. Mô tả video ghi "đừng thử với tổ ong thật".
- Chi tiết nước hoa và "ong quen người nhà" phải kiểm thêm ở G1; chưa chắc thì nói rõ là lời kể của bảo tàng.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Hồi nhỏ bạn từng bị ong vò vẽ đuổi chưa?"

## 8. Câu hỏi mở

- **Ngày đăng:** đề xuất thứ Ba 22/12/2026, ngày thành lập Quân đội nhân dân Việt Nam. ep20 (Võ Thị Sáu) trước đây gợi ý quanh ngày này, nên chuyển sang ngày khác.
- **Rủi ro:** ep15 (Bếp Hoàng Cầm, cùng mạch "sáng chế thời chiến") mới có 18 lượt xem. Nhiều khả năng do YouTube chưa phân phát, nhưng chưa chắc.
