---
ep_id: ep36_ai_lam_game_dao_vang
file: 01_research_or_dna
gate: G1
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"OK. Tất nhiên cần 1 điều là sẽ chèn thêm tiếng vào. … Mình sẽ chèn thêm giọng người dùng vào theo từng giai đoạn. Ví dụ lúc đầu khi mới vào thì sẽ nói: Hôm nay tôi quyết định sẽ trở thành tỉ phú bằng cách.... Rồi mới đến đoạn gõ chat vs AI. Khi này lúc AI trả lời troll troll thì chèn thêm vài câu nói của người dùng kiểu Á à, nay lại muốn tạo phản à (kiểu hài hài ấy) .... Trong quá trình làm game thì cũng sẽ có thêm vài lời thoại kiểu: Các bạn chờ khoảng 15 phút nhé, con này làm kỹ nên thường phải mất bằng ý thời gian mới xong. Nói chung cứ chèn thêm tiếng người dùng như bình thường. Bạn hãy đạo diễn cái đó luôn nhé. Nói gì, nói khi nào thu hút người xem nhé. Với dùng giọng khác đi, phần này nên đổi giọng khác cho mới lạ\" — trả lời câu hỏi \"Anh/chị có duyệt G1 hồ sơ nghiên cứu (file 01_research_or_dna.md của tập ep36) để tôi viết kịch bản đoạn chat, prompt và cách chấm điểm không?\". Kèm quyết định giọng (rủi ro B6): có giọng người dùng bình luận theo từng giai đoạn, giọng khác Tony Hoang; Claude đạo diễn lời và thời điểm — chi tiết trình ở G2."
produced_by: Claude Code (skill 02, vai trò nghien_cuu)
model: claude-opus-5-5
dna_file: null
confidence: medium          # số liệu B2 phần lớn từ nguồn gốc (cao); dự đoán người xem và thời gian AI làm là ước đoán
updated: 2026-12-16
---

# Hồ sơ nghiên cứu — ep36_ai_lam_game_dao_vang

> Seri "Bắt AI làm game", tập 1: một AI (Claude Code) làm game kiểu Minecraft, quay màn hình thật 100%.
> Chủ kênh duyệt: `/approve ep36_ai_lam_game_dao_vang G1` (hoặc trả lời bằng lời).

---

# PHẦN B — Hồ sơ nghiên cứu (skill 02)

## B0. Tóm tắt điều hành

1. Đề tài có người xem thật: 6 video "AI làm game" tiếng Việt và tiếng Anh đã đọc có **92 nghìn – 941 nghìn lượt**, nhiều video đến từ **kênh nhỏ** (Beoo14 có 3,5 nghìn người đăng ký mà được 592 nghìn lượt). Video dài của kênh mình hiện chỉ 11–49 lượt, nên đề tài phải tự kéo người xem mới.
2. **Cả 6 video đối thủ đều có giọng người dẫn** phản ứng khi chơi. Tiếng cười đến từ lỗi game và câu chê của người dẫn ("game vật lý Ấn Độ", "this is scam"). Brief của mình không có người kể. Đây là **rủi ro lớn nhất** (xem B6, B8).
3. Điểm khác của mình: **AI có tính cách** (cà khịa), AI **tự làm từ đầu đến cuối** (nhiều kênh Việt còn chép code từ khung chat sang VS Code hay Unity), và một **sự thật đáng nhớ** đúng chất "Ham Học": bản đầu của Minecraft do một người làm trong khoảng một tuần [F5], 5 năm sau công ty được bán 2,5 tỉ đô [F1].
4. **Câu cà khịa "dùng free" sẽ sai sự thật** với Claude Code: gói Free không có Claude Code [F6]. Câu đùa nên dựa vào chuyện thật: gói 20 đô/tháng [F6] mà đòi làm game "2,5 tỉ đô" [F1], hoặc thanh hạn mức thật trong `/usage` [F7, F8].
5. **Luật tên Minecraft** [F12]: không để "Minecraft" là tên chính hay phần nổi bật của tiêu đề; chỉ dùng để mô tả. Tiêu đề kiểu "Làm game cùng AI – Game Minecraft" là **trái luật**; "Bắt AI làm game kiểu Minecraft…" thì được.
6. Thiết kế kỹ thuật (B11): dặn vai bằng **output style** của Claude Code, thư mục game riêng ngoài xưởng, game một file chạy trên trình duyệt, quay bằng OBS (máy chưa cài).

## B1. Câu hỏi nghiên cứu

- **Câu hỏi chính:** bắt một AI agent (Claude Code) làm game kiểu Minecraft từ con số 0 thì nó làm ra được gì, mất bao lâu, chơi có vui không, đáng mấy điểm?
- **Câu hỏi phụ:**
  1. Các video "AI làm game" nhiều lượt xem kể thế nào, giữ người xem bằng gì, còn bỏ trống chỗ nào?
  2. Đoạn cà khịa nói gì thì vừa buồn cười vừa đúng sự thật (gói, hạn mức, Minecraft)?
  3. Có sự thật nào về Minecraft đáng nhớ để làm "điểm học" của kênh?
  4. Được dùng tên "Minecraft" tới đâu (tiêu đề, mô tả, tag, game)?
  5. Quay, dặn vai, giữ riêng tư thế nào để mọi thứ trên màn hình là thật?
  6. Chấm điểm thế nào cho công bằng và đáng tranh luận?

## B2. Bảng số liệu đã kiểm chứng

> Kịch bản chỉ được dùng số liệu có trong bảng này, trích theo mã `F#`. Số đo lúc quay (thời gian AI làm, số dòng code, số lần nhắc sửa) hiện thẳng trên màn hình nên không cần F#, nhưng phải là số thật của lần quay đó.

| F# | Phát biểu | Số liệu | Nguồn (tên + URL) | Ngày nguồn | Gốc / Thứ cấp | Độ tin cậy |
|---|---|---|---|---|---|---|
| F1 | Microsoft mua Mojang, công ty làm ra Minecraft, giá 2,5 tỉ đô | 2,5 tỉ USD | Microsoft News Center: "Microsoft will acquire Mojang for $2.5 billion" — https://news.microsoft.com/2014/09/15/minecraft-to-join-microsoft/ | 15/9/2014 | Gốc | Cao |
| F2 | Markus "Notch" Persson, người làm ra Minecraft, nắm khoảng 71% Mojang lúc bán | ~71% | Wikipedia "Markus Persson" ("controlled a 71% stake in Mojang at the time") — https://en.wikipedia.org/wiki/Markus_Persson; PC Gamer dẫn GameSpot ghi khoảng 70% (chưa mở được link) | 2014 | Thứ cấp | Trung bình — **không** nói "Notch nhận 1,7 tỉ đô": đó chỉ là phép nhân trước thuế, không phải số được công bố |
| F3 | Minecraft đã bán hơn 350 triệu bản, Mojang xác nhận | > 350 triệu bản | Guinness World Records — https://www.guinnessworldrecords.com/world-records/best-selling-video-game ("When: April 2025"); VGChartz cùng số (chưa mở link) | 4/2025 | Thứ cấp dẫn số của Mojang | Cao. Có blog nói 425 triệu (9/2026) nhưng không tìm được nguồn gốc → **không dùng** |
| F4 | Minecraft là game đầu tiên vượt 300 triệu bản | 15/10/2023 | Guinness World Records (như F3): "surpassed 300 million in sales on 15 October 2023, becoming the first videogame to do so" | 15/10/2023 | Thứ cấp | Cao |
| F5 | Minecraft bắt đầu từ một game tên "Cave Game"; Notch bắt tay làm khoảng một tuần trước khi ra mắt tháng 5/2009 | ~1 tuần; tháng 5/2009 | Xbox Wire (Microsoft): "On May 16, 2009, it all began" · "had begun work on what was initially known simply as 'Cave Game' a week earlier" — https://news.xbox.com/en-us/2024/05/17/minecraft-15-years-most-important-moments/ | 17/5/2024 | Gốc | Cao. Các nguồn lệch ngày (16 hay 17/5) → chỉ nói **"tháng 5/2009"** |
| F6 | Gói Free của Claude không có Claude Code; gói rẻ nhất có Claude Code là Pro | Pro: 20 USD/tháng (17 USD/tháng nếu trả theo năm) | Trang giá Claude, bảng tính năng "Claude Code — No (Free) / Yes (Pro, Max, Ultra)" — https://claude.com/pricing | mở 16/12/2026 | Gốc | Cao. Giá có thể đổi → kiểm lại ngày quay |
| F7 | Gói Pro và Max có giới hạn theo phiên 5 giờ và giới hạn tuần, dùng chung cho Claude và Claude Code | 5 giờ | Anthropic Help Center — https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan ("These limits are shared across Claude and Claude Code") | "Updated this week" (12/2026) | Gốc | Cao |
| F8 | Lệnh `/usage` trong Claude Code hiện thanh mức đã dùng của gói | — | Claude Code Docs — https://code.claude.com/docs/en/costs ("Subscribers see plan usage bars…") | mở 16/12/2026 | Gốc | Cao |
| F9 | Claude Opus 5.5 ra mắt ngày 22/9/2026; Anthropic nói model dẫn đầu về lập trình tự động (agentic coding) trên các bài đo **của họ** | 22/9/2026 | Anthropic — https://www.anthropic.com/news/claude-opus-5-5 | 22/9/2026 | Gốc (lời nhà sản xuất) | Cao về ngày. "Dẫn đầu" là lời hãng tự nói → nếu nhắc phải nói "theo Anthropic". Model thật lúc quay ghi theo màn hình |
| F10 | Oasis (Decart và Etched): AI học từ video chơi Minecraft rồi **vẽ từng khung hình** theo phím bấm, không có code game như thường | ra mắt 31/10/2024 | TechCrunch — https://techcrunch.com/2024/10/31/decarts-ai-simulates-a-real-time-playable-version-of-minecraft ("Trained on videos of Minecraft gameplay, Oasis… generates frames in real time") | 31/10/2024 | Thứ cấp (báo lớn) | Cao |
| F11 | MC-Bench: trang web do một học sinh lớp 12 (Adi Singh) lập; người xem bỏ phiếu chọn công trình Minecraft do AI xây mà không biết AI nào làm | 2025 | TechCrunch — https://techcrunch.com/2025/03/20/a-high-schooler-built-a-website-that-lets-you-challenge-ai-models-to-a-minecraft-build-off | 20/3/2025 | Thứ cấp (báo lớn) | Cao. Bài không nói AI nào dẫn đầu → **không** nói AI nào thắng |
| F12 | Luật dùng tên của Mojang: không dùng "Minecraft" làm tên chính hay phần nổi bật của tiêu đề; chỉ dùng khi cần để mô tả trung thực; video tính là dùng thương mại; không dùng phần mềm, nhạc, âm thanh của họ | — | Minecraft Usage Guidelines — https://www.minecraft.net/en-us/usage-guidelines ("You may not use the Minecraft name as the primary or dominant name or title"; "Ensure that the secondary title… is not the dominant element") — mở bằng curl | mở 16/12/2026 | Gốc | Cao |
| F13 | Một lập trình viên (kênh jdh) làm game kiểu Minecraft không dùng game engine trong 48 giờ; video được 5,4 triệu lượt | 48 giờ; 5.366.435 lượt (16/12/2026) | YouTube — "Making Minecraft from scratch in 48 hours (NO GAME ENGINE)", https://www.youtube.com/watch?v=4O0_-1NaWnY (yt-dlp) | lượt xem 16/12/2026 | Gốc (lời tác giả) | Trung bình — "48 giờ" là tác giả tự nói trong tiêu đề, ⚠ chưa kiểm chứng độc lập; nếu dùng phải nói "theo video của anh ấy" |

**Tổng:** 13 dòng · 11 cao · 2 trung bình (F2, F13) · 0 dòng ⚠ chưa có nguồn.

## B3. Dẫn chứng đắt giá

| D# | Câu chuyện | Vì sao "đắt" | Hình ảnh hóa bằng gì (quay màn hình) | Nguồn |
|---|---|---|---|---|
| D1 | Tháng 5/2009 Notch làm "Cave Game" trong khoảng một tuần; năm 2014 Microsoft mua cả công ty 2,5 tỉ đô, Notch nắm ~71% | Cụ thể, bất ngờ (một người, một tuần → tỉ đô), là "điểm học" duy nhất của tập, và là đạn cho AI cà khịa | Dòng chat của AI; thẻ chữ nhỏ ghi nguồn | F1, F2, F5 |
| D2 | Gói rẻ nhất có Claude Code là 20 đô/tháng — người dùng đòi AI làm ra thứ được mua 2,5 tỉ đô | Phép so sánh buồn cười mà đúng; người xem tự hiểu không cần giải thích | Chat; có thể kèm màn hình `/usage` thật | F1, F6, F8 |
| D3 | Có một loại "AI làm Minecraft" khác: Oasis vẽ từng khung hình, quay đầu là cảnh đổi (video ACN 498 nghìn lượt cười vì chuyện này) | Gỡ hiểu lầm: AI của mình **viết code**, game chạy như game thật | Một dòng chữ ghi chú lúc chạy game (không dùng hình của Oasis) | F10 |
| D4 | Lập trình viên giỏi tự làm game kiểu Minecraft mất 48 giờ (5,4 triệu lượt) | Mốc so sánh cho đồng hồ thật của AI | Thẻ chữ ở phần nhận xét | F13 ⚠ |
| D5 | Ở kênh Beoo14, ChatGPT viết 1.800 dòng trong 7 phút mà chuột bị đảo ngược, đập vỡ được cả nước; người dẫn gọi là "game vật lý Ấn Độ" | Cho thấy **lỗi chính là nội dung** — người xem thích xem AI làm hỏng | Không dùng hình của họ; chỉ là bài học cho cách quay của mình | Video Beoo14 (bậc 4, chỉ minh họa) |

## B4. Góc nhìn phản biện

1. **"Game AI làm toàn rác"** (kênh Runan Gaming có video 32 nghìn lượt "Vì sao game làm bằng AI hay bị chê là rác?"). Dạng mạnh nhất: game kiểu Minecraft là thể loại có vô số bài hướng dẫn mẫu trên mạng, AI làm được chỉ chứng tỏ nó chép mẫu giỏi, không chứng tỏ nó làm được game mới hay. → Cách trả lời trong video: chấm thật, nói rõ chỗ chưa được, không gọi là "game hoàn chỉnh".
2. **"Cà khịa dặn trước là diễn."** Dạng mạnh nhất: người xem thấy AI biết đùa đúng lúc sẽ nghĩ là kịch bản, mất lòng tin vào cả phần làm game. → Ghi rõ "AI đã được dặn cà khịa cho vui" ngay đầu video, hiện file dặn vai 2 giây, không sửa chữ của AI.
3. **"AI sẽ thay lập trình viên"** (SIReal mở video bằng câu này, 930 nghìn lượt). Dạng mạnh nhất ngược lại: một bản thử chạy được trong một buổi khác xa một game bán được; chính Sang Huỳnh nói kết quả 24 giờ của Claude hợp làm bản mẫu (prototype). → Không nói AI thay người; phần nhận xét nói thẳng giới hạn.
4. **Kênh lịch sử đăng video game.** Người đăng ký của Mèo Ham Học đến vì lịch sử; YouTube thử video với họ trước, họ có thể không bấm. Chưa ai biết chắc seri này kéo được khán giả mới hay làm loãng kênh. → Theo dõi riêng lượt xem từ tìm kiếm và trang chủ sau đăng (`STUDIO_RULES.md` mục 6.2).
5. **Bản quyền.** Luật của Mojang chỉ quản tên, hình, âm thanh, phần mềm của họ [F12]; game cùng thể loại (thế giới khối) là chuyện phổ biến. Rủi ro còn lại nằm ở tiêu đề và ảnh bìa (G5).

**Chưa ai biết chắc:** Claude Code làm game này mất bao lâu và ra sao — chỉ biết khi quay; không chạy thử prompt game trước để kết quả trong video là lần đầu thật.

## B5. Hiểu lầm phổ biến & sự thật bất ngờ (nguyên liệu cho hook)

1. **Nhiều người nghĩ** người làm Minecraft giàu nhờ bán từng bản game / **Thực tế:** khoản lớn nhất là bán cả công ty cho Microsoft 2,5 tỉ đô năm 2014, Notch nắm khoảng 71% [F1, F2].
2. **Nhiều người nghĩ** Minecraft ra đời từ một đội lớn làm nhiều năm / **Thực tế:** bản đầu "Cave Game" Notch bắt tay làm khoảng một tuần trước khi ra mắt tháng 5/2009 [F5].
3. **Nhiều người nghĩ** "AI làm Minecraft" là AI vẽ ra game như trong mơ / **Thực tế:** có loại như vậy (Oasis) [F10], nhưng AI agent như Claude Code **viết code**, game chạy trên máy như game thường.
4. **Nhiều người nghĩ** dùng AI gói miễn phí cũng sai AI agent làm game được / **Thực tế:** gói Free không có Claude Code; rẻ nhất là Pro 20 đô/tháng [F6].
5. **Nhiều người nghĩ** code càng dài thì game càng tốt / **Thực tế (minh họa):** 1.800 dòng vẫn đảo ngược chuột (video Beoo14, D5) — không phải số liệu, chỉ để mình đừng khoe số dòng code như thước đo chất lượng.

## B6. Khoảng trống nội dung — đọc đối thủ (`rules.md` mục 7.1)

Đã đọc phụ đề tự động của 6 video (tải bằng yt-dlp ngày 16/12/2026, lưu ở `raw_ref/doi_thu/`, không commit). Video tiếng Anh "ChatGPT vs Gemini vs Claude Make Minecraft from Scratch" (Silas AI, 614 nghìn) **chưa đọc được** (YouTube chặn tải phụ đề, lỗi 429).

| Video (lượt xem 16/12) | Mở bằng gì | Đã kể gì | Ta khác ở cảnh nào |
|---|---|---|---|
| **Beoo14** "Thử Thách 2 AI Tạo Game Minecraft Và Cái Kết Bất Ngờ!" — 592 nghìn, 16,7 phút, kênh 3,5 nghìn người đăng ký, đăng 22/3/2026 | Câu thử thách: ChatGPT đấu Gemini làm Minecraft, giới hạn 40 phút | Giới thiệu model; tua nhanh lúc AI viết có nhạc; khoe thời gian + số dòng code; thử từng chức năng (đi, đập, đặt, ngày đêm, nước); lỗi thành trò cười; nhắc sửa 3 lần; chấm 7/10; xin 100 like mới đưa code; hỏi game tiếp theo | AI của mình có tính cách; một AI tự làm từ A–Z, không chép code tay |
| **LCNQ Làm Game Bằng AI** "Chat GPT đấu với Gemini… Free Fire" — 622 nghìn, 14,4 phút, kênh 29,5 nghìn, 21/12/2025 | "Nhiều anh em bảo làm Free Fire" + 30 phút, chung một prompt | Thời gian AI làm (13 phút 40 giây), 3.515 dòng code; thử điều khiển; chấm "10 điểm"; xin like, chia sẻ | Có điểm học (D1) và câu đùa đúng sự thật |
| **SIReal** "Tôi Làm Game Với ChatGPT…" — 930 nghìn, **3,5 phút**, kênh 31,6 nghìn, 16/2/2023 | Lời hứa "chứng minh AI thay lập trình viên" | Hài tự giễu ("chưa nạp VIP nên ChatGPT bảo lên Google"); để **link chơi thử** trong mô tả, rủ thi điểm cao | Mình dùng agent thật; có thể cũng để link chơi thử (quyết ở G5) |
| **ACN** "Tôi chơi Minecraft tạo ra bởi AI…" — 498 nghìn, 8 phút, kênh 543 nghìn, 16/11/2024 | Vào thẳng cảnh chơi, phản ứng to | Chơi Minecraft do AI vẽ (Oasis); cả video là cười vì cảnh biến đổi kỳ quặc | Game của mình là code thật (D3) |
| **Element X** "I asked an AI to create Minecraft from scratch." — 941 nghìn, 8 phút, kênh 1,03 triệu, 4/1/2023 (tiếng Anh) | "Xem ChatGPT có code được Minecraft không" | Một AI, nhắc nhiều lần, mỗi bản lạ hơn ("this is not Minecraft"); tự tải ảnh khối về dán | Mình không dùng ảnh hay tài sản Minecraft |
| **Sang Huỳnh** "Mình Để Claude Tự Làm Game GTA Việt Nam Trong 24 Giờ" — 92 nghìn, 13 phút, kênh 1,8 nghìn, 21/11/2026 | **Cho xem kết quả ngay 10 giây đầu** (sau 1 giờ, 12 giờ, 24 giờ) | Một AI (Claude) tự làm; bối cảnh Việt Nam (đèo, công an phạt 200.000đ); chấm 9,5/10; hỏi game tiếp theo | Mình có đoạn cà khịa và điểm học; làm trong một buổi |

**Điểm chung của cả 6:** có **giọng người dẫn** suốt video; tiếng cười đến từ lỗi game và phản ứng của người; đều chấm điểm và hỏi "làm game gì tiếp".

**Chưa ai làm:**
1. Cho **AI có tính cách** — mọi câu đùa đều của người dẫn.
2. Nhiều kênh Việt còn **chép code từ khung chat sang VS Code hay Unity** (Beoo14, SIReal); ít ai cho AI agent tự tạo file, tự chạy (chỉ Sang Huỳnh, làm 24 giờ trên Unreal).
3. Kèm **một sự thật đáng nhớ** (D1) — lợi thế "Ham Học" của kênh.
4. Nói rõ được dùng tên Minecraft tới đâu và game của mình không dùng tài sản của họ.

**Rủi ro lớn nhất — không có giọng người:** brief chọn chỉ chữ + tiếng gõ phím. Cả 6 video nhiều lượt đều dựa vào giọng phản ứng; xem 3 phút chơi game không lời rất dễ lướt. Hai cách sửa, đề xuất quyết ở G2 (sửa `voice` trong brief thì G0 phải duyệt lại theo luật lõi mục 4):
- **(a) Chủ kênh tự nói khi chơi** — vài câu phản ứng thật, không cần đọc kịch bản. Thật nhất, giống dạng quen thuộc.
- **(b) Cho AI "nói"** — câu cà khịa và nhận xét của chính AI đọc bằng giọng TTS (giọng khác Tony Hoang để tách khỏi kênh lịch sử). Lạ hơn, hợp tính cách AI, nhưng phần chơi vẫn không có tiếng người.
- Giữ nguyên không giọng thì phải bù bằng: chữ phản ứng ngắn, to, đúng lúc; âm thanh game rõ; cắt rất nhanh; rút phần chơi còn khoảng 2 phút.

## B7. Từ khóa

- **Chính:** AI làm game
- **Phụ:** bắt AI làm game · AI làm game kiểu Minecraft · làm game bằng AI · Claude làm game · Claude Code làm game · AI tạo game 3D · thử thách AI làm game · game làm bằng AI
- **Câu hỏi người xem hay tìm:** AI có làm được game không? · AI làm game mất bao lâu? · Claude hay ChatGPT làm game giỏi hơn? · làm game giống Minecraft bằng AI thế nào?
- **Không dấu:** ai lam game · lam game bang ai · bat ai lam game · claude lam game · ai lam game minecraft
- **Ràng buộc tên** [F12]: "Minecraft" không đứng đầu và không là phần nổi bật của tiêu đề; dùng dạng mô tả "game kiểu Minecraft". Tag có chữ Minecraft chỉ dùng khi đúng nội dung (vd "game kiểu minecraft"), không nhồi.
- Tra gợi ý tìm kiếm của YouTube bằng máy bị lỗi mã hóa tiếng Việt → bảng trên dựa vào tiêu đề video đang có lượt xem (B6), chưa có số lượt tìm.

## B8. Gợi ý 3 góc kể chuyện (chọn ở G2)

| Góc | Hook gợi ý (dòng chat đầu, AI tự trả lời khi quay) | Số liệu chủ lực | Cảm xúc chủ đạo |
|---|---|---|---|
| **1. AI cà khịa nhưng làm thật** (theo brief) | Người: "làm cho t con game kiểu Minecraft, t muốn giàu như ông làm ra nó" → AI có thể đáp kiểu: Microsoft trả 2,5 tỉ đô cho công ty đó, còn anh trả tôi 20 đô một tháng | F1, F6 (F7, F8 nếu đùa về hạn mức) | Buồn cười → tò mò → bất ngờ khi game chạy |
| **2. Một tuần và một buổi** | "Năm 2009, một người làm bản đầu Minecraft mất khoảng một tuần. Tôi cho AI một buổi." — đồng hồ thật chạy suốt video | F5, F13 ⚠ | Hồi hộp, đua giờ |
| **3. Xem kết quả trước** (kiểu Sang Huỳnh) | 2–3 giây đầu là cảnh game đã xong, chữ "AI làm cái này trong … phút", rồi tua lại đoạn chat | Số đo lúc quay | Tò mò "làm sao được vậy" |

**Đề xuất của Claude:** góc 1 làm xương sống, ghép mở đầu của góc 3 (2 giây cảnh game rồi vào chat) để người lướt thấy ngay lời hứa. Điều này đổi một chút điểm lệch 3 của brief (câu mở là chat) → hỏi chủ kênh ở G2. Câu cà khịa là AI tự viết lúc quay; Claude chỉ đưa vào lời dặn vai các sự thật F1, F5, F6 để câu đùa đúng.

## B9. Nguồn tham khảo đầy đủ

**Đã mở được:**
1. Microsoft News Center — "Minecraft to join Microsoft", 15/9/2014 — https://news.microsoft.com/2014/09/15/minecraft-to-join-microsoft/
2. Guinness World Records — "Best-selling videogame" — https://www.guinnessworldrecords.com/world-records/best-selling-video-game
3. Xbox Wire — "The Most Important Moments in Minecraft's First 15 Years", 17/5/2024 — https://news.xbox.com/en-us/2024/05/17/minecraft-15-years-most-important-moments/
4. Claude — trang giá — https://claude.com/pricing
5. Anthropic Help Center — "Using Claude Code with your Pro or Max plan" — https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan
6. Anthropic Help Center — "What is the Max plan?" — https://support.claude.com/en/articles/11049741
7. Claude Code Docs — Costs (`/usage`) — https://code.claude.com/docs/en/costs
8. Claude Code Docs — Output styles — https://code.claude.com/docs/en/output-styles
9. Anthropic — "Claude Opus 5.5", 22/9/2026 — https://www.anthropic.com/news/claude-opus-5-5
10. TechCrunch — Oasis, 31/10/2024 — https://techcrunch.com/2024/10/31/decarts-ai-simulates-a-real-time-playable-version-of-minecraft
11. TechCrunch — MC-Bench, 20/3/2025 — https://techcrunch.com/2025/03/20/a-high-schooler-built-a-website-that-lets-you-challenge-ai-models-to-a-minecraft-build-off
12. Wikipedia — "Markus Persson" — https://en.wikipedia.org/wiki/Markus_Persson
13. Minecraft Usage Guidelines — https://www.minecraft.net/en-us/usage-guidelines (mở bằng curl; công cụ đọc web hết thời gian chờ)
14. YouTube (yt-dlp, 16/12/2026): pxbIqcpMYS8 (Beoo14), hZxgKobpE14 (LCNQ), tqvOqwgqIZc (SIReal), qvs6Zty7q1U (ACN), i_hJZIktgx8 (Element X), e5zQ6mvGQoE (Sang Huỳnh), 4O0_-1NaWnY (jdh), alOzYLBambI (Silas AI — chỉ số liệu, chưa đọc được phụ đề)

**Chưa mở được (chỉ thấy trong kết quả tìm kiếm):** PC Gamer (Notch ~70%), VGChartz (350 triệu bản), trang Minecraft về cập nhật luật thương mại 2023.

## B10. Giả định & giới hạn của hồ sơ

- **Truy cập web:** có (tìm kiếm, công cụ đọc trang, curl, yt-dlp). Không ghi URL nào chưa mở, trừ mục "chưa mở được" ở B9.
- **Phụ đề đối thủ là phụ đề tự động** nên sai chính tả nhiều ("Chat GBT", "măn cơ dắt"); chỉ dùng để hiểu cách kể, không trích lời.
- **Gói Claude của chủ kênh chưa rõ.** Giả định là gói trả phí (đang dùng Claude Code). Câu đùa về gói và hạn mức phải theo gói thật → hỏi khi viết G2.
- **Model lúc quay** ghi theo đúng màn hình Claude Code (máy này đang có Claude Code 2.1.348). F9 chỉ dùng nếu model là Opus 5.5.
- **Lượt xem** lấy lúc tra 16/12/2026, sẽ đổi.
- **Thời gian AI làm, số dòng code, số lỗi:** chỉ biết khi quay; không đoán trước trong kịch bản.
- **Mục tiêu ≥ 5.000 lượt** (`rules.md` mục 0) có cơ sở về đề tài (B6), nhưng video dài của kênh hiện chỉ 11–49 lượt và người đăng ký đến vì lịch sử → đây là thử nghiệm, không phải lời hứa.
- Góc Việt Nam: khán giả Việt, kênh Việt cùng dạng (B6), chữ chat tiếng Việt kiểu người trẻ; không có số liệu riêng về Việt Nam cần dùng.

## B11. Kế hoạch quay & kỹ thuật (Claude chuẩn bị — phần riêng của tập quay màn hình)

1. **Thư mục game riêng, ngoài xưởng** (vd `C:\Users\Public\AI_Game\ep36\`): Claude Code mở ở đó sẽ không nạp `CLAUDE.md` và luật xưởng, đường dẫn trên màn hình không lộ tên người dùng.
2. **Dặn vai bằng output style** của Claude Code: file `.claude/output-styles/<tên>.md` trong thư mục game, đặt `keep-coding-instructions: true` để AI vẫn code như thường, chỉ đổi cách nói; chọn bằng `/output-style` hoặc `/config` trước khi quay (Claude Code Docs, B9 số 8). Lời dặn: gặp đòi hỏi vô lý thì cà khịa 1–2 câu tiếng Việt kiểu người trẻ, không chửi thề, không xúc phạm; không bịa chuyện về tài khoản; được dùng F1, F5, F6; khi được giao việc thật thì làm hết sức. Video hiện file dặn khoảng 2 giây cho minh bạch.
3. **Quyền:** file cài đặt riêng của thư mục game cho AI tự tạo, sửa file trong thư mục để không dừng hỏi giữa chừng; không bật chế độ bỏ qua mọi quyền.
4. **Game một file `index.html`** chạy bằng trình duyệt, âm thanh tạo bằng code → không có file ảnh hay âm thanh lấy từ ngoài, chắc chắn không dính tài sản Minecraft [F12]. Mở bằng Chrome chế độ ứng dụng (không thanh địa chỉ, không dấu trang). Thêm ý này vào prompt ở G2.
5. **Quay:** máy **chưa cài OBS** (có Chrome, Edge). Đề xuất cài OBS Studio (miễn phí): quay đúng cửa sổ terminal và cửa sổ game, thu riêng âm thanh game, khổ 1920×1080. Dự phòng: Xbox Game Bar (Win+Alt+R) quay cửa sổ đang mở kèm âm thanh. Chữ terminal cỡ lớn để đọc được trên điện thoại.
6. **Riêng tư:** bật Không làm phiền (tắt thông báo); không gõ `/status`, `/login` khi quay (có thể hiện email); Claude kiểm từng khung đầu của bản quay trước khi dựng, che chỗ lộ thông tin nếu có.
7. **Chạy thử kỹ thuật bằng việc khác** (vd làm một trang "xin chào") để kiểm quay, quyền, âm thanh. **Không chạy trước prompt game**, để lần trong video là lần đầu thật.
8. **Âm thanh dựng:** tiếng gõ phím, tiếng gửi tin, tiếng thở dài, nhạc lúc tua nhanh tạo bằng ElevenLabs qua ElevenCreative MCP (chủ kênh **chưa đăng nhập**) hoặc thư viện có giấy phép; tiếng game thu thẳng từ game.
9. **Số đo hiện trên màn hình:** đồng hồ thật lúc AI làm, số lần nhắc sửa (tối đa 2), số dòng code nếu cần — nhưng không lấy số dòng code làm điểm (B5 ý 5).
