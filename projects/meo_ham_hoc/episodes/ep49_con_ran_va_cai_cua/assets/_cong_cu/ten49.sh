# Đổi tên hình đã tách (assets/cast/_tach/<tờ>_<số>.png) → tên dùng trong bảng chia cảnh. Chạy từ gốc xưởng sau cutout.py.
D=projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/cast; t(){ [ -f $D/_tach/$1.png ] && cp $D/_tach/$1.png $D/$2.png || echo "THIẾU $1"; }
t C1_1 ngua_dung; t C1a_2 ngua_giat   # C1a = lượt vẽ đầu của tờ C1 (dáng giật mình đạt); C1 = lượt vẽ lại, dáng đứng hiền hơn
t C2_1 ngua_phi_a; t C2_2 ngua_phi_b; t C3_1 ngua_kiet; t C3_2 ngua_nam
t C4_1 doi_len; t C4_2 doi_xuong; t C4_3 doi_ngu
t C5_1 nguoi_dien_thoai; t C5_2 nguoi_om_cua; t C5_3 nguoi_di
t C6_1 xe_minh; t C6_2 xe_minh_gian; t C6_3 xe_kia
t O1_1 chan_ngua_doi; t O1_2 cai_thia; t O1_3 khung_thoai_cua
