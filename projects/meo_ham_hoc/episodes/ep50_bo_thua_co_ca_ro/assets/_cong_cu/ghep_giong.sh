#!/usr/bin/env bash
# Ghép giọng ep50 từ các lượt đã chọn (CHON.md): chép lượt → cắt tiếng "ừm"/tiếng thở đầu khối → nhịp riêng → audio_sync. Chạy từ gốc xưởng.
set -e
D=projects/meo_ham_hoc/episodes/ep50_bo_thua_co_ca_ro; V=$D/assets/voice; C=$D/assets/_cong_cu
pick(){ cp $V/_takes/$2/$1.mp3 $V/$1.mp3; cp $V/_takes/$2/$1.align.json $V/$1.align.json; }
pick B01 s104; pick B02 s7; pick B03 s11; pick B04 s11; pick B05 s104; pick B06 s11; pick B07 s7; pick B08 s7; pick B09 s7; pick B10 s7; pick B11 s11
node $C/cat_dau.mjs $V B04=0.14 B05=0.80 B09=0.60
node $C/nhip.mjs $V B08=0.96 B09=0.88 B10=0.88 B11=0.96
uv run pipelines/audio_sync.py --ep ep50_bo_thua_co_ca_ro --gap 0.1 --tempo 1.25 --pause B06=1.0,B08=0.35,B09=0.55,B10=1.8 --level -18
