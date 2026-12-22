# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav) cho ep37 — theo am35.py
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep37_b52_12_ngay_dem/assets/_cong_cu/am37.py
import subprocess, wave, os, json, numpy as np
E = "projects/meo_ham_hoc/episodes/ep37_b52_12_ngay_dem/"; A = E + "assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
# tiếng kéo dài: cân theo độ to trung bình (dB); còn lại: cân đỉnh về -3 dBFS
DAI={"city_today":-26,"siren_far":-24,"jet_drone":-20,"fire_crackle":-24,"villagers_murmur":-24,"mud_buckets":-22,"tension_hold":-21,"wind_low":-24,"dawn_birds":-24}
CAT={"explosion_big":(0,0.8),"missile_launch":(0,0.9),"war_drum":(0,2.2),"tension_hold":(0,1.6),"dawn_birds":(0,2.3),"wind_low":(0,2.4),"city_today":(0,3.0),"siren_far":(0,3.0),"jet_drone":(0,3.0),"fire_crackle":(0,3.0),"villagers_murmur":(0,2.6),"mud_buckets":(0,3.0)}
for f in sorted(os.listdir(A+"sfx")):
    if not f.endswith(".mp3"): continue
    n=f[:-4]; x=load(A+"sfx/"+f)
    if n in CAT: x=x[int(CAT[n][0]*R):int(CAT[n][1]*R)]
    g=db(DAI[n]-rms(x[:int(2*R)])) if n in DAI else db(-3)/np.abs(x).max()
    x=limit(x*g); k=int(0.003*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(0.08*R); x[-k:]*=np.linspace(1,0,k)[:,None]
    save(A+"sfx/"+n+".wav",x); print(f"{n:16s} {len(x)/R:4.1f}s {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()+1e-9):6.1f}")
# nhạc ElevenLabs có lặng ở cuối đoạn → chỉ lấy phần có tiếng, nối vòng (đan chéo 0,4 s) cho đủ dài;
# đoạn kết: hợp âm + ngân rơi đúng khung cuối, cắt bớt đầu nếu phải vào trước B12.
# mốc khối (giây): B05 13,40 · B06 15,77 · lặng sau cú rơi 20,3–21,3 · B07 21,30 · B10 36,00 · B12 46,87 · B14 58,27 · hết 64,80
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
_,kfull=song("m5_hom_nay"); a5=TOT-len(kfull)/R; VAO=47.2
if a5<VAO: kfull=kfull[int((VAO-a5)*R):]; print(f"m5_hom_nay cắt bớt đầu {VAO-a5:.2f}s"); a5=VAO
print(f"m5_hom_nay vào lúc {a5:.2f}s (dài {len(kfull)/R:.2f}s)")
# (đoạn, vào lúc, ra lúc, mờ vào, mờ ra, chỉnh dB) — sau cú rơi xuống hồ (20,3–21,3) không nhạc
PLAN=[("m1_dem",0,13.45,0,0.25,0),              # B01–B05 đầu: hôm nay → đêm 1972, B-52, 12 ngày đêm, trận địa
      ("m2_phong",13.4,16.4,0.05,0.4,0),         # B05: "Phóng" → dồn lên tới tiếng nổ
      ("m3_dan_quan",21.8,36.1,0.5,0.3,0),       # B07–B09: cô dân quân, "Rất may", mảnh vỡ
      ("m4_tu_hao",36.4,a5+0.3,0.3,0.4,-3)]       # B10–B11: duy nhất, cuối cùng, rạng sáng
for f,a,b,fi,fo,g in PLAN:
    on,_=song(f); need=int((b-a)*R); print(f"{f:12s} có tiếng {len(on)/R:5.2f}s · cần {b-a:5.2f}s{' → nối vòng' if len(on)<need else ''}")
    put(loop(on,need),a,fi,fo,g)
put(kfull,a5,0.4,0.05)                                                 # m5: hôm nay → câu đáng kể lại → hợp âm kết
bed=limit(bed); save(A+"music/bed.wav",bed)
print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
