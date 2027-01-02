(() => {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const supported=CSS.supports('mask-composite','exclude');
  let layer,leaving=false;
  const host=()=>document.querySelector('dialog[open]')||document.body;
  function clear(){
    layer?.remove();layer=null;leaving=false;
    root.classList.remove('sms-arrival');
  }
  function reveal(event){
    if(reduced.matches||!supported)return;
    const previous=window.navigation?.activation?.from?.url||document.referrer;
    if(!previous)return;
    const from=new URL(previous);
    if(from.origin!==location.origin||
       (from.pathname===location.pathname&&from.search===location.search))return;
    const arrive=()=>root.classList.add('sms-arrival');
    if(event?.viewTransition)event.viewTransition.ready.catch(arrive);
    else arrive();
  }
  if('onpagereveal' in window)addEventListener('pagereveal',reveal);
  else{
    reveal();
    addEventListener('pageshow',event=>{if(event.persisted)reveal()});
  }
  // A link already closed through the mark. Reserve the browser's two-page
  // animation for history traversal and navigations we didn't initiate.
  addEventListener('pageswap',event=>{if(leaving)event.viewTransition?.skipTransition()});
  addEventListener('pagehide',clear);
  root.addEventListener('animationend',e=>{if(e.animationName==='sms-arrive')root.classList.remove('sms-arrival')});

  // Cover the old screen before expensive 3D work starts. A modal's contents
  // paint in the top layer, so the cover moves with the active dialog.
  async function swap(change,navigate=false){
    if(layer)return;
    if(reduced.matches||!supported||document.hidden)return change();
    const veil=document.createElement('div');
    layer=veil;
    veil.setAttribute('aria-hidden','true');
    veil.className='sms-portal';
    host().append(veil);
    const finished=()=>Promise.allSettled(veil.getAnimations({subtree:true}).map(a=>a.finished));
    try{
      await finished();
      if(veil!==layer)return;
      if(navigate){
        leaving=true;
        change();
        // Escape or a cancelled navigation must not strand a cover.
        setTimeout(()=>{if(layer===veil)clear()},6000);
        return;
      }
      veil.classList.add('covered');
      const ready=change();
      host().append(veil);
      await ready;
      if(veil!==layer)return;
      veil.className='sms-portal opening';
      await finished();
    }finally{
      if(!leaving&&veil===layer)clear();
    }
  }
  function visit(path){
    const url=new URL(path,document.baseURI);
    return swap(()=>location.assign(url.href),true);
  }
  window.smsPassage={visit,swap};
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const a=event.target.closest('a[href]');
    if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
    const url=new URL(a.href);
    if(url.origin!==location.origin||!url.pathname.endsWith('.html')||
       (url.pathname===location.pathname&&url.search===location.search))return;
    event.preventDefault();visit(url);
  });
})();
