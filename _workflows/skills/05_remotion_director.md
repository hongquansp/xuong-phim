# Skill 05 — Đạo diễn Remotion (Remotion Director)

> **Đường dẫn:** `<thư_mục_tập>` = `projects/<dự_án>/episodes/<ep_id>/` (lấy bằng `node _workflows/bin/studio.mjs where <ep_id>`). Các lệnh `studio.mjs` và script trong `pipelines/` nhận thẳng mã tập. Hồ sơ kênh và luật riêng của dự án: `projects/<dự_án>/project.json`, `rules.md`. Thông số và luật của kiểu phim: `formats/<format_id>/format.json`, `rules.md` (`format_id` trong brief; brief cũ: `short` = `short_giai_thich`, `long` = `video_dai`).

| | |
|---|---|
| **Người thực thi** | Claude Code |
| **Gọi bởi** | `/render <ep_id> [--final]` (sau G3 + asset đã tạo; bản nháp chạy được sớm hơn để xem trước) |
| **Đầu vào** | `03_storyboard.json` (G3 đã duyệt, `timing_source: measured` cho bản cuối), `audio_timing.json`, `assets/` |
| **Đầu ra** | Component trong `studio_remotion/src/`, bản render `<thư_mục_tập>/renders/<ep_id>_v<N>.mp4` |
| **Chốt sau đó** | G4 — chủ kênh duyệt bản dựng |

## Mục tiêu

Dựng video **hoàn toàn bằng code, từ storyboard**: mỗi `template_type` là một React component chuyển động mượt, mọi thứ tính theo số khung hình nên render lại lúc nào cũng ra đúng một kết quả, và timeline luôn khớp giọng đọc tới từng khung.

---

## Bước 0 — Kiểm tra đầu vào

| # | Kiểm tra | Không đạt thì |
|---|---|---|
| 0.1 | `studio.mjs gate <ep_id> --require G3` thoát mã 0 | Dừng |
| 0.2 | `studio.mjs validate …/03_storyboard.json` ĐẠT | Dừng, sửa storyboard (skill 04) |
| 0.3 | `timing_source: measured` | `estimated` → chỉ được render **bản nháp** (gắn chữ "NHÁP – TIMING ƯỚC LƯỢNG" ở góc) |
| 0.4 | Mọi `asset.file` tồn tại trên đĩa, `asset.status` ∈ {generated, approved} | Thiếu → cảnh đó hiện `<Placeholder>`; **bản cuối phải 0 placeholder** |
| 0.5 | Có `assets/voice/voice_full.wav` (hoặc file trong `audio.voice_file`) | Dừng với bản cuối |

## Bước 1 — Kiến trúc dự án (bắt buộc theo đúng cấu trúc)

```
studio_remotion/src/
  index.ts            registerRoot(Root)
  Root.tsx            <Composition id="Episode" component={Episode} fps={30}
                        schema={storyboardSchema} calculateMetadata={…} />
                      + 1 composition demo cho mỗi template: "T-HookTitle", "T-StatCallout"… (props mẫu)
  Episode.tsx         storyboard → <Sequence> mỗi cảnh + track giọng, nhạc, SFX
  lib/storyboard.ts   zod schema — bản sao 1-1 của _workflows/schemas/storyboard.schema.json
  lib/theme.ts        màu, font, cỡ chữ, safe-area theo format; applyTheme(tên) — Episode gọi trước khi dựng cảnh
  lib/themes.json     bộ theme của xưởng ("default" = theme gốc, không sửa)
  lib/motion.ts       cameraTransform(motion, frame, duration), transitionIn(type, frame)
  lib/assets.ts       assetUrl(ep_id, file) → staticFile(`ep/${ep_id}/${file bỏ "assets/"}`)
  templates/<Tên>.tsx một file cho mỗi template_type (bảng Bước 2)
  components/         KineticText, KenBurnsMedia, SafeArea, Placeholder, SourceLine, DraftBadge
```

- `calculateMetadata`: `durationInFrames = props.audio.total_frames`, `width/height` lấy từ storyboard.
- **Theme theo dự án:** `storyboard.theme` (scaffold chép từ `project.json → style.theme` của dự án lúc dựng khung) → không có thì theme của dự án → `default`. `render.mjs` chặn tên theme không có trong `lib/themes.json`. Thêm theme mới: thêm một mục vào `themes.json` (chỉ ghi màu khác `default`; font phải có trong `FONTS` của `theme.ts`). Không sửa `default` — mọi tập cũ dựng lại phải ra đúng như cũ.
- Storyboard truyền vào bằng `--props=../<thư_mục_tập>/03_storyboard.json`. **Không** sao chép số liệu timeline vào code.
- Asset được đồng bộ sang `public/ep/<ep_id>/` (không commit) bằng script `sync` trước khi xem/render.

## Bước 2 — Bảng ánh xạ `template_type` → Component

| template_type | Component | `template_props` | Chuyển động chuẩn |
|---|---|---|---|
| `hook_title` | `HookTitle` | `headline` (≤ 7 từ; Shorts mới ưu tiên 2–5 từ theo luật Short mục 1; `\n` = xuống dòng chủ động), `highlight_words[]`, `kicker?` (nhãn tên tùy chọn), `text_position?` (Shorts: `bottom` mặc định hoặc `top`), `sub?` | Nền: asset + camera_motion. Renderer hiện đủ headline ngay khung 0 (thu 106%→100% trong 8 khung), cỡ 104, dải tối sau vùng chữ. Shorts mới không bắt buộc dùng template này hoặc đưa cả câu thoại lên hình. Video dài giữ cách dựng riêng |
| `broll_fullscreen` | `BrollFullscreen` | `caption?`, `caption_position?` (`bottom`\|`top`\|`center`), `badge?` (nhãn cố định ở đỉnh khung, vd `TRUYỀN THUYẾT` / `SỰ THẬT` — thêm từ ep07), `badge_tone?` (`legend` vàng \| `fact` chàm) | Media phủ kín (`objectFit: cover`) + camera_motion suốt cảnh; caption trượt lên 6 khung; badge hiện đủ ngay khung đầu cảnh, caption `top` xếp ngay dưới badge |
| `talking_point` | `TalkingPoint` | `text` (≤ 12 từ), `emphasis[]`, `background?` (`asset`\|`solid`\|`blur`) | Hiện từng từ khớp `words[]` của audio_timing (nếu có), nếu không: so le 3 khung/từ |
| `stat_callout` | `StatCallout` | `value`, `prefix?`, `suffix?`, `decimals?`, `label`, `source` (**bắt buộc**), `fact_id` | Đếm 0→value trong 24–36 khung, `Easing.out(Easing.cubic)`; nhãn hiện sau 6 khung; dòng nguồn nhỏ ở đáy |
| `quote_card` | `QuoteCard` | `quote`, `author`, `role?`, `source` | Dấu ngoặc vẽ ra, câu trích hiện theo dòng, tác giả hiện sau cùng |
| `split_compare` | `SplitCompare` | `left{title, items[], asset?}`, `right{…}`, `verdict?` | Hai panel trượt vào từ hai bên 10 khung, từng dòng so le 6 khung, kết luận "pop" cuối cảnh |
| `list_reveal` | `ListReveal` | `title?`, `items[]` (3–5), `numbered`, `reveal_frames?[]` | Mỗi mục hiện đúng `reveal_frames[i]` (khớp lúc đọc) hoặc chia đều |
| `timeline` | `Timeline` | `events[{date, label}]`, `highlight_index?` | Đường kẻ chạy theo tiến độ, mốc "pop" khi đường chạm tới |
| `screen_demo` | `ScreenDemo` | `focus[{at_frame, x, y, w, h}]` (tỉ lệ 0–1), `cursor?` | Zoom tới vùng focus bằng `spring`, làm tối vùng ngoài 40% |
| `chapter_card` | `ChapterCard` | `number`, `title` | Wipe vào/ra, tổng 30–60 khung |
| `outro_cta` | `OutroCta` | `cta_text`, `next_video_hint`, `end_screen_layout` (`video_left_subscribe_right`\|`two_videos`\|`video_center`) | Nền chuyển động nhẹ; **để trống** đúng vùng đặt phần tử màn hình kết thúc của YouTube |
| `battle_map` | `BattleMap` | `arrows[]` {`side`: `ta`|`dich`, `pts`: [[x,y],…] (0–1, ≥ 2 điểm, nối mượt), `from?`, `dur?`, `width?`, `label?`, `label_at?`} · `marks[]` {`kind`: `clash` (dấu giao tranh) | `siege` (vòng vây, `r`) | `block` (vạch chặn, `angle`), `at`, `from?`, `label?`} · `places[]` {`text`, `at`, `from?`} · `legend_ta?`, `legend_dich?`, `legend_pos?` (`tl`|`tr`|`bl`|`br`), `title?`, `note?` (mặc định "Sơ đồ minh họa, không theo tỉ lệ") — thêm từ ep09 theo đề xuất của chủ kênh | Sơ đồ trận đánh kiểu sách giáo khoa trên ảnh bản đồ nền (asset vẽ **không mũi tên, không chữ**): mũi tên tiến quân vẽ dần theo `from`/`dur` (quân ta **đỏ**, quân địch **xanh**), dấu giao tranh "pop", vòng vây vẽ vòng, địa danh do Remotion vẽ; nền zoom nhẹ 1→1,035 (bỏ qua `camera_motion`). Có phụ đề — đặt `subtitle_y` ≈ 0,93 và giữ nhãn khỏi dải đó. Tọa độ đo trên chính ảnh bản đồ; builder có thể đổi từ khóa lời đọc thành `from` |

Thêm template mới = thêm vào enum trong `storyboard.schema.json` + zod schema + component + composition demo + một dòng ở bảng này — **cùng một lần sửa**.

## Bước 3 — `camera_motion` (lib/motion.ts)

Tính bằng `interpolate(frame, [0, duration], …, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`:

| Giá trị | Biến đổi |
|---|---|
| `static` | không đổi |
| `slow_zoom_in` / `slow_zoom_out` | scale 1.00 ↔ 1.08 suốt cảnh |
| `punch_in` | scale 1.00 → 1.15 trong 6 khung đầu (`Easing.out`), giữ nguyên |
| `pan_left/right/up/down` | scale nền 1.10 + dịch 0 → ±4% |
| `ken_burns` | scale 1.00 → 1.10 + dịch nhẹ về điểm nhấn |
| `parallax` | 2 lớp nền/tiền cảnh dịch khác tốc độ (thiếu lớp → `ken_burns`) |
| `shake_light` | lệch 2–4 px trong 8 khung bằng `random(seed)` của Remotion |

## Bước 4 — `transition_in` mà không làm lệch timeline

**Timeline là bất khả xâm phạm:** tổng thời lượng luôn = `audio.total_frames`.

- `cut`: không làm gì.
- Chuyển cảnh có chồng hình (`crossfade`, `whip`, `zoom_through`, `slide_*`, `glitch`): **kéo dài `<Sequence>` của cảnh TRƯỚC thêm T khung** (T = 6–10) nằm dưới cảnh sau; cảnh sau chạy hiệu ứng vào trong T khung đầu của chính nó. Không cảnh nào bị dời mốc bắt đầu.
- `fade_from_black`: cảnh tự mờ từ đen trong 8–12 khung đầu.
- **Không** dùng `TransitionSeries` theo cách mặc định (nó rút ngắn tổng thời lượng → lệch giọng đọc).

## Bước 5 — Âm thanh

- **Giọng đọc:** 1 track từ khung 0, không cắt, không đổi tốc độ.
- **Nhạc nền:** ducking theo `audio_timing.blocks`: khi đang đọc ≈ -20 dB dưới giọng, khoảng lặng nâng lên; chuyển mức trong 8 khung.
- **SFX:** mỗi `sfx_cue` là một `<Sequence from={start_frame + offset_frames}>` chứa audio từ `assets/sfx/<name>.wav`, `volume = 10^(gain_db/20)`.
- Âm lượng cuối (-14 LUFS) chuẩn hóa **sau** render bằng pipeline (`loudness_master.py`), không chỉnh bằng tay trong Remotion.

## Bước 6 — Chữ, font, safe-area

- Font **Be Vietnam Pro** (qua `@remotion/google-fonts`, subset `vietnamese`), `line-height ≥ 1.25` để dấu không chạm dòng trên.
- Video dài: giữ chữ trong vùng an toàn 90% khung.
- Shorts: tránh 20% dưới, 12% phải, 8% trên (giao diện YouTube che).
- Phụ đề cứng (tùy chọn, khuyến nghị cho Shorts): ≤ 2 dòng, ≤ 32 ký tự/dòng, khớp `words[]`.
  **Đã có sẵn** (từ 2026-11-27): `components/Subtitles.tsx` — **tự bật khi `audio_timing.json` có `words[]`** (giọng TTS tạo bằng `elevenlabs_tts.py synth` → `audio_sync.py`). Hiện từng cụm 1–3 âm tiết (≤ 15 ký tự, ngắt ở dấu câu), chữ trắng đậm viền đen, ở 70% chiều cao (Shorts) / 80% (video dài), **chỉ trên cảnh `broll_fullscreen`/`screen_demo`** (template có chữ lớn tự che phụ đề). Cảnh có mặt/chủ thể nằm đúng dải đó → đặt `template_props.subtitle_y` (0–1, vd `0.45`) cho riêng cảnh đó. Cảnh đã hiện nguyên lời bằng chú thích lớn (vd từng câu thơ) → `template_props.subtitles: false` để tắt phụ đề riêng cảnh đó (thêm từ ep08). Ảnh kiểm phải soát phụ đề đè mặt nhân vật.
  **Không ngắt đôi từ ghép:** âm tiết có `join_next: true` (do `audio_sync.py` đánh dấu theo `subtitle_compounds.txt` của tập — skill 03) luôn đi cùng âm tiết sau; một từ ghép đứng riêng được vượt tới 4 âm tiết / 19 ký tự. Nhạc nền tự tắt dần 0,5 s cuối video (`Episode.tsx`).

## Bước 7 — Quy tắc code (bắt buộc)

- Mọi chuyển động suy ra từ `useCurrentFrame()` — **cấm** CSS animation/transition, `setTimeout`, `Date.now()`, `Math.random()` (dùng `random(seed)`).
- `<Img>` cho ảnh, `<OffthreadVideo>` cho video (render ổn định), luôn qua `staticFile()`.
- `<Sequence premountFor={30}>` để asset tải trước.
- Props của component được zod kiểm; thiếu props → `<Placeholder>` ghi rõ `scene_id` + lỗi, không crash cả video.
- Không đặt số khung "cứng" ngoài các hằng số chuyển động chuẩn ở trên.

## Bước 8 — Kiểm tra & render

Luôn qua `scripts/render.mjs` (tự validate storyboard, nạp asset bằng `--public-dir`, kiểm số khung):

```bash
cd studio_remotion
npm run check                                   # tsc --noEmit
node scripts/render.mjs <ep_id> --stills        # ảnh kiểm → <thư_mục_tập>/renders/stills/
node scripts/render.mjs <ep_id>                 # bản nháp
node scripts/render.mjs <ep_id> --final         # bản cuối + master -14 LUFS (chặn nếu chưa đủ điều kiện)
```

- **Chuẩn 3 giây đầu (Shorts tạo mới từ 2026-12-03):** áp dụng mục 1 [luật kiểu phim Short](../../formats/short_giai_thich/rules.md), thay yêu cầu cũ bắt buộc cả câu hook và nhãn tên ở khung 0. Xem/nghe riêng đoạn 0–3 s có tiếng, rồi tắt tiếng: hành động rõ từ khung 0; ý gây tò mò nghe trọn mục tiêu ≤ 2 s, chậm nhất 3 s; một lớp chữ chính dễ đọc, khớp lời và không che chủ thể. Kiểm cả đoạn chuyển động, không chỉ ảnh đầu; ghi kết quả thực tế hoặc phần chưa kiểm trong báo cáo G4.
- **Cách dựng bằng template hiện có:** `broll_fullscreen` + phụ đề: `on_screen_text: null`, không thêm `caption` lặp lời, có `words[]` khớp âm thanh. Dùng caption riêng thì `subtitles: false`. Dùng `hook_title` thì giữ headline ngắn, `kicker` tùy chọn, bỏ `sub` nếu làm rối hình; headline vẫn đọc được từ khung 0. Không sửa component chung chỉ để ép các tập cũ theo chuẩn mới.
- **Ảnh mở:** kiểm khung 0 của mọi bản cuối. Với Shorts mới, đối chiếu thêm hình/chữ ở các nhịp 1 s và 2 s trong đoạn xem trước; ảnh tĩnh chỉ kiểm bố cục, không thay kiểm giọng và chuyển động.
- **Ảnh kiểm:** đầu mỗi chương + mọi cảnh `hook_title`/`stat_callout`/`split_compare`/`list_reveal`/`timeline` → Claude tự xem ảnh, kiểm chữ tràn, dấu tiếng Việt, safe-area, chữ đè lên mặt người.
- **Video:** script in `✓ 1920×1080 · 30 fps · N khung (cần N)` — số khung phải trùng `audio.total_frames`.
- `--final` tạo thêm `_master.mp4` đã chuẩn hóa -14 LUFS — **upload file master**.

## Tự kiểm đầu ra

- [ ] `tsc` sạch; mọi template có composition demo chạy được
- [ ] Độ dài video = `audio.total_frames` khung (sai 0 khung)
- [ ] 0 placeholder, 0 badge "NHÁP" ở bản cuối
- [ ] Ảnh kiểm không có chữ tràn, sai dấu, chữ trong vùng giao diện YouTube
- [ ] Shorts mới: đã kiểm đoạn 0–3 s có tiếng và tắt tiếng theo luật Short mục 1; cụm gây tò mò nghe trọn trong 3 s; không chồng nhiều lớp chữ; báo cáo nêu kết quả kiểm thực tế
- [ ] Giọng đọc rõ trên nhạc; SFX không át lời
- [ ] Loudness ≈ -14 LUFS

Báo chủ kênh: đường dẫn bản render, độ dài, các cảnh đáng xem kỹ, nhắc duyệt **G4** (`/approve <ep_id> G4`).
