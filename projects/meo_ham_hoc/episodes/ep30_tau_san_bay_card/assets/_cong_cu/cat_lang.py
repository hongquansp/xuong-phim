# Cắt bớt khoảng lặng trong một khối giọng: cat_lang.py <mp3 gốc> <align gốc> <mp3 ra> t1:d1 [t2:d2 …] — dời mốc align.json, cập nhật audio_sha1
import sys,json,hashlib,subprocess
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
src=Path(sys.argv[1]); al=json.loads(Path(sys.argv[2]).read_text(encoding="utf-8")); out=Path(sys.argv[3])
cuts=sorted(tuple(map(float,x.split(':'))) for x in sys.argv[4:])
keep=[];p=0.0
for t,d in cuts: keep.append((p,t)); p=t+d
keep.append((p,None))
parts=[];lab=[]
for i,(a,b) in enumerate(keep):
    parts.append(f"[0:a]atrim={a}" + (f":{b}" if b is not None else "") + f",asetpts=PTS-STARTPTS[p{i}]"); lab.append(f"[p{i}]")
f=";".join(parts)+";"+"".join(lab)+f"concat=n={len(lab)}:v=0:a=1[o]"
subprocess.run(["ffmpeg","-v","error","-y","-i",str(src),"-filter_complex",f,"-map","[o]","-ac","1","-b:a","128k",str(out)],check=True)
def sh(x):
    s=0.0
    for t,d in cuts:
        if x>=t+d: s+=d
        elif x>t: s+=x-t
    return x-s
al["character_start_times_seconds"]=[sh(x) for x in al["character_start_times_seconds"]]
al["character_end_times_seconds"]=[sh(x) for x in al["character_end_times_seconds"]]
al["audio_sha1"]=hashlib.sha1(out.read_bytes()).hexdigest()
out.with_suffix(".align.json").write_text(json.dumps(al,ensure_ascii=False),encoding="utf-8")
print("ok",out.name,"cắt",sum(d for _,d in cuts),"s")
