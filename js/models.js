/* Detailed assemblies with local decals from the manufacturer's images. */
window.smsAssembly = function(kind){
  const {mix,add,shift,center,skin,quad,rect,loft,block,rod,rail,pipe,
    ball,disc,ring,grid,build,part}=window.smsModelKit(kind);
  const tau=Math.PI*2;
  const signs=[-1,1];

  function anaesthesia(){
    // SMSMED automatic unit. Match the upright catalogue aspect ratio while
    // taking the monitor, scale and regulator markings from the large image.
    const enamel='pearl', stainless='steel';
    const fascia=skin('white',.96);
    const lip=[[755,925,-188],[1268,925,-188],[1312,945,202],[719,945,202]];
    loft(lip,shift(lip,[0,53,0]),'zinc',[enamel,'pearl',null,null,enamel]);
    block('zinc',1010,948,-36,545,38,296,8);
    block('zinc',1015,964,-148,597,52,53,9);
    rail('pearl',[772,940,-149],[772,962,166],52,45,5);
    rail('pearl',[1256,940,-149],[1256,962,166],52,45,5);
    for(const x of [738,1294]){
      block('zinc',x,967,185,39,58,53,12);
      for(const z of [-152,157]){
        const wx=x<800?709:1266;
        block('steel',x,1010,z,52,54,47,9);
        rod('pewter',[x,986,z],[wx,1038,z+26],16);
        disc('rubber',wx,1037,z+27,38,37,1.26);
        disc('zinc',wx,1037,z+48,31,7,1.26);
        const u=wx<800?702:1264;
        disc(skin('grey',1,(a,b)=>[u+(a-wx),1044+(b-1037)*.82]),wx,1037,z+54,29,4,1.26);
      }
    }
    part('frame');block('pearl',1006,477,-183,508,821,45,9);
    for(const s of signs){
      block('white',1006+s*248,496,-51,52,877,251,8);
      block('zinc',1006+s*253,483,-164,63,836,44,9);
    }
    part('drawers');block('graphite',1058,780,-8,326,316,247,6);
    block('white',882,779,-4,48,317,246,8);
    block('white',1237,777,-5,40,317,250,6);
    for(const [y0,y1] of [[634,676],[681,766],[771,852],[857,936]]){
      const centerY=(y0+y1)/2;
      block('grey',1059,centerY,117,303,y1-y0,61,6);
      rect(skin('grey',.88),910,y0+1,1208,y1-1,148);
      block('grey',1059,y0+9,151,294,13,9,3);
      block('zinc',1059,y0+15,155,278,3,3,1);
    }
    // Work surface, reflected dial strip and tubular side handles.
    part('tray');const tray=[[778,579,75],[1227,579,75],[1263,597,280],[753,597,280]];
    loft(tray,shift(tray,[0,35,0]),'white',[stainless,null,null,'pearl',enamel]);
    for(const s of signs){
      const x=1007+s*244;
      block('zinc',x,614,265,37,44,37,10);
      pipe('chrome',[[1006+s*222,552,86],[1006+s*260,552,89],[1006+s*281,587,244],[x,595,277]],10);
      for(const p of [[1006+s*263,556,97],[1006+s*280,589,248]])ball('graphite',...p,16,13,19);
    }
    block('white',1008,508,24,435,79,150,5);
    block('pearl',1008,509,98,422,70,11,3);
    quad(fascia,[798,478,104],[1217,478,104],[1221,540,107],[797,540,107]);
    for(const [x,c] of [[1027,'chrome'],[1096,'blue'],[1166,'graphite']]){
      disc(c,x,508,111,23,13,1.25);
      disc('chrome',x,508,119,21,3,1.25);
      disc('pearl',x,508,122,18,2,1.25);
      for(let k=0;k<=16;k++){
        const a=(k-8)*.27;
        block('graphite',x+18*Math.sin(a),508-14.5*Math.cos(a),123.3,1,k%4?2:4,.7,0,a);
      }
      block('graphite',x-4,504,124,1.7,14,1,0,-.78);
      disc('pewter',x,508,125,2.2,1);
    }
    disc('steel',828,507,109,17,16);disc('red',828,507,121,12,9);
    part('screen');block('white',1003,162,-24,448,192,219,6);
    block('white',1004,56,-31,593,22,280,7);
    for(const s of signs)block('zinc',1004+s*289,56,-30,28,24,284,6);
    rect(enamel,787,72,1223,257,86);
    block('zinc',1106,159,89,229,77,11,4);
    block('bezel',1089,159,96,189,72,3,1.4);
    block('glass',1089,159,97.6,180,66,1,0);
    for(let j=0;j<3;j++)block(j?'steel':'teal',1199,133+12*j,96,18,5,2,.8);
    disc('teal',1199,183,102,10,14);
    // The bellows compress inside a fixed, graduated chamber beside the display.
    block('bezel',864,162,89,76,110,6,3);
    block('amber',864,162,93,67,102,3,2);
    rod('tint',[864,206,118],[864,115,118],23);
    for(const y of [115,207])rod('chrome',[864,y-2,118],[864,y+2,118],24);
    for(let k=0;k<10;k++)block('pearl',877,120+k*9,138,k%3?5:10,1.2,1);
    part('monitorBellows');
    for(let k=0;k<9;k++){
      const y=205-k*9;
      rod('rubber',[864,y,118],[864,y-4.5,118],14,19);
      rod('graphite',[864,y-4.5,118],[864,y-9,118],19,14);
    }
    rod('zinc',[864,124,118],[864,119,118],19);
    part('frame');block('pearl',1003,358,-142,438,206,47,5);
    rect(enamel,893,262,1213,453,-116);
    part('flow');// Three scaled flow tubes, adjustment knobs and the vaporiser assembly.
    block('white',846,364,2,116,211,155,5);
    block('bezel',848,458,76,122,28,21,5);
    block('pearl',846,358,80,104,174,5,2);
    for(const [i,name] of ['white','teal','graphite'].entries()){
      const x=818+i*31;
      rod('clear',[x,287,93],[x,434,93],10,8.5,48);
      rod('clear',[x,287,93],[x,434,93],8,7);
      for(const y of [285,435])rod('steel',[x,y-4,93],[x,y+4,93],11);
      block(name,x,276,84,26,8,3,1);
      for(let j=0;j<25;j++)block('bluegrey',x-8+(j%4?0:2),296+5.35*j,103.5,j%4?5:10,1,.5);
      disc('chrome',x,459,89,10.5,9);
      disc(name,x,459,98,9,12);
      for(let j=0;j<14;j++){
        const a=tau*j/14;
        disc(name,x+8.7*Math.cos(a),459+8.7*Math.sin(a),98,1,9);
      }
      block(i?'white':'graphite',x,454,104.4,1.6,5,1);
    }
    part('vapor');block('steel',1078,351,-98,169,32,52,4);
    rod('steel',[1010,291,-53],[1010,316,-53],27);
    rod('white',[1010,308,-53],[1010,440,-53],43,40,36);
    block('pearl',1010,373,-12,62,120,24,8);
    rod('purple',[1010,308,-53],[1010,315,-53],42);
    for(let k=0;k<24;k++){
      const a=tau*k/24;
      rod('pewter',[1010+27*Math.cos(a),293,-53+27*Math.sin(a)],[1010+27*Math.cos(a),306,-53+27*Math.sin(a)],1.4,1.4,8);
    }
    ring('chrome',1012,340,4,20,4);
    disc('graphite',1012,340,6,17,12);
    disc('pewter',1012,340,14,12,6);
    block('white',1012,333,17.5,2,7,1);
    block('purple',1010,374,1,49,12,3,1);
    block('bezel',1010,403,1,10,37,3,1);
    block('amber',1010,410,3,7,18,2);
    for(let k=0;k<6;k++)block('pewter',1020,389+k*5,2,6,1,1);
    part('absorber');// Absorber unit, supported by a carriage on the left-hand runner.
    rod('chrome',[800,634,160],[830,933,163],11);
    rod('steel',[831,919,163],[831,935,163],22);
    block('white',812,736,158,43,32,44,9);
    rail('zinc',[821,728,154],[637,741,125],28,59);
    block('zinc',720,701,161,53,55,71,5);
    disc('graphite',718,707,202,11,8);
    pipe('white',[[664,822,47],[726,793,58],[749,728,90]],6);
    block('graphite',567,706,134,207,73,132,8);
    rect(skin('graphite'),469,701,653,744,201);
    rod('graphite',[435,708,148],[464,708,148],18);
    rod('chrome',[399,708,148],[435,708,148],9);
    for(const x of [480,530,581,632]){
      const r=x>490&&x<600?20:12;
      disc('chrome',x,727,210,r,26);
      disc('bezel',x,727,225,r*.79,6);
      ring('pewter',x,727,227,r*.65,1.8);
    }
    const canister='opal';
    for(const y of [753,813,870]){
      rod('bezel',[590,y-5,145],[590,y+6,145],76);
    }
    for(const y of [755,816]){
      rod("white",[590,y,145],[590,y+52,145],56);
      rod(canister,[590,y,145],[590,y+52,145],69,69,42);
    }
    for(const s of signs)rod('chrome',[568+s*87,734,145],[598+s*85,876,145],8);
    rod('graphite',[605,874,145],[605,915,145],28);
    rod('chrome',[519,879,147],[678,879,147],6);
    return build(857,559,26,797,1110,.163,.073,.73);
  }

  function lamp300(){
    // 300 ceiling-mounted exam light. The shell and the independent handle
    // are concentric about a tilted optical axis, below a two-part arm.
    rod('white',[550,72,-184],[550,138,-184],90,85,60);
    ball('white',550,77,-184,90,20,90);
    rod('zinc',[550,136,-184],[550,150,-184],83,75);
    rod('trim',[550,147,-184],[550,158,-184],34);
    rod('pearl',[556,152,-184],[556,210,-184],21);
    rod('steel',[556,197,-184],[556,201,-184],21.2);
    part('arm');rod('white',[190,168,-128],[548,173,-184],18);
    rod('pearl',[190,146,-128],[190,194,-128],15);
    rod('steel',[190,191,-128],[190,203,-128],11);
    rod('white',[190,201,-128],[190,269,-128],10);
    pipe('pearl',[[190,261,-128],[194,282,-128],[215,287,-128]],10);
    part('joint');const a=[205,280,-119],b=[551,329,22];
    rod('pearl',a,mix(a,b,.25),19,10);
    rod('white',mix(a,b,.24),b,10);
    disc('white',204,279,-106,14,19);
    disc('zinc',204,279,-93,8,6);
    for(const [from,to,c,r] of [[.24,.25,'zinc',11],[.66,.75,'pearl',11],[.75,.755,'steel',11],[.83,.94,'pearl',12],[.945,.965,'zinc',12]]){
      rod(c,mix(a,b,from),mix(a,b,to),r);
    }
    part('head');// Local coordinates on the head, with the same tilt as the catalogue.
    const at=(x,y,z)=>[791+x*.966-y*.133-z*.23,345+x*.259+y*.493+z*.829,83-y*.862+z*.511];
    pipe('pearl',[b,[601,339,20],[692,374,5],[739,403,-14],[777,410,-22],at(0,115,-11)],6.2);
    ball('zinc',...at(0,115,-11),11,9,12);
    const layer=(m,z0,z1,r0,r1=r0)=>rod(m,at(0,0,z0),at(0,0,z1),r0,r1,64);
    const rim=(m,r,z,d)=>{
      const loop=Array.from({length:85},(_,i)=>at(r*Math.cos(tau*i/84),r*Math.sin(tau*i/84),z));
      pipe(m,loop,d,88);
    };
    layer('white',-35,-22,52,87);layer('pearl',-22,4,87,88);
    layer('trim',4,10,88,83);layer('bezel',10,12,79);
    rim('white',115,-11,8);
    rim('chrome',76,11,2);
    for(const sign of signs)rod('pearl',at(0,79*sign,-10),at(0,116*sign,-11),8);
    part('led');for(const [count,radius] of [[1,0],[6,25],[12,53]]){
      for(let i=0;i<count;i++){
        const x=Math.cos(i*tau/count)*radius,y=Math.sin(i*tau/count)*radius;
        rod('steel',at(x,y,11),at(x,y,15),11,10);
        rod('pearl',at(x,y,15),at(x,y,16),9,8);
        rod('bulb',at(x,y,16),at(x,y,17),6.4);
      }
    }
    part('handle');rod('pearl',at(0,-76,-14),[778,296,163],6);
    block('blue',778,296,176,50,14,5,2,.21);
    block('pearl',778,296,165,54,17,20,3,.21);
    for(let i=-1;i<=1;i++)disc(i===1?'red':'white',778+i*15,296+i*3,180,2.6,3);
    return build(543,241,-6,820,505,.187,.122);
  }
  function pendant(){
    // Cable and return lead are independent curves, with a true helical coil.
    pipe('graphite',[[84,217,-11],[156,142,-16],[214,134,-23],[269,164,-27],[291,221,-30],
      [252,296,-19],[201,315,-15],[146,308,-11]],3.3,100);
    pipe('pewter',[[87,213,-3],[131,158,-6],[184,147,-3],[228,157,-2]],3.4,36);
    const cable=[[83,213,0],[53,213,0]];
    for(let i=0;i<=13;i++)cable.push([53-2.3*i,216+i,0]);
    pipe('pearl',cable,3.6,40);
    const path=new THREE.CatmullRomCurve3([
      [26,228,-1],[52,253,-4],[91,291,-5],[144,305,-7],[202,295,-12],[245,260,-10]
    ].map(v=>new THREE.Vector3(...v)));
    const turns=23, pts=[];
    for(let i=0;i<=turns*24;i++){
      const t=i/(turns*24),a=t*tau*turns;
      const p=path.getPointAt(t), tangent=path.getTangentAt(t);
      pts.push([p.x-tangent.y*Math.sin(a)*9,p.y+tangent.x*Math.sin(a)*9,p.z+9*Math.cos(a)]);
    }
    pipe('white',pts,5.1,turns*21,10);
    rod('pearl',[51,213,0],[93,213,0],5.6,8.5);
    for(let i=0;i<6;i++)disc('zinc',56+5*i,213,6,1.3,3);
    // Crown the handset along its length. End caps taper in two axes.
    function outline(t,level){
      const a=t*tau,s=Math.sin(a),c=Math.cos(a);
      const f=value=>Math.sign(value)*Math.pow(Math.abs(value),.18);
      const y=f(s),x=f(c);
      return [269+level*x*(192-13*y*y),215+level*y*(62+.8*x),0];
    }
    const shell=(t,v)=>{
      const p=outline(t,1-.04*Math.pow(Math.abs(v-.5)*2,2));
      return [p[0],p[1],-18+v*40];
    };
    grid('pearl',120,16,shell);
    for(const back of [0,1]){
      grid(back?'white':'grey',120,9,(t,r)=>{
        const p=shell(t,back);
        return mix([269,215,back?30:-22],p,r);
      });
    }
    block('trim',269,215,28,336,109,5,2);
    const printed=skin('white',1);
    rect(printed,103,163,435,267,31);
    // Slightly raised membrane keys retain the actual printed icons and names.
    for(let i=0;i<5;i++)for(const y of [191,239]){
      const x=[207,253,302,350,400][i];
      ball(printed,x,y,31.15,15,14.8,.85);
    }
    ball('red',160,186,31.5,3.1,3.1,1);
    ball(printed,160,239,31.3,15,14.8,.8);
    return build(240,222,0,490,272,.24,.18);
  }
  return [null,anaesthesia,lamp300,null,null,pendant][kind]();
};
