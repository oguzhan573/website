// Local conversation preview. Only a submitted draft is passed to WhatsApp.
(()=>{
  const number='905332351487';
  const txt=(...words)=>smsLocale.pick(words);
  const phone=matchMedia('(pointer:coarse) and (max-width:960px)');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const cross=svg('M6 6l12 12M18 6 6 18');
  const call='<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4.7 22.3A13 13 0 1 1 10 27.5L3 29.3Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path fill="currentColor" d="M11.6 8.8c.6 0 1 .2 1.2.7l1.4 3.2c.3.6-.5 1.4-1.3 2.3-.2.2-.2.5 0 .8a11 11 0 0 0 5.3 4.5c.4.2.6.1.9-.2l1.5-1.9c.3-.4.7-.4 1.1-.2l3.1 1.5c.4.2.5.4.4 1-.2 2.5-2.7 3.8-4.8 3.4-4.3-.9-8-3.8-10.6-7.6-2.4-3.5-1-6.6.5-7.3.4-.2.8-.2 1.3-.2Z"/></svg>';
  const topics=[
    [svg('M14 6a5 5 0 0 1 6-3l-3 3 1 2 3-3a5 5 0 0 1-6 6L6 20a2 2 0 0 1-3-3l9-9Z'),['Teknik servis','Service','Сервис'],['Cihazın modelini ve sorunu yazabilir misiniz?','Which device and issue do you need help with?','Укажите модель и опишите проблему.']],
    [svg('M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5'),['Yedek parça','Spare parts','Запчасти'],['Hangi yedek parçayı arıyorsunuz?','Which part do you need?','Какая запчасть вам нужна?']],
    [svg('M2 12h5l3-8 4 16 3-8h5'),['Ürün bilgisi','Products','Продукция'],['Hangi ürünle ilgileniyorsunuz?','Which product interests you?','Какой продукт вас интересует?']],
    [svg('M4 3h16v5H4zM9 8v4l3 3 3-3V8M12 15v2M3 21h18'),['CNC','CNC','ЧПУ','CNC','CNC'],['Hangi malzemeyi işlemek istiyorsunuz? Kaç parça gerekiyor?','What material and quantity do you need?','Укажите материал и количество деталей.']]
  ];
  const el=document.createElement('aside');
  el.id='sms-chat';
  el.innerHTML=`
    <button class="launcher" type="button" aria-controls="sms-box" aria-expanded="false">
      <span class="whatsapp-badge" aria-hidden="true">${call}</span>${cross}
    </button>
    <div id="sms-box" hidden role="dialog" aria-labelledby="sms-chat-title">
      <div class="chat-head">
        <div class="chat-avatar" aria-hidden="true"></div>
        <div><strong id="sms-chat-title">SMSMED Medikal</strong><span></span></div>
        <button type="button" class="dismiss">${cross}</button>
      </div>
      <div class="conversation">
        <div class="chat-day"></div>
        <div class="messages" role="log" aria-live="polite"></div>
        <div class="quick"></div>
      </div>
      <div class="composer">
        <div id="sms-notice"></div>
        <form>
          <textarea required maxlength="600" rows="1" dir="auto" aria-describedby="sms-notice" enterkeyhint="send"></textarea>
          <button class="send" type="submit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3.3 23 12 3 20.7l.1-6.9L16 12 3.1 10.2Z"/></svg></button>
        </form>
        <div class="handoff" hidden><button type="button"></button><a rel="noreferrer">${call}<span></span></a></div>
      </div>
    </div>`;
  document.body.append(el);
  const $=q=>el.querySelector(q),toggle=$('.launcher'),box=$('#sms-box'),field=$('textarea'),form=$('form');
  const messages=$('.messages'),thread=$('.conversation'),quick=$('.quick'),handoff=$('.handoff'),link=$('.handoff a');
  const doctor=window.smsDoctor?.(toggle,$('.chat-avatar'),reduced);
  // Keep the floating launcher out of the catalogue controls on small screens.
  const filters=document.querySelector('#liste');
  if(filters){
    const compact=matchMedia('(max-width:710px)');
    const placeLauncher=()=>{
      if(!compact.matches||!box.hidden)return;
      const rect=filters.getBoundingClientRect();
      // Keep technical values and touch targets unobstructed as they scroll
      // through the launcher corner. Never dismiss a conversation in progress.
      const overlap=[innerHeight-27,innerHeight-61].some(y=>
        document.elementsFromPoint(innerWidth-45,y).some(node=>
          node.closest('#results .info dl,#results .tools,#results .title-actions,#results .lab,#results .tag,#results .or-links')));
      el.classList.toggle('over-specs',overlap);
      const gap=innerHeight-rect.top;
      const lift=gap>12&&rect.bottom>innerHeight-toggle.offsetHeight-24?gap+8:18;
      el.style.setProperty('--filter-gap',lift+'px');
    };
    let pending=false;
    addEventListener('scroll',()=>{
      if(pending||!compact.matches)return;
      pending=true;requestAnimationFrame(()=>{pending=false;placeLauncher()});
    },{passive:true});
    addEventListener('pageshow',placeLauncher);
    new ResizeObserver(placeLauncher).observe(document.getElementById('results'));
    addEventListener('resize',placeLauncher);
    new ResizeObserver(placeLauncher).observe(filters);
  }
  function fitKeyboard(){
    if(box.hidden||!phone.matches||!window.visualViewport)return;
    const v=window.visualViewport;
    el.style.setProperty('--keyboard',Math.max(0,innerHeight-v.height-v.offsetTop)+'px');
    el.classList.toggle('compact-chat',v.height<365);
  }
  window.visualViewport?.addEventListener('resize',fitKeyboard);
  window.visualViewport?.addEventListener('scroll',fitKeyboard);
  function resizeField(){
    field.style.height='auto';
    field.style.height=field.scrollHeight+'px';
  }
  field.addEventListener('input',resizeField);
  let typing,redirect,subject='';
  function bubble(message,own=false){
    const row=document.createElement('div'),text=document.createElement('span'),clock=document.createElement('time');
    row.className='chat-bubble'+(own?' outgoing':'');
    text.dir='auto';text.textContent=message;
    clock.textContent=new Date().toLocaleTimeString(document.documentElement.lang,{hour:'2-digit',minute:'2-digit',hour12:false});
    row.append(text,clock);messages.append(row);
    thread.scrollTop=thread.scrollHeight;
  }
  function stopTyping(){
    clearTimeout(typing);$('.chat-typing')?.remove();
  }
  function reply(message){
    stopTyping();
    if(reduced.matches||document.body.classList.contains('paused'))return bubble(message);
    messages.insertAdjacentHTML('beforeend','<div class="chat-bubble chat-typing" aria-hidden="true"><i></i><i></i><i></i></div>');
    typing=setTimeout(()=>{stopTyping();bubble(message)},540);
  }
  function language(){
    const title=txt('Nasıl yardımcı olabiliriz?','How can we help?','Чем мы можем помочь?');
    toggle.title='WhatsApp · '+title;
    toggle.setAttribute('aria-label',toggle.title);
    $('.chat-head span').textContent=txt('WhatsApp destek hattı','WhatsApp support','Поддержка в WhatsApp');
    $('.chat-day').textContent=txt('Bugün','Today','Сегодня');
    $('.dismiss').setAttribute('aria-label',txt('Kapat','Close','Закрыть'));
    field.placeholder=txt('Mesajınızı yazın…','Your message…','Ваше сообщение…');
    field.setAttribute('aria-label',field.placeholder);
    $('#sms-notice').textContent=txt('Mesajınız WhatsApp’ta taslak olarak açılır. Lütfen hasta bilgisi paylaşmayın.','Your message opens as a draft in WhatsApp. Please omit patient information.','Сообщение откроется в WhatsApp как черновик. Не вводите данные пациентов.');
    $('.send').title=txt('WhatsApp’a aktar','Continue to WhatsApp','Перейти в WhatsApp');
    $('.send').setAttribute('aria-label',$('.send').title);
    $('.handoff a span').textContent=txt('WhatsApp’ı aç','Open WhatsApp','Открыть WhatsApp');
    $('.handoff button').textContent=txt('Düzenle','Edit','Изменить');
    quick.replaceChildren(...topics.map(([icon,labels,question])=>{
      const btn=document.createElement('button');
      btn.type='button';btn.innerHTML=icon;btn.append(txt(...labels));
      btn.onclick=()=>{
        subject=txt(...labels);quick.hidden=true;
        bubble(subject,true);reply(txt(...question));field.focus({preventScroll:true});
      };
      return btn;
    }));
  }
  function edit(){
    clearTimeout(redirect);link.removeAttribute('href');
    form.hidden=false;handoff.hidden=true;$('#sms-notice').hidden=false;
    resizeField();
  }
  function greet(){
    edit();subject='';messages.replaceChildren();quick.hidden=false;
    reply(txt('Merhaba, SMSMED’e hoş geldiniz! Size nasıl yardımcı olabilirim?','Welcome to SMSMED! How can I help you?','Добро пожаловать в SMSMED! Чем я могу вам помочь?'));
    if(phone.matches)fitKeyboard();else field.focus({preventScroll:true});
  }
  function close(){
    stopTyping();clearTimeout(redirect);link.removeAttribute('href');
    box.hidden=true;toggle.setAttribute('aria-expanded','false');
    doctor?.show(false);
    el.style.removeProperty('--keyboard');el.classList.remove('compact-chat');
  }
  language();
  new MutationObserver(()=>{language();if(!box.hidden)greet()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  toggle.onclick=()=>{
    if(!box.hidden)return close();
    box.hidden=false;toggle.setAttribute('aria-expanded','true');doctor?.show(true);greet();
  };
  $('.dismiss').onclick=()=>{close();toggle.focus({preventScroll:true})};
  document.addEventListener('click',e=>{if(!box.hidden&&!el.contains(e.target))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)$('.dismiss').click()});
  field.onkeydown=e=>{
    if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}
  };
  $('.handoff button').onclick=()=>{
    stopTyping();edit();
    while(messages.children.length>draftStart)messages.lastElementChild.remove();
    quick.hidden=!!subject;field.focus({preventScroll:true});
  };
  link.onclick=()=>clearTimeout(redirect);
  let draftStart=0;
  form.onsubmit=e=>{
    e.preventDefault();
    if(form.hidden)return;
    const message=field.value.trim();
    if(!message){field.focus();return}
    stopTyping();draftStart=messages.children.length;
    quick.hidden=true;form.hidden=true;$('#sms-notice').hidden=true;handoff.hidden=false;
    const url='https://wa.me/'+number+'?text='+encodeURIComponent(subject?subject+' · '+message:message);
    link.href=url;
    bubble(message,true);
    bubble(txt('Sizi WhatsApp’a yönlendiriyorum…','Opening WhatsApp…','Перенаправляю вас в WhatsApp…'));
    redirect=setTimeout(()=>location.assign(url),1200);
  };
  addEventListener('pagehide',close);
})();
