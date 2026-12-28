(()=>{
 const footage='';
 const made=document.querySelector('.made'),actions=document.createElement('div');
 actions.className='work-actions';made.append(actions);
 const modal=document.createElement('dialog');modal.className='work-dialog';document.body.append(modal);
 modal.innerHTML='<div class="work-head"><strong id="work-title"></strong><button class="work-button">×</button></div><div class="work-content"></div>';
 modal.setAttribute('aria-labelledby','work-title');
 const close=modal.querySelector('button'),content=modal.lastChild;
 close.onclick=()=>modal.close();
 let stop=()=>{};
 modal.onclose=()=>{stop();content.replaceChildren();dispatchEvent(new Event('motionchange'))};
 function process(parent){
   const t=smsDesk.t;
   const steps=['cnc','pcb','software','assembly','test'];
   const paths=[
    'M14 4h12v8l-4 6h-4l-4-6zM20 18v10M4 26h10v6h12v-6h10v10H4zM14 8l12 4',
    'M10 10H30V30H10zM15 15H25V25H15zM5 14h5m-5 6h5m-5 6h5m20-12h5m-5 6h5m-5 6h5M14 5v5m6-5v5m6-5v5M14 30v5m6-5v5m6-5v5',
    'M12 10 3 20l9 10M28 10l9 10-9 10M24 5l-8 30',
    'M20 4 4 12l16 8 16-8zM4 20l16 8 16-8M4 28l16 8 16-8',
    'M20 3 5 9v11q1 10 15 17 14-7 15-17V9zM12 20l6 6 11-12'
   ];
   const strip=document.createElement('section');strip.className='plant-flow';
   strip.innerHTML='<h3>'+t('plant')+'</h3><div class="plant-steps">'+steps.map((k,i)=>
     '<button type="button"><svg aria-hidden="true" viewBox="0 0 40 40"><path d="'+paths[i]+'"/></svg><b>0'+(i+1)+'</b>'+t(k)+'</button>').join('')+'</div><p></p>';
   parent.querySelector('.plant-film').after(strip);
   const buttons=[...strip.querySelectorAll('button')],small=matchMedia('(prefers-reduced-motion: reduce)');
   let active=0,timer;
   function select(i){
     active=i;
     buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
     strip.querySelector('p').textContent=t(['cutStep','boardStep','codeStep','fitStep','finalStep'][i]);
     buttons.forEach((b,j)=>b.classList.toggle('done',j<i));
   }
   select(0);
   const pause=()=>clearInterval(timer);
   buttons.forEach((b,i)=>b.onclick=()=>{pause();select(i)});
   strip.onfocusin=pause;
   if(!small.matches&&!document.body.classList.contains('paused'))timer=setInterval(()=>{
     if(!document.hidden&&modal.open)select((active+1)%steps.length);
   },3600);
   return pause;
 }
 function show(){
   const text=smsText;
   modal.querySelector('strong').textContent=text('factory');
   close.setAttribute('aria-label',text('close'));
   content.innerHTML='<div class="plant-film"><video muted loop playsinline controls poster="assets/cnc-cut.jpg"></video><div><h2>'+text('headline')+'</h2><small>'+(footage?'SMSMED · Ankara':text('sample'))+'</small></div></div>'+
     '<a class="action" href="cnc.html#surec">'+text('process')+' ↗</a>';
   stop=process(content);
   const video=content.querySelector('video');video.src=footage||'assets/cnc-cut.mp4';
   if(!document.body.classList.contains('paused'))video.play().catch(()=>{});
   modal.showModal();modal.scrollTop=0;dispatchEvent(new Event('motionchange'));
 }
 const btn=document.createElement('button');btn.type='button';btn.className='work-button';
 btn.onclick=show;actions.append(btn);
 function translate(){btn.textContent=smsText('factory')+' ↗'}
 translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
