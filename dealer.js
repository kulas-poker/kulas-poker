// KULAS POKER: the dealer. An original 3D character (not modelled on any real person), rendered in advance: see tools/dealer.
// She stands behind the table: one layer (body) lies under the table, so its rail covers her, the other one (her hands) lies on the felt.
// She shows whose turn it is, deals, shuffles, blinks and smiles. Frames are drawn only while something moves, so it costs little battery.
(function(){
const DIR='dealer/v4/', W=672, H=576, FY=150;      // FY: the hands layer keeps only the picture below this line
const CHAIN={pointL:['pointL_1','pointL_2','pointL'],pointR:['pointR_1','pointR_2','pointR'],me:['me_1','me_2','me'],dealL:['dealL_1','dealL'],dealR:['dealR_1','dealR'],shuf:['shuf_1','shufA'],smile:['smile'],wink:['wink_1','wink']};
const BLINK={idle:'blink',smile:'blink',pointL:'pointL_b',pointR:'pointR_b',me:'me_b'};
const NAMES=['idle','blink',...new Set(Object.values(CHAIN).flat()),'shufM','shufB','pointL_b','pointR_b','me_b'];
const img={}; let back=null, front=null, still=false, ready=false;
let cur='idle', from='idle', t0=0, dur=80, queue=[], base='idle', running=false, mode='', blinkT=0, backT=0, smT=0, room=null;
function load(n){ return new Promise(r=>{ const b=new Image(), f=new Image(); let k=0; const ok=()=>{ if(++k===2){ img[n]={b,f}; r(true) } }; b.onload=f.onload=ok; b.onerror=f.onerror=()=>r(false); b.src=DIR+'b_'+n+'.webp'; f.src=DIR+'f_'+n+'.webp'; }); }
function draw(k){ // cross-fade of two frames; "lighter" adds them up exactly, so she never turns see-through
  for(const [c,key,h] of [[back,'b',H],[front,'f',H-FY]]){ const x=c.getContext('2d'); x.globalCompositeOperation='source-over'; x.globalAlpha=1; x.clearRect(0,0,W,h);
    const A=img[from], B=img[cur]; if(!B) continue; if(k<1&&A&&A!==B){ x.globalAlpha=1-k; x.drawImage(A[key],0,0,W,h); x.globalCompositeOperation='lighter'; x.globalAlpha=k; } x.drawImage(B[key],0,0,W,h); }
}
function tick(now){
  let k=Math.min(1,(now-t0)/dur);
  if(k>=1){ if(from!==cur){ from=cur; draw(1); } const n=queue.shift(); if(n){ if(n.wait) dur=n.wait; else { from=cur; cur=img[n.f]?n.f:cur; dur=n.ms||75; } t0=now; } else if(mode==='shuf'){ const o=['shufA','shufM','shufB','shufM'], i=(tick.i=((tick.i||0)+1)%4); from=cur; cur=img[o[i]]?o[i]:cur; dur=105; t0=now; } else { running=false; return; } }
  else if(from!==cur) draw(k);
  requestAnimationFrame(tick);
}
function run(){ if(!running&&back){ running=true; t0=performance.now(); dur=1; requestAnimationFrame(tick); } }
const chainOf=f=>Object.keys(CHAIN).find(c=>CHAIN[c].includes(f));
function go(to,ms){ // the way from where she is now to the new pose, through the frames in between
  if(!back) return; if(/_b$|^blink$/.test(cur)) cur=from=cur==='blink'?'idle':cur.slice(0,-2);
  const a=chainOf(cur)||(/^shuf/.test(cur)?'shuf':null), path=[]; if(a===to&&cur===CHAIN[a][CHAIN[a].length-1]&&!queue.length) return;
  if(still){ cur=from=to==='idle'?'idle':CHAIN[to][CHAIN[to].length-1]; draw(1); return; }
  if(a===to){ const i=CHAIN[a].indexOf(cur); path.push(...CHAIN[a].slice(Math.max(0,i)+(i>=0?1:0))); }
  else { if(a){ let i=CHAIN[a].indexOf(cur); if(i<0) i=1; path.push(...CHAIN[a].slice(0,i).reverse()); } if(to==='idle') { if(cur!=='idle') path.push('idle'); } else path.push(...CHAIN[to]); }
  queue=path.map(f=>({f,ms:ms||75})); run();
}
function settle(){ if(mode) return; go(base); }
function mount(r){
  if(back) return back; room=r; still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk=(c,h)=>{ const e=document.createElement('canvas'); e.className='dealer-her '+c; e.width=W; e.height=h; return e; };
  back=mk('d-back',H); front=mk('d-front',H-FY); back.setAttribute('role','img'); back.setAttribute('aria-label','Krupierka'); front.setAttribute('aria-hidden','true');
  const felt=r.querySelector('.felt'); r.insertBefore(back,felt); felt.after(front);
  load('idle').then(async()=>{ draw(1); back.classList.add('on'); front.classList.add('on'); for(const n of NAMES.slice(1)) await load(n); ready=true; settle(); });
  const blink=()=>{ clearTimeout(blinkT); const b=BLINK[cur]; if(b&&img[b]&&!running&&!document.hidden&&!still){ const c=cur; queue=[{f:b,ms:55},{wait:55},{f:c,ms:70}]; run(); } blinkT=setTimeout(blink,2400+Math.random()*3200); }; blinkT=setTimeout(blink,1800);
  return back;
}
// dx: -1 (far left) .. 1 (far right), dy: 0 (level with her) .. 1 (the seat right in front of her, at the bottom)
let pk='', ptT=0;   // she shows the player once, then folds her hands on the table again
function point(dx,dy){ const k=Math.round(dx*20)+'/'+Math.round(dy*20); if(k===pk) return; pk=k; clearTimeout(ptT); ptT=setTimeout(()=>{ base='idle'; settle(); },still?1e6:2600); base=dy>.7&&Math.abs(dx)<.3?'me':dx>=0?'pointL':'pointR'; settle(); }   // "L" is her own left hand, on the right of the picture
function rest(){ pk=''; clearTimeout(ptT); base='idle'; settle(); }
function arms(){ pk=''; clearTimeout(ptT); base='idle'; if(!mode) go('idle'); }
function look(){}
function flick(right){ // one card thrown to the right or left side of the table
  if(!back||still||mode==='shuf') return; mode='deal'; go(right?'dealL':'dealR',45); queue.push({wait:40},{f:right?'dealL_1':'dealR_1',ms:60}); clearTimeout(backT); backT=setTimeout(()=>{ mode=''; settle(); },420); }
function shuffling(on){ if(!back||still) return; clearTimeout(backT); if(on){ mode='shuf'; go('shuf'); } else { mode=''; settle(); } }
function smile(ms=2600){ if(!back) return; clearTimeout(smT); const b=base; if(b==='idle'){ base='smile'; settle(); smT=setTimeout(()=>{ if(base==='smile') rest(); },ms); } }
// a playful wink; afterwards she goes back to what she was doing
function wink(){ if(!back||still||mode) return; clearTimeout(backT); mode='wink'; go('wink',60); queue.push({wait:170},{f:'wink_1',ms:80},{f:'smile',ms:110}); backT=setTimeout(()=>{ if(mode==='wink'){ mode=''; settle(); } },1700); }
window.KPDealer={mount,wink,look,point,rest,arms,flick,shuffling,smile,get el(){return back},get ready(){return ready},get pose(){return cur}};
})();
