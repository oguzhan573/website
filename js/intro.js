(() => {
  const overlay=document.getElementById('opening');
  if(location.hash || document.referrer.startsWith(location.origin+'/') || matchMedia('(prefers-reduced-motion: reduce)').matches)return overlay.remove();
  let language;
  try{
    if(sessionStorage.getItem('smsmed-intro'))return overlay.remove();
    sessionStorage.setItem('smsmed-intro','1');
    if(localStorage.getItem('smsmed-motion')==='pause')return overlay.remove();
    language=localStorage.getItem('smsmed-lang');
  }catch{}
  const skip=overlay.querySelector('button'),video=overlay.querySelector('video');
  skip.textContent=({en:'Skip',ru:'Пропустить'})[language]||'Atla';
  function escape(e){if(e.key==='Escape'||e.key==='Tab')finish()}
  let timer,done=false;
  function finish(){
    if(done)return;
    done=true;
    clearTimeout(timer);
    video.pause();
    overlay.classList.add('exit');
    document.removeEventListener('keydown',escape);
    setTimeout(()=>overlay.remove(),680);
  }
  overlay.hidden=false;
  document.addEventListener('keydown',escape);
  skip.onclick=video.onended=video.onerror=finish;
  timer=setTimeout(finish,9000);
  video.onplaying=()=>{clearTimeout(timer);timer=setTimeout(finish,15000)};
  video.muted=true;
  video.src='assets/intro.mp4';
  video.play().catch(finish);
})();
