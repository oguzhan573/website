// Each entry binds a callout to a rigid piece in model coordinates (+Y up).
// Limit regular callouts to the most useful assemblies.
(()=>{
 const terms=Object.fromEntries(`plate|Paslanmaz sac|Stainless steel sheet|Нержавеющий лист|不锈钢板|صفيحة فولاذ مقاوم للصدأ|Tôle inox|Edelstahlblech|Chapa inoxidable
trim|Kenar şeridi|Edge band|Кант|包边|شريط الحافة|Bordure|Randband|Ribete
branch|Çok yönlü bağlantı|Branch connector|Разветвитель|分支接头|وصلة متفرعة|Raccord multiple|Verteiler|Conector múltiple
port|Bağlantı ucu|Connector|Штуцер
body|Gövde|Housing|Корпус
head|Baş minderi|Head pad|Подголовник
back|Sırt minderi|Back pad|Спинная подушка
foot|Ayak minderi|Leg pad|Ножная подушка
armPad|Kol minderi|Arm pad|Подушка для руки
knee|Diz minderi|Knee pad|Подколенник
support|Destek minderi|Support pad|Опорная подушка
remote|Kontrol kumandası|Hand control|Пульт управления
lead|Spiral kablo|Coiled cable|Витой кабель
traction|Traksiyon seti|Traction set|Тракционный набор
flow|Akış ölçer|Flowmeter|Расходомер
vapor|Vaporizatör|Vaporiser|Испаритель
screen|Kontrol ekranı|Control display|Дисплей управления
bellows|Körük|Bellows|Мех
mobile|Mobil ayak|Mobile base|Мобильная опора
arm|Mafsallı kol|Articulated arm|Шарнирный рычаг
led|LED modülü|LED module|Модуль LED
light|Lamba başlığı|Light head|Светильник
scissors|Makaslı mekanizma|Scissor lift|Подъёмник
top|Tabla|Tabletop|Столешница
xray|Röntgen tablası|X-ray tabletop|Рентген-стол
lock|Sıkma düğmesi|Locking knob|Фиксатор
upper|Üst minder|Upper pad|Верхняя подушка
shaft|Destek mili|Support rod|Стержень
frameArm|Çerçeve kolu|Frame arm|Рама
clamp|Sabit mengene|Fixed clamp|Неподвижный зажим
grip|El tutacağı|Hand grip|Рукоятка
adj|Ayarlı klemp|Adjustable clamp|Регулируемый зажим
lever|Sıkma kolu|Tightening lever|Зажимной рычаг
keys|Kontrol tuşları|Control keys|Клавиши
cord|Kablo çıkışı|Cable outlet|Вывод кабеля
femur|Femur desteği|Femoral support|Опора бедра
straps|Bot kayışı|Boot strap|Ремешок
bracket|Taşıyıcı kol|Support arm|Опора
hook|Askı kancası|IV hook|Крючок
strap|Kemer|Strap|Ремень
seam|Dikiş|Stitching|Строчка
hose|Devre hortumu|Circuit hose|Шланг
trap|Su tutucu|Water trap|Влагоуловитель
tank|Hazne|Chamber|Ёмкость
bag|Balon gövdesi|Bag body|Мешок
mask|Anestezi Maskesi|Anaesthesia mask|Наркозная маска
rim|Maske kenarı|Mask rim|Ободок маски
plus|Artı kutup|Positive terminal|Плюсовая клемма
battery|Batarya gövdesi|Battery case|Корпус аккумулятора
sensor|Sensör gövdesi|Sensor body|Корпус датчика
dial|Ayar düğmesi|Control dial|Регулятор
seal|Conta|Seal|Уплотнение
grid|Izgara|Grid|Решётка
blade|Bıçak|Blade|Клинок
grasp|Sap|Handle|Рукоятка
rail|Yan ray|Side rail|Боковая рейка|侧轨|سكة جانبية|Rail latéral|Seitenschiene|Riel lateral
column|Yükseltme kolonu|Lift column|Подъёмная колонна|升降柱|عمود الرفع|Colonne élévatrice|Hubsäule|Columna de elevación
absorber|CO₂ absorberi|CO₂ absorber|Абсорбер CO₂|二氧化碳吸收器|ممتص ثاني أكسيد الكربون|Absorbeur de CO₂|CO₂-Absorber|Absorbedor de CO₂
gauge|Manometre|Pressure gauge|Манометр|压力表|مقياس الضغط|Manomètre|Manometer|Manómetro
wheel|Tekerlek|Castor|Колесо|脚轮|عجلة|Roulette|Lenkrolle|Rueda
pedal|Ayak pedalı|Foot pedal|Педаль|脚踏板|دواسة|Pédale|Fußpedal|Pedal
ceiling|Tavan bağlantısı|Ceiling mount|Потолочное крепление|吊顶支架|حامل سقفي|Fixation au plafond|Deckenhalterung|Soporte de techo
control|Kontrol paneli|Control panel|Панель управления|控制面板|لوحة التحكم|Panneau de commande|Bedienfeld|Panel de control
minus|Eksi kutup|Negative terminal|Минусовая клемма|负极|القطب السالب|Borne négative|Minuspol|Polo negativo
jaw|Sıkma çenesi|Clamp jaw|Губка зажима|夹爪|فك المشبك|Mors|Spannbacke|Mordaza
water|Su haznesi|Water chamber|Водосборник`.split('\n').map(row=>{
   const [key,...names]=row.split('|');return [key,names];
 }));
 const description=(key,lang)=>smsLocale.pick(terms[key],lang);
 const designs={
   0:'padBack:back remote:remote',
   1:'back:back column:plate',
   2:'back:back bootRight:traction',
   4:'flow:flow vapor:vapor',
   5:'screen:screen vapor:vapor',
   6:'flow:flow vapor:vapor',
   7:'bellows:bellows screen:screen',
   8:'arm:arm led:led',
   13:'foot:foot back:back',
   14:'top:top scissors:scissors',
   15:'top:xray scissors:scissors',
   16:'base:frameArm clamp:clamp',18:'base:head trim:trim',
   19:'pad:knee mount:lock',20:'base:adj lever:lever',
   21:'grip:grip clamp:clamp',22:'keys:keys cord:lead',23:'cup:knee base:shaft',
   24:'base:armPad clamp:clamp',25:'cushion:femur clamp:clamp',
   26:'keys:keys cord:cord',27:'support:support base:clamp',
   28:'straps:straps arm:bracket',
   29:'cushion:support base:shaft',30:'knob:lock lever:lever',
   31:'base:hook clamp:clamp',32:'base:strap seam:seam',36:'cushion:support clamp:clamp',
   37:'hose:hose trap:trap',40:'hose:hose cuff:port',
   42:'port:port tank:tank',43:'port:port base:bag',44:'port:port rim:rim',
   45:'plus:plus base:battery',46:'cuff:sensor hose:hose',
   47:'hooks:hook lock:lock',48:'cup:water ports:port',
   49:'cup:water ports:port',51:'dial:dial base:body',
   52:'hose:hose bag:bag',53:'base:seal grid:grid',54:'hose:hose cuff:port',
   55:'base:port branch:branch',56:'base:grasp blades:blade',57:'tank:tank port:port',
   58:'port:port base:water',59:'bag:bag mask:mask'
 };
 for(const [i,j] of [[3,1],[33,27],[34,32],[35,18],[38,37],[39,37],[41,40],[50,49]])designs[i]=designs[j];
 for(const i of [9,10,11,12]){
   const side=i===9?'L':'R';
   designs[i]='lamp'+side+':light '+(i%2?'base:mobile':'armL:arm');

 }
 const additional={
   0:'rails:rail padRight:foot',1:'headBack:head footRight:foot',2:'headBack:head column:column',3:'headBack:head footLeft:foot',
   4:'gauges:gauge absorber:absorber',5:'flow:flow absorber:absorber',6:'gauges:gauge',7:'glass:tank',
   8:'base:ceiling handle:control',13:'rails:rail column:column',14:'wheels:wheel pedal:pedal',15:'wheels:wheel pedal:pedal',
   19:'base:shaft',20:'jaw:jaw',22:'base:body',24:'rod:shaft',25:'rod:shaft',26:'base:body',27:'knob:lock',28:'mount:clamp',
   29:'roller:upper armL:lever',30:'base:body',33:'knob:lock',37:'cuff:port',38:'cuff:port trapB:trap',39:'cuff:port',45:'minus:minus',
   51:'port:port tank:tank',52:'cuff:port',57:'gauge:gauge',59:'hose:hose'
 };
 for(const i of [9,10,11,12])additional[i]='handle'+(i===9?'L':'R')+':grasp '+(i%2?'arm'+(i===9?'L':'R')+':arm':'base:ceiling');
 for(const [i,extra] of Object.entries(additional))designs[i]+=' '+extra;
 const anchors={
  29:{cushion:[-176,-1,223],base:[-230,-32,99],roller:[85,222,295],armL:[-154,-110,192]},
  48:{cup:[-63,32,-55],ports:[36,-24,65]},
  0:{padHeadBack:[-1129,777,30],padBack:[-650,777,94],pad:[-70,778,0],padLeft:[681,775,-137],padRight:[661,775,137],
     rails:[70,707,276],railsRight:[571,707,275],deck:[-214,709,186],frame:[0,642,190],column:[118,376,176],base:[-305,119,135],
     hingeBack:[-969,690,190],near:[-167,792,411],nearBack:[-588,873,241],nearRight:[587,947,348],
     pole:[-999,1240,222],standBack:[-877,1253,-315],remote:[-445,639,366],leadBack:[-361,255,346]},
  1:{back:[-580,28,110],column:[52,-385,166],headBack:[-1012,30,0],seat:[0,30,106],footLeft:[672,30,-147],footRight:[672,30,147],railBack:[-520,-52,278],base:[287,-681,206]},
  2:{back:[-562,28,111],bootRight:[1180,132,242],headBack:[-967,29,0],column:[62,-389,166],railBack:[-562,-52,295]},
  3:{back:[-420,330,165],headBack:[-610,670,60],column:[58,-388,166],footLeft:[592,-5,-144],footRight:[348,-369,144],railBack:[-441,320,295]},
  4:{flow:[-125,128,125],vapor:[22,157,96],gauges:[84,-22,144],tray:[103,-71,211],drawers:[29,-272,134],absorber:[-221,-212,162],base:[197,-506,164]},
  6:{flow:[-56,141,75],vapor:[100,207,119],gauges:[-106,-49,132]},
  5:{frame:[310,221,-33],tray:[91,-40,247],drawers:[126,-233,109],base:[290,-479,163]},
  7:{screen:[-62,-39,151],glass:[109,196,32],bellows:[0,257,91]},
  9:{lampL:[-498,-175,192],handleL:[-498,-331,44]},
  10:{lampR:[550,-385,58],handleR:[427,-537,69]},
  11:{lampR:[498,-175,192],handleR:[498,-331,44]},
  12:{lampR:[550,-385,58],handleR:[427,-537,69]},
  13:{seat:[8,32,80],base:[257,-666,227]},
  14:{top:[-384,13,118],scissors:[0,-319,308],wheels:[504,-623,257],pedal:[537,-568,0]},
  42:{port:[-68,68,119],tank:[0,-88,65]},
  45:{plus:[63,94,38],base:[0,-21,59],minus:[-63,94,38]},
  51:{dial:[0,64,111],base:[-77,-27,73],port:[43,-10,-98],tank:[0,-90,132]},
  47:{hooks:[129,-239,74],lock:[95,-166,65]},
  20:{base:[-19,17,31],lever:[-95,-31,3],jaw:[68,-38,16]},
  22:{cord:[-105,-91,-10],keys:[-78,24,28],base:[145,46,18]},
  24:{rod:[192,55,10]},
  25:{rod:[-128,119,26]},
  37:{hose:[42,-157,11],trap:[377,-48,15],cuff:[409,-389,8]},
  38:{hose:[128,-135,10],trap:[256,-39,18],trapB:[275,-115,-9],cuff:[404,-362,18]},
  39:{hose:[221,-397,16],trap:[74,-66,21],cuff:[447,-170,12]},
  40:{hose:[160,-327,40],cuff:[420,-55,28]},41:{hose:[424,-417,4],cuff:[311,-26,22]}
 };
 const maps=Object.fromEntries(Object.entries(designs).map(([id,row])=>[id,row.split(' ').map(s=>s.split(':'))]));
 window.smsPartNames=(i,lang)=>maps[i].map(([,name])=>description(name,lang));
 window.smsOverview=window.smsPartNames;
 window.smsBindParts=(root,i,c,scale)=>{
   const meta=root.userData,meshes=new Map(),V=THREE.Vector3;
   for(const m of root.children)if(m.isMesh){
     const p=m.userData.piece;
     if(!meshes.has(p))meshes.set(p,[]);
     meshes.get(p).push(m);
   }
   meta.callouts=maps[i].map(([key,name],j)=>{
     const group=meshes.get(key);
     const source=anchors[i]?.[key]||smsParts[i]?.find(p=>p[0]===key)?.[1];
     let point;
     if(source)point=new V(...source).sub(c).multiplyScalar(scale);
     else if(i>=16&&j<2&&i!==22)point=meta.points[j].clone();
     else {
       const box=new THREE.Box3();
       for(const m of group)box.union(m.geometry.boundingBox);
       point=box.getCenter(new V());
     }
     // Snap to a real vertex of this assembly once. Projection then follows its rigid transform.
     let distance=Infinity,target;
     const vertex=new V(),pin=new V();
     for(const mesh of group){
       const a=mesh.geometry.attributes.position,step=Math.max(1,Math.floor(a.count/2500));
       for(let k=0;k<a.count;k+=step){
         vertex.fromBufferAttribute(a,k);
         const d=vertex.distanceToSquared(point);
         if(d<distance){distance=d;target=mesh;pin.copy(vertex)}
       }
     }
     return {name,key,target,pin};
   });
 };
 // Project into either a product canvas, a home-page figure or the full-screen viewer.
 window.smsDiagram=host=>{
   const layer=document.createElement('div');
   layer.className='piece-map';layer.hidden=true;host.append(layer);
   let signature='',rows=[];
   function hide(){if(!layer.hidden)layer.hidden=true}
   function draw(meta,cam,w,h,lang,rect={left:0,top:0,width:w,height:h}){
     const W=rect.width,H=rect.height;
     if(!W||!H||meta.explode>.001||(meta.demo&&meta.demo.mode!=='normal'))return hide();
     const entries=meta.callouts;
     const stamp=[meta.index,lang,Math.round(W),Math.round(H)].join('/');
     if(stamp!==signature){
       signature=stamp;
       layer.innerHTML='<svg aria-hidden="true">'+entries.map(()=>'<path/>').join('')+'</svg>';
       const paths=layer.querySelectorAll('path');
       rows=entries.map((item,j)=>{
         const label=document.createElement('span');
         label.textContent=description(item.name,lang);label.dataset.part=item.key;
         layer.append(label);
         return {label,line:paths[j],pos:new THREE.Vector3()};
       });
       layer.style.width=W+'px';layer.style.height=H+'px';
       const perSide=Math.ceil(rows.length/2),gap=H/perSide;
       layer.style.setProperty('--piece-size',Math.max(8,Math.min(gap*.37,W*.029,13))+'px');
       layer.style.setProperty('--piece-width',Math.min(W*(entries.length>4?.275:.37),173)+'px');
     }
     if(host===document.body||host.closest('#viewer'))layer.style.transform='translate('+rect.left+'px,'+rect.top+'px)';
     layer.hidden=false;
     rows.forEach((item,j)=>{
       const {target,pin}=entries[j];
       item.pos.copy(pin);
       const v=item.pos.applyMatrix4(target.matrix).project(cam);
       item.x=(v.x+1)*w/2-rect.left;
       item.y=(1-v.y)*h/2-rect.top;
       const out=!target.visible||v.z>1||v.z< -1||item.x<0||item.y<0||item.x>W||item.y>H;
       item.line.style.display=out?'none':'';
       item.label.hidden=out;
     });
     const ordered=rows.filter(r=>!r.label.hidden).sort((a,b)=>a.x-b.x);
     const split=Math.ceil(ordered.length/2);
     [ordered.slice(0,split),ordered.slice(split)].forEach((side,right)=>{
       side.sort((a,b)=>a.y-b.y);
       side.forEach(({label,line,x,y},j)=>{
         const pos=side.length===1?(right?.85:.15):(j===0?.1:.9);
         const sy=pos*H;
         label.style.top=sy+'px';label.dataset.side=right?'r':'l';
       });
     });
     for(const {label,line,x,y} of ordered){
       const right=label.dataset.side==='r',a=right?W-label.offsetWidth-3:label.offsetWidth+3;
       const b=parseFloat(label.style.top),join=a+(x-a)*.23;
       const len=Math.max(.1,Math.hypot(x-join,y-b)),dx=(x-join)/len,dy=(y-b)/len;
       const u=x-6*dx,v=y-6*dy;
       line.setAttribute('d','M'+a+' '+b+' H'+join+' L'+x+' '+y+' M'+(u-2.8*dy)+' '+(v+2.8*dx)+' L'+x+' '+y+' '+(u+2.8*dy)+' '+(v-2.8*dx));
     }
   }
   return {draw,hide};
 };
})();
