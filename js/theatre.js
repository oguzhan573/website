(()=>{
 const strings=`powerOn|Açık|On|Вкл.|开启|تشغيل|Marche|Ein|Encendido
powerOff|Kapalı|Off|Выкл.|关闭|إيقاف|Arrêt|Aus|Apagado
room|Sanal ameliyathane|Virtual operating room|Виртуальная операционная|虚拟手术室|غرفة العمليات الافتراضية|Bloc opératoire virtuel|Virtueller OP|Quirófano virtual
tryRoom|Sanal ameliyathanede dene|Try in the virtual OR|Попробовать в виртуальной операционной|在虚拟手术室中体验|جرّب في غرفة العمليات الافتراضية|Essayer au bloc virtuel|Im virtuellen OP testen|Probar en el quirófano virtual
remote|Kontroller|Controls|Управление|控制|عناصر التحكم|Commandes|Steuerung|Controles
home|Genel görünüm|Overview|Общий вид|全景|نظرة عامة|Vue générale|Übersicht|Vista general
overviewHint|Genel görünüme dönmek için “{room}” sekmesine dokunun.|Tap “{room}” to return to the overview.|Нажмите «{room}», чтобы вернуться к общему виду.|点按“{room}”返回全景。|اضغط على «{room}» للعودة إلى العرض العام.|Touchez « {room} » pour revenir à la vue générale.|Tippen Sie auf „{room}“, um zur Übersicht zurückzukehren.|Toque «{room}» para volver a la vista general.
table|Masa|Table|Стол|手术台|الطاولة|Table|Tisch|Mesa
gas|Anestezi cihazı|Anaesthesia machine|Наркозный аппарат|麻醉机|جهاز التخدير|Appareil d’anesthésie|Narkosegerät|Máquina de anestesia
light|Lamba|Light|Лампа|手术灯|المصباح|Éclairage|Leuchte|Lámpara
reset|Sıfırla|Reset|Сброс|复位|إعادة ضبط|Réinitialiser|Zurücksetzen|Restablecer
arms|Kol destekleri|Arm supports|Подлокотники|手臂支架|مساند الذراعين|Appuis-bras|Armstützen|Apoyabrazos
iv|Serum askısı|IV pole|Инфузионная стойка|输液架|حامل المحاليل|Porte-sérum|Infusionsständer|Portasueros
arch|Anestezi paravanı|Anaesthesia screen frame|Анестезиологическая ширма|麻醉屏架|إطار ستارة التخدير|Arceau d’anesthésie|Narkosebügel|Arco de anestesia
grips|El tutacakları|Hand grips|Рукоятки|把手|مقابض اليد|Poignées|Handgriffe|Asideros
knees|Diz destekleri|Knee supports|Опоры для коленей|膝托|مساند الركبتين|Appuis-genoux|Kniestützen|Apoyos de rodilla
side|Yan destekler|Side supports|Боковые опоры|侧支架|دعامات جانبية|Appuis latéraux|Seitenstützen|Soportes laterales
move|Döndürmek için sürükleyin|Drag to rotate|Перетащите для поворота|拖动旋转|اسحب للتدوير|Faites glisser pour pivoter|Zum Drehen ziehen|Arrastra para girar
hold|Hareket için tuşu basılı tutun|Hold a key to move|Удерживайте кнопку для движения|按住按键移动|اضغط باستمرار للتحريك|Maintenez une touche pour déplacer|Zum Bewegen Taste gedrückt halten|Mantén pulsado para mover
closer|Yakınlaştır|Zoom in|Приблизить|放大|تكبير|Zoom avant|Vergrößern|Acercar
farther|Uzaklaştır|Zoom out|Отдалить|缩小|تصغير|Zoom arrière|Verkleinern|Alejar
playback|Animasyon hızı|Playback speed|Скорость анимации|演示速度|سرعة العرض|Vitesse d’animation|Abspieltempo|Velocidad de animación
direction|Kol açısı|Arm angle|Угол поворота|悬臂角度|زاوية الذراع|Angle du bras|Armwinkel|Ángulo del brazo
unavailable|3D görünüm için WebGL 2 gerekiyor.|WebGL 2 is required for 3D.|Требуется WebGL 2.|需要 WebGL 2。|يلزم WebGL 2.|WebGL 2 est requis.|WebGL 2 erforderlich.|Se requiere WebGL 2.`;
 const words=Object.fromEntries(strings.split('\n').map(row=>{const [name,...a]=row.split('|');return [name,a]}));
 const t=k=>words[k]?smsLocale.pick(words[k]):smsText(k==='lift'?'upDown':k);
 const paths={
   manualLegs:'M3 4h7v13H3zM14 4h7v16h-7zM3 8h7m4 0h7',
   switch:'M12 2v10M6.4 5.6a9 9 0 1 0 11.2 0',
   room:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10',
   remote:'M6 3h12v18H6zM10 7h4m-4 4h.1m3.9 0h.1M10 15h.1m3.9 0h.1',
   reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
   lift:'M2 10h20M12 6V2M9 5l3-3 3 3m-3 9v8m-3-3 3 3 3-3',
   back:'M2 4l7 12h13M3 16h2m-2-4h1',
   trend:'M2 7l20 9M8 19l4-7 4 7Z',
   slide:'M2 7h20M6 12l-4 4 4 4M2 16h20m-4-4 4 4-4 4',
   lateral:'M3 9l16-5 2 5-16 5ZM6 18q6 5 12-1m-4-1 4 1-1 4'
 };
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
 const modes=['room','remote','manualLegs'];
 const sides=['footLeft','footRight'];
 const modeButton=(key,i,label=key,symbol=key)=>'<button type="button" data-or-mode="'+key+'" data-model="'+i+'">'+icon(symbol)+'<span>'+t(label)+'</span></button>';
 function links(host,i){
   const entry=document.createElement('div');entry.className='or-links';
   entry.innerHTML=modeButton('remote',i,'tryRoom','room');
   host.append(entry);
 }
 const clip=(x,a,b)=>Math.max(a,Math.min(x,b));
 const neutral=()=>({lift:0,back:0,trend:0,slide:0,lateral:0});
 const kitKeys=['arms','iv','arch','grips','knees','side'];
 const setupAxes=Object.keys(neutral());
 function parseSetup(value){
   if(!/^(?:v1(?:\.-?\d{1,4}){11}|v2(?:\.-?\d{1,4}){13}|v3(?:\.-?\d{1,4}){15})$/.test(value))return null;
   const [table,gas,light,kit,power,level,...values]=value.split('.').slice(1).map(Number);
   const axes=values.slice(0,5),[speed=100,angle=99]=values.slice(5);
   if(speed<0||speed>150||(angle!==99&&Math.abs(angle)>35))return null;
   if(table<0||table>3||gas<4||gas>7||light<8||light>12||kit<0||kit>(table?15:63)||(kit&9)===9||
     power<0||power>1||level<0||level>100||axes[0]<0||axes.some(x=>Math.abs(x)>1000))return null;
   const feet=values.slice(7);
   if(feet.some((v,j)=>{const [lo,hi]=smsFootLimits(table,sides[j]);return v<lo||v>hi}))return null;
   if(table===3)axes[setupAxes.indexOf('slide')]=0;
   return {table,gas,light,kit,power,level,axes,speed,arm:angle===99?null:angle,feet};
 }
 function open(i,mode,setup=null){
   if(!modes.includes(mode)||document.querySelector('#theatre'))return;
   const dlg=document.createElement('dialog');
   let device=i<4?'table':i<8?'gas':'light';
   const selected={table:setup?.table??0,gas:setup?.gas??5,light:setup?.light??8,[device]:i};
   const plan={gas:[-1.65,-.69,.37],lamp:[1.05,-1.14],home:[0,1.43,0,.19,.12,4.57]};
   i=selected.table;
   const modelName=id=>smsLocale.pick(items[id].name);
   let name=modelName(i);
   const choices={table:[0,1,2,3],gas:[4,5,6,7],light:[8,9,10,11,12]};
   const tours=['home','table','gas','light'].map(key=>{
     const camera='<button type="button" data-focus="'+key+'">'+t(key)+'</button>';
     if(key==='home')return camera;
     return '<div class="or-choice">'+camera+'<select disabled data-device="'+key+'" aria-label="'+t(key)+'">'+choices[key].map(id=>
       '<option value="'+id+'"'+(selected[key]===id?' selected':'')+'>'+modelName(id)+'</option>').join('')+'</select></div>';
   }).join('');
   dlg.id='theatre';dlg.setAttribute('aria-label',t('room'));
   const close=smsText('close');
   dlg.innerHTML='<div class="or-top"><strong>SMSMED</strong><span>'+name+'</span><button type="button" class="or-close" aria-label="'+close+'">×</button></div>'+
     '<div class="or-view"><button class="or-pin" type="button" hidden aria-label="'+t('remote')+'">'+icon('remote')+'</button><canvas tabindex="0" aria-label="'+t('move')+'"></canvas><div class="or-zoom"><button aria-label="'+t('closer')+'">+</button><button aria-label="'+t('farther')+'">−</button><button aria-label="'+t('reset')+'">'+icon('reset')+'</button></div><div class="or-loading"><span>SMSMED</span></div></div>'+
     '<nav class="or-tabs">'+modes.map(k=>modeButton(k,i)).join('')+'</nav>'+
     '<div class="or-panel"><div data-page="room"><p>'+t('move')+'</p><div class="or-tours">'+tours+'</div><div class="or-devices"><button type="button" class="or-gas" aria-pressed="true"><i></i>'+t('gas')+'<span>'+t('powerOn')+'</span></button><label>'+t('power')+'<output>88%</output><input dir="ltr" aria-label="'+t('power')+'" type="range" min="0" max="100" value="88"></label></div></div>'+
     '<div data-page="remote" data-for="table"><p>'+t('hold')+'</p><div class="or-holder"><div class="or-handset" dir="ltr"></div></div><output class="or-readout" aria-live="polite">'+name+'</output></div>'+
     '</div>';
   const desk=smsDesk;
   const footControl=side=>'<label class="or-leg"><span>'+t(side)+'</span><span class="or-slide" dir="ltr"><b aria-hidden="true">↓</b><input type="range" data-foot="'+side+'" aria-label="'+t(side)+'" value="0"><b aria-hidden="true">↑</b></span></label>';
   dlg.querySelector('.or-panel').insertAdjacentHTML('beforeend',
     '<div data-page="manualLegs" hidden><div class="or-adjust">'+sides.map(footControl).join('')+
     '</div><button type="button" class="or-restore or-leg-reset">'+icon('reset')+t('reset')+'</button></div>');
   // Each panel uses the same device state as the complete operating room.
   const range=(key,label,min,max,unit)=>'<label class="or-range"><span>'+t(label)+'</span><output></output><input dir="ltr" type="range" min="'+min+'" max="'+max+'" data-setting="'+key+'" data-unit="'+unit+'" aria-label="'+t(label)+'"></label>';
   const hint=document.createElement('button');
   hint.type='button';hint.className='or-guide';hint.setAttribute('aria-live','polite');
   hint.onclick=()=>{if(active!=='home')page('remote')};
   dlg.querySelector('.or-view').append(hint);
   const overview=dlg.querySelector('.or-tabs [data-or-mode="room"]');
   const back=document.createElement('button');
   back.type='button';back.className='or-return';back.hidden=true;
   back.setAttribute('aria-live','polite');
   back.textContent=t('overviewHint').replace('{room}',t('room'));
   back.onclick=()=>{
     page('room');
     overview.focus({preventScroll:true});
   };
   dlg.querySelector('.or-view').append(back);
   const devicePanel=(type,key)=>{
     const power='<button type="button" class="or-switch" data-power="'+type+'">'+icon('switch')+t(type)+'<span></span></button>';
     const settings=type==='gas'?range('speed','playback',0,150,'%'):range('level','power',0,100,'%')+range('arm','direction',-35,35,'°');
     const controls='<div class="or-adjust">'+power+settings+'</div>';
     const body=
       '<p class="or-tip">'+desk.t(type==='gas'?'adjustGas':'adjustLight')+'</p>'+controls+'<div class="or-inspect" aria-label="'+desk.t('closeUp')+'"></div>';
     return '<div data-page="'+key+'" data-for="'+type+'">'+body+'<button type="button" class="or-restore" data-default="'+type+'">'+icon('reset')+t('reset')+'</button></div>';
   };
   for(const type of ['gas','light']){
     dlg.querySelector('.or-panel').insertAdjacentHTML('beforeend',devicePanel(type,'remote'));
   }
   dlg.querySelector('[data-page="room"]').insertAdjacentHTML('beforeend','<div class="or-send"><a target="_blank" rel="noopener">'+desk.t('package')+' ↗</a><button disabled type="button">'+desk.t('share')+'</button></div>');
   document.body.append(dlg);
   const $=s=>dlg.querySelector(s),all=s=>[...dlg.querySelectorAll(s)];
   const canvas=$('canvas'),load=$('.or-loading'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   let resizeRoom=false,lastBeat=0,gasOn=setup?!!setup.power:true,intensity=(setup?.level??88)/100,sourcePoint;
   let speed=setup?.speed??100,arm=setup?.arm??null,lastLevel=intensity||.88;
   let alive=true,frame=0,render,dispose=()=>{},pressed,clock=0,prev=0,dragTime=0,active='home';
   let gasTime=0;
   const pose=neutral(),drive=smsTableDrive(pose);
   // The handset only adjusts the motorised axes, including when resetting.
   const feet={footLeft:0,footRight:0};
   function setFeet(values=[]){
     sides.forEach((side,j)=>{
       const input=$('[data-foot="'+side+'"]');
       const [min,max]=smsFootLimits(i,side);
       input.min=min;input.max=max;input.value=values[j]??0;
       feet[side]=input.valueAsNumber/100;
     });
   }
   for(const input of all('[data-foot]'))input.oninput=()=>{
     feet[input.dataset.foot]=input.valueAsNumber/100;
     quotation();dirty();
   };
   $('.or-leg-reset').onclick=()=>{setFeet();quotation();dirty()};
   const stop=()=>{
     if(!pressed)return;
     drive.stop(performance.now());pressed.classList.remove('down');
     pressed=null;quotation();dirty();
   };
   const dirty=()=>{if(alive&&render&&!frame&&!document.hidden)frame=requestAnimationFrame(tick)};
   function visibility(){stop();prev=lastBeat=0;dirty()}
   function clean(){
     if(!alive)return;
     alive=false;cancelAnimationFrame(frame);stop();resize.disconnect();
     removeEventListener('blur',stop);removeEventListener('pagehide',exit);removeEventListener('motionchange',dirty);
     document.removeEventListener('visibilitychange',visibility);
     dispose();dlg.remove();dispatchEvent(new Event('motionchange'));
   }
   function exit(){dlg.close();clean()}
   const resize=new ResizeObserver(dirty);
   const leave=()=>smsPassage.swap(exit);
   dlg.onclose=clean;$('.or-close').onclick=leave;
   dlg.oncancel=e=>{e.preventDefault();leave()};
   addEventListener('blur',stop);addEventListener('pagehide',exit);addEventListener('motionchange',dirty);
   document.addEventListener('visibilitychange',visibility);
   resize.observe(canvas);
   let view,target,hardware;
   let inspect,detailIndex=-1;
   const focus=(key,part=-1)=>{
     active=key;detailIndex=part;
     back.hidden=key==='home';
     overview.classList.toggle('or-overview-target',!back.hidden);
     const [gx,gz,turn]=plan.gas;
     hint.hidden=mode!=='room';
     hint.disabled=key==='home';
     hint.textContent=desk.t(({home:'chooseDevice',gas:'moveGas',light:'moveLight',table:'moveTable'})[key]);
     if(key!=='home')device=key;
     $('.or-tabs [data-or-mode="manualLegs"]').hidden=key!=='home'&&key!=='table';
     for(const b of all('[data-part]'))b.setAttribute('aria-pressed',+b.dataset.part===part);
     target={
       home:plan.home.slice(),
       table:[0,.7,0,.52,.3,2.96],
       gas:[gx,.89,gz,turn,.075,2.55],
       light:[.08,2.54,-.76,-.32,-.33,2.66]
     }[key];
     if(key==='table'&&i===3)target[1]=.79;
     if(mode==='manualLegs')target=i===2?[.91,.58,0,1.12,.34,1.98]:[i===3?.47:.56,.56,0,1.39,.53,2.06];
     if(key==='light'&&[9,11].includes(selected.light))target=[plan.lamp[0],1.08,plan.lamp[1],.1,.08,2.88];
     if(key==='gas'&&selected.gas===7)target=[gx,1.19,gz,turn,.09,1.66];
     if(mode!=='room'&&key!=='table'&&inspect)target=inspect(key,part);
     if(!view||reduced)view=target.slice();
     all('[data-focus]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.focus===key));
     dirty();
   };
   function page(key){
     if(key==='manualLegs')device='table';
     mode=key;stop();dlg.dataset.mode=key;
     dlg.dataset.device=device;
     $('.or-top span').textContent=key==='room'?t('room'):modelName(selected[device]);
     all('[data-page]').forEach(p=>p.hidden=p.dataset.page!==key||!!p.dataset.for&&p.dataset.for!==device);
     $('.or-panel').scrollTop=0;
     all('[data-or-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.orMode===key));
     focus(key==='room'?'home':device);
     if(key==='remote'&&device==='table'&&sourcePoint&&!reduced){
       const el=$('.or-holder'),r=el.getBoundingClientRect(),s=canvas.getBoundingClientRect();
       const dx=s.left+sourcePoint.x-r.left-r.width/2,dy=s.top+sourcePoint.y-r.top-r.height/2;
       el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.08)',opacity:.35},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.78,.25,1)'});
     }
   }
   page(mode);dlg.showModal();
   $('.or-pin').onclick=()=>{device='table';page('remote')};
   all('[data-or-mode]').forEach(b=>b.onclick=()=>page(b.dataset.orMode));
   all('[data-focus]').forEach(b=>b.onclick=()=>focus(b.dataset.focus));
   function settings(){
     for(const type of ['gas','light']){
       const on=type==='gas'?gasOn:intensity>0;
       for(const b of all('[data-power="'+type+'"]'+(type==='gas'?',.or-gas':''))){
         b.setAttribute('aria-pressed',on);
         b.querySelector('span').textContent=t(on?'powerOn':'powerOff');
       }
     }
     for(const input of all('[data-setting],.or-devices input')){
       const k=input.dataset.setting;
       const value=k==='arm'?(arm??0):k==='speed'?speed:Math.round(intensity*100);
       input.value=value;
       input.parentElement.querySelector('output').value=value+(input.dataset.unit||'%');
     }
     quotation();dirty();
   }
   function partButtons(type){
     const host=$('[data-for="'+type+'"] .or-inspect');
     const names=smsPartNames(selected[type],smsLocale.current());
     host.replaceChildren();
     [t('home'),...names].forEach((text,j)=>{
       const b=document.createElement('button');
       b.type='button';b.textContent=text;b.dataset.part=j-1;
       b.setAttribute('aria-pressed',!j);
       b.onclick=()=>focus(type,j-1);
       host.append(b);
     });
   }
   for(const type of ['gas','light'])partButtons(type);
   for(const b of all('[data-power],.or-gas'))b.onclick=()=>{
     const type=b.dataset.power||'gas';
     if(type==='gas'){
       gasOn=!gasOn;
       if(gasOn&&!speed)speed=100;
     }else intensity=intensity?0:lastLevel;
     if(mode==='room'&&active!==type)focus(type);
     settings();
   };
   for(const input of all('[data-setting],.or-devices input'))input.oninput=()=>{
     const value=+input.value;
     if(input.dataset.setting==='arm')arm=value;
     else if(input.dataset.setting==='speed'){
       speed=value;if(value)gasOn=true;
     }else{
       intensity=value/100;if(intensity)lastLevel=intensity;
       if(mode==='room'&&active!=='light')focus('light');
     }
     settings();
   };
   for(const b of all('[data-default]'))b.onclick=()=>{
     const type=b.dataset.default;
     if(type==='gas'){speed=100;gasTime=0;gasOn=true}
     else {arm=null;lastLevel=intensity=.88}
     focus(type);settings();
   };
   settings();
   function start(b){
     stop();pressed=b;drive.start(b.dataset.axis,Number(b.dataset.dir),performance.now());b.classList.add('down');
     $('.or-readout').textContent=b.getAttribute('aria-label');dirty();
   }
   function buildHandset(){
     const axes=['lift','back','trend','lateral',...(i===3?[]:['slide'])];
     const height=axes.length*48+128,boxH=height+40;
     const control=(k,d)=>'<button type="button" data-axis="'+k+'" data-dir="'+d+'" title="'+t(k)+'" aria-label="'+t(k)+(d>0?' +':' −')+'">'+icon(k)+'<b>'+(k==='slide'?(d<0?'←':'→'):d<0?'−':'+')+'</b></button>';
     const keys=axes.map((k,j)=>'<div class="or-key" style="top:'+(39+j*48)*100/boxH+'%">'+control(k,-1)+control(k,1)+'</div>').join('');
     $('.or-holder').style.setProperty('--len',boxH);
     $('.or-handset').innerHTML='<canvas aria-hidden="true"></canvas>'+keys+
       '<div class="or-key or-foot" style="top:'+(height-80)*100/boxH+'%"><button class="or-zero" aria-label="'+t('reset')+'" title="'+t('reset')+'">'+icon('reset')+'</button></div><img alt="" src="assets/brand.svg" style="top:'+(height-37)*100/boxH+'%">';
     for(const b of all('[data-axis]')){
       b.onpointerdown=e=>{
         if(!e.isPrimary||e.button!==0)return;
         b.setPointerCapture(e.pointerId);start(b);
       };
       const release=()=>{if(pressed===b)stop()};
       b.onlostpointercapture=b.onpointerup=b.onpointercancel=release;
       b.onkeydown=e=>{
         if(!['Enter',' '].includes(e.key))return;
         e.preventDefault();if(!e.repeat)start(b);
       };
       b.onkeyup=e=>{if(['Enter',' '].includes(e.key))release()};
       b.onblur=release;
       b.oncontextmenu=e=>e.preventDefault();
       b.onpointerenter=b.onfocus=()=>$('.or-readout').textContent=b.getAttribute('aria-label');
     }
     $('.or-zero').onclick=()=>{stop();Object.assign(pose,neutral());quotation();$('.or-readout').textContent=t('reset');dirty()};
     return {axes,boxH};
   }
   function configuration(){
     const kit=kitKeys.reduce((mask,k,n)=>hardware.options.get(k)?.enabled?mask|(1<<n):mask,0);
     const url=desk.url('index.html');
     const legs=sides.map(side=>Math.round(feet[side]*100));
     url.searchParams.set('setup',['v3',selected.table,selected.gas,selected.light,kit,+gasOn,Math.round(intensity*100),...setupAxes.map(k=>Math.round(pose[k]*1000)),speed,arm??99,...legs].join('.'));
     url.hash='ameliyathane';
     return url.href;
   }
   function quotation(){
     if(!hardware)return;
     const list=[...hardware.options].filter(([,v])=>v.enabled).map(([k])=>t(k));
     const href=desk.whatsapp([desk.t('quote'),...Object.values(selected).map(id=>'• '+modelName(id)),
       desk.t('accessories')+' — '+(list.join(', ')||desk.t('none')),configuration()]);
     $('.or-send a').href=href;
   }
   $('.or-send button').onclick=()=>desk.share(t('room'),configuration());
   const sync=()=>{quotation();dirty()};
   const pointers=new Map();
   function zoom(f){
     target[5]=clip(target[5]*f,mode!=='room'&&device!=='table'?.4:1.05,5.3);dirty();
   }
   const [add,subtract,home]=all('.or-zoom button');
   add.onclick=()=>zoom(.82);subtract.onclick=()=>zoom(1.22);home.onclick=()=>focus(active);
   canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(clip(e.deltaY*.0015,-.25,.25)))};
   canvas.onkeydown=e=>{
     if(['a','d','w','s'].includes(e.key.toLowerCase())){
       const key=e.key.toLowerCase(),az=target[3];
       const along=Number(key==='s')-Number(key==='w'),across=Number(key==='d')-Number(key==='a');
       target[0]=clip(target[0]+.15*(Math.sin(az)*along+Math.cos(az)*across),-3,3);
       target[2]=clip(target[2]+.15*(Math.cos(az)*along-Math.sin(az)*across),-3,3);
       e.preventDefault();dirty();return;
     }
     if(e.key==='+'||e.key==='=')zoom(.82);
     else if(e.key==='-')zoom(1.22);
     else if(e.key==='Home')focus(active);
     else if(e.key.startsWith('Arrow')){
       target[3]+=.17*((e.key==='ArrowLeft')-(e.key==='ArrowRight'));
       target[4]=clip(target[4]+.12*((e.key==='ArrowDown')-(e.key==='ArrowUp')),-.75,1.24);
     }else return;
     e.preventDefault();dirty();
   };
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)};
   canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
   canvas.onpointermove=e=>{
     const p=pointers.get(e.pointerId);if(!p)return;
     pointers.set(e.pointerId,e);
     if(pointers.size===2){
       const other=[...pointers.values()].find(v=>v!==e);
       const distance=a=>Math.max(4,Math.hypot(a.clientX-other.clientX,a.clientY-other.clientY));
       zoom(distance(p)/distance(e));
     }else{
       target[3]-=(e.clientX-p.clientX)*.008;
       target[4]=clip(target[4]+(e.clientY-p.clientY)*.006,-.75,1.24);
     }
     dragTime=performance.now();dirty();
   };
   function tick(now){
     frame=0;if(!alive||document.hidden)return;
     if(window.smsPassage?.defer(dirty)){prev=lastBeat=0;return}
     if(prev&&smsBudget.sample(now-prev))resizeRoom=true;
     const dt=Math.min(.06,(now-(prev||now-17))/1000);prev=now;
     if(pressed)drive.update(performance.now());
     let moving=false;
     function approach(a,b,rate){
       if(reduced||Math.abs(b-a)<.0004)return b;
       moving=true;return a+(b-a)*(1-Math.exp(-dt*rate));
     }
     view=view.map((x,j)=>approach(x,target[j],now-dragTime<120?36:8));
     const paused=reduced||document.body.classList.contains('paused');
     const animateGas=!paused&&(mode==='room'||active!=='light')&&gasOn&&speed>0;
     const animateArm=!paused&&(mode==='room'||active!=='gas')&&intensity>0&&arm===null;
     const running=animateGas||animateArm;
     const beat=Math.min(.16,(now-(lastBeat||now-16))*.001);
     if(animateArm)clock+=beat;
     if(animateGas)gasTime+=beat*speed/100;
     lastBeat=now;
     render();
     if((moving||pressed||running)&&!document.querySelector('.sms-sheet[open]'))dirty();
   }
   function init(){
     if(!alive)return;
     const T=window.THREE;
     const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
     const scene=new T.Scene(),camera=new T.PerspectiveCamera(41,1,.025,32);
     scene.background=new T.Color(0x92b4c1);
     renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.98;
     const env=smsEnvironment(renderer,scene);scene.environmentIntensity=.66;
     const models=[];
     smsRoom(scene);
     const roomObjects=scene.children.filter(m=>m.isMesh);
     dispose=()=>{
       for(const model of models)smsReleaseModel(model);
       for(const mesh of roomObjects){mesh.geometry.dispose();mesh.material.map?.dispose();mesh.material.dispose()}
       key.shadow.dispose();env.dispose();renderer.dispose();renderer.forceContextLoss();
     };
     const key=new T.DirectionalLight(0xfff9ea,2.03);
     key.position.set(-1.3,5,1.75);key.castShadow=true;
     key.shadow.mapSize.setScalar(smsBudget.small?768:1536);
     Object.assign(key.shadow.camera,{left:-3.15,right:3.15,bottom:-3.15,top:3.15,near:.5,far:12});
     key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.00025;key.shadow.normalBias=.0028;
     key.shadow.autoUpdate=false;key.shadow.needsUpdate=true;
     scene.add(key);renderer.shadowMap.enabled=true;
     const fill=new T.DirectionalLight(0xc6eeff,.84);fill.position.set(2,1,4);scene.add(fill);
     const addModel=(index,x,z,size)=>{
       const model=smsInstrument(index),scale=size||.001/model.userData.scale;
       model.scale.setScalar(scale);
       model.position.set(x,-model.userData.floor*scale,z);scene.add(model);models.push(model);
       return model;
     };
     let table,gas,light,hand,joint,mount,surgicalLight;
     const handPoint=new T.Vector3(),pin=$('.or-pin');
     let width=0,height=0,shadowState='';
     function buildTable(){
       const {axes,boxH}=buildHandset();
       name=modelName(i);$('.or-readout').textContent=name;
       Object.assign(pose,neutral());
       setFeet();
       table=addModel(i,0,0);
       hardware=smsTableOptions(table);
       const panelHand=smsHandControl(axes.length);
       const flat=new T.Scene(),flatCam=new T.OrthographicCamera(-80,80,0,-boxH,1,800);
       flatCam.position.z=400;flat.environment=scene.environment;flat.environmentIntensity=.52;
       const soft=new T.DirectionalLight(0xf5f9ff,1.85);soft.position.set(-1,1.3,2);flat.add(panelHand,soft);
       // Bake the front elevation with the same renderer and exact physical key spacing.
       renderer.setSize(400,boxH*2.5,false);
       renderer.render(flat,flatCam);
       const pad=$('.or-handset canvas');pad.width=canvas.width;pad.height=canvas.height;
       pad.getContext('2d').drawImage(canvas,0,0);flat.remove(panelHand);
       mount=new T.Group();joint=table.children.find(m=>m.userData.piece===(i?'seat':'remote'));
       const origin=table.userData.center;
       panelHand.position.set(...(i?[0,-39,342]:[-445,710,347])).sub(origin).multiplyScalar(table.userData.scale);
       panelHand.scale.setScalar(.43*table.userData.scale);
       for(const m of table.children)if(m.userData.piece==='remote')m.visible=false;
       {
         const holder=new T.Mesh(new T.BoxGeometry(75,36,132),smsFinishMaterials.steel);
         holder.position.set(0,23,-76);panelHand.add(holder);
       }
       mount.add(panelHand);table.add(mount);
       hand=panelHand;
       sync();
       table.userData.demo={mode:'run',pose};
       // The hand control was rendered to the shared canvas. Restore its room resolution.
       width=height=0;
     }
     function buildGas(){
       const id=selected.gas;
       const [x,z,turn]=plan.gas;
       gas=addModel(id,x,z,({4:.74,5:.805,6:.68,7:.34})[id]);
       gas.rotation.y=turn;
       if(id===7){
         const trolley=smsVentilatorStand();
         trolley.scale.setScalar(1/gas.scale.x);
         gas.position.y+=.83;
         trolley.position.y=-gas.position.y/gas.scale.x;
         gas.add(trolley);
       }
       gas.userData.demo={mode:'run',time:0};
       gasTime=0;
     }
     function buildLight(){
       const id=selected.light,mobile=id===9||id===11;
       if(mobile){
         light=addModel(id,...plan.lamp,1.11);
         light.rotation.y=id===9?-.23:.19;
       }else{
         light=addModel(id,0,-.78,1.22);
         light.position.y=3.218+light.userData.floor*light.scale.x;
       }
       for(const m of light.children)if(m.isMesh)m.castShadow=false;
       light.userData.demo={mode:'run',room:true,time:0,power:intensity};
     }
     function replaceDevice(type,id){
       if(id===selected[type])return;
       stop();
       const old={table,gas,light}[type];
       if(type!=='gas')surgicalLight.dispose();
       scene.remove(old);models.splice(models.indexOf(old),1);smsReleaseModel(old);
       selected[type]=id;
       if(type==='table'){i=id;buildTable()}
       else if(type==='gas')buildGas();
       else buildLight();
       if(type!=='gas')surgicalLight=smsSurgicalLight(scene,light,table);
       $('[data-device="'+type+'"]').value=id;
       if(type!=='table')partButtons(type);
       if(mode!=='room')$('.or-top span').textContent=modelName(selected[device]);
       settings();shadowState='';
       if(active===type||mode==='room')focus(type);
       dirty();
     }
     buildTable();buildGas();buildLight();
     // Separate taps from orbit and pinch gestures. Only hit visible model surfaces.
     const finger=new T.Vector3();
     let tap;
     canvas.addEventListener('pointerdown',e=>{
       tap=mode==='room'&&e.button===0&&pointers.size===1?e:null;
     });
     canvas.addEventListener('pointermove',e=>{
       if(tap&&Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)>7)tap=null;
     });
     canvas.addEventListener('pointerup',e=>{
       if(!tap||tap.pointerId!==e.pointerId||mode!=='room')return;
       tap=null;
       const rect=canvas.getBoundingClientRect();
       const targets=new Map([[table,'table'],[gas,'gas'],[light,'light'],[mount,'table']]);
       const hits=[];
       let best=Infinity,choice;
       // On touch screens allow a small margin around narrow handles and bezels.
       const margin=e.pointerType==='mouse'?2:7;
       for(const [dx,dy] of [[0,0],[0,margin],[0,-margin],[margin,0],[-margin,0]]){
         finger.set((e.clientX+dx-rect.left)*2/rect.width-1,1-(e.clientY+dy-rect.top)*2/rect.height,.5);
         const direction=finger.unproject(camera).sub(camera.position).normalize();
         const probe={ray:{origin:camera.position,direction},near:camera.near,far:camera.far,camera};
         for(const [root,key] of targets){
           root.traverseVisible(m=>{
             if(!m.isMesh||m.material?.isShaderMaterial||m.isInstancedMesh)return;
             hits.length=0;m.raycast(probe,hits);
             for(const h of hits)if(h.distance<best){best=h.distance;choice=key}
           });
         }
         if(choice)break;
       }
       if(choice){
         if(active===choice)page('remote');else focus(choice);
       }
     });
     // Aim at the selected assembly in world space. Portables and ceiling
     // fittings have different scales and heights in the shared room.
     inspect=(type,part)=>{
       const model=type==='gas'?gas:light,meta=model.userData;
       const point=new T.Vector3(),pin=meta.callouts[part];
       if(pin)pin.target.localToWorld(point.copy(pin.pin));
       else model.localToWorld(point);
       const size=model.scale.x;
       const yaw=type==='gas'?model.rotation.y:(selected.light===8?-.22:.12);
       const pitch=type==='light'&&![9,11].includes(selected.light)?-.34:.06;
       const distance=pin?Math.max(.52,size*1.34):size*Math.max(2.9,meta.h*1.52,meta.w*1.16);
       return [...point.toArray(),yaw,pitch,distance];
     };
     if(mode!=='room'&&device!=='table'){view=null;focus(device)}
     if(setup){
       for(const [k,v] of hardware.options){
         if(!!(setup.kit&(1<<kitKeys.indexOf(k)))!==v.enabled)hardware.toggle(k);
       }
       setupAxes.forEach((k,j)=>pose[k]=setup.axes[j]/1000);
       setFeet(setup.feet);
       sync();
     }
     for(const b of all('.or-send button'))b.disabled=false;
     surgicalLight=smsSurgicalLight(scene,light,table);
     const oldDispose=dispose;
     dispose=()=>{surgicalLight.dispose();oldDispose()};
     for(const select of all('[data-device]')){
       select.disabled=false;
       select.onchange=()=>replaceDevice(select.dataset.device,Number(select.value));
     }
     render=()=>{
       const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
       if(resizeRoom||w!==width||h!==height){
         resizeRoom=false;
         width=w;height=h;
         renderer.setPixelRatio(Math.min(devicePixelRatio*1.35,smsBudget.ratio,1.8,Math.sqrt(2400000/(w*h))));
         renderer.setSize(w,h,false);camera.aspect=w/h;
         camera.fov=Math.atan(Math.tan(.382)*Math.max(1,1.33/camera.aspect))*360/Math.PI;
         camera.updateProjectionMatrix();
       }
       light.userData.demo.power=intensity;light.userData.demo.time=clock;
       light.userData.demo.angle=arm===null?null:arm*Math.PI/180;
       light.userData.rig(0,key);
       gas.userData.demo.mode=gasOn?'run':'normal';
       gas.userData.demo.time=gasTime;
       gas.userData.rig(0,key);
       if(detailIndex>=0){
         // Track the actual moving part, even with the arm turned by hand.
         const point=inspect(device,detailIndex);
         for(let j=0;j<3;j++){
           target[j]=point[j];
           if(reduced)view[j]=point[j];
           else if(Math.abs(view[j]-point[j])>.0004)dirty();
         }
       }
       const [x,y,z,az,el,dist]=view;
       const horizontal=dist*Math.cos(el);
       camera.position.set(clip(x+horizontal*Math.sin(az),-4.3,4.3),clip(y+dist*Math.sin(el),.18,3.1),clip(z+horizontal*Math.cos(az),-4.12,4.4));
       camera.lookAt(x,y,z);
       const isolated=mode!=='room'&&device!=='table';
       table.visible=!isolated;
       gas.visible=!isolated||device==='gas';
       light.visible=isolated?device==='light':active!=='table'||camera.position.y<1.83;
       surgicalLight.update(light.visible?intensity:0);
       Object.assign(table.userData.demo,feet);
       table.userData.rig(0,key);hardware.sync();
       mount.position.copy(joint.position);mount.quaternion.copy(joint.quaternion);
       mount.visible=table.visible&&mode==='room';
       for(const m of table.children)if(m.userData.piece==='leadBack')m.visible=mount.visible;
       if(mount.visible){
         camera.updateMatrixWorld();
         handPoint.set(0,-hand.userData.height/2,28);hand.localToWorld(handPoint);handPoint.project(camera);
         sourcePoint={x:(1+handPoint.x)*w/2,y:(1-handPoint.y)*h/2};
         pin.hidden=active==='light'||active==='gas'||Math.abs(handPoint.x)>.96||Math.abs(handPoint.y)>.95||Math.abs(handPoint.z)>1;
         pin.style.left=sourcePoint.x+'px';pin.style.top=sourcePoint.y+'px';
       }else pin.hidden=true;
       const revision=[mode,device,table.visible,gas.visible,...Object.values(pose),feet.footLeft,feet.footRight,...[...hardware.options.values()].map(v=>v.enabled)].join('/');
       key.shadow.needsUpdate=shadowState!==revision;shadowState=revision;
       renderer.render(scene,camera);load.hidden=true;
     };
     dirty();
   }
   canvas.addEventListener('webglcontextlost',()=>{if(alive)exit()});
   return new Promise(resolve=>requestAnimationFrame(()=>{
     try{init()}catch(err){console.error(err);load.textContent=t('unavailable')}
     requestAnimationFrame(resolve);
   }));
 }
 const enter=(i,mode,setup)=>smsPassage.swap(()=>open(i,mode,setup));
 window.smsTheatre={links,open:enter};
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-or-mode]');if(!b||b.closest('#theatre'))return;
   e.preventDefault();enter(+b.dataset.model,b.dataset.orMode);
 });
 const mainLink=document.querySelector('#or-open span');
 if(mainLink){
   const translate=()=>mainLink.textContent=t('room');
   translate();
   new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
   if(location.hash==='#ameliyathane'){
     const params=new URLSearchParams(location.search),setup=parseSetup(params.get('setup'));
     open(setup?.table??0,'room',setup);
   }
 }
})();

// Compute travel from the full press interval, independently of the rendering rate.
function smsTableDrive(pose){
 let active=null;
 function update(now){
   if(!active)return;
   const {axis,initial,dir,since}=active;
   const min=axis==='lift'?0:-1;
   pose[axis]=Math.max(min,Math.min(1,initial+dir*Math.max(0,now-since)*.00074));
   if(pose[axis]===(dir>0?1:min))active=null;
 }
 return {
   start(axis,dir,since){
     if(!Object.hasOwn(pose,axis))return;
     active={axis,initial:pose[axis],dir,since};update(since);
   },
   update,
   stop(now){update(now);active=null;}
 };
}
