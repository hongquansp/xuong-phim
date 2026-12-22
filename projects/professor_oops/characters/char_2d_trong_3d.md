---
file: char_2d_trong_3d
project_id: professor_oops
version: 1
updated: 2026-12-06
status: bản thử — chờ chủ kênh xem ảnh thử phong cách
---

# Kinh thánh hình ảnh — nhân vật 2D trong cảnh 3D

> **Áp dụng từ ep03** theo lời chủ kênh (2026-12-06): *"Video làm kiểu này hơi chán. Bây giờ làm đúng theo phong cách kênh mẫu tôi gửi, từ góc máy, cách tạo hình ảnh, nhân vật.... Không giữ nhân vật như hiện tại nữa, cũng bỏ qua vấn đề xuyên không hay 3 nhân vật."*
> Thay cho `char_oops_trio_2d.md` (bộ ba thầy Oops – Mia – Leo, đầu khối đồ chơi — chỉ còn để tra cứu ep01, ep02).
> Tư liệu về kênh mẫu: `research/2026-12-06_ricksclips3000_phan-tich-hinh.md` (đã xem 3 video trực tiếp) + DNA `templates_dna/dna_kechuyen_nghichly_nhanvat_short.json`.

## 1. Kênh mẫu làm thế nào (điều mình học)

| | Kênh mẫu | Cách làm của xưởng |
|---|---|---|
| Hình | Hoạt hình dựng trong không gian 3D thật, nhân vật 2D phẳng đặt như tấm bìa trong cảnh 3D | Nền 3D vẽ riêng **cho từng góc máy** (Codex) + nhân vật 2D tách lớp (Codex, nền magenta) ghép trong Remotion (`anim_scene`), máy quay chuyển động, các lớp trượt lệch nhau |
| Góc máy | Gần như mỗi cú cắt một góc: góc thấp ống kính rộng, phối cảnh sâu, cận cảnh xóa phông, toàn cảnh choáng ngợp, góc nhìn thứ nhất, lia nhanh có nhòe | Mỗi cảnh một nền với góc máy riêng (mục 4); lia nhanh nối cảnh; xóa phông nền ở cận cảnh |
| Nhân vật | Không lặp giữa các video; nhận ra bằng mũ + màu áo + đạo cụ; mặt tối giản, biểu cảm phóng đại kiểu meme | Nhân vật **chỉ thuộc từng tập**, cùng một khuôn vẽ (mục 2); biểu cảm phóng đại (mắt trợn, há hốc, giọt mồ hôi) |
| Giọng | Một người kể ngôi thứ ba | Một người kể (`project.json → voice`) |
| Chữ | Phụ đề 1–3 từ, trắng viền đen, ~70% chiều cao | Như vậy (`rules.md` mục 1) |

## 2. Khuôn nhân vật của kênh (khác dấu hiệu nhận diện của kênh mẫu)

Kênh mẫu dùng **đầu trắng tinh, tròn, không mũi, không tai + thân viên nang + tay chân que + bàn tay chấm tròn** cho mọi nhân vật — đó là dấu hiệu nhận diện của họ, luật lõi mục 2 cấm dùng lại. Khuôn của kênh mình giữ cùng tinh thần (phẳng, đơn giản, đọc được trên điện thoại) nhưng khác ở những điểm nhìn thấy ngay:

- **Màu da riêng cho từng nhân vật** (nâu sáng, nâu, nâu đậm, hồng nhạt…) — **không bao giờ trắng tinh**.
- **Có nét mũi** cong nhỏ; mắt tròn trắng với đồng tử đen nhỏ; lông mày ngắn dày, linh hoạt; miệng đơn giản.
- **Thân là hình bộ quần áo** (áo da thú, áo choàng, áo khoác…) — không phải viên nang trơn.
- Tay chân nét que sẫm màu; **bàn tay bao tay tròn có ngón cái**; bàn chân tròn nhỏ.
- **Tỉ lệ chibi kiểu người que** (giống tinh thần kênh mẫu): đầu tròn **to bằng cả phần thân bên dưới** (≈ một nửa chiều cao); thân là hình áo nhỏ; tay chân **một nét que** sẫm màu, không vẽ cơ, không vẽ đầu gối. Viền nâu sẫm đều, tô màu phẳng, không đổ bóng, rất ít chi tiết.
- Lần thử đầu (`T_C1_…`) ra tỉ lệ truyện tranh thường (đầu nhỏ, chân tay dài) — **không dùng**; khối dưới đây là bản đạt (`T_C2_…`).

### STYLE_ANCHOR (chép nguyên văn vào mọi prompt vẽ nhân vật)

```
VERY SIMPLE flat 2D style for funny vertical history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple tunic or cloak shape; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive like a meme cartoon — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth (opening wide only for big emotions). Each character has their OWN warm skin tone — never white.
```

### CUTOUT (cuối mọi prompt tờ tư thế)

```
Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.
```

### NEGATIVE_CHARACTER

```
Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person, anime style, magenta or pink on the characters, text, letters, numbers, watermark, logo, extra fingers, blood.
```

## 3. Nền 3D

### BACKGROUND_ANCHOR (chép nguyên văn vào mọi prompt nền)

```
Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination).
```

Sau khối này: **góc máy** (mục 4) + nội dung cảnh + chỗ trống để ghép nhân vật ("empty, ready for a character to be added later") + ánh sáng/màu theo cảm xúc (ấm khi an toàn/đắc thắng, lạnh xanh khi nguy, rực cam khi cao trào).

### NEGATIVE_BACKGROUND

```
No people, no characters, no animals, no text, no letters, no watermark, no logo.
```

## 4. Bảng góc máy (mỗi cảnh chọn một — không lặp một góc quá 2 cảnh liền nhau)

| Mã | Góc máy (đưa vào prompt nền) | Dùng khi |
|---|---|---|
| G-THAP | extreme LOW camera angle with a very wide-angle lens, deep perspective leading to the background | Mở đầu, nhân vật làm điều lạ; kẻ chế giễu đứng sừng sững |
| G-CAN | close-up, character large in the foreground, background strongly blurred (shallow depth of field) | Phản ứng, biểu cảm phóng đại, câu thoại |
| G-TOAN | wide establishing shot, tiny figures, dramatic scale | Đặt cược, thời gian trôi, thời tiết |
| G-CAO | high angle looking down | Bị cô lập, đám đông cười |
| G-VAT | macro close-up of an object, no characters | Giải thích cơ chế (tia lửa, vật liệu) |
| G-VAI | over-the-shoulder, a character's back blurred in the near foreground | Hai phe đối diện |
| G-NGUOC | worm's-eye view looking straight up | Nhìn trời, cao trào |

## 5. Nhân vật của từng tập

Mỗi tập ghi bảng vai ở đây (hoặc trong `03_cast_prompts.md` của tập): mô tả trang phục + đạo cụ, danh sách tư thế, tờ gốc, file tách lớp.

### ep03_prehistoric_fire

- **Cậu bé (the kid):** thiếu niên tiền sử, tóc nâu sẫm rối vài chỏm nhọn, áo da thú cam nâu không tay, thắt lưng nâu đậm, túi da nhỏ bên hông, chân trần; da nâu sáng.
- **Người giữ lửa (the fire keeper):** ông già cao, râu bạc rậm, lông mày bạc, áo choàng lông xanh xám dày ngoài áo nâu, vòng cổ xương nhỏ, gậy gỗ cao có ngọn đuốc; da nâu.
- **Người trong bộ lạc:** A — đàn ông thấp đậm, da nâu đậm, búi tóc đen, áo lông xanh rêu, **vòng cổ 3 khúc xương**; B — phụ nữ da nâu, bím tóc nâu đỏ, váy lông xám chấm trắng; C — bé gái da nâu sáng, hai bím tóc ngắn, áo nâu nhạt. Giữ đúng trang phục ở mọi cảnh (AI kiểm v4 phát hiện người A thiếu vòng cổ ở một tờ → đã vẽ lại).
- Tờ đã dùng: `episodes/ep03_prehistoric_fire/03_cast_prompts.md`.
- Tờ thử đạt: `episodes/ep03_prehistoric_fire/assets/cast/_goc/T_C2_to_nhan_vat_thu.png` (6 tư thế, tách ở `assets/cast/_tach_thu/`); khung ghép thử: `episodes/ep03_prehistoric_fire/renders/thu_phong_cach/`.
- **Khi vẽ thật:** mỗi tờ 2–3 tư thế (tờ 6 tư thế chỉ ra hình ~400 px, phóng lên cận cảnh bị mờ); luôn kèm `-i` tờ thử đạt để giữ đúng mặt, tỉ lệ, màu.
- **Bố cục:** mặt nhân vật nằm **trên** dải phụ đề (~70% chiều cao) — đặt chân nhân vật cận cảnh ở ~0,98–1,0, cao 0,6–0,72 khung.

### ep04_falkirk_wheel

- **Cô kỹ sư (she, hư cấu):** phụ nữ trẻ, da nâu vừa, tóc xoăn đen ngắn dưới mũ bảo hộ vàng, kính tròn, áo phản quang cam ngoài áo len xanh navy.
- **Ông chủ kênh đào (the canal boss, hư cấu):** ông già thấp đậm, da hồng nhạt má đỏ, ria mép xám rậm kiểu hải mã, mũ dẹt vải tweed nâu, gilê tweed xanh lá, luôn cầm tách trà trắng.
- **Hội đồng:** ông hói đeo kính áo xám cà vạt đỏ; bà tóc bob đỏ áo navy; ông cao gầy râu xám áo nâu.
- Tờ đã dùng: `episodes/ep04_falkirk_wheel/03_cast_prompts.md`. Không vẽ người thật (kiến trúc sư, Nữ hoàng…).
