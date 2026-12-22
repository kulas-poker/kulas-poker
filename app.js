
// ---------- emoji + sticker catalog ----------
const EMOJI_TABS=[
 ['😀','Buźki','😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 🫠 😉 😊 😇 🥰 😍 🤩 😘 😗 ☺️ 😚 😙 🥲 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🫢 🫣 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 😮‍💨 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 😵‍💫 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 ☠️ 💩 🤡 👹 👺 👻 👽 👾 🤖 😺 😸 😹 😻 😼 😽 🙀 😿 😾 🙈 🙉 🙊'],
 ['👋','Gesty i ludzie','👋 🤚 🖐️ ✋ 🖖 🫱 🫲 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 🫵 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🦵 🦶 👂 👃 🧠 👀 👁️ 👅 👄 🫦 👶 🧒 👦 👧 🧑 👱 👨 🧔 👩 🧓 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 🥷 👷 🤴 👸 🤵 👰 🤰 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 🧞 🧟 💆 💇 🚶 🧍 🧎 🏃 💃 🕺 🕴️ 👯 🧖 🧗 🤺 🏇 ⛷️ 🏂 🏌️ 🏄 🚣 🏊 ⛹️ 🏋️ 🚴 🤸 🤼 🤽 🤾 🤹 🧘 🛀 👭 👫 👬 💏 💑 👪'],
 ['❤️','Serca i symbole','❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 💯 💢 💥 💫 💦 💨 💬 💭 💤 ✅ ❌ ❓ ❗ ‼️ ⁉️ ⚠️ 🚫 ⛔ ♠️ ♥️ ♦️ ♣️ 🃏 🀄 🎴 🔥 ✨ ⭐ 🌟 ⚡ 🆗 🆒 🆕 🆓 🔝 ➕ ➖ ✖️ ➗ 💲 💱 ™️ ©️ ®️ 〰️ ➰ 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🟤 🔺 🔻 💠 🔘 🏁 🚩 🏴 🏳️ 🏳️‍🌈 🇵🇱 🇺🇸 🇬🇧 🇩🇪 🇫🇷 🇪🇸 🇮🇹 🇳🇱 🇺🇦 🇧🇷 🇯🇵'],
 ['🐶','Zwierzęta i natura','🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🐛 🦋 🐌 🐞 🐜 🪰 🕷️ 🦂 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🦧 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🐈 🐓 🦃 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦫 🦦 🦥 🐁 🐀 🐿️ 🦔 🌵 🎄 🌲 🌳 🌴 🌱 🌿 ☘️ 🍀 🎍 🍃 🍂 🍁 🍄 🌾 💐 🌷 🌹 🥀 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌙 🌎 🪐 🌈 ☀️ ⛅ ☁️ 🌧️ ⛈️ 🌩️ ❄️ ☃️ ⛄ 🌬️ 🌪️ 🌊 💧'],
 ['🍕','Jedzenie i picie','🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🫕 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🍤 🍙 🍚 🍘 🍥 🥠 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 ☕ 🫖 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾 🧊 🥄 🍴 🍽️'],
 ['⚽','Zabawa i przedmioty','⚽ 🏀 🏈 ⚾ 🎾 🏐 🏉 🥏 🎱 🏓 🏸 🏒 🥊 🥋 ⛳ 🎣 🎽 🛹 🎿 🏆 🥇 🥈 🥉 🏅 🎖️ 🎫 🎟️ 🎪 🎭 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🎷 🎺 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🎉 🎊 🎈 🎁 🎀 🪅 🪩 💰 💴 💵 💶 💷 💸 💳 🪙 💎 ⚖️ 🔑 🗝️ 🔨 🪓 ⛏️ 🔧 🔩 ⚙️ 🧲 💣 🧨 🛡️ 🔮 📿 💈 🔭 🔬 💊 🧬 🌡️ 🧹 🧻 🛁 🔔 🎙️ 📱 💻 ⌨️ 🖥️ 🕹️ 📷 📸 📹 🎥 📞 ☎️ 📺 📻 ⏰ ⌛ ⏳ 📡 🔋 🔌 💡 🔦 🕯️ 📦 📫 ✉️ 📩 📝 📁 📅 📌 📍 ✂️ 🔒 🔓 🚗 🚕 🚙 🚌 🏎️ 🚓 🚑 🚒 🚜 🛵 🏍️ 🚲 🛴 🚨 🚀 ✈️ 🛸 🚁 ⛵ 🚢 ⚓ 🏠 🏡 🏢 🏰 🗼 🗽 ⛪ 🕌 ⛩️ 🏝️ 🏖️ 🌋 🗻 🎡 🎢 🏙️ 🌃 🌉']
];
const STICKERS=[
 {id:'allin',e:'🔥',cap:'All-in!',a:'pulse'},{id:'blef',e:'🤥',cap:'Blef?',a:'wobble'},
 {id:'gg',e:'🤝',cap:'GG',a:'bounce'},{id:'nice',e:'👏',cap:'Ładna ręka',a:'pulse'},
 {id:'rip',e:'💀',cap:'RIP',a:'shake'},{id:'kasa',e:'💰',cap:'Dawaj kasę',a:'spin'},
 {id:'fart',e:'🍀',cap:'Farciarz',a:'float'},{id:'hmm',e:'🤔',cap:'Hmm…',a:'tilt'},
 {id:'lol',e:'😂',cap:'Hahaha',a:'shake'},{id:'badbeat',e:'😭',cap:'Bad beat',a:'drip'},
 {id:'face',e:'😎',cap:'Pokerface',a:'slide'},{id:'pas',e:'🏳️',cap:'Pas',a:'wave'},
 {id:'rak',e:'🦈',cap:'Rekin',a:'slide'},{id:'clown',e:'🤡',cap:'Klaun',a:'wobble'},
 {id:'boom',e:'💥',cap:'Boom!',a:'pulse'},{id:'pijemy',e:'🍻',cap:'Zdrówko',a:'bounce'},
 {id:'czas',e:'⏳',cap:'Szybciej!',a:'spin'},{id:'love',e:'😍',cap:'Kocham te karty',a:'pulse'},
 {id:'zly',e:'🤬',cap:'Serio?!',a:'shake'},{id:'krol',e:'👑',cap:'Król stołu',a:'float'}
];


// ---------- app ----------
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const TAB=Math.random().toString(36).slice(2,8);
let onlineIds=null,kickAsk=null;
let KP=null,me=null,isOwner=false,myHole=null,serverOk=false,isMember=false,live=false;
const SHUF_MS=2700, DEAL_STEP=230; let betChips=[], justDropped=false, dealPlan=null, boardAnim=null, demoHistory=[], histTab='hands', feltPos={}, lastFeedSig='', shuffleUntil=0, tut=null, demo=false,demoSaved=null,lastRealState=null,lastRealMsgs=[],betAmt=0,dealAnimNo=-1,state=null,photos={},watching=false,pendingPhoto=null,busy=false,lastBarKey='',raiseVal=0,lastBoardLen=0;
let messages=[],chatOpen=false,pickerTab=null,gifLib=[],lastSeen=0,firstChatLoad=true;
try{lastSeen=+localStorage.getItem('ns-seen')||0}catch(_){}

// the server's clock: phones with a wrong time still show the right countdown (the preview uses the phone's own clock)
function srvNow(){return Date.now()+(!demo&&KP&&KP.skew?KP.skew():0)}
function toast(t){const el=document.createElement('div');el.className='toast';el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),3200)}
function initials(name){return esc((name||'?').split(/\s+/).map(w=>w[0]||'').join('').slice(0,2).toUpperCase())}
function cardHtml(c,cls=''){
  if(!c) return `<div class="card slot ${cls}"></div>`;
  if(c==='back'||c==='XX') return `<div class="card back ${cls}"></div>`;
  const r=c[0]==='T'?'10':c[0], s={s:'♠',h:'♥',d:'♦',c:'♣'}[c[1]], red=c[1]==='h'||c[1]==='d', sv=SUIT_SVG[c[1]];
  return `<div class="card s-${c[1]} ${red?'red':''} ${cls}" aria-label="${r}${s}"><span class="ci">${r}${sv}</span><span class="frame"></span><span class="pip">${sv}</span><span class="ci b" aria-hidden="true">${r}${sv}</span></div>`;
}
// suit shapes drawn the same on every phone (font symbols look different on iPhone and Samsung)
const SUIT_SVG=(()=>{const w=d=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor">${d}</svg>`;return {
  s:w('<path d="M50 3C41 18 8 38 8 62c0 16 13 25 26 23 7-1 11-5 14-10-1 9-5 16-14 21h32c-9-5-13-12-14-21 3 5 7 9 14 10 13 2 26-7 26-23C92 38 59 18 50 3z"/>'),
  h:w('<path d="M50 94C38 82 5 60 5 33 5 17 17 7 30 7c9 0 16 5 20 13 4-8 11-13 20-13 13 0 25 10 25 26 0 27-33 49-45 61z"/>'),
  d:w('<path d="M50 2 87 50 50 98 13 50z"/>'),
  c:w('<circle cx="50" cy="27" r="21"/><circle cx="26" cy="58" r="21"/><circle cx="74" cy="58" r="21"/><path d="M44 40h12c0 26 4 42 16 56H28c12-14 16-30 16-56z"/>')
}})();
function chipFace(d){return `<span class="holo"></span><i class="st s1">♠</i><i class="st s2">♥</i><i class="st s3">♣</i><i class="st s4">♦</i><span class="core"><b>${d}</b></span>`}
// chips drawn as real piles: each chip is a disc with a striped edge, stacked on top of each other
function pileCols(cols,cls=''){
  cols=cols.filter(c=>c.length); if(!cols.length) return '';
  return `<span class="pile ${cls}" aria-hidden="true">${cols.map(col=>`<span class="pcol">${col.map(d=>`<i class="pc pc${d}"></i>`).join('')}</span>`).join('')}</span>`;
}
// a natural set of chips for an amount: they add up exactly, and a bigger amount makes a taller pile
const SPLIT={200:[100,100],100:[50,50],50:[25,25],25:[10,10,5],10:[5,5]};
function chipList(amount){
  amount=Math.floor(amount||0); if(amount<=0) return [];
  const list=breakdown(amount).flatMap(([d,c])=>Array(c).fill(d));
  const want=Math.max(1,Math.min(16,Math.round(Math.log2(Math.max(1,amount/5))*1.4)));
  while(list.length<want){
    const i=list.findIndex(d=>SPLIT[d]); if(i<0) break;
    list.splice(i,1,...SPLIT[list[i]]); list.sort((a,b)=>b-a);
  }
  return list; // biggest first = bottom of the pile
}
// one mixed pile (a new pile next to it every `h` chips)
function listPile(list,h=10,cls=''){const cols=[];for(let i=0;i<list.length;i+=h)cols.push(list.slice(i,i+h));return pileCols(cols,cls)}
// the pot: the dealer keeps it sorted, one pile per colour
function potPileHtml(amount){
  const cols=[]; chipList(amount).forEach(d=>{let c=cols.find(x=>x[0]===d&&x.length<8); if(!c) cols.push(c=[]); c.push(d)});
  return pileCols(cols.slice(0,7));
}
// chips in front of a player this betting round; mine are exactly the chips I put in (in the order I clicked them)
let placed=null;
function tableChips(id,h,amount){
  if(id===me&&placed&&placed.no===h.no&&placed.stage===h.stage){
    const sum=placed.chips.reduce((a,b)=>a+b,0);
    if(sum===amount) return placed.chips;
    if(sum<amount) return placed.chips.concat(chipList(amount-sum));
  }
  return chipList(amount);
}
// a player's chips: more chips, taller piles; mixed denominations like a real stack in front of a player
function playerStackHtml(chips){
  if(!chips) return '';
  const parts=[]; let rem=chips;
  for(const d of DENOMS){let c=Math.floor(rem/d); if(d!==5&&c>1) c=Math.max(1,Math.ceil(c*0.6)); for(let i=0;i<c;i++) parts.push(d); rem-=c*d;}
  const n=Math.max(1,Math.min(15,Math.ceil(chips/100)));
  const pick=parts.length<=n?parts:Array.from({length:n},(_,i)=>parts[Math.floor(i*parts.length/n)]);
  const cols=[]; pick.forEach(d=>{const c=cols.find(x=>x[0]===d); if(c) c.push(d); else cols.push([d])});
  while(cols.length>3){const a=cols.pop(); cols[cols.length-1].push(...a)}
  return pileCols(cols.map(c=>c.slice().reverse()),'player');
}
// the chips I am putting in: exactly the chips I clicked, in order, growing upwards
function betPileHtml(cls){
  const list=betChips&&betChips.length?betChips:chipList(betAmt);
  if(!list.length) return '';
  const cols=[]; for(let i=0;i<list.length;i+=10) cols.push(list.slice(i,i+10));
  let html=pileCols(cols,cls);
  if(justDropped) html=html.replace(/<i class="pc pc(\d+)"><\/i><\/span><\/span>$/,'<i class="pc pc$1 drop"></i></span></span>');
  return html;
}
// dealing: one card at a time, starting left of the dealer, first round then second round
function dealDelay(id,ci){
  const h=state&&state.hand;
  if(!dealPlan||!h||dealPlan.no!==h.no) return null;
  const k=dealPlan.seq.indexOf(id); if(k<0) return null;
  return dealPlan.start+(ci*dealPlan.seq.length+k)*DEAL_STEP-Date.now();
}
function avatarHtml(p,extra=''){
  const img=photos[p.id];
  return img?`<img src="${esc(img)}" alt="">${extra}`:p.bot?`<span class="botface">🤖</span>${extra}`:`${initials(p.name)}${extra}`;
}

function online(){return serverOk&&isMember||demo}
async function mutate(fn){
  if(demo){
    const prev=viewState(), s=JSON.parse(JSON.stringify(state)); migrate(s);
    if(fn(s,Date.now())===false) return false;
    state=s; try{onStateChange(prev,viewState())}catch(_){} render(); demoTick(); return true;
  }
  return false;
}

// online: every move goes to the server, which checks the rules and deals the cards
async function send(action,args={}){
  if(!KP||busy) return false;
  busy=true; document.body.classList.add('sending');
  try{
    const r=await KP.send(action,args);
    if(!r.ok&&r.error) toast(r.error);
    return !!r.ok&&!(action==='timeout'&&r.unchanged);
  }catch(e){toast('Brak połączenia z serwerem. Sprawdź internet i spróbuj jeszcze raz.');return false}
  finally{busy=false;document.body.classList.remove('sending')}
}
// in the offline preview the same rules run locally
function doIt(action,args,localFn){return demo?mutate(localFn):send(action,args)}

function resizeImage(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const img=new Image();img.onload=()=>{const S=160,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const m=Math.min(img.width,img.height);g.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);res(c.toDataURL('image/jpeg',.75))};img.onerror=rej;img.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
async function savePhoto(dataUrl){ if(demo||!KP) return; try{ await KP.savePhoto(dataUrl); }catch(e){ toast('Nie udało się zapisać zdjęcia.'); } }

// ---------- render: table ----------
function viewState(){
  const s=state?JSON.parse(JSON.stringify(state)):newState();
  if(s.v!==VERSION){s.hand=null;s.players.forEach(p=>p.chips=START);s.sb=5;s.bb=10}
  if(!demo&&s.hand){
    const h=s.hand, rev=h.revealed||{}; h.hole={};
    h.order.forEach(id=>{h.hole[id]=(id===me&&myHole&&myHole.hand_no===h.no)?myHole.cards:(rev[id]||['XX','XX'])});
  }
  return s;
}
function mySeat(){return state&&me?P(state,me):null}
function render(){
  const s=viewState(), h=s.hand, seated=!!mySeat();
  $('btnMenu').hidden=!online();
  $('photoChange').hidden=!seated; $('leaveBtn').hidden=!seated;
  renderRanking(s);
  if(isOwner&&!$('menuBox').hidden) renderOwnerPlayers();
  queueMicrotask(()=>{ // keep "Masz: …" up to date as the flop, turn and river turn over (without rebuilding the bet panel)
    const mh=document.querySelector('#controls .myhand'), hh=viewState().hand;
    if(mh&&hh){const n=myHandHtml(hh); if(n&&mh.outerHTML!==n) mh.outerHTML=n}
  });
  $('join').hidden = seated || watching || !(serverOk||demo) || demo;
  $('fab').hidden = !online() || chatOpen;
  if(!$('join').hidden){ $('joinBtn').disabled = isMember && s.players.length>=MAXP; }

  const curSb=handActive(s)?h.sbAmt:s.sb, curBb=handActive(s)?h.bbAmt:s.bb;
  const pending=handActive(s)&&(s.sb!==h.sbAmt||s.bb!==h.bbAmt);
  const pill=$('blindsPill');
  pill.innerHTML=`<span class="lbl">Ciemne </span>${curSb}/${curBb}${pending?` <em>→ ${s.sb}/${s.bb}</em>`:''}`;
  pill.classList.toggle('owner',isOwner);
  $('chatMembers').textContent = s.players.length ? s.players.map(p=>p.name.split(' ')[0]).join(', ') : 'czat przy stole';
  renderTable(s); renderBar(s); renderLevels(s);
  renderFeed(s);
  scheduleHl(h);
  renderLastHand(s);
  $('logList').innerHTML=(s.log||[]).slice().reverse().map(l=>`<div>${esc(l)}</div>`).join('')||'<div>Jeszcze nic się nie wydarzyło.</div>';
}
let rankTab='game';
function renderRanking(s){
  const box=$('rankList'); if(!box) return;
  $('rankOwner').hidden=!(isOwner&&rankTab==='all');
  $('rtGame').classList.toggle('on',rankTab==='game'); $('rtAll').classList.toggle('on',rankTab==='all');
  $('rtGame').setAttribute('aria-selected',rankTab==='game'); $('rtAll').setAttribute('aria-selected',rankTab==='all');
  $('rankNote').textContent = rankTab==='game'
    ? 'Wyniki od ostatniej „Nowej gry”. Liczą się tylko zakończone rozdania.'
    : 'Wszystkie rozdania od początku, także sprzed resetów gry.';
  const map=(rankTab==='game'?s.game:s.ranking)||{};
  const seated=new Set(s.players.map(p=>p.id));
  const rows=Object.entries(map).map(([id,r])=>({id,name:(P(s,id)||{}).name||r.name,won:r.won||0,lost:r.lost||0,rebuys:r.rebuys||0,hands:r.hands||0,wins:r.wins||0,best:r.best||0,net:(r.won||0)-(r.lost||0),seated:seated.has(id)}))
    .sort((a,b)=>b.net-a.net||b.wins-a.wins);
  if(!rows.length){box.innerHTML='<div class="lh-empty">Ranking pojawi się po pierwszym zakończonym rozdaniu.</div>';return}
  const zl=v=>zlFmt(Math.round(v*ZL_PER_CHIP*100)/100)+' zł';
  box.innerHTML='<div class="rank">'+rows.map((r,i)=>{
    const cls=r.net>0?'up':r.net<0?'down':'even', sign=r.net>0?'+':r.net<0?'−':'±';
    return `<div class="rk p${i+1}"><span class="pos">${i===0&&r.net>0?'👑':i+1}</span>
      <span class="nm2">${esc(r.name||'Gracz')}${r.seated?'':'<small>(nie gra)</small>'}</span>
      <span class="zl2 ${cls}">${sign}${zl(Math.abs(r.net))}<small>${r.net>0?'+':''}${r.net} żet.</small></span>
      <span><span class="wl"><span class="w">zarobione +${zl(r.won)}</span><span class="l">stracone −${zl(r.lost)}</span></span>
      <span class="rb ${r.rebuys?'on':''}">${r.rebuys?`🔄 Dokupienia: ${r.rebuys}× = ${Math.round(r.rebuys*START*ZL_PER_CHIP)} zł`:'Bez dokupień'}</span>
      <span class="st2">rozdań ${r.hands} · wygranych ${r.wins}${r.best?` · największa pula ${r.best}`:''}</span></span></div>`;
  }).join('')+'</div>';
}
function renderLastHand(s){
  const L=s.lastHand, box=$('lastHand');
  if(!L){box.innerHTML='<h3>Ostatnie rozdanie</h3><div class="lh-empty">Tu pojawią się karty wszystkich graczy po zakończeniu rozdania.</div>';return}
  const win=new Set(); Object.values(L.best||{}).forEach(cs=>(cs||[]).forEach(c=>win.add(c)));
  const hs=win.size?win:null;
  const rows=L.players.slice().sort((a,b)=>(b.won>0)-(a.won>0)||(a.folded-b.folded)).map(p=>{
    const cls=p.won>0?'w':(p.folded?'f':'');
    const info=p.won>0?`wygrywa ${p.won}${p.hand?' · '+esc(p.hand):''}`:(p.folded?`pas${p.hand?' · układ: '+esc(p.hand):''}`:(p.hand?esc(p.hand):''));
    return `<div class="lh-row ${cls}"><span class="n">${p.won>0?'★ ':''}${esc(p.name)}</span><span class="cs">${p.cards.map(c=>cardHtml(c,'sm'+(hs&&!p.folded?hlCls(hs,c):''))).join('')}</span><span class="h">${info}</span></div>`;
  }).join('');
  box.innerHTML=`<h3>Ostatnie rozdanie #${L.no}</h3>
    <div class="board">${L.board.length?L.board.map(c=>cardHtml(c,'sm'+hlCls(hs,c))).join(''):'<span class="lh-empty">Karty wspólne nie zostały odkryte.</span>'}</div>${rows}`;
}
// always-visible running account of the hand: whose turn it is and who did what
function renderFeed(s){
  const box=$('feed'); if(!box) return;
  const h=s.hand; let head;
  if(!online()) head='Łączenie ze stołem…';
  else if(h&&handActive(s)&&h.toAct){
    const left=Math.max(0,(isBot(s,h.toAct)?BOT_MS:SKIP_MS)-(srvNow()-(h.turnAt||0)));
    head=(h.toAct===me?'<b class="you">Twoja kolej</b>':`Kolej: <b>${esc(nm(s,h.toAct))}</b>`)+` <span class="fclock" id="feedClock">${fmtClock(left)}</span>`;
  } else if(h&&h.result&&revealing(h)) head='Krupier odkrywa karty…';
  else if(h&&h.result) head='Rozdanie zakończone: '+h.result.winners.map(w=>`<b>${esc(nm(s,w.id))}</b> +${w.amount}`).join(', ');
  else head=s.players.length<2?'Czekamy na graczy':'Czekamy na rozdanie';
  const all=s.log||[], full=(h&&revealing(h)&&boardAnim.hide)?all.slice(0,Math.max(0,all.length-boardAnim.hide)):all;
  const log=full.slice(-16).reverse();
  const sig=full.length+'|'+(log[0]||'');
  const fresh=sig!==lastFeedSig&&lastFeedSig!==''; lastFeedSig=sig;
  box.innerHTML=`<div class="fhead">${head}${log[0]&&!log[0].startsWith('—')?`<span class="flast"> · ${esc(log[0])}</span>`:''}</div><ol class="flist">${log.map((l,i)=>`<li class="${l.startsWith('—')?'sep':''}${i===0&&fresh?' fresh':''}">${esc(l.replace(/^— /,''))}</li>`).join('')||'<li class="sep">Tu pojawią się ruchy graczy.</li>'}</ol>`;
}
function renderLevels(s){
  $('levels').innerHTML=LEVELS.map(([a,b])=>`<button class="btn ${s.sb===a&&s.bb===b?'on':''}" data-level="${a},${b}" type="button">${a} / ${b}</button>`).join('');
  $('blindsNote').textContent = handActive(s) ? 'Zmiana zacznie działać od następnego rozdania.' : 'Wybierz poziom ciemnych dla kolejnych rozdań.';
}
// ---------- chips → złote ----------
const zlFmt=v=>v.toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2});
const moneyAnim={};
function moneyNow(id,target){
  const a=moneyAnim[id];
  if(!a){moneyAnim[id]={from:target,to:target,t0:0};return target}
  if(a.to!==target){const cur=moneyNow(id,a.to);moneyAnim[id]={from:cur,to:target,t0:performance.now()};kickMoney();return cur}
  if(!a.t0) return target;
  const k=Math.min(1,(performance.now()-a.t0)/1400), e=1-Math.pow(1-k,3);
  if(k>=1){a.t0=0;a.from=a.to;return a.to}
  return a.from+(a.to-a.from)*e;
}
function moneyParts(chips,buyins){
  const val=chips*ZL_PER_CHIP, net=(chips-(buyins||1)*START)*ZL_PER_CHIP;
  return {val,net};
}
function moneyInner(id,chips,buyins){
  const shown=moneyNow(id,chips), {val,net}=moneyParts(shown,buyins);
  const r=Math.round(net*100)/100;
  const cls=r>0?'up':r<0?'down':'even', sign=r>0?'+':r<0?'−':'±';
  return `<span class="zl">${zlFmt(val)} zł</span><span class="dl ${cls}">${sign}${zlFmt(Math.abs(r))}</span>`;
}
function moneyHtml(p){
  const b=p.buyins||1;
  return `<div class="money" data-money="${esc(p.id)}" data-chips="${p.chips}" data-buyins="${b}" title="Wartość żetonów i bilans (dokupienia: ${b-1})">${moneyInner(p.id,p.chips,b)}</div>`;
}
let moneyRaf=0;
function kickMoney(){
  if(moneyRaf) return;
  const step=()=>{
    let running=false;
    document.querySelectorAll('[data-money]').forEach(el=>{
      const id=el.dataset.money, a=moneyAnim[id];
      if(a&&a.t0){running=true;el.innerHTML=moneyInner(id,+el.dataset.chips,+el.dataset.buyins)}
    });
    moneyRaf=running?requestAnimationFrame(step):0;
  };
  moneyRaf=requestAnimationFrame(step);
}

const HL_MS=5000;
// while the dealer is still turning over board cards, the result stays hidden
function revealEnd(h){return boardAnim&&h&&boardAnim.no===h.no?boardAnim.end:0}
function revealing(h){return Date.now()<revealEnd(h)}
function resultBase(h){return Math.max((h.result.at||0)-(srvNow()-Date.now()),revealEnd(h))}
function hlCards(h){
  if(!h||!h.result||!h.result.best||!h.result.at) return null;
  if(revealing(h)||Date.now()-resultBase(h)>=HL_MS) return null;
  const set=new Set(); Object.values(h.result.best).forEach(cs=>(cs||[]).forEach(c=>set.add(c)));
  return set.size?set:null;
}
const hlCls=(set,c)=>set?(set.has(c)?' win':' lose'):'';
let hlTimer=0;
function scheduleHl(h){
  clearTimeout(hlTimer);
  if(!h||!h.result||!h.result.at) return;
  const left=HL_MS-(Date.now()-resultBase(h));
  if(left>0) hlTimer=setTimeout(()=>{lastBarKey='';render()},Math.min(1000,left)+30);
}
function layout(s){
  const players=s.players, N=players.length, myIdx=players.findIndex(p=>p.id===me);
  const room=$('room'), W=Math.max(room.clientWidth,200), H=Math.max(room.clientHeight,200);
  const rx=Math.min(45, 50-(60/W)*100*0.9), ry=Math.min(39, 46-(60/H)*100);
  const pos={};
  players.forEach((p,i)=>{
    // I sit at the bottom, the others go round clockwise; the top of the table belongs to the dealer
    const rel=myIdx>=0?(i-myIdx+N)%N:i, M=N-1, left=Math.ceil(M/2), gap=.62, span=Math.PI-gap;
    let off=0; if(rel>0){ if(rel<=left) off=span*(rel/(left+(left>2?0:.45))); else {const r=M-left, k=N-rel; off=-span*(k/(r+(r>2?0:.45)))} }
    let ang=Math.PI/2+off;
    const r=rel<=left?left:M-left, k=rel<=left?rel:N-rel;
    if(rel>0&&r>=3){ // three or four people on one side: spaced evenly from bottom to top, so nobody sits on anybody
      const y=r>=4?82-61*(k-1)/(r-1):78-54*(k-1)/(r-1), sn=Math.max(-.97,Math.min(.97,(y-CENTER.y)/ry)), cs=Math.max(.62,Math.sqrt(1-sn*sn));
      pos[p.id]={x:50+(rel<=left?-1:1)*rx*cs,y,bx:50+(rel<=left?-1:1)*rx*.55*cs,by:CENTER.y+(y-CENTER.y)*.58}; return;
    }
    pos[p.id]={x:50+rx*Math.cos(ang),y:CENTER.y+ry*Math.sin(ang),bx:50+rx*0.58*Math.cos(ang),by:CENTER.y+ry*0.58*Math.sin(ang)};
  });
  return {pos,W,H};
}
function renderTable(s){
  const h=s.hand, players=s.players;
  const L=layout(s), W=L.W, H=L.H;
  // a low table (small laptop screen, browser not full screen): smaller seats, so they fit around the cards
  const phone=innerWidth<=560, full=phone?440:540, few=players.length<=3?40:0;
  $('room').classList.toggle('crowd',players.length>=7);
  $('room').style.setProperty('--ss',Math.max(.6,Math.min(1,(H+few)/full)).toFixed(3));
  // the dealer stands as tall as the room above the table allows (on a wide screen also over the empty top bar)
  $('room').style.setProperty('--dmax',Math.round((H*.26+(innerWidth>=1100?34:innerWidth>=800?16:7))/.525)+'px');
  let html='';
  const rev=h&&revealing(h);
  const winIds=new Set(h&&h.result&&!rev?h.result.winners.map(w=>w.id):[]);
  players.forEach((p,i)=>{
    const {x,y,bx,by}=L.pos[p.id];
    const st=h&&h.st?h.st[p.id]:null, isMe=p.id===me;
    const shown=!!(h&&h.shown&&h.shown[p.id]);
    let cls='seat'; if(isMe)cls+=' me'; if(h&&h.toAct===p.id)cls+=' turn'; if(winIds.has(p.id))cls+=' won';
    if(!st||st.folded) cls+=' out';
    let tag='';
    if(!st) tag = h&&!h.result ? 'czeka' : (p.chips===0?'bez żetonów':'');
    else if(!rev&&h.result&&h.result.showdown&&h.result.hands&&h.result.hands[p.id]) tag=`<span class="tag hand">${esc(h.result.hands[p.id])}</span>`;
    else if(st.folded) tag='pas';
    else if(st.allIn) tag='all-in';
    else if(h.last&&h.last[p.id]) tag=esc(h.last[p.id]);
    if(p.autoFold&&(!st||st.folded)) tag='⏭ auto-fold';
    if(p.away&&(!st||st.folded)){tag='☕ obserwuje';cls+=' away'}
    if(tag && !tag.startsWith('<')) tag=`<span class="tag">${tag}</span>`;
    if(shown && !(h.result&&h.result.showdown)) tag=`<span class="tag hand">pokazuje</span>`;
    let hole='';
    const flyAttr=(ci)=>{const d=dealDelay(p.id,ci); return d!==null&&d>-520?` fly" style="--fx:${((HANDS.x-x)/100*W).toFixed(0)}px;--fy:${((HANDS.y-y)/100*H).toFixed(0)}px;animation-delay:${Math.round(d)}ms`:''};
    if(st && (!st.folded || shown)){
      const show = isMe || ((shown || (h.result&&h.result.showdown)) && !rev);
      const hs=show?hlCards(h):null;
      hole=`<div class="hole">${h.hole[p.id].map((c,ci)=>cardHtml(show?c:'back',(isMe?'md':'sm')+flyAttr(ci)+hlCls(hs,c))).join('')}</div>`;
    }
    if(isMe){ // my cards live in the panel; while dealing, show them landing at my seat
      const d1=dealDelay(p.id,1);
      hole = st&&d1!==null&&d1>-520 ? `<div class="hole">${[0,1].map(ci=>cardHtml('back','sm'+flyAttr(ci))).join('')}</div>` : '';
    }
    const dealer=h&&h.dealer===p.id?'<span class="dealer" title="Rozdający">D</span>':'';
    const turnNow=h&&!h.result&&h.toAct===p.id;
    const ring=turnNow?'<span class="ring"></span>':'';
    const sclock=turnNow?`<span class="seat-clock" id="seatClock">${fmtClock(Math.max(0,(isBot(s,h.toAct)?BOT_MS:SKIP_MS)-(srvNow()-h.turnAt)))}</span>`:'';
    html+=`<div class="${cls}" data-id="${esc(p.id)}" style="left:${x}%;top:${y}%">${sclock}
      <div class="av ${isMe?'mine':''}" ${isMe?'data-photo="1" title="Zmień zdjęcie"':''}>${ring}${avatarHtml(p,dealer)}</div>
      <div class="plate"><div class="nm">${esc(p.name)}</div><div class="ch">${p.chips}</div>${moneyHtml(p)}${(p.buyins||1)>1?`<span class="rbs" title="Dokupienia (każde po 100 zł)"><span class="ri">🔄</span> <span class="rl">dokupienia:</span> <b>${(p.buyins||1)-1}</b></span>`:''}${tag}</div>
      ${hole}
    </div>`;
    if(p.chips>0) html+=`<div class="pstack" data-for="${esc(p.id)}" style="left:${x}%;top:${y}%">${playerStackHtml(p.chips)}</div>`;
    if(st&&st.bet>0){
      html+=`<div class="bet ${isMe?'mine':''}" data-for="${esc(p.id)}" style="left:${bx}%;top:${by}%">${listPile(tableChips(p.id,h,st.bet))}<b>${st.bet}</b></div>`;
    }
  });
  $('seats').innerHTML=html;
  placeFelt(L);

  let c='';
  if(h){
    const hs=hlCards(h), now=Date.now(), BA=boardAnim&&boardAnim.no===h.no?boardAnim:null;
    const slots=[0,1,2,3,4].map(i=>{
      const card=h.board[i]; if(!card) return cardHtml(null);
      const a=BA&&BA.cards[i];
      if(a&&now<a.flipAt) return cardHtml('back',now<a.landAt+400?`bdeal" style="animation-delay:${a.landAt-now}ms`:'');
      if(a&&now<a.flipAt+420) return cardHtml(card,`flipin" style="animation-delay:${a.flipAt-now}ms`);
      return cardHtml(card,hlCls(hs,card));
    }).join('');
    lastBoardLen=h.board.length;
    c+=`<div class="board">${slots}</div>`;
    if(h.result&&!rev){
      c+=`<div class="banner">${h.result.tie?'<span class="tie">Remis</span>':''}${h.result.winners.map(w=>`<b>${esc(nm(s,w.id))}</b> ${h.result.tie?'dzieli pulę':'wygrywa'} ${w.amount}${w.hand?` · ${esc(w.label||w.hand)}`:''}`).join('<br>')}${h.result.refund?`<small class="refund">${esc(nm(s,h.result.refund.id))}: zwrot ${h.result.refund.amount} (nikt nie mógł tego sprawdzić)</small>`:''}</div>`;
    } else c+=`<div class="pot">${potPileHtml(h.pot)}<div><div class="lbl">Pula</div>${h.pot}</div></div>`;
  } else {
    lastBoardLen=0;
    c+= s.players.length<2 ? `<div class="hint">Czekamy na graczy. Wyślij znajomym link do tej strony.</div>` : `<div class="hint">Gotowe do gry. Kliknij „Rozdaj karty”.</div>`;
  }
  $('center').innerHTML=c;
  if(keepBoardClear()) placeFelt(L);
  updatePending();
  dealerFollow(s,L);
}
// nothing may sit on the cards in the middle: a seat that would touch them (picture, name, clock, cards) moves away
function boardZone(){
  const room=$('room').getBoundingClientRect();
  const els=[...document.querySelectorAll('#center .board, #center .pot, #center .banner')];
  if(!els.length) return null;
  const r=els.map(e=>e.getBoundingClientRect()).filter(r=>r.width).reduce((u,r)=>u?{left:Math.min(u.left,r.left),top:Math.min(u.top,r.top),right:Math.max(u.right,r.right),bottom:Math.max(u.bottom,r.bottom)}:{left:r.left,top:r.top,right:r.right,bottom:r.bottom},null);
  if(!r) return null;
  const pad=8; return {room,left:r.left-pad,top:r.top-pad,right:r.right+pad,bottom:r.bottom+pad};
}
function seatBox(seat){
  const av=seat.querySelector('.av').getBoundingClientRect();
  const rs=[seat,seat.querySelector('.hole'),seat.querySelector('.seat-clock')].filter(Boolean).map(e=>e.getBoundingClientRect()).filter(r=>r.width);
  rs.push({left:av.left+av.width/2-34,right:av.left+av.width/2+34,top:av.top-32,bottom:av.top}); // room for the turn clock
  return rs.reduce((u,r)=>({left:Math.min(u.left,r.left),top:Math.min(u.top,r.top),right:Math.max(u.right,r.right),bottom:Math.max(u.bottom,r.bottom)}));
}
function keepBoardClear(){
  const Z=boardZone(); if(!Z) return false;
  const R=Z.room, crowd=$('room').classList.contains('crowd'); let moved=false;
  const hit=(b)=>!(b.right<=Z.left||b.left>=Z.right||b.bottom<=Z.top||b.top>=Z.bottom);
  document.querySelectorAll('#seats .seat[data-id]').forEach(seat=>{
    const b=seatBox(seat); if(!hit(b)) return;
    const cx=(b.left+b.right)/2, cy=(b.top+b.bottom)/2, zx=(Z.left+Z.right)/2, zy=(Z.top+Z.bottom)/2;
    const opts=[
      {dx:0,dy:cy>=zy?Z.bottom-b.top:Z.top-b.bottom},
      {dx:cx>=zx?Z.right-b.left:Z.left-b.right,dy:0},
    ].map(o=>{ // how far the seat would stick out of the table area
      const over=Math.max(0,R.left-(b.left+o.dx))+Math.max(0,(b.right+o.dx)-R.right)+Math.max(0,R.top-(b.top+o.dy))+Math.max(0,(b.bottom+o.dy)-R.bottom);
      return {...o,cost:over*(crowd?1:4)+Math.abs(o.dx)+Math.abs(o.dy)*(crowd?6:1)};
    }).sort((a,c)=>a.cost-c.cost);
    const o=opts[0];
    // never past the edge of the table area: a name cut in half is worse than a card touching the middle
    o.dx=Math.max(R.left-b.left,Math.min(R.right-b.right,o.dx)); if(o.dy) o.dy=Math.max(R.top-b.top,Math.min(R.bottom-b.bottom,o.dy));
    seat.style.left=(parseFloat(seat.style.left)+o.dx/R.width*100)+'%';
    seat.style.top=(parseFloat(seat.style.top)+o.dy/R.height*100)+'%';
    const st=document.querySelector(`#seats .pstack[data-for="${CSS.escape(seat.dataset.id)}"]`);
    if(st){st.style.left=seat.style.left;st.style.top=seat.style.top}
    moved=true;
  });
  return moved;
}
// put each player's chip stack, and their bet further in, on the felt between the seat and the middle
function placeFelt(L){
  const room=$('room'), R=room.getBoundingClientRect(); if(!R.width||!R.height) return;
  const cx=R.width/2, cy=R.height*CENTER.y/100, minFromCenter=Math.min(R.width,R.height)*0.2;
  feltPos={};
  document.querySelectorAll('#seats .seat[data-id]').forEach(seat=>{
    const id=seat.dataset.id, av=seat.querySelector('.av'), a=av.getBoundingClientRect();
    // the seat's area includes cards that stick out of it
    const b=[seat,seat.querySelector('.hole')].filter(Boolean).map(e=>e.getBoundingClientRect()).reduce((u,r)=>({left:Math.min(u.left,r.left),top:Math.min(u.top,r.top),right:Math.max(u.right,r.right),bottom:Math.max(u.bottom,r.bottom)}));
    b.width=b.right-b.left; b.height=b.bottom-b.top;
    const px=a.left-R.left+a.width/2, py=a.top-R.top+a.height/2;
    let dx=cx-px, dy=cy-py; const len=Math.hypot(dx,dy)||1; dx/=len; dy/=len;
    // how far the seat (avatar + name plate) reaches towards the middle
    const bx0=b.left-R.left, by0=b.top-R.top;
    const reach=Math.max(0,Math.min(
      dx>1e-3?(bx0+b.width-px)/dx:dx<-1e-3?(bx0-px)/dx:1e9,
      dy>1e-3?(by0+b.height-py)/dy:dy<-1e-3?(by0-py)/dy:1e9));
    const ext=el=>{if(!el)return 0;const r=el.getBoundingClientRect();return Math.abs(dx)*r.width/2+Math.abs(dy)*r.height/2};
    const sel=s=>document.querySelector(`#seats ${s}[data-for="${CSS.escape(id)}"]`);
    const stack=sel('.pstack'), bet=sel('.bet');
    const limit=Math.max(0,len-minFromCenter);
    const dS=Math.min(reach+6+ext(stack), limit);
    const dB=Math.min(dS+ext(stack)+10+Math.max(ext(bet),22), limit+28);
    const put=(el,d)=>{const X=(px+dx*d)/R.width*100, Y=(py+dy*d)/R.height*100; if(el){el.style.left=X+'%';el.style.top=Y+'%'} return {x:X,y:Y}};
    // my own seat sits at the bottom, right under the pot: there is no room between them (the turn clock lives there),
    // so my pile goes to the right of my picture and my bet to the left of it (where the "Postaw" box appears)
    if(id===me&&dy<-.8){
      const wOf=el=>el?el.getBoundingClientRect().width:0, sw=wOf(stack), bw=Math.max(wOf(bet),34);
      const sx=a.right-R.left+10+sw/2, bxx=a.left-R.left-10-bw/2;
      if(sx+sw/2<=R.width-4&&bxx-bw/2>=4){
        const at=(el,x,y)=>{const X=x/R.width*100, Y=y/R.height*100; if(el){el.style.left=X+'%';el.style.top=Y+'%'} return {x:X,y:Y}};
        const sp=at(stack,sx,py+4), bp=at(bet,bxx,py);
        feltPos[id]={sx:sp.x, sy:sp.y, bx:bp.x, by:bp.y, ax:px/R.width*100, ay:py/R.height*100};
        return;
      }
    }
    put(stack,dS); const bp=put(bet,dB);
    feltPos[id]={sx:(px+dx*dS)/R.width*100, sy:(py+dy*dS)/R.height*100, bx:bp.x, by:bp.y, ax:px/R.width*100, ay:py/R.height*100};
  });
}
// chips I am about to bet are shown on the table, with a "Postaw" button next to them
function updatePending(){
  const el=$('pending'); if(!el) return;
  const s=state?viewState():null, h=s&&s.hand;
  const myTurn=!!(h&&handActive(s)&&h.toAct===me&&mySeat()&&!P(s,me).away);
  const pos=feltPos[me];
  if(!myTurn||!betAmt||!pos){el.hidden=true;$('room').classList.remove('pending-on');return}
  const st=h.st[me];
  el.innerHTML=`<div class="pend-chips">${betPileHtml('pend')}</div>
    <div class="pend-amt">+${betAmt}${st.bet?`<small>razem ${st.bet+betAmt}</small>`:''}</div>
    <button class="pend-x" data-clear="1" type="button" aria-label="Wyczyść stawkę">✕</button>`;
  el.hidden=false; $('room').classList.add('pending-on');
  // next to my seat (left of my picture) so the pot stays visible; above it when there is no room
  const room=$('room').getBoundingClientRect(), av=document.querySelector('#seats .seat.me .av');
  const a=av?av.getBoundingClientRect():null, w=el.offsetWidth, hgt=el.offsetHeight;
  if(a&&a.left-room.left-14>=w+6){
    el.style.left=(a.left-room.left-14-w/2)/room.width*100+'%'; el.style.top=(a.top-room.top+a.height/2)/room.height*100+'%';
  } else if(a){ // phone: just above my picture (the turn clock is shown in the top bar then), so the pot stays visible
    el.style.left=(a.left-room.left+a.width/2)/room.width*100+'%'; el.style.top=(a.top-room.top-4-hgt/2)/room.height*100+'%';
  } else { el.style.left=pos.bx+'%'; el.style.top=pos.by+'%'; }
}

// ---------- sound (synthesized, no files) ----------
let actx=null, muted=false;
try{muted=localStorage.getItem('ns-mute')==='1'}catch(_){}
function ac(){
  if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(_){return null}}
  if(actx.state==='suspended') actx.resume().catch(()=>{});
  return actx;
}
function tone(f,dur,type='sine',vol=.18,when=0,slideTo=0){
  const a=actx; if(!a||muted||a.state!=='running') return;
  const t=a.currentTime+when, o=a.createOscillator(), g=a.createGain();
  o.type=type; o.frequency.setValueAtTime(f,t); if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t+dur+.02);
}
function noise(dur,vol=.15,when=0,freq=2000,q=1){
  const a=actx; if(!a||muted||a.state!=='running') return;
  const t=a.currentTime+when, len=Math.max(1,Math.floor(a.sampleRate*dur)), buf=a.createBuffer(1,len,a.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
  const src=a.createBufferSource(), bp=a.createBiquadFilter(), g=a.createGain();
  src.buffer=buf; bp.type='bandpass'; bp.frequency.value=freq; bp.Q.value=q; g.gain.value=vol;
  src.connect(bp).connect(g).connect(a.destination); src.start(t);
}
const SFX={
  // the rustle follows the routine: a rattle for riffles, soft sweeps for spreading and washing
  shuffle(no=0){const pl=window.KPShuffle?KPShuffle.plan[((no%20)+20)%20]:[];const T=SHUF_MS/1000;
    pl.forEach(p=>{const a=p.a*T,d=(p.b-p.a)*T;
      if(p.m==='riffle'||p.m==='bridge'||p.m==='waterfall'||p.m==='spring'){const s=p.m==='bridge'?.17:.28,e=p.m==='bridge'?.46:.70;for(let i=0;i<24;i++)noise(.03,.17,a+d*(s+(e-s)*i/24),1900+Math.random()*1900,.8);if(p.m==='bridge')noise(.28,.13,a+d*.74,1500,.6);noise(.05,.2,a+d*.95,900,.7)}
      else if(p.m==='overhand'||p.m==='strip'||p.m==='cut3'){for(let i=0;i<6;i++)noise(.06,.18,a+d*(.12+i*.14),1200+Math.random()*500,.7)}
      else{for(let i=0;i<5;i++)noise(.2,.07,a+d*(.05+i*.18),1000+Math.random()*700,.4);noise(.05,.2,a+d*.95,900,.7)}})},
  flip(){noise(.05,.22,0,2600,1);noise(.05,.16,.06,2200,1)},
  deal(n,base=.55,step=.07){for(let i=0;i<n;i++)noise(.035,.16,base+i*step,3500,1.2)},
  chip(k=1){for(let i=0;i<k;i++){const w=i*.06+Math.random()*.02;tone(2500+Math.random()*700,.07,'triangle',.12,w);tone(3600+Math.random()*500,.05,'sine',.06,w+.01)}},
  check(){tone(160,.07,'sine',.35);tone(150,.07,'sine',.3,.12)},
  fold(){noise(.18,.12,0,900,.6)},
  turn(){tone(880,.16,'sine',.2);tone(1318,.28,'sine',.18,.13)},
  tick(){tone(1200,.04,'square',.05)},
  win(){[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.17,i*.12));tone(1568,.5,'sine',.12,.5)},
  lose(){tone(392,.25,'triangle',.12);tone(330,.35,'triangle',.1,.2)}
};
function setMuteUI(){const b=$('btnMute');b.textContent=muted?'🔇':'🔊';b.setAttribute('aria-label',muted?'Włącz dźwięki':'Wycisz dźwięki')}

// ---------- dealer shuffle ----------
// a different routine for each hand (20 of them, then from the start); drawn in 3D by shuffle.js
function playShuffle(no){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.KPShuffle) return;
  shuffleUntil=Date.now()+SHUF_MS;
  const room=$('room'); room.querySelectorAll('.shuffler').forEach(x=>x.remove());
  const el=document.createElement('canvas'); el.className='shuffler'; el.dataset.routine=((no||0)%KPShuffle.count)+1; room.appendChild(el); room.classList.add('shuffling');
  const draw=KPShuffle.player(el,{scale:Math.min(el.clientWidth/6.6,64)}), t0=performance.now();
  if(window.KPDealer) KPDealer.shuffling(true);
  const step=now=>{ if(!el.isConnected) return; const t=(now-t0)/(SHUF_MS-120); draw(no||0,Math.max(0,Math.min(1,t))); if(t<1) requestAnimationFrame(step) };
  requestAnimationFrame(step);
  setTimeout(()=>{el.classList.add('out');if(window.KPDealer)KPDealer.shuffling(false)},SHUF_MS-60);
  setTimeout(()=>{el.remove();if(!room.querySelector('.shuffler'))room.classList.remove('shuffling')},SHUF_MS+260);
}

// ---------- chip and card motion ----------
function flyChips(from,to,amount,delay=0){
  if(!amount) return;
  const el=document.createElement('div'); el.className='flychips';
  el.innerHTML=listPile(chipList(amount),10); el.style.left=from.x+'%'; el.style.top=from.y+'%';
  $('room').appendChild(el);
  setTimeout(()=>{requestAnimationFrame(()=>{el.style.left=to.x+'%';el.style.top=to.y+'%';el.style.opacity='0'})},delay+20);
  setTimeout(()=>el.remove(),delay+900);
}
const CENTER={x:50,y:54}, HANDS={x:50,y:32};               // the pot; the dealer's hands
function dealLeft(){return dealPlan&&state&&state.hand&&dealPlan.no===state.hand.no?Math.max(0,dealPlan.start+(2*dealPlan.seq.length-1)*DEAL_STEP+520-Date.now()):0}
// the dealer looks at the player whose turn it is and shows them with her hand; while dealing she watches the cards
function dealerFollow(s,L){
  if(!window.KPDealer) return; KPDealer.mount($('room'));
  const h=s.hand; if(dealLeft()>0){KPDealer.arms();return}
  if(h&&handActive(s)&&h.toAct&&L.pos[h.toAct]){const p=L.pos[h.toAct]; KPDealer.point((p.x-50)/45,(p.y-15)/80)} else KPDealer.rest();
}

// flop: three cards face down one after another, turned over together a second later; turn and river the same
function startBoardAnim(h,from,hide){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const now=Date.now(), cards={}; let t=now+250;
  const groups=[[0,1,2],[3],[4]].map(g=>g.filter(i=>i>=from&&i<h.board.length)).filter(g=>g.length);
  groups.forEach(g=>{
    g.forEach((i,k)=>{cards[i]={landAt:t+k*300}});
    const flipAt=t+(g.length-1)*300+1000;
    g.forEach(i=>cards[i].flipAt=flipAt);
    g.forEach((i,k)=>setTimeout(()=>{SFX.deal(1,0);if(window.KPDealer){KPDealer.look((i-2)*.25,.4);KPDealer.flick(i>=2)}},t+k*300-now));
    setTimeout(()=>{SFX.flip();render()},flipAt-now);
    t=flipAt+700;
  });
  const end=t-700+450;
  boardAnim={no:h.no,cards,end,hide};
  setTimeout(()=>{lastBarKey='';render()},end-now+30);
}
function buzz(){try{if(!muted&&navigator.vibrate&&!demo)navigator.vibrate([60,60,60])}catch(_){}}
// the screen must not go dark in the middle of a game
let wakeLock=null;
async function keepAwake(){
  const want=!document.hidden&&!demo&&!!mySeat()&&'wakeLock' in navigator;
  try{
    if(want&&!wakeLock){wakeLock=await navigator.wakeLock.request('screen');wakeLock.addEventListener('release',()=>{wakeLock=null})}
    else if(!want&&wakeLock){const w=wakeLock;wakeLock=null;await w.release()}
  }catch(_){wakeLock=null}
}
document.addEventListener('visibilitychange',keepAwake); setInterval(keepAwake,10000);
document.addEventListener('pointerdown',keepAwake,{passive:true});
function onStateChange(prev,next){ onStateChangeFx(prev,next); try{dealerVoice(prev,next)}catch(_){} }
// ---------- the dealer's voice: recorded clips of a natural Polish voice, put together into sentences ----------
// voice/map.json says where each phrase is; every name has its own small file, loaded only for people at this table.
// When a clip is missing (or the browser cannot play it) the phone's own Polish voice says the sentence instead.
const VOICE={on:true,v:null,q:0,map:null,buf:{},at:0,src:[],hook:null};
try{VOICE.on=localStorage.getItem('kp-voice')!=='0'}catch(_){}
const HAS_TTS='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function pickVoice(){
  if(!HAS_TTS) return;
  const vs=speechSynthesis.getVoices().filter(v=>/^pl/i.test(v.lang));
  const sc=v=>(/zosia|ewa|paulina|agnieszka|maja|zofia|natalia|alicja|female|kobiet/i.test(v.name)?5:0)-(/krzysztof|jacek|marek|adam|\bjan\b|\bmale\b|mężczy/i.test(v.name)?8:0)
    +(/enhanced|premium|natural|neural|online|wavenet|rozszerz|ulepsz/i.test(v.name)?3:0)+(/google/i.test(v.name)?2:0);
  VOICE.v=vs.sort((a,b)=>sc(b)-sc(a))[0]||null;
}
if(HAS_TTS){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(_){}}
const slug=n=>n.toLowerCase().replace(/[ąćęłńóśźż]/g,c=>({'ą':'a','ć':'c','ę':'e','ł':'l','ń':'n','ó':'o','ś':'s','ź':'z','ż':'z'}[c]));
let voiceMapP=null;
function voiceMap(){return voiceMapP||(voiceMapP=fetch('voice/map.json').then(r=>r.ok?r.json():null).then(m=>VOICE.map=m).catch(()=>null))}
function voiceBuf(file){ // a decoded clip file (null when it cannot be loaded)
  if(VOICE.buf[file]===undefined){
    const c=ac(); if(!c) return Promise.resolve(null);
    VOICE.buf[file]=fetch('voice/'+file+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>new Promise((ok,no)=>{const p=c.decodeAudioData(a,ok,no);if(p&&p.catch)p.catch(no)})).catch(()=>{delete VOICE.buf[file];return null});
  }
  return VOICE.buf[file];
}
function voiceWarm(){ // get the clips ready before they are needed
  if(!VOICE.on||muted||!actx) return;
  voiceMap().then(m=>{if(!m) return; voiceBuf('base');voiceBuf('num');(state?state.players:[]).forEach(p=>{const n=slug(p.name.split(' ')[0]);voiceBuf('n-'+(m.names[n]?n:'gracz'))})});
}
// "Kuba stawia 150" → the clips to play one after another; null when something has no recording
function voiceClips(text){
  const m=VOICE.map; if(!m) return null;
  const out=[]; let p=0; const letter=/\p{L}/u, bases=voiceClips.keys||(voiceClips.keys=Object.keys(m.base).sort((a,b)=>b.length-a.length));
  const fits=(k,at)=>text.startsWith(k,at)&&!(letter.test(k[k.length-1])&&letter.test(text[at+k.length]||''));
  while(p<text.length){
    if(/[\s.,!·]/.test(text[p])){p++;continue}
    const num=/^\d+/.exec(text.slice(p));
    if(num){const n=+num[0], th=Math.floor(n/1000)*1000, r=Math.floor(n%1000/5)*5; if(th>9000) return null; if(th) out.push(['num',m.num[th]]); if(r) out.push(['num',m.num[r]]); p+=num[0].length; out.gap=1; continue}
    const k=bases.find(k=>fits(k,p)); if(k){out.push(['base',m.base[k]]);p+=k.length;continue}
    const w=/^[\p{L}-]+(?: \p{Lu}\.)?/u.exec(text.slice(p)); if(!w) return null;
    let n=slug(w[0].split(' ')[0]); if(!m.names[n]) n='gracz'; p+=w[0].length;
    const sfx=Object.keys(m.names[n]).sort((a,b)=>b.length-a.length).find(k=>k===''||fits(k,p)); out.push(['n-'+n,m.names[n][sfx]]); p+=sfx.length;
  }
  return out.length?out:null;
}
function voiceStop(){VOICE.src.forEach(s=>{try{s.stop()}catch(_){}});VOICE.src=[];VOICE.at=0;if(HAS_TTS)speechSynthesis.cancel();VOICE.q=0}
async function voicePlay(text){
  await voiceMap(); const cs=voiceClips(text), c=actx; if(!cs||!c||c.state!=='running') return false;
  const bufs=await Promise.race([Promise.all(cs.map(x=>voiceBuf(x[0]))),sleep(1800).then(()=>null)]); if(!bufs||bufs.some(b=>!b)) return false;
  if(!VOICE.on||muted||document.hidden) return true;
  if(VOICE.at-c.currentTime>4.5) voiceStop();                    // never fall far behind the game
  let t=Math.max(c.currentTime+.02,VOICE.at+.10);
  cs.forEach((x,i)=>{const s=c.createBufferSource(), g=c.createGain(); s.buffer=bufs[i]; g.gain.value=1.15; s.connect(g).connect(c.destination); s.start(t,Math.max(0,x[1][0]-.02),x[1][1]+.06); t+=x[1][1]+.015; VOICE.src.push(s); s.onended=()=>{VOICE.src=VOICE.src.filter(y=>y!==s)}});
  VOICE.at=t; return true;
}
function sayPhone(text){
  if(!HAS_TTS) return;
  if(VOICE.q>3){speechSynthesis.cancel();VOICE.q=0}
  const u=new SpeechSynthesisUtterance(text); u.lang='pl-PL'; if(VOICE.v) u.voice=VOICE.v; u.rate=0.95; u.volume=0.8;
  VOICE.q++; u.onend=u.onerror=()=>{VOICE.q=Math.max(0,VOICE.q-1)}; speechSynthesis.speak(u);
}
let sayChain=Promise.resolve();
function say(text,delay=0){
  if(!VOICE.on||muted||!text) return;
  setTimeout(()=>{
    if(!VOICE.on||muted||document.hidden) return;
    if(VOICE.hook){VOICE.hook(text);return}                       // automated tests listen here
    sayChain=sayChain.then(()=>voicePlay(text)).then(ok=>{if(!ok)sayPhone(text)}).catch(()=>{});
  },Math.max(0,delay));
}
// what the dealer says for one line of the table log ("Kuba: stawia 100" → "Kuba stawia 100"); my own moves without my name
function voiceLine(line){
  const myFirst=mySeat()?nm(state,me):'';
  let m;
  if((m=line.match(/^(.+?): czeka$/))) return m[1]===myFirst?'Czek':`${m[1]}, czek`;
  if((m=line.match(/^(.+?): pas/))) return m[1]===myFirst?'Pas':`${m[1]} pasuje`;
  if((m=line.match(/^(.+?): sprawdza (\d+)$/))) return m[1]===myFirst?`Sprawdzasz ${m[2]}`:`${m[1]} sprawdza ${m[2]}`;
  if((m=line.match(/^(.+?): stawia (\d+)$/))) return m[1]===myFirst?`Stawiasz ${m[2]}`:`${m[1]} stawia ${m[2]}`;
  if((m=line.match(/^(.+?): podbija do (\d+)$/))) return m[1]===myFirst?`Podbijasz do ${m[2]}`:`${m[1]} podbija do ${m[2]}`;
  if((m=line.match(/^(.+?): all-in (\d+)$/))) return m[1]===myFirst?`Ol-in! ${m[2]}`:`${m[1]}, ol-in! ${m[2]}`;
  if((m=line.match(/^(.+?): czas minął/))) return m[1]===myFirst?'Twój czas minął':`${m[1]}, czas minął`;
  if((m=line.match(/^(.+?) zgarnia (\d+)/))) return m[1]===myFirst?`Zgarniasz pulę, ${m[2]}`:`${m[1]} zgarnia pulę, ${m[2]}`;
  if((m=line.match(/^(.+?) wygrywa (\d+) · (.+)$/))) return (m[1]===myFirst?`Wygrywasz ${m[2]}! `:`${m[1]} wygrywa ${m[2]}. `)+m[3].replace(/:/g,',');
  return '';
}
function tieLine(wins){
  const myFirst=mySeat()?nm(state,me):'';
  const who=w=>w[1]===myFirst?'Ty':w[1];
  const names=wins.map(who), list=names.length>1?names.slice(0,-1).join(', ')+' i '+names[names.length-1]:names[0];
  const same=wins.every(w=>w[2]===wins[0][2]);
  const amounts=same?`po ${wins[0][2]} żetonów`:wins.map(w=>`${who(w)} ${w[2]}`).join(', ')+' żetonów';
  return `Remis! Podział puli. ${list}, ${amounts}. ${wins[0][3].replace(/:/g,',')}`;
}
// new lines in the table log since the last state (the log keeps the last 80 lines, so the start may have been cut)
function newLogLines(a,b){
  a=a||[]; b=b||[];
  for(let d=0;d<=a.length;d++){const rest=a.length-d; if(rest>b.length) continue; let same=true; for(let i=0;i<rest;i++) if(a[d+i]!==b[i]){same=false;break} if(same) return b.slice(rest)}
  return [];
}
function dealerVoice(prev,next){
  if(!prev||tut) return;
  const added=newLogLines(prev.log,next.log); if(!added.length||added.length>6) return;  // a big jump = reconnect, stay quiet
  const nh=next.hand, ph=prev.hand;
  const revealWait=boardAnim&&nh&&boardAnim.no===nh.no?boardAnim.end-Date.now()+350:500;
  // a tie: two or more players win with the same hand → "Remis! Podział puli…"
  const wins=added.map(l=>l.match(/^(.+?) wygrywa (\d+) · (.+)$/)).filter(Boolean);
  const tie=wins.length>1&&!!(nh&&nh.result?nh.result.tie:wins.every(w=>w[3]===wins[0][3]));
  for(const line of added){
    if(tie&&/ wygrywa \d+ · /.test(line)) continue;
    const t=voiceLine(line); if(!t) continue;
    const win=/ wygrywa | zgarnia /.test(line);
    say(t,win?revealWait:0);
  }
  if(tie) say(tieLine(wins),revealWait);
  if(nh&&ph&&ph.no===nh.no){const nb=(nh.board||[]).length,pb=(ph.board||[]).length;
    if(nb>pb&&!nh.result) say(nb===3?'Flop':nb===4?'Tern':'Riwer',150)}
  if(nh&&!nh.result&&nh.toAct===me&&(!ph||ph.no!==nh.no||ph.toAct!==me)) say('Twoja kolej',!ph||ph.no!==nh.no?dealLeft()+200:250);
}
function onStateChangeFx(prev,next){
  const ph=prev&&prev.hand, nh=next.hand;
  if(!nh) return;
  const L=layout(next), pos=id=>{const p=L.pos[id]; const f=feltPos[id]; return p?(f?{x:f.ax,y:f.ay,bx:f.bx,by:f.by}:p):null};
  const sameHand=ph&&ph.no===nh.no;
  if(!sameHand){
    if(!nh.result){
      const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const di=nh.order.indexOf(nh.dealer), n=nh.order.length;
      const seq=nh.order.map((_,i)=>nh.order[(di+1+i)%n]);
      dealPlan={no:nh.no,start:Date.now()+(reduce?0:SHUF_MS),seq};
      if(!reduce){playShuffle(nh.no);SFX.shuffle(nh.no);SFX.deal(n*2,SHUF_MS/1000+.25,DEAL_STEP/1000)}
      const dealEnd=(reduce?0:SHUF_MS)+(2*n-1)*DEAL_STEP+520;
      if(!reduce&&window.KPDealer) for(let k=0;k<2*n;k++){const p=L.pos[seq[k%n]]; setTimeout(()=>{if(p){KPDealer.look((p.x-50)/45,(p.y-15)/80);KPDealer.flick(p.x>=50)}},SHUF_MS+k*DEAL_STEP-40)}
      setTimeout(()=>{lastBarKey='';render()},dealEnd+40);
      if(nh.toAct===me) setTimeout(()=>{SFX.turn();buzz()},dealEnd+150);
    }
    return;
  }
  // actions
  let chipSound=0;
  nh.order.forEach(id=>{
    const a=ph.st[id], b=nh.st[id], p=pos(id); if(!a||!b||!p) return;
    if(b.total>a.total){const delta=b.total-a.total; flyChips({x:p.x,y:p.y},b.bet>0?{x:p.bx,y:p.by}:CENTER,delta); chipSound++}
    if(b.allIn&&!a.allIn&&window.KPDealer) setTimeout(()=>KPDealer.wink(),350);      // all-in: she winks
    if(b.folded&&!a.folded) SFX.fold();
    else if(nh.last&&nh.last[id]==='czeka'&&(!ph.last||ph.last[id]!=='czeka')) SFX.check();
  });
  if(chipSound) SFX.chip(Math.min(4,chipSound+1));
  // street ended: bets slide into the pot
  const streetEnded = ph.stage!==nh.stage || (!ph.result&&nh.result);
  if(streetEnded) nh.order.forEach(id=>{const a=ph.st[id], b=nh.st[id], p=pos(id); const amt=a?a.bet:0; if(p&&amt>0) flyChips({x:p.bx,y:p.by},CENTER,amt,chipSound?350:0)});
  if(nh.board.length>ph.board.length){
    // entries written at the same moment (e.g. who won) stay hidden until the cards are turned over
    const pl=prev.log||[], nl=next.log||[], pos=pl.length?nl.lastIndexOf(pl[pl.length-1]):-1;
    startBoardAnim(nh,ph.board.length,pos>=0?nl.length-1-pos:0);
  }
  const wait=Math.max(0,revealEnd(nh)-Date.now());
  // hand finished: pot goes to the winners
  if(!ph.result&&nh.result){
    nh.result.winners.forEach((w,i)=>{const p=pos(w.id); if(p) flyChips(CENTER,{x:p.x,y:p.y},w.amount,wait+700+i*150)});
    if(nh.result.refund){const p=pos(nh.result.refund.id); if(p) flyChips(CENTER,{x:p.x,y:p.y},nh.result.refund.amount,wait+300)}
    const iWon=nh.result.winners.some(w=>w.id===me), iPlayed=!!nh.st[me];
    setTimeout(()=>{if(window.KPDealer){if(iWon)KPDealer.wink();else KPDealer.smile()}},wait+500);
    setTimeout(()=>{iWon?SFX.win():(iPlayed?SFX.lose():SFX.chip(3))},wait+650);
  }
  if(nh.toAct===me&&ph.toAct!==me){SFX.turn();buzz()}
}

// ---------- turn timer ----------
let autoActedFor=null, lastTickSec=-1, lastTurnKey='', sureFor='';
let lastTimeoutTry=0;
let botNext=0;
function tickTimer(){
  // a test bot thinks for 5 s, then the server makes its move (any open app may ask; only one move counts)
  if(state&&handActive(state)&&isBot(state,state.hand.toAct)&&srvNow()-(state.hand.turnAt||0)>=BOT_MS&&Date.now()>=botNext&&!tut){
    botNext=Date.now()+1000+Math.random()*400;
    if(demo) mutate((ns,now)=>botMove(ns,now));
    else if(KP&&serverOk) KP.send('botMove',{}).catch(()=>{});
  }
  if(!demo&&state&&handActive(state)&&state.hand.toAct!==me&&mySeat()){
    const lft=SKIP_MS-(srvNow()-(state.hand.turnAt||0));
    if(lft<-3000&&Date.now()-lastTimeoutTry>5000){lastTimeoutTry=Date.now();KP&&KP.send('timeout',{}).catch(()=>{})}
  }
  if(!state) return;
  const s=viewState(), h=s.hand;
  if(!handActive(s)||!h.toAct) return;
  const lim=isBot(s,h.toAct)?BOT_MS:SKIP_MS;
  const left=Math.max(0,lim-(srvNow()-(h.turnAt||0)));
  const ring=document.querySelector('.seat.turn .ring');
  if(ring){ring.style.setProperty('--p',(left/lim).toFixed(3));ring.style.setProperty('--rc',lim===BOT_MS?'#8fb3ff':left<15000?'#e5534b':'var(--brass)')}
  const sc=$('seatClock'); if(sc){sc.textContent=fmtClock(left);sc.classList.toggle('low',left<15000)}
  const fc=$('feedClock'); if(fc){fc.textContent=fmtClock(left);fc.classList.toggle('low',left<15000)}
  if(h.toAct===me){
    const sec=Math.ceil(left/1000);
    if(sec<=5&&sec>0&&sec!==lastTickSec){lastTickSec=sec;SFX.tick()}
    if(left===0&&autoActedFor!==h.turnAt&&!tut){
      autoActedFor=h.turnAt;
      doIt('timeout',{},(ns,now)=>timeoutFold(ns,now)).then(ok=>{if(ok)toast('Czas minął: automatyczny fold. Kliknij „Usiądź”, gdy wrócisz.')});
    }
  }
}

// ---------- render: action bar ----------
function fmtClock(ms){const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function updateBetUI(){
  const i=$('betInput'); if(i&&document.activeElement!==i) i.value=betAmt||'';
  const mx=i?+i.dataset.max:0;
  document.querySelectorAll('.tok[data-add]').forEach(t=>t.disabled=betAmt+ +t.dataset.add>mx);
  const sp=$('stakePile'); if(sp) sp.innerHTML=betPileHtml('panel');
  // middle button: Check / Call with nothing staked; Bet as soon as chips are added
  const m=$('midAct');
  if(m){const tc=+m.dataset.tocall||0;
    if(betAmt>0){m.dataset.a='bet';m.classList.add('betgo');m.innerHTML=`Bet<small>${betAmt}</small>`}
    else{m.classList.remove('betgo');if(tc>0){m.dataset.a='call';m.innerHTML=`Call<small>${tc}</small>`}else{m.dataset.a='check';m.innerHTML='Check'}}}
  updatePending();
  justDropped=false;
}
// ready amounts for a bet or raise: the smallest allowed, half the pot, the whole pot
function quickBets(h,st,p,toCall){
  const min=Math.min(p.chips,h.currentBet+h.minRaise-st.bet), up=v=>Math.ceil(v/UNIT)*UNIT;
  const size=f=>Math.min(p.chips,Math.max(min,up(toCall+(h.pot+toCall)*f)));
  const out=[]; [['Min',min],['½ puli',size(.5)],['¾ puli',size(.75)],['Pula',size(1)]].forEach(([t,v])=>{if(v<p.chips&&!out.some(o=>o[1]===v))out.push([t,v])});
  return out;
}
function renderBar(s){
  const h=s.hand, meP=mySeat()?P(s,me):null;
  let status='', key='', controls='';
  if(!online()){status=serverOk?'':'Łączenie z serwerem…'; key='nodb'+serverOk;}
  else if(!meP){status= watching?'Oglądasz grę.':''; key='watch'+watching;
    if(watching) controls=`<div class="acts" style="grid-template-columns:1fr"><button class="btn primary" data-a="sit">Usiądź przy stole</button></div>`;}
  else {
    const live=handActive(s), st=live&&h.st?h.st[me]:null, myTurn=live&&h.toAct===me;
    const left=live?Math.max(0,SKIP_MS-(srvNow()-h.turnAt)):0;
    const toCall=myTurn?Math.min(h.currentBet-st.bet,meP.chips):0;
    const minRaiseAdd=myTurn?h.currentBet+h.minRaise-st.bet:0;
    const late=live&&!myTurn&&srvNow()-(h.turnAt||0)>SKIP_MS+5000;
    const elig=s.players.filter(p=>p.chips>0&&!p.away).length;
    const canShow=!!(h&&h.result&&!h.result.showdown&&h.st&&h.st[me]&&!(h.shown&&h.shown[me]));
    const lockLeft=h&&h.result&&h.result.at?Math.ceil((HL_MS-(Date.now()-resultBase(h)))/1000):0;
    key=`p${lockLeft>0?lockLeft:0}${live}${myTurn}${h?h.no:0}${h?h.stage:''}${h?h.currentBet:0}${st?st.bet:0}${meP.chips}${late}${st&&st.folded}${elig}${canShow}${photos[me]?1:0}${meP.away?'a':''}${meP.autoFold?'f':''}`;
    // the stake is cleared only when a new turn starts, not whenever the panel is redrawn
    const turnKey=myTurn?`${h.no}|${h.stage}|${h.turnAt}|${h.currentBet}`:'';
    if(turnKey!==lastTurnKey){lastTurnKey=turnKey;betAmt=0;betChips=[];sureFor=''}
    const who=live&&h.toAct?esc(nm(s,h.toAct)):'';
    if(meP.autoFold&&!meP.away) status = 'Automatyczny fold włączony: pasujesz w każdej kolejce.';
    else if(meP.away) status = live?`Obserwujesz. Ruch: <b>${who}</b>`:'Obserwujesz grę.';
    else if(!live) status = elig<2 ? 'Potrzeba co najmniej 2 graczy przy stole.' : (h?'Rozdanie zakończone.':'Wszyscy gotowi?');
    else if(myTurn) status='';
    else status=(st&&!st.folded?`Ruch: <b>${who}</b>`:(st?`Spasowałeś. Ruch: <b>${who}</b>`:`Dołączysz od następnego rozdania. Ruch: <b>${who}</b>`));
    const strip=`<div class="me-strip">
        <div class="av mine" data-photo="1" title="Zmień zdjęcie">${avatarHtml(meP)}</div>
        <div class="who"><b>${esc(meP.name)}</b>${moneyHtml(meP)}</div>
        ${!meP.away&&h&&h.st&&h.st[me]&&h.hole[me]?`<div class="mycol"><div class="mycards">${h.hole[me].map((c,ci)=>{const dd=dealDelay(me,ci),w=dd===null?-999:dd+480;return cardHtml(c,'md'+(h.st[me].folded?' dim':'')+hlCls(hlCards(h),c)+(w>-300?` late" style="animation-delay:${Math.max(0,w)}ms`:''))}).join('')}</div>${myHandHtml(h)}</div>`:''}
        <div class="stackv">${meP.chips}<small>żetonów</small></div>
      </div>`;
    const rack=`<div class="rack">${DENOMS.slice().reverse().map(d=>`<button class="tok d${d}" data-add="${d}" type="button" aria-label="Postaw ${d}" ${myTurn?'':'disabled'}>${chipFace(d)}</button>`).join('')}</div>`;
    let rest='';
    if(myTurn){
      const raiseOk=canRaise(h,me), cap=raiseOk?meP.chips:Math.min(meP.chips,toCall);
      rest=`<div class="need">Do sprawdzenia: <b>${toCall}</b>${!raiseOk&&meP.chips>toCall?' · <span class="noraise">bez podbicia: all-in rywala był mniejszy niż pełne podbicie</span>':meP.chips>toCall?` · min. podbicie: <b>${Math.min(minRaiseAdd,meP.chips)}</b>`:''}</div>
      ${raiseOk&&meP.chips>toCall?`<div class="quick">${quickBets(h,st,meP,toCall).map(([t,v])=>`<button type="button" data-quick="${v}">${t}<b>${v}</b></button>`).join('')}</div>`:''}
      <div class="stake"><div class="stake-pile" id="stakePile"></div><input type="number" id="betInput" inputmode="numeric" min="0" step="${UNIT}" data-max="${cap}" placeholder="0" aria-label="Kwota do postawienia"><button class="btn" data-clear="1" type="button">Wyczyść</button></div>
      <div class="big-acts">
        <button class="btn fold" data-a="fold" type="button">Fold</button>
        <button class="btn call" id="midAct" type="button" data-tocall="${toCall}"></button>
        <button class="btn allin" data-a="allin" type="button" ${raiseOk||meP.chips<=toCall?'':'disabled'}>All-in<small>${raiseOk||meP.chips<=toCall?meP.chips:'niedostępny'}</small></button>
      </div>`;
    } else if(!live){
      const cols=1+(meP.chips===0?1:0)+(canShow?1:0);
      rest=`<div class="big-acts" style="grid-template-columns:repeat(${cols},1fr)">
        ${canShow?`<button class="btn call" data-a="show" type="button">Pokaż karty</button>`:''}
        ${meP.chips===0?`<button class="btn fold" data-a="rebuy" type="button">Dokup się<small>${START} żet. = ${Math.round(START*ZL_PER_CHIP)} zł</small></button>`:''}
        <button class="btn allin" data-a="deal" type="button" ${elig<2||lockLeft>0?'disabled':''}>${h?'Następne rozdanie':'Rozdaj karty'}${lockLeft>0?`<small>za ${lockLeft} s</small>`:''}</button></div>`;
    } else if(late){
      rest=`<div class="acts" style="grid-template-columns:1fr"><button class="btn" data-a="skip">${who} nie odpowiada: spasuj za niego</button></div>`;
    }
    const autoBox=`<label class="autofold ${meP.autoFold?'on':''}"><input type="checkbox" id="autoFoldBox" ${meP.autoFold?'checked':''}><span>Automatyczny fold<small>pasuję w każdej kolejce</small></span></label>`;
    const awayBtn=`<div class="panel-row">${!myTurn?`<button class="btn away-btn" data-a="away" type="button">☕ Odejdź od stołu (obserwuj)</button>`:''}${autoBox}</div>`;
    if(meP.away){
      controls=`<div class="me-panel">${strip}<div class="away-note">☕ Obserwujesz grę. Nie dostajesz kart, a Twoje miejsce i żetony czekają.</div>
        <div class="big-acts" style="grid-template-columns:1fr"><button class="btn allin" data-a="back" type="button">Usiądź<small>wracasz od następnego rozdania</small></button></div></div>`;
    } else controls=`<div class="me-panel ${myTurn?'myturn':''}">${strip}${rack}${rest}${awayBtn}</div>`;
  }
  $('status').innerHTML=status;
  if(key!==lastBarKey){
    const typing=document.activeElement&&document.activeElement.id==='betInput';
    $('controls').innerHTML=controls; lastBarKey=key; updateBetUI();
    if(typing){const i=$('betInput'); if(i){i.value=betAmt||'';i.focus({preventScroll:true})}}
  }
}

// ---------- chat ----------
const NAME_COLORS=['#25d366','#53bdeb','#ffb347','#ff7a8a','#c792ea','#7fdbca','#f4d35e','#ff9f68','#9be15d'];
function colorFor(id){let h=0;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))>>>0;return NAME_COLORS[h%NAME_COLORS.length]}
function myChatName(){const p=mySeat();if(p)return p.name;try{const n=localStorage.getItem('ns-name');if(n)return n}catch(_){}return 'Widz'}
function isEmojiOnly(t){const s=t.replace(/\s/g,'');if(!s||s.length>24)return false;return /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\p{Regional_Indicator}|‍|️|⃣|[#*0-9])+$/u.test(s)&&!/^[#*0-9]+$/.test(s)}
function fmtTime(ts){const d=new Date(ts);return d.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}
function fmtDay(ts){const d=new Date(ts),t=new Date();const y=new Date();y.setDate(t.getDate()-1);
  if(d.toDateString()===t.toDateString())return 'Dzisiaj'; if(d.toDateString()===y.toDateString())return 'Wczoraj';
  return d.toLocaleDateString('pl-PL',{day:'numeric',month:'long'})}
function stickerHtml(id){const k=STICKERS.find(x=>x.id===id)||STICKERS[0];return `<div class="sticker"><span class="e a-${k.a}">${k.e}</span><span class="cap">${esc(k.cap)}</span></div>`}
function renderChat(){
  const box=$('msgs'); if(!box) return;
  const nearBottom=box.scrollHeight-box.scrollTop-box.clientHeight<80;
  if(!messages.length){box.innerHTML='<div class="empty-chat">Wiadomości z tego czatu widzą wszyscy przy stole. Napisz coś pierwszy!</div>';return}
  let html='',prevDay='',prevUid=null,prevAt=0;
  for(const m of messages){
    const day=fmtDay(m.at); if(day!==prevDay){html+=`<div class="day">${esc(day)}</div>`;prevDay=day;prevUid=null}
    const mine=m.uid===me, first=m.uid!==prevUid||m.at-prevAt>5*60000;
    const meta=`<span class="meta">${fmtTime(m.at)}${mine?'<span class="tick">✓✓</span>':''}</span>`;
    const who=!mine&&first?`<div class="who" style="color:${colorFor(m.uid)}">${esc(m.name||'Gracz')}</div>`:'';
    let cls=`msg ${mine?'out':'in'}${first?' first':''}`, body='';
    if(m.kind==='sticker'){cls+=' big';body=`${who}${stickerHtml(m.sticker)}${meta}`}
    else if(m.kind==='gif'&&m.gif){cls+=' media';body=`${who}<img class="gif" src="${esc(KP?KP.gifUrl(m.gif):'')}" alt="GIF" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{textContent:'GIF niedostępny',style:'padding:20px;color:#8696a0'}))">${meta}`}
    else if(isEmojiOnly(m.text||'')){cls+=' big';body=`${who}<div class="txt">${esc(m.text)}</div>${meta}`}
    else body=`${who}<span class="txt">${esc(m.text||'')}</span>${meta}`;
    html+=`<div class="${cls}">${body}</div>`;
    prevUid=m.uid; prevAt=m.at;
  }
  box.innerHTML=html;
  if(nearBottom||firstChatLoad) box.scrollTop=box.scrollHeight;
}
function updateBadge(){
  const unread=messages.filter(m=>m.at>lastSeen&&m.uid!==me).length;
  const b=$('badge'); b.hidden=!unread||chatOpen; b.textContent=unread>99?'99+':unread;
}
function markSeen(){if(messages.length){lastSeen=messages[messages.length-1].at;try{localStorage.setItem('ns-seen',String(lastSeen))}catch(_){}}updateBadge()}
function setChat(open){
  chatOpen=open; $('main').classList.toggle('chat-open',open); $('fab').hidden=open||!online();
  if(open){markSeen();firstChatLoad=true;renderChat();firstChatLoad=false;setTimeout(()=>{if(matchMedia('(min-width:860px)').matches)$('chatInput').focus()},50)}
  else{$('picker').hidden=true}
  requestAnimationFrame(()=>{if(state)renderTable(viewState())});
}
async function sendMsg(data){
  if(demo){messages=messages.concat(Object.assign({uid:me,name:myChatName(),at:Date.now()},data));renderChat();return true}
  if(!KP||!isMember){toast('Najpierw wejdź do stołu.');return false}
  try{ await KP.sendChat(Object.assign({name:myChatName()},data)); return true; }
  catch(e){ toast('Nie udało się wysłać wiadomości.'); return false; }
}
function renderPicker(){
  const tabs=EMOJI_TABS.map((t,i)=>`<button type="button" data-ptab="${i}" class="${pickerTab===i?'on':''}" title="${t[1]}">${t[0]}</button>`).join('')
    +`<button type="button" class="txt ${pickerTab==='stk'?'on':''}" data-ptab="stk">NAKLEJKI</button><button type="button" class="txt ${pickerTab==='gif'?'on':''}" data-ptab="gif">GIF</button>`;
  $('ptabs').innerHTML=tabs;
  const g=$('pgrid');
  if(pickerTab==='stk'){g.className='pgrid wide';g.innerHTML=STICKERS.map(k=>`<button type="button" class="stk-pick" data-stk="${k.id}">${stickerHtml(k.id)}</button>`).join('')}
  else if(pickerTab==='gif'){
    g.className='pgrid wide';
    g.innerHTML=`<div class="pnote">GIF-y dodane przez graczy. Dodaj własny z telefonu, a zostanie tu dla wszystkich.</div>`
      +(KP&&!demo?`<button type="button" class="gif-add" data-gifadd="1">+ Dodaj GIF</button>`:'<div class="pnote">W podglądzie nie można dodawać GIF-ów.</div>')
      +gifLib.slice().reverse().map(id=>`<button type="button" class="gif-pick" data-gif="${esc(id)}"><img src="${esc(KP?KP.gifUrl(id):'')}" alt="GIF" loading="lazy"></button>`).join('');
  }
  else{const t=EMOJI_TABS[pickerTab||0];g.className='pgrid';g.innerHTML=t[2].split(' ').map(e=>`<button type="button" class="em" data-em="${e}">${e}</button>`).join('')}
}
function openPicker(tab){
  const p=$('picker');
  if(!p.hidden&&(pickerTab===tab||(tab===0&&typeof pickerTab==='number'))){p.hidden=true;return}
  pickerTab=tab; p.hidden=false; renderPicker();
}
async function uploadGif(file){
  if(!KP||demo){toast('W podglądzie nie można dodawać GIF-ów.');return}
  if(file.size>20*1024*1024){toast('Plik jest za duży (max 20 MB).');return}
  toast('Wysyłam GIF…');
  try{
    const path=await KP.uploadGif(file);
    await sendMsg({kind:'gif',gif:path});
    $('picker').hidden=true;
  }catch(e){toast('Nie udało się wysłać GIF-a. Wybierz GIF, WebP, PNG, JPG lub MP4 do 20 MB.')}
}

// ---------- events ----------
document.addEventListener('click',async e=>{
  const close=e.target.closest('[data-close]'); if(close){$(close.dataset.close).hidden=true;return}
  const add=e.target.closest('[data-add]'); if(add){const i=$('betInput');if(!i)return;const d=+add.dataset.add;if(betAmt+d>+i.dataset.max)return;betAmt+=d;betChips=(betChips||[]).concat(d);justDropped=true;if(document.activeElement===i)i.blur();updateBetUI();SFX.chip(1);return}
  const qb=e.target.closest('[data-quick]'); if(qb){betAmt=+qb.dataset.quick;betChips=null;const i=$('betInput');if(i)i.value=betAmt;updateBetUI();SFX.chip(2);return}
  if(e.target.closest('[data-clear]')){betAmt=0;betChips=[];const i=$('betInput');if(i)i.value='';updateBetUI();return}
  const lv=e.target.closest('[data-level]'); if(lv){const [a,b]=lv.dataset.level.split(',').map(Number);
    await doIt('blinds',{sb:a,bb:b},s=>setBlinds(s,a,b));$('blindsBox').hidden=true;return}
  const pt=e.target.closest('[data-ptab]'); if(pt){const v=pt.dataset.ptab;pickerTab=isNaN(+v)?v:+v;renderPicker();return}
  const em=e.target.closest('[data-em]'); if(em){const i=$('chatInput');const pos=i.selectionStart??i.value.length;i.value=i.value.slice(0,pos)+em.dataset.em+i.value.slice(i.selectionEnd??pos);const np=pos+em.dataset.em.length;try{i.setSelectionRange(np,np)}catch(_){}return}
  const sk=e.target.closest('[data-stk]'); if(sk){if(await sendMsg({kind:'sticker',sticker:sk.dataset.stk}))$('picker').hidden=true;return}
  const gf=e.target.closest('[data-gif]'); if(gf){if(await sendMsg({kind:'gif',gif:gf.dataset.gif}))$('picker').hidden=true;return}
  if(e.target.closest('[data-gifadd]')){$('gifFile').click();return}
  if(e.target.closest('[data-photo]')){$('photoQuick').click();return}
  const b=e.target.closest('[data-a]'); if(!b) return;
  const a=b.dataset.a;
  if(a==='sit'){watching=false;render();return}
  if(a==='away') return doIt('away',{},(s,now)=>sitOut(s,me,now));
  if(a==='back') return doIt('back',{},s=>sitIn(s,me));
  if(a==='deal') return doIt('deal',{},(s,now)=>{readyBots(s);return dealHand(s,now)});
  if(a==='rebuy') return doIt('rebuy',{},s=>rebuy(s,me));
  if(a==='show') return doIt('show',{},s=>showCards(s,me));
  if(a==='skip') return doIt('timeout',{},(s,now)=>timeoutFold(s,now));
  if(a==='bet'){
    const s=viewState(),h=s.hand,p=P(s,me); if(!handActive(s)||h.toAct!==me||!p) return;
    const st=h.st[me], toCall=h.currentBet-st.bet, amt=Math.floor(betAmt||0);
    let type=null,to=0;
    if(amt<=0){ if(toCall<=0) type='check'; else {toast('Kliknij żetony albo wpisz kwotę.');return} }
    else if(amt>=p.chips) type='allin';
    else if(amt%UNIT){toast(`Kwota musi być wielokrotnością ${UNIT}.`);return}
    else if(amt<toCall){toast(`Za mało. Do sprawdzenia: ${toCall}.`);return}
    else if(amt===toCall) type='call';
    else { to=st.bet+amt; if(to<h.currentBet+h.minRaise){toast(`Za małe podbicie. Postaw ${toCall} (call) albo co najmniej ${h.currentBet+h.minRaise-st.bet}.`);return} type='raise'; }
    if(amt>0) placed={no:h.no,stage:h.stage,chips:tableChips(me,h,st.bet).concat(betChips&&betChips.length?betChips:chipList(Math.min(amt,p.chips)))};
    return doIt('act',{type,amount:to},(ns,now)=>act(ns,me,type,to,now));
  }
  // two moves that are easy to hit by accident ask once more: all-in, and a fold when checking is free
  if(a==='allin'||a==='fold'){
    const h=viewState().hand, st=h&&h.st&&h.st[me];
    if(st&&handActive(state)&&h.toAct===me&&(a==='allin'||h.currentBet<=st.bet)&&sureFor!==a){
      sureFor=a; const old=b.innerHTML; b.classList.add('sure');
      b.innerHTML=a==='allin'?'Na pewno?<small>dotknij jeszcze raz</small>':'Pas?<small>możesz czekać za darmo</small>';
      setTimeout(()=>{if(sureFor===a)sureFor='';if(b.isConnected){b.classList.remove('sure');b.innerHTML=old}},3000);
      return;
    }
    sureFor='';
  }
  if(['fold','check','call','allin'].includes(a)) return doIt('act',{type:a},(s,now)=>act(s,me,a,0,now));
});
document.addEventListener('input',e=>{if(e.target.id==='betInput'){betAmt=Math.max(0,Math.floor(+e.target.value||0));betChips=null;updateBetUI()}});
document.addEventListener('keydown',e=>{if(e.target.id==='betInput'&&e.key==='Enter'){e.preventDefault();const b=document.querySelector('[data-a="bet"]');if(b)b.click()}});
$('fab').onclick=()=>setChat(true);
$('btnMute').onclick=()=>{muted=!muted;if(muted)voiceStop();try{localStorage.setItem('ns-mute',muted?'1':'0')}catch(_){}setMuteUI();if(!muted){ac();setTimeout(()=>SFX.chip(2),30)}};
setMuteUI();
document.addEventListener('pointerdown',()=>{ac();voiceWarm()},{passive:true});
setInterval(tickTimer,250);
$('chatClose').onclick=()=>setChat(false);
$('emojiBtn').onclick=()=>openPicker(typeof pickerTab==='number'?pickerTab:0);
$('gifBtn').onclick=()=>openPicker('gif');
$('gifFile').onchange=e=>{const f=e.target.files[0];if(f)uploadGif(f);e.target.value=''};
$('comp').onsubmit=async e=>{e.preventDefault();const i=$('chatInput');const t=i.value.trim();if(!t)return;i.value='';if(!await sendMsg({kind:'text',text:t.slice(0,500)}))i.value=t};
$('blindsPill').onclick=()=>{if(isOwner)$('blindsBox').hidden=false};
$('blindsMenuBtn').onclick=()=>{$('menuBox').hidden=true;$('blindsBox').hidden=false};
$('btnLog').onclick=()=>{$('logBox').hidden=false; if(histTab==='games') loadGames()};
document.addEventListener('change',async e=>{
  if(e.target.id!=='autoFoldBox') return;
  const on=e.target.checked;
  const ok=await doIt('autofold',{on},(s,now)=>setAutoFold(s,me,on,now));
  if(!ok){e.target.checked=!on}
  else toast(on?'Automatyczny fold włączony: będziesz pasować w każdej kolejce.':'Automatyczny fold wyłączony.');
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-htab]'); if(!b) return;
  histTab=b.dataset.htab;
  $('htHands').classList.toggle('on',histTab==='hands'); $('htGames').classList.toggle('on',histTab==='games');
  $('histHands').style.display=histTab==='hands'?'flex':'none'; $('histGames').hidden=histTab!=='games';
  if(histTab==='games') loadGames();
});
// history of games: the game in progress, then finished games (date, players, won / lost, rebuys, who left early)
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-copy]'); if(!b) return;
  const text=decodeURIComponent(b.dataset.copy);
  try{await navigator.clipboard.writeText(text);toast(b.dataset.copyMsg||'Skopiowano rozliczenie: wklej je na czat.')}
  catch(_){toast('Nie udało się skopiować. Zrób zrzut ekranu rozliczenia.')}
});
// the game just ended: show everyone the settlement right away
function openGamesHistory(){histTab='games';$('logBox').hidden=false;$('htHands').classList.remove('on');$('htGames').classList.add('on');$('histHands').style.display='none';$('histGames').hidden=false;loadGames()}
async function loadGames(){
  const box=$('histGames');
  let list=[];
  if(demo) list=demoHistory;
  else if(KP&&KP.history){ box.innerHTML='<div class="lh-empty">Wczytuję historię gier…</div>'; try{list=await KP.history()}catch(_){box.innerHTML='<div class="lh-empty">Nie udało się wczytać historii. Spróbuj za chwilę.</div>';return} }
  renderGames(list);
}
function renderGames(list){
  const s=viewState(), box=$('histGames');
  const zl=v=>(v>0?'+':v<0?'−':'±')+zlFmt(Math.abs(v)*ZL_PER_CHIP)+' zł';
  const cls=v=>v>0?'up':v<0?'down':'even';
  const tm=ts=>new Date(ts).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'});
  const day=ts=>new Date(ts).toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const rows=ps=>ps.map(p=>`<div class="grow"><span class="gn">${esc(p.name)}</span><span class="gz ${cls(p.net)}">${zl(p.net)}</span>
    <small>wygrane ${zlFmt(p.won*ZL_PER_CHIP)} zł · przegrane ${zlFmt(p.lost*ZL_PER_CHIP)} zł · rozdań ${p.hands}${p.rebuys?` · dokupienia: ${p.rebuys}`:''}${p.leftAt?` · <span class="left">wyjście przed końcem gry: ${tm(p.leftAt)}</span>`:''}</small></div>`).join('');
  const money=v=>zlFmt(v*ZL_PER_CHIP)+' zł';
  const settleHtml=(ps,title,label)=>{
    const tr=settle(ps);
    const text=`KULAS POKER · ${label}\n`+(tr.length?tr.map(t=>`${t.from} → ${t.to}: ${money(t.amount)}`).join('\n'):'Wszyscy na zero, nikt nikomu nic nie przelewa.');
    return `<div class="settle"><div class="st-head"><b>💸 ${title}</b><button class="btn st-copy" type="button" data-copy="${esc(encodeURIComponent(text))}">Kopiuj</button></div>${tr.length?tr.map(t=>`<div class="st-row"><span class="st-n">${esc(t.from)} <span class="st-arrow">→</span> ${esc(t.to)}</span><b>${money(t.amount)}</b></div>`).join(''):'<div class="st-zero">Wszyscy na zero, nikt nikomu nic nie przelewa.</div>'}</div>`;
  };
  let html='';
  const live=Object.entries(s.game||{}).filter(([,r])=>r.hands>0||r.rebuys>0);
  if(live.length){
    const ps=live.map(([id,r])=>({id,name:(P(s,id)||{}).name||r.name,net:r.won-r.lost,won:r.won,lost:r.lost,hands:r.hands,rebuys:r.rebuys||0,leftAt:r.leftAt||null})).sort((a,b)=>b.net-a.net);
    html+=`<div class="gcard live"><div class="ghead"><b>Trwająca gra</b><span class="livebadge">w trakcie</span><span>od ${s.gameStart?tm(s.gameStart):'—'} · ${s.gameHands||0} rozdań</span></div>${rows(ps)}${settleHtml(ps,'Gdyby skończyć teraz, przelewy byłyby takie','rozliczenie na teraz ('+tm(Date.now())+')')}</div>`;
  }
  html+=list.map(g=>`<div class="gcard"><div class="ghead"><b>${esc(day(g.endedAt))}</b><span>${tm(g.startedAt)}–${tm(g.endedAt)} · ${g.hands} rozdań · ${g.players.length} graczy</span></div>${rows(g.players)}${settleHtml(g.players,'Kto komu przelewa',day(g.endedAt)+', '+tm(g.startedAt)+'–'+tm(g.endedAt))}</div>`).join('');
  box.innerHTML=html||'<div class="lh-empty">Nie ma jeszcze zakończonych gier. Gra trafia tutaj, gdy właściciel kliknie w Menu „Zakończ grę i zapisz w historii”.</div>';
}
$('btnMenu').onclick=()=>{$('menuBox').hidden=false;kickAsk=null;renderOwnerPlayers();$('resetConfirm').hidden=true;$('resetBtn').hidden=false;$('closeConfirm').hidden=true;$('closeBtn').hidden=false;$('autoCloseBox').checked=!(state&&state.keepOpen)};
$('rankMenu').onclick=()=>{$('menuBox').hidden=true;renderRanking(viewState());$('rankReset').hidden=false;$('rankResetOk').hidden=true;$('rankBox').hidden=false};
document.addEventListener('click',e=>{const b=e.target.closest('[data-rtab]');if(!b)return;rankTab=b.dataset.rtab;$('rankReset').hidden=false;$('rankResetOk').hidden=true;renderRanking(viewState())});
$('rankReset').onclick=()=>{$('rankReset').hidden=true;$('rankResetOk').hidden=false};
$('rankResetOk').onclick=async()=>{$('rankBox').hidden=true;await doIt('resetRanking',{},s=>resetRanking(s))};
$('photoChange').onclick=()=>{$('menuBox').hidden=true;$('photoQuick').click()};
$('leaveBtn').onclick=async()=>{$('menuBox').hidden=true;await doIt('leave',{},(s,now)=>leavePlayer(s,me,now))};
$('resetBtn').onclick=()=>{$('resetBtn').hidden=true;$('resetConfirm').hidden=false};
$('resetConfirm').onclick=async()=>{
  $('menuBox').hidden=true;
  const ok=await doIt('reset',{},(s,now)=>{const r=endGame(s,now); if(r) demoHistory.unshift(r)});
  if(ok) toast('Gra zakończona i zapisana w historii. Każdy ma znowu 1000 żetonów.');
  if(ok&&demo) openGamesHistory();
};
// owner: clear the whole game history — first "are you sure?", then the security code (checked by the server)
var HISTORY_CODE_HASH='eda0ff6b981302e7856e7facfe74b1777f0a5d762b8099c8b9d37b756b915228';
async function historyCodeOkLocal(code){const b=new TextEncoder().encode('kulas-poker:'+String(code||'').trim());const h=await crypto.subtle.digest('SHA-256',b);return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')===HISTORY_CODE_HASH}
$('clearHistBtn').onclick=()=>{$('menuBox').hidden=true;$('chAsk').hidden=false;$('chCode').hidden=true;$('chCodeInput').value='';$('clearHistBox').hidden=false};
$('chYes').onclick=()=>{$('chAsk').hidden=true;$('chCode').hidden=false;setTimeout(()=>$('chCodeInput').focus(),50)};
$('chCodeInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('chGo').click()});
$('chGo').onclick=async()=>{
  const code=$('chCodeInput').value.trim();
  if(!code){toast('Wpisz kod.');return}
  let ok=false;
  if(demo){ok=await historyCodeOkLocal(code).catch(()=>false);if(ok)demoHistory.length=0;else toast('Zły kod. Historia nie została usunięta.')}
  else{if(!KP||busy)return;busy=true;try{const r=await KP.send('clearHistory',{code});ok=!!r.ok;if(!ok)toast(r.error||'Nie udało się wyczyścić historii.')}catch(_){toast('Brak połączenia z serwerem. Sprawdź internet i spróbuj jeszcze raz.')}finally{busy=false}}
  $('chCodeInput').value='';
  if(!ok) return;
  $('clearHistBox').hidden=true;
  toast('Historia gier została wyczyszczona.');
  if(!$('logBox').hidden&&histTab==='games') loadGames();
};
// ---------- install the app on this phone / computer ----------
const SHARE_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="#5aa9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
const ADD_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function appInstalled(){return !!(window.KP_INSTALLED||navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches)}
function installPlatform(){
  const ua=navigator.userAgent||'';
  const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const inApp=/FBAN|FBAV|FB_IAB|Instagram|Messenger|WhatsApp|Line\/|; wv\)/.test(ua);
  return {ios,inApp,android:/Android/.test(ua),samsung:/SamsungBrowser/.test(ua),iosOther:ios&&/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)};
}
function updateInstallButtons(){document.querySelectorAll('[data-install]').forEach(b=>b.hidden=appInstalled())}
async function openInstall(){
  $('menuBox').hidden=true;
  if(appInstalled()){toast('Aplikacja jest już zainstalowana na tym urządzeniu.');return}
  const ev=window.KP_INSTALL;
  if(ev){ // Chrome / Samsung / Edge: the system install window
    try{ev.prompt();const r=await ev.userChoice;if(r&&r.outcome==='accepted'){window.KP_INSTALL=null;toast('Instaluję aplikację. Ikona Kulas Poker pojawi się na ekranie.');updateInstallButtons()}else toast('Instalacja anulowana. Możesz wrócić do niej w każdej chwili.');return}
    catch(_){window.KP_INSTALL=null}
  }
  const pf=installPlatform(), url=location.origin+location.pathname;
  let html;
  if(pf.ios&&pf.inApp){
    html=`<p>Ta strona jest otwarta w przeglądarce wbudowanej w inną aplikację (np. Messenger lub WhatsApp). Stąd nie da się dodać gry do ekranu.</p>
    <ol class="install-steps"><li><span>Skopiuj link i otwórz go w <b>Safari</b>.</span></li><li><span>W Safari kliknij jeszcze raz „Pobierz aplikację” i postępuj według instrukcji.</span></li></ol>
    <button class="btn primary" type="button" data-copy="${esc(encodeURIComponent(url))}" data-copy-msg="Skopiowano link. Wklej go w Safari.">Kopiuj link do gry</button>`;
  } else if(pf.ios){
    html=`<p>Na iPhonie aplikację dodaje się z przeglądarki${pf.iosOther?'':' Safari'}, to zajmuje kilka sekund:</p>
    <ol class="install-steps">
      <li><span>Kliknij przycisk <b>Udostępnij</b> <span class="ico">${SHARE_SVG}</span> ${pf.iosOther?'(przy pasku adresu)':'na dolnym pasku Safari (albo na górze, przy adresie)'}.</span></li>
      <li><span>Przewiń listę w dół i wybierz <b>Do ekranu początkowego</b> <span class="ico">${ADD_SVG}</span>.</span></li>
      <li><span>Upewnij się, że włączone jest <b>Otwórz jako aplikację internetową</b>, i kliknij <b>Dodaj</b> w prawym górnym rogu.</span></li>
      <li><span>Na ekranie pojawi się złota ikona <b>Kulas Poker</b>. Od teraz otwieraj grę z tej ikony.</span></li>
    </ol>
    ${pf.iosOther?'<p class="install-note">Jeśli nie widzisz tej opcji, otwórz grę w Safari.</p>':''}`;
  } else if(pf.android){
    html=`<p>${pf.samsung?'W przeglądarce Samsung Internet':'W Chrome na Androidzie'}:</p>
    <ol class="install-steps">
      <li><span>Otwórz menu przeglądarki: <b>${pf.samsung?'☰ (na dolnym pasku)':'⋮ (w prawym górnym rogu)'}</b>.</span></li>
      <li><span>Wybierz <b>${pf.samsung?'Dodaj stronę do → Ekran startowy':'Zainstaluj aplikację'}</b>${pf.samsung?'':' albo <b>Dodaj do ekranu głównego</b>'}.</span></li>
      <li><span>Potwierdź <b>Zainstaluj</b> / <b>Dodaj</b>. Ikona Kulas Poker pojawi się na ekranie.</span></li>
    </ol>`;
  } else {
    html=`<p>Na komputerze w Chrome lub Edge:</p>
    <ol class="install-steps">
      <li><span>Kliknij ikonę instalacji <span class="ico">${ADD_SVG}</span> po prawej stronie paska adresu albo otwórz menu <b>⋮</b>.</span></li>
      <li><span>Wybierz <b>Zainstaluj Kulas Poker</b> (w menu: <b>Przesyłaj, zapisz i udostępnij → Zainstaluj stronę jako aplikację</b>).</span></li>
    </ol>
    <p class="install-note">W Safari na Macu: menu <b>Plik → Dodaj do Docka</b>.</p>`;
  }
  $('installBody').innerHTML=html;$('installBox').hidden=false;
}
document.addEventListener('click',e=>{if(e.target.closest('[data-install]'))openInstall()});
addEventListener('appinstalled',()=>{updateInstallButtons();$('installBox').hidden=true});
updateInstallButtons();
function setVoiceUI(){const b=$('voiceBtn');if(!b)return;b.textContent=`🎙 Głos krupierki: ${VOICE.on?'włączony':'wyłączony'}`}
$('voiceBtn').onclick=()=>{VOICE.on=!VOICE.on;try{localStorage.setItem('kp-voice',VOICE.on?'1':'0')}catch(_){}setVoiceUI();
  if(VOICE.on){if(muted)toast('Głos krupierki włączony, ale dźwięki są wyciszone (🔇 na górze).');else say('Dzień dobry, zaczynamy grę.')}else voiceStop()};
setVoiceUI();
// owner: the end of the evening. Results go to the history and the ranking, everybody gets up from the table
$('closeBtn').onclick=()=>{$('closeBtn').hidden=true;$('closeConfirm').hidden=false};
$('closeConfirm').onclick=async()=>{
  $('menuBox').hidden=true;
  const ok=await doIt('closeTable',{},(s,now)=>{const r=closeTable(s,now); if(r) demoHistory.unshift(r)});
  if(ok){toast('Stół zamknięty. Wyniki są w historii i rankingu.'); if(demo) openGamesHistory()}
};
$('autoCloseBox').onchange=async e=>{const on=e.target.checked; const ok=await doIt('keepOpen',{on:!on},s=>{s.keepOpen=!on}); if(!ok) e.target.checked=!on; else toast(on?'Stół zamknie się sam po 10 minutach Twojej nieobecności.':'Stół zostanie otwarty, nawet gdy wyjdziesz.')};
// the owner's app reports once a minute that it is open; the others ask whether the owner has been gone too long
let lastHere=0;
function ownerWatch(){
  if(demo||!KP||!serverOk||!isMember||document.hidden||!state||!state.players.length||Date.now()-lastHere<55000) return;
  lastHere=Date.now(); KP.send(isOwner?'ownerHere':'ownerGone',{}).catch(()=>{});
}
setInterval(ownerWatch,15000); document.addEventListener('visibilitychange',ownerWatch);
$('addBotBtn').onclick=async()=>{const ok=await doIt('addBot',{},s=>addBot(s));if(ok){toast('Bot dosiada się do stołu. Zagra od następnego rozdania.');setTimeout(renderOwnerPlayers,300)}};
$('removeBotsBtn').onclick=async()=>{const ok=await doIt('removeBots',{},(s,now)=>removeBots(s,now));if(ok){toast('Boty wstały od stołu.');setTimeout(renderOwnerPlayers,300)}};
$('watchBtn').onclick=async()=>{const code=$('codeInput').value.trim();if(!code){toast('Żeby oglądać, też wpisz kod stołu.');return}if(!KP||!serverOk)return;if(await enterTable(code)){watching=true;render()}};
$('photoInput').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{pendingPhoto=await resizeImage(f);$('photoPreview').innerHTML=`<img src="${pendingPhoto}" alt="">`}catch(_){toast('Nie udało się wczytać zdjęcia.')}};
$('photoQuick').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=await resizeImage(f);photos[me]=d;render();await savePhoto(d)}catch(_){toast('Nie udało się wczytać zdjęcia.')}e.target.value=''};
$('nameInput').oninput=e=>{if(!pendingPhoto)$('photoPreview').textContent=initials(e.target.value)};
// the owner typed their PIN as the table code: switch on owner mode right away
// what I have right now with the cards on the table (only I see it: it is worked out on my phone from my own cards)
let myHandTimer=null;
function visibleBoard(h){
  const BA=boardAnim&&boardAnim.no===h.no?boardAnim:null, now=Date.now();
  return (h.board||[]).filter((c,i)=>!(BA&&BA.cards[i]&&now<BA.cards[i].flipAt));
}
function myHandHtml(h){
  const mine=h.hole&&h.hole[me]; if(!mine||mine.length<2||mine.includes('back')) return '';
  const dd=dealDelay(me,1);
  if(dd!==null&&dd>-480){ if(!myHandTimer) myHandTimer=setTimeout(()=>{myHandTimer=null;lastBarKey='';render()},dd+520); return '<div class="myhand">&nbsp;</div>'; }
  const label=handLabel(mine.concat(visibleBoard(h)));
  return `<div class="myhand${h.st[me].folded?' off':''}" title="Twój najlepszy układ z kartami na stole">${h.st[me].folded?'Pas · miałeś: ':'Masz: '}<b>${esc(label)}</b></div>`;
}
// who I am at the table: my account (one per full name), the same on every phone
function setMe(id){ if(!id) return; if(demo&&demoSaved) demoSaved.me=id; else { if(me!==id){myHole=null;lastBarKey=''} me=id; } }
async function becomeOwner(pin){
  try{ if(await KP.adminLogin(pin)){ isOwner=true; setOwnerUI(); toast('Witaj, właścicielu stołu! Tryb właściciela jest włączony.'); } }catch(_){}
}
async function enterTable(code){
  const r=await KP.send('enter',{code});
  if(!r.ok){toast(r.error||'Zły kod stołu.');return false}
  try{localStorage.setItem('ns-code',code)}catch(_){}
  setMe(r.account);
  if(r.admin) await becomeOwner(code);
  isMember=true; startLive(); return true;
}
$('joinForm').onsubmit=async e=>{
  e.preventDefault();
  const name=$('nameInput').value.trim().replace(/\s+/g,' ');
  const code=$('codeInput').value.trim();
  if(!name){toast('Wpisz imię i nazwisko.');return}
  if(!code){toast('Wpisz kod stołu. Dostaniesz go od właściciela.');return}
  if(!KP||!serverOk){toast('Brak połączenia z serwerem. Odśwież stronę.');return}
  $('joinBtn').disabled=true;
  let ok=false;
  try{
    const r=await KP.send('join',{name,code});
    if(!r.ok) toast(r.error||'Nie udało się usiąść.');
    else{ok=true;setMe(r.account);if(state)onServerState(state);try{localStorage.setItem('ns-code',code)}catch(_){} if(r.admin) await becomeOwner(code); isMember=true; startLive();}
  }catch(_){toast('Brak połączenia z serwerem.')}
  if(ok&&pendingPhoto) await savePhoto(pendingPhoto);
  $('joinBtn').disabled=false;
  if(ok) try{localStorage.setItem('ns-name',name)}catch(_){}
  if(ok){let seen=false;try{seen=localStorage.getItem('ns-tut')==='1'}catch(_){}
    if(!seen){$('tutHello').textContent=`Witaj, ${name.split(' ')[0]}!`;$('tutInvite').hidden=false}}
};
window.addEventListener('resize',()=>{if(state)renderTable(viewState())});
setInterval(()=>{if(state&&handActive(state))renderBar(viewState())},3000);

// ---------- preview mode ----------
let demoTimer=0;
function demoTick(){
  clearTimeout(demoTimer);
  if(!demo||!state||tut) return;
  const s=viewState(), h=s.hand;
  if(!handActive(s)||h.toAct===me||isBot(s,h.toAct)) return;   // test bots move on their own (tickTimer)
  demoTimer=setTimeout(()=>{
    if(!demo) return;
    mutate((ns,now)=>{
      const hh=ns.hand; if(!hh||hh.result) return false;
      const id=hh.toAct, st=hh.st[id], p=P(ns,id), toCall=hh.currentBet-st.bet, r=Math.random();
      if(toCall>0){
        if(r<.15) return act(ns,id,'fold',0,now);
        if(r<.85||p.chips<=toCall) return act(ns,id,'call',0,now);
        return act(ns,id,'raise',Math.ceil((hh.currentBet+hh.minRaise)/UNIT)*UNIT,now)||act(ns,id,'call',0,now);
      }
      if(r<.7) return act(ns,id,'check',0,now);
      const to=Math.max(hh.bbAmt*2,Math.floor(hh.pot/2/UNIT)*UNIT);
      return act(ns,id,'raise',to,now)||act(ns,id,'check',0,now);
    });
  },1700+Math.random()*1300);
}
function startDemo(){
  if(!demoSaved) demoSaved={me,isOwner,messages};
  demo=true; watching=false; me='demo-me'; isOwner=true;
  const names=[['demo-me',myChatName()!=='Widz'?myChatName():'Paweł Kulczyk',1000,1],['demo-kuba','Kuba Nowak',1460,1],['demo-marta','Marta Wiśniewska',725,1],['demo-tomek','Tomek Zieliński',1890,2],['demo-ania','Ania Lewandowska',940,1]];
  const s=newState(); s.sb=10; s.bb=20;
  names.forEach(([id,name,chips,buyins])=>s.players.push({id,name,chips,buyins}));
  s.dealerId='demo-marta';
  startHand(s,Date.now());
  // play preflop calls and a flop bet so the hand is in motion
  let guard=0;
  while(handActive(s)&&guard++<40){
    const h=s.hand, id=h.toAct, st=h.st[id], toCall=h.currentBet-st.bet;
    if(h.stage==='flop'&&id===me) break;
    if(h.stage==='flop'&&h.currentBet===0&&id==='demo-tomek'){act(s,id,'raise',60,Date.now());continue}
    if(h.stage==='preflop'&&id==='demo-ania'){act(s,id,'fold',0,Date.now());continue}
    act(s,id,toCall>0?'call':'check',0,Date.now());
  }
  if(s.hand) s.hand.turnAt=Date.now()-38000;
  state=s; lastBoardLen=s.hand?s.hand.board.length:0;
  const t0=Date.now()-6*60000;
  messages=[
    {uid:'demo-kuba',name:'Kuba Nowak',kind:'text',text:'No to gramy panowie 😎',at:t0},
    {uid:'demo-marta',name:'Marta Wiśniewska',kind:'text',text:'Dziś was ogram 🃏🔥',at:t0+40000},
    {uid:'demo-tomek',name:'Tomek Zieliński',kind:'sticker',sticker:'rak',at:t0+90000},
    {uid:'demo-me',name:'Ja',kind:'text',text:'Zobaczymy 😏',at:t0+120000},
    {uid:'demo-kuba',name:'Kuba Nowak',kind:'text',text:'😂😂😂',at:t0+150000}
  ];
  $('demoBar').hidden=false; $('menuBox').hidden=true; lastBarKey='';
  render(); updateBadge(); demoTick();
  try{if(location.hash!=='#podglad')history.replaceState(null,'','#podglad')}catch(_){}
}
function exitDemo(){
  clearTimeout(demoTimer); demo=false; $('demoBar').hidden=true;
  if(demoSaved){me=demoSaved.me;isOwner=demoSaved.isOwner;demoSaved=null}
  state=lastRealState; messages=lastRealMsgs; lastBarKey=''; lastBoardLen=0;
  try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}
  setOwnerUI(); render(); if(chatOpen) renderChat(); updateBadge();
}
$('demoBtn').onclick=startDemo;

// ---------- tutorial ----------
const RANKS_HTML=`<div class="ranks">${[
 ['Poker królewski','A K Q J 10 w jednym kolorze','A♠&#xFE0E; K♠&#xFE0E; Q♠&#xFE0E; J♠&#xFE0E; 10♠&#xFE0E;'],
 ['Poker','5 kart po kolei w jednym kolorze','9<span class="r">♥&#xFE0E;</span> 8<span class="r">♥&#xFE0E;</span> 7<span class="r">♥&#xFE0E;</span> 6<span class="r">♥&#xFE0E;</span> 5<span class="r">♥&#xFE0E;</span>'],
 ['Kareta','4 karty tej samej wartości','K K K K'],
 ['Full','trójka + para','Q Q Q 7 7'],
 ['Kolor','5 kart w jednym kolorze','<span class="r">♦&#xFE0E; ♦&#xFE0E; ♦&#xFE0E; ♦&#xFE0E; ♦&#xFE0E;</span>'],
 ['Strit','5 kart po kolei','5 6 7 8 9'],
 ['Trójka','3 karty tej samej wartości','7 7 7'],
 ['Dwie pary','dwie różne pary','J J 4 4'],
 ['Para','2 karty tej samej wartości','8 8'],
 ['Wysoka karta','nic z powyższych','A …']
].map((r,i)=>`<div><span>${i+1}.</span><span><b>${r[0]}</b><br><small style="color:var(--muted)">${r[1]}</small></span><em>${r[2]}</em></div>`).join('')}</div>`;
const TUT=[
 {t:'Witaj w KULAS POKER',p:'Gramy w <b>Texas Hold\'em</b> na żetony. Każdy zaczyna z <b>1000 żetonów, czyli 100 zł</b>. Pokażę Ci wszystko na przykładowym rozdaniu z wymyślonymi graczami.'},
 {s:'.felt',t:'Stół',p:'Gracze siedzą dookoła stołu. Przy każdym widać imię, liczbę żetonów i ostatni ruch. Znaczek <b>D</b> ma rozdający, który zmienia się co rozdanie.'},
 {s:'.board',t:'Karty wspólne',p:'Na środek trafiają karty wspólne dla wszystkich: najpierw <b>flop</b> (3 karty), potem <b>turn</b> (1) i <b>river</b> (1). Wygrywa najlepszy układ 5 kart złożony z Twoich 2 kart i 5 wspólnych.'},
 {s:'.mycards',t:'Twoje karty',p:'Te dwie karty widzisz <b>tylko Ty</b>. Inni zobaczą je dopiero na koniec rozdania.'},
 {s:'.pot',t:'Pula',p:'Tu zbierają się wszystkie postawione żetony. Zwycięzca rozdania zgarnia całą pulę.'},
 {s:'#seatClock',pad:10,t:'Zegar ruchu',p:'Gracz, który ma ruch, ma na decyzję <b>2 minuty</b>. Zegar widać przy jego zdjęciu. W ostatnich 15 sekundach robi się czerwony, a po upływie czasu gra sama robi <b>fold</b>.'},
 {s:'.rack',t:'Żetony',p:'Gdy masz ruch, klikaj żetony, żeby <b>dodawać je do stawki</b>. Każde kliknięcie dokłada nominał. Patrz, dokładam teraz 25 i 50.',demo:'chips'},
 {s:'.stake',t:'Kwota i Wyczyść',p:'Tu widzisz, ile chcesz postawić. Kwotę możesz też <b>wpisać ręcznie</b>. Jeśli zmienisz zdanie, <b>Wyczyść</b> zeruje stawkę.',demo:'clear'},
 {s:'.big-acts',t:'Ruchy',p:'<b>FOLD</b> to pas i wypadasz z rozdania. <b>CHECK</b> to czekanie, gdy nikt nie postawił. <b>CALL</b> wyrównuje stawkę. Gdy dołożysz żetony, środkowy przycisk zmienia się na <b>BET</b> i zatwierdza Twoją kwotę (większa niż sprawdzenie to podbicie). <b>ALL-IN</b> stawia wszystkie Twoje żetony.'},
 {s:'.me-strip .money',pad:6,t:'Złotówki',p:'Twoje żetony przeliczone na złote (1000 żetonów = 100 zł) i bilans: <b style="color:var(--win)">zielony</b> na plusie, <b style="color:#ff8a80">czerwony</b> na minusie. To samo widać przy każdym graczu.'},
 {s:'#fab',pad:6,t:'Czat',p:'Zielony dymek otwiera czat jak w WhatsAppie, z emotkami, naklejkami i GIF-ami. Czat otwiera się obok stołu i nic nie zasłania.'},
 {s:'#btnLog',pad:6,t:'Historia',p:'Wszystkie ruchy, a po każdym rozdaniu <b>karty wszystkich graczy</b>. Każdy może sprawdzić, że karty były losowe.'},
 {s:'#blindsPill',pad:6,t:'Ciemne',p:'Obowiązkowe stawki na start rozdania: <b>mała i duża ciemna</b>. Płacą je dwaj gracze po lewej od rozdającego. Wysokość ciemnych zmienia właściciel stołu.'},
 {t:'Układy kart',p:'Od najsilniejszego do najsłabszego:'+RANKS_HTML},
 {t:'Gotowe!',p:'To wszystko. Samouczek możesz obejrzeć jeszcze raz w <b>Menu → Samouczek</b>. Powodzenia przy stole!',last:true}
];
function startTutorial(){
  try{localStorage.setItem('ns-tut','1')}catch(_){}
  $('tutInvite').hidden=true; $('menuBox').hidden=true;
  if(chatOpen) setChat(false);
  startDemo(); clearTimeout(demoTimer);
  tut={i:0,timers:[]};
  if(state&&state.hand){state=JSON.parse(JSON.stringify(state));state.hand.turnAt=Date.now()}
  $('demoBar').hidden=true; lastBarKey=''; render();
  const blk=document.createElement('div'); blk.className='tut-block'; blk.id='tutBlock';
  const spot=document.createElement('div'); spot.className='tut-spot'; spot.id='tutSpot';
  const tip=document.createElement('div'); tip.className='tut-tip'; tip.id='tutTip'; tip.setAttribute('role','dialog'); tip.setAttribute('aria-live','polite');
  document.body.append(blk,spot,tip);
  requestAnimationFrame(showStep);
}
function endTutorial(){
  if(!tut) return;
  tut.timers.forEach(clearTimeout); tut=null;
  ['tutBlock','tutSpot','tutTip'].forEach(id=>{const e=$(id);if(e)e.remove()});
  exitDemo();
}
function showStep(){
  if(!tut) return;
  tut.timers.forEach(clearTimeout); tut.timers=[];
  const st=TUT[tut.i], n=TUT.length;
  const tip=$('tutTip');
  tip.innerHTML=`<div class="tut-bar"><i style="width:${(tut.i+1)/n*100}%"></i></div>
    <div class="step">Krok ${tut.i+1} z ${n}</div><h3>${st.t}</h3><p>${st.p}</p>
    <div class="tut-nav">${st.last?'':'<button class="skip" type="button" data-tut="skip">Pomiń</button>'}
      ${tut.i>0?'<button class="btn" type="button" data-tut="back">Wstecz</button>':''}
      <button class="btn primary" type="button" data-tut="${st.last?'end':'next'}">${st.last?'Zagraj':'Dalej'}</button></div>`;
  if(st.demo==='chips'){betAmt=0;betChips=[];updateBetUI();[25,50].forEach((v,k)=>tut.timers.push(setTimeout(()=>{betAmt+=v;betChips=betChips.concat(v);justDropped=true;updateBetUI();SFX.chip(1);const b=document.querySelector(`.tok.d${v}`);if(b&&b.animate)b.animate([{transform:'scale(1)'},{transform:'scale(1.18) translateY(-4px)'},{transform:'scale(1)'}],{duration:350})},700+k*800)))}
  if(st.demo==='clear'){betAmt=75;betChips=[25,50];updateBetUI();tut.timers.push(setTimeout(()=>{betAmt=0;betChips=[];const i=$('betInput');if(i)i.value='';updateBetUI()},1600))}
  placeStep();
  const f=tip.querySelector('[data-tut="next"],[data-tut="end"]'); if(f) f.focus({preventScroll:true});
}
function placeStep(){
  if(!tut) return;
  const st=TUT[tut.i], tip=$('tutTip'), spot=$('tutSpot'), blk=$('tutBlock');
  const el=st.s?document.querySelector(st.s):null;
  const vw=window.innerWidth, vh=window.innerHeight, tw=tip.offsetWidth, th=tip.offsetHeight;
  if(!el||!el.getClientRects().length){
    spot.hidden=true; blk.classList.add('dim');
    tip.style.left=Math.max(16,(vw-tw)/2)+'px'; tip.style.top=Math.max(16,(vh-th)/2)+'px'; return;
  }
  blk.classList.remove('dim'); spot.hidden=false;
  const r=el.getBoundingClientRect(), pad=st.pad??8;
  const L=Math.max(4,r.left-pad), T=Math.max(4,r.top-pad), W=Math.min(vw-8,r.width+pad*2), H=Math.min(vh-8,r.height+pad*2);
  Object.assign(spot.style,{left:L+'px',top:T+'px',width:W+'px',height:H+'px'});
  let top;
  if(T+H+12+th<=vh-12) top=T+H+12; else if(T-12-th>=12) top=T-12-th; else top=Math.max(12,vh-th-12);
  let left=r.left+r.width/2-tw/2; left=Math.max(16,Math.min(vw-tw-16,left));
  tip.style.left=left+'px'; tip.style.top=top+'px';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-tut]'); if(!b||!tut) return;
  const a=b.dataset.tut;
  if(a==='next'){tut.i=Math.min(TUT.length-1,tut.i+1);showStep()}
  else if(a==='back'){tut.i=Math.max(0,tut.i-1);showStep()}
  else endTutorial();
});
document.addEventListener('keydown',e=>{if(!tut)return;if(e.key==='Escape')endTutorial();else if(e.key==='ArrowRight'){tut.i=Math.min(TUT.length-1,tut.i+1);showStep()}else if(e.key==='ArrowLeft'){tut.i=Math.max(0,tut.i-1);showStep()}});
window.addEventListener('resize',()=>{if(tut)requestAnimationFrame(placeStep)});
$('tutYes').onclick=startTutorial;
$('tutNo').onclick=()=>{try{localStorage.setItem('ns-tut','1')}catch(_){}$('tutInvite').hidden=true};
$('tutMenu').onclick=startTutorial;
$('ownerLoginBtn').onclick=async()=>{
  const pin=$('pinInput').value.trim(); if(!pin){toast('Wpisz PIN właściciela.');return}
  if(!KP){return}
  const ok=await KP.adminLogin(pin);
  if(ok){isOwner=true;$('pinInput').value='';setOwnerUI();render();toast('Jesteś zalogowany jako właściciel.')}else toast('Zły PIN.');
};
$('ownerLogout').onclick=()=>{KP&&KP.adminLogout();isOwner=false;setOwnerUI();render()};
$('demoExit').onclick=exitDemo;

function onServerState(st){
  lastRealState=st; if(demo) return;
  const prev=state?viewState():null; state=st;
  if(prev) {try{onStateChange(prev,viewState())}catch(_){}}
  render();
  if(prev&&prev.gameStart&&st&&!st.gameStart&&(prev.gameHands||0)>0){toast(st.players.length?'Gra zakończona. Rozliczenie: kto komu przelewa.':'Stół został zamknięty. Wyniki są zapisane w rankingu.');if(!st.players.length)say('Dziękuję za grę',400);setTimeout(openGamesHistory,600)}
  if(st&&st.hand&&st.hand.st&&st.hand.st[me]&&(!myHole||myHole.hand_no!==st.hand.no)) loadMyCards(st.hand.no);
}
let cardsLoading=0;
async function loadMyCards(no){
  if(cardsLoading===no) return; cardsLoading=no;
  for(let i=0;i<5;i++){
    try{const c=await KP.myCards(); if(c&&c.hand_no===no){myHole=c;lastBarKey='';render();break}}catch(_){}
    await sleep(400*(i+1));
  }
  cardsLoading=0;
}
function onChat(list){
  const before=messages.length?messages[messages.length-1].at:0;
  lastRealMsgs=list; if(demo) return;
  messages=list;
  const newest=messages.length?messages[messages.length-1]:null;
  if(chatOpen){markSeen();renderChat()}
  else{updateBadge(); if(newest&&newest.at>before&&before&&newest.uid!==me){const f=$('fab');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')}}
}
function startLive(){
  if(live) return; live=true;
  KP.subscribe({
    onState:onServerState,
    onChat,
    onPhotos:m=>{photos=m;if(state&&!demo)renderTable(viewState())},
    onGifs:l=>{gifLib=l;if(!$('picker').hidden&&pickerTab==='gif')renderPicker()},
    onStatus:okNow=>{if(!okNow)toast('Połączenie zerwane, łączę ponownie…')},
    onPresence:list=>{onlineIds=new Set(list);if(!$('menuBox').hidden)renderOwnerPlayers()}
  });
  render();
}
// owner: who sits at the table, who has the app open, and a minus to remove someone
function renderOwnerPlayers(){
  const box=$('ownerPlayersList'); if(!box||!isOwner) return;
  const s=viewState();
  $('ownerPlayersN').textContent=`(${s.players.length})`;
  const nb=s.players.filter(p=>p.bot).length; $('botsN').textContent=nb?`(${nb})`:''; $('removeBotsBtn').disabled=!nb; $('addBotBtn').disabled=s.players.length>=MAXP;
  if(kickAsk&&!P(s,kickAsk)) kickAsk=null;
  box.innerHTML=s.players.length?s.players.map(p=>{
    const on=p.id===me||demo||!onlineIds?null:onlineIds.has(p.id);
    const info=[p.id===me?'to Ty':'',on===true?'<span class="op-on">● w aplikacji</span>':on===false?'<span class="op-off">● zamknął aplikację</span>':'',p.away?'odszedł od stołu':'',`${p.chips} żet.`].filter(Boolean).join(' · ');
    const ask=kickAsk===p.id, id=esc(p.id);
    const btns=p.id===me?'':ask?`<button class="btn danger" type="button" data-kick-yes="${id}">Usuń</button><button class="btn" type="button" data-kick-no="1">Nie</button>`
      :`<button class="op-minus" type="button" data-kick="${id}" aria-label="Usuń ${esc(p.name)} od stołu" title="Usuń od stołu">−</button>`;
    return `<div class="op-row${ask?' ask':''}" data-op="${id}"><span class="op-av">${photos[p.id]?`<img src="${esc(photos[p.id])}" alt="">`:p.bot?'🤖':initials(p.name)}</span><div class="op-txt"><b>${esc(p.name)}</b><small>${ask?'Usunąć od stołu?':info}</small></div>${btns}</div>`;
  }).join(''):'<p class="op-note">Nikt jeszcze nie siedzi przy stole.</p>';
}
document.addEventListener('click',async e=>{
  const k=e.target.closest('[data-kick]'); if(k){kickAsk=k.dataset.kick;renderOwnerPlayers();return}
  if(e.target.closest('[data-kick-no]')){kickAsk=null;renderOwnerPlayers();return}
  const y=e.target.closest('[data-kick-yes]'); if(y){
    const id=y.dataset.kickYes, name=(P(viewState(),id)||{}).name||'Gracz'; kickAsk=null;
    if(await doIt('kick',{id},(s,now)=>leavePlayer(s,id,now,true))) toast(`${name} usunięty od stołu.`);
    renderOwnerPlayers();
  }
});
function setOwnerUI(){
  $('ownerTools').hidden=!isOwner; $('ownerLogin').hidden=isOwner||demo; $('ownerLogout').hidden=!isOwner||demo;
  const code=isOwner&&!demo&&KP&&KP.tableCode?KP.tableCode():null;
  $('ownerCodeBox').hidden=!code; $('ownerCode').textContent=code||'—';
}
$('copyCode').onclick=async()=>{
  const code=$('ownerCode').textContent;
  try{await navigator.clipboard.writeText(code);toast('Skopiowano kod stołu.')}
  catch(_){const r=document.createRange();r.selectNodeContents($('ownerCode'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Zaznaczyłem kod: skopiuj go.')}
};
async function boot(){
  try{const n=localStorage.getItem('ns-name');if(n){$('nameInput').value=n;$('photoPreview').textContent=initials(n)}}catch(_){}
  try{const c=localStorage.getItem('ns-code');if(c)$('codeInput').value=c}catch(_){}
  KP=await (window.KP_READY||Promise.resolve(null));
  if(!KP){render();toast('Nie można połączyć się z serwerem gry. Jeśli internet działa, serwer mógł zostać uśpiony: daj znać właścicielowi stołu.');return}
  let uid;
  try{ uid=await KP.init(); serverOk=true; }
  catch(e){ console.error(e); toast('Nie można połączyć się z serwerem gry. Jeśli internet działa, serwer mógł zostać uśpiony: daj znać właścicielowi stołu.'); render(); return; }
  if(demo&&demoSaved) demoSaved.me=uid; else me=uid;
  const io=await KP.restoreAdmin().catch(()=>false);
  if(demo&&demoSaved) demoSaved.isOwner=io; else isOwner=io;
  setOwnerUI();
  isMember=await KP.isMember().catch(()=>false);
  if(isMember) setMe(KP.account&&KP.account());
  if(isMember) startLive(); else render();
}
render();
if(location.hash==='#podglad') startDemo();
boot();
