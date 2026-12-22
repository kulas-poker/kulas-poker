# finds a natural "fingers interlaced" grip: moves both hands until the fingers lie between each other without cutting through the skin
import sys; sys.argv=['x']
from lady import *
from scipy.optimize import differential_evolution
import json
FACE={}
for s in 'LR':
    ids=np.where((wg([b for b in order if b.endswith('.'+s) and b.startswith(('wrist','finger','metacarpal'))])>.6))[0]; st=set(ids.tolist()); fs=[F[i] for i in bodyF if all(k in st for k in F[i])]; m={i:k for k,i in enumerate(ids)}; FACE[s]=(ids,[[m[k] for k in f] for f in fs])
tips={s:[J(f'finger{f}-3.{s}','tail') for f in range(1,6)] for s in 'LR'}
HB={s:[b for b in order if b.endswith('.'+s) and b.startswith(('wrist','finger','metacarpal'))] for s in 'LR'}
def hand(s,W,H,N,ang,spr,th):   # posed hand vertices + bone matrices
    hh,l,n=HAND[s]; H=n1(H); N=n1(N-H*(N@H)); R0=np.stack([H,np.cross(H,N),N],1)@np.stack([hh,np.cross(hh,n),n],1).T
    LQ=hand_local(s,0,(np.vstack([np.tile(ang,(4,1))+np.outer([-1.5,-.5,.5,1.5],[1.5,1.5,0]),th]),np.array(spr))); LQ['wrist.'+s]=np.eye(3); R={};T={}; w0=J('wrist.'+s)
    for b in HB[s]:
        h=J(b); par=B[b]['parent']
        if b=='wrist.'+s: R[b]=R0; T[b]=np.array(W)-R0@w0; continue
        Rp=R[par]; R[b]=Rp@LQ.get(b,np.eye(3)); T[b]=Rp@h+T[par]-R[b]@h
    ids=FACE[s][0]; o=np.zeros((len(ids),3)); ww=np.zeros(len(ids))
    for b in HB[s]:
        w=WM[ids,order.index(b)]; k=w>0; o[k]+=w[k][:,None]*(REST[ids[k]]@R[b].T+T[b]); ww+=w
    tp=[R[f'finger{f}-3.{s}']@tips[s][f-1]+T[f'finger{f}-3.{s}'] for f in range(1,6)]
    return o/ww[:,None],R,np.array(tp),T
def setup(x):
    g,fw,dl,toe,m,pi,d,sp,tl,tr,sl=x; t=math.radians(toe); out={}
    for s,k,o in (('L',1,1),('R',-1,-1)):
        H=np.array([-k*math.sin(t),0,math.cos(t)]); N=np.array([-k*math.cos(t),0,-math.sin(t)]); W=np.array([k*g,o*dl/2,-fw]); th=np.array([tl if s=='L' else tr,8,12]); spr=[sp*1.5+sl,sp*.5,-sp*.5,-sp*1.5-sl]; out[s]=(W,H,N,np.array([m,pi,d]),spr,th)
    return out
def cost(x,full=False):
    S=setup(x); r={s:hand(s,*S[s]) for s in 'LR'}; c=0; pen=0
    for a,b in (('L','R'),('R','L')):
        bv_=BVHTree.FromPolygons([Vector(q) for q in r[b][0]],FACE[b][1]); P_=r[a][0][::2]
        for q in P_:
            h=bv_.find_nearest(Vector(q),.35)
            if h[0] is None: continue
            sd=(Vector(q)-h[0]).dot(h[1])
            if sd<-.012 and sd>-.16: pen+=(sd+.012)**2
        for i in range(1,5):
            q=r[a][2][i]; h=bv_.find_nearest(Vector(q),1.5)
            if h[0] is None: c+=1; continue
            sd=(Vector(q)-h[0]).dot(h[1]); c+=1.2*max(0,abs(sd-.05)-.03)**2*10
            Nb=S[b][2]; kn=r[b][1][f'finger{i+1}-1.{b}']@J(f'finger{i+1}-1.{b}')+r[b][3][f'finger{i+1}-1.{b}']; dors=(q-kn)@(-n1(Nb)); c+=6*max(0,.10-dors)**2      # the tips rest on the back of the other hand
    c+=pen*9; c+=.3*max(0,x[0]-.30)**2*10+((x[4]-55)/60)**2*.05+((x[5]-62)/60)**2*.05+((x[6]-25)/50)**2*.05
    return (c,pen,r,S) if full else c
if __name__=='__main__':
    import multiprocessing as mp; mp.set_start_method('fork')
    t=__import__('time').time(); x0=[.35,.8,.12,15,55,60,25,3,0,0,0]; print(cost(x0),__import__('time').time()-t)
    res=differential_evolution(cost,[(.12,.60),(.4,1.2),(.06,.24),(-5,40),(25,85),(35,95),(5,50),(-2,8),(-25,25),(-25,25),(-3,4)],maxiter=170,popsize=12,seed=3,workers=2,updating='deferred',polish=False,tol=1e-4)
    print(res.x.round(3).tolist(),res.fun,cost(res.x,True)[1]); json.dump(res.x.tolist(),open('clasp.json','w'))
