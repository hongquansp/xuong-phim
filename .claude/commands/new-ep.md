---
description: Tạo tập mới từ khuôn episodes/_template và đăng ký vào STATUS.md
argument-hint: <ep_id> [tên tạm của tập]
---

Tạo tập mới:

<dau_vao>
$ARGUMENTS
</dau_vao>

## 1. Kiểm tra mã tập

1. `EP` = từ đầu tiên; `TEN` = phần còn lại (có thể rỗng). `<dau_vao>` trống → hỏi mã tập rồi dừng.
2. `EP` phải khớp `^ep[0-9]{2,3}_[a-z0-9_]+$` (vd `ep01_so_sanh_ai`). Không khớp (có dấu, chữ hoa, gạch ngang, khoảng trắng…) → đề xuất bản chuẩn hóa (bỏ dấu, chữ thường, `_`) và hỏi xác nhận.
3. `ls episodes/` — nếu số `epNN` đã được tập khác dùng → cảnh báo và hỏi.
4. `episodes/<EP>` đã tồn tại → dừng, báo chủ kênh.

## 2. Nhân bản khuôn

Chạy bằng Bash tool (Git Bash) từ thư mục gốc:

```bash
EP="<EP>"; TODAY="$(date +%F)"; D="episodes/$EP"
cp -r episodes/_template "$D"
mkdir -p "$D"/assets/{voice,broll,sfx,music,thumbnails} "$D"/raw_ref "$D"/renders
sed -i "s/ep00_template/$EP/g; s/{{CREATED}}/$TODAY/g" "$D"/*.md "$D"/*.json
grep -rln "ep00_template\|{{CREATED}}" "$D" && echo "CÒN SÓT" || echo "OK"
node _workflows/bin/studio.mjs gate "$D"
```

Phải in `OK`. (`assets/`, `raw_ref/`, `renders/` nằm trong `.gitignore` — chứa media, không commit.)

## 3. Đăng ký vào STATUS.md

- Thêm vào bảng tác vụ (ID = số `T-` lớn nhất hiện có + 1, 3 chữ số):
  `| T-0NN | <EP> — <TEN hoặc "chưa đặt tên"> | Ý tưởng | Chủ kênh | ⏳ Chờ | <TODAY> | G0: điền 00_input_brief.md rồi /approve <EP> G0 |`
- Thêm Nhật ký (mới nhất ở trên): `- <TODAY> · Claude · Tạo tập <EP> (/new-ep).`

## 4. Báo chủ kênh

- Đường dẫn `episodes/<EP>/` và danh sách file.
- Bước tiếp theo:
  1. Điền `episodes/<EP>/00_input_brief.md` — quan trọng nhất là frontmatter: `mode` (A/B), `format`, `target_duration_sec`, `topic`, `main_keyword`, `sample_url` (nếu A).
  2. Duyệt: `/approve <EP> G0`
  3. Chế độ A: `/analyze-sample <youtube_url> <EP>` · Chế độ B: `/research <EP>`
