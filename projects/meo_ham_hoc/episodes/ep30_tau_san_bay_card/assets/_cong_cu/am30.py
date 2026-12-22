# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav) cho ep30
import subprocess, wave, os, numpy as np
A = "projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card/assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
# tiếng nền kéo dài: cân theo độ to trung bình (dB); còn lại: cân đỉnh về -3 dBFS
DAI={"ship_hum":-20,"crawl_water":-22,"heartbeat":-20,"rotor_soft":-24,"oar_row":-22,"patrol_engine":-18,"tension_hold":-22,"engine_off":-22,
     "clock_tick":-22,"pot_simmer":-24,"deep_silence":-30,"ocean_storm":-18,"hull_groan":-18,"winch_cable":-21,"morning_street":-24,"gate_crowd":-22,"heavy_step":-22,"rope_strain":-22}
# cắt đoạn (từ giây, tới giây) cho vừa cảnh
CAT={"deep_silence":(0,1.25),"clock_tick":(0,1.9),"distant_blast":(0,3.0)}
for f in sorted(os.listdir(A+"sfx")):
    if not f.endswith(".mp3"): continue
    n=f[:-4]; x=load(A+"sfx/"+f)
    if n in CAT: x=x[int(CAT[n][0]*R):int(CAT[n][1]*R)]
    g=db(DAI[n]-rms(x[:int(2*R)])) if n in DAI else db(-3)/np.abs(x).max()
    x=limit(x*g); k=int(0.003*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(0.08*R); x[-k:]*=np.linspace(1,0,k)[:,None]
    save(A+"sfx/"+n+".wav",x); print(f"{n:16s} {len(x)/R:4.1f}s {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()+1e-9):6.1f}")
# nhạc: (đoạn, cắt từ giây, vào lúc, ra lúc, mờ vào, mờ ra, chỉnh dB) — mốc theo 03_storyboard.json
TOT=1937/30; N=int(TOT*R); bed=np.zeros((N,2))
PLAN=[("m1_pin",0,0,10.45,0,0.25,0),        # B01–B02: hồi hộp kiểu phi vụ, có chút mỉa
      ("m2_tau",0,10.4,14.6,0.05,0.4,0),     # B03 nửa đầu: con tàu khổng lồ tới (khúc to của m2 chỉ dài ~4 s)
      ("m5_gan",2.0,14.4,19.5,0.4,0.3,-2),   # B03 nửa sau: đèn trên bến, rón rén xuống đường cống
      ("m3_duoi",0,19.45,24.75,0.05,0.12,0), # B04: rượt đuổi trên sông, tắt gắt đúng "Anh Náo nhanh trí"
      ("m4_canh",0,25.75,29.6,0.3,0.25,-1),  # B05–B06: hài nhẹ (khúc to của m4 chỉ ~4 s → nối 3 lần)
      ("m4_canh",0.3,29.45,33.25,0.2,0.25,-1),
      ("m4_canh",0.6,33.1,34.1,0.2,0.3,-1),
      ("m5_gan",0,34.0,40.97,0.2,0.35,0),    # B07: gắn mìn, lén lút
      ("m6_cho",0.8,40.9,45.0,0.3,0.3,6),    # B08: chờ trong phòng (cảnh tự hạ còn 30%)
      ("m6_cho",1.0,44.8,48.83,0.3,0.4,6),
      ("m7_chim",0,52.6,56.5,0,0.3,1),       # B10: tàu chìm, hùng tráng, nghiêm
      ("m7_chim",1.0,56.3,58.45,0.25,0.4,0),
      ("m8_sang",0,58.35,61.45,0.25,0.4,0),  # B11: sáng hôm sau, bình thản
      ("m8_sang",1.0,61.3,63.45,0.2,0.3,0),
      ("m8_sang",0,63.3,TOT,0.05,0.6,1)]     # hợp âm mở lại đúng chữ "Đi làm"
for f,src,a,b,fi,fo,g in PLAN:
    x=load(A+"music/"+f+".mp3")[int(src*R):]; n=min(int((b-a)*R),len(x)); x=x[:n].copy()*db(g)
    if n<int((b-a)*R)-R//10: print(f"⚠ {f} ngắn hơn chỗ cần: {n/R:.2f}s / {b-a:.2f}s")
    k=int(fi*R)
    if k: x[:k]*=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    k=int(fo*R)
    if k: x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))[:,None]
    i=int(a*R); n=min(n,N-i); bed[i:i+n]+=x[:n]
bed=limit(bed); save(A+"music/bed.wav",bed)
print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
for f in sorted({p[0] for p in PLAN}): x=load(A+"music/"+f+".mp3"); print(f"{f:8s} {len(x)/R:5.2f}s độ to {rms(x):6.1f} dB · từng giây "," ".join(f"{rms(x[i:i+R]):.0f}" for i in range(0,len(x)-R//2,R)))
