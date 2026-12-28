(() => {
  const destinations=[
    ['Irak','Iraq','Ирак',33.31,44.37],['Azerbaycan','Azerbaijan','Азербайджан',40.41,49.87],
    ['Libya','Libya','Ливия',32.89,13.19],['Kıbrıs','Cyprus','Кипр',35.18,33.38],
    ['Cezayir','Algeria','Алжир',36.75,3.06],['Suudi Arabistan','Saudi Arabia','Саудовская Аравия',24.71,46.68],
    ['Suriye','Syria','Сирия',33.51,36.28],['Gürcistan','Georgia','Грузия',41.72,44.79],
    ['Kazakistan','Kazakhstan','Казахстан',51.17,71.43],['Afganistan','Afghanistan','Афганистан',34.56,69.21],
    ['Katar','Qatar','Катар',25.29,51.53],['Nijerya','Nigeria','Нигерия',9.08,7.4],
    ['Güney Afrika Cumhuriyeti','South Africa','ЮАР',-25.75,28.19],['Kenya','Kenya','Кения',-1.29,36.82]
  ];
  const root=document.querySelector('#hakkimizda .spread');
  const observe=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){
      observe.unobserve(e.target);
      const start=performance.now();
      function count(now){
        const t=document.body.classList.contains('paused')?1:Math.min(1,(now-start)/1800);
        for(const b of e.target.querySelectorAll('[data-n]'))b.textContent=Math.round((1-(1-t)**3)*b.dataset.n);
        if(t<1)requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    }
  },{threshold:.25});
  const canvas=document.createElement('canvas');
  canvas.id='world';canvas.width=1000;canvas.height=1000;
  let selected=-1,redraw=()=>{},language=0;
  let pointAt=()=>{},select=()=>{};
  const ankara=[39.93,32.86];
  function distanceToPin(i){
    const rad=Math.PI/180,[lat,lon]=destinations[i].slice(3);
    const h=Math.sin((lat-ankara[0])*rad/2)**2+
      Math.cos(lat*rad)*Math.cos(ankara[0]*rad)*Math.sin((lon-ankara[1])*rad/2)**2;
    return Math.round(12742*Math.asin(Math.sqrt(h)));
  }
  const flags='iq az ly cy dz sa sy ge kz af qa ng za ke'.split(' ');
  function gallery(where,language){
    const entries=smsRecords.projects.filter(p=>p.image&&p.title&&p.summary);
    if(!entries.length)return;
    const section=document.createElement('section');section.className='site-projects';
    const title=document.createElement('h3');title.textContent=smsDesk.t('projects');
    section.append(title);
    for(const project of entries){
      const card=document.createElement('article'),img=new Image(),body=document.createElement('div');
      const h=document.createElement('h4'),text=document.createElement('p');
      h.textContent=smsLocale.pick(project.title,language);text.textContent=smsLocale.pick(project.summary,language);
      img.alt=h.textContent;img.loading='lazy';img.src=project.image;
      body.append(h,text);
      const product=items.findIndex(x=>x.id===project.product);
      if(product>=0){
        const link=document.createElement('a');link.href='urun/'+items[product].id+'.html?lang='+smsLocale.codes[language]+'#results';
        link.textContent=smsDesk.name(product)+' ↗';body.append(link);
      }
      card.dataset.country=project.country;card.append(img,body);section.append(card);
    }
    where.after(section);
  }
  function enquiry(kind,market){
    const {t,modal}=smsDesk;
    const {body,open}=modal(t(kind),'partner-sheet');
    const form=document.createElement('form');
    const fields=['country','firm','interest'];
    for(const k of fields){
      const label=document.createElement('label'),field=document.createElement('input');
      field.name=k;field.required=true;field.maxLength=120;
      if(k==='country')field.value=market;
      if(k==='firm')field.autocomplete='organization';
      label.textContent=t(k);label.append(field);form.append(label);
    }
    const send=document.createElement('button');send.className='sheet-primary';send.textContent=t('email')+' ↗';
    form.append(send);body.append(form);
    const draft=document.createElement('textarea');draft.readOnly=true;draft.hidden=true;draft.rows=6;
    draft.setAttribute('aria-label',t(kind));body.append(draft);
    form.onsubmit=e=>{
      e.preventDefault();
      const lines=fields.map(k=>t(k)+' — '+form.elements.namedItem(k).value.trim());
      const text=[t(kind),'',...lines].join('\n');
      draft.hidden=false;draft.value='info@smsmedikal.com.tr\n'+text;
      location.href='mailto:info@smsmedikal.com.tr?subject='+encodeURIComponent(t(kind))+'&body='+encodeURIComponent(text);
    };
    open();
  }
  window.smsAbout=function(l){
    language=l;
    const word=(...a)=>smsLocale.pick(a,l);
    const values=[
      ['Kaliteli Ürün','Quality products','Качественная продукция'],
      ['Yedek Parça','Spare parts','Запасные части'],
      ['7/24 Teknik Servis','24/7 service','Сервис 24/7'],
      ['Müşteri Memnuniyeti','Customer satisfaction','Забота о клиентах']
    ];
    const paths=['M3 5 12 2 21 5V12Q20 18 12 22Q4 18 3 12Z M8 11 11 14 17 8','M3 7 12 2 21 7V17L12 22 3 17Z M3 7 12 12 21 7 M12 12V22 M8 5 16 9','M3 14V11A9 9 0 0 1 21 11 V17Q21 21 13 21 M3 12H7V18H3Z M21 12H17V18H21Z','M12 21C-8 9 6 -2 12 7C18 -2 32 9 12 21Z'];
    const stats=[[25,'Yıl deneyim','Years of experience','Лет опыта'],[100,'Ürün satışı','Products sold','Продано изделий'],[destinations.length,'İhracat ülkesi','Export markets','Стран экспорта']];
    root.innerHTML='<div class="profile"><div><div class="eyebrow small">'+smsLocale.pick(copy.about,l)+'</div><h2>SMSMED<br>'+word('MEDİKAL','MEDICAL','МЕДИКАЛ')+'</h2><p>'+
      word('25 yılı aşan bilgi ve tecrübemizi siz değerli müşterilerimizle paylaşmanın heyecanını duyuyoruz. Kurulduğumuz günden bu yana ameliyat masaları, anestezi cihazları ve buhar otoklavları üretiyoruz. Satış ve satış sonrası hizmetlerimiz için Türkiye’nin her yerinde servis ağımız var.',copy.company[1],copy.company[2])+
      '</p></div><div class="aims"><h3>'+word('Vizyonumuz','Our vision','Наше видение')+'</h3><p>'+
      word('Türkiye’de satışı yapılan ve yerli üretimi bulunan tıbbi cihazları imal ederek dünyanın her yerine ihraç edebilen bir firma olmak.','To manufacture medical equipment produced and sold in Türkiye and export it worldwide.','Выпускать медицинскую технику, которую производят и продают в Турции, и экспортировать её по всему миру.')+
      '</p><h3>'+word('Misyonumuz','Our mission','Наша миссия')+'</h3><p>'+
      word('Sağlık sektöründe ve medikal sanayide yerli üretimi artırarak ülke ekonomisine katkıda bulunmak, dışa bağımlılığı azaltmak, gelişmeye ve yeniliklere açık şirket yapımızla hep daha iyiye ulaşmak ve en yüksek müşteri memnuniyetini sağlamak.','We increase domestic production to strengthen the Turkish economy and reduce dependence on imports. We embrace innovation and constantly improve our service to meet our customers’ needs.','Мы развиваем местное производство, укрепляем экономику Турции и снижаем зависимость от импорта. Внедряем новые решения и совершенствуем сервис для клиентов.')+
      '</p></div></div><div class="values">'+values.map((v,i)=>'<div><svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+smsLocale.pick(v,l)+'</div>').join('')+
      '</div><div class="principles"><h3>'+word('Kalite, zamanında teslim ve uygun fiyat.','Quality, on-time delivery and fair pricing.','Качество, поставки в срок и доступные цены.')+'</h3><p>'+
      word('Bunlar firmamızın değişmez ilkeleri. Üretimde başarının ve sürekliliğin temelinde dürüst hizmet ve kalite olduğuna inanıyoruz. Yakın ilginiz ve desteğiniz için teşekkür ediyor, bugün ve gelecekte hizmetinizde olmayı sürdürüyoruz.','These are our enduring principles. Honest service and quality sustain our work. Thank you for your trust and support, today and in the years to come.','Это наши неизменные принципы. Честность и качество служат основой нашей работы. Благодарим вас за доверие и поддержку. Мы с вами сегодня и в будущем.')+
      '</p></div><div class="exports"><div class="planet"><span>Ankara</span></div><div class="markets"><div class="eyebrow small">'+word('İhracat ağımız','Export network','География экспорта')+'</div><h3>'+word('Ankara’dan dünyaya','From Ankara to the world','Из Анкары в мир')+'</h3><div class="metrics">'+stats.map(([n,...names],i)=>'<div><strong><b data-n="'+n+'">0</b>'+(i===2?'':'+')+'</strong>'+smsLocale.pick(names,l)+'</div>').join('')+
      '</div><p>'+word('Türkiye’de ürettiğimiz cihazları bugüne kadar şu ülkelere ihraç ettik.','Our equipment made in Türkiye has reached these markets.','Мы экспортировали оборудование из Турции в следующие страны.')+
      '</p><div class="places">'+destinations.map(row=>'<button>'+smsLocale.pick(row,l)+'</button>').join('')+'</div><a class="action" href="#ameliyat-masalari">'+smsLocale.pick(copy.discover,l)+' <svg class="icon"><use href="#arrow"/></svg></a></div></div>';
    root.querySelector('.planet').prepend(canvas);
    gallery(root.querySelector('.exports'),l);
    observe.disconnect();observe.observe(root.querySelector('.metrics'));
    const buttons=root.querySelectorAll('.places button');
    function choose(i){
      selected=i;
      const projects=[...root.querySelectorAll('.site-projects article')];
      const filter=projects.some(el=>el.dataset.country===flags[i]);
      for(const el of projects)el.hidden=filter&&el.dataset.country!==flags[i];
      const info=root.querySelector('.route-info');
      info.hidden=i<0;
      if(i>=0){
        const icon=new Image(26,20);icon.alt='';icon.src='assets/flags/'+flags[i]+'.svg';
        const country=smsLocale.pick(destinations[i],l);
        const detail=document.createElement('span');
        const distance=distanceToPin(i).toLocaleString(smsLocale.codes[l]);
        detail.textContent=smsDesk.t('distance')+' ≈ '+distance+' km';
        info.replaceChildren(icon,' '+smsDesk.t('market')+' · Ankara → '+country,detail);
      }
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));redraw();
    }
    select=choose;
    canvas.tabIndex=0;
    canvas.setAttribute('aria-label',smsText('route')+' · '+smsLocale.pick(['Sürükleyerek döndür','Drag to rotate','Проведите для вращения']));
    root.querySelector('.places').insertAdjacentHTML('beforebegin','<p class="route-info" aria-live="polite" hidden></p>');
    const links=document.createElement('div');links.className='reach-market';
    for(const kind of ['distributor','partner']){
      const b=document.createElement('button');b.type='button';b.textContent=smsDesk.t(kind)+' ↗';
      b.onclick=()=>enquiry(kind,selected<0?'':smsLocale.pick(destinations[selected],l));
      links.append(b);
    }
    root.querySelector('.places').after(links);
    buttons.forEach((b,i)=>{
      b.onclick=()=>{if(selected===i)choose(-1);else{choose(i);pointAt(i)}};
    });

    choose(-1);
  };

  // Equirectangular land mask from Natural Earth. The same spherical
  // coordinate system drives the map, route endpoints and moving arrows.
  function globe(){
    const T=window.THREE;
    if(!T||!window.smsLand||!canvas.getContext('webgl2',{alpha:true,antialias:true})){canvas.parentElement.hidden=true;return}
    const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
    const scene=new T.Scene(),world=new T.Group(),camera=new T.OrthographicCamera(-1.14,1.14,1.14,-1.14,.1,12);
    camera.position.z=4;scene.add(world);
    const mask=document.createElement('canvas');mask.width=2048;mask.height=1024;
    const ctx=mask.getContext('2d');ctx.fillStyle='#fff';ctx.beginPath();
    smsLand.forEach(path=>{
      path.forEach(([lng,lat],i)=>ctx[i?'lineTo':'moveTo']((lng+180)*2048/360,(90-lat)*1024/180));
      ctx.closePath();
    });
    ctx.fill('evenodd');
    const texture=new T.Texture(mask);texture.needsUpdate=true;
    const mat=new T.ShaderMaterial({
      uniforms:{map:{value:texture}},
      vertexShader:`varying vec2 st;varying vec3 N;
        void main(){st=uv;N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 st;varying vec3 N;uniform sampler2D map;
      void main(){
        vec3 n=normalize(N);
        float land=texture2D(map,st).a;
        vec2 a=fract(st*vec2(256.,128.))-.5;
        float dots=1.-smoothstep(.18,.38,length(a));
        vec2 grid=abs(fract(st*vec2(24.,12.)+.5)-.5);
        float lines=1.-smoothstep(.0,.014,min(grid.x,grid.y));
        float key=clamp(dot(n,normalize(vec3(-.46,.7,.58))),0.,1.);
        vec3 c=vec3(.016,.082,.206)+vec3(.03,.12,.28)*key;
        c+=land*(vec3(.03,.22,.42)+dots*vec3(.15,.39,.32))*(.52+.48*key);
        c+=vec3(.04,.17,.26)*lines;
        c+=vec3(.16,.61,1.)*pow(1.-abs(n.z),3.);
        gl_FragColor=vec4(c,1.);
      }`
    });
    world.add(new T.Mesh(new T.SphereGeometry(1,110,84),mat));
    const rad=Math.PI/180;
    function at(lat,lon){
      lat*=rad;lon*=rad;
      return new T.Vector3(Math.cos(lat)*Math.cos(lon),Math.sin(lat),-Math.cos(lat)*Math.sin(lon));
    }
    function mesh(g,color){
      const m=new T.Mesh(g,new T.MeshBasicMaterial({color}));world.add(m);return m;
    }
    const origin=at(...ankara),pin=mesh(new T.SphereGeometry(.023,18,12),0xffc274);
    pin.position.copy(origin).multiplyScalar(1.02);
    const routes=destinations.map(([,,,lat,lon])=>{
      const end=at(lat,lon),distance=origin.distanceTo(end);
      const curve=new T.CatmullRomCurve3(Array.from({length:41},(_,k)=>{
        const u=k/40;
        return origin.clone().lerp(end,u).normalize().multiplyScalar(1.009+Math.sin(u*Math.PI)*(.044+.146*distance));
      }));
      const line=mesh(new T.TubeGeometry(curve,48,.0027,6,false),0x8be6ff);
      const dot=mesh(new T.SphereGeometry(.012,12,8),0xe4fcff);dot.position.copy(end).multiplyScalar(1.009);
      const arrow=mesh(new T.CylinderGeometry(0,.012,.032,12),0xffffff);
      return {curve,line,dot,arrow};
    });
    // Small urban light clusters, seeded around the marked destinations.
    let seed=29;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    const lights=new T.InstancedMesh(new T.SphereGeometry(.0025,5,4),new T.MeshBasicMaterial({color:0xffcb7a}),336);
    const city=new T.Group();
    destinations.forEach(([,,,lat,lon],i)=>{
      for(let j=0;j<24;j++){
        const r=rand()**2*2.7,a=rand()*6.283;
        city.position.copy(at(lat+r*Math.cos(a),lon+r*Math.sin(a))).multiplyScalar(1.004);
        city.scale.setScalar(rand()+.52);city.updateMatrix();lights.setMatrixAt(i*24+j,city.matrix);
      }
    });world.add(lights);
    const atmosphere=new T.Mesh(new T.PlaneGeometry(2.26,2.26),new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;void main(){float d=2.26*length(v-.5);gl_FragColor=vec4(.14,.62,1.,.49*smoothstep(.98,1.,d)*exp(-32.*max(d-1.,0.)));}'
    }));scene.add(atmosphere);
    let spin=-2.19,pitch=.29,drag=null,target=null;
    const manual=()=>{target=null;redraw()};
    canvas.onpointerdown=e=>{if(!e.isPrimary)return;drag={x:e.clientX,y:e.clientY,spin,pitch};canvas.setPointerCapture(e.pointerId)};
    canvas.onpointermove=e=>{
      if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>5)drag.moved=true;
      spin=drag.spin+dx*5/canvas.clientWidth;pitch=Math.max(-1.38,Math.min(1.38,drag.pitch+dy*4/canvas.clientHeight));manual();
    };
    canvas.onlostpointercapture=()=>drag=null;
    canvas.onpointerup=e=>{
      if(!drag||drag.moved)return;
      const rect=canvas.getBoundingClientRect();
      let min=.15,index=-1;
      routes.forEach(({dot},j)=>{
        const pos=dot.position.clone().applyMatrix4(world.matrixWorld);
        const d=Math.hypot(pos.x-2.28*((e.clientX-rect.left)/rect.width-.5),pos.y+2.28*((e.clientY-rect.top)/rect.height-.5));
        if(pos.z>0&&d<min){min=d;index=j}
      });
      select(index);if(index>=0)pointAt(index);
    };
    canvas.onkeydown=e=>{
      if(!e.key.startsWith('Arrow'))return;e.preventDefault();
      spin+=.14*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));
      pitch=Math.max(-1.38,Math.min(1.38,pitch+.14*((e.key==='ArrowDown')-(e.key==='ArrowUp'))));manual();
    };
    pointAt=i=>{
      let yaw=-Math.PI/2-destinations[i][4]*rad;
      const diff=yaw-spin;target={spin:spin+Math.atan2(Math.sin(diff),Math.cos(diff)),pitch:destinations[i][3]*rad};redraw();
    };
    const up=new T.Vector3(0,1,0);
    let frame=0,visible=false,elapsed=0,last=0;
    function draw(now){
      frame=0;if(!visible)return;
      const paused=document.body.classList.contains('paused')||!!document.querySelector('dialog[open]');
      if(!paused)elapsed+=Math.min(.05,(now-last)/1000);last=now;
      if(target){
        const k=paused?1:.095;spin+=(target.spin-spin)*k;pitch+=(target.pitch-pitch)*k;
      }
      world.rotation.set(pitch,spin+(drag||target?0:.12*Math.sin(elapsed*.26)),0);
      atmosphere.position.z=1.05;
      routes.forEach(({curve,line,dot,arrow},i)=>{
        const active=i===selected,u=paused?.87:(elapsed*.36+i*.213)%1;
        arrow.position.copy(curve.getPoint(u));
        arrow.quaternion.setFromUnitVectors(up,curve.getTangent(u));
        arrow.scale.setScalar(active?1.85:1);
        arrow.visible=selected===-1||active;
        dot.scale.setScalar(active?1.7:1);
        line.material.color.set(active?0xffc274:selected===-1?0xacefff:0x3585af);
        dot.material.color.set(active?0xffc274:0xf2fdff);
        arrow.material.color.set(active?0xffcf87:0xffffff);
      });
      renderer.render(scene,camera);
      const point=pin.position.clone().applyMatrix4(world.matrixWorld);
      const tag=root.querySelector('.planet span');
      tag.hidden=point.z<0;tag.style.left=Math.max(20,Math.min(80,50+point.x*100/2.28))+'%';tag.style.top=(50-point.y*100/2.28)+'%';
      tag.textContent='Ankara'+(selected>=0?' → '+smsLocale.pick(destinations[selected],language):'');
      if(!paused)redraw();
    }
    redraw=()=>{if(!frame&&visible)frame=requestAnimationFrame(draw)};
    addEventListener('pageshow',()=>{cancelAnimationFrame(frame);frame=0;redraw()});
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;redraw()}).observe(canvas);
    addEventListener('motionchange',redraw);
  }
  document.addEventListener('DOMContentLoaded',globe);
})();
