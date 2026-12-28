(() => {
  const $=q=>document.querySelector(q);
  const slug=new URLSearchParams(location.search).get('grup');
  const single=items.findIndex(x=>x.id===document.body.dataset.product);
  const group=single>=0?Math.min(5,items[single].section):groups.findIndex(g=>g.slug===slug);
  const lang=smsLocale.initPage();
  let paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const t=a=>smsLocale.pick(a,lang),label=k=>t(copy[k]);
  const first=single>=0?single:group<0?0:items.findIndex(item=>item.id===groups[group].photo);
  const title=single>=0?t(items[single].name):group<0?label('catalog'):t(groups[group].name);
  const film=$('#product-film');
  const shot=groups[group]?.slug||'katalog';
  const filmPath='assets/films/'+shot;
  film.dataset.shot=shot;
  film.poster=filmPath+'.jpg';
  film.muted=true;
  film.src=filmPath+'.mp4';
  let filmVisible=false;
  function updateFilm(){
    if(paused||!filmVisible||document.hidden||document.querySelector('dialog[open]'))film.pause();
    else film.play().catch(error=>{
      if(error.name==='NotAllowedError'){paused=true;playback()}
    });
  }
  new IntersectionObserver(([entry])=>{
    filmVisible=entry.isIntersecting;
    updateFilm();
  }).observe(film);
  document.addEventListener('visibilitychange',updateFilm);
  addEventListener('pageshow',updateFilm);
  document.title=title+' | SMSMED';
  $('#family').textContent='SMSMED  /  '+label('products');
  $('h1').textContent=title;
  $('#caption').textContent=t(items[first].name);
  $('#next').textContent=label('view');
  if(single>=0){
    $('#liste').hidden=true;
    $('#next').href=location.pathname+location.search+'#results';
    document.querySelector('footer a').href=location.pathname+location.search+'#top';
    document.querySelector('meta[name=description]').content=title+' · '+t(groups[group].description);
  }
  $('#brand').href='index.html#anasayfa';
  $('#back').href='index.html#'+(groups[group]?.slug||'anasayfa');
  $('#back').textContent='← '+t(['Ana sayfa','Home','Главная']);
  const select=$('#liste select'),search=$('#liste input');
  search.placeholder=label('search');
  search.setAttribute('aria-label',search.placeholder);
  select.setAttribute('aria-label',label('category'));
  [label('catalog'),...groups.map(g=>t(g.name)),...sections.slice(5).map(t)].forEach((s,i)=>select.add(new Option(s,i-1)));
  select.value=group;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const T=window.THREE;
  const surface=document.createElement('canvas');
  const gl=surface.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  const renderer=gl&&T?new T.WebGLRenderer({canvas:surface,context:gl,alpha:true,antialias:true}):null;
  let draw=renderer&&smsStudio(renderer);
  const views=new Map(),active=new Set(),cache=new Map();
  let dirty=true,frame,last=0,time=0;
  function refresh(){dirty=true;if(!frame)frame=requestAnimationFrame(render)}
  function playback(){
    document.body.classList.toggle('paused',paused);
    $('#play').textContent=paused?'▷':'Ⅱ';
    $('#play').title=label(paused?'play':'pause');
    $('#play').setAttribute('aria-label',$('#play').title);
    updateFilm();
    refresh();
  }
  $('#play').onclick=()=>{paused=!paused;playback()};
  function get(i){
    if(!cache.has(i)){
      if(cache.size>=Math.max(active.size,smsBudget.small?3:6)){
        const [key,obj]=cache.entries().next().value;
        smsReleaseModel(obj);
        cache.delete(key);
      }
      cache.set(i,smsInstrument(i));
    }
    const obj=cache.get(i);
    cache.delete(i);cache.set(i,obj);
    return obj;
  }
  const layoutObserver=new ResizeObserver(entries=>{
    if(entries.some(({target})=>active.has(target)))refresh();
  });
  let eviction;
  function trimCache(){
    if(document.body.classList.contains('tour-open'))return;
    const keep=new Set([...active].map(el=>views.get(el)?.i));
    for(const [id,obj] of cache){
      if(!keep.has(id)){smsReleaseModel(obj);cache.delete(id)}
    }
  }
  const showcase=smsShowcase({surface,renderer,get,draw:(...p)=>draw(...p),refresh});
  const observer=new IntersectionObserver(changes=>{
    for(const entry of changes){
      const el=entry.target;
      if(entry.isIntersecting&&views.has(el)){active.add(el);el.classList.add('visible')}
      else {
        active.delete(el);el.classList.remove('visible');
        const canvas=views.get(el)?.canvas;
        if(canvas&&canvas.width>1)canvas.width=canvas.height=1;
      }
    }
    clearTimeout(eviction);eviction=setTimeout(trimCache,smsBudget.small?1100:4500);
    refresh();
  });
  const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
  function attach(el,i,labels=[],hero=false,shared=null){
    const item=items[i],tools=el.nextElementSibling;
    el.innerHTML='<img alt="'+t(item.name)+'" loading="lazy" src="'+item.image+'">';
    if(!renderer){if(!hero)tools.hidden=true;return}
    const photo=el.firstChild;
    photo.hidden=true;
    el.insertAdjacentHTML('beforeend','<canvas></canvas><svg aria-hidden="true"><defs><marker id="arrow'+(hero?'hero':i)+'" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path fill="#8de7ff" d="M0 0 8 4 0 8 2 4Z"/></marker></defs>'+labels.map(()=>'<polyline pathLength="1" marker-end="url(#arrow'+i+')"/><circle r="4"/>').join('')+'</svg>'+labels.map(s=>'<button type="button" class="tag">'+s+'</button>').join(''));
    const canvas=el.querySelector('canvas');
    const v={i,hero,canvas,ctx:canvas.getContext('2d'),photo,yaw:0,pitch:0,zoom:1,hold:!hero,spin:false,tags:[...el.querySelectorAll('.tag')],lines:el.querySelectorAll('polyline'),dots:el.querySelectorAll('circle')};
    if(shared){
      v.shared=shared;
      for(const k of Object.keys(shared))Object.defineProperty(v,k,{get:()=>shared[k],set:x=>{shared[k]=x}});
    }else if(!hero){v.demo=smsControls(el.parentElement,i,refresh)}
    v.detail=-1;v.mix=0;v.centre=new T.Vector3();
    const detail=j=>{
      v.detail=j;v.lastDraw=performance.now();
      if(j>=0){
        v.spin=false;v.hold=true;v.zoom=1;updateButton();
        // Keep the inspected detail and its reset buttons in view on short screens.
        const rect=el.getBoundingClientRect(),bar=$('#liste').offsetHeight;
        const bottom=tools.getBoundingClientRect().bottom,free=innerHeight-bar;
        if(rect.top<bar||bottom>innerHeight){
          const dy=rect.top-bar-Math.max(8,(free-(bottom-rect.top))*.5);
          window.scrollBy({top:dy,behavior:reduce.matches||paused?'instant':'smooth'});
        }
      }
      v.tags.forEach((b,n)=>b.setAttribute('aria-pressed',n===j));
      refresh();
    };
    v.tags.forEach((b,j)=>{
      b.title=smsDesk.t('closeUp')+' · '+b.textContent;
      b.setAttribute('aria-pressed','false');
      b.onclick=e=>{e.stopPropagation();detail(v.detail===j?-1:j)};
    });
    if(v.tags.length>=3)el.classList.add('annotated');
    views.set(el,v);observer.observe(el);layoutObserver.observe(el);
    el.tabIndex=0;
    el.setAttribute('aria-label',t(item.name)+' · '+t(['Sürükleyerek döndür','Drag to rotate','Проведите для вращения']));
    let start,moved=false;
    const play=()=>{if(v.detail>=0)detail(-1);v.spin=!v.spin;v.hold=!v.spin;if(paused&&v.spin){paused=false;playback()}if(!hero)updateButton();refresh()};
    el.onpointerup=e=>{if(!start||moved||!el.hasPointerCapture(e.pointerId))return;
      if(i===0&&v.remote&&v.demo?.mode==='normal'){
        const rect=el.getBoundingClientRect();
        if(Math.hypot(e.clientX-rect.left-v.remote.x,e.clientY-rect.top-v.remote.y)<19){smsTheatre.open(i,'remote');return}
      }
      play()};
    el.addEventListener('wheel',e=>{
      // Only zoom intentionally, so a regular wheel always scrolls the catalogue.
      if(!e.shiftKey||!photo.hidden||hero)return;
      e.preventDefault();zoom(Math.exp(-.0015*(e.deltaY||e.deltaX)));
    },{passive:false});
    el.onpointerdown=e=>{
      if(e.target.closest('.tag')||!photo.hidden||e.button!==0||!e.isPrimary)return;
      el.setPointerCapture(e.pointerId);
      moved=false;
      start={x:e.clientX,y:e.clientY,pose:{yaw:v.yaw,pitch:v.pitch,hold:v.hold,spin:v.spin}};
      v.hold=true;refresh();
    };
    el.onpointercancel=e=>{
      if(e.pointerType!=='touch'||!start||!e.isPrimary)return;
      // Native vertical scrolling cancels the drag. Preserve any ongoing rotation.
      Object.assign(v,start.pose);
      start=null;if(!hero)updateButton();refresh();
    };
    el.onlostpointercapture=()=>start=null;
    el.onpointermove=e=>{
      if(!start||!el.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      if(e.pointerType==='touch'&&!moved&&Math.abs(dy)>Math.abs(dx))return;
      if(!moved&&Math.hypot(dx,dy)<4)return;
      moved=true;v.spin=false;if(!hero)updateButton();
      v.yaw=start.pose.yaw+dx*Math.PI*2/el.clientWidth;
      v.pitch=start.pose.pitch+dy*.009;
      refresh();
    };
    const zoom=m=>{v.zoom=limit(v.zoom*m,.65,3);refresh()};
    const reset=()=>{detail(-1);v.demo?.reset();Object.assign(v,{yaw:0,pitch:0,hold:true,spin:false,zoom:1});if(!hero)updateButton();refresh()};
    el.ondblclick=e=>{if(!e.target.closest('.tag'))reset()};
    el.onkeydown=e=>{
      if(!photo.hidden||e.target!==el)return;
      if(e.key==='Escape'&&v.detail>=0){detail(-1);return}
      if(e.key==='Enter'||e.key===' ')play();
      else if(e.key==='Home'||e.key==='0')reset();
      else if(e.key==='+'||e.key==='=')zoom(1.2);
      else if(e.key==='-')zoom(1/1.2);
      else if(e.key.startsWith('Arrow')){
        v.hold=true;v.yaw+=.21*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));v.pitch+=.21*((e.key==='ArrowDown')-(e.key==='ArrowUp'));
      }else return;
      e.preventDefault();refresh();
    };
    if(!hero&&!shared&&i<13)smsTheatre.links(el.parentElement,i);
    if(hero)return;
    const [minus,plus,home,flip]=tools.children;

    [t(['Uzaklaştır','Zoom out','Уменьшить']),t(['Yakınlaştır','Zoom in','Увеличить']),t(['Sıfırla','Reset','Сбросить'])].forEach((s,j)=>{
      tools.children[j].title=s;tools.children[j].setAttribute('aria-label',s);
    });
    minus.onclick=()=>zoom(.8);plus.onclick=()=>zoom(1.25);home.onclick=reset;
    function updateButton(){
      flip.setAttribute('aria-pressed',String(v.spin));
      flip.textContent=v.spin?t(['Durdur','Stop','Стоп']):t(['360° Döndür','Rotate 360°','Вращать']);
    }
    updateButton();flip.onclick=play;
  }
  function render(now){
    frame=0;
    if(document.hidden||gl?.isContextLost()||document.querySelector('#theatre[open],.sms-sheet[open],.product-tour[open]'))return;
    if(!paused)smsBudget.sample(now-last);
    const dt=Math.min(.055,(now-last)*.001);if(!paused)time+=dt;
    last=now;
    let moving=false;
    for(const el of active){
      const v=views.get(el);
      if(!v?.photo.hidden)continue;
      const {hero,canvas,ctx}=v;
      if(comparison.open&&!v.shared)continue;
      const running=v.demo?.tick(dt,paused,now);
      if(v.detail>=0&&v.demo?.mode!=='normal'){
        v.detail=-1;v.tags.forEach(b=>b.setAttribute('aria-pressed','false'));
      }
      if(!dirty&&!v.wasAnimating&&!running&&(v.hold||paused)&&v.mix===0&&v.detail<0)continue;
      const model=get(v.i),{diameter,elevation,w,h}=model.userData;
      const step=paused||reduce.matches?1:1-Math.exp(-Math.min(.22,Math.max(dt,(now-(v.lastDraw||now))*.001))*9);
      v.lastDraw=now;
      const dest=v.detail>=0?model.userData.callouts[v.detail].pin:null;
      const end=dest?1:0;
      v.mix+=(end-v.mix)*step;
      if(dest)v.centre.lerp(dest,step);
      const tracking=Math.abs(v.mix-end)>.001||(dest&&v.centre.distanceToSquared(dest)>.000001);
      if(!tracking){v.mix=end;if(dest)v.centre.copy(dest)}
      const animated=running||tracking;
      if(animated||(!v.hold&&!paused))moving=true;
      else if(!dirty&&!v.wasAnimating)continue;
      v.wasAnimating=animated;
      const W=el.clientWidth,H=el.clientHeight;
      if(!W||!H)continue;
      const ratio=Math.min(smsBudget.ratio,devicePixelRatio*1.75,Math.sqrt(2800000/(W*H)));
      const X=Math.round(W*ratio),Y=Math.round(H*ratio);
      if(canvas.width!==X||canvas.height!==Y){
        canvas.width=X;canvas.height=Y;
        // Draw once more after the first composited frame, even for a still model.
        v.wasAnimating=moving=true;
      }
      if(surface.width!==X||surface.height!==Y)renderer.setSize(X,Y,false);
      if(!v.hold&&!paused){
        if(v.spin){if(!v.shared||v.shared.last!==now)v.yaw+=dt*.67;if(v.shared)v.shared.last=now}
        else v.yaw=hero?time*.285-.57*Math.exp(-time*1.3)+.15*Math.sin(time*.64):.225*Math.sin(time*.58);
        if(!v.spin)v.pitch=hero?.155*Math.sin(time*.44):.045*Math.sin(time*.4);
      }
      const dolly=hero&&!v.hold?1+.045*Math.sin(time*.74)+(paused?0:.095*Math.exp(-time*1.23)):1;
      model.userData.demo=v.demo;model.userData.explode=v.demo?.amount||0;
      model.userData.differences=v.shared?.diff?v.mismatches:null;
      model.userData.tone=v.tone;
      model.userData.spot=dest?model.userData.callouts[v.detail].key:null;
      model.userData.focusLight=v.mix;
      model.userData.sweep=hero?.33+.25*Math.cos(time*.84):v.mix*.46;
      model.userData.inspectionMix=v.mix;model.userData.inspectionPoint=v.centre;
      const camera=draw(model,W,H,(1-([0,1,2,3,5,10,12].includes(v.i)?.45:.37)*model.userData.explode)*Math.min(W*.9/Math.max(w,diameter*.85),H*(hero?.87:.69)/Math.max(h,diameter*.67))*v.zoom*dolly*(1+v.mix*1.18),v.yaw+v.mix*.075,elevation+v.pitch);
      ctx.clearRect(0,0,X,Y);ctx.drawImage(surface,0,0);
      const pins=v.tags.map((tag,j)=>{
        const {pin,target}=model.userData.callouts[j];
        const q=pin.clone().applyMatrix4(target.matrix);
        q.project(camera);
        const x=W/2*(1+q.x),y=H/2*(1-q.y);
        if(v.i===0&&j===1)v.remote={x,y};
        return {tag,j,x,y};
      });
      if(pins.length>2){
        // Assign each half of the projected model to the closest pair of label corners.
        const ordered=pins.slice().sort((a,b)=>a.x-b.x);
        for(const [side,items] of [ordered.slice(0,2),ordered.slice(2)].entries()){
          items.sort((a,b)=>a.y-b.y).forEach(({tag},row)=>{
            const slot=side+row*2;
            if(tag.dataset.slot!==String(slot))tag.dataset.slot=slot;
          });
        }
      }
      for(const {tag,j,x,y} of pins){
        const a=tag.offsetLeft+tag.offsetWidth*.5,b=tag.offsetTop+(tag.offsetTop<H/2?tag.offsetHeight:0);
        const hide=(v.detail>=0&&j!==v.detail)||v.demo?.mode!=='normal'||v.demo?.amount>.01||x<5||y<5||x>W-5||y>H-5;
        for(const node of [tag,v.lines[j],v.dots[j]])node.style.visibility=hide?'hidden':'';
        const bend=b+(y-b)*.46;
        const len=Math.max(1,Math.hypot(x-a,y-bend));
        v.lines[j].setAttribute('points',[a,b,a,bend,x-7*(x-a)/len,y-7*(y-bend)/len].join(' '));
        v.dots[j].setAttribute('cx',x);v.dots[j].setAttribute('cy',y);
      }
    }
    dirty=false;
    if(moving)frame=requestAnimationFrame(render);
  }
  function clean(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').replace(/[^\p{L}0-9]/gu,'')}
  const urlFor=i=>'urun/'+items[i].id+'.html';
  const comparison=document.createElement('dialog');
  comparison.id='compare';
  comparison.innerHTML='<div class="compare-head"><strong>'+smsText('compare')+'</strong><button type="button" aria-label="'+label('close')+'">×</button></div><div class="compare-grid"></div><div class="sync"></div><table></table>';
  document.body.append(comparison);
  const grid=comparison.querySelector('.compare-grid');
  comparison.querySelector('button').onclick=()=>comparison.close();
  function clearCompare(){
    for(const stage of grid.querySelectorAll('.stage')){
      observer.unobserve(stage);layoutObserver.unobserve(stage);views.delete(stage);active.delete(stage);
    }
    grid.replaceChildren();
  }
  comparison.onclose=()=>{clearCompare();updateFilm();refresh()};
  // Compare the geometry we actually draw, independent of camera pose and
  // display scaling. These highlights do not imply clinical compatibility.
  function signatures(model){
    const out=new Map(),scale=model.userData.scale;
    for(const m of model.children){
      if(!m.isMesh||!m.userData.piece)continue;
      const key=m.userData.piece,g=m.geometry;
      const box=g.boundingBox,size=box.getSize(new THREE.Vector3()).divideScalar(scale);
      const signature=[g.attributes.position.count,m.material.color.getHex(),...size.toArray().map(Math.round)];
      out.set(key,(out.get(key)||'')+'|'+signature.join('/'));
    }
    return out;
  }
  function compare(a,b){
    clearCompare();
    if(!comparison.open)comparison.showModal();
    const ids=[a,b],pose={yaw:0,pitch:0,zoom:1,hold:true,spin:false};
    ids.forEach((id,j)=>{
      const side=document.createElement('div');
      side.innerHTML='<select></select><div class="stage"></div><div hidden><button></button><button></button><button></button><button></button></div>';
      const menu=side.firstChild;
      menu.setAttribute('aria-label',smsText('compare')+' '+(j+1));
      items.forEach((item,k)=>{if(k!==ids[1-j])menu.add(new Option(t(item.name),k))});
      menu.value=id;
      menu.onchange=()=>j?compare(a,+menu.value):compare(+menu.value,b);
      grid.append(side);
      attach(side.querySelector('.stage'),id,[],false,pose);
    });
    updateFilm();
    const controls=comparison.querySelector('.sync');
    controls.innerHTML=renderer?'<span>'+smsText('linked')+'</span><button>−</button><button>+</button><button>↺</button>':'';
    controls.querySelectorAll('button').forEach((el,j)=>{
      el.setAttribute('aria-label',t([['Uzaklaştır','Zoom out','Уменьшить'],['Yakınlaştır','Zoom in','Увеличить'],['Sıfırla','Reset','Сбросить']][j]));
      el.onclick=()=>{if(j===2)Object.assign(pose,{yaw:0,pitch:0,zoom:1,hold:true,spin:false});else pose.zoom=limit(pose.zoom*(j?1.25:.8),.65,3);refresh()};
    });
    if(renderer){
      const sides=[...grid.querySelectorAll('.stage')].map(s=>views.get(s));
      const mode={mode:'normal',time:0,axis:'all',power:.84,amount:0,tick(dt,stop,now){
        if(this.last!==now){
          this.last=now;
          if(this.mode==='run')this.time=stop||reduce.matches?2:this.time+dt;
          const to=Number(this.mode==='parts');
          this.amount+=stop||reduce.matches?to-this.amount:(to-this.amount)*(1-Math.exp(-dt*7));
          if(Math.abs(this.amount-to)<.002)this.amount=to;
        }
        return this.amount!==Number(this.mode==='parts')||this.mode==='run'&&!stop&&!reduce.matches;
      }};
      sides.forEach((v,j)=>{v.demo=mode;v.tone=j?0xffad56:0x40daff});
      const keys=['normal','parts',...(ids.every(i=>i<14)?['run']:[])];
      const bar=document.createElement('div');bar.className='compare-actions lab';
      const row=document.createElement('div');row.className='lab-modes';bar.append(row);
      const options=keys.map(k=>{
        const btn=document.createElement('button');btn.textContent=smsText(k);
        btn.setAttribute('aria-pressed',k==='normal');
        btn.onclick=()=>{
          mode.mode=k;mode.time=0;
          options.forEach(el=>el.setAttribute('aria-pressed',el===btn));refresh();
        };
        row.append(btn);return btn;
      });
      const diff=document.createElement('button');diff.textContent=smsDesk.t('diff');diff.setAttribute('aria-pressed','false');
      diff.onclick=()=>{
        pose.diff=!pose.diff;
        if(pose.diff&&!sides[0].mismatches){
          const geometry=ids.map(id=>signatures(get(id)));
          sides.forEach((v,j)=>{
            const keys=get(v.i).userData.callouts.map(c=>c.key);
            v.mismatches=new Set(keys.filter(k=>geometry[j].has(k)&&geometry[1-j].get(k)!==geometry[j].get(k)));
            const caption=document.createElement('small');
            caption.className='compare-parts';
            caption.textContent=smsOverview(v.i,lang).filter((_,n)=>v.mismatches.has(keys[n])).join(' · ')||'—';
            grid.children[j].append(caption);
          });
        }
        diff.setAttribute('aria-pressed',pose.diff);grid.classList.toggle('diff',pose.diff);refresh();
      };
      grid.classList.remove('diff');row.append(diff);
      const note=document.createElement('small');note.textContent=smsText('demo');bar.append(note);
      controls.append(bar);
    }
    const data=ids.map(i=>new Map(smsSpecs(i,lang).rows));
    const table=comparison.querySelector('table');
    table.replaceChildren();
    const row=(x,y,z,head=false)=>{
      const tr=table.insertRow();
      [x,y,z].forEach((text,j)=>{
        const cell=document.createElement(!j||head?'th':'td');cell.textContent=text||'—';tr.append(cell);
      });
      tr.classList.toggle('different',!head&&y!==z);
    };
    row(t(['Teknik bilgiler','Specifications','Характеристики']),t(items[a].name),t(items[b].name),true);
    for(const k of new Set(data.flatMap(d=>[...d.keys()])))row(k,...data.map(d=>d.get(k)));
    comparison.scrollTop=0;refresh();
  }
  function actions(article,i){
    const controls=document.createElement('div'),qr=document.createElement('button');
    controls.className='title-actions';qr.type='button';qr.textContent='QR';
    qr.setAttribute('aria-label',smsDesk.t('share')+' · QR · '+smsDesk.name(i));
    qr.onclick=()=>smsDesk.share(smsDesk.name(i),smsDesk.product(i));
    controls.append(qr);article.querySelector('.model-title').prepend(controls);
    const links=article.querySelector('.links'),other=items.findIndex((x,k)=>k!==i&&x.section===items[i].section);
    const add=(key,click,href)=>{
      const el=document.createElement(href?'a':'button');el.textContent=smsText(key);
      if(href)el.href=href;else el.onclick=click;
      links.insertBefore(el,links.lastChild);
    };
    add(single<0?'details':'catalog',null,single<0?urlFor(i):'urunler.html?grup='+groups[group].slug);
    if(other>=0)add('compare',()=>compare(i,other));
    add('print',()=>{
      const details=article.querySelector('details'),wasOpen=details.open;
      details.open=true;article.classList.add('printing');
      const after=()=>{article.classList.remove('printing');details.open=wasOpen};
      window.addEventListener('afterprint',after,{once:true});
      window.print();
    });
    const note=document.createElement('p');note.className='print-note';
    note.textContent='SMSMED Medikal   ·   info@smsmedikal.com.tr   ·   +90 312 395 84 88   ·   '+smsText('demo');
    article.append(note);
  }
  function filter(){
    for(const [el,v] of views)if(!v.hero){active.delete(el);observer.unobserve(el);layoutObserver.unobserve(el);views.delete(el)}
    const list=$('#results');list.replaceChildren();
    const q=clean(search.value),key=+select.value;
    const ids=single>=0?[single]:items.map((_,i)=>i).filter(i=>{
      const x=items[i];
      return (key===-1||(key===5?x.section>=5:x.section===(key>5?key-1:key)))&&[...x.name,t(x.name)].some(n=>clean(n).includes(q));
    });
    if(ids.includes(first))ids.unshift(...ids.splice(ids.indexOf(first),1));
    clearTimeout(eviction);eviction=setTimeout(trimCache,1500);
    if(!ids.length)list.innerHTML='<p>'+label('empty')+'</p>';
    ids.forEach((i,j)=>{
      const item=items[i],name=t(item.name),s=smsSpecs(i,lang);
      const article=document.createElement('article');
      const title=String(j+1).padStart(2,'0');
      article.innerHTML='<div class="model-title"><small>'+title+' / SMSMED</small><h2>'+name+'</h2></div>'+
        '<div class="comparison"><div><h3>'+t(['Ürün fotoğrafı','Product photo','Фотография изделия'])+'</h3><div class="photograph '+([0,5].includes(i)?'hd':i>=48&&i<=50?'transparent-part':i>=16&&i<42?'context':'')+'"><img loading="lazy" src="'+([0,5].includes(i)?smsSurfaces[i===0?0:1]:item.image)+'" alt="'+name+'"></div></div>'+
        '<div class="studio"><h3>'+t(['Etkileşimli 3D model','Interactive 3D model','Интерактивная 3D-модель'])+'</h3><div class="stage"></div>'+
        '<div class="tools"><button>−</button><button>+</button><button>↺</button><button></button></div></div></div>'+
        '<div class="info'+(s.rows.length>8?' expanded-specs':'')+'"><details open><summary>'+t(['Teknik bilgiler','Specifications','Характеристики'])+'</summary><dl>'+
        s.rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b.replaceAll('<','&lt;')+'</dd></div>').join('')+
        '</dl><p class="spec-source">'+(item.sheet?'<a href="'+item.sheet+'" target="_blank" rel="noopener">'+s.source+' ↗</a>':s.source)+'</p></details><div class="links"><a target="_blank" rel="noopener" href="https://wa.me/905332351487?text='+encodeURIComponent(name+(lang>=5?' — ':' ')+label('message'))+'">'+label('quote')+' ↗</a></div></div>';
      actions(article,i);list.appendChild(article);
      attach(article.querySelector('.stage'),i,smsOverview(i,lang));
      showcase(article.querySelector('.studio'),i);
    });
  }
  if(group>=0)attach($('#featured'),first,[],true);
  else{
    $('.spot').remove();
    $('.film').classList.add('full-catalog');
  }
  function resume(){
    cancelAnimationFrame(frame);frame=0;
    for(const el of views.keys()){
      const rect=el.getBoundingClientRect();
      if(rect.top<innerHeight&&rect.bottom>0){active.add(el);el.classList.add('visible')}
      observer.unobserve(el);observer.observe(el);
    }
    refresh();
  }
  addEventListener('pageshow',resume);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()});
  surface.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    for(const v of views.values()){v.photo.hidden=false;v.canvas.hidden=true}
  });
  surface.addEventListener('webglcontextrestored',()=>{
    draw=smsStudio(renderer);
    for(const obj of cache.values())delete obj.userData.light;
    for(const v of views.values()){v.photo.hidden=true;v.canvas.hidden=false}
    resume();
  });
  playback();filter();
  select.onchange=()=>{
    if(+select.value<6)location.href='urunler.html'+(+select.value<0?'':'?grup='+groups[+select.value].slug);
    else{filter();scrollTo({top:$('.film').offsetHeight,behavior:'instant'})}
  };
  search.oninput=()=>{filter();scrollTo({top:$('.film').offsetHeight,behavior:'instant'})};
  addEventListener('motionchange',()=>{updateFilm();refresh()});addEventListener('resize',refresh);
  document.fonts.ready.then(refresh);
})();
