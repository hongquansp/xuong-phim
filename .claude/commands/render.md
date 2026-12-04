---
description: Dựng video một tập bằng Remotion (skill 05) — ảnh kiểm, rồi bản nháp hoặc bản cuối chuẩn -14 LUFS
argument-hint: <ep_id> [--final]
---

Dựng video cho tập:

<dau_vao>
$ARGUMENTS
</dau_vao>

> **Định vị tập** (làm trước mọi bước): `D=$(node _workflows/bin/studio.mjs where <EP>)` = thư mục tập · `P=$(node _workflows/bin/studio.mjs where <EP> --project)` = thư mục dự án chứa tập (có `STATUS.md`, `project.json` hồ sơ kênh, `rules.md` luật riêng). Lệnh báo không thấy tập → dừng, gợi ý `/new-ep`. Bên dưới, `<D>` và `<P>` là hai đường dẫn đó; luật của dự án (`<P>/rules.md`) áp dụng cùng `STUDIO_RULES.md`.

## 1. Kiểm tra đầu vào

1. `EP` = từ đầu tiên; có `--final` → bản cuối, không có → bản nháp. Trống → hỏi.
2. `node _workflows/bin/studio.mjs validate <D>/03_storyboard.json` phải ĐẠT.
3. Bản cuối: `node _workflows/bin/studio.mjs gate <D> --require G2,G3` thoát mã 0 (script render cũng tự chặn nếu timing chưa đo, thiếu asset, thiếu giọng đọc).
4. Không thấy `ffmpeg`/`ffprobe` trên PATH → thêm các đường dẫn ghi trong `CLAUDE.md` (mục công cụ đã cài) vào PATH của lệnh.

## 2. Nhận việc trong `<P>/STATUS.md`

Dòng `<EP>`: Giai đoạn `Sản xuất` · Phụ trách `Claude` · `🔄 Đang làm` · ghi chú `Dựng <nháp|bản cuối> (skill 05)`.

## 3. Thực thi skill 05

Đọc **toàn bộ** `_workflows/skills/05_remotion_director.md`, rồi:

```bash
cd studio_remotion
npm run check
node scripts/render.mjs <EP> --stills
```

- **Tự xem từng ảnh kiểm** trong `<D>/renders/stills/`: chữ tràn/bị cắt, sai dấu tiếng Việt, chữ ngoài vùng an toàn, chữ đè lên chủ thể, asset sai cảnh. Lỗi do dữ liệu → sửa `template_props`/`on_screen_text` trong storyboard theo skill 04 (storyboard đã duyệt sẽ về `review` — báo chủ kênh); lỗi do template → sửa component, chạy lại `npm run check` và ảnh kiểm.
- Render (`timeout: 600000`; video > 3 phút → `run_in_background: true`):

```bash
node scripts/render.mjs <EP>            # bản nháp
node scripts/render.mjs <EP> --final    # bản cuối + _master.mp4 (-14 LUFS)
```

- Dòng `✓ … N khung (cần N)` phải khớp. Có `✗` → không giao bản đó cho chủ kênh, tìm nguyên nhân.

## 4. `<P>/STATUS.md` & báo cáo

- Bản nháp: dòng `<EP>` → `⏳ Chờ` · ghi chú `Đã có bản nháp renders/<file> — còn: <các điểm script in sau "Bản NHÁP">`.
- Bản cuối: dòng `<EP>` → Phụ trách `Chủ kênh` · `👀 Chờ duyệt` · ghi chú `G4: xem renders/<EP>_vN_master.mp4 → /approve <EP> G4`.
- Nhật ký: `- <ngày> · Claude · Dựng <nháp|bản cuối> <EP>: <độ dài>, <số khung>, <loudness nếu có>.`
- Báo chủ kênh: đường dẫn file (bản cuối: **upload file `_master.mp4`**), độ dài, kết quả kiểm số khung, những gì đã soát/sửa qua ảnh kiểm, cảnh nên xem kỹ.
