// One portrait moves between the launcher and the chat header. All coordinates
// are in the approved 1254 px illustration, including the wrist and eye sockets.
window.smsDoctor=function(launcher,header,reduced){
  const art=new Image(),canvas=document.createElement('canvas');
  canvas.width=canvas.height=360;
  canvas.className='doctor';
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const scale=canvas.width/1000;
  ctx.setTransform(scale,0,0,scale,-110*scale,30*scale);
  const palm=new Path2D('M330 753 Q320 739 309 728 Q292 719 279 701 L258 692 C242 684 255 659 271 669 L284 675 L259 661 C244 649 261 627 276 640 L299 655 L275 633 C262 620 281 601 296 615 L319 636 L313 613 C309 592 335 590 341 607 L351 642 C360 623 372 614 383 625 Q390 632 379 650 L378 677 Q371 714 330 753Z');
  const backdrop=document.createElement('canvas');
  backdrop.width=backdrop.height=canvas.width;
  function prepare(){
    const c=backdrop.getContext('2d');
    c.setTransform(scale,0,0,scale,-110*scale,30*scale);
    c.fillStyle='#d6e7fc';c.fillRect(110,-30,1000,1000);
    c.drawImage(art,0,0);
    // Reconstruct only the small area behind the raised hand, up to the cuff.
    c.fillStyle='#d7e8fd';
    c.fill(new Path2D('M228 590H306L348 589L392 614L391 675L380 676Q368 722 330 753L309 726L228 701Z'));
    const skin=c.createLinearGradient(330,584,375,650);
    skin.addColorStop(0,'#f99766');skin.addColorStop(1,'#d3794c');
    c.fillStyle=skin;
    c.fill(new Path2D('M292 602 Q326 570 379 590 L400 641 Q345 669 292 602Z'));
    c.fillStyle='#8e6d65';
    c.fill(new Path2D('M309 728Q318 750 326 755Q358 737 377 679Q355 691 309 728Z'));
  }
  function wave(angle){
    ctx.save();
    ctx.translate(347,713);ctx.rotate(angle);ctx.translate(-347,-713);
    ctx.clip(palm);
    ctx.drawImage(art,240,585,160,180,240,585,160,180);
    ctx.restore();
  }
  function eye(cx,cy,side,shut){
    ctx.save();
    ctx.translate(cx,cy);ctx.rotate(-.18);
    const skin=ctx.createLinearGradient(0,-72,0,55);
    skin.addColorStop(0,'#e69b75');skin.addColorStop(.68,'#ffca9f');skin.addColorStop(1,'#f5ae84');
    ctx.fillStyle=skin;
    ctx.beginPath();ctx.ellipse(0,0,82,72,0,0,Math.PI*2);ctx.fill();
    // The lid travels over the eyeball. The iris always retains its shape.
    const top=22-116*(1-shut),base=22+39*(1-shut),y=shut*19;
    ctx.beginPath();
    ctx.moveTo(-76,y);ctx.bezierCurveTo(-76,top,76,top,76,y);
    ctx.bezierCurveTo(76,base,-76,base,-76,y);
    ctx.closePath();
    const white=ctx.createRadialGradient(0,9,25,0,1,80);
    white.addColorStop(0,'#fffdf8');white.addColorStop(.78,'#f7e6df');white.addColorStop(1,'#c89072');
    ctx.fillStyle=white;ctx.fill();
    ctx.save();ctx.clip();
    const x=side*13+gazeX*32,g=2+gazeY*29;
    ctx.beginPath();ctx.arc(x,g,53,0,2*Math.PI);ctx.clip();
    // Sample the original hazel iris and its catchlight inside each socket.
    ctx.drawImage(art,469,421,102,102,x-54,g-54,108,108);
    ctx.restore();
    ctx.beginPath();ctx.moveTo(-76,y);ctx.bezierCurveTo(-76,top,76,top,76,y);
    ctx.strokeStyle='#492213';ctx.lineWidth=8;ctx.lineCap='round';ctx.stroke();
    ctx.restore();
  }
  let ready=false,open=false,frame=0,timer=0,last=0;
  let gazeX=0,gazeY=0,goalX=0,goalY=0;
  let waveAt=0,blinkAt=0;
  const paused=()=>reduced.matches||document.body.classList.contains('paused');
  function wake(){
    if(!ready||document.hidden||frame)return;
    clearTimeout(timer);frame=requestAnimationFrame(paint);
  }
  function greet(){
    waveAt=performance.now();blinkAt=waveAt+750;wake();
  }
  function paint(now){
    frame=0;
    const still=paused();
    const ease=1-Math.exp(-Math.min(48,now-last)/62);
    last=now;
    gazeX=still?0:gazeX+(goalX-gazeX)*ease;
    gazeY=still?0:gazeY+(goalY-gazeY)*ease;
    const t=Math.max(0,(now-waveAt)/1600),b=(now-blinkAt)/265;
    const angle=t>=1||still?0:Math.sin(t*Math.PI)*(.49*Math.sin(6*Math.PI*t)-.12);
    // Fast close, a short hold and a gentler reopening.
    const shut=still||b<0||b>=1?0:Math.sin(Math.min(1,b/.32,(1-b)/.42)*Math.PI/2)**2;
    ctx.drawImage(backdrop,110,-30,1000,1000);
    wave(angle);
    eye(501,470,1,shut);eye(780,419,-1,shut);
    if(still)return;
    if(t>=1)waveAt=now+8800;
    if(b>=1)blinkAt=now+2650+Math.random()*2100;
    if(now>=waveAt||now>=blinkAt||Math.hypot(goalX-gazeX,goalY-gazeY)>.003)wake();
    else timer=setTimeout(wake,Math.max(5,Math.min(waveAt,blinkAt)-now));
  }
  function show(inHeader){
    open=inHeader;
    if(!ready)return;
    (open?header:launcher).prepend(canvas);
    gazeX=gazeY=goalX=goalY=0;
    greet();
  }
  art.onload=()=>{
    prepare();ready=true;
    launcher.classList.add('has-doctor');
    show(open);
    const visible=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting))greet();
    });
    visible.observe(canvas);
    launcher.addEventListener('pointerenter',()=>{if(!open)greet()});
    window.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse'||paused())return;
      const rect=canvas.getBoundingClientRect();
      if(!rect.width)return;
      const x=event.clientX-rect.left-rect.width*.53,y=event.clientY-rect.top-rect.height*.47;
      const length=Math.hypot(x,y,rect.width*.65);
      goalX=(x*.984-y*.179)/length;goalY=(x*.179+y*.984)/length;
      wake();
    },{passive:true});
    function reset(){goalX=goalY=0;wake()}
    document.documentElement.addEventListener('pointerleave',reset);
    window.addEventListener('blur',reset);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)greet()});
    reduced.addEventListener('change',greet);
    new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['class']});
  };
  art.src='assets/smsmed-doctor.png';
  return {show};
};
