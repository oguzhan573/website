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

  // Only animate text entering the viewport. Navigation, controls, live
  // counters and 3D callouts stay readable throughout the scroll.
  document.addEventListener('DOMContentLoaded',()=>{
    if(!window.IntersectionObserver)return;
    const copy=[
      '#journey :is(h2,h3,h4,.eyebrow,.hotline,figcaption)',
      '#journey :is(.profile,.principles,.markets,.story,.product-copy,.made,.write-intro,.site-projects) p',
      '.values>div','.model-title h2','.comparison h3','.info dl',
      '.machine-info :is(h2,dl)','.industries :is(h2,span)','.sectionLine h2'
    ].join(',');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const reader=new IntersectionObserver(entries=>{
      if(reduced.matches||document.body.classList.contains('paused'))return;
      for(const {target,isIntersecting} of entries){
        if(isIntersecting)target.classList.add('sms-reading');
      }
    },{rootMargin:'8px 0px'});
    const watch=()=>document.querySelectorAll(copy).forEach(el=>reader.observe(el));
    watch();
    // Filtering the catalogue and changing the language rebuild these lists.
    const refresh=new MutationObserver(()=>{
      reader.disconnect();
      watch();
    });
    document.querySelectorAll('#results,#hakkimizda .spread').forEach(el=>refresh.observe(el,{childList:true}));
    for(const type of ['animationend','animationcancel'])root.addEventListener(type,event=>{
      if(event.animationName==='sms-read')event.target.classList.remove('sms-reading');
    });
  });
})();
