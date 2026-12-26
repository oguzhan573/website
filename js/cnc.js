// A small machining centre, drawn in the same lit scene as the products.
window.smsMill=function(){
  const T=THREE,root=new T.Group(),head=new T.Group(),tool=new T.Group(),mat=smsFinishMaterials;
  root.add(head);head.add(tool);
  const add=(parent,material,g,x,y,z)=>{
    const m=new T.Mesh(g,mat[material]);
    m.position.set(x,y,z);m.receiveShadow=m.castShadow=true;parent.add(m);
    return m;
  };
  function block(parent,material,x,y,z,w,h,d,r=.009){
    return add(parent,material,new T.RoundedBoxGeometry(w,h,d,2,r),x,y,z);
  }
  function turn(parent,m,y,h,top,bottom=top,x=0,z=0,sides=64){
    return add(parent,m,new T.CylinderGeometry(top,bottom,h,sides),x,y,z);
  }
  const circle=(x,y,r)=>{
    const path=new T.Path();path.absarc(x,y,r,0,2*Math.PI,true);return path;
  };
  // The face is machined through to a recessed floor. The four holes are open.
  function plate(y,d,slot,metal){
    const s=new T.Shape();
    s.moveTo(-.54,-.43);s.lineTo(.54,-.43);s.lineTo(.6,-.37);s.lineTo(.6,.37);
    s.lineTo(.54,.43);s.lineTo(-.54,.43);s.lineTo(-.6,.37);s.lineTo(-.6,-.37);s.closePath();
    for(const x of [-.45,.45])for(const z of [-.29,.29])s.holes.push(circle(x,z,.063));
    if(slot)s.holes.push(circle(0,0,.321));
    const g=new T.ExtrudeGeometry(s,{depth:d,curveSegments:48,bevelThickness:.005,bevelSize:.005,bevelSegments:2}).rotateX(-Math.PI/2);
    add(root,metal,g,0,y,0);
  }
  block(root,'bluegrey',0,-.786,0,1.95,.2,1.35,.038);
  for(let j=-3;j<=3;j++)block(root,'steel',0,-.64,j*.19,1.96,.095,.159);
  for(const sign of [-1,1]){
    block(root,'brushed',sign*.72,-.478,0,.24,.237,.89,.022);
    block(root,'bluegrey',sign*.801,-.54,0,.203,.107,1.12,.014);
    for(const z of [-.46,.46]){
      turn(root,'chrome',-.46,.05,.061,.061,sign*.81,z);
      turn(root,'bezel',-.433,.004,.031,.031,sign*.81,z,6);
    }
    for(const z of [-.29,.29])turn(root,'rubber',-.592,.006,.065,.065,sign*.45,z);
  }
  plate(-.584,.154,false,'brushed');plate(-.42,.086,true,'zinc');
  turn(root,'steel',-.377,.094,.225);
  for(const r of [.105,.158,.211]){
    add(root,'brushed',new T.TorusGeometry(r,.0013,6,96).rotateX(Math.PI/2),0,-.33,0);
  }
  // Spindle, collet nut, carbide flutes.
  for(const spec of [
    ['graphite',.95,.059,.265],['steel',.756,.33,.252],['blue',.61,.054,.26],
    ['chrome',.532,.109,.243],['brushed',.447,.075,.239,.168],
    ['graphite',.37,.077,.17],['chrome',.305,.06,.161,.137],
    ['steel',.21,.13,.127,.102],['graphite',.089,.115,.128],
    ['chrome',.018,.025,.11,.073],['steel',-.099,.21,.046]
  ])turn(head,...spec);
  for(let n=0;n<12;n++){
    const a=n*Math.PI/6;
    block(head,'rubber',.128*Math.sin(a),.091,.128*Math.cos(a),.019,.088,.008,.003).rotation.y=a;
    turn(head,'brushed',.78+n*.01,.003,.253);
  }
  turn(tool,'brushed',-.302,.224,.029);
  for(let i=0;i<4;i++){
    const path=[];
    for(let j=0;j<=40;j++){
      const a=Math.PI*i/2-j*.071;
      path.push(new T.Vector3(.033*Math.cos(a),-.18-j*.00577,.033*Math.sin(a)));
    }
    add(tool,'chrome',new T.TubeGeometry(new T.CatmullRomCurve3(path),50,.014,6),0,0,0);
  }
  root.userData={heading:0,feed(time){
    const a=time*.87;
    head.position.set(.273*Math.cos(a),0,.273*Math.sin(a));
    tool.rotation.y=-time*7;
    if(root.userData.light)root.userData.light.shadow.needsUpdate=true;
  }};
  return root;
};
