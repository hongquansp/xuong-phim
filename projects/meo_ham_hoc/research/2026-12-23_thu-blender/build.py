import bpy,glob,math,random,sys
from mathutils import Vector,Quaternion,Matrix,noise
import os; S=os.path.join(os.path.dirname(os.path.abspath(__file__)),"assets").replace("\\","/")
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; END=270; sc.frame_start=1; sc.frame_end=END; sc.render.fps=30
col=sc.collection
def link(o): col.objects.link(o); return o
# ---------- vật liệu + sương theo khoảng cách
FOG=(0.95,0.50,0.30)
def mat(name,c,rough=.8,emit=0,var=0,fog=True,sub=None,snowtop=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; n.clear()
    out=n.new('ShaderNodeOutputMaterial')
    if emit:
        s=n.new('ShaderNodeEmission'); s.inputs[0].default_value=(*c,1); s.inputs[1].default_value=emit
    else:
        s=n.new('ShaderNodeBsdfPrincipled'); s.inputs['Roughness'].default_value=rough; s.inputs['Base Color'].default_value=(*c,1)
        src=None
        if var:
            g=n.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value=var; tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],g.inputs['Vector'])
            r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.65
            r.color_ramp.elements[0].color=(*[x*.55 for x in c],1); r.color_ramp.elements[1].color=(*(sub or [min(1,x*1.4) for x in c]),1)
            l.new(g.outputs['Fac'],r.inputs[0]); src=r.outputs[0]
        if snowtop:
            ge=n.new('ShaderNodeNewGeometry'); sp=n.new('ShaderNodeSeparateXYZ'); l.new(ge.outputs['Normal'],sp.inputs[0])
            mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=snowtop; mr.inputs[2].default_value=snowtop+.15; l.new(sp.outputs[2],mr.inputs[0])
            mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; l.new(mr.outputs[0],mx.inputs[0])
            if src: l.new(src,mx.inputs[6])
            else: mx.inputs[6].default_value=(*c,1)
            mx.inputs[7].default_value=(.8,.85,.95,1); src=mx.outputs[2]
        if src: l.new(src,s.inputs['Base Color'])
    if fog:
        cd=n.new('ShaderNodeCameraData'); mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=22; mr.inputs[2].default_value=190; mr.inputs[4].default_value=.86
        l.new(cd.outputs['View Distance'],mr.inputs[0]); e=n.new('ShaderNodeEmission'); e.inputs[0].default_value=(*FOG,1); e.inputs[1].default_value=.75
        ms=n.new('ShaderNodeMixShader'); l.new(mr.outputs[0],ms.inputs[0]); l.new(s.outputs[0],ms.inputs[1]); l.new(e.outputs[0],ms.inputs[2]); l.new(ms.outputs[0],out.inputs[0])
    else: l.new(s.outputs[0],out.inputs[0])
    return m
SNOW=mat('snow',(.78,.84,.95),.55); ROCK=mat('rock',(.10,.10,.13),snowtop=.62); PINE=mat('pine',(.025,.07,.06),snowtop=.75); TRUNK=mat('trunk',(.08,.045,.03))
MTN=mat('mtn',(.12,.12,.18),snowtop=.55); FLAKE=mat('flake',(1,.93,.85),emit=1.3,fog=False)
def mesh(name,v,f,m):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.materials.append(m); me.update(); return me
def ico(name,m,sub=1,jit=0,seed=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1); o=bpy.context.object; me=o.data; bpy.data.objects.remove(o); me.name=name
    rr=random.Random(seed)
    for v in me.vertices: v.co*=1+rr.uniform(-jit,jit)
    me.materials.clear(); me.materials.append(m); return me
# ---------- địa hình
def gz(x,y):
    d=abs(y); k=min(1,max(0,(d-9)/25)); return noise.noise(Vector((x*.05,y*.05,3)))*5*k + noise.noise(Vector((x*.35,y*.35,9)))*.16
N=130; W=300
def gc(i): u=(i/N*2-1); return math.copysign(abs(u)**1.9,u)*W
v=[(gc(i),gc(j),gz(gc(i),gc(j))) for j in range(N+1) for i in range(N+1)]
f=[(j*(N+1)+i,j*(N+1)+i+1,(j+1)*(N+1)+i+1,(j+1)*(N+1)+i) for j in range(N) for i in range(N)]
link(bpy.data.objects.new('ground',mesh('ground',v,f,SNOW)))
rocks=[ico(f'rock{i}',ROCK,2,.16,i) for i in range(4)]
def cone(v,f,z0,z1,r,n=7,off=0):
    b=len(v); v+= [(r*math.cos(off+k*2*math.pi/n),r*math.sin(off+k*2*math.pi/n),z0) for k in range(n)]+[(0,0,z1)]
    f+= [(b+k,b+(k+1)%n,b+n) for k in range(n)]+[tuple(b+k for k in reversed(range(n)))]
pines=[]
for s in range(3):
    v=[];f=[]
    for t in range(5): cone(v,f,1+t*1.35,3.6+t*1.45,2.1-t*.36,8,random.random())
    me=mesh('pine',v,f,PINE); pines.append(me)
for i in range(230):
    x=random.uniform(-110,110); y=random.choice((-1,1))*random.uniform(24,110)
    o=link(bpy.data.objects.new('p',random.choice(pines))); o.location=(x,y,gz(x,y)-.4); k=random.uniform(.8,2); o.scale=(k,k,k*random.uniform(.9,1.3)); o.rotation_euler=(0,0,random.random()*6)
for i in range(70):
    x=random.uniform(-70,70); y=random.choice((-1,1))*random.uniform(9,50)
    if y<0 and y>-20: continue
    o=link(bpy.data.objects.new('r',random.choice(rocks))); k=random.uniform(.3,1.6); o.location=(x,y,gz(x,y)); o.scale=(k*1.3,k,k*.8); o.rotation_euler=(0,0,random.random()*6)
for i in range(46):
    a=i/46*2*math.pi+random.uniform(-.05,.05); R=random.uniform(170,230); h=random.uniform(35,85); n=9; v=[];f=[]
    rings=[(1,0),(.62,.4),(.3,.75)]
    for r,z in rings: v+=[(h*1.0*r*math.cos(k*2*math.pi/n)*random.uniform(.8,1.2),h*r*math.sin(k*2*math.pi/n)*random.uniform(.8,1.2),h*z*random.uniform(.85,1.15)) for k in range(n)]
    v.append((0,0,h)); 
    for q in range(2): f+=[(q*n+k,q*n+(k+1)%n,(q+1)*n+(k+1)%n,(q+1)*n+k) for k in range(n)]
    f+=[(2*n+k,2*n+(k+1)%n,3*n) for k in range(n)]
    o=link(bpy.data.objects.new('m',mesh('m',v,f,MTN))); o.location=(R*math.cos(a),R*math.sin(a),-4)
# ---------- trời + đèn
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; n.clear()
tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB'); bg=n.new('ShaderNodeBackground'); ou=n.new('ShaderNodeOutputWorld')
l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs[2],r.inputs[0]); l.new(r.outputs[0],bg.inputs[0]); l.new(bg.outputs[0],ou.inputs[0]); bg.inputs[1].default_value=.75
cr=r.color_ramp; cr.elements[0].position=0; cr.elements[0].color=(1,.50,.24,1); cr.elements[1].position=.75; cr.elements[1].color=(.05,.10,.26,1)
for p,c in((.12,(.95,.42,.30,1)),(.3,(.38,.25,.42,1))): e=cr.elements.new(p); e.color=c
def sun(rot,c,e,sh=True):
    L=bpy.data.lights.new('s','SUN'); L.color=c; L.energy=e; L.angle=.02; L.use_shadow=sh; o=link(bpy.data.objects.new('s',L)); o.rotation_mode='QUATERNION'; o.rotation_quaternion=Vector(rot).to_track_quat('-Z','Y')
sun((-.35,-1,-.42),(1,.62,.34),5.5); sun((.5,1,-.7),(.45,.6,1),1.5,False)
# ---------- hai con vật
def app(p):
    with bpy.data.libraries.load(p) as (a,b): b.objects=list(a.objects); b.actions=list(a.actions)
    M=A=None
    for o in b.objects:
        if o and o.type=='MESH': M=link(o)
        elif o and o.type=='ARMATURE': A=link(o)
    if not A.animation_data: A.animation_data_create()
    for t in list(A.animation_data.nla_tracks): A.animation_data.nla_tracks.remove(t)
    lib={}
    for a in b.actions:
        A.animation_data.action=a
        if a.slots: A.animation_data.action_slot=a.slots[0]
        fr=[]
        for q in range(int(a.frame_range[1])+1):
            sc.frame_set(q); fr.append({pb.name:(pb.matrix_basis.to_translation(),pb.matrix_basis.to_quaternion(),pb.matrix_basis.to_scale()) for pb in A.pose.bones})
        lib[a.name]=fr
    A.animation_data.action=None
    for pb in A.pose.bones: pb.rotation_mode='QUATERNION'; pb.matrix_basis=Matrix()
    A.rotation_mode='QUATERNION'; bpy.context.view_layer.update()
    return M,A,lib
RM,RA,RL=app(glob.glob(S+"/dl_trex/Dino*/Blends/Trex.blend")[0]); MM,MA,ML=app(S+"/dl_mam/ToExport/blend/Mammoth.blend")
cols={'Green':mat('G',(.075,.12,.055),.6,var=.9,sub=(.17,.15,.05)),'Black':mat('B',(.01,.01,.01),.3),'LightGreen':mat('LG',(.34,.30,.20),.7),'Red':mat('Rd',(.45,.03,.04),.4),'LightYellow':mat('LY',(.85,.72,.45),.35),
 'Wool':mat('W',(.105,.055,.033),.95,var=2.2,sub=(.19,.105,.06)),'Tusks':mat('T',(.85,.74,.55),.3)}
for M in(RM,MM):
    for s in M.material_slots: s.material=cols[s.material.name.split('.')[0]]
EYE=mat('eye',(1,.33,.01),emit=1.6,fog=False); MEYE=mat('meye',(.01,.006,.004),.08)
def bone_attach(o,A,b):
    # đặt vật theo xương ở tư thế gốc
    mw=o.matrix_world.copy(); vg=o.vertex_groups.new(name=b); vg.add(range(len(o.data.vertices)),1,'REPLACE')
    inv=A.matrix_world.inverted()@mw; o.data=o.data.copy(); o.data.transform(inv); o.parent=A; o.matrix_parent_inverse=Matrix(); o.matrix_basis=Matrix(); md=o.modifiers.new('a','ARMATURE'); md.object=A
def eyes(M,A,b,y,z,rad,m,bm=None):
    inv=M.matrix_world.inverted()
    for s in(-1,1):
        ok,loc,nr,i=M.ray_cast(inv@Vector((s*20,y,z)),(inv.to_3x3()@Vector((-s,0,0))).normalized())
        p=M.matrix_world@loc if ok else Vector((s,y,z)); print('EYE',ok,p)
        o=link(bpy.data.objects.new('eye',ico('eye',m,2))); o.matrix_world=Matrix.Translation(p)@Matrix.Diagonal((rad*.55,rad,rad*.8,1)); bone_attach(o,A,b)
        if bm: # con ngươi dọc
            q=link(bpy.data.objects.new('pup',ico('pup',bm,2))); q.matrix_world=Matrix.Translation(p+Vector((s*rad*.42,-rad*.25,0)))@Matrix.Diagonal((rad*.25,rad*.22,rad*.62,1)); bone_attach(q,A,b)
eyes(RM,RA,'Head',-10.75,13.75,.27,EYE,cols['Black']); eyes(MM,MA,'spine.011',-2.42,3.05,.085,MEYE)
# tai voi
for s in(-1,1):
    v=[(0,0,.32),(0,.12,-.3),(s*.5,.32,.3),(s*.62,.42,-.05),(s*.42,.3,-.42),(s*.3,.36,0)]
    o=link(bpy.data.objects.new('ear',mesh('ear',v,[(0,2,5),(2,3,5),(3,4,5),(4,1,5),(1,0,5)],cols['Wool']))); o.matrix_world=Matrix.Translation((s*.42,-2.0,3.15)); bone_attach(o,MA,'spine.011')
# lông xù: chùm lông nhọn, chép trọng số từ mặt gốc
def fur(M,A,cnt):
    me=M.data; mw=M.matrix_world; wi=[i for i,s in enumerate(M.material_slots) if s.material==cols['Wool']]
    ps=[p for p in me.polygons if p.material_index in wi]; ar=[p.area for p in ps]; V=[];F=[];Wt=[]
    names=[g.name for g in M.vertex_groups]
    for p in random.choices(ps,ar,k=cnt):
        ids=list(p.vertices); ws=[random.random()**1 for _ in ids]; t=sum(ws); ws=[x/t for x in ws]
        c=sum((mw@me.vertices[i].co*k for i,k in zip(ids,ws)),Vector()); nn=(mw.to_3x3()@p.normal).normalized()
        if c.y<-2.45 and c.z<2.5: L=.10
        elif c.z<1.0: L=.2
        else: L=random.uniform(.3,.55)
        if nn.z<-.6: L*=.6
        d=(Vector((0,.25,-1))+nn*.42+Vector([random.uniform(-.18,.18) for _ in range(3)])).normalized()
        sd=d.cross(nn); 
        if sd.length<.05: continue
        sd.normalize(); wd=L*.27; b=len(V); c=c-nn*.015
        V+=[c-sd*wd-d*L*.15,c+sd*wd-d*L*.15,c+nn*wd*.6,c+d*L+nn*.03]; F+=[(b,b+2,b+3),(b+2,b+1,b+3),(b+1,b,b+3)]
        g={}
        for i,k in zip(ids,ws):
            for e in me.vertices[i].groups: g[names[e.group]]=g.get(names[e.group],0)+e.weight*k
        Wt+= [g]*4
    o=link(bpy.data.objects.new('fur',mesh('fur',[A.matrix_world.inverted()@x for x in V],F,cols['Wool']))); vg={n:o.vertex_groups.new(name=n) for n in names}
    for i,g in enumerate(Wt):
        for n_,x in g.items(): vg[n_].add([i],x,'REPLACE')
    o.parent=A; md=o.modifiers.new('a','ARMATURE'); md.object=A
fur(MM,MA,5200)
RK=3*.42; MK=1.3
REST={A.name:{b.name:b.matrix_local.to_quaternion() for b in A.data.bones} for A in(RA,MA)}
def smp(lib,n,t,loop=False):
    fr=lib[n]; L=len(fr)-1; t=t%L if loop else min(max(t,0),L); i=int(t); j=min(i+1,L); return mixp(fr[i],fr[j],t-i)
def mixp(a,b,w):
    return {k:(a[k][0].lerp(b[k][0],w),a[k][1].slerp(b[k][1],w),a[k][2].lerp(b[k][2],w)) for k in a}
def ss(a,b,x): x=min(1,max(0,(x-a)/(b-a))); return x*x*(3-2*x)
FC={}
def key(o,path,f,val):
    d=FC.setdefault((o,path),[]); d.append((f,tuple(val)))
def put(A,f,pose,loc,yaw,pitch=0,roll=0,piv=(0,0,0),K=1,ex={}):
    q=Quaternion((0,0,1),yaw)@Quaternion((0,1,0),roll)@Quaternion((1,0,0),pitch)
    pv=Vector(piv)*K; L=Vector(loc)+Quaternion((0,0,1),yaw)@pv-q@pv
    key(A,'location',f,L); key(A,'rotation_quaternion',f,q); key(A,'scale',f,(K,K,K))
    for b,(t,r,s) in pose.items():
        if b in ex:
            R=REST[A.name][b]
            for ax,an in ex[b]: r=(R.inverted()@Quaternion(ax,an)@R)@r
        p=f'pose.bones["{b}"].'; key(A,p+'location',f,t); key(A,p+'rotation_quaternion',f,r); key(A,p+'scale',f,s)
X=(1,0,0);Y=(0,1,0);Z=(0,0,1); HP=math.pi/2
def jaw(a): return {'Head':[(X,-a*.75)],'Neck':[(X,a*.25)]}
def trunk(a,head=0,side=0): 
    return {'Bone':[(X,-a*.55)],'Bone.001':[(X,-a*.6)],'Bone.002':[(X,-a*.6)],'spine.010':[(X,-head*.4),(Z,side*.5)],'spine.011':[(X,-head*.6),(Z,side*.5)]}
FAR=(0,-400,0)
C1,C2,C3,C4=50,95,150,205   # khung cuối của từng cảnh quay
HIT=126; TOSS=224; LAND=250
for f in range(1,END+1):
    run=lambda k=1.25,o=0: smp(RL,'TRex_Run',(f+o)*k,True)
    wlk=lambda k=3.1,o=0: smp(ML,'Walk',(f+o)*k,True)
    if f<=C1:
        put(RA,f,run(),(-24+f*.36,0,0),HP,K=RK,ex=jaw(ss(20,40,f)*.75)); put(MA,f,wlk(),FAR,-HP,K=MK)
    elif f<=C2:
        t=f-C1; put(RA,f,run(),FAR,HP,K=RK)
        put(MA,f,wlk(),(24-t*.36,0,abs(math.sin(t*.32))*.12),-HP,pitch=math.sin(t*.32)*.05,K=MK,ex=trunk(ss(10,32,t)*1.6,ss(5,30,t)*.25))
    elif f<=C3:
        # lao vào nhau; sau va chạm chuyển động chậm lại
        if f<HIT:
            u=HIT-f; put(RA,f,run(),(-4.2-u*.36,-.35,0),HP,K=RK,ex=jaw(ss(HIT-18,HIT-4,f)*.8)); put(MA,f,wlk(),(4.3+u*.33,.2,abs(math.sin(f*.32))*.12),-HP,K=MK,ex=trunk(.5,-.45*ss(HIT-16,HIT,f)))
        else:
            u=f-HIT; k=1-math.exp(-u/7)
            put(RA,f,mixp(run(.0,HIT),smp(RL,'TRex_Attack',5+u*.12),ss(0,8,u)),(-4.2-k*1.3,-.35,0),HP,pitch=-.22*k,piv=(0,.8,0),K=RK,ex=jaw(.8-.2*k))
            put(MA,f,wlk(0.35),(4.3+k*.9,.2,0),-HP,pitch=-.20*k,piv=(0,1.5,0),K=MK,ex=trunk(.5+k*1.2,-.45+k*.7,.15*k))
    elif f<=C4:
        t=f-C3
        # khủng long bổ xuống cắn vai voi hai lần, voi lắc đầu đẩy lại
        at=(t*.75)%21; pr=smp(RL,'TRex_Attack',at)
        bite=ss(6,11,at)*(1-ss(16,20,at)); push=math.sin(t*.23)
        put(RA,f,pr,(-5.3+bite*1.3-.3*push,-1.1,0),HP+.06,pitch=.05*bite,K=RK,ex={'Body':[],**jaw(.35*(1-bite)),'Tail2':[(Z,.25*math.sin(t*.2))],'Tail3':[(Z,.3*math.sin(t*.2-.6))]})
        put(MA,f,smp(ML,'HeadShake',10+t*1.1),(4.5+.35*push-bite*.25,.5,0),-HP+.12*math.sin(t*.17),pitch=-.13*(.5+.5*math.sin(t*.25)),roll=.06*bite,piv=(0,1.5,0),K=MK,ex=trunk(.7+.5*math.sin(t*.3),.05))
    else:
        t=f-C4; dn=ss(C4,TOSS-7,f); up=ss(TOSS-5,TOSS+4,f)
        put(MA,f,smp(ML,'Idle',t*.7,True),(5.4-1.6*ss(TOSS-9,TOSS+1,f)-.5*ss(TOSS+18,END,f),0,0),-HP,pitch=.10*dn-(.52*up*(1-ss(TOSS+8,TOSS+20,f)*.85)),piv=(0,1.5,0),K=MK,ex=trunk(.2+up*2.1,-.55*dn+1.05*up))
        if f<TOSS: put(RA,f,smp(RL,'TRex_Attack',2+t*.5),(-5.6+.5*ss(C4,TOSS,f),0,0),HP,K=RK,ex=jaw(.5))
        else:
            u=min(1,(f-TOSS)/(LAND-TOSS)); sl=1-math.exp(-max(0,f-LAND)/6)
            z=4*2.9*u*(1-u)+.45*u
            put(RA,f,mixp(smp(RL,'TRex_Attack',10),smp(RL,'TRex_Death',4+34*min(1,u*1.0)),ss(0,.35,u)),(-5.1-6.2*u-1.8*sl,.4*u,z),HP+.5*u,pitch=-.55*math.sin(math.pi*u),piv=(0,0,3),K=RK,ex=jaw(.7*(1-.6*u)))
# ---------- tuyết văng
chunks=[ico(f'ch{i}',SNOW,1,.25,20+i) for i in range(3)]
def burst(t0,p,n,sp,up,size,life=26,dirx=0,spread=1.0,slow=1.0,puff=0):
    for i in range(n):
        o=link(bpy.data.objects.new('b',random.choice(chunks))); a=random.random()*2*math.pi; s=sp*random.uniform(.25,1)
        v=Vector((math.cos(a)*s*spread+dirx*random.uniform(.3,1),math.sin(a)*s*spread,up*random.uniform(.25,1))); p0=Vector(p)+Vector((random.uniform(-.4,.4),random.uniform(-.4,.4),0))
        big=i<puff; r=size*(random.uniform(2.2,4.2) if big else random.uniform(.25,1)); L=life*random.uniform(.7,1.15)
        key(o,'scale',t0-1,(0,)*3); o.rotation_euler=(random.random()*6,random.random()*6,random.random()*6)
        for q in range(0,int(L)+2,2):
            t=q/30*slow; u=min(1,q/L)
            if big: d=v*(1-math.exp(-t*3))*.33; d.z=abs(d.z)*.6
            else: d=v*t+Vector((0,0,-4.9*t*t))
            c=p0+d; c.z=max(c.z,-.05); key(o,'location',t0+q,c)
            k=r*(min(1,.35+u*2.6)*(1-u)**.6 if big else (1-max(0,u)**3)); key(o,'scale',t0+q,(max(k,0),)*3)
        key(o,'scale',t0+int(L)+3,(0,)*3)
for i,f in enumerate(range(3,C1,9)): burst(f,(-24+f*.36+1.2,(-1)**i*1.2,.1),12,2.6,4,.13,18,puff=3)
for i,f in enumerate(range(C1+3,C2,6)): burst(f,(24-(f-C1)*.36-1.5,(-1)**i*.9,.1),13,3,4.4,.14,18,puff=3)
for i,f in enumerate(range(C2+3,HIT,6)):
    u=HIT-f; burst(f,(-5-u*.36+1,(-1)**i*1.2,.1),9,2.5,4,.12,18,puff=2); burst(f,(5+u*.33-1,(-1)**i*.9,.1),9,2.5,4,.12,18,puff=2)
burst(HIT,(0,0,2.6),130,8,7,.15,40,slow=.55); burst(HIT,(0,0,.2),50,7,6,.24,44,slow=.6,puff=22)
for f in(C3+12,C3+26,C3+40): burst(f,(-3.5,0,.1),16,3.5,4,.13,20,puff=5); burst(f+5,(3.4,0,.1),16,3.5,4,.13,20,puff=5); burst(f,(1.2,-.4,3.6),16,3.5,3,.08,20)
burst(TOSS,(-1.0,0,1.5),90,5,10,.15,34,dirx=-5,slow=.8,puff=6); burst(LAND,(-11.8,.4,.2),170,8,9,.22,40,dirx=-3,puff=44)
# tuyết rơi: hai khối lớn trôi theo gió
fl=ico('fl',FLAKE,1)
for q in range(2):
    V=[];F=[]
    for i in range(5200):
        c=Vector((random.uniform(-45,45),random.uniform(-38,38),random.uniform(-2,40))); r=random.uniform(.016,.05); b=len(V)
        V+=[c+Vector(d)*r for d in((1,0,0),(0,1,0),(-1,0,0),(0,-1,0),(0,0,1),(0,0,-1))]; F+=[(b+a,b+(a+1)%4,b+4) for a in range(4)]+[(b+(a+1)%4,b+a,b+5) for a in range(4)]
    o=link(bpy.data.objects.new('snowfall',mesh('sf',V,F,FLAKE)))
    for f in(1,END): key(o,'location',f,(-(3+q*2)*f/30+12,0,-(2.1+q*.8)*f/30))
# ---------- máy quay
cd=bpy.data.cameras.new('cam'); cam=link(bpy.data.objects.new('cam',cd)); sc.camera=cam; cam.rotation_mode='QUATERNION'; cd.clip_end=900; cd.clip_start=2.6; cd.sensor_fit='VERTICAL'; cd.sensor_height=36
def lp(a,b,t): return Vector(a).lerp(Vector(b),t)
for f in range(1,END+1):
    sh=.02
    if f<=C1:
        t=f/C1; rx=-24+f*.36; pos=lp((rx+15.5,-5.2,1.0),(rx+9.2,-2.6,1.3),t); tg=Vector((rx+3.6,0,4.0)); ln=30; sh=.05+.09*max(0,math.cos((f-3)/9*2*math.pi))
    elif f<=C2:
        t=(f-C1)/(C2-C1); mx=24-(f-C1)*.36; pos=lp((mx-16.5,-5.2,.9),(mx-11.2,-3.6,1.0),t); tg=Vector((mx-2,0,4.0)); ln=31; sh=.06+.08*max(0,math.cos((f-3)/6*2*math.pi))
    elif f<=C3:
        t=(f-C2)/(C3-C2); pos=lp((-22,-9.5,3.6),(-9.5,-11,1.8),ss(0,.62,t)); tg=lp((-2,0,3.0),(.4,0,3.9),ss(0,.7,t)); ln=30; sh=.03+.5*math.exp(-(f-HIT)/6)*(f>=HIT)
    elif f<=C4:
        t=(f-C3)/(C4-C3); a=-2.25+t*1.15; pos=Vector((math.cos(a)*12.5,math.sin(a)*12.5,1.3+t*1.3)); tg=Vector((.3,0,3.9)); ln=31; sh=.07
    else:
        t=(f-C4)/(END-C4); k=ss(TOSS,LAND,f); pos=lp((9.5,-11.5,1.3),(13.5,-12.5,2.2),k); tg=lp((-.2,0,3.9),(-3.6,0,3.7),k); ln=31; sh=.03+.4*math.exp(-(f-TOSS)/5)*(f>=TOSS)+.55*math.exp(-(f-LAND)/6)*(f>=LAND)
    j=Vector([noise.noise(Vector((f*.55,i*9.1,2))) for i in range(3)])*sh; pos=pos+j; pos.z=max(pos.z,.6); key(cam,'location',f,pos)
    key(cam,'rotation_quaternion',f,(tg+j*.6-pos).to_track_quat('-Z','Y')@Quaternion((0,0,1),j.x*.12)); key(cd,'lens',f,(ln,))
# ---------- ghi khóa
prev={}
for (o,path),ks in FC.items():
    if not o.animation_data: o.animation_data_create()
    if not o.animation_data.action: o.animation_data.action=bpy.data.actions.new(o.name+'_a')
    act=o.animation_data.action; n=len(ks[0][1])
    if 'quaternion' in path:
        for i in range(1,len(ks)):
            if sum(a*b for a,b in zip(ks[i][1],ks[i-1][1]))<0: ks[i]=(ks[i][0],tuple(-x for x in ks[i][1]))
    for i in range(n):
        fc=act.fcurve_ensure_for_datablock(o,path,index=i) if hasattr(act,'fcurve_ensure_for_datablock') else act.fcurves.new(path,index=i)
        fc.keyframe_points.add(len(ks)); fc.keyframe_points.foreach_set('co',[x for f,v in ks for x in(f,v[i])])
        for kp in fc.keyframe_points: kp.interpolation='LINEAR'
        fc.update()
for a in(RA,MA):
    if a.animation_data.action and not a.animation_data.action_slot: a.animation_data.action_slot=a.animation_data.action.slots[0]
# ---------- xuất hình
R=sc.render; R.engine='BLENDER_EEVEE_NEXT'; sc.eevee.taa_render_samples=24; sc.eevee.use_shadows=True; sc.eevee.use_raytracing=False
R.resolution_x=1080; R.resolution_y=1920; R.use_motion_blur=True; R.motion_blur_shutter=.35; R.image_settings.file_format='PNG'; R.image_settings.compression=15
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.25; R.use_persistent_data=True
for i,f in enumerate((0,C1,C2,C3,C4)): 
    m=sc.timeline_markers.new(f'c{i+1}',frame=f+1)
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=S+'/tran_dau.blend',compress=True); print('OBJ',len(bpy.data.objects))
