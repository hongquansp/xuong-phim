# Tiếng động ep49 (ElevenLabs, khoảng 11 ký tự mỗi giây). Tiếng dùng lại của tập cũ do am49.py chép và cân; ở đây chỉ TẠO MỚI những tiếng tập cũ không có.
# Chạy từ gốc xưởng: bash projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/_cong_cu/am49.sh — file đã có thì bỏ qua.
E=ep49_con_ran_va_cai_cua
s(){ uv run pipelines/elevenlabs_tts.py sfx --ep $E --name $1 --duration $2 --influence 0.6 --text "$3" | tail -1 & }
s engine_loop 2 "A small city motorbike suddenly accelerates and zooms past very close from left to right, sharp doppler, small 110cc engine, starts instantly, no horn, no voices, no music"
s engine_away 1.5 "A small city motorbike driving away and fading into the distance on a quiet street, starts instantly, no horn, no voices, no music"
s saw_shing 1 "The thin steel blade of a hand saw scraped once by something small, one short bright metallic shing with a tiny ring, very close, starts instantly, no music"
s snake_slither 1.5 "A small snake slithering slowly over a dry wooden floor with sawdust, soft dry scales rustling, very close and quiet, no voices, no music"
wait
s snake_hiss 1 "A small snake gives one angry sharp hiss, very close, starts instantly, short, no music"
s squeeze_steel 2 "Leather and thick rope wrapped tighter and tighter around a thin steel saw blade, creaking and groaning under extreme tension, rising until the last moment, starts instantly, no music"
s scales_fall 1.5 "A handful of tiny light dry seeds falling and scattering on a wooden floor in a silent room, small separate ticks, starts instantly, no music"
s lamp_out 1 "The flame of an old oil lamp goes out, one soft puff of breath and a faint sizzle in a silent room, starts instantly, no music"
wait
s bat_wings 1.2 "A very small bat flapping its leathery wings quickly and flying away with one tiny squeak, very close, starts instantly, no music"
s horse_snort 1.2 "A startled horse snorts sharply and stamps one hoof on grass, very close, starts instantly, no music"
s horse_down 1.5 "An exhausted horse sinks down on soft grass, one low heavy soft thud and a long tired breath out, starts instantly, no music"
wait
