import bpy,time
import os; S=os.path.join(os.path.dirname(os.path.abspath(__file__)),"assets").replace("\\","/"); sc=bpy.context.scene
sc.render.filepath=S+"/fr2/f_"; t=time.time(); bpy.ops.render.render(animation=True); print('TONG_GIAY',round(time.time()-t))
