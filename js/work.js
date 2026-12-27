// Only approved local media and certificates should be listed here.
(()=>{
 const footage='',certificates=[];
 const made=document.querySelector('.made'),actions=document.createElement('div');
 actions.className='work-actions';made.append(actions);
 const modal=document.createElement('dialog');modal.className='work-dialog';document.body.append(modal);
 modal.innerHTML='<div class="work-head"><strong id="work-title"></strong><button class="work-button">×</button></div><div class="work-content"></div>';
 modal.setAttribute('aria-labelledby','work-title');
 const close=modal.querySelector('button'),content=modal.lastChild;
 close.onclick=()=>modal.close();
 modal.onclose=()=>{content.replaceChildren();dispatchEvent(new Event('motionchange'))};
 function show(key){
   const text=smsText;
   modal.querySelector('strong').textContent=text(key);
   close.setAttribute('aria-label',text('close'));
   if(key==='factory'){
     content.innerHTML='<div class="plant-film"><video muted loop playsinline controls poster="assets/cnc-cut.jpg"></video><div><h2>'+text('headline')+'</h2><small>'+(footage?'SMSMED · Ankara':text('sample'))+'</small></div></div>'+
       '<div class="disciplines">'+made.querySelector('.disciplines').innerHTML+'</div><a class="action" href="cnc.html#surec">'+text('process')+' ↗</a>';
     const video=content.querySelector('video');video.src=footage||'assets/cnc-cut.mp4';
     if(!document.body.classList.contains('paused'))video.play().catch(()=>{});
   }else{
     content.innerHTML='<h2>'+text('quality')+'</h2><p>'+text('qualityText')+'</p><div class="documents"></div>';
     const docs=content.querySelector('.documents');
     const link=(title,url,cert=false)=>{
       const a=document.createElement('a');a.textContent=title+' ↗';a.href=url;
       if(cert){a.target='_blank';a.rel='noopener'}
       docs.append(a);
     };
     certificates.forEach(doc=>link(doc.name,doc.file,true));
     for(const g of groups)link(smsLocale.pick(g.name),'urunler.html?grup='+g.slug+'#liste');
     const request=document.createElement('a');request.className='action';request.textContent=text('cert')+' ↗';
     request.href='mailto:info@smsmedikal.com.tr?subject='+encodeURIComponent(text('cert'));content.append(request);
   }
   modal.showModal();modal.scrollTop=0;
 }
 const entries=['factory','quality'].map(key=>{
   const btn=document.createElement('button');btn.type='button';btn.className='work-button';
   btn.onclick=()=>show(key);actions.append(btn);return btn;
 });
 function translate(){entries.forEach((btn,i)=>btn.textContent=smsText(i?'quality':'factory')+' ↗')}
 translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
