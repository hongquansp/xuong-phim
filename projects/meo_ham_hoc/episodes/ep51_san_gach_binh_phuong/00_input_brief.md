---
ep_id: ep51_san_gach_binh_phuong
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Claude (chủ kênh ủy quyền)"
approved_at: 2026-12-23
gate_notes: "Chủ kênh chọn đề tài bằng lời và đồng ý kịch bản (nguyên văn ở uy_quyen). AI kiểm: đủ mode/format/topic/thời lượng, câu 1 và câu 2 đúng rules.md 6.4. AI tự quyết: câu chuyện lát sân 47 × 47, câu cuối 97 × 97."
uy_quyen: "G0–G5, riêng tập này. Chủ kênh 2026-12-23: \"Đồng ý, cho tự duyệt tập bình phương, làm một mạch luôn\""
created: 2026-12-23
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây)
format_id: short_giai_thich # kiểu phim: formats/<id>/
language: vi
target_duration_sec: 30     # rules.md mục 3 (20–65 giây): một mẹo, một câu đố; các Short 25–32 giây của kênh đang khá nhất
sample_url: null
dna_ref: templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json # mượn nhịp kể nhanh của ep42
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Bố lát sân vuông mỗi cạnh 47 viên, nhẩm bớt ba thêm ba thành 44 × 50 = 2.200 viên, lát xong thủng một góc đúng chín viên. Con gái chỉ ra chín viên ấy là ba nhân ba. Người xem học được cách nhẩm bình phương số có hai chữ số rồi tự tính 97 × 97"
main_keyword: "tính nhẩm bình phương" # phụ: bình phương số có 2 chữ số, mẹo tính nhẩm nhanh
voice: tts
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 5.4        # như ep50; phép tính đọc chậm hơn một chút
tts_speed: 1.2
publish_date: null
---

# Brief đầu vào — ep51_san_gach_binh_phuong

> **Ý của chủ kênh 2026-12-23:** *"Chủ đề làm tiếp theo sẽ là chủ đề về cách tính nhẩm bình phương của 2 số. Nhớ làm thật tốt 3s đầu gây sự tò mò, nội dung cần giữ chân người xem đến hết video. Cuối video để lại 1 câu hỏi để người xem tự tính và comment đáp án nhé"*
> Claude hiểu "bình phương của 2 số" là **bình phương một số có hai chữ số** (47 × 47, 97 × 97).

## 0. Tóm tắt

- **Câu chuyện:** bố lát cái sân vuông, mỗi cạnh 47 viên gạch. Bố nhẩm nhanh: bớt ba, thêm ba, thành 44 × 50, mua 2.200 viên. Lát xong, góc sân thủng một lỗ, thiếu **đúng chín viên**. Con gái nhìn một cái là biết vì sao.
- **3 giây đầu:** một cái sân kín gạch, thủng đúng một ô vuông ở góc, bố đứng tay không. Câu mở: *"Bố lát sân, thiếu đúng chín viên gạch."* Người xem muốn biết: sao lại đúng chín?
- **Khoảnh khắc mạnh nhất:** con gái gỡ ba cột gạch cạnh lỗ thủng trải xuống dưới, vừa khít 44 × 50, đúng số bố đã mua. Hóa ra bố chỉ quên cái góc ba nhân ba. Cái làm mình tò mò ở giây đầu **chính là** cái mẹo.
- **Mẹo mang về:** muốn tính 47 × 47, bớt ba thêm ba cho tròn (44 × 50), rồi cộng ba nhân ba.
- **Câu hỏi cuối:** sân nhà bác hàng xóm mỗi cạnh 97 viên, cần mấy viên? Người xem tính và bình luận. (Đáp án 9.409: vẫn bớt ba, thêm ba, và lại là chín viên.)
- **Bằng chứng có người xem:** Short tiếng Việt về bình phương cao nhất 297 nghìn lượt; video nước ngoài cùng mẹo tới 907 nghìn lượt.
- **Điểm yếu (nói thẳng):**
  1. Kênh dưới 1.000 người đăng ký làm đề tài này ở giữa chỉ **777 lượt**, không video nào qua 10 nghìn. Đề tài không tự kéo người xem, phải nhờ câu chuyện.
  2. Có số là có người lướt. Vì vậy phim chỉ có một phép tính chính, một phép tính phụ.
  3. Cần người xem nhìn thấy cái sân; phải dựng gạch bằng mã cho đúng từng viên.
- **Lệch luật kênh** (chủ kênh chọn đề tài nên đã chấp nhận, chỉ cho tập này): ngách "Lịch sử Việt Nam" → mẹo toán, như ep41; câu 1 không có phần thưởng (8.1.1) mà là người cụ thể + chuyện vừa hỏng (6.4.1).

## 1. Chế độ sản xuất
- [x] **B — Từ chủ đề gốc**

## 2. Ý tưởng
- **Câu hỏi trung tâm:** vì sao thiếu đúng chín viên?
- **Góc tiếp cận riêng:** các video khác đọc công thức. Tập này kể một lần **tính sai**, và phần sai chính là bước người ta hay quên.
- **Câu 1 — ai/cái gì + chuyện gì hỏng:** "Bố lát sân, thiếu đúng chín viên gạch."
- **Câu 2 — sự việc đi tiếp:** "Bố dốc thùng: hết sạch!"
- **Ai gửi cho ai** (8.3.1): bố mẹ đố con; học sinh lớp 8 đố bạn (hằng đẳng thức đang học).
- **Điều mới đem thử** (7.4): cho xem một phép tính **sai** trước, lời giải là đi tìm chỗ sai.

## 3. Khán giả
- **Ai xem:** bố mẹ 25–44 tuổi (71% người xem Short của kênh), học sinh cấp hai.
- **Đã biết / chưa biết:** biết nhân; phần lớn không biết cách nhẩm này, hoặc học hằng đẳng thức mà không thấy nó dùng để làm gì.
- **Sau khi xem:** tự nhẩm 97 × 97 và viết đáp án.

## 4. Thông điệp cốt lõi
> Bớt bao nhiêu, thêm bấy nhiêu, rồi nhớ cộng cái ô vuông nhỏ.

## 5. Phong cách
- Hai bố con của ep50 (đã vẽ, dùng lại được), sân nhà ban ngày, nắng sáng: khác hẳn tối đèn dầu của ep50.
- Gạch dựng bằng mã, đếm đúng từng viên. Giọng Tony Hoang, nhanh, vui.

## 6. Yêu cầu riêng & ràng buộc
- Mục tiêu ≥ 100.000 lượt xem (`rules.md` mục 0): mục tiêu để làm, không phải lời hứa.
- Chuyện hai bố con là hư cấu, hiện chữ "Chuyện minh họa". Mọi phép tính do máy kiểm.
- "Dành cho trẻ em": Không (chủ kênh xác nhận khi tải lên). Không cùng ngày với Short khác.

## 7. CTA
- **Giữa video:** —
- **Cuối video:** "Bạn nhẩm ra mấy viên?" (trả lời bằng một con số, 8.2.4). Không đưa đáp án trong phim; ghim đáp án sau 24 giờ.

## 8. Câu hỏi mở
- —
