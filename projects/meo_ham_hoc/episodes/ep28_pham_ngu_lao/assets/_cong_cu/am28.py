# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav)
import subprocess, wave, os, numpy as np
A = "projects/meo_ham_hoc/episodes/ep28_pham_ngu_lao/assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
DAI={"army_cheer":-20,"bamboo_chop":-21,"brush_stroke":-22,"cart_wheels":-22,"dawn_birds":-22,"elephant_cry":-20,"elephant_roar":-19,"elephant_stampede":-20,"fire_crackle":-24,"horse_gallop":-21,"magic_rise":-21,"march_steps":-21,"night_wind":-24,"rope_strain":-22,"wind_soft":-23,"officer_shout":-20,"heartbeat":-20}
for f in sorted(os.listdir(A+"sfx")):
    if not f.endswith(".mp3"): continue
    n=f[:-4]; x=load(A+"sfx/"+f)
    if n=="elephant_stampede": x=x[int(0.75*R):]
    if n=="whoosh_fast": x=x[int(0.12*R):]
    g=db(DAI[n]-rms(x)) if n in DAI else db(-3)/np.abs(x).max()
    x=limit(x*g); k=int(0.004*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(0.12*R); x[-k:]*=np.linspace(1,0,k)[:,None]
    save(A+"sfx/"+n+".wav",x); print(f"{n:20s} {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()):.1f}")
# nhạc: (đoạn, cắt từ giây, vào lúc, ra lúc, mờ vào, mờ ra, chỉnh dB)
N=int(64.8*R); bed=np.zeros((N,2))
for f,src,a,b,fi,fo,g in [("m1_mo",0,0,6.4,0.0,0.7,-1),("m2_tre",0,5.8,24.6,0.5,0.6,6),("m3_cang",0.2,24.9,34.2,0.3,0.8,1),("m4_tran",0.25,35.45,45.3,0.05,1.1,-3),("m2_tre",14.2,44.2,48.9,0.6,1.2,5),("m5_xua",0,47.3,64.8,0.5,0.6,0.8)]:
    x=load(A+f"music/{f}.mp3")[int(src*R):]; n=min(int((b-a)*R),len(x)); x=x[:n].copy()*db(g)
    k=int(fi*R); 
    if k: x[:k]*=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    k=int(fo*R); x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))[:,None]
    i=int(a*R); n=min(n,N-i); bed[i:i+n]+=x[:n]
bed=limit(bed*db(3)); save(A+"music/bed.wav",bed)
print("nhạc từng 2 giây:"," ".join(f"{rms(bed[i:i+2*R]):.0f}" for i in range(0,N,2*R)))
