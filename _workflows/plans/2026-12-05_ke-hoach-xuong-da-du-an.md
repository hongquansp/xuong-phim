---
file: ke-hoach-xuong-da-du-an
status: approved          # review | approved | changes_requested — chỉ chủ kênh duyệt
author: Claude
created: 2026-12-05
approved_by: Chủ kênh
approved_at: 2026-12-05
notes: "Chủ kênh duyệt bằng lời 2026-12-05 (Claude ghi): 'Duyệt hết theo đề xuất · ep01_mui_mua xoá đi nhé · Dự án thử thứ hai thì sau tôi tự quyết. Có thể sau build ra tool thì tôi qua tool làm nhiều hơn' → D4 đổi thành XÓA ep01_mui_mua; D6 hoãn, chủ kênh tự quyết."
---

# Kế hoạch: Xưởng phim đa dự án → tool

> **Đã duyệt 2026-12-05** (xem `notes` ở đầu file). Thực hiện: việc T-024 trong `STATUS.md`. Đoạn dưới giữ nguyên văn bản đã duyệt. Các điểm cần bạn quyết nằm ở **mục 10**. Bạn duyệt cả bản, duyệt từng điểm, hoặc ghi ý kiến vào `notes` ở đầu file.

## 0. Tóm tắt

Xưởng sẽ chia làm **3 tầng**:
- **Lõi:** quy trình, chốt duyệt, skill, công cụ dựng. Dùng chung.
- **Kiểu phim:** Short giải thích, video dài, phim truyện.
- **Dự án con:** mỗi kênh một thư mục, chứa hồ sơ kênh, nhân vật, giọng và các tập.

Thêm một lớp **vai trò AI**: người dùng tự kết nối các model AI rồi gán model cho từng vai trò, thay cho việc ghi cứng "bước này giao `agy`".

Giai đoạn 1 chuyển Mèo Ham Học vào cấu trúc mới mà **không đổi cách bạn ra lệnh** (`/render ep08…` vẫn chạy như cũ). Giai đoạn 2–4 thêm trình hướng dẫn tạo dự án, lớp vai trò AI và kiểu phim truyện. Việc đóng gói thành tool để bán (giai đoạn 5) **chưa làm bây giờ**, nhưng mọi ranh giới đặt ra từ giờ đều nhằm sau này tách được lõi thành thư viện riêng mà không phải làm lại.

## 1. Mục tiêu và phạm vi

| Làm trong kế hoạch này | Chưa làm (giai đoạn 5, khi quyết định bán) |
|---|---|
| Tách lõi, kiểu phim và dự án con trong chính thư mục này | Ứng dụng có giao diện cho người ngoài dùng |
| Chuyển Mèo Ham Học sang cấu trúc mới, giữ nguyên các tập cũ | Đóng gói hoặc làm rối mã lõi, đặt máy chủ |
| Hồ sơ dự án có schema; trình hướng dẫn tạo dự án có gợi ý và ví dụ | Kết nối AI qua API chính thức bằng khóa của người dùng |
| Lớp vai trò AI: gán model cho từng vai trò, có model dự phòng | Thanh toán, giấy phép, điều khoản sử dụng |
| Kiểu phim truyện ngắn: làm thử 1 tập | Dựng 3D (tính riêng khi có dự án cần) |

## 2. Hiện trạng (rà mã ngày 2026-12-05)

| Thành phần | Chung / riêng | Ghi chú |
|---|---|---|
| 6 skill `_workflows/skills/` (823 dòng) | **Chung** | Chỉ skill 04 có một dòng gợi ý khuôn `battle_map` cho đề tài quân sự. Đó là mô tả khuôn dựng, không phải dữ liệu kênh |
| 3 schema, `studio.mjs` (10 lệnh), `agy_run.sh`, `dashboard.mjs` | **Chung** | Nhưng ghi cứng đường dẫn `STATUS.md`, `episodes/` |
| 4 script Python `pipelines/` | **Chung** | `yt_analytics.py` gắn với **một** kênh: một khóa đăng nhập, một thư mục số liệu |
| Remotion: 12 khuôn dựng, `theme.ts` | **Chung** | Chỉ có **một** theme (font Be Vietnam Pro, màu cố định) cho mọi kênh |
| 9 lệnh `.claude/commands/` | **Chung** | Ghi cứng đường dẫn nhiều nhất: `analyze-sample` 17 chỗ, `build-storyboard` 16 chỗ |
| `PROJECT_RULES.md` | **Trộn** | Mục 1 (thông tin kênh) và 6.1 (3 giây đầu, rút ra từ Mèo Ham Học) là riêng; các mục còn lại là chung |
| `STATUS.md` | **Trộn** | Việc của xưởng (T-002–T-005, T-012, T-015, T-016, T-022) nằm chung với việc của kênh |
| `templates_dna/` | **Trộn** | 2 DNA và khảo sát giờ đăng là chung; kinh thánh nhân vật `char_lichsu_dong_ho_2d` và khảo sát Ricks Clips là riêng Mèo Ham Học |
| `episodes/` (3,7 GB) | **Riêng** | **Đang trộn 2 kênh:** `ep01_mui_mua` là video khoa học, nằm cùng 8 tập lịch sử |
| Brief từng tập | **Riêng** | Lặp lại thông tin cấp kênh ở mỗi tập: giọng (`tts_voice_id`, `tts_model`), `char_ref`, `dna_ref`, `speech_rate_sps` |

**Khối lượng cần sửa:**
- 17 file ghi cứng đường dẫn (danh sách ở phụ lục A);
- 21 file JSON trỏ tới schema bằng đường dẫn tương đối (`../../_workflows/schemas/…`), sẽ sai khi các tập chuyển xuống sâu thêm một cấp;
- 40 file trong các tập trỏ tới `templates_dna/`.

Tất cả đều sửa bằng script, rồi kiểm lại tự động.

## 3. Kiến trúc đích

### 3.1. Ba tầng và thứ tự ưu tiên luật

| Tầng | Chứa gì | Ai sửa |
|---|---|---|
| **Lõi** | Quy trình, chốt G0–G5, skill, schema, công cụ, khuôn dựng, **luật tuân thủ** | Chỉ người làm xưởng (bạn và Claude) |
| **Kiểu phim** | Các bước riêng của từng kiểu phim, thông số kỹ thuật (tỉ lệ, thời lượng), luật riêng của kiểu (vd 3 giây đầu cho Short), khuôn tập | Người làm xưởng |
| **Dự án con** | Hồ sơ kênh, phong cách, nhân vật, giọng, luật riêng, cách gán vai trò AI, các tập, bảng tiến độ | Người dùng, qua trình hướng dẫn |

**Thứ tự ưu tiên khi luật mâu thuẫn:** Lõi > Kiểu phim > Dự án > Brief từng tập. Dự án và brief **chỉ được thêm hoặc siết luật, không được nới**. Ví dụ:
- Một dự án không thể tắt chốt duyệt hay luật cấm chép lời video mẫu.
- Một dự án có thể thêm luật "không nói về chính trị đương đại".

### 3.2. Nguyên tắc ranh giới

Đây là điều kiện để sau này tách lõi thành thư viện riêng tư:

1. **Lõi không chứa dữ liệu kênh.** Không có tên kênh, tên nhân vật, mã giọng hay khóa API trong lõi. Lệnh mới `studio.mjs lint-core` sẽ dò và báo lỗi nếu có.
2. **Dự án con chỉ chứa dữ liệu** (JSON, Markdown, ảnh), không chứa code. Người dùng tự sửa thoải mái mà không làm hỏng xưởng.
3. **Mọi đường dẫn đi qua một module phân giải duy nhất** (`_workflows/lib/paths.mjs`, kèm bản Python `pipelines/studio_paths.py`). Không file nào tự ghép `episodes/` nữa.
4. **Mọi thứ người dùng điền đều có schema**, kèm `description` (giải thích) và `examples` (ví dụ). Cùng một schema vừa dùng để kiểm lỗi, vừa làm nội dung cho trình hướng dẫn, cả bản chat bây giờ lẫn bản giao diện sau này.
5. **Luật tuân thủ nằm trong lõi**: chốt duyệt của người, kiểm trùng lời thoại video mẫu, cấm vẽ người thật hay thương hiệu, khai báo nội dung AI, nguồn số liệu.

### 3.3. Chọn dự án khi ra lệnh

- **Mã tập (`ep_id`) là duy nhất trong cả xưởng.** `/new-ep` kiểm trùng. Mỗi dự án tự đánh số từ ep01; tên tập khác nhau nên không đụng nhau.
- Nhờ đó, các lệnh của một tập **giữ nguyên cách gõ**: `/render ep08_…`, `/approve ep08_… G3`. Xưởng tự tìm tập nằm trong dự án nào.
- Các lệnh cấp dự án như `/new-ep` dùng **dự án đang chọn** (`/project <id>`, lưu trong `.studio/current_project`), hoặc ghi rõ `--project <id>`.

## 4. Sơ đồ thư mục đích

```
YouTube_Project/
├─ CLAUDE.md · GEMINI.md        trỏ tới STUDIO_RULES.md + luật của dự án đang làm
├─ STUDIO_RULES.md              (đổi tên từ PROJECT_RULES.md — chỉ còn phần chung, xem mục 9)
├─ STATUS.md                    bảng xưởng: việc chung + bảng các dự án + nhật ký chung
├─ studio.config.json           kết nối AI (không chứa khóa) + gán vai trò mặc định — giai đoạn 3
├─ _workflows/                  LÕI: skills/ schemas/ bin/ lib/ plans/
├─ formats/                     KIỂU PHIM — giai đoạn 2
│  ├─ short_giai_thich/         format.json · rules.md (mục 6.1 hiện nay) · episode_template/
│  ├─ video_dai/
│  └─ phim_truyen/              giai đoạn 4
├─ templates_dna/               THƯ VIỆN DNA CHUNG (giữ tên cũ để đỡ xáo trộn)
├─ pipelines/ · studio_remotion/  LÕI (code)
├─ projects/
│  ├─ _template/                khuôn dự án: mỗi file có HƯỚNG DẪN · GỢI Ý · VÍ DỤ
│  ├─ meo_ham_hoc/
│  │  ├─ project.json           hồ sơ dự án (thay mục 1 PROJECT_RULES)
│  │  ├─ rules.md               luật riêng (chỉ thêm/siết)
│  │  ├─ STATUS.md              bảng tiến độ các tập của kênh
│  │  ├─ characters/            char_lichsu_dong_ho_2d.md + bộ ảnh R1/R2/R3
│  │  ├─ research/              khảo sát Ricks Clips
│  │  └─ episodes/              ep02 … ep09
│  └─ khoa_hoc_ky_thuat/        nếu chọn D4a: ep01_mui_mua
├─ .studio/                     running/ · history.jsonl · current_project · analytics/<dự án>/
└─ .secrets/                    projects/<dự án>/youtube/token.json (mỗi kênh một khóa đăng nhập)
```

## 5. Hồ sơ dự án — `project.json`

Hồ sơ này thay cho mục 1 của `PROJECT_RULES.md` và các trường cấp kênh đang lặp lại trong từng brief. Brief vẫn ghi đè được cho riêng tập đó. Dưới đây là **bản của Mèo Ham Học**, điền bằng những gì đã có thật. Ô nào chưa có vẫn để `[ĐIỀN]`, Claude không tự bịa.

```json
{
  "$schema": "../../_workflows/schemas/project.schema.json",
  "project_id": "meo_ham_hoc",
  "name": "Mèo Ham Học",
  "status": "active",
  "channel": {
    "niche": "Lịch sử Việt Nam kể qua nhân vật 2D",
    "language": "vi",
    "audience": "[ĐIỀN]",
    "tone": "[ĐIỀN]",
    "address": "[ĐIỀN — vd: mình / bạn]",
    "cta": "[ĐIỀN]",
    "schedule": "[ĐIỀN] — các tập gần đây đăng khoảng 18:00–19:00"
  },
  "formats": ["short_giai_thich", "video_dai"],
  "style": {
    "visual": "2D phẳng",
    "style_anchor": "lấy từ characters/char_lichsu_dong_ho_2d.md",
    "theme": "default"
  },
  "characters": ["characters/char_lichsu_dong_ho_2d.md"],
  "voice": {
    "provider": "elevenlabs",
    "voice_id": "K7ewtjKRNtwwt3lKQ6M0",
    "voice_name": "Tony Hoang",
    "model": "eleven_v4",
    "speech_rate_sps": 3.84
  },
  "dna_default": "templates_dna/dna_kechuyen_nghichly_nhanvat_short.json",
  "youtube": { "analytics": true },
  "roles": {}
}
```

- `theme` trỏ tới bộ màu và font cho Remotion. `default` cho ra **đúng** hình như hiện nay, nên các tập cũ dựng lại không đổi.
- `roles` để trống nghĩa là dùng cách gán mặc định của xưởng (mục 7).
- Trước khi làm tập đầu tiên, hồ sơ dự án qua một chốt duyệt mới, **P0 — Hồ sơ dự án**. Chốt này chỉ chủ kênh duyệt, giống G0.

## 6. Trình hướng dẫn tạo dự án

- **Giai đoạn 2:** chạy dưới dạng lệnh `/new-project <id> [tên]`. Claude hỏi lần lượt từng bước bên dưới, kèm gợi ý và ví dụ, rồi `studio.mjs new-project` dựng thư mục từ `projects/_template/`.
- **Giai đoạn 5:** giao diện tool đọc **cùng nội dung đó** từ schema. Không phải viết lại hướng dẫn.

| # | Bước | Người dùng điền | Gợi ý tool đưa ra | Ví dụ (Mèo Ham Học) | Bắt buộc |
|---|---|---|---|---|---|
| 1 | Định danh | Mã dự án, tên hiển thị | Mã viết thường, không dấu, gạch dưới | `meo_ham_hoc` · "Mèo Ham Học" | Có |
| 2 | Kênh | Ngách, khán giả, giọng điệu, xưng hô, CTA, lịch đăng | AI nháp sẵn từ một câu mô tả ý tưởng; người dùng sửa | Lịch sử Việt Nam qua nhân vật 2D | Có |
| 3 | Kiểu phim | Chọn một hoặc vài kiểu | Mô tả mỗi kiểu hợp với nội dung nào, thời lượng, khối lượng duyệt | Short giải thích + Video dài | Có |
| 4 | Phong cách hình | 2D / 3D / ảnh thật…, `style_anchor`, ảnh tham chiếu, theme dựng | Thư viện phong cách mẫu; cảnh báo: phong cách 3D khó giữ nhân vật nhất quán | 2D phẳng, bảng vai R1/R2 | Có |
| 5 | Nhân vật | Kinh thánh nhân vật + bảng vai | Khuôn kinh thánh nhân vật; luật cấm giống người thật hay nhân vật có bản quyền | `char_lichsu_dong_ho_2d` | Tùy |
| 6 | Giọng & âm thanh | Nhà cung cấp TTS, giọng, model, tốc độ đọc; kiểu nhạc nền | Nghe thử; đo tốc độ đọc sau tập đầu | ElevenLabs · Tony Hoang · eleven_v4 · 3,84 âm tiết/giây | Có |
| 7 | Học từ video mẫu | Chọn DNA có sẵn hoặc dán link để bóc DNA mới | Nhắc luật cấm chép lời, footage, nhận diện kênh gốc | `dna_kechuyen_nghichly_nhanvat_short` | Tùy |
| 8 | Vai trò AI | Dùng mặc định của xưởng hoặc gán riêng | Chỉ hiện model đủ khả năng cho vai trò đó (mục 7) | Dùng mặc định | Tùy |
| 9 | Kết nối YouTube | Đăng nhập kênh, chỉ đọc | Hướng dẫn từng bước; chọn đúng Tài khoản thương hiệu | Đã kết nối | Tùy |
| 10 | Luật riêng | Điều thêm hoặc siết so với luật chung | Ví dụ luật hay dùng; không được nới luật lõi | Luật 3 giây đầu (nếu D5b) | Tùy |

Ví dụ minh họa cho một dự án khác, **Vũ Trụ Bao La**:
- bước 3: Short giải thích;
- bước 4: ảnh không gian kiểu điện ảnh, cùng hành tinh và quỹ đạo dựng 3D bằng code;
- bước 5: không có nhân vật;
- bước 7: mượn `dna_khampha_doi_goc_nhin_short`.

## 7. Kết nối AI và vai trò

### 7.1. Cách hoạt động

1. **Kết nối:** khai báo từng nguồn AI và khả năng của nó trong `studio.config.json`. Khóa API **không bao giờ** nằm ở đây. Khóa để trong `.secrets/`, sau này là kho khóa của hệ điều hành.
2. **Gán vai trò:** mỗi vai trò có một model **chính** và một model **dự phòng**. Model dự phòng chạy khi model chính hết hạn mức hoặc lỗi, thay cho việc chuyển tay như hiện nay (`agy` báo lỗi 429 thì đổi sang Codex). Xưởng có cách gán mặc định; từng dự án ghi đè trong `project.json → roles`.
3. **Lọc theo khả năng:** chỉ model có đủ khả năng bắt buộc mới gán được vào vai trò đó. `studio.mjs roles` in bảng gán và báo chỗ thiếu.
4. **Việc điều phối do code làm**, không giao cho AI: trình tự bước, chốt duyệt, kiểm file. AI chỉ làm nội dung. Nhờ vậy đổi model nào cũng không hỏng quy trình.
5. **Kiểm đầu ra:** mọi file AI trả về đều qua schema và `studio.mjs validate`. Model trả sai khuôn thì bị chặn ngay, không lọt sang bước sau.

### 7.2. Vai trò AI

| Mã | Vai trò | Khả năng bắt buộc | Gán hiện nay | Dự phòng hiện nay |
|---|---|---|---|---|
| `phan_tich_mau` | Bóc DNA video mẫu (skill 01) | Xem video | `agy` (model mạnh nhất có sẵn) | — |
| `nghien_cuu` | Nghiên cứu & kiểm chứng (skill 02) | Tìm kiếm web, dẫn nguồn | `agy` | — |
| `bien_kich` | Viết kịch bản (skill 03) | Viết dài, tiếng Việt tốt | Claude | — |
| `soat_kich_ban` | **Mới:** soát trước kịch bản (số liệu so với hồ sơ nghiên cứu, kế hoạch 3 giây đầu, trùng lời) | Đọc dài, đối chiếu | *(chưa có — D7)* | — |
| `dung_storyboard` | Đóng khung storyboard (skill 04) | Làm việc với file, theo schema | Claude | — |
| `prompt_hinh` | Tối ưu prompt hình / video | Văn bản | `agy` | Claude |
| `tao_anh` | Tạo ảnh B-roll | Sinh ảnh, nhận ảnh tham chiếu | `agy` (Nano Banana 2) | Codex (ChatGPT Plus) |
| `tao_video` | Tạo clip B-roll | Sinh video | Chủ kênh tự làm (Veo/Flow) | — |
| `giong_doc` | Lồng tiếng | Chuyển văn bản thành giọng | ElevenLabs | — |
| `am_thanh` | Hiệu ứng âm thanh, nhạc nền | Sinh âm thanh | ElevenLabs | — |
| `dung_video` | Dựng Remotion (skill 05) | Code | Claude | — |
| `kiem_ban_dung` | Xem và nghe kiểm bản dựng | Xem video, nghe âm thanh | `agy` (bản nén ≤ 100 MB) | — |
| `seo` | Gói đăng (skill 06) | Văn bản | `agy` | Claude |
| `phan_tich_so_lieu` | Đọc số liệu sau đăng, rút bài học | Văn bản | Claude (`yt_analytics.py` lấy số) | — |

Cột "Gán hiện nay" cho thấy cách xưởng đang chạy chỉ là **một cách gán** trong bảng này. Các vai trò cùng nền tảng (`agy`, Codex) cũng dùng chung hạn mức. Ảnh qua `agy` chỉ khoảng 15 ảnh mỗi 5 giờ cho cả tài khoản, dù có bao nhiêu dự án.

### 7.3. Vai trò người

| Vai trò | Làm gì | Hiện nay |
|---|---|---|
| Quản trị xưởng | Tạo dự án, kết nối AI, gán vai trò mặc định | Chủ kênh |
| Người duyệt | Duyệt P0 và G0–G5 | Chủ kênh |
| Người sản xuất | Thu âm (nếu không dùng TTS), tạo clip Veo, upload, lên lịch | Chủ kênh |

**AI "soát" không bao giờ thay người "duyệt".** Luật này nằm trong lõi. Nên dùng model **khác** với model viết để soát, giống cách Claude viết rồi `agy` kiểm như hiện nay.

### 7.4. Hai chế độ kết nối

- **Hiện nay (dùng riêng cho bạn):** kết nối qua các công cụ đang có: Claude Code, `agy`, Codex, ElevenLabs. Giai đoạn 3 chỉ thêm lớp cấu hình và trình chạy theo vai trò; các công cụ bên dưới vẫn như cũ.
- **Khi bán (giai đoạn 5):** mỗi nhà cung cấp có một bộ nối gọi **API chính thức** bằng khóa của chính người dùng. Các gói cá nhân hiện tại của bạn chỉ dùng cho riêng bạn, không làm nền cho tool bán ra.

## 8. Lộ trình

### Giai đoạn 0 — Lưu mốc an toàn (cần D2)

- Commit git đầu tiên. Media đã được `.gitignore` loại sẵn nên không vào git.
- Dựng **ảnh kiểm của ep08 và ep09** làm mốc để so sánh sau khi chuyển.
- Ghi danh sách các tập và file media hiện có.

### Giai đoạn 1 — Tách lõi và dự án, chuyển Mèo Ham Học

Ước lượng: khoảng 1 phiên làm việc dài.

1. Kiểm không có việc đang chạy (`.studio/running/` trống) và không có tập đang làm dở.
2. Viết module phân giải đường dẫn, sửa 17 file ở phụ lục A cho dùng module này.
3. Chuyển thư mục:
   - `episodes/ep02…ep09` → `projects/meo_ham_hoc/episodes/` (cùng ổ đĩa nên chỉ là đổi tên, không chép lại 3,7 GB);
   - kinh thánh nhân vật và bộ ảnh → `projects/meo_ham_hoc/characters/`;
   - khảo sát Ricks Clips → `projects/meo_ham_hoc/research/`.
   
   Ghi lại danh sách đã chuyển vào `.studio/migration_moves.json` để đảo ngược được chính xác.
4. Script sửa `$schema` trong 21 file JSON và đường dẫn trong 40 file của các tập, rồi chạy `studio.mjs validate` trên **mọi** file JSON.
5. Tách `PROJECT_RULES.md` thành `STUDIO_RULES.md` (phần chung), `projects/meo_ham_hoc/project.json` và `rules.md` theo mục 9. Sửa `CLAUDE.md`, `GEMINI.md` và lời dặn trong `agy_run.sh`.
6. Tách `STATUS.md`:
   - bảng xưởng giữ việc chung, thêm bảng các dự án và toàn bộ nhật ký cũ;
   - `projects/meo_ham_hoc/STATUS.md` nhận dòng của các tập.
   
   Bảng tiến độ (`dashboard.mjs`) có thêm phần chọn dự án.
7. `yt_analytics.py`: mỗi dự án một khóa đăng nhập và một thư mục số liệu. Script vẫn đọc khóa ở chỗ cũ khi chỗ mới chưa có, nên không đứt kết nối. Lần đăng nhập lại kế tiếp sẽ ghi khóa vào chỗ mới. Claude không mở thư mục `.secrets/`.
8. **Kiểm toàn tuyến:**
   - dựng lại ảnh kiểm ep08 và ep09, so từng điểm ảnh với mốc ở giai đoạn 0;
   - `studio.mjs gate` cho mọi tập;
   - `yt_analytics.py pull`;
   - bảng tiến độ hiển thị đúng;
   - `agy_run.sh --dry`;
   - `/new-ep` chạy thử trong một dự án nháp rồi xóa.
9. Commit sau khi chuyển. Nếu có sự cố: quay về commit mốc và đảo ngược theo danh sách đã ghi.

**Với bạn, sau giai đoạn 1:**
- các lệnh của một tập gõ như cũ;
- có thêm `/project` để xem hoặc chọn dự án;
- bảng tiến độ có thêm phần chọn dự án.

**Thời điểm đề xuất:** ngay sau khi duyệt, trước khi làm ep10, để các tập mới sinh ra trong cấu trúc mới (D8). ep06 (chờ upload 17/12) và ep03 (chờ duyệt bản v4) chỉ đổi đường dẫn trong ghi chú `STATUS.md`; file của chúng giữ nguyên.

### Giai đoạn 2 — Kiểu phim, hồ sơ dự án, trình hướng dẫn

Ước lượng: 1–2 phiên.

- Thêm `formats/short_giai_thich` và `formats/video_dai`: tách thông số và luật riêng từ mục 6 hiện nay.
- Thêm schema `project.schema.json` và `format.schema.json`, đều có `description` và `examples`.
- Thêm `projects/_template/` (có HƯỚNG DẪN, GỢI Ý, VÍ DỤ) và lệnh `/new-project`.
- Theme dựng theo từng dự án; `default` giữ nguyên như hiện nay.
- **Thử:** tạo dự án thứ hai bằng trình hướng dẫn (D6), đi tới hết chốt P0 và G0 của tập đầu.

### Giai đoạn 3 — Lớp vai trò AI

Ước lượng: 1–2 phiên.

- `roles.schema.json`, `studio.config.json`; mô tả khả năng của các công cụ hiện có.
- Trình chạy theo vai trò, có model dự phòng; lệnh `studio.mjs roles` và `/roles`.
- Các lệnh pipeline chuyển từ "giao `agy`" sang "giao vai trò X".
- Bước `soat_kich_ban` trước G2, nếu bạn duyệt D7.
- Ghi lượt dùng theo vai trò vào `.studio/history.jsonl` để theo dõi hạn mức.

### Giai đoạn 4 — Kiểu phim truyện ngắn (làm thử)

Ước lượng: 2–3 phiên, cộng hạn mức ảnh.

- Thêm `formats/phim_truyen`, gồm:
  - schema kinh thánh bộ phim: thế giới, nhân vật, mạch truyện cả mùa, kết treo cuối tập;
  - khuôn kịch bản thoại: cảnh, nhân vật, lời thoại, cảm xúc;
  - giọng riêng cho từng nhân vật, mở rộng từ script ElevenLabs hiện có;
  - storyboard theo từng cảnh quay.
- Phong cách mặc định là **truyện tranh động**: ảnh, chuyển động máy quay, lồng tiếng, hiệu ứng, thêm vài clip Veo cho cảnh then chốt.
- **Thử:** một tập dài 1 phút trong một dự án phim mới. Cốt truyện tự viết.

### Giai đoạn 5 — Thành tool (chỉ khi bạn quyết định, tính bằng tuần)

- Bảng tiến độ phát triển thành ứng dụng; bộ nối API chính thức; kho khóa.
- Tách lõi thành thư viện riêng tư theo một trong hai cách:
  - **(A)** đóng gói và làm rối mã chạy trên máy người dùng: khó đọc, nhưng không phải không đọc được;
  - **(B)** để lõi và skill trên máy chủ: bảo vệ thật, nhưng tốn chi phí vận hành.
- Website và chính sách quyền riêng tư. Đây cũng là điều kiện để đưa ứng dụng Google ra khỏi chế độ thử nghiệm, hết phải đăng nhập lại YouTube 7 ngày một lần.

## 9. Tách `PROJECT_RULES.md`

| Mục hiện tại | Đi về | Ghi chú |
|---|---|---|
| 1. Thông tin kênh | `projects/<id>/project.json` | Ô `[ĐIỀN]` giữ nguyên |
| 2. Định vị, chế độ A/B, điều cấm | `STUDIO_RULES.md` | Luật lõi, không ghi đè được |
| 3. Phân vai agent, chọn model `agy`, Codex dự phòng | `STUDIO_RULES.md` (nguyên tắc) + `studio.config.json` (cách gán, giai đoạn 3) | Đến hết giai đoạn 3, phần chọn model vẫn nằm trong `STUDIO_RULES.md` như hiện nay |
| 4. Pipeline, file trung gian, chốt | `STUDIO_RULES.md` + `formats/*/format.json` | Thêm chốt P0 cho hồ sơ dự án |
| 5. Metadata YouTube | `STUDIO_RULES.md` | Giới hạn của YouTube, chung cho mọi kênh |
| 6. Kỹ thuật | `STUDIO_RULES.md` (khung hình, LUFS, schema) + `formats/*` (tỉ lệ, thời lượng) | |
| 6.1. Ba giây đầu của Shorts | `formats/short_giai_thich/rules.md` **hoặc** `projects/meo_ham_hoc/rules.md` | **D5** |
| 7. Tuân thủ | `STUDIO_RULES.md` | Luật lõi |
| 8. Quy ước file & thư mục | `STUDIO_RULES.md` | Viết lại theo mục 4 |
| 9. Phối hợp agent | `STUDIO_RULES.md` | Thêm: đọc `STATUS.md` của xưởng **và** của dự án |

## 10. Các điểm cần bạn quyết

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| **D1** | Duyệt kiến trúc 3 tầng và lớp vai trò AI (mục 3, 7)? | Duyệt |
| **D2** | Cho phép commit git đầu tiên làm mốc an toàn? | Cho phép |
| **D3** | Duyệt cách tách `PROJECT_RULES.md` (mục 9) và đổi tên thành `STUDIO_RULES.md`? Tên mới tránh nhầm "project" với "dự án con" | Duyệt |
| **D4** | `ep01_mui_mua` (khoa học, chưa đăng, đang chờ G2/G3) để ở đâu? (a) dự án mới `khoa_hoc_ky_thuat` · (b) để trong Mèo Ham Học · (c) lưu trữ | (a) |
| **D5** | Luật 3 giây đầu (6.1): (a) luật chung của kiểu Short · (b) luật riêng Mèo Ham Học | (a) — là cách làm Short tốt nói chung; phần "đối chiếu sau đăng" áp dụng cho mọi dự án |
| **D6** | Dự án thử ở giai đoạn 2: (a) Vũ Trụ Bao La · (b) Khoa học kỹ thuật | (a) — hợp với 3D dựng bằng code, không có nhân vật nên ít rủi ro nhất quán |
| **D7** | Thêm bước AI soát kịch bản trước G2 (giai đoạn 3)? | Có |
| **D8** | Chạy giai đoạn 1 khi nào? | Ngay sau khi duyệt, trước ep10 |
| **D9** | Giữ nguyên tên các thư mục lõi (`_workflows`, `pipelines`, `studio_remotion`, `templates_dna`) cho tới giai đoạn 5? | Giữ — đỡ rủi ro; đổi tên khi đóng gói |

## Phụ lục A — File phải sửa đường dẫn (giai đoạn 1)

| File | Số chỗ | Việc |
|---|---|---|
| `.claude/commands/analyze-sample.md` | 17 | Đường dẫn tập, STATUS, DNA |
| `.claude/commands/build-storyboard.md` | 16 | như trên |
| `.claude/commands/make-script.md` · `new-ep.md` | 8 · 8 | `/new-ep` thêm chọn dự án + kiểm trùng `ep_id` |
| `.claude/commands/pack-seo.md` | 7 | |
| `.claude/commands/agy.md` · `approve.md` · `render.md` · `research.md` | 4 · 5 · 5 · 5 | |
| `_workflows/bin/agy_run.sh` | 6 | Danh sách file cấm `agy` sửa: thêm `projects/*/STATUS.md`, `projects/_template`, `STUDIO_RULES.md` |
| `_workflows/bin/dashboard.mjs` | 5 | Đọc mọi dự án, có phần chọn dự án |
| `_workflows/bin/studio.mjs` | 2 | Theo dõi G4 qua `STATUS.md` của dự án; thêm `lint-core`, `new-project` (giai đoạn 2) |
| `pipelines/yt_analytics.py` | 5 | Khóa đăng nhập và số liệu theo dự án; tự gắn video trong phạm vi một dự án |
| `pipelines/audio_sync.py` · `elevenlabs_tts.py` · `clone_analyzer.py` | 4 · 4 · 2 | Chủ yếu là ví dụ trong hướng dẫn dùng; `elevenlabs_tts` đọc giọng mặc định từ `project.json` |
| `studio_remotion/scripts/render.mjs` | 2 | Tìm tập qua module phân giải; truyền theme của dự án |

Cùng đợt còn sửa: `CLAUDE.md`, `GEMINI.md`, `templates_dna/README.md` (mục lục "đã dùng ở tập"), 21 file JSON (`$schema`), 40 file trong các tập (đường dẫn `templates_dna/`), và ghi nhớ của Claude.
