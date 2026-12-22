# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav) cho ep46 — khuôn am45.py; nhạc dùng lại của ep33 qua ep42, ep45 (m2_xoay, m5_don, m6_giai, m7_ket).
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep46_on_thi_tu_hoi/assets/_cong_cu/am46.py
import subprocess, wave, json, numpy as np
E = "projects/meo_ham_hoc/episodes/ep46_on_thi_tu_hoi/"; A = E + "assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
T=json.load(open(E+"audio_timing.json",encoding="utf8")); TOT=T["total_frames"]/30; N=int(TOT*R); bed=np.zeros((N,2))
BL={b["block_id"]:b for b in T["blocks"]}
s=lambda bid:BL[bid]["start_frame"]/30
stamp=(BL["B03"]["words"][5]["start_frame"]+3)/30   # con dấu THUA (sb46.mjs: STAMP)
print(f"mốc: dấu THUA {stamp:.2f} · B04 {s('B04'):.2f} · B06 {s('B06'):.2f} · B07 {s('B07'):.2f} · B08 {s('B08'):.2f} · hết {TOT:.2f}")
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
_,kfull=song("m7_ket"); a7=s("B08")-0.1; k=kfull[-int((TOT-a7)*R):] if len(kfull)/R>TOT-a7 else kfull
a7=TOT-len(k)/R   # m7_ket ngắn hơn đoạn cần → bắt đầu muộn; m6_giai kéo tới chồng 0,3 giây để không hụt nhạc
PLAN=[
    ("m2_xoay",0,stamp-0.04,0,0.05,0),                 # B01–B03: cuộc thi, ba ý phải nhớ, thi thử — vui, dồn; tắt phụt ngay trước con dấu THUA
    ("m5_don",s("B04")-0.05,s("B06")-0.05,0.1,0.3,0),   # B04–B05: bố giật lì xì, một tuần sau, em thắng (+ giữ hình) — tếu, lém
    ("m6_giai",s("B06")-0.1,max(s("B08")+0.1,a7+0.3),0.15,0.3,4),   # (+4 dB như ep42) B06–B07: tới bạn (tích tắc), nghiên cứu thật — đều nhịp, tập trung
]
for f,a,b,fi,fo,g in PLAN:
    on,_=song(f); need=int((b-a)*R); print(f"{f:9s} {a:5.2f}→{b:5.2f}s · có tiếng {len(on)/R:5.2f}s{' → nối vòng' if len(on)<need else ''}")
    put(loop(on,need),a,fi,fo,g)
print(f"m7_ket {a7:5.2f}→{TOT:5.2f}s (lấy {len(k)/R:.2f}s cuối, hợp âm kết rơi đúng khung cuối)")
put(k,a7,0.15,0.05)                                  # B08–B09: câu đáng kể lại 61% / 40% → tự kiểm tra
bed=limit(bed); save(A+"music/bed.wav",bed)
print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
