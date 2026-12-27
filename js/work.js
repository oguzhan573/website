(()=>{
 const footage='';
 const made=document.querySelector('.made'),actions=document.createElement('div');
 actions.className='work-actions';made.append(actions);
 const modal=document.createElement('dialog');modal.className='work-dialog';document.body.append(modal);
 modal.innerHTML='<div class="work-head"><strong id="work-title"></strong><button class="work-button">×</button></div><div class="work-content"></div>';
 modal.setAttribute('aria-labelledby','work-title');
 const close=modal.querySelector('button'),content=modal.lastChild;
 close.onclick=()=>modal.close();
 modal.onclose=()=>{content.replaceChildren();dispatchEvent(new Event('motionchange'))};
 function show(){
   const text=smsText;
   modal.querySelector('strong').textContent=text('factory');
   close.setAttribute('aria-label',text('close'));
   content.innerHTML='<div class="plant-film"><video muted loop playsinline controls poster="assets/cnc-cut.jpg"></video><div><h2>'+text('headline')+'</h2><small>'+(footage?'SMSMED · Ankara':text('sample'))+'</small></div></div>'+
     '<div class="disciplines">'+made.querySelector('.disciplines').innerHTML+'</div><a class="action" href="cnc.html#surec">'+text('process')+' ↗</a>';
   const video=content.querySelector('video');video.src=footage||'assets/cnc-cut.mp4';
   if(!document.body.classList.contains('paused'))video.play().catch(()=>{});
   modal.showModal();modal.scrollTop=0;
 }
 const btn=document.createElement('button');btn.type='button';btn.className='work-button';
 btn.onclick=show;actions.append(btn);
 function translate(){btn.textContent=smsText('factory')+' ↗'}
 translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
