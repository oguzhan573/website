(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
  const pad = number => String(number).padStart(2,'0');
  const langCodes = smsLocale.codes;
  const panel = $('#panel'), content = $('#panel-body');
  const mobile = $('#mobile-menu'), langBtn = $('#choose-lang'), productBtn = $('#products-toggle');
  const nav = $('#navigation');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let language=0, current=-1;
  const pick = list => smsLocale.pick(list,language);
  const label = key => pick(copy[key]);
  const recall = key => {try {return localStorage.getItem(key)} catch {return null}};
  function save(key,value) {try {localStorage.setItem(key,value)} catch {}}

  // The scene uses the actual section boundaries so it stays aligned after
  // a language, font or orientation change, even with oversized text.
  for(const [i,group] of groups.entries()){
    $('#cnc').insertAdjacentHTML('beforebegin', `
      <section class="chapter product" id="${group.slug}">
        <div class="product-wrap">
          <div class="figure">
            <img src="assets/products/${group.photo}.webp" alt="" loading="lazy">
            <button aria-describedby="tip-${i}" data-inspect="${i}" data-catalog="${i}"><span class="inspect-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M9 17c-5-.6-8-2.7-8-5s5-5 11-5 11 2.2 11 5-3.4 4.3-7 5m2-3-3 3 3 3"/></svg><span data-i="inspect"></span></span></button>
            <div class="hint-parts" id="tip-${i}"><span data-i="hoverParts"></span></div>
          </div>
          <div class="product-copy">
            <div class="eyebrow small"><span data-i="products"></span> / ${pad(i+1)}</div>
            <h2></h2>
            <p></p>
            <button class="action" data-catalog="${i}"><span data-i="view"></span>${icon('arrow')}</button>
          </div>
        </div>
      </section>`);
    $('#categories').insertAdjacentHTML('beforeend',`<a href="#${group.slug}"><span></span><small></small></a>`);
  }
  $('#categories').insertAdjacentHTML('beforeend',`<button data-catalog="-1"><span data-i="catalog"></span>${icon('layers')}</button>`);
  copy.hoverParts=['İmleci ürünün dışına taşıdığınızda parçalar birleşir.','Move the pointer away to reassemble the product.','Уберите указатель, чтобы собрать изделие.'];
  copy.line=['Üretim Hattımız','Our production line','Производственная линия'];
  copy.cncInspect=['CNC çözümlerini incele','Explore CNC solutions','Подробнее о ЧПУ'];
  Object.assign(copy,smsLocale.content);
  copy.boards=['Elektronik kart onarımı ve yazılım desteği','Circuit board repair and software support','Ремонт плат и поддержка ПО'];
  copy.messageIntro=['Ürünlerimizle ilgili sorunuzu veya CNC projenizin ayrıntılarını paylaşın.','Tell us about your CNC project or ask a question about our products.','Расскажите о вашем проекте ЧПУ или задайте вопрос о продукции.'];
  copy.route=['Yol tarifi al','Get directions','Проложить маршрут'];
  copy.inspect=['360° İncele','360° View','Обзор 360°'];
  copy.home=['Ana sayfa','Home','Главная'];
  const chapters=all('.chapter');
  const end=chapters.length-1;
  const roots=new Map(chapters.map((node,i)=>['#'+node.id,i]));
  $('.progress span').textContent=pad(chapters.length);
  function position(){
    const y=scrollY;
    for(let i=0; i<end; i++){
      const next=chapters[i+1].offsetTop;
      if(i===1 && y<next)return 1+Math.max(0,1-(next-y)/innerHeight);
      if(y<next) return Math.max(0,i+1-(next-y)/chapters[i].offsetHeight);
    }
    return end;
  }
  const compactMenu=matchMedia('(max-width:710px), (max-width:960px) and (max-height:550px) and (pointer:coarse)');
  window.smsJourney={position,compactMenu};

  function update(force=false) {
    const p=position();
    const i=p<.82?0:Math.round(p);
    const active=chapters[i];
    const last=i===end;
    // Keep the introductory artwork and navigation in sync with native scroll.
    document.body.classList.toggle('away',p>.5);
    const docked=p>.095;
    if(docked!==document.body.classList.contains('docked')){
      hideMenus();
      document.body.classList.toggle('docked',docked);
    }
    mobile.style.setProperty('--read',p/end*360+'deg');
    document.body.classList.toggle('reading-form',last && document.documentElement.scrollHeight-scrollY-innerHeight>30);
    if(compactMenu.matches){
      const rect=active.getBoundingClientRect();
      document.body.classList.toggle('reading-section',i>0 && (rect.top>35 || rect.bottom>innerHeight+30 || (rect.top < -35 && rect.bottom<innerHeight-35)));
    }
    if (!force && current===i) return;
    current=i;
    document.body.classList.toggle('end',last);
    $('.progress b').textContent=pad(i+1);
    $('.progress i').style.width=(i+1)*100/chapters.length+'%';
    $('#advance').href='#'+chapters[last?0:i+1].id;
    $('.hint').textContent=label(last?'top':i===0?'scroll':'next');
    for(const el of [...all('.nav a'),productBtn]){
      const selected = el===productBtn ? active.classList.contains('product') : el.hash==='#'+(active.id==='bize-yazin'?'iletisim':active.id);
      if(selected) el.setAttribute('aria-current','location');
      else el.removeAttribute('aria-current');
    }
  }
  function scrollToChapter(i, instant=false){
    const behavior = instant || reduced.matches || document.body.classList.contains('paused') ? 'instant' : 'smooth';
    chapters[i]?.scrollIntoView({behavior,block:'start'});
  }
  function changeLocation(hash){
    if (location.hash===hash) return;
    try {history.pushState(null,'',hash)} catch {location.hash=hash}
  }
  function setPaused(isPaused){
    document.body.classList.toggle('paused',isPaused);
    dispatchEvent(new Event('motionchange'));
  }
  const libraryLink=document.createElement('a');
  libraryLink.id='library-link';libraryLink.className='work-button';
  $('#request').after(libraryLink);
  function translate(code) {
    language=Math.max(0,langCodes.indexOf(code));
    smsLocale.apply(language);
    window.smsAbout?.(language);
    document.title='SMSMED Medikal | '+label('tagline');
    document.querySelector('meta[name="description"]').content=label('description');
    const docs=$('#library-link');
    docs.textContent=smsDesk.t('library')+' ↗';
    docs.href='urunler.html?lang='+langCodes[language]+'#belgeler';
    $('.repair img').alt=pick(['Elektronik kart üzerinde lehimleme','Soldering a circuit board','Пайка печатной платы']);
    $('#company-toggle').setAttribute('aria-label',label('companyMenu'));
    cncBtn.setAttribute('aria-label',label('line'));
    $('#choose-lang span').textContent=langCodes[language].toUpperCase();
    all('[data-i]').forEach(el=>el.textContent=label(el.dataset.i));
    const draftLabel=$('#mail-form .draft textarea');
    if(draftLabel)draftLabel.setAttribute('aria-label',label('enquiry'));
    all('#languages button').forEach(el=> {
      if(el.lang===langCodes[language]) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    });
    all('#categories a').forEach((el,i)=>{
      el.querySelector('span').textContent=pick(groups[i].name);
      el.querySelector('small').textContent=pick(groups[i].description);
      el.setAttribute('aria-label',pick(groups[i].name));
    });
    all('.product').forEach((el,i)=>{
      el.querySelector('h2').textContent=pick(groups[i].name);
      el.querySelector('p').textContent=pick(groups[i].description);
      el.querySelectorAll('button[data-catalog]').forEach(button=>button.setAttribute('aria-label',pick(groups[i].name)+' · '+label(button.hasAttribute('data-inspect')?'inspect':'view')));
    });
    for(const [el,key] of [[langBtn,'lang'],[mobile,'menu'],[$('#dismiss'),'close']])el.setAttribute('aria-label',label(key));
    setPaused(document.body.classList.contains('paused'));
    update(true);
  }

  const cncBtn=$('#cnc-toggle'), submenus=[productBtn,cncBtn,$('#company-toggle')];
  const triggers=[mobile,langBtn,...submenus];
  const docked=()=>document.body.classList.contains('docked');
  let hideTimer,submenuTimer,hoverOpened=null;
  function pointerOver(event){return event.pointerType==='mouse' && !compactMenu.matches}
  mobile.addEventListener('pointerenter',event=>{
    clearTimeout(hideTimer);
    if(pointerOver(event)&&docked())expand(mobile,true);
  });
  nav.addEventListener('pointerenter',()=>clearTimeout(hideTimer));
  for(const el of [mobile,nav])el.addEventListener('pointerleave',event=>{
    if(!pointerOver(event))return;
    hideTimer=setTimeout(()=>{if(docked())hideMenus()},380);
  });
  for(const btn of submenus){
    const dropdown=btn.closest('.dropdown');
    dropdown.addEventListener('pointerenter',event=>{
      if(!pointerOver(event))return;
      clearTimeout(submenuTimer);
      hoverOpened=btn;
      expand(langBtn,false);
      for(const other of submenus)expand(other,other===btn);
    });
    dropdown.addEventListener('pointerleave',event=>{
      if(pointerOver(event))submenuTimer=setTimeout(()=>expand(btn,false),180);
    });
    dropdown.addEventListener('focusout',event=>{
      if(event.relatedTarget&&!dropdown.contains(event.relatedTarget))expand(btn,false);
    });
  }
  function expand(trigger,open){
    trigger.setAttribute('aria-expanded',String(open));
    const pop=document.getElementById(trigger.getAttribute('aria-controls'));
    if(trigger!==mobile) pop.hidden=!open;
    else {
      mobile.setAttribute('aria-label',label(open?'close':'menu'));
      if(open&&compactMenu.matches)nav.scrollTop=0;
    }
  }
  function hideMenus(){
    clearTimeout(hideTimer);
    clearTimeout(submenuTimer);
    hoverOpened=null;
    triggers.forEach(el=>expand(el,false));
  }
  for(const trigger of triggers) trigger.addEventListener('click',()=>{
    if(trigger===hoverOpened && trigger.getAttribute('aria-expanded')==='true'){
      hoverOpened=null;
      return;
    }
    const open=trigger.getAttribute('aria-expanded')!=='true';
    for(const el of triggers){
      if(submenus.includes(trigger) && el===mobile)continue;
      expand(el,el===trigger && open);
    }
  });
  $('#languages').addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const previous=current;
    hideMenus();
    translate(button.lang);
    save('smsmed-lang',button.lang);
    if(new URLSearchParams(location.search).has('lang')){
      const url=new URL(location.href);url.searchParams.set('lang',button.lang);
      history.replaceState(null,'',url);
    }
    scrollToChapter(previous,true);
    langBtn.focus({preventScroll:true});
  });
  reduced.addEventListener('change',e=>setPaused(e.matches));
  document.addEventListener('click',e=>{
    if(!e.target.closest('.mast')||e.target.closest('#or-open')) hideMenus();
    const anchor=e.target.closest('a[href^="#"]');
    if(anchor && roots.has(anchor.hash) && !e.ctrlKey && !e.metaKey && !e.shiftKey){
      e.preventDefault();
      hideMenus();
      const id=roots.get(anchor.hash);
      changeLocation(anchor.hash);
      scrollToChapter(id);
    }
    const opener=e.target.closest('[data-catalog]');
    if(opener){
      hideMenus();
      showCatalog(Number(opener.dataset.catalog));
    }
  });
  document.addEventListener('focusin',e=>{
    if(!nav.contains(e.target) && !mobile.contains(e.target)){
      expand(mobile,false);
      for(const btn of submenus)expand(btn,false);
    }
    if(!$('.language').contains(e.target))expand(langBtn,false);
  });
  document.addEventListener('keydown',e=>{
    if(e.target.closest('input, textarea, select, #sms-chat'))return;
    if(document.querySelector('dialog[open]') || e.altKey || e.metaKey || e.ctrlKey)return;
    if(e.key==='Escape'){
      const opened=triggers.findLast(el=>el.getAttribute('aria-expanded')==='true');
      if(opened){expand(opened,false);opened.focus()}
      return;
    }
    if(triggers.some(el=>el.getAttribute('aria-expanded')==='true'))return;
    if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','PageDown','PageUp','Home','End'].includes(e.key))return;
    if(current!==0 && chapters[current].offsetHeight>innerHeight+3 && e.key!=='End' && e.key!=='Home')return;
    e.preventDefault();
    const forward=['ArrowDown','ArrowRight','PageDown'].includes(e.key);
    scrollToChapter(e.key==='Home'?0:e.key==='End'?end:current+(forward?1:-1));
  });
  addEventListener('scroll',()=>update(),{passive:true});
  addEventListener('scrollend',()=>{
    if(!panel.open && !resizing && Math.abs(position()-current)<.29){
      const hash=current?'#'+chapters[current].id:location.pathname+location.search;
      try {history.replaceState(null,'',hash)} catch {}
    }
  });
  function align(){
    if(location.hash==='#bize-yazin')$('#bize-yazin').scrollIntoView({behavior:'instant'});
    else scrollToChapter(roots.get(location.hash)??0,true);
  }
  addEventListener('hashchange',()=>{
    clearTimeout(resizeTimer);resizing=false;
    align();update(true);
  });
  // Re-anchor after rotation, including when a smooth jump was in flight.
  let resizing=false, resizeTarget, resizeTimer, viewportWidth=innerWidth;
  addEventListener('resize',()=>{
    // Phone browser toolbars resize the viewport during an ordinary swipe.
    if(innerWidth===viewportWidth && matchMedia('(pointer:coarse)').matches){update();return}
    viewportWidth=innerWidth;
    if(panel.open)return;
    hideMenus();
    if(!resizing)resizeTarget=compactMenu.matches && window.smsView?.index>=0 ? window.smsView.index+2 : current;
    resizing=true;
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{
      resizing=false;
      if(!panel.open && resizeTarget!==1)scrollToChapter(resizeTarget,true);
      update(true);
    },125);
  });

  function showDialog(title,form=false){
    panel.classList.toggle('support',form);
    $('#panel-title').textContent=title;
    panel.showModal();
    content.scrollTop=0;
    dispatchEvent(new Event('motionchange'));
  }
  $('#dismiss').addEventListener('click',()=>panel.close());
  panel.addEventListener('click',e=>{
    if(e.target!==panel)return;
    const b=panel.getBoundingClientRect();
    if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)panel.close();
  });
  panel.addEventListener('close',()=>{
    content.replaceChildren();
    dispatchEvent(new Event('motionchange'));
  });

  const option = (name,value) => `<option value="${value}">${name}</option>`;
  function showCatalog(index) {
    if(index>=0&&chapters[current]?.id===groups[index].slug){
      try{history.replaceState(history.state,'','#'+groups[index].slug)}catch{}
    }
    location.href='urunler.html'+(index<0?'':'?grup='+groups[index].slug);
  }

  function mountForm(host,service){
    const field=(key,type,autofill,full=false)=>`<label class="${full?'full':''}"><span data-i="${key}">${label(key)}</span><input type="${type}" name="${key}" maxlength="100" autocomplete="${autofill}" required></label>`;
    const note=service?'note':'enquiry';
    const details=service?
      field('city','text','address-level2')+field('email','email','email')+field('phone','tel','tel')+
      `<label class="full">${label('category')}<select name="category">${sections.map(s=>option(pick(s),pick(s))).join('')}</select></label>`:
      field('email','email','email')+field('subject','text','off',true);
    host.innerHTML=`<form>
      ${field('fullname','text','name')}${details}
      <label class="full"><span data-i="${note}">${label(note)}</span><textarea name="${note}" rows="4" maxlength="750" required></textarea></label>
      <p class="full" data-i="mailHint">${label('mailHint')}</p>
      <button type="submit" class="action full"><span data-i="send">${label('send')}</span>${icon('external')}</button>
      <div class="full draft" hidden><p data-i="draft">${label('draft')}</p><textarea aria-label="${label(note)}" readonly></textarea></div>
    </form>`;
    const draft=host.querySelector('.draft');
    const form=host.querySelector('form');
    form.addEventListener('input',()=>{draft.hidden=true});
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const data=new FormData(form);
      const body=[...data].map(([key,value])=>label(key)+': '+value.trim()).join('\r\n');
      const subject=service?label('service')+' — '+data.get('category'):data.get('subject').trim();
      draft.querySelector('textarea').value=body;
      draft.hidden=false;
      if(service)content.scrollTop=content.scrollHeight;
      else draft.scrollIntoView({block:'nearest'});
      location.href='mailto:info@smsmedikal.com.tr?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    });
  }
  $('#request').addEventListener('click',()=>{
    mountForm(content,true);
    showDialog(label('request'),true);
  });

  all('[data-post]').forEach(button=>button.onclick=()=>{
    const id=button.dataset.post;
    const link=id==='cnc'?'cnc.html':'urunler.html?grup='+(id==='table'?'ameliyat-masalari':'lambalar');
    content.innerHTML='<article class="post-copy"><p>'+label(id+'Article').split('~').join('</p><p>')+'</p><a class="action" href="'+link+'">'+label(id==='cnc'?'cncInspect':'view')+icon('arrow')+'</a></article>';
    showDialog(label(id+'Post'));
  });
  setPaused(reduced.matches);
  translate(new URLSearchParams(location.search).get('lang')||recall('smsmed-lang')||'tr');
  if($('#mail-form'))mountForm($('#mail-form'),false);
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  function restoreChapter(){
    align();
    update(true);
    dispatchEvent(new Event('motionchange'));
  }
  restoreChapter();
  const initial=location.hash;
  document.fonts.ready.then(()=>{if(initial&&location.hash===initial)restoreChapter()});
  addEventListener('pageshow',event=>{
    if(event.persisted){
      const saved=new URLSearchParams(location.search).get('lang')||recall('smsmed-lang')||'tr';
      if(saved!==document.documentElement.lang)translate(saved);
      requestAnimationFrame(restoreChapter);
    }
  });
})();
