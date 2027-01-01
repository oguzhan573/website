/* Coordinates are measured in the reference view: +x right, +y down,
   +z toward the viewer. Metals, plastics and upholstery have distinct
   finishes. Only selected surfaces use the photographed finish or decal. */
window.smsModelKit = function(index){
  const T=THREE, V=T.Vector3, batches=new Map();
  let ink,section='base';
  function part(name){section=name}
  const vector=p=>new V(...p);
  function mix(a,b,f){return a.map((v,j)=>v+(b[j]-v)*f)}
  const add=(p,d)=>p.map((v,j)=>v+d[j]);
  const shift=(ps,d)=>ps.map(p=>add(p,d));
  const center=pts=>pts.reduce((sum,p)=>add(p,sum),[0,0,0]).map(v=>v/pts.length);
  // The image maps are packed at their original resolution.
  const [W,H]=[[1920,1080],[1920,1080],[1,1],[300,300],[500,450],[500,450],null,[300,398]][index]||[500,450];
  const skin=(name,strength=1,project=null)=>({name,strength,project});
  function push(mat,geometry){
    const g=geometry.index?geometry.toNonIndexed():geometry;
    g.userData.section=section;
    const a=g.attributes.position;
    let finish=mat.isMaterial?mat:smsFinishMaterials[mat.name||mat];
    if(!finish)throw Error('Missing material '+mat);
    if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(a.count*2),2));
    if(mat.strength&&window.smsSurfaces?.[index]&&typeof document!=='undefined'){
      if(!ink){
        const map=new T.TextureLoader().load(smsSurfaces[index],()=>dispatchEvent(new Event('motionchange')));
        map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
        ink=new T.MeshBasicMaterial({map,toneMapped:false,side:T.DoubleSide});
        ink.userData.local=true;
      }
      finish=ink;
      for(let i=0;i<a.count;i++){
        const x=a.getX(i),y=a.getY(i);
        const [u,v]=mat.project?mat.project(x,y,a.getZ(i)):[x,y];
        g.attributes.uv.setXY(i,u/W,1-v/H);
      }
    }
    if(!batches.has(finish))batches.set(finish,[]);
    batches.get(finish).push(g);
  }
  function triangles(m,points,indices){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    push(m,geometry);
  }
  function quad(m,a,b,c,d){triangles(m,[a,b,c,d],[0,1,2,0,2,3])}
  function rect(m,x0,y0,x1,y1,z){
    quad(m,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]);
  }
  // Two convex loops form a closed, tapered housing or an angled shelf.
  function loft(top,bottom,m,faces=[]){
    const cap=[];
    for(let i=1;i<top.length-1;i++)cap.push(0,i,i+1);
    triangles(faces[0]||m,top,cap);
    triangles(faces[1]||m,bottom,cap);
    for(let i=0;i<top.length;i++){
      const j=(i+1)%top.length;
      quad(faces[2+i]||m,top[i],top[j],bottom[j],bottom[i]);
    }
  }
  function block(m,x,y,z,w,h,d,r=0,angle=0){
    const upholstered=(m==='leather'||m==='slate')&&w>=145&&d>=95&&h>=20&&r>=7;
    const g=upholstered?smsCushion(w,h,d,r,-1):r?new T.RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d);
    if(angle)g.rotateZ(angle);
    g.translate(x,y,z);push(m,g);
  }
  function between(m,geo,a,b){
    const from=vector(a),to=vector(b),mid=from.clone().lerp(to,.5);
    const q=new T.Quaternion().setFromUnitVectors(new V(0,1,0),to.sub(from).normalize());
    geo.applyQuaternion(q);geo.translate(mid.x,mid.y,mid.z);push(m,geo);
  }
  function rod(m,a,b,r,tip=r,n=36){
    between(m,new T.CylinderGeometry(tip,r,vector(a).distanceTo(vector(b)),n),a,b);
  }
  function rail(m,a,b,w,d=w,r=.08*w){
    between(m,new T.RoundedBoxGeometry(w,vector(a).distanceTo(vector(b)),d,1,r),a,b);
  }
  function pipe(m,pts,r,steps=32,sides=10){
    const curve=new T.CatmullRomCurve3(pts.map(vector));
    push(m,new T.TubeGeometry(curve,steps,r,sides,false));
  }
  // Sweep a single pleated wall along the centreline instead of stacking
  // cylinders. Ring spacing is measured by arc length, even in tight bends.
  function corrugated(m,pts,radius){
    const path=new T.CatmullRomCurve3(pts.map(vector));
    path.arcLengthDivisions=640;
    const length=path.getLength(),folds=Math.max(1,Math.round(length/(radius*.49)));
    const steps=folds*4,sides=14;
    const geo=new T.TubeGeometry(path,steps,radius,sides,false);
    const pos=geo.attributes.position,nor=geo.attributes.normal;
    const origin=new V(),normal=new V(),point=new V();
    for(let j=0;j<=steps;j++){
      const phase=j*Math.PI/2;
      path.getPointAt(j/steps,origin);
      const R=radius*(.91+.12*Math.cos(phase));
      const tilt=radius*.12*folds*2*Math.PI/length*Math.sin(phase);
      for(let k=0;k<=sides;k++){
        const n=j*(sides+1)+k;
        normal.fromBufferAttribute(nor,n);
        point.copy(origin).addScaledVector(normal,R);
        pos.setXYZ(n,point.x,point.y,point.z);
        normal.addScaledVector(geo.tangents[j],tilt).normalize();
        nor.setXYZ(n,normal.x,normal.y,normal.z);
      }
    }
    push(m,geo);
  }
  function ball(m,x,y,z,w,h=w,d=w){
    const g=new T.SphereGeometry(1,24,14);g.scale(w,h,d);g.translate(x,y,z);push(m,g);
  }
  function disc(m,x,y,z,r,d,aspect=1){
    const g=new T.CylinderGeometry(r,r,d,40);
    g.rotateX(Math.PI/2);g.scale(aspect,1,1);g.translate(x,y,z);
    push(m,g);
  }
  function ring(m,x,y,z,r,d){
    const g=new T.TorusGeometry(r,d,8,40);g.translate(x,y,z);push(m,g);
  }
  // Smooth parametric faces for moulded shells and stitched seat pads.
  function grid(m,cols,rows,fn){
    const nodes=[],faces=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      nodes.push(fn(i/cols,j/rows));
      const k=j*(cols+1)+i;
      if(j&&i)faces.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1);
    }
    triangles(m,nodes,faces);
  }
  // Printed faces use local coordinates in mm. Mirroring Y during build
  // keeps the text upright, including labels on the horizontal cover.
  function print(x,y,z,w,h,draw,top=false){
    if(typeof document==='undefined')return;
    const sheet=document.createElement('canvas');
    const px=Math.min(9,1024/Math.max(w,h));
    sheet.width=Math.ceil(w*px);sheet.height=Math.ceil(h*px);
    const ctx=sheet.getContext('2d');
    ctx.scale(sheet.width/w,sheet.height/h);
    ctx.translate(w/2,h/2);
    const text=(word,x,y,size,color='#eef2f3',weight=600)=>{
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
      ctx.font=weight+' '+size+'px Arial, sans-serif';ctx.fillText(word,x,y);
    };
    draw(ctx,text);
    const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,side:T.DoubleSide});
    material.userData.local=true;
    push(material,new T.PlaneGeometry(w,h).rotateX(top?-Math.PI/2:Math.PI).translate(x,y,z));
  }
  // Keep catalogue details and their mounted versions on the same geometry.
  function mount(x,y,z,scale,name,assemble){
    const before=section,start=new Map([...batches].map(([m,a])=>[m,a.length]));
    assemble();
    for(const [m,a] of batches)for(const g of a.slice(start.get(m)||0)){
      g.scale(scale,scale,scale).translate(x,y,z);
      if(name)g.userData.section=name;
    }
    section=before;
  }
  // Apply a rigid hinge angle to the parts added by the callback.
  function pivot(x,y,z,rx,ry,assemble){
    const start=new Map([...batches].map(([m,a])=>[m,a.length]));
    assemble();
    for(const [m,a] of batches)for(const g of a.slice(start.get(m)||0)){
      g.translate(-x,-y,-z).rotateX(rx).rotateY(ry).translate(x,y,z);
    }
  }
  function turn(m,x,y,z,profile){
    const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),64);
    g.translate(x,y,z);push(m,g);
  }
  function build(cx,cy,cz,w,h,yaw=.16,pitch=.07,sx=1){
    const group=new T.Group();
    for(const [mat,parts] of batches){
      for(const [piece,batch] of smsPack(parts)){
      const g=T.mergeGeometries(batch);
      g.translate(-cx,-cy,-cz).scale(sx,-1,1);
      // Reverse triangle winding after mirroring the reference view.
      const ids=[];
      for(let n=0;n<g.attributes.position.count;n+=3)ids.push(n,n+2,n+1);
      g.setIndex(ids);
      const mesh=new T.Mesh(g,mat);
      mesh.castShadow=mesh.receiveShadow=!mat.transparent;
      mesh.userData.piece=piece;group.add(mesh);
      }
    }
    return group;
  }
  return {mix,add,shift,center,push,skin,quad,rect,loft,block,rod,rail,pipe,corrugated,ball,disc,ring,grid,build,turn,pivot,part,print,mount};
};

// Brass fittings, dial and filler cup are shared by the trolley and spare.
window.smsVaporizer=function(kit){
  const {block:b,disc:d,rod:r,ring,pipe,part,print,turn}=kit;
  const body='ivory',black='rubber',silver='zinc',metal='steel',dark='graphite',chrome='chrome';
  part('base');
  b(body,0,0,0,196,294,148,24);
  b('pewter',0,-143,0,196,9,146,4);
  b(body,0,-148,0,192,7,141,3);
  b('bluegrey',0,-152,0,162,3,110,1.4);
  print(0,-153.7,0,152,100,(c,t)=>{
    c.fillStyle='#e6e9e6';c.beginPath();c.ellipse(0,0,45,32,0,0,Math.PI*2);c.fill();
    t('SMS',0,1,32,'#344b76',800);
  },true);
  r(metal,[0,-147,-48],[0,-172,-48],22);
  b('grey',24,-175,-48,86,15,34,6);
  part('port');
  for(const x of [-43,43])r(metal,[x,10,-66],[x,10,-98],16);
  part('dial');
  d(silver,0,-64,75,78,12);ring(chrome,0,-64,81,74,2);
  d(black,0,-64,82,70,5);
  print(0,-64,84.8,143,143,(c,t)=>{
    for(let j=0;j<=25;j++){
      c.save();c.rotate(-j*Math.PI*.057);
      c.fillStyle='#eee';c.fillRect(-.62,-69,1.24,j%5===0?8:3.6);
      c.restore();
      const angle=-j*Math.PI*.057;
      if(j%5===0)t(j/5,55*Math.sin(angle),-55*Math.cos(angle),10);
    }
    t('VOL',54,-6,7);t('%',54,4,8);
  });
  b(black,0,-137,75,6,6,4,1,.78);
  d(metal,0,-64,90,44,12);ring(chrome,0,-64,96,42,1.4);
  d(silver,0,-64,98,38,5);
  d(dark,0,-64,105,34,12,.39);
  print(0,-64,111.25,22,62,(c,t)=>[...'PUSH ON'].forEach((ch,j)=>t(ch,0,-23+7.5*j,6.5)));
  part('tank');
  turn(body,0,0,76,[[0,37],[52,37],[56,41],[56,146],[53,153],[46,155],[0,155]]);
  r(metal,[0,141,132],[0,141,135],7);
  b(black,0,141,135,11,1,1,0,.75);
  b(metal,-45,97,109,7,64,6,2);
  b('glass',-45,97,113,4,57,3,1);
  for(const y of [67,127])b(chrome,-45,y,111,9,4,8,1);
  r(metal,[0,38,96],[0,18,96],25);
  r(chrome,[0,22,96],[0,19,96],27);
  r(dark,[0,18,96],[0,17,96],24);
  print(0,16.6,96,46,46,(c,t)=>{
    c.beginPath();c.moveTo(0,-17);c.lineTo(18,13);c.lineTo(-18,13);c.closePath();
    c.lineWidth=1.8;c.strokeStyle='white';c.stroke();t('!',0,3,16);
  },true);
  pipe(black,[[0,17,96],[9,9,118],[35,12,126],[58,43,117],[72,53,98],[70,41,82],[55,35,73]],1.35);
  d(metal,55,35,75,3.6,4);
};

// Absorber head and twin translucent canisters. Local +Z faces the operator.
window.smsAbsorber=function(kit,detail=true){
 const {block:b,disc:d,rod:r,ring,ball,turn,part,print,push}=kit;
 const black='rubber',brass='champagne',C='chrome',M='steel',G='graphite';
 part('base');
 b(black,0,-83,0,188,74,149,6);
 b(G,0,-116,0,189,2,149,1);
 b(black,0,-119,0,187,5,148,2);
 b(black,0,-94,75,176,42,5,2);
 r(black,[-135,-81,-15],[138,-81,-15],18);
 r(black,[95,-81,-15],[140,-81,-15],22);
 r(M,[120,-81,-15],[120,-38,-15],10);
 r(C,[-110,-81,-15],[-90,-81,-15],14);
 r(black,[-124,-82,-15],[-124,-52,-15],12);
 r(M,[-138,-81,-15],[-153,-81,-15],17);
 for(let j=0;j<15;j++){
   const a=j*2*Math.PI/15,y=-81+16*Math.cos(a),z=-15+16*Math.sin(a);
   r(C,[-153,y,z],[-138,y,z],1.5,1.5,8);
 }
 // Black toggle on the cover with a short horizontal lever.
 r(black,[-28,-117,-4],[-28,-151,-4],7);
 r(black,[-28,-135,-4],[-51,-135,-4],3.7);
 if(detail){
   print(0,-121.8,0,181,140,(c,t)=>{
     c.strokeStyle='#dfe1dd';c.lineWidth=.8;
     c.beginPath();c.arc(-61,-45,14,0,Math.PI*2);c.stroke();
     t('SMS',-61,-45,9);t('↑',8,-60,11);t('F R E S H   G A S',8,-48,6.4);
     t('OFF',-53,-10,7);t('BAG',66,-5,7);t('VENT',66,5,7);
     c.fillStyle='#eee';c.fillRect(53,-1,26,.9);
     t('APL',-72,36,7);t('VALVE',-72,45,7);
     t('CO₂  ABSORBER  SYSTEM',5,39,7);
     t('EXP',-66,55,7);t('↑',-66,65,10);t('INSP',71,55,7);t('↓',71,65,10);
   },true);
   print(0,-98,77.7,164,27,(c,t)=>{t('EXP  ↑',-66,0,6);t('CO₂  ABSORBER  SYSTEM',0,0,6.5);t('INSP  ↓',64,0,6)});
 }
 for(const s of [-1,1]){
   const x=s*26;
   part('base');
   b('zinc',s*75,52,0,11,221,18,2);
   b(M,s*66,158,0,28,8,18,2);
   r(black,[s*72,162,0],[s*72,174,0],8);
   part('port');
   const port=s*68;
   d(black,port,-68,83,13,19);
   d(C,port,-68,103,11,32);ring(M,port,-68,119,10,1.4);
   d('bezel',port,-68,119.2,8.3,.5);
   d(brass,x,-72,80,23,9);
   ring('valve',x,-72,86,21,3.3);
   d(G,x,-72,85,18,2);
   d('zinc',x,-72,89,13,5);
   d('white',x,-72,93,9,3);
   ball('clear',x,-72,89,20,20,24);
   ball('valve',x,-72,100,19.3,18,16);
   ring('clear',x,-72,93,20,2);
   for(const q of [-1,1]){
     b('valve',x+q*18,-72,94,7,9,15,2);
     b('valve',x,-72+q*19,94,8,6,14,2);
   }
   d(C,x,-72,115,3.2,4);
 }
 part('tank');
 turn(black,0,0,0,[[0,-52],[65,-52],[71,-47],[71,-35],[68,-31],[0,-31]]);
 for(const y of [-33,62]){
   r('clear',[0,y,0],[0,y+79,0],66,66,64);
   r('pearl',[0,y+1,0],[0,y+78,0],60,60,60);
   if(detail&&typeof document!=='undefined'){
     // Wrapped perforation pattern under the glass, not a flat front decal.
     const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;
     const ctx=canvas.getContext('2d');ctx.fillStyle='#dee0de';ctx.fillRect(0,0,64,64);
     ctx.fillStyle='#858483';
     for(let j=0;j<4;j++)for(let k=0;k<4;k++){
       ctx.beginPath();ctx.arc(4+8*(j%2)+k*16,8+j*16,3.6,0,2*Math.PI);ctx.fill();
     }
     const map=new THREE.CanvasTexture(canvas);
     map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(24,5);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
     const wall=new THREE.MeshStandardMaterial({map,roughness:.62,side:THREE.DoubleSide});
     wall.userData.local=true;
     push(wall,new THREE.CylinderGeometry(61,61,79,64,1,true).translate(0,y+39.5,0));
   }
   turn(black,0,y+78,0,[[0,0],[66,0],[70,3],[70,15],[66,18],[0,18]]);
   r(G,[0,y+79,0],[0,y+82,0],70.5,70.5,56);
 }
 turn(black,0,159,0,[[0,-2],[54,-2],[48,4],[20,10],[20,22],[16,25],[0,25]]);
};
