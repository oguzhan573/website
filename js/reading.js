// Reveal the original glyphs in reading order. DOM ranges preserve ligatures,
// text selection, the heading gradient and the shaping of connected scripts.
(() => {
  if(!window.IntersectionObserver||!window.Intl?.Segmenter||!CSS.supports('mask','linear-gradient(black,black)'))return;
  const copy=[
    '#journey :is(h2,h3,h4,.eyebrow,.hotline,figcaption)',
    '#journey :is(.profile,.principles,.markets,.story,.product-copy,.made,.write-intro,.site-projects) p',
    '.values>div','.model-title h2','.comparison h3',
    ':is(.info,.machine-info) dl :is(dt,dd)','.machine-info h2',
    '.industries :is(h2,span)','.sectionLine h2'
  ].join(',');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'});
  const active=new Map();
  const range=document.createRange();
  function letters(el){
    const stops=[],walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    for(let node;node=walker.nextNode();){
      for(const {index,segment} of segmenter.segment(node.data)){
        if(segment.trim())stops.push({node,index,end:index+segment.length});
      }
    }
    return stops;
  }
  function clear(el){
    el.classList.remove('sms-reading');
    el.style.removeProperty('--reading-mask');
  }
  function paint(el,box,state){
    const progress=state.value;
    if(progress>=1){clear(el);return}
    const layers=[];
    if(progress>0){
      const units=state.units??=letters(el);
      if(!units.length){clear(el);return}
      const count=progress*units.length;
      const whole=Math.floor(count),next=units[whole];
      const add=(r,alpha,pad)=>{
        if(!r.width||!r.height)return;
        const ink='rgba(0,0,0,'+alpha+')';
        layers.push('linear-gradient('+ink+','+ink+') '+(r.left-box.left-pad)+'px '+(r.top-box.top-1)+'px / '+(r.width+pad*2)+'px '+(r.height+2)+'px no-repeat');
      };
      if(whole){
        const last=units[whole-1];
        range.setStart(el,0);
        range.setEnd(last.node,last.end);
        for(const rect of range.getClientRects())add(rect,1,1);
      }
      if(next){
        range.setStart(next.node,next.index);
        range.setEnd(next.node,next.end);
        add(range.getBoundingClientRect(),(count-whole).toFixed(2),0);
      }
    }
    el.style.setProperty('--reading-mask',layers.join(',')||'linear-gradient(transparent,transparent)');
    el.classList.add('sms-reading');
  }
  let frame=0,last=0,reset=false;
  function schedule(){
    if(!last)last=performance.now();
    if(!frame)frame=requestAnimationFrame(draw);
  }
  function draw(now){
    frame=0;
    if(window.smsPassage?.defer(schedule)){last=0;return}
    const dt=Math.max(1,now-last);
    last=now;
    const still=reduced.matches||document.body.classList.contains('paused');
    const height=innerHeight;
    const remaining=Math.max(0,document.documentElement.scrollHeight-scrollY-height);
    const updates=[];
    let moving=false;
    for(const [el,state] of active){
      const box=el.getBoundingClientRect();
      const travel=Math.max(0,height*.965-box.top);
      const span=Math.min(height*.30,285)+box.height*.55;
      // At a chapter's resting position even its lowest visible line must
      // be complete. In the DNA sequence the product only enters at 43%.
      const section=state.chapter?.getBoundingClientRect();
      const distance=section?Math.max(0,section.top-height*.04):remaining;
      const limit=section?Math.min(remaining,Math.max(distance,box.bottom-height*.94)):remaining;
      let target=limit<1?1:Math.min(1,travel/Math.min(span,travel+limit));
      if(state.product&&distance>0&&remaining>1&&document.body.classList.contains('ready')){
        const entered=1-distance/(section.height*.43-height*.04);
        target=Math.min(target,Math.max(0,entered/.83));
      }
      if(still)target=1;
      const delta=target-state.value;
      if(!reset&&!state.fresh&&delta===0)continue;
      state.fresh=false;
      if(still||reset||window.smsPassage?.preparing||Math.abs(delta)<.001)state.value=target;
      else{
        const speed=Math.min(Math.abs(delta)*(1-Math.exp(-dt/82)),dt/640);
        state.value+=Math.sign(delta)*speed;
        moving=true;
      }
      updates.push([el,box,state]);
    }
    for(const args of updates)paint(...args);
    reset=false;
    if(moving)schedule();
    else last=0;
  }
  const reader=new IntersectionObserver(entries=>{
    for(const {target:el,isIntersecting,boundingClientRect:box} of entries){
      if(isIntersecting){
        const chapter=el.closest('.chapter:not(#hakkimizda)');
        active.set(el,{chapter,product:chapter?.classList.contains('product'),fresh:true,value:box.top<innerHeight*.55?1:0});
      }
      else{active.delete(el);clear(el)}
    }
    schedule();
  },{rootMargin:'120px 0px'});
  function watch(){
    reader.disconnect();
    for(const el of active.keys())clear(el);
    active.clear();
    document.querySelectorAll(copy).forEach(el=>reader.observe(el));
  }
  watch();
  const refresh=new MutationObserver(watch);
  document.querySelectorAll('#results,#hakkimizda .spread').forEach(el=>refresh.observe(el,{childList:true}));
  function relayout(){
    for(const state of active.values())state.units=null;
    reset=true;schedule();
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',relayout);
  addEventListener('pageshow',relayout);
  addEventListener('motionchange',relayout);
  reduced.addEventListener('change',relayout);
  document.fonts.ready.then(relayout);
})();
