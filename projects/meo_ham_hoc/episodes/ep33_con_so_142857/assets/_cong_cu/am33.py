# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav) cho ep33 — theo am31.py
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep33_con_so_142857/assets/_cong_cu/am33.py
import subprocess, wave, os, json, numpy as np
E = "projects/meo_ham_hoc/episodes/ep33_con_so_142857/"; A = E + "assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
# tiếng kéo dài: cân theo độ to trung bình (dB); còn lại: cân đỉnh về -3 dBFS
DAI={"clock_tick":-22,"chalk_write":-24,"pencil_scratch":-24}
CAT={"clock_tick":(0,1.2),"chalk_write":(0,1.6),"pencil_scratch":(0,1.6)}
for f in sorted(os.listdir(A+"sfx")):
    if not f.endswith(".mp3"): continue
    n=f[:-4]; x=load(A+"sfx/"+f)
    if n in CAT: x=x[int(CAT[n][0]*R):int(CAT[n][1]*R)]
    g=db(DAI[n]-rms(x[:int(2*R)])) if n in DAI else db(-3)/np.abs(x).max()
    x=limit(x*g); k=int(0.003*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(0.08*R); x[-k:]*=np.linspace(1,0,k)[:,None]
    save(A+"sfx/"+n+".wav",x); print(f"{n:16s} {len(x)/R:4.1f}s {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()+1e-9):6.1f}")
# nhạc ElevenLabs có lặng ở đầu/cuối đoạn → chỉ lấy phần có tiếng, nối vòng (đan chéo 0,4 s) cho đủ dài;
# đoạn kết: canh đuôi tự nhiên (hợp âm + ngân) rơi đúng khung cuối.
# mốc khối (giây): B02 2,70 · B03 9,70 · B04 16,00 · B05 24,23 · B06 29,07 · B07 36,43 · B08 40,60 · B09 51,87 ("Vì" 54,33) · B10 59,07
TOT=json.load(open(E+"audio_timing.json",encoding="utf8"))["total_frames"]/30; N=int(TOT*R); bed=np.zeros((N,2))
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
kon,kfull=song("m7_ket"); a7=TOT-len(kfull)/R                     # hợp âm kết rơi đúng khung cuối
print(f"m7_ket vào lúc {a7:.2f}s (dài {len(kfull)/R:.2f}s)")
# (đoạn, vào lúc, ra lúc, mờ vào, mờ ra, chỉnh dB)
PLAN=[("m1_bi_an",0,9.75,0,0.3,0),        # B01–B02: câu đố bí ẩn hơi hài, bấm máy tính
      ("m2_xoay",9.65,16.05,0.05,0.3,0),  # B03: nhân hai, thẻ số xoay vòng
      ("m3_den",15.95,29.1,0.1,0.4,0),    # B04–B05: đèn kéo quân Trung thu tới 999999 (S015 cảnh tự hạ còn 30%)
      ("m5_don",29.0,40.65,0.1,0.4,0),    # B06–B07: lời đồn, chat nhóm (S020 cảnh tự hạ còn 30%)
      ("m6_giai",40.55,a7+0.3,0.3,0.4,0)] # B08–nửa đầu B09: giải thích bằng phép chia, đều nhịp
for f,a,b,fi,fo,g in PLAN:
    on,_=song(f); need=int((b-a)*R); print(f"{f:9s} có tiếng {len(on)/R:5.2f}s · cần {b-a:5.2f}s{' → nối vòng' if len(on)<need else ''}")
    put(loop(on,need),a,fi,fo,g)
put(kfull,a7,0.3,0.05)                                             # m7: "à ra thế" → hợp âm kết
bed=limit(bed); save(A+"music/bed.wav",bed)
print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
for f in sorted({p[0] for p in PLAN}|{"m7_ket"}): x=load(A+"music/"+f+".mp3"); print(f"{f:9s} {len(x)/R:5.2f}s độ to {rms(x):6.1f} dB · từng giây "," ".join(f"{rms(x[i:i+R]):.0f}" for i in range(0,len(x)-R//2,R)))
