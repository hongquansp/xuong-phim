---
file: research
project: meo_ham_hoc
date: 2026-12-10
author: Claude
topic: Cách vẽ mới "phim rối nước" — thử cho ep21_viet_nam_1_sao
---

# Cách vẽ mới: phim rối nước

Chủ kênh (2026-12-10, khi duyệt G0 ep21): *"xem cách vẽ bây giờ OK chưa. Hãy tự sáng tạo ra cách vẽ để cuốn hút người xem hơn nữa nhé"*.

## 1. Cách vẽ hiện tại yếu ở đâu

- Nhân vật 2D phẳng đặt trên nền 3D nhiều chi tiết: **hai thế giới khác nhau**, trông như miếng dán.
- Dáng đứng thẳng, mặt ít cảm xúc; nhiều khung cảnh đẹp mà trống.
- Sáng đều cả khung, không có điểm nhìn chính.
- Không có gì riêng của kênh hay của Việt Nam; lướt qua giống nhiều kênh dùng AI khác.

## 2. Đã thử (7 ảnh, Codex)

Cùng một cảnh mở đầu ep21, bốn chất liệu: `episodes/ep21_viet_nam_1_sao/assets/style_test/to_xem/1_bon_chat_lieu.jpg`

| Chất liệu | Mạnh | Yếu |
|---|---|---|
| Rối nước | Riêng của Việt Nam, nước và ánh sáng đẹp | Bản đầu nhân vật nhỏ, tối |
| Đất nặn | Mặt rõ và buồn cười nhất | Giống phim đất nặn nước ngoài |
| Sách giấy nổi | Nhiều lớp, ấm | Màu nâu đều, kém nổi |
| Sơn mài | Tương phản rất mạnh | Quá nghiêm cho chuyện hài, dễ bị tưởng là tranh Nhật |

**Chọn:** sân khấu rối nước + khuôn mặt to, biểu cảm như bản đất nặn → `2_roi_nuoc_ba_canh.jpg`.

## 3. Vì sao hợp ep21

- **Cử động cứng thành đúng chất:** con rối vốn nhấp nhô, giật nhẹ. Cách dựng di chuyển từng lớp ảnh của xưởng từng bị cứng, ở đây lại hợp.
- **Nước kể chuyện:** mỗi đội quân **trồi lên từ mặt nước**, chấm 1 sao, rồi **chìm nghỉm** "ọc ọc". Năm 1995, hai người ôm nhau và **không ai chìm nữa**.
- **1288 cười bằng hình:** con rối thứ hai trồi lên đúng chỗ cũ, giữa đúng bãi cọc cũ, thấy chiếc mũ của người trước trôi ngang.
- **Nhạc:** trống, sáo, chũm chọe không khí rối nước (nhạc tự tạo).

## 4. Công thức vẽ

**STYLE_ANCHOR**

```
"Vietnamese water-puppet cinema": the whole film happens on a traditional Vietnamese WATER PUPPET stage (mua roi nuoc). Every character and prop is a hand-carved, hand-painted LACQUERED WOODEN PUPPET: chunky toy-like proportions, HUGE round head (about 45 percent of the height), big carved expressive eyes and thick painted eyebrows, soft round vermilion cheeks, visible wood grain, tiny paint chips, glossy varnish with wet highlights, simple wooden joints. Puppets rise out of REAL emerald-green water: ripples, splashes, droplets and mirror reflections. Scenery pieces are carved painted wooden stage props standing in the same water. Cinematic macro photography, bright punchy warm key light on the main puppet, colourful rim light, deep teal background, saturated vermilion, gold, jade green. One single coherent world, premium stop-motion film look.
```

**NEGATIVE**

```
text, letters, numbers, watermark, logo, user-interface elements, flags with symbols, Chinese or Japanese style lanterns and architecture, blood, wounds, dead bodies, weapons pointed at people, likeness of any real person, exaggerated ethnic features, realistic human skin, strings from above
```

- Giữ má hồng đỏ son, dấu riêng của kênh. Ảnh tham chiếu: `rn_938.png` (vai hài), `rn_1995.png` (vai nghiêm).
- Sao, chữ, khung đánh giá do máy dựng, không để AI vẽ. Ảnh thử có sao vẽ sẵn chỉ để xem bố cục.

## 5. Phải sửa và phải thử trước khi vẽ thật

- **Tuổi năm 1995:** Robinson sinh 1943, bà Lai 17 tuổi năm 1965 → khoảng 52 và 47 tuổi. Ảnh thử vẽ hai người **già quá**, phải vẽ lại.
- **Đã thử chuyển động (2026-12-10):** đoạn 5 giây `episodes/ep21_viet_nam_1_sao/assets/style_test/to_xem/4_thu_chuyen_dong_5_giay.mp4`, mã dựng `studio_remotion/src/dev/roi_nuoc_test.tsx`. Rối trồi lên và chìm khớp mặt nước, có bóng soi, gợn sóng, bọt. Cách vẽ: nền sân khấu không có rối + rối hai tư thế trên nền xanh lá, vẽ tới hông; máy dựng che phần dưới mặt nước. Nên cải thiện: cánh tay chưa cử động riêng, màn nước bắn còn hơi giả, ba âm thanh là tiếng tạm.
- Không dùng lại được ảnh các tập cũ; ước tính vẽ mới khoảng 18–22 ảnh.
- Khác `rules.md` mục 1 (chibi 2D trong cảnh 3D) → cần chủ kênh đồng ý, đề xuất **chỉ thử ở ep21** rồi so số liệu ở mốc 48 giờ.
