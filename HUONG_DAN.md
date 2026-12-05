# Hướng dẫn dùng ứng dụng Xưởng Phim (bản dùng thử 0.1.0)

Xưởng Phim là bảng điều khiển chạy trên máy của bạn, dùng để làm video YouTube theo quy trình bán tự động. AI làm bản nháp và các việc cơ học. **Bạn duyệt ở mọi chốt.** Ứng dụng đọc và ghi đúng các file của xưởng (`projects/`, `STATUS.md`…), nên vẫn dùng song song được với Claude Code và các lệnh `/research`, `/approve`… như trước.

## 1. Mở ứng dụng

- Bấm đúp **`Xuong-Phim.cmd`** ở thư mục xưởng. Trình duyệt sẽ mở `http://localhost:4321`.
  - Muốn tắt, đóng cửa sổ đen. Việc nền đang chạy (dựng video, Claude Code) vẫn chạy tiếp.
- Hoặc gõ lệnh `node _workflows/app/server.mjs --open`. Lệnh cũ `node _workflows/bin/dashboard.mjs` nay cũng mở ứng dụng này.
- Muốn có lối tắt trên màn hình, chạy `node _workflows/bin/setup.mjs --shortcut`.

Ứng dụng chỉ nghe trong máy (127.0.0.1); máy khác trong mạng không vào được.

## 2. Lần đầu

1. **Kiểm tra máy:** trang *Kiểm tra máy*, hoặc lệnh `node _workflows/bin/setup.mjs`.
   - Bắt buộc phải có: Node.js, Git Bash, uv, ffmpeg và thư viện dựng.
   - Nên có Claude Code. Antigravity (agy) và Codex là tùy chọn.
   - Còn thiếu thư viện dựng thì chạy `node _workflows/bin/setup.mjs --install`.
2. **Khóa API** (chỉ khi dùng API chính thức): trang *Khóa API*. Dán khóa Gemini, OpenAI, Anthropic hoặc ElevenLabs của chính bạn.
   - Khóa được mã hóa bằng tài khoản Windows và lưu ở `.secrets/vault.json`.
   - Ứng dụng không bao giờ hiển thị lại khóa.
3. **Vai trò AI:** trang *Vai trò AI* → *Kết nối*.
   - Bấm *Kiểm tra* để thử khóa và lấy danh sách model. Chọn model, tích *bật*, rồi *Lưu*.
   - Sau đó gán kết nối cho từng vai trò (nghiên cứu, biên kịch, tạo ảnh…), có kết nối chính và kết nối dự phòng.

## 3. Tạo dự án (một kênh)

Vào *Tạo dự án*. Trình hướng dẫn có 10 bước: tên, kênh, kiểu phim, phong cách hình, nhân vật, giọng, video mẫu, vai trò AI, YouTube, luật riêng.
- Mỗi ô có giải thích và gợi ý. Bấm vào một **ví dụ** là ô được điền sẵn.
- Bản nháp tự lưu trên trình duyệt.
- Ô chưa nghĩ ra thì ghi `[ĐIỀN]` để điền sau.

Tạo xong, xem lại tab **Hồ sơ kênh** rồi bấm **Duyệt P0**. Chưa duyệt P0 thì chưa tạo tập được.

## 4. Làm một tập

Trang dự án → **Tạo tập** (ghi tên tạm, mã tập tự gợi ý). Trang của tập liệt kê các bước theo kiểu phim. Mỗi bước có nút chạy và nút duyệt:

| Bước | Bạn làm | Chốt |
|---|---|---|
| Brief | *Sửa brief*: chủ đề, từ khóa, chế độ A (học video mẫu) hoặc B (chủ đề gốc) | **G0** |
| Nghiên cứu / DNA | 🤖 *Chạy nghiên cứu* hoặc *Bóc DNA video mẫu*, rồi đọc hồ sơ | **G1** |
| Kịch bản | 🤖 *Viết kịch bản* (AI soát trước), rồi đọc kịch bản | **G2**: trước khi thu âm |
| Giọng | ⚙️ *Tạo giọng TTS + đồng bộ*, hoặc tự thu vào `assets/voice/` rồi *Đồng bộ âm thanh* | — |
| Storyboard | 🤖 *Dựng storyboard* | **G3**: trước khi tốn hạn mức ảnh |
| Ảnh / clip | 🤖 *Nhờ Claude Code tạo ảnh*, hoặc tự tạo theo `03_broll_prompts.md` | — |
| Dựng | ⚙️ *Ảnh kiểm*, *Bản nháp*: xem video ngay trong ứng dụng. 🤖 *Bản cuối + master* | **G4** |
| SEO | 🤖 *Làm gói SEO*: chọn tiêu đề và thumbnail khi duyệt | **G5** |
| Đăng | Bạn tự upload và lên lịch | — |

- **🤖 = Claude Code chạy nền.** Nó chạy đúng lệnh của xưởng và dùng gói Claude của bạn. Nó tự giao việc cho kết nối đã gán (Antigravity, API…), kiểm kết quả, cập nhật `STATUS.md`, và **dừng ở chốt duyệt**. Nhật ký xem ở *Việc nền*. Thao tác nào bị chặn quyền thì mở Claude Code và gõ lệnh tương ứng (ví dụ `/research ep01_…`).
- **⚙️ = việc cơ học**, không cần AI: dựng Remotion, giọng ElevenLabs, đồng bộ âm thanh.
- **Duyệt / Trả về:** nút trên từng bước. Trả về thì phải ghi lý do để agent biết sửa gì.
  - Nếu sửa một file đã duyệt, file đó và các chốt phía sau tự về *chờ duyệt*.
  - Ứng dụng kiểm như lệnh `/approve`: storyboard phải đạt kiểm tra, gói SEO phải đạt `seo-check`.
- **Nhờ Claude Code…** (đầu trang tập): giao việc tự do cho tập này, ví dụ "sửa câu hook B01 cho mạnh hơn".

## 5. Kết nối API chính thức (cho người dùng khác, hoặc khi hết hạn mức gói)

Có sẵn 3 kết nối, mặc định đang tắt: **Gemini API**, **OpenAI API**, **Anthropic API**.
- Khi một vai trò gán cho kết nối API, model làm việc như một agent nhỏ: đọc file của xưởng, **chỉ ghi** vào thư mục tập, `research/` của dự án và `templates_dna/`.
- Nó không sửa được `STATUS.md`, luật, `project.json`, và không đặt được *approved*.
- Tiền tính theo tài khoản API của bạn, khác với gói thuê bao Claude, Gemini hay ChatGPT.
- Xem lượt dùng ở cuối trang *Vai trò AI*.

## 6. Gói phát hành

`node _workflows/bin/build_release.mjs [--protect]` tạo `dist/xuong-phim-<phiên bản>/` và file `.zip`.
- Gói chỉ có lõi xưởng: không dự án, không media, không khóa, không lịch sử.
- Trước khi nén, lệnh tự dò xem còn sót dữ liệu kênh không.
- `--protect` rút gọn mã Node để khó đọc. Skill, luật và mã dựng vẫn là văn bản vì AI phải đọc được. Muốn bảo vệ thật thì phải đặt lõi trên máy chủ.

## 7. Khi gặp lỗi

| Hiện tượng | Cách xử lý |
|---|---|
| Trang báo "Mất kết nối" | Cửa sổ đen đã đóng. Bấm đúp `Xuong-Phim.cmd` lại |
| "Thiếu mã phiên — tải lại trang" | Ứng dụng vừa khởi động lại. Bấm F5 |
| Nút 🤖 báo không tìm thấy Claude Code | Cài Claude Code, hoặc đặt biến `STUDIO_CLAUDE_BIN` trỏ tới `claude.exe` |
| Việc nền lỗi "bị chặn quyền" | Thêm quyền ở `studio.config.json → connections.claude_code.headless.allowed_tools`, hoặc chạy lệnh trong Claude Code |
| Kết nối API báo 429 | Hết hạn mức. Vai trò tự chuyển sang kết nối dự phòng nếu đã gán |
