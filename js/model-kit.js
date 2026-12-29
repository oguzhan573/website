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
    let finish=smsFinishMaterials[mat.name||mat];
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
  return {mix,add,shift,center,push,skin,quad,rect,loft,block,rod,rail,pipe,corrugated,ball,disc,ring,grid,build,turn,pivot,part};
};
