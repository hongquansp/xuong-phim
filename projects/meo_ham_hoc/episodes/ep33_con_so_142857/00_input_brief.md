---
ep_id: ep33_con_so_142857
file: 00_input_brief
gate: G0
gate_status: approved       # draft | review | approved | changes_requested
approved_by: Chủ kênh       # chỉ chủ kênh — duyệt bằng: /approve <ep_id> G0
approved_at: 2026-12-16
gate_notes: "Chủ kênh duyệt bằng lời trong hội thoại 16/12/2026, nguyên văn: \"duyệt G0, nghiên cứu đi\" — trả lời câu hỏi duyệt G0 kèm 3 ngoại lệ: đề tài toán ngoài ngách lịch sử, lời đọc gọi người xem là \"bạn\" và rủ bấm máy tính, đổi câu kêu gọi cuối mô tả."
created: 2026-12-16
# ---- Thông số tập (máy đọc được — giữ đúng dạng key: value) ----
mode: B                     # A = Remodel từ video mẫu · B = Sản xuất từ chủ đề gốc
format: short               # long (16:9) | short (9:16, ≤ 180 giây) — khớp storyboard_format của kiểu phim
format_id: short_giai_thich # kiểu phim: formats/<id>/ (format.json + rules.md) — /new-ep điền sẵn
language: vi                # ngôn ngữ lời thoại, phụ đề, gói đăng (vi | en) — /new-ep điền theo project.json → channel.language
target_duration_sec: 64     # rules.md mục 3: Short 63–65 giây
sample_url: null            # chế độ B
dna_ref: templates_dna/dna_kechuyen_nghichly_nhanvat_short.json # tùy chọn: templates_dna/dna_xxx.json để mượn nhịp độ (mode B)
char_ref: projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md
topic: "Con số 142857, được đồn là 'mật mã khắc trong kim tự tháp Ai Cập', thật ra là phần lặp lại của phép chia 1 cho 7: nhân với 2–6 thì sáu chữ số chỉ xoay vòng, nhân với 7 ra 999999; chưa thấy nguồn khảo cổ nào ghi con số này trong kim tự tháp; người xem tự kiểm bằng máy tính điện thoại"
main_keyword: "con số 142857"   # từ khóa chính (dùng cho tiêu đề, mô tả, kiểm SEO)
voice: tts                  # human (tự thu) | tts (giọng AI — phải khai báo nội dung tổng hợp nếu giả người thật)
tts_provider: elevenlabs
tts_voice_id: K7ewtjKRNtwwt3lKQ6M0
tts_voice_name: "Tony Hoang"
tts_model: eleven_v4
speech_rate_sps: 3.84       # tốc độ đọc (âm tiết/giây) để ước lượng thời lượng; hiệu chỉnh sau lần thu đầu
publish_date: null          # YYYY-MM-DD
---

# Brief đầu vào — ep33_con_so_142857

> **Chủ kênh xem file này.** Đồng ý thì gõ `/approve ep33_con_so_142857 G0`.
> Claude viết brief theo lời chủ kênh 2026-12-16: *"Làm 1 tập về con số thần thánh bí ẩn liên quan đén kim tự tháp 142857 nhé"*. Chủ kênh chọn: kênh Mèo Ham Học, Short ~64 giây, **lật tẩy tin đồn** kim tự tháp.

## 0. Cần biết trước khi duyệt

- **Chuyện kim tự tháp là tin đồn.** Trang Wikipedia về 142857 (cả trang thảo luận) không nhắc kim tự tháp hay Ai Cập; các bài tiếng Việt lan truyền chỉ nêu giả thuyết, không chỉ ra bức tường hay giấy cói nào. G1 sẽ truy kỹ. Nếu G1 tìm được nguồn đáng tin thì báo lại chủ kênh trước khi viết kịch bản.
- **Phép màu toán học là thật**, máy đã kiểm từng phép tính (bảng dữ kiện bên dưới).
- **Tập này ra ngoài ngách "Lịch sử Việt Nam"** của kênh, giống ep26 (AI agent) và ep32 (Rubik). Có chút lịch sử Ai Cập, nhưng thực chất là toán. Cần chủ kênh chấp nhận ngoại lệ này.
- **Hai ngoại lệ khác, cần duyệt cùng G0:**
  1. Lời đọc gọi người xem là **"bạn"** và rủ bấm máy tính ("Mở máy tính điện thoại, bấm thử đi"). Hồ sơ kênh quy định lời đọc ngôi thứ ba, không gọi người xem. Đây chính là *Điều mới đem thử* của tập (mục 2).
  2. Câu kêu gọi cuối mô tả đổi cho hợp tập, không nói "chuỗi lịch sử Việt Nam". Câu cụ thể chốt ở G5.
- **Điểm yếu so với mục tiêu 100.000 lượt:** Short tiếng Việt về 142857 phần lớn dưới 3.000 lượt; tốt nhất là 39.712 lượt. Nhưng video dài tiếng Việt về con số này có 336.253 và 182.036 lượt, tức là đề tài có người tò mò. Cách "lật tẩy + tự bấm thử" phải gánh phần còn lại (mục 6).
- **Không gắn với phong thủy, sim số đẹp hay "năng lượng vũ trụ"** (có kênh sim phong thủy đang dùng con số này).

## 1. Chế độ sản xuất

- [ ] **A — Remodel từ video mẫu**
- [x] **B — Từ chủ đề gốc:** nghiên cứu → kịch bản mới.

## 2. Ý tưởng

- **Câu hỏi trung tâm:** Con số "bí ẩn của kim tự tháp" 142857 thật ra từ đâu ra, và vì sao nó xoay vòng?
- **`Điều mới đem thử`:** **Người xem tự kiểm tin đồn bằng máy tính điện thoại ngay trong lúc xem.** Lời đọc rủ bấm cùng; màn hình máy tính trong video hiện đúng phím, đúng kết quả người xem sẽ thấy. Chỉ thử một điều này.
- **Hình thức kể:** lật tẩy tin đồn trước mắt người xem. Mở bằng tin đồn, lật ngay bằng chiếc điện thoại, rồi dành phần lớn thời gian cho phép màu thật và lý do của nó.
- **Khoảnh khắc mạnh nhất:** *"Còn nhân bảy…"*, lặng một nhịp, rồi vòng sáu chữ số quay nhanh và **tất cả hóa thành số 9**: 999999.
- **Điểm neo:** kim tự tháp Ai Cập · máy tính trên điện thoại · phép chia và số thập phân vô hạn tuần hoàn (Toán 7; G1 kiểm lại).
- **Câu 1 — ai/cái gì + chuyện gì trái khoáy:** *"Con số bí ẩn của kim tự tháp… bấm một chia bảy là ra."* (15 âm tiết, khoảng 3,9 giây; G2 sẽ rút gọn thêm). Chữ lớn trên hình: **142857**.
- **Câu 2 — sự việc đi tiếp:** *"Mở máy tính điện thoại, bấm thử đi: không phẩy, một bốn hai tám năm bảy, rồi lặp lại mãi."*
- **Câu đáng kể lại:** *"Mật mã kim tự tháp ư? Nó nằm sẵn trong cái máy tính trên điện thoại của bạn."*
- **Ý mang về:** 142857 chỉ là 1 chia 7, và nó xoay vòng vì phép chia cho 7 chỉ có 6 số dư.
- **So sánh đời thường:** **vòng đu quay 6 cabin**. Nhân với 2, 3, 4, 5, 6 giống lên đu quay ở cabin khác: thứ tự các cabin không đổi, chỉ đổi chỗ bắt đầu.
- **Hình khung 0:** vách đá trong lòng kim tự tháp, dòng số **142857** phát sáng như khắc vào đá, góc có nhãn nhỏ **"LỜI ĐỒN"**; một bàn tay chibi giơ điện thoại, màn hình hiện **1 ÷ 7 =**. Tắt tiếng vẫn hiểu: kim tự tháp đấu với cái điện thoại.
- **Dự phòng câu mở:**
  - *"Nhân con số 'kim tự tháp' này với bảy… ra toàn số chín."* Gây tò mò hơn, nhưng để cú lật ra sau.
  - *"Mật mã khắc trong kim tự tháp… là bài toán lớp bảy."* Ngắn, nhưng phải chờ G1 kiểm đúng lớp 7.

| Nhịp | Nội dung | Hình |
|---|---|---|
| Mở (0–4 s) | Con số "của kim tự tháp", bấm 1 chia 7 là ra | Vách đá có 142857 phát sáng + nhãn "LỜI ĐỒN"; điện thoại giơ lên |
| 1 | Bấm thử: 0,142857142857… lặp mãi | Màn hình máy tính dựng bằng mã, phím sáng đúng nhịp lời |
| 2 | Nhân 2: 285714, vẫn sáu chữ số ấy | Sáu chữ số xếp thành vòng tròn, vòng xoay sang chỗ bắt đầu mới |
| 3 | Nhân 3, 4, 5, 6: lần nào cũng xoay vòng | Vòng đu quay 6 cabin, mỗi lần nhân lên một cabin khác |
| **4** | **Nhân 7… (lặng) 999999** | **Vòng quay nhanh dần, cả sáu ô hóa số 9, ánh sáng bùng; cảnh nổi bật nhất tập** |
| 5 | Trên mạng đồn: người Ai Cập giấu nó trong kim tự tháp | Màn hình tin nhắn chuyền tay dựng bằng mã (không tên thật, không logo) |
| 6 | Chưa ai chỉ ra bức tường nào; người Ai Cập cổ viết phân số kiểu khác: 2/7 = 1/4 + 1/28 | Người thư lại chibi chia 2 cái bánh cho 7 người: mỗi người một phần tư và một mẩu nhỏ |
| 7 | Bí mật thật: chia cho 7 chỉ có 6 số dư, hết vòng thì quay lại | Phép chia dài thành vòng 6 số dư, mũi tên chạy vòng |
| 8 | 7 lần 1/7 là 1, tức 0,999… | Vòng số 9 khép lại thành số 1 |
| Kết | Mật mã kim tự tháp nằm sẵn trong điện thoại của bạn | Kim tự tháp mờ dần sau lưng, chiếc điện thoại ở tiền cảnh |

### Bản kể thử (chưa phải kịch bản: 217 âm tiết, ước 60–64 giây kể cả khoảng lặng)

> Con số bí ẩn của kim tự tháp… bấm một chia bảy là ra.
>
> Mở máy tính điện thoại, bấm thử đi: không phẩy, một bốn hai tám năm bảy, rồi lặp lại mãi.
>
> Giờ nhân nó với hai: hai tám năm bảy một bốn. Vẫn sáu chữ số ấy, chỉ xoay vòng. Nhân ba, nhân bốn, nhân năm, nhân sáu: lần nào cũng sáu chữ số ấy, chỉ bắt đầu ở chỗ khác.
>
> Còn nhân bảy… *(lặng)* chín chín chín chín chín chín.
>
> Thế là trên mạng đồn: người Ai Cập giấu nó trong kim tự tháp, như một mật mã. Nhưng chưa ai chỉ ra được nó nằm ở bức tường nào. Mà người Ai Cập cổ đâu có viết phân số kiểu này: hai phần bảy, họ ghi là một phần tư cộng một phần hai mươi tám.
>
> Bí mật thật nằm ở phép chia. Chia cho bảy, số dư chỉ có thể từ một đến sáu. Đi hết một vòng, nó quay về chỗ cũ, nên chữ số cứ xoay mãi như đu quay.
>
> Và bảy lần một phần bảy là một, tức không phẩy chín chín chín… mãi mãi.
>
> Mật mã kim tự tháp ư? Nó nằm sẵn trong cái máy tính trên điện thoại của bạn.

## 3. Khán giả của tập này

- **Ai xem:** người trẻ 13–24 tuổi (hồ sơ kênh), nhất là học sinh đã học số thập phân tuần hoàn; thêm người lớn từng nhận tin nhắn "con số bí ẩn 142857".
- **Đã biết:** kim tự tháp, máy tính điện thoại, phép chia. Nhiều người đã nghe tin đồn 142857. **Chưa biết:** 142857 chính là 1 chia 7; vì sao nó xoay vòng; tin đồn kim tự tháp không có nguồn.
- **Sau khi xem, họ sẽ:** tự bấm 1 ÷ 7 trên điện thoại, rồi đem "mẹo nhân 7 ra 999999" đố bạn bè.

## 4. Thông điệp cốt lõi (1 câu)

> Con số "bí ẩn của kim tự tháp" chỉ là 1 chia 7, và điều kỳ diệu thật của nó ai cũng tự kiểm được bằng chiếc điện thoại.

## 5. Phong cách

- **Giọng điệu:** tò mò, hóm, như đang cùng người xem bóc một tin đồn; nín một nhịp trước 999999; câu cuối nhẹ nhàng, hơi tinh nghịch.
- **Hình:** phong cách chung của kênh, chibi 2D trong cảnh 3D. Nhân vật đều hư cấu: một bạn học sinh cầm điện thoại, một người thư lại Ai Cập cổ chia bánh. Không người thật, không logo hãng điện thoại.
- **Số và máy tính dựng bằng mã** (như khối Rubik ở ep32): màn hình máy tính, vòng 6 chữ số, đu quay 6 cabin, phép chia dài, dòng số trên vách đá. AI không vẽ chữ số.
- **Ảnh AI cần vẽ (sau G3):** khoảng 3–4 nền 3D: lòng kim tự tháp (vách đá trống, không chữ), sân hội chợ có đu quay (cabin trống), góc làm việc của người thư lại Ai Cập, phòng học sinh buổi tối.
- **Âm thanh:** tiếng phím máy tính, tiếng "tách" mỗi lần vòng số xoay, lặng hẳn trước 999999 rồi một tiếng ngân.
- **Giọng đọc:** một người kể, Tony Hoang.

## 6. Yêu cầu riêng & ràng buộc

- **Mục tiêu:** ≥ 100.000 lượt xem (`rules.md` mục 0); ở lại xem ≥ 70%. Là mục tiêu để làm, không phải lời hứa.
- **Bằng chứng có người xem** (YouTube, tra 2026-12-16, 8 từ khóa tiếng Việt và tiếng Anh):
  - Video dài tiếng Việt: *"Dãy Số Thần Kỳ Nhất Thế Giới Hé Lộ Chủ Nhân Của Kim Tự Tháp Giza"* (Thế Giới Cổ Đại, 11:03, 10/2022): 336.253 lượt; *"142857 - Con số thần kỳ chi phối cả nền khoa học của thế giới"* (Sự Thật Kỳ Bí, 4:34, 10/2019): 182.036 lượt. Cả hai đều kể theo kiểu huyền bí.
  - Short tiếng Việt: *"Con số thần bí nhất vũ trụ"* (Toán Thầy Kiên, 1:38): 39.712 lượt; các Short khác từ 2 đến 2.907 lượt.
  - Nước ngoài: BBC News Brasil (4:35): 765.300 lượt; bài hát toán của DorFuchs: 435.847 lượt.
- **Khoảng trống:** chưa thấy video tiếng Việt nào vừa lật tẩy tin đồn kim tự tháp, vừa giải thích **vì sao** con số xoay vòng bằng hình. Các video lớn đều kể kiểu "bí ẩn chưa giải". Công cụ tra không liệt kê hết Shorts.
- **Điểm yếu:** ngoài ngách lịch sử; người theo dõi kênh có thể không quan tâm. Short về con số này chưa video tiếng Việt nào vượt 40.000 lượt.

### Dữ kiện đã thấy khi viết brief (G1 phải kiểm lại từng dòng)

| Dữ kiện | Nguồn |
|---|---|
| 1 ÷ 7 = 0,142857 142857…; 2/7…6/7 là cùng sáu chữ số, bắt đầu ở chỗ khác | Máy tính lại 2026-12-16; Wikipedia "142857" |
| 142857 × 2…6 = 285714, 428571, 571428, 714285, 857142; × 7 = 999999 | Máy tính lại; Wikipedia "142857", "Cyclic number" |
| 142 + 857 = 999; 14 + 28 + 57 = 99 | Máy tính lại; Wikipedia "Cyclic number" |
| Nếu không cho số 0 đứng đầu, 142857 là số xoay vòng duy nhất trong hệ thập phân; cho phép số 0 đứng đầu thì số kế tiếp là 0588235294117647 (từ 1/17) | Wikipedia "Cyclic number" |
| Wikipedia "142857" và trang thảo luận không nhắc kim tự tháp, Ai Cập. Liên hệ thần bí được ghi là hình enneagram của Gurdjieff (sách Ouspensky, 1947) | Wikipedia "142857", "Talk:142857" |
| BBC News Mundo (Dalia Ventura, 3/2026) viết về vì sao 142857 cuốn hút các nhà toán học, dẫn Martin Gardner, *Mathematical Circus* chương 10 | elobservador.com.uy (đăng lại bài BBC Mundo). Chưa đọc toàn bài |
| Bài tiếng Việt "Chuỗi số bí ẩn trong kim tự tháp, giới khoa học 'vắt óc' giải mã": chỉ nêu giả thuyết, không chỉ ra chỗ nào trong kim tự tháp | xaluannews.com |
| Bài tiếng Trung 2019 "世界上最神奇的数字：142857" | secretchina.com. G1 truy xem tin đồn bắt đầu từ đâu |
| Giấy cói Rhind, bảng 2/n: 2/7 = 1/4 + 1/28. Người Ai Cập viết phân số thành tổng các phần "một phần mấy" | Wikipedia "Rhind Mathematical Papyrus 2/n table"; Clark University (D. Joyce) |

- **Câu phải giữ đúng:**
  - **Không nói "người Ai Cập không viết được số 142857".** Họ viết được số nguyên này bằng chữ tượng hình hệ 10. Chỉ nói họ không viết phân số thành số thập phân.
  - Giấy cói Rhind chép khoảng năm 1550 TCN, muộn hơn kim tự tháp Giza khoảng 1.000 năm. Lời đọc nói "người Ai Cập cổ", không nói "người xây kim tự tháp".
  - Cảnh chia bánh chỉ để **giải thích bằng hình** phép 2/7 = 1/4 + 1/28. Không nói giấy cói có bài "chia 2 bánh cho 7 người" nếu G1 chưa thấy.
  - "Chưa ai chỉ ra được bức tường nào": G1 tìm xem bài lan truyền nào nêu chỗ cụ thể; nếu có thì kiểm chỗ đó rồi viết lại câu cho đúng.
  - "Bảy lần một phần bảy là một, tức 0,999…" là đúng. Sẽ có người cãi trong bình luận, nên hình phải giải thích rõ.
- **G1 kiểm thêm:** tin đồn bắt đầu từ đâu, từ năm nào; Toán 7 (chương trình 2018) có dạy số thập phân vô hạn tuần hoàn không; đọc phụ đề 3 video tiếng Việt nhiều lượt nhất (`rules.md` mục 7.1).

Đường dẫn: https://en.wikipedia.org/wiki/142857 · https://en.wikipedia.org/wiki/Talk:142857 · https://en.wikipedia.org/wiki/Cyclic_number · https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus_2/n_table · https://mathcs.clarku.edu/~djoyce/ma105/2byn.html · https://www.elobservador.com.uy/espana/bbc-news-mundo/por-que-el-142857-es-un-numero-magico-que-fascina-los-matematicos-hace-siglos-n6037430 · https://www.xaluannews.com/article/3693519/ · https://www.secretchina.com/news/gb/2019/03/16/887578.html · https://www.youtube.com/watch?v=ICWt9v0hW28 · https://www.youtube.com/watch?v=x4_OvSsi2R0 · https://www.youtube.com/watch?v=WfPSzwwIZ9Q

## 7. Lời kêu gọi (CTA) của tập

- **Giữa video:** — (lời rủ "bấm thử đi" là một phần của cách kể, không phải lời kêu gọi đăng ký).
- **Cuối video:** — ; câu kêu gọi cuối mô tả đổi riêng cho tập (ngoại lệ ở mục 0), chốt ở G5.
- **Bình luận ghim (đề xuất, chốt ở G5):** *"Người đầu tiên tung tin 142857 'khắc trong kim tự tháp': cố tình bịa cho hấp dẫn, hay chỉ nghe nhầm rồi kể lại? 👇"*
- **Video liên quan:** ep32 Rubik (cũng kiểu "tự làm theo được"), khi đã đăng.

## 8. Câu hỏi mở

- **Lúc đăng:** theo `rules.md` mục 6.2, khi kênh đã nguội; xếp sau các Short đang chờ (ep30, ep31). Không gắn ngày lễ nào.
- **Đoạn người Ai Cập chia bánh** (khoảng 8 giây): giữ nếu đủ thời lượng; nếu kịch bản dài quá 65 giây thì cắt đoạn này trước, giữ nguyên khoảnh khắc 999999.
