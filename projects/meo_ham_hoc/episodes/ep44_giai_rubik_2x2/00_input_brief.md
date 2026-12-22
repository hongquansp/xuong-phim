---
ep_id: ep44_giai_rubik_2x2
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-18
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 18/12/2026, nguyên văn: \"OK\" — trả lời câu hỏi \"Anh/chị có duyệt chốt G0 cho brief tập Rubik 2x2 (file 00_input_brief.md), kèm hai ngoại lệ trên, để tôi bắt đầu bước nghiên cứu G1 không?\". Duyệt kèm: hai ngoại lệ riêng của tập (lời đọc gọi người xem là \"bạn\"; câu kêu gọi cuối mô tả đổi cho hợp tập, chốt ở G5); làm dù ý \"3 công thức dùng lại từ 3x3\" đã có animvn/Mind Factory (brief mục 0); Điều mới đem thử: mở bằng hình khối 3x3 rụng viên thành 2x2."
created: 2026-12-18
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: video_dai        # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 540    # 9 phút: 3 bước + xáo cùng; video 2x2 nhiều lượt dài 6:26–12:20 (mục 2); ep32 dài 17:10 mà người xem trung bình 3:08 → làm gọn hơn. Chốt thật ở G2
sample_url: null            # bắt buộc nếu mode A — link YouTube video mẫu
dna_ref: null               # DNA mặc định của kênh là nhịp kể Short lịch sử, không hợp video hướng dẫn — không mượn (như ep32)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md # chỉ dùng nếu có nhân vật ở mở đầu/kết (mục 5)
topic: "Hướng dẫn giải khối Rubik 2x2 cho người mới: 3 bước, 3 công thức (đúng 3 công thức phần góc của video Rubik 3x3), xáo giống hệt rồi giải cùng từng nước"
main_keyword: "cách giải rubik 2x2"
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep44_giai_rubik_2x2

> Claude soạn ngày 18/12/2026 theo lời chủ kênh *"OK làm tập 2x2 đi"*, sau đề xuất `research/2026-12-18_danh-gia-ke-hoach-chatgpt.md`: video dài tiếp theo nối ep32 (Rubik 3x3), video đang lên, 42,7% lượt đến từ tìm kiếm.
> Duyệt: `/approve ep44_giai_rubik_2x2 G0` hoặc trả lời bằng lời. Các bước sau không chạy khi G0 chưa duyệt.

## 0. Cần biết trước khi duyệt

1. **Ý "chỉ 3 công thức, dùng lại từ 3x3" đã có người làm năm nay** (Claude đọc phụ đề ngày 18/12):
   - **animvn** — *Cách giải Rubik 2x2 cho người mới – Chỉ 3 công thức, dùng lại từ Rubik 3x3*: 8:20, đăng 02/11/2026, 195 nghìn lượt. Cùng 3 công thức với ta, cùng ý "khối 2x2 không có viên tâm nên lấy một góc làm mốc".
   - **Mind Factory** — *… chỉ ba bước và ba công thức*: 6:26, đăng 21/10/2026, 53 nghìn lượt. Mở bằng "đã giải được 3x3 thì không phải học thêm công thức nào". Có nói 2x2 là 8 viên góc của 3x3.
   - Tập này **không thắng nhờ ý đó**.
2. **Vẫn nên làm**, vì ba lẽ:
   - Nhu cầu lớn và còn mới: hai video trên đăng chưa tới 2 tháng đã được 53–195 nghìn lượt; hai video lâu năm mỗi cái khoảng 3,4 triệu.
   - Người xem ep32 của chính kênh cần bước tiếp theo.
   - Công sức thấp: dùng lại khuôn khối, bộ giải, giọng đọc của ep32.
3. **Chỗ khác thật của ta là cách làm của ep32: khối của bạn giống hệt khối trên màn hình ngay từ đầu.**
   - Mở video là đọc chuỗi xáo, người xem xáo theo, rồi cả hai cùng giải từng nước, có mũi tên.
   - Hết mỗi bước có hình kiểm tra.
   - animvn dạy trên một khối mẫu; chuỗi xáo chỉ đưa ra ở cuối, làm thử thách.
   - Mind Factory tự trộn khối của họ rồi giải; không đọc chuỗi xáo cho người xem.
4. **Hai ngoại lệ giống ep32, cần duyệt lại cho tập này** (mục 5, mục 7):
   - Lời đọc gọi người xem là "bạn".
   - Câu kêu gọi cuối mô tả đổi cho hợp tập.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nối tiếp ep32, nội dung tự dựng và kiểm bằng máy.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc

- **Ý tưởng / câu hỏi trung tâm:** Người chưa từng giải khối 2x2, hoặc vừa giải được 3x3 nhờ ep32, xem và làm theo từng nước, sẽ tự giải xong khối 2x2 trong khoảng 9 phút.
  - Chỉ cần 3 công thức, đúng 3 công thức phần góc của video 3x3:
    - `R U R' U'` lặp lại: đặt góc trắng (bước 2 của ep32).
    - `U R U' L' U R' U' L`: đưa góc vàng về đúng chỗ (bước 6 của ep32).
    - `R' D' R D` lặp lại: xoay góc vàng (bước 7 của ep32).
- **Vì sao dùng được:** khối 2x2 chính là 8 viên góc của khối 3x3. Ba công thức trên vốn chỉ để xếp viên góc.
- **Điều mới đem thử** (luật kênh mục 7.4) — một điều: **mở bằng hình khối 3x3 biến thành khối 2x2.**
  - Khối 3x3 của video trước rụng hết viên cạnh, viên tâm.
  - 8 viên góc khép lại thành khối 2x2, trong lúc lời đọc nói câu mở.
  - Đây là cách mở mới so với ep32. Mind Factory nói ý này bằng lời; ta cho thấy bằng hình.
- **Hình:** khối 2x2 dựng **bằng mã** như ep32 — đúng màu, đúng vị trí, đúng từng nước. Không vẽ khối Rubik bằng AI.
- **Đã kiểm ở G0 (bằng máy):** bộ giải `assets/_cong_cu/giai_2x2.js` chạy trên đúng bộ mô phỏng khuôn dựng dùng cho ep32 (`studio_remotion/src/lib/rubik.ts`), chỉ giữ 8 viên góc.
  - Chạy **200.000 lần xáo ngẫu nhiên** (hai hạt × 100.000; cầm khối hướng bất kỳ, xáo bằng R U F). **Giải xong 100%, không lần nào hỏng.**
  - Chỉ dùng 3 công thức trên, cộng xoay tầng trên (U) và xoay cả khối (y). Không cần xoay mặt trước, mặt sau (F, B).
  - Công thức giữ nguyên góc nào thì máy tự tính, không giả định. Kết quả: `U R U' L' U R' U' L` giữ nguyên góc trên–trước–phải, giống ep32.
  - Lời giải khá dài (trung vị 95 nước) vì công thức phải lặp nhiều lần. G1 sẽ chọn một chuỗi xáo có lời giải ngắn mà vẫn gặp các trường hợp hay gặp.
  - G1 kiểm lại bằng bộ mô phỏng thứ hai (file hướng dẫn 3x3 của ep32), như ep32 đã làm.

  | Bước | Trường hợp (tỷ lệ số lần xáo có gặp) |
  |---|---|
  | 1. Mặt trắng — `R U R' U'` | Góc đầu tiên (góc mốc) đặt xuống bằng 1, 3 hoặc 5 lần công thức, tùy màu trắng nhìn sang phải, lên trên hay ra trước. Góc trắng kẹt ở tầng dưới mà sai: 39% — làm một lần để kéo nó lên |
  | 2. Góc vàng đúng chỗ — `U R U' L' U R' U' L` | Chỉ xoay tầng trên là xong: 12,7%. Có đúng một góc đúng chỗ: 83% → làm 1–2 lần. Không nấc nào có đúng một góc: 16,9% → làm một lần ở nấc không góc nào đúng, rồi làm tiếp |
  | 3. Xoay góc vàng — `R' D' R D` | Mỗi góc 2 hoặc 4 lần. Giữa chừng tầng trắng rối, xong thì tự lành |

- **Tài liệu sẵn có:** bộ giải và khuôn khối của ep32. Phụ đề 3 video đối thủ lưu ở `assets/_nguon/doi_thu/`, dùng cho đọc đối thủ ở G1 (mục 7.1) và kiểm trùng lời ở G2.
- **Bằng chứng có người xem** (tìm "cách giải rubik 2x2" trên YouTube ngày 18/12/2026):

  | Kênh | Lượt xem | Dài | Đăng | Ghi chú |
  |---|---|---|---|---|
  | Soi Sáng | 3,42 triệu | 12:20 | 02/2020 | |
  | Rubik Cube | 3,38 triệu | 9:54 | 04/2021 | 1.500 bình luận |
  | H2 Rubik Shop | 0,61 triệu | 24:47 | — | "1 công thức" |
  | Anh Củ Cải | 0,52 triệu | 7:10 | — | |
  | Rubik Ocean | 0,35 triệu | 4:35 | — | |
  | animvn | 0,195 triệu | 8:20 | 02/11/2026 | Trùng ý (mục 0) |
  | Mind Factory | 0,053 triệu | 6:26 | 21/10/2026 | Trùng ý (mục 0) |

  → Đề tài tìm kiếm quanh năm. Video mới đăng năm nay vẫn lên được. Mục tiêu ≥ 5.000 lượt của video dài (luật kênh mục 0) có cơ sở, nhưng không phải lời hứa.

## 3. Khán giả của tập này

- **Ai xem:**
  1. Người vừa xem ep32 (từ đề xuất, màn hình kết thúc, danh sách phát).
  2. Người mới hoàn toàn tìm "cách giải rubik 2x2". Nhiều em nhỏ bắt đầu bằng khối 2x2 vì dễ cầm; phụ huynh tìm để dạy con.
- **Họ đã biết gì / chưa biết gì:**
  - Nhóm 1 đã biết ký hiệu và 3 công thức.
  - Nhóm 2 chưa biết gì. Video vẫn dạy ký hiệu thật gọn: chỉ các nước dùng tới (R, U, L, D, xoay cả khối). Có mốc chương để nhóm 1 bỏ qua.
- **Sau khi xem, họ sẽ:**
  - Tự giải xong khối 2x2, rồi giải lại được khi khối xáo kiểu khác.
  - Nhóm 2 biết chỉ cần học thêm 3 công thức là giải được 3x3 (ep32 dạy 6; G1 kiểm lại số này) → sang xem ep32.

## 4. Thông điệp cốt lõi (1 câu)

> Khối 2x2 chỉ là 8 viên góc của khối 3x3: ba bước, ba công thức là ai cũng giải được.

## 5. Phong cách

- **Giọng điệu tập này:** như ep32 — thầy dạy kiên nhẫn, chậm và rõ, đọc to tên từng nước. Khen ở mốc xong mỗi bước, không đùa lan man.
- **Xưng hô — ngoại lệ riêng của tập, cần chủ kênh duyệt ở G0:** lời đọc gọi người xem là **"bạn"**, như ep32. Không thể hướng dẫn làm theo mà không gọi người làm. Luật kênh giữ nguyên cho các tập khác.
- **Phong cách hình:**
  - Khối 2x2 dựng bằng mã, cùng màu và cách cầm như ep32: vàng trên, trắng dưới, đỏ trước, xanh lá phải.
  - Nền sạch, khối to, dải chữ công thức góc trên bên phải, chữ đang làm sáng vàng, thanh 3 bước có hình kiểm tra thu nhỏ.
  - Nhân vật chibi của kênh chỉ dùng (nếu có) ở mở đầu và cảnh kết. Khối trong tay nhân vật cũng dựng bằng mã.
- **Theme dựng:** theme của kênh, chữ Việt to, đọc được trên điện thoại.

## 6. Yêu cầu riêng & ràng buộc

- **Đúng tuyệt đối:** mọi công thức, mọi trạng thái khối trên hình sinh ra từ bộ mô phỏng và kiểm bằng máy trước khi dựng.
- **Chỗ người mới hay vấp, nói rõ:**
  - Khối 2x2 không có viên tâm: màu mỗi mặt do góc mốc quyết định, so màu theo tầng dưới.
  - Không xoay cả khối trong lúc làm công thức.
  - Ở bước 3, tầng trắng rối giữa chừng là bình thường, cứ làm tiếp.
- **Không nhắc tên, không dùng hình hay lời** của video, kênh khác.
  - Không mở bằng số trạng thái của khối 2x2, cũng không mở bằng chuyện người làm ra khối 2x2 đầu tiên: animvn đã mở bằng đúng hai ý này.
  - G2 kiểm trùng lời với phụ đề 3 video đối thủ (`studio.mjs overlap`), như ep32.
- **Mỗi bước một chương** trong mô tả. Mốc lấy từ `studio.mjs chapters`.
- **Khuôn dựng:**
  - Thêm chế độ 2x2 vào `RubikCube.tsx`: 8 viên góc co về giữa, cỡ viên to bằng nửa khối.
  - Thêm cảnh mở: khối 3x3 rụng viên rồi khép thành 2x2.
  - Đây là đổi chung của khuôn → ghi vào skill 05; dựng lại ảnh kiểm của ep32 để chắc không đổi gì.
- **Không áp cho tập này:**
  - Luật Short ở `rules.md` mục 3, 5, 6.2, 6.4, 6.5, vì đây là video dài.
  - Luật bản đồ trận đánh ở mục 2.
- **Vẫn áp:**
  - Mục 0: mục tiêu ≥ 5.000 lượt xem cho video dài.
  - Mục 6.6: ảnh bìa video dài.
  - Mục 7: đọc đối thủ ở G1, ba dòng ở G2, ba câu phản biện, bình luận ghim ở G5.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** không kêu gọi đăng ký. Chỉ nhắc *"lưu video lại để mở đúng bước khi quên công thức"* đúng một lần, như ep32.
- **Cuối video:**
  - Bảng tóm tắt 3 công thức để chụp màn hình.
  - Màn hình kết thúc trỏ sang video 3x3: đã biết 3 công thức, học thêm 3 nữa là giải được khối lớn.
  - Sau khi đăng, gắn video này vào màn hình kết thúc của ep32 và danh sách phát "Rubik cho người mới".
  - Cuối mô tả đổi câu kêu gọi của kênh cho hợp tập (ngoại lệ như ep32, chốt ở G5).

## 8. Câu hỏi mở / điều đang phân vân

- **Trùng ý với animvn, Mind Factory** (mục 0): chủ kênh đồng ý làm dù ý chính đã có người làm, và khác nhau ở cách làm cùng?
- **Thời lượng 9 phút** là ước lượng. Chốt ở G2 khi đã chọn chuỗi xáo.
- **Khai báo "Dành cho trẻ em": KHÔNG** (như ep32): video dạy kỹ năng cho mọi lứa tuổi, không làm riêng cho trẻ em. Chủ kênh xác nhận ở G5.
- **Giọng AI:** giọng của kênh (Tony Hoang). Khi đăng, bật khai báo nội dung tổng hợp.
- **Lúc đăng:** video dài không phải chờ kênh nguội (`rules.md` 6.2 chỉ áp cho Short) → đăng ngay khi xong G5, lúc ep32 còn được đẩy.
