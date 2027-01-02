// One workpiece from a drawing to dispatch. The machined bore persists through inspection.
(()=>{
 if(!window.THREE)return;
 const T=THREE,canvas=document.createElement('canvas'),host=document.querySelector('#drawingStep');
 let stage=0,renderer,frame=0,show=false,start=0,last=0,draw;
 const part=new T.Group(),fixture=new T.Group(),head=new T.Group(),probe=new T.Group(),bolts=new T.Group(),crate=new T.Group();
 const root=new T.Group();root.add(part,fixture,head,probe,bolts,crate);root.userData.heading=0;
 const steel=new T.MeshStandardMaterial({color:0xc1d1db,metalness:.88,roughness:.32});
 const graphite=new T.MeshStandardMaterial({color:0x182836,metalness:.68,roughness:.34});
 const brass=new T.MeshStandardMaterial({color:0xeaa64d,metalness:.73,roughness:.28});
 const wood=new T.MeshStandardMaterial({color:0xbd9060,roughness:.78});
 function add(parent,g,m,x,y,z){
   const mesh=new T.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;
   mesh.position.set(x,y,z);parent.add(mesh);return mesh;
 }
 const box=(parent,m,x,y,z,w,h,d)=>add(parent,new T.RoundedBoxGeometry(w,h,d,2,.007),m,x,y,z);
 const cyl=(parent,m,y,r,h,n=48)=>add(parent,new T.CylinderGeometry(r,r,h,n),m,0,y,0);
 const blank=box(part,steel,0,0,0,1.48,.24,1.05);
 const contour=new T.Shape();
 contour.moveTo(-.62,-.52);contour.lineTo(.62,-.52);contour.lineTo(.74,-.4);contour.lineTo(.74,.4);contour.lineTo(.62,.52);contour.lineTo(-.62,.52);contour.lineTo(-.74,.4);contour.lineTo(-.74,-.4);contour.closePath();
 function hole(x,y,r){const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);contour.holes.push(p)}
 hole(0,0,.265);
 for(const side of [-1,1]){
   box(fixture,graphite,0,-.06,.59*side,1.12,.29,.14);
   box(fixture,steel,0,.073,.59*side,1.15,.04,.16);
   box(crate,wood,.84*side,0,0,.08,.5,1.36);
   box(crate,wood,0,0,.64*side,1.65,.5,.08);
   for(const z of [-.36,.36]){
     const x=side*.54;hole(x,z,.057);
     const bolt=cyl(bolts,brass,.15,.083,.07,6);bolt.position.set(x,.15,z);
     const stem=cyl(bolts,graphite,.016,.048,.24);stem.position.set(x,.016,z);
   }
 }
 const plate=add(part,new T.ExtrudeGeometry(contour,{depth:.21,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:36}).rotateX(-Math.PI/2),steel,0,-.105,0);
 const wire=new T.MeshBasicMaterial({color:0x81ddff,wireframe:true,transparent:true,opacity:.35});
 box(fixture,graphite,0,-.25,0,1.42,.17,1.48);
 cyl(head,steel,.54,.145,.29);cyl(head,graphite,.37,.12,.08);cyl(head,brass,.18,.071,.31,8);
 box(head,steel,.081,.53,.083,.045,.25,.056);
 cyl(probe,graphite,.52,.084,.28);cyl(probe,steel,.284,.014,.23);
 add(probe,new T.SphereGeometry(.038,16,16),new T.MeshBasicMaterial({color:0xff584a}),0,.16,0);
 box(crate,wood,0,-.27,0,1.78,.06,1.4);const lid=box(crate,wood,0,.31,0,1.78,.08,1.4);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const schedule=()=>{if(show&&!frame&&!document.hidden&&stage>0)frame=requestAnimationFrame(render)};
 function render(now){
   frame=0;if(!show||!stage)return;
   if(window.smsPassage?.defer(schedule))return;
   const moving=!reduced.matches&&document.querySelector('.road').classList.contains('running');
   if(moving&&now-last<32){schedule();return}last=now;
   if(!renderer){
     const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});if(!gl)return;
     renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});draw=smsStudio(renderer);
   }
   const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
   if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
   const t=moving?(now-start)/1000:4.8,u=Math.min(1,t/3.7),a=u*6.283;
   blank.visible=stage===1||stage===3||stage===4&&u<.18;
   plate.visible=!blank.visible;
   plate.material=stage===2&&u<.42?wire:steel;
   fixture.visible=stage===3||stage===4;head.visible=stage===4;probe.visible=stage===5;
   bolts.visible=stage>=6;crate.visible=stage===7;
   head.position.set(.191*Math.cos(a),.36*Math.max(0,(u-.91)*11,1-u*9),.191*Math.sin(a));
   head.rotation.y=-t*17;probe.position.set(.55*Math.sin(t),.13*Math.abs(Math.cos(3*t)),.35*Math.cos(t));
   bolts.position.y=stage===6?.57*(1-u)**2:0;
   lid.position.y=.31+.69*(1-u);
   root.userData.was=undefined;
   draw(root,w,h,Math.min(h*.49,w*.39),.49+.24*Math.sin(t*.61),.53,0,0,1);
   if(moving)schedule();
 }
 window.smsFactoryStage=i=>{stage=i;start=performance.now();if(i)host.append(canvas);schedule()};
 new MutationObserver(schedule).observe(document.querySelector('.road'),{attributes:true,attributeFilter:['class']});
 new IntersectionObserver(([e])=>{show=e.isIntersecting;schedule()}).observe(host);
 new ResizeObserver(schedule).observe(host);
 document.addEventListener('visibilitychange',schedule);
})();
