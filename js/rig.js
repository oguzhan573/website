// Normalised model coordinates. Each frame starts from the manufactured rest pose.
(()=>{
 function init(){
 if(!window.THREE)return;
 const T=THREE,V=(...a)=>new T.Vector3(...a),Y=V(0,1,0),Z=V(0,0,1);
 const glass=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:`varying vec3 N;varying vec3 P;void main(){
     N=normalMatrix*normal;P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 N;varying vec3 P;void main(){
     float edge=pow(1.-abs(normalize(N).z),3.);
     float line=step(.974,fract(P.y*52.));
     gl_FragColor=vec4(mix(vec3(.08,.56,.83),vec3(.82,.98,1.),edge),.055+edge*.36+.045*line);}`
 });
 function display(){
   const c=document.createElement('canvas');c.width=384;c.height=176;
   const pen=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
   map.generateMipmaps=false;map.minFilter=1006;
   const mat=new T.MeshBasicMaterial({map,toneMapped:false});
   let last=-1;
   return {mat,plot(t){
     const frame=Math.floor(t*21);if(last===frame)return;last=frame;
     pen.fillStyle='#061c28';pen.fillRect(0,0,384,176);
     pen.fillStyle='#163849';for(let x=0;x<384;x+=12)for(let y=0;y<176;y+=12)pen.fillRect(x,y,2,2);
     for(let j=0;j<2;j++){
       pen.beginPath();pen.strokeStyle=j?'#5dd6ff':'#52fac4';pen.lineWidth=4;
       for(let x=0;x<385;x++){
         const u=((x/185-t*.43)%1+1)%1;
         const amp=j?Math.sin(u*6.283)*Math.exp(-u*1.35):Math.min(1,u*8)*Math.exp(-Math.max(0,u-.36)*9);
         pen.lineTo(x,72+j*62-amp*53);
       }pen.stroke();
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
   for(const [j,m] of parts.entries()){
     if(m.userData.shift)continue;
     const dir=(groups.size>1?groups.get(piece(m)):m.geometry.boundingBox).getCenter(V());
     if(dir.lengthSq()<.009)dir.set(Math.cos(j*2.4),Math.sin(j*2.4),.3);
     m.userData.shift=dir.normalize().multiplyScalar(groups.size>1?.31:.16+.06*(j%3));
   }
   const axes=i===0?[[120,588,0],[-333,690,0],[211,690,0]]:i===13?[[0,-95,0],[270,8,0],[-254,-44,0]]:[[0,-106,0],[-255,-63,0],[i===3?290:249,-55,0]];
   const [pivot,back,feet]=axes.map(a=>local(...a));
   const extra=new T.Group();extra.visible=false;root.add(extra);
   let screen,bulbs,discs=[],floats=[],flow=[],piston,ready=false,wasXR=false,previous='';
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
         mesh(new T.PlaneGeometry((i===5?132:243)*scale,(i===5?68:143)*scale),null,i===5?local(175,400,73):local(-62,-39,152),screen.mat);
       }
       const line=new T.CatmullRomCurve3((i===5?[[-40,274,69],[-40,108,69],[56,80,50],[-95,-66,143],[-195,-168,191],[-195,-271,184]]:
         i===7?[[0,290,120],[0,104,122],[130,78,145],[172,-48,150]]:
         [[-56,293,85],[-56,40,87],[-5,-5,130],[99,55,72],[99,190,70]]).map(a=>local(...a)));
       mesh(new T.TubeGeometry(line,45,4*scale,8),null,V(),new T.MeshBasicMaterial({color:0x6cfff4,transparent:true,opacity:.5}));
       for(let k=0;k<8;k++)flow.push([mesh(new T.SphereGeometry(7*scale,12,8),null,V(),new T.MeshBasicMaterial({color:0x89fff6})),line]);
       if(i!==7)for(const x of i===5?[-28,-6,17]:[-56,-2])floats.push(mesh(new T.SphereGeometry(6.8*scale,16,10),0xf7bc41,local(x,110,i===5?68:90)));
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
   const lampHinge=i===8?local(13,69,-178):local(0,-43,0);
   const next=local(-338,-39,-113);
   meta.rig=(amount,key)=>{
     const demo=meta.demo||{},xr=demo.mode==='xray',run=demo.mode==='run',time=demo.time||0;
     const state=[amount,demo.mode,time,demo.power,demo.axis].join(':');
     if(previous===state)return;
     previous=state;
     if((xr||run)&&!ready)install();
     const cycle=.5-.5*Math.cos(time*1.13);
     const motion=axis=>run&&(demo.axis===axis||!demo.axis||demo.axis==='all')?cycle:0;
     const height=scale*116*motion('lift'),swing=.41*motion('arm');
     const tilt=motion('tilt')*.115;
     extra.visible=xr||run;extra.position.setScalar(0);extra.quaternion.identity();
     if(piston)piston.position.y=local(0,(i===0?140:i===13?-618:-642)+282,0).y+height;
     if(screen)screen.plot(time);
     floats.forEach((m,j)=>m.position.y=local(0,170+49*Math.sin(time*1.8+j*1.6),0).y);
     flow.forEach(([m,path],j)=>m.position.copy(path.getPointAt((time*.29+j/flow.length)%1)));
     const power=run?(demo.power??.85):0;
     if(lamp&&ready){
       discs.forEach(m=>m.material.uniforms.power.value=power);
       bulbs.emissiveIntensity=power*3.5;
       if(i===8)turn(extra,next,Y,-swing*1.35);
       turn(extra,lampHinge,Y,swing);
     }
     for(const m of parts){
       const p=piece(m),a=m.userData;
       m.material=xr?glass:run&&lamp&&a.shell===smsFinishMaterials.bulb?bulbs:a.shell;
       m.position.copy(a.shift).multiplyScalar(amount);m.quaternion.identity();m.scale.setScalar(1);
       if(!run)continue;
       if(lift&&p!=='base'&&p!=='traction'){
         if(p==='column'){
           const min=groups.get(p).min.y;
           m.scale.y=1+height/(groups.get(p).max.y-min);
           m.position.y=min*(1-m.scale.y);
         }else{
           if(/Back$|^back$|^pole$|^remote$/.test(p))turn(m,back,Z,(i===13?-.48:i===3?.76:-.53)*motion('back'));
           if(/Right$|Left$|^foot$/.test(p)){
             const side=/Right$/.test(p)?1:/Left$/.test(p)?-1:0;
             if(i===0)turn(m,feet,Y,-side*.22*motion('legs'));
             turn(m,feet,Z,(i===3&&side===1?1.32:i===13?.24:-.23)*motion('legs'));
           }
           turn(m,pivot,Z,tilt);m.position.y+=height;
         }
       }
       if(lamp&&p!=='base'){
         if(i===8&&p!=='arm')turn(m,next,Y,-swing*1.35);
         turn(m,lampHinge,Y,swing);
       }
       if(i===7&&p==='bellows'){m.scale.y=1-.58*cycle;m.position.y=local(0,109,0).y*(1-m.scale.y)}
     }
     const f=Math.max(0,(amount-.035)/.965);
     meta.moveBoard?.(f);
     if(meta.board&&xr){meta.board.visible=true;meta.board.scale.setScalar(.34);meta.board.position.set(0,0,0)}
     if(meta.board&&!amount&&!xr)meta.board.visible=false;
     if(meta.was!==amount||run||meta.working||wasXR!==xr)key.shadow.needsUpdate=true;
     meta.was=amount;meta.working=run;wasXR=xr;
   };
   meta.release=()=>bulbs?.dispose();
 };
 }
 if(window.THREE)init();else document.addEventListener('DOMContentLoaded',init,{once:true});
})();
