---
ep_id: ep01_mui_mua
file: 05_runbook_v3
prepared_by: Antigravity
runner: Claude Code (chạy từ thư mục gốc dự án — Git Bash)
created: 2026-11-26
---

# RUNBOOK v3 — ep01_mui_mua · Tạo âm thanh, đồng bộ timeline & dựng bản nháp v3

> Chạy lần lượt từ thư mục gốc dự án (`C:/Users/Public/Project/YouTube_Project`) trong **Git Bash**. Mỗi lệnh nằm trên **1 dòng**.
>
> **Ghi chú về `--replace` cho `geosmin`:**
> Khi nghe trực tiếp `B06.mp3` và `B11.mp3`, `B06` đọc chữ nguyên gốc `geosmin` theo lối cứng tiếng Việt (`/gɛ-o-smin/`), còn `B11` tự chuyển sang phát âm tiếng Anh (`/dʒi-oz-min/`) kèm cao độ vọt lên giữa câu. RUNBOOK dùng `--replace "geosmin=giê-ốt-min"` (3 âm tiết thuần Việt, tránh cụm phụ âm `xm-` dễ bị đánh vần trong TTS) kết hợp `--seed 20261126` để khóa cả cách đọc lẫn tông giọng ở cả `B06` và `B11`. Nếu sau khi nghe thử chủ kênh thích âm `/g/` cứng như `B06` cũ hơn, chỉ cần đổi thành `--replace "geosmin=ghê-ốt-min"`.

## 1. Tạo 7 hiệu ứng âm thanh (SFX) + 1 nhạc nền (BGM) qua ElevenLabs

```bash
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name rain_light --text "gentle light rain falling on dry soil and leaves, close, no thunder" --duration 3
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name drop_impact --text "single heavy raindrop hitting dry dirt, close-up soft thud and tiny splash" --duration 1.5
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name whoosh_soft --text "soft airy whoosh transition, short and subtle" --duration 1
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name splash_mist --text "slow-motion water droplet splash on soil with fine spray hiss" --duration 2.5
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name pop_soft --text "soft subtle bubble pop, short UI sound" --duration 0.5
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name riser_soft --text "soft short airy riser swell building anticipation" --duration 2
uv run pipelines/elevenlabs_tts.py sfx --ep episodes/ep01_mui_mua --name rain_warm --text "soft rain ambience with distant gentle rumble, warm and calm" --duration 5
uv run pipelines/elevenlabs_tts.py music --ep episodes/ep01_mui_mua --text "mysterious curious ambient underscore for a nature science short, soft pizzicato strings and light felt piano, subtle rain texture, steady gentle pulse, no vocals, seamless ending" --seconds 55 --out assets/music/bed.mp3
```

## 2. Tạo lại giọng `B06`, `B11` và cất `B13.mp3` sang `assets/voice/_bo/`

```bash
uv run pipelines/elevenlabs_tts.py synth --ep episodes/ep01_mui_mua --only B06,B11 --force --speed 1.1 --seed 20261126 --replace "geosmin=giê-ốt-min"
mkdir -p episodes/ep01_mui_mua/assets/voice/_bo && mv episodes/ep01_mui_mua/assets/voice/B13.mp3 episodes/ep01_mui_mua/assets/voice/_bo/B13.mp3
```

## 3. Đo lại thời lượng giọng đọc thật (12 khối `B01`–`B12`, `atempo=1.1`)

```bash
uv run pipelines/audio_sync.py --ep episodes/ep01_mui_mua --tempo 1.1
```

## 4. Cập nhật `audio.total_frames = timing.total_frames + 15` (đuôi 0,5 s)

```bash
node -e 'const fs=require("fs"),sbP="episodes/ep01_mui_mua/03_storyboard.json",tmP="episodes/ep01_mui_mua/audio_timing.json",sb=JSON.parse(fs.readFileSync(sbP,"utf8")),tm=JSON.parse(fs.readFileSync(tmP,"utf8"));sb.audio.voice_frames=tm.total_frames;sb.audio.total_frames=tm.total_frames+15;sb.audio.total_duration_sec=Math.round(sb.audio.total_frames/30*1000)/1000;fs.writeFileSync(sbP,JSON.stringify(sb,null,2)+"\n","utf8");console.log("Updated storyboard total_frames =",sb.audio.total_frames,"(",sb.audio.total_duration_sec,"s)");'
```

## 5. Khớp khung hình (`retime`) và kiểm tra schema + ngữ nghĩa (`validate`)

```bash
node _workflows/bin/studio.mjs retime episodes/ep01_mui_mua/03_storyboard.json
node _workflows/bin/studio.mjs validate episodes/ep01_mui_mua/03_storyboard.json episodes/ep01_mui_mua/audio_timing.json
```

## 6. Kiểm tra TypeScript và dựng bản nháp v3 (`ep01_mui_mua_draft_v*.mp4`)

```bash
cd studio_remotion && npm run check && node scripts/render.mjs ep01_mui_mua
```
