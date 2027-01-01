const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const context={console};context.window=context;vm.createContext(context);
for(const file of ['assets/lib/three.min','js/studio','js/parts','js/precision','js/model-kit','js/models','js/accessories','js/instruments','js/room','js/rig']){
 vm.runInContext(fs.readFileSync(file+'.js','utf8'),context,{filename:file});
}
// Foam surface has a crowned top, flat underside and unit-length normals.
for(const up of [-1,1]){
 const g=context.smsCushion(625,53,530,15,up);
 g.computeBoundingBox();
 assert.ok(g.boundingBox.max.y-g.boundingBox.min.y>56);
 assert.equal(up===1?g.boundingBox.min.y:g.boundingBox.max.y,-up*26.5);
 const normal=new context.THREE.Vector3();
 for(let j=0;j<g.attributes.normal.count;j++){
   assert.ok(Math.abs(normal.fromBufferAttribute(g.attributes.normal,j).length()-1)<.00001);
 }
 g.dispose();
}
// The base flares only at the foot end. Both leg cuts must face the gap.
for(const [length,width,span] of [[1129,388,670],[924,408,620]]){
 const g=context.smsTableBase(length,width,span,100,4),v=g.attributes.position;
 const extent=[0,0];
 for(let j=0;j<v.count;j++){
   const side=+(v.getX(j)>0);
   extent[side]=Math.max(extent[side],Math.abs(v.getZ(j)));
 }
 assert.deepEqual(extent,[width/2,span/2]);
}
for(const side of [-1,1]){
 const g=context.smsLeaf(side,710,255,53,11),v=g.attributes.position;
 let outer=false;
 for(let j=0;j<v.count;j++)if(v.getX(j)<-340){
   assert.ok(side*v.getZ(j)>-56);
   if(side*v.getZ(j)>75)outer=true;
 }
 assert.ok(outer);
}
// The head-side corners of the back cushion narrow toward the headrest.
for(const [length,width] of [[625,533],[625,530],[590,565],[625,565]]){
 const g=context.smsLeaf('back',length,width,55,11),v=g.attributes.position;
 let shoulder=0;
 for(let j=0;j<v.count;j++)if(v.getX(j)<-length/2+5)shoulder=Math.max(shoulder,Math.abs(v.getZ(j)));
 assert.ok(shoulder>width/2-43&&shoulder<width/2-14);
 // The seat end retains full width, without a second pair of diagonal cuts.
 let seatCorner=false;
 for(let j=0;j<v.count;j++)if(v.getX(j)>length/2-7&&v.getZ(j)>width/2-9)seatCorner=true;
 assert.ok(seatCorner);
}
for(let i=0;i<60;i++){
 if(i===17){assert.equal(context.smsInstrument(i),null);continue}
 const root=context.smsInstrument(i),meta=root.userData,key={shadow:{}};
 assert.ok(meta.diameter>0&&meta.w>0&&meta.h>0,i);
 const states=['normal','parts',...(i<14?['run']:[]),'normal'];
 for(const mode of states){
   meta.demo={mode,time:1.25,axis:'all'};
   context.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){},beginPath(){},lineTo(){},stroke(){}})})};
   meta.rig(mode==='parts'?1:0,key);delete context.document;
   root.updateMatrixWorld(true);
   root.traverse(m=>assert.ok(m.matrixWorld.elements.every(Number.isFinite),i+' '+mode));
   if(mode==='parts'){
     assert.ok(meta.callouts.length>=2&&meta.callouts.length<=4);
     for(const {name,pin,target} of meta.callouts){
       assert.ok(target.visible&&pin.toArray().every(Number.isFinite),i+' '+name);
     }
   }
   if(mode==='run'&&i>=4&&i<=7){
     const extra=root.children.find(m=>m.isGroup);
     if(i===4){
       assert.equal(extra.children.length,3);
       for(const time of [0,1.5,3]){
         meta.demo.time=time;meta.rig(0,key);
         extra.children.forEach((ball,j)=>{
           const pos=ball.position.clone().divideScalar(meta.scale).add(meta.center);
           assert.ok(Math.abs(pos.x-(-153+28*j))<.01&&Math.abs(pos.z-118)<.01);
           assert.ok(pos.y>62&&pos.y<190);
         });
       }
     }
     assert.ok(!extra.children.some(m=>m.geometry.type==='TubeGeometry'||m.material.color.getHex()===0x89fff6));
   }
   if(mode==='run'&&i===0){
     const get=p=>root.children.find(m=>m.userData.piece===p);
     for(const p of ['hingeBack','nearBack','farBack','standBack','padHeadBack','frameBack','railsHeadBack','deckHeadBack','remote','pole']){
       assert.ok(get(p).matrix.equals(get('padBack').matrix),p);
     }
     assert.ok(!get('near').matrix.equals(get('padBack').matrix));
   }
   if(mode==='normal')for(const m of root.children.filter(x=>x.isMesh)){
      assert.equal(m.position.length(),0);assert.equal(m.quaternion.w,1);assert.equal(m.material,m.userData.shell);
   }
 }
 const component=name=>root.children.find(m=>m.userData.piece===name);
 if(i===14){
   const top=new context.THREE.Box3();
   for(const m of root.children)if(m.userData.piece==='top')top.union(m.geometry.boundingBox);
   assert.ok(top.max.y/meta.scale+meta.center.y<=21,'shallow veterinary rim');
 }
 if(i===45){
   const t=root.children.filter(m=>m.userData.piece==='plus');
   const bounds=new context.THREE.Box3();
   for(const m of t)bounds.union(m.geometry.boundingBox);
   assert.ok(bounds.max.y/meta.scale+meta.center.y<100,'only the low battery');
   assert.ok((bounds.max.x-bounds.min.x)/meta.scale<25,'one terminal');
 }
 if(i===51)assert.ok(!root.children.some(m=>m.material===context.smsFinishMaterials.purple));
 if(i<4){
   const foot=side=>component((['pad','foot','boot','foot'][i])+side);
   const run=(axis,footLeft=0,footRight=0)=>{
     meta.demo={mode:'run',time:2.5,axis,footLeft,footRight};
     meta.rig(0,key);root.updateMatrixWorld(true);
   };
   const left=foot('Left'),right=foot('Right');
   run('all');
   for(const m of [left,right]){
     if(i===2)assert.ok(m.matrix.equals(component('base').matrix));
     else assert.ok(m.matrix.equals(component(i?'seat':'pad').matrix),'No automatic leg motor');
   }
   run('legs',-.8);
   assert.ok(!left.matrix.equals(right.matrix));
   assert.equal(right.position.length(),0);
   const held=left.matrix.clone();
   run('legs',-.8,i===1||i===0?-.3:.6);
   assert.ok(left.matrix.equals(held));
   assert.ok(!right.matrix.equals(component('base').matrix));
   if(i===2){
     const carrier=new context.THREE.Box3();
     for(const m of root.children)if(m.userData.piece==='traction')carrier.union(m.geometry.boundingBox);
     assert.ok(carrier.min.x/meta.scale+meta.center.x>462,'traction starts beyond the T plinth');
     assert.ok(Math.abs(carrier.min.y/meta.scale+meta.center.y+801)<1,'traction wheels reach the floor');
     for(const m of root.children.filter(m=>m.isMesh)){
       if(m.userData.piece==='column')assert.ok(m.geometry.boundingBox.max.x<.1);
     }
     run('lift');
     assert.ok(component('seat').position.y>0);
     for(const m of root.children.filter(m=>/^(bootLeft|bootRight|traction)$/.test(m.userData.piece)))
       assert.ok(m.matrix.equals(component('base').matrix),'No scaled traction fasteners');
   }
 }
 if(i===13){
   meta.demo={mode:'run',pose:{back:.6,legs:.75}};
   meta.rig(0,key);root.updateMatrixWorld(true);
   for(const p of ['footDeck','footRails'])assert.ok(component('foot').matrix.equals(component(p).matrix));
   assert.notEqual(component('foot').quaternion.z,0);
   assert.equal(component('seat').quaternion.z,0);
 }
 if(i>=37&&i<=41){
   const parts=new Set(meta.callouts.map(c=>c.key));
   assert.equal(parts.has('trap'),i<40);
   assert.equal(parts.has('trapB'),i===38);
   for(const p of ['hose','cuff'])assert.ok(parts.has(p));
   for(const m of root.children)if(m.isMesh)assert.ok(m.geometry.attributes.position.array.every(Number.isFinite));
 }
 if(i<4){
   for(const direction of [1,-1]){
     meta.demo={mode:'run',axis:'slide',time:direction===1?1.4:4.2};
     meta.rig(0,key);
     const top=component(i===0?'pad':'seat');
     if(i===3){
       assert.equal(top.position.x,0);
       meta.demo.pose={slide:direction};meta.rig(0,key);
       assert.equal(top.position.x,0);
       delete meta.demo.pose;
     }else assert.ok(top.position.x*direction>0);
     assert.equal(component(i===0?'padBack':'back').position.x,top.position.x);
     if(i===0)assert.equal(component('carriage').position.x,top.position.x);
     for(const p of ['base','column',i===0?'frame':'lift'])assert.equal(component(p).position.length(),0);
     meta.demo.axis='lateral';meta.rig(0,key);
     assert.ok(top.quaternion.x*direction>.1);
     assert.equal(top.quaternion.z,0);
     assert.ok(component(i===0?'padBack':'back').quaternion.equals(top.quaternion));
     for(const p of ['base','column'])assert.equal(component(p).quaternion.w,1);
     meta.demo.axis='trend';meta.rig(0,key);
     assert.ok(top.quaternion.z>0);
     assert.equal(top.quaternion.x,0);
   }
 }
 if(i<4){
   const controls=context.smsTableOptions(root);
   assert.equal(controls.options.size,i===0?6:4);
   const pose={lift:.6,back:.55,lateral:.35,slide:.65,trend:-.4};
   meta.demo={mode:'run',pose};
   for(const [name,option] of controls.options){
     const before=option.enabled;
     controls.toggle(name);
     assert.ok(option.meshes.length&&option.meshes.every(m=>m.visible!==before));
     controls.toggle(name);
     assert.ok(option.meshes.every(m=>m.visible===before));
   }
   controls.toggle('grips');
   assert.equal(controls.options.get('arms').enabled,false);
   const grip=controls.options.get('grips').meshes[0];
   for(const sign of [-1,1]){
     pose.slide=sign;pose.lateral=sign;
     meta.rig(0,key);controls.sync();root.updateMatrixWorld(true);
     const seat=component(i?'seat':'pad');
     assert.ok(grip.matrix.equals(seat.matrix)&&grip.visible);
     assert.ok(seat.quaternion.x*sign>.08);
     root.traverse(m=>assert.ok(m.matrixWorld.elements.every(Number.isFinite)));
   }
   controls.toggle('arms');assert.equal(grip.visible,false);
 }
 function trace(origin,part,dx,dy,dz){
   const T=context.THREE;
   // The production Three bundle omits Raycaster. Intersect a line
   // with each projected triangle using barycentric coordinates.
   const distances=[],d=new T.Vector3(dx,dy,dz),p=new T.Vector3();
   const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
   for(const m of root.children){
     if(m.userData.piece!==part)continue;
     const {attributes:{position},index}=m.geometry;
     const vertex=(v,k)=>v.fromBufferAttribute(position,index?index.getX(k):k).sub(origin);
     for(let k=0;k<(index||position).count;k+=3){
       vertex(a,k);vertex(b,k+1).sub(a);vertex(c,k+2).sub(a);
       const normal=p.crossVectors(b,c),den=normal.dot(d);
       if(Math.abs(den)<1e-12)continue;
       const distance=normal.dot(a)/den;
       if(distance<=0)continue;
       p.copy(d).multiplyScalar(distance).sub(a);
       const bb=b.dot(b),cc=c.dot(c),bc=b.dot(c),det=bb*cc-bc*bc;
       if(det<=0)continue;
       const u=(cc*p.dot(b)-bc*p.dot(c))/det,v=(bb*p.dot(c)-bc*p.dot(b))/det;
       if(Math.min(u,v,1-u-v)>-1e-5)distances.push(distance/meta.scale);
     }
   }
   return distances.sort((a,b)=>a-b);
 }
 if(i===20){
   const point=(...v)=>new context.THREE.Vector3(...v).sub(meta.center).multiplyScalar(meta.scale);
   // Rays through the threaded passages must meet no end caps; a ray
   // just outside each passage must still strike the fixed casting.
   for(const z of [0,4]){
     assert.equal(trace(point(-50,0,z),'base',1,0,0).filter(d=>d<50).length,0);
     assert.equal(trace(point(63,-54,z),'jaw',0,1,0).filter(d=>d<54).length,0);
   }
   assert.ok(trace(point(-50,0,16),'base',1,0,0).some(d=>d<9));
   assert.ok(trace(point(63,-54,11),'jaw',0,1,0).some(d=>d<9));
   for(const a of [.25,.8,1,.4,0]){
     meta.rig(a,key);
     const pos=name=>component(name).position.clone().divideScalar(meta.scale);
     assert.ok(pos('base').length()<1e-6);
     assert.ok(pos('screw').sub(pos('jaw')).distanceTo(new context.THREE.Vector3(0,-49*a,0))<1e-5);
     assert.ok(pos('lever').distanceTo(new context.THREE.Vector3(-49*a,0,0))<1e-5);
     for(const m of root.children)if(m.isMesh)assert.ok(m.position.equals(component(m.userData.piece).position));
   }
 }
 if(i===30){
   const box=component('base').geometry.boundingBox;
   assert.ok((box.max.z-box.min.z)/meta.scale>54,'wider fixed clamp');
 }
 // Probe the real triangles through the centre of each shaft. Check both sides
 // of the bored sleeve, then the wheel perpendicular to that same axis.
 const joints={
   21:[['grip','clamp',0,228,7,1],['grip','clamp',0,-228,7,-1]],
   16:[['base','clamp',0,0,8,1,-333]],
   24:[['rod','clamp',192,0,10,1]],25:[['rod','clamp',-128,16,10,1]],
   27:[['support','base',0,0,8,1]],31:[['base','clamp',0,0,7,-1]],
   33:[['support','base',0,0,8,1]],36:[['rod','clamp',-114,-85,9,-1]]
 };
 if(joints[i]){
   const T=context.THREE;
   for(const [post,clamp,x,z,r,side,y=0] of joints[i]){
     const origin=new T.Vector3(x,y,z).sub(meta.center).multiplyScalar(meta.scale);
     const hits=(part,dx,dz)=>trace(origin,part,dx,0,dz);
     for(const sign of [-1,1]){
       assert.ok(Math.abs(hits(post,sign,0)[0]-r)<.15,'shaft '+i);
       const clearance=hits(clamp,sign,0)[0]-r;
       assert.ok(clearance>0&&clearance<.4,'bore '+i);
     }
     const wheel=hits(i===27||i===33?'knob':clamp,0,side);
     assert.ok(wheel.some(d=>Math.abs(d-75)<.1),'wheel '+i);
     for(const amount of [.2,.55,1,0]){
       meta.rig(amount,key);
       for(const part of [post,clamp]){
         const delta=component(part).position;
         assert.ok(delta.x===0&&delta.z===0,'off axis '+i);
       }
     }
   }
 }
 if(i===21){
   const grip=component('grip'),clamp=component('clamp');
   for(const amount of [.25,.5,1]){
     meta.rig(amount,key);
     for(const m of [grip,clamp])assert.ok(m.position.x===0&&m.position.z===0);
   }
   assert.ok(grip.geometry.boundingBox.min.y+grip.position.y>clamp.geometry.boundingBox.max.y+clamp.position.y);
 }
 if(i>=8&&i<=12){
   const scene=new context.THREE.Scene(),table=context.smsInstrument(1);
   const lamp=context.smsSurgicalLight(scene,root,table);
   assert.equal(scene.children.length,i===10||i===12?2:1,'optics '+i);
   meta.demo={mode:'run',room:true,power:1,time:2};
   meta.rig(0,key);lamp.update(1);
   for(const beam of scene.children)assert.ok(beam.visible&&beam.scale.y>0);
   assert.ok(root.children.some(m=>m.material?.emissiveIntensity===5));
   const head=component(i===8?'led':i===9?'lampL':'lampR');
   meta.demo.angle=-.4;meta.rig(0,key);
   const left=head.quaternion.clone();
   meta.demo.angle=.4;meta.rig(0,key);
   assert.ok(left.angleTo(head.quaternion)>.2,'manual swing '+i);
   assert.equal(component('base').quaternion.w,1,'fixed lamp base '+i);
   lamp.update(0);
   assert.ok(scene.children.every(m=>!m.visible));
   lamp.dispose();
   assert.equal(scene.children.length,0);
   context.smsReleaseModel(table);
 }
 if(i===8){
   const face=component('led');
   meta.demo={mode:'run',room:true,power:1,time:1};
   meta.rig(0,key);
   const start=face.quaternion.clone();
   assert.ok(root.children.some(m=>m.material?.emissiveIntensity===5));
   meta.demo.time=4;meta.rig(0,key);
   assert.ok(!start.equals(face.quaternion));
   meta.demo.power=0;meta.rig(0,key);
   assert.ok(root.children.some(m=>m.material?.emissiveIntensity===0));
 }
 if(i===5){
   const bellows=component('monitorBellows');
   const bottom=Math.min(...root.children.filter(m=>m.userData.piece==='monitorBellows').map(m=>m.geometry.boundingBox.min.y));
   for(const time of [1.9,3.8]){
     meta.demo={mode:'run',axis:'all',time};meta.rig(0,key);
     assert.ok(time<2?bellows.scale.y<.4:bellows.scale.y>.99);
     assert.ok(Math.abs(bellows.position.y+bottom*bellows.scale.y-bottom)<1e-6);
     assert.equal(component('screen').scale.y,1);
   }
 }
 context.smsReleaseModel(root);
}
const trolley=context.smsVentilatorStand();
assert.ok(trolley.children.every(m=>m.material&&m.geometry));
context.smsReleaseModel(trolley);
for(const rows of [4,5,6]){
 const hand=context.smsHandControl(rows);
 const size=new context.THREE.Box3().setFromObject(hand);
 assert.ok(size.min.x>=-80&&size.max.x<=80);
 assert.ok(size.max.y<=.001&&size.min.y>=-hand.userData.height-40);
 context.smsReleaseModel(hand);
}
context.document={querySelector:()=>null,addEventListener(){}};
vm.runInContext(fs.readFileSync('js/theatre.js','utf8'),context);
for(const axis of ['lift','back','trend','lateral','slide']){
 const pose={lift:0,back:0,trend:0,lateral:0,slide:0};
 const drive=context.smsTableDrive(pose);
 drive.start(axis,1,100);
 drive.update(300);
 assert.ok(Math.abs(pose[axis]-.148)<1e-6);
 drive.stop(600);
 drive.update(2100);
 assert.ok(Math.abs(pose[axis]-.37)<1e-6,'stopped '+axis);
 drive.start(axis,-1,2400);drive.update(5400);
 assert.equal(pose[axis],axis==='lift'?0:-1);
 drive.update(6200);assert.equal(pose[axis],axis==='lift'?0:-1);
 drive.start('legs',1,6300);drive.stop(6700);
 assert.ok(!('legs' in pose));
}
console.log('59 model transforms, five surgical lights and hold-to-move controls OK');
