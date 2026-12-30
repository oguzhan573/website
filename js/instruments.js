// Rigid, articulated assemblies. Local x runs along the table, z across it.
// The two anchors go through the same transforms as the metalwork.
window.smsModel=i=>{
  window.smsSeparating=true;
  try{return smsInstrument([0,5,8,13,15,22][i])}finally{window.smsSeparating=0}
};
window.smsInstrument=function(i){
  const precision=smsPrecision(i);
  if(precision)return precision;
  const T=THREE;
  const {block:b,disc:d,rod:r,ring,rail,pipe:p,ball,grid,build,mix,turn,skin,rect,pivot,part,push}=smsModelKit(i);
  const S=[-1,1], C='chrome', M='steel', W='white', B='leather', K='rubber', G='graphite', P='pearl';
  let model, pins, heading=.38,elevation=.23;
  function wheel(x,y,z,R=27){
    r(M,[x,y-R*.8,z],[x,y+R*.65,z],R*.38);
    d(K,x+R*.35,y+R,z,R,R*.81);
    for(const s of S){
      d(P,x+R*.35,y+R,z+s*.42*R,.74*R,.14*R);
      d(C,x+R*.35,y+R,z+s*.52*R,.33*R,.11*R);
      bolt(x+R*.35,y+R,z+s*R*.59,s,.19*R);
      ring(G,x+R*.35,y+R,z+s*R*.42,.86*R,R*.035);
      rail(M,[x,y,z+s*R*.53],[x+R*.35,y+R,z+s*.53*R],.32*R,.11*R);
    }
  }
  function bolt(x,y,z,side=1,R=5){
    d(C,x,y,z+side*R*.21,R,R*.48);
    r(K,[x,y,z+side*R*.45],[x,y,z+side*R*.52],R*.48,R*.48,6);
  }
  function dial(x,y,z,R,m=K){
    d(M,x,y,z,R*.64,R*.65);d(m,x,y,z+R*.53,R,R*.77);
    for(let j=0;j<16;j++)d(m,x+R*.96*Math.cos(.3927*j),y+R*.96*Math.sin(.3927*j),z+.54*R,R*.096,R*.68);
    d(m,x,y,z+R*.93,R*.83,R*.16);
  }
  function pad(x,y,length,width,a=0,z=0,mat=B){
    const at=(u,v,w)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a),z+w];
    b(mat,...at(0,-1,0),length,55,width,15,a);
    b('thread',...at(0,29,0),length-5,9,width-5,4,a);
    for(const s of S){
      b('thread',...at(0,14,s*(width*.5-.3)),length-32,3,3,1,a);
      b('thread',...at(s*(length*.5-.3),14,0),3,3,width-32,1,a);
    }
    if(i===13)part(x<0?'footDeck':'deck');
    const backPad=i<4&&x<-260;
    const headPad=backPad&&(i===3?y<-550:x<-900);
    if(backPad)part(headPad?'headPlateBack':'plateBack');
    b(M,...at(0,47,0),length-12,28,width-14,6,a);
    if(i===13)part(x<0?'footRails':'rails');
    if(backPad)part(headPad?'headRailBack':'railBack');
    for(const s of S){
      if(i===1&&z*s<0)continue;
      b(C,...at(0,52,s*(width/2+13)),length-44,26,11,2,a);
      for(const t of S){
        const q=at(t*(length*.5-55),52,s*width/2);
        d(M,...q,15,36);
        d(G,...at(t*(length*.5-55),52,s*(width/2+19)),7,4);
        d(C,...at(t*(length*.5-55),52,s*(width/2+22)),4,3);
      }
    }
    if(backPad)part('back');
  }
  function table(){
    const gyn=i===13,ortho=i===2,up=i===3;
    const frame=gyn?'cream':ortho?'brushed':P;
    heading=gyn?.82:ortho?-.43:up?-.31:-.38;
    elevation=gyn?.32:up?.12:i===1?.41:.21;
    if(gyn){
      // Flared pedestal and concave edges of the four-footed plinth.
      const contour=new T.CatmullRomCurve3([[-475,327],[-437,273],[-405,0],[-437,-273],[-475,-327],[-410,-341],[-325,-283],[0,-224],[325,-283],[410,-341],[475,-327],[437,-273],[405,0],[437,273],[475,327],[410,341],[325,283],[0,224],[-325,283],[-410,341]].map(([x,z])=>new T.Vector3(x,700,z)),true);
      const loop=contour.getPoints(108).map(v=>v.toArray());
      const edge=u=>loop[Math.round(u*108)];
      grid(frame,108,5,(u,v)=>mix([0,627,0],edge(u),v));
      grid(frame,108,2,(u,v)=>mix(edge(u),[0,718,0],v));
      p('sand',loop,7,135,9);
      part('column');b(frame,0,408,0,423,515,375,19);
      b('trim',0,192,0,451,32,390,8);
      b(M,0,134,0,475,115,403,12);
      part('base');for(const s of S)for(const q of S)r(G,[417*s,698,296*q],[417*s,731,296*q],18);
      part('seat');pad(0,0,510,620,0,0,'slate');part('foot');pad(-443,2,356,605,0,0,'slate');
      part('back');// Rounded head and narrow longitudinal bolsters follow the backrest.
      const back=(u,v,z)=>[270+.577*u+.817*v,-8-.817*u+.577*v,z];
      b('slate',...back(271,0,0),560,89,610,40,-.956);
      grid('slate',52,22,(u,v)=>{
        const a=u*2*Math.PI,f=Math.sin(v*Math.PI);
        return back(511+163*f*Math.cos(a),52*Math.cos(v*Math.PI),301*f*Math.sin(a));
      });
      for(const side of S){
        b('slate',...back(276,-29,side*227),523,53,139,26,-.956);
        d('trim',270,52,265*side,46,65);
        rail(M,[130,100,190*side],[374,-85,190*side],42);
        rail('trim',back(0,53,side*213),back(550,53,side*213),23);
      }
      for(let j=0;j<6;j++)b('slate',...back(38+j*72,-46,0),69,15,317,7,-.956);
      part('seat');
      for(const side of S)b('slate',0,-25,side*234,491,40,119,19);
      for(let j=0;j<6;j++)b('slate',-198+80*j,-32,0,77,15,344,7);
      part('foot');
      for(const side of S)b('slate',-443,-22,side*231,350,40,127,19);
      for(let j=0;j<3;j++)b('slate',-554+111*j,-29,0,108,14,335,6);
      part('footDeck');
      for(const side of S)rail(M,[-250,74,190*side],[-525,71,190*side],28);
      pins=[back(275,-52,0),[0,390,187]];return;
    }
    b(G,0,732,0,814,40,404,17);
    b(frame,0,692,0,863,80,433,22);
    for(const s of S){
      b(frame,s*387,694,0,150,83,582,25);
      for(const t of S)wheel(s*387,737,t*239,32);
      b(K,s*254,646,0,108,24,105,8);
      for(let j=-3;j<=3;j++)b(G,s*254+j*11,632,0,5,4,90,2);
    }
    b(frame,0,631,0,406,80,384,19);
    part('column');b(frame,0,437,0,348,369,331,13);
    b(C,0,259,0,357,18,338,5);
    b(M,0,201,0,302,121,293,8);
    for(let j=0;j<6;j++)b(ortho?K:P,0,155+j*17,0,327,13,315,6);
    part('lift');b(frame,0,112,0,487,107,342,19);
    part('column');b('grey',-57,355,168,84,157,13,8);
    b(W,-57,355,176,76,148,6,5);
    for(const side of S)for(let j=0;j<4;j++){
      const x=-57+side*16,y=304+j*33;
      d(M,x,y,180,12,4);d(G,x,y,183,9,4);
      for(const k of S)r(W,[x,y+side*4,186],[x+k*4,y-side*3,186],1.2);
    }
    for(const s of S){
      d(M,0,106,s*175,41,19);
      d(C,0,106,s*186,23,5);
      for(let j=-3;j<=3;j++)b(G,j*14,505,s*166,6,57,4,2);
    }

    part('seat');pad(-9,0,496,565);
    if(up){
      // The two leaves have separate pivot axes on the EM-4F.
      for(const side of S){
        part(side>0?'footRight':'footLeft');
        const z=side*144,a=side>0?1.54:.045;
        const at=(u,v)=>[290+u*Math.cos(a)-v*Math.sin(a),55+u*Math.sin(a)+v*Math.cos(a),z];
        pad(...at(284,-55).slice(0,2),560,256,a,z);
        part('seat');rail(M,[149,75,z],[290,55,z],35,52);
        part(side>0?'footRight':'footLeft');
        rail(M,at(0,14),at(465,14),21,38);
        d(M,290,55,z,32,270);d(G,290,55,z+side*138,22,12);
        bolt(290,55,z+side*145,side,9);
      }
    }else if(!ortho){
      // Two 255 × 710 mm leaves, each with its own support and pivot.
      for(const s of S){
        part(s>0?'footRight':'footLeft');
        const z=s*147;
        pad(612,0,710,255,0,z);
        part('seat');rail(M,[149,75,z],[249,55,z],35,52);
        part(s>0?'footRight':'footLeft');
        rail(M,[249,69,z],[897,69,z],22,32);
        d(M,249,55,z,29,257);
        d(C,249,55,z+s*134,18,11);
        bolt(249,55,z+s*141,s,8);
        r(K,[249,96,z],[552,85,z],13);
        r(C,[552,85,z],[800,72,z],7);
      }
    }
    part('back');
    if(up){
      pad(-404,-292,625,565,1.135);
      part('headBack');pad(-606,-660,241,509,.41);
      rail(M,[-260,56,0],[-568,-530,0],42,116);
      rail(C,[-560,-528,0],[-640,-585,0],28,120);
    }else{
      if(i===1){pad(-577,0,625,530);part('headBack');pad(-1012,0,225,355)}
      else {pad(-563,0,590,565);part('headBack');pad(-967,0,200,490)}
      b(M,i===1?-616:-578,68,0,i===1?954:878,28,i===1?310:390,6);
    }
    for(const s of S){
      d(M,-255,63,s*273,31,56);d(G,-255,63,s*303,12,6);
      d(M,-255,63,s*307,6,5);
    }
    pins=[up?[-419,-321,268]:[-602,-31,116],[50,446,166]];
    if(ortho){
      for(const s of S){
        part('traction');
        const z=s*245;
        rail(M,[0,548,z*.57],[1305,548,z],36);
        rail(M,[0,436,z*.57],[1280,436,z],32);
        r(M,[1210,205,z],[1210,572,z],23);
        r(G,[1210,195,z],[1210,214,z],27);
        b(M,1210,433,z,59,62,62,6);
        b(M,1210,548,z,65,65,65,6);
        d(K,1210,433,s*282,18,31);bolt(1210,548,s*278,s,11);
        wheel(1230,665,z,57);r(M,[1230,548,z],[1230,659,z],22);
        // The sliding post ends at the heel cradle. The adjuster is outside the boot.
        part(s>0?'bootRight':'bootLeft');
        r(C,[1210,46,z],[1210,386,z],16);
        b(M,1209,42,z,104,13,121,4);
        b(M,1256,-37,z,13,165,109,5);
        b(K,1212,-109,z,77,271,128,24);
        b(B,1121,-12,z,192,96,136,33);
        b(G,1166,-106,z,74,30,150,9);
        b(K,1115,-14,z,34,101,141,12);
        r(M,[1262,-56,z],[1280,-56,z],25);
        r(C,[1278,-56,z],[1350,-56,z],10);
        for(let x=1281;x<1340;x+=5)r(M,[x,-56,z],[x+2,-56,z],11.5);
        r(G,[1340,-56,z],[1362,-56,z],24);
        r(C,[1361,-56,z],[1365,-56,z],12);
      }
      part('traction');
      r(M,[1210,548,-245],[1210,548,245],24);
      pins[1]=[1210,-150,245];
    }
    for(const s of S){
      part('column');for(const x of [-153,153])for(const y of [294,584])bolt(x,y,s*166,s,6);
      for(const x of [-195,192])bolt(x,108,172*s,s,10);
      for(const x of [-155,155])b('trim',x,466,167*s,3,251,2,1);
      if(up)continue;
      if(!ortho){
        part(s>0?'footRight':'footLeft');r(C,[900,57,230*s],[900,132,230*s],5);
        r(K,[900,114,230*s],[900,175,230*s],11,7);

      }
    }
    part('base');p(K,[[-204,105,104],[-270,194,106],[-259,511,99],[-154,664,99]],5);
    r(C,[-265,598,214],[-312,527,214],7);b(K,-314,518,214,55,22,28,7,-.33);
  }
  function vet(){
    const xray=i===15;
    heading=-.58;elevation=.38;
    part('top');b(xray?G:M,0,0,0,1390,xray?14:32,687,6);
    if(xray){
      b('pewter',-41,12,0,1290,14,633,3);
      part('frame');for(const x of [-335,95,355])b('steel',x,593,0,27,26,505,3);
      p(K,[[310,45,-229],[355,348,-183],[429,545,-187],[497,585,-103]],4);
    }else{
      b(P,0,36,0,1376,69,681,7);
      for(const x of [-452,452])for(const z of [-1,1])b(K,x,-30,z*339,128,31,52,7);
      r('pewter',[477,-18,0],[477,-12,0],32);
    }
    part('top');b(xray?K:'zinc',0,23,0,1380,10,679,4);
    for(const s of S){
      if(!xray){
        b(M,0,-51,s*327,1390,87,24,8);
        b(M,s*683,-51,0,24,87,663,8);
        b('brushed',s*222,581,0,432,24,513,4);
      }
      for(const y of [41,596]){
        part(y===41?'deck':'frame');
        b(M,0,y,s*261,1100,35,39,3);
        b(M,s*521,y,0,39,34,521,4);
      }
      for(const q of S){
        part('scissors');rail(xray?M:P,[-410*q,43,s*259+q*17],[410*q,596,s*259+q*17],32,30);
        for(const k of S)d('pewter',410*k,k*q===1?593:43,292*s,17,18);
        part('wheels');wheel(s*504,623,q*257,xray?32:51);
      }
      part('scissors');d(M,0,319,s*283,32,41);d(G,0,319,s*306,18,8);
    }
    r(C,[0,319,-295],[0,319,295],13);
    part('piston');r(M,[514,579,0],[113,378,0],30);
    r(C,[125,380,0],[0,319,0],15);
    part('pedal');b(K,537,568,0,148,27,134,6,-.24);
    for(const s of S){
      part('scissors');bolt(0,319,s*311,s,11);
      for(const k of S){
        bolt(410*k,593,s*302,s,9);bolt(410*k,43,s*302,s,9);
        if(!xray)b(C,0,-94,s*327,1392,9,26,4);
      }
      part('frame');b(C,0,585,s*240,943,6,9,2);
    }
    part('pedal');for(let k=0;k<8;k++)b(G,486+k*14,540+k*3,0,7,4,108,1,.2);
    pins=[[-384,-14,118],[0,319,308]];
  }
  function lights(){
    const mobile=i===9||i===11, led=i<=10;
    heading=mobile?(i===9?.42:-.42):.1;elevation=-.16;
    if(mobile){
      r(P,[0,0,0],[0,1000,0],15);
      b('blue',0,1010,0,335,50,234,15);
      for(const s of S){
        b(P,0,996,s*140,439,37,56,11);
        for(const t of S)wheel(t*189,1026,s*140,20);
      }
    }else{
      r(W,[0,-96,0],[0,-30,0],85,78);
      r(P,[0,-37,0],[0,109,0],24);
    }
    const targets=[];
    for(const s of mobile?[i===9?-1:1]:S){
      part(s>0?'armR':'armL');
      const R=mobile?202:s===1?166:203,x=(mobile?498:497)*s,y=mobile?245:515;
      const arm=[s*245,mobile?33:202,-79],tip=[x,mobile?-14:48,0];
      rail(W,[0,43+s*27,0],arm,32,46);rail(P,arm,tip,33,43);
      for(const q of [arm,tip]){r(M,q,[q[0],q[1]+32,q[2]],16);d(P,...q,21,44)}
      const rx=mobile?-1.1:-.22,ry=mobile?0:-s*.8;
      const joint=[x+s*(R+41)*Math.cos(ry),y,-s*(R+41)*Math.sin(ry)];
      p(P,[tip,[x,tip[1]+57,0],[joint[0],y*.53,joint[2]],joint],10);
      part(s>0?'lampR':'lampL');pivot(x,y,0,rx,ry,()=>{
      p(P,[[x+s*(R+41),y,0],[x+s*R,y+125,0],[x,y+R,0]],9);
      d(P,x,y,-23,R,46);ring(i===9?'blue':W,x,y,2,R-5,10);
      d(led?'bezel':C,x,y,0,R-16,9);
      // Pressed reflector pan, retaining clips, pivot seals and rear ribs.
      ball(P,x,y,-38,R*.96,R*.96,R*.29);
      ring(M,x,y,-39,R*.96,4);
      for(let j=0;j<16;j++){
        const a=j*Math.PI/8,dx=Math.cos(a),dy=Math.sin(a);
        bolt(x+R*.934*dx,y+R*.934*dy,11,1,3);
        rail('grey',[x+R*.34*dx,y+R*.34*dy,-38-R*.27],[x+R*.87*dx,y+R*.87*dy,-38-R*.12],5,7);
      }
      d('trim',x,y,-41-R*.27,39,15);d(P,x,y,-51-R*.27,31,9);
      ring('grey',x,y,6,R-15,3);
      part(s>0?'lensR':'lensL');if(led){
        for(let j=1;j<=3;j++)for(let n=0;n<j*8;n++){
          const a=n*Math.PI/(4*j),X=x+R*j*.254*Math.cos(a),Y=y+R*j*.254*Math.sin(a);
          d(M,X,Y,6,R*.092,5);ring(C,X,Y,9,R*.075,1.6);ball('bulb',X,Y,10,R*.061,R*.061,3);
        }
      }else{
        for(let j=1;j<=8;j++)ring(j%2?M:W,x,y,5,R*j*.105,2);
        for(let j=0;j<36;j++)r('pewter',[x,y,6],[x+Math.cos(j*.17453)*R*.887,y+Math.sin(j*.17453)*R*.887,6],.8);
        ball('clear',x,y,5,R*.89,R*.89,14);
      }
      part(s>0?'handleR':'handleL');for(const a of [34,42,82,96])ring(M,x,y,a,14,2);
      d(P,x,y,24,31,56);d(W,x,y,74,13,54);
      b(P,x+s*(R+43),y,0,69,63,38,6);b('blue',x+s*(R+43),y,22,52,34,8,3);
      for(let n=-1;n<2;n++)d(W,x+s*(R+43)+n*14,y,28,5,3);
      });
      targets.push([x+81*Math.cos(rx)*Math.sin(ry),y-81*Math.sin(rx),81*Math.cos(rx)*Math.cos(ry)]);
    }
    pins=mobile?[targets[0],[0,1000,100]]:targets;
  }
  function breathing(){
    heading=-.31;elevation=.17;
    if(i===7){
      b(P,0,38,0,422,203,283,18);
      part('screen');b('bezel',-62,39,145,256,156,9,5);
      const screen=skin('glass',1,(x,y)=>[44+(x+184)*141/244,273+(y+33)*79/144]);
      rect(screen,-184,-33,60,111,151);
      b('white',141,26,142,109,128,11,6);
      rect(skin(W,1,(x,y)=>[199+(x-89)*.64,276+(y+36)*.56]),89,-36,193,88,148);
      dial(157,99,148,23,'teal');
      part('base');for(const s of S)for(const z of S)r(K,[s*164,136,z*112],[s*164,152,z*112],12);
      r('bezel',[0,-64,0],[0,-99,0],136,129);
      r(M,[0,-101,0],[0,-111,0],120);
      part('bellows');for(let k=0;k<8;k++){
        const a=-109-k*22;
        r(K,[0,a,0],[0,a-11,0],82,99);r(G,[0,a-11,0],[0,a-23,0],99,82);
      }
      r(K,[0,-281,0],[0,-292,0],105);
      part('glass');r('tint',[0,-103,0],[0,-346,0],117,109);
      r('amber',[0,-345,0],[0,-351,0],109,101);
      for(let k=0;k<7;k++){
        const y=-306+k*26,z=111+k*.86;
        b('sand',0,y,z,25,2,3);for(let j=1;j<5;j++)b('sand',-8,y+5*j,z+1,9,1,3);
      }
      for(let k=-5;k<=5;k++)b(G,k*31,48,-142,18,3,3);
      pins=[[0,-273,121],[-77,39,153]];return;
    }
    const compact=i===6;
    if(!compact){
      b(P,0,32,-97,433,822,69,8);
      b(W,0,-382,0,481,26,299,9);
      for(const s of S)b(P,s*206,31,0,43,811,238,8);
      part('drawers');b('bezel',0,289,25,335,360,185,9);
      for(let j=0;j<3;j++){
        b('sand',0,184+111*j,42,314,105,232,9);
        b(M,0,154+111*j,167,243,13,22,4);
      }
      part('base');b(P,0,478,0,510,39,368,8);
      b(K,-129,-97,-5,93,343,179,9);
      part('absorber');r(M,[-175,155,5],[-225,155,5],18);
      r('glass',[-262,144,5],[-262,310,5],54);
      r(K,[-262,139,5],[-262,168,5],64);
    }else{
      r(M,[0,83,0],[0,478,0],23);
      b(M,0,475,0,334,29,46,8);
      part('basket');for(let j=-5;j<=5;j++)p(M,[[j*24,244,116],[j*24,362,116],[j*24,362,-10]],3);
      b(M,0,359,0,280,7,215,3);
      part('mount');r(M,[-131,0,0],[-131,-289,0],15);r(C,[-131,-144,0],[-243,-144,0],12);
      r(G,[-243,-190,0],[-243,-112,0],28);
    }
    for(const s of S){
      part('base');b(P,166*s,476,0,52,47,383,12);
      for(const t of S)wheel(s*166,509,t*161,32);
      part('flow');const x=-29+s*27;
      r('clear',[x,-304,63],[x,-1,63],18);r('clear',[x,-290,63],[x,-1,63],10);
      for(let j=0;j<19;j++)b(G,x-8,-282+14*j,81,j%4?7:16,2,2);
      d(s===1?'blue':M,x,0,87,18,26);
    }
    part('tray');b(W,0,47,0,364,103,242,11);
    b(M,0,109,38,398,22,364,7);
    b(P,-32,-155,0,117,311,102,7);
    part('vapor');r(P,[100,-2,0],[100,-298,0],63);
    d(G,100,-207,61,54,36);d('amber',100,-207,84,24,23);
    part('gauges');for(const x of [-106,-26,89]){
      d(M,x,49,122,36,9);d(W,x,49,128,29,5);
      if(x===89)d('red',x,49,137,18,14);
      else b(K,x,43,132,3,32,4,0,-.77);
    }
    part('flow');r('clear',[-29,-304,63],[-29,-1,63],10);
    for(let j=0;j<19;j++)b(G,-29,-282+j*14,74,j%4?7:16,2,3);
    part('gauges');for(const x of [-106,-26]){
      ring(C,x,49,131,32,2);
      for(let k=0;k<=20;k++){
        const a=k*.2356-.7854;
        b(G,x-24*Math.cos(a),49-24*Math.sin(a),131,k%5?3:8,1,1,0,a);
      }
      d(G,x,49,134,4,4);
    }
    part('flow');dial(-29,0,80,12,'teal');part('vapor');dial(100,-207,85,31,'pewter');ring(C,100,-207,117,27,3);d('purple',100,-207,119,9,4);
    for(let j=0;j<8;j++)b(G,0,21+j*7,-123,116,3,2);
    r(C,[100,-295,0],[100,-305,0],65);
    r(M,[100,-306,0],[100,-327,0],32);
    for(const s of S){
      part('tray');bolt(s*162,83,121,1,5);
      if(!compact)for(let k=0;k<3;k++){
        part('drawers');const y=154+k*111;
        r(M,[s*108,y,145],[s*108,y,178],7);
        bolt(s*108,y,178,1,5);
      }
    }
    if(compact){
      part('basket');for(let k=0;k<6;k++)b(M,0,242+k*23,116,246,4,5,2);
      part('mount');r(M,[-243,-146,0],[-307,-146,0],12);dial(-243,-168,24,22);
    }else{
      part('absorber');r(M,[-262,291,5],[-262,303,5],58);r(K,[-262,304,5],[-262,314,5],54,49);
      for(const s of S)r(C,[-262+48*s,161,33],[-262+48*s,299,33],4);
    }
    pins=[[-55,-155,80],[100,-207,97]];
  }
  function spares(){
    heading=i===28?-.7:i===36?.75:-.36;
    if(i===28)elevation=.65;
    if(i===16){
      p(C,[[0,422,0],[0,55,0],[3,22,0],[19,4,0],[56,0,0],[365,0,0],[408,-3,0],[430,-17,0],[439,-47,0]],8,80,18);
      part('lock');b(M,0,333,0,44,53,44,5);dial(0,331,24,19);
      b(C,0,349,-31,54,8,28,2);bolt(0,351,24);
    }
    else if(i===18||i===35){
      elevation=.93;
      const R=i===18?52:68;
      const H=R*.47;
      turn(i===18?'graphite':'leather',0,0,0,[[.54,-.6],[.56,-.92],[.65,-1],[1.19,-1],[1.29,-.91],[1.38,-.3],[1.38,.4],[1.34,.58],[1.33,.94],[1.22,1],[.6,1],[.54,.86],[.54,-.6]].map(([r,h])=>[r*R,h*H]));
      part('trim');turn('thread',0,0,0,[[R*1.357,.35*H],[1.389*R,.4*H],[1.354*R,.46*H]]);
    }else if(i===32||i===34){
      const w=i===32?107:194;
      const loop=t=>[w*Math.cos(t),47-127*Math.sin(t),0];
      grid(B,96,6,(u,v)=>[...loop(Math.PI*u).slice(0,2),v*43-21.5]);
      for(const z of S)p(K,Array.from({length:49},(_,j)=>[...loop(Math.PI*j/48).slice(0,2),22*z]),2.1,80);
      b(K,0,48,0,w*2,8,44,4);part('buckle');b(M,w-21,44,0,42,16,50,5);
      b(B,w-22,34,0,34,6,43,2);bolt(w-10,44,26,1,4);
    }else if(i===26){
      b(P,0,0,0,366,217,59,28);b('blue',0,0,27,327,187,10,5);b(W,0,0,32,311,171,6,3);
      part('keys');for(let k=-2;k<=2;k++)for(const s of S){
        const x=k*54,y=s*44;
        b('blue',x,y,36,34,53,8,4);
        rect(skin(W,1,(u,v)=>[u+240+k*1.2,v+216-k*3.1]),x-15,y-24,x+15,y+24,40.1);
      }
      part('cord');r(P,[181,0,0],[220,0,0],19,13);
      for(let j=0;j<6;j++)r('trim',[190+j*5,0,0],[192+j*5,0,0],17-j*.6);
      p(P,[[218,0,0],[236,0,-20],[219,15,-73],[134,35,-66]],10);
      for(const s of S)for(const q of S)bolt(146*s,76*q,-30,-1);
    }else if(i===19){
      for(const s of S){
        part('pad');
        const outer=[[-100,22],[-100,81],[-77,115],[77,115],[100,81],[100,22]];
        const arch=Array.from({length:35},(_,j)=>[54*Math.cos(j*Math.PI/34),22+67*Math.sin(j*Math.PI/34)]);
        const outline=new T.Shape([...outer,...arch].map(([x,y])=>new T.Vector2(x,y*s)));
        push(B,new T.ExtrudeGeometry(outline,{depth:55,bevelThickness:6,bevelSize:6,bevelSegments:5}).translate(0,0,-27.5));
        part('mount');r(C,[0,116*s,0],[0,229*s,0],8);
        r(M,[0,180*s,0],[149,180*s,0],10);
        b(M,0,180*s,0,29,51,37,7);dial(0,s*180,22,11);
        b(M,149,180*s,0,46,47,55,7);dial(149,180*s,25,17);
      }
      part('base');r(C,[149,-298,0],[149,331,0],10);
    }else if(i===47){
      r(C,[0,0,0],[0,455,0],9);
      r(C,[0,0,0],[-245,140,0],8);
      for(const [x,y] of [[0,0],[-245,140],[0,353]]){
        part('lock');b(M,x,y,0,52,36,54,5);dial(x,y,29,18);
        if(y===353)continue;
        part('hooks');for(const s of S)for(const q of S)p(C,[[x,y,0],[x+31*s,y+15,30*q],[x+35*s,y+72,34*q],[x+57*s,y+81,32*q],[x+64*s,y+54,31*q]],3.4);
      }
    }else{
      r(C,[0,0,0],[0,244,0],10);
      b(M,0,198,0,62,51,63,7);d(K,0,187,44,21,28);
      r(M,[-52,0,0],[92,0,0],10);
      dial(0,198,47,20);
      for(const s of S)bolt(22*s,215,32,1,4);
      part('cushion');if(i===17){
        ball(B,0,-43,0,111,47,82);
        ball(B,-62,-77,0,67,38,82);
        part('base');r(C,[0,78,0],[95,78,0],12);d(K,90,78,18,20,19);
      }else {b(B,-67,0,0,61,146,179,17);b(M,-35,0,0,5,93,126,2);}
    }
  }
  if(i===5||i===8){
    model=smsAssembly(i===5?1:2);
    heading=i===5?-.28:-.12;
    elevation=i===8?-.12:.12;
    pins=i===5?[[111,-219,-18],[-195,266,180]]:[[-205,-71,-143],[250,124,90]];
  }else{
    if(i<4||i===13)table();
    else if(i<8)breathing();
    else if(i<13)lights();
    else if(i<16)vet();
    else if(i<37||i===47)spares();
    else return smsAccessory(i);
    model=build(0,0,0);
  }
  return smsFinishModel(model,i,heading,elevation,pins?.map(([x,y,z])=>[x,-y,z]));
};
