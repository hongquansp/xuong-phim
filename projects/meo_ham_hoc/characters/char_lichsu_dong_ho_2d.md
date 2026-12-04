---
char_id: char_lichsu_dong_ho_2d
status: review             # draft | review | approved — chỉ chủ kênh duyệt
version: 2                 # v2 2026-11-27: sửa theo 4 ảnh thử _thu_v1 (mục 9)
approved_by: null
approved_at: null
created: 2026-11-27
niche: Lịch sử Việt Nam — Shorts kể chuyện "vì sao", 9:16
render_style: 2D phẳng (chủ kênh chọn 2026-11-27)
learned_from: projects/meo_ham_hoc/research/2026-11-27_khao-sat-ricks-clips.md (học nguyên tắc, không học ngoại hình)
ref_dir: projects/meo_ham_hoc/characters/char_lichsu_dong_ho_2d/
---

# Kinh thánh nhân vật — "Người Hạt Gạo" (lịch sử Việt, 2D Đông Hồ)

> **Mục đích:** mọi cảnh có người trong mọi tập dùng chung **một khuôn nhân vật**, đổi vai bằng phục trang. Skill 04 chép nguyên văn các khối prompt ở mục 7 vào mọi prompt B-roll có nhân vật, kèm ảnh tham chiếu trong `ref_dir`.
> **Nguyên tắc học từ kênh mẫu:** mặt tối giản, cảm xúc nằm ở lông mày + mắt, vai trò nhận ra qua mũ/áo/màu, nhân vật không tên gọi theo vai, ký hiệu cảm xúc phóng đại, khái niệm của tập vẽ lên mặt.
> **Ngoại hình hoàn toàn riêng:** xem bảng đối chiếu ở mục 8.

## 1. Khuôn đầu và mặt

| Bộ phận | Quy định |
|---|---|
| Đầu | Hình **hạt gạo**: trứng dọc, đỉnh hơi thuôn, rộng : cao ≈ 0,78. Chiếm **40% chiều cao** nhân vật (cao 2,5 đầu) |
| Da | Màu da ấm `#E9C49A` (không trắng), **mờ lì — không có vệt bóng sáng trên đầu** |
| Mắt | 2 hình **bầu dục dọc** màu đen, chấm sáng nhỏ góc trên trái. Nằm ở 55% chiều cao đầu tính từ đỉnh, cách nhau bằng 1 chiều rộng mắt |
| Lông mày | Nét **bút lông thư pháp**: ngắn, dày, thuôn đuôi, màu đen than. **Công cụ diễn chính** |
| Má | 2 vệt **má hồng đỏ son** mờ `#E07A6A`. **Dấu nhận diện riêng**, lấy từ mặt người trong tranh Đông Hồ |
| Miệng | Nhỏ, đơn giản, đổi theo biểu cảm |
| Mũi, tai | Không vẽ mũi. Tai bị mũ/tóc che |
| Tóc | Đen, khối đơn giản: búi tó (nam thời phong kiến), tóc trái đào (trẻ em), khăn mỏ quạ hoặc tóc vấn (nữ) |

## 2. Thân

- **Thân hình chuông**: hẹp ở cổ, loe ở gấu áo. Chiều rộng gấu ≈ chiều rộng đầu.
- Tay là **ống tròn ngắn**, bàn tay **đơn giản 4 ngón tròn mập** (v2: bỏ quy định tay găng — mô hình tạo ảnh luôn vẽ ngón, giữ nhất quán quan trọng hơn). Chân ngắn tròn, giày đen nhỏ hoặc chân trần.
- **Không** dùng tay chân que.

## 3. Nét, màu, chất liệu

- **Viền:** nét mực bút lông **dày không đều** màu `#2B1D14`, khoảng 6–8 px ở khung rộng 1080.
- **Tô màu:** màu phẳng + **đúng 1 lớp bóng** tối hơn 15–20%. Không gradient, không bóng mềm.
- **Nền giấy:** giấy điệp ngà `#EFE4CC`, hạt lấm tấm mịn phủ toàn khung.
- **Bảng màu Đông Hồ:**

| Tên | Mã | Dùng cho |
|---|---|---|
| Đỏ son | `#B83A2E` | Quyền lực, nguy hiểm, cao trào |
| Vàng hòe | `#E0A82E` | Vua, ánh sáng, chiến thắng |
| Xanh chàm | `#2F4A78` | Quan văn, nước, đêm |
| Xanh lục | `#4F7F4A` | Đồng ruộng, tre, cây |
| Nâu đất | `#8A5A3B` | Dân thường, gỗ, đất |
| Đen than | `#2B1D14` | Viền, tóc, chữ |
| Xám thép + tím than | `#6B6F7A` / `#4A3B5C` | **Chỉ cho quân xâm lược** — phân biệt bằng màu giáp |

## 4. Bối cảnh và máy quay

- **Bố cục sân khấu nhiều lớp** (tiền – trung – hậu cảnh tách rõ), để Remotion làm chuyển động thị sai (parallax), đẩy máy và lia ngang.
- **Họa tiết dân gian:** nước là **sóng cuộn** kiểu tranh khắc gỗ, mây là **mây cuộn xoắn**, cây là tre/chuối/đa giản lược, kiến trúc là đình/thành/thuyền vẽ phẳng.
- **Ánh sáng theo cảm xúc** (học từ kênh mẫu, diễn đạt bằng màu phẳng): ngày vàng hòe → chiều đỏ son → đêm xanh chàm → sáng hôm sau.
- **Cỡ cảnh luân phiên:** toàn cảnh đặt bối cảnh, trung cảnh nhân vật, cận mặt ở nhịp cảm xúc, cận vật/cơ chế không người ở phần giải thích.
- **Chữ trong ảnh:** không để AI vẽ chữ. Biển hiệu, chữ Hán, chữ Việt đều thêm bằng Remotion (mục 5 `STUDIO_RULES.md`).

## 5. Bảng vai — phục trang

> Trang phục ở mức **ước lệ, dễ nhận ra**, không phải phục dựng khảo cổ. Mỗi tập, skill 02 kiểm chi tiết hợp thời đại (vd: áo dài năm thân không dùng cho thế kỷ 10–13).

| Vai | Mũ / tóc | Trang phục | Màu chủ | Đạo cụ |
|---|---|---|---|---|
| Vua | Mũ cánh chuồn vàng đứng | Long bào giản lược | Vàng hòe | Ngai, kiếm báu |
| Tướng | Mũ trụ chóp nhọn **sơn đỏ son viền vàng hòe** (không dùng xám thép) | Giáp vảy đơn giản, áo choàng | Đỏ son | Kiếm, cờ hiệu |
| Quan văn | Mũ cánh chuồn ngang | Áo thụng | Xanh chàm | Cuộn giấy, bút lông |
| Lính | Nón dấu chóp nhọn | Áo nẹp ngắn, xà cạp | Nâu đất + viền đỏ | Giáo, khiên mây |
| Nông dân nam | Nón lá | Áo cánh nâu, quần xắn | Nâu đất | Cuốc, gàu |
| Nông dân nữ | Khăn mỏ quạ hoặc nón lá | Áo tứ thân, yếm | Nâu + lục | Quang gánh |
| Thầy đồ, trí thức | Khăn xếp | Áo the dài | Đen than | Quạt giấy, sách |
| Trẻ em | Tóc trái đào | Áo cộc | Đỏ son nhạt | Diều, trâu |
| Quân xâm lược | Mũ giáp **khác dáng** | Giáp xám thép | Xám thép + tím than | Cờ không chữ, chiến thuyền |

**Màu riêng của nhân vật có thật đã xuất hiện** (giữ cố định giữa các tập để người xem nhận ra — ảnh: `R3_cast_ep02.jpg`, `R3_cast_ep03.jpg`, `R3_cast_ep04.jpg`, `R3_cast_ep05.jpg`, `R3_cast_ep06.jpg`):

| Nhân vật (tập) | Mũ / tóc | Trang phục | Màu chủ |
|---|---|---|---|
| Ngô Quyền — thế kỷ 10 (ep02) | Mũ trụ đen viền vàng | Giáp vảy xanh chàm, áo choàng nâu | Xanh chàm |
| Trần Hưng Đạo — thế kỷ 13 (ep02) | Mũ trụ sơn đỏ son viền vàng | Giáp vảy đỏ son, áo choàng đỏ | Đỏ son |
| Đinh Bộ Lĩnh lúc nhỏ (ep03) | Tóc trái đào | Áo cộc nâu đất, chân trần, bông lau, con trâu đen | Nâu đất |
| Đinh Bộ Lĩnh trưởng thành (ep03) | Mũ trụ vàng hòe viền đen | Giáp vảy vàng hòe + nâu, áo choàng nâu | Vàng hòe |
| Trần Lãm (ep03) | Mũ quan tròn đen, râu bạc | Áo thụng đỏ son nhạt, gậy | Đỏ son nhạt |
| Sứ quân thời 12 sứ quân (ep03) | Mũ trụ nâu nhiều dáng | Giáp nâu đất | Phân biệt bằng **cờ đuôi nheo trơn mỗi người một màu** — người Việt, không dùng xám thép/tím than |
| Quang Trung – Nguyễn Huệ (ep04) | Mũ trụ đen viền vàng hòe | Áo bào đen than viền vàng hòe, đai vàng; cưỡi voi xám | Đen than + vàng hòe |
| Quân Tây Sơn (ep04) | Khăn xanh lục | Áo nẹp ngắn xanh lục, quần nâu, xà cạp | Xanh lục — khác khăn đỏ nhà Trần (ep02), khăn vàng nhà Đinh (ep03) |
| Quân Thanh (ep04) | Nón giáp chóp xám thép, tua đỏ ngắn; tướng đội mũ tròn tím than | Giáp bông xám thép viền tím than; tướng mặc áo dài tím than | Xám thép + tím than (quy ước quân xâm lược) |
| Lê Lợi (ep05, 1427) | Khăn chít đầu đỏ mận, búi tó, râu đen ngắn | Áo bào đỏ mận (đỏ son sẫm) viền vàng hòe, đai vàng, kiếm | Đỏ mận + vàng hòe — khác Trần Hưng Đạo (mũ trụ + giáp đỏ son tươi) |
| Nghĩa quân Lam Sơn (ep05) | Khăn xanh chàm | Áo nẹp ngắn nâu đất, quần nâu, xà cạp | Chàm + nâu đất |
| Nguyễn Trãi (ep05) | Khăn xếp đen | Áo thụng xanh chàm, cuộn giấy, bút lông | Xanh chàm (quan văn) |
| Quân Minh (ep05) | Mũ trụ tròn xám thép có chóp, tua đỏ | Giáp xám thép viền tím than | Xám thép + tím than — khác nón chóp quân Thanh (ep04) |
| Bộ đội phòng không – tên lửa 1972 (ep06) | Mũ cối xanh ô liu, tai nghe | Quân phục xanh ô liu | Xanh ô liu — nhân vật ẩn danh |
| Phi công MiG-21 (ep06) | Mũ bay trắng xám | Áo bay xám nâu, găng tay | Xám nâu — ẩn danh, không vẽ giống người thật |
| Dân quân, người dân Hà Nội 1972 (ep06) | Mũ rơm / tóc thường | Áo sơ mi trắng hoặc xanh nhạt, quần đen/xám, súng trường, xe đạp | Trắng + đen/xám |
| Máy bay B-52 (ep06) | — | Thân xám thép, bụng sẫm — **không phù hiệu, không chữ, không số hiệu**; không vẽ người Mỹ | Xám thép + tím than (quy ước phía xâm lược) |

**Quy tắc ứng xử:**

1. **Quân xâm lược chỉ phân biệt bằng phục trang và màu.** Mặt dùng chung khuôn, không phóng đại nét chủng tộc/dân tộc. **Xám thép + tím than chỉ dành cho họ** — không để nhân vật phe mình mặc màu này (ảnh thử R3b mắc lỗi này).
2. **Anh hùng dân tộc** (nhân vật lịch sử có thật được tôn kính) luôn điềm tĩnh, tự tin, không làm trò cười. Tiếng cười dành cho **nhân vật phụ hư cấu** (lính lắm mồm, tướng giặc chủ quan, quan nịnh). Nhân vật có thật vẽ theo khuôn chung, **không** vẽ giống chân dung nào.

## 6. Bộ biểu cảm và ký hiệu

| # | Biểu cảm | Lông mày | Mắt | Miệng | Ký hiệu đi kèm |
|---|---|---|---|---|---|
| E1 | Bình thường | Ngang | Bầu dục | Nét ngắn | — |
| E2 | Tự tin / bí mật | Một bên nhướng | Hơi khép | Nhếch một bên | Lấp lánh nhỏ |
| E3 | Cười to | Cong lên | Nhắm hình cung | Há to | Nét rung quanh đầu |
| E4 | Giận | Chụm chữ V | Thu nhỏ | Mím | **Mặt đỏ son + khói cuộn** trên đầu |
| E5 | Sợ | Xếch lên giữa | Tròng nhỏ | Răng nghiến | Giọt mồ hôi, run |
| E6 | Ngạc nhiên | Bay cao | Tròn to | Chữ O | Dấu "!" vẽ bằng nét bút lông |
| E7 | Khinh / nghi ngờ | Một bên hạ | Nheo | Bĩu | — |
| E8 | Buồn / thua | Xệ ngoài | Nhìn xuống | Cong xuống | Mây đen nhỏ trên đầu |
| E9 | **Khái niệm trên mặt** | Tùy | **Vẽ ký hiệu của chủ đề vào mắt** (vd: con nước, cái cọc, đồng hồ) | Tùy | Dùng 1 lần/tập, ở khoảnh khắc "hiểu ra" |

## 7. Khối prompt (tiếng Anh — skill 04 chép nguyên văn)

**STYLE_ANCHOR**
```
flat 2D vector cartoon inspired by Vietnamese Dong Ho woodblock folk prints, thick uneven dark-brown ink brush outlines, flat matte colors with exactly one cel-shade layer, limited palette of vermilion red, pagoda-tree yellow, deep indigo blue, leaf green and earth brown on warm shell-white paper with fine speckled paper grain, water drawn as simple rows of small curling folk-print ripples, clouds as small spiral scrolls, layered stage-like composition with clear foreground, midground and background, full-bleed edge to edge, no gradients, vertical 9:16
```

**CHARACTER_BLOCK**
```
chibi character 2.5 heads tall, vertical egg-shaped head like a grain of rice with a slightly narrower rounded top, matte warm tan skin with no shine, two small vertical black oval eyes with a tiny white highlight, short thick tapered calligraphy-brush eyebrows, two soft vermilion blush marks on the cheeks, small simple mouth, no nose, ears hidden, bell-shaped body, short rounded tube arms with simple chubby four-finger hands, short rounded legs
```

**NEGATIVE**
```
photorealistic, 3D render, white round ball head, stick-figure limbs, realistic human face, anime style, gradients, soft airbrush shading, glossy highlight on the head, shiny skin, nose, Japanese ukiyo-e great wave, inner border, picture frame, text, letters, writing, watermark, logo
```

## 8. Khác biệt với kênh mẫu (kiểm trước khi duyệt)

| Yếu tố | Kênh mẫu | Kênh mình |
|---|---|---|
| Hình đầu | Cầu tròn trắng | **Hạt gạo** trứng dọc, màu da ấm |
| Mắt | Chấm tròn / mắt tròn to | Bầu dục dọc có chấm sáng |
| Lông mày | Gạch thẳng | **Nét bút lông thư pháp** thuôn đuôi |
| Dấu riêng | — | **Má hồng đỏ son** (Đông Hồ) |
| Thân, tay chân | Thân ống, tay chân que | **Thân chuông, tay ống tròn, bàn tay găng** |
| Dựng hình | 3D điện ảnh / 2D viền đen kiểu truyện tranh văn phòng | **2D tranh khắc gỗ Đông Hồ** trên nền giấy điệp |
| Bảng màu | Bão hòa, nắng vàng kiểu game | 5 màu dân gian giới hạn |

## 9. Ảnh tham chiếu (`ref_dir`)

**Cách giữ nhân vật nhất quán (đã thử 2026-11-27):** công cụ `generate_image` của `agy` (qua subagent `image-generator`) có tham số **`ImagePaths`** nhận ảnh tham chiếu và **`AspectRatio`** (`9:16`, `16:9`…). Ảnh ra 768×1376 (dọc) hoặc 1376×768 (ngang) → phóng lanczos lên 1080×1920 khi dựng. Chuỗi tạo: R1 (không tham chiếu) → R2 (tham chiếu R1) → cảnh (tham chiếu R1 + R2). **Tham chiếu truyền cả lỗi**, nên R1 phải sạch trước khi duyệt.

### Lần thử 1 — `_thu_v1/` (theo kinh thánh v1)

| File | Đạt | Lệch → sửa trong v2 |
|---|---|---|
| `R1_turnaround.jpg` (1376×768) | Đầu hạt gạo, da ấm, má hồng, búi tó, 3 góc nhất quán | Vệt bóng sáng trên đầu, gợi mũi, viền mảnh đều (chưa ra nét bút lông), tay chân có ngón |
| `R2_expressions.jpg` (1376×768) | **Đủ 8 biểu cảm, đọc rõ**, ký hiệu đúng (khói cuộn, mồ hôi, mây đen) | Thừa hưởng vệt bóng từ R1 |
| `R3a_scene_linh.jpg` (768×1376) | **Gần đúng chất Đông Hồ nhất**: trời đỏ son, nước chàm, sóng cuộn, mây xoắn, 3 lớp cảnh | Có khung viền bên trong (phí khung dọc); biểu cảm ra E2 thay vì E7; nón lá thay vì nón dấu |
| `R3b_scene_tuong.jpg` (768×1376) | Khuôn mặt giữ đúng, E2 chuẩn, núi đá vùng Bạch Đằng hợp cảnh | **Mũ trụ xám thép** (màu của quân xâm lược); sóng kiểu tranh Nhật; nước xanh nhạt, không phải chàm |

**Kết luận lần 1:** khuôn mặt giữ ổn định qua cả 4 ảnh nhờ `ImagePaths`; phong cách bối cảnh còn dao động giữa R3a và R3b. Kinh thánh v2 đã siết lại STYLE_ANCHOR/NEGATIVE, màu mũ tướng và quy định bàn tay. Sau khi chủ kênh duyệt hướng → tạo lại bộ tham chiếu chính thức `R1`, `R2` (bản sạch) đặt ngay trong `ref_dir`.

Ảnh tham chiếu được duyệt rồi mới gắn vào mọi prompt về sau. Mỗi lần đổi khuôn gốc thì đưa file này về `review`.
