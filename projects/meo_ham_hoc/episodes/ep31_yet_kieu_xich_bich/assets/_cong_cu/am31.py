# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav)
import subprocess, wave, os, numpy as np
A = "projects/meo_ham_hoc/episodes/ep31_yet_kieu_xich_bich/assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
def speed(x,k): # đổi cao độ/tốc độ
    i=np.arange(0,len(x)-1,k); return np.stack([np.interp(i,np.arange(len(x)),x[:,c]) for c in (0,1)],1)
DAI={"fire_roar":-18,"underwater_hum":-23,"hall_steps":-22,"night_wind":-24,"wind_howl":-21,"deep_silence":-24,"water_gush":-18,"steam_hiss":-19,"storm_rain":-22,"water_steps":-24,"calm_water":-26,"hero_rise":-18,"swim_glide":-22,"fire_burst_big":-17,"horses_halt":-18,"wood_groan":-20,"rope_strain":-21,"heartbeat":-20,"fire_ship_pass":-17,"bubbles_rush":-18}
CAT={"rope_snap":(0.17,9),"fire_ship_pass":(0.25,9),"chain_clank":(0.2,9),"cloth_squeeze":(0.3,9),"tape_rewind":(0,0.68),"war_drum":(0,2.2),"water_gush":(0,1.35),"horses_halt":(0.15,1.2),"underwater_hum":(0,2.4),"steam_hiss":(0,2.1)}
# cắt đúng độ dài cảnh: lửa phải TẮT HẲN khi xuống nước / trước cú giật dây (tên mới ← file gốc, từ giây, tới giây, mờ ra)
NGAN={"fire_roar_mo":("fire_roar",0,1.5,0.06),"fire_roar_toi":("fire_roar",0,1.133,0.02),"fire_burst_chay":("fire_burst_big",0,0.95,0.1),"fire_burst_dong":("fire_burst_big",0,1.933,0.02)}
for f in sorted(os.listdir(A+"sfx")):
    if not f.endswith(".mp3"): continue
    n=f[:-4]; x=load(A+"sfx/"+f)
    if n in CAT: x=x[int(CAT[n][0]*R):int(CAT[n][1]*R)]
    if n=="plugs_burst": # tách từng tiếng "bụp", xếp lại thành tràng dài dồn dập như pháo, trên nền bọt nước ào ào
        e=np.abs(x).max(1); pops=[]; i=0
        while i<len(e):
            if e[i]>0.12: pops.append(x[max(0,i-60):i+int(0.075*R)].copy()); i+=int(0.11*R)
            else: i+=1
        pops=[p/np.abs(p).max() for p in pops]; rng=np.random.default_rng(7); y=np.zeros((int(2.3*R),2)); t=0.0; k=0
        while t<1.75:
            p=speed(pops[k%len(pops)],0.7+rng.random()*0.75); p[-400:]*=np.linspace(1,0,400)[:,None]; pan=0.5+0.5*np.sin(k*1.3)
            g=0.55+0.45*rng.random(); g*=1 if t<1.2 else np.interp(t,[1.2,1.75],[1,0.35]); i=int(t*R); y[i:i+len(p)]+=p*g*np.array([1.2-pan*0.6,0.6+pan*0.6]); t+=0.055+rng.random()*0.045; k+=1
        b=load(A+"sfx/bubbles_rush.mp3"); b=b[:len(y)]; y[:len(b)]+=b*0.45; x=y; print("tiếng bụp:",len(pops),"mẫu →",k,"tiếng")
    g=db(DAI[n]-rms(x[:int(2*R)])) if n in DAI else db(-3)/np.abs(x).max()
    x=limit(x*g); k=int(0.003*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(0.1*R); x[-k:]*=np.linspace(1,0,k)[:,None]
    save(A+"sfx/"+n+".wav",x); print(f"{n:18s} {len(x)/R:4.1f}s {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()):.1f}")
for n,(s,a,b,fo) in NGAN.items():
    x=load(A+"sfx/"+s+".wav")[int(a*R):int(b*R)].copy(); k=int(fo*R); x[-k:]*=np.linspace(1,0,k)[:,None]; save(A+"sfx/"+n+".wav",x)
# nhạc: m1 hết sức ở giây 4,5 → lặp đúng nhịp
m1=load(A+"music/m1_lua.mp3"); a=np.abs(m1).mean(1)[::200]; r=R/200; a=a-a.mean()
best=max((float((a[:int(0.9*r)]*a[l:l+int(0.9*r)]).sum()),l) for l in range(int(2.9*r),int(4.0*r)))[1]; L=int(best*200); print("lặp m1 sau",round(L/R,3),"s")
k=int(0.05*R); m1b=np.concatenate([m1[:L-k],m1[L-k:L]*np.linspace(1,0,k)[:,None]+m1[:k]*np.linspace(0,1,k)[:,None],m1[k:]]); 
i=int(8.62*R); t=np.arange(int(0.5*R))/R; pos=i+np.cumsum(np.linspace(1,0.05,len(t))); stop=np.stack([np.interp(pos,np.arange(len(m1b)),m1b[:,c]) for c in (0,1)],1)
save(A+"music/_m1.wav",np.concatenate([m1b[:i],stop*np.linspace(1,0.2,len(t))[:,None]]))
N=int(65.0*R); bed=np.zeros((N,2))
# (đoạn, cắt từ giây, vào lúc, ra lúc, mờ vào, mờ ra, chỉnh dB)
for f,src,a,b,fi,fo,g in [("_m1.wav",0,0,9.1,0,0.05,0),("m2_lan.mp3",1.0,9.75,24.8,0.1,1.2,-2),("m2_lan.mp3",4.6,23.6,30.0,1.2,0.5,-1),("m3_gio.mp3",0,29.55,34.56,0.02,0.02,2),
  ("m4_oai.mp3",0,39.45,48.9,0,1.6,1),("m5_ben.mp3",0.35,48.2,57.2,0.5,0.7,-2),("m6_roi.mp3",0,56.6,59.75,0.05,0.6,0),("m3_gio.mp3",0,59.55,62.9,0.05,0.9,-2),("m7_ket.mp3",0.48,62.75,65.0,0.01,0.05,2)]:
    x=load(A+"music/"+f)[int(src*R):]; n=min(int((b-a)*R),len(x)); x=x[:n].copy()*db(g)
    k=int(fi*R)
    if k: x[:k]*=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    k=int(fo*R); x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))[:,None]
    i=int(a*R); n=min(n,N-i); bed[i:i+n]+=x[:n]
bed=limit(bed*db(1)); save(A+"music/bed.wav",bed); os.remove(A+"music/_m1.wav")
print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
