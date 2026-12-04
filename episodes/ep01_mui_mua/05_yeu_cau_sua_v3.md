---
ep_id: ep01_mui_mua
file: 05_yeu_cau_sua_v3
requested_by: Chủ kênh (2026-11-26) — góp ý sau khi xem bản `renders/ep01_mui_mua_v2_master.mp4`
executor: Antigravity (phần file/code, headless) → Claude (chạy lệnh theo RUNBOOK, kiểm, dựng)
---

# Yêu cầu sửa bản v3 — ep01_mui_mua · "Mùi mưa thật ra là mùi gì?"

> Mục tiêu: tăng độ cuốn và tỉ lệ xem hết của Short. Làm **đúng phạm vi** dưới đây. Bạn (Antigravity) chạy headless **không chạy được lệnh shell**: chỉ sửa file/code và **viết RUNBOOK** để Claude chạy. Không tự đặt `approved` cho chốt nào.

## Bối cảnh bắt buộc đọc trước
- `PROJECT_RULES.md`, `GEMINI.md`
- `episodes/ep01_mui_mua/02_script_voice.md` (kịch bản, G2), `03_storyboard.json` (G3), `audio_timing.json`, `00_input_brief.md`
- `templates_dna/dna_khampha_doi_goc_nhin_short.json` (mục `audio`, `reusable_rules`)
- Code: `pipelines/elevenlabs_tts.py`, `pipelines/audio_sync.py`, `studio_remotion/src/Episode.tsx`, `studio_remotion/src/lib/motion.ts`, `_workflows/schemas/storyboard.schema.json` (chỉ đọc)
- Video hiện tại để xem/nghe nếu cần: `episodes/ep01_mui_mua/renders/ep01_mui_mua_v2_master.mp4`; giọng theo khối: `episodes/ep01_mui_mua/assets/voice/B01.mp3 … B13.mp3`

## Việc 1 — Nhạc nền (BGM) & hiệu ứng âm thanh (SFX) bằng ElevenLabs

1. Thêm 2 lệnh con vào `pipelines/elevenlabs_tts.py` (giữ nguyên phong cách code, stdlib, không in key):
   - `sfx --ep <dir> --name <ten_snake> --text "<mô tả tiếng Anh>" --duration <giây> [--influence 0.5] [--force]` → gọi `POST /v1/sound-generation` với JSON `{"text", "duration_seconds", "prompt_influence"}`, lưu `assets/sfx/<ten>.mp3`; bỏ qua nếu file đã có (trừ `--force`).
   - `music --ep <dir> --text "<mô tả>" --seconds <giây> [--out assets/music/bed.mp3] [--force]` → gọi `POST /v1/music` với JSON `{"prompt", "music_length_ms"}`, lưu mp3.
   - Lỗi HTTP (thiếu quyền key, sai endpoint) → báo rõ nguyên văn, mã thoát 1. Không đoán bừa endpoint khác.
2. Sửa `studio_remotion/src/Episode.tsx`: mỗi SFX phát tối đa **6 giây** (180 khung) thay vì 3 giây, để tiếng mưa nền ở cảnh cao trào không bị cắt cụt.
3. Trong `03_storyboard.json`:
   - `audio.music_file` = `"assets/music/bed.mp3"` (nhạc tự giảm âm lượng khi có lời — đã có sẵn trong Episode.tsx).
   - Gắn `sfx_cue` (`{name, offset_frames, gain_db}`, `gain_db` ≤ -6) theo bảng sau; mật độ thấp đúng DNA:

| Cảnh | name | offset_frames | gain_db | Mô tả để tạo (tiếng Anh, cho RUNBOOK) | Giây |
|---|---|---|---|---|---|
| S001 | `rain_light` | 0 | -12 | gentle light rain falling on dry soil and leaves, close, no thunder | 3 |
| S001 | — (chỉ 1 cue/cảnh: dùng S002 cho tiếng giọt) | | | | |
| S002 | `drop_impact` | 0 | -8 | single heavy raindrop hitting dry dirt, close-up soft thud and tiny splash | 1.5 |
| S008 | `whoosh_soft` | 0 | -10 | soft airy whoosh transition, short and subtle | 1 |
| S010 | `splash_mist` | 0 | -8 | slow-motion water droplet splash on soil with fine spray hiss | 2.5 |
| S013 | `pop_soft` | 4 | -14 | soft subtle bubble pop, short UI sound | 0.5 |
| S016 | `whoosh_soft` | 0 | -10 | (dùng lại file whoosh_soft) | — |
| S018 | `pop_soft` | 4 | -14 | (dùng lại pop_soft) | — |
| S023 | `pop_soft` | 4 | -14 | (dùng lại pop_soft) | — |
| S024 | `riser_soft` | 0 | -14 | soft short airy riser swell building anticipation | 2 |
| S026 | `rain_warm` | 0 | -12 | soft rain ambience with distant gentle rumble, warm and calm | 5 |

   - Nhạc nền (cho RUNBOOK): `mysterious curious ambient underscore for a nature science short, soft pizzicato strings and light felt piano, subtle rain texture, steady gentle pulse, no vocals, seamless ending` — 55 giây.

## Việc 2 — Lỗi giọng đọc

- **Tiếng thở hắt ở ~0:19** (khối `B06`, ngay sau "Mùi đó là gì?"): nghe `assets/voice/B06.mp3` để xác nhận. Nguyên nhân khả dĩ: `[ngừng]` đang chuyển thành "…" khi gửi model `eleven_v4`. Sửa `to_speech_text()` trong `elevenlabs_tts.py`: với model **không** thuộc nhóm hỗ trợ `<break>`, bỏ "…" — dùng dấu câu sẵn có (dấu `?`/`.` đã tạo khoảng nghỉ) thay vì chèn "…".
- **"geosmin" lệch tông giữa ~0:20 (`B06`) và ~0:44 (`B11`)**: nghe cả hai để xác nhận. Thêm vào lệnh `synth` tùy chọn `--seed <số nguyên>` (gửi trường `seed` của API, cố định cho mọi khối) và `--replace "geosmin=<cách viết đọc>"` (chỉ thay trong văn bản gửi TTS, không sửa kịch bản). Trong RUNBOOK: tạo lại **B06 và B11** cùng một `--seed`; ghi rõ cách viết thay thế bạn đề xuất nếu nghe thấy cần.
- Ghi kết quả nghe (có/không có tiếng thở, độ lệch tông) vào báo cáo cuối.

## Việc 3 — CTA cuối video → cắt để video tự lặp mượt (chủ kênh chọn phương án "cắt gọn")

- `02_script_voice.md`: **xóa dòng `B13`** ("Theo dõi mình, tập sau còn lạ hơn."); cập nhật mục "Bản đồ số liệu"/"Tự kiểm" nếu nhắc tới B13; thêm ghi chú: "v3: bỏ CTA để video lặp từ B12 về B01".
  Frontmatter: `gate_status: review`, `approved_by: null`, `approved_at: null`, `gate_notes: "v3 — sửa theo góp ý chủ kênh 2026-11-26: bỏ CTA B13"`, `updated: 2026-11-26`.
- `03_storyboard.json`: **xóa cảnh `S027`** (outro_cta). KHÔNG tự tính lại khung hình — Claude chạy `retime` sau khi đo giọng mới.
- Không xóa file `assets/voice/B13.mp3` (Claude xử lý).

## Việc 4 — Tăng độ động hình ảnh

- `studio_remotion/src/lib/motion.ts`: tăng biên độ cho rõ hơn trên Shorts (cảnh chỉ ~2 giây): `slow_zoom_in/out` 1.00↔1.15; `ken_burns` 1.00→1.18 kèm dịch nhẹ; `pan_*` scale nền 1.12, dịch ±5%; `punch_in` 1.00→1.18 trong 6 khung. Giữ mọi chuyển động tính theo `useCurrentFrame()`.
- `03_storyboard.json`: đổi `transition_in` sang `crossfade` ở **3 cảnh** chuyển cảm xúc: `S015` (cửa sổ mưa mơ màng), `S022` (vào phần "mũi của bạn"), `S026` (cao trào). Các cảnh khác giữ `cut` (DNA: 92% cắt thẳng). Rà `camera_motion`: không 2 cảnh liền nhau cùng một kiểu chuyển động.
- Storyboard sau khi sửa: `gate.status: "review"`, `gate.approved_by: null`, `gate.approved_at: null`, `gate.notes`: tóm tắt thay đổi v3.

## Đầu ra bắt buộc

Chỉ sửa đúng các file: `pipelines/elevenlabs_tts.py`, `studio_remotion/src/Episode.tsx`, `studio_remotion/src/lib/motion.ts`, `episodes/ep01_mui_mua/02_script_voice.md`, `episodes/ep01_mui_mua/03_storyboard.json`, và **tạo mới** `episodes/ep01_mui_mua/05_runbook_v3.md`.

`05_runbook_v3.md` = danh sách lệnh **theo đúng thứ tự** để Claude chạy từ thư mục gốc (Git Bash), mỗi lệnh 1 dòng trong khối ```bash, gồm:
1. Tạo 7 SFX + 1 nhạc nền (lệnh `sfx`/`music` mới).
2. Tạo lại giọng `B06`, `B11` (`synth --only B06,B11 --force --speed 1.1 --seed <n>` [+ `--replace` nếu cần]); chuyển `assets/voice/B13.mp3` sang `assets/voice/_bo/` (không xóa).
3. `uv run pipelines/audio_sync.py --ep episodes/ep01_mui_mua --tempo 1.1`
4. Đặt `audio.total_frames` của storyboard = `total_frames` của `audio_timing.json` + 15 (đuôi 0,5 s) — ghi bằng một lệnh `node -e` ngắn.
5. `node _workflows/bin/studio.mjs retime …/03_storyboard.json` rồi `validate`.
6. `cd studio_remotion && npm run check && node scripts/render.mjs ep01_mui_mua` (bản nháp v3 để chủ kênh xem).

Kết thúc bằng tóm tắt theo `GEMINI.md`: Đã làm / File / Giả định & còn dang dở, kèm kết quả nghe B06/B11.
