# takes.sh <nhãn> <seed> [tham số synth…] — lồng một lượt, cất vào _takes/<nhãn>
E=projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card; N=$1; S=$2; shift 2
uv run $E/assets/_cong_cu/tts_x.py ${ST:--} ${BO:-0} --ep ep30_tau_san_bay_card --force --seed $S --replace "Card=Các" --replace "radio=ra-đi-ô" "$@" 2>&1 | tail -4
mkdir -p $E/assets/voice/_takes/$N; mv $E/assets/voice/B*.mp3 $E/assets/voice/B*.align.json $E/assets/voice/_takes/$N/
