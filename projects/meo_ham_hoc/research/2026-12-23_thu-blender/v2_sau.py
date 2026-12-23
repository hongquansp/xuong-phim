# ---------- gai lưng khủng long
def scutes():
    M=RM; me=M.data; mw=M.matrix_world; inv=mw.inverted(); names=[g.name for g in M.vertex_groups]; V=[];F=[];W=[]
    for row,(xo,sz) in enumerate(((0,1),(.75,.6),(-.75,.6),(1.5,.42),(-1.5,.42))):
        y=-10.2+row*.17
        while y<14.5:
            tp=max(0,(y-2)/13); x=xo*(1-tp*.8); ok,loc,nr,i=M.ray_cast(inv@Vector((x,y,30)),(inv.to_3x3()@Vector((0,0,-1))).normalized())
            if ok:
                c=mw@loc; nn=(mw.to_3x3()@nr).normalized(); h=sz*random.uniform(.42,.62)*(1-.55*tp); w=h*.55; up=(nn+Vector((0,.55,0))).normalized(); sd=Vector((1,0,0)); fw=Vector((0,1,0)); b=len(V); c-=nn*.08
                V+=[c-sd*w*.6,c-fw*w,c+sd*w*.6,c+fw*w,c+up*h]; F+=[(b,b+1,b+4),(b+1,b+2,b+4),(b+2,b+3,b+4),(b+3,b,b+4)]; g={}
                vs=me.polygons[i].vertices
                for k in vs:
                    for e in me.vertices[k].groups: g[names[e.group]]=g.get(names[e.group],0)+e.weight/len(vs)
                W+=[g]*5
            y+=random.uniform(.62,.8)*(1-.35*tp)
    o=link(bpy.data.objects.new('gai',mesh('gai',[RA.matrix_world.inverted()@x for x in V],F,cols['Green']))); vg={n:o.vertex_groups.new(name=n) for n in names}
    for i,g in enumerate(W):
        for n_,x in g.items(): vg[n_].add([i],x,'REPLACE')
    o.parent=RA; o.modifiers.new('a','ARMATURE').object=RA
scutes()
RK=3*.42; MK=1.3
REST={A.name:{b.name:b.matrix_local.to_quaternion() for b in A.data.bones} for A in(RA,MA)}
def mixp(a,b,w): return {k:(a[k][0].lerp(b[k][0],w),a[k][1].slerp(b[k][1],w),a[k][2].lerp(b[k][2],w)) for k in a}
def smp(lib,n,t,loop=False):
    fr=lib[n]; L=len(fr)-1; t=t%L if loop else min(max(t,0),L); i=int(t); return mixp(fr[i],fr[min(i+1,L)],t-i)
def ss(a,b,x): x=min(1,max(0,(x-a)/(b-a))); return x*x*(3-2*x)
FC={}
def key(o,path,f,val): FC.setdefault((o,path),[]).append((f,tuple(val)))
def flush():
    for (o,path),ks in FC.items():
        if not o.animation_data: o.animation_data_create()
        ad=o.animation_data
        if not ad.action: ad.action=bpy.data.actions.new(o.name+'_a')
        act=ad.action; n=len(ks[0][1])
        if 'quaternion' in path:
            for i in range(1,len(ks)):
                if sum(a*b for a,b in zip(ks[i][1],ks[i-1][1]))<0: ks[i]=(ks[i][0],tuple(-x for x in ks[i][1]))
        for i in range(n):
            fc=act.fcurve_ensure_for_datablock(o,path,index=i) if hasattr(act,'fcurve_ensure_for_datablock') else act.fcurves.new(path,index=i)
            fc.keyframe_points.add(len(ks)); fc.keyframe_points.foreach_set('co',[x for f,v in ks for x in(f,v[i])])
            fc.keyframe_points.foreach_set('interpolation',[1]*len(ks)); fc.update()
        if act.slots and not ad.action_slot: ad.action_slot=act.slots[0]
    FC.clear()
def put(A,f,pose,loc,yaw,pitch=0,roll=0,piv=(0,0,0),K=1,ex={}):
    q=Quaternion((0,0,1),yaw)@Quaternion((0,1,0),roll)@Quaternion((1,0,0),pitch); pv=Vector(piv)*K
    LOC[A.name][f]=Vector(loc)+Quaternion((0,0,1),yaw)@pv-q@pv
    key(A,'rotation_quaternion',f,q); key(A,'scale',f,(K,K,K))
    for b,(t,r,s) in pose.items():
        for ax,an in ex.get(b,()): R=REST[A.name][b]; r=(R.inverted()@Quaternion(ax,an)@R)@r
        p=f'pose.bones["{b}"].'; key(A,p+'location',f,t); key(A,p+'rotation_quaternion',f,r); key(A,p+'scale',f,s)
LOC={RA.name:{},MA.name:{}}; MODE={RA.name:{},MA.name:{}}
X=(1,0,0);Y=(0,1,0);Z=(0,0,1); HP=math.pi/2
def merge(*ds):
    o={}
    for d in ds:
        for k,v in d.items(): o[k]=o.get(k,[])+list(v)
    return o
def jaw(a): return {'Head':[(X,-a*.75)],'Neck':[(X,a*.25)]}
def tail(t,a): return {f'Tail{i}':[(Z,a*math.sin(t-i*.55)*(.5+.15*i))] for i in range(1,6)}
def trunk(a,head=0,side=0,curl=0): return {'Bone':[(X,-a*.55),(Z,curl)],'Bone.001':[(X,-a*.6)],'Bone.002':[(X,-a*.6)],'spine.010':[(X,-head*.4),(Z,side*.5)],'spine.011':[(X,-head*.6),(Z,side*.5)]}
def legs(p,A=.46,lift=1.0):
    # voi chạy: bốn chân lệch pha 1/4, nửa chu kỳ chống đất, nửa chu kỳ đưa chân
    ex={}
    for off,th,sh,ft in((0,'thigh.L','shin.L','foot.L'),(.25,'front_thigh.L','front_shin.L','front_foot.L'),(.5,'thigh.R','shin.R','foot.R'),(.75,'front_thigh.R','front_shin.R','front_foot.R')):
        q=(p+off)%1
        if q<.5: a=A*(1-4*q); k=.10*math.sin(q*2*math.pi)
        else: s=(q-.5)*2; a=-A*math.cos(math.pi*s); k=1.05*lift*math.sin(math.pi*s)**1.3
        ex[th]=[(X,-a-.3*k)]; ex[sh]=[(X,k)]; ex[ft]=[(X,a*.8-.5*k)]
    return ex
# ---------- thời gian: mọi chuyển động (vật, tuyết, rơi) dùng chung đồng hồ SIM nên lúc quay chậm trọng lực cũng chậm theo
C1,C2,C3,C4,C5=60,110,185,250,362
HIT=142; TOSS=270; SLAM=386
SIM=[0.0]*(END+80)
for f in range(1,len(SIM)):
    v=1-.68*ss(HIT,HIT+3,f)*(1-ss(HIT+17,HIT+27,f))-.62*ss(TOSS+1,TOSS+5,f)*(1-ss(TOSS+17,TOSS+27,f)); SIM[f]=SIM[f-1]+v
G=9.8/900   # mét / khung²
VR=.345; RR=.62; VM=.27; CM=1/20.5
RLAND=None
# cú bay: rời đất ở x0, vận tốc đầu theo quỹ đạo ném xiên thật
X0=-5.0; APEX=2.5; T1=2*math.sqrt(2*APEX/G)/2; T1=2*math.sqrt(2*APEX/G); VX=-.16
H2=.42; T2=2*math.sqrt(2*H2/G); VX2=VX*.62; MU=.42*G
def fly(u):
    if u<T1: return VX*u, 4*APEX*(u/T1)*(1-u/T1), 0
    u-=T1; x=VX*T1
    if u<T2: return x+VX2*u, 4*H2*(u/T2)*(1-u/T2), 1
    u-=T2; x+=VX2*T2; v=abs(VX2)*.8; ts=v/MU; u=min(u,ts); return x-(v*u-MU*u*u/2),0,2
fL=next(f for f in range(TOSS,END) if SIM[f]-SIM[TOSS]>=T1); fL2=next(f for f in range(TOSS,END) if SIM[f]-SIM[TOSS]>=T1+T2); print('ROI',T1,T2,'cham dat',fL,fL2)
for f in range(1,END+1):
    t=SIM[f]; R_=MODE[RA.name]; M_=MODE[MA.name]; R_[f]='clip'; M_[f]='feet'
    idle=ML['Idle'][0]; bob=lambda p:(.018*math.sin(4*math.pi*p),.030*math.sin(2*math.pi*p))
    run=smp(RL,'TRex_Run',t*RR,True)
    if f<=C1:
        put(RA,f,run,(-24+f*VR,0,0),HP,K=RK,ex=merge(jaw(.12+ss(24,40,f)*.75),tail(t*.18,.12))); put(MA,f,idle,(0,-400,0),-HP,K=MK); M_[f]='none'
    elif f<=C2:
        k=f-C1; p=t*CM; b,r=bob(p); put(RA,f,run,(0,-400,0),HP,K=RK)
        put(MA,f,idle,(22-k*VM,0,0),-HP,pitch=b,roll=r,piv=(0,.2,2),K=MK,ex=merge(legs(p),trunk(.35+ss(14,32,k)*1.5+.12*math.sin(t*.3),ss(10,30,k)*.28,0,.25*math.sin(t*.3))))
    elif f<=C3:
        p=t*CM; b,r=bob(p)
        if f<HIT:
            u=HIT-f; put(RA,f,run,(-4.2-u*VR,-.35,0),HP,K=RK,ex=merge(jaw(.15+ss(HIT-18,HIT-4,f)*.7),tail(t*.18,.12)))
            put(MA,f,idle,(4.3+u*VM,.2,0),-HP,pitch=b+.10*ss(HIT-14,HIT,f),roll=r,piv=(0,.2,2),K=MK,ex=merge(legs(p),trunk(.45,-.45*ss(HIT-16,HIT,f))))
        else:
            # hai khối nặng dội ngược: vận tốc lùi tắt dần vì chân cày tuyết
            u=t-SIM[HIT]; k=1-math.exp(-u/6); rec=ss(14,30,u)
            put(RA,f,mixp(smp(RL,'TRex_Run',SIM[HIT]*RR,True),smp(RL,'TRex_Attack',5+u*.22),ss(0,7,u)),(-4.2-k*1.7,-.35,0),HP,pitch=-.24*k*(1-.6*rec),roll=.07*math.sin(u*.35)*math.exp(-u/14),piv=(0,.8,0),K=RK,ex=merge(jaw(.8-.2*k),tail(u*.5,.28*math.exp(-u/18)))); R_[f]='feet'
            put(MA,f,idle,(4.3+k*1.2,.2,0),-HP,pitch=-.20*k*(1-.7*rec),roll=-.05*math.sin(u*.4)*math.exp(-u/12),piv=(0,1.5,0),K=MK,ex=merge(legs(SIM[HIT]*CM,.46*math.exp(-u/7),math.exp(-u/6)),trunk(.5+k*1.1,-.45+k*.75,.18*k,.3*math.sin(u*.3))))
    elif f<=C4:
        k=f-C3; at=(k*.72)%21; bite=ss(6,11,at)*(1-ss(16,20,at)); hitk=max(0,at-10)*(at>10); shock=math.exp(-hitk/3)*(at>10); push=math.sin(k*.21)
        put(RA,f,smp(RL,'TRex_Attack',at),(-5.3+bite*1.3-.3*push,-1.1,0),HP+.06,pitch=.05*bite,K=RK,ex=merge(jaw(.35*(1-bite)),tail(k*.22,.22))); R_[f]='feet'
        put(MA,f,smp(ML,'HeadShake',10+k*1.05),(4.5+.35*push-bite*.25+.25*shock,.5,0),-HP+.10*math.sin(k*.16)+.05*shock,pitch=-.09*(.5+.5*math.sin(k*.24)),roll=.06*bite+.05*shock,piv=(0,1.5,0),K=MK,ex=merge(trunk(.7+.45*math.sin(k*.3),.05,0,.3*math.sin(k*.25)),{'front_thigh.L':[(X,-.12*push)],'front_thigh.R':[(X,.12*push)]}))
    else:
        dn=ss(C4,TOSS-7,f); up=ss(TOSS-5,TOSS+4,f)
        if f<=C5:
            w=t-SIM[TOSS]; settle=ss(10,30,w); st=ss(TOSS-9,TOSS+1,f)
            put(MA,f,idle,(5.4-1.7*st,0,0),-HP,pitch=.10*dn-.50*up*(1-settle*.9),piv=(0,1.5,0),K=MK,ex=merge(trunk(.2+up*2.0-.5*settle,-.55*dn+1.05*up-.35*settle,0,.2*math.sin(t*.12)),{'front_thigh.L':[(X,-.7*up*(1-settle)-.25*math.sin(st*math.pi))],'front_shin.L':[(X,.8*up*(1-settle))],'front_thigh.R':[(X,-.45*up*(1-settle)+.25*math.sin(st*math.pi))],'front_shin.R':[(X,.95*up*(1-settle))]})); MX=5.4-1.7
        else:
            # dậm hai chân trước rồi rống
            a=ss(C5,SLAM-9,f)*(1-ss(SLAM-8,SLAM,f)**1.6 if f>SLAM-8 else 1); w=max(0,f-SLAM); sq=.05*math.exp(-w/5)*math.sin(w*.8); tr=ss(SLAM+3,SLAM+14,f)
            put(MA,f,idle,(MX,0,0),-HP-.12,pitch=-.48*a+sq,piv=(0,1.5,0),K=MK,ex=merge(trunk(.35+.9*a+1.5*tr+.08*math.sin(f*.9)*tr,.15*a+.42*tr-.25*math.exp(-w/4)*(w>0),0,.12*math.sin(f*.2)),{'front_thigh.L':[(X,-.85*a)],'front_shin.L':[(X,1.1*a)],'front_thigh.R':[(X,-.6*a)],'front_shin.R':[(X,1.2*a)]}))
        if f<TOSS:
            put(RA,f,smp(RL,'TRex_Attack',2+(f-C4)*.45),(X0-.5+.5*ss(C4,TOSS,f),0,0),HP,K=RK,ex=merge(jaw(.5),tail(f*.2,.15))); R_[f]='feet'
        else:
            u=t-SIM[TOSS]; dx,z,ph=fly(u); q=min(1,u/T1); aft=max(0,u-T1); fl=math.exp(-aft/9)*(aft>0)
            pose=mixp(smp(RL,'TRex_Attack',10),smp(RL,'TRex_Death',8+30*q),ss(0,.3,q)); br=.04*math.sin(f*.12)*ss(T1+T2+20,T1+T2+40,u)
            put(RA,f,pose,(X0+dx,.35*q,z),HP+.45*q+.10*ss(0,25,aft),pitch=-.5*math.sin(math.pi*q)+.10*fl*math.sin(aft*.6),roll=.12*fl*math.sin(aft*.5),piv=(0,0,3),K=RK,ex=merge(jaw(.65*(1-.75*q)+.35*fl+br),tail(u*.35,.35*(1-q)+.40*fl),{'BackUpLeg.L':[(X,.35*math.sin(u*.45)*(.4*(1-q)+fl))],'BackUpLeg.R':[(X,-.4*math.sin(u*.4)*(.4*(1-q)+fl))],'Neck':[(X,-.25*fl*math.sin(aft*.55)-br)]})); R_[f]='body'
# ---------- lượt 2: đo lưới thật ở từng khung, hạ/nâng để bàn chân (hoặc thân) chạm đúng mặt tuyết; ghi mốc chạm đất
for A in(RA,MA):
    for f in range(1,END+1): key(A,'location',f,LOC[A.name][f])
flush()
FEET={RA.name:(RM,{'L':['BackFoot.L'],'R':['BackFoot.R']}),MA.name:(MM,{'FL':['front_foot.L','front_toe.L'],'FR':['front_foot.R','front_toe.R'],'BL':['foot.L','toe.L'],'BR':['foot.R','toe.R']})}
IDX={}
for an,(M,g) in FEET.items():
    IDX[an]={}
    for k,bs in g.items():
        gi=[M.vertex_groups[b].index for b in bs if b in M.vertex_groups]; IDX[an][k]=[v.index for v in M.data.vertices if sum(e.weight for e in v.groups if e.group in gi)>.5]
print('CHAN',{a:{k:len(v) for k,v in d.items()} for a,d in IDX.items()})
STEPS=[]; MOUTH={RA.name:{},MA.name:{}}; NEW={RA.name:{},MA.name:{}}; down={}; bodypos={}
for f in range(1,END+1):
    sc.frame_set(f); dg=bpy.context.evaluated_depsgraph_get()
    for A,M in((RA,RM),(MA,MM)):
        an=A.name; md=MODE[an][f]
        ev=M.evaluated_get(dg); me=ev.to_mesh(); mw=ev.matrix_world; P=[mw@v.co for v in me.vertices]; ev.to_mesh_clear()
        fz={k:min(P[i].z for i in ix) for k,ix in IDX[an].items() if ix}; L=LOC[an][f].copy(); dz=0
        if md=='feet': dz=-.05-min(fz.values())
        elif md=='clip': dz=-.05
        elif md=='body':
            lo=min(p.z for p in P); u=SIM[f]-SIM[TOSS]; hz=fly(u)[1]; target=hz-.28*ss(T1*.75,T1,u); w=ss(0,9,u); base=-.05-min(fz.values())
            dz=(target-lo)*w+(L.z*0+base+hz)*(1-w)
        if md!='none': L.z+=dz
        NEW[an][f]=L; hb='Head' if A is RA else 'spine.011'; MOUTH[an][f]=(A.matrix_world@A.pose.bones[hb].tail)+Vector((0,0,dz))
        c=Vector(((min(p.x for p in P)+max(p.x for p in P))/2,(min(p.y for p in P)+max(p.y for p in P))/2,0)); bodypos[(an,f)]=Vector((c.x,c.y,0))
        for k,z in fz.items():
            on=z+dz<.07 and md!='none' and abs(L.y)<50; key_=(an,k)
            if on and not down.get(key_,True) and md!='body' and f not in(C1+1,C2+1,C3+1,C4+1,C5+1):
                ix=IDX[an][k]; q=sum((P[i] for i in ix),Vector())/len(ix)
                if not any(s[1]==an and ((s[2]==k and f-s[0]<9) or f-s[0]<(9 if A is RA else 4)) for s in STEPS): STEPS.append((f,an,k,q.x,q.y))
            down[key_]=on
print('BUOC',len(STEPS),[(s[0],s[1][0],s[2]) for s in STEPS])
for A in(RA,MA):
    an=A.name; act=A.animation_data.action
    cur=[None]*3
    for fc in (act.fcurves if hasattr(act,'fcurves') else []):
        if fc.data_path=='location': cur[fc.array_index]=fc
    # làm mượt nhẹ độ cao trong từng cảnh quay để không rung
    cut=(C1,C2,C3,C4,C5,TOSS,fL)
    for f in range(1,END+1):
        s=[g for g in range(f-1,f+2) if 1<=g<=END and not any(min(f,g)<=c<max(f,g) for c in cut)]; z=sum(NEW[an][g].z for g in s)/len(s)
        cur[2].keyframe_points[f-1].co=(f,z)
    cur[2].update()
import json
json.dump({'steps':STEPS,'hit':HIT,'toss':TOSS,'land':fL,'land2':fL2,'slam':SLAM,'cuts':[C1,C2,C3,C4,C5],'end':END,'bites':[C3+int(10.5/.72),C3+int(31.5/.72)]},open(S+'/moc.json','w'))
# ---------- bụi tuyết mềm + mảnh tuyết
PUFF=bpy.data.materials.new('puff'); PUFF.use_nodes=True; n=PUFF.node_tree.nodes; l=PUFF.node_tree.links; n.clear()
ou=n.new('ShaderNodeOutputMaterial'); ms=n.new('ShaderNodeMixShader'); tr=n.new('ShaderNodeBsdfTransparent'); ad=n.new('ShaderNodeAddShader'); df=n.new('ShaderNodeBsdfDiffuse'); em=n.new('ShaderNodeEmission'); df.inputs[0].default_value=(.8,.82,.9,1); em.inputs[0].default_value=(.95,.72,.62,1); em.inputs[1].default_value=.28
lw=n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; inv=n.new('ShaderNodeMath'); inv.operation='SUBTRACT'; inv.inputs[0].default_value=1; l.new(lw.outputs['Facing'],inv.inputs[1]); pw=n.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=1.7; l.new(inv.outputs[0],pw.inputs[0])
tc=n.new('ShaderNodeTexCoord'); oi=n.new('ShaderNodeObjectInfo'); va=n.new('ShaderNodeVectorMath'); sc3=n.new('ShaderNodeVectorMath'); sc3.operation='SCALE'; sc3.inputs[0].default_value=(37,17,53); l.new(oi.outputs['Random'],sc3.inputs['Scale']); l.new(tc.outputs['Object'],va.inputs[0]); l.new(sc3.outputs[0],va.inputs[1]); nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.5; nz.inputs['Detail'].default_value=4; l.new(va.outputs[0],nz.inputs['Vector']); nr=n.new('ShaderNodeMapRange'); nr.inputs[1].default_value=.32; nr.inputs[2].default_value=.68; l.new(nz.outputs[0],nr.inputs[0])
m1=n.new('ShaderNodeMath'); m1.operation='MULTIPLY'; l.new(pw.outputs[0],m1.inputs[0]); l.new(nr.outputs[0],m1.inputs[1]); m2=n.new('ShaderNodeMath'); m2.operation='MULTIPLY'; l.new(m1.outputs[0],m2.inputs[0]); l.new(oi.outputs['Alpha'],m2.inputs[1])
l.new(df.outputs[0],ad.inputs[0]); l.new(em.outputs[0],ad.inputs[1]); l.new(m2.outputs[0],ms.inputs[0]); l.new(tr.outputs[0],ms.inputs[1]); l.new(ad.outputs[0],ms.inputs[2]); l.new(ms.outputs[0],ou.inputs[0]); PUFF.surface_render_method='DITHERED'
pm=ico('puff',PUFF,3,.06,5); pm.polygons.foreach_set('use_smooth',[True]*len(pm.polygons))
chunks=[ico(f'ch{i}',SNOW,1,.25,20+i) for i in range(3)]
def frames(t0,L): 
    f=t0
    while f<len(SIM)-1 and SIM[f]-SIM[t0]<L: yield f,SIM[f]-SIM[t0]; f+=1
def puff(t0,p,v,r,L,al,grow=2.6,rise=.2):
    o=link(bpy.data.objects.new('puff',pm)); o.visible_shadow=False; o.rotation_euler=(random.random()*6,random.random()*6,random.random()*6); p=Vector(p); v=Vector(v); last=t0
    if t0>1: key(o,'scale',t0-1,(0,)*3)
    for f,q in frames(t0,L):
        t=q/30; u=q/L; d=v*(1-math.exp(-2.6*t))/2.6+Vector((-.7*t,0,rise*t)); c=p+d; k=r*(1+(grow-1)*(1-math.exp(-3.2*u)))*min(1,.45+q*.2); c.z=max(c.z,k*.12)
        key(o,'location',f,c); key(o,'scale',f,(k*1.15,k*1.15,k*.85)); key(o,'color',f,(1,1,1,al*min(1,q/2+.3)*(1-u)**1.4)); last=f
    key(o,'scale',last+1,(0,)*3)
def chunk(t0,p,v,r,L):
    o=link(bpy.data.objects.new('b',random.choice(chunks))); o.rotation_mode='XYZ'; p=Vector(p); v=Vector(v); w=Vector([random.uniform(-9,9) for _ in range(3)]); last=t0; z0=p.z
    if t0>1: key(o,'scale',t0-1,(0,)*3)
    for f,q in frames(t0,L):
        t=q/30; dr=.5; e=(1-math.exp(-dr*t))/dr; c=Vector((p.x+v.x*e,p.y+v.y*e,p.z+v.z*t-4.9*t*t)); gd=c.z<=0; c.z=max(c.z,-.02)
        if gd and v.z*t-4.9*t*t<0 and t>.05: key(o,'location',f,c); last=f; break
        key(o,'location',f,c); key(o,'rotation_euler',f,w*t); key(o,'scale',f,(r,)*3); last=f
    key(o,'scale',last+3,(r*.6,)*3); key(o,'scale',last+12,(0,)*3)
def burst(t0,p,n,sp,up,size,puffs,pr,dirx=0,al=.55,L=34,rad=.4):
    for i in range(n):
        a=random.random()*2*math.pi; s=sp*random.uniform(.25,1); q=Vector(p)+Vector((random.uniform(-rad,rad),random.uniform(-rad,rad),0)); chunk(t0,q,(math.cos(a)*s+dirx*random.random(),math.sin(a)*s,up*random.uniform(.25,1)),size*random.uniform(.25,1)**1.5,60)
    for i in range(puffs):
        a=random.random()*2*math.pi; s=sp*random.uniform(.4,1.1); puff(t0+random.choice((0,0,1,2)),Vector(p)+Vector((math.cos(a)*rad,math.sin(a)*rad,.1)),(math.cos(a)*s+dirx*random.random(),math.sin(a)*s,up*.30*random.random()),pr*random.uniform(.6,1.2),L*random.uniform(.8,1.4),al)
# dấu chân: lõm sẫm + gờ tuyết
PRT=mat('dau',(.62,.68,.82),.7)
def printmesh(rx,ry,name):
    V=[];F=[];n_=12
    for r_,z in((1.35,-.03),(1.08,.075),(.85,.02),(.0,.015)): V+=[(rx*r_*math.cos(k*2*math.pi/n_)*random.uniform(.92,1.08),ry*r_*math.sin(k*2*math.pi/n_)*random.uniform(.92,1.08),z) for k in range(n_)]
    for q in range(3): F+=[(q*n_+k,q*n_+(k+1)%n_,(q+1)*n_+(k+1)%n_,(q+1)*n_+k) for k in range(n_)]
    me=mesh(name,V,F,SNOW); me.materials.append(PRT)
    for i,p in enumerate(me.polygons): p.material_index=1 if i>=2*n_ else 0
    return me
PR=printmesh(.62,.5,'pr'); PMM=printmesh(.45,.42,'pmm'); FURR=printmesh(.42,.75,'fur')
def mark(f,me,x,y,k=1,rot=0,until=None):
    o=link(bpy.data.objects.new('dau',me)); o.location=(x,y,gz(x,y)+.01); o.rotation_euler=(0,0,rot); o.scale=(k,)*3
    if f>1: key(o,'scale',f-1,(0,)*3)
    key(o,'scale',f,(k,)*3)
    if until: key(o,'scale',until,(k,)*3); key(o,'scale',until+1,(0,)*3)
shot=lambda f: next((c for c in(C1,C2,C3,C4,C5) if f<=c),None)
for f,an,k,x,y in STEPS:
    rx=an==RA.name; fight=f>C3; mark(f,PR if rx else PMM,x,y,random.uniform(.92,1.08),random.uniform(-.2,.2),shot(f) if f<=C2 else None)
    burst(f,(x,y,.05),(9 if rx else 7) if not fight else 5,2.3,2.9,.11,4 if not fight else 2,.34 if rx else .28,dirx=(-1.2 if rx else 1.2),al=.5,L=30)
# va chạm: sóng tuyết toả tròn sát đất + bung ở điểm húc
def ring(t0,c,n,sp,r,al,L):
    for i in range(n): a=i/n*2*math.pi+random.uniform(-.1,.1); puff(t0,Vector(c)+Vector((math.cos(a)*.8,math.sin(a)*.8,.15)),(math.cos(a)*sp,math.sin(a)*sp,.3),r*random.uniform(.8,1.25),L*random.uniform(.85,1.2),al,grow=3.2)
burst(HIT,(0,-.2,2.7),110,6.5,5,.11,14,.55,al=.5,L=40,rad=.7); ring(HIT,(0,0,0),22,8,.5,.55,46)
for j in range(7):     # chân cày tuyết khi bị đẩy lùi
    burst(HIT+3+j*3,(-4.3-j*.22,(-1)**j*1.1,.05),3,1.6,2.2,.1,2,.4,dirx=1.5,al=.45); burst(HIT+3+j*3,(4.2+j*.16,(-1)**j*.8,.05),3,1.6,2.2,.1,2,.36,dirx=-1.5,al=.45)
for q in(10.5,31.5): f=C3+int(q/.72); burst(f,(1.2,-.7,3.9),16,3.2,2.4,.07,5,.3,al=.4); burst(f+2,(3.6,0,.05),10,3,3,.11,5,.4); burst(f-3,(-3.6,-1,.05),10,3,3,.11,5,.4)
burst(TOSS,(-1.2,0,1.2),70,4,7.5,.12,10,.5,dirx=-4,al=.5,L=36); burst(TOSS-4,(-.5,0,.1),30,3,5,.12,8,.45,dirx=-3)
bl=bodypos[(RA.name,fL)]; bl2=bodypos[(RA.name,fL2)]
for dx in(-4,-2.4,-.8,.8,2.4,4): burst(fL,(bl.x+dx,bl.y-.5,.1),34,5.0,7.6,.2,8,.8,dirx=-3.2,al=.85,L=56,rad=1.1)
ring(fL,(bl.x,bl.y,0),30,9.5,.75,.8,56); burst(fL2,(bl2.x,bl2.y,.1),40,3.2,3.4,.13,14,.6,dirx=-1.8,al=.5,L=40,rad=2)
for f in range(fL,min(fL+60,C5),2):
    b=bodypos[(RA.name,f)]; b0=bodypos[(RA.name,f-2)]
    if fly(SIM[f]-SIM[TOSS])[1]<.12 and (b-b0).length>.05: [mark(f,FURR,b.x+random.uniform(-2,2),b.y+random.uniform(-1.3,1.3),random.uniform(.6,1.2),random.random()*3) for _ in range(3)]; burst(f,(b.x-2.3,b.y,.1),5,2.4,2.4,.13,2,.45,dirx=-2,al=.5,rad=1.4)
sx=MX-2.9*0-1.1
for y in(-.75,.75): burst(SLAM,(sx,y,.05),36,4.2,5.2,.13,7,.5,al=.6,L=44); mark(SLAM,PMM,sx,y,1.5)
ring(SLAM,(sx,0,0),24,8,.5,.6,50)
# hơi thở
for A in(RA,MA):
    for f in range(5,END-3,3):
        roar=(A is RA and(26<=f<=C1 or HIT-14<f<HIT+20 or f>fL2+8)) or (A is MA and(C1+16<=f<=C2 or f>=SLAM+4))
        if roar:
            p=MOUTH[A.name][f]
            if abs(p.y)<50: s=1 if A is RA else -1; puff(f,p+Vector((s*.2,0,-.3)),(s*random.uniform(3,6),random.uniform(-.7,.7),random.uniform(-.2,.6)),.16,20,.34,grow=3.6,rise=.5)
# tuyết là là mặt đất
for i in range(46):
    f0=random.randint(-60,END-20); f0=max(1,f0); puff(f0,(random.uniform(-16,14),random.uniform(-7,16),.1),(random.uniform(-9,-5),random.uniform(-.5,.5),0),random.uniform(.5,1),random.uniform(60,110),.16,grow=2.4,rise=.05)
fl=ico('fl',FLAKE,1)
for q in range(3):
    V=[];F=[]
    for i in range(4600):
        c=Vector((random.uniform(-55,55),random.uniform(-38,38),random.uniform(-2,46))); r=random.uniform(.012,.04); b=len(V); V+=[c+Vector(d)*r for d in((1,0,0),(0,1,0),(-1,0,0),(0,-1,0),(0,0,1),(0,0,-1))]; F+=[(b+a,b+(a+1)%4,b+4) for a in range(4)]+[(b+(a+1)%4,b+a,b+5) for a in range(4)]
    o=link(bpy.data.objects.new('snowfall',mesh('sf',V,F,FLAKE)))
    for f in range(1,END+1,1): t=SIM[f]/30; key(o,'location',f,(-(3+q*1.6)*t+15+.4*math.sin(t*1.3+q),.35*math.sin(t*1.1+q*2),-(1.5+q*.5)*t))
# ---------- máy quay (rung theo sóng va, có trễ và tắt dần)
cd=bpy.data.cameras.new('cam'); cam=link(bpy.data.objects.new('cam',cd)); sc.camera=cam; cam.rotation_mode='QUATERNION'; cd.clip_end=900; cd.clip_start=1.2; cd.sensor_fit='VERTICAL'; cd.sensor_height=36; cd.dof.use_dof=True; cd.dof.aperture_fstop=1.1
lp=lambda a,b,t: Vector(a).lerp(Vector(b),t)
REX_END=bodypos[(RA.name,END)]
imp=[(HIT,.55,8),(TOSS,.38,6),(fL,.75,9),(fL2,.28,6),(SLAM,.6,9)]+[(s[0],.10 if s[1]==RA.name else .085,4) for s in STEPS if s[0]<=HIT]+[(C3+int(q/.72),.22,5) for q in(10.5,31.5)]
for f in range(1,END+1):
    fo=None
    if f<=C1: t=f/C1; rx=-24+f*VR; pos=lp((rx+16.5,-5.4,.9),(rx+9.6,-2.9,1.2),ss(-.2,1.1,t)); tg=Vector((rx+3.8,0,4.1)); ln=30
    elif f<=C2: t=(f-C1)/(C2-C1); mx=22-(f-C1)*VM; pos=lp((mx-16,-5.4,.9),(mx-11,-3.8,1.0),t); tg=Vector((mx-2,0,3.9)); ln=31
    elif f<=C3: t=(f-C2)/(C3-C2); pos=lp((-21,-10,3.4),(-9.0,-11.5,1.5),ss(0,.5,t))+Vector((1.6,.8,.2))*ss(.45,1,t); tg=lp((-2,0,3.0),(.2,0,3.8),ss(0,.55,t)); ln=30+3*ss(.45,1,t)
    elif f<=C4: t=(f-C3)/(C4-C3); a=-2.25+t*1.0; pos=Vector((math.cos(a)*12.8,math.sin(a)*12.8,1.2+t*1.2)); tg=Vector((.2,0,3.9)); ln=31
    elif f<=C5:
        b=bodypos[(RA.name,f)]; k=ss(TOSS+2,fL,f); pos=lp((8.6,-12.0,1.2),(-1.5,-15.0,1.3),ss(TOSS-4,fL+10,f)); z=fly(max(0,SIM[f]-SIM[TOSS]))[1] if f>TOSS else 0; tg=lp((-.4,0,3.9),(b.x*.93,0,2.5+z*.6),k); ln=30+11*ss(TOSS+14,fL,f); fo=(b-pos).length
    else:
        t=(f-C5)/(END-C5); pos=Vector((REX_END.x-12.5,REX_END.y-8.2,4.3)).lerp(Vector((REX_END.x-10.5,REX_END.y-7.6,3.5)),ss(0,1,t)); tg=Vector((MX-3,0,3.0)); ln=46+7*t
    amp=.018+sum(a*math.exp(-(f-g-1)/d) for g,a,d in imp if f>g)
    j=Vector([noise.noise(Vector((f*.62,i*9.1,2))) for i in range(3)])*amp; pos=pos+j; pos.z=max(pos.z,.6); key(cam,'location',f,pos)
    key(cam,'rotation_quaternion',f,(tg+j*.6-pos).to_track_quat('-Z','Y')@Quaternion((0,0,1),j.x*.12)); key(cd,'lens',f,(ln,)); key(cd,'dof.focus_distance',f,(fo or (Vector((tg.x,tg.y,tg.z))-pos).length,))
flush()
# ---------- xuất hình
R=sc.render; R.engine='BLENDER_EEVEE_NEXT'; E=sc.eevee; E.taa_render_samples=32; E.use_shadows=True; E.use_raytracing=False
R.resolution_x=1080; R.resolution_y=1920; R.use_motion_blur=True; R.motion_blur_shutter=.42; R.image_settings.file_format='PNG'; R.image_settings.compression=15
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.3; R.use_persistent_data=True
sc.use_nodes=True; t=sc.node_tree; t.nodes.clear(); rl=t.nodes.new('CompositorNodeRLayers'); gl=t.nodes.new('CompositorNodeGlare'); co=t.nodes.new('CompositorNodeComposite'); gl.glare_type='BLOOM'
for k,v in(('Threshold',1.1),('Strength',.35),('Size',.6)):
    if k in gl.inputs: gl.inputs[k].default_value=v
t.links.new(rl.outputs[0],gl.inputs[0]); t.links.new(gl.outputs[0],co.inputs[0])
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=S+'/tran_dau_v2.blend',compress=True); print('OBJ',len(bpy.data.objects))
