#!/usr/bin/env bash
# Ghép ảnh kiểm thành tờ: to_anh.sh <tên tờ> <cột> <ảnh…>
O=projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong/renders/_soat; n=$1; c=$2; shift 2
a=(); f=""; i=0; for x in "$@"; do a+=(-i "$x"); f+="[$i:v]scale=360:-2,setsar=1[v$i];"; i=$((i+1)); done
l=""; for ((j=0;j<i;j++)); do l+="[v$j]"; done
lay=""; for ((j=0;j<i;j++)); do [ $j -gt 0 ] && lay+="|"; lay+="$(( (j%c)*366 ))_$(( (j/c)*646 ))"; done
ffmpeg -v error -y "${a[@]}" -filter_complex "$f${l}xstack=inputs=$i:layout=$lay:fill=white" -frames:v 1 $O/$n.png
