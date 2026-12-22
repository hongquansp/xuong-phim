# Tiếng động + nhạc nền ep34 (ElevenLabs). Tiếng dùng lại của tập cũ được chép vào assets/sfx/ (mp3 gốc; am34.py cân thành .wav).
# Chạy từ gốc xưởng: bash projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/assets/_cong_cu/am34.sh — chạy lại thì bỏ qua file đã có.
E=ep34_nguyen_dia_lo; P=projects/meo_ham_hoc/episodes; A=$P/$E/assets
mkdir -p $A/sfx $A/music
# ── dùng lại
c(){ [ -f $A/sfx/$1.mp3 ] || cp $P/$2/assets/sfx/$1.mp3 $A/sfx/; }
c fire_crackle ep28_pham_ngu_lao; c night_wind ep31_yet_kieu_xich_bich; c horse_gallop ep28_pham_ngu_lao; c time_whoosh ep27_dia_dao_cu_chi
c distant_rumble ep24_xe_tang_bon_nuoc; c gong_low ep31_yet_kieu_xich_bich; c heartbeat ep30_tau_san_bay_card; c wind_low ep18_the_chien_1
c low_boom ep31_yet_kieu_xich_bich; c dirt_slide ep28_pham_ngu_lao; c army_cheer ep28_pham_ngu_lao; c war_drum ep31_yet_kieu_xich_bich
c cloth_flop ep28_pham_ngu_lao; c horse_neigh_fire ep12_thanh_giong_hoat_hinh; c tension_hold ep30_tau_san_bay_card; c wind_ascend ep12_thanh_giong_hoat_hinh
c wind_cold ep25_meo_diep_vien_cia; c shimmer ep09_5_tran_danh_phong_kien; c soft_chime ep28_pham_ngu_lao; c temple_bell ep06_dien_bien_phu_tren_khong
c brush_stroke ep28_pham_ngu_lao; c pen_strike ep25_meo_diep_vien_cia; c dawn_birds ep28_pham_ngu_lao; c hero_rise ep31_yet_kieu_xich_bich
for n in mui_ten_luot lat_trang; do [ -f $A/sfx/$n.mp3 ] || ffmpeg -v error -i $P/ep21_viet_nam_1_sao/assets/sfx/$n.wav -b:a 192k $A/sfx/$n.mp3; done
# ── tạo mới
s(){ [ -f $A/sfx/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py sfx --ep $E --name $1 --duration $2 --text "$3" | tail -1; }
s bow_draw 2 "A large wooden longbow slowly drawn to full draw, creaking wood and a taut string stretching, very close, tense, faint night wind"
s bow_twang 1 "Single sharp twang of a big wooden longbow string being released, deep thrum and a fast arrow whoosh, close, cinematic, starts instantly"
s bow_drop 1.5 "An ornate wooden bow dropped onto hard wet stones, hollow wooden clatter and a small metallic ring, close, single impact"
s arrow_hit_target 1 "Arrow hitting the centre of a straw archery target, solid thunk and a short quiver, starts instantly"
# ── nhạc nền theo chương (am34.py ghép đúng mốc hình)
m(){ [ -f $A/music/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py music --ep $E --out assets/music/$1.mp3 --seconds $2 --text "$3" | tail -1; }
m m1_giai 14 "Dark tense night march music starting immediately at clear volume: slow heavy war drums like marching hooves, low cello ostinato, Vietnamese dan bau sliding notes, ominous and driving, 90 bpm, cinematic, instrumental, no intro"
m m2_chi_lang 14 "Epic mountain ambush battle music at full force from the first beat: thundering war drums, urgent low strings and brass stabs, chaotic night battle, rising tension, 130 bpm, cinematic, instrumental, no intro"
m m3_bong_toi 8 "Hushed mysterious suspense at clear volume from the first second: a low bamboo flute breathing over a deep soft drone and a slow heartbeat drum, night wind, very sparse, cinematic, instrumental, no intro"
m m4_mui_ten 10 "Grave solemn aftermath music starting immediately with one deep war drum hit: slow low strings, sorrowful dan bau melody, cold and final, cinematic, instrumental, no intro"
m m5_su 15 "Solemn ancient chronicle music at clear volume from the first second: dan tranh zither plucks over soft low strings and a slow temple-like pulse, reverent and thoughtful, like reading an old history book by lamplight, instrumental, no intro"
m m6_ket 9 "Majestic proud Vietnamese heroic finale at full warmth from the first beat: noble horns and strings, big taiko drums and dan tranh, rising to one resolved triumphant chord with a short ring-out, instrumental, no intro"
ls $A/sfx/*.mp3 | wc -l; ls $A/music
