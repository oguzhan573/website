// Small on-device nearest-neighbour classifier. No conversation is saved.
(()=>{
  const samples=[
    ['servis','arıza','bozuldu','tamir','teknik destek','bakım','kurulum','onarım','garanti','cihaz çalışmıyor','training','repair','service','maintenance','ремонт','сервис','обслуживание'],
    ['yedek parça','aksesuar','minder','kumanda','su tutucu','klemp','spare parts','accessory','запчасти','аксессуары'],
    ['cnc','freze','talaşlı imalat','işleme','machining','milling','чпу','фреза'],
    ['fiyat','bilgi','ürün','ameliyat masası','anestezi','lamba','teklif','satın almak','price','order','product','продукт','цена','заказ']
  ];
  function grams(s){
    const words=s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'').split(/[^\p{L}0-9]+/u);
    const ids=new Set();
    for(const word of words)for(let i=0;i<word.length-1;i++)ids.add((' '+word+' ').slice(i,i+3));
    return ids;
  }
  samples[0].push('维修','技术服务','الصيانة','الخدمة الفنية');
  samples[1].push('备件','قطع الغيار');
  samples[2].push('数控','التصنيع');
  samples[3].push('产品','معلومات المنتج');
  const examples=samples.flatMap((list,i)=>list.map(s=>[i,grams(s)]));
  function classify(message){
    const input=grams(message);
    let best=.58,match=4;
    for(const [i,example] of examples){
      let count=0;
      for(const g of example)if(input.has(g))count++;
      const score=count/example.size;
      if(score>best){best=score;match=i}
    }
    return match;
  }
  const el=document.createElement('aside');
  el.id='sms-chat';
  el.innerHTML=`
    <button class="launcher" aria-controls="sms-box" aria-expanded="false">
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <path d="M4 22l1.1-5A10.5 10.5 0 1 1 10 23.5L4 25z"/>
        <path d="M9 13h.5m4.5 0h.5m4.5 0h.5" stroke-linecap="round" stroke-width="2.8"/>
      </svg>
    </button>
    <div id="sms-box" hidden>
      <header><strong>SMSMED</strong><span></span><button type="button" class="dismiss">×</button></header>
      <p class="greet" role="status"></p>
      <div class="quick"></div>
      <form><textarea required maxlength="600" rows="3"></textarea><p></p>
      <button class="send" type="submit"></button></form>
      <div class="handoff" hidden><a></a><button type="button"></button></div>
    </div>`;
  document.body.append(el);
  const $=q=>el.querySelector(q),toggle=$('.launcher'),box=$('#sms-box'),field=$('textarea'),response=$('.greet'),form=$('form'),handoff=$('.handoff');
  const txt=(...a)=>smsLocale.pick(a);
  let timer;
  function type(message,done){
    clearTimeout(timer);
    const instant=matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('paused');
    let j=instant?message.length:0;
    response.setAttribute('aria-busy','true');
    function tick(){
      response.textContent=message.slice(0,++j);
      if(j<message.length)timer=setTimeout(tick,21);
      else{
        response.setAttribute('aria-busy','false');
        if(done)timer=setTimeout(done,1500);
      }
    }
    tick();
  }
  const topics=()=>txt(['Teknik servis','Yedek parça','CNC','Ürün bilgisi','Genel bilgi'],['Service','Spare parts','CNC','Products','General enquiry'],['Сервис','Запчасти','ЧПУ','Продукция','Общий вопрос']);
  function language(){
    $('.quick').replaceChildren(...topics().slice(0,4).map((name,i)=>{
      const b=document.createElement('button');
      b.type='button';b.textContent=name;
      b.onclick=()=>{
        field.value=name+' · ';
        field.focus({preventScroll:true});
        type(txt(['Model ve servis ihtiyacınızı yazın.','Hangi yedek parçayı arıyorsunuz?','Projenizin malzemesini ve adedini yazın.','Hangi modelle ilgileniyorsunuz?'][i],
          'Please add the model or project details.','Уточните модель или детали проекта.','请填写型号或项目详情。','يرجى توضيح الطراز أو تفاصيل المشروع.'));
      };
      return b;
    }));
    toggle.title=txt('Nasıl yardımcı olabiliriz?','How can we help?','Чем мы можем помочь?');
    toggle.setAttribute('aria-label',toggle.title);
    $('header span').textContent=txt('Dijital asistan','Digital assistant','Цифровой помощник');
    $('.dismiss').setAttribute('aria-label',txt('Kapat','Close','Закрыть'));
    field.placeholder=txt('Mesajınızı yazın…','Your message…','Ваше сообщение…');
    field.setAttribute('aria-label',field.placeholder);
    $('form p').textContent=txt('Mesajınız WhatsApp’ta taslak olarak açılır. Lütfen hasta bilgisi paylaşmayın.','Your message will open as a WhatsApp draft. Please omit patient information.','Сообщение откроется в WhatsApp как черновик. Не вводите данные пациентов.');
    $('.send').textContent=txt('WhatsApp’a aktar','Continue to WhatsApp','Перейти в WhatsApp')+' ↗';
    $('.handoff a').textContent=txt('WhatsApp’ı aç','Open WhatsApp','Открыть WhatsApp')+' ↗';
    $('.handoff button').textContent=txt('İptal','Cancel','Отмена');
  }
  function greet(){
    $('.quick').hidden=false;form.hidden=false;handoff.hidden=true;
    $('.handoff a').removeAttribute('href');
    type(txt('Merhaba, SMSMED’e hoş geldiniz. Size nasıl yardımcı olabiliriz?','Welcome to SMSMED. How can we help?','Добро пожаловать в SMSMED. Чем мы можем помочь?'));
    field.focus({preventScroll:true});
  }
  function close(){
    clearTimeout(timer);box.hidden=true;toggle.setAttribute('aria-expanded','false');
    $('.handoff a').removeAttribute('href');
  }
  language();
  new MutationObserver(()=>{language();if(!box.hidden)greet()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  toggle.onclick=()=>{
    if(!box.hidden)return close();
    box.hidden=false;toggle.setAttribute('aria-expanded','true');greet();
  };
  $('.dismiss').onclick=()=>{close();toggle.focus()};
  $('.handoff button').onclick=greet;
  $('.handoff a').onclick=()=>clearTimeout(timer);
  el.addEventListener('keydown',e=>{if(e.key==='Escape')$('.dismiss').click()});
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}};
  form.onsubmit=e=>{
    e.preventDefault();
    const message=field.value.trim();
    if(!message){field.focus();return}
    const intent=classify(message);
    const topic=topics()[intent];$('.quick').hidden=true;
    const url='https://wa.me/905332351487?text='+encodeURIComponent('['+topic+'] '+message);
    form.hidden=true;handoff.hidden=false;$('.handoff a').href=url;
    type(txt(topic+' için sizi WhatsApp’a yönlendiriyorum…',topic+' · I’m taking you to WhatsApp…',topic+' · Перенаправляю вас в WhatsApp…',topic+' · 即将转至 WhatsApp…',topic+' · جارٍ التحويل إلى واتساب…'),()=>location.assign(url));
  };
  addEventListener('pagehide',close);
})();
