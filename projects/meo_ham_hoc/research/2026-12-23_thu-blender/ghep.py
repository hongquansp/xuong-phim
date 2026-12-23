# Tạo build2.py = phần bối cảnh của build.py (đã chỉnh) + phần chuyển động/hiệu ứng mới trong v2_sau.py
import re
s=open('build.py',encoding='utf8').read(); a=s.split('# ---------- hai con vật')[0]; b=s.split('# ---------- hai con vật')[1]
def r(x,y,c=1):
    global a
    assert a.count(x)==c,(a.count(x),x); a=a.replace(x,y)
r('END=270','END=430')
r("""tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],g.inputs['Vector'])""","""tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=dims; l.new(tc.outputs['Generated' if dims!=(1,1,1) else 'Object'],mp.inputs[0]); l.new(mp.outputs[0],g.inputs['Vector']); g.inputs['Detail'].default_value=4
            if scale:
                vo=n.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=scale; l.new(mp.outputs[0],vo.inputs['Vector']); bu=n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.55; bu.inputs['Distance'].default_value=.12; bu.invert=True; l.new(vo.outputs['Distance'],bu.inputs['Height']); l.new(bu.outputs[0],s.inputs['Normal'])""")
r('sub=None,snowtop=0)','sub=None,snowtop=0,dims=(1,1,1),scale=0)')
r("noise.noise(Vector((x*.35,y*.35,9)))*.16","noise.noise(Vector((x*.35,y*.35,9)))*(.05+.2*min(1,max(0,(d-5)/8)))")
r("sun((-.35,-1,-.42),(1,.62,.34),5.5)","sun((-.35,-1,-.36),(1,.60,.32),6.2)")
# trời: quầng mặt trời + mây vệt
r("l.new(r.outputs[0],bg.inputs[0]);","""sd=Vector((.35,1,.30)).normalized(); dt=n.new('ShaderNodeVectorMath'); dt.operation='DOT_PRODUCT'; l.new(tc.outputs['Generated'],dt.inputs[0]); dt.inputs[1].default_value=sd
def M(op,x,y):
    q=n.new('ShaderNodeMath'); q.operation=op
    for i,k in enumerate((x,y)):
        if isinstance(k,(int,float)): q.inputs[i].default_value=k
        else: l.new(k,q.inputs[i])
    return q.outputs[0]
dv=M('MAXIMUM',dt.outputs['Value'],0); glow=M('ADD',M('ADD',M('MULTIPLY',M('POWER',dv,14),.45),M('MULTIPLY',M('POWER',dv,260),1.6)),M('MULTIPLY',M('GREATER_THAN',dv,.9990),9))
mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.6,1.6,11); l.new(tc.outputs['Generated'],mp.inputs[0]); cn=n.new('ShaderNodeTexNoise'); cn.inputs['Scale'].default_value=1.7; cn.inputs['Detail'].default_value=6; l.new(mp.outputs[0],cn.inputs['Vector'])
cl=n.new('ShaderNodeMapRange'); cl.inputs[1].default_value=.50; cl.inputs[2].default_value=.72; cl.inputs[4].default_value=.75; l.new(cn.outputs[0],cl.inputs[0]); cm=n.new('ShaderNodeMix'); cm.data_type='RGBA'; l.new(cl.outputs[0],cm.inputs[0]); l.new(r.outputs[0],cm.inputs[6]); cm.inputs[7].default_value=(1.0,.52,.36,1)
ga=n.new('ShaderNodeMix'); ga.data_type='RGBA'; ga.blend_type='ADD'; ga.clamp_result=False; ga.inputs[0].default_value=1; gc2=n.new('ShaderNodeCombineColor'); l.new(glow,gc2.inputs[0]); l.new(M('MULTIPLY',glow,.62),gc2.inputs[1]); l.new(M('MULTIPLY',glow,.30),gc2.inputs[2]); l.new(cm.outputs[2],ga.inputs[6]); l.new(gc2.outputs[0],ga.inputs[7]); l.new(ga.outputs[2],bg.inputs[0]);""")
# giữ lại các hàm của phần hai con vật tới trước dòng RK=
b=b.split('RK=3*.42')[0]
b=b.replace("var=.9,sub=(.17,.15,.05))","var=.9,sub=(.17,.15,.05),dims=(8,31,15),scale=2.6)").replace("mat('LG',(.34,.30,.20),.7)","mat('LG',(.34,.30,.20),.7,var=.7,sub=(.40,.35,.23),dims=(8,31,15),scale=1.6)").replace("var=2.2,sub=(.19,.105,.06))","var=2.2,sub=(.19,.105,.06),dims=(3.2,7.1,4.4))").replace("fur(MM,MA,5200)","fur(MM,MA,7500)")
open('build2.py','w',encoding='utf8').write(a+'# ---------- hai con vật'+b+open('v2_sau.py',encoding='utf8').read())
