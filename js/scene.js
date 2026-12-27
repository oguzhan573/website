/* The WebGL layer shares screen coordinates with the document. The HTML and
   the SVG wordmark remain usable when the browser has no 3D context. */
(() => {
  const canvas = document.getElementById('universe');
  const gl = canvas.getContext('webgl2', {alpha:true, antialias:true, premultipliedAlpha:true});
  if (!gl || !window.THREE) return;

  const T = THREE;
  const renderer = new T.WebGLRenderer({canvas, context:gl, antialias:true, alpha:true});
  const scene = new T.Scene();
  const space = new T.Scene();
  renderer.autoClear=false;
  const camera = new T.OrthographicCamera(-1,1,1,-1,1,40000);
  camera.position.z = 20000;
  const brand = document.querySelector('.brand');
  const cursor = new T.Vector2(), aim = new T.Vector2();
  const uniforms = {
    time:{value:0}, view:{value:new T.Vector2()}, drift:{value:cursor},
    progress:{value:0}, scale:{value:1}
  };
  const common = `
    uniform float time,progress,scale;
    uniform vec2 view,drift;
    varying vec3 tint;
    varying float glow;
  `;
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,uniforms,
    vertexShader:`
      varying vec2 screen;
      void main(){
        screen=vec2(uv.x,1.-uv.y);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 screen;
      uniform float time;
      uniform vec2 drift;
      void main(){
        vec2 q=screen+drift*.025;
        vec3 c=mix(vec3(.008,.026,.102),vec3(.035,.023,.122),q.x);
        c+=vec3(.036,.19,.54)*exp(-dot((q-vec2(.044,.18))*vec2(3.7,2.8),(q-vec2(.044,.18))*vec2(3.7,2.8)));
        c+=vec3(.22,.03,.28)*exp(-dot((q-vec2(.94,.87))*vec2(3.6,2.72),(q-vec2(.94,.87))*vec2(3.6,2.72)));
        c+=vec3(.004,.075,.15)*exp(-8.*dot(q-.46,q-.46));
        c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.;
        gl_FragColor=vec4(c,1.);
      }`
  }));
  sky.frustumCulled=false;
  space.add(sky);
  const random = (()=>{
    let x = 32107;
    return () => (x = x*16807 % 2147483647)/2147483647;
  })();

  function particles(count, vertex, fragment, order) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(Array.from({length:count*3},random),3));
    const mat = new T.ShaderMaterial({
      uniforms, transparent:true, premultipliedAlpha:true, depthWrite:false, depthTest:false, blending:T.AdditiveBlending,
      vertexShader:common+vertex, fragmentShader:common+fragment
    });
    const mesh = new T.Points(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    space.add(mesh);
  }

  // Particles at different distances travel past the camera as pages pass.
  particles(2450,`
    void main() {
      float seed=position.z*6251.;
      float z=fract(position.z-time*.006-progress*.36);
      float depth=1.-z;
      float near=pow(depth,6.);
      vec2 uv=(position.xy-.5)*1.85/(.34+z*1.62);
      uv+=vec2(sin(time*.16+seed),cos(time*.08+seed))*.022+drift*(.03+.13*near);
      gl_Position=vec4(uv,0.,1.);
      float sparkle=pow(abs(sin(seed*412.)),14.);
      float pulse=.77+.23*sin(time*(.55+sparkle)+seed);
      float intensity=(.23+.77*depth)*(.44+.56*sparkle)*pulse;
      float center=smoothstep(.12,.76,length(uv*vec2(1.2,1.)));
      intensity*=mix(.26,1.,center)*mix(1.,.53,smoothstep(.2,1.,progress));
      vec3 c=mix(vec3(.15,.47,1.),vec3(.78,.95,1.),abs(sin(seed*.723)));
      if (cos(seed*2.95)>.66) c=mix(vec3(.73,.46,1.),vec3(1.,.86,.97),cos(seed)*.5+.5);
      glow=near>.68?2.:(sparkle>.84?1.:0.);
      float size=(1.25+depth*depth*3.4+sparkle*2.8);
      if (glow==2.) { size*=2.8+sparkle*2.; intensity*=.45; }
      if (glow==1.) size*=4.;
      gl_PointSize=max(1.,size*scale*(view.x<660.?.7:1.));
      tint=c*intensity*1.65;
    }`,`
    void main() {
      vec2 p=gl_PointCoord-.5;
      float d=length(p)*2.;
      float light=1.-smoothstep(.1,1.,d);
      if (glow==1.) light=2.1*exp(-d*d*105.)+.56*exp(-d*4.);
      if (glow==2.) light=.7*exp(-d*d*5.)+.3*(1.-smoothstep(.15,.95,d));
      gl_FragColor=vec4(tint*light,0.);
    }`,-6);

  // Curl a family of fibres in depth. Layers share their profile, with a
  // fine core, a soft bloom and a wider scattering of individual sparks.
  function ribbon(mode, count) {
    particles(count,`
      void main(){
        float t=time*.135;
        float x=position.x*1.24-.12;
        float v=position.y*2.-1.;
        float seed=position.z;
        float side=smoothstep(.27,.85,x);
        float scatter=0.;
        ${mode===1 ? 'v=floor(v*23.)/23.;' : ''}
        ${mode===2 ? 'scatter=pow(seed,3.)*.32*sin(position.y*13020.);' : ''}
        float horizon=.57+.175*cos(6.25*x+2.8+.27*sin(t))+.031*sin(12.*x+t);
        float curl=sin(8.6*x-1.22+.57*v+.54*sin(t*.82));
        float amp=.13+.04*cos(7.*x+.6*t);
        float y=horizon+amp*v*curl+.061*sin(11.1*x+v*2.1+t*.84)
                       +.04*cos(16.*x-1.6*v+t)*sin(4.*x+1.)+scatter;
        float compact=1.-smoothstep(480.,980.,view.x);
        y+=compact*.03+.045*compact*cos(x*5.9+3.4);
        float exitIntro=smoothstep(0.,1.,progress);
        y+=exitIntro*(.23+.065*sin(x*4.+progress*2.)+.06*v);
        y-=.14*smoothstep(8.,9.,progress);
        float xx=x+.015*sin(8.*x+v*3.+t)+.035*v*cos(9.*x+t);
        vec2 uv=vec2(xx,1.-y)*2.-1.+drift*.026*(1.+v);
        gl_Position=vec4(uv,0.,1.);
        float beam=pow(max(0.,cos(12.*x-1.45*time+2.8*v)),11.);
        float outside=smoothstep(.26,.72,length(uv*vec2(.85,1.)));
        float bottom=1.-.68*smoothstep(.43,.8,-uv.y)*(1.-smoothstep(.0,.35,abs(uv.x)));
        float visible=(.1+.9*outside)*mix(.86,.27,exitIntro)*bottom;
        float energy=.65+.32*cos(v*4.+3.7*x+sin(t))+.21*beam;
        vec3 blue=mix(vec3(.025,.19,.98),vec3(.07,.74,1.),.5+.5*sin(v*2.7+x*9.+.38*t));
        vec3 violet=mix(vec3(.18,.24,1.),vec3(.78,.22,1.),.5+.5*cos(v*3.-x*6.+t));
        tint=mix(blue,violet,side)*energy*visible;
        float size=1.;
        ${mode===0? `
          size=30.+seed*50.;
          tint*=.048;
        `:mode===1?`
          size=1.8;
          tint*=.48+.24*beam;
        `:`
          size=1.2+2.55*pow(abs(sin(seed*786.)),6.);
          tint*=1.7*(.54+.82*seed)*(.8+.2*sin(time+v*123.));
        `}
        float mobile=mix(.98,.62,compact);
        tint*=mobile*min(1.65,view.x/1200.+.45);
        gl_PointSize=max(1.,scale*size*mobile);
        glow=1.;
      }`,`
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(tint*(${mode===0?'exp(-r*r*5.)':'1.-smoothstep(.12,1.,r)'}),0.);
      }`, -5+mode);
  }
  ribbon(0,2800);
  ribbon(1,58000);
  ribbon(2,21000);

  // Use the same path data as the flat logo. A second contour cuts out the D.
  function profile(name) {
    const path = document.getElementById(name).getAttribute('d').split(' ');
    const shape = new T.Shape();
    let target=shape, i=0;
    function point(){return [+path[i++],-path[i++]]}
    while (i<path.length) {
      const op=path[i++];
      if (op==='M') {
        if(i>1){target=new T.Path();shape.holes.push(target)}
        target.moveTo(...point());
      }
      if(op==='L')target.lineTo(...point());
      if(op==='Q')target.quadraticCurveTo(...point(),...point());
      if(op==='C')target.bezierCurveTo(...point(),...point(),...point());
      if(op==='Z')target.closePath();
    }
    return shape;
  }
  const logo = new T.Group();
  const metalVertex=`
    varying float face;
    varying vec3 norm;
    varying vec3 pos;
    void main(){
      face=normal.z;
      norm=normalize(normalMatrix*normal);
      pos=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  const metalFragment=`
    varying float face;
    varying vec3 norm;
    varying vec3 pos;
    uniform float time;
    uniform vec2 drift;
    uniform float signet;
    void main(){
      vec3 n=normalize(norm);
      float x=pos.x/384.;
      float y=(-pos.y-134.*(1.-signet))/mix(44.,107.,signet);
      float f=sin(.51*time);
      float u=x-.15*y+.026*f+drift.x*.04;
      float v=y+.16*(x-.5)+.018*f;
      float shine=pow(.5+.5*cos(23.*u-.52*sin(.64*time)),5.);
      float narrow=exp(-pow(abs(u-.25-.21*sin(.43*time))*37.,2.));
      vec3 blue=vec3(.259,.282,.741);
      vec3 base=blue*(1.12+.15*sin(v*4.3+f))+.06*shine;
      float light=exp(-pow(abs(u-.34-.88*drift.x)*4.1,2.));
      base+=vec3(.18,.32,.29)*light+.17*narrow+vec3(.08,.08,.12)*(1.-v);
      base+=vec3(.24,.35,.33)*pow(max(0.,1.-v),6.);
      float ridge=dot(n,normalize(vec3(-.34,.9,.44)));
      float band=.5+.5*sin(n.y*10.-n.x*3.4+3.*u+.2*f);
      vec3 edge=mix(vec3(.01,.11,.39), vec3(.48,.83,1.),band);
      edge+=pow(max(0.,ridge),6.)*vec3(.75,.84,1.)+.5*shine;
      edge*=.62+.38*smoothstep(.0,.45,n.z);
      edge+=.81*pow(abs(n.y),3.)*step(.15,n.z);
      float front=smoothstep(.9,.998,face);
      vec3 color=mix(edge,base,front);
      gl_FragColor=vec4(color,1.);
    }`;
  function extrude(isSymbol){
    const pieces = isSymbol?[['symbol',106,0]] :
      [...document.querySelectorAll('#wordmark use')].map(u=>[u.getAttribute('href').slice(1),+u.getAttribute('x'),134]);
    const geometries=pieces.map(([id,x,y])=>{
      const geo=new T.ExtrudeGeometry(profile(id),{
        depth:isSymbol?12:9,curveSegments:24,bevelEnabled:true,
        bevelThickness:isSymbol?1.45:1.1,bevelSize:isSymbol?1:.58,bevelSegments:5
      });
      geo.translate(x,-y,0);
      return geo;
    });
    const mesh=new T.Mesh(T.mergeGeometries(geometries),new T.ShaderMaterial({
      uniforms:{...uniforms,signet:{value:+isSymbol}},vertexShader:metalVertex,fragmentShader:metalFragment
    }));
    mesh.position.set(-192,89,-6);
    logo.add(mesh);
    geometries.forEach(g=>g.dispose());
  }
  extrude(true);
  extrude(false);
  scene.add(logo);
  const dial=document.getElementById('mobile-menu');
  const badge=logo.clone();
  const corner=logo.clone();
  const cornerAnchor=document.querySelector('.corner-brand');
  const foreground=new T.Scene();
  foreground.add(badge,corner);

  const productModels = new Map();
  const figures = [...document.querySelectorAll('.figure')];
  const dna=window.smsDNA(uniforms);
  scene.add(dna);
  const view=window.smsView;
  const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  // Keep a fixed orthographic scale throughout a complete rotation.
  function loadProduct(focus){
    if(productModels.has(focus))return;
    const asset=window.smsModel(focus),model=new T.Group();
    model.focus=focus;model.asset=asset;model.userData=asset.userData;
    model.visible=false;
    productModels.set(focus,model);

  }
  // Prepare the next mesh between frames so crossing a section is inexpensive.
  if(window.requestIdleCallback){
    const warm=i=>requestIdleCallback(()=>{
      if(!document.hidden&&(!smsBudget.small||i===0))loadProduct(i);
      if(i+1<figures.length)warm(i+1);
    });
    warm(0);
  }
  const callouts=document.createElement('div');
  callouts.className='partNames';callouts.hidden=true;
  callouts.innerHTML='<svg><defs><marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path fill="#9bdfed" d="M0 0L6 3L0 6Z"/></marker></defs>'+Array.from({length:4},()=>'<polyline marker-end="url(#tip)"/><circle r="3"/>').join('')+'</svg>'+'<span></span>'.repeat(4);
  document.body.append(callouts);
  let hover=-1,amount=0,target=0,prior=-1;
  const names=callouts.querySelectorAll('span'),dots=callouts.querySelectorAll('circle'),wires=callouts.querySelectorAll('polyline');
  const toggles=[...document.querySelectorAll('.split-toggle')];
  const touch=matchMedia('(hover:none) and (pointer:coarse) and (max-width:600px), (hover:none) and (pointer:coarse) and (max-height:550px)');
  function split(i){
    hover=i;target=Number(i>=0);
    toggles.forEach((b,k)=>{
      const on=k===i;
      b.setAttribute('aria-pressed',String(on));
      b.dataset.i=on?'join':'split';
      b.textContent=smsLocale.pick(copy[b.dataset.i]);
    });
    schedule();
  }
  const leave=()=>{if(hover>=0)split(-1);else schedule()};
  function updateInput(){
    document.body.classList.toggle('phone-controls',touch.matches);
    leave();
  }
  touch.addEventListener('change',updateInput);
  document.body.classList.toggle('phone-controls',touch.matches);
  toggles.forEach((b,i)=>b.onclick=()=>{
    if(!touch.matches)return;
    if(Math.abs(smsJourney.position()-i-2)>.13)figures[i].closest('.chapter').scrollIntoView({behavior:'instant'});
    split(hover===i?-1:i);
  });
  figures.forEach((figure,i)=>{
    const button=figure.querySelector('button');
    const over=e=>{
      if(touch.matches||e.pointerType==='touch'||view.index!==-1||e.buttons||Math.abs(smsJourney.position()-i-2)>.17)return;
      if(hover!==i){hover=i;target=1;schedule()}
    };
    button.addEventListener('pointerenter',over);button.addEventListener('pointermove',over);
    button.addEventListener('pointerleave',()=>{if(!touch.matches)leave()});
    button.addEventListener('pointerdown',()=>{if(!touch.matches)leave()});
    button.addEventListener('pointercancel',()=>{if(!touch.matches)leave()});
    button.addEventListener('pointerup',over);
  });
  addEventListener('blur',leave);
  function annotate(obj,cam){
    const id=obj.focus,meta=obj.userData;
    if(id!==prior||view.index!==-1)return;
    const box=figures[id].getBoundingClientRect(),lang=smsLocale.current();
    callouts.hidden=false;
    const margin=Math.max(2,box.width*.01);
    const entries=smsParts[meta.index].map(([,p,title],j)=>({
      title,point:meta.points[j].clone().add(meta.targets[j].position).project(cam)
    }));
    // Keep each pair in left-to-right order, even after rotating the model.
    for(const j of [0,2])if(entries[j].point.x>entries[j+1].point.x)
      [entries[j],entries[j+1]]=[entries[j+1],entries[j]];
    const hint=figures[id].querySelector('.board-note');
    if(hint)hint.hidden=!meta.board?.visible||meta.explode<.4;
    names.forEach((label,j)=>{
      const entry=entries[j];
      for(const el of [label,wires[j],dots[j]])el.style.display=entry?'':'none';
      if(!entry)return;
      const q=entry.point,x=(1+q.x)*width/2,y=(1-q.y)*height/2;
      const str=smsLocale.pick(entry.title.split('|'),lang);
      if(label.textContent!==str)label.textContent=str;
      const right=j%2;
      const lx=right?box.right-label.offsetWidth-margin:box.left+margin;
      const ly=j>=2?box.bottom-label.offsetHeight-(width<=710?18:6):box.top+3;
      label.style.transform='translate('+lx+'px,'+ly+'px)';
      const detour=meta.explode>.43&&j===3&&id===0;
      const a=detour?lx+label.offsetWidth-3:lx+label.offsetWidth/2;
      const b=ly+(j>=2?0:label.offsetHeight),k=b+(detour?.88:.32)*(y-b);
      const length=Math.max(1,Math.hypot(x-a,y-k));
      wires[j].setAttribute('points',[a,b,a,k,x-6*(x-a)/length,y-6*(y-k)/length].join(' '));
      dots[j].setAttribute('cx',x);dots[j].setAttribute('cy',y);
    });
  }
  let drawProduct=smsStudio(renderer),mill;
  const machine=document.querySelector('#mill');
  function layer(rear){
    for(const obj of productModels.values()){
      if(obj.visible&&obj.scale.x>.1&&(obj.position.z<0)===rear){
        const cam=drawProduct(obj.asset,width,height,obj.scale.x,obj.rotation.y,obj.rotation.x,obj.position.x,obj.position.y,obj.userData.brightness);
        if(view.index===0&&obj.focus===0){
          const remote=obj.userData.points[2].clone().applyMatrix4(obj.userData.targets[2].matrix).project(cam);
          view.remote={x:(1+remote.x)*width/2,y:(1-remote.y)*height/2};
        }
        annotate(obj,cam);
      }
    }
  }
  function products(progress){
    const inspecting=view.index!==-1;
    const orbit=progress;
    const near=Math.round(orbit)-2;
    prior=!inspecting&&Math.abs(orbit-near-2)<.14?near:-1;
    if(hover>=0&&(prior!==hover||inspecting))leave()
    if(inspecting||prior<0)amount=0;
    if(Math.abs(target-amount)>.001){amount+=(target-amount)*.17;schedule()}else amount=target;
    if(prior<0||prior>=figures.length)callouts.hidden=true;
    const mobile=width<=710 && !(width>height && height<=550);
    const single=mobile||touch.matches;
    const presence=smooth((Math.min(orbit-1,figures.length+2-orbit)-.08)/.83);
    dna.visible=!inspecting && presence>.001;
    if(dna.visible){
      const h=Math.min(height,width*(mobile?1.85:.63));
      dna.scale.set(h*presence,height,h*presence);
      dna.rotation.y=t*.46+orbit*1.87+.16*Math.sin(orbit*Math.PI*2);
      dna.rotation.z=.045*Math.sin(orbit*Math.PI);
      dna.position.x=Math.sin(orbit*Math.PI*2)*width*.019;
      dna.position.y=height*((orbit%1)-.5)*.485;
      dna.material.uniforms.strength.value=presence;
      dna.material.uniforms.mobile.value=Number(mobile);
    }
    for(const [focus,anchor] of figures.entries()){
      const rel=focus+2-orbit, dist=Math.abs(rel);
      const hidden=inspecting ? view.index!==focus : presence<.001||dist>=(single ? .96 : 1.38);
      const chapter=anchor.closest('.chapter');
      const dim=dist>.43 && dist<1.6;
      if(anchor.parentElement.classList.contains('in-orbit')!==dim)anchor.parentElement.classList.toggle('in-orbit',dim);
      if(hidden){
        if(productModels.has(focus))productModels.get(focus).visible=false;
        continue;
      }
      loadProduct(focus);
      const obj=productModels.get(focus), a=view.angles[focus];
      const {w,h,yaw,pitch,elevation}=obj.userData;
      obj.visible=true;
      const arrival=inspecting||document.body.classList.contains('paused')?0:smooth((dist-.14)/.39)*(1-smooth((dist-.57)/.28));
      obj.userData.demo=inspecting?view.demo:null;
      obj.userData.sweep=arrival;
      obj.userData.explode=inspecting?(view.demo?.amount||0):Math.max(prior===focus?amount:0,arrival*.46);
      obj.userData.brightness=1;
      if(inspecting){
        obj.position.set(view.x,-view.y+Math.min(height*.046,44),0);
        const available=height-2*Math.min(116,height*.129);
        obj.rotation.set(elevation+a.pitch,a.yaw,0);
        obj.scale.setScalar(view.zoom*(1-.35*obj.userData.explode)*Math.min(width*.9,available*.92)/obj.userData.diameter);
        continue;
      }
      // Sort orbiting products on the near and far sides of the helix.
      const box=anchor.getBoundingClientRect();
      const angle=(mobile?0:-1.06)+rel*Math.PI*(.44+.56*smooth(dist/.85));
      const radius=mobile?width*.52:(width/2-box.left-box.width/2)/Math.sin(1.06);
      const rear=smooth(dist/.99);
      const fade=1-smooth(single?(dist-.64)/.32:(dist-1)/.38);
      const size=(1-rear*(mobile ? .86 : .76))*fade*presence;
      const chapterY=chapter.getBoundingClientRect().top;
      const baseY=height/2-(box.top-chapterY)-box.height/2;
      const lift=touch.matches?Math.min(11,box.height*.055):mobile?20:10;
      const y=baseY*(1-rear)-height*rel*(1-rear*.64)+lift;
      const z=Math.cos(angle)*Math.max(width,height)*.64;
      obj.position.set(Math.sin(angle)*radius,y,z);
      obj.userData.brightness=(1-rear*.64+.12*arrival)*fade*presence;
      const drift=a.manual?0:1-obj.userData.explode;
      obj.rotation.set(elevation+a.pitch+pitch*drift*(.48*Math.sin(t*.43)-cursor.y*1.16)+rear*.2,
        a.yaw+yaw*drift*(.52*Math.sin(t*.62)+cursor.x*1.18)+rel*1.05,0);
      const maxWidth=box.width*.97,maxHeight=box.height*(mobile ? .8 : .94);
      const scale=Math.min(maxWidth/w,maxHeight/h);
      obj.scale.setScalar(scale*size*(.88-[.29,.27,.32,.22,.23,.36][focus]*obj.userData.explode));
    }
  }
  let width=innerWidth, height=innerHeight, frame=0, last=0, t=0, dirty=true;
  const paused=()=>document.body.classList.contains('paused') || !!document.querySelector('dialog[open]');
  function resize(){
    width=innerWidth; height=innerHeight;
    const dpr=Math.min(devicePixelRatio,smsBudget.ratio,Math.sqrt(3100000/(width*height)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(width,height,false);
    camera.left=-width/2;camera.right=width/2;camera.top=height/2;camera.bottom=-height/2;
    camera.updateProjectionMatrix();
    uniforms.scale.value=dpr;
    uniforms.view.value.set(width,height);
    dirty=false;
  }

  function draw(stamp) {
    frame=0;
    if(gl.isContextLost()||document.hidden)return;
    if(!innerWidth||!innerHeight){dirty=true;return}
    if (dirty) resize();
    const stopped=paused();
    if(!stopped&&smsBudget.sample(stamp-last))dirty=true;
    const delta=Math.min((stamp-last)/1000,.05);
    if(view.demo?.tick(delta,document.body.classList.contains('paused')))schedule();
    last=stamp;
    if (!stopped){
      t+=delta;
      cursor.lerp(aim,1-Math.exp(-delta*5));
    }
    const progress=window.smsJourney?.position() ?? scrollY/height;
    uniforms.progress.value=progress;
    uniforms.time.value=t;
    const rect=brand.getBoundingClientRect();
    logo.visible = view.index===-1 && rect.bottom>-20 && progress<1;
    badge.visible=view.index===-1 && document.body.classList.contains('docked');
    corner.visible=view.index===-1 && document.body.classList.contains('show-corner');
    if(corner.visible){
      const b=cornerAnchor.getBoundingClientRect();
      corner.position.set(b.left+b.width/2-width/2,height/2-b.top-b.height/2,0);
      corner.scale.setScalar(b.width/384);
      corner.rotation.set(cursor.y*.22,.46*Math.sin(t*1.55)+cursor.x*.38,0);
    }
    if(badge.visible){
      const b=dial.getBoundingClientRect();
      badge.position.set(b.left+b.width/2-width/2,height/2-b.top-b.height/2,0);
      badge.scale.setScalar(b.width*.765/384);
      badge.rotation.set(-cursor.y*.28,.43*Math.sin(t*1.7)+cursor.x*.36,0);
    }
    if(logo.visible){
      logo.position.set(rect.x+rect.width/2-width/2,height/2-rect.y-rect.height/2,0);
      logo.scale.setScalar(rect.width/384);
      logo.rotation.set( .025*Math.sin(t*.6)+cursor.y*.42,.036*Math.sin(t*.55)+cursor.x*1.02,0);
    }
    if(window.smsModel) products(progress);
    renderer.clear();
    if(!window.smsTheme)renderer.render(space,camera);
    layer(true);renderer.clearDepth();renderer.render(scene,camera);layer(false);
    if(machine&&view.index===-1){
      const r=machine.getBoundingClientRect();
      if(r.bottom>0&&r.top<height&&r.width>0){
        mill??=smsMill();
        mill.userData.feed(t);
        drawProduct(mill,width,height,Math.min(r.width*.397,r.height*.42),.43+.075*Math.sin(t*.46),.38,
          r.left+r.width/2-width/2,height/2-r.top-r.height/2);
      }
    }
    if(badge.visible || corner.visible){renderer.clearDepth();renderer.render(foreground,camera)}
    if(!document.body.classList.contains('ready'))document.body.classList.add('ready');
    if(!stopped) schedule();
  }
  function renderFrame(time){
    try{draw(time)}catch(error){
      document.body.classList.remove('ready');
      callouts.hidden=true;
      console.error(error);
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(renderFrame)}
  // Navigation can deliver a pointer event before the first renderer resize.
  // A non-finite target would persist through every subsequent cursor.lerp().
  addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||!innerWidth||!innerHeight)return;
    const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    if(Number.isFinite(x)&&Number.isFinite(y))aim.set(x,y);
  });
  addEventListener('resize',()=>{dirty=true;schedule()});
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('motionchange',schedule);
  document.fonts.ready.then(schedule);
  function resume(){
    aim.set(0,0);cursor.set(0,0);last=0;
    cancelAnimationFrame(frame);frame=0;dirty=true;amount=0;leave();
    for(const a of view.angles)Object.assign(a,{yaw:0,pitch:0,manual:false});
  }
  addEventListener('pagehide',()=>{
    cancelAnimationFrame(frame);frame=0;
    document.body.classList.remove('ready');callouts.hidden=true;
  });
  addEventListener('pageshow',e=>{
    if(e.persisted&&!gl.isContextLost()){
      renderer.resetState?.();
      canvas.width=1;canvas.height=1;
      renderer.autoClear=false;
    }
    resume();
    requestAnimationFrame(()=>{dirty=true;schedule()});
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()});
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();document.body.classList.remove('ready');callouts.hidden=true;
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    renderer.autoClear=false;drawProduct=smsStudio(renderer);
    for(const obj of productModels.values())delete obj.userData.light;
    if(mill)delete mill.userData.light;
    resume();
  });
  schedule();
})();
