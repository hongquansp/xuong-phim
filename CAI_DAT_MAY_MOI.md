# CÀI ĐẶT XƯỞNG PHIM TRÊN MÁY MỚI

> **Cách dùng (chủ kênh):**
> 1. Tạo một thư mục trống trên máy mới, **đúng đường dẫn như máy cũ: `C:\Users\Public\Project\YouTube_Project`** (một số script công cụ của tập ghi cứng đường dẫn này).
> 2. Chép file này vào thư mục đó.
> 3. Mở thư mục bằng Cursor (đã cài extension **Claude Code**), rồi gõ: **"Đọc file CAI_DAT_MAY_MOI.md và cài xưởng phim cho máy này"**.
>
> **Dành cho Claude:** làm lần lượt mục 1 → 10. Mọi lời nhắn với chủ kênh viết **tiếng Việt** (chủ kênh không đọc được tiếng Anh). Việc nào chỉ chủ kênh làm được (đăng nhập, nhập khóa, chép file bí mật) thì nói rõ từng bước rồi chờ. Cuối cùng báo **một lần**: bảng ✓/✗ theo mục 10.
>
> File này chỉ chứa phần dùng chung của cả xưởng: công cụ, quy trình, skill, git. Luật riêng từng kênh nằm sẵn trong kho git (`projects/<mã>/rules.md`, `project.json`); không chép vào đây.
>
> Soạn ngày 2026-12-22, theo máy đang chạy tốt: Windows 11 Pro, Node 24.19, Git 2.55, uv 0.13.10, ffmpeg 9.1, yt-dlp 2026.11.23, Claude Code 2.1.355 (cần ≥ 2.1.354 để có Opus 5.6), Remotion 4.0.542.

**Kho git của xưởng (riêng tư):** `https://github.com/hongquansp/xuong-phim.git`

---

## 1. Cài công cụ

Chạy trong PowerShell. Thêm `--accept-source-agreements --accept-package-agreements` vào mỗi lệnh `winget`. Công cụ nào đã có thì bỏ qua.

| Công cụ | Lệnh cài | Mức |
|---|---|---|
| Git for Windows (kèm Git Bash và trình đăng nhập GitHub) | `winget install --id Git.Git -e` | bắt buộc |
| Node.js LTS (≥ 20) | `winget install --id OpenJS.NodeJS.LTS -e` | bắt buộc |
| uv (tự quản Python 3.12 — **không gọi `python` trực tiếp**, luôn `uv run`) | `winget install --id astral-sh.uv -e` | bắt buộc |
| ffmpeg + ffprobe | `winget install --id Gyan.FFmpeg -e` | bắt buộc |
| yt-dlp (tải video mẫu) | `uv tool install yt-dlp` (sau khi có uv) | nên có |
| GitHub CLI | `winget install --id GitHub.cli -e` | tùy chọn |
| Blender 4.5 LTS (cảnh 3D, đang thử từ 2026-12-23) | `winget install --id BlenderFoundation.Blender.LTS.4.5 -e` | tùy chọn |

**Trong Cursor** (chủ kênh tự cài và đăng nhập):
- **Claude Code**: extension `anthropic.claude-code`, đăng nhập tài khoản Claude. Ứng dụng xưởng tự tìm `claude.exe` trong thư mục extension, nên không cần `claude` có sẵn trên PATH.
- **ChatGPT**: extension `openai.chatgpt`, đăng nhập ChatGPT Plus. Extension này có sẵn `codex.exe`, xưởng dùng để vẽ ảnh và soát bài.
- **Antigravity (`agy`, Gemini)**: **không cài**. Chủ kênh ngừng dùng từ 2026-12-11.

Cài xong mà terminal đang mở chưa thấy lệnh mới (`uv`, `ffmpeg`…) thì có hai cách:
- khởi động lại Cursor;
- hoặc thêm vào PATH của lệnh các thư mục: `%LOCALAPPDATA%\Microsoft\WinGet\Packages\astral-sh.uv_*`, `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg_*\ffmpeg-*\bin`, `%USERPROFILE%\.local\bin`.

Công cụ của xưởng tự tìm các thư mục winget này, nên ứng dụng vẫn chạy được khi chưa khởi động lại.

## 2. Lấy mã nguồn xưởng từ git

**Thư mục chỉ có mỗi file này:** dời file ra ngoài, clone vào, rồi xóa bản tạm (trong kho đã có bản mới nhất của file này).
```bash
mv CAI_DAT_MAY_MOI.md ../CAI_DAT_MAY_MOI.tam.md
git clone https://github.com/hongquansp/xuong-phim.git .
rm ../CAI_DAT_MAY_MOI.tam.md
```
- Kho là kho riêng tư, nên lần clone đầu máy sẽ bật cửa sổ trình duyệt đăng nhập GitHub. Chủ kênh đăng nhập một lần, Git Credential Manager nhớ cho các lần sau.
- **Thư mục đã có `.git`:** chỉ cần `git pull --rebase`.
- Hỏi chủ kênh tên và email dùng cho git, rồi đặt:
  ```bash
  git config user.name "<tên>"
  git config user.email "<email GitHub>"
  ```
  Không tự bịa thông tin này.
- Không cần chỉnh xuống dòng: `.gitattributes` đã ép LF cho mọi file, riêng `.cmd`/`.bat` giữ CRLF.

## 3. Cài thư viện và kiểm máy

Chạy từ thư mục gốc xưởng:
```bash
node _workflows/bin/setup.mjs --install --shortcut   # npm ci cho studio_remotion, tạo .studio/ và projects/, lối tắt "Xưởng Phim" trên màn hình
cd studio_remotion && npx remotion browser ensure && cd ..   # tải sẵn trình duyệt dựng video
node _workflows/bin/studio.mjs syllables --selftest   # bộ đếm âm tiết bản Node phải khớp bản Python (uv tự tải Python 3.12 lần đầu)
node _workflows/bin/studio.mjs projects               # thấy các dự án con
node _workflows/bin/studio.mjs roles                  # bảng vai trò AI → kết nối, không có dòng lỗi
```
- `setup.mjs` phải in **"✓ Đủ công cụ bắt buộc"**.
- Thư viện Python của từng script nằm ngay trong file (khối `# /// script`). `uv run` tự cài ở lần chạy đầu, không cần venv.
- Font chữ dựng video tải từ Google Fonts qua `@remotion/google-fonts`, nên lần dựng đầu cần có mạng.

## 4. Đăng nhập và khóa — chủ kênh làm, Claude không xem

Khóa và mật khẩu **không có trong git**: `.secrets/` và `.env` đã bị loại. Claude **không mở, không đọc, không in** các file này (đã chặn trong `.claude/settings.json`).

1. **Khóa API (ElevenLabs…):**
   - Mở ứng dụng Xưởng Phim (bấm đúp `Xuong-Phim.cmd` → http://localhost:4321), vào mục **Khóa API**, nhập `ELEVENLABS_API_KEY`. Chỉ nhập thêm `OPENAI_API_KEY`, `GEMINI_API_KEY`, `ANTHROPIC_API_KEY` khi muốn bật kết nối API chính thức.
   - Kho khóa `.secrets/vault.json` được mã hóa DPAPI theo tài khoản Windows, nên **không chép từ máy cũ sang được**: phải nhập lại.
   - Máy cũ có dùng `.env` thì chủ kênh tự chép thủ công bằng USB, không qua git, không qua chat.
2. **Số liệu YouTube** (`pipelines/yt_analytics.py`):
   - Chép `.secrets/youtube/client_secret.json` từ máy cũ bằng USB, hoặc tải lại từ Google Cloud Console (OAuth client kiểu "Desktop app").
   - Chạy cho từng kênh: `uv run pipelines/yt_analytics.py --project <mã_dự_án> auth`. Lệnh mở trình duyệt; chủ kênh chọn đúng tài khoản kênh. Mã đăng nhập mới tự lưu ở `.secrets/projects/<mã>/youtube/token.json`.
   - Kiểm: `uv run pipelines/yt_analytics.py --project <mã> status`.
3. **ElevenCreative MCP** (tùy chọn — làm giọng, tiếng động, nhạc qua ElevenLabs bằng đăng nhập, không cần khóa):
   - Thêm máy chủ: `claude mcp add --transport http elevencreative https://api.elevenlabs.io/v1/mcp-creative`. Phạm vi mặc định `local`, chỉ máy và dự án này.
   - Chủ kênh vào `/mcp` → elevencreative → Authenticate.
4. **Codex:** đăng nhập ChatGPT trong extension là đủ. Thử: `node _workflows/bin/codex_text.mjs --help`.

## 5. Media — không có trong git

Video, giọng, nhạc, ảnh dựng (`projects/*/episodes/*/assets/`, `renders/`, `raw_ref/`) và trạng thái chạy `.studio/` không đi theo git. Riêng thư mục script công cụ của từng tập (`assets/_cong_cu/`: dựng storyboard, cắt ghép…) **có** trong git, trừ file `.log`.
- Muốn làm tiếp tập cũ trên máy mới: chép riêng các thư mục `assets/` và `renders/` của tập đó (ổ ngoài, Google Drive…) vào đúng chỗ.
- `.studio/` không cần chép. Nó chứa dự án đang chọn, việc nền, lượt dùng (`history.jsonl`) và bộ nhớ đệm số liệu; mỗi máy tự có. Hạn mức trong `studio.mjs usage` vì thế cũng tính riêng từng máy.
- Video mẫu tải về (`raw_ref/`) chỉ để phân tích, xóa khi tập đã đăng (STUDIO_RULES mục 7).

## 6. Quy trình xưởng — đọc ở đâu

Trước khi làm bất cứ việc gì, đọc **`CLAUDE.md`** (vai trò của Claude, lệnh, môi trường) và **`STUDIO_RULES.md`** (luật lõi, thắng mọi file khác). Hướng dẫn cho chủ kênh: **`HUONG_DAN.md`** (từng màn hình của ứng dụng) và **`HUONG_DAN_SU_DUNG.md`** (làm một video từ đầu đến cuối). **`AGENTS.md`** là bản luật cho Codex khi Codex lái xưởng thay Claude. Đổi lệnh hay quy trình thì cập nhật cả file này.

**Ba tầng luật:** Lõi (`STUDIO_RULES.md`) > Kiểu phim (`formats/<id>/rules.md`) > Dự án (`projects/<id>/rules.md`) > brief của tập. Tầng dưới chỉ được thêm hoặc siết luật, không được nới.

**Đường đi của một tập và các chốt duyệt** (chỉ chủ kênh duyệt):

| Bước | Việc | File ra | Chốt |
|---|---|---|---|
| 0 | Brief (`/new-ep`) | `00_input_brief.md` | G0 |
| 1 | Nghiên cứu (`/research`), hoặc bóc DNA video mẫu (`/analyze-sample`) | `01_research_or_dna.md` | G1 |
| 2 | Kịch bản (`/make-script`) | `02_script_voice.md` | G2 — trước khi thu âm |
| 3 | Giọng: ElevenLabs `pipelines/elevenlabs_tts.py` hoặc thu tay → đo `audio_sync.py` | `assets/voice/*`, `audio_timing.json` | — |
| 4 | Storyboard + prompt ảnh (`/build-storyboard`) | `03_storyboard.json`, `03_broll_prompts.md` | G3 — trước khi tốn hạn mức vẽ |
| 5 | Vẽ ảnh (Codex: `codex_image.mjs`) | `assets/broll/*` | — |
| 6 | Dựng (`/render`, Remotion) | `renders/*` | G4 |
| 7 | Gói đăng (`/pack-seo`) | `04_youtube_seo.md` | G5 |
| 8 | Chủ kênh đăng; sau đăng kéo số liệu `yt_analytics.py pull` | `05_metrics.md` | — |

**Skill (quy trình chuẩn từng công đoạn)** trong `_workflows/skills/`. Đọc **toàn bộ** file skill trước khi làm, không làm theo trí nhớ.
- `01_clone_dna_extractor.md`: bóc DNA video mẫu.
- `02_deep_topic_research.md`: nghiên cứu, kiểm chứng số liệu.
- `03_viral_scriptwriter.md`: kịch bản thu âm.
- `04_storyboard_architect.md`: storyboard khớp âm thanh 30 fps.
- `05_remotion_director.md`: dựng bằng Remotion.
- `06_youtube_packaging_seo.md`: tiêu đề, ảnh bìa, mô tả, tags.

**Lệnh gạch chéo** (có sẵn trong `.claude/commands/`):

| Lệnh | Việc |
|---|---|
| `/project`, `/new-project`, `/new-ep` | Chọn dự án, tạo kênh mới (chờ chốt P0), tạo tập mới |
| `/research`, `/analyze-sample` | Nghiên cứu chủ đề, bóc video mẫu |
| `/make-script`, `/build-storyboard`, `/render`, `/pack-seo` | Kịch bản → storyboard → dựng → gói đăng |
| `/roles` | Xem hoặc đổi AI nào làm vai trò nào |
| `/approve` | **Chỉ chủ kênh gõ.** Claude không bao giờ tự chạy |
| `/agy` | Giao việc cho Gemini — hiện không dùng |

**Công cụ dòng lệnh:**
- `node _workflows/bin/studio.mjs help`: kiểm JSON, chốt, chapters, seo-check, đếm âm tiết, chống trùng lời…
- `cd studio_remotion && node scripts/render.mjs <tập> [--stills | --final | --thumbs]`: dựng.
- `pipelines/*.py`: chạy bằng `uv run`, xem `pipelines/README.md`.

**AI nào làm gì (hiện nay):**
- **Claude**: điều phối, nghiên cứu, kịch bản, storyboard, dựng, gói đăng.
- **Codex (ChatGPT Plus)**: vẽ ảnh, soát kịch bản. Luôn chạy chỉ đọc; Claude tự chép ảnh vào `_goc/`.
- **Chưa AI nào xem video hay nghe tiếng được** (trước đây chỉ Gemini làm được việc này). Kiểm bằng khung hình cắt ra, số đo ffmpeg và bản chép lời; phần nghe nhờ chủ kênh.
- Gán chính thức: `studio.config.json` và `project.json → roles`. Xem bằng `studio.mjs roles`.

**Phim làm ngoài xưởng bằng ChatGPT bản chat** (như ep48: phim tranh không lời, 5–10 phút một phim):
- Chủ kênh thả mp4, ảnh bìa và file gói đăng vào thư mục tập.
- Claude kiểm:
  - `ffprobe` (khổ, fps, thời lượng);
  - âm lượng `ebur128` (≈ −14 LUFS);
  - `blackdetect`, `freezedetect`, `silencedetect`;
  - cắt mỗi câu chữ một khung, ghép bảng 3×3 để xem;
  - thu ảnh bìa về 320×180 để xem như trên điện thoại;
  - đối chiếu gói đăng với STUDIO_RULES mục 5 và luật kênh.
- Nên xin ChatGPT xuất kèm file rời (từng bức tranh, bảng thời gian câu chữ, file nhạc) để sửa lẻ được.

## 7. Nguyên tắc làm việc với chủ kênh — lưu vào bộ nhớ Claude của máy mới

Máy mới chưa có bộ nhớ của Claude. Hãy lưu các điều dưới đây vào bộ nhớ (mỗi điều một ghi nhớ, kèm lý do):

1. **Chỉ viết tiếng Việt** với chủ kênh. Tên file, lệnh, G0–G5 giữ nguyên nhưng giải thích bằng tiếng Việt.
2. **Chốt duyệt là chữ ký của chủ kênh:**
   - Mặc định Claude không tự đặt `approved` (ngoại lệ ở dòng "ủy quyền" bên dưới). Claude không bao giờ chạy `/approve`, không gọi `gates.mjs decide`, không bấm thử nút duyệt hay trả về, kể cả trên dự án thử.
   - Muốn chủ kênh duyệt thì hỏi **từng chốt một, nêu tên chốt và tên file**, thành một đoạn riêng ở cuối tin nhắn.
   - Chủ kênh trả lời duyệt bằng lời thì ghi **nguyên văn** câu trả lời (kèm câu hỏi) vào `gate_notes` và nhật ký `STATUS.md`.
   - Câu hỏi chọn phương án mà chủ kênh chỉ trả lời "ok" → lấy phương án Claude đã đề xuất, và nói rõ đã lấy phương án nào.
   - **Chủ kênh nói rõ cho AI tự duyệt một tập** (từ 2026-12-23): làm theo `STUDIO_RULES.md` mục 4.2. Ghi `approved_by: "Claude (chủ kênh ủy quyền)"`, không ghi "Chủ kênh"; kiểm đủ như khi trình; một AI khác soát ở G2 và G4; báo một lần ở cuối. Chỉ áp cho tập được nêu, không gồm P0, sửa luật hay đăng video.
3. **Khi được giao làm trọn một tập:** làm liền một mạch tới chốt kế tiếp, **báo một lần ở cuối**. Gặp trở ngại làm chậm hàng giờ (hết hạn mức ảnh…) thì báo ngay, kèm cách khác nhanh hơn.
4. **Trước khi dựng lại storyboard đã duyệt:** xem `studio.mjs gate <tập>`, `.studio/jobs/` và nhật ký. Chủ kênh có thể vừa duyệt trong ứng dụng; dựng lại sẽ xóa chữ ký của họ.
5. **Không dùng Gemini (`agy`)** (chủ kênh, 2026-12-11). Dùng Claude hoặc ChatGPT (Codex).
6. **Tư duy như YouTuber chuyên nghiệp:** mỗi video có một khoảnh khắc mạnh nhất; dám đổi cách kể (góc nhìn, thời gian, mượn hình thức khác), không chỉ đổi chủ đề. Chủ kênh cần **hiểu ngay**: một sự kiện, nói rõ ai, ở đâu, chuyện gì, giải thích bằng hình.
7. **Vệ sinh ngữ cảnh:** không mở file media (đã chặn trong `.claude/settings.json`). Muốn biết về video thì dùng `ffprobe` hoặc cắt khung PNG bằng ffmpeg rồi xem ảnh.
8. **`STATUS.md` hai cấp** (xưởng và từng dự án) luôn đúng sự thật. Việc nào Claude làm thì Claude ghi; nhật ký mới nhất ở trên.
9. Không tự sửa `STUDIO_RULES.md`, `formats/*/rules.md`, `projects/*/rules.md`. Đề xuất trong nhật ký và chờ chủ kênh quyết.

## 8. Kinh nghiệm kỹ thuật đã học

- **ffmpeg `drawtext` lỗi font trên Windows** (Fontconfig, thoát giữa chừng): không chèn chữ bằng ffmpeg. Chữ đưa vào Remotion.
- **Giọng ElevenLabs đọc sai một chữ:** không sửa kịch bản đã duyệt.
  - Dùng `--replace "chữ=chữ đọc"` của `elevenlabs_tts.py`, thêm dấu phẩy nếu cần; chữ cái đứng một mình thì viết "A.".
  - Thử vài `seed`.
  - Kiểm bằng Whisper, so với một bản cố ý đọc sai để đối chứng, chạy trên câu tách riêng. Whisper tự sửa chính tả theo ngữ cảnh nên chép lời tự do không đủ tin.
- **Dựng lại storyboard sau G3:** dùng script dựng có giữ chốt (mẫu `projects/meo_ham_hoc/episodes/ep37_b52_12_ngay_dem/assets/_cong_cu/sb37.mjs`: giữ chốt đã duyệt, trừ khi đặt `LAI_REVIEW=1`), xem lại chốt sau mỗi lần dựng.
- **Vẽ ảnh bằng Codex:**
  - Ảnh ra ở `%USERPROFILE%\.codex\generated_images\<phiên>\`. `codex_image.mjs` tự chép sang tập.
  - Luôn kèm `-i` ảnh tham chiếu nhân vật/phong cách đã duyệt.
  - Prompt nhắc điều cấm: không chữ, không máu, không người thật, không logo.
- **Ảnh bìa:** Shorts khổ dọc 1080×1920, video dài 1280×720 trở lên, ≤ 2 MB. Chữ tiếng Việt chèn bằng phần mềm (`render.mjs --thumbs`), không để AI vẽ chữ (dễ sai dấu).
- **Số liệu YouTube:** API trễ khoảng 1 giờ, Analytics trễ 1–3 ngày. Lượt hiển thị và tỷ lệ nhấp chỉ xem được trong YouTube Studio; chủ kênh chụp màn hình gửi.

## 9. Quy trình git dùng chung cho cả xưởng

Một kho **riêng tư** trên GitHub, một nhánh `main`, một người dùng trên nhiều máy.

1. **Đầu phiên làm việc:**
   - `git status`. Còn thay đổi chưa lưu từ lần trước thì lưu (commit) trước.
   - Rồi `git pull --rebase`.
2. **Xong một việc trọn vẹn** (một bước của tập tới chốt, một lần sửa công cụ, một báo cáo):
   ```bash
   git add -A
   git status          # soát: không media, không .secrets/.env, không file > 50 MB
   git commit -m "<mã tập hoặc khu vực>: <việc đã làm, tiếng Việt>"
   git push
   ```
   Lời commit kết bằng dòng ghi công AI theo nhắc của hệ thống (nếu có).
3. **Đổi máy:** máy cũ phải `push` xong thì máy mới mới `pull`. **Không làm cùng một tập trên hai máy cùng lúc.**
4. **Xung đột khi pull:**
   - Nhật ký `STATUS.md`: giữ cả hai dòng, xếp mới nhất lên trên.
   - Bảng tập: lấy trạng thái có ngày mới hơn.
   - **Trường chốt duyệt** (`gate_status`, `approved_by`…): không tự chọn `approved`. Giữ bản an toàn hơn (`review`) và hỏi chủ kênh.
5. **Cấm:** `git push --force`; `git reset --hard` hay viết lại lịch sử trên `main`; commit file bí mật (`.secrets/`, `.env`, khóa, token) hoặc media. `.gitignore` đã chặn sẵn; vẫn soát `git status` trước mỗi lần commit.
6. **Media sao lưu ngoài git** (mục 5). GitHub chặn file > 100 MB, và kho git không phải chỗ cho video.
7. **Cập nhật file này** khi xưởng đổi công cụ, lệnh hay cách đăng nhập. Ghi ngày ở đầu file.

## 10. Kiểm cuối và báo cáo

Báo chủ kênh **một lần**, bằng tiếng Việt, dạng bảng:

| Mục | Kết quả |
|---|---|
| Công cụ (mục 1): Git, Node, uv, ffmpeg, yt-dlp | ✓ / ✗ + phiên bản |
| Mã nguồn (mục 2): `git log -1` khớp kho, `git status` sạch | ✓ / ✗ |
| `setup.mjs`: "Đủ công cụ bắt buộc"; `syllables --selftest`; `roles` | ✓ / ✗ |
| Claude Code, Codex (ChatGPT) đăng nhập | ✓ / chờ chủ kênh |
| Khóa ElevenLabs trong ứng dụng | ✓ / chờ chủ kênh |
| Số liệu YouTube: `yt_analytics.py status` từng kênh | ✓ / chờ chủ kênh |
| ElevenCreative MCP | ✓ / bỏ qua / chờ đăng nhập |
| Media tập cũ | đã chép / không cần |
| Bộ nhớ Claude (mục 7) | đã lưu |
| Ứng dụng Xưởng Phim mở được ở http://localhost:4321 | ✓ / ✗ |

Mục nào ✗: ghi lỗi nguyên văn và cách sửa đề xuất. Ghi một dòng nhật ký vào `STATUS.md` của xưởng: `- <ngày> · Claude · Cài xưởng trên máy mới: …`, rồi commit và push theo mục 9.

## 11. Phát hành bản chia sẻ (chỉ xưởng gốc)

Người khác clone **kho chia sẻ** về làm kênh riêng của họ. Kho này chỉ có lõi: quy trình, skill, công cụ, ứng dụng, không có kênh, tập, số liệu hay khóa nào. Nó khác hẳn kho riêng ở đầu file.

- **Kho chia sẻ:** `https://github.com/hongquansp/xuong-phim-mau.git` (công khai — ai có link cũng clone được)
- **Thư mục trên máy:** `dist/kho-chia-se/`. `dist/` nằm ngoài git của kho riêng. Máy mới thì clone kho chia sẻ vào đúng chỗ này, rồi đặt `git config user.name "Xưởng Phim"` và `git config user.email "hongquansp@users.noreply.github.com"` để không lộ email cá nhân.
- **Trang đầu cho người nhận:** `_workflows/templates/studio/README.md`. Công cụ đóng gói chép file này thành `README.md`.
- **Cho người dùng Codex:** `AGENTS.md` và `HUONG_DAN_SU_DUNG.md` ở gốc kho riêng, công cụ đóng gói chép sang (thiếu thì dừng).
- **Phân vai của gói** (`RELEASE_ROLES`, mục 2b của `build_release.mjs`): trong gói, nghiên cứu, prompt ảnh và SEO giao Claude Code; soát kịch bản và vẽ ảnh giao Codex (ChatGPT Plus). Người nhận không cần gói Gemini. Chỉ `phan_tich_mau` và `kiem_ban_dung` còn để agy, vì phải xem video và nghe tiếng. `studio.config.json` của xưởng gốc không đổi.

**Mỗi lần phát hành:**
1. Tăng `version` trong `_workflows/app/app.json` (và số ở dòng đầu `HUONG_DAN.md`).
2. `node _workflows/bin/build_release.mjs`. Lệnh phải qua đủ các bước kiểm:
   - `lint-core` sạch; còn tên kênh thì sửa thành ghi chú chung, hoặc thêm `lint-core: cho phép` vào dòng `.md` muốn bỏ khỏi bản chia sẻ;
   - JSON đạt schema;
   - gói tự kiểm bằng mã trong gói: cấu hình đạt schema, phân vai hợp lệ;
   - không còn dấu vân tay kênh.
3. Chép sang kho chia sẻ, giữ `.git` và giữ `STATUS.md` của lần đầu để người dùng `git pull` không bị xung đột (robocopy trả mã 0–7 là thành công):
   ```powershell
   robocopy dist\xuong-phim-<phiên bản> dist\kho-chia-se /MIR /XD .git /XF STATUS.md
   ```
4. `cd dist/kho-chia-se`, rồi `git add -A`, `git commit -m "Xưởng Phim <phiên bản>"`, `git push`.
5. Thử nhanh trên bản vừa đóng gói (thư mục tạm): `setup.mjs --install`, `studio.mjs projects`, `studio.mjs roles`, `syllables --selftest`, mở ứng dụng.
