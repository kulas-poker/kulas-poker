// KULAS POKER: the dealer's shuffles. Real bending cards in 3D on a canvas: 12 techniques put together into 20 routines,
// a different one for each hand (the same on every phone), then the loop starts again.
(function(){
const N=30, W=1, H=1.4, TH=.013, TAU=Math.PI*2;                 // cards in the deck (thicker than real ones, so 30 look like 52)
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t, sm=t=>{t=cl(t);return t*t*(3-2*t)}, out=t=>1-Math.pow(1-cl(t),3), inn=t=>cl(t)**2.4;
const seg=(t,a,b)=>cl((t-a)/(b-a));
const rnd=i=>{const x=Math.sin(i*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const deck=i=>({x:0,y:0,z:i*TH,rx:0,ry:0,rz:0,b:0});            // b = how much the card is bent (radians along its width)
// every technique starts and ends with a squared deck: f(t 0..1, card i counted from the bottom) -> where the card is
const M={
  riffle(t,i,o={}){ // halves side by side, thumbs lift the inner edges, cards fall in turn, push together
    const s=i%2?1:-1, j=i>>1, k=i/(N-1), sp=.62, split=sm(seg(t,0,.17)), lift=sm(seg(t,.15,.27)), fall=.29+k*.40, d=inn(seg(t,fall-.05,fall+.035)), push=sm(seg(t,.76,.92));
    const src=s>0?j+N/2:j;                                     // before the split the right half lies on top of the left one
    const e=lift*(1-d), a=.52*e, z=mix(mix(src*TH,j*TH,split),i*TH*1.02,d);
    return {x:s*mix(sp*split,0,push),y:o.y0?0:0,z:z+(s>0?.38*Math.sin(Math.PI*seg(t,0,.17)):0)+e*.17+(1-d)*lift*.0,rx:0,ry:-s*a,rz:s*.05*split*(1-push)*(o.fan||1),b:-s*.75*e};
  },
  bridge(t,i){ // riffle, then the famous arch: the interlaced deck is bent up and drops flat card by card
    if(t<.6) {const c=M.riffle(Math.min(.80,t/.6*.80),i); return c}
    const u=(t-.6)/.4, s=i%2?1:-1, p0=sm(seg(.80,.76,.92)), x0=s*mix(.62,0,p0), up=sm(seg(u,0,.32)), k=i/(N-1), fall=inn(seg(u,.34+k*.34,.44+k*.34)), a=up*(1-fall);
    return {x:mix(x0,0,sm(seg(u,.05,.85))),y:0,z:i*TH+a*(.42+.16*k),rx:0,ry:s*.22*a,rz:s*.05*(1-p0)*(1-u),b:1.75*a};
  },
  overhand(t,i){ // the deck is held on its side and packets are thrown to the front
    const up=sm(seg(t,0,.12))*(1-sm(seg(t,.88,1))), P=7, g=Math.min(P-1,Math.floor((N-1-i)/N*P)), t0=.14+g*.10, u=seg(t,t0,t0+.13), v=Math.sin(Math.PI*u), d=sm(u);
    const from=i*TH, to=(Math.floor(g*N/P)+ (i%Math.ceil(N/P)))*TH; const h=mix(from,to,d);
    return {x:.05*(rnd(g)-.5)*d*up,y:mix(0,-h*2.2-.05,up)-v*.34,z:mix(h,.62+v*.42,up),rx:up*1.02,ry:.10*v,rz:.03*(rnd(g+9)-.5),b:.10*up};
  },
  wash(t,i){ // "washing": all cards are spread on the felt and mixed with both hands
    const o=out(seg(t,0,.26)), c=sm(seg(t,.72,.97)), k=o*(1-c), a=rnd(i)*TAU+t*(i%2?2.6:-2.3), r=(.35+1.0*Math.sqrt(rnd(i+50)));
    return {x:Math.cos(a)*r*1.25*k,y:Math.sin(a)*r*.62*k,z:mix(i*TH,(i%6)*TH*1.3,k)+.02*k,rx:0,ry:0,rz:((rnd(i+99)-.5)*5+t*(i%2?1.8:-1.5))*k,b:.05*k};
  },
  strip(t,i){ // packets are pulled off the top and slapped down one on another
    const P=6, g=Math.min(P-1,Math.floor((N-1-i)/N*P)), t0=.04+g*.145, u=seg(t,t0,t0+.17), v=Math.sin(Math.PI*u), d=sm(u), m=Math.ceil(N/P), to=(g*m+((i+N)%m))*TH;
    const back=sm(seg(t,.92,1));
    return {x:0,y:-1.02*d*(1-back)+.0,z:mix(i*TH,Math.min(to,(N-1)*TH),d)+v*.30,rx:-.20*v,ry:0,rz:.05*(rnd(g)-.5)*d*(1-back),b:.16*v};
  },
  ribbon(t,i){ // one sweep of the hand spreads the deck into a long ribbon, a wave runs through it, and it closes
    const k=i/(N-1), o=out(seg(t,.02+k*.12,.36)), c=sm(seg(t,.70,.96)), q=o*(1-c), wv=Math.exp(-Math.pow((k-mix(-.25,1.25,seg(t,.36,.72)))*6.2,2));
    return {x:(k-.5)*3.9*q,y:-.16*Math.cos((k-.5)*3)*q+.1*q,z:i*TH*(1-q*.6)+.36*wv*q,rx:0,ry:mix(.10*q,-.95,wv*q),rz:-(k-.5)*.30*q,b:.5*wv*q};
  },
  spring(t,i){ // cards spring from one hand to the other in an arc
    const k=1-i/(N-1), a=sm(seg(t,0,.16)), t0=.18+k*.42, u=seg(t,t0,t0+.17), c=sm(seg(t,.82,.98)), z0=.95*a+i*TH, x0=1.35*a;
    const x=mix(x0,-1.2,u), arc=Math.sin(Math.PI*u)*.62, land=(1-k)*0+k*(N-1)*TH;
    return {x:mix(x,0,c),y:0,z:u<=0?z0:mix(mix(z0,land,inn(u)),i*TH,c)+arc,rx:-.12*a*(1-u),ry:mix(-.42*a,.0,u)+Math.sin(Math.PI*u)*.9,rz:.0,b:mix(-.55*a,0,u)};
  },
  fan(t,i){ // a wide pressure fan, turned once and closed
    const k=i/(N-1)-.5, o=out(seg(t,.03,.34)), c=sm(seg(t,.66,.95)), q=o*(1-c), up=Math.min(1,q*1.4), sp=k*2.7*q+.45*Math.sin(seg(t,.3,.7)*Math.PI*2)*q;
    return {x:Math.sin(sp)*.95*q,y:(Math.cos(sp)-1)*.95*q+.12*q,z:i*TH+.30*up,rx:.30*up,ry:.05*q,rz:-sp,b:.12*q};
  },
  cut3(t,i){ // three packets on the table, put back in a new order
    const m=N/3, g=Math.floor(i/m), r=i-g*m, X=[-1.18,0,1.18][g], a=[0,.10,.20][g], u=sm(seg(t,a,a+.24)), ord=[1,2,0][g], b0=.50+ord*.14, v=sm(seg(t,b0,b0+.22));
    return {x:X*u*(1-v),y:0,z:mix(mix(i,r,u),ord*m+r,v)*TH+.42*Math.sin(Math.PI*u)*(u<1?1:0)+.50*Math.sin(Math.PI*v)*(v<1?1:0),rx:0,ry:.16*Math.sin(Math.PI*v),rz:(g-1)*.10*u*(1-v),b:0};
  },
  weave(t,i){ // perfect weave: two halves meet end to end and slide into each other
    const s=i%2?1:-1, j=i>>1, src=s>0?j+N/2:j, a=sm(seg(t,0,.22)), w=sm(seg(t,.26+.012*j,.44+.012*j)), p=sm(seg(t,.66,.93)), up=sm(seg(t,.05,.24))*(1-sm(seg(t,.86,1)));
    return {x:0,y:s*mix(mix(0,.86*1.35,a),mix(.86*1.35,.55,w),a)*(1-p),z:mix(src*TH,i*TH*1.7,a)*(1-up*0)+.34*up,rx:s*.10*a*(1-w),ry:.16*up,rz:.06*Math.sin(t*9)*up,b:.10*up};
  },
  twirl(t,i){ // flourish: three packets spin around each other in the air
    const m=N/3, g=Math.floor(i/m), r=i-g*m, a=sm(seg(t,0,.2))*(1-sm(seg(t,.8,1))), th=sm(seg(t,.08,.92))*TAU+(g-1)*2.09, R=.74*a, ord=[2,0,1][g];
    return {x:Math.sin(th)*R,y:-(1-Math.cos(th))*.0+Math.cos(th)*R*.42*a,z:mix(i,ord*m+r,sm(seg(t,.3,.9)))*TH+a*(.46+.30*Math.cos(th)),rx:.25*a,ry:.35*Math.sin(th)*a,rz:sm(seg(t,.1,.9))*TAU*(g===1?-1:1),b:.06*a};
  },
  waterfall(t,i){ // the deck is lifted high and the cards rain down one by one
    const k=i/(N-1), a=sm(seg(t,0,.22)), t0=.26+k*.50, u=inn(seg(t,t0,t0+.17));
    return {x:.10*Math.sin(i*2.4)*Math.sin(Math.PI*u)*a+.55*a*(1-u)*0,y:.1*a*(1-u),z:i*TH+1.15*a*(1-u),rx:-.35*a*(1-u),ry:.22*Math.sin(i*1.7)*Math.sin(Math.PI*u),rz:.25*(rnd(i)-.5)*(1-seg(t,.86,1))*u*0+.10*a*(1-u),b:.35*a*(1-u)};
  }
};
// 20 routines: [technique, share of the time]
const R=[
  ['riffle',1,'bridge',1.3],['wash',1.3,'riffle',1],['ribbon',1.2,'riffle',1],['overhand',1,'bridge',1.2],['spring',1.2,'riffle',1],
  ['strip',.9,'bridge',1.3],['fan',1.1,'riffle',1],['weave',1.1,'waterfall',1.1],['riffle',1,'strip',.8,'riffle',.9],['twirl',1.1,'bridge',1.2],
  ['cut3',.9,'riffle',1],['wash',1.2,'bridge',1.2],['overhand',.9,'spring',1.2],['ribbon',1.2,'cut3',.9],['bridge',1.2,'fan',1.1],
  ['waterfall',1,'riffle',1],['weave',1,'bridge',1.2],['strip',.8,'ribbon',1.2],['twirl',1.1,'spring',1.2],['riffle',.9,'overhand',.9,'cut3',.8]];
const plan=R.map(r=>{let s=0,o=[];for(let i=0;i<r.length;i+=2){o.push({m:r[i],a:s,b:s+r[i+1]});s+=r[i+1]}return o.map(x=>({m:x.m,a:x.a/s,b:x.b/s}))});
function pose(no,t,i){const p=plan[((no%20)+20)%20], q=p.find(x=>t<x.b)||p[p.length-1]; return M[q.m](cl((t-q.a)/(q.b-q.a)),i)}

// ---------- drawing ----------
let tex=null;
function texture(){ // the red lattice back with a white border, as everywhere in the game
  if(tex) return tex; const c=document.createElement('canvas'),w=200,h=280;c.width=w;c.height=h;const g=c.getContext('2d');
  g.fillStyle='#fbfaf5';g.fillRect(0,0,w,h);const r=g.createRadialGradient(w/2,h/2,10,w/2,h/2,h*.62);r.addColorStop(0,'#d8392f');r.addColorStop(1,'#a3201b');g.fillStyle=r;g.fillRect(14,14,w-28,h-28);
  g.save();g.beginPath();g.rect(14,14,w-28,h-28);g.clip();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;for(let k=-h;k<w+h;k+=17){g.beginPath();g.moveTo(k,0);g.lineTo(k+h,h);g.moveTo(k,0);g.lineTo(k-h,h);g.stroke()}g.restore();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);g.fillStyle='#fbfaf5';g.beginPath();g.arc(w/2,h/2,31,0,TAU);g.fill();g.fillStyle='#a3201b';g.font='900 32px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('KP',w/2,h/2+2);
  return tex=c;
}
function player(canvas,opt={}){
  const g=canvas.getContext('2d'), S=opt.scale||60, T=texture(), tilt=.86, ct=Math.cos(tilt), st=Math.sin(tilt), D=9;   // looking at the table from the player's side
  const dpr=Math.min(2,window.devicePixelRatio||1), cw=canvas.clientWidth||320, ch=canvas.clientHeight||260; canvas.width=cw*dpr;canvas.height=ch*dpr;
  const cx=cw/2, cy=ch*.62;
  const proj=(x,y,z)=>{const Y=y*ct+z*st, Z=z*ct-y*st, k=D/(D-Z); return [cx+x*S*k,cy-Y*S*k,Z]};
  function mesh(c){ // the card as strips along its width, bent like a real one
    const n=Math.abs(c.b)>.02?6:1, pts=[], cr=Math.cos(c.rz), sr=Math.sin(c.rz), cx_=Math.cos(c.rx), sx=Math.sin(c.rx), cy_=Math.cos(c.ry), sy=Math.sin(c.ry);
    for(let k=0;k<=n;k++){const u=k/n-.5; let lx=u*W, lz=0; if(n>1){const R=W/c.b; lx=R*Math.sin(u*c.b); lz=-R*(1-Math.cos(u*c.b))*1; if(c.b<0) lz=-lz*-1}
      const row=[];for(const v of [H/2,-H/2]){let x=lx*cy_+lz*sy, z=-lx*sy+lz*cy_, y=v; const y2=y*cx_-z*sx, z2=y*sx+z*cx_; row.push(proj(c.x+x*cr-y2*sr,c.y+x*sr+y2*cr,c.z+z2))} pts.push(row)}
    return pts;
  }
  function quad(a,b,c,d,u0,u1,shade){ // a=top-left b=top-right c=bottom-left d=bottom-right; affine is exact enough for such thin strips
    const w=T.width*(u1-u0), h=T.height, ex=(b[0]-a[0]+d[0]-c[0])/2/w, ey=(b[1]-a[1]+d[1]-c[1])/2/w, fx=(c[0]-a[0]+d[0]-b[0])/2/h, fy=(c[1]-a[1]+d[1]-b[1])/2/h, mx=(a[0]+b[0]+c[0]+d[0])/4-ex*w/2-fx*h/2, my=(a[1]+b[1]+c[1]+d[1])/4-ey*w/2-fy*h/2;
    g.setTransform(ex*dpr,ey*dpr,fx*dpr,fy*dpr,mx*dpr,my*dpr); g.drawImage(T,T.width*u0,0,w,h,-.4,0,w+.8,h);
    if(shade){g.fillStyle=shade>0?`rgba(0,0,0,${shade})`:`rgba(255,255,255,${-shade})`;g.fillRect(-.4,0,w+.8,h)}
    g.setTransform(dpr,0,0,dpr,0,0);
  }
  return function draw(no,t){
    g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,cw,ch);
    const cs=[]; for(let i=0;i<N;i++){const c=pose(no,t,i);c.i=i;cs.push(c)}
    // soft shadows on the felt: further away and softer when the card is higher
    g.save(); for(const c of cs){const p=proj(c.x+c.z*.28,c.y-c.z*.22,0), a=.16/(1+c.z*2.2); g.globalAlpha=a; const r=S*(.72+c.z*.22), sg=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r); sg.addColorStop(0,'#000');sg.addColorStop(.62,'rgba(0,0,0,.75)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.save();g.translate(p[0],p[1]);g.scale(1,.95);g.translate(-p[0],-p[1]);g.fillRect(p[0]-r,p[1]-r,r*2,r*2);g.restore()} g.restore();
    cs.sort((a,b)=>(a.z*ct-a.y*st)-(b.z*ct-b.y*st)||a.i-b.i);
    for(const c of cs){
      const m=mesh(c), n=m.length-1;
      // the edge of the card: a thin light line on the near side, darker underneath, so the deck looks like a stack of paper
      g.lineJoin='round'; g.beginPath(); m.forEach((r,k)=>k?g.lineTo(r[1][0],r[1][1]+.9):g.moveTo(r[1][0],r[1][1]+.9)); g.lineWidth=1.5; g.strokeStyle=c.i%2?'#cfcabd':'#8f8a7e'; g.stroke();
      for(let k=0;k<n;k++){const a=m[k],b=m[k+1], slope=(a[0][2]-b[0][2])/(Math.hypot(b[0][0]-a[0][0],b[0][1]-a[0][1])/S+.02); quad(a[0],b[0],a[1],b[1],k/n,(k+1)/n,cl(.10*slope+.03,-.28,.38))}
      g.beginPath(); m.forEach((r,k)=>k?g.lineTo(r[0][0],r[0][1]):g.moveTo(r[0][0],r[0][1])); for(let k=n;k>=0;k--) g.lineTo(m[k][1][0],m[k][1][1]); g.closePath(); g.lineWidth=.7; g.strokeStyle='rgba(40,20,15,.45)'; g.stroke();
    }
  };
}
window.KPShuffle={player,plan,count:20,pose,cards:N};
})();
