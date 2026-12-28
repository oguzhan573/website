// Original illustrative models based on Haas layout drawings. All lengths in mm.
// Local origin at the front of the bed, floor level. Doors slide along X.
window.smsMachine=function(id,code){
  const T=THREE, pi=Math.PI, lathe=id<2, vf=id===2, rotaryMill=id===3;
  const W=[2100,3000,2250,2300][id], D=[1250,1560,1690,2470][id];
  const H=[1680,1920,1742,2560][id], L=-W/2, R=W/2, deck=[590,625,480,795][id];
  const root=new T.Group(),fixed=new T.Group(),slides=[];
  let group=fixed;
  root.add(fixed);
  const paint=(color,metalness=.24,roughness=.37,extra={})=>new T.MeshStandardMaterial({color,metalness,roughness,...extra});
  const white=paint(0xe8ebed), grey=paint(0x646c72),coal=paint(0x353940),
    black=paint(0x191b20,.19,.32),rubber=paint(0x101215,.02,.62),red=paint(0xc6101a),
    yellow=paint(0xffc515),green=paint(0x52e5a3,.13,.21,{emissive:0x166a36}),
    chrome=paint(0xd6d8dc,.91,.19),steel=paint(0x9fa4aa,.78,.34),al=paint(0xcaced2,.55,.35),
    glass=paint(0x456471,.25,.13,{transparent:true,opacity:lathe?.21:.14,depthWrite:false}),
    lamp=paint(0xe5fbff,.12,.2,{emissive:0x8db5ba});
  // A fine directional finish for machined faces. Share the texture across
  // the four machines, without adding another draw pass for the cabinet.
  const satin=smsMachine.satin??=(()=>{
    const n=128,bytes=new Uint8Array(n*n*4);
    let seed=13;
    function grain(){seed=(seed*16807)%2147483647;return seed/2147483647}
    for(let y=0;y<n;y++){
      const row=171+grain()*62;
      for(let x=0;x<n;x++){
        const k=4*(y*n+x);
        bytes[k]=bytes[k+1]=bytes[k+2]=row+grain()*19;
        bytes[k+3]=255;
      }
    }
    const tex=new T.DataTexture(bytes,n,n,T.RGBAFormat);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.generateMipmaps=true;
    tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true;
    return tex;
  })();
  for(const mat of [steel,chrome,al]){
    mat.bumpMap=satin;mat.bumpScale=.02;
  }
  function add(mat,geom,x,y,z){
    const obj=new T.Mesh(geom,mat);
    obj.position.set(x,y,z);group.add(obj);return obj;
  }
  function box(m,x,y,z,w,h,d,r=0){
    return add(m,r?new T.RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),x,y,z);
  }
  function cyl(m,x,y,z,r,len,axis='y',n=32,r2=r){
    const o=add(m,new T.CylinderGeometry(r,r2,len,n),x,y,z);
    if(axis==='z')o.rotation.x=pi/2;
    if(axis==='x')o.rotation.z=-pi/2;
    return o;
  }
  function pipe(m,r,points,segments=32){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    return add(m,new T.TubeGeometry(path,segments,r,16),0,0,0);
  }
  function label(x,y,z,w,h,draw){
    const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);
    const ctx=c.getContext('2d');ctx.scale(512/w,c.height/h);draw(ctx,w,h);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const mat=new T.MeshBasicMaterial({map,alphaTest:.35,toneMapped:false});
    add(mat,new T.PlaneGeometry(w,h),x,y,z);
  }
  function plate(x,y,z,w){
    label(x,y,z,w,w*.43,(c,a,h)=>{
      c.fillStyle='#d31820';c.beginPath();c.moveTo(0,0);c.lineTo(a,0);c.lineTo(.84*a,h);c.lineTo(0,h);c.fill();
      c.fillStyle='white';c.font='italic 900 '+h*.56+'px Arial';c.fillText(code,.055*a,h*.63,a*.79);
      c.fillRect(.06*a,h*.76,a*.46,h*.035);
    });
  }
  function warning(x,y,z,w=76){
    label(x,y,z,w,w*1.49,(c,a,h)=>{
      c.fillStyle='#fcfdf6';c.fillRect(0,0,a,h);
      c.fillStyle='#ecaa0a';c.fillRect(0,0,a,h*.17);c.fillStyle='#231e19';
      c.font='bold '+a*.135+'px Arial';c.fillText('CAUTION',a*.14,h*.13);
      for(let j=0;j<3;j++){
        c.strokeStyle=['#bb3025','#287e42','#0b62be'][j];c.lineWidth=3;
        for(let k=0;k<3;k++){c.beginPath();c.arc((.2+.3*k)*a,(.29+j*.29)*h,.105*a,0,2*pi);c.stroke()}
        for(let k=0;k<2;k++)c.fillRect(a*.09,h*(.39+.03*k+.29*j),a*.82,1.6);
      }
    });
  }
  function screws(x,y,z,w,h){
    for(const a of [-1,1])for(const s of [-1,1]){
      const u=x+a*w/2,v=y+s*h/2;
      cyl(coal,u,v,z-1.6,8,2,'z',24);
      cyl(chrome,u,v,z,6.2,4,'z',24,7);
      cyl(rubber,u,v,z+2.1,3,1,'z',6);
    }
  }
  // Machined front lip, feet, access hatch, rear electrical cabinet and fan guards.
  box(coal,0,116,-D*.5,W-90,106,D-80,9);
  box(lathe?grey:coal,0,(deck+122)/2,-D/2,W,deck-122,D,8);
  box(black,0,deck-28,-D/2,W+24,58,D+35,4);
  box(steel,0,deck+4,-D/2,W-36,10,D);
  for(const s of [-1,1]){
    for(const z of [-118,125-D]){
      const x=s*W*.323;
      box(coal,x,108,z,157,96,144,6);
      cyl(steel,x,58,z,28,84);cyl(black,x,18,z,64,36,'y',24,48);
      cyl(al,x,71,z,43,24,'y',6);
      if(lathe&&z===-118){
        box(coal,x,137,-8,192,140,62,5);
        box(rubber,x,151,27,130,94,9);cyl(steel,x,139,40,27,93,'y',6);
      }
    }
  }
  box(grey,0,H*.52,-D-40,W*.88,H*.88,130,8);
  for(const s of [-1,1]){
    box(coal,s*W*.221,H*.52,-D-114,W*.433,H*.866,27,4);
    for(let j=0;j<14;j++)box(black,s*W*.287,H*.69+j*21,-D-132,300,10,10);
    box(steel,s*68,H*.51,-D-156,19,178,52,7);
  }
  function conveyor(s){
    const base=s*(R-86),top=lathe?H*.72:1160,low=238,dx=lathe?590:485;
    const run=Math.hypot(dx,top-low),angle=s*Math.atan2(top-low,dx);
    box(coal,base+s*94,low,-385,390,145,343,10);
    box(grey,base+s*dx/2,(low+top)/2,-385,run,226,322,6).rotation.z=angle;
    for(const side of [-1,1])box(coal,base+s*dx/2,(low+top)/2,-385+side*168,run,240,16,3).rotation.z=angle;
    const x=base+s*(dx+104);
    box(grey,x,top,-385,366,258,365,15);
    box(black,x+s*50,top-137,-385,239,78,344);
    cyl(steel,x-106*s,top,-177,91,77,'z',12);
    for(let j=0;j<6;j++)cyl(coal,x-106*s+70*Math.cos(j*pi/3),top+70*Math.sin(j*pi/3),-136,7,9,'z',6);
    for(let j=0;j<12;j++)box(j%2?rubber:yellow,x+50*s+(j-5.5)*20,top-218,-208,19,138,6).rotation.z=-.22;
    for(const k of [-1,1])cyl(rubber,base+s*188,58,-375+k*123,58,45,'z');
  }
  // Pendant, membrane keys, jog wheel, emergency stop, status beacon and holder.
  function consoleUnit(x,y,z){
    box(grey,x,y+300,z-155,110,112,346,6);
    box(black,x,y,z,476,748,185,12);
    box(coal,x,y+68,z+95,451,579,16,5);
    box(black,x,y+216,z+109,429,268,14,6);
    label(x,y+216,z+117,394,231,(c,w,h)=>{
      c.fillStyle='#cdd6df';c.fillRect(0,0,w,h);
      c.fillStyle='#26384a';c.fillRect(0,0,w,21);c.fillRect(0,204,w,27);
      c.fillStyle='white';c.font='bold 12px monospace';c.fillText('MEM    '+code+'       POS        100%',9,14);
      c.fillStyle='#f1f3ee';c.fillRect(4,24,198,174);
      c.fillStyle='#4a7281';c.fillRect(4,63,198,14);
      c.font='12px monospace';
      for(let j=0;j<11;j++){
        c.fillStyle=j===2?'#ffffff':'#263449';
        c.fillText('N'+String(j*10).padStart(3,'0')+'  X'+(j*1.25).toFixed(3)+'   Z'+(70-j*3).toFixed(2),10,44+j*15);
      }
      c.font='bold 18px monospace';c.fillStyle='#17303c';
      ['X   125.000','Y    10.000','Z    72.050'].forEach((v,j)=>c.fillText(v,220,56+j*29));
      for(let j=0;j<4;j++){c.fillStyle=j%2?'#25856a':'#496197';c.fillRect(218,144+j*13,145-j*28,8)}
      c.fillStyle='#bbffcf';c.fillText('READY',9,224);
    });
    for(let i=0;i<14;i++)for(let j=0;j<12;j++){
      box([al,grey,steel,al][(i<6?0:i<10?1:2)+(j<3?1:0)],x-100+i*23,y+45-j*21,z+109,18,16,10);
    }
    for(const k of [-1,1])for(const j of [-1,1])cyl(k===1?red:green,x+j*32-165,y+113*k-63,z+111,14,15,'z');
    cyl(yellow,x-164,y-17,z+119,39,22,'z');cyl(red,x-164,y-17,z+147,32,40,'z');
    cyl(chrome,x-164,y-108,z+123,42,39,'z');cyl(grey,x-164,y-108,z+146,34,14,'z');
    cyl(black,x-142,y-98,z+166,9,35,'z');
    for(let j=0;j<36;j++){
      const angle=j*pi/18,dx=Math.sin(angle),dy=Math.cos(angle);
      cyl(steel,x-164+42*dx,y-108+42*dy,z+123,1.7,32,'z',8);
      box(al,x-164+51*dx,y-108+51*dy,z+105,1.5,j%6?4:9,2).rotation.z=-angle;
    }
    cyl(coal,x-164,y-17,z+165,28,7,'z',48);
    cyl(red,x-164,y-17,z+170,29,8,'z',48,27);
    for(let j=0;j<3;j++)cyl(chrome,x+167,y+413+j*10,z,24.5,2);
    for(const side of [-1,1]){
      box(steel,x+side*212,y+68,z+106,3,550,3);
      box(steel,x,y+216+side*120,z+117,402,3,1);
    }
    screws(x,y,z+96,448,719);
    box(steel,x,y-245,z+110,92,13,32,5);
    cyl(black,x+167,y+395,z,26,44);cyl(green,x+167,y+423,z,24,17);
    cyl(white,x+167,y+440,z,23,18);
    box(steel,x,y-466,z-12,394,22,238,6);
    cyl(steel,x+122,y-505,z+54,46,136);cyl(black,x+122,y-435,z+54,39,6);
    pipe(rubber,8,[[x-191,y-360,z],[x-164,138,z+117],[x-354,70,z+133],[x-430,246,z+94],[x-409,deck-85,12]]);
  }
  // Sliding frames with real apertures. Only the moving groups change transforms.
  function door(x,bottom,top,width,dir,distance,frame,windowWidth,windowHeight,offset=0){
    const part=group=new T.Group();root.add(part);slides.push([part,dir*distance]);
    const h=top-bottom,y=(top+bottom)/2,wy=y+offset,wx=x-dir*(lathe?width*.045:0);
    const z=58,lo=wy-windowHeight/2,hi=wy+windowHeight/2;
    box(frame,x,(bottom+lo)/2,z,width,lo-bottom,59);
    box(frame,x,(top+hi)/2,z,width,top-hi,59);
    for(const s of [-1,1]){
      const a=x+s*width/2,b=wx+s*windowWidth/2;
      box(frame,(a+b)/2,wy,z,Math.abs(a-b),windowHeight,59);
      box(rubber,b,wy,z+23,16,windowHeight+14,13,4);
      box(rubber,wx,wy+s*windowHeight/2,z+23,windowWidth+15,14,13,4);
      box(steel,b+s*8,wy,z+30,4,windowHeight+25,3);
      box(steel,wx,wy+s*(windowHeight/2+9),z+30,windowWidth+18,4,3);
      box(black,x+s*(width/2-2),y,z+29,3,h-4,2);
      box(rubber,b-s*5,wy,z+12,8,windowHeight,28);
      box(rubber,wx,wy+s*(windowHeight/2-5),z+12,windowWidth,8,28);
    }
    screws(wx,wy,z+31,windowWidth+36,windowHeight+36);
    box(glass,wx,wy,z,windowWidth,windowHeight,6);
    box(al,x,bottom+40,z+30,width-3,3,3);
    box(rubber,x,top-8,z+30,width-4,5,3);
    box(steel,x,bottom+20,z+32,width-3,36,8);
    const u=x-dir*(width/2-54),v=y-48;
    pipe(chrome,16,[[u,v-134,85],[u,v-134,133],[u,v-112,155],[u,v+112,155],[u,v+134,133],[u,v+134,85]]);
    for(const s of [-1,1])cyl(black,u,v+s*134,91,24,17,'z');
    if(lathe)warning(x-width*.37,y+125,90,94);
    group=fixed;
  }

  // Parts in these local frames are not baked into the fixed sheet metal.
  function frame(x,y,z,parent=root){
    const obj=new T.Group();parent.add(obj);obj.position.set(x,y,z);
    return obj;
  }
  // Fine parallel tool marks. A deterministic texture stays attached to the
  // workpiece rather than flickering when the spindle rotates.
  const grainSize=256,grain=new Uint8Array(grainSize*grainSize*4);
  let seed=187;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let y=0;y<grainSize;y++){
    const band=146+random()*72;
    for(let x=0;x<grainSize;x++){
      const k=4*(y*grainSize+x);
      grain[k]=grain[k+1]=grain[k+2]=band+random()*35;
      grain[k+3]=255;
    }
  }
  const streaks=new T.DataTexture(grain,grainSize,grainSize,T.RGBAFormat);
  streaks.wrapS=streaks.wrapT=T.RepeatWrapping;
  streaks.generateMipmaps=true;streaks.minFilter=T.LinearMipmapLinearFilter;
  streaks.anisotropy=4;streaks.needsUpdate=true;
  const cut=paint(0xe9f2ff,.87,.195,{roughnessMap:streaks}),
    stock=paint(0xb0bac3,.78,.47,{map:streaks,roughnessMap:streaks}),
    carbide=paint(0x716a55,.8,.26),brass=paint(0xe1a02e,.65,.29);
  const focus=new T.Vector3(),contact=new T.Vector3();
  const clamp=(t,a,b)=>Math.max(a,Math.min(b,t));
  const ramp=(t,a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
  // Integral of a linear spindle acceleration, cruise and coast to rest.
  function turns(t,start,stop,dt){
    const spin=u=>u<=0?0:u<dt?u*u/(2*dt):u-dt/2;
    return spin(t-start)-spin(t-stop);
  }
  function band(inner,outer,count){
    const g=new T.BufferGeometry(),positions=[],normals=[];
    for(let i=0;i<count;i++){
      for(const [r,j] of [[inner,i],[outer,i],[outer,i+1],[inner,i],[outer,i+1],[inner,i+1]]){
        const q=j*2*pi/count;
        positions.push(r*Math.cos(q),r*Math.sin(q),0);
        normals.push(0,0,1);
      }
    }
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    return g;
  }
  // During unloading the completed part leaves the fixture before new stock
  // enters. Tool and spindle return moves take place with an empty fixture.
  let cycle,exchange;
  const travel=(t)=>ramp(t,0,1.45)-ramp(t,2.55,4);
  const resetMove=t=>ramp(t,.45,3.55);
  const wall=(s,m,b,t,z,d)=>box(m,s*(R-16),(t+b)/2,z,32,t-b,d);
  if(lathe){
    const a=id===0?326:448,top=H-70;
    box(grey,0,H-54,-D/2,W,108,D,7);
    box(coal,-105,H+17,-D*.48,W*.65,49,D*.38,6);
    for(const s of [-1,1]){
      const color=s<0?grey:white;
      wall(s,color,deck,top,-D/2,D);
      box(color,s*(R+a)/2,(deck+top)/2,-50,R-a,top-deck,128,4);
      box(color,s*(R-71),(deck+top)/2,-D*.54,125,top-deck,D*.88);
      for(let j=0;j<13;j++)box(black,s*(R+2),deck+130+j*19,-D*.7,6,8,302);
      box(black,s*(a+4),(deck+top)/2,18,9,top-deck,12);
    }
    box(coal,0,top,-6,W,48,103);
    box(black,0,deck+27,25,2*a,35,18);
    plate(L+245,top-141,18,358);
    for(let j=0;j<2;j++)warning(L+137+j*125,top-318,18,106);
    box(black,L+193,deck-155,6,144,160,20,9);
    for(let j=0;j<2;j++)cyl(al,L+181,deck-122-j*67,19,28,18,'z');
    // Chuck, workpiece, indexed turret and tailstock.
    const yc=deck+461,zc=-504;
    box(grey,0,deck+128,-D*.57,W*.89,222,D*.68);
    for(const z of [-272,-756])box(steel,0,deck+246,z,W-466,32,112);
    box(white,-a-165,yc,zc,350,615,806,16);
    const chuck=group=frame(-a,yc,zc);
    for(const [x,r,len] of [[0,222,86],[77,194,93],[144,150,57]])cyl(steel,x,0,0,r,len,'x',64);
    for(const radius of [93,120,142]){
      add(coal,new T.TorusGeometry(radius,1.3,6,64),173,0,0).rotation.y=pi/2;
    }
    for(let j=0;j<6;j++){
      const q=pi*(j+.5)/3;
      cyl(black,174,111*Math.cos(q),111*Math.sin(q),12,5,'x',8);
      cyl(chrome,177,111*Math.cos(q),111*Math.sin(q),7,5,'x',6);
    }
    for(let j=0;j<3;j++){
      const q=j*pi*2/3;
      box(coal,192,139*Math.cos(q),139*Math.sin(q),85,116,60,3).rotation.x=q;
      for(let k=0;k<3;k++)box(steel,236,(100+k*31)*Math.cos(q),(100+k*31)*Math.sin(q),14,23,58,1).rotation.x=q;
    }
    // Keep the finished diameter under the rough stock. Only the individual
    // groove rings lose radius when the parting insert reaches them.
    const work=group=frame(0,0,0,chuck);
    const end=2*a-168,shoulder=267,width=16;
    const channels=[.74,.34].map(u=>shoulder+u*(end-shoulder));
    const rings=[];
    let start=168;
    for(const x of [...channels].reverse()){
      const stop=x-width/2;
      cyl(cut,(start+stop)/2,0,0,66,stop-start,'x',96);
      const ring=cyl(cut.clone(),x,0,0,66,width,'x',96);
      ring.name='groove';rings.unshift(ring);
      start=x+width/2;
    }
    cyl(cut,(start+end)/2,0,0,66,end-start,'x',96);
    const blank=cyl(stock,0,0,0,82,1,'x',96);
    blank.name='rough-stock';
    for(let k=0;k<6;k++){
      const q=k*pi/3;
      box(steel,211,81.9*Math.cos(q),81.9*Math.sin(q),80,1,6).rotation.x=q;
    }
    const grooves=[];
    for(let x=shoulder+7;x<end;x+=11){
      if(channels.some(p=>Math.abs(x-p)<width/2+1))continue;
      const mark=add(steel,new T.TorusGeometry(66,.28,5,56),x,0,0);
      mark.rotation.y=pi/2;grooves.push(mark);
    }
    group=fixed;
    box(coal,a+170,yc-35,zc,293,366,418,9);
    group=frame(0,0,0);
    const tail=group;
    cyl(steel,a-26,yc,zc,87,169,'x');
    cyl(chrome,a-138,yc,zc,72,60,'x',48,10);

    // Index two opposed holders on the same turret. Its X axis is parallel
    // to the spindle. Both cutting edges meet the same tool centre point.
    const carriage=group=frame(0,yc,zc);
    box(grey,118,184,-233,146,238,243,12);
    cyl(coal,51,184,-192,125,42,'x',48);
    const turret=group=frame(0,184,-192,carriage);
    turret.name='turret';
    cyl(steel,0,0,0,110,68,'x',12);
    cyl(coal,-37,0,0,79,12,'x',48);
    cyl(chrome,-46,0,0,43,8,'x',48);
    const tilt=Math.atan2(118,192);
    for(let k=0;k<12;k++){
      const station=group=frame(0,0,0,turret);
      station.rotation.x=tilt+k*pi/6;
      box(coal,0,0,116,69,49,24,3);
      cyl(steel,0,0,130,14,7,'z',12);
      cyl(black,0,0,134,8,5,'z',6);
      if(k!==0&&k!==6)continue;
      box(grey,0,0,154,42,42,68,3);
      box(steel,0,0,188,26,24,30,2);
      for(const h of [146,169])cyl(black,0,22,h,6,4,'y',6);
    }
    for(const second of [false,true]){
      const holder=group=frame(0,0,0,turret);
      holder.rotation.x=second?pi:0;
      box(coal,second?0:10,-105,171,second?14:20,20,31,2);
      if(second){
        box(steel,0,-107,190,14,18,18,1);
        box(brass,0,-115,193,width,6,15,1);
      }else{
        box(brass,10,-108,193,20,20,12,1);
        cyl(black,10,-108,200,4,3,'z',6);
      }
    }
    focus.set(0,yc+79,zc);
    const passEnd=id?9:7, depth=14,shaded=new T.Color(0x899cae);
    root.userData.duration=passEnd+14;
    cycle=time=>{
      const t=time-passEnd;
      const feed=clamp((time-1)/(passEnd-1),0,1);
      const edge=end-(end-shoulder)*feed;
      blank.position.x=(166+edge)/2;blank.scale.y=edge-166;
      for(const g of grooves)g.visible=g.position.x>edge;
      const first=ramp(t,5.3,7.5),second=ramp(t,9.5,11.7);
      rings[0].scale.x=rings[0].scale.z=1-depth*first/66;
      rings[1].scale.x=rings[1].scale.z=1-depth*second/66;
      rings[0].material.color.copy(cut.color).lerp(shaded,first);
      rings[1].material.color.copy(cut.color).lerp(shaded,second);

      const x=edge+32*(1-ramp(time,.45,1))+(channels[0]-shoulder)*ramp(t,.85,2.25)
        +(channels[1]-channels[0])*ramp(t,8.1,9);
      const lift=64*(1-ramp(time,0,.45))+151*(ramp(t,0,.9)-ramp(t,4.3,5.3))
        +35*(ramp(t,7.5,8.1)-ramp(t,9,9.5))+106*ramp(t,11.7,13.1);
      const plunge=depth*(first-ramp(t,7.5,8.1)+second-ramp(t,11.7,13.1));
      turret.rotation.x=pi*ramp(t,1.65,3.95);
      focus.y=yc+79+136*(ramp(t,0,1.5)-ramp(t,4,5.3));
      turret.position.x=-9*(ramp(t,1.3,1.65)-ramp(t,3.95,4.3));
      carriage.position.set(x-a,yc+lift-plunge,zc);
      chuck.rotation.x=(id?10.4:13.1)*(turns(time,0,passEnd+.1,.65)+turns(t,4.25,11.8,.8));
      contact.set(x-a,yc+69-plunge,zc+6);
      root.userData.phase=t<0?'turn':t<1.3?'withdraw':t<4.3?'index':t<8.2?'groove1':t<11.7?'groove2':'withdraw';
      return (feed>0&&feed<1)||(first>0&&first<1)||(second>0&&second<1);
    };
    exchange=t=>{
      const u=travel(t),back=resetMove(t);
      const clear=ramp(t,0,.38)-ramp(t,3.62,4);
      tail.position.x=100*clear;
      // Offset in machine coordinates even with the chuck at rest at an angle.
      const rise=350*(ramp(t,.42,1.45)-ramp(t,2.55,3.58));
      work.position.set(86*clear,rise*Math.cos(chuck.rotation.x),-rise*Math.sin(chuck.rotation.x));
      work.visible=u<1;
      carriage.position.set(channels[1]-a+(end+32-channels[1])*back,yc+106+54*u-42*back,zc);
      turret.rotation.x=pi*(1-back);
      focus.y=yc+79+60*u;
    };
    group=fixed;
    box(lamp,0,top-19,-208,2*a,11,76);
    door(0,deck+5,top+21,2*a+19,-1,R-a-20,black,2*a*.56,456,35);
    consoleUnit((R+a)/2,top-335,209);
    conveyor(1);
    pipe(black,7,[[L+90,158,12],[L+75,24,194],[L+212,15,317],[L+432,18,321]]);
    box(yellow,L+454,55,316,189,95,192,7);box(rubber,L+454,42,397,141,72,48);
  }else{
    const a=vf?558:461,c=vf?0:126,low=deck+(vf?310:112),top=H-(vf?77:243);
    box(coal,0,deck+131,-D*.54,W*.9,241,D*.8);
    box(white,0,H-42,-D*.52,W,84,D*.96,7);
    for(const s of [-1,1]){
      const outer=s*R,inner=c+s*a;
      box(white,(outer+inner)/2,(H+deck)/2,-62,Math.abs(outer-inner),H-deck,124,6);
      const z=-584,span=730;
      wall(s,white,deck,low,-D/2,D);wall(s,white,top-135,H,-D/2,D);
      wall(s,white,low,top-135,-108,216);
      wall(s,white,low,top-135,(-D+z-span/2)/2,D+z-span/2);
      box(glass,outer,(low+top-135)/2,z,9,top-low-135,span);
      for(const j of [-1,1])box(grey,outer,(low+top-135)/2,z+j*span/2,39,top-low-135,12);
      box(steel,outer,low,z,44,37,span);
      screws((outer+inner)/2,(H+deck)/2,3,Math.abs(outer-inner)-36,H-deck-40);
    }
    box(white,c,H-(H-top)/2,-56,2*a,H-top,112);
    box(vf?black:white,c,(deck+low)/2,-47,2*a,low-deck,94);
    box(steel,c,low,4,2*a,29,66);
    plate(L+245,H-141,6,380);
    // Rear way covers, spindle tower and swan-neck cable carrier.
    for(let j=0;j<11;j++){
      box(coal,c,low+82*j,-D*.61-j*6,2*a+262,80,143);
      box(steel,c,low+82*j-39,-D*.61-j*6+73,2*a+262,4,8);
    }
    const peak=vf?2460:3060;
    box(coal,c,peak-542,-D*.48,416,1084,744,10);
    box(coal,c,H+152,-D*.59,W*.73,319,D*.61,8);
    if(rotaryMill)box(coal,0,H+250,-D*.48,W-176,501,D*.82,7);
    else{
      box(coal,-591,H+213,-D*.46,669,419,694,12);
      for(let k=0;k<23;k++){
        const q=k*pi/22;
        box(black,c,peak+197*Math.sin(q),-D*.48-326*(1-Math.cos(q)),138,62,45,4).rotation.x=-q;
      }
    }
    const tableY=low+(vf?73:384),z=-604,surface=tableY+157;
    const head=group=frame(c,surface,z);
    box(white,0,508,0,356,390,418,12);
    box(grey,0,337,0,360,36,419,5);
    cyl(grey,0,296,0,122,68);
    const spindle=group=frame(0,0,0,head);
    cyl(chrome,0,209,0,73,115);
    cyl(steel,0,126,0,57,71,'y',48,30);
    for(const y of [168,179,247])cyl(coal,0,y,0,73.5,4,'y',56);
    cyl(black,0,98,0,34,16,'y',12);
    for(let j=0;j<4;j++){
      const q=j*pi/2;
      box(coal,60*Math.cos(q),211,60*Math.sin(q),24,42,31,3).rotation.y=-q;
    }
    // Two complete toolholders. The taper slides out of the spindle before
    // the arm can swing, then the opposite tool is seated and clamped.
    const tools=[25,14].map((radius,i)=>{
      const holder=group=frame(0,0,0);
      holder.name='T0'+(i+1);
      cyl(chrome,0,108,0,13,36,'y',32,21);
      cyl(steel,0,86,0,32,8);
      cyl(coal,0,75,0,23,14);
      cyl(chrome,0,65,0,32,7);
      cyl(carbide,0,54,0,28,16,'y',32,21);
      cyl(i?chrome:coal,0,24,0,radius-5,47);
      for(let j=0;j<(i?3:4);j++){
        const q=j*2*pi/(i?3:4),helix=[],r=radius-4;
        for(let k=0;k<12;k++)helix.push([r*Math.cos(q+k*.114),4+k*4,r*Math.sin(q+k*.114)]);
        pipe(i?steel:brass,4,helix,14);
      }
      return holder;
    });
    const arm=group=frame(0,0,0),span=125,changeX=c-105,high=136;
    arm.name='tool-arm';
    cyl(coal,0,27,0,43,74,'y',48);
    cyl(chrome,0,-11,0,36,9,'y',48);
    box(steel,0,0,0,2*span-60,12,72,5);
    box(grey,0,8,0,2*span-88,6,34,2);
    for(const s of [-1,1]){
      // Open forks allow the changer to approach from behind, then retreat.
      box(coal,s*(span-33),0,0,14,10,66,2);
      for(const side of [-1,1]){
        box(steel,s*span+side*30,0,0,11,10,59,2);
        cyl(brass,s*span+side*30,6,3,4,3);
      }
      cyl(black,s*61,12,0,8,4,'y',6);
    }
    const ram=group=frame(0,0,0);
    cyl(chrome,0,65,0,26,112);
    box(coal,0,133,-152,86,52,384,6);
    // Common clock for both machining centres. Linear feeds are independent
    // of the head's rapid positioning and the tool exchange.
    const passEnd=vf?8:9;
    root.userData.duration=passEnd+15;
    function mill(time,x1,x2,z1,z2,depth){
      const t=time-passEnd;
      const move=ramp(t,1,2.2),leave=ramp(t,7.25,8.35);
      const lift=1-ramp(time,0,1)+ramp(t,0,1)-ramp(t,8.35,9.25)+ramp(t,13.75,14.8);
      head.position.set(c+x1+(changeX-c-x1)*move+(c+x2-changeX)*leave,
        surface-depth+(high+depth)*lift,z+z1*(1-move)+z2*leave);
      const speedA=-21*turns(time,0,passEnd+.1,.8);
      const speedB=-26*turns(t,7.45,13.82,.78);
      spindle.rotation.y=speedA+speedB;
      const approach=ramp(t,2.2,3.35)-ramp(t,6.1,7.25);
      const drop=53*(ramp(t,3.35,4.05)-ramp(t,5.4,6.1));
      const angle=pi*ramp(t,4.05,5.4);
      const mid=changeX+span,base=surface+high-drop,back=z-(z+D*.61+80)*(1-approach);
      focus.y=surface+35+61*(move-leave);
      arm.position.set(mid,base+75,back);
      arm.rotation.y=angle;
      ram.position.copy(arm.position);
      arm.visible=ram.visible=approach>0;
      tools.forEach((holder,i)=>{
        const mounted=i?t>=6.1:t<=3.35;
        const s=i?1:-1;
        holder.visible=mounted||arm.visible;
        if(mounted)holder.position.copy(head.position);
        else holder.position.set(mid+s*span*Math.cos(angle),base,back-s*span*Math.sin(angle));
        holder.rotation.y=i?angle+speedB:speedA+angle;
      });
      root.userData.phase=t<0?(vf?'slot':'face'):t<2.2?'withdraw':t<7.25?'swap':
        t<13.75?(vf?'slot2':'face2'):'withdraw';
    }
    group=fixed;
    focus.set(c,surface+35,z);
    box(lamp,c,top,-227,2*a-100,22,62);
    let work;
    if(vf){
      box(coal,c,tableY-129,z,1091,176,603);
      for(let j=-4;j<=4;j++)box(steel,c,tableY-26,z+j*62,1142,58,53,2);
      for(const s of [-1,1]){
        box(steel,c+s*270,tableY+50,z,76,90,331,4);
        cyl(coal,c+s*270,tableY+54,z+166,17,9,'z',6);
        door(c+s*a/2,low,top,a-3,s,a-70,black,a-117,top-low-144,4);
      }
      work=group=frame(0,0,0);
      box(stock,c,tableY+73,z,464,141,254,3);
      box(cut,c,surface-14.25,z,464,2.5,254);
      for(const [from,to] of [[-127,-56],[-6,49],[77,127]]){
        box(stock,c,surface-6.5,z+(from+to)/2,464,13,to-from);
      }
      const strips=[box(stock,c,surface-6.5,z-31,1,13,50),box(stock,c,surface-6.5,z+63,1,13,28)];
      strips.forEach(o=>o.name='slot-stock');
      cycle=time=>{
        const t=time-passEnd;
        const x1=-258+516*clamp((time-1)/(passEnd-1),0,1);
        const x2=248-496*clamp((t-9.25)/4.5,0,1);
        mill(time,x1,x2,-31,63,13);
        const edge1=clamp(x1+19,-232,232),edge2=clamp(x2-10,-232,232);
        strips[0].position.x=c+(edge1+232)/2;
        strips[1].position.x=c+(edge2-232)/2;
        strips[0].scale.x=Math.max(.001,232-edge1);
        strips[1].scale.x=Math.max(.001,232+edge2);
        strips[0].visible=edge1<232;
        strips[1].visible=edge2>-232;
        contact.set(c+(t<0?edge1:edge2),surface-3,z+(t<0?-17:70));
        return (Math.abs(edge1)<232||Math.abs(edge2)<232);
      };
      group=fixed;
    }else{
      // Fixed T-slot bed with a single rotary C axis about the spindle.
      box(coal,c,tableY-304,z,874,214,736,12);
      for(let j=-4;j<=4;j++)box(steel,c,tableY-177,z+j*77,880,44,69,3);
      box(grey,c,tableY-139,z,692,32,632,6);
      cyl(coal,c,tableY-84,z,289,80,'y',80);
      cyl(steel,c,tableY-40,z,274,14,'y',80);
      for(const s of [-1,1])for(const t of [-1,1]){
        cyl(chrome,c+s*308,tableY-116,z+t*258,19,16,'y',6);
      }
      box(coal,c-307,tableY-80,z,113,88,237,8);
      box(steel,c-329,tableY-80,z+123,54,49,11,3);
      const platter=group=frame(c,tableY,z);
      // Square slotted pallet turns with the workpiece on the C axis.
      box(coal,0,-20,0,540,26,540,4);
      for(let j=-4;j<=4;j++)box(steel,0,-1,j*60,540,14,52,2);
      box(grey,0,27,0,374,42,374,5);
      for(const s of [-1,1])for(const t of [-1,1]){
        box(steel,s*192,18,t*120,72,23,43,2);
        cyl(chrome,s*211,34,t*120,13,13,'y',6);
        cyl(coal,s*240,5,t*240,9,4,'y',16);
      }
      work=group=frame(0,0,0,platter);
      cyl(stock,0,96,0,167,96,'y',96);
      cyl(cut,0,144,0,167,2,'y',96);
      cyl(stock,0,151,0,41,12,'y',96);
      const wallMat=paint(0xbec9d6,.78,.28,{side:T.DoubleSide});
      for(const [inner,outer] of [[69,92],[142,167]]){
        add(stock,band(inner,outer,96),0,157,0).rotation.x=-pi/2;
        for(const r of [inner,outer])add(wallMat,new T.CylinderGeometry(r,r,12,96,1,true),0,151,0);
      }
      for(let j=0;j<6;j++){
        const q=j*pi/3;
        cyl(coal,28*Math.cos(q),158,28*Math.sin(q),7,2);

      }
      const lands=[[92,142],[41,69]].map(([inner,outer])=>{
        const land=add(stock,band(inner,outer,240),0,157,0);
        land.name='ring-stock';
        land.rotation.x=-pi/2;
        return land;
      });
      cycle=time=>{
        const t=time-passEnd;
        const first=clamp((time-1)/(passEnd-1),0,1),second=clamp((t-9.25)/4.5,0,1);
        mill(time,117,55,0,0,12);
        platter.rotation.y=-(first+second)*2*pi;
        lands.forEach((land,i)=>{
          const start=Math.floor((i?second:first)*240)*6;
          land.geometry.setDrawRange(start,1440-start);
        });
        contact.set(c+(t<0?117:55),surface-2,z+(t<0?19:9));
        return (first>0&&first<1)||(second>0&&second<1);
      };
      group=fixed;
      door(c,low,top,2*a+15,-1,784,white,2*a-244,top-low-319,14);
      box(grey,R+131,1114,-D*.64,268,1742,905,8);
      for(let k=0;k<19;k++)box(coal,R+268,1511+k*16,-D*.64,10,8,641);
    }
    exchange=t=>{
      const u=travel(t);
      work.visible=u<1;
      work.position.set(0,68*(ramp(t,0,.45)-ramp(t,3.55,4)),450*(ramp(t,.45,1.45)-ramp(t,2.55,3.55)));
      // Run the physical changer in reverse to mount T01 for the next part.
      const r=resetMove(t);
      mill(passEnd+8.35-7.35*r,vf?-258:117,vf?-248:55,vf?-31:0,vf?63:0,vf?13:12);
    };
    consoleUnit(R-178,rotaryMill?1462:1412,219);
    warning(c-a-94,low+539,8,71);
    if(rotaryMill)conveyor(-1);
    else{
      box(grey,L-150,621,-517,868,174,162,6).rotation.z=-.95;
      box(coal,L-402,945,-517,241,221,201,6);
    }
    const tray=L+202;
    box(grey,L+24,low+296,126,46,463,242,5);
    box(white,tray,low+464,284,380,100,183,6);
    for(let j=0;j<5;j++)cyl(steel,tray-140+j*70,low+514,282,26,15);
    for(const s of [-1,1])box(al,tray,low+65+s*117,294,395,17,206).rotation.x=s*.22;
    const hose=[];
    for(let j=0;j<=240;j++){
      const u=j/240,q=u*31*pi;
      hose.push([tray+160-u*333+29*Math.cos(q),low+159-699*Math.sin(u*pi)+22*Math.sin(q),294+25*Math.sin(q)]);
    }
    pipe(rubber,7,hose,290);
  }
  // Batch fixed surfaces by finish, keeping the sliding leaves independent.
  for(const assembly of [fixed,...slides.map(([o])=>o)]){
    const batches=new Map();
    for(const o of assembly.children){
      o.updateMatrix();
      let geo=o.geometry;
      if(geo.index)geo=geo.toNonIndexed();
      geo.applyMatrix4(o.matrix);
      if(!batches.has(o.material))batches.set(o.material,[]);
      batches.get(o.material).push(geo);
    }
    assembly.clear();
    for(const [mat,parts] of batches){
      const obj=new T.Mesh(T.mergeGeometries(parts),mat);
      obj.castShadow=obj.receiveShadow=!mat.transparent&&!mat.map;
      assembly.add(obj);
    }
  }
  cycle(0);
  const bounds=new T.Box3().setFromObject(root),size=bounds.getSize(new T.Vector3());
  const scale=2.24/Math.max(size.x,size.y,size.z);
  root.scale.setScalar(scale);
  root.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale);
  root.userData.heading=0;
  root.userData.floor=root.position.y-.001;
  root.userData.feet=[];
  for(const s of [-1,1])for(const z of [-118,125-D]){
    root.userData.feet.push([root.position.x+s*W*.323*scale,root.position.z+z*scale,56*scale]);
  }
  root.userData.inspectionPoint=focus.clone().multiplyScalar(scale).add(root.position);
  // Each shaving keeps the position at which it separated from the stock.
  const count=34,shavings=new T.InstancedMesh(new T.TorusGeometry(4.6,1.35,5,11,4.9),cut,count);
  shavings.frustumCulled=false;
  shavings.instanceMatrix.setUsage(35048); // WebGL DYNAMIC_DRAW
  root.add(shavings);
  const chip=new T.Group(),starts=Array.from({length:count},()=>new T.Vector3());
  const born=new Float64Array(count).fill(-1);
  const light=new T.DirectionalLight(0xdff5ff,.68);
  light.target.position.copy(contact);
  light.position.copy(contact).add(new T.Vector3(0,174,249));root.add(light,light.target);
  const spray=new T.InstancedMesh(new T.SphereGeometry(1.65,6,4),new T.MeshBasicMaterial({color:0xabdcf4,transparent:true,opacity:.45,depthWrite:false}),72);
  spray.frustumCulled=false;root.add(spray);
  const droplet=new T.Group();
  let lastTick=-1;
  root.userData.machineAt=time=>{
    const end=root.userData.duration;
    const local=time%(end+4);
    const loading=local-end;
    const cutting=cycle(loading>=2?0:Math.min(local,end));
    if(loading>=0){
      exchange(loading);
      root.userData.phase=loading<2?'unload':'reload';
    }else if(root.userData.exchanging){
      exchange(4);
      cycle(local);
    }
    root.userData.exchanging=loading>=0;
    root.userData.inspectionPoint.copy(focus).multiplyScalar(scale).add(root.position);
    light.target.position.copy(contact);
    light.position.set(contact.x,contact.y+174,contact.z+249);
    spray.visible=!!cutting&&loading<0;
    if(spray.visible){
      for(let j=0;j<72;j++){
        const f=(j/72+time*5.5)%1,dir=j*2.4;
        droplet.position.copy(contact);
        if(f<.68){
          const u=1-f/.68;
          droplet.position.x+=u*(lathe?-88:112)+Math.sin(dir)*3;
          droplet.position.y+=u*(168-42*u);
          droplet.position.z+=u*82+Math.cos(dir)*3;
          droplet.scale.set(1.5,2.6,1.5);
        }else{
          const v=(f-.68)/.32;
          droplet.position.x+=Math.cos(dir)*v*64;
          droplet.position.y+=v*(64-104*v);droplet.position.z+=Math.sin(dir)*v*69;
          droplet.scale.setScalar(1.3-v*.7);
        }
        droplet.updateMatrix();spray.setMatrixAt(j,droplet.matrix);
      }
      spray.instanceMatrix.needsUpdate=true;
    }
    const tick=Math.floor(time*89);
    for(let n=Math.max(lastTick+1,tick-count+1);cutting&&n<=tick;n++){
      const j=n%count;
      starts[j].copy(contact);
      born[j]=n/89;
    }
    lastTick=tick;
    let alive=0;
    for(let j=0;j<count;j++){
      const age=time-born[j],seed=j*2.39996;
      if(age<0||age>.29)continue;
      chip.position.copy(starts[j]);
      chip.position.x+=age*(Math.cos(seed)*472+90);
      chip.position.z+=age*(lathe?662+224*Math.sin(seed):540*Math.sin(seed));
      chip.position.y+=age*(628+254*Math.sin(j*53)-4905*age);
      if(chip.position.y<(lathe?deck+242:starts[j].y-9))continue;
      chip.rotation.set(age*27+seed,j+age*31,age*51);
      chip.scale.set(1.6,.9,.7);chip.updateMatrix();
      shavings.setMatrixAt(alive++,chip.matrix);
    }
    shavings.count=alive;shavings.instanceMatrix.needsUpdate=true;
  };
  root.userData.openDoor=u=>{
    for(const [part,travel] of slides)part.position.x=u*travel;
    if(root.userData.light)root.userData.light.shadow.needsUpdate=true;
  };
  return root;
};
