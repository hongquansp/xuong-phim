# Thêm lặng tại một mốc trong khối: gian.py <mp3 gốc> <align gốc> <mp3 ra> t:giây
import sys,json,hashlib,subprocess
from pathlib import Path
src,al,out=Path(sys.argv[1]),json.loads(Path(sys.argv[2]).read_text(encoding="utf-8")),Path(sys.argv[3]); t,d=map(float,sys.argv[4].split(':'))
f=f"[0:a]asplit[a][b];[a]atrim=0:{t},asetpts=PTS-STARTPTS,apad=pad_dur={d}[p];[b]atrim={t},asetpts=PTS-STARTPTS[q];[p][q]concat=n=2:v=0:a=1[o]"
subprocess.run(["ffmpeg","-v","error","-y","-i",str(src),"-filter_complex",f,"-map","[o]","-ac","1","-b:a","128k",str(out)],check=True)
for k in ("character_start_times_seconds","character_end_times_seconds"): al[k]=[x+d if x>=t else x for x in al[k]]
al["audio_sha1"]=hashlib.sha1(out.read_bytes()).hexdigest()
out.with_suffix(".align.json").write_text(json.dumps(al,ensure_ascii=False),encoding="utf-8")
