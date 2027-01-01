// A slow navigation or a browser without cross-document snapshots can
// still reveal the incoming page without delaying or intercepting links.
(() => {
  const root=document.documentElement;
  const clear=()=>root.classList.remove('sms-arrival');
  function reveal(event){
    if(event?.viewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const previous=window.navigation?.activation?.from?.url||document.referrer;
    if(!previous)return;
    const from=new URL(previous);
    if(from.origin!==location.origin||
       (from.pathname===location.pathname&&from.search===location.search))return;
    root.classList.add('sms-arrival');
  }
  if('onpagereveal' in window)addEventListener('pagereveal',reveal);
  else{
    reveal();
    addEventListener('pageshow',event=>{if(event.persisted)reveal()});
  }
  addEventListener('pagehide',clear);
  root.addEventListener('animationend',e=>{if(e.animationName==='sms-arrive')clear()});
})();
