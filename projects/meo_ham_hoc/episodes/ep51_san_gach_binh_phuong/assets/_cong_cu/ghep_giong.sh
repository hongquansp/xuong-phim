#!/usr/bin/env bash
# Ghép giọng ep51 từ các lượt đã chọn (CHON.md) → audio_sync. Chạy từ gốc xưởng.
set -e
D=projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong; V=$D/assets/voice
pick(){ cp $V/_takes/$2/$1.mp3 $V/$1.mp3; cp $V/_takes/$2/$1.align.json $V/$1.align.json; }
pick B01 s11; pick B02 s11; pick B03 s11; pick B04 s104; pick B05 s11; pick B06 s104; pick B07 s11; pick B08 s11; pick B09 s104; pick B10 s104; pick B11 s104
uv run pipelines/audio_sync.py --ep ep51_san_gach_binh_phuong --gap 0.1 --tempo 1.22 --pause B05=1.0,B08=1.2,B09=0.25 --level -18
