---
ep_id: ep23_dem_noel_1914
file: 00_input_brief
gate: G0
gate_status: review         # draft | review | approved | changes_requested
approved_by: null           # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: null
gate_notes: ""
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
topic: "Sáng Noel 1914, lính Đức gửi bia sang chiến hào lính Anh; hai bên nghỉ bắn đúng một ngày rồi đánh tiếp"
main_keyword: "Noel 1914"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: 2026-12-24    # đề xuất: thứ Năm, đêm Noel
---

# Brief đầu vào — ep23_dem_noel_1914

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep23_dem_noel_1914 G0`.
> Claude viết brief theo lời chủ kênh 2026-12-11: *"Làm tập tiếp theo đi, đề xuất chủ đề"*. Lý do chọn, hai chủ đề khác đã cân nhắc và nguồn: `research/2026-12-11_chu-de-ep23.md`.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** đang giữa chiến tranh, vì sao lính hai bên lại mời bia nhau, và họ quay lại bắn nhau kiểu gì?
- **Một chỗ, hai nhân vật, một ngày:** một đoạn chiến hào ở miền bắc nước Pháp, đại úy Anh Stockwell và đại úy Đức phía bên kia, từ sáng 25 tới sáng 26/12/1914.
- **Hình thức kể: đồng hồ đếm ngược.** Hai bên hẹn nghỉ bắn tới sáng mai. Từ lúc đó góc màn hình hiện "HÒA BÌNH CÒN…" chạy lùi dần. Người xem vừa cười vừa biết trước ngày vui sẽ hết.
- **Câu mở:** *"Đừng bắn! Chúng tôi gửi bia sang đây!"*
  - **Điểm neo:** Noel, và bài hát "Đêm thánh vô cùng".
  - **Hình khung 0:** nhìn từ trên xuống, hai chiến hào đối diện, một thùng bia đang lăn qua bãi tuyết ở giữa, lính Anh ló đầu lên ngơ ngác. Chữ ngắn: "NOEL 1914".

| Đoạn | Người xem biết thêm điều gì |
|---|---|
| Mở | Đang đánh nhau mà địch gửi bia sang |
| Ai, ở đâu | Thế chiến thứ nhất, lính Anh và lính Đức, sáng Noel 1914 trên đất Pháp |
| Đêm trước | Nhiều nơi, lính Đức thắp nến, hát "Đêm thánh vô cùng"; lính Anh hát đáp |
| Giao hẹn | Hai đại úy trèo lên, chào nhau, hẹn không bắn tới sáng mai → đồng hồ bắt đầu chạy |
| Ngày vui | Bắt tay, đổi thuốc lá, uống bia, có người chê bia dở |
| **Hết giờ** | **Ba phát lên trời, lá cờ "Chúc mừng Giáng sinh", tấm vải "Cảm ơn", hai người cúi chào, hai phát đáp lại. Lặng.** |
| Lắng lại | Chiến tranh tiếp tục; cấp trên cấm tái diễn; gần bốn năm sau mới hết |

### Bản kể thử (chưa phải kịch bản, 208 âm tiết, ước khoảng 60 giây kể cả khoảng lặng)

> "Đừng bắn! Chúng tôi gửi bia sang đây!" Đang giữa chiến tranh, lính Đức gọi với sang chiến hào lính Anh. Rồi một thùng bia lăn tới thật.
>
> Đó là sáng Noel năm 1914, Thế chiến thứ nhất, trên đất Pháp. Mới hôm trước, hai bên còn bắn nhau.
>
> Đêm Noel, nhiều nơi dọc chiến hào, lính Đức thắp nến lên cây thông, rồi cất tiếng hát. Đêm thánh vô cùng. Bên kia, lính Anh hát đáp lại.
>
> Sáng ra, đại úy Anh Stockwell trèo lên khỏi chiến hào, gọi chỉ huy bên kia ra gặp. Hai người chào nhau, rồi hẹn: không ai bắn ai, tới sáng mai.
>
> Thế là lính hai bên bắt tay, đổi thuốc lá, uống bia. Một anh lính Anh còn chê: bia dở tệ.
>
> Nhưng chỉ được một ngày. Tám giờ rưỡi sáng hôm sau, Stockwell bắn ba phát lên trời, giương lá cờ: Chúc mừng Giáng sinh. Bên kia giăng tấm vải: Cảm ơn. Hai đại úy cúi chào nhau. Người Đức bắn hai phát lên trời. *(lặng)*
>
> Và chiến tranh lại tiếp tục.
>
> Bộ chỉ huy hai bên ra lệnh cấm chuyện này lặp lại. Phải gần bốn năm nữa, tiếng súng mới im.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ khoảng 13–24 tuổi lướt Shorts đúng đêm Noel.
- **Đã biết:** Noel, "Đêm thánh vô cùng", có một cuộc Thế chiến thứ nhất. **Chưa biết:** từng có ngày hai bên nghỉ bắn để uống bia với nhau.
- **Sau khi xem, họ sẽ:** kể lại được chuyện thùng bia và cú cúi chào, gửi cho bạn trong đêm Noel.

## 4. Thông điệp cốt lõi (1 câu)

> Giữa chiến tranh, lính hai bên vẫn tự hẹn nhau được một ngày bình yên, rồi chào nhau trước khi phải đánh tiếp.

## 5. Phong cách

- **Giọng điệu:** tưng tửng ở đoạn thùng bia; ấm ở đoạn hát; lặng hẳn sau hai phát súng cuối.
- **Hình:** phong cách chung của kênh (chibi 2D trong cảnh 3D). Chiến hào phủ tuyết cách điệu, đêm xanh thẫm có ánh nến vàng, sáng sương trắng. Dùng lại màu quân phục hai phe của ep18.
- **Hình giải thích chính:** mặt cắt ngang: hào Anh bên trái, hào Đức bên phải, bãi đất trống ở giữa, thùng bia lăn qua.
- **Nhịp:** mỗi cảnh 3–5 giây khi có điều cần hiểu; cảnh cúi chào là cảnh dài nhất.
- **Âm thanh:** giai điệu "Đêm thánh vô cùng" (viết năm 1818, đã hết bản quyền) do mình tự làm, không lấy bản thu có sẵn.
- **Giọng đọc:** một người kể, Tony Hoang (giọng của kênh).

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0). Là mục tiêu để làm, không phải lời hứa.
- **Không phải sử Việt Nam.** Giống ep17 và ep18, tập này thuộc mạch lịch sử thế giới của kênh.
- **Không có thẻ "nhớ nhanh":** đợt thử 3 tập đã đủ (ep19, ep20, ep22), chờ số liệu rồi mới quyết giữ hay bỏ.
- **Chiến tranh:** không máu, không xác, không chĩa súng vào người; tiếng súng chỉ bắn lên trời. Không quốc kỳ, không huy hiệu. Không vẽ giống mặt người có thật.
- **Bia:** chỉ là chi tiết lịch sử, không cổ vũ uống rượu bia.
- **Không nói quá:** không nói "cả mặt trận ngừng bắn"; không nêu tỉ số bóng đá vì còn tranh cãi; chuyện hát đêm 24/12 nói là "nhiều nơi".
- Không dùng hình, nhạc, cách kể của phim quảng cáo Sainsbury's 2014 hay phim *Joyeux Noël*.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** — ; bình luận ghim (đề xuất): "Nếu là lính Đức hôm đó, bạn sẽ gửi gì sang thay cho bia?"
- **Video liên quan:** gắn sang ep18 (Thế chiến 1).

## 8. Câu hỏi mở

- **Ngày đăng:** đề xuất thứ Năm 24/12/2026, khoảng 19 giờ. Trễ qua Noel thì mất phần lớn lợi thế, nên cần duyệt xong các bước trước ngày 23/12.
- **Phải kiểm ở G1:** nơi chốn chính xác, số thùng bia, giờ 8 giờ 30, người đại úy Đức ở cảnh kết.
