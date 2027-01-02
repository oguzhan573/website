// Silent, inline product and machining films. Some phones require a real tap.
window.smsCoverFilm=function(video,{src,mobile,paused,onStart,lang}){
  const cover=video.closest('.film');
  const start=document.createElement('button');
  start.type='button';
  start.className='film-start';
  start.hidden=true;
  start.textContent=smsLocale.pick(['Videoyu oynat','Play video','Смотреть видео','播放视频','تشغيل الفيديو','Lire la vidéo','Video abspielen','Reproducir vídeo'],lang);
  cover.querySelector('.copy,.film-copy').append(start);

  video.defaultMuted=video.muted=true;
  video.playsInline=true;
  video.loop=true;
  video.setAttribute('webkit-playsinline','');
  let visible=false,blocked=false,attempt=0,timer;
  const allowed=()=>visible&&!document.hidden&&!window.smsPassage?.held&&!document.querySelector('dialog[open]');
  const showStart=()=>{
    clearTimeout(timer);
    blocked=true;
    start.hidden=false;
  };
  function update(){
    const id=++attempt;
    clearTimeout(timer);
    const active=allowed()&&!paused();
    video.autoplay=active;
    if(!active){
      video.pause();
      start.hidden=!visible||!paused();
      return;
    }
    if(blocked){showStart();return}
    video.muted=true;
    const failed=()=>{if(id===attempt&&allowed()&&!paused())showStart()};
    // On data-saving browsers playback can also remain pending without rejection.
    timer=setTimeout(failed,3500);
    if(!video.paused&&video.readyState>=3){clearTimeout(timer);start.hidden=true;return}
    video.play()?.catch(failed);
  }
  function playFromTap(){
    blocked=false;
    if(video.error)video.load();
    // Keep play() in the same user gesture, including when motion is reduced.
    if(paused())onStart();
    else update();
  }
  start.onclick=playFromTap;
  video.addEventListener('playing',()=>{
    if(!allowed()||paused()){video.pause();return}
    clearTimeout(timer);
    blocked=false;
    start.hidden=true;
  });
  video.addEventListener('pause',()=>{
    if(video.paused&&allowed()&&!paused())showStart();
  });
  video.addEventListener('error',()=>{
    if(src&&video.getAttribute('src')!==src){
      video.src=src;
      blocked=false;
      update();
    }else showStart();
  });
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    update();
  }).observe(video);
  document.addEventListener('visibilitychange',update);
  document.addEventListener('close',update,true);
  addEventListener('pageshow',update);
  addEventListener('sms-passage',update);
  if(src){
    const compact=matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 600px)').matches;
    video.src=mobile&&(compact||navigator.connection?.saveData)?mobile:src;
  }
  return {update,playFromTap};
};
