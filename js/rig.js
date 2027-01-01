// Normalised model coordinates. Each frame starts from the manufactured rest pose.
(()=>{
 function init(){
 if(!window.THREE)return;
 const T=THREE,V=(...a)=>new T.Vector3(...a),X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
 function display(){
   // A simulated monitor, with a delayed optical pulse below the ECG.
   const c=document.createElement('canvas');c.width=768;c.height=352;
   const pen=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
   map.generateMipmaps=false;map.minFilter=T.LinearFilter;
   const mat=new T.MeshBasicMaterial({map,toneMapped:false,transparent:true,depthWrite:false});
   const emerald='#52f7b0',cyan='#50ceff',period=60/72;
   const bump=(u,p,w)=>Math.exp(-.5*((u-p)/w)**2);
   const ecg=u=>.122*bump(u,.145,.028)-.138*bump(u,.284,.011)+
     1.03*bump(u,.316,.011)-.26*bump(u,.35,.014)+.26*bump(u,.59,.066);
   const pulse=u=>.81*bump(u,.55,u<.55?.053:.105)+.23*bump(u,.747,.045)+.08*bump(u,.87,.056);
   const traces=[ecg,pulse].map(fn=>Float32Array.from({length:1024},(_,n)=>fn(n/1024)));
   let last=-1;
   return {mat,plot(t){
     const frame=Math.floor(t*30);if(last===frame)return;last=frame;
     pen.fillStyle='#031019';pen.fillRect(0,0,768,352);
     for(let x=10;x<636;x+=12)for(let y=10;y<350;y+=12){
       pen.fillStyle=x%60===10||y%60===10?'#184050':'#0b2938';pen.fillRect(x,y,2,2);
     }
     pen.fillStyle='#123542';pen.fillRect(642,0,2,352);pen.fillRect(0,180,768,1);
     pen.lineCap=pen.lineJoin='round';
     for(let j=0;j<2;j++){
       const color=j?cyan:emerald;
       pen.fillStyle=color;pen.font='600 18px monospace';pen.fillText(j?'PLETH':'II',14,j?207:26);
       pen.fillText(j?'SpO2 %':'HR bpm',662,j?226:51);
       pen.font='bold 70px monospace';pen.fillText(j?'98':'72',658,j?302:128);
       pen.beginPath();pen.strokeStyle=color;pen.lineWidth=4;
       for(let x=0;x<=622;x++){
         const s=t+(x-622)*3.1/622,phase=s/period;
         const u=phase-Math.floor(phase);
         const y=(j?318:125)-traces[j][Math.floor(1024*u)]*(j?113:96)
           +2.2*Math.sin(s*1.56)+.34*Math.sin(s*112);
         pen.lineTo(10+x,y);
       }
       pen.stroke();
       pen.globalAlpha=.1;pen.lineWidth=9;pen.stroke();pen.globalAlpha=1;
     }
     map.needsUpdate=true;
   }};
 }
 window.smsRig=(root,i,center,scale)=>{
   const meta=root.userData,parts=[...root.children].filter(m=>m.isMesh);
   const local=(...a)=>V(...a).sub(center).multiplyScalar(scale);
   const lift=i<4||i===13,gas=i>=4&&i<=7,lamp=i>=8&&i<=12;
   const piece=m=>String(m.userData.piece);
   const groups=new Map();
   for(const m of parts){
     const p=piece(m);
     if(!groups.has(p))groups.set(p,new T.Box3());
     m.geometry.computeBoundingBox();
     groups.get(p).union(m.geometry.boundingBox);
     m.userData.shell=m.material;
   }
   // All meshes of one physical piece must share exactly the same offset.
   const shifts=new Map();
   if(i===20){
     // Travel in the original millimetre frame; the jaw and the lower
     // screw stay coaxial while the serrated faces disengage.
     shifts.set('base',V(0,0,0));
     shifts.set('lever',V(-49*scale,0,0));
     shifts.set('jaw',V(31*scale,0,0));
     shifts.set('screw',V(31*scale,-49*scale,0));
   }
   if(i===30){
     shifts.set('base',V(0,0,0));
     shifts.set('lever',V(42*scale,0,0));
     shifts.set('knob',V(0,36*scale,0));
   }
   // Slide the handgrips out of their bores before separating the two assemblies.
   if(i===21){
     shifts.set('grip',V(0,.3,0));
     shifts.set('clamp',V(0,-.3,0));
   }
   if(i===29){
     shifts.set('table',V(-.28,0,-.44));
     shifts.set('roller',V(0,.46,.15));
     shifts.set('base',V(0,0,0));
     for(const s of [-1,1]){
       shifts.set(s<0?'cushion':'saddleR',V(s*.26,.25,.44));
       shifts.set(s<0?'armL':'armR',V(s*.23,-.37,.25));
     }
   }
   if(i>=37&&i<=41){
     shifts.set('hose',V(0,0,0));
     shifts.set('trap',V(i===39?-.3:.19,.36,.11));
     shifts.set('trapB',V(.55,.13,.08));
     shifts.set('cuff',V(.32,i<39?-.29:.25,.2));
   }
   if(i===48){
     shifts.set('cup',V(-.25,.23,-.67));
     shifts.set('base',V(0,0,0));
     shifts.set('ports',V(.28,-.18,.66));
     shifts.set('outlet',V(.29,.26,-.58));
   }
   // Withdraw vertical posts along their bores before spreading the pads.
   if([16,24,25,27,31,33,36].includes(i)){
     const post=({16:'base',24:'rod',25:'rod',27:'support',31:'base',33:'support',36:'rod'})[i];
     shifts.set(post,V(0,.22,0));
     shifts.set(i===27||i===33?'base':'clamp',V(0,-.45,0));
     shifts.set('knob',V(0,-.45,.33));
     if(i===24)shifts.set('base',V(0,.52,0));
     if(i===25)shifts.set('cushion',V(.39,.22,0));
     if(i===36)shifts.set('cushion',V(.39,.22,.45));
   }
   if(i>=1&&i<=3){
     for(const [name,xyz] of Object.entries({
       base:[0,-.33,0],column:[0,-.08,0],lift:[0,.11,0],seat:[0,.45,0],
       back:[-.09,.5,0],headBack:[-.24,.6,0],railBack:[-.06,.2,.19],headRailBack:[-.22,.21,.19],
       plateBack:[-.09,.33,0],headPlateBack:[-.24,.34,0],traction:[.36,.03,0],
       bootLeft:[.36,.41,-.19],bootRight:[.36,.41,.19],
       footLeft:[.25,.62,-.18],footRight:[.22,.36,.22]
     }))shifts.set(name,V(...xyz));
   }
   for(const [j,m] of parts.entries()){
     if(m.userData.shift)continue;
     if(shifts.has(piece(m))){m.userData.shift=shifts.get(piece(m));continue}
     const dir=groups.get(piece(m)).getCenter(V());
     if(dir.lengthSq()<.009)dir.set(Math.cos(j*2.4),Math.sin(j*2.4),.3);
     const delta=dir.normalize().multiplyScalar(.31);
     for(const v of shifts.values())if(v.distanceTo(delta)<.14)delta.x+=.2;
     shifts.set(piece(m),delta);m.userData.shift=delta;
   }
   const axes=i===0?[[120,588,0],[-333,690,0],[211,690,0]]:i===13?[[0,-95,0],[270,8,0],[-254,-44,0]]:[[0,-106,0],[-255,-63,0],[i===3?290:249,-55,0]];
   const [pivot,back,feet]=axes.map(a=>local(...a));
   const extra=new T.Group();extra.visible=false;root.add(extra);
   let screen,bulbs,discs=[],floats=[],piston,ready=false,previous='';
   function mesh(g,color,pos,material){
     const mat=material||new T.MeshStandardMaterial({color,metalness:.68,roughness:.25});
     mat.userData.local=true;
     const m=new T.Mesh(g,mat);m.position.copy(pos);extra.add(m);return m;
   }
   function install(){
     ready=true;
     if(lift){
       const x=i===0?120:0,y=i===0?140:i===13?-618:-642;
       mesh(new T.CylinderGeometry(67*scale,67*scale,300*scale,40),0x507993,local(x,y+150,0));
       for(const dy of [14,266,292])mesh(new T.CylinderGeometry(76*scale,76*scale,11*scale,36),0xc7d9dd,local(x,y+dy,0));
       piston=mesh(new T.CylinderGeometry(39*scale,39*scale,338*scale,40),0xdaf3fc,local(x,y+282,0));
       for(const s of [-1,1]){
         const curve=new T.CatmullRomCurve3([[x,y+33,66*s],[x+89,y+74,100*s],[x+110,y+255,105*s],[x+12,y+426,43*s]].map(a=>local(...a)));
         mesh(new T.TubeGeometry(curve,32,7*scale,8),s>0?0x47afe8:0xe08d40,V());
       }
     }
     if(gas){
       if(i===5||i===7){
         screen=display();
         mesh(new T.PlaneGeometry((i===5?132:243)*scale,(i===5?68:143)*scale),null,i===5?local(169.36,400,73):local(-62,-39,152),screen.mat);
       }
       if(i!==7)for(const x of i===4?[-153,-125,-97]:i===5?[-39*.73,-8*.73,23*.73]:[-56,-2]){
         const r=(i===4?4.6:i===5?5.2:6.8)*scale;
         floats.push(mesh(new T.SphereGeometry(r,24,16),0xf7bc41,local(x,110,i===4?118:i===5?67:77)));
       };
     }
     if(lamp){
       const mobile=i===9||i===11;
       const faces=i===8?[[local(248,-104,89),V(-.23,-.829,.511),77]]:(mobile?[i===9?-1:1]:[-1,1]).map(s=>[local(s*(mobile?498:497),mobile?-245:-515,0),V(mobile?0:-s*.7,mobile?-.89:-.22,mobile?.45:.68).normalize(),mobile?180:s>0?140:177]);
       for(const [p,n,r] of faces){
         const len=scale*r*2.55,rad=r*scale;
         const beam=mesh(new T.CylinderGeometry(rad*.94,rad*.58,len,48,1,true),null,p.clone().addScaledVector(n,len/2+scale*16),new T.ShaderMaterial({
           uniforms:{power:{value:1}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
           vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
           fragmentShader:'varying vec2 v;uniform float power;void main(){gl_FragColor=vec4(.72,.9,1.,power*(.018+.11*v.y*v.y));}'
         }));
         beam.quaternion.setFromUnitVectors(Y,n.clone().negate());
         const pool=mesh(new T.PlaneGeometry(3*rad,3*rad),null,p.clone().addScaledVector(n,len+scale*16),new T.ShaderMaterial({
           uniforms:{power:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
           vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
           fragmentShader:'varying vec2 v;uniform float power;void main(){float r=distance(v,vec2(.5));gl_FragColor=vec4(.79,.92,1.,power*(1.-smoothstep(.0,.44,r))*.78);}'
         }));
         pool.quaternion.setFromUnitVectors(Z,n);
         discs.push(beam,pool);
       }
       bulbs=new T.MeshStandardMaterial({color:0xf6fdff,emissive:0xdafaff});bulbs.userData.local=true;
     }
   }
   function turn(m,point,axis,angle){
     const q=new T.Quaternion().setFromAxisAngle(axis,angle);
     m.position.sub(point).applyQuaternion(q).add(point);
     m.quaternion.premultiply(q);
   }
   // The cable follows the handset at one end and remains plugged into the base at the other.
   const wire=parts.find(m=>piece(m)==='leadBack');
   const rest=wire?.geometry.attributes.position.clone();
   function flexCable(active){
     const attr=wire.geometry.attributes.position;
     if(!active){attr.copyArray(rest.array)}
     else{
       wire.updateMatrix();
       const inverse=wire.matrix.clone().invert(),v=V(),fixed=V();
       for(let j=0;j<attr.count;j++){
         v.fromBufferAttribute(rest,j);
         const u=Math.min(1,Math.max(0,(j/attr.count-.04)/.87));
         v.lerp(fixed.copy(v).applyMatrix4(inverse),u*u*(3-2*u));
         attr.setXYZ(j,v.x,v.y,v.z);
       }
     }
     attr.needsUpdate=true;
   }
   const lampHinge=i===8?local(13,69,-178):local(0,-43,0);
   const next=local(-338,-39,-113);
   meta.rig=(amount,key)=>{
     const demo=meta.demo||{},run=demo.mode==='run',time=demo.time||0;
     const pose=run&&demo.pose;
     const state=[amount,demo.mode,time,demo.power,demo.angle,demo.axis,demo.footLeft,demo.footRight,pose&&Object.values(pose)].join(':');
     if(previous===state)return;
     previous=state;
     if(run&&!ready)install();
     const cycle=.5-.5*Math.cos(time*1.13);
     const motion=axis=>pose?(pose[axis]||0):run&&(demo.axis===axis||!demo.axis||demo.axis==='all')?cycle:0;
     const height=scale*116*motion('lift'),swing=demo.room?demo.angle??(run&&demo.power>0?.13*Math.sin(time*.68):0):.41*motion('arm');
     const tilt=motion(i<4?'trend':'tilt')*.115;
     // Roll around the long axis of the tabletop, before pitching the whole assembly.
     const lateral=pose?motion('lateral')*(i===0?.38:.29):run&&i<4&&(demo.axis==='all'||demo.axis==='lateral')
       ?Math.sin(time*1.13)*Math.min(1,time)*(demo.axis==='all'?.12:i===0?.38:.29):0;
     const slide=i===3?0:pose?motion('slide')*scale*(i===0?200:125):run&&i<4&&(demo.axis==='all'||demo.axis==='slide')
       ?scale*(i===0?200:125)*Math.sin(time*1.13):0;
     extra.visible=run&&(!demo.room||i===4);extra.position.setScalar(0);extra.quaternion.identity();
     if(piston)piston.position.y=local(0,(i===0?140:i===13?-618:-642)+282,0).y+height;
     if(screen&&run)screen.plot(time);
     floats.forEach((m,j)=>m.position.y=local(0,(i===4?126:i===5?196:170)+(i===4?42:49)*Math.sin(time*1.8+j*1.6),0).y);
     const power=run?(demo.power??.85):0;
     if(lamp&&ready){
       discs.forEach(m=>m.material.uniforms.power.value=power);
       bulbs.emissiveIntensity=power*(demo.room?5:3.5);
       if(demo.room){
         bulbs.color.setHex(power?0xf6fdff:0x627784);
         bulbs.emissive.setHex(i>=11?0xffdca3:0xe5faff);
       }
       if(i===8)turn(extra,next,Y,-swing*1.35);
       turn(extra,lampHinge,Y,swing);
     }
     for(const m of parts){
       const p=piece(m),a=m.userData;
       const emitter=a.shell===smsFinishMaterials.bulb||(demo.room&&/^lens/.test(p)&&a.shell===smsFinishMaterials.clear);
       m.material=run&&lamp&&emitter?bulbs:a.shell;
       m.position.copy(a.shift).multiplyScalar(amount);m.quaternion.identity();m.scale.setScalar(1);
       if(!run)continue;
       if(i===2&&/^boot(Left|Right)$/.test(p)){
         // Traction shoes slide independently inside stationary sleeves.
         m.position.y+=scale*103*(p==='bootLeft'?demo.footLeft||0:demo.footRight||0);
       }else if(lift&&p!=='base'&&p!=='traction'){
         if(p==='column'){
           const min=groups.get(p).min.y;
           m.scale.y=1+height/(groups.get(p).max.y-min);
           m.position.y=min*(1-m.scale.y);
         }else{
           if(/Back$|^back$|^pole$|^remote$/.test(p))turn(m,back,Z,(i===13?-.48:i===3?.76:-.53)*motion('back'));
           if(/Right$|Left$|^foot(Deck|Rails)?$/.test(p)){
             const side=/Right$/.test(p)?1:/Left$/.test(p)?-1:0;
             // Operating-table leaves are manual. Never drive them with the motor cycle.
             const manual=side>0?demo.footRight:demo.footLeft;
             const travel=i===3?(side>0?1.54:1.35):.92;
             turn(m,feet,Z,i===13?.24*motion('legs'):travel*(manual||0));
           }
           if(p!=='frame'&&p!=='lift')m.position.x+=slide;
           if(lateral)turn(m,pivot,X,lateral);
           turn(m,pivot,Z,tilt);m.position.y+=height;
         }
       }
       if(lamp&&p!=='base'){
         if(i===8&&p!=='arm')turn(m,next,Y,-swing*1.35);
         turn(m,lampHinge,Y,swing);
       }
       if(i===5&&p==='monitorBellows'){
         m.scale.y=1-.65*(.5-.5*Math.cos(time*1.65));
         m.position.y=groups.get(p).min.y*(1-m.scale.y);
       }
       if(i===7&&p==='bellows'){m.scale.y=1-.58*cycle;m.position.y=local(0,109,0).y*(1-m.scale.y)}
     }
     if(wire&&(run||meta.working))flexCable(run);
     const f=Math.max(0,(amount-.035)/.965);
     meta.moveBoard?.(f);
     if(meta.was!==amount||run||meta.working)key.shadow.needsUpdate=true;
     meta.was=amount;meta.working=run;
   };
   meta.release=()=>bulbs?.dispose();
 };
 }
 if(window.THREE)init();else document.addEventListener('DOMContentLoaded',init,{once:true});
})();
