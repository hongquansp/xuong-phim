# P30_chia_doi = nửa trái P18_tay_tren_vai (ấm) | nửa phải P27_guom_truoc_qt (lạnh), đường ranh màu đồng — cảnh câu kết B14 (không vẽ bằng AI)
# Chạy từ gốc xưởng: bash projects/meo_ham_hoc/episodes/ep35_da_tuong/assets/_cong_cu/ghep35.sh
B=projects/meo_ham_hoc/episodes/ep35_da_tuong/assets/broll
ffmpeg -v error -y -i $B/P18_tay_tren_vai.png -i $B/P27_guom_truoc_qt.png -filter_complex \
 "[0]crop=470:1672:235:0[l];[1]crop=471:1672:205:0[r];[l][r]hstack,drawbox=x=467:y=0:w=6:h=1672:color=0xB8864B@1:t=fill" \
 -frames:v 1 $B/P30_chia_doi.png && echo "✓ P30_chia_doi.png"
