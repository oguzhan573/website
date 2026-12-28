// The showroom, tour and comparison use the same WebGL canvas and model cache.
window.smsShowcase=({surface,renderer,get,draw,refresh})=>{
 const {t,name,modal}=smsDesk;
 const pick=key=>smsLocale.pick(copy[key]);
 const button=(parent,title,fn,cls='')=>{
   const b=document.createElement('button');b.type='button';b.textContent=title;
   b.className=cls;b.onclick=fn;parent.append(b);return b;
 };
 function printSheet(i){
   const {body,open}=modal(name(i),'doc-preview');
   const picture=new Image();picture.src=items[i].image;picture.alt=name(i);
   const specs=smsSpecs(i,smsLocale.current()),dl=document.createElement('dl');
   for(const [name,value] of specs.rows){
     const term=document.createElement('dt'),description=document.createElement('dd');
     term.textContent=name;description.textContent=value;dl.append(term,description);
   }
   const source=document.createElement('p');source.textContent=specs.source+' · SMSMED · info@smsmedikal.com.tr';
   body.append(picture,dl,source);
   button(body,smsText('print'),async()=>{await picture.decode().catch(()=>{});if(body.isConnected)window.print()},'sheet-primary');
   open();
 }
 function library(selected){
   const {body,open}=modal(t('library'),'library');
   const search=document.createElement('input'),results=document.createElement('div');
   search.type='search';search.placeholder=pick('search');search.setAttribute('aria-label',search.placeholder);
   const family=document.createElement('select');family.setAttribute('aria-label',pick('category'));
   family.add(new Option(pick('catalog'),-1));
   groups.forEach((g,j)=>family.add(new Option(smsLocale.pick(g.name),j)));
   const tools=document.createElement('div');tools.className='doc-tools';
   const kinds=document.createElement('div');kinds.className='doc-kinds';
   let sheets=false;
   for(const [j,title] of [t('files'),smsText('print')].entries()){
     const tab=button(kinds,title,()=>{
       sheets=!!j;family.value=-1;
       for(const b of kinds.children)b.setAttribute('aria-pressed',b===tab);
       list();
     });
     tab.setAttribute('aria-pressed',!j);
   }
   tools.append(kinds,search,family);
   body.append(tools,results);
   const clean=s=>s.toLocaleLowerCase(document.documentElement.lang).normalize('NFD').replace(/[^\p{L}\p{N}]/gu,'').replaceAll('ı','i');
   const docs=items.map((item,i)=>({...item,i}));
   docs.sort((a,b)=>Number(b.i===selected)-Number(a.i===selected));
   const extra=items.map(item=>smsRecords.documents.filter(d=>d.product===item.id));
   function list(){
     results.replaceChildren();
     family.querySelectorAll('option').forEach(o=>{if(+o.value!==-1)o.hidden=!sheets&&!docs.some(item=>Math.min(item.section,5)===+o.value&&(item.sheet||extra[item.i].length))});
     for(const item of docs){
       const i=item.i;
       if(!sheets&&!item.sheet&&!extra[i].length)continue;
       if(+family.value!==-1&&Math.min(item.section,5)!==+family.value)continue;
       const labels=[name(i),...item.name];
       if(!sheets)for(const doc of extra[i])labels.push(...doc.title);
       if(!clean(labels.join(' ')).includes(clean(search.value)))continue;
       const row=document.createElement('div');row.className='doc-row';
       const img=new Image();img.alt='';img.src=item.image;img.loading='lazy';
       const text=document.createElement('a');text.href='urun/'+item.id+'.html?lang='+document.documentElement.lang+'#results';
       text.textContent=name(i);text.title=t('jump');
       if(sheets){
         const preview=button(row,'PDF',()=>printSheet(i));
         preview.setAttribute('aria-label',name(i)+' · '+smsText('print'));
         row.prepend(img,text);results.append(row);continue;
       }
       row.append(img,text);results.append(row);
       if(item.sheet){
         const link=document.createElement('a');link.href=item.sheet;link.target='_blank';link.rel='noopener';
         link.textContent=item.sheet.split('.').pop().toUpperCase()+' ↗';link.setAttribute('aria-label',name(i)+' · '+link.textContent);
         const save=document.createElement('a');save.href=item.sheet;save.download=item.sheet.split('/').pop();
         save.textContent='↓';save.setAttribute('aria-label',name(i)+' ↓');
         row.append(link,save);
       }
       for(const doc of extra[i]){
         const entry=document.createElement('a');entry.className='doc-more';entry.href=doc.file;entry.target='_blank';entry.rel='noopener';
         entry.textContent=smsLocale.pick(doc.title)+' ↗';results.append(entry);
       }
     }
     if(!results.childElementCount)results.textContent=t('noFiles');
   }
   search.oninput=family.onchange=list;list();open();
 }
 function ar(i){
   const {body,open}=modal(name(i),'code-sheet ar-sheet');
   const url=new URL('assets/ar/'+items[i].id,document.baseURI);
   const destination=new URL(smsDesk.product(i));destination.hash='ar';
   const phone=document.createElement('p');phone.textContent=t('phoneAR');
   const info=document.createElement('p');info.textContent=t('spaceNote');
   const dimensions=document.createElement('strong');dimensions.textContent=smsSpecs(i,smsLocale.current()).rows[0].join(' · ');
   const a=document.createElement('a');a.className='sheet-primary';
   const apple=a.relList.supports?.('ar'),android=/Android/i.test(navigator.userAgent);
   if(apple){
     a.rel='ar';a.href=url.href+'.usdz#allowsContentScaling=0';
     const img=new Image(38,38);img.alt='';img.src=items[i].image;
     a.append(img,t('space'));
   }else if(android&&location.protocol==='https:'){
     a.href='intent://arvr.google.com/scene-viewer/1.0?file='+encodeURIComponent(url.href+'.glb')+'&mode=ar_preferred&resizable=false&title='+encodeURIComponent(name(i))+
       '#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url='+encodeURIComponent(smsDesk.product(i)+'#results')+';end;';
     a.textContent=t('space')+' ↗';
   }else{
     const qr=document.createElement('div');qr.className='qr-frame';qr.innerHTML=smsDesk.qr(destination.href).createSvgTag(4,16);body.append(qr);
     if(smsDesk.local)phone.textContent+=' '+t('preview');
   }
   body.append(phone,dimensions,info);
   if(a.hasAttribute('href'))body.append(a);
   const files=document.createElement('p');
   for(const ext of ['glb','usdz']){
     const f=document.createElement('a');f.href=url.href+'.'+ext;f.download=items[i].id+'.'+ext;
     f.textContent=ext.toUpperCase()+' ↓';files.append(f);
   }
   body.append(files);open();
 }
 const ease=u=>u*u*u*(10+u*(-15+6*u));
 const clamp=x=>Math.max(0,Math.min(1,x));
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 function tour(i){
   const model=get(i),meta=model.userData;
   const labels=[t('overview'),...smsOverview(i,smsLocale.current())];
   const d=document.createElement('dialog');d.className='product-tour';d.setAttribute('aria-label',t('tour')+' · '+name(i));
   d.innerHTML='<div class="tour-head"><strong>SMSMED</strong><span></span></div><div class="tour-frame"><canvas></canvas><i hidden></i></div><div class="tour-bar"><div><small></small><strong aria-live="polite"></strong></div><nav></nav><input type="range" min="0" step=".01" dir="ltr"></div>';
   const $=s=>d.querySelector(s),stage=$('.tour-frame'),canvas=$('canvas'),ctx=canvas.getContext('2d');
   const marker=$('i'),seek=$('input'),nav=$('nav');
   $('.tour-head span').textContent=name(i);seek.setAttribute('aria-label',t('tour'));
   const duration=4.8,end=duration*labels.length+3.6;
   seek.max=end;seek.value=0;
   let time=0,last=0,frame=0,chapter=-1,playing=!reduced.matches&&!document.body.classList.contains('paused');
   const close=button($('.tour-head'),'×',()=>d.close());close.setAttribute('aria-label',smsText('close'));
   const goto=step=>{
     const target=(Math.max(chapter,0)+step+labels.length)%labels.length;
     time=duration*(target+.46);last=0;update();
   };
   const prev=button(nav,'‹',()=>goto(-1));
   const play=button(nav,'',()=>{if(time>=end)time=0;playing=!playing;last=0;update()});
   const next=button(nav,'›',()=>goto(1));
   const centre=new THREE.Vector3(),pin=new THREE.Vector3();
   function update(){
     play.textContent=playing?'Ⅱ':time>=end?'↻':'▶';
     play.setAttribute('aria-label',pick(playing?'pause':'play'));
     if(!frame&&d.open&&!document.hidden)frame=requestAnimationFrame(render);
   }
   function render(now){
     frame=0;if(!d.open||document.hidden)return;
     const W=stage.clientWidth,H=stage.clientHeight;if(!W||!H)return;
     if(last&&playing){
       smsBudget.sample(now-last);
       time=Math.min(end,time+Math.min(.15,(now-last)/1000));
     }
     last=now;
     if(time>=end&&playing){playing=false;update()}
     const progress=time/duration,beat=Math.floor(progress);
     const n=Math.min(labels.length,Math.floor(progress+.12));
     const current=n%labels.length;
     if(current!==chapter){
       chapter=current;
       $('.tour-bar small').textContent=String(current+1).padStart(2,'0')+'  /  '+String(labels.length).padStart(2,'0')+'    ·    '+t('tour');
       $('.tour-bar strong').textContent=labels[current];
       prev.setAttribute('aria-label',labels[(current+labels.length-1)%labels.length]);
       next.setAttribute('aria-label',labels[(current+1)%labels.length]);
     }
     seek.value=time;
     const u=progress-beat,weight=beat&&beat<labels.length?ease(clamp(u/.29))*ease(clamp((1-u)/.29)):0;
     const call=weight?meta.callouts[beat-1]:null;
     // Move back to the wide frame between close-ups, so the camera never
     // passes through the product when two parts lie on opposite sides.
     const a=time/end;
     const yaw=-.53+1.26*a+.17*Math.sin(a*6.283-.6);
     const pitch=meta.elevation+.085*Math.sin(a*7.7)+.09*weight;
     if(call)centre.copy(call.pin);else centre.setScalar(0);
     const fit=Math.min(W*.84,H*.85)/meta.diameter;
     const pixels=fit*(1.04+.16*Math.sin(a*Math.PI)+weight*(Math.min(W,H)<450?1.13:1.58));
     const ratio=Math.min(smsBudget.ratio,Math.max(1.4,devicePixelRatio),Math.sqrt(2500000/(W*H)));
     const x=Math.round(W*ratio),y=Math.round(H*ratio);
     if(surface.width!==x||surface.height!==y)renderer.setSize(x,y,false);
     if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}
     // Keep the bellows, display and luminaires active without rotating the
     // lamp arm away from the close-up point.
     meta.demo=i>=4&&i<=12?{mode:'run',time,axis:'fixed',power:.52+.22*weight}:null;
     meta.explode=0;meta.differences=null;meta.inspectionPoint=centre;meta.inspectionMix=weight*.92;
     meta.spot=call?.key;meta.focusLight=weight;
     meta.sweep=.48+.48*Math.sin(time*.75-1);
     const camera=draw(model,W,H,pixels,yaw,pitch,0,0,1.04);
     ctx.clearRect(0,0,x,y);ctx.drawImage(surface,0,0);
     marker.hidden=weight<.64;
     if(!marker.hidden){
       pin.copy(centre).project(camera);
       marker.style.left=(pin.x+1)*50+'%';marker.style.top=(1-pin.y)*50+'%';marker.style.opacity=clamp((weight-.64)*3);
     }
     if(playing&&time<end)update();
   }
   seek.oninput=()=>{time=+seek.value;playing=false;last=0;update()};
   const resume=()=>{last=0;cancelAnimationFrame(frame);frame=0;update()};
   const resize=new ResizeObserver(resume);
   d.onkeydown=e=>{if(e.key===' '&&e.target===d){e.preventDefault();play.click()}};
   d.onclose=()=>{
     cancelAnimationFrame(frame);resize.disconnect();document.removeEventListener('visibilitychange',resume);
     removeEventListener('motionchange',update);
     surface.removeEventListener('webglcontextlost',lost);
     meta.sweep=meta.inspectionMix=meta.focusLight=0;meta.demo=meta.spot=null;d.remove();
     document.body.classList.remove('tour-open');refresh();dispatchEvent(new Event('motionchange'));
   };
   const lost=()=>d.close();
   document.addEventListener('visibilitychange',resume);
   addEventListener('motionchange',update);
   surface.addEventListener('webglcontextlost',lost);
   document.body.append(d);document.body.classList.add('tour-open');d.showModal();
   resize.observe(stage);dispatchEvent(new Event('motionchange'));update();
 }
 const launch=document.createElement('div');launch.className='guide-links';
 document.querySelector('#next').after(launch);
 button(launch,t('library')+' ↗',()=>library(items.findIndex(o=>o.id===document.body.dataset.product)));
 const id=items.findIndex(o=>o.id===document.body.dataset.product);
 if(location.hash==='#belgeler')library(id);
 if(location.hash==='#ar'&&[0,1].includes(id))ar(id);
 return function tools(host,i){
   const row=document.createElement('div');row.className='guide-links';
   if(renderer)button(row,'▷  '+t('tour'),()=>tour(i),'tour-button');
   if(i===0||i===1)button(row,t('space')+'  ·  AR',()=>ar(i));
   if(row.childElementCount)host.querySelector('.tools').after(row);
 };
};
