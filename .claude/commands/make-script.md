---
description: Claude viết kịch bản thu âm (skill 03) từ hồ sơ nghiên cứu/DNA của tập — chờ chủ kênh duyệt G2 trước khi thu âm
argument-hint: <ep_id>
---

Viết kịch bản thu âm cho tập:

<dau_vao>
$ARGUMENTS
</dau_vao>

> **Định vị tập** (làm trước mọi bước): `D=$(node _workflows/bin/studio.mjs where <EP>)` = thư mục tập · `P=$(node _workflows/bin/studio.mjs where <EP> --project)` = thư mục dự án chứa tập (có `STATUS.md`, `project.json` hồ sơ kênh, `rules.md` luật riêng). Lệnh báo không thấy tập → dừng, gợi ý `/new-ep`. Bên dưới, `<D>` và `<P>` là hai đường dẫn đó; luật của dự án (`<P>/rules.md`) áp dụng cùng `STUDIO_RULES.md`.

## 1. Kiểm tra đầu vào

1. `EP` = từ đầu tiên. Trống → hỏi.
2. `<D>/` tồn tại.
3. `node _workflows/bin/studio.mjs gate <D> --require G0,G1` — mã 3 → dừng, nói rõ chốt nào chưa duyệt và file cần xem.
4. Dòng `<EP>` trong `<P>/STATUS.md` không đang `🔄` bởi agent khác.

## 2. Nhận việc trong `<P>/STATUS.md`

Dòng `<EP>`: Giai đoạn `Kịch bản` · Phụ trách `Claude` · `🔄 Đang làm` · ghi chú `Viết kịch bản (skill 03)`.

## 3. Thực thi skill 03

Đọc **toàn bộ** `_workflows/skills/03_viral_scriptwriter.md` và làm đúng **từng bước** (Bước 0 → Bước 12). Những điểm không được bỏ qua:

- Bước 0.3/0.4: thiếu giọng điệu, xưng hô, CTA hay thời lượng mục tiêu → **hỏi chủ kênh trước khi viết**.
- Đọc đủ: brief, `01_research_or_dna.md`, DNA (nếu có), hồ sơ kênh `<P>/project.json` (`channel.*`, `voice`) và luật riêng `<P>/rules.md`.
- Chỉ dùng số liệu có mã `[F#]` trong hồ sơ.
- Chế độ A có transcript → `overlap` phải 0 đoạn trùng.
- `estimate-timing --dry` trong ±10% mục tiêu.

## 4. Kiểm lần cuối (máy)

```bash
node _workflows/bin/studio.mjs estimate-timing <D> --dry
# chế độ A, nếu có transcript:
node _workflows/bin/studio.mjs overlap <D>/02_script_voice.md <D>/raw_ref/transcript.txt --n 8
```

Bảng kịch bản phải được `estimate-timing` đọc ra đủ số khối (nếu báo "không thấy bảng" → sửa định dạng bảng).

## 5. `<P>/STATUS.md` & báo cáo

- Dòng `<EP>` → Phụ trách `Chủ kênh` · `👀 Chờ duyệt` · ghi chú `G2: duyệt kịch bản TRƯỚC KHI THU ÂM → /approve <EP> G2`.
- Nhật ký: `- <ngày> · Claude · Viết kịch bản <EP>: <số khối> khối, ~<thời lượng ước lượng>.`
- Báo chủ kênh theo mục "Bàn giao" của skill 03: thời lượng ước lượng so với mục tiêu, hook đã chọn + 2 phương án dự phòng, 3 open loop chính, giả định, câu hỏi cho chủ kênh, cách thu âm khuyến nghị (theo khối `assets/voice/B01.wav`…).
