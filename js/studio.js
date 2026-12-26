// Keep the original mechanical parts intact. Only the six orbital assemblies need
// extra batches for the exploded view. Materials and assembly geometry stay shared.
window.smsPack=function(parts){
 if(!window.smsSeparating)return [[0,parts]];
 const group=new Map();
 for(const g of parts){
   g.computeBoundingBox();
   const c=g.boundingBox.getCenter(new THREE.Vector3()),unit=window.smsSeparating;
   const cell=[c.x,c.y,c.z].map((x,j)=>Math.round(x/(unit===67&&j===2?9:unit))).join(',');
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
 root.userData={index,heading,elevation,points,w:bounds.x*1.07,h:bounds.y*1.05,diameter:2*Math.sqrt(radius2),yaw:.22,pitch:.115};
 if(window.smsSeparating){
   // Collapse spatial bins into a few broad assemblies, leaving a stable pivot.
   const cells=new Map();
   for(const m of root.children){
     const key=m.userData.piece;
     if(!cells.has(key))cells.set(key,new T.Box3());
     m.geometry.computeBoundingBox();cells.get(key).union(m.geometry.boundingBox);
   }
   const nearest=points.map(()=>Infinity),targets=[];
   for(const m of root.children){
     const p=cells.get(m.userData.piece).getCenter(new T.Vector3());
     const axis=v=>Math.abs(v)<.12?0:Math.sign(v)*(.22+Math.abs(v)*.32);
     m.userData.shift=new T.Vector3(axis(p.x/size.x),axis(p.y/size.y),axis(p.z/size.z));
     points.forEach((point,j)=>{
       const d=m.geometry.boundingBox.distanceToPoint(point)+p.distanceTo(point)*.1;
       if(d<nearest[j]){nearest[j]=d;targets[j]=m}
     });
   }
   root.userData.targets=targets;
 }
 return root;
};
window.smsReleaseModel=function(root){
 for(const m of root.children){
  m.geometry.dispose();
  if(m.material.userData.local){m.material.map?.dispose();m.material.dispose()}
 }
 root.userData.light?.shadow.dispose();
};
window.smsStudio=function(renderer){
 const T=THREE;
 let prepared=false;
 const camera=new T.PerspectiveCamera(20,1,.04,80),scene=new T.Scene();
 function prepare(){
 prepared=true;
 const room=new T.Scene();
room.background=new T.Color(.16,.16,.16);
function panel(pos,w,h,c){
 const material=new T.MeshBasicMaterial({color:new T.Color(...c),side:T.DoubleSide});
 const m=new T.Mesh(new T.PlaneGeometry(w,h),material);
 m.position.set(...pos);m.lookAt(0,0,0);room.add(m);
}
// Large ceiling diffuser, two vertical strips, flags, and neutral floor.
panel([0,-6,0],20,19,[.32,.31,.3]);
panel([0,6,-1],10,8,[2.2,2.25,2.3]);
panel([-5,3,3],3.8,6.1,[5.2,5.15,5.1]);
panel([-6,.6,-3],1.5,8,[2.4,2.6,2.7]);
panel([6,2,1.7],3,6,[2.95,3.1,3.35]);
panel([3,1,-6],4,6.5,[3.5,3.45,3.4]);
panel([0,.5,6],4,3.8,[.04,.04,.04]);
panel([1.8,.8,5.5],.44,4,[3.4,3.33,3.3]);
panel([-2,.1,-4],1.9,4,[.016,.016,.016]);
panel([0,2.7,5],8,1,[1.15,1.2,1.3]);
const gen=new T.PMREMGenerator(renderer),env=gen.fromScene(room,.025,.1,40,{size:256});
scene.environment=env.texture;scene.environmentIntensity=.61;
gen.dispose();room.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});
 const rim=new T.DirectionalLight(0xe6f1ff,1.3);
 rim.position.set(3.8,3,-4);scene.add(rim);
 renderer.shadowMap.type=T.PCFShadowMap;
 }
 function light(){
 const key=new T.DirectionalLight(0xfff8f0,1.85);
key.position.set(-3.3,6,3.4);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:1,far:15});
key.shadow.normalBias=.0012;key.shadow.bias=-.00013;key.shadow.radius=11;key.shadow.camera.updateProjectionMatrix();

 key.shadow.autoUpdate=false;key.shadow.needsUpdate=true;
 return key;
 }
 return function draw(model,W,H,pixels,yaw,pitch,x=0,y=0,brightness=1){
   if(!prepared)prepare();
   const meta=model.userData, key=meta.light??=light();
   const amount=meta.explode||0;
   if(meta.was!==amount){
     for(const m of model.children)if(m.userData.shift)m.position.copy(m.userData.shift).multiplyScalar(amount);
     meta.was=amount;key.shadow.needsUpdate=true;
   }
   const old=renderer.toneMapping,exp=renderer.toneMappingExposure,shadow=renderer.shadowMap.enabled;
   renderer.shadowMap.enabled=true;
   renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05*brightness;
   const distance=6.2;
   camera.rotation.set(-pitch,-(yaw+meta.heading),0,'YXZ');
   camera.position.set(0,0,distance).applyQuaternion(camera.quaternion);
   camera.zoom=2*distance*Math.tan(Math.PI/18)*pixels/H;
   camera.setViewOffset(W,H,-x,y,W,H);
   scene.add(model,key);
   if(!renderer.autoClear)renderer.clearDepth();
   renderer.render(scene,camera);
   scene.remove(model,key);
   renderer.toneMapping=old;renderer.toneMappingExposure=exp;renderer.shadowMap.enabled=shadow;
   return camera;
 };
};
