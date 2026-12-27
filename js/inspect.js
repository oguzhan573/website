(() => {
  const $=selector=>document.querySelector(selector);
  const dialog=$('#viewer'), stage=$('.stage'), move=$('#move-view');
  const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
  const angles=groups.map(()=>({yaw:0,pitch:0,manual:false}));
  const view=window.smsView={index:-1,angles,zoom:1,x:0,y:0};
  const pointers=new Map();
  const refresh=()=>dispatchEvent(new Event('motionchange'));
  const translate=words=>smsLocale.pick(words);
  function update(){
    view.x=clamp(view.x,-innerWidth*.46*view.zoom,innerWidth*.46*view.zoom);
    view.y=clamp(view.y,-innerHeight*.4*view.zoom,innerHeight*.4*view.zoom);
    $('#viewer output').textContent=Math.round(100*view.zoom)+'%';
    $('#minus').disabled=view.zoom<=.5;
    $('#plus').disabled=view.zoom>=6;
    refresh();
  }
  function zoom(ratio,x=innerWidth/2,y=innerHeight/2){
    const before=view.zoom;
    view.zoom=clamp(before*ratio,.5,6);
    const factor=view.zoom/before;
    view.x=view.x*factor+(x-innerWidth/2)*(1-factor);
    view.y=view.y*factor+(y-innerHeight/2)*(1-factor);
    update();
  }
  function pan(on){
    stage.classList.toggle('moving',on);
    move.setAttribute('aria-pressed',String(on));
  }
  function reset(){
    Object.assign(angles[view.index],{yaw:0,pitch:0,manual:true});
    Object.assign(view,{zoom:1,x:0,y:0});
    view.demo?.reset();pan(false);
    update();
  }
  function rotate(index,x,y,element){
    const a=angles[index];
    const unit=Math.PI*2/Math.max(300,Math.min(740,element.clientWidth));
    a.manual=true;
    a.yaw+=x*unit;
    a.pitch+=y*unit;
    refresh();
  }
  function open(index){
    if(dialog.open)return;
    for(const [selector,words] of [
      ['#exit-view',copy.close],['#minus',['Uzaklaştır','Zoom out','Уменьшить']],
      ['#plus',['Yakınlaştır','Zoom in','Увеличить']],
      ['#move-view',['Taşı','Pan','Переместить']],
      ['#reset-view',['Sıfırla','Reset','Сбросить']]
    ]){
      const el=$(selector);
      el.title=translate(words);
      el.setAttribute('aria-label',el.title);
    }
    $('#model-name').textContent=translate(groups[index].name);
    $('#instructions').textContent=translate(matchMedia('(pointer: coarse)').matches?
      ['Döndürmek için sürükleyin · İki parmakla yakınlaştırın','Drag to rotate · Pinch to zoom','Проведите для вращения · Масштабируйте двумя пальцами']:
      ['Sürükleyerek döndürün · Tekerlekle yakınlaştırın · Sağ tuşla taşıyın','Drag to rotate · Scroll to zoom · Right-drag to pan','Вращайте мышью · Колесо для масштаба · Правая кнопка для перемещения']);
    Object.assign(view,{index,zoom:1,x:0,y:0});
    pan(false);
    document.body.classList.add('inspecting');
    dialog.showModal();
    const slot=document.createElement('div');slot.className='lab-slot';$('.viewer-bottom').prepend(slot);
    view.demo=smsControls(slot,[0,5,8,13,15,22][index],refresh);
    update();
  }
  $('#exit-view').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    pointers.clear();dialog.querySelector('.lab-slot')?.remove();dialog.classList.remove('is-scan');view.demo=null;
    Object.assign(angles[view.index],{yaw:0,pitch:0,manual:false});
    Object.assign(view,{index:-1,zoom:1,x:0,y:0});
    document.body.classList.remove('inspecting');
    refresh();
  });
  $('#minus').onclick=()=>zoom(.8);
  $('#plus').onclick=()=>zoom(1.25);
  move.onclick=()=>pan(!stage.classList.contains('moving'));
  $('#reset-view').onclick=reset;
  dialog.addEventListener('wheel',e=>{
    if(e.target.closest('.lab'))return;
    e.preventDefault();
    zoom(Math.exp(clamp(-e.deltaY*(e.deltaMode ? .04 : .0016),-.45,.45)),e.clientX,e.clientY);
  },{passive:false});
  dialog.addEventListener('keydown',e=>{
    if(e.target.matches('input'))return;
    const key=e.key;
    if(key==='+'||key==='=')zoom(1.25);
    else if(key==='-')zoom(.8);
    else if(key==='0'||key==='Home')reset();
    else if(key.startsWith('Arrow')){
      const x=Number(key==='ArrowRight')-Number(key==='ArrowLeft');
      const y=Number(key==='ArrowDown')-Number(key==='ArrowUp');
      if(e.shiftKey||stage.classList.contains('moving')){view.x+=x*25;view.y+=y*25;update()}
      else rotate(view.index,x*18,y*18,stage);
    }else return;
    e.preventDefault();
  });
  const point=e=>({x:e.clientX,y:e.clientY});
  stage.oncontextmenu=e=>e.preventDefault();
  let press;
  stage.onpointerdown=e=>{
    press=e.isPrimary?point(e):null;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,point(e));
  };
  stage.onpointerup=e=>{
    if(press&&view.index===0&&view.remote&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<5&&Math.hypot(e.clientX-view.remote.x,e.clientY-view.remote.y)<Math.max(18,22*view.zoom))view.demo.handset();
    press=null;
  };
  stage.onlostpointercapture=e=>pointers.delete(e.pointerId);
  stage.onpointermove=e=>{
    const old=pointers.get(e.pointerId);
    if(!old)return;
    const dx=e.clientX-old.x,dy=e.clientY-old.y;
    pointers.set(e.pointerId,point(e));
    if(pointers.size===2){
      const other=pointers.get([...pointers.keys()].find(id=>id!==e.pointerId));
      const before=Math.max(1,Math.hypot(old.x-other.x,old.y-other.y));
      view.x+=dx/2; view.y+=dy/2;
      zoom(Math.hypot(e.clientX-other.x,e.clientY-other.y)/before,(e.clientX+other.x)/2,(e.clientY+other.y)/2);
    }else if(stage.classList.contains('moving') || e.shiftKey || (e.buttons&2)){
      view.x+=dx; view.y+=dy; update();
    }else rotate(view.index,dx,dy,stage);
  };
  for(const button of document.querySelectorAll('[data-inspect]')){
    const index=+button.dataset.inspect;
    let last,dragged=false,release;
    button.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary||!document.body.classList.contains('ready'))return;
      cancelAnimationFrame(release);
      button.setPointerCapture(e.pointerId);
      last=point(e);dragged=false;
    };
    button.onpointermove=e=>{
      if(!last||!button.hasPointerCapture(e.pointerId))return;
      const x=e.clientX-last.x,y=e.clientY-last.y;
      if(e.pointerType==='touch'&&!dragged&&Math.abs(y)>Math.abs(x))return;
      if(!dragged&&Math.hypot(x,y)<4)return;
      dragged=true;
      rotate(index,x,y,button);
      last=point(e);
    };
    button.onlostpointercapture=()=>{
      last=null;
      if(!dragged)return;
      const a=angles[index],start=performance.now(),initial=[a.yaw,a.pitch].map(x=>Math.atan2(Math.sin(x),Math.cos(x)));
      function settle(now){
        if(dialog.open||!a.manual||last)return;
        const t=clamp((now-start-1350)/540,0,1),f=1-t*t*(3-2*t);
        a.yaw=initial[0]*f;a.pitch=initial[1]*f;
        if(t===1)a.manual=false;
        if(t>0)refresh();
        if(t<1)release=requestAnimationFrame(settle);
      }
      release=requestAnimationFrame(settle);
    };
    button.onclick=e=>{
      if(!document.body.classList.contains('ready'))return;
      e.stopPropagation();
      if(!dragged||!e.detail)open(index);
    };
  }
  function restore(){
    if(dialog.open)return;
    const current=window.smsJourney.position();
    angles.forEach((a,i)=>{
      if(Math.abs(current-i-2)>.3)Object.assign(a,{yaw:0,pitch:0,manual:false});
    });
  }
  addEventListener('scroll',restore,{passive:true});
  addEventListener('pagehide',()=>angles.forEach(a=>Object.assign(a,{yaw:0,pitch:0,manual:false})));
  addEventListener('resize',()=>{if(dialog.open)update()});
  $('#universe').addEventListener('webglcontextlost',()=>{if(dialog.open)dialog.close()});
})();
