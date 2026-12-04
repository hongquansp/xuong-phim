---
description: Xem / đổi cách gán vai trò AI (vai trò → kết nối chính + dự phòng), kiểm khả năng và xem lượt dùng theo hạn mức
argument-hint: [vai_trò <kết_nối> [--backup <kết_nối>] [--model <model>] [--project <mã>]]
---

<dau_vao>
$ARGUMENTS
</dau_vao>

Vai trò và khả năng bắt buộc: `_workflows/roles.json` (lõi, không sửa khi làm dự án). Kết nối + cách gán mặc định của xưởng: `studio.config.json`. Dự án ghi đè: `projects/<mã>/project.json → roles`.

## Không có tham số → xem

```bash
node _workflows/bin/studio.mjs roles                  # dự án đang chọn (hoặc --project <mã>)
node _workflows/bin/studio.mjs usage --hours 24       # lượt dùng theo nhóm hạn mức / vai trò
```

Báo ngắn: vai trò nào gán cho ai (chính/dự phòng), dòng ✗ (thiếu khả năng, kết nối tắt/chưa khai báo) và ⚠ (vai trò soát dùng cùng kết nối với vai trò được soát), lượt dùng gần hạn mức (vd ảnh `agy` khoảng 15 ảnh / 5 giờ ở gói Pro).

## Có tham số → đổi cách gán (chỉ khi chủ kênh yêu cầu — vai trò "Quản trị xưởng")

1. `ROLE` = từ đầu, `CONN` = từ thứ hai; `--backup`, `--model`, `--project` nếu có. Kiểm `ROLE` có trong `roles.json`, `CONN` có trong `studio.config.json → connections`.
2. Thử trước bằng `node _workflows/bin/studio.mjs roles --role <ROLE> [--project <mã>]` để thấy cách gán hiện tại.
3. Ghi:
   - Có `--project` → `projects/<mã>/project.json → roles.<ROLE> = {"primary": CONN, "backup": …, "model": …}` (ghi đè cho riêng dự án). Đây là cấu hình máy, không phải thông tin kênh — chốt P0 giữ nguyên; ghi một dòng vào Nhật ký của dự án.
   - Không có → `studio.config.json → assignments.<ROLE>` (mặc định của cả xưởng); ghi một dòng vào Nhật ký `STATUS.md` của xưởng.
4. `node _workflows/bin/studio.mjs validate studio.config.json` (hoặc `project.json`) và `node _workflows/bin/studio.mjs roles [--project <mã>]` phải không còn ✗. Có ✗ (vd kết nối thiếu khả năng) → **hoàn lại** thay đổi, giải thích cho chủ kênh vì sao kết nối đó không làm được vai trò này.
5. Thêm kết nối mới (model/công cụ mới) → thêm vào `studio.config.json → connections` với `capabilities` đúng sự thật, `runner` phù hợp và **không ghi khóa API** (`secret_ref` chỉ ghi nơi đặt khóa). Kết nối cần code riêng để gọi (runner mới) → đề xuất trong Nhật ký, không tự viết.

Luật lõi: AI soát không bao giờ thay người duyệt; vai trò người (`nguoi_duyet`…) chỉ gán cho người.
