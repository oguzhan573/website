(() => {
  const $=q=>document.querySelector(q);
  const slug=new URLSearchParams(location.search).get('grup');
  const group=groups.findIndex(g=>g.slug===slug);
  const lang=smsLocale.initPage();
  let paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const t=a=>smsLocale.pick(a,lang),label=k=>t(copy[k]);
  const first=group<0?0:items.findIndex(item=>item.id===groups[group].photo);
  const title=group<0?label('catalog'):t(groups[group].name);
  const film=$('#product-film');
  const shot=groups[group]?.slug||'katalog';
  const filmPath='assets/films/'+shot;
  film.dataset.shot=shot;
  film.poster=filmPath+'.jpg';
  film.muted=true;
  film.src=filmPath+'.mp4';
  let filmVisible=false;
  function updateFilm(){
    if(paused||!filmVisible||document.hidden)film.pause();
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
  $('#brand').href='index.html#anasayfa';
  $('#back').href='index.html#'+(groups[group]?.slug||'anasayfa');
  $('#back').textContent='← '+t(['Ana sayfa','Home','Главная']);
  const select=$('#liste select'),search=$('input');
  search.placeholder=label('search');
  search.setAttribute('aria-label',search.placeholder);
  select.setAttribute('aria-label',label('category'));
  [label('catalog'),...groups.map(g=>t(g.name)),...sections.slice(5).map(t)].forEach((s,i)=>select.add(new Option(s,i-1)));
  select.value=group;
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
      if(cache.size>=7){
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
    refresh();
  });
  const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
  function attach(el,i,labels=[],hero=false){
    const item=items[i],tools=el.nextElementSibling;
    el.innerHTML='<img alt="'+t(item.name)+'" loading="lazy" src="'+item.image+'">';
    if(!renderer){if(!hero)tools.hidden=true;return}
    const photo=el.firstChild;
    photo.hidden=true;
    el.insertAdjacentHTML('beforeend','<canvas></canvas><svg aria-hidden="true"><defs><marker id="arrow'+(hero?'hero':i)+'" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path fill="#8de7ff" d="M0 0 8 4 0 8 2 4Z"/></marker></defs>'+labels.map(()=>'<polyline pathLength="1" marker-end="url(#arrow'+i+')"/><circle r="4"/>').join('')+'</svg>'+labels.map(s=>'<span class="tag">'+s+'</span>').join(''));
    const canvas=el.querySelector('canvas');
    const v={i,hero,canvas,ctx:canvas.getContext('2d'),photo,yaw:0,pitch:0,zoom:1,hold:!hero,spin:false,tags:[...el.querySelectorAll('.tag')],lines:el.querySelectorAll('polyline'),dots:el.querySelectorAll('circle')};
    if(v.tags.length===4)el.classList.add('annotated');
    views.set(el,v);observer.observe(el);
    el.tabIndex=0;
    el.setAttribute('aria-label',t(item.name)+' · '+t(['Sürükleyerek döndür','Drag to rotate','Проведите для вращения']));
    let start,moved=false;
    const play=()=>{v.spin=!v.spin;v.hold=!v.spin;if(paused&&v.spin){paused=false;playback()}if(!hero)updateButton();refresh()};
    el.onpointerup=e=>{if(start&&!moved&&el.hasPointerCapture(e.pointerId))play()};
    el.addEventListener('wheel',e=>{
      // Only zoom intentionally, so a regular wheel always scrolls the catalogue.
      if(!e.shiftKey||!photo.hidden||hero)return;
      e.preventDefault();zoom(Math.exp(-.0015*(e.deltaY||e.deltaX)));
    },{passive:false});
    el.onpointerdown=e=>{
      if(!photo.hidden||e.button!==0||!e.isPrimary)return;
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
    const reset=()=>{Object.assign(v,{yaw:0,pitch:0,hold:true,spin:false,zoom:1});if(!hero)updateButton();refresh()};
    el.ondblclick=reset;
    el.onkeydown=e=>{
      if(!photo.hidden)return;
      if(e.key==='Enter'||e.key===' ')play();
      else if(e.key==='Home'||e.key==='0')reset();
      else if(e.key==='+'||e.key==='=')zoom(1.2);
      else if(e.key==='-')zoom(1/1.2);
      else if(e.key.startsWith('Arrow')){
        v.hold=true;v.yaw+=.21*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));v.pitch+=.21*((e.key==='ArrowDown')-(e.key==='ArrowUp'));
      }else return;
      e.preventDefault();refresh();
    };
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
    if(document.hidden||gl?.isContextLost())return;
    const dt=Math.min(.055,(now-last)*.001);if(!paused)time+=dt;
    last=now;
    let moving=false;
    for(const el of active){
      const v=views.get(el);
      if(!v?.photo.hidden)continue;
      const {hero,canvas,ctx}=v;
      if(!v.hold&&!paused)moving=true;
      else if(!dirty)continue;
      const model=get(v.i),{diameter,elevation,points,w,h}=model.userData;
      const W=el.clientWidth,H=el.clientHeight;
      if(!W||!H)continue;
      const ratio=Math.min(2,devicePixelRatio*1.3);
      const X=Math.round(W*ratio),Y=Math.round(H*ratio);
      if(canvas.width!==X||canvas.height!==Y){canvas.width=X;canvas.height=Y}
      if(surface.width!==X||surface.height!==Y)renderer.setSize(X,Y,false);
      if(!v.hold&&!paused){
        if(v.spin)v.yaw+=dt*.67;
        else v.yaw=hero?time*.285-.57*Math.exp(-time*1.3)+.15*Math.sin(time*.64):.225*Math.sin(time*.58);
        if(!v.spin)v.pitch=hero?.155*Math.sin(time*.44):.045*Math.sin(time*.4);
      }
      const dolly=hero&&!v.hold?1+.045*Math.sin(time*.74)+(paused?0:.095*Math.exp(-time*1.23)):1;
      const camera=draw(model,W,H,Math.min(W*.9/Math.max(w,diameter*.85),H*(hero?.87:.69)/Math.max(h,diameter*.67))*v.zoom*dolly,v.yaw,elevation+v.pitch);
      ctx.clearRect(0,0,X,Y);ctx.drawImage(surface,0,0);
      v.tags.forEach((tag,j)=>{
        const q=(points?.[j]||new T.Vector3()).clone().project(camera);
        const x=W/2*(1+q.x),y=H/2*(1-q.y);
        const a=tag.offsetLeft+tag.offsetWidth*.5,b=tag.offsetTop+(tag.offsetTop<H/2?tag.offsetHeight:0);
        const hide=x<5||y<5||x>W-5||y>H-5;
        for(const node of [tag,v.lines[j],v.dots[j]])node.style.visibility=hide?'hidden':'';
        const bend=b+(y-b)*.46;
        const len=Math.max(1,Math.hypot(x-a,y-bend));
        v.lines[j].setAttribute('points',[a,b,a,bend,x-7*(x-a)/len,y-7*(y-bend)/len].join(' '));
        v.dots[j].setAttribute('cx',x);v.dots[j].setAttribute('cy',y);
      });
    }
    dirty=false;
    if(moving)frame=requestAnimationFrame(render);
  }
  function clean(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').replace(/[^\p{L}0-9]/gu,'')}
  function filter(){
    for(const [el,v] of views)if(!v.hero){active.delete(el);observer.unobserve(el);views.delete(el)}
    const list=$('#results');list.replaceChildren();
    const q=clean(search.value),key=+select.value;
    const ids=items.map((_,i)=>i).filter(i=>{
      const x=items[i];
      return (key===-1||(key===5?x.section>=5:x.section===(key>5?key-1:key)))&&[...x.name,t(x.name)].some(n=>clean(n).includes(q));
    });
    if(ids.includes(first))ids.unshift(...ids.splice(ids.indexOf(first),1));
    if(!ids.length)list.innerHTML='<p>'+label('empty')+'</p>';
    ids.forEach((i,j)=>{
      const item=items[i],name=t(item.name),s=smsSpecs(i,lang);
      const article=document.createElement('article');
      const doc=item.sheet?'<a href="'+item.sheet+'" target="_blank" rel="noopener">'+label('sheet')+' ↗</a>':'';
      const title=String(j+1).padStart(2,'0');
      article.innerHTML='<div class="model-title"><small>'+title+' / SMSMED</small><h2>'+name+'</h2></div>'+
        '<div class="comparison"><div><h3>'+t(['Ürün fotoğrafı','Product photo','Фотография изделия'])+'</h3><div class="photograph '+([0,5].includes(i)?'hd':i>=48&&i<=50?'transparent-part':i>=16&&i<42?'context':'')+'"><img loading="lazy" src="'+([0,5].includes(i)?smsSurfaces[i===0?0:1]:item.image)+'" alt="'+name+'"></div></div>'+
        '<div class="studio"><h3>'+t(['Etkileşimli 3D model','Interactive 3D model','Интерактивная 3D-модель'])+'</h3><div class="stage"></div>'+
        '<div class="tools"><button>−</button><button>+</button><button>↺</button><button></button></div></div></div>'+
        '<div class="info"><details open><summary>'+t(['Teknik bilgiler','Specifications','Характеристики'])+'</summary><dl>'+
        s.rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+
        '</dl></details><div class="links">'+doc+'<a target="_blank" rel="noopener" href="https://wa.me/905332351487?text='+encodeURIComponent(name+(lang>=5?' — ':' ')+label('message'))+'">'+label('quote')+' ↗</a></div></div>';
      list.appendChild(article);
      attach(article.querySelector('.stage'),i,s.labels);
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
  addEventListener('motionchange',refresh);addEventListener('resize',refresh);
  document.fonts.ready.then(refresh);
})();
