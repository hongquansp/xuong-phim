# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy","opencv-python-headless"]
# ///
# Xóa ánh lửa ở chân trời của các tranh đêm TRƯỚC khi trận đánh bắt đầu (P08, P14–P17): ám cam/đỏ → xanh đêm. Bản gốc ở _bo/.
import cv2, numpy as np, os, shutil, glob
B="projects/meo_ham_hoc/episodes/ep31_yet_kieu_xich_bich/assets/broll/"
for k,y1,x1 in [("P08",0.235,0.62),("P14",0.29,1),("P15",0.30,0.30),("P16",0.165,1),("P17",0.165,1)]:
    f=glob.glob(B+k+"_*.png")[0]; g=B+"_bo/"+os.path.basename(f).replace(".png","_truoc_khu_lua.png")
    os.makedirs(B+"_bo",exist_ok=True)
    if not os.path.exists(g): shutil.copy(f,g)
    im=cv2.imread(g).astype(np.float32)/255; H,W=im.shape[:2]; b,G,r=cv2.split(im)
    warm=np.clip((r-b*1.05-0.02)/0.10,0,1)
    yy=np.clip((y1-np.arange(H)/H)/0.02,0,1)[:,None]; xx=np.clip((x1-np.arange(W)/W)/0.03,0,1)[None,:] if x1<1 else 1
    m=cv2.GaussianBlur(warm*yy*xx,(0,0),2.5)[...,None]
    L=(0.2*b+0.5*G+0.3*r); L=np.minimum(L,0.10+L*0.32); cool=np.stack([L*1.25,L*1.05,L*0.72],2)
    cv2.imwrite(f,(np.clip(im*(1-m)+cool*m,0,1)*255).astype(np.uint8)); print(k,"đã khử")
