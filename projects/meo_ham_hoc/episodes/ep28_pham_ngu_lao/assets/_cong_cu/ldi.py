# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy","opencv-contrib-python-headless"]
# ///
# Tranh tĩnh → chuyển động có chiều sâu: tách lớp theo độ sâu, vá phần bị che, dời từng lớp.
import sys, json, numpy as np, cv2, subprocess
src,dep,out=sys.argv[1:4]; c=json.loads(sys.argv[4]); N=c["n"]; W,H=1080,1920
im=cv2.resize(cv2.imread(src),(W,H),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)/255
d=cv2.resize(cv2.imread(dep,0),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255
def fill(a,known):
    # vá từ ngoài vào (kim tự tháp đẩy-kéo): mượt, hợp với khói bụi và trời
    a=a if a.ndim==3 else a[...,None]; k=known.astype(np.float32)[...,None]; st=[(a*k,k)]
    while min(st[-1][0].shape[:2])>4:
        x,w=st[-1]; h2,w2=max(1,x.shape[0]//2),max(1,x.shape[1]//2)
        xs=cv2.resize(x,(w2,h2),interpolation=cv2.INTER_AREA); ws=cv2.resize(w,(w2,h2),interpolation=cv2.INTER_AREA)
        xs=xs.reshape(h2,w2,-1); ws=ws.reshape(h2,w2,1); g=np.minimum(1,ws*2.0); st.append((xs/np.maximum(ws,1e-5)*g,g))
    x,w=st[-1]; r=x/np.maximum(w,1e-5)
    for x,w in reversed(st[:-1]):
        up=cv2.resize(r,(x.shape[1],x.shape[0]),interpolation=cv2.INTER_LINEAR).reshape(x.shape); r=x+up*(1-w)
    return r
cuts=c["cuts"] # ngưỡng độ sâu, từ gần đến xa
layers=[]; rest=np.ones((H,W),bool); col=im.copy(); dd=d.copy()
for t in cuts:
    m=cv2.GaussianBlur(dd,(0,0),1.0)>t
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,lab,stt,_=cv2.connectedComponentsWithStats(m); 
    for i in range(1,n):
        if stt[i,4]<1500: m[lab==i]=0
    a=cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),1.3)
    inner=cv2.erode(m,np.ones((5,5),np.uint8))>0
    fc=fill(col,inner); fc=np.where(inner[...,None],col,fc); fd=fill(dd,inner)[...,0]; fd=np.where(inner,dd,fd)
    md=float(np.median(dd[inner])) if inner.any() else 0.5; fd=md+(fd-md)*c.get("flat",0.3)
    layers.append((fc,fd,a))
    out_m=cv2.dilate(m,np.ones((9,9),np.uint8))==0
    bc=fill(col,out_m); col=np.where(out_m[...,None],col,bc); bd=fill(dd,out_m)[...,0]; dd=np.where(out_m,dd,bd)
layers.append((col,dd,np.ones((H,W),np.float32)))
Y,X=np.mgrid[0:H,0:W].astype(np.float32); ax,ay=c.get("pan",[0,0]); z0,z1=c.get("zoom",[0,0.12]); sway=c.get("sway",0); fx0,fy0=c.get("focus",[0.5,0.45]); extra=c.get("extra",[0]*len(layers))
p=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}","-r","30","-i","-","-pix_fmt","yuv420p","-crf","14",out],stdin=subprocess.PIPE)
rng=np.random.default_rng(7); E=[(rng.random()*W,rng.random()*H,0.6+rng.random()*2.2,rng.random()*6.28,1+rng.random()*3) for _ in range(c.get("embers",60))]
for i in range(N):
    t=i/(N-1); e=t*t*(3-2*t) if c.get("ease",1) else t; k=2*e-1; fr=None
    for j in range(len(layers)-1,-1,-1):
        fc,fd,a=layers[j]; sm=cv2.GaussianBlur(fd,(0,0),6); mx,my=X.copy(),Y.copy()
        for _ in range(2):
            q=cv2.remap(sm,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
            z=1.05+(z0+(z1-z0)*e)*(0.3+0.9*q)+extra[j]*e
            mx=fx0*W+(X-fx0*W)/z-k*ax*W*(q-0.3); my=fy0*H+(Y-fy0*H)/z-k*ay*H*(q-0.3)
        if sway: 
            mx+=sway*(0.4+q)*np.sin(i*0.22+Y*0.006+X*0.004)*(1-np.clip((Y/H-0.15)*0.6,0,1))
        cc=cv2.remap(fc,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        if j==len(layers)-1: fr=cc
        else:
            al=cv2.remap(a,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[...,None]; fr=fr*(1-al)+cc*al
    gl=np.zeros((H,W,3),np.float32)
    for (x,y,r,ph,sp) in E:
        xx=(x+i*sp*1.6+18*np.sin(i*0.09+ph))%W; yy=(y-i*sp*3.2)%H; b=0.55+0.45*np.sin(i*0.35+ph)
        cv2.circle(gl,(int(xx),int(yy)),int(round(r*1.6)),(0.25*b,0.62*b,1.0*b),-1,cv2.LINE_AA)
    gl=gl+2.2*cv2.GaussianBlur(gl,(0,0),9); fr=1-(1-np.clip(fr,0,1))*(1-np.clip(gl,0,1))
    p.stdin.write((np.clip(fr,0,1)*255).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); print(out)
