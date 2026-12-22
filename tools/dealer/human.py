# an original woman built from the CC0 MakeHuman base mesh: shape targets, own skinning, no real person used
import numpy as np, gzip, json, math
D='/tmp/mh/mpfb2/src/mpfb/data/'; E='/tmp/mh/makehuman/makehuman/data/eyes/'
V=[];VT=[];F=[];FT=[];G=[];g=None;groups={}
for l in open(D+'3dobjs/base.obj'):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt': VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g': g=p[1]
    elif p[0]=='f':
        a=[q.split('/') for q in p[1:]]; F.append([int(q[0])-1 for q in a]); FT.append([int(q[1])-1 for q in a]); G.append(g)
V=np.array(V);VT=np.array(VT);G=np.array(G)
def gv(name): return sorted({i for f,q in zip(F,G) if q==name for i in f})
def target(n):
    d=np.zeros_like(V)
    for l in gzip.open(D+'targets/'+n+'.target.gz','rt'):
        p=l.split()
        if len(p)==4 and p[0][0]!='#': d[int(p[0])]=[float(x) for x in p[1:]]
    return d
def both(n,w): return [(n.replace('$','l'),w),(n.replace('$','r'),w)]
SHAPE=[('macrodetails/caucasian-female-young',.74),('macrodetails/asian-female-young',.16),('macrodetails/african-female-young',.10),('macrodetails/universal-female-young-averagemuscle-averageweight',.72),('macrodetails/universal-female-young-averagemuscle-minweight',.28),
 ('macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions',.7)]
# her own face: soft oval, high cheeks, almond eyes, small straight nose, full calm mouth
SHAPE+=[('head/head-oval',.45),('head/head-scale-horiz-decr',.12),('head/head-fat-decr',.15),('chin/chin-width-decr',.38),('chin/chin-height-decr',.22),('chin/chin-bones-decr',.30),('chin/chin-triangle',.22),
 ('nose/nose-width1-decr',.35),('nose/nose-width2-decr',.45),('nose/nose-width3-decr',.55),('nose/nose-point-up',.22),('nose/nose-point-width-decr',.45),('nose/nose-scale-horiz-decr',.18),('nose/nose-hump-decr',.35),('nose/nose-scale-depth-decr',.15),('nose/nose-flaring-decr',.35),
 ('mouth/mouth-upperlip-volume-incr',.45),('mouth/mouth-lowerlip-volume-incr',.45),('mouth/mouth-upperlip-height-incr',.24),('mouth/mouth-lowerlip-height-incr',.22),('mouth/mouth-cupidsbow-incr',.35),('mouth/mouth-angles-up',.22),('mouth/mouth-scale-horiz-incr',.10),
 ('neck/neck-scale-horiz-decr',.25),('neck/neck-scale-vert-incr',.25),('eyebrows/eyebrows-angle-up',.12),('forehead/forehead-scale-vert-decr',.60),('head/head-scale-vert-decr',.15)]
for n,w in (('eyes/$-eye-scale-incr',.62),('eyes/$-eye-height2-decr',.10),('eyes/$-eye-corner2-up',.34),('eyes/$-eye-corner1-down',.12),('eyes/$-eye-bag-decr',.45),('cheek/$-cheek-bones-incr',.40),('cheek/$-cheek-volume-decr',.12),('cheek/$-cheek-trans-up',.25),('ears/$-ear-scale-decr',.25),('ears/$-ear-wing-decr',.3)): SHAPE+=both(n,w)
for n,w in (('hands/$-hand-fingers-length-incr',.35),('hands/$-hand-fingers-diameter-decr',.55),('hands/$-hand-scale-decr',.20),('armslegs/$-upperarm-fat-decr',.80),('armslegs/$-upperarm-scale-horiz-decr',.60),('armslegs/$-upperarm-scale-depth-decr',.60),('armslegs/$-upperarm-shoulder-muscle-decr',.85)): SHAPE+=both(n,w)
SHAPE+=[('torso/torso-scale-horiz-decr',.35),('measure/measure-shoulder-dist-decr',.45),('measure/measure-waist-circ-decr',.5),('breast/breast-trans-up',1.2),('breast/breast-dist-decr',.8),('breast/breast-point-decr',.8),('breast/breast-volume-vert-up',.3),('breast/female-young-averagemuscle-averageweight-maxcup-maxfirmness',.62)]
for n,w in SHAPE: V=V+target(n)*w
EX={k:target('expression/units/caucasian/'+k) for k in ('eye-left-closure','eye-right-closure','mouth-corner-puller','mouth-part-later','mouth-open','eye-left-slit','eye-right-slit','mouth-elevation','nose-right-elevation','eyebrows-left-up','eyebrows-right-up','eyebrows-left-down','eyebrows-right-down','eyebrows-left-inner-up','eyebrows-right-inner-up')}
C=lambda v: np.stack([v[...,0],-v[...,2],v[...,1]],-1)     # to Blender axes (x, depth, up)
# bust smoothing: a plain, even shape under the top
_q=C(V); _r=C(V)[gv('helper-l-eye')].mean(0)[2]; _s=np.clip((-_q[:,1]-.70)/.25,0,1)*np.clip((_q[:,2]-(_r-4.7))/.4,0,1)*np.clip((_r-2.55-_q[:,2])/.3,0,1)*(np.abs(_q[:,0])<1.5)
_nb={}
for f,g in zip(F,G):
    if g=='body':
        for a,b in zip(f,f[1:]+f[:1]): _nb.setdefault(a,set()).add(b); _nb.setdefault(b,set()).add(a)
_id=[i for i in np.where(_s>0)[0] if i in _nb]; _nl=[sorted(_nb[i]) for i in _id]
from scipy.sparse import csr_matrix
_ro=[a for a,n in enumerate(_nl) for _ in n]; _co=[b for n in _nl for b in n]; _S=csr_matrix((np.concatenate([np.full(len(n),1/len(n)) for n in _nl]),(_ro,_co)),(len(_id),len(V)))
_t=[np.argmin(np.where((_s>.5)&(_q[:,0]*k>.3),_q[:,1],9)) for k in (1,-1)]
for _ in range(170): V[_id]+= .7*_s[_id][:,None]*(_S@V-V[_id])
_m=np.zeros(len(V))
for k in _t: _m=np.maximum(_m,np.clip((.62-np.linalg.norm(_q-_q[k],axis=1))/.35,0,1))
for _ in range(160): V[_id]+= .8*_m[_id][:,None]*(_S@V-V[_id])
# plain round shape: the dense patch in the middle is replaced by a fitted smooth surface (_fit)
_q=C(V)
for k in (1,-1):
    _c=min((i for i in _id if _s[i]>.6 and _q[i,0]*k>.3),key=lambda i: np.mean([np.linalg.norm(V[i]-V[j]) for j in _nb[i]])); _d=np.hypot(_q[:,0]-_q[_c,0],_q[:,2]-_q[_c,2]); _ok=np.zeros(len(V),bool); _ok[_id]=True
    _B=lambda x,z: np.stack([np.ones_like(x),x,z,x*x,z*z,x*z,x**3,z**3,x*x*z,x*z*z],1); _rg=_ok&(_d>.30)&(_d<.75)&(_q[:,1]<_q[_c,1]+.75); _co=np.linalg.lstsq(_B(_q[_rg,0]-_q[_c,0],_q[_rg,2]-_q[_c,2]),_q[_rg,1],rcond=None)[0]
    _in=_ok&(_d<.52)&(_q[:,1]<_q[_c,1]+.6); _w=np.clip((.52-_d[_in])/.2,0,1); _y=_B(_q[_in,0]-_q[_c,0],_q[_in,2]-_q[_c,2])@_co; _q[_in,1]=_q[_in,1]*(1-_w)+_y*_w; _dx=_q[:,0]-k*.60; _dz=_q[:,2]-(_r-3.20); _q[:,1]-=np.where(_ok,.62*np.exp(-(np.abs(_dx/.47)**2.3+np.where(_dz>0,np.abs(_dz/.62)**1.9,np.abs(_dz/.42)**2.3))),0)      # sits high, supported by the waistcoat
V[:,2]=-_q[:,1]
# ---- skeleton ----
B=json.load(open(D+'rigs/standard/rig.default.json')); W=json.load(open(D+'rigs/standard/weights.default.json'))['weights']
JV={n:gv(n) for n in set(G) if n.startswith('joint')}
def jpos(h,v): return v[JV[h['cube_name']]].mean(0) if h['strategy']=='CUBE' else v[h['vertex_indices']].mean(0) if h['strategy']=='MEAN' else v[h['vertex_index']]
def rot(ax,deg):
    ax=np.array(ax,float); ax/=np.linalg.norm(ax); a=math.radians(deg); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+math.sin(a)*K+(1-math.cos(a))*K@K
order=[];
def visit(b):
    if b in order: return
    if B[b].get('parent'): visit(B[b]['parent'])
    order.append(b)
for b in B: visit(b)
WM=np.zeros((len(V),len(order)))
for j,b in enumerate(order):
    for i,w in W.get(b,[]):
        if i<len(V): WM[i,j]=w
s=WM.sum(1); WM[s>0]/=s[s>0][:,None]
def pose(v,P,LQ={}):   # P: bone -> world-space rotation matrix (applied after the parent's), returns posed vertices + bone matrices
    R={};T={}
    for b in order:
        h=jpos(B[b]['head'],v); par=B[b].get('parent')
        Rp=R[par] if par else np.eye(3); hp=(Rp@h+T[par]) if par else h
        R[b]=(P[b]@Rp if b in P else Rp)@LQ.get(b,np.eye(3)); T[b]=hp-R[b]@h
    out=np.zeros_like(v); un=WM.sum(1)==0
    for j,b in enumerate(order):
        w=WM[:,j]; k=w>0
        if k.any(): out[k]+=w[k][:,None]*(v[k]@R[b].T+T[b])
    out[un]=v[un]@R['head'].T+T['head'] if 'head' in R else v[un]
    return out,R,T
