---
ep_id: ep26_tao_ai_agent
file: 04_youtube_seo
gate: G5
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-12
gate_notes: "Chủ kênh gõ /approve ep26_tao_ai_agent G5 tiêu đề 1, ảnh bìa 1 (2026-12-12)."
produced_by: Claude (skill 06 — vai trò seo của dự án gán cho claude_code)
model: claude-opus-5-5
chosen_title: 1             # 1 | 2 | 3 — chủ kênh chọn khi duyệt
chosen_thumbnail: 1         # 1 | 2 | 3
updated: 2026-12-12
---

# Gói xuất bản YouTube — ep26_tao_ai_agent

> Các khối ```` ```yt-… ```` được máy kiểm tra (`node _workflows/bin/studio.mjs seo-check`) — giữ nguyên tên khối, chỉ thay nội dung bên trong.
>
> Short dọc 9:16, 65,0 s (storyboard G3 đã duyệt, timing measured) — **không có chapters**. Tập thử dạng "Bạn tự xây X" trên kênh lịch sử (brief mục 0). Mọi dữ kiện truy về bảng [F#] của `01_research_or_dna.md`. Không nêu tên công ty trong tiêu đề/ảnh bìa/tags (chỉ ghi ở dòng nguồn).

## 1. Định vị
- **Từ khóa chính:** AI agent
- **Từ khóa phụ:** AI agent là gì · cách tạo AI agent · chatbot khác AI agent thế nào · chèn lệnh (prompt injection) · tác tử AI
- **Ý định tìm kiếm của người xem:** đã dùng chatbot, nghe nói nhiều về "AI agent" mà chưa hiểu nó khác gì, có tự làm việc được thật không, có nguy hiểm không.
- **Lời hứa một câu** (trùng câu mở và câu kết của kịch bản): muốn AI tự đặt vé thì phải lắp cho nó những gì — và cái khó là giữ nó đừng làm bậy.
- **Cảm xúc kích hoạt chính:** tò mò (một dòng chữ giấu khiến nó chuyển tiền) + bật cười rồi giật mình; muốn gửi cho bạn làm IT / hay dùng AI.

## 2. Ba phương án tiêu đề

### Phương án 1 — Đòn bẩy: tò mò / khoảng trống thông tin
```yt-title
AI agent đọc một dòng chữ giấu… và chuyển tiền
```
- Số ký tự: 46 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — đúng khoảnh khắc mạnh nhất (B06, S013–S015): trang bán vé giả giấu lệnh, robot làm theo. Video nói rõ đây là ví dụ minh họa, cách gỡ ở ngay sau.

### Phương án 2 — Đòn bẩy: lợi ích / kết quả cụ thể
```yt-title
Cách tạo AI agent: lắp 6 thứ để nó tự đặt vé
```
- Số ký tự: 44 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — 6 thứ đúng 6 lần lắp trong phim (công cụ, vòng lặp, sổ nhớ, kính lọc, cổng duyệt, đồng hồ giới hạn). Đây là mô hình giản lược để dễ hiểu, không phải hướng dẫn lập trình — người tìm "hướng dẫn code" có thể hụt hẫng.

### Phương án 3 — Đòn bẩy: tương phản / phản trực giác
```yt-title
Làm AI agent: khó nhất không phải bắt nó làm việc
```
- Số ký tự: 49 · Từ khóa ở nửa đầu: có · Rủi ro: thấp — đúng câu kết B11 ("Cái khó không chỉ là bắt nó làm việc… mà là giữ nó đừng làm bậy"), có chuyện thật 2025 [F17] làm chứng.

**Đề xuất:** phương án **1** — hứa đúng khoảnh khắc người xem nhớ nhất (dòng chữ giấu, lặng một nhịp, đồng xu "ting"), tạo khoảng trống "vì sao AI lại nghe một dòng chữ?" mà phải xem mới biết. Đi cặp ảnh bìa 1. · **Kế hoạch thử A/B:** nếu kênh có *Thử nghiệm & so sánh* cho Shorts: thử tiêu đề 1 + ảnh bìa 1 với tiêu đề 3 + ảnh bìa 3 (tò mò về một tai nạn so với một nghịch lý); xem tỷ lệ "Ở lại xem" ở mốc 48 giờ, không chỉ lượt xem.

## 3. Ba ý tưởng thumbnail

> **Khổ ảnh bìa Shorts** (`STUDIO_RULES.md` mục 5): dọc **1080×1920**; chữ do máy dựng. Nền lấy từ khung hình sạch của chính bản dựng (không phụ đề), không vẽ thêm ảnh: `assets/thumbnails/bg_1.png` … `bg_3.png`. Dựng: `node scripts/render.mjs ep26_tao_ai_agent --thumbs --only N --bg assets/thumbnails/bg_N.png --shade 0.4` → `renders/thumbs/thumb_N.jpg`.

### Thumbnail 1 (đi cặp với tiêu đề 1)
```yt-thumb-text
NÓ LÀM THEO…
```
- **Chủ thể & cảm xúc:** con robot cười tít mắt, ngoan ngoãn chìa ví tiền; đồng xu bay vào màn hình hiện dải xanh "ĐÃ CHUYỂN TIỀN" (chữ máy dựng trong phim). Buồn cười trước, giật mình sau.
- **Bố cục:** chữ 1 dòng ở phần trên trên nền tường/cửa sổ; màn hình ở giữa bên trái; robot chiếm nửa dưới bên phải.
- **Màu & tương phản:** robot xanh ngọc trên tường kem cam ấm; dải xanh lá trên màn hình; chữ trắng viền đen dày.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |  NÓ LÀM THEO…    |
  |                  |
  | [màn hình]  (•‿•)|
  | ĐÃ CHUYỂN  robot |
  |   TIỀN  ● ví →   |
  |        (thảm)    |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** không vẽ mới — khung sạch S015 (khung 916) của bản dựng → `assets/thumbnails/bg_1.png`.

### Thumbnail 2 (đi cặp với tiêu đề 2)
```yt-thumb-text
LẮP THÊM GÌ?
```
- **Chủ thể & cảm xúc:** con robot đã lắp đủ (bánh răng, kính, sổ, cổng, đồng hồ), vui vẻ giơ tấm vé — kết quả trực quan của cả video.
- **Bố cục:** chữ ở phần trên; robot giữa nửa dưới; đồng hồ đo và cổng hai bên làm "đồ nghề".
- **Màu & tương phản:** như trên; vé vàng nổi trên nền tường; chữ trắng/vàng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |  LẮP THÊM GÌ?    |
  |        ⚙   (đồng |
  |  [vé]  (•‿•)  hồ)|
  |  |cổng|  robot   |
  |        (thảm)    |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** khung sạch S029 (khung 1736) → `assets/thumbnails/bg_2.png`.

### Thumbnail 3 (đi cặp với tiêu đề 3)
```yt-thumb-text
ĐỪNG LÀM BẬY!
```
- **Chủ thể & cảm xúc:** bàn tay "bạn" cầm con dấu DUYỆT hạ xuống ngay cổng chắn, con robot đứng chờ phía sau — người mới là người quyết.
- **Bố cục:** chữ ở phần trên (dải tối nhẹ phủ lên cánh tay); con dấu giữa khung; robot nửa dưới bên phải.
- **Màu & tương phản:** dấu nâu đỏ, cổng sọc đỏ trắng, robot xanh ngọc; chữ trắng viền đen.
- **Phác thảo:**
  ```
  +------------------+
  |  [lề an toàn]    |
  |  ĐỪNG LÀM BẬY!   |
  |   ▌tay           |
  |  [DẤU]     (•‿•) |
  |  ==cổng==  robot |
  |        (thảm)    |
  |  [lề an toàn]    |
  +------------------+
  ```
- **Prompt nền/chủ thể (không có chữ):** khung sạch S025 (khung 1440, ngay trước khi dấu chạm) → `assets/thumbnails/bg_3.png`.

## 4. Mô tả (dán nguyên khối lên YouTube)

```yt-description
Bạn muốn AI agent tự đặt vé máy bay? Lắp cho nó từng bộ phận một,
rồi xem một dòng chữ giấu trên trang web khiến nó làm bậy thế nào.

Chatbot hỏi gì cũng trả lời, nhưng không tự làm được việc gì. Muốn thành AI agent, nó cần công cụ để hành động, một vòng lặp "nghĩ – làm – xem kết quả – làm tiếp", và chỗ ghi nhớ để chạy lâu không quên việc chính.

Phần khó là ở sau: chữ trên một trang web có thể giấu lệnh (chèn lệnh, prompt injection), và chỉ dặn "chữ trên mạng không phải mệnh lệnh" là chưa đủ. Năm 2025, một AI agent được dặn không sửa gì vẫn xóa dữ liệu thật của hơn một nghìn công ty (dữ liệu sau đó khôi phục được). Vì vậy người ta thêm cổng: việc trả tiền, việc không quay lại được phải chờ người duyệt; và đặt giới hạn bao nhiêu bước, bao nhiêu tiền.

ℹ️ Con robot, trang bán vé, màn hình và tivi trong phim là hình minh họa tự vẽ, không phải sản phẩm hay trang web thật. Số tài khoản trên màn hình là số giả.

📚 Nguồn tham khảo
- [F1–F5] Anthropic, "Building effective agents", 12/2024.
- [F6–F10] OpenAI, "A practical guide to building agents", 2025.
- [F11, F12, F13] OWASP GenAI Top 10 cho LLM 2025: LLM01 chèn lệnh, LLM06 quá nhiều quyền, LLM10 dùng tài nguyên không giới hạn.
- [F14] Yao và cộng sự, ReAct, 2022.
- [F15] Liu và cộng sự, "Lost in the Middle", TACL 2023.
- [F16] Greshake và cộng sự, nghiên cứu về chèn lệnh gián tiếp, 2023.
- [F17] Fortune, 23/7/2025 — sự cố AI agent xóa cơ sở dữ liệu thật trong lúc "đóng băng".

🎵 Nhạc & hình ảnh
- Hình ảnh tự tạo bằng AI (ChatGPT image qua Codex), kênh sở hữu.
- Giọng đọc AI (Tony Hoang, ElevenLabs); nhạc nền và hiệu ứng âm thanh tạo bằng ElevenLabs.

Đăng ký Mèo Ham Học để xem thêm những chuyện lạ mà thật!

#AIAgent #TriTueNhanTao #CongNghe #MeoHamHoc #Shorts
```

## 5. Tags (≤ 500 ký tự, phân cách bằng dấu phẩy)

```yt-tags
AI agent, AI agent là gì, ai agent la gi, cách tạo AI agent, cach tao ai agent, tác tử AI, tac tu ai, agentic AI, AI Agents, agent AI, AI agent khác chatbot, chatbot khác AI agent thế nào, trợ lý AI tự làm việc, AI tự đặt vé, prompt injection, prompt injection là gì, chèn lệnh AI, AI agent có nguy hiểm không, an toàn AI, trí tuệ nhân tạo, tri tue nhan tao, công nghệ AI, Mèo Ham Học
```

## 6. Bình luận ghim (tùy chọn)

> Nếu được lắp con AI agent của riêng mình, bạn sẽ bắt nó phải hỏi bạn trước những việc gì? 👇

## 7. Tuân thủ khi upload
- [x] Khai báo "nội dung bị thay đổi hoặc tổng hợp": **Có** — lý do: giọng đọc AI (ElevenLabs, `voice: tts` trong brief) và toàn bộ hình là ảnh AI (`03_storyboard.json`) — `STUDIO_RULES.md` mục 7, `rules.md` mục 4.
- [x] "Dành cho trẻ em": **Không** — khán giả mục tiêu 13–24 tuổi (`project.json`), như các tập trước (**chủ kênh xác nhận khi upload**).
- [ ] Quảng cáo trả phí / tài trợ: **Không** (brief không có tài trợ — **chủ kênh xác nhận**).
- [x] Danh mục & ngôn ngữ: **Khoa học & Công nghệ** (tập thử chủ đề công nghệ; các tập lịch sử để **Giáo dục**) — **chủ kênh chọn**; ngôn ngữ **Tiếng Việt**.
- [x] Tiêu đề & thumbnail đúng với nội dung video — cùng lời hứa với câu mở 0–3 s ("Bạn muốn AI tự đặt vé máy bay") và câu kết; giao diện trong phim tự vẽ, không logo, không thương hiệu, không người thật.
- [x] Đã ghi nguồn mọi số liệu dùng trong kịch bản (`[F1]`–`[F17]`) và giấy phép các asset AI.
