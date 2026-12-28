// Room dimensions in metres. Static fittings are batched by surface finish.
window.smsRoom=function(scene){
 const T=THREE,pi=Math.PI,batches=new Map();
 const finish=(color,metalness=.12,roughness=.43)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const paint=finish(0xe1eceb),glass=finish(0x52858a,.21,.29),steel=finish(0xb7c8cf,.87,.29);
 const joint=finish(0x708b94),rubber=finish(0x19333e),teal=finish(0x106179);
 // Fixed room surfaces can use room coordinates for the diffuse bounce along
 // the wall joints and the wash of light from the perimeter strips.
 for(const mat of [paint,glass,steel,teal,joint]){
   mat.onBeforeCompile=shader=>{
     const varying='varying vec3 roomPoint;\n';
     shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomPoint=position;');
     shader.fragmentShader=varying+shader.fragmentShader.replace('#include <opaque_fragment>',[
       'vec2 wall=abs(roomPoint.xz);',
       'float h=roomPoint.y, endwall=max(wall.x,wall.y);',
       'float across=min(wall.x,wall.y);',
       'float wash=exp(-abs(3.02-h)*5.0);',
       'float beam=pow(.5+.5*cos(3.12*across+1.2),3.0);',
       'float bounce=.5+.28*smoothstep(.0,2.9,h)+.55*wash+.29*beam*smoothstep(1.25,3.2,h);',
       'bounce*=1.0-.35*smoothstep(4.1,5.,across);',
       'bounce*=1.0-.29*exp(-abs(h-.93)*14.);',
       'outgoingLight*=mix(.93,bounce,smoothstep(3.2,4.7,endwall));',
       'outgoingLight+=vec3(.3,.55,.62)*wash*smoothstep(4.4,4.94,endwall);',
       '#include <opaque_fragment>'
     ].join('\n'));
   };
 }
 const lamp=new T.MeshBasicMaterial({color:0xe9ffff,toneMapped:false});
 function batch(mat,g,x,y,z,rot=0){
   if(rot)g.rotateY(rot);
   g.translate(x,y,z);
   if(!batches.has(mat))batches.set(mat,[]);
   batches.get(mat).push(g.index?g.toNonIndexed():g);
 }
 function box(m,x,y,z,w,h,d,r=0,rot=0){
   batch(m,r?new T.RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),x,y,z,rot);
 }
 function texture(w,h,paint){
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
   paint(canvas.getContext('2d'),w,h);
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
 }
 function plaque(x,y,z,w,h,draw){
   const mat=new T.MeshBasicMaterial({map:texture(768,Math.max(80,Math.round(768*h/w)),draw),toneMapped:false});
   batch(mat,new T.PlaneGeometry(w,h),x,y,z);
 }
 // Continuous resin flooring with diffuse overhead reflections and contact shadows.
 const floorMap=texture(1024,1024,(c,w,h)=>{
   const g=c.createRadialGradient(512,540,20,512,512,696);
   g.addColorStop(0,'#afc8ca');g.addColorStop(.72,'#80a5ae');g.addColorStop(1,'#405e66');c.fillStyle=g;c.fillRect(0,0,w,h);
   let seed=73;const rng=()=>((seed=seed*16807%2147483647)/2147483647);
   for(let k=0;k<120000;k++){c.fillStyle=k%2?'#ffffff25':'#24415a21';c.fillRect(w*rng(),h*rng(),1,1)}
   c.strokeStyle='#486c7544';c.lineWidth=1;
   for(let a=0;a<=1024;a+=128){c.strokeRect(a,0,128,h);c.strokeRect(0,a,w,128)}
   for(const x of [228,749]){c.shadowBlur=48;c.shadowColor='#fff';c.fillStyle='#e5ffff43';c.fillRect(x,175,44,638)}
 });
 const resin=finish(0xffffff,.15,.36);resin.map=floorMap;
 batch(resin,new T.PlaneGeometry(10,10).rotateX(-pi/2),0,0,0);
 const shadow=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(128,128,c=>{
   const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#081f2ada');g.addColorStop(.54,'#0c25345c');g.addColorStop(1,'#04223a00');c.fillStyle=g;c.fillRect(0,0,128,128);
 })});
 for(const [x,z,w,d] of [[0,0,2.1,1.12],[-1.65,-.69,1.32,.98],[2.45,-2,1.46,.87],[-2.6,-4.57,4,1]]){
   batch(shadow,new T.PlaneGeometry(w,d).rotateX(-pi/2),x,.004,z);
 }
 const ceiling=3.22;
 box(paint,0,ceiling+.06,0,10,.12,10);
 for(let j=-4;j<=4;j++){
   box(joint,j,ceiling,0,.009,.003,10);box(joint,0,ceiling,j,10,.003,.009);
 }
 for(const s of [-1,1]){
   for(const x of [-3,-1.46,1.46,3]){
     box(steel,x,3.19,1.71*s,.66,.05,2.42,.02);
     box(lamp,x,3.16,1.71*s,.59,.018,2.35,.01);
   }
   for(let k=0;k<12;k++)box(joint,0,3.215,s*(1.6+k*.029),1.92,.02,.014);
 }
 // Flush wall panels, inset service bands and coved skirtings on all four sides.
 for(let face=0;face<4;face++){
   const angle=face*pi/2;
   const panel=(mat,u,y,inset,w,h,d)=>box(mat,u*Math.cos(angle)-(5-inset)*Math.sin(angle),y,-u*Math.sin(angle)-(5-inset)*Math.cos(angle),w,h,d,0,angle);
   panel(joint,0,1.6,0,10,3.3,.08);
   for(let j=-4;j<4;j++){
     const u=(j+.5)*1.25;
     panel(paint,u,.52,.056,1.244,1.03,.068);
     panel(face===0?glass:teal,u,1.49,.056,1.244,.89,.068);
     panel(paint,u,2.6,.056,1.244,1.31,.068);
   }
   panel(steel,0,.07,.1,10,.14,.03);
   for(const y of [.97,2.02,3.07])panel(steel,0,y,.1,10,.045,.025);
   panel(lamp,0,3.025,.1,10,.018,.025);
   if(face!==0)for(const x of [-2.5,1.5]){
     panel(steel,x,1.27,.14,2,.2,.09);
     for(let j=0;j<7;j++)panel([teal,rubber,paint][j%3],x-.78+j*.24,1.27,.19,.126,.126,.03);
   }
 }
 // Sliding theatre doors and inset observation windows.
 box(steel,1.47,1.31,-4.82,2.59,2.62,.18,.026);
 for(const s of [-1,1]){
   const x=1.47+s*.585;
   box(teal,x,1.25,-4.715,1.16,2.5,.092,.016);
   box(steel,x,.18,-4.66,1.146,.32,.017);
   box(steel,x,1.58,-4.66,.56,.71,.032,.015);
   box(rubber,x,1.58,-4.64,.504,.655,.023,.011);
   box(glass,x,1.58,-4.623,.456,.612,.015,.007);
   plaque(x,1.58,-4.613,.45,.60,(c,w,h)=>{
     const grad=c.createLinearGradient(0,0,w,h);
     grad.addColorStop(0,'#193846');grad.addColorStop(.55,'#608594');grad.addColorStop(1,'#294754');
     c.fillStyle=grad;c.fillRect(0,0,w,h);
     c.fillStyle='#11273499';c.fillRect(s>0?105:594,0,37,h);c.fillRect(0,h*.68,w,38);
     c.fillStyle='#d9ffff4a';c.beginPath();c.moveTo(0,0);c.lineTo(w*.82,0);c.lineTo(0,h*.55);c.fill();
     c.fillStyle='#caffffac';c.fillRect(0,120,w,23);
   });
   box(steel,x-.425*s,1.2,-4.61,.038,.54,.083,.014);
 }
 plaque(1.47,2.71,-4.69,1.02,.214,(c,w,h)=>{
   c.fillStyle='#103f52';c.fillRect(0,0,w,h);c.fillStyle='#7af5df';c.fillRect(25,18,8,h-36);
   c.fillStyle='#efffff';c.font='600 82px Arial';c.fillText('OR   /   01',164,110);
 });
 // Recessed instrument storage, stainless counter and wall monitor.
 for(let j=0;j<5;j++){
   const x=-3.98+j*.69;
   box(paint,x,.45,-4.58,.681,.9,.58,.016);
   box(steel,x,.92,-4.56,.69,.065,.65,.01);
   for(const y of [.19,.5,.76]){
     box(joint,x,y-.128,-4.28,.664,.006,.012);box(steel,x,y,-4.26,.24,.017,.04,.008);
   }
   if(j>1)continue;
   box(steel,x,1.94,-4.7,.681,1.53,.394,.016);
   box(rubber,x,1.94,-4.49,.608,1.4,.03);
   for(const y of [1.33,1.65,1.97,2.29]){
     box(paint,x,y,-4.45,.58,.018,.066);
     for(let q=-2;q<=2;q++)box(q%2?glass:paint,x+q*.105,y+.113,-4.45,.085,.18+q*.015,.06,.009);
   }
 }
 box(rubber,-1.53,1.83,-4.69,1.86,1.086,.17,.033);
 plaque(-1.53,1.83,-4.598,1.78,1,(c,w,h)=>{
   c.fillStyle='#081c26';c.fillRect(0,0,w,h);c.font='bold 23px Arial';c.fillStyle='#fff';c.fillText('SMSMED     /     01',24,39);
   ['#70ffe7','#85cbff','#ffe496'].forEach((color,j)=>{
     const y=113+j*115;c.strokeStyle=c.fillStyle=color;c.lineWidth=3;c.beginPath();
     for(let x=0;x<546;x++){
       const u=x%107/107;
       const a=j===0?Math.exp(-((u-.54)**2)*400)-.38*Math.exp(-((u-.6)**2)*480):j===1?Math.sin(u*6.283)*Math.exp(-u*2):Math.min(1,u*9,Math.max(0,6-10*u));
       c.lineTo(24+x,y-50*a);
     }
     c.stroke();c.font='bold 66px Arial';c.fillText(['72','98','14'][j],628,y+11);
   });
 });
 for(let j=0;j<4;j++){
   const x=-2.25+.24*j;
   box(steel,x,1.09,-4.57,.14,.29,.14,.022);
   box(j%2?teal:rubber,x,1.247,-4.57,.11,.04,.11,.01);
   box(paint,x,1.08,-4.493,.123,.11,.012);
 }
 for(const x of [2.05,2.85])for(const z of [-2.22,-1.78]){
   box(steel,x,.53,z,.034,.92,.034,.01);
   batch(rubber,new T.TorusGeometry(.05,.019,10,24),x,.069,z);
 }
 for(const y of [.17,.56,.97]){
   box(steel,2.45,y,-2,.905,.042,.529,.012);
   box(y>.9?teal:paint,2.45,y+.042,-2,.872,.045,.505,.012);
 }
 for(let i=0;i<4;i++)box(paint,2.48,1.07+i*.053,-1.99,.55,.057,.34,.022);
 for(const [mat,parts] of batches){
   const mesh=new T.Mesh(T.mergeGeometries(parts),mat);mesh.receiveShadow=!mat.transparent;
   scene.add(mesh);
 }
};

// Keep the moving light local to this room. Shared catalogue materials stay unchanged.
window.smsSurgicalLight=function(scene,light,table){
 const T=THREE,up=new T.Vector3(0,1,0);
 const optics=light.children.filter(m=>m.isMesh&&
   (m.userData.shell===smsFinishMaterials.bulb||(/^lens/.test(m.userData.piece)&&m.userData.shell===smsFinishMaterials.clear)));
 const lenses=optics.map(m=>m.geometry.boundingBox.getCenter(new T.Vector3()));
 const positions=[new T.Vector3(),new T.Vector3()],axes=[new T.Vector3(),new T.Vector3()];
 const uniforms={lampPos:{value:positions},lampAxis:{value:axes},lampCount:{value:optics.length},lampPower:{value:0}};
 const finishes=new Map(),originals=new Map();
 table.traverse(m=>{
   if(!m.isMesh||!m.material.isMeshStandardMaterial)return;
   const original=m.material;
   originals.set(m,original);
   if(!finishes.has(original)){
     const material=original.clone();
     material.onBeforeCompile=shader=>{
       original.onBeforeCompile(shader);
       Object.assign(shader.uniforms,uniforms);
       shader.vertexShader='varying vec3 lampSurface;\n'+shader.vertexShader.replace('#include <project_vertex>',
         '#include <project_vertex>\nlampSurface=(modelMatrix*vec4(transformed,1.)).xyz;');
       shader.fragmentShader='varying vec3 lampSurface;uniform vec3 lampPos[2],lampAxis[2];uniform int lampCount;uniform float lampPower;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',[
         'for(int j=0;j<2;j++){if(j>=lampCount)break;vec3 ray=lampSurface-lampPos[j];',
         'float radius=length(ray-lampAxis[j]*dot(lampAxis[j],ray));',
         'float area=1.-smoothstep(.15,.59,radius);',
         'float incidence=max(0.,dot(inverseTransformDirection(normal,viewMatrix),-normalize(ray)));',
         'outgoingLight+=lampPower*area*incidence*(diffuseColor.rgb*2.+vec3(.12,.15,.16));}',
         '#include <opaque_fragment>'
       ].join('\n'));
     };
     finishes.set(original,material);
   }
   m.material=finishes.get(original);
   if(m.userData.shell)m.userData.shell=m.material;
 });
 const haze=new T.Mesh(new T.CylinderGeometry(.22,.48,1,64,1,true),new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms,
   vertexShader:'varying float v;void main(){v=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying float v;uniform float lampPower;void main(){gl_FragColor=vec4(.76,.93,1.,lampPower*.067*smoothstep(.0,1.,v)*(.44+v));}'
 }));
 const beams=optics.map((_,j)=>{const cone=j?haze.clone():haze;scene.add(cone);return cone});
 const center=new T.Vector3();
 return {
   update(power){
     uniforms.lampPower.value=power;
     for(const [j,led] of optics.entries()){
       led.updateWorldMatrix(true,false);
       const origin=positions[j].copy(lenses[j]).applyMatrix4(led.matrixWorld);
       center.set(optics.length===2?(j?.3:-.3):.06,.81,.04);
       const aim=axes[j].subVectors(center,origin),beam=beams[j];
       beam.position.copy(center).lerp(origin,.5);beam.scale.y=aim.length();aim.normalize();
       beam.quaternion.setFromUnitVectors(up,aim.clone().negate());
       beam.visible=light.visible&&power>0;
     }
   },
   dispose(){
     for(const beam of beams)scene.remove(beam);
     for(const [mesh,mat] of originals){
       mesh.material=mat;
       if(mesh.userData.shell)mesh.userData.shell=mat;
     }
     haze.geometry.dispose();haze.material.dispose();
     for(const mat of finishes.values())mat.dispose();
   }
 };
};

// A removable bedside trolley supports the standalone CWH-1020.
window.smsVentilatorStand=function(){
 const T=THREE,frame=new T.Group();
 function mount(mat,g,x,y,z){
   const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);frame.add(m);
 }
 const {white,steel,rubber,teal}=smsFinishMaterials;
 mount(white,new T.RoundedBoxGeometry(.73,.044,.54,2,.015),0,.808,0);
 mount(teal,new T.RoundedBoxGeometry(.69,.02,.495,2,.009),0,.78,0);
 mount(white,new T.RoundedBoxGeometry(.59,.07,.42,2,.014),0,.27,0);
 for(const x of [-.25,.25])for(const z of [-.175,.175]){
   mount(steel,new T.CylinderGeometry(.017,.017,.695,16),x,.43,z);
   mount(rubber,new T.TorusGeometry(.035,.013,10,22),x,.048,z);
   mount(steel,new T.CylinderGeometry(.022,.022,.025,16).rotateX(Math.PI/2),x,.048,z);
 }
 return frame;
};
