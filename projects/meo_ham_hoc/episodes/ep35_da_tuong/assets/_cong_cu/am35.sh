# Tiếng động + nhạc nền ep35 (ElevenLabs). Tiếng dùng lại của tập cũ được chép vào assets/sfx/ (mp3 gốc; am35.py cân thành .wav).
# Chạy từ gốc xưởng: bash projects/meo_ham_hoc/episodes/ep35_da_tuong/assets/_cong_cu/am35.sh — chạy lại thì bỏ qua file đã có.
E=ep35_da_tuong; P=projects/meo_ham_hoc/episodes; A=$P/$E/assets
mkdir -p $A/sfx $A/music
# ── dùng lại
c(){ [ -f $A/sfx/$1.mp3 ] || cp $P/$2/assets/sfx/$1.mp3 $A/sfx/; }
for n in low_boom heartbeat war_drum cloth_flop gong_low soft_chime dawn_birds; do c $n ep28_pham_ngu_lao; done
for n in storm_rain metal_ting hall_steps; do c $n ep31_yet_kieu_xich_bich; done
for n in tension_hold wind_low time_whoosh wind_cold temple_bell; do c $n ep34_nguyen_dia_lo; done
# ── tạo mới
s(){ [ -f $A/sfx/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py sfx --ep $E --name $1 --duration $2 --text "$3" | tail -1; }
s lamp_wick 2 "Quiet crackle and soft sputter of an oil lamp wick burning in a silent wooden room at night, close and intimate, no music"
s whisper_crowd 2 "Several men whispering secretly in hushed indistinct voices while walking in steady rain, no clear words, a suspicious murmur"
s iron_drop 1 "A small iron cap thrown down onto wet stones, one sharp metallic clink and a short bounce, single impact, starts instantly"
s staff_steps 2 "Slow calm footsteps on a wet stone mountain path with a plain wooden walking staff tapping the stones, light rain"
s sword_draw 1.5 "A steel sword drawn quickly from a wooden scabbard, crisp metallic scrape and a long shimmering ring, very close, cinematic, starts instantly"
s coffin_lid 2.5 "A heavy wooden coffin lid sliding slowly shut and closing with a deep soft thud in a quiet incense-filled hall, solemn"
# ── nhạc nền theo chương (am35.py ghép đúng mốc hình). Mốc: B05 12,30 · B08 27,23 (im) · B09 32,77 · B10 35,53 · B12 49,23 · B14 58,27 · hết 64,90
m(){ [ -f $A/music/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py music --ep $E --out assets/music/$1.mp3 --seconds $2 --text "$3" | tail -1; }
m m1_loi_dan 13 "Dark intimate tension music at clear volume from the first second: a low cello drone, a slow heartbeat drum, a Vietnamese dan bau sliding sadly, a deathbed secret by lamplight, ominous, cinematic, instrumental, no intro"
m m2_gia_no 15 "Warm solemn intimate music at clear volume from the first second: gentle dan tranh zither plucks over soft warm strings, like a quiet confession by oil lamp at night, loyal and noble, slow, cinematic, instrumental, no intro"
m m3_cam_dong 5 "Tender moving swell from the first beat: warm strings and a soft bamboo flute rising gently, emotional and grateful, cinematic, instrumental, no intro"
m m4_nguoi_con 14 "Cold suspenseful music at clear volume from the first second: icy high string harmonics, sparse low piano notes and a ticking pulse, a father testing his son, uneasy, building slowly, cinematic, instrumental, no intro"
m m5_guom 9 "Stern grave aftermath music starting immediately with one deep drum hit: low brass and dark strings, a funeral temple bell, heavy and final, cinematic, instrumental, no intro"
m m6_ket 8 "Reflective noble Vietnamese finale at clear volume from the first beat: dan tranh and warm strings, half warm half cold harmony, resolving to one deep quiet chord with a short ring-out, instrumental, no intro"
ls $A/sfx/*.mp3 | wc -l; ls $A/music
