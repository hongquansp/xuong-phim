---
description: Đồng bộ thời lượng âm thanh + skill 04 → 03_storyboard.json khớp 30fps và danh sách prompt B-roll (agy tối ưu prompt)
argument-hint: <ep_id> [--no-agy] [model]
---

Dựng storyboard cho tập:

<dau_vao>
$ARGUMENTS
</dau_vao>

## 1. Kiểm tra đầu vào

1. Tách: `EP` = từ đầu tiên; cờ `--no-agy` (bỏ bước Gemini tối ưu prompt); `MODEL` = từ còn lại nếu có (cho bước agy, tên gọi tắt như `/agy`). Trống → hỏi.
2. `node _workflows/bin/studio.mjs gate episodes/<EP> --require G2` — mã 3 → dừng (kịch bản chưa duyệt).
3. `03_storyboard.json` đã có nội dung thật (không còn `[VÍ DỤ]`):
   - Chỉ vừa có âm thanh đo thật / timing đổi → hỏi chủ kênh: **chỉ khớp lại timing** (`retime`, giữ nguyên các cảnh) hay **dựng lại từ đầu** (`scaffold-storyboard --force`, mất chỉnh sửa).
   - Storyboard đang `approved` → khớp lại sẽ đưa G3 về `review`; báo trước.
4. Dòng `<EP>` trong `STATUS.md` không đang `🔄` bởi agent khác.

## 2. Nhận việc trong STATUS.md

Dòng `<EP>`: Giai đoạn `Sản xuất` · Phụ trách `Claude` · `🔄 Đang làm` · ghi chú `Storyboard (skill 04)`.

## 3. Đồng bộ thời lượng âm thanh

Theo **Bước 1 của skill 04**, chọn nguồn theo thứ tự ưu tiên và **báo rõ nguồn đã dùng**:

1. `audio_timing.json` có `source: measured` → dùng luôn.
2. `pipelines/audio_sync.py` tồn tại + có `uv` + có file giọng trong `assets/voice/` → `uv run pipelines/audio_sync.py --ep episodes/<EP>`.
3. Có `assets/voice/B01.wav…` + `ffprobe` → đo từng file, ghi `audio_timing.json` (`source: measured`, `method: per_block_files+ffprobe`).
4. Không có gì ở trên → `node _workflows/bin/studio.mjs estimate-timing episodes/<EP>` (`estimated` — nói rõ với chủ kênh: chỉ để lên kế hoạch, phải khớp lại sau khi thu âm).

Sau đó: `node _workflows/bin/studio.mjs validate episodes/<EP>/audio_timing.json` phải ĐẠT.

## 4. Thực thi skill 04 (Claude — Bước 2 → 7)

Đọc **toàn bộ** `_workflows/skills/04_storyboard_architect.md` và làm đúng từng bước:
`scaffold-storyboard` → chia cảnh → chọn template → chữ/camera/chuyển cảnh/SFX → asset & prompt nháp → `retime` → `validate` ĐẠT.
**Không tự tính khung hình bằng tay** — để `retime` làm.

## 5. Gemini tối ưu prompt (Bước 8 — bỏ qua nếu `--no-agy`)

```bash
cp episodes/<EP>/03_storyboard.json "<scratchpad>/sb_before.json"
touch "<scratchpad>/agy_mark"
bash _workflows/bin/agy_run.sh -m "<MODEL>" <<'AGY_PROMPT_EOF'
Thực hiện DUY NHẤT Bước 8 ("Tối ưu prompt bằng Gemini") của skill `_workflows/skills/04_storyboard_architect.md`. Đọc toàn bộ skill để hiểu ngữ cảnh (đặc biệt Bước 6 về công thức prompt và điều cấm), nhưng chỉ làm Bước 8.

- EP_ID: <EP>
- Storyboard (CHỈ ĐỌC, KHÔNG SỬA): episodes/<EP>/03_storyboard.json
- Brief (lấy style_anchor, format): episodes/<EP>/00_input_brief.md
- DNA: <đường dẫn | không có>
- Số cảnh cần tối ưu: <n> (các cảnh có asset.kind = ai_image hoặc ai_video)

Đầu ra duy nhất: episodes/<EP>/03_prompt_patch.json đúng định dạng trong Bước 8 — chỉ các cảnh ai_image/ai_video, mỗi cảnh chỉ 3 trường: visual_asset_prompt, negative_prompt, generator.
AGY_PROMPT_EOF
```

(`MODEL` rỗng → bỏ `-m "<MODEL>"`; có thể > 10 phút → `run_in_background: true`.) Sau đó:

1. `cmp episodes/<EP>/03_storyboard.json "<scratchpad>/sb_before.json"` — khác nhau → agy đã sửa storyboard trái phép: **khôi phục từ bản sao**, báo vi phạm.
2. File đã đổi ngoài `03_prompt_patch.json` → báo vi phạm phạm vi.
3. `node _workflows/bin/studio.mjs merge-prompts episodes/<EP>/03_storyboard.json episodes/<EP>/03_prompt_patch.json`
   — lỗi → giữ prompt nháp của Claude (không chặn quy trình), báo lỗi và hỏi chủ kênh có giao agy làm lại không.
4. Đọc lướt vài prompt đã gộp: không có người thật/thương hiệu/chữ trong ảnh, đúng tỉ lệ khung.

## 6. Hoàn tất

```bash
node _workflows/bin/studio.mjs validate       episodes/<EP>/03_storyboard.json
node _workflows/bin/studio.mjs export-prompts episodes/<EP>/03_storyboard.json
node _workflows/bin/studio.mjs chapters       episodes/<EP>/03_storyboard.json
```

- `validate` ĐẠT; `chapters` cho ≥ 3 chương (không đạt → điều chỉnh nhãn `chapter`, báo chủ kênh).
- Đặt `gate.status: "review"`, `gate.notes` tóm tắt quyết định chính.

## 7. STATUS.md & báo cáo

- Dòng `<EP>` → Phụ trách `Chủ kênh` · `👀 Chờ duyệt` · ghi chú `G3: duyệt storyboard + 03_broll_prompts.md TRƯỚC KHI tạo ảnh/video → /approve <EP> G3` (kèm `timing ước lượng` nếu đúng vậy).
- Nhật ký: `- <ngày> · Claude<+ Antigravity (<model>) nếu có> · Storyboard <EP>: <số cảnh> cảnh, <thời lượng>, timing <measured|estimated>.`
- Báo chủ kênh theo mục cuối skill 04: số cảnh, độ dài cảnh trung bình, số asset theo loại, cảnh cần khai báo nội dung AI, nguồn timing, đường dẫn `03_broll_prompts.md`.
