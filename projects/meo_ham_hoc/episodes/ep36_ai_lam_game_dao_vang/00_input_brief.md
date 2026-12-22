---
ep_id: ep36_ai_lam_game_dao_vang
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"OK\" — trả lời câu hỏi \"Anh/chị có duyệt G0 brief tập 'Bắt AI làm game kiểu Minecraft' (1 AI là Claude, mở đầu cà khịa, quay màn hình, kết bằng nhận xét đánh giá) để tôi bắt đầu nghiên cứu không?\" — duyệt theo đề xuất: kèm 6 điểm lệch luật kênh (mục 0), giới hạn bản quyền (game kiểu Minecraft, không tên/logo/hình/nhân vật/nhạc Minecraft), AI là Claude Code, chủ kênh gõ/dán prompt/chơi, Claude chuẩn bị và dựng."
created: 2026-12-16
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: long                # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: video_dai        # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 420    # 7 phút (chấp nhận 6–8): mở đầu cà khịa ~1 phút · giới thiệu ~15 giây · AI làm (tua nhanh) ~1,5–2 phút · chơi thử ~2,5–3 phút · nhận xét ~1 phút
sample_url: null            # chế độ B
dna_ref: null               # DNA mặc định của kênh là nhịp kể Short lịch sử — không hợp video quay màn hình
char_ref: null              # quay màn hình thật, không vẽ nhân vật
topic: "Seri 'Bắt AI làm game', tập 1 — QUAY MÀN HÌNH 100%: mở đầu cà khịa (AI đã được dặn vai đòi hỏi vô lý thì cà khịa), rồi giao prompt cho MỘT AI agent làm game kiểu Minecraft (thế giới khối 3D: đào, đặt khối, xây, ngày đêm); tua nhanh lúc AI làm, chạy code, chơi thử, rồi hiện nhận xét và đánh giá sản phẩm."
main_keyword: "AI làm game" # phụ: AI làm game kiểu Minecraft · bắt AI làm game · Claude làm game · game làm bằng AI
voice: none                 # KHÔNG có người kể: chữ trên màn hình (chat, prompt, dòng giới thiệu, nhận xét) + tiếng gõ phím; lệch luật kênh mục 4 — xem mục 0
tts_provider: null
tts_voice_id: null
tts_voice_name: null
tts_model: null
speech_rate_sps: null       # không có lời đọc — thời lượng tính theo đoạn quay
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep36_ai_lam_game_dao_vang

> Claude soạn từ ý tưởng của chủ kênh ngày 16/12/2026 và các lựa chọn sau đó:
> - *"Tôi đăng luôn kênh mèo của tôi. Thử bắt đầu với tựa game micraft trước đi"*
> - *"Video quay lại màn hình thực tế nhé. Không làm hoạt hình"*
> - *"Đúng, ý tôi là làm ra game giống minecraft… Tiêu đề video cũng là làm game cùng AI - Game MineCraft chẳng hạn. Để những tập sau mình chỉ cần thay tên game thôi… Đầu tiên sẽ là 'Hôm nay tôi sẽ dùng Chat GPT/Claude… model abc để làm game Xxx'. Xong dán prompt vào khung chat của AI rồi tua nhanh quá trình gen. Rồi khi có code họ run code chạy game chơi thử rồi đưa ra đánh giá. Cùng 1 game nhưng họ lại thử với nhiều agent/model khác nhau… 100% video chỉ quay lại màn hình máy tính… Của tôi thì sửa lại 1 chút cho tếu táo đoạn đầu còn đoạn sau thì tương tự"*
> - *"À của tôi, tạm bỏ từng AI làm đi. 1 AI làm thôi. Làm xong thì show kết quả kèm các nhận xét đánh giá sản phẩm là được rồi"*.
> Mã tập `…_dao_vang` đặt từ bản nháp đầu, giữ nguyên vì mã tập không đổi được; nội dung theo brief này.
> Duyệt: `/approve ep36_ai_lam_game_dao_vang G0` (hoặc trả lời bằng lời). Các bước sau không chạy khi G0 chưa duyệt.

## 0. Cần biết trước khi duyệt

### Giới hạn bản quyền (Claude giữ, không đổi được)
- Game là **game kiểu Minecraft**, không phải bản sao mang tên Minecraft. Prompt giao các AI ghi rõ: thế giới khối 3D, đào và đặt khối, xây, ngày đêm. **Không** dùng tên, logo, kết cấu ảnh khối, nhân vật (Steve, Creeper…), âm thanh hay nhạc của Minecraft. Mỗi AI tự đặt tên cho game của mình.
- Tên "Minecraft" chỉ dùng để **mô tả thử thách** ("làm game kiểu Minecraft") trong lời giới thiệu, tiêu đề, mô tả. Câu chữ cụ thể và rủi ro chốt ở G5. Các tập sau thay tên thể loại: "kiểu Flappy Bird", "kiểu Subway Surfers"…

### 6 điểm lệch luật kênh (chỉ cho các tập của seri này)
1. **Không có người kể** (`rules.md` mục 4: một người kể, giọng Tony Hoang). Lời của tập là chữ trên màn hình: chat, prompt, dòng giới thiệu, nhận xét đánh giá. Khi dựng thêm tiếng gõ phím.
2. **Hình là quay màn hình thật 100%** (`rules.md` mục 1: chibi 2D trong cảnh 3D, bảng vai, phụ đề ở 76%). Không phụ đề, không hoạt hình. Khi dựng chỉ cắt, tua nhanh, phóng to vùng chữ và vùng game, thêm chữ ghi chú và khung nhận xét dạng chữ.
3. **Câu mở là đoạn chat cà khịa**, không dùng khuôn `hook_title` (`formats/video_dai/rules.md` mục 2). Lời hứa có trong 15 giây đầu: bắt AI làm game kiểu Minecraft.
4. **AI được dặn vai trước khi quay** (kênh vốn kể chuyện có thật): AI nhận trước một đoạn dặn ngắn "đòi hỏi vô lý thì cà khịa cho vui, rồi vẫn làm tử tế". Câu cà khịa là AI **tự viết ra thật**, không sửa, không dán chữ giả. Đầu video ghi rõ: "AI đã được dặn cà khịa cho vui". Code, game và cảnh chơi đều thật. Mọi con số thật nhắc trong video truy về bảng [F#] ở G1.
5. **Có lời kêu gọi trong video** (kênh: không kêu gọi trong lời đọc): cuối tập hỏi "tập sau bắt AI làm game gì?" để người xem ra đề trong bình luận.
6. **Ngoài ngách lịch sử** (như tập Rubik ep32): chủ kênh đã chọn đăng trên Mèo Ham Học.

**Điều mới đem thử** (`rules.md` mục 7.4): **mở đầu bằng đoạn chat cà khịa với AI đã dặn vai**, trước phần làm game và đánh giá kiểu quen thuộc.

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** học cách làm của dạng video "AI làm game" (cấu trúc, không chép lời hay hình của ai), kể bằng thử thách và đoạn mở của mình.

## 2. Đầu vào chính

### Chế độ B — Ý tưởng gốc
- **Ý tưởng / câu hỏi trung tâm:** bắt một AI làm game kiểu Minecraft (sau một màn cà khịa), nó làm ra được gì, chơi có vui không, được mấy điểm?
- **Góc tiếp cận riêng:**
  - **Đoạn mở tếu táo** (khác các kênh cùng dạng): người dùng đòi vô lý ("làm Minecraft 2 để t giàu sau 30 ngày"), AI cà khịa ("dùng gói free mà đòi hỏi ác thế", "còn 10% quota…"), bị nài thì "ok 😮‍💨" rồi làm thật.
  - **Phần sau giống dạng quen thuộc:** dán prompt → tua nhanh → chạy code → chơi thử → nhận xét, đánh giá.
  - **Mọi thứ trên màn hình là thật**: không sửa chữ của AI, không dựng hình.
- **Bằng chứng đề tài có người xem** (`rules.md` mục 0; tra YouTube bằng yt-dlp ngày 16/12/2026, số lượt xem lúc tra):
  - "ChatGPT vs Gemini vs Claude Make Minecraft from Scratch" — 614 nghìn, 13 phút · "Can 6 AIs Make Minecraft Without Communicating?" — 890 nghìn · "GPT 6 Astra Makes Minecraft In Different Engines" — 914 nghìn · "10 AIs WORK TOGETHER to make Minecraft From Scratch" — 465 nghìn.
  - Tiếng Việt: "Chat GPT đấu với Gemini trong thử thách tạo ra Free Fire" — 622 nghìn, 14 phút · "Chat GPT và Gemini tạo ra game Subway Surfers…" — 253 nghìn · "AI đối đầu với nhau tạo game Roblox" — 114 nghìn · "Mình Để Claude Tự Làm Game GTA Việt Nam Trong 24 Giờ" — 92 nghìn.
  - Dạng "một AI tự làm game" cũng có người xem (vd video Claude làm game GTA Việt Nam 92 nghìn); dạng nhiều AI so tài để dành cho tập sau nếu cần. Chưa xem cách kể (chỉ có tiêu đề và lượt xem); G1 đọc phụ đề của ít nhất 3 video nhiều lượt nhất (`rules.md` mục 7.1).

### Cấu trúc video (chương — video dài cần ≥ 3)

1. **Đòi hỏi vô lý** (~1 phút): đoạn chat cà khịa. Ví dụ gõ "làm cho t con Minecraft 2. t muốn giàu như người làm ra Minecraft"; AI cà khịa; "thì cứ làm đi"; AI cà khịa thêm; "làm đi mà 🥺"; "ok 😮‍💨".
2. **AI làm game** (~15 giây giới thiệu + ~1,5–2 phút): dòng chữ "Hôm nay: dùng [tên AI + model] làm game kiểu Minecraft"; dán prompt; tua nhanh lúc AI làm (nhạc nền, chữ "tua nhanh ×20", đồng hồ chạy), giữ lại vài chỗ đáng xem (game chạy lần đầu, AI tự sửa lỗi).
3. **Chơi thử** (~2,5–3 phút): chạy code, mở game, chơi thật với âm thanh của game: đi lại, đào, đặt khối, xây một cái nhà, chờ trời tối.
4. **Nhận xét & đánh giá** (~1 phút): khung chữ nhận xét điểm được / chưa được, điểm từng mục và tổng; câu chốt cà khịa của AI; hỏi "tập sau bắt AI làm game gì?".

### Prompt (bản nháp — chốt ở G2)

> Làm một game 3D thế giới khối chạy trên trình duyệt, kiểu Minecraft: thế giới tạo ngẫu nhiên có đồi, cây, nước; đi lại góc nhìn thứ nhất, nhảy; đào khối và đặt khối; thanh chọn ít nhất 5 loại khối; có ngày và đêm. Đặt tên riêng cho game. Không dùng tên, logo, kết cấu ảnh, nhân vật, âm thanh hay nhạc của Minecraft hay game có thật nào. Có âm thanh khi đào, đặt khối, bước đi. Viết toàn bộ code, chạy được ngay.

### Cách chấm (bản nháp — chốt ở G2)

4 mục, mỗi mục /10: **chạy được ngay** (không phải sửa) · **đúng thể loại** (đào, đặt, xây, ngày đêm) · **đẹp & mượt** · **vui khi chơi**; kèm thời gian AI làm, số lần phải nhắc sửa, 2–3 điểm được và 2–3 điểm chưa được thấy rõ khi chơi. Chấm thật theo game làm ra, không chấm trước.

## 3. Khán giả của tập này

- **Ai xem:** khán giả hiện có của kênh (13–24 tuổi, xem trên điện thoại) và người trẻ thích game, tò mò AI làm được gì.
- **Họ đã biết gì / chưa biết gì:** biết Minecraft, đã dùng AI chat; chưa tận mắt thấy một AI agent tự làm ra game từ đầu đến cuối, và không biết nó làm tốt đến đâu.
- **Sau khi xem, họ sẽ:** cười ở đoạn mở, tranh luận điểm số trong bình luận, ra đề cho tập sau, đăng ký xem tiếp.

## 4. Thông điệp cốt lõi (1 câu)

> Bắt AI làm "Minecraft" thì nó cà khịa trước, nhưng vẫn làm ra một game kiểu Minecraft chơi được thật — và đây là nó làm tốt đến đâu.

## 5. Phong cách

- **Giọng điệu tập này:** hài ở đoạn mở, gọn và thật lòng ở phần nhận xét; chữ chat kiểu người trẻ; không chửi thề, không xúc phạm ai.
- **Hình:** quay màn hình thật 100%. Khi dựng chỉ cắt, tua nhanh, phóng to vùng chữ và vùng game, thêm chữ ghi chú và khung nhận xét dạng chữ. Không vẽ hình, không hoạt hình.
- **Theme dựng (màu, font):** default (chỉ cho chữ ghi chú, khung nhận xét).

## 6. Yêu cầu riêng & ràng buộc

- **AI làm game** (đề xuất, chủ kênh chốt ở G0): **Claude** (Claude Code) — công cụ xưởng đang dùng, làm game tốt. Muốn dùng ChatGPT (Codex) thì đổi ở G0. Ghi đúng tên model lúc quay.
- **Ai gõ, ai chơi:** đề xuất chủ kênh gõ đoạn chat, dán prompt và chơi thử (gõ và chơi tay thật nên tự nhiên). Claude chuẩn bị mọi thứ còn lại: thư mục game riêng, đoạn dặn vai, prompt, nút bắt đầu/dừng quay, rồi dựng. Nếu chủ kênh muốn, Claude tự làm cả phần gõ và chơi bằng máy.
- **Âm thanh** (yêu cầu của chủ kênh): lúc chat có tiếng gõ phím khớp lúc chữ hiện và tiếng gửi tin; lúc AI làm có nhạc nền; lúc chơi dùng âm thanh của chính game; khi AI trả "ok 😮‍💨" có tiếng thở dài. Tiếng động, nhạc tạo bằng ElevenLabs, qua ElevenCreative MCP nếu chủ kênh đã đăng nhập (giảm credit).
- **Nhắc sửa có giới hạn:** tối đa 2 lần nhắc sửa sau prompt đầu; ghi lại hết, kể cả chỗ AI làm hỏng (hỏng cũng là nội dung).
- **Trung thực:** không sửa chữ của AI, không dán câu giả; chọn đoạn quay hay nhất trong các lần quay và ghi rõ trong nhật ký sản xuất.
- **Riêng tư:** chỉ quay cửa sổ cần quay; tắt thông báo; không lộ email, tên tài khoản, tệp riêng.
- **Bản Short:** làm xong tập này thì dựng thêm một Short dọc 9:16 ~64 giây (tập riêng, mã khác): đoạn cà khịa + cảnh chơi game.
- **Khai báo khi upload:** game và chữ do AI tạo; xác nhận mức khai báo ở G5.

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** —
- **Cuối video:** "tập sau bắt AI làm game gì?" (điểm lệch 5); cuối mô tả gợi ý người xem bình luận đề cho tập sau. Câu cụ thể chốt ở G5.

## 8. Câu hỏi mở / điều đang phân vân

- AI làm game: Claude (đề xuất) hay ChatGPT?
- Chủ kênh tự gõ và tự chơi (đề xuất), hay để Claude làm bằng máy?
- Có đăng **link chơi thử** game ở mô tả không? (Quyết ở G5.)
- Seri về sau (gợi ý, chưa duyệt): kiểu Flappy Bird · kiểu Subway Surfers · kiểu Angry Birds · kiểu GTA; có thể làm tập so tài nhiều AI khi seri đã có người xem.
