import cv2,numpy as np,glob,subprocess,sys
W,H,out,crf=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
fs=sorted(glob.glob('final/*.png')); n=len(fs)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); r=np.hypot((xx-W/2)/(W*.62),(yy-H*.47)/(H*.62)); vig=np.clip(1-.42*np.clip(r-.55,0,1)**1.6,0,1); vig=(np.dstack([vig]*3)*255).astype(np.uint8)
rg=np.random.default_rng(1); s=W/720
grain=[]
for _ in range(9):
    g=cv2.GaussianBlur(rg.normal(0,1,(H,W)).astype(np.float32),(0,0),.7*s); g=g/g.std()*1.3; grain.append(np.clip(np.dstack([g]*3)+128,0,255).astype(np.uint8))
lut=np.arange(256,dtype=np.float32)/255; lut=np.clip(lut+.0*np.sin((lut-.5)*2*np.pi),0,1); lut=(lut*255).astype(np.uint8)
p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-i','snd.wav','-c:v','libx264','-profile:v','high','-preset','slow','-crf',crf,'-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',out],stdin=subprocess.PIPE)
for i,f in enumerate(fs):
    im=cv2.imread(f)
    if (W,H)!=(im.shape[1],im.shape[0]): im=cv2.resize(im,(W,H),interpolation=cv2.INTER_LANCZOS4)
    q=cv2.resize(im,(W//4,H//4),interpolation=cv2.INTER_AREA); hi=cv2.subtract(q,(188,188,188,0)); b=cv2.addWeighted(cv2.GaussianBlur(hi,(0,0),4*s),.8,cv2.GaussianBlur(hi,(0,0),16*s),1.0,0); b=cv2.multiply(b,np.array([.72,.9,1.1,0]),dtype=cv2.CV_8U)
    im=cv2.addWeighted(im,1,cv2.resize(b,(W,H)),.14,0)
    # highlights of the gold stay golden instead of turning white (only warm pixels)
    g=im.astype(np.int16); warm=np.clip((g[...,2]-g[...,0]-14)/40.,0,1)*np.clip((g[...,2]-200)/50.,0,1)*np.clip((g[...,1]-130)/50.,0,1); im=np.clip(im-np.dstack([warm*70,warm*24,warm*0]),0,255).astype(np.uint8)
    im=cv2.multiply(im,vig,scale=1/255); im=cv2.LUT(im,lut)
    im=cv2.subtract(cv2.add(im,grain[(i*5)%9]),(128,128,128,0)) if False else np.clip(im.astype(np.int16)+grain[(i*5)%9]-128,0,255).astype(np.uint8)
    k=min(1,(i+1)/7,(n-i)/9)
    if k<1: im=cv2.convertScaleAbs(im,alpha=k)
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
