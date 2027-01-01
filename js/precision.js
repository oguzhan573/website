(()=>{if(!window.THREE)return;
const T=THREE,{RoundedBoxGeometry,mergeGeometries}=T;
const pi=Math.PI,tau=2*pi,V=(...p)=>new T.Vector3(...p),signs=[-1,1],up=V(0,1,0);
const make=(color,metalness,roughness,extra={})=>new T.MeshStandardMaterial({color,metalness,roughness,...extra});
// A seamless, fine-grained polyurethane surface and rolled brushed stock.
// Generate once, share mipmaps across all models and both WebGL views.
function finishMap(brushed){
 const n=512,arr=new Uint8Array(n*n*4);
 let seed=79;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const cells=64,sites=Array.from({length:cells*cells},()=>[.16+random()*.68,.16+random()*.68,random()]);
 for(let y=0;y<n;y++){
   const line=(random()-.5)*59,band=6*Math.sin(y*.094)+3*Math.cos(y*.37);
   for(let x=0;x<n;x++){
     const k=4*(x+n*y);
     let value;
     if(brushed){
       value=200+band+line*(.78+.22*Math.cos(x*.0491+y))+(random()-.5)*24;
     }else{
       const u=cells*x/n,v=cells*y/n;
       let first=10,second=10,tone=0;
       for(let j=Math.floor(v)-1;j<=Math.floor(v)+1;j++)for(let i=Math.floor(u)-1;i<=Math.floor(u)+1;i++){
         const site=sites[((j+cells)%cells)*cells+(i+cells)%cells];
         const d=(u-i-site[0])**2+(v-j-site[1])**2;
         if(d<first){second=first;first=d;tone=site[2]}else if(d<second)second=d;
       }
       value=178+23*tone+32*Math.min(1,(second-first)*3.4)-34*first+(random()-.5)*30;
     }
     arr[k]=arr[k+1]=arr[k+2]=Math.max(0,Math.min(255,value));arr[k+3]=255;
   }
 }
 const m=new T.DataTexture(arr,n,n,T.RGBAFormat);
 m.wrapS=m.wrapT=T.RepeatWrapping;m.generateMipmaps=true;m.minFilter=T.LinearMipmapLinearFilter;
 m.magFilter=T.LinearFilter;m.anisotropy=4;m.needsUpdate=true;
 return m;
}
const grain=finishMap(false),satin=finishMap(true);
grain.repeat.set(3.5,3.5);satin.repeat.set(1,1.5);
const steel=make(0xb5bcc2,.93,.325,{roughnessMap:satin,bumpMap:satin,bumpScale:.027});
const dark=make(0x9aa1a8,.91,.365,{roughnessMap:satin,bumpMap:satin,bumpScale:.035});
const polished=make(0xdce2e7,.967,.195,{roughnessMap:satin}),silver=make(0xd3d9de,.88,.38,{roughnessMap:satin}),rubber=make(0x1d1e21,.015,.63);
const pad=make(0x1d1f24,.02,.57,{roughnessMap:grain,bumpMap:grain,bumpScale:.064}),welt=make(0x101113,.02,.46);
// Round the foam edges independently of the larger centre panels. Crown the
// top a few millimetres while keeping the underside flush with the plate.
window.smsCushion=function(w,h,d,r,up=1,recess=0){
 const ext=[w/2,h/2,d/2],radius=Math.min(r,...ext);
 const g=new T.BoxGeometry(w,h,d,22,10,20),p=g.attributes.position,n=g.attributes.normal;
 const at=new T.Vector3(),core=new T.Vector3(),normal=new T.Vector3();
 const steps=[22,10,20];
 for(let i=0;i<p.count;i++){
   at.fromBufferAttribute(p,i);
   for(let a=0;a<3;a++){
     const e=ext[a],s=at.getComponent(a)/e;
     const range=1-8/steps[a],v=Math.abs(s);
     const t=v<range?(e-radius)*v/range:e-radius*(1-v)/(1-range);
     at.setComponent(a,Math.sign(s)*t);
     core.setComponent(a,Math.sign(s)*Math.min(t,e-radius));
   }
   normal.subVectors(at,core);
   if(normal.lengthSq()<1e-8)normal.fromBufferAttribute(n,i);
   normal.normalize();at.copy(core).addScaledVector(normal,radius);
   const top=Math.max(0,normal.y*up),x=at.x/ext[0],z=at.z/ext[2];
   if(recess){
     // Elliptical trough, tapered into the rounded rim. Keep the mounting face flat.
     const wide=w<d*2,xx=wide?x*x:x**8;
     const inside=Math.max(0,1-1.38*z*z-(wide?1.1:.86)*xx);
     const weight=(at.y*up/h+.5);
     const slope=2*recess*inside*weight;
     const ny=normal.y/(1-recess*inside*inside/h);
     normal.x-=ny*up*slope*(wide?2.2*x:6.88*x**7)/ext[0];
     normal.z-=ny*up*slope*2.76*z/ext[2];
     normal.y=ny;
     at.y-=up*recess*inside*inside*weight;
   }else{
     const lift=Math.min(5,h*.09);
     at.y+=up*lift*(1-x*x)*(1-z*z)*top;
     normal.x+=2*lift*x*(1-z*z)*top/ext[0];normal.z+=2*lift*z*(1-x*x)*top/ext[2];
   }
   normal.normalize();p.setXYZ(i,at.x,at.y,at.z);n.setXYZ(i,normal.x,normal.y,normal.z);
 }
 return g;
};
// Shared across both table coordinate systems. The foot end is always +X.
function plan(points,height,bevel,round){
 const path=new T.Shape();
 points.forEach(([x,z],j)=>{
   const toward=k=>{
     const [a,b]=points[(j+k+points.length)%points.length];
     const t=Math.min(.48,round/Math.hypot(a-x,b-z));
     return [x+t*(a-x),z+t*(b-z)];
   };
   path[j?'lineTo':'moveTo'](...toward(-1));
   path.quadraticCurveTo(x,z,...toward(1));
 });
 path.closePath();
 const depth=height-2*bevel;
 return new T.ExtrudeGeometry(path,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:5,curveSegments:6})
   .translate(0,0,-depth/2).rotateX(pi/2);
}
window.smsTableBase=(length,width,span,height,edge)=>{
 const a=length/2-edge,b=width/2-edge,c=span/2-edge,t=a-length*.19;
 return plan([[-a,-b],[t,-b],[t,-c],[a,-c],[a,c],[t,c],[t,b],[-a,b]],height,edge,7);
};
window.smsLeaf=(kind,length,width,h,bevel,inset=0)=>{
 const a=length/2-bevel-inset,b=width/2-bevel-inset;
 // A straight back panel with two short clips at the head end only.
 if(kind==='back'){
   return plan([[-a+35,-b],[a,-b],[a,b],[-a+35,b],[-a,b-29],[-a,-b+29]],h,bevel,9);
 }
 const cut=kind==='head'?24:32;
 const points=[[-a+cut,-b],[a-cut,-b],[a,-b+cut]];
 if(kind==='seat'){
   // Curved perineal recess, also cut into the backing plate.
   for(let k=0;k<=16;k++){
     const t=k*pi/16;
     points.push([a-63*Math.sin(t),-108*Math.cos(t)]);
   }
 }
 points.push([a,b-cut],[a-cut,b],[-a+cut,b],[-a,b-cut],[-a,-b+cut]);
 if(Math.abs(kind)===1){
   // Mirror only the inner, proximal corner of each leg.
   points[0][0]=-a+149;points[points.length-1][1]=-b+104;
   if(kind<0)for(const p of points)p[1]*=-1;
 }
 return plan(points,h,bevel,kind==='seat'?14:18);
};
const black=make(0x16171a,.13,.28),paint=make(0xe5e7e8,.105,.33),lead=make(0xd1ccc1,.04,.46),trim=make(0x68696a,.7,.34),red=make(0xb22019,.13,.4);
// Suppress mirror-like grazing glare on the textured, matte upholstery.
for(const m of [rubber,welt,black,pad]){
 m.roughness=m===pad?.72:.65;
 m.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('totalDiffuse + totalSpecular + totalEmissiveRadiance','totalDiffuse + (.34 - .086 * pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.0)) * totalSpecular + totalEmissiveRadiance');
 };
}
// A finite strip reflector gives large flat panels a travelling highlight
// under orbit. The distant environment still provides the broad reflection.
function metalLight(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
  'vec3 smsV=normalize(vViewPosition);',
  'vec3 smsR=inverseTransformDirection(reflect(-smsV,normal),viewMatrix);',
  'vec3 smsP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;',
  'vec3 smsHit=smsP+smsR*1.38;',
  'float smsBand=abs(smsHit.y+.61+.14*smsHit.x-.07*smsHit.z);',
  'float smsGlint=1.-smoothstep(.025,.12+roughnessFactor*.45,smsBand);',
  'float smsShade=smoothstep(-.72,.45,smsHit.y);',
  'float smsFacing=1.-abs(dot(smsV,normal));',
  'outgoingLight*=.82+.26*smsShade;',
  'outgoingLight+=vec3(.20,.215,.23)*metalnessFactor*(.67+smsFacing)*smsGlint;',
  '#include <opaque_fragment>'
 ].join('\n'));
}
for(const m of [steel,dark,silver,polished,trim])m.onBeforeCompile=metalLight;
const blue=make(0x314aa2,.1,.39);
let batches,section;
function add(m,g,x=0,y=0,z=0,rotation){
 if(rotation)g.applyQuaternion(rotation);
 g.translate(x,y,z);
 if(!batches.has(m))batches.set(m,[]);
 g.userData.section=section;
 batches.get(m).push(g);
}
const box=(m,x,y,z,w,h,d,b=0,rz=0)=>add(m,b?new RoundedBoxGeometry(w,h,d,3,b):new T.BoxGeometry(w,h,d),x,y,z,new T.Quaternion().setFromAxisAngle(V(0,0,1),rz));
function rod(m,a,b,r,s=r,n=36){
 const from=V(...a),to=V(...b),mid=from.clone().lerp(to,.5);
 add(m,new T.CylinderGeometry(s,r,from.distanceTo(to),n),...mid.toArray(),new T.Quaternion().setFromUnitVectors(up,to.sub(from).normalize()));
}
const X=(m,x1,x2,y,z,R,s=R)=>rod(m,[x1,y,z],[x2,y,z],R,s);
const Y=(m,x,y1,y2,z,R,s=R)=>rod(m,[x,y1,z],[x,y2,z],R,s);
const Z=(m,x,y,z1,z2,R,s=R)=>rod(m,[x,y,z1],[x,y,z2],R,s);
const tube=(m,p,r,n=56,k=12)=>add(m,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>V(...a))),n,r,k,false));
function shape(m,outline,z,d,b=1){
 const path=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)));
 add(m,new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:b>0,bevelSegments:4,bevelSize:b,bevelThickness:b}),0,0,z);
}
function screw(x,y,z,s=1,R=5){
 Z(polished,x,y,z,z+2*s,R);
 rod(rubber,[x,y,z+2*s],[x,y,z+2.2*s],R*.49,R*.49,6);
}
function thread(x,y,z,axis,length,R,step){
 const n=Math.round(length/step*16),pts=[];
 for(let j=0;j<=n;j++){
  const q=length*j/n,a=q*tau/step;
  pts.push(axis==='x'?[x+q,y+R*Math.sin(a),z+R*Math.cos(a)]:[x+R*Math.sin(a),y+q,z+R*Math.cos(a)]);
 }
 if(axis==='x')X(steel,x,x+length,y,z,R*.94);else Y(steel,x,y,y+length,z,R*.94);
 tube(polished,pts,step*.32,n,7);
}
function knob(x,y,z,s){
 Z(polished,x,y,z,z+s*21,8);Z(black,x,y,z+s*18,z+s*42,20,19);
 for(let k=0;k<7;k++){
  const a=k*tau/7;
  Z(black,x+17*Math.cos(a),y+17*Math.sin(a),z+s*19,z+s*41,6);
 }
 Z(black,x,y,z+s*41,z+s*44,18,12);
}
// Build the catalogue clamp once in its upright frame. X is the post axis,
// the rail is centred on Y=-36, and the hand wheel turns along Y.
function fixed(r=8,split=true){
 const bodySection=section;
 const profile=new T.Shape([[-26,-16],[26,-16],[26,36],[24,40],[20,41],[-20,41],[-24,40],[-26,36]].map(p=>new T.Vector2(...p)));
 const bore=new T.Path();bore.absarc(0,0,r+1.6,0,tau,true);profile.holes.push(bore);
 add(paint,new T.ExtrudeGeometry(profile,{depth:48,curveSegments:28,bevelSize:1.2,bevelThickness:1.2,bevelSegments:4})
   .translate(0,0,-24).rotateY(pi/2));
 for(const side of signs)add(steel,new T.TorusGeometry(r+1.1,.85,10,48).rotateY(pi/2),side*25.3,0,0);
 // Return hook, broad shoe and rounded neck of the white casting.
 shape(paint,[[-40,-53],[-40,-20],[-38,-17],[-24,-14],[24,-14],[38,-17],[40,-20],[40,-46],[37,-49],[19,-49],[19,-29],[-19,-29],[-19,-43],[-16,-43],[-16,-53]],-26,52,1.7);
 if(split)section='knob';
 thread(0,41,0,'y',16,6,2.3);
 add(black,new T.LatheGeometry([[0,55],[36,55],[37,56],[35,62],[31,69],[24,73],[15,75],[0,75]].map(p=>new T.Vector2(...p)),64));
 for(let j=0;j<8;j++){
   const a=tau*j/8;
   Y(black,31*Math.cos(a),55,67,31*Math.sin(a),7,3);
 }
 if(split)section='lever';
 thread(14,-36,0,'x',40,4.3,2);
 X(steel,51,82,-36,0,7.6);
 box(steel,74,-18,0,16,51,7,3.4,.19);
 screw(78,-36,7,1,2.4);
 section=bodySection;
}
function clamp(){
 // Open cross bore in a solid round barrel. Keep the inner wall visible at grazing angles.
 const radius=36,hole=16,at=(x,a)=>[x,radius*Math.cos(a),radius*Math.sin(a)];
 const body=silver.clone();body.userData.local=true;body.side=T.DoubleSide;
 function grid(nx,ny,fn,m=body){
  const v=[],uv=[],faces=[];
  for(let j=0;j<=ny;j++)for(let k=0;k<=nx;k++){
    const idx=j*(nx+1)+k;
    v.push(...fn(k/nx,j/ny));uv.push(k/nx,j/ny);
    if(k&&j)faces.push(idx-nx-2,idx-nx-1,idx,idx-nx-2,idx,idx-1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals();add(m,g);
 }
 for(const s of signs){
  grid(54,44,(u,v)=>{
    const x=hole*Math.sin((u-.5)*pi),ang=Math.acos(Math.sqrt(Math.max(0,hole*hole-x*x))/radius);
    return at(x,(s<0?pi:0)+(v*2-1)*ang);
  });
  grid(1,88,(u,v)=>at(s*(hole+u*(s===1?10:21)),v*tau));
  tube(polished,Array.from({length:73},(_,j)=>{const a=tau*j/72;return [hole*Math.cos(a),hole*Math.sin(a),s*Math.sqrt(radius*radius-(hole*Math.sin(a))**2)]}),.65,78);
 }
 // Cut the axial socket all the way into the transverse post bore.
 // Keep the thread and both annular mouths on the casting, never on the bolt.
 const socket=12.45,alpha=Math.asin(socket/hole);
 const boreWall=(a,t)=>[hole*Math.cos(a),hole*Math.sin(a),(2*t-1)*Math.sqrt(radius**2-(hole*Math.sin(a))**2)];
 grid(112,1,(u,v)=>boreWall((2*u-1)*(pi-alpha),v));
 for(const side of signs)grid(64,1,(u,v)=>{
   const y=socket*Math.sin(pi*(u-.5)),z=Math.sqrt(Math.max(0,socket**2-y*y));
   return [-Math.sqrt(hole**2-y*y),y,side*(z+v*(Math.sqrt(radius**2-y*y)-z))];
 });
 grid(1,96,(u,v)=>{
   const y=socket*Math.sin(tau*v);
   return [-45+u*(45-Math.sqrt(hole**2-y*y)),y,socket*Math.cos(tau*v)];
 });
 const revolve=profile=>add(silver,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),96).rotateZ(-pi/2));
 revolve([[socket,-45],[25,-45],[26,-44],[28,-39],[34,-39],[36,-37]]);
 function helix(x,y,axis,length,R,pitch){
   const count=Math.ceil(28*length/pitch);
   tube(steel,Array.from({length:count+1},(_,n)=>{
     const h=length*n/count,a=pi+tau*h/pitch;
     return axis==='x'?[x+h,R*Math.sin(a),R*Math.cos(a)]:[x+R*Math.sin(a),y+h,R*Math.cos(a)];
   }),.52,count,8);
 }
 helix(-44,0,'x',27,socket,2.4);
 section='lever';thread(-65,0,0,'x',48,11,2.4);
 X(steel,-87,-64,0,0,11,11.5);X(polished,-89,-87,0,0,9,11);
 box(silver,-99,-39,0,17,98,6,3,-.44);Z(trim,-82,3,-12,12,2.1);

 // Matching radial teeth on the two mating faces. A face stays with
 // its parent when the joint opens along the barrel axis.
 const tooth=(a,t)=>27.5+(1.42*Math.cos(52*a))*t;
 for(const s of signs){
   section=s<0?'base':'jaw';
   const edge=s<0?26:29;
   grid(208,1,(u,v)=>at(edge*(1-v)+tooth(u*tau,1)*v,u*tau));
   grid(208,1,(u,v)=>{
     const a=tau*u;
     return [tooth(a,v),36*v*Math.cos(a),36*v*Math.sin(a)];
   });
 }
 section='jaw';
 revolve([[36,29],[38,30],[49,37],[51,39],[51,41],[50,42]]);
 // Blend the round flange into a broad flat seat. The sides curve out
 // across the casting instead of ending in a rectangular spine.
 const flare=z=>{
   const t=Math.min(1,Math.max(0,(Math.abs(z)-14)/32));
   return 49-7*t*t*(3-2*t);
 };
 grid(112,32,(u,v)=>{
   const a=tau*u,y=v*50*Math.cos(a),z=v*50*Math.sin(a);
   return [flare(z),y,z];
 });
 grid(112,1,(u,v)=>{
   const a=tau*u,z=50*Math.sin(a);
   return [42+(flare(z)-42)*v,50*Math.cos(a),z];
 });
 // Both ends of the rail shoe broaden into the cap. Round their outer
 // corners to the flange radius; leave the return lip under the upper jaw.
 function roundRoot(g){
   const p=g.attributes.position;
   for(let j=0;j<p.count;j++){
     const y=p.getY(j),z=p.getZ(j);
     const limit=Math.sqrt(Math.max(0,51*51-y*y));
     if(Math.abs(z)>12&&limit<38){
       const sign=Math.sign(z);
       p.setZ(j,sign*(12+(Math.abs(z)-12)*Math.max(.1,(limit-12)/26)));
     }
   }
   g.computeVertexNormals();
   add(silver,g);
 }
 // Shape the upper shoulder in plan as well. The two rail lips have
 // parallel faces to give the slot a constant width across the casting.
 const upper=new T.Shape();
 upper.moveTo(39,-36);
 upper.bezierCurveTo(50,-23,54,-17,73,-17);
 upper.quadraticCurveTo(76,-17,76,-14);upper.lineTo(76,14);
 upper.quadraticCurveTo(76,17,73,17);
 upper.bezierCurveTo(54,17,50,23,39,36);upper.closePath();
 roundRoot(new T.ExtrudeGeometry(upper,{depth:17,steps:24,curveSegments:24,bevelSegments:5,bevelSize:1.15,bevelThickness:1.15})
   .rotateX(-pi/2).translate(0,31,0));
 box(silver,73,25,0,8,17,31,1.3);
 shape(silver,[[45,21],[61,21],[61,16],[66,16],[66,26],[45,26]],-14.5,29,1);

 // Lower lug in plan. Its bore goes through both faces; the fillets spread
 // outwards from the threaded seat into the round shoulder.
 const shoe=new T.Shape();
 shoe.moveTo(39,-36);
 shoe.bezierCurveTo(50,-26,55,-18,69,-16);
 shoe.quadraticCurveTo(77,-15,77,-8);shoe.lineTo(77,8);
 shoe.quadraticCurveTo(77,15,69,16);
 shoe.bezierCurveTo(55,18,50,26,39,36);shoe.closePath();
 const tap=new T.Path();tap.absarc(63,0,8.4,0,tau,true);shoe.holes.push(tap);
 const lug=new T.ExtrudeGeometry(shoe,{depth:17,steps:24,curveSegments:24,bevelSegments:5,bevelSize:1.15,bevelThickness:1.15})
   .rotateX(-pi/2).translate(0,-48,0);
 roundRoot(lug);
 helix(63,-47,'y',15,7.28,2.6);
 // Captive annular seat with an unobstructed opening after extraction.
 add(polished,new T.LatheGeometry([[7.25,-30],[10,-30],[8,-26],[7.25,-26],[7.25,-30]].map(p=>new T.Vector2(...p)),64),63,0,0);
 section='screw';thread(63,-71,0,'y',46,5.7,2.6);
 Y(steel,63,-105,-67,0,8,9);Y(polished,63,-107,-105,0,6,8);
 box(silver,93,-96,0,67,21,6,3);Z(trim,63,-97,-9,9,2);
}
function hook(x,y,z){
 Y(polished,x,y-174,y+236,z,7);Y(polished,x,y+237,y+543,z,5.4);
 Y(steel,x,y+205,y+245,z,10);knob(x,y+229,z,-1);
 Y(steel,x,y+533,y+552,z,11);
 for(const s of signs)tube(polished,[[x,y+544,z],[x+82*s,y+544,z],[x+98*s,y+536,z],[x+103*s,y+502,z],[x+121*s,y+494,z],[x+137*s,y+501,z],[x+142*s,y+520,z]],2.9);
}
function support(x,y,z,s,shoulder=false){
 Y(polished,x,y-95,y+180,z,8);
 Z(polished,x,y+165,z+s*114,z-s*81,7);
 Z(steel,x,y+165,z-17,z+17,15);
 X(polished,x-20,x+18,y+165,z,10);
 const q=z-81*s;
 // Rolled upper edge. Shoulder faces point toward the foot of the table.
 const g=smsCushion(shoulder?110:101,63,shoulder?182:171,19).rotateX(-pi/2),v=g.attributes.position;
 for(let j=0;j<v.count;j++){
   const t=Math.max(0,v.getY(j)/90),bend=34*t*t*t;
   v.setZ(j,v.getZ(j)-s*bend);
 }
 g.computeVertexNormals();
 if(shoulder)g.rotateY(-s*1.04);
 add(pad,g,x,y+165,q);
 Z(trim,x,y+165,q+s*32,q+s*48,12);
}
function cup(x,y,z){
 // U section in the transverse plane. Both rolled lips descend along
 // the leg towards the open end. The support meets the low point below.
 Y(polished,x,y-177,y+98,z,7.5);
 tube(polished,[[x,y+95,z],[x,y+122,z],[x+3,y+135,z],[x+10,y+147,z]],7.5);
 Z(steel,x+10,y+147,z-13,z+13,11);
 Y(steel,x+10,y+149,y+157,z,12,23);
 if(x===0)section='cup';
 const path=new T.Shape();
 path.moveTo(-98,29);
 path.bezierCurveTo(-95,-47,-57,-89,0,-89);
 path.bezierCurveTo(57,-89,95,-47,98,29);
 path.bezierCurveTo(98,41,82,42,81,29);
 path.bezierCurveTo(75,-36,47,-69,0,-69);
 path.bezierCurveTo(-47,-69,-75,-36,-81,29);
 path.bezierCurveTo(-82,42,-98,41,-98,29);path.closePath();
 const shell=new T.ExtrudeGeometry(path,{depth:176,steps:36,bevelSegments:6,bevelThickness:5,bevelSize:3.5,curveSegments:24});
 const pos=shell.attributes.position;
 for(let j=0;j<pos.count;j++){
   const u=pos.getZ(j)/176;
   pos.setX(j,pos.getX(j)*(.92+.12*u));
   // Roll the back of the cradle up, with a shallower leading rim.
   const high=1-u,weight=Math.max(0,(32-pos.getY(j))/121);
   pos.setY(j,pos.getY(j)+30-60*u-12*u*u+29*high**4*weight);
 }
 shell.computeVertexNormals();
 shell.rotateY(pi/2);
 const foam=pad.clone();foam.color.set(0x2e3036);foam.onBeforeCompile=pad.onBeforeCompile;
 foam.userData.local=true;
 add(foam,shell,x-78,y+246,z);
 // Stitched webbing near the high end. The sides wrap over the lips.
 const web=new T.BoxGeometry(26,5,2,1,1,52),v=web.attributes.position;
 function at(dx,t,dy){
   const end=Math.max(0,Math.abs(t)-.84)/.16;
   const bend=end*pi/2;
   return [x-49+dx,y+309-.36*dx+dy-20*(1-Math.cos(bend))-5*(1-t*t),z+Math.sign(t)*(Math.min(.84,Math.abs(t))*95+17*Math.sin(bend))];
 }
 for(let j=0;j<v.count;j++)v.setXYZ(j,...at(v.getX(j),v.getZ(j),v.getY(j)));
 web.computeVertexNormals();add(welt,web);
 for(const side of signs)for(let j=-16;j<16;j++)
   rod(rubber,at(side*10,j/17,2.6),at(side*10,(j+.62)/17,2.6),.65,.65,6);
}
// Seat rail to arm board. The post sits in the bore throughout travel.
function armBracket(x,y,rail,s,outer){
 const post=s*(rail+36);
 postClamp(x,y,post,s,8);
 Y(polished,x,y-64,y+32,post,8);
 Y(steel,x,y+22,y+29,post,12);
 box(steel,x,y+33,(post+outer)/2,32,10,Math.abs(outer-post)+26,3);
 Y(polished,x,y+37,y+43,outer,11);
}
function table(){
 const plinth=dark.clone();
 plinth.onBeforeCompile=s=>{
   metalLight(s);
   s.fragmentShader=s.fragmentShader.replace('totalDiffuse + totalSpecular + totalEmissiveRadiance','totalDiffuse + totalSpecular * (1. - .86 * abs(inverseTransformDirection(normal, viewMatrix).y)) + totalEmissiveRadiance');
 };
 
 const end=make(0x3c3d3e,.9,.3);end.userData.local=plinth.userData.local=true;
 // Flat plinth, single crossbar under the leg leaves.
 add(plinth,smsTableBase(1129,388,670,117,4),-16.5,64.5,0);
 add(rubber,smsTableBase(1117,376,658,10,2),-16.5,5,0);
 box(trim,-582,65,106,4,65,54,2);X(rubber,-592,-582,65,106,19);
 for(const z of [99,113])X(polished,-593,-589,65,z,3);
 for(const s of signs){
   for(const x of [-508,508])Y(trim,x,123,124,s*164,5);
   for(const x of [359,524])for(const y of [29,103])screw(x,y,s*339,s,4);
 }
 section='column';// Brushed lift sleeves, seams, bellows.
 box(plinth,5,196,0,365,150,336,8);box(trim,5,250,0,366,9,337,3);
 box(steel,5,365,0,375,247,349,11);
 box(trim,5,486,0,381,6,352,2);box(polished,5,491,0,382,6,353,2);
 box(rubber,5,535,0,287,101,274,14);
 for(let j=0;j<4;j++){
   const h=502+j*22;
   for(const s of signs){
     const g=new RoundedBoxGeometry(348,9,321,3,4),pos=g.attributes.position;
     for(let u=0;u<pos.count;u++){
       const k=1-(.5+pos.getY(u)/9)*.149;
       pos.setXYZ(u,pos.getX(u)*k,pos.getY(u),pos.getZ(u)*k);
     }
     g.computeVertexNormals();if(s<0)g.rotateX(pi);
     add(welt,g,5,h+4*s,0);
   }
 }
 if(typeof document!=='undefined'){
 const logo=document.createElement('canvas');logo.width=640;logo.height=320;
 const ctx=logo.getContext('2d'),img=new Image();
 const tex=new T.CanvasTexture(logo);tex.colorSpace=T.SRGBColorSpace;
 img.onload=()=>{ctx.drawImage(img,0,0,640,301);tex.needsUpdate=true;window.dispatchEvent(new Event('motionchange'))};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 -2 388 183\"><defs><linearGradient id=\"metal\" x2=\"0\" y2=\"1\">\n        <stop stop-color=\"#98e4ff\"/><stop offset=\".33\" stop-color=\"#f2fcff\"/>\n        <stop offset=\".66\" stop-color=\"#65adff\"/><stop offset=\"1\" stop-color=\"#2274db\"/>\n      </linearGradient>\n      <path id=\"symbol\" d=\"M 0 96 L 10 22 Q 13 1 38 0 L 63 58 Q 66 31 94 31 L 121 73 Q 122 55 136 55 C 144 55 149 61 148 70 L 145 85 Q 142 108 116 107 L 90 65 L 87 85 Q 84 108 57 107 L 33 50 L 26 96 C 24 111 -2 111 0 96 Z\"/>\n      <path id=\"letter-s\" d=\"M 49 14 L 33 14 Q 32 9 25 9 Q 17 9 17 12 C 17 18 51 11 51 29 Q 51 44 25 44 Q 1 44 0 29 L 16 29 Q 17 35 26 35 Q 35 35 35 31 C 35 25 2 32 2 14 Q 2 0 26 0 Q 48 0 49 14 Z\"/>\n      <path id=\"letter-m\" d=\"M 0 42 L 0 1 L 20 1 L 34 29 L 48 1 L 68 1 L 68 42 L 53 42 L 53 18 L 42 42 L 26 42 L 15 18 L 15 42 Z\"/>\n      <path id=\"letter-e\" d=\"M 0 1 L 47 1 L 47 11 L 15 11 L 15 17 L 39 17 L 39 26 L 15 26 L 15 33 L 47 33 L 47 42 L 0 42 Z\"/>\n      <path id=\"letter-d\" fill-rule=\"evenodd\" d=\"M 0 1 L 28 1 C 45 1 53 8 53 22 C 53 36 44 42 29 42 L 0 42 Z M 15 11 L 15 33 L 26 33 Q 37 33 37 22 Q 37 11 26 11 Z\"/>\n      <g id=\"wordmark\" fill=\"#344ca7\">\n        <use href=\"#letter-s\"/><use href=\"#letter-m\" x=\"60\"/><use href=\"#letter-s\" x=\"136\"/>\n        <use href=\"#letter-m\" x=\"196\"/><use href=\"#letter-e\" x=\"275\"/><use href=\"#letter-d\" x=\"331\"/>\n      </g>\n      </defs><use href=\"#symbol\" x=\"106\" fill=\"#344ca7\"/><use href=\"#wordmark\" y=\"134\"/></svg>");
 const decal=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false});
 decal.userData.local=true;
 add(decal,new T.PlaneGeometry(258,126).rotateY(-pi/2),-183.5,370,0);
 }
 for(const s of signs){
   box(silver,-118,418,s*176,59,115,6,3);
   for(let j=0;j<5;j++)for(const k of signs)Z(black,-118+12*k,461-21*j,s*179,s*181,6);

   for(const x of [-156,165])for(const y of [259,475])screw(x,y,s*175,s,4);
 }
 for(const list of batches.values())for(const g of list)g.translate(115,0,0);
 section='frame';const frame=[[-253,640],[-216,592],[-183,580],[225,580],[265,631],[247,688],[-249,688]];
 shape(steel,frame,-192,384,8);
 for(const s of signs){
   box(trim,0,642,s*193,234,67,9,4);
   box(steel,0,642,s*198,215,58,5,3);
   for(let j=-2;j<=2;j++)box(end,j*33,646,s*202,7,37,4,2);
   for(const x of [-218,222])Z(polished,x,637,198*s,205*s,19);
 }
 // Individual pads with rounded shoulders, perimeter piping and independent steel runners.
 function deck(x,len,w,z){
   const leaf=x<-969?'HeadBack':x<-330?'Back':x>210?(z>0?'Right':'Left'):'';
   section='deck'+leaf;
   const kind=z?Math.sign(z):leaf==='HeadBack'?'head':leaf==='Back'?'back':'seat';
   add(dark,smsLeaf(kind,len,w,25,3,7),x,709,z);
   section='pad'+leaf;
   add(welt,smsLeaf(kind,len,w,10,2,4),x,725,z);
   add(pad,smsLeaf(kind,len,w,53,11),x,752,z);
   for(const s of signs){
     if(z&&s*z<0)continue;
     section='rails'+leaf;const q=z+s*(w/2+11);
     const trim=kind==='back'?18:0;
     box(polished,x+trim/2,707,q,len-35-trim,27,10,2);
     for(const k of signs){
       const xx=x+k*(len/2-(k<0&&kind==='back'?60:52));
       Z(steel,xx,707,q-s*22,q+s*4,12);
       screw(xx,707,q+5*s,s,7);
     }
   }
 }
 deck(-1129,310,410,0);deck(-650,625,533,0);deck(-62,530,530,0);
 for(const s of signs){
   deck(571,710,255,137*s);
   section='frameBack';box(steel,-744,679,158*s,786,23,44,5);
   section='carriage';box(steel,-60,677,161*s,510,33,49,5);
   section=s>0?'frameRight':'frameLeft';box(steel,441,675,161*s,465,33,49,5,.042);
   for(const x of [-969,-333,211]){
     section=x===-969?'hingeBack':'carriage';
     const z=(x===-969?190:271)*s;
     Z(dark,x,690,z-57*s,z-16*s,24);
     Z(silver,x,690,z-16*s,z,18);
     screw(x,690,z,s,8);
   }
   section=s>0?'near':'far';
   for(const x of [-588,101]){
     section=(s>0?'near':'far')+(x<-333?'Back':'');
     const post=s*(x<0?313.5:312);postClamp(x,707,post,s,8);support(x,707,post,s,x<0);
   }
   box(steel,-71,750,411*s,568,19,151,6);
   add(pad,smsCushion(578,44,160,18,1,18),-71,777,411*s);
   armStrap(-66,777,411*s);
   for(const x of [-226,23])armBracket(x,707,276,s,411*s);
   section=s>0?'nearRight':'farLeft';postClamp(557,707,s*311.5,s,8);cup(557,750+s*36,s*311.5);
   section=s>0?'nearRight':'farLeft';Y(polished,839,659,699,s*233,4);
   Y(black,839,631,659,s*233,8,6);
 }
 section='standBack';hook(-877,707,-313.5);postClamp(-877,707,-313.5,-1,7);
 section='pole';postClamp(-1000,707,-252,-1,9);
 tube(polished,[[-1000,519,-252],[-1000,866,-252],[-1000,1012,-252],[-999,1120,-228],[-999,1146,-180],[-999,1247,266],[-999,1265,308],[-999,1290,340]],9,88);
 section='remote';// Handset and spiral lead.
 box(steel,-445,705,296,83,24,64,6);
 box(paint,-445,639,343,78,171,36,11);
 box(trim,-445,645,363,62,143,6,3);
 for(let j=0;j<5;j++)for(const s of signs){
   const x=-445+15*s,y=698-j*25;
   Z(silver,x,y,366,369,9.3);Z(welt,x,y,369,371,8.3,7.7);
   box(lead,x,y,371.5,8,1.3,1,.3);
   if(s>0)box(lead,x,y,371.5,1.3,8,1,.3);
 }
 for(const s of signs){
   for(const y of [580,710])screw(-445+25*s,y,366,1,2.7);
   for(const k of signs)screw(-445+25*s,639+67*k,325,-1,3);
 }
 Y(lead,-451,526,560,343,6,11);
 for(let j=0;j<5;j++)Y(trim,-451,532+4*j,533.2+4*j,343,8+j*.55);
 const wire=new T.CatmullRomCurve3([[-451,531,343],[-413,333,379],[-329,188,333],[-212,102,278],[-182,148,237],[-186,223,129],[-201,166,80]].map(q=>V(...q)));
 const pts=[];
 for(let j=0;j<=680;j++){
  const u=j/680,a=u*73*tau,r=10*Math.min(1,Math.max(0,(u-.25)*25),Math.max(0,(.9-u)*24));
  const v=wire.getPointAt(u),t=wire.getTangentAt(u),n=V(1,0,0).cross(t).normalize(),m=t.clone().cross(n);
  pts.push(v.addScaledVector(m,r*Math.cos(a)).addScaledVector(n,r*Math.sin(a)).toArray());
 }
 section='leadBack';tube(lead,pts,5,850,8);
 section='base';Y(polished,-201,121,168,80,10);
}
function handset(){
 box(paint,0,0,0,374,123,42,17);
 section='keys';box(trim,0,0,20,344,111,6,3);box(lead,0,0,23,340,106,4,2);
 // UVs on the raised buttons and fascia share the original SMSMED markings.
 if(typeof document!=='undefined'){
 const map=new T.TextureLoader().load(smsSurfaces[5],()=>window.dispatchEvent(new Event('motionchange')));
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const ink=new T.MeshBasicMaterial({map,toneMapped:false});
 ink.userData.local=true;
 const print=(g,x,y,z)=>{
   const pos=g.attributes.position,uv=g.attributes.uv;
   for(let j=0;j<pos.count;j++)uv.setXY(j,(269+x+pos.getX(j))/500,1-(215-y-pos.getY(j))/450);
   add(ink,g,x,y,z);
 };
 print(new T.PlaneGeometry(332,103),0,0,25.2);
 for(const x of [-62,-16,33,81,131])for(const y of [-24,24]){
   const g=new T.SphereGeometry(14.8,32,14);g.scale(1,1,.11);
   print(g,x,y,25.35);
 }
 print(new T.SphereGeometry(14,32,14).scale(1,1,.13),-109,-24,25.4);
 }
 Z(red,-109,29,25,26,3);
 section='cord';const path=new T.CatmullRomCurve3([[-181,0,0],[-219,-24,0],[-149,-86,-9],[-6,-85,-18],[35,-18,-28]].map(q=>V(...q)));
 const pts=[];
 for(let i=0;i<=400;i++){
   const v=path.getPointAt(i/400),t=path.getTangentAt(i/400),a=tau*i*34/400;
   pts.push([v.x+10*t.y*Math.sin(a),v.y-10*t.x*Math.sin(a),v.z+10*Math.cos(a)]);
 }
 tube(lead,pts,4.1,480,9);
}

const materials=window.smsFinishMaterials={
 chrome:polished,steel,brushed:dark,zinc:silver,pewter:trim,graphite:make(0x36373c,.43,.35),
 ivory:make(0xe4dfd1,.24,.38),champagne:make(0xd3b378,.67,.29),
 valve:make(0xf4d49a,.15,.18,{transparent:true,opacity:.4,depthWrite:false}),
 white:paint,pearl:make(0xd8dfe4,.12,.34),grey:make(0xa3a9af,.23,.35),cream:make(0xf0e0b9,.14,.36),trim:lead,sand:make(0xd3c6ab,.14,.52),
 rubber,leather:pad,slate:make(0x303c4b,.025,.65,{roughnessMap:grain,bumpMap:grain,bumpScale:.07}),thread:welt,
 blue,bluegrey:make(0x344860,.12,.55),bezel:black,glass:make(0x94abb6,.28,.16),amber:make(0x936433,.48,.25),
 red,teal:make(0x008999,.22,.34),bulb:make(0xf8fcff,.16,.21,{emissive:0xabb4ca}),
 clear:make(0xc6dae1,.21,.125,{transparent:true,opacity:.215,depthWrite:false}),
 opal:make(0xd7e4ef,.12,.28,{transparent:true,opacity:.65,depthWrite:false}),
 tint:make(0xc78b32,.2,.18,{transparent:true,opacity:.32,depthWrite:false}),
 smoke:make(0x545f70,.6,.12,{transparent:true,opacity:.56,depthWrite:false}),
 mist:make(0xb6ccdc,.03,.39),circuitBlue:make(0x639edc,.025,.36),
 ice:make(0x7dcae6,.09,.42),
 aqua:make(0x39b8dc,.04,.44),sky:make(0x4d9cca,.04,.37),purple:make(0x663680,.1,.44),yellow:make(0xf2b71f,.15,.37)
};
for(const m of Object.values(materials))m.side=T.DoubleSide;
// The vertical post passes through the collar. Both tightening wheels sit outside the bore.
// The shaft centre is also the origin of the bore. The locking screw
// runs along Z, at right angles to the Y post. Both jaws face the rail.
function postClamp(x,y,z,side,r,splitKnob=false){
 const previous=batches,parent=section;
 batches=new Map();
 fixed(r,splitKnob);
 const hardware=batches;
 batches=previous;
 const axes=new T.Matrix4().makeBasis(V(0,-1,0),V(0,0,side),V(-side,0,0));
 for(const [mat,geos] of hardware)for(const g of geos){
   section=g.userData.section==='lever'?parent:g.userData.section;
   add(mat,g.applyMatrix4(axes),x,y,z);
 }
 section=parent;
}
function handgrips(offset=228){
 for(const s of signs){
   const z=s*offset;
   section='clamp';postClamp(0,0,z,s,7);
   section='grip';
   Y(polished,0,-92,92,z,7);
   tube(polished,[[0,92,z],[0,106,z],[14,124,z],[77,122,z],[103,139,z],[107,178,z],[78,227,z],[-37,391,z]],7,88,18);
   rod(trim,[-37,391,z],[-40,395,z],7);
 }
}
function armStrap(x,y,z){
 const arch=new T.CatmullRomCurve3([[-32,-66],[-18,-82],[0,-84],[53,-70],[74,-35],[80,4],[71,48],[46,73],[0,84],[-18,82],[-32,66]].map(([v,w])=>V(x,y+v,z+w)));
 const strap=new T.TubeGeometry(arch,72,2.9,24),ap=strap.attributes.position;
 for(let j=0;j<ap.count;j++){
   const dx=ap.getX(j)-x;
   ap.setX(j,x+Math.sign(dx)*16.5*Math.pow(Math.abs(dx/2.9),.36));
 }
 strap.computeVertexNormals();add(welt,strap);
}
function wideSupport(){
 section='clamp';postClamp(-114,0,-85,-1,9);
 section='rod';
 Y(polished,-114,-74,204,-85,9);
 X(steel,-136,-93,176,-85,17);
 X(polished,-93,0,176,-85,10);
 Z(steel,0,176,-97,-29,16);
 screw(-114,176,-102,-1,9);
 section='cushion';
 box(steel,0,176,-30,170,142,8,4);
 box(welt,0,176,-25,190,166,7,3);
 const cushion=smsCushion(212,52,188,23,1,22).rotateX(pi/2);
 const pos=cushion.attributes.position;
 for(let j=0;j<pos.count;j++)pos.setZ(j,pos.getZ(j)+17*Math.max(0,pos.getY(j)/94)**2);
 cushion.computeVertexNormals();add(pad,cushion,0,176,0);
}
function armrest(){
 add(pad,smsCushion(470,50,164,22,1,23),0,173,0);
 box(welt,0,149,0,454,5,150,2);
 box(steel,0,141,0,453,13,151,5);
 armStrap(9,173,0);
 for(const x of [-189,192]){
   Y(silver,x,128,135,0,17,22);
   Y(trim,x,125,129,0,13);
 }
 section='rod';
 Y(polished,192,-98,128,0,10);
 Y(silver,192,93,125,0,16,14);
 Z(steel,192,108,-17,17,14);
 screw(192,108,17,1,9);
 Y(steel,192,-100,-97,0,9,10);
 section='clamp';postClamp(192,0,0,1,10);
}
function femur(){
 section='clamp';postClamp(-128,0,16,1,10);section='rod';
 Y(polished,-128,-89,305,16,10);
 Z(silver,-128,218,-6,44,17);
 section='cushion';tube(pad,[[-116,218,28],[-86,201,53],[-13,192,56],[55,196,54],[123,231,16]],29,80,30);
 for(const p of [[-116,218,28],[123,231,16]])add(pad,new T.SphereGeometry(29,36,24),...p);
 X(polished,-134,-101,218,28,14);screw(-128,218,44);
}
function boots(){
 for(const s of signs){
   const z=245*s;section='mount';
   box(silver,0,0,z,73,126,69,9);
   section='arm';for(const y of [-42,41]){
     const a=[20,y,z],b=[682,232+y,z];
     rod(steel,a,b,11);rod(polished,a,[312,103+y,z],14);
     rod(silver,[302,99+y,z],[316,104+y,z],16);
     Z(silver,23,y,z-43,z+43,17);screw(23,y,z+44*s,s,9);
   }
   section='joint';box(paint,631,205,z,125,114,64,12,.34);
   X(polished,604,733,227,z,9);thread(707,227,z,'x',45,7,3);
   Y(steel,752,182,268,z,5);for(const y of [183,267])Y(trim,752,y-6,y+6,z,9);
   knob(633,202,z+s*30,s);
   rod(polished,[528,128,z],[571,54,z],4);
   rod(black,[553,84,z],[577,47,z],8);
   // Separate heel cup, rigid shell, toe pad, ankle and instep straps.
   section='boot';box(paint,568,254,z,206,36,116,16,.34);
   box(pad,556,278,z,195,36,104,17,.34);
   box(paint,646,367,z,43,206,112,18,.15);
   box(pad,622,365,z,48,209,106,21,.15);
   for(const k of signs)box(paint,603,301,z+k*54,117,93,12,6,.34);
   section='straps';for(const [x,y,w,h,rz] of [[488,253,32,84,.34],[557,276,34,90,.34],[634,341,98,31,.15],[622,424,97,28,.15]]){
     box(welt,x,y,z,w,h,127,9,rz);
     screw(x,y,z+64*s,s,5);
   }
   rod(polished,[637,398,z],[707,428,z],6);
   rod(steel,[698,454,z],[720,408,z],4);
 }
}
// A pair of formed saddles on independently adjustable side arms. The
// split table panels behind the kit give the rails their mounting surface.
function proctology(){
 const panel=make(0x777987,.015,.74,{roughnessMap:grain,bumpMap:grain,bumpScale:.04});
 panel.userData.local=true;
 const foam=pad.clone();
 foam.color.set(0x30313a);foam.emissive.set(0x14151b);
 foam.onBeforeCompile=pad.onBeforeCompile;foam.userData.local=true;
 const saddle=()=>{
   // Form the entire thickness around each trough, including the rounded
   // lips. This keeps the underside continuous when viewed from below.
   const g=new T.BoxGeometry(2,2,2,72,10,52),p=g.attributes.position;
   for(let i=0;i<p.count;i++){
     const u=p.getX(i),v=p.getY(i),w=p.getZ(i);
     const x=100*u,z=126*w,dx=Math.max(0,Math.abs(x)-61),dz=Math.max(0,Math.abs(z)-84);
     const d=Math.hypot(dx,dz),blend=Math.max(0,Math.abs(v)-.25)/.75;
     const corner=Math.max(0,d-40)/Math.max(1,d);
     const lip=(1-Math.sqrt(1-blend*blend))*5;
     const across=(x-Math.sign(u)*dx*corner)*(1-lip/100);
     const along=(z-Math.sign(w)*dz*corner)*(1-lip/126);
     const t=along/126,a=across*.0126;
     const radius=102+5*t-7*v;
     const fall=38*Math.pow(Math.max(0,-t),3);
     p.setXYZ(i,radius*Math.sin(a),103-radius*Math.cos(a)-fall+3*t,along);
   }
   g.computeVertexNormals();
   return g;
 };
 const roller=new T.LatheGeometry([[0,-190],[23,-190],[28,-189],[31,-186],[32,-181],[32,181],[31,186],[28,189],[23,190],[0,190]].map(p=>new T.Vector2(...p)),72);
 section='roller';
 add(foam,roller.rotateZ(-pi/2),0,222,264);
 for(const s of signs){
   const x=s*111,side=s*230;
   section='table';
   box(panel,s*105,0,-49,205,550,81,19);
   box(dark,s*105,-2,-93,200,525,13,5);
   box(silver,s*105,-2,-101,187,506,5,2);
   for(const ix of [-1,1])for(const y of [-229,0,229])screw(s*105+ix*76,y,-104,-1);
   box(silver,side,2,-55,13,519,38,5);
   for(const y of [-231,-105,109,221]){
     X(steel,s*197,side,y,-55,12);
     X(polished,side,side+s*8,y,-55,8);
     rod(trim,[side+s*8,y,-55],[side+s*9,y,-55],3,3,6);
   }
   // Incline the backrest and its rail brackets as one assembly.
   for(const y of [220,-50]){
     box(steel,side,y,-38,26,32,38,5);
     Z(dark,side,y,-21,-8,11);
     Z(silver,side,y,-9,-4,10);
   }
   section='base';
   tube(polished,[[side,216,-44],[side,221,219],[side,222,245],[s*224,222,258],[s*211,222,264],[s*192,222,264]],7.5,72,22);
   section='roller';
   X(welt,s*189,s*193,222,264,24);
   X(silver,s*193,s*197,222,264,21,19);
   X(polished,s*197,s*206,222,264,12,9);
   section=s<0?'cushion':'saddleR';
   add(foam,saddle(),x,-24,126);
   add(welt,new T.RoundedBoxGeometry(57,7,85,4,3),x,-33,145);
   box(steel,x,-38,145,51,5,78,2);
   for(const offset of [-26,26])Y(polished,x,-43,-40,145+offset,5);
   section=s<0?'armL':'armR';
   const joint=s*102;
   tube(polished,[[side,-51,1],[side,-34,112],[side,-32,148],[s*225,-35,161],[s*210,-40,166],[joint,-84,166]],6.8,64,20);
   Y(silver,x,-52,-40,145,13,16);
   rod(polished,[x,-48,145],[joint,-94,166],9);
   rod(steel,[joint-4*s,-105,171],[joint+4*s,-66,156],16,17);
   rod(silver,[joint-5*s,-109,173],[joint-4*s,-103,171],14,16);
   Z(polished,joint,-99,172,195,9);
   Z(trim,joint,-99,195,199,8);
   Z(black,joint,-99,199,201,5);
   const tip=[joint+53*s,-111,192];
   rod(silver,[joint,-99,192],tip,3.5);
   add(black,new T.SphereGeometry(7,24,14),...tip);
 }
 for(const parts of batches.values())for(const g of parts){
   if(g.userData.section==='table')g.rotateX(-.17);
 }
}
function dragerTrap(){
 // WaterLock2. The label and the three sockets face +Z. The translucent
 // collector bows out behind the label, opposite the single blue outlet.
 function resin(color,alpha,roughness,order){
   const m=make(color,.035,roughness,{transparent:true,opacity:alpha,depthWrite:false});
   m.userData.local=true;m.userData.order=order;
   m.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
       'float rim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.6);',
       'diffuseColor.a = mix(diffuseColor.a, .81, rim);',
       'outgoingLight += rim * vec3(.28,.32,.41);',
       '#include <opaque_fragment>'
     ].join('\n'));
   };
   return m;
 }
 const wall=resin(0xc3d1ea,.32,.19,2),edge=resin(0xe3e8f4,.49,.21,3),inner=resin(0xbdcfe7,.44,.34,1);
 const blue=make(0x03467a,.14,.26),azure=make(0x05649b,.08,.26),seal=make(0x142d51,.04,.42);
 const white=make(0xf1e9de,.01,.33),ivory=make(0xc9bcaf,0,.48);
 for(const m of [blue,azure,seal,white,ivory])m.userData.local=true;
 const ring=(m,x,y,z,r,t)=>add(m,new T.TorusGeometry(r,t,12,64),x,y,z);
 function fitting(m,x,y,z,dir,profile){
   const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),64);
   add(m,g.rotateX(dir*pi/2),x,y,z);
 }
 // The reservoir has a narrower floor, swept rear wall and a moulded
 // shoulder. Both the retaining ribs and the window follow the same bow.
 function shell(m,x,y,z,w,h,d,r){
   const g=new RoundedBoxGeometry(w,h,d,5,r).translate(x,y,z);
   const p=g.attributes.position;
   for(let j=0;j<p.count;j++){
     const u=p.getX(j),v=p.getY(j),t=p.getZ(j),k=Math.max(0,-t/69);
     const bend=1-((u+29)/72)**2;
     p.setXYZ(j,u+(u+28)*(-.032*k),v*(1-.12*k),t-k*(14*bend+v*.22));
   }
   g.computeVertexNormals();add(m,g);
 }
 section='cup';
 shell(wall,-29,-1,-30,140,85,78,9);
 shell(inner,-29,-3,-30,130,74,67,7);
 shell(edge,-29,-2,-64,137,79,8,3);
 shell(inner,-30,15,-62,132,13,8,2);
 shell(edge,-30,22,-67,130,2,3,1);
 shell(edge,-30,6,-67,130,2.5,3,1);
 shell(edge,-28,-30,-62,128,3,8,1.4);
 shell(wall,-64,34,-34,66,15,65,5);
 for(let k=0;k<5;k++)shell(edge,6+k*8,41,-35,4,6,54,2);
 box(edge,-14,-46,-15,52,8,43,3);
 box(wall,-14,-50,-7,51,5,22,2);
 for(const x of [-35,7])box(edge,x,-47,-10,3,8,33,1.2);
 section='base';
 box(blue,-34,3,13,131,71,22,7);
 box(azure,-34,3,23,126,66,4,2);
 box(blue,-75,33,-5,47,15,35,5);
 box(blue,65,0,-1,66,88,24,8);
 box(seal,58,0,10,76,82,8,4);
 box(wall,0,0,14,202,94,20,9);
 box(edge,0,0,6,203,95,7,3);
 box(wall,67,1,-11,67,92,55,9);
 box(blue,68,40,-14,58,11,44,4);
 box(edge,67,-1,-37,63,83,6,3);
 box(edge,-33,-39,19,126,5,8,2);
 for(const x of [-94,95])for(const y of [-38,38])Z(edge,x,y,21,24,2.3);
 box(white,-39,2,26,108,53,2,1);
 section='ports';
 // Distinct membrane housings, flanged collars and open, tapered spigots.
 for(const [x,y,r,l] of [[64,17,26,36],[73,-23,17,32]]){
   Z(ivory,x,y,13,25,r);
   ring(wall,x,y,24,r+1,1.8);
   ring(white,x,y,26,r-1.5,1.6);
   Z(white,x,y,25,30,r-2,r-4);
   ring(ivory,x,y,29.7,r-5,.65);
   fitting(white,x,y,29,1,[[r-4,0],[r-6,2],[11,4],[10,6],[9.4,l-2],[9,l],[7,l],[6.8,l-1],[6.8,0],[r-4,0]]);
   Z(ivory,x,y,29,31,6.9);
   ring(white,x,y,29+l-1,9,.55);
 }
 for(const [x,y,z,dir,len] of [[36,-24,23,1,43],[77,8,-39,-1,30]]){
   section=dir===1?'ports':'outlet';
   Z(seal,x,y,z-dir*4,z+dir*3,12);
   ring(edge,x,y,z,12,1.5);
   fitting(blue,x,y,z,dir,[[11,0],[11.5,4],[10,6],[9,len-1],[8.5,len],[7,len],[6.5,len-1],[6.5,0],[11,0]]);
   ring(azure,x,y,z+dir*(len-1),8.5,.8);
   Z(azure,x,y,z,z+dir*3,6.6);
 }
 section='base';
 ring(edge,50,6,-40,8,1.5);
 Z(inner,50,6,-42,-36,6);
}
function trap(i){
 const glass=make(0x8fa4bf,.55,.12,{transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide}),milk=make(0xb1bfce,.45,.2,{transparent:true,opacity:.53,depthWrite:false,side:T.DoubleSide});
 glass.userData.local=milk.userData.local=true;
 const first=i===49,R=first?70:84;
 const turn=(m,points)=>add(m,new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),80));
 section='cup';turn(first?materials.smoke:glass,[[0,-134],[27,-132],[R-16,-119],[R-5,-101],[R-2,-86],[R,-6],[R-4,-6],[R-7,-86],[R-11,-102],[R-22,-119],[23,-127],[0,-129]]);
 Y(glass,0,-101,1,0,14,22);Y(milk,0,-8,5,0,R+4);
 Y(first?trim:black,0,-14,-10,0,R+1);
 section='ports';Y(glass,0,0,first?42:74,0,R+13);
 for(const y of first?[0,4,34,39]:[0,6,61,69])Y(milk,0,y,y+3,0,R+15);
 if(first){
   turn(materials.smoke,[[R+8,41],[R+7,49],[R,64],[55,78],[30,88],[0,90]]);
   for(let j=0;j<46;j++)Y(milk,83*Math.cos(tau*j/46),8,33,83*Math.sin(tau*j/46),1.5);
 }else{
   Y(glass,0,74,94,0,R+10,R+5);
   Y(glass,0,92,107,0,R,45);Y(milk,22,105,113,0,28);
   box(glass,-9,104,0,122,11,32,5,.13);
 }
 X(glass,R,124,first?22:39,0,first?14:20);
 X(milk,121,126,first?22:39,0,first?17:22);
 X(materials.glass,126,126.2,first?22:39,0,first?11:17);
}
// Reuse the catalogue hardware. New fittings follow the same local frame as the rail.
window.smsTableOptions=root=>{
 const {index:i,scale,center}=root.userData;
 const options=new Map(),followers=[];
 const pieces=names=>root.children.filter(m=>names.includes(m.userData.piece));
 function option(key,names){
   const meshes=pieces(names);
   options.set(key,{meshes,enabled:meshes.length>0});
 }
 function fitting(key,anchor,x,y,build){
   const parent=new T.Group(),fittings=new T.Group();
   batches=new Map();section=key;build();
   for(const [mat,geos] of batches){
     const g=mergeGeometries(geos.map(a=>a.index?a.toNonIndexed():a));
     const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;fittings.add(m);
   }
   batches=null;
   fittings.scale.setScalar(scale);
   fittings.position.set(x,y,0).sub(center).multiplyScalar(scale);
   parent.add(fittings);root.add(parent);
   const joint=pieces([anchor])[0];
   followers.push(()=>{parent.position.copy(joint.position);parent.quaternion.copy(joint.quaternion)});
   parent.visible=false;options.get(key).meshes.push(parent);
 }
 option('arms',['near','far']);
 option('iv',['standBack']);
 option('arch',['pole']);
 option('grips',[]);
 if(!i){
   option('knees',['nearRight','farLeft']);
   option('side',['nearBack','farBack']);
 }else{
   fitting('arms','seat',0,-52,()=>{
     for(const s of signs){
       for(const x of [-115,84])armBracket(x,0,295.5,s,439*s);
       box(steel,-8,46,s*439,480,15,151,5);
       add(pad,smsCushion(490,53,160,19,1,22),-8,79,s*439);
       armStrap(-15,79,s*439);
     }
   });
   fitting('iv','seat',154,-52,()=>{postClamp(0,0,-331.5,-1,7);hook(0,0,-331.5)});
   fitting('arch','seat',-194,-52,()=>{
     postClamp(0,0,-331.5,-1,9);
     tube(polished,[[0,-78,-331.5],[0,132,-331.5],[0,470,-331.5],[0,536,-317],[0,565,-253],[0,565,270],[0,559,322]],9);
   });
 }
 fitting('grips',i?'seat':'pad',0,i?-52:707,()=>handgrips(i?331.5:312));
 return {options,sync(){for(const update of followers)update()},
   toggle(key){
     const choice=options.get(key);
     choice.enabled=!choice.enabled;
     if(choice.enabled&&['grips','arms'].includes(key))options.get(key==='arms'?'grips':'arms').enabled=false;
     for(const {enabled,meshes} of options.values())for(const m of meshes)m.visible=enabled;
   }
 };
};
function screenFrame(){
 tube(polished,[[0,-422,0],[0,-220,0],[0,-55,0],[3,-22,0],[19,-4,0],[56,0,0],[365,0,0],[408,3,0],[430,17,0],[439,47,0]],8,112,24);
 Y(steel,0,-423,-420,0,7.5,8);
 rod(steel,[438.4,45,0],[439.3,48,0],8,7.5);
 section='clamp';postClamp(0,-333,0,1,8);
}
const designs={
 16:[screenFrame,-.36,.19,[[215,0,0],[0,-333,70]]],
 21:[handgrips,-.6,.34,[[-25,375,228],[0,0,247]]],
 24:[armrest,.39,.45,[[-126,200,52],[172,4,0]]],
 36:[wideSupport,-.46,.22,[[68,209,20],[-114,0,-116]]],
 25:[femur,-.37,.31,[[12,192,67],[-128,0,35]]],
 28:[boots,.47,.35,[[616,426,245],[318,147,245]]],
 29:[proctology,.69,.092,[[-119,31,152],[-230,-32,99]]],
 48:[dragerTrap,-.36,.32,[[-57,28,-57],[36,-24,65]]],
 49:[()=>trap(49),-.42,.1,[[0,-86,65],[111,22,9]]],
 50:[()=>trap(50),-.43,.15,[[0,-86,82],[111,39,12]]],
 0:[table,.756,.116,[[-675,776,93],[106,374,172]]],
 20:[clamp,-.34,.21,[[-5,25,26],[-99,-42,2]]],
 30:[fixed,.51,.18,[[-10,67,26],[69,-31,5]]],
 27:[()=>{postClamp(0,0,0,1,8,true);section='support';support(0,0,0,1,true)},1.02,.17,[[0,192,-51],[0,6,20]]],
 33:[()=>{postClamp(0,0,0,1,8,true);section='support';support(0,0,0,1)},.95,.21,[[0,199,-50],[0,4,21]]],
 31:[()=>{hook(0,0,0);section='clamp';postClamp(0,0,0,-1,7)},.26,.11,[[-115,496,0],[0,0,-20]]],
 23:[()=>cup(0,0,0),-1.39,.44,[[74,189,56],[0,-34,0]]],
 22:[handset,.24,.21,[[34,24,28],[-105,-91,-10]]]
};
window.smsPrecision=function(i){
 if(!designs[i])return null;
 const [build,heading,elevation,points]=designs[i];
 batches=new Map();section='base';build();
 const root=new T.Group();
 for(const [m,geos] of batches){
   for(const [group,parts] of smsPack(geos)){
   const g=mergeGeometries(parts.map(a=>a.index?a.toNonIndexed():a));
   const mesh=new T.Mesh(g,m);
   mesh.castShadow=mesh.receiveShadow=!m.transparent;
   mesh.renderOrder=m.userData.order||0;
   mesh.userData.piece=group;root.add(mesh);
   }
 }

 batches=null;
 return smsFinishModel(root,i,heading,elevation,points);
};
})();

// One hand control for both the rail mount and the enlarged, operable view.
// Local units are millimetres. The button centres also drive the touch targets.
window.smsHandControl=function(rows){
 const T=THREE,group=new T.Group(),height=rows*48+128,width=124;
 const shell=new T.MeshStandardMaterial({color:0xe4e4e1,roughness:.35,metalness:.09});
 const face=new T.MeshStandardMaterial({color:0xd3d4d3,roughness:.5});
 const black=new T.MeshStandardMaterial({color:0x10121b,roughness:.52});
 const red=new T.MeshStandardMaterial({color:0xd3122f,roughness:.43});
 const rim=new T.MeshStandardMaterial({color:0x8d9aa6,metalness:.8,roughness:.23});
 const glow=new T.MeshBasicMaterial({color:0x1bbaa5});
 function place(mat,geo,x,y,z){
   mat.userData.local=true;
   const m=new T.Mesh(geo,mat);m.position.set(x,-y,z);group.add(m);
 }
 function button(mat,x,y,r){
   place(rim,new T.CylinderGeometry(r+1.4,r+1.4,2,48).rotateX(Math.PI/2),x,y,23);
   place(mat,new T.CylinderGeometry(r-1,r,3,48).rotateX(Math.PI/2),x,y,25.5);
   place(mat,new T.SphereGeometry(r-1,36,14).scale(1,1,.18),x,y,26.7);
 }
 place(shell,new T.RoundedBoxGeometry(width,height,39,5,18),0,height/2,0);
 place(rim,new T.RoundedBoxGeometry(111,height-26,4,3,2),0,height/2,19);
 place(face,new T.RoundedBoxGeometry(108,height-29,3,3,1.4),0,height/2,21);
 for(let j=0;j<rows;j++)for(const dir of [-1,1])button(black,dir*25,39+j*48,17);
 button(red,25,height-80,16);
 button(glow,-25,height-80,4);
 place(shell,new T.CylinderGeometry(7,5,19,16),0,height+7,0);
 const coil=[];
 for(let i=0;i<=360;i++){
   const u=i/360,a=u*Math.PI*42,r=Math.min(1,u*9)*6;
   coil.push(new T.Vector3(71*Math.sin(u*Math.PI*.66)+r*Math.cos(a),-height-12-27*Math.sin(u*5.3)+94*u*u,-34*u+r*Math.sin(a)));
 }
 place(shell,new T.TubeGeometry(new T.CatmullRomCurve3(coil),360,2.8,8,false),0,0,0);
 group.userData.height=height;
 return group;
};
