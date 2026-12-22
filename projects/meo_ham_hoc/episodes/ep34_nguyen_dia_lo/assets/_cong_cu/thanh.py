# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy","librosa"]
# ///
# Đường cao độ của một chữ: thanh.py <takes> B14:Kiêu B09:ùa …
import sys,json,subprocess,numpy as np,librosa
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
V=Path(sys.argv[1])
for q in sys.argv[2:]:
    b,w,*alt=q.split(':')
    for f in sorted(V.glob(f"*/{b}.mp3")):
        if not f.with_suffix(".align.json").exists(): continue
        al=json.loads(f.with_suffix('.align.json').read_text(encoding='utf-8'))
        t="".join(al["characters"]); k=-1
        for c in [w]+alt:
            k=t.find(c); 
            if k>=0: w2=c;break
        if k<0: continue
        a,z=al["character_start_times_seconds"][k],al["character_end_times_seconds"][k+len(w2)-1]
        raw=subprocess.run(["ffmpeg","-v","error","-i",str(f),"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
        x=np.frombuffer(raw,np.float32)
        f0,_,_=librosa.pyin(x,fmin=60,fmax=420,sr=16000,frame_length=1024,hop_length=128)
        seg=f0[int(a*125):int(z*125)+1]; seg=seg[~np.isnan(seg)]
        if len(seg)<4: print(b,w2,f.parent.name,'ít dữ liệu',round(z-a,2)); continue
        p=[np.median(s) for s in np.array_split(seg,5)]
        print(b,w2.ljust(6),f.parent.name.ljust(6),f"{a:5.2f}–{z:5.2f}"," ".join(f"{v:4.0f}" for v in p),f" dốc {12*np.log2(p[-1]/p[0]):+5.1f} nửa cung",flush=True)
