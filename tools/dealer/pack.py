# puts the rendered frames into the app: b_* = the whole figure (under the table), f_* = what reaches over the table edge (hands on the felt)
import cv2,numpy as np,glob,os,sys
out=sys.argv[1]; os.makedirs(out,exist_ok=True); W,H,FY=672,520,150; tot=0
for m in sorted(glob.glob('/home/claude/dealer/r_*_m.png')):
    n=os.path.basename(m)[2:-6]; im=cv2.imread(m.replace('_m.png','.png'),-1); 
    if im.shape[1]!=840 or im.shape[0]!=650: continue
    im=im.astype(np.float32)/255; im[...,:3]*=im[...,3:]; k=cv2.imread(m,-1).astype(np.float32)/255; k=k[...,0]*k[...,3]; k=np.clip(k/np.maximum(im[...,3],1e-3),0,1)[...,None]
    def save(p,q):
        q=cv2.resize(q,(W,H),interpolation=cv2.INTER_AREA); a=q[...,3:]; q=np.concatenate([q[...,:3]/np.maximum(a,1e-4),a],2); q=(np.clip(q,0,1)*255+.5).astype(np.uint8)
        if p[0]=='f': assert q[:FY,:,3].max()<12,(p,q[:FY,:,3].max()); q=q[FY:]
        cv2.imwrite(f'{out}/{p}.webp',q,[cv2.IMWRITE_WEBP_QUALITY,84]); return os.path.getsize(f'{out}/{p}.webp')
    s=save('b_'+n,im)+save('f_'+n,im*k); tot+=s; print(n,s)
print('total',tot)
