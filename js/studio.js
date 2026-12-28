// Anchors in model coordinates (+Y up). One definition drives both viewers.
window.smsParts={
  0:[
    ['pole',[-999,1240,222],'Paslanmaz çelik çubuk|Stainless steel rod|Стальная стойка'],
    ['padBack',[-650,776,93],'Dikişsiz poliüretan minder|Seamless polyurethane pad|Бесшовный ПУ матрас'],
    ['remote',[-445,639,366],'Kontrol kumandası|Hand control|Пульт управления'],
    ['railsRight',[571,707,275],'Paslanmaz çelik yan ray|Stainless steel side rail|Стальная рейка']
  ],
  5:[
    ['flow',[-8,206,53],'Akış ölçer|Flowmeter|Расходомер'],
    ['screen',[182,400,70],'Kontrol ekranı|Control display|Дисплей управления'],
    ['absorber',[-195,-266,180],'CO₂ absorberi|CO₂ absorber|Абсорбер CO₂'],
    ['vapor',[111,219,-18],'Vaporizatör|Vaporiser|Испаритель']
  ],
  8:[
    ['arm',[-205,71,-143],'Mafsallı kol|Jointed arm|Шарнирный рычаг'],
    ['base',[7,143,-178],'Tavan bağlantısı|Ceiling mount|Крепление'],
    ['handle',[235,-55,182],'Kontrol paneli|Control panel|Панель управления'],
    ['led',[246,-118,98],'LED modülü|LED module|Светодиоды']
  ],
  13:[
    ['foot',[-443,20,0],'Ayak minderi|Foot cushion|Подушка для ног'],
    ['back',[388,262,0],'Sırt minderi|Backrest|Спинка'],
    ['rails',[0,-52,323],'Paslanmaz çelik yan ray|Stainless steel side rail|Стальная рейка'],
    ['column',[0,-390,187],'Yükseltme kolonu|Lift column|Колонна']
  ],
  15:[
    ['top',[-384,7,118],'Röntgen tablası|X-ray tabletop|Столешница'],
    ['scissors',[0,-319,308],'Makaslı mekanizma|Scissor lift|Подъёмник'],
    ['wheels',[-493,-653,257],'Tekerlek|Castor|Колесо'],
    ['pedal',[526,-568,0],'Ayak pedalı|Foot pedal|Педаль']
  ],
  22:[
    ['keys',[-78,24,28],'Kontrol tuşları|Control keys|Клавиши'],
    ['keys',[132,0,24],'Ön panel|Faceplate|Лицевая панель'],
    ['cord',[-105,-91,-10],'Spiral kablo|Coiled cable|Витой кабель'],
    ['base',[145,46,18],'Kumanda gövdesi|Handset housing|Корпус пульта']
  ]
};
(()=>{
 const T=window.THREE;
// Two fixed points on each smaller accessory, in the same coordinate system.
const lock='Sıkma düğmesi|Locking knob|Фиксатор',join='Bağlantı ucu|Connector|Штуцер',bag='Balon gövdesi|Bag body|Мешок';
const accessories={
  16:[[209,0,0],'Çerçeve kolu|Frame arm|Рама',[0,-331,41],lock],
  17:[[-62,77,81],'Baş minderi|Head cushion|Подушка',[0,-198,65],lock],
  19:[[-86,43,33],'Diz minderi|Knee pad|Подушка колена',[149,-180,39],lock],
  26:[[-54,44,40],'2 × 5 tuş takımı|2 × 5 keypad|Клавиши 2 × 5',[205,0,12],'Kablo çıkışı|Cable outlet|Вывод кабеля'],
  29:[[-80,122,44],'Üst minder|Upper pad|Верхняя подушка',[0,-198,65],lock],
  36:[[-65,13,89],'Destek minderi|Support pad|Подушка опоры',[0,-198,65],lock],
  42:[[-31,60,104],join,[0,-88,65],'Absorber haznesi|Absorber chamber|Камера абсорбера'],
  43:[[0,155,22],join,[20,-32,77],bag],
  44:[[0,35,-127],join,[-40,-99,0],'Maske kenarı|Mask rim|Ободок маски'],
  45:[[-39,141,37],'Artı kutup|Positive terminal|Плюсовая клемма',[100,-20,59],'Batarya gövdesi|Battery case|Корпус аккумулятора'],
  46:[[-106,24,-89],'Sensör gövdesi|Sensor body|Корпус датчика',[177,-44,0],join],
  47:[[-245,-142,45],'Askı bağlantısı|Hanger joint|Шарнир',[0,-353,45],lock],
  51:[[0,62,110],'Ayar düğmesi|Control dial|Регулятор',[0,-103,139],'Alt gövde|Lower housing|Нижний корпус'],
  52:[[-29,117,-13],'Devre hortumu|Circuit hose|Шланг',[-76,-74,24],bag],
  53:[[-89,105,0],'Conta|Seal|Уплотнение',[0,-106,13],'Izgara|Grid|Решётка'],
  54:[[-20,-33,13],'Esnek hortum|Flexible hose|Гибкая трубка',[35,-233,12],join],
  55:[[0,54,52],'T bağlantı|T-piece|Тройник',[0,-121,9],'Y bağlantı|Y-piece|Тройник Y'],
  56:[[-175,-50,28],'Sap|Handle|Рукоятка',[80,-130,31],'Bıçak|Blade|Клинок'],
  57:[[-15,91,45],'Üst hazne|Upper chamber|Верхняя камера',[55,-58,122],join],
  58:[[-72,87,-17],join,[0,-60,57],'Su haznesi|Water chamber|Влагосборник'],
  59:[[-45,76,69],bag,[132,-94,12],join]
};
for(const [id,r] of [[18,52],[35,68]])accessories[id]=[[-r,r*.47,0],'Baş minderi|Head cushion|Подушка',[r*.58,r*.35,0],'İç halka|Inner ring|Внутренний ободок'];
for(const [id,w] of [[32,107],[34,194]])accessories[id]=[[0,80,8],'Kemer|Strap|Ремень',[w-21,-44,25],'Toka|Buckle|Пряжка'];
for(const [id,[p,a,q,b]] of Object.entries(accessories))smsParts[id]=[['',p,a],['',q,b]];
 if(!T)return;
 const V=(...p)=>new T.Vector3(...p);
 // Offsets in the front view, not random offsets per triangle or per material.
 const layout={
   0:{padHeadBack:[-.24,.71],deckHeadBack:[-.23,.18],padRight:[.15,.55,.18],padLeft:[.15,.73,-.18],hingeBack:[0,.04],standBack:[-.16,.44,-.21],leadBack:[-.73,-.29,.24],base:[-.13,-.42],column:[0,-.1],frame:[0,.04],carriage:[0,.04],deck:[0,.21],pad:[0,.64],rails:[.24,-.11,.25],near:[.49,.19,.28],far:[-.38,.31,-.28],pole:[-.35,.23],remote:[-.73,-.29,.24],pcb:[.43,-1.2]},
   5:{base:[0,-.32],frame:[0,.01],drawers:[.62,-.25],tray:[.46,.01,.25],screen:[.23,.39],monitorBellows:[.23,.39],flow:[-.7,.32],vapor:[.93,.2],absorber:[-.52,-.13],pcb:[-1.06,-.02]},
   8:{base:[.33,.36],arm:[-.19,.25],joint:[-.32,.07],head:[.06,.07],led:[.36,-.52],handle:[-.39,-.59,.19],pcb:[-.94,-.68]},
   13:{base:[0,-.35],column:[.03,-.08],seat:[0,.39],foot:[-.51,.35],back:[.33,.3],deck:[-.18,.13],rails:[-.56,-.03,.21],pcb:[.93,-.48]},
   15:{top:[0,.51],deck:[0,.21],frame:[0,-.24],wheels:[0,-.52],scissors:[0,0],piston:[.29,.04],pedal:[.52,-.03]},
   22:{base:[.56,-.43],keys:[-.13,.87,.11],cord:[-.59,-.78],pcb:[-.78,.15]}
 };
 // Illustrative electronics, not a reverse-engineered service diagram.
 function electronics(){
   const group=new T.Group(),batches=new Map();
   function put(color,x,y,z,w,h,d,cylinder=false){
     const g=cylinder?new T.CylinderGeometry(w,w,d,20).rotateX(Math.PI/2):new T.BoxGeometry(w,h,d);
     if(!batches.has(color))batches.set(color,[]);
     batches.get(color).push(g.translate(x,y,z));
   }
   const gold=0xd6a04d,tin=0xa4b1ba,black=0x171c23;
   put(0x05765c,0,0,0,.68,.407,.024);
   for(const x of [-.31,.31])for(const y of [-.17,.17]){
     put(gold,x,y,.014,.018,0,.005,true);put(black,x,y,.017,.011,0,.004,true);
   }
   for(let j=0;j<14;j++){
     const x=-.24+j*.035;
     put(0x76b077,x,0,.013,.004,.29,.002);
     put(tin,x,.162,.028,.018,.043,.028);
     put(gold,x,-.178,.013,.02,.05,.003);
   }
   for(const [x,y] of [[-.154,.04],[.038,.04],[.038,-.09]]){
     put(black,x,y,.037,.125,.085,.044);
     for(let j=-3;j<=3;j++)for(const s of [-1,1])put(tin,x+.016*j,y+.048*s,.023,.009,.022,.018);
   }
   for(let i=0;i<4;i++){
     const x=.175+.087*(i%2),y=.074-.098*Math.floor(i/2);
     put(0x163357,x,y,.065,.037,0,.102,true);put(tin,x,y,.118,.031,0,.004,true);
     put(0xe1ebdc,-.267+i*.056,-.091,.034,.041,.076,.041);
   }
   put(0x1987b5,.217,-.109,.05,.165,.055,.078);
   for(let j=0;j<4;j++)put(tin,.153+j*.042,-.109,.092,.013,0,.007,true);
   // Vias, passives and the pins of the controller package.
   for(let j=0;j<18;j++){
     const x=-.296+j*.033;
     put(gold,x,.128,.016,.0045,0,.003,true);
     put(black,x,.128,.018,.0025,0,.003,true);
   }
   for(let j=0;j<6;j++){
     const y=.09-j*.033;
     put(0xf0d39b,-.269,y,.023,.031,.015,.012);
     for(const s of [-1,1])put(tin,-.269+s*.016,y,.023,.006,.016,.014);
   }
   for(const [color,parts] of batches){
     const mat=new T.MeshStandardMaterial({color,roughness:.36,metalness:color===gold||color===tin?.72:.13});
     mat.userData.local=true;
     const mesh=new T.Mesh(T.mergeGeometries(parts),mat);
     mesh.castShadow=mesh.receiveShadow=true;
     group.add(mesh);
   }
   return group;
 }
 window.smsBoard=electronics;
 window.smsConfigure=(root,index,c,scale)=>{
   const data=root.userData, specs=smsParts[index];
   if(specs)data.points=specs.map(([,p])=>V(...p).sub(c).multiplyScalar(scale));
   // Board centre in the unscaled model.
   const mount={
     0:[-358,59,0],
     1:[-245,-706,0],
     2:[-245,-706,0],
     3:[-245,-706,0],
     5:[175,400,26],
     7:[-62,-39,81],
     13:[-256,-671,0]
   }[index];
   if(!layout[index]&&!mount)return;
   const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),-data.heading);
   const shifts=layout[index]||{},byPart=new Map();
   if(layout[index])for(const mesh of root.children){
     const exact=String(mesh.userData.piece),name=exact.replace(/(HeadBack|Back|Left|Right)$/,'');
     byPart.set(exact,mesh);
     mesh.userData.shift=V(...(shifts[exact]||shifts[name]||[0,0])).applyQuaternion(q);
   }
   if(layout[index])data.targets=specs.map(([name])=>byPart.get(name));
   if(shifts.pcb||mount){
     const board=electronics();
     board.visible=false;root.add(board);
     board.rotation.set(-.13,-data.heading+.14,-.07,'YXZ');
     const facing=board.quaternion.clone(),origin=V();
     if(mount){
       const [x,y,z]=mount;
       origin.set(x,y,z).sub(c).multiplyScalar(scale);
     }
     const dest=V(...(shifts.pcb||[.94,-.36]),.35).applyQuaternion(q);
     data.board=board;
     data.moveBoard=a=>{
       const f=Math.max(0,Math.min(1,(a-.12)/.77));
       board.visible=f>0;
       board.quaternion.copy(facing);
       board.position.copy(origin).lerp(dest,f);
       board.scale.setScalar(f*(index===22?1.17:1));
     };
   }
 };
})();
// Preserve rigid assemblies when batching by material for the two viewers.
window.smsPack=function(parts){
 const group=new Map();
 for(const g of parts){
   const cell=g.userData.section||'base';
   if(!group.has(cell))group.set(cell,[]);
   group.get(cell).push(g);
 }
 return group;
};
// All positions and label anchors are normalized once, before the camera moves.
window.smsFinishModel=function(root,index,heading,elevation,pins){
 const T=THREE,box=new T.Box3().setFromObject(root),c=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
 const scale=2/Math.max(size.x,size.y,size.z);
 size.multiplyScalar(scale);
 const points=pins?.map(p=>new T.Vector3(...p).sub(c).multiplyScalar(scale))||[new T.Vector3(),new T.Vector3()];
 let radius2=0;
 const best=[Infinity,Infinity],p=new T.Vector3();
 for(const mesh of root.children){
   const g=mesh.geometry;
   g.translate(-c.x,-c.y,-c.z).scale(scale,scale,scale);
   const a=g.attributes.position;
   for(let j=0;j<a.count;j++){
     p.fromBufferAttribute(a,j);
     radius2=Math.max(radius2,p.lengthSq());
     if(!pins)for(let k=0;k<2;k++){
       const side=k?.2:-.2;
       const score=(p.x/size.x-side)**2+(p.y/size.y+side)**2+.36*(p.z/size.z-.5)**2;
       if(score<best[k]){points[k].copy(p);best[k]=score}
     }
   }
 }
 const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),elevation).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),heading));
 const oriented=new T.Box3().makeEmpty();
 for(const child of root.children){
   const a=child.geometry.attributes.position;
   for(let j=0;j<a.count;j++)oriented.expandByPoint(p.fromBufferAttribute(a,j).applyQuaternion(q));
 }
 const bounds=oriented.getSize(p);
 root.userData={center:c,scale,floor:-size.y/2-.002,index,heading,elevation,points,w:bounds.x*1.07,h:bounds.y*1.05,diameter:2*Math.sqrt(radius2),yaw:.22,pitch:.115};
 smsConfigure(root,index,c,scale);
 window.smsRig?.(root,index,c,scale);
 if(root.userData.rig)window.smsBindParts(root,index,c,scale);
 return root;
};
window.smsReleaseModel=function(root){
 root.userData.release?.();
 root.userData.accents?.forEach(m=>m.dispose());
 root.traverse(m=>{
  if(!m.isMesh)return;
  if(m.userData.shell)m.material=m.userData.shell;
  m.geometry.dispose();
  if(m.material.userData.local){m.material.map?.dispose();m.material.dispose()}
 });
 const contact=root.userData.contact;
 if(contact){contact.geometry.dispose();contact.material.map.dispose();contact.material.dispose()}
 root.userData.light?.shadow.dispose();
};
// Bake the actual lowest surfaces into a soft contact mask. The projection
// follows the model's footprint from every camera angle without another pass.
function footprint(root){
 const T=THREE,sz=window.smsBudget?.small?128:256,span=2.8;
 const stamp=document.createElement('canvas');stamp.width=stamp.height=sz;
 const pen=stamp.getContext('2d'),cut=root.userData.floor+.082;
 pen.translate(sz/2,sz/2);pen.scale(sz/span,sz/span);
 pen.fillStyle='#000';
 // CNC feet are inside a scaled, batched subassembly.
 for(const [x,z,r] of root.userData.feet||[]){
   pen.beginPath();pen.arc(x,z,r,0,2*Math.PI);pen.fill();
 }
 for(const m of root.children){
   if(!m.visible||!m.isMesh||m.isInstancedMesh||m.material.transparent)continue;
   const g=m.geometry,p=g.attributes.position,ix=g.index?.array;
   if(!g.boundingBox)g.computeBoundingBox();
   if(g.boundingBox.min.y>cut)continue;
   const count=ix?ix.length:p.count;
   pen.beginPath();
   for(let k=0;k<count;k+=3){
     const a=ix?ix[k]:k,b=ix?ix[k+1]:k+1,c=ix?ix[k+2]:k+2;
     if(Math.min(p.getY(a),p.getY(b),p.getY(c))>cut)continue;
     // Keep projected top and bottom faces from cancelling each other.
     const ax=p.getX(a),az=p.getZ(a),bx=p.getX(b),bz=p.getZ(b),cx=p.getX(c),cz=p.getZ(c);
     if((bx-ax)*(cz-az)<=(bz-az)*(cx-ax))continue;
     pen.moveTo(ax,az);pen.lineTo(bx,bz);pen.lineTo(cx,cz);pen.closePath();
   }
   pen.fill();
 }
 const mask=document.createElement('canvas');mask.width=mask.height=sz;
 const out=mask.getContext('2d');
 for(const [f,alpha] of [[.049,.34],[.012,.48],[.004,.68]]){
   out.filter='blur('+Math.max(.7,sz*f)+'px)';out.globalAlpha=alpha;out.drawImage(stamp,0,0);
 }
 const texture=new T.CanvasTexture(mask);
 const mat=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false});
 const contact=new T.Mesh(new T.PlaneGeometry(span,span).rotateX(-Math.PI/2),mat);
 contact.position.y=root.userData.floor+.0001;
 return contact;
}
window.smsStudio=function(renderer){
 const T=THREE;
 let prepared=false;
 const floor=new T.Mesh(new T.PlaneGeometry(5.6,5.6).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:.27,depthWrite:false}));
 floor.receiveShadow=true;
 floor.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 shadowUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshadowUV=uv-.5;');
   shader.fragmentShader='varying vec2 shadowUV;\n'+shader.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.a*=1.-smoothstep(.19,.48,length(shadowUV));\n#include <tonemapping_fragment>');
 };
 const camera=new T.PerspectiveCamera(20,1,.04,80),scene=new T.Scene();
 // The moving reflector does not disturb the static key shadow map.
 const strip=new T.DirectionalLight(0xc9eaff,.5);scene.add(strip);
 function accents(model,meta){
   const changed=[];
   for(const m of model.children){
     if(!m.isMesh||!m.visible)continue;
     const diff=meta.differences?.has(m.userData.piece);
     const strength=diff ? .31 : meta.spot===m.userData.piece?meta.focusLight:0;
     if(!strength)continue;
     const mat=m.material;
     const cache=meta.accents??=new Map();
     if(!cache.has(mat)){
       const copy=mat.clone();
       copy.onBeforeCompile=mat.onBeforeCompile;cache.set(mat,copy);
     }
     const copy=cache.get(mat);
     copy.color.copy(mat.color);
     if(diff)copy.color.lerp(new T.Color(meta.tone),.39);
     else copy.color.multiplyScalar(1+.17*strength);
     if(copy.emissive){
       copy.emissive.setHex(diff?meta.tone:0xbbe7ff);
       copy.emissiveIntensity=strength*(diff ? .42 : .029);
     }
     changed.push([m,mat]);m.material=copy;
   }
   return changed;
 }
 function prepare(){
 prepared=true;
 smsEnvironment(renderer,scene);
 }
 function light(){
 const key=new T.DirectionalLight(0xfff8f0,1.85);
key.position.set(-3.3,6,3.4);key.castShadow=true;
const res=window.smsBudget?.small?512:1024;key.shadow.mapSize.set(res,res);Object.assign(key.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:1,far:15});
key.shadow.normalBias=.0012;key.shadow.bias=-.00013;key.shadow.radius=window.smsBudget?.small?2.25:3.75;key.shadow.camera.updateProjectionMatrix();

 key.shadow.autoUpdate=false;key.shadow.needsUpdate=true;
 return key;
 }
 return function draw(model,W,H,pixels,yaw,pitch,x=0,y=0,brightness=1){
   if(!prepared)prepare();
   const meta=model.userData, key=meta.light??=light();
   const amount=meta.explode||0;
   if(meta.rig)meta.rig(amount,key);
   else if(meta.was!==amount){
     for(const m of model.children)if(m.userData.shift)m.position.copy(m.userData.shift).multiplyScalar(amount);
     meta.moveBoard?.(amount);
     meta.was=amount;key.shadow.needsUpdate=true;
   }
   const old=renderer.toneMapping,exp=renderer.toneMappingExposure,shadow=renderer.shadowMap.enabled;
   renderer.shadowMap.enabled=true;
   renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05*brightness;
   const sweep=meta.sweep||0,angle=yaw+meta.heading;
   strip.position.set(4.3*Math.sin(angle*1.24+sweep*2.15-1.9),1.6+sweep*1.5,4.3*Math.cos(angle*1.24+sweep*2.15-1.9));
   strip.intensity=.24+sweep*.66;
   key.intensity=1.74+.31*sweep;
   const distance=6.2;
   camera.rotation.set(-pitch,-(yaw+meta.heading),0,'YXZ');
   camera.position.set(0,0,distance).applyQuaternion(camera.quaternion);
   if(meta.inspectionMix)camera.position.addScaledVector(meta.inspectionPoint,meta.inspectionMix);
   camera.zoom=2*distance*Math.tan(Math.PI/18)*pixels/H;
   camera.setViewOffset(W,H,-x,y,W,H);
   const grounded=meta.floor!==undefined&&![8,10,12].includes(meta.index)&&pitch>.045&&pitch<Math.PI/2&&!amount;
   if(grounded){
     floor.position.y=meta.floor;
     const fade=Math.min(1,(pitch-.045)*8);
     floor.material.opacity=(meta.index<16?.24:.15)*fade;
     const contact=meta.contact??=footprint(model);
     contact.material.opacity=.9*fade;
     scene.add(floor,contact);
   }
   scene.add(model,key);
   if(!renderer.autoClear)renderer.clearDepth();
   const changed=meta.spot||meta.differences?accents(model,meta):[];
   try{renderer.render(scene,camera)}
   finally{for(const [mesh,material] of changed)mesh.material=material}
   scene.remove(model,key,floor);
   if(grounded)scene.remove(meta.contact);
   renderer.toneMapping=old;renderer.toneMappingExposure=exp;renderer.shadowMap.enabled=shadow;
   return camera;
 };
};

window.smsEnvironment=function(renderer,scene){
 const T=THREE;
 const room=new T.Scene();
room.background=new T.Color(.075,.093,.129);
function panel(pos,w,h,c){
 const material=new T.MeshBasicMaterial({color:new T.Color(...c),side:T.DoubleSide});
 const m=new T.Mesh(new T.PlaneGeometry(w,h),material);
 m.position.set(...pos);m.lookAt(0,0,0);room.add(m);
}
// Large ceiling diffuser, two vertical strips, flags, and neutral floor.
panel([0,-6,0],20,19,[.235,.245,.27]);
panel([0,6,-1],9,6,[1.65,1.74,1.89]);
panel([-5,3,3],3.8,6.1,[5.2,5.15,5.1]);
panel([-6,.6,-3],1.5,8,[2.4,2.6,2.7]);
panel([6,2,1.7],3,6,[2.95,3.1,3.35]);
panel([3,1,-6],4,6.5,[3.5,3.45,3.4]);
// Dark flags separate the reflections of the strip lights on polished edges.
panel([0,.5,6],4,3.8,[.04,.04,.04]);
panel([-.9,-.56,4.8],5.5,.28,[1.32,1.48,1.69]);
panel([2.2,1,-4.4],.29,5.4,[5,5.4,6.2]);
panel([-3.5,-.18,1.65],.27,4.6,[.012,.017,.024]);
panel([4.1,-.22,-1.9],.85,5,[.012,.02,.04]);
panel([-1.2,3.8,-1.3],6.2,.33,[4,4.1,4.25]);
panel([1.8,.8,5.5],.44,4,[3.4,3.33,3.3]);
panel([-2,.1,-4],1.9,4,[.016,.016,.016]);
panel([0,2.7,5],8,1,[1.15,1.2,1.3]);
const gen=new T.PMREMGenerator(renderer),env=gen.fromScene(room,.025,.1,40,{size:256});
scene.environment=env.texture;scene.environmentIntensity=.72;
gen.dispose();room.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});
 const rim=new T.DirectionalLight(0xd6ecff,1.56);
 rim.position.set(3.8,3,-4);scene.add(rim);
 renderer.shadowMap.type=T.PCFShadowMap;
 return env;
 };
