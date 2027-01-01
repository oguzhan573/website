(() => {
  const body=document.body;
  const title=document.querySelector('.intro h1');
  const heroLogo=title.querySelector('.brand');
  const tagline=title.querySelector('.tagline');
  const corner=document.querySelector('.corner-brand');
  const language=document.querySelector('.mast-start .language');
  const story=document.querySelector('#hakkimizda .spread');

  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>x*x*(3-2*x);
  const mix=(a,b,t)=>a+(b-a)*t;
  const journey=window.smsJourney;
  // The leading edge docks first. The trailing edge catches up as the
  // wordmark settles, so reversing the scroll retraces the same geometry.
  function dock(p,still){
    const t=still?+(p>=.38):clamp(p/.46);
    const settled=t===1;
    journey.dock=t;
    journey.stretch=0;
    if(t>0&&!settled){
      const from=title.getBoundingClientRect(),to=corner.getBoundingClientRect();
      const h=heroLogo.offsetHeight,top=from.top+heroLogo.offsetTop;
      const lead=1-(1-clamp(t/.8))**3;
      const tail=smooth(clamp((t-.045)/.955));
      const rise=1-(1-t)**1.7;
      const left=mix(from.left,to.left,lead);
      const right=mix(from.right,to.right,tail);
      const w=right-left,height=mix(h,to.height,mix(rise,tail,.32));
      const dx=(left+right-from.left-from.right)/2;
      const dy=mix(top,to.top,rise)-top+(height-h)/2;
      journey.stretch=(lead-tail)*.86;
      // Make room for the end of the word before it reaches the language selector.
      const gap=journey.compactMenu.matches?14:22;
      const leadIn=smooth(clamp((t-.28)/.37));
      const extra=Math.min(innerWidth*.09,(right-to.right)*.66);
      language.style.transform='translateX('+leadIn*(to.width+gap+extra)+'px)';
      heroLogo.style.transform='translate('+dx+'px,'+dy+'px) scale('+w/from.width+','+height/h+')';
      tagline.style.transform='translate('+dx+'px,'+(dy+(height-h)/2)+'px) scale('+height/h+')';
    }else{
      language.style.transform='';
      heroLogo.style.transform=tagline.style.transform='';
    }
    title.style.visibility=settled?'hidden':'';
    tagline.style.opacity=1-smooth(clamp(t/.54));
    body.classList.toggle('show-corner',settled);
  }
  function track(){
    const p=clamp(journey.position());
    const still=body.classList.contains('paused');
    dock(p,still);
    story.style.opacity=still?1:clamp((p-.38)*2.3);
    story.style.transform=still?'none':'translateY('+(-innerHeight*(1-p)*.43)+'px)';
  }
  for(const type of ['scroll','resize','motionchange','pageshow'])addEventListener(type,track,{passive:true});
  document.fonts.ready.then(track);
  track();

  // Tapered light threads follow the actual pointer trail and decay at rest.
  const canvas=document.getElementById('light-trail'),ctx=canvas.getContext('2d');
  const points=[];
  let trail=0;
  function size(){
    const scale=Math.min(devicePixelRatio,2);
    canvas.width=innerWidth*scale;canvas.height=innerHeight*scale;
    ctx.setTransform(scale,0,0,scale,0,0);
  }
  size();
  addEventListener('resize',size);
  function paint(now){
    trail=0;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    while(points.length && now-points[0].time>620)points.shift();
    if(!points.length)return;
    const head=points.at(-1);
    const fade=clamp(1-(now-head.time)/530);
    if(!fade || body.classList.contains('paused') || document.querySelector('dialog[open]')){points.length=0;return}
    ctx.globalCompositeOperation='lighter';
    ctx.lineCap='round';
    for(let i=1;i<points.length;i++){
      const p=points[i-1],q=points[i],f=Math.sqrt(clamp(1-(now-p.time)/620)*i/points.length);
      const dx=q.x-p.x,dy=q.y-p.y;
      const length=Math.max(1,Math.hypot(dx,dy));
      ctx.beginPath();
      ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
      ctx.lineWidth=11*f;
      ctx.strokeStyle='rgba(113,201,255,'+f*fade*.22+')';
      ctx.stroke();
      for(let j=-2;j<=2;j++){
        const offset=(1-f)*j*4;
        ctx.beginPath();
        ctx.moveTo(p.x-dy/length*offset,p.y+dx/length*offset);
        ctx.lineTo(q.x-dy/length*offset*.8,q.y+dx/length*offset*.8);
        ctx.lineWidth=j===0?1.2+f*2.2:1;
        ctx.strokeStyle='rgba(222,241,255,'+(f*fade*(j===0 ? 1 : .52))+')';
        ctx.stroke();
      }
      ctx.fillStyle='rgba(240,250,255,'+f*fade*.88+')';
      ctx.beginPath();
      ctx.arc(p.x+p.s*(1-f)*32,p.y+p.c*(1-f)*32,2.1*f,0,Math.PI*2);
      ctx.fill();
    }
    const glow=ctx.createRadialGradient(head.x,head.y,0,head.x,head.y,30);
    glow.addColorStop(0,'rgba(255,255,255,'+fade+')');
    glow.addColorStop(.13,'rgba(210,236,255,'+fade*.62+')');
    glow.addColorStop(1,'rgba(93,166,255,0)');
    ctx.fillStyle=glow;ctx.fillRect(head.x-39,head.y-39,78,78);
    trail=requestAnimationFrame(paint);
  }
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||body.classList.contains('product-focus')||body.classList.contains('paused')||e.buttons||document.querySelector('dialog[open],#opening'))return;
    const time=performance.now();
    points.push({x:e.clientX,y:e.clientY,time,s:Math.random()-.5,c:Math.random()-.5});
    if(points.length>42)points.shift();
    if(!trail)trail=requestAnimationFrame(paint);
  },{passive:true});
})();
