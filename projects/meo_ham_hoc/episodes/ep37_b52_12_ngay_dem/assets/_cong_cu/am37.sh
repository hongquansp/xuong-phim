# Tiếng động + nhạc nền ep37 (ElevenLabs). Tiếng dùng lại của tập cũ được chép vào assets/sfx/ (mp3 gốc; am37.py cân thành .wav).
# Chạy từ gốc xưởng: bash projects/meo_ham_hoc/episodes/ep37_b52_12_ngay_dem/assets/_cong_cu/am37.sh — chạy lại thì bỏ qua file đã có.
E=ep37_b52_12_ngay_dem; P=projects/meo_ham_hoc/episodes; A=$P/$E/assets
mkdir -p $A/sfx $A/music
# ── dùng lại
c(){ [ -f $A/sfx/$1.mp3 ] || cp $P/$2/assets/sfx/$1.mp3 $A/sfx/; }
for n in low_boom war_drum soft_chime dawn_birds; do c $n ep28_pham_ngu_lao; done
for n in tension_hold wind_low; do c $n ep34_nguyen_dia_lo; done
# ── tạo mới
s(){ [ -f $A/sfx/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py sfx --ep $E --name $1 --duration $2 --text "$3" | tail -1; }
s city_today 3 "Quiet residential lane in Hanoi today by a small lake: distant scooters passing, a few birds, soft daytime city ambience, calm, no music, no voices"
s siren_far 3 "A distant old hand-cranked air raid siren wailing slowly over a dark city at night, far away, eerie, no music"
s jet_drone 3 "The deep distant rumble of a huge jet bomber passing high overhead at night, low continuous roar slowly growing, ominous, no music"
s missile_launch 2 "A surface-to-air missile launching very close: an instant thunderous blast and a long tearing rocket roar rising away, cinematic, starts instantly"
s explosion_big 2.5 "A huge explosion high in the night sky, a deep heavy boom with a rolling echo over a city, cinematic, starts instantly"
s debris_whoosh 2 "A burning heavy object falling fast through the air with a roaring whoosh and crackling flames passing by, cinematic"
s water_splash 2 "A huge heavy object crashing into a small lake: an enormous water splash and hiss of steam, then water settling, starts instantly"
s fire_crackle 3 "Steady crackling fire burning on water at night, close, quiet hiss and pops, no music, no voices"
s villagers_murmur 3 "Villagers coming out of their houses at night murmuring in hushed indistinct voices, footsteps, a dog barking far away, no clear words"
s metal_crash 1.5 "A heavy red-hot piece of metal crashing onto a tiled roof, tiles breaking and clattering down, single impact, starts instantly"
s mud_buckets 3 "Workers in a muddy drained lake bed scooping wet mud into metal buckets with shovels, wet squelching sounds, daytime, calm, no voices"
# ── nhạc nền theo đoạn (am37.py ghép đúng mốc hình). Mốc: B05 13,40 · B06 15,77 (lặng sau cú rơi 20,3–21,3) · B07 21,30 · B10 36,00 · B12 46,87 · B14 58,27 · hết 64,80
m(){ [ -f $A/music/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py music --ep $E --out assets/music/$1.mp3 --seconds $2 --text "$3" | tail -1; }
m m1_dem 14 "Ominous night tension music at clear volume from the first second: a low cello drone, distant deep war drums, a tense pulse slowly building, wartime city at night under threat, cinematic, instrumental, no intro"
m m2_phong 3 "A short rising tension swell ending abruptly, high strings and a pounding drum building to a peak, cinematic, instrumental, no intro"
m m3_dan_quan 15 "Tender human music at clear volume from the first second: gentle Vietnamese dan bau and soft warm strings, relief mixed with quiet sorrow, a young woman by a burning lake at night, slow, cinematic, instrumental, no intro"
m m4_tu_hao 11 "Solemn proud music at clear volume from the first second: warm low brass and strings rising slowly, dignified, a long night ending, dawn approaching, cinematic, instrumental, no intro"
m m5_hom_nay 19 "Reflective present-day music at clear volume from the first second: soft piano and gentle Vietnamese dan tranh over warm strings, calm and thoughtful, memory living in an ordinary city street, ending on one deep quiet chord with a short ring-out, instrumental, no intro"
ls $A/sfx/*.mp3 | wc -l; ls $A/music
