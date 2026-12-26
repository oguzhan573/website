// SMSMED CNC — original, illustrative geometry in millimetres.
(()=>{
  const $=s=>document.querySelector(s);
  let lang=0,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  try{
    lang=Math.max(0,['tr','en','ru'].indexOf(localStorage.getItem('smsmed-lang')));
    still||=localStorage.getItem('smsmed-motion')==='pause';
  }catch{}
  const t=s=>s.split('|')[lang]||s.split('|')[0];
  document.documentElement.lang=['tr','en','ru'][lang];
  const words={
    title:'CNC Çözümlerimiz|Our CNC Solutions|Наши решения ЧПУ',
    back:'← Ana sayfa|← Home|← Главная',
    processLink:'Üretim süreci|Process|Процесс',
    contact:'İletişim ↗|Contact ↗|Контакты ↗',
    intro:'Üretim hattımızdaki iki torna ve iki freze tipini 360° inceleyin. Modeller ve teknik değerler temsilidir.|Explore two lathes and two mills in 360°. Models and specifications are illustrative.|Изучите два токарных и два фрезерных станка. Модели и характеристики приведены для примера.',
    model:'Etkileşimli 3D model|Interactive 3D model|Интерактивная 3D-модель',
    warning:'Temsili model ve örnek teknik değerler|Illustrative model and specifications|Пример модели и характеристик',
    gesture:'Sürükleyerek döndürün. Yakınlaştırmak için + tuşunu kullanın.|Drag to rotate. Use + to zoom in.|Перетащите для вращения. Нажмите + для увеличения.',
    fallback:'3D görünüm için WebGL 2 gerekir.|WebGL 2 required.|Требуется WebGL 2.',
    materialsLink:'Malzemeler|Materials|Материалы',
    materials:'İşlediğimiz Malzemeler|Materials we machine|Обрабатываемые материалы',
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
  visit(0,false);
  document.addEventListener('visibilitychange',schedule);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{threshold:.22}).observe(station);
  const T=window.THREE;
  function machine(id){
    const g=new T.Group(),m=smsFinishMaterials,lathe=id<2,large=id%2,w=large?1.22:1,h=lathe?.61:.83;
    g.userData.heading=0;
    const accent=large?'blue':'teal';
    function mesh(mat,geo,x,y,z){
      const obj=new T.Mesh(geo,m[mat]);obj.position.set(x,y,z);obj.castShadow=obj.receiveShadow=true;g.add(obj);return obj;
    }
    const b=(mat,x,y,z,a,c,d,r=.008)=>mesh(mat,new T.RoundedBoxGeometry(a,c,d,1,r),x,y,z);
    function shaft(x,y,z,r,len,mat='steel',axis='y'){
      const obj=mesh(mat,new T.CylinderGeometry(r,r,len,40),x,y,z);
      if(axis==='x')obj.rotation.z=1.571;
      if(axis==='z')obj.rotation.x=1.571;
      return obj;
    }
    // Cabinet, bed, service panels and light tower
    b('graphite',0,-h+.07,0,2*w-.09,.14,1);
    b('pearl',0,-h+.215,0,2*w,.22,1.08,.024);
    b('bluegrey',0,-h+.255,.548,2*w-.04,.07,.02);
    b('grey',0,.11,-.49,2*w,2*h-.22,.1);
    b('white',0,h-.046,0,2*w,.092,1.09,.018);
    b(accent,0,h-.085,.55,2*w,.068,.035);
    for(const s of [-1,1]){
      b('white',s*(w-.18),.11,0,.36,2*h-.23,1.07,.018);
      b(s===1?'graphite':accent,s*(w-.185),.11,.541,.35,2*h-.24,.03);
      b('pearl',s*w,.08,0,.014,.72,.78);
      for(let j=0;j<8;j++)b('graphite',s*(w+.01),-.17+j*.033,0,.012,.013,.55);
      for(const z of [-.39,.39])shaft(s*(w-.14),-h,z,.058,.064);
      b('steel',s*(w-.35),.1,.49,.022,2*h-.38,.05);
    }
    shaft(w-.18,h+.048,0,.014,.1);
    ['teal','amber','red'].forEach((c,k)=>shaft(w-.18,h+.121+k*.049,0,.031,.046,c));
    b('bulb',0,h-.115,.23,1.13,.013,.03);
    if(lathe){
      const x=.36-w;
      b('brushed',0,-.21,0,2*w-.68,.21,.82);
      for(const z of [-.23,.22])b('chrome',0,-.092,z,2*w-.7,.038,.05);
      for(const [u,r,l] of [[.05,.27,.1],[.14,.21,.1],[.208,.165,.06]])shaft(x+u,.165,.09,r,l,'steel','x');
      shaft(x+.41,.165,.09,.069,.49,'zinc','x');
      for(let j=0;j<3;j++){
        const a=j*Math.PI*2/3;
        b('graphite',x+.272,.165+.117*Math.cos(a),.09+.117*Math.sin(a),.09,.11,.054).rotation.x=a;
      }
      b('steel',w-.54,.04,.06,.28,.31,.35);
      shaft(w-.706,.166,.09,.087,.22,'chrome','x');
      shaft(.13,.22,-.23,.18,.27,'bluegrey','x');
      for(let j=0;j<10;j++)b('zinc',-.032,.22+.169*Math.cos(.628*j),-.23+.169*Math.sin(.628*j),.13,.048,.05);
    }else{
      b('bluegrey',0,-.386,0,1.2,.25,.66);
      for(let j=-4;j<=4;j++)b('steel',0,-.224,j*.079,1.17,.08,.067);
      if(large){
        shaft(0,-.116,0,.31,.14,'graphite');
        shaft(0,-.025,0,.29,.055,'chrome');
      }else for(const x of [-.18,.18])b('brushed',x,-.122,0,.12,.12,.39);
      b('white',0,.56,-.08,.43,.42,.64,.028);
      b(accent,0,.47,.245,.425,.105,.025);
      shaft(0,.31,0,.138,.13);shaft(0,.198,0,.075,.103,'chrome');shaft(0,.09,0,.024,.14,'brushed');
    }
    // Open sliding door, inspection glass, stainless handle
    const x=.52-w;
    b('graphite',x,.096,.569,.5,2*h-.39,.052);
    b('glass',x,.134,.599,.39,2*h-.69,.018);
    b('bluegrey',x,.137,.61,.34,2*h-.75,.01);
    for(const y of [-.09,.29])b('steel',x+.209,y,.637,.034,.03,.083);
    shaft(x+.21,.1,.677,.016,.41,'chrome');
    const u=w-.184;
    b('bezel',u,.096,.62,.323,.716,.135,.019);
    b('bluegrey',u,.272,.69,.276,.231,.014);
    for(let k=0;k<6;k++)b(k===2?'teal':'pearl',u-.04+(k%3)*.018,.341-k*.028,.701,.135+(k%3)*.036,.009,.005);
    for(let j=0;j<6;j++)for(let k=0;k<8;k++)b(k>5?accent:'grey',u-.116+.033*k,.099-.033*j,.698,.024,.022,.02,.002);
    shaft(u+.077,-.172,.711,.04,.046,'red','z');shaft(u-.072,-.172,.711,.049,.044,'steel','z');
    return g;
  }
  const types=['Yatay torna|Horizontal lathe|Горизонтальный станок','C eksenli torna|C-axis lathe|Токарный станок с осью C','Dik işleme merkezi|Vertical machining centre|Вертикальный центр','Döner tablalı freze|Rotary table mill|Фрезер с поворотным столом'];
  const rows=[
    ['X / Z','Ø 250 × 450 mm','4.500','8'],
    ['X / Z / C','Ø 350 × 750 mm','3.500','12'],
    ['X / Y / Z','800 × 500 × 500 mm','10.000','24'],
    ['X / Y / Z / C','1.000 × 600 × 560 mm','12.000','30']
  ];
  rows.forEach((values,id)=>{
    const row=$('#lathe').content.firstElementChild.cloneNode(true);
    $('#machines').append(row);
    const q=s=>row.querySelector(s);
    row.querySelectorAll('[data-t]').forEach(el=>el.textContent=label(el.dataset.t));
    const name=t(id<2?'CNC Torna|CNC Lathe|Токарный станок':'CNC Freze|CNC Mill|Фрезерный станок')+' 0'+(id%2+1);
    const labels=['Eksenler|Axes|Оси',id<2?'Çap × boy|Diameter × length|Диаметр × длина':'Eksen hareketi|Axis travel|Ход осей','İş mili devri|Spindle speed|Обороты шпинделя','Takım kapasitesi|Tool capacity|Число инструментов'];
    q('.machine-info').innerHTML='<span class="caption">0'+(id+1)+' / 04 &nbsp; · &nbsp; '+t(types[id])+'</span><h2>'+name+'</h2><dl>'+values.map((v,k)=>'<div><dt>'+t(labels[k])+'</dt><dd>'+v+(k===2?' '+t('dev/dk|rpm|об/мин'):'')+'</dd></div>').join('')+'</dl><p>'+label('warning')+'</p>';
  const canvas=q('.area canvas'),zone=q('.area');
  const gl=T&&canvas.getContext('webgl2',{antialias:true,alpha:true});
  let renderer,draw,model,spin=false,yaw=.33,pitch=.21,zoom=1,frame,last=0,inside=true,drag;
  
  function fallback(unavailable){
    q('.fallback').hidden=!unavailable;
    canvas.hidden=unavailable;
    q('.tools').hidden=unavailable;q('.model small').hidden=unavailable;

  }
  const refresh=()=>{if(!frame&&renderer&&inside&&!document.hidden)frame=requestAnimationFrame(render)};
  function render(now){
    frame=0;
    if(gl.isContextLost()||!inside||document.hidden)return;
    const W=zone.clientWidth,H=zone.clientHeight;
    if(!W||!H)return;
    if(spin)yaw+=Math.min(.05,(now-last)*.001)*.42;
    last=now;
    const ratio=Math.min(devicePixelRatio,2);
    if(canvas.width!==Math.floor(W*ratio)||canvas.height!==Math.floor(H*ratio)){
      renderer.setPixelRatio(ratio);renderer.setSize(W,H,false);
    }
    draw(model,W,H,Math.min(W*.33,H*.39)*zoom,yaw,pitch);
    if(spin)refresh();
  }
  function play(on){
    spin=on;q('.spin').textContent=label(spin?'stop':'start');
    q('.spin').setAttribute('aria-pressed',String(spin));refresh();
  }
  function reset(){yaw=.33;pitch=.21;zoom=1;play(false)}
  function magnify(by){zoom=Math.min(2.8,Math.max(.65,zoom*by));refresh()}
  function rotate(dx,dy){yaw+=dx;pitch=Math.max(-1.56,Math.min(1.56,pitch+dy));play(false)}
  if(gl){
    renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
    draw=smsStudio(renderer);model=machine(id);
    new ResizeObserver(refresh).observe(zone);
    new IntersectionObserver(entries=>{inside=entries[0].isIntersecting;refresh()}).observe(zone);
    function resume(){cancelAnimationFrame(frame);frame=0;refresh()}
    document.addEventListener('visibilitychange',resume);addEventListener('pageshow',resume);
    canvas.onwebglcontextlost=e=>{e.preventDefault();fallback(true)};
    canvas.onwebglcontextrestored=()=>{draw=smsStudio(renderer);delete model.userData.light;fallback(false);resume()};
    canvas.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary)return;
      drag={x:e.clientX,y:e.clientY,moved:false,was:spin};
      canvas.setPointerCapture(e.pointerId);play(false);
    };
    canvas.onpointermove=e=>{
      if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
      const x=e.clientX-drag.x,y=e.clientY-drag.y;
      if(!drag.moved&&Math.hypot(x,y)<4)return;
      rotate(x*.012,y*.012);Object.assign(drag,{moved:true,x:e.clientX,y:e.clientY});
    };
    canvas.onpointerup=e=>{if(drag&&!drag.moved&&e.isPrimary)play(!drag.was);drag=null};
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
  q('.minus').onclick=()=>magnify(.83);q('.plus').onclick=()=>magnify(1.2);
  canvas.setAttribute('aria-label',name+' · '+label('gesture'));
  play(false);
  });
  const metals=[
    ['Demir|Iron|Железо',0x777f88,.54,.8,
      'Bağlantı plakaları ve taşıyıcı parçalar için malzeme sınıfını yük ve kullanım ortamına göre belirliyoruz. Nemli ortamlarda yüzey korumasını da değerlendiriyoruz.|For brackets and support parts, we select a grade based on load and service conditions. We also consider a protective finish for damp environments.|Для опор и креплений подбираем марку по нагрузке и условиям работы. Во влажной среде учитываем защиту поверхности.'],
    ['Paslanmaz çelik|Stainless steel|Нержавеющая сталь',0xc1c9d1,.235,.91,
      'Temizlik ve korozyon direncinin önemli olduğu parçalarda alaşım ve yüzey kalitesini birlikte ele alıyoruz. Flanş ve millerde geçme yüzeylerini teknik resme göre kontrol ediyoruz.|When corrosion resistance and cleaning matter, we consider alloy grade and surface finish together. We check mating surfaces on flanges and shafts against the drawing.|Для деталей, требующих стойкости к коррозии и частой очистки, учитываем марку сплава и качество поверхности. Посадки фланцев и валов сверяем с чертежом.'],
    ['Pirinç|Brass|Латунь',0xf2bd54,.29,.87,
      'Dişli bağlantılarda ve küçük torna parçalarında pirincin işlenebilirliğinden yararlanıyoruz. Diş ölçüsünü, iç çapı ve sızdırmazlık yüzeyini projeye göre belirliyoruz.|We use brass for threaded fittings and small turned components. Thread dimensions, bores and sealing faces depend on the project.|Используем латунь для резьбовых соединений и малых точёных деталей. Размер резьбы, отверстия и уплотнительные поверхности зависят от проекта.'],
    ['Alüminyum|Aluminium|Алюминий',0xc6d7e2,.36,.84,
      'Hafif gövdelerde, bağlantı plakalarında ve prototiplerde frezeleme ile cepler, kanallar ve delikler açıyoruz. İnce cidarlı bölgelerde bağlama noktalarını parçanın şekline göre seçiyoruz.|We mill pockets, slots and holes in lightweight housings, mounting plates and prototypes. We adapt the clamping points to the shape of thin walls.|Фрезеруем карманы, пазы и отверстия в лёгких корпусах, плитах и прототипах. Точки крепления выбираем с учётом тонких стенок.'],
    ['Bronz|Bronze|Бронза',0xce8746,.31,.84,
      'Kılavuz burçlarda ve kaymalı yataklarda iç çap ile mil arasındaki boşluğu dikkate alıyoruz. Bronz alaşımını seçerken yük, hareket ve yağlama koşullarını inceliyoruz.|For guide bushes and plain bearings, we check shaft clearance. Load, motion and lubrication conditions guide the choice of bronze alloy.|Для втулок и подшипников скольжения учитываем зазор между валом и отверстием. Выбор бронзы зависит от нагрузки, движения и смазки.']
  ];
  const buttons=metals.map(([name,,,,note],i)=>{
    const b=document.createElement('button');
    b.innerHTML='<i aria-hidden="true"></i><span>'+t(name)+'</span>';
    b.onclick=()=>{
      buttons.forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
      $('#metal-note').textContent=t(note);
    };
    $('#metals').append(b);
    return b;
  });
  buttons[0].click();
})();
