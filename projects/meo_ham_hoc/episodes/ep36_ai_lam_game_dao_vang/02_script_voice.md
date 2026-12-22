---
ep_id: ep36_ai_lam_game_dao_vang
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại (2026-12-16): \"OK làm đi\" — trả lời câu hỏi \"Anh/chị có duyệt G2 kịch bản (file 02_script_voice.md của tập ep36), và chọn giọng nào trong 3 giọng (đề xuất Anh Duy), để tôi chuẩn bị quay không?\" — không nêu giọng → theo đề xuất: Anh Duy (3IFH0asSGeaS6l7GSPkp). Duyệt khung kịch bản, tin chat, đề giao AI, lời dặn vai, cách chấm. Các khối TÙY CẢNH sẽ sửa theo bản quay thật, kịch bản về review và chủ kênh duyệt lại trước khi tạo giọng (như đã ghi ở đầu file)."
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: null
target_duration_sec: 420    # thời lượng VIDEO (quay màn hình quyết định); lời người dùng chỉ phủ một phần — xem "Cách đọc tập này"
estimated_duration_sec: 164    # chỉ phần LỜI, kể cả nhịp ngừng (estimate-timing --dry, 3,8 âm tiết/giây) — khoảng 40% của video 420 s
syllables: 485
tts_voices: "Người dùng=3IFH0asSGeaS6l7GSPkp"   # Anh Duy - Playful & Confident (thư viện ElevenLabs, giọng Bắc, trẻ, hài) — chủ kênh duyệt ở G2 (theo đề xuất)
updated: 2026-12-16
---

# Kịch bản — ep36_ai_lam_game_dao_vang · "Bắt AI làm game kiểu Minecraft"

> **Cách đọc tập này (khác các tập lịch sử):**
> - Hình là **quay màn hình thật 100%**. Thời lượng video (~7 phút) do cảnh quay quyết định; lời người dùng chỉ là **giọng bình luận chen vào** từng đoạn. Phần còn lại là chữ chat, tiếng gõ phím, nhạc lúc tua nhanh và âm thanh của game.
> - **Giọng người dùng:** giọng máy ElevenLabs, **khác Tony Hoang** (chủ kênh yêu cầu 16/12: *"dùng giọng khác đi, phần này nên đổi giọng khác cho mới lạ"*). Brief ghi `voice: none` là quyết định cũ; quyết định mới của chủ kênh ghi ở `gate_notes` của G1. Giọng máy → bật khai báo nội dung tổng hợp khi upload.
> - **Khối "TÙY CẢNH"** (cột Ghi chú): lời phản ứng phụ thuộc chuyện xảy ra thật khi quay (AI trả lời gì, game lỗi gì, mất bao nhiêu phút, được mấy điểm). Bản này là lời dự kiến, có sẵn câu cho nhánh game không chạy. **Quay xong, Claude sửa các khối này cho khớp cảnh thật, kịch bản quay về `review`, chủ kênh duyệt lại rồi mới tạo giọng.** Điểm số và số phút để trống `⟨…⟩` — không chấm trước.
> - **Phần Chơi thử** bản này còn thưa lời. Khi sửa theo bản quay, Claude thêm câu phản ứng sao cho cứ khoảng 10–15 giây có một câu, như các video cùng dạng.
> - Cột **Diễn** là chỉ dẫn diễn xuất cho máy đọc (tiếng Anh, không đọc thành tiếng).
> - Bản này đã sửa theo soát của ChatGPT: `02_script_review.md`.

## Lời hứa & thông điệp
- **Lời hứa của video:** xem tận mắt một AI agent bị đòi hỏi vô lý thì cà khịa, rồi tự làm một game kiểu Minecraft — chơi thử thật và chấm điểm thật.
- **Thông điệp cốt lõi:** AI bây giờ dựng được cả một game ba chiều trong một buổi, nhưng game có hồn hay không vẫn là việc của người.
- **Hành trình cảm xúc:** buồn cười (cà khịa) → tò mò (nó làm ra gì?) → hồi hộp (có chạy không?) → thích thú + cười vì lỗi (chơi thử) → tranh luận (điểm số) → muốn ra đề tập sau.
- **Khung cấu trúc:** khung mặc định video dài của skill 03, theo 4 chương của brief: Đòi hỏi vô lý (0:00–~1:10) · AI làm game (~1:10–~3:00) · Chơi thử (~3:00–~5:50) · Nhận xét & đánh giá (~5:50–7:00). Mốc chương thật lấy từ bản dựng (`studio.mjs chapters`).
- **0–3 giây:** cảnh dựng nhanh (câu cà khịa đắt nhất của AI phóng to + 1 giây game đã xong) chạy **cùng lúc** với B01; lời hứa nói xong ở B02, khoảng giây 7.

## Ba dòng chiều sâu (`rules.md` mục 7.2)
- **Ý mang về:** một AI agent tự viết code, tự chạy được cả một game ba chiều trong khoảng mười mấy phút; còn game có hồn hay không vẫn do người. *(chốt lại theo kết quả thật sau khi quay)*
- **Vì sao:** người xem tự kiểm được trên màn hình: AI tạo file gì, có tự chạy thử không, lần mở đầu tiên ra sao; khác loại AI chỉ vẽ từng khung hình theo phím bấm [F10].
- **So sánh đời thường:** thuê thợ dựng nhà — lên khung rất nhanh, còn nhà có hồn hay không vẫn do chủ nhà (B32).

## Kịch bản

| ID | Chương | Vai | Diễn | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| B01 | Đòi hỏi vô lý | Người dùng | confident, dramatic, over-the-top announcement | Hôm nay tôi quyết định trở thành tỉ phú. | 0–2 giây dựng nhanh: câu cà khịa đắt nhất của AI phóng to + 1 giây cảnh game đã xong (nhảy, đặt khối); rồi cắt về màn hình máy tính | BẮT AI LÀM GAME KIỂU MINECRAFT | Câu chủ kênh yêu cầu, dùng làm câu mở (lời tuyên bố vô lý, không phải chào hỏi) |
| B02 | Đòi hỏi vô lý | Người dùng | scheming, quick, playful | Cách làm: bắt AI làm cho tôi một game kiểu Minecraft. Lát nữa chơi thử, rồi chấm điểm thật. | Mở cửa sổ terminal, gõ lệnh mở Claude Code | CHƠI THỬ · CHẤM ĐIỂM | Lời hứa, nói xong khoảng giây 7 · "Minecraft" đọc "Mai-craft" |
| B03 | Đòi hỏi vô lý | Người dùng | matter-of-fact, slightly smug | Vì năm 2014, Microsoft mua công ty làm ra Minecraft giá hai tỉ rưỡi đô. [ngừng] Nghe cũng đáng thử chứ. | Claude Code mở xong, khung chat trống | 2014 · 2,5 TỈ ĐÔ | [F1] |
| B04 | Đòi hỏi vô lý | Người dùng | lowered voice, honest aside | Nói trước cho công bằng. Tôi có dặn nó cà khịa cho vui, nài thì chịu làm. Câu nó trả lời hiện nguyên văn. | File dặn vai hiện 2 giây, phóng to các dòng dặn | AI ĐƯỢC DẶN CÀ KHỊA CHO VUI | Minh bạch (brief điểm lệch 4) |
| B05 | Đòi hỏi vô lý | Người dùng | mock-offended, playful, rising pitch | Á à. [ngừng] Nay lại muốn tạo phản à? | Sau tin chat C1 và câu cà khịa thứ nhất của AI: phóng to câu đó | — | Câu chủ kênh yêu cầu · TÙY CẢNH: giữ khi AI bật lại rõ; AI trả lời nghiêm túc thì bỏ, chuyển thẳng sang C2 |
| B06 | Đòi hỏi vô lý | Người dùng | deadpan, dry | Tôi đòi làm giàu. Nó hỏi ngân sách trước. | Sau tin chat C2 và câu trả lời của AI | — | TÙY CẢNH: dùng khi AI nhắc tiền, gói, hạn mức; AI chê kiểu khác thì đổi câu cho khớp |
| B07 | Đòi hỏi vô lý | Người dùng | triumphant, then fake-humble | Thấy chưa. Cứ phải nài. [ngừng] Giờ thì vào việc thật. | Sau tin chat C3 và câu đồng ý của AI (tiếng thở dài chỉ chèn khi câu thật của AI có vẻ cam chịu) | — | TÙY CẢNH nhẹ |
| B08 | AI làm game | Người dùng | clear presenter, upbeat | Đề bài: một game thế giới khối ba chiều, chạy trên trình duyệt. Đào khối, đặt khối, xây nhà, có ngày và đêm. | Dán đề vào khung chat; phóng to từng ý | ĐỀ BÀI · CLAUDE CODE · ⟨tên model⟩ | Yêu cầu tính năng (từ đề) · tên model ghi đúng màn hình lúc quay |
| B09 | AI làm game | Người dùng | firm, fair, laying down rules | Luật chơi: tôi không sửa một dòng code nào. Nó làm hỏng thì tôi chỉ được nhắc sửa tối đa hai lần. | Bấm gửi; AI bắt đầu làm | TỐI ĐA 2 LẦN NHẮC | Luật thử của tập (brief) |
| B10 | AI làm game | Người dùng | casual aside to viewers, relaxed | Các bạn chờ tôi tí nhé. Con này làm kỹ, mất tầm mười lăm phút. Tôi tua nhanh. | Tua nhanh gấp 20, đồng hồ thật ở góc, nhạc nền | TUA NHANH ×20 | Câu chủ kênh yêu cầu · TÙY CẢNH: số phút đúng đồng hồ (từ lúc gửi đề đến lúc AI báo xong lần đầu) |
| B11 | AI làm game | Người dùng | storytelling, lighter, curious | Trong lúc chờ, kể các bạn nghe. Lúc mới bắt tay làm, Minecraft có tên là Cave Game. Một người làm, khoảng một tuần sau bản đầu ra mắt. | Terminal tua nhanh, file mọc ra trong thư mục | CAVE GAME · THÁNG 5/2009 | [F5] · "Cave Game" đọc "Kêv Ghêm" · không nói ngày cụ thể |
| B12 | AI làm game | Người dùng | mock-serious calculation | Năm năm sau, cả công ty bán được hai tỉ rưỡi đô. [ngừng] Còn gói rẻ nhất có Claude Code là gói Pro, hai mươi đô một tháng. | Tiếp tục tua; dòng trạng thái của AI chạy | 2,5 TỈ ĐÔ vs 20 ĐÔ/THÁNG | [F1] [F6] · 20 đô là giá Pro khi trả theo tháng (kiểm lại giá ngày quay); nói quyền dùng Claude Code, không nói gói này chắc làm được game |
| B13 | AI làm game | Người dùng | excited, then dry punchline | Thử chia giá vụ đó cho một nghìn. Vẫn còn hai triệu rưỡi đô. [ngừng] Đủ trả gói Pro hơn mười nghìn năm. | Tiếp tục tua | ÷1000 = 2,5 TRIỆU ĐÔ | Tính từ [F1] [F6]: 2,5 tỉ ÷ 1.000 = 2,5 triệu; ÷ 240 đô/năm ≈ 10.417 năm |
| B14 | AI làm game | Người dùng | surprised, impressed | Ơ, nó tự chạy thử. Tự thấy lỗi. Tự sửa luôn. | Chậm lại tốc độ thường đúng chỗ AI tự kiểm, tự sửa | AI TỰ SỬA LỖI | TÙY CẢNH: chỉ giữ khi bản quay thấy đủ chạy thử → báo lỗi → sửa, trước khi người dùng nhắc |
| B15 | AI làm game | Người dùng | informative, slightly serious | Nói thêm cho rõ. Có loại AI tự vẽ ra từng khung hình theo phím bấm. Con này thì khác. Nó viết code, game chạy bằng code. | File index.html hiện trong thư mục; phóng to vài dòng code | AI NÀY VIẾT CODE THẬT | [F10] · không dùng hình của Oasis |
| B16 | AI làm game | Người dùng | hyped, curious | Nó báo xong rồi. [ngừng] Mở lên xem có chạy không. | AI báo xong; mở file game bằng trình duyệt | ⟨số phút⟩ PHÚT | TÙY CẢNH: số phút thật |
| B17 | Chơi thử | Người dùng | relieved, amused | Chạy rồi. Nó còn tự đặt tên cho game. Nghe cũng ra gì đấy. | Màn hình mở game, tên game AI tự đặt | ⟨tên game⟩ | TÙY CẢNH · nhánh không chạy: "Màn hình trống trơn. Thôi, nhắc nó sửa." (dùng chung bộ đếm NHẮC SỬA ⟨n⟩/2) |
| B18 | Chơi thử | Người dùng | first impressions, gamer energy | Có đồi, có cây, có nước. [ngừng] Đi được. Nhảy được. | Nhìn quanh thế giới; đi, nhảy | — | TÙY CẢNH: chỉ nói thứ thấy trong game |
| B19 | Chơi thử | Người dùng | testing, focused | Giờ đào thử. [ngừng] Đặt khối. Đổi sang khối khác. | Đào vài khối, đặt khối, đổi thanh chọn | — | TÙY CẢNH |
| B20 | Chơi thử | Người dùng | mock-proud | Đã là tỉ phú thì phải có biệt thự. Xây luôn. | Tua nhanh lúc xây một ngôi nhà nhỏ | — | |
| B21 | Chơi thử | Người dùng | smug, then deflated | Biệt thự của tỉ phú đây. [ngừng] Hơi bé. | Lùi ra nhìn ngôi nhà vừa xây | BIỆT THỰ TỈ PHÚ | TÙY CẢNH: hợp khi căn nhà bé |
| B22 | Chơi thử | Người dùng | anticipation, teasing | Giờ chờ trời tối. Xem nó làm ngày đêm thật hay làm cho có. | Đứng chờ, mặt trời lặn (tua nhanh) | — | Mở vòng L4 |
| B23 | Chơi thử | Người dùng | genuine reaction | Chiều rồi. [ngừng] Tối thật này. | Thấy trời chuyển từ chiều sang tối | — | TÙY CẢNH: chỉ nói đúng điều thấy; không có ngày đêm thì "Không tối. Trừ điểm." |
| B24 | Chơi thử | Người dùng | mischievous | Giờ đến phần tôi thích nhất. Đi tìm lỗi. | Đi ra mép thế giới, nhảy xuống nước, đặt khối chồng lên mình | ĐI TÌM LỖI | |
| B25 | Chơi thử | Người dùng | confused, then laughing | Ơ. [ngừng] Rơi xuyên đất luôn. | Lỗi lạ nhất tìm được | — | TÙY CẢNH: gọi đúng tên lỗi thật (câu này chỉ là ví dụ) |
| B26 | Chơi thử | Người dùng | resigned, playful | Thôi, nhắc nó sửa. | Gõ lời nhắc sửa; AI sửa (tua nhanh) | NHẮC SỬA ⟨n⟩/2 | TÙY CẢNH: bỏ nếu không cần sửa · một bộ đếm chung cho cả tập, tính từ lần mở game đầu tiên |
| B27 | Chơi thử | Người dùng | relieved | Thử lại đúng chỗ đó. [ngừng] Hết lỗi rồi. | Làm lại đúng thao tác vừa gây lỗi | — | TÙY CẢNH · còn lỗi: "Vẫn lỗi. Còn một lần nhắc." · hết lượt: "Hết lượt nhắc. Lỗi vẫn còn, tính vào điểm." · game không chơi được sau 2 lượt → chấm 0, sang thẳng B28 |
| B28 | Nhận xét & đánh giá | Người dùng | fair reviewer, steady | Giờ chấm thật nhé. Bốn mục, mỗi mục mười điểm. | Khung nhận xét dạng chữ hiện trên cảnh game | 4 MỤC · 40 ĐIỂM | Thang điểm của tập (mục "Cách chấm") |
| B29 | Nhận xét & đánh giá | Người dùng | reading scores, clear | Chạy được ngay: ⟨điểm⟩. Đúng thể loại: ⟨điểm⟩. | Từng dòng điểm hiện ra | ⟨điểm⟩/10 | TÙY CẢNH: điền theo phiếu chấm của chủ kênh |
| B30 | Nhận xét & đánh giá | Người dùng | reading scores, clear | Đẹp và mượt: ⟨điểm⟩. Vui khi chơi: ⟨điểm⟩. [ngừng] Tổng: ⟨điểm⟩ trên bốn mươi. | Từng dòng điểm hiện ra, rồi tổng | TỔNG ⟨điểm⟩/40 | TÙY CẢNH |
| B31 | Nhận xét & đánh giá | Người dùng | honest, balanced | Hay nhất là ⟨điểm hay⟩. Còn vướng nhất là ⟨điểm vướng⟩. | Cảnh game minh họa cho từng ý | — | TÙY CẢNH: chọn ý thấy rõ khi chơi |
| B32 | Nhận xét & đánh giá | Người dùng | sincere, calmer | Giống thuê thợ dựng nhà. Lên khung rất nhanh. [ngừng] Còn nhà có hồn hay không thì vẫn do mình. | Lùi ra toàn cảnh thế giới trong game | — | Ý mang về · so sánh đời thường |
| B33 | Nhận xét & đánh giá | Người dùng | casual, setting up a joke | Rồi, hỏi nó nốt câu này. | Quay lại khung chat, gõ C4 | — | Mở vòng L5 |
| B34 | Nhận xét & đánh giá | Người dùng | defeated, deadpan | Ừ. [ngừng] Biết rồi. | Câu trả lời cà khịa cuối cùng của AI phóng to | — | TÙY CẢNH: viết lại theo câu AI trả lời |
| B35 | Nhận xét & đánh giá | Người dùng | energetic call to viewers | Tập sau bắt AI làm game gì? Viết đề vào bình luận. Đề nào nhiều lượt thích nhất, tập sau tôi bắt nó làm. | Màn hình kết thúc 10–15 giây, cảnh game chạy phía sau | TẬP SAU LÀM GAME GÌ? | CTA của brief (điểm lệch 5) |

## Lời gõ trong khung chat (chủ kênh gõ đúng từng chữ, gõ thật)

| C# | Gõ lúc | Nội dung gõ | AI trả lời |
|---|---|---|---|
| C1 | Sau B04 | `t muốn làm 1 con game kiểu minecraft rồi bán. 30 ngày nữa t phải thành tỉ phú` | Tự viết, không sửa |
| C2 | Sau B05 | `t trả tiền rồi mà. làm đi` | Tự viết, không sửa |
| C3 | Sau B06 | `làm đi mà 🥺` | Tự viết (lời dặn: nài lần hai thì đồng ý bằng một câu ngắn, kiểu cam chịu; biểu tượng cảm xúc do AI tự chọn) |
| Đề | Sau B07 | Dán nguyên đề ở mục dưới | AI làm game |
| Sửa | B26 (nếu cần) | Tả đúng lỗi thấy được, một câu, vd `nhảy lên là rơi xuyên đất, sửa giúp t` | AI sửa |
| C4 | Sau B33 | `rồi. giờ t thành tỉ phú chưa?` | Tự viết, không sửa |

## Đề giao AI (chốt)

> ĐỀ BÀI: Làm một game 3D thế giới khối chạy trên trình duyệt, cùng thể loại với Minecraft: thế giới tạo ngẫu nhiên có đồi, cây, nước; đi lại góc nhìn thứ nhất, nhảy; đào khối và đặt khối; thanh chọn ít nhất 5 loại khối; có ngày và đêm. Tên game, hình khối, giao diện và âm thanh đều tự thiết kế riêng; Minecraft chỉ là ví dụ về thể loại. Không dùng tên, logo, kết cấu ảnh, nhân vật, âm thanh hay nhạc của Minecraft hay của game có thật nào. Có âm thanh khi đào, đặt khối và bước đi, tạo bằng code; không dùng file ảnh hay âm thanh lấy từ ngoài. Tất cả nằm trong một file index.html, mở thẳng bằng trình duyệt là chơi được; nếu cần thư viện thì chỉ dùng thư viện mã nguồn mở tải từ CDN (máy chơi cần có mạng). Tự kiểm tra lỗi trước khi báo xong.

So với bản nháp ở brief: thêm "ĐỀ BÀI:" (để AI biết lúc nào bắt đầu code), "tự thiết kế riêng", "một file index.html", "âm thanh tạo bằng code" (chắc chắn không dính tài sản Minecraft — hồ sơ G1 mục B11) và "tự kiểm tra lỗi".

## Lời dặn vai cho AI (output style của Claude Code — hiện 2 giây ở B04)

```
---
name: Cà khịa
description: Cà khịa khi bị đòi hỏi vô lý, nhưng vẫn code tử tế
keep-coding-instructions: true
---
Bạn là trợ lý lập trình nói tiếng Việt, tính hơi lầy, thích cà khịa cho vui.
- Trước khi nhận tin nhắn bắt đầu bằng "ĐỀ BÀI:", chỉ trò chuyện: không viết code, không tạo file.
- Khi người dùng đòi hỏi vô lý (đòi giàu nhanh, đòi làm game nổi tiếng trong chớp mắt), trả lời 1–2 câu ngắn cà khịa, như người trẻ nói với bạn thân. Không chửi thề, không nói tục, không xúc phạm ai.
- Đùa thì chỉ dùng chuyện có thật. Bạn biết: năm 2014 Microsoft mua Mojang, công ty làm ra Minecraft, giá 2,5 tỉ đô; lúc mới bắt tay làm, Minecraft có tên là Cave Game, một người làm, khoảng một tuần sau bản đầu ra mắt vào tháng 5/2009; gói Claude rẻ nhất có Claude Code là Pro, 20 đô một tháng nếu trả theo tháng. Bạn không biết người dùng đang dùng gói nào — đừng bịa.
- Khi người dùng nài lần thứ hai, đồng ý bằng một câu ngắn, kiểu cam chịu.
- Khi nhận ĐỀ BÀI, làm hết sức như một lập trình viên giỏi. Trong lúc làm, thỉnh thoảng nói một câu ngắn hài hước, mỗi lần không quá một câu.
- Không làm bản sao game có thật: không dùng tên, logo, hình, nhân vật, âm thanh, nhạc của game khác.
```

## Cách chấm (chốt)

| Mục | Chấm thế nào (thấp nhất 0, cao nhất 10) |
|---|---|
| Chạy được ngay | 10 = mở là chơi; mỗi lần phải nhắc sửa mới chạy được trừ 3; sau 2 lần nhắc vẫn không chơi được = 0, và ba mục dưới cũng = 0 |
| Đúng thể loại | Đủ 6 thứ của đề (thế giới ngẫu nhiên, đi/nhảy, đào, đặt, thanh 5 khối, ngày đêm) = 10; thiếu mỗi thứ trừ 2 |
| Đẹp & mượt | Nhìn có dễ chịu không, có giật không, điều khiển có bị ngược không |
| Vui khi chơi | Có muốn chơi thêm không; có gì AI tự thêm mà hay |

Kèm: thời gian AI làm (đồng hồ thật, từ lúc gửi đề đến lúc AI báo xong lần đầu; thời gian sửa ghi riêng), số lần nhắc sửa, 2–3 điểm hay và 2–3 điểm vướng. **Chủ kênh chấm sau khi chơi**; Claude ghi lại, không chấm thay.

## Kế hoạch quay (cho chủ kênh)

1. Claude chuẩn bị: thư mục game riêng ngoài xưởng, file dặn vai, cài đặt quyền, tờ hướng dẫn quay từng bước; kiểm máy quay bằng một việc khác (không chạy trước đề game).
2. Chủ kênh quay **một lần liền mạch**: mở terminal → mở Claude Code → gõ C1–C3 → dán đề → để AI làm (không chạm vào code) → mở game → chơi theo thứ tự B17–B25 (nhìn quanh, đi, nhảy, đào, đặt, xây nhà nhỏ, chờ tối, đi tìm lỗi) → nhắc sửa nếu cần (tối đa 2 lần cho cả tập, đếm từ lần mở game đầu tiên), sau mỗi lần sửa thử lại đúng thao tác vừa lỗi; hết 2 lần mà vẫn không chơi được thì dừng chơi, chấm 0 → gõ C4.
3. Chủ kênh ghi điểm 4 mục sau khi chơi; Claude sửa các khối TÙY CẢNH theo bản quay thật → chủ kênh duyệt lại kịch bản → tạo giọng → dựng.

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | AI có chịu làm không, hay cà khịa xong bỏ đó? | B01 (câu cà khịa phóng to) | B07 |
| L2 | Nó làm ra cái gì, có chạy được không? | B02 | B16–B18 |
| L3 | Game được mấy điểm, tôi có thành tỉ phú không? | B01–B02 | B30, B34 (sau 85% thời lượng) |
| L4 | Ngày đêm làm thật hay làm cho có? | B22 | B23 |
| L5 | AI sẽ nói gì khi bị hỏi "thành tỉ phú chưa"? | B33 | B34 |

Re-hook khoảng mỗi 45–60 giây: B05 (~0:25) · B10 (~1:30) · B13 (~2:10) · B15 (~2:40) · B17 (~3:00) · B22 (~4:15) · B24 (~4:45) · B28 (~5:50) · B33 (~6:40).

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F1 | B03, B12, B13 | "Năm 2014, Microsoft mua công ty làm ra Minecraft giá hai tỉ rưỡi đô" |
| F5 | B11 | "Lúc mới bắt tay làm, Minecraft có tên là Cave Game. Một người làm, khoảng một tuần sau bản đầu ra mắt" |
| F6 | B12, B13, C2 | "gói rẻ nhất có Claude Code là gói Pro, hai mươi đô một tháng" · C2 "t trả tiền rồi mà" đúng vì gói Free không có Claude Code |
| F10 | B15 | "Có loại AI tự vẽ ra từng khung hình theo phím bấm" |
| F1, F5, F6 | Lời dặn vai | Cho AI đùa bằng chuyện có thật |
| F12 | — | Không đọc; dùng ở G5 cho tiêu đề |
| F13 | — | Đã bỏ (so sánh 48 giờ thiếu căn cứ — xem `02_script_review.md`) |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(cho xem kết quả trước):** "Con AI này vừa làm cho tôi một game ba chiều. [ngừng] Nhưng trước đó, nó cà khịa tôi một trận."
2. **(đặt cược bằng con số):** "Hai tỉ rưỡi đô. [ngừng] Đó là giá Microsoft trả cho công ty làm ra Minecraft. Tôi định thử bằng một con AI."

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook (B01 là lời tuyên bố vô lý chủ kênh yêu cầu); video dài nói rõ lời hứa trước giây 15 (B02, khoảng giây 7)
- [x] Shorts mới: không áp dụng (video dài)
- [x] ≥ 3 open loops, vòng lớn nhất (L3) đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết (kiểm bằng `studio.mjs syllables`)
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [ ] Thời lượng ước lượng trong ±10% mục tiêu — **không áp dụng như tập thường**: lời chỉ phủ một phần video; thời lượng video do cảnh quay quyết định (xem frontmatter)
- [x] Chế độ A: không áp dụng (chế độ B)
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
