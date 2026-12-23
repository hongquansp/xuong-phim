# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Nhạc nền ep51 (→ assets/music/bed.wav), chỉ dùng nhạc cũ của xưởng: m2_xoay (bố tính), m5_don (câu đố, xoay gạch), LẶNG một nhịp ở "quên chín viên ở góc", m6_giai (lấp lỗ tới hết).
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong/assets/_cong_cu/am51.py
import subprocess, wave, json, numpy as np
D="projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong/"; A=D+"assets/"; R=48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
S=json.load(open(D+"03_storyboard.json",encoding="utf8")); T={b["block_id"]:b for b in json.load(open(D+"audio_timing.json",encoding="utf8"))["blocks"]}
N=int(S["audio"]["total_frames"]/30*R); bed=np.zeros((N,2))
def song(f):
    x=load(A+"music/"+f+".mp3"); w=R//10; e=np.array([rms(x[i:i+w]) for i in range(0,len(x)-w,w)]); on=np.where(e>-34)[0]; return x[on[0]*w:(on[-1]+1)*w]
def put(f,a,b,fi,fo,muc,tu=0):
    x=song(f)[int(tu*R):]; n=int((b-a)*R); y=x
    while len(y)<n:
        k=int(.4*R); c=np.linspace(0,np.pi/2,k)[:,None]; y=np.concatenate([y[:-k],y[-k:]*np.cos(c)+x[:k]*np.sin(c),x[k:]])
    y=y[:n].copy(); y*=10**((muc-rms(y))/20)
    for k,s in ((int(fi*R),1),(int(fo*R),-1)):
        if k: g=np.sin(np.linspace(0,np.pi/2,k))[:,None]; y[:k]*=g if s==1 else 1; y[-k:]*=g[::-1] if s==-1 else 1
    i=int(a*R); m=min(n,N-i); bed[i:i+m]+=y[:m]; print(f"{f} {a:.2f}→{b:.2f}s (bài dài {len(x)/R:.1f}s)")
s=lambda b,i=0:T[b]["words"][i]["start_frame"]/30
put("m2_xoay",0,s("B05")-.05,0,.12,-17)
put("m5_don",s("B05")-.05,s("B07",13)-.05,.05,.08,-17)
put("m6_giai",s("B08")-.05,N/R,.05,.5,-16)
c=.84; bed=np.where(abs(bed)>c*.7,np.sign(bed)*(c*.7+c*.3*np.tanh((abs(bed)-c*.7)/(c*.3))),bed)
with wave.open(A+"music/bed.wav","wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(bed,-1,1)*32767).astype(np.int16).tobytes())
print("mức từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
