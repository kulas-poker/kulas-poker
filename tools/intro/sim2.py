import pybullet as p, numpy as np, math, random
FPS=48; SUB=20; DT=1/(FPS*SUB); G=170
T_K,T_P,T_END=2.0,2.5,5.4; N=270; CR,CH=.8,.2
KF,PF,END=int(T_K*FPS),int(T_P*FPS),int(T_END*FPS)
def bad(x,y,m=0):
    if x!=x: return False
    r=math.hypot(x,y); a=abs(math.degrees(math.atan2(x,y)))
    return r<4.3+m or (r<9.7+m and a<104) or (abs(x)<9.3+m and -9.2-m<y<-5.0+m)
def target(rnd,left):
    if rnd.random()<.46:                       # out of the picture (past the camera / off the table edge)
        a=rnd.uniform(0,2*math.pi); return 30*math.cos(a),30*math.sin(a)-4
    while True:
        x=rnd.uniform(0,10.2)*(-1 if (left if rnd.random()<.8 else not left) else 1); y=rnd.choice([rnd.uniform(-19,-9.8),rnd.uniform(-19,-9.8),rnd.uniform(10,19)])
        if not bad(x,y,.7): return x,y
gone=set()
def run(tg,times,spin):
    c=p.connect(p.DIRECT); p.setGravity(0,0,-G); p.setTimeStep(DT); p.setPhysicsEngineParameter(numSolverIterations=40)
    pl=p.createMultiBody(0,p.createCollisionShape(p.GEOM_BOX,halfExtents=[200,200,2]),basePosition=[0,0,-2]); p.changeDynamics(pl,-1,lateralFriction=.9,restitution=.25,rollingFriction=.02)
    big=p.createMultiBody(0,p.createCollisionShape(p.GEOM_CYLINDER,radius=3.3,height=.5),basePosition=[0,0,.25]); p.changeDynamics(big,-1,lateralFriction=.7,restitution=.2)
    walls=[]
    ws=p.createCollisionShape(p.GEOM_BOX,halfExtents=[.2,1.6,6])
    for k in range(16):
        a=k*math.pi/8; walls.append(p.createMultiBody(0,ws,basePosition=[5.6*math.cos(a),5.6*math.sin(a),6],baseOrientation=p.getQuaternionFromEuler([0,0,a])))
    lb=[p.createMultiBody(0,p.createCollisionShape(p.GEOM_BOX,halfExtents=h),basePosition=[0,0,-50]) for h in ([1.3,1.9,.35],[1.2,1.9,.35])]
    cs=p.createCollisionShape(p.GEOM_CYLINDER,radius=CR,height=CH)
    rnd=random.Random(9); ids=[]; rel=[]
    for i in range(N):
        a=rnd.uniform(0,6.28); r=2.6*math.sqrt(rnd.random())
        b=p.createMultiBody(1,cs,basePosition=[300+i*3,0,1]); p.changeDynamics(b,-1,lateralFriction=.55,restitution=.22,linearDamping=.03,angularDamping=.05,rollingFriction=.004,spinningFriction=.01)
        ids.append(b); rel.append((i*.0052,[r*math.cos(a),r*math.sin(a),24],p.getQuaternionFromEuler([rnd.uniform(-1,1),rnd.uniform(-1,1),a])))
    out=np.full((END+1,N,7),np.nan,np.float32); started=[False]*N; launched=[None]*N; fly=[None]*N; heap=None
    for f in range(END+1):
        for s in range(SUB):
            t=f/FPS+s*DT
            for i in range(N):
                if started[i] is False and t>=rel[i][0]:
                    started[i]=True; p.resetBasePositionAndOrientation(ids[i],rel[i][1],rel[i][2]); p.resetBaseVelocity(ids[i],[rnd.uniform(-3,3),rnd.uniform(-3,3),-45],[rnd.uniform(-9,9) for _ in range(3)])
            if heap is None and t>=T_K-DT/2:
                heap=[p.getBasePositionAndOrientation(b)[0] for b in ids]
                for w in walls: p.removeBody(w)
                for i,(x,y,z) in enumerate(heap):
                    k=x<.35 or (z>2.2); d=math.dist((x,y,z),(-.8,0,1)) if k else math.dist((x,y,z),(1,-1.5,1))
                    launched[i]=((T_K if k else T_P)+max(0,d-1.2)/150, k)
            if heap is not None:
                for i in range(N):
                    if launched[i] and t>=launched[i][0]:
                        k=launched[i][1]; launched[i]=None
                        if i in gone: started[i]=None; p.resetBasePositionAndOrientation(ids[i],[400+i*3,0,1],[0,0,0,1]); continue
                        (x,y,z)=p.getBasePositionAndOrientation(ids[i])[0]; tx,ty=tg[i][0 if k else 1]; T=times[i]
                        p.resetBaseVelocity(ids[i],[(tx-x)/T,(ty-y)/T,G*T/2-z/T],spin[i]); p.setCollisionFilterGroupMask(ids[i],-1,4,1); fly[i]=t+T*.93
                for i in range(N):
                    if fly[i] and t>=fly[i]: fly[i]=None; p.setCollisionFilterGroupMask(ids[i],-1,1,1|4)
                if t>=T_K+.03: p.resetBasePositionAndOrientation(lb[0],[-.8,.1,.86],[0,0,0,1])
                if t>=T_P+.03: p.resetBasePositionAndOrientation(lb[1],[.95,-.05,.9],[0,0,0,1])
            p.stepSimulation()
        for i,b in enumerate(ids):
            if started[i]: o=p.getBasePositionAndOrientation(b); out[f,i]=(*o[0],o[1][3],*o[1][:3])
    p.disconnect(); return out
R=random.Random(3)
tg=[(target(R,True),target(R,False)) for _ in range(N)]; times=[R.uniform(.42,.85) for _ in range(N)]
spin=[[R.uniform(-28,28),R.uniform(-28,28),R.uniform(-12,12)] for _ in range(N)]
best=None
for it in range(6):
    out=run(tg,times,spin); L=out[-1]; b=[i for i in range(N) if i not in gone and bad(L[i,0],L[i,1])]
    vis=int(((abs(L[:,0])<10)&(abs(L[:,1])<19)).sum()); h=out[KF-2]; print(it,'bad',len(b),'vis',vis,'heap h %.1f r90 %.1f'%(np.percentile(h[:,2],97),np.percentile(np.hypot(h[:,0],h[:,1]),90)),'mov %.2f'%np.nanmax(np.abs(out[-1,:,:3]-out[-6,:,:3])),flush=True)
    if best is None or len(b)<best: best=len(b); np.savez('sim.npz',d=out)
    if not b: break
    gone|=set(b)
