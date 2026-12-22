import bpy,sys,math,cv2,json; from human import *; from mathutils import Vector; from mathutils.bvhtree import BVHTree
def n1(a): a=np.array(a,float); return a/np.linalg.norm(a)
def aim(a,b):
    a,b=n1(a),n1(b); ax=np.cross(a,b); s=np.linalg.norm(ax); return np.eye(3) if s<1e-6 else rot(ax/s,math.degrees(math.atan2(s,a@b)))
def lerpv(a,b,t): return np.array(a,float)*(1-t)+np.array(b,float)*t
EDGE=-1.35; TABLE=3.28
# a hand: pL/pR = where the palm faces (x, up, forward), hL/hR = flexion of the wrist, fL/fR = finger shape
FING={'rest':((10,20,8),(14,25,11),(18,29,13),(21,31,14),(2,6,10)),'open':((2,8,4),(7,14,7),(13,20,9),(18,26,12),(-4,4,4)),'cup':((22,30,14),(26,34,16),(30,37,17),(33,38,18),(8,10,14)),'pinch':((30,30,14),(33,40,18),(38,48,22),(42,52,24),(14,16,22))}
SPREAD={'rest':(4,0,-4,-9),'open':(5,0,-5,-11),'cup':(2,0,-2,-5),'pinch':(1,0,-2,-4)}
IDLE=dict(uL=(.20,-1,-.05),lL=(-.36,-.10,.93),pL=(-.12,-1,.10),hL=16,fL='rest',uR=(-.22,-1,-.02),lR=(.30,-.10,.95),pR=(.16,-1,.10),hR=15,fR='rest',yaw=1,pitch=5,tilt=2.5,gx=0,gy=-.05,lean=0,blink=0,wink=0,smile=.85,clasp=0)
def P(**k): d=dict(IDLE); d.update(k); return d
POSES={'idle':P(clasp=1),'blink':P(clasp=1,blink=1),'smile':P(clasp=1,smile=1.12,tilt=5,pitch=6),'wink':P(clasp=1,smile=1.15,tilt=7,pitch=8,yaw=3,gy=-.10,wink=1),
 'pointL':P(uL=(.34,-.92,.22),lL=(.47,.18,.86),pL=(-.35,.85,.45),hL=-8,fL='open',yaw=26,pitch=5,tilt=-3,gx=.32,gy=-.12,lean=3),'pointR':P(uR=(-.34,-.92,.22),lR=(-.47,.18,.86),pR=(.35,.85,.45),hR=-8,fR='open',yaw=-26,pitch=5,tilt=3,gx=-.32,gy=-.12,lean=-3),
 'me':P(uR=(-.30,-.95,.12),lR=(.02,.16,.98),pR=(.45,.85,.10),hR=-6,fR='open',pitch=9,tilt=4,gy=-.20,smile=1.0),
 'dealL':P(uL=(.40,-.88,.24),lL=(.52,.06,.84),pL=(-.45,-.85,.1),hL=10,fL='pinch',yaw=14,pitch=10,gx=.2,gy=-.25),'dealR':P(uR=(-.40,-.88,.24),lR=(-.52,.06,.84),pR=(.45,-.85,.1),hR=10,fR='pinch',yaw=-14,pitch=10,gx=-.2,gy=-.25),
 'shufA':P(uL=(.24,-.96,.10),lL=(-.33,-.12,.92),pL=(-.85,-.55,-.1),hL=8,fL='cup',uR=(-.24,-.96,.10),lR=(.33,-.12,.92),pR=(.85,-.55,-.1),hR=8,fR='cup',pitch=10,yaw=-2,gy=-.32,smile=.95),'shufB':P(uL=(.30,-.94,.08),lL=(-.20,-.06,.95),pL=(-.75,-.65,-.1),hL=12,fL='cup',uR=(-.30,-.94,.08),lR=(.20,-.06,.95),pR=(.75,-.65,-.1),hR=12,fR='cup',pitch=10,yaw=3,gy=-.32,smile=.95)}
def fshape(n): return (np.array(FING[n],float),np.array(SPREAD[n],float)) if isinstance(n,str) else n
def mixp(a,b,t): return {k:b[k] if k in ('clasp','mix') else ((lambda x,y:(x[0]*(1-t)+y[0]*t,x[1]*(1-t)+y[1]*t))(fshape(a[k]),fshape(b[k])) if k in('fL','fR') else tuple(lerpv(a[k],b[k],t)) if isinstance(a[k],tuple) else a[k]*(1-t)+b[k]*t) for k in a if k!='mix'}
def between(n,a,b,t): POSES[n]=dict(mixp(POSES[a],POSES[b],t),mix=(a,b,t),clasp=0)
for n in ('pointL','pointR','dealL','dealR','me'): between(n+'_1','idle',n,.35); between(n+'_2','idle',n,.72)
between('shufM','shufA','shufB',.5); between('shuf_1','idle','shufA',.5); between('wink_1','idle','wink',.6); POSES['wink_1']['wink']=.55
for n in ('pointL','pointR','me'): POSES[n+'_b']=dict(POSES[n],blink=1)
REST=V.copy(); rc=C(REST)
bodyF=[i for i in range(len(F)) if G[i]=='body']; bv=np.array(sorted({i for k in bodyF for i in F[k]}))
wg=lambda bs: sum(WM[:,order.index(b)] for b in bs)
handW=wg([b for b in order if b.startswith(('wrist','finger','metacarpal'))]); armW=wg([b for b in order if b.startswith(('upperarm','lowerarm'))])
eyeC={s:rc[gv(f'helper-{s}-eye')].mean(0) for s in 'lr'}; eyeR=float(np.ptp(rc[gv('helper-l-eye')][:,0])/2)
J=lambda b,e='head': jpos(B[b][e],REST)
import human as H; from scipy.sparse import csr_matrix
_ii=[a for a in H._nb for _ in H._nb[a]]; _jj=[b for a in H._nb for b in H._nb[a]]; _vv=[1/len(H._nb[a]) for a in H._nb for _ in H._nb[a]]; SMX=csr_matrix((_vv,(_ii,_jj)),(len(V),len(V)))
_el=np.zeros(len(V))
for _s in 'LR':
    _u=wg(['upperarm01.'+_s,'upperarm02.'+_s]); _lo=wg(['lowerarm01.'+_s,'lowerarm02.'+_s]); _el=np.maximum(_el,np.clip(4*_u*_lo*1.6,0,1))
    _e=J('lowerarm01.'+_s); _el=np.maximum(_el,np.clip((.62-np.linalg.norm(REST-_e,axis=1))/.25,0,1)*(armW>.5))
_el[[i for i in range(len(V)) if i not in H._nb]]=0
def relax(q):   # the elbow keeps a soft bend instead of a hard crease
    for _ in range(9): q=q+.6*_el[:,None]*(SMX@q-q)
    return q
HAND={}
for _s in 'LR':
    _W=J('wrist.'+_s); _K=[J(f'finger{f}-1.{_s}') for f in range(2,6)]; _h=n1(np.mean(_K,0)-_W); _l=_K[0]-_K[3]; _l=n1(_l-_h*(_l@_h)); _n=np.cross(_h,_l); _tip=np.mean([J(f'finger{f}-3.{_s}','tail')-J(f'finger{f}-1.{_s}') for f in range(3,6)],0); _n=_n*np.sign(_tip@_n); HAND[_s]=(_h,_l,_n)
def hand_local(s,flex,shape):   # rotations inside the hand, given in the rest pose
    hh,l,n=HAND[s]; ang,spr=fshape(shape); LQ={}; fore=n1(J('wrist.'+s)-J('lowerarm01.'+s)); LQ['wrist.'+s]=rot(np.cross(hh,n),flex)@aim(hh,fore)
    for f in range(2,6):
        S=[n1(J(f'finger{f}-{q}.{s}','tail')-J(f'finger{f}-{q}.{s}')) for q in (1,2,3)]; e=[math.degrees(math.atan2(x@n,x@hh)) for x in S]; phi=math.degrees(math.atan2(S[0]@l,S[0]@hh)); t=ang[f-2]; dl=(t[0]-e[0],t[1]-(e[1]-e[0]),t[2]-(e[2]-e[1]))
        for q in (1,2,3): LQ[f'finger{f}-{q}.{s}']=rot(np.cross(hh,n),dl[q-1])@(rot(np.cross(hh,l),spr[f-2]-phi) if q==1 else np.eye(3))
    t=ang[4]; T=n1(J(f'finger1-3.{s}','tail')-J(f'finger1-1.{s}')); LQ['finger1-1.'+s]=rot(np.cross(T,n1(hh*.8+n*.5)),14+t[0]); cx=np.cross(T,n1(hh-l*.6+n*.2)); LQ['finger1-2.'+s]=rot(cx,t[1]); LQ['finger1-3.'+s]=rot(cx,t[2]); return LQ
EZ=eyeC['l'][2]
def hairline(y): return np.interp(y,[-1.40,-1.14,-1.00,-.86,-.72,-.58,-.42,-.28,-.10,.10,.40],[EZ+.72,EZ+.67,EZ+.57,EZ+.38,EZ+.08,EZ-.10,EZ+.06,EZ+.10,EZ-.20,EZ-.48,EZ-.62])
from scipy.spatial.transform import Rotation as Ro, Slerp
CL=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'clasp.json'))) if __import__('os').path.exists(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'clasp.json')) else None
CLASP_AT=np.array([0,2.14,3.12]); CLASP_TILT=-20
def clasp(PR,LQ):   # fingers interlaced on the table; the wrists are found by clasp.py, the arms follow them
    g,fw,dl,toe,m,pi,de,sp,tl,tr,sl=CL; t=math.radians(toe); Tm=rot((1,0,0),-CLASP_TILT)
    for s,k in (('L',1),('R',-1)):
        H=Tm@np.array([-k*math.sin(t),0,math.cos(t)]); N=Tm@np.array([-k*math.cos(t),0,-math.sin(t)]); W=CLASP_AT+Tm@np.array([k*g,k*dl/2,-fw]); hh,l,n=HAND[s]
        Cl=rot((0,0,1),(-4 if s=='L' else 4)); PR['clavicle.'+s]=Cl; cj=J('clavicle.'+s); A=Cl@(J('upperarm01.'+s)-cj)+cj; a_=J('lowerarm01.'+s)-J('upperarm01.'+s); b_=J('wrist.'+s)-J('lowerarm01.'+s); la,lb=np.linalg.norm(a_),np.linalg.norm(b_)
        D=W-A; ds=min(np.linalg.norm(D),(la+lb)*.995); D=n1(D); ca=(la*la+ds*ds-lb*lb)/(2*la*ds); hint=np.array([k*.62,-1,-.35]); hint=n1(hint-D*(hint@D)); E=A+D*la*ca+hint*la*math.sqrt(max(0,1-ca*ca)); u=n1(E-A); f=n1(W-E)
        U=aim(a_,u); PR['upperarm01.'+s]=U@np.linalg.inv(Cl); L=aim(U@b_,f); PR['lowerarm01.'+s]=L; Rw=np.stack([H,np.cross(H,N),N],1)@np.stack([hh,np.cross(hh,n),n],1).T
        n0=L@U@(aim(hh,n1(b_))@n); n0=n1(n0-f*(n0@f)); w=n1(N-f*(N@f)); roll=math.degrees(math.atan2(np.cross(n0,w)@f,n0@w)); Rl=rot(f,roll*.6); PR['lowerarm02.'+s]=Rl
        ang=np.vstack([np.tile([m,pi,de],(4,1))+np.outer([-1.5,-.5,.5,1.5],[1.5,1.5,0]),[tl if s=='L' else tr,8,12]]); LQ.update(hand_local(s,0,(ang,np.array([sp*1.5+sl,sp*.5,-sp*.5,-sp*1.5-sl])))); LQ['wrist.'+s]=np.eye(3); PR['wrist.'+s]=Rw@np.linalg.inv(Rl@L@U)
def rots(pn):
    q=POSES[pn]
    if 'mix' in q:
        (A,B_,t)=q['mix']; a,b=rots(A),rots(B_); o=[]
        for x,y in zip(a,b): o.append({k:Slerp([0,1],Ro.from_matrix(np.stack([x.get(k,np.eye(3)),y.get(k,np.eye(3))])))(t).as_matrix() for k in {**x,**y}})
        return o[0],o[1]
    p=q
    PR={}; LQ={}
    PR['spine03']=rot((0,1,0),p['lean']); hy=rot((0,1,0),p['yaw']*.62)@rot((1,0,0),p['pitch'])@rot((0,0,1),p['tilt']); PR['neck01']=rot((0,1,0),p['yaw']*.38); PR['head']=hy
    for s in 'LR':
        a=J('upperarm01.'+s);b=J('lowerarm01.'+s);c=J('wrist.'+s); U=aim(b-a,p['u'+s]); PR['clavicle.'+s]=rot((0,0,1),(-4 if s=='L' else 4)); PR['upperarm01.'+s]=U@np.linalg.inv(PR['clavicle.'+s]); L=aim(U@(c-b),p['l'+s]); PR['lowerarm01.'+s]=L
        d=n1(p['l'+s]); hh,l,n=HAND[s]; fore=n1(J('wrist.'+s)-J('lowerarm01.'+s)); n0=L@U@(aim(hh,fore)@n); n0=n1(n0-d*(n0@d)); w=np.array(p['p'+s],float); w=n1(w-d*(w@d)); roll=math.degrees(math.atan2(np.cross(n0,w)@d,n0@w)); PR['lowerarm02.'+s]=rot(d,roll*.55); PR['wrist.'+s]=rot(d,roll*.45); LQ.update(hand_local(s,p['h'+s],p['f'+s]))
    if p.get('clasp') and CL: clasp(PR,LQ)
    return PR,LQ
def build(pn,out,W_=480,H_=480,spp=40):
    p=POSES[pn]; bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; rng=np.random.default_rng(11)
    v=REST+EX['mouth-corner-puller']*p['smile']*.55+EX['mouth-part-later']*0+(EX['eye-left-slit']+EX['eye-right-slit'])*(.10+.12*p['smile'])
    v=v+(EX['eyebrows-left-down']+EX['eyebrows-right-down'])*.35+(EX['eyebrows-left-inner-up']+EX['eyebrows-right-inner-up'])*.12
    if p['wink']:
        w=p['wink']; sd=np.clip(.5-REST[:,0]/.30,0,1)[:,None]      # 1 on her right side (the winking one), 0 on the other
        v=v+w*(EX['eye-right-closure']*.93+EX['eye-right-slit']*.35+EX['eyebrows-right-down']*.75+EX['nose-right-elevation']*.35+EX['mouth-corner-puller']*.42*sd+EX['mouth-elevation']*.18*sd+EX['eyebrows-left-up']*.22)
    if p['blink']: v=v+(EX['eye-left-closure']+EX['eye-right-closure'])*.98
    PR,LQ=rots(pn)
    pv,RR,TT=pose(v,PR,LQ); pv=relax(pv); pb=C(pv); M=np.array([[1,0,0],[0,0,-1],[0,1,0]],float); HR=M@RR['head']@M.T; HT=M@TT['head']; toH=lambda q: q@HR.T+HT
    def mesh(name,fi,vv,smooth=True,sub=2):
        fs=[F[i] for i in fi]; ids=sorted({i for f in fs for i in f}); m={i:k for k,i in enumerate(ids)}; me=bpy.data.meshes.new(name); me.from_pydata(vv[ids].tolist(),[],[[m[i] for i in f] for f in fs])
        u=me.uv_layers.new(); u.data.foreach_set('uv',[c for i in fi for q in FT[i] for c in VT[q]]); ar=me.attributes.new('armw','FLOAT','POINT'); ar.data.foreach_set('value',(np.clip(armW+handW,0,1)[ids]*(1 if name in ('body','shirt') else 0)).astype(np.float32)); sq=me.attributes.new('scalp','FLOAT','POINT'); sq.data.foreach_set('value',np.clip((rc[ids][:,2]-hairline(rc[ids][:,1])-.02)/.12,0,1).astype(np.float32)*(rc[ids][:,2]>ez0-.75)); at=me.attributes.new('rest','FLOAT_VECTOR','POINT'); at.data.foreach_set('vector',rc[ids].ravel()); me.polygons.foreach_set('use_smooth',[True]*len(fs)); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o)
        if sub: q=o.modifiers.new('s','SUBSURF'); q.render_levels=sub; q.levels=sub
        return o
    def mat(n): m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; return m,t.nodes,t.links,t.nodes['Principled BSDF']
    # helper to write shader maths shortly
    def node(ns,ln,op,*a):
        n=ns.new('ShaderNodeMath'); n.operation=op
        for i,x in enumerate(a):
            if hasattr(x,'links') or hasattr(x,'is_linked'): ln.new(x,n.inputs[i])
            else: n.inputs[i].default_value=x
        return n.outputs[0]
    def mixc(ns,ln,f,a,b):
        n=ns.new('ShaderNodeMix'); n.data_type='RGBA'
        for i,x in ((0,f),(6,a),(7,b)):
            if hasattr(x,'is_linked'): ln.new(x,n.inputs[i])
            else: n.inputs[i].default_value=x
        return n.outputs[2]
    def rest(ns,ln): a=ns.new('ShaderNodeAttribute'); a.attribute_name='rest'; s=ns.new('ShaderNodeSeparateXYZ'); ln.new(a.outputs['Vector'],s.inputs[0]); return a.outputs['Vector'],s.outputs[0],s.outputs[1],s.outputs[2]
    def spot(ns,ln,vec,c,r):   # soft ball mask around a point of the rest pose
        d=ns.new('ShaderNodeVectorMath'); d.operation='DISTANCE'; ln.new(vec,d.inputs[0]); d.inputs[1].default_value=tuple(c); m=ns.new('ShaderNodeMapRange'); m.interpolation_type='SMOOTHSTEP'; ln.new(d.outputs['Value'],m.inputs[0]); m.inputs[1].default_value=r; m.inputs[2].default_value=0; return m.outputs[0]
    ez0=eyeC['l'][2]
    # ---- skin ----
    m,ns,ln,b=mat('skin'); vec,rx,ry,rz=rest(ns,ln); uv=ns.new('ShaderNodeUVMap')
    def mask(f):
        t=ns.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(D+'textures/'+f); t.image.colorspace_settings.name='Non-Color'; ln.new(uv.outputs[0],t.inputs[0]); return t.outputs['Color']
    nz=ns.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=3.2; nz.inputs['Detail'].default_value=6; ln.new(vec,nz.inputs['Vector'])
    col=mixc(ns,ln,nz.outputs['Fac'],(.50,.235,.135,1),(.63,.335,.215,1))
    for s in 'lr':
        e=eyeC[s]; sx=1 if s=='l' else -1
        col=mixc(ns,ln,node(ns,ln,'MULTIPLY',spot(ns,ln,vec,(e[0]+sx*.17,e[1]+.05,e[2]-.46),.38),.42),col,(.66,.17,.11,1))      # blush
        col=mixc(ns,ln,node(ns,ln,'MULTIPLY',spot(ns,ln,vec,(e[0]+sx*.03,e[1]-.10,e[2]+.12),.22),.72),col,(.13,.050,.034,1))    # eye shadow
    col=mixc(ns,ln,node(ns,ln,'MULTIPLY',spot(ns,ln,vec,(0,-1.45,eyeC['l'][2]-.42),.22),.22),col,(.80,.32,.24,1))
    lip=mask('mpfb_lips.jpg'); col=mixc(ns,ln,node(ns,ln,'MULTIPLY',lip,.90),col,(.30,.018,.050,1)); 
    # soft contour under the cheekbones and along the nose, light on the high points
    for s in 'lr':
        sx=1 if s=='l' else -1; e=eyeC[s]
        col=mixc(ns,ln,node(ns,ln,'MULTIPLY',spot(ns,ln,vec,(sx*.62,-.80,ez0-.62),.30),.34),col,(.36,.15,.085,1))
        col=mixc(ns,ln,node(ns,ln,'MULTIPLY',spot(ns,ln,vec,(sx*.46,-1.10,ez0-.27),.17),.30),col,(.80,.52,.38,1))
    fg=mask('mpfb_fingernails.jpg'); col=mixc(ns,ln,node(ns,ln,'MULTIPLY',fg,.95),col,(.30,.012,.02,1))
    sa=ns.new('ShaderNodeAttribute'); sa.attribute_name='scalp'; col=mixc(ns,ln,node(ns,ln,'MULTIPLY',sa.outputs['Fac'],.80),col,(.06,.028,.014,1))
    ln.new(col,b.inputs['Base Color'])
    b.inputs['Subsurface Weight'].default_value=.22; b.inputs['Subsurface Radius'].default_value=(1,.35,.18); b.inputs['Subsurface Scale'].default_value=.09
    ln.new(node(ns,ln,'SUBTRACT',node(ns,ln,'MULTIPLY_ADD',nz.outputs['Fac'],.14,.38),node(ns,ln,'MULTIPLY',lip,.20)),b.inputs['Roughness']); b.inputs['Specular IOR Level'].default_value=.55
    bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.10; bp.inputs['Distance'].default_value=.01; vz=ns.new('ShaderNodeTexVoronoi'); vz.inputs['Scale'].default_value=55; ln.new(vec,vz.inputs['Vector']); ln.new(vz.outputs['Distance'],bp.inputs['Height']); ln.new(bp.outputs[0],b.inputs['Normal'])
    body=mesh('body',[i for i in bodyF if not (rc[F[i]][:,2].max()<EZ-3.22 and armW[F[i]].max()<.35 and handW[F[i]].max()<.01)],pb,sub=2); body.data.materials.append(m)
    # ---- teeth stay hidden; eyes ----
    for s in 'lr':
        c=eyeC[s]; bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,radius=eyeR*.985); o=bpy.context.object; o.location=toH(c); bpy.ops.object.shade_smooth()
        g=n1(HR@n1((p['gx'],-1,p['gy']))) if True else None; m,ns,ln,b=mat('eye'+s); tc=ns.new('ShaderNodeTexCoord'); nn=ns.new('ShaderNodeVectorMath'); nn.operation='NORMALIZE'; ln.new(tc.outputs['Object'],nn.inputs[0]); dt=ns.new('ShaderNodeVectorMath'); dt.operation='DOT_PRODUCT'; ln.new(nn.outputs[0],dt.inputs[0]); dt.inputs[1].default_value=tuple(g)
        r=node(ns,ln,'ARCCOSINE',dt.outputs['Value']); IR=.50
        sm=lambda a,b_: (lambda q:(ln.new(r,q.inputs[0]),setattr(q.inputs[1],'default_value',a),setattr(q.inputs[2],'default_value',b_),q.outputs[0])[-1])(ns.new('ShaderNodeMapRange'))
        w=ns.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=9; w.inputs['Detail'].default_value=5; ln.new(nn.outputs[0],w.inputs['Vector'])
        ic=mixc(ns,ln,w.outputs['Fac'],(.055,.022,.008,1),(.30,.15,.055,1)); ic=mixc(ns,ln,sm(IR*.55,IR*.98),ic,(.018,.008,.004,1)); ic=mixc(ns,ln,sm(IR*.47,IR*.41),ic,(0,0,0,1))
        cc=mixc(ns,ln,sm(IR*.96,IR*1.08),ic,(.70,.66,.64,1)); cc=mixc(ns,ln,sm(.9,1.5),cc,(.62,.42,.38,1)); ln.new(cc,b.inputs['Base Color']); b.inputs['Roughness'].default_value=.25; b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.02; o.data.materials.append(m)
    # ---- collision body ----
    tri=[list(F[i]) for i in bodyF]; bvh=BVHTree.FromPolygons([Vector(q) for q in pb],tri); rbvh=BVHTree.FromPolygons([Vector(q) for q in rc],tri)
    def strands(name,P_,rad,mt):   # P_: n x k x 3
        n,k=P_.shape[:2]; h=bpy.data.hair_curves.new(name); h.add_curves([k]*n); h.points.foreach_set('position',P_.astype(np.float32).ravel()); h.points.foreach_set('radius',np.broadcast_to(rad,(n,k)).astype(np.float32).ravel()); o=bpy.data.objects.new(name,h); sc.collection.objects.link(o); h.materials.append(mt); return o
    def hairmat(n,melanin,red,ro=.28):
        m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; t.nodes.remove(t.nodes['Principled BSDF']); h=t.nodes.new('ShaderNodeBsdfHairPrincipled'); h.parametrization='MELANIN'; h.inputs['Melanin'].default_value=melanin; h.inputs['Melanin Redness'].default_value=red; h.inputs['Roughness'].default_value=ro; h.inputs['Radial Roughness'].default_value=.4; h.inputs['Random Color'].default_value=.25; h.inputs['Random Roughness'].default_value=.2; t.links.new(h.outputs[0],t.nodes['Material Output'].inputs[0]); return m
    dark=hairmat('hair',.70,.62,.28); lash=hairmat('lash',1.0,.3); browm=bpy.data.materials.new('brow'); browm.use_nodes=True; qb=browm.node_tree.nodes['Principled BSDF']; qb.inputs['Base Color'].default_value=(.034,.017,.011,1); qb.inputs['Roughness'].default_value=.8; qb.inputs['Specular IOR Level'].default_value=.1
    # brows
    for s in 'lr':
        sx=1 if s=='l' else -1; e=eyeC[s]; Q=[]; n=420
        for k in range(n):
            t=rng.random(); 
            if t<.14 and rng.random()<.35: continue
            x=.125+t*.42; zc=e[2]+.178+.052*math.sin(math.pi*min(1,t*.96)**1.35)-.030*t; wd=.031*(1-t*.64)*(min(1,.55+t*2.5)); z=zc+(rng.random()-.5)*2*wd
            h=rbvh.ray_cast(Vector((sx*x,-5,z)),Vector((0,1,0)))
            if h[0] is None: continue
            q=np.array(h[0]); nn=np.array(h[1]); nn=nn if nn[1]<0 else -nn; L=.075*(.7+.5*rng.random()); d=n1((sx*(.6+.5*t),0,.62*(1-t)**1.6-.32*t-(z-zc)*3)); d=n1(d-nn*(d@nn)); Q.append([toH(q+d*L*u+nn*(.004+.013*math.sin(u*2.6))) for u in np.linspace(0,1,5)])
        strands('brow'+s,np.array(Q),np.array([.0017,.0019,.0016,.0010,.0003]),browm)
    # lashes from the lash guides of the base mesh (closed eyes use the posed guides too)
    for s in 'lr':
        c=toH(eyeC[s]); Q=[]
        for i in range(len(F)):
            if not G[i].startswith(f'helper-{s}-eyelashes'): continue
            f=pb[F[i]]; dd=np.linalg.norm(f-c,axis=1); o_=np.argsort(dd); a,b2=f[o_[0]],f[o_[1]]; c1,c2=f[o_[2]],f[o_[3]]
            if np.linalg.norm(a-c1)+np.linalg.norm(b2-c2)>np.linalg.norm(a-c2)+np.linalg.norm(b2-c1): c1,c2=c2,c1
            shut=p['blink'] or (p['wink']>.8 and s=='r'); upper=(f[:,2].mean()>c[2]-.02) or shut; oc=np.clip((abs(f[:,0].mean()-TT['head'][0])-abs(c[0]-TT['head'][0]))/.16,-1,1)
            for k in range((4 if shut else 6) if upper else 0):
                t=rng.random(); r0=a*(1-t)+b2*t; tp=c1*(1-t)+c2*t; dv=(tp-r0)*((.46+.16*oc if shut else .70+.22*oc) if upper else .16)*(.8+.35*rng.random()); lift=np.array([0,0,.05 if upper and not shut else -.028]); Q.append([r0+dv*u+lift*u*u for u in np.linspace(0,1,5)])
        if Q: strands('lash'+s,np.array(Q),np.array([.0036,.0034,.0026,.0016,.0004]),lash)
    # ---- hair: combed back and tied, the tail falls over one shoulder ----
    em=cv2.imread(D+'textures/mpfb_ears.jpg',0); isear=lambda i: em[min(2047,int((1-VT[FT[i]][:,1].mean())*2048)),min(2047,int(VT[FT[i]][:,0].mean()*2048))]>60
    hf=[i for i in bodyF if rc[F[i]][:,2].min()>EZ-1.3]; noear=[i for i in hf if not isear(i)]; hb=BVHTree.FromPolygons([Vector(q) for q in rc],[list(F[i]) for i in noear])
    hc=np.array([0,-.50,EZ+.10]); NA,NB=180,90   # the head as a smooth height map around its centre (without ears)
    Rm=np.zeros((NB,NA),np.float32)
    for bi in range(NB):
        for ai in range(NA):
            th=2*math.pi*ai/NA; ph=math.pi*(bi+.5)/NB; d=np.array([math.sin(ph)*math.sin(th),math.sin(ph)*math.cos(th),math.cos(ph)]); h=hb.ray_cast(Vector(hc+d*3),Vector(-d)); 
            if h[0] is not None: q=np.linalg.norm(np.array(h[0])-hc); Rm[bi,ai]=q if (np.array(h[0])-hc)@d>.35 else 0
    big3=np.hstack([Rm]*3); big3=cv2.inpaint(big3,(big3==0).astype(np.uint8),4,cv2.INPAINT_NS); Rm=cv2.GaussianBlur(big3,(0,0),1.6)[:,NA:2*NA]
    def rad_(d):
        th=np.arctan2(d[...,0],d[...,1])%(2*math.pi); ph=np.arccos(np.clip(d[...,2],-1,1)); return cv2.remap(np.hstack([Rm,Rm[:,:2]]),(th/(2*math.pi)*NA).astype(np.float32),np.clip(ph/math.pi*NB-.5,0,NB-1).astype(np.float32),cv2.INTER_LINEAR)
    fc=[i for i in noear if rc[F[i]][:,2].min()>EZ-.75 and rc[F[i]][:,2].mean()>hairline(rc[F[i]][:,1].mean())-.06]
    A=np.array([np.linalg.norm(np.cross(rc[F[i][1]]-rc[F[i][0]],rc[F[i][2]]-rc[F[i][0]])) for i in fc]); N=30000; ch=rng.choice(len(fc),N,p=A/A.sum()); q=rc[np.array([F[fc[c]][:4] for c in ch])]; a_,b_=rng.random((2,N,1)); root=(q[:,0]*(1-a_)+q[:,1]*a_)*(1-b_)+(q[:,3]*(1-a_)+q[:,2]*a_)*b_
    hh_=root[:,2]-hairline(root[:,1])-.03*np.cos(root[:,0]*9)*(root[:,1]<-.8); root=root[(hh_>.10*rng.random(N)**1.6)&((np.abs(root[:,0])>.011)|(root[:,1]>.1))]; N=len(root); lay=rng.random(N); sd_=np.where(root[:,0]>=0,1.,-1.)
    d0=root-hc; d0/=np.linalg.norm(d0,axis=1)[:,None]; az=np.degrees(np.arctan2(np.abs(d0[:,0]),d0[:,1])); taz=np.radians(np.clip(az*.60+rng.normal(0,2.2,N),3,63))*sd_; tph=np.radians(103+6*rng.random(N)); Tn=np.stack([np.sin(tph)*np.sin(taz),np.sin(tph)*np.cos(taz),np.cos(tph)],1)
    K=26; u=np.linspace(0,1,K)[None,:,None]; om=np.arccos(np.clip((d0*Tn).sum(1),-1,.99999))[:,None,None]; D_=(np.sin((1-u)*om)*d0[:,None]+np.sin(u*om)*Tn[:,None])/np.maximum(np.sin(om),1e-4)
    fr_=np.clip((az-80)/70,0,1)[:,None]; D_[:,:,2]+=.20*fr_*np.sin(u[...,0]*math.pi); D_[:,:,0]+=.10*fr_*sd_[:,None]*np.sin(u[...,0]*math.pi); D_/=np.linalg.norm(D_,axis=2)[...,None]
    nc=620; cen=rng.choice(N,nc,replace=False); lk=np.array([np.argmin(((root[cen]-r_)**2).sum(1)+(sd_[cen]!=s_)*9) for r_,s_ in zip(root,sd_)]); D_=D_+(D_[cen][lk]-D_)*np.clip(u*1.5,0,1)*.40; D_/=np.linalg.norm(D_,axis=2)[...,None]
    off=.008+.060*lay[:,None]*np.clip(u[...,0]*2.5,0,1)+.055*np.sin(np.clip(u[...,0],0,1)*math.pi)+rng.normal(0,.005,(nc,1))[lk]*np.clip(u[...,0]*3,0,1); Ph=hc+D_*(rad_(D_)+off)[...,None]
    # below the head: straight down, over the shoulder blades (guides are kept outside the body, the strands follow them)
    K2=40; Ln=3.35+.35*lay[:,None]; t2=np.linspace(0,1,K2+1)[1:]; MB=M@RR['spine01']@M.T; TB=M@TT['spine01']; toB=lambda q_: np.asarray(q_,float)@MB.T+TB
    E=Ph[:,-1]; sm=lambda x: x*x*(3-2*x); xe=np.abs(E[:,0]); xb=np.where(xe>.34,.62+.40*np.clip((xe-.34)/.4,0,1)+.05*lay,xe*1.35); Gx=sd_[:,None]*(xe[:,None]+(xb-xe)[:,None]*sm(np.clip(t2*2.6,0,1))[None]); Gy=E[:,1][:,None]+((.40+.20*lay-.12*np.clip((xb-.5)/.4,0,1))-E[:,1])[:,None]*sm(np.clip(t2*2.4,0,1))[None]; Gz=E[:,2][:,None]-Ln*t2[None]
    fw=(xe>.36)&(rng.random(N)<.62); zt2=(EZ-Gz); yf=np.interp(zt2,[.5,1.1,1.55,1.95,2.5,3.2,4.2],[.02,.06,-.10,-.52,-.98,-1.18,-1.22]); xf=np.interp(zt2,[.5,1.1,1.6,2.1,2.8,3.6],[.80,.90,.98,.98,.94,.86]); mixf=np.clip((zt2-.45)/.7,0,1); Gy=np.where(fw[:,None],Gy*(1-mixf)+yf*mixf,Gy); Gx=np.where(fw[:,None],Gx*(1-mixf)+sd_[:,None]*(xf+.16*(lay[:,None]-.5))*mixf,Gx)
    Pd=np.stack([Gx,Gy,Gz],2); wB=np.clip((EZ-.45-Gz)/1.1,0,1)[...,None]; Pd=toH(Pd.reshape(-1,3)).reshape(Pd.shape)*(1-wB)+toB(Pd.reshape(-1,3)).reshape(Pd.shape)*wB; gd=Pd[cen].copy()
    for _ in range(2):
        for i in range(nc):
            for k in range(5,K2):
                h=bvh.find_nearest(Vector(gd[i,k]),.9)
                if h[0] is not None:
                    sdv=(Vector(gd[i,k])-h[0]).dot(h[1]); need=.22+.12*lay[cen[i]]
                    if sdv<need and sdv>-.7: gd[i,k]=np.array(h[0]+h[1]*need)
        gd[:,3:-1]=gd[:,3:-1]*.4+(gd[:,2:-2]+gd[:,4:])*.3
    lk=np.array([np.argmin(((root[cen]-r_)**2).sum(1)+(sd_[cen]!=s_)*9+(fw[cen]!=f_)*9) for r_,s_,f_ in zip(root,sd_,fw)]); mv=(gd-Pd[cen])[lk]; Pd=Pd+mv; cl=np.clip(t2*1.8,0,1)[None,:,None]; Pd=Pd+(Pd[cen][lk]-Pd)*cl*.58; ph_=rng.random(nc)[lk][:,None]*6.28; sl=t2[None]*3.5; wa=np.clip((sl-.5)/1.4,0,1)*.125; ph2=np.round(ph_/2.1)*.9+sd_[:,None]*.8; Pd[:,:,0]+=wa*np.sin(sl*4.3+ph2+.35*np.sin(ph_)); Pd[:,:,1]+=wa*.85*np.cos(sl*4.1+ph2+.35*np.cos(ph_)); Pd+=np.cumsum(rng.normal(0,.0014,Pd.shape),1)
    Q=np.concatenate([toH(Ph.reshape(-1,3)).reshape(Ph.shape),Pd],1); KT=K+K2
    for _ in range(3): Q[:,K-4:K+6]=Q[:,K-4:K+6]*.4+(Q[:,K-5:K+5]+Q[:,K-3:K+7])*.3
    Lt=1-.10*rng.random(N)**2; ix=np.linspace(0,1,KT)[None]*(KT-1)*Lt[:,None]; i0=np.minimum(ix.astype(int),KT-2); fr=(ix-i0)[...,None]; Q=np.take_along_axis(Q,i0[...,None].repeat(3,2),1)*(1-fr)+np.take_along_axis(Q,(i0+1)[...,None].repeat(3,2),1)*fr
    rr=np.full(KT,.0054); rr[0]=.0018; rr[1]=.0034; rr[2]=.0044; rr[-8:]*=np.linspace(1,.2,8); strands('hair',Q,rr,dark)
    k_=rng.choice(np.where(root[:,2]<hairline(root[:,1])+.05)[0],240); q=Ph[k_][:,:7].copy(); sh=np.linspace(0,1,7)[None,:,None]; q=q+(rng.normal(0,.04,(240,1,3))+np.array([0,-.02,.03]))*sh**2; strands('baby',toH(q.reshape(-1,3)).reshape(q.shape),np.linspace(.0022,.0005,7),dark)
    # ---- clothes ----
    normals=np.zeros_like(pb)
    for i in bodyF:
        f=F[i]; nn=np.cross(pb[f[2]]-pb[f[0]],pb[f[3 if len(f)>3 else 1]]-pb[f[1]]); 
        for k in f: normals[k]+=nn
    normals/=np.maximum(np.linalg.norm(normals,axis=1),1e-9)[:,None]
    def cloth(name,ok,infl,it,sub=2):
        fi=[i for i in bodyF if ok(F[i])]; o=mesh(name,fi,pb+normals*infl[:,None],sub=0); s=o.modifiers.new('m','SMOOTH'); s.factor=.5; s.iterations=it; q=o.modifiers.new('s','SUBSURF'); q.render_levels=sub; q.levels=sub; return o
    zt=rc[:,2]
    goldm=bpy.data.materials.new('gold'); goldm.use_nodes=True; bb=goldm.node_tree.nodes['Principled BSDF']; bb.inputs['Base Color'].default_value=(.90,.58,.18,1); bb.inputs['Metallic'].default_value=1; bb.inputs['Roughness'].default_value=.18
    ef=[i for i in bodyF if isear(i)]; ev=np.array(sorted({i for k in ef for i in F[k]}))
    for sx in (1,-1):
        e_=ev[rc[ev][:,0]*sx>0]; e_=e_[rc[e_][:,2]<rc[e_][:,2].min()+.10]; c_=pb[e_].mean(0)+HR@np.array([sx*.045,-.05,0]); bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.036); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.location=c_; o.data.materials.append(goldm)
        for k_ in range(9): bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=1); o=bpy.context.object; bpy.ops.object.shade_smooth(); w_=.022+.013*math.sin(k_/8*math.pi); o.scale=(w_,w_,.040); o.location=c_+np.array([sx*.012*k_*.4,0,-.075-.068*k_]); o.data.materials.append(goldm)
    VZ=EZ-3.02; ZC=EZ-1.86                        # lowest point of the opening; where it meets the collar
    wr={x: rc[gv('joint-'+x+'-hand')].mean(0) if ('joint-'+x+'-hand') in JV else C(J('wrist.'+x.upper())[None])[0] for x in 'lr'}; el_={x:C(J('lowerarm01.'+x.upper())[None])[0] for x in 'lr'}
    dw_=np.min([((wr[x]-rc)@n1(wr[x]-el_[x]))+(np.sign(rc[:,0])!=(1 if x=='l' else -1))*99 for x in 'lr'],0)      # distance from the wrist up the forearm
    cuff=np.clip((.46-dw_)/.04,0,1)*(armW>.3); infl=.060+.040*np.clip(armW*1.4,0,1)+.035*cuff
    def cutmat(n): 
        m,ns,ln,b=mat(n); vec,rx,ry,rz=rest(ns,ln); return m,ns,ln,b,vec,node(ns,ln,'ABSOLUTE',rx),ry,rz,node(ns,ln,'LESS_THAN',ry,-.12)
    def finish(m,ns,ln,b,cut,o): tr=ns.new('ShaderNodeBsdfTransparent'); mx=ns.new('ShaderNodeMixShader'); ln.new(cut,mx.inputs[0]); ln.new(b.outputs[0],mx.inputs[1]); ln.new(tr.outputs[0],mx.inputs[2]); ln.new(mx.outputs[0],ns['Material Output'].inputs[0]); o.data.materials.append(m)
    def vee(ns,ln,ax,rz,z0,z1,w,pw): return node(ns,ln,'SUBTRACT',ax,node(ns,ln,'MULTIPLY',node(ns,ln,'POWER',node(ns,ln,'MAXIMUM',node(ns,ln,'DIVIDE',node(ns,ln,'SUBTRACT',rz,z0),z1-z0),.0001),pw),w))
    shirt=cloth('shirt',lambda f: handW[f].max()<.62 and zt[f].mean()<EZ-1.30 and zt[f].mean()>-.5,infl,7)
    at=shirt.data.attributes.new('cuff','FLOAT','POINT'); sid=sorted({i for f in [F[i] for i in bodyF if handW[F[i]].max()<.62 and zt[F[i]].mean()<EZ-1.30 and zt[F[i]].mean()>-.5] for i in f}); at.data.foreach_set('value',np.where(armW[sid]>.3,dw_[sid],9).astype(np.float32))
    m,ns,ln,b,vec,ax,ry,rz,fr_s=cutmat('shirt'); vl=vee(ns,ln,ax,rz,VZ,ZC,.50,.82); cut=node(ns,ln,'MAXIMUM',node(ns,ln,'MULTIPLY',node(ns,ln,'MULTIPLY',node(ns,ln,'LESS_THAN',vl,0),fr_s),node(ns,ln,'GREATER_THAN',rz,VZ)),node(ns,ln,'MULTIPLY',node(ns,ln,'GREATER_THAN',rz,EZ-1.62),node(ns,ln,'LESS_THAN',ax,.60)))
    ca=ns.new('ShaderNodeAttribute'); ca.attribute_name='cuff'; seam=node(ns,ln,'LESS_THAN',node(ns,ln,'ABSOLUTE',node(ns,ln,'SUBTRACT',ca.outputs['Fac'],.47)),.014); ln.new(mixc(ns,ln,seam,(.80,.78,.75,1),(.42,.40,.38,1)),b.inputs['Base Color']); b.inputs['Roughness'].default_value=.62; b.inputs['Sheen Weight'].default_value=.25; b.inputs['Subsurface Weight'].default_value=.05; b.inputs['Subsurface Scale'].default_value=.05
    w=ns.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=1.15; w.inputs['Detail'].default_value=2.2; w.inputs['Distortion'].default_value=.9; mp_=ns.new('ShaderNodeMapping'); mp_.inputs['Scale'].default_value=(1.7,1.0,.75); ln.new(vec,mp_.inputs[0]); ln.new(mp_.outputs[0],w.inputs['Vector']); bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.55; bp.inputs['Distance'].default_value=.24; ln.new(w.outputs['Fac'],bp.inputs['Height']); ln.new(bp.outputs[0],b.inputs['Normal']); finish(m,ns,ln,b,cut,shirt); q=shirt.modifiers.new('t','SOLIDIFY'); q.thickness=.02
    vest=cloth('vest',lambda f: armW[f].max()<.80 and handW[f].max()<.1 and zt[f].mean()<EZ-1.45 and zt[f].mean()>-.5,np.where(zt>EZ-2.8,.115,.135),3)
    m,ns,ln,b,vec,ax,ry,rz,fr_s=cutmat('vest'); vl=vee(ns,ln,ax,rz,VZ-.05,EZ-1.80,.84,.80); inV=node(ns,ln,'MULTIPLY',node(ns,ln,'MULTIPLY',node(ns,ln,'LESS_THAN',vl,0),fr_s),node(ns,ln,'GREATER_THAN',rz,VZ-.05))
    armh=node(ns,ln,'SUBTRACT',ax,node(ns,ln,'MULTIPLY_ADD',node(ns,ln,'POWER',node(ns,ln,'ABSOLUTE',node(ns,ln,'SUBTRACT',rz,EZ-2.30)),1.7),.42,1.02)); cut=node(ns,ln,'MAXIMUM',node(ns,ln,'MAXIMUM',inV,node(ns,ln,'GREATER_THAN',armh,0)),node(ns,ln,'MULTIPLY',node(ns,ln,'GREATER_THAN',rz,EZ-1.62),node(ns,ln,'LESS_THAN',ax,.62)))
    pipe=node(ns,ln,'MULTIPLY',node(ns,ln,'MULTIPLY',node(ns,ln,'LESS_THAN',vl,.040),fr_s),node(ns,ln,'GREATER_THAN',rz,VZ-.055)); fline=node(ns,ln,'MULTIPLY',node(ns,ln,'MULTIPLY',node(ns,ln,'LESS_THAN',ax,.012),fr_s),node(ns,ln,'LESS_THAN',rz,VZ-.04))
    pz=node(ns,ln,'MULTIPLY_ADD',ax,.16,EZ-4.62); pock=node(ns,ln,'MULTIPLY',node(ns,ln,'MULTIPLY',node(ns,ln,'LESS_THAN',node(ns,ln,'ABSOLUTE',node(ns,ln,'SUBTRACT',rz,pz)),.022),fr_s),node(ns,ln,'LESS_THAN',node(ns,ln,'ABSOLUTE',node(ns,ln,'SUBTRACT',ax,.68)),.22)); gl=node(ns,ln,'MAXIMUM',pipe,pock)
    ln.new(mixc(ns,ln,fline,mixc(ns,ln,gl,(.013,.013,.016,1),(.85,.54,.16,1)),(.002,.002,.002,1)),b.inputs['Base Color']); ln.new(gl,b.inputs['Metallic']); b.inputs['Roughness'].default_value=.60; b.inputs['Sheen Weight'].default_value=.16; b.inputs['Specular IOR Level'].default_value=.35
    w=ns.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=1.4; ln.new(vec,w.inputs['Vector']); bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.2; bp.inputs['Distance'].default_value=.10; ln.new(w.outputs['Fac'],bp.inputs['Height']); ln.new(bp.outputs[0],b.inputs['Normal']); finish(m,ns,ln,b,cut,vest); q=vest.modifiers.new('t','SOLIDIFY'); q.thickness=.022
    CRt=M@RR['spine01']@M.T; CTt=M@TT['spine01']; toC=lambda q_: np.asarray(q_,float)@CRt.T+CTt
    def lift_(p_,d_):   # a point on the figure, lifted d_ above the skin
        h=rbvh.find_nearest(Vector(p_)); nn=np.array(h[1]); return np.array(h[0])+nn*d_
    # the open collar: stands around the neck and falls over the vest with long points
    nk=np.array([0,-.10]); rows=[]; AN=np.linspace(-146,146,61)
    for a_ in AN:
        th=math.radians(a_); d=np.array([math.sin(th),math.cos(th),0]); f_=np.clip((abs(a_)-20)/126,0,1); zt_=EZ-1.30-.50*f_**1.5; zb=zt_-.24+.02*f_
        h=rbvh.ray_cast(Vector(np.array([*nk,zb+.10])+d*2.2),Vector(-d)); r0=(np.linalg.norm(np.array(h[0])[:2]-nk) if h[0] else .55)+.05; tip=np.clip((abs(a_)-84)/62,0,1); tip=tip**2.6; Lf=.31+.50*tip; dn=np.array([d[0]*(.70-.28*tip),d[1]*(.70-.45*tip),-.62-.42*tip]); dn=n1(dn)
        c0=np.array([*nk,0]); p0=c0+d*r0+[0,0,zb]; p1=c0+d*(r0+.02)+[0,0,zt_]; p2=c0+d*(r0+.075)+[0,0,zt_+.005]; q3=p2+dn*Lf*.5; q4=p2+dn*Lf; o3,o4=lift_(q3,.17),lift_(q4,.165); rows.append([p0,p1,p2,q3*.35+o3*.65,o4])
    R_=np.array(rows); 
    for _ in range(1): R_[1:-1,3:]=R_[1:-1,3:]*.5+(R_[:-2,3:]+R_[2:,3:])*.25
    f=[[i*5+j,i*5+j+1,(i+1)*5+j+1,(i+1)*5+j] for i in range(len(R_)-1) for j in range(4)]; me=bpy.data.meshes.new('collar'); me.from_pydata([tuple(toC(q_)) for q_ in R_.reshape(-1,3)],[],f); me.polygons.foreach_set('use_smooth',[True]*len(f)); o=bpy.data.objects.new('collar',me); sc.collection.objects.link(o); q=o.modifiers.new('s','SUBSURF'); q.render_levels=2; q.levels=2; q=o.modifiers.new('t','SOLIDIFY'); q.thickness=.028; q.offset=0
    m,ns,ln,b=mat('collar'); b.inputs['Base Color'].default_value=(.82,.80,.77,1); b.inputs['Roughness'].default_value=.6; b.inputs['Sheen Weight'].default_value=.2; me.materials.append(m)
    def ball(c_,sc_,mt=goldm): bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,radius=1); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.scale=sc_; o.location=c_; o.data.materials.append(mt); return o
    for z in (VZ-.20,VZ-.58,VZ-.96,VZ-1.34):
        h=rbvh.ray_cast(Vector((0,-6,z)),Vector((0,1,0))); ball(toC((0,h[0].y-.165,z)),(.062,.032,.062))
    h=rbvh.ray_cast(Vector((.80,-6,EZ-2.42)),Vector((0,1,0))); o=ball(toC((.80,h[0].y-.170,EZ-2.42)),(.070,.026,.070))          # a small gold pin
    for x,sx in (('l',1),('r',-1)):    # a gold button on each cuff
        k_=np.where((np.abs(dw_-.22)<.07)&(rc[:,0]*sx>0)&(armW>.3))[0]
        if len(k_): j=k_[np.argmax(pb[k_]@np.array([sx*.75,-.55,.35]))]; ball(pb[j]+normals[j]*.145,(.034,.034,.034))
    # ---- light and camera ----
    c=Vector((0,-.6,5.05))
    def area(loc,e,s,col): l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=s; l.color=col; L=bpy.data.objects.new('l',l); sc.collection.objects.link(L); L.location=c+Vector(loc); L.rotation_euler=(-Vector(loc)+Vector((0,0,1.4))).to_track_quat('-Z','Y').to_euler()
    area((-3.6,-7,5.2),700,2.2,(1,.88,.74)); area((5.5,-6,2.0),210,4,(1,.93,.88)); area((4.5,6,5.5),420,2.5,(.72,.84,1)); area((-5,5,4.5),260,2.5,(1,.80,.60)); area((.6,-9,4.2),170,3.0,(1,.95,.90)); area((-.8,-4.6,8.5),480,2.4,(1,.93,.84)); area((0,-5,-4.5),70,5,(.55,1,.72))
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.30,.32,.36,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.35
    cam=bpy.data.cameras.new('c'); cam.lens=200 if 'z' in sys.argv else 85; cam.sensor_width=36; cam.sensor_fit='HORIZONTAL'; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; big='z' in sys.argv; hnd='h' in sys.argv
    ct=Vector((0,-.6,6.75)) if big else Vector((0,-1.2,4.30)); dist=19.3 if big else 22.6; el=math.radians(8 if big else 15); co.location=ct+Vector((0,-dist*math.cos(el),dist*math.sin(el))); co.rotation_euler=(ct-co.location).to_track_quat('-Z','Y').to_euler()
    if hnd: ct=Vector((0,-2.9,2.6)); cam.lens=200; co.location=ct+Vector((0,-dist*math.cos(el),dist*math.sin(el))); co.rotation_euler=(ct-co.location).to_track_quat('-Z','Y').to_euler()
    r=sc.render; r.engine='CYCLES'; cy=sc.cycles; cy.samples=spp; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02; cy.use_denoising=True; cy.max_bounces=6; cy.transparent_max_bounces=12; r.film_transparent=True; r.resolution_x=W_; r.resolution_y=H_; r.image_settings.color_mode='RGBA'; r.threads_mode='FIXED'; r.threads=2; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.05
    r.filepath=out; bpy.ops.render.render(write_still=True)
    if not big:
        from bpy_extras.object_utils import world_to_camera_view as wc
        q=wc(sc,co,Vector((0,EDGE,TABLE))); print('edge line from top',round((1-q.y)*H_,1),'of',H_)
        m,ns,ln,b=mat('mask'); g=ns.new('ShaderNodeNewGeometry'); sp=ns.new('ShaderNodeSeparateXYZ'); ln.new(g.outputs['Position'],sp.inputs[0]); aw=ns.new('ShaderNodeAttribute'); aw.attribute_name='armw'; e=ns.new('ShaderNodeEmission'); ln.new(node(ns,ln,'MULTIPLY',node(ns,ln,'LESS_THAN',sp.outputs[1],9.0),node(ns,ln,'GREATER_THAN',aw.outputs['Fac'],.5)),e.inputs['Color']); ln.new(e.outputs[0],ns['Material Output'].inputs[0])
        for o in sc.objects:
            if False: o.hide_render=False
        sc.view_layers[0].material_override=m; cy.samples=12; cy.use_denoising=False; sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=0; r.filepath=out.replace('.png','_m.png'); bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    for n in sys.argv[1].split(','): import time; t=time.time(); build(n,f'/home/claude/dealer/r_{n}.png',*( (640,640,24) if 'z' in sys.argv else (840,720,int(sys.argv[2])))); print('DONE',n,round(time.time()-t,1),flush=True)
