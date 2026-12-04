# templates_dna/ — Thư viện DNA video

Mỗi file JSON ở đây là **công thức nhịp độ & bố cục** bóc tách từ một video thành công (skill 01). DNA ghi lại **cách làm**, không chứa lời thoại hay tài sản của video gốc, nên tái sử dụng được cho nhiều tập.

## Quy ước

- Tên file: `dna_<ngach>_<mo_ta_ngan>.json` — chữ thường, số, gạch dưới. `dna_id` trong file **trùng** tên file.
  Ví dụ: `dna_congnghe_so_sanh_3_san_pham.json`
- Schema: [`_workflows/schemas/dna.schema.json`](../_workflows/schemas/dna.schema.json). Dòng đầu mỗi file: `"$schema": "../_workflows/schemas/dna.schema.json"`.
- Kiểm tra: `node _workflows/bin/studio.mjs validate templates_dna/<file>.json`
- Một DNA chỉ vào thư viện sau khi chủ kênh duyệt **G1** của tập đã tạo ra nó.

## Cách dùng

| Ai | Dùng DNA để |
|---|---|
| Skill 03 (kịch bản) | `structure`, `hook`, `verbal_bridges`, `retention_devices` → khung kịch bản, vị trí open loop |
| Skill 04 (storyboard) | `pacing`, `template_type_mix`, `transitions`, `audio` → độ dài cảnh, chọn template, mật độ SFX |
| Skill 05 (Remotion) | `text_layout`, `visual_psychology` → bố cục chữ, chuyển động |
| Brief chế độ B | khai báo `dna_ref` để mượn nhịp của một DNA đã kiểm chứng |

## Mục lục

| File | Ngách | Định dạng | Video nguồn | Tin cậy | Đã dùng ở tập |
|---|---|---|---|---|---|
| [dna_khampha_doi_goc_nhin_short.json](dna_khampha_doi_goc_nhin_short.json) | Khám phá / "đổi góc nhìn" | Short 54 s | [Hà Mã Nũng Nịu](https://www.youtube.com/shorts/_nM_kaAX28Q) · 19,8 triệu lượt xem | high | ep01_mui_mua *(✅ G1 duyệt 2026-11-26)* |
| [dna_kechuyen_nghichly_nhanvat_short.json](dna_kechuyen_nghichly_nhanvat_short.json) | Kể chuyện cơ chế qua nhân vật (lịch sử / khoa học) | Short 65 s | [Ricks Clips](https://www.youtube.com/shorts/7xS87iActkU) · 31,8 triệu lượt xem | medium | ep02_coc_bach_dang *(⏳ chờ G1)* |

**Tài liệu kèm thư viện** (không phải DNA): [khảo sát kênh Ricks Clips](2026-11-27_khao-sat-ricks-clips.md) · [khảo sát giờ đăng Shorts kênh Việt](2026-11-28_khao-sat-gio-dang-shorts-vn.md) · [kinh thánh nhân vật `char_lichsu_dong_ho_2d`](char_lichsu_dong_ho_2d.md) *(chờ chủ kênh duyệt)*
