---
description: Tạo tập mới trong dự án đang chọn (khuôn _workflows/templates/episode) và đăng ký vào STATUS.md của dự án
argument-hint: <ep_id> [tên tạm của tập] [--project <mã_dự_án>]
---

Tạo tập mới:

<dau_vao>
$ARGUMENTS
</dau_vao>

## 1. Kiểm tra mã tập và dự án

1. `EP` = từ đầu tiên; `--project <mã>` nếu có → `PROJECT`; `TEN` = phần còn lại (có thể rỗng). `<dau_vao>` trống → hỏi mã tập rồi dừng.
2. `EP` phải khớp `^ep[0-9]{2,3}_[a-z0-9_]+$` (vd `ep10_tran_thu_do`). Không khớp (có dấu, chữ hoa, gạch ngang, khoảng trắng…) → đề xuất bản chuẩn hóa (bỏ dấu, chữ thường, `_`) và hỏi xác nhận.
3. Dự án: không có `PROJECT` → `node _workflows/bin/studio.mjs project` (dự án đang chọn). Chưa chọn được (nhiều dự án) → `studio.mjs projects`, hỏi chủ kênh tập thuộc dự án nào rồi dừng.
4. Thử trước: `node _workflows/bin/studio.mjs new-ep <EP> --project <PROJECT> --dry`. Lệnh tự chặn khi: mã tập đã có ở **bất kỳ** dự án nào (mã tập duy nhất toàn xưởng), dự án chưa duyệt **P0** (mã 3 → báo chủ kênh duyệt `/approve <PROJECT> P0`), dự án đã lưu trữ. Cảnh báo số `epNN` trùng trong dự án → hỏi chủ kênh.

## 2. Nhân bản khuôn (máy làm)

```bash
node _workflows/bin/studio.mjs new-ep <EP> --project <PROJECT>
node _workflows/bin/studio.mjs gate <EP>
```

Lệnh chép `_workflows/templates/episode/` vào `projects/<PROJECT>/episodes/<EP>/`, tạo `assets/{voice,broll,sfx,music,thumbnails}`, `raw_ref/`, `renders/`, thay mã tập + ngày tạo, sửa `$schema` cho đúng cấp thư mục. Phải in `✓ Đã tạo`. (`assets/`, `raw_ref/`, `renders/` nằm trong `.gitignore` — chứa media, không commit.)

Điền sẵn vào frontmatter brief các giá trị mặc định của kênh từ `projects/<PROJECT>/project.json` (chủ kênh vẫn sửa được): `voice` (`tts`/`human`), `tts_provider`, `tts_voice_id`, `tts_voice_name`, `tts_model`, `speech_rate_sps`, `dna_ref` (= `dna_default`); `char_ref` = nhân vật đầu tiên trong `characters` (đường dẫn từ gốc xưởng: `projects/<PROJECT>/<…>`). Trường nào hồ sơ để trống thì giữ nguyên khuôn.

## 3. Đăng ký vào `projects/<PROJECT>/STATUS.md`

- Thêm vào bảng tác vụ (ID = số `T-` lớn nhất **trên toàn xưởng** — xem cả `STATUS.md` của xưởng và mọi `projects/*/STATUS.md` — cộng 1, 3 chữ số):
  `| T-0NN | <EP> — <TEN hoặc "chưa đặt tên"> | Ý tưởng | Chủ kênh | ⏳ Chờ | <TODAY> | G0: điền 00_input_brief.md rồi /approve <EP> G0 |`
- Thêm Nhật ký của dự án (mới nhất ở trên): `- <TODAY> · Claude · Tạo tập <EP> (/new-ep).`
- Bảng "Các dự án" trong `STATUS.md` của xưởng: cập nhật cột *Tập*.

## 4. Báo chủ kênh

- Đường dẫn `projects/<PROJECT>/episodes/<EP>/` và danh sách file.
- Bước tiếp theo:
  1. Điền `00_input_brief.md` — quan trọng nhất là frontmatter: `mode` (A/B), `format`, `target_duration_sec`, `topic`, `main_keyword`, `sample_url` (nếu A). Luật riêng của dự án (`rules.md`) có thể quy định thêm (vd thời lượng Shorts).
  2. Duyệt: `/approve <EP> G0`
  3. Chế độ A: `/analyze-sample <youtube_url> <EP>` · Chế độ B: `/research <EP>`
