# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy","librosa"]
# ///
import sys,subprocess,numpy as np,librosa
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
V=Path(sys.argv[1]);tk=sys.argv[2].split(',')
print("khối  bản    dài(s)  cao độ giữa(Hz)  biên cao độ P10–P90(nửa cung)  LUFS~  đỉnh–giữa(dB)")
S={t:[] for t in tk}
for b in [f"B{i:02d}" for i in range(1,15)]:
    for t in tk:
        f=V/t/f"{b}.mp3"
        if not f.exists(): continue
        raw=subprocess.run(["ffmpeg","-v","error","-i",str(f),"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
        x=np.frombuffer(raw,np.float32)
        f0,vo,_=librosa.pyin(x,fmin=65,fmax=420,sr=16000,frame_length=1024,hop_length=256)
        f0=f0[~np.isnan(f0)]; r=librosa.feature.rms(y=x,frame_length=1024,hop_length=256)[0]; db=20*np.log10(r+1e-6); act=db[db>db.max()-35]
        med=np.median(f0);rng=12*np.log2(np.percentile(f0,90)/np.percentile(f0,10));l=10*np.log10(np.mean(x**2)+1e-9)
        idx=np.where(db>db.max()-35)[0];dur=(idx[-1]-idx[0])*256/16000
        S[t].append((dur,med,rng,l)); print(b,t.ljust(6),f"{dur:5.2f}  {med:5.0f}  {rng:5.1f}  {l:6.1f}  {db.max()-np.median(act):5.1f}",flush=True)
print('--- trung bình'); 
for t in tk: a=np.array(S[t]); print(t.ljust(6),f"tổng {a[:,0].sum():.1f}s cao độ {a[:,1].mean():.0f}Hz biên {a[:,2].mean():.1f} lực {a[:,3].mean():.1f}")
