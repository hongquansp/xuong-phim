# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav) cho ep34 — theo am33.py
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/assets/_cong_cu/am34.py
import subprocess, wave, os, json, numpy as np
E = "projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/"; A = E + "assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
# tiếng kéo dài: cân theo độ to trung bình (dB); còn lại: cân đỉnh về -3 dBFS
DAI={"fire_crackle":-22,"night_wind":-24,"horse_gallop":-18,"distant_rumble":-20,"wind_low":-24,"dirt_slide":-19,"army_cheer":-20,
     "tension_hold":-21,"wind_ascend":-21,"wind_cold":-24,"dawn_birds":-24,"heartbeat":-20,"bow_draw":-20}
CAT={"war_drum":(0,2.2),"horse_gallop":(0,2.4),"fire_crackle":(0,2.5),"night_wind":(0,2.4),"heartbeat":(0,1.6),"tension_hold":(0,1.6),"bow_draw":(0,2.3)}
for f in sorted(os.listdir(A+"sfx")):
    if not f.endswith(".mp3"): continue
    n=f[:-4]; x=load(A+"sfx/"+f)
    if n in CAT: x=x[int(CAT[n][0]*R):int(CAT[n][1]*R)]
    g=db(DAI[n]-rms(x[:int(2*R)])) if n in DAI else db(-3)/np.abs(x).max()
    x=limit(x*g); k=int(0.003*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(0.08*R); x[-k:]*=np.linspace(1,0,k)[:,None]
    save(A+"sfx/"+n+".wav",x); print(f"{n:16s} {len(x)/R:4.1f}s {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()+1e-9):6.1f}")
# nhạc ElevenLabs có lặng ở cuối đoạn → chỉ lấy phần có tiếng, nối vòng (đan chéo 0,4 s) cho đủ dài;
# đoạn kết: hợp âm + ngân rơi đúng khung cuối, cắt bớt đầu nếu phải vào trước B13.
# mốc khối (giây): B05 13,10 · B07 26,73 · B08 29,73 (cảnh tự tắt nhạc) · B09 33,60 · B11 43,00 · B13 57,60 · hết 63,97
sb=json.load(open(E+"03_storyboard.json",encoding="utf8")); TOT=sb["audio"]["total_frames"]/30; N=int(TOT*R); bed=np.zeros((N,2))
def env(x): w=R//10; return np.array([rms(x[i:i+w]) for i in range(0,len(x)-w,w)])
def song(f):  # (phần có tiếng, phần có tiếng + đuôi ngân)
    x=load(A+"music/"+f+".mp3"); e=env(x); on=np.where(e>-32)[0]; tail=np.where(e>-55)[0]
    return x[on[0]*R//10:(on[-1]+2)*R//10], x[on[0]*R//10:(tail[-1]+1)*R//10]
XF=int(0.4*R)
def loop(a,need):
    y=a.copy()
    while len(y)<need:
        c=np.cos(np.linspace(0,np.pi/2,XF))[:,None]; s_=np.sin(np.linspace(0,np.pi/2,XF))[:,None]
        y=np.concatenate([y[:-XF],y[-XF:]*c+a[:XF]*s_,a[XF:]])
    return y[:need]
def put(x,a,fi,fo,g=0):
    x=x.copy()*db(g); k=int(fi*R)
    if k: x[:k]*=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    k=int(fo*R)
    if k: x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))[:,None]
    i=int(a*R); n=min(len(x),N-i); bed[i:i+n]+=x[:n]
_,kfull=song("m6_ket"); a6=TOT-len(kfull)/R; VAO=57.45
if a6<VAO: kfull=kfull[int((VAO-a6)*R):]; print(f"m6_ket cắt bớt đầu {VAO-a6:.2f}s"); a6=VAO
print(f"m6_ket vào lúc {a6:.2f}s (dài {len(kfull)/R:.2f}s)")
# (đoạn, vào lúc, ra lúc, mờ vào, mờ ra, chỉnh dB)
PLAN=[("m1_giai",0,13.15,0,0.3,0),           # B01–B04: hành quân đêm, đoàn giải người lên phía bắc
      ("m2_chi_lang",13.05,26.8,0.05,0.4,0), # B05–B06: ải Chi Lăng, bị vây, phá vây
      ("m3_bong_toi",26.7,33.65,0.1,0.2,0),  # B07–B08: bóng tối, người hầu (cảnh tự hạ 30% rồi tắt hẳn ở B08)
      ("m4_mui_ten",33.55,43.05,0.02,0.4,-2), # B09–B10: mũi tên, yên ngựa trống, dừng ở Chi Lăng
      ("m5_su",42.95,a6+0.3,0.3,0.4,0)]      # B11–B12: trang sử, đổi họ
for f,a,b,fi,fo,g in PLAN:
    on,_=song(f); need=int((b-a)*R); print(f"{f:12s} có tiếng {len(on)/R:5.2f}s · cần {b-a:5.2f}s{' → nối vòng' if len(on)<need else ''}")
    put(loop(on,need),a,fi,fo,g)
put(kfull,a6,0.3,0.05)                                                 # m6: câu đáng kể lại → hợp âm kết
bed=limit(bed); save(A+"music/bed.wav",bed)
print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
