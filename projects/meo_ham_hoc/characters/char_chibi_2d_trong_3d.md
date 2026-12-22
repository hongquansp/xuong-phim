---
file: char_chibi_2d_trong_3d
project_id: meo_ham_hoc
version: 1
updated: 2026-12-07
status: bản đầu — chờ chủ kênh duyệt cùng hồ sơ kênh (P0); ảnh thử phong cách làm ở tập đầu (ep13) sau G2
---

# Kinh thánh hình ảnh — nhân vật chibi 2D trong cảnh 3D (Mèo Ham Học)

> **Áp dụng từ ep13** theo lời chủ kênh (2026-12-07): *"Áp dụng phong cách này cho Mèo Ham Học"* — "phong cách này" là phong cách Professor Oops làm từ ep03 theo kênh mẫu (`projects/professor_oops/characters/char_2d_trong_3d.md`): nhân vật 2D phẳng tách lớp đặt trong bối cảnh 3D cách điệu, mỗi cảnh một góc máy, một người kể, phụ đề 1–3 âm tiết.
> Thay cho `char_lichsu_dong_ho_2d.md` (2D tranh Đông Hồ — **chỉ còn để tra cứu** các tập ep02–ep12, không dùng cho tập mới). Bảng phục trang, màu riêng của nhân vật có thật và quy tắc ứng xử của bản cũ **giữ nguyên** (mục 5–6 dưới đây).

## 1. Học gì từ phong cách mới

| | Cách làm |
|---|---|
| Hình | Nền 3D cách điệu kiểu game, **vẽ riêng cho từng góc máy, không có người** (Codex) + nhân vật 2D vẽ trên nền magenta rồi tách lớp (`pipelines/cutout.py`), ghép trong Remotion (`anim_scene`): máy quay luôn chuyển động, các lớp trượt lệch nhau |
| Góc máy | Mỗi cảnh một góc (mục 4); lia nhanh nối hai ý; xóa phông nền ở cận cảnh (`bg_blur`), đổi khung trong cùng một nền bằng `bg_zoom` + `bg_focus` |
| Nhân vật | Nhận ra bằng **trang phục + màu + đạo cụ** (mục 5), mặt tối giản; biểu cảm phóng đại chỉ cho nhân vật phụ hư cấu và phe địch chủ quan — **anh hùng dân tộc luôn điềm tĩnh** (mục 6) |
| Giọng | Một người kể ngôi thứ ba (`project.json → voice`), đọc luôn câu thoại ngắn của nhân vật trong ngoặc kép |
| Chữ | Phụ đề 1–3 âm tiết mỗi nhịp, trắng viền đen dày, ~76% chiều cao khung (`subtitle_y: 0.76`); nhân vật đặt sao cho mặt nằm **trên** dải phụ đề |

## 2. Khuôn nhân vật của kênh

Giữ tinh thần phẳng, đơn giản, đọc được trên điện thoại. **Khác kênh mẫu** (đầu trắng tinh tròn không mũi + thân viên nang — dấu hiệu nhận diện của họ, luật lõi mục 2 cấm dùng lại) và **khác Professor Oops** nhờ dấu riêng của kênh:

- **Má hồng đỏ son** hai bên (kế thừa tranh Đông Hồ của các tập trước) — dấu riêng của Mèo Ham Học, nhân vật nào cũng có.
- Màu da ấm riêng cho từng nhân vật — **không bao giờ trắng tinh**; có nét mũi cong nhỏ; mắt tròn trắng đồng tử đen nhỏ; lông mày ngắn dày mang cảm xúc.
- **Tỉ lệ chibi kiểu người que:** đầu tròn to bằng cả phần thân bên dưới (≈ một nửa chiều cao); thân là hình bộ quần áo nhỏ theo thời đại (mục 5); tay chân một nét que sẫm, bàn tay bao tay tròn có ngón cái, bàn chân bầu dục nhỏ. Viền nâu sẫm đều, tô màu phẳng, không đổ bóng, rất ít chi tiết.

### STYLE_ANCHOR (chép nguyên văn vào mọi prompt vẽ nhân vật)

```
VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.
```

### CUTOUT (cuối mọi prompt tờ tư thế)

```
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
```

### NEGATIVE_CHARACTER

```
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.
```

- Tờ tư thế: mỗi tờ **2–3 tư thế** (tờ nhiều tư thế ra hình nhỏ, phóng lên cận cảnh bị mờ); luôn kèm `-i` tờ đã đạt của tập để giữ mặt, tỉ lệ, màu.

## 3. Nền 3D

### BACKGROUND_ANCHOR (chép nguyên văn vào mọi prompt nền)

```
Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination).
```

Sau khối này: **góc máy** (mục 4) + nội dung cảnh đúng thời đại (địa hình, nhà cửa, vũ khí theo hồ sơ G1) + chỗ trống để ghép nhân vật ("empty, ready for a character to be added later") + ánh sáng/màu theo cảm xúc (ấm khi bình yên/chiến thắng, lạnh xanh khi nguy, rực cam khi cao trào, xám dịu khi tưởng niệm).

### NEGATIVE_BACKGROUND

```
No people, no characters, no animals, no text, no letters, no numbers, no flags with symbols, no watermark, no logo, no blood.
```

### Bản đồ trận đánh (`rules.md` mục 2)

Nền bản đồ cùng phong cách: *"stylized 3D terrain diorama map seen from a high angle, like a colorful strategy-game board"* + địa hình đúng vùng; **không mũi tên, không chữ, không cờ** — mũi tên ta đỏ / địch xanh và nhãn do khuôn `battle_map` vẽ.

## 4. Bảng góc máy (mỗi cảnh chọn một — không lặp một góc quá 2 cảnh liền nhau)

| Mã | Góc máy (đưa vào prompt nền) | Dùng khi |
|---|---|---|
| G-THAP | extreme LOW camera angle with a very wide-angle lens, deep perspective leading to the background | Mở đầu, việc tưởng như không thể; phe địch tự tin đứng sừng sững |
| G-CAN | close-up, character large in the foreground, background strongly blurred (shallow depth of field) | Phản ứng, quyết tâm, câu thoại |
| G-TOAN | wide establishing shot, tiny figures, dramatic scale | Đặt bối cảnh, núi rừng, thời gian trôi, thời tiết |
| G-CAO | high angle looking down | Đội hình, đoàn người, bản đồ |
| G-VAT | macro close-up of an object, no characters | Đồ vật then chốt (khẩu pháo, sợi dây, bánh xe, hiện vật) |
| G-VAI | over-the-shoulder, a character's back blurred in the near foreground | Hai phe đối diện |
| G-NGUOC | worm's-eye view looking straight up | Nhìn dốc núi, cao trào |

## 5. Bảng vai — phục trang (giữ từ kinh thánh cũ, vẽ theo khuôn mục 2)

> Trang phục ở mức **ước lệ, dễ nhận ra**, không phải phục dựng khảo cổ. Mỗi tập, skill 02 kiểm chi tiết hợp thời đại.

| Vai | Mũ / tóc | Trang phục | Màu chủ | Đạo cụ |
|---|---|---|---|---|
| Vua | Mũ cánh chuồn vàng đứng | Long bào giản lược | Vàng hòe | Ngai, kiếm báu |
| Tướng | Mũ trụ chóp nhọn sơn đỏ son viền vàng hòe | Giáp vảy đơn giản, áo choàng | Đỏ son | Kiếm, cờ hiệu trơn |
| Quan văn | Mũ cánh chuồn ngang | Áo thụng | Xanh chàm | Cuộn giấy, bút lông |
| Lính thời phong kiến | Nón dấu chóp nhọn | Áo nẹp ngắn, xà cạp | Nâu đất + viền đỏ | Giáo, khiên mây |
| Nông dân nam / nữ | Nón lá / khăn mỏ quạ | Áo cánh nâu / áo tứ thân, yếm | Nâu đất + lục | Cuốc, quang gánh |
| Thầy đồ, trí thức | Khăn xếp | Áo the dài | Đen than | Quạt giấy, sách |
| Trẻ em | Tóc trái đào | Áo cộc | Đỏ son nhạt | Diều, trâu |
| Quân xâm lược | Mũ giáp **khác dáng** | Giáp/quân phục xám thép | Xám thép + tím than | Cờ không chữ |
| Bộ đội, dân công thời kháng chiến (thế kỷ 20) | Theo hồ sơ G1 của tập (vd mũ nan ngụy trang lá) | Quân phục / áo nâu theo hồ sơ G1 | **Không dùng xám thép, tím than** | Theo hồ sơ G1 |

**Màu riêng của nhân vật có thật đã xuất hiện** — giữ cố định giữa các tập, vẽ lại theo khuôn mới: xem bảng *"Màu riêng của nhân vật có thật đã xuất hiện"* trong `char_lichsu_dong_ho_2d.md` mục 5 (Ngô Quyền, Trần Hưng Đạo, Đinh Bộ Lĩnh, Quang Trung, Lê Lợi, Nguyễn Trãi, quân Tây Sơn, quân Thanh, quân Minh, bộ đội phòng không 1972…). Nhân vật mới của mỗi tập thêm vào bảng ở mục 7 dưới đây.

## 6. Quy tắc ứng xử (giữ từ kinh thánh cũ, thêm phần thế kỷ 20)

1. **Quân xâm lược chỉ phân biệt bằng phục trang và màu.** Mặt dùng chung khuôn, không phóng đại nét chủng tộc/dân tộc. **Xám thép + tím than chỉ dành cho họ.**
2. **Anh hùng dân tộc** luôn điềm tĩnh, tự tin, quyết tâm — **không làm trò cười, không biểu cảm meme**. Tiếng cười, mắt trợn, mồ hôi phóng đại chỉ dành cho **nhân vật phụ hư cấu** và **phe địch chủ quan**.
3. **Nhân vật có thật vẽ theo khuôn chung**, không vẽ giống chân dung nào. **Người thật thời cận – hiện đại có ảnh chân dung** (`rules.md` mục 1): không cố tả giống mặt; nhận ra bằng vai trò, trang phục, đạo cụ và **tên ở lời đọc/chữ**.
4. **Hy sinh, cái chết:** không máu, không vết thương, không cảnh thân thể bị đè. Kể bằng hình biểu tượng (sợi dây đứt, bánh xe dừng lại, chiếc mũ trên đất, ánh sáng) và giọng đọc trầm lại; nhạc lắng. Không đặt SFX hài, không biểu cảm phóng đại quanh khoảnh khắc này.

## 7. Nhân vật của từng tập

Mỗi tập ghi bảng vai ở đây (hoặc trong `03_cast_prompts.md` của tập): trang phục + màu + đạo cụ, danh sách tư thế, tờ gốc, file tách lớp. Tờ thử phong cách đầu tiên của kênh (làm ở ep13) thành ảnh tham chiếu của kênh (`project.json → style.reference_images`).

### ep13_to_vinh_dien

- **Tô Vĩnh Diện — khẩu đội trưởng pháo cao xạ 37mm (1954):** người thật → khuôn chibi chung, không giống ảnh chân dung; da nâu vừa, tóc đen ngắn, **mũ nan tròn phủ lá ngụy trang xanh**, quân phục vải kaki màu ô liu bạc, thắt lưng vải, túi nhỏ, dép cao su đen. Luôn điềm tĩnh, quyết tâm. Tư thế: `dien_dung`, `dien_keo_day`, `dien_ghi_cang` (tờ C1).
- **Đồng đội trong khẩu đội:** chiến sĩ A (da nâu sáng, mặt tròn), chiến sĩ B (da nâu đậm, ria mép nhỏ) — cùng quân phục. Tư thế: `bd_a_keo_lui`, `bd_b_keo_day`, `bd_a_quy` (tờ C2).
- **Phía Pháp (nhân vật chung):** sĩ quan trẻ và chỉ huy pháo binh lớn tuổi (tóc bạc, ria bạc) — quân phục xám thép viền tím than, mũ kê-pi cùng màu, ủng đen, không phù hiệu, không cờ. Tư thế: `phap_khoanh_tay`, `phap_cmd_chi`, `phap_cmd_soc` (tờ C3).
- **Khẩu pháo cao xạ 37mm** (vẽ trong nền 3D, không tách lớp): một nòng dài mảnh, giá bốn bánh lốp cao su, chân chống gập, sơn xanh ô liu sẫm, không số hiệu.
- Tờ gốc và prompt: `episodes/ep13_to_vinh_dien/03_cast_prompts.md` · ảnh gốc `episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png` (tờ thử đạt đầu tiên của kênh — đã đặt làm **ảnh tham chiếu phong cách của kênh** `project.json → style.reference_images` theo lời chủ kênh 2026-12-07: "đồng ý lấy tờ nhân vật làm ảnh tham chiếu"; P0 chờ chủ kênh gõ /approve). Tập sau vẽ tờ nhân vật và nền luôn kèm `-i` ảnh này.

### ep14_dien_bien_phu

- **Dùng lại từ ep13:** đồng đội kéo dây (`bd_b_keo_day`, `bd_a_keo_lui`), sĩ quan và chỉ huy pháo binh Pháp (`phap_khoanh_tay`, `phap_cmd_chi`, `phap_cmd_soc`) — nhân vật chung, dùng được cho các tập Điện Biên Phủ sau. **Không** dùng lại tư thế `dien_*` (Tô Vĩnh Diện) làm chiến sĩ chung.
- **Mới (tờ C1):** lính dù Pháp (mũ sắt tròn, quân phục xám thép viền tím than, treo dù trắng — nhân vật chung), bộ đội đào hào cầm xẻng (da nâu vừa, mũ nan phủ lá), chiến sĩ cầm cờ đỏ sao vàng (da nâu sáng, mặt tròn). Tướng De Castries **không** vẽ riêng — cảnh bị bắt sống dùng chỉ huy Pháp nhân vật chung.
- Tờ gốc và prompt: `episodes/ep14_dien_bien_phu/03_cast_prompts.md`.

### ep15_bep_hoang_cam

- **Anh Hoàng Cầm — anh nuôi Đại đoàn 308 (1951–1954):** người thật → khuôn chibi chung, không giống ảnh chân dung; da nâu vừa ấm, tóc đen ngắn, **ria mép nhỏ gọn**, mũ nan tròn phủ vài lá ngụy trang, áo kaki ô liu bạc **xắn tay tới khuỷu**, thắt lưng vải, dép cao su đen, **khăn trắng vắt vai trái**; đạo cụ: muôi gỗ dài, xẻng ngắn, nồi quân dụng tròn. Luôn điềm tĩnh, ấm áp — không biểu cảm meme. Tư thế: `hc_dung`, `hc_ngoi_dun`, `hc_y_tuong` (tờ C1) · `hc_dao`, `hc_bung_noi` (tờ C2).
- **Anh nuôi phụ (hư cấu):** trẻ hơn, da nâu sáng, mặt tròn, không ria, không khăn — cùng mũ nan, quân phục. Được dùng biểu cảm meme (hoảng hốt, giọt mồ hôi xanh). Tư thế: `nuoi_phu_dap_lua` (tờ C2).
- **Chiến sĩ Điện Biên Phủ 1954 (nhân vật chung):** da nâu đậm, mặt trái xoan, mũ nan phủ lá, cầm cặp lồng cơm. Tư thế: `bd_nhan_com` (tờ C2).
- **Máy bay trinh sát Pháp (nhân vật chung, phe địch):** máy bay một cánh trên, một cánh quạt, dáng tròn như đồ chơi, **thân xám thép, cánh và viền tím than**, không phù hiệu, không số; phi công chibi Pháp đội mũ da nâu, kính bay đẩy lên trán, khăn quàng trắng, ria mép — vẻ tự đắc (`may_bay_tim`) và gãi đầu ngơ ngác (`may_bay_ngo`) (tờ C3). Dùng lại được cho các tập kháng chiến chống Pháp sau.
- **Huy hiệu Anh hùng (biểu tượng):** ngôi sao vàng năm cánh treo dưới dải ruy băng đỏ trơn — `huy_hieu` (tờ C3).
- Tờ gốc và prompt: `episodes/ep15_bep_hoang_cam/03_cast_prompts.md`.

### ep16_dinh_doc_lap

- **Trung úy Bùi Quang Thận — trưởng xe tăng 843 (30/4/1975):** người thật → khuôn chibi chung, không giống ảnh chân dung; da nâu vừa ấm, tóc đen ngắn, **mũ lính tăng có đệm màu nâu sẫm, vành ôm tai** (kiểu Liên Xô, không phù hiệu), quân phục xanh ô liu hai túi ngực, thắt lưng vải, dép cao su; đạo cụ: lá cờ cuộn tròn trên cán ngắn. Luôn điềm tĩnh, quyết tâm. Tư thế: `than_thap_phao` (nửa người nhô khỏi nắp tháp pháo), `than_nhay`, `than_chay` (tờ C1) · `than_chao` (tờ C2).
- **Ông Dương Văn Minh (1975):** người thật → khuôn chibi chung, không giống ảnh chân dung; da ngăm sáng, tóc muối tiêu chải gọn, **comple xám nhạt**, sơ mi trắng, cà vạt sẫm — vẽ **trung tính** (phía chính quyền Sài Gòn là người Việt: không màu xám thép/tím than, không biểu cảm hài). Tư thế: `dvm_doc` (cầm giấy đọc), `dvm_dung` (tờ C2).
- **Chiến sĩ giải phóng 1975 (nhân vật chung):** da nâu đậm, mặt trái xoan, mũ cối xanh, quân phục xanh ô liu, dép cao su, súng đeo vai nòng chỉ lên trời (không chĩa vào ai). Tư thế: `bd75_dung` (tờ C3). Dùng lại được cho các tập 1975 sau.
- **Cờ Mặt trận Dân tộc Giải phóng miền Nam (biểu tượng):** nửa trên đỏ, nửa dưới xanh dương, sao vàng năm cánh ở giữa — `co_bay` (cờ bay, mép trái gắn cột), `co_gap` (cờ gấp) (tờ C3).
- **Xe tăng T-54/Type 59** vẽ trong nền 3D (không tách lớp): xanh ô liu, tháp pháo tròn, nòng dài, phủ cành lá; số hiệu 843/390 là lớp chữ trắng dựng bằng máy.
- Tờ gốc và prompt: `episodes/ep16_dinh_doc_lap/03_cast_prompts.md`.
