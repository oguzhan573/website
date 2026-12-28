// The menu and its paths share the same coordinate system, even while
// the panel is animating, scrolling or changing language.
(() => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const still=()=>reduce.matches||document.body.classList.contains('paused');
  const NS='http://www.w3.org/2000/svg';
  function make(type,attrs,parent){
    const element=document.createElementNS(NS,type);
    for(const [attr,value] of Object.entries(attrs))element.setAttribute(attr,value);
    parent.append(element);
    return element;
  }
  function connect(triggerId){
    const trigger=document.getElementById(triggerId);
    const menu=document.getElementById(trigger.getAttribute('aria-controls'));
    const labels=[...menu.querySelectorAll('a')];
    const catalog=menu.querySelector('button');
    const svg=make('svg',{'aria-hidden':true,class:'branches'},menu);
    const stem=make('path',{class:'stem',pathLength:1},svg);
    const routes=labels.map((label,index)=>{
      const group=make('g',{},svg);
      const curve=make('path',{class:'curve',pathLength:1},group);
      const light=make('path',{class:'lit',pathLength:1},group);
      const arrow=make('path',{class:'tip',d:'M -7 -4 L 0 0 L -7 4'},group);
      const dot=make('circle',{r:2},group);
      const route={group,curve,light,arrow,dot,label,index,frame:0};
      label.addEventListener('pointerenter',()=>illuminate(route));
      label.addEventListener('focus',()=>illuminate(route));
      label.addEventListener('pointerleave',()=>group.classList.remove('active'));
      label.addEventListener('blur',()=>group.classList.remove('active'));
      return route;
    });
    const hub=make('circle',{r:4,class:'hub'},svg);
    function travel(route,delay,duration){
      const {curve,arrow,light}=route;
      cancelAnimationFrame(route.frame);
      const start=performance.now()+delay;
      const length=curve.getTotalLength();
      function draw(time){
        const progress=still()?1:Math.min(1,Math.max(0,(time-start)/duration));
        const u=1-Math.pow(1-progress,2);
        const point=curve.getPointAtLength(length*u);
        const prev=curve.getPointAtLength(Math.max(0,length*u-1));
        const angle=Math.atan2(point.y-prev.y,point.x-prev.x)*180/Math.PI;
        arrow.setAttribute('transform','translate('+point.x+' '+point.y+') rotate('+angle+')');
        arrow.style.opacity=progress>0?1:0;
        light.style.strokeDashoffset=1-u;
        if(progress<1&&!menu.hidden)route.frame=requestAnimationFrame(draw);
      }
      draw(performance.now());
    }
    function illuminate(route){
      for(const r of routes)r.group.classList.toggle('active',r===route);
      if(route.curve.hasAttribute('d'))travel(route,0,380);
    }
    const locate=(el,x,y)=>{el.setAttribute('cx',x);el.setAttribute('cy',y)};
    let frame=0;
    function layout(){
      frame=0;
      if(menu.hidden || !menu.clientWidth)return;
      const mobile=smsJourney.compactMenu.matches;
      const side=!mobile&&document.body.classList.contains('docked');
      const grid=!mobile&&!side;
      const w=menu.clientWidth;
      const entry=catalog?.querySelector('span');
      const hx=side?w-15:!catalog?18:grid?catalog.offsetLeft+entry.offsetLeft-17:13;
      const hy=side?-menu.offsetTop+trigger.offsetHeight/2:!catalog?11:catalog.offsetTop+catalog.offsetHeight/2;
      locate(hub,hx,hy);
      const start=grid?trigger.offsetLeft+trigger.offsetWidth-9-menu.offsetLeft:hx;
      stem.setAttribute('d',!catalog&&!side?'M '+(mobile?w-23:start)+' 0 V '+hy+' H '+hx:grid?
        'M '+start+' 0 C '+start+' '+(hy*.7)+' '+hx+' 0 '+hx+' '+hy:
        side?'M '+w+' '+hy+' H '+hx:'M '+hx+' 0 V '+hy);
      for(const r of routes){
        const {label,curve,light,dot,index}=r;
        const text=label.querySelector('span');
        const x=side?w-45:label.offsetLeft+text.offsetLeft-10;
        const y=label.offsetTop+text.offsetTop+parseFloat(getComputedStyle(text).lineHeight)/2;
        let d='M '+hx+' '+hy;
        if(!catalog&&!side){
          d+=' V '+(y-10)+' Q '+hx+' '+y+' '+(hx+10)+' '+y+' H '+x;
        }else if(grid){
          // Extra rows are fed along the column gutters, outside the text.
          const lower=label.offsetTop>labels[0].offsetTop+5;
          const bend=x-(lower?23:13);
          const top=labels[0].offsetTop-9-(lower?10:0);
          d+=' C '+hx+' '+top+' '+bend+' '+(hy+20)+' '+bend+' '+top;
          d+=' V '+(y-12)+' Q '+bend+' '+y+' '+(bend+12)+' '+y+' H '+x;
        }else{
          d+=' C '+((hx+x)/2)+' '+hy+' '+hx+' '+y+' '+x+' '+y;
        }
        curve.setAttribute('d',d);
        light.setAttribute('d',d);
        locate(dot,x,y);
        const active=label.matches(':hover,:focus-visible');
        r.group.classList.toggle('active',active);
        travel(r,active?0:95+index*49,520);
      }
    }
    function queue(){
      if(!frame)frame=requestAnimationFrame(layout);
    }
    const resize=new ResizeObserver(queue);
    resize.observe(menu);
    for(const label of labels)resize.observe(label);
    new MutationObserver(()=>{
      if(menu.hidden)routes.forEach(r=>cancelAnimationFrame(r.frame));
      else queue();
    }).observe(menu,{attributes:true,attributeFilter:['hidden']});
    addEventListener('resize',queue);
    document.fonts.ready.then(queue);
  }
  connect('products-toggle');
  connect('cnc-toggle');
  connect('company-toggle');
})();
