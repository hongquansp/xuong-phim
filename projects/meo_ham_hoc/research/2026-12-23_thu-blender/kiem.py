# khung kiểm: blender -b -Y assets/tran_dau_v2.blend -P kiem.py -- <thư mục ra> <khung> ...
import bpy,sys,time,os
a=sys.argv[sys.argv.index('--')+1:]; sc=bpy.context.scene; sc.render.resolution_percentage=40; os.makedirs(a[0],exist_ok=True)
for i,f in enumerate(map(int,a[1:])): t=time.time(); sc.frame_set(f); sc.render.filepath=f"{a[0]}/s_{i:02d}.png"; bpy.ops.render.render(write_still=True); print('T',f,round(time.time()-t,1))
