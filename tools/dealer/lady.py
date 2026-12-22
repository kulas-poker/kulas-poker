import bpy,sys,math,cv2; from human import *; from mathutils import Vector; from mathutils.bvhtree import BVHTree
def n1(a): a=np.array(a,float); return a/np.linalg.norm(a)
def aim(a,b):
    a,b=n1(a),n1(b); ax=np.cross(a,b); s=np.linalg.norm(ax); return np.eye(3) if s<1e-6 else rot(ax/s,math.degrees(math.atan2(s,a@b)))
def lerpv(a,b,t): return np.array(a,float)*(1-t)+np.array(b,float)*t
EDGE=-1.35; TABLE=3.28
# a hand: pL/pR = where the palm faces (x, up, forward), hL/hR = flexion of the wrist, fL/fR = finger shape
FING={'rest':((10,20,8),(14,25,11),(18,29,13),(21,31,14),(2,6,10)),'open':((2,8,4),(7,14,7),(13,20,9),(18,26,12),(-4,4,4)),'cup':((22,30,14),(26,34,16),(30,37,17),(33,38,18),(8,10,14)),'pinch':((30,30,14),(33,40,18),(38,48,22),(42,52,24),(14,16,22))}
SPREAD={'rest':(4,0,-4,-9),'open':(5,0,-5,-11),'cup':(2,0,-2,-5),'pinch':(1,0,-2,-4)}
IDLE=dict(uL=(.20,-1,-.05),lL=(-.42,.10,.90),pL=(-.12,-1,.10),hL=16,fL='rest',uR=(-.22,-1,-.02),lR=(.30,.08,.95),pR=(.16,-1,.10),hR=15,fR='rest',yaw=1,pitch=5,tilt=2.5,gx=0,gy=-.05,lean=0,blink=0,wink=0,smile=.85)
def P(**k): d=dict(IDLE); d.update(k); return d
POSES={'idle':P(),'blink':P(blink=1),'smile':P(smile=1.12,tilt=5,pitch=6),'wink':P(smile=1.12,tilt=6,pitch=6,wink=1),
 'pointL':P(uL=(.34,-.92,.22),lL=(.47,.18,.86),pL=(-.35,.85,.45),hL=-8,fL='open',yaw=26,pitch=5,tilt=-3,gx=.32,gy=-.12,lean=3),'pointR':P(uR=(-.34,-.92,.22),lR=(-.47,.18,.86),pR=(.35,.85,.45),hR=-8,fR='open',yaw=-26,pitch=5,tilt=3,gx=-.32,gy=-.12,lean=-3),
 'me':P(uR=(-.30,-.95,.12),lR=(.02,.16,.98),pR=(.45,.85,.10),hR=-6,fR='open',pitch=9,tilt=4,gy=-.20,smile=1.0),
 'dealL':P(uL=(.40,-.88,.24),lL=(.52,.06,.84),pL=(-.45,-.85,.1),hL=10,fL='pinch',yaw=14,pitch=10,gx=.2,gy=-.25),'dealR':P(uR=(-.40,-.88,.24),lR=(-.52,.06,.84),pR=(.45,-.85,.1),hR=10,fR='pinch',yaw=-14,pitch=10,gx=-.2,gy=-.25),
 'shufA':P(uL=(.24,-.96,.10),lL=(-.33,.06,.92),pL=(-.85,-.55,-.1),hL=8,fL='cup',uR=(-.24,-.96,.10),lR=(.33,.06,.92),pR=(.85,-.55,-.1),hR=8,fR='cup',pitch=10,yaw=-2,gy=-.32,smile=.95),'shufB':P(uL=(.30,-.94,.08),lL=(-.20,.12,.95),pL=(-.75,-.65,-.1),hL=12,fL='cup',uR=(-.30,-.94,.08),lR=(.20,.12,.95),pR=(.75,-.65,-.1),hR=12,fR='cup',pitch=10,yaw=3,gy=-.32,smile=.95)}
def fshape(n): return (np.array(FING[n],float),np.array(SPREAD[n],float)) if isinstance(n,str) else n
def mixp(a,b,t): return {k:((lambda x,y:(x[0]*(1-t)+y[0]*t,x[1]*(1-t)+y[1]*t))(fshape(a[k]),fshape(b[k])) if k in('fL','fR') else tuple(lerpv(a[k],b[k],t)) if isinstance(a[k],tuple) else a[k]*(1-t)+b[k]*t) for k in a}
for n in ('pointL','pointR','dealL','dealR','me'):
    POSES[n+'_1']=mixp(IDLE,POSES[n],.35); POSES[n+'_2']=mixp(IDLE,POSES[n],.72)
POSES['shufM']=mixp(POSES['shufA'],POSES['shufB'],.5); POSES['shuf_1']=mixp(IDLE,POSES['shufA'],.5)
POSES['wink_1']=dict(mixp(IDLE,POSES['smile'],.5),blink=0)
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
def build(pn,out,W_=480,H_=480,spp=40):
    p=POSES[pn]; bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; rng=np.random.default_rng(11)
    v=REST+EX['mouth-corner-puller']*p['smile']*.55+EX['mouth-part-later']*0+(EX['eye-left-slit']+EX['eye-right-slit'])*(.10+.12*p['smile'])
    v=v+(EX['eyebrows-left-down']+EX['eyebrows-right-down'])*.35+(EX['eyebrows-left-inner-up']+EX['eyebrows-right-inner-up'])*.12
    if p['wink']: v=v+EX['eye-right-closure']*.98
    if p['blink']: v=v+(EX['eye-left-closure']+EX['eye-right-closure'])*.98
    PR={}; LQ={}
    PR['spine03']=rot((0,1,0),p['lean']); hy=rot((0,1,0),p['yaw']*.62)@rot((1,0,0),p['pitch'])@rot((0,0,1),p['tilt']); PR['neck01']=rot((0,1,0),p['yaw']*.38); PR['head']=hy
    for s in 'LR':
        a=J('upperarm01.'+s);b=J('lowerarm01.'+s);c=J('wrist.'+s); U=aim(b-a,p['u'+s]); PR['clavicle.'+s]=rot((0,0,1),(-4 if s=='L' else 4)); PR['upperarm01.'+s]=U@np.linalg.inv(PR['clavicle.'+s]); L=aim(U@(c-b),p['l'+s]); PR['lowerarm01.'+s]=L
        d=n1(p['l'+s]); hh,l,n=HAND[s]; fore=n1(J('wrist.'+s)-J('lowerarm01.'+s)); n0=L@U@(aim(hh,fore)@n); n0=n1(n0-d*(n0@d)); w=np.array(p['p'+s],float); w=n1(w-d*(w@d)); roll=math.degrees(math.atan2(np.cross(n0,w)@d,n0@w)); PR['lowerarm02.'+s]=rot(d,roll*.55); PR['wrist.'+s]=rot(d,roll*.45); LQ.update(hand_local(s,p['h'+s],p['f'+s]))
        if pn=='idle': print('roll',s,round(roll))
    pv,RR,TT=pose(v,PR,LQ); pv=relax(pv); pb=C(pv); M=np.array([[1,0,0],[0,0,-1],[0,1,0]],float); HR=M@RR['head']@M.T; HT=M@TT['head']; toH=lambda q: q@HR.T+HT
    def mesh(name,fi,vv,smooth=True,sub=2):
        fs=[F[i] for i in fi]; ids=sorted({i for f in fs for i in f}); m={i:k for k,i in enumerate(ids)}; me=bpy.data.meshes.new(name); me.from_pydata(vv[ids].tolist(),[],[[m[i] for i in f] for f in fs])
        u=me.uv_layers.new(); u.data.foreach_set('uv',[c for i in fi for q in FT[i] for c in VT[q]]); ar=me.attributes.new('armw','FLOAT','POINT'); ar.data.foreach_set('value',(np.clip(armW+handW,0,1)[ids]*(1 if name=='body' else 0)).astype(np.float32)); sq=me.attributes.new('scalp','FLOAT','POINT'); sq.data.foreach_set('value',np.clip((rc[ids][:,2]-hairline(rc[ids][:,1])-.02)/.12,0,1).astype(np.float32)*(rc[ids][:,2]>ez0-.75)); at=me.attributes.new('rest','FLOAT_VECTOR','POINT'); at.data.foreach_set('vector',rc[ids].ravel()); me.polygons.foreach_set('use_smooth',[True]*len(fs)); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o)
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
    lip=mask('mpfb_lips.jpg'); col=mixc(ns,ln,node(ns,ln,'MULTIPLY',lip,.90),col,(.36,.012,.022,1)); 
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
    dark=hairmat('hair',.72,.55,.32); lash=hairmat('lash',1.0,.3); browm=bpy.data.materials.new('brow'); browm.use_nodes=True; qb=browm.node_tree.nodes['Principled BSDF']; qb.inputs['Base Color'].default_value=(.058,.027,.015,1); qb.inputs['Roughness'].default_value=.8; qb.inputs['Specular IOR Level'].default_value=.1
    # brows
    for s in 'lr':
        sx=1 if s=='l' else -1; e=eyeC[s]; Q=[]; n=420
        for k in range(n):
            t=rng.random(); 
            if t<.14 and rng.random()<.35: continue
            x=.125+t*.42; zc=e[2]+.178+.052*math.sin(math.pi*min(1,t*.96)**1.35)-.030*t; wd=.026*(1-t*.66)*(min(1,.55+t*2.5)); z=zc+(rng.random()-.5)*2*wd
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
            shut=p['blink'] or (p['wink'] and s=='r'); upper=(f[:,2].mean()>c[2]-.02) or shut; oc=np.clip((abs(f[:,0].mean()-TT['head'][0])-abs(c[0]-TT['head'][0]))/.16,-1,1)
            for k in range(6 if upper else 0):
                t=rng.random(); r0=a*(1-t)+b2*t; tp=c1*(1-t)+c2*t; dv=(tp-r0)*(.70+.22*oc if upper else .16)*(.8+.35*rng.random()); lift=np.array([0,0,.05 if upper and not shut else -.012]); Q.append([r0+dv*u+lift*u*u for u in np.linspace(0,1,5)])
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
    A=np.array([np.linalg.norm(np.cross(rc[F[i][1]]-rc[F[i][0]],rc[F[i][2]]-rc[F[i][0]])) for i in fc]); N=26000; ch=rng.choice(len(fc),N,p=A/A.sum()); q=rc[np.array([F[fc[c]][:4] for c in ch])]; a_,b_=rng.random((2,N,1)); root=(q[:,0]*(1-a_)+q[:,1]*a_)*(1-b_)+(q[:,3]*(1-a_)+q[:,2]*a_)*b_
    hh=root[:,2]-hairline(root[:,1])-.03*np.cos(root[:,0]*9)*(root[:,1]<-.8); root=root[hh>.10*rng.random(N)**1.6]; N=len(root); lay=rng.random(N)
    Td=n1((0.02,1,.52)); Tr=float(rad_(Td[None])[0]) if False else float(rad_(Td.reshape(1,1,3))[0,0]); T0=hc+Td*(Tr+.10)
    d0=root-hc; d0/=np.linalg.norm(d0,axis=1)[:,None]; K=30; u=np.linspace(0,1,K)[None,:,None]; om=np.arccos(np.clip(d0@Td,-1,.99999))[:,None,None]
    D_=(np.sin((1-u)*om)*d0[:,None]+np.sin(u*om)*Td)/np.sin(om); D_[:,:,2]+=.07*np.sin(u[...,0]*math.pi)*np.clip((om[:,:,0]-1.0)/1.2,0,1)*(1 if True else 0); D_/=np.linalg.norm(D_,axis=2)[...,None]
    # combed in fine locks: neighbours run together
    nc=420; cen=rng.choice(N,nc,replace=False); lk=np.array([np.argmin(((root[cen]-r_)**2).sum(1)) for r_ in root]); D_=D_+(D_[cen][lk]-D_)*np.clip(u*1.6,0,1)*.45; D_/=np.linalg.norm(D_,axis=2)[...,None]
    off=.006+.034*lay[:,None]*np.clip(u[...,0]*2.5,0,1)+.012*np.sin(np.clip(u[...,0],0,1)*math.pi)+.05*np.clip(u[...,0]*1.4-.4,0,1)+rng.normal(0,.006,(nc,1))[lk]*np.clip(u[...,0]*3,0,1)
    Pn=hc+D_*(rad_(D_)+off)[...,None]; tie=T0+rng.normal(0,.035,(N,3)); w=np.clip((u-.80)/.20,0,1)**1.5; Pn=Pn*(1-w)+tie[:,None]*w
    rr=np.full(K,.0050); rr[0]=.0018; rr[1]=.0034; rr[2]=.0044; Q=toH(Pn.reshape(-1,3)).reshape(Pn.shape); strands('hair',Q,rr,dark)
    # tiny loose hairs along the hairline
    k_=rng.choice(np.where(root[:,2]<hairline(root[:,1])+.05)[0],260); q=Pn[k_][:,:7].copy(); sh=np.linspace(0,1,7)[None,:,None]; q=q+(rng.normal(0,.05,(260,1,3))+np.array([0,-.02,.05]))*sh**2; strands('baby',toH(q.reshape(-1,3)).reshape(q.shape),np.linspace(.0024,.0005,7),dark)
    # the tail: a bundle along a curve that starts on the head and rests on the shoulder and chest
    MB=M@RR['spine01']@M.T; TB=M@TT['spine01']; toB=lambda q_: np.asarray(q_,float)@MB.T+TB
    ctl=np.array([T0,T0+[.05,.26,.05],T0+[.20,.42,-.25],[.52,.78,EZ-.55],[.74,.52,EZ-1.15],[.84,.02,EZ-1.52],[.86,-.52,EZ-1.80],[.83,-.95,EZ-2.25],[.80,-1.22,EZ-2.80],[.76,-1.40,EZ-3.35]]); hw=np.array([1,1,1,.9,.6,.25,0,0,0,0])[:,None]; ctl=toH(ctl)*hw+toB(ctl)*(1-hw)
    M2=70; tt=np.linspace(0,len(ctl)-1.001,M2); ii=tt.astype(int); f=(tt-ii)[:,None]; g_=lambda j: ctl[np.clip(j,0,len(ctl)-1)]; p0,p1,p2,p3=g_(ii-1),g_(ii),g_(ii+1),g_(ii+2); gd=.5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f*f+(-p0+3*p1-3*p2+p3)*f**3)
    s_=np.linspace(0,1,M2); Rt=np.interp(s_,[0,.05,.16,.40,.70,.90,1],[.095,.13,.23,.29,.27,.17,.05])
    for _ in range(3):
        for i in range(6,M2):
            h=bvh.find_nearest(Vector(gd[i]),1.0)
            if h[0] is not None:
                sd=(Vector(gd[i])-h[0]).dot(h[1]); need=Rt[i]*.62+.05
                if sd<need: gd[i]=gd[i]+np.array(h[1])*(need-sd)
        gd[4:-1]=gd[4:-1]*.5+(gd[3:-2]+gd[5:])*.25
    tn=np.gradient(gd,axis=0); tn/=np.linalg.norm(tn,axis=1)[:,None]; e1=np.zeros_like(tn); e1[0]=n1(np.cross(tn[0],(0,0,1)))
    for i in range(1,M2): e1[i]=n1(e1[i-1]-tn[i]*(e1[i-1]@tn[i]))
    e2=np.cross(tn,e1); n=9000; an=rng.random(n)*6.283; rd=np.sqrt(rng.random(n)); ncl=60; cl_=rng.integers(0,ncl,n); ca,cr=rng.random(ncl)*6.283,np.sqrt(rng.random(ncl)); ax_=rd*np.cos(an); ay_=rd*np.sin(an); g2=np.clip(s_*1.6-.05,0,1)[None]*.55
    X=ax_[:,None]*(1-g2)+(cr*np.cos(ca))[cl_][:,None]*g2+.22*np.sin(s_*10+ca[cl_][:,None]*1.2)*s_; Y=ay_[:,None]*(1-g2)+(cr*np.sin(ca))[cl_][:,None]*g2+.22*np.cos(s_*9+ca[cl_][:,None]*1.1)*s_
    Lt=1-.22*rng.random(n)**1.6; X*=Rt; Y*=Rt*.85; Pt=gd[None]+X[...,None]*e1[None]+Y[...,None]*e2[None]+np.cumsum(rng.normal(0,.0016,(n,M2,3)),1); ix=np.linspace(0,1,M2)[None]*(M2-1)*Lt[:,None]; i0=np.minimum(ix.astype(int),M2-2); fr=(ix-i0)[...,None]; Pt=np.take_along_axis(Pt,i0[...,None].repeat(3,2),1)*(1-fr)+np.take_along_axis(Pt,(i0+1)[...,None].repeat(3,2),1)*fr
    rt_=np.full(M2,.0056); rt_[-14:]*=np.linspace(1,.12,14); strands('tail',Pt,rt_,dark)
    bpy.ops.mesh.primitive_torus_add(major_radius=.115,minor_radius=.036,major_segments=40,minor_segments=12); o=bpy.context.object; o.name='band'; bpy.ops.object.shade_smooth(); o.location=gd[2]; o.rotation_euler=Vector(tn[2]).to_track_quat('Z','Y').to_euler(); mb=bpy.data.materials.new('band'); mb.use_nodes=True; mb.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.01,.01,.012,1); o.data.materials.append(mb)
    # ---- clothes ----
    normals=np.zeros_like(pb)
    for i in bodyF:
        f=F[i]; nn=np.cross(pb[f[2]]-pb[f[0]],pb[f[3 if len(f)>3 else 1]]-pb[f[1]]); 
        for k in f: normals[k]+=nn
    normals/=np.maximum(np.linalg.norm(normals,axis=1),1e-9)[:,None]
    def cloth(name,ok,infl,it,sub=2):
        fi=[i for i in bodyF if ok(F[i])]; o=mesh(name,fi,pb+normals*infl[:,None],sub=0); s=o.modifiers.new('m','SMOOTH'); s.factor=.5; s.iterations=it; q=o.modifiers.new('s','SUBSURF'); q.render_levels=sub; q.levels=sub; return o
    zt=rc[:,2]
    top=cloth('top',lambda f: armW[f].max()<.80 and handW[f].max()<.1 and zt[f].mean()<5.75 and zt[f].mean()>-.5,np.where(zt>EZ-2.8,.055,.10),3)
    m,ns,ln,b=mat('top'); vec,rx,ry,rz=rest(ns,ln); ax=node(ns,ln,'ABSOLUTE',rx); NL=EZ-2.66
    nl=node(ns,ln,'SUBTRACT',node(ns,ln,'MULTIPLY_ADD',node(ns,ln,'POWER',node(ns,ln,'MINIMUM',ax,.80),1.15),.72,NL-.36),node(ns,ln,'MULTIPLY',node(ns,ln,'MAXIMUM',node(ns,ln,'SUBTRACT',ax,.78),0.0),.95)); above=node(ns,ln,'GREATER_THAN',rz,nl); strap=node(ns,ln,'LESS_THAN',node(ns,ln,'ABSOLUTE',node(ns,ln,'SUBTRACT',ax,node(ns,ln,'MULTIPLY_ADD',rz,-.07,.73+.07*EZ-.07*2.2))),.036)
    side_=node(ns,ln,'MULTIPLY',node(ns,ln,'GREATER_THAN',ax,1.06),node(ns,ln,'GREATER_THAN',rz,NL-.12)); cut=node(ns,ln,'MULTIPLY',above,node(ns,ln,'SUBTRACT',1.0,strap))
    b.inputs['Base Color'].default_value=(.014,.014,.017,1); b.inputs['Roughness'].default_value=.66; b.inputs['Sheen Weight'].default_value=.12; b.inputs['Sheen Roughness'].default_value=.4; b.inputs['Specular IOR Level'].default_value=.35
    w=ns.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=1.6; w.inputs['Detail'].default_value=2; ln.new(vec,w.inputs['Vector']); bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.25; bp.inputs['Distance'].default_value=.10; ln.new(w.outputs['Fac'],bp.inputs['Height']); ln.new(bp.outputs[0],b.inputs['Normal'])
    tr=ns.new('ShaderNodeBsdfTransparent'); mx=ns.new('ShaderNodeMixShader'); ln.new(cut,mx.inputs[0]); ln.new(b.outputs[0],mx.inputs[1]); ln.new(tr.outputs[0],mx.inputs[2]); ln.new(mx.outputs[0],ns['Material Output'].inputs[0]); top.data.materials.append(m); tv=sorted({i for f in [F[i] for i in bodyF if armW[F[i]].max()<.80 and handW[F[i]].max()<.1 and zt[F[i]].mean()<5.75 and zt[F[i]].mean()>-.5] for i in f}); cw=(np.clip((-rc[tv][:,1]-.75)/.25,0,1)*np.clip((rc[tv][:,2]-(EZ-4.4))/.4,0,1)*np.clip((EZ-2.75-rc[tv][:,2])/.25,0,1)); vg=top.vertex_groups.new(name='chest')
    for k_,w_ in enumerate(cw):
        if w_>0: vg.add([k_],float(w_),'REPLACE')
    sm_=top.modifiers.new('drape','SMOOTH'); sm_.vertex_group='chest'; sm_.factor=.6; sm_.iterations=1; top.modifiers.move(len(top.modifiers)-1,1); q=top.modifiers.new('t','SOLIDIFY'); q.thickness=.022
    goldm=bpy.data.materials.new('gold'); goldm.use_nodes=True; bb=goldm.node_tree.nodes['Principled BSDF']; bb.inputs['Base Color'].default_value=(.90,.58,.18,1); bb.inputs['Metallic'].default_value=1; bb.inputs['Roughness'].default_value=.18
    ef=[i for i in bodyF if isear(i)]; ev=np.array(sorted({i for k in ef for i in F[k]}))
    for sx in (1,-1):
        e_=ev[rc[ev][:,0]*sx>0]; e_=e_[rc[e_][:,2]<rc[e_][:,2].min()+.10]; c_=pb[e_].mean(0)+HR@np.array([sx*.045,-.05,0]); bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.036); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.location=c_; o.data.materials.append(goldm)
    # ---- necklace: a thin chain with a small drop ----
    qn=[]
    for k_ in range(121):
        th=2*math.pi*k_/120; d=np.array([math.sin(th),-math.cos(th),0]); fr=(1+math.cos(th))/2; z=EZ-1.30-.86*fr**3; h=rbvh.ray_cast(Vector(np.array([0,-.12,z])+d*2.6),Vector(-d)); 
        if h[0] is not None: qn.append(np.array(h[0])+np.array(h[1])*(.030 if np.array(h[1])@d>0 else -.030))
    qn=np.array(qn); 
    for _ in range(3): qn=(np.roll(qn,1,0)+2*qn+np.roll(qn,-1,0))/4
    CRt=M@RR['spine01']@M.T; CTt=M@TT['spine01']; qw=qn@CRt.T+CTt; qc=np.vstack([qw,qw[:1]]); strands('chain',qc[None],np.full(len(qc),.011),goldm)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,radius=1); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.scale=(.040,.028,.060); i_=int(np.argmin(qw[:,2])); o.location=qw[i_]+np.array([0,-.02,-.065]); o.data.materials.append(goldm)
    # ---- light and camera ----
    c=Vector((0,-.6,5.05))
    def area(loc,e,s,col): l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=s; l.color=col; L=bpy.data.objects.new('l',l); sc.collection.objects.link(L); L.location=c+Vector(loc); L.rotation_euler=(-Vector(loc)+Vector((0,0,1.4))).to_track_quat('-Z','Y').to_euler()
    area((-3.6,-7,5.2),700,2.2,(1,.88,.74)); area((5.5,-6,2.0),210,4,(1,.93,.88)); area((4.5,6,5.5),420,2.5,(.72,.84,1)); area((-5,5,4.5),260,2.5,(1,.80,.60)); area((.6,-9,4.2),170,3.0,(1,.95,.90)); area((-.8,-4.6,8.5),480,2.4,(1,.93,.84)); area((0,-5,-4.5),70,5,(.55,1,.72))
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.30,.32,.36,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.35
    cam=bpy.data.cameras.new('c'); cam.lens=200 if 'z' in sys.argv else 85; cam.sensor_width=36; cam.sensor_fit='HORIZONTAL'; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; big='z' in sys.argv; hnd='h' in sys.argv
    ct=Vector((0,-.6,6.75)) if big else Vector((0,-1.2,4.70)); dist=19.3 if big else 22.6; el=math.radians(8 if big else 15); co.location=ct+Vector((0,-dist*math.cos(el),dist*math.sin(el))); co.rotation_euler=(ct-co.location).to_track_quat('-Z','Y').to_euler()
    if hnd: ct=Vector((0,-2.2,3.0)); cam.lens=200; co.location=ct+Vector((0,-dist*math.cos(el),dist*math.sin(el))); co.rotation_euler=(ct-co.location).to_track_quat('-Z','Y').to_euler()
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
    for n in sys.argv[1].split(','): import time; t=time.time(); build(n,f'/home/claude/dealer/r_{n}.png',*( (640,640,24) if 'z' in sys.argv else (840,650,int(sys.argv[2])))); print('DONE',n,round(time.time()-t,1),flush=True)
