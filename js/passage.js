(() => {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const supported=CSS.supports('mask-composite','exclude');
  const waiting=new Set();
  let layer,leaving=false,held=false,cycle=0;
  const host=()=>document.querySelector('dialog[open]')||document.body;
  // Keep the last rendered frame on screen while the compositor moves the mark.
  function defer(resume){
    if(held)waiting.add(resume);
    return held;
  }
  function hold(value){
    if(value===held)return;
    held=value;
    dispatchEvent(new Event('sms-passage'));
    if(!held){
      const pending=[...waiting];
      waiting.clear();
      for(const resume of pending)resume();
    }
  }
  function clear(){
    ++cycle;
    layer?.remove();layer=null;leaving=false;
    root.classList.remove('sms-arrival','sms-preparing');
    hold(false);
  }
  const painted=()=>new Promise(resolve=>requestAnimationFrame(()=>{
    // On a busy GPU a queued frame can carry a timestamp from before the draw.
    // Avoid starting CSS animations on that stale clock, without an open-ended wait.
    const deadline=performance.now()+160;
    function next(stamp){
      const now=performance.now();
      if(now-stamp>40&&now<deadline)requestAnimationFrame(next);
      else resolve();
    }
    requestAnimationFrame(next);
  }));
  async function reveal(event){
    if(reduced.matches||!supported)return;
    const previous=window.navigation?.activation?.from?.url||document.referrer;
    if(!previous)return;
    const from=new URL(previous);
    if(from.origin!==location.origin||
       (from.pathname===location.pathname&&from.search===location.search))return;
    const id=++cycle,transition=event?.viewTransition;
    root.classList.add('sms-preparing');
    if(!transition)root.classList.add('sms-arrival');
    const ready=transition?.ready.then(()=>true,()=>false);
    // pagereveal can precede the deferred scripts, fonts and first 3D draw.
    // Keep the filled mark still until the page has something to reveal.
    if(document.readyState==='loading'||(document.readyState==='interactive'&&!domReady)){
      await new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
    }
    await painted();
    const native=await ready;
    if(id!==cycle)return;
    if(reduced.matches||document.hidden){clear();return}
    if(!native)root.classList.add('sms-arrival');
    hold(true);
    // Give the GPU a clean frame after any initial shader compilation.
    await painted();
    if(id!==cycle)return;
    root.classList.remove('sms-preparing');
    const finish=()=>{if(id===cycle)clear()};
    if(native)transition.finished.then(finish,finish);
    // Also release renderers if a browser skips an animation on tab switch.
    setTimeout(finish,3000);
  }
  let domReady=false;
  document.addEventListener('DOMContentLoaded',()=>{domReady=true},{once:true});
  if('onpagereveal' in window)addEventListener('pagereveal',reveal);
  else{
    reveal();
    addEventListener('pageshow',event=>{if(event.persisted)reveal()});
  }
  addEventListener('pageswap',event=>{if(leaving)event.viewTransition?.skipTransition()});
  addEventListener('pagehide',clear);
  root.addEventListener('animationend',e=>{
    if(e.target===root&&e.animationName==='sms-contract'&&root.classList.contains('sms-arrival'))clear();
  });

  async function swap(change,navigate=false){
    if(layer)return;
    if(reduced.matches||!supported||document.hidden)return change();
    clear();
    const veil=document.createElement('div');
    layer=veil;
    veil.setAttribute('aria-hidden','true');
    veil.className='sms-portal pending';
    hold(true);
    const finished=()=>Promise.allSettled(veil.getAnimations({subtree:true}).map(a=>a.finished));
    try{
      // Pending WebGL and video frames must not consume the closing animation.
      host().append(veil);
      await painted();
      if(veil!==layer)return;
      veil.classList.remove('pending');
      await finished();
      if(veil!==layer)return;
      if(navigate){
        leaving=true;
        setTimeout(()=>{if(layer===veil)clear()},8000);
        change();
        return;
      }
      veil.classList.add('covered');
      hold(false);
      const ready=change();
      host().append(veil);
      await (ready||painted());
      if(veil!==layer)return;
      hold(true);
      await painted();
      if(veil!==layer)return;
      veil.className='sms-portal opening';
      await finished();
    }finally{
      if(!leaving&&veil===layer)clear();
    }
  }
  function visit(path){
    if(layer)return;
    const url=new URL(path,document.baseURI);
    if(!reduced.matches&&!navigator.connection?.saveData&&url.origin===location.origin&&/^https?:$/.test(url.protocol)){
      const link=document.createElement('link');
      link.rel='prefetch';link.as='document';link.href=url.href;
      document.head.append(link);
      setTimeout(()=>link.remove(),8000);
    }
    return swap(()=>location.assign(url.href),true);
  }
  window.smsPassage={visit,swap,defer,get held(){return held},get preparing(){return root.classList.contains('sms-preparing')}};
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const a=event.target.closest('a[href]');
    if(!(a instanceof HTMLAnchorElement)||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
    const url=new URL(a.href);
    if(url.origin!==location.origin||!url.pathname.endsWith('.html')||
       (url.pathname===location.pathname&&url.search===location.search))return;
    event.preventDefault();visit(url);
  });
})();
