# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy","pillow","onnxruntime","huggingface_hub","opencv-python-headless"]
# ///
import sys, numpy as np, cv2, onnxruntime as ort
from PIL import Image
from huggingface_hub import hf_hub_download
src,out=sys.argv[1],sys.argv[2]
m=hf_hub_download("onnx-community/depth-anything-v2-small","onnx/model.onnx")
s=ort.InferenceSession(m,providers=["CPUExecutionProvider"])
im=np.asarray(Image.open(src).convert("RGB")).astype(np.float32)/255
H,W=im.shape[:2]; h=924; w=int(round(W/H*h/14))*14
x=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA); x=(x-[0.485,0.456,0.406])/[0.229,0.224,0.225]
d=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None].astype(np.float32)})[0][0]
d=(d-d.min())/(d.max()-d.min()); d=cv2.resize(d,(W,H),interpolation=cv2.INTER_CUBIC)
d=cv2.ximgproc.guidedFilter(im,d,12,1e-4) if hasattr(cv2,'ximgproc') else cv2.bilateralFilter(d.astype(np.float32),9,0.08,7)
Image.fromarray((np.clip(d,0,1)*255).astype(np.uint8)).save(out); print(out,W,H)
