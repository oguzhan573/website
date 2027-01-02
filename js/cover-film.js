// A muted inline film is the primary source. If autoplay is refused, show the
// same footage as a looping image, without waiting for a tap or showing controls.
window.smsCoverFilm=function(video,{src,mobile,loop,paused}){
  const rect=video.getBoundingClientRect();
  let visible=rect.bottom>0&&rect.top<innerHeight;
  let backup,attempt=0,timer;
  const active=()=>visible&&!document.hidden&&!window.smsPassage?.held&&
    !document.querySelector('dialog[open]')&&!paused();
  video.defaultMuted=video.muted=true;
  video.playsInline=true;
  video.loop=true;
  video.setAttribute('webkit-playsinline','');

  // A mobile browser can draw its play badge before the first decoded frame.
  // Keep a separate still visible until the video or the animated copy is ready.
  const poster=new Image();
  poster.className='film-poster';
  poster.alt='';
  if(video.dataset.shot)poster.dataset.shot=video.dataset.shot;
  poster.src=video.poster;
  video.before(poster);
  function revealFrame(){
    if(backup||video.paused||!active()||video.readyState<2)return;
    video.classList.add('film-ready');
    poster.remove();
  }

  function useLoop(id){
    if(id!==attempt||backup||!active())return;
    clearTimeout(timer);
    backup=new Image();
    backup.className='film-loop';
    backup.alt='';
    if(video.dataset.shot)backup.dataset.shot=video.dataset.shot;
    backup.onload=()=>poster.remove();
    backup.src=loop;
    video.after(backup);
    video.autoplay=false;
    video.pause();
    video.style.visibility='hidden';
    // Release any partial MP4 download once we have switched sources.
    video.removeAttribute('src');
    video.load();
  }

  function update(){
    const id=++attempt;
    clearTimeout(timer);
    const run=active();
    if(backup){
      const source=run?loop:video.poster;
      if(backup.getAttribute('src')!==source)backup.src=source;
      return;
    }
    video.autoplay=run;
    if(!run){
      // Navigation can pause an already decoded frame while the logo opens.
      if(window.smsPassage?.preparing&&!poster.isConnected){
        video.classList.remove('film-ready');
        video.before(poster);
      }
      video.pause();
      return;
    }
    // Some mobile browsers leave play() pending instead of rejecting it.
    const before=video.currentTime;
    timer=setTimeout(()=>{
      if(video.paused||video.currentTime===before)useLoop(id);
    },1800);
    if(!video.paused)return;
    video.muted=true;
    video.play()?.catch(()=>useLoop(id));
  }

  video.addEventListener('playing',()=>{
    if(backup||!active()){video.pause();return}
    if(video.classList.contains('film-ready'))return;
    if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(revealFrame);
    else requestAnimationFrame(()=>requestAnimationFrame(revealFrame));
  });
  video.addEventListener('timeupdate',()=>{
    if(video.currentTime>0&&!video.classList.contains('film-ready'))revealFrame();
  });
  video.addEventListener('pause',()=>{
    if(!backup&&video.paused&&active())useLoop(attempt);
  });
  video.addEventListener('error',()=>{
    if(backup)return;
    if(src&&video.getAttribute('src')!==src){
      video.src=src;
      update();
    }else useLoop(attempt);
  });
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    update();
  }).observe(video);
  document.addEventListener('visibilitychange',update);
  document.addEventListener('close',update,true);
  addEventListener('pageshow',update);
  addEventListener('sms-passage',update);
  video.autoplay=active();
  if(src){
    const compact=matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 600px)').matches;
    video.src=mobile&&(compact||navigator.connection?.saveData)?mobile:src;
  }
  update();
  return {update};
};
