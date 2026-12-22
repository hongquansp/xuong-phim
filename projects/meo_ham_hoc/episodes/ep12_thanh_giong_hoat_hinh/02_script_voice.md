---
ep_id: ep12_thanh_giong_hoat_hinh
file: 02_script_voice
gate: G2
gate_status: approved       # draft | review | approved | changes_requested
approved_by: "Chủ kênh"     # G2 phải duyệt TRƯỚC KHI THU ÂM
approved_at: 2026-12-06
gate_notes: "Chủ kênh gõ /approve ep12_thanh_giong_hoat_hinh G2 — kịch bản thoại 53 khối, 8 vai"
produced_by: Claude (skill 03)
based_on: 01_research_or_dna.md
dna_ref: null
target_duration_sec: 270
estimated_duration_sec: 284    # estimate-timing --dry (3.84 âm tiết/s); ep11 đo thật bằng ~0,96 lần ước lượng → dự kiến ~270 s
syllables: 944
updated: 2026-12-06
---

# Kịch bản thoại — ep12_thanh_giong_hoat_hinh · Phim hoạt hình Thánh Gióng

> **Cách đọc bảng:** mỗi dòng là một **khối thoại** (`B01`, `B02`…) do **một người nói** (cột **Vai** — luật kiểu phim `phim_hoat_hinh` mục 2). Công cụ lồng tiếng chọn giọng theo đúng tên vai trong `tts_voices` của brief (mục 9).
> - **Thoại đọc:** đúng từng chữ sẽ đọc và hiện ở phụ đề (lời nhân vật có nhãn tên người nói). `[ngừng]` = ngừng ~0,6 giây. Không dùng ký tự `|` và không xuống dòng trong ô.
> - **Gợi ý hình ảnh:** khổ 16:9, tranh Đông Hồ 2D chibi của kênh (`char_lichsu_dong_ho_2d.md`) theo bảng vai `R3_cast_ep11.png` (Gióng 3 tuổi tóc trái đào áo cộc đỏ son nhạt · Gióng thiếu niên (phim này vẽ thành **Gióng lớn — cậu bé ~8 tuổi, bụ bẫm** cho khớp giọng Gióng bé; thêm vào R3_cast_ep12) · tráng sĩ nón sắt + giáp đen ánh thép viền vàng hòe, đai và áo choàng đỏ son · ngựa sắt đen đinh vàng phun lửa · bà mẹ · ông bố · sứ giả · vua Hùng áo vàng · quân Ân giáp xám thép + tím than, mũ chóp lưỡi liềm). **Vai mới: Già làng** — phải có trong bảng vai `R3_cast_ep12` trước khi vẽ cảnh.
>   - `[tách lớp]` = cảnh dựng bằng khuôn `anim_scene`: ảnh nền không nhân vật + nhân vật vẽ trên nền magenta rồi tách nền (nhân vật không có màu tím/hồng; quân Ân có viền tím than → ưu tiên cảnh `[ảnh liền]`, luật kiểu phim mục 3 cho phép với cảnh đông người; tách nền xanh lá chỉ dùng nếu chủ kênh duyệt đề xuất bổ sung luật trong `STATUS.md`). `[ảnh liền]` = một ảnh trọn khung (cảnh đông người, toàn cảnh). `[VEO]` = ứng viên clip chuyển động thật do chủ kênh tạo (chọn 6–10 cảnh ở G3). `[bản đồ]` = khuôn `battle_map` (luật dự án mục 2).
>   - Roi sắt là **thanh sắt cứng, thẳng** (không phải roi da); gãy rồi thì tráng sĩ không còn cầm roi nguyên vẹn. Lên núi Sóc Sơn cởi giáp để lại rồi mới bay. Không máu, không thi thể: giặc ngã, bỏ chạy, giáo mác rơi. Không chữ trong ảnh AI.
> - **Chữ trên màn hình:** ≤ 7 từ; phim nên rất ít chữ — chủ yếu tên phim, câu vè, câu hỏi cuối.
> - **Ghi chú:** cảm xúc / nhịp đọc · mã chi tiết `[F#]` trong bảng B2 của file 01 (truyền thuyết: mọi chi tiết truyện truy về F5 và các dòng khác) · `[B4]` = phần phim dựng thêm (lời thoại, nhân vật phụ), không phải chi tiết truyện.

## Lời hứa & thông điệp
- **Lời hứa của video (người xem được gì):** xem trọn truyền thuyết Thánh Gióng thành một bộ phim hoạt hình có thoại — từ cậu bé ba năm không nói đến người tráng sĩ bay về trời — và nghe chính các nhân vật nói: tiếng gọi mẹ đầu tiên, nỗi lo của cha mẹ, lời già làng gọi cả xóm góp gạo.
- **Thông điệp cốt lõi (1 câu):** Người anh hùng lớn lên từ tình thương và cơm áo của cả làng.
- **Hành trình cảm xúc:** hồi hộp (tiếng loa giặc đến) → ngạc nhiên (đứa trẻ cất tiếng) → thương (ba năm mong con gọi mẹ) → buồn cười (ăn hết ba nồi cơm, áo bung chỉ) → ấm áp (cả làng góp gạo) → choáng ngợp (vươn vai) → căng thẳng (roi gãy giữa vòng vây) → hả hê (tre làng quật giặc) → xúc động (bay về trời, mẹ nhìn theo) → tự hào (hội Gióng còn đến hôm nay).
- **Khung cấu trúc:** khung mặc định skill 03 chuyển sang dạng phim kể chuyện (không có DNA): **cold open** ở khoảnh khắc tiếng nói đầu tiên (0–6%) → đặt cược + lời hứa (B04–B05) → kể xuôi theo các mốc B3 của hồ sơ G1 qua 5 chương → cao trào trận núi Trâu (~65–80%) → đảo chiều cảm xúc: chia tay, bay về trời (~80–90%) → kết: thông điệp + câu hỏi bình luận + dẫn sang ep11 (màn hình kết).

## Kịch bản

| ID | Chương | Vai | Thoại đọc | Gợi ý hình ảnh | Chữ trên màn hình | Ghi chú |
|---|---|---|---|---|---|---|
| B01 | Mở đầu | Sứ giả | Loa loa! Giặc Ân đến rồi! Ai có tài, ra giúp vua! | [VEO hoặc tách lớp] Đường làng Phù Đổng giữa lũy tre, bụi đất cuộn lên: sứ giả cưỡi ngựa nâu phi qua, tay giơ chiếc loa; dân làng ló ra từ cổng tre nhìn theo. Máy lia vào một căn nhà tranh | — | Gấp, vang, như rao giữa làng · cold open · [F5] |
| B02 | Mở đầu | Gióng bé | Mẹ ơi! Mẹ ra mời sứ giả vào đây! | [tách lớp] Trong nhà tranh: cậu bé tóc trái đào áo đỏ son nhạt đang nằm trên chõng tre bỗng ngồi bật dậy, mắt sáng, quay về phía tiếng loa. Ngoài hiên, bà mẹ đang sàng gạo khựng lại | — | Giọng trẻ con trong trẻo, dứt khoát — câu đầu tiên trong đời · [F5] |
| B03 | Mở đầu | Mẹ Gióng | Ông nó ơi! Con nói được rồi! | [tách lớp] Cái nia rơi, gạo vãi tung (hiệu ứng). Bà mẹ chạy vào ôm chầm lấy con; ông bố từ vườn chạy vào, tay còn cầm cuốc, miệng há hốc | — | Mừng đến run, nghẹn · [B4] |
| B04 | Mở đầu | Người dẫn | Lên ba chưa từng nói. Vậy mà cậu bé xin đi đánh giặc, và cả làng đã nuôi cậu thành người anh hùng. | [tách lớp] Hình dừng nhẹ trên gương mặt cậu bé nhìn ra cửa, phía xa là bóng sứ giả bên cổng tre; máy đẩy chậm vào đôi mắt cậu bé | — | **Lời hứa** · chậm lại, gợi tò mò · mở L1 · [F5] [F3] |
| B05 | Mở đầu | Người dẫn | Cậu bé ấy là Gióng. Và câu chuyện bắt đầu từ một vết chân lạ ngoài đồng. | [ảnh liền] Thẻ tên phim trên nền tranh làng Phù Đổng lúc bình minh: lũy tre, mái tranh, cánh đồng; chữ tên phim do khuôn dựng vẽ. Chuyển sang cánh đồng có một vết chân khổng lồ in trên ruộng | THÁNH GIÓNG | Tên phim · ấm, mở ra câu chuyện · mở L2 (vết chân) |
| B06 | Cậu bé không biết nói | Người dẫn | Truyền thuyết kể rằng, ở làng Phù Đổng có hai vợ chồng già hiền lành mà mãi chưa có con. | [tách lớp] Hiên nhà tranh buổi chiều: hai ông bà già áo nâu ngồi bên nhau nhìn lũ trẻ hàng xóm nô đùa ngoài ngõ; bà khẽ thở dài | — | Kể chuyện, chậm, ấm · rào "truyền thuyết kể" · [F5] |
| B07 | Cậu bé không biết nói | Người dẫn | Một hôm ra đồng, bà thấy một vết chân to khác thường. Bà tò mò đặt chân mình vào ướm thử. [ngừng] Về nhà, bà có mang. | [VEO hoặc tách lớp] Bà mẹ đi trên bờ ruộng, dừng trước vết chân khổng lồ, đặt bàn chân nhỏ vào ướm; một luồng sáng vàng nhẹ tỏa lên (hiệu ứng tia sáng) → bà về nhà, tay đặt lên bụng, mỉm cười | — | Chậm, kỳ ảo · ngừng trước "Về nhà" · đóng L2 · [F5] |
| B08 | Cậu bé không biết nói | Người dẫn | Mười hai tháng sau, bà sinh một cậu bé bụ bẫm. Nhưng lên ba tuổi rồi, Gióng vẫn chẳng nói, chẳng cười, đặt đâu nằm đấy. | [tách lớp] Em bé bụ bẫm trong vòng tay mẹ → cậu bé ba tuổi nằm ngửa trên chõng tre, mắt nhìn mái nhà; ngoài cửa sổ, hoa nở rồi lá rụng (thời gian trôi) | — | "Mười hai tháng" nhấn nhẹ · [F5] [F2] [F3] |
| B09 | Cậu bé không biết nói | Mẹ Gióng | Gióng ơi, gọi mẹ một tiếng đi con. Một tiếng thôi cũng được. | [tách lớp] Bà mẹ ngồi bên chõng, cầm chiếc chong chóng lá dừa quay trước mặt con; cậu bé vẫn im lặng nhìn | — | Dịu dàng, mong mỏi, hơi buồn · [B4] |
| B10 | Cậu bé không biết nói | Cha Gióng | Thôi bà nó ạ. Con mình chậm nói thôi, rồi sẽ có ngày nó gọi mình. | [tách lớp] Ông bố đặt tay lên vai vợ an ủi; hai ông bà cùng nhìn con, ánh đèn dầu ấm | — | Trầm, hiền, an ủi · gieo trước tiếng gọi mẹ · [B4] |
| B11 | Tiếng nói đầu tiên | Người dẫn | Theo truyền thuyết, năm ấy giặc Ân kéo đến xâm phạm bờ cõi. Thế giặc rất mạnh, vua Hùng thứ sáu lòng như lửa đốt. | [ảnh liền] Quân Ân giáp xám thép viền tím than, mũ chóp lưỡi liềm, kéo đến như đám mây đen trên đồi xa, cờ xí rợp trời → [tách lớp] điện vua Hùng: nhà vua áo vàng đi đi lại lại | — | Chuyển nhịp căng · rào "theo truyền thuyết" · "Hùng Vương thứ sáu" · [F2] [F5] |
| B12 | Tiếng nói đầu tiên | Vua Hùng | Sứ giả đâu! Giặc Ân đã đến bờ cõi. Hãy đi khắp nơi, tìm cho ta người tài giỏi cứu nước! | [tách lớp] Vua Hùng đứng trước ngai, giơ tay ra lệnh; sứ giả quỳ nhận lệnh rồi lùi ra | — | Uy nghi, gấp · [F5] |
| B13 | Tiếng nói đầu tiên | Người dẫn | Và đó là lúc cậu bé ba năm im lặng bỗng cất tiếng gọi mẹ. | [tách lớp] Nhắc lại khoảnh khắc mở đầu: tiếng loa vọng qua lũy tre, cậu bé ngồi bật dậy trên chõng (dùng lại nền cảnh B02, góc máy khác) | — | Nối về cold open · nhẹ, có ý cười · [F5] |
| B14 | Tiếng nói đầu tiên | Sứ giả | Ai vừa nói thế? [ngừng] Chú bé này nói được như người lớn sao? | [tách lớp] Sứ giả cúi đầu bước qua cửa nhà tranh, sững lại khi thấy chú bé ngồi khoanh chân trên chõng, mặt nghiêm như người lớn | — | Ngỡ ngàng · ngừng ngắn sau câu hỏi đầu · [B4] |
| B15 | Tiếng nói đầu tiên | Gióng bé | Ông về tâu vua, rèn cho ta một con ngựa sắt, một cây roi sắt và một bộ áo giáp sắt. | [tách lớp] Chú bé giơ ngón tay đếm từng món; bong bóng nghĩ hiện lần lượt ngựa sắt, roi sắt (thanh sắt thẳng), áo giáp sắt | — | Trẻ con mà đĩnh đạc — dễ thương chứ không gắt · [F5] |
| B16 | Tiếng nói đầu tiên | Gióng bé | Ta sẽ đánh tan lũ giặc! | [tách lớp] Chú bé đứng phắt dậy trên chõng, chống nạnh, ưỡn ngực | — | Dõng dạc, hơi buồn cười vì quá nhỏ · [F5] |
| B17 | Tiếng nói đầu tiên | Sứ giả | Cháu bé ba tuổi mà đòi đi đánh giặc ư? Ta phải về tâu vua ngay! | [tách lớp] Sứ giả tròn mắt, gãi đầu, rồi vội vàng chạy ra cổng, nhảy lên ngựa | — | Vừa kinh ngạc vừa mừng, vội · [B4] |
| B18 | Tiếng nói đầu tiên | Mẹ Gióng | Con mới ba tuổi đầu, đánh giặc sao được hả con? | [tách lớp] Bà mẹ quỳ xuống ngang tầm con, hai tay nắm vai con, lo lắng | — | Lo, thương · [B4] |
| B19 | Tiếng nói đầu tiên | Gióng bé | Mẹ đừng lo. Con sẽ lớn thật nhanh, kịp đánh giặc mà! | [tách lớp] Chú bé ôm cổ mẹ, cười tươi — nụ cười đầu tiên | — | Hồn nhiên, ấm · mở L3 (lớn kịp bằng cách nào?) · [B4] |
| B20 | Tiếng nói đầu tiên | Sứ giả | Tâu bệ hạ, làng Phù Đổng có một đứa trẻ ba tuổi xin đi đánh giặc! | [tách lớp] Điện vua: sứ giả quỳ tâu, thở hổn hển; vua Hùng nhướng mày | — | Hồi hộp · [F5] |
| B21 | Tiếng nói đầu tiên | Vua Hùng | Đứa trẻ ấy hẳn không phải người thường. Truyền thợ rèn ngày đêm làm cho kịp! | [tách lớp] Vua Hùng mỉm cười, phất tay → lò rèn rực lửa: thợ rèn quai búa, tia lửa bắn (hiệu ứng), ngựa sắt thành hình dần | — | Trầm, quả quyết · [F5] |
| B22 | Cả làng nuôi Gióng | Người dẫn | Người xưa kể, từ hôm ấy, Gióng lớn nhanh như thổi. Cơm ăn mấy cũng không no. Áo vừa mặc xong đã chật. | [tách lớp] Gióng lớn dần qua từng nhịp (bé 3 tuổi → cậu bé ~8 tuổi, bụ bẫm — vẫn giọng Gióng bé); bát cơm hết liền, mẹ xới không kịp | — | Nhịp vui, nhanh · rào "người xưa kể" · [F5] |
| B23 | Cả làng nuôi Gióng | Gióng bé | Mẹ ơi, con ăn hết nồi thứ ba rồi. Con vẫn còn đói! | [tách lớp] Gióng lớn (cậu bé ~8 tuổi, bụ bẫm) ngồi bên ba cái nồi rỗng chồng lên nhau, xoa bụng, chìa bát | — | Hài nhẹ, hồn nhiên · lời thoại [B4] · ăn không no: [F5] |
| B24 | Cả làng nuôi Gióng | Mẹ Gióng | Ăn đi con! Ơ kìa, áo mẹ mới may hôm qua đã bung chỉ rồi! | [tách lớp] Mẹ xới thêm cơm; chiếc áo trên người Gióng căng ra, đường chỉ bung (hiệu ứng "phựt") | — | Thương rồi bật cười · lời thoại [B4] · áo chật: [F5] |
| B25 | Cả làng nuôi Gióng | Cha Gióng | Gạo trong nhà hết sạch rồi bà nó ạ. Nhà mình biết lấy gì nuôi con? | [tách lớp] Ông bố úp ngược chum gạo rỗng, gãi đầu; hai ông bà nhìn nhau lo lắng | — | Lo, thật thà · mở L4 (lấy gì nuôi?) · lời thoại [B4] · [F5] |
| B26 | Cả làng nuôi Gióng | Người dẫn | Hai ông bà làm lụng bao nhiêu cũng không đủ. Đúng lúc ấy, cả xóm kéo đến. | [VEO hoặc tách lớp] Ngõ làng: dân làng nối nhau gánh thúng gạo, ôm rổ cà đi về phía nhà Gióng | — | Chuyển sang ấm áp · [F5] |
| B27 | Cả làng nuôi Gióng | Già làng | Gióng ăn là ăn cho cả làng, đánh giặc là đánh cho cả nước. Bà con ơi, nhà có gì góp nấy! | [tách lớp] Già làng râu tóc bạc, chống gậy tre, đứng giữa sân nhà Gióng giơ tay gọi bà con | — | Ấm, sang sảng · **câu thông điệp** · [B4] (nhân vật phụ dựng thêm) [F5] |
| B28 | Cả làng nuôi Gióng | Người dẫn | Người góp gạo, người góp cà, người nhóm bếp thổi cơm. Đến cả đứa trẻ nhà nghèo nhất xóm cũng ôm sang một quả cà. | [tách lớp] Sân nhà đầy thúng gạo, rổ cà, khói bếp thổi cơm; một em bé gầy đi chân đất rụt rè đặt một quả cà vào rổ, Gióng cúi xuống cảm ơn | — | Ấm, chậm ở câu sau · nhóm bếp, em bé góp quả cà: [B4] · [F5] [F6] |
| B29 | Cả làng nuôi Gióng | Gióng bé | Con cảm ơn bà con! Ăn no rồi, con sẽ đi đánh giặc giữ làng! | [tách lớp] Gióng lớn (cậu bé ~8 tuổi, bụ bẫm) đứng giữa sân, chắp tay cảm ơn; dân làng cười rạng rỡ | — | Biết ơn, hăng hái · đóng L4 · [B4] |
| B30 | Cả làng nuôi Gióng | Người dẫn | Dân gian còn truyền lại câu vè: Bảy nong cơm, ba nong cà. Uống một hơi nước, cạn đà khúc sông. | [tách lớp] Bảy nong cơm trắng, ba nong cà xếp kín sân; Gióng ăn sạch → Gióng cúi xuống bờ sông uống một hơi, mặt nước rút cạn (hiệu ứng hài) | BẢY NONG CƠM, BA NONG CÀ | Đọc như vè, có nhịp · chỉ đọc dị bản phổ biến · [F5] [F6] |
| B31 | Cả làng nuôi Gióng | Sứ giả | Giặc đã đến chân núi Trâu rồi! Ngựa sắt, roi sắt, áo giáp sắt đây! | [VEO hoặc tách lớp] Sứ giả dẫn đoàn người kéo ngựa sắt đen đinh vàng vào làng, theo sau là roi sắt và bộ giáp; dân làng dạt ra hai bên | — | Gấp, dồn dập · re-hook · [F5] [F3] |
| B32 | Vươn vai thành tráng sĩ | Người dẫn | Truyền thuyết kể, Gióng đứng dậy vươn vai một cái, bỗng hóa thành một tráng sĩ cao lớn, oai phong lẫm liệt. | [VEO] Gióng lớn (cậu bé ~8 tuổi, bụ bẫm) đứng dậy giữa sân, vươn vai — thân hình lớn vụt lên trong luồng sáng vàng, thành tráng sĩ cao hơn mái nhà; dân làng ngửa cổ nhìn | — | Chậm, choáng ngợp · rào "truyền thuyết kể" · đóng L3 · [F5] |
| B33 | Vươn vai thành tráng sĩ | Già làng | Trời đất ơi! Gióng nhà ta thành tráng sĩ thật rồi! | [tách lớp] Già làng rơi cả gậy, há hốc; lũ trẻ reo nhảy quanh chân tráng sĩ | — | Kinh ngạc, mừng · [B4] |
| B34 | Vươn vai thành tráng sĩ | Gióng | Mẹ ơi, cha ơi, bà con ơi! Con đi đánh giặc đây! | [tách lớp] Tráng sĩ quỳ một gối trước cha mẹ, cúi chào cả làng | — | Giọng tráng sĩ trầm khỏe — lần đầu nghe giọng lớn · [B4] |
| B35 | Vươn vai thành tráng sĩ | Mẹ Gióng | Con đi, nhớ giữ mình nhé con. Cả làng chờ con về ăn bữa cơm mừng. | [tách lớp] Bà mẹ nhón chân chỉnh lại cổ áo giáp cho con, mắt rưng rưng | — | Nghẹn, thương · [B4] |
| B36 | Vươn vai thành tráng sĩ | Người dẫn | Gióng mặc giáp, cầm roi, nhảy lên lưng ngựa. Ngựa sắt hí vang, phun ra một luồng lửa đỏ rực. | [VEO] Tráng sĩ đội nón sắt, cầm roi sắt thẳng, nhảy lên ngựa sắt; ngựa chồm lên phun lửa đỏ cam rồi lao ra khỏi cổng làng | — | Dồn nhịp · [F5] [F9] |
| B37 | Trận núi Trâu | Người dẫn | Dưới chân núi Trâu, quân Ân đông như kiến, giáo mác dựng lên như rừng. Ai nấy đều nín thở. | [bản đồ] Sơ đồ ngắn: mũi tên đỏ từ Phù Đổng tới chân núi Trâu (nhãn "Sơ đồ minh họa truyền thuyết, không theo tỉ lệ") → [ảnh liền] cánh đồng dưới chân núi thấp phủ kín quân Ân, giáo mác như rừng | — | Hồi hộp, hạ giọng · [F3] [F5] |
| B38 | Trận núi Trâu | Gióng | Giặc Ân kia! Hãy rời khỏi đất này! | [tách lớp] Tráng sĩ ghìm ngựa trên gò cao, roi sắt chỉ thẳng về phía quân giặc; gió thổi tung áo choàng đỏ | — | Dõng dạc, vang · [B4] |
| B39 | Trận núi Trâu | Người dẫn | Ngựa phi đến đâu, lửa phun đến đó. Roi sắt vung lên, giặc ngã rạp như rạ. | [VEO hoặc tách lớp] Ngựa sắt lao qua hàng giặc, lửa phun phía trước; roi sắt quật, giặc ngã chổng vó, khiên giáo văng (nền cuộn, vệt tốc độ, bụi) | — | Nhanh, mạnh · [F5] [F9] |
| B40 | Trận núi Trâu | Người dẫn | Nhưng giữa trận, rắc một tiếng khô khốc. [ngừng] Roi sắt gãy làm đôi! | [tách lớp] Cận roi sắt đập vào hàng khiên, gãy đôi, tia lửa bắn (chớp sáng, rung hình); quân giặc bốn phía ùa tới vây quanh | — | Ngừng trước "Roi sắt" · mở L5 (roi gãy rồi làm sao?) · [F5] |
| B41 | Trận núi Trâu | Gióng | Roi gãy rồi thì đã có tre làng! | [tách lớp] Tráng sĩ ném đoạn roi gãy, quay sang bụi tre bên đường | — | Bình tĩnh, chắc nịch · **câu nối thông điệp** · [B4] |
| B42 | Trận núi Trâu | Người dẫn | Gióng nhổ bật những cụm tre bên đường, quật tới tấp vào quân giặc. Giặc tan tác, vứt cả giáo mác mà chạy. | [VEO] Tráng sĩ nhổ bật cả cụm tre lên, rễ còn bám đất, quật ngang; quân giặc ngã dạt, vứt giáo bỏ chạy (không máu) | — | Hả hê, nhanh · đóng L5 · [F5] |
| B43 | Trận núi Trâu | Người dẫn | Dân gian bảo, lửa ngựa sắt làm cháy xém bờ tre, nên tre đằng ngà mới vàng óng như bây giờ. | [ảnh liền] Bụi tre bị lửa liếm qua chuyển dần sang màu vàng óng → khóm tre đằng ngà vàng óng trong nắng hôm nay | — | Chậm lại, giọng kể · rào "dân gian bảo" · [F9] |
| B44 | Bay về trời | Người dẫn | Giặc tan. Gióng một mình một ngựa phi lên núi Sóc Sơn. | [bản đồ hoặc ảnh liền] Mũi tên đỏ nối tiếp tới Sóc Sơn → tráng sĩ cưỡi ngựa sắt leo lên sườn núi trong ráng chiều | — | Lắng xuống · mở L6 (lên núi để làm gì?) · [F5] |
| B45 | Bay về trời | Gióng | Giặc đã tan rồi. Mẹ ơi, bà con ơi, ở lại bình an nhé! | [tách lớp] Trên đỉnh núi, tráng sĩ quay nhìn về phía làng Phù Đổng xa xa, giơ tay chào | — | Trầm, xúc động · [B4] |
| B46 | Bay về trời | Người dẫn | Chuyện kể rằng, chàng cởi bộ giáp sắt để lại, rồi cả người lẫn ngựa từ từ bay lên trời. | [VEO] Tráng sĩ cởi giáp đặt lên tảng đá, rồi cùng ngựa sắt từ từ bay lên giữa mây và tia nắng (hiệu ứng tia sáng) | — | Chậm, thiêng · đóng L6 · đóng L1 · [F5] |
| B47 | Bay về trời | Mẹ Gióng | Gióng ơi, con đã thành người của cả nước rồi. Mẹ tự hào về con lắm! | [tách lớp] Ở làng, bà mẹ đứng giữa dân làng ngước nhìn trời, nước mắt mà miệng cười; ông bố khoác vai bà | — | Nghẹn mà tự hào · [B4] |
| B48 | Bay về trời | Vua Hùng | Ta phong Gióng là Phù Đổng Thiên Vương. Muôn đời con cháu phải nhớ ơn này! | [tách lớp] Vua Hùng đứng trên thềm điện, quan quân và dân chúng cúi đầu | PHÙ ĐỔNG THIÊN VƯƠNG | Trang trọng · việc vua phong: mạch B3.9 của hồ sơ G1 · tên hiệu: [F2] |
| B49 | Bay về trời | Người dẫn | Dân làng lập đền thờ Gióng ngay tại quê nhà. Đến nay, cứ tháng Tư âm lịch, làng Phù Đổng lại mở hội Gióng. | [ảnh liền] Đền Phù Đổng mái cong giữa cây cổ thụ (cách điệu, không chữ) → hội Gióng: cờ hội, trống, đoàn rước | — | Chuyển sang hiện tại, tươi · "tháng Tư âm lịch" · [F11] |
| B50 | Bay về trời | Người dẫn | Hội Gióng ở đền Phù Đổng và đền Sóc nay là di sản văn hóa phi vật thể của nhân loại. UNESCO ghi danh từ năm hai nghìn không trăm mười. | [ảnh liền] Hội Gióng đông vui, đoàn rước nghi lễ tái hiện trận đánh (cách điệu Đông Hồ, không chữ) | HỘI GIÓNG · DI SẢN NHÂN LOẠI 2010 | Rõ ràng · "UNESCO" để nguyên (ep11 đọc tự nhiên; lệch thì synth --replace) · [F10] |
| B51 | Kết | Người dẫn | Người ta nhớ Gióng với ngựa sắt phun lửa và bụi tre quật giặc. Nhưng trước khi thành tráng sĩ, Gióng đã lớn lên từ những nồi cơm của cả làng. | [tách lớp] Gióng lớn (cậu bé ~8 tuổi, bụ bẫm) ngồi giữa sân đầy nong cơm, dân làng quây quanh cười nói → ngựa sắt bay giữa mây phía trên làng | — | **Thông điệp** · chậm, ấm · nhấn "của cả làng" |
| B52 | Kết | Người dẫn | Bạn thích cảnh nào nhất? Lúc Gióng gọi mẹ, lúc cả làng góp gạo, hay lúc tre làng quật giặc? Kể cho mình nghe ở phần bình luận nhé. | [ảnh liền] Ba khung tranh nhỏ xếp hàng: chú bé gọi mẹ, sân đầy gạo cà, tráng sĩ cầm cụm tre | BẠN THÍCH CẢNH NÀO NHẤT? | CTA bình luận có câu hỏi · vui |
| B53 | Kết | Người dẫn | Có những chi tiết quen thuộc trong phim mà hai bộ sách cổ hơn năm trăm năm tuổi không hề chép. Đó là những chi tiết nào? Câu trả lời đang chờ bạn ngay trên màn hình. | Màn hình kết: nền tranh lũy tre làng Phù Đổng lúc hoàng hôn làm tối dịu, chừa ô trống bên trái cho video đề xuất (ep11) | — | Màn hình kết 12–15 s · dẫn sang ep11 · "hơn năm trăm năm": 1479 và 1492 · [F2] [F3] |

## Vòng lặp tò mò (open loops)
| L# | Câu hỏi treo trong đầu người xem | Mở ở | Đóng ở |
|---|---|---|---|
| L1 | Một đứa trẻ ba tuổi xin đi đánh giặc — rồi cậu bé ấy sẽ ra sao? (vòng lớn nhất) | B04 | B46–B47 (~86%) |
| L2 | Vết chân lạ ngoài đồng liên quan gì đến cậu bé? | B05 | B07 |
| L3 | Mới ba tuổi thì "lớn kịp" đánh giặc bằng cách nào? | B19 | B32 (vươn vai) |
| L4 | Gạo hết sạch, lấy gì nuôi một đứa trẻ ăn mãi không no? | B25 | B27–B29 (cả làng góp gạo) |
| L5 | Roi sắt gãy giữa vòng vây, Gióng làm gì? | B40 | B41–B42 (nhổ tre) |
| L6 | Đánh xong, Gióng lên núi Sóc Sơn để làm gì? | B44 | B46 |

Mốc giữ chân (re-hook) dự kiến: B13 (~0:55, quay về khoảnh khắc mở đầu) · B19 (~1:25, "con sẽ lớn kịp") · B25 (~1:50, hết gạo) · B31 (~2:20, giặc đến núi Trâu) · B40 (~3:05, roi gãy) · B44 (~3:25, lên núi) · B53 (dẫn sang ep11).

## Bản đồ số liệu
| F# | Dùng ở khối | Cách nói trong kịch bản |
|---|---|---|
| F5 | B01, B02, B04, B06–B08, B11–B13, B15, B16, B20–B26, B28, B30–B32, B36, B37, B39, B40, B42, B44, B46 | Cốt truyện bản dân gian phổ biến: vết chân to, mang thai mười hai tháng, lên ba không nói cười, sứ giả tìm người tài, xin ngựa sắt – roi sắt – áo giáp sắt, lớn nhanh như thổi, cả làng góp gạo, vươn vai thành tráng sĩ, roi gãy nhổ tre, lên núi Sóc Sơn cởi giáp bay về trời |
| F2 | B08, B11, B48, B53 | "hơn ba tuổi chưa nói cười"; "vua Hùng thứ sáu"; tên "Phù Đổng Thiên Vương"; sách cổ năm 1479 (không chép roi gãy, nhổ tre) |
| F3 | B04, B08, B31, B37, B53 | nằm ngửa không nói cười; trận ở chân núi Trâu; sách hiệu đính năm 1492 (không chép roi gãy, nhổ tre) |
| F6 | B30 | Câu vè dị bản phổ biến "Bảy nong cơm, ba nong cà / Uống một hơi nước, cạn đà khúc sông" |
| F9 | B36, B39, B43 | Ngựa sắt phun lửa; "dân gian bảo" tre đằng ngà vàng óng vì lửa ngựa sắt làm cháy xém |
| F10 | B50 | Năm 2010, Hội Gióng (đền Phù Đổng và đền Sóc) được UNESCO ghi danh di sản văn hóa phi vật thể đại diện của nhân loại |
| F11 | B49 | Hội Gióng đền Phù Đổng mở vào tháng Tư âm lịch |
| B3.9 | B48, B49 | Vua phong Phù Đổng Thiên Vương; dân lập đền thờ ở quê nhà |
| [B4] | B03, B09, B10, B14, B17–B19, B27–B29, B33–B35, B38, B41, B45, B47 | Lời thoại phim viết mới và nhân vật phụ Già làng, em bé góp quả cà — dựng thêm để kể các mốc trên, không phải chi tiết truyện |

## Phương án hook dự phòng (chủ kênh có thể đổi)
1. **(câu hỏi nghịch lý)** Người dẫn: "Một đứa trẻ ba tuổi, chưa từng nói một lời, làm sao đánh thắng cả một đạo quân?" — hình: chú bé nằm im trên chõng, ngoài lũy tre là bóng quân Ân như mây đen.
2. **(kết quả trước / đặt cược)** Người dẫn: "Cả làng Phù Đổng đã nấu bảy nong cơm cho một đứa trẻ. Và đứa trẻ ấy trả ơn bằng cả một trận đánh." — hình: sân đầy nong cơm, cả làng quây quanh Gióng lớn (cậu bé ~8 tuổi, bụ bẫm).

## Tự kiểm (skill 03 — mọi ô phải ✅ trước khi nộp duyệt)
- [x] Hook: không chào hỏi trước hook; video dài nói rõ lời hứa trước giây 15; Shorts mới có kế hoạch 0–3 s theo luật Short mục 1 (formats/short_giai_thich/rules.md), ý gây tò mò nghe trọn mục tiêu ≤ 2 s/chậm nhất 3 s ở nhịp đọc tự nhiên
- [x] (không áp dụng — video dài) Shorts mới: một lời hứa thống nhất với tiêu đề; hình mở có hành động rõ; chữ gọn một lớp chính; mốc tại G2 được ghi là ước lượng
- [x] ≥ 3 open loops, vòng lớn nhất đóng sau 70% thời lượng
- [x] Câu trung bình ≤ 20 âm tiết, không câu nào > 30 âm tiết
- [x] Không còn từ/cụm trong danh sách cấm của skill 03
- [x] Mọi số liệu có mã `[F#]` khớp bảng số liệu ở file 01
- [x] Thời lượng ước lượng trong ±10% mục tiêu
- [x] (không áp dụng — chế độ B) Chế độ A: `studio.mjs overlap` không phát hiện chuỗi trùng
- [x] Mọi khối có Gợi ý hình ảnh; chữ trên màn hình ≤ 7 từ
- [x] Phim hoạt hình: mỗi khối một vai, tên vai khớp `tts_voices`; lời người dẫn ≤ 60% tổng âm tiết; rào "truyền thuyết kể / dân gian bảo" ở chỗ kỳ ảo; hợp xem cả gia đình

> Số đo khi nộp (Claude, 2026-12-06, sau AI soát): 53 khối · 944 âm tiết · ước lượng 284 s (+5,2% so với 270 s) · người dẫn 59,2% âm tiết · câu trung bình 9,3 âm tiết, dài nhất 22 · thoại nhân vật dài nhất 22 âm tiết (B27 câu thông điệp; B12, B15 21 — giữ, vì là lệnh vua và lời xin đồ sắt quen thuộc) · cả 8 tên vai khớp `tts_voices` · không có cụm cấm. Lời hứa nằm ở B04 ("…cả làng đã nuôi cậu thành người anh hùng"), ước lượng kết thúc ~14–15 s — skill 04 đo lại bằng giọng thật; nếu quá 15 s thì rút khoảng nghỉ giữa các khối mở đầu (audio_sync `--gap`).
