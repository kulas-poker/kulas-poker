// KULAS POKER: the start film. Plays each time the app opens; a tap skips it.
// The whole film is downloaded first (and kept by the service worker), so it never stutters. When it is not ready in time,
// or the phone refuses to play it (battery saver, data saver), the app simply opens without it.
(function(){
  const FILE='intro-v6.mp4', WAIT_MS=3500;
  const q=new URLSearchParams(location.search);
  if(q.has('nointro')||(navigator.webdriver&&!q.has('intro')))return;   // automated tests skip it unless asked
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(navigator.connection&&navigator.connection.saveData)return;
  const ov=document.createElement('div');ov.id='intro';ov.setAttribute('aria-hidden','true');
  ov.innerHTML='<video muted playsinline disablepictureinpicture preload="auto"></video><div class="in-skip">dotknij, aby pominąć</div>';
  (document.body||document.documentElement).appendChild(ov);
  const v=ov.querySelector('video'); v.muted=true;
  let done=false,url=null;
  const finish=()=>{if(done)return;done=true;clearTimeout(timer);ov.style.opacity='0';ov.style.pointerEvents='none';
    setTimeout(()=>{ov.remove();if(url)URL.revokeObjectURL(url)},480);window.dispatchEvent(new Event('kp-intro-done'))};
  const timer=setTimeout(()=>{if(v.paused||v.currentTime===0)finish()},WAIT_MS);
  let mute=false;try{mute=localStorage.getItem('ns-mute')==='1'}catch(_){}
  window.KP_INTRO={skip:finish,video:v,get playing(){return !done}};
  ov.addEventListener('pointerdown',finish);
  addEventListener('keydown',finish,{once:true});
  v.addEventListener('ended',finish);v.addEventListener('error',finish);
  fetch(FILE).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(async b=>{
    if(done)return;
    url=URL.createObjectURL(b);v.src=url;
    // with sound where the browser allows it (usually the installed app), otherwise silent
    if(!mute){v.muted=false;try{await v.play();v.classList.add('on');return}catch(_){v.muted=true}}
    try{await v.play();v.classList.add('on')}catch(_){finish()}
  }).catch(finish);
})();
