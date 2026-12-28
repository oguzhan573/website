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
   const buttons=[...strip.querySelectorAll('button')],film=parent.querySelector('.plant-film');
   const video=film.querySelector('video'),canvas=document.createElement('canvas');
   const media=matchMedia('(prefers-reduced-motion:reduce)');
   const still=new Image();still.alt='';still.className='plant-still';
   still.hidden=canvas.hidden=true;video.after(canvas,still);
   const play=document.createElement('button');
   play.className='work-button plant-play';play.type='button';film.append(play);
   const models=new Map();
   let active=0,elapsed=0,frame=0,last=0,renderer,draw,noGL=false;
   let auto=!media.matches&&!document.body.classList.contains('paused'),paused=!auto;
   const duration=5.6;
   const request=()=>{if(!frame&&!document.hidden&&modal.open)frame=requestAnimationFrame(tick)};
   function player(){
     play.textContent=paused?'▶':'Ⅱ';
     play.setAttribute('aria-label',smsLocale.pick(copy[paused?'play':'pause']));
     if(!paused&&active===0&&!document.hidden)video.play().catch(()=>{});
     else video.pause();
     last=0;request();
   }
   function select(i){
     active=i;elapsed=paused?duration*.78:0;
     buttons.forEach((b,j)=>{
       b.setAttribute('aria-pressed',i===j);
       b.classList.toggle('done',j<i);
     });
     strip.querySelector('p').textContent=t(['cutStep','boardStep','codeStep','fitStep','finalStep'][i]);
     film.querySelector('h2').textContent=i?t(steps[i]):smsText('headline');
     film.querySelector('small').textContent=i?smsText('demo'):footage?'SMSMED · Ankara':smsText('sample');
     film.classList.toggle('has-model',!!i);
     still.hidden=true;canvas.hidden=!i;video.hidden=!!i;
     player();
   }
   function model(id){
     if(!models.has(id)){
       const m=id===-1?smsBoard():smsInstrument(id);
       if(id===-1){m.userData.heading=0;m.userData.index=-1}
       models.set(id,m);
     }
     return models.get(id);
   }
   function picture(u){
     if(!renderer){
       const gl=!noGL&&window.THREE&&canvas.getContext('webgl2',{alpha:true,antialias:true});
       if(!gl){
         noGL=true;canvas.hidden=true;
         if(still.hidden){
           still.src=active===1?'assets/servis-kart.jpg':items[active===2?22:0].image;
           still.hidden=false;
         }
         return;
       }
       renderer=new THREE.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
       draw=smsStudio(renderer);
     }
     const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
     const r=Math.min(smsBudget.ratio,1.55,Math.sqrt(1450000/(w*h)));
     if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r))renderer.setSize(Math.round(w*r),Math.round(h*r),false);
     const id=active===1?-1:active===2?22:0;
     const root=model(id),meta=root.userData,s=u*u*(3-2*u);
     const narrow=w<590,span=Math.min(w*(narrow?.87:.67),h*(narrow?.92:1.57));
     let yaw=-.36+.72*s,pitch=.2,pixels=span/2.3;
     meta.demo=null;meta.explode=0;meta.sweep=s;
     if(active===1){
       pixels=span*(1.03+.29*s);pitch=.52-.32*s;
       root.children.forEach((m,j)=>{m.position.z=j?.18*(1-Math.min(1,s*2.1)):0});
       if(meta.light)meta.light.shadow.needsUpdate=true;
     }else if(active===2){
       meta.explode=.75*(1-s);pitch=.28-.2*s;pixels*=.69+.5*s;
     }else if(active===3){
       meta.explode=1-s;pixels*=.56+.44*s;yaw=-.66+.55*s;
     }else{
       meta.demo={mode:'run',axis:'lift',time:u*5.56};yaw=-.27+.22*s;
     }
     draw(root,w,h,pixels,yaw,pitch,narrow?0:w*.095,narrow?h*.065:0);
   }
   function tick(now){
     frame=0;if(!modal.open||document.hidden)return;
     if(!paused&&last)elapsed+=Math.min(.15,(now-last)/1000);
     last=now;
     if(!paused&&elapsed>=duration&&(auto||active)){
       if(auto&&active<steps.length-1){select(active+1);return}
       paused=true;auto=false;player();
     }
     if(active)picture(Math.min(elapsed/duration,1));
     if(!paused&&(auto||elapsed<duration))request();
   }
   const observer=new ResizeObserver(request);observer.observe(film);
   const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}player()};
   // Decals can finish loading after a paused frame has been drawn.
   addEventListener('motionchange',request);
   document.addEventListener('visibilitychange',visibility);
   buttons.forEach((b,i)=>b.onclick=()=>{auto=false;paused=media.matches||document.body.classList.contains('paused');select(i)});
   play.onclick=()=>{
     if(paused&&elapsed>=duration){auto=true;paused=false;select((active+1)%steps.length);return}
     paused=!paused;auto=true;player();
   };
   select(0);
   return ()=>{
     observer.disconnect();cancelAnimationFrame(frame);video.pause();
     removeEventListener('motionchange',request);
     document.removeEventListener('visibilitychange',visibility);
     for(const object of models.values())smsReleaseModel(object);
     if(renderer){renderer.dispose();renderer.forceContextLoss()}
   };
 }
 function show(){
   const text=smsText;
   modal.querySelector('strong').textContent=text('factory');
   close.setAttribute('aria-label',text('close'));
   content.innerHTML='<div class="plant-film"><video muted loop playsinline poster="assets/cnc-cut.jpg"></video><div><h2>'+text('headline')+'</h2><small>'+(footage?'SMSMED · Ankara':text('sample'))+'</small></div></div>'+
     '<a class="action" href="cnc.html#surec">'+text('process')+' ↗</a>';
   const video=content.querySelector('video');video.src=footage||'assets/cnc-cut.mp4';
   modal.showModal();stop=process(content);modal.scrollTop=0;dispatchEvent(new Event('motionchange'));
 }
 const btn=document.createElement('button');btn.type='button';btn.className='work-button';
 btn.onclick=show;actions.append(btn);
 function translate(){btn.textContent=smsText('factory')+' ↗'}
 translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
