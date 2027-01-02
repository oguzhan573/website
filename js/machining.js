// SMSMED CNC — original, illustrative geometry in millimetres.
(()=>{
  const $=s=>document.querySelector(s);
  const lang=smsLocale.initPage();
  let still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t=s=>smsLocale.pick(s.split('|'),lang);
  const words={
    title:'CNC Çözümlerimiz|Our CNC Solutions|Наши решения ЧПУ',
    back:'← Ana sayfa|← Home|← Главная',
    processLink:'Üretim süreci|Process|Процесс',
    contact:'İletişim ↗|Contact ↗|Контакты ↗',
    intro:'Hassas CNC Talaşlı İmalat makinelerimizle, projenizde öngördüğünüz toleranslar içinde hassas imalatlar gerçekleştiriyoruz.|Our precision CNC machines produce parts within the tolerances specified for your project.|Наши прецизионные станки с ЧПУ изготавливают детали в пределах допусков вашего проекта.|我们使用精密数控机床，按照项目规定的公差加工零件。|نصنّع القطع بآلات التحكم الرقمي الدقيقة وفق حدود التفاوت المحددة لمشروعكم.',
    model:'Etkileşimli 3D model|Interactive 3D model|Интерактивная 3D-модель',
    focusCut:'İşlem detayı|Close-up|Крупный план',
    wide:'Genel görünüm|Full view|Общий вид',
    unload:'İşlenen parça alınıyor|Unloading part|Снятие детали|取出工件|إخراج القطعة',
    reload:'Yeni parça bağlanıyor|Loading stock|Установка заготовки|装入毛坯|تثبيت قطعة جديدة',
    sources:'Kaynaklar|Credits|Источники|来源|المصادر',
    industries:'Çalıştığımız alanlar|Industries we serve|Отрасли|服务领域|مجالات عملنا',
    defence:'Savunma|Defence|Оборона|国防|الدفاع',
    aviation:'Havacılık|Aviation|Авиация|航空|الطيران',
    medical:'Medikal|Medical|Медицина|医疗|القطاع الطبي',
    automotive:'Otomotiv|Automotive|Автомобилестроение|汽车工业|صناعة السيارات|Automobile|Automobilindustrie|Automoción',
    research:'Ar-Ge|R&D|НИОКР|研发|البحث والتطوير',
    turn:'T01 · Kaba tornalama|T01 · Rough turning|T01 · Черновое точение',
    index:'T01 → T02 · Taret dönüşü|T01 → T02 · Indexing|T01 → T02 · Поворот револьвера',
    groove1:'T02 · İlk kanal|T02 · First groove|T02 · Первая канавка',
    groove2:'T02 · İkinci kanal|T02 · Second groove|T02 · Вторая канавка',
    swap:'T01 → T02 · Takım değişimi|T01 → T02 · Tool change|T01 → T02 · Смена инструмента',
    slot:'T01 · Geniş kanal|T01 · Wide slot|T01 · Широкий паз',
    slot2:'T02 · Dar kanal|T02 · Narrow slot|T02 · Узкий паз',
    face:'T01 · Dış kanal|T01 · Outer groove|T01 · Наружная канавка',
    face2:'T02 · İç kanal|T02 · Inner groove|T02 · Внутренняя канавка',
    withdraw:'Takım geri çekiliyor|Retracting tool|Отвод инструмента',
    gesture:'Sürükleyerek döndürün. Yakınlaştırmak için + tuşunu kullanın.|Drag to rotate. Use + to zoom in.|Перетащите для вращения. Нажмите + для увеличения.',
    fallback:'3D görünüm için WebGL 2 gerekir.|WebGL 2 required.|Требуется WebGL 2.',
    process:'Talepten teslimata|From enquiry to delivery|От заявки до поставки',
    previous:'Önceki aşama|Previous step|Предыдущий этап',
    next:'Sonraki aşama|Next step|Следующий этап',
    pauseRoad:'Duraklat|Pause|Пауза',
    startRoad:'Oynat|Play|Пуск',
    step:'Aşama|Step|Этап',
    ask:'Projenizi konuşalım ↗|Discuss your project ↗|Обсудить проект ↗',
    plus:'Yakınlaştır|Zoom in|Увеличить',minus:'Uzaklaştır|Zoom out|Уменьшить',reset:'Görünümü sıfırla|Reset view|Сбросить вид',
    start:'Döndür|Rotate|Вращать',stop:'Durdur|Pause|Пауза',
  };
  const label=k=>t(words[k]);
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=label(el.dataset.t));
  document.title=label('title')+' | SMSMED Medikal';
  const film=$('#cut-film');
  let inView=false;
  const updateFilm=()=>{
    if(!window.smsPassage?.held&&!still&&inView&&!document.hidden)film.play().catch(()=>{});
    else film.pause();
  };
  film.muted=true;
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;updateFilm()}).observe(film);
  document.addEventListener('visibilitychange',updateFilm);
  addEventListener('sms-passage',updateFilm);
  const operations=[
    ['Tasarım ve prototip|Design and prototyping|Проектирование и прототип',
     'Tasarımda parçanın nereye bağlanacağı, hangi yüzeylerin temas edeceği ve ölçülerde izin verilen sapmalar belirlenir. Prototip, seri üretimden önce montajı ve hareketli parçaların boşluklarını kontrol etmeyi sağlar.|The mounting points, contact faces and dimensional tolerances guide the design. A prototype lets the team check fit and clearance before production.|На первом этапе определяют точки крепления, контактные поверхности и допуски. На прототипе проверяют сборку и зазоры.'],
    ['CNC frezeleme ve tornalama|CNC milling and turning|Фрезерование и точение',
     'Frezelemede dönen kesici düz yüzeyler, kanallar ve cepler açar. Tornalamada iş parçası döner. Burç gibi silindirik parçaların iç ve dış çapları bu yöntemle işlenir. Takım yolu, malzemeye ve istenen yüzey kalitesine göre hazırlanır.|A rotating milling tool cuts faces, grooves and pockets. In turning, the workpiece rotates to machine inner and outer diameters. Material and finish guide the toolpath.|Вращающаяся фреза формирует плоскости, канавки и карманы. При точении вращается сама заготовка. Траектория зависит от материала и качества поверхности.'],
    ['Kalıp ve fikstür|Moulds and fixtures|Формы и оснастка',
     'Fikstür, işleme ve ölçüm boyunca parçayı aynı referanslardan tutar. Kalıp tasarımında burç, maça ve değiştirilebilir parçaların uyumu dijital modelde incelenir. Böylece olası çakışmalar imalattan önce görülebilir.|Fixtures locate a part against repeatable datums during machining and inspection. Checking guides, cores and inserts in a digital mould helps catch interference early.|Оснастка фиксирует деталь по единым базам при обработке и измерении. Цифровая модель позволяет проверить взаимное положение втулок, стержней и вставок формы.'],
    ['3D ölçüm ve kalite kontrol|3D measurement and inspection|3D-измерения и контроль',
     'Deliklerin konumu, yüzeylerin düzlüğü ve eksenler arası mesafe teknik resimle karşılaştırılır. Koordinat ölçüm cihazı (CMM) ile alınan sonuçlar, nominal değerler ve izin verilen toleranslarla birlikte raporlanabilir.|Hole locations, flatness and centre distances are checked against the drawing. A coordinate measuring machine (CMM) can report measured values alongside nominal sizes and tolerances.|Положение отверстий, плоскостность и межосевые расстояния сверяют с чертежом. Результаты КИМ можно сопоставить с номинальными размерами и допусками в отчёте.'],
  ];
  const steps=[
    ['Talep ve teknik resim|Enquiry and drawing|Заявка и чертёж',
     'Parçanın kullanım yerini, adedini ve hedef teslim tarihini paylaşın. Teknik resim veya 3D model üzerinden kritik ölçüleri ve birlikte çalışacağı parçaları belirleyelim.|Send the intended use, quantity and target delivery date. We review the drawing or 3D model together to identify critical dimensions and mating parts.|Сообщите назначение, количество и срок поставки. По чертежу или 3D-модели определим ключевые размеры и сопрягаемые детали.'],
    ['Malzeme ve teklif|Material and quotation|Материал и предложение',
     'Malzeme sınıfı, yüzey işlemi ve toleransları netleştiriyoruz. Üretim adedine göre işleme süresini ve maliyeti hesaplayıp teklif ve teslim planını onayınıza sunuyoruz.|We clarify the material grade, finish and tolerances. We estimate machining time and cost for the batch and submit the quotation and delivery plan for approval.|Уточняем марку материала, покрытие и допуски. Рассчитываем время и стоимость партии, согласовываем предложение и график поставки.'],
    operations[0],operations[2],operations[1],operations[3],
    ['Montaj ve son kontrol|Assembly and final checks|Сборка и проверка',
     'Montaj gereken projelerde parçaları bir araya getiriyor, delik hizalarını ve hareket boşluklarını deniyoruz. Son kontrolde yüzeyleri ve parça sayısını siparişle karşılaştırıyoruz.|When assembly is required, we check hole alignment and running clearances. Final inspection checks the surface finish and quantity against the order.|Если требуется сборка, проверяем совпадение отверстий и рабочие зазоры. Затем сверяем качество поверхности и количество с заказом.'],
    ['Paketleme ve teslimat|Packing and delivery|Упаковка и поставка',
     'İşlenmiş yüzeyleri taşıma sırasında koruyacak şekilde paketliyoruz. Parçaları, siparişte belirtilen kontrol belgeleriyle birlikte kararlaştırılan adrese sevk ediyoruz.|We protect the machined surfaces during packing and ship the parts to the agreed address with the inspection documents specified in the order.|При упаковке защищаем обработанные поверхности. Отправляем детали по согласованному адресу с предусмотренными заказом документами контроля.']
  ];
  // Draw each operation as a small animated technical illustration.
  const paths=[
    'M50 13H136L158 35V112H50Z M136 13V35H158 M61 27H106M61 35H80 M68 53H135V91H68Z M76 60H84M80 56V64 M120 82H130M125 77V87 M62 99H146 M93 72a12 12 0 1 0 24 0a12 12 0 1 0-24 0 M94 72H116M105 61V83',
    'M20 78L70 59L120 78L70 98Z M20 78V91L70 111L120 91V78M70 98V111 M20 58L70 39L120 58L70 78Z M20 58V71L37 78M120 58V71L103 78 M20 38L70 19L120 38L70 58Z M20 38V49L36 55 M120 38V49L104 55 M70 58V68 M131 19H181V95H131Z M140 31H171M140 43H167M140 55H153M142 74L150 82L171 62',
    'M25 43L100 13L175 43L100 73Z M25 43V81L100 111L175 81V43M100 73V111 M25 60L100 90L175 60 M66 43a34 13 0 1 0 68 0a34 13 0 1 0-68 0 M83 43a17 7 0 1 0 34 0a17 7 0 1 0-34 0 M100 22V65M47 43H153',
    'M16 90H184V108H16Z M28 90V34H50V84M150 84V34H172V90M18 42H72V54H18ZM128 42H182V54H128Z M35 20H43V41H35ZM157 20H165V41H157Z M59 55H141V83H59Z M50 84H150M85 55V71H115V55 M91 12H109V28H119L100 43L81 28H91Z',
    'M55 10H145V23H55Z M64 23L76 46H124L136 23M79 46V58H121V46M92 58V88L108 82V58M92 67L108 61M92 77L108 71 M26 78H81V92H119V78H174V109H26Z M53 33Q23 49 69 61 M60 52L69 61L57 66 M147 33Q177 49 131 61 M140 52L131 61L143 66',
    'M25 109H175 M37 109V23H161V109M48 108V34H150V108 M81 17H119V42H81Z M91 42H109V57H91Z M100 57V69 M96 73a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M59 108V84H80V78H120V84H139V108 M61 61V49H70 M130 49H139V61',
    'M19 77H181V104H19Z M76 77V54H124V77 M90 54V20H110V54 M84 20V10H116V20Z M36 40H57V51H36Z M40 51V70H53V51 M143 40H164V51H143Z M147 51V70H160V51 M46 76V93M153 76V93 M87 38H113 M126 26L138 36L163 9',
    'M14 34H116V91H61 M31 91H14V34 M116 51H148L174 77V92H161M130 92H116 M126 60H144L157 74H126Z M32 94a13 13 0 1 0 26 0a13 13 0 1 0-26 0 M132 94a13 13 0 1 0 26 0a13 13 0 1 0-26 0 M20 108H183M40 62H85M74 52L85 62L74 72'
  ];
  let current=0,playing=!still,visible=false,timer;
  const road=$('.road'),station=$('#station'),rail=$('#steps');
  rail.setAttribute('aria-label',label('process'));
  $('#prevStep').setAttribute('aria-label',label('previous'));
  $('#nextStep').setAttribute('aria-label',label('next'));
  function schedule(){
    clearTimeout(timer);
    const active=playing&&visible&&!document.hidden;
    road.classList.toggle('running',active);
    $('#playRoad').textContent=label(playing?'pauseRoad':'startRoad');
    if(active)timer=setTimeout(()=>{
      if(current===steps.length-1){playing=false;schedule()}
      else visit(current+1,false);
    },7400);
  }
  function visit(i,manual=true){
    if(manual)playing=false;
    current=(i+steps.length)%steps.length;
    const [name,description]=steps[current];
    rail.style.setProperty('--progress',current/(steps.length-1)*100+'%');
    [...rail.children].forEach((b,k)=>{
      b.classList.toggle('done',k<current);
      b.setAttribute('aria-pressed',String(k===current));
    });
    $('#step-count').textContent=label('step')+' 0'+(current+1)+' / 0'+steps.length;
    $('#drawingStep').innerHTML='<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path class="plan" d="'+paths[current]+'"/><path class="ink" pathLength="1" d="'+paths[current]+'"/></svg>';
    window.smsFactoryStage?.(current);
    $('#stageText').innerHTML='<h3>'+t(name)+'</h3><p>'+t(description)+'</p>';
    schedule();
  }
  steps.forEach(([name],i)=>{
    const b=document.createElement('button');
    b.type='button';b.setAttribute('aria-controls','station');
    b.innerHTML='<span>0'+(i+1)+'</span><strong>'+t(name)+'</strong>';
    b.onclick=()=>visit(i);rail.append(b);
  });
  $('#prevStep').onclick=()=>visit(current-1);
  $('#nextStep').onclick=()=>visit(current+1);
  $('#playRoad').onclick=()=>{
    playing=!playing;
    if(playing&&current===steps.length-1)visit(0,false);
    else schedule();
  };
  const tour=document.createElement('button');
  tour.className='work-button';tour.textContent=smsText('process')+' ↓';tour.setAttribute('aria-pressed','false');
  road.before(tour);
  const track=document.createElement('div');track.className='track';road.before(track);track.append(road);
  let follow=false;
  function seek(){
    if(!follow)return;
    const rect=track.getBoundingClientRect();
    const n=Math.max(0,Math.min(7,Math.floor(8*(12-rect.top)/Math.max(1,rect.height-innerHeight))));
    if(n!==current)visit(n);
  }
  function followScroll(on){
    follow=on;track.classList.toggle('follow',on);tour.setAttribute('aria-pressed',String(on));
    if(on){playing=false;schedule();track.scrollIntoView({block:'start',behavior:'instant'});seek()}
  }
  tour.onclick=()=>followScroll(!follow);
  addEventListener('scroll',seek,{passive:true});
  road.addEventListener('click',e=>{
    if(follow&&e.target.closest('button')){followScroll(false);road.scrollIntoView({block:'center',behavior:'instant'})}
  },true);
  visit(0,false);
  document.addEventListener('visibilitychange',schedule);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{threshold:.22}).observe(station);
  const T=window.THREE;
  // Model identifiers are from the machines in SMSMED's photos. Do not infer
  // travel, spindle limits or tool counts from a different manufacturer's parts.
  const codes=['DOOSAN Lynx 220LM','VIPER','Power Center HV45 PRO-1000','Frontier VMC 65'];
  const specification={
    build:'Makine tipi|Machine type|Тип станка',
    turning:'Yatay torna|Horizontal lathe|Горизонтальный станок',
    vertical:'Dik işleme merkezi|Vertical machining centre|Вертикальный центр',
    four:'4 eksenli dik işleme merkezi|4-axis vertical machining centre|Вертикальный центр, 4 оси',
    guard:'Kabin|Enclosure|Ограждение',
    single:'Tek sürgülü kapı|Single sliding door|Одна сдвижная дверь',
    twin:'Çift sürgülü kapı|Twin sliding doors|Две сдвижные двери',
    panel:'Kumanda paneli|Control panel|Панель управления',
    right:'Sağ konsol|Right console|Правая консоль',
    pendant:'Askılı konsol|Suspended console|Подвесная консоль',
    built:'Gövdeye gömülü|Integrated|Встроенная',
    split:'Ayrı ekran ve eğimli tuş paneli|Display and angled keypad|Экран и наклонная клавиатура',
    view:'Gözlem alanı|Viewing windows|Смотровые окна',
    front:'Ön pencere|Front|Спереди',
    sides:'Ön ve yan pencereler|Front and side|Спереди и сбоку'
  };
  const rows=[
    ['turning','single','right','front'],
    ['turning','single','pendant','front'],
    ['vertical','single','built','sides'],
    ['four','twin','split','sides']
  ];
  rows.forEach((values,id)=>{
    const row=$('#lathe').content.firstElementChild.cloneNode(true);
    $('#machines').append(row);
    const q=s=>row.querySelector(s);
    row.querySelectorAll('[data-t]').forEach(el=>el.textContent=label(el.dataset.t));
    const type=t(id<2?'CNC Torna|CNC Lathe|Токарный станок':'CNC Freze|CNC Mill|Фрезерный станок');
    const name=codes[id],labels=['build','guard','panel','view'];
    q('.machine-info').innerHTML='<span class="caption">0'+(id+1)+' / 04 &nbsp; · &nbsp; '+type+'</span><h2 dir="ltr">'+name+'</h2><dl>'+values.map((v,k)=>'<div><dt>'+t(specification[labels[k]])+'</dt><dd>'+t(specification[v])+'</dd></div>').join('')+'</dl>';
    const canvas=q('.area canvas'),zone=q('.area');
    const gl=T&&canvas.getContext('webgl2',{antialias:true,alpha:true});
    const initialYaw=[.465,.412,.43,.49][id],initialPitch=[.17,.16,.145,.152][id];
    let renderer,draw,model,spin=false,yaw=initialYaw,pitch=initialPitch,zoom=1,frame,last=0,drag;
    let opening=0,doorTarget=0;
    let elapsed=0,detail=false,blend=0,fromYaw,fromPitch,fromZoom;
    let phase;
    const status=q('.caption b');
    function updatePhase(){
      if(phase===model.userData.phase)return;
      phase=model.userData.phase;
      status.textContent=label(phase);
    }
    function inspect(on){
      detail=on;
      fromYaw=yaw%(2*Math.PI);
      if(Math.abs(fromYaw)>Math.PI)fromYaw-=Math.sign(fromYaw)*2*Math.PI;
      fromPitch=pitch;fromZoom=zoom;
      q('.detail').textContent=label(detail?'wide':'focusCut');
      q('.detail').setAttribute('aria-pressed',String(detail));
      play(false);setDoor(on);
    }
    function setDoor(open){
      doorTarget=Number(open);
      q('.door').textContent=t(open?'Kapıyı kapat|Close door|Закрыть дверь':'Kapıyı aç|Open door|Открыть дверь');
      refresh();
    }

    function fallback(unavailable){
      q('.fallback').hidden=!unavailable;
      canvas.hidden=unavailable;
      q('.tools').hidden=unavailable;q('.model small').hidden=unavailable;
    }
    const refresh=()=>{if(!frame&&renderer&&!document.hidden)frame=requestAnimationFrame(render)};
    function render(now){
      frame=0;
      if(window.smsPassage?.defer(refresh)){last=0;return}
      if(gl.isContextLost()||document.hidden)return;
      const bounds=zone.getBoundingClientRect();
      if(bounds.bottom<=0||bounds.top>=innerHeight){last=0;return}
      const W=zone.clientWidth,H=zone.clientHeight;
      if(!W||!H)return;
      if(last&&smsBudget.small&&now-last<31&&!drag){refresh();return}
      // Build just the visible cabinet. Each machine has its own moving components,
      // control textures and shadow map.
      if(!model){
        model=smsMachine(id);
        model.userData.openDoor(opening);
      }
      const dt=last?Math.max(0,Math.min(.16,(now-last)*.001)):1/60;
      elapsed+=dt;
      model.userData.machineAt(elapsed);
      updatePhase();
      const goal=Number(detail);
      if(blend!==goal){
        const step=still?1:dt*1.12;
        blend+=Math.sign(goal-blend)*Math.min(step,Math.abs(goal-blend));
        const u=blend*blend*(3-2*blend);
        model.userData.inspectionMix=u;
        const a=detail?u:1-u;
        yaw=fromYaw+((detail?[-.11,-.1,-.09,-.05][id]:initialYaw)-fromYaw)*a;
        pitch=fromPitch+((detail?[.16,.17,.38,.39][id]:initialPitch)-fromPitch)*a;
        zoom=fromZoom+(1-fromZoom)*a;
      }
      if(spin)yaw+=dt*.42;
      if(opening!==doorTarget){
        const step=still?1:dt*1.36;
        opening+=Math.sign(doorTarget-opening)*Math.min(step,Math.abs(doorTarget-opening));
        model.userData.openDoor(opening*opening*(3-2*opening));
      }
      last=now;
      const ratio=Math.min(Math.max(devicePixelRatio,1.75),smsBudget.ratio,Math.sqrt(2400000/(W*H)),2048/Math.max(W,H));
      if(canvas.width!==Math.floor(W*ratio)||canvas.height!==Math.floor(H*ratio)){
        renderer.setPixelRatio(ratio);renderer.setSize(W,H,false);
      }
      const fit=[.495,.495,.487,.375][id];
      const fitY=fit-(fit-.32)*Math.min(1,Math.max(0,(Math.abs(pitch)-.14)*1.65));
      const wide=Math.min(W*.356,H*fitY,H*(.315+.15*Math.abs(Math.cos(yaw))));
      const close=Math.min(W/[540,724,845,729][id],H/[372,436,486,504][id])/model.scale.x;
      const mix=model.userData.inspectionMix||0;
      draw(model,W,H,(wide+(close-wide)*mix)*zoom,yaw,pitch);
      refresh();
    }
    function play(on){
      spin=on;q('.spin').textContent=label(spin?'stop':'start');
      q('.spin').setAttribute('aria-pressed',String(spin));refresh();
    }
    function reset(){inspect(false);yaw=initialYaw;pitch=initialPitch;zoom=1}
    function magnify(by){zoom=Math.min(2.8,Math.max(.65,zoom*by));refresh()}
    function rotate(dx,dy){yaw+=dx;pitch=Math.max(-1.56,Math.min(1.56,pitch+dy));play(false)}
    if(gl){
      renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
      draw=smsStudio(renderer);
      new ResizeObserver(refresh).observe(zone);
      new IntersectionObserver(refresh).observe(zone);
      addEventListener('scroll',refresh,{passive:true});
      function resume(){cancelAnimationFrame(frame);frame=0;refresh()}
      document.addEventListener('visibilitychange',resume);addEventListener('pageshow',resume);
      canvas.onwebglcontextlost=e=>{e.preventDefault();fallback(true)};
      canvas.onwebglcontextrestored=()=>{draw=smsStudio(renderer);if(model)delete model.userData.light;fallback(false);resume()};
      canvas.onpointerdown=e=>{
        if(e.button!==0||!e.isPrimary)return;
        drag={x:e.clientX,y:e.clientY,moved:false,was:spin};
        canvas.setPointerCapture(e.pointerId);play(false);
      };
      canvas.onpointermove=e=>{
        if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
        const x=e.clientX-drag.x,y=e.clientY-drag.y;
        if(e.pointerType==='touch'&&!drag.moved&&Math.abs(y)>Math.abs(x))return;
        if(!drag.moved&&Math.hypot(x,y)<4)return;
        rotate(x*.012,y*.012);Object.assign(drag,{moved:true,x:e.clientX,y:e.clientY});
      };
      canvas.onpointerup=e=>{if(drag&&!drag.moved&&e.isPrimary)play(!drag.was);drag=null};
      canvas.onpointercancel=e=>{if(drag&&e.isPrimary&&e.pointerType==='touch'){play(drag.was);drag=null}};
      canvas.onlostpointercapture=()=>{drag=null};
      canvas.onkeydown=e=>{
        const keys={ArrowLeft:()=>rotate(-.18,0),ArrowRight:()=>rotate(.18,0),ArrowUp:()=>rotate(0,-.14),ArrowDown:()=>rotate(0,.14),'+':()=>magnify(1.16),'-':()=>magnify(.86),' ':()=>play(!spin),Home:reset};
        if(Object.hasOwn(keys,e.key)){e.preventDefault();keys[e.key]()}
      };
    }else fallback(true);
    for(const key of ['plus','minus','reset']){
      const b=q('.'+key);b.title=label(key);b.setAttribute('aria-label',b.title);
    }
    q('.spin').onclick=()=>play(!spin);q('.reset').onclick=reset;
    q('.door').onclick=()=>{play(false);if(detail)inspect(false);else setDoor(!doorTarget)};
    q('.detail').onclick=()=>inspect(!detail);
    inspect(false);
    if(id===0||id===3){opening=1;setDoor(true)}
    q('.minus').onclick=()=>magnify(.83);q('.plus').onclick=()=>magnify(1.2);
    canvas.setAttribute('aria-label',name+' · '+label('gesture'));
    play(false);
  });
})();
