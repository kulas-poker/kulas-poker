import bpy, numpy as np, math, sys, random, time
from mathutils import Quaternion, Vector, Matrix
D='./'   # run in this order, in one folder: tex.py, sim2.py, scene.py, snd.py, post.py
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; FPS=48; sc.render.fps=FPS
T_K,T_P=2.0,2.5; KF,PF=int(T_K*FPS),int(T_P*FPS); T_FAN=3.35; T_END=6.6
d=np.load(D+'sim.npz')['d']; NF=int(T_END*FPS)+2
R=random.Random(4)
def mat(n): m=bpy.data.materials.new(n); m.use_nodes=True; return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def img(n,ns,cs='sRGB'):
    t=ns.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(D+n); t.image.colorspace_settings.name=cs; return t
def linear(o,interp='LINEAR'):
    for fc in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
        for k in fc.keyframe_points: k.interpolation=interp
def scratch(ns,ln,b,base,amt,scale=6):   # uneven gloss: smudges and fine wear
    n=ns.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=8; tc=ns.new('ShaderNodeTexCoord'); ln.new(tc.outputs['Object'],n.inputs['Vector'])
    r=ns.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=base-amt; r.inputs['To Max'].default_value=base+amt; ln.new(n.outputs['Fac'],r.inputs['Value']); ln.new(r.outputs['Result'],b.inputs['Roughness']); return n
# ---- chip mesh with bevel + UV ----
def chipmesh(name,r,h,bev,seg=56,uvside=True):
    prof=[(r-bev,h/2)]+[(r-bev+bev*math.sin(a),h/2-bev+bev*math.cos(a)) for a in (math.pi/6,math.pi/3,math.pi/2)]
    prof+= [(x,-z) for x,z in reversed(prof[1:])]+[(r-bev,-h/2)]
    v=[];f=[];uv=[]
    for x,z in prof:
        for i in range(seg): a=i*2*math.pi/seg; v.append((x*math.cos(a),x*math.sin(a),z))
    F=768/832
    top=lambda i,x,s=1:(.5+x/r*.5*math.cos(i*2*math.pi/seg)*s,(1-F)+F*(.5+x/r*.5*math.sin(i*2*math.pi/seg)))
    f.append(list(range(seg))); uv.append([top(i,r-bev) for i in range(seg)])
    n=len(prof)
    for k in range(n-1):
        for i in range(seg):
            j=(i+1)%seg; f.append([k*seg+j,k*seg+i,(k+1)*seg+i,(k+1)*seg+j]); y0,y1=(1-F)*(1-k/(n-1))*.96+.002,(1-F)*(1-(k+1)/(n-1))*.96+.002
            uv.append([((i+1)/seg,y0),(i/seg,y0),(i/seg,y1),((i+1)/seg,y1)])
    f.append([ (n-1)*seg+i for i in reversed(range(seg))]); uv.append([top(i,r-bev,-1) for i in reversed(range(seg))])
    m=bpy.data.meshes.new(name); m.from_pydata(v,[],f); u=m.uv_layers.new(); u.data.foreach_set('uv',[c for p in uv for q in p for c in q])
    m.polygons.foreach_set('use_smooth',[True]*len(f)); m.polygons[0].use_smooth=False; m.polygons[len(f)-1].use_smooth=False; m.update(); return m
base=[]
for n in ['red','blue','green','black','orange']:
    m,ns,ln,b=mat(n); t=img(f'chip_{n}.png',ns); ln.new(t.outputs['Color'],b.inputs['Base Color']); nz=scratch(ns,ln,b,.42,.16,4)
    b.inputs['Coat Weight'].default_value=.25; b.inputs['Coat Roughness'].default_value=.18; b.inputs['Specular IOR Level'].default_value=.45
    bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.02; n2=ns.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=60; tc=ns.new('ShaderNodeTexCoord'); ln.new(tc.outputs['Object'],n2.inputs['Vector']); ln.new(n2.outputs['Fac'],bp.inputs['Height']); ln.new(bp.outputs['Normal'],b.inputs['Normal'])
    me=chipmesh('chip_'+n,.8,.2,.03); me.materials.append(m); base.append(me)
S=d.shape[0]
for i in range(d.shape[1]):
    o=bpy.data.objects.new(f'c{i}',base[R.choice([0,0,1,1,2,2,3,3,4])]); sc.collection.objects.link(o); o.rotation_mode='QUATERNION'; pq=None; last=None
    ok=np.where(~np.isnan(d[:,i,0]))[0]; f0,f1=int(ok[0]),int(ok[-1])   # poured in at f0, cut away at f1 (or stays to the end)
    lastf=NF-1 if f1==S-1 else f1; prev=None; lf=f0
    def key(f,p,q): o.location=p[:3]; o.rotation_quaternion=q; o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_quaternion',frame=f)
    for f in range(f0,lastf+1):
        p=d[min(f,f1),i]; q=Quaternion([float(v) for v in p[3:7]])
        if prev is None: key(f,p,q); prev=(p,q); lf=f; continue
        if q.dot(prev[1])<0: q.negate()
        if np.abs(p[:3]-prev[0][:3]).max()>2e-3 or max(abs(a-b) for a,b in zip(q,prev[1]))>2e-3 or f==lastf:
            if lf<f-1: key(f-1,*prev)
            key(f,p,q); prev=(p,q); lf=f
    def scale(f,v): o.scale=(v,)*3; o.keyframe_insert('scale',frame=f)
    if f0>0: scale(f0-1,0); scale(f0,1)
    if lastf<NF-1: scale(lastf,1); scale(lastf+1,0)
    linear(o)
# ---- gold ----
def gold(n,rough=.16,amt=.07,col=(.93,.52,.11,1)):
    m,ns,ln,b=mat(n); b.inputs['Base Color'].default_value=col; b.inputs['Metallic'].default_value=1; scratch(ns,ln,b,rough,amt,3)
    bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.05; bp.inputs['Distance'].default_value=.03; n2=ns.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=2.2; n2.inputs['Detail'].default_value=3; tc=ns.new('ShaderNodeTexCoord'); ln.new(tc.outputs['Object'],n2.inputs['Vector']); ln.new(n2.outputs['Fac'],bp.inputs['Height']); ln.new(bp.outputs['Normal'],b.inputs['Normal']); return m
G=gold('gold')
me=chipmesh('big',3.3,.5,.09,160); m,ns,ln,b=mat('bigface'); t=img('gold_mask.png',ns,'Non-Color'); tc=ns.new('ShaderNodeTexCoord'); mp=ns.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/6.6,1/6.6,1); mp.inputs['Location'].default_value=(.5,.5,0); ln.new(tc.outputs['Object'],mp.inputs['Vector']); ln.new(mp.outputs['Vector'],t.inputs['Vector'])
mx=ns.new('ShaderNodeMix'); mx.data_type='RGBA'; ln.new(t.outputs['Color'],mx.inputs[0]); mx.inputs[6].default_value=(.006,.006,.008,1); mx.inputs[7].default_value=(.93,.52,.11,1); ln.new(mx.outputs[2],b.inputs['Base Color']); ln.new(t.outputs['Color'],b.inputs['Metallic']); scratch(ns,ln,b,.2,.07,3); b.inputs['Coat Weight'].default_value=.08; b.inputs['Coat Roughness'].default_value=.1
bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.6; bp.inputs['Distance'].default_value=.04; ln.new(t.outputs['Color'],bp.inputs['Height']); ln.new(bp.outputs['Normal'],b.inputs['Normal'])
me.materials.append(m); me.materials.append(G); me.polygons.foreach_set('material_index',[0]+[1]*(len(me.polygons)-1)); big=bpy.data.objects.new('big',me); sc.collection.objects.link(big); big.location=(0,0,.25)
# ---- letters: pointed, leaning right (the same shapes as in the app) ----
def glyph(name,loops,h=3.95,depth=.30):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=depth; cu.bevel_depth=.085; cu.bevel_resolution=4; cu.offset=-.05
    k=h/130
    for L in loops:
        sp=cu.splines.new('POLY'); sp.points.add(len(L)-1); sp.use_cyclic_u=True
        for q,(x,y) in zip(sp.points,L): X=(x-46)-.24*(y-50); q.co=(X*k,-(y-51)*k,0,1)
    cu.materials.append(G); o=bpy.data.objects.new(name,cu); sc.collection.objects.link(o); return o
def bez(a,b,c,e,n=18): return [tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*e[i] for i in (0,1)) for t in [j/n for j in range(1,n+1)]]
K=glyph('K',[[(6,-14),(33,2),(33,40),(80,-14),(67,22),(47,50),(90,114),(59,105),(33,68),(33,98),(-2,116),(6,95),(6,8)]])
Pg=glyph('P',[[(6,-14),(54,-5)]+bez((54,-5),(100,2),(98,60),(50,60))+[(35,60),(35,98),(-2,116),(6,95),(6,8)],[(35,16),(50,16)]+bez((50,16),(66,18),(66,42),(50,44))+[(35,44)]])
ZK,ZP=.5+.385,.5+.385+.16
def keys(o,ks):
    for t,l,r in ks: o.location=l; o.rotation_euler=[math.radians(a) for a in r]; f=t*FPS; o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_euler',frame=f)
    linear(o)
kx,px=-.86,1.16
keys(K,[(0,(kx-1.5,3,70),(40,-20,30)),(T_K-.30,(kx-.8,1.4,36),(34,-16,22)),(T_K-.12,(kx-.25,.45,14),(14,-7,8)),(T_K,(kx,.05,ZK),(0,0,0)),(T_K+.045,(kx,.05,ZK+.42),(3,2,-1)),(T_K+.10,(kx,.05,ZK),(0,0,0)),(9,(kx,.05,ZK),(0,0,0))])
keys(Pg,[(0,(px+1,-70,30),(-70,10,-30)),(T_P-.30,(px+.8,-38,19),(-60,8,-24)),(T_P-.12,(px+.3,-13,8.5),(-28,4,-9)),(T_P,(px,-.05,ZP),(0,0,0)),(T_P+.045,(px,-.05,ZP+.38),(-3,-2,1)),(T_P+.10,(px,-.05,ZP),(0,0,0)),(9,(px,-.05,ZP),(0,0,0))])
# ---- cards ----
ranks=['2','3','4','5','6','7','8','9','10','J','Q','K','A']; CW,CHH=3.05,4.27
def cardmesh(r):
    rad=.17; pts=[]
    for cx,cy,a0 in ((CW/2-rad,CHH/2-rad,0),(-CW/2+rad,CHH/2-rad,90),(-CW/2+rad,-CHH/2+rad,180),(CW/2-rad,-CHH/2+rad,270)):
        for j in range(7): a=math.radians(a0+j*15); pts.append((cx+rad*math.cos(a),cy+rad*math.sin(a)))
    n=len(pts); v=[(x,y,.014) for x,y in pts]+[(x,y,-.014) for x,y in pts]; f=[list(range(n)),list(reversed(range(n,2*n)))]+[[i,n+i,n+(i+1)%n,(i+1)%n] for i in range(n)]
    m=bpy.data.meshes.new('card'+r); m.from_pydata(v,[],f); u=m.uv_layers.new(); vi=[0]*len(m.loops); m.loops.foreach_get('vertex_index',vi)
    u.data.foreach_set('uv',[c for q in vi for c in (v[q][0]/CW+.5,v[q][1]/CHH+.5)])
    mt,ns,ln,b=mat('card'+r); t=img(f'card_{r}.png',ns); ln.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.5; b.inputs['Specular IOR Level'].default_value=.3; b.inputs['Coat Weight'].default_value=.04; b.inputs['Coat Roughness'].default_value=.25
    bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.06; bp.inputs['Distance'].default_value=.01; vz=ns.new('ShaderNodeTexVoronoi'); vz.inputs['Scale'].default_value=26; tc=ns.new('ShaderNodeTexCoord'); ln.new(tc.outputs['Object'],vz.inputs['Vector']); ln.new(vz.outputs['Distance'],bp.inputs['Height']); ln.new(bp.outputs['Normal'],b.inputs['Normal']); m.materials.append(mt); return m
RAD=6.75; ease=lambda x:1-(1-x)**3
for i,r in enumerate(ranks):
    o=bpy.data.objects.new('card'+r,cardmesh(r)); sc.collection.objects.link(o); o.rotation_mode='XYZ'
    A0,A1=-79,-79+158*i/12; t0=T_FAN; dur=.40+.075*i
    for f in range(int((t0-.55)*FPS),NF):
        t=f/FPS; q=max(0,min(1,(t-t0)/dur)); ang=A0+(A1-A0)*ease(q); s=max(0,min(1,(t-(t0-.5))/.5)); s=ease(s); a=math.radians(ang)
        lift=math.sin(math.pi*min(1,q*1.0))*.10*(1 if i else 0)
        off=(1-s)*16
        o.location=(math.sin(a)*RAD-off,math.cos(a)*RAD-off*.25,.03+i*.031+lift+(1-s)*.6); tilt=math.radians(.55)
        o.rotation_euler=(0,tilt,-a+(1-s)*.9); o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_euler',frame=f)
    o.location=(-60,0,-5); o.keyframe_insert('location',frame=0); o.keyframe_insert('location',frame=int((t0-.55)*FPS)-1); linear(o)
# ---- title: gold foil pressed into the felt ----
cu=bpy.data.curves.new('title','FONT'); cu.font=bpy.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'); cu.body='KULAS POKER'; cu.size=2.05; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.space_character=1.04; cu.extrude=.05; cu.bevel_depth=.022; cu.bevel_resolution=2; cu.materials.append(gold('gold2',.24,.08))
ti=bpy.data.objects.new('title',cu); sc.collection.objects.link(ti); ti.location=(0,-6.9,.03)
bpy.context.view_layer.update(); k=16.6/ti.dimensions.x; ti.scale=(k,k*1.12,1)
for f,h in ((0,True),(KF+3,False)): ti.hide_render=h; ti.keyframe_insert('hide_render',frame=f)
# ---- felt ----
bpy.ops.mesh.primitive_plane_add(size=240); fl=bpy.context.object; m,ns,ln,b=mat('felt'); tc=ns.new('ShaderNodeTexCoord')
n1=ns.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=9; n1.inputs['Detail'].default_value=10; n1.inputs['Roughness'].default_value=.8; n2=ns.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=.35; n2.inputs['Detail'].default_value=4
for n in (n1,n2): ln.new(tc.outputs['Object'],n.inputs['Vector'])
cr=ns.new('ShaderNodeMix'); cr.data_type='RGBA'; cr.inputs[6].default_value=(.003,.034,.016,1); cr.inputs[7].default_value=(.008,.085,.040,1); ma=ns.new('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=.6; ln.new(n1.outputs['Fac'],ma.inputs[0]); mb=ns.new('ShaderNodeMath'); mb.operation='MULTIPLY'; mb.inputs[1].default_value=.4; ln.new(n2.outputs['Fac'],mb.inputs[0]); ln.new(mb.outputs[0],ma.inputs[2]); ln.new(ma.outputs[0],cr.inputs[0]); ln.new(cr.outputs[2],b.inputs['Base Color'])
b.inputs['Roughness'].default_value=.95; b.inputs['Sheen Weight'].default_value=.35; b.inputs['Sheen Roughness'].default_value=.4; b.inputs['Specular IOR Level'].default_value=.15
bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.5; bp.inputs['Distance'].default_value=.05; ln.new(n1.outputs['Fac'],bp.inputs['Height']); ln.new(bp.outputs['Normal'],b.inputs['Normal']); fl.data.materials.append(m)
# ---- light: warm table lamp, cool rim, strips that show up in the gold ----
def area(loc,to,sx,sy,e,col,spread=180):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=col; l.spread=math.radians(spread); o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
key=area((-7,9,26),(0,-.5,0),7,7,7000,(1,.80,.57),62)
rim=area((17,15,11),(0,0,0),3,14,2400,(.55,.72,1),120)
area((-19,-6,9),(0,0,1),2,12,1100,(1,.62,.32),120)
area((1,13,27),(0,0,0),16,9,650,(1,.88,.70),60)
sweep=area((0,0,17),(0,0,0),1.2,22,0,(1,.93,.8),60)
for t,x,e in ((0,-26,0),(4.7,-24,0),(4.8,-22,2600),(5.65,20,2600),(5.75,24,0)):
    sweep.location=(x,-2,13); sweep.rotation_euler=(Vector((x*.35,-2,0))-Vector((x,-2,13))).to_track_quat('-Z','Y').to_euler(); f=t*FPS; sweep.keyframe_insert('location',frame=f); sweep.keyframe_insert('rotation_euler',frame=f); sweep.data.energy=e; sweep.data.keyframe_insert('energy',frame=f)
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.10,.13,.18,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.10
# ---- camera ----
cam=bpy.data.cameras.new('cam'); co=bpy.data.objects.new('cam',cam); sc.collection.objects.link(co); sc.camera=co; cam.sensor_fit='HORIZONTAL'; cam.sensor_width=36; cam.lens=50; cam.dof.use_dof=True; cam.dof.aperture_fstop=.30
sm=lambda x:(lambda q:q*q*(3-2*q))(max(0,min(1,x)))
def lerp(a,b,t): return a+(b-a)*t
rs=random.Random(2); ph=[rs.uniform(0,6.28) for _ in range(12)]
for f in range(NF):
    t=f/FPS; u=sm((t-2.55)/1.15); v=sm(t/2.2)
    dist=lerp(lerp(23,20.5,v),31.2,u)-1.1*sm((t-3.8)/2.8); el=math.radians(lerp(lerp(46,50,v),68,u)); az=math.radians(lerp(lerp(-9,-3,v),0,u)); tgt=Vector((0,lerp(.3,.75,u),lerp(1.2,0,u)))
    dr=Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el))); loc=tgt+dr*dist
    j=.035*Vector((math.sin(t*1.7+ph[0])+.5*math.sin(t*3.9+ph[1]),math.sin(t*1.3+ph[2])+.5*math.sin(t*4.3+ph[3]),0))
    for h,a in ((T_K,.34),(T_P,.42)):
        if t>=h: e=a*math.exp(-(t-h)*8.5); j+=e*Vector((math.sin((t-h)*88+1),math.sin((t-h)*101+2),.8*math.sin((t-h)*79)))
    co.location=loc+j; co.rotation_euler=(tgt+j*.35-co.location).to_track_quat('-Z','Y').to_euler(); co.keyframe_insert('location',frame=f); co.keyframe_insert('rotation_euler',frame=f)
    cam.dof.focus_distance=(co.location-Vector((0,0,lerp(1.8,.8,u)))).length; cam.dof.keyframe_insert('focus_distance',frame=f)
linear(co)
# ---- render ----
r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.use_adaptive_sampling=True; c.adaptive_threshold=.035; c.adaptive_min_samples=12; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=5; c.diffuse_bounces=2; c.glossy_bounces=3; c.transmission_bounces=0; c.caustics_reflective=False; c.sample_clamp_indirect=4; c.use_light_tree=True
r.use_motion_blur=True; r.motion_blur_shutter=1.0; r.use_persistent_data=True; r.image_settings.file_format='PNG'; r.image_settings.color_depth='16'; r.threads_mode='FIXED'; r.threads=2
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=-.12
W,H,SP=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]); r.resolution_x=W; r.resolution_y=H; c.samples=SP; out=sys.argv[4]
fr=[int(float(x)*FPS) for x in sys.argv[5].split(',')] if ',' in sys.argv[5] or '.' in sys.argv[5] else list(range(int(sys.argv[5].split('-')[0]),int(sys.argv[5].split('-')[1]),int(sys.argv[5].split('-')[2])))
import os; os.makedirs(out,exist_ok=True)
for f in fr:
    fn=f'{out}/{f:04d}.png'
    if os.path.exists(fn): continue
    t0=time.time(); sc.frame_set(f); r.filepath=fn; bpy.ops.render.render(write_still=True); print('F',f,round(time.time()-t0,1),flush=True)
