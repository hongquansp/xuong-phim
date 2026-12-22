---
char_id: char_oops_trio_2d
status: review             # draft | review | approved — chỉ chủ kênh duyệt
version: 3
approved_by: null
approved_at: null
created: 2026-12-06
niche: Hài du hành thời gian — lịch sử phát minh & khoa học, tiếng Anh, Short 9:16 + video ngang 16:9
render_style: 2.5D — nhân vật người que đầu khối đồ chơi 3D (đầu gỗ sơn bóng, quần áo nỉ, tay chân nét mực) tách lớp, đặt trên nền vẽ riêng kiểu 3D cách điệu. Lịch sử chọn: 2D phẳng nét đậm (khi tạo dự án) → phương án B "2.5D" (khảo sát T-032) → "Kiểu 2: khối đồ chơi 3D" (T-034), cùng ngày 2026-12-06
ref_dir: projects/professor_oops/characters/char_oops_trio_2d/
---

# Kinh thánh nhân vật — Bộ ba Professor Oops (người que đầu khối đồ chơi, nền 3D cách điệu)

> **Đã chốt với chủ kênh:**
> - Thầy là **nhân vật hư cấu**, không vẽ theo mặt người thật nào. Thầy đi cùng **2 học trò**: một đứa nghiêm túc, đeo kính, tỉnh bơ vặn lại thầy (Mia); một đứa nghịch ngợm, ham ăn (Leo). Tên hai học trò vẫn là đề xuất của Claude.
> - **Nền 2.5D** (phương án B sau khảo sát kênh mẫu T-032): "OK thực hiện như bạn đề xuất nhé".
> - **Kiểu nhân vật (bản 3, 2026-12-06):** chủ kênh chê bản 2 "cơ bản quá… video làm dạng người que với phần người đầu chỉ là các khối thôi mà", xem 3 biến thể rồi chọn **"Kiểu 2: khối đồ chơi 3D"**.
>
> **Bản 3 thay toàn bộ phần nhân vật** (mục 1–3, 5–7) của bản 2: bỏ khuôn đầu tròn thân hạt đậu, bỏ luật "không bao giờ vẽ nhân vật kiểu 3D". Phần nền (mục 3 cuối, mục 4, khối BACKGROUND_*) giữ nguyên bản 2.
>
> **Mục đích:** mọi cảnh của mọi tập dùng chung một khuôn nhân vật. Bộ ba **không vẽ lại mỗi tập**: dùng thư viện tư thế đã tách nền ở mục 9. Skill 04 chép nguyên văn các khối prompt ở mục 7 khi cần vẽ tư thế mới hoặc nhân vật lịch sử, luôn kèm ảnh tham chiếu.
> **Luật dự án** (`rules.md` mục 5): mỗi khối prompt tiếng Anh có bản dịch tiếng Việt ngay bên dưới.

## 1. Khối đầu và mặt

Mỗi nhân vật có **một khối đầu hình học riêng**, nhìn bóng dáng là nhận ra ai. Đầu cao khoảng **1/3 chiều cao người**.

| Nhân vật | Khối đầu | Tóc | Dấu riêng trên mặt |
|---|---|---|---|
| Professor Oops | **Hình trứng**, phình ở dưới, da sáng ấm | Mũ tóc nỉ nâu sẫm xoăn tít, **một lọn lò xo dựng đứng** trên đỉnh (rũ xuống khi buồn) | Ria mép nỉ nâu sẫm rậm hình chổi |
| Mia | **Vuông bo góc**, da nâu | Mũ tóc đen, **hai búi nỉ tròn** ở hai góc trên | Kính tròn gọng kim loại mảnh, mắt lim dim tỉnh bơ |
| Leo | **Tam giác ngược** (rộng trên, cằm nhọn), da ngăm sáng | Tóc đen **dựng lởm chởm** dọc cạnh trên | Tàn nhang hai má |
| Nhân vật lịch sử | Mỗi người **một khối khác** bộ ba (trụ, hộp chữ nhật đứng, bầu dục ngang…) | Theo thời kỳ, bằng nỉ | Đạo cụ/trang phục đúng thời kỳ |

- **Chất liệu đầu:** gỗ sơn bóng kiểu đồ chơi, dựng như ảnh 3D, ánh đèn studio mềm, có chút phản chiếu.
- **Mặt:** nét sơn đen **phẳng** vẽ trên khối — mắt bầu dục trắng to, con ngươi đen tròn có chấm sáng; lông mày sơn dày (**công cụ diễn chính**); mũi nét nhỏ; miệng nét đơn. La hét: miệng mở to, răng là một dải trắng liền.
- **Không má hồng, không màu hồng/tím trên nhân vật** (tách nền magenta sạch — luật kiểu phim hoạt hình mục 3).

## 2. Thân

- **Người que:** tay chân là **nét mực đen gần như đen tuyền, mảnh, vẽ tay** ở mọi chỗ lộ ra ngoài quần áo.
- **Bàn tay:** bao tay đen đặc (có ngón cái), không vẽ từng ngón. **Bàn chân:** nét que ngắn bẹt, không giày.
- **Quần áo:** mảnh **nỉ** nhỏ kiểu đồ thủ công mặc trên thân que; đạo cụ là đồ chơi 3D nhỏ.
- Không dùng thân viên nang, không tay chân ống tròn dày.

## 3. Màu, chất liệu, nền

- **Bảng màu cố định:**

| Dùng cho | Màu |
|---|---|
| Thầy — áo khoác nỉ | xanh ngọc `#17A398` |
| Thầy — khăn quàng nỉ | đỏ cà chua `#E8432E` |
| Thầy — tóc, ria | nâu sẫm `#5A3A22` |
| Mia — hoodie nỉ | vàng mù tạt `#FFC82E` (ảnh thực tế ra vàng nghệ ấm — chấp nhận) |
| Mia — quần short | xanh jean |
| Leo — áo phông nỉ | xanh lá `#3DBE5A` |
| Leo — quần short | nâu |
| Máy Chrono-Clicker | xám bạc `#B8C0C8`, nút đỏ `#E8432E`, đèn xanh lá |
| Da (khối đầu) | Thầy `#F2C9A0` · Mia `#8D5A3B` · Leo `#E1B48A` |
| Tay chân | đen gần tuyền `#1F1A17` |

- **Nền cảnh (2.5D, giữ từ bản 2):** vẽ **riêng, không có nhân vật**, kiểu **3D cách điệu** — hình khối bo tròn, đơn giản như mô hình đồ chơi, ánh sáng ấm có hướng rõ, bóng mềm, **xóa phông nhẹ** phía xa, **không viền đen**.
  - Độ bão hòa nền **thấp hơn nhân vật một bậc**; tránh trong nền các màu riêng của bộ ba (xanh ngọc, đỏ cà chua, vàng mù tạt, xanh lá tươi) ở mảng lớn.
  - Chừa **khoảng trống** ở vùng nhân vật sẽ đứng (giữa đến 1/3 dưới khung dọc) — sàn/mặt đất rõ ràng để đặt nhân vật.
  - Ánh sáng nền theo cảm xúc cảnh: ấm vàng khi tự tin/thành công, lạnh xanh khi lén lút/đêm, cam khói khi tai nạn.
  - Nhân vật ghép lên nền bằng ảnh tách lớp (mục 9) + **một bóng tiếp đất mềm** dưới chân do khuôn dựng vẽ (`anim_scene`, `shadow`).

## 4. Bối cảnh và máy quay

- **Ba cỡ cảnh chuẩn:**
  - cỡ trung (từ đầu gối trở lên) cho cảnh thoại;
  - toàn cảnh cho cảnh "tai nạn";
  - cận mặt cho phản ứng.
- **Góc máy:** ngang tầm mắt.
- **Short 9:16:** nhân vật đứng ở khoảng giữa đến 1/3 dưới khung. Chừa vùng an toàn: trên 8%, dưới 20% cho phụ đề (luật kiểu phim Short mục 2).
- **Máy quay luôn chuyển động:** mỗi cảnh có ít nhất một chuyển động máy (đẩy máy chậm, lia, xoay nhẹ) và nền/nhân vật/tiền cảnh trượt lệch nhau để tạo chiều sâu — do Remotion làm. Cảnh lớn (sập đổ, cổng thời gian mở, máy móc vận hành) có thể dùng 1–2 clip Veo/Flow mỗi Short, chỉ khi **không cần cận mặt** nhân vật.
- **Cảnh có bộ ba = `anim_scene`** (skill 05): nền không nhân vật + lớp nhân vật lấy từ thư viện tư thế (mục 9), mỗi lớp ghi `role` đúng tên vai để nhún khi nói. Đổi tư thế = lớp cũ `exit: none` + lớp mới `enter: none` cùng một khung.
- **Đề xuất:** cổng thời gian (vòng xoáy) và tiếng động (BONK!, ZAP!) do khuôn dựng Remotion vẽ, không để AI vẽ. Như vậy hình giữ đồng nhất, chữ không sai.

## 5. Bảng vai — phục trang — giọng

Tên ở cột "Vai" là tên viết trong cột **Vai** của kịch bản và trong `tts_voices` (`rules.md` mục 3). Giọng cố định của bộ ba nằm ở `project.json → voice.cast_voices` — `/new-ep` tự chép vào brief.

| Vai | Tính cách | Dấu hiệu nhận ra | Màu riêng | Giọng (ElevenLabs) |
|---|---|---|---|---|
| **Professor Oops** (thầy) | Tự tin thái quá, hậu đậu. Gây họa xong thì cười trừ rồi nhận công | Cao nhất. Đầu trứng, lọn tóc lò xo, ria chổi. Áo khoác nỉ xanh ngọc dài tới gối, khăn đỏ cà chua. Luôn cầm máy **Chrono-Clicker** | Xanh ngọc + đỏ cà chua | Callum — Husky Trickster (đàn ông trung niên, Mỹ) |
| **Mia** (học trò 1, tên đề xuất) | Nghiêm túc, mọt sách, mặt tỉnh bơ, hay ôm mặt bất lực. Là người "kiểm chứng sự thật" cuối tập | Khoảng 13 tuổi. Đầu vuông bo góc, hai búi tóc, kính tròn. Hoodie nỉ vàng, quần short jean, chân que. Ôm sổ tay gáy lò xo | Vàng | Laura — Quirky Attitude (nữ trẻ, Mỹ), nâng cao độ ×1,06 |
| **Leo** (học trò 2, tên đề xuất) | Nghịch ngợm, ham ăn, sờ mó mọi thứ, hay gây thêm rắc rối nhỏ | Khoảng 11 tuổi, **thấp nhất**. Đầu tam giác ngược, tóc lởm chởm, tàn nhang. Áo phông nỉ xanh lá, quần short nâu, tay chân que. Tay luôn cầm thanh ăn vặt | Xanh lá | **Liam (nam trẻ, Mỹ), nâng cao độ ×1,25** — phương án B, chủ kênh chọn 2026-12-06 ("Đổi giọng Leo sang phương án B đi") thay cho Jessica ×1,15 (nghe giống bé gái); nghe thử ở mục 9 |
| **Nhân vật lịch sử** (mỗi tập một người: Archimedes, Newton…) | Theo hồ sơ nghiên cứu G1 | Cùng khuôn mục 1–3, **khối đầu khác bộ ba**. Nhận ra qua trang phục nỉ, kiểu tóc và đạo cụ đúng thời kỳ. **Không chép một bức chân dung hay ảnh cụ thể** | Mỗi tập một màu riêng, không trùng màu bộ ba | Chọn trong kho `voice.guest_voices` của `project.json`, ghi ở frontmatter kịch bản (skill 03) |

**Máy Chrono-Clicker** (đạo cụ cố định): cỡ chiếc điều khiển TV dày, thân xám bạc kiểu đồ chơi, **một nút đỏ lớn**, ăng-ten ngắn có đèn xanh lá. Bốc khói xám khi hỏng. Không có chữ hay số trên máy.

## 6. Bộ tư thế & biểu cảm

- **Đã có (thư viện mục 9, 12 tư thế):**
  - Thầy: tự tin chống nạnh giơ máy · hoảng hốt giơ hai tay · bấm nút · cười trừ gãi đầu · nhảy ôm gối kiểu bom nước · trượt ngửa vung tay (2 tư thế này thêm ở ep01, 2026-12-06) · ngồi bệt nện bóng vào máy · lau bóng bằng khăn quàng · cúi người giơ búa · vác búa khổng lồ cười ngượng (4 tư thế này thêm ở ep02, 2026-12-06).
  - Mia: tỉnh bơ ôm sổ · ôm trán nhăn mặt · giơ tay giảng giải · hốt hoảng.
  - Leo: háo hức giơ đồ ăn · nhai phồng má · giật mình nhảy lên · cười toe giơ ngón cái.
- **Nên vẽ thêm dần** (khi một tập cần — skill 04 viết prompt ở `03_cast_prompts.md`, vẽ xong thì **bổ sung vào thư viện**): thầy lén lút núp, thầy mặt đen nhẻm vì khói, thầy bỏ chạy, thầy tự hào chỉ tay lên; Mia ghi chép, Mia cười nhẹ; Leo tò mò sờ đồ vật, Leo lí nhí xin lỗi; ảnh há miệng (`file_talk`) cho tư thế dùng nhiều.
- **Ký hiệu:** giọt mồ hôi, vạch hoảng, sao chóng mặt, làn khói — chỉ vẽ bằng hình, **không có chữ**.

## 7. Khối prompt (tiếng Anh — skill 04 chép nguyên văn)

<a id="STYLE_ANCHOR"></a>
**STYLE_ANCHOR**
```
mixed-media cartoon character: the HEAD is a glossy 3D-rendered painted wooden toy block shape with soft studio lighting and subtle reflections (about one third of the total height); the face is simple flat black painted marks on the block (big white oval eyes with round black pupils and small white highlights, thick painted eyebrows, small simple nose, simple mouth); the body is thin hand-drawn near-black ink stick lines wherever limbs show, with solid near-black mitten hands and short flat stick feet; clothing is small stylized 3D felt pieces worn on the stick body; props are small toy-like 3D objects; playful, premium, handcrafted look
```
*Dịch:* nhân vật hoạt hình chất liệu hỗn hợp: ĐẦU là một khối đồ chơi gỗ sơn bóng dựng kiểu ảnh 3D, ánh đèn studio mềm, phản chiếu nhẹ (cao khoảng 1/3 người); mặt là nét sơn đen phẳng trên khối (mắt bầu dục trắng to, con ngươi đen tròn có chấm sáng nhỏ, lông mày sơn dày, mũi nhỏ, miệng đơn giản); thân là nét mực mảnh gần đen vẽ tay ở mọi chỗ lộ tay chân, bàn tay bao tay đen đặc, bàn chân nét que ngắn; quần áo là mảnh nỉ 3D nhỏ mặc trên thân que; đạo cụ là đồ chơi 3D nhỏ; vui nhộn, cao cấp, cảm giác thủ công.
*Tờ nhiều tư thế:* thêm vào cuối STYLE_ANCHOR: `the same character drawn N times side by side in N different poses, identical design, size and colors in every pose` (*cùng một nhân vật vẽ N lần cạnh nhau ở N tư thế, giống hệt thiết kế, cỡ và màu*).

**CHARACTER_PROFESSOR**
```
Professor Oops: tall adult, large EGG-SHAPED head block (wider at the bottom) in warm light skin, messy dark-brown curly felt hair cap with one springy curl sticking straight up on top, bushy dark-brown felt broom mustache, long teal felt coat down to the knees with long sleeves, tomato-red felt scarf, thin stick legs below the coat, holding a chunky silver toy remote with one big red button and a short antenna with a green light
```
*Dịch:* Professor Oops: người lớn cao, khối đầu lớn HÌNH TRỨNG (phình ở dưới) da sáng ấm, mũ tóc nỉ nâu sẫm xoăn bù xù có một lọn lò xo dựng thẳng trên đỉnh, ria mép nỉ nâu sẫm rậm hình chổi, áo khoác nỉ xanh ngọc dài tới gối tay dài, khăn quàng nỉ đỏ cà chua, chân que mảnh dưới vạt áo, cầm chiếc điều khiển đồ chơi bạc to bản có một nút đỏ lớn và ăng-ten ngắn gắn đèn xanh lá.

**CHARACTER_MIA**
```
Mia: 13-year-old girl, ROUNDED SQUARE head block in brown skin, black hair cap with two round black felt hair buns on the top corners, big round thin black wire glasses, half-lidded deadpan eyes, mustard-yellow felt hoodie, small blue denim felt shorts, thin stick legs, carrying a small spiral notebook
```
*Dịch:* Mia: bé gái 13 tuổi, khối đầu VUÔNG BO GÓC da nâu, mũ tóc đen có hai búi nỉ tròn ở hai góc trên, kính tròn to gọng kim loại đen mảnh, mắt lim dim tỉnh bơ, hoodie nỉ vàng mù tạt, quần short jean nỉ nhỏ, chân que mảnh, cầm cuốn sổ gáy lò xo nhỏ. *(Bản 3 bỏ "tay áo xắn tới khuỷu" — tờ tư thế đã duyệt vẽ tay áo dài; giữ đúng tờ đó.)*

**CHARACTER_LEO**
```
Leo: 11-year-old boy, the smallest, INVERTED TRIANGLE head block (wide at the top, pointed chin) in warm tan skin with freckles, spiky black hair along the top edge, green felt t-shirt, brown felt shorts, thin stick arms and legs, always holding a small wrapped snack bar
```
*Dịch:* Leo: bé trai 11 tuổi, nhỏ nhất, khối đầu TAM GIÁC NGƯỢC (rộng trên, cằm nhọn) da ngăm sáng có tàn nhang, tóc đen dựng lởm chởm dọc cạnh trên, áo phông nỉ xanh lá, quần short nỉ nâu, tay chân que mảnh, tay luôn cầm một thanh ăn vặt có giấy gói.

**CHARACTER_HISTORICAL** — khuôn cho nhân vật lịch sử của từng tập (thay phần trong ngoặc nhọn)
```
{Name}: {age} {man/woman} from {place, era}, {HEAD SHAPE} head block in {skin tone}, {felt hair / beard / headwear}, {felt period clothing in {episode color}}, thin stick arms and legs, holding {period prop}; a simple cartoon toy character, not a portrait of any real artwork or person
```
*Dịch:* {Tên}: {tuổi} {nam/nữ} ở {nơi, thời kỳ}, khối đầu {HÌNH KHỐI} da {màu da}, {tóc/râu/mũ bằng nỉ}, {trang phục nỉ đúng thời kỳ, màu riêng của tập}, tay chân que mảnh, cầm {đạo cụ thời kỳ}; nhân vật đồ chơi hoạt hình đơn giản, không phải chân dung theo một tác phẩm hay người thật nào. **Hình khối đầu không trùng bộ ba** (không trứng, không vuông bo góc, không tam giác ngược).

**NEGATIVE** — cho ảnh **có nhân vật**
```
pink or purple or magenta on characters, identical white blank round heads, capsule or pill-shaped bodies, thick tube limbs, realistic human, likeness of a real person, photorealistic skin, anime style, flat 2D vector style, white lab coat, bow tie, tweed jacket, wild white hair, big plug-in ears, red bulbous nose, text, letters, numbers, labels, speech bubbles, watermark, logo, extra fingers, extra limbs, blood
```
*Dịch:* không màu hồng/tím/magenta trên nhân vật; không đầu tròn trắng trơn giống nhau; không thân viên nang; không tay chân ống tròn dày; không người thật, không giống một người có thật, không da như ảnh chụp; không kiểu anime, không kiểu vector 2D phẳng; không áo blouse trắng, không nơ bướm, không áo tweed, không tóc trắng dựng; không tai cắm to, không mũi đỏ tròn (tránh giống đồ chơi Mr. Potato Head); không chữ, không số, không nhãn, không bong bóng thoại, không watermark, không logo; không thừa ngón, thừa chi; không máu.

<a id="CUTOUT"></a>
**CUTOUT** — thêm vào cuối prompt ảnh nhân vật để tách lớp
```
full body, isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, no background objects, generous empty margin around the character
```
*Dịch:* toàn thân, đứng riêng trên nền magenta thuần (#FF00FF), không có mặt đất, không đổ bóng, không đồ vật nền, chừa lề trống rộng quanh nhân vật. *Tờ nhiều tư thế:* thêm `poses evenly spaced with clear magenta gaps between them, 16:9 horizontal` (*các tư thế cách đều, có khe magenta rõ, khổ ngang 16:9*).

<a id="BACKGROUND_ANCHOR"></a>
**BACKGROUND_ANCHOR** — ảnh nền 2.5D, luôn **không có nhân vật**
```
stylized 3D rendered environment background for an animated comedy, rounded simplified toy-like shapes, smooth matte materials, warm directional light with soft shadows, gentle global illumination, subtle depth-of-field blur in the far distance, clean uncluttered composition, colors slightly less saturated than the foreground characters, no outlines, clear open ground area in the lower-middle of the frame where characters will stand, empty scene with no people and no animals
```
*Dịch:* nền môi trường kiểu 3D cách điệu cho phim hoạt hình hài; hình khối bo tròn, đơn giản như đồ chơi; chất liệu mờ mịn; ánh sáng ấm có hướng với bóng mềm, ánh sáng tỏa đều nhẹ; xóa phông nhẹ ở phía xa; bố cục gọn, không rối; màu hơi kém tươi hơn nhân vật phía trước; không viền; chừa khoảng đất trống ở giữa–dưới khung để nhân vật đứng; cảnh trống, không người, không con vật.

**BACKGROUND_NEGATIVE**
```
people, characters, figures, animals, faces, hands, photograph, photorealistic, hyper-detailed clutter, dark gritty horror mood, blood, gore, text, letters, numbers, writing on signs, digital displays or screens showing numbers, watermark, logo, black outlines, flat 2D vector style, anime style
```
*Dịch:* không người, không nhân vật, không hình người, không con vật, không mặt, không bàn tay; không ảnh chụp, không giống thật; không chi tiết rối; không không khí u ám kinh dị, không máu; không chữ, không số, không chữ trên biển hiệu (biển để trống — chữ do khuôn dựng gắn), không màn hình hiện số, không watermark, không logo; không viền đen, không kiểu vector 2D phẳng, không kiểu anime.

## 8. Khác biệt với nhân vật nổi tiếng (kiểm trước khi duyệt)

Ý tưởng "thầy và trò du hành thời gian" là **thể loại chung**, được phép dùng. Người que và đầu khối hình học cũng là kiểu vẽ chung. Ngoại hình thì phải tránh các nhân vật có bản quyền dưới đây (luật lõi mục 7):

| Nhân vật có bản quyền | Dấu hiệu dễ trùng | Bộ ba Oops đã đổi |
|---|---|---|
| Doc Brown (*Back to the Future*) | tóc trắng dựng, áo blouse trắng, kính bảo hộ | tóc nỉ nâu xoăn có lọn lò xo, áo khoác xanh ngọc, không kính bảo hộ |
| Rick Sanchez (*Rick and Morty*) | tóc xám xanh dựng nhọn, áo blouse, súng tạo cổng | không áo blouse; máy là hộp điều khiển có nút đỏ, không hình súng; cổng do khuôn dựng vẽ |
| Doctor Who (đời thứ 11) | áo vải tweed + nơ bướm | không tweed, không nơ; khăn quàng đỏ |
| Professor Farnsworth (*Futurama*) | hói, kính dày, áo blouse | tóc xoăn rậm, thầy không đeo kính |
| Ms. Frizzle (*The Magic School Bus*) | cô giáo tóc đỏ xoăn, váy họa tiết theo chủ đề | thầy là nam, áo khoác trơn |
| Mr. Peabody & Sherman | chó đeo kính + cậu bé tóc đỏ đeo kính, máy WABAC | không có thú cưng; Leo tóc đen không đeo kính; không dùng tên hay máy tương tự |
| Mr. Potato Head (Hasbro) — **thêm ở bản 3** vì thầy có đầu trứng + ria | thân củ khoai nâu, tai cắm to, mũi đỏ tròn, mũ quả dưa, bộ phận cắm rời | đầu gỗ sơn bóng da sáng, mũi nét nhỏ, tóc nỉ xoăn có lọn lò xo, thân que mặc áo khoác; NEGATIVE cấm tai cắm to và mũi đỏ tròn |
| Kênh mẫu `@RicksClips3000` (khảo sát T-032 — học cách làm, không chép nhận diện) | khuôn **đầu tròn trắng trơn không mũi, giống nhau ở mọi nhân vật, thân viên nang, tay chân que**; nhân vật mới mỗi tập; một giọng đọc mọi vai | mỗi nhân vật **một khối đầu khác nhau** bằng gỗ sơn bóng, da có màu, mặt có mũi và lông mày sơn; quần áo nỉ, không thân viên nang; bộ ba cố định; mỗi vai một giọng. Chung với họ chỉ có tay chân que (kiểu vẽ phổ biến) và kiểu nền 3D có ánh sáng + máy quay chuyển động |

## 9. Ảnh tham chiếu (`ref_dir`)

- **Thư viện tư thế dùng chung — `char_oops_trio_2d/tu_the/`** (vẽ 2026-12-06, T-035; PNG trong suốt, cắt sát viền, điểm neo = giữa cạnh dưới ảnh):

| Nhân vật | File (trái → phải trên tờ gốc) |
|---|---|
| Professor Oops | `oops_tu_tin.png` (chống nạnh giơ máy) · `oops_hoang.png` (giơ hai tay hoảng hốt) · `oops_bam_nut.png` (bấm nút) · `oops_cuoi_tru.png` (cười trừ gãi đầu, giọt mồ hôi) · `oops_nhay_bom.png` (nhảy ôm gối, máy bốc khói) · `oops_truot.png` (trượt ngửa, tay không) — 2 tư thế này: tờ `_goc/to_tu_the_oops_2_codex.png`, Codex vẽ cho ep01 · `oops_ngoi_go_bong.png` (ngồi bệt, cầm quả bóng nện vào máy bốc khói, đèn xanh) · `oops_lau_bong.png` (lau quả bóng bằng khăn quàng, không thấy máy) · `oops_go_bua.png` (cúi người giơ búa, không thấy máy) · `oops_vac_bua.png` (vác búa gỗ khổng lồ, cười ngượng, giọt mồ hôi) — 4 tư thế này: tờ `_goc/to_tu_the_oops_3_codex.png`, Codex vẽ cho ep02 · `oops_do_nuoc.png` (ngượng ngùng dốc ngược chai nước) · `oops_bat_lua.png` (tự đắc giơ bật lửa đỏ không logo) · `oops_dap_da.png` (đập hai hòn đá lửa trước ngực) · `oops_dap_manh.png` (nổi cáu giơ đá lửa qua đầu) — 4 tư thế này: tờ `_goc/to_tu_the_oops_4_codex.png`, Codex vẽ cho ep03; cả 4 không thấy máy |
| Mia | `mia_to_bo.png` (tỉnh bơ ôm sổ) · `mia_om_dau.png` (ôm trán nhăn mặt) · `mia_giang_giai.png` (giơ tay giảng giải) · `mia_hot_hoang.png` (hốt hoảng) |
| Leo | `leo_hao_hec.png` (háo hức giơ đồ ăn) · `leo_nhai.png` (nhai phồng má) · `leo_giat_minh.png` (giật mình nhảy lên, đồ ăn bay) · `leo_cuoi_toe.png` (cười toe giơ ngón cái) · `leo_vang.png` (mừng rỡ giơ cục pyrit vàng óng) · `leo_co_que.png` (quỳ cọ hai que củi ướt, nhỏ giọt) — 2 tư thế này: tờ `_goc/to_tu_the_leo_2_codex.png`, Codex vẽ cho ep03 |

  - Dùng trong tập: chép file sang `assets/cast/` của tập, **giữ tên file**, ghi vào `layers[].file` của cảnh `anim_scene`.
  - **Chiều cao khi đặt cùng khung** (`layers[].h`): thầy = H, Mia ≈ 0,85 H, Leo ≈ 0,72 H (`leo_giat_minh` ≈ 0,84 H vì nhảy lên và có đồ ăn bay). Cỡ trung trong Short 9:16: H ≈ 0,40–0,48; toàn cảnh: H ≈ 0,30.
  - Tờ gốc: `tu_the/_goc/to_tu_the_oops_codex.png` (Codex vẽ vì Antigravity hết hạn mức), `to_tu_the_mia.jpg`, `to_tu_the_leo.jpg` (Antigravity). Đây cũng là **ảnh tham chiếu bắt buộc** (`project.json → style.reference_images`) khi vẽ tư thế mới hoặc nhân vật lịch sử: luôn kèm 1–2 tờ này + `_thu_v2/_goc/bien_the_2_khoi_do_choi_3d.jpg`.
  - Xem nhanh cả 12 tư thế trên nền sáng/tối: `tu_the/_xem_nhanh_12_tu_the.jpg`. Claude đã xem từng ảnh: đúng mục 1–5, tách nền 0% ám magenta, đồ ăn bay của Leo dính đúng tư thế 3.
- **Nghe thử giọng — `char_oops_trio_2d/giong_thu/`** (5 câu, 245 ký tự ElevenLabs, 2026-12-06): `1_thay_oops_callum.mp3`, `2_mia_laura.mp3`, `3_leo_phuong_an_A_jessica.mp3`, `4_leo_phuong_an_B_liam.mp3` (đang dùng từ 2026-12-06), `5_khach_archimedes_george.mp3`. Đo được: thầy ~4,6 âm tiết/giây; cả 4 câu thoại ngắn tính cả chỗ ngắt ~3,6 → `project.json → voice.speech_rate_sps` 3,6 để ước lượng thời lượng (đo lại sau tập đầu).
- **Ảnh nền:** vẽ riêng bằng BACKGROUND_ANCHOR + BACKGROUND_NEGATIVE, không có nhân vật; khuôn dựng ghép nhân vật tách lớp lên nền.
- **Ảnh thử cũ** (chỉ để tra lại, không dùng làm tham chiếu): `_thu_v1/` (bản 2 — 2D phẳng nét đậm trên nền 2.5D, T-033), `_thu_v2/` (3 biến thể người que đầu khối, T-034 — chủ kênh chọn biến thể 2).
