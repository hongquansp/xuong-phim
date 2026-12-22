---
ep_id: ep15_bep_hoang_cam
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-07
gate_notes: "Chủ kênh gõ /approve ep15_bep_hoang_cam G0 (2026-12-07) — brief Claude điền theo lời chủ kênh \"OK làm về bếp Hoàng Cầm trước đi\", góc đề xuất \"cuộc chiến với làn khói\"."
created: 2026-12-07
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # thời lượng mục tiêu (giây) — rules.md mục 3: Shorts của kênh 63–65 giây
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Bếp Hoàng Cầm — bếp nấu không khói của bộ đội thời kháng chiến chống Pháp" # chủ đề tập này
main_keyword: "bếp Hoàng Cầm" # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep15_bep_hoang_cam

> **Chủ kênh điền file này.** Xong thì gõ `/approve ep15_bep_hoang_cam G0`. Các bước sau không chạy khi G0 chưa duyệt.
> Mục nào không áp dụng thì ghi "—". Không chắc thì ghi điều mình đang phân vân vào mục 8.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu:** học cấu trúc, nhịp, bố cục của video mẫu; nội dung và lời thoại hoàn toàn của mình.
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

*(Đánh dấu một ô và sửa `mode:` ở frontmatter cho khớp.)*

## 2. Đầu vào chính

### Nếu chế độ A — Video mẫu
- — (tập này làm chế độ B)

### Nếu chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** Bếp Hoàng Cầm (chủ kênh, 2026-12-07: *"OK làm về bếp Hoàng Cầm trước đi"* — chọn phương án 1 trong 5 đề tài sáng chế thời kháng chiến Claude khảo sát). Câu hỏi giữ người xem: làm sao nấu cơm cho cả đơn vị ngay dưới mắt máy bay địch mà không để lộ một làn khói?
- **Góc tiếp cận riêng** (đề xuất — mọi chi tiết chờ kiểm ở G1): kể theo khung 5 đoạn (rules.md mục 5) quanh **"cuộc chiến với làn khói"**: (1) khói bếp = mục tiêu cho máy bay địch; (2) cách cũ — nấu đêm, máy bay tới thì dập lửa, cơm khê hoặc sống; (3) anh nuôi Hoàng Cầm để ý làn khói lượn quanh mái bếp nhà dân → nảy ý; (4) **mặt cắt cái bếp**: hố bếp, rãnh dẫn khói dài phủ đất và cành lá, khói tan sát mặt đất như sương; (5) bếp theo bộ đội ra khắp mặt trận Điện Biên Phủ → nối loạt ep13–ep14. Nhân vật chính là một **anh nuôi** (không phải chiến sĩ cầm súng) — điểm mới so với ep13.
- **Tài liệu sẵn có:** khảo sát nhanh của Claude `projects/meo_ham_hoc/research/2026-12-07_y-tuong-sang-che-khang-chien.md` (mục 1: Nhân Dân, Báo Hòa Bình, Người Quan Sát, VietnamPlus); nghiên cứu G1 ưu tiên nguồn chính thống (báo Quân đội nhân dân, Tổng cục Hậu cần, Bảo tàng Chiến thắng lịch sử Điện Biên Phủ, Bảo tàng Lịch sử Quân sự Việt Nam, sách NXB Quân đội nhân dân).

## 3. Khán giả của tập này

- **Ai xem:** theo hồ sơ kênh — học sinh THCS–THPT và người trẻ Việt Nam khoảng 13–24 tuổi thích lịch sử, xem Shorts trên điện thoại
- **Họ đã biết gì / chưa biết gì:** (đề xuất) nhiều người từng nghe "bếp Hoàng Cầm" (bài học, đi trại, khu di tích) nhưng ít ai biết vì sao bếp không có khói, ai nghĩ ra và nghĩ ra từ đâu
- **Sau khi xem, họ sẽ** (nghĩ / cảm / làm gì khác đi): (đề xuất) hiểu chiến thắng còn nhờ những sáng kiến nhỏ của người hậu cần; nhớ được cách cái bếp "giấu" khói; muốn xem tiếp loạt Điện Biên và loạt sáng chế của kênh

## 4. Thông điệp cốt lõi (1 câu)

> (đề xuất) Một anh nuôi đã giấu làn khói khỏi máy bay địch — chỉ bằng đất, cành lá và một cái rãnh dài.

## 5. Phong cách

- **Giọng điệu tập này:** theo kênh — kể chuyện tò mò, nhịp nhanh như phim; ấm áp với người anh nuôi; hóm nhẹ ở cảnh máy bay địch "đi tìm khói mà không thấy"
- **Phong cách hình ảnh** (`style_anchor`): theo kinh thánh `characters/char_chibi_2d_trong_3d.md` (STYLE_ANCHOR + BACKGROUND_ANCHOR) và ảnh tham chiếu kênh (tờ nhân vật ep13) — nhân vật chibi 2D trong cảnh 3D, mỗi cảnh một góc máy. Dùng lại tối đa nhân vật bộ đội, nền rừng/Điện Biên và SFX của ep13–ep14.
- **Theme dựng (màu, font):** default (theo kênh)

## 6. Yêu cầu riêng & ràng buộc

- **Có 1–2 cảnh mặt cắt cái bếp** (đề xuất): nền sa bàn 3D cách điệu nhìn nghiêng, khói đi theo rãnh rồi tan sát đất — chỉ vẽ cấu tạo có trong hồ sơ G1, nhãn "Hình minh họa, không theo tỉ lệ". Tập không kể trận đánh nên không bắt buộc bản đồ (rules.md mục 2).
- **Người thật thế kỷ 20** (ông Hoàng Cầm, có ảnh chân dung): vẽ theo khuôn chung, **không dựng hình giống mặt**; nhận ra bằng vai trò anh nuôi, trang phục, đạo cụ (nồi, quang gánh, bếp), tên chỉ ở lời đọc/chữ (rules.md mục 1). Ông là người kể chuyện chính — điềm tĩnh, không làm trò cười.
- **Không máu, không cảnh thương vong**; máy bay địch chỉ bay lượn, tìm kiếm.
- **Số liệu, năm tháng, tiểu sử** chỉ dùng điều có nguồn chính thống trong hồ sơ G1. Năm sinh, năm mất của ông các nguồn ghi khác nhau → không nói nếu G1 không làm rõ. **Danh hiệu Anh hùng:** tháng 4/2026 ông có tên trong danh sách đề nghị truy tặng (đang lấy ý kiến) — G1 phải kiểm tình trạng mới nhất; chưa có quyết định thì không nói "đã được phong".
- Không gán lời thoại cho ông Hoàng Cầm nếu không có nguồn (rules.md mục 5).

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (theo kênh: không CTA trong lời đọc)
- **Cuối video** (dẫn sang video nào?): — (theo kênh: câu đăng ký ở cuối mô tả; gợi ý xem ep13 Tô Vĩnh Diện / ep14 Điện Biên Phủ ở mô tả hoặc bình luận ghim)

## 8. Câu hỏi mở / điều đang phân vân

- Tập đầu của **loạt sáng chế thời kháng chiến** (khảo sát 2026-12-07: tiếp theo có thể là bazooka/SKZ của Trần Đại Nghĩa, xe đạp thồ Điện Biên Phủ). Đề xuất xen kẽ với loạt anh hùng (Phan Đình Giót) để so số liệu.
- Góc "cuộc chiến với làn khói" là đề xuất; nếu hồ sơ G1 cho thấy chi tiết mạnh hơn (vd bếp dùng ở trận nào cụ thể, chuyện ông được báo công với Bác Hồ năm 1952), Claude sẽ nêu ở báo cáo G1 để chủ kênh chọn.
