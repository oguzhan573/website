/* One mesh for the two backbones, paired bases and their junctions.
   One local unit is the displayed height of the viewport. */
window.smsDNA=function(uniforms){
  const T=THREE, parts=[], dust=[];
  const pitch=.485, radius=.087, step=pitch/13;
  function at(y,side){
    const a=y*Math.PI*2/pitch+2.76*side;
    return new T.Vector3(Math.cos(a)*radius,y,Math.sin(a)*radius);
  }
  function add(g,id){
    g.setAttribute('kind',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(id),1));
    parts.push(g);
  }
  for(let side=0;side<2;side++){
    const curve=new T.CatmullRomCurve3(Array.from({length:241},(_,i)=>at((i-120)/150,side)));
    add(new T.TubeGeometry(curve,440,.0033,10,false),side);
    function sphere(v,r,id){
      add(new T.SphereGeometry(r,12,8).translate(v.x,v.y,v.z),id);
    }
    function bond(a,b,r,id){
      const g=new T.CylinderGeometry(r,r,a.distanceTo(b),8);
      g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize()));
      const mid=a.clone().lerp(b,.5);
      add(g.translate(mid.x,mid.y,mid.z),id);
    }
    for(let n=-20;n<=20;n++){
      const y=n*step, v=at(y,side),opposite=at(y,1-side);
      const toward=opposite.clone().sub(v).normalize();
      const across=new T.Vector3(-toward.z,0,toward.x);
      const base=2+((side+((n+26)%13)*7+Math.floor(((n+26)%13)/4))%2);
      const sugar=v.clone().lerp(opposite,.115);
      sphere(v,.0088,side);
      sphere(sugar,.0076,4);
      bond(v,sugar,.0026,4);
      for(let k=1;k<=3;k++){
        const atom=at(y+step*k/4,side);
        sphere(atom,k===2?.0064:.0047,k===2?4:side);
        if(k===2){
          const o=atom.clone().multiply(new T.Vector3(1.135,1,1.135));
          bond(atom,o,.0019,side);sphere(o,.0041,4);
        }
      }
      const loop=[];
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        const q=v.clone().lerp(opposite,.267+.089*Math.cos(a));
        q.addScaledVector(across,.011*Math.sin(a));q.y+=.007*Math.sin(a);
        sphere(q,j%3?.004:.0054,j%3?base:4);
        loop.push(q);
      }
      for(let j=0;j<6;j++)bond(loop[j],loop[(j+1)%6],.0021,base);
      bond(sugar,loop[3],.0022,base);
      const tip=v.clone().lerp(opposite,.47);
      bond(loop[0],tip,.0025,base);
      sphere(tip,.0047,4);
      if(!side)bond(tip,v.clone().lerp(opposite,.53),.0015,4);
      for(let k=0;k<11;k++){
        const p=at(y+step*k/11,side);
        const f=1.24+.21*Math.sin(y*Math.PI*2/pitch+k*112.1)+.074*Math.cos(y*Math.PI*26/pitch+k);
        dust.push(p.x*f,p.y,p.z*f);
      }
    }
  }
  const geometry=T.mergeGeometries(parts);
  parts.forEach(g=>g.dispose());
  const params={...uniforms,strength:{value:1},mobile:{value:0}};
  const mesh=new T.Mesh(geometry,new T.ShaderMaterial({
    uniforms:params,
    vertexShader:`
      attribute float kind;
      varying vec3 N;
      varying float type,d;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        d=(mat3(modelMatrix)*position).z/length(modelMatrix[1].xyz);
        type=kind;
        N=normalMatrix*normal;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform float strength, mobile, scale, time;
      uniform vec2 view;
      varying vec3 N;
      varying float d,type;
      void main(){
        float y=gl_FragCoord.y/(scale*view.y);
        float depth=smoothstep(-.08,.08,d);
        vec3 n=normalize(N);
        float fresnel=pow(1.-abs(n.z),2.);
        float spec=pow(max(0.,dot(n,normalize(vec3(-.42,.62,.82)))),15.);
        float key=max(0.,dot(n,normalize(vec3(.8,.46,.25))));
        float glint=pow(.5+.5*cos(16.*y-time*1.6),8.);
        vec3 tint=type<.5?vec3(.06,.47,.94):type<1.5?vec3(.06,.79,.88):
          type<2.5?vec3(.41,.38,1.):type<3.5?vec3(.12,.72,1.):vec3(.62,.87,1.);
        float rim=pow(1.-abs(n.z),.85);
        vec3 reflection=reflect(vec3(0.,0.,-1.),n);
        float softbox=pow(max(0.,1.-abs(reflection.y-.55)),13.);
        float band=pow(max(0.,dot(reflection,normalize(vec3(.5,-.55,.6)))),22.);
        vec3 light=tint*(.27+.54*key+.36*rim+.18*glint);
        light+=vec3(.66,.94,1.)*(1.8*spec+.54*softbox+.95*band+.71*fresnel);
        light*=mix(.33,1.,depth);
        float fade=smoothstep(.0,.15,y)*(1.-smoothstep(.85,1.,y));
        fade*=mix(1.,.12+.45*smoothstep(.44,.75,y),mobile);
        gl_FragColor=vec4(mix(vec3(.027,.07,.175),light,fade*strength),1.);
      }`
  }));
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(dust,3));
  mesh.add(new T.Points(geo,new T.ShaderMaterial({
    uniforms:params,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float time,scale,mobile,strength;
      varying float light;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        light=(.56+.43*cos(36.*position.y+time))*(1.-mobile*.75)*strength;
        gl_PointSize=(2.+4.*light)*scale;
      }`,
    fragmentShader:`
      varying float light;
      void main(){
        float a=1.-smoothstep(.13,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(.43,.85,1.,a*light);
      }`
  })));
  return mesh;
};
