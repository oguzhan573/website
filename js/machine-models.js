// SMSMED workshop. Cabinet proportions follow the four paired front/side views.
// Model units are illustrative. The internal toolpaths are a demonstration.
window.smsMachine=function(id){
  const T=THREE, pi=Math.PI, lathe=id<2, vf=id===2, rotaryMill=id===3;
  const W=[2910,3350,3230,2340][id], D=[1520,1780,2020,1950][id];
  const H=[1870,1920,2070,2210][id], L=-W/2, R=W/2, deck=[546,410,462,471][id];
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
  // Formed steel housings, panels and windows measured in proportion to the supplied views.
  const ivory=paint(0xe6e4d9,.19,.42),enamel=paint(0xf1f1e8,.15,.33),
    blue=paint(0x4774bb,.25,.36),edgeBlue=paint(0x0755ac),slate=paint(0xb2bdc8),
    smoke=paint(0x1d2026,.36,.31),panel=paint(0x4b5052),keycap=paint(0xd0ceba),
    amber=paint(0xf3a71b,.13,.29,{emissive:0x612800});
  // A diffused overhead reflection on folded, powder-coated steel. Local
  // coordinates keep its grain and the lower cabinet shading fixed on rotation.
  for(const mat of [ivory,enamel,slate,blue,smoke]){
    mat.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 cabinetPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\ncabinetPosition = position;');
      shader.fragmentShader='varying vec3 cabinetPosition;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float heightFactor = smoothstep(90., 1950., cabinetPosition.y);
        float streak = (cabinetPosition.x + cabinetPosition.y*.6 + cabinetPosition.z*.19) * .00077;
        float reflection = exp(-pow(abs(streak-.63)*2.25,2.));
        float fleck = fract(sin(dot(floor(cabinetPosition*1.65),vec3(6.13,13.45,47.1)))*3563.14);
        diffuseColor.rgb *= .72+.20*heightFactor+.16*reflection+.022*fleck;
        diffuseColor.rgb += vec3(.014,.018,.021)*reflection;
      `);
    };
  }
  const casing=[ivory,ivory,enamel,ivory][id];
  const endPanel=id===0?blue:casing;
  const weld=(x,y,z,w,h,d)=>box(coal,x,y,z,w,h,d);
  function turnGroup(x,y,z,ax,ay,make){
    // Bake the transform before merging by material, including tilted control desks.
    const start=group.children.length;
    make();
    const r=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ay).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),ax));
    for(const mesh of group.children.slice(start)){
      mesh.position.applyQuaternion(r).add(new T.Vector3(x,y,z));
      mesh.quaternion.premultiply(r);
    }
  }
  function badge(x,y,z,w,h){
    label(x,y,z,w,h,(c,w,h)=>{
      const type=(text,x,y,size,color,width,style='bold')=>{
        c.font=style+' '+size+'px Arial';c.fillStyle=color;c.fillText(text,x,y,width);
      };
      if(id===0){
        type('DOOSAN',0,h*.44,h*.56,'#f6f4eb',w*.77,'italic 1000');
        c.fillStyle='#b51934';c.beginPath();c.moveTo(w*.32,h*.52);c.lineTo(w,h*.52);c.lineTo(w*.96,h);c.lineTo(w*.28,h);c.fill();
        type('Lynx 220LM',w*.43,h*.9,h*.365,'#fff',w*.49);
      }else if(id===1){
        type('VIPER',0,h*.61,h*.78,'#152c72',w*.8,'italic 1000');
        c.fillStyle='#9e1232';c.beginPath();c.moveTo(.32*w,.7*h);c.quadraticCurveTo(.12*w,1.17*h,.98*w,.84*h);c.quadraticCurveTo(.03*w,1.19*h,.32*w,.7*h);c.fill();
        type('POWER OF PRIDE',.39*w,.8*h,.19*h,'#1f315f',w*.61,'italic bold');
      }else if(id===3){
        c.fillStyle='#5c6060';c.fillRect(0,0,w,h);
        ['#ebc84c','#121317','#9e2024'].forEach((col,i)=>{
          c.fillStyle=col;c.save();c.translate(.45*w+i*w*.054,.18*h);c.rotate(-.8);
          c.fillRect(0,0,w*.023,h*.9);c.restore();
        });
        type('Frontier',.06*w,.66*h,.51*h,'#a4d2e1',.87*w,'italic bold');
        c.fillStyle='#a4d2e1';c.fillRect(.05*w,.72*h,.58*w,h*.032);
      }else{
        type('HV45',w*.07,.26*h,.285*h,'#141419',w*.37);
        type('PRO-1000',w*.61,.26*h,.21*h,'#141419',w*.36);
        c.fillStyle='#151417';c.fillRect(0,.3*h,w,.7*h);
        c.fillStyle='#311527';c.fillRect(4,.33*h,w*.48,.62*h);
        c.fillStyle='#f6cb08';c.fillRect(.5*w,.33*h,w*.49,.62*h);
        type('Power',.065*w,.81*h,.49*h,'#f6edd5',w*.4,'900');
        type('Center',.518*w,.81*h,.49*h,'#141316',w*.43,'900');
      }
    });
  }
  function gauge(x,y,z,r){
    cyl(rubber,x,y,z,r,12,'z',48);cyl(al,x,y,z+6,r*.86,6,'z',48);
    label(x,y,z+10,r*1.64,r*1.64,(c,w)=>{
      c.translate(w/2,w/2);c.fillStyle='#f9f5e6';c.beginPath();c.arc(0,0,w/2,0,pi*2);c.fill();
      for(let k=-15;k<=15;k++){c.save();c.rotate(k*.146);c.fillStyle=k>11?'#bb2415':'#242424';c.fillRect(-.75,-w*.46,1.5,k%5?w*.08:w*.16);c.restore()}
      c.fillStyle='#a81a26';c.rotate(.79);c.fillRect(-1.6,-w*.4,3.2,w*.47);
    });
  }
  function stack(x,h,z){
    cyl(black,x,h+13,z,40,28);cyl(steel,x,h+67,z,12,104);
    for(let j=0;j<3;j++){
      cyl([green,amber,red][j],x,h+140+63*j,z,35,58,'y',40);
      cyl(al,x,h+109+63*j,z,36,6);
    }
    cyl(chrome,x,h+300,z,36,10);
  }
  function vent(x,y,z,w,n){
    for(let j=0;j<n;j++)for(const s of [-1,1]){
      const u=x+s*w*.255,v=y+(j-(n-1)*.5)*21;
      box(rubber,u,v,z,w*.452,10,3);box(steel,u,v-5,z+1,w*.453,2,3);
    }
  }
  function hatch(m,x,y,z,w,h){
    weld(x,y,z,w+7,h+7,5);box(m,x,y,z+4,w,h,8,3);
    screws(x,y,z+10,w-38,h-38);
  }
  function pendant(w,h,offset=0){
    const half=w/2,greyFace=id===1||id===2;
    box(id===2?ivory:id===1?slate:black,0,0,-89,w+24,h+20,184,9);
    box(greyFace?panel:smoke,0,0,6,w,h,10,4);
    screws(0,0,14,w-23,h-22);
    const sx=-w*.156+offset;
    box(rubber,sx,9,15,w*.475,h*.814,11,5);
    label(sx,12,23,w*.434,h*.72,(c,w,h)=>{
      c.fillStyle=id===0?'#e7edda':'#0c202a';c.fillRect(0,0,w,h);
      c.fillStyle='#227791';c.fillRect(0,0,w,h*.11);c.fillRect(0,h*.86,w,h*.14);
      c.fillStyle='#fff';c.font='bold '+h*.067+'px monospace';c.fillText('MEM   O0012     N0024',5,.083*h,w*.9);
      c.fillStyle=id===0?'#30445a':'#e3e29a';
      for(let j=0;j<9;j++)c.fillText('N'+(j+1)*10+' G01 X'+(j*1.2).toFixed(1)+' Z'+(52-j*4.3).toFixed(1),4,h*(.2+j*.074),w*.76);
      c.fillStyle='#aef5bf';c.fillText('POS  PROG   SYS   100%',6,.959*h,w*.9);
    });
    const cols=7,rows=7;
    for(let j=0;j<cols;j++)for(let k=0;k<rows;k++){
      box(k===5||j===6?grey:keycap,w*(.137+j*.045)+offset,h*(.35-k*.115),19,w*.039,h*.097,12,1.7);
      box(panel,w*(.137+j*.045)+offset,h*(.35-k*.115),26,5,2,1);
    }
    for(let j=0;j<6;j++)box(al,sx+(j-2.5)*w*.066,-h*.425,20,w*.05,h*.061,10);
    if(offset)for(const s of [-1,1])cyl(s<0?red:green,-half+39,s*h*.19,21,15,24,'z');
    box(yellow,sx,h*.453,13,w*.42,5,2);
  }
  function keyboard(w,h){
    box(id===0?black:casing,0,0,-80,w+24,h+26,164,10);
    box(id===2?paint(0x75654b):panel,0,0,4,w,h,8,3);screws(0,0,11,w-22,h-22);
    const x=-w*.378,y=h*.18;
    cyl(rubber,x,y,10,37,8,'z');cyl(yellow,x,y,18,33,12,'z');cyl(red,x,y,38,24,34,'z',40,18);
    for(const sign of [-1,1]){
      cyl(black,x+sign*21,-h*.31,16,16,14,'z');
      cyl(sign<0?green:red,x+sign*21,-h*.31,26,12,15,'z');
    }
    const dial=(x,y,r)=>{
      cyl(steel,x,y,13,r+5,8,'z',48);
      cyl(black,x,y,28,r,27,'z',48);cyl(coal,x,y,43,r*.85,5,'z');
      cyl(al,x+r*.43,y+r*.43,51,r*.135,16,'z',12);
      for(let j=0;j<24;j++){
        const a=j*pi/12;box(al,x+(r+11)*Math.sin(a),y+(r+11)*Math.cos(a),10,2,6,3).rotation.z=-a;
      }
    };
    dial(-w*.155,-h*.092,Math.min(h*.157,44));
    for(let j=0;j<7;j++)for(let k=0;k<5;k++){
      const u=w*(.045+j*.064),v=h*(.345-k*.17);
      box(black,u,v,12,w*.056,h*.139,8);
      const mat=j===6&&k<2?(k?green:red):id===2?keycap:grey;
      if(id===1)cyl(mat,u,v,24,9,18,'z',16);
      else {box(mat,u,v,19,w*.049,h*.117,9);box(al,u,v,24,7,2,1)}
    }
    if(id===1)for(let j=0;j<4;j++)dial(w*(-.38+.114*j),h*.359,14);
    else for(let j=0;j<4;j++)box(j?grey:green,w*(-.26+.073*j),h*.364,20,22,15,13);
  }
  function coil(points,r,cycles,mat){
    const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
    const pts=[];
    for(let j=0;j<=cycles*10;j++){
      const a=j*pi/5,u=j/(cycles*10),p=curve.getPointAt(u);
      const k=r*Math.min(1,u*10,(1-u)*10);
      p.x+=k*Math.cos(a);p.z+=k*Math.sin(a);pts.push(p);
    }
    add(mat,new T.TubeGeometry(new T.CatmullRomCurve3(pts),cycles*12,5.5,8),0,0,0);
  }
  // Single-piece door with a through aperture, rounded seals and a recessed pane.
  function windowPanel(material,w,h,u,v,sw,sh,depth,radius,tint){
    const outer=new T.Shape();
    outer.moveTo(-w/2,-h/2);outer.lineTo(w/2,-h/2);outer.lineTo(w/2,h/2);outer.lineTo(-w/2,h/2);outer.closePath();
    const outline=(s,r)=>{
      const p=new T.Path(),l=u-sw/2+s,b=v-sh/2+s,a=u+sw/2-s,t=v+sh/2-s;
      p.moveTo(l+r,b);p.lineTo(a-r,b);p.quadraticCurveTo(a,b,a,b+r);p.lineTo(a,t-r);p.quadraticCurveTo(a,t,a-r,t);
      p.lineTo(l+r,t);p.quadraticCurveTo(l,t,l,t-r);p.lineTo(l,b+r);p.quadraticCurveTo(l,b,l+r,b);p.closePath();
      return p;
    };
    outer.holes.push(outline(0,radius));
    add(material,new T.ExtrudeGeometry(outer,{depth,bevelEnabled:true,bevelSegments:2,bevelSize:3,bevelThickness:3,curveSegments:7}),0,0,-depth);
    // The glass overlaps the seal so no daylight leaks around a rounded corner.
    box(tint,u,v,-depth-7,sw+10,sh+10,8);
    for(const s of [-1,1]){
      box(rubber,u+s*(sw/2-2),v,-depth*.7,9,sh-2*radius,8);
      box(rubber,u,v+s*(sh/2-2),-depth*.7,sw-2*radius,9,8);
    }
  }
  const warmGlass=paint(0xfac760,.18,.18,{transparent:true,opacity:id===2?.31:.23,depthWrite:false,emissive:id===2?0xcb8100:0x784000});
  function leaf(x,b,t,w,travel,material,ox,oy,sw,sh,side=1){
    const y=(t+b)*.5,h=t-b,part=group=new T.Group();
    root.add(part);slides.push([part,travel]);part.name='slide';
    turnGroup(x,y,87,0,0,()=>{
      windowPanel(material,w,h,ox,oy,sw,sh,49,id===2?14:id===3?65:29,id===1||id===2?warmGlass:glass);
      const hx=side*(w/2-(id===2?35:61)),len=h*[.33,.67,.53,.64][id];
      for(const s of [-1,1]){
        cyl(black,hx,s*len/2,30,19,60,'z');cyl(steel,hx,s*len/2,60,17,15,'z');
      }
      cyl(id===0||id===2?chrome:smoke,hx,0,62,15,len+36);
      if(id===0){
        badge(-w*.055,h*.374,5,w*.81,h*.132);
        const ux=-w*.362;box(rubber,ux,17,6,w*.217,h*.46,4);
        for(let j=0;j<6;j++){
          const r=h*(.20-j*.075);
          box(j===0?red:j<4?amber:yellow,ux,r,9,w*.204,21,2);
          box(keycap,ux-44,r-40,9,42,45,2);
          for(let k=0;k<4;k++)box(al,ux+22,r-22-k*10,9,72-k*7,3,1);
        }
      }else if(id===1){
        box(keycap,-22,-h*.222,6,305,105,3);warning(-56,-h*.222,9,67);
      }else if(id===2){
        box(enamel,-w*.391,h*.21,5,w*.175,h*.22,2);
        for(let j=0;j<12;j++)box(al,-w*.392,h*.295-j*19,8,153-(j%3)*16,3,1);
        warning(w*.377,h*.39,7,84);
      }
    });
    group=fixed;
  }
  // HV45 air blow gun hangs by its barrel in a steel clip under the console.
  function blowGun(x,y){
    const orange=paint(0xdc4519,.31,.32);
    turnGroup(x,y,82,0,0,()=>{
      // Wall bracket and a fork supporting the barrel collar.
      box(panel,-93,9,-75,91,119,14,5);
      for(const s of [-1,1])cyl(chrome,-93,9+s*44,-66,7,7,'z',6);
      box(steel,-93,-19,-24,33,11,91,3);
      box(steel,-93,-6,18,33,27,9,3);

      // Anodised body, rubber overmould and recessed trigger.
      box(orange,-4,6,0,152,54,43,12);
      cyl(orange,54,-6,0,35,44,'z',40);
      cyl(coal,55,-6,23,12,4,'z');
      cyl(chrome,55,-6,27,6,5,'z',6);
      box(orange,63,-81,0,53,158,41,10).rotation.z=.24;
      box(rubber,67,-96,1,46,108,45,9).rotation.z=.24;
      for(let k=0;k<5;k++)box(coal,59+k*4,-63-k*16,24,31,6,4,2).rotation.z=.24;
      box(orange,83,-157,0,59,18,45,5).rotation.z=.24;
      cyl(steel,81,-175,0,15,23,'y',6);
      cyl(chrome,81,-193,0,10,22);
      cyl(steel,81,-203,0,13,8);
      pipe(coal,6,[[-37,-15,0],[-32,-79,0],[-8,-110,0],[35,-108,0],[53,-99,0]],20);
      pipe(chrome,9,[[5,-12,0],[18,-32,0],[15,-62,0],[2,-80,0]],18);
      cyl(black,4,-16,22,7,4,'z');
      box(coal,-32,10,22,65,18,4,2);
      for(let k=0;k<4;k++)box(al,-55+k*15,10,25,5,12,2).rotation.z=-.22;

      // Stepped fitting and bent discharge tube with an open dark tip.
      cyl(coal,-80,6,0,22,18,'x',32);
      cyl(brass,-100,6,0,17,28,'x',6);
      cyl(steel,-120,6,0,13,18,'x');
      pipe(steel,8,[[-125,6,0],[-241,6,0],[-274,10,0],[-326,51,0]],28);
      cyl(coal,-338,61,0,11,36,'x',24).rotation.z=-pi/2-.68;
      cyl(chrome,-354,74,0,8,10,'x').rotation.z=-pi/2-.68;
      cyl(black,-358,77,0,5,2,'x').rotation.z=-pi/2-.68;
    });
  }
  function cabinet(c,a,low,top){
    const left=c-a,right=c+a;
    const base=id===0?smoke:casing;
    // Bed and rear electrics remain fixed while the carriage, doors and spindle travel.
    box(coal,0,108,-D/2,W-90,110,D-76,6);
    box(base,0,(deck+130)/2,-D/2,W,deck-126,D,5);
    box(black,0,deck-9,-D/2,W+5,24,D+9);
    box(steel,0,deck+3,-D/2,W-9,9,D);
    for(const s of [-1,1]){
      const x=s*W*.323;
      for(const z of [-118,125-D]){
        box(coal,x,103,z,157,96,144,5);cyl(steel,x,58,z,28,84);cyl(black,x,18,z,64,36,'y',24,48);
      }
    }
    box(id<2?coal:ivory,0,H*.52,-D-43,W*.905,H*.9,132,6);
    for(const s of [-1,1]){
      turnGroup(s*W*.221,H*.52,-D-116,0,pi,()=>{
        hatch(id===0?coal:casing,0,0,0,W*.43,H*.862);
        vent(0,H*.27,12,420,13);box(steel,s*W*.184,0,39,23,173,49,6);
        warning(s*W*.152,H*.283,12);
      });
    }
    box(casing,0,H-27,-D/2-7,W,54,D-14,6);
    const gap=top-low;
    for(const s of [-1,1]){
      const material=s===1?endPanel:casing;
      const edge=s*R,inner=s>0?right:left,span=Math.abs(edge-inner);
      box(material,(edge+inner)/2,(H+deck)/2,-59,span-2,H-deck,118,8);
      box(coal,inner,(low+top)/2,4,8,gap,13);
      // Face the side cabinet towards local +Z before joining it to the frame.
      turnGroup(edge,(H+deck)/2,-D/2,0,s*pi/2,()=>{
        const bh=H-deck;
        if(lathe){
          box(material,0,0,-21,D-9,bh-3,42,4);
          if(id===0){
            hatch(casing,-s*D*.193,0,2,D*.539,bh-98);
            cyl(rubber,-s*D*.172,-79,18,58,6,'z');warning(-s*D*.174,94,14,98);
            vent(s*D*.276,95,4,325,33);
            box(ivory,s*D*.25,-bh*.345,55,421,298,110,13);vent(s*D*.25,-bh*.345,112,304,11);
          }else{
            hatch(ivory,0,-92,2,D*.89,bh-254);
            hatch(ivory,-s*161,-81,14,664,456);
            cyl(steel,-s*161,-81,25,98,3,'z',64);cyl(casing,-s*161,-81,27,95,4,'z',64);
            for(let j=0;j<7;j++)for(let k=0;k<5;k++)box(rubber,s*(110+88*k+(j%2)*34),-bh*.4+j*29,14,64,12,5);
            for(let k=-1;k<=1;k++)warning(145*k,bh*.425,5,117);
          }
        }else{
          const width=id===3?672:861,height=id===3?830:957;
          windowPanel(material,D-10,bh-8,-s*D*.079,17,width,height,31,id===3?115:41,id===2?warmGlass:glass);
          const x=-s*D*.079;
          for(const k of [-1,1]){
            weld(x+k*(width/2+92),17,4,6,height+182,5);
            weld(x,17+k*(height/2+91),4,width+185,6,5);
            box(steel,x+s*(width/2+94),17+k*height*.34,12,68,75,22,4);
          }
          if(id===2)cyl(chrome,x,-height*.414,54,16,width*.6,'x');
          else box(steel,x-s*(width/2+51),0,19,27,174,34,4);
          warning(x-s*(width/2+56),156,7,72);
        }
      });
      turnGroup(edge-s*112,H*.51,-D-43,0,s*pi/2,()=>{
        box(coal,0,0,-32,292,H*.87,63,6);
        box(keycap,0,155,52,241,753,106,6);
        for(const k of [-1,1]){
          cyl(black,0,155+k*152,110,102,11,'z',48);
          for(let j=-5;j<=5;j++)box(al,0,155+k*152+j*16,118,2*Math.sqrt(10404-(j*16)**2),5,6);
        }
      });
    }
    if(low>deck)box(id===3?steel:casing,c,(deck+low)/2,-53,2*a-2,low-deck,106);
    if(H>top)box(casing,c,(top+H)/2,-42,2*a,H-top,84);
    box(black,c,low-7,13,2*a,24,39);
    box(steel,c,low,20,2*a,8,55);
    box(smoke,c,top-7,12,2*a,16,43);
    if(id!==0)stack(R-182,H,-88);
    if(id===0){
      box(coal,right+345,H-388,33,429,691,74,8);
      leaf(c,low+6,top+8,2*a+16,-(a*1.74),smoke,45,41,a*1.09,469);
      const x=right+348,y=H-379;
      turnGroup(x,y,222,0,-.18,()=>{
        box(black,0,0,-116,594,751,141,12);
        turnGroup(0,177,0,0,0,()=>pendant(526,278));
        turnGroup(0,-148,0,0,0,()=>keyboard(513,338));
      });
      hatch(blue,R-174,H-255,4,204,313);gauge(R-173,H-320,24,46);
      hatch(blue,(R+right)/2,deck+237,4,R-right-139,421);
      box(rubber,L+206,deck+420,5,285,107,19,8);
      for(let j=0;j<2;j++)gauge(L+151+j*110,deck+420,18,41);
      warning(L+162,H-277,4,146);warning(L+323,H-258,4,119);
      hatch(casing,L+211,deck+171,0,337,294);
      pipe(black,8,[[L+428,166,8],[L+454,17,144],[L+697,19,277],[L+721,37,298]]);
      box(amber,L+748,56,312,166,99,171,8);box(black,L+748,44,399,137,72,26,5);
    }
    if(id===1){
      badge(L+487,H-226,7,650,271);warning(L+108,H-169,7,89);
      leaf(c,low+5,top-9,2*a+12,-2*a+48,slate,-27,143,a*1.04,461);
      const x=right+433,y=H-506;
      box(white,x,H+96,-158,209,206,583,31);
      cyl(black,x,H+10,56,88,120);
      box(al,x,H-83,77,131,134,261,12);
      turnGroup(x,y,308,0,-.16,()=>{
        box(slate,0,0,-126,815,840,165,21);
        turnGroup(0,189,0,0,0,()=>pendant(756,335,31));
        turnGroup(0,-186,0,-.17,0,()=>keyboard(746,352));
        pipe(steel,16,[[-287,-371,-64],[-284,-427,7],[0,-438,13],[286,-427,7],[289,-371,-64]]);
      });
      hatch(casing,L+451,deck-48,3,728,423);
      for(const s of [-1,1])gauge(L+282+s*47,deck+14,19,35);
      box(rubber,c,low-37,25,2*a,58,51);
      hatch(casing,(R+right)/2,deck*.65,3,R-right-70,deck*.54);
    }
    if(id===2){
      badge(L+328,H-148,4,486,156);
      leaf(c,low+4,top+9,2*a+8,-(2*a-18),ivory,0,-41,a*1.086,gap*.646);
      const x=right+(R-right)*.511,y=H-682;
      box(black,x,y,-6,771,839,49,6);
      turnGroup(x,y,56,0,0,()=>{
        turnGroup(0,181,0,0,0,()=>pendant(650,313));
        turnGroup(0,-171,0,-.072,0,()=>keyboard(654,322));
      });
      for(const k of [-1,1])box(ivory,x+372*k,y,55,69,852,112,6);
      for(const k of [-1,1])box(ivory,x,y+413*k,55,790,58,112,6);
      blowGun(x+115,y-609);
      warning(x-122,H-179,6,98);
      box(steel,c,H+80,-D*.32,312,184,317,13);
    }
    if(id===3){
      box(edgeBlue,L+51,(H+129)/2,2,106,H-129,57,4);
      const center=L+352;
      box(enamel,center,(H+134)/2,62,523,H-134,73,4);
      badge(center,H-233,101,428,201);
      label(center,low+60,102,396,168,(ctx,w,h)=>{
        ctx.fillStyle='#164897';ctx.font='bold 163px Arial';ctx.fillText('VMC65',6,h-15,w-10);
      });
      for(const s of [-1,1]){
        leaf(c+s*a/2,low+5,top-6,a-10,s*(a-57),enamel,0,11,a-195,gap*.77,-s);
      }
      const x=R-284,y=H-496;
      box(casing,x,H-163,97,151,495,314,12);cyl(black,x,H-325,201,60,101);
      turnGroup(x,y,346,0,-.15,()=>{
        box(ivory,0,0,-99,553,394,190,14);
        pendant(475,289);
        turnGroup(0,-484,41,-.6,0,()=>keyboard(546,350));
        box(ivory,0,-298,-117,218,280,146,6);
        pipe(black,14,[[-248,-611,181],[-196,-669,197],[154,-667,199],[218,-615,186]]);
        box(black,304,-9,-106,52,201,107,13);
      });
      // Hose couplings sit on the console and the lower front service panel.
      cyl(steel,x-137,588,69,27,168,'z');
      cyl(black,x-137,588,152,18,21,'z');
      cyl(chrome,x-175,531,177,19,358,'z');
      cyl(coal,x-175,531,354,23,24,'z');
      pipe(black,11,[[x-131,y-605,491],[x-134,y-717,483],[x-128,y-755,486]]);
      coil([[x+277,y-79,266],[R+65,663,381],[R-160,80,373],[x-85,103,422],[x-128,y-755,486]],33,46,black);
      coil([[x-137,588,147],[x-426,99,301],[x-264,85,377],[x-175,531,351]],27,36,edgeBlue);
    }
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
  const nozzle=new T.Vector3(),nozzleOffset=new T.Vector3(-88,195,88);
  let cycle,exchange;
  const travel=(t)=>ramp(t,0,1.45)-ramp(t,2.55,4);
  const resetMove=t=>ramp(t,.45,3.55);
  if(lathe){
    const a=id===0?399:435,top=H-(id===0?26:86);
    cabinet(0,a,deck+5,top);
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
      const mark=add(steel,new T.TorusGeometry(66.06,.24,6,96),x,0,0);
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
    pipe(edgeBlue,9,[[64,219,-118],[21,252,-81],[-67,260,29],[-104,222,107],[-88,195,88]]);
    cyl(brass,-88,195,88,11,21,'y',16,13).rotation.z=.46;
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
      nozzle.copy(carriage.position).add(nozzleOffset);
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
  }else{
    const a=vf?562:475,c=vf?-22:127,low=vf?699:807,top=H-(vf?37:38);
    box(coal,0,deck+112,-D*.54,W*.9,202,D*.8);
    cabinet(c,a,low,top);
    // Rear way covers, spindle tower and swan-neck cable carrier.
    for(let j=0;j<11;j++){
      box(coal,c,low+82*j,-D*.61-j*6,2*a+262,80,143);
      box(steel,c,low+82*j-39,-D*.61-j*6+73,2*a+262,4,8);
    }
    if(vf){
      box(ivory,-480,H+76,-D*.481,732,175,697,8);
      box(black,c,H+67,-D*.415,181,140,452,8);
    }else{
      // Folded spindle housing with the two sloped roof shoulders.
      const cover=new T.Shape();
      cover.moveTo(-520,0);cover.lineTo(-520,157);cover.lineTo(-374,315);
      cover.lineTo(364,315);cover.lineTo(520,162);cover.lineTo(520,0);cover.closePath();
      add(casing,new T.ExtrudeGeometry(cover,{depth:814,bevelSize:5,bevelThickness:5,bevelSegments:3}),c,H,-1497);
      box(coal,c,1832,-1173,528,780,493,9);
    }
    const tableY=low+(vf?73:247),z=-604,surface=tableY+157;
    const head=group=frame(c,surface,z);
    head.name='mill-head';
    box(white,0,508,0,356,390,418,12);
    box(grey,0,337,0,360,36,419,5);
    if(rotaryMill){
      box(enamel,0,712,0,307,462,383,6);
      box(slate,-106,613,216,27,553,21,4);
      for(let k=0;k<14;k++){
        box(black,202,367+k*39,11,84,34,193,3);
        cyl(steel,203,368+k*39,109,8,7,'z');
      }
      warning(50,394,212,39);

    }
    cyl(grey,0,296,0,122,68);
    pipe(vf?coal:edgeBlue,10,[[104,336,74],[161,287,81],[167,211,92],[138,161,89]]);
    pipe(amber,11,[[138,161,89],[127,147,89],[112,130,85]],8);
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
      nozzle.set(head.position.x+112,head.position.y+130,head.position.z+85);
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
      // The Frontier uses a stationary fixture for both circular toolpaths.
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
      platter.name='fixed-table';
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
        // The annular stock lies in XZ after a -90 degree X rotation.
        // Follow its draw range with the cutter while the clamps and stock stay put.
        const outer=2*pi*first,inner=2*pi*second;
        mill(time,117*Math.cos(outer),55*Math.cos(inner),-117*Math.sin(outer),-55*Math.sin(inner),12);
        lands.forEach((land,i)=>{
          const start=Math.floor((i?second:first)*240)*6;
          land.geometry.setDrawRange(start,1440-start);
        });
        const theta=t<0?outer:inner,offset=t<0?19:9;
        contact.set(head.position.x-offset*Math.sin(theta),surface-2,head.position.z-offset*Math.cos(theta));
        return (first>0&&first<1)||(second>0&&second<1);
      };
      group=fixed;
    }
    exchange=t=>{
      const u=travel(t);
      work.visible=u<1;
      work.position.set(0,68*(ramp(t,0,.45)-ramp(t,3.55,4)),450*(ramp(t,.45,1.45)-ramp(t,2.55,3.55)));
      // Run the physical changer in reverse to mount T01 for the next part.
      const r=resetMove(t);
      mill(passEnd+8.35-7.35*r,vf?-258:117,vf?-248:55,vf?-31:0,vf?63:0,vf?13:12);
    };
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
          droplet.position.lerp(nozzle,u);
          droplet.position.y+=36*u*(1-u);
          droplet.position.x+=Math.sin(dir)*3*(1-u);
          droplet.position.z+=Math.cos(dir)*3*(1-u);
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
