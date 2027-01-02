// Keep the cover silent and inline. Never interrupt a deliberate pause.
window.smsCoverFilm=function(video,{src,mobile,paused,onStart}){
  const cover=video.closest('.film');
  const rect=video.getBoundingClientRect();
  let visible=rect.bottom>0&&rect.top<innerHeight;
  const allowed=()=>visible&&!document.hidden&&!window.smsPassage?.held&&!document.querySelector('dialog[open]');
  video.defaultMuted=video.muted=true;
  video.playsInline=true;
  video.loop=true;
  video.setAttribute('webkit-playsinline','');
  function update(){
    const active=allowed()&&!paused();
    video.autoplay=active;
    if(!active){video.pause();return}
    if(!video.paused)return;
    video.muted=true;
    // A rejected play leaves the poster visible until the next trusted gesture.
    video.play()?.catch(()=>{});
  }
  function retry(event){
    if(!event.isTrusted||!allowed()||!video.paused||event.target.closest('#play'))return;
    if(paused()){
      if(event.type==='click'&&cover.contains(event.target)&&!event.target.closest('a,button,select,.stage'))onStart();
      return;
    }
    if(video.error)video.load();
    update();
  }
  document.addEventListener('touchend',retry,{capture:true,passive:true});
  document.addEventListener('click',retry,true);
  video.addEventListener('playing',()=>{if(!allowed()||paused())video.pause()});
  video.addEventListener('error',()=>{
    if(src&&video.getAttribute('src')!==src){
      video.src=src;
      update();
    }
  });
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    update();
  }).observe(video);
  document.addEventListener('visibilitychange',update);
  document.addEventListener('close',update,true);
  addEventListener('pageshow',update);
  addEventListener('sms-passage',update);
  video.autoplay=allowed()&&!paused();
  if(src){
    const compact=matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 600px)').matches;
    video.src=mobile&&(compact||navigator.connection?.saveData)?mobile:src;
  }
  update();
  return {update};
};
