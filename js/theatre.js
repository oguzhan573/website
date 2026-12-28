(()=>{
 const strings=`powerOn|Açık|On|Вкл.|开启|تشغيل|Marche|Ein|Encendido
powerOff|Kapalı|Off|Выкл.|关闭|إيقاف|Arrêt|Aus|Apagado
room|Sanal ameliyathane|Virtual operating room|Виртуальная операционная|虚拟手术室|غرفة العمليات الافتراضية|Bloc opératoire virtuel|Virtueller OP|Quirófano virtual
remote|İnteraktif kumanda|Interactive remote|Интерактивный пульт|交互遥控器|جهاز تحكم تفاعلي|Télécommande interactive|Interaktive Fernbedienung|Mando interactivo
config|Ürün konfigüratörü|Product configurator|Конфигуратор|产品配置器|تخصيص المنتج|Configurateur|Produktkonfigurator|Configurador
home|Genel görünüm|Overview|Общий вид|全景|نظرة عامة|Vue générale|Übersicht|Vista general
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
sound|Ses|Sound|Звук|声音|الصوت|Son|Ton|Sonido
note|Temsili yerleşim · Uyumluluğu teyit edin|Illustrative layout · Confirm compatibility|Пример размещения · Уточните совместимость|示例布局 · 请确认兼容性|توزيع توضيحي · تحقق من التوافق|Exemple · Compatibilité à vérifier|Beispiel · Kompatibilität prüfen|Ejemplo · Confirma la compatibilidad
closer|Yakınlaştır|Zoom in|Приблизить|放大|تكبير|Zoom avant|Vergrößern|Acercar
farther|Uzaklaştır|Zoom out|Отдалить|缩小|تصغير|Zoom arrière|Verkleinern|Alejar
unavailable|3D görünüm için WebGL 2 gerekiyor.|WebGL 2 is required for 3D.|Требуется WebGL 2.|需要 WebGL 2。|يلزم WebGL 2.|WebGL 2 est requis.|WebGL 2 erforderlich.|Se requiere WebGL 2.`;
 const words=Object.fromEntries(strings.split('\n').map(row=>{const [name,...a]=row.split('|');return [name,a]}));
 const t=k=>words[k]?smsLocale.pick(words[k]):smsText(k);
 const paths={
   room:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10',
   config:'M3 6h4m5 0h9M3 18h10m5 0h3M7 4h5v4H7zM13 16h5v4h-5z',
   remote:'M6 3h12v18H6zM10 7h4m-4 4h.1m3.9 0h.1M10 15h.1m3.9 0h.1',
   reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
   lift:'M2 10h20M12 6V2M9 5l3-3 3 3m-3 9v8m-3-3 3 3 3-3',
   back:'M2 4l7 12h13M3 16h2m-2-4h1',
   trend:'M2 7l20 9M8 19l4-7 4 7Z',
   slide:'M2 7h20M6 12l-4 4 4 4M2 16h20m-4-4 4 4-4 4',
   lateral:'M3 9l16-5 2 5-16 5ZM6 18q6 5 12-1m-4-1 4 1-1 4'
 };
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
 const modes=['room','remote','config'];
 const modeButton=(key,i)=>'<button type="button" data-or-mode="'+key+'" data-model="'+i+'">'+icon(key)+'<span>'+t(key)+'</span></button>';
 function links(host,i){
   const entry=document.createElement('div');entry.className='or-links';
   entry.innerHTML=modes.slice(1).map(k=>modeButton(k,i)).join('');host.append(entry);
 }
 const clip=(x,a,b)=>Math.max(a,Math.min(x,b));
 const neutral=()=>({lift:0,back:0,trend:0,slide:0,lateral:0});
 function open(i,mode){
   if(document.querySelector('#theatre'))return;
   const dlg=document.createElement('dialog');
   const selected={table:i,gas:5,light:8};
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
   const axes=['lift','back','trend','lateral','slide'];
   const height=axes.length*48+128,boxH=height+40;
   const control=(k,d)=>'<button type="button" data-axis="'+k+'" data-dir="'+d+'" title="'+t(k)+'" aria-label="'+t(k)+(d>0?' +':' −')+'">'+icon(k)+'<b>'+(k==='slide'?(d<0?'←':'→'):d<0?'−':'+')+'</b></button>';
   const keys=axes.map((k,j)=>'<div class="or-key" style="top:'+(39+j*48)*100/boxH+'%">'+control(k,-1)+control(k,1)+'</div>').join('');
   const close=smsText('close');
   dlg.innerHTML='<div class="or-top"><strong>SMSMED</strong><span>'+name+'</span><button type="button" class="or-sound" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z"/><path class="waves" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="muted" d="M16 9l6 6m-6 0 6-6"/></svg>'+t('sound')+'</button><button type="button" class="or-close" aria-label="'+close+'">×</button></div>'+
     '<div class="or-view"><button class="or-pin" type="button" hidden aria-label="'+t('remote')+'">'+icon('remote')+'</button><canvas tabindex="0" aria-label="'+t('move')+'"></canvas><div class="or-zoom"><button aria-label="'+t('closer')+'">+</button><button aria-label="'+t('farther')+'">−</button><button aria-label="'+t('reset')+'">'+icon('reset')+'</button></div><div class="or-loading"><span>SMSMED</span></div></div>'+
     '<nav class="or-tabs">'+modes.map(k=>modeButton(k,i)).join('')+'</nav>'+
     '<div class="or-panel"><div data-page="room"><p>'+t('move')+'</p><div class="or-tours">'+tours+'</div><div class="or-devices"><button type="button" class="or-gas" aria-pressed="true"><i></i>'+t('gas')+'<span>'+t('powerOn')+'</span></button><label>'+t('power')+'<output>88%</output><input dir="ltr" aria-label="'+t('power')+'" type="range" min="0" max="100" value="88"></label></div></div>'+
     '<div data-page="remote"><p>'+t('hold')+'</p><div class="or-holder" style="--len:'+boxH+'"><div class="or-handset" dir="ltr"><canvas aria-hidden="true"></canvas>'+keys+
     '<div class="or-key or-foot" style="top:'+(height-80)*100/boxH+'%"><button class="or-zero" aria-label="'+t('reset')+'" title="'+t('reset')+'">'+icon('reset')+'</button></div><img alt="" src="assets/brand.svg" style="top:'+(height-37)*100/boxH+'%"></div></div><output class="or-readout" aria-live="polite">'+name+'</output></div>'+
     '<div data-page="config"><p>'+t('note')+'</p><div class="or-options"></div><button class="or-restore">'+icon('reset')+t('reset')+'</button></div></div>';
   document.body.append(dlg);
   const $=s=>dlg.querySelector(s),all=s=>[...dlg.querySelectorAll(s)];
   const canvas=$('canvas'),load=$('.or-loading'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   let lastBeat=0,gasOn=true,intensity=.88,sourcePoint;
   let alive=true,frame=0,render,dispose=()=>{},pressed,clock=0,prev=0,dragTime=0,active='home';
   const audioButton=$('.or-sound');
   let soundChosen=false;
   const sound=smsTheatreAudio(audioButton,enabled=>{
     audioButton.setAttribute('aria-pressed',enabled);
     audioButton.title=t('sound')+' · '+t(enabled?'powerOn':'powerOff');
   });
   let gasTime=0;
   const pose=neutral(),drive=smsTableDrive(pose,running=>sound?.motor(running));
   const enableSound=()=>{
     if(!soundChosen&&navigator.userActivation?.isActive){
       soundChosen=true;sound?.toggle(gasTime);
     }
   };
   audioButton.onclick=()=>{soundChosen=true;sound?.toggle(gasTime);dirty()};
   const stop=()=>{
     if(!pressed)return;
     drive.stop(performance.now());pressed.classList.remove('down');
     pressed=null;dirty();
   };
   const dirty=()=>{if(alive&&render&&!frame&&!document.hidden)frame=requestAnimationFrame(tick)};
   function visibility(){stop();sound?.visibility();prev=lastBeat=0;dirty()}
   function clean(){
     if(!alive)return;
     alive=false;cancelAnimationFrame(frame);stop();sound?.close();resize.disconnect();
     removeEventListener('blur',stop);removeEventListener('pagehide',exit);removeEventListener('motionchange',dirty);
     document.removeEventListener('visibilitychange',visibility);
     dispose();dlg.remove();dispatchEvent(new Event('motionchange'));
   }
   function exit(){dlg.close();clean()}
   const resize=new ResizeObserver(dirty);
   dlg.onclose=clean;$('.or-close').onclick=exit;
   addEventListener('blur',stop);addEventListener('pagehide',exit);addEventListener('motionchange',dirty);
   document.addEventListener('visibilitychange',visibility);
   resize.observe(canvas);
   let view,target,hardware;
   const focus=key=>{
     active=key;
     target={
       home:[0,1.43,0,.19,.12,4.57],
       table:[0,.7,0,.52,.3,2.96],
       gas:[-1.65,.89,-.69,.32,.075,2.55],
       light:[.08,2.54,-.76,-.32,-.33,2.66]
     }[key];
     if(key==='table'&&i===3)target[1]=.79;
     if(key==='light'&&[9,11].includes(selected.light))target=[.99,1.08,-1.14,.1,.08,2.88];
     if(key==='gas'&&selected.gas===7)target=[-1.65,1.19,-.69,.21,.09,1.66];
     if(!view||reduced)view=target.slice();
     all('[data-focus]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.focus===key));
     dirty();
   };
   function page(key){
     mode=key;stop();dlg.dataset.mode=key;
     if(mode==='room')enableSound();
     $('.or-top span').textContent=key==='room'?t('room'):name;
     all('[data-page]').forEach(p=>p.hidden=p.dataset.page!==key);
     all('[data-or-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.orMode===key));
     focus(key==='room'?'home':'table');
     if(key==='remote'&&sourcePoint&&!reduced){
       const el=$('.or-holder'),r=el.getBoundingClientRect(),s=canvas.getBoundingClientRect();
       const dx=s.left+sourcePoint.x-r.left-r.width/2,dy=s.top+sourcePoint.y-r.top-r.height/2;
       el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.08)',opacity:.35},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.78,.25,1)'});
     }
   }
   page(mode);dlg.showModal();
   $('.or-pin').onclick=()=>page('remote');
   all('[data-or-mode]').forEach(b=>b.onclick=()=>page(b.dataset.orMode));
   all('[data-focus]').forEach(b=>b.onclick=()=>focus(b.dataset.focus));
   $('.or-gas').onclick=e=>{
     gasOn=!gasOn;sound?.update(selected.gas,gasOn,reduced||document.body.classList.contains('paused'),gasTime);
     e.currentTarget.setAttribute('aria-pressed',gasOn);
     e.currentTarget.querySelector('span').textContent=t(gasOn?'powerOn':'powerOff');
     if(active!=='gas')focus('gas');
     dirty();
   };
   $('.or-devices input').oninput=e=>{
     intensity=Number(e.target.value)/100;
     $('.or-devices output').value=e.target.value+'%';
     dirty();
   };
   function start(b){
     stop();pressed=b;drive.start(b.dataset.axis,Number(b.dataset.dir),performance.now());b.classList.add('down');
     $('.or-readout').textContent=b.getAttribute('aria-label');dirty();
   }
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
   $('.or-zero').onclick=()=>{stop();Object.assign(pose,neutral());$('.or-readout').textContent=t('reset');dirty()};
   const sync=()=>{
     all('[data-kit]').forEach(b=>b.setAttribute('aria-pressed',hardware.options.get(b.dataset.kit).enabled));dirty();
   };
   const pointers=new Map();
   function zoom(f){
     target[5]=clip(target[5]*f,1.05,5.3);dirty();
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
     const dt=Math.min(.06,(now-(prev||now-17))/1000);prev=now;
     if(pressed)drive.update(performance.now());
     let moving=false;
     function approach(a,b,rate){
       if(reduced||Math.abs(b-a)<.0004)return b;
       moving=true;return a+(b-a)*(1-Math.exp(-dt*rate));
     }
     view=view.map((x,j)=>approach(x,target[j],now-dragTime<120?36:8));
     const paused=reduced||document.body.classList.contains('paused');
     const running=(gasOn||intensity>0)&&!paused;
     const beat=Math.min(.16,(now-(lastBeat||now-16))*.001);
     sound?.update(selected.gas,gasOn,paused,gasTime);
     if(running)clock+=beat;
     if(gasOn&&!paused)gasTime=sound?.time()??gasTime+beat;
     lastBeat=now;
     render();
     if(moving||pressed||running)dirty();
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
       name=modelName(i);$('.or-readout').textContent=name;
       Object.assign(pose,neutral());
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
       const defaults=new Map([...hardware.options].map(([k,v])=>[k,v.enabled]));
       const list=$('.or-options');list.replaceChildren();
       for(const [key] of hardware.options){
         const b=document.createElement('button');b.dataset.kit=key;
         const product={arms:24,iv:31,arch:16,grips:21,knees:23,side:33}[key];
         b.innerHTML='<img alt="" src="'+items[product].image+'"><span>'+t(key)+'</span><i></i>';
         b.onclick=()=>{hardware.toggle(key);sync()};list.append(b);
       }
       $('.or-restore').onclick=()=>{
         for(const [k,v] of defaults)if(v!==hardware.options.get(k).enabled)hardware.toggle(k);
         sync();
       };
       sync();
       table.userData.demo={mode:'run',pose};
       // The hand control was rendered to the shared canvas. Restore its room resolution.
       width=height=0;
     }
     function buildGas(){
       const id=selected.gas;
       gas=addModel(id,-1.65,-.69,({4:.74,5:.805,6:.68,7:.34})[id]);
       gas.rotation.y=.37;
       if(id===7){
         const trolley=smsVentilatorStand();
         trolley.scale.setScalar(1/gas.scale.x);
         gas.position.y+=.83;
         trolley.position.y=-gas.position.y/gas.scale.x;
         gas.add(trolley);
       }
       gas.userData.demo={mode:'run',time:0};
       gasTime=0;sound?.update(id,gasOn,reduced||document.body.classList.contains('paused'),0);
     }
     function buildLight(){
       const id=selected.light,mobile=id===9||id===11;
       if(mobile){
         light=addModel(id,id===9?1.12:.94,-1.14,1.11);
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
       shadowState='';
       if(active===type)focus(type);
       dirty();
     }
     buildTable();buildGas();buildLight();
     surgicalLight=smsSurgicalLight(scene,light,table);
     const oldDispose=dispose;
     dispose=()=>{surgicalLight.dispose();oldDispose()};
     for(const select of all('[data-device]')){
       select.disabled=false;
       select.onchange=()=>replaceDevice(select.dataset.device,Number(select.value));
     }
     render=()=>{
       const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
       if(w!==width||h!==height){
         width=w;height=h;
         renderer.setPixelRatio(Math.min(devicePixelRatio,smsBudget.small?1.35:1.8,Math.sqrt(2400000/(w*h))));
         renderer.setSize(w,h,false);camera.aspect=w/h;
         camera.fov=Math.atan(Math.tan(.382)*Math.max(1,1.33/camera.aspect))*360/Math.PI;
         camera.updateProjectionMatrix();
       }
       const [x,y,z,az,el,dist]=view;
       const horizontal=dist*Math.cos(el);
       camera.position.set(clip(x+horizontal*Math.sin(az),-4.3,4.3),clip(y+dist*Math.sin(el),.18,3.1),clip(z+horizontal*Math.cos(az),-4.12,4.4));
       camera.lookAt(x,y,z);
       if(active==='table')light.visible=camera.position.y<1.83;
       else light.visible=true;
       gas.userData.demo.mode=gasOn?'run':'normal';
       gas.userData.demo.time=gasTime;
       light.userData.demo.power=intensity;light.userData.demo.time=clock;
       light.userData.rig(0,key);
       surgicalLight.update(intensity);
       gas.userData.rig(0,key);
       table.userData.rig(0,key);hardware.sync();
       mount.position.copy(joint.position);mount.quaternion.copy(joint.quaternion);
       mount.visible=mode!=='remote';
       for(const m of table.children)if(m.userData.piece==='leadBack')m.visible=mount.visible;
       if(mount.visible){
         camera.updateMatrixWorld();
         handPoint.set(0,-hand.userData.height/2,28);hand.localToWorld(handPoint);handPoint.project(camera);
         sourcePoint={x:(1+handPoint.x)*w/2,y:(1-handPoint.y)*h/2};
         pin.hidden=active==='light'||active==='gas'||Math.abs(handPoint.x)>.96||Math.abs(handPoint.y)>.95||Math.abs(handPoint.z)>1;
         pin.style.left=sourcePoint.x+'px';pin.style.top=sourcePoint.y+'px';
       }else pin.hidden=true;
       const revision=[mode,...Object.values(pose),...[...hardware.options.values()].map(v=>v.enabled)].join('/');
       key.shadow.needsUpdate=shadowState!==revision;shadowState=revision;
       renderer.render(scene,camera);load.hidden=true;
     };
     dirty();
   }
   canvas.addEventListener('webglcontextlost',()=>{if(alive)exit()});
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     try{init()}catch(err){console.error(err);load.textContent=t('unavailable')}
   }));
 }
 window.smsTheatre={links,open};
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-or-mode]');if(!b||b.closest('#theatre'))return;
   e.preventDefault();open(+b.dataset.model,b.dataset.orMode);
 });
 const mainLink=document.querySelector('#or-open span');
 if(mainLink){
   const translate=()=>mainLink.textContent=t('room');
   translate();
   new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
   if(location.hash==='#ameliyathane')open(0,'room');
 }
})();

// Compute travel from the full press interval, independently of the rendering rate.
function smsTableDrive(pose,motor){
 let active=null;
 function update(now){
   if(!active)return;
   const {axis,initial,dir,since}=active;
   const min=axis==='lift'?0:-1;
   pose[axis]=Math.max(min,Math.min(1,initial+dir*Math.max(0,now-since)*.00074));
   if(pose[axis]===(dir>0?1:min)){active=null;motor(false)}
 }
 return {
   start(axis,dir,since){
     if(!Object.hasOwn(pose,axis))return;
     active={axis,initial:pose[axis],dir,since};motor(true);update(since);
   },
   update,
   stop(now){update(now);active=null;motor(false)}
 };
}

// Synthesise only the equipment sound effects. Bellows and air movement share
// a clock, so changing the frame rate cannot change the breathing rhythm.
function smsTheatreAudio(button,report){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio){button.hidden=true;return null}
 let ctx,master,air,motor,airStart=0,offset=0,enabled=false,closed=false,device=5,on=true,still=false;
 const tau=2*Math.PI;
 const phaseTime=()=>ctx&&air?offset+ctx.currentTime-airStart:null;
 function buffer(seconds,sample){
   const out=ctx.createBuffer(1,Math.round(ctx.sampleRate*seconds),ctx.sampleRate);
   const data=out.getChannelData(0);
   for(let n=0;n<data.length;n++)data[n]=sample(n/ctx.sampleRate,n/data.length);
   return out;
 }
 function loop(buf,gain){
   const node=ctx.createBufferSource();node.buffer=buf;node.loop=true;node.connect(gain);return node;
 }
 function channel(level){
   const gain=ctx.createGain();gain.gain.value=level;gain.connect(master);return gain;
 }
 function create(){
   ctx=new Audio();
   master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
   let rumble=0;
   const room=loop(buffer(3,(t)=>{
     rumble=.94*rumble+.06*(2*Math.random()-1);
     const pip=t%.75;
     const envelope=Math.min(1,pip*250)*Math.exp(-pip*28);
     return .014*Math.sin(tau*100*t)+.006*Math.sin(tau*151*t)+rumble*.102+
       .068*envelope*Math.sin(tau*896*pip);
   }),master);
   room.start();
   motor=channel(0);
   loop(buffer(1,t=>.029*Math.sin(tau*156*t)+.009*Math.sin(tau*312*t)+.006*Math.sin(tau*467*t)),motor).start();
 }
 function breathe(time){
   if(air){air.stop();air.disconnect();air=null}
   if(!on||still||!ctx||closed)return;
   const period=tau/smsBreathRate(device);
   let low=0,high=0;
   const volume=device===5||device===7?.62:.32;
   const filter=[1270,730].map(hz=>1-Math.exp(-tau*hz/ctx.sampleRate));
   const breath=buffer(period,(_,phase)=>{
     const p=(phase*2)%1,inward=phase<.5;
     const noise=Math.random()*2-1;
     const k=filter[inward?0:1];
     high+=k*(noise-high);low+=.04*(high-low);
     const envelope=Math.pow(Math.sin(Math.PI*p),.72)*(inward?.43:.54)*Math.exp(-(inward?.43:1.42)*p);
     const valve=Math.exp(-p*37)*Math.min(1,p*160);
     const pump=.036*Math.sin(tau*(Math.round(period*184)*phase-6*Math.cos(tau*phase)));
     return volume*((high-low)*(envelope+.21*valve)+pump*envelope);
   });
   offset=time%period;airStart=ctx.currentTime;
   // Match the exact period even when it spans a fractional number of samples.
   air=loop(breath,master);
   const rate=breath.duration/period;
   air.playbackRate.value=rate;air.start(airStart,offset*rate);
 }
 function audible(){
   if(!ctx||closed)return;
   const live=enabled&&!document.hidden;
   master.gain.setTargetAtTime(live?.6:0,ctx.currentTime,.035);
   if(!live){ctx.suspend().catch(()=>{});return}
   ctx.resume().catch(()=>{if(!closed){enabled=false;report(false)}});
 }
 function toggle(time){
   if(closed)return;
   enabled=!enabled;
   try{
     if(enabled&&!ctx)create();
     if(enabled)breathe(time);
     audible();report(enabled);
   }catch{enabled=false;report(false)}
 }
 return {
   toggle,
   visibility(){audible()},
   time(){return enabled&&ctx?.state==='running'?phaseTime():null},
   update(id,power,paused,time){
     if(id===device&&power===on&&paused===still)return;
     device=id;on=power;still=paused;
     if(ctx&&enabled)breathe(time);
   },
   motor(state){if(motor&&!closed)motor.gain.setTargetAtTime(state?1:0,ctx.currentTime,.025)},
   close(){closed=true;if(ctx){master.gain.value=0;ctx.close().catch(()=>{})}}
 };
}
