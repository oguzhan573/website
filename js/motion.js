(() => {
  const body=document.body;
  const title=document.querySelector('.intro h1');
  const heroLogo=title.querySelector('.brand');
  const story=document.querySelector('#hakkimizda .spread');

  const clamp=x=>Math.min(1,Math.max(0,x));
  function track(){
    const position=window.smsJourney.position(),p=clamp(position);
    const still=body.classList.contains('paused');
    title.style.transform=still?'none':'translateY('+(-2.5-53*p*p)+'vh) scale('+(1+.55*p*p)+')';
    title.style.opacity=still?1:clamp((.85-p)*4);
    body.classList.toggle('show-corner',heroLogo.getBoundingClientRect().bottom<=0 || p>=.85);
    story.style.opacity=still?1:clamp((p-.38)*2.3);
    story.style.transform=still?'none':'translateY('+(-innerHeight*(1-p)*.43)+'px)';
  }
  for(const type of ['scroll','resize','motionchange'])addEventListener(type,track,{passive:true});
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
