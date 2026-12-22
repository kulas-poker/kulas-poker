// KULAS POKER: the dealer. An original drawn character: she looks at the player whose turn it is and shows them with her hand,
// deals the cards, shuffles, blinks and smiles. Everything is one SVG moved with transforms, so it costs the phone almost nothing.
(function(){
const SVG=`<svg viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
 <linearGradient id="dSkin" x1=".25" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ffe3cf"/><stop offset=".6" stop-color="#f6c6a8"/><stop offset="1" stop-color="#dd9f80"/></linearGradient>
 <linearGradient id="dNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a6b"/><stop offset=".55" stop-color="#eebb9c"/><stop offset="1" stop-color="#f3c5a7"/></linearGradient>
 <linearGradient id="dHair" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#a8482a"/><stop offset=".45" stop-color="#7c2c18"/><stop offset="1" stop-color="#45150c"/></linearGradient>
 <linearGradient id="dHairL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9764a"/><stop offset=".5" stop-color="#a8452a"/><stop offset="1" stop-color="#6d2514"/></linearGradient>
 <linearGradient id="dVest" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f47"/><stop offset=".45" stop-color="#15181d"/><stop offset="1" stop-color="#08090b"/></linearGradient>
 <linearGradient id="dShirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9d0da"/></linearGradient>
 <linearGradient id="dGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#b9831f"/></linearGradient>
 <radialGradient id="dIris" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#8fd3a4"/><stop offset=".6" stop-color="#3f8a5f"/><stop offset="1" stop-color="#1d4a33"/></radialGradient>
 <radialGradient id="dBlush"><stop offset="0" stop-color="#ef7f6d" stop-opacity=".42"/><stop offset="1" stop-color="#ef7f6d" stop-opacity="0"/></radialGradient>
 <clipPath id="dEyeL"><path d="M97 71.5c3.2-4.6 11-5.4 15.2.6-3.600 3.700-11.200 4-15.200-.6z"/></clipPath>
 <clipPath id="dEyeR"><path d="M143 71.500c-3.200-4.600-11-5.400-15.200.6 3.600 3.700 11.200 4 15.200-.6z"/></clipPath>
</defs>
<g class="d-body">
 <!-- hair behind -->
 <g class="d-head"><path fill="url(#dHair)" d="M120 17c-27 0-43 19-43 47 0 20-7 31-13 45-5 12-1 26 9 33 8 5 20 4 27-2h40c7 6 19 7 27 2 10-7 14-21 9-33-6-14-13-25-13-45 0-28-16-47-43-47z"/>
 <path fill="none" stroke="#c0603a" stroke-opacity=".55" stroke-width="2" stroke-linecap="round" d="M76 98c-6 12-7 24 0 34M85 104c-6 11-6 22-1 33M164 98c6 12 7 24 0 34M155 104c6 11 6 22 1 33"/></g>
 <!-- shoulders: shirt, vest -->
 <path fill="url(#dShirt)" d="M120 119c-12 0-19 5-31 10-22 8-36 14-42 38l-3 23h152l-3-23c-6-24-20-30-42-38-12-5-19-10-31-10z"/>
 <path fill="#aeb7c4" opacity=".55" d="M66 143c-5 13-6 30-5 47h8c-3-17-4-33-3-47zM174 143c5 13 6 30 5 47h-8c3-17 4-33 3-47z"/>
 <path fill="url(#dNeck)" d="M106 97h28c0 12 1 18 7 24-5 9-13 13-21 13s-16-4-21-13c6-6 7-12 7-24z"/>
 <path fill="#fff" d="M98 119l22 17-13 13c-7-7-12-17-13-27zM142 119l-22 17 13 13c7-7 12-17 13-27z"/><path fill="none" stroke="#b9c1cd" d="M98 119l22 17-13 13M142 119l-22 17 13 13"/>
 <path fill="url(#dVest)" d="M89 129c-7 4-13 9-16 19-4 12-5 28-4 42h102c1-14 0-30-4-42-3-10-9-15-16-19-2 14-15 32-31 47-16-15-29-33-31-47z"/>
 <path fill="none" stroke="url(#dGold)" stroke-width="1.6" d="M89 129c2 14 15 32 31 47 16-15 29-33 31-47"/>
 <g fill="url(#dGold)"><circle cx="120" cy="183" r="2.600"/></g>
 <path fill="#fff" opacity=".10" d="M78 150c-3 12-4 26-3 40h9c-3-14-3-28-6-40z"/>
 <g transform="translate(85 160)"><rect x="-9" y="-4.500" width="20" height="9" rx="2" fill="url(#dGold)"/><text x="1" y="2.600" font-size="7.500" font-weight="800" font-family="Georgia,serif" text-anchor="middle" fill="#3a2605">KP</text></g>
 <!-- bow tie -->
 <path fill="#0c0d10" d="M120 139c-6-5-15-8-20-6-2 5-2 11 0 16 6 1 14-2 20-6 6 4 14 7 20 6 2-5 2-11 0-16-5-2-14 1-20 6z"/><path fill="#fff" opacity=".16" d="M102 135c5 0 11 3 15 6-5-1-11-2-15-1zM138 135c-5 0-11 3-15 6 5-1 11-2 15-1z"/><rect x="116.500" y="136.500" width="7" height="9" rx="2.500" fill="#23262d"/>
</g>
<g class="d-head">
 <!-- face -->
 <path fill="url(#dSkin)" d="M120 30c-20 0-31 14-31 34 0 9 2 18 6 25 5 9 16 18 25 18s20-9 25-18c4-7 6-16 6-25 0-20-11-34-31-34z"/>
 <path fill="#d99474" opacity=".32" d="M151 64c0 9-2 18-6 25-5 9-16 18-25 18 9-3 18-11 22-20 4-8 6-16 6-24z"/>
 <ellipse cx="101" cy="83" rx="9" ry="6" fill="url(#dBlush)"/><ellipse cx="139" cy="83" rx="9" ry="6" fill="url(#dBlush)"/>
 <!-- eyes -->
 <g class="d-eyes">
  <path fill="#fff" d="M97 71.500c3.200-4.600 11-5.400 15.200.6-3.600 3.700-11.200 4-15.200-.6zM143 71.500c-3.200-4.600-11-5.400-15.200.6 3.600 3.700 11.200 4 15.200-.6z"/>
  <g clip-path="url(#dEyeL)"><g class="d-iris"><circle cx="105" cy="71" r="4.500" fill="url(#dIris)"/><circle cx="105" cy="71" r="2.100" fill="#0d1a13"/><circle cx="106.600" cy="69.300" r="1.250" fill="#fff"/></g></g>
  <g clip-path="url(#dEyeR)"><g class="d-iris"><circle cx="135" cy="71" r="4.500" fill="url(#dIris)"/><circle cx="135" cy="71" r="2.100" fill="#0d1a13"/><circle cx="136.600" cy="69.300" r="1.250" fill="#fff"/></g></g>
  <path fill="none" stroke="#2a120c" stroke-width="2.100" stroke-linecap="round" d="M94.500 70.300c3.300-5.200 12.800-7.200 18 1.700M145.500 70.300c-3.300-5.200-12.800-7.200-18 1.700"/>
  <path fill="none" stroke="#2a120c" stroke-width="1.300" stroke-linecap="round" d="M95.500 69.500l-3.200-2.600M97.500 67.500l-2.300-3M144.500 69.500l3.200-2.600M142.500 67.500l2.300-3"/>
  <path fill="none" stroke="#c98b6d" stroke-width=".9" stroke-linecap="round" opacity=".8" d="M97.500 65.200c4-3 10.500-3 14 .8M142.500 65.200c-4-3-10.500-3-14 .8"/>
 </g>
 <g class="d-lids"><path fill="#eeb798" d="M94 70c3-6.500 14-8 19 2-4 4.500-14 5-19-2zM146 70c-3-6.500-14-8-19 2 4 4.500 14 5 19-2z"/><path fill="none" stroke="#2a120c" stroke-width="2" stroke-linecap="round" d="M95 71.500c4 4 13 4.500 17.500.6M145 71.500c-4 4-13 4.500-17.500.6"/></g>
 <path fill="none" stroke="#6b2a18" stroke-width="2.300" stroke-linecap="round" d="M94 61.500c4.500-4 11.500-4.700 17.500-2.200M146 61.500c-4.500-4-11.500-4.700-17.500-2.200"/>
 <path fill="none" stroke="#c88466" stroke-width="1.300" stroke-linecap="round" d="M118.500 73c-.6 5-2.200 8.300-2.200 9.800 0 1.600 1.800 2.200 3.700 2.200s3.700-.6 3.700-2.200"/><path fill="#fff" opacity=".35" d="M119.500 68c-.7 4-.9 9 .2 13 .9-4 .9-9-.2-13z"/>
 <!-- mouth -->
 <g class="d-mouth"><path fill="#c23a40" d="M110.500 92.300c3-1.500 6.500-2.800 9.500-1.700 3-1.100 6.500.2 9.500 1.700-2.500 4.200-6 6.300-9.500 6.300s-7-2.100-9.500-6.300z"/><path fill="#fff" opacity=".9" d="M113 92.800c4.500 1 9.500 1 14 0-2 1.900-4.200 2.400-7 2.400s-5-.5-7-2.400z"/><path fill="none" stroke="#8c2429" stroke-width=".8" stroke-linecap="round" d="M110 92c1 .7 2 .9 3 .9 4.500 1 9.500 1 14 0 1 0 2-.2 3-.9"/><path fill="#fff" opacity=".28" d="M115.500 96.500c3 1 6 1 9 0-2.500 1.900-6.500 1.900-9 0z"/></g>
 <!-- hair in front: side parting, soft waves -->
 <path fill="url(#dHairL)" d="M107 21c-18 3-29 17-30 38-1 17 0 27-6 41 8-5 13-13 15-22 1 8 0 15-3 22 8-7 11-18 10-29 0-14 6-27 19-39 2-4-1-9-5-11z"/>
 <path fill="url(#dHairL)" d="M104 21c14-7 33-5 45 8 11 12 14 26 14 41 0 11 2 20 7 30-8-4-13-11-15-19-1 7 0 13 3 19-8-6-11-16-11-27 0-17-9-32-27-41-7-3-13-6-16-11z"/>
 <path fill="none" stroke="#f0a272" stroke-opacity=".7" stroke-width="1.600" stroke-linecap="round" d="M101 27c-10 6-17 17-18 32M96 34c-6 6-9 14-10 24M118 24c14 3 26 13 31 27M126 26c13 5 22 15 26 29"/>
 <circle cx="88" cy="93" r="2.300" fill="url(#dGold)"/><circle cx="152" cy="93" r="2.300" fill="url(#dGold)"/>
</g>
<!-- arms: sleeve, cuff, hand; the right one deals and points -->
<g class="d-armL"><path fill="url(#dShirt)" d="M48 158c-6 8-7 20-3 27 9 4 22 2 32-3l5-13c-11 1-20-3-24-10z"/><path fill="none" stroke="#b3bcc9" d="M56 165c4 6 12 10 22 10"/><rect x="74" y="167" width="8" height="17" rx="2.500" transform="rotate(12 78 175)" fill="#fff" stroke="#c4ccd6"/><circle cx="78" cy="177" r="1.700" fill="url(#dGold)"/>
 <path fill="url(#dSkin)" stroke="#cf9273" stroke-width=".7" d="M82 170c7-2 15-1 21 2 4 2 9 4 12 7-1 2-4 2-7 1 2 2 2 4-1 4s-7-1-10-2c-6 2-12 2-17 0z"/></g>
<g class="d-armR"><path fill="url(#dShirt)" d="M192 158c6 8 7 20 3 27-9 4-22 2-32-3l-5-13c11 1 20-3 24-10z"/><path fill="none" stroke="#b3bcc9" d="M184 165c-4 6-12 10-22 10"/><rect x="158" y="167" width="8" height="17" rx="2.500" transform="rotate(-12 162 175)" fill="#fff" stroke="#c4ccd6"/><circle cx="162" cy="177" r="1.700" fill="url(#dGold)"/>
 <path fill="url(#dSkin)" stroke="#cf9273" stroke-width=".7" d="M158 170c-7-2-15-1-21 2-4 2-9 4-12 7 1 2 4 2 7 1-2 2-2 4 1 4s7-1 10-2c6 2 12 2 17 0z"/><path fill="#b5232b" d="M125.500 178.300l3-1.300.9 1.700-3 .7zM131.500 182.300l2.600-.6.4 1.700-2.700.2z"/></g>
</svg>`;
let el=null, blinkT=0, still=false;
function mount(room){
  if(el) return el; el=document.createElement('div'); el.className='dealer-her'; el.innerHTML=SVG; el.setAttribute('role','img'); el.setAttribute('aria-label','Krupierka'); room.appendChild(el);
  still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blink=()=>{clearTimeout(blinkT);if(!document.hidden&&!still){el.classList.add('blink');setTimeout(()=>el.classList.remove('blink'),130)}blinkT=setTimeout(blink,2400+Math.random()*3200)}; blinkT=setTimeout(blink,1500);
  return el;
}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// dx: -1 (far left) .. 1 (far right), dy: 0 (level with her) .. 1 (the seat right in front of her, at the bottom)
function look(dx,dy){ if(!el) return; el.style.setProperty('--hx',(cl(dx,-1,1)*5).toFixed(2)); el.style.setProperty('--hr',(cl(dx,-1,1)*6).toFixed(2)); el.style.setProperty('--ix',(cl(dx,-1,1)*2.3).toFixed(2)); el.style.setProperty('--iy',(cl(dy,0,1)*1.1).toFixed(2)); }
function point(dx,dy){ // her nearer hand opens towards the player
  if(!el) return; const right=dx>=0; el.classList.toggle('pR',right); el.classList.toggle('pL',!right); const a=Math.atan2(Math.max(.1,dy),Math.abs(dx))*180/Math.PI; el.style.setProperty('--pa',(right?-1:1)*(-58+a*.55)+'deg'); look(dx,dy); }
function rest(){ if(!el) return; el.classList.remove('pR','pL'); look(0,.5); }
function arms(){ if(el) el.classList.remove('pR','pL'); }
function flick(right){ if(!el||still) return; const c=right?'fR':'fL'; el.classList.remove('fR','fL'); void el.offsetWidth; el.classList.add(c); }
function shuffling(on){ if(el) el.classList.toggle('shuf',!!on); if(on) look(0,1); }
let smT=0; function smile(ms=2600){ if(!el) return; el.classList.add('smile'); clearTimeout(smT); smT=setTimeout(()=>el.classList.remove('smile'),ms); }
window.KPDealer={mount,look,point,rest,arms,flick,shuffling,smile,get el(){return el}};
})();
