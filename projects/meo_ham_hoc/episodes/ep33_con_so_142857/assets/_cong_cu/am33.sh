# Nhạc nền ep33 (ElevenLabs music). Tiếng động dùng lại của tập cũ (đã chép vào assets/sfx/). Chạy lại thì bỏ qua file đã có.
# Chạy từ gốc xưởng: bash projects/meo_ham_hoc/episodes/ep33_con_so_142857/assets/_cong_cu/am33.sh
E=ep33_con_so_142857; A=projects/meo_ham_hoc/episodes/$E/assets
m(){ [ -f $A/music/$1.mp3 ] || uv run pipelines/elevenlabs_tts.py music --ep $E --out assets/music/$1.mp3 --seconds $2 --text "$3" | tail -1; }
m m1_bi_an 10 "Mysterious playful puzzle music starting immediately, plucked harp and soft marimba in an exotic ancient Egyptian scale, light hand drum, curious and a little comic, 100 bpm, instrumental, no intro"
m m2_xoay 7 "Bright bouncy discovery music starting immediately, marimba and pizzicato strings playing a short repeating circular melody, cheerful clever surprise, 110 bpm, instrumental, no intro"
m m3_den 13 "Magical Vietnamese Mid-Autumn lantern night music starting immediately, dan tranh zither and bamboo flute over a gentle spinning music-box waltz, wonder and warmth, slowly building excitement, instrumental, no intro"
m m5_don 12 "Cheeky comedic rumor music starting immediately, sneaky bassoon and pizzicato strings, gossip spreading in a group chat, playful and funny, instrumental, no intro"
m m6_giai 12 "Calm clever explainer music starting immediately, soft clockwork ticking pulse, warm felt piano and light pizzicato, steady 95 bpm, the satisfying feeling of understanding a neat trick, instrumental, no intro"
m m7_ket 12 "Uplifting aha moment music starting immediately, warm strings and bright marimba rising with confidence, ending on a satisfying resolved chord, instrumental, no intro"
