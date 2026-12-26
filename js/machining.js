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
    intro:'Bir parça seçin. Üç boyutlu modeli döndürün ve işlenen yüzeyleri teknik resimdeki ölçülerle karşılaştırın.|Choose a part. Rotate the model and compare the machined surfaces with the dimensions in the drawing.|Выберите деталь. Поверните модель и сравните обработанные поверхности с размерами на чертеже.',
    model:'Etkileşimli 3D model|Interactive 3D model|Интерактивная 3D-модель',
    drawing:'Teknik resim|Technical drawing|Чертёж',
    units:'Ölçüler mm cinsindedir|Dimensions in mm|Размеры в мм',
    sample:'Temsili çizim|Illustration|Условная схема',
    warning:'3D modeller, malzemeler, teknik resimler ve ölçüler temsilidir. Üretim için kullanılamaz.|Models, materials, drawings and dimensions are illustrative. Not for manufacturing.|Модели, материалы, чертежи и размеры условны. Не для производства.',
    gesture:'Sürükleyerek döndürün. Yakınlaştırmak için + tuşunu kullanın.|Drag to rotate. Use + to zoom in.|Перетащите для вращения. Нажмите + для увеличения.',
    fallback:'3D görüntü için WebGL 2 gerekir. Parçayı teknik resimden inceleyebilirsiniz.|3D requires WebGL 2. The drawing is still available.|Для 3D нужен WebGL 2. Чертёж доступен.',
    overview:'Tasarım ve imalat|Design and manufacture|Проектирование и производство',
    process:'Teknik resimden teslimata|From drawing to delivery|От чертежа до поставки',
    ask:'Projenizi konuşalım ↗|Discuss your project ↗|Обсудить проект ↗',
    plus:'Yakınlaştır|Zoom in|Увеличить',minus:'Uzaklaştır|Zoom out|Уменьшить',reset:'Görünümü sıfırla|Reset view|Сбросить вид',
    start:'Döndür|Rotate|Вращать',stop:'Durdur|Pause|Пауза',
    choose:'Örnek parçalar|Sample parts|Примеры деталей',details:'İşleme detayları|Machined features|Элементы детали'
  };
  const label=k=>t(words[k]);
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=label(el.dataset.t));
  document.title=label('title')+' | SMSMED Medikal';
  const steps=[
    ['Tasarım ve prototip|Design and prototyping|Проектирование и прототип',
     'İlk adımda parçanın nereye bağlanacağı, hangi yüzeylerin temas edeceği ve ölçülerde izin verilen sapmalar belirlenir. Prototip, seri üretimden önce montajı ve hareketli parçaların boşluklarını kontrol etmeyi sağlar.|The mounting points, contact faces and dimensional tolerances guide the design. A prototype lets the team check fit and clearance before production.|На первом этапе определяют точки крепления, контактные поверхности и допуски. На прототипе проверяют сборку и зазоры.'],
    ['CNC frezeleme ve tornalama|CNC milling and turning|Фрезерование и точение',
     'Frezelemede dönen kesici düz yüzeyler, kanallar ve cepler açar. Tornalamada iş parçası döner. Burç gibi silindirik parçaların iç ve dış çapları bu yöntemle işlenir. Takım yolu, malzemeye ve istenen yüzey kalitesine göre hazırlanır.|A rotating milling tool cuts faces, grooves and pockets. In turning, the workpiece rotates to machine inner and outer diameters. Material and finish guide the toolpath.|Вращающаяся фреза формирует плоскости, канавки и карманы. При точении вращается сама заготовка. Траектория зависит от материала и качества поверхности.'],
    ['Kalıp ve fikstür|Moulds and fixtures|Формы и оснастка',
     'Fikstür, işleme ve ölçüm boyunca parçayı aynı referanslardan tutar. Kalıp tasarımında burç, maça ve değiştirilebilir parçaların uyumu dijital modelde incelenir. Böylece olası çakışmalar imalattan önce görülebilir.|Fixtures locate a part against repeatable datums during machining and inspection. Checking guides, cores and inserts in a digital mould helps catch interference early.|Оснастка фиксирует деталь по единым базам при обработке и измерении. Цифровая модель позволяет проверить взаимное положение втулок, стержней и вставок формы.'],
    ['3D ölçüm ve kalite kontrol|3D measurement and inspection|3D-измерения и контроль',
     'Deliklerin konumu, yüzeylerin düzlüğü ve eksenler arası mesafe teknik resimle karşılaştırılır. Koordinat ölçüm cihazı (CMM) ile alınan sonuçlar, nominal değerler ve izin verilen toleranslarla birlikte raporlanabilir.|Hole locations, flatness and centre distances are checked against the drawing. A coordinate measuring machine (CMM) can report measured values alongside nominal sizes and tolerances.|Положение отверстий, плоскостность и межосевые расстояния сверяют с чертежом. Результаты КИМ можно сопоставить с номинальными размерами и допусками в отчёте.'],
    ['Montaj ve teslimat|Assembly and delivery|Сборка и поставка',
     'Birbirine geçen parçalar alt montajda denenir. Bağlantı yüzeyleri, delik hizaları ve hareket açıklıkları kontrol edilir. Teslimat planı parça adedine, ölçüm raporlarına ve ambalaj gereksinimlerine göre hazırlanır.|A trial assembly checks contact faces, hole alignment and running clearances. Quantity, inspection records and packing requirements inform the delivery plan.|При пробной сборке проверяют сопряжения, соосность отверстий и зазоры. План поставки учитывает количество, протоколы контроля и упаковку.']
  ];
  $('#steps').innerHTML=steps.map(([name,body],i)=>'<details '+(i===0?'open':'')+'><summary><span>0'+(i+1)+'</span>'+t(name)+'</summary><p>'+t(body)+'</p></details>').join('');
  const parts=[
    {name:'Bağlantı plakası|Mounting plate|Монтажная плита',metal:'Alüminyum|Aluminium|Алюминий',width:120,depth:86,height:24,features:[
      ['Dairesel kanal|Circular groove|Канавка','Ø64 / Ø44',[0,12,32],
       'Freze, iki çap arasında 10 mm genişliğinde ve 8 mm derinliğinde bir kanal açar. Ortadaki yüzey üst kotta kalır.|Milling leaves a 10 mm wide, 8 mm deep annular groove around a raised centre.|Фреза выбирает кольцевую канавку шириной 10 мм и глубиной 8 мм вокруг выступа.'],
      ['Bağlantı delikleri|Mounting holes|Отверстия','4 × Ø12',[45,12,29],
       'Dört delik plaka boyunca açıktır. Delik merkezleri yatayda 90 mm, düşeyde 58 mm aralıklıdır.|The four through holes are spaced 90 mm by 58 mm between centres.|Четыре сквозных отверстия образуют прямоугольник 90 × 58 мм по центрам.'],
      ['Köşe pahı|Corner chamfer|Фаска','6 × 45°',[-57,12,40],
       'Her köşeden iki yönde 6 mm alınır. Oluşan eğimli yüzey, komşu parçalar için köşede boşluk bırakır.|Removing 6 mm along both edges provides corner clearance for adjacent parts.|По обеим сторонам угла снимают по 6 мм, оставляя место для соседней детали.']
    ]},
    {name:'Merkezleme flanşı|Locating flange|Центрирующий фланец',metal:'Paslanmaz çelik|Stainless steel|Нержавеющая сталь',width:100,depth:100,height:24,features:[
      ['Merkez deliği|Central bore|Центральное отверстие','Ø28',[0,12,14],
       'Merkez deliği, flanşın iki yüzü boyunca devam eder. İç çap ile dış göbeğin ortak eksende olması montajı belirler.|The bore runs through the flange. Its alignment with the hub locates the assembly.|Сквозное отверстие и ступица имеют общую ось для центрирования при сборке.'],
      ['Cıvata dairesi|Bolt circle|Окружность отверстий','6 × Ø9',[39,0,0],
       'Altı delik, 78 mm çaplı bölüm dairesi üzerinde 60° aralıklarla yer alır.|Six holes are equally spaced at 60° on a 78 mm pitch circle.|Шесть отверстий расположены через 60° на окружности диаметром 78 мм.'],
      ['Merkezleme yüzeyi|Locating face|Посадочная поверхность','Ø50',[25,8,0],
       'Flanşın üstündeki 12 mm yüksekliğindeki kademe, karşı parçanın yuvasına oturur.|The 12 mm high hub fits the matching recess in the mating part.|Выступ высотой 12 мм входит в гнездо ответной детали.']
    ]},
    {name:'Kılavuz burç|Guide bush|Направляющая втулка',metal:'Bronz|Bronze|Бронза',width:70,depth:70,height:60,features:[
      ['Kılavuz deliği|Guide bore|Направляющее отверстие','Ø30',[0,30,15],
       'Boydan boya işlenen silindirik delik hareketli mili yönlendirir. İç çap, mil ile arasındaki çalışma boşluğunu belirler.|The through bore guides a moving shaft. Its diameter determines running clearance.|Сквозное отверстие направляет вал. Внутренний диаметр определяет рабочий зазор.'],
      ['Dış gövde|Outer body|Корпус','Ø50',[0,-6,25],
       'Gövde 50 mm boyunca aynı dış çapta tornalanır. Bu yüzey burcun yuva içindeki konumunu belirler.|The outer diameter is turned over a length of 50 mm to locate the bush in its housing.|Наружный диаметр точат на длине 50 мм для установки в корпусе.'],
      ['Dayama omzu|Stop shoulder|Буртик','Ø70',[33,25,9],
       '10 mm kalınlığındaki omuz, burç yuvasına oturduğunda eksen boyunca ilerlemeyi sınırlar.|The 10 mm collar limits axial travel when the bush seats in its housing.|Буртик толщиной 10 мм ограничивает осевое перемещение втулки.']
    ]}
  ];
  function geometry(id){
    const T=THREE,group=new T.Group();
    const metal=new T.MeshStandardMaterial({
      color:[0xc1cfdb,0xc1c9d1,0xd39857][id],roughness:[.36,.235,.29][id],metalness:.86
    });
    const mount=g=>{
      const mesh=new T.Mesh(g,metal);
      mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);
    };
    const disc=(x,z,r,hole=true)=>{
      const p=hole?new T.Path():new T.Shape();
      p.absarc(x,-z,r,0,Math.PI*2,hole);return p;
    };
    function extrude(s,y,h){
      const bevel=id===0?0:.24;
      mount(new T.ExtrudeGeometry(s,{depth:h-2*bevel,curveSegments:72,bevelEnabled:bevel>0,bevelSegments:4,bevelThickness:bevel,bevelSize:bevel})
        .rotateX(-Math.PI/2).translate(0,y+bevel,0));
    }
    if(id===0){
      function slab(y,h,channel){
        const outline=[[-54,-43],[54,-43],[60,-37],[60,37],[54,43],[-54,43],[-60,37],[-60,-37]];
        const face=new T.Shape(outline.map(p=>new T.Vector2(...p)));
        for(const x of [-45,45])for(const z of [-29,29])face.holes.push(disc(x,z,6));
        if(channel)face.holes.push(disc(0,0,32));
        extrude(face,y,h);
      }
      slab(-12,16,false);slab(4,8,true);extrude(disc(0,0,22,false),4,8);
    }else if(id===1){
      const face=disc(0,0,50,false);
      face.holes.push(disc(0,0,14));
      for(let n=0;n<6;n++)face.holes.push(disc(39*Math.cos(n*Math.PI/3),39*Math.sin(n*Math.PI/3),4.5));
      extrude(face,-12,12);
      const boss=disc(0,0,25,false);boss.holes.push(disc(0,0,14));extrude(boss,0,12);
    }else{
      const profile=[[15,-29.4],[15.6,-30],[24.4,-30],[25,-29.4],[25,20],[34.4,20],[35,20.6],[35,29.4],[34.4,30],[15.6,30],[15,29.4],[15,-29.4]];
      mount(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),160));
    }
    group.scale.setScalar(2/parts[id].width);
    group.userData.heading=0;
    return group;
  }

  // The plan and longitudinal section are separate vector views, not screenshots.
  function drawing(id){
    const part=parts[id],scale=[1.77,1.97,2.55][id],h=part.depth*scale/2,w=part.width*scale/2;
    const D=(x1,y1,x2,y2,txt,vertical=false)=>{
      const path=vertical?'M'+(x1-8)+' '+y1+'h16 M'+(x2-8)+' '+y2+'h16':'M'+x1+' '+(y1-8)+'v16 M'+x2+' '+(y2-8)+'v16';
      return '<path class="thin" d="'+path+'"/><path class="dim" d="M'+x1+' '+y1+'L'+x2+' '+y2+'"/><text text-anchor="middle" transform="translate('+((x1+x2)/2)+' '+((y1+y2)/2)+') rotate('+(vertical?-90:0)+')" y="-6">'+txt+'</text>';
    };
    const ring=(r,x=0,y=0,c='')=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
    let plan='',section='',dim='',marks=[];
    if(!id){
      plan='<path d="M-54-43H54L60-37V37L54 43H-54L-60 37V-37Z"/>'+ring(32)+ring(22);
      for(const x of [-45,45])for(const y of [-29,29])plan+=ring(6,x,y)+'<path class="axis" d="M'+(x-9)+' '+y+'h18M'+x+' '+(y-9)+'v18"/>';
      section='<path class="cut" d="M-60-12H-32V-4H-22V-12H22V-4H32V-12H60V12H-60Z"/>';
      dim=D(141-w,37,141+w,37,'120')+D(15,144-h,15,144+h,'86',true);
      marks=[['M170 106L212 58H282','Ø64 / Ø44',217,50],['M231 195L254 233H304','4 × Ø12',257,226],['M40 215L65 255H107','6 × 45°',68,248]];
    }else if(id===1){
      plan=ring(50)+ring(25)+ring(14)+ring(39,0,0,'axis');
      for(let i=0;i<6;i++)plan+=ring(4.5,39*Math.cos(i*Math.PI/3),39*Math.sin(i*Math.PI/3));
      section='<g class="cut"><path d="M-50 0H-43.5V12H-50Z M-34.5 0H-25V-12H-14V12H-34.5Z"/><path d="M50 0H43.5V12H50Z M34.5 0H25V-12H14V12H34.5Z"/></g>';
      dim=D(141-w,30,141+w,30,'Ø100');
      marks=[['M141 117L189 66H242','Ø28',204,59],['M218 144L250 109H297','6 × Ø9',249,102],['M172 183L219 244H264','Ø50',226,236]];
    }else{
      plan=ring(35)+ring(25,0,0,'hiddenEdge')+ring(15);
      section='<path class="cut" d="M-35-30H-15V30H-25V-20H-35Z M35-30H15V30H25V-20H35Z"/>';
      dim=D(141-w,33,141+w,33,'Ø70');
      marks=[['M167 116L204 73H256','Ø30',216,66],['M188 187L216 239H266','Ø50',225,232],['M55 167L34 194V222','Ø70',20,238]];
    }
    const y=144+part.height*scale/2;
    dim+=D(504,288-y,504,y,''+part.height,true);
    const line='<path class="axis" d="M-'+(part.width/2+6)+' 0H'+(part.width/2+6)+'M0-'+(part.depth/2+6)+'V'+(part.depth/2+6)+'"/>';
    const guide=id===0?'Ø44':'Ø50';
    dim+=D(374-(id===0?22:25)*scale,259,374+(id===0?22:25)*scale,259,guide);
    return `<svg viewBox="0 0 520 314" role="img" aria-label="${t(part.name)} · ${label('drawing')}">
      <defs>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V6" class="thin"/></pattern>
        <marker id="dimArrow" orient="auto-start-reverse" markerWidth="9" markerHeight="7" refX="7" refY="3.5"><path d="M0 0L8 3.5L0 7Z" fill="#8ce9ff" stroke="none"/></marker>
      </defs>
      <g transform="translate(141 144) scale(${scale})">${plan}${line}</g>
      <g transform="translate(374 144) scale(${scale})">${section}<path class="axis" d="M0-45V45"/></g>
      <g class="measures">${dim}
      ${marks.map(([d,n,x,y],i)=>'<g class="key" data-key="'+i+'"><path marker-start="url(#dimArrow)" d="'+d+'"/><text x="'+x+'" y="'+y+'">'+n+'</text></g>').join('')}</g>
      <g class="viewNames" text-anchor="middle"><text x="141" y="297">${t('ÜST GÖRÜNÜŞ|PLAN|ВИД СВЕРХУ')}</text><text x="374" y="297">${t('MERKEZ KESİTİ|CENTRE SECTION|РАЗРЕЗ')}</text></g>
    </svg>`;
  }
  const canvas=$('#area canvas'),T=window.THREE,zone=$('#area');
  const gl=T&&canvas.getContext('webgl2',{antialias:true,alpha:true});
  let renderer,draw,model,spin=!still,feature=0,id=0,yaw=.56,pitch=.59,zoom=1,frame,last=0,inside=true,drag;
  const models=[];
  function fallback(unavailable){
    $('#fallback').hidden=!unavailable;
    canvas.hidden=unavailable;
    $('.tools').hidden=unavailable;$('.model small').hidden=unavailable;
    if(unavailable)$('#pin').hidden=true;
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
    const pixels=Math.min(W*.34,H*(id===0?.39:id===1?.41:.334))*zoom;
    const camera=draw(model,W,H,pixels,yaw,pitch);
    const point=new T.Vector3(...parts[id].features[feature][2]).multiplyScalar(2/parts[id].width).project(camera);
    const dot=$('#pin');
    dot.hidden=Math.abs(point.x)>.95||Math.abs(point.y)>.94;
    dot.style.left=(point.x+1)*50+'%';dot.style.top=(1-point.y)*50+'%';
    if(spin)refresh();
  }
  function play(on){
    spin=on;$('#spin').textContent=label(spin?'stop':'start');
    $('#spin').setAttribute('aria-pressed',String(spin));refresh();
  }
  function reset(){yaw=.56;pitch=.59;zoom=1;play(false)}
  function magnify(by){zoom=Math.min(2.8,Math.max(.65,zoom*by));refresh()}
  function rotate(dx,dy){yaw+=dx;pitch=Math.max(-1.56,Math.min(1.56,pitch+dy));play(false)}
  if(gl){
    renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
    draw=smsStudio(renderer);
    new ResizeObserver(refresh).observe(zone);
    new IntersectionObserver(entries=>{inside=entries[0].isIntersecting;refresh()}).observe(zone);
    function resume(){cancelAnimationFrame(frame);frame=0;refresh()}
    document.addEventListener('visibilitychange',resume);addEventListener('pageshow',resume);
    canvas.onwebglcontextlost=e=>{e.preventDefault();fallback(true)};
    canvas.onwebglcontextrestored=()=>{draw=smsStudio(renderer);for(const m of models)if(m)delete m.userData.light;fallback(false);resume()};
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
    const b=$('#'+key);b.title=label(key);b.setAttribute('aria-label',b.title);
  }
  $('#spin').onclick=()=>play(!spin);$('#reset').onclick=reset;
  $('#minus').onclick=()=>magnify(.83);$('#plus').onclick=()=>magnify(1.2);
  function mark(i){
    feature=i;
    [...$('#features').children].forEach((btn,k)=>btn.setAttribute('aria-pressed',String(k===i)));
    document.querySelectorAll('#blueprint .key').forEach((g,k)=>g.classList.toggle('marked',i===k));
    $('#description').textContent=t(parts[id].features[i][3]);refresh();
  }
  function select(n){
    id=n;
    const p=parts[n];
    if(renderer)model=models[n]??=geometry(n);
    [...$('#parts').children].forEach((el,k)=>el.setAttribute('aria-pressed',String(k===n)));
    $('#partName').textContent=t(p.name);
    $('#material').textContent=t(p.metal)+'  /  '+(id?'Ø'+p.width:p.width+' × '+p.depth)+' × '+p.height+' mm';
    $('#drawingNo').textContent='CNC — 0'+(n+1);
    $('#blueprint').innerHTML=drawing(n);
    canvas.setAttribute('aria-label',t(p.name)+' · '+label('gesture'));
    $('#features').replaceChildren(...p.features.map(([name,value],i)=>{
      const b=document.createElement('button');b.innerHTML=t(name)+' <b>'+value+'</b>';b.onclick=()=>mark(i);return b;
    }));
    const resume=spin;reset();mark(0);play(resume);
  }
  $('#parts').setAttribute('aria-label',label('choose'));$('#features').setAttribute('aria-label',label('details'));
  parts.forEach((p,i)=>{
    const b=document.createElement('button');
    b.innerHTML='<span>0'+(i+1)+'</span>'+t(p.name);b.onclick=()=>select(i);$('#parts').append(b);
  });
  select(0);
})();
