#!/usr/bin/env bash
# Nền ảnh bìa ep33: ghép từ khung hình sạch của chính video (chữ số máy vẽ nên luôn đúng),
# dời nội dung xuống để chừa ~1/3 phía trên cho chữ bìa. Chạy từ gốc xưởng: bash <tập>/assets/_cong_cu/bia33.sh
set -e
E=ep33_con_so_142857
D=projects/meo_ham_hoc/episodes/$E
S=$D/renders/stills/${E}_f_
O=$D/assets/thumbnails
export PATH="$LOCALAPPDATA/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin:$PATH"
( cd studio_remotion && node scripts/render.mjs $E --still 30,765,1830 --clean | tail -1 )
mkdir -p $O
# 1 · khung 30: vách khắc 142857 + con dấu LỜI ĐỒN + điện thoại, bàn tay — dời xuống 260 px (lặp hàng gạch trên cùng)
ffmpeg -y -loglevel error -i ${S}30.png -filter_complex "[0]split[a][b];[a]crop=1080:260:0:0[t];[b]crop=1080:1660:0:0[m];[t][m]vstack" $O/bg_1.png
# 2 · khung 765: đèn kéo quân + 142857 × 7 = ? — giữ trăng ở góc trên, kéo dài dải trời (hàng 165) thêm 455 px
ffmpeg -y -loglevel error -i ${S}765.png -filter_complex "[0]split=3[a][b][c];[a]crop=1080:165:0:0[t];[b]crop=1080:1:0:165,scale=1080:455:flags=bilinear[f];[c]crop=1080:1300:0:165[m];[t][f][m]vstack=3" $O/bg_2.png
# 3 · khung 1830: bạn học sinh nháy mắt + điện thoại trước vách — dời xuống 160 px
ffmpeg -y -loglevel error -i ${S}1830.png -filter_complex "[0]split[a][b];[a]crop=1080:160:0:0[t];[b]crop=1080:1760:0:0[m];[t][m]vstack" $O/bg_3.png
SZ=("" "" "" "--size 112")  # ảnh 3: "KIM TỰ THÁP?" dài, cỡ tự tính bị ngắt 3 dòng
for n in 1 2 3; do ( cd studio_remotion && node scripts/render.mjs $E --thumbs --only $n --bg assets/thumbnails/bg_$n.png ${SZ[$n]} | tail -1 ); done
